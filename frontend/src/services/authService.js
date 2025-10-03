import apiClient from './apiClient';

const register = (username, email, password) => {
  return apiClient.post('/auth/register', {
    username,
    email,
    password,
  });
};

const login = (username, password) => {
  return apiClient.post('/auth/login', {
    username,
    password,
  });
};

export default {
  register,
  login,
};