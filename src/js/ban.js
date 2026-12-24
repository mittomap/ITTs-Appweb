/* Thành phần bán hàng dùng chung (23/12/2026): chọn Mentor theo ngày, tuần, tháng; dòng chiến dịch ưu đãi dưới thanh số tháng; thẻ Học 1-1.
   Dữ liệu: data/ban.js. Dùng ở Mua thêm (account.js), Thanh toán (checkout.js), Tư vấn đạt mục tiêu (goal.js), Học phí khách (guest.js) */
(function (A) {
  const esc = (x) => A.esc(x), U = (k, d, v) => String((A.UI_TEXT || {})[k] == null ? d : A.UI_TEXT[k]).replace(/\{(\w+)\}/g, (m, r) => (v && v[r] != null ? v[r] : m));
  const dmy = (s) => String(s).trim().split('-').reverse().join('/');

  /* ---------- Mentor theo ngày, tuần, tháng ---------- */
  const PRE = { md: 'day', mw: 'week', mm: 'month' }, KEY = { day: 'md', week: 'mw', month: 'mm' };
  const unit = (k) => (A.MENTOR_UNITS || {})[k];
  /* [mã, nhãn trên thanh chọn, đơn vị] của các cách mua đang bật */
  A.mentorModes = () => [['day', U('mtDay', 'Theo ngày'), U('mtDayU', 'ngày')], ['week', U('mtWeek', 'Theo tuần'), U('mtWeekU', 'tuần')], ['month', U('mtMonth', 'Theo tháng'), U('mtMonthU', 'tháng')]].filter((m) => { const x = unit(m[0]); return x && x.on !== false && +x.price > 0; });
  A.mentorMode = (id) => PRE[String(id || '').split(':')[0]] || '';
  A.mentorIdOf = (k, n) => KEY[k] + ':' + n;
  /* Mã gói cũ (trước 23/12/2026) trong đơn nháp, liên kết đã gửi: đổi sang mã mới */
  A.mentorId = (id, qty) => ({ mt1: 'md:' + Math.max(1, +qty || 1), mt5: 'md:5', mw1: 'mw:1', mw2: 'mw:2', mu1: 'mm:1', mu3: 'mm:3' }[id] || id || '');
  /* Một gói Mentor theo mã "md:3" (3 ngày), "mw:2" (2 tuần), "mm:1" (1 tháng) */
  A.mentorPk = (id) => { const [p, q] = A.mentorId(id).split(':'), k = PRE[p], X = k && unit(k); if (!X || X.on === false || !(+X.price > 0)) return undefined;
    const n = Math.min(A.unitMax(X), Math.max(1, Math.round(+q) || 1)), f = (t) => String(t || '').replace(/\{n\}/g, n).replace(/\{hanMentor\}/g, A.MENTOR_VALID);
    return { id: p + ':' + n, unit: k, n, name: f(X.name), sub: f(X.sub), price: A.unitPrice(X, n), tam: !!X.tam, days: k === 'week' ? n * 7 : 0, months: k === 'month' ? n : 0 }; };
  /* Tên gói Mentor đang có (tuần và tháng mua nối tiếp dồn vào một hạn): gọi đúng cách mua như ở chỗ bán. Bản lưu trước 23/12/2026 còn tên "Mentor không giới hạn" cũng đổi theo */
  A.mentorGoi = (u) => { const low = (x) => x.charAt(0).toLowerCase() + x.slice(1), w = +(u || {}).days > 0, m = +(u || {}).months > 0 || !w; return 'Mentor ' + low(w && m ? U('mtMix', 'Theo tuần, tháng') : w ? U('mtWeek', 'Theo tuần') : U('mtMonth', 'Theo tháng')); };
  A.tamMark = (m) => (m && m.tam ? ` <i class="tag t-amb sh-tam">${esc(U('giaTam', 'Giá tạm'))}</i>` : '');
  /* Thanh chọn cách mua + thanh trượt số lượng. o: { k: cách mua đang xem, n, sl: mã thanh trượt (data-gr), attr: thuộc tính nút (data-...), on: cách mua đang chọn ở thẻ khác } */
  A.mentorSeg = (k, attr, cls, on, onTx) => { const M = A.mentorModes(); return M.length > 1 ? `<div class="sh-seg${cls ? ' ' + cls : ''}" role="radiogroup" aria-label="${esc(U('mtHow', 'Cách mua Mentor'))}">${M.map((m) => `<button type="button" role="radio" ${attr}="${m[0]}" aria-checked="${m[0] === k}">${on && on === m[0] && m[0] !== k ? `<i role="img" title="${esc(onTx || 'đang chọn')}" aria-label="${esc(onTx || 'đang chọn')}">${A.icon.check(14)}</i>` : ''}${esc(m[1])}</button>`).join('')}</div>` : ''; };
  /* Thanh trượt số ngày, tuần, tháng Mentor: { moc, chu(v), nhan, vach } cho màn React (MucThemNua); A.mentorSlider: bản chuỗi */
  A.mentorThanh = (k) => { const X = unit(k), m = A.mentorModes().find((x) => x[0] === k); if (!X || !m) return null; const mx = A.unitMax(X), ST = Array.from({ length: mx }, (_, i) => i + 1), mid = mx > 6 ? [Math.round(mx / 2)] : ST.slice(1, -1);
    return { moc: ST, chu: (v) => v + ' ' + m[2] + ' · ' + A.money(A.unitPrice(X, v)), nhan: U('mtQty', 'Số {dv} hỏi Mentor', { dv: m[2] }), vach: ST.filter((v) => v === 1 || v === mx || mid.includes(v)).map((v) => [v, v === mx && mx > 1 ? v + ' ' + m[2] : String(v)]) }; };
  A.mentorSlider = (k, n, sl) => { const T = A.mentorThanh(k); if (!T) return ''; A.glFmt[sl] = T.chu;
    return `<div class="sh-mo mt-sl">${A.glSlider(sl, T.moc, Math.min(n, T.moc.length), T.chu, T.nhan, T.vach, null)}</div>`; };

  /* ---------- Chiến dịch ưu đãi ---------- */
  A.campTo = (c) => U('campEnd', 'đến hết {ngay}', { ngay: dmy(c.to) });
  /* Dòng dưới thanh số tháng. pr(m): giá màn hình đang tính cho m tháng (có thể khác giá mua mới: gia hạn không áp); sl: mã thanh trượt để nút chuyển mốc kéo giúp.
     Chỉ hiện khi có chiến dịch; lúc đó số tháng nào cũng có một dòng để khung không co giãn khi kéo */
  A.campWas = (n, exam, price) => { const Q = A.goalMonthPrice(A.GOAL, n, exam); return Q.camp && Q.was > price ? `<s class="co-was camp-w">${A.money(Q.was)}</s>` : ''; }; /* giá thường gạch ngay trên học phí */
  A.campGh = (exam) => { try { return !!A.packTerm(exam).has; } catch (e) { return false; } }; /* đang còn hạn gói: chiến dịch tắt ô Áp cả khi gia hạn thì mọi màn tính giá thường, như đơn thật (checkout.js) */
  A.moSug = (N) => +(N && (N.sg || N.gm)) || 0; /* số tháng app gợi ý mua theo A.moNeed: thường bằng số tháng cần (gm), có chiến dịch rẻ hơn thì là mốc ưu đãi (sg) */
  /* need: số tháng lộ trình cần. Đang ở mốc ưu đãi dài hơn mà rẻ hơn thì nói luôn lý do */
  A.campLine = (n, exam, pr, sl, goal, noWas, need) => { const L = A.campLive(exam); if (!L.length || !A.monthsOn()) return ''; const q = (m) => A.goalMonthPrice(A.GOAL, m, exam, goal), mx = A.goalMonthMax(A.GOAL);
    const M = [...new Set([].concat(...L.map(A.campMarks)))].filter((m) => m <= mx && q(m).camp && pr(m) <= q(m).price).sort((a, b) => a - b); if (!M.length) return '';
    const Q = q(n), b = M.includes(n) ? null : A.campBetter(n, exam, pr, mx), ds = M.length > 1 ? M.slice(0, -1).join(', ') + ' ' + U('campOr', 'hoặc') + ' ' + M[M.length - 1] : String(M[0]);
    return `<p class="camp-l" aria-live="polite">${M.includes(n) ? `<span class="tag t-red">${esc(Q.camp.name)}</span> ${noWas ? '' : `<s class="co-was">${A.money(Q.was)}</s> `}<span>${esc(A.campTo(Q.camp))}</span>${need > 0 && need < n && pr(need) > pr(n) ? `<br><span>${esc(U('campNeed', 'Lộ trình cần {thang} tháng, giá {gia}. Gói {moc} tháng đang ưu đãi còn {giaMoc}.', { thang: need, gia: A.money(pr(need)), moc: n, giaMoc: A.money(pr(n)) }))}</span>` : ''}`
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
    return `<div class="exp-note bad eb-note" data-tour-at="early"><span class="exp-ic" aria-hidden="true">${A.icon.sparkle(20)}</span><p><b class="eb-l">${esc(c.name)}</b> <b>${esc(String(c.text || 'Mua {moc} tháng, mỗi tháng {gia}.').replace(/\{moc\}/g, ds).replace(/\{gia\}/g, gia))}</b><br><span class="muted">${esc(U('campUntil', 'Áp dụng {het}.', { het: A.campTo(c) }))}</span></p>${noBtn ? '' : `<a class="btn btn-sm b-r" href="${A.auth && A.auth.guest ? '#/khoa-hoc' : A.url.goal ? A.url.goal() : '#/khoa-hoc'}">${esc(U('campBtn', 'Xem học phí'))}</a>`}${A.adminMode && A.adminMode() ? `<span class="c-offer-ed" role="button" tabindex="0" data-admat="#/chien-dich" title="Sửa chiến dịch trong trình soạn">${A.icon.pen(13)} Sửa</span>` : ''}</div>`; };

  /* ---------- Học 1-1 ---------- */
  A.tutorRows = (exam) => { const T = A.TUTOR || {}; return T.on === false ? [] : (T.goals || []).filter((g) => g && g.on !== false && +g.price > 0 && (!exam || String(g.exam).toUpperCase() === String(exam).toUpperCase())); };
  A.tutorTx = (t, g) => { const T = A.TUTOR || {}, m = +T.appMonths || 0, V = Object.assign({ phut: T.mins, ngay: T.mentorDays, app: m && m % 12 === 0 ? m / 12 + ' năm' : m + ' tháng' }, g ? { buoi: g.sessions, kythi: g.exam, dau: g.goal } : {}); return String(t || '').replace(/\{(\w+)\}/g, (x, k) => (V[k] != null ? V[k] : x)); };
  /* goal: đầu ra đang chọn ở Tư vấn thì chỉ hiện dòng đó; trống thì hiện mọi đầu ra của kỳ thi, mỗi dòng một nút hỏi */
  A.tutorCard = (exam, goal, tag) => { const T = A.TUTOR || {}, all = A.tutorRows(exam), one = goal ? all.filter((g) => g.goal === goal) : [], L = one.length ? one : goal ? [] : all; if (!L.length) return ''; const h = tag || 'h2';
    const gifts = (T.gifts || []).filter((t) => t && !(/\{ngay\}/.test(t) && !(+T.mentorDays > 0)) && !(/\{app\}/.test(t) && !(+T.appMonths > 0)));
    return `<section class="tu11" data-tour-at="hoc-1-1"><div class="tu11-h"><${h}>${esc(T.title || 'Học 1-1 với giáo viên')}${A.tamMark(T)}</${h}><p class="muted">${esc(T.sub || '')}</p></div>
      <div class="tu11-g"><ul class="tu11-l">${gifts.map((t) => `<li>${A.icon.check(16)}<span>${esc(A.tutorTx(t))}</span></li>`).join('')}</ul>
      <div class="tu11-r">${L.map((g) => `<div class="tu11-i"><span class="sh-tx"><b>${esc(g.exam + ' ' + g.goal)}</b><small>${esc(A.tutorTx(T.row, g))}</small></span><b class="tu11-p">${A.money(+g.price)}</b><button type="button" class="btn btn-sm b-o" data-tutor="${esc(g.exam + '|' + g.goal)}" aria-label="${esc((T.btn || 'Hỏi tư vấn viên') + ' về học 1-1 ' + g.exam + ' ' + g.goal)}">${A.icon.zalo(16)} ${esc(T.btn || 'Hỏi tư vấn viên')}</button></div>`).join('')}</div></div></section>`; };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-tutor]'); if (!b || !A.zaloGo) return; e.preventDefault(); e.stopPropagation(); const [ex, g] = b.dataset.tutor.split('|'), r = A.tutorRows(ex).find((x) => x.goal === g); A.zaloGo('học 1-1 ' + ex + ' ' + g, [], '', { ask: A.tutorTx((A.TUTOR || {}).ask, r) }); }, true);
})(window.App);
