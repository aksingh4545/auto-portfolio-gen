import os
from git import Repo

def push_to_github(local_path, repo_url):
    repo = Repo.init(local_path)

    repo.git.add(all=True)
    repo.index.commit("Initial commit")

    origin = repo.create_remote("origin", repo_url)
    origin.push(refspec="main:main")