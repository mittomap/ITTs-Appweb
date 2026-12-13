/* Quyền admin ngay trên app học viên (bản demo: bật bằng nút trên thanh trên cùng; khi có đăng nhập thì chỉ tài khoản quản trị thấy nút này).
   Bật lên: mỗi trang có nội dung soạn được (buổi học, đề luyện, đề thi thử, khóa học) hiện nút "Sửa trang này".
   Bấm nút mở ngăn bên phải chứa trình soạn của trang quản trị, trỏ đúng mục đang xem. Sửa đến đâu, trang học viên cập nhật đến đó
   (lưu vào bản nháp trên máy này, chưa tới học viên khác cho đến khi xuất bản). */
(function (A) {
  if (window.ITTS_ADMIN || window.ITTS_PV) return;
  const K = 'itts-admin-mode';
  const ADMIN_PAGE = window.ITTS_ADMIN_PAGE || 'admin.html';
  A.adminMode = () => !!A.SHOW_ADMIN_LINK && localStorage.getItem(K) === '1';
  const PEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>';
  const PIN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l7 17 2.5-7.5L21 11z"/></svg>';
  const SHIELD = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  A.adminToggle = () => (A.SHOW_ADMIN_LINK ? `<button type="button" class="adm-tog" data-admtog role="switch" aria-checked="${A.adminMode()}" aria-label="Sửa trực tiếp tại giao diện" title="Sửa trực tiếp tại giao diện: bật để sửa nội dung ngay trên trang học viên">${SHIELD}<span class="adm-tog-l">Sửa trực tiếp tại giao diện</span><span class="adm-tog-s" aria-hidden="true">Sửa trực tiếp</span><i aria-hidden="true"></i></button>` : '');
  const target = () => { const v = A.curView && A.curView(); try { return v && v.edit ? v.edit() : null; } catch (e) { return null; } };
  let open = null, LK = null;
  /* Liên kết hai chiều trang ↔ ngăn soạn (pv.js: ITTS_LINK): bấm chữ trên trang thì ngăn mở đúng ô, focus ô trong ngăn thì trang tô sáng chỗ đó */
  const link = () => { if (!LK && window.ITTS_LINK) LK = window.ITTS_LINK((m) => { const f = open && open.querySelector('iframe'); if (f && f.contentWindow) try { f.contentWindow.postMessage(m, location.origin); } catch (e) { /* bỏ qua */ } }); if (LK) { LK.on = !!open; LK.reset(); } };
  function paint() {
    let fab = document.getElementById('adm-fab');
    /* Trang có tour riêng (tour.js) thì thêm nút "Thêm bước tour": chỉ vào chỗ trên trang để thêm bước */
    const tp = A.tourPageNow && A.tourPageNow(), ed = target();
    const show = A.adminMode() && (ed || tp);
    if (!show) { if (fab) fab.remove(); return; }
    if (!fab) {
      fab = document.createElement('div'); fab.id = 'adm-fab';
      fab.innerHTML = `<button type="button" class="adm-fab-b" data-admedit aria-label="Sửa trang này">${PEN}<span>Sửa trang này</span></button><button type="button" class="adm-fab-b adm-fab-t" data-tourpick aria-label="Thêm bước tour" title="Chỉ vào một chỗ trên trang để thêm bước vào tour hướng dẫn">${PIN}<span>Thêm bước tour</span></button><button type="button" class="adm-fab-x" data-admoff aria-label="Tắt sửa trực tiếp" title="Tắt sửa trực tiếp">×</button>`;
      document.body.appendChild(fab);
    }
    fab.querySelector('[data-admedit]').hidden = !ed; fab.querySelector('[data-tourpick]').hidden = !tp;
  }
  function drawer(hash) {
    close();
    const d = document.createElement('aside'); d.id = 'adm-drawer'; d.setAttribute('aria-label', 'Sửa nội dung');
    d.innerHTML = `<header><b>${PEN} Sửa nội dung</b><span>Lưu vào bản nháp trên máy này. Học viên khác chỉ thấy sau khi xuất bản.</span><a href="${ADMIN_PAGE}${hash}" target="_blank" rel="noopener">Mở trình soạn đầy đủ ↗</a><button type="button" data-admclose aria-label="Đóng">×</button></header>
      <iframe title="Trình soạn nội dung" src="${ADMIN_PAGE}?embed=1${hash}"></iframe>`;
    document.body.appendChild(d); document.body.classList.add('adm-drawer-on'); open = d; link();
  }
  function close() { if (open) { open.remove(); open = null; document.body.classList.remove('adm-drawer-on'); } if (LK) { LK.on = false; LK.text = ''; LK.hl(false); } }
  A.onRendered = paint;
  /* Mở ngăn soạn tại một mục cụ thể (vd. lời nhắc trong hộp thoại, không thuộc trang đang xem) */
  A.adminEdit = (hash) => { if (A.adminMode()) drawer(hash); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-admtog],[data-admedit],[data-admoff],[data-admclose],[data-admat]'); if (!b) return;
    if (b.dataset.admtog != null || b.dataset.admoff != null) {
      const on = b.dataset.admoff != null ? false : !A.adminMode();
      localStorage.setItem(K, on ? '1' : '0'); close();
      document.querySelectorAll('[data-admtog]').forEach((x) => x.setAttribute('aria-checked', on));
      A.toast(on ? 'Đã bật Sửa trực tiếp tại giao diện: bấm “Sửa trang này” để sửa ngay trên trang' : 'Đã tắt Sửa trực tiếp tại giao diện');
      if (on) { try { A.applyContent(JSON.parse(localStorage.getItem('itts-admin-draft') || '{}')); } catch (err) { /* bỏ qua */ } A.reroute(); }
      paint(); return;
    }
    if (b.dataset.admclose != null) return close();
    if (b.dataset.admat != null) { e.preventDefault(); e.stopPropagation(); return drawer(b.dataset.admat); }
    if (b.dataset.admedit != null) { const t = target(); if (t) drawer(t); }
  });
  /* Trình soạn trong ngăn báo đã sửa: áp nội dung mới và vẽ lại trang đang xem */
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin) return;
    const m = e.data; if (!m || !A.adminMode()) return;
    if (m.type === 'itts-pv-hl' && LK) { LK.text = m.text || ''; LK.hl(true); return; }
    if (m.type !== 'itts-draft') return;
    A.applyContent(m.keys || {}); A.reroute(); if (LK) setTimeout(() => LK.hl(false), 30);
  });
  /* Đổi trang khi ngăn đang mở: trang mới soạn được thì ngăn đi theo (qua itts-pv-at), không thì đóng ngăn */
  window.addEventListener('hashchange', () => { if (open) setTimeout(() => { if (!target()) close(); }, 50); });
})(window.App);
