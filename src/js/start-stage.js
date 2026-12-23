/* Chặng bắt đầu của từng kỳ thi (docs/luong/hoc-vstep-aptis.md). Mua theo tháng hay được tặng là có mọi chặng của kỳ thi, nên app phải biết học viên bắt đầu ở đâu:
   lưu ở profile.starts = { VSTEP: '<mã chặng>' }. Người mua: lấy từ câu trả lời ở tư vấn lộ trình. Người chưa trả lời (được tặng, mua thẳng ở trang Học phí): hỏi một câu.
   Dùng ở: A.myCourse, A.goalLegs (views/pages.js), Lộ trình đến ngày thi (views/plan.js), thẻ Mục tiêu của tôi, Trang chủ, trang Thành viên đặc biệt. */
(function (A) {
  const esc = (s) => A.esc(s), U = (k, v) => A.uiTx(k, v);
  const path = (ex) => (A.pathOf ? A.pathOf(ex) : []).filter((id) => { const c = A.findCourse(id); return c && !c.altOf; });
  const pf = () => { const st = A.store.get(); return st.profile || (st.profile = {}); };
  const items = () => (A.account ? A.account().items || [] : []);
  /* Đang có trọn các chặng của kỳ thi, còn hạn */
  const whole = (ex) => items().some((i) => i.bundle === ex && i.left > 0) && path(ex).length > 1;
  A.startWhole = whole;
  const begun = (ex) => path(ex).some((id) => A.sessionsOf(id).some((s) => A.sessionStats(s).started));
  /* Gói chung VSTEP và APTIS: mua một lần có cả hai, nhưng học viên thường chỉ theo một. profile.focus = { ex, at }: kỳ thi đang theo, đặt khi mua (kỳ thi đã tư vấn), khi chọn chặng bắt đầu, khi đổi mục tiêu.
     Làm bài của kỳ thi khác sau lúc đó thì theo kỳ thi vừa học. A.focusExam(): '' nếu chưa rõ */
  A.setFocus = (ex) => { if (!ex) return; pf().focus = { ex, at: Date.now() }; A.store.save(); };
  A.focusExam = () => { const F = pf().focus || {}, L = A.store.get().lessons || {}, last = Math.max(0, ...Object.keys(L).map((k) => +(L[k] || {}).did || 0)), c = A.lastWork ? A.findCourse(A.lastWork()) : null; return F.ex && (+F.at >= last || !c) ? F.ex : (c && c.exam) || F.ex || ''; };
  /* Kỳ thi học viên đang thật sự theo: trong một gói chung, bỏ kỳ thi chưa học buổi nào, chưa đặt mục tiêu, chưa chọn chặng. Dùng ở Trang chủ, tab Mục tiêu của tôi */
  const theo = (ex) => A.focusExam() === ex || !!((pf().starts || {})[ex]) || begun(ex) || ((pf().goals || {})[ex] || {}).by === 'self';
  A.studyExams = () => { const X = A.myExams(A.examList()); if (!X.some((e) => A.packOf(e).length > 1)) return X; return X.filter((e) => { const P = A.packOf(e).filter((x) => X.includes(x)); return P.length < 2 || theo(e) || (!P.some(theo) && P[0] === e); }); };
  /* Chặng nhịp nhanh (altOf) có bài thật: đứng thay chặng gốc trong lộ trình khi tư vấn đã chọn nhịp này, để số buổi sau khi mua đúng số buổi lúc tư vấn (vòng chấm 6: tư vấn 16 buổi, mua xong ra 24 buổi) */
  const fastOk = (ex, id) => { const c = A.findCourse(id); return !!(c && c.altOf && path(ex).includes(c.altOf) && A.courseHasLessons(c)); };
  A.startFast = (ex) => { const v = A.startFrom(ex, true); return v && fastOk(ex, v) ? v : ''; };
  const valid = (ex, id) => path(ex).includes(id) || (fastOk(ex, id) && (!!(A.findCourse(id) || {}).owned || whole(ex)));
  A.startOf = (ex) => { const v = (pf().starts || {})[ex]; if (!v) return ''; if (valid(ex, v)) return v; const b = (A.findCourse(v) || {}).altOf; return b && path(ex).includes(b) ? b : ''; };
  A.setStart = (ex, cid) => { if (!valid(ex, cid)) return; const p = pf(); p.starts = Object.assign({}, p.starts, { [ex]: cid }); /* đổi chặng: thôi theo buổi gần nhất của chặng khác */ const st = A.store.get(), lc = st.lastLesson && A.courseOfSession ? A.courseOfSession(st.lastLesson) : ''; if (lc && lc !== cid && (A.findCourse(lc) || {}).exam === ex) st.lastLesson = null; A.store.save(); if (fastOk(ex, cid) && !(A.findCourse(cid) || {}).owned && A.applyOwned) A.applyOwned(); /* chặng nhịp nhanh của gói chung mở theo chặng vừa chọn */ };
  /* Chặng đầu theo câu trả lời đã lưu ở tư vấn lộ trình; '' nếu chưa trả lời trình độ hoặc đang tư vấn kỳ thi khác */
  A.startFrom = (ex, any) => { try { /* any: kể cả chặng nhịp nhanh chưa có trong tài khoản (lúc đang mua) */ const G = A.goalState, S = G && G.saved(); if (!S || S.exam !== ex || !(S.now || S.tested) || !S.goal) return ''; const R = G.run(G.get()), P = path(ex), c = R && R.ok ? (R.courses || []).map((x) => (fastOk(ex, x.id) && (any || valid(ex, x.id)) ? x.id : (A.findCourse(x.id) || {}).altOf || x.id)).find((id) => P.includes(id) || fastOk(ex, id)) : ''; return c || ''; } catch (e) { return ''; } };
  /* Vừa mua, hoặc vừa trả lời trình độ sau khi đã có khóa: nhận chặng đầu nếu chưa có và chưa học buổi nào */
  A.startAdopt = (ex, cid) => { const c = cid || A.startFrom(ex); if (c && !A.startOf(ex) && !begun(ex)) A.setStart(ex, c); };
  A.startNeed = (ex) => !!(A.auth && !A.auth.guest && whole(ex) && !A.startOf(ex) && !begun(ex) && A.studyExams().includes(ex)); /* kỳ thi kia trong gói chung chưa theo thì không hỏi */
  const stage = (id) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id] || {}; return I.from && I.to ? I.from + ' → ' + I.to : c.target; };
  /* Gói chung (VSTEP và APTIS) mà chưa theo kỳ thi nào, vd vừa nhận voucher: cho chọn kỳ thi trước, không mặc định VSTEP (đi thử thật 23/12/2026) */
  const kyChung = (ex) => { const P = A.packOf(ex).filter((x) => whole(x) && A.myExams(A.examList()).includes(x)); return P.length > 1 && !P.some((x) => A.startOf(x) || begun(x)) ? P : []; };
  const chonKy = (ex) => { const P = kyChung(ex); return P.length ? `<div class="sh-seg" role="radiogroup" aria-label="${esc(U('stAskEx'))}">${P.map((x) => `<button type="button" role="radio" data-stex="${esc(x)}" aria-checked="${x === ex}">${esc(x)}</button>`).join('')}</div>` : ''; };
  const hoiKy = (ex, mot) => !mot && kyChung(ex).length > 0; /* mot: đang ở trang khóa của đúng kỳ thi này, chỉ hỏi chặng */
  A.startAsk = (ex, mot) => (A.startNeed(ex) ? `<section class="card pad stack st-ask" aria-label="${esc(hoiKy(ex, mot) ? U('stAskEx') : U('stAskT', { kythi: ex }))}"><h2 class="afi-t">${esc(hoiKy(ex, mot) ? U('stAskEx') : U('stAskT', { kythi: ex }))}</h2>${mot ? '' : chonKy(ex)}${hoiKy(ex, mot) ? `<p class="b">${esc(U('stAskT', { kythi: ex }))}</p>` : ''}
    <div class="gl-opts gl-cards sub" style="--n:${Math.min(3, path(ex).length)}">${path(ex).map((id) => `<button type="button" data-ststage="${esc(ex)}|${esc(id)}">${esc(stage(id))}<small>${esc((A.findCourse(id) || {}).fit || '')}</small></button>`).join('')}</div>
    ${A.url.placement && A.goalState && A.goalState.testOn() ? `<a class="b-link" href="${A.url.placement(ex)}">${esc(U('stAskTest'))}</a>` : ''}</section>` : '');
  /* Đổi chặng sau khi đã chọn (thẻ Mục tiêu của tôi, Lộ trình): bài đã học vẫn giữ, lộ trình xếp lại từ chặng mới */
  A.startPick = (ex) => A.dialog({ title: esc(U('stChangeT', { kythi: ex })), cls: 'dlg-hub', html: `<p class="muted">${esc(U('stChangeS'))}</p><div class="gl-opts gl-cards sub" style="--n:1">${path(ex).map((id) => `<button type="button" data-ststage="${esc(ex)}|${esc(id)}" aria-pressed="${A.startOf(ex) === id}">${esc(stage(id))}<small>${esc((A.findCourse(id) || {}).fit || '')}</small></button>`).join('')}</div>` });
  /* Trả lời lại trình độ ở tư vấn sau khi đã có khóa: hỏi có xếp lại lộ trình theo chặng mới không */
  A.startOffer = (ex) => { const c = A.startFrom(ex); if (!c || !whole(ex) || !A.startOf(ex) || A.startOf(ex) === c) return; A.dialog({ title: esc(U('stOfferT', { chang: stage(c) })), html: `<p class="muted">${esc(U('stChangeS'))}</p>`, ok: U('stOfferOk'), cancel: U('stOfferNo'), cls: 'dlg-sm' }).then((ok) => { if (ok) { A.setStart(ex, c); A.toast(U('stAskDone', { chang: stage(c) }), 'ok'); if (A.rerenderView) A.rerenderView(); } }); };
  A.startAskAll = () => (A.examList ? A.examList() : []).map(A.startAsk).join('');
  document.addEventListener('click', (e) => { const q = e.target.closest && e.target.closest('[data-stpick]'); if (q) { e.preventDefault(); A.startPick(q.dataset.stpick); return; } const k = e.target.closest && e.target.closest('[data-stex]'); if (k) { e.preventDefault(); A.setFocus(k.dataset.stex); if (A.rerenderView) A.rerenderView(); return; } const b = e.target.closest && e.target.closest('[data-ststage]'); if (!b) return; e.preventDefault(); const dx = b.closest('.dlg-back'); if (dx) { const x = dx.querySelector('.dlg-x'); if (x) x.click(); } const [ex, id] = b.dataset.ststage.split('|'); if (A.startNeed(ex)) A.setFocus(ex); A.setStart(ex, id); A.toast(U('stAskDone', { chang: stage(id) }), 'ok'); if (A.rerenderView) A.rerenderView(); });
})(window.App);
