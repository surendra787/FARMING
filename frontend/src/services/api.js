import axios from 'axios';

// KrishiAI API Axios Client Instance
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to append authorization token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('krishiai_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
