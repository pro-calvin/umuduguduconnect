/**
 * Auth Module for MuduguduConnect
 * Handles login, registration, and session management.
 */
import api from './api.js';

const auth = {
  user: JSON.parse(localStorage.getItem('mc_user') || 'null'),
  token: localStorage.getItem('mc_token') || null,

  async login(email, password) {
    const res = await api.post('/auth/login', { email, password });
    if (res.token) {
      this.user = res.user;
      this.token = res.token;
      localStorage.setItem('mc_user', JSON.stringify(res.user));
      localStorage.setItem('mc_token', res.token);
      return { success: true, user: res.user };
    }
    return { success: false, message: res.error || 'Login failed' };
  },

  async register(data) {
    const res = await api.post('/auth/register', data);
    if (res.userId) return { success: true, message: res.message };
    return { success: false, message: res.error || 'Registration failed' };
  },

  async verifyEmail(email, code) {
    const res = await api.post('/auth/verify-email', { email, code });
    if (res.token) {
      this.token = res.token;
      localStorage.setItem('mc_token', res.token);
      const me = res.user || (await api.get('/auth/me')).data;
      this.user = me;
      localStorage.setItem('mc_user', JSON.stringify(me));
      return { success: true };
    }
    return { success: false, message: res.error || 'Verification failed' };
  },

  logout() {
    this.user = null;
    this.token = null;
    localStorage.removeItem('mc_user');
    localStorage.removeItem('mc_token');
  },

  isAuthenticated() {
    return !!this.token;
  },

  getUser() {
    return this.user;
  },

  isAdmin() {
    return this.user && this.user.role === 'admin';
  }
};

export default auth;
