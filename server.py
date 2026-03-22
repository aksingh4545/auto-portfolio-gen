from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import shutil
import tempfile
import time
from portfolio_generator import generate_portfolio
from github_handler import create_repo
from git_push import push_to_github
from vercel_deploy import deploy_to_vercel

load_dotenv()

app = Flask(__name__)
CORS(app)

def safe_rmtree(path, max_retries=5):
    """
    Safely remove a directory tree with retries for Windows file locking issues
    """
    import stat
    
    for attempt in range(max_retries):
        try:
            if os.path.exists(path):
                # First, make all files writable (Windows git objects are read-only)
                for root, dirs, files in os.walk(path):
                    for file in files:
                        filepath = os.path.join(root, file)
                        try:
                            os.chmod(filepath, stat.S_IWRITE | stat.S_IREAD)
                        except Exception:
                            pass
                    for dir in dirs:
                        dirpath = os.path.join(root, dir)
                        try:
                            os.chmod(dirpath, stat.S_IWRITE | stat.S_IREAD)
                        except Exception:
                            pass
                
                time.sleep(1)  # Wait before attempting deletion
                shutil.rmtree(path, ignore_errors=False)
            return True
        except PermissionError as e:
            print(f"   Retry {attempt + 1}/{max_retries} for cleanup: {e}")
            time.sleep(2)  # Wait longer between retries
        except Exception as e:
            print(f"   Cleanup error: {e}")
            # Don't fail the request over cleanup issues
            break
    return False

@app.route('/deploy', methods=['POST'])
def deploy_portfolio():
    """
    Deploy a portfolio to Vercel
    Expected JSON body: Comprehensive portfolio data with fullName, email, profession, etc.
    """
    temp_dir = None
    
    try:
        data = request.json

        # Validate required fields (new structure)
        required_fields = ['fullName', 'email', 'profession', 'about']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'Missing required field: {field}'}), 400

        # Generate unique project name
        project_name = f"portfolio-{data['fullName'].lower().replace(' ', '-')}"

        # Get credentials
        GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")
        VERCEL_TOKEN = os.getenv("VERCEL_TOKEN")

        if not GITHUB_TOKEN:
            return jsonify({'error': 'GITHUB_TOKEN not configured'}), 500

        if not VERCEL_TOKEN:
            return jsonify({'error': 'VERCEL_TOKEN not configured'}), 500

        # Create temporary directory for the project
        temp_dir = tempfile.mkdtemp()
        project_path = os.path.join(temp_dir, project_name)

        # Step 1: Generate portfolio files
        print(f"📝 Generating portfolio for {data['fullName']}...")
        generate_portfolio(project_path, data)

        # Step 2: Create GitHub repository
        print(f"🔧 Creating GitHub repository...")
        repo_url = create_repo(GITHUB_TOKEN, project_name)

        # Step 3: Push to GitHub
        print(f"📤 Pushing to GitHub...")
        push_to_github(project_path, repo_url)

        # Step 4: Deploy to Vercel
        print(f"🚀 Deploying to Vercel...")
        vercel_url = deploy_to_vercel(VERCEL_TOKEN, project_name, repo_url)

        # Cleanup temp directory with retry logic
        print(f"   Cleaning up temporary files...")
        safe_rmtree(temp_dir)

        return jsonify({
            'success': True,
            'url': vercel_url,
            'github': repo_url,
            'message': 'Portfolio deployed successfully!'
        }), 200

    except Exception as e:
        print(f"❌ Error: {str(e)}")
        # Cleanup on error
        if temp_dir:
            print(f"   Cleaning up after error...")
            safe_rmtree(temp_dir)
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'}), 200

if __name__ == '__main__':
    print("🚀 Portfolio Deployment Server starting...")
    print("📍 Server running on http://localhost:8000")
    app.run(debug=True, port=8000)
