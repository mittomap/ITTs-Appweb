/* Quyền admin ngay trên app học viên (bản demo: bật bằng nút trên thanh trên cùng; khi có đăng nhập thì chỉ tài khoản quản trị thấy nút này).
   Bật lên: mọi trang có nút nổi "Chọn chỗ để sửa" (bấm vào bất kỳ chữ, ảnh nào: liveedit.js); trang có mục soạn riêng có thêm "Sửa trang này".
   Bấm nút mở ngăn bên phải chứa trình soạn của trang quản trị, trỏ đúng mục đang xem. Sửa đến đâu, trang học viên cập nhật đến đó
   (lưu vào bản nháp trên máy này, chưa tới học viên khác cho đến khi xuất bản). */
(function (A) {
  if (window.ITTS_ADMIN || window.ITTS_PV) return;
  const K = 'itts-admin-mode';
  const ADMIN_PAGE = window.ITTS_ADMIN_PAGE || 'admin.html';
  A.adminMode = () => !!A.SHOW_ADMIN_LINK && localStorage.getItem(K) === '1';
  const PEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>';
  const AIM = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M9 9h6M12 9v7"/></svg>';
  const PIN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l7 17 2.5-7.5L21 11z"/></svg>';
  const SHIELD = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';
  /* Bánh răng Quản trị trên thanh trên cùng: bấm mở menu 2 lựa chọn, Vào trang quản trị hoặc công tắc Sửa trực tiếp tại giao diện
     (16/12/2026 gộp công tắc riêng vào đây cho gọn). Đang bật Sửa trực tiếp thì bánh răng có chấm đỏ. */
  A.adminToggle = () => (A.SHOW_ADMIN_LINK ? `<details class="adm-menu relative flex-none [&_summary]:[list-style:none] [&_summary]:cursor-pointer [&_summary]:relative [&[open]_summary]:bg-[color:var(--soft,#f2f4f7)]" data-tour-at="admin"${A.adminMode() ? ' data-on' : ''}><summary class="chip-stat chip-adm" aria-label="Quản trị" title="Quản trị">${A.icon.gear(18)}<span class="max-1180:hidden">Quản trị</span></summary><div class="absolute right-0 top-[calc(100%_+_8px)] z-90 [width:max-content] min-w-65 max-w-[calc(100vw_-_24px)] p-1.5 flex flex-col gap-0.5 [box-shadow:0_12px_32px_rgba(0,0,0,.16)] max-700:fixed max-700:left-3 max-700:right-3 max-700:top-16.5 max-700:w-auto max-700:min-w-0 max-700:max-w-none card" role="menu"><a class="adm-mi" role="menuitem" href="admin.html">${A.icon.gear(18)}<span>Vào trang quản trị</span></a><button type="button" class="adm-mi" data-admtog role="menuitemcheckbox" aria-checked="${A.adminMode()}" title="Bật để sửa nội dung ngay trên trang học viên">${PEN}<span>Sửa trực tiếp tại giao diện</span><i aria-hidden="true"></i></button></div></details>` : '');
  document.addEventListener('click', (e) => { document.querySelectorAll('.adm-menu[open]').forEach((d) => { if (!d.contains(e.target) || e.target.closest('.adm-mi')) d.open = false; }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.adm-menu[open]').forEach((d) => { d.open = false; d.querySelector('summary').focus(); }); });
  /* Dải "Đang xem bản nháp" (23/12/2026): máy của người soạn đang xem app bằng bản nháp, học viên thấy bản khác; không dính, bấm là về bản học viên đang thấy */
  function draftBar() {
    if (!A.draftShown || A.adminMode() || window.top !== window || document.getElementById('adm-draft')) return;
    const b = document.createElement('aside'); /* không dùng div: chen vào đầu trang, bản Next nhận nhầm là phần của nó */ b.id = 'adm-draft'; b.setAttribute('role', 'status');
    b.innerHTML = '<span><b>Đang xem bản nháp.</b> Học viên chưa thấy các chỗ bạn vừa sửa.</span><button type="button" data-draftoff>Xem bản học viên đang thấy</button>';
    document.body.prepend(b);
    b.querySelector('[data-draftoff]').addEventListener('click', () => { localStorage.setItem('itts-admin-preview', '0'); location.reload(); });
  }
  if (document.body) draftBar(); else document.addEventListener('DOMContentLoaded', draftBar);
  const target = () => { const v = A.curView && A.curView(); try { return v && v.edit ? v.edit() : null; } catch (e) { return null; } };
  let open = null, LK = null;
  /* Liên kết hai chiều trang ↔ ngăn soạn (pv.js: ITTS_LINK): bấm chữ trên trang thì ngăn mở đúng ô, focus ô trong ngăn thì trang tô sáng chỗ đó */
  const link = () => { if (!LK && window.ITTS_LINK) LK = window.ITTS_LINK((m) => { const f = open && open.querySelector('iframe'); if (f && f.contentWindow) try { f.contentWindow.postMessage(m, location.origin); } catch (e) { /* bỏ qua */ } }); if (LK) { LK.on = !!open; LK.reset(); } };
  function paint() {
    let fab = document.getElementById('adm-fab');
    /* Trang có tour riêng (tour.js) thì thêm nút "Thêm bước tour": chỉ vào chỗ trên trang để thêm bước */
    const tp = A.tourPageNow && A.tourPageNow(), ed = target();
    const show = A.adminMode(); /* mọi trang đều có "Chọn chỗ để sửa" (liveedit.js) */
    if (!show) { if (fab) fab.remove(); return; }
    if (!fab) {
      fab = document.createElement('div'); fab.id = 'adm-fab';
      fab.innerHTML = `<button type="button" class="inline-flex items-center gap-2 h-11 pr-1.5 pl-4 py-0 font-bold text-14 max-560:px-3 max-560:py-0 max-560:[&_span]:hidden" data-admedit aria-label="Sửa trang này">${PEN}<span>Sửa trang này</span></button><button type="button" class="inline-flex items-center gap-2 h-11 pr-1.5 pl-4 py-0 font-bold text-14 max-560:px-3 max-560:py-0 max-560:[&_span]:hidden [border-left:1px_solid_rgba(255,255,255,.18)]! pl-3.5!" data-lepick aria-label="Chọn chỗ để sửa" title="Bấm vào bất kỳ chữ hay ảnh nào trên trang để sửa">${AIM}<span>Chọn chỗ để sửa</span></button><button type="button" class="inline-flex items-center gap-2 h-11 pr-1.5 pl-4 py-0 font-bold text-14 max-560:px-3 max-560:py-0 max-560:[&_span]:hidden [border-left:1px_solid_rgba(255,255,255,.18)]! pl-3.5!" data-tourpick aria-label="Thêm bước tour" title="Chỉ vào một chỗ trên trang để thêm bước vào tour hướng dẫn">${PIN}<span>Thêm bước tour</span></button><button type="button" class="w-9 h-11 text-20 opacity-70 hover:opacity-100" data-admoff aria-label="Tắt sửa trực tiếp" title="Tắt sửa trực tiếp">×</button>`;
      document.body.appendChild(fab);
    }
    fab.querySelector('[data-admedit]').hidden = !ed; fab.querySelector('[data-tourpick]').hidden = !tp;
    fab.classList.toggle('adm-fab-1', !ed);
  }
  function drawer(hash, focus) {
    close();
    const d = document.createElement('aside'); d.id = 'adm-drawer'; d.setAttribute('aria-label', 'Sửa nội dung');
    d.innerHTML = `<header><b>${PEN} Sửa nội dung</b><span>Lưu vào bản nháp trên máy này. Học viên khác chỉ thấy sau khi xuất bản.</span><a href="${ADMIN_PAGE}${hash}" target="_blank" rel="noopener">Mở trình soạn đầy đủ ↗</a><button type="button" data-admclose aria-label="Đóng">×</button></header>
      <iframe title="Trình soạn nội dung" src="${ADMIN_PAGE}?embed=1${hash}"></iframe>`;
    /* Mở từ "Chọn chỗ để sửa": ngăn tải xong thì tới đúng ô chứa chữ vừa chọn */
    if (focus) d.querySelector('iframe').addEventListener('load', (e) => { const w = e.target.contentWindow, send = () => { try { w.postMessage(Object.assign({ type: 'itts-adm-focus' }, focus), location.origin); if (focus.text) w.postMessage({ type: 'itts-pv-click', texts: [focus.text] }, location.origin); } catch (er) { /* bỏ qua */ } }; setTimeout(send, 250); setTimeout(send, 900); }, { once: true });
    document.body.appendChild(d); document.body.classList.add('adm-drawer-on'); open = d; link();
  }
  function close() { if (open) { open.remove(); open = null; document.body.classList.remove('adm-drawer-on'); } if (LK) { LK.on = false; LK.text = ''; LK.hl(false); } }
  A.onRendered = paint;
  /* Mở ngăn soạn tại một mục cụ thể (vd. lời nhắc trong hộp thoại, không thuộc trang đang xem) */
  A.adminEdit = (hash, focus) => { if (A.adminMode()) drawer(hash, focus); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-admtog],[data-admedit],[data-admoff],[data-admclose],[data-admat]'); if (!b) return;
    if (b.dataset.admtog != null || b.dataset.admoff != null) {
      const on = b.dataset.admoff != null ? false : !A.adminMode();
      localStorage.setItem(K, on ? '1' : '0'); close();
      document.querySelectorAll('[data-admtog]').forEach((x) => x.setAttribute('aria-checked', on));
      document.querySelectorAll('.adm-menu').forEach((x) => x.toggleAttribute('data-on', on));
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
