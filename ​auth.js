/**
 * auth.js — চিফ অ্যাডমিনিস্ট্রেটর ও ৫টি পরিষদের অ্যাকাউন্ট, API সিঙ্ক ও নিরাপত্তা নিয়ন্ত্রণ
 * digitalsonod.site
 */

window.DEFAULT_ACCOUNTS = {
    // চিফ অ্যাডমিনিস্ট্রেটর (সিস্টেম কন্ট্রোল)
    superAdmin: {
        role: "chief_admin",
        username: "mahin8004",
        email: "sonoddigital@gmail.com",
        password: "", // প্রোডাকশনে কোডে পাসওয়ার্ড না রেখে Google Sheet (System_Accounts) থেকে যাচাই করুন
        nameBn: "চিফ অ্যাডমিনিস্ট্রেটর",
        officeId: "all",
        active: true
    },

    // ৫টি পরিষদের আলাদা কর্মকর্তা অ্যাকাউন্ট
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
        {
            officeId: "union3",
            officeNameBn: "৩য় ইউনিয়ন পরিষদ",
            username: "",
            email: "",
            password: "",
            role: "office_admin",
            active: false
        },
        {
            officeId: "union4",
            officeNameBn: "৪র্থ ইউনিয়ন পরিষদ",
            username: "",
            email: "",
            password: "",
            role: "office_admin",
            active: false
        },
        {
            officeId: "union5",
            officeNameBn: "৫ম ইউনিয়ন পরিষদ",
            username: "",
            email: "",
            password: "",
            role: "office_admin",
            active: false
        }
    ]
};

window.getAccounts = function () {
    try {
        const saved = localStorage.getItem("ds_accounts_data");
        if (saved) return JSON.parse(saved);
    } catch (e) {
        console.warn("Accounts load error:", e);
    }
    return window.DEFAULT_ACCOUNTS;
};

window.saveAccounts = function (accountsObj) {
    localStorage.setItem("ds_accounts_data", JSON.stringify(accountsObj));
};

