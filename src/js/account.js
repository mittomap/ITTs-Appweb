/* Thời hạn từng khóa (Gói App Tự học 6 hoặc 12 tháng), Mentor, Module và danh sách đã mua. Dữ liệu mẫu cho bản demo.
   Quy tắc: mỗi khóa có hạn riêng; gói App mua thêm cộng đúng số tháng của gói vào khóa được chọn. Mentor và Module không cộng tháng. */
(function (A) {
  const { esc, icon, store } = A;
  const DAY = 864e5;
  const d0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const addM = (d, m) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + m); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };
  A.fmtDate = (d) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

  /* Bảng giá niêm yết theo bảng "Cấu trúc gói sản phẩm" của sales (PKG-01…06).
     Mua khóa = mua Gói App Tự học cho khóa đó; gia hạn cũng theo các gói này, cộng tháng cho đúng khóa đã chọn.
     Combo Toàn diện: bảng sales ghi 1.990.000đ, anh đã chốt hạ còn 1.690.000đ (10/12). */
  A.APP_PLANS = [
    { id: 'pkg05', name: 'Combo Toàn diện', sub: 'App 6 tháng + Mentor không giới hạn 3 tháng · tiết kiệm 150.000đ', price: 1690000, months: 6, mentorMonths: 3, best: true, hero: true },
    { id: 'pkg01', name: 'App Tự học 6 tháng', sub: '81.700đ/tháng', price: 490000, months: 6 },
    { id: 'pkg02', name: 'App Tự học 12 tháng', sub: '65.800đ/tháng · tiết kiệm 190.000đ', price: 790000, months: 12 }
  ];
  A.MODULE_OFF = 0.1; /* mua từ 2 module giảm 10% tổng */
  /* Mã giới thiệu nhập ở trang thanh toán (không phân biệt hoa thường). pct: giảm % tổng đơn, amount: giảm thêm số tiền (đồng),
     until: hạn dùng năm-tháng-ngày (để trống = không hạn), active: tắt để ngừng nhận. Sửa trong admin: Gói & giá › Mã giới thiệu.
     ITTs: anh chốt 11/12, đưa đơn về 0đ để mua thử các khóa đã soạn nội dung. */
  A.PROMOS = [
    { code: 'ITTs', name: 'Giới thiệu nội bộ ITTs', pct: 100, amount: 0, until: '', active: true, note: 'Đơn về 0đ, bỏ qua bước thanh toán' }
  ];

  /* Ưu đãi khóa thêm: học viên đã có ít nhất 1 khóa thấy ở trang Khóa học (cạnh các khóa đã sở hữu) một thẻ mời mua thêm 1 khóa với giá giảm.
     pct: % giảm trên giá gói App (50 = trả một nửa); course: mã khóa mời mua, để trống = app tự chọn khóa tiếp theo trong lộ trình của kỳ thi đang học
     (sau khóa cao nhất đã có), hết thì khóa chưa mua cùng kỳ thi, rồi khóa chưa mua bất kỳ. {khoa} = tên khóa, {pct} = mức giảm.
     Đếm ngược: hours = số giờ ưu đãi còn hiệu lực, tính từ lần đầu học viên thấy thẻ (lưu trên máy); until = ngày kết thúc chung năm-tháng-ngày
     (có thì dùng ngày này, hết ngày là hết). Hết hạn thì thẻ ẩn và trang thanh toán không giảm nữa (hours 0 và until trống = không đếm ngược, không hết hạn).
     Giá giảm áp ở trang thanh toán cho gói App tự học (không áp cho Combo có Mentor, không áp khi gia hạn). Sửa trong admin: Gói & giá › Ưu đãi khóa thêm. */
  A.UPSELL = { on: true, pct: 50, course: '', hours: 72, until: '', label: 'Chưa mua · Ưu đãi riêng cho bạn', text: 'Bạn đã có khóa trên app nên được giảm {pct}% khi mua thêm {khoa}.', btn: 'Mua giá ưu đãi',
    recoOn: true, reco: '', recoMax: 3, recoLabel: 'Gợi ý cho bạn', recoWhy: 'Bước tiếp theo trong lộ trình {kythi} của bạn', recoWhyPick: 'Trung tâm gợi ý cho bạn' };
  /* Early bird: trong một khung giờ chung cho mọi người (start + hours), gói App tự học mua mới (không Combo có Mentor, không gia hạn)
     có giá price (đồng, 0 = miễn phí). Trước giờ bắt đầu và sau khi hết giờ thì không hiện, không giảm. Website giới thiệu đọc đúng cấu hình này.
     start: năm-tháng-ngày giờ:phút theo giờ Việt Nam (vd. 2026-12-15 20:00). Sửa trong admin: Gói & giá › Early bird. */
  A.EARLY = { on: false, start: '', hours: 48, price: 0, label: 'Early bird', title: 'Mua app {gia} trong {gio} giờ', text: 'Gói App Tự học {gia} cho mọi khóa khi mua mới trong thời gian ưu đãi. Hết giờ là về giá thường.', btn: 'Chọn khóa {gia}' };
  A.earlyStart = (s) => { const m = String(s || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?$/); return m ? Date.parse(`${m[1]}-${m[2]}-${m[3]}T${String(m[4] || 0).padStart(2, '0')}:${m[5] || '00'}:00+07:00`) : NaN; };
  A.early = (at) => {
    const E = A.EARLY || {}, t0 = A.earlyStart(E.start), h = +E.hours, now = at || Date.now();
    if (E.on === false || isNaN(t0) || !(h > 0)) return null;
    const end = t0 + h * 36e5; if (now < t0 || now >= end) return null;
    const price = Math.max(0, Math.round(+E.price || 0)), gia = price ? A.money(price) : '0đ';
    const fill = (x) => String(x || '').replace(/\{gia\}/g, gia).replace(/\{gio\}/g, h);
    return { start: t0, end, price, label: fill(E.label) || 'Early bird', title: fill(E.title), text: fill(E.text), btn: fill(E.btn) || 'Chọn khóa' };
  };
  /* Giá Early bird của một gói khi mua mới (null = không áp) */
  A.earlyPrice = (P, owned) => { const E = !owned && P && !P.mentorMonths && A.early(); return E && E.price < P.price ? E.price : null; };
  /* Dải Early bird (Trang chủ, Khóa học): cùng kiểu thông báo .exp-note của app, đồng hồ đếm ngược .up-cd */
  A.earlyBanner = () => {
    const E = A.early(); if (!E) return '';
    return `<div class="exp-note bad eb-note" data-tour-at="early"><span class="exp-ic" aria-hidden="true">${icon.sparkle(20)}</span><p><b class="eb-l">${esc(E.label)}</b> <b>${esc(E.title)}</b><br><span class="muted">${esc(E.text)}</span></p>${A.upCountdown(E.end)}<a class="btn btn-sm b-r" href="#/khoa-hoc">${esc(E.btn)}</a>${A.adminMode && A.adminMode() ? `<span class="c-offer-ed" role="button" tabindex="0" data-admat="#/early-bird" title="Sửa Early bird trong trình soạn">${icon.pen(13)} Sửa</span>` : ''}</div>`;
  };

  /* Khóa gợi ý ở mục Khóa học khác (trang Khóa học): xếp lên đầu, có nhãn và lý do ngắn. reco = mã khóa cách nhau dấu phẩy (trung tâm tự chọn),
     để trống = các khóa chưa mua nằm sau khóa cao nhất đã có trong lộ trình mỗi kỳ thi (đi cho hết lộ trình). recoMax = tối đa bao nhiêu khóa. */
  A.bestLabel = () => (A.UI_TEXT || {}).bestLabel || 'Nên chọn';
  A.recoCourses = () => {
    const U = A.UPSELL || {}, C = A.COURSES || [], P = A.PATHS || {}, max = Math.max(0, +U.recoMax || 0);
    if (U.recoOn === false || !max) return [];
    const free = (c) => c && !c.owned, out = [];
    const add = (c, why) => { if (free(c) && !out.some((x) => x.c.id === c.id)) out.push({ c, why }); };
    String(U.reco || '').split(/[\s,;]+/).filter(Boolean).forEach((id) => add(A.findCourse(id), U.recoWhyPick || ''));
    if (!out.length) Object.keys(P).forEach((ex) => { const path = P[ex] || [], top = Math.max(-1, ...path.map((id, i) => ((A.findCourse(id) || {}).owned ? i : -1))); if (top >= 0) path.slice(top + 1).forEach((id) => add(A.findCourse(id), String(U.recoWhy || '').replace(/\{kythi\}/g, ex))); });
    return out.slice(0, max);
  };
  A.upsell = () => {
    const U = A.UPSELL || {}, pct = Math.max(0, Math.min(100, +U.pct || 0)), C = A.COURSES || [];
    if (U.on === false || !pct || !C.some((c) => c && c.owned)) return null;
    const free = (c) => c && !c.owned;
    let c = U.course ? C.find((x) => x && x.id === U.course) : null;
    if (!free(c)) {
      c = null;
      const mine = C.filter((x) => x && x.owned), P = A.PATHS || {};
      mine.slice().sort((a, b) => (P[b.exam] || []).indexOf(b.id) - (P[a.exam] || []).indexOf(a.id)).some((m) => { const path = P[m.exam] || [], i = path.indexOf(m.id); c = path.slice(i + 1).map((id) => A.findCourse(id)).find(free) || path.map((id) => A.findCourse(id)).find(free) || null; return c; });
      if (!c) c = C.find((x) => free(x) && mine.some((m) => m.exam === x.exam)) || C.find(free) || null;
    }
    if (!c) return null;
    /* Hạn ưu đãi: ngày chung (until) hoặc số giờ tính từ lần đầu thấy */
    let end = 0;
    if (U.until && /^\d{4}-\d{2}-\d{2}$/.test(String(U.until).trim())) end = new Date(String(U.until).trim() + 'T23:59:59').getTime();
    else if (+U.hours > 0) { const st = store.get(), seen = st.upsellSeen = st.upsellSeen || {}; if (!seen[c.id]) { seen[c.id] = Date.now(); store.save(); } end = seen[c.id] + U.hours * 36e5; }
    if (end && end <= Date.now()) return null;
    const fill = (t) => String(t || '').replace(/\{khoa\}/g, A.courseName(c)).replace(/\{pct\}/g, pct);
    return { c, pct, end, price: (p) => Math.round(p * (100 - pct) / 100 / 1000) * 1000, label: fill(U.label), text: fill(U.text), btn: fill(U.btn) || 'Mua giá ưu đãi' };
  };

  /* Đồng hồ đếm ngược ưu đãi: phần tử [data-upcd="<mốc ms>"] tự chạy từng giây; hết giờ thì vẽ lại trang (thẻ ưu đãi ẩn đi) */
  A.upCountdown = (end, cls) => { if (!end) return ''; const t = A.upLeft(end); return `<span class="up-cd${cls ? ' ' + cls : ''}" role="timer" aria-label="Ưu đãi còn ${t}">${icon.clock(14)}<span>Còn</span><b data-upcd="${end}">${t}</b></span>`; };
  A.upLeft = (end) => { const s = Math.max(0, Math.floor((end - Date.now()) / 1000)), d = Math.floor(s / 86400), p = (n) => String(n).padStart(2, '0'), hms = `${p(Math.floor(s % 86400 / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; return d ? `${d} ngày ${hms}` : hms; };
  if (!window.ITTS_ADMIN) setInterval(() => { const L = document.querySelectorAll('[data-upcd]'); let gone = false; L.forEach((el) => { const e = +el.dataset.upcd; el.textContent = A.upLeft(e); if (e <= Date.now()) gone = true; }); if (gone && A.rerenderView) A.rerenderView(); }, 1000);

  /* Mỗi khóa có hạn riêng, tính từ ngày mua (6 hoặc 12 tháng), gia hạn theo từng khóa.
     Module dùng được khi còn ít nhất 1 khóa còn hạn. Dữ liệu mẫu: B1 sắp hết hạn, B2 còn dài. */
  const CID = { 'Khóa VSTEP B1': 'vstep-b1', 'Khóa VSTEP B2': 'vstep-b2' };
  A.account = () => {
    const st = store.get();
    /* Tài khoản mẫu (2 khóa đã mua) chỉ tạo khi bật "Tài khoản mẫu" trong admin › Cài đặt app › Quy tắc học. Tắt thì gỡ 2 khóa mẫu, giữ khóa học viên tự mua */
    const demo = A.rule('demoAccount') !== false;
    if (!st.account || !st.account.v2) {
      const now = d0(Date.now());
      st.account = { v2: 1, v3: 1, items: demo ? [
        { name: 'Khóa VSTEP B1', cid: 'vstep-b1', kind: 'Khóa học', at: +now - 157 * DAY, months: 6, price: 490000, demo: 1 },
        { name: 'Khóa VSTEP B2', cid: 'vstep-b2', kind: 'Khóa học', at: +now - 40 * DAY, months: 12, price: 790000, demo: 1 }
      ] : [] };
      store.save();
    }
    if (!st.account.v3) { st.account.v3 = 1; st.account.items.forEach((x, i) => { if (i < 2 && /^Khóa VSTEP B[12]$/.test(x.name) && !x.ext) x.demo = 1; }); store.save(); }
    if (!demo && st.account.items.some((x) => x.demo)) { st.account.items = st.account.items.filter((x) => !x.demo); store.save(); }
    const now = d0(Date.now());
    const items = st.account.items.slice().sort((a, b) => a.at - b.at).map((x) => {
      const end = addM(x.at, x.months + (x.ext || 0)), left = Math.max(0, Math.round((end - now) / DAY)), total = Math.round((end - x.at) / DAY);
      return Object.assign({}, x, { cid: x.cid || CID[x.name], short: x.name.replace(/^Khóa /, ''), end, left, total, pct: Math.round(left / Math.max(total, 1) * 100) });
    });
    const active = items.filter((x) => x.left > 0), last = items.reduce((m, x) => (!m || x.end > m.end ? x : m), null);
    /* end / left: ngày khóa còn hạn lâu nhất, cũng là hạn dùng module */
    return { items, active, end: last ? last.end : now, left: last ? last.left : 0, soon: items.filter((x) => x.left > 0 && x.left <= 30), expired: items.filter((x) => x.left <= 0) };
  };

  const plusSvg = (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const state = (left) => left <= 0 ? ['t-red', 'Đã hết hạn'] : left <= 30 ? ['t-amb', 'Sắp hết hạn'] : ['t-grn', 'Đang hoạt động'];

  /* Mentor theo buổi (anh chốt 10/12: 120.000đ/buổi, combo 5 buổi giảm 10%); chấm 10 bài 1-1 / Mock test = PKG-06 */
  A.MENTOR_PRICE = 120000;
  A.MENTOR = [
    { id: 'mt1', name: 'Buổi lẻ', qty: true, months: 0, sub: '120.000đ/buổi' },
    { id: 'mt5', name: 'Combo 5 buổi', price: 540000, months: 0, sub: 'Giảm 10% · gốc 600.000đ', best: true },
    { id: 'combo', name: 'Chấm 10 bài 1-1 / Mock test', price: 2000000, months: 0, sub: 'Cùng giáo viên, chấm và chữa Viết, Nói' }
  ];
  /* Mentor không giới hạn theo tháng (PKG-03, PKG-04 trong bảng sales) */
  A.MENTOR_MONTHLY = [
    { id: 'mu1', name: 'Không giới hạn 1 tháng', sub: 'Hỏi bài, chữa bài với Mentor không giới hạn', price: 500000 },
    { id: 'mu3', name: 'Không giới hạn 3 tháng', sub: '450.000đ/tháng · tiết kiệm 150.000đ', price: 1350000, best: true }
  ];
  A.mentor = () => {
    const st = store.get();
    /* Mentor mẫu chỉ có khi bật Tài khoản mẫu; tắt thì gỡ phần mẫu, giữ phần học viên tự mua */
    const demo = A.rule('demoAccount') !== false;
    if (!st.mentor) { st.mentor = demo ? { buys: [{ name: 'Combo Mentor 5 buổi', n: 5, at: +d0(Date.now() - 40 * DAY), price: 540000, demo: 1 }], used: 3, usedDemo: 3 } : { buys: [], used: 0 }; store.save(); }
    if (!st.mentor.v2) { st.mentor.v2 = 1; (st.mentor.buys || []).forEach((x) => { if (x.name === 'Combo Mentor 5 buổi' && x.price === 540000 && st.mentor.usedDemo == null) { x.demo = 1; st.mentor.usedDemo = Math.min(3, st.mentor.used || 0); } }); if (st.mentor.unl && st.mentor.unl.name === 'Mentor không giới hạn 1 tháng' && st.mentor.unl.price === 500000) st.mentor.unl.demo = 1; store.save(); }
    if (demo && !st.mentor.unl && !st.mentor.unlSeeded) { st.mentor.unl = { name: 'Mentor không giới hạn 1 tháng', at: +d0(Date.now() - 14 * DAY), months: 1, price: 500000, demo: 1 }; st.mentor.unlSeeded = 1; store.save(); }
    if (!demo && ((st.mentor.buys || []).some((x) => x.demo) || (st.mentor.unl && st.mentor.unl.demo))) { st.mentor.buys = st.mentor.buys.filter((x) => !x.demo); st.mentor.used = Math.max(0, (st.mentor.used || 0) - (st.mentor.usedDemo || 0)); st.mentor.usedDemo = 0; if (st.mentor.unl && st.mentor.unl.demo) st.mentor.unl = null; store.save(); }
    const M = st.mentor, total = M.buys.reduce((t, x) => t + x.n, 0), U = M.unl;
    const uEnd = U ? addM(U.at, U.months) : null, uLeft = uEnd ? Math.max(0, Math.round((uEnd - d0(Date.now())) / DAY)) : 0, uTotal = uEnd ? Math.round((uEnd - U.at) / DAY) : 1;
    return { buys: M.buys, used: M.used, total, left: Math.max(0, total - M.used), unl: U, uEnd, uLeft, uPct: Math.round(uLeft / uTotal * 100) };
  };

  /* Quy tắc hạn dùng module, hiện ở cửa hàng và trong module */
  A.modRuleBox = () => `<div class="mod-rule"><b>Quy tắc hạn dùng module</b><ul><li>Mua một lần, module là của bạn vĩnh viễn.</li><li>Dùng được khi bạn còn <b>ít nhất 1 khóa học còn hạn</b> (hiện mở đến <b>${A.fmtDate(A.account().end)}</b>).</li><li>Tất cả khóa hết hạn thì module tạm khóa. Gia hạn bất kỳ khóa nào là mở lại, không cần mua lại.</li></ul></div>`;
  /* Nhắc sắp hết hạn / đã hết hạn */
  A.expiryNote = () => {
    const a = A.account(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k]).length;
    if (!a.items.length) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.book(20)}</span><p>Bạn chưa mua khóa học nào. Mua một khóa để mở bài học, thời hạn tính từ ngày mua.</p><a class="btn btn-sm b-r" href="#/khoa-hoc">Xem khóa học</a></div>`;
    if (!a.active.length) return `<div class="exp-note bad"><span class="exp-ic" aria-hidden="true">${icon.lock(20)}</span><p>Tất cả khóa học của bạn đã hết hạn.${mods ? ' Các module đã mua đang tạm khóa, gia hạn bất kỳ khóa nào là mở lại, không cần mua lại.' : ''}</p><button class="btn btn-sm b-r" data-renew="${a.items[a.items.length - 1].cid}">Gia hạn</button></div>`;
    return a.soon.map((c) => `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.clock(20)}</span><p>Khóa <b>${esc(c.short)}</b> còn <b>${c.left} ngày</b> (hết hạn ${A.fmtDate(c.end)}). Gia hạn sớm để học liền mạch.${mods && a.active.length === 1 ? ' Đây là khóa còn hạn cuối cùng, hết hạn thì module cũng tạm khóa.' : ''}</p><button class="btn btn-sm b-r" data-renew="${c.cid}">Gia hạn</button></div>`).join('');
  };
  /* Khung trong trang module: dùng thử (chưa mua) hoặc tạm khóa (đã mua nhưng App hết hạn) */
  A.modBanner = (id, trialHTML) => {
    if (!A.modOwned(id)) return trialHTML;
    if (A.appActive()) return '';
    return `<div class="mod-trial exp">${icon.lock(16)}<span>Bạn đã sở hữu module này nhưng tất cả khóa học đã hết hạn (khóa cuối hết hạn ngày <b>${A.fmtDate(A.account().end)}</b>), nên phần ngoài bài thử đang tạm khóa. Gia hạn bất kỳ khóa nào để mở lại, không cần mua lại.</span><button class="btn btn-sm b-r" data-renew>Gia hạn khóa học</button></div>`;
  };

  /* Từng loại thời hạn: App · Mentor không giới hạn · Mentor theo buổi · Module */
  const limits = () => {
    const a = A.account(), M = A.mentor(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k] && A.MODULES[k]);
    return [
      ...a.items.map((c) => ({ ic: icon.book(20), name: 'Khóa ' + c.short, val: c.left > 0 ? 'Còn ' + c.left + ' ngày' : 'Đã hết hạn', sub: (c.left > 0 ? 'Hết hạn ' : 'Hết hạn từ ') + A.fmtDate(c.end), pct: c.pct, tab: 'app', warn: c.left <= 30 })),
      M.unl ? { ic: icon.chat(20), name: 'Mentor không giới hạn', val: M.uLeft > 0 ? 'Còn ' + M.uLeft + ' ngày' : 'Đã hết hạn', sub: 'Hết hạn ' + A.fmtDate(M.uEnd), pct: M.uPct, tab: 'mentor', warn: M.uLeft <= 7 } : null,
      { ic: icon.mentor(20), name: 'Mentor theo buổi', val: 'Còn ' + M.left + ' buổi', sub: 'Đã học ' + M.used + '/' + M.total + ' buổi', pct: Math.round(M.left / Math.max(M.total, 1) * 100), tab: 'mentor', warn: M.left <= 1 },
      { ic: icon.grid(20), name: 'Module', val: mods.length ? 'Đã sở hữu ' + mods.length : 'Chưa mua', sub: mods.length ? (a.left > 0 ? 'Mở khi còn ít nhất 1 khóa còn hạn' : 'Tạm khóa · gia hạn 1 khóa để mở') : 'Dùng thử miễn phí vài bài', tab: 'module', muted: !mods.length, warn: mods.length && a.left <= 0 }
    ].filter(Boolean);
  };
  const limitRow = (x) => `<div class="lim${x.warn ? ' warn' : ''}${x.muted ? ' mute' : ''}"><span class="lim-ic" aria-hidden="true">${x.ic}</span><div class="lim-tx"><small>${x.name}</small><b>${x.val}</b><span>${x.sub}</span>${x.pct != null ? `<i class="lim-bar"><i style="width:${x.pct}%"></i></i>` : ''}</div></div>`;

  /* Lưới ô thời hạn: số cột theo số ô và bề ngang khung (5 ô: 5 cột khi rộng, 3 + 2 khi vừa) để không còn một ô nằm lẻ ở hàng cuối */
  const limsGrid = () => { const L = limits(), n = L.length, w = n <= 5 ? n : n % 4 === 0 || n % 4 === 3 ? 4 : 3, m = n <= 3 ? n : n === 4 ? 2 : n <= 6 ? 3 : 4; return `<div class="lims-w"><div class="lims" style="--cols:${w};--cols-m:${m}">${L.map(limitRow).join('')}</div></div>`; };
  /* Thẻ trên Trang chủ */
  A.accountCard = () => `<section class="card pad acc-card"><div class="row acc-top"><div class="eyebrow">Thời hạn của bạn</div><button class="acc-plus" data-renew aria-label="Mua thêm: gia hạn, Mentor, Module" title="Mua thêm">${plusSvg(20)}</button></div>
      ${A.expiryNote()}${limsGrid()}</section>`;

  /* Hồ sơ: cùng các ô thời hạn + danh sách đã sở hữu, mua ở một nút duy nhất */
  A.accountTable = () => {
    const a = A.account(), M = A.mentor(), mods = store.get().modules || {};
    const own = a.items.map((x) => [x.name, 'Mua ' + A.fmtDate(x.at) + ' · ' + x.months + (x.ext ? '+' + x.ext : '') + ' tháng', (x.left > 0 ? 'Hết hạn ' : 'Đã hết hạn ') + A.fmtDate(x.end), icon.book(20), x.cid])
      .concat(M.unl ? [[M.unl.name, 'Mua ' + A.fmtDate(M.unl.at), 'Dùng đến ' + A.fmtDate(M.uEnd), icon.chat(20)]] : [])
      .concat(M.buys.map((x) => [x.name, 'Mua ' + A.fmtDate(x.at), 'Còn ' + M.left + '/' + M.total + ' buổi', icon.mentor(20)]))
      .concat(Object.keys(mods).filter((k) => mods[k] && A.MODULES[k]).map((k) => ['Module ' + A.MODULES[k].name, 'Mua ' + A.fmtDate(mods[k]), a.left > 0 ? 'Đã sở hữu · mở khi còn ≥1 khóa còn hạn' : 'Tạm khóa · gia hạn 1 khóa để mở', icon.grid(20)]));
    return `<section class="card pad stack" id="account"><div class="row"><h2 style="font-size:18px">Tài khoản của tôi</h2><button class="btn btn-sm b-r" data-renew>${plusSvg(16)} Mua thêm</button></div>
      ${A.expiryNote()}${limsGrid()}${Object.keys(mods).length ? `<p class="acc-rule">Mỗi khóa có hạn riêng, tính từ ngày mua khóa đó. Module đã mua là của bạn vĩnh viễn, dùng được khi còn ít nhất 1 khóa còn hạn.</p>` : ''}
      <div class="acc-own">${own.map((x) => `<div class="acc-item"><span class="acc-ic" aria-hidden="true">${x[3]}</span><div><b>${esc(x[0])}</b><small>${x[1]}</small></div><span class="acc-end">${x[2]}${x[4] ? `<button class="btn btn-sm b-o acc-renew" data-renew="${x[4]}">Gia hạn</button>` : ''}</span></div>`).join('')}</div></section>`;
  };

  /* Yêu cầu tư vấn (lựa chọn "Được tư vấn trước" trong hộp Mua thêm). Bản demo lưu trên trình duyệt (localStorage 'itts-consults'),
     trang quản trị đọc ở mục Yêu cầu tư vấn. Khi có máy chủ: gửi lên API thay cho localStorage. */
  const CK = 'itts-consults';
  A.consults = () => { try { const v = JSON.parse(localStorage.getItem(CK) || '[]'); return Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []; } catch (e) { return []; } };
  A.saveConsults = (L) => { try { localStorage.setItem(CK, JSON.stringify(L.slice(-300))); } catch (e) { /* bộ nhớ đầy */ } };
  A.consultCfg = () => Object.assign({}, A.CONSULT || {});
  A.consultOn = () => A.consultCfg().on !== false;

  /* Bảng mua: 3 tab tách rời, gói khuyên dùng chọn sẵn, tổng tiền và 1 nút xác nhận */
  const TABS = [['app', 'Gói app'], ['mentor', 'Mentor'], ['module', 'Module']];
  A.showShop = (tab, sel) => {
    const a = A.account();
    let cur = TABS.some((t) => t[0] === tab) ? tab : 'app', qty = 1, mmode = 'session', consult = false, errs = {};
    const CS = A.consultCfg(), pf = store.get().profile || {}, who = { name: pf.fullName || pf.name || '', phone: pf.phone || '', note: '' };
    const pickOf = { app: 'pkg05', mentor: 'mt5', month: 'mu3' };
    let ccid = (a.items.find((x) => x.cid === tab) || a.soon[0] || a.items.find((x) => x.cid === A.MAIN_COURSE) || a.items[0] || {}).cid;
    if (a.items.some((x) => x.cid === tab)) cur = 'app';
    const course = () => a.items.find((x) => x.cid === ccid);
    const modSel = new Set(cur === 'module' && sel ? [sel] : []);
    if (sel && cur !== 'module') { if (cur === 'mentor' && A.MENTOR_MONTHLY.some((m) => m.id === sel)) { mmode = 'month'; pickOf.month = sel; } else pickOf[cur] = sel; }
    const newEnd = (m) => { const c = course(); return A.fmtDate(addM(c && c.left > 0 ? c.end : d0(Date.now()), m)); };
    const opt = (o, on, type) => (on = on && !consult, `<label class="sh-opt${on ? ' on' : ''}${o.owned ? ' owned' : ''}${o.hero ? ' hero' : ''}"><input type="${type}" name="sh-${cur}" value="${o.id}" ${on ? 'checked' : ''} ${o.owned ? 'disabled' : ''}>
      <span class="sh-tx"><b>${esc(o.name)}${o.hero ? ' <i class="sh-best hot">' + esc(A.bestLabel()) + '</i>' : o.best ? ' <i class="sh-best">' + esc(A.bestLabel()) + '</i>' : ''}</b><small>${o.sub}</small></span>
      ${o.qty ? `<span class="qty"><button type="button" data-qty="-1" aria-label="Bớt 1 buổi">−</button><b>${qty}</b><button type="button" data-qty="1" aria-label="Thêm 1 buổi">+</button></span>` : ''}
      <span class="sh-price">${o.owned ? 'Đã có' : A.money(o.qty ? qty * A.MENTOR_PRICE : o.price)}</span></label>`);
    /* Lựa chọn đầu danh sách ở mọi tab: chưa chọn gói, để lại số điện thoại cho trung tâm tư vấn */
    const cOpt = () => (A.consultOn() ? `<label class="sh-opt sh-consult${consult ? ' on' : ''}"><input type="radio" name="sh-consult" value="1" ${consult ? 'checked' : ''}>
      <span class="sh-tx"><b>${esc(CS.title || 'Được tư vấn trước')}</b><small>${esc(CS.sub || '')}</small></span><span class="sh-ic" aria-hidden="true">${icon.chat(20)}</span></label>` : '');
    const topic = () => (cur === 'app' ? 'Gia hạn khóa ' + ((course() || {}).short || '') : cur === 'mentor' ? 'Gói Mentor' : 'Module');
    const cField = (k, label, attrs) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="cs-${k}">${label}</label><input id="cs-${k}" data-cs="${k}" value="${esc(who[k])}" ${attrs}>${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : ''}</div>`;
    const cForm = () => `<div class="sh-cs"><p class="sh-note">${esc(CS.intro || '')}</p><div class="form sh-cs-f">${cField('name', 'Họ và tên', 'autocomplete="name" maxlength="60"')}${cField('phone', 'Số điện thoại (Zalo)', 'type="tel" inputmode="tel" maxlength="11" autocomplete="tel" placeholder="09xx xxx xxx"')}</div>
      <div class="field"><label for="cs-note">Bạn muốn hỏi gì <span class="muted">(không bắt buộc)</span></label><textarea id="cs-note" data-cs="note" rows="2" maxlength="300" placeholder="${esc(CS.notePh || '')}">${esc(who.note)}</textarea></div>
      ${A.adminMode && A.adminMode() ? `<button type="button" class="btn btn-sm b-o skip-edit" data-dlg="edit">${icon.pen(14)} Sửa lựa chọn tư vấn</button>` : ''}</div>`;
    const cCheck = () => { errs = {}; if (who.name.trim().split(/\s+/).filter(Boolean).length < 2) errs.name = 'Điền đủ họ và tên'; if (!/^0\d{9}$/.test(who.phone.replace(/\s/g, ''))) errs.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0'; return !Object.keys(errs).length; };
    function cart() {
      if (cur === 'app') { const p = A.APP_PLANS.find((x) => x.id === pickOf.app); return p && course() && { name: p.name + (p.mentorMonths ? ' (App 6T + Mentor 3T)' : '') + ' cho khóa ' + course().short, price: p.price, months: p.months, course: course().short }; }
      if (cur === 'mentor' && mmode === 'month') { const m = A.MENTOR_MONTHLY.find((x) => x.id === pickOf.month); return m && { name: 'Mentor ' + m.name.toLowerCase(), price: m.price, months: 0 }; }
      if (cur === 'mentor') { const m = A.MENTOR.find((x) => x.id === pickOf.mentor); return m && { name: m.qty ? 'Mentor ' + qty + ' buổi' : m.id === 'combo' ? m.name : 'Mentor ' + m.name.toLowerCase(), price: m.qty ? qty * A.MENTOR_PRICE : m.price, off: m.id === 'mt5' ? 60000 : 0, months: m.months }; }
      const O = Object.values(A.MODULES).filter((m) => modSel.has(m.id) && !A.modOwned(m.id)); if (!O.length) return null;
      const sum = O.reduce((t, m) => t + m.price, 0), off = O.length >= 2 ? Math.round(sum * A.MODULE_OFF) : 0;
      return { name: O.map((m) => 'Module ' + m.name).join(' + '), price: sum - off, off, months: 0, modRule: true };
    }
    function body() {
      let list;
      if (cur === 'app') list = `<div class="sh-for"><span>Gia hạn cho khóa:</span><div class="sh-seg" role="radiogroup" aria-label="Chọn khóa gia hạn">${a.items.map((x) => `<button type="button" role="radio" data-ccid="${x.cid}" aria-checked="${x.cid === ccid}">${esc(x.short)}<small>${x.left > 0 ? 'còn ' + x.left + ' ngày' : 'hết hạn'}</small></button>`).join('')}</div></div>` + A.APP_PLANS.map((p) => opt(p, pickOf.app === p.id, 'radio')).join('') + `<p class="sh-note">Mỗi khóa có hạn riêng. Gói gia hạn chỉ cộng thời gian cho khóa bạn chọn.</p>`;
      else if (cur === 'mentor' && mmode === 'month') list = A.MENTOR_MONTHLY.map((m) => opt(m, pickOf.month === m.id, 'radio')).join('') + `<p class="sh-note">Muốn có cả App + Mentor? Xem <b>Combo Toàn diện</b> ở tab Gói app.</p>`;
      else if (cur === 'mentor') list = A.MENTOR.map((m) => opt(m, pickOf.mentor === m.id, 'radio')).join('') + `<p class="sh-note">Bạn đang còn ${A.mentor().left} buổi Mentor.</p>`;
      else list = Object.values(A.MODULES).map((m) => opt({ id: m.id, name: m.name, sub: 'Mua một lần, sở hữu vĩnh viễn', price: m.price, owned: A.modOwned(m.id) }, modSel.has(m.id), 'checkbox')).join('') + `<p class="sh-note">Mua từ 2 module giảm 10% tổng.</p>${A.modRuleBox()}`;
      const c = cart();
      list = cOpt() + list;
      if (consult) return `<div class="sh-list">${list}</div>${cForm()}`;
      const seg = cur === 'mentor' ? `<div class="sh-seg" role="radiogroup" aria-label="Cách mua Mentor">${[['session', 'Theo buổi'], ['month', 'Theo tháng']].map((x) => `<button type="button" role="radio" data-mmode="${x[0]}" aria-checked="${mmode === x[0]}">${x[1]}</button>`).join('')}</div>` : '';
      return `${seg}<div class="sh-list">${list}</div><div class="sh-cart">${c ? `<div><span>${esc(c.name)}</span>${c.off ? `<small class="sh-off">Đã giảm ${A.money(c.off)}</small>` : ''}${c.months ? `<small>Hạn mới của khóa ${esc(c.course || '')}: <b>${newEnd(c.months)}</b></small>` : c.modRule ? `<small>Sở hữu vĩnh viễn · mở khi còn ít nhất 1 khóa còn hạn</small>` : ''}</div><b>${A.money(c.price)}</b>` : '<div><span class="muted">Chọn một mục để tiếp tục</span></div>'}</div>`;
    }
    const paint = () => {
      const el = document.getElementById('shop-body'); if (!el) return;
      el.innerHTML = body();
      document.querySelectorAll('[data-shoptab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.shoptab === cur));
      const ok = document.querySelector('.dlg [data-dlg="1"]'), c = cart();
      if (ok) { ok.disabled = !consult && !c; ok.textContent = consult ? CS.ok || 'Gửi yêu cầu tư vấn' : c ? 'Thanh toán · ' + A.money(c.price) : 'Thanh toán'; }
    };
    const onChange = (e) => {
      const n = e.target.name; if (!n || n.indexOf('sh-') !== 0) return;
      if (n === 'sh-consult') { consult = true; errs = {}; return paint(); }
      consult = false;
      if (cur === 'module') { if (e.target.checked) modSel.add(e.target.value); else modSel.delete(e.target.value); } else pickOf[cur === 'mentor' && mmode === 'month' ? 'month' : cur] = e.target.value;
      paint();
    };
    const onInput = (e) => { const k = e.target.dataset && e.target.dataset.cs; if (!k) return; who[k] = e.target.value; if (errs[k]) { delete errs[k]; const f = e.target.closest('.field'); f.classList.remove('er-bad'); const m = f.querySelector('.er-err'); if (m) m.remove(); } };
    const onClick = (e) => {
      const go = consult && e.target.closest && e.target.closest('.dlg [data-dlg="1"]');
      if (go && !cCheck()) { e.preventDefault(); e.stopPropagation(); paint(); const f = document.querySelector('.sh-cs .er-bad input'); if (f) f.focus(); return; }
      const q = e.target.closest && e.target.closest('[data-qty]');
      if (q) { e.preventDefault(); e.stopPropagation(); qty = Math.max(1, Math.min(20, qty + +q.dataset.qty)); pickOf.mentor = 'mt1'; return paint(); }
      const cc = e.target.closest && e.target.closest('[data-ccid]');
      if (cc) { e.preventDefault(); e.stopPropagation(); ccid = cc.dataset.ccid; return paint(); }
      const mm = e.target.closest && e.target.closest('[data-mmode]');
      if (mm) { e.preventDefault(); e.stopPropagation(); mmode = mm.dataset.mmode; return paint(); }
      const b = e.target.closest && e.target.closest('[data-shoptab]');
      if (b) { e.stopPropagation(); cur = b.dataset.shoptab; paint(); }
    };
    document.addEventListener('change', onChange); document.addEventListener('click', onClick, true); document.addEventListener('input', onInput);
    const html = `<div class="shop-tabs" role="tablist" aria-label="Loại sản phẩm">${TABS.map((t) => `<button role="tab" data-shoptab="${t[0]}" aria-selected="${t[0] === cur}">${t[1]}</button>`).join('')}</div><div id="shop-body" role="tabpanel">${body()}</div>`;
    function sendConsult() {
      const ph = who.phone.replace(/\s/g, ''), nm = who.name.trim();
      const L = A.consults(); L.push({ id: 'tv' + Date.now().toString(36), at: Date.now(), name: nm, phone: ph, note: who.note.trim(), topic: topic(), tab: cur, status: 'new' }); A.saveConsults(L);
      const P = store.get().profile; if (!P.fullName) P.fullName = nm; if (!P.phone) P.phone = ph; store.save();
      return A.dialog({ cls: 'dlg-sm', art: A.cam ? A.cam('win', 72) : '', title: esc(CS.doneTitle || 'Đã gửi yêu cầu tư vấn'), html: `<p class="muted">${esc(CS.doneText || '')}</p>`, ok: 'Đã hiểu' });
    }
    const p = A.dialog({ cls: 'dlg-shop', title: 'Mua thêm', art: `<div class="cb-badge">${a.active.length}/${a.items.length} khóa còn hạn</div>`, html, ok: 'Thanh toán' });
    setTimeout(paint, 0);
    return p.then((ok) => {
      document.removeEventListener('change', onChange); document.removeEventListener('click', onClick, true); document.removeEventListener('input', onInput);
      if (ok === 'edit') { if (A.adminEdit) A.adminEdit('#/tu-van-truoc'); return; }
      if (ok && consult) return sendConsult();
      const c = cart();
      if (ok && c) A.checkout(cur === 'app' ? { cid: ccid, plan: pickOf.app }
        : cur === 'mentor' ? (mmode === 'month' ? { mentor: pickOf.month } : pickOf.mentor === 'combo' ? { grade: true } : { mentor: pickOf.mentor, qty })
          : { mods: [...modSel].filter((id) => !A.modOwned(id)) });
    });
  };
  /* Gợi ý gói Mentor sau khi học viên ghi câu hỏi cho giáo viên (Tự đánh giá cuối buổi, nút Hỏi giáo viên trong bài).
     Chưa có Mentor không giới hạn còn hạn: mời chọn gói. Đang có: xác nhận câu hỏi đã gửi Mentor.
     Mỗi ngày hiện tối đa 1 lần; các lần sau chỉ báo nhanh. */
  A.mentorUpsell = (n) => {
    const st = store.get(), today = d0(Date.now()).getTime(), M = A.mentor(), on = M.unl && M.uLeft > 0;
    if (st.mentorAskDay === today) return false;
    st.mentorAskDay = today; store.save();
    let pick = 'mu3';
    const opts = A.MENTOR_MONTHLY.concat(A.MENTOR.filter((m) => m.id === 'mt5'));
    const row = (o) => `<label class="sh-opt${pick === o.id ? ' on' : ''}"><input type="radio" name="mup" value="${o.id}" ${pick === o.id ? 'checked' : ''}><span class="sh-tx"><b>${esc('Mentor ' + o.name.toLowerCase())}${o.best && o.id !== 'mt5' ? ' <i class="sh-best">' + esc(A.bestLabel()) + '</i>' : ''}</b><small>${o.sub}</small></span><span class="sh-price">${A.money(o.price)}</span></label>`;
    const onCh = (e) => { if (e.target.name !== 'mup') return; pick = e.target.value; document.querySelectorAll('.mup-list .sh-opt').forEach((l) => l.classList.toggle('on', l.querySelector('input').value === pick)); };
    document.addEventListener('change', onCh);
    const q = n ? `<b>${n} câu hỏi</b> của bạn` : 'Câu hỏi của bạn';
    const html = on
      ? `<div class="mup-ok">${icon.check(16)} ${q} đã được gửi cho Mentor. Bạn đang có Mentor không giới hạn, còn <b>${M.uLeft} ngày</b> (đến ${A.fmtDate(M.uEnd)}).</div><p class="cb-sub">Muốn Mentor đồng hành lâu hơn? Gia hạn sớm để không bị gián đoạn.</p><div class="sh-list mup-list">${opts.map(row).join('')}</div>`
      : `<p class="cb-sub">${q} đã được lưu. Mentor sẽ giải đáp từng câu khi bạn có gói Mentor: hỏi bài, chữa bài Viết và Nói, theo sát lộ trình của bạn.</p><div class="sh-list mup-list">${opts.map(row).join('')}</div><p class="sh-note">Gói Mentor theo tháng hỏi không giới hạn. Có thể xem thêm gói khác ở bước sau.</p>`;
    return A.dialog({ cls: 'dlg-shop dlg-mup', art: `<div class="mup-head">${A.cam ? A.cam(on ? 'win' : 'hi', 64) : ''}<div class="cb-badge">${icon.chat(14)} Mentor đồng hành</div></div>`, title: on ? 'Đã gửi câu hỏi cho Mentor' : 'Để được hỗ trợ tốt hơn, hãy chọn đồng hành cùng Mentor', html, ok: on ? 'Gia hạn Mentor' : 'Chọn gói Mentor', cancel: on ? 'Đóng' : 'Để sau' })
      .then((ok) => { document.removeEventListener('change', onCh); if (ok) A.showShop('mentor', pick); return true; });
  };
  A.showRenew = () => A.showShop('app');
  A.appActive = () => A.account().left > 0;
  A.showModule = (id) => (A.modOwned(id) && !A.appActive() ? A.showShop('app') : A.showShop('module', id));
  A.showCombo = () => A.showShop('mentor', 'combo');
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-renew],[data-shop]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showShop(b.dataset.shop || b.dataset.renew || 'app'); } }, true);
})(window.App);
