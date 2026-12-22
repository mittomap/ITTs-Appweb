/* =========================================================
   Tài trợ thành viên đặc biệt (luồng [afi], docs/luong/afi.md): máy chủ chạy thử trên Google Apps Script, chung dự án với mentor.gs.
   mentorRoute (mentor.gs) chuyển mọi action bắt đầu bằng "mentor_afi_" sang afiHandle(p) ở đây, trong cùng khóa ghi.
   scripts/apps-script/sync.js tự đưa file này lên cùng mentor.gs.

   Ba vai:
   - Quản trị (key = MENTOR_KEY, cùng mật khẩu máy chủ của Hỏi Mentor): tạo chương trình (mức giảm, khóa, thời hạn, số suất), tạo trưởng nhóm, đặt trần
     cho từng trưởng nhóm ở từng chương trình, thu hồi mọi suất.
   - Trưởng nhóm (tok = mã đăng nhập do quản trị tạo, máy chủ chỉ giữ bản băm): chọn số lượng rồi lấy mã trong trần (anh chốt 22/12/2026: không nhập tên, số), thu hồi mã CHƯA dùng.
   - Thành viên (code): nhập mã lúc tạo tài khoản. Lần kích hoạt đầu gắn mã với họ tên, số điện thoại của tài khoản; máy sau phải cùng số đó.

   Hoa hồng cho trưởng nhóm (anh chốt 22/12/2026: làm sẵn, mặc định TẮT): chỉ tính trên tiền quản trị xác nhận đã nhận, % chốt lúc xác nhận. Tắt thì không tính, trưởng nhóm không thấy gì.

   Trần, hạn, số máy đều kiểm ở đây, không dựa vào giao diện. Điều khoản của một suất (snap) chốt lúc cấp: quản trị sửa chương trình
   sau đó chỉ áp cho suất cấp mới. Suất thu hồi hoặc quá hạn chưa dùng thì trả lại trần.
   Dữ liệu: 3 tab của Sheet, cột cuối là JSON cho app đọc.
   ========================================================= */
var AFI_TAB_P = 'Tai tro chuong trinh', AFI_TAB_L = 'Tai tro truong nhom', AFI_TAB_G = 'Tai tro suat';
var AFI_HEAD_P = ['Mã', 'Tên', 'Giảm %', 'Khóa', 'Số tháng', 'Đang dùng', 'Dữ liệu (app đọc, đừng sửa)'];
var AFI_HEAD_L = ['Mã', 'Câu lạc bộ / nhóm', 'Trưởng nhóm', 'Điện thoại', 'Đang dùng', 'Dữ liệu (app đọc, đừng sửa)'];
var AFI_HEAD_G = ['Mã', 'Cấp lúc', 'Trưởng nhóm', 'Chương trình', 'Thành viên', 'Điện thoại', 'Trạng thái', 'Kích hoạt lúc', 'Dữ liệu (app đọc, đừng sửa)'];
var AFI_ST = { 'new': 'Chưa kích hoạt', claim: 'Chờ thanh toán', act: 'Đã kích hoạt', off: 'Đã thu hồi', exp: 'Hết hạn mã' };
var AFI_ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', AFI_BATCH = 50;

function afiErr(e, more) { var o = { ok: false, error: e }; Object.keys(more || {}).forEach(function (k) { o[k] = more[k]; }); return o; }
function afiStr(v, n) { return String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n); }
function afiInt(v, a, b, d) { v = Math.round(+v); return isNaN(v) ? d : Math.max(a, Math.min(b, v)); }
function afiDay(v) { v = String(v || '').trim(); return /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) ? v : ''; }
function afiEnd(day) { return day ? Date.parse(day + 'T23:59:59+07:00') : 0; }
function afiPhone(v) { var d = String(v || '').replace(/\D/g, ''); if (/^84\d{9}$/.test(d)) d = '0' + d.slice(2); return /^0\d{9}$/.test(d) ? d : ''; }
/* Chuỗi ngẫu nhiên lấy từ hai UUID (Utilities.getUuid dùng nguồn ngẫu nhiên mạnh, Math.random thì không) */
function afiRand(n) {
  var h = mqHash(Utilities.getUuid() + '|' + Utilities.getUuid()), s = '';
  for (var i = 0; i < n; i++) s += AFI_ABC.charAt(parseInt(h.substr(i * 4, 4), 16) % AFI_ABC.length);
  return s;
}
function afiCode(v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^TV/, ''); }

