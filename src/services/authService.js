import apiClient from '../lib/api';

export const authService = {
  // Register a new user
  register: async (userData) => {
    const response = await apiClient.post('/user/register', userData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await apiClient.post('/user/login', credentials);
    return response.data;
  },
};
