const express = require('express');
const router = express.Router();
const requirementAgent = require('../agents/requirementAgent');
const userStoryAgent = require('../agents/userStoryAgent');
const functionalDesignAgent = require('../agents/functionalDesignAgent');
const implementationAgent = require('../agents/implementationAgent');
const collaborationAgent = require('../agents/collaborationAgent');
const learningAgent = require('../agents/learningAgent');

// Requirement parsing
router.post('/parse-requirement', async (req, res, next) => {
  try {
    const { requirement, context } = req.body;
    const result = await requirementAgent.parseRequirement(requirement, context);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// User story generation
router.post('/generate-stories', async (req, res, next) => {
  try {
    const { requirement, clarifications, context } = req.body;
    const result = await userStoryAgent.generateStories(requirement, clarifications, context);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// FDD generation
router.post('/generate-fdd', async (req, res, next) => {
  try {
    const { stories, projectInfo, context } = req.body;
    const result = await functionalDesignAgent.generateFDD(stories, projectInfo, context);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Code implementation
router.post('/generate-code', async (req, res, next) => {
  try {
    const { story, techStack, projectContext } = req.body;
    const result = await implementationAgent.generateImplementation(story, techStack, projectContext);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Get supported tech stacks
router.get('/tech-stacks', (req, res) => {
  const stacks = implementationAgent.getSupportedStacks();
  res.json({ success: true, data: stacks });
});

// Collaboration - Create Jira epic
router.post('/collaborate/jira', async (req, res, next) => {
  try {
    const result = await collaborationAgent.createJiraEpic(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Collaboration - Send email
router.post('/collaborate/email', async (req, res, next) => {
  try {
    const { recipients, subject, content } = req.body;
    const result = await collaborationAgent.sendEmailUpdate(recipients, subject, content);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Feedback
router.post('/feedback', async (req, res, next) => {
  try {
    const { itemType, itemId, feedback } = req.body;
    const result = await learningAgent.recordFeedback(itemType, itemId, feedback, req.user.uid);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
