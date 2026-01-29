// src/api/auth.js
import api from './axios';

export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    const payload = error.response?.data || { message: error.message || 'Request failed' };
    throw payload;
  }
};

export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  } catch (error) {
    const payload = error.response?.data || { message: error.message || 'Request failed' };
    throw payload;
  }
};

export const getProfile = async () => {
  try {
    const response = await api.get('/auth/profile');
    return response.data;
  } catch (error) {
    const payload = error.response?.data || { message: error.message || 'Request failed' };
    throw payload;
  }
};
