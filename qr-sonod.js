/**
 * ডিজিটাল সনদ (digitalsonod.site) — অটোমেটিক ডুয়াল QR কোড জেনারেটর
 * ১. আবেদন কপিতে: ট্র্যাকিং QR কোড (প্রতি ব্যক্তির ইউনিক Tracking No দিয়ে)
 * ২. চূড়ান্ত সনদে: ভেরিফিকেশন QR কোড (প্রতি ব্যক্তির ইউনিক Certificate No দিয়ে)
 */

(function () {
    const BASE_URL = "https://digitalsonod.site";

    // QRCode লাইব্রেরি লোড করা না থাকলে অটোমেটিক CDN থেকে লোড করবে
    function ensureQrLib(callback) {
        if (typeof QRCode !== "undefined") {
            callback();
            return;
        }
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
        script.onload = callback;
        document.head.appendChild(script);
    }

    // কমন রেন্ডার ফাংশন
    function renderQR(elementId, url, size = 120) {
        ensureQrLib(function () {
            const container = document.getElementById(elementId);
            if (!container) return;
            container.innerHTML = "";
            new QRCode(container, {
                text: url,
                width: size,
                height: size,
                colorDark: "#0b2e59",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.H
            });
        });
    }

    // ১. আবেদন কপির জন্য ইউনিক ট্র্যাকিং QR কোড (payment.html / tracking.html-এ ব্যবহৃত হবে)
    window.generateApplicationQR = function (elementId, trackingNo, size = 120) {
        const cleanNo = encodeURIComponent(String(trackingNo).trim());
        const trackingUrl = `${BASE_URL}/tracking?no=${cleanNo}`;
        renderQR(elementId, trackingUrl, size);
    };

    // ২. চূড়ান্ত সনদের জন্য ইউনিক ভেরিফিকেশন QR কোড (trade-license.html, citizenship.html ইত্যাদি সনদে ব্যবহৃত হবে)
    window.generateCertificateQR = function (elementId, certNo, size = 110) {
        const cleanNo = encodeURIComponent(String(certNo).trim());
        // স্ক্যান করলে হেডার-ফুটার হাইড হয়ে সরাসরি ৪-কলামের যাচাই কপি ওপেন হবে
        const verifyUrl = `${BASE_URL}/verify?certificate_no=${cleanNo}&qr=1`;
        renderQR(elementId, verifyUrl, size);
    };
})();
