// qr-sonod.js — সব সনদে অভিন্ন QR URL ও রেন্ডারার
const DS_SERVICE_TITLES = {
  CIT: "নাগরিকত্ব সনদপত্র",
  NAT: "জাতীয়তা সনদপত্র",
  PRM: "স্থায়ী বাসিন্দা সনদপত্র",
  CHR: "চারিত্রিক সনদপত্র",
  WAR: "ওয়ারিশ সনদপত্র",
  SUC: "উত্তরাধিকারী সনদপত্র",
  TRD: "ট্রেড লাইসেন্স",
  INC: "আয়ের সনদপত্র"
};

function buildSonodVerifyUrl({ code, type = "", office = "", name = "", serial = "", view = "card" }) {
  const target = view === "page" ? "verify.html" : "verify-card.html";
  const url = new URL(target, window.location.href);
  if (code) url.searchParams.set("code", String(code).trim().toUpperCase());
  if (type) url.searchParams.set("type", String(type).trim().toUpperCase());
  if (office) url.searchParams.set("office", String(office).trim());
  if (name) url.searchParams.set("name", String(name).trim());
  if (serial) url.searchParams.set("serial", String(serial).trim());
  url.searchParams.set("verified", "1");
  return url.toString();
}

function renderSonodQr(containerId, opts = {}, size = 88) {
  const holder = document.getElementById(containerId);
  if (!holder) return "";
  const verifyUrl = buildSonodVerifyUrl(opts);
  holder.innerHTML = "";

  if (typeof QRCode === "function") {
    new QRCode(holder, {
      text: verifyUrl,
      width: size,
      height: size,
      colorDark: "#0a355c",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    holder.innerHTML = `<a href="${verifyUrl}" style="font-size:10px;color:#0a355c;font-weight:700;word-break:break-all;">QR যাচাই লিংক</a>`;
  }
  return verifyUrl;
}
