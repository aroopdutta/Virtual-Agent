# Agentic AI FDD Tool

> Transform natural language requirements into structured user stories, functional design documents, and production-ready code using AI agents.

## 🌟 Overview

The Agentic AI FDD Tool is an intelligent system that automates the software requirements analysis and code generation process using multiple AI agents. It helps teams:

- Parse natural language requirements
- Generate structured user stories with acceptance criteria
- Create comprehensive Functional Design Documents (FDD)
- Generate production-ready code in multiple tech stacks
- Facilitate team collaboration
- Learn from feedback to improve over time

## 🤖 AI Agents

### 1. Requirement Understanding Agent
- Parses natural language input
- Identifies ambiguities and missing details
- Asks intelligent follow-up questions
- Extracts entities, intents, and scope

### 2. User Story Generation Agent
- Converts requirements into structured user stories
- Generates acceptance criteria and edge cases
- Suggests story splitting and prioritization
- Creates test scenarios

### 3. Functional Design Agent
- Aggregates stories into comprehensive FDD
- Generates workflows and diagrams
- Extracts business rules
- Provides best practice recommendations

### 4. Implementation Agent
- Generates code for multiple tech stacks
- Creates frontend components
- Builds backend APIs
- Generates database schemas
- Creates test suites
- Provides integration guides

### 5. Collaboration Agent
- Sends stakeholder updates
- Integrates with Jira
- Sends email notifications
- Posts to Microsoft Teams

### 6. Learning Agent
- Collects and analyzes feedback
- Identifies patterns
- Improves future outputs
- Provides personalized recommendations

## 🛠️ Technology Stack

### Frontend
- React 18
- Material-UI
- React Router
- Firebase Auth
- Axios
- React Syntax Highlighter

### Backend
- Node.js 18
- Express
- Firebase Admin SDK
- OpenAI / Claude / Hugging Face / Ollama (configurable)
- Nodemailer
- Bull (job queue)

### Database
- Firebase Firestore
- Firebase Authentication
- Firebase Storage

### AI Providers
- OpenAI (GPT-4, GPT-3.5)
- Anthropic Claude
- Hugging Face (free tier)
- Ollama (local, free)

## 📁 Project Structure

```
agentic-fdd-tool/
├── backend/
│   ├── src/
│   │   ├── agents/
│   │   │   ├── requirementAgent.js
│   │   │   ├── userStoryAgent.js
│   │   │   ├── functionalDesignAgent.js
│   │   │   ├── implementationAgent.js
│   │   │   ├── collaborationAgent.js
│   │   │   └── learningAgent.js
│   │   ├── routes/
│   │   │   ├── agentRoutes.js
│   │   │   ├── projectRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   └── healthRoutes.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── config/
│   │   │   ├── firebase.js
│   │   │   └── aiService.js
│   │   ├── utils/
│   │   │   └── logger.js
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── RequirementInput.js
│   │   │   ├── UserStories.js
│   │   │   ├── FDDView.js
│   │   │   ├── CodeGeneration.js
│   │   │   └── Settings.js
│   │   ├── services/
│   │   │   ├── firebase.js
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
└── docs/
    ├── PROJECT_DOCUMENTATION.md
    ├── SETUP_GUIDE.md
    └── DEPLOYMENT_GUIDE.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Firebase account
- OpenAI API key (or alternative AI provider)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd agentic-fdd-tool
```

2. **Setup Backend**
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your credentials
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your Firebase config
```

4. **Start Development Servers**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

5. **Open Application**
```
http://localhost:3000
```

## ⚙️ Configuration

### Backend Environment Variables

Create `backend/.env`:

```env
# Server
PORT=5000
NODE_ENV=development

# Firebase
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com

# AI Provider (choose one)
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...

# OR use Anthropic
# AI_PROVIDER=anthropic
# ANTHROPIC_API_KEY=sk-ant-...

# OR use Hugging Face (free)
# AI_PROVIDER=huggingface
# HUGGINGFACE_API_KEY=hf_...

# OR use Ollama (local, free)
# AI_PROVIDER=ollama
# OLLAMA_BASE_URL=http://localhost:11434

# Collaboration (optional)
JIRA_HOST=your-company.atlassian.net
JIRA_EMAIL=your-email@company.com
JIRA_API_TOKEN=your-token

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

