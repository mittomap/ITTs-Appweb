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
  const begun = (ex) => { const P = path(ex); return P.concat((A.COURSES || []).filter((c) => c && P.includes(c.altOf)).map((c) => c.id)) /* cả bài của tốc độ khác */.some((id) => A.sessionsOf(id).some((s) => A.sessionStats(s).started)); };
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
  /* Chặng gốc chưa có bài nào mà tốc độ Nhanh đã có bài: học bản Nhanh, không để học viên chọn vào chỗ trống. '' nếu không cần đổi */
  const thayRong = A.startThay = (id) => { const c = A.findCourse(id); if (!c || c.altOf || A.courseHasLessons(c)) return ''; const f = A.COURSES.find((x) => x && x.altOf === id && !(A.curClass && A.curClass(x)) && A.curReady(x)); return f ? f.id : ''; };
  const valid = (ex, id) => (path(ex).includes(id) && !thayRong(id)) || (fastOk(ex, id) && (!!(A.findCourse(id) || {}).owned || whole(ex) || A.courseAccess(id) === 'on'));
  /* 28/12/2026: ba chặng APTIS có chương trình mới ở tốc độ Bình thường (mã bài có -tc-); 24 bài OLMS của từng chặng (aa2-N, ab1-N, ab2-N) thành tốc độ Nhanh.
     29/12/2026: ba chặng VSTEP cũng vậy (24, 27, 30 bài OLMS thành tốc độ Nhanh, mã ...ft), 30/12/2026 Bình thường đủ 36 bài mỗi chặng (mã -tc-).
     Ai đã có khóa từ trước ngày đổi và đang học dở 24 bài đó thì theo tiếp chương trình đó, không bị đưa về Bài 1. Học viên tự chọn tốc độ rồi (cờ doiTocDo) thì thôi xét. */
  const DOI = { APTIS: { ngay: Date.UTC(2026, 11, 28, 17), co: 'doiTocDo', ma: ['aptis-b2', 'aptis-b1', 'aptis-a2'] }, VSTEP: { ngay: Date.UTC(2026, 11, 29, 19), co: 'doiTocDoV', ma: ['vstep-b2', 'vstep-b1', 'vstep-a2'] } };
  const doiCu = (ex) => {
    const D = DOI[ex], p = pf(); const s = p.starts || {}; if (!D || p[D.co] || (s[ex] && !D.ma.includes(s[ex]))) return;
    const L = Object.keys(A.store.get().lessons || {}).filter((id) => A.didSes(id)), da = (cid) => A.sessionsOf(cid).some((x) => L.includes(x.id));
    const so = (k) => A.sessionsOf(k + 'ft').filter((x) => L.includes(x.id)).length, id = s[ex] || D.ma.filter((k) => so(k)).sort((a, b) => so(b) - so(a))[0]; /* chưa ghi chặng: chặng học nhiều bài nhất */ if (!id || !da(id + 'ft') || da(id) || !items().some((i) => +i.at < D.ngay /* kể cả gói cũ đã hết hạn rồi mua lại */ && (i.bundle === ex || D.ma.includes(i.cid)))) return; /* A.account() nặng, startOf được gọi rất nhiều lần: để điều kiện này sau cùng */
    p[D.co] = 1; p.starts = Object.assign({}, s, { [ex]: id + 'ft' }); A.store.save();
  };
  A.startOf = (ex) => { doiCu(ex); const v = (pf().starts || {})[ex]; if (!v) return ''; if (valid(ex, v)) return v; const n = thayRong(v); if (n && valid(ex, n)) { pf().starts[ex] = n; A.store.save(); return n; } /* ghi hẳn tốc độ đang học: sau này chặng gốc có bài thì học viên vẫn theo tiếp chương trình này */ const b = (A.findCourse(v) || {}).altOf; return b && path(ex).includes(b) ? b : ''; };
  A.setStart = (ex, cid0) => { const cid = thayRong(cid0) || cid0; if (!valid(ex, cid)) return; const p = pf(); if (DOI[ex]) p[DOI[ex].co] = 1; p.starts = Object.assign({}, p.starts, { [ex]: cid }); /* đổi chặng: thôi theo buổi gần nhất của chặng khác */ const st = A.store.get(), lc = st.lastLesson && A.courseOfSession ? A.courseOfSession(st.lastLesson) : ''; if (lc && lc !== cid && (A.findCourse(lc) || {}).exam === ex) st.lastLesson = null; A.store.save(); if (fastOk(ex, cid) && !(A.findCourse(cid) || {}).owned && A.applyOwned) A.applyOwned(); /* chặng nhịp nhanh của gói chung mở theo chặng vừa chọn */ };
  /* Chặng đầu theo câu trả lời đã lưu ở tư vấn lộ trình; '' nếu chưa trả lời trình độ hoặc đang tư vấn kỳ thi khác */
  A.startFrom = (ex, any) => { try { /* any: kể cả chặng nhịp nhanh chưa có trong tài khoản (lúc đang mua) */ const G = A.goalState, S = G && G.saved(); if (!S || S.exam !== ex || !(S.now || S.tested) || !S.goal) return ''; const R = G.run(G.get()), P = path(ex), c = R && R.ok ? (R.courses || []).map((x) => (fastOk(ex, x.id) && (any || valid(ex, x.id)) ? x.id : (A.findCourse(x.id) || {}).altOf || x.id)).find((id) => P.includes(id) || fastOk(ex, id)) : ''; return thayRong(c) || c || ''; } catch (e) { return ''; } };
  /* Vừa mua, hoặc vừa trả lời trình độ sau khi đã có khóa: nhận chặng đầu nếu chưa có và chưa học buổi nào */
  A.startAdopt = (ex, cid) => { const c = cid || A.startFrom(ex); if (c && !A.startOf(ex) && !begun(ex)) A.setStart(ex, c); };
  A.startNeed = (ex) => !!(A.auth && !A.auth.guest && whole(ex) && !A.startOf(ex) && !begun(ex) && A.studyExams().includes(ex)); /* kỳ thi kia trong gói chung chưa theo thì không hỏi */
  const stage = (id) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id] || {}; return I.from && I.to ? I.from + ' → ' + I.to : c.target; };
  /* Gói chung (VSTEP và APTIS) mà chưa theo kỳ thi nào, vd vừa nhận voucher: cho chọn kỳ thi trước, không mặc định VSTEP (đi thử thật 23/12/2026) */
  const kyChung = (ex) => { const P = A.packOf(ex).filter((x) => whole(x) && A.myExams(A.examList()).includes(x)); return P.length > 1 && !P.some((x) => A.startOf(x) || begun(x)) ? P : []; };
  const chonKy = (ex) => { const P = kyChung(ex); return P.length ? `<div class="sh-seg" role="radiogroup" aria-label="${esc(U('stAskEx'))}">${P.map((x) => `<button type="button" role="radio" data-stex="${esc(x)}" aria-checked="${x === ex}">${esc(x)}</button>`).join('')}</div>` : ''; };
  const hoiKy = (ex, mot) => !mot && kyChung(ex).length > 0; /* mot: đang ở trang khóa của đúng kỳ thi này, chỉ hỏi chặng */
  /* Chọn chặng rồi chọn tốc độ trong một màn (anh 24/12/2026: "chọn chặng rồi chọn tốc độ học luôn, giờ nó song hành mà"): dùng cho câu hỏi lúc mới có khóa và hộp Đổi chặng.
     Đổi chặng thì ba ô tốc độ đổi theo chặng đó; tốc độ chưa có chương trình ghi Đang soạn. Chọn chặng xong là có sẵn tốc độ (đang theo, hoặc Bình thường) nên bấm nút là học được ngay */
  const dangChon = {}; /* { VSTEP: mã khóa đang chọn trên màn, chưa ghi } */
  const chonHtml = (ex) => { const id = dangChon[ex] || '', c = A.findCourse(id), g = c && A.gocChang(c), O = A.tocDoCua(g || { id: '' }, id), hoc = A.startNeed(ex) ? '' : A.startOf(ex);
    const buoc = (n, t) => `<p class="ch-b m-0 flex items-center gap-2 font-bold"><i aria-hidden="true">${n}</i>${esc(t)}</p>`;
    return `<div class="ch-h" data-chbox="${esc(ex)}">${buoc(1, U('chStage'))}
      <div class="ch-g" role="radiogroup" aria-label="${esc(U('chStage'))}">${path(ex).map((x) => { const y = A.findCourse(x); return `<button type="button" role="radio" class="ch-c" data-ststage="${esc(ex)}|${esc(x)}" aria-checked="${!!g && g.id === x}"><b>${esc(stage(x))}</b><small>${esc(y.fit || '')}</small></button>`; }).join('')}</div>
      ${buoc(2, U('chSpeed'))}
      <div class="sp-g${g ? '' : ' chua'}" role="group" aria-label="${esc(U('chSpeed'))}">${O.map((o) => (g ? A.oTocDo(o, { why: 1, chon: 1, mo: !!o.c && o.c.id === id, tat: !!o.c && !valid(ex, o.c.id), at: o.c ? `data-stspeed="${esc(ex)}|${esc(o.c.id)}"` : '', nhan: o.c && o.c.id === hoc ? ['t-red', U('ownOn')] : null }) : A.oTocDo({ sp: o.sp, ten: o.ten, c: null }, { why: 1, trong: 1 }))).join('')}</div>
      ${g && A.startLift(ex, id) ? `<p class="m-0 text-ink2">${esc(U('stLift', { daura: A.startLift(ex, id) }))}</p>` : ''}
      <div class="ch-ok flex mt-1.5"><button type="button" class="btn b-r" data-stgo="${esc(ex)}"${g ? '' : ' disabled'}>${esc(g ? U('chGo', { chang: stage(g.id), tocdo: A.tenTocDo(A.speedOf(c)).toLowerCase() }) : U('chGo0'))}</button></div></div>`; };
  A.startAsk = (ex, mot) => (A.startNeed(ex) ? `<section class="card pad stack st-ask" aria-label="${esc(hoiKy(ex, mot) ? U('stAskEx') : U('stAskT', { kythi: ex }))}"><h2 class="afi-t">${esc(hoiKy(ex, mot) ? U('stAskEx') : U('stAskT', { kythi: ex }))}</h2>${mot ? '' : chonKy(ex)}${hoiKy(ex, mot) ? `<p class="b">${esc(U('stAskT', { kythi: ex }))}</p>` : ''}
    ${chonHtml(ex)}
    ${A.url.placement && A.goalState && A.goalState.testOn() ? `<a class="b-link" href="${A.url.placement(ex)}">${esc(U('stAskTest'))}</a>` : ''}</section>` : '');
  /* Đổi chặng, tốc độ sau khi đã chọn: làm ngay trên bậc thang của trang Khóa học (30/12/2026, thay hộp Đổi chặng). Đang ở đó thì đưa bậc thang vào giữa tầm mắt */
  A.startPick = (ex) => { const o = document.querySelector('#view .bt[data-ex="' + ex + '"]'); if (!o) { A.loc.hash = A.url.course(String(ex).toLowerCase()); return; }
    const bar = document.querySelector('.topbar'), y = o.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 12; scrollTo({ top: Math.max(0, scrollY + y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); const n = o.querySelector('[data-chang]'); if (n) n.focus({ preventScroll: true }); };
  /* Trả lời lại trình độ ở tư vấn sau khi đã có khóa: hỏi có xếp lại lộ trình theo chặng mới không */
  A.startOffer = (ex) => { const c = A.startFrom(ex), g = (id) => (A.findCourse(id) || {}).altOf || id; if (!c || !whole(ex) || !A.startOf(ex) || g(A.startOf(ex)) === g(c)) return; /* cùng chặng, chỉ khác tốc độ: không hỏi lại chặng */ A.dialog({ title: esc(U('stOfferT', { chang: stage(c) })), html: `<p class="muted">${esc(U('stChangeS'))}</p>`, ok: U('stOfferOk'), cancel: U('stOfferNo'), cls: 'dlg-sm' }).then((ok) => { if (ok) { A.setStart(ex, c); A.toast(U('stAskDone', { chang: stage(c) }), 'ok'); if (A.rerenderView) A.rerenderView(); } }); };
  /* Chọn chặng, tốc độ để học: MỘT cửa cho trang khóa (nút Học chặng này, Học theo tốc độ này), hộp Đổi chặng, câu hỏi lúc đầu. Chặng cao hơn mục tiêu đang đặt thì nâng mục tiêu theo (A.startLift: mức mới, '' nếu không phải đổi) */
  A.startValid = valid;
  A.startLift = (ex, id) => { const T = A.targetField ? A.targetField(ex) : null, c = A.findCourse(id) || {}, i = T && T.set ? T.opts.indexOf(String(T.val)) : -1, j = T ? T.opts.indexOf(String(c.target)) : -1; return i >= 0 && j > i ? String(c.target) : ''; };
  /* Xếp lịch theo kỳ thi khác: ngày thi đang đặt là của kỳ thi cũ nên cất lại, lấy ngày đã cất của kỳ thi mới (như nhận lộ trình ở tu-van/may.ts) */
  A.doiLich = (ex) => { const p = pf(), cu = A.focusExam() || (begun(ex) ? '' : (A.findCourse(A.myCourse()) || {}).exam) || ''; if (cu && cu !== ex) { const D = p.examDates || {}; p.examDates = Object.assign({}, D, { [cu]: p.examDate || '' }); p.examDate = D[ex] || ''; } A.setFocus(ex); };
  A.startGo = (ex, id) => { const c = A.findCourse(id), len = A.startLift(ex, id); if (!c || !valid(ex, id)) return; A.doiLich(ex); A.setStart(ex, id); if (len) A.setProfile('target:' + ex, len);
    A.toast(U('stAskDone', { chang: A.changTen(c) + (c.altOf && !/tốc độ/.test(A.changTen(c)) ? ', ' + A.tenTocDo(A.speedOf(c)) : '') }) + (len ? ' ' + U('stLifted', { daura: len }) : ''), 'ok'); };
  A.startAskAll = () => (A.examList ? A.examList() : []).map(A.startAsk).join('');
  document.addEventListener('click', (e) => { const q = e.target.closest && e.target.closest('[data-stpick]'); if (q) { e.preventDefault(); A.startPick(q.dataset.stpick); return; } const k = e.target.closest && e.target.closest('[data-stex]'); if (k) { e.preventDefault(); A.setFocus(k.dataset.stex); if (A.rerenderView) A.rerenderView(); return; } const b = e.target.closest && e.target.closest('[data-ststage],[data-stspeed],[data-stgo]'); if (!b) return; e.preventDefault(); const box = b.closest('[data-chbox]');
    if (!b.dataset.stgo) { const chang = b.dataset.ststage, [ex, id] = (chang || b.dataset.stspeed).split('|'), cu = dangChon[ex]; if (!chang || !cu || A.gocChang(A.findCourse(cu)).id !== id) { const dang = A.startOf(ex), nhanh = chang && (dang && A.gocChang(A.findCourse(dang)).id === id ? dang : A.startFast(ex)); dangChon[ex] = nhanh === id ? id : nhanh && A.findCourse(nhanh).altOf === id && valid(ex, nhanh) ? nhanh : chang ? thayRong(id) || id : id; } /* tốc độ đang theo, rồi tốc độ đã chọn ở tư vấn, thì chọn sẵn */
      if (box.closest('#view[data-re]')) A.rerenderView(); /* màn React tự sửa đúng chỗ đổi */ else box.outerHTML = chonHtml(ex);
      const m = document.querySelector(`[data-chbox="${ex}"] [${chang ? 'data-ststage' : 'data-stspeed'}="${ex}|${id}"]`); if (m) m.focus({ preventScroll: true }); return; }
    const ex = b.dataset.stgo, id = dangChon[ex], dx = b.closest('.dlg-back'); if (!id) return; if (dx) { const x = dx.querySelector('.dlg-x'); if (x) x.click(); } A.startGo(ex, id); delete dangChon[ex]; if (A.rerenderView) A.rerenderView(); });
  if (A.applyOwned) A.applyOwned(); /* A.startThay có rồi thì tính lại khóa đang có (checkout.js nạp trước file này) */
})(window.App);
