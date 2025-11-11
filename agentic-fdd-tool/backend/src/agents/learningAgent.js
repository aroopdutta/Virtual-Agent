const logger = require('../utils/logger');
const { getFirestore } = require('../config/firebase');

class LearningAgent {
  constructor() {
    this.db = getFirestore();
  }

  async recordFeedback(itemType, itemId, feedback, userId) {
    try {
      const feedbackRef = this.db.collection('feedback').doc();
      await feedbackRef.set({
        itemType,
        itemId,
        feedback,
        userId,
        timestamp: new Date().toISOString(),
      });

      await this.analyzePattern(itemType, feedback);

      return { success: true, id: feedbackRef.id };
    } catch (error) {
      logger.error('Error recording feedback:', error);
      throw error;
    }
  }

  async analyzePattern(itemType, feedback) {
    const snapshot = await this.db
      .collection('feedback')
      .where('itemType', '==', itemType)
      .orderBy('timestamp', 'desc')
      .limit(100)
      .get();

    const feedbacks = snapshot.docs.map(doc => doc.data());
    
    // Analyze patterns (simplified)
    const positiveCount = feedbacks.filter(f => f.feedback.rating >= 4).length;
    const negativeCount = feedbacks.filter(f => f.feedback.rating <= 2).length;

    logger.info(`Pattern analysis for ${itemType}: ${positiveCount} positive, ${negativeCount} negative`);
    
    return { positiveCount, negativeCount, total: feedbacks.length };
  }

  async getRecommendations(itemType, context) {
    try {
      const patterns = await this.analyzePattern(itemType, {});
      
      return {
        success: true,
        recommendations: [
          'Based on past feedback, consider adding more detail to acceptance criteria',
          'Users prefer stories with clear technical notes',
          'Include edge cases explicitly',
        ],
      };
    } catch (error) {
      logger.error('Error getting recommendations:', error);
      throw error;
    }
  }
}

module.exports = new LearningAgent();