/* ---------- Đọc, ghi Sheet ---------- */
function afiLoad() {
  var shG = mqTab(AFI_TAB_G, AFI_HEAD_G), D = { P: mqRows(mqTab(AFI_TAB_P, AFI_HEAD_P), AFI_HEAD_P.length), L: mqRows(mqTab(AFI_TAB_L, AFI_HEAD_L), AFI_HEAD_L.length), G: mqRows(shG, AFI_HEAD_G.length) };
  /* Số dòng suất không đọc được (ai đó sửa tay cột dữ liệu trong Sheet): đếm thiếu là vượt trần, nên còn dòng hỏng thì ngừng cấp mới */
  D.bad = Math.max(0, shG.getLastRow() - 1 - D.G.length); return D;
}
function afiRow(D, k, x) {
  if (k === 'P') return [x.id, mqTxt(x.name), x.pct, x.cids.join(', '), x.months, x.on ? 'Có' : 'Không', JSON.stringify(x)];
  if (k === 'L') return [x.id, mqTxt(x.club), mqTxt(x.name), x.phone ? "'" + x.phone : '', x.on ? 'Có' : 'Không', JSON.stringify(x)];
  var l = afiGet(D.L, x.l) || {}, p = afiGet(D.P, x.p) || {};
  return [x.id, mqTime(x.at), mqTxt(l.club), mqTxt(p.name), mqTxt(x.n), x.ph ? "'" + x.ph : '', AFI_ST[afiSt(x)], mqTime(x.actAt), JSON.stringify(x)];
}
function afiSave(D, k, x) {
  var sh = k === 'P' ? mqTab(AFI_TAB_P, AFI_HEAD_P) : k === 'L' ? mqTab(AFI_TAB_L, AFI_HEAD_L) : mqTab(AFI_TAB_G, AFI_HEAD_G), row = afiRow(D, k, x);
  var f = sh.getRange('A:A').createTextFinder(x.id).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
function afiAppend(D, list) {
  if (!list.length) return;
  var sh = mqTab(AFI_TAB_G, AFI_HEAD_G), rows = list.map(function (x) { return afiRow(D, 'G', x); });
  var need = sh.getLastRow() + rows.length - sh.getMaxRows(); if (need > 0) sh.insertRowsAfter(sh.getMaxRows(), need + 200); /* tab mới chỉ có 1.000 dòng */
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
}
function afiPk(v) { v = String(v || ''); return /^[a-z0-9]{4,16}$/.test(v) ? v : ''; } /* dấu của mật khẩu trên máy học viên (A.auth.mark), không phải mật khẩu */
/* Học viên được cấp lại mật khẩu (tk.gs): bỏ dấu mật khẩu cũ trên các suất của số này, máy đang đăng nhập đúng tài khoản sẽ ghi dấu mới */
function afiQuen(phone) { var D = afiLoad(); D.G.forEach(function (x) { if (x.ph === phone && x.pk) { x.pk = ''; afiSave(D, 'G', x); } }); }
function afiGet(L, id) { return L.filter(function (x) { return x.id === id; })[0]; }

/* ---------- Trạng thái, trần ---------- */
/* new: chưa kích hoạt · claim: đã nhận mức giảm, chưa trả phần còn lại · act: đã mở khóa · exp: quá hạn mà chưa dùng · off: đã thu hồi */
function afiSt(g, now) {
  now = now || Date.now();
  if (g.offAt) return 'off';
  if (g.actAt && (g.snap.pct >= 100 || g.paidAt)) return 'act';
  if (g.snap.until && now > g.snap.until) return 'exp';
  return g.actAt ? 'claim' : 'new';
}
/* Suất còn tính vào trần: chưa quá hạn, hoặc đã có người nhận mức giảm. Người nhận trả tiền trễ vẫn được mở khóa (paid), nên quá hạn cũng chưa trả suất về cho tới khi thu hồi */
function afiLive(g, now) { return !g.offAt && (!!g.actAt || afiSt(g, now) === 'new'); }
function afiUsed(D, pid, lid, now) { return D.G.filter(function (g) { return g.p === pid && (!lid || g.l === lid) && afiLive(g, now); }).length; }
/* Chương trình có đang cho cấp suất mới không ('' = được) */
function afiShut(p, now) {
  if (!p.on) return 'Chương trình đang tạm dừng cấp suất mới.';
  if (p.from && now < Date.parse(p.from + 'T00:00:00+07:00')) return 'Chương trình chưa tới ngày bắt đầu.';
  if (p.to && now > afiEnd(p.to)) return 'Chương trình đã kết thúc.';
  if (!afiOn(p.cids).length) return afiNoEx(p.cids);
  return '';
}
/* Kỳ thi được tặng đợt này (anh chốt 22/12/2026: chỉ VSTEP, APTIS). Quản trị đổi ở Cài đặt › Đợt này, có hiệu lực ngay, không cần sửa code.
   Mã đã kích hoạt luôn giữ nguyên. Mã chưa kích hoạt: quản trị chọn đổi theo đợt mới hay giữ như lúc phát (afiMove) */
var AFI_EXAMS = ['VSTEP', 'APTIS'];
function afiExams() { var e = mqJson(mqProp('AFI_EXAMS') || 'null', 500); return Array.isArray(e) && e.length ? e : AFI_EXAMS; }
function afiExOf(cid) { return String(cid).replace(/^lt-/, '').split('-')[0].toUpperCase(); }
function afiOn(cids, E) { E = E || afiExams(); return (cids || []).filter(function (c) { return E.indexOf(afiExOf(c)) >= 0; }); }
function afiCids(g) { return g.pick || g.snap.cids; }
function afiNoEx(cids) { return 'Đợt này không tặng ' + cids.map(afiExOf).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(', ') + '.'; }
function afiProgPub(p) { return { id: p.id, name: p.name, pct: p.pct, cids: afiOn(p.cids).length ? afiOn(p.cids) : p.cids, pick: p.pick, months: p.months, codeDays: p.codeDays, from: p.from, to: p.to, note: p.note }; }
function afiGrantOut(g, now) { return { id: g.id, c: g.c, l: g.l, p: g.p, n: g.n || '', ph: g.ph || '', nt: g.nt || '', sent: g.sent ? 1 : 0, at: g.at, st: afiSt(g, now), until: g.snap.until, actAt: g.actAt || 0, paidAt: g.paidAt || 0, offAt: g.offAt || 0, pct: g.snap.pct, months: g.snap.months, cids: afiCids(g), one: g.snap.pick === 'one' && !g.pick && afiCids(g).length > 1, held: g.held && !g.actAt ? 1 : 0, offBy: g.offAt ? (g.offBy === 'admin' ? 'admin' : 'lead') : '', ord: g.ord || '', devs: (g.devs || []).length, maxDevs: g.snap.devs }; }
/* Điều người mở mã thấy: không trả họ tên, số điện thoại; mã đã dùng thì chỉ có 3 số cuối để biết là tài khoản nào */
function afiMember(D, g, dev, now) {
  var l = afiGet(D.L, g.l) || {}, p = afiGet(D.P, g.p) || {}, on = afiCids(g);
  return { code: g.c, st: afiSt(g, now), any: g.p === AFI_VH, club: l.club || '', prog: p.name || '', note: p.note || '', pct: g.snap.pct, cids: on, pick: g.snap.pick, got: g.pick || null, months: g.snap.months, until: g.snap.until || 0, held: g.held && !g.actAt ? 1 : 0,
    tail: (g.ph || '').slice(-3), mine: !!dev && (g.devs || []).indexOf(dev) >= 0, devs: (g.devs || []).length, maxDevs: g.snap.devs, start: g.snap.pct >= 100 ? g.actAt || 0 : g.paidAt || 0 };
}

/* ---------- Xử lý từng yêu cầu ---------- */
var AFI_ADM = /^(admin|prog|progdel|lead|leadtok|leaddel|leadoff|revoke|resetdev|com|recv|compay|vidset|exams|vhdel|vhnew)$/;
function afiAdminOk(k) { var K = mqProp('MENTOR_KEY'); return K.length >= 8 && String(k || '') === K; }
/* Chạy TRƯỚC khi lấy khóa ghi (mentorRoute gọi): trả kết quả nếu xong được ngay, null nếu cần khóa.
   Mật khẩu sai thì chờ 1,2 giây ở đây chứ không chờ trong lúc giữ khóa; mã sai khuôn hoặc vừa hỏi thấy không có thì khỏi đọc Sheet */
function afiQuick(p) {
  var act = String(p.action || '').replace(/^mentor_afi_/, ''), c;
  if (act === 'ping' && mqProp('AFI_MIG')) return afiHandle(p);
  if (AFI_ADM.test(act) && !afiAdminOk(p.key)) { Utilities.sleep(1200); return afiErr('key'); }
  if (/^(look|act|paid)$/.test(act)) {
    c = afiCode(p.code); if (!new RegExp('^[' + AFI_ABC + ']{8}$').test(c)) return afiErr('code');
    if (CacheService.getScriptCache().get('afi_no_' + c)) return afiErr('code');
  }
  if (/^(me|give|drop|sent|vid|viddel)$/.test(act) && !/^TN(-[A-Z0-9]{4}){3}$/.test(afiTokIn(p.tok))) return afiErr('tok');
  if (afiNeedSeed(act, p) || !mqProp('AFI_MIG')) return null; /* tạo chương trình phải nằm trong khóa ghi */
  if (/^(admin|me|look|check)$/.test(act) && SpreadsheetApp.getActiveSpreadsheet().getSheetByName(AFI_TAB_G) && SpreadsheetApp.getActiveSpreadsheet().getSheetByName(AFI_TAB_L)) return afiRun(p);
  return null;
}
function afiHandle(p) { var r = afiRun(p); SpreadsheetApp.flush(); return r; } /* ghi xong hẳn rồi mới nhả khóa, để lệnh sau đọc đúng số suất */
function afiRun(p) {
  var act = String(p.action || '').replace(/^mentor_afi_/, ''), now = Date.now();
  if (!mqProp('AFI_MIG') && (!AFI_ADM.test(act) || afiAdminOk(p.key))) { try { afiMig(now); } catch (e) { /* lần sau làm lại; mã cũ vẫn dùng được như lúc phát */ } }
  if (act === 'ping') return { ok: true, mv: mqJson(mqProp('AFI_MIG') || 'null', 500), afi: 1, vh: mqProp('AFI_SEED') !== '0', key: mqProp('MENTOR_KEY').length >= 8 };
  if (AFI_ADM.test(act) && !afiAdminOk(p.key)) return afiErr('key');
  if (afiNeedSeed(act, p)) afiSeed(now);
  if (AFI_ADM.test(act)) return afiAdmin(act, p, now);
  if (/^(me|give|drop|sent|vid|viddel)$/.test(act)) return afiLeader(act, p, now);
  if (/^(look|act|paid|check)$/.test(act)) return afiUse(act, p, now);
  return afiErr('action');
}

/* ---------- Đổi mã đã phát theo đợt tặng ---------- */
/* Anh yêu cầu 22/12/2026: mã cũ chưa kích hoạt cũng theo đúng khóa của đợt. Chương trình theo đợt, mã theo chương trình của nó.
   Chỉ đổi khóa; mã, link, mức giảm, số tháng, hạn giữ nguyên. Đã nhận (held), đã kích hoạt, chờ thanh toán, hết hạn, thu hồi: không đụng */
function afiKey(o) { return o.cids.slice().sort().join() + (o.cids.length > 1 ? '|' + o.pick : ''); }
/* Khóa mới của một chương trình: đang tặng đủ các kỳ thi của đợt cũ (hoặc chuyển lần đầu, wide) thì theo đủ đợt mới; cố ý tặng ít hơn thì giữ phần còn được tặng */
function afiNext(x, old, E, wide) {
  var lt = x.cids.every(function (c) { return /^lt-/.test(c); }), on = afiOn(x.cids, E), all = E.map(function (e) { return 'lt-' + e; });
  var n = !lt ? (on.length ? on : x.cids) : wide || !on.length || x.cids.map(afiExOf).sort().join() === old.slice().sort().join() ? all : on;
  return { cids: n, pick: n.length < 2 ? 'all' : x.cids.length > 1 ? x.pick : 'one' };
}
/* o: { old, E: đợt cũ, đợt mới; codes: đổi cả mã đã phát; wide; dry: chỉ đếm; bk: hàm sao lưu } */
function afiMove(D, now, o) {
  var next = {}, P = D.P.filter(function (x) { next[x.id] = afiNext(x, o.old, o.E, o.wide); return afiKey(next[x.id]) !== afiKey(x); });
  var pick = function (L) { return L.filter(function (g) { var n = next[g.p]; return n && !g.held && afiSt(g, now) === 'new' && afiKey(n) !== afiKey(g.snap); }); }, sum = function (L) { var c = {}; L.forEach(function (g) { var k = afiSt(g, now); c[k] = (c[k] || 0) + 1; }); return JSON.stringify(['new', 'claim', 'act', 'exp', 'off'].map(function (k) { return c[k] || 0; })); };
  var G = pick(D.G), st = sum(D.G), r = { n: G.length, p: P.length, before: D.G.length, after: D.G.length, ok: 1, at: now }; if (!o.codes) { r.n = 0; G = []; } if (o.dry || (!G.length && !P.length)) return r;
  if (o.bk) o.bk(); /* không sao lưu được thì dừng ở đây, chưa ghi gì */
  P.forEach(function (x) { x.cids = next[x.id].cids; x.pick = next[x.id].pick; afiSave(D, 'P', x); });
  if (G.length) { var hit = {}, sh = mqTab(AFI_TAB_G, AFI_HEAD_G), ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues(), i = 0, j; G.forEach(function (g) { g.snap.cids = next[g.p].cids; g.snap.pick = next[g.p].pick; hit[g.id] = g; });
    while (i < ids.length) { if (!hit[ids[i][0]]) { i++; continue; } j = i; var rows = []; while (j < ids.length && hit[ids[j][0]]) rows.push(afiRow(D, 'G', hit[ids[j++][0]])); sh.getRange(i + 2, 1, rows.length, rows[0].length).setValues(rows); i = j; } }
  SpreadsheetApp.flush(); var N = afiLoad(); r.after = N.G.length; r.ok = r.after === r.before && N.bad <= D.bad && sum(N.G) === st && (!o.codes || !pick(N.G).length) ? 1 : 0; return r; /* đối chiếu: đủ số mã, số mã theo từng trạng thái như cũ, không còn mã nào lệch */
}
function afiBackup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), t = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd-MM-yyyy HHmmss');
  [[AFI_TAB_P, 'chuong trinh'], [AFI_TAB_G, 'suat']].forEach(function (v) { var sh = ss.getSheetByName(v[0]), c = sh && sh.copyTo(ss); if (!c) return; try { c.setName('Sao luu ' + v[1] + ' ' + t); } catch (e) { ss.deleteSheet(c); throw e; } c.hideSheet(); });
}
/* Chuyển một lần cho mọi mã phát trước khi có kỳ thi theo đợt. Kết quả (số mã) lưu ở AFI_MIG, xem bằng mentor_afi_ping. Lỗi thì lần gọi sau làm tiếp, tối đa 3 lần, chỉ sao lưu một lần */
function afiMig(now) {
  var S = PropertiesService.getScriptProperties(), k = +mqProp('AFI_MIG_TRY') || 0; if (k >= 3) { S.setProperty('AFI_MIG', JSON.stringify({ ok: 0, at: now })); return; } S.setProperty('AFI_MIG_TRY', String(k + 1));
  var E = afiExams(), r = afiMove(afiLoad(), now, { old: E, E: E, codes: true, wide: true, bk: function () { if (!mqProp('AFI_MIG_BK')) { afiBackup(); S.setProperty('AFI_MIG_BK', '1'); } } }); S.setProperty('AFI_MIG', JSON.stringify(r)); S.deleteProperty('AFI_MIG_TRY');
}

