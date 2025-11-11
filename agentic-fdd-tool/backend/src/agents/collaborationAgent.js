const axios = require('axios');
const nodemailer = require('nodemailer');
const logger = require('../utils/logger');
const { getFirestore } = require('../config/firebase');

class CollaborationAgent {
  constructor() {
    this.db = getFirestore();
    this.emailTransporter = this.initializeEmail();
  }

  initializeEmail() {
    if (!process.env.SMTP_HOST) return null;
    
    return nodemailer.createTransporter({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async createJiraEpic(epicData) {
    try {
      if (!process.env.JIRA_HOST) {
        throw new Error('Jira not configured');
      }

      const response = await axios.post(
        `https://${process.env.JIRA_HOST}/rest/api/3/issue`,
        {
          fields: {
            project: { key: epicData.projectKey },
            summary: epicData.title,
            description: epicData.description,
            issuetype: { name: 'Epic' },
          },
        },
        {
          auth: {
            username: process.env.JIRA_EMAIL,
            password: process.env.JIRA_API_TOKEN,
          },
          headers: { 'Content-Type': 'application/json' },
        }
      );

      return { success: true, data: response.data };
    } catch (error) {
      logger.error('Error creating Jira epic:', error);
      throw error;
    }
  }

  async sendEmailUpdate(recipients, subject, content) {
    try {
      if (!this.emailTransporter) {
        throw new Error('Email not configured');
      }

      await this.emailTransporter.sendMail({
        from: process.env.SMTP_USER,
        to: recipients.join(', '),
        subject,
        html: content,
      });

      return { success: true };
    } catch (error) {
      logger.error('Error sending email:', error);
      throw error;
    }
  }

  async sendTeamsNotification(message) {
    try {
      if (!process.env.TEAMS_WEBHOOK_URL) {
        throw new Error('Teams not configured');
      }

      await axios.post(process.env.TEAMS_WEBHOOK_URL, {
        text: message,
      });

      return { success: true };
    } catch (error) {
      logger.error('Error sending Teams notification:', error);
      throw error;
    }
  }
}

module.exports = new CollaborationAgent();
