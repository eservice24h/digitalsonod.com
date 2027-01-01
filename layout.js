document.addEventListener("DOMContentLoaded", function () {
    // ১. সনদ যাচাই পেজে QR বা সরাসরি যাচাই লিংকে গেলে হেডার ও ফুটার লুকানো
    const currentPath = window.location.pathname.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const isVerifyPage = currentPath.includes("/verify") || currentPath.includes("verify.html");
    const isDirectVerify =
        params.get("qr") === "1" ||
        Boolean(params.get("certificate_no")) ||
        Boolean(params.get("q"));

    if (isVerifyPage && isDirectVerify) {
        return;
    }

    // ২. প্রয়োজনীয় CSS স্টাইল স্বয়ংক্রিয়ভাবে যুক্ত করা
    const style = document.createElement("style");
    style.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap');

        :root {
            --gov-green: #006a4e;
            --gov-green-dark: #004d38;
            --gov-navy: #0b2e59;
            --footer-strip: #666666;
            --footer-bg: #ededed;
        }

        .ds-header,
        .ds-header *,
        .ds-footer,
        .ds-footer * {
            box-sizing: border-box;
            font-family: 'Hind Siliguri', sans-serif;
        }

        /* ================= হেডার স্টাইল ================= */
        .ds-header {
            background-color: var(--gov-green);
            color: #ffffff;
            border-bottom: 3px solid var(--gov-navy);
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }

        .ds-header-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 10px 18px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .ds-brand {
            display: flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            color: #fff;
        }

        .ds-brand-icon {
            width: 38px;
            height: 38px;
            background: #ffffff;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }

        .ds-brand-text h1 {
            margin: 0;
            font-size: 20px;
            font-weight: 700;
            line-height: 1.1;
        }

        .ds-brand-text span {
            font-size: 11.5px;
            color: #d4efe5;
            display: block;
            line-height: 1.2;
        }

        .ds-nav-desktop {
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .ds-nav-desktop a {
            color: #ffffff;
            text-decoration: none;
            font-size: 15px;
            font-weight: 500;
            padding: 7px 13px;
            border-radius: 5px;
            transition: background 0.25s;
        }

        .ds-nav-desktop a:hover {
            background-color: var(--gov-green-dark);
        }

        .ds-nav-desktop a.btn-login {
            background-color: #ffffff;
            color: var(--gov-green);
            font-weight: 600;
            margin-left: 6px;
        }

        .ds-nav-desktop a.btn-login:hover {
            background-color: #e6f4ee;
        }

        .ds-hamburger {
            display: none;
            background: none;
            border: none;
            color: #ffffff;
            font-size: 26px;
            cursor: pointer;
            padding: 4px 8px;
            border-radius: 4px;
        }

        .ds-mobile-drawer {
            display: none;
            background-color: var(--gov-green-dark);
            flex-direction: column;
            padding: 10px 18px 16px;
            border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        .ds-mobile-drawer.open {
            display: flex;
        }

        .ds-mobile-drawer a {
            color: #ffffff;
            text-decoration: none;
            padding: 10px 8px;
            font-size: 16px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }

        .ds-mobile-drawer a:last-child {
            border-bottom: none;
        }

        @media (max-width: 820px) {
            .ds-nav-desktop { display: none; }
            .ds-hamburger { display: block; }
        }

        /* ================= ফুটার স্টাইল ================= */
        .ds-footer {
            margin-top: 50px;
            background: #ffffff;
            color: #333;
            font-size: 13.5px;
        }

        .ds-footer-art {
            max-width: 1200px;
            margin: 0 auto;
            height: 60px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            padding: 0 20px;
            overflow: hidden;
        }

        .ds-footer-art svg {
            height: 54px;
            opacity: 0.78;
        }

        .ds-disclaimer-bar {
            background-color: var(--footer-strip);
            color: #f5f5f5;
            padding: 12px 18px;
            position: relative;
        }

        .ds-disclaimer-inner {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            font-size: 13px;
            line-height: 1.5;
            padding-right: 45px;
        }

        .ds-access-btn {
            position: absolute;
            right: 16px;
            top: 50%;
            transform: translateY(-50%);
            width: 34px;
            height: 34px;
            background: #008a3e;
            color: #fff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 17px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
            text-decoration: none;
        }

        .ds-footer-main {
            background-color: var(--footer-bg);
            padding: 24px 18px 20px;
            border-bottom: 1px solid #dcdcdc;
        }

        .ds-footer-grid {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: flex-start;
            gap: 24px;
        }

        .ds-footer-left {
            flex: 1 1 420px;
        }

        .ds-footer-links {
            display: flex;
            flex-wrap: wrap;
            gap: 10px 18px;
            margin-bottom: 14px;
            padding-bottom: 12px;
            border-bottom: 1px solid #d5d5d5;
        }

        .ds-footer-links a {
            color: #222;
            text-decoration: none;
            font-size: 13.5px;
            font-weight: 500;
        }

        .ds-footer-links a:hover {
            color: var(--gov-green);
            text-decoration: underline;
        }

        .ds-contact-info {
            font-size: 13px;
            color: #444;
            line-height: 1.9;
        }

        .ds-contact-info a {
            color: #222;
            text-decoration: none;
        }

        .ds-contact-info a:hover {
            color: var(--gov-green);
        }

        .ds-footer-right {
            flex: 0 1 510px;
            background: #ffffff;
            border: 1px solid #dcdcdc;
            border-radius: 6px;
            padding: 10px 12px 12px;
            box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
            position: relative;
            overflow: hidden;
        }

        .ds-partner-logos {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 4px;
            padding-bottom: 8px;
            margin-bottom: 8px;
            border-bottom: 1px solid #e5e5e5;
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
        }

        .ds-partner-logos a {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2px 5px;
            border-right: 1px solid #e0e0e0;
            flex-shrink: 0;
            transition: transform 0.2s, opacity 0.2s;
        }

        .ds-partner-logos a:last-child {
            border-right: none;
        }

        .ds-partner-logos a:hover {
            transform: scale(1.08);
            opacity: 0.9;
        }

        .ds-partner-logos img {
            height: 22px;
            width: auto;
            max-width: 60px;
            object-fit: contain;
            display: block;
        }

        .ds-mini-banner {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding-bottom: 6px;
        }

        .ds-mini-banner-text {
            border-left: 2px solid var(--gov-green);
            padding-left: 10px;
            line-height: 1.1;
        }

        .ds-mini-banner-text .title-top {
            font-size: 22px;
            font-weight: 700;
            color: var(--gov-green);
        }

        .ds-mini-banner-text .title-sub {
            font-size: 14px;
            font-weight: 700;
            color: var(--gov-navy);
        }

        .ds-wave {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 8px;
            background: linear-gradient(90deg, #006a4e 0%, #27ae60 55%, #7ed957 100%);
        }

        .ds-footer-bottom {
            background: #ffffff;
            padding: 12px 18px;
        }

        .ds-footer-bottom-inner {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 13px;
            color: #333;
        }

        .ds-back-top {
            width: 32px;
            height: 32px;
            border: 1px solid #00a877;
            color: #00a877;
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            cursor: pointer;
            background: #fff;
        }

        .ds-back-top:hover {
            background: #00a877;
            color: #fff;
        }

        @media (max-width: 820px) {
            .ds-footer-right { flex: 1 1 100%; }
            .ds-partner-logos a { border-right: none; padding: 2px 4px; }
        }
    `;
    document.head.appendChild(style);

    // ৩. হেডার HTML ইনজেক্ট করা
    const headerContainer = document.getElementById("site-header");
    if (headerContainer) {
        headerContainer.innerHTML = `
            <header class="ds-header">
                <div class="ds-header-container">
                    <a href="/" class="ds-brand">
                        <div class="ds-brand-icon">
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="3" y="4" width="18" height="13" rx="2" stroke="#0b2e59" stroke-width="2"/>
                                <path d="M2 19h20" stroke="#0b2e59" stroke-width="2" stroke-linecap="round"/>
                                <circle cx="12" cy="10.5" r="3.5" fill="#006a4e"/>
                                <path d="M10.5 10.5l1 1 2-2" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                        <div class="ds-brand-text">
                            <h1>ডিজিটাল সনদ</h1>
                            <span>ম্যানেজমেন্ট সিস্টেম</span>
                        </div>
                    </a>

                    <nav class="ds-nav-desktop">
                        <a href="/">হোম</a>
                        <a href="/verify">সনদ যাচাই</a>
                        <a href="/apply">আবেদন করুন</a>
                        <a href="/tracking">আবেদন ট্র্যাকিং</a>
                        <a href="/services">সেবাসমূহ</a>
                        <a href="/contact">যোগাযোগ</a>
                        <a href="/login" class="btn-login">অফিস লগইন</a>
                    </nav>

                    <button class="ds-hamburger" id="dsMenuBtn" aria-label="মেনু">☰</button>
                </div>

                <div class="ds-mobile-drawer" id="dsMobileDrawer">
                    <a href="/">হোম</a>
                    <a href="/verify">সনদ যাচাই</a>
                    <a href="/apply">আবেদন করুন</a>
                    <a href="/tracking">আবেদন ট্র্যাকিং</a>
                    <a href="/services">সেবাসমূহ</a>
                    <a href="/contact">যোগাযোগ</a>
                    <a href="/login">অফিস লগইন</a>
                </div>
            </header>
        `;

        const menuBtn = document.getElementById("dsMenuBtn");
        const mobileDrawer = document.getElementById("dsMobileDrawer");
        if (menuBtn && mobileDrawer) {
            menuBtn.addEventListener("click", function () {
                mobileDrawer.classList.toggle("open");
                menuBtn.textContent = mobileDrawer.classList.contains("open") ? "✕" : "☰";
            });
        }
    }

    // ৪. ফুটার HTML ইনজেক্ট করা
    const footerContainer = document.getElementById("site-footer");
    if (footerContainer) {
        const partnerLogos = [
            { href: "https://a2i.gov.bd/", title: "a2i", alt: "a2i", domain: "a2i.gov.bd", files: ["/images/a2i.png", "/images/a2i.jpg"] },
            { href: "https://ecs.gov.bd/", title: "বাংলাদেশ নির্বাচন কমিশন", alt: "নির্বাচন কমিশন", domain: "ecs.gov.bd", files: ["/images/ec.png", "/images/ec.jpg"] },
            { href: "https://bangladesh.gov.bd/", title: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার", alt: "বাংলাদেশ সরকার", domain: "bangladesh.gov.bd", files: ["/images/gov.png", "/images/gov.jpg"] },
            { href: "https://ictd.gov.bd/", title: "ICT Division", alt: "ICT Division", domain: "ictd.gov.bd", files: ["/images/ictd.png", "/images/ict.png"] },
            { href: "https://www.mygov.bd/", title: "myGov", alt: "myGov", domain: "mygov.bd", files: ["/images/mygov.png", "/images/mygov.jpg"] },
            { href: "https://bcc.gov.bd/", title: "BCC", alt: "BCC", domain: "bcc.gov.bd", files: ["/images/bcc.png", "/images/bcc.jpg"] },
            { href: "https://lgd.gov.bd/", title: "স্থানীয় সরকার বিভাগ", alt: "LGD", domain: "lgd.gov.bd", files: ["/images/lgd.png", "/images/lgd.webp"] }
        ];

        const logosHtml = partnerLogos.map(item => {
            const fallbackList = JSON.stringify([...item.files, `https://www.google.com/s2/favicons?domain=${item.domain}&sz=64`]).replace(/"/g, "&quot;");
            return `
                <a href="${item.href}" target="_blank" rel="noopener" title="${item.title}">
                    <img src="${item.files[0]}" alt="${item.alt}" data-fallbacks="${fallbackList}" onerror="window.__dsLogoFallback(this)">
                </a>
            `;
        }).join("");

        footerContainer.innerHTML = `
            <footer class="ds-footer">
                <div class="ds-footer-art">
                    <svg viewBox="0 0 180 60" fill="#555" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="30" cy="28" r="14"/><rect x="28" y="40" width="4" height="20"/>
                        <circle cx="52" cy="36" r="10"/><rect x="50" y="44" width="4" height="16"/>
                        <circle cx="72" cy="42" r="7"/><rect x="70" y="47" width="3" height="13"/>
                    </svg>
                    <svg viewBox="0 0 220 60" fill="#555" xmlns="http://www.w3.org/2000/svg">
                        <rect x="20" y="25" width="18" height="35"/>
                        <rect x="42" y="12" width="22" height="48"/>
                        <rect x="68" y="20" width="16" height="40"/>
                        <rect x="88" y="8" width="28" height="52"/>
                        <rect x="120" y="24" width="20" height="36"/>
                        <circle cx="168" cy="35" r="11"/><rect x="166" y="44" width="4" height="16"/>
                    </svg>
                </div>

                <div class="ds-disclaimer-bar">
                    <div class="ds-disclaimer-inner">
                        ওয়েবসাইটটি সম্পূর্ণ বেসরকারি উদ্যোগে পরিচালিত। তবে সেবার মান ও কার্যক্রমে সংশ্লিষ্ট সরকারি নীতিমালা, নির্দেশনা ও বিধিবিধান অনুসরণ করা হয়।
                    </div>
                    <a href="/faq" class="ds-access-btn" title="অ্যাক্সেসিবিলিটি ও সহায়তা">♿</a>
                </div>

                <div class="ds-footer-main">
                    <div class="ds-footer-grid">
                        <div class="ds-footer-left">
                            <div class="ds-footer-links">
                                <a href="/privacy-policy">গোপনীয়তার নীতিমালা</a>
                                <a href="/sitemap">সাইটম্যাপ</a>
                                <a href="/contact">যোগাযোগ</a>
                                <a href="/terms">ব্যবহারের শর্তাবলী</a>
                                <a href="/faq">সচরাচর জিজ্ঞাসা</a>
                                <a href="https://facebook.com" target="_blank" rel="noopener">ফেসবুকে আমরা</a>
                            </div>
                            <div class="ds-contact-info">
                                <div><strong>ঠিকানা:</strong> ডিজিটাল সনদ, ঢাকা, বাংলাদেশ</div>
                                <div><strong>টেলিফোন:</strong> <a href="tel:+8809638457046">+880 9638-457046</a></div>
                                <div><strong>ইমেইল:</strong> <a href="mailto:sonoddigital@gmail.com">sonoddigital@gmail.com</a></div>
                                <div><strong>Digital Business License:</strong> 000000</div>
                            </div>
                        </div>

                        <div class="ds-footer-right">
                            <div class="ds-partner-logos">${logosHtml}</div>

                            <div class="ds-mini-banner">
                                <svg width="42" height="36" viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="10" y="6" width="44" height="32" rx="4" fill="#eef4fa" stroke="#0b2e59" stroke-width="2.5"/>
                                    <path d="M4 42h56" stroke="#0b2e59" stroke-width="3" stroke-linecap="round"/>
                                    <rect x="20" y="2" width="24" height="28" rx="2" fill="#ffffff" stroke="#006a4e" stroke-width="2"/>
                                    <path d="M25 9h14M25 14h14M25 19h8" stroke="#006a4e" stroke-width="2" stroke-linecap="round"/>
                                    <circle cx="42" cy="28" r="8" fill="#1e8449"/>
                                    <path d="M38.5 28l2.5 2.5 4.5-4.5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                                <div class="ds-mini-banner-text">
                                    <div class="title-top">ডিজিটাল সনদ</div>
                                    <div class="title-sub">ম্যানেজমেন্ট সিস্টেম</div>
                                </div>
                            </div>
                            <div class="ds-wave"></div>
                        </div>
                    </div>
                </div>

                <div class="ds-footer-bottom">
                    <div class="ds-footer-bottom-inner">
                        <div>সাইটটি শেষ হাল-নাগাদ করা হয়েছে: <span id="dsLastUpdated">শুক্রবার, ১ জানুয়ারি, ২০২৭</span></div>
                        <button class="ds-back-top" id="dsBackTop" title="ওপরে যান">▲</button>
                    </div>
                </div>
            </footer>
        `;

        const backTopBtn = document.getElementById("dsBackTop");
        if (backTopBtn) {
            backTopBtn.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }
    }
});

window.__dsLogoFallback = function (img) {
    try {
        const list = JSON.parse(img.getAttribute("data-fallbacks") || "[]");
        const step = Number(img.getAttribute("data-step") || "0") + 1;
        if (step < list.length) {
            img.setAttribute("data-step", String(step));
            img.src = list[step];
        } else {
            img.style.display = "none";
        }
    } catch (e) {
        img.style.display = "none";
    }
};
