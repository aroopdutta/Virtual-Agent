const aiService = require('../config/aiService');
const logger = require('../utils/logger');
const { getFirestore } = require('../config/firebase');

class UserStoryAgent {
  constructor() {
    this.db = getFirestore();
  }

  /**
   * Generate user stories from refined requirement
   */
  async generateStories(requirement, clarifications = {}, context = {}) {
    try {
      logger.info('Generating user stories with User Story Agent');

      const prompt = this.buildStoryPrompt(requirement, clarifications, context);
      const response = await aiService.completeJSON(prompt, {
        model: 'gpt-4-turbo-preview',
        temperature: 0.6,
        maxTokens: 3000,
      });

      // Store stories for learning
      await this.storeGeneratedStories(requirement, response, context);

      return {
        success: true,
        data: response
      };
    } catch (error) {
      logger.error('Error in generateStories:', error);
      throw error;
    }
  }

  /**
   * Build prompt for story generation
   */
  buildStoryPrompt(requirement, clarifications, context) {
    const clarificationText = Object.entries(clarifications)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    return `You are an expert Agile coach and product owner. Generate comprehensive user stories from the requirement.

Original Requirement: "${requirement}"

Clarifications:
${clarificationText || 'None provided'}

${context.projectType ? `Project Type: ${context.projectType}` : ''}
${context.methodology ? `Methodology: ${context.methodology}` : 'Agile/Scrum'}

Generate user stories in the following JSON format:

{
  "stories": [
    {
      "id": "unique identifier (e.g., US-001)",
      "title": "concise story title",
      "description": "As a [user type], I want [goal] so that [benefit]",
      "userType": "who is this for",
      "acceptanceCriteria": [
        {
          "criterion": "Given [context], When [action], Then [outcome]",
          "priority": "must-have|should-have|nice-to-have"
        }
      ],
      "edgeCases": [
        {
          "case": "description of edge case",
          "handling": "how to handle it"
        }
      ],
      "dependencies": ["IDs of dependent stories"],
      "priority": "critical|high|medium|low",
      "estimatedPoints": 1-21,
      "estimatedHours": "estimated hours",
      "tags": ["feature", "backend", "frontend", etc.],
      "nonFunctionalRequirements": [
        {
          "type": "performance|security|usability|reliability",
          "requirement": "specific requirement"
        }
      ],
      "testScenarios": [
        {
          "scenario": "test scenario description",
          "expectedResult": "expected outcome"
        }
      ],
      "technicalNotes": "any technical considerations"
    }
  ],
  "epic": {
    "title": "overall epic title",
    "description": "epic description",
    "goals": ["business goals"]
  },
  "suggestedSprints": [
    {
      "sprintNumber": 1,
      "storyIds": ["US-001", "US-002"],
      "goals": ["sprint goals"]
    }
  ],
  "totalEstimatedEffort": "total story points and hours"
}

Guidelines:
- Break down complex requirements into multiple smaller stories
- Each story should be independently testable
- Include both happy path and edge cases
- Consider technical feasibility
- Ensure stories follow INVEST principles (Independent, Negotiable, Valuable, Estimable, Small, Testable)
- Prioritize based on business value and dependencies

Provide ONLY the JSON response, no additional text.`;
  }

  /**
   * Store generated stories
   */
  async storeGeneratedStories(requirement, stories, context) {
    try {
      const batch = this.db.batch();
      const timestamp = new Date().toISOString();

      // Store epic
      const epicRef = this.db.collection('epics').doc();
      batch.set(epicRef, {
        ...stories.epic,
        requirement,
        context,
        timestamp,
      });

      // Store individual stories
      stories.stories.forEach(story => {
        const storyRef = this.db.collection('stories').doc();
        batch.set(storyRef, {
          ...story,
          epicId: epicRef.id,
          requirement,
          timestamp,
          status: 'draft',
        });
      });

      await batch.commit();
      logger.info(`Stored ${stories.stories.length} stories under epic: ${epicRef.id}`);
      
      return epicRef.id;
    } catch (error) {
      logger.error('Error storing stories:', error);
    }
  }

