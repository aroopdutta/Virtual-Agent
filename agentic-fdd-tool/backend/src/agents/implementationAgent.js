const aiService = require('../config/aiService');
const logger = require('../utils/logger');
const { getFirestore } = require('../config/firebase');

class ImplementationAgent {
  constructor() {
    this.db = getFirestore();
    this.supportedStacks = {
      'react-node-mongodb': {
        frontend: 'React',
        backend: 'Node.js/Express',
        database: 'MongoDB'
      },
      'react-node-firebase': {
        frontend: 'React',
        backend: 'Node.js/Express',
        database: 'Firebase'
      },
      'vue-express-postgres': {
        frontend: 'Vue.js',
        backend: 'Express',
        database: 'PostgreSQL'
      },
      'angular-nestjs-mysql': {
        frontend: 'Angular',
        backend: 'NestJS',
        database: 'MySQL'
      },
      'react-native-firebase': {
        frontend: 'React Native',
        backend: 'Firebase',
        database: 'Firebase'
      }
    };
  }

  /**
   * Generate complete implementation for a user story
   */
  async generateImplementation(story, techStack, projectContext = {}) {
    try {
      logger.info(`Generating implementation for story: ${story.id}`);

      // Validate tech stack
      const stack = this.supportedStacks[techStack] || this.parseCustomStack(techStack);

      // Generate different components
      const [frontend, backend, database, tests] = await Promise.all([
        this.generateFrontendCode(story, stack.frontend, projectContext),
        this.generateBackendCode(story, stack.backend, projectContext),
        this.generateDatabaseSchema(story, stack.database, projectContext),
        this.generateTests(story, stack, projectContext)
      ]);

      // Generate integration guide
      const integration = await this.generateIntegrationGuide(story, stack, {
        frontend,
        backend,
        database,
        tests
      });

      // Store generated code
      const codeId = await this.storeGeneratedCode(story, {
        frontend,
        backend,
        database,
        tests,
        integration,
        techStack: stack
      });

      return {
        success: true,
        data: {
          id: codeId,
          frontend,
          backend,
          database,
          tests,
          integration,
          techStack: stack
        }
      };
    } catch (error) {
      logger.error('Error in generateImplementation:', error);
      throw error;
    }
  }

  /**
   * Generate frontend code
   */
  async generateFrontendCode(story, framework, context) {
    try {
      const prompt = this.buildFrontendPrompt(story, framework, context);
      const response = await aiService.completeJSON(prompt, {
        model: 'gpt-4-turbo-preview',
        temperature: 0.3,
        maxTokens: 4000,
      });

      return response;
    } catch (error) {
      logger.error('Error generating frontend code:', error);
      throw error;
    }
  }

  /**
   * Build frontend generation prompt
   */
  buildFrontendPrompt(story, framework, context) {
    return `You are an expert ${framework} developer. Generate production-ready frontend code for this user story.

User Story:
${JSON.stringify(story, null, 2)}

Project Context:
${JSON.stringify(context, null, 2)}

Framework: ${framework}

Generate comprehensive frontend implementation including:
1. Component files
2. State management (if needed)
3. API integration
4. Form validation
5. Error handling
6. Responsive design
7. Accessibility features

Respond in JSON format:
{
  "components": [
    {
      "name": "ComponentName",
      "path": "src/components/ComponentName.jsx",
      "code": "complete component code with imports",
      "description": "what this component does",
      "props": [
        {
          "name": "prop name",
          "type": "prop type",
          "required": true|false,
          "description": "prop description"
        }
      ],
      "dependencies": ["list of npm packages needed"]
    }
  ],
  "stateManagement": {
    "needed": true|false,
    "type": "redux|context|zustand|none",
    "files": [
      {
        "path": "path to state file",
        "code": "state management code"
      }
    ]
  },
  "apiIntegration": {
    "endpoints": [
      {
        "method": "GET|POST|PUT|DELETE",
        "path": "/api/endpoint",
        "purpose": "what this endpoint does"
      }
    ],
    "serviceFile": {
      "path": "src/services/apiService.js",
      "code": "API service code"
    }
  },
  "styling": {
    "approach": "CSS Modules|Styled Components|Tailwind|Material-UI",
    "files": [
      {
        "path": "style file path",
        "code": "style code"
      }
    ]
  },
  "routing": {
    "routes": [
      {
        "path": "/route-path",
        "component": "ComponentName"
      }
    ]
  },
  "dependencies": [
    {
      "package": "package-name",
      "version": "^x.x.x",
      "purpose": "why it's needed"
    }
  ],
  "setupInstructions": ["step-by-step setup instructions"]
}

IMPORTANT:
- Use ${framework} best practices
- Include proper TypeScript types if using TS
- Add comprehensive error handling
- Include loading states
- Add proper validation
- Make it accessible (ARIA labels, keyboard navigation)
- Ensure responsive design
- Add helpful comments

Provide ONLY the JSON response.`;
  }

