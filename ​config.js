/**
 * ডিজিটাল সনদ (digitalsonod.site) — কেন্দ্রীয় কনফিগারেশন ফাইল
 * শুধুমাত্র এই একটি ফাইলেই Google Apps Script Web App URL থাকবে।
 */
window.APP_CONFIG = {
    // ১. সর্বশেষ Google Apps Script Web App URL
    GOOGLE_SHEET_API_URL: "https://script.google.com/macros/s/AKfycbyNAyKehYPm71LxRw_Oikikj1patNygQTDc5-nLF09IQCBKUCZ7SuQnCCSuaq2Mj7mT/exec",

    // ২. API না পাওয়া গেলে বা অফলাইন টেস্টের জন্য localStorage fallback
    USE_LOCAL_STORAGE_FALLBACK: true,

    // ৩. সাইটের মূল তথ্য
    SITE_NAME: "ডিজিটাল সনদ",
    SITE_TAGLINE: "ম্যানেজমেন্ট সিস্টেম",
    BASE_URL: "https://digitalsonod.site",
    DEFAULT_OFFICE_ID: "ghorashal",
    PHONE: "+880 9638-457046",
    EMAIL: "sonoddigital@gmail.com",

    // ৪. অ্যাকাউন্ট ও রাউটিং
    AUTH: {
        ALLOW_USERNAME_OR_EMAIL_LOGIN: true,
        CHIEF_ADMIN_SHEET: "System_Accounts",
        OFFICE_ACCOUNTS_SHEET: "Office_Accounts",
        DEFAULT_CHIEF_USERNAME: "mahin8004",
        DEFAULT_CHIEF_EMAIL: "sonoddigital@gmail.com",
        ROLES: {
            CHIEF_ADMIN: "chief_admin",
            OFFICE_ADMIN: "office_admin",
            OPERATOR: "operator"
        },
        ROUTES: {
            SYSTEM_LOGIN: "/chief-login",
            OFFICE_LOGIN: "/login",
            CHIEF_DASHBOARD: "/chief-admin",
            ADMIN_DASHBOARD: "/dashboard",
            OPERATOR_DASHBOARD: "/operator-dashboard"
        }
    },

    // ৫. ১৮-ট্যাব ওয়ার্কবুকের মূল ট্যাবসমূহ
    SHEETS: {
        DASHBOARD: "System_Dashboard_Summary",
        SYSTEM_ACCOUNTS: "System_Accounts",
        OFFICE_ACCOUNTS: "Office_Accounts",
        OFFICES: "Offices",
        APPLICATIONS: "Applications",
        CERTIFICATES: "Certificates",
        PRICE_LIST: "Price_List",
        SITE_CONTENT: "Site_Content",
        PAYMENT_METHODS: "Payment_Methods",
        CHANGE_REQUESTS: "ChangeRequests",
        NOTICES: "Notices",
        CONTACT_MESSAGES: "ContactMessages",
        SMS_NOTIFICATION_LOG: "SMS_Notification_Log",
        SYSTEM_LOGS: "System_Logs"
    },

    // ৬. প্রতিষ্ঠানভিত্তিক আলাদা লগ ট্যাব
    LOG_TABS: {
        ghorashal: "Logs_Ghorashal",
        charsindur: "Logs_Charsindur",
        union3: "Logs_Union3",
        union4: "Logs_Union4",
        union5: "Logs_Union5"
    },

    // ৭. হেল্পার
    getApiUrl: function () {
        return String(this.GOOGLE_SHEET_API_URL || "").trim();
    },
    hasApi: function () {
        return this.getApiUrl().length > 0;
    },
    buildVerifyUrl: function (certNo, qrMode = true, officeSlug = "", sonodType = "") {
        const cleanCert = String(certNo || "").trim();
        const params = new URLSearchParams({ certificate_no: cleanCert });
        if (officeSlug) params.set("office", String(officeSlug).trim().toLowerCase());
        if (sonodType) params.set("type", String(sonodType).trim().toLowerCase());
        if (qrMode) params.set("qr", "1");
        return `${this.BASE_URL}/verify?${params.toString()}`;
    },
    buildTrackingUrl: function (trackingNo) {
        const clean = encodeURIComponent(String(trackingNo || "").trim());
        return `${this.BASE_URL}/tracking?no=${clean}`;
    },
    syncBootstrapFromApi: async function () {
        const apiUrl = this.getApiUrl();
        if (!apiUrl) return null;
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 12000) : null;
        try {
            const sep = apiUrl.includes("?") ? "&" : "?";
            const res = await fetch(`${apiUrl}${sep}action=get_bootstrap`, {
                cache: "no-store",
                signal: controller ? controller.signal : undefined
            });
            const data = await res.json();
            if (data && data.ok) {
                try {
                    localStorage.setItem("ds_bootstrap_cache", JSON.stringify(data));
                } catch (_) {}
                return data;
            }
        } catch (err) {
            console.warn("Bootstrap sync skipped:", err);
        } finally {
            if (timer) clearTimeout(timer);
        }
        return null;
    }
};
