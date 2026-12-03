/* Halaman Kas: angka utama, KPI, grafik saldo & arus per bulan (SVG), buku kas.
   Grafik hanya tampil bila transaksi tercatat pada >= 2 tanggal berbeda. */
(function () {
  "use strict";
  var KI = window.KI;
  var C_IN = "#435ea5", C_OUT = "#c74700";  /* palet tervalidasi (CVD & kontras) */
  var NS = "http://www.w3.org/2000/svg";

  function rows() {
    var tx = ((KI.kas && KI.kas.transactions) || []).map(function (t, i) { return Object.assign({ _i: i }, t); });
    tx.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : a._i - b._i; });
    var bal = 0;
    tx.forEach(function (t) { var amt = Math.abs(+t.amount || 0); bal += t.type === "out" ? -amt : amt; t.amt = amt; t.balance = bal; });
    return tx;
  }

  /* ---------- angka utama & KPI ---------- */
  function renderHero(tx) {
    var tin = 0, tout = 0;
    tx.forEach(function (t) { if (t.type === "out") tout += t.amt; else tin += t.amt; });
    var bal = tx.length ? tx[tx.length - 1].balance : 0;
    var updated = (KI.kas && KI.kas.updated) || (tx.length ? tx[tx.length - 1].date : "");
    KI.$("#kas-main").innerHTML = '<div class="kas-hero__label">' + KI.esc(KI.t("kas.balance")) + "</div>" +
      '<div class="hero-figure" style="margin:6px 0 10px">' + KI.esc(KI.fmtIDR(bal)) + "</div>" +
      '<p class="muted mb-0">' + KI.esc(KI.t("kas.updated")) + ": " + KI.esc(KI.fmtDate(updated)) +
      (tx.length ? " · " + KI.esc(KI.t("kas.since", { date: KI.fmtDate(tx[0].date) })) : "") + "</p>" +
      '<p class="small muted" style="margin:12px 0 0">' + KI.esc(KI.L(KI.cfg("treasury.contactNote", ""))) + "</p>";
    var kpi = [[KI.fmtIDR(tin), "kas.in"], [KI.fmtIDR(tout), "kas.out"], [KI.fmtNum(tx.length), "kas.count"], [KI.fmtDate(updated, "short"), "kas.updated"]];
    KI.$("#kas-kpi").innerHTML = kpi.map(function (k) {
      return '<div class="stat"><div class="stat__value" style="font-size:1.45rem">' + KI.esc(k[0]) + '</div><div class="stat__label">' + KI.esc(KI.t(k[1])) + "</div></div>";
    }).join("");
  }

  /* ---------- utilitas grafik ---------- */
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function niceStep(range, n) {
    var raw = range / Math.max(1, n), p = Math.pow(10, Math.floor(Math.log10(raw || 1))), f = raw / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  }
  function ticks(lo, hi, n) {
    var st = niceStep(hi - lo, n), a = Math.floor(lo / st) * st, out = [];
    for (var v = a; v <= hi + st * 0.001; v += st) out.push(Math.round(v));
    if (out[out.length - 1] < hi) out.push(out[out.length - 1] + st);
    return out;
  }
  function tipShow(tip, host, x, y, html) {
    tip.innerHTML = html; tip.classList.add("is-on");
    var w = tip.offsetWidth, hw = host.clientWidth;
    var left = x > hw * 0.55 ? x - w - 16 : x + 16;   /* jauhi titik data agar garis tetap terlihat */
    tip.style.left = Math.max(0, Math.min(hw - w, left)) + "px";
    tip.style.top = "0px";
  }
  function tipHide(tip) { tip.classList.remove("is-on"); }
  function monthLabel(d, withYear) { return new Intl.DateTimeFormat(KI.locale(), withYear ? { month: "short", year: "numeric" } : { month: "short" }).format(d); }

  /* ---------- grafik saldo (garis bertangga + area 10%) ---------- */
  function drawBalance(host, tx) {
    host.innerHTML = "";
    var W = host.clientWidth || 520, H = 240, m = { l: 64, r: 18, t: 14, b: 30 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var t0 = KI.parseDate(tx[0].date).getTime(), t1 = KI.parseDate(tx[tx.length - 1].date).getTime();
    if (t1 === t0) t1 = t0 + 86400000;
    var maxV = Math.max.apply(null, tx.map(function (t) { return t.balance; }).concat([0]));
    var minV = Math.min.apply(null, tx.map(function (t) { return t.balance; }).concat([0]));
    var yt = ticks(minV, maxV * 1.05 || 1, 4), y0 = yt[0], y1 = yt[yt.length - 1];
    var X = function (t) { return m.l + (t - t0) / (t1 - t0) * iw; };
    var Y = function (v) { return m.t + ih - (v - y0) / (y1 - y0) * ih; };
    var svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": KI.t("kas.chartBalance") + ": " + KI.fmtIDR(tx[tx.length - 1].balance) }, host);
    var g = el("g", { class: "grid" }, svg), ax = el("g", { class: "axis" }, svg);
    yt.forEach(function (v) {
      el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v) }, g);
      el("text", { x: m.l - 8, y: Y(v) + 4, "text-anchor": "end" }, ax).textContent = KI.fmtIDRCompact(v);
    });
    el("line", { class: "baseline", x1: m.l, x2: W - m.r, y1: Y(Math.max(0, y0)), y2: Y(Math.max(0, y0)) }, svg);
    /* sumbu-x: label bulan */
    var months = [], d = KI.parseDate(tx[0].date); d = new Date(d.getFullYear(), d.getMonth(), 1);
    while (d.getTime() <= t1) { if (d.getTime() >= t0) months.push(new Date(d)); d.setMonth(d.getMonth() + 1); }
    if (!months.length) months.push(new Date(t0));
    var every = Math.ceil(months.length / Math.max(2, Math.floor(iw / 80)));
    months.forEach(function (mo, i) {
      if (i % every) return;
      el("text", { x: X(mo.getTime()), y: H - 8, "text-anchor": "middle" }, ax).textContent = monthLabel(mo, i === 0 || mo.getMonth() === 0);
    });
    /* garis bertangga: saldo berubah tepat pada tanggal transaksi */
    var pts = [], last = null;
    tx.forEach(function (t) {
      var x = X(KI.parseDate(t.date).getTime());
      if (last != null) pts.push([x, Y(last)]);
      pts.push([x, Y(t.balance)]); last = t.balance;
    });
    var line = "M" + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join("L");
    var base = Y(Math.max(0, y0));
    el("path", { d: line + "L" + pts[pts.length - 1][0].toFixed(1) + "," + base + "L" + pts[0][0].toFixed(1) + "," + base + "Z", fill: C_IN, "fill-opacity": 0.1, stroke: "none" }, svg);
    el("path", { d: line, fill: "none", stroke: C_IN, "stroke-width": 2, "stroke-linejoin": "round" }, svg);
    var lp = pts[pts.length - 1];
    el("circle", { cx: lp[0], cy: lp[1], r: 4, fill: C_IN, stroke: "#fff", "stroke-width": 2 }, svg);
    /* crosshair + tooltip */
    var cross = el("line", { y1: m.t, y2: m.t + ih, stroke: "#767676", "stroke-width": 1, "stroke-dasharray": "3 3", visibility: "hidden" }, svg);
    var dot = el("circle", { r: 5, fill: C_IN, stroke: "#fff", "stroke-width": 2, visibility: "hidden" }, svg);
    var tip = document.createElement("div"); tip.className = "chart-tip"; host.appendChild(tip);
    var hit = el("rect", { x: m.l, y: m.t, width: iw, height: ih, fill: "transparent" }, svg);
    function move(evt) {
      var r = svg.getBoundingClientRect(), mx = evt.clientX - r.left;
      var best = tx[0], bd = Infinity;
      tx.forEach(function (t) { var dx = Math.abs(X(KI.parseDate(t.date).getTime()) - mx); if (dx <= bd) { bd = dx; best = t; } });
      var bx = X(KI.parseDate(best.date).getTime()), by = Y(best.balance);
      cross.setAttribute("x1", bx); cross.setAttribute("x2", bx); cross.setAttribute("visibility", "visible");
      dot.setAttribute("cx", bx); dot.setAttribute("cy", by); dot.setAttribute("visibility", "visible");
      tipShow(tip, host, bx, by, '<div class="tip-date">' + KI.esc(KI.fmtDate(best.date)) + '</div><div class="tip-row"><span class="key" style="background:' + C_IN + '"></span>' +
        KI.esc(KI.t("kas.t.balance")) + ' <strong style="margin-left:auto">' + KI.esc(KI.fmtIDR(best.balance)) + "</strong></div>");
    }
    hit.addEventListener("mousemove", move);
    hit.addEventListener("mouseleave", function () { cross.setAttribute("visibility", "hidden"); dot.setAttribute("visibility", "hidden"); tipHide(tip); });
  }

  /* ---------- grafik arus per bulan (batang divergen) ---------- */
  function roundedBar(x, y, w, h, up) {
    var r = Math.min(4, h, w / 2);
    if (h <= 0) return "";
    if (up) return "M" + x + "," + (y + h) + "V" + (y + r) + "Q" + x + "," + y + " " + (x + r) + "," + y + "H" + (x + w - r) + "Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) + "V" + (y + h) + "Z";
    return "M" + x + "," + y + "V" + (y + h - r) + "Q" + x + "," + (y + h) + " " + (x + r) + "," + (y + h) + "H" + (x + w - r) + "Q" + (x + w) + "," + (y + h) + " " + (x + w) + "," + (y + h - r) + "V" + y + "Z";
  }
  function drawFlow(host, tx) {
    host.innerHTML = "";
    var byM = {};
    tx.forEach(function (t) { var k = t.date.slice(0, 7); byM[k] = byM[k] || { inn: 0, out: 0 }; if (t.type === "out") byM[k].out += t.amt; else byM[k].inn += t.amt; });
    var first = KI.parseDate(tx[0].date.slice(0, 7)), lastD = KI.parseDate(tx[tx.length - 1].date.slice(0, 7)), months = [];
    for (var d = new Date(first); d <= lastD; d.setMonth(d.getMonth() + 1)) {
      var k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
      months.push({ key: k, d: new Date(d), inn: (byM[k] || {}).inn || 0, out: (byM[k] || {}).out || 0 });
    }
    var W = host.clientWidth || 520, H = 240, m = { l: 64, r: 12, t: 12, b: 30 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var maxIn = Math.max.apply(null, months.map(function (x) { return x.inn; }).concat([1]));
    var maxOut = Math.max.apply(null, months.map(function (x) { return x.out; }).concat([0]));
    var yt = ticks(-maxOut, maxIn, 4), y0 = yt[0], y1 = yt[yt.length - 1];
    var Y = function (v) { return m.t + ih - (v - y0) / (y1 - y0) * ih; };
    var band = iw / months.length, bw = Math.max(4, Math.min(24, band * 0.6));
    var svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": KI.t("kas.chartFlow") }, host);
    var g = el("g", { class: "grid" }, svg), ax = el("g", { class: "axis" }, svg);
    yt.forEach(function (v) {
      el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v) }, g);
      el("text", { x: m.l - 8, y: Y(v) + 4, "text-anchor": "end" }, ax).textContent = KI.fmtIDRCompact(v);
    });
    var every = Math.ceil(months.length / Math.max(2, Math.floor(iw / 56)));
    var tip = document.createElement("div"); tip.className = "chart-tip"; host.appendChild(tip);
    months.forEach(function (mo, i) {
      var cx = m.l + band * i + band / 2, x = cx - bw / 2;
      if (mo.inn) el("path", { d: roundedBar(x, Y(mo.inn), bw, Y(0) - Y(mo.inn), true), fill: C_IN }, svg);
      if (mo.out) el("path", { d: roundedBar(x, Y(0) + 1, bw, Y(-mo.out) - Y(0) - 1, false), fill: C_OUT }, svg);
      if (!(i % every)) el("text", { x: cx, y: H - 8, "text-anchor": "middle" }, ax).textContent = monthLabel(mo.d, i === 0 || mo.d.getMonth() === 0);
      var hit = el("rect", { x: m.l + band * i, y: m.t, width: band, height: ih, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", function () {
        tipShow(tip, host, cx, Y(mo.inn || 0), '<div class="tip-date">' + KI.esc(monthLabel(mo.d, true)) + "</div>" +
          '<div class="tip-row"><span class="key" style="background:' + C_IN + ';height:10px;width:10px;border-radius:2px"></span>' + KI.esc(KI.t("kas.legendIn")) + ' <strong style="margin-left:auto">' + KI.esc(KI.fmtIDR(mo.inn)) + "</strong></div>" +
          '<div class="tip-row"><span class="key" style="background:' + C_OUT + ';height:10px;width:10px;border-radius:2px"></span>' + KI.esc(KI.t("kas.legendOut")) + ' <strong style="margin-left:auto">' + KI.esc(KI.fmtIDR(mo.out)) + "</strong></div>");
      });
      hit.addEventListener("mouseleave", function () { tipHide(tip); });
    });
    el("line", { class: "baseline", x1: m.l, x2: W - m.r, y1: Y(0), y2: Y(0) }, svg);
  }

  function renderCharts(tx) {
    var host = KI.$("#kas-charts");
    var dates = tx.map(function (t) { return t.date; }).filter(function (d, i, a) { return a.indexOf(d) === i; });
    if (dates.length < 2) {
      host.style.display = "block";
      host.innerHTML = '<p class="callout small mb-0">' + KI.esc(KI.t("kas.chartPending")) + "</p>";
      return;
    }
    host.style.display = "";
    host.innerHTML =
      '<div class="chart-card"><h3>' + KI.esc(KI.t("kas.chartBalance")) + '</h3><p class="sub">' + KI.esc(KI.t("kas.chartBalanceSub")) + '</p><div class="chart" id="ch-bal"></div></div>' +
      '<div class="chart-card"><h3>' + KI.esc(KI.t("kas.chartFlow")) + '</h3><p class="sub">' + KI.esc(KI.t("kas.chartFlowSub")) + "</p>" +
      '<div class="legend"><span><i style="background:' + C_IN + '"></i>' + KI.esc(KI.t("kas.legendIn")) + '</span><span><i style="background:' + C_OUT + '"></i>' + KI.esc(KI.t("kas.legendOut")) + "</span></div>" +
      '<div class="chart" id="ch-flow"></div></div>';
    drawBalance(KI.$("#ch-bal"), tx);
    drawFlow(KI.$("#ch-flow"), tx);
  }

  /* ---------- buku kas ---------- */
  function renderTable(tx) {
    if (!tx.length) { KI.$("#kas-table").innerHTML = '<p class="empty">' + KI.esc(KI.t("kas.none")) + "</p>"; return; }
    var body = tx.slice().reverse().map(function (t) {
      var proof = KI.safeUrl(t.proof);
      var ref = KI.esc(KI.L(t.ref)) + (proof ? ' · <a class="ext" href="' + KI.esc(proof) + '" target="_blank" rel="noopener">' + KI.esc(KI.t("common.documentation")) + "</a>" : "");
      return '<tr><td class="nowrap">' + KI.esc(KI.fmtDate(t.date, "short")) + "</td><td>" + KI.esc(KI.L(t.desc)) + "</td>" +
        '<td class="num amount-in">' + (t.type !== "out" ? KI.esc(KI.fmtIDR(t.amt)) : "") + "</td>" +
        '<td class="num amount-out">' + (t.type === "out" ? "−" + KI.esc(KI.fmtIDR(t.amt)) : "") + "</td>" +
        '<td class="num"><strong>' + KI.esc(KI.fmtIDR(t.balance)) + '</strong></td><td class="small">' + (ref || "—") + "</td></tr>";
    }).join("");
    KI.$("#kas-table").innerHTML = '<div class="table-wrap"><table class="table"><caption class="visually-hidden">' + KI.esc(KI.t("kas.chartBalance")) + "</caption><thead><tr>" +
      ["kas.t.date", "kas.t.desc", "kas.t.in", "kas.t.out", "kas.t.balance", "kas.t.ref"].map(function (k, i) {
        return '<th scope="col"' + (i >= 2 && i <= 4 ? ' class="num"' : "") + ">" + KI.esc(KI.t(k)) + "</th>";
      }).join("") + "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }

  /* ---------- rekening ---------- */
  function renderBank() {
    var acc = KI.cfg("treasury.account", ""), html;
    if (acc) {
      html = '<dl class="facts" style="font-size:1.05rem"><dt>' + KI.esc(KI.t("kas.bank")) + "</dt><dd>" + KI.esc(KI.cfg("treasury.bank", "")) + "</dd>" +
        "<dt>" + KI.esc(KI.t("kas.acc")) + '</dt><dd><strong style="font-size:1.25rem;letter-spacing:.04em">' + KI.esc(acc) + "</strong></dd>" +
        "<dt>" + KI.esc(KI.t("kas.accName")) + "</dt><dd>" + KI.esc(KI.cfg("treasury.holder", "")) + "</dd></dl>";
    } else {
      html = '<p class="form-msg form-msg--info">' + KI.esc(KI.t("kas.noBank")) + "</p>";
    }
    html += "<h3 style=\"font-size:1rem;margin-top:20px\">" + KI.esc(KI.t("kas.contact")) + '</h3><p class="mb-0">' + KI.esc(KI.L(KI.cfg("treasury.contactNote", ""))) + "</p>";
    KI.$("#kas-bank").innerHTML = html;
  }

  var tx = rows();
  function renderAll() { renderHero(tx); renderCharts(tx); renderTable(tx); renderBank(); }
  document.addEventListener("ki:lang", renderAll);
  var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { renderCharts(tx); }, 150); });
  renderAll();
})();
