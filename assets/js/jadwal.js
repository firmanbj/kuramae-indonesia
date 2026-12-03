/* Halaman Jadwal: agenda terdekat, filter, daftar per tahun, kalender bulanan, ekspor .ics */
(function () {
  "use strict";
  var KI = window.KI;
  var TYPES = ["gathering", "lecture", "zona", "meeting", "launch", "assembly", "milestone"];
  var state = { when: "all", type: "", view: "list", month: null };
  var DAY = 86400000;

  function isFull(ev) { return String(ev.date).split("-").length === 3; }
  function events() { return (KI.events || []).slice(); }
  function filtered() {
    return events().filter(function (e) {
      var st = KI.eventStatus(e);
      if (state.when === "upcoming" && st === "done") return false;
      if (state.when === "past" && st !== "done") return false;
      if (state.type && e.type !== state.type) return false;
      return true;
    });
  }
  function daysUntil(ev) { return Math.round((KI.parseDate(ev.date) - KI.today()) / DAY); }

  /* ---------- kontrol ---------- */
  function seg(host, opts, cur, onPick) {
    host.innerHTML = opts.map(function (o) {
      return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + KI.esc(o[1]) + "</button>";
    }).join("");
    KI.$$("button", host).forEach(function (b) { b.addEventListener("click", function () { onPick(b.getAttribute("data-v")); }); });
  }
  function renderControls() {
    KI.$$("[data-t]").forEach(function (el) { el.textContent = KI.t(el.getAttribute("data-t")); });
    seg(KI.$("#f-when"), [["all", KI.t("ev.all")], ["upcoming", KI.t("ev.upcoming")], ["past", KI.t("ev.past")]], state.when, function (v) { state.when = v; renderAll(); });
    seg(KI.$("#f-view"), [["list", KI.t("ev.viewList")], ["cal", KI.t("ev.viewCal")]], state.view, function (v) { state.view = v; renderAll(); });
    var sel = KI.$("#f-type");
    sel.innerHTML = '<option value="">' + KI.esc(KI.t("ev.allTypes")) + "</option>" + TYPES.map(function (t) {
      return '<option value="' + t + '"' + (state.type === t ? " selected" : "") + ">" + KI.esc(KI.t("ev.type." + t)) + "</option>";
    }).join("");
    var ics = KI.$("#ics-all");
    ics.innerHTML = KI.icon("download") + KI.esc(KI.t("ev.icsAll"));
  }

  /* ---------- agenda terdekat ---------- */
  function renderNextUp() {
    var up = events().filter(function (e) { var s = KI.eventStatus(e); return (s === "upcoming" || s === "today") && isFull(e); })
      .sort(function (a, b) { return a.date > b.date ? 1 : -1; });
    var box = KI.$("#next-up");
    if (!up.length) {
      var tent = events().filter(function (e) { return e.tentative; }).length;
      box.innerHTML = '<div class="next-up"><div class="next-up__count"><strong>—</strong><span>' + KI.esc(KI.t("ev.nextUp")) + "</span></div>" +
        '<div><span class="muted small">' + KI.esc(KI.t("ev.nextUp")) + "</span><h3>" + KI.esc(KI.t("ev.noUpcoming")) + "</h3>" +
        (tent ? '<span class="muted small">' + KI.esc(KI.t("ev.tentativeNote")) + "</span>" : "") + "</div>" +
        (tent ? '<button type="button" class="btn btn--white btn--sm" id="show-tent">' + KI.esc(KI.t("ev.status.tentative")) + " (" + tent + ")</button>" : "<span></span>") + "</div>";
      var b = KI.$("#show-tent");
      if (b) b.addEventListener("click", function () { state.when = "upcoming"; state.view = "list"; renderAll(); KI.$("#ev-list").scrollIntoView({ behavior: "smooth" }); });
      return;
    }
    var e = up[0], d = daysUntil(e);
    box.innerHTML = '<div class="next-up"><div class="next-up__count"><strong>' + (d <= 0 ? "0" : d) + "</strong><span>" + KI.esc(d <= 0 ? KI.t("ev.todayLabel") : KI.t("ev.daysLeft")) + "</span></div>" +
      '<div><span class="muted small">' + KI.esc(KI.t("ev.nextUp")) + " · " + KI.esc(KI.t("ev.type." + e.type)) + "</span><h3>" + KI.esc(KI.L(e.title)) + "</h3>" +
      '<span class="muted small">' + KI.esc(KI.fmtDate(e.date, "weekday")) + (e.time ? " · " + KI.esc(e.time) : "") + (e.place ? " · " + KI.esc(KI.L(e.place)) : "") + "</span></div>" +
      '<button type="button" class="btn btn--white btn--sm" data-ics="' + KI.esc(e.id) + '">' + KI.icon("calendar") + KI.esc(KI.t("ev.ics")) + "</button></div>";
  }

  /* ---------- daftar ---------- */
  function dateBox(e) {
    var p = String(e.date).split("-");
    if (p.length === 3) {
      var d = KI.parseDate(e.date);
      var m = new Intl.DateTimeFormat(KI.locale(), { month: "short" }).format(d);
      return '<div class="ev__date"><span class="d">' + d.getDate() + '</span><span class="m">' + KI.esc(m) + "</span></div>";
    }
    if (p.length === 2) {
      var dm = KI.parseDate(e.date);
      return '<div class="ev__date"><span class="d" style="font-size:1.1rem;padding:6px 0 2px">' + KI.esc(new Intl.DateTimeFormat(KI.locale(), { month: "short" }).format(dm)) + '</span><span class="m">' + p[0] + "</span></div>";
    }
    return '<div class="ev__date"><span class="d" style="font-size:1.15rem;padding:6px 0 2px">' + p[0] + '</span><span class="m">TBA</span></div>';
  }
  function row(e) {
    var st = KI.eventStatus(e);
    var badgeCls = st === "done" ? "done" : st === "tentative" ? "tentative" : "upcoming";
    var meta = '<div class="ev__meta">' +
      '<span class="badge badge--' + badgeCls + '">' + KI.esc(KI.t("ev.status." + st)) + "</span>" +
      '<span class="badge badge--neutral">' + KI.esc(KI.t("ev.type." + e.type)) + "</span>" +
      (isFull(e) ? "" : "<span>" + KI.icon("calendar") + KI.esc(KI.t("ev.tba")) + "</span>") +
      (e.time ? "<span>" + KI.icon("clock") + KI.esc(e.time) + "</span>" : "") +
      (e.place ? "<span>" + KI.icon("pin") + KI.esc(KI.L(e.place)) + "</span>" : "") + "</div>";
    var actions = [];
    if (e.docs) actions.push('<a class="btn btn--sm btn--outline" href="kegiatan.html#' + KI.esc(e.id) + '">' + KI.esc(KI.t("ev.docs")) + "</a>");
    if (st !== "done" && isFull(e)) actions.push('<button type="button" class="btn btn--sm" data-ics="' + KI.esc(e.id) + '">' + KI.icon("calendar") + KI.esc(KI.t("ev.ics")) + "</button>");
    (e.links || []).slice(0, 1).forEach(function (l) {
      var h = KI.href(l.url); if (!h || !KI.isExternal(h)) return;
      actions.push('<a class="btn btn--sm btn--ghost ext" href="' + KI.esc(h) + '" target="_blank" rel="noopener">' + KI.esc(KI.t("common.source")) + "</a>");
    });
    return '<article class="ev' + (st === "done" ? " ev--past" : "") + '" id="' + KI.esc(e.id) + '">' + dateBox(e) +
      '<div><h3 class="ev__title">' + KI.esc(KI.L(e.title)) + "</h3>" + meta + '<p class="ev__desc">' + KI.esc(KI.L(e.summary)) + "</p></div>" +
      '<div class="ev__actions">' + actions.join("") + "</div></article>";
  }
  function renderList(list) {
    var box = KI.$("#ev-list");
    if (!list.length) { box.innerHTML = '<p class="empty">' + KI.esc(KI.t("ev.none")) + "</p>"; return; }
    var asc = state.when === "upcoming";
    list.sort(function (a, b) { return (a.date > b.date ? 1 : a.date < b.date ? -1 : 0) * (asc ? 1 : -1); });
    var html = "", year = null;
    list.forEach(function (e) {
      var y = String(e.date).slice(0, 4);
      if (y !== year) { html += '<h2 class="ev-year">' + y + "</h2>"; year = y; }
      html += row(e);
    });
    if (list.some(function (e) { return e.tentative; })) html += '<p class="small muted" style="margin-top:16px">' + KI.esc(KI.t("ev.tentativeNote")) + "</p>";
    box.innerHTML = html;
  }

  /* ---------- kalender ---------- */
  function initialMonth() {
    var dated = events().filter(isFull).sort(function (a, b) { return a.date > b.date ? 1 : -1; });
    var t = KI.today(), key = function (d) { return d.getFullYear() * 12 + d.getMonth(); };
    var up = dated.filter(function (e) { return KI.parseDate(e.date) >= t; })[0];
    if (up) return KI.parseDate(up.date);
    var thisMonth = dated.some(function (e) { return key(KI.parseDate(e.date)) === key(t); });
    if (thisMonth || !dated.length) return t;
    return KI.parseDate(dated[dated.length - 1].date);
  }
  function renderCal(list) {
    var box = KI.$("#ev-cal");
    if (!state.month) { var m0 = initialMonth(); state.month = new Date(m0.getFullYear(), m0.getMonth(), 1); }
    var m = state.month, y = m.getFullYear(), mo = m.getMonth();
    var sundayFirst = KI.lang === "ja";
    var first = new Date(y, mo, 1), offset = (first.getDay() + (sundayFirst ? 0 : 6)) % 7;
    var start = new Date(y, mo, 1 - offset);
    var dowFmt = new Intl.DateTimeFormat(KI.locale(), { weekday: "short" });
    var dows = [];
    for (var i = 0; i < 7; i++) dows.push(dowFmt.format(new Date(2024, 0, (sundayFirst ? 7 : 1) + i)));
    var byDay = {};
    list.filter(isFull).forEach(function (e) {
      var s = KI.parseDate(e.date), en = KI.parseDate(e.end || e.date);
      for (var d = new Date(s); d <= en; d.setDate(d.getDate() + 1)) {
        var k = d.toDateString(); (byDay[k] = byDay[k] || []).push(e);
      }
    });
    var t = KI.today(), cells = "";
    var weeks = Math.ceil((offset + new Date(y, mo + 1, 0).getDate()) / 7);
    for (var c = 0; c < weeks * 7; c++) {
      var d = new Date(start); d.setDate(start.getDate() + c);
      var cls = "cal__cell" + (d.getMonth() !== mo ? " is-out" : "") + (d.getTime() === t.getTime() ? " is-today" : "");
      var evs = (byDay[d.toDateString()] || []).map(function (e) {
        var st = KI.eventStatus(e);
        return '<a class="cal__ev' + (st === "done" ? " is-past" : "") + '" href="#' + KI.esc(e.id) + '" data-goto="' + KI.esc(e.id) + '" title="' + KI.esc(KI.L(e.title)) + '">' + KI.esc(KI.L(e.title)) + "</a>";
      }).join("");
      cells += '<div class="' + cls + '"><span class="cal__num">' + d.getDate() + "</span>" + evs + "</div>";
    }
    var title = new Intl.DateTimeFormat(KI.locale(), { month: "long", year: "numeric" }).format(m);
    var undated = list.filter(function (e) { return !isFull(e); });
    box.innerHTML = '<div class="cal"><div class="cal__head">' +
      '<button type="button" class="icon-btn" id="cal-prev" aria-label="' + KI.esc(KI.t("ev.monthPrev")) + '">' + KI.icon("left") + "</button>" +
      '<div style="display:flex;gap:12px;align-items:center"><h3 aria-live="polite">' + KI.esc(title) + '</h3><button type="button" class="btn btn--sm btn--ghost" id="cal-today">' + KI.esc(KI.t("ev.thisMonth")) + "</button></div>" +
      '<button type="button" class="icon-btn" id="cal-next" aria-label="' + KI.esc(KI.t("ev.monthNext")) + '">' + KI.icon("right") + "</button></div>" +
      '<div class="cal__grid">' + dows.map(function (w) { return '<div class="cal__dow">' + KI.esc(w) + "</div>"; }).join("") + cells + "</div></div>" +
      (undated.length ? '<p class="small muted" style="margin-top:12px">' + KI.esc(KI.t("ev.tba")) + ": " + undated.map(function (e) {
        return '<a href="#' + KI.esc(e.id) + '" data-goto="' + KI.esc(e.id) + '">' + KI.esc(KI.L(e.title)) + "</a>";
      }).join(" · ") + "</p>" : "");
    KI.$("#cal-prev").addEventListener("click", function () { state.month = new Date(y, mo - 1, 1); renderCal(filtered()); });
    KI.$("#cal-next").addEventListener("click", function () { state.month = new Date(y, mo + 1, 1); renderCal(filtered()); });
    KI.$("#cal-today").addEventListener("click", function () { var n = KI.today(); state.month = new Date(n.getFullYear(), n.getMonth(), 1); renderCal(filtered()); });
  }

  /* ---------- semua ---------- */
  function renderAll() {
    renderControls(); renderNextUp();
    var list = filtered();
    KI.$("#ev-count").textContent = KI.t("ev.results", { n: list.length });
    KI.$("#ev-list").hidden = state.view !== "list";
    KI.$("#ev-cal").hidden = state.view !== "cal";
    if (state.view === "list") renderList(list); else renderCal(list);
  }
  function goTo(id) {
    var ev = events().filter(function (e) { return e.id === id; })[0];
    if (!ev) return;
    state.when = "all"; state.type = ""; state.view = "list"; renderAll();
    var el = document.getElementById(id);
    if (el) { el.classList.add("is-target"); el.scrollIntoView({ block: "center" }); setTimeout(function () { el.classList.remove("is-target"); }, 2400); }
  }

  KI.$("#f-type").addEventListener("change", function (e) { state.type = e.target.value; renderAll(); });
  KI.$("#ics-all").addEventListener("click", function () {
    var list = filtered().filter(isFull);
    if (list.length) KI.downloadIcs(list, "kuramae-indonesia.ics");
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-ics]");
    if (b) {
      var ev = events().filter(function (x) { return x.id === b.getAttribute("data-ics"); })[0];
      if (ev) KI.downloadIcs([ev], ev.id + ".ics");
      return;
    }
    var g = e.target.closest && e.target.closest("[data-goto]");
    if (g) { e.preventDefault(); history.replaceState(null, "", "#" + g.getAttribute("data-goto")); goTo(g.getAttribute("data-goto")); }
  });
  document.addEventListener("ki:lang", renderAll);
  renderAll();
  if (location.hash.length > 1) goTo(decodeURIComponent(location.hash.slice(1)));
})();
