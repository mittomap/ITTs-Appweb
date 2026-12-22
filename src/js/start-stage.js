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
  const begun = (ex) => path(ex).some((id) => A.sessionsOf(id).some((s) => A.sessionStats(s).started));
  A.startOf = (ex) => { const v = (pf().starts || {})[ex]; return v && path(ex).includes(v) ? v : ''; };
  A.setStart = (ex, cid) => { if (!path(ex).includes(cid)) return; const p = pf(); p.starts = Object.assign({}, p.starts, { [ex]: cid }); A.store.save(); };
  /* Chặng đầu theo câu trả lời đã lưu ở tư vấn lộ trình; '' nếu chưa trả lời trình độ hoặc đang tư vấn kỳ thi khác */
  A.startFrom = (ex) => { try { const G = A.goalState, S = G && G.saved(); if (!S || S.exam !== ex || !(S.now || S.tested) || !S.goal) return ''; const R = G.run(G.get()), P = path(ex), c = R && R.ok ? (R.courses || []).map((x) => (A.findCourse(x.id) || {}).altOf || x.id).find((id) => P.includes(id)) : ''; return c || ''; } catch (e) { return ''; } };
  /* Vừa mua, hoặc vừa trả lời trình độ sau khi đã có khóa: nhận chặng đầu nếu chưa có và chưa học buổi nào */
  A.startAdopt = (ex, cid) => { const c = cid || A.startFrom(ex); if (c && !A.startOf(ex) && !begun(ex)) A.setStart(ex, c); };
  A.startNeed = (ex) => !!(A.auth && !A.auth.guest && whole(ex) && !A.startOf(ex) && !begun(ex));
  const stage = (id) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id] || {}; return I.from && I.to ? I.from + ' → ' + I.to : c.target; };
  A.startAsk = (ex) => (A.startNeed(ex) ? `<section class="card pad stack st-ask" aria-label="${esc(U('stAskT', { kythi: ex }))}"><h2 class="afi-t">${esc(U('stAskT', { kythi: ex }))}</h2>
    <div class="gl-opts gl-cards sub" style="--n:${Math.min(3, path(ex).length)}">${path(ex).map((id) => `<button type="button" data-ststage="${esc(ex)}|${esc(id)}">${esc(stage(id))}<small>${esc((A.findCourse(id) || {}).fit || '')}</small></button>`).join('')}</div>
    ${A.url.placement && A.goalState && A.goalState.testOn() ? `<a class="b-link" href="${A.url.placement(ex)}">${esc(U('stAskTest'))}</a>` : ''}</section>` : '');
  A.startAskAll = () => (A.examList ? A.examList() : []).map(A.startAsk).join('');
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-ststage]'); if (!b) return; e.preventDefault(); const [ex, id] = b.dataset.ststage.split('|'); A.setStart(ex, id); A.toast(U('stAskDone', { chang: stage(id) }), 'ok'); if (A.rerenderView) A.rerenderView(); });
})(window.App);
