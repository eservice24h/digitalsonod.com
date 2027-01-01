/**
 * ডিজিটাল সনদ (digitalsonod.site) — কেন্দ্রীয় কনফিগারেশন ফাইল
 * শুধুমাত্র এই ফাইলের GOOGLE_SHEET_API_URL আপডেট করলেই পুরো সিস্টেম কাজ করবে।
 */
window.APP_CONFIG = {
    GOOGLE_SHEET_API_URL: "https://script.google.com/macros/s/AKfycbzp0sBMU_Yl9n9NrgYQtwewIA3BwbDE2aldOHejguI6uL49ehctmyy22Tst3OJoSARq/exec",
    USE_LOCAL_STORAGE_FALLBACK: true,

    SITE_NAME: "ডিজিটাল সনদ",
    SITE_TAGLINE: "ম্যানেজমেন্ট সিস্টেম",
    BASE_URL: "https://digitalsonod.site",
    PHONE: "+880 9638-457046",
    EMAIL: "sonoddigital@gmail.com",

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

    SHEETS: {
        SYSTEM_ACCOUNTS: "System_Accounts",
        OFFICE_ACCOUNTS: "Office_Accounts",
        OFFICES: "Offices",
        APPLICATIONS: "Applications",
        CERTIFICATES: "Certificates",
        NOTICES: "Notices",
        CONTACT_MESSAGES: "ContactMessages",
        CHANGE_REQUESTS: "ChangeRequests",
        NOTIF_LOGS: "SMS_Notification_Log",
        SYSTEM_LOGS: "System_Logs",
        PAYMENT_METHODS: "Payment_Methods"
    },

    NOTIFICATIONS: {
        CENTRAL_SENDER_EMAIL: "sonoddigital@gmail.com",
        CHANNEL: "free_gmail",
        USE_OFFICE_SENDER_EMAIL: true
    },

    PAYMENT: {
        DEFAULT_CURRENCY: "BDT",
        DEFAULT_MERCHANT_BKASH: "01970324370",
        DEFAULT_SERVER_FEE: 13.50
    },

    CERTIFICATES: {
        TRACKING_PREFIX: "DS",
        VERIFY_PATH: "/verify",
        TRACKING_PATH: "/tracking"
    },

    getApiUrl: function () {
        return String(this.GOOGLE_SHEET_API_URL || "").trim();
    },
    hasApi: function () {
        return this.getApiUrl().length > 0;
    },
    buildVerifyUrl: function (certNo, qrMode = true, officeSlug = "", sonodType = "") {
        const cleanCert = encodeURIComponent(String(certNo || "").trim());
        const params = new URLSearchParams({ certificate_no: cleanCert });
        if (officeSlug) params.set("office", String(officeSlug).trim());
        if (sonodType) params.set("type", String(sonodType).trim());
        if (qrMode) params.set("qr", "1");
        return `${this.BASE_URL}${this.CERTIFICATES.VERIFY_PATH}?${params.toString()}`;
    },
    buildTrackingUrl: function (trackingNo) {
        const clean = encodeURIComponent(String(trackingNo || "").trim());
        return `${this.BASE_URL}${this.CERTIFICATES.TRACKING_PATH}?no=${clean}`;
    }
};