/* ---------- Chương trình Đại học Văn Hiến ---------- */
/* Anh yêu cầu 22/12/2026: một chương trình có sẵn, chạy đúng như chương trình thật (cùng Sheet, cùng luật) để xem trọn luồng; tên người, số điện thoại đều là giả.
   Tự tạo một lần khi quản trị mở trang hoặc có người dùng mã trưởng nhóm Sao Mai (AFI_SEED: trống = chưa tạo, 1 = đã tạo, 0 = đã xóa).
   Mã trưởng nhóm này cố ý để lộ (nút bấm là điền dưới ô nhập), nên PHẢI xóa chương trình trước khi mở bán: Cài đặt › Đợt này, docs/04 */
var AFI_VH = 'van-hien', AFI_VH_TOK = 'TN-SMVH-2026-SAOM';
var AFI_VH_L = [['vh-saomai', 'Câu lạc bộ tiếng Anh Sao Mai - ĐH Văn Hiến', 'Nguyễn Hoàng Nam', 30], ['vh-dulich', 'Khoa Du lịch - ĐH Văn Hiến', 'Trần Bảo Ngọc', 15], ['vh-hoisv', 'Hội Sinh viên - ĐH Văn Hiến', 'Lê Quốc Huy', 10]];
/* [nhóm, tên, phát cách đây mấy ngày, trạng thái, ghi chú] */
var AFI_VH_G = [[0, 'Phạm Gia Hân', 24, 'V', 'đợt 1'], [0, 'Võ Minh Khôi', 24, 'V', 'đợt 1'], [0, 'Đặng Thảo Vy', 24, 'A', 'đợt 1'], [0, 'Bùi Anh Tuấn', 24, 'V', 'đợt 1'], [0, 'Hồ Ngọc Mai', 24, 'A', 'đợt 1'], [0, '', 29, 'new', 'đợt 1'], [0, '', 28, 'new', 'đợt 1'], [0, '', 40, 'new', 'đợt 1'], [0, '', 20, 'off', 'gửi nhầm'],
  [0, 'Đỗ Quang Vinh', 6, 'V', 'đợt 2'], [0, 'Lý Kim Ngân', 6, 'A', 'đợt 2'], [0, 'Trịnh Đức Phúc', 6, 'V', 'đợt 2'], [0, '', 6, 'new', 'đợt 2'], [1, 'Mai Phương Anh', 12, 'V', 'năm nhất'], [1, 'Cao Thành Đạt', 12, 'A', 'năm nhất'], [1, 'Huỳnh Yến Nhi', 12, 'V', 'năm nhất'], [1, 'Tạ Bích Trâm', 3, 'V', ''], [1, '', 3, 'new', ''], [1, '', 3, 'new', '']];
