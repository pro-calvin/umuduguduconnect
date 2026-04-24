/**
 * Districts Page Module
 */
import api from '../api.js';
import { DISTRICTS } from '../data.js';

export const districts = {
  async render() {
    const res = await api.get('/workers');
    const g = document.getElementById('districtGrid');
    if (!g || !res.success) return;

    const workers = res.data;
    const max = Math.max(...DISTRICTS.map(d => workers.filter(w => w.location === d).length), 1);
    
    g.innerHTML = DISTRICTS.map(d => {
      const cnt = workers.filter(w => w.location === d).length;
      const pct = Math.round(cnt / max * 100);
      return `<div class="district-card" onclick="window.app.browseByLocation('${d}')">
        <div class="dc-name">${d}</div>
        <div class="dc-count">${cnt} worker${cnt !== 1 ? 's' : ''}</div>
        <div class="dc-bar"><div class="dc-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join('');
  }
};
