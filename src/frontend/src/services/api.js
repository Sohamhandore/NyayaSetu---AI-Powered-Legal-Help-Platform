import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const submitLegalQuery = async (query) => {
  try {
    const response = await api.post('/api/legal-query', { query });
    return response.data;
  } catch (error) {
    console.error('Error submitting legal query:', error);
    throw error;
  }
};

export default api;