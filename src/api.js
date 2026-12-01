const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// One small helper for every request to the backend
export async function api(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const CURRENCY = 'Rs.';            // change the currency symbol here
export const money = (n) => `${CURRENCY} ${Number(n).toLocaleString()}`;
export const CATEGORIES = ['Everyday', 'Occasion', 'Open Front', 'Butterfly', 'Closed'];
export const BRAND = 'Noorah';
