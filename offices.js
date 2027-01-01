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

function notifyOfficesUpdated_() {
    try {
        window.dispatchEvent(new CustomEvent("ds:offices-updated", { detail: window.OFFICES }));
    } catch (e) {}
}

// সুপার অ্যাডমিন প্যানেল থেকে আপডেট করা ডাটা লোড করে (থাকলে সেটিকে প্রাধান্য দেবে)
window.loadDynamicOffices = function () {
    const merged = Object.assign({}, window.DEFAULT_OFFICES);
    try {
        const saved = localStorage.getItem("ds_super_admin_offices");
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed && typeof parsed === "object") {
                Object.keys(parsed).forEach(rawKey => {
                    const key = String(rawKey || "").toLowerCase().trim();
                    if (!key) return;
                    const base = merged[key] || { id: key, type: "union", active: false };
                    merged[key] = Object.assign({}, base, parsed[rawKey], { id: key });
                });
            }
        }
    } catch (e) {
        console.warn("Saved offices could not be loaded:", e);
    }
    return merged;
};

// বর্তমান সক্রিয় অফিস তালিকা
window.OFFICES = window.loadDynamicOffices();

// স্লাগ (যেমন: 'ghorashal', 'charsindur') দিয়ে নির্দিষ্ট অফিসের তথ্য বের করার ফাংশন
window.getOfficeById = function (officeId) {
    window.OFFICES = window.loadDynamicOffices();
    if (!officeId) return window.OFFICES.ghorashal;
    const key = String(officeId).toLowerCase().trim();
    return window.OFFICES[key] || window.OFFICES.ghorashal;
};

// শুধুমাত্র চালু (active: true) অফিসগুলোর তালিকা (হোমপেজ ড্রপডাউনের জন্য)
window.getActiveOffices = function () {
    window.OFFICES = window.loadDynamicOffices();
    return Object.values(window.OFFICES).filter(o => o.active && o.nameBn);
};

// সুপার অ্যাডমিন প্যানেল থেকে নতুন অফিস যোগ বা আপডেট করার ফাংশন
window.saveOfficeByAdmin = function (officeData) {
    if (!officeData || !officeData.id) return false;
    const id = String(officeData.id).toLowerCase().trim();
    const current = window.loadDynamicOffices();
    current[id] = Object.assign({}, current[id] || {}, officeData, { id });
    window.OFFICES = current;
    try {
        localStorage.setItem("ds_super_admin_offices", JSON.stringify(current));
    } catch (e) {
        console.warn("Saved offices error:", e);
        return false;
    }
    notifyOfficesUpdated_();
    return true;
};

// Google Apps Script থেকে অফিস তালিকা সিঙ্ক (ঐচ্ছিক)
window.syncOfficesFromApi = async function () {
    const apiUrl = (window.APP_CONFIG && typeof window.APP_CONFIG.getApiUrl === "function")
        ? window.APP_CONFIG.getApiUrl()
        : String((window.APP_CONFIG && window.APP_CONFIG.GOOGLE_SHEET_API_URL) || "").trim();

    if (!apiUrl) return window.OFFICES;

    try {
        const sep = apiUrl.includes("?") ? "&" : "?";
        const res = await fetch(`${apiUrl}${sep}action=get_offices`);
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.offices)) {
            const current = window.loadDynamicOffices();
            data.offices.forEach(row => {
                const id = String(row.Office_ID || "").toLowerCase().trim();
                if (!id) return;
                const isActive = row.Active === false || String(row.Active).toLowerCase() === "false" ? false : true;
                current[id] = Object.assign({}, current[id] || {}, {
                    id: id,
                    nameBn: row.Office_Name_BN || (current[id] && current[id].nameBn) || "",
                    shortNameBn: row.Office_Name_BN || (current[id] && current[id].shortNameBn) || "",
                    nameEn: row.Office_Name_EN || (current[id] && current[id].nameEn) || "",
                    type: row.Office_Type || (current[id] && current[id].type) || "union",
                    email: row.Sender_Gmail || (current[id] && current[id].email) || "",
                    phone: row.Contact_Phone || (current[id] && current[id].phone) || "",
                    logo: row.Logo_URL || (current[id] && current[id].logo) || `/images/${id}-logo.png`,
                    seal: row.Seal_URL || (current[id] && current[id].seal) || `/images/${id}-seal.png`,
                    signature: row.Signature_URL || (current[id] && current[id].signature) || `/images/${id}-sign.png`,
                    themeColor: row.Theme_Color || (current[id] && current[id].themeColor) || "#006a4e",
                    active: isActive
                });
            });
            window.OFFICES = current;
            localStorage.setItem("ds_super_admin_offices", JSON.stringify(current));
            notifyOfficesUpdated_();
        }
    } catch (err) {
        console.warn("Office sync skipped:", err);
    }

    return window.OFFICES;
};
