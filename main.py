from generator import generate_readme
from github_handler import create_repo
from git_push import push_to_github
from dotenv import load_dotenv

import os

# Load environment variables from .env file
load_dotenv()

PROJECT_NAME = "my-ai-project"
DESCRIPTION = "AI-based recommendation system"

GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")
if not GITHUB_TOKEN:
    print("❌ Error: GITHUB_TOKEN environment variable not set")
    print("Set it with: set GITHUB_TOKEN=your_token_here (Windows) or export GITHUB_TOKEN=your_token_here (Linux/Mac)")
    exit(1)

# Step 1: Generate README
readme = generate_readme(PROJECT_NAME, DESCRIPTION)

# Step 2: Create local folder
os.makedirs(PROJECT_NAME, exist_ok=True)

with open(f"{PROJECT_NAME}/README.md", "w") as f:
    f.write(readme)

# Step 3: Create GitHub repo
repo_url = create_repo(GITHUB_TOKEN, PROJECT_NAME)

# Step 4: Push to GitHub
push_to_github(PROJECT_NAME, repo_url)

print("✅ Repo created successfully!")