/**
 * Home Page Module
 */
import api from '../api.js';
import { ui } from '../ui.js';
import { CATS } from '../data.js';

export const home = {
  async render() {
    this.renderTicker();
    this.renderCats();
    await this.renderFeatured();
  },

  renderCats() {
    const g = document.getElementById('catGrid');
    if (!g) return;

    g.innerHTML = CATS.map((c) => `<button class="cat-btn" onclick="window.app.browseByJob('${c.label}')">
      <div class="cat-ico">${c.emoji}</div>
      <span class="cat-lbl">${c.label}</span>
    </button>`).join('');

    if (window.lucide) lucide.createIcons();
  },

  renderTicker() {
    const items = [
      '<i data-lucide="sparkles"></i> Marie Uwimana just got a 5-star review',
      '<i data-lucide="shield"></i> Jean Habimana is available in Kacyiru',
      '<i data-lucide="baby"></i> Alice Mukamana was booked in Remera',
      '<i data-lucide="chef-hat"></i> Pierre Nzeyimana is cooking for a family this week',
      '<i data-lucide="heart-pulse"></i> Sophie Umubyeyi is available now',
    ];

    const html = items.map((i) => `<div class="tick-item"><div class="tick-dot"></div>${i}</div>`).join('');
    const el = document.getElementById('ticker');
    if (!el) return;

    el.innerHTML = html + html;
    if (window.lucide) lucide.createIcons();
  },

  async renderFeatured() {
    const res = await api.get('/workers/recommended');
    const grid = document.getElementById('featGrid');
    if (grid && res.success) {
      grid.innerHTML = res.data.map((w) => ui.buildWorkerCard(w, 'window.app.openProfile')).join('');
      if (window.lucide) lucide.createIcons();
    }

    const workersRes = await api.get('/workers');
    if (!workersRes.success) return;

    const sw = document.getElementById('statWorkers');
    if (sw) sw.textContent = `${workersRes.data.length}+`;

    const sj = document.getElementById('statJobs');
    if (sj) sj.textContent = `${Math.max(workersRes.data.length * 3, 24)}+`;
  },
};
