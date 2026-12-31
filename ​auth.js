/**
 * auth.js — সুপার অ্যাডমিন ও ৫টি পরিষদের অ্যাকাউন্ট ও নিরাপত্তা নিয়ন্ত্রণ
 * digitalsonod.site
 */

window.DEFAULT_ACCOUNTS = {
    // চিফ অ্যাডমিনিস্ট্রেটর / সুপার অ্যাডমিন
    superAdmin: {
        role: "super_admin",
        email: "graphicstudio2026@gmail.com",
        password: "admin111", // পরবর্তীতে Google Sheets API ও শক্তিশালী পাসওয়ার্ড যুক্ত হবে
        nameBn: "সুপার অ্যাডমিন (চিফ অ্যাডমিনিস্ট্রেটর)",
        officeId: "all",
        active: true
    },

    // ৫টি পরিষদের আলাদা কর্মকর্তা অ্যাকাউন্ট
    offices: [
        {
            officeId: "ghorashal",
            officeNameBn: "ঘোড়াশাল পৌরসভা কার্যালয়",
            email: "ghorashal@digitalsonod.site",
            password: "ghorashal123",
            role: "office_admin",
            active: true
        },
        {
            officeId: "charsindur",
            officeNameBn: "চরসিন্দুর ইউনিয়ন পরিষদ",
            email: "charsindur@digitalsonod.site",
            password: "charsindur123",
            role: "office_admin",
            active: true
        },
        {
            officeId: "union3",
            officeNameBn: "৩য় ইউনিয়ন পরিষদ",
            email: "",
            password: "",
            role: "office_admin",
            active: false
        },
        {
            officeId: "union4",
            officeNameBn: "৪র্থ ইউনিয়ন পরিষদ",
            email: "",
            password: "",
            role: "office_admin",
            active: false
        },
        {
            officeId: "union5",
            officeNameBn: "৫ম ইউনিয়ন পরিষদ",
            email: "",
            password: "",
            role: "office_admin",
            active: false
        }
    ]
};

// সংরক্ষিত অ্যাকাউন্ট তালিকা লোড করা
window.getAccounts = function () {
    try {
        const saved = localStorage.getItem("ds_accounts_data");
        if (saved) return JSON.parse(saved);
    } catch (e) {
        console.warn("Accounts load error:", e);
    }
    return window.DEFAULT_ACCOUNTS;
};

// সুপার অ্যাডমিন কর্তৃক অ্যাকাউন্ট আপডেট/সংরক্ষণ করা
window.saveAccounts = function (accountsObj) {
    localStorage.setItem("ds_accounts_data", JSON.stringify(accountsObj));
};

// লগইন যাচাই ফাংশন (সুপার অ্যাডমিন + ৫টি পরিষদ)
window.authenticateUser = function (rawEmail, rawPass) {
    const email = String(rawEmail || "").trim().toLowerCase();
    const pass = String(rawPass || "");
    const data = window.getAccounts();

    // ১. সুপার অ্যাডমিন চেক
    if (email === data.superAdmin.email.toLowerCase() && pass === data.superAdmin.password) {
        localStorage.setItem("ds_user_role", "super_admin");
        localStorage.setItem("ds_logged_in_user", data.superAdmin.email.toLowerCase());
        localStorage.setItem("ds_office_id", "all");
        localStorage.removeItem("ds_viewing_office_id");
        return { ok: true, role: "super_admin", redirect: "/super-admin" };
    }

    // ২. ৫টি পরিষদের কর্মকর্তা চেক
    const matched = data.offices.find(
        acc => acc.active && acc.email && acc.email.toLowerCase() === email && acc.password === pass
    );

    if (matched) {
        localStorage.setItem("ds_user_role", "office_admin");
        localStorage.setItem("ds_logged_in_user", matched.email.toLowerCase());
        localStorage.setItem("ds_office_id", matched.officeId);
        localStorage.removeItem("ds_viewing_office_id");
        return { ok: true, role: "office_admin", officeId: matched.officeId, redirect: "/dashboard" };
    }

    return { ok: false, message: "সতর্কতা: ইউজারনেম/ইমেইল অথবা পাসওয়ার্ড সঠিক নয়!" };
};

// বর্তমান লগইন করা ব্যবহারকারীর তথ্য পাওয়া
window.getCurrentUser = function () {
    const role = localStorage.getItem("ds_user_role");
    const email = localStorage.getItem("ds_logged_in_user");
    const officeId = localStorage.getItem("ds_office_id");
    const viewingOfficeId = localStorage.getItem("ds_viewing_office_id");

    if (!role || !email) return null;

    return {
        role: role, // "super_admin" অথবা "office_admin"
        email: email,
        officeId: officeId,
        activeOfficeId: role === "super_admin" ? (viewingOfficeId || "ghorashal") : officeId
    };
};

// পেজ সুরক্ষা: যেকোনো লগইন করা ব্যবহারকারী (অ্যাডমিন বা কর্মকর্তা)
window.requireAuth = function () {
    const user = window.getCurrentUser();
    if (!user) {
        window.location.href = "/login";
        return null;
    }
    return user;
};

// পেজ সুরক্ষা: শুধুমাত্র সুপার অ্যাডমিন
window.requireSuperAdmin = function () {
    const user = window.getCurrentUser();
    if (!user || user.role !== "super_admin") {
        window.location.href = "/login";
        return null;
    }
    return user;
};

// লগআউট
window.logoutUser = function () {
    localStorage.removeItem("ds_user_role");
    localStorage.removeItem("ds_logged_in_user");
    localStorage.removeItem("ds_office_id");
    localStorage.removeItem("ds_viewing_office_id");
    window.location.href = "/login";
};
