/**
 * auth.js — Chief Admin ও Office/Operator লগইন, API সিঙ্ক ও সেশন নিয়ন্ত্রণ
 * digitalsonod.site
 */
(function () {
    "use strict";

    const AUTH_VERSION = "20270101";
    window.__AUTH_JS_LOADED__ = true;
    window.__AUTH_JS_VERSION__ = AUTH_VERSION;

    window.DEFAULT_ACCOUNTS = {
        superAdmin: {
            role: "chief_admin",
            username: "mahin8004",
            email: "sonoddigital@gmail.com",
            password: "",
            nameBn: "চিফ অ্যাডমিনিস্ট্রেটর",
            officeId: "all",
            active: true
        },
        offices: [
            {
                officeId: "ghorashal",
                officeNameBn: "ঘোড়াশাল পৌরসভা কার্যালয়",
                username: "ghorashal_admin",
                email: "ghorashal@digitalsonod.site",
                password: "",
                role: "office_admin",
                active: true
            },
            {
                officeId: "charsindur",
                officeNameBn: "চরসিন্দুর ইউনিয়ন পরিষদ",
                username: "charsindur_admin",
                email: "charsindur@digitalsonod.site",
                password: "",
                role: "office_admin",
                active: true
            },
            { officeId: "union3", officeNameBn: "৩য় ইউনিয়ন পরিষদ", username: "", email: "", password: "", role: "office_admin", active: false },
            { officeId: "union4", officeNameBn: "৪র্থ ইউনিয়ন পরিষদ", username: "", email: "", password: "", role: "office_admin", active: false },
            { officeId: "union5", officeNameBn: "৫ম ইউনিয়ন পরিষদ", username: "", email: "", password: "", role: "office_admin", active: false }
        ]
    };

    window.getAccounts = function () {
        try {
            const saved = localStorage.getItem("ds_accounts_data");
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed && typeof parsed === "object") return parsed;
            }
        } catch (e) {
            console.warn("Accounts load error:", e);
        }
        return window.DEFAULT_ACCOUNTS;
    };

    window.saveAccounts = function (accountsObj) {
        try {
            localStorage.setItem("ds_accounts_data", JSON.stringify(accountsObj));
        } catch (e) {
            console.warn("Accounts save error:", e);
        }
    };

    function getApiUrl_() {
        if (window.APP_CONFIG && typeof window.APP_CONFIG.getApiUrl === "function") {
            return String(window.APP_CONFIG.getApiUrl() || "").trim();
        }
        return String((window.APP_CONFIG && window.APP_CONFIG.GOOGLE_SHEET_API_URL) || "").trim();
    }

    function getRoutes_() {
        return (window.APP_CONFIG && window.APP_CONFIG.AUTH && window.APP_CONFIG.AUTH.ROUTES) || {};
    }

    async function fetchJsonWithTimeout_(url, options = {}, timeoutMs = 15000) {
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        try {
            const res = await fetch(url, Object.assign({}, options, controller ? { signal: controller.signal } : {}));
            const text = await res.text();
            try {
                return JSON.parse(text);
            } catch (_) {
                throw new Error(res.ok ? "Invalid JSON response from API" : `HTTP ${res.status}`);
            }
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    function saveSession_(payload) {
        const role = payload.role || "office_admin";
        const identifier = String(payload.email || payload.username || "").trim().toLowerCase();
        const isChief = role === "chief_admin" || role === "super_admin";
        const officeId = payload.officeId || (isChief ? "all" : "");

        try {
            localStorage.setItem("ds_user_role", role);
            localStorage.setItem("ds_logged_in_user", identifier);
            if (payload.username) localStorage.setItem("ds_logged_in_username", String(payload.username).trim().toLowerCase());
            if (payload.name) localStorage.setItem("ds_logged_in_name", payload.name);
            localStorage.setItem("ds_office_id", officeId);
            if (payload.token) localStorage.setItem("ds_auth_token", String(payload.token));
            localStorage.removeItem("ds_viewing_office_id");
        } catch (e) {
            console.warn("Session save error:", e);
        }
    }

    function getRedirectByRole_(role, serverRedirect) {
        const routes = getRoutes_();
        if (role === "chief_admin" || role === "super_admin") {
            return routes.CHIEF_DASHBOARD || serverRedirect || "/chief-admin";
        }
        if (role === "operator") {
            return routes.OPERATOR_DASHBOARD || serverRedirect || "/operator-dashboard";
        }
        return routes.ADMIN_DASHBOARD || serverRedirect || "/dashboard";
    }

    if (typeof window.syncOfficesFromApi !== "function") {
        window.syncOfficesFromApi = async function () {
            const apiUrl = getApiUrl_();
            if (!apiUrl) return window.OFFICES || window.DEFAULT_OFFICES || {};
            try {
                const sep = apiUrl.includes("?") ? "&" : "?";
                const data = await fetchJsonWithTimeout_(`${apiUrl}${sep}action=get_offices`, { method: "GET" }, 12000);
                if (data && data.ok && Array.isArray(data.offices)) {
                    if (typeof window.applyOfficeRows_ === "function") {
                        window.applyOfficeRows_(data.offices);
                        return window.OFFICES;
                    }
                    const baseMap = Object.assign({}, window.DEFAULT_OFFICES || {});
                    const mapped = {};
                    data.offices.forEach(row => {
                        const id = String(row.Office_ID || row.officeId || "").toLowerCase().trim();
                        if (!id) return;
                        const fallback = baseMap[id] || {};
                        const activeVal = row.Active !== undefined ? row.Active : row.Status;
                        mapped[id] = Object.assign({}, fallback, {
                            id,
                            nameBn: row.Office_Name_BN || row.nameBn || fallback.nameBn || "",
                            nameEn: row.Office_Name_EN || row.nameEn || fallback.nameEn || "",
                            type: row.Office_Type || row.type || fallback.type || "union",
                            email: row.Sender_Gmail || row.email || fallback.email || "",
                            phone: row.Contact_Phone || row.phone || fallback.phone || "",
                            logo: row.Logo_URL || fallback.logo || `/images/${id}-logo.png`,
                            seal: row.Seal_URL || fallback.seal || `/images/${id}-seal.png`,
                            signature: row.Signature_URL || fallback.signature || `/images/${id}-sign.png`,
                            themeColor: row.Theme_Color || fallback.themeColor || "#006a4e",
                            active: String(activeVal).toLowerCase() !== "false" && String(activeVal).toLowerCase() !== "inactive"
                        });
                    });
                    try {
                        localStorage.setItem("ds_super_admin_offices", JSON.stringify(mapped));
                    } catch (_) {}
                    window.OFFICES = typeof window.loadDynamicOffices === "function"
                        ? window.loadDynamicOffices()
                        : Object.assign({}, baseMap, mapped);
                    window.dispatchEvent(new CustomEvent("ds:offices-updated", { detail: window.OFFICES }));
                }
            } catch (err) {
                console.warn("Office sync skipped:", err);
            }
            return window.OFFICES || window.DEFAULT_OFFICES || {};
        };
    }

    window.authenticateUserApi = async function (rawIdentifier, rawPass, options = {}) {
        const identifier = String(rawIdentifier || "").trim().toLowerCase();
        const pass = String(rawPass || "");
        const mode = options.mode || "office";
        const requestedRole = options.role || "";
        const officeIdHint = String(options.officeId || "").trim().toLowerCase();
        const apiUrl = getApiUrl_();

        if (apiUrl) {
            try {
                const action = mode === "system" ? "system_login" : "office_login";
                const data = await fetchJsonWithTimeout_(
                    apiUrl,
                    {
                        method: "POST",
                        redirect: "follow",
                        headers: { "Content-Type": "text/plain;charset=utf-8" },
                        body: JSON.stringify({
                            action,
                            username: identifier,
                            email: identifier,
                            password: pass,
                            role: requestedRole,
                            officeId: officeIdHint
                        })
                    },
                    15000
                );

                if (data && data.ok) {
                    const normalizedRole = data.role || (mode === "system" ? "chief_admin" : "office_admin");
                    const isChief = normalizedRole === "chief_admin" || normalizedRole === "super_admin";
                    const resolvedOfficeId = data.officeId || officeIdHint || (isChief ? "all" : "");

                    saveSession_({
                        role: normalizedRole,
                        username: data.username || identifier,
                        email: data.email || identifier,
                        name: data.name || "",
                        officeId: resolvedOfficeId,
                        token: data.token || ""
                    });

                    if (typeof window.syncOfficesFromApi === "function") {
                        await window.syncOfficesFromApi();
                    }

                    return {
                        ok: true,
                        role: normalizedRole,
                        officeId: resolvedOfficeId,
                        username: data.username || "",
                        email: data.email || "",
                        name: data.name || "",
                        redirect: getRedirectByRole_(normalizedRole, data.redirect)
                    };
                }

                return {
                    ok: false,
                    message: (data && data.message) || "ইউজারনেম/ইমেইল অথবা পাসওয়ার্ড সঠিক নয়!"
                };
            } catch (err) {
                const allowFallback = !window.APP_CONFIG || window.APP_CONFIG.USE_LOCAL_STORAGE_FALLBACK !== false;
                if (!allowFallback) {
                    return { ok: false, message: "সার্ভারের সাথে সংযোগ করা যাচ্ছে না।" };
                }
                console.warn("Auth API fallback to local:", err);
            }
        }

        return window.authenticateUser(identifier, pass, options);
    };

    window.authenticateUser = function (rawIdentifier, rawPass, options = {}) {
        const identifier = String(rawIdentifier || "").trim().toLowerCase();
        const pass = String(rawPass || "");
        const mode = options.mode || "office";
        const data = window.getAccounts();

        const chief = data.superAdmin || {};
        const chiefMatch =
            chief.active !== false &&
            chief.password &&
            (String(chief.username || "").trim().toLowerCase() === identifier ||
                String(chief.email || "").trim().toLowerCase() === identifier) &&
            pass === chief.password;

        if (chiefMatch) {
            saveSession_({
                role: "chief_admin",
                username: chief.username || "mahin8004",
                email: chief.email || "sonoddigital@gmail.com",
                name: chief.nameBn || "চিফ অ্যাডমিনিস্ট্রেটর",
                officeId: "all"
            });
            return { ok: true, role: "chief_admin", officeId: "all", redirect: getRedirectByRole_("chief_admin") };
        }

        if (mode !== "system") {
            const matched = (data.offices || []).find(acc =>
                acc.active &&
                acc.password &&
                (String(acc.username || "").trim().toLowerCase() === identifier ||
                    String(acc.email || "").trim().toLowerCase() === identifier) &&
                pass === acc.password
            );

            if (matched) {
                const role = matched.role || "office_admin";
                saveSession_({
                    role,
                    username: matched.username || "",
                    email: matched.email || identifier,
                    name: matched.officeNameBn || "",
                    officeId: matched.officeId
                });
                return { ok: true, role, officeId: matched.officeId, redirect: getRedirectByRole_(role) };
            }
        }

        return { ok: false, message: "সতর্কতা: ইউজারনেম/ইমেইল অথবা পাসওয়ার্ড সঠিক নয়!" };
    };

    window.getCurrentUser = function () {
        const role = localStorage.getItem("ds_user_role");
        const email = localStorage.getItem("ds_logged_in_user");
        const username = localStorage.getItem("ds_logged_in_username") || "";
        const name = localStorage.getItem("ds_logged_in_name") || "";
        const officeId = localStorage.getItem("ds_office_id");
        const viewingOfficeId = localStorage.getItem("ds_viewing_office_id");

        if (!role || !email) return null;

        const isChief = role === "chief_admin" || role === "super_admin";
        const defaultOffice = (window.APP_CONFIG && window.APP_CONFIG.DEFAULT_OFFICE_ID) || "ghorashal";
        return {
            role,
            email,
            username,
            name,
            officeId,
            activeOfficeId: isChief ? (viewingOfficeId || defaultOffice) : officeId
        };
    };

    window.requireAuth = function () {
        const user = window.getCurrentUser();
        if (!user) {
            window.location.href = getRoutes_().OFFICE_LOGIN || "/login";
            return null;
        }
        return user;
    };

    window.requireSuperAdmin = function () {
        const user = window.getCurrentUser();
        if (!user || (user.role !== "super_admin" && user.role !== "chief_admin")) {
            window.location.href = getRoutes_().SYSTEM_LOGIN || getRoutes_().OFFICE_LOGIN || "/login";
            return null;
        }
        return user;
    };

    window.logoutUser = function () {
        [
            "ds_user_role",
            "ds_logged_in_user",
            "ds_logged_in_username",
            "ds_logged_in_name",
            "ds_office_id",
            "ds_viewing_office_id",
            "ds_auth_token",
            "ds_designation",
            "ds_institution_code"
        ].forEach(k => localStorage.removeItem(k));
        window.location.href = getRoutes_().OFFICE_LOGIN || "/login";
    };
})();
