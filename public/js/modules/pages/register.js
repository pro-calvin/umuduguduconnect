/**
 * Worker Registration Page Module
 */
import api from '../api.js';
import auth from '../auth.js';
import { ui } from '../ui.js';

export const register = {
  skills: [],

  render() {
    this.refreshPhotoUi();
    this.updateProgress();
  },

  handleTag(e) {
    if (e.key === 'Enter') {
      const val = e.target.value.trim();
      if (val && !this.skills.includes(val)) {
        this.skills.push(val);
        this.renderTags();
      }
      e.target.value = '';
    }
  },

  removeTag(s) {
    this.skills = this.skills.filter((x) => x !== s);
    this.renderTags();
  },

  renderTags() {
    const wrap = document.getElementById('tagWrap');
    if (!wrap) return;

    const inp = document.getElementById('tagInput');
    wrap.innerHTML = '';
    this.skills.forEach((s) => {
      const span = document.createElement('span');
      span.className = 'tag-inp-tag';
      span.innerHTML = `${s} <button onclick="window.app.removeTag('${s}')">&times;</button>`;
      wrap.appendChild(span);
    });

    wrap.appendChild(inp);
    inp.focus();
    this.updateProgress();
  },

  handlePhotoChange() {
    this.refreshPhotoUi();
  },

  refreshPhotoUi() {
    const input = document.getElementById('rw-photo');
    const preview = document.getElementById('rw-photo-preview');
    const name = document.getElementById('rw-photo-name');
    const file = input?.files?.[0];

    if (!preview || !name) return;

    if (!file) {
      preview.innerHTML = '<i data-lucide="image-plus"></i>';
      name.textContent = 'No file selected yet';
      if (window.lucide) lucide.createIcons();
      return;
    }

    name.textContent = file.name;
    const reader = new FileReader();
    reader.onload = () => {
      preview.innerHTML = `<img src="${reader.result}" alt="Selected profile photo">`;
    };
    reader.readAsDataURL(file);
  },

  updateProgress() {
    const fields = ['rw-name', 'rw-phone', 'rw-job', 'rw-location', 'rw-bio', 'rw-exp', 'rw-rate'];
    let filled = 0;

    fields.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.value.trim()) filled++;
    });

    if (this.skills.length > 0) filled++;

    const pct = Math.round((filled / (fields.length + 1)) * 100);
    const fill = document.getElementById('progFill');
    if (fill) fill.style.width = `${pct}%`;

    const val = document.getElementById('progPct');
    if (val) val.textContent = `${pct}%`;

    const tips = document.getElementById('progTips');
    if (!tips) return;

    const missing = [
      ['rw-name', 'Name'],
      ['rw-phone', 'Phone'],
      ['rw-job', 'Job'],
      ['rw-location', 'Location'],
      ['rw-bio', 'Description'],
      ['rw-rate', 'Rate'],
    ].filter(([id]) => !(document.getElementById(id)?.value || '').trim())
      .map(([, label]) => label);

    if (!this.skills.length) missing.push('Skills');
    tips.innerHTML = missing.slice(0, 4).map((label) => `<span class="prog-tip">+ ${label}</span>`).join('');
  },

  async submit() {
    const user = auth.getUser();
    if (!user) {
      ui.toast('Please create or login to a worker account first.', null, true);
      window.app.openAuth('signup');
      window.app.setRole('worker');
      return;
    }

    if (user.role !== 'worker') {
      ui.toast('You need a worker account to publish a worker profile.', null, true);
      return;
    }

    const photoInput = document.getElementById('rw-photo');
    const photo = photoInput?.files?.[0];
    const data = {
      job: document.getElementById('rw-job').value,
      location: document.getElementById('rw-location').value,
      description: document.getElementById('rw-bio').value,
      exp_years: document.getElementById('rw-exp').value,
      rate_per_day: document.getElementById('rw-rate').value,
      availability: document.getElementById('rw-avail').value,
      skills: this.skills,
      phone: document.getElementById('rw-phone').value,
    };

    if (!data.job || !data.location || !data.description || !data.phone) {
      ui.toast('Please fill all required fields', null, true);
      return;
    }

    if (photo && photo.size > 5 * 1024 * 1024) {
      ui.toast('Photo must be 5MB or smaller.', null, true);
      return;
    }

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, key === 'skills' ? JSON.stringify(value) : value);
    });
    if (photo) formData.append('photo', photo);

    const res = await api.postForm('/workers', formData);
    if (res.success) {
      ui.toast('Profile published successfully! 🎉');
      if (photoInput) photoInput.value = '';
      this.refreshPhotoUi();
      window.app.goPage('home');
    } else {
      ui.toast(res.message || res.error || 'Failed to create profile', null, true);
    }
  },
};