window.syncOfficesFromApi = async function () {
    const apiUrl = (window.APP_CONFIG && typeof window.APP_CONFIG.getApiUrl === "function")
        ? window.APP_CONFIG.getApiUrl()
        : String((window.APP_CONFIG && window.APP_CONFIG.GOOGLE_SHEET_API_URL) || "").trim();

    if (!apiUrl) return window.OFFICES || window.DEFAULT_OFFICES || {};

    try {
        const sep = apiUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${apiUrl}${sep}action=get_offices`);
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.offices)) {
            const mapped = {};
            data.offices.forEach(row => {
                const id = String(row.Office_ID || "").toLowerCase().trim();
                if (!id) return;
                mapped[id] = {
                    id: id,
                    nameBn: row.Office_Name_BN || "",
                    nameEn: row.Office_Name_EN || "",
                    type: row.Office_Type || "union",
                    email: row.Sender_Gmail || "",
                    phone: row.Contact_Phone || "",
                    logo: row.Logo_URL || `/images/${id}-logo.png`,
                    seal: row.Seal_URL || `/images/${id}-seal.png`,
                    signature: row.Signature_URL || `/images/${id}-sign.png`,
                    themeColor: row.Theme_Color || "#006a4e",
                    active: String(row.Active).toLowerCase() !== "false"
                };
            });
            localStorage.setItem("ds_super_admin_offices", JSON.stringify(mapped));
            if (typeof window.loadDynamicOffices === "function") {
                window.OFFICES = window.loadDynamicOffices();
            } else {
                window.OFFICES = Object.assign({}, window.DEFAULT_OFFICES || {}, mapped);
            }
        }
    } catch (err) {
        console.warn("Office sync skipped:", err);
    }

    return window.OFFICES || window.DEFAULT_OFFICES || {};
};

function saveSession_(payload) {
    const role = payload.role || "office_admin";
    const identifier = String(payload.email || payload.username || "").trim().toLowerCase();
    const isChief = role === "chief_admin" || role === "super_admin";
    const officeId = payload.officeId || (isChief ? "all" : "");

    localStorage.setItem("ds_user_role", role);
    localStorage.setItem("ds_logged_in_user", identifier);
    if (payload.username) localStorage.setItem("ds_logged_in_username", String(payload.username).trim().toLowerCase());
    if (payload.name) localStorage.setItem("ds_logged_in_name", payload.name);
    localStorage.setItem("ds_office_id", officeId);
    localStorage.removeItem("ds_viewing_office_id");
}

function getRedirectByRole_(role, serverRedirect) {
    const routes = (window.APP_CONFIG && window.APP_CONFIG.AUTH && window.APP_CONFIG.AUTH.ROUTES) || {};
    if (role === "chief_admin" || role === "super_admin") {
        return routes.CHIEF_DASHBOARD || serverRedirect || "/chief-admin";
    }
    if (role === "operator") {
        return routes.OPERATOR_DASHBOARD || serverRedirect || "/operator-dashboard";
    }
    return routes.ADMIN_DASHBOARD || serverRedirect || "/dashboard";
}

// API-ভিত্তিক লগইন (Username OR Email) + localStorage fallback
window.authenticateUserApi = async function (rawIdentifier, rawPass, options = {}) {
    const identifier = String(rawIdentifier || "").trim().toLowerCase();
    const pass = String(rawPass || "");
    const mode = options.mode || "office"; // "system" | "office"
    const requestedRole = options.role || "";

    const apiUrl = (window.APP_CONFIG && typeof window.APP_CONFIG.getApiUrl === "function")
        ? window.APP_CONFIG.getApiUrl()
        : String((window.APP_CONFIG && window.APP_CONFIG.GOOGLE_SHEET_API_URL) || "").trim();

    if (apiUrl) {
        try {
            const action = mode === "system" ? "system_login" : "office_login";
            const res = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({
                    action: action,
                    username: identifier,
                    email: identifier,
                    password: pass,
                    role: requestedRole
                })
            });
            const data = await res.json();

            if (data && data.ok) {
                const normalizedRole = data.role || (mode === "system" ? "chief_admin" : "office_admin");
                const isChief = normalizedRole === "chief_admin" || normalizedRole === "super_admin";

                saveSession_({
                    role: normalizedRole,
                    username: data.username || identifier,
                    email: data.email || identifier,
                    name: data.name || "",
                    officeId: data.officeId || (isChief ? "all" : "")
                });

                await window.syncOfficesFromApi();

                return {
                    ok: true,
                    role: normalizedRole,
                    officeId: data.officeId || (isChief ? "all" : ""),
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

// লোকাল ফলব্যাক লগইন যাচাই (Username OR Email)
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
                role: role,
                username: matched.username || "",
                email: matched.email || identifier,
                name: matched.officeNameBn || "",
                officeId: matched.officeId
            });
            return {
                ok: true,
                role: role,
                officeId: matched.officeId,
                redirect: getRedirectByRole_(role)
            };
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
    return {
        role: role,
        email: email,
        username: username,
        name: name,
        officeId: officeId,
        activeOfficeId: isChief ? (viewingOfficeId || "ghorashal") : officeId
    };
};

window.requireAuth = function () {
    const user = window.getCurrentUser();
    if (!user) {
        window.location.href = "/login";
        return null;
    }
    return user;
};

window.requireSuperAdmin = function () {
    const user = window.getCurrentUser();
    if (!user || (user.role !== "super_admin" && user.role !== "chief_admin")) {
        window.location.href = "/login";
        return null;
    }
    return user;
};

window.logoutUser = function () {
    localStorage.removeItem("ds_user_role");
    localStorage.removeItem("ds_logged_in_user");
    localStorage.removeItem("ds_logged_in_username");
    localStorage.removeItem("ds_logged_in_name");
    localStorage.removeItem("ds_office_id");
    localStorage.removeItem("ds_viewing_office_id");
    window.location.href = "/login";
};
