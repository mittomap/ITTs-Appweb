/* Thành phần bán hàng dùng chung (23/12/2026): chọn Mentor theo ngày, tháng; dòng chiến dịch ưu đãi dưới thanh số tháng; Mentor, Giáo viên theo buổi.
   Dữ liệu: data/ban.js. Dùng ở Mua thêm (account.js), Thanh toán (checkout.js), Tư vấn đạt mục tiêu (goal.js), Học phí khách (guest.js) */
(function (A) {
  const esc = (x) => A.esc(x), U = (k, d, v) => String((A.UI_TEXT || {})[k] == null ? d : A.UI_TEXT[k]).replace(/\{(\w+)\}/g, (m, r) => (v && v[r] != null ? v[r] : m));
  const dmy = (s) => String(s).trim().split('-').reverse().join('/');

  /* ---------- Mentor theo ngày, tháng ---------- */
  const PRE = { md: 'day', mw: 'week', mm: 'month' }, KEY = { day: 'md', week: 'mw', month: 'mm' };
  const unit = (k) => (A.MENTOR_UNITS || {})[k];
  /* [mã, nhãn trên thanh chọn, đơn vị] của các cách mua đang bật */
  A.mentorModes = () => [['day', U('mtDay', 'Theo ngày'), U('mtDayU', 'ngày')], ['week', U('mtWeek', 'Theo tuần'), U('mtWeekU', 'tuần')], ['month', U('mtMonth', 'Theo tháng'), U('mtMonthU', 'tháng')]].filter((m) => { const x = unit(m[0]); return x && x.on !== false && +x.price > 0; });
  A.mentorMode = (id) => PRE[String(id || '').split(':')[0]] || '';
  A.mentorIdOf = (k, n) => KEY[k] + ':' + n;
  /* Mã gói cũ (trước 23/12/2026) trong đơn nháp, liên kết đã gửi: đổi sang mã mới */
  A.mentorId = (id, qty) => ({ mt1: 'md:' + Math.max(1, +qty || 1), mt5: 'md:5', mw1: 'mw:1', mw2: 'mw:2', mu1: 'mm:1', mu3: 'mm:3' }[id] || id || '');
  /* Mentor bán theo cấp (gói app VSTEP và APTIS, gói app TOEIC): đơn Mentor thuộc cấp nào. ky trống thì lấy cấp có gói app còn hạn dài nhất */
  A.mentorKy = (ky) => { if (ky) return ky; const L = A.account().active.map((x) => [x.wait ? Infinity : +x.end || 0, (A.findCourse(x.cid) || {}).exam]).filter((x) => x[1]).sort((a, b) => b[0] - a[0]); return (L[0] || [0, ''])[1] || ((A.targetField && A.targetField()) || {}).exam || 'VSTEP'; };
  /* Gói app của cấp đó còn mấy ngày */
  A.mentorConLai = (ky) => Math.max(0, ...A.account().active.filter((x) => A.packOf(A.mentorKy(ky)).includes((A.findCourse(x.cid) || {}).exam)).map((x) => +x.left || 0));
  A.mentorCapTen = (ky) => A.packOf(A.mentorKy(ky)).join(' và ');
  /* Mentor theo ngày, tháng cần có gói app còn hạn (anh chốt 30/12/2026). A.mentorCap(): số tháng Mentor mua thêm nhiều nhất để không dài hơn gói app đang có (đã có Mentor còn hạn thì nối tiếp sau hạn đó). -1: không có gói app còn hạn; 0: app còn dưới một tháng, chỉ mua được theo ngày */
  A.mentorCap = (ky) => { if (!A.appActive()) return -1; const cap = A.packOf(A.mentorKy(ky)), a = A.account().active.filter((x) => cap.includes((A.findCourse(x.cid) || {}).exam)); if (!a.length) return -1; const mx = A.unitMax(unit('month') || {}), end = Math.max(0, ...a.map((x) => +x.end || 0)); if (a.some((x) => x.wait)) return mx; const M = A.mentor(), from = new Date(Math.max(new Date().setHours(0, 0, 0, 0), M.unl && M.uLeft > 0 ? +M.uEnd : 0)); let m = 0; while (m < mx && +A.mentorEnd(+from, m + 1) <= end) m++; return m; };
  /* Mentor theo tháng mua cùng gói app n tháng: đi đúng số tháng của gói app, giá Mentor cộng thẳng vào giá app (anh 30/12/2026: bỏ gói App kèm Mentor) */
  A.mentorKem = (exam, n) => { const P = A.mentorPk('mm:' + n); return P ? Object.assign({}, P, { sub: U('mtKemSub', 'Cùng thời hạn với gói app. Ngày nào cũng gọi video hỏi bài được.') }) : undefined; };
  /* Một gói Mentor theo mã "md:3" (3 ngày), "mw:2" (2 tuần), "mm:1" (1 tháng) */
  A.mentorPk = (id) => { const [p, q] = A.mentorId(id).split(':'), k = PRE[p], X = k && unit(k); if (!X || X.on === false || !(+X.price > 0)) return undefined;
    const n = Math.min(A.unitMax(X), Math.max(1, Math.round(+q) || 1)), f = (t) => String(t || '').replace(/\{n\}/g, n).replace(/\{hanMentor\}/g, A.MENTOR_VALID);
    return { id: p + ':' + n, unit: k, n, name: f(X.name), sub: f(X.sub), price: A.unitPrice(X, n), tam: !!X.tam, days: k === 'week' ? n * 7 : 0, months: k === 'month' ? n : 0 }; };
  /* Tên gói Mentor đang có (tuần và tháng mua nối tiếp dồn vào một hạn): gọi đúng cách mua như ở chỗ bán. Bản lưu trước 23/12/2026 còn tên "Mentor không giới hạn" cũng đổi theo */
  A.mentorGoi = (u) => { const low = (x) => x.charAt(0).toLowerCase() + x.slice(1), w = +(u || {}).days > 0, m = +(u || {}).months > 0 || !w; return 'Mentor ' + low(w && m ? U('mtMix', 'Theo tuần, tháng') : w ? U('mtWeek', 'Theo tuần') : U('mtMonth', 'Theo tháng')); };
  A.tamMark = (m) => (m && m.tam ? ` <i class="tag t-amb not-italic text-12 px-2 py-0.5 [vertical-align:2px]">${esc(U('giaTam', 'Giá tạm'))}</i>` : '');
  /* Thanh chọn cách mua + thanh trượt số lượng. o: { k: cách mua đang xem, n, sl: mã thanh trượt (data-gr), attr: thuộc tính nút (data-...), on: cách mua đang chọn ở thẻ khác } */
  A.mentorSeg = (k, attr, cls, on, onTx, ds) => { const M = ds || A.mentorModes(); return M.length > 1 ? `<div class="sh-seg${cls ? ' ' + cls : ''}" role="radiogroup" aria-label="${esc(U('mtHow', 'Cách mua Mentor'))}">${M.map((m) => `<button type="button" role="radio" ${attr}="${m[0]}" aria-checked="${m[0] === k}">${on && on === m[0] && m[0] !== k ? `<i role="img" title="${esc(onTx || 'đang chọn')}" aria-label="${esc(onTx || 'đang chọn')}">${A.icon.check(14)}</i>` : ''}${esc(m[1])}</button>`).join('')}</div>` : ''; };
  /* Thanh trượt số ngày, tháng Mentor (tran: số tháng nhiều nhất, theo hạn app): { moc, chu(v), nhan, vach } cho màn React (MucThemNua); A.mentorSlider: bản chuỗi */
  A.mentorThanh = (k, tran) => { const X = unit(k), m = A.mentorModes().find((x) => x[0] === k); if (!X || !m) return null; const mx = tran > 0 ? Math.min(tran, A.unitMax(X)) : A.unitMax(X), ST = Array.from({ length: mx }, (_, i) => i + 1), mid = mx > 6 ? [Math.round(mx / 2)] : ST.slice(1, -1), sao = A.starList(X);
    return { moc: ST, chu: (v) => v + ' ' + m[2] + ' · ' + A.money(A.unitPrice(X, v)), nhan: U('mtQty', 'Số {dv} hỏi Mentor', { dv: m[2] }), vach: A.vachMoc(ST, m[2], sao, sao.length ? [] : mid) }; };
  A.mentorSlider = (k, n, sl, tran) => { const T = A.mentorThanh(k, tran); if (!T) return ''; A.glFmt[sl] = T.chu;
    return `<div class="sh-mo px-3.5 pt-0.5 pb-2.5">${A.glSlider(sl, T.moc, Math.min(n, T.moc.length), T.chu, T.nhan, T.vach, null)}</div>`; };

  /* ---------- Chiến dịch ưu đãi ---------- */
  A.campTo = (c) => U('campEnd', 'đến hết {ngay}', { ngay: dmy(c.to) });
  /* Dòng dưới thanh số tháng. pr(m): giá màn hình đang tính cho m tháng (có thể khác giá mua mới: gia hạn không áp); sl: mã thanh trượt để nút chuyển mốc kéo giúp.
     Chỉ hiện khi có chiến dịch; lúc đó số tháng nào cũng có một dòng để khung không co giãn khi kéo */
  A.campWas = (n, exam, price) => { const Q = A.goalMonthPrice(A.GOAL, n, exam); return Q.camp && Q.was > price ? `<s class="co-was block text-14 font-medium text-mute text-right">${A.money(Q.was)}</s>` : ''; }; /* giá thường gạch ngay trên học phí */
  A.campGh = (exam) => { try { return !!A.packTerm(exam).has; } catch (e) { return false; } }; /* đang còn hạn gói: chiến dịch tắt ô Áp cả khi gia hạn thì mọi màn tính giá thường, như đơn thật (checkout.js) */
  A.moSug = (N) => +(N && (N.sg || N.gm)) || 0; /* số tháng app gợi ý mua theo A.moNeed: thường bằng số tháng cần (gm), có chiến dịch rẻ hơn thì là mốc ưu đãi (sg) */
  /* need: số tháng lộ trình cần. Đang ở mốc ưu đãi dài hơn mà rẻ hơn thì nói luôn lý do */
  /* Không có chiến dịch: bảng giá có mốc dài hơn mà không đắt hơn (5 → 6, 8 → 9 tháng) thì mời đổi, kèm nút; số tháng khác để trống một dòng cho khung khỏi nhảy khi kéo */
  const mocRe = (n, exam, pr, sl, need) => { const mx = A.goalMonthMax(A.GOAL), co = Array.from({ length: mx }, (_, i) => i + 1).some((m) => pr(m) > 0 && A.campBetter(m, exam, pr, mx)); if (!co) return ''; const b = A.campBetter(n, exam, pr, mx);
    if (b) { const hon = pr(n) - b.price; return `<p class="camp-l mx-0 mt-1.5 mb-0 text-14 leading-[1.5] text-ink min-h-11 [&_s]:text-mute" aria-live="polite"><span>${esc(hon > 0 ? U('moBetter', '{moc} tháng là {gia}, thấp hơn {thang} tháng {hon}.', { moc: b.m, gia: A.money(b.price), thang: n, hon: A.money(hon) }) : U('moSame', '{moc} tháng cũng giá {gia}.', { moc: b.m, gia: A.money(b.price) }))}</span> <button type="button" class="b-link" data-campto="${b.m}" data-campsl="${esc(sl)}">${esc(U('campPick', 'Chọn {moc} tháng', { moc: b.m }))}</button></p>`; }
    const nd = need > 0 && need < n && (A.campBetter(need, exam, pr, mx) || {}).m === n; return `<p class="camp-l mx-0 mt-1.5 mb-0 text-14 leading-[1.5] text-ink min-h-11 [&_s]:text-mute${nd ? '' : ' trong'}" aria-live="polite">${nd ? `<span>${esc(U('moNeedLow', 'Lộ trình cần {thang} tháng, giá {gia}. Gói {moc} tháng không đắt hơn nên app gợi ý {moc} tháng.', { thang: need, gia: A.money(pr(need)), moc: n }))}</span>` : '&nbsp;'}</p>`; };
  A.campLine = (n, exam, pr, sl, goal, noWas, need) => { if (!A.monthsOn()) return ''; const L = A.campLive(exam); if (!L.length) return mocRe(n, exam, pr, sl, need); const q = (m) => A.goalMonthPrice(A.GOAL, m, exam, goal), mx = A.goalMonthMax(A.GOAL);
    const M = [...new Set([].concat(...L.map(A.campMarks)))].filter((m) => m <= mx && q(m).camp && pr(m) <= q(m).price).sort((a, b) => a - b); if (!M.length) return mocRe(n, exam, pr, sl, need);
    const Q = q(n), b = M.includes(n) ? null : A.campBetter(n, exam, pr, mx), ds = M.length > 1 ? M.slice(0, -1).join(', ') + ' ' + U('campOr', 'hoặc') + ' ' + M[M.length - 1] : String(M[0]);
    return `<p class="camp-l mx-0 mt-1.5 mb-0 text-14 leading-[1.5] text-ink min-h-11 [&_s]:text-mute" aria-live="polite">${M.includes(n) ? `<span class="tag t-red">${esc(Q.camp.name)}</span> ${noWas ? '' : `<s class="co-was">${A.money(Q.was)}</s> `}<span>${esc(A.campTo(Q.camp))}</span>${need > 0 && need < n && pr(need) > pr(n) ? `<br><span>${esc(U('campNeed', 'Lộ trình cần {thang} tháng, giá {gia}. Gói {moc} tháng đang ưu đãi còn {giaMoc}.', { thang: need, gia: A.money(pr(need)), moc: n, giaMoc: A.money(pr(n)) }))}</span>` : ''}`
      : b ? `<span>${esc(U('campBetter', '{moc} tháng đang ưu đãi còn {gia}, thấp hơn {thang} tháng.', { moc: b.m, gia: A.money(b.price), thang: n }))}</span> <button type="button" class="b-link" data-campto="${b.m}" data-campsl="${esc(sl)}">${esc(U('campPick', 'Chọn {moc} tháng', { moc: b.m }))}</button>`
      : `<span>${esc(U('campIdle', 'Mua {moc} tháng đang có giá ưu đãi {het}.', { moc: ds, het: A.campTo(q(M[0]).camp) }))}</span>`}</p>`; };
  /* Bấm "Chọn 3 tháng": kéo thanh trượt giúp, mọi màn nghe input / change như khi học viên tự kéo */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-campto]'); if (!b) return; const r = document.getElementById('gl-r-' + b.dataset.campsl); if (!r) return; e.preventDefault(); e.stopPropagation();
    const i = r.dataset.stops.split(',').map(Number).indexOf(+b.dataset.campto); if (i < 0) return; r.value = i; ['input', 'change'].forEach((t) => r.dispatchEvent(new Event(t, { bubbles: true }))); const f = document.getElementById('gl-r-' + b.dataset.campsl); if (f) f.focus({ preventScroll: true }); }, true);
  /* Dải báo chiến dịch (Trang chủ, Khóa học, Học phí): cùng khung với dải Early bird (A.earlyBanner gọi khi không có Early bird). exam trống: gộp kỳ thi cùng giá */
  A.campBanner = (noBtn, exam) => { if (!A.monthsOn()) return ''; const X = exam ? [exam] : A.examList(), c = X.map((e) => A.campLive(e)[0]).find(Boolean); if (!c) return '';
    const mx = A.goalMonthMax(A.GOAL), G = {}; let M = []; X.forEach((e) => { const H = A.campMarks(c).filter((m) => m <= mx && (A.goalMonthPrice(A.GOAL, m, e).camp || {}).id === c.id); if (!H.length) return; M = [...new Set(M.concat(H))].sort((a, b) => a - b); const p = A.goalMonthPrice(A.GOAL, H[0], e).price / H[0]; (G[p] = G[p] || []).push(e); });
    const P = Object.keys(G); if (!P.length) return ''; const ds = M.length > 1 ? M.slice(0, -1).join(', ') + ' ' + U('campOr', 'hoặc') + ' ' + M[M.length - 1] : String(M[0]);
    const gia = P.length === 1 ? A.money(+P[0]) : P.map((p) => A.money(+p) + ' (' + G[p].join(', ') + ')').join(', ');
    return `<div class="exp-note bad eb-note" data-tour-at="early"><span class="exp-ic" aria-hidden="true">${A.icon.sparkle(20)}</span><p><b class="eb-l">${esc(c.name)}</b> <b>${esc(String(c.text || 'Mua {moc} tháng, mỗi tháng {gia}.').replace(/\{moc\}/g, ds).replace(/\{gia\}/g, gia))}</b><br><span class="muted">${esc(U('campUntil', 'Áp dụng {het}.', { het: A.campTo(c) }))}</span></p>${noBtn ? '' : `<a class="btn btn-sm b-r" href="${A.auth && A.auth.guest ? '#/khoa-hoc' : A.url.goal ? A.url.goal() : '#/khoa-hoc'}">${esc(U('campBtn', 'Xem học phí'))}</a>`}${A.adminMode && A.adminMode() ? `<span class="inline-flex items-center gap-1 px-2 py-0.75 rounded-8 bg-card border border-line text-ink2 normal-case tracking-[0] cursor-pointer" role="button" tabindex="0" data-admat="#/chien-dich" title="Sửa chiến dịch trong trình soạn">${A.icon.pen(13)} Sửa</span>` : ''}</div>`; };

  /* ---------- Mentor và Giáo viên (A.TUTOR; cách chọn, tính giá, khung hiện: A.k1* ở goal-calc.js) ---------- */
  A.k1Nho = {}; /* lựa chọn đang xem, giữ khi chuyển giữa Tư vấn, Học phí, cửa sổ Mua thêm */
  A.k1Coi = (ex) => { const N = A.k1Nho; return Object.assign({ ai: '', cach: '', goi: '', n: 0, q: 0 }, N, { ex }); };
  A.k1Giu = (S) => { A.k1Nho = { ai: S.ai, cach: S.cach, goi: S.goi, n: S.n, q: S.q }; return S; };
  /* Trang riêng của khách: Học cùng Mentor, Giáo viên 1-1 (anh 30/12/2026). A.nguoiKy(ai): các kỳ thi đang hiện mà người đó nhận dạy; trống = tắt mục trên thanh */
  A.NGUOI = { '#/hoc-cung-mentor': 'mentor', '#/giao-vien-1-1': 'gv' };
  A.nguoiKy = (ai) => A.examList().filter((e) => A.k1On(A.TUTOR, e) && (ai === 'gv' ? A.k1Goi(A.TUTOR, e, 'gv').length : A.k1Cach(A.TUTOR, { ex: e, ai: 'mentor' }).length));
  /* Thanh trượt chung của app; kéo thì cả dòng chữ lẫn tổng tiền đổi theo (A.k1Keo) */
  A.k1O = (o) => { const O = Object.assign({ icon: A.icon.chat(18) + ' ', dau: A.tamMark(A.TUTOR), han: A.MENTOR_VALID, phong: A.MENTOR_ROOM, csH: A.uiTx('refundUrl') }, o); O.thanh = (moc, n, chu, nhan, vach) => { A.glFmt.k1n = chu; return `<div class="sh-mo k1-sl">${A.glSlider('k1n', moc, n, chu, nhan, vach, null)}</div>`; }; return O; };
  A.k1Hoi = (S, o) => { const T = A.TUTOR || {}, C = S.thu || S.g || S.ten ? S : A.k1Xong(T, S, o); if (!C || !A.zaloGo) return; const [ask, dong] = A.k1Tin(T, C); A.zaloGo(C.ten || (T.text || {})[C.ai] || T.title, [dong], '', { ask }); };
  /* Dòng gói thử ở một chỗ (đang tắt). Không hợp mục tiêu, kỳ thi thì trống */
  A.k1ThuO = (at, ex) => { const T = A.TUTOR || {}; return A.k1ThuHtml(T, A.k1Thu(T, at, ex), ex, { icon: A.icon.chat(16) + ' ' }); };
  /* Bấm một mục: phần giải thích hiện dưới lưới, chưa thấy hết thì cuộn vừa đủ */
  A.k1Cuon = (goc, v) => { if (!/^goi:/.test(v)) return; const k = goc && goc.querySelector('.k1-ct'); if (k && k.firstChild) k.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  /* Khối .k1 nằm trong goc: nghe bấm ô, kéo thanh. lay() trả { S, o }, dat(S) vẽ lại. Trả hàm gỡ */
  A.k1Nghe = (goc, lay, dat) => {
    const bam = (e) => { const b = e.target.closest && e.target.closest('[data-k1],[data-k1hoi]'); if (!b || !goc.contains(b)) return; e.preventDefault(); const { S, o } = lay(), v = b.dataset.k1; if (!v) return A.k1Hoi(S, o);
      dat(A.k1Bam(Object.assign({}, S, (({ ai, cach }) => ({ ai, cach }))(A.k1Du(A.TUTOR, S, o))), v)); requestAnimationFrame(() => { const f = goc.querySelector(`[data-k1="${v}"]`); if (f) f.focus({ preventScroll: true }); A.k1Cuon(goc, v); }); };
    const thanh = (e) => (e.target.dataset && e.target.dataset.gr === 'k1n' && goc.contains(e.target) ? +e.target.dataset.stops.split(',')[+e.target.value] : 0);
    const keo = (e) => { const v = thanh(e); if (v) { const { S, o } = lay(); A.k1Keo(A.TUTOR, S, o, goc, v); } };
    const tha = (e) => { const v = thanh(e); if (!v) return; const { S, o } = lay(); dat(A.k1Tha(A.TUTOR, S, o, v)); requestAnimationFrame(() => { const r = goc.querySelector('[data-gr="k1n"]'); if (r) r.focus({ preventScroll: true }); }); };
    goc.addEventListener('click', bam); goc.addEventListener('input', keo); goc.addEventListener('change', tha);
    return () => { goc.removeEventListener('click', bam); goc.removeEventListener('input', keo); goc.removeEventListener('change', tha); }; };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-k1thu]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const C = A.k1Ma(A.TUTOR || {}, b.dataset.k1thu); if (C) A.k1Hoi(C); }, true);
})(window.App);
