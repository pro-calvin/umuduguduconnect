import { DISTRICTS, JOB_OPTIONS } from './data.js';

function setOptions(selectId, options, defaultLabel) {
  const select = document.getElementById(selectId);
  if (!select) return;

  const current = select.value;
  const html = [`<option value="">${defaultLabel}</option>`]
    .concat(options.map((item) => {
      const label = typeof item === 'string' ? item : item.label;
      return `<option value="${label}">${label}</option>`;
    }))
    .join('');

  select.innerHTML = html;
  if (current && options.some((item) => (typeof item === 'string' ? item : item.label) === current)) {
    select.value = current;
  }
}

export function populateSharedOptions() {
  setOptions('srchJob', JOB_OPTIONS, 'All professions');
  setOptions('rw-job', JOB_OPTIONS, 'Select');
  setOptions('emergJob', JOB_OPTIONS, 'All professions');

  setOptions('srchLoc', DISTRICTS, 'All districts');
  setOptions('rw-location', DISTRICTS, 'Select');
  setOptions('browseLoc', DISTRICTS, 'All districts');
  setOptions('aLocation', DISTRICTS, 'Select district');
}
