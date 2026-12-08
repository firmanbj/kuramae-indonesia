/* Halaman Database Alumni: statistik, mesin waktu, filter, tiga tampilan, modal profil */
(function () {
  "use strict";
  var KI = window.KI;
  var E = KI.ALUMNI_ENUMS;
  var list = (KI.alumni || []).slice();
  var state = { q: "", cluster: "all", level: "", sector: "", sort: "old", view: "cards", year: null };
  var COLORS = { tokyotech: "#7f96c2", tmdu: "#3fb7c9", sciencetokyo: "#8aa6ff", expat: "#ff9b5e" };

  function byId(id) { return list.filter(function (a) { return a.id === id; })[0]; }
  function inCluster(a, c) { return c === "all" || (c === "expat" ? a.expat : a.inst === c); }
  function haystack(a) {
    return [a.name, a.nameLocal, a.title, a.lab, a.city, a.org, (a.expertise || []).join(" "),
      (a.degrees || []).map(function (d) { return d.field + " " + d.level + " " + (d.year || ""); }).join(" "), KI.L(a.note)]
      .join(" ").toLowerCase();
  }
  function filtered() {
    var q = state.q.trim().toLowerCase();
    var out = list.filter(function (a) {
      if (!inCluster(a, state.cluster)) return false;
      if (state.level && !(a.degrees || []).some(function (d) { return d.level === state.level; })) return false;
      if (state.sector && a.sector !== state.sector) return false;
      if (q && q.split(/\s+/).some(function (w) { return haystack(a).indexOf(w) < 0; })) return false;
      return true;
    });
    var BIG = 9999;
    out.sort(function (a, b) {
      if (state.sort === "name") return a.name.localeCompare(b.name);
      var sa = KI.alumniSpan(a), sb = KI.alumniSpan(b);
      if (state.sort === "old") return (sa.start || BIG) - (sb.start || BIG) || a.name.localeCompare(b.name);
      return (sb.end || -BIG) - (sa.end || -BIG) || a.name.localeCompare(b.name);
    });
    return out;
  }

  /* ---------- statistik ---------- */
  function renderStats() {
    var c = { tokyotech: 0, tmdu: 0, sciencetokyo: 0, expat: 0 }, ys = [];
    list.forEach(function (a) {
      if (a.expat) c.expat++; if (c[a.inst] != null) c[a.inst]++;
      var sp = KI.alumniSpan(a); if (sp.start) ys.push(sp.start); if (sp.end) ys.push(sp.end);
    });
    var span = ys.length ? Math.min.apply(null, ys) + "–" + Math.max.apply(null, ys) : "—";
    var tiles = [[KI.fmtNum(list.length), "al.stat.total"], [KI.fmtNum(c.tokyotech), "al.stat.tokyotech"], [KI.fmtNum(c.tmdu), "al.stat.tmdu"], [KI.fmtNum(c.sciencetokyo), "al.stat.sciencetokyo"], [KI.fmtNum(c.expat), "al.stat.expat"], [span, "al.stat.span"]];
    KI.$("#al-stats").innerHTML = tiles.map(function (t) {
      return '<div class="stat"><div class="stat__value">' + KI.esc(t[0]) + '</div><div class="stat__label">' + KI.esc(KI.t(t[1])) + "</div></div>";
    }).join("");
  }

  /* ---------- mesin waktu ---------- */
  function tmBounds() {
    var lo = 9999, hi = 0;
    list.forEach(function (a) { var sp = KI.alumniSpan(a); if (sp.start) lo = Math.min(lo, sp.start); if (sp.end) hi = Math.max(hi, sp.end); });
    if (lo > hi) { lo = 1990; hi = new Date().getFullYear(); }
    return { lo: lo - 1, hi: Math.max(hi + 1, Math.min(new Date().getFullYear(), hi + 3)) };
  }
  function busiestYear(b) {
    var best = b.lo, n = -1;
    for (var y = b.lo; y <= b.hi; y++) {
      var k = list.filter(function (a) { var sp = KI.alumniSpan(a); return sp.known && sp.start <= y && sp.end >= y; }).length;
      if (k > n) { n = k; best = y; }
    }
    return best;
  }
  function tmItem(a) {
    var sw = a.expat ? COLORS.expat : COLORS[a.inst];
    return '<li><button type="button" data-open="' + KI.esc(a.id) + '"><span class="tm-swatch" style="background:' + sw + '"></span>' +
      '<span class="tm-name">' + KI.esc(a.name) + "</span><small>" + KI.esc(KI.periodText(a)) + "</small></button></li>";
  }
  var tmB = null;
  /* Hanya alumni yang berada di kampus pada tahun terpilih. */
  function tmGroup(y) {
    var now = list.filter(function (a) { var sp = KI.alumniSpan(a); return sp.known && sp.start <= y && sp.end >= y; });
    now.sort(function (a, b) { return KI.alumniSpan(a).start - KI.alumniSpan(b).start || a.name.localeCompare(b.name); });
    return '<div class="tm-panel"><h3>' + KI.esc(KI.t("al.tm.now", { y: y })) + "<span>" + KI.esc(KI.t(now.length === 1 ? "al.tm.count1" : "al.tm.count", { n: now.length })) + "</span></h3>" +
      (now.length ? '<ul class="tm-list">' + now.map(tmItem).join("") + "</ul>"
        : '<p class="small" style="margin:0;color:var(--navy-200)">' + KI.esc(KI.t("al.tm.empty")) + "</p>") + "</div>";
  }
  function setYear(y) {
    state.year = Math.max(tmB.lo, Math.min(tmB.hi, y));
    KI.$("#tm-year").textContent = state.year;
    KI.$("#tm-range").value = state.year;
    KI.$("#tm-cols").innerHTML = tmGroup(state.year);
  }
  function renderTM() {
    tmB = tmBounds();
    if (state.year == null) state.year = busiestYear(tmB);
    var legend = ["tokyotech", "tmdu", "expat"].map(function (k) {
      return '<span style="display:inline-flex;align-items:center;gap:6px;margin-right:14px"><span class="tm-swatch" style="background:' + COLORS[k] + '"></span>' + KI.esc(KI.t("cl." + k)) + "</span>";
    }).join("");
    KI.$("#timemachine").innerHTML = "<h2>" + KI.esc(KI.t("al.tm.title")) + "</h2><p>" + KI.esc(KI.t("al.tm.desc")) + "</p>" +
      '<div class="tm-controls"><button type="button" id="tm-prev" aria-label="' + KI.esc(KI.t("al.tm.prev")) + '">‹</button>' +
      '<output class="tm-year" id="tm-year" for="tm-range" aria-live="polite"></output>' +
      '<button type="button" id="tm-next" aria-label="' + KI.esc(KI.t("al.tm.next")) + '">›</button>' +
      '<input type="range" id="tm-range" min="' + tmB.lo + '" max="' + tmB.hi + '" step="1" aria-label="' + KI.esc(KI.t("al.tm.title")) + '"></div>' +
      '<div id="tm-cols"></div>' +
      '<p class="small" style="margin:14px 0 0">' + legend + " · " + KI.esc(KI.t("al.approx")) + "</p>";
    KI.$("#tm-prev").addEventListener("click", function () { setYear(state.year - 1); });
    KI.$("#tm-next").addEventListener("click", function () { setYear(state.year + 1); });
    KI.$("#tm-range").addEventListener("input", function (e) { setYear(parseInt(e.target.value, 10)); });
    setYear(state.year);
  }

  /* ---------- kontrol direktori ---------- */
  function seg(host, opts, cur, onPick) {
    host.innerHTML = opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + KI.esc(o[1]) + "</button>"; }).join("");
    KI.$$("button", host).forEach(function (bt) { bt.addEventListener("click", function () { onPick(bt.getAttribute("data-v")); }); });
  }
  function renderControls() {
    KI.$$("[data-t]").forEach(function (el) { el.textContent = KI.t(el.getAttribute("data-t")); });
    var q = KI.$("#q"); q.placeholder = KI.t("al.search"); q.setAttribute("aria-label", KI.t("al.search"));
    KI.$("#f-level").innerHTML = '<option value="">' + KI.esc(KI.t("al.anyLevel")) + "</option>" + E.LV.map(function (l) {
      return '<option value="' + l + '"' + (state.level === l ? " selected" : "") + ">" + KI.esc(KI.t("lv." + l)) + "</option>";
    }).join("");
    KI.$("#f-sector").innerHTML = '<option value="">' + KI.esc(KI.t("al.anySector")) + "</option>" + E.SEC.map(function (s) {
      return '<option value="' + s + '"' + (state.sector === s ? " selected" : "") + ">" + KI.esc(KI.t("sec." + s)) + "</option>";
    }).join("");
    KI.$("#f-sort").innerHTML = [["old", "al.sortOld"], ["new", "al.sortNew"], ["name", "al.sortName"]].map(function (o) {
      return '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + ">" + KI.esc(KI.t(o[1])) + "</option>";
    }).join("");
    var clusters = ["all", "tokyotech", "tmdu", "sciencetokyo", "expat"];
    KI.$("#f-cluster").innerHTML = clusters.map(function (c) {
      var n = list.filter(function (a) { return inCluster(a, c); }).length;
      return '<button type="button" class="chip" data-c="' + c + '" aria-pressed="' + (state.cluster === c) + '">' + KI.esc(KI.t("cl." + c)) + ' <span class="count">' + n + "</span></button>";
    }).join("");
    KI.$$("#f-cluster .chip").forEach(function (ch) { ch.addEventListener("click", function () { state.cluster = ch.getAttribute("data-c"); renderDirectory(); }); });
    seg(KI.$("#f-view"), [["cards", KI.t("al.viewCards")], ["timeline", KI.t("al.viewTimeline")], ["table", KI.t("al.viewTable")]], state.view, function (v) { state.view = v; renderDirectory(); });
    KI.$("#al-reset").textContent = KI.t("al.reset");
  }

  /* ---------- tampilan ---------- */
  function viewCards(arr) { return '<div class="alumni-grid">' + arr.map(function (a) { return KI.alumniCard(a); }).join("") + "</div>"; }
  function viewTimeline(arr) {
    var groups = {}, unknown = [];
    arr.forEach(function (a) { var sp = KI.alumniSpan(a); if (!sp.known) unknown.push(a); else (groups[sp.end] = groups[sp.end] || []).push(a); });
    var years = Object.keys(groups).map(Number).sort(function (a, b) { return state.sort === "old" ? a - b : b - a; });
    function chip(a) { return '<button type="button" class="atl__person" data-open="' + KI.esc(a.id) + '">' + KI.avatar(a) + KI.esc(a.name) + "</button>"; }
    var lbl = { id: "lulus / selesai", en: "graduated / left", ja: "修了・離任" };
    return '<div class="atl">' + years.map(function (y) {
      return '<div class="atl__year"><div class="atl__label">' + y + "<small>" + KI.esc(KI.L(lbl)) + '</small></div><div class="atl__people">' + groups[y].map(chip).join("") + "</div></div>";
    }).join("") + (unknown.length ? '<div class="atl__year"><div class="atl__label" style="font-size:1rem">' + KI.esc(KI.t("al.yearsUnknown")) + '</div><div class="atl__people">' + unknown.map(chip).join("") + "</div></div>" : "") + "</div>";
  }
  function viewTable(arr) {
    var rows = arr.map(function (a) {
      var degs = (a.degrees || []).map(function (d) { return [d.level, d.field, d.year].filter(Boolean).join(" · "); }).join("<br>");
      var links = E.LINKS.filter(function (k) { return a.links && KI.safeUrl(a.links[k]); }).map(function (k) {
        return '<a href="' + KI.esc(KI.safeUrl(a.links[k])) + '" target="_blank" rel="noopener">' + KI.esc(KI.t("ln." + k)) + "</a>";
      }).join(", ");
      return '<tr><td><button type="button" class="btn--ghost" style="all:unset;cursor:pointer;font-weight:700;color:var(--navy-900)" data-open="' + KI.esc(a.id) + '">' + KI.esc(KI.fullName(a)) + "</button>" + (a.seed ? ' <span class="small muted">(' + KI.esc(KI.t("seed.mark")) + ")</span>" : "") + "</td>" +
        '<td><span class="badge badge--' + KI.esc(a.inst) + '">' + KI.esc(KI.t("cl." + a.inst)) + "</span>" + (a.expat ? ' <span class="badge badge--expat">' + KI.esc(KI.t("cl.expat")) + "</span>" : "") + "</td>" +
        '<td class="nowrap">' + KI.esc(KI.periodText(a)) + "</td><td>" + (degs || "—") + "</td><td>" + (links || "—") + "</td></tr>";
    }).join("");
    return '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">' + KI.esc(KI.t("al.col.name")) + '</th><th scope="col">' + KI.esc(KI.t("al.col.inst")) +
      '</th><th scope="col">' + KI.esc(KI.t("al.col.period")) + '</th><th scope="col">' + KI.esc(KI.t("al.col.study")) + '</th><th scope="col">' + KI.esc(KI.t("al.col.links")) + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  }
  function renderDirectory() {
    renderControls();
    var arr = filtered();
    KI.$("#al-count").textContent = KI.t("al.results", { n: arr.length });
    var dirty = state.q || state.cluster !== "all" || state.level || state.sector;
    KI.$("#al-reset").hidden = !dirty;
    var box = KI.$("#al-results");
    if (!arr.length) { box.innerHTML = '<p class="empty">' + KI.esc(KI.t("al.none")) + "</p>"; return; }
    box.innerHTML = state.view === "table" ? viewTable(arr) : state.view === "timeline" ? viewTimeline(arr) : viewCards(arr);
  }

  /* ---------- modal profil ---------- */
  var modal = KI.$("#al-modal");
  function openProfile(id, push) {
    var a = byId(id);
    if (!a) { if (push !== false) return; KI.$("#al-extra").textContent = KI.t("al.notFound"); return; }
    var degs = (a.degrees || []).map(function (d) {
      return "<li>" + [KI.t("lv." + d.level), d.field, d.year].filter(Boolean).map(KI.esc).join(" · ") + "</li>";
    }).join("");
    var facts = [
      ["al.m.institution", KI.esc(KI.t("cl." + a.inst + ".long")) + (a.expat ? ' <span class="badge badge--expat">' + KI.esc(KI.t("cl.expat")) + "</span>" : "")],
      ["al.period", KI.esc(KI.periodText(a))],
      ["al.m.degrees", degs ? '<ul style="margin:0;padding-left:1.1em">' + degs + "</ul>" : ""],
      ["al.m.lab", KI.esc(a.lab)],
      ["al.m.city", KI.esc(a.city)],
      ["al.m.sector", a.sector ? KI.esc(KI.t("sec." + a.sector)) : ""],
      ["al.m.expertise", (a.expertise || []).map(function (x) { return '<span class="tag">' + KI.esc(x) + "</span>"; }).join(" ")],
      ["al.m.note", KI.esc(KI.L(a.note))]
    ].filter(function (f) { return f[1]; });
    var links = E.LINKS.filter(function (k) { return a.links && KI.safeUrl(a.links[k]); }).map(function (k) {
      var u = KI.safeUrl(a.links[k]);
      return '<li><a href="' + KI.esc(u) + '" target="_blank" rel="noopener">' + KI.icon(k) + KI.esc(KI.t("ln." + k)) + '<span class="url">' + KI.esc(u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) + "</span></a></li>";
    }).join("");
    modal.innerHTML = '<div class="modal__head">' + KI.avatar(a, "avatar--md") + "<div>" +
      '<h2 id="al-modal-title">' + KI.esc(KI.fullName(a)) + "</h2>" +
      (a.nameLocal ? '<div class="small muted" lang="ja">' + KI.esc(a.nameLocal) + "</div>" : "") +
      "</div>" +
      '<button type="button" class="modal__close" aria-label="' + KI.esc(KI.t("common.close")) + '">' + KI.icon("close") + "</button></div>" +
      '<div class="modal__body"><dl class="facts">' + facts.map(function (f) { return "<dt>" + KI.esc(KI.t(f[0])) + "</dt><dd>" + f[1] + "</dd>"; }).join("") + "</dl>" +
      (links ? "<h3 style=\"font-size:1rem\">" + KI.esc(KI.t("al.m.links")) + '</h3><ul class="linklist">' + links + "</ul>" : "") +
      (a.seed ? '<p class="form-msg form-msg--info small">' + KI.esc(KI.t("seed.tip")) + "</p>" : "") +
      '<div class="btn-row" style="margin-top:18px"><a class="btn btn--sm" href="daftar.html?id=' + encodeURIComponent(a.id) + '">' + KI.esc(KI.t("al.m.update")) + "</a>" +
      '<button type="button" class="btn btn--sm btn--outline" id="copy-link">' + KI.icon("copy") + KI.esc(KI.t("al.copyLink")) + "</button>" +
      (a.updated ? '<span class="small muted" style="margin-left:auto">' + KI.esc(KI.t("common.updated")) + ": " + KI.esc(KI.fmtDate(a.updated, "short")) + "</span>" : "") + "</div></div>";
    KI.$(".modal__close", modal).addEventListener("click", function () { modal.close(); });
    KI.$("#copy-link", modal).addEventListener("click", function (e) {
      var url = location.href.split("#")[0] + "#" + a.id, btn = e.currentTarget;
      var done = function () { btn.lastChild.textContent = KI.t("common.copied"); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { window.prompt("URL", url); });
      else window.prompt("URL", url);
    });
    if (push !== false) history.replaceState(null, "", "#" + a.id);
    if (!modal.open) modal.showModal();
  }
  modal.addEventListener("close", function () { if (location.hash) history.replaceState(null, "", location.pathname + location.search); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-open]");
    if (b) openProfile(b.getAttribute("data-open"));
  });

  /* ---------- event ---------- */
  var tq;
  KI.$("#q").addEventListener("input", function (e) { clearTimeout(tq); tq = setTimeout(function () { state.q = e.target.value; renderDirectory(); }, 120); });
  KI.$("#f-level").addEventListener("change", function (e) { state.level = e.target.value; renderDirectory(); });
  KI.$("#f-sector").addEventListener("change", function (e) { state.sector = e.target.value; renderDirectory(); });
  KI.$("#f-sort").addEventListener("change", function (e) { state.sort = e.target.value; renderDirectory(); });
  KI.$("#al-reset").addEventListener("click", function () { state.q = ""; state.cluster = "all"; state.level = ""; state.sector = ""; KI.$("#q").value = ""; renderDirectory(); });

  function renderAll() {
    renderStats(); renderTM(); renderDirectory();
    if (modal.open && location.hash.length > 1) openProfile(decodeURIComponent(location.hash.slice(1)), false);
  }
  document.addEventListener("ki:lang", renderAll);
  renderAll();
  if (location.hash.length > 1) openProfile(decodeURIComponent(location.hash.slice(1)), false);

  if (KI.cfg("appsScriptUrl", "")) {
    KI.$("#al-extra").textContent = KI.t("al.extraLoading");
    KI.loadAlumni().then(function (r) {
      list = r.list;
      KI.$("#al-extra").textContent = r.failed ? KI.t("al.extraFail") : "";
      state.year = null; renderAll();
      if (location.hash.length > 1 && !modal.open) openProfile(decodeURIComponent(location.hash.slice(1)), false);
    });
  }
})();
