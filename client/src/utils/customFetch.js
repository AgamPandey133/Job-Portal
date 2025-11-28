import axios from 'axios';

const customFetch = axios.create({
  baseURL: '/api/v1',
});

customFetch.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

customFetch.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response.status === 401) {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      // window.location.href = '/register'; // Force redirect
    }
    return Promise.reject(error);
  }
);

export default customFetch;
