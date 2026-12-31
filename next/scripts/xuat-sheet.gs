/* Xuất toàn bộ dữ liệu máy chủ cũ (Google Sheet) ra một file để nhập vào PostgreSQL (docs/luong/next-postgres.md, mục Chuyển hẳn).
   Cách chạy: mở dự án Apps Script của Sheet, thêm file mới, dán nội dung này, chọn hàm xuatDuLieu rồi bấm Run. File itts-du-lieu-....json nằm trong Google Drive của bạn.
   Chỉ đọc Sheet, không sửa gì. File có số điện thoại, số giấy tờ của học viên: không gửi qua chat, không đưa lên GitHub, nhập xong thì xóa. Mật khẩu quản trị, khóa Zoom không nằm trong file. */
function xuatDuLieu() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), P = PropertiesService.getScriptProperties().getProperties(), ra = { luc: Date.now(), tab: {}, prop: {} };
  ss.getSheets().forEach(function (sh) { var r = sh.getLastRow(), c = sh.getLastColumn(); ra.tab[sh.getName()] = r > 1 && c ? sh.getRange(2, 1, r - 1, c).getValues().map(function (d) { return d.map(function (x) { return x instanceof Date ? x.getTime() : x; }); }) : []; });
  Object.keys(P).forEach(function (k) { if (/^(MENTOR_CFG|MENTOR_TEAM|MENTOR_DEMO|ROOM_\w+|MT_STAT_\w+)$/.test(k)) ra.prop[k] = P[k]; });
  ra.prop.AFI_GIU = P.AFI_O_DAY !== '1' ? '' : P.AFI_DICH ? 'dich' : 'day'; /* ai đang giữ mã tài trợ */
  var f = DriveApp.createFile('itts-du-lieu-' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd-HHmm') + '.json', JSON.stringify(ra), 'application/json');
  Logger.log('Xong: ' + f.getName() + ' · ' + f.getUrl());
}
