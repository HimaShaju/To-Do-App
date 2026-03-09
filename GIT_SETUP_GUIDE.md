# Git Setup and Push Guide

Complete guide to push your Smart Todo App to GitHub.

---

## 📋 Prerequisites

- Git installed on your system
- GitHub account created
- Repository created at: https://github.com/HimaShaju/To-Do-App

---

## 🚀 Step-by-Step Guide

### 1. Navigate to Project Root

```bash
cd "C:\Users\hp\Desktop\To-Do App"
```

### 2. Initialize Git Repository

```bash
git init
```

### 3. Configure Git (First Time Only)

```bash
# Set your name
git config --global user.name "Hima Shaju"

# Set your email (use your GitHub email)
git config --global user.email "your-email@example.com"
```

### 4. Add Remote Repository

```bash
git remote add origin https://github.com/HimaShaju/To-Do-App.git
```

### 5. Check Current Status

```bash
git status
```

### 6. Add All Files

```bash
git add .
```

### 7. Commit Changes

```bash
git commit -m "Initial commit: Complete Smart Todo App with React Native and Node.js backend"
```

### 8. Push to GitHub

```bash
# Push to main branch
git push -u origin main

# If main branch doesn't exist, create it
git branch -M main
git push -u origin main
```

---

## 🔐 Authentication Options

### Option 1: Personal Access Token (Recommended)

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select scopes: `repo` (full control)
4. Copy the token
5. When prompted for password, use the token instead

### Option 2: SSH Key

```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH and GPG keys → New SSH key

# Change remote to SSH
git remote set-url origin git@github.com:HimaShaju/To-Do-App.git
```

---

## 📝 Complete Command Sequence

```bash
# Navigate to project
cd "C:\Users\hp\Desktop\To-Do App"

# Initialize Git
git init

# Configure Git (if not done before)
git config --global user.name "Hima Shaju"
git config --global user.email "your-email@example.com"

# Add remote
git remote add origin https://github.com/HimaShaju/To-Do-App.git

# Check status
git status

# Add all files
git add .

# Commit
git commit -m "Initial commit: Complete Smart Todo App with React Native and Node.js backend"

# Create main branch and push
git branch -M main
git push -u origin main
```

---

## 🔍 Verify Files Before Pushing

### Check What Will Be Committed

```bash
git status
```

### Check Ignored Files

```bash
git status --ignored
```

### View Staged Changes

```bash
git diff --staged
```

---

## 📦 What Gets Pushed

### Included Files
✅ Source code (SmartTodoApp/src/)
✅ Backend code (backend/)
✅ Configuration files (package.json, tsconfig.json, etc.)
✅ Documentation (*.md files)
✅ README.md
✅ .gitignore

### Excluded Files (via .gitignore)
❌ node_modules/
❌ .env files
❌ Build outputs
❌ OS files (.DS_Store, Thumbs.db)
❌ IDE files (.vscode/, .idea/)
❌ Log files

---

## 🛠️ Troubleshooting

### Issue: Remote Already Exists

```bash
# Remove existing remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/HimaShaju/To-Do-App.git
```

### Issue: Branch Already Exists

```bash
# Force push (use with caution)
git push -u origin main --force
```

### Issue: Large Files

```bash
# Check file sizes
git ls-files -z | xargs -0 du -h | sort -h

# Remove large files from staging
git rm --cached path/to/large/file
```

### Issue: Authentication Failed

```bash
# Use Personal Access Token instead of password
# Or setup SSH key (see above)
```

### Issue: Merge Conflicts

```bash
# Pull latest changes first
git pull origin main --rebase

# Resolve conflicts, then
git add .
git rebase --continue
git push origin main
```

---

## 📊 After Pushing

### Verify on GitHub

1. Go to https://github.com/HimaShaju/To-Do-App
2. Check that all files are present
3. Verify README.md displays correctly
4. Check that .gitignore is working (no node_modules/)

### Update Repository Settings

1. Add description: "Full-stack task management app with React Native and Node.js"
2. Add topics: `react-native`, `typescript`, `nodejs`, `mongodb`, `todo-app`
3. Add website URL (if deployed)
4. Enable Issues for bug tracking
5. Add LICENSE file if needed

---

## 🔄 Future Updates

### Making Changes

```bash
# Make your changes to files

# Check what changed
git status

# Add changes
git add .

# Commit with descriptive message
git commit -m "Add feature: Task categories"

# Push to GitHub
git push origin main
```

### Creating Branches

```bash
# Create and switch to new branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push branch to GitHub
git push origin feature/new-feature

# Create Pull Request on GitHub
```

---

## 📋 Git Best Practices

### Commit Messages

✅ Good:
```
"Add user authentication with Firebase"
"Fix: Task deletion not working"
"Update: Improve UI with Material Design"
"Docs: Add API documentation"
```

❌ Bad:
```
"Update"
"Fix bug"
"Changes"
"asdf"
```

### Commit Frequency

- Commit after completing a feature
- Commit before making major changes
- Commit at the end of each work session
- Don't commit broken code

### Branch Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - New features
- `bugfix/*` - Bug fixes
- `hotfix/*` - Urgent fixes

---

## 🎯 Quick Commands Reference

```bash
# Status
git status

# Add files
git add .
git add filename

# Commit
git commit -m "message"

# Push
git push origin main

# Pull
git pull origin main

# View history
git log
git log --oneline

# View remotes
git remote -v

# Create branch
git checkout -b branch-name

# Switch branch
git checkout branch-name

# Merge branch
git merge branch-name

# Delete branch
git branch -d branch-name

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## ✅ Checklist

Before pushing:
- [ ] All code is working
- [ ] Tests pass (if any)
- [ ] Documentation is updated
- [ ] .env files are not included
- [ ] node_modules/ is not included
- [ ] README.md is complete
- [ ] .gitignore is configured
- [ ] Commit message is descriptive

After pushing:
- [ ] Verify files on GitHub
- [ ] Check README displays correctly
- [ ] Add repository description
- [ ] Add topics/tags
- [ ] Enable Issues
- [ ] Add collaborators (if any)

---

## 🎉 Success!

Your Smart Todo App is now on GitHub! 🚀

**Repository URL**: https://github.com/HimaShaju/To-Do-App

Share it with the world! 🌟

---

## 📞 Need Help?

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
