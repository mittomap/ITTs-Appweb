/* Chuyển dữ liệu của bản đội ngũ thử từ Google Sheet sang máy chủ thử trên Vercel (anh chọn "Database thử riêng", 01/01/2027; docs/luong/next-postgres.md, mục Máy chủ thử).
   Máy chủ thử gọi mentor_chuyen kèm số n do nó ký, hết hạn sau 10 phút. Sheet hỏi lại đúng địa chỉ dưới đây xem n có thật không rồi mới gửi, nên dữ liệu không đi đâu khác, người ngoài gọi cũng không lấy được gì.
   che = thu: chép thử, Sheet vẫn chạy như cũ, chép lại bao nhiêu lần cũng được.
   che = that: chép lần cuối trong lúc giữ khóa ghi; đủ dòng thì đặt thuộc tính CHUYEN_XONG, từ đó Sheet thôi ghi, mọi yêu cầu (máy còn mở bản cũ, web) chuyển tiếp sang máy chủ thử.
   Quay về Sheet: xóa thuộc tính CHUYEN_XONG (dữ liệu ghi bên kia sau lúc chuyển không tự về). */
var CHUYEN_GOC = ''; /* địa chỉ máy chủ thử. Chỉ điền khi đã thấy chính địa chỉ đó thuộc project của mình: dữ liệu học viên gửi về đây */
function chuyenGui(duong, o) { var r = UrlFetchApp.fetch(CHUYEN_GOC + duong, Object.assign({ method: 'post', muteHttpExceptions: true, followRedirects: false }, o)); try { return JSON.parse(r.getContentText()); } catch (e) { return { ok: false, error: 'net', ma: r.getResponseCode() }; } }
function chuyenLay() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), P = PropertiesService.getScriptProperties().getProperties(), ra = { luc: Date.now(), tab: {}, prop: {} };
  ss.getSheets().forEach(function (sh) { var r = sh.getLastRow(), c = sh.getLastColumn(); ra.tab[sh.getName()] = r > 1 && c ? sh.getRange(2, 1, r - 1, c).getValues().map(function (d) { return d.map(function (x) { return x instanceof Date ? x.getTime() : x; }); }) : []; });
  Object.keys(P).forEach(function (k) { if (/^(MENTOR_CFG|MENTOR_TEAM|MENTOR_DEMO|ROOM_\w+|MT_STAT_\w+)$/.test(k)) ra.prop[k] = P[k]; });
  ra.prop.AFI_GIU = P.AFI_O_DAY === '1' ? 'dich' : ''; /* chép lúc đang giữ khóa ghi: mã tài trợ không đổi giữa chừng */
  return ra;
}
function chuyenRoute(p) {
  if (!CHUYEN_GOC) return { ok: false, error: 'action' }; if (mqProp('CHUYEN_XONG')) return { ok: false, error: 'done' };
  var n = String(p.n || ''), that = p.che === 'that'; if (!/^(thu|that)\.\d{13}\.[0-9a-f]{64}$/.test(n) || n.split('.')[0] !== (that ? 'that' : 'thu')) return { ok: false, error: 'action' };
  if (!chuyenGui('/api/nhap-sheet', { payload: { viec: 'hoi', n: n } }).ok) return { ok: false, error: 'key' };
  var lock = LockService.getScriptLock(); if (!lock.tryLock(20000)) return { ok: false, error: 'busy' };
  try {
    SpreadsheetApp.flush();
    var g = Utilities.gzip(Utilities.newBlob(JSON.stringify(chuyenLay()), 'application/json')).getBytes(); if (g.length > 4300000) return { ok: false, error: 'to', co: g.length }; /* Vercel nhận tối đa 4,5 MB một lượt */
    var r = chuyenGui('/api/nhap-sheet?viec=nhan&n=' + n, { contentType: 'application/octet-stream', payload: g });
    if (r.ok && that) PropertiesService.getScriptProperties().setProperty('CHUYEN_XONG', String(Date.now()));
    return r;
  } finally { lock.releaseLock(); }
}
/* Đã chuyển: trả câu trả lời của máy chủ thử; null là chưa chuyển */
function chuyenTiep(p) {
  if (!mqProp('CHUYEN_XONG')) return null;
  var q = {}; Object.keys(p).forEach(function (k) { q[k] = String(p[k]); }); return chuyenGui('/api/may-chu', { payload: q });
}
