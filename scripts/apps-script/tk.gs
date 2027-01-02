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
function tkPhone(v) { v = String(v || '').replace(/\D/g, ''); return /^0\d{9}$/.test(v) && v !== '0000000000' /* số giữ chỗ của tên đăng nhập admin (nv.gs NV_QT), không phải học viên */ ? v : ''; }
function tkMark(v) { v = String(v || ''); return /^[a-f0-9]{64}$/.test(v) ? v : ''; }
function tkSheet() { return mqTab(TK_TAB, TK_HEAD); }
/* Tìm dòng của một số điện thoại. Cột A ghi "ĐT 09..." để Sheet không đổi thành số */
function tkFind(phone) {
  var sh = tkSheet(), f = sh.getRange('A:A').createTextFinder('ĐT ' + phone).matchEntireCell(true).findNext(); if (!f) return null;
  var r = sh.getRange(f.getRow(), 1, 1, TK_HEAD.length).getValues()[0], o; try { o = JSON.parse(r[TK_COL - 1]); } catch (e) { return null; }
  o._row = f.getRow(); o.what = String(r[4] || ''); o._data = r.slice(TK_COL).map(function (x) { return String(x).replace(/^~/, ''); }).join(''); return o;
}
function tkSave(o, data) {
  var sh = tkSheet(), meta = { phone: o.phone, name: o.name, h: o.h, at: o.at, up: o.up, rev: o.rev, reset: o.reset || 0, tmp: o.tmp || '', tam: o.tam || 0, devs: o.devs || [], cap: o.cap || [], mt: o.mt || { d: [], f: 0 } /* ngày Mentor đã dùng, câu hỏi thử đã gửi: chỉ mentor.gs mqDung ghi */, khoa: o.khoa || '' /* tạm khóa: { at, ly, by }, chỉ act khoa ghi */, tv: o.tv || '' /* mã nhân viên tư vấn đang phụ trách, chỉ nv.gs ghi */, nv: o.nv || 0 /* tài khoản tạo cho nhân viên, chưa học trên app: trang Học viên không kể */ }, cells = [];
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
  if (o.khoa && (o.h === h || o.tmp === h)) return { ok: false, error: 'khoa', ly: o.khoa.ly }; /* trung tâm tạm khóa: gõ đúng mật khẩu mới được báo lý do */
  if (o.tmp && o.tmp === h) { if (Date.now() - o.reset > 864e5) return tkErr('het'); o.h = h; o.tmp = ''; o.reset = 0; o.tam = Date.now(); o.devs = dev ? [dev] : []; o._moi = 1; return null; }
  if (o.h !== h) return tkMiss(o.phone);
  if (o.tam && !biet && Date.now() - o.tam > 3 * 864e5) return tkErr('het'); /* mật khẩu tạm chưa đổi sau 3 ngày: chỉ máy đang dùng còn vào được */
  /* Mỗi tài khoản tối đa 3 thiết bị (Điều khoản sử dụng). Người vừa đăng nhập (vao) thì thiết bị lâu không lưu bài nhất bị đẩy ra; máy bị đẩy ra tự đồng bộ thì nhận 'dev' và đăng xuất. App bản cũ không gửi dv: vẫn đọc, lưu được nhưng không chen vào danh sách */
  if (dev && !biet && p.dv === '1' && p.vao !== '1' && (o.devs || []).length >= 3) return tkErr('dev');
  if (dev && !biet && (p.vao === '1' || (o.devs || []).length < 3)) { o.devs = (o.devs || []).concat(dev).slice(-3); o._moi = 1; } return null;
}
/* thu: lệnh thu hồi { loai: 'app' | 'mentor', kt }. thang, ngay của lệnh này là 0 nên app bản cũ bỏ qua, không hiểu nhầm thành cấp thêm */
function tkCapRa(o) { return (o.cap || []).map(function (c) { var r = { id: c.id, at: c.at, kt: c.kt, thang: c.thang, ngay: c.ngay, ly: c.ly }; if (c.mm) r.mm = c.mm; /* tháng Mentor, chỉ lần cấp từ mã giới thiệu (ma.gs) */ if (c.thu) r.thu = c.thu; return r; }); }
/* Giữ 60 lần gần nhất và mọi lần app chưa nhận */
function tkCapGon(L) { return L.filter(function (c, i) { return !c.nhan || (c.thu && c.thu.loai === 'mentor') /* mốc tính quyền Mentor */ || i >= L.length - 60; }); }
function tkAdmOk(key) { return typeof afiAdminOk === 'function' ? afiAdminOk(key) : mqProp('MENTOR_KEY').length >= 8 && String(key || '') === mqProp('MENTOR_KEY'); }
function tkOut(o, rev) { return { ok: true, name: o.name, at: o.at, up: o.up, rev: o.rev, tam: o.tam ? 1 : 0, same: +rev === o.rev ? 1 : 0, cap: tkCapRa(o), data: +rev === o.rev ? '' : o._data }; }

