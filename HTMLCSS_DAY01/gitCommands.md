## 1\. Initialize Git in your project

Bash

git init

**What it does:**  
Creates a hidden `.git` folder → turns your normal folder into a Git repository.

---

## 2\. Add files to staging area

Bash

git add .

**What it does:**  
Adds all files to the staging area (ready to be committed).  
`.` means “everything in the current folder”.

---

## 3\. Commit your files

Bash

git commit \-m "Initial commit"

**What it does:**  
Saves a snapshot of your project with a message.

---

## 4\. Create a repository on GitHub

Go to GitHub → Click **New Repository** → Create repo  
(DO NOT initialize with README if already local project)

---

## 5\. Link local repo to GitHub repo

Bash

git remote add origin https://github.com/your-username/repo-name.git

**What it does:**  
Connects your local repo to the remote GitHub repo.  
`origin` = name of the remote (default alias).

---

## 6\. Check branch name

Bash

git branch

**What it does:**  
Shows current branch (usually `main` or `master`).

---

## 7\. Rename branch to main (if needed)

Bash

git branch \-M main

**What it does:**  
Renames your current branch to `main`.

---

## 8\. Push code to GitHub

Bash

git push \-u origin main

**What it does:**

- Uploads your code to GitHub
- `-u` sets upstream → next time you can just use `git push`

---

## After this (future updates)

Bash

git add .  
git commit \-m "your message"  
git push

---

## Quick Flow (Summary)

1.  `git init`
2.  `git add .`
3.  `git commit -m "msg"`
4.  `git remote add origin URL`
5.  `git push -u origin main`
