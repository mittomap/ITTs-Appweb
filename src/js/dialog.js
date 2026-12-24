/* Hộp thoại nhẹ dùng chung: xác nhận thoát bài, poster combo chấm bài */
(function (A) {
  let last = null, kb = false;
  /* Nút Quay lại của trình duyệt chỉ đóng lớp đang mở (hộp thoại, tour, ngăn sổ tay), không rời trang.
     nha = A.backLayer(dong): gọi khi mở lớp; nha() khi lớp đóng bằng cách khác. Đang có lớp thì trên cùng lịch sử là một mục đệm cùng địa chỉ (history.state.ov);
     lớp đóng thì gỡ mục đệm, chuyển trang khi lớp còn mở thì A.loc.hash thay luôn mục đệm (duong-dan.js). */
  const LOP = []; let own = false, tren = false, at = '';
  const dem = () => { try { return !!(history.state && history.state.ov); } catch (e) { return false; } };
  const day = () => { at = A.loc.hash; if (dem()) { tren = true; return; } try { history.scrollRestoration = 'manual'; history.pushState(Object.assign({}, history.state, { ov: 1 }), ''); tren = true; } catch (e) { /* khung nhúng không cho: thôi */ } };
  const lui = () => { own = true; history.back(); };
  A.backLayer = (dong) => {
    const L = { dong }; LOP.push(L); day();
    return () => { const i = LOP.indexOf(L); if (i >= 0) LOP.splice(i, 1); setTimeout(() => { if (!LOP.length && !own && dem()) lui(); }, 0); };
  };
  window.addEventListener('popstate', (e) => {
    if (last && last._must && last.isConnected) { if (!own && A.loc.hash === at) { e.stopImmediatePropagation(); if (!dem()) day(); } return; } /* hộp bắt buộc trả lời: Quay lại không đóng */
    if (dem()) { if (!LOP.length) { e.stopImmediatePropagation(); lui(); } return; } /* mục đệm còn sót giữa đường: bước qua */
    if (own) { own = false; e.stopImmediatePropagation(); if (LOP.length) day(); else try { history.scrollRestoration = 'auto'; } catch (x) { /* bỏ qua */ } return; }
    if (!LOP.length || !tren || A.loc.hash !== at) return; /* đang chuyển trang: lớp tự đóng theo hashchange */
    e.stopImmediatePropagation(); tren = false; LOP.pop().dong(); if (LOP.length) day();
  });
  window.addEventListener('hashchange', () => { tren = dem(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') kb = true; }, true);
  document.addEventListener('pointerdown', () => { kb = false; }, true);
  /* must: hộp bắt buộc trả lời, chỉ đóng bằng nút trong hộp (Esc, bấm ra ngoài, Quay lại, đổi trang đều không đóng; hộp khác không chen vào được) */
  A.dialog = (o) => new Promise((done) => {
    if (last && last._must && last.isConnected) return done(false);
    const prev = document.activeElement, under = o.stack ? last : null; /* stack: mở chồng lên hộp đang mở (vd nút chữ i trong Mua thêm), đóng thì hộp dưới còn nguyên */
    const el = document.createElement('div');
    el.className = 'dlg-back';
    el.innerHTML = `<section class="dlg ${o.cls || ''}" role="dialog" aria-modal="true" aria-labelledby="dlg-t">
      ${o.close !== false && !o.must ? `<button class="dlg-x" data-dlg="0" aria-label="Đóng">×</button>` : ''}
      ${o.art || ''}<h2 id="dlg-t">${o.title}</h2>${o.html || ''}
      <div class="dlg-acts">${o.cancel ? `<button class="btn b-o" data-dlg="${o.cancelV || 0}">${o.cancel}</button>` : ''}${o.ok ? `<button class="btn b-r" data-dlg="1">${o.ok}</button>` : ''}</div></section>`;
    const end = (v) => { nha(); if (!el.isConnected) return; el.remove(); window.removeEventListener('hashchange', hc); document.removeEventListener('keydown', key, true); if (last === el) last = under && under.isConnected ? under : null; if (prev && prev.focus) { try { prev.focus({ preventScroll: true, focusVisible: kb }); } catch (e) { prev.focus(); } if (!kb && prev.blur) prev.blur(); } done(v); };
    const hc = () => { if (!o.must) end(false); }, nha = A.backLayer ? A.backLayer(() => end(false)) : () => {};
    const key = (e) => {
      if (last !== el) return; /* đang có hộp khác chồng lên */
      if (e.key === 'Escape') { e.stopPropagation(); if (!o.must) end(false); }
      if (e.key === 'Tab') { const f = el.querySelectorAll('button:not(:disabled),a[href],input,select'); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    };
    el.addEventListener('click', (e) => { if (e.target === el) return o.must ? undefined : end(false); const b = e.target.closest('[data-dlg]'); if (b) { if (!b.matches('a[href]')) e.stopPropagation(); /* mục là link: để bộ điều hướng ở duong-dan.js nhận cú bấm; chặn ở đây thì trình duyệt tự mở <gốc>#/... và lùi lịch sử hủy mất (menu Thêm bấm mà không đi, vòng chấm 2) */ const v = b.dataset.dlg; end(v === '1' ? true : v === '0' ? false : v); } });
    document.addEventListener('keydown', key, true);
    setTimeout(() => window.addEventListener('hashchange', hc), 0);
    if (last && !under) { last.remove(); if (last._nha) last._nha(); }
    last = el; el._nha = nha; el._must = !!o.must; document.body.appendChild(el);
    const f = el.querySelector('[data-dlg="1"]:not(:disabled)') || el.querySelector('button:not(:disabled)'); if (f) f.focus({ preventScroll: true }); /* không cuộn popup dài xuống nút cuối: học viên phải thấy tiêu đề, nút đóng trước */
  });

  /* Link thoát có data-guard: hỏi trước khi rời bài đang làm */
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[data-guard]');
    if (!a || !a.dataset.guard) return;
    e.preventDefault(); e.stopPropagation();
    A.dialog({ title: a.dataset.guardTitle || 'Thoát khỏi bài đang làm?', html: `<p class="muted">${A.esc(a.dataset.guard)}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: 'Thoát', cancel: 'Ở lại làm tiếp', cls: 'dlg-sm' })
      .then((ok) => { if (ok) { A._skipGuard = true; A.loc.hash = a.getAttribute('href'); } });
  }, true);

  /* Nút chữ i cạnh các gói mua thêm: popup nói mỗi gói làm được gì. Chữ ở A.GOAL.addons[].tips và A.GOAL.text.tip* (admin › Trang chọn lộ trình), web lấy cùng nguồn (sync-from-app.js).
     exam: bỏ gói không áp dụng cho kỳ thi đó; trống (Mua thêm, Thanh toán) = mọi gói, tên chung tipT */
  A.addonTips = (exam) => { const G = A.GOAL || {}, X = G.text || {}, R = A.MENTOR_ROOM || {}, gio = A.mentorHours ? A.mentorHours() : '', V = { phut: +R.turnMins || 5, han: A.MENTOR_VALID, gio }, fill = (t) => String(t || '').replace(/\{(\w+)\}/g, (m, k) => (k in V ? V[k] : m));
    return { btn: X.tipBtn || 'Xem mỗi gói làm được gì', title: X.tipTitle || 'Mentor giúp bạn được gì?', note: gio || !/\{gio\}/.test(X.tipNote || '') ? fill(X.tipNote) : '', ok: X.tipOk || 'Đã hiểu',
      list: (G.addons || []).filter((a) => a && a.on !== false && !a.soon && (a.tips || []).length && !(exam && (a.notFor || []).includes(exam))).map((a) => ({ id: a.id, name: a.tipT || a.name, tips: a.tips.filter(Boolean).map(fill) })) }; };
  A.addonTipBtn = (exam) => { const T = A.addonTips(exam); return T.list.length ? `<button type="button" class="tip-i" data-adtip="${A.esc(exam || '')}" aria-haspopup="dialog" aria-label="${A.esc(T.btn)}" title="${A.esc(T.btn)}">${A.icon.info(20)}</button>` : ''; };
  A.showAddonTips = (exam) => { const T = A.addonTips(exam), e = A.esc;
    return A.dialog({ stack: true, cls: 'dlg-tip', title: e(T.title), html: `<div class="tip-l">${T.list.map((x) => `<section><h3>${e(x.name)}</h3><ul>${x.tips.map((t) => `<li>${e(t)}</li>`).join('')}</ul></section>`).join('')}</div>${T.note ? `<p class="muted">${e(T.note)}</p>` : ''}`, ok: e(T.ok) }); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-adtip]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showAddonTips(b.dataset.adtip); } }, true);

  /* Nút chữ i cuối mỗi dòng module ở chỗ mua (Mua thêm, Thanh toán; anh 24/12/2026): popup nói module đó làm gì. Chữ ở A.MODULES[].desc, tips (admin › Module › Thông tin & giá), {n} = tổng số bài.
     id '__all' = cả bộ: mỗi module một dòng mô tả. Nút nằm ngoài <label> để bấm vào không tích chọn. */
  A.modTipRow = (id, row) => { const M = (A.MODULES || {})[id]; if (id !== '__all' && !M) return row; const t = M ? A.uiTx('modTipBtn', { ten: M.name }) : A.uiTx('modTipBtnAll');
    return `<div class="sh-optw">${row}<button type="button" class="tip-i" data-modtip="${A.esc(id)}" aria-haspopup="dialog" aria-label="${A.esc(t)}" title="${A.esc(t)}">${A.icon.info(20)}</button></div>`; };
  A.modSub = (M) => A.esc(String(M.desc || '').replace(/\.$/, ''));
  A.showModTip = (id) => { const e = A.esc, ML = Object.values(A.MODULES || {}), M = (A.MODULES || {})[id]; if (id !== '__all' && !M) return;
    const n = M && A.modTotal(id), tips = M ? (M.tips || []).filter((t) => t && (n || !/\{n\}/.test(t))).map((t) => String(t).replace(/\{n\}/g, n)) : [];
    const html = M ? `<p>${e(M.desc || '')}</p>${tips.length ? `<ul>${tips.map((t) => `<li>${e(t)}</li>`).join('')}</ul>` : ''}` : ML.map((m) => `<section><h3>${e(m.name)}${A.modTotal(m.id) ? ` <small class="muted">${e(A.uiTx('modTipN', { n: A.modTotal(m.id), dv: m.unit || 'bài' }))}</small>` : ''}</h3><p>${A.modSub(m)}</p></section>`).join('');
    /* Link học thử: đổi trang thì mọi hộp đang mở tự đóng (hashchange) */
    const thu = M && !A.modOwned(id) && M.trial > 0 ? [M.href, A.uiTx('modTipTry', { n: A.modTryN(M), dv: M.unit || 'bài' })] : M ? null : ['#/module', A.uiTx('modTipTryAll')];
    return A.dialog({ stack: true, cls: 'dlg-tip', title: e(M ? M.name : A.uiTx('modTipAll', { n: ML.length })), html: `<div class="tip-l">${html}</div>${thu ? `<p><a href="${e(thu[0])}">${e(thu[1])}</a></p>` : ''}`, ok: e(A.uiTx('modTipOk')) }); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-modtip]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showModTip(b.dataset.modtip); } }, true);

  /* Nút mua gói chấm bài: mở cửa hàng, tab Mentor, chọn sẵn gói Chấm 10 bài 1-1 / Mock test */
  A.comboBtn = () => `<button class="btn btn-sm b-o combo-btn" data-combo>${A.icon.cart(18)} Mua gói chấm bài</button>`;
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-combo]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showCombo(); } }, true);
})(window.App);
