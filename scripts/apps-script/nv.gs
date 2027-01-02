/* =========================================================
   Nhân viên theo vai trò (31/12/2026): tạo, sửa, khóa nhân viên, đăng nhập bằng số điện thoại, và cửa kiểm quyền cho mọi lượt gọi của nhân viên.
   Chung dự án với mentor.gs: mentorRoute gọi nvCua trước mọi việc, rẽ action mentor_nv_... sang nvDoc, nvRoute. Cùng câu trả lời với next/lib/may-chu/nhan-vien.ts: đổi một nơi thì đổi cả hai.
   Tab "Nhan vien" giữ phần riêng của nhân viên; số, họ tên, mật khẩu ở tab "Tai khoan" (tk.gs). Vai trò đọc lại ở từng lượt gọi, nên khóa hay đổi vai trò là có hiệu lực ngay.
   ========================================================= */
var NV_TAB = 'Nhan vien', NV_HEAD = ['Mã', 'Số điện thoại', 'Họ tên', 'Vai trò', 'Đang làm', 'Sửa lần cuối', 'Dữ liệu (app đọc, đừng sửa)'];
var NV_VAI = { director: 'Giám đốc', admin: 'Admin', sales: 'Sale', sponsorship: 'Tài trợ', mentor: 'Mentor', teacher: 'Giáo viên', marketing: 'Marketing' }, NV_HAN = 30 * 864e5;
/* Chức danh nào gọi được việc gì, ngoài Giám đốc, Admin (mọi việc). Dấu + là leader của nhóm. Cùng bảng với VIEC ở nhan-vien.ts và NHOM ở src/admin/nhan-vien.js */
function nvViec(s) { return new RegExp('^mentor_(' + s + ')$'); }
var NV_SALE = 'tk_(ds|xem)|thi_(list|idno|set)', NV_CHO = 'nv_(gui|cho|rut)', NV_BAI = 'bai_(list|img|grade)';
var NV_VIEC = {
  sales: nvViec(NV_SALE), 'sales+': nvViec(NV_SALE + '|afi_(?!nhatky)\\w+|' + NV_CHO + '|nv_(sale|chia)'), 'sponsorship+': nvViec('afi_\\w+|' + NV_CHO), teacher: nvViec(NV_BAI), marketing: nvViec('tk_mads'), 'marketing+': nvViec('tk_mads|' + NV_CHO),
  'mentor+': nvViec(NV_BAI + '|admin|pause|next|callto|remove|finish|answer|host|live|turnnote|me|issue|issuedone|team|teamset|kick')
};
/* Giảm giá: leader nào soạn được khóa nội dung nào */
var NV_GIAM = { 'sales+': ['CAMPS', 'EARLY', 'PROMOS'], 'marketing+': ['CAMPS'] };
function nvTop(vt) { return vt === 'director' || vt === 'admin'; }
function nvChuc(e) { return e.vt + (e.ld ? '+' : ''); }

