/* Formulir data alumni: riwayat berulang, pratinjau langsung, validasi, kirim (Apps Script / GitHub / email), salin JSON */
(function () {
  "use strict";
  var KI = window.KI;
  var E = KI.ALUMNI_ENUMS;
  var form = KI.$("#al-form");
  var editingId = "";
  var degs = [{ level: "S2", field: "", year: "" }];

  function val(id) { var el = KI.$("#" + id); return el ? el.value.trim() : ""; }
  function yearOk(v) { if (v === "" || v == null) return true; var n = +v; return /^\d{4}$/.test(String(v)) && n >= 1881 && n <= 2100; }
  function urlOk(v) { return !v || /^https?:\/\/[^\s.]+\.[^\s]+$/i.test(v); }

  /* ---------- riwayat (baris berulang) ---------- */
  function renderDegs() {
    KI.$("#deg-rows").innerHTML = degs.map(function (d, i) {
      return '<div class="deg-row" data-i="' + i + '">' +
        '<select class="select" data-k="level" aria-label="' + KI.esc(KI.t("f.degLevel")) + '">' + E.LV.map(function (l) {
          return '<option value="' + l + '"' + (d.level === l ? " selected" : "") + ">" + KI.esc(KI.t("lv." + l)) + "</option>";
        }).join("") + "</select>" +
        '<input class="input deg-field" data-k="field" maxlength="120" value="' + KI.esc(d.field) + '" placeholder="' + KI.esc(KI.t("f.degField")) + '" aria-label="' + KI.esc(KI.t("f.degField")) + '">' +
        '<input class="input" data-k="year" type="number" min="1881" max="2100" inputmode="numeric" value="' + KI.esc(d.year) + '" placeholder="2015" title="' + KI.esc(KI.t("f.degYear")) + '" aria-label="' + KI.esc(KI.t("f.degYear")) + '">' +
        '<button type="button" class="icon-btn" data-rm="' + i + '" aria-label="' + KI.esc(KI.t("f.removeDeg")) + '" title="' + KI.esc(KI.t("f.removeDeg")) + '"' + (degs.length < 2 ? " disabled" : "") + ">" + KI.icon("trash") + "</button></div>";
    }).join("");
    KI.$("#add-deg").innerHTML = KI.icon("plus") + KI.esc(KI.t("f.addDeg"));
    KI.$("#add-deg").hidden = degs.length >= 6;
  }
  KI.$("#deg-rows").addEventListener("input", function (e) {
    var row = e.target.closest(".deg-row"), k = e.target.getAttribute("data-k");
    if (row && k) { degs[+row.getAttribute("data-i")][k] = e.target.value; preview(); }
  });
  KI.$("#deg-rows").addEventListener("click", function (e) {
    var b = e.target.closest("[data-rm]");
    if (b && degs.length > 1) { degs.splice(+b.getAttribute("data-rm"), 1); renderDegs(); preview(); }
  });
  KI.$("#add-deg").addEventListener("click", function () { degs.push({ level: "S3", field: "", year: "" }); renderDegs(); preview(); });

  /* ---------- tautan & pilihan ---------- */
  var PH = { linkedin: "https://www.linkedin.com/in/…", web: "https://…", profile: "https://…/staff/…", scholar: "https://scholar.google.com/citations?user=…", orcid: "https://orcid.org/0000-…", researchgate: "https://www.researchgate.net/profile/…", sinta: "https://sinta.kemdiktisaintek.go.id/authors/profile/…", other: "https://…" };
  function renderStatic() {
    var keep = {};
    E.LINKS.forEach(function (k) { var el = KI.$("#ln-" + k); if (el) keep[k] = el.value; });
    KI.$("#link-fields").innerHTML = E.LINKS.map(function (k) {
      return '<div class="field"><label for="ln-' + k + '">' + KI.esc(KI.t("ln." + k)) + '</label><input class="input" id="ln-' + k + '" data-link="' + k + '" type="url" inputmode="url" value="' + KI.esc(keep[k] || "") + '" placeholder="' + KI.esc(PH[k]) + '"></div>';
    }).join("");
    var sv = val("sector");
    KI.$("#sector").innerHTML = '<option value="">—</option>' + E.SEC.map(function (s) {
      return '<option value="' + s + '"' + (sv === s ? " selected" : "") + ">" + KI.esc(KI.t("sec." + s)) + "</option>";
    }).join("");
    KI.$$("[data-t]").forEach(function (el) { el.textContent = KI.t(el.getAttribute("data-t")); });
    renderDegs();
    renderButtons();
    if (editingId) KI.$("#edit-msg").innerHTML = '<p class="form-msg form-msg--info">' + KI.esc(KI.t("f.editing", { name: val("name") || editingId })) + "<br><small>" + KI.esc(KI.t("f.idTaken")) + "</small></p>";
  }

  /* ---------- kumpulkan & validasi ---------- */
  function collect() {
    var links = {};
    E.LINKS.forEach(function (k) { var v = val("ln-" + k); if (v) links[k] = v; });
    var inst = (KI.$('input[name="inst"]:checked') || {}).value || "tokyotech";
    var name = val("name");
    return {
      id: editingId || KI.slug(name || "alumni"),
      name: name, nameLocal: val("nameLocal"), title: val("title"), inst: inst, expat: KI.$("#expat").checked,
      start: val("start") ? +val("start") : null, end: val("end") ? +val("end") : null,
      degrees: degs.filter(function (d) { return d.field || d.year; }).map(function (d) { return { level: d.level, field: String(d.field || "").trim(), year: d.year ? +d.year : null }; }),
      lab: val("lab"), city: val("city"), sector: val("sector"), org: val("org"),
      expertise: val("expertise").split(",").map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 8),
      links: links, photo: val("photo"), note: val("note"),
      updated: new Date().toISOString().slice(0, 10)
    };
  }
  function validate(rec) {
    var bad = [];
    KI.$$(".field-error", form).forEach(function (el) { el.classList.remove("field-error"); });
    function mark(id, msg) { var el = KI.$("#" + id); if (el) el.classList.add("field-error"); bad.push(msg); }
    if (!rec.name) mark("name", KI.t("f.required"));
    if (!yearOk(val("start"))) mark("start", KI.t("f.invalidYear"));
    if (!yearOk(val("end"))) mark("end", KI.t("f.invalidYear"));
    if (rec.start && rec.end && rec.end < rec.start) mark("end", KI.t("f.yearOrder"));
    KI.$$('#deg-rows input[data-k="year"]').forEach(function (el) { if (!yearOk(el.value)) { el.classList.add("field-error"); bad.push(KI.t("f.invalidYear")); } });
    var anyYear = rec.start || rec.end || rec.degrees.some(function (d) { return d.year; });
    if (!anyYear) mark("end", KI.t("f.required"));
    if (!urlOk(rec.photo)) mark("photo", KI.t("f.invalidUrl"));
    var nLinks = 0;
    E.LINKS.forEach(function (k) { var v = rec.links[k]; if (v) { nLinks++; if (!urlOk(v)) mark("ln-" + k, KI.t("f.invalidUrl")); } });
    if (!nLinks) mark("ln-linkedin", KI.t("f.required"));
    var em = val("email");
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) mark("email", KI.t("f.required"));
    if (!KI.$("#consent").checked) { KI.$("#consent").closest(".check").classList.add("field-error"); bad.push(KI.t("f.consent")); }
    return bad;
  }
  function msg(kind, text) { KI.$("#form-msg").innerHTML = '<p class="form-msg form-msg--' + kind + '">' + KI.esc(text) + "</p>"; }

  /* ---------- pratinjau ---------- */
  function preview() {
    var rec = collect();
    KI.$("#note-count").textContent = val("note").length;
    if (!rec.name) { KI.$("#preview").innerHTML = '<p class="empty" style="padding:28px 16px">' + KI.esc(KI.t("f.previewEmpty")) + "</p>"; return; }
    var a = KI.sanitizeAlumnus(rec);
    if (a) KI.$("#preview").innerHTML = KI.alumniCard(a, { preview: true });
  }
  form.addEventListener("input", function (e) { if (!e.target.closest("#deg-rows")) preview(); });
  form.addEventListener("change", preview);

  /* ---------- pengiriman ---------- */
  function methods() {
    var m = [];
    if (KI.safeUrl(KI.cfg("appsScriptUrl", ""))) m.push("apps");
    if (KI.cfg("github.owner", "")) m.push("github");
    if (KI.cfg("contactEmail", "")) m.push("email");
    return m;
  }
  function renderButtons() {
    var m = methods();
    KI.$("#submit-row").innerHTML = m.map(function (k, i) {
      return '<button type="submit" class="btn' + (i ? " btn--outline" : "") + '" data-method="' + k + '">' + (k === "github" ? KI.icon("github") : k === "email" ? KI.icon("mail") : "") + KI.esc(KI.t("f.submit." + k)) + "</button>";
    }).join("") + '<button type="button" class="btn btn--ghost" id="copy-json">' + KI.icon("copy") + KI.esc(KI.t("f.copyJson")) + "</button>";
    var gn = KI.$("#github-note");
    gn.hidden = m.indexOf("github") < 0; gn.textContent = KI.t("f.githubNote");
    if (!m.length) msg("info", KI.t("f.noMethod"));
    KI.$("#copy-json").addEventListener("click", copyJson);
  }
  function payload(rec, withEmail) {
    var p = JSON.parse(JSON.stringify(rec));
    if (withEmail && val("email")) p.contact_email = val("email");
    p.consent = true; p.lang = KI.lang;
    return p;
  }
  function copyJson() {
    var rec = collect(), bad = validate(rec);
    if (bad.length) { msg("err", KI.t("f.fix") + " " + uniq(bad).join(" · ")); return; }
    var text = JSON.stringify(payload(rec, true), null, 2);
    var ok = function () { msg("ok", KI.t("f.copied")); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, function () { window.prompt("JSON", text); });
    else window.prompt("JSON", text);
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  var lastMethod = "";
  form.addEventListener("click", function (e) { var b = e.target.closest("[data-method]"); if (b) lastMethod = b.getAttribute("data-method"); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (val("website2")) return; /* jebakan bot */
    var rec = collect(), bad = validate(rec);
    if (bad.length) {
      msg("err", KI.t("f.fix") + " " + uniq(bad).join(" · "));
      var first = KI.$(".field-error", form); if (first) first.scrollIntoView({ block: "center" });
      return;
    }
    var m = lastMethod || methods()[0];
    if (!m) { msg("info", KI.t("f.noMethod")); return; }
    if (m === "apps") {
      msg("info", KI.t("f.sending"));
      fetch(KI.safeUrl(KI.cfg("appsScriptUrl")), { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload(rec, true)) })
        .then(function () { msg("ok", KI.t("f.ok.apps")); }, function () { msg("err", KI.t("f.err.send")); });
    } else if (m === "github") {
      var owner = KI.cfg("github.owner"), repo = KI.cfg("github.repo", "kuramae-indonesia");
      var body = "```json\n" + JSON.stringify(payload(rec, false), null, 2) + "\n```";
      var url = "https://github.com/" + encodeURIComponent(owner) + "/" + encodeURIComponent(repo) + "/issues/new?template=alumni.yml" +
        "&title=" + encodeURIComponent("[Alumni] " + rec.name) + "&payload=" + encodeURIComponent(body);
      window.open(url, "_blank", "noopener");
      msg("ok", KI.t("f.ok.github"));
    } else if (m === "email") {
      var subject = "[Kuramae-Indonesia] Data alumni: " + rec.name;
      var mail = "mailto:" + KI.cfg("contactEmail") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(JSON.stringify(payload(rec, true), null, 2));
      location.href = mail;
      msg("ok", KI.t("f.ok.email"));
    }
  });

  /* ---------- isi otomatis (?id=) ---------- */
  function prefill(a) {
    editingId = a.id;
    ["name", "nameLocal", "title", "lab", "city", "org", "photo"].forEach(function (k) { if (KI.$("#" + k)) KI.$("#" + k).value = a[k] || ""; });
    KI.$("#note").value = typeof a.note === "object" && a.note ? KI.L(a.note) : (a.note || "");
    KI.$("#start").value = a.start || ""; KI.$("#end").value = a.end || "";
    KI.$("#expat").checked = !!a.expat;
    var r = KI.$('input[name="inst"][value="' + a.inst + '"]'); if (r) r.checked = true;
    KI.$("#expertise").value = (a.expertise || []).join(", ");
    degs = (a.degrees && a.degrees.length ? a.degrees : [{ level: "S2" }]).map(function (d) { return { level: d.level || "S2", field: d.field || "", year: d.year || "" }; });
    renderStatic();
    E.LINKS.forEach(function (k) { if (a.links && a.links[k]) KI.$("#ln-" + k).value = a.links[k]; });
    KI.$("#sector").value = a.sector || "";
    renderStatic();
    preview();
  }

  document.addEventListener("ki:lang", function () { renderStatic(); preview(); });
  renderStatic(); preview();
  var qid = new URLSearchParams(location.search).get("id");
  if (qid) {
    var local = (KI.alumni || []).filter(function (a) { return a.id === qid; })[0];
    if (local) prefill(local);
    else KI.loadAlumni().then(function (r) { var a = r.list.filter(function (x) { return x.id === qid; })[0]; if (a) prefill(a); });
  }
})();
