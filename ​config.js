/**
 * ডিজিটাল সনদ (digitalsonod.site) — কেন্দ্রীয় কনফিগারেশন ফাইল
 * ভবিষ্যতে শুধু এখানে ১টি লিংক বসালেই পুরো ওয়েবসাইটের সব পেজ Google Sheet-এর সাথে কানেক্ট হয়ে যাবে।
 */
window.APP_CONFIG = {
    // ১. আপনার Google Apps Script Web App URL (এখন ফাঁকা থাকবে; সব ফাইল রেডি হলে শুধু এখানে বসাবেন)
    GOOGLE_SHEET_API_URL: "",

    // ২. লিংক ফাঁকা থাকলে আপাতত ব্রাউজারের localStorage দিয়ে সব টেস্ট করতে পারবেন
    USE_LOCAL_STORAGE_FALLBACK: true,

    // ৩. সাইটের মূল ঠিকানা ও সাধারণ তথ্য
    SITE_NAME: "ডিজিটাল সনদ",
    BASE_URL: "https://digitalsonod.site",
    PHONE: "+880 9638-457046",
    EMAIL: "sonoddigital@gmail.com"
};
