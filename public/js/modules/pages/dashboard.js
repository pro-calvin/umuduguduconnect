/**
 * Dashboard Module
 * Handles rendering for both Employer and Worker dashboards.
 */
import api from '../api.js';
import auth from '../auth.js';
import { ui } from '../ui.js';

export const dashboard = {
  async render() {
    const user = auth.getUser();
    if (!user) {
      window.app.goPage('home');
      return;
    }

    if (user.role === 'worker') {
      await this.renderWorker();
    } else {
      await this.renderEmployer();
    }
    
    // Initialize icons for dynamic content
    if (window.lucide) lucide.createIcons();
  },

  async renderEmployer() {
    const res = await api.get('/bookings/employer');
    const container = document.getElementById('pg-dashboard-employer');
    if (!container) return;

    if (res.success) {
      const bookings = res.data;
      const activeCount = bookings.filter(b => b.status === 'pending' || b.status === 'confirmed').length;
      
      // Update Stats
      const statActive = document.getElementById('emp-stat-active');
      if (statActive) statActive.textContent = activeCount;

      // Render Bookings
      const list = document.getElementById('employer-booking-list');
      if (list) {
        list.innerHTML = bookings.length 
          ? bookings.map(b => this.buildBookingItem(b, 'employer')).join('')
          : '<div style="text-align:center;padding:40px;color:var(--ink3)">No bookings found. Start by finding a worker!</div>';
      }
    }
  },

  async renderWorker() {
    const res = await api.get('/bookings/worker');
    const container = document.getElementById('pg-dashboard-worker');
    if (!container) return;

    if (res.success) {
      const bookings = res.data;
      
      // Update Trust Score Ring
      const trustRing = document.getElementById('worker-trust-ring');
      if (trustRing) {
        const score = 85; // This would ideally come from the worker profile API
        trustRing.style.setProperty('--p', `${score}%`);
        trustRing.querySelector('span').textContent = score;
      }

      // Render Jobs
      const list = document.getElementById('worker-booking-list');
      if (list) {
        list.innerHTML = bookings.length 
          ? bookings.map(b => this.buildBookingItem(b, 'worker')).join('')
          : '<div style="text-align:center;padding:40px;color:var(--ink3)">Awaiting new job requests...</div>';
      }
    }
  },

  buildBookingItem(b, role) {
    const otherParty = role === 'employer' 
      ? (b.worker?.User?.name || 'Professional') 
      : (b.employer?.name || 'Client');
    
    const initials = otherParty.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    const statusClass = b.status.toLowerCase();

    return `
      <div class="booking-item">
        <div class="bi-ava">${initials}</div>
        <div class="bi-info">
          <h4>${otherParty}</h4>
          <p><i data-lucide="calendar" style="width:12px;height:12px"></i> ${b.date} • ${b.time_slot}</p>
        </div>
        <div class="status-tag status-${statusClass}">${b.status}</div>
      </div>
    `;
  }
};
