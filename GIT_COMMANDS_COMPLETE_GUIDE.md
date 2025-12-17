# 🚀 GIT PUSH USING COMMANDS - COMPLETE GUIDE

**Push your RAG backend to GitHub using command line**

---

## ✅ STEP 1: INSTALL GIT (If Not Already Installed)

### Check if Git is Installed

Open PowerShell and run:

```powershell
git --version
```

**If you see a version number:** Git is installed ✅ → Skip to STEP 2

**If you get error:** Git is not installed → Install below

---

### Install Git on Windows

#### Option A: Download & Install

```
1. Go to: https://git-scm.com/download/win
2. Download Git for Windows
3. Run the installer
4. Click "Next" through all steps
5. Finish installation
6. Restart PowerShell
7. Test: git --version
```

#### Option B: Using Chocolatey (If Installed)

```powershell
choco install git
```

#### Option C: Using Windows Package Manager

```powershell
winget install Git.Git
```

---

## ✅ STEP 2: CONFIGURE GIT

Open PowerShell and run these commands:

```powershell
git config --global user.name "Ayush124421"
git config --global user.email "your-email@example.com"
```

**Replace:**
- `Ayush124421` with your GitHub username
- `your-email@example.com` with your GitHub email

---

## ✅ STEP 3: NAVIGATE TO YOUR PROJECT

```powershell
cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"
```

Verify you're in the right folder:
```powershell
ls
```

You should see your project files (src/, Dockerfile, package.json, etc.)

---

## ✅ STEP 4: INITIALIZE GIT REPOSITORY

```powershell
git init
```

**Expected output:**
```
Initialized empty Git repository in C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api\.git
```

---

## ✅ STEP 5: ADD ALL FILES

```powershell
git add .
```

This adds all your project files to git (except those in .gitignore)

**Check what will be added:**
```powershell
git status
```

**Expected:** Shows green "Changes to be committed:" with all your files

---

## ✅ STEP 6: COMMIT YOUR FILES

```powershell
git commit -m "Initial commit: RAG Backend with Docker deployment

Complete RAG system with:
- BBC News RSS feed ingestion
- Semantic embeddings (Jina AI)
- Vector search (Qdrant)
- LLM integration (Google Gemini)
- Redis caching
- Docker containerization
- Comprehensive documentation
- Validation guides and test scripts

Status: Fully tested, production-ready"
```

**Or shorter version:**
```powershell
git commit -m "Initial commit: RAG Backend with Docker deployment"
```

**Expected output:**
```
[main (root-commit) abc1234] Initial commit: RAG Backend with Docker deployment
 100 files changed, 5000+ insertions(+)
```

---

## ✅ STEP 7: ADD GITHUB REMOTE

Add your GitHub repository as the remote:

```powershell
git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git
```

**Verify it was added:**
```powershell
git remote -v
```

**Expected:**
```
origin  https://github.com/Ayush124421/Rag_Backend_api.git (fetch)
origin  https://github.com/Ayush124421/Rag_Backend_api.git (push)
```

---

## ✅ STEP 8: RENAME BRANCH (IF NEEDED)

GitHub defaults to `main` branch:

```powershell
git branch -M main
```

---

## ✅ STEP 9: PUSH TO GITHUB

```powershell
git push -u origin main
```

**First time?** You'll be asked to authenticate:
- GitHub Desktop will pop up, OR
- You'll need to enter GitHub credentials

**Expected output:**
```
Enumerating objects: 150, done.
Counting objects: 100% (150/150), done.
Delta compression using up to 8 threads
Compressing objects: 100% (120/120), done.
Writing objects: 100% (150/150), 5.00 MiB, done.
Total 150 (delta 45), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (45/45), done.
To https://github.com/Ayush124421/Rag_Backend_api.git
 * [new branch]      main -> main
Branch 'main' set to track remote branch 'main' from 'origin'.
```

---

## ✅ STEP 10: VERIFY ON GITHUB

Open browser and go to:
```
https://github.com/Ayush124421/Rag_Backend_api
```

You should see:
✅ All your files listed
✅ Code with syntax highlighting
✅ README.md displayed
✅ Commit message shown
✅ "Public" repository

---

## 🎯 ALL COMMANDS TOGETHER (Copy & Paste)

```powershell
# Navigate to project
cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"

# Initialize git
git init

# Configure git (do once)
git config --global user.name "Ayush124421"
git config --global user.email "your-email@example.com"

# Add all files
git add .

# Commit files
git commit -m "Initial commit: RAG Backend with Docker deployment"

# Add remote repository
git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## 📋 STEP-BY-STEP IN POWERSHELL

**Copy and run each command one at a time:**

```powershell
# 1. Navigate to project folder
cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"

# 2. Check you're in right folder
ls

