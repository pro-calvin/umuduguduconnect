/**
 * MuduguduConnect Main Application
 * Integrates all modules and handles core routing/UI logic.
 */
import auth from './modules/auth.js';
import api from './modules/api.js';
import { ui } from './modules/ui.js';
import { home } from './modules/pages/home.js';
import { browse } from './modules/pages/browse.js';
import { profile } from './modules/pages/profile.js';
import { dashboard } from './modules/pages/dashboard.js';
import { districts } from './modules/pages/districts.js';
import { register } from './modules/pages/register.js';
import { admin } from './modules/pages/admin.js';
import { chatbot } from './modules/chatbot.js';
import { T, LANGS } from './modules/data.js';
import { populateSharedOptions } from './modules/options.js';

class MuduguduApp {
  constructor() {
    this.currentPage = 'home';
    this.prevPage = 'home';
    this.currentLangIndex = 0;
    this.userRole = 'employer';
    this.currentWorker = null;
    this.pendingVerificationEmail = '';
    this.reviewTarget = null;
    this.reportTarget = null;
    this.starRating = 0;
    this.init();
  }

  async init() {
    populateSharedOptions();
    this.setupEventListeners();
    this.updateNavAuth();
    this.goPage('home');

    if (window.lucide) lucide.createIcons();
  }

