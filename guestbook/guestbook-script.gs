/** @OnlyCurrentDoc  This script may only touch the one spreadsheet it lives in. */
/* Raquel's public guestbook. Paste into Google Sheets > Extensions > Apps Script.
   Every note is a row in the sheet, hidden from the website until you tick its "Show" box.
   Untick the box, or delete the row, to take a note down again. */
const SHEET = 'Notes';
function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let s = book.getSheetByName(SHEET);
  if (!s) { s = book.insertSheet(SHEET); s.appendRow(['Show', 'Time', 'Name', 'Note', 'ID']); }
  return s;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(v, max) {
  const t = String(v || '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t; // never let a note run as a spreadsheet formula
}
function doGet() {
  const s = sheet_(), last = s.getLastRow();
  const rows = last < 2 ? [] : s.getRange(2, 1, last - 1, 5).getValues();
  return json_({ notes: rows.filter(r => r[0] === true && r[3] !== '').slice(-40).reverse()
    .map(r => ({ n: String(r[2]), t: String(r[3]), id: String(r[4]) })) });   // only ticked notes ever leave the sheet
}
function doPost(e) {
  let d; try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, why: 'bad request' }); }
  const note = clean_(d.t, 160), name = clean_(d.n, 30);
  if (d.site || !note) return json_({ ok: false, why: 'empty' });              // "site" is a trap field for bots
  if (/https?:|www\.|\.(com|net|ru|xyz)\b/i.test(note + ' ' + name)) return json_({ ok: false, why: 'links' });
  const id = Utilities.getUuid(), lock = LockService.getScriptLock(); lock.waitLock(8000);
  try {
    const c = CacheService.getScriptCache(), n = Number(c.get('n') || 0);
    if (n >= 12) return json_({ ok: false, why: 'busy' });                      // at most 12 notes a minute
    c.put('n', String(n + 1), 60);
    const s = sheet_();
    s.appendRow([false, new Date(), name, note, id]);
    s.getRange(s.getLastRow(), 1).insertCheckboxes();
  } finally { lock.releaseLock(); }
  return json_({ ok: true, id: id });
}
