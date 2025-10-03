import { createContext, useContext, useState, useEffect } from 'react';
import userService from '../services/userService';
import apiClient from '../services/apiClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      userService.getCurrentUser()
        .then(response => {
          setUser(response.data);
        })
        .catch(() => logout());
    }
  }, [token]);

  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem('token', newToken);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete apiClient.defaults.headers.common['Authorization'];
  };

  // --- ADD THIS NEW FUNCTION ---
  const updateUser = (newUser) => {
    setUser(newUser);
  };

  // --- UPDATE THE VALUE TO INCLUDE IT ---
  const value = { token, user, login, logout, updateUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};