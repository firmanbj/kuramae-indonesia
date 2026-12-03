/**
 * Kuramae-Indonesia — penerima formulir data alumni (Google Apps Script).
 *
 * Cara pakai (ringkas, lihat README.md):
 *  1. Buat Google Sheet baru → Extensions → Apps Script → tempel seluruh isi file ini.
 *  2. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone.
 *  3. Salin URL Web App (berakhiran /exec) ke data/config.js → appsScriptUrl.
 *  4. Kiriman baru masuk ke sheet "Submissions" dengan status "pending".
 *     Ubah status menjadi "approved" agar tampil di situs, atau "rejected" untuk menolak.
 *
 * Privasi: kolom email hanya untuk pengurus dan TIDAK PERNAH dikirim balik ke situs.
 */
var SHEET_NAME = "Submissions";
var HEADERS = ["received", "status", "id", "name", "json", "email", "lang"];

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

/* Cegah formula injection: sel yang diawali = + - @ diperlakukan sebagai teks. */
function cell_(v, max) {
  var s = String(v == null ? "" : v).slice(0, max || 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (data.website2) return json_({ ok: true });            // jebakan bot
    if (!data.name || data.consent !== true) return json_({ ok: false, error: "invalid" });
    var email = String(data.contact_email || "").slice(0, 120);
    delete data.contact_email;
    var payload = JSON.stringify(data);
    if (payload.length > 8000) return json_({ ok: false, error: "too large" });
    sheet_().appendRow([new Date(), "pending", cell_(data.id, 80), cell_(data.name, 120), cell_(payload, 8000), cell_(email, 120), cell_(data.lang, 5)]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: "parse" });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  var rows = sheet_().getDataRange().getValues().slice(1);
  var out = [];
  rows.forEach(function (r) {
    if (String(r[1]).trim().toLowerCase() !== "approved") return;
    try {
      var raw = String(r[4]).replace(/^'/, "");
      var o = JSON.parse(raw);
      delete o.contact_email;
      delete o.consent;
      out.push(o);
    } catch (err) { /* lewati baris rusak */ }
  });
  return json_(out);
}
