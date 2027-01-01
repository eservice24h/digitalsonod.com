(function () {
    const EMAIL = "sonoddigital@gmail.com";
    const PHONE = "+880 9638-457046";

    function isQrVerificationMode() {
        const path = (window.location.pathname || "").toLowerCase();
        const params = new URLSearchParams(window.location.search || "");
        const hasQrParam = params.get("qr") === "1";
        const hasCertQuery = Boolean(params.get("certificate_no") || params.get("q"));
        const isVerifyRoute = path === "/verify" || path === "/verify.html";
        return hasQrParam || (isVerifyRoute && hasCertQuery);
    }

    function escapeHtml(value) {
        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function formatBanglaDate(dateObj) {
        try {
            return dateObj.toLocaleDateString("bn-BD", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            });
        } catch (_) {
            return "১ জানুয়ারি, ২০২৭";
        }
    }

    function injectStyles(qrOnly = false) {
        if (document.getElementById("ds-layout-styles")) return;
        const style = document.createElement("style");
        style.id = "ds-layout-styles";
        style.textContent = qrOnly
            ? `
                body.ds-qr-hide #site-header,
                body.ds-qr-hide #site-footer,
                body.ds-qr-hide .ds-header,
                body.ds-qr-hide .ds-footer {
                    display: none !important;
                }
            `
            : `
                html, body {
                    width: 100%;
                    max-width: 100%;
                    overflow-x: hidden;
                }

                body.ds-qr-hide #site-header,
                body.ds-qr-hide #site-footer,
                body.ds-qr-hide .ds-header,
                body.ds-qr-hide .ds-footer {
                    display: none !important;
                }

                .ds-header, .ds-header *,
                .ds-footer, .ds-footer * {
                    box-sizing: border-box;
                    font-family: 'Hind Siliguri', sans-serif;
                }

                .ds-header {
                    position: sticky;
                    top: 0;
                    z-index: 999;
                    width: 100%;
                    background: linear-gradient(90deg, #004d38 0%, #006a4e 55%, #0b2e59 100%);
                    color: #ffffff;
                    box-shadow: 0 3px 14px rgba(0, 0, 0, 0.14);
                    border-bottom: 3px solid #10b981;
                }

                .ds-header-container {
                    width: 100%;
                    max-width: min(1320px, 96vw);
                    margin: 0 auto;
                    padding: 10px 16px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 14px;
                }

                .ds-brand {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    text-decoration: none;
                    color: #ffffff;
                    min-width: 0;
                }

                .ds-brand-mark {
                    width: 40px;
                    height: 40px;
                    border-radius: 10px;
                    background: rgba(255, 255, 255, 0.16);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    font-size: 18px;
                    flex-shrink: 0;
                }

                .ds-brand-text strong {
                    display: block;
                    font-size: clamp(17px, 1.5vw, 21px);
                    line-height: 1.15;
                    font-weight: 700;
                }

                .ds-brand-text span {
                    display: block;
                    font-size: 12px;
                    color: #d1fae5;
                    line-height: 1.2;
                }

                .ds-nav {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    flex-wrap: wrap;
                }

                .ds-nav a {
                    color: #f8fafc;
                    text-decoration: none;
                    font-size: 14.5px;
                    font-weight: 600;
                    padding: 7px 12px;
                    border-radius: 7px;
                    transition: background 0.2s ease, color 0.2s ease;
                    white-space: nowrap;
                }

                .ds-nav a:hover,
                .ds-nav a.active {
                    background: rgba(255, 255, 255, 0.16);
                    color: #ffffff;
                }

                .ds-nav a.ds-nav-login {
                    background: #ffffff;
                    color: #006a4e;
                    font-weight: 700;
                }

                .ds-nav a.ds-nav-login:hover {
                    background: #ecfdf5;
                }

                .ds-menu-btn {
                    display: none;
                    width: 42px;
                    height: 40px;
                    border-radius: 8px;
                    border: 1px solid rgba(255, 255, 255, 0.35);
                    background: rgba(255, 255, 255, 0.12);
                    color: #ffffff;
                    font-size: 20px;
                    cursor: pointer;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .ds-mobile-drawer {
                    display: none;
                    background: #062b22;
                    border-top: 1px solid rgba(255, 255, 255, 0.14);
                    padding: 10px 16px 14px;
                }

                .ds-mobile-drawer.open {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .ds-mobile-drawer a {
                    color: #ffffff;
                    text-decoration: none;
                    padding: 9px 12px;
                    border-radius: 7px;
                    font-size: 15px;
                    font-weight: 600;
                    background: rgba(255, 255, 255, 0.06);
                }

                .ds-footer {
                    width: 100%;
                    background: #e9eef2;
                    color: #1f2937;
                    border-top: 4px solid #006a4e;
                    margin-top: auto;
                }

                .ds-footer-container {
                    width: 100%;
                    max-width: min(1320px, 96vw);
                    margin: 0 auto;
                    padding: 26px 16px 16px;
                }

                .ds-footer-grid {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 22px;
                }

                .ds-footer-left {
                    flex: 1 1 320px;
                    min-width: 0;
                }

                .ds-footer-links {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px 18px;
                    margin-bottom: 12px;
                }

                .ds-footer-links a {
                    color: #0b2e59;
                    text-decoration: none;
                    font-size: 14.5px;
                    font-weight: 600;
                }

                .ds-footer-links a:hover {
                    color: #006a4e;
                    text-decoration: underline;
                }

                .ds-footer-meta {
                    font-size: 13.5px;
                    color: #334155;
                    line-height: 1.65;
                }

                .ds-footer-meta a {
                    color: #006a4e;
                    font-weight: 600;
                    text-decoration: none;
                }

                .ds-footer-right {
                    flex: 1 1 360px;
                    max-width: 560px;
                    width: 100%;
                    background: #ffffff;
                    border: 1px solid #cbd5e1;
                    border-radius: 10px;
                    padding: 12px 14px;
                    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
                }

                .ds-partner-title {
                    font-size: 12.5px;
                    font-weight: 700;
                    color: #0b2e59;
                    margin-bottom: 10px;
                }

                .ds-partner-logos {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 10px 12px;
                }

                .ds-partner-logos a {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    padding: 4px 6px;
                    border-radius: 6px;
                    background: #f8fafc;
                    border: 1px solid #e2e8f0;
                    text-decoration: none;
                    color: #0f172a;
                    font-size: 11px;
                    font-weight: 700;
                    min-height: 32px;
                }

                .ds-partner-logos img {
                    height: 22px;
                    width: auto;
                    max-width: 64px;
                    object-fit: contain;
                    display: block;
                }

                .ds-footer-bottom {
                    margin-top: 18px;
                    padding-top: 12px;
                    border-top: 1px solid #cbd5e1;
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    font-size: 13px;
                    color: #475569;
                }

                .ds-back-top {
                    border: 1px solid #94a3b8;
                    background: #ffffff;
                    color: #0f172a;
                    border-radius: 6px;
                    padding: 5px 12px;
                    font-size: 12.5px;
                    font-weight: 700;
                    cursor: pointer;
                }

                @media (max-width: 900px) {
                    .ds-nav { display: none; }
                    .ds-menu-btn { display: inline-flex; }
                    .ds-footer-right { max-width: 100%; }
                }
            `;
        document.head.appendChild(style);
    }

    function renderHeader() {
        const host = document.getElementById("site-header");
        if (!host) return;

        const cfg = window.APP_CONFIG || {};
        const siteName = escapeHtml(cfg.SITE_NAME || "ডিজিটাল সনদ");
        const tagline = escapeHtml(cfg.SITE_TAGLINE || "ম্যানেজমেন্ট সিস্টেম");
        const currentPath = (window.location.pathname || "/").toLowerCase();

        const navItems = [
            { href: "/", label: "হোম" },
            { href: "/services", label: "সেবাসমূহ" },
            { href: "/apply", label: "আবেদন" },
            { href: "/tracking", label: "ট্র্যাকিং" },
            { href: "/verify", label: "যাচাই" },
            { href: "/contact", label: "যোগাযোগ" }
        ];

        const linksHtml = navItems
            .map(item => {
                const isActive = currentPath === item.href || (item.href !== "/" && currentPath.startsWith(item.href));
                return `<a href="${item.href}" class="${isActive ? "active" : ""}">${item.label}</a>`;
            })
            .join("");

        host.innerHTML = `
            <header class="ds-header">
                <div class="ds-header-container">
                    <a href="/" class="ds-brand">
                        <span class="ds-brand-mark">স</span>
                        <span class="ds-brand-text">
                            <strong>${siteName}</strong>
                            <span>${tagline}</span>
                        </span>
                    </a>

                    <nav class="ds-nav" aria-label="প্রধান নেভিগেশন">
                        ${linksHtml}
                        <a href="/login" class="ds-nav-login">অফিস লগইন</a>
                    </nav>

                    <button type="button" class="ds-menu-btn" id="dsMenuBtn" aria-label="মেনু খুলুন" aria-expanded="false">☰</button>
                </div>

                <div class="ds-mobile-drawer" id="dsMobileDrawer">
                    ${linksHtml}
                    <a href="/login">অফিস লগইন</a>
                </div>
            </header>
        `;
    }

    function renderFooter() {
        const host = document.getElementById("site-footer");
        if (!host) return;

        const cfg = window.APP_CONFIG || {};
        const phone = escapeHtml(cfg.PHONE || PHONE);
        const email = escapeHtml((cfg.EMAIL || EMAIL).toLowerCase());
        const bnDate = escapeHtml(formatBanglaDate(new Date()));

        const partners = [
            { href: "https://lgd.gov.bd/", title: "স্থানীয় সরকার বিভাগ", alt: "LGD", src: "/images/lgd.png" },
            { href: "https://www.mygov.bd/", title: "myGov", alt: "myGov", src: "/images/mygov.png" },
            { href: "https://a2i.gov.bd/", title: "a2i", alt: "a2i", src: "/images/a2i.png" },
            { href: "https://ictd.gov.bd/", title: "ICT Division", alt: "ICT Division", src: "/images/ictd.png" },
            { href: "https://bcc.gov.bd/", title: "BCC", alt: "BCC", src: "/images/bcc.png" },
            { href: "https://dbid.gov.bd/", title: "DBID", alt: "DBID", src: "/images/dbid.png" },
            { href: "https://cabinet.gov.bd/", title: "মন্ত্রিপরিষদ বিভাগ", alt: "Cabinet", src: "/images/cabinet.png" },
            { href: "https://www.nagoriksheba.gov.bd/", title: "নাগরিক সেবা", alt: "নাগরিক সেবা", src: "/images/nagoriksheba.png" },
            { href: "https://prottoyon.gov.bd/", title: "প্রত্যয়ন", alt: "Prottoyon", src: "/images/prottoyon.png" }
        ];

        const logosHtml = partners
            .map(p => `
                <a href="${p.href}" target="_blank" rel="noopener" title="${p.title}">
                    <img src="${p.src}" alt="${p.alt}" data-fallback-label="${p.alt}">
                </a>
            `)
            .join("");

        host.innerHTML = `
            <footer class="ds-footer">
                <div class="ds-footer-container">
                    <div class="ds-footer-grid">
                        <div class="ds-footer-left">
                            <div class="ds-footer-links">
                                <a href="/">হোমপেজ</a>
                                <a href="/services">সেবাসমূহ</a>
                                <a href="/faq">FAQ</a>
                                <a href="/privacy-policy">গোপনীয়তার নীতিমালা</a>
                                <a href="/terms">শর্তাবলী</a>
                                <a href="/sitemap">সাইটম্যাপ</a>
                                <a href="/contact">যোগাযোগ</a>
                            </div>
                            <div class="ds-footer-meta">
                                হেল্পলাইন: <a href="tel:${phone.replace(/[^+\d]/g, "")}">${phone}</a><br>
                                ইমেইল: <a href="mailto:${email}">${email}</a><br>
                                সর্বশেষ হালনাগাদ: <span id="dsLastUpdated">${bnDate}</span>
                            </div>
                        </div>

                        <div class="ds-footer-right">
                            <div class="ds-partner-title">সংশ্লিষ্ট সরকারি ও ডিজিটাল সংযোগ</div>
                            <div class="ds-partner-logos">
                                ${logosHtml}
                            </div>
                        </div>
                    </div>

                    <div class="ds-footer-bottom">
                        <span>© ২০২৭ ডিজিটাল সনদ (digitalsonod.site) — সর্বস্বত্ব সংরক্ষিত</span>
                        <button type="button" class="ds-back-top" id="dsBackTop">উপরে যান ↑</button>
                    </div>
                </div>
            </footer>
        `;
    }

    function bindEvents() {
        const menuBtn = document.getElementById("dsMenuBtn");
        const drawer = document.getElementById("dsMobileDrawer");
        if (menuBtn && drawer) {
            menuBtn.addEventListener("click", function () {
                const isOpen = drawer.classList.toggle("open");
                menuBtn.setAttribute("aria-expanded", String(isOpen));
            });
        }

        const backTop = document.getElementById("dsBackTop");
        if (backTop) {
            backTop.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        document.querySelectorAll(".ds-partner-logos img").forEach(img => {
            img.addEventListener("error", function () {
                const label = img.getAttribute("data-fallback-label") || "Gov";
                const parent = img.parentElement;
                if (parent) {
                    parent.textContent = label;
                }
            }, { once: true });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        if (isQrVerificationMode()) {
            document.body.classList.add("ds-qr-hide");
            injectStyles(true);
            return;
        }
        injectStyles(false);
        renderHeader();
        renderFooter();
        bindEvents();
    });
})();
