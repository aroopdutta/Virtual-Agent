# Setup Guide - Agentic AI FDD Tool

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.x or higher)
- **npm** or **yarn** (v8.x or higher)
- **Git**
- **Firebase CLI**
- **Code Editor** (VS Code recommended)

## Step 1: Clone the Repository

```bash
git clone https://github.com/your-org/agentic-fdd-tool.git
cd agentic-fdd-tool
```

## Step 2: Firebase Setup

### 2.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `agentic-fdd-tool`
4. Enable Google Analytics (optional)
5. Create project

### 2.2 Enable Firebase Services

**Firestore Database:**
1. Go to Firestore Database
2. Click "Create Database"
3. Start in **production mode**
4. Choose location closest to your users
5. Click "Enable"

**Authentication:**
1. Go to Authentication
2. Click "Get Started"
3. Enable **Email/Password** sign-in
4. Enable **Google** sign-in
5. Add authorized domain if needed

**Storage:**
1. Go to Storage
2. Click "Get Started"
3. Start in **production mode**
4. Choose same location as Firestore

### 2.3 Get Firebase Configuration

1. Go to Project Settings (⚙️ icon)
2. Scroll to "Your apps"
3. Click "Add app" → Web (</> icon)
4. Register app with nickname
5. Copy the configuration object

**Save this configuration - you'll need it!**

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID"
};
```

### 2.4 Generate Service Account Key

1. Go to Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Save the JSON file as `serviceAccountKey.json`
4. **Keep this file secure - never commit to Git!**

## Step 3: AI API Setup

### Option 1: OpenAI API (Recommended, Paid)

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account or sign in
3. Navigate to API Keys
4. Click "Create new secret key"
5. Copy and save the key securely

**Cost:** ~$0.002 per 1K tokens (GPT-3.5) or ~$0.01 per 1K tokens (GPT-4)

### Option 2: Anthropic Claude API (Alternative, Paid)

1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Create an account
3. Generate API key
4. Copy and save the key

**Cost:** Similar to OpenAI

### Option 3: Hugging Face API (Free Tier Available)

1. Go to [Hugging Face](https://huggingface.co/)
2. Create account
3. Go to Settings → Access Tokens
4. Create new token with "read" permission
5. Copy the token

**Free tier:** Limited requests per month

### Option 4: Local LLM (Free, Requires Setup)

For completely free solution:
1. Install Ollama: https://ollama.ai/
2. Pull a model: `ollama pull llama2`
3. Use local endpoint

## Step 4: Backend Setup

### 4.1 Navigate to Backend Directory

```bash
cd backend
```

### 4.2 Install Dependencies

```bash
npm install
```

### 4.3 Create Environment File

Create `.env` file in backend directory:

```bash
# Server Configuration
PORT=5000
NODE_ENV=development

# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_CLIENT_ID=your-client-id

# AI API Configuration (Choose one)
# Option 1: OpenAI
OPENAI_API_KEY=sk-your-openai-key
AI_PROVIDER=openai

# Option 2: Anthropic Claude
# ANTHROPIC_API_KEY=sk-ant-your-key
# AI_PROVIDER=anthropic

# Option 3: Hugging Face
# HUGGINGFACE_API_KEY=hf_your-key
# AI_PROVIDER=huggingface

# Option 4: Local Ollama
# OLLAMA_BASE_URL=http://localhost:11434
# AI_PROVIDER=ollama

# Jira Integration (Optional)
JIRA_HOST=your-company.atlassian.net
JIRA_EMAIL=your-email@company.com
JIRA_API_TOKEN=your-jira-token

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Microsoft Teams Webhook (Optional)
TEAMS_WEBHOOK_URL=https://outlook.office.com/webhook/...

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

### 4.4 Add Service Account Key

Copy your `serviceAccountKey.json` to `backend/config/`:

```bash
mkdir -p config
cp /path/to/serviceAccountKey.json config/
```

### 4.5 Initialize Firestore Security Rules

Create `firestore.rules`:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Projects
    match /projects/{projectId} {
      allow read: if request.auth != null && 
        request.auth.uid in resource.data.members;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        request.auth.uid == resource.data.owner;
    }
    
    // Requirements
    match /requirements/{reqId} {
      allow read, write: if request.auth != null;
    }
    
    // User Stories
    match /stories/{storyId} {
      allow read, write: if request.auth != null;
    }
    
    // FDDs
    match /fdds/{fddId} {
      allow read, write: if request.auth != null;
    }
    
    // Generated Code
    match /generated_code/{codeId} {
      allow read, write: if request.auth != null;
    }
    
    // Feedback
    match /feedback/{feedbackId} {
      allow create: if request.auth != null;
      allow read: if request.auth != null;
    }
  }
}
```

Deploy rules:
```bash
firebase deploy --only firestore:rules
```

## Step 5: Frontend Setup

### 5.1 Navigate to Frontend Directory

```bash
cd ../frontend
```

### 5.2 Install Dependencies

```bash
npm install
```

### 5.3 Create Environment File

Create `.env` file in frontend directory:

```bash
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id

