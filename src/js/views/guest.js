/* Phần chưa đăng nhập (anh 22/12/2026: "cái cần là giúp họ xác định họ cần học gì, trình độ hiện tại ra sao, lộ trình thế nào phù hợp,
   rồi mục trải nghiệm thì thiết kế riêng"; rồi "ý là a cần em thiết kế lại toàn diện").
   Thiết kế lại toàn diện 22/12/2026: Fable đề xuất 3 hướng, dựng thử, người duyệt độc lập chọn hướng "Tư vấn từng bước"
   (ảnh 3 hướng: docs/luong/ban-khoa.md mục Phần khách). Khung riêng cho khách: thanh trên có 3 mục (app.js GNAV), không menu trái.
   - Tư vấn lộ trình (Trang chủ khách, A.views.guestFind): mỗi màn một câu, 5 câu (tốc độ chọn ở kết quả): Thi gì → Cần đạt mức nào → Cần chứng chỉ khi nào
     → Trình độ hiện tại (làm bài 10 câu ngay tại chỗ, đề ngẫu nhiên không lặp, hoặc tự chọn) → Mỗi ngày học bao lâu.
     Máy tính: cột phải là lộ trình hình thành dần. Trả lời xong: màn kết quả (số tuần, các chặng, học phí với thanh trượt số tháng,
     Học thử Buổi 1 là nút chính, Zalo kèm tóm tắt). Câu trả lời lưu trên máy (A.goalState, localStorage 'itts-goal'), khách quay lại
     thì tiếp đúng câu đang dở, hoặc mở thẳng kết quả.
   - Trải nghiệm (A.views.tryHub, #/hoc-thu): mở bằng một câu học thật làm ngay (bé phản hồi), Buổi 1 từng chặng, đề luyện, thi thử, module.
   - Học phí (A.views.guestFee, #/khoa-hoc): khách chưa tư vấn thấy giá 1 tháng, học phí gồm gì, nút Tư vấn lộ trình; thanh trượt số tháng mở bằng Tự chọn số tháng. Đã tư vấn thì hiện lựa chọn, lý do và số tháng gợi ý.
   - Vừa đăng nhập (chưa mua gì): thẻ "Lộ trình của bạn" ở đầu Trang chủ (A.gfHomeCard, pages.js).
   Bài kiểm tra: A.GOAL.test.sets (data/goal.js, admin › Bán hàng › Trang chọn lộ trình). Chữ: admin › Chữ trên app (gf*, gx*, gt*, zs*). */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon, store } = A;
  const U = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));
  const G = () => A.GOAL || {};
  const GS = () => A.goalState;
  const nf = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
  const stg = (id) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id]; return !c ? id : c.altOf && A.stageRange(c) ? A.stageRange(c) + ' ' + A.speedTx(c) /* cùng cách gọi với sau khi mua */ : I && I.from && I.to ? I.from + ' → ' + I.to : c.exam + ' ' + c.target; };
  const firstLesson = (cids) => { const c = cids.map(A.findCourse).find((x) => x && A.courseHasLessons(x)); const s = c ? A.sessionsOf(c.id)[0] : null; return s ? { c, s, done: !!A.sessionStats(s).done } : null; };
  /* Ảnh chụp app thật (assets/gioi-thieu/, chép từ ảnh web giới thiệu chụp app). Đổi ảnh: admin › Chữ trên app, khóa gxImg_<tên> = đường dẫn ảnh */
  const img = (n, alt) => `<img src="${esc(U('gxImg_' + n.replace(/-/g, '_'), 'assets/gioi-thieu/' + n + '.webp'))}" alt="${esc(alt || '')}" loading="lazy" decoding="async">`;
  const cam = (m, z) => (A.buddyArt ? A.buddyArt(m || 'hi', z || 44) : '');

  /* ---------- Nút tư vấn: mở Zalo kèm tóm tắt lựa chọn (anh 22/12/2026). Bản chung A.zaloGo (account.js) hiện khung tóm tắt trước khi mở Zalo.
     Tin chỉ kể điều khách đã tự chọn, phần app tính ra nói rõ là "app gợi ý". */
  A.zaloNo = () => String((A.CONTACT || {}).zalo || '').replace(/\D/g, '');
  A.zaloAsk = (z) => A.zaloGo(z.topic || U('zaloTopic', 'lộ trình học'), z.lines || [], '', { ask: z.ask });

  /* ---------- Bài kiểm tra ngắn (làm ngay trong bước Trình độ) ---------- */
  const TKEY = 'itts-gf-test';
  const tGet = () => { try { return JSON.parse(sessionStorage.getItem(TKEY) || 'null'); } catch (e) { return null; } };
  const tSet = (t) => { try { if (t) sessionStorage.setItem(TKEY, JSON.stringify(t)); else sessionStorage.removeItem(TKEY); } catch (e) { /* bỏ qua */ } };
  /* Đề: A.GOAL.test.sets = [{ id, exam (trống = mọi kỳ thi), name, cut?, questions: [{q,o,a}] }]. Còn đọc dạng cũ (mảng các mảng câu, test.questions) */
  const setsRaw = (ex) => A.goalTestSets(G(), ex);
  const sets = (ex) => setsRaw(ex).map((x) => x.questions);
  const mix = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* Không lặp đề: nhớ các đề đã làm của từng kỳ thi (localStorage 'itts-gf-used'), lấy ngẫu nhiên trong các đề chưa làm; làm hết thì xoay vòng, trừ đề vừa làm.
     Thứ tự đáp án trộn mỗi lần */
  const UKEY = 'itts-gf-used', uGet = () => { try { return JSON.parse(localStorage.getItem(UKEY) || '{}') || {}; } catch (e) { return {}; } };
  const tStart = (ex) => { const L = sets(ex), RW = setsRaw(ex); if (!L.length) return null; const U0 = uGet(), idOf = (i) => String(RW[i].id || i), used = (U0[ex] || []).filter((id) => RW.some((x, i) => idOf(i) === id));
    let pool = L.map((x, i) => i).filter((i) => !used.includes(idOf(i))); if (!pool.length) { const last = used[used.length - 1]; pool = L.map((x, i) => i).filter((i) => L.length < 2 || idOf(i) !== last); U0[ex] = []; }
    const k = pool[Math.floor(Math.random() * pool.length)]; U0[ex] = (pool.length === L.length ? [] : U0[ex] || used).concat(idOf(k)); try { localStorage.setItem(UKEY, JSON.stringify(U0)); } catch (e) { /* bỏ qua */ }
    const t = { ex, set: k, i: 0, ans: {}, perm: L[k].map((q) => mix(q.o.length)) }; tSet(t); return t; };
  A.gfStartTest = (ex) => { const X = GS() && GS().get(); if (ex && X && X.exam !== ex) GS().set({ exam: ex, goal: '', now: '', tested: '', nowMode: 'self', gf: Object.assign({}, X.gf || {}, { unsure: 0, goal: 0, now: 0 }) }); const t = tStart(ex || (X && X.exam)); if (t) stepSet('now'); return t; };
  /* Xếp bậc: A.goalTestLevel (goal-calc.js), chung với trang Chọn lộ trình và web */
  const tLevel = (t) => A.goalTestLevel(G(), A.goalData(), t.ex, setsRaw(t.ex)[t.set], t.ans);
  const tLen = (ex) => (sets(ex)[0] || []).length, tMin = (ex) => ((A.GOAL || {}).test || {}).minutes || 5;
  function testPanel(t) {
    const QS = sets(t.ex)[t.set] || [], q = QS[t.i];
    if (!q) return '';
    const pct = Math.round(t.i / QS.length * 100);
    return `<div class="gf-test" aria-live="polite"><div class="gf-th"><b>${esc(U('gfTestT', 'Kiểm tra trình độ'))}</b><span class="muted">${esc(U('gfTestN', 'Câu {i}/{n}', { i: t.i + 1, n: QS.length }))}</span></div>
      <i class="gf-bar"><b style="width:${pct}%"></b></i>
      <p class="gf-q">${esc(q.q)}</p><div class="gl-opts gf-opts" role="radiogroup">${((t.perm || [])[t.i] || q.o.map((o, j) => j)).map((j) => `<button type="button" role="radio" data-gfa="${j}" aria-checked="${t.ans[t.i] === j}">${esc(q.o[j])}</button>`).join('')}</div>
      ${t.i + 1 === QS.length && t.ans[t.i] != null ? `<button type="button" class="btn b-r" data-gfa="${t.ans[t.i]}" data-gfend>${esc(U('gfEnd', 'Xem kết quả'))}</button>` : ''}
      <div class="gf-tf">${t.i ? `<button type="button" class="btn btn-sm b-o" data-gfprev>${icon.prev(14)} ${esc(U('gfPrev', 'Câu trước'))}</button>` : '<span></span>'}<button type="button" class="btn b-link gf-sub" data-gfquit>${esc(U('gfQuit', 'Dừng bài để tự chọn trình độ'))}</button></div>
      <small class="muted">${esc(U('gfTestNote', 'Câu hỏi đi từ dễ đến khó. Câu nào không biết, bạn cứ chọn đáp án thấy hợp lý nhất.'))}</small></div>`;
  }

  /* ---------- Trạng thái câu hỏi ---------- */
  const purposes = () => String(U('gfPurposes', 'Tốt nghiệp đại học = VSTEP B1 | Công chức, viên chức (thường là bậc 3) = VSTEP B1 | Tốt nghiệp thạc sĩ, giáo viên tiếng Anh = VSTEP B2 | Đi làm ở công ty nước ngoài = TOEIC 550 | Trường hoặc nơi làm yêu cầu APTIS = APTIS B1'))
    .split('|').map((x) => x.split('=')).filter((x) => x.length === 2).map(([l, v]) => { const [ex, goal] = v.trim().split(/\s+/); return [l.trim(), ex, goal || '']; }).filter((x) => GS().goals(x[1]).length);
  /* Mốc ngày thi, giờ học: một nguồn với tab Tư vấn và web (GOAL.whenWeeks, hpdOptions; anh chọn 23/12/2026). Mốc đang chọn không có trong dãy (chọn từ trước) thì hiện thêm một nút */
  const WHEN = (cur) => { const L = (G().whenWeeks || [4, 8, 13, 26]).map(Number); return L.concat(+cur > 0 && !L.includes(+cur) ? +cur : []).sort((a, b) => a - b).map((w) => [w, A.goalWhenTx(w)]).concat([['date', G().whenDate || 'Chọn ngày'], ['none', G().whenNone || 'Chưa có lịch']]); };
  const HPS = { 0.5: ['gxH05s', 'Ngày bận, học ít mà đều'], 1: ['gxH1s', 'Vừa đi làm, vừa học'], 1.5: ['gxH15s', 'Nhiều bạn chọn mức này'], 2: ['gxH2s', 'Nhanh hơn một chút'], 3: ['gxH3s', 'Khi bạn có nhiều thời gian'] };
  const HPD = () => { const cap = +G().mHpdCap > 0 ? +G().mHpdCap : 3; return (G().hpdOptions || [0.5, 1, 1.5, 2, 3]).map(Number).filter((h) => h > 0 && (h <= cap || h === 1)).map((h) => [h, A.goalHm(h), HPS[h] ? U(HPS[h][0], HPS[h][1]) : '']); };
  const STEPS = ['exam', 'goal', 'when', 'now', 'hpd']; /* tốc độ chọn ở màn kết quả, cạnh số buổi và nhãn kịp hay chưa (anh chọn 23/12/2026) */
  const SKEY = 'itts-gf-step';
  /* Nút Back của trình duyệt, vuốt back trên điện thoại: lùi một câu trong Tư vấn lộ trình, không thoát trang (mỗi câu là một mục lịch sử) */
  const gxPush = (k) => { try { history.pushState({ gx: k }, ''); } catch (e) { /* bỏ qua */ } };
  const gxPop = (e) => { const k = e.state && e.state.gx; if (!k || !document.querySelector('.gx-ask, .gx-res, .gx-top')) return; tSet(null); stepSet(k); if (A.rerenderView) A.rerenderView(); };
  const stepGet = () => { try { return sessionStorage.getItem(SKEY) || ''; } catch (e) { return ''; } };
  const stepSet = (k) => { try { if (k) sessionStorage.setItem(SKEY, k); else sessionStorage.removeItem(SKEY); } catch (e) { /* bỏ qua */ } };

  function state() {
    const S = GS().get(), f = S.gf || {}, ex = !f.trong && GS().goals(S.exam).length ? S.exam : ''; /* trong: vừa bấm Làm lại từ đầu, không lấy lại kỳ thi, đầu ra từ hồ sơ */
    const GL = ex ? GS().goals(ex) : [], goal = ex && GL.some((x) => x[0] === S.goal) ? S.goal : GL.length === 1 ? GL[0][0] : '';
    const LD = ex ? GS().ladder(ex) : [], nowOk = f.now && (S.nowMode === 'test' ? !!S.tested : LD.some((l) => l[0] === S.now));
    const t = tGet();
    const X = { S, f, ex, GL, testing: !!(t && ex && t.ex === ex && !t.done), goal: f.goal || GL.length === 1 ? goal : '', when: f.when ? (S.whenMode === 'none' ? 'none' : S.whenMode === 'date' ? (S.date && new Date(S.date + 'T23:59') > new Date() ? 'date' : '') : +S.when) : '', LD, now: nowOk ? (S.nowMode === 'test' ? S.tested : S.now) : '', hpd: f.hpd && +S.hpd ? +S.hpd : '' };
    const has = { exam: !!X.ex, goal: !!X.goal, when: X.when !== '', now: !!X.now, hpd: !!X.hpd };
    X.R = X.goal && X.now && !X.testing ? runOf(X) : null; X.speeds = X.R ? GS().paceList(X.R) : []; X.paceOk = X.speeds.length > 1 && S.paceFor === GS().paceSig(Object.assign({}, S, { exam: X.ex, goal: X.goal })); X.steps = X.bar = STEPS;
    X.left = X.steps.filter((k) => !has[k]); X.done = !X.left.length;
    const want = stepGet();
    X.step = X.testing ? 'now' : want === 'res' && X.done ? 'res' : X.steps.includes(want) && (want === 'exam' || X.ex) && (has[want] || X.steps.indexOf(want) <= X.steps.indexOf(X.left[0] || X.steps[X.steps.length - 1])) ? want : X.left[0] || 'res';
    return X;
  }
  const save = (p, f) => { const S = GS().get(); GS().set(Object.assign(p, { gf: Object.assign({}, S.gf || {}, f || {}) })); };
  const runAdd = (X) => GS().run(Object.assign({}, X.S, { exam: X.ex, goal: X.goal, plan: null })); /* kèm phần chọn thêm (Mentor, chấm bài): chỉ để tính tiền và đơn, số tuần trên màn vẫn từ runOf */
  const runOf = (X) => GS().run(Object.assign({}, X.S, { exam: X.ex, goal: X.goal, picks: null, plan: null }));
  const lbl = (list, v) => ((list || []).find((x) => String(x[0]) === String(v)) || [, v])[1];
  const nowLbl = (X) => lbl(X.LD, X.now) + (X.S.nowMode === 'test' && X.f.score ? ' · ' + X.f.score : '');
  const whenLbl = (w) => (w === 'date' ? U('gxWhenD', 'ngày {ngay}', { ngay: GS().get().date.split('-').reverse().join('/') }) : w === 'none' ? G().whenNone || 'Chưa có lịch' : A.goalWhenTx(+w));
  const hpdLbl = (h) => (HPD().find((x) => String(x[0]) === String(h)) || [, A.goalHm(+h)])[1];
  /* Những gì khách đã chọn: dòng tóm tắt bấm để sửa (điện thoại: ngay dưới thanh tiến độ) */
  const picks = (X) => [['exam', X.ex], ['goal', X.goal && X.goal], ['when', X.when !== '' && whenLbl(X.when)], ['now', X.now && nowLbl(X)], ['hpd', X.hpd && U('gxHpdV', '{gio} mỗi ngày', { gio: hpdLbl(X.hpd) })]].filter((x) => x[1]);
  const chips = (X, cur) => { const L = picks(X); return L.length ? `<div class="gx-picks" aria-label="${esc(U('gxPicksL', 'Bạn đã chọn, bấm để sửa'))}">${L.map(([k, v]) => k === cur ? `<span class="gx-pick on" aria-current="step">${esc(v)}</span>` : `<button type="button" class="gx-pick" data-gxstep="${k}" title="${esc(U('gxPickEdit', 'Bấm để sửa'))}">${esc(v)}${icon.pen(12)}</button>`).join('')}</div>` : ''; };

  /* ---------- Từng câu ---------- */
  const big = (k, list, cur) => `<div class="gx-opts" role="radiogroup">${list.map(([v, t, s, tag]) => `<button type="button" role="radio" data-gf="${k}" data-gv="${esc(String(v))}" aria-checked="${String(cur) === String(v)}"><span><b>${esc(t)}${tag ? ` <i class="sh-best">${esc(tag)}</i>` : ''}</b>${s ? `<small>${esc(s)}</small>` : ''}</span>${icon.next(18)}</button>`).join('')}</div>`;
  function stepBody(X) {
    const k = X.step, ex = X.ex;
    if (k === 'exam') {
      if (!ex && X.f.unsure) return { q: U('gfWhyQ', 'Bạn cần chứng chỉ để làm gì?'), b: big('purpose', purposes().map((p) => [p[1] + ' ' + p[2], p[0], U('gxSug', 'Gợi ý: {v}', { v: p[1] + (p[2] ? ' ' + p[2] : '') })]), '')
        + `<p class="gx-hint">${esc(U('gfWhyHint', 'Mỗi nơi có yêu cầu riêng, bạn nên hỏi lại nơi nhận chứng chỉ.'))}${A.zaloNo() ? ` <button type="button" class="btn b-link" data-gfzalo>${icon.zalo(16)} ${esc(U('gfWhyZalo', 'Hỏi tư vấn viên qua Zalo'))}</button>` : ''}</p><div class="gx-nav"><button type="button" class="btn btn-sm b-o" data-gf="exam" data-gv="">${icon.prev(14)} ${esc(U('gfPrev', 'Câu trước'))}</button></div>` };
      const D = { VSTEP: U('gxExV', 'Bậc 3, bậc 4 để tốt nghiệp, thi công chức, học thạc sĩ'), APTIS: U('gxExA', 'Kỳ thi của British Council, cho người cần B1 hoặc B2'), TOEIC: U('gxExT', 'Thường dùng khi đi làm, từ 450 đến 750 điểm') };
      return { q: U('gExamQ', 'Bạn thi gì?'), b: big('exam', A.goalExams(G(), A.goalData()).map((e) => [e, e, D[e] || '']).concat([['?', U('gUnsure', 'Chưa rõ'), U('gxExU', 'Bạn cho biết mục đích, app gợi ý kỳ thi')]]), ex) };
    }
    if (k === 'goal') return { q: U('gxGoalQ', 'Bạn cần đạt mức nào?'), b: big('goal', X.GL.map((x) => [x[0], x[0], x[1]]), X.goal) };
    if (k === 'when') return { q: U('gfWhenQ', 'Khi nào bạn thi?'), b: big('when', WHEN(X.when), X.when || (X.S.whenMode === 'date' && X.f.wd ? 'date' : '')) + (X.S.whenMode === 'date' && (X.f.wd || X.when === 'date') ? `<div class="gx-date"><input type="date" class="gl-date" id="gx-date" value="${esc(X.S.date || '')}" min="${A.today()}" aria-label="${esc(U('gxDateL', 'Ngày thi'))}"><button type="button" class="btn b-r" data-gxdate>${esc(U('gxDateB', 'Dùng ngày này'))}</button></div>` : '') + `<p class="gx-hint">${esc((G().hint || {}).when || '')}</p>` };
    if (k === 'now') {
      if (X.testing) return { q: '', b: testPanel(tGet()) };
      const canTest = GS().testOn() && sets(ex).length, tested = X.S.nowMode === 'test' && X.S.tested;
      const testB = canTest ? `<button type="button" class="gx-test${tested ? '' : ' rec'}" data-gftest><span class="gx-test-ic">${icon.test(22)}</span><span><b>${esc(tested ? U('gfRetest', 'Làm đề khác') : U('gxTestT', 'Làm bài {n} câu, khoảng {phut} phút', { n: tLen(ex), phut: tMin(ex) }))}</b><small>${esc(tested ? U('gxTestDone', 'Đề mới khác đề vừa làm.', { s: X.f.score || '' }) : U('gxTestS', 'Mất thêm khoảng {phut} phút, nhưng app chọn được chặng bắt đầu sát với bạn hơn.', { phut: tMin(ex) }))}</small></span>${icon.next(18)}</button>` : '';
      const mine = tested && X.f.selfNow && X.LD.some((l) => l[0] === X.f.selfNow) ? X.f.selfNow : '', diff = !!mine && mine !== X.S.tested, nn = String(X.f.nextNeed || '').split('|').filter(Boolean); /* vòng chấm 2: bài kiểm tra khác mức tự chọn thì nói vì sao và cho chọn */
      const resB = tested && X.f.score ? `<div class="gx-tres" role="status"><span class="gx-tres-ic">${icon.check(20)}</span><div><b>${esc(U('gxTestResT', 'Kết quả: đúng {s} câu', { s: X.f.score }))}</b>${diff ? `<p>${esc(U('gxTestDiff', 'Bạn tự chọn {tu}, bài kiểm tra xếp {muc}.', { tu: mine, muc: X.S.tested }))}${nn.length === 2 ? ' ' + esc(U('gxTestNeed', 'Đúng từ {can} câu thì app xếp {tren}.', { can: nn[0], tren: nn[1] })) : ''}</p><p class="gx-sm">${esc(U('gxTestWhy', 'Mức đang có khác thì số chặng khác, nên số tuần và học phí đổi theo. Bạn chọn mức nào cũng được.'))}</p>` : `<p>${esc(U('gxTestRes', 'App xếp bạn ở mức {muc}. Bạn vẫn đổi được ở danh sách bên dưới.', { muc: lbl(X.LD, X.S.tested) }))}</p>`}${((x) => (x && x.ex === X.ex && A.gtWrong ? A.gtWrong(sets(x.ex)[x.set] || [], x.ans) : ''))((() => { try { return JSON.parse(sessionStorage.getItem(TKEY + '-x') || 'null'); } catch (e) { return null; } })())}<div class="gx-tres-b"><button type="button" class="btn b-r gx-solid" data-gxstep="${X.left[0] || 'res'}">${esc(diff ? U('gxTestUse', 'Theo bài kiểm tra: {muc}', { muc: X.S.tested }) : U('gxTestGo', 'Dùng mức này, đi tiếp'))} ${icon.next(16)}</button>${diff ? `<button type="button" class="btn b-o" data-gf="now" data-gv="${esc(mine)}">${esc(U('gxTestKeep', 'Giữ mức tôi chọn: {tu}', { tu: mine }))}</button>` : ''}</div></div></div>` : '';
      return { q: U('gfNowQ', 'Hiện bạn đang ở trình độ nào?'), b: resB + testB + (canTest ? `<p class="gx-or">${esc(U('gxOr', 'Hoặc bạn tự chọn'))}</p>` : '') + big('now', X.LD.map((l) => [l[0], l[1]]), X.now)
        + (tested ? `<p class="gx-hint">${esc(U('gfTestHint', 'Bài này chưa kiểm tra Nghe, Nói, Viết. Bạn nên học thử Buổi 1 để xem có vừa sức không.'))}</p>` : '') };
    }
    if (k === 'hpd') return { q: U('gfHpdQ2', 'Mỗi ngày bạn học được bao lâu?'), b: big('hpd', HPD(), X.hpd) };
    return { q: '', b: '' };
  }

  /* Cột phải (máy tính): lộ trình hình thành dần theo câu trả lời */
  function preview(X) {
    if (!X.ex) return `<div class="gx-pv gx-pv0"><div class="gx-eb">${esc(U('gxPvT', 'Lộ trình của bạn sẽ hiện ở đây'))}</div><p>${esc(U('gxPvS', 'Bạn trả lời đến đâu, các chặng, số tuần và học phí hiện ra đến đó.'))}</p>
      <ol class="gx-legs gx-skel" aria-hidden="true"><li><i>1</i><b>${esc(U('gxSkLeg', 'Chặng ? → ?'))}</b><span>? ${esc(U('gfWeeks', 'tuần'))}</span></li><li><i>2</i><b>${esc(U('gxSkLeg', 'Chặng ? → ?'))}</b><span>? ${esc(U('gfWeeks', 'tuần'))}</span></li><li><i>${icon.timer(13)}</i><b>${esc(U('gfMockLeg', 'Luyện đề trước khi thi'))}</b><span>? ${esc(U('gfWeeks', 'tuần'))}</span></li></ol>
      <div class="gx-bub">${cam('hi', 40)}<span>${A.buddyName ? A.buddyName() : 'Bé Cam'}: ${esc(U('gxPvBub', 'Mình đi cùng bạn trong mỗi buổi học nha!'))}</span></div></div>`;
    let path = (A.pathOf ? A.pathOf(X.ex) : []).filter((id) => A.findCourse(id) && !A.findCourse(id).altOf);
    if (X.goal) { const gi = path.findIndex((id) => String(A.findCourse(id).target) === String(X.goal)); if (gi >= 0) path = path.slice(0, gi + 1); } /* đầu ra B1: dừng ở chặng tới B1, không hiện B1 → B2 */
    let legs = path.map((id) => [id, '']), note = U('gxPvLv', 'Chặng bắt đầu tùy vào trình độ của bạn.'), head = U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: X.ex, dau: X.goal || '' });
    if (X.goal && X.now) { const R = runOf(X); if (R.ok && R.courses.length && !R.cls) { const SP = A.goalSplit ? A.goalSplit(Object.assign({}, R, { weeks: R.ownW || R.weeks })) : [];
      legs = [...new Set(R.courses.map((c) => c.id))].map((id) => [id, X.hpd ? (SP.find((x) => x.id === id) || {}).weeks : '']); if (X.hpd && (SP.find((x) => x.id === 'mock') || {}).weeks) legs.push(['mock', SP.find((x) => x.id === 'mock').weeks]);
      note = X.hpd ? U('gxPvWk', 'Tổng cộng khoảng {tuan} tuần nếu bạn học {gio} mỗi ngày.', { tuan: R.ownW || R.weeks, gio: hpdLbl(X.hpd) }) : U('gxPvHpd', 'Số tuần sẽ hiện khi bạn chọn giờ học mỗi ngày.'); } }
    return `<div class="gx-pv"><div class="gx-eb">${esc(head)}</div><ol class="gx-legs">${legs.map(([id, w], i) => `<li${X.now ? '' : ' class="dim"'}><i>${id === 'mock' ? icon.timer(13) : i + 1}</i><b>${esc(id === 'mock' ? U('gfMockLeg', 'Luyện đề trước khi thi') : U('gfLeg', 'Chặng {ten}', { ten: stg(id) }))}</b>${w ? `<span>${esc(U('gfLegW', 'khoảng {tuan} tuần', { tuan: w }))}</span>` : ''}</li>`).join('')}</ol><p class="muted">${esc(note)}</p></div>`;
  }

  /* ---------- Học phí theo tháng: thanh trượt 1–12 có nút − / +, thông tin ngay dưới (dùng ở kết quả và trang Học phí) ---------- */
  const MOKEY = 'itts-g-mo';
  const mMax = () => Math.max(1, Math.round(+G().mMax || 12));
  /* Số tháng khách tự kéo chỉ giữ cho đúng lần tư vấn đó (gm): ra kết quả mới hay từ trang Học phí sang thì thanh về số gợi ý (anh 22/12/2026: chữ ghi 4 tháng mà thanh ở 6) */
  const moGet = (ex, gm, sig) => { const mM = mMax(); let v = 0; try { const o = JSON.parse(sessionStorage.getItem(MOKEY + '-' + ex) || 'null'); v = o && typeof o === 'object' && (+o.gm || 0) === (+gm || 0) && String(o.sig || '') === String(sig || '') ? +o.m || 0 : 0; } catch (e) { /* bỏ qua */ } return Math.min(mM, Math.max(1, v || gm || +G().mStart || 1)); };
  const moSet = (ex, m, gm, sig) => { try { sessionStorage.setItem(MOKEY + '-' + ex, JSON.stringify({ m, gm: +gm || 0, sig: sig || '' })); sessionStorage.setItem(MOKEY, m); } catch (e) { /* bỏ qua */ } };
  const moInfo = (m, ex, gm, legsN, N) => { const P = A.monthPlan ? A.monthPlan(m, ex) : null; if (!P) return '';
    const end = (A.moEnd ? A.moEnd(m) : new Date(Date.now() + m * 30 * 864e5)).toLocaleDateString('vi-VN'); /* tháng lịch, như hạn thật khi mua (checkout.js) */
    return `<div class="gx-moi"><div>
      <p>${esc(A.endLine(ex, m, U('gxMoEnd', 'Học tới {ngay}.', { kythi: ex, ngay: end })))}</p>
      <p class="gx-fit">${gm && A.moFit ? esc(A.moFit(m, N || { gm })) : ''}${gm && m !== gm ? ` <button type="button" class="b-link gx-mo-back" data-gxmo-to="${gm}">${esc(U('gxMoBack', 'Về {thang} tháng', { thang: gm }))}</button>` : ''}</p>${A.campLine(m, ex, (x) => A.monthPlan(x, ex).price, 'gxmo', '', true)}</div>
      <div class="gx-mop">${gm ? '' : `<small>${esc(U('gxMoSum', 'Tổng {thang} tháng', { thang: m }))}</small>`}${A.campWas(m, ex, P.price)}<b>${A.money(P.price)}</b></div></div>`; };
  /* Khối Bạn muốn thêm gì không (anh 23/12/2026): đúng khối của tab Tư vấn đạt mục tiêu, lựa chọn lưu chung nên đi theo tới đăng ký, thanh toán */
  const addUI = (R) => { const L = R && R.ok && !R.cls ? A.goalUI().addonsOf(R) : null; return L ? `<div class="gx-add"><h4>${esc(L[0])}${L[2] || ''}</h4>${L[1]}</div>` : ''; };
  const addCost = (R) => (R && R.ok ? R.totalPrice - R.planPrice : 0);
  const totHtml = (m, ex, add) => { const P = A.monthPlan && A.monthPlan(m, ex), X = G().text || {}; return P && add > 0 ? `<span>${esc(String(X.addAll || 'Tổng cộng'))}<small>${esc(String(X.addSum || '').replace('{gia}', A.money(add)))}</small></span><b>${A.money(P.price + add)}</b>` : ''; };
  const moBox = (ex, gm, legsN, N, lbl, solid, R) => { const mM = mMax(), m = moGet(ex, gm, (N || {}).sig), ST = Array.from({ length: mM }, (x, k) => k + 1);
    A.glFmt.gxmo = (v) => v + ' ' + U('gCcMonth', 'tháng');
    return `<div class="gx-mo" data-ex="${esc(ex)}" data-gm="${gm || 0}" data-need="${esc(N ? JSON.stringify(N) : '')}" data-sig="${esc((N || {}).sig || '')}"><div class="gx-moh">${lbl ? `<div class="gx-eb">${esc(lbl)}</div>` : `<b>${esc(U('gxMoT', 'Chọn số tháng học'))}</b>`}</div>
      ${A.glSlider('gxmo', ST, m, A.glFmt.gxmo, U('gMoPick', 'Kéo để chọn số tháng'), A.moMarks(ST, U('gCcMonth', 'tháng')), null)
        /* − và + đứng sát số tháng (thread audit 22/12/2026: nút nằm tận mép phải, xa con số) */
        .replace('<output', `<button type="button" class="gx-pm" data-gxmo="-1" aria-label="${esc(U('gxMoLess', 'Bớt một tháng'))}"${m <= 1 ? ' disabled' : ''}>−</button><output`).replace('</output>', `</output><button type="button" class="gx-pm" data-gxmo="1" aria-label="${esc(U('gxMoMore', 'Thêm một tháng'))}"${m >= mM ? ' disabled' : ''}>+</button>`)}
      <div id="gx-mo-info" aria-live="polite">${moInfo(m, ex, gm, legsN, N)}</div>
      ${addUI(R)}${R ? GS().oddsBox(R) : ''}<div class="gx-tot" id="gx-tot" data-add="${addCost(R)}" aria-live="polite">${totHtml(m, ex, addCost(R))}</div>
      <button type="button" class="btn ${solid ? 'b-r gx-solid' : 'b-o'} gx-buy" data-gxbuy="${m}">${esc(U('gxBuy', 'Mua {thang} tháng', { thang: m }))}</button><p class="gx-sm gx-pack">${esc(A.packNote(ex))}</p>${((t) => (t ? `<p class="gx-sm gx-norf">${esc(t)}</p>` : ''))((A.UI_TEXT || {}).swapNote != null ? A.UI_TEXT.swapNote : 'Học phí không hoàn lại.')}</div>`; }; /* vòng chấm 2: trang Học phí chưa nói không hoàn tiền; câu chung với giỏ hàng (UI_TEXT.swapNote) */
  const moInput = (e) => { const r = e.target; if (!r || !r.dataset || r.dataset.gr !== 'gxmo') return; const box = r.closest('.gx-mo'); if (!box) return;
    const m = r.dataset.stops.split(',').map(Number)[+r.value], ex = box.dataset.ex, gm = +box.dataset.gm || 0; moSet(ex, m, gm, box.dataset.sig);
    const el = document.getElementById('gx-mo-info'); if (el) el.innerHTML = moInfo(m, ex, gm, 0, (() => { try { return JSON.parse(box.dataset.need || 'null'); } catch (x) { return null; } })()); const tt = box.querySelector('#gx-tot'); if (tt) tt.innerHTML = totHtml(m, ex, +tt.dataset.add); const b = box.querySelector('[data-gxbuy]'); if (b) { b.dataset.gxbuy = m; b.textContent = U('gxBuy', 'Mua {thang} tháng', { thang: m }); }
    box.querySelectorAll('[data-gxmo]').forEach((x) => { x.disabled = x.dataset.gxmo === '-1' ? m <= 1 : m >= mMax(); }); };
  const moClick = (b) => { const box = b.closest('.gx-mo'); if (b.dataset.gxmoTo && box) { moSet(box.dataset.ex, +b.dataset.gxmoTo, +box.dataset.gm || 0, box.dataset.sig); return true; } /* nút Về số tháng gợi ý */
    if (b.dataset.gxmo && box) { const ex = box.dataset.ex, gm = +box.dataset.gm || 0; moSet(ex, Math.min(mMax(), Math.max(1, moGet(ex, gm, box.dataset.sig) + +b.dataset.gxmo)), gm, box.dataset.sig); return true; }
    if (b.dataset.gxbuy) { const ex = box ? box.dataset.ex : '', XB = state(), RB = XB.ex === ex && XB.goal && XB.now ? runAdd(XB) : null, cid = (RB && RB.ok && RB.courses.length && RB.courses[0].id) || (A.pathOf ? A.pathOf(ex) : [])[0]; /* chặng đầu của lộ trình khách vừa chọn (vòng chấm 2: chọn B1 lên B2 mà địa chỉ là aptis-a2) */ if (cid && A.checkout) A.checkout(Object.assign({}, box && box.querySelector('.gx-add') && RB && RB.ok ? RB.cart : {}, { items: [{ cid, plan: 'mo:' + b.dataset.gxbuy }] })); return false; }
    return undefined; };

  /* Tin gửi tư vấn viên (A.zaloMsg ghép câu): chỉ kể điều khách đã tự bấm chọn, phần app tính ra ghi "app gợi ý" */
  function summary(X) {
    if (!X.ex) return { ask: U('zsExamNo', 'mình chưa biết nên thi gì') };
    const L = [], now = lbl(X.LD, X.now);
    if (X.when !== '') L.push('+' + (X.when === 'none' ? U('zsWhenNo', 'chưa có ngày thi') : U('zsWhen', 'cần có chứng chỉ trong {v}', { v: whenLbl(X.when).replace(/^Trong /, '') })));
    if (X.now) L.push(A.zmNow(now) + (X.S.nowMode === 'test' && X.f.score ? ' ' + U('zsTest', '(bài kiểm tra trên app đúng {d} câu)', { d: X.f.score }) : ''));
    if (X.hpd) L.push((X.now ? '+' : 'mình ') + U('zsHpd', 'mỗi ngày học được khoảng {v}', { v: hpdLbl(X.hpd) }));
    if (X.goal && X.now) { const R = runOf(X);
      if (R.cls) L.push(U('zsCls', 'mình muốn hỏi lịch lớp cấp tốc {lop}', { lop: X.ex + ' ' + (A.findCourse(R.cls.cid).target || X.goal) })); else if (X.paceOk && GS().paceTx(R, R.pace)) L.push(U('zmPace', 'mình muốn học với tốc độ {nhip}', { nhip: GS().paceTx(R, R.pace).V.ten }));
      if (R.ok && R.courses.length && !R.cls /* lớp: tên lớp đã nói đủ */) { L.push(U('zsLegs', 'app gợi ý mình học chặng {chang}', { chang: [...new Set(R.courses.map((c) => c.id))].map((id) => stg(id)).join(', ') })); if (X.hpd) L.push('+' + U('zsWeeks', 'khoảng {tuan} tuần', { tuan: R.ownW || R.weeks })); /* cùng số tuần trên màn */ }
      const box = document.querySelector('.gx-mo'); if (box && box.dataset.ex === X.ex) { const m = moGet(X.ex, +box.dataset.gm || 0, box.dataset.sig), P = A.monthPlan && A.monthPlan(m, X.ex); if (P) L.push(U('zsMo', 'mình đang xem gói {thang} tháng, giá {gia}', { thang: m, gia: A.money(P.price) })); } }
    return { ask: U('zsExam', 'mình muốn thi {v}', { v: X.ex + (X.f.goal && X.goal ? ' ' + X.goal : '') }), lines: L };
  }

  /* ---------- Màn kết quả ---------- */
  function result(X) {
    const R = runOf(X), zal = A.zaloNo() ? `<button type="button" class="btn b-o" data-gfzalo>${icon.zalo(16)} ${esc(U('gfWhyZalo', 'Hỏi tư vấn viên qua Zalo'))}</button>` : '';
    const wrap = (b) => `<div class="gx-res">${b}</div>`;
    if (!R.ok) return wrap(`<div class="gx-card"><h2 class="gx-h">${esc(U('gfErrT', 'Chưa tính được lộ trình'))}</h2><p class="muted">${esc(U('gfErr', 'App chưa có chặng học cho mức này. Bạn chọn lại hoặc hỏi tư vấn viên nhé.'))}</p>${zal}</div>`);
    if (!R.courses.length) return wrap(`<div class="gx-card"><h2 class="gx-h">${esc(U('gfHaveT', 'Bạn đã đạt mức này'))}</h2><p class="muted">${esc(U('gfHave', 'Trình độ của bạn đã bằng mức này. Bạn chọn mục tiêu cao hơn nhé.'))}</p><button type="button" class="btn b-o" data-gxstep="goal">${esc(U('gxPickGoal', 'Chọn mục tiêu khác'))}</button> ${zal}</div>`);
    /* Một nguồn số: số tuần ở đúng số giờ học viên đang chọn (R.ownW); lớp có giáo viên giữ R.weeks. Chặng chia theo cùng số tuần, số tháng gợi ý, câu dưới thanh tháng cũng từ đây */
    const RW = R.cls ? R.weeks : (R.ownW || R.weeks);
    const ids = [...new Set(R.courses.map((c) => c.id))], SP = R.cls ? ((w) => [{ id: R.cls.cid, weeks: w }].concat(R.weeks > w ? [{ id: 'mock', weeks: R.weeks - w }] : []))(Math.ceil(R.courses[0].sessions / R.perWeek)) : A.goalSplit ? A.goalSplit(Object.assign({}, R, { weeks: RW })) : [], wk = (id) => (SP.find((x) => x.id === id) || {}).weeks;
    /* Số buổi, ngày xong, kịp hay không: A.goalHead, chung với tab Tư vấn và web */
    const PX = G().text || {}, SAY = A.goalSay(R, G()), HE = A.goalHead(R, G(), A.goalSoon(R)), late = HE.fit === 'late', fl = (t, V) => String(t || '').replace(/\{(\w+)\}/g, (m, k) => (k in V ? V[k] : m)), CV = R.cls ? { lop: R.perWeek, phut: R.cls.selfMin, tuan: R.weeks } : {};
    const I0 = (A.COURSE_INFO || {})[R.courses[0].id] || {}, kN = X.LD.findIndex((l) => l[0] === X.now), kF = X.LD.findIndex((l) => l[0] === String(I0.from || ''));
    const FC = R.courses.map((c) => A.findCourse(c.id)).find((c) => c && c.altOf);
    const PT = (id) => GS().paceTx(R, id).V;
    /* Chưa kịp: nút nhận số giờ ít nhất, hoặc chọn lại ngày thi */
    const minB = SAY.minH ? `<button type="button" class="btn btn-sm b-o gx-minb" data-gf="hpd" data-gv="${SAY.minH}">${esc(SAY.minBtn)}</button>` : late || (SAY.note && R.W) ? `<button type="button" class="btn btn-sm b-o gx-minb" data-gxstep="when">${esc(PX.whenBtn || 'Chọn lại ngày thi')}</button>` : '';
    const PB = GS().paceBox(X.S, R, 'data-gf'), sug = !PB && SAY.note && SAY.note !== HE.line ? `<div class="gx-psug"><p>${esc(SAY.note)}</p></div>` : '';
    const notes = [!FC && kN >= 0 && kF > kN ? U('gfBelow', 'Chặng đầu tiên dành cho người ở mức {muc} nên vài buổi đầu có thể hơi khó. Bạn học thử Buổi 1 trước nhé.', { muc: X.LD[kF][1] }) : '',
      !R.cls && !HE.open && R.courses.some((c) => !A.courseHasLessons(A.findCourse(c.id) || {})) ? U('gfSoon', 'Lộ trình này có chặng đang soạn bài và sẽ mở dần theo lịch.') : '',
      !R.cls && X.S.nowMode === 'test' && X.S.tested ? U('gfTestHint', 'Bài này chưa kiểm tra Nghe, Nói, Viết. Bạn nên học thử Buổi 1 để xem có vừa sức không.') : ''].filter(Boolean);
    const L1 = firstLesson(ids), gm = R.cls ? 0 : +(R.needMonths || (R.plan || {}).months || (R.plan || {}).mo || 0);
    const hpdSeg = `<div class="gx-hpd"><span>${esc(U('gfHpdQ', 'Mỗi ngày bạn học được bao lâu?'))}</span><div class="sh-seg" role="radiogroup">${HPD().concat(HPD().some((x) => +x[0] === +R.hpd) ? [] : [[+R.hpd]]).sort((a, b) => a[0] - b[0]).map(([h]) => `<button type="button" role="radio" data-gf="hpd" data-gv="${h}" aria-checked="${+R.hpd === h}">${esc(A.goalHpdTx(h))}</button>`).join('')}</div></div>`;
    const left = `<div class="gx-card gx-route"><div class="gx-eb">${esc(U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: R.exam, dau: R.goal }))}</div>
      <div class="gx-big">${esc(HE.big)}</div><p class="gl-sub">${esc(HE.sub)}</p>
      <p class="gx-st">${PB || !HE.tag ? '' : `<span class="tag t-${HE.tone}">${esc(HE.tag)}</span> `}${esc([HE.say, HE.line].filter(Boolean).join(' '))}</p>${minB}${HE.open ? `<p class="gl-hint gl-open">${esc(HE.open)}</p>` : ''}
      <p class="gl-fix">${icon.book(18)}<span>${esc(SAY.hours)}</span></p>${PB}${sug}${R.cls && HE.fit !== 'low' ? '' /* lớp học theo lịch cố định, đổi giờ học không đổi số tuần */ : hpdSeg}
      <ol class="gx-legs">${ids.map((id, i) => `<li><i>${i + 1}</i><b>${esc(U('gfLeg', 'Chặng {ten}', { ten: stg(id) }))}${A.curBtn(id)}</b>${wk(id) ? `<span>${esc(U('gfLegW', 'khoảng {tuan} tuần', { tuan: wk(id) }))}</span>` : ''}</li>`).join('')}${wk('mock') ? `<li><i>${icon.timer(13)}</i><b>${esc(U('gfMockLeg', 'Luyện đề trước khi thi'))}</b><span>${esc(U('gfLegW', 'khoảng {tuan} tuần', { tuan: wk('mock') }))}</span></li>` : ''}</ol>
      ${notes.map((n) => `<p class="gx-note">${esc(n)}</p>`).join('')}</div>`;
    const tryBtn = R.cls ? (A.zaloNo() ? `<button type="button" class="btn b-r gx-cta gx-solid" data-gfzalo>${icon.zalo(16)} ${esc(U('gfClsBtn', 'Hỏi lịch lớp qua Zalo'))}</button>` : '') : L1 && !L1.done ? `<a class="btn b-r gx-cta gx-solid" href="${A.url.lesson(L1.s.id)}">${esc(U('gxTrial', 'Học thử Buổi 1 chặng {ten}', { ten: A.stageRange(L1.c) || stg(L1.c.id) }))} ${icon.next(16)}</a>`
      : `<button type="button" class="btn b-r gx-cta gx-solid" data-login="save" data-login-tab="signup">${esc(U('gfSave', 'Tạo tài khoản để lưu lộ trình'))}</button><p class="gx-sm">${!L1 ? '' /* chưa có bài để học thử thì không nói đã học */ : `<span class="tag t-grn">${icon.check(13)} ${esc(U('gfTried', 'Bạn đã học thử Buổi 1'))}</span> `}<a href="#/hoc-thu">${esc(U('gfTryMore', 'Thử thêm đề luyện và module'))}</a></p>`;
    const right = `<div class="gx-card gx-buyc">${tryBtn}
      ${R.cls ? `<div class="gx-cls"><b>${esc(U('gfClsT', 'Lớp cấp tốc'))} ${esc(X.ex)} ${esc(R.goal)}</b><p class="muted">${esc(R.cls.fee ? U('gfFeeCls1', 'Học phí lớp {gia}. Tư vấn viên sẽ báo lịch học.', { gia: A.money(R.cls.fee) }) : U('gfFeeCls', 'Tư vấn viên sẽ báo riêng học phí và lịch lớp.'))}</p></div>`
        : `<div class="gx-sep"></div>${moBox(R.exam, gm, ids.length, gm ? Object.assign(A.moNeedOf(R), { gm }) : null, U('gxFeeT', 'Học phí'), false, runAdd(X))}<p class="gx-sm">${esc(U('gxFeeNote', 'Chưa gồm lệ phí thi.'))}</p>${A.zaloNo() ? `<button type="button" class="btn b-link" data-gfzalo>${icon.zalo(16)} ${esc(late ? U('gfLateZalo', 'Nhờ tư vấn viên tìm cách kịp ngày thi') : U('gxZalo', 'Hỏi thêm tư vấn viên qua Zalo'))}</button>` : ''}`}</div>`;
    return wrap(`<div class="gx-resg"><div class="gx-resl">${left}
      <div class="gx-after"><a class="gx-tile" href="#/hoc-thu"><span class="gx-tile-ic">${icon.play(20)}</span><span><b>${esc(U('gxAfterTry', 'Thử thêm đề luyện và thi thử'))}</b><small>${esc(U('gxAfterTryS', 'Vẫn chưa cần tài khoản'))}</small></span>${icon.next(16)}</a>
        <button type="button" class="gx-tile" data-login="save" data-login-tab="signup"><span class="gx-tile-ic">${icon.user(20)}</span><span><b>${esc(U('gfSaveLink', 'Tạo tài khoản miễn phí'))}</b><small>${esc(U('gfSaveHint', 'Lộ trình và phần đã học thử được giữ lại'))}</small></span>${icon.next(16)}</button></div></div>${right}</div>${R.cls ? '' : A.tutorCard(R.exam, R.goal)}
      <p class="gx-links"><button type="button" class="btn b-link" data-gfreset>${esc(U('gfReset', 'Làm lại từ đầu'))}</button></p>`);
  }

  /* Ảnh giờ học thật: chỉ ở câu đầu */

  /* ---------- Màn mở đầu (22/12/2026, anh: "app lúc chưa đăng nhập cần phải tạo được ấn tượng"; rồi chê bản làm thử một câu: "còn gì khác có giá trị cho khách lần đầu vào ko???").
     Giá trị cho người mới vào: biết ngay mình cần học gì, mất bao lâu, tốn bao nhiêu. Thẻ "Lộ trình của bạn" hiện sẵn một lộ trình (không phải biểu mẫu trống):
     chọn kỳ thi, mức cần đạt, mức đang có là lộ trình đổi ngay (các chặng, số tuần, học phí), cùng nguồn số với Tư vấn (GS().run, A.goalSplit, A.monthPlan).
     Bé là nhân vật chính, nói lộ trình bằng giọng của mình; đổi bé thì cả màn đổi màu. Lựa chọn ghi vào A.goalState như câu trả lời Tư vấn
     (chỉ khi khách bấm, giá trị gợi sẵn không tính là đã trả lời). Nút chính: Học thử Buổi 1 chặng đầu; Tính theo ngày thi (sang Tư vấn, câu còn thiếu). */
  const BE = { exam: 'Mình hỏi vài câu ngắn thôi, xong là có lộ trình cho bạn.', goal: 'Biết mức cần đạt thì mình mới chọn đúng chặng.', when: 'Có hạn thì mình chia tuần cho vừa sức bạn.', now: 'Làm 10 câu là biết bạn đang ở đâu. Hoặc bạn tự chọn cũng được.', hpd: 'Bạn chọn mức mình giữ đều được nha.' };
  const openEx = () => { const XS = A.goalExams ? A.goalExams(G(), A.goalData()) : ['VSTEP', 'APTIS', 'TOEIC'], se = (GS().get() || {}).exam, g = se && XS.includes(se) ? se : A.guestExam ? A.guestExam() : store.get().gExam; return { XS, ex: XS.includes(g) ? g : XS[0] }; }; /* kỳ thi đã chọn ở Tư vấn đứng trước, để màn đầu ra cùng số với Tư vấn */
  const exitB = () => `<a class="btn btn-sm b-link gx-exit" href="#/">${icon.x(14)} ${esc(U('gxExit', 'Về trang chủ'))}</a>`; /* thoát tư vấn: câu trả lời vẫn giữ, trang chủ có nút Xem tiếp */
  const openPick = () => { /* màn mở đầu: chỉ hiện điều khách đã chọn; chưa chọn thì không gợi sẵn, không ra số (anh 22/12/2026: "vừa vô lại thấy 7 tuần???") */
    const { XS } = openEx(), S = GS().get(), f = S.gf || {}, ex = S.exam && XS.includes(S.exam) ? S.exam : XS.length === 1 ? XS[0] : ''; /* app chỉ bán một kỳ thi: không có hàng chọn kỳ thi nên tự nhận */
    const GL = ex ? GS().goals(ex) : [], LD = ex ? GS().ladder(ex) : [];
    const goal = ex && f.goal && GL.some((g) => g[0] === S.goal) ? S.goal : GL.length === 1 ? GL[0][0] : '';
    const gi = LD.findIndex((l) => l[0] === goal), NL = goal ? (gi > 0 ? LD.slice(0, gi) : LD) : [];
    const sn = S.nowMode === 'test' && S.tested ? S.tested : S.now; /* đã làm bài kiểm tra ở Tư vấn: giữ mức đã kiểm */
    const now = goal && (f.now || (S.nowMode === 'test' && S.tested)) && NL.some((l) => l[0] === sn) ? sn : NL.length === 1 ? NL[0][0] : '';
    return { XS, ex, S, GL, NL, goal, now, hpd: +S.hpd || 1.5, hpdOn: !!f.hpd }; };
  /* Hình ảnh khách (anh 22/12/2026: "yêu cầu về ấn tượng anh nghĩ là ko đạt được điểm nào"): 3 hướng dựng thật, Fable chấm độc lập, thắng là "sân khấu sản phẩm":
     bên trái lời hứa + câu hỏi thẻ to; bên phải khung máy chiếu clip quay từ app thật (bộ dựng video của web), bé đứng cạnh nói; clip đổi theo kỳ thi. Quy tắc: docs/10 mục 49 */
  /* Cảnh cận, khổ dọc, quay từ app thật bằng scripts/clip-khach.js (assets/gioi-thieu/vd/<tên>.mp4 + .webp ảnh chờ): mỗi cảnh một khoảnh khắc, chữ đọc được trong khung điện thoại.
     Mỗi trang một cảnh đúng mục đích: mở đầu = chọn đáp án bé phản ứng (TOEIC: video dừng lại hỏi), chọn xong = lộ trình; Tư vấn = lộ trình; Trải nghiệm = chấm điểm thi thử; Học phí = sổ câu sai. */
  const CLIP = { '': 'be-cau', VSTEP: 'be-cau', APTIS: 'be-cau', TOEIC: 'video-hoi' };
  /* Bé nói theo từng lúc của clip: [giây, mặt bé, khóa chữ, chữ mặc định] (chữ sửa trong admin, nhóm gxSay_) */
  const SAY = {
    'be-cau': [[0, 'hi', 'gxSay_be1', 'Xem nè, bạn ấy đang làm câu hỏi trong buổi học.'], [3, 'think', 'gxSay_be2', 'Chọn sai là mình giải thích liền, khỏi đoán mò!']],
    'video-hoi': [[0, 'hi', 'gxSay_vh1', 'Bài giảng TOEIC chạy như video bình thường.'], [3.6, 'think', 'gxSay_vh2', 'Tới chỗ quan trọng, video dừng lại hỏi bạn.'], [8.2, 'win', 'gxSay_vh3', 'Trả lời xong mới học tiếp, nhớ lâu hơn hẳn!']],
    'lo-trinh': [[0, 'hi', 'gxSay_lt1', 'Có ngày thi, app chia việc tới đúng hôm đó.'], [2.6, 'ok', 'gxSay_lt2', 'Mở app ra là biết hôm nay học gì.']],
    'thi-thu-diem': [[0, 'win', 'gxSay_tt1', 'Nộp bài thi thử là có điểm liền.'], [4.2, 'think', 'gxSay_tt2', 'Có điểm từng kỹ năng, biết mình yếu chỗ nào.']],
    'so-cau-sai': [[0, 'think', 'gxSay_sc1', 'Câu nào sai, app ghi vào sổ cho bạn.'], [3.6, 'ok', 'gxSay_sc2', 'Bấm Làm lại câu này, ôn đúng chỗ còn yếu.']],
  };
  /* Giảm chuyển động hoặc tiết kiệm dữ liệu: chỉ ảnh chờ. Clip chỉ chạy khi đang trong tầm mắt (gxClipWatch). */
  const clipOf = (c, cls) => { const po = 'assets/gioi-thieu/vd/' + c + '.webp', rm = matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || '')));
    return `<div class="gx-dev ph${cls ? ' ' + cls : ''}">${!rm ? `<video data-gxv="${c}" src="assets/gioi-thieu/vd/${c}.mp4" poster="${po}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>` : `<img src="${po}" alt="" loading="lazy">`}</div>`; };
  /* Sân khấu: khung điện thoại chiếu cảnh + bé đứng cạnh khung, nói theo cảnh. fix = câu cố định (vd lộ trình của khách), khi đó bé không đổi lời theo clip */
  const stageOf = (c, fix, fixMood, sz) => { const L = SAY[c] || [], moods = fix ? [fixMood || 'win'] : [...new Set(L.map((x) => x[1]))];
    return `<div class="gx-stg" data-stg="${c}"${fix ? ' data-fix="1"' : ''}><div class="gx-stbe"><div class="gx-obub" aria-live="polite">${A.buddyName ? A.buddyName() : '<b>Bé Cam</b>'}<p>${fix || esc(U(L[0] ? L[0][2] : '', L[0] ? L[0][3] : ''))}</p></div><div class="gx-oart">${moods.map((m, i) => `<span data-mood="${m}"${i ? ' hidden' : ''}>${cam(m, sz || 96)}</span>`).join('')}</div></div>${clipOf(c)}</div>`; };
  document.addEventListener('timeupdate', (e) => { const v = e.target; if (!v || !v.dataset || !v.dataset.gxv) return; const st = v.closest('.gx-stg'); if (!st || st.dataset.fix) return; const L = SAY[v.dataset.gxv] || []; let k = 0; L.forEach((x, i) => { if (v.currentTime >= x[0]) k = i; });
    if (st.dataset.k === String(k)) return; st.dataset.k = k; const x = L[k], p = st.querySelector('.gx-obub p'); if (p) { p.textContent = U(x[2], x[3]); p.parentNode.classList.remove('gx-pop'); void p.offsetWidth; p.parentNode.classList.add('gx-pop'); }
    st.querySelectorAll('[data-mood]').forEach((m) => { m.hidden = m.dataset.mood !== x[1]; }); }, true);
  A.gxClip = clipOf;
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-gtex0]'); if (a && A.setGuestExam) A.setGuestExam(a.dataset.gtex0); }, true); /* ô Video tương tác: sang Trải nghiệm đúng kỳ thi TOEIC */
  const gxClipWatch = (() => { let io = null, stIo = null; const see = () => { if (!('IntersectionObserver' in window)) return; io = io || new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { v.play().catch(() => {}); } else if (!v.paused) v.pause(); }), { threshold: 0.35 });
    document.querySelectorAll('video[data-gxv]:not([data-gxo])').forEach((v) => { v.dataset.gxo = 1; v.muted = true; io.observe(v); })
    /* Bé nổi (trợ lý) ẩn khi bé sân khấu đang trong tầm mắt: một bé mỗi màn, không đè lên khung cảnh và nút trên điện thoại */
    stIo = stIo || new IntersectionObserver((es) => es.forEach((e) => { e.target.dataset.gxin = e.isIntersecting ? 1 : ''; document.documentElement.classList.toggle('gx-stg-in', !!document.querySelector('.gx-stg[data-gxin="1"]')); }), { threshold: 0.2 });
    document.querySelectorAll('.gx-stg:not([data-gxs])').forEach((g) => { g.dataset.gxs = 1; stIo.observe(g); }); };
    try { new MutationObserver(() => { if (!document.querySelector('.gx-stg')) document.documentElement.classList.remove('gx-stg-in'); if (document.querySelector('video[data-gxv]:not([data-gxo]), .gx-stg:not([data-gxs])')) see(); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) { /* bỏ qua */ } return see; })();
  const exSub = (e) => { const L = GS().goals(e).map((g) => g[0]); return L.length > 2 ? U('gxExRange', '{a} đến {b}', { a: L[0], b: L[L.length - 1] }) : L.join(', '); };
  function openView(X) {
    cuBack(); X = state();
    const O = openPick(), { XS, ex, GL, NL, goal, now, hpd } = O, done = !!(ex && goal && now);
    const R = done ? GS().run(Object.assign({}, O.S, { exam: ex, goal, now, nowMode: O.S.nowMode === 'test' && O.S.tested === now ? 'test' : 'self', hpd, whenMode: (O.S.gf || {}).when ? O.S.whenMode : 'none', picks: null, plan: null })) : { ok: false };
    /* Một nguồn số với Tư vấn: số tuần ở đúng số giờ đang chọn (R.ownW), chặng chia theo số đó, số tháng = số gợi ý chung (R.needMonths) */
    const RW = R.ok ? (R.cls ? R.weeks : (R.ownW || R.weeks)) : 0;
    const ids = R.ok ? [...new Set(R.courses.map((c) => c.id))] : [], SP = R.ok && A.goalSplit ? A.goalSplit(Object.assign({}, R, { weeks: RW })) : [], wk = (id) => (SP.find((x) => x.id === id) || {}).weeks;
    const gm = R.ok && !R.cls ? +(R.needMonths || (R.plan || {}).months || 0) : 0, P = gm ? (R.plan && +R.plan.months === gm ? R.plan : A.monthPlan ? A.monthPlan(gm, ex) : null) : null, /* giá đúng gói của R (theo đầu ra, có Early bird) như Tư vấn */ L1 = R.ok ? firstLesson(ids) : null;
    const stgF = (id, i) => { const I = (A.COURSE_INFO || {})[id]; return i === 0 && R.nowFrom && I && I.to ? R.nowFrom + ' → ' + I.to : stg(id); }; /* chặng đầu bắt đầu từ mức đang có (TOEIC 300 → 450), cùng cách ghi với Tư vấn */
    const short = (t) => { const v = String(t).replace(/^(Mới bắt đầu, |Khoảng |Đã có )/, ''); return v.charAt(0).toUpperCase() + v.slice(1); };
    const nowName = (v) => (NL.find((x) => x[0] === v) || [])[2] || v;
    /* Câu đang hỏi: thẻ to (chữ lớn là mức, dòng nhỏ là nghĩa của mức). Câu đã trả lời thu thành chip ở trên, bấm chip là hỏi lại câu đó */
    const tiles = (k, L, lab) => `<p class="gx-oq">${esc(lab)}</p><div class="gx-big${L.length > 4 ? ' n5' : L.length > 3 ? ' n4' : ''}" role="radiogroup" aria-label="${esc(lab)}">${L.map((x) => `<button type="button" role="radio" aria-checked="false" data-${k}="${esc(x[0])}"><b>${esc(x[1])}</b>${x[2] ? `<span>${esc(x[2])}</span>` : ''}</button>`).join('')}</div>`;
    /* Câu đã trả lời: vẫn hiện đủ lựa chọn trên một hàng gọn, lựa chọn đang chọn nổi hẳn (nền đậm, dấu chọn), bấm cái khác là đổi ngay và tính lại (docs/10 mục 51) */
    const row = (k, L, lab, cur) => `<div class="gx-orow2"><span class="gx-oq2">${esc(lab)}</span><div class="gx-pills" role="radiogroup" aria-label="${esc(lab)}">${L.map((x) => { const on = String(x[0]) === String(cur); return `<button type="button" role="radio" aria-checked="${on}" data-${k}="${esc(x[0])}">${on ? icon.check(14) : ''}${esc(x[1])}</button>`; }).join('')}</div></div>`;
    const ans = (XS.length > 1 && ex ? row('gxoex', XS.map((e) => [e, e]), U('gxRowEx', 'Kỳ thi'), ex) : '')
      + (goal && GL.length > 1 ? row('gxog', GL.map((g) => [g[0], g[0]]), U('gxRowGoal', 'Cần đạt'), goal) : '')
      + (now && NL.length > 1 ? row('gxon', NL.map((x) => [x[0], x[2] || x[0]]), U('gxRowNow', 'Đang ở'), now) : '');
    const ask = !ex ? tiles('gxoex', XS.map((e) => [e, e, exSub(e)]), U('gExamQ', 'Bạn thi gì?'))
      : !goal ? tiles('gxog', GL.map((g) => [g[0], g[0], g[1] || '']), U('gxOpenGoalQ', 'Bạn cần đạt mức nào?'))
      : !now ? tiles('gxon', NL.map((x) => [x[0], x[2] || x[0], short(x[1])]), U('gxOpenNowQ', 'Bây giờ bạn đang ở mức nào?'))
      : R.ok && !R.cls ? `<div class="gx-orow"><span>${esc(U('gxOpenHpd', 'Mỗi ngày bạn học được'))}</span><div class="sh-seg gx-oseg${O.hpdOn ? '' : ' gx-osug'}" role="radiogroup" aria-label="${esc(U('gxOpenHpd', 'Mỗi ngày bạn học được'))}">${HPD().map((h) => `<button type="button" role="radio" data-gxoh="${esc(h[0])}" aria-checked="${String(h[0]) === String(hpd)}">${esc(h[1])}</button>`).join('')}</div>${O.hpdOn ? '' : `<p class="gx-ohint">${esc(U('gxOpenHpdS', 'Đang tính theo mức nhiều bạn chọn, bấm để đổi'))}</p>`}</div>` : '';
    const route = !done ? ''
      : !R.ok || !ids.length ? `<p class="gx-onote">${esc(U('gxOpenNoRoute', 'Mức này cần tư vấn riêng. Bạn trả lời thêm vài câu để app tính kỹ hơn nhé.'))}</p>`
      : R.cls ? `<p class="gx-onote">${esc(U('gxOpenCls', 'Cấp tốc là lớp có giáo viên. Tư vấn viên sẽ báo lịch học.'))}</p>`
      : `<div class="gx-oout" aria-live="polite"><div class="gx-owk"><b>${esc(U('gxOpenWk', '{tuan} tuần', { tuan: RW }))}</b><span>${esc(U('gxOpenWkS', 'mỗi ngày học {gio}', { gio: hpdLbl(hpd) }))}</span></div>
        <ol class="gx-olegs">${ids.map((id, i) => `<li style="--w:${wk(id) || 1}"><b>${esc(U('gfLeg', 'Chặng {ten}', { ten: stgF(id, i) }))}</b>${wk(id) ? `<span>${esc(U('gfLegW', 'khoảng {tuan} tuần', { tuan: wk(id) }))}</span>` : ''}</li>`).join('')}${wk('mock') ? `<li class="mk" style="--w:${wk('mock')}"><b>${esc(U('gxOpenMock', 'Luyện đề'))}</b><span>${esc(U('gfLegW', 'khoảng {tuan} tuần', { tuan: wk('mock') }))}</span></li>` : ''}</ol>
        ${R.W && RW > R.W ? `<p class="gx-olate">${esc(U('gxOpenLate', 'Bạn thi sau {w} tuần, học {gio} mỗi ngày thì chưa kịp. Bấm Tính theo ngày thi để xem cách học cho kịp.', { w: R.W, gio: hpdLbl(hpd) }))}</p>` : ''}
        ${P ? `<div class="gx-ofee"><span>${esc(U('gxOpenFee', 'Học phí {thang} tháng', { thang: gm }))}</span><b>${A.money(P.price)}</b></div>` : ''}</div>`;
    const acts = done ? `<div class="gx-oacts">${L1 && !R.cls ? `<a class="btn b-r gx-solid" href="${A.url.lesson(L1.s.id)}">${esc(U('gxTrial', 'Học thử Buổi 1 chặng {ten}', { ten: stgF(L1.c.id, ids.indexOf(L1.c.id)) }))} ${icon.next(16)}</a>` : ''}
      <button type="button" class="btn ${L1 && !R.cls ? 'b-link' : 'b-r gx-solid'}" data-gxroute>${esc(X && X.done ? U('gxOpenRes', 'Xem lại lộ trình đầy đủ của bạn') : U('gxOpenMore', 'Tính theo ngày thi của bạn'))}</button></div>` : '';
    const card = `<div class="gx-oroute"><div class="gx-opts3">${ans ? `<div class="gx-anss">${ans}</div>` : ''}${ask}</div>${done ? `<div class="gx-ores2 gx-rise">${route}${acts}</div>` : `<p class="gx-owait">${esc(U('gxOpenWait', 'Chưa cần tài khoản, khoảng 30 giây.'))}</p>`}</div>`;
    const say = done && R.ok && ids.length && !R.cls ? esc(U(L1 ? 'gxOpenSay' : 'gxOpenSay2', L1 ? 'Từ {co} lên {dau} mất khoảng {tuan} tuần. Học thử Buổi 1 cùng mình nha!' : 'Từ {co} lên {dau} mất khoảng {tuan} tuần. Cho mình biết ngày thi để tính sát hơn nha!', { co: nowName(now), dau: goal, tuan: RW }))
      : esc(!ex ? U('gxOpenAsk1', 'Đây là buổi học thật trong app nè. Bạn thi gì để mình mở đúng phần cho bạn xem?') : !goal ? U('gxOpenAsk2', 'Bạn cần đạt mức nào của {kythi}?', { kythi: ex }) : !now ? U('gxOpenAsk3', 'Còn bây giờ bạn đang ở mức nào?') : U('gxOpenAsk4', 'Mức này cần tư vấn kỹ hơn một chút nha.'));
    const cont = !done && X && X.ex && (X.done || (GS().get().gf || {}).when) ? /* chỉ khi khách đã trả lời ở Tư vấn câu mà thẻ không hỏi (ngày thi) */ `<button type="button" class="btn b-link gx-ocont" data-gxstep="${X.done ? 'res' : X.left[0]}">${esc(X.done ? U('gxOpenRes', 'Xem lại lộ trình đầy đủ của bạn') : U('gxOpenCont', 'Xem tiếp lộ trình của bạn'))}</button>` : ''; /* khách quay lại: Tư vấn đang dở hoặc đã xong */
    const cap = done && R.ok && !R.cls ? U('gxCapLt', 'Lộ trình thật trong app của một bạn đang học') : U('gxCap', 'Quay từ app thật, không phải hình minh họa');
    /* Mở app ra là thấy gì: 3 ô clip (bấm là sang Trải nghiệm) + dải tối "Xem app của một bạn đang học" */
    const show = [[XS.includes('TOEIC') ? 'video-hoi' : 'lo-trinh', XS.includes('TOEIC') ? 'gxShow1' : 'gxShow1b', XS.includes('TOEIC') ? ['Video tương tác', 'Video dừng lại hỏi, bạn trả lời rồi học tiếp.'] : ['Lộ trình tới ngày thi', 'Mở app là biết hôm nay học gì.'], XS.includes('TOEIC') ? 'TOEIC' : '#/tu-van'], ['thi-thu-diem', 'gxShow2', ['Thi thử có điểm ngay', 'Nghe, Đọc có điểm ngay. Viết, Nói tự chấm.'], '#/thi-thu'], ['so-cau-sai', 'gxShow3', ['Sổ câu sai', 'Câu nào sai, app gom lại cho bạn ôn.'], '#/hoc-thu']];
    const tryOk = A.tryCan && A.tryCan();
    const showS = `<section class="gx-show gx-bleed" aria-labelledby="gx-show-h"><div class="gx-in"><h2 id="gx-show-h" class="gx-h2">${esc(U('gxShowH', 'Mở app ra là thấy gì'))}</h2>
      <div class="gx-shows">${show.map(([c, k, d, h]) => `<a class="gx-showt" href="${h === 'TOEIC' ? '#/hoc-thu' : h || '#/hoc-thu'}"${h === 'TOEIC' ? ' data-gtex0="TOEIC"' : ''}><div class="gx-thb">${clipOf(c, 'sm')}</div><div><b>${esc(U(k + 'T', d[0]))}</b><span>${esc(U(k + 'S', d[1]))}</span></div></a>`).join('')}</div>
      <div class="gx-demo">${cam('ok', 64)}<div><b>${esc(U('tryOpenLink', 'Xem app của một bạn đang học'))}</b><span>${esc(U('tryOpenS', 'Tiến độ, bài hôm nay, Hỏi Mentor. Không cần tài khoản.'))}</span></div>${tryOk ? `<button type="button" class="btn b-r gx-solid" data-trystart>${esc(U('tryCardBtn', 'Xem thử'))}</button>` : `<a class="btn b-r gx-solid" href="#/hoc-thu">${esc(U('gxSkipTry', 'Học thử ngay'))}</a>`}</div></div></section>`;
    /* Ai soạn bài: giáo viên thật (ảnh, tên, thành tích lấy từ web giới thiệu, sửa chữ ở admin gxGv*); không đặt số học viên, điểm, lời khen */
    const GV = [["nguyen-le-minh-chi", "Nguyễn Lê Minh Chí", "CEO & Founder IELTS The Tutors", "8.0 IELTS Overall"], ["nguyen-thi-ngoc-huyen", "Nguyễn Thị Ngọc Huyền", "Giáo viên tại IELTS The Tutors", "8.0 IELTS Listening"], ["le-trong-tin", "Lê Trọng Tín", "Giáo viên tại IELTS The Tutors", "8.0 IELTS Overall"], ["le-thuy-nguyen", "Lê Thuỷ Nguyên", "Cố vấn học tập", "8.5 IELTS Listening"]];
    const teamS = `<section class="gx-team gx-bleed" aria-labelledby="gx-team-h"><div class="gx-in"><h2 id="gx-team-h" class="gx-h2">${esc(U('gxTeamH', 'Ai soạn bài trong app'))}</h2><p class="gx-tsub">${esc(U('gxTeamS', 'Bài học, đề luyện do đội ngũ IELTS The Tutors biên soạn.'))}</p>
      <div class="gx-tms">${GV.map(([f, n, i, x], k) => `<figure class="gx-tm"><img src="assets/gioi-thieu/gv/gv-${f}.webp" alt="" loading="lazy" width="96" height="96"><figcaption><b>${esc(U('gxGv' + (k + 1) + 'N', n))}</b><span>${esc(U('gxGv' + (k + 1) + 'I', i))}</span><span class="tag t-red">${esc(U('gxGv' + (k + 1) + 'F', x))}</span></figcaption></figure>`).join('')}</div></div></section>`;
    setTimeout(gxClipWatch, 0);
    return `<section class="gx-open gx-bleed${done ? ' is-done' : ''}" aria-labelledby="gx-open-h"><div class="gx-in gx-og">
      <div class="gx-ohost">
        <div class="gx-eb">${esc(U('gxOpenTop', 'Luyện thi {ds}', { ds: XS.join(' · ') }))}</div>
        <h1 id="gx-open-h" class="gx-h1">${esc(U('gxOpenH', 'Học từng buổi, có bé kèm từng câu'))}</h1>
        <p class="gx-olead"><span class="gx-ol-l">${esc(U('gxOpenLead', 'Bài học, đề thi thử, sổ câu sai trong một app. Chọn kỳ thi, mức cần đạt, mức đang có là biết bạn cần học bao lâu, hết bao nhiêu.'))}</span><span class="gx-ol-s">${esc(U('gxOpenLeadM', 'Bài học, thi thử, sổ câu sai trong một app.'))}</span></p>
        ${card}
        ${cont ? `<div class="gx-ofoot">${cont}</div>` : ''}
      </div>
      <div class="gx-ostage">${stageOf(done && R.ok && !R.cls ? 'lo-trinh' : CLIP[ex] || CLIP[''], ex ? say : '', done && R.ok ? 'win' : 'ok')}
        <p class="gx-ocap">${esc(cap)}</p>
        <div class="gx-opick">${A.buddyChips ? A.buddyChips('') : ''}</div>
      </div>
    </div></section>${showS}${teamS}`;
  }

  A.views.guestFind = (mode) => ({ /* mode 'ask' = #/tu-van (tư vấn); không có = #/ trang chủ khách (màn mở đầu) */
    title: U('gfTitle', 'Tư vấn lộ trình'), edit: () => '#/chu-giao-dien',
    html() {
      const X = state(), acc = '';
      if (mode !== 'ask') return openView(X);
      if (X.step === 'res') return `${A.earlyBanner ? A.earlyBanner() : ''}<div class="gx-top">${exitB()}<div class="gx-steps">${X.steps.map((s, j) => `<button type="button" class="on" data-gxstep="${s}" aria-label="${esc(U('gxProgGo', 'Về câu {i}', { i: j + 1 }))}"></button>`).join('')}</div>${chips(X, '')}</div>${result(X)}${acc}`;
      const STEPS = X.steps, BAR = X.bar, i = STEPS.indexOf(X.step), B = stepBody(X), first = i === 0 && !X.f.unsure && !X.ex;
      const back = i > 0 && !X.testing ? `<button type="button" class="btn btn-sm b-o" data-gxstep="${STEPS[i - 1]}">${icon.prev(14)} ${esc(U('gfPrev', 'Câu trước'))}</button>` : '';
      const fwd = X.done && !X.testing ? `<button type="button" class="btn btn-sm b-o" data-gxstep="res">${esc(U('gxSeeRes', 'Xem lộ trình'))} ${icon.next(14)}</button>` : '';
      return `${A.earlyBanner ? A.earlyBanner() : ''}<div class="gx-ask"><section class="gx-qcol" aria-live="polite">${exitB()}
          <div class="gx-steps" role="progressbar" aria-valuemin="1" aria-valuemax="${BAR.length}" aria-valuenow="${i + 1}" aria-label="${esc(U('gxProg', 'Câu {i} trên {n}', { i: i + 1, n: BAR.length }))}">${BAR.map((s, j) => j < i && !X.testing ? `<button type="button" class="on" data-gxstep="${s}" aria-label="${esc(U('gxProgGo', 'Về câu {i}', { i: j + 1 }))}"></button>` : `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>
          ${chips(X, X.step)}
          ${X.testing ? '' : `<div class="gx-askbe">${cam(i === STEPS.length - 1 ? 'yay' : 'think', 40)}<p>${A.buddyName ? A.buddyName() : 'Bé Cam'}: ${esc(U('gxBe_' + X.step, BE[X.step] || ''))}</p></div>`}${X.testing ? '' : `<div class="gx-eb">${esc(first ? U('gxQ1Eb', 'Khoảng 1 phút, không cần tài khoản') : U('gxQEb', 'Câu {i}/{n}', { i: i + 1, n: BAR.length }))}</div><h1 class="gx-q">${esc(B.q)}</h1>`}
          ${B.b}
          ${back || fwd ? `<div class="gx-nav">${back}${fwd}</div>` : ''}
          ${first ? `<p class="gx-hint">${esc(U('gxSkip', 'Muốn xem trước?'))} <a href="#/hoc-thu">${esc(U('gxSkipTry', 'Học thử ngay'))}</a> · <a href="#/khoa-hoc">${esc(U('gxSkipFee', 'Xem học phí'))}</a></p>` : ''}
        </section><aside class="gx-pcol">${preview(X)}${X.testing ? '' : `<figure class="gx-pclip">${stageOf('lo-trinh', '', '', 64)}<figcaption>${esc(U('gxTvCap', 'Trả lời xong, lộ trình của bạn nằm trong app như thế này.'))}</figcaption></figure>`}</aside></div>
        ${acc}`;
    },
    mount() { try { const st = state().step; if (!history.state || history.state.gx !== st) history.replaceState(Object.assign({}, history.state, { gx: st }), ''); } catch (e) { /* bỏ qua */ } removeEventListener('popstate', gxPop); addEventListener('popstate', gxPop); },
    unmount() { removeEventListener('popstate', gxPop); },
    onChange(e) { if (!e.target.dataset || !(e.target.dataset.gadd || e.target.dataset.gr === 'gmq')) return undefined; const ui = A.goalUI(), r = ui.change(e); ui.keep(); return r; }, /* khối Bạn muốn thêm gì không */
    onInput: moInput,
    onClick(b) {
      const top = () => { const el = document.querySelector('.gx-qcol, .gx-res'); if (el && el.getBoundingClientRect().top < 0) scrollTo({ top: 0 }); };
      const go = (k) => { const was = stepGet() || state().step; stepSet(k); const now = state().step; if (now !== was) gxPush(now); setTimeout(top, 0); };
      const next = (cur) => { stepSet(''); const X = state(), STEPS = X.steps, ci = STEPS.indexOf(cur), lim = X.done ? STEPS.length : STEPS.indexOf(X.left[0]);
        const nx = X.done ? 'res' : X.left.length ? X.left[0] : ci >= 0 && ci + 1 < lim ? STEPS[ci + 1] : 'res'; stepSet(cur); go(nx); }; /* vòng chấm 2: đi tới câu CHƯA trả lời (trả lời ở màn đầu rồi thì không hỏi lại); sửa một câu cũ khi đã đủ thì về thẳng kết quả */
      const home = !document.querySelector('.gx-ask, .gx-top');
      if (b.dataset.gxstep) { tSet(null); if (home) { stepSet(b.dataset.gxstep); A.loc.hash = '#/tu-van'; return false; } go(b.dataset.gxstep); return true; }
      /* màn mở đầu: mỗi lần chọn = trả lời luôn câu đó của Tư vấn; chọn xong câu cuối thì đưa kết quả vào tầm mắt (điện thoại) */
      const showOut = () => setTimeout(() => { const o = document.querySelector('.gx-oroute .gx-oout'); if (o && o.getBoundingClientRect().bottom > innerHeight - 70) o.scrollIntoView({ block: o.offsetHeight > innerHeight - 200 ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, 60);
      if (b.dataset.gxoex) { const e = b.dataset.gxoex, X0 = GS().get(); store.get().gExam = e; store.save(); if (A.setGuestExam) A.setGuestExam(e);
        if (X0.exam !== e) GS().set({ exam: e, goal: '', now: '', tested: '', nowMode: 'self', gf: Object.assign({}, X0.gf || {}, { goal: 0, now: 0 }) }); return true; }
      if (b.dataset.gxog) { const O = openPick(), f = Object.assign({}, O.S.gf || {}, { goal: 1 }), P = { exam: O.ex, goal: b.dataset.gxog };
        const LD = GS().ladder(O.ex), gi = LD.findIndex((l) => l[0] === P.goal); if (O.now && gi > 0 && LD.findIndex((l) => l[0] === O.now) >= gi) { P.now = ''; P.tested = ''; P.nowMode = 'self'; f.now = 0; } /* đổi đầu ra thấp hơn mức đang có: hỏi lại mức đang có */
        GS().set(Object.assign(P, { gf: f })); showOut(); return true; }
      if (b.dataset.gxon) { const O = openPick(); GS().set({ exam: O.ex, now: b.dataset.gxon, nowMode: 'self', gf: Object.assign({}, O.S.gf || {}, { now: 1 }) }); showOut(); return true; }
      if (b.dataset.gxoh) { const O = openPick(); GS().set({ hpd: +b.dataset.gxoh, gf: Object.assign({}, O.S.gf || {}, { hpd: 1 }) }); return true; }
      if (b.dataset.gxroute != null) { const X1 = state(); stepSet(X1.done ? 'res' : X1.left[0]); A.loc.hash = '#/tu-van'; return false; }
      if (b.dataset.gpok) { GS().paceSet(GS().get(), b.dataset.gpok); return true; }
      if (b.dataset.gmode || b.dataset.gqty) { const ui = A.goalUI(), r = ui.click(b); ui.keep(); return r; }
      if (b.dataset.gf) {
        const k = b.dataset.gf, v = b.dataset.gv, X0 = state();
        if (k === 'exam') {
          if (v === '') { save({ exam: '', goal: '' }, { unsure: 0, goal: 0 }); stepSet('exam'); return true; }
          if (v === '?') { save({ exam: '', goal: '' }, { unsure: 1, goal: 0 }); stepSet('exam'); return true; }
          if (v !== X0.S.exam) save({ exam: v, goal: '', now: '', tested: '', nowMode: 'self' }, { unsure: 0, goal: 0, now: 0, score: '' }); else save({ exam: v }, { unsure: 0 });
          A.setGuestExam(v); tSet(null);
        }
        if (k === 'purpose') { const [ex, goal] = v.split(' '), LD = GS().ladder(ex), keep = ex === X0.S.exam && X0.now && goal && LD.findIndex((l) => l[0] === X0.now) < LD.findIndex((l) => l[0] === goal); /* cùng kỳ thi, mức đang có còn thấp hơn mục tiêu: giữ, không hỏi lại (vòng chấm 2) */
          save(keep ? { exam: ex, goal } : { exam: ex, goal: goal || '', now: '', tested: '', nowMode: 'self' }, keep ? { unsure: 0, goal: 1 } : { unsure: 0, goal: goal ? 1 : 0, now: 0 }); A.setGuestExam(ex); }
        if (k === 'goal') save({ goal: v }, { goal: 1 });
        if (k === 'when' && v === 'date') { save({ whenMode: 'date' }, { wd: 1, when: 0 }); stepSet('when'); setTimeout(() => { const x = document.getElementById('gx-date'); if (x) x.focus(); }, 60); return true; }
        if (k === 'when') save(v === 'none' ? { whenMode: 'none' } : { whenMode: 'range', when: +v, whenAt: A.today() }, { when: 1 });
        if (k === 'now') { save({ now: v, nowMode: 'self', tested: '' }, { now: 1, score: '', selfNow: '' }); tSet(null); }
        if (k === 'pace') { if (!GS().pacePick(GS().get(), X0.R, v)) setTimeout(() => { const x = document.querySelector('.gl-pask'); if (x && x.getBoundingClientRect().bottom > innerHeight - 90) x.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, 60); return true; }
        if (k === 'hpd') { save({ hpd: +v }, { hpd: 1 }); if (X0.step === 'res') return true; }
        next(X0.step); return true;
      }
      if (b.hasAttribute('data-gxdate')) { const v = (document.getElementById('gx-date') || {}).value; if (!v || v < A.today()) { A.toast(U('gxDateBad', 'Bạn chọn ngày thi sắp tới nhé')); return false; } save({ whenMode: 'date', date: v }, { when: 1, wd: 0 }); next('when'); return true; }
      if (b.hasAttribute('data-gftest')) { if (tStart(state().ex)) stepSet('now'); return true; }
      const t = tGet();
      if (t && b.dataset.gfa != null) {
        t.ans[t.i] = +b.dataset.gfa; const QS = sets(t.ex)[t.set] || [];
        if (t.i + 1 < QS.length) { t.i++; tSet(t); return true; }
        if (!b.hasAttribute('data-gfend')) { tSet(t); return true; } /* câu cuối: chọn xong bấm Xem kết quả, bấm nhầm còn sửa được */
        const r = tLevel(t), XT = state(), mine = XT.S.nowMode === 'self' && XT.f.now ? XT.S.now : XT.S.nowMode === 'test' ? (XT.f.selfNow || '') : ''; t.done = 1; tSet(t); save({ nowMode: 'test', tested: r.L[0], now: r.L[0] }, { now: 1, score: r.ok + '/' + r.n, selfNow: mine, nextNeed: r.next ? r.next.need + '|' + r.next.L[0] : '' }); try { sessionStorage.setItem(TKEY + '-x', JSON.stringify(t)); } catch (e) { /* bỏ qua */ } tSet(null); stepSet('now'); return true; /* ở lại câu này để thấy kết quả (vòng chấm 1: làm xong không có màn kết quả) */
      }
      if (t && b.hasAttribute('data-gfprev')) { t.i = Math.max(0, t.i - 1); tSet(t); return true; }
      if (b.hasAttribute('data-gfquit')) { tSet(null); return true; }
      if (b.hasAttribute('data-gfreset')) { tSet(null); stepSet('exam'); if (home) setTimeout(() => { A.loc.hash = '#/tu-van'; }, 0); save({ exam: '', goal: '', now: '', tested: '', nowMode: 'self', whenMode: 'range', when: 8, paceFor: '', pAsk: '' }, { unsure: 0, goal: 0, when: 0, now: 0, hpd: 0, score: '', trong: 1 }); scrollTo(0, 0); return true; }
      if (b.hasAttribute('data-gfzalo')) { A.zaloAsk(summary(state())); return false; }
      const mc = moClick(b); if (mc !== undefined) return mc;
      if (b.hasAttribute('data-login') && A.loginDlg) { A.loginDlg(); return false; }
      return undefined;
    }
  });

  /* Số tháng của gói gợi ý (đã trả lời đủ, cùng kỳ thi): thanh trượt Học phí đặt sẵn ở số này */
  A.gfPlanNeed = (ex) => { if (!GS() || !GS().on()) return null; const X = state(); if (X.ex !== ex || !X.goal || !X.now) return null; /* màn mở đầu không hỏi ngày thi: chọn đủ kỳ thi, mức cần đạt, mức đang có là đã có số tháng (cùng nguồn số với màn mở đầu) */
    const R = runOf(X.f.when ? X : Object.assign({}, X, { S: Object.assign({}, X.S, { whenMode: 'none' }) })), gm = R.ok && !R.cls ? /* chưa trả lời ngày thi: không tính theo ngày thi mặc định (vòng chấm 1: "ngày thi bạn chọn" khi chưa chọn) */ +(R.needMonths || (R.plan || {}).months || (R.plan || {}).mo || 0) : 0; return gm ? Object.assign(A.moNeedOf(R), { gm }) : null; };
  A.gfPlanMonths = (ex) => (A.gfPlanNeed(ex) || {}).gm || 0;

  /* Vừa đăng nhập, chưa mua gì: lộ trình đã tìm lúc là khách hiện ở đầu Trang chủ (pages.js) */
  A.gfHomeCard = () => { if (!GS() || !GS().on() || (A.auth && A.auth.guest)) return ''; const X = state(); if (!X.ex || !X.goal || !X.now) return '';
    const R = runOf(X); if (!R.ok || !R.courses.length) return ''; const ids = [...new Set(R.courses.map((c) => c.id))], L1 = firstLesson(ids);
    return `<section class="card pad gx-home"><div><div class="gx-eb">${esc(U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: R.exam, dau: R.goal }))}</div><p class="gx-home-l">${ids.map((id) => esc(U('gfLeg', 'Chặng {ten}', { ten: stg(id) }))).join(' · ')}${R.cls ? '' : ' · ' + esc(U('gxHomeWk', 'khoảng {tuan} tuần', { tuan: R.cls ? R.weeks : (R.ownW || R.weeks) }))}</p></div>
      <div class="acts">${L1 && !L1.done ? `<a class="btn b-r" href="${A.url.lesson(L1.s.id)}">${esc(U('gxTrial', 'Học thử Buổi 1 chặng {ten}', { ten: stg(L1.c.id) }))}</a>` : ''}<a class="btn ${L1 && !L1.done ? 'b-link' : 'b-o'}" href="${A.url.goal(R.exam)}">${esc(U('gxHomeBuy', 'Xem lại lộ trình'))}</a></div></section>`; };

  /* ---------- Trải nghiệm (#/hoc-thu): mở bằng một câu học thật (mượn hướng "Thử trước"), rồi Buổi 1 từng chặng, đề luyện, thi thử, module ---------- */
  A.views.tryHub = () => ({
    title: U('gxTryTitle', 'Học thử'), edit: () => '#/chu-giao-dien',
    html() {
      cuBack(); const XS = A.goalExams(G(), A.goalData()), g = A.guestExam ? A.guestExam() : '', ex = XS.includes(g) ? g : (GS() && XS.includes(GS().get().exam) ? GS().get().exam : XS[0]);
      const seg = `<div class="sh-seg" role="radiogroup" aria-label="${esc(U('gExamQ', 'Bạn thi gì?'))}">${XS.map((e) => `<button type="button" role="radio" data-gtex="${e}" aria-checked="${e === ex}">${esc(e)}</button>`).join('')}</div>`;
      const path = (A.pathOf ? A.pathOf(ex) : []).map(A.findCourse).filter((c) => c && A.courseHasLessons(c));
      const X = GS() ? state() : null, fit = X && X.ex === ex && X.goal && X.now ? (() => { const R = runOf(X); return R.ok ? R.courses.map((c) => c.id) : []; })() : [];
      const L1 = firstLesson(fit.length ? fit : path.map((c) => c.id)), tryOk = A.tryCan && A.tryCan();
      /* Hình ảnh khách (docs/10 mục 49): không còn thẻ làm thử một câu (anh 22/12/2026 chê "nhảm nhí"); đầu trang là clip app thật của kỳ thi đang xem + lối vào Buổi 1 */
      const hero = `<section class="gx-paper gx-bleed gx-thero"><div class="gx-in gx-thg"><div class="gx-thl"><div class="gx-eb">${esc(U('gxTryEb', 'Học thử miễn phí, chưa cần tài khoản'))}</div><h1 class="gx-h1">${esc(U('gxTryH', 'Thử app như một học viên thật'))}</h1><p class="gx-lead">${esc(U('gxTryS', 'Học thử Buổi 1 từng chặng, làm đề luyện, thi thử. Chưa cần tài khoản.'))}</p>
        ${XS.length > 1 ? `<div class="gx-fex gx-fex0"><b>${esc(U('gExamQ', 'Bạn thi gì?'))}</b>${seg}</div>` : ''}
        <div class="gx-oacts gx-tacts">${L1 ? `<a class="btn b-r gx-solid" href="${A.url.lesson(L1.s.id)}">${esc(U('gxTrial', 'Học thử Buổi 1 chặng {ten}', { ten: stg(L1.c.id) }))} ${icon.next(16)}</a>` : ''}<a class="btn b-link" href="#/tu-van">${esc(U('gxTryFind', 'Tư vấn lộ trình'))}</a></div></div>
        <div class="gx-ostage">${ex === 'VSTEP' ? stageOf('thi-thu-diem', '', '', 80) : stageOf(CLIP[ex] || CLIP[''], '', '', 80)}</div></div></section>`;
      const ses = path.length ? `<section class="gx-sec" aria-labelledby="gt-ses-h"><div class="gx-sech"><h2 id="gt-ses-h" class="gx-h2">${esc(U('gtSesT', 'Buổi 1 của từng chặng'))}</h2></div>${fit.length ? '' : `<p class="muted">${esc(U('gtWhich', 'Chưa biết nên bắt đầu từ chặng nào?'))} <a href="#/tu-van">${esc(U('gtWhichA', 'Trả lời vài câu để biết'))}</a></p>`}
        <div class="gx-legc">${path.map((c, i) => { const s = A.sessionsOf(c.id)[0], d = A.sessionStats(s).done, I = (A.COURSE_INFO || {})[c.id] || {};
          return `<a class="gx-lc${fit.includes(c.id) ? ' fit' : ''}" href="${A.url.lesson(s.id)}"><span class="gx-lc-n">${i + 1}</span><b>${esc(U('gfLeg', 'Chặng {ten}', { ten: stg(c.id) }))}</b>${fit.includes(c.id) ? `<span class="tag t-grn">${esc(U('gtFit', 'Trong lộ trình của bạn'))}</span>` : ''}<small>${esc(I.fit || '')}</small><span class="gx-lc-s">${d ? `${icon.check(14)} ${esc(U('gtSesDone', 'Đã học thử Buổi 1'))}` : `${icon.play(14)} ${esc(U('gtSes1', 'Buổi 1: {ten}', { ten: s.title || '' }))}`}</span></a>`; }).join('')}</div></section>` : '';
      const TC = A.tryCount ? A.tryCount(ex) : { p: Math.max(0, A.rule('guestPractice')), mix: 0, m: Math.max(0, A.rule('guestMocks')) }, nP = TC.p, nM = TC.m, lo = ex.toLowerCase();
      const mix1 = (A.PRACTICE || []).find((t) => t && t.skill === 'mixed' && A.guestCan && A.guestCan('p', t.id) && (A.testExam ? A.testExam('p', t.id) === ex : String(t.exam || '').toUpperCase() === ex)); /* đề Tổng hợp làm thử của kỳ thi này */
      const tile = (n, t, d, h) => `<a class="gx-ti" href="${h}"><div class="gx-thb"><div class="gx-dev ph">${img(n, '')}</div></div><b>${esc(t)}</b><small>${esc(d)}</small></a>`;
      const tests = `<section class="gx-sec" aria-labelledby="gt-ts-h"><h2 id="gt-ts-h" class="gx-h2">${esc(U('gtTestT', 'Đề luyện và thi thử'))}</h2><div class="gx-tis">
        ${mix1 ? tile('tong-hop' + (ex === 'VSTEP' ? '' : '-' + lo), U('gxMixT', 'Đề Tổng hợp'), U('gxMixV', 'Nhiều dạng bài trong một đề, chấm ngay'), '#/luyen-tap/tong-hop/' + mix1.id) : ''}
        ${nP ? tile('luyen-tap-' + lo, U('gtS2', 'Luyện tập'), U('gxPracV', '{n} đề luyện {kythi}, chấm ngay từng câu', { n: nP, kythi: ex }), '#/luyen-tap') : ''}
        ${nM ? tile('thi-thu-' + lo, U('gtS3', 'Thi thử'), U('gxMockV', '{n} đề thi thử {kythi}, có giờ như thi thật', { n: nM, kythi: ex }), '#/thi-thu') : ''}
        ${tile('so-cau-sai', U('gxS4', 'Sổ câu sai'), U('gxS4v', 'App lưu lại câu sai để bạn ôn'), '#/luyen-tap')}</div></section>`;
      const MD = A.MODULES ? Object.values(A.MODULES) : [], mAll = (() => { try { return sessionStorage.getItem('itts-gx-mall') === '1'; } catch (e) { return false; } })();
      const mods = A.gModsSection ? `<div class="gx-mods">${A.gModsSection(mAll ? MD : MD.slice(0, 3), U('gModsTry', 'Thử ngay module luyện thêm'), U('gxModsS', 'Bạn làm thử ngay trong thẻ, chưa cần tài khoản.'))}${!mAll && MD.length > 3 ? `<button type="button" class="btn b-o gx-more" data-gxmall>${esc(U('gxModsMore', 'Xem thêm {n} module', { n: MD.length - 3 }))}</button>` : ''}</div>` : '';
      const end = `<section class="gx-night gx-bleed"><div class="gx-in gx-endg"><div><h2 class="gx-h2">${esc(U('gtHubFindT', 'Muốn biết mình cần học gì?'))}</h2><p class="gx-lead">${esc(U('gtHubFindS', 'Bạn trả lời vài câu, app gợi ý lộ trình và học phí.'))}</p></div><a class="btn b-r gx-solid" href="#/tu-van">${esc(U('gtHubFind', 'Tư vấn lộ trình'))} ${icon.next(16)}</a></div></section>`;
      const tryC = tryOk ? `<section class="gx-sec" aria-labelledby="gt-thu-h"><div class="gx-demo gx-thu">${cam('ok', 64)}<div><b id="gt-thu-h">${esc(U('tryCardT', 'Xem app của một bạn đang học'))}</b><span>${esc(U('tryOpenS', 'Tiến độ, bài hôm nay, Hỏi Mentor. Không cần tài khoản.'))}</span></div><button type="button" class="btn b-r gx-solid" data-trystart>${esc(U('tryCardBtn', 'Xem thử'))} ${icon.next(16)}</button></div></section>` : '';
      return `${hero}${tryC}${ses}${tests}${mods}${end}`;
    },
    onClick(b) {
      if (b.dataset.gtex) { A.setGuestExam(b.dataset.gtex); return true; }
      if (b.hasAttribute('data-gxmall')) { try { sessionStorage.setItem('itts-gx-mall', '1'); } catch (e) { /* bỏ qua */ } return true; }
      return undefined;
    }
  });

  /* ---------- Học phí (#/khoa-hoc) ----------
     Anh 23/12/2026: "chưa qua tư vấn lộ trình mà vào luôn chỗ học phí, nhìn như kiểu ko biết giá này là sao, tại sao mua luôn". Thẻ có 2 trạng thái theo kỳ thi đang xem:
     - chưa tư vấn: giá 1 tháng → học phí gồm gì → Tư vấn lộ trình (nút chính) → Tự chọn số tháng (mở thanh trượt, nút Mua viền nhẹ) hoặc học thử;
     - đã tư vấn: lộ trình khách đã chọn (bấm sửa được) → thanh trượt đặt ở số tháng gợi ý kèm lý do → Mua (nút chính) → học phí gồm gì. */
  const SELF = 'itts-gx-self', selfOn = () => { try { return sessionStorage.getItem(SELF) === '1'; } catch (e) { return false; } };
  /* Đang có lộ trình APTIS, bấm Tư vấn cho VSTEP rồi quay lại khi chưa trả lời câu nào: trả lại lộ trình cũ (người duyệt bắt được 23/12/2026) */
  const CU = 'itts-gx-cu', cuSet = (v) => { try { if (v) sessionStorage.setItem(CU, JSON.stringify(v)); else sessionStorage.removeItem(CU); } catch (e) { /* bỏ qua */ } };
  const cuBack = () => { let v = null; try { v = JSON.parse(sessionStorage.getItem(CU) || 'null'); } catch (e) { /* bỏ qua */ } if (!v || !GS()) return; cuSet(null); if (!(GS().get().gf || {}).goal) GS().set(v, true); };
  /* gxStbeAsk: bấm bé trên sân khấu mở trợ lý, như bấm bé nổi */
  if (!A._gxStbe) { A._gxStbe = 1; document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.gx-stbe') && A.assistOpen) A.assistOpen(); }); }
  A.views.guestFee = () => ({
    title: U('gfFeeT', 'Học phí'), edit: () => '#/chu-giao-dien',
    html() {
      cuBack(); const XS = A.goalExams(G(), A.goalData()), g = A.guestExam ? A.guestExam() : '', ex = XS.includes(g) ? g : (GS() && XS.includes(GS().get().exam) ? GS().get().exam : XS[0]);
      const seg = `<div class="sh-seg" role="radiogroup" aria-label="${esc(U('gExamQ', 'Bạn thi gì?'))}">${XS.map((e) => `<button type="button" role="radio" data-gtex="${e}" aria-checked="${e === ex}">${esc(e)}</button>`).join('')}</div>`;
      const path = (A.pathOf ? A.pathOf(ex) : []).map(A.findCourse).filter(Boolean), NE = A.gfPlanNeed(ex), gm = (NE || {}).gm || 0, hpd = (GS() && +GS().get().hpd) || 1.5;
      const X = GS() ? state() : null, fit = X && X.ex === ex && X.goal && X.now ? (() => { const R = runOf(X); return R.ok ? R.courses.map((c) => c.id) : []; })() : [], did = !!(X && X.ex === ex && X.goal && X.now); /* did: đã đủ câu trả lời để có lộ trình của kỳ thi đang xem */
      const legs = path.map((c, i) => { const I = (A.COURSE_INFO || {})[c.id] || {}, s = A.courseHasLessons(c) ? A.sessionsOf(c.id)[0] : null, w = A.goalLegWeeks ? A.goalLegWeeks(c.id, hpd) : 0;
        return `<div class="gx-lc${fit.includes(c.id) ? ' fit' : ''}"><span class="gx-lc-n">${i + 1}</span><b>${esc(U('gfLeg', 'Chặng {ten}', { ten: stg(c.id) }))}</b>${fit.includes(c.id) ? `<span class="tag t-grn">${esc(U('gtFit', 'Trong lộ trình của bạn'))}</span>` : ''}
          <small>${esc(U('gCcDurMo', '{buoi} buổi · khoảng {tuan} tuần', { buoi: '\u0001', tuan: w }).replace('\u0001 buổi', A.sesTx(c)).replace('\u0001', c.sessions).replace(/^./, (x) => x.toUpperCase()))}</small>${I.fit ? `<small>${esc(U('gxFitFor', 'Hợp với: {v}', { v: I.fit }))}</small>` : ''}
          <span class="gx-lc-s">${s ? `<a href="${A.url.lesson(s.id)}">${icon.play(14)} ${esc(U('gxTry1', 'Học thử Buổi 1'))}</a>` : esc(U('gxSoon1', 'Đang soạn bài'))} · <a href="${A.url.course(c.id)}">${esc(U('gCcMoreMo', 'Xem chi tiết chặng'))}</a></span></div>`; }).join('');
      const incl = (() => { const TC = A.tryCount ? A.tryCount(ex) : { p: Math.max(0, A.rule('guestPractice')), m: Math.max(0, A.rule('guestMocks')) }; return TC.m ? U('gxIncl', 'Trước khi mua, bạn học thử miễn phí Buổi 1 mỗi chặng, {luyen} đề luyện và {thithu} đề thi thử.', { thithu: TC.m, luyen: TC.p }) : U('gxInclP', 'Trước khi mua, bạn học thử miễn phí Buổi 1 mỗi chặng và {luyen} đề luyện.', { luyen: TC.p }); })();
      const P1 = A.monthPlan ? A.monthPlan(1, ex) : null, open = selfOn(), slider = A.monthPlan && A.glSlider;
      const LG = path.filter((c) => !c.altOf), RG = LG.map((c) => A.stageRange(c).split(' → ')).filter((x) => x.length === 2), chang = RG.length ? { so: LG.length, tu: RG[0][0], den: RG[RG.length - 1][1] } : { so: LG.length, tu: '', den: '' };
      const get = `<div class="gx-gets"><b>${esc(U('gxGetH', 'Học phí gồm'))}</b><ul>${[['gxGet1', 'Mọi chặng {goi}', '{kythi} có {so} chặng, từ {tu} tới {den}.'], ['gxGet2', 'Đề luyện, đề thi thử', 'Đủ các phần, có bấm giờ.'], ['gxGet3', 'Sổ câu sai', 'Câu nào sai, app gom lại cho bạn ôn.'], ['gxGet4', 'Bé kèm từng câu', 'Bí chỗ nào, bấm bé để hỏi.']].map(([k, t, d], i) => `<li>${icon.check(16)}<span><b>${esc(U(k + 'T', t, { kythi: ex, goi: A.packName(ex) }))}:</b> ${esc(U(k + 'S', d, Object.assign({ kythi: ex }, chang)))}${!i && A.termByOpen(ex) ? ` ${esc(A.openNote(ex))}` : ''}</span></li>`).join('')}</ul></div>`;
      const selfB = slider ? `<button type="button" class="btn ${open ? 'b-link' : 'b-o'} gx-selfb" data-gxself aria-expanded="${open}">${esc(open ? U('gxSelfX', 'Ẩn phần chọn số tháng') : U('gxSelf', 'Tự chọn số tháng'))}</button>${open ? `<div class="gx-selfo">${moBox(ex, 0, path.length, null, '')}</div>` : ''}` : '';
      const mine = did ? `<div class="gx-mine"><b>${esc(U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: ex, dau: X.goal }))}</b>${chips(X, '')}</div>` : '';
      const fee = did && gm && slider ? `${mine}${moBox(ex, gm, path.length, NE, '', true)}<p class="gx-atry"><a class="btn b-link" href="#/hoc-thu">${esc(U('gxFeeTry', 'Học thử Buổi 1 miễn phí'))}</a></p><div class="gx-sep"></div>${get}`
        : `${P1 ? `<p class="gx-one"><b>${A.money(P1.price)}</b> ${esc(U('moOne', 'cho 1 tháng'))}</p>` : ''}${get}${did ? mine : ''}<div class="gx-ask1">${did ? '' : `<p><b>${esc(U('gxFeeNoT', 'Chưa biết cần mấy tháng?'))}</b> ${esc(U('gxFeeNoS', 'Bạn trả lời vài câu, app tính theo trình độ và ngày thi.'))}</p>`}
          <button type="button" class="btn b-r gx-solid" data-gxask="${esc(ex)}">${esc(did ? U('gxHomeBuy', 'Xem lại lộ trình') : U('gNavFind', 'Tư vấn lộ trình'))}</button>${selfB}
          <a class="btn b-link" href="#/hoc-thu">${esc(U('gxFeeTry', 'Học thử Buổi 1 miễn phí'))}</a></div>`;
      return `${A.earlyBanner ? A.earlyBanner(!(A.early && A.early())) : ''}<section class="gx-paper gx-bleed gx-fhero"><div class="gx-in"><div class="gx-sech"><div>${(A.UI_TEXT || {}).gxFeeEb ? `<div class="gx-eb">${esc(A.UI_TEXT.gxFeeEb)}</div>` : ''}<h1 class="gx-h1">${esc(U('gxFeeH', 'Học phí {kythi}', { kythi: ex }))}</h1><p class="gx-lead">${esc(U('gxFeeS', 'Mua theo tháng. Trả một lần, hết hạn không tự trừ tiền.'))}</p></div></div>
          <div class="gx-feeg gx-feeg2"><div class="gx-card">${XS.length > 1 ? `<div class="gx-fex"><b>${esc(U('gExamQ', 'Bạn thi gì?'))}</b>${seg}</div>` : ''}${fee}
          ${A.zaloNo() ? `<p class="gx-fzalo"><button type="button" class="btn b-link" data-gzalo>${icon.zalo(16)} ${esc(U('gAsk', 'Hỏi tư vấn viên qua Zalo'))}</button></p>` : ''}</div>
          <aside class="gx-fside">${stageOf('so-cau-sai', '', '', 80)}</aside></div></div></section>
        <section class="gx-sec" aria-labelledby="gx-legs-h"><div class="gx-sech"><h2 id="gx-legs-h" class="gx-h2">${esc(U('gCcTitleMo', 'Các chặng {kythi}', { kythi: ex }))}</h2><span class="muted">${esc(U('gCcWkNote', 'Số tuần tính khi học {gio} giờ mỗi ngày', { gio: nf(hpd) }))}</span></div><div class="gx-legc">${legs}</div></section>
        ${A.tutorCard(ex)}
        <section class="gx-sec"><p class="muted gx-incl">${esc(incl)}</p><p class="muted">${esc(U('gHaveAcc', 'Đã có tài khoản?'))} <button type="button" class="btn b-link" data-login>${esc(U('loginBtn', 'Đăng nhập'))}</button></p></section>`;
    },
    onInput: moInput,
    onClick(b) {
      if (b.dataset.gxask) { const e = b.dataset.gxask, S0 = GS() && GS().get(), pk = A.guestPicked ? A.guestPicked() : ''; /* đã bấm chọn kỳ thi ở đây thì form không hỏi lại; chưa bấm thì form hỏi từ câu đầu */
        stepSet(''); tSet(null); if (S0 && pk === e && (S0.exam !== e || (S0.gf || {}).trong)) { if (S0.exam && S0.goal && (S0.gf || {}).goal) cuSet({ exam: S0.exam, goal: S0.goal, now: S0.now, tested: S0.tested, nowMode: S0.nowMode, gf: S0.gf }); GS().set({ exam: e, goal: '', now: '', tested: '', nowMode: 'self', gf: Object.assign({}, S0.gf || {}, { unsure: 0, goal: 0, now: 0 }) }); } A.loc.hash = '#/tu-van'; return false; }
      if (b.dataset.gxstep) { tSet(null); stepSet(b.dataset.gxstep); A.loc.hash = '#/tu-van'; return false; }
      if (b.hasAttribute('data-gxself')) { try { sessionStorage.setItem(SELF, selfOn() ? '0' : '1'); } catch (e) { /* bỏ qua */ } if (selfOn()) setTimeout(() => { const o = document.querySelector('.gx-selfo'); if (o && o.getBoundingClientRect().bottom > innerHeight - 70) o.scrollIntoView({ block: 'center' }); }, 60); return true; }
      if (b.dataset.gtex) { A.setGuestExam(b.dataset.gtex); return true; }
      if (b.hasAttribute('data-gzalo')) { const ex = A.guestExam ? A.guestExam() : '', box = document.querySelector('.gx-mo'), m = box ? moGet(box.dataset.ex, +box.dataset.gm || 0, box.dataset.sig) : 0, P = m && A.monthPlan ? A.monthPlan(m, box.dataset.ex) : null;
A.zaloAsk({ topic: U('zsCat', 'học phí {kythi}', { kythi: box ? box.dataset.ex : ex }), lines: [P ? U('zsMo', 'mình đang xem gói {thang} tháng, giá {gia}', { thang: m, gia: A.money(P.price) }) : ''] }); return false; }
      const mc = moClick(b); if (mc !== undefined) return mc;
      if (b.hasAttribute('data-login') && A.loginDlg) { A.loginDlg(); return false; }
      return undefined;
    }
  });
  /* Khách đã trả lời Chọn lộ trình ở web rồi bấm sang app (?ky=vstep&dau=B1&nen=A2&tuan=10&gio=1.5&nhip=fast, tuan=0: chưa có ngày thi, nhip bỏ trống: Bình thường): điền sẵn, không hỏi lại. Đọc một lần rồi bỏ khỏi địa chỉ */
  (() => { try {
    const q = new URLSearchParams((A.loc && A.loc.vao) || location.search), ex = String(q.get('ky') || '').toUpperCase(), goal = q.get('dau') || '', now = q.get('nen') || '', w = +q.get('tuan'), h = +q.get('gio');
    /* Chỉ có ?ky= (trang kỳ thi của web): không hỏi lại "Bạn thi gì?" (vòng chấm 1) */
    if (ex && !goal && GS() && A.goalExams(G(), A.goalData()).includes(ex)) { const S0 = GS().get(); if (S0.exam !== ex) GS().set({ exam: ex, goal: '', now: '', tested: '', nowMode: 'self', gf: Object.assign({}, S0.gf || {}, { unsure: 0, goal: 0, now: 0 }) }); return; }
    if (!goal || !now || !GS() || !A.goalExams(G(), A.goalData()).includes(ex) || !GS().goals(ex).some((x) => x[0] === goal) || !GS().ladder(ex).some((x) => x[0] === now)) return;
    GS().set({ exam: ex, goal, now, nowMode: 'self', tested: '', whenMode: w > 0 ? 'range' : 'none', when: w > 0 ? Math.min(52, w) : 10, hpd: h >= 0.5 && h <= 4 ? h : 1.5, gf: { goal: 1, when: 1, now: 1, hpd: h ? 1 : 0, unsure: 0 } });
    /* Tốc độ đã chọn ở web (đã trả lời câu điều kiện ở đó): chỉ nhận khi chặng này có tốc độ đó */
    const sp = q.get('nhip') || '', S1 = GS().get(); if (sp && GS().paceList(GS().run(S1)).some((x) => x.id === sp)) GS().paceSet(S1, sp);
    ['dau', 'nen', 'tuan', 'gio', 'nhip'].forEach((k) => q.delete(k)); history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + (A.auth && A.auth.guest && /^#?\/?$/.test(A.loc.hash) ? '#/tu-van' : A.loc.hash)); /* từ web sang: vào thẳng lộ trình, không dừng ở màn mở đầu */
  } catch (e) { /* bỏ qua */ } })();

  /* ---------- Dùng thử như học viên (22/12/2026, anh: "thực ra họ cũng ko có trải nghiệm được toàn vẹn nhỉ??? e có cách nào ko").
     Khách bấm một nút là thành học viên mẫu riêng (auth.js 'thu', dữ liệu đuôi ~thu do demo.js dựng mới), dùng app như người đã mua:
     Trang chủ, tiến độ, sổ câu sai, kết quả thi thử, Hỏi Mentor (Mentor trả lời mẫu). Quyền mở giữ mức khách: buổi học thử, buổi đã học
     trong dữ liệu mẫu và buổi kế tiếp (A.sessionOpen), đề theo mức khách (A.examOn). Bấm mua: thoát dùng thử rồi sang học phí thật.
     Thanh "Bạn đang dùng thử" luôn ở đầu trang, có 3 chỗ nên xem và nút Thoát. Thoát: xóa dữ liệu ~thu, về Trải nghiệm.
     Tắt: admin › Cài đặt › Tài khoản mẫu (RULES.demoAccount) thì nút vào cũng ẩn. ---------- */
  A.tryCan = () => !!(A.auth && A.auth.guest && A.auth.tryStart && (A.RULES || {}).demoAccount !== false);
  const STOPS = () => [['#/', 'home', U('tryStop1', 'Trang chủ'), U('tryStop1S', 'Hôm nay học gì, còn bao nhiêu ngày tới kỳ thi.'), /^#\/?$/],
    ['#/luyen-tap/so-cau-sai', 'book', U('tryStop2', 'Sổ câu sai'), U('tryStop2S', 'App gom câu bạn làm sai để ôn lại.'), /so-cau-sai/],
    ['#/hoi-mentor', 'mentor', U('tryStop3', 'Hỏi Mentor'), U('tryStop3S', 'Bí chỗ nào thì hỏi Mentor. Ở bản dùng thử, Mentor trả lời mẫu.'), /^#\/hoi-mentor/]];
  A.tryBar = (hash) => { if (!(A.auth && A.auth.trial)) return ''; const h = hash || A.loc.hash || '#/', S = STOPS(), at = S.find((x) => x[4].test(h));
    return `<div class="try-bar" role="region" aria-label="${esc(U('tryBarT', 'Bạn đang dùng thử'))}"><div class="try-r1"><span class="try-dot" aria-hidden="true"></span><p><b>${esc(U('tryBarT', 'Bạn đang dùng thử'))}</b> <span class="try-s">${esc(U('tryBarS', 'với dữ liệu của một học viên mẫu. Phần bạn làm ở đây không được lưu.'))}</span></p>
      <button type="button" class="btn btn-sm b-o try-su" data-login="save" data-login-tab="signup">${esc(U('trySignup', 'Tạo tài khoản'))}</button><button type="button" class="btn btn-sm b-link try-x" data-tryend>${icon.x(14)} ${esc(U('tryExit', 'Thoát dùng thử'))}</button></div>
      <div class="try-r2"><span class="try-l">${esc(U('tryStops', 'Nên xem:'))}</span>${S.map((x, i) => `<a class="try-c${x === at ? ' on' : ''}" href="${x[0]}"${x === at ? ' aria-current="page"' : ''}><i>${i + 1}</i>${esc(x[2])}</a>`).join('')}${at ? `<span class="try-h">${esc(at[3])}</span>` : ''}</div></div>`; };
  if (A.auth && A.auth.trial) window.addEventListener('hashchange', () => setTimeout(() => { const o = document.querySelector('.try-bar'); if (o) o.outerHTML = A.tryBar(A.loc.hash); }, 0)); /* khung app không vẽ lại mỗi trang: đổi chỗ đang xem trên thanh */
  /* Buổi chưa mở trong bản dùng thử */
  A.tryLockView = (title, crumb) => ({ title, crumb, html: () => `<div class="card empty les-lock">${cam('think', 88)}<h2>${esc(U('tryLockT', 'Bản dùng thử mở tới đây'))}</h2><p class="muted">${esc(U('tryLockS', 'Các buổi sau mở khi bạn mua lộ trình. Bạn thoát dùng thử để tìm lộ trình hợp với mình.'))}</p>
    <div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap"><button type="button" class="btn b-r gx-solid" data-tryend="#/tu-van">${esc(U('tryLockFind', 'Tư vấn lộ trình'))}</button><button type="button" class="btn b-o" data-tryend="#/khoa-hoc">${esc(U('tryLockFee', 'Xem học phí'))}</button></div></div>` });
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-trystart],[data-tryend]'); if (!t) return; e.preventDefault(); e.stopPropagation();
    if (t.hasAttribute('data-trystart')) A.auth.tryStart('#/'); else A.auth.tryEnd(t.dataset.tryend || '#/hoc-thu');
  }, true);
  /* Bấm mua trong bản dùng thử: thoát rồi sang học phí thật (không làm thanh toán giả) */
  const leaveBuy = () => (A.dialog ? A.dialog({ title: esc(U('tryBuyT', 'Thoát dùng thử để xem học phí thật?')), html: `<p class="muted">${esc(U('tryBuyS', 'Phần bạn làm trong bản dùng thử sẽ không được giữ lại.'))}</p>`, ok: esc(U('tryBuyOk', 'Xem học phí')), cancel: esc(U('tryBuyNo', 'Ở lại dùng thử')) }) : Promise.resolve(true))
    .then((ok) => { if (!ok) return false; try { sessionStorage.setItem('itts-thu-left', 'buy'); } catch (e) { /* bỏ qua */ } A.auth.tryEnd('#/khoa-hoc'); return true; });
  A.tryLeaveBuy = leaveBuy;
  if (A.auth && A.auth.trial) window.addEventListener('DOMContentLoaded', () => { if ((A.RULES || {}).demoAccount === false) return A.auth.tryEnd(); /* admin tắt Tài khoản mẫu */
    ['showShop', 'checkout'].forEach((k) => { if (typeof A[k] === 'function') A[k] = leaveBuy; });
    /* Nút nổi luôn thấy (thanh trên cuộn theo trang): Đang dùng thử · Thoát */
    const pill = document.createElement('div'); pill.className = 'try-pill'; pill.innerHTML = `<span class="try-dot" aria-hidden="true"></span><span>${esc(U('tryPill', 'Đang dùng thử'))}</span><button type="button" class="btn btn-sm b-link" data-tryend>${esc(U('tryPillX', 'Thoát'))}</button>`; document.body.appendChild(pill); });
  if (A.auth && A.auth.guest) window.addEventListener('load', () => { let w = ''; try { w = sessionStorage.getItem('itts-thu-left') || ''; sessionStorage.removeItem('itts-thu-left'); } catch (e) { /* bỏ qua */ }
    if (w && A.toast) A.toast(U('tryLeftBuy', 'Bạn đã thoát bản dùng thử. Đây là học phí thật.')); });
})(window.App);
