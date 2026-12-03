/* Panel pengurus: moderasi kiriman data alumni.
   Login: Sign in with Google → ID token dikirim ke Apps Script, yang memverifikasi token
   dan mencocokkan email dengan ADMIN_EMAILS. Token hanya disimpan di memori halaman. */
(function () {
  "use strict";
  var KI = window.KI;
  var box = KI.$("#admin");
  var api = KI.safeUrl(KI.cfg("appsScriptUrl", ""));
  var clientId = String(KI.cfg("googleClientId", "") || "").trim();
  var S = { token: "", email: "", rows: [], tab: "pending", flash: null, gis: "idle", error: "" };
  var FIELDS = ["name", "title", "nameLocal", "inst", "expat", "start", "end", "degrees", "lab", "city", "sector", "org", "expertise", "links", "photo", "note"];
  var EDITABLE = ["name", "title", "nameLocal", "org", "city"];

  function msgHtml(kind, text) { return '<p class="form-msg form-msg--' + kind + '" role="status">' + KI.esc(text) + "</p>"; }
  function fmtTime(iso) {
    var d = new Date(iso); if (isNaN(d)) return String(iso || "");
    return new Intl.DateTimeFormat(KI.locale(), { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(d) + " WIB";
  }
  function validEmail(e) { return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e || ""); }

  /* ---------- komunikasi dengan Apps Script ---------- */
  function call(body) {
    body.action = "admin"; body.idToken = S.token;
    return fetch(api, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); });
  }
  function fail(res) {
    var e = (res && res.error) || "net";
    if (e === "auth") { S.token = ""; S.rows = []; S.error = KI.t("adm.err.auth"); }
    else if (e === "forbidden") { S.token = ""; S.rows = []; S.error = KI.t("adm.err.forbidden", { email: res.email || "?" }); }
    else if (e === "config") { S.token = ""; S.rows = []; S.error = KI.t("adm.err.config"); }
    else if (e === "conflict") { S.flash = ["err", KI.t("adm.err.conflict")]; return refresh(); }
    else S.flash = ["err", KI.t("adm.err.net")];
    render();
  }
  function refresh() {
    S.loading = true; render();
    return call({ op: "list" }).then(function (res) {
      S.loading = false;
      if (!res || !res.ok) return fail(res);
      S.email = res.email; S.rows = Array.isArray(res.rows) ? res.rows : []; S.error = "";
      render();
    }, function () { S.loading = false; fail(null); });
  }
  function decide(r, status, note, data) {
    var body = { op: "decide", row: r.row, id: r.id, status: status, note: note || "" };
    if (data) body.data = data;
    KI.$$("button", box).forEach(function (b) { b.disabled = true; });
    return call(body).then(function (res) {
      if (!res || !res.ok) return fail(res);
      S.flash = ["ok", KI.t("adm.done." + status)];
      return refresh();
    }, function () { fail(null); });
  }

  /* ---------- Google Identity Services ---------- */
  function loadGis() {
    if (S.gis !== "idle") return;
    S.gis = "loading";
    var s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.defer = true;
    s.onload = function () {
      try {
        window.google.accounts.id.initialize({ client_id: clientId, callback: onCredential, auto_select: false, cancel_on_tap_outside: true });
        S.gis = "ready";
      } catch (e) { S.gis = "failed"; }
      render();
    };
    s.onerror = function () { S.gis = "failed"; render(); };
    document.head.appendChild(s);
  }
  function onCredential(resp) {
    if (!resp || !resp.credential) return;
    S.token = resp.credential; S.error = ""; S.flash = null;
    refresh();
  }
  function signOut() {
    try { window.google.accounts.id.disableAutoSelect(); } catch (e) { /* abaikan */ }
    S.token = ""; S.email = ""; S.rows = []; S.flash = null; render();
  }

  /* ---------- perbandingan dengan data yang tampil sekarang ---------- */
  function norm(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = v[k]; }); return JSON.stringify(o);
    }
    return JSON.stringify(v == null ? "" : v);
  }
  function currentFor(r) {
    var cur = null;
    S.rows.forEach(function (x) {
      if (x.row !== r.row && x.id === r.id && x.status === "approved" && x.data) { var a = KI.sanitizeAlumnus(x.data); if (a) cur = a; }
    });
    if (cur) return cur;
    var st = (KI.alumni || []).filter(function (x) { return x.id === r.id; })[0];
    /* samakan bentuknya dengan kiriman (URL absolut, catatan teks) agar perbandingan adil */
    return st ? KI.sanitizeAlumnus(Object.assign({}, st, { note: KI.L(st.note) || "" })) : null;
  }
  function changedFields(a, cur) {
    return FIELDS.filter(function (k) {
      var x = a[k], y = cur[k];
      if (k === "degrees") { x = (x || []).map(function (d) { return [d.level, d.field || "", d.year || null]; }); y = (y || []).map(function (d) { return [d.level, d.field || "", d.year || null]; }); }
      if (k === "expat") { x = !!x; y = !!y; }
      return norm(x) !== norm(y);
    });
  }

  /* ---------- tampilan ---------- */
  function renderSetup() {
    box.innerHTML = '<div class="callout callout--warn"><p><strong>' + KI.esc(KI.t("adm.setupTitle")) + "</strong></p><p>" + KI.esc(KI.t("adm.setup")) + "</p></div>";
  }
  function renderLogin() {
    var parts = ['<div class="adm-login">', '<h2>' + KI.esc(KI.t("adm.signinTitle")) + "</h2>", "<p>" + KI.esc(KI.t("adm.signinHint")) + "</p>"];
    if (S.error) parts.push(msgHtml("err", S.error));
    if (S.loading) parts.push(msgHtml("info", KI.t("adm.loading")));
    if (S.gis === "failed") parts.push(msgHtml("err", KI.t("adm.gsiFail")));
    parts.push('<div id="gsi-btn" class="adm-gsi"></div>', '<p class="small muted">' + KI.esc(KI.t("adm.privacy")) + "</p></div>");
    box.innerHTML = parts.join("");
    if (S.gis === "ready" && !S.loading) {
      try {
        window.google.accounts.id.renderButton(KI.$("#gsi-btn"), { type: "standard", theme: "outline", size: "large", text: "signin_with", shape: "pill", locale: KI.lang });
      } catch (e) { /* tombol gagal dirender */ }
    }
  }
  function item(r) {
    var a = r.data ? KI.sanitizeAlumnus(r.data) : null;
    var badge = '<span class="badge ' + (r.status === "approved" ? "badge--upcoming" : r.status === "rejected" ? "badge--done" : "badge--tentative") + '">' + KI.esc(KI.t("adm.tab." + r.status)) + "</span>";
    var meta = ['<div class="adm-meta">' + badge + '<span class="small muted">' + KI.esc(KI.t("adm.received", { date: fmtTime(r.received) })) + "</span></div>"];
    if (!a) {
      return '<article class="adm-item" id="adm-' + r.row + '"><div class="adm-item__main">' + meta.join("") + msgHtml("err", KI.t("adm.err.data")) +
        '<p class="small muted">' + KI.esc(KI.t("adm.sheetRow", { row: r.row })) + "</p></div></article>";
    }
    var cur = currentFor(r), info = "";
    if (r.status === "pending") {
      if (cur) {
        var ch = changedFields(a, cur);
        info = '<p class="adm-kind"><strong>' + KI.esc(KI.t("adm.update", { name: cur.name })) + "</strong></p>" +
          (ch.length ? '<p class="small">' + KI.esc(KI.t("adm.changed")) + " " + ch.map(function (k) { return '<span class="tag">' + KI.esc(KI.t("adm.k." + k)) + "</span>"; }).join(" ") + "</p>"
            : '<p class="small muted">' + KI.esc(KI.t("adm.noChange")) + "</p>");
      } else {
        info = '<p class="adm-kind"><strong>' + KI.esc(KI.t("adm.new")) + "</strong></p>";
      }
    }
    var facts = '<dl class="facts adm-facts">' +
      "<dt>" + KI.esc(KI.t("adm.email")) + "</dt><dd>" + (validEmail(r.email) ? '<a href="mailto:' + KI.esc(r.email) + '">' + KI.esc(r.email) + "</a>" : (r.email ? KI.esc(r.email) : "—")) + "</dd>" +
      "<dt>" + KI.esc(KI.t("adm.lang")) + "</dt><dd>" + KI.esc(r.lang || "—") + "</dd>" +
      "<dt>ID</dt><dd><code>" + KI.esc(r.id || a.id) + "</code></dd>" +
      (r.by ? "<dt>" + KI.esc(KI.t("adm.decidedBy")) + "</dt><dd>" + KI.esc(r.by) + (r.at ? " · " + KI.esc(fmtTime(r.at)) : "") + "</dd>" : "") +
      (r.note ? "<dt>" + KI.esc(KI.t("adm.noteShort")) + "</dt><dd>" + KI.esc(r.note) + "</dd>" : "") + "</dl>";
    var key = "r" + r.row;
    var actions = "";
    if (r.status === "pending") {
      actions = '<div class="field adm-note"><label for="' + key + '-note">' + KI.esc(KI.t("adm.note")) + '</label><input class="input" id="' + key + '-note" maxlength="300"></div>' +
        '<div class="btn-row"><button type="button" class="btn" data-act="approved" data-row="' + r.row + '">' + KI.esc(KI.t("adm.approve")) + "</button>" +
        '<button type="button" class="btn btn--outline" data-act="rejected" data-row="' + r.row + '">' + KI.esc(KI.t("adm.reject")) + "</button></div>" +
        '<details class="adm-edit"><summary>' + KI.esc(KI.t("adm.edit")) + "</summary>" +
        EDITABLE.map(function (k) {
          return '<div class="field"><label for="' + key + "-" + k + '">' + KI.esc(KI.t("adm.k." + k)) + '</label><input class="input" id="' + key + "-" + k + '" data-k="' + k + '" maxlength="' + (k === "title" ? 160 : 120) + '" value="' + KI.esc(a[k] || "") + '"' + (k === "nameLocal" ? ' lang="ja"' : "") + "></div>";
        }).join("") +
        '<button type="button" class="btn btn--sm" data-act="edit-approve" data-row="' + r.row + '">' + KI.esc(KI.t("adm.saveApprove")) + "</button></details>";
    } else if (r.status === "approved") {
      actions = '<div class="btn-row"><a class="btn btn--sm btn--outline" href="alumni.html#' + encodeURIComponent(a.id) + '" target="_blank" rel="noopener">' + KI.esc(KI.t("adm.view")) + "</a>" +
        '<button type="button" class="btn btn--sm btn--ghost" data-act="unpublish" data-row="' + r.row + '">' + KI.esc(KI.t("adm.unpublish")) + "</button></div>";
    } else {
      actions = '<div class="btn-row"><button type="button" class="btn btn--sm btn--outline" data-act="pending" data-row="' + r.row + '">' + KI.esc(KI.t("adm.restore")) + "</button></div>";
    }
    return '<article class="adm-item" id="adm-' + r.row + '"><div class="adm-item__main">' + meta.join("") + info + facts + actions + "</div>" +
      '<div class="adm-item__preview">' + KI.alumniCard(a, { preview: true }) + "</div></article>";
  }
  function renderPanel() {
    var counts = { pending: 0, approved: 0, rejected: 0 };
    S.rows.forEach(function (r) { counts[r.status] = (counts[r.status] || 0) + 1; });
    var list = S.rows.filter(function (r) { return r.status === S.tab; }).sort(function (a, b) { return b.row - a.row; });
    box.innerHTML =
      '<div class="adm-bar"><span class="small">' + KI.esc(KI.t("adm.signedIn", { email: S.email })) + "</span>" +
      '<div class="btn-row"><button type="button" class="btn btn--sm btn--outline" id="adm-refresh">' + KI.esc(KI.t("adm.refresh")) + "</button>" +
      '<button type="button" class="btn btn--sm btn--ghost" id="adm-out">' + KI.esc(KI.t("adm.signout")) + "</button></div></div>" +
      '<div class="toolbar"><div class="seg" role="group" aria-label="Status" id="adm-tabs">' +
      ["pending", "approved", "rejected"].map(function (k) {
        return '<button type="button" data-tab="' + k + '" aria-pressed="' + (S.tab === k) + '">' + KI.esc(KI.t("adm.tab." + k)) + " (" + counts[k] + ")</button>";
      }).join("") + "</div></div>" +
      (S.flash ? msgHtml(S.flash[0], S.flash[1]) : "") +
      (S.loading ? msgHtml("info", KI.t("adm.loading")) : "") +
      (list.length ? '<div class="adm-list">' + list.map(item).join("") + "</div>" : '<p class="empty">' + KI.esc(KI.t("adm.empty")) + "</p>") +
      '<p class="small muted" style="margin-top:24px">' + KI.esc(KI.t("adm.sheetTip")) + "</p>";
    KI.$("#adm-refresh").addEventListener("click", function () { S.flash = null; refresh(); });
    KI.$("#adm-out").addEventListener("click", signOut);
    KI.$$("#adm-tabs button").forEach(function (b) { b.addEventListener("click", function () { S.tab = b.getAttribute("data-tab"); S.flash = null; render(); }); });
  }
  function render() {
    if (!api || !clientId) return renderSetup();
    if (!S.token) { loadGis(); return renderLogin(); }
    renderPanel();
  }

  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var row = parseInt(b.getAttribute("data-row"), 10);
    var r = S.rows.filter(function (x) { return x.row === row; })[0]; if (!r) return;
    var act = b.getAttribute("data-act"), noteEl = KI.$("#r" + row + "-note"), note = noteEl ? noteEl.value.trim() : "";
    if (act === "approved" || act === "rejected" || act === "pending") return decide(r, act, note);
    if (act === "unpublish") { if (window.confirm(KI.t("adm.confirmUnpublish"))) decide(r, "rejected", KI.t("adm.unpublishedNote")); return; }
    if (act === "edit-approve") {
      var data = JSON.parse(JSON.stringify(r.data || {}));
      KI.$$("#adm-" + row + " [data-k]").forEach(function (inp) { data[inp.getAttribute("data-k")] = inp.value.trim(); });
      if (!data.name) { S.flash = ["err", KI.t("adm.err.name")]; return render(); }
      return decide(r, "approved", note, data);
    }
  });
  document.addEventListener("ki:lang", render);
  render();
})();
