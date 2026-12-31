/* =========================================================
   Tài trợ thành viên (luồng [afi], docs/luong/afi.md): đọc, ghi Google Sheet. Mọi luật nằm ở afi-luat.gs.
   Từ 31/12/2026 app giữ danh sách mã, đơn vị, trưởng nhóm (trước đó một tuần nằm ở máy chủ web giới thiệu).
   Ba tab, cột cuối mỗi dòng là JSON (nguồn đọc lại, đừng sửa), các cột trước để người mở Sheet xem:
   - "Tai tro ho so": đơn vị, câu lạc bộ, trưởng nhóm, phân công, đợt, cài đặt.
   - "Tai tro ma": mỗi mã một dòng.
   - "Tai tro nhat ky": ai làm gì, lúc nào.
   "Tai tro sao luu" giữ bản trước lần đổi hàng loạt gần nhất. Ba tab cũ (chuong trinh, truong nhom, suat) là bản lưu trước 23/12, không đọc nữa.

   Chưa nhận dữ liệu từ web (chưa có thuộc tính AFI_O_DAY) thì chuyển tiếp sang web như trước, nên lúc nào cũng chỉ có MỘT nơi giữ mã.
   Nhận dữ liệu: gọi action mentor_afi_nhan một lần (afiNhan), kèm mật khẩu máy chủ hoặc vé AFI_NHAN. Web khóa ghi rồi mới gửi; đủ từng mã thì app giữ, web chuyển sang gọi vào đây.
   Chuyển hẳn sang PostgreSQL: đặt thuộc tính AFI_DICH là địa chỉ /api/may-chu của app mới TRƯỚC khi xuất Sheet. Từ lúc đó bản này thôi giữ mã, mọi việc chuyển tiếp sang bên kia.
   ========================================================= */
var AFI_WEB = 'https://thetutors.edu.vn/api/tai-tro';
var AFI_HS = 'Tai tro ho so', AFI_MA = 'Tai tro ma', AFI_NK = 'Tai tro nhat ky', AFI_SL = 'Tai tro sao luu';
var AFI_LOAI = { T: 'Đơn vị', C: 'Câu lạc bộ, nhóm', L: 'Trưởng nhóm', A: 'Phân công', P: 'Đợt', S: 'Cài đặt' };
var AFI_ST = { 'new': 'Chưa dùng', claim: 'Đã nhận mức giảm', act: 'Đã mở khóa', exp: 'Hết hạn', off: 'Đã thu hồi' };
var AFI_NHAN = '4eb15b573669f440bbc872927a0041e422b9ea00c8520614165f8fb4a1088f5a'; /* dấu SHA-256 của vé nhận dữ liệu, vé không nằm trong mã */
var AFI_L_ = null;

function afiAdminOk(k) { var K = mqProp('MENTOR_KEY'); return K.length >= 8 && String(k || '') === K; }

