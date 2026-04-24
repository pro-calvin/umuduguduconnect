/**
 * API Module for MuduguduConnect
 * Handles all communication with the Express backend.
 */
const API_BASE = '/api';

function buildHeaders(includeJson = true) {
  const token = localStorage.getItem('mc_token');
  const headers = {};

  if (includeJson) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  return headers;
}

function normalizeResponse(response, payload) {
  if (payload && typeof payload === 'object' && 'success' in payload) {
    return payload;
  }

  if (Array.isArray(payload)) {
    return { success: response.ok, data: payload };
  }

  if (payload && typeof payload === 'object') {
    return {
      success: response.ok,
      data: payload,
      message: payload.message || payload.error,
      ...payload,
    };
  }

  return {
    success: response.ok,
    data: payload,
    message: response.ok ? undefined : 'Request failed',
  };
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, options);

  let payload;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  return normalizeResponse(response, payload);
}

const api = {
  get(endpoint) {
    return request(endpoint, {
      headers: buildHeaders(false),
    });
  },

  post(endpoint, data) {
    return request(endpoint, {
      method: 'POST',
      headers: buildHeaders(true),
      body: JSON.stringify(data),
    });
  },

  postForm(endpoint, formData) {
    return request(endpoint, {
      method: 'POST',
      headers: buildHeaders(false),
      body: formData,
    });
  },

  put(endpoint, data) {
    return request(endpoint, {
      method: 'PUT',
      headers: buildHeaders(true),
      body: JSON.stringify(data),
    });
  },

  delete(endpoint) {
    return request(endpoint, {
      method: 'DELETE',
      headers: buildHeaders(false),
    });
  },
};

export default api;
