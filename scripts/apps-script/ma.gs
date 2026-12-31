/* =========================================================
   Mã giới thiệu dùng chung (31/12/2026): một mã cho nhiều người, nhập lúc tạo tài khoản, máy chủ tự cấp gói đã định cho mã đó. Mỗi số điện thoại nhận một lần.
   Khác mã tài trợ TV-... (afi.gs): mã đó mỗi người một mã. Mã giảm giá ở trang thanh toán cũng là chuyện khác.
   Lần cấp đi chung đường với trung tâm cấp ở trang Học viên (tk.gs act cap): học viên nhận qua js/dong-bo.js, quản trị xem, thu hồi ở trang Học viên.
   Bật tắt, số lượt, hạn nhập, gói cấp: admin app › Tài trợ thành viên › Mã giới thiệu (src/admin/ma-gioi-thieu.js). Cùng câu trả lời với next/lib/may-chu/ma-gioi-thieu.ts.
   ========================================================= */
var MA_TAB = 'Ma gioi thieu', MA_HEAD = ['Mã', 'Dùng cho', 'Đã dùng', 'Sửa lần cuối', 'Dữ liệu (app đọc, đừng sửa)'];
/* Mã có sẵn khi tab chưa có dòng nào: nhân viên công ty dùng thử app */
var MA_GOC = { ma: 'ITTS', hien: 'ITTs', ten: 'Nhân viên ITTs', on: 1, max: 50, het: '2027-01-31', kt: 'VSTEP', thang: 1, mm: 1, ngay: 0 };
/* Gõ hoa, thường, có dấu cách, gạch ngang đều là một mã */
function maChuan(v) { v = String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); return v.length >= 3 && v.length <= 20 ? v : ''; }
function maDs() {
  var L = mqRows(mqTab(MA_TAB, MA_HEAD), MA_HEAD.length); if (L.length) return L;
  var g = JSON.parse(JSON.stringify(MA_GOC)); g.at = 0; g.by = ''; g.dung = []; return [g];
}
function maLuu(r) {
  var sh = mqTab(MA_TAB, MA_HEAD), row = ['Mã ' + r.ma, mqTxt(r.ten), r.dung.length + '/' + r.max, mqTime(r.at), JSON.stringify(r)], f;
  if (sh.getLastRow() < 2 && r.ma !== MA_GOC.ma) maLuu(maDs()[0]); /* ghi mã có sẵn xuống trước, để thêm mã khác không làm mất nó */
  f = sh.getRange('A:A').createTextFinder(row[0]).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
function maTim(v) { v = maChuan(v); return v ? maDs().filter(function (r) { return r.ma === v; })[0] || null : null; }
function maLoi(r) { return !r ? 'ma' : !r.on ? 'matat' : r.het && mqDay(Date.now()) > r.het ? 'mahet' : r.dung.length >= r.max ? 'maday' : ''; }
function maNgay(s) { var d = /^\d{4}-\d{2}-\d{2}$/.test(s) ? new Date(s + 'T00:00:00Z') : null; return !!d && !isNaN(d) && d.toISOString().slice(0, 10) === s; }
function maGoi(r) { return { ma: r.ma, hien: r.hien, kt: r.thang ? r.kt : '', thang: r.thang, mm: r.mm, ngay: r.ngay }; }

/* Không giữ khóa ghi. mentor_tk_ma xem=1: hỏi trước khi tạo tài khoản. mentor_tk_mads: danh sách cho quản trị */
function maDoc(p) {
  if (String(p.action) === 'mentor_tk_ma') { var r = maTim(p.ma), e = maLoi(r); if (e === 'ma') Utilities.sleep(800); return e ? tkErr(e) : Object.assign({ ok: true }, maGoi(r)); }
  if (!tkAdmOk(p.key)) { Utilities.sleep(1200); return tkErr('key'); }
  var sh = tkSheet(), n = sh.getLastRow() - 1, nay = mqDay(Date.now()), T = {};
  (n > 0 ? sh.getRange(2, 1, n, TK_COL).getValues() : []).forEach(function (r) { try { var o = JSON.parse(r[TK_COL - 1]); T[o.phone] = { ten: o.name || '', what: String(r[4] || ''), luu: +o.up || 0, khoa: o.khoa ? 1 : 0, cap: o.cap || [] }; } catch (e) { /* dòng hỏng: bỏ qua */ } });
  return { ok: true, ds: maDs().map(function (r) { return Object.assign(maGoi(r), { kt: r.kt, ten: r.ten, on: r.on ? 1 : 0, max: r.max, het: r.het, at: r.at, by: r.by, dung: r.dung.length, ai: r.dung.map(function (d) {
    var t = T[d[0]], c = t && t.cap.filter(function (x) { return x.id === maCapId(r.ma, d[0]); })[0];
    return { sdt: d[0], at: d[1], ten: t ? t.ten : '', what: t ? t.what : '', tt: t ? tkTinh(t.what, nay, t.luu) : 'chua', khoa: t ? t.khoa : 0, cho: c && !c.nhan ? 1 : 0 };
  }).sort(function (a, b) { return b.at - a.at; }) }); }).sort(function (a, b) { return a.ma < b.ma ? -1 : 1; }) };
}
/* Cố định theo mã và số: gửi lại vì mạng chậm vẫn là một lần cấp */
function maCapId(ma, phone) { return 'ma' + mqHash('ma|' + ma + '|' + phone).slice(0, 14); }

/* Gọi từ tkRoute, đã giữ khóa ghi */
function maNhan(p, o) {
  var r = maTim(p.ma); if (!r) return tkErr('ma');
  var id = maCapId(r.ma, o.phone), co = r.dung.some(function (d) { return d[0] === o.phone; }), now = Date.now();
  if (co && (o.cap || []).some(function (c) { return c.id === id; })) return { ok: true, roi: 1, cap: tkCapRa(o) };
  /* Ghi lượt dùng trước, cấp sau. Hỏng giữa chừng (đã có lượt mà chưa có lần cấp) thì lần gửi lại cấp bù, vẫn một lượt */
  if (!co) { var e = maLoi(r); if (e) return tkErr(e); r.dung.push([o.phone, now]); maLuu(r); }
  o.cap = tkCapGon((o.cap || []).concat({ id: id, at: now, kt: r.thang ? r.kt : '', thang: r.thang, mm: r.mm, ngay: r.ngay, ly: 'Mã giới thiệu ' + r.hien, by: 'Tự động' }));
  tkSave(o, o._data); SpreadsheetApp.flush(); return { ok: true, roi: 0, cap: tkCapRa(o) };
}
/* Quản trị rút lại lần cấp chưa tới máy (tk.gs huy): trả lại lượt, số đó nhập lại được */
function maTra(id, phone) { maDs().forEach(function (r) { if (id === maCapId(r.ma, phone)) { r.dung = r.dung.filter(function (d) { return d[0] !== phone; }); maLuu(r); } }); }
/* Quản trị thêm, sửa mã. Đổi gói chỉ áp dụng cho người nhập sau đó. Không có xóa: tắt mã là đủ, danh sách người đã dùng còn nguyên */
function maGhi(p) {
  if (!tkAdmOk(p.key)) { Utilities.sleep(1200); return tkErr('key'); }
  var ma = maChuan(p.ma), cu = maTim(ma), so = function (v, a, b) { v = String(v == null ? '' : v); return /^\d{1,4}$/.test(v) && +v >= a && +v <= b ? +v : -1; };
  if (p.moi === '1' && cu) return tkErr('trung'); if (p.moi !== '1' && !cu) return tkErr('ma');
  var r = { ma: ma, hien: cu ? cu.hien : ordTkStr(p.ma, 24), ten: ordTkStr(p.ten, 60), on: p.on === '1' ? 1 : 0, max: so(p.max, 1, 1000), het: String(p.het || ''), kt: /^[A-Z0-9]{2,12}$/.test(p.kt || '') ? p.kt : '', thang: so(p.thang, 0, 12), mm: so(p.mm, 0, 12), ngay: so(p.ngay, 0, 60), at: Date.now(), by: ordTkStr(p.by, 60), dung: cu ? cu.dung : [] };
  if (!ma || !r.ten || r.max < 0 || r.thang < 0 || r.mm < 0 || r.ngay < 0 || !(r.thang + r.mm + r.ngay) || (r.thang && !r.kt) || (r.het && !maNgay(r.het))) return tkErr('bad');
  maLuu(r); SpreadsheetApp.flush(); return { ok: true };
}
