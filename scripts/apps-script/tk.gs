/* =========================================================
   Tài khoản học viên trên máy chủ (22/12/2026): đổi máy, mất máy vẫn vào được khóa đã mua và tiến độ.
   Chung dự án với mentor.gs: mentorRoute rẽ action bắt đầu bằng "mentor_tk_" sang đây. Phía app: src/js/dong-bo.js.

   Mỗi số điện thoại một dòng ở tab "Tai khoan": tên, lần lưu cuối, dữ liệu học (JSON của app, cắt thành nhiều ô vì một ô chỉ chứa 50.000 ký tự).
   Mật khẩu không gửi lên: app gửi dấu băm (SHA-256), máy chủ băm thêm lần nữa rồi mới lưu. Sai 10 lần trong một giờ thì khóa số đó một giờ với máy lạ; máy đã từng vào đúng vẫn dùng bình thường.
   Hai máy cùng học: rev là số lần lưu. Máy gửi rev cũ thì nhận lại bản mới để tự gộp rồi gửi lại, không đè mất bài của nhau.
   Quản trị (key = MENTOR_KEY) cấp mật khẩu tạm 6 số cho học viên quên, dùng được 24 giờ. Dùng rồi thì mật khẩu cũ hết hiệu lực, app nhắc đổi mật khẩu.
   Đây là bản chạy trước khi có hệ thống tài khoản thật (docs/04).
   ========================================================= */
var TK_TAB = 'Tai khoan', TK_CUT = 45000, TK_MAX = 6, TK_COL = 6;
var TK_HEAD = ['Số điện thoại', 'Họ tên', 'Tạo lúc', 'Lưu lần cuối', 'Khóa đang có', 'Thông tin (app đọc, đừng sửa)', 'Dữ liệu 1', 'Dữ liệu 2', 'Dữ liệu 3', 'Dữ liệu 4', 'Dữ liệu 5', 'Dữ liệu 6'];

