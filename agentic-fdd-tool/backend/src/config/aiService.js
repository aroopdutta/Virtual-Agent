const OpenAI = require('openai');
const Anthropic = require('@anthropic-ai/sdk');
const axios = require('axios');
const logger = require('../utils/logger');

class AIService {
  constructor() {
    this.provider = process.env.AI_PROVIDER || 'openai';
    this.initializeProvider();
  }

  initializeProvider() {
    switch (this.provider) {
      case 'openai':
        if (!process.env.OPENAI_API_KEY) {
          throw new Error('OPENAI_API_KEY is required');
        }
        this.client = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY,
        });
        break;

      case 'anthropic':
        if (!process.env.ANTHROPIC_API_KEY) {
          throw new Error('ANTHROPIC_API_KEY is required');
        }
        this.client = new Anthropic({
          apiKey: process.env.ANTHROPIC_API_KEY,
        });
        break;

      case 'huggingface':
        if (!process.env.HUGGINGFACE_API_KEY) {
          throw new Error('HUGGINGFACE_API_KEY is required');
        }
        this.apiKey = process.env.HUGGINGFACE_API_KEY;
        this.apiUrl = 'https://api-inference.huggingface.co/models/';
        break;

      case 'ollama':
        this.baseUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
        break;

      default:
        throw new Error(`Unsupported AI provider: ${this.provider}`);
    }

    logger.info(`AI Service initialized with provider: ${this.provider}`);
  }

  /**
   * Generate completion using configured provider
   */
  async complete(prompt, options = {}) {
    const {
      model = 'gpt-3.5-turbo',
      temperature = 0.7,
      maxTokens = 2000,
      systemPrompt = 'You are a helpful AI assistant specialized in software requirements and documentation.'
    } = options;

    try {
      switch (this.provider) {
        case 'openai':
          return await this.completeOpenAI(prompt, { model, temperature, maxTokens, systemPrompt });
        
        case 'anthropic':
          return await this.completeAnthropic(prompt, { model, temperature, maxTokens, systemPrompt });
        
        case 'huggingface':
          return await this.completeHuggingFace(prompt, { model, temperature, maxTokens });
        
        case 'ollama':
          return await this.completeOllama(prompt, { model, temperature, maxTokens, systemPrompt });
        
        default:
          throw new Error(`Provider ${this.provider} not implemented`);
      }
    } catch (error) {
      logger.error('AI completion error:', error);
      throw error;
    }
  }

  /**
   * OpenAI completion
   */
  async completeOpenAI(prompt, options) {
    const response = await this.client.chat.completions.create({
      model: options.model,
      messages: [
        { role: 'system', content: options.systemPrompt },
        { role: 'user', content: prompt }
      ],
      temperature: options.temperature,
      max_tokens: options.maxTokens,
    });

    return response.choices[0].message.content;
  }

  /**
   * Anthropic Claude completion
   */
  async completeAnthropic(prompt, options) {
    const response = await this.client.messages.create({
      model: options.model || 'claude-3-sonnet-20240229',
      max_tokens: options.maxTokens,
      temperature: options.temperature,
      system: options.systemPrompt,
      messages: [
        { role: 'user', content: prompt }
      ],
    });

    return response.content[0].text;
  }

  /**
   * Hugging Face completion
   */
  async completeHuggingFace(prompt, options) {
    const modelName = options.model || 'mistralai/Mistral-7B-Instruct-v0.1';
    
    const response = await axios.post(
      `${this.apiUrl}${modelName}`,
      {
        inputs: prompt,
        parameters: {
          max_new_tokens: options.maxTokens,
          temperature: options.temperature,
          return_full_text: false,
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        }
      }
    );

    return response.data[0].generated_text;
  }

  /**
   * Ollama (local LLM) completion
   */
  async completeOllama(prompt, options) {
    const response = await axios.post(
      `${this.baseUrl}/api/generate`,
      {
        model: options.model || 'llama2',
        prompt: `${options.systemPrompt}\n\nUser: ${prompt}\n\nAssistant:`,
        temperature: options.temperature,
        stream: false,
      }
    );

    return response.data.response;
  }

  /**
   * Generate structured JSON response
   */
  async completeJSON(prompt, options = {}) {
    const enhancedPrompt = `${prompt}\n\nIMPORTANT: Respond ONLY with valid JSON. Do not include any text before or after the JSON object.`;
    
    const response = await this.complete(enhancedPrompt, {
      ...options,
      temperature: 0.3 // Lower temperature for more consistent JSON
    });

    // Clean response - remove markdown code blocks if present
    let cleaned = response.trim();
    cleaned = cleaned.replace(/```json\n?/g, '');
    cleaned = cleaned.replace(/```\n?/g, '');
    cleaned = cleaned.trim();

    try {
      return JSON.parse(cleaned);
    } catch (error) {
      logger.error('Failed to parse AI JSON response:', cleaned);
      throw new Error('AI did not return valid JSON');
    }
  }

  /**
   * Check if service is available
   */
  async healthCheck() {
    try {
      await this.complete('Say "OK"', { maxTokens: 10 });
      return { status: 'healthy', provider: this.provider };
    } catch (error) {
      logger.error('AI health check failed:', error);
      return { status: 'unhealthy', provider: this.provider, error: error.message };
    }
  }
}

// Export singleton instance
module.exports = new AIService();
