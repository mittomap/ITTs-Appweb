/* =========================================================
   Tài trợ thành viên (luồng [afi]): từ 23/12/2026 danh sách mã, câu lạc bộ, trưởng nhóm và mọi luật nằm ở máy chủ WEB
   (repo itts-app-web-info, server/tai-tro.js, https://thetutors.edu.vn/api/tai-tro). File này chỉ còn ba việc:
   1. afiAdminOk: mật khẩu máy chủ, hoi.gs, order.gs, tk.gs, mentor.gs dùng chung.
   2. mentor_afi_chuyen: web hỏi lấy dữ liệu cũ một lần. Dữ liệu gửi thẳng tới địa chỉ web viết sẵn dưới đây, không trả cho người gọi.
   3. Bản app cũ còn mở ở đâu đó vẫn gọi vào đây: chuyển tiếp sang web, trả lời y nguyên.
   Ba tab "Tai tro ..." trong Sheet giữ lại làm bản lưu, không ghi thêm nữa.
   ========================================================= */
var AFI_WEB = 'https://thetutors.edu.vn/api/tai-tro';
var AFI_TABS = { P: 'Tai tro chuong trinh', L: 'Tai tro truong nhom', G: 'Tai tro suat' };

function afiAdminOk(k) { var K = mqProp('MENTOR_KEY'); return K.length >= 8 && String(k || '') === K; }

function afiPost(p) {
  var r = UrlFetchApp.fetch(AFI_WEB, { method: 'post', payload: p, muteHttpExceptions: true }), j = mqJson(r.getContentText(), 5000000);
  return j && typeof j === 'object' ? j : { ok: false, error: 'net' };
}
/* Đọc cả ba tab. Cột cuối mỗi dòng là JSON. Còn dòng không đọc được thì báo lỗi, không chuyển thiếu mã */
function afiAll() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), D = {};
  Object.keys(AFI_TABS).forEach(function (k) {
    var sh = ss.getSheetByName(AFI_TABS[k]), n = sh ? sh.getLastRow() - 1 : 0, w = k === 'P' ? 7 : k === 'L' ? 6 : 9; D[k] = [];
    if (n > 0) sh.getRange(2, 1, n, w).getValues().forEach(function (r) { if (!String(r.join('')).trim()) return; var x = JSON.parse(r[w - 1]); D[k].push(x); });
  });
  var seed = mqProp('AFI_SEED');
  D.S = { exams: mqJson(mqProp('AFI_EXAMS') || 'null', 500), com: mqJson(mqProp('AFI_COM') || 'null', 500), gone: mqProp('AFI_GONE').split(',').filter(Boolean), seed: seed === '' ? null : +seed };
  return D;
}
/* n: chuỗi web vừa sinh và đang chờ; web chỉ nhận dữ liệu kèm đúng chuỗi này, một lần. Giữ lại để afiQuen chứng minh đúng máy chủ này */
function afiChuyen(p) {
  var n = String(p.n || ''); if (!/^[A-Za-z0-9_-]{40,100}$/.test(n)) return { ok: false, error: 'action' };
  if (mqProp('AFI_WEB_K')) { var c = afiPost({ action: 'ping' }); if (c.nhap) return { ok: false, error: 'done' }; }
  /* Ghi khóa trước khi gửi: web nhận xong mà câu trả lời rớt giữa đường thì hai bên vẫn cùng một khóa. Web nói không nhận thì trả khóa cũ */
  var S = PropertiesService.getScriptProperties(), cu = mqProp('AFI_WEB_K'), data = JSON.stringify(afiAll()); S.setProperty('AFI_WEB_K', n);
  var r = afiPost({ action: 'nhap', n: n, data: data }); if (!r.ok && r.error !== 'net') { if (cu) S.setProperty('AFI_WEB_K', cu); else S.deleteProperty('AFI_WEB_K'); }
  return { ok: !!r.ok, n: r.n || 0, error: r.ok ? undefined : r.error };
}
/* Chạy trước khi lấy khóa ghi (mentorRoute gọi): không giữ khóa trong lúc chờ web */
function afiQuick(p) {
  var act = String(p.action || '').replace(/^mentor_afi_/, '');
  try {
    if (act === 'chuyen') return afiChuyen(p);
    if (!/^(ping|look|hold|act|paid|check|me|give|drop|sent|vid|viddel)$/.test(act)) return { ok: false, error: 'moved' };
    var q = {}; Object.keys(p).forEach(function (k) { if (k !== 'key') q[k] = String(p[k]); }); q.action = act; return afiPost(q);
  } catch (e) { return { ok: false, error: act === 'chuyen' ? 'data' : 'net' }; }
}
function afiHandle(p) { return afiQuick(p); }
/* Học viên được cấp lại mật khẩu (tk.gs): báo web bỏ dấu mật khẩu cũ trên các suất của số này */
function afiQuen(phone) { var k = mqProp('AFI_WEB_K'); if (!k) return; try { afiPost({ action: 'quen', k: k, phone: phone }); } catch (e) { /* mạng lỗi thì trung tâm mở máy ở Quản trị web */ } }
