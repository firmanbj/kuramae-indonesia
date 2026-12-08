/**
 * Kuramae-Indonesia — backend formulir alumni & panel pengurus (Google Apps Script).
 *
 * Cara pakai (langkah lengkap: README.md, "Jalur B"):
 *  1. Buat Google Sheet baru (pakai akun Google asosiasi) → Extensions → Apps Script →
 *     tempel seluruh isi file ini → Save.
 *  2. Pilih fungsi "setup" di toolbar → Run → izinkan akses. Sheet "Submissions" dibuat,
 *     lengkap dengan dropdown status dan warna.
 *  3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *     Salin URL Web App (berakhiran /exec) ke data/config.js → appsScriptUrl.
 *     Setiap kali kode ini diubah: Deploy → Manage deployments → Edit → Version: New version.
 *
 * Moderasi (cara utama, tanpa login khusus):
 *  - Bagikan Sheet ke pengurus (Share → Editor). Kiriman baru masuk berstatus "pending".
 *  - Ganti status lewat dropdown: approved = tampil di direktori, rejected = tidak tampil.
 *  - Kolom nama, gelar, nama lokal, tempat kerja, kota, dan sektor boleh dikoreksi langsung;
 *    koreksi itu yang tampil di situs. Kolom lain hanya untuk dibaca (sumbernya kolom "json").
 *
 * Opsional: panel admin.html dengan Sign in with Google. Hanya aktif bila Script properties
 * GOOGLE_CLIENT_ID dan ADMIN_EMAILS diisi dan data/config.js → googleClientId diisi.
 *
 * Privasi: email kontak hanya dikirim ke pengurus yang lolos verifikasi, tidak pernah ke publik.
 */
var SHEET_NAME = "Submissions";
var HEADERS = ["received", "status", "id", "name", "json", "email", "lang", "decided_by", "decided_at", "note"];
var COL = { received: 1, status: 2, id: 3, name: 4, json: 5, email: 6, lang: 7, by: 8, at: 9, note: 10 };
var STATUSES = ["pending", "approved", "rejected"];

/* Kolom bantu yang mudah dibaca (setelah kolom 10). "edit" = koreksi pengurus dipakai di situs. */
var READ = [
  { h: "gelar_lengkap", k: "title", edit: true },
  { h: "nama_lokal", k: "nameLocal", edit: true },
  { h: "institusi", k: "inst" },
  { h: "tahun_masuk", k: "start" },
  { h: "tahun_keluar", k: "end" },
  { h: "jenjang_bidang", k: "degrees" },
  { h: "tempat_kerja", k: "org", edit: true },
  { h: "kota", k: "city", edit: true },
  { h: "sektor", k: "sector", edit: true },
  { h: "keahlian", k: "expertise" },
  { h: "tautan", k: "links" },
  { h: "catatan_alumni", k: "note" }
];
var READ_COL = HEADERS.length + 1;   // kolom pertama kolom bantu
var ALL_HEADERS = HEADERS.concat(READ.map(function (c) { return c.h; }));

function readable_(data) {
  return READ.map(function (c) {
    var v = data ? data[c.k] : "";
    if (c.k === "degrees") v = (v || []).map(function (d) { return [d.level, d.field, d.year].filter(function (x) { return x != null && x !== ""; }).join(" "); }).join("; ");
    else if (c.k === "expertise") v = (v || []).join(", ");
    else if (c.k === "links") v = Object.keys(v || {}).map(function (k) { return k + ": " + v[k]; }).join("\n");
    return cell_(v == null ? "" : v, 1000);
  });
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(ALL_HEADERS);
    format_(sh);
  } else if (sh.getLastColumn() < ALL_HEADERS.length) {
    sh.getRange(1, 1, 1, ALL_HEADERS.length).setValues([ALL_HEADERS]);   // sheet versi lama → tambah kolom
    format_(sh);
  }
  return sh;
}

