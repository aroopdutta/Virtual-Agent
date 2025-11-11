#!/bin/bash

# Agentic FDD Tool - GitHub Upload Script
# This script helps you upload the project to GitHub

echo "🚀 Agentic FDD Tool - GitHub Upload Assistant"
echo "=============================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git is not installed. Please install Git first.${NC}"
    echo "Visit: https://git-scm.com/downloads"
    exit 1
fi

echo -e "${GREEN}✅ Git is installed${NC}"
echo ""

# Get user input
echo "Please provide the following information:"
echo ""

read -p "1. Your GitHub username: " GITHUB_USERNAME
read -p "2. Repository name (e.g., agentic-fdd-tool): " REPO_NAME
read -p "3. Is this a new repository? (y/n): " IS_NEW_REPO
read -p "4. Do you want to use SSH or HTTPS? (ssh/https): " AUTH_METHOD

echo ""
echo "Configuration:"
echo "  Username: $GITHUB_USERNAME"
echo "  Repository: $REPO_NAME"
echo "  New Repo: $IS_NEW_REPO"
echo "  Auth Method: $AUTH_METHOD"
echo ""

read -p "Is this correct? (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ]; then
    echo "Upload cancelled."
    exit 0
fi

echo ""
echo "🔧 Setting up Git repository..."

# Initialize git if not already initialized
if [ ! -d .git ]; then
    git init
    echo -e "${GREEN}✅ Git repository initialized${NC}"
else
    echo -e "${YELLOW}⚠️  Git repository already exists${NC}"
fi

# Set remote URL based on authentication method
if [ "$AUTH_METHOD" = "ssh" ]; then
    REMOTE_URL="git@github.com:$GITHUB_USERNAME/$REPO_NAME.git"
else
    REMOTE_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"
fi

# Check if remote already exists
if git remote | grep -q "^origin$"; then
    echo "Updating remote origin..."
    git remote set-url origin $REMOTE_URL
else
    echo "Adding remote origin..."
    git remote add origin $REMOTE_URL
fi

echo -e "${GREEN}✅ Remote configured: $REMOTE_URL${NC}"
echo ""

# Create/update .gitignore if needed
if [ ! -f .gitignore ]; then
    echo "Creating .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Firebase
firebase-debug.log
.firebase/
serviceAccountKey.json
**/config/serviceAccountKey.json

# Logs
logs/
*.log

# Build
build/
dist/

# IDE
.vscode/
.idea/
.DS_Store
EOF
    echo -e "${GREEN}✅ .gitignore created${NC}"
fi

echo ""
echo "📦 Staging files..."

# Add all files
git add .

echo -e "${GREEN}✅ Files staged${NC}"
echo ""

echo "📝 Creating commit..."

# Commit
git commit -m "Initial commit: Agentic AI FDD Tool with 6 AI agents

Features:
- Requirement Understanding Agent
- User Story Generation Agent
- Functional Design Agent
- Implementation Agent (Code Generation)
- Collaboration Agent (Jira, Email, Teams)
- Learning Agent

Tech Stack:
- Frontend: React + Material-UI
- Backend: Node.js + Express
- Database: Firebase Firestore
- AI: OpenAI/Claude/Hugging Face/Ollama support"

echo -e "${GREEN}✅ Commit created${NC}"
echo ""

# Create main branch if needed
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "Renaming branch to main..."
    git branch -M main
fi

echo ""
echo "🚀 Ready to push to GitHub!"
echo ""

if [ "$IS_NEW_REPO" = "y" ]; then
    echo -e "${YELLOW}📋 IMPORTANT: Before running the push command below:${NC}"
    echo ""
    echo "1. Go to GitHub: https://github.com/new"
    echo "2. Create a new repository named: $REPO_NAME"
    echo "3. Do NOT initialize with README, .gitignore, or license"
    echo "4. Click 'Create repository'"
    echo ""
    if [ "$AUTH_METHOD" = "https" ]; then
        echo "5. You'll need a Personal Access Token for HTTPS"
        echo "   Create one at: https://github.com/settings/tokens"
        echo "   - Select 'repo' scope"
        echo "   - Copy the token"
        echo "   - Use it as password when prompted"
    fi
    echo ""
    read -p "Press Enter once you've created the repository..."
fi

echo ""
echo "Pushing to GitHub..."
echo ""

# Push to GitHub
if git push -u origin main; then
    echo ""
    echo -e "${GREEN}🎉 SUCCESS! Your project is now on GitHub!${NC}"
    echo ""
    echo "View your repository at:"
    echo "https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    echo ""
    echo "Next steps:"
    echo "1. Add repository secrets for CI/CD:"
    echo "   - FIREBASE_TOKEN (for deployment)"
    echo "2. Enable GitHub Actions in repository settings"
    echo "3. Update README.md with your repository URL"
    echo "4. Invite collaborators if needed"
    echo ""
else
    echo ""
    echo -e "${RED}❌ Push failed!${NC}"
    echo ""
    echo "Common issues:"
    echo ""
    if [ "$AUTH_METHOD" = "https" ]; then
        echo "1. Authentication failed:"
        echo "   - Make sure you're using a Personal Access Token, not your password"
        echo "   - Create token at: https://github.com/settings/tokens"
        echo "   - Token needs 'repo' scope"
        echo ""
    else
        echo "1. SSH key not set up:"
        echo "   - Generate SSH key: ssh-keygen -t ed25519 -C 'your_email@example.com'"
        echo "   - Add to GitHub: https://github.com/settings/keys"
        echo ""
    fi
    echo "2. Repository doesn't exist:"
    echo "   - Create it at: https://github.com/new"
    echo ""
    echo "3. Try again with: git push -u origin main"
    exit 1
fi
