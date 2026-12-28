/* Luồng [bán]: đơn chuyển khoản qua QR (anh chốt 22/12/2026). Học viên quét QR ở trang thanh toán, app gửi đơn về đây (trạng thái Chờ tiền);
   nhân viên xem sao kê, bấm "Xác nhận đã nhận tiền" ở admin › Bán hàng › Đơn chuyển khoản; app của học viên hỏi lại định kỳ, thấy Đã nhận thì tự mở quyền lợi.
   mentorRoute (mentor.gs) rẽ action mentor_ord_... sang ordRoute. Một tab Sheet "Don hang". Mật khẩu quản trị = MENTOR_KEY (như afi.gs).
   Học viên đọc đơn của mình bằng mã đơn + tok (chuỗi ngẫu nhiên app tạo lúc gửi; máy chủ chỉ giữ bản băm). Không giữ số thẻ, không gọi ngân hàng. */
var ORD_TAB = 'Don hang';
var ORD_HEAD = ['Mã đơn', 'Lúc', 'Người mua', 'Điện thoại', 'Email', 'Nội dung đơn', 'Số tiền', 'Nội dung chuyển khoản', 'Trạng thái', 'Xác nhận lúc', 'Người xác nhận', 'Dữ liệu (app đọc, đừng sửa)'];
var ORD_ST = { wait: 'Chờ tiền', paid: 'Đã nhận tiền', off: 'Đã hủy' };
var ORD_ADM = /^(list|paid|off|back|lack|refund)$/;