TEAMS_WEBHOOK_URL=https://outlook.office.com/webhook/...

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables

Create `frontend/.env`:

```env
# Firebase
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123

# Backend API
REACT_APP_API_URL=http://localhost:5000/api
```

## 📖 Usage Guide

### 1. Create Account
- Navigate to the application
- Sign up with email/password or Google

### 2. Input Requirement
- Go to "New Requirement"
- Describe your feature in natural language
- Answer clarifying questions from the AI

Example:
```
I need a user authentication system where users can sign up with 
email/password or Google OAuth, reset their password if forgotten, 
and maintain an active session for 7 days.
```

### 3. Review Parsed Requirement
- Review identified entities
- Address any ambiguities
- Confirm scope

### 4. Generate User Stories
- Click "Generate User Stories"
- Review generated stories with:
  - Description (As a [user], I want [goal], so that [benefit])
  - Acceptance criteria
  - Edge cases
  - Priority and estimation

### 5. Generate Code
- Go to "Code Generation"
- Select user story
- Choose tech stack
- Generate implementation
- Download generated files

### 6. Generate FDD
- Navigate to FDD view
- Generate comprehensive functional design document
- Export as PDF or Markdown

### 7. Collaborate
- Share with team members
- Sync to Jira
- Send email updates

## 🔧 AI Provider Setup

### OpenAI (Recommended)

1. Sign up at https://platform.openai.com/
2. Create API key
3. Add to `.env`:
```env
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
```

Cost: ~$0.002/1K tokens (GPT-3.5) or ~$0.01/1K tokens (GPT-4)

### Hugging Face (Free Tier)

1. Sign up at https://huggingface.co/
2. Get API token
3. Add to `.env`:
```env
AI_PROVIDER=huggingface
HUGGINGFACE_API_KEY=hf_...
```

### Ollama (Local, Free)

1. Install: https://ollama.ai/
2. Pull model:
```bash
ollama pull llama2
```
3. Add to `.env`:
```env
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
```

## 🎯 Supported Tech Stacks for Code Generation

The Implementation Agent supports:

1. **React + Node.js + Firebase**
2. **React + Node.js + MongoDB**
3. **Vue.js + Express + PostgreSQL**
4. **Angular + NestJS + MySQL**
5. **React Native + Firebase** (mobile)

Custom stacks can be configured via API.

## 📊 API Endpoints

### Agents

- `POST /api/agents/parse-requirement` - Parse natural language requirement
- `POST /api/agents/generate-stories` - Generate user stories
- `POST /api/agents/generate-fdd` - Generate FDD
- `POST /api/agents/generate-code` - Generate implementation code
- `GET /api/agents/tech-stacks` - Get supported tech stacks
- `POST /api/agents/feedback` - Submit feedback for learning

### Projects

- `GET /api/projects` - Get user's projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Collaboration

- `POST /api/agents/collaborate/jira` - Create Jira epic
- `POST /api/agents/collaborate/email` - Send email update
- `POST /api/agents/collaborate/teams` - Send Teams notification

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📦 Deployment

See [DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md) for detailed deployment instructions for:

- Firebase Hosting + Cloud Functions
- Heroku
- AWS
- Docker + Cloud Run
- Self-hosted VPS

## 📚 Documentation

- [Complete Project Documentation](./docs/PROJECT_DOCUMENTATION.md)
- [Setup Guide](./docs/SETUP_GUIDE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify service account key is correct
- Check Firebase project ID
- Ensure Firestore is enabled

### AI API Errors
- Verify API key
- Check rate limits
- Monitor usage in provider dashboard

### CORS Errors
- Ensure `FRONTEND_URL` in backend .env matches frontend URL
- Check Express CORS configuration

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- OpenAI for GPT models
- Anthropic for Claude
- Firebase team
- React team
- All open source contributors

## 📞 Support

For issues and questions:
- GitHub Issues
- Email: support@yourdomain.com
- Documentation: https://docs.yourdomain.com

## 🗺️ Roadmap

- [ ] Multi-language support
- [ ] Voice input for requirements
- [ ] Advanced diagram generation
- [ ] Mobile app for iOS and Android
- [ ] Integration with more project management tools
- [ ] AI model fine-tuning on user feedback
- [ ] Real-time collaboration features
- [ ] Version control for requirements and stories

---

Built with ❤️ using AI Agents
