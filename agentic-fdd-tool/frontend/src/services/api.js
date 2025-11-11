import axios from 'axios';
import { auth } from './firebase';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API methods
export const parseRequirement = (requirement, context) =>
  api.post('/agents/parse-requirement', { requirement, context });

export const generateStories = (requirement, clarifications, context) =>
  api.post('/agents/generate-stories', { requirement, clarifications, context });

export const generateFDD = (stories, projectInfo, context) =>
  api.post('/agents/generate-fdd', { stories, projectInfo, context });

export const generateCode = (story, techStack, projectContext) =>
  api.post('/agents/generate-code', { story, techStack, projectContext });

export const getTechStacks = () =>
  api.get('/agents/tech-stacks');

export const submitFeedback = (itemType, itemId, feedback) =>
  api.post('/agents/feedback', { itemType, itemId, feedback });

export const getProjects = () =>
  api.get('/projects');

export const createProject = (projectData) =>
  api.post('/projects', projectData);

export default api;
