/* Trang thanh toán: mọi nút mua (thẻ khóa, trang khóa, bảng Mua thêm, Module, gợi ý Mentor, gói chấm bài) đều dẫn về đây.
   Link: #/thanh-toan/<mã khóa> (mua hoặc gia hạn khóa), #/thanh-toan (Mentor, Module, chấm bài), #/thanh-toan/don-hang/<mã đơn> (biên nhận).
   4 bước: Chọn gói › Người mua › Thanh toán › Hoàn tất. Mã giới thiệu (A.PROMOS, sửa trong admin: Gói & giá › Mã giới thiệu) giảm tiền;
   tổng 0đ thì bỏ bước thanh toán. THANH TOÁN MÔ PHỎNG: không có cổng thật, không thu thẻ, QR chỉ là hình minh họa.
   Xác nhận xong: mở khóa trong tài khoản demo, đặt hạn dùng, lưu đơn vào S.orders (Hồ sơ › Lịch sử mua). Việc cần làm khi nối cổng thật: docs/04. */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon, store } = A;
  const DAY = 864e5, KEY = 'itts-checkout', HOLD = 15 * 60;
  const d0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const addM = (d, m) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + m); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };

  /* Khóa đã mua qua trang thanh toán: ghi trong S.ownedCourses, áp lên A.COURSES (kể cả sau khi admin áp nội dung mới) */
  const applyOwned = () => (store.get().ownedCourses || []).forEach((id) => { const c = A.findCourse(id); if (c) c.owned = true; });
  applyOwned();
  const ac = A.applyContent; if (ac) A.applyContent = (src) => { ac(src); applyOwned(); };

  A.url.checkout = (cid) => '#/thanh-toan' + (cid ? '/' + cid : '');
  A.url.order = (id) => '#/thanh-toan/don-hang/' + id;
  /* Mở trang thanh toán với giỏ chọn sẵn: { cid, plan, mentor, qty, grade, mods } */
  A.checkout = (cart) => {
    const c = cart || {};
    try { sessionStorage.setItem(KEY, JSON.stringify(Object.assign({ cid: c.cid || '' }, c))); } catch (e) { /* bỏ qua */ }
    location.hash = A.url.checkout(c.cid);
  };
  /* Nút mua khóa ở mọi chỗ: data-checkout="<mã khóa>" */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-checkout]'); if (b) { e.preventDefault(); e.stopPropagation(); A.checkout({ cid: b.dataset.checkout, plan: b.dataset.plan || '' }); } }, true);

  const PAY = [
    { id: 'bank', name: 'Chuyển khoản ngân hàng (VietQR)', sub: 'Quét mã bằng app ngân hàng bất kỳ, số tiền và nội dung điền sẵn', ic: 'bank' },
    { id: 'momo', name: 'Ví MoMo', sub: 'Quét mã bằng ứng dụng MoMo', ic: 'wallet' },
    { id: 'zalopay', name: 'ZaloPay', sub: 'Quét mã bằng ứng dụng ZaloPay hoặc Zalo', ic: 'wallet' },
    { id: 'vnpay', name: 'VNPay', sub: 'QR VNPay, thẻ ATM nội địa hoặc thẻ quốc tế trên trang của VNPay', ic: 'card' }
  ];
  const payName = (id) => (id === 'free' ? 'Không cần thanh toán (đơn 0đ)' : (PAY.find((p) => p.id === id) || {}).name || id);

  /* Mã giới thiệu: không phân biệt hoa thường; còn bật, chưa quá hạn */
  A.findPromo = (code) => {
    const k = String(code || '').trim().toUpperCase(); if (!k) return null;
    const p = (A.PROMOS || []).find((x) => x && String(x.code || '').trim().toUpperCase() === k);
    if (!p) return { err: 'Mã không đúng hoặc không tồn tại' };
    if (p.active === false) return { err: 'Mã này đang tạm tắt' };
    if (p.until && A.today() > p.until) return { err: 'Mã đã hết hạn' };
    return p;
  };

  /* Các dòng của đơn và tổng tiền */
  A.orderCalc = (S) => {
    const L = [], c = S.cid && A.findCourse(S.cid), acc = A.account(), item = c && acc.items.find((x) => x.cid === c.id);
    const P = c && (A.APP_PLANS || []).find((p) => p.id === S.plan);
    if (P) {
      const from = item && item.left > 0 ? item.end : d0(Date.now());
      L.push({ k: 'app', id: P.id, name: P.name + (P.mentorMonths ? ` (App ${P.months} tháng + Mentor không giới hạn ${P.mentorMonths} tháng)` : ''), sub: (item ? 'Gia hạn khóa ' : 'Khóa ') + A.courseName(c), price: P.price, months: P.months, mentorMonths: P.mentorMonths || 0, cid: c.id, course: A.courseName(c), renew: !!item, end: addM(from, P.months) });
    }
    const MM = (A.MENTOR_MONTHLY || []).find((m) => m.id === S.mentor), MS = (A.MENTOR || []).find((m) => m.id === S.mentor && m.id !== 'combo');
    if (MM && !(P && P.mentorMonths)) L.push({ k: 'mentorM', id: MM.id, name: 'Mentor ' + MM.name.toLowerCase(), sub: MM.sub, price: MM.price, months: +(MM.id.replace(/\D/g, '')) || 1 });
    if (MS) { const q = MS.qty ? Math.max(1, S.qty || 1) : 0; L.push({ k: 'mentorS', id: MS.id, name: MS.qty ? 'Mentor ' + q + ' buổi' : 'Mentor ' + MS.name.toLowerCase(), sub: MS.sub, price: MS.qty ? q * A.MENTOR_PRICE : MS.price, n: MS.qty ? q : 5 }); }
    const G = S.grade && (A.MENTOR || []).find((m) => m.id === 'combo');
    if (G) L.push({ k: 'grade', id: 'combo', name: G.name, sub: G.sub, price: G.price });
    const mods = (S.mods || []).filter((id) => A.MODULES[id] && !A.modOwned(id));
    mods.forEach((id) => L.push({ k: 'mod', id, name: 'Module ' + A.MODULES[id].name, sub: 'Sở hữu vĩnh viễn · mở khi còn ít nhất 1 khóa còn hạn', price: A.MODULES[id].price }));
    const sub = L.reduce((t, x) => t + x.price, 0);
    const modOff = mods.length >= 2 ? Math.round(mods.reduce((t, id) => t + A.MODULES[id].price, 0) * (A.MODULE_OFF || 0)) : 0;
    const pr = S.promo && A.findPromo(S.promo), promo = pr && !pr.err ? pr : null;
    const left = sub - modOff;
    const promoOff = promo ? Math.min(left, Math.round(left * (+promo.pct || 0) / 100) + (+promo.amount || 0)) : 0;
    return { lines: L, sub, modOff, promo, promoOff, total: Math.max(0, left - promoOff) };
  };

  /* QR minh họa (không quét được): khung 3 ô định vị + chấm giả theo mã đơn */
  const fakeQR = (seed) => {
    let h = 2166136261; for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    const N = 25, rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    const fin = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
    let r = '';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (!fin(x, y) && rnd() < 0.47) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
    const box = (x, y) => `<rect x="${x + 0.5}" y="${y + 0.5}" width="6" height="6" fill="none" stroke="currentColor"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    return `<svg class="co-qr-svg" viewBox="-1 -1 ${N + 2} ${N + 2}" role="img" aria-label="Mã QR minh họa, không quét được"><rect x="-1" y="-1" width="${N + 2}" height="${N + 2}" fill="#fff"/><g fill="currentColor">${r}${box(0, 0)}${box(N - 7, 0)}${box(0, N - 7)}</g></svg>`;
  };

  const STEPS = ['Chọn gói', 'Người mua', 'Thanh toán', 'Hoàn tất'];
  const stepsBar = (step) => `<ol class="er-wsteps co-steps">${STEPS.map((t, i) => `<li class="${i < step ? 'done' : i === step ? 'cur' : ''}"><i>${i < step ? icon.check(12) : i + 1}</i><span>${t}</span></li>`).join('')}</ol>`;
  const demoNote = () => `<div class="exp-note warn co-demo"><span class="exp-ic" aria-hidden="true">${icon.shield(20)}</span><p><b>Thanh toán mô phỏng.</b> Đây là bản demo: không trừ tiền thật, không cần nhập thẻ. Bấm xác nhận là gói mở ngay trong tài khoản demo trên máy này.</p></div>`;
  const opt = (name, o, on, type, extra) => `<label class="sh-opt${on ? ' on' : ''}${o.dis ? ' owned' : ''}${o.hero ? ' hero' : ''}"><input type="${type || 'radio'}" name="${name}" value="${esc(o.id)}" ${on ? 'checked' : ''} ${o.dis ? 'disabled' : ''}>${o.ic ? `<span class="co-pic" aria-hidden="true">${icon[o.ic](20)}</span>` : ''}
      <span class="sh-tx"><b>${esc(o.name)}${o.hero ? ' <i class="sh-best hot">Recommended</i>' : o.best ? ' <i class="sh-best">Recommended</i>' : ''}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span>${extra || ''}${o.price != null ? `<span class="sh-price">${typeof o.price === 'number' ? A.money(o.price) : o.price}</span>` : ''}</label>`;

  A.views.checkout = (cid) => {
    applyOwned();
    const c = cid ? A.findCourse(cid) : null;
    if (cid && !c) return null;
    let saved = null; try { saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
    if (saved && (saved.cid || '') !== (cid || '')) saved = null;
    const st = store.get(), buyer0 = st.buyer || {};
    const S = Object.assign({ cid: cid || '', plan: '', mentor: '', qty: 1, grade: false, mods: [], promo: '', pay: 'bank', step: 0 }, saved || {});
    if (c && !S.plan) S.plan = (A.APP_PLANS.find((p) => p.id === 'pkg01') || A.APP_PLANS[0] || {}).id;
    if (c && S.plan && !(A.APP_PLANS || []).some((p) => p.id === S.plan)) S.plan = (A.APP_PLANS[0] || {}).id;
    if (S.step > 2) S.step = 0;
    S.buyer = Object.assign({ name: buyer0.name || st.profile.name || '', phone: buyer0.phone || '', email: buyer0.email || '' }, S.buyer || {});
    const showMods = (S.mods || []).length > 0;
    let errs = {}, promoMsg = '', promoIn = S.promo || '', tick = 0, busy = false;
    const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
    const acc = A.account(), item = c && acc.items.find((x) => x.cid === c.id);
    const mode = c ? (item ? 'renew' : 'buy') : 'extra';

    const summary = (O) => `<aside class="card pad stack co-sum" aria-label="Tóm tắt đơn hàng"><h2 style="font-size:18px">Đơn hàng</h2>
      ${O.lines.length ? `<div class="co-lines">${O.lines.map((x) => `<div class="co-line"><div><b>${esc(x.name)}</b><small>${esc(x.sub || '')}${x.end ? ` · hạn mới ${A.fmtDate(x.end)}` : ''}</small></div><span>${A.money(x.price)}</span></div>`).join('')}</div>` : '<p class="muted" style="font-size:14px">Chưa chọn gói nào.</p>'}
      <div class="co-tot">${O.modOff ? `<div><span>Giảm 10% khi mua từ 2 module</span><span>−${A.money(O.modOff)}</span></div>` : ''}${O.promo ? `<div class="co-promo-ok"><span>Mã ${esc(O.promo.code)}${O.promo.name ? ' · ' + esc(O.promo.name) : ''}</span><span>−${A.money(O.promoOff)}</span></div>` : ''}
        <div class="co-sumrow"><span>Tổng thanh toán</span><b>${A.money(O.total)}</b></div></div>
      ${S.step < 2 ? `<div class="co-code"><label for="co-promo">Mã giới thiệu</label><div class="row" style="gap:8px;flex-wrap:nowrap"><input id="co-promo" data-co="promoIn" value="${esc(promoIn)}" placeholder="Nhập mã" autocomplete="off" maxlength="30"><button class="btn btn-sm b-o" data-promo>${O.promo ? 'Đổi mã' : 'Áp dụng'}</button></div>${promoMsg ? `<small class="${O.promo ? 'co-ok' : 'er-err'}">${esc(promoMsg)}</small>` : ''}${O.promo ? '<button class="btn b-link" data-promo-x>Bỏ mã</button>' : ''}</div>` : ''}
      <p class="er-priv">${icon.lock(13)} Bản demo không lưu thông tin thẻ. Khi có cổng thật, bạn trả tiền trên trang của ngân hàng hoặc ví.</p></aside>`;

    const stepPick = (O) => {
      let h = '';
      if (c) {
        h += `<section class="stack"><div><h2 style="font-size:18px">${mode === 'renew' ? 'Gia hạn khóa ' : 'Khóa '}${esc(A.courseName(c))}</h2><p class="muted" style="font-size:14px">${mode === 'renew' ? (item.left > 0 ? `Còn ${item.left} ngày, hết hạn ${A.fmtDate(item.end)}. Gói mới cộng thêm vào hạn hiện tại.` : `Đã hết hạn từ ${A.fmtDate(item.end)}. Gói mới tính từ hôm nay.`) : `${esc(c.targetName)} · ${c.sessions} buổi. Mua khóa là mua Gói App Tự học cho khóa này, hạn tính từ ngày mua.`}</p></div>
          <div class="sh-list">${(A.APP_PLANS || []).map((p) => opt('co-plan', { id: p.id, name: p.name, sub: p.sub, price: p.price, hero: p.hero, best: p.best && !p.hero }, S.plan === p.id)).join('')}</div></section>`;
      }
      const combo = (A.APP_PLANS || []).find((p) => p.id === S.plan && p.mentorMonths);
      const ments = [{ id: '', name: 'Không thêm Mentor', price: null }].concat((A.MENTOR_MONTHLY || []).map((m) => ({ id: m.id, name: 'Mentor ' + m.name.toLowerCase(), sub: combo ? 'Đã có trong Combo Toàn diện' : m.sub, price: m.price, dis: !!combo })))
        .concat((A.MENTOR || []).filter((m) => m.id === 'mt5' || (m.id === 'mt1' && S.mentor === 'mt1')).map((m) => ({ id: m.id, name: m.qty ? 'Mentor theo buổi' : 'Mentor ' + m.name.toLowerCase(), sub: m.sub, price: m.qty ? (S.qty || 1) * A.MENTOR_PRICE : m.price })));
      const mSel = combo && /^mu/.test(S.mentor) ? '' : S.mentor;
      const qtyBox = `<span class="qty"><button type="button" data-qty="-1" aria-label="Bớt 1 buổi">−</button><b>${S.qty || 1}</b><button type="button" data-qty="1" aria-label="Thêm 1 buổi">+</button></span>`;
      const G = (A.MENTOR || []).find((m) => m.id === 'combo');
      h += `<section class="stack"><div><h2 style="font-size:18px">${c ? 'Thêm nếu cần' : 'Mentor và chấm bài'}</h2><p class="muted" style="font-size:14px">Mentor hỏi bài, chữa bài Viết và Nói, theo sát lộ trình. Không bắt buộc.</p></div>
        <div class="sh-list">${ments.map((m) => opt('co-mentor', m, mSel === m.id, 'radio', m.id === 'mt1' ? qtyBox : '')).join('')}</div>
        ${G ? `<div class="sh-list">${opt('co-grade', { id: 'combo', name: G.name, sub: G.sub, price: G.price }, !!S.grade, 'checkbox')}</div>` : ''}</section>`;
      if (showMods) h += `<section class="stack"><div><h2 style="font-size:18px">Module</h2><p class="muted" style="font-size:14px">Mua từ 2 module giảm 10% tổng.</p></div><div class="sh-list">${Object.values(A.MODULES).map((m) => opt('co-mod', { id: m.id, name: m.name, sub: A.modOwned(m.id) ? 'Bạn đã sở hữu' : 'Mua một lần, sở hữu vĩnh viễn', price: A.modOwned(m.id) ? 'Đã có' : m.price, dis: A.modOwned(m.id) }, S.mods.includes(m.id), 'checkbox')).join('')}</div>${A.modRuleBox()}</section>`;
      return h + (errs.cart ? `<p class="er-err">${esc(errs.cart)}</p>` : '');
    };

    const field = (k, label, attrs, hint) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="co-${k}">${label}</label><input id="co-${k}" data-buyer="${k}" value="${esc(S.buyer[k] || '')}" ${attrs || ''}>${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : hint ? `<small class="muted">${hint}</small>` : ''}</div>`;
    const stepBuyer = (O) => `<section class="stack"><div><h2 style="font-size:18px">Thông tin người mua</h2><p class="muted" style="font-size:14px">Dùng để gửi biên nhận và liên hệ khi cần hỗ trợ.</p></div>
        <div class="form">${field('name', 'Họ và tên', 'autocomplete="name" maxlength="60"')}${field('phone', 'Số điện thoại', 'type="tel" inputmode="tel" maxlength="11" autocomplete="tel"')}${field('email', 'Email nhận biên nhận', 'type="email" autocomplete="email" maxlength="80"')}</div></section>
      ${O.total > 0 ? `<section class="stack"><div><h2 style="font-size:18px">Phương thức thanh toán</h2></div><div class="sh-list">${PAY.map((p) => opt('co-pay', { id: p.id, name: p.name, sub: p.sub, ic: p.ic }, S.pay === p.id)).join('')}</div></section>`
        : `<div class="mup-ok">${icon.check(16)} Đơn của bạn là <b>0đ</b>${O.promo ? ` nhờ mã <b>${esc(O.promo.code)}</b>` : ''}, không cần thanh toán. Bấm xác nhận để mở gói ngay.</div>`}`;

    const stepPay = (O) => {
      const P = PAY.find((p) => p.id === S.pay) || PAY[0], ref = 'TT ' + S.oid;
      const row = (k, v, copy) => `<div class="co-kv-r"><span>${k}</span><b>${v}</b>${copy ? `<button class="btn btn-sm b-o" data-copy="${esc(copy)}" aria-label="Chép ${k}">${icon.copy(14)} Chép</button>` : ''}</div>`;
      const how = S.pay === 'bank' ? 'Mở app ngân hàng, chọn Quét QR. Số tiền và nội dung chuyển khoản đã điền sẵn, giữ nguyên nội dung để hệ thống nhận ra đơn.'
        : S.pay === 'vnpay' ? 'Khi có cổng thật, bạn được chuyển sang trang VNPay để quét QR hoặc nhập thẻ trên trang của VNPay (app không bao giờ hỏi số thẻ).'
          : `Mở ứng dụng ${esc(P.name.replace('Ví ', ''))}, chọn Quét mã và xác nhận thanh toán.`;
      return `<section class="stack"><div><h2 style="font-size:18px">${esc(P.name)}</h2><p class="muted" style="font-size:14px">${how}</p></div>
        <div class="co-pay"><figure class="co-qr">${fakeQR(S.oid + S.pay + O.total)}<figcaption>QR minh họa · không quét được</figcaption></figure>
          <div class="co-kv">${row('Số tiền', A.money(O.total), String(O.total))}${S.pay === 'bank' ? row('Ngân hàng', 'Ngân hàng mẫu (demo)') + row('Số tài khoản', '0000 1234 5678', '000012345678') + row('Chủ tài khoản', 'THE TUTORS (DEMO)') : ''}${row(S.pay === 'bank' ? 'Nội dung chuyển khoản' : 'Mã đơn', ref, ref)}
            <p class="co-hold">${icon.clock(14)} Đơn được giữ trong <b id="co-left">${A.fmt(Math.max(0, HOLD - Math.round((Date.now() - S.oAt) / 1000)))}</b></p></div></div>
        ${busy ? `<div class="mup-ok co-busy"><span class="co-spin" aria-hidden="true"></span> Đang xác nhận thanh toán…</div>` : ''}
        <p class="sh-note">Bản thật: ngân hàng hoặc ví báo về máy chủ khi nhận tiền, đơn tự chuyển sang Hoàn tất, không cần bấm. Bản demo: bấm nút bên dưới để giả lập đã nhận tiền.</p></section>`;
    };

    const validate = (O) => {
      errs = {};
      if (S.step === 0 && !O.lines.length) errs.cart = 'Chọn ít nhất một gói để tiếp tục.';
      if (S.step === 1) {
        const B = S.buyer;
        if (!String(B.name || '').trim()) errs.name = 'Cần điền mục này'; else if (B.name.trim().split(/\s+/).length < 2) errs.name = 'Ghi đủ họ và tên';
        if (!String(B.phone || '').trim()) errs.phone = 'Cần điền mục này'; else if (!/^0\d{9}$/.test(B.phone.replace(/\s/g, ''))) errs.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0';
        if (!String(B.email || '').trim()) errs.email = 'Cần điền mục này'; else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(B.email.trim())) errs.email = 'Email chưa đúng';
      }
      return !Object.keys(errs).length;
    };

    /* Ghi đơn và mở quyền lợi trong tài khoản demo */
    const finish = () => {
      const O = A.orderCalc(S), st = store.get(), now = d0(Date.now()), at = Date.now();
      A.account(); A.mentor();
      const ends = [];
      O.lines.forEach((x) => {
        if (x.k === 'app') {
          const its = st.account.items, it = its.find((i) => (i.cid || '') === x.cid), cur = A.account().items.find((i) => i.cid === x.cid);
          if (it && cur && cur.left > 0) it.ext = (it.ext || 0) + x.months;
          else if (it) Object.assign(it, { at: +now, months: x.months, ext: 0, price: x.price });
          else its.push({ name: 'Khóa ' + x.course, cid: x.cid, kind: 'Khóa học', at: +now, months: x.months, price: x.price });
          st.ownedCourses = [...new Set((st.ownedCourses || []).concat(x.cid))];
          const e = A.account().items.find((i) => i.cid === x.cid); if (e) { x.endAt = +e.end; ends.push('Khóa ' + x.course + ' đến ' + A.fmtDate(e.end)); }
        }
        const mon = x.k === 'mentorM' ? x.months : x.k === 'app' ? x.mentorMonths : 0;
        if (mon) {
          const M = A.mentor(), U = st.mentor.unl;
          if (U && M.uLeft > 0) U.months += mon; else st.mentor.unl = { name: 'Mentor không giới hạn', at: +now, months: mon, price: x.price };
          if (U && M.uLeft > 0) U.name = 'Mentor không giới hạn';
          const m2 = A.mentor(); x.mentorEnd = +m2.uEnd; ends.push('Mentor không giới hạn đến ' + A.fmtDate(m2.uEnd));
        }
        if (x.k === 'mentorS') st.mentor.buys.push({ name: x.name, n: x.n, at: +now, price: x.price });
        if (x.k === 'grade') { st.gradePacks = (st.gradePacks || 0) + 10; }
        if (x.k === 'mod') { st.modules = st.modules || {}; st.modules[x.id] = at; }
      });
      const id = 'DH' + at.toString(36).toUpperCase().slice(-6);
      const order = { id, at, lines: O.lines.map((x) => ({ k: x.k, id: x.id, name: x.name, sub: x.sub, price: x.price, cid: x.cid || '', course: x.course || '', months: x.months || 0, endAt: x.endAt || x.mentorEnd || 0, renew: !!x.renew })),
        sub: O.sub, modOff: O.modOff, promo: O.promo ? O.promo.code : '', promoOff: O.promoOff, total: O.total, pay: O.total > 0 ? S.pay : 'free', ref: 'TT ' + S.oid,
        buyer: { name: S.buyer.name.trim(), phone: S.buyer.phone.replace(/\s/g, ''), email: S.buyer.email.trim() }, status: 'paid', demo: true };
      st.orders = [order].concat(st.orders || []).slice(0, 100);
      st.buyer = order.buyer;
      store.save(); applyOwned();
      try { sessionStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ }
      A.toast(ends.length ? 'Đã mở: ' + ends.join(' · ') : 'Đã ghi nhận đơn hàng');
      location.hash = A.url.order(id);
    };

    const startTick = () => { clearInterval(tick); tick = setInterval(() => { const el = document.getElementById('co-left'); if (!el) return; const s = Math.max(0, HOLD - Math.round((Date.now() - S.oAt) / 1000)); el.textContent = A.fmt(s); }, 1000); };

    return {
      title: mode === 'renew' ? 'Gia hạn khóa học' : 'Thanh toán', crumb: c ? [A.url.course(c.id), A.courseName(c)] : [A.url.courses(), 'Khóa học'],
      path: () => A.url.checkout(cid),
      mount() { if (S.step === 2) startTick(); },
      unmount() { clearInterval(tick); },
      html() {
        const O = A.orderCalc(S);
        if (S.step === 0 && !c && !O.lines.length && !saved) {
          return `<div class="card empty">${A.cam('think', 88)}<h2>Chưa có gì để thanh toán</h2><p class="muted">Chọn một khóa học, hoặc bấm Mua thêm để chọn Mentor, Module.</p><div class="row" style="justify-content:center;gap:10px"><a class="btn b-r" href="${A.url.courses()}">Xem khóa học</a><button class="btn b-o" data-renew>Mua thêm</button></div></div>`;
        }
        const body = S.step === 0 ? stepPick(O) : S.step === 1 ? stepBuyer(O) : stepPay(O);
        const next = S.step === 0 ? `Tiếp tục · ${A.money(O.total)}` : S.step === 1 ? (O.total > 0 ? `Thanh toán ${A.money(O.total)}` : 'Xác nhận đơn 0đ') : 'Tôi đã thanh toán (mô phỏng)';
        return `${demoNote()}<div class="co-grid"><section class="card pad stack co-main">${stepsBar(S.step)}${body}
          <div class="row er-nav">${S.step > 0 ? `<button class="btn b-o" data-nav="-1"${busy ? ' disabled' : ''}>${S.step === 2 ? 'Đổi phương thức' : 'Quay lại'}</button>` : `<a class="btn b-o" href="${c ? A.url.course(c.id) : A.url.courses()}">Hủy</a>`}<button class="btn b-r" data-nav="1"${busy ? ' disabled' : ''}>${next}</button></div></section>${summary(O)}</div>`;
      },
      onClick(b) {
        if (b.dataset.nav) {
          const d = +b.dataset.nav, O = A.orderCalc(S);
          if (d < 0) { S.step--; errs = {}; clearInterval(tick); keep(); scrollTo(0, 0); return true; }
          if (!validate(O)) { A.toast(S.step === 0 ? errs.cart : 'Kiểm tra lại các mục đánh dấu đỏ'); return true; }
          if (S.step === 1) {
            if (O.total <= 0) { finish(); return; }
            S.oid = Date.now().toString(36).toUpperCase().slice(-6); S.oAt = Date.now(); S.step = 2; keep(); scrollTo(0, 0); A.rerenderView(); startTick(); return;
          }
          if (S.step === 2) { busy = true; setTimeout(finish, 1200); return true; }
          S.step++; keep(); scrollTo(0, 0); return true;
        }
        if (b.dataset.qty) { S.qty = Math.max(1, Math.min(20, (S.qty || 1) + +b.dataset.qty)); S.mentor = 'mt1'; keep(); return true; }
        if (b.hasAttribute('data-promo')) {
          const p = A.findPromo(promoIn);
          if (!p) { promoMsg = 'Nhập mã giới thiệu'; return true; }
          if (p.err) { promoMsg = p.err; S.promo = ''; } else { S.promo = p.code; promoIn = p.code; const O = A.orderCalc(S); promoMsg = O.total === 0 ? 'Đã áp dụng: đơn còn 0đ, không cần thanh toán' : 'Đã áp dụng mã, giảm ' + A.money(O.promoOff); }
          keep(); return true;
        }
        if (b.hasAttribute('data-promo-x')) { S.promo = ''; promoIn = ''; promoMsg = ''; keep(); return true; }
        if (b.dataset.copy) { const t = b.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => A.toast('Đã chép ' + t), () => A.toast(t)); }
      },
      onInput(e) {
        const t = e.target;
        if (t.dataset.buyer) { S.buyer[t.dataset.buyer] = t.value; keep(); }
        if (t.dataset.co === 'promoIn') promoIn = t.value;
      },
      onKey(e) { if (e.key === 'Enter' && e.target && e.target.id === 'co-promo') { e.preventDefault(); const b = document.querySelector('[data-promo]'); if (b) b.click(); } },
      onChange(e) {
        const t = e.target, n = t.name;
        if (n === 'co-plan') S.plan = t.value;
        else if (n === 'co-mentor') S.mentor = t.value;
        else if (n === 'co-grade') S.grade = t.checked;
        else if (n === 'co-mod') S.mods = t.checked ? [...new Set(S.mods.concat(t.value))] : S.mods.filter((x) => x !== t.value);
        else if (n === 'co-pay') S.pay = t.value;
        else return;
        errs = {}; keep(); return true;
      }
    };
  };

  /* Biên nhận đơn hàng */
  A.views.order = (id) => {
    const o = (store.get().orders || []).find((x) => x.id === id);
    if (!o) return null;
    const app = o.lines.find((x) => x.k === 'app');
    const kv = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
    return {
      title: 'Đơn ' + o.id, crumb: [A.url.profile(), 'Hồ sơ'],
      html: () => `<div class="co-grid"><section class="card pad stack co-main">${stepsBar(4)}
        <div class="row co-done" style="justify-content:flex-start;gap:16px;flex-wrap:nowrap">${A.cam('win', 80)}<div><h2 style="font-size:22px">${o.total > 0 ? 'Thanh toán thành công' : 'Đã xác nhận đơn 0đ'}</h2><p class="muted" style="font-size:14px">${o.lines.filter((x) => x.endAt).map((x) => `${esc(x.k === 'app' ? 'Khóa ' + x.course : 'Mentor không giới hạn')} dùng đến <b>${A.fmtDate(x.endAt)}</b>`).join(' · ') || 'Gói đã được thêm vào tài khoản của bạn.'}</p></div></div>
        <div class="er-kv">${kv('Mã đơn', esc(o.id))}${kv('Ngày mua', A.fmtDate(o.at))}${kv('Người mua', esc(o.buyer.name))}${kv('Biên nhận gửi tới', esc(o.buyer.email))}${kv('Phương thức', esc(payName(o.pay)))}${o.promo ? kv('Mã giới thiệu', esc(o.promo)) : ''}</div>
        <p class="sh-note">${o.demo ? 'Đơn mô phỏng trong bản demo, không có tiền thật được chuyển. ' : ''}Khi có cổng thanh toán thật, biên nhận và hóa đơn điện tử sẽ gửi qua email.</p>
        <div class="row er-nav" style="justify-content:flex-start;gap:10px">${app ? `<a class="btn b-r" href="${A.url.course(app.cid)}">Vào khóa ${esc(app.course)}</a>` : `<a class="btn b-r" href="#/">Về trang chủ</a>`}<a class="btn b-o" href="${A.url.profile()}">Xem lịch sử mua</a></div></section>
        <aside class="card pad stack co-sum"><h2 style="font-size:18px">Chi tiết</h2><div class="co-lines">${o.lines.map((x) => `<div class="co-line"><div><b>${esc(x.name)}</b><small>${esc(x.sub || '')}</small></div><span>${A.money(x.price)}</span></div>`).join('')}</div>
        <div class="co-tot">${o.modOff ? `<div><span>Giảm 10% khi mua từ 2 module</span><span>−${A.money(o.modOff)}</span></div>` : ''}${o.promo ? `<div class="co-promo-ok"><span>Mã ${esc(o.promo)}</span><span>−${A.money(o.promoOff)}</span></div>` : ''}<div class="co-sumrow"><span>Đã thanh toán</span><b>${A.money(o.total)}</b></div></div></aside></div>`
    };
  };

  /* Lịch sử mua ở trang Hồ sơ: mọi đơn qua trang thanh toán + các gói có sẵn của tài khoản mẫu */
  A.orderHistory = () => {
    const st = store.get(), a = A.account(), O = st.orders || [];
    const nowD = d0(Date.now());
    const state = (end) => !end ? ['t-grn', 'Đã mở'] : end < nowD ? ['t-red', 'Hết hạn'] : (end - nowD) / DAY <= 30 ? ['t-amb', 'Sắp hết hạn'] : ['t-grn', 'Đang dùng'];
    const rows = [];
    O.forEach((o) => o.lines.forEach((x, i) => {
      const it = x.k === 'app' && a.items.find((y) => y.cid === x.cid);
      const end = it ? it.end : x.endAt ? new Date(x.endAt) : null;
      const paid = o.lines.length === 1 ? o.total : Math.round(x.price * (o.sub ? o.total / o.sub : 0));
      rows.push({ at: o.at, what: x.k === 'app' ? 'Khóa ' + x.course : x.name, pkg: x.k === 'app' ? x.name + (x.renew ? ' · gia hạn' : '') : x.sub || '', paid, code: i === 0 ? o.promo : o.promo ? '″' : '', end, st: state(end), id: o.id, pay: o.pay });
    }));
    a.items.forEach((x) => { if (!O.some((o) => o.lines.some((l) => l.cid === x.cid))) rows.push({ at: x.at, what: x.name, pkg: 'App Tự học ' + x.months + ' tháng', paid: x.price, code: '', end: x.end, st: state(x.end), id: '', sample: true }); });
    rows.sort((p, q) => q.at - p.at);
    return `<section class="card pad stack" id="lich-su-mua"><div class="row"><h2 style="font-size:18px">Lịch sử mua</h2><a class="btn btn-sm b-o" href="${A.url.courses()}">Mua khóa học</a></div>
      ${rows.length ? `<div class="table-wrap"><table class="format co-hist"><thead><tr><th>Ngày mua</th><th>Sản phẩm</th><th>Gói</th><th>Đã trả</th><th>Mã giới thiệu</th><th>Hạn dùng</th><th>Trạng thái</th></tr></thead><tbody>${rows.map((r) => `<tr>
        <td>${A.fmtDate(r.at)}${r.id ? `<br><a href="${A.url.order(r.id)}" class="co-oid">${esc(r.id)}</a>` : ''}</td><td><b>${esc(r.what)}</b></td><td>${esc(r.pkg)}</td><td>${A.money(r.paid)}</td><td>${r.code ? esc(r.code) : '–'}</td><td>${r.end ? A.fmtDate(r.end) : 'Không giới hạn'}</td>
        <td><span class="tag ${r.st[0]}">${r.st[1]}</span>${r.sample ? '<br><small class="muted">Tài khoản mẫu</small>' : ''}</td></tr>`).join('')}</tbody></table></div>` : `<p class="muted">Bạn chưa mua gói nào.</p>`}</section>`;
  };
})(window.App);