/* Đọc nhanh, không giữ khóa. null: máy mới hoặc vừa dùng mật khẩu tạm, phải đi đường có khóa để ghi */
function tkQuick(p) {
  var phone = tkPhone(p.phone), o, e; if (!phone || !tkMark(p.pk)) return tkErr('bad');
  o = tkFind(phone); if (!o) return tkErr('none'); e = tkOpen(o, p); return e || (o._moi ? null : tkOut(o, p.rev));
}

/* ---------- Trang Học viên ở admin (src/admin/hoc-vien.js): chỉ đọc, không giữ khóa ghi. Cùng câu trả lời với next/lib/may-chu/hoc-vien.ts ---------- */
/* Đang có gói (co), đã hết hạn (het), chưa có gói (chua): đọc từ câu app gửi ở lần lưu gần nhất, vd "Gói VSTEP và APTIS đến 30/06/2027; Mentor 3 ngày" */
function tkTinh(what, nay, luu) {
  if (!what) return 'chua'; var D = what.match(/\d{2}\/\d{2}\/\d{4}/g) || [], m = /Mentor \d+ ngày/.test(what); if (!D.length && !m) return 'cu'; /* app bản cũ gửi tên khóa không kèm ngày: chưa rõ hạn */
  return m && Date.now() - luu < 184 * 864e5 /* ngày Mentor dùng trong 6 tháng */ || D.some(function (d) { return d.slice(6) + '-' + d.slice(3, 5) + '-' + d.slice(0, 2) >= nay; }) ? 'co' : 'het';
}
function tkBoDau(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
/* Sale chỉ thấy học viên mình phụ trách; Leader tư vấn thấy cả nhóm và học viên chưa ai phụ trách ('-'). nvTv do nv.gs đặt */
function tkDuoc(p) { var TV = {}, thay = String(p.nvTv || '').split(','); if (p.nvTv && typeof nvDs === 'function') nvDs().forEach(function (e) { TV[e.id] = e; }); return function (o) { return !p.nvTv || thay.indexOf(TV[o.tv] ? o.tv : '-') >= 0; }; }
/* Hồ sơ đăng ký thi đi theo số điện thoại trong hồ sơ: số chưa có tài khoản thì chỉ Leader thấy */
function tkLocSo(p) {
  if (!p.nvTv) return function () { return true; }; var sh = tkSheet(), n = sh.getLastRow() - 1, T = {}, duoc = tkDuoc(p), ld = String(p.nvTv).split(',').indexOf('-') >= 0;
  (n > 0 ? sh.getRange(2, TK_COL, n, 1).getValues() : []).forEach(function (r) { try { var o = JSON.parse(r[0]); T[o.phone] = o; } catch (x) { /* dòng hỏng: bỏ qua */ } });
  return function (so) { var o = T[String(so || '').replace(/\D/g, '')]; return !o || o.nv ? ld : duoc(o); };
}
function tkDoc(p) {
  if (!tkAdmOk(p.key)) { Utilities.sleep(1200); return tkErr('key'); }
  var TV = {}, duoc = tkDuoc(p); if (typeof nvDs === 'function') nvDs().forEach(function (e) { TV[e.id] = e; });
  if (String(p.action) === 'mentor_tk_xem') { if (p.nvTv) { var o0 = tkFind(tkPhone(p.phone)); if (!o0 || o0.nv || !duoc(o0)) return tkErr('quyen'); } return tkXem(tkPhone(p.phone)); }
  var sh = tkSheet(), n = sh.getLastRow() - 1, nay = mqDay(Date.now()), q = tkBoDau(p.q).trim(), so = q.replace(/\D/g, ''), tu = Math.max(0, parseInt(p.tu, 10) || 0), dem = { tat: 0, co: 0, het: 0, chua: 0, cu: 0, khoa: 0 };
  var L = (n > 0 ? sh.getRange(2, 1, n, TK_COL).getValues() : []).reduce(function (R, r) {
    var o; try { o = JSON.parse(r[TK_COL - 1]); } catch (e) { return R; } if (o.nv || !duoc(o)) return R;
    var ten = tkBoDau(o.name), cho = (o.cap || []).filter(function (c) { return !c.nhan; }).length, w = String(r[4] || '');
    if (q && !(so.length >= 3 && so.length === q.replace(/[\s.+-]/g, '').length ? o.phone.indexOf(so.replace(/^84(?=\d{9}$)/, '0')) >= 0 : ten.indexOf(q) >= 0)) return R;
    var x = { sdt: o.phone, ten: o.name || '', tao: +o.at || 0, luu: +o.up || 0, what: w, tt: tkTinh(w, nay, +o.up || 0), khoa: o.khoa ? 1 : 0, cho: cho, tv: TV[o.tv] ? o.tv : '', tvTen: TV[o.tv] ? TV[o.tv].ten || '' : '' };
    dem.tat++; dem[x.tt]++; if (x.khoa) dem.khoa++; R.push(x); return R;
  }, []).filter(function (x) { return !dem.hasOwnProperty(p.loc) || p.loc === 'tat' || (p.loc === 'khoa' ? x.khoa : x.tt === p.loc); }).sort(function (a, b) { return b.luu - a.luu; });
  return { ok: true, dem: dem, tong: L.length, ds: L.slice(tu, tu + 50) };
}
/* Phần học cần cho trang Học viên, cắt từ dữ liệu app lưu lên. Gói nén { v, z }: gzip rồi base64 (dong-bo.js nen) */
function tkHoc(data) {
  var D = {}; try { D = JSON.parse(data || '{}') || {}; if (D.z) D = JSON.parse(Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(D.z), 'application/x-gzip')).getDataAsString()) || {}; } catch (e) { return null; }
  var a = {}; try { a = JSON.parse((D.k || {})['itts-app-v1'] || '{}') || {}; } catch (e) { return null; }
  var B = a.lessons || {}, N = Object.keys(a.activity || {}).filter(function (d) { return +a.activity[d] > 0; }).sort();
  return { account: a.account || null, mentor: a.mentor || null, afi: a.afi || null, orders: a.orders || [], xong: Object.keys(B).filter(function (k) { return B[k] && B[k].done; }).length, hoc: N.length ? N[N.length - 1] : '', lo: tkLo(a, (D.k || {})['itts-goal']) };
}
/* Phần lộ trình, tiến độ: đúng những khóa mà hàm của app cần để tự tính (src/admin/hoc-vien.js loTrinh). Không gửi thông tin cá nhân, không gửi bài viết, câu trả lời. Cùng danh sách với LO ở next/lib/may-chu/hoc-vien.ts */
var TK_LO = { profile: ['goals', 'target', 'targetScore', 'starts', 'focus', 'examDate', 'doiTocDo', 'doiTocDoV'], plan: ['mins', 'wd'] }, TK_LO_BAI = ['done', 'did', 'last', 'parts'], TK_LO_GOAL = ['exam', 'goal', 'hpd', 'now', 'tested', 'tk', 'gf'];
function tkLay(o, F) { var r = {}; F.forEach(function (f) { if (o && o[f] != null) r[f] = o[f]; }); return r; }
function tkLo(a, goal) {
  var B = a.lessons || {}, L = { lessons: {}, lastLesson: a.lastLesson || null, openSes: a.openSes || null, goal: null, pace: { s: ((a.pace || {}).s || []).filter(function (s) { return /^l:/.test(s.k) && !s.rd && s.d != null && !s.dx; }).map(function (s) { return { k: s.k, d: s.d, at: s.at }; }) }, tests: (a.tests || []).map(function (t) { return { id: t.id, title: t.title, skill: t.skill, score10: t.score10, date: t.date }; }) };
  Object.keys(TK_LO).forEach(function (k) { L[k] = tkLay(a[k], TK_LO[k]); }); Object.keys(B).forEach(function (k) { L.lessons[k] = tkLay(B[k], TK_LO_BAI); });
  try { var g = JSON.parse(goal || 'null'); L.goal = g ? tkLay(g, TK_LO_GOAL) : null; } catch (e) { /* bỏ qua */ }
  return L;
}
function tkXem(phone) {
  if (!phone) return tkErr('bad'); var o = tkFind(phone);
  var don = typeof ordRows === 'function' ? ordRows().filter(function (x) { return (x.acc || x.phone) === phone; }).map(ordAdm).sort(function (a, b) { return b.at - a.at; }).slice(0, 50) : [];
  if (!o) return { ok: true, co: 0, sdt: phone, cap: tkCho(phone), don: don };
  var tv = o.tv && typeof nvDs === 'function' ? nvDs().filter(function (e) { return e.id === o.tv; })[0] : null, bu = mqRows(mqTab(MQ_TAB_C, MQ_HEAD_C), MQ_HEAD_C.length).filter(function (c) { return c.acc === phone; }).map(function (c) { return { n: +c.n || 0, at: +c.at || 0 }; });
  return { ok: true, co: 1, sdt: phone, ten: o.name || '', tao: +o.at || 0, luu: +o.up || 0, what: o.what, khoa: o.khoa || null, may: (o.devs || []).length, cap: o.cap || [], don: don, bu: bu, tv: tv ? o.tv : '', tvTen: tv ? tv.ten || '' : '', hoc: tkHoc(o._data) };
}