function afiHex(b) { return b.map(function (x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join(''); }
function afiBam(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8); }
function afiL() { return AFI_L_ || (AFI_L_ = afiLuat({ sha: function (s) { return afiHex(afiBam(s)); }, rnd: function () { return afiBam(Utilities.getUuid() + Utilities.getUuid()).map(function (x) { return x & 255; }); } })); }
function afiODay() { return mqProp('AFI_O_DAY') === '1' && !mqProp('AFI_DICH'); }

function afiPost(p) {
  var r = UrlFetchApp.fetch(mqProp('AFI_DICH') || AFI_WEB, { method: 'post', payload: p, muteHttpExceptions: true }), j = mqJson(r.getContentText(), 20000000);
  return j && typeof j === 'object' ? j : { ok: false, error: 'net' };
}

/* ---------- Đọc, ghi ba tab ---------- */
function afiTab(n) {
  return mqTab(n, n === AFI_HS ? ['Loại', 'Mã riêng', 'Tên', 'Dữ liệu (app đọc, đừng sửa)'] : n === AFI_MA ? ['Mã', 'Tình trạng', 'Đơn vị', 'Đợt', 'Người giữ', 'Người nhận', 'Điện thoại', 'Khóa', 'Tháng', 'Lấy lúc', 'Mở khóa lúc', 'Dữ liệu (app đọc, đừng sửa)'] : n === AFI_NK ? ['Lúc', 'Ai', 'Việc', 'Mã', 'Dữ liệu (app đọc, đừng sửa)'] : ['Lúc', 'Loại', 'Dữ liệu']);
}
/* Dòng không đọc được thì dừng hẳn, không chạy tiếp với danh sách thiếu mã */
function afiCot(sh, c) { var n = sh.getLastRow() - 1; return n < 1 ? [] : sh.getRange(2, c, n, 1).getValues().map(function (r) { return String(r[0]) === '' ? null : JSON.parse(r[0]); }); }
function afiMo(ai) {
  var raw = { T: [], C: [], L: [], A: [], P: [], G: [], S: {} }, cho = new Map(), loai = new Map(), choS = {}, hs = afiTab(AFI_HS), ma = afiTab(AFI_MA);
  afiCot(hs, 4).forEach(function (o, i) { if (!o) return; if (o.k === 'S') { raw.S[o.id] = o.x; choS[o.id] = i + 2; } else { raw[o.k].push(o.x); cho.set(o.x, i + 2); loai.set(o.x, o.k); } });
  afiCot(ma, 12).forEach(function (x, i) { if (x) { raw.G.push(x); cho.set(x, i + 2); loai.set(x, 'G'); } });
  var D = afiL().moD(raw, ai); D.cho = cho; D.loai = loai; D.choS = choS;
  D.backup = function () { if (!D.doi.sao) D.saoCu = ['P', 'G'].reduce(function (L, k) { return L.concat(D[k].map(function (x) { return [k, JSON.stringify(x)]; })); }, []); D.doi.sao = true; }; return D;
}
function afiDong(D, k, x, now) {
  if (k === 'S') return [AFI_LOAI.S, x.id, '', JSON.stringify({ k: 'S', id: x.id, x: x.x })];
  if (k !== 'G') return [AFI_LOAI[k], x.id, mqTxt(x.name || (k === 'A' ? x.l + ' › ' + x.c : '')), JSON.stringify({ k: k, x: x })];
  var t = afiL().tenG(D, x, now);
  return ['TV-' + x.c, AFI_ST[t.st] || t.st, mqTxt(t.noi), mqTxt(t.dot), mqTxt(t.giu), mqTxt(x.n || ''), x.ph ? 'ĐT ' + x.ph : '', t.khoa, x.snap.months, mqTime(x.at), mqTime(x.actAt), JSON.stringify(x)];
}
/* Nối nhiều dòng một lượt; Sheet hết dòng trống thì thêm */
function afiNoi(sh, L) { if (!L.length) return; var a = sh.getLastRow() + 1, het = a + L.length - 1 - sh.getMaxRows(); if (het > 0) sh.insertRowsAfter(sh.getMaxRows(), het); sh.getRange(a, 1, L.length, L[0].length).setValues(L); }
/* Ghi các dòng cũ, dòng liền nhau gộp một lượt */
function afiSua(sh, L) { L.sort(function (a, b) { return a[0] - b[0]; }); var cum = L.filter(function (x, i) { return !i || x[0] !== L[i - 1][0] + 1; }).length;
  if (cum > 40) { var d = L[0][0], v = sh.getRange(d, 1, L[L.length - 1][0] - d + 1, L[0][1].length), V = v.getValues(); L.forEach(function (x) { V[x[0] - d] = x[1]; }); v.setValues(V); return; } /* rải rác nhiều chỗ: ghi một lượt, kẻo quá giờ giữa chừng */
  for (var i = 0; i < L.length;) { var j = i + 1; while (j < L.length && L[j][0] === L[j - 1][0] + 1) j++; sh.getRange(L[i][0], 1, j - i, L[i][1].length).setValues(L.slice(i, j).map(function (x) { return x[1]; })); i = j; } }
function afiGhi(D) {
  var now = Date.now(), d = D.doi, hs = afiTab(AFI_HS), ma = afiTab(AFI_MA), sua = { h: [], g: [] }, them = { h: [], g: [] }, xoa = { h: [], g: [] };
  if (d.sao) { var L = D.saoCu.map(function (x) { return [mqTime(now), x[0], x[1]]; }); if (L.length) { var sl = afiTab(AFI_SL); afiTrong(sl); if (L.length + 1 > sl.getMaxRows()) sl.insertRowsAfter(sl.getMaxRows(), L.length + 1 - sl.getMaxRows()); sl.getRange(2, 1, L.length, 3).setValues(L); } }
  d.up.forEach(function (k, x) { var o = k === 'G' ? 'g' : 'h', r = D.cho.get(x), v = afiDong(D, k, x, now); if (r) sua[o].push([r, v]); else them[o].push(v); });
  Object.keys(d.set).forEach(function (id) { var v = afiDong(D, 'S', { id: id, x: d.set[id] }, now); if (D.choS[id]) sua.h.push([D.choS[id], v]); else them.h.push(v); });
  /* dòng bị xóa: D.cho còn giữ vị trí theo đối tượng đã đọc */
  if (d.rm.length) { var bo = {}; d.rm.forEach(function (x) { bo[x[0] + '|' + x[1]] = 1; }); D.cho.forEach(function (r, x) { var k = D.loai.get(x); if (bo[k + '|' + x.id]) xoa[k === 'G' ? 'g' : 'h'].push(r); }); }
  afiSua(hs, sua.h); afiSua(ma, sua.g); afiNoi(hs, them.h); afiNoi(ma, them.g);
  [[hs, xoa.h], [ma, xoa.g]].forEach(function (x) { x[1].sort(function (a, b) { return b - a; }).forEach(function (r) { x[0].deleteRow(r); }); });
  afiNoi(afiTab(AFI_NK), d.logs.map(afiDongNK)); SpreadsheetApp.flush();
}
/* Xóa nội dung, giữ dòng: Sheet không cho xóa hết dòng không cố định */
function afiTrong(sh) { var n = sh.getLastRow() - 1; if (n > 0) sh.getRange(2, 1, n, sh.getLastColumn()).clearContent(); }
function afiDongNK(x) { return [mqTime(x.luc), mqTxt(x.ai || ''), mqTxt(x.viec || ''), x.ma ? 'TV-' + x.ma : '', JSON.stringify(x)]; }
function afiNhatKy(p) {
  var L = afiL(), w = L.codeOf(p.code), truoc = L.int(p.truoc, 1, 1e15, 1e15), out = [], R = afiCot(afiTab(AFI_NK), 5);
  for (var i = R.length - 1; i >= 0 && out.length < 100; i--) if (R[i] && i + 1 < truoc && (!w || R[i].ma === w)) out.push(Object.assign({ id: i + 1 }, R[i]));
  return { ok: true, rows: out };
}

/* ---------- Trả lời một yêu cầu ---------- */
function afiChay(p, ghi) { /* ghi = false: chưa có khóa ghi, gặp việc phải ghi thì trả null để mentorRoute gọi lại trong khóa */
  var act = afiViec(p), L = afiL(), now = Date.now(); if (act === 'nhatky') return afiNhatKy(p);
  if (!ghi && !L.chiXem(act, p)) return null;
  var ai = L.laQT(act, p) ? afiAi(p) : '', D = afiMo(ai); if (L.can(D.S, now)) { if (!ghi) return null; L.chuanBi(D, now); afiGhi(D); D = afiMo(D.ai || ai); }
  var r = L.laQT(act, p) ? L.quanTri(act, p, D, now) : L.congKhai(act, p, D, now); if (!D.ban() || !L.lucGhi(act, r, p) || (act === 'exams' && p.dry === '1')) return r;
  if (!ghi) return null; afiGhi(D); return r;
}
/* Nhật ký ghi tên nhân viên; vào bằng mật khẩu máy chủ thì chỉ biết là quản trị */
function afiAi(p) { return 'admin' + (p.nvId ? ':' + p.by : ''); }
/* Leader gọi (nv.gs): việc không đụng chính sách làm luôn, phần đụng chính sách trả ở xin để chờ duyệt. tt: Leader tài trợ. Đang giữ khóa ghi */
function afiSoan(act, p, tt) {
  if (!afiODay()) return { r: { ok: false, error: 'old' } };
  var L = afiL(), now = Date.now(), D = afiMo(afiAi(p)), S = L.soanLam(act, p, D, now, tt), r = { ok: true }, xin; if (S.error) return { r: S };
  if (S.lam) { r = L.quanTri(S.lam.act, S.lam.p, D, now); if (!r.ok) return { r: r }; }
  if (S.xin) { var X = L.soanXin(S.xin(r.id), S.lam ? L.moD(JSON.parse(JSON.stringify({ T: D.T, C: D.C, L: D.L, A: D.A, P: D.P, G: D.G, S: D.S })), '') : afiMo(''), now); if (!X.ok) return { r: X }; xin = { t: X.t, d: X.d }; } /* chạy thử trên bản chép: sai thì không ghi gì cả */
  if (S.lam) afiGhi(D); else r = L.quanTri('admin', {}, D, now); return { r: r, xin: xin };
}
/* Người duyệt đồng ý: chạy lệnh đã soạn, nhật ký ghi cả người soạn lẫn người duyệt */
function afiDuyet(d, ai) { if (!afiODay()) return { ok: false, error: 'old' }; var D = afiMo('admin:' + ai), r = afiL().duyetXin(d, D, Date.now()); if (r.ok) afiGhi(D); return r.ok ? { ok: true } : r; }
function afiViec(p) { return String(p.action || '').replace(/^mentor_afi_/, ''); }
/* Chạy trước khi lấy khóa ghi (mentorRoute gọi): mật khẩu sai, mã sai dạng và việc chỉ đọc trả lời luôn. Trả null thì mentorRoute lấy khóa rồi gọi afiHandle */
function afiQuick(p) {
  var act = afiViec(p), L = afiL();
  if (act === 'nhan') { if (afiAdminOk(p.key) || afiHex(afiBam(String(p.ve || ''))) === AFI_NHAN) return null; Utilities.sleep(1200); return { ok: false, error: 'key' }; }
  var sai = L.soatVao(act, p); if (sai) return sai;
  if (L.laQT(act, p) && !afiAdminOk(p.key)) { Utilities.sleep(1200); return { ok: false, error: 'key' }; }
  if (!afiODay()) { if (L.laQT(act, p)) return { ok: false, error: 'old' }; if (p.qua === '1' && mqProp('AFI_DICH')) return { ok: false, error: 'net' }; /* bên kia cũng chưa giữ mã: dừng, không gọi vòng */ var q = {}; Object.keys(p).forEach(function (k) { if (k !== 'key') q[k] = String(p[k]); }); q.qua = '1'; q.action = mqProp('AFI_DICH') ? 'mentor_afi_' + act : act; try { return afiPost(q); } catch (e) { return { ok: false, error: 'net' }; } }
  var r = afiChay(p, false); if (r && (r.error === 'code' || r.error === 'tok')) Utilities.sleep(700); /* dò mã thì chậm lại; chưa giữ khóa ghi nên không chặn ai */ return r;
}
function afiHandle(p) { if (afiViec(p) === 'nhan') return afiNhan(); if (!afiODay()) return { ok: false, error: 'cham' }; /* vừa chuyển nơi giữ mã trong lúc chờ khóa: bấm lại là sang nơi mới */ return afiChay(p, true); }
/* Học viên được cấp lại mật khẩu (tk.gs gọi, đang giữ khóa ghi) */
function afiQuen(phone) {
  if (!afiODay()) { var k = mqProp('AFI_WEB_K'); if (k && !mqProp('AFI_DICH')) try { afiPost({ action: 'quen', k: k, phone: phone }); } catch (e) { /* mạng lỗi thì trung tâm mở máy ở trang quản trị */ } return; }
  try { var D = afiMo('quen-mat-khau'); afiL().quen(D, phone); if (D.ban()) afiGhi(D); } catch (e) { /* tab hỏng: vẫn cấp được mật khẩu */ }
}

/* ---------- Nhận dữ liệu từ web, một lần (31/12/2026) ----------
   1. Web (lệnh xuat, đúng khóa AFI_WEB_K) khóa ghi rồi gửi hết. 2. Ghi vào ba tab, đọc lại, so từng dòng. 3. Đủ thì app giữ mã, báo web (lệnh xong) để web chuyển mọi yêu cầu sang đây.
   Hỏng ở bước nào thì báo web mở khóa ghi (lệnh thoi), chưa đổi nơi giữ mã. Gọi lại bao nhiêu lần cũng được. */
function afiNhan() {
  var k = mqProp('AFI_WEB_K'); if (!k || mqProp('AFI_DICH')) return { ok: false, error: 'action' };
  if (afiODay()) { var x0 = afiPost({ action: 'xong', k: k }); return { ok: false, error: 'done', web: !!x0.ok }; }
  var tab = function () { [AFI_HS, AFI_MA, AFI_NK].forEach(function (n) { afiTrong(afiTab(n)); }); SpreadsheetApp.flush(); }, d;
  try {
    d = afiPost({ action: 'xuat', k: k }); if (!d.ok) { if (/^(done|action)$/.test(d.error)) return { ok: false, error: d.error }; throw new Error('web chưa trả dữ liệu: ' + (d.error || 'net')); }
    if (!d.so || !d.so.G || ['T', 'C', 'L', 'A', 'P', 'G'].some(function (c) { return (d[c] || []).length !== d.so[c]; }) || d.logs.length !== d.so.logs) throw new Error('web gửi thiếu dòng');
    tab(); /* lần trước dở dang */
    var D = afiMo('chuyen'), L = ['T', 'C', 'L', 'A', 'P', 'G'], n = {}, now = Date.now();
    L.forEach(function (c) { d[c].forEach(function (x) { D.add(c, x); }); n[c] = d[c].length; }); Object.keys(d.S).forEach(function (id) { D.set(id, d.S[id]); });
    afiGhi(D); afiNoi(afiTab(AFI_NK), d.logs.map(afiDongNK)); SpreadsheetApp.flush();
    var E = afiMo(''), lech = []; L.forEach(function (c) { var co = {}; d[c].forEach(function (x, i) { if (co[x.id] || JSON.stringify(E[c][i]) !== JSON.stringify(x)) lech.push(c + ' ' + x.id); co[x.id] = 1; }); if (E[c].length !== d[c].length) lech.push(c + ' ' + E[c].length + '/' + d[c].length); });
    Object.keys(d.S).forEach(function (id) { if (JSON.stringify(E.S[id]) !== JSON.stringify(d.S[id])) lech.push('S ' + id); }); if (afiCot(afiTab(AFI_NK), 5).length !== d.logs.length) lech.push('nhật ký');
    if (lech.length) throw new Error('lệch ' + lech.length);
    D = afiMo('chuyen'); D.set('nhap', { luc: now, tu: 'web', so: n, nhatKy: d.logs.length }); D.log('nhan-tu-web', { ct: n }); afiGhi(D);
    PropertiesService.getScriptProperties().setProperty('AFI_O_DAY', '1');
  } catch (e) { try { tab(); } catch (e1) { /* lần sau dọn */ } try { afiPost({ action: 'thoi', k: k }); } catch (e2) { /* gọi lại nhan sau */ } return { ok: false, error: 'data', ct: String(e && e.message) }; }
  var x = {}; try { x = afiPost({ action: 'xong', k: k }); } catch (e3) { /* gọi lại nhan là báo tiếp */ }
  return { ok: true, so: n, nhatKy: d.logs.length, web: !!x.ok };
}
