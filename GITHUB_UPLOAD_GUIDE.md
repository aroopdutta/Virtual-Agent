# How to Upload to GitHub - Manual Instructions

## 📋 Prerequisites

Before starting, ensure you have:
- [x] Git installed on your computer
- [x] A GitHub account
- [x] (Optional) GitHub Desktop app for easier management

## 🚀 Method 1: Using the Upload Script (Easiest)

```bash
cd agentic-fdd-tool
chmod +x upload-to-github.sh
./upload-to-github.sh
```

The script will guide you through the process. Just answer the questions!

---

## 🔧 Method 2: Manual Command Line Upload

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon (top right) → **"New repository"**
3. Fill in:
   - **Repository name:** `agentic-fdd-tool` (or your preferred name)
   - **Description:** "AI-powered tool for requirements analysis and code generation"
   - **Visibility:** Public or Private
   - **DO NOT** check "Initialize with README" (we already have files)
4. Click **"Create repository"**

### Step 2: Prepare Your Local Repository

Open terminal and navigate to the project:

```bash
cd agentic-fdd-tool

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Agentic AI FDD Tool"

# Rename branch to main (if needed)
git branch -M main
```

### Step 3: Connect to GitHub

**Replace YOUR-USERNAME and REPO-NAME with your actual values!**

#### Option A: Using HTTPS (Recommended for beginners)

```bash
# Add remote
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git

# Push to GitHub
git push -u origin main
```

When prompted:
- **Username:** Your GitHub username
- **Password:** Use a **Personal Access Token** (NOT your GitHub password)

**How to get a Personal Access Token:**
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "Agentic FDD Tool"
4. Select scope: **"repo"** (check the box)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

#### Option B: Using SSH (For advanced users)

First, set up SSH keys if you haven't:

```bash
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add this key to GitHub:
# Go to: https://github.com/settings/keys
# Click "New SSH key"
# Paste your public key
```

Then push:

```bash
# Add remote
git remote add origin git@github.com:YOUR-USERNAME/REPO-NAME.git

# Push to GitHub
git push -u origin main
```

---

## 💻 Method 3: Using GitHub Desktop (GUI)

1. **Download GitHub Desktop:**
   - Windows/Mac: https://desktop.github.com/
   - Install and sign in with your GitHub account

2. **Add your project:**
   - File → Add Local Repository
   - Choose the `agentic-fdd-tool` folder
   - Click "Add Repository"

3. **Create repository on GitHub:**
   - Click "Publish repository"
   - Name: `agentic-fdd-tool`
   - Description: "AI-powered requirements analysis tool"
   - Choose Public or Private
   - Uncheck "Keep this code private" if you want it public
   - Click "Publish repository"

4. **Done!** Your code is now on GitHub.

---

## 🔍 Verify Upload

After pushing, verify your upload:

1. Go to: `https://github.com/YOUR-USERNAME/REPO-NAME`
2. You should see all your files
3. Check that these files are present:
   - README.md
   - LICENSE
   - CONTRIBUTING.md
   - backend/ folder
   - frontend/ folder
   - docs/ folder

---

## 🎯 Next Steps After Upload

### 1. Update Repository Settings

Go to repository Settings:

**About section:**
- Add description: "AI-powered tool for requirements analysis, user story generation, and code generation"
- Add topics: `ai`, `requirements`, `agile`, `code-generation`, `firebase`, `react`, `nodejs`
- Add website URL (if deployed)

**Enable GitHub Actions:**
- Settings → Actions → General
- Allow all actions and reusable workflows

**Add Repository Secrets (for CI/CD):**
- Settings → Secrets and variables → Actions
- Add secrets:
  - `FIREBASE_TOKEN` - For Firebase deployment
  - `OPENAI_API_KEY` - For testing (if needed)

### 2. Protect Main Branch

- Settings → Branches → Add rule
- Branch name pattern: `main`
- Check "Require pull request reviews before merging"
- Check "Require status checks to pass before merging"

### 3. Update README Links

Edit README.md and replace these placeholders:
- `https://github.com/your-username/repo-name` → Your actual repo URL
- Update any other links as needed

### 4. Create First Release

- Go to Releases → "Create a new release"
- Tag version: `v1.0.0`
- Release title: "v1.0.0 - Initial Release"
- Description: Copy from CHANGELOG.md
- Attach files (optional)
- Publish release

---

## 🆘 Troubleshooting

### Problem: "Permission denied (publickey)"

**Solution:** You need to set up SSH keys or use HTTPS instead.

```bash
# Switch to HTTPS
git remote set-url origin https://github.com/YOUR-USERNAME/REPO-NAME.git
git push -u origin main
```

### Problem: "Authentication failed"

**Solution:** Use a Personal Access Token, not your password.
1. Create token: https://github.com/settings/tokens
2. Use token as password when prompted

### Problem: "Repository not found"

**Solution:** Make sure:
1. Repository exists on GitHub
2. Your username and repo name are correct
3. You have access to the repository

### Problem: "src refspec main does not match any"

**Solution:** Make sure you have commits:

```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

### Problem: Files not showing up on GitHub

**Solution:** Check your .gitignore:
```bash
# View ignored files
git status --ignored

# If needed, force add specific files
git add -f path/to/file
git commit -m "Add important file"
git push
```

---

## 📞 Need More Help?

If you're still having issues:

1. **Check Git status:**
   ```bash
   git status
   git remote -v
   ```

2. **Check for errors:**
   - Read error messages carefully
   - Search error on Google/Stack Overflow

3. **Alternative: Use GitHub's web interface**
   - Go to your repository on GitHub
   - Click "Add file" → "Upload files"
   - Drag and drop all your files
   - Commit changes

4. **Ask for help:**
   - Create an issue on GitHub
   - Share specific error messages
   - Include your OS and Git version

---

## ✅ Success Checklist

After upload, verify:
- [ ] All files are visible on GitHub
- [ ] README.md displays correctly
- [ ] .env files are NOT uploaded (should be in .gitignore)
- [ ] serviceAccountKey.json is NOT uploaded
- [ ] Repository is set to Public/Private as intended
- [ ] GitHub Actions workflow is visible
- [ ] License is correct
- [ ] Description and topics are added

---

## 🎉 You're Done!

Your Agentic AI FDD Tool is now on GitHub!

Share your repository:
```
https://github.com/YOUR-USERNAME/REPO-NAME
```

Next steps:
- Invite collaborators
- Set up CI/CD
- Deploy to production
- Share with the community

---

**Pro Tips:**

1. **Regular commits:** Commit your changes frequently
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```

2. **Use branches:** For new features
   ```bash
   git checkout -b feature/new-agent
   # Make changes
   git push -u origin feature/new-agent
   ```

3. **Pull before push:** If working in a team
   ```bash
   git pull origin main
   git push
   ```

4. **Keep sensitive data out:** Never commit:
   - API keys
   - Passwords
   - Service account files
   - .env files

Happy coding! 🚀
