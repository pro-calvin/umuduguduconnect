const DISTRICTS = [
  'Kimihurura', 'Kacyiru', 'Gikondo', 'Nyamirambo', 'Remera', 'Gisozi',
  'Kinyinya', 'Kibagabaga', 'Masaka', 'Muhima', 'Rwampara', 'Niboye',
];

const NEARBY_DISTRICTS = {
  Kimihurura: ['Kacyiru', 'Remera', 'Kibagabaga'],
  Kacyiru: ['Kimihurura', 'Kinyinya', 'Gisozi'],
  Gikondo: ['Nyamirambo', 'Rwampara', 'Niboye'],
  Nyamirambo: ['Gikondo', 'Muhima', 'Rwampara'],
  Remera: ['Kimihurura', 'Kibagabaga', 'Kinyinya'],
  Gisozi: ['Kacyiru', 'Kinyinya', 'Muhima'],
  Kinyinya: ['Kacyiru', 'Gisozi', 'Remera'],
  Kibagabaga: ['Kimihurura', 'Remera', 'Masaka'],
  Masaka: ['Kibagabaga', 'Niboye'],
  Muhima: ['Nyamirambo', 'Rwampara', 'Gisozi'],
  Rwampara: ['Nyamirambo', 'Gikondo', 'Muhima'],
  Niboye: ['Gikondo', 'Masaka'],
};

function normalizeDistrict(value) {
  if (!value) return '';
  const found = DISTRICTS.find((district) => district.toLowerCase() === String(value).toLowerCase().trim());
  return found || '';
}

function nearbyDistricts(location) {
  const district = normalizeDistrict(location);
  if (!district) return [];
  return [district, ...(NEARBY_DISTRICTS[district] || [])];
}

module.exports = {
  DISTRICTS,
  normalizeDistrict,
  nearbyDistricts,
};