function afiNeedSeed(act, p) { return !mqProp('AFI_SEED') && (AFI_ADM.test(act) || afiTokIn(p.tok) === AFI_VH_TOK); }
function afiSeed(now) {
  var D = afiLoad(), S = PropertiesService.getScriptProperties(), P = { id: AFI_VH, at: now, name: 'Đại học Văn Hiến', on: true, pct: 100, cids: ['lt-VSTEP', 'lt-APTIS'], pick: 'one', months: 6, codeDays: 30, devs: 3, cap: 0, from: '', to: '', note: '' };
  if (!afiGet(D.P, AFI_VH)) { D.P.push(P); /* ghi chương trình sau cùng: đứt giữa chừng thì lần sau làm tiếp phần còn thiếu */
    AFI_VH_L.forEach(function (v, i) { var l = afiGet(D.L, v[0]), t = i ? afiTok() : AFI_VH_TOK; if (!l) { l = { id: v[0], at: now, club: v[1], name: v[2], phone: '', on: true, until: '', com: '', vn: 0, vdue: '', caps: {}, h: '' }; D.L.push(l); }
      l.caps = l.caps || {}; l.caps[AFI_VH] = v[3]; if (!l.h) { l.tok = t; l.h = mqHash('afi|' + t); l.tokAt = now; } afiSave(D, 'L', l); }); /* nhóm còn giữ suất ở chương trình khác: chỉ cộng suất, không đè */
    var add = AFI_VH_G.map(function (v, i) { var c = afiRand(8), at = now - v[2] * 864e5 + i * 6e4, on = /^[VA]$/.test(v[3]); if (/^TV/.test(c)) c = 'S' + c.slice(1);
      var g = { id: 'g' + c.toLowerCase(), c: c, l: AFI_VH_L[v[0]][0], p: AFI_VH, n: v[1], ph: v[1] ? '09000001' + (10 + i) : '', nt: v[4], rid: '', at: at, sent: at, snap: { pct: 100, cids: P.cids, pick: 'one', months: 6, devs: 3, until: at + 30 * 864e5 } };
      if (on) { g.actAt = at + 6e7; g.pick = [v[3] === 'V' ? 'lt-VSTEP' : 'lt-APTIS']; g.devs = ['vh' + i]; } if (v[3] === 'off') { g.offAt = at + 864e5; g.offBy = g.l; } return g; });
    if (!D.G.some(function (g) { return g.p === AFI_VH; })) afiAppend(D, add); afiSave(D, 'P', P); }
  S.setProperty('AFI_SEED', '1');
}
/* Xóa toàn bộ: chương trình, trưởng nhóm chỉ thuộc chương trình này, mọi mã. Mã đã kích hoạt ghi vào AFI_GONE để app trên máy đã dùng thử đóng khóa */
function afiSeedDel() {
  var D = afiLoad(), S = PropertiesService.getScriptProperties(), hit = {}, gone = D.G.filter(function (g) { return g.p === AFI_VH && g.actAt && (g.devs || []).length; }).map(function (g) { return g.c; });
  D.G.forEach(function (g) { if (g.p === AFI_VH) hit[g.id] = 1; }); afiDelMany(AFI_TAB_G, AFI_HEAD_G, hit); D.G = D.G.filter(function (g) { return !hit[g.id]; });
  D.L.slice().forEach(function (l) { var vh = AFI_VH_L.some(function (v) { return v[0] === l.id; }), had = (l.caps || {})[AFI_VH] > 0; if (!vh && !had) return; delete l.caps[AFI_VH];
    if (Object.keys(l.caps).length || D.G.some(function (g) { return g.l === l.id; })) { if (l.tok) { delete l.tok; l.h = ''; } afiSave(D, 'L', l); } else if (vh || !(l.vids || []).length) { afiDel(AFI_TAB_L, AFI_HEAD_L, l.id); D.L = D.L.filter(function (x) { return x !== l; }); } else afiSave(D, 'L', l); });
  afiDel(AFI_TAB_P, AFI_HEAD_P, AFI_VH);
  S.setProperty('AFI_GONE', (mqProp('AFI_GONE').split(',').concat(gone)).filter(Boolean).slice(-800).join(',')); S.setProperty('AFI_SEED', '0');
}
function afiDelMany(tab, head, hit) {
  var sh = mqTab(tab, head), n = sh.getLastRow() - 1; if (n < 1) return; var ids = sh.getRange(2, 1, n, 1).getValues(), i = n - 1;
  while (i >= 0) { if (!hit[ids[i][0]]) { i--; continue; } var e = i; while (i >= 0 && hit[ids[i][0]]) i--; sh.deleteRows(i + 3, e - i); }
}

/* ---------- Hoa hồng ---------- */
/* Cài đặt nằm ở máy chủ (ScriptProperties) để trưởng nhóm không sửa được từ trình duyệt. Suất có: amt = số tiền app báo, recAt + rec = lúc và số tiền
   quản trị xác nhận đã nhận, cp = % chốt lúc đó (0 nếu đang tắt), cpAmt + cpAt = hoa hồng đã chuyển cho trưởng nhóm và lúc chuyển.
   Còn phải chi = tổng hoa hồng trừ đã chuyển: hoàn tiền sau khi đã chuyển thì ra số âm, tự cấn trừ vào lần chuyển sau */
