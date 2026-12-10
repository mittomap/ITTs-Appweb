/* Thời hạn tài khoản (6 hoặc 12 tháng) và danh sách khóa/gói đã mua. Dữ liệu mẫu cho bản demo.
   Quy tắc: mỗi gói, khóa, module, combo mua thêm cộng đúng số tháng ghi trong gói vào hạn dùng. */
(function (A) {
  const { esc, icon, store } = A;
  const DAY = 864e5;
  const d0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const addM = (d, m) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + m); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };
  A.fmtDate = (d) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

  /* Số tháng cộng thêm cho từng loại sản phẩm (số tạm, team chỉnh tại đây) */
  A.PLANS = [
    { id: 'm6', name: 'Gia hạn 6 tháng', kind: 'Gói tài khoản', months: 6, price: null },
    { id: 'm12', name: 'Gia hạn 12 tháng', kind: 'Gói tài khoản', months: 12, price: null }
  ];
  A.EXTRA_MONTHS = { module: 3, combo: 3, course: 6 };

  /* Dữ liệu mẫu: mua khóa B1 kèm gói 6 tháng, sau đó mua thêm khóa B2 (+6 tháng) */
  A.account = () => {
    const st = store.get();
    if (!st.account) {
      const start = d0(Date.now() - 193 * DAY);
      st.account = { items: [
        { name: 'Khóa VSTEP B1', kind: 'Khóa học', at: +start, months: 6 },
        { name: 'Khóa VSTEP B2', kind: 'Khóa học', at: +start + 76 * DAY, months: 6 }
      ] };
      store.save();
    }
    const items = st.account.items.slice().sort((a, b) => a.at - b.at);
    const start = items[0].at, months = items.reduce((s, x) => s + x.months, 0);
    const end = addM(start, months), now = d0(Date.now());
    const left = Math.max(0, Math.round((end - now) / DAY)), total = Math.round((end - start) / DAY);
    return { items, start, end, months, left, total, pct: Math.round(left / Math.max(total, 1) * 100) };
  };

  const plusSvg = (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const state = (left) => left <= 0 ? ['t-red', 'Đã hết hạn'] : left <= 30 ? ['t-amb', 'Sắp hết hạn'] : ['t-grn', 'Đang hoạt động'];

  /* Thẻ trên Trang chủ */
  A.accountCard = () => {
    const a = A.account(), s = state(a.left);
    return `<section class="card pad acc-card"><div class="acc-main"><div class="eyebrow">Thời hạn tài khoản</div>
      <div class="acc-days"><b>Còn ${a.left} ngày</b><span class="tag ${s[0]}">${s[1]}</span></div>
      <p class="muted">Hết hạn ${A.fmtDate(a.end)} · tổng ${a.months} tháng</p>
      <div class="acc-bar" role="progressbar" aria-label="Thời hạn còn lại" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${a.pct}"><i style="width:${a.pct}%"></i></div></div>
      <button class="acc-plus" data-renew aria-label="Gia hạn hoặc mua thêm" title="Gia hạn / mua thêm">${plusSvg()}</button></section>`;
  };

  /* Danh sách trong Hồ sơ */
  A.accountTable = () => {
    const a = A.account(), s = state(a.left), own = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k]);
    const rows = a.items.concat(own.map((k) => ({ name: 'Module ' + A.MODULES[k].name, kind: 'Module', at: store.get().modules[k], months: A.EXTRA_MONTHS.module })));
    return `<section class="card pad stack" id="account"><div class="row"><div><h2 style="font-size:18px">Khóa học & gói đã mua</h2><p class="muted" style="font-size:14px">Mọi khóa, module và gói dùng chung một hạn tài khoản. Mua thêm được cộng đúng số tháng của gói.</p></div><button class="btn btn-sm b-o" data-renew>${plusSvg(16)} Gia hạn / mua thêm</button></div>
      <div class="acc-sum"><div><small>Hạn dùng</small><b>${A.fmtDate(a.end)}</b></div><div><small>Còn lại</small><b>${a.left} ngày</b></div><div><small>Tổng thời hạn</small><b>${a.months} tháng</b></div><div><small>Trạng thái</small><span class="tag ${s[0]}">${s[1]}</span></div></div>
      <div class="acc-table-wrap"><table class="acc-table"><thead><tr><th>Khóa / gói</th><th>Loại</th><th>Ngày mua</th><th>Cộng thêm</th><th>Ngày hết hạn</th><th>Còn lại</th></tr></thead>
      <tbody>${rows.map((x) => `<tr><td data-h="Khóa / gói"><b>${esc(x.name)}</b></td><td data-h="Loại">${esc(x.kind)}</td><td data-h="Ngày mua">${A.fmtDate(x.at)}</td><td data-h="Cộng thêm">+${x.months} tháng</td><td data-h="Ngày hết hạn">${A.fmtDate(a.end)}</td><td data-h="Còn lại">${a.left} ngày</td></tr>`).join('')}</tbody></table></div></section>`;
  };

  /* Hộp gia hạn / mua thêm: chọn gói, xem trước hạn mới, nhắn Tutor */
  A.showRenew = () => {
    const a = A.account();
    const opts = A.PLANS.map((p) => [p.id, p.name, p.kind, p.months, p.price])
      .concat(Object.values(A.MODULES || {}).filter((m) => !A.modOwned(m.id)).map((m) => ['mod-' + m.id, 'Module ' + m.name, 'Module', A.EXTRA_MONTHS.module, m.price]))
      .concat(A.COMBO ? [['combo', A.COMBO.name, 'Combo', A.EXTRA_MONTHS.combo, A.COMBO.price]] : []);
    let pick = opts[1] || opts[0];
    const newEnd = (o) => A.fmtDate(addM(a.end, o[3]));
    const onChange = (e) => { if (e.target.name !== 'acc-plan') return; pick = opts.find((o) => o[0] === e.target.value); const el = document.getElementById('acc-new'); if (el) el.textContent = newEnd(pick); };
    document.addEventListener('change', onChange);
    return A.dialog({
      cls: 'dlg-combo dlg-renew', title: 'Gia hạn / mua thêm',
      art: `<div class="cb-badge">${plusSvg(14)} Còn ${a.left} ngày · hết hạn ${A.fmtDate(a.end)}</div>`,
      html: `<p class="cb-sub">Mỗi gói, module hoặc combo mua thêm sẽ cộng đúng số tháng của gói vào hạn tài khoản.</p>
        <div class="acc-opts" role="radiogroup" aria-label="Chọn gói">${opts.map((o) => `<label class="acc-opt"><input type="radio" name="acc-plan" value="${o[0]}" ${o === pick ? 'checked' : ''}><span><b>${esc(o[1])}</b><small>${esc(o[2])}${o[4] ? ' · ' + A.money(o[4]) : ' · giá đang cập nhật'}</small></span><em>+${o[3]} tháng</em></label>`).join('')}</div>
        <p class="acc-preview">Hạn mới sau khi mua: <b id="acc-new">${newEnd(pick)}</b></p>
        <p class="cb-note">Số tháng của từng gói là dữ liệu mẫu. Bấm bên dưới để nhắn Tutor đăng ký.</p>`,
      ok: 'Nhắn Tutor đăng ký', cancel: 'Để sau'
    }).then((ok) => {
      document.removeEventListener('change', onChange);
      if (ok) window.dispatchEvent(new CustomEvent('tutor:open', { detail: `Em muốn mua ${pick[1]} (+${pick[3]} tháng). Hạn hiện tại: ${A.fmtDate(a.end)}.` }));
    });
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-renew]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showRenew(); } }, true);
})(window.App);
