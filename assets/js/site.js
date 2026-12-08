/* Kuramae-Indonesia — skrip inti: bahasa, header/footer, helper, lightbox. */
(function () {
  "use strict";
  var KI = (window.KI = window.KI || {});
  var LANGS = ["id", "en", "ja"];
  var root = document.documentElement;

  KI.lang = LANGS.indexOf(root.getAttribute("data-lang")) >= 0 ? root.getAttribute("data-lang") : "id";

  /* ---------- teks ---------- */
  KI.t = function (key, vars) {
    var d = KI.i18n || {};
    var s = (d[KI.lang] && d[KI.lang][key]) || (d.en && d.en[key]) || (d.id && d.id[key]) || key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, v) { return vars[v] != null ? vars[v] : m; });
    return s;
  };
  /* Pilih teks dari objek {id,en,ja}; string biasa dikembalikan apa adanya. */
  KI.L = function (o) {
    if (o == null) return "";
    if (typeof o !== "object") return String(o);
    return o[KI.lang] || o.en || o.id || o.ja || "";
  };
  KI.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  KI.safeUrl = function (u) {
    if (!u) return "";
    try { var x = new URL(String(u), location.href); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch (e) { return ""; }
  };
  KI.$ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  KI.$$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- tanggal & angka ---------- */
  KI.locale = function () { return { id: "id-ID", en: "en-GB", ja: "ja-JP" }[KI.lang]; };
  KI.parseDate = function (iso) {
    if (!iso) return null;
    var p = String(iso).split("-").map(Number);
    return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
  };
  KI.today = function () { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  KI.fmtDate = function (iso, style) {
    if (!iso) return "";
    var parts = String(iso).split("-");
    var d = KI.parseDate(iso);
    var o = parts.length === 1 ? { year: "numeric" } : parts.length === 2 ? { year: "numeric", month: "long" } :
      style === "short" ? { day: "numeric", month: "short", year: "numeric" } :
      { weekday: style === "weekday" ? "long" : undefined, day: "numeric", month: "long", year: "numeric" };
    return new Intl.DateTimeFormat(KI.locale(), o).format(d);
  };
  KI.fmtRange = function (a, b) {
    if (!b || b === a) return KI.fmtDate(a);
    return KI.fmtDate(a) + " – " + KI.fmtDate(b);
  };
  KI.fmtNum = function (n) { return new Intl.NumberFormat(KI.locale()).format(n); };
  KI.fmtIDR = function (n) { return "Rp" + new Intl.NumberFormat("id-ID").format(Math.round(n)); };
  KI.fmtIDRCompact = function (n) {
    var a = Math.abs(n), s = n < 0 ? "−" : "";
    if (a >= 1e9) return s + "Rp" + (a / 1e9).toFixed(a % 1e9 ? 1 : 0).replace(".", ",") + " M";
    if (a >= 1e6) return s + "Rp" + (a / 1e6).toFixed(a % 1e6 ? 1 : 0).replace(".", ",") + " jt";
    if (a >= 1e3) return s + "Rp" + Math.round(a / 1e3) + " rb";
    return s + "Rp" + a;
  };

  /* ---------- ikon (SVG inline) ---------- */
  var P = {
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" fill="currentColor" stroke="none"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
    profile: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16.2c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14.5 10h4M14.5 13.5h3"/>',
    scholar: '<path d="M12 4 2 9.5 12 15l10-5.5L12 4Z"/><path d="M6 12v4.2c1.6 1.5 3.6 2.3 6 2.3s4.4-.8 6-2.3V12"/>',
    orcid: '<circle cx="12" cy="12" r="9"/><path d="M9 8.2v8M9 6.3v.01M12 8.2h2.2a3.9 3.9 0 0 1 0 7.8H12V8.2Z"/>',
    researchgate: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 17V7h3.2a2.6 2.6 0 0 1 0 5.2H8M11 12.2 14 17"/>',
    sinta: '<path d="M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6"/>',
    other: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.3-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.8c1.6.8 2.6 2.5 3 5.2"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3.5 2"/>',
    wallet: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18v4"/><rect x="3" y="9" width="18" height="11" rx="2"/><circle cx="16" cy="14.5" r="1.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    github: '<path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.2-1.2-3.2-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.4-1.1-4.4-4.8 0-1.1.4-1.9 1-2.6-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.5 1 2.6 0 3.7-2.3 4.6-4.4 4.8.3.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z" fill="currentColor" stroke="none"/>'
  };
  KI.icon = function (name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[name] || P.other) + "</svg>";
  };

  /* ---------- avatar ---------- */
  KI.initials = function (name) {
    var clean = String(name || "?").replace(/\b(Prof|Dr|Ir|drg|Eng|PhD|Ph\.D|M\.Eng|D\.Eng|S\.T|M\.T)\.?/gi, "").trim();
    var w = clean.split(/\s+/).filter(Boolean);
    return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
  };
  KI.avatar = function (person, sizeCls) {
    var inst = person.inst || "tokyotech";
    var photo = KI.safeUrl(person.photo) || (person.photo && /^assets\//.test(person.photo) ? person.photo : "");
    var cls = "avatar avatar--" + KI.esc(inst) + (sizeCls ? " " + sizeCls : "");
    if (photo) return '<span class="' + cls + '"><img src="' + KI.esc(photo) + '" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.textContent=\'' + KI.esc(KI.initials(person.name)) + '\'"></span>';
    return '<span class="' + cls + '" aria-hidden="true">' + KI.esc(KI.initials(person.name)) + "</span>";
  };

  /* Tautan: halaman internal (mis. "pengurus.html#x") atau URL http(s) eksternal. */
  KI.href = function (u) {
    if (!u) return "";
    if (/^[a-z0-9_-]+\.html(#[\w-]*)?$/i.test(String(u))) return String(u);
    return KI.safeUrl(u);
  };
  KI.isExternal = function (u) { return /^https?:/i.test(String(u || "")); };
  /* Setelah konten dirender JS, gulir ke #anchor (browser tidak bisa melakukannya sendiri). */
  KI.scrollToHash = function () {
    if (!location.hash || location.hash.length < 2) return;
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); }, 30);
  };

  /* ---------- konfigurasi ---------- */
  KI.cfg = function (path, fallback) {
    var o = KI.config || {};
    String(path).split(".").forEach(function (k) { o = o == null ? undefined : o[k]; });
    return o == null || o === "" ? fallback : o;
  };

  /* ---------- bahasa ---------- */
  /* Judul tab: "<judul halaman> | Kuramae-Indonesia"; judul yang sudah memuat nama situs dipakai apa adanya. */
  function setTitle() {
    var t = root.getAttribute("data-title-" + KI.lang);
    if (t) document.title = t.indexOf("Kuramae-Indonesia") >= 0 ? t : t + " | Kuramae-Indonesia";
  }

  KI.setLang = function (lang) {
    if (LANGS.indexOf(lang) < 0) return;
    KI.lang = lang;
    root.setAttribute("data-lang", lang);
    root.lang = lang;
    try { localStorage.setItem("ki-lang", lang); } catch (e) {}
    setTitle();
    renderHeader(); renderFooter();
    document.dispatchEvent(new CustomEvent("ki:lang", { detail: lang }));
  };

  /* ---------- header & footer ---------- */
  var NAV = [
    ["tentang.html", "about"], ["sejarah.html", "history"], ["pengurus.html", "board"], ["kegiatan.html", "activities"],
    ["jadwal.html", "schedule"], ["alumni.html", "alumni"]
  ];
  function currentPage() { return document.body.getAttribute("data-page") || ""; }

  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var page = currentPage();
    var links = NAV.map(function (n) {
      var cur = n[1] === page ? ' aria-current="page"' : "";
      return '<li><a href="' + n[0] + '"' + cur + ">" + KI.esc(KI.t("nav." + n[1])) + "</a></li>";
    }).join("");
    var langs = [["id", "ID"], ["en", "EN"], ["ja", "日本語"]].map(function (l) {
      return '<button type="button" data-lang-btn="' + l[0] + '" aria-pressed="' + (KI.lang === l[0]) + '" lang="' + l[0] + '">' + l[1] + "</button>";
    }).join("");
    host.innerHTML =
      '<a class="skip-link" href="#main">' + KI.esc(KI.t("skip")) + "</a>" +
      '<header class="g-header"><div class="container g-header__inner">' +
      '<a class="brand" href="index.html" aria-label="Kuramae-Indonesia — ' + KI.esc(KI.t("nav.home")) + '">' +
      '<img src="assets/img/logo-192.png" width="52" height="52" alt="">' +
      '<span class="brand__text"><span class="brand__name">Kuramae-Indonesia</span><span class="brand__sub">' + KI.esc(KI.t("brand.sub")) + "</span></span></a>" +
      '<nav class="gnav" id="gnav" aria-label="Menu utama"><ul>' + links +
      '<li class="gnav__cta"><a href="daftar.html"' + (page === "join" ? ' aria-current="page"' : "") + ">" + KI.esc(KI.t("nav.join")) + "</a></li></ul></nav>" +
      '<div class="g-header__tools">' +
      '<div class="lang-switch" role="group" aria-label="' + KI.esc(KI.t("lang.label")) + '">' + langs + "</div>" +
      '<a class="btn btn--sm g-header__cta" href="daftar.html">' + KI.esc(KI.t("nav.join")) + "</a>" +
      '<button class="menu-btn" type="button" aria-controls="gnav" aria-expanded="false" aria-label="' + KI.esc(KI.t("menu.open")) + '">' + KI.icon("menu") + "</button>" +
      "</div></div></header>";
    KI.$$("[data-lang-btn]", host).forEach(function (b) {
      b.addEventListener("click", function () { KI.setLang(b.getAttribute("data-lang-btn")); });
    });
    var mb = KI.$(".menu-btn", host), nav = KI.$("#gnav", host);
    mb.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      mb.setAttribute("aria-expanded", String(open));
      mb.setAttribute("aria-label", KI.t(open ? "menu.close" : "menu.open"));
      mb.innerHTML = KI.icon(open ? "close" : "menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var email = KI.cfg("contactEmail", "");
    var year = new Date().getFullYear();
    var site = [["index.html", "home"]].concat(NAV).map(function (n) {
      return '<li><a href="' + n[0] + '">' + KI.esc(KI.t("nav." + n[1])) + "</a></li>";
    }).join("") + '<li><a href="daftar.html">' + KI.esc(KI.t("nav.join")) + "</a></li>";
    var ext = [
      [KI.lang === "ja" ? "https://www.isct.ac.jp/ja" : "https://www.isct.ac.jp/en", "ext.isct"],
      ["https://www.kuramae.ne.jp/", "ext.kuramae"],
      [KI.lang === "ja" ? "https://www.isct.ac.jp/ja/003/alumni" : "https://www.isct.ac.jp/en/003/alumni", "ext.alumni"],
      ["https://www.isct.ac.jp/en/003/alumni/alumni-associations", "ext.associations"]
    ].map(function (e) { return '<li><a class="ext" href="' + e[0] + '" target="_blank" rel="noopener">' + KI.esc(KI.t(e[1])) + "</a></li>"; }).join("");
    var contact = '<p>' + KI.esc(KI.t("footer.contactText")) + "</p><ul>" +
      (email ? '<li><a href="mailto:' + KI.esc(email) + '">' + KI.esc(email) + "</a></li>" : "") +
      '<li><a href="daftar.html">' + KI.esc(KI.t("footer.contactForm")) + "</a></li>" +
      (KI.cfg("appsScriptUrl", "") && KI.cfg("googleClientId", "") ? '<li><a href="admin.html">' + KI.esc(KI.t("footer.admin")) + "</a></li>" : "") +
      (KI.cfg("instagram", "") ? '<li><a class="ext" href="' + KI.esc(KI.safeUrl(KI.cfg("instagram"))) + '" target="_blank" rel="noopener">Instagram</a></li>' : "") +
      (KI.cfg("github.owner", "") ? '<li><a class="ext" href="https://github.com/' + KI.esc(KI.cfg("github.owner")) + "/" + KI.esc(KI.cfg("github.repo", "")) + '" target="_blank" rel="noopener">GitHub</a></li>' : "") +
      "</ul>";
    host.innerHTML =
      '<footer class="g-footer"><div class="container">' +
      '<div class="g-footer__top"><div>' +
      '<div class="g-footer__brand"><img src="assets/img/logo-white.png" alt="" width="64" height="64"><div><strong>Kuramae-Indonesia</strong><span lang="ja">インドネシア蔵前会</span></div></div>' +
      "<p>" + KI.esc(KI.t("footer.about")) + "</p></div>" +
      "<div><h3>" + KI.esc(KI.t("footer.site")) + "</h3><ul>" + site + "</ul></div>" +
      "<div><h3>" + KI.esc(KI.t("footer.links")) + "</h3><ul>" + ext + "</ul></div>" +
      "<div><h3>" + KI.esc(KI.t("footer.contact")) + "</h3>" + contact + "</div></div>" +
      '<div class="g-footer__bottom"><span>© 2024–' + year + " Kuramae-Indonesia. " + KI.esc(KI.t("footer.disclaimer")) + "</span><span>" + KI.esc(KI.t("footer.design")) + "</span></div>" +
      "</div></footer>";
  }

  /* ---------- lightbox galeri ---------- */
  var lb, lbItems = [], lbIndex = 0;
  function ensureLightbox() {
    if (lb) return lb;
    lb = document.createElement("dialog");
    lb.className = "lightbox";
    lb.innerHTML = '<div class="lightbox__inner"><figure style="margin:0;text-align:center"><img alt=""><figcaption class="lightbox__cap"></figcaption></figure>' +
      '<button type="button" class="lightbox__btn lightbox__close"></button><button type="button" class="lightbox__btn lightbox__prev"></button><button type="button" class="lightbox__btn lightbox__next"></button></div>';
    document.body.appendChild(lb);
    KI.$(".lightbox__close", lb).addEventListener("click", function () { lb.close(); });
    KI.$(".lightbox__prev", lb).addEventListener("click", function () { showLb(lbIndex - 1); });
    KI.$(".lightbox__next", lb).addEventListener("click", function () { showLb(lbIndex + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox__inner")) lb.close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") showLb(lbIndex - 1);
      if (e.key === "ArrowRight") showLb(lbIndex + 1);
    });
    return lb;
  }
  function showLb(i) {
    if (!lbItems.length) return;
    lbIndex = (i + lbItems.length) % lbItems.length;
    var it = lbItems[lbIndex];
    var img = KI.$("img", lb);
    img.src = it.src; img.alt = it.alt || "";
    KI.$(".lightbox__cap", lb).textContent = (it.caption ? it.caption + " · " : "") + KI.t("common.photoOf", { n: lbIndex + 1, total: lbItems.length });
    var multi = lbItems.length > 1;
    KI.$(".lightbox__prev", lb).hidden = !multi; KI.$(".lightbox__next", lb).hidden = !multi;
  }
  KI.openLightbox = function (items, index) {
    ensureLightbox();
    KI.$(".lightbox__close", lb).innerHTML = KI.icon("close"); KI.$(".lightbox__close", lb).setAttribute("aria-label", KI.t("common.close"));
    KI.$(".lightbox__prev", lb).innerHTML = KI.icon("left"); KI.$(".lightbox__prev", lb).setAttribute("aria-label", KI.t("common.prev"));
    KI.$(".lightbox__next", lb).innerHTML = KI.icon("right"); KI.$(".lightbox__next", lb).setAttribute("aria-label", KI.t("common.next"));
    lbItems = items; showLb(index || 0);
    if (!lb.open) lb.showModal();
  };
  /* Galeri: <div class="gallery" data-gallery> berisi <button data-full="…"><img …></button> */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-full]");
    if (!btn) return;
    var group = btn.closest("[data-gallery]");
    var btns = group ? KI.$$("[data-full]", group) : [btn];
    var items = btns.map(function (b) {
      var im = KI.$("img", b);
      return { src: b.getAttribute("data-full"), alt: im ? im.alt : "", caption: b.getAttribute("data-caption") || "" };
    });
    KI.openLightbox(items, btns.indexOf(btn));
  });

  /* ---------- acara: status & berkas kalender (.ics) ---------- */
  KI.eventStatus = function (ev) {
    if (ev.tentative) return "tentative";
    var t = KI.today(), s = KI.parseDate(ev.date), e = KI.parseDate(ev.end || ev.date);
    if (!s) return "tentative";
    if (e < t) return "done";
    if (s <= t && e >= t) return "today";
    return "upcoming";
  };
  function icsEsc(s) { return String(s || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1"); }
  function icsDate(iso, plusDay) {
    var d = KI.parseDate(iso); if (plusDay) d.setDate(d.getDate() + 1);
    return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  }
  function icsDateTime(iso, hhmm) {
    /* waktu di Indonesia bagian barat (WIB, UTC+7) → UTC */
    var p = hhmm.split(":").map(Number), d = KI.parseDate(iso);
    var u = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), p[0] - 7, p[1] || 0));
    return u.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }
  KI.icsFor = function (events) {
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Kuramae-Indonesia//Jadwal//ID", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    var stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    events.forEach(function (ev) {
      if (!ev.date || String(ev.date).split("-").length < 3) return;
      lines.push("BEGIN:VEVENT", "UID:" + ev.id + "@kuramae-indonesia", "DTSTAMP:" + stamp);
      var tm = /^(\d{1,2}[:.]\d{2})\s*[–-]\s*(\d{1,2}[:.]\d{2})/.exec(ev.time || "");
      if (tm) {
        lines.push("DTSTART:" + icsDateTime(ev.date, tm[1].replace(".", ":")), "DTEND:" + icsDateTime(ev.end || ev.date, tm[2].replace(".", ":")));
      } else {
        lines.push("DTSTART;VALUE=DATE:" + icsDate(ev.date), "DTEND;VALUE=DATE:" + icsDate(ev.end || ev.date, true));
      }
      lines.push("SUMMARY:" + icsEsc(KI.L(ev.title)));
      if (ev.place) lines.push("LOCATION:" + icsEsc(KI.L(ev.place)));
      if (ev.summary) lines.push("DESCRIPTION:" + icsEsc(KI.L(ev.summary)));
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
  };
  KI.downloadIcs = function (events, filename) {
    var blob = new Blob([KI.icsFor(events)], { type: "text/calendar;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename || "kuramae-indonesia.ics";
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  /* ---------- alumni: gabungkan data statis + data formulir (opsional) ---------- */
  KI.loadAlumni = function () {
    var base = (KI.alumni || []).slice();
    var url = KI.safeUrl(KI.cfg("appsScriptUrl", ""));
    if (!url) return Promise.resolve({ list: base, extra: false });
    return fetch(url, { method: "GET" }).then(function (r) { return r.json(); }).then(function (rows) {
      var byId = {}; base.forEach(function (a) { byId[a.id] = a; });
      (Array.isArray(rows) ? rows : []).forEach(function (r) {
        var a = KI.sanitizeAlumnus(r); if (!a) return;
        if (byId[a.id]) { Object.assign(byId[a.id], a, { seed: false }); } else { base.push(a); byId[a.id] = a; }
      });
      return { list: base, extra: true };
    }).catch(function () { return { list: base, extra: false, failed: true }; });
  };
  var INST = ["tokyotech", "tmdu", "sciencetokyo"], LV = ["S1", "S2", "S3", "RS", "EX", "PD", "VR", "ST"];
  var SEC = ["academia", "government", "industry", "research", "health", "entrepreneur", "other"];
  var LINKS = ["linkedin", "web", "profile", "scholar", "orcid", "researchgate", "sinta", "other"];
  KI.ALUMNI_ENUMS = { INST: INST, LV: LV, SEC: SEC, LINKS: LINKS };
  function str(v, max) { return v == null ? "" : String(v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max || 160); }
  function yr(v) { var n = parseInt(v, 10); return n >= 1881 && n <= 2100 ? n : null; }
  /* Validasi ketat untuk data yang berasal dari luar (formulir). */
  KI.sanitizeAlumnus = function (r) {
    if (!r || typeof r !== "object") return null;
    var name = str(r.name, 120); if (!name) return null;
    var a = {
      id: str(r.id, 80).toLowerCase().replace(/[^a-z0-9-]/g, "") || KI.slug(name),
      name: name, nameLocal: str(r.nameLocal, 80), title: str(r.title, 160),
      inst: INST.indexOf(r.inst) >= 0 ? r.inst : "tokyotech", expat: !!r.expat,
      start: yr(r.start), end: yr(r.end),
      degrees: (Array.isArray(r.degrees) ? r.degrees : []).slice(0, 6).map(function (d) {
        return { level: LV.indexOf(d && d.level) >= 0 ? d.level : "S2", field: str(d && d.field, 120), year: yr(d && d.year) };
      }),
      lab: str(r.lab, 120), city: str(r.city, 60), sector: SEC.indexOf(r.sector) >= 0 ? r.sector : "",
      org: str(r.org, 80), expertise: (Array.isArray(r.expertise) ? r.expertise : String(r.expertise || "").split(","))
        .map(function (x) { return str(x, 40); }).filter(Boolean).slice(0, 8),
      links: {}, photo: KI.safeUrl(r.photo), note: str(r.note, 240), updated: str(r.updated, 10), seed: false
    };
    LINKS.forEach(function (k) { var u = KI.safeUrl(r.links && r.links[k]); if (u) a.links[k] = u; });
    return a;
  };
  KI.slug = function (s) {
    return String(s).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/\b(prof|dr|ir|drg|eng|phd)\b\.?/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "alumni";
  };
  /* Rentang tahun efektif untuk pengurutan & mesin waktu.
     Bila tahun mulai tidak diisi, diperkirakan dari tahun lulus dikurangi lama studi tipikal. */
  var DUR = { S1: 4, S2: 2, S3: 3, RS: 1, EX: 1, PD: 2, VR: 1, ST: 1 };
  KI.alumniSpan = function (a) {
    var ds = (a.degrees || []).filter(function (d) { return d && d.year; });
    var ys = ds.map(function (d) { return d.year; });
    var e = a.end || (ys.length ? Math.max.apply(null, ys) : null);
    var s = a.start || null, est = false;
    if (!s && ds.length) {
      s = Math.min.apply(null, ds.map(function (d) { return d.year - (DUR[d.level] || 2); }));
      /* ada riwayat tanpa tahun → perkirakan juga dari total lama studi sebelum tahun selesai */
      if (e && ds.length < (a.degrees || []).length) {
        var tot = (a.degrees || []).reduce(function (n, d) { return n + (DUR[d && d.level] || 2); }, 0);
        s = Math.min(s, e - tot);
      }
      est = true;
    }
    if (!s && e) { s = e; est = true; }
    if (s && !e) e = s;
    return { start: s, end: e, known: !!(s || e), startKnown: !!a.start, estimated: est };
  };
  KI.periodText = function (a) {
    var sp = KI.alumniSpan(a);
    if (!sp.known) return KI.t("al.yearsUnknown");
    if (sp.startKnown) return sp.start === sp.end ? String(sp.start) : sp.start + " – " + sp.end;
    if (sp.estimated && sp.start !== sp.end) return "~" + sp.start + " – " + sp.end;
    return "– " + sp.end;
  };

  /* Nama lengkap bergelar — hanya untuk tampilan direktori alumni.
     "title" berisi nama lengkap dengan gelar, mis. "Dr.Eng. Siti Rahmawati, S.T., M.T.".
     Data lama yang hanya berisi gelar ("Dr.Eng., M.T.") ditempelkan setelah nama. */
  KI.fullName = function (a) {
    var n = String(a.name || ""), t = String(a.title || "").trim();
    if (!t) return n;
    return t.toLowerCase().indexOf(n.toLowerCase()) >= 0 ? t : n + ", " + t;
  };

  /* Kartu alumni (dipakai halaman Alumni & pratinjau formulir). */
  KI.alumniCard = function (a, opts) {
    opts = opts || {};
    var badges = '<span class="badge badge--' + KI.esc(a.inst) + '">' + KI.esc(KI.t("cl." + a.inst)) + "</span>" +
      (a.expat ? '<span class="badge badge--expat">' + KI.esc(KI.t("cl.expat")) + "</span>" : "") +
      (a.sector ? '<span class="badge badge--neutral">' + KI.esc(KI.t("sec." + a.sector)) + "</span>" : "");
    var degs = (a.degrees || []).filter(function (d) { return d && (d.level || d.field || d.year); }).map(function (d) {
      return [KI.t("lv." + d.level), d.field, d.year].filter(Boolean).map(KI.esc).join(" · ");
    }).join("<br>");
    var links = LINKS.filter(function (k) { return a.links && KI.safeUrl(a.links[k]); }).map(function (k) {
      return '<a class="iconlink" href="' + KI.esc(KI.safeUrl(a.links[k])) + '" target="_blank" rel="noopener" title="' + KI.esc(KI.t("ln." + k)) + '" aria-label="' + KI.esc(KI.t("ln." + k) + " — " + a.name) + '">' + KI.icon(k) + "</a>";
    }).join("");
    var nm = KI.esc(KI.fullName(a));
    var nameHtml = opts.preview ? nm : '<button type="button" data-open="' + KI.esc(a.id) + '">' + nm + "</button>";
    return '<article class="acard"' + (opts.preview ? "" : ' id="card-' + KI.esc(a.id) + '"') + ">" +
      (a.seed ? '<span class="seed-mark" title="' + KI.esc(KI.t("seed.tip")) + '">' + KI.esc(KI.t("seed.mark")) + "</span>" : "") +
      '<div class="acard__top">' + KI.avatar(a, "avatar--md") + "<div>" +
      '<h3 class="acard__name">' + nameHtml + "</h3>" +
      (a.nameLocal ? '<div class="acard__local" lang="ja">' + KI.esc(a.nameLocal) + "</div>" : "") +
      '<div class="acard__period">' + KI.esc(KI.periodText(a)) + "</div></div></div>" +
      '<div class="acard__badges">' + badges + "</div>" +
      (degs ? '<p class="acard__deg">' + degs + "</p>" : "") +
      (a.expertise && a.expertise.length ? '<div class="chips">' + a.expertise.slice(0, 4).map(function (x) { return '<span class="tag">' + KI.esc(x) + "</span>"; }).join("") + "</div>" : "") +
      '<div class="acard__links">' + (links || '<span class="small muted">—</span>') + "</div></article>";
  };

  /* ---------- init ---------- */
  function init() {
    setTitle();
    renderHeader(); renderFooter();
    document.dispatchEvent(new CustomEvent("ki:ready", { detail: KI.lang }));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
