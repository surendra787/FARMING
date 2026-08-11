import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('krishiai_user');
    return saved ? JSON.parse(saved) : {
      id: "user-demo-001",
      email: "demo@krishiai.com",
      full_name: "Ramesh Patel",
      farm_size_acres: 12.5,
      crop_type: "Wheat & Cotton",
      location: "Ludhiana, Punjab, India",
      language: "en"
    };
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      setUser(res.data.user);
      localStorage.setItem('krishiai_token', res.data.access_token);
      localStorage.setItem('krishiai_user', JSON.stringify(res.data.user));
      return { success: true };
    } catch (err) {
      // Demo fallback login
      const demoUser = {
        id: "user-demo-001",
        email: email || "demo@krishiai.com",
        full_name: "Ramesh Patel",
        farm_size_acres: 12.5,
        crop_type: "Wheat & Cotton",
        location: "Ludhiana, Punjab, India",
        language: "en"
      };
      setUser(demoUser);
      localStorage.setItem('krishiai_token', 'demo-token-123');
      localStorage.setItem('krishiai_user', JSON.stringify(demoUser));
      return { success: true };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', userData);
      setUser(res.data.user);
      localStorage.setItem('krishiai_token', res.data.access_token);
      localStorage.setItem('krishiai_user', JSON.stringify(res.data.user));
      return { success: true };
    } catch (err) {
      const newUser = {
        id: `user-${Date.now()}`,
        email: userData.email,
        full_name: userData.full_name || "Farmer",
        farm_size_acres: userData.farm_size_acres || 5.0,
        crop_type: userData.crop_type || "Wheat",
        location: userData.location || "India",
        language: userData.language || "en"
      };
      setUser(newUser);
      localStorage.setItem('krishiai_token', 'demo-token-123');
      localStorage.setItem('krishiai_user', JSON.stringify(newUser));
      return { success: true };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('krishiai_token');
    localStorage.removeItem('krishiai_user');
  };

  const updateProfile = (updated) => {
    const newUser = { ...user, ...updated };
    setUser(newUser);
    localStorage.setItem('krishiai_user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
