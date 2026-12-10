/* Thời hạn tài khoản (6 hoặc 12 tháng) và danh sách khóa/gói đã mua. Dữ liệu mẫu cho bản demo.
   Quy tắc: mỗi gói, khóa, module, combo mua thêm cộng đúng số tháng ghi trong gói vào hạn dùng. */
(function (A) {
  const { esc, icon, store } = A;
  const DAY = 864e5;
  const d0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const addM = (d, m) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + m); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };
  A.fmtDate = (d) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

  /* Số tháng cộng thêm cho từng loại sản phẩm (số tạm, team chỉnh tại đây) */
  /* Giá gia hạn tính theo giá mua ban đầu của các khóa đang sở hữu (gói gốc 6 tháng).
     3 tháng = 30% · 6 tháng = 50% · 12 tháng = 80% giá gốc; gói càng dài càng rẻ theo tháng. Làm tròn 10.000đ. */
  A.RENEW = [{ months: 3, rate: 0.3 }, { months: 6, rate: 0.5 }, { months: 12, rate: 0.8 }];
  A.COURSE_PAID = { 'Khóa VSTEP B1': 4500000, 'Khóa VSTEP B2': 5000000 };
  const round10k = (n) => Math.round(n / 10000) * 10000;
  A.renewBase = () => A.account().items.filter((x) => x.kind === 'Khóa học').map((x) => [x.name, x.price || A.COURSE_PAID[x.name] || 0]);
  A.renewPlans = () => { const base = A.renewBase().reduce((s, x) => s + x[1], 0); return A.RENEW.map((r) => ({ id: 'm' + r.months, name: 'Gia hạn ' + r.months + ' tháng', kind: 'Gói gia hạn · ' + Math.round(r.rate * 100) + '% giá gốc', months: r.months, rate: r.rate, price: round10k(base * r.rate), perMonth: round10k(base * r.rate / r.months) })); };
  A.EXTRA_MONTHS = { module: 3, combo: 3, course: 6 };
  /* Bảng giá niêm yết (team gửi 10/12) */
  A.APP_PLANS = [
    { id: 'pkg05', name: 'Combo Toàn diện', sub: 'App 6 tháng + Mentor không giới hạn 3 tháng · tiết kiệm 150.000đ', price: 1690000, months: 6, mentorMonths: 3, best: true, hero: true },
    { id: 'pkg01', name: 'App Tự học 6 tháng', sub: '81.700đ/tháng', price: 490000, months: 6 },
    { id: 'pkg02', name: 'App Tự học 12 tháng', sub: '65.800đ/tháng · tiết kiệm 190.000đ', price: 790000, months: 12 }
  ];
  A.MODULE_OFF = 0.1; /* mua từ 2 module giảm 10% tổng */

  /* Dữ liệu mẫu: mua khóa B1 kèm gói 6 tháng, sau đó mua thêm khóa B2 (+6 tháng) */
  A.account = () => {
    const st = store.get();
    if (!st.account) {
      const start = d0(Date.now() - 193 * DAY);
      st.account = { items: [
        { name: 'Khóa VSTEP B1', kind: 'Khóa học', at: +start, months: 6, price: 4500000 },
        { name: 'Khóa VSTEP B2', kind: 'Khóa học', at: +start + 76 * DAY, months: 6, price: 5000000 }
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

  /* Mentor: tính theo buổi (dữ liệu giá đã chốt: 120.000đ/buổi, combo 5 buổi giảm 10%) */
  A.MENTOR_PRICE = 120000;
  A.MENTOR = [
    { id: 'mt1', name: 'Buổi lẻ', qty: true, months: 0, sub: '120.000đ/buổi' },
    { id: 'mt5', name: 'Combo 5 buổi', price: 540000, months: 0, sub: 'Giảm 10% · gốc 600.000đ', best: true },
    { id: 'combo', name: 'Chấm 10 bài 1-1 / Mock test', price: 2000000, months: 0, sub: 'Cùng giáo viên, chấm và chữa Viết, Nói' }
  ];
  /* Mentor theo tháng (giá tạm): số buổi cố định mỗi tuần, ưu đãi so với mua lẻ 120.000đ/buổi */
  A.MENTOR_MONTHLY = [
    { id: 'mu1', name: 'Không giới hạn 1 tháng', sub: 'Hỏi bài, chữa bài với Mentor không giới hạn', price: 500000 },
    { id: 'mu3', name: 'Không giới hạn 3 tháng', sub: '450.000đ/tháng · tiết kiệm 150.000đ', price: 1350000, best: true }
  ];
  A.mentor = () => {
    const st = store.get();
    if (!st.mentor) { st.mentor = { buys: [{ name: 'Combo Mentor 5 buổi', n: 5, at: +d0(Date.now() - 40 * DAY), price: 540000 }], used: 3 }; store.save(); }
    if (!st.mentor.unl) { st.mentor.unl = { name: 'Mentor không giới hạn 1 tháng', at: +d0(Date.now() - 14 * DAY), months: 1, price: 500000 }; store.save(); }
    const M = st.mentor, total = M.buys.reduce((t, x) => t + x.n, 0), U = M.unl;
    const uEnd = U ? addM(U.at, U.months) : null, uLeft = uEnd ? Math.max(0, Math.round((uEnd - d0(Date.now())) / DAY)) : 0, uTotal = uEnd ? Math.round((uEnd - U.at) / DAY) : 1;
    return { buys: M.buys, used: M.used, total, left: Math.max(0, total - M.used), unl: U, uEnd, uLeft, uPct: Math.round(uLeft / uTotal * 100) };
  };

  /* Quy tắc hạn dùng module, hiện ở cửa hàng và trong module */
  A.modRuleBox = () => `<div class="mod-rule"><b>Quy tắc hạn dùng module</b><ul><li>Mua một lần, module là của bạn vĩnh viễn.</li><li>Dùng được khi tài khoản App còn hạn (hiện đến <b>${A.fmtDate(A.account().end)}</b>).</li><li>App hết hạn thì module tạm khóa. Gia hạn App là mở lại, không cần mua lại.</li></ul></div>`;
  /* Nhắc sắp hết hạn / đã hết hạn */
  A.expiryNote = () => {
    const a = A.account(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k]).length;
    if (a.left > 30) return '';
    const tail = mods ? ' Khóa học và ' + mods + ' module đã mua sẽ' : ' Khóa học sẽ';
    return a.left > 0
      ? `<div class="exp-note warn"><span aria-hidden="true">⏰</span><p>Tài khoản App còn <b>${a.left} ngày</b> (hết hạn ${A.fmtDate(a.end)}).${tail} tạm khóa khi hết hạn. Gia hạn sớm để học liền mạch.</p><button class="btn btn-sm b-r" data-renew>Gia hạn</button></div>`
      : `<div class="exp-note bad"><span aria-hidden="true">🔒</span><p>Tài khoản App đã hết hạn ngày ${A.fmtDate(a.end)}.${mods ? ' Các module đã mua đang tạm khóa, gia hạn là mở lại, không cần mua lại.' : ''}</p><button class="btn btn-sm b-r" data-renew>Gia hạn ngay</button></div>`;
  };
  /* Khung trong trang module: dùng thử (chưa mua) hoặc tạm khóa (đã mua nhưng App hết hạn) */
  A.modBanner = (id, trialHTML) => {
    if (!A.modOwned(id)) return trialHTML;
    if (A.appActive()) return '';
    return `<div class="mod-trial exp">${icon.lock(16)}<span>Bạn đã sở hữu module này nhưng tài khoản App đã hết hạn ngày <b>${A.fmtDate(A.account().end)}</b>, nên phần ngoài bài thử đang tạm khóa. Gia hạn App để mở lại, không cần mua lại.</span><button class="btn btn-sm b-r" data-renew>Gia hạn App</button></div>`;
  };

  /* Từng loại thời hạn: App · Mentor không giới hạn · Mentor theo buổi · Module */
  const limits = () => {
    const a = A.account(), M = A.mentor(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k] && A.MODULES[k]);
    return [
      { ic: '📱', name: 'App tự học', val: a.left > 0 ? 'Còn ' + a.left + ' ngày' : 'Đã hết hạn', sub: 'Hết hạn ' + A.fmtDate(a.end), pct: a.pct, tab: 'app' },
      M.unl ? { ic: '💬', name: 'Mentor không giới hạn', val: M.uLeft > 0 ? 'Còn ' + M.uLeft + ' ngày' : 'Đã hết hạn', sub: 'Hết hạn ' + A.fmtDate(M.uEnd), pct: M.uPct, tab: 'mentor', warn: M.uLeft <= 7 } : null,
      { ic: '🧑‍🏫', name: 'Mentor theo buổi', val: 'Còn ' + M.left + ' buổi', sub: 'Đã học ' + M.used + '/' + M.total + ' buổi', pct: Math.round(M.left / Math.max(M.total, 1) * 100), tab: 'mentor', warn: M.left <= 1 },
      { ic: '🧩', name: 'Module', val: mods.length ? 'Đã sở hữu ' + mods.length : 'Chưa mua', sub: mods.length ? (a.left > 0 ? 'Dùng theo hạn App · đến ' + A.fmtDate(a.end) : 'Tạm khóa · gia hạn App để mở') : 'Dùng thử miễn phí vài bài', tab: 'module', muted: !mods.length, warn: mods.length && a.left <= 0 }
    ].filter(Boolean);
  };
  const limitRow = (x) => `<div class="lim${x.warn ? ' warn' : ''}${x.muted ? ' mute' : ''}"><span class="lim-ic" aria-hidden="true">${x.ic}</span><div class="lim-tx"><small>${x.name}</small><b>${x.val}</b><span>${x.sub}</span>${x.pct != null ? `<i class="lim-bar"><i style="width:${x.pct}%"></i></i>` : ''}</div></div>`;

  /* Thẻ trên Trang chủ */
  A.accountCard = () => `<section class="card pad acc-card"><div class="row acc-top"><div class="eyebrow">Thời hạn của bạn</div><button class="acc-plus" data-renew aria-label="Mua thêm: gia hạn, Mentor, Module" title="Mua thêm">${plusSvg(20)}</button></div>
      ${A.expiryNote()}<div class="lims">${limits().map(limitRow).join('')}</div></section>`;

  /* Hồ sơ: cùng các ô thời hạn + danh sách đã sở hữu, mua ở một nút duy nhất */
  A.accountTable = () => {
    const a = A.account(), M = A.mentor(), mods = store.get().modules || {};
    const own = a.items.map((x) => [x.name, 'Mua ' + A.fmtDate(x.at), 'Dùng đến ' + A.fmtDate(a.end), '📘'])
      .concat(M.unl ? [[M.unl.name, 'Mua ' + A.fmtDate(M.unl.at), 'Dùng đến ' + A.fmtDate(M.uEnd), '💬']] : [])
      .concat(M.buys.map((x) => [x.name, 'Mua ' + A.fmtDate(x.at), 'Còn ' + M.left + '/' + M.total + ' buổi', '🧑‍🏫']))
      .concat(Object.keys(mods).filter((k) => mods[k] && A.MODULES[k]).map((k) => ['Module ' + A.MODULES[k].name, 'Mua ' + A.fmtDate(mods[k]), a.left > 0 ? 'Đã sở hữu · theo hạn App' : 'Tạm khóa · gia hạn App', '🧩']));
    return `<section class="card pad stack" id="account"><div class="row"><h2 style="font-size:18px">Tài khoản của tôi</h2><button class="btn btn-sm b-r" data-renew>${plusSvg(16)} Mua thêm</button></div>
      ${A.expiryNote()}<div class="lims">${limits().map(limitRow).join('')}</div>${Object.keys(mods).length ? `<p class="acc-rule">🧩 Module đã mua là của bạn vĩnh viễn, dùng được khi App còn hạn. App hết hạn thì module tạm khóa, gia hạn App là mở lại, không cần mua lại.</p>` : ''}
      <div class="acc-own">${own.map((x) => `<div class="acc-item"><span class="acc-ic" aria-hidden="true">${x[3]}</span><div><b>${esc(x[0])}</b><small>${x[1]}</small></div><span class="acc-end">${x[2]}</span></div>`).join('')}</div></section>`;
  };

  /* Bảng mua: 3 tab tách rời, gói khuyên dùng chọn sẵn, tổng tiền và 1 nút xác nhận */
  const TABS = [['app', 'Gói app'], ['mentor', 'Mentor'], ['module', 'Module']];
  A.showShop = (tab, sel) => {
    const a = A.account();
    let cur = TABS.some((t) => t[0] === tab) ? tab : 'app', qty = 1, mmode = 'session';
    const pickOf = { app: 'pkg05', mentor: 'mt5', month: 'mu3' };
    const modSel = new Set(cur === 'module' && sel ? [sel] : []);
    if (sel && cur !== 'module') pickOf[cur] = sel;
    const newEnd = (m) => A.fmtDate(addM(a.end, m));
    const opt = (o, on, type) => `<label class="sh-opt${on ? ' on' : ''}${o.owned ? ' owned' : ''}${o.hero ? ' hero' : ''}"><input type="${type}" name="sh-${cur}" value="${o.id}" ${on ? 'checked' : ''} ${o.owned ? 'disabled' : ''}>
      <span class="sh-tx"><b>${esc(o.name)}${o.hero ? ' <i class="sh-best hot">Recommended</i>' : o.best ? ' <i class="sh-best">Recommended</i>' : ''}</b><small>${o.sub}</small></span>
      ${o.qty ? `<span class="qty"><button type="button" data-qty="-1" aria-label="Bớt 1 buổi">−</button><b>${qty}</b><button type="button" data-qty="1" aria-label="Thêm 1 buổi">+</button></span>` : ''}
      <span class="sh-price">${o.owned ? 'Đã có' : A.money(o.qty ? qty * A.MENTOR_PRICE : o.price)}</span></label>`;
    function cart() {
      if (cur === 'app') { const p = A.APP_PLANS.find((x) => x.id === pickOf.app); return p && { name: p.name + (p.mentorMonths ? ' (App 6T + Mentor 3T)' : ''), price: p.price, months: p.months }; }
      if (cur === 'mentor' && mmode === 'month') { const m = A.MENTOR_MONTHLY.find((x) => x.id === pickOf.month); return m && { name: 'Mentor ' + m.name.toLowerCase(), price: m.price, months: 0 }; }
      if (cur === 'mentor') { const m = A.MENTOR.find((x) => x.id === pickOf.mentor); return m && { name: m.qty ? 'Mentor ' + qty + ' buổi' : m.id === 'combo' ? m.name : 'Mentor ' + m.name.toLowerCase(), price: m.qty ? qty * A.MENTOR_PRICE : m.price, off: m.id === 'mt5' ? 60000 : 0, months: m.months }; }
      const O = Object.values(A.MODULES).filter((m) => modSel.has(m.id) && !A.modOwned(m.id)); if (!O.length) return null;
      const sum = O.reduce((t, m) => t + m.price, 0), off = O.length >= 2 ? Math.round(sum * A.MODULE_OFF) : 0;
      return { name: O.map((m) => 'Module ' + m.name).join(' + '), price: sum - off, off, months: 0, modRule: true };
    }
    function body() {
      let list;
      if (cur === 'app') list = A.APP_PLANS.map((p) => opt(p, pickOf.app === p.id, 'radio')).join('');
      else if (cur === 'mentor' && mmode === 'month') list = A.MENTOR_MONTHLY.map((m) => opt(m, pickOf.month === m.id, 'radio')).join('') + `<p class="sh-note">Muốn có cả App + Mentor? Xem <b>Combo Toàn diện</b> ở tab Gói app.</p>`;
      else if (cur === 'mentor') list = A.MENTOR.map((m) => opt(m, pickOf.mentor === m.id, 'radio')).join('') + `<p class="sh-note">Bạn đang còn ${A.mentor().left} buổi Mentor.</p>`;
      else list = Object.values(A.MODULES).map((m) => opt({ id: m.id, name: m.name, sub: 'Mua một lần, sở hữu vĩnh viễn', price: m.price, owned: A.modOwned(m.id) }, modSel.has(m.id), 'checkbox')).join('') + `<p class="sh-note">Mua từ 2 module giảm 10% tổng.</p>${A.modRuleBox()}`;
      const c = cart();
      const seg = cur === 'mentor' ? `<div class="sh-seg" role="radiogroup" aria-label="Cách mua Mentor">${[['session', 'Theo buổi'], ['month', 'Theo tháng']].map((x) => `<button type="button" role="radio" data-mmode="${x[0]}" aria-checked="${mmode === x[0]}">${x[1]}</button>`).join('')}</div>` : '';
      return `${seg}<div class="sh-list">${list}</div><div class="sh-cart">${c ? `<div><span>${esc(c.name)}</span>${c.off ? `<small class="sh-off">Đã giảm ${A.money(c.off)}</small>` : ''}${c.months ? `<small>Hạn mới: <b>${newEnd(c.months)}</b></small>` : c.modRule ? `<small>Sở hữu vĩnh viễn · dùng theo hạn App (đến <b>${A.fmtDate(A.account().end)}</b>)</small>` : ''}</div><b>${A.money(c.price)}</b>` : '<div><span class="muted">Chọn một mục để tiếp tục</span></div>'}</div>`;
    }
    const paint = () => {
      const el = document.getElementById('shop-body'); if (!el) return;
      el.innerHTML = body();
      document.querySelectorAll('[data-shoptab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.shoptab === cur));
      const ok = document.querySelector('.dlg [data-dlg="1"]'), c = cart();
      if (ok) { ok.disabled = !c; ok.textContent = c ? 'Đăng ký · ' + A.money(c.price) : 'Đăng ký'; }
    };
    const onChange = (e) => {
      const n = e.target.name; if (!n || n.indexOf('sh-') !== 0) return;
      if (cur === 'module') { if (e.target.checked) modSel.add(e.target.value); else modSel.delete(e.target.value); } else pickOf[cur === 'mentor' && mmode === 'month' ? 'month' : cur] = e.target.value;
      paint();
    };
    const onClick = (e) => {
      const q = e.target.closest && e.target.closest('[data-qty]');
      if (q) { e.preventDefault(); e.stopPropagation(); qty = Math.max(1, Math.min(20, qty + +q.dataset.qty)); pickOf.mentor = 'mt1'; return paint(); }
      const mm = e.target.closest && e.target.closest('[data-mmode]');
      if (mm) { e.preventDefault(); e.stopPropagation(); mmode = mm.dataset.mmode; return paint(); }
      const b = e.target.closest && e.target.closest('[data-shoptab]');
      if (b) { e.stopPropagation(); cur = b.dataset.shoptab; paint(); }
    };
    document.addEventListener('change', onChange); document.addEventListener('click', onClick, true);
    const html = `<div class="shop-tabs" role="tablist" aria-label="Loại sản phẩm">${TABS.map((t) => `<button role="tab" data-shoptab="${t[0]}" aria-selected="${t[0] === cur}">${t[1]}</button>`).join('')}</div><div id="shop-body" role="tabpanel">${body()}</div>`;
    const p = A.dialog({ cls: 'dlg-shop', title: 'Mua thêm', art: `<div class="cb-badge">Còn ${a.left} ngày · hết hạn ${A.fmtDate(a.end)}</div>`, html, ok: 'Đăng ký' });
    setTimeout(paint, 0);
    return p.then((ok) => {
      document.removeEventListener('change', onChange); document.removeEventListener('click', onClick, true);
      const c = cart();
      if (ok && c) window.dispatchEvent(new CustomEvent('tutor:open', { detail: `Em muốn đăng ký ${c.name} (${A.money(c.price)}${c.off ? ', đã giảm ' + A.money(c.off) : ''}${c.months ? ', +' + c.months + ' tháng' : ''}).` }));
    });
  };
  A.showRenew = () => A.showShop('app');
  A.appActive = () => A.account().left > 0;
  A.showModule = (id) => (A.modOwned(id) && !A.appActive() ? A.showShop('app') : A.showShop('module', id));
  A.showCombo = () => A.showShop('mentor', 'combo');
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-renew],[data-shop]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showShop(b.dataset.shop || 'app'); } }, true);
})(window.App);
