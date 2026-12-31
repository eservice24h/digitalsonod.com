/**
 * ডিজিটাল সনদ (digitalsonod.site) — ইউনিক নম্বর জেনারেটর
 * ১. আবেদন নম্বর (Tracking No): সবার জন্য একই স্টাইল (DS-2026-XXXXXX)
 * ২. চূড়ান্ত সনদ নম্বর (Certificate No): প্রতিটি সনদ/প্রত্যয়নের জন্য ভিন্ন ভিন্ন প্রিফিক্স ও স্টাইল
 */

(function () {
    // প্রতিটি সনদের আলাদা প্রিফিক্স/কোড ম্যাপিং
    const SONOD_PREFIX_MAP = {
        "trade-license":      "TL",   // ট্রেড লাইসেন্স (যেমন: TL-GH-2026-482910)
        "citizenship":        "CIT",  // নাগরিকত্ব সনদ (যেমন: CIT-CS-2026-739204)
        "nationality":        "NAT",  // জাতীয়তা সনদ
        "warish":             "WAR",  // ওয়ারিশ সনদ
        "family":             "FAM",  // পারিবারিক সনদ
        "death":              "DTH",  // মৃত্যু সনদ
        "character":          "CHR",  // চারিত্রিক সনদ
        "unmarried":          "UNM",  // অবিবাহিত সনদ
        "remarriage":         "REM",  // পুনঃবিবাহ সনদ
        "landless":           "LND",  // ভূমিহীন সনদ
        "annual-income":      "INC",  // বার্ষিক আয়ের সনদ
        "monthly-income":     "MINC", // মাসিক আয়ের সনদ
        "disability":         "DIS",  // প্রতিবন্ধী সনদ
        "permanent-resident": "PRM",  // স্থায়ী বাসিন্দা সনদ
        "guardian-consent":   "GRD",  // অভিভাবক সম্মতিপত্র
        "nid-correction":     "NIDC", // জাতীয় পরিচয় তথ্য সংশোধন সনদ
        "passport":           "PSP",  // পাসপোর্ট প্রত্যয়ন
        "new-voter":          "NVT",  // নতুন ভোটার প্রত্যয়ন
        "voter-transfer":     "VTR",  // ভোটার এলাকা স্থানান্তর প্রত্যয়ন
        "agriculture":        "AGR",  // কৃষি প্রত্যয়ন
        "same-person":        "SMP",  // একই ব্যক্তির প্রত্যয়ন
        "widow":              "WDW",  // বিধবা প্রত্যয়ন
        "alive":              "ALV",  // জীবিত থাকার প্রত্যয়ন
        "dual-name":          "DLN",  // দ্বৈত নামের প্রত্যয়ন
        "other":              "OTH"   // অন্যান্য সনদ
    };

    // ১. আবেদন করার পর ট্র্যাকিং নম্বর (সবার জন্য একই স্টাইল)
    window.generateTrackingNo = function (year = new Date().getFullYear()) {
        const rand = Math.floor(100000 + Math.random() * 900000);
        return `DS-${year}-${rand}`;
    };

    // ২. চূড়ান্ত সনদের নম্বর (প্রতিটি সনদ/প্রত্যয়নের জন্য ভিন্ন ভিন্ন স্টাইল)
    window.generateCertificateNo = function (sonodType, officeCode = "", year = new Date().getFullYear()) {
        const prefix = SONOD_PREFIX_MAP[sonodType] || "SN";
        const rand = Math.floor(100000 + Math.random() * 900000);

        // অফিস কোড দিলে (যেমন: GH = ঘোড়াশাল) সেটিও যুক্ত হবে: TL-GH-2026-482910
        if (officeCode) {
            return `${prefix}-${officeCode.toUpperCase()}-${year}-${rand}`;
        }
        return `${prefix}-${year}-${rand}`;
    };
})();
