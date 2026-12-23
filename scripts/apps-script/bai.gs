/* =========================================================
   Tài liệu thầy gửi, bài thầy giao cuối mỗi buổi (docs/luong/bai-nop.md): máy chủ chạy thử trên Google Apps Script, chung dự án với mentor.gs.
   mentorRoute (mentor.gs) chuyển mọi action bắt đầu bằng "mentor_bai_" sang đây: bnQuick chạy trước khi lấy khóa ghi, bnHandle chạy trong khóa.
   scripts/apps-script/sync.js tự đưa file này lên cùng mentor.gs.

   - Học viên (uid = mã máy của tài khoản, như Hỏi Mentor): my (xem bài của mình), recv (đã nhận tài liệu), send (nộp, nộp lại khi chưa chấm hoặc thầy cho nộp lại).
   - Người chấm (key = mật khẩu máy chủ của quản trị, hoặc token riêng của từng Mentor): list, grade; del (chỉ quản trị, xóa theo yêu cầu học viên). Token dùng thử hiện công khai nên KHÔNG xem được bài của học viên.
   - img: ảnh bài làm, chỉ người nộp hoặc người chấm lấy được.
   Dữ liệu: tab "Bai nop" (mỗi bài của mỗi người một dòng, nộp lại ghi đè), tab "Bai nop anh" (ảnh cắt khúc vì một ô chỉ chứa 50.000 ký tự).
   ========================================================= */
var BN_TAB = 'Bai nop', BN_TAB_I = 'Bai nop anh';
var BN_HEAD = ['Mã', 'Loại', 'Lúc', 'Học viên', 'Khóa', 'Buổi', 'Tên bài / tài liệu', 'Trạng thái', 'Điểm', 'Nhận xét', 'Người chấm', 'Dữ liệu (app đọc, đừng sửa)'];
var BN_CELL = 45000, BN_CELLS = 6, BN_IMGS = 3;
var BN_HEAD_I = ['Mã ảnh', 'Phần 1', 'Phần 2', 'Phần 3', 'Phần 4', 'Phần 5', 'Phần 6'];

