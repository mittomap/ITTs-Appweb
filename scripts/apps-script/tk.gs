/* =========================================================
   Tài khoản học viên trên máy chủ (22/12/2026): đổi máy, mất máy vẫn vào được khóa đã mua và tiến độ.
   Chung dự án với mentor.gs: mentorRoute rẽ action bắt đầu bằng "mentor_tk_" sang đây. Phía app: src/js/dong-bo.js.

   Mỗi số điện thoại một dòng ở tab "Tai khoan": tên, lần lưu cuối, dữ liệu học (JSON của app, cắt thành nhiều ô vì một ô chỉ chứa 50.000 ký tự).
   Mật khẩu không gửi lên: app gửi dấu băm (SHA-256), máy chủ băm thêm lần nữa rồi mới lưu. Sai 10 lần trong một giờ thì khóa số đó một giờ.
   Hai máy cùng học: rev là số lần lưu. Máy gửi rev cũ thì nhận lại bản mới để tự gộp rồi gửi lại, không đè mất bài của nhau.
   Quản trị (key = MENTOR_KEY) đặt lại mật khẩu cho học viên quên: trong 24 giờ, lần đăng nhập đầu tiên đặt mật khẩu mới.
   Đây là bản chạy trước khi có hệ thống tài khoản thật (docs/04).
   ========================================================= */
var TK_TAB = 'Tai khoan', TK_CUT = 45000, TK_MAX = 6, TK_COL = 6;
var TK_HEAD = ['Số điện thoại', 'Họ tên', 'Tạo lúc', 'Lưu lần cuối', 'Khóa đang có', 'Thông tin (app đọc, đừng sửa)', 'Dữ liệu 1', 'Dữ liệu 2', 'Dữ liệu 3', 'Dữ liệu 4', 'Dữ liệu 5', 'Dữ liệu 6'];

function tkErr(e) { return { ok: false, error: e }; }
function tkPhone(v) { v = String(v || '').replace(/\D/g, ''); return /^0\d{9}$/.test(v) ? v : ''; }
function tkMark(v) { v = String(v || ''); return /^[a-f0-9]{64}$/.test(v) ? v : ''; }
function tkSheet() { return mqTab(TK_TAB, TK_HEAD); }
/* Tìm dòng của một số điện thoại. Cột A ghi "ĐT 09..." để Sheet không đổi thành số */
function tkFind(phone) {
  var sh = tkSheet(), f = sh.getRange('A:A').createTextFinder('ĐT ' + phone).matchEntireCell(true).findNext(); if (!f) return null;
  var r = sh.getRange(f.getRow(), 1, 1, TK_HEAD.length).getValues()[0], o; try { o = JSON.parse(r[TK_COL - 1]); } catch (e) { return null; }
  o._row = f.getRow(); o._data = r.slice(TK_COL).map(function (x) { return String(x).replace(/^~/, ''); }).join(''); return o;
}
function tkSave(o, data) {
  var sh = tkSheet(), meta = { phone: o.phone, name: o.name, h: o.h, at: o.at, up: o.up, rev: o.rev, reset: o.reset || 0 }, cells = [];
  /* Dấu ~ đầu ô: Sheet không hiểu nhầm thành công thức hay số */
  for (var i = 0; i < TK_MAX; i++) { var s = data.slice(i * TK_CUT, (i + 1) * TK_CUT); cells.push(s ? '~' + s : ''); }
  var row = ['ĐT ' + o.phone, mqTxt(o.name), mqTime(o.at), mqTime(o.up), mqTxt(o.what || ''), JSON.stringify(meta)].concat(cells);
  if (o._row) sh.getRange(o._row, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
function tkLockKey(phone) { return 'tk_sai_' + phone; }
function tkLocked(phone) { return +(CacheService.getScriptCache().get(tkLockKey(phone)) || 0) >= 10; }
function tkMiss(phone) { var c = CacheService.getScriptCache(), n = +(c.get(tkLockKey(phone)) || 0) + 1; c.put(tkLockKey(phone), String(n), 3600); return tkErr(n >= 10 ? 'lock' : 'pass'); }
/* Đúng mật khẩu, hoặc vừa được quản trị đặt lại trong 24 giờ (mật khẩu đang gõ thành mật khẩu mới: _moi) */
function tkOpen(o, pk) {
  var h = mqHash('tk|' + pk); if (o.h && o.h === h) return true;
  if (!o.h && o.reset && Date.now() - o.reset < 864e5) { o.h = h; o.reset = 0; o._moi = 1; return true; }
  return false;
}
function tkOut(o, rev) { return { ok: true, name: o.name, at: o.at, up: o.up, rev: o.rev, same: +rev === o.rev ? 1 : 0, data: +rev === o.rev ? '' : o._data }; }

/* Đọc nhanh, không giữ khóa. null: vừa được đặt lại mật khẩu, phải đi đường có khóa để ghi */
function tkQuick(p) {
  var phone = tkPhone(p.phone), pk = tkMark(p.pk), o; if (!phone || !pk) return tkErr('bad'); if (tkLocked(phone)) return tkErr('lock');
  o = tkFind(phone); if (!o) return tkErr('none'); if (!o.h) return null; return tkOpen(o, pk) ? tkOut(o, p.rev) : tkMiss(phone);
}

/* Gọi từ mentorRoute, đã giữ khóa ghi */
function tkRoute(p) {
  var act = String(p.action || '').replace(/^mentor_tk_/, ''), now = Date.now(), phone = tkPhone(p.phone), o;
  if (act === 'ping') return { ok: true, tk: 1 };
  if (act === 'reset') {
    if (!(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return tkErr('key'); }
    o = phone && tkFind(phone); if (!o) return tkErr('none');
    o.h = ''; o.reset = now; tkSave(o, o._data); CacheService.getScriptCache().remove(tkLockKey(phone)); SpreadsheetApp.flush(); return { ok: true, name: o.name };
  }
  var pk = tkMark(p.pk); if (!phone || !pk) return tkErr('bad');
  if (tkLocked(phone)) return tkErr('lock');
  o = tkFind(phone);
  if (act === 'get') { if (!o) return tkErr('none'); if (!tkOpen(o, pk)) return tkMiss(phone); if (o._moi) { tkSave(o, o._data); SpreadsheetApp.flush(); } return tkOut(o, p.rev); }
  if (act === 'up') {
    var data = String(p.data || ''); if (!data || data.length > TK_CUT * TK_MAX) return tkErr('big');
    try { JSON.parse(data); } catch (e) { return tkErr('bad'); }
    if (o) { if (!tkOpen(o, pk)) return tkMiss(phone); if (+p.rev !== o.rev) { var q = tkOut(o, -1); q.ok = false; q.error = 'old'; return q; } }
    else o = { phone: phone, h: mqHash('tk|' + pk), at: now, rev: 0 };
    o.name = String(p.name || o.name || '').replace(/[<>]/g, '').trim().slice(0, 80); o.what = String(p.what || '').replace(/[<>]/g, '').slice(0, 200); o.up = now; o.rev++;
    tkSave(o, data); SpreadsheetApp.flush(); return { ok: true, rev: o.rev };
  }
  if (!o) return tkErr('none'); if (!tkOpen(o, pk)) return tkMiss(phone);
  if (act === 'pass') { var nk = tkMark(p.nk); if (!nk) return tkErr('bad'); o.h = mqHash('tk|' + nk); o.reset = 0; tkSave(o, o._data); SpreadsheetApp.flush(); return { ok: true }; }
  return tkErr('action');
}