/* Tampilan sheet: baris judul beku, dropdown status, warna status, kolom json disembunyikan. */
function format_(sh) {
  sh.setFrozenRows(1);
  sh.setFrozenColumns(COL.name);
  sh.getRange(1, 1, 1, ALL_HEADERS.length).setFontWeight("bold").setBackground("#e8ecf6");
  var status = sh.getRange(2, COL.status, sh.getMaxRows() - 1, 1);
  status.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  var colors = { pending: "#fff4c2", approved: "#d6f0dc", rejected: "#f6d5d1" };
  sh.setConditionalFormatRules(STATUSES.map(function (st) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(st).setBackground(colors[st]).setRanges([status]).build();
  }));
  sh.hideColumns(COL.json);
  sh.setColumnWidth(COL.name, 200);
}

/* Jalankan sekali dari editor Apps Script (pilih "setup" → Run). */
function setup() {
  var sh = sheet_();
  format_(sh);
  SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(sh);
}

/* Cegah formula injection: sel yang diawali = + - @ diperlakukan sebagai teks. */
function cell_(v, max) {
  var s = String(v == null ? "" : v).slice(0, max || 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function uncell_(v) { return String(v == null ? "" : v).replace(/^'/, ""); }

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var data;
  try { data = JSON.parse((e && e.postData && e.postData.contents) || "{}"); }
  catch (err) { return json_({ ok: false, error: "parse" }); }
  if (!data || typeof data !== "object") return json_({ ok: false, error: "parse" });
  if (data.action === "admin") return admin_(data);
  return submit_(data);
}

/* ---------- kiriman publik dari formulir ---------- */
function submit_(data) {
  if (data.website2) return json_({ ok: true });              // jebakan bot
  if (!data.name || data.consent !== true) return json_({ ok: false, error: "invalid" });
  var email = String(data.contact_email || "").slice(0, 120);
  delete data.contact_email;
  delete data.action;
  var payload = JSON.stringify(data);
  if (payload.length > 8000) return json_({ ok: false, error: "too large" });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([new Date(), "pending", cell_(data.id, 80), cell_(data.name, 120), cell_(payload, 8000), cell_(email, 120), cell_(data.lang, 5), "", "", ""].concat(readable_(data)));
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

/* ---------- direktori publik: hanya yang disetujui, tanpa email ---------- */
function doGet() {
  var rows = sheet_().getDataRange().getValues().slice(1);
  var out = [];
  rows.forEach(function (r) {
    if (String(r[COL.status - 1]).trim().toLowerCase() !== "approved") return;
    try {
      var o = JSON.parse(uncell_(r[COL.json - 1]));
      delete o.contact_email;
      delete o.consent;
      var nm = uncell_(r[COL.name - 1]).trim();
      if (nm) o.name = nm;                                     // koreksi nama di sheet
      if (String(r[READ_COL - 1 + 2] || "") !== "") {          // kolom bantu terisi (baris versi baru)
        READ.forEach(function (c, i) { if (c.edit) o[c.k] = uncell_(r[READ_COL - 1 + i]).trim(); });
      }
      out.push(o);
    } catch (err) { /* lewati baris rusak */ }
  });
  return json_(out);
}

/* ---------- panel pengurus ---------- */
function admin_(req) {
  var who = verify_(req.idToken);
  if (!who.ok) return json_({ ok: false, error: who.error, email: who.email || "" });
  if (req.op === "list") return json_({ ok: true, email: who.email, rows: list_() });
  if (req.op === "decide") return json_(decide_(req, who.email));
  return json_({ ok: false, error: "op" });
}

/* Verifikasi ID token Google (Sign in with Google) lewat endpoint tokeninfo resmi,
   lalu cocokkan email dengan ADMIN_EMAILS. Hasil yang valid di-cache maks. 5 menit. */
function verify_(token) {
  var props = PropertiesService.getScriptProperties();
  var clientId = String(props.getProperty("GOOGLE_CLIENT_ID") || "").trim();
  var admins = String(props.getProperty("ADMIN_EMAILS") || "").toLowerCase().split(/[\s,;]+/).filter(String);
  if (!clientId || !admins.length) return { ok: false, error: "config" };
  if (!token || typeof token !== "string" || token.length > 4096) return { ok: false, error: "auth" };

  var cache = CacheService.getScriptCache();
  var key = "tok_" + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token));
  var cached = cache.get(key), info;
  if (cached) {
    info = JSON.parse(cached);
  } else {
    var res = UrlFetchApp.fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(token), { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return { ok: false, error: "auth" };
    try { info = JSON.parse(res.getContentText()); } catch (err) { return { ok: false, error: "auth" }; }
  }
  var now = Math.floor(Date.now() / 1000);
  var issOk = info.iss === "accounts.google.com" || info.iss === "https://accounts.google.com";
  if (info.aud !== clientId || !issOk || String(info.email_verified) !== "true" || !(Number(info.exp) > now)) {
    return { ok: false, error: "auth" };
  }
  var email = String(info.email || "").toLowerCase();
  if (admins.indexOf(email) < 0) return { ok: false, error: "forbidden", email: email };
  if (!cached) {
    var keep = { aud: info.aud, iss: info.iss, email_verified: String(info.email_verified), exp: info.exp, email: email };
    cache.put(key, JSON.stringify(keep), Math.max(1, Math.min(300, Number(info.exp) - now)));
  }
  return { ok: true, email: email };
}

function list_() {
  var vals = sheet_().getDataRange().getValues(), out = [];
  for (var i = 1; i < vals.length; i++) {
    var r = vals[i], data = null;
    try { data = JSON.parse(uncell_(r[COL.json - 1])); delete data.consent; } catch (err) { data = null; }
    var st = String(r[COL.status - 1]).trim().toLowerCase();
    out.push({
      row: i + 1,
      received: r[COL.received - 1] instanceof Date ? r[COL.received - 1].toISOString() : String(r[COL.received - 1]),
      status: STATUSES.indexOf(st) >= 0 ? st : "pending",
      id: uncell_(r[COL.id - 1]),
      data: data,
      email: uncell_(r[COL.email - 1]),
      lang: uncell_(r[COL.lang - 1]),
      by: uncell_(r[COL.by - 1]),
      at: r[COL.at - 1] instanceof Date ? r[COL.at - 1].toISOString() : String(r[COL.at - 1] || ""),
      note: uncell_(r[COL.note - 1])
    });
  }
  return out.slice(-500);
}

/* Ubah status satu baris. "data" (opsional) = koreksi pengurus sebelum disetujui. */
function decide_(req, email) {
  var status = String(req.status || "");
  if (STATUSES.indexOf(status) < 0) return { ok: false, error: "status" };
  var row = parseInt(req.row, 10);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = sheet_();
    if (!(row >= 2 && row <= sh.getLastRow())) return { ok: false, error: "row" };
    var id = uncell_(sh.getRange(row, COL.id).getValue());
    if (id !== String(req.id || "")) return { ok: false, error: "conflict" };   // baris bergeser / sudah diubah
    if (req.data && typeof req.data === "object") {
      var fixed = req.data;
      delete fixed.contact_email;
      fixed.id = id;
      fixed.consent = true;
      var payload = JSON.stringify(fixed);
      if (payload.length > 8000) return { ok: false, error: "too large" };
      if (!fixed.name) return { ok: false, error: "invalid" };
      sh.getRange(row, COL.name).setValue(cell_(fixed.name, 120));
      sh.getRange(row, COL.json).setValue(cell_(payload, 8000));
      sh.getRange(row, READ_COL, 1, READ.length).setValues([readable_(fixed)]);
    }
    sh.getRange(row, COL.status).setValue(status);
    sh.getRange(row, COL.by, 1, 3).setValues([[cell_(email, 120), new Date(), cell_(req.note, 300)]]);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}
