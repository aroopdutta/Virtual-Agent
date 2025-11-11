const express = require('express');
const router = express.Router();
const aiService = require('../config/aiService');

router.get('/', async (req, res) => {
  try {
    const aiHealth = await aiService.healthCheck();
    
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        firebase: 'connected',
        ai: aiHealth.status,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      error: error.message,
    });
  }
});

module.exports = router;