function ordErr(e) { return { ok: false, error: e }; }
function ordStr(v, n) { return String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n); }
function ordId(v) { v = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return /^[A-Z0-9]{4,12}$/.test(v) ? v : ''; }
function ordTok(v) { v = String(v || ''); return /^[A-Za-z0-9]{24,64}$/.test(v) ? v : ''; }
function ordRows() { return mqRows(mqTab(ORD_TAB, ORD_HEAD), ORD_HEAD.length); }
function ordGet(id) { return ordRows().filter(function (o) { return o.id === id; })[0]; }
function ordRow(o) { return [o.id, mqTime(o.at), mqTxt(o.name), o.phone ? "'" + o.phone : '', mqTxt(o.email), mqTxt(o.what), o.total, mqTxt(o.ref), (o.st === 'wait' && !o.said ? 'Mở QR, chưa báo đã chuyển' : ORD_ST[o.st] || o.st), mqTime(o.doneAt), mqTxt(o.by), JSON.stringify(o)]; }
function ordSave(o) {
  var sh = mqTab(ORD_TAB, ORD_HEAD), row = ordRow(o), f = sh.getRange('A:A').createTextFinder(o.id).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
/* App học viên đọc: short = còn thiếu bao nhiêu, canceled = trung tâm hủy đơn (học viên tự đổi đơn thì không tính), why = lý do hủy, refunded = đã hoàn bao nhiêu. App bản cũ bỏ qua các trường này */
function ordPub(o) { var g = +o.got || 0, off = o.st === 'off' && o.by !== 'Học viên đổi đơn'; return { id: o.id, at: o.at, st: o.st, total: o.total, ref: o.ref, doneAt: o.doneAt || 0, got: g, short: o.st === 'wait' && g > 0 && g < o.total ? o.total - g : 0, canceled: off, why: off ? o.why || '' : '', refunded: off ? +o.refd || 0 : 0 }; }
function ordAdm(o) { return { id: o.id, at: o.at, st: o.st, total: o.total, ref: o.ref, name: o.name, phone: o.phone, email: o.email, what: o.what, doneAt: o.doneAt || 0, by: o.by || '', said: o.said || 0, dongY: o.dongY || 0, more: !!(o.lackAt && o.said > o.lackAt), got: +o.got || 0, why: o.why || '', refunded: +o.refd || 0, refundAt: o.refAt || 0, refundBy: o.refBy || '' }; }

/* Gọi từ mentorRoute, đã giữ khóa ghi */
function ordRoute(p) {
  var act = String(p.action || '').replace(/^mentor_ord_/, ''), now = Date.now(), o;
  if (act === 'ping') return { ok: true, ord: 1 };
  if (ORD_ADM.test(act)) {
    if (!(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return ordErr('key'); }
    /* Đơn chờ tiền luôn có đủ trong danh sách; đơn đã xong thì 300 đơn mới nhất */
    if (act === 'list') { var all = ordRows(), cut = all.length - 300; return { ok: true, list: all.filter(function (x, i) { return i >= cut || x.st === 'wait'; }).reverse().map(ordAdm) }; }
    o = ordGet(ordId(p.id)); if (!o) return ordErr('id');
    if (act === 'paid') { if (o.st === 'paid') return { ok: true, o: ordAdm(o) }; o.st = 'paid'; o.got = 0; o.doneAt = now; o.by = ordStr(p.by, 60) || 'Quản trị'; }
    else if (act === 'off') { if (o.st === 'paid') return ordErr('paid'); o.st = 'off'; o.doneAt = now; o.by = ordStr(p.by, 60) || 'Quản trị'; o.why = ordStr(p.why, 160); /* got: số khách đã chuyển, kể cả đủ tiền, để nhớ hoàn */ if (String(p.got == null ? '' : p.got) !== '') { var rec = Math.round(+p.got); if (!(rec >= 0) || rec > 100000000) return ordErr('bad'); o.got = rec; } }
    /* Khách chuyển thiếu: ghi số đã nhận (0 = xóa ghi chú). Đơn đã hủy vẫn giữ số này để nhớ hoàn tiền, hoàn xong thì ghi 0 */
    else if (act === 'lack') { var got = Math.round(+p.got); if (o.st === 'paid' || !(got >= 0) || got > 100000000) return ordErr('bad'); o.got = got; o.lackAt = got ? now : 0; }
    /* Đã hoàn tiền đơn hủy: giữ lại số tiền, giờ, người hoàn để tra sau này. Bấm hai lần không cộng hai lần */
    else if (act === 'refund') { if (o.st !== 'off') return ordErr('bad'); var g = +o.got || (o.refd ? 0 : Math.round(+p.got) || 0); if (!g && o.refd) return { ok: true, o: ordAdm(o) }; if (!(g > 0) || g > 100000000) return ordErr('bad'); o.refd = (+o.refd || 0) + g; o.refAt = now; o.refBy = ordStr(p.by, 60) || 'Quản trị'; o.got = 0; }
    else { o.st = 'wait'; o.doneAt = 0; o.by = ''; o.why = ''; }
    ordSave(o); SpreadsheetApp.flush(); return { ok: true, o: ordAdm(o) };
  }
  var id = ordId(p.id), tok = ordTok(p.tok); if (!id || !tok) return ordErr('id');
  o = ordGet(id);
  if (act === 'new') {
    if (o) return o.h === mqHash('ord|' + tok) ? { ok: true, o: ordPub(o) } : ordErr('id');
    /* Chặn gửi dồn: mỗi số điện thoại tối đa 20 đơn chờ */
    var phone = ordStr(p.phone, 15).replace(/\D/g, ''), total = Math.round(+p.total);
    if (!/^0\d{9}$/.test(phone) || !(total > 0) || total > 100000000) return ordErr('bad');
    if (ordRows().filter(function (x) { return x.phone === phone && x.st === 'wait'; }).length >= 20) return ordErr('many');
    o = { id: id, h: mqHash('ord|' + tok), at: now, st: 'wait', total: total, ref: ordStr(p.ref, 40), name: ordStr(p.name, 80), phone: phone, email: ordStr(p.email, 120), what: ordStr(p.what, 400), dongY: +p.dongY > 0 ? now : 0 }; /* dongY: khách đã đánh dấu đồng ý điều khoản, ghi theo giờ máy chủ */
    ordSave(o); SpreadsheetApp.flush(); return { ok: true, o: ordPub(o) };
  }
  /* Học viên đổi sang đơn khác: đơn cũ thôi chờ tiền, nhân viên vẫn mở lại được */
  if (act === 'drop') { if (!o || o.h !== mqHash('ord|' + tok)) return ordErr('id'); if (o.st === 'wait') { o.st = 'off'; o.doneAt = now; o.by = 'Học viên đổi đơn'; ordSave(o); SpreadsheetApp.flush(); } return { ok: true, o: ordPub(o) }; }
  /* Học viên bấm "Tôi đã chuyển khoản" (vòng chấm 1): nhân viên phân biệt đơn đã báo chuyển với đơn chỉ mở QR */
  if (act === 'said') { if (!o || o.h !== mqHash('ord|' + tok)) return ordErr('id'); if (o.st === 'wait' && (!o.said || (o.lackAt && o.said <= o.lackAt))) { /* lần hai: học viên báo đã chuyển nốt phần còn thiếu */ o.said = now; ordSave(o); SpreadsheetApp.flush(); } return { ok: true, o: ordPub(o) }; }
  if (act === 'get') return o && o.h === mqHash('ord|' + tok) ? { ok: true, o: ordPub(o) } : ordErr('id');
  return ordErr('action');
}