function bnErr(e) { return { ok: false, error: e }; }
function bnStr(v, n) { return String(v == null ? '' : v).trim().slice(0, n); }
function bnKey(v) { v = String(v || ''); return /^[\w-]{1,40}$/.test(v) ? v : ''; }
function bnUrl(v) { v = bnStr(v, 500); return /^https?:\/\/[^\s"'<>]+$/i.test(v) ? v : ''; }
function bnId(k, owner, sid, x) { return k + mqHash('bn|' + owner + '|' + sid + '|' + x).slice(0, 18); }
function bnTab() { return mqTab(BN_TAB, BN_HEAD); }
function bnAll() { return mqRows(bnTab(), BN_HEAD.length); }
function bnFind(id) { var f = bnTab().getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext(); if (!f) return null; try { return JSON.parse(bnTab().getRange(f.getRow(), BN_HEAD.length, 1, 1).getValues()[0][0]); } catch (e) { return null; } }
function bnSt(x) { return x.k === 'd' ? 'Đã nhận' : x.again ? 'Cần nộp lại' : x.gat ? 'Đã chấm điểm' : 'Đã nộp'; }
function bnSave(x) {
  var sh = bnTab(), row = [x.id, x.k === 'd' ? 'Tài liệu' : 'Bài nộp', mqTime(x.at), mqTxt(x.name), x.cid, mqTxt(x.bt), mqTxt(x.tt), bnSt(x), x.sc == null ? '' : "'" + x.sc + '/' + x.max, mqTxt(x.note), mqTxt(x.by), JSON.stringify(x)];
  var f = sh.getRange('A:A').createTextFinder(x.id).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
function bnOut(x, all) { var o = JSON.parse(JSON.stringify(x)); if (all) o.who = String(o.owner).slice(0, 12); delete o.owner; return o; }
/* Người chấm: quản trị hoặc Mentor có token riêng */
function bnWho(p) { var w = mqWho(p, null); return w && !w.demo && !w.open ? w : null; }
/* Một tài khoản ghi tối đa 60 lần trong 6 giờ */
/* Mỗi máy 60 lượt trong 6 giờ. Máy chưa từng nộp: cả hệ thống 400 lượt mỗi giờ, để người lạ đổi mã máy liên tục không đổ đầy được danh sách chấm; học viên đã có bài thì không bị giới hạn chung chặn */
function bnFlood(owner) { var C = CacheService.getScriptCache(), g = 'bnall_' + Math.floor(Date.now() / 3600000), m = +C.get(g) || 0; if (m < 400) C.put(g, String(m + 1), 3700); else if (!bnAll().some(function (x) { return x.owner === owner; })) return true; var k = 'bn_' + owner.slice(0, 24), n = +C.get(k) || 0; if (n >= 60) return true; C.put(k, String(n + 1), 21600); return false; }

function bnImgDel(id) { var sh = mqTab(BN_TAB_I, BN_HEAD_I); for (var i = 0; i < BN_IMGS; i++) { var f = sh.getRange('A:A').createTextFinder(id + '-' + i).matchEntireCell(true).findNext(); if (f) sh.deleteRow(f.getRow()); } }
/* Xóa hẳn một bài hoặc lượt nhận tài liệu, kể cả ảnh */
function bnDel(x) { if (x.k === 't') bnImgDel(x.id); var sh = bnTab(), f = sh.getRange('A:A').createTextFinder(x.id).matchEntireCell(true).findNext(); if (f) sh.deleteRow(f.getRow()); }
/* Chính sách bảo mật trên web: giữ tối đa 12 tháng kể từ lần nộp cuối. Dọn lúc có người ghi, mỗi lượt tối đa 10 mục, hết việc thì 6 giờ sau mới xem lại */
var BN_KEEP = 365 * 86400000;
function bnClean(now) { var C = CacheService.getScriptCache(); if (C.get('bn_clean')) return; try { var L = bnAll().filter(function (x) { return x.at && now - x.at > BN_KEEP; }); L.slice(0, 10).forEach(bnDel); if (L.length <= 10) C.put('bn_clean', '1', 21600); } catch (e) { /* lượt sau dọn tiếp, không chặn việc nộp bài */ } }
function bnImgPut(id, list) {
  var sh = mqTab(BN_TAB_I, BN_HEAD_I);
  list.forEach(function (b, i) { var row = [id + '-' + i]; for (var j = 0; j < BN_CELLS; j++) { var c = b.substr(j * BN_CELL, BN_CELL); row.push(c ? '~' + c : ''); } sh.appendRow(row); }); /* ~ ở đầu: để Sheet không hiểu nhầm là công thức */
}
function bnImgGet(id, i) { var sh = mqTab(BN_TAB_I, BN_HEAD_I), f = sh.getRange('A:A').createTextFinder(id + '-' + i).matchEntireCell(true).findNext(); return f ? sh.getRange(f.getRow(), 2, 1, BN_CELLS).getValues()[0].map(function (c) { return String(c || '').slice(1); }).join('') : ''; }

/* Danh sách cho người chấm: LUÔN đủ bài chưa chấm; bài đã chấm và lượt nhận tài liệu thì lấy phần mới nhất, giới hạn riêng */
function bnList() { var A = bnAll(), w = function (x) { return x.k === 't' && !x.gat; }; return A.filter(w).concat(A.filter(function (x) { return x.k === 't' && !w(x); }).slice(-1500), A.filter(function (x) { return x.k === 'd'; }).slice(-1000)); }

/* Trước khi lấy khóa ghi: yêu cầu chỉ đọc và mật khẩu sai trả lời luôn, để không giữ khóa Hỏi Mentor đang dùng */
function bnQuick(p) {
  var act = String(p.action || '').replace(/^mentor_bai_/, '');
  if (act === 'ping') return { ok: true, bai: 1 };
  var has = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BN_TAB), owner = mqOwner(p.uid);
  if (/^(list|grade|del)$/.test(act)) { p.who = bnWho(p); if (!p.who) return bnErr('key'); if (act === 'list') return { ok: true, now: Date.now(), list: has ? bnList().map(function (x) { return bnOut(x, true); }) : [] }; return null; }
  if (act === 'img') {
    var id = String(p.id || ''), n = Math.max(0, Math.min(BN_IMGS - 1, +p.n || 0)), x = has && /^t[0-9a-f]{18}$/.test(id) ? bnFind(id) : null;
    if (!x || !(owner && x.owner === owner) && !bnWho(p)) return bnErr('key');
    return { ok: true, img: bnImgGet(id, n) };
  }
  if (!/^(my|recv|send)$/.test(act)) return bnErr('action');
  if (!owner) return bnErr('uid');
  if (act === 'my') return { ok: true, list: has ? bnAll().filter(function (y) { return y.owner === owner; }).map(function (y) { return bnOut(y); }) : [] };
  return null;
}
function bnHandle(p) { var r = bnRun(p); SpreadsheetApp.flush(); return r; }
function bnRun(p) {
  var act = String(p.action || '').replace(/^mentor_bai_/, ''), now = Date.now(), x, owner = mqOwner(p.uid);
  if (act === 'del') { /* học viên yêu cầu xóa: chỉ quản trị; all = mọi bài và lượt nhận của học viên đó */
    if (!p.who || !p.who.admin) return bnErr('key');
    var did = String(p.id || ''); if (!/^[td][0-9a-f]{18}$/.test(did)) return bnErr('Không tìm thấy bài này.');
    x = bnFind(did); if (!x) return { ok: true, ids: [did] };
    var L = p.all === '1' && x.owner ? bnAll().filter(function (y) { return y.owner === x.owner; }) : [x]; L.forEach(bnDel);
    return { ok: true, ids: L.map(function (y) { return y.id; }) };
  }
  if (act === 'grade') {
    if (!p.who) return bnErr('key');
    x = bnFind(String(p.id || '')); if (!x || x.k !== 't') return bnErr('Không tìm thấy bài này.');
    if (+p.at !== +x.at) return bnErr('new'); /* học viên vừa nộp lại: người chấm phải xem bản mới */
    if (String(p.gat || 0) !== String(x.gat || 0)) return bnErr('graded'); /* người khác vừa chấm: không đè lên nhau */
    var again = p.again === '1', max = Math.max(1, Math.min(1000, +p.max || 10)), sc = String(p.sc == null ? '' : p.sc).trim() === '' ? null : Math.round(+String(p.sc).replace(',', '.') * 100) / 100;
    if (sc != null && !(sc >= 0 && sc <= max)) return bnErr('Điểm phải từ 0 đến ' + max + '.');
    if (sc == null && !again) return bnErr('Nhập điểm trước khi lưu.');
    if (again && !bnStr(p.note, 3000)) return bnErr('Viết nhận xét để học viên biết cần sửa gì.');
    if (x.gat) x.old = (x.old || []).concat([{ sc: x.sc, max: x.max, note: x.note, by: x.by, gat: x.gat }]).slice(-3);
    x.sc = sc; x.max = max; x.note = bnStr(p.note, 3000); x.by = p.who.admin ? bnStr(p.by, 60) || 'The Tutors' : p.who.t.name; x.gat = now; x.again = again ? 1 : 0;
    bnSave(x); return { ok: true, x: bnOut(x, true) };
  }
  if (!owner) return bnErr('uid');
  var sid = bnKey(p.bsid || p.sid), cid = bnKey(p.cid), tid = bnKey(p.tid); if (!sid || !tid) return bnErr('Thiếu mã buổi hoặc mã bài.');
  if (bnFlood(owner)) return bnErr('Bạn thao tác hơi nhiều lần. Thử lại sau vài giờ nhé.');
  bnClean(now);
  var base = { owner: owner, name: bnStr(p.name, 60) || 'Học viên', cid: cid, sid: sid, bt: bnStr(p.bt, 120), tid: tid, tt: bnStr(p.tt, 160), at: now }; if (p.demo === '1') base.demo = 1; /* tài khoản mẫu */
  if (act === 'recv') {
    x = bnFind(bnId('d', owner, sid, tid)); if (x) return { ok: true, x: bnOut(x) };
    base.id = bnId('d', owner, sid, tid); base.k = 'd'; bnSave(base); return { ok: true, x: bnOut(base) };
  }
  if (act === 'send') {
    var old = bnFind(bnId('t', owner, sid, tid)); if (old && old.gat && !old.again) return { ok: false, error: 'done', x: bnOut(old) };
    var text = bnStr(p.text, 8000), link = bnUrl(p.link), imgs = mqJson(p.imgs, BN_IMGS * BN_CELL * BN_CELLS + 100) || [];
    if (p.link && !link) return bnErr('Link chưa đúng, cần bắt đầu bằng https://');
    if (!Array.isArray(imgs) || imgs.length > BN_IMGS || imgs.some(function (b) { return typeof b !== 'string' || b.length > BN_CELL * BN_CELLS || !/^[A-Za-z0-9+\/=]+$/.test(b); })) return bnErr('Ảnh không đọc được, bạn chọn lại ảnh nhé.');
    var keep = p.keep === '1' && old ? old.img || 0 : 0; /* nộp lại mà giữ nguyên ảnh cũ */
    if (!text && !link && !imgs.length && !keep) return bnErr('Bài đang trống.');
    base.id = bnId('t', owner, sid, tid); base.k = 't'; base.text = text; base.de = bnStr(p.de, 1500); /* đề bài lúc nộp: người chấm luôn thấy đề, kể cả khi đề đã đổi hoặc chưa có trong bản app của họ */ base.link = link; base.img = imgs.length || keep; base.n = (old ? old.n || 1 : 0) + 1;
    if (old && old.gat) base.old = (old.old || []).map(function (o) { delete o.text; delete o.link; return o; }).concat([{ sc: old.sc, max: old.max, note: old.note, by: old.by, gat: old.gat, text: old.text, link: old.link }]).slice(-3); else if (old && old.old) base.old = old.old;
    if (old && !keep) bnImgDel(base.id); if (imgs.length) bnImgPut(base.id, imgs);
    bnSave(base); return { ok: true, x: bnOut(base) };
  }
  return bnErr('action');
}
