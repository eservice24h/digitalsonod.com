// config.js — ডিজিটাল সনদ (Digital Sonod) কমন কনফিগারেশন

const DS_CONFIG = Object.freeze({
  brandName: "ডিজিটাল সনদ",
  supportEmail: "Digitalsonod2026@gmail.com",
  officeRegion: "পলাশ, নরসিংদী — স্থানীয় সরকার ডিজিটাল ডেস্ক",
  // লাইভ ব্যাকএন্ড চালু হলে নিচের URL বসান (খালি থাকলে ডেমো/লোকাল মোড)
  API_URL: "",
  officeRoutes: {
    CU: "charsindur-dashboard.html",
    GP: "ghorashal-dashboard.html"
  },
  sessionKeys: [
    "ds_token",
    "ds_role",
    "ds_admin_id",
    "ds_admin_name",
    "ds_office"
  ]
});

// আগের কোডের সাথে সামঞ্জস্য রাখতে গ্লোবাল রেফারেন্স
const API_URL = DS_CONFIG.API_URL;
const OFFICE_ROUTES = DS_CONFIG.officeRoutes;
