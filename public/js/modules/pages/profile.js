/**
 * Profile Page Module
 */
import api from '../api.js';

export const profile = {
  async render(id) {
    const [workerRes, reviewsRes] = await Promise.all([
      api.get(`/workers/${id}`),
      api.get(`/reviews/${id}`),
    ]);
    if (!workerRes.success) return;

    const w = workerRes.data || workerRes;
    const reviews = reviewsRes.success ? (reviewsRes.data || []) : [];
    const content = document.getElementById('profContent');
    if (!content) return;

    const name = w.User?.name || w.name || 'Professional';
    const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2);
    const skillsHtml = (w.skills || []).length
      ? (w.skills || []).map((s) => `<span class="stag">${s}</span>`).join('')
      : '<p style="color:var(--ink3);font-size:.85rem">No skills listed yet.</p>';
    const reviewsHtml = reviews.length
      ? reviews.map((review) => `
        <div class="rev-item">
          <div class="rev-hd">
            <span class="rev-name">${review.employer?.name || 'Employer'}</span>
            <span class="rev-date">${new Date(review.createdAt).toLocaleDateString()}</span>
          </div>
          <div class="stars-row" style="margin-bottom:6px">${Array.from({ length: 5 }, (_, i) => `<div class="star ${i < review.rating ? 'on' : 'off'}"></div>`).join('')}</div>
          <p class="rev-txt">${review.comment}</p>
        </div>
      `).join('')
      : '<p style="color:var(--ink3);font-size:.85rem">No reviews yet.</p>';
    const rating = w.rating || 0;
    const reviewCount = w.review_count || 0;
    const exp = w.exp_years || 0;
    const rate = w.rate_per_day || 0;
    const bio = w.description || '';
    const availability = w.availability || 'Available Now';
    const location = w.location || '';
    const verified = w.User?.verified || w.verified;
    const trust = w.trust_score || 50;
    const trustRows = [
      { label: 'Identity', value: verified ? 100 : 45 },
      { label: 'Reviews', value: Math.min(reviewCount * 10, 100) },
      { label: 'Activity', value: w.is_online ? 90 : 55 },
    ];

    content.innerHTML = `
      <div class="prof-hero">
        <div class="prof-ava" style="background:#DBEAFE">
          ${w.photo ? `<img src="/assets/uploads/${w.photo}" alt="${name}">` : initials}
        </div>
        <div class="prof-det">
          <h1>${name}</h1>
          <div class="ptags">
            <span class="ptag ptag-job">${w.job}</span>
            <span class="ptag ptag-loc"><i data-lucide="map-pin"></i> ${location}</span>
            <span class="ptag ${availability === 'Available Now' ? 'ptag-av' : availability === 'Booked' ? 'ptag-booked' : 'ptag-busy'}">${availability}</span>
            ${verified ? '<span class="ptag ptag-verified"><i data-lucide="check"></i> Verified</span>' : ''}
            ${w.boosted ? '<span class="ptag" style="background:linear-gradient(90deg,#F59E0B,#FBBF24);color:#78350F">Top Worker</span>' : ''}
          </div>
          <div class="pstats">
            <div class="ps"><span class="ps-v">${rating}</span><span class="ps-l">Rating</span></div>
            <div class="ps"><span class="ps-v">${reviewCount}</span><span class="ps-l">Reviews</span></div>
            <div class="ps"><span class="ps-v">${exp}y</span><span class="ps-l">Experience</span></div>
            <div class="ps"><span class="ps-v">${rate.toLocaleString()}</span><span class="ps-l">RWF/Day</span></div>
          </div>
          <div class="cta-row">
            <button class="btn-p btn-wa" onclick="window.app.openContact(${w.id})"><i data-lucide="message-circle"></i> Contact via WhatsApp</button>
            <button class="btn-p btn-pri" onclick="window.app.openBooking(${w.id})"><i data-lucide="calendar"></i> Book Now</button>
            <button class="btn-p btn-pri" onclick="window.app.openReview(${w.id})"><i data-lucide="star"></i> Leave a review</button>
            <button class="btn-p btn-out" onclick="window.app.openReport(${w.id})"><i data-lucide="alert-triangle"></i> Report</button>
          </div>
        </div>
      </div>
      <div class="pgrid">
        <div class="pc"><h3>About</h3><p>${bio}</p></div>
        <div class="trust-card">
          <div style="font-size:.78rem;color:var(--ink3);margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:.07em">Trust score</div>
          <div class="ts-big">${trust}</div>
          <div style="font-size:.75rem;color:var(--ink3);margin-bottom:12px">out of 100</div>
          ${trustRows.map((row) => `
            <div class="ts-bar-row">
              <span class="ts-label">${row.label}</span>
              <div class="ts-track"><div class="ts-fill" style="width:${row.value}%"></div></div>
              <span class="ts-val">${row.value}</span>
            </div>
          `).join('')}
        </div>
        <div class="pc"><h3>Skills</h3><div class="skill-list">${skillsHtml}</div></div>
        <div class="pc"><h3>Reviews (${reviewCount})</h3>${reviewsHtml}</div>
      </div>
    `;

    if (window.lucide) lucide.createIcons();
  },
};
