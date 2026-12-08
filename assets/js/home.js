/* Beranda: carousel, kegiatan terbaru, agenda, statistik alumni */
(function () {
  "use strict";
  var KI = window.KI;

  /* ---------- carousel ---------- */
  var credits = [
    { id: "General Lecture, Alumni Gathering & General Assembly 2026, ITB, 28 November 2026", en: "General Lecture, Alumni Gathering & General Assembly 2026, ITB, 28 November 2026", ja: "2026年 特別講演・同窓会・総会（バンドン工科大学、2026年11月28日）" },
    { id: "Peluncuran Kuramae-Indonesia, FT UGM, 14 Agustus 2024", en: "Launch of Kuramae-Indonesia, FT UGM, 14 August 2024", ja: "インドネシア蔵前会 設立式（UGM工学部、2024年8月14日）" },
    { id: "Alumni gathering Science Tokyo, Sampoerna University, 12 Juli 2025", en: "Science Tokyo alumni gathering, Sampoerna University, 12 July 2025", ja: "東京科学大学 同窓会（サンポルナ大学、2025年7月12日）" },
    { id: "Kuliah umum Kazuya Masu, Sampoerna University, 12 Agustus 2024", en: "Public lecture by Kazuya Masu, Sampoerna University, 12 August 2024", ja: "益一哉学長 特別講演（サンポルナ大学、2024年8月12日）" }
  ];
  var slides = KI.$$(".hero__slide"), dotsBox = KI.$(".hero__dots"), idx = 0, timer;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function go(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle("is-active", k === idx); });
    KI.$$("button", dotsBox).forEach(function (b, k) { b.setAttribute("aria-current", String(k === idx)); });
    KI.$("#hero-credit").textContent = KI.L(credits[idx]);
  }
  function renderDots() {
    dotsBox.innerHTML = slides.map(function (_, k) {
      return '<button type="button" aria-label="Slide ' + (k + 1) + '" aria-current="' + (k === idx) + '"></button>';
    }).join("");
    KI.$$("button", dotsBox).forEach(function (b, k) { b.addEventListener("click", function () { go(k); restart(); }); });
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(idx + 1); }, 7000); }

  /* ---------- kartu kegiatan ---------- */
  function cover(ev) {
    if (ev.gallery) { var s = ev.gallery.start || 1; return ev.gallery.dir + "/thumb/" + String(s).padStart(2, "0") + ".jpg"; }
    return ev.poster || "assets/img/og-image.jpg";
  }
  function eventCard(ev) {
    return '<a class="card" href="kegiatan.html#' + KI.esc(ev.id) + '">' +
      '<div class="card__media"><img src="' + KI.esc(cover(ev)) + '" alt="" loading="lazy"></div>' +
      '<div class="card__body"><div class="card__meta"><span>' + KI.esc(KI.fmtDate(ev.date)) + '</span><span class="badge badge--neutral">' + KI.esc(KI.t("ev.type." + ev.type)) + "</span></div>" +
      '<h3 class="card__title">' + KI.esc(KI.L(ev.title)) + "</h3>" +
      '<p class="card__text">' + KI.esc(truncate(KI.L(ev.summary), 150)) + "</p></div></a>";
  }
  function truncate(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s; }

  function renderLatest() {
    var docs = (KI.events || []).filter(function (e) { return e.docs && KI.eventStatus(e) === "done"; })
      .sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 3);
    KI.$("#home-latest").innerHTML = docs.map(eventCard).join("");
  }

  function renderUpcoming() {
    var up = (KI.events || []).filter(function (e) { var s = KI.eventStatus(e); return s === "upcoming" || s === "today" || s === "tentative"; })
      .sort(function (a, b) { return a.date > b.date ? 1 : -1; }).slice(0, 4);
    var box = KI.$("#home-upcoming");
    if (!up.length) { box.innerHTML = '<p class="empty">' + KI.esc(KI.t("ev.noUpcoming")) + "</p>"; return; }
    var hasTentative = up.some(function (e) { return e.tentative; });
    box.innerHTML = '<div class="grid-2" style="gap:16px">' + up.map(function (e) {
      var st = KI.eventStatus(e);
      var full = String(e.date).split("-").length === 3;
      return '<a class="card" href="jadwal.html#' + KI.esc(e.id) + '"><div class="card__body">' +
        '<div class="card__meta"><span class="badge badge--' + (st === "tentative" ? "tentative" : "upcoming") + '">' + KI.esc(KI.t("ev.status." + st)) + "</span>" +
        "<span>" + KI.esc(full ? KI.fmtDate(e.date) : KI.fmtDate(e.date) + " · " + KI.t("ev.tba")) + "</span></div>" +
        '<h3 class="card__title">' + KI.esc(KI.L(e.title)) + "</h3>" +
        '<p class="card__text">' + KI.esc(truncate(KI.L(e.summary), 140)) + "</p></div></a>";
    }).join("") + "</div>" + (hasTentative ? '<p class="small muted" style="margin-top:12px">' + KI.esc(KI.t("ev.tentativeNote")) + "</p>" : "");
  }

  function renderStats(list) {
    var c = { tokyotech: 0, tmdu: 0, sciencetokyo: 0, expat: 0 };
    list.forEach(function (a) { if (a.expat) c.expat++; if (c[a.inst] != null) c[a.inst]++; });
    var tiles = [[list.length, "al.stat.total"], [c.tokyotech, "al.stat.tokyotech"], [c.tmdu, "al.stat.tmdu"], [c.sciencetokyo, "al.stat.sciencetokyo"], [c.expat, "al.stat.expat"]];
    KI.$("#home-alumni-stats").innerHTML = tiles.map(function (t) {
      return '<div class="stat"><div class="stat__value">' + KI.fmtNum(t[0]) + '</div><div class="stat__label">' + KI.esc(KI.t(t[1])) + "</div></div>";
    }).join("");
  }

  var alumniList = KI.alumni || [];
  function renderAll() { renderDots(); go(idx); renderLatest(); renderUpcoming(); renderStats(alumniList); }
  document.addEventListener("ki:lang", renderAll);
  renderAll(); restart();
  KI.loadAlumni().then(function (r) { alumniList = r.list; renderStats(alumniList); });
})();
