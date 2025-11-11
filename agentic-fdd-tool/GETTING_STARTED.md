# Getting Started - Agentic AI FDD Tool

## 🚀 Quick Start (5 Minutes)

This guide will get you up and running quickly for development.

### Step 1: Prerequisites Check

Ensure you have:
- [x] Node.js 18+ (`node --version`)
- [x] npm 8+ (`npm --version`)
- [x] Git (`git --version`)

### Step 2: Firebase Setup (3 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project" → Enter name → Create
3. Enable **Firestore Database** (Start in production mode)
4. Enable **Authentication** (Email/Password + Google)
5. Go to Project Settings → Service Accounts → Generate Private Key
6. Download the JSON file

### Step 3: AI Provider Setup (2 minutes)

**For Quick Start with OpenAI:**
1. Visit https://platform.openai.com/api-keys
2. Create new secret key
3. Copy the key (starts with `sk-...`)

**For Free Option (Hugging Face):**
1. Visit https://huggingface.co/settings/tokens
2. Create new token
3. Copy the token

### Step 4: Install & Configure

```bash
# Clone or navigate to project
cd agentic-fdd-tool

# Backend setup
cd backend
npm install
cp .env.example .env
# Edit .env and add:
#   - Firebase credentials from Step 2
#   - OpenAI API key from Step 3
#   - Set FRONTEND_URL=http://localhost:3000

# Frontend setup
cd ../frontend
npm install
cp .env.example .env
# Edit .env and add Firebase config from:
#   Firebase Console → Project Settings → Your apps → Web app

# Return to root
cd ..
```

### Step 5: Run the Application

```bash
# Terminal 1 - Backend
cd backend
npm run dev
# Should see: "Server running on port 5000"

# Terminal 2 - Frontend
cd frontend
npm start
# Browser will open automatically at http://localhost:3000
```

### Step 6: Test It Out!

1. **Sign up** with email/password
2. Click **"New Requirement"**
3. Enter this example:
   ```
   I need a blog system where users can create, edit, and delete 
   their own posts. Each post should have a title, content, and 
   tags. Users should be able to search posts by tags.
   ```
4. Click **"Analyze Requirement"**
5. Answer any follow-up questions
6. Click **"Generate User Stories"**
7. View your AI-generated user stories!
8. Go to **"Code Generation"** to generate implementation code

## 🎯 What's Next?

- **Explore**: Try different requirements and tech stacks
- **Customize**: Modify prompts in `backend/src/agents/`
- **Integrate**: Set up Jira, Email, Teams (optional)
- **Deploy**: Follow [DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md)

## 🔑 Quick Reference - Environment Variables

### Backend (Minimum Required)
```env
PORT=5000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-service-account@....iam.gserviceaccount.com
OPENAI_API_KEY=sk-your-key
AI_PROVIDER=openai
FRONTEND_URL=http://localhost:3000
```

### Frontend (Minimum Required)
```env
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123:web:abc
REACT_APP_API_URL=http://localhost:5000/api
```

## 🆘 Common Issues

**Port 5000 already in use?**
```bash
# Change PORT in backend/.env to 5001
PORT=5001
# And update REACT_APP_API_URL in frontend/.env
REACT_APP_API_URL=http://localhost:5001/api
```

**Firebase connection error?**
- Check if service account JSON is valid
- Verify Firestore is enabled
- Ensure project ID matches

**AI API not working?**
- Verify API key is correct
- Check you have credits/quota
- Try switching to free provider (Hugging Face or Ollama)

**Can't sign up?**
- Enable Email/Password authentication in Firebase Console
- Check frontend .env has correct Firebase config

## 📖 Full Documentation

- **Complete Setup**: [SETUP_GUIDE.md](./docs/SETUP_GUIDE.md)
- **Deployment**: [DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md)
- **Architecture**: [PROJECT_DOCUMENTATION.md](./docs/PROJECT_DOCUMENTATION.md)

## 💡 Pro Tips

1. **Use GPT-4 for Best Results**: Set model to `gpt-4-turbo-preview` in agent code
2. **Save API Costs**: Enable caching for similar requests
3. **Better Stories**: Provide detailed context in requirements
4. **Test Mode**: Use `ollama` locally for unlimited free testing

---

Need help? Check the troubleshooting section or create an issue!
