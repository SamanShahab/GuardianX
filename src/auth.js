const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export function getSession() {
  try { return JSON.parse(localStorage.getItem("guardianx_session") || "null"); }
  catch { return null; }
}
export function saveSession(session) { localStorage.setItem("guardianx_session", JSON.stringify(session)); }
export function clearSession() { localStorage.removeItem("guardianx_session"); }

export async function apiRequest(path, options = {}) {
  const session = getSession();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed. Please try again.");
  return data;
}
export async function signIn(email, password) {
  const data = await apiRequest("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  saveSession(data); return data;
}
export async function signUp(name, email, password) {
  const data = await apiRequest("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
  saveSession(data); return data;
}
export async function refreshSession() {
  const data = await apiRequest("/auth/me");
  const session = getSession();
  if (session) saveSession({ ...session, user: data.user });
  return data.user;
}
