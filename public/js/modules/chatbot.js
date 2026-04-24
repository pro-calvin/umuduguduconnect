/**
 * Chatbot Module
 */
import api from './api.js';
import { COLORS, DISTRICTS } from './data.js';

const JOB_MAP = {
  clean: 'Cleaner',
  cleaner: 'Cleaner',
  cleaning: 'Cleaner',
  baby: 'Babysitter',
  babysitter: 'Babysitter',
  guard: 'Guard',
  security: 'Guard',
  cook: 'Cook',
  chef: 'Cook',
  garden: 'Gardener',
  gardener: 'Gardener',
  driver: 'Driver',
  nurse: 'Nurse',
  night: 'Night guard',
  teacher: 'Teacher',
  tutor: 'Teacher',
  accountant: 'Accountant',
  doctor: 'Doctor',
  plumber: 'Plumber',
  electrician: 'Electrician',
  carpenter: 'Carpenter',
  hairdresser: 'Hairdresser',
  barber: 'Hairdresser',
  painter: 'Painter',
  lawyer: 'Lawyer',
  computer: 'IT Support',
  photographer: 'Photographer',
  mover: 'Mover',
};

export const chatbot = {
  extractIntent(text) {
    const t = text.toLowerCase();
    let job = null;
    let location = null;
    let avail = false;

    for (const [k, v] of Object.entries(JOB_MAP)) {
      if (t.includes(k)) {
        job = v;
        break;
      }
    }

    for (const loc of DISTRICTS) {
      if (t.includes(loc.toLowerCase())) {
        location = loc;
        break;
      }
    }

    if (t.includes('now') || t.includes('urgent') || t.includes('disponible')) avail = true;
    return { job, location, avail };
  },

  async send() {
    const inp = document.getElementById('chatInput');
    const msg = inp ? inp.value.trim() : '';
    if (!msg) return;
    if (inp) inp.value = '';

    this.addMsg(msg, 'user');

    setTimeout(async () => {
      const res = await api.post('/chatbot', { message: msg });
      const workers = res.workers || res.data?.workers || res.data || [];
      const reply = res.reply || (workers.length
        ? `Found ${workers.length} worker${workers.length !== 1 ? 's' : ''}.`
        : `I couldn't find exactly what you're looking for, but you can browse all workers here.`);

      this.addMsg(reply, 'bot');

      const results = document.getElementById('chatResults');
      if (results) {
        results.innerHTML = workers.slice(0, 3).map((w) => `
          <div class="chat-result-card" onclick="window.app.closeChat(); window.app.openProfile(${w.id})">
            <div class="ava" style="background:${COLORS[w.id % COLORS.length]}; width:36px; height:36px; font-size:.9rem">${(w.User?.name || 'P').slice(0, 1)}</div>
            <div style="flex:1">
              <div style="font-weight:600; font-size:.85rem">${w.User?.name || w.name}</div>
              <div style="font-size:.75rem; color:var(--ink3)">${w.job} · ${w.location}</div>
            </div>
          </div>
        `).join('');
      }

      if (window.lucide) lucide.createIcons();
    }, 600);
  },

  addMsg(text, who) {
    const body = document.getElementById('chatBody');
    if (!body) return;

    const div = document.createElement('div');
    div.className = `chat-msg ${who}`;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  },
};
