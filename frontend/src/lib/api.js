// Klient API – cienka warstwa nad fetch, dokleja token JWT do każdego żądania.
const TOKEN_KEY = 'mrrganizer_token';

const hasStorage = () => typeof window !== 'undefined' && window.localStorage;

export const tokenStore = {
  get: () => (hasStorage() ? localStorage.getItem(TOKEN_KEY) : null),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => (onUnauthorized = fn);

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

const OFFLINE_MSG = 'Nie można połączyć się z serwerem. Sprawdź połączenie i spróbuj za chwilę.';

async function request(method, url, body) {
  const headers = { 'Content-Type': 'application/json' };
  const token = tokenStore.get();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`/api${url}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(OFFLINE_MSG, 0); // brak internetu / serwer nieosiągalny
  }

  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (res.status === 401 && token) onUnauthorized();
    const fallback = res.status >= 500 ? OFFLINE_MSG : 'Błąd połączenia z serwerem';
    const msg = data.details?.[0]?.message || data.error || fallback;
    throw new ApiError(msg, res.status, data.details);
  }
  return data;
}

export const api = {
  get: (url) => request('GET', url),
  post: (url, body) => request('POST', url, body ?? {}),
  put: (url, body) => request('PUT', url, body),
  patch: (url, body) => request('PATCH', url, body ?? {}),
  del: (url) => request('DELETE', url),
};