# Backend API URL
REACT_APP_API_URL=http://localhost:5000/api

# App Configuration
REACT_APP_NAME="Agentic FDD Tool"
REACT_APP_VERSION=1.0.0
```

## Step 6: Database Initialization

### 6.1 Run Backend to Initialize Collections

```bash
cd backend
npm run init-db
```

This will create necessary Firestore collections and indexes.

### 6.2 Create Firestore Indexes

Go to Firebase Console → Firestore → Indexes and create:

**Index 1:**
- Collection: `projects`
- Fields: `owner` (Ascending), `createdAt` (Descending)

**Index 2:**
- Collection: `stories`
- Fields: `projectId` (Ascending), `priority` (Ascending), `createdAt` (Descending)

**Index 3:**
- Collection: `feedback`
- Fields: `userId` (Ascending), `rating` (Ascending), `createdAt` (Descending)

## Step 7: Running the Application

### 7.1 Start Backend Server

```bash
cd backend
npm run dev
```

The backend should start on `http://localhost:5000`

### 7.2 Start Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm start
```

The frontend should open automatically at `http://localhost:3000`

## Step 8: Verification

### 8.1 Check Backend Health

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "services": {
    "firebase": "connected",
    "ai": "configured"
  }
}
```

### 8.2 Test Frontend

1. Open browser to `http://localhost:3000`
2. Sign up with email/password
3. Create a new project
4. Test requirement parsing

## Step 9: Optional Integrations

### 9.1 Jira Integration

1. Get Jira API token:
   - Go to https://id.atlassian.com/manage/api-tokens
   - Create API token
   - Add to `.env` file

2. Test connection:
```bash
curl -X POST http://localhost:5000/api/test/jira \
  -H "Content-Type: application/json" \
  -d '{"test": true}'
```

### 9.2 Email Integration

For Gmail:
1. Enable 2-factor authentication
2. Generate app password:
   - Go to Google Account → Security
   - App passwords
   - Generate password
   - Add to `.env` as `SMTP_PASS`

### 9.3 Microsoft Teams Integration

1. Create incoming webhook in Teams
2. Copy webhook URL
3. Add to `.env` as `TEAMS_WEBHOOK_URL`

## Step 10: Testing

### 10.1 Run Backend Tests

```bash
cd backend
npm test
```

### 10.2 Run Frontend Tests

```bash
cd frontend
npm test
```

## Common Issues and Solutions

### Issue 1: Firebase Connection Error

**Solution:**
- Verify `serviceAccountKey.json` is in correct location
- Check Firebase project ID in `.env`
- Ensure Firestore is enabled in Firebase Console

### Issue 2: AI API Rate Limit

**Solution:**
- Check API key validity
- Monitor usage in provider dashboard
- Implement request caching
- Use free tier alternatives for development

### Issue 3: CORS Errors

**Solution:**
- Ensure backend `FRONTEND_URL` matches frontend URL
- Check Express CORS configuration
- Clear browser cache

### Issue 4: Port Already in Use

**Solution:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change port in .env
PORT=5001
```

### Issue 5: NPM Install Fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

### 1. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes and Test
```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm start
```

### 3. Run Tests
```bash
npm test
```

### 4. Commit Changes
```bash
git add .
git commit -m "feat: description of changes"
git push origin feature/your-feature-name
```

### 5. Create Pull Request
- Go to GitHub repository
- Create pull request
- Add description and reviewers

## Next Steps

1. Review [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for production deployment
2. Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API details
3. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for system design
4. See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines

## Support

If you encounter issues:
1. Check logs: `backend/logs/` and browser console
2. Review documentation
3. Search existing issues on GitHub
4. Create new issue with:
   - Error message
   - Steps to reproduce
   - Environment details
   - Logs

## Resources

- Firebase Documentation: https://firebase.google.com/docs
- OpenAI API Docs: https://platform.openai.com/docs
- React Documentation: https://react.dev/
- Node.js Best Practices: https://github.com/goldbergyoni/nodebestpractices
- Express.js Guide: https://expressjs.com/
