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
    el.addEventListener('click', (e) => { if (e.target === el) return end(false); const b = e.target.closest('[data-dlg]'); if (b) { e.stopPropagation(); end(b.dataset.dlg === '1'); } });
    document.addEventListener('keydown', key, true);
    setTimeout(() => window.addEventListener('hashchange', hc), 0);
    if (last) last.remove();
    last = el; document.body.appendChild(el);
    const f = el.querySelector('[data-dlg="1"]') || el.querySelector('button'); if (f) f.focus();
  });

  /* Link thoát có data-guard: hỏi trước khi rời bài đang làm */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-guard]');
    if (!a || !a.dataset.guard) return;
    e.preventDefault(); e.stopPropagation();
    A.dialog({ title: a.dataset.guardTitle || 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(a.dataset.guard)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
      .then((ok) => { if (ok) { A._skipGuard = true; location.hash = a.getAttribute('href'); } });
  }, true);

  /* Poster combo chấm Viết + Nói (nội dung chi tiết sẽ cập nhật) */
  A.COMBO = { name: 'Chấm 10 bài 1-1 / Mock test', price: 2000000 };
  A.comboBtn = () => `<button class="btn btn-sm b-o combo-btn" data-combo>${A.icon.cart(18)} Mua gói chấm bài</button>`;
  A.showComboPoster = () => A.dialog({
    cls: 'dlg-combo', title: A.COMBO.name,
    art: `<div class="cb-badge">${A.icon.cart(16)} Gói Tutor chấm bài</div>`,
    html: `<p class="cb-sub">Tutor chấm và chữa chi tiết bài Viết và bài Nói của bạn theo tiêu chí VSTEP.</p>
      <div class="cb-price"><b>${A.money(A.COMBO.price)}</b><span>/ combo</span></div><p class="acc-bonus">＋ Cộng thêm ${A.EXTRA_MONTHS ? A.EXTRA_MONTHS.combo : 3} tháng vào hạn tài khoản</p>
      <ul class="cb-list">
        <li>Chấm bài Viết Task 1 + Task 2, chữa lỗi từng câu <em>(số bài: đang cập nhật)</em></li>
        <li>Chấm bài Nói Part 1–3 qua ghi âm, nhận xét phát âm và độ trôi chảy</li>
        <li>Điểm theo 4 tiêu chí và trình độ ước tính</li>
        <li>Gợi ý cải thiện riêng cho bạn <em>(chi tiết gói sẽ cập nhật)</em></li>
      </ul>
      <p class="cb-note">Thông tin gói đang được hoàn thiện. Bấm bên dưới để nhắn Tutor đăng ký hoặc hỏi thêm.</p>`,
    ok: 'Nhắn Tutor đăng ký', cancel: 'Để sau'
  }).then((ok) => { if (ok) window.dispatchEvent(new CustomEvent('tutor:open', { detail: 'Em muốn đăng ký ' + A.COMBO.name + ' (' + A.money(A.COMBO.price) + ').' })); });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-combo]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showCombo(); } }, true);
})(window.App);
