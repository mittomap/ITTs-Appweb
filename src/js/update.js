/* Nhắc tải lại khi đã có bản mới: so số phiên bản đang chạy với version.json trên máy chủ.
   Kiểm tra mỗi 5 phút và khi quay lại tab. Không tự tải lại, đang làm bài dở thì hỏi trước. */
(function (A) {
  /* Trang quản trị, Cổng Mentor (17/12/2026): cũng kiểm bản mới (anh thử Cổng Mentor mà trình duyệt còn giữ trang cũ 10 phút của GitHub Pages).
     Mở trang: tự tải lại một lần bằng địa chỉ có số phiên bản; đang mở: chỉ hiện dải Đã có bản mới, không tự tải lại (đang trực, đang gõ) */
  const meta = document.querySelector('meta[name="app-version"]');
  const RUN = meta ? meta.content.replace(/^\?v=/, '') : '';
  if (!RUN || !window.fetch) return;
  let shown = false, last = 0;
  function bar() {
    if (shown) return; shown = true;
    const el = document.createElement('div');
    el.className = 'upd-bar'; el.setAttribute('role', 'status');
    el.innerHTML = '<span class="upd-t">' + A.icon.sparkle(16) + ' Đã có bản mới</span><button class="upd-go" type="button">Tải lại</button><button class="upd-x" type="button" aria-label="Để sau">×</button>';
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
  /* Ngay lúc mở app: nếu máy còn giữ trang cũ trong bộ nhớ đệm mà trên máy chủ đã có bản mới, tự tải lại một lần
     bằng địa chỉ có số phiên bản mới (trình duyệt buộc phải lấy trang mới). Chưa làm gì nên tải lại không mất bài.
     Ghi nhớ trong phiên để không tải lại vòng lặp nếu máy chủ vẫn trả bản cũ; khi đó vẫn còn dải "Đã có bản mới". */
  (async () => {
    try {
      const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return;
      const v = String((await r.json()).v || '');
      if (!v || v === RUN) return;
      const k = 'itts-reload-' + v;
      if (sessionStorage.getItem(k)) { last = Date.now(); bar(); return; }
      sessionStorage.setItem(k, '1');
      const q = new URLSearchParams(location.search); q.set('v', v);
      location.replace(location.pathname + '?' + q.toString() + location.hash);
    } catch (e) { /* bỏ qua */ }
  })();
  setTimeout(check, 20000);
  setInterval(check, 5 * 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
})(window.App);
