// auth.js — ডিজিটাল সনদ (Digital Sonod) সেশন ও রোল গার্ড

const DS_AUTH_KEYS = Object.freeze([
  "ds_token",
  "ds_role",
  "ds_admin_id",
  "ds_admin_name",
  "ds_office"
]);

function getDsSession() {
  const keys = (typeof DS_CONFIG !== "undefined" && Array.isArray(DS_CONFIG.sessionKeys))
    ? DS_CONFIG.sessionKeys
    : DS_AUTH_KEYS;

  const session = {};
  keys.forEach((k) => {
    session[k] = sessionStorage.getItem(k) || "";
  });

  return {
    token: session.ds_token,
    role: session.ds_role.toUpperCase(),
    adminId: session.ds_admin_id,
    adminName: session.ds_admin_name || "প্রশাসক",
    officeCode: session.ds_office.toUpperCase()
  };
}

function clearDsSession() {
  const keys = (typeof DS_CONFIG !== "undefined" && Array.isArray(DS_CONFIG.sessionKeys))
    ? DS_CONFIG.sessionKeys
    : DS_AUTH_KEYS;

  keys.forEach((k) => sessionStorage.removeItem(k));
}

function logoutDs(redirectTo = "login.html") {
  clearDsSession();
  window.location.href = redirectTo;
}

function getOfficeDashboardRoute(officeCode) {
  const code = String(officeCode || "").trim().toUpperCase();
  const routes = (typeof OFFICE_ROUTES !== "undefined" && OFFICE_ROUTES) || {};
  return routes[code] || "dashboard.html";
}

function requireDsAuth(options = {}) {
  const {
    allowedRoles = [],
    redirectTo = "login.html",
    allowDemoWithoutApi = true
  } = options;

  const apiUrl = typeof API_URL !== "undefined" ? API_URL : "";
  const session = getDsSession();

  if (!apiUrl && allowDemoWithoutApi && !session.token) {
    return { ok: true, demo: true, session };
  }

  if (!session.token) {
    window.location.href = redirectTo;
    return { ok: false, demo: false, session };
  }

  if (allowedRoles.length > 0) {
    const normalized = allowedRoles.map((r) => String(r).toUpperCase());
    if (!normalized.includes(session.role)) {
      window.location.href = session.role === "SUPER_ADMIN"
        ? "super-admin.html"
        : getOfficeDashboardRoute(session.officeCode);
      return { ok: false, demo: false, session };
    }
  }

  return { ok: true, demo: false, session };
}

async function dsApiFetch(payload = {}, method = "POST") {
  const apiUrl = typeof API_URL !== "undefined" ? API_URL : "";
  if (!apiUrl) {
    return { success: false, demo: true, message: "API_URL সেট করা নেই।" };
  }

  const session = getDsSession();
  const headers = { "Content-Type": "application/json" };
  if (session.token) {
    headers.Authorization = `Bearer ${session.token}`;
  }

  if (method === "GET") {
    const params = new URLSearchParams(payload);
    const res = await fetch(`${apiUrl}?${params.toString()}`, { headers });
    return res.json();
  }

  const res = await fetch(apiUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({ ...payload, token: session.token || undefined })
  });
  return res.json();
}
