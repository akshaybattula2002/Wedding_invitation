async function request(url, options = {}) {
  const res = await fetch(url, { credentials: 'same-origin', ...options });
  let data = null;
  try { data = await res.json(); } catch { /* non-JSON response */ }
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}
const json = (method, body) => ({ method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

export const api = {
  content: () => request('/api/content'),
  rsvp: (body) => request('/api/rsvp', json('POST', body)),
  admin: {
    login: (email, password) => request('/api/admin/login', json('POST', { email, password })),
    logout: () => request('/api/admin/logout', { method: 'POST' }),
    me: () => request('/api/admin/me'),
    password: (currentPassword, newPassword) => request('/api/admin/password', json('POST', { currentPassword, newPassword })),
    getContent: () => request('/api/admin/content'),
    saveContent: (content) => request('/api/admin/content', json('PUT', { content })),
    resetContent: () => request('/api/admin/content/reset', { method: 'POST' }),
    upload: (file) => {
      const fd = new FormData();
      fd.append('file', file);
      return request('/api/admin/upload', { method: 'POST', body: fd });
    },
    rsvps: () => request('/api/admin/rsvps'),
    deleteRsvp: (id) => request(`/api/admin/rsvps/${id}`, { method: 'DELETE' }),
  },
};
