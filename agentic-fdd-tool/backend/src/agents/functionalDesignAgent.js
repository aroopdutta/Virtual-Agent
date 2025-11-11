const aiService = require('../config/aiService');
const logger = require('../utils/logger');
const { getFirestore } = require('../config/firebase');

class FunctionalDesignAgent {
  constructor() {
    this.db = getFirestore();
  }

  async generateFDD(stories, projectInfo, context = {}) {
    try {
      logger.info('Generating Functional Design Document');

      const prompt = `Generate a comprehensive Functional Design Document from these user stories:

Project Information:
${JSON.stringify(projectInfo, null, 2)}

User Stories:
${JSON.stringify(stories, null, 2)}

Create a detailed FDD with these sections:
1. Executive Summary
2. System Overview
3. Functional Requirements
4. User Stories Detail
5. Workflows and Use Cases
6. Data Models
7. API Specifications
8. Business Rules
9. Non-Functional Requirements
10. Assumptions and Dependencies

Provide in JSON format with markdown content for each section.`;

      const fdd = await aiService.completeJSON(prompt, {
        model: 'gpt-4-turbo-preview',
        temperature: 0.5,
        maxTokens: 4000,
      });

      await this.storeFDD(fdd, projectInfo);

      return { success: true, data: fdd };
    } catch (error) {
      logger.error('Error generating FDD:', error);
      throw error;
    }
  }

  async storeFDD(fdd, projectInfo) {
    try {
      const fddRef = this.db.collection('fdds').doc();
      await fddRef.set({
        ...fdd,
        projectInfo,
        timestamp: new Date().toISOString(),
        version: '1.0',
      });
      logger.info(`Stored FDD: ${fddRef.id}`);
      return fddRef.id;
    } catch (error) {
      logger.error('Error storing FDD:', error);
    }
  }
}

module.exports = new FunctionalDesignAgent();
