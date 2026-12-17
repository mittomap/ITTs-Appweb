/* Hộp thoại nhẹ dùng chung: xác nhận thoát bài, poster combo chấm bài */
(function (A) {
  let last = null, kb = false;
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') kb = true; }, true);
  document.addEventListener('pointerdown', () => { kb = false; }, true);
  A.dialog = (o) => new Promise((done) => {
    const prev = document.activeElement;
    const el = document.createElement('div');
    el.className = 'dlg-back';
    el.innerHTML = `<section class="dlg ${o.cls || ''}" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
      ${o.close !== false ? `<button class="dlg-x" data-dlg="0" aria-label="Đóng">×</button>` : ''}
      ${o.art || ''}<h2 id="dlg-t">${o.title}</h2>${o.html || ''}
      <div class="dlg-acts">${o.cancel ? `<button class="btn b-o" data-dlg="0">${o.cancel}</button>` : ''}${o.ok ? `<button class="btn b-r" data-dlg="1">${o.ok}</button>` : ''}</div></section>`;
    const end = (v) => { if (!el.isConnected) return; el.remove(); window.removeEventListener('hashchange', hc); document.removeEventListener('keydown', key, true); last = null; if (prev && prev.focus) { try { prev.focus({ preventScroll: true, focusVisible: kb }); } catch (e) { prev.focus(); } if (!kb && prev.blur) prev.blur(); } done(v); };
    const hc = () => end(false);
    const key = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); end(false); }
      if (e.key === 'Tab') { const f = el.querySelectorAll('button,a[href],input,select'); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    };
    el.addEventListener('click', (e) => { if (e.target === el) return end(false); const b = e.target.closest('[data-dlg]'); if (b) { e.stopPropagation(); const v = b.dataset.dlg; end(v === '1' ? true : v === '0' ? false : v); } });
    document.addEventListener('keydown', key, true);
    setTimeout(() => window.addEventListener('hashchange', hc), 0);
    if (last) last.remove();
    last = el; document.body.appendChild(el);
    const f = el.querySelector('[data-dlg="1"]') || el.querySelector('button'); if (f) f.focus({ preventScroll: true }); /* không cuộn popup dài xuống nút cuối: học viên phải thấy tiêu đề, nút đóng trước */
  });

  /* Link thoát có data-guard: hỏi trước khi rời bài đang làm */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-guard]');
    if (!a || !a.dataset.guard) return;
    e.preventDefault(); e.stopPropagation();
    A.dialog({ title: a.dataset.guardTitle || 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(a.dataset.guard)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
      .then((ok) => { if (ok) { A._skipGuard = true; location.hash = a.getAttribute('href'); } });
  }, true);

  /* Nút mua gói chấm bài: mở cửa hàng, tab Mentor, chọn sẵn gói Chấm 10 bài 1-1 / Mock test */
  A.comboBtn = () => `<button class="btn btn-sm b-o combo-btn" data-combo>${A.icon.cart(18)} Mua gói chấm bài</button>`;
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-combo]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showCombo(); } }, true);
})(window.App);
