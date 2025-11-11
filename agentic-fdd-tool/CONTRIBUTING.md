# Contributing to Agentic AI FDD Tool

Thank you for considering contributing to the Agentic AI FDD Tool! 

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node version, etc.)
- Screenshots if applicable

### Suggesting Features

We welcome feature suggestions! Please create an issue with:
- Clear description of the feature
- Use case and benefits
- Possible implementation approach (optional)

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
   - Follow existing code style
   - Add tests if applicable
   - Update documentation
4. **Commit your changes**
   ```bash
   git commit -m "feat: add amazing feature"
   ```
5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Create a Pull Request**

### Commit Message Convention

We follow conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Example: `feat: add support for Python backend generation`

## 🧪 Testing

Before submitting a PR:

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Lint
npm run lint
```

## 📝 Code Style

- Use meaningful variable names
- Add comments for complex logic
- Follow existing patterns
- Keep functions small and focused
- Write self-documenting code

## 🏗️ Project Structure

```
backend/src/
├── agents/       # AI agent implementations
├── routes/       # API route handlers
├── middleware/   # Express middleware
├── config/       # Configuration files
└── utils/        # Utility functions

frontend/src/
├── components/   # Reusable React components
├── pages/        # Page components
├── services/     # API and Firebase services
└── contexts/     # React contexts
```

## 🌟 Adding New Features

### Adding a New AI Agent

1. Create file in `backend/src/agents/newAgent.js`
2. Implement agent class with required methods
3. Add routes in `backend/src/routes/agentRoutes.js`
4. Add frontend UI in `frontend/src/pages/`
5. Update documentation

### Adding a New Tech Stack for Code Generation

1. Edit `backend/src/agents/implementationAgent.js`
2. Add stack to `supportedStacks` object
3. Implement generation logic
4. Test with sample user stories
5. Update documentation

## 📚 Documentation

When adding features:
- Update README.md if needed
- Add/update API documentation
- Include code examples
- Update CHANGELOG.md

## 🔒 Security

If you discover a security vulnerability:
- **Do not** create a public issue
- Email security concerns to: [your-email]
- Include detailed information
- Allow time for fix before disclosure

## 💬 Questions?

- Create a discussion in GitHub Discussions
- Join our community chat (if available)
- Check existing issues and documentation

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for making Agentic AI FDD Tool better! 🚀
