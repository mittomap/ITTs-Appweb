/* Phần chưa đăng nhập: phép tính và trạng thái. Các màn vẽ bằng React ở next/man/khach/ (Trang chủ khách và Tư vấn: guestFind, Học thử: tryHub, Học phí: guestFee),
   đọc ở đây qua A.khach. Bản cũ (tắt trang chọn lộ trình trong admin): A.views.guestHome, pages.js.
   - Tư vấn: mỗi màn một câu, 5 câu (tốc độ chọn ở kết quả): Thi gì → Cần đạt mức nào → Cần chứng chỉ khi nào → Trình độ hiện tại (làm bài 10 câu tại chỗ, đề ngẫu nhiên
     không lặp, hoặc tự chọn) → Mỗi ngày học bao lâu, rồi kết quả. Câu trả lời lưu trên máy (A.goalState, localStorage 'itts-goal'), khách quay lại thì tiếp đúng câu đang dở, hoặc mở thẳng kết quả.
   - Vì sao thiết kế như vậy: docs/luong/ban-khoa.md mục Phần khách. Bài kiểm tra: A.GOAL.test.sets (data/goal.js). Chữ: admin › Chữ trên app (gf*, gx*, gt*, zs*). */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon, store } = A;
  const U = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));
  const G = () => A.GOAL || {};
  const GS = () => A.goalState;
  const stg = (id) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id]; return !c ? id : c.altOf && A.stageRange(c) ? A.stageRange(c) + ' ' + A.speedTx(c) /* cùng cách gọi với sau khi mua */ : I && I.from && I.to ? I.from + ' → ' + I.to : c.exam + ' ' + c.target; };
  const firstLesson = (cids) => { const c = cids.map(A.findCourse).find((x) => x && A.courseHasLessons(x)); const s = c ? A.sessionsOf(c.id)[0] : null; return s ? { c, s, done: !!A.sessionStats(s).done } : null; };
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
  /* Chọn một đáp án: sang câu sau; câu cuối thì chọn xong bấm Xem kết quả (xong), bấm nhầm còn sửa được. Xong: ghi trình độ, ở lại câu này để thấy kết quả (vòng chấm 1) */
  const tAns = (t, j, xong) => { t.ans[t.i] = j; const QS = sets(t.ex)[t.set] || []; if (t.i + 1 < QS.length) { t.i++; tSet(t); return; } if (!xong) { tSet(t); return; }
    const r = tLevel(t), XT = state(), mine = XT.S.nowMode === 'self' && XT.f.now ? XT.S.now : XT.S.nowMode === 'test' ? (XT.f.selfNow || '') : ''; t.done = 1;
    save({ nowMode: 'test', tested: r.L[0], now: r.L[0] }, { now: 1, score: r.ok + '/' + r.n, selfNow: mine, nextNeed: r.next ? r.next.need + '|' + r.next.L[0] : '' }); try { sessionStorage.setItem(TKEY + '-x', JSON.stringify(t)); } catch (e) { /* bỏ qua */ } tSet(null); stepSet('now'); };
  const tLast = () => { try { return JSON.parse(sessionStorage.getItem(TKEY + '-x') || 'null'); } catch (e) { return null; } };

  /* ---------- Trạng thái câu hỏi ---------- */
  const purposes = () => String(U('gfPurposes', 'Tốt nghiệp đại học = VSTEP B1 | Công chức, viên chức (thường là bậc 3) = VSTEP B1 | Tốt nghiệp thạc sĩ, giáo viên tiếng Anh = VSTEP B2 | Đi làm ở công ty nước ngoài = TOEIC 550 | Trường hoặc nơi làm yêu cầu APTIS = APTIS B1'))
    .split('|').map((x) => x.split('=')).filter((x) => x.length === 2).map(([l, v]) => { const [ex, goal] = v.trim().split(/\s+/); return [l.trim(), ex, goal || '']; }).filter((x) => GS().goals(x[1]).length);
  /* Mốc ngày thi, giờ học: một nguồn với tab Tư vấn và web (GOAL.whenWeeks, hpdOptions; anh chọn 23/12/2026). Mốc đang chọn không có trong dãy (chọn từ trước) thì hiện thêm một nút */
  const WHEN = (cur) => { const L = (G().whenWeeks || [4, 8, 13, 26]).map(Number); return L.concat(+cur > 0 && !L.includes(+cur) ? +cur : []).sort((a, b) => a - b).map((w) => [w, A.goalWhenTx(w)]).concat([['date', G().whenDate || 'Chọn ngày'], ['none', G().whenNone || 'Chưa có lịch']]); };
  const HPS = { 0.5: ['gxH05s', 'Ngày bận, học ít mà đều'], 1: ['gxH1s', 'Vừa đi làm, vừa học'], 1.5: ['gxH15s', 'Nhiều bạn chọn mức này'], 2: ['gxH2s', 'Nhanh hơn một chút'], 3: ['gxH3s', 'Khi bạn có nhiều thời gian'] };
  const HPD = () => { const cap = +G().mHpdCap > 0 ? +G().mHpdCap : 3; return (G().hpdOptions || [0.5, 1, 1.5, 2, 3]).map(Number).filter((h) => h > 0 && (h <= cap || h === 1)).map((h) => [h, A.goalHm(h), HPS[h] ? U(HPS[h][0], HPS[h][1]) : '']); };
  const STEPS = ['exam', 'goal', 'when', 'now', 'hpd']; /* tốc độ chọn ở màn kết quả, cạnh số buổi và nhãn kịp hay chưa (anh chọn 23/12/2026) */
  const SKEY = 'itts-gf-step';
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

  /* ---------- Số tháng khách tự kéo ở thanh trượt Học phí ---------- */
  const MOKEY = 'itts-g-mo';
  const mMax = () => Math.max(1, Math.round(+G().mMax || 12));
  /* Chỉ giữ cho đúng lần tư vấn đó (gm): ra kết quả mới hay từ trang Học phí sang thì thanh về số gợi ý (anh 22/12/2026: chữ ghi 4 tháng mà thanh ở 6) */
  const moGet = (ex, gm, sig) => { const mM = mMax(); let v = 0; try { const o = JSON.parse(sessionStorage.getItem(MOKEY + '-' + ex) || 'null'); v = o && typeof o === 'object' && (+o.gm || 0) === (+gm || 0) && String(o.sig || '') === String(sig || '') ? +o.m || 0 : 0; } catch (e) { /* bỏ qua */ } return Math.min(mM, Math.max(1, v || gm || +G().mStart || 1)); };
  const moSet = (ex, m, gm, sig) => { try { sessionStorage.setItem(MOKEY + '-' + ex, JSON.stringify({ m, gm: +gm || 0, sig: sig || '' })); sessionStorage.setItem(MOKEY, m); } catch (e) { /* bỏ qua */ } };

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

  const openPick = () => { /* màn mở đầu: chỉ hiện điều khách đã chọn; chưa chọn thì không gợi sẵn, không ra số (anh 22/12/2026: "vừa vô lại thấy 7 tuần???") */
    const XS = A.goalExams(G(), A.goalData()), S = GS().get(), f = S.gf || {}, ex = S.exam && XS.includes(S.exam) ? S.exam : XS.length === 1 ? XS[0] : ''; /* app chỉ bán một kỳ thi: không có hàng chọn kỳ thi nên tự nhận */
    const GL = ex ? GS().goals(ex) : [], LD = ex ? GS().ladder(ex) : [];
    const goal = ex && f.goal && GL.some((g) => g[0] === S.goal) ? S.goal : GL.length === 1 ? GL[0][0] : '';
    const gi = LD.findIndex((l) => l[0] === goal), NL = goal ? (gi > 0 ? LD.slice(0, gi) : LD) : [];
    const sn = S.nowMode === 'test' && S.tested ? S.tested : S.now; /* đã làm bài kiểm tra ở Tư vấn: giữ mức đã kiểm */
    const now = goal && (f.now || (S.nowMode === 'test' && S.tested)) && NL.some((l) => l[0] === sn) ? sn : NL.length === 1 ? NL[0][0] : '';
    return { XS, ex, S, GL, NL, goal, now, hpd: +S.hpd || 1.5, hpdOn: !!f.hpd }; };
  const lamLai = () => { tSet(null); stepSet('exam'); save({ exam: '', goal: '', now: '', tested: '', nowMode: 'self', whenMode: 'range', when: 8, paceFor: '', pAsk: '' }, { unsure: 0, goal: 0, when: 0, now: 0, hpd: 0, score: '', trong: 1 }); };
  /* Đang có lộ trình APTIS, bấm Tư vấn cho VSTEP rồi quay lại khi chưa trả lời câu nào: trả lại lộ trình cũ (người duyệt bắt được 23/12/2026) */
  const CU = 'itts-gx-cu', cuSet = (v) => { try { if (v) sessionStorage.setItem(CU, JSON.stringify(v)); else sessionStorage.removeItem(CU); } catch (e) { /* bỏ qua */ } };
  const cuBack = () => { let v = null; try { v = JSON.parse(sessionStorage.getItem(CU) || 'null'); } catch (e) { /* bỏ qua */ } if (!v || !GS()) return; cuSet(null); if (!(GS().get().gf || {}).goal) GS().set(v, true); };
  /* Chặng nằm trong lộ trình đã tư vấn của kỳ thi ex */
  const changHop = (ex) => { const X = state(); if (X.ex !== ex || !X.goal || !X.now) return []; const R = runOf(X); return R.ok ? R.courses.map((c) => c.id) : []; };
  /* Cho các màn React của khách (next/man/khach) */
  A.khach = {
    nay: state, moDau: openPick, luu: save, tinh: runOf, tinhCaThem: runAdd, buoc: stepGet, datBuoc: stepSet, daChon: picks, tomTat: summary, lamLai, catCu: cuSet, traCu: cuBack, changHop, chang: stg, baiDau: firstLesson,
    gio: HPD, tenGio: hpdLbl, mocNgay: WHEN, mucDich: purposes, thang: { nay: moGet, dat: moSet },
    de: { nay: tGet, luu: tSet, moi: tStart, cau: (ex, i) => sets(ex)[i] || [], soCau: (ex) => (sets(ex)[0] || []).length, traLoi: tAns, vua: tLast }
  };

  /* Số tháng của gói gợi ý (đã trả lời đủ, cùng kỳ thi): thanh trượt Học phí đặt sẵn ở số này */
  A.gfPlanNeed = (ex) => { if (!GS() || !GS().on()) return null; const X = state(); if (X.ex !== ex || !X.goal || !X.now) return null; /* màn mở đầu không hỏi ngày thi: chọn đủ kỳ thi, mức cần đạt, mức đang có là đã có số tháng (cùng nguồn số với màn mở đầu) */
    const R = runOf(X.f.when ? X : Object.assign({}, X, { S: Object.assign({}, X.S, { whenMode: 'none' }) })), gm = R.ok && !R.cls ? /* chưa trả lời ngày thi: không tính theo ngày thi mặc định (vòng chấm 1: "ngày thi bạn chọn" khi chưa chọn) */ +(R.needMonths || (R.plan || {}).months || (R.plan || {}).mo || 0) : 0; return gm ? A.moNeedOf(R) : null; };
  A.gfPlanMonths = (ex) => A.moSug(A.gfPlanNeed(ex));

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
  A.tryLockView = (title, crumb) => ({ title, crumb, html: () => `<div class="card empty les-lock">${cam('think', 88)}<h2>${esc(U('tryLockT', 'Bản dùng thử mở tới đây'))}</h2><p class="muted">${esc(U('tryLockS', 'Các bài sau mở khi bạn mua lộ trình. Bạn thoát dùng thử để tìm lộ trình hợp với mình.'))}</p>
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
