/* Halaman Kegiatan: dokumentasi acara (events.js → docs:true) + seri ZOnA */
(function () {
  "use strict";
  var KI = window.KI;
  var pad = function (n) { return String(n).padStart(2, "0"); };

  function photos(ev) {
    if (!ev.gallery) return [];
    var g = ev.gallery, s = g.start || 1, out = [];
    for (var i = 0; i < g.count; i++) out.push({ full: g.dir + "/" + pad(s + i) + ".jpg", thumb: g.dir + "/thumb/" + pad(s + i) + ".jpg" });
    return out;
  }
  function photoBtn(p, cap, extraAttr) {
    return '<button type="button" data-full="' + KI.esc(p.full) + '" data-caption="' + KI.esc(cap) + '"' + (extraAttr || "") + '><img src="' + KI.esc(p.thumb) + '" alt="' + KI.esc(cap) + '" loading="lazy"></button>';
  }
  /* Galeri panjang diringkas: 9 thumbnail, sisanya tetap bisa dibuka lewat lightbox (tombol "+N"). */
  var MAX_THUMBS = 9;
  function thumbs(arr, cap) {
    var hide = arr.length > MAX_THUMBS + 2 ? arr.length - MAX_THUMBS : 0;
    return arr.map(function (p, i) {
      if (!hide || i < MAX_THUMBS - 1) return photoBtn(p, cap);
      if (i === MAX_THUMBS - 1) return photoBtn(p, cap, ' class="gallery__more" data-more="+' + hide + '" aria-label="' + KI.esc(KI.t("kg.morePhotos", { n: hide })) + '"');
      return photoBtn(p, cap, " hidden");
    }).join("");
  }
  function linkItem(l) {
    var href = KI.href(l.url); if (!href) return "";
    var ext = KI.isExternal(href);
    return '<li><a class="link-arrow' + (ext ? " ext" : "") + '" href="' + KI.esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" +
      (ext ? "" : KI.icon("arrow")) + KI.esc(KI.L(l.label)) + "</a></li>";
  }

  function eventDoc(ev) {
    var title = KI.L(ev.title), ps = photos(ev);
    var facts = '<dl class="facts">' +
      "<dt>" + KI.esc(KI.t("common.date")) + "</dt><dd>" + KI.esc(KI.fmtRange(ev.date, ev.end)) + "</dd>" +
      (ev.time ? "<dt>" + KI.esc(KI.t("common.time")) + "</dt><dd>" + KI.esc(ev.time) + "</dd>" : "") +
      (ev.place ? "<dt>" + KI.esc(KI.t("common.place")) + "</dt><dd>" + KI.esc(KI.L(ev.place)) + "</dd>" : "") + "</dl>";
    var stats = ev.stats ? '<div class="event-doc__stats">' + ev.stats.map(function (s) {
      return "<div><strong>" + KI.esc(s.value) + "</strong><span>" + KI.esc(KI.L(s.label)) + "</span></div>";
    }).join("") + "</div>" : "";
    var speakers = ev.speakers && ev.speakers.length ? "<h4>" + KI.esc(KI.t("common.speakers")) + '</h4><ul class="small">' +
      ev.speakers.map(function (s) { return "<li>" + KI.esc(KI.L(s)) + "</li>"; }).join("") + "</ul>" : "";
    var links = ev.links && ev.links.length ? "<h4>" + KI.esc(KI.t("common.links")) + '</h4><ul class="event-doc__links">' + ev.links.map(linkItem).join("") + "</ul>" : "";
    var press = ev.press && ev.press.length ? '<h4 style="margin-top:20px">' + KI.esc(KI.t("common.press")) + '</h4><div class="gallery" data-gallery style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">' +
      ev.press.map(function (p) { return '<button type="button" data-full="' + KI.esc(p.img) + '" data-caption="' + KI.esc(p.label) + '" style="aspect-ratio:3/4"><img src="' + KI.esc(p.img) + '" alt="' + KI.esc(p.label) + '" loading="lazy"></button>'; }).join("") + "</div>" : "";

    var media = "";
    if (ps.length) {
      media = '<div data-gallery><button type="button" class="event-doc__cover" data-full="' + KI.esc(ps[0].full) + '" data-caption="' + KI.esc(title) + '" style="display:block;width:100%;padding:0;border:0;cursor:zoom-in;background:none">' +
        '<img src="' + KI.esc(ps[0].full) + '" alt="' + KI.esc(title) + '" loading="lazy"></button>' +
        (ps.length > 1 ? '<div class="gallery">' + thumbs(ps.slice(1), title) + "</div>" : "") +
        '<p class="small muted" style="margin:8px 0 0">' + KI.esc(KI.t("kg.photos", { n: ps.length })) + "</p></div>";
    }
    if (ev.poster) {
      media += '<div data-gallery style="' + (ps.length ? "margin-top:20px" : "") + '"><button type="button" class="poster-thumb" data-full="' + KI.esc(ev.poster) + '" data-caption="' + KI.esc(title) + '">' +
        '<img src="' + KI.esc(ev.poster) + '" alt="Poster — ' + KI.esc(title) + '" loading="lazy" style="border-radius:8px"></button></div>';
    }
    return '<article class="event-doc" id="' + KI.esc(ev.id) + '"><div>' +
      '<div class="event-doc__date">' + KI.esc(KI.fmtDate(ev.date, "weekday")) + "</div>" +
      '<div class="card__meta" style="margin-top:6px"><span class="badge badge--neutral">' + KI.esc(KI.t("ev.type." + ev.type)) + "</span></div>" +
      "<h3>" + KI.esc(title) + "</h3>" + facts + "<p>" + KI.esc(KI.L(ev.summary)) + "</p>" + stats + speakers + links + press +
      '</div><div>' + media + "</div></article>";
  }

  function zonaCard(ev) {
    var title = KI.L(ev.title), ps = photos(ev);
    if (!ps.length && ev.poster) ps = [{ full: ev.poster, thumb: ev.poster }];
    var st = KI.eventStatus(ev);
    if (st === "tentative") {
      return '<article class="card" id="' + KI.esc(ev.id) + '" style="border-style:dashed;background:transparent"><div class="card__body">' +
        '<div class="card__meta"><span class="badge badge--tentative">' + KI.esc(KI.t("ev.status.tentative")) + "</span><span>" + KI.esc(KI.fmtDate(ev.date)) + "</span></div>" +
        '<h3 class="card__title">' + KI.esc(title) + '</h3><p class="card__text">' + KI.esc(KI.L(ev.summary)) + "</p>" +
        '<a class="link-arrow" href="jadwal.html#' + KI.esc(ev.id) + '" style="margin-top:auto">' + KI.icon("arrow") + KI.esc(KI.t("kg.schedule")) + "</a></div></article>";
    }
    var media = ps.length ? '<div class="card__media" style="aspect-ratio:4/3">' + photoBtn(ps[0], title, ' style="all:unset;display:block;width:100%;height:100%;cursor:zoom-in"') + "</div>" +
      ps.slice(1).map(function (p) { return photoBtn(p, title, " hidden"); }).join("") : "";
    var session = ev.series ? KI.t("kg.zonaSession", { n: ev.series }) + (KI.lang === "ja" ? "" : " " + ev.series) : "";
    return '<article class="card" id="' + KI.esc(ev.id) + '" data-gallery>' + media + '<div class="card__body">' +
      '<div class="card__meta"><span class="badge">' + KI.esc(session) + "</span><span>" + KI.esc(KI.fmtDate(ev.date)) + "</span></div>" +
      '<h3 class="card__title">' + KI.esc(title.replace(/^ZOnA\s*(#\d+|第\d+回)\s*—\s*/, "")) + "</h3>" +
      (ev.speakers ? '<p class="small" style="margin:0;font-weight:700;color:var(--navy-900)">' + KI.esc(ev.speakers.join(", ")) + "</p>" : "") +
      '<p class="card__text">' + KI.esc(KI.L(ev.summary)) + "</p>" +
      (ps.length > 1 ? '<p class="small muted" style="margin:auto 0 0">' + KI.esc(KI.t("kg.photos", { n: ps.length })) + "</p>" : "") +
      "</div></article>";
  }

  function render() {
    var all = KI.events || [];
    var docs = all.filter(function (e) { return e.docs && e.type !== "zona"; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var zona = all.filter(function (e) { return e.type === "zona"; }).sort(function (a, b) { return a.date > b.date ? 1 : -1; });
    KI.$("#docs-list").innerHTML = docs.map(eventDoc).join("");
    KI.$("#zona-list").innerHTML = zona.map(zonaCard).join("");
    KI.$("#docs-nav").innerHTML = docs.map(function (e) {
      return '<li><a href="#' + KI.esc(e.id) + '">' + KI.esc(KI.t("ev.type." + e.type)) + " · " + KI.esc(KI.fmtDate(e.date.slice(0, 7))) + "</a></li>";
    }).join("") + '<li><a href="#zona">ZOnA</a></li>';
  }
  document.addEventListener("ki:lang", render);
  render();
  KI.scrollToHash();
})();
