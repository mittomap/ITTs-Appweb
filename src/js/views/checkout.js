/* Trang thanh toán: mọi nút mua (thẻ khóa, trang khóa, bảng Mua thêm, Module, gợi ý Mentor) đều dẫn về đây.
   Link: #/thanh-toan/<mã khóa> (mua hoặc gia hạn khóa), #/thanh-toan (Mentor, Module, chấm bài), #/thanh-toan/don-hang/<mã đơn> (biên nhận).
   Một màn hình (gói từng khóa, thêm Mentor thu gọn, người mua = tài khoản Hồ sơ, mã giới thiệu, phương thức, 1 nút) › màn QR › biên nhận. Mã giới thiệu (A.PROMOS, sửa trong admin: Bán hàng › Mã giới thiệu) giảm tiền;
   tổng 0đ thì bỏ bước thanh toán. Trả tiền bằng chuyển khoản QR vào tài khoản trung tâm (A.PAYMENT), không còn thanh toán mô phỏng (anh 28/12/2026).
   Trung tâm xác nhận đã nhận tiền: mở khóa, đặt hạn dùng, lưu đơn vào S.orders (Hồ sơ › Lịch sử mua). */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon, store } = A;
  const DAY = 864e5, KEY = 'itts-checkout';
  const d0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const term = (cid, bundle, m) => { const I = A.termInfo(cid, bundle, +d0(Date.now())); return Object.assign({ end: addM(I.start, m) }, I); }; /* hạn của gói mua mới: từ hôm nay, hoặc từ ngày khóa mở đủ bài */
  const addM = (d, m) => A.moAdd(d, m); /* hạn gói học: goal-calc.js (tháng lịch, không ngắn hơn 30,44 ngày) */

  /* Khóa đã mua qua trang thanh toán: ghi trong S.ownedCourses, áp lên A.COURSES (kể cả sau khi admin áp nội dung mới) */
  /* Tắt tài khoản mẫu trong admin: cờ owned trong dữ liệu khóa (chỉ dành cho tài khoản mẫu) bị bỏ, chỉ khóa tự mua mới là đã sở hữu */
  /* c.owned: khóa tự mua (ownedCourses, đơn thật) + khóa mẫu theo kỳ thi tài khoản mẫu đang sở hữu (A.demoOwn: demo tự chọn, admin đủ mọi kỳ thi; RULES.demoAll tắt thì chỉ VSTEP B1, B2) */
  const applyOwned = () => { const mine = store.get().ownedCourses || [], demo = A.rule('demoAccount') !== false, own = demo && A.demoOwn ? A.demoOwn() : [], all = A.rule('demoAll') !== false || (A.auth && A.auth.who === 'demo'), its = A.account().items;
    (A.COURSES || []).forEach((c) => { if (!c) return; const ex = c.exam; c.owned = !A.examOff(ex) /* kỳ thi đang ẩn: coi như chưa có, dữ liệu giữ nguyên */ && (mine.includes(c.id) || its.some((x) => (x.cid === c.id || (c.altOf === x.cid && A.startThay && (A.startThay(x.cid) === c.id || (A.moTheoGoc && A.moTheoGoc(x, c.id))))) && !x.demo) || (own.includes(ex) && (all ? (A.PATHS[ex] || []).includes(c.id) || (!!c.altOf && (A.PATHS[ex] || []).includes(c.altOf) && its.some((x) => x.cid === c.id)) /* Cấp tốc không nằm trong PATHS nhưng đi kèm gói (account.js): tài khoản mẫu cũng phải thấy bài (anh 30/12/2026) */ : /^vstep-b[12](?:ft|ct)?$/.test(c.id)))); }); };
  applyOwned(); A.applyOwned = applyOwned; /* gọi lại khi đổi công tắc kỳ thi hay RULES.demoAll mà không tải lại trang (bài kiểm) */
  /* Tài khoản mẫu (bản demo chưa có đăng nhập): có sẵn họ tên, điện thoại, email để trang thanh toán hiện "Mua bằng tài khoản" */
  (() => { const P = store.get().profile; if (!P.contactSeed && A.rule('demoAccount') !== false) { P.contactSeed = 1; const W = A.demoWho ? A.demoWho() : { fullName: 'Nguyễn Minh Anh', phone: '0901234567', email: 'minhanh.demo@example.com' }; if (!P.fullName) P.fullName = W.fullName; if (!P.phone) P.phone = W.phone; if (!P.email) P.email = W.email; store.save(); } })();
  const ac = A.applyContent; if (ac) A.applyContent = (src) => { ac(src); applyOwned(); };

  A.url.checkout = (cid) => '#/thanh-toan' + (cid ? '/' + cid : '');
  A.url.order = (id) => '#/thanh-toan/don-hang/' + id;
  /* Bán theo tháng là bán cả gói của kỳ thi: link thanh toán của khóa ngoài lộ trình (lớp cấp tốc cũ) tính như chặng đầu, không để thanh kéo có giá mà đơn 0đ */
  const trongGoi = (c) => { const L = A.monthsOn && A.monthsOn() && A.pathOf ? A.pathOf(c.exam) : []; return !L.length || L.includes(c.id) ? c.id : L[0]; };
  const P0 = (cid) => (A.monthsOn && A.monthsOn() ? 'mo:' + Math.max(1, Math.round((A.moNeed && cid ? A.moSug(A.moNeed((A.findCourse(cid) || {}).exam)) : 0) || +(A.GOAL || {}).mStart || 1)) : ((A.APP_PLANS || []).find((p) => p.id === 'pkg01') || (A.APP_PLANS || [])[0] || {}).id); /* bán theo tháng: chọn sẵn số tháng gợi ý theo lộ trình đã tư vấn (A.moNeed), chưa tư vấn thì GOAL.mStart (1 tháng) */
  /* Mở trang thanh toán với đơn chọn sẵn: { cid, plan } (1 khóa) hoặc { items: [{cid, plan}], fromCart }, kèm { mentor, qty, grade, mods } */
  /* Đơn đang chọn dở (vòng chấm 1: bỏ ngang Thanh toán rồi mở lại thì giỏ trống): giữ trong dữ liệu tài khoản 30 ngày, giỏ hàng trống thì mời làm tiếp */
  const putDraft = (c) => { const st = store.get(); if (c && (c.items || []).length) st.coDraft = { items: c.items.map((x) => ({ cid: x.cid, plan: x.plan })), route: c.route, mentor: c.mentor || '', qty: c.qty || 1, mods: c.mods || [], at: Date.now() }; else delete st.coDraft; store.save(); };
  const draftAdd = (D) => ({ mentor: D.mentor || '', qty: D.qty || 1, mods: D.mods || [] }); /* phần mua thêm của đơn dở: gói Mentor, module */
  const getDraft = () => { const d = store.get().coDraft; return d && d.route && (d.items || []).length && Date.now() - (+d.at || 0) < 30 * 864e5 && d.items.every((x) => A.findCourse(x.cid)) ? d : null; };
  /* Đơn chỉ gồm suất tài trợ và còn 0đ */
  const voucher0 = (S) => (S.items || []).some((x) => /^afi:/.test(x.plan || '')) && A.orderCalc(Object.assign({ mentor: '', qty: 1, mods: [] }, S)).total <= 0;
  const tenDon = (O) => O.lines.map((x) => A.lowF(x.name) + (x.course && !x.name.toLowerCase().includes(x.course.toLowerCase()) ? ' ' + x.course : '') + (x.ky ? ' ' + x.ky : '')).join(', ');
  /* Tạm tắt mua trên app (A.muaOn): thay cho đơn hàng, nhắn tư vấn viên qua Zalo kèm gói đang chọn. ke: câu kể thêm (lộ trình khách vừa trả lời) */
  A.muaHoi = (S, ke) => {
    const O = A.orderCalc(Object.assign({ items: [], mentor: '', qty: 1, mods: [] }, S || {})), ten = tenDon(O), P = store.get().profile || {}, X = A.uiTx, vou = ((S && S.items) || []).map((x) => (/^afi:(.+)/.exec(x.plan || '') || [])[1]).find(Boolean);
    A.zaloGo(ten ? 'đăng ký ' + ten : 'đăng ký học', (ke || []).concat(O.total > 0 ? X('zoSum', { tien: A.money(O.total) }) : '', vou ? X('tvVou', { ma: vou }) : '', accTx(P.fullName, P.phone)), 'app', { ask: ten ? X('tvAsk', { goi: ten }) : X('tvAsk0'), end: X('tvEnd') });
  };
  A.checkout = (cart) => {
    const c = Object.assign({}, cart || {});
    /* Bán theo tháng: mọi nút mua một khóa (Mua ngay, giỏ, gói Khóa lẻ / Trọn bộ cũ) đưa sang trang chọn lộ trình của kỳ thi đó; chỉ gói 'mo:N' và suất tài trợ 'afi:' vào thẳng thanh toán */
    if (A.monthsOn && A.monthsOn() && A.url.goal) { const its = c.items || (c.cid ? [{ cid: c.cid, plan: c.plan || '' }] : []), bad = its.find((x) => !/^(mo|afi):/.test(x.plan || '')); if (bad) { A.loc.hash = A.url.goal((A.findCourse(bad.cid) || {}).exam); return; } }
    c.items = (c.items || (c.cid ? [{ cid: c.cid, plan: c.plan || '' }] : [])).map((x) => ({ cid: x.cid, plan: x.plan || P0(x.cid) }));
    /* Đang tắt mua trên app: mở khung nhắn tư vấn viên kèm gói đang chọn. Voucher còn 0đ thì vẫn vào xác nhận để mở khóa */
    if (!A.muaOn() && !voucher0(c)) return A.muaHoi(c);
    const one = c.items.length === 1 && !c.fromCart ? c.items[0].cid : '';
    c.route = A.url.checkout(one); c.who = (A.auth && A.auth.who) || ''; delete c.cid; delete c.plan;
    try { sessionStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* bỏ qua */ }
    putDraft(c);
    if (A.loc.hash === c.route && A.reroute) A.reroute(); else A.loc.hash = c.route;
  };

  /* Giỏ hàng: S.cart = [{ cid, plan }], lưu trên máy. Nút data-addcart="<mã khóa>" ở thẻ khóa, trang khóa; biểu tượng giỏ trên thanh trên cùng */
  A.url.cart = () => '#/gio-hang';
  /* Khách thấy tab tên Học phí, học viên thấy tab Khóa học: nút quay lại gọi đúng tên tab (vòng chấm 6) */
  A.shopName = () => (A.auth && A.auth.guest ? A.uiTx('gNavFee') : 'Khóa học');
  const cartL = () => { const st = store.get(); if (A.monthsOn && A.monthsOn()) st.cart = []; /* giỏ khóa lẻ từ trước khi bán theo tháng: không còn mua được */ st.cart = (st.cart || []).filter((x) => x && A.findCourse(x.cid) && !A.findCourse(x.cid).owned); return st.cart; };
  /* Mỗi kỳ thi chỉ một Trọn bộ trong một đơn: chọn Trọn bộ cho một khóa thì các khóa cùng kỳ thi đang chọn Trọn bộ khác đổi theo, có báo */
  const syncBundle = (list, cid, plan) => {
    const P = A.planOf(plan, (A.findCourse(cid) || {}).exam), c = A.findCourse(cid); if (!P || !P.bundle || !c) return;
    const other = list.filter((x) => x.cid !== cid && (A.findCourse(x.cid) || {}).exam === c.exam && x.plan !== plan && ((A.APP_PLANS || []).find((p) => p.id === x.plan) || {}).bundle);
    if (!other.length) return; other.forEach((x) => { x.plan = plan; });
    A.toast(String((A.UI_TEXT || {}).bundleSwap || 'Mỗi kỳ thi chỉ chọn được một gói cả lộ trình, nên app đã đổi các khóa {kythi} trong giỏ sang {goi}.').replace(/\{kythi\}/g, c.exam).replace(/\{goi\}/g, A.planName(P, c.exam)));
  };
  A.cart = {
    items: cartL,
    count: () => cartL().length,
    has: (cid) => cartL().some((x) => x.cid === cid),
    add(cid, plan) { const L = cartL(); if (!L.some((x) => x.cid === cid)) L.push({ cid, plan: plan || P0(cid) }); store.save(); },
    remove(cid) { store.get().cart = cartL().filter((x) => x.cid !== cid); store.save(); },
    setPlan(cid, plan) { const L = cartL(), x = L.find((y) => y.cid === cid); if (x) { x.plan = plan; syncBundle(L, cid, plan); store.save(); } }
  };
  A.cartBtn = (c, small) => !A.muaOn() || A.monthsOn && A.monthsOn() ? '' /* bán theo tháng: không bỏ giỏ từng khóa */ : A.cart.has(c.id)
    ? `<a class="btn ${small ? 'btn-sm ' : ''}b-o co-incart text-grnI" href="${A.url.cart()}" data-gocart>${icon.check(16)} Trong giỏ</a>`
    : `<button type="button" class="btn ${small ? 'btn-sm ' : ''}b-o" data-addcart="${c.id}" aria-label="Thêm ${esc(A.courseName(c))} vào giỏ">${icon.cart(16)} Thêm vào giỏ</button>`;
  document.addEventListener('click', (e) => {
    const g = e.target.closest && e.target.closest('[data-gocart]'); if (g) { e.preventDefault(); e.stopPropagation(); A.loc.hash = A.url.cart(); return; }
    const b = e.target.closest && e.target.closest('[data-addcart]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const c = A.findCourse(b.dataset.addcart); if (!c) return;
    A.cart.add(c.id); A.toast(`Đã thêm ${A.courseName(c)} vào giỏ (${A.cart.count()} khóa)`); if (A.rerenderView) A.rerenderView();
  }, true);
  /* Nút mua khóa ở mọi chỗ: data-checkout="<mã khóa>" */
  document.addEventListener('click', (e) => { const b = e.target.closest && !e.target.closest('[data-admat]') && e.target.closest('[data-checkout]'); if (b) { e.preventDefault(); e.stopPropagation(); A.checkout({ cid: b.dataset.checkout, plan: b.dataset.plan || '' }); } }, true);

  /* Cách thanh toán, tài khoản nhận tiền, thời gian giữ đơn: admin › Bán hàng › Thanh toán (A.PAYMENT ở src/js/data/settings.js) */
  const PAY = () => A.payMethods().map((p) => Object.assign({}, p, { ic: icon[p.ic] ? p.ic : 'card', short: p.short || p.name || p.id, name: p.name || p.short || p.id, sub: p.sub || '' }));
  const REF = (oid) => (String(A.payInfo().refPrefix || '').trim() || 'TT') + ' ' + oid;
  /* Chuyển khoản thật qua VietQR (anh chốt 22/12/2026): đủ Mã ngân hàng + Số tài khoản + máy chủ (A.afi.api, chung máy chủ Hỏi Mentor) và không tắt "Nhận tiền thật"
     thì QR quét được, đơn gửi về máy chủ (scripts/apps-script/order.gs), nhân viên bấm Đã nhận tiền ở admin › Việc cần xử lý › Đơn chuyển khoản, app tự mở quyền lợi.
     Thiếu một trong các thứ đó: nút mua mời khách nhắn tư vấn viên kèm đơn đang chọn. Trình duyệt tự động (bài kiểm, chụp ảnh) không được tạo đơn trên máy chủ thật: chỉ gọi máy chủ giả, hoặc khi đặt window.ITTS_TK_THU */
  const ACCT = () => String(A.payInfo().accountNo || '').replace(/\s+/g, '');
  const ordApi = () => { const u = A.afi && A.afi.api ? A.afi.api() : ''; return navigator.webdriver && !window.ITTS_TK_THU && /script\.google\.com/.test(u) ? '' : u; };
  A.payLive = (pay) => { const B = A.payInfo(); return A.muaOn() && B.qrLive !== false && (pay || 'bank') === 'bank' && /^[A-Za-z0-9]{2,12}$/.test(String(B.bankCode || '').trim()) && /^\d{6,20}$/.test(ACCT()) && !!ordApi(); };
  const qrUrl = (total, ref) => { const B = A.payInfo(); return 'https://img.vietqr.io/image/' + encodeURIComponent(String(B.bankCode).trim()) + '-' + ACCT() + '-compact2.png?amount=' + Math.round(total) + '&addInfo=' + encodeURIComponent(ref) + '&accountName=' + encodeURIComponent(String(B.accountName || '').trim()); };
  const ordSend = (act, p) => {
    const u = ordApi(); if (!u) return Promise.resolve({ ok: false, error: 'net' });
    const body = new URLSearchParams({ action: 'mentor_ord_' + act }); Object.keys(p).forEach((k) => body.set(k, String(p[k] == null ? '' : p[k])));
    /* quá 45 giây coi như mất mạng: không có mốc này thì một lần hỏi bị treo là app thôi hỏi đơn, không tự mở khóa tới khi tải lại trang */
    return fetch(u, { method: 'POST', body, signal: window.AbortSignal && AbortSignal.timeout ? AbortSignal.timeout(45000) : undefined }).then((r) => r.json()).catch(() => ({ ok: false, error: 'net' }));
  };
  /* Đơn đang chờ trung tâm xác nhận, lưu trên máy (kể cả khi đóng trang): [{ oid, tok, at, snap }] */
  const WK = 'itts-ord-wait';
  const waits = () => { try { const L = JSON.parse(localStorage.getItem(WK) || '[]'); return Array.isArray(L) ? L.filter((x) => x && x.oid && x.tok && Date.now() - (+x.at || 0) < 30 * 864e5 && !(x.off && Date.now() - x.off > 7 * 864e5)) : []; } catch (e) { return []; } };
  const putWaits = (L) => { try { localStorage.setItem(WK, JSON.stringify(L.slice(-10))); } catch (e) { /* bỏ qua */ } };
  A.ordWaits = waits;
  /* Đơn đã hủy (trung tâm hủy, hoặc học viên đổi sang đơn khác: w.off) vẫn giữ 7 ngày và hỏi thưa: nhân viên hủy nhầm rồi mở lại, xác nhận thì app vẫn tự mở khóa */
  const liveW = () => waits().filter((w) => !w.off);
  /* Hỏi máy chủ các đơn đang chờ; đơn đã được xác nhận thì mở lại trang thanh toán của đơn đó để ghi đơn, mở quyền lợi (A.views.checkout: S.autoFinish) */
  let polling = false, held = '';
  /* Đang làm bài, đang gọi Mentor: không kéo học viên sang biên nhận, xong bài mới mở */
  const inWork = () => /\/buoi-\d+/.test(A.loc.hash) || !!(A.guardMsg && A.guardMsg());
  const pollWaits = () => {
    if (polling || window.ITTS_ADMIN || !waits().length || !ordApi()) return; polling = true;
    Promise.all(waits().map((w) => ordSend('get', { id: w.oid, tok: w.tok }).then((r) => [w, r]))).then((R) => {
      polling = false;
      const L = waits(); let go = null;
      let turn = false;
      R.forEach(([w, r]) => {
        const i = L.findIndex((x) => x.oid === w.oid), st = r.ok && r.o ? r.o.st : ''; if (i < 0) return;
        /* Đơn treo (vòng chấm 1): mở QR mà chưa báo đã chuyển quá 1 ngày, hoặc gói trong đơn đã mở bằng đường khác (mã 0đ, đơn khác): hủy, không để "Đang chờ" mãi */
        { const got = r.ok && r.o ? +r.o.got || 0 : -1; if (got >= 0 && got !== (+L[i].got || 0)) { L[i].got = got; L[i].gotAt = Date.now(); turn = true; } }
        { const y = r.ok && r.o && r.o.canceled ? String(r.o.why || '') : '', h = r.ok && r.o && r.o.canceled ? +r.o.refunded || 0 : 0; if (r.ok && (y !== (L[i].why || '') || h !== (+L[i].back || 0))) { L[i].why = y; L[i].back = h; turn = true; } } /* đơn hủy: lý do, số tiền trung tâm đã hoàn */ /* chuyển thiếu: nhân viên ghi số đã nhận */
        const own = (w.cids || []).length && w.cids.every((c) => (A.findCourse(c) || {}).owned);
        if (st === 'wait' && !L[i].off && ((!w.said && Date.now() - (+w.at || 0) > 864e5) || own)) { ordSend('drop', { id: w.oid, tok: w.tok }); L.splice(i, 1); turn = true; return; }
        if (st === 'paid' && !go) go = Object.assign({}, w, { paidTotal: +r.o.total || 0 });
        else if (st === 'off' && !L[i].off) { L[i].off = Date.now(); turn = true; A.toast('Đơn ' + w.oid + ' đã được hủy. Cần hỗ trợ, bạn liên hệ trung tâm nhé.', { type: 'warn' }); }
        else if (st === 'wait' && L[i].off) { delete L[i].off; delete L[i].hid; turn = true; }
        else if (!r.ok && r.error === 'id') L.splice(i, 1);
      });
      putWaits(L);
      if (go && inWork()) { if (held !== go.oid) { held = go.oid; A.toast(String((A.UI_TEXT || {}).ordPaidHold || 'Trung tâm đã xác nhận đơn {ma}. Rời bài này là app mở khóa cho bạn.').replace('{ma}', go.oid)); } return; }
      if (turn && !go && (/^#\/(thanh-toan|gio-hang)/.test(A.loc.hash) || document.querySelector('.od-w')) && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName) && A.rerenderView) A.rerenderView();
      if (go) { try { sessionStorage.setItem(KEY, JSON.stringify(Object.assign({}, go.snap, { autoFinish: go.oid, paidTotal: go.paidTotal }))); } catch (e) { /* bỏ qua */ } if (A.loc.hash === go.snap.route && A.reroute) A.reroute(); else A.loc.hash = go.snap.route; }
    });
  };
  A.ordPoll = pollWaits;
  /* Thẻ đơn (chờ xác nhận, còn thiếu tiền, đã hủy) ở mọi trang là một kiểu: A.ordCard (views/hub.js) */
  A.ordWaitCard = () => (A.ordCard ? A.ordCard() : '');
  /* Đơn trung tâm đã hủy: thẻ ở Trang chủ nằm lại tới khi học viên bấm Đóng */
  A.ordOffs = () => waits().filter((w) => w.off && (w.said || +w.got > 0 || +w.back > 0) && !w.hid);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-ordhid]'); if (!b) return; e.preventDefault(); const L = waits(); L.forEach((w) => { if (w.oid === b.dataset.ordhid) w.hid = 1; }); putWaits(L); if (A.rerenderView) A.rerenderView(); });
  /* Một câu duy nhất về lúc trung tâm xác nhận đơn, dùng ở mọi thẻ và màn chuyển khoản */
  A.ordWhen = () => { const h = A.contact().hours; return A.uiTx('ordSaidS') + (h ? ' ' + A.uiTx('ordHours', { gio: h }) : ''); };
  /* Đơn hủy: lý do nhân viên ghi, số tiền đã hoàn (máy chủ trả) */
  A.ordOffMore = (w) => (w.why ? ' ' + A.uiTx('ordOffWhy', { lydo: String(w.why).replace(/[.\s]+$/, '') }) : '') + (+w.back > 0 ? ' ' + A.uiTx('ordOffBack', { tien: A.money(w.back) }) : +w.got > 0 ? ' ' + A.uiTx('ordOffGot', { tien: A.money(w.got) }) : '');
  A.ordWaitOpen = (oid) => { const w = waits().find((x) => x.oid === oid); if (!w || !w.snap) return; try { sessionStorage.setItem(KEY, JSON.stringify(w.snap)); } catch (e) { /* bỏ qua */ } if (A.loc.hash === w.snap.route && A.reroute) A.reroute(); else A.loc.hash = w.snap.route; };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-ordwait]'); if (b) { e.preventDefault(); A.ordWaitOpen(b.dataset.ordwait); } });
  /* Nhắn trung tâm về một đơn: tin soạn sẵn có mã đơn, số tiền, giờ báo đã chuyển */
  const accTx = (n, p) => { n = String(n || '').trim(); p = String(p || '').trim(); return n && p ? A.uiTx('zoAcc', { ten: n, sdt: p }) : n ? A.uiTx('zoAccN', { ten: n }) : p ? A.uiTx('forgotLine', { sdt: p }) : ''; };
  A.ordZalo = (oid) => { const w = waits().find((x) => x.oid === oid) || {}, B = (A.store.get().profile || {}); const t = w.said ? new Date(w.said) : null;
    const X = A.uiTx, at = t ? t.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ngày ' + [t.getDate(), t.getMonth() + 1].map((n) => String(n).padStart(2, '0')).join('/') : '', tien = w.tot ? A.money(w.tot) : '';
    A.zaloGo('đơn ' + oid, [w.what ? X('zoWhat', { goi: A.lowF(w.what) }) : '', !t && tien ? '+' + X('zoTot', { tien }) : '', w.got > 0 && w.got < w.tot ? X('zoGot', { tien: A.money(w.got) }) : '', w.off ? X('zoOff') : '', accTx(B.fullName, B.phone)], 'app', { ask: t ? X(tien ? 'zoSaid' : 'zoSaid0', { tien, ma: oid, gio: at }) : '', end: X('zmCheck') }); };
  /* Lưu ảnh QR (vòng chấm 1: trên điện thoại cần lưu ảnh rồi mở app ngân hàng chọn ảnh): tải về được thì lưu, không thì mở ảnh ở thẻ mới để nhấn giữ lưu */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-qrsave]'); if (!b) return; e.preventDefault(); const u = b.dataset.qrsave, nm = b.dataset.qrname || 'QR.png';
    fetch(u).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((bl) => { const a = document.createElement('a'), h = URL.createObjectURL(bl); a.href = h; a.download = nm; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(h), 4000); A.toast((A.UI_TEXT || {}).coQrSaved || 'Đã lưu ảnh QR. Bạn mở app ngân hàng, chọn Quét QR rồi chọn ảnh này.'); }).catch(() => { window.open(u, '_blank', 'noopener'); }); });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-ordzalo]'); if (b) { e.preventDefault(); A.ordZalo(b.dataset.ordzalo); } });
  /* Nhịp hỏi giãn dần theo tuổi đơn mới nhất (đỡ tải máy chủ): dưới 10 phút 8 giây, dưới 1 giờ 30 giây, sau đó 2 phút; app chạy nền thì không hỏi */
  const pollGap = () => { const W = liveW(); if (!W.length && waits().length) return 12e4; /* chỉ còn đơn đã hủy: hỏi thưa */ const a = W.length ? Date.now() - Math.max(0, ...W.map((w) => +w.at || 0)) : 0; /* chưa có đơn: nhịp ngắn, không gọi mạng, để đơn vừa đặt được hỏi ngay */ return a < 6e5 ? 8e3 : a < 36e5 ? 3e4 : 12e4; };
  /* Nhìn đồng hồ mỗi 8 giây, tới nhịp mới hỏi: đơn vừa đặt không phải chờ hết nhịp 2 phút của đơn cũ */
  let polledAt = 0; const pollLoop = () => { if (!document.hidden && Date.now() - polledAt >= pollGap() - 500) { polledAt = Date.now(); pollWaits(); } setTimeout(pollLoop, 8e3); };
  if (!window.ITTS_ADMIN) { setTimeout(pollLoop, 300); /* mở hay tải lại trang là hỏi máy chủ ngay: đơn vừa được xác nhận không còn hiện đang chờ */ window.addEventListener('hashchange', () => { if (held) setTimeout(() => { if (!inWork()) { held = ''; pollWaits(); } }, 300); }); }
  const payName = (id) => (id === 'free' ? 'Không cần thanh toán (đơn 0đ)' : (PAY().find((p) => p.id === id) || {}).name || id);

  /* Mã giới thiệu: không phân biệt hoa thường; còn bật, chưa quá hạn */
  A.findPromo = (code) => {
    const k = String(code || '').trim().toUpperCase(); if (!k) return null;
    const p = (A.PROMOS || []).find((x) => x && String(x.code || '').trim().toUpperCase() === k);
    if (!p && /^TV-?[A-Z0-9]{8}$/.test(k)) return { err: 'Đây là mã thành viên đặc biệt. Bạn mở trang Thành viên đặc biệt để kích hoạt nhé.' };
    if (!p) return { err: 'Mã không đúng hoặc không tồn tại' };
    if (p.active === false || (A.selling() && +p.pct >= 100)) return { err: 'Mã này đang tạm tắt' };
    if (p.until && A.today() > p.until) return { err: 'Mã đã hết hạn' };
    return p;
  };

  /* Các dòng của đơn và tổng tiền */
  /* Giá chốt lúc tạo đơn (audit 4): S.lockAt = giờ tạo mã đơn; trong thời gian giữ đơn mọi giá (Early bird) tính theo giờ đó */
  /* Đơn chuyển khoản đã gửi (S.fx): tiền giữ đúng bản chốt lúc tạo đơn dù mã giảm giá, suất tài trợ, Early bird hết hạn hay bảng giá vừa đổi trong lúc chờ xác nhận.
     Hạn dùng, gia hạn hay mua mới thì tính lại theo tài khoản lúc mở khóa (có thể vừa mua thêm đơn khác) */
  const fixed = (S) => {
    const F = S.fx, now = calc(Object.assign({}, S, { fx: null })).lines, ex = (x) => (A.findCourse(x.cid) || {}).exam || '';
    const lines = F.lines.map((x) => { const y = now.find((n) => n.k === x.k && n.id === x.id && (x.bundle ? n.bundle && ex(n) === ex(x) : n.cid === x.cid)); return Object.assign({}, x, y || { end: x.end ? new Date(x.end) : x.end, start: x.start ? new Date(x.start) : x.start }, { price: x.price, full: x.full, early: x.early, afi: x.afi, gift: x.gift }); });
    return Object.assign({}, F, { lines, lockAt: S.lockAt || 0 });
  };
  A.orderCalc = (S) => {
    const keepAt = A.priceAt; if (S && S.lockAt) A.priceAt = S.lockAt;
    try { return S && S.fx ? fixed(S) : calc(S); } finally { A.priceAt = keepAt; }
  };
  const calc = (S) => {
    const L = [], acc = A.account();
    let combo = false;
    /* Trọn bộ của một kỳ thi trong đơn thì bỏ các khóa lẻ cùng kỳ thi (đã nằm trong Trọn bộ) */
    const bundleEx = new Set((S.items || []).map((it) => { const c = A.findCourse(it.cid), P = c && A.planOf(it.plan, c.exam); return P && P.bundle ? A.packKey(c.exam) : null; }).filter(Boolean));
    const done = new Set();
    /* Hai Trọn bộ cùng kỳ thi trong một đơn (vd. Trọn bộ và Trọn bộ + Mentor): giữ gói cao hơn (A.cart.setPlan đã đồng bộ và báo) */
    const pickB = {}; (S.items || []).forEach((it) => { const c = A.findCourse(it.cid), P = c && A.planOf(it.plan, c.exam); const K = c && A.packKey(c.exam); if (P && P.bundle && (!pickB[K] || P.price > pickB[K].price)) pickB[K] = P; }); /* hai kỳ thi cùng gói: một dòng, không tính tiền hai lần */
    (S.items || []).forEach((it) => {
      const c = A.findCourse(it.cid), item = c && acc.items.find((x) => x.cid === c.id), P0 = c && A.planOf(it.plan, c.exam), gh = item && (item.left > 0 || item.bundle) && P0 && A.bundleQuote && P0.mo && A.bundleQuote(P0, c.exam).has, P = P0 && P0.camp && P0.camp.renew === false && gh ? Object.assign({}, P0, { price: P0.was, camp: null }) : P0; /* gia hạn mà chiến dịch không áp cho gia hạn: giá thường */
      if (!P) return;
      /* Gói tháng 'mo:N' khi đã có cả lộ trình còn hạn: là gia hạn (nhánh dưới), không bán mới */
      const hasB = P.mo && A.bundleQuote(P, c.exam).has;
      if (P.bundle && !hasB) {
        /* Trọn bộ: mua mới, hoặc nâng cấp từ khóa lẻ còn hạn (trừ số đã trả). Đã có Trọn bộ còn hạn thì không bán lại */
        const K = A.packKey(c.exam); if (done.has(K) || pickB[K].id !== P.id) return; done.add(K);
        const Q = A.bundleQuote(P, c.exam); if (Q.has) return;
        if (P.mo) { const ep = P.afi ? null : A.earlyBundle(P); Object.assign(Q, { price: ep != null ? ep : P.price, credit: 0, extra: 0, early: ep != null }); } /* gói tháng: giá theo số tháng, không trừ tiền khóa lẻ cũ (hạn chung vẫn không ngắn hơn khóa đang có) */
        /* Nâng cấp không rút ngắn hạn: hạn chung lấy mốc xa hơn giữa hôm nay + số tháng gói và hạn dài nhất của khóa lẻ đang có (ext = tháng cộng thêm) */
        const keepEnd = Math.max(0, ...Q.from.map((x) => +x.end || 0)); const from0 = Math.max(+A.termInfo(c.id, c.exam, +d0(Date.now())).start, ...Q.from.map((x) => +x.start || 0)); /* khóa lẻ đang chờ mở bài: so từ cùng mốc bắt đầu, không cộng dư tháng */
        let ext = 0; while (+addM(d0(from0), (P.mo ? 0 : P.months) + ext) < +d0(keepEnd || 0) && ext < 240) ext++; /* gói tháng: số tháng mua cộng sau hạn dài nhất đang có (anh 22/12/2026: mua bao nhiêu tháng thì có thêm bấy nhiêu) */
        /* Gói tháng cộng sau hạn đang có: hạn mới = hạn cũ + số tháng mua, đúng tới ngày (đợt kiểm UX 22/12/2026: 02/06/2027 + 6 tháng = 02/12/2027, không làm tròn theo tháng từ hôm nay).
           ext là số tháng trọn, extD là số ngày lẻ còn lại (account.js cộng vào hạn) */
        let extD = 0; if (P.mo && keepEnd > +d0(from0)) { ext = 0; const goal = +addM(d0(keepEnd), P.months); while (+addM(d0(from0), P.months + ext + 1) <= goal && ext < 240) ext++; extD = Math.max(0, Math.round((goal - +addM(d0(from0), P.months + ext)) / DAY)); }
        if (P.mentorMonths) combo = true;
        const eb = Q.early, nm = A.planName(P, c.exam), T = A.UI_TEXT || {};
        const sub = P.mo ? A.planText(P.sub, c.exam) + (Q.from.length ? ' · cộng sau hạn đang có' : '') + (eb ? ' · ' + A.early().label : P.camp ? ' · ' + P.camp.name : '') : Q.from.length ? 'Nâng cấp từ khóa ' + Q.from.map((x) => x.short).join(', ') + (eb ? ' · ' + String(T.upEarly || '{label}, giá như người mới mua').replace('{label}', A.early().label) : ' · đã trừ ' + A.money(Q.credit) + (Q.extra ? ' và ưu đãi ' + A.money(Q.extra) : '')) : `Cả ${Q.path.length} khóa ${c.exam}, dùng chung một thời hạn` + (eb ? ` · ${A.early().label}` : '');
        L.push({ k: 'app', id: P.id, name: nm, sub, price: Q.price, afi: P.afi || '', camp: P.camp || null, full: P.mo ? (Q.early ? P.price : P.camp ? P.was : 0) /* gói tháng: chỉ gạch giá khi có Early bird, hoặc chiến dịch ưu đãi (gạch giá thường của đúng số tháng đó), không gạch do mua dài (anh 22/12/2026) */ : eb || Q.credit || Q.extra ? P.price : 0, early: eb, months: P.months, mentorMonths: P.mentorMonths || 0, giftMentor: +P.giftMentor || 0, giftModule: +P.giftModule || 0, cid: Q.path.includes(c.id) ? c.id : Q.path.includes(c.altOf) ? c.altOf : Q.path[0], /* khóa nhịp nhanh cũ không nằm trong lộ trình: ghi chặng gốc để màn hoàn tất, lịch sử đọc đúng hạn mới */ course: P.mo ? A.packTitle(c.exam) : 'Trọn bộ ' + c.exam, bundle: c.exam, cids: Q.path.concat(((f) => (P.mo && f && !Q.path.includes(f) ? [f] : []))(A.startFast ? A.startFast(c.exam) : '')) /* tư vấn chọn nhịp nhanh: mở luôn chặng đó, cùng một hạn */, upgrade: Q.from.length > 0, ext, extD, ...((t) => (extD ? Object.assign(t, { end: new Date(+t.end + extD * DAY) }) : t))(term(c.id, c.exam, P.months + ext)) });
        return;
      }
      if (bundleEx.has(A.packKey(c.exam)) && !(item && item.bundle)) return;
      /* Khóa thuộc Trọn bộ đang có: gói Khóa lẻ 6 / 12 tháng là gia hạn cả Trọn bộ */
      const unit = item && item.bundle ? (A.units().find((u) => A.packSame(u.bundle, item.bundle)) || item) : item;
      if (unit && unit.bundle) { if (done.has(unit.bundle)) return; done.add(unit.bundle); }
      const from = unit && unit.left > 0 ? unit.end : d0(Date.now());
      /* Early bird (A.EARLY): Khóa lẻ mua mới trong khung giờ ưu đãi */
      /* Early bird: gia hạn khóa còn hạn (và gia hạn cả Trọn bộ) giữ giá thường; khóa lẻ đã hết hạn mua lại như người mới (docs/02, audit 4) */
      const live = !!(unit && (unit.left > 0 || unit.bundle)), ep = P.afi ? null : A.earlyPrice(P, live), eb = ep != null && ep < P.price;
      const nm = unit && unit.bundle ? 'Gia hạn ' + unit.title.replace(/^Gói/, 'gói') + ' ' + P.months + ' tháng' : item && live ? 'Gia hạn ' + P.months + ' tháng' : item ? 'Mua lại ' + P.months + ' tháng' : P.name;
      L.push({ k: 'app', id: P.id, name: nm, sub: (unit && unit.bundle ? unit.sub : (item && live ? 'Gia hạn ' : '') + A.courseName(c)) + (eb ? ` · ${A.early().label}` : P.camp ? ` · ${P.camp.name}` : ''), price: eb ? ep : P.price, camp: P.camp || null, full: eb ? P.price : P.camp ? P.was : P.afi ? P.full : 0, afi: P.afi || '', early: eb, months: P.months, mentorMonths: 0, cid: c.id, course: unit && unit.bundle ? unit.title : A.courseName(c), bundle: unit && unit.bundle ? unit.bundle : '', cids: unit && unit.bundle ? unit.cids : [c.id], renew: live, ...(unit && unit.left > 0 ? { ...((e0, e1) => ({ end: new Date(Math.max(e0, e1)), exD: Math.max(0, Math.round((e1 - e0) / DAY)) }))(+addM(d0(unit.start), (+unit.months || 0) + (+unit.ext || 0) + P.months) + (+unit.extD || 0) * DAY, P.mo && !unit.wait ? +addM(d0(unit.end), P.months) : 0) /* gia hạn gói tháng: hạn mới không ngắn hơn hạn cũ + số tháng mua; exD là số ngày lẻ cộng thêm khi ghi đơn */, wait: unit.wait, known: unit.known, start: unit.start } : term(c.id, unit && unit.bundle ? unit.bundle : '', P.months)) });
    });
    /* Mentor theo ngày, tháng cần có gói app (anh 30/12/2026): đơn phải có gói app, hoặc tài khoản đang có gói app còn hạn. Mua cùng gói app thì Mentor theo tháng đi đúng số tháng của gói app; mua thêm thì không dài hơn hạn app */
    const goiApp = L.find((x) => x.k === 'app' && x.months > 0), coApp = !!goiApp || A.appActive();
    const MP0 = coApp ? A.mentorPk(A.mentorId(S.mentor, S.qty)) : undefined, kem = MP0 && MP0.unit === 'month' && goiApp ? A.mentorKem((A.findCourse(goiApp.cid) || {}).exam, goiApp.months) : null, tran = MP0 && MP0.unit === 'month' && !goiApp ? A.mentorCap(S.mentorEx) : 0, mTen = MP0 ? A.mentorCapTen(goiApp ? (A.findCourse(goiApp.cid) || {}).exam : S.mentorEx) : ''; /* Mentor của cấp nào: ghi rõ ở đơn */
    const MP = !MP0 || MP0.unit !== 'month' ? MP0 : goiApp ? kem : tran > 0 ? A.mentorPk('mm:' + Math.min(tran, MP0.n)) : undefined, MM = MP && MP.unit !== 'day' ? MP : null, MS = MP && MP.unit === 'day' ? MP : null;
    if (MM && !combo) L.push({ k: 'mentorM', id: MM.id, ky: goiApp ? '' : mTen, name: MM.name, sub: mTen + '. ' + MM.sub, price: MM.price, full: 0, tam: MM.tam, months: MM.months, days: MM.days });
    if (MS) L.push({ k: 'mentorS', id: MS.id, ky: goiApp ? '' : mTen, name: MS.name, sub: mTen + '. ' + MS.sub, price: MS.price, tam: MS.tam, n: MS.n });
    /* Module: module quà tặng của Trọn bộ (A.giftMods) giá 0đ trước; phần còn lại giảm theo số lượng, hoặc giá cả bộ module (A.MODULE_ALL) nếu mua đủ */
    const mods = (S.mods || []).filter((id) => A.MODULES[id] && !A.modTam(id) && !A.modOwned(id)), gifts = Math.min(mods.length, A.giftMods ? A.giftMods() : 0);
    mods.forEach((id, i) => L.push({ k: 'mod', id, name: 'Module ' + A.MODULES[id].name, sub: i < gifts ? 'Quà tặng của Trọn bộ' : A.uiTx('modKeep'), price: i < gifts ? 0 : A.MODULES[id].price, full: i < gifts ? A.MODULES[id].price : 0, gift: i < gifts }));
    const sub = L.reduce((t, x) => t + x.price, 0);
    const paidMods = mods.slice(gifts), modSum = paidMods.reduce((t, id) => t + A.MODULES[id].price, 0), allN = A.modBan().length, giaBo = A.modAllGia();
    const allOff = giaBo && !gifts && paidMods.length === allN ? Math.max(0, modSum - giaBo) : 0, pctOff = paidMods.length >= 2 ? Math.round(modSum * (A.MODULE_OFF || 0)) : 0;
    const modOff = Math.max(allOff, pctOff), modOffLabel = allOff >= pctOff && allOff ? `Giá cả ${allN} module ${A.money(giaBo)}` : `Giảm ${Math.round((A.MODULE_OFF || 0) * 100)}% khi mua từ 2 module`;
    const pr = S.promo && A.findPromo(S.promo), promo = pr && !pr.err ? pr : null;
    const left = sub - modOff, pLeft = Math.max(0, left - L.reduce((t, x) => t + (x.afi || (x.camp && !x.camp.promo && !(promo && (promo.camp === true || +promo.pct >= 100))) ? x.price : 0), 0)); /* mã giới thiệu không cộng dồn lên phần đã được tài trợ, phần đang có giá chiến dịch (trừ mã dùng thử giảm 100%, mã hoặc chiến dịch cho dùng chung) */
    const promoOff = promo ? Math.max(0, Math.min(pLeft, Math.round(pLeft * (+promo.pct || 0) / 100) + (+promo.amount || 0))) : 0;
    return { lines: L, sub, modOff, modOffLabel, promo, promoOff, total: Math.max(0, left - promoOff), lockAt: S.lockAt || 0 };
  };

  /* Các gói chọn được cho khóa k: khóa thuộc Trọn bộ đang có thì chỉ có gia hạn cả bộ; còn lại là Khóa lẻ 6 / 12 tháng và Trọn bộ của kỳ thi */
  const plansFor = (k) => { const it = A.account().items.find((x) => x.cid === k.id), inB = it && it.bundle, has = (P) => P.bundle && A.bundleQuote(P, k.exam).has;
    return (A.afiPlans ? A.afiPlans(k) : []).concat((A.APP_PLANS || []).map((p) => A.planFor(p, k.exam)).filter((p) => (inB ? !p.bundle && !p.mentorMonths : !has(p)))); };
  const lineOf = (cid, plan) => A.orderCalc({ items: [{ cid, plan }] }).lines[0] || null;

  /* Câu có link chính sách trên web: {dieukhoan}, {hoantien}, {baomat}. Trả HTML đã an toàn */
  A.csTx = (t) => esc(t).replace(/\{(dieukhoan|hoantien|baomat|doanhnghiep)\}/g, (m, k) => { const [x, u] = { dieukhoan: ['termsLink', 'termsUrl'], hoantien: ['refundLink', 'refundUrl'], baomat: ['privacyLink', 'privacyUrl'], doanhnghiep: ['bizLink', 'bizUrl'] }[k]; return `<a href="${esc(A.uiTx(u))}" target="_blank" rel="noopener">${esc(A.uiTx(x))}</a>`; });
  /* Câu hoàn học phí ở mọi chỗ mua; trong admin để trống thì ẩn */
  A.hoanTx = () => { const t = A.uiTx('noRefund'); return t ? esc(t) + ' ' + A.csTx('{hoantien}') : ''; };

  /* ---------- Phần vẽ: React ở next/man/mua/ (GioHang, ThanhToan, BienNhan) đọc qua A.mua ----------
     donMua(mã khóa) là một đơn đang chọn: S là dữ liệu đơn (lưu ở sessionStorage 'itts-checkout'), mỗi việc bấm là một hàm; hàm trả true thì màn vẽ lại. */
  const donMua = (cid) => {
    applyOwned();
    const c = cid ? A.findCourse(cid) : null;
    if (cid && !c) return null;
    let saved = null; try { saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
    if (saved && (saved.route !== A.url.checkout(cid) || (saved.who && saved.who !== ((A.auth && A.auth.who) || '')))) saved = null; /* đơn dở của người đăng nhập trước trên cùng tab thì bỏ; đơn của khách thì giữ để thanh toán sau khi đăng nhập */
    const st = store.get(), buyer0 = st.buyer || {}, pf = st.profile;
    const D0 = !saved && getDraft(); if (D0 && D0.route === A.url.checkout(cid)) saved = Object.assign({ items: D0.items, route: D0.route }, draftAdd(D0));
    const S = Object.assign({ items: c ? [{ cid: trongGoi(c), plan: ((A.afiPlans && A.afiPlans(c)[0]) || {}).id || P0(c.id) }] : [], mentor: '', qty: 1, mods: [], promo: '', pay: 'bank', step: 0 }, saved || {});
    if (!PAY().some((p) => p.id === S.pay)) S.pay = PAY()[0].id; /* cách thanh toán vừa bị tắt trong admin */
    S.items = (S.items || []).filter((x) => A.findCourse(x.cid)).map((x) => ({ cid: x.cid, plan: (A.APP_PLANS || []).some((p) => p.id === x.plan) || A.planOf(x.plan, A.findCourse(x.cid).exam) ? x.plan : P0(x.cid) }));
    if (S.step > 2) S.step = 0;
    if (!S.route) S.route = A.url.checkout(cid);
    /* Mentor cần có gói app: chưa có gói app còn hạn thì đơn Mentor (đơn dở, link cũ) có thêm gói app. Gói app và Mentor theo tháng luôn cùng số tháng; gói cũ không còn bán (theo tuần) thì bỏ */
    if (S.mentor && !S.items.length && !A.appActive() && A.modHostCourse()) { const cid = A.modHostCourse(), m = A.mentorPk(A.mentorId(S.mentor, S.qty)); S.items = [{ cid, plan: m && m.unit === 'month' ? 'mo:' + m.n : P0(cid) }]; S.gon = 0; }
    const khop = (theo) => { S.mentor = A.mentorId(S.mentor, S.qty); S.qty = 1; const m = A.mentorPk(S.mentor); if (S.mentor && !m) S.mentor = ''; if (!m || m.unit !== 'month') return;
      const it = S.items.find((x) => /^mo:/.test(x.plan)); if (it) { const k = A.mentorKem((A.findCourse(it.cid) || {}).exam, theo || +it.plan.slice(3)); if (k) { it.plan = 'mo:' + k.n; S.mentor = k.id; } return; }
      if (!S.items.length) { const c = A.mentorCap(S.mentorEx); S.mentor = c > 0 ? 'mm:' + Math.min(c, m.n) : ''; } };
    khop();
    /* Module chỉ dùng khi có khóa còn hạn: chưa có thì đơn có module luôn kèm một khóa (gia hạn khóa vừa hết hạn, hoặc khóa của kỳ thi đang chọn) */
    if ((S.mods || []).length && !S.items.length && !A.appActive() && A.modHostCourse()) S.items = [{ cid: A.modHostCourse(), plan: P0(A.modHostCourse()) }];
    /* Người mua: lấy từ Hồ sơ (họ tên, điện thoại, email); thiếu thì lấy lần mua trước */
    /* Thông tin người mua luôn là thông tin tài khoản: đọc từ Hồ sơ, sửa ở đây ghi thẳng vào Hồ sơ */
    S.buyer = { name: pf.fullName || buyer0.name || '', phone: pf.phone || buyer0.phone || '', email: pf.email || buyer0.email || '' };
    const okB = (B) => B.name && B.name.trim().split(/\s+/).length >= 2 && /^0\d{9}$/.test(String(B.phone).replace(/\s/g, '')) && (!String(B.email || '').trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(B.email).trim())); /* email không bắt buộc: app chưa gửi email nào, trung tâm liên hệ qua điện thoại, Zalo */
    S.who = (A.auth && A.auth.who) || '';
    if (S.editBuyer == null) S.editBuyer = !okB(S.buyer);

    let errs = {}, promoMsg = '', promoBad = false, promoIn = S.promo || '', busy = false, hien = '';
    const isOff = () => !!S.tok && waits().some((w) => w.oid === S.oid && w.off);
    const livePay = () => A.payLive(S.pay);
    /* Chưa đủ chỗ nhận tiền: không mở khóa giả, mời khách nhắn tư vấn viên kèm đúng đơn đang chọn */
    /* Số tiền phải chuyển của đơn này: trung tâm đã ghi nhận một phần thì chỉ còn phần thiếu (ô số tiền, nút Chép, mã QR, thanh đáy cùng một số) */
    const got = () => +(S.tok && S.step === 2 && !isOff() && waits().find((w) => w.oid === S.oid) || {}).got || 0;
    /* Còn thiếu mà lần báo chuyển gần nhất là trước lúc trung tâm ghi thiếu: phải cho báo lại sau khi chuyển nốt (vòng chấm 6) */
    const needMore = (O) => { const w = waits().find((x) => x.oid === S.oid) || {}; return got() > 0 && got() < O.total && !((+w.said || 0) > (+w.gotAt || 0)); };
    const due = (O) => (got() > 0 && got() < O.total ? O.total - got() : O.total);
    const askPay = (O) => !livePay() && !S.tok && O.total > 0;
    const xetY = () => { if (S.step === 0 && S.dongY && (S.dongG !== gio() || Date.now() - S.dongY > 864e5)) S.dongY = 0; };
    const keep = () => { xetY(); try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bỏ qua */ } if (S.step === 0 && S.route && !S.autoFinish) putDraft(S); };
    const acc = A.account(), item = c && acc.items.find((x) => x.cid === c.id);
    const mode = c ? (item ? 'renew' : 'buy') : S.fromCart ? 'cart' : 'extra';

    if (S.step === 2 && !S.tok) { S.step = 0; delete S.oid; delete S.lockAt; } /* đơn mô phỏng dở từ trước 28/12/2026 */

    /* Dấu đồng ý thuộc về đúng giỏ đang chọn, trong 24 giờ: đổi gói hay quay lại đơn cũ thì đánh dấu lại */
    const gio = () => S.items.map((x) => x.cid + ':' + x.plan).join('|');
    xetY();

    const validate = (O) => {
      errs = {}; xetY();
      if (S.step === 0 && !O.lines.length) errs.cart = 'Bạn chọn ít nhất một gói để tiếp tục nhé.';
      if (S.step === 0) {
        const B = S.buyer;
        if (!S.editBuyer && !okB(B)) S.editBuyer = true;
        if (!String(B.name || '').trim()) errs.name = 'Bạn cần điền mục này'; else if (B.name.trim().split(/\s+/).length < 2) errs.name = 'Bạn ghi đủ họ và tên nhé';
        if (!String(B.phone || '').trim()) errs.phone = 'Bạn cần điền mục này'; else if (!/^0\d{9}$/.test(B.phone.replace(/\s/g, ''))) errs.phone = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0';
        if (String(B.email || '').trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(B.email.trim())) errs.email = 'Email chưa đúng';
        if (O.lines.length && !askPay(O) && !S.dongY) errs.agree = A.uiTx('coAgreeErr'); /* đồng ý điều khoản, chính sách hoàn tiền; giờ đồng ý ghi vào đơn */
      }
      if (!errs.email) delete errs.email;
      return !Object.keys(errs).length;
    };

    /* Ghi đơn và mở quyền lợi trong tài khoản demo */
    const finish = () => {
      store.reload(); /* đọc lại trước khi ghi đơn: tab khác có thể vừa mua */
      /* Đơn này đã được mở ở tab khác: không cộng hạn lần nữa, sang đúng biên nhận đó */
      const dup = S.oid && (store.get().orders || []).find((o) => o.oid === S.oid);
      if (dup) { putWaits(waits().filter((w) => w.oid !== S.oid)); try { sessionStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ } applyOwned(); A.loc.hash = A.url.order(dup.id); return; }
      const O = A.orderCalc(S), st = store.get(), now = d0(Date.now()), at = Date.now();
      /* Đơn chuyển khoản: chỉ mở quyền lợi khi số tiền máy chủ ghi nhận (nhân viên đã đối chiếu) đủ cho đơn trên máy; thiếu (đơn trên máy bị sửa, giá đã tăng) thì giữ đơn chờ, nhờ liên hệ */
      if (S.autoFinish && S.paidTotal != null && O.total > +S.paidTotal) { busy = false; delete S.autoFinish; keep(); putWaits(waits().filter((w) => w.oid !== S.oid)); A.toast(String((A.UI_TEXT || {}).coPaidLess || 'Đơn {ma} đã được xác nhận, nhưng số tiền không khớp với đơn trên máy này. Bạn liên hệ trung tâm và gửi kèm mã đơn để được mở khóa.').replace('{ma}', S.oid || ''), { type: 'warn' }); A.rerenderView(); return; }
      A.account(); A.mentor();
      const starts = O.lines.filter((x) => x.k === 'app' && x.bundle && !x.renew).map((x) => [x.bundle, A.startFrom ? (A.startFast && A.startFast(x.bundle)) || A.startFrom(x.bundle) : '']);
      const ends = [];
      O.lines.forEach((x) => {
        if (x.k === 'app') {
          const its = st.account.items, now0 = +now;
          if (x.bundle && !x.renew) {
            /* Trọn bộ mới hoặc nâng cấp: mọi khóa của lộ trình cùng một hạn, tính từ hôm nay */
            const share = Math.round(x.price / Math.max(1, x.cids.length));
            x.cids.forEach((cid) => { const k = A.findCourse(cid), rec = { at: now0, months: x.months, ext: x.ext || 0, extD: x.extD || 0, bundle: A.packSame(k.exam, x.bundle) ? k.exam : x.bundle /* gói chung: mỗi chặng ghi đúng kỳ thi của nó */, price: share, paid: share }, it = its.find((i) => i.cid === cid); if (it) Object.assign(it, rec); else its.push(Object.assign({ name: 'Khóa ' + A.courseName(k), cid, kind: 'Khóa học' }, rec)); });
            if (x.giftMentor) st.mentor.buys.push({ name: 'Ngày Mentor định hướng (quà ' + x.course + ')', n: x.giftMentor, at: now0, price: 0, gift: 1 });
            if (x.giftModule) st.giftMods = (+st.giftMods || 0) + x.giftModule;
            if (x.mentorMonths) { st.mentor.pend = (+st.mentor.pend || 0) + x.mentorMonths; ends.push('Mentor ' + x.mentorMonths + ' tháng bắt đầu khi bạn bấm'); }
          } else if (x.bundle) {
            /* Gia hạn Trọn bộ: cộng cho cả bộ */
            const U = A.units().find((u) => A.packSame(u.bundle, x.bundle)), on = U && U.left > 0, B = its.filter((i) => A.packSame(i.bundle, x.bundle)), add = Math.round(x.price / Math.max(1, B.length));
            B.forEach((i) => { if (on) { i.ext = (i.ext || 0) + x.months; if (x.exD) i.extD = (+i.extD || 0) + x.exD; } else Object.assign(i, { at: now0, months: x.months, ext: 0, extD: 0 }); i.paid = (+(i.paid != null ? i.paid : i.price) || 0) + add; });
          } else {
            const it = its.find((i) => (i.cid || '') === x.cid), cur = A.account().items.find((i) => i.cid === x.cid);
            if (it && cur && cur.left > 0) { it.ext = (it.ext || 0) + x.months; it.paid = (+(it.paid != null ? it.paid : it.price) || 0) + x.price; }
            else if (it) Object.assign(it, { at: now0, months: x.months, ext: 0, price: x.price, paid: x.price });
            else its.push({ name: 'Khóa ' + x.course, cid: x.cid, kind: 'Khóa học', at: now0, months: x.months, price: x.price, paid: x.price });
          }
          st.ownedCourses = [...new Set((st.ownedCourses || []).concat(x.cids || [x.cid]))];
          const e = A.account().items.find((i) => i.cid === x.cid); if (e) { x.endAt = e.wait ? 0 : +e.end; x.waitTx = e.wait ? A.endTx(e) : ''; ends.unshift((x.bundle ? x.course : 'Khóa ' + x.course) + (e.wait ? ': hạn ' + A.endTx(e) : ' đến ' + A.fmtDate(e.end))); }
        }
        if (x.k === 'mentorM') {
          const M = A.mentor(), U = st.mentor.unl;
          if (U && M.uLeft > 0) { U.months = (+U.months || 0) + x.months; U.days = (+U.days || 0) + (x.days || 0); U.name = A.mentorGoi(U); } else st.mentor.unl = { name: x.name, at: +now, months: x.months, days: x.days || 0, price: x.price };
          const m2 = A.mentor(); x.mentorEnd = +m2.uEnd; ends.push(x.name + ' đến ' + A.fmtDate(m2.uEnd));
        }
        if (x.k === 'mentorS') st.mentor.buys.push({ name: x.name, n: x.n, at: +now, price: x.price });
        if (x.k === 'grade') { st.gradePacks = (st.gradePacks || 0) + 10; }
        if (x.k === 'mod') { st.modules = st.modules || {}; st.modules[x.id] = at; if (x.gift) st.giftMods = Math.max(0, (+st.giftMods || 0) - 1); }
      });
      const id = S.oid || 'DH' + at.toString(36).toUpperCase().slice(-6); /* một mã đơn: mã trong nội dung chuyển khoản cũng là mã ở màn xong (vòng chấm 1) */
      const order = { id, at, lines: O.lines.map((x) => ({ k: x.k, id: x.id, name: x.name, sub: x.sub, price: x.price, cid: x.cid || '', course: x.course || '', months: x.months || 0, endAt: x.endAt || x.mentorEnd || 0, waitTx: x.waitTx || '', renew: !!x.renew, bundle: x.bundle || '', cids: x.cids || [], mentorMonths: x.mentorMonths || 0, giftModule: x.giftModule || 0, giftMentor: x.giftMentor || 0 })),
        sub: O.sub, modOff: O.modOff, modOffLabel: O.modOffLabel || '', promo: O.promo ? O.promo.code : '', promoOff: O.promoOff, total: O.total, pay: O.total > 0 ? S.pay : 'free', ref: REF(S.oid),
        buyer: { name: S.buyer.name.trim(), phone: S.buyer.phone.replace(/\s/g, ''), email: S.buyer.email.trim() }, status: 'paid', dongY: S.dongY || 0, oid: S.oid || '' };
      if (S.tok) putWaits(waits().filter((w) => w.oid !== S.oid));
      if (A.afi && O.lines.some((x) => x.afi)) A.afi.paid(O.lines, id);
      st.orders = [order].concat(st.orders || []).slice(0, 100); delete st.coDraft;
      st.buyer = order.buyer;
      Object.assign(st.profile, { fullName: order.buyer.name, phone: order.buyer.phone, email: order.buyer.email });
      st.cart = (st.cart || []).filter((x) => !order.lines.some((l) => l.cid === x.cid));
      store.save(); applyOwned(); starts.forEach(([ex, cid]) => { A.setFocus(ex); if (cid) A.startAdopt(ex, cid); });
      try { sessionStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ }
      /* Không bật toast ở đây: biên nhận đã ghi rõ những gì vừa mở, toast từng đè lên mã đơn trên điện thoại */
      A.loc.hash = A.url.order(id);
    };

    /* Hai tab cùng thấy đơn đã xác nhận: lần lượt từng tab ghi đơn */
    const finishOne = () => { if (navigator.locks && S.oid) navigator.locks.request('itts-don-' + S.oid, () => finish()).catch(() => { busy = false; }); else finish(); };
    const toiO = () => setTimeout(() => { const f = document.querySelector('.co-main .er-bad input'); if (f) f.focus(); }, 0); /* đưa mắt tới ô sai đầu tiên */
    const tien = (b) => {
      const O = A.orderCalc(S);
      /* Khách (chưa đăng nhập): thanh toán phải đăng nhập hoặc tạo tài khoản; xong trang tải lại đúng đơn này (anh 18/12/2026) */
      if (A.auth && A.auth.guest) { if (O.lines.length && !S.dongY && !askPay(O)) { errs = { agree: A.uiTx('coAgreeErr') }; toiO(); return true; } try { sessionStorage.setItem('itts-co-go', String(Date.now())); } catch (e) { /* bỏ qua */ } A.loginDlg('buy'); return; }
      if (!validate(O)) { A.toast(errs.cart || (errs.name || errs.phone || errs.email ? 'Bạn kiểm tra lại thông tin người mua nhé' : errs.agree)); if (!errs.cart) toiO(); return true; }
      if (S.step === 0) {
        /* Ưu đãi vừa bắt đầu hoặc vừa hết khi trang đang mở: báo số mới, không đổi giá lặng lẽ */
        { if (hien !== A.money(due(O))) { A.toast(A.uiTx('coPriceNew', { gia: A.money(due(O)) }), { type: 'warn' }); return true; } }
        if (O.total <= 0) { finish(); return; }
        if (askPay(O)) { const names = O.lines.map((x) => A.lowF(x.name) + (x.course && !x.name.toLowerCase().includes(x.course.toLowerCase()) ? ' ' + x.course : '')).join(', '); A.zaloGo('đặt mua ' + names, [A.uiTx('zoSum', { tien: A.money(O.total) }), accTx(S.buyer.name, S.buyer.phone)], 'app', { ask: A.uiTx('zoBuy', { goi: names }), end: A.uiTx('zoBuyEnd') }); return; }
        if (A.auth && A.auth.sample && !window.ITTS_TK_THU) { A.toast(A.uiTx('coMau'), { type: 'warn' }); return; } /* tài khoản mẫu ai cũng vào được: chuyển tiền ở đây là mất gói */
        S.oid = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join(''); /* mã đơn ngẫu nhiên 8 ký tự, bỏ chữ dễ nhầm (0/O, 1/I) */ S.oAt = S.lockAt = Date.now(); S.step = 2; delete S.tok; delete S.said;
        /* Chuyển khoản thật: gửi đơn về máy chủ trước, lỗi mạng thì ở lại bước chọn */
        const tk = Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) => ('0' + x.toString(16)).slice(-2)).join(''), B = S.buyer;
        busy = true; A.rerenderView();
        ordSend('new', { id: S.oid, tok: tk, total: O.total, ref: REF(S.oid), acc: ((A.auth && A.auth.user()) || {}).phone || '', /* tài khoản đang đăng nhập: máy chủ tính quyền Mentor theo số này */ name: B.name.trim(), phone: B.phone.replace(/\s/g, ''), email: B.email.trim(), dongY: S.dongY || 0, what: O.lines.map((x) => x.name).join(' + ').slice(0, 380),
          items: JSON.stringify(O.lines.flatMap((x) => [{ k: x.k, id: x.id, cid: x.cid || '', name: x.name, exam: x.bundle || (A.findCourse(x.cid) || {}).exam || '', months: x.months || 0, n: x.n || 1, price: x.price }].concat(x.giftMentor ? { k: 'mentorS', id: 'md:' + x.giftMentor, name: 'Tặng Mentor ' + x.giftMentor + ' ngày', n: x.giftMentor, price: 0 } : [], x.mentorMonths ? { k: 'mentorM', id: 'mm:' + x.mentorMonths, name: 'Kèm Mentor ' + x.mentorMonths + ' tháng', months: x.mentorMonths, price: 0 } : []))) /* từng món, máy chủ PostgreSQL ghi bảng order_items, Google Sheet ghi trong đơn */ }).then((r) => {
          busy = false;
          if (!r.ok) { S.step = 0; delete S.lockAt; keep(); A.toast(r.error === 'many' ? 'Bạn đang có nhiều đơn chờ xác nhận. Bạn liên hệ trung tâm để được hỗ trợ nhé.' : 'Chưa gửi được đơn. Bạn kiểm tra mạng rồi thử lại nhé.', { type: 'warn' }); A.rerenderView(); return; }
          /* Đổi đơn: đơn trước không còn chờ tiền (nhân viên thấy Đã hủy, mở lại được nếu học viên lỡ chuyển vào đơn đó) */
          const old = S.old; delete S.old; if (old) { ordSend('drop', old); putWaits(waits().map((w) => (w.oid === old.id ? Object.assign(w, { off: Date.now() }) : w))); }
          S.tok = tk; S.fx = JSON.parse(JSON.stringify(Object.assign({}, O, { promo: O.promo ? { code: O.promo.code } : null }))); keep(); putWaits(waits().filter((w) => w.oid !== S.oid).concat({ oid: S.oid, tok: tk, at: Date.now(), tot: O.total, cids: O.lines.every((x) => x.cid && !x.renew && !(A.findCourse(x.cid) || {}).owned) ? O.lines.map((x) => x.cid) : [], /* chỉ khi mọi gói chưa mở lúc đặt: sau này thấy đã mở là đơn thừa */ what: O.lines.map((x) => x.name).join(' + ').slice(0, 120), snap: Object.assign({}, S) }));
          scrollTo(0, 0); A.rerenderView();
        });
        return;
      }
      if (S.step === 2 && isOff()) { S.step = 0; delete S.lockAt; delete S.tok; delete S.said; delete S.fx; keep(); scrollTo(0, 0); return true; }
      if (S.step === 2 && S.tok && S.said && !needMore(A.orderCalc(S))) { A.loc.hash = '#/'; return; }
      if (S.step === 2 && S.tok) { S.said = Date.now(); keep(); putWaits(waits().map((w) => (w.oid === S.oid ? Object.assign(w, { said: S.said, snap: Object.assign({}, w.snap || {}, { said: S.said }) }) : w))); ordSend('said', { id: S.oid, tok: S.tok }); pollWaits(); setTimeout(() => scrollTo({ top: 0, behavior: 'auto' }), 60); return true; }
    };
    const datMa = (b) => {
      promoBad = false;
      /* Mã kích hoạt: hỏi máy chủ trước. Không dùng được cho đơn này thì báo tại ô, đơn giữ nguyên; dùng được thì sang trang mã */
      if (A.afi && A.afi.isCode(promoIn)) { const F = A.afi, cv = promoIn, ex = [...new Set(A.orderCalc(S).lines.map((l) => (A.findCourse(l.cid) || {}).exam).filter(Boolean))];
        A.busyBtn(F.send('look', { code: F.codeOf(cv), dev: F.dev() }).then((r) => { if (promoIn !== cv || !document.getElementById('co-promo')) return; const g = r.g || {}, has = F.exams(g.cids), ph = String((A.store.get().profile || {}).phone || '').replace(/\D/g, ''), v = { clb: g.club, duoi: g.tail, co: has.join(', '), kt: ex.join(', ') };
          const bad = !r.ok ? F.tx({ code: 'errCode', old: 'errOld' }[r.error] || 'errNet') : g.st === 'off' || g.st === 'exp' ? F.tx(g.st === 'off' ? 'errOff' : 'errExp', v) : g.tail && !g.mine && ph && ph.slice(-3) !== g.tail ? F.tx('errPhone', v) : ex.length && has.length && !ex.some((x) => has.includes(x)) ? F.tx('errExam', v) : '';
          if (bad) { promoMsg = bad; promoBad = true; if (A.rerenderView) A.rerenderView(); return; }
          const one = ex.length === 1 && g.cids.includes('lt-' + ex[0]); if (one) F.picked[F.codeOf(cv)] = 'lt-' + ex[0]; F.putGo(cv); A.loc.hash = A.url.afi(cv); }), b); return; }
      const p = A.findPromo(promoIn);
      if (!p) { promoMsg = 'Nhập mã giới thiệu'; return true; }
      if (p.err) { promoMsg = p.err; S.promo = ''; } else { S.promo = p.code; promoIn = p.code; const O = A.orderCalc(S); promoMsg = O.total === 0 ? 'Đã áp dụng mã. Đơn còn 0đ nên bạn chỉ cần bấm ' + (A.auth && A.auth.guest ? ((A.UI_TEXT || {}).coLoginBtn || 'Tiếp tục thanh toán') : 'Xác nhận đơn 0đ') : 'Đã áp dụng mã, giảm ' + A.money(O.promoOff); }
      keep(); return true;
    };
    const lam = () => { errs = {}; khop(); keep(); return true; };
    return {
      S, c, acc, mode, okB, isOff, livePay, got, needMore, due, askPay, validate, tien, datMa,
      get errs() { return errs; }, get busy() { return busy; }, get promoMsg() { return promoMsg; }, get promoBad() { return promoBad; }, get promoIn() { return promoIn; }, set promoIn(v) { promoIn = v; },
      set hien(v) { hien = v; }, /* số tiền đang hiện ở thanh đáy */
      showMods: (S.mods || []).length > 0,
      /* Đang tắt mua trên app: màn này chỉ còn cho đơn đã báo chuyển khoản, đơn trung tâm vừa xác nhận hoặc đã ghi nhận tiền, và voucher 0đ; còn lại là màn Liên hệ tư vấn viên */
      lienHe: () => !A.muaOn() && !(S.tok && (S.said || S.autoFinish || got() > 0 || isOff())) && !(!S.tok && voucher0(S)), daChon: !!saved,
      trong: (O) => S.step === 0 && !c && !O.lines.length && (!saved || S.fromCart),
      don: () => waits().find((w) => w.oid === S.oid) || {}, /* đơn chờ trên máy */
      /* Đơn vừa được trung tâm xác nhận (A.ordPoll mở lại trang này): tự ghi đơn */
      tuXong() { if (!S.autoFinish || S.step !== 2 || busy) return false; busy = true; setTimeout(finishOne, 0); return true; },
      lui() { if (S.tok) S.old = { id: S.oid, tok: S.tok }; S.step = 0; S.dongY = 0; delete S.lockAt; delete S.tok; delete S.said; delete S.fx; errs = {}; keep(); scrollTo(0, 0); return true; }, /* đơn đã gửi máy chủ vẫn nằm trong danh sách chờ: chuyển rồi thì vẫn tự mở */
      boGon() { delete S.gon; keep(); return true; },
      suaNguoiMua() { S.editBuyer = true; keep(); return true; },
      nguoiMua(k, v) { S.buyer[k] = v; keep(); store.get().profile[{ name: 'fullName', phone: 'phone', email: 'email' }[k]] = v.trim(); store.save(); },
      boMa() { S.promo = ''; promoIn = ''; promoMsg = ''; keep(); return true; },
      boKhoa(id) { S.items = S.items.filter((x) => x.cid !== id); keep(); return true; },
      goiKhoa(id, plan) { const it = S.items.find((x) => x.cid === id); if (it) { it.plan = plan; syncBundle(S.items, id, plan); } return lam(); },
      dongY(on) { S.dongY = on ? Date.now() : 0; S.dongG = gio(); if (on) delete errs.agree; keep(); return true; },
      goi(plan) { S.items[0].plan = plan; return lam(); },
      cachMentor(k) { S.mmode = k; keep(); return true; }, /* S.mmode: cách đang xem, S.mqn: số lượng đã kéo ở từng cách */
      soMentor(k, n) { S.mqn = Object.assign({}, S.mqn, { [k]: n }); S.mentor = A.mentorIdOf(k, n); return lam(); },
      mentor(id) { S.mentor = id; return lam(); },
      module(id, on) { S.mods = on ? [...new Set(S.mods.concat(id))] : S.mods.filter((x) => x !== id); return lam(); },
      cachTra(id) { S.pay = id; return lam(); }
    };
  };
  A.mua = {
    don: donMua, goi: plansFor, dong: lineOf, cachTra: PAY, tenCachTra: payName, noiDung: REF, qr: qrUrl,
    /* Đơn chọn dở. Đơn vừa báo đã chuyển thì không mời thanh toán lại chính đơn đó: tránh chuyển tiền hai lần */
    donDo() { const D = getDraft(); return D && liveW().some((w) => w.said && w.snap && (w.snap.route === D.route || JSON.stringify(w.snap.items) === JSON.stringify(D.items))) ? null : D; },
    tinhDo: (D) => A.orderCalc(Object.assign({ items: D.items }, draftAdd(D))),
    moDo() { const D = getDraft(); if (D) A.checkout(Object.assign({ items: D.items }, draftAdd(D), { fromCart: !/\/thanh-toan\/[\w-]+$/.test(D.route) })); },
    boDo: () => putDraft(null)
  };

  /* Lịch sử mua ở trang Hồ sơ: mọi đơn qua trang thanh toán + các gói có sẵn của tài khoản mẫu */
  A.orderHistory = () => {
    const st = store.get(), a = A.account(), O = (st.orders || []).filter((o) => o && Array.isArray(o.lines));
    const nowD = d0(Date.now());
    /* Đã trả của từng dòng = đúng số trên biên nhận: giảm module chỉ trừ vào module trả tiền, mã giới thiệu chia đều phần còn lại, dòng cuối nhận số lẻ */
    const paidOf = (o) => { const M = o.lines.reduce((t, x) => t + (x.k === 'mod' ? +x.price || 0 : 0), 0), P = o.lines.map((x) => (+x.price || 0) - (x.k === 'mod' && M ? (+x.price || 0) / M * (+o.modOff || 0) : 0)), T = P.reduce((t, x) => t + x, 0), out = P.map((x) => (T ? Math.round(x * o.total / T) : 0)), k = P.reduce((m, x, i) => (x > 0 ? i : m), 0); out[k] += o.total - out.reduce((t, x) => t + x, 0); return out; };
    const state = (end, gan) => !end ? ['t-grn', 'Đã mở'] : end < nowD ? ['t-red', 'Hết hạn'] : (end - nowD) / DAY <= (gan || 30) /* Mentor bán theo tuần, tháng: báo trước 7 ngày, kẻo vừa mua đã ghi sắp hết hạn */ ? ['t-amb', 'Sắp hết hạn'] : ['t-grn', 'Đang dùng'];
    const rows = [];
    O.forEach((o) => ((PD) => o.lines.forEach((x, i) => {
      const it = x.k === 'app' && a.items.find((y) => y.cid === x.cid);
      const end = it ? it.end : x.endAt ? new Date(x.endAt) : null;
      const paid = PD[i];
      rows.push({ at: o.at, what: x.k === 'app' ? (x.bundle ? x.course : 'Khóa ' + x.course) : x.name, pkg: x.k === 'app' ? x.name + (x.renew ? ' · gia hạn' : '') : x.sub || '', paid, code: o.promo, end, wait: it && it.wait ? A.endTx(it) : '', st: it && it.wait ? ['t-grn', 'Đang dùng'] : state(end, /^mentor/.test(x.k) ? 7 : 0), id: o.id, pay: o.pay, span: i === 0 ? o.lines.length : 0, total: o.total, n: o.lines.length });
    }))(paidOf(o)));
    const goiRoi = new Set(); /* gói tháng mở nhiều chặng: một dòng, không lặp từng chặng */
    a.items.forEach((x) => { const gk = (y) => (A.monthsOn() && y.bundle ? A.packKey(y.bundle) + '|' + (+y.at) + '|' + y.months : ''), goi = gk(x); if (goi && goiRoi.has(goi)) return; if (goi) goiRoi.add(goi); if (!O.some((o) => o.lines.some((l) => l.cid === x.cid || (l.cids || []).includes(x.cid)))) rows.push({ at: x.at, what: goi ? A.packTitle(x.bundle) : A.courseName(A.findCourse(x.cid) || x), pkg: (A.monthsOn() ? '' : x.bundle ? 'Trọn bộ ' : 'Khóa lẻ ') + x.months + ' tháng' + (x.ext ? ' · gia hạn ' + x.ext + ' tháng' : ''), paid: goi ? a.items.reduce((t, y) => t + (gk(y) === goi ? +y.price || 0 : 0), 0) : x.price, code: '', end: x.end, wait: x.wait ? A.endTx(x) : '', st: x.wait ? ['t-grn', 'Đang dùng'] : state(x.end), id: '', sample: true }); });
    /* Mentor của tài khoản mẫu không đi qua đơn: thêm dòng để khớp thẻ Mentor phía trên */
    { const M = A.mentor(), U = M.unl, mau = (x, end, ten, gia) => rows.push({ at: x.at, what: ten || x.name, pkg: '', paid: gia == null ? +x.price || 0 : gia, code: '', end, wait: '', st: state(end, 7), id: '', sample: true });
      M.buys.filter((x) => x.demo).forEach((x) => mau(x, A.mentorEnd(x.at, A.MENTOR_VALID))); if (U && U.demo) { const hai = U.tuan && U.months ? U.tuan : 0 /* tuần và tháng: hai lần mua nối tiếp */; mau(U, hai ? A.mentorEnd(U.at, 1) : M.uEnd, hai ? A.mentorPk('mm:1').name : '', hai ? U.price - hai : null); if (hai) mau(U, M.uEnd, A.mentorPk('mw:1').name, hai); } }
    rows.sort((p, q) => q.at - p.at);
    /* Chia trang theo đơn (đơn nhiều mục là một nhóm dòng gộp ô ngày mua), không cắt đôi một đơn */
    const G = []; rows.forEach((r) => { if (r.span || !r.id || !G.length) G.push([r]); else G[G.length - 1].push(r); });
    const PO = A.pager('orders', G, { rangeT: (A.UI_TEXT || {}).pgRangeOrders || 'Đơn {a}–{b} trong {n}' }), shownRows = PO.rows.flat();
    /* Chưa mua gì: thẻ Tài khoản phía trên đã nói và có nút Chọn lộ trình, ở đây chỉ còn chỗ nhập mã */
    if (!rows.length) return A.afi && A.afi.cfg().on !== false ? `<section class="card pad row" id="lich-su-mua"><h2 style="font-size:18px">${esc(A.uiTx('ohCodeT'))}</h2><a class="btn btn-sm b-o" href="${A.url.afi()}">${esc(A.afi.tx('profLink'))}</a></section>` : '';
    return `<section class="card pad stack" id="lich-su-mua"><div class="row"><h2 style="font-size:18px">Lịch sử mua</h2><span class="row" style="gap:8px">${A.afi && A.afi.cfg().on !== false ? `<a class="btn btn-sm b-o" href="${A.url.afi()}">${esc(A.afi.tx('profLink'))}</a>` : ''}${A.hien('muaThem') ? `<a class="btn btn-sm b-o" href="${A.url.goal ? A.url.goal(A.startExam()) : A.url.courses()}">Chọn lộ trình</a>` : '' /* hết hạn, chưa mua: thẻ Tài khoản phía trên đã có nút */}</span></div>
      ${rows.length ? `<details class="co-hd [&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7"${PO.used ? ' open' : ''}><summary>${esc(A.uiTx('ohShow', { n: G.length }))}</summary><div class="table-wrap" data-pgl="orders"><table class="format co-hist [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap max-640:[&_td]:whitespace-normal max-640:[&_td]:min-w-0"><thead><tr><th>Ngày mua</th><th>Sản phẩm</th><th>Gói</th><th>Đã trả</th><th>Mã giới thiệu</th><th>Hạn dùng</th><th>Trạng thái</th></tr></thead><tbody>${shownRows.map((r) => `<tr>
        ${r.span || !r.id ? `<td${r.span > 1 ? ` rowspan="${r.span}" class="co-ord"` : ''}>${A.fmtDate(r.at)}${r.id ? `<br><a href="${A.url.order(r.id)}" class="text-12">Đơn ${esc(r.id)}</a>${A.coHopDong && A.coHopDong(r.id) ? `<br><a href="#" class="text-12" data-hopdong="${esc(r.id)}">${esc(A.uiTx('hdBtn'))}</a>` : ''}${r.n > 1 ? `<br><small class="muted">${r.n} mục · ${A.money(r.total)}</small>` : ''}` : ''}</td>` : ''}<td><b>${esc(r.what)}</b></td><td data-l="Gói">${esc(r.pkg)}</td><td data-l="Đã trả">${A.money(r.paid)}</td>${r.span || !r.id ? `<td data-l="Mã giới thiệu"${r.span > 1 ? ` rowspan="${r.span}"` : ''} class="${r.span > 1 ? 'co-ord' : ''}${r.code ? '' : ' co-none'}">${r.code ? esc(r.code) : '–'}</td>` : ''}<td data-l="Hạn dùng">${r.wait ? esc(r.wait.replace(/^./, (c) => c.toUpperCase())) : r.end ? A.fmtDate(r.end) : 'Không giới hạn'}</td>
        <td data-l="Trạng thái"><span class="tag ${r.st[0]}">${r.st[1]}</span>${r.sample ? '<br><small class="muted">Tài khoản mẫu</small>' : ''}</td></tr>`).join('')}</tbody></table></div>${PO.html}</details>` : `<p class="muted">Bạn chưa mua gói nào.</p>`}</section>`;
  };
})(window.App);