# 3. Check git is installed
git --version

# 4. Initialize git
git init

# 5. Configure git (if first time)
git config --global user.name "Ayush124421"
git config --global user.email "your-email@example.com"

# 6. Add all files
git add .

# 7. Check status
git status

# 8. Commit files
git commit -m "Initial commit: RAG Backend with Docker deployment"

# 9. Add remote
git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git

# 10. Rename branch
git branch -M main

# 11. Push to GitHub
git push -u origin main
```

---

## 🔐 AUTHENTICATION

When you run `git push`, GitHub will ask for authentication:

### Option 1: GitHub Personal Access Token (Recommended)

```
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token"
3. Select: repo, read:user, user:email
4. Generate and copy the token
5. When prompted in terminal, paste the token as password
```

### Option 2: GitHub CLI

```powershell
# Install GitHub CLI
winget install GitHub.cli

# Authenticate
gh auth login

# Follow prompts to login
```

### Option 3: SSH Key (Advanced)

```powershell
# Generate SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"

# Add to GitHub: https://github.com/settings/ssh

# Use SSH URL instead:
git remote add origin git@github.com:Ayush124421/Rag_Backend_api.git
```

---

## ✅ VERIFICATION CHECKLIST

```
After running git push:

Command Line:
☑ No error messages
☑ Shows "done" or "master/main"
☑ Progress bars completed

On GitHub Website:
☑ Repository visible
☑ All 100+ files listed
☑ Code displays correctly
☑ README shows
☑ Initial commit message visible
☑ No errors on page
```

---

## 🔄 FUTURE UPDATES

After initial push, to update your code:

```powershell
# Navigate to project
cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"

# Check what changed
git status

# Add changes
git add .

# Commit changes
git commit -m "Your commit message here"

# Push to GitHub
git push origin main
```

---

## 🚨 COMMON ERRORS & FIXES

### Error: "fatal: not a git repository"

```
Fix: You're not in the right folder
Solution: cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"
Then: git init
```

### Error: "git: command not found"

```
Fix: Git is not installed
Solution: Install Git from https://git-scm.com/download/win
```

### Error: "fatal: A branch named 'main' already exists"

```
Fix: Branch already exists
Solution: git push origin main (without -u flag)
```

### Error: "Authentication failed"

```
Fix: Wrong credentials or no permission
Solution: 
1. Generate personal access token: https://github.com/settings/tokens
2. Use token instead of password
3. Or use GitHub CLI: gh auth login
```

### Error: "remote already exists"

```
Fix: You already added the remote
Solution: git remote remove origin
Then: git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git
```

---

## 💡 USEFUL GIT COMMANDS

```powershell
# Check git status
git status

# See your commits
git log

# See remote info
git remote -v

# See branches
git branch -a

# See what will be pushed
git diff --cached

# Undo last commit (keep files)
git reset --soft HEAD~1

# Undo last commit (delete files)
git reset --hard HEAD~1

# See past commits
git reflog
```

---

## 🎯 COMPLETE WORKFLOW (Copy All)

Save this as a script and run:

**File: push-to-github.ps1**

```powershell
# Configure git
git config --global user.name "Ayush124421"
git config --global user.email "your-email@example.com"

# Navigate to project
cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: RAG Backend with Docker deployment"

# Add remote
git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git

# Rename branch
git branch -M main

# Push
git push -u origin main

Write-Host "✅ Push complete! Check GitHub: https://github.com/Ayush124421/Rag_Backend_api"
```

**To run the script:**

```powershell
# Navigate to where you saved the script
# Then run:
.\push-to-github.ps1

# If you get permission error:
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope CurrentUser
.\push-to-github.ps1
```

---

## 📞 QUICK REFERENCE

```
Install Git:
  → https://git-scm.com/download/win

Configure (first time):
  → git config --global user.name "Ayush124421"
  → git config --global user.email "your-email@example.com"

Navigate to project:
  → cd "C:\Users\super\OneDrive\Documents\Rag backend\news-rag-api"

Initialize:
  → git init

Add files:
  → git add .

Commit:
  → git commit -m "Your message"

Add remote:
  → git remote add origin https://github.com/Ayush124421/Rag_Backend_api.git

Push:
  → git push -u origin main

Check progress:
  → git log
  → git status
  → https://github.com/Ayush124421/Rag_Backend_api
```

---

## ✨ SUCCESS INDICATORS

```
✅ git --version shows a version number
✅ git status shows your files
✅ git commit succeeds
✅ git push completes without errors
✅ GitHub website shows your files
✅ Repository is visible at github.com/Ayush124421/Rag_Backend_api
```

---

**Time:** 10-15 minutes
**Difficulty:** Medium (command line)
**Result:** Code on GitHub ✅

---
