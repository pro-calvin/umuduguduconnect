/**
 * UI Module for MuduguduConnect
 * Reusable HTML templates and component builders.
 */

const COLORS = ['#FEE2E2','#FFEDD5','#FEF9C3','#DCFCE7','#DBEAFE','#E0E7FF','#F3E8FF','#FAE8FF','#F5F3FF','#ECFCCB'];

export const ui = {
  starsHtml(r) {
    const full = Math.round(r);
    return Array.from({ length: 5 }, (_, i) => `<div class="star ${i < full ? 'on' : 'off'}"></div>`).join('');
  },

  availClass(a) {
    return a === 'Available Now' ? 'avail' : a === 'Booked' ? 'booked' : 'busy';
  },

  availBadge(a) {
    if (a === 'Available Now') return '<span style="display:inline-flex;align-items:center;gap:4px;color:#15803D;font-size:.72rem;font-weight:600"><i data-lucide="check-circle-2" style="width:1.1em;height:1.1em"></i> Available Now</span>';
    if (a === 'Booked') return '<span style="display:inline-flex;align-items:center;gap:4px;color:#64748B;font-size:.72rem;font-weight:600"><i data-lucide="clock" style="width:1.1em;height:1.1em"></i> Booked</span>';
    return '<span style="display:inline-flex;align-items:center;gap:4px;color:#C2410C;font-size:.72rem;font-weight:600"><i data-lucide="calendar" style="width:1.1em;height:1.1em"></i> This week</span>';
  },

  buildWorkerCard(w, onClick) {
    const col = COLORS[w.id % COLORS.length];
    const name = w.User?.name || w.name || 'Professional';
    const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);
    const rating = w.rating || 0;
    const reviewCount = w.review_count || 0;
    const bio = w.description || w.bio || '';
    const rate = w.rate_per_day || w.rate || 0;
    const location = w.location || '';
    const availability = w.availability || w.avail || 'Available Now';

    return `<div class="wcard" onclick="${onClick}(${w.id})">
      ${w.boosted ? '<div class="boost-badge">⭐ TOP</div>' : ''}
      <div class="avail-dot ${this.availClass(availability)}"></div>
      <div class="wcard-top">
        <div class="ava" style="background:${col}">
          ${w.photo ? `<img src="/assets/uploads/${w.photo}" alt="${name}">` : `<span>${initials}</span>`}
          ${w.User?.verified ? '<div class="ava-verified"><i data-lucide="check"></i></div>' : ''}
        </div>
        <div class="wi">
          <h3>${name}</h3>
          <span class="wjob">${w.job}</span>
        </div>
      </div>
      <div class="wmeta">
        <span style="display:flex;align-items:center;gap:3px"><i data-lucide="map-pin" style="width:1.1em;height:1.1em"></i> ${location}</span>
        <span>${this.availBadge(availability)}</span>
      </div>
      <div style="display:flex;align-items:center;gap:7px;margin-bottom:9px">
        <div class="stars-row">${this.starsHtml(rating)}</div>
        <span class="wrate">${rating} <span>(${reviewCount} reviews)</span></span>
      </div>
      <p class="wbio">${bio}</p>
      <div class="wfoot">
        <span class="wprice"><strong>${rate ? rate.toLocaleString() + ' RWF' : '-'}</strong>/day</span>
        <div style="display:flex;gap:6px">
          <button class="wa-btn" onclick="event.stopPropagation(); window.app.openContact(${w.id})"><i data-lucide="message-circle"></i> WhatsApp</button>
          <button class="vbtn" onclick="event.stopPropagation(); window.app.openProfile(${w.id})">View →</button>
        </div>
      </div>
    </div>`;
  },

  buildEmployerCard(employer) {
    const col = COLORS[employer.id % COLORS.length];
    const name = employer.name || 'Employer';
    const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2);
    const location = employer.location || 'Location not set';
    const booked = employer.booking_count || 0;
    const jobsText = booked === 1 ? '1 booking' : `${booked} bookings`;

    return `<div class="wcard">
      <div class="avail-dot avail"></div>
      <div class="wcard-top">
        <div class="ava" style="background:${col}">
          <span>${initials}</span>
          ${employer.verified ? '<div class="ava-verified"><i data-lucide="check"></i></div>' : ''}
        </div>
        <div class="wi">
          <h3>${name}</h3>
          <span class="wjob">Employer</span>
        </div>
      </div>
      <div class="wmeta">
        <span style="display:flex;align-items:center;gap:3px"><i data-lucide="map-pin" style="width:1.1em;height:1.1em"></i> ${location}</span>
        <span style="display:flex;align-items:center;gap:3px"><i data-lucide="briefcase" style="width:1.1em;height:1.1em"></i> ${jobsText}</span>
      </div>
      <p class="wbio">Local employer looking for trusted professionals nearby.</p>
      <div class="wfoot">
        <span class="wprice"><strong>${employer.email || 'Account hidden'}</strong></span>
      </div>
    </div>`;
  },

  toast(msg, icon = '<i data-lucide="check"></i>', isErr = false) {
    const t = document.getElementById('toast');
    const icoEl = document.getElementById('toast-icon');
    const msgEl = document.getElementById('toast-msg');
    if (!t || !icoEl || !msgEl) return;

    icoEl.innerHTML = icon || '<i data-lucide="alert-circle"></i>';
    msgEl.textContent = msg;
    t.style.background = isErr ? '#991B1B' : '';
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3200);
    if (window.lucide) lucide.createIcons();
  }
};