  /**
   * Refine a specific story
   */
  async refineStory(story, feedback) {
    try {
      const prompt = `Refine the following user story based on feedback.

Original Story:
${JSON.stringify(story, null, 2)}

Feedback: "${feedback}"

Provide an improved version of the story in the same JSON format, addressing the feedback while maintaining the story structure.`;

      const refined = await aiService.completeJSON(prompt, {
        temperature: 0.5,
        maxTokens: 1500,
      });

      return {
        success: true,
        data: refined
      };
    } catch (error) {
      logger.error('Error in refineStory:', error);
      throw error;
    }
  }

  /**
   * Generate acceptance criteria for existing story
   */
  async generateAcceptanceCriteria(story) {
    try {
      const prompt = `Generate comprehensive acceptance criteria for this user story:

Story: ${story.description}
Context: ${story.technicalNotes || 'None'}

Provide acceptance criteria in JSON format:
{
  "acceptanceCriteria": [
    {
      "criterion": "Given [context], When [action], Then [outcome]",
      "priority": "must-have|should-have|nice-to-have",
      "testable": true|false
    }
  ],
  "edgeCases": [
    {
      "case": "description",
      "handling": "how to handle"
    }
  ],
  "validationRules": ["list of validation rules"]
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.5,
        maxTokens: 1200,
      });
    } catch (error) {
      logger.error('Error generating acceptance criteria:', error);
      throw error;
    }
  }

  /**
   * Suggest story splitting
   */
  async suggestSplitting(story) {
    try {
      const prompt = `Analyze if this user story should be split into smaller stories:

Story: ${JSON.stringify(story, null, 2)}

If the story is too large or complex, suggest how to split it. Respond in JSON format:
{
  "shouldSplit": true|false,
  "reason": "why it should or shouldn't be split",
  "suggestedStories": [
    {
      "title": "new story title",
      "description": "As a [user], I want [goal] so that [benefit]",
      "scope": "what this covers",
      "estimatedPoints": 1-8
    }
  ]
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.6,
        maxTokens: 1500,
      });
    } catch (error) {
      logger.error('Error suggesting story split:', error);
      throw error;
    }
  }

  /**
   * Generate test scenarios
   */
  async generateTestScenarios(story) {
    try {
      const prompt = `Generate comprehensive test scenarios for this user story:

${JSON.stringify(story, null, 2)}

Include:
- Happy path scenarios
- Edge cases
- Negative scenarios
- Performance tests
- Security tests (if applicable)

Respond in JSON format:
{
  "testScenarios": [
    {
      "id": "test ID",
      "type": "functional|integration|performance|security",
      "scenario": "test description",
      "preconditions": ["list of preconditions"],
      "steps": ["step 1", "step 2"],
      "expectedResult": "expected outcome",
      "priority": "high|medium|low"
    }
  ]
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.5,
        maxTokens: 2000,
      });
    } catch (error) {
      logger.error('Error generating test scenarios:', error);
      throw error;
    }
  }

  /**
   * Estimate story complexity
   */
  async estimateComplexity(story) {
    try {
      const prompt = `Estimate the complexity and effort for this user story:

${JSON.stringify(story, null, 2)}

Provide estimation in JSON format:
{
  "storyPoints": 1-21,
  "estimatedHours": "range in hours",
  "complexity": "simple|moderate|complex",
  "factors": [
    {
      "factor": "what affects complexity",
      "impact": "high|medium|low"
    }
  ],
  "risks": [
    {
      "risk": "potential risk",
      "mitigation": "how to mitigate"
    }
  ],
  "skillsRequired": ["list of required skills"],
  "breakdown": {
    "frontend": "hours",
    "backend": "hours",
    "testing": "hours",
    "documentation": "hours"
  }
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.4,
        maxTokens: 1200,
      });
    } catch (error) {
      logger.error('Error estimating complexity:', error);
      throw error;
    }
  }
}

module.exports = new UserStoryAgent();
