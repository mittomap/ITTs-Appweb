/* Đăng ký thi (anh đổi cách làm 24/12/2026): học viên gửi thông tin cá nhân + tuần, tháng muốn thi; trung tâm tìm lịch rồi liên hệ lại (docs/luong/dang-ky-thi.md).
   mentorRoute (mentor.gs) rẽ action mentor_thi_... sang đây: thiQuick trả lời yêu cầu chỉ đọc, mật khẩu sai trước khi lấy khóa ghi; thiHandle chạy trong khóa.
   - Học viên (uid = mã máy của tài khoản, như nộp bài): my, send (gửi mới, sửa), ok (đồng ý lịch trung tâm tìm được), cancel, del (xóa hẳn). KHÔNG bao giờ trả số giấy tờ đầy đủ về app, chỉ 4 số cuối.
   - Quản trị (key = MENTOR_KEY): list (số giấy tờ đã che), idno (xem số đầy đủ của một hồ sơ), set, rm.
   Tab Sheet "Dang ky thi". Tự xóa hồ sơ sau 12 tháng kể từ lần cập nhật cuối (chính sách bảo mật trên web, mục 3). */
var THI_TAB = 'Dang ky thi';
var THI_HEAD = ['Mã', 'Gửi lúc', 'Họ tên', 'Điện thoại', 'Kỳ thi', 'Muốn thi', 'Nơi muốn thi', 'Trạng thái', 'Nơi thi, ngày thi đã chốt', 'Người phụ trách', 'Dữ liệu (app đọc, đừng sửa)'];
var THI_ST = { received: 'Đã nhận thông tin', finding: 'Đang tìm lịch', agree: 'Chờ học viên chốt lịch', registered: 'Đã đăng ký thi', scored: 'Đã có điểm', fix: 'Cần bổ sung', cancelled: 'Đã hủy' };
var THI_INFO = { fullName: 60, dob: 10, gender: 10, birthPlace: 60, ethnic: 30, nationality: 40, idType: 20, idNo: 14, idIssue: 10, idPlace: 80, idExpiry: 10, phone: 15, email: 80, address: 160, org: 100, studentId: 30, purpose: 80, specialNote: 200 };
var THI_KEEP = 365 * 86400000;

function thiStr(v, n) { return String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n); }
function thiDate(v) { v = String(v || ''); return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : ''; }
function thiErr(e) { return { ok: false, error: e }; }
function thiTab() { return mqTab(THI_TAB, THI_HEAD); }
function thiAll() { return mqRows(thiTab(), THI_HEAD.length); }
function thiHas() { return !!SpreadsheetApp.getActiveSpreadsheet().getSheetByName(THI_TAB); }
function thiGet(id) { return thiAll().filter(function (x) { return x.id === id; })[0]; }
function thiAdm(p) { return typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')); }
/* Tư vấn viên chỉ thấy hồ sơ của học viên mình phụ trách (tk.gs tkLocSo) */
function thiLoc(p) { var f = p.nvTv && typeof tkLocSo === 'function' ? tkLocSo(p) : null; return function (o) { return !f || f(o.info.phone); }; }
function thiWant(o) { return o.month ? (o.weeks && o.weeks.length ? 'Tuần ' + o.weeks.join(', ') + ' ' : '') + 'tháng ' + o.month.slice(5) + '/' + o.month.slice(0, 4) : 'Chưa rõ, cần tư vấn'; }
function thiRow(o) { var i = o.info; return [o.id, mqTime(o.at), mqTxt(i.fullName + (o.demo ? ' (mẫu)' : '')), "'" + i.phone, mqTxt(o.exam + ' ' + o.test), thiWant(o), mqTxt(o.city), THI_ST[o.status] || o.status, mqTxt([o.place, o.date].filter(Boolean).join(', ')), mqTxt(o.by || ''), JSON.stringify(o)]; }
function thiSave(o) { var sh = thiTab(), row = thiRow(o), f = sh.getRange('A:A').createTextFinder(o.id).matchEntireCell(true).findNext(); if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row); }
function thiDrop(id) { var sh = thiTab(), f = sh.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext(); if (f && f.getRow() > 1) sh.deleteRow(f.getRow()); }
/* Bản gửi ra ngoài: bỏ mã chủ, che số giấy tờ */
function thiOut(o, adm) { var r = JSON.parse(JSON.stringify(o)), n = String(r.info.idNo || ''); delete r.owner; if (adm !== true) delete r.xem; /* ai đã xem số đầy đủ: chỉ admin thấy */ r.info.idNo = n ? '••••' + n.slice(-4) : ''; return r; }
function thiAdmOut(o) { return thiOut(o, true); }
function thiHist(o, note, now) { o.hist = (o.hist || []).concat([{ s: o.status, at: now, note: note }]).slice(-40); o.upd = now; }
/* Mỗi tài khoản 20 lượt trong 6 giờ, cả hệ thống 200 lượt mỗi giờ: người lạ không đổ đầy được danh sách */
function thiFlood(owner, max) { /* tài khoản mẫu được 100 lượt để thử */ var C = CacheService.getScriptCache(), g = 'thiall_' + Math.floor(Date.now() / 3600000), k = 'thi_' + owner.slice(0, 24), m = +C.get(g) || 0, n = +C.get(k) || 0; if (m >= 200 || n >= max) return true; C.put(g, String(m + 1), 3700); C.put(k, String(n + 1), 21600); return false; }
function thiClean(now) { var C = CacheService.getScriptCache(); if (C.get('thi_clean')) return; thiAll().filter(function (x) { return now - (x.upd || x.at) > THI_KEEP; }).slice(0, 20).forEach(function (x) { thiDrop(x.id); }); C.put('thi_clean', '1', 21600); }