/* Gọi từ mentorRoute, đã giữ khóa ghi */
function tkRoute(p) {
  var act = String(p.action || '').replace(/^mentor_tk_/, ''), now = Date.now(), phone = tkPhone(p.phone), o, e;
  if (act === 'ping') return { ok: true, tk: 1 };
  if (act === 'maghi') return typeof maGhi === 'function' ? maGhi(p) : tkErr('action');
  if (act === 'reset') {
    if (!(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return tkErr('key'); }
    o = phone && tkFind(phone); if (!o) return tkErr('none'); if (typeof nvLa === 'function' && nvLa(phone)) return tkErr('nv'); /* mật khẩu của nhân viên cấp ở trang Nhân viên */
    /* Mật khẩu tạm 6 chữ số, app băm giống js/dong-bo.js (mark) */
    var tam = String(100000 + parseInt(mqHash(Utilities.getUuid()).slice(0, 8), 16) % 900000);
    var pk0 = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'itts-tk|' + phone + '|' + tam, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
    o.tmp = mqHash('tk|' + pk0); o.reset = now; tkSave(o, o._data); CacheService.getScriptCache().remove(tkLockKey(phone));
    if (typeof afiQuen === 'function') afiQuen(phone); SpreadsheetApp.flush(); return { ok: true, name: o.name, tam: tam };
  }
  /* Quản trị cấp khóa, ngày Mentor cho một số điện thoại (học 1-1 đóng tiền ngoài app, đền bù, học bổng). App của học viên tự nhận ở lần mở tiếp theo (js/dong-bo.js nhanCap), mỗi mã một lần.
     thu=app (kèm kt) hoặc thu=mentor: thu hồi, tức đóng hẳn gói đó từ lúc này (cần lý do). Đi cùng đường với lần cấp, có hiệu lực khi app của học viên mở và có mạng; riêng gặp Mentor, hỏi Mentor thì máy chủ chặn ngay.
     xem=1: chỉ trả tên và những lần đã cấp để quản trị đối chiếu trước khi bấm. id do trang quản trị sinh: bấm lại vì mạng chậm không thành hai lần cấp */
  if (act === 'cap') {
    if (!(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return tkErr('key'); }
    if (!phone) return tkErr('bad'); o = tkFind(phone); var C = o ? o.cap || [] : tkCho(phone), ghi = function (L) { if (o) { o.cap = L; tkSave(o, o._data); } else tkCho(phone, L); C = L; SpreadsheetApp.flush(); }, ra = function () { return { ok: true, co: o ? 1 : 0, name: o ? o.name : '', what: o ? o.what : '', cap: C }; };
    if (p.xem === '1') return ra();
    /* Thu lại lần cấp chưa tới máy học viên (gõ nhầm số). Học viên nhận rồi thì thôi */
    if (p.huy) { var hu = C.filter(function (c) { return c.id === String(p.huy); })[0]; if (hu && hu.nhan) return tkErr('nhan'); if (hu) { ghi(C.filter(function (c) { return c !== hu; })); maTra(hu.id, phone); } return ra(); }
    var cid = String(p.id || ''), kt = /^[A-Z0-9]{2,12}$/.test(p.kt || '') ? p.kt : '', thu = /^(app|mentor)$/.test(p.thu || '') ? p.thu : '', ly = ordTkStr(p.ly, 80), th = Math.round(+p.thang || 0), ng = Math.round(+p.ngay || 0);
    if (!/^[a-z0-9]{8,24}$/.test(cid) || !(th >= 0 && th <= 36) || !(ng >= 0 && ng <= 60) || (thu ? th || ng || !ly || (thu === 'app' && !kt) : (!th && !ng) || (th && !kt))) return tkErr('bad'); if (thu && !o) return tkErr('none');
    if (!C.some(function (c) { return c.id === cid; })) { var g = { id: cid, at: now, kt: th ? kt : '', thang: th, ngay: ng, ly: ly, by: ordTkStr(p.by, 60) }; if (thu) g.thu = { loai: thu, kt: thu === 'app' ? kt : '' }; ghi(tkCapGon(C.concat(g))); }
    return ra();
  }
  /* Tạm khóa, mở khóa đăng nhập. Dữ liệu học, gói đã mua giữ nguyên */
  if (act === 'khoa') {
    if (!tkAdmOk(p.key)) { Utilities.sleep(1200); return tkErr('key'); }
    if (!phone) return tkErr('bad'); o = tkFind(phone); if (!o) return tkErr('none'); if (p.mo !== '1' && typeof nvLa === 'function' && nvLa(phone)) return tkErr('nv'); /* nhân viên thì khóa ở trang Nhân viên, có kiểm cấp trên */ var kl = ordTkStr(p.ly, 160); if (p.mo !== '1' && !kl) return tkErr('bad');
    o.khoa = p.mo === '1' ? '' : { at: now, ly: kl, by: ordTkStr(p.by, 60) }; tkSave(o, o._data); SpreadsheetApp.flush(); return { ok: true, khoa: o.khoa || null };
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
    if (!(typeof nvLa === 'function' && nvLa(phone))) /* tên nhân viên sửa ở trang Nhân viên */ o.name = String(p.name || o.name || '').replace(/[<>]/g, '').trim().slice(0, 80); o.what = String(p.what || '').replace(/[<>]/g, '').slice(0, 200); o.up = now; o.rev++; o.nv = 0;
    if (tkDev(p.dev) && o.devs && o.devs.indexOf(tkDev(p.dev)) >= 0) o.devs = o.devs.filter(function (x) { return x !== tkDev(p.dev); }).concat(tkDev(p.dev)); /* máy vừa lưu bài đứng cuối, máy lâu không dùng bị đẩy ra trước */
    tkSave(o, data); if (moiTao) tkCho(phone, []); SpreadsheetApp.flush(); return { ok: true, rev: o.rev, cap: tkCapRa(o) };
  }
  if (!o) return tkErr('none'); if ((e = tkOpen(o, p))) return e;
  if (act === 'get') { if (o._moi) { tkSave(o, o._data); SpreadsheetApp.flush(); } return tkOut(o, p.rev); }
  /* Mã giới thiệu (ma.gs): app gửi ngay sau khi tài khoản đã lên máy chủ */
  if (act === 'ma') return typeof maNhan === 'function' ? maNhan(p, o) : tkErr('action');
  if (act === 'pass') { var nk = tkMark(p.nk); if (!nk) return tkErr('bad'); o.h = mqHash('tk|' + nk); o.tmp = ''; o.reset = 0; o.tam = 0; o.devs = tkDev(p.dev) ? [tkDev(p.dev)] : []; tkSave(o, o._data); SpreadsheetApp.flush(); return { ok: true }; }
  return tkErr('action');
}
