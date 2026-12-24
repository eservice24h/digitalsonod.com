// config.js — ডিজিটাল সনদ (Digital Sonod) কমন কনফিগারেশন

const DS_CONFIG = Object.freeze({
  brandName: "ডিজিটাল সনদ",
  supportEmail: "sonoddigital@gmail.com",
  supportPhone: "+8809638457046",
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

// ইউনিয়ন পরিষদ / পৌরসভা অনুযায়ী নাম ও লোগো ম্যাপ
const UNION_PROFILES = Object.freeze({
  CU: {
    name: "চরসিন্দুর ইউনিয়ন পরিষদ",
    region: "পলাশ, নরসিংদী",
    logo: "union-cu.png"
  },
  GP: {
    name: "ঘোড়াশাল ইউনিয়ন / পৌর ডেস্ক",
    region: "পলাশ, নরসিংদী",
    logo: "union-gp.png"
  }
});

// আগের কোডের সাথে সামঞ্জস্য রাখতে গ্লোবাল রেফারেন্স
const API_URL = DS_CONFIG.API_URL;
const OFFICE_ROUTES = DS_CONFIG.officeRoutes;

// সনদ, যাচাই কার্ড ও অন্যান্য পেজে ইউনিয়নের নাম ও লোগো অটো-বসানোর হেল্পার
function applyUnionProfile({ officeCode = "", officeName = "", nameElId, regionElId, logoElId }) {
  const code = String(officeCode || "").trim().toUpperCase();
  const profile = UNION_PROFILES[code] || null;

  const finalName = (officeName && officeName.trim()) || (profile && profile.name) || "স্থানীয় সরকার ডিজিটাল ডেস্ক";
  const finalRegion = (profile && profile.region) || DS_CONFIG.officeRegion || "";
  const finalLogo = (profile && profile.logo) || "logo.png";

  const nameEl = document.getElementById(nameElId);
  if (nameEl) nameEl.textContent = finalName;

  const regionEl = document.getElementById(regionElId);
  if (regionEl && finalRegion) regionEl.textContent = finalRegion;

  const logoEl = document.getElementById(logoElId);
  if (logoEl) {
    logoEl.dataset.fallbackLogo = "logo.png";
    logoEl.onerror = function () {
      if (this.dataset.fallbackLogo && this.src.indexOf(this.dataset.fallbackLogo) === -1) {
        this.src = this.dataset.fallbackLogo;
      } else {
        this.style.display = "none";
      }
    };
    logoEl.src = finalLogo;
  }
}
```[span_0](start_span)[span_0](end_span)

### ব্যবহারের নিয়ম
* প্রতিটি HTML ফাইলের পেজ-স্ক্রিপ্টের আগে `<script src="config.js"></script>` যুক্ত করুন[span_1](start_span)[span_1](end_span)।
* ভবিষ্যতে নতুন ইউনিয়ন যুক্ত করলে শুধু `UNION_PROFILES`-এ নতুন কোড (যেমন `AB: { name, region, logo }`) বসিয়ে দিলেই হবে[span_2](start_span)[span_2](end_span)।
* কোনো সিক্রেট টোকেন বা পাসওয়ার্ড এই ফাইলে রাখবেন না[span_3](start_span)[span_3](end_span)।

এর পরের ভিত্তি ফাইল হিসেবে **`auth.js`** কি এখন দিয়ে দেব?