function nvDs() { return mqRows(mqTab(NV_TAB, NV_HEAD), NV_HEAD.length); }
function nvTim(id) { return id ? nvDs().filter(function (e) { return e.id === String(id); })[0] || null : null; }
function nvMa(e) { return (e.vt === 'sponsorship' ? 'TT' : 'NV') + ('000' + e.so).slice(-4); }
function nvLuu(e, ten) {
  e.ten = ten || ''; delete e._ten; /* tên ở tab Tai khoan là chính; đây là bản chép để khỏi dò từng người */
  var sh = mqTab(NV_TAB, NV_HEAD), row = [nvMa(e), 'ĐT ' + e.phone, mqTxt(ten), (e.ld ? 'Leader ' : '') + NV_VAI[e.vt], e.on ? 'Có' : 'Đã khóa', mqTime(e.up), JSON.stringify(e)], f = sh.getRange('A:A').createTextFinder(row[0]).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
/* Chỉ tính người đang làm: nghỉ rồi thì tài khoản lại là tài khoản học viên bình thường */
function nvLa(phone) { return nvDs().some(function (e) { return e.phone === phone && e.on; }); }
function nvKy(id, han, h) { return mqHash('nv1|' + id + '|' + han + '|' + h + '|' + mqProp('MENTOR_KEY')); }
function nvPhien(key) {
  var K = String(key).split('.'); if (K.length !== 4 || !(parseInt(K[2], 36) > Date.now()) || mqProp('MENTOR_KEY').length < 8) return null;
  var e = nvTim(K[1]), o = e && e.on && e.act ? tkFind(e.phone) : null; if (!o || o.khoa || nvKy(e.id, K[2], o.h) !== K[3]) return null; e._ten = o.name; return e;
}
/* Trả null: không phải nhân viên gọi. Trả hàm: sửa câu trả lời lúc ra */
function nvCua(p) {
  ['nvId', 'nvTk', 'nvMt', 'nvVt', 'nvTv', 'nvTT'].forEach(function (k) { delete p[k]; }); /* chỉ cửa này được đặt */
  if (String(p.key || '').indexOf('nv1.') !== 0) return null;
  var e = nvPhien(p.key), act = String(p.action || ''); if (!e) return null;
  var vt = nvChuc(e); p.nvId = e.id; p.nvTk = e.phone; p.nvVt = vt; p.by = e._ten || 'Nhân viên';
  var ra = function (r) { return r.error === 'key' ? { ok: false, error: 'quyen' } : nvChe(vt, act, r); };
  if (e.mt && (p.cong === '1' || vt === 'mentor' || (vt === 'teacher' && !NV_VIEC.teacher.test(act)))) { p.nvMt = e.mt; return ra; } /* cong = 1: đang ở Cổng Mentor, làm việc như một Mentor dù chức danh là gì */
  if (!nvTop(vt) && !(NV_VIEC[vt] && NV_VIEC[vt].test(act))) return ra; /* khóa để nguyên: phần sau từ chối */
  if (/^mentor_afi_/.test(act) && !nvTop(vt) && !/^mentor_afi_(ping|admin|nhatky)$/.test(act) && !(act === 'mentor_afi_exams' && p.dry === '1')) { p.nvTT = 1; return ra; } /* mentorRe lấy khóa ghi rồi gọi nvAfi */
  if (vt === 'mentor+' && act === 'mentor_teamset') nvChiCa(p);
  if (/^sales/.test(vt)) p.nvTv = [e.id].concat(e.ld ? nvDs().filter(function (x) { return x.ql === e.id; }).map(function (x) { return x.id; }).concat('-') : []).join(',');
  p.key = mqProp('MENTOR_KEY'); return ra;
}
/* Leader Mentor sửa lịch, phòng của người đang có; thêm, bỏ người và mã Cổng Mentor là việc của Admin */
function nvChiCa(p) {
  delete p.codes; delete p.demo; var T; try { T = JSON.parse(p.team || ''); } catch (e) { return; } if (!Array.isArray(T)) return;
  p.team = JSON.stringify(mqTeam().map(function (m) { var x = T.filter(function (y) { return y && y.id === m.id; })[0]; if (x) return x; x = Object.assign({}, m); delete x.h; return x; }));
}
/* Leader đổi tài trợ: phần đụng chính sách ghi vào tab Cho duyet, chính sách cũ vẫn chạy tới khi được duyệt */
function nvAfi(p) {
  var S = afiSoan(afiViec(p), p, p.nvVt === 'sponsorship+'); if (S.xin) { if (!nvXinMoi(p.nvTk, 'sponsorship', S.xin.t, S.xin.d)) return tkErr('big'); S.r.cho = S.xin.t; } SpreadsheetApp.flush(); return S.r;
}
/* Sale không thấy tiền; tài trợ không thấy tiền; Marketing không thấy ai đã dùng mã; giáo viên, Leader Mentor không thấy số điện thoại */
/* Chỉ sửa trong chuỗi, không đụng số (mốc thời gian); người ta gõ số đủ kiểu: 0912.345.678, +84 912-345-678, (09) 12... */
var NV_SDT = /(?<![\dA-Za-z])(?:\+?84|0)(?:[ .\-()]*\d){9,10}(?![\dA-Za-z])/g;
function nvChe3(x) { return '•••' + x.replace(/\D/g, '').slice(-3); }
function nvCheSo(r, k) {
  if (typeof r === 'string') return /^https:\/\/([\w-]+\.)*zoom\.us\//.test(r) || /^(num|mn)$/.test(k || '') ? r /* mã phòng Zoom có mã bắt đầu 84 hoặc 0, che là hỏng link */ : r && /^(phone|sdt|ph)$/.test(k || '') ? nvChe3(r) : r.replace(NV_SDT, function (x) { return nvChe3(x); });
  if (Array.isArray(r)) return r.map(function (x) { return nvCheSo(x, k); }); if (!r || typeof r !== 'object') return r;
  var o = {}; Object.keys(r).forEach(function (n) { o[n] = nvCheSo(r[n], n); }); return o;
}
function nvBoGia(L) { return Array.isArray(L) ? L.map(function (x) { var y = Object.assign({}, x); delete y.price; delete y.paid; return y; }) : L; }
function nvChe(vt, act, r) {
  if (/^marketing/.test(vt) && act === 'mentor_tk_mads' && r.ds) r.ds.forEach(function (m) { m.ai = []; });
  if (/^sales/.test(vt) && act === 'mentor_tk_xem' && r.ok) { r.don = []; var h = r.hoc; if (h) { h.orders = []; if (h.account) h.account.items = nvBoGia(h.account.items); if (h.mentor) { h.mentor.buys = nvBoGia(h.mentor.buys); if (h.mentor.unl) h.mentor.unl = nvBoGia([h.mentor.unl])[0]; } } }
  if (/^mentor_afi_/.test(act) && r.grants) r.grants.forEach(function (g) { delete g.amt; delete g.rec; delete g.recAt; delete g.ord; if (/^sales/.test(vt)) g.n = g.ph = g.nt = ''; });
  if (/^mentor_afi_/.test(act) && r.grants && /^sales/.test(vt)) r.leads.forEach(function (l) { l.phone = l.tok = l.demo = ''; }); /* Leader tư vấn chỉ soạn chính sách: không thấy người nhận mã, số và mã vào của trưởng nhóm */
  if (act === 'mentor_afi_nhatky' && r.rows) r.rows = r.rows.filter(function (x) { return x.viec !== 'nhan-tien'; });
  if (/^(teacher|mentor\+)$/.test(vt) && act !== 'mentor_bai_img') r = nvCheSo(r);
  return r;
}

/* Mật khẩu trung tâm đưa: 10 ký tự, bỏ chữ dễ nhìn nhầm */
function nvMk() { var C = 'abcdefghjkmnpqrstuvwxyz23456789', h = mqHash(Utilities.getUuid() + Utilities.getUuid()), s = ''; for (var i = 0; i < 10; i++) s += C.charAt(parseInt(h.slice(i * 6, i * 6 + 6), 16) % C.length); return s; }
function nvBam(phone, mk) { return mqHash('tk|' + Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'itts-tk|' + phone + '|' + mk, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('')); }
function nvNgay(s) { return !s || maNgay(String(s)); }

/* Chỉ đọc, không giữ khóa ghi */
function nvDoc(p) {
  var act = String(p.action).replace(/^mentor_nv_/, '');
  if (act === 'toi') { if (p.nvId) { var e = nvTim(p.nvId); return { ok: true, ten: p.by, dn: e.phone /* app băm mật khẩu theo tên đăng nhập */, vt: e.vt, ld: e.ld ? 1 : 0, mt: e.mt || '' }; } return tkAdmOk(p.key) ? { ok: true, ten: '', vt: 'director', ld: 0, mt: '', chu: 1 } : tkErr('key'); }
  if (!tkAdmOk(p.key)) { Utilities.sleep(1200); return tkErr('key'); }
  if (act === 'sale') return { ok: true, ds: nvSale(p).map(function (e) { return { id: e.id, ten: e.ten || '', ld: e.ld ? 1 : 0 }; }) };
  if (act === 'cho') { var het = !p.nvVt || nvTop(p.nvVt), N = {}; nvDs().forEach(function (e) { if (!N[e.phone] || e.on) N[e.phone] = e; });
    return { ok: true, ds: nvXin().filter(function (r) { return het || r.ai === p.nvTk; }).sort(function (a, b) { return (b.st === 'pending') - (a.st === 'pending') || b.at - a.at; }).slice(0, 100).map(function (r) { var e = N[r.ai] || {}, o = { id: r.id, loai: r.loai, t: r.t, st: r.st, ai: e.ten || '', vt: e.vt || '', ld: e.ld ? 1 : 0, at: r.at, duyet: r.duyet || '', ly: r.ly || '', luc: r.luc || 0 }; if (r.loai === 'discount' && r.st !== 'withdrawn') o.data = r.d; return o; }) }; }
  var T = {}, sh = tkSheet(), n = sh.getLastRow() - 1, D = mqTeam(); (n > 0 ? sh.getRange(2, 1, n, TK_COL).getValues() : []).forEach(function (r) { try { var o = JSON.parse(r[TK_COL - 1]); T[o.phone] = o; } catch (x) { /* dòng hỏng: bỏ qua */ } });
  var TEN = {}; nvDs().forEach(function (e) { TEN[e.id] = (T[e.phone] || {}).name || ''; });
  return { ok: true, lon: !p.nvId || p.nvVt === 'director' ? 1 : 0, toi: p.nvId || '', doi: D.map(function (m) { return { id: m.id, ten: m.name }; }), ds: nvDs().map(function (e) { var o = T[e.phone] || {}, m = D.filter(function (x) { return x.id === e.mt; })[0];
    return { id: e.id, so: e.so, sdt: e.phone, ten: o.name || '', vt: e.vt, ld: e.ld ? 1 : 0, ql: e.ql || '', qlTen: TEN[e.ql] || '', on: e.on ? 1 : 0, khoaTk: o.khoa ? 1 : 0, mt: e.mt || '', mtTen: m ? m.name : '', ngay: e.ngay || '', note: e.note || '', vao: e.act ? 1 : 0, cuoi: e.last || 0, at: e.at, by: e.by }; }).sort(function (a, b) { return b.on - a.on || a.at - b.at || a.so - b.so; }) };
}
/* Khóa nhân viên thì mã riêng ở Cổng Mentor cũng tạm khóa, đang trực thì đóng phòng (teamset lo) */
function nvMentor(ma, on) {
  var key = mqProp('MENTOR_KEY'), T = mqHandle({ action: 'mentor_team', key: key }).team || [];
  if (T.some(function (m) { return m.id === ma && m.on !== on; })) mqHandle({ action: 'mentor_teamset', key: key, team: JSON.stringify(T.map(function (m) { return m.id === ma ? Object.assign({}, m, { on: on }) : m; })) });
}
/* Chỉ Giám đốc tạo, sửa, khóa Giám đốc, Admin, Leader */
function nvCanLon(vt, ld) { return !!ld || nvTop(vt); }
/* Người quản lý phải ở cấp trên; quản lý là leader thì đúng nhóm (Leader Mentor quản cả giáo viên). Cấp luôn tăng dần nên cây không vòng */
function nvCap(vt, ld) { return vt === 'director' ? 3 : vt === 'admin' ? 2 : ld ? 1 : 0; }
function nvQuan(q, vt, ld) { var n = function (v) { return v === 'teacher' ? 'mentor' : v; }; return nvCap(q.vt, q.ld) > nvCap(vt, ld) && (!q.ld || n(q.vt) === n(vt)); }

/* Chia khách: Leader tư vấn giao học viên cho Sale trong nhóm; Giám đốc, Admin giao cho mọi người ở nhóm tư vấn */
function nvSale(p) { var T = String(p.nvTv || '').split(','); return nvDs().filter(function (e) { return e.vt === 'sales' && e.on && (!p.nvTv || T.indexOf(e.id) >= 0); }).sort(function (a, b) { return (b.ld ? 1 : 0) - (a.ld ? 1 : 0) || a.so - b.so; }); }

/* ---------- Chính sách chờ duyệt: tab "Cho duyet" ---------- */
var NV_XTAB = 'Cho duyet', NV_XHEAD = ['Mã', 'Loại', 'Xin đổi gì', 'Tình trạng', 'Lúc gửi', 'Người duyệt', 'Dữ liệu (app đọc, đừng sửa)'], NV_ST = { pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối', withdrawn: 'Đã rút' };
function nvXin() { return mqRows(mqTab(NV_XTAB, NV_XHEAD), NV_XHEAD.length); }
function nvXinLuu(r) {
  var sh = mqTab(NV_XTAB, NV_XHEAD), d = JSON.stringify(r); if (d.length > 49000) return false;
  var row = [r.id, r.loai === 'discount' ? 'Giảm giá' : 'Tài trợ', mqTxt(r.t), NV_ST[r.st], mqTime(r.at), mqTxt(r.duyet || ''), d], f = sh.getRange('A:A').createTextFinder(r.id).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row); return true;
}
function nvXinMoi(ai, loai, t, d) { return nvXinLuu({ id: Utilities.getUuid(), loai: loai, t: t, d: d, st: 'pending', ai: ai, at: Date.now() }); }
function nvO(v) { try { var x = JSON.parse(String(v || '')); return x && typeof x === 'object' && !Array.isArray(x) ? x : null; } catch (e) { return null; } }
function nvGui(p) {
  var F = NV_GIAM[p.nvVt] || [], moi = nvO(p.moi), cu = nvO(p.cu), K = moi ? Object.keys(moi) : [], ten = ordTkStr(p.ten, 400); if (!F.length) return tkErr('quyen');
  if (!K.length || !cu || !ten || K.some(function (k) { return F.indexOf(k) < 0 || moi[k] === null || typeof moi[k] !== 'object' || !(k in cu); }) || Object.keys(cu).length !== K.length) return tkErr('bad');
  if (JSON.stringify({ cu: cu, moi: moi }).length > 45000) return tkErr('big'); /* một ô của Sheet giữ tối đa 50.000 ký tự */
  nvXin().forEach(function (r) { if (r.ai === p.nvTk && r.loai === 'discount' && r.st === 'pending' && Object.keys(r.d.moi).some(function (k) { return K.indexOf(k) >= 0; })) { r.st = 'withdrawn'; r.ly = 'Người soạn gửi bản mới'; r.luc = Date.now(); nvXinLuu(r); } });
  return nvXinMoi(p.nvTk, 'discount', ten, { cu: cu, moi: moi }) ? { ok: true } : tkErr('big');
}
/* Bản này xuất bản giá bằng file, nên duyệt giảm giá chỉ ghi dấu: trang quản trị của người duyệt đưa nội dung vào nháp rồi xuất bản (trả xb = 0). Duyệt tài trợ thì chạy luôn */
function nvDuyet(p, by) {
  var ok = p.ok === '1', ly = ordTkStr(p.ly, 300), r = nvXin().filter(function (x) { return x.id === String(p.id || ''); })[0]; if (!ok && !ly) return tkErr('bad'); if (!r || r.st !== 'pending') return tkErr('xong');
  if (ok && r.loai === 'sponsorship') { var e = tkFind(r.ai), k = afiDuyet(r.d, ((e || {}).name || r.ai) + ' (duyệt: ' + (by || 'quản trị') + ')'); if (!k.ok) return k; }
  r.st = ok ? 'approved' : 'rejected'; r.duyet = by || 'Quản trị'; r.ly = ly; r.luc = Date.now(); nvXinLuu(r); SpreadsheetApp.flush(); return ok && r.loai === 'discount' ? { ok: true, xb: 0 } : { ok: true };
}
function nvKhoa(e, h) { var han = (Date.now() + NV_HAN).toString(36); return ['nv1', e.id, han, nvKy(e.id, han, h)].join('.'); }
/* Tài khoản quản trị có sẵn (anh, 03/01/2027: "chỉ cần username, mật khẩu: admin là truy cập được full tính năng, sau này sẽ phân quyền trên từng role của tài khoản"): tên đăng nhập admin, mật khẩu admin, chức danh Giám đốc.
   Là một tài khoản như mọi tài khoản khác, chỉ khác tên: app và máy chủ đổi tên admin thành số giữ chỗ NV_QT. Tạo đúng một lần, lúc có người đăng nhập admin / admin mà máy chủ chưa có tài khoản này; từ đó mật khẩu là mật khẩu đã đổi, không lần nào đặt lại. mentorRoute đang giữ khóa ghi nên không tạo trùng */
var NV_QT = '0000000000';
function nvTaoQt() {
  var now = Date.now(), o = tkFind(NV_QT) || { phone: NV_QT, at: now, up: now, rev: 0, devs: [], cap: [], nv: 1 }; o.name = 'Quản trị'; o.h = nvBam(NV_QT, 'admin'); o.tmp = ''; o.reset = 0; o.tam = 0; o.khoa = ''; o.nv = 1; tkSave(o, o._data || '');
  nvLuu({ id: Utilities.getUuid(), so: nvDs().reduce(function (n, x) { return x.vt === 'sponsorship' ? n : Math.max(n, x.so); }, 0) + 1, phone: NV_QT, vt: 'director', ld: 0, ql: '', on: 1, mt: '', ngay: '', note: '', inv: '', act: now, last: 0, at: now, by: 'Có sẵn', up: now, upBy: 'Có sẵn' }, o.name); SpreadsheetApp.flush();
}
/* Tự đổi mật khẩu của mình, chức danh nào cũng làm được. Khóa phiên ký kèm mật khẩu nên các máy khác đang mở tài khoản này tự thoát */
function nvDoiMk(p) {
  if (!p.nvId) return tkErr('key'); var e = nvTim(p.nvId), o = tkFind(e.phone), cu = tkMark(p.cu), m = tkMark(p.pk), C = CacheService.getScriptCache(), k = 'nv_sai_' + e.phone, n = +(C.get(k) || 0); if (!cu || !m) return tkErr('bad'); if (cu === m) return tkErr('nhu'); if (n >= (e.phone === NV_QT ? 100 : 10)) return tkErr('busy');
  if (mqHash('tk|' + cu) !== o.h) { C.put(k, String(n + 1), 900); return tkErr('pass'); }
  o.h = mqHash('tk|' + m); o.tmp = ''; o.reset = 0; o.tam = 0; o.devs = []; tkSave(o, o._data); C.remove(k); SpreadsheetApp.flush(); return { ok: true, key: nvKhoa(e, o.h) };
}
function nvVao(p) {
  var phone = String(p.phone || '').replace(/\D/g, '') === NV_QT ? NV_QT : tkPhone(p.phone), now = Date.now(), C = CacheService.getScriptCache(), k = 'nv_sai_' + phone, n = +(C.get(k) || 0), sai = function () { C.put(k, String(n + 1), 900); return tkErr('pass'); };
  if (!phone || !tkMark(p.pk) || mqProp('MENTOR_KEY').length < 8) return tkErr('pass'); if (n >= (phone === NV_QT ? 100 : 10)) return tkErr('busy'); /* tên admin ai cũng biết: ngưỡng cao hơn để người lạ gõ bừa không chặn được người thật */
  var macDinh = phone === NV_QT && nvBam(NV_QT, 'admin') === mqHash('tk|' + tkMark(p.pk)); if (macDinh && !nvDs().some(function (x) { return x.phone === NV_QT; })) nvTaoQt();
  var e = nvDs().filter(function (x) { return x.phone === phone; }).sort(function (a, b) { return b.on - a.on || b.at - a.at; })[0], o = e && tkFind(phone); if (!o) return sai();
  var moi = !e.act || !!e.inv, h = mqHash('tk|' + tkMark(p.pk)); if (h !== (moi ? e.inv : o.h)) return sai(); if (!e.on || o.khoa) return tkErr('khoa');
  if (moi) { o.h = h; o.tmp = ''; o.reset = 0; o.tam = 0; o.devs = []; tkSave(o, o._data); }
  e.act = e.act || now; e.inv = ''; e.last = now; nvLuu(e, o.name); C.remove(k); SpreadsheetApp.flush();
  var R = { ok: true, key: nvKhoa(e, h), ten: o.name, vt: e.vt, ld: e.ld ? 1 : 0, mt: e.mt || '' }; if (macDinh) R.md = 1; /* còn mật khẩu có sẵn, trang quản trị nhắc đổi */ return R;
}
/* Gọi từ mentorRoute, đã giữ khóa ghi */
function nvRoute(p) {
  var act = String(p.action).replace(/^mentor_nv_/, ''), now = Date.now(), lon = !p.nvId || p.nvVt === 'director' /* Giám đốc, hoặc vào bằng mật khẩu máy chủ */, by = ordTkStr(p.by, 60), e, o, mk;
  if (act === 'vao') return nvVao(p); if (act === 'doimk') return nvDoiMk(p);
  if (!tkAdmOk(p.key)) { Utilities.sleep(1200); return tkErr('key'); }
  if (act === 'gui') { var g = nvGui(p); SpreadsheetApp.flush(); return g; } if (act === 'duyet') return nvDuyet(p, by);
  if (act === 'rut') { var x0 = nvXin().filter(function (r) { return r.id === String(p.id || '') && r.ai === p.nvTk && r.st === 'pending'; })[0]; if (!x0) return tkErr('xong'); x0.st = 'withdrawn'; x0.luc = now; nvXinLuu(x0); return { ok: true }; }
  if (act === 'chia') { var hv = tkPhone(p.phone), q = hv && tkFind(hv), S0 = nvSale(p); if (!hv || (p.nvTv && (!q || q.nv || String(p.nvTv).split(',').indexOf(q.tv && nvTim(q.tv) ? q.tv : '-') < 0))) return tkErr('quyen');
    if (p.tv && !S0.some(function (x) { return x.id === p.tv; })) return tkErr('tv'); if (!q || q.nv) return tkErr('none'); /* số chỉ là nhân viên thì không phải học viên */ q.tv = String(p.tv || ''); tkSave(q, q._data); SpreadsheetApp.flush(); return { ok: true }; }
  if (act === 'khoa' || act === 'mk') {
    e = nvTim(p.id); if (!e) return tkErr('none'); if (nvCanLon(e.vt, e.ld) && !lon) return tkErr('chu'); if (e.id === p.nvId) return tkErr('minh'); o = tkFind(e.phone); e.up = now; e.upBy = by;
    if (act === 'khoa') { if (p.mo === '1' && nvDs().some(function (x) { return x.phone === e.phone && x.id !== e.id && x.on; })) return tkErr('trung'); e.on = p.mo === '1' ? 1 : 0; nvLuu(e, o.name); if (e.mt) nvMentor(e.mt, !!e.on); SpreadsheetApp.flush(); return { ok: true }; }
    if (!e.on) return tkErr('khoa'); /* mở khóa trước rồi mới cấp mật khẩu */
    mk = nvMk(); e.inv = nvBam(e.phone, mk); e.act = 0; nvLuu(e, o.name); CacheService.getScriptCache().remove('nv_sai_' + e.phone); SpreadsheetApp.flush(); return { ok: true, ten: o.name, sdt: e.phone, mk: mk };
  }
  if (act !== 'luu') return tkErr('action');
  var ten = ordTkStr(p.ten, 80), vt = NV_VAI.hasOwnProperty(p.vt) ? p.vt : '', ld = vt === 'sponsorship' || (p.ld === '1' && /^(sales|mentor|marketing)$/.test(vt)) ? 1 : 0, ql = vt === 'sponsorship' ? '' : String(p.ql || ''), phone = tkPhone(p.phone), mt = /^(mentor|teacher)$/.test(vt) ? ordTkStr(p.mt, 24) : '', L = nvDs();
  if (!ten || !vt || !nvNgay(p.ngay) || (!p.id && !phone)) return tkErr('bad'); if (nvCanLon(vt, ld) && !lon) return tkErr('chu');
  if (vt === 'mentor' && !ld && !mt) return tkErr('canmt'); /* Mentor chỉ vào được Cổng Mentor, chưa nối thì không vào được đâu */
  if (ql) { var Q = L.filter(function (x) { return x.id === ql; })[0]; if (!Q || !Q.on || Q.id === p.id || !nvQuan(Q, vt, ld)) return tkErr('ql'); }
  if (mt) { if (!mqTeam().some(function (m) { return m.id === mt; })) return tkErr('mt'); if (L.some(function (x) { return x.mt === mt && x.id !== p.id; })) return tkErr('mttrung'); }
  if (p.id) {
    e = nvTim(p.id); if (!e) return tkErr('none'); if (nvCanLon(e.vt, e.ld) && !lon) return tkErr('chu'); if (e.id === p.nvId && (vt !== e.vt || ld !== (e.ld ? 1 : 0))) return tkErr('minh'); if ((vt === 'sponsorship') !== (e.vt === 'sponsorship')) return tkErr('nhanh'); /* nhánh tài trợ là bảng riêng ở bản PostgreSQL */ o = tkFind(e.phone);
    /* Đổi chức danh: ai không còn thuộc quyền người này thì để trống người quản lý */
    L.forEach(function (d) { if (d.ql === e.id && !nvQuan({ vt: vt, ld: ld }, d.vt, d.ld)) { d.ql = ''; nvLuu(d, d.ten); } });
    e.vt = vt; e.ld = ld; e.ql = ql; e.mt = mt; e.ngay = String(p.ngay || ''); e.note = ordTkStr(p.note, 300); e.up = now; e.upBy = by; o.name = ten; tkSave(o, o._data); nvLuu(e, ten); SpreadsheetApp.flush(); return { ok: true };
  }
  if (L.some(function (x) { return x.phone === phone && (x.on || (x.vt === 'sponsorship') === (vt === 'sponsorship')); })) return tkErr('trung'); /* mỗi người một chức danh đang dùng */ o = tkFind(phone); if (o && p.co !== '1') return { ok: false, error: 'co', ten: o.name || '' }; /* số này đang là tài khoản học viên: người tạo phải xem đúng tên rồi mới nối */
  mk = nvMk(); var h = nvBam(phone, mk);
  if (!o) { o = { phone: phone, name: ten, h: h, at: now, up: now, rev: 0, devs: [], cap: [], nv: 1 }; tkSave(o, ''); }
  e = { id: Utilities.getUuid(), so: L.reduce(function (m, x) { return (x.vt === 'sponsorship') === (vt === 'sponsorship') ? Math.max(m, x.so) : m; }, 0) + 1, phone: phone, vt: vt, ld: ld, ql: ql, on: 1, mt: mt, ngay: String(p.ngay || ''), note: ordTkStr(p.note, 300), inv: h, act: 0, last: 0, at: now, by: by, up: now, upBy: by };
  nvLuu(e, o.name || ten); SpreadsheetApp.flush(); return { ok: true, mk: mk, ten: o.name || ten, sdt: phone };
}
