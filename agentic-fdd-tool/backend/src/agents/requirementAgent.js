const aiService = require('../config/aiService');
const logger = require('../utils/logger');
const { getFirestore } = require('../config/firebase');

class RequirementAgent {
  constructor() {
    this.db = getFirestore();
  }

  /**
   * Parse and analyze requirement from natural language
   */
  async parseRequirement(requirement, context = {}) {
    try {
      logger.info('Parsing requirement with Requirement Agent');

      const prompt = this.buildParsePrompt(requirement, context);
      const response = await aiService.completeJSON(prompt, {
        model: 'gpt-4-turbo-preview',
        temperature: 0.5,
        maxTokens: 1500,
      });

      // Store in Firebase for learning
      await this.storeParsedRequirement(requirement, response, context);

      return {
        success: true,
        data: response
      };
    } catch (error) {
      logger.error('Error in parseRequirement:', error);
      throw error;
    }
  }

  /**
   * Build prompt for requirement parsing
   */
  buildParsePrompt(requirement, context) {
    return `You are an expert business analyst. Analyze the following requirement and extract key information.

Requirement: "${requirement}"

${context.projectType ? `Project Type: ${context.projectType}` : ''}
${context.domain ? `Domain: ${context.domain}` : ''}

Analyze the requirement and provide a structured response in the following JSON format:

{
  "parsedEntities": [
    {
      "type": "user_role|feature|action|data|constraint|integration",
      "value": "extracted value",
      "confidence": 0.0-1.0
    }
  ],
  "intents": [
    {
      "intent": "what the user wants to achieve",
      "priority": "high|medium|low"
    }
  ],
  "ambiguities": [
    {
      "aspect": "what is ambiguous",
      "issue": "why it's ambiguous",
      "impact": "high|medium|low"
    }
  ],
  "missingDetails": [
    {
      "category": "technical|business|functional|non-functional",
      "detail": "what information is missing",
      "importance": "high|medium|low"
    }
  ],
  "followUpQuestions": [
    {
      "question": "specific question to ask",
      "purpose": "why this question is important",
      "category": "clarification|validation|expansion"
    }
  ],
  "suggestedScope": {
    "inScope": ["features that should be included"],
    "outOfScope": ["features that should be excluded"],
    "assumptions": ["assumptions being made"]
  },
  "complexity": "simple|moderate|complex",
  "estimatedEffort": "small|medium|large|extra-large"
}

Provide ONLY the JSON response, no additional text.`;
  }

  /**
   * Store parsed requirement for learning
   */
  async storeParsedRequirement(originalRequirement, parsedData, context) {
    try {
      const requirementRef = this.db.collection('requirements').doc();
      await requirementRef.set({
        originalRequirement,
        parsedData,
        context,
        timestamp: new Date().toISOString(),
        version: '1.0',
      });

      logger.info(`Stored parsed requirement: ${requirementRef.id}`);
      return requirementRef.id;
    } catch (error) {
      logger.error('Error storing requirement:', error);
      // Don't throw - storage is not critical
    }
  }

  /**
   * Clarify ambiguities through conversation
   */
  async clarifyAmbiguities(requirement, previousResponses = []) {
    try {
      const prompt = `You are helping clarify a software requirement. 

Original Requirement: "${requirement}"

Previous Q&A:
${previousResponses.map((qa, i) => `Q${i + 1}: ${qa.question}\nA${i + 1}: ${qa.answer}`).join('\n\n')}

Based on the original requirement and the answers provided, generate follow-up questions to further clarify the requirement. Focus on:
1. Technical details
2. Business rules
3. Edge cases
4. Integration points
5. Performance requirements
6. Security considerations

Respond in JSON format:
{
  "clarificationNeeded": true|false,
  "questions": [
    {
      "question": "specific question",
      "category": "technical|business|functional|non-functional",
      "priority": "high|medium|low",
      "options": ["option1", "option2"] // if multiple choice
    }
  ],
  "updatedUnderstanding": "refined understanding of the requirement",
  "confidenceLevel": 0.0-1.0
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.6,
        maxTokens: 1200,
      });
    } catch (error) {
      logger.error('Error in clarifyAmbiguities:', error);
      throw error;
    }
  }

  /**
   * Validate requirement completeness
   */
  async validateCompleteness(requirement, answers = {}) {
    try {
      const prompt = `Validate if the following requirement is complete and ready for implementation.

Requirement: "${requirement}"

Additional Information:
${Object.entries(answers).map(([q, a]) => `${q}: ${a}`).join('\n')}

Respond in JSON format:
{
  "isComplete": true|false,
  "completenessScore": 0.0-1.0,
  "strengths": ["what is well-defined"],
  "gaps": [
    {
      "gap": "what is missing",
      "severity": "critical|high|medium|low",
      "suggestion": "how to address it"
    }
  ],
  "readyForStories": true|false,
  "recommendations": ["additional recommendations"]
}`;

      return await aiService.completeJSON(prompt, {
        temperature: 0.4,
        maxTokens: 1000,
      });
    } catch (error) {
      logger.error('Error in validateCompleteness:', error);
      throw error;
    }
  }

  /**
   * Learn from feedback
   */
  async recordFeedback(requirementId, feedback) {
    try {
      const feedbackRef = this.db
        .collection('requirements')
        .doc(requirementId)
        .collection('feedback')
        .doc();

      await feedbackRef.set({
        ...feedback,
        timestamp: new Date().toISOString(),
      });

      logger.info(`Recorded feedback for requirement: ${requirementId}`);
    } catch (error) {
      logger.error('Error recording feedback:', error);
    }
  }
}

module.exports = new RequirementAgent();