function afiCom() { var c = mqJson(mqProp('AFI_COM') || '{}', 500) || {}; return { on: c.on === true, pct: afiInt(c.pct, 1, 100, '') }; } /* mức chung chưa chốt nên để trống, bật thì phải nhập */
function afiComOf(g) { return g.recAt && g.cp > 0 ? Math.round(g.rec * g.cp / 100) : 0; }
function afiComSum(D, lid) { var o = { rec: 0, got: 0, paid: 0, left: 0 }; D.G.forEach(function (g) { if (g.l !== lid) return; if (g.recAt && g.cp > 0) o.rec += g.rec; o.got += afiComOf(g); o.paid += g.cpAmt || 0; }); o.left = o.got - o.paid; return o; }
function afiAdminView(D, now) {
  return { ok: true, now: now, bad: D.bad, com: afiCom(), exams: afiExams(), vh: afiGet(D.P, AFI_VH) ? 1 : 0,
    progs: D.P.map(function (x) { var o = JSON.parse(JSON.stringify(x)); o.used = afiUsed(D, x.id, '', now); o.all = D.G.filter(function (g) { return g.p === x.id; }).length; o.shut = afiShut(x, now); return o; }),
    leads: D.L.map(function (x) { var o = JSON.parse(JSON.stringify(x)); delete o.h; o.hasTok = !!x.h; o.used = {}; D.P.forEach(function (q) { o.used[q.id] = afiUsed(D, q.id, x.id, now); }); o.all = D.G.filter(function (g) { return g.l === x.id; }).length; o.cs = afiComSum(D, x.id); return o; }),
    grants: D.G.slice(-5000).reverse().map(function (g) { var o = afiGrantOut(g, now); o.amt = g.amt || 0; o.rec = g.rec || 0; o.recAt = g.recAt || 0; o.cp = g.cp || 0; o.cv = afiComOf(g); o.cpAt = g.cpAmt ? g.cpAt : 0; o.cpAmt = g.cpAmt || 0; return o; }), total: D.G.length };
}
function afiAdmin(act, p, now) {
  var D = afiLoad(), v, x;
  if (act === 'prog') {
    v = mqJson(p.v, 6000); if (!v) return afiErr('Dữ liệu chương trình không đọc được.');
    x = v.id ? afiGet(D.P, String(v.id)) : null; if (v.id && !x) return afiErr('Không tìm thấy chương trình này.');
    var name = afiStr(v.name, 80), cids = (Array.isArray(v.cids) ? v.cids : []).map(String).filter(function (c, i, a) { return /^[\w-]{1,40}$/.test(c) && a.indexOf(c) === i; }).slice(0, 30), ask = cids, had = x ? x.cids : []; cids = cids.filter(function (c) { return afiOn([c]).length || had.indexOf(c) >= 0; }); /* sửa chương trình cũ: giữ kỳ thi đang tạm không tặng, để đợt sau bật lại là có */
    if (name.length < 2) return afiErr('Đặt tên cho chương trình.');
    if (!cids.length) return afiErr(ask.length ? afiNoEx(ask) + ' Muốn tặng thì chọn thêm ở Cài đặt › Đợt này.' : 'Chọn ít nhất một khóa được tài trợ.');
    var from = afiDay(v.from), to = afiDay(v.to); if (from && to && to < from) return afiErr('Ngày kết thúc phải sau ngày bắt đầu.');
    var isNew = !x; if (isNew) { x = { id: 'p' + afiRand(6).toLowerCase(), at: now }; D.P.push(x); }
    x.name = name; x.on = v.on !== false; x.pct = afiInt(v.pct, 1, 100, 100); x.cids = cids; x.pick = v.pick === 'one' && cids.length > 1 ? 'one' : 'all'; x.months = afiInt(v.months, 1, 36, 6);
    x.codeDays = afiInt(v.codeDays, 0, 365, 30); x.devs = afiInt(v.devs, 1, 5, 3); x.cap = afiInt(v.cap, 0, 100000, 0); x.from = from; x.to = to; x.note = afiStr(v.note, 400);
    afiSave(D, 'P', x);
  } else if (act === 'exams') { /* đổi các kỳ thi được tặng của đợt này */
    v = mqJson(p.v, 500); v = (Array.isArray(v) ? v : []).map(function (e) { return String(e).toUpperCase(); }).filter(function (e, i, a) { return /^[A-Z0-9]{2,20}$/.test(e) && a.indexOf(e) === i; }).slice(0, 12); if (!v.length) return afiErr('Chọn ít nhất một kỳ thi được tặng.');
    /* dry: chỉ đếm số mã chưa kích hoạt sẽ đổi; all: đổi cả các mã đó. Đợt mới chỉ ghi sau khi đổi xong; đứt giữa chừng thì lưu lại là làm tiếp phần còn thiếu */
    var bk = 0, o = { old: afiExams(), E: v, codes: p.all === '1' || p.dry === '1', dry: p.dry === '1', bk: function () { afiBackup(); bk = 1; } }, mv;
    try { mv = afiMove(D, now, o); } catch (e) { return afiErr(bk ? 'Máy chủ dừng giữa chừng, một số mã chưa đổi xong. Bạn bấm Lưu lần nữa để làm tiếp.' : 'Chưa sao lưu được dữ liệu nên chưa đổi gì. Bạn thử lại sau ít phút.'); }
    if (o.dry) return { ok: true, n: mv.n, p: mv.p };
    PropertiesService.getScriptProperties().setProperty('AFI_EXAMS', JSON.stringify(v));
    var rv = afiAdminView(afiLoad(), now); rv.mv = mv; return rv;
  } else if (act === 'vhdel') { afiSeedDel(); D = afiLoad();
  } else if (act === 'vhnew') { afiSeed(now); D = afiLoad();
  } else if (act === 'progdel') {
    x = afiGet(D.P, p.id); if (!x) return afiErr('Không tìm thấy chương trình này.');
    if (D.G.some(function (g) { return g.p === x.id; })) return afiErr('Chương trình đã có suất được cấp nên không xóa được. Bạn tắt Đang cấp suất để dừng.');
    afiDel(AFI_TAB_P, AFI_HEAD_P, x.id); if (x.id === AFI_VH) PropertiesService.getScriptProperties().setProperty('AFI_SEED', '0'); D.P = D.P.filter(function (y) { return y !== x; });
  } else if (act === 'lead') {
    v = mqJson(p.v, 4000); if (!v) return afiErr('Dữ liệu trưởng nhóm không đọc được.');
    x = v.id ? afiGet(D.L, String(v.id)) : null; if (v.id && !x) return afiErr('Không tìm thấy trưởng nhóm này.');
    var club = afiStr(v.club, 80), who = afiStr(v.name, 60), ph = String(v.phone || '').trim() ? afiPhone(v.phone) : '';
    if (club.length < 2) return afiErr('Nhập tên câu lạc bộ hoặc nhóm.');
    if (who.length < 2) return afiErr('Nhập tên trưởng nhóm.');
    if (String(v.phone || '').trim() && !ph) return afiErr('Số điện thoại cần đủ 10 số và bắt đầu bằng 0.');
    if (x && x.tok === AFI_VH_TOK && D.P.some(function (q) { return q.id !== AFI_VH && +(v.caps || {})[q.id] > 0; })) return afiErr('Nhóm này dùng mã ai cũng thấy nên chỉ phát suất của chương trình Đại học Văn Hiến. Bạn thêm trưởng nhóm khác nhé.');
    var fresh = !x; if (fresh) { x = { id: 'l' + afiRand(6).toLowerCase(), at: now, h: '' }; D.L.push(x); }
    x.club = club; x.name = who; x.phone = ph; x.on = v.on !== false; x.until = afiDay(v.until); x.com = v.com === '' || v.com == null ? '' : afiInt(v.com, 0, 100, ''); x.vn = afiInt(v.vn, 0, 10, 0); x.vdue = afiDay(v.vdue); x.caps = {};
    D.P.forEach(function (q) { var n = afiInt((v.caps || {})[q.id], 0, 100000, 0); if (n > 0) x.caps[q.id] = n; });
    var tok = ''; if (fresh) { tok = afiTok(); x.h = mqHash('afi|' + tok); x.tokAt = now; }
    afiSave(D, 'L', x); v = afiAdminView(D, now); v.id = x.id; if (tok) v.tok = tok; return v;
  } else if (act === 'leadtok') {
    x = afiGet(D.L, p.id); if (!x) return afiErr('Không tìm thấy trưởng nhóm này.');
    if (x.tok === AFI_VH_TOK) return afiErr('Mã của nhóm này là mã cố định, không đổi được.');
    var t2 = afiTok(); x.h = mqHash('afi|' + t2); x.tokAt = now; if (x.tok) x.tok = t2; afiSave(D, 'L', x); v = afiAdminView(D, now); v.id = x.id; v.tok = t2; return v;
  } else if (act === 'leaddel') {
    x = afiGet(D.L, p.id); if (!x) return afiErr('Không tìm thấy trưởng nhóm này.');
    if (D.G.some(function (g) { return g.l === x.id; })) return afiErr('Trưởng nhóm đã cấp suất nên không xóa được. Bạn chọn Tạm khóa để ngừng quyền cấp.');
    afiDel(AFI_TAB_L, AFI_HEAD_L, x.id); D.L = D.L.filter(function (y) { return y !== x; });
  } else if (act === 'leadoff') { /* lộ mã trưởng nhóm, cấp nhầm cả danh sách: thu hồi một lượt mọi suất chưa kích hoạt của nhóm */
    x = afiGet(D.L, p.id); if (!x) return afiErr('Không tìm thấy trưởng nhóm này.'); if (D.bad) return afiErr(afiBad(D));
    var hit = 0; D.G.forEach(function (g) { if (g.l === x.id && afiSt(g, now) === 'new') { g.offAt = now; g.offBy = 'admin'; hit++; } });
    if (hit) mqTab(AFI_TAB_G, AFI_HEAD_G).getRange(2, 1, D.G.length, AFI_HEAD_G.length).setValues(D.G.map(function (g) { return afiRow(D, 'G', g); }));
    v = afiAdminView(D, now); v.hit = hit; return v;
  } else if (act === 'com') {
    v = mqJson(p.v, 500) || {}; if (v.on === true && !(+v.pct >= 1 && +v.pct <= 100)) return afiErr('Nhập mức chung từ 1 đến 100% trước khi bật.');
    PropertiesService.getScriptProperties().setProperty('AFI_COM', JSON.stringify({ on: v.on === true, pct: v.pct === '' ? '' : afiInt(v.pct, 1, 100, '') }));
  } else if (act === 'recv') { /* xác nhận đã nhận tiền; 0 = không nhận được tiền; trống = bỏ xác nhận (nhập nhầm, hoàn tiền) */
    x = afiGet(D.G, p.id); if (!x) return afiErr('Không tìm thấy suất này.');
    if (String(p.amt || '').trim() === '') { delete x.rec; delete x.recAt; delete x.cp; }
    else {
      if (x.snap.pct >= 100 || !x.paidAt) return afiErr('Mã này chưa có đơn thanh toán.');
      if (x.recAt) return afiErr('Mã này đã được xác nhận trước đó. Bạn bấm Tải lại để xem số mới nhất.');
      var a = Math.round(+p.amt); if (!(a >= 0 && a <= 1e9)) return afiErr('Số tiền đã nhận chưa đúng.');
      var C = afiCom(), l0 = afiGet(D.L, x.l) || {}; x.rec = a; x.recAt = now; x.cp = C.on ? (l0.com === '' || l0.com == null ? C.pct : l0.com) : 0;
    }
    afiSave(D, 'G', x);
  } else if (act === 'vidset') { /* duyệt video review: ok dùng được, no cần quay lại, new chưa xem */
    x = afiGet(D.L, p.id); var vd = x && afiGet(x.vids || [], p.vid); if (!vd) return afiErr('Không tìm thấy video này. Bạn bấm Tải lại nhé.');
    vd.st = /^(ok|no|new)$/.test(p.st) ? p.st : 'new'; vd.why = vd.st === 'no' ? afiStr(p.why, 200) : ''; afiSave(D, 'L', x);
  } else if (act === 'compay') { /* đã chuyển hoa hồng cho trưởng nhóm: sum là số quản trị đang thấy, lệch thì không ghi */
    x = afiGet(D.L, p.id); if (!x) return afiErr('Không tìm thấy trưởng nhóm này.'); if (D.bad) return afiErr(afiBad(D));
    var due = afiComSum(D, x.id).left; if (due <= 0) return afiErr('Không còn hoa hồng chờ chi cho trưởng nhóm này.'); if (due !== +p.sum) return afiErr('Số tiền vừa thay đổi. Bạn bấm Tải lại rồi kiểm tra lại nhé.');
    D.G.forEach(function (g) { if (g.l === x.id && (g.cpAmt || 0) !== afiComOf(g)) { g.cpAmt = afiComOf(g); g.cpAt = now; } });
    mqTab(AFI_TAB_G, AFI_HEAD_G).getRange(2, 1, D.G.length, AFI_HEAD_G.length).setValues(D.G.map(function (g) { return afiRow(D, 'G', g); })); /* ghi một lượt: không dở dang giữa chừng */
  } else if (act === 'revoke') {
    x = afiGet(D.G, p.id); if (!x) return afiErr('Không tìm thấy suất này.');
    if (!x.offAt) { x.offAt = now; x.offBy = 'admin'; afiSave(D, 'G', x); }
  } else if (act === 'resetdev') { /* thành viên đổi máy, xóa dữ liệu trình duyệt nên hết lượt máy: mở lại, hạn dùng khóa giữ nguyên */
    x = afiGet(D.G, p.id); if (!x) return afiErr('Không tìm thấy suất này.');
    x.old = (x.old || []).concat(x.devs || []).slice(-20); x.devs = []; x.pk = ''; x.pf = 0; /* quên mật khẩu: máy mở lại đầu tiên đặt mật khẩu mới */ if (p.ph === '1') { x.ph = ''; x.n = ''; x.held = 0; } /* gõ nhầm số lúc tạo tài khoản: gỡ ra để gắn số khác */ afiSave(D, 'G', x); /* máy cũ: check trả 'moved' để app đóng khóa ở đó */
  }
  return afiAdminView(D, now);
}
function afiBad(D) { return 'Có ' + D.bad + ' dòng trong Sheet "' + AFI_TAB_G + '" không đọc được nên tạm ngừng cấp suất. Trung tâm cần khôi phục cột Dữ liệu của tab này (Tệp › Lịch sử phiên bản).'; }
/* Mã trưởng nhóm gõ thiếu gạch, có dấu cách vẫn nhận */
function afiTokIn(v) { var t = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return /^TN[A-Z0-9]{12}$/.test(t) ? 'TN-' + t.slice(2, 6) + '-' + t.slice(6, 10) + '-' + t.slice(10) : String(v || '').trim().toUpperCase(); }
function afiTok() { var s = afiRand(12); return 'TN-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8); }
function afiDel(tab, head, id) { var sh = mqTab(tab, head), f = sh.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext(); if (f) sh.deleteRow(f.getRow()); }

function afiLeaderView(D, l, now) {
  var C = afiCom();
  return { ok: true, now: now, batch: AFI_BATCH, com: C.on ? (function (s) { s.pct = l.com === '' || l.com == null ? C.pct : l.com; return s; })(afiComSum(D, l.id)) : null, me: { id: l.id, club: l.club, name: l.name, until: l.until || '', vn: l.vn || 0, vdue: l.vdue || '', vids: (l.vids || []).map(function (y) { return { id: y.id, u: y.u, at: y.at, st: y.st, why: y.why || '' }; }) },
    progs: D.P.filter(function (q) { return (l.caps || {})[q.id] > 0; }).map(function (q) {
      var o = afiProgPub(q), used = afiUsed(D, q.id, l.id, now), left = Math.max(0, l.caps[q.id] - used);
      /* Tổng số suất của cả chương trình (cap) có thể hết trước trần riêng của trưởng nhóm */
      if (q.cap) left = Math.min(left, Math.max(0, q.cap - afiUsed(D, q.id, '', now)));
      o.cap = l.caps[q.id]; o.used = used; o.left = left; o.shut = afiShut(q, now); return o; }),
    grants: D.G.filter(function (g) { return g.l === l.id; }).slice(-1000).reverse().map(function (g) { var o = afiGrantOut(g, now); if (o.ph) o.ph = '•••' + o.ph.slice(-3); return o; }) }; /* trưởng nhóm chỉ thấy 3 số cuối, số đủ chỉ quản trị thấy */
}
function afiLeader(act, p, now) {
  var tok = afiTokIn(p.tok); if (tok.length < 12) return afiErr('tok');
  var D = afiLoad(), h = mqHash('afi|' + tok), l = D.L.filter(function (x) { return x.h && x.h === h; })[0];
  if (!l) return afiErr('tok');
  if (!l.on) return afiErr('locked');
  if (l.until && now > afiEnd(l.until)) return afiErr('ended');
  if (act === 'give') {
    /* Mạng rớt sau khi đã ghi, trưởng nhóm bấm lại: cùng mã yêu cầu (rid) thì trả đúng lô cũ, không trừ suất lần nữa */
    var rid = /^[a-z0-9]{8,40}$/i.test(p.rid || '') ? p.rid : '', same = rid ? D.G.filter(function (x) { return x.l === l.id && x.rid === rid; }) : [];
    if (same.length) { var again = afiLeaderView(D, l, now); again.added = same.map(function (x) { return x.id; }); return again; }
    var q = afiGet(D.P, p.prog); if (!q || !((l.caps || {})[q.id] > 0)) return afiErr('Bạn chưa được cấp suất ở chương trình này.');
    var shut = afiShut(q, now); if (shut) return afiErr(shut); if (D.bad) return afiErr(afiBad(D));
    var n = Math.floor(+p.n); if (!(n >= 1)) return afiErr('Nhập số mã cần lấy, từ 1 trở lên. Nếu không thấy ô số lượng, bạn tải lại trang nhé.');
    if (n > AFI_BATCH) return afiErr('Mỗi lần lấy tối đa ' + AFI_BATCH + ' mã.');
    var left = afiGet(afiLeaderView(D, l, now).progs, q.id).left;
    if (n > left) return afiErr(left ? 'Bạn còn ' + left + ' suất. Bạn giảm số mã rồi lấy lại nhé.' : 'Bạn đã dùng hết số suất của chương trình này.');
    var codes = {}; D.G.forEach(function (g) { codes[g.c] = 1; });
    var until = q.codeDays ? now + q.codeDays * 864e5 : 0; if (q.to && (!until || afiEnd(q.to) < until)) until = afiEnd(q.to);
    var nt = afiStr(p.note, 60), add = []; for (var i = 0; i < n; i++) add.push((function () { var c = afiRand(8); while (codes[c] || /^TV/.test(c)) c = afiRand(8); /* mã bắt đầu bằng TV sẽ lẫn với tiền tố TV- */ codes[c] = 1;
      return { id: 'g' + c.toLowerCase(), c: c, l: l.id, p: q.id, n: '', ph: '', nt: nt, rid: rid, at: now, snap: { pct: q.pct, cids: afiOn(q.cids), pick: q.pick, months: q.months, devs: q.devs, until: until } }; })());
    afiAppend(D, add); D.G = D.G.concat(add);
    var r = afiLeaderView(D, l, now); r.added = add.map(function (g) { return g.id; }); return r;
  }
  if (act === 'vid') { /* link video review câu lạc bộ gửi lại cho trung tâm làm tư liệu; bắt buộc có đồng ý, không ảnh hưởng quyền lấy mã */
    var u = String(p.url || '').trim(); l.vids = l.vids || [];
    if (!/^https:\/\/[^\s"'<>\\]{4,400}$/i.test(u)) return afiErr('Link cần bắt đầu bằng https:// nhé.');
    if (p.agree !== '1') return afiErr('Bạn cần đồng ý cho trung tâm dùng video trước khi gửi.');
    if (l.vids.some(function (y) { return y.u === u; })) return afiErr('Link này đã được gửi rồi.'); if (l.vids.length >= 10) return afiErr('Mỗi nhóm gửi tối đa 10 video. Bạn xóa bớt link chưa duyệt nhé.');
    l.vids.push({ id: 'v' + afiRand(6).toLowerCase(), u: u, at: now, okAt: now, st: 'new' }); afiSave(D, 'L', l);
  }
  if (act === 'viddel') {
    var vx = afiGet(l.vids || [], p.vid); if (!vx) return afiErr('Không tìm thấy video này.'); if (vx.st === 'ok') return afiErr('Video đã duyệt thì bạn liên hệ trung tâm để gỡ nhé.');
    l.vids = l.vids.filter(function (y) { return y !== vx; }); afiSave(D, 'L', l);
  }
  if (act === 'sent') { /* đã chép để gửi: để trưởng nhóm biết mã nào chưa giao cho ai */
    var ids = String(p.ids || '').split(',').slice(0, AFI_BATCH); D.G.forEach(function (x) { if (x.l === l.id && !x.sent && ids.indexOf(x.id) >= 0) { x.sent = now; afiSave(D, 'G', x); } });
  }
  if (act === 'drop') {
    var g = afiGet(D.G, p.id); if (!g || g.l !== l.id) return afiErr('Không tìm thấy suất này.');
    var s = afiSt(g, now); if (g.held && s === 'new') return afiErr('Mã này đã có người nhận nên chỉ quản trị thu hồi được.'); if (s !== 'new' && s !== 'exp') return afiErr('Suất đã kích hoạt thì chỉ quản trị thu hồi được.');
    g.offAt = now; g.offBy = l.id; afiSave(D, 'G', g);
  }
  return afiLeaderView(D, l, now);
}

function afiUse(act, p, now) {
  var dev = mqOwner(p.dev), D, g;
  if (act === 'check') { /* app hỏi các mã đã kích hoạt trên máy này còn hiệu lực không (quản trị thu hồi thì app đóng khóa) */
    if (!dev) return afiErr('dev'); D = afiLoad(); var out = {}, pk0 = afiPk(p.pk);
    /* Học viên đổi mật khẩu ở máy đang học: khóa mở máy khác đổi theo */
    if (pk0) String(p.codes || '').split(',').slice(0, 20).map(afiCode).forEach(function (c) { var x = D.G.filter(function (y) { return y.c === c; })[0]; if (x && x.pk !== pk0 && (x.devs || []).indexOf(dev) >= 0) { x.pk = pk0; afiSave(D, 'G', x); } });
    /* Đăng nhập trên máy mới (tk.gs): khóa đã theo tài khoản sang, máy này tự được ghi nhận nếu đúng mật khẩu của chủ suất và còn chỗ */
    if (pk0) String(p.codes || '').split(',').slice(0, 20).map(afiCode).forEach(function (c) { var x = D.G.filter(function (y) { return y.c === c; })[0]; if (x && (x.pk === pk0 || (!x.pk && x.ph && x.ph === afiPhone(p.phone))) && x.actAt && !x.offAt && (x.devs || []).indexOf(dev) < 0 && (x.old || []).indexOf(dev) < 0 && x.devs.length < x.snap.devs) { x.pk = pk0; x.devs.push(dev); afiSave(D, 'G', x); } });
    String(p.codes || '').split(',').slice(0, 20).map(afiCode).forEach(function (c) { var x = D.G.filter(function (y) { return y.c === c; })[0]; if (x && (x.devs || []).indexOf(dev) >= 0) out[c] = afiSt(x, now); else if (x && (x.old || []).indexOf(dev) >= 0) out[c] = x.offAt ? 'off' : 'moved'; else if (x && x.offAt && x.ph && x.ph === afiPhone(p.phone)) out[c] = 'off'; /* khóa sang máy này theo tài khoản: thu hồi thì đóng ở mọi máy */ else if (x && pk0 && x.pk === pk0 && x.actAt && (x.devs || []).length >= x.snap.devs) out[c] = 'devs'; else if (!x && (',' + mqProp('AFI_GONE') + ',').indexOf(',' + c + ',') >= 0) out[c] = 'off'; });
    return { ok: true, st: out };
  }
  var code = afiCode(p.code); if (code.length !== 8) return afiErr('code');
  D = afiLoad(); g = D.G.filter(function (x) { return x.c === code; })[0]; if (!g) { CacheService.getScriptCache().put('afi_no_' + code, '1', 600); return afiErr('code'); }
  if (act === 'look') return { ok: true, g: afiMember(D, g, dev, now) };
  if (!dev) return afiErr('dev');
  var st = afiSt(g, now), late = act === 'paid' && st === 'exp' && (g.devs || []).indexOf(dev) >= 0; /* đã trả tiền nhưng lúc đó mất mạng, báo lại sau hạn mã: vẫn nhận */
  if ((st === 'off' || st === 'exp') && !late) return afiErr(st, { g: afiMember(D, g, dev, now) });
  g.devs = g.devs || [];
  if (act === 'act') {
    var ph = afiPhone(p.phone); if (!ph) return afiErr('needphone', { g: afiMember(D, g, dev, now) });
    if (g.ph && ph !== g.ph) return afiErr('phone', { g: afiMember(D, g, dev, now) });
    var pk = afiPk(p.pk);
    /* Số này đã là của thành viên khác (mật khẩu khác): gõ nhầm số thì báo ngay chứ không ăn mất một suất. Cùng một người dùng thêm mã để cộng tháng thì vẫn được */
    if (!g.ph && pk && D.G.some(function (x) { return x !== g && x.p === g.p && x.ph === ph && x.pk && x.pk !== pk && !x.offAt && afiSt(x, now) !== 'exp'; })) return afiErr('dup', { g: afiMember(D, g, dev, now) });
    if (g.devs.indexOf(dev) < 0) {
      /* Suất đã có chủ: máy mới phải đúng mật khẩu của chủ suất. Biết mã và số điện thoại thôi thì chưa đủ (mã hay nằm trong nhóm chat) */
      if (g.pk && g.ph && (g.pf || 0) >= 10) return afiErr('passlock', { g: afiMember(D, g, dev, now) });
      if (g.pk && g.ph && g.pk !== pk) { if (pk) { g.pf = (g.pf || 0) + 1; afiSave(D, 'G', g); } return afiErr('pass', { g: afiMember(D, g, dev, now) }); }
      if (g.pf) g.pf = 0; if (pk) g.pk = pk;
      if (g.devs.length >= g.snap.devs) return afiErr('devs', { g: afiMember(D, g, dev, now) });
      if (!g.actAt) { var can = afiCids(g); if (p.cid && can.indexOf(p.cid) < 0) return afiErr('cid', { g: afiMember(D, g, dev, now) }); 
        /* Tạo tài khoản xong, chưa chọn khóa: giữ mã cho số này, chưa mở khóa nào, chưa tính là một máy */
        if (!p.cid && g.snap.pick === 'one' && !g.pick && can.length > 1) { if (!g.held) { g.held = now; g.ph = ph; g.n = afiStr(p.name, 60); afiSave(D, 'G', g); } return { ok: true, g: afiMember(D, g, dev, now) }; }
        if (g.snap.pick === 'one' && !g.pick && can.length === 1) g.pick = can.slice(); }
      if (g.snap.pick === 'one' && !g.pick) { if (afiCids(g).indexOf(p.cid) < 0) return afiErr('cid', { g: afiMember(D, g, dev, now) }); g.pick = [p.cid]; }
      if (!g.ph) g.ph = ph; if (!g.n) g.n = afiStr(p.name, 60);
      g.devs.push(dev); g.old = (g.old || []).filter(function (o) { return o !== dev; }); if (!g.actAt) g.actAt = now; afiSave(D, 'G', g);
    }
  } else if (act === 'paid') {
    if (g.devs.indexOf(dev) < 0) return afiErr('dev');
    if (g.snap.pct < 100 && !g.paidAt) { g.paidAt = now; g.ord = afiStr(p.ord, 20); g.amt = afiInt(p.amt, 0, 1e9, 0); afiSave(D, 'G', g); }
  }
  return { ok: true, g: afiMember(D, g, dev, now) };
}
