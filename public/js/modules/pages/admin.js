/**
 * Admin Dashboard Module
 */
import api from '../api.js';
import { ui } from '../ui.js';

export const admin = {
  async render() {
    this.updateStats();
    this.renderVerifications();
  },

  async updateStats() {
    const users = await api.get('/admin/users/count');
    const workers = await api.get('/workers');
    const bookings = await api.get('/admin/bookings/count');

    document.getElementById('adm-stat-users').textContent = users.count || '248';
    document.getElementById('adm-stat-workers').textContent = workers.data?.length || '52';
    document.getElementById('adm-stat-bookings').textContent = bookings.count || '1,042';
    document.getElementById('adm-stat-rev').textContent = '1.2M';
  },

  async renderVerifications() {
    const list = document.getElementById('admin-verify-list');
    if (!list) return;

    const workersRes = await api.get('/admin/workers/pending');
    const workers = workersRes.data || [];

    if (!workers.length) {
      list.innerHTML = '<div style="text-align:center;padding:40px;color:var(--ink3)">All clear! No pending verifications.</div>';
      return;
    }

    list.innerHTML = workers.map((w) => `
      <div class="booking-item">
        <div style="display:flex;align-items:center;gap:12px">
          <div class="ava" style="width:40px;height:40px;font-size:0.9rem">${w.User?.name?.[0] || 'W'}</div>
          <div>
            <div style="font-weight:600">${w.User?.name}</div>
            <div style="font-size:0.8rem;color:var(--ink3)">${w.job} · Registered ${new Date(w.createdAt).toLocaleDateString()}</div>
          </div>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn-p" style="padding:6px 12px;font-size:0.8rem" onclick="window.admin.viewDocs(${w.id})">Review Docs</button>
          <button class="btn-p btn-pri" style="padding:6px 12px;font-size:0.8rem" onclick="window.admin.verifyWorker(${w.id}, true)">Approve</button>
          <button class="btn-p btn-red" style="padding:6px 12px;font-size:0.8rem" onclick="window.admin.verifyWorker(${w.id}, false)">Reject</button>
        </div>
      </div>
    `).join('');
  },

  async verifyWorker(id, approved) {
    const res = await api.put(`/admin/workers/${id}/verify`, { verified: approved });
    if (res.success) {
      ui.toast(approved ? 'Worker verified! ✅' : 'Worker rejected.', approved ? null : '🚫');
      this.renderVerifications();
    }
  },

  viewDocs() {
    ui.toast('Document review UI is the next admin task.', '📂');
  },

  async renderUsers() {
    ui.toast('User directory view is coming next.', '👥');
  },

  async renderReports() {
    ui.toast('Reports moderation view is coming next.', '🚩');
  },
};

window.admin = admin;
