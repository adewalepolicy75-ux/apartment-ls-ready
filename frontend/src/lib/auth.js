/**
 * Small auth store wrapped around localStorage.
 *
 * Components read it with useSyncExternalStore, so signing in or out updates
 * every subscriber straight away. localStorage on its own only fires `storage`
 * in *other* tabs, never in the one that made the change — hence the listeners.
 */
const TOKEN_KEY = 'token';
const USER_KEY = 'user';

const listeners = new Set();

function read() {
  try {
    const stored = localStorage.getItem(USER_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    // Unreadable or corrupted entry — treat it as signed out.
    return null;
  }
}

// useSyncExternalStore compares snapshots by reference, so this has to be
// cached rather than re-parsed on every read.
let snapshot = read();

function emit() {
  snapshot = read();
  listeners.forEach((listener) => listener());
}

export function subscribe(listener) {
  if (listeners.size === 0) window.addEventListener('storage', emit);
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', emit);
  };
}

export function getUser() {
  return snapshot;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  emit();
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  emit();
}
