import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
  }),
  actions: {
    async login(email, password) {
      try {
        const response = await axios.post('/api/login', { email, password });
        this.user = response.data.user;
        // Construct the token manually if not returned, or use the one returned
        this.token = response.data.token || btoa(`${email}:${password}`);
        localStorage.setItem('authToken', this.token);
        axios.defaults.headers.common['Authorization'] = `Basic ${this.token}`;
        return true;
      } catch (error) {
        console.error('Error during login:', error);
        return false;
      }
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('authToken');
    },
    initializeAuth() {
      const token = localStorage.getItem('authToken');
      if (token) {
        this.token = token;
        axios.defaults.headers.common['Authorization'] = `Basic ${token}`;
        // Optionally, fetch user data from the server using the token
      }
    },
  },
});