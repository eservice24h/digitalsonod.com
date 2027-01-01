/**
 * ডিজিটাল সনদ (digitalsonod.site) — কেন্দ্রীয় কনফিগারেশন ফাইল
 * এই একটি ফাইলেই পুরো ওয়েবসাইটের API, রোল, রাউটিং ও নোটিফিকেশন সেটিংস থাকবে।
 */
window.APP_CONFIG = {
    // ১. Google Apps Script Web App URL
    GOOGLE_SHEET_API_URL: "https://script.google.com/macros/s/AKfycbythcZmv1IVQAyJAaWov9SMU58UBl_E0B1PI1nLWrqW6KGCY3jo1MryIUQHVn2Stacq3g/exec",

    // ২. API পাওয়া না গেলে বা অফলাইন টেস্টের জন্য localStorage fallback
    USE_LOCAL_STORAGE_FALLBACK: true,

    // ৩. সাইটের মূল তথ্য ও যোগাযোগ
    SITE_NAME: "ডিজিটাল সনদ",
    SITE_TAGLINE: "ম্যানেজমেন্ট সিস্টেম",
    BASE_URL: "https://digitalsonod.site",
    PHONE: "+880 9638-457046",
    EMAIL: "sonoddigital@gmail.com",

    // ৪. ৩ স্তরের অ্যাকাউন্ট ও লগইন রাউটিং (System Login vs Administrative Login)
    AUTH: {
        CHIEF_ADMIN_SHEET: "System_Accounts",
        OFFICE_ACCOUNTS_SHEET: "Office_Accounts",
        DEFAULT_CHIEF_USERNAME: "mahin8004",
        ROLES: {
            CHIEF_ADMIN: "chief_admin",
            ADMIN: "office_admin",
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

    // ৫. নোটিফিকেশন ও পেমেন্ট ডিফল্ট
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

    // ৬. সনদ ও নম্বর ফরম্যাট
    CERTIFICATES: {
        TRACKING_PREFIX: "DS",
        VERIFY_PATH: "/verify",
        TRACKING_PATH: "/tracking"
    },

    // ৭. হেল্পার ফাংশন (সব পেজ ও JS থেকে সহজে কল করার জন্য)
    getApiUrl: function () {
        return String(this.GOOGLE_SHEET_API_URL || "").trim();
    },
    hasApi: function () {
        return this.getApiUrl().length > 0;
    },
    buildVerifyUrl: function (certNo, qrMode = true) {
        const clean = encodeURIComponent(String(certNo || "").trim());
        return `${this.BASE_URL}${this.CERTIFICATES.VERIFY_PATH}?certificate_no=${clean}${qrMode ? "&qr=1" : ""}`;
    },
    buildTrackingUrl: function (trackingNo) {
        const clean = encodeURIComponent(String(trackingNo || "").trim());
        return `${this.BASE_URL}${this.CERTIFICATES.TRACKING_PATH}?no=${clean}`;
    }
};
