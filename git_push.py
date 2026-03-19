from git import Repo
import os

def push_to_github(local_path, repo_url):
    repo = Repo.init(local_path)

    # Add all files
    repo.git.add(all=True)

    # Commit
    repo.index.commit("Initial commit")

    # Rename branch to main
    repo.heads.master.rename("main")

    # Add remote origin
    origin = repo.create_remote("origin", repo_url)

    # Push to main branch
    origin.push(refspec="main:main", set_upstream=True)