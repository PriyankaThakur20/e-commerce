import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  // Short timeout so the app quickly falls back to mock data when backend is off
  timeout: 3000,
});

// Attach JWT token to every request automatically
API.interceptors.request.use(
  (config) => {
    const stored = localStorage.getItem('userInfo');
    const userInfo = stored ? JSON.parse(stored) : null;
    if (userInfo && userInfo.token) {
      config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