  setupEventListeners() {
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('nav');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 10);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#nav') && !e.target.closest('#navLinks') && document.getElementById('navLinks')?.classList.contains('open')) {
        this.closeMenu();
      }
    });

    document.querySelectorAll('.overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('open');
      });
    });

    document.querySelectorAll('input[name="repReason"]').forEach((input) => {
      input.addEventListener('change', () => {
        document.querySelectorAll('.rep-opt').forEach((el) => el.classList.remove('on'));
        input.closest('.rep-opt')?.classList.add('on');
      });
    });
  }

  goPage(id, param = null) {
    const target = id === 'admin-panel' ? 'admin' : id;
    this.prevPage = this.currentPage;
    this.currentPage = target;

    document.querySelectorAll('.pg').forEach((p) => p.classList.remove('on'));
    const pg = document.getElementById(`pg-${target}`);
    if (pg) {
      pg.classList.add('on');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.body.classList.remove('no-scroll');
    }

    switch (target) {
      case 'home':
        home.render();
        break;
      case 'browse':
        browse.render();
        break;
      case 'districts':
        districts.render();
        break;
      case 'register-worker':
        register.render();
        break;
      case 'profile':
        if (param) profile.render(param);
        break;
      case 'dashboard-employer':
      case 'dashboard-worker':
        dashboard.render();
        break;
      case 'admin':
        admin.render();
        break;
      default:
        break;
    }

    if (window.lucide) lucide.createIcons();
  }

  goDashboard() {
    const user = auth.getUser();
    if (!user) return this.openAuth('login');
    if (user.role === 'worker') this.goPage('dashboard-worker');
    else if (user.role === 'admin') this.goPage('admin');
    else this.goPage('dashboard-employer');
  }

  goBack() {
    this.goPage(this.prevPage);
  }

  toggleMenu() {
    const nl = document.getElementById('navLinks');
    const hbg = document.getElementById('hbg');
    if (!nl || !hbg) return;

    nl.classList.toggle('open');
    hbg.classList.toggle('open');
    document.body.classList.toggle('no-scroll', nl.classList.contains('open'));
  }

  closeMenu() {
    const nl = document.getElementById('navLinks');
    const hbg = document.getElementById('hbg');
    if (nl) nl.classList.remove('open');
    if (hbg) hbg.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  updateNavAuth() {
    const user = auth.getUser();
    const login = document.getElementById('navLogin');
    const signup = document.getElementById('navSignup');
    const logout = document.getElementById('navLogout');
    const dash = document.getElementById('navDashboard');
    const adminBtn = document.getElementById('navAdmin');

    if (login) login.style.display = user ? 'none' : 'inline-flex';
    if (signup) signup.style.display = user ? 'none' : 'inline-flex';
    if (logout) logout.style.display = user ? 'inline-flex' : 'none';
    if (dash) dash.style.display = user && user.role !== 'admin' ? 'inline-flex' : 'none';
    if (adminBtn) adminBtn.style.display = user?.role === 'admin' ? 'inline-flex' : 'none';
  }

  openAuth(mode) {
    const title = document.getElementById('authTitle');
    const sub = document.getElementById('authSub');
    const btn = document.getElementById('aBtn');
    const sw = document.getElementById('aSw');
    const ng = document.getElementById('nameGrp');
    const lg = document.getElementById('locGrp');
    const rt = document.getElementById('roleTog');
    const verifyStep = document.getElementById('verifyStep');
    const err = document.getElementById('aErr');

    if (title) title.textContent = mode === 'login' ? 'Login' : 'Create account';
    if (sub) sub.textContent = mode === 'login' ? 'Access your MuduguduConnect account' : 'Join MuduguduConnect today';
    if (btn) btn.textContent = mode === 'login' ? 'Login' : 'Create account';
    if (sw) {
      sw.innerHTML = mode === 'login'
        ? 'No account? <a onclick="window.app.openAuth(\'signup\')">Sign up free</a>'
        : 'Already have an account? <a onclick="window.app.openAuth(\'login\')">Login</a>';
    }
    if (ng) ng.style.display = mode === 'signup' ? 'block' : 'none';
    if (lg) lg.style.display = mode === 'signup' ? 'block' : 'none';
    if (rt) rt.style.display = mode === 'signup' ? 'flex' : 'none';
    if (verifyStep) verifyStep.style.display = 'none';
    if (err) {
      err.textContent = '';
      err.style.display = 'none';
    }

    ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'].forEach((id) => {
      const input = document.getElementById(id);
      if (input) input.value = '';
    });

    const overlay = document.getElementById('authOverlay');
    if (overlay) overlay.classList.add('open');
  }

  setRole(role) {
    this.userRole = role;
    const rbEmp = document.getElementById('rbEmp');
    const rbWrk = document.getElementById('rbWrk');
    if (rbEmp && rbWrk) {
      rbEmp.classList.toggle('on', role === 'employer');
      rbWrk.classList.toggle('on', role === 'worker');
    }
  }

  async submitAuth() {
    const email = document.getElementById('aEmail')?.value?.trim();
    const password = document.getElementById('aPass')?.value;
    const name = document.getElementById('aName')?.value?.trim();
    const location = document.getElementById('aLocation')?.value?.trim();
    const role = this.userRole || 'employer';
    const isLogin = document.getElementById('authTitle')?.textContent === 'Login';
    const err = document.getElementById('aErr');

    if (err) {
      err.textContent = '';
      err.style.display = 'none';
    }

    try {
      const res = isLogin
        ? await auth.login(email, password)
        : await auth.register({ name, email, password, role, location });

      if (!res.success) {
        if (err) {
          err.textContent = res.message || 'Authentication failed';
          err.style.display = 'block';
        }
        return;
      }

      if (isLogin) {
        this.closeOverlay('authOverlay');
        this.updateNavAuth();
        ui.toast('Welcome back!');
        this.goDashboard();
        return;
      }

      this.pendingVerificationEmail = email;
      const verifyStep = document.getElementById('verifyStep');
      const verifyMsg = document.getElementById('verifyMsg');
      if (verifyStep) verifyStep.style.display = 'block';
      if (verifyMsg) verifyMsg.textContent = `Enter the 6-digit code sent to ${email}`;
      ui.toast('Account created. Check your email for the verification code.');
    } catch (error) {
      console.error('Auth error:', error);
      ui.toast('Something went wrong. Please try again.', null, true);
    }
  }

  moveCode(inp, idx) {
    if (inp.value.length === 1 && idx < 5) {
      document.getElementById(`c${idx + 1}`)?.focus();
    }
  }

  async submitVerify() {
    const code = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5']
      .map((id) => document.getElementById(id)?.value || '')
      .join('');
    const email = this.pendingVerificationEmail || document.getElementById('aEmail')?.value?.trim();

    if (code.length !== 6) {
      ui.toast('Please enter the full 6-digit code.', null, true);
      return;
    }

    const res = await auth.verifyEmail(email, code);
    if (!res.success) {
      ui.toast(res.message || 'Verification failed', null, true);
      return;
    }

    this.closeOverlay('authOverlay');
    this.updateNavAuth();
    ui.toast('Email verified successfully!');
    this.goDashboard();
  }

  logout() {
    auth.logout();
    this.updateNavAuth();
    this.goPage('home');
    ui.toast('Logged out successfully.');
  }

  closeOverlay(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');

    if (id === 'reportOverlay') {
      document.querySelectorAll('input[name="repReason"]').forEach((input) => {
        input.checked = false;
        input.closest('.rep-opt')?.classList.remove('on');
      });
    }
  }

  closeChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatFab = document.getElementById('chatFab');
    if (chatWindow) chatWindow.classList.remove('open');
    if (chatFab) chatFab.style.display = 'flex';
  }

  async fetchWorker(id) {
    const res = await api.get(`/workers/${id}`);
    if (!res.success) return null;
    return res.data;
  }

  openProfile(id) {
    this.goPage('profile', id);
  }

  async openContact(id) {
    const worker = await this.fetchWorker(id);
    if (!worker) {
      ui.toast('Worker not found.', null, true);
      return;
    }

    this.currentWorker = worker;
    const name = worker.User?.name || 'Professional';
    const thread = document.getElementById('msgThread');
    const contactHd = document.getElementById('contactHd');

    if (contactHd) contactHd.textContent = `Schedule a session with ${name}`;
    if (thread) {
      thread.innerHTML = `<div class="msg-bubble in">Hello ${name}! I saw your profile on MuduguduConnect and I am interested in your services.<span class="msg-time">System · Just now</span></div>`;
    }

    document.getElementById('contactOverlay')?.classList.add('open');
  }

  async openBooking(id) {
    if (!auth.isAuthenticated()) {
      this.openAuth('login');
      ui.toast('Please login to book a worker', '<i data-lucide="lock"></i>', true);
      return;
    }

    await this.openContact(id);
  }

  async sendBooking() {
    if (!auth.isAuthenticated()) {
      this.openAuth('login');
      return;
    }

    if (!this.currentWorker) {
      ui.toast('Please choose a worker first.', null, true);
      return;
    }

    const date = document.getElementById('cDate')?.value;
    const time_slot = document.getElementById('cTime')?.value;
    const notes = document.getElementById('cMsg')?.value;

    if (!date) {
      ui.toast('Please select a date', null, true);
      return;
    }

    const res = await api.post('/bookings', {
      worker_id: this.currentWorker.id,
      date,
      time_slot,
      notes,
    });

    if (!res.success) {
      ui.toast(res.message || 'Booking failed', null, true);
      return;
    }

    this.closeOverlay('contactOverlay');
    this.bumpConnections();
    ui.toast('Booking request sent!');
    this.goDashboard();
  }

  sendWhatsApp() {
    if (!this.currentWorker?.phone) {
      ui.toast('This worker has no phone number yet.', null, true);
      return;
    }

    const date = document.getElementById('cDate')?.value;
    const notes = document.getElementById('cMsg')?.value?.trim();
    const name = this.currentWorker.User?.name || 'Professional';
    const message = encodeURIComponent(
      `Hello ${name}, I found you on MuduguduConnect.${date ? ` I would like to book you on ${date}.` : ''}${notes ? ` Notes: ${notes}` : ''}`
    );

    window.open(`https://wa.me/${this.currentWorker.phone}?text=${message}`, '_blank');
    this.bumpConnections();
    ui.toast(`Opening WhatsApp with ${name}...`, '<i data-lucide="message-circle"></i>');
  }

  openReview(id) {
    if (!auth.isAuthenticated()) {
      this.openAuth('login');
      ui.toast('Please login to leave a review.', null, true);
      return;
    }

    this.reviewTarget = id;
    this.starRating = 0;
    this.setStar(0);
    document.getElementById('reviewOverlay')?.classList.add('open');
  }

  setStar(n) {
    this.starRating = n;
    document.querySelectorAll('.star-btn').forEach((btn) => {
      const active = Number(btn.dataset.s) <= n;
      btn.classList.toggle('on', active);
    });
  }

  async submitReview() {
    if (!this.reviewTarget || !this.starRating) {
      ui.toast('Please choose a rating first.', null, true);
      return;
    }

    const comment = document.getElementById('rText')?.value?.trim();
    if (!comment) {
      ui.toast('Please write a short review.', null, true);
      return;
    }

    const res = await api.post('/reviews', {
      worker_id: this.reviewTarget,
      rating: this.starRating,
      comment,
    });

    if (!res.success) {
      ui.toast(res.message || 'Review failed', null, true);
      return;
    }

    this.closeOverlay('reviewOverlay');
    document.getElementById('rText').value = '';
    document.getElementById('rName').value = '';
    ui.toast('Thank you for your review!');

    if (this.currentPage === 'profile') {
      profile.render(this.reviewTarget);
    }
  }

  openReport(id) {
    if (!auth.isAuthenticated()) {
      this.openAuth('login');
      ui.toast('Please login to report a profile.', null, true);
      return;
    }

    this.reportTarget = id;
    document.getElementById('reportOverlay')?.classList.add('open');
  }

  async submitReport() {
    const reason = document.querySelector('input[name="repReason"]:checked')?.value;
    if (!this.reportTarget || !reason) {
      ui.toast('Please select a reason.', null, true);
      return;
    }

    const res = await api.post('/reports', {
      target_id: this.reportTarget,
      reason,
      details: '',
    });

    if (!res.success) {
      ui.toast(res.message || 'Report failed', null, true);
      return;
    }

    this.closeOverlay('reportOverlay');
    ui.toast('Report submitted. Thank you.');
  }

  async loadEmergency() {
    const res = await api.get('/workers/emergency');
    const selectedJob = document.getElementById('emergJob')?.value || '';
    const emergGrid = document.getElementById('emergGrid');
    if (!emergGrid) return;

    if (!res.success) {
      emergGrid.innerHTML = '<p style="color:var(--ink3);padding:16px 0">Could not load emergency workers.</p>';
      return;
    }

    const workers = selectedJob
      ? res.data.filter((worker) => worker.job === selectedJob)
      : res.data;

    emergGrid.innerHTML = workers.length
      ? workers.map((w) => `
        <div class="wcard" style="border-color:var(--g500)" onclick="window.app.closeOverlay('emergencyOverlay'); window.app.openProfile(${w.id})">
          <div class="avail-dot avail"></div>
          <div class="wcard-top">
            <div class="ava" style="background:#DBEAFE">${(w.User?.name || 'P').split(' ').map((n) => n[0]).join('').slice(0, 2)}</div>
            <div class="wi">
              <h3>${w.User?.name || 'Professional'}</h3>
              <span class="wjob">${w.job}</span>
              <div style="font-size:.72rem;color:#15803D;margin-top:3px">Online now · ${w.location}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px">
            <button class="btn-p btn-wa" style="flex:1;justify-content:center;font-size:.8rem;padding:9px" onclick="event.stopPropagation(); window.app.closeOverlay('emergencyOverlay'); window.app.openContact(${w.id})">
              <i data-lucide="message-circle"></i> WhatsApp
            </button>
          </div>
        </div>
      `).join('')
      : '<p style="color:var(--ink3);padding:16px 0">No workers available right now. Try expanding your search.</p>';

    if (window.lucide) lucide.createIcons();
  }

  openEmergency() {
    this.loadEmergency();
    document.getElementById('emergencyOverlay')?.classList.add('open');
  }

  viewBookingDetails(id) {
    ui.toast(`Booking #${id} details view is next on the polish list.`, '<i data-lucide="calendar"></i>');
  }

  bumpConnections() {
    const statJobs = document.getElementById('statJobs');
    if (!statJobs) return;

    const current = parseInt(statJobs.textContent, 10) || 0;
    statJobs.textContent = `${current + 1}+`;
  }

  doSearch() {
    const job = document.getElementById('srchJob')?.value || '';
    const loc = document.getElementById('srchLoc')?.value || '';
    const avail = document.getElementById('srchAvail')?.value || '';

    browse.filters = {
      job,
      location: loc,
      availability: avail,
      sort: 'rating',
    };

    this.goPage('browse');
  }

  browseByJob(job) {
    browse.filters = {
      job,
      location: '',
      availability: '',
      sort: 'rating',
    };
    this.goPage('browse');
  }

  browseByLocation(loc) {
    browse.filters = {
      job: '',
      location: loc,
      availability: '',
      sort: 'rating',
    };
    this.goPage('browse');
  }

  cycleLang() {
    this.currentLangIndex = (this.currentLangIndex + 1) % LANGS.length;
    const lang = LANGS[this.currentLangIndex];
    document.getElementById('langBtn').textContent = lang;

    const translations = T[lang];
    Object.entries(translations).forEach(([key, value]) => {
      const el = document.getElementById(key);
      if (!el) return;

      if (key.startsWith('hero')) el.innerHTML = value;
      else el.textContent = value;
    });
  }
}

window.app = new MuduguduApp();

window.goPage = (id) => window.app.goPage(id);
window.goDashboard = () => window.app.goDashboard();
window.closeMenu = () => window.app.closeMenu();
window.toggleMenu = () => window.app.toggleMenu();
window.cycleLang = () => window.app.cycleLang();
window.openAuth = (mode) => window.app.openAuth(mode);
window.submitAuth = () => window.app.submitAuth();
window.switchToSignup = () => window.app.openAuth('signup');
window.moveCode = (input, idx) => window.app.moveCode(input, idx);
window.submitVerify = () => window.app.submitVerify();
window.logout = () => window.app.logout();
window.closeOverlay = (id) => window.app.closeOverlay(id);
window.doSearch = () => window.app.doSearch();
window.openChat = () => {
  document.getElementById('chatWindow')?.classList.add('open');
  const chatFab = document.getElementById('chatFab');
  if (chatFab) chatFab.style.display = 'none';
};
window.closeChat = () => window.app.closeChat();
window.sendChat = () => chatbot.send();
window.applySort = () => browse.applySort();
window.filterAvail = (btn) => {
  browse.toggleAvailability();
  if (btn) btn.classList.toggle('on', browse.filters.availability === 'Available Now');
};
window.filterBy = (job, btn) => {
  browse.setFilter('job', job);
  document.querySelectorAll('.fchip').forEach((b) => b.classList.remove('on'));
  if (btn) btn.classList.add('on');
};
window.toggleNearbyFilter = (btn) => {
  browse.toggleNearby();
  if (btn) btn.classList.toggle('on', browse.filters.nearby);
};
window.setBrowseLocation = (value) => browse.setFilter('location', value);
window.updateProgress = () => register.updateProgress();
window.submitProfile = () => register.submit();
window.handleTag = (e) => register.handleTag(e);
window.handlePhotoChange = () => register.handlePhotoChange();
window.removeTag = (s) => register.removeTag(s);
window.browseByLocation = (loc) => window.app.browseByLocation(loc);
window.browseByJob = (job) => window.app.browseByJob(job);
window.setRole = (role) => window.app.setRole(role);
window.sendMsg = () => window.app.sendBooking();
window.sendWhatsApp = () => window.app.sendWhatsApp();
window.goBack = () => window.app.goBack();
window.openProfile = (id) => window.app.openProfile(id);
window.openBooking = (id) => window.app.openBooking(id);
window.openEmergency = () => window.app.openEmergency();
window.loadEmergency = () => window.app.loadEmergency();
window.openReview = (id) => window.app.openReview(id);
window.setStar = (n) => window.app.setStar(n);
window.submitReview = () => window.app.submitReview();
window.openReport = (id) => window.app.openReport(id);
window.submitReport = () => window.app.submitReport();
window.toast = (message, icon = '<i data-lucide="check"></i>', isErr = false) => ui.toast(message, icon, isErr);
