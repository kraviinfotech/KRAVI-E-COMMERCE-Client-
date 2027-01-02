const SESSION_KEY = 'cartnova-session';
const LAST_ROLE_KEY = 'cartnova-last-role';

export function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

export function saveSession(data) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
  } catch {}
}

export function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

export function getLastRole() {
  try {
    const r = localStorage.getItem(LAST_ROLE_KEY);
    return ['customer', 'vendor', 'admin'].includes(r) ? r : 'customer';
  } catch {
    return 'customer';
  }
}

export function setLastRole(role) {
  try {
    if (['customer', 'vendor', 'admin'].includes(role)) {
      localStorage.setItem(LAST_ROLE_KEY, role);
    }
  } catch {}
}
