export const API_URL = 'http://localhost:5000/api/v1';

export async function api(path, options = {}) {
  const r = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await r.json();
  if (!r.ok) {
    const err = new Error(data.message || 'Request failed');
    err.status = r.status;
    err.code = data.code;
    throw err;
  }
  return data;
}
