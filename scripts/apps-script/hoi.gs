/* Trợ lý bé: câu học viên hỏi mà thư viện chưa trả lời được. App gửi (đã che số điện thoại, email; không có tên), admin › Thư viện kiến thức trợ lý đọc để bổ sung câu trả lời.
   mentorRoute (mentor.gs) rẽ action mentor_hoi_... sang hoiRoute. Một tab Sheet "Tro ly chua biet", giữ 500 dòng mới nhất. */
var HOI_TAB = 'Tro ly chua biet';
var HOI_HEAD = ['Mã', 'Lúc', 'Câu hỏi', 'Vì sao', 'Người hỏi', 'Trang', 'Số lần', 'Dữ liệu (app đọc, đừng sửa)'];
var HOI_WHY = { khong: 'Không có câu trả lời', nguoi: 'Cần người xử lý', chon: 'Gợi ý chưa đúng', sai: 'Người hỏi báo chưa đúng' };
function hoiStr(v, n) { return String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n); }
function hoiSheet() { return mqTab(HOI_TAB, HOI_HEAD); }
function hoiRow(o) { return [o.id, mqTime(o.at), mqTxt(o.q), HOI_WHY[o.why] || o.why, o.who, mqTxt(o.page), o.n || 1, JSON.stringify(o)]; }
/* Phản ánh lỗi nội dung học viên gửi từ app (nút Phản ánh): rpadd (học viên), rplist, rpset, rpdel (quản trị). Một tab Sheet "Phan anh", giữ 500 dòng mới nhất, trạng thái chung cho mọi máy.
   Chỗ mở lại nội dung (key, path, ed, link) lọc đúng dạng vì ai cũng gửi được tới đây. */
var RP_TAB = 'Phan anh';
var RP_HEAD = ['Mã', 'Lúc', 'Tên', 'Điện thoại', 'Vị trí', 'Loại', 'Mô tả', 'Trạng thái', 'Người xử lý', 'Dữ liệu (app đọc, đừng sửa)'];
var RP_ST = { 'new': 'Mới', doing: 'Đang xử lý', pub: 'Đã sửa, chờ xuất bản', fixed: 'Đã sửa', skip: 'Bỏ qua' };
function rpRow(o) { return [o.id, mqTime(o.at), mqTxt(o.name), o.phone ? "'" + o.phone : '', mqTxt(o.where + (o.q ? ' · Câu ' + o.q : '')), mqTxt(o.reason), mqTxt(o.text), RP_ST[o.status] || o.status, mqTxt(o.by || ''), JSON.stringify(o)]; }
function rpHash(v) { v = String(v || '').slice(0, 200); return /^#\/[\w\-\/.~%]*$/.test(v) ? v : ''; }
function rpRoute(act, p) {
  var sh = mqTab(RP_TAB, RP_HEAD), o, f;
  if (act === 'rpadd') {
    try { o = JSON.parse(String(p.o || '').slice(0, 4000)); } catch (e) { return { ok: false, error: 'data' }; }
    if (!o || typeof o !== 'object') return { ok: false, error: 'data' };
    var ph = hoiStr(o.phone, 15).replace(/\D/g, '');
    o = { id: hoiStr(o.id, 30).replace(/[^a-z0-9]/gi, ''), at: Date.now(), where: hoiStr(o.where, 200), key: /^[A-Z_0-9]{2,40}$/.test(String(o.key || '')) ? o.key : null,
      path: Array.isArray(o.path) ? o.path.slice(0, 12).map(function (x) { return typeof x === 'number' ? x : String(x).replace(/[^\w\-]/g, '').slice(0, 60); }) : null,
      link: rpHash(o.link), ed: rpHash(o.ed) || null, reason: hoiStr(o.reason, 80), q: hoiStr(o.q, 6), text: hoiStr(o.text, 600), status: 'new', name: hoiStr(o.name, 80), phone: /^0\d{9}$/.test(ph) ? ph : '' };
    if (!o.id || !o.where) return { ok: false, error: 'data' };
    var L = mqRows(sh, RP_HEAD.length);
    if (L.some(function (x) { return x.id === o.id; })) return { ok: true };
    /* Một phút nhận tối đa 30 phản ánh: chặn gửi dồn */
    if (L.length >= 30 && o.at - L[L.length - 30].at < 60000) return { ok: false, error: 'many' };
    sh.appendRow(rpRow(o)); if (sh.getLastRow() > 501) sh.deleteRows(2, sh.getLastRow() - 501); return { ok: true };
  }
  if (act === 'rplist') return { ok: true, list: mqRows(sh, RP_HEAD.length) };
  f = sh.getRange('A:A').createTextFinder(hoiStr(p.id, 30)).matchEntireCell(true).findNext(); if (!f || f.getRow() < 2) return { ok: false, error: 'id' };
  if (act === 'rpdel') { sh.deleteRow(f.getRow()); return { ok: true }; }
  o = mqRows(sh, RP_HEAD.length).filter(function (x) { return x.id === p.id; })[0]; if (!o || !RP_ST[p.st]) return { ok: false, error: 'data' };
  o.status = p.st; o.by = hoiStr(p.by, 60); o.doneAt = Date.now(); sh.getRange(f.getRow(), 1, 1, RP_HEAD.length).setValues([rpRow(o)]); return { ok: true, r: o };
}
function hoiRoute(p) {
  var act0 = String(p.action || '').replace(/^mentor_hoi_/, ''); if (act0 === 'rpadd') return rpRoute(act0, p);
  var act = act0, sh = hoiSheet(), o, i;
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
  if (/^rp(list|set|del)$/.test(act)) return rpRoute(act, p);
  if (act === 'list') return { ok: true, list: mqRows(sh, HOI_HEAD.length).reverse().map(function (x) { return { id: x.id, at: x.at, q: x.q, why: x.why, a: x.a || '', who: x.who, page: x.page, n: x.n || 1 }; }) };
  if (act === 'del') { var c = sh.getRange('A:A').createTextFinder(hoiStr(p.id, 30)).matchEntireCell(true).findNext(); if (c && c.getRow() > 1) sh.deleteRow(c.getRow()); return { ok: true }; }
  return { ok: false, error: 'action' };
}
