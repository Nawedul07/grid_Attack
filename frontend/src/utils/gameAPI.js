import axios from 'axios';

// Always use direct URL to backend
const API_BASE_URL = 'http://localhost:5000/api';

// Configure axios defaults
axios.defaults.timeout = 10000; // 10 second timeout

// Add request interceptor for debugging
axios.interceptors.request.use(
  (config) => {
    console.log('Axios Request:', config.method.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('Axios Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
axios.interceptors.response.use(
  (response) => {
    console.log('Axios Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('Axios Response Error:', error.message, error.response?.data);
    return Promise.reject(error);
  }
);

export const gameAPI = {
  createGame: async (userId, level = 1) => {
    console.log('API: Creating game at', `${API_BASE_URL}/game/create`);
    const response = await axios.post(`${API_BASE_URL}/game/create`, { userId, level });
    console.log('API: Game created', response.data);
    return response.data;
  },

  getGameState: async (userId) => {
    const response = await axios.get(`${API_BASE_URL}/game/${userId}`);
    return response.data;
  },

  placeDefender: async (userId, type, row, col) => {
    const response = await axios.post(`${API_BASE_URL}/game/${userId}/place-defender`, {
      type,
      row,
      col,
    });
    return response.data;
  },

  removeDefender: async (userId, row, col) => {
    const response = await axios.post(`${API_BASE_URL}/game/${userId}/remove-defender`, {
      row,
      col,
    });
    return response.data;
  },

  collectResource: async (userId, resourceId) => {
    const response = await axios.post(`${API_BASE_URL}/game/${userId}/collect-resource`, {
      resourceId,
    });
    return response.data;
  },

  endGame: async (userId) => {
    const response = await axios.post(`${API_BASE_URL}/game/${userId}/end`);
    return response.data;
  },
};