  /**
   * Generate backend code
   */
  async generateBackendCode(story, framework, context) {
    try {
      const prompt = this.buildBackendPrompt(story, framework, context);
      const response = await aiService.completeJSON(prompt, {
        model: 'gpt-4-turbo-preview',
        temperature: 0.3,
        maxTokens: 4000,
      });

      return response;
    } catch (error) {
      logger.error('Error generating backend code:', error);
      throw error;
    }
  }

  /**
   * Build backend generation prompt
   */
  buildBackendPrompt(story, framework, context) {
    return `You are an expert ${framework} backend developer. Generate production-ready backend code for this user story.

User Story:
${JSON.stringify(story, null, 2)}

Project Context:
${JSON.stringify(context, null, 2)}

Framework: ${framework}

Generate comprehensive backend implementation including:
1. API routes/controllers
2. Business logic/services
3. Data models
4. Validation middleware
5. Error handling
6. Authentication/Authorization (if needed)
7. Logging

Respond in JSON format:
{
  "routes": [
    {
      "path": "src/routes/routeName.js",
      "code": "complete route code",
      "endpoints": [
        {
          "method": "GET|POST|PUT|DELETE",
          "path": "/api/endpoint",
          "description": "endpoint description",
          "authentication": "required|optional|none",
          "requestBody": {},
          "responseBody": {},
          "statusCodes": ["200", "400", "500"]
        }
      ]
    }
  ],
  "controllers": [
    {
      "path": "src/controllers/controllerName.js",
      "code": "complete controller code",
      "methods": ["list of methods"]
    }
  ],
  "services": [
    {
      "path": "src/services/serviceName.js",
      "code": "complete service/business logic code",
      "purpose": "what this service does"
    }
  ],
  "models": [
    {
      "path": "src/models/modelName.js",
      "code": "complete model code",
      "fields": [
        {
          "name": "field name",
          "type": "field type",
          "required": true|false,
          "validation": "validation rules"
        }
      ]
    }
  ],
  "middleware": [
    {
      "path": "src/middleware/middlewareName.js",
      "code": "complete middleware code",
      "purpose": "what this middleware does"
    }
  ],
  "validation": [
    {
      "path": "src/validation/validationName.js",
      "code": "validation schemas",
      "library": "joi|yup|express-validator"
    }
  ],
  "utilities": [
    {
      "path": "src/utils/utilName.js",
      "code": "utility functions",
      "exports": ["list of exported functions"]
    }
  ],
  "dependencies": [
    {
      "package": "package-name",
      "version": "^x.x.x",
      "purpose": "why it's needed"
    }
  ],
  "environmentVariables": [
    {
      "name": "ENV_VAR_NAME",
      "description": "what it's for",
      "example": "example value"
    }
  ],
  "setupInstructions": ["step-by-step setup instructions"]
}

IMPORTANT:
- Follow ${framework} best practices
- Use async/await for asynchronous operations
- Add comprehensive error handling
- Include input validation
- Add request logging
- Implement rate limiting if needed
- Add helpful comments
- Follow RESTful conventions
- Secure sensitive data

Provide ONLY the JSON response.`;
  }

  /**
   * Generate database schema
   */
  async generateDatabaseSchema(story, database, context) {
    try {
      const prompt = `Generate database schema for this user story:

User Story:
${JSON.stringify(story, null, 2)}

Database: ${database}

Provide comprehensive schema including:
- Tables/Collections
- Fields/Columns with types
- Relationships
- Indexes
- Constraints
- Sample queries

Respond in JSON format appropriate for ${database}.`;

      const response = await aiService.completeJSON(prompt, {
        temperature: 0.3,
        maxTokens: 2500,
      });

      return response;
    } catch (error) {
      logger.error('Error generating database schema:', error);
      throw error;
    }
  }

