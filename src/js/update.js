/* Nhắc tải lại khi đã có bản mới: so số phiên bản đang chạy với version.json trên máy chủ.
   Kiểm tra mỗi 5 phút và khi quay lại tab. Không tự tải lại, đang làm bài dở thì hỏi trước. */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const meta = document.querySelector('meta[name="app-version"]');
  const RUN = meta ? meta.content.replace(/^\?v=/, '') : '';
  if (!RUN || !window.fetch) return;
  let shown = false, last = 0;
  function bar() {
    if (shown) return; shown = true;
    const el = document.createElement('div');
    el.className = 'upd-bar'; el.setAttribute('role', 'status');
    el.innerHTML = '<span>✨ Đã có bản mới</span><button class="upd-go" type="button">Tải lại</button><button class="upd-x" type="button" aria-label="Để sau">×</button>';
    el.querySelector('.upd-x').onclick = () => el.remove();
    el.querySelector('.upd-go').onclick = () => {
      const msg = A.guardMsg && A.guardMsg();
      if (!msg) return location.reload();
      A.dialog({ title: 'Tải lại để dùng bản mới?', html: `<p class="muted">Bạn đang làm bài dở. ${A.esc(msg)}</p>`, ok: 'Tải lại', cancel: 'Làm xong đã', cls: 'dlg-sm' })
        .then((ok) => { if (ok) location.reload(); });
    };
    document.body.appendChild(el);
  }
  async function check() {
    if (shown || Date.now() - last < 60000) return; last = Date.now();
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const j = await r.json();
      if (j && j.v && String(j.v) !== RUN) bar();
    } catch (e) { /* mất mạng hoặc không có file: bỏ qua */ }
  }
  A.checkUpdate = (force) => { if (force) last = 0; return check(); };
  setTimeout(check, 20000);
  setInterval(check, 5 * 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
})(window.App);
