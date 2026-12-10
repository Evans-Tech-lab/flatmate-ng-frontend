/* FlatMate NG – API layer
   Everything that talks to the backend lives in THIS file.
   If the backend expects different field names, change them here only. */
const API_BASE = "https://flatmate-ng-backend.onrender.com";
const TOKEN_KEY = "flatmate_ng_tokens_v1";

/* ---------- token storage ---------- */
const Tokens = {
  get(){ try { return JSON.parse(localStorage.getItem(TOKEN_KEY) || "null"); } catch { return null; } },
  set(t){ localStorage.setItem(TOKEN_KEY, JSON.stringify(t)); },
  clear(){ localStorage.removeItem(TOKEN_KEY); },
  access(){ return this.get()?.accessToken || null; }
};

/* The backend response shape is not documented, so we look in the usual places. */
function pickTokens(res){
  const d = res?.data ?? res ?? {};
  const inner = d.tokens ?? d;
  const accessToken = inner.accessToken || inner.access_token || inner.token || d.accessToken || d.token;
  const refreshToken = inner.refreshToken || inner.refresh_token || d.refreshToken;
  return accessToken ? { accessToken, refreshToken } : null;
}
function pickUser(res){ const d = res?.data ?? res ?? {}; return d.user ?? d; }

/* ---------- core request ---------- */
class ApiError extends Error {
  constructor(message, status, body){ super(message); this.status = status; this.body = body; }
}
function errorMessage(body, status){
  if (!body) return status ? `Request failed (${status})` : "Cannot reach the server. Check your internet and try again.";
  if (typeof body === "string") return body;
  const list = body.errors || body.details;
  if (Array.isArray(list) && list.length) {
    return list.map(e => e.message || e.msg || (e.path ? `${e.path}: invalid` : JSON.stringify(e))).join(" • ");
  }
  return body.message || body.error || `Request failed (${status})`;
}

let refreshing = null;
async function refreshAccess(){
  const t = Tokens.get();
  if (!t?.refreshToken) return false;
  refreshing = refreshing || fetch(API_BASE + "/api/auth/refresh", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: t.refreshToken })
  }).then(async r => {
    const j = await r.json().catch(() => null);
    const nt = r.ok ? pickTokens(j) : null;
    if (nt) { Tokens.set({ accessToken: nt.accessToken, refreshToken: nt.refreshToken || t.refreshToken }); return true; }
    return false;
  }).catch(() => false).finally(() => { refreshing = null; });
  return refreshing;
}

async function api(path, { method = "GET", body, form, auth = true, retry = true } = {}){
  const headers = {};
  let payload;
  if (form) payload = form;                       // multipart: browser sets the boundary
  else if (body !== undefined) { headers["Content-Type"] = "application/json"; payload = JSON.stringify(body); }
  if (auth && Tokens.access()) headers["Authorization"] = "Bearer " + Tokens.access();

  let res;
  try { res = await fetch(API_BASE + path, { method, headers, body: payload }); }
  catch { throw new ApiError("Cannot reach the server. It may be waking up (can take ~50 seconds) – please try again.", 0, null); }

  if (res.status === 401 && auth && retry && await refreshAccess()) return api(path, { method, body, form, auth, retry: false });

  const text = await res.text();
  let json = null; try { json = text ? JSON.parse(text) : null; } catch { json = text; }
  if (!res.ok) {
    if (res.status === 401 && auth) { Tokens.clear(); window.dispatchEvent(new Event("flatmate:signedout")); }
    throw new ApiError(errorMessage(json, res.status), res.status, json);
  }
  return json;
}

/* ---------- request bodies (CHANGE FIELD NAMES HERE if the backend rejects them) ---------- */
const Body = {
  register: f => ({ fullName: f.name, email: f.email, phone: f.phone, password: f.password, confirmPassword: f.confirm }),
  verifyEmail: (email, otp) => ({ email, otp }),
  resendEmail: email => ({ email }),
  login: (email, password) => ({ email, password }),
  forgot: email => ({ email }),
  reset: (email, otp, password) => ({ email, otp, password, newPassword: password }),
  userType: role => ({ userType: role === "haver" ? "ROOM_HAVER" : "ROOM_SEEKER" })
};

/* ---------- endpoint helpers ---------- */
const Api = {
  health: () => api("/api/health", { auth: false }),
  register: f => api("/api/auth/register", { method: "POST", auth: false, body: Body.register(f) }),
  verifyEmail: (email, otp) => api("/api/auth/email/verify", { method: "POST", auth: false, body: Body.verifyEmail(email, otp) }),
  resendEmail: email => api("/api/auth/email/resend", { method: "POST", auth: false, body: Body.resendEmail(email) }),
  login: (email, password) => api("/api/auth/login", { method: "POST", auth: false, body: Body.login(email, password) }),
  logout: () => api("/api/auth/logout", { method: "POST", body: { refreshToken: Tokens.get()?.refreshToken } }),
  me: () => api("/api/auth/me"),
  selectUserType: role => api("/api/auth/select-user-type", { method: "PATCH", body: Body.userType(role) }),
  forgot: email => api("/api/auth/forgot-password", { method: "POST", auth: false, body: Body.forgot(email) }),
  reset: (email, otp, pw) => api("/api/auth/reset-password", { method: "POST", auth: false, body: Body.reset(email, otp, pw) })
};