function thiQuick(p) {
  var act = String(p.action || '').replace(/^mentor_thi_/, ''), owner, o;
  if (act === 'ping') return { ok: true, thi: 1 };
  if (/^(list|idno|set|rm)$/.test(act)) {
    if (!thiAdm(p)) { Utilities.sleep(1200); return thiErr('key'); }
    if (act === 'list' && thiHas() && !CacheService.getScriptCache().get('thi_clean')) return null; /* tới lượt dọn hồ sơ quá hạn: cần khóa ghi */
    if (act === 'list') return { ok: true, list: thiHas() ? thiAll().filter(thiLoc(p)).map(thiAdmOut) : [] };
    return null;
  }
  if (!/^(my|send|ok|cancel|del)$/.test(act)) return thiErr('action');
  owner = mqOwner(p.uid); if (!owner) return thiErr('uid');
  if (act === 'my') return { ok: true, list: thiHas() ? thiAll().filter(function (x) { return x.owner === owner; }).map(thiOut) : [] };
  return null;
}
function thiHandle(p) { var r = thiRun(p); SpreadsheetApp.flush(); return r; }
function thiRun(p) {
  var act = String(p.action || '').replace(/^mentor_thi_/, ''), now = Date.now(), id = thiStr(p.id, 30).replace(/[^a-z0-9]/gi, ''), o, v;
  if (thiHas()) thiClean(now);
  if (act === 'list') return thiAdm(p) ? { ok: true, list: thiAll().filter(thiLoc(p)).map(thiAdmOut) } : thiErr('key');
  if (act === 'idno') { /* xem số đầy đủ: ghi lại ai xem, lúc nào; không đổi upd để không chặn người đang gõ */
    if (!thiAdm(p)) return thiErr('key'); o = thiHas() ? thiGet(id) : null; if (!o) return thiErr('id'); if (!thiLoc(p)(o)) return thiErr('quyen');
    o.xem = (o.xem || []).concat([{ at: now, by: thiStr(p.by, 60) }]).slice(-20); thiSave(o); return { ok: true, idNo: o.info.idNo || '', xem: o.xem };
  }
  if (act === 'set' || act === 'rm') {
    if (!thiAdm(p)) return thiErr('key');
    o = thiGet(id); if (!o) return thiErr('id'); if (!thiLoc(p)(o)) return thiErr('quyen');
    if (act === 'rm') { thiDrop(id); return { ok: true }; }
    if (String(p.upd || '') !== String(o.upd)) { return { ok: false, error: 'new', o: thiAdmOut(o) }; } /* học viên vừa sửa, hoặc nhân viên khác vừa lưu: không đè lên nhau */
    v = mqJson(p.o, 6000); if (!v || !THI_ST[v.status]) return thiErr('data');
    if (v.status === 'registered' && (!thiStr(v.place, 200) || !thiDate(v.date))) return thiErr('date');
    var was = o.status, cu = [o.place, o.date, o.time, o.fee].join('|'); o.status = v.status; o.by = thiStr(p.by, 60);
    o.msg = thiStr(v.msg, 800); o.place = thiStr(v.place, 200); o.date = thiDate(v.date); o.time = thiStr(v.time, 60); o.fee = thiStr(v.fee, 60); o.sbd = thiStr(v.sbd, 40); o.score = thiStr(v.score, 120);
    if (o.status === 'agree' && (was !== 'agree' || cu !== [o.place, o.date, o.time, o.fee].join('|'))) o.ok = 0; /* đổi lịch thì hỏi lại học viên */
    thiHist(o, was === o.status ? 'Trung tâm cập nhật' : '', now); thiSave(o); return { ok: true, o: thiAdmOut(o) };
  }
  var owner = mqOwner(p.uid); if (!owner) return thiErr('uid');
  if (act === 'cancel' || act === 'del') {
    o = thiGet(id); if (!o || o.owner !== owner) return thiErr('id');
    if (act === 'del') { if (!/^(cancelled|scored)$/.test(o.status)) return thiErr('st'); thiDrop(id); return { ok: true }; }
    if (/^(registered|scored)$/.test(o.status)) return thiErr('st'); /* đã nộp cho đơn vị thi: phải hỏi trung tâm */
    if (o.status !== 'cancelled') { o.status = 'cancelled'; thiHist(o, 'Học viên hủy', now); thiSave(o); } return { ok: true, o: thiOut(o) };
  }
  if (act === 'ok') { /* upd: đồng ý đúng lịch đang thấy, trung tâm vừa đổi thì phải xem lại */
    o = thiGet(id); if (!o || o.owner !== owner) return thiErr('id');
    if (o.status !== 'agree') return { ok: false, error: 'st', o: thiOut(o) };
    if (o.ok) return { ok: true, o: thiOut(o) };
    if (String(p.upd || '') !== String(o.upd)) return { ok: false, error: 'new', o: thiOut(o) };
    o.ok = now; thiHist(o, 'Học viên đồng ý lịch thi', now); thiSave(o); return { ok: true, o: thiOut(o) };
  }
  if (act !== 'send') return thiErr('action');
  v = mqJson(p.o, 8000); if (!v || !v.info || !id) return thiErr('data');
  o = thiGet(id); if (o && o.owner !== owner) return thiErr('id');
  if (o && !/^(received|finding|agree|fix)$/.test(o.status)) return { ok: false, error: 'st', o: thiOut(o) };
  if (!o && p.edit === '1') return thiErr('id');
  var info = {}; Object.keys(THI_INFO).forEach(function (k) { info[k] = thiStr(v.info[k], THI_INFO[k]); });
  info.phone = info.phone.replace(/\D/g, ''); info.idNo = /^•/.test(info.idNo) ? '' : info.idNo.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (o && !info.idNo && info.idType === o.info.idType) info.idNo = o.info.idNo; /* sửa mà để trống số giấy tờ: giữ số đã gửi */
  if (info.fullName.split(/\s+/).length < 2 || !/^0\d{9}$/.test(info.phone) || !thiDate(info.dob) || !(info.idType === 'CCCD' ? /^\d{12}$/ : /^[A-Z0-9]{6,12}$/).test(info.idNo) || !/^[A-Z]{3,10}$/.test(String(v.exam || ''))) return thiErr('data');
  if (!o && thiAll().some(function (x) { return x.owner === owner && x.exam === v.exam && /^(received|finding|agree|fix|registered)$/.test(x.status) && !(x.status === 'registered' && x.date && x.date < mqDay(now)); })) return thiErr('open');
  var want = { exam: o ? o.exam : v.exam, test: thiStr(v.test, 80), level: thiStr(v.level, 40), month: /^\d{4}-\d{2}$/.test(String(v.month || '')) ? v.month : '', city: thiStr(v.city, 80), need: thiDate(v.need), note: thiStr(v.note, 400) };
  want.weeks = want.month && Array.isArray(v.weeks) ? [1, 2, 3, 4].filter(function (w) { return v.weeks.indexOf(w) >= 0; }) : [];
  var khac = o && Object.keys(want).some(function (k) { return JSON.stringify(want[k]) !== JSON.stringify(o[k]); });
  /* Gửi lại vì mạng chập chờn: y hệt bản đã nhận thì thôi; khác (học viên quay lại sửa rồi gửi) thì tính là sửa */
  if (o && p.edit !== '1' && !khac && Object.keys(info).every(function (k) { return info[k] === (o.info[k] || ''); })) return { ok: true, o: thiOut(o) };
  if (thiFlood(p.demo === '1' ? 'mau' + owner : owner, p.demo === '1' ? 100 : 20)) return thiErr('many');
  var n = o || { id: id, owner: owner, at: now, status: 'received', hist: [], msg: '', place: '', date: '', time: '', fee: '', sbd: '', score: '' };
  Object.keys(want).forEach(function (k) { n[k] = want[k]; }); n.info = info; n.agree = now;
  if (o && n.status === 'fix') n.status = 'received';
  /* Đang chờ chốt lịch mà đổi tuần, nơi thi, dặn thêm: lịch cũ không còn đúng ý, trung tâm phải tìm lại */
  if (o && n.status === 'agree' && khac) { n.status = 'received'; n.ok = 0; n.msg = ''; }
  if (p.demo === '1') n.demo = 1;
  thiHist(n, o ? 'Học viên sửa thông tin' : 'Học viên gửi thông tin', now); thiSave(n); return { ok: true, o: thiOut(n) };
}
