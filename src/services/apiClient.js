// Lightweight REST client for connecting the React frontend to the FastAPI backend.
// Falls back cleanly when the backend server is not running locally.

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export async function fetchBackendHealth() {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800);
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (!response.ok) return { connected: false };
    const data = await response.json();
    return { connected: true, data };
  } catch {
    return { connected: false };
  }
}

export async function fetchBackendIncidents(filters = {}) {
  const params = new URLSearchParams();
  if (filters.state && filters.state !== 'All') params.set('state', filters.state);
  if (filters.district && filters.district !== 'All') params.set('district', filters.district);
  if (filters.disasterType && filters.disasterType !== 'All') {
    params.set('disaster_type', filters.disasterType);
  }
  const query = params.toString();
  const response = await fetch(`${API_BASE_URL}/api/incidents${query ? `?${query}` : ''}`);
  if (!response.ok) {
    throw new Error(`FastAPI error (${response.status})`);
  }
  return response.json();
}

export async function inspectMediaWithBackend(file) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch(`${API_BASE_URL}/api/vision/inspect`, {
    method: 'POST',
    body: formData
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.detail || `Upload inspection failed (${response.status})`);
  }
  return payload;
}
