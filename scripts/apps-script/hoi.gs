/* Trợ lý bé: câu học viên hỏi mà thư viện chưa trả lời được. App gửi (đã che số điện thoại, email; không có tên), admin › Thư viện kiến thức trợ lý đọc để bổ sung câu trả lời.
   mentorRoute (mentor.gs) rẽ action mentor_hoi_... sang hoiRoute. Một tab Sheet "Tro ly chua biet", giữ 500 dòng mới nhất. */
var HOI_TAB = 'Tro ly chua biet';
var HOI_HEAD = ['Mã', 'Lúc', 'Câu hỏi', 'Vì sao', 'Người hỏi', 'Trang', 'Số lần', 'Dữ liệu (app đọc, đừng sửa)'];
var HOI_WHY = { khong: 'Không có câu trả lời', nguoi: 'Cần người xử lý', chon: 'Gợi ý chưa đúng', sai: 'Người hỏi báo chưa đúng' };
function hoiStr(v, n) { return String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n); }
function hoiSheet() { return mqTab(HOI_TAB, HOI_HEAD); }
function hoiRow(o) { return [o.id, mqTime(o.at), mqTxt(o.q), HOI_WHY[o.why] || o.why, o.who, mqTxt(o.page), o.n || 1, JSON.stringify(o)]; }
function hoiRoute(p) {
  var act = String(p.action || '').replace(/^mentor_hoi_/, ''), sh = hoiSheet(), o, i;
  if (act === 'add') {
    try { o = JSON.parse(String(p.o || '').slice(0, 2000)); } catch (e) { return { ok: false, error: 'data' }; }
    o = { id: hoiStr(o.id, 30).replace(/[^a-z0-9]/gi, ''), at: Date.now(), q: hoiStr(o.q, 300), why: HOI_WHY[o.why] ? o.why : 'khong', a: hoiStr(o.a, 120), who: o.who === 'Khách' ? 'Khách' : 'Học viên', page: hoiStr(o.page, 80), n: 1 };
    if (!o.id || !o.q) return { ok: false, error: 'data' };
    var L = mqRows(sh, HOI_HEAD.length), key = o.q.toLowerCase();
    /* Một phút nhận tối đa 30 câu: chặn gửi dồn làm đầy Sheet */
    if (L.slice(-30).length === 30 && o.at - L[L.length - 30].at < 60000) return { ok: true };
    for (i = L.length - 1; i >= 0; i--) if (String(L[i].q).toLowerCase() === key && L[i].why === o.why) { o = L[i]; o.n = (o.n || 1) + 1; o.at = Date.now(); var f = sh.getRange('A:A').createTextFinder(o.id).matchEntireCell(true).findNext(); if (f) { sh.getRange(f.getRow(), 1, 1, HOI_HEAD.length).setValues([hoiRow(o)]); return { ok: true }; } }
    sh.appendRow(hoiRow(o)); if (sh.getLastRow() > 501) sh.deleteRows(2, sh.getLastRow() - 501); return { ok: true };
  }
  if (!(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return { ok: false, error: 'key' }; }
  if (act === 'list') return { ok: true, list: mqRows(sh, HOI_HEAD.length).reverse().map(function (x) { return { id: x.id, at: x.at, q: x.q, why: x.why, a: x.a || '', who: x.who, page: x.page, n: x.n || 1 }; }) };
  if (act === 'del') { var c = sh.getRange('A:A').createTextFinder(hoiStr(p.id, 30)).matchEntireCell(true).findNext(); if (c && c.getRow() > 1) sh.deleteRow(c.getRow()); return { ok: true }; }
  return { ok: false, error: 'action' };
}
