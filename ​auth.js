// auth.js — সেশন গার্ড, API হেল্পার ও লগআউট
function getDsSession() {
  return {
    token: sessionStorage.getItem("ds_token") || "",
    role: sessionStorage.getItem("ds_role") || "",
    adminId: sessionStorage.getItem("ds_admin_id") || "",
    adminName: sessionStorage.getItem("ds_admin_name") || "",
    office: sessionStorage.getItem("ds_office") || "",
    orgCode: sessionStorage.getItem("ds_org_code") || ""
  };
}

function clearDsSession() {
  const keys = (typeof DS_CONFIG !== "undefined" && Array.isArray(DS_CONFIG.sessionKeys))
    ? DS_CONFIG.sessionKeys
    : ["ds_token", "ds_role", "ds_admin_id", "ds_admin_name", "ds_office", "ds_org_code"];
  keys.forEach((k) => sessionStorage.removeItem(k));
}

function requireDsAuth(allowedRoles = []) {
  const s = getDsSession();
  if (!s.token || !s.role) {
    window.location.replace("login.html");
    return null;
  }
  if (allowedRoles.length && !allowedRoles.includes(s.role)) {
    window.location.replace(s.role === "SUPER_ADMIN" ? "super-admin.html" : "dashboard.html");
    return null;
  }
  return s;
}

async function dsApiFetch(action, payload = {}, method = "POST") {
  const apiUrl = (typeof DS_CONFIG !== "undefined" && DS_CONFIG.API_URL) ? DS_CONFIG.API_URL : "";
  if (!apiUrl) {
    return { success: false, demo: true, message: "API_URL কনফিগার করা হয়নি।" };
  }
  const s = getDsSession();
  const body = Object.assign({}, payload, { action, token: s.token, role: s.role });

  const res = method === "GET"
    ? await fetch(`${apiUrl}?${new URLSearchParams(body).toString()}`)
    : await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body)
      });
  return res.json();
}

function logoutDs() {
  clearDsSession();
  window.location.replace("login.html");
}
