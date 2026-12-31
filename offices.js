/**
 * offices.js — সকল পৌরসভা ও ইউনিয়ন পরিষদের তথ্য ও সুপার অ্যাডমিন কন্ট্রোল
 * digitalsonod.site
 */

window.DEFAULT_OFFICES = {
    // ১. ঘোড়াশাল পৌরসভা কার্যালয় (সম্পূর্ণ আপডেটকৃত)
    ghorashal: {
        id: "ghorashal",
        type: "pourashava", // পৌরসভা
        active: true,
        nameBn: "ঘোড়াশাল পৌরসভা কার্যালয়",
        shortNameBn: "ঘোড়াশাল পৌরসভা",
        nameEn: "Ghorashal Pourashava Office",
        addressBn: "পলাশ, নরসিংদী",
        addressEn: "Palash, Narsingdi",
        establishedBn: "স্থাপিতঃ ১৯৯৮ ইং",
        establishedEn: "Est: 1998",
        website: "www.ghorashalpourashava.gov.bd",
        email: "",
        phone: "",
        phoneEn: "",
        logo: "/images/ghorashal-logo.png",      // images/ ফোল্ডারে লোগো রাখবেন
        seal: "/images/ghorashal-seal.png",      // সিল (সুপার অ্যাডমিন থেকে বদলানো যাবে)
        signature: "/images/ghorashal-sign.png", // স্বাক্ষর (সুপার অ্যাডমিন থেকে বদলানো যাবে)
        signatoryTitleBn: "প্রশাসক / মেয়র",
        signatoryTitleEn: "Administrator / Mayor",
        themeColor: "#006a4e",                   // গাঢ় সবুজ
        accentColor: "#0b2e59"                   // গাঢ় নীল
    },

    // ২. চরসিন্দুর ইউনিয়ন পরিষদ (সম্পূর্ণ আপডেটকৃত)
    charsindur: {
        id: "charsindur",
        type: "union", // ইউনিয়ন পরিষদ
        active: true,
        nameBn: "চরসিন্দুর ইউনিয়ন পরিষদ",
        shortNameBn: "চরসিন্দুর ইউনিয়ন পরিষদ",
        nameEn: "Charsindur Union Parishad",
        addressBn: "পলাশ, নরসিংদী",
        addressEn: "Palash, Narsingdi",
        establishedBn: "",
        establishedEn: "",
        website: "",
        email: "charsindurup@gmail.com",
        phone: "০১৭৬২৬৮৭১৬২",
        phoneEn: "01762687162",
        logo: "/images/charsindur-logo.png",      // images/ ফোল্ডারে লোগো রাখবেন
        seal: "/images/charsindur-seal.png",
        signature: "/images/charsindur-sign.png",
        signatoryTitleBn: "চেয়ারম্যান",
        signatoryTitleEn: "Chairman",
        themeColor: "#0b2e59",                    // গাঢ় নীল
        accentColor: "#006a4e"                    // গাঢ় সবুজ
    },

    // ৩. ৩য় ইউনিয়ন পরিষদ (সুপার অ্যাডমিন প্যানেল থেকে পূরণ করা হবে)
    union3: {
        id: "union3",
        type: "union",
        active: false, // তথ্য দেওয়ার পর সুপার অ্যাডমিন true করবে
        nameBn: "",
        shortNameBn: "",
        nameEn: "",
        addressBn: "",
        addressEn: "",
        establishedBn: "",
        establishedEn: "",
        website: "",
        email: "",
        phone: "",
        phoneEn: "",
        logo: "/images/union3-logo.png",
        seal: "/images/union3-seal.png",
        signature: "/images/union3-sign.png",
        signatoryTitleBn: "চেয়ারম্যান",
        signatoryTitleEn: "Chairman",
        themeColor: "#145a32",
        accentColor: "#0b2e59"
    },

    // ৪. ৪র্থ ইউনিয়ন পরিষদ (সুপার অ্যাডমিন প্যানেল থেকে পূরণ করা হবে)
    union4: {
        id: "union4",
        type: "union",
        active: false,
        nameBn: "",
        shortNameBn: "",
        nameEn: "",
        addressBn: "",
        addressEn: "",
        establishedBn: "",
        establishedEn: "",
        website: "",
        email: "",
        phone: "",
        phoneEn: "",
        logo: "/images/union4-logo.png",
        seal: "/images/union4-seal.png",
        signature: "/images/union4-sign.png",
        signatoryTitleBn: "চেয়ারম্যান",
        signatoryTitleEn: "Chairman",
        themeColor: "#1b4f72",
        accentColor: "#006a4e"
    },

    // ৫. ৫ম ইউনিয়ন পরিষদ (সুপার অ্যাডমিন প্যানেল থেকে পূরণ করা হবে)
    union5: {
        id: "union5",
        type: "union",
        active: false,
        nameBn: "",
        shortNameBn: "",
        nameEn: "",
        addressBn: "",
        addressEn: "",
        establishedBn: "",
        establishedEn: "",
        website: "",
        email: "",
        phone: "",
        phoneEn: "",
        logo: "/images/union5-logo.png",
        seal: "/images/union5-seal.png",
        signature: "/images/union5-sign.png",
        signatoryTitleBn: "চেয়ারম্যান",
        signatoryTitleEn: "Chairman",
        themeColor: "#1e6e42",
        accentColor: "#0b2e59"
    }
};

// সুপার অ্যাডমিন প্যানেল থেকে আপডেট করা ডাটা লোড করে (থাকলে সেটিকে প্রাধান্য দেবে)
window.loadDynamicOffices = function () {
    try {
        const saved = localStorage.getItem("ds_super_admin_offices");
        if (saved) {
            const parsed = JSON.parse(saved);
            return Object.assign({}, window.DEFAULT_OFFICES, parsed);
        }
    } catch (e) {
        console.warn("Saved offices could not be loaded:", e);
    }
    return window.DEFAULT_OFFICES;
};

// বর্তমান সক্রিয় অফিস তালিকা
window.OFFICES = window.loadDynamicOffices();

// স্লাগ (যেমন: 'ghorashal', 'charsindur') দিয়ে নির্দিষ্ট অফিসের তথ্য বের করার ফাংশন
window.getOfficeById = function (officeId) {
    if (!officeId) return window.OFFICES.ghorashal;
    const key = String(officeId).toLowerCase().trim();
    return window.OFFICES[key] || window.OFFICES.ghorashal;
};

// শুধুমাত্র চালু (active: true) অফিসগুলোর তালিকা (হোমপেজ ড্রপডাউনের জন্য)
window.getActiveOffices = function () {
    return Object.values(window.OFFICES).filter(o => o.active && o.nameBn);
};

// সুপার অ্যাডমিন প্যানেল থেকে নতুন অফিস যোগ বা আপডেট করার ফাংশন
window.saveOfficeByAdmin = function (officeData) {
    if (!officeData || !officeData.id) return false;
    const id = String(officeData.id).toLowerCase().trim();
    window.OFFICES[id] = Object.assign({}, window.OFFICES[id] || {}, officeData, { id });
    localStorage.setItem("ds_super_admin_offices", JSON.stringify(window.OFFICES));
    return true;
};
