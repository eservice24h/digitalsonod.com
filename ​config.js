/**
 * ডিজিটাল সনদ (digitalsonod.site) — কেন্দ্রীয় কনফিগারেশন ফাইল
 * শুধুমাত্র এই একটি ফাইলেই Google Apps Script Web App URL থাকবে।
 */
window.APP_CONFIG = {
    // ১. আপনার সর্বশেষ Google Apps Script Web App URL
    GOOGLE_SHEET_API_URL: "https://script.google.com/macros/s/AKfycbyNAyKehYPm71LxRw_Oikikj1patNygQTDc5-nLF09IQCBKUCZ7SuQnCCSuaq2Mj7mT/exec",

    // ২. API না পাওয়া গেলে বা অফলাইন টেস্টের জন্য localStorage fallback
    USE_LOCAL_STORAGE_FALLBACK: true,

    // ৩. সাইটের মূল তথ্য
    SITE_NAME: "ডিজিটাল সনদ",
    SITE_TAGLINE: "ম্যানেজমেন্ট সিস্টেম",
    BASE_URL: "https://digitalsonod.site",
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

    // ৫. ১৮-ট্যাব ওয়ার্কবুকের মূল ট্যাবসমূহ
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
        SYSTEM_LOGS: "System_Logs"
    },

    // ৬. হেল্পার
    getApiUrl: function () {
        return String(this.GOOGLE_SHEET_API_URL || "").trim();
    },
    hasApi: function () {
        return this.getApiUrl().length > 0;
    }
};
