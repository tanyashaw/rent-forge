const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function authHeaders() {
  const token = localStorage.getItem('admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed (${res.status})`);
  }
  return res.status === 204 ? null : res.json();
}

export const api = {
  // Public: Deals (Investor Opportunities)
  getDeals: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/api/deals?${qs}`).then(handle);
  },

  // Public: Rentals (Tenant Listings)
  getRentals: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/api/rentals?${qs}`).then(handle);
  },

  // Public: General & Investor Leads
  submitLead: (data) =>
    fetch(`${BASE_URL}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(handle),

  // Public: Landlord Property Submissions
  submitPropertyLead: (data) =>
    fetch(`${BASE_URL}/api/property-leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(handle),

  // Public: Content
  getContent: () => fetch(`${BASE_URL}/api/content`).then(handle),

  // Auth
  login: (email, password) =>
    fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(handle),
  changePassword: (currentPassword, newPassword) =>
    fetch(`${BASE_URL}/api/auth/password`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }),
    }).then(handle),

  // Image Uploads
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`${BASE_URL}/api/upload`, {
      method: 'POST',
      headers: authHeaders(),
      body: formData,
    }).then(handle);
  },
  uploadPublicImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`${BASE_URL}/api/upload/public`, {
      method: 'POST',
      body: formData,
    }).then(handle);
  },

  // Admin: Deals (Commercial JV & Deal Package)
  createDeal: (data) =>
    fetch(`${BASE_URL}/api/deals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    }).then(handle),
  updateDeal: (id, data) =>
    fetch(`${BASE_URL}/api/deals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    }).then(handle),
  deleteDeal: (id) =>
    fetch(`${BASE_URL}/api/deals/${id}`, { method: 'DELETE', headers: authHeaders() }).then(handle),

  // Admin: Rentals (Tenant-facing R2R)
  createRental: (data) =>
    fetch(`${BASE_URL}/api/rentals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    }).then(handle),
  updateRental: (id, data) =>
    fetch(`${BASE_URL}/api/rentals/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    }).then(handle),
  deleteRental: (id) =>
    fetch(`${BASE_URL}/api/rentals/${id}`, { method: 'DELETE', headers: authHeaders() }).then(handle),

  // Admin: Landlord Property Submissions Pipeline
  getPropertyLeads: (status = '') => {
    const qs = status ? `?status=${status}` : '';
    return fetch(`${BASE_URL}/api/property-leads${qs}`, { headers: authHeaders() }).then(handle);
  },
  updatePropertyLeadStatus: (id, status) =>
    fetch(`${BASE_URL}/api/property-leads/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({ status }),
    }).then(handle),
  deletePropertyLead: (id) =>
    fetch(`${BASE_URL}/api/property-leads/${id}`, { method: 'DELETE', headers: authHeaders() }).then(handle),

  // Admin: Investor & General Enquiries Leads
  getLeads: () => fetch(`${BASE_URL}/api/leads`, { headers: authHeaders() }).then(handle),
  markLeadRead: (id) =>
    fetch(`${BASE_URL}/api/leads/${id}/read`, { method: 'PATCH', headers: authHeaders() }).then(handle),
  deleteLead: (id) =>
    fetch(`${BASE_URL}/api/leads/${id}`, { method: 'DELETE', headers: authHeaders() }).then(handle),

  // Admin: Content
  setContent: (key, value) =>
    fetch(`${BASE_URL}/api/content`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({ key, value }),
    }).then(handle),
};
