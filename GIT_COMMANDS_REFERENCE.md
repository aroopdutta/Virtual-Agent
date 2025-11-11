# Git Commands Quick Reference

## 📋 Essential Commands for This Project

### Initial Setup (One Time)

```bash
# 1. Navigate to project
cd agentic-fdd-tool

# 2. Initialize Git (if needed)
git init

# 3. Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git

# 4. Check remote is set correctly
git remote -v
```

### Daily Workflow

```bash
# 1. Check status of your files
git status

# 2. Add files to staging
git add .                    # Add all files
git add filename.js          # Add specific file
git add backend/             # Add entire folder

# 3. Commit changes
git commit -m "Your message here"

# 4. Push to GitHub
git push origin main
```

### Working with Branches

```bash
# Create new branch
git checkout -b feature/new-feature

# Switch between branches
git checkout main
git checkout feature/new-feature

# Push branch to GitHub
git push -u origin feature/new-feature

# Merge branch into main
git checkout main
git merge feature/new-feature

# Delete branch
git branch -d feature/new-feature
```

### Syncing with GitHub

```bash
# Get latest changes from GitHub
git pull origin main

# See commit history
git log
git log --oneline

# See what changed
git diff
```

### Undoing Changes

```bash
# Undo changes in working directory
git checkout -- filename.js

# Unstage file
git reset filename.js

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes) - CAREFUL!
git reset --hard HEAD~1
```

### Common Scenarios

#### Scenario 1: First time pushing to GitHub

```bash
cd agentic-fdd-tool
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
git push -u origin main
```

#### Scenario 2: Regular updates after initial push

```bash
# Make your changes to files
git add .
git commit -m "Added new feature"
git push
```

#### Scenario 3: Fixing a mistake in last commit

```bash
# Make your fix
git add .
git commit --amend -m "Fixed message"
git push --force
```

#### Scenario 4: Working with collaborators

```bash
# Always pull before starting work
git pull origin main

# Make your changes
git add .
git commit -m "Your changes"

# Pull again before pushing
git pull origin main

# Push your changes
git push
```

#### Scenario 5: Accidentally committed sensitive files

```bash
# Remove from Git but keep locally
git rm --cached .env
git rm --cached backend/config/serviceAccountKey.json

# Commit the removal
git commit -m "Remove sensitive files"
git push

# Make sure .gitignore has these files
echo ".env" >> .gitignore
echo "serviceAccountKey.json" >> .gitignore
git add .gitignore
git commit -m "Update gitignore"
git push
```

### Configuration

```bash
# Set your identity (first time)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Check configuration
git config --list

# Set default branch name
git config --global init.defaultBranch main
```

### Getting Help

```bash
# Get help for any command
git help <command>
git help commit
git help push

# Quick reference
git <command> --help
```

## 🔐 Authentication

### Using Personal Access Token (HTTPS)

1. Create token at: https://github.com/settings/tokens
2. When pushing, use token as password

```bash
# Cache credentials (so you don't type token every time)
git config --global credential.helper cache

# Or store permanently (less secure)
git config --global credential.helper store
```

### Using SSH

1. Generate SSH key:
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

2. Add to GitHub: https://github.com/settings/keys

3. Change remote to SSH:
```bash
git remote set-url origin git@github.com:YOUR-USERNAME/REPO-NAME.git
```

## 🎯 Best Practices

### Commit Messages

Good commit messages:
```bash
git commit -m "feat: add code generation agent"
git commit -m "fix: resolve authentication error"
git commit -m "docs: update setup guide"
git commit -m "refactor: improve error handling"
```

Bad commit messages:
```bash
git commit -m "updates"
git commit -m "fixed stuff"
git commit -m "changes"
```

### When to Commit

- ✅ After completing a feature
- ✅ After fixing a bug
- ✅ Before switching tasks
- ✅ At end of work session
- ❌ Committing broken code
- ❌ Committing secrets/keys

### .gitignore Essentials

Always exclude:
```
node_modules/
.env
*.log
build/
dist/
.DS_Store
serviceAccountKey.json
```

## 🆘 Common Errors & Solutions

### "fatal: not a git repository"
```bash
git init
```

### "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
```

### "Updates were rejected"
```bash
git pull origin main --rebase
git push
```

### "Please tell me who you are"
```bash
git config --global user.email "you@example.com"
git config --global user.name "Your Name"
```

### Merge conflict
```bash
# 1. Edit conflicted files
# 2. Remove conflict markers (<<<<<<, ======, >>>>>>)
# 3. Stage resolved files
git add filename.js
# 4. Complete merge
git commit
```

## 📱 Useful Aliases

Add to your ~/.gitconfig:

```bash
[alias]
    st = status
    co = checkout
    br = branch
    ci = commit
    unstage = reset HEAD --
    last = log -1 HEAD
    visual = log --oneline --graph --decorate --all
```

Use them like:
```bash
git st          # Instead of git status
git co main     # Instead of git checkout main
git visual      # See commit graph
```

## 🔗 Helpful Resources

- Official Git Documentation: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com/
- Interactive Git Tutorial: https://learngitbranching.js.org/
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

## 💡 Pro Tips

1. **Commit often**: Small, focused commits are better than large ones
2. **Pull before push**: Always sync before pushing
3. **Use branches**: Keep main branch stable
4. **Review before commit**: Use `git diff` to see changes
5. **Write good messages**: Future you will thank you
6. **Never commit secrets**: Use .env files and .gitignore

---

Keep this file handy for quick reference! 📚