function ordTkStr(v, n) { return String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n); }
/* Cấp trước cho số chưa có tài khoản: nằm ở tab riêng, tạo tài khoản bằng số đó là nhận */
var TK_CHO = 'Cap cho tai khoan moi', TK_CHO_HEAD = ['Số điện thoại', 'Lúc', 'Dữ liệu (app đọc, đừng sửa)'];
function tkCho(phone, set) {
  var sh = mqTab(TK_CHO, TK_CHO_HEAD), f = sh.getRange('A:A').createTextFinder('ĐT ' + phone).matchEntireCell(true).findNext(), L = [];
  if (f) try { L = JSON.parse(sh.getRange(f.getRow(), 3, 1, 1).getValues()[0][0]) || []; } catch (e) { L = []; }
  if (set) { var row = ['ĐT ' + phone, mqTime(Date.now()), JSON.stringify(set)]; if (f) sh.getRange(f.getRow(), 1, 1, 3).setValues([row]); else if (set.length) sh.appendRow(row); return set; }
  return L;
}
function tkErr(e) { return { ok: false, error: e }; }
function tkPhone(v) { v = String(v || '').replace(/\D/g, ''); return /^0\d{9}$/.test(v) ? v : ''; }
function tkMark(v) { v = String(v || ''); return /^[a-f0-9]{64}$/.test(v) ? v : ''; }
function tkSheet() { return mqTab(TK_TAB, TK_HEAD); }
/* Tìm dòng của một số điện thoại. Cột A ghi "ĐT 09..." để Sheet không đổi thành số */
function tkFind(phone) {
  var sh = tkSheet(), f = sh.getRange('A:A').createTextFinder('ĐT ' + phone).matchEntireCell(true).findNext(); if (!f) return null;
  var r = sh.getRange(f.getRow(), 1, 1, TK_HEAD.length).getValues()[0], o; try { o = JSON.parse(r[TK_COL - 1]); } catch (e) { return null; }
  o._row = f.getRow(); o.what = String(r[4] || ''); o._data = r.slice(TK_COL).map(function (x) { return String(x).replace(/^~/, ''); }).join(''); return o;
}
function tkSave(o, data) {
  var sh = tkSheet(), meta = { phone: o.phone, name: o.name, h: o.h, at: o.at, up: o.up, rev: o.rev, reset: o.reset || 0, tmp: o.tmp || '', tam: o.tam || 0, devs: o.devs || [], cap: o.cap || [], mt: o.mt || { d: [], f: 0 } /* ngày Mentor đã dùng, câu hỏi thử đã gửi: chỉ mentor.gs mqDung ghi */ }, cells = [];
  /* Dấu ~ đầu ô: Sheet không hiểu nhầm thành công thức hay số */
  for (var i = 0; i < TK_MAX; i++) { var s = data.slice(i * TK_CUT, (i + 1) * TK_CUT); cells.push(s ? '~' + s : ''); }
  var row = ['ĐT ' + o.phone, mqTxt(o.name), mqTime(o.at), mqTime(o.up), mqTxt(o.what || ''), JSON.stringify(meta)].concat(cells);
  if (o._row) sh.getRange(o._row, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
function tkLockKey(phone) { return 'tk_sai_' + phone; }
function tkDev(v) { v = String(v || ''); return /^[a-z0-9]{8,40}$/.test(v) ? v : ''; }
function tkMiss(phone) { var c = CacheService.getScriptCache(), n = +(c.get(tkLockKey(phone)) || 0) + 1; c.put(tkLockKey(phone), String(n), 3600); return tkErr(n >= 10 ? 'lock' : 'pass'); }
/* Mở tài khoản: null là được, khác null là câu lỗi. o.h: mật khẩu đang dùng; o.tmp: mật khẩu tạm quản trị vừa cấp (dùng được 24 giờ, mật khẩu cũ vẫn dùng được tới lúc đó).
   Số đang bị khóa vì có người gõ sai: máy đã từng vào đúng (o.devs) vẫn mở được, để kẻ gõ bừa hay một máy cũ không chặn được người đang học */
function tkOpen(o, p) {
  var h = mqHash('tk|' + tkMark(p.pk)), dev = tkDev(p.dev), biet = dev && (o.devs || []).indexOf(dev) >= 0;
  if (+(CacheService.getScriptCache().get(tkLockKey(o.phone)) || 0) >= 10 && !biet) return tkErr('lock');
  if (o.tmp && o.tmp === h) { if (Date.now() - o.reset > 864e5) return tkErr('het'); o.h = h; o.tmp = ''; o.reset = 0; o.tam = Date.now(); o.devs = dev ? [dev] : []; o._moi = 1; return null; }
  if (o.h !== h) return tkMiss(o.phone);
  if (o.tam && !biet && Date.now() - o.tam > 3 * 864e5) return tkErr('het'); /* mật khẩu tạm chưa đổi sau 3 ngày: chỉ máy đang dùng còn vào được */
  /* Mỗi tài khoản tối đa 3 thiết bị (Điều khoản sử dụng). Người vừa đăng nhập (vao) thì thiết bị lâu không lưu bài nhất bị đẩy ra; máy bị đẩy ra tự đồng bộ thì nhận 'dev' và đăng xuất. App bản cũ không gửi dv: vẫn đọc, lưu được nhưng không chen vào danh sách */
  if (dev && !biet && p.dv === '1' && p.vao !== '1' && (o.devs || []).length >= 3) return tkErr('dev');
  if (dev && !biet && (p.vao === '1' || (o.devs || []).length < 3)) { o.devs = (o.devs || []).concat(dev).slice(-3); o._moi = 1; } return null;
}
function tkCapRa(o) { return (o.cap || []).map(function (c) { return { id: c.id, at: c.at, kt: c.kt, thang: c.thang, ngay: c.ngay, ly: c.ly }; }); }
function tkOut(o, rev) { return { ok: true, name: o.name, at: o.at, up: o.up, rev: o.rev, tam: o.tam ? 1 : 0, same: +rev === o.rev ? 1 : 0, cap: tkCapRa(o), data: +rev === o.rev ? '' : o._data }; }

/* Đọc nhanh, không giữ khóa. null: máy mới hoặc vừa dùng mật khẩu tạm, phải đi đường có khóa để ghi */
function tkQuick(p) {
  var phone = tkPhone(p.phone), o, e; if (!phone || !tkMark(p.pk)) return tkErr('bad');
  o = tkFind(phone); if (!o) return tkErr('none'); e = tkOpen(o, p); return e || (o._moi ? null : tkOut(o, p.rev));
}

/* Gọi từ mentorRoute, đã giữ khóa ghi */
function tkRoute(p) {
  var act = String(p.action || '').replace(/^mentor_tk_/, ''), now = Date.now(), phone = tkPhone(p.phone), o, e;
  if (act === 'ping') return { ok: true, tk: 1 };
  if (act === 'reset') {
    if (!(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return tkErr('key'); }
    o = phone && tkFind(phone); if (!o) return tkErr('none');
    /* Mật khẩu tạm 6 chữ số, app băm giống js/dong-bo.js (mark) */
    var tam = String(100000 + parseInt(mqHash(Utilities.getUuid()).slice(0, 8), 16) % 900000);
    var pk0 = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'itts-tk|' + phone + '|' + tam, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
    o.tmp = mqHash('tk|' + pk0); o.reset = now; tkSave(o, o._data); CacheService.getScriptCache().remove(tkLockKey(phone));
    if (typeof afiQuen === 'function') afiQuen(phone); SpreadsheetApp.flush(); return { ok: true, name: o.name, tam: tam };
  }
  /* Quản trị cấp khóa, ngày Mentor cho một số điện thoại (học 1-1 đóng tiền ngoài app, đền bù, học bổng). App của học viên tự nhận ở lần mở tiếp theo (js/dong-bo.js nhanCap), mỗi mã một lần.
     xem=1: chỉ trả tên và những lần đã cấp để quản trị đối chiếu trước khi bấm. id do trang quản trị sinh: bấm lại vì mạng chậm không thành hai lần cấp */
  if (act === 'cap') {
    if (!(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return tkErr('key'); }
    if (!phone) return tkErr('bad'); o = tkFind(phone); var C = o ? o.cap || [] : tkCho(phone), ghi = function (L) { if (o) { o.cap = L; tkSave(o, o._data); } else tkCho(phone, L); C = L; SpreadsheetApp.flush(); }, ra = function () { return { ok: true, co: o ? 1 : 0, name: o ? o.name : '', what: o ? o.what : '', cap: C }; };
    if (p.xem === '1') return ra();
    /* Thu lại lần cấp chưa tới máy học viên (gõ nhầm số). Học viên nhận rồi thì thôi */
    if (p.huy) { var hu = C.filter(function (c) { return c.id === String(p.huy); })[0]; if (hu && hu.nhan) return tkErr('nhan'); if (hu) ghi(C.filter(function (c) { return c !== hu; })); return ra(); }
    var cid = String(p.id || ''), kt = /^[A-Z0-9]{2,12}$/.test(p.kt || '') ? p.kt : '', th = Math.round(+p.thang || 0), ng = Math.round(+p.ngay || 0);
    if (!/^[a-z0-9]{8,24}$/.test(cid) || !(th >= 0 && th <= 36) || !(ng >= 0 && ng <= 60) || (!th && !ng) || (th && !kt)) return tkErr('bad');
    if (!C.some(function (c) { return c.id === cid; })) ghi(C.concat({ id: cid, at: now, kt: th ? kt : '', thang: th, ngay: ng, ly: ordTkStr(p.ly, 80), by: ordTkStr(p.by, 60) }).slice(-30));
    return ra();
  }
  if (!phone || !tkMark(p.pk)) return tkErr('bad');
  o = tkFind(phone);
  if (act === 'up') {
    var moiTao = 0;
    var data = String(p.data || ''); if (!data || data.length > TK_CUT * TK_MAX) return tkErr('big');
    try { JSON.parse(data); } catch (x) { return tkErr('bad'); }
    if (o) { if ((e = tkOpen(o, p))) return e; if (+p.rev !== o.rev) { var q = tkOut(o, -1); q.ok = false; q.error = 'old'; return q; } }
    else { o = { phone: phone, h: mqHash('tk|' + tkMark(p.pk)), at: now, rev: 0, devs: tkDev(p.dev) ? [tkDev(p.dev)] : [], cap: tkCho(phone) }; moiTao = o.cap.length; }
    var nh = String(p.nhan || '').split(','); (o.cap || []).forEach(function (c) { if (!c.nhan && nh.indexOf(c.id) >= 0) c.nhan = now; }); /* mã app đã nhận */
    o.name = String(p.name || o.name || '').replace(/[<>]/g, '').trim().slice(0, 80); o.what = String(p.what || '').replace(/[<>]/g, '').slice(0, 200); o.up = now; o.rev++;
    if (tkDev(p.dev) && o.devs && o.devs.indexOf(tkDev(p.dev)) >= 0) o.devs = o.devs.filter(function (x) { return x !== tkDev(p.dev); }).concat(tkDev(p.dev)); /* máy vừa lưu bài đứng cuối, máy lâu không dùng bị đẩy ra trước */
    tkSave(o, data); if (moiTao) tkCho(phone, []); SpreadsheetApp.flush(); return { ok: true, rev: o.rev, cap: tkCapRa(o) };
  }
  if (!o) return tkErr('none'); if ((e = tkOpen(o, p))) return e;
  if (act === 'get') { if (o._moi) { tkSave(o, o._data); SpreadsheetApp.flush(); } return tkOut(o, p.rev); }
  if (act === 'pass') { var nk = tkMark(p.nk); if (!nk) return tkErr('bad'); o.h = mqHash('tk|' + nk); o.tmp = ''; o.reset = 0; o.tam = 0; o.devs = tkDev(p.dev) ? [tkDev(p.dev)] : []; tkSave(o, o._data); SpreadsheetApp.flush(); return { ok: true }; }
  return tkErr('action');
}