  /**
   * Generate tests
   */
  async generateTests(story, stack, context) {
    try {
      const prompt = `Generate comprehensive test suite for this user story:

User Story:
${JSON.stringify(story, null, 2)}

Tech Stack:
${JSON.stringify(stack, null, 2)}

Generate:
1. Unit tests
2. Integration tests
3. E2E tests (if applicable)
4. Test utilities

Use appropriate testing frameworks (Jest, React Testing Library, Supertest, etc.)

Respond in JSON format:
{
  "unitTests": [
    {
      "path": "path to test file",
      "code": "complete test code",
      "coverage": ["what is being tested"]
    }
  ],
  "integrationTests": [],
  "e2eTests": [],
  "testUtilities": [],
  "testConfig": {
    "framework": "testing framework",
    "setupFile": "path to setup file",
    "setupCode": "setup code"
  },
  "mockData": [],
  "dependencies": []
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.3,
        maxTokens: 3500,
      });
    } catch (error) {
      logger.error('Error generating tests:', error);
      throw error;
    }
  }

  /**
   * Generate integration guide
   */
  async generateIntegrationGuide(story, stack, components) {
    try {
      const prompt = `Create a comprehensive integration guide for implementing this user story:

Story: ${story.title}

Tech Stack:
${JSON.stringify(stack, null, 2)}

Components Generated:
- Frontend: ${components.frontend.components?.length || 0} components
- Backend: ${components.backend.routes?.length || 0} routes
- Database: ${components.database.collections?.length || components.database.tables?.length || 0} entities
- Tests: Generated

Provide step-by-step integration instructions in JSON format:
{
  "prerequisites": ["list of prerequisites"],
  "steps": [
    {
      "step": 1,
      "title": "step title",
      "description": "detailed description",
      "commands": ["commands to run"],
      "files": ["files to modify"],
      "verification": "how to verify this step"
    }
  ],
  "databaseSetup": {
    "migrations": ["migration scripts"],
    "seeds": ["seed data scripts"],
    "indexes": ["index creation commands"]
  },
  "configurationChanges": [
    {
      "file": "file path",
      "changes": "what to change",
      "reason": "why"
    }
  ],
  "testing": {
    "commands": ["test commands"],
    "expectedResults": "what should happen"
  },
  "deployment": {
    "steps": ["deployment steps"],
    "environmentVariables": ["required env vars"]
  },
  "troubleshooting": [
    {
      "issue": "potential issue",
      "solution": "how to fix"
    }
  ],
  "additionalNotes": ["any additional notes"]
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.4,
        maxTokens: 2500,
      });
    } catch (error) {
      logger.error('Error generating integration guide:', error);
      throw error;
    }
  }

  /**
   * Store generated code in Firebase
   */
  async storeGeneratedCode(story, codeData) {
    try {
      const codeRef = this.db.collection('generated_code').doc();
      await codeRef.set({
        storyId: story.id,
        storyTitle: story.title,
        ...codeData,
        timestamp: new Date().toISOString(),
        version: '1.0',
      });

      logger.info(`Stored generated code: ${codeRef.id}`);
      return codeRef.id;
    } catch (error) {
      logger.error('Error storing generated code:', error);
      throw error;
    }
  }

  /**
   * Parse custom tech stack
   */
  parseCustomStack(techStack) {
    if (typeof techStack === 'string') {
      const parts = techStack.split('-');
      return {
        frontend: parts[0] || 'React',
        backend: parts[1] || 'Node.js',
        database: parts[2] || 'MongoDB'
      };
    }
    return techStack;
  }

  /**
   * Generate code review suggestions
   */
  async reviewGeneratedCode(code, story) {
    try {
      const prompt = `Review the following generated code for this user story:

Story: ${story.title}

Code:
${JSON.stringify(code, null, 2)}

Provide a code review with:
- Best practice violations
- Security concerns
- Performance issues
- Suggestions for improvement
- Code quality rating

Respond in JSON format.`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.5,
        maxTokens: 2000,
      });
    } catch (error) {
      logger.error('Error reviewing code:', error);
      throw error;
    }
  }

  /**
   * Get supported tech stacks
   */
  getSupportedStacks() {
    return this.supportedStacks;
  }
}

module.exports = new ImplementationAgent();
