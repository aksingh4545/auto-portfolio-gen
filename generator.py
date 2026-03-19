import requests

def generate_readme(project_name, description):
    prompt = f"""
    Create a professional GitHub README for:
    Project Name: {project_name}
    Description: {description}

    Include:
    - Features
    - Tech Stack
    - Installation
    - Usage
    """

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3",
            "prompt": prompt,
            "stream": False
        }
    )

    data = response.json()
    return data["response"]