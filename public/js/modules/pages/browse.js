/**
 * Browse Page Module
 */
import api from '../api.js';
import auth from '../auth.js';
import { ui } from '../ui.js';

export const browse = {
  filters: {
    job: '',
    location: '',
    availability: '',
    nearby: false,
    sort: 'rating',
  },

  syncFiltersUi() {
    const locationSelect = document.getElementById('browseLoc');
    if (locationSelect) locationSelect.value = this.filters.location || '';

    const nearbyChip = document.getElementById('nearbyChip');
    if (nearbyChip) nearbyChip.classList.toggle('on', !!this.filters.nearby);

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = this.filters.sort || 'rating';
  },

  async render() {
    const user = auth.getUser();
    const isWorker = user?.role === 'worker';
    const browseTitle = document.getElementById('browseH');
    const browseHint = document.getElementById('browseModeHint');
    const availabilityChip = document.getElementById('availChip');
    const sortWrap = document.getElementById('browseSortWrap');

    if (!this.filters.location && user?.location) {
      this.filters.location = user.location;
    }

    if (browseTitle) {
      browseTitle.textContent = isWorker ? 'Nearby employers' : 'All workers';
    }
    if (browseHint) {
      browseHint.textContent = isWorker
        ? 'Find employers in your district or nearby districts.'
        : 'Find local workers in your district or nearby districts.';
    }
    if (availabilityChip) availabilityChip.style.display = isWorker ? 'none' : 'inline-flex';
    if (sortWrap) sortWrap.style.display = isWorker ? 'none' : 'inline-flex';

    this.syncFiltersUi();

    if (isWorker) {
      await this.renderEmployersForWorkers();
      return;
    }

    await this.renderWorkersForEmployers(user);
  },

  async renderWorkersForEmployers(user) {
    const grid = document.getElementById('browseGrid');
    const count = document.getElementById('browseCount');
    if (!grid) return;

    const query = new URLSearchParams({
      ...this.filters,
      requesterRole: user?.role || '',
      requesterLocation: user?.location || '',
    }).toString();

    const res = await api.get(`/workers?${query}`);
    if (!res.success) {
      grid.innerHTML = '<p class="no-results">Unable to load workers right now. Please try again.</p>';
      if (count) count.textContent = 'Could not load workers';
      return;
    }

    grid.innerHTML = res.data.length
      ? res.data.map((w) => ui.buildWorkerCard(w, 'window.app.openProfile')).join('')
      : '<p class="no-results">No workers found for this area and filter.</p>';

    if (count) count.textContent = `${res.data.length} worker${res.data.length !== 1 ? 's' : ''} found`;
    if (window.lucide) lucide.createIcons();
  },

  async renderEmployersForWorkers() {
    const grid = document.getElementById('browseGrid');
    const count = document.getElementById('browseCount');
    if (!grid) return;

    const query = new URLSearchParams({
      location: this.filters.location || '',
      nearby: String(!!this.filters.nearby),
    }).toString();

    const res = await api.get(`/auth/employers?${query}`);
    if (!res.success) {
      grid.innerHTML = '<p class="no-results">Unable to load nearby employers. Please login as a worker.</p>';
      if (count) count.textContent = 'Could not load employers';
      return;
    }

    grid.innerHTML = res.data.length
      ? res.data.map((employer) => ui.buildEmployerCard(employer)).join('')
      : '<p class="no-results">No employers found in this area yet.</p>';

    if (count) count.textContent = `${res.data.length} employer${res.data.length !== 1 ? 's' : ''} found`;
    if (window.lucide) lucide.createIcons();
  },

  setFilter(key, value) {
    this.filters[key] = value;
    this.render();
  },

  toggleAvailability() {
    this.filters.availability = this.filters.availability === 'Available Now' ? '' : 'Available Now';
    this.render();
  },

  toggleNearby() {
    this.filters.nearby = !this.filters.nearby;
    this.render();
  },

  applySort() {
    const sel = document.getElementById('sortSelect');
    if (sel) {
      this.filters.sort = sel.value;
      this.render();
    }
  },

  resetFilters() {
    this.filters = { job: '', location: '', availability: '', nearby: false, sort: 'rating' };
    this.render();
  },
};
