/* Chống "trang trắng" ở trang quản trị: nếu có lỗi làm trang không vẽ được, hiện lỗi cụ thể và cách khắc phục thay vì để trắng.
   Nạp ngay sau flag.js (trước app và admin.js) để bắt được cả lỗi lúc khởi động. Không dùng script viết thẳng trong HTML
   vì khung xem artifact chặn. */
(function () {
  var errs = [];
  window.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t !== window && (t.src || t.href)) errs.push('Không tải được file: ' + (t.src || t.href).split('?')[0]);
    else errs.push((e.message || 'Lỗi') + (e.filename ? ' (' + e.filename.split('/').pop().split('?')[0] + ':' + e.lineno + ')' : ''));
    show();
  }, true);
  window.addEventListener('unhandledrejection', function (e) { errs.push('Lỗi: ' + (e.reason && e.reason.message || e.reason)); show(); });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function show() {
    setTimeout(function () {
      var root = document.getElementById('admin');
      if (!root || (root.textContent.trim().length > 80 && !root.querySelector('.qtr-crash'))) return; /* trang đã vẽ được: lỗi lặt vặt, bỏ qua */
      root.innerHTML = '<div class="qtr-crash" style="max-width:640px;margin:48px auto;padding:24px;border:1px solid #f3c2c2;border-radius:14px;background:#fff;color:#1f2937;font:15px/1.5 system-ui,sans-serif">' +
        '<h1 style="font-size:20px;margin:0 0 8px">Trang quản trị chưa mở được</h1>' +
        '<p style="margin:0 0 12px">Thường do trình duyệt còn giữ bản cũ, hoặc dữ liệu quản trị lưu trên máy này không khớp bản mới. Thử lần lượt:</p>' +
        '<ol style="margin:0 0 14px;padding-left:20px"><li>Tải lại trang (Ctrl+Shift+R, trên Mac là Cmd+Shift+R).</li><li>Nếu vẫn lỗi: bấm nút bên dưới để xóa bản nháp quản trị <b>trên máy này</b> (nội dung đã xuất bản và tiến độ học không bị ảnh hưởng).</li></ol>' +
        '<button type="button" id="qtr-crash-reset" style="padding:9px 14px;border-radius:10px;border:1px solid #E11D2A;background:#E11D2A;color:#fff;font-weight:600;cursor:pointer">Xóa bản nháp quản trị và tải lại</button>' +
        '<details style="margin-top:16px"><summary style="cursor:pointer">Chi tiết lỗi (gửi cho kỹ thuật)</summary><pre style="white-space:pre-wrap;font-size:12.5px;background:#f6f7f9;padding:10px;border-radius:8px">' + esc(errs.slice(0, 8).join('\n')) + '</pre></details></div>';
      var b = document.getElementById('qtr-crash-reset');
      if (b) b.onclick = function () {
        if (!confirm('Xóa bản nháp và nhật ký quản trị lưu trên trình duyệt này?')) return;
        try { Object.keys(localStorage).forEach(function (k) { if (/^itts-admin-(draft|log|pub)$/.test(k)) localStorage.removeItem(k); }); } catch (e) {}
        location.reload();
      };
    }, 0);
  }
  window.addEventListener('load', function () { var r = document.getElementById('admin'); if (r && !window.ITTS_CHO /* bản Next.js: đang tải bài từ database (next/khach/kho.ts) */ && r.textContent.trim().length < 80 && !r.querySelector('button,a[href]') /* trang ngắn nhưng đã vẽ */) { if (!errs.length) errs.push('Trang không vẽ được nội dung (không có thông báo lỗi).'); show(); } });
})();
