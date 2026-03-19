from github import Github

def create_repo(token, repo_name):
    g = Github(token)
    user = g.get_user()

    # Check if repo already exists
    try:
        existing_repo = user.get_repo(repo_name)
        if existing_repo:
            print(f"⚠️  Repository '{repo_name}' already exists. Deleting...")
            existing_repo.delete()
            print("✅ Existing repo deleted.")
    except:
        pass  # Repo doesn't exist, which is fine

    repo = user.create_repo(
        name=repo_name,
        description="Auto-generated repo",
        private=False
    )

    return repo.clone_url