/* Phần chưa đăng nhập (anh 22/12/2026: "cái cần là giúp họ xác định họ cần học gì, trình độ hiện tại ra sao, lộ trình thế nào phù hợp,
   rồi mục trải nghiệm thì thiết kế riêng"; chuyên gia UX + chuyên gia tuyển sinh duyệt):
   - Trang chủ khách = Tìm lộ trình (A.views.guestFind): 4 bước Thi gì → Đầu ra → Cần chứng chỉ khi nào → Trình độ hiện tại.
     Cột phải (điện thoại: ngay dưới) là khung động: bài kiểm tra ngắn chạy ngay tại chỗ (đề ngẫu nhiên), rồi kết quả: kịp hạn không,
     các chặng, số tuần, gói gợi ý, nút Học thử Buổi 1 (chính) và Mua theo gợi ý; Tùy chỉnh chi tiết sang #/chon-lo-trinh (7 câu).
     Chưa rõ thi gì: hỏi học để làm gì rồi gợi ý kỳ thi + đầu ra (gfPurposes). Câu trả lời dùng chung với trang chọn lộ trình (A.goalState).
   - Học thử miễn phí (A.views.tryHub, #/hoc-thu): buổi thử, đề luyện, thi thử, module thử ngay, theo kỳ thi đã chọn.
   Bài kiểm tra: A.GOAL.test (data/goal.js, admin › Bán hàng › Trang chọn lộ trình). Nhiều đề: test.sets = [[câu...], ...] hoặc
   test.sets[] (mỗi đề có exam, questions); dạng cũ test.questions vẫn đọc. Mỗi lần làm chọn ngẫu nhiên một đề khác đề vừa làm.
   Chữ: admin › Chữ trên app (gf*, gNav*). */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon, store } = A;
  const U = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));
  const G = () => A.GOAL || {};
  const GS = () => A.goalState;
  const nf = (v) => String(Math.round(v * 100) / 100).replace('.', ',');
  const stg = (id) => { const c = A.findCourse(id), I = (A.COURSE_INFO || {})[id]; return !c ? id : I && I.from && I.to ? I.from + ' → ' + I.to : c.exam + ' ' + c.target; };
  const firstLesson = (cids) => { const c = cids.map(A.findCourse).find((x) => x && A.courseHasLessons(x)); const s = c ? A.sessionsOf(c.id)[0] : null; return s ? { c, s, done: !!A.sessionStats(s).done } : null; };

  /* ---------- Nút tư vấn: mở Zalo kèm tóm tắt lựa chọn (anh 22/12/2026: "cần tư vấn thêm thì bay qua Zalo, gửi kèm bản tóm tắt thứ học viên chọn").
     Zalo không nhận chữ soạn sẵn qua link, nên app chép tóm tắt vào bộ nhớ tạm rồi mở Zalo, khách dán vào. Dùng chung: A.zaloAsk(tóm tắt). */
  A.zaloNo = () => String((A.CONTACT || {}).zalo || '').replace(/\D/g, '');
  A.zaloAsk = (sum, topic) => {
    if (A.zaloGo) return A.zaloGo(topic || U('zaloTopic', 'lộ trình học'), String(sum || '').split('\n').map((x) => x.replace(/^- /, '')).filter(Boolean)); /* bản dùng chung của trang bán (ghi cả vào admin › Yêu cầu tư vấn) */
    const z = A.zaloNo(), txt = U('zaloIntro', 'Chào The Tutors, mình cần tư vấn thêm:') + '\n' + String(sum || '').trim();
    const done = () => { if (A.toast) A.toast(U('zaloCopied', 'App đã chép sẵn các lựa chọn của bạn. Bạn dán vào khung chat Zalo rồi gửi nhé.')); };
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => {}); else done(); } catch (e) { /* bỏ qua */ }
    if (z) window.open('https://zalo.me/' + z, '_blank', 'noopener');
  };
  /* ---------- Bài kiểm tra ngắn (làm ngay trong khung) ---------- */
  const TKEY = 'itts-gf-test';
  const tGet = () => { try { return JSON.parse(sessionStorage.getItem(TKEY) || 'null'); } catch (e) { return null; } };
  const tSet = (t) => { try { if (t) sessionStorage.setItem(TKEY, JSON.stringify(t)); else sessionStorage.removeItem(TKEY); } catch (e) { /* bỏ qua */ } };
  /* Đề: A.GOAL.test.sets = [{ id, exam (trống = mọi kỳ thi), name, cut?, questions: [{q,o,a}] }] (thread bán khóa, admin › Trang chọn lộ trình).
     Còn đọc dạng cũ: sets là mảng các mảng câu, hoặc test.questions. Có đề riêng của kỳ thi thì chỉ lấy đề đó. */
  const setsRaw = (ex) => { const T = G().test || {}, L0 = Array.isArray(T.sets) && T.sets.length ? T.sets : T.questions ? [T.questions] : [];
    const L = L0.map((x) => (Array.isArray(x) ? { questions: x } : x || {})).filter((x) => !x.exam || x.exam === ex), own = L.filter((x) => x.exam === ex);
    return (own.length ? own : L).map((x) => Object.assign({}, x, { questions: (x.questions || []).filter((q) => q && q.q && Array.isArray(q.o)) })).filter((x) => x.questions.length); };
  const sets = (ex) => setsRaw(ex).map((x) => x.questions);
  const mix = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* Mỗi lần làm: chọn ngẫu nhiên một đề (khác đề vừa làm nếu có nhiều đề) và trộn thứ tự đáp án */
  /* Không lặp đề: nhớ các đề đã làm của từng kỳ thi (localStorage 'itts-gf-used'), lấy ngẫu nhiên trong các đề chưa làm; làm hết thì xoay vòng, trừ đề vừa làm */
  const UKEY = 'itts-gf-used', uGet = () => { try { return JSON.parse(localStorage.getItem(UKEY) || '{}') || {}; } catch (e) { return {}; } };
  const tStart = (ex) => { const L = sets(ex), RW = setsRaw(ex); if (!L.length) return null; const U0 = uGet(), idOf = (i) => String(RW[i].id || i), used = (U0[ex] || []).filter((id) => RW.some((x, i) => idOf(i) === id));
    let pool = L.map((x, i) => i).filter((i) => !used.includes(idOf(i))); if (!pool.length) { const last = used[used.length - 1]; pool = L.map((x, i) => i).filter((i) => L.length < 2 || idOf(i) !== last); U0[ex] = []; }
    const k = pool[Math.floor(Math.random() * pool.length)]; U0[ex] = (pool.length === L.length ? [] : U0[ex] || used).concat(idOf(k)); try { localStorage.setItem(UKEY, JSON.stringify(U0)); } catch (e) { /* bỏ qua */ }
    const t = { ex, set: k, i: 0, ans: {}, perm: L[k].map((q) => mix(q.o.length)) }; tSet(t); return t; };
  A.gfStartTest = (ex) => { const X = GS() && GS().get(); if (ex && X && X.exam !== ex) GS().set({ exam: ex, goal: '', now: '', tested: '', nowMode: 'self', gf: Object.assign({}, X.gf || {}, { unsure: 0, goal: 0, now: 0 }) }); return tStart(ex || (X && X.exam)); };
  /* (thang dài: mốc đầu 40%, trên mức đoán bừa 25% của 4 đáp án; Fable duyệt chéo 22/12/2026) */
  /* Xếp bậc: cut của đề (sets[].cut, mỗi mốc % một bậc) nếu có; không thì thang 3 bậc đầu theo test.cut như trang kiểm tra cũ,
     thang dài hơn 3 bậc (TOEIC) thì chia đều điểm cho mọi bậc */
  const tLevel = (t) => { const QS = sets(t.ex)[t.set] || [], ok = QS.filter((q, i) => t.ans[i] === +q.a).length, T = G().test || {}, by = setsRaw(t.ex)[t.set] || {};
    const LD = GS().ladder(t.ex), r = ok / Math.max(1, QS.length) * 100;
    const c = Array.isArray(by.cut) ? by.cut : LD.length > 3 ? LD.slice(1).map((x, i) => Math.round(40 + i * 55 / (LD.length - 1))) : (T.cut || [40, 75]);
    const k = Math.min(LD.length - 1, c.filter((x) => r >= x).length); return { ok, n: QS.length, L: LD[k] || LD[0] }; };
  function testPanel(t) {
    const QS = sets(t.ex)[t.set] || [], q = QS[t.i];
    if (!q) return '';
    const pct = Math.round(t.i / QS.length * 100);
    return `<div class="gf-test" aria-live="polite"><div class="gf-th"><b>${esc(U('gfTestT', 'Kiểm tra trình độ'))}</b><span class="muted">${esc(U('gfTestN', 'Câu {i}/{n}', { i: t.i + 1, n: QS.length }))}</span></div>
      <i class="gf-bar"><b style="width:${pct}%"></b></i>
      <p class="gf-q">${esc(q.q)}</p><div class="gl-opts gf-opts" role="radiogroup">${((t.perm || [])[t.i] || q.o.map((o, j) => j)).map((j) => `<button type="button" role="radio" data-gfa="${j}" aria-checked="${t.ans[t.i] === j}">${esc(q.o[j])}</button>`).join('')}</div>
      ${t.i + 1 === QS.length && t.ans[t.i] != null ? `<button type="button" class="btn b-r" data-gfa="${t.ans[t.i]}" data-gfend>${esc(U('gfEnd', 'Xem kết quả'))}</button>` : ''}
      <div class="gf-tf">${t.i ? `<button type="button" class="btn btn-sm b-o" data-gfprev>${icon.prev(14)} ${esc(U('gfPrev', 'Câu trước'))}</button>` : '<span></span>'}<button type="button" class="btn b-link gf-sub" data-gfquit>${esc(U('gfQuit', 'Thoát để tự chọn trình độ'))}</button></div>
      <small class="muted">${esc(U('gfTestNote', 'Câu hỏi đi từ dễ đến khó. Câu nào không biết, bạn chọn đáp án mình thấy hợp lý nhất.'))}</small></div>`;
  }

  /* ---------- Tìm lộ trình ---------- */
  const purposes = () => String(U('gfPurposes', 'Tốt nghiệp đại học = VSTEP B1 | Công chức, viên chức (thường là bậc 3) = VSTEP B1 | Tốt nghiệp thạc sĩ, giáo viên tiếng Anh = VSTEP B2 | Đi làm ở công ty nước ngoài = TOEIC 550 | Trường hoặc nơi làm yêu cầu APTIS = APTIS B1'))
    .split('|').map((x) => x.split('=')).filter((x) => x.length === 2).map(([l, v]) => { const [ex, goal] = v.trim().split(/\s+/); return [l.trim(), ex, goal || '']; }).filter((x) => GS().goals(x[1]).length);
  const WHEN = () => [[4, U('gfW1', 'Trong 1 tháng')], [8, U('gfW2', '2 tháng')], [13, U('gfW3', '3 tháng')], [26, U('gfW6', '6 tháng')], [52, U('gfW12', '1 năm')], ['none', U('gfWNone', 'Chưa có ngày cụ thể')]];
  const opts = (k, list, cur, sub) => `<div class="gl-opts" role="radiogroup">${list.map(([v, t, s]) => `<button type="button" role="radio" data-gf="${k}" data-gv="${esc(String(v))}" aria-checked="${String(cur) === String(v)}">${esc(t)}${sub && s ? `<small>${esc(s)}</small>` : ''}</button>`).join('')}</div>`;

  function state() {
    const S = GS().get(), f = S.gf || {}, ex = GS().goals(S.exam).length ? S.exam : '';
    const GL = ex ? GS().goals(ex) : [], goal = ex && GL.some((x) => x[0] === S.goal) ? S.goal : GL.length === 1 ? GL[0][0] : '';
    const LD = ex ? GS().ladder(ex) : [], nowOk = f.now && (S.nowMode === 'test' ? !!S.tested : LD.some((l) => l[0] === S.now));
    const t = tGet();
    return { S, f, ex, GL, testing: !!(t && ex && t.ex === ex && !t.done), goal: f.goal || GL.length === 1 ? goal : '', when: f.when ? (S.whenMode === 'none' ? 'none' : +S.when) : '', LD, now: nowOk ? (S.nowMode === 'test' ? S.tested : S.now) : '' };
  }
  const save = (p, f) => { const S = GS().get(); GS().set(Object.assign(p, { gf: Object.assign({}, S.gf || {}, f || {}) })); };

  function questions(X) {
    const ex = X.ex, row = (n, t, b, on) => `<div class="gl-q gf-step${on ? '' : ' gf-off'}"><h3><span>${n}</span>${esc(t)}</h3>${b}</div>`;
    const exams = A.goalExams(G(), A.goalData());
    const exSeg = `<div class="sh-seg" role="radiogroup">${exams.concat('?').map((e) => `<button type="button" role="radio" data-gf="exam" data-gv="${e}" aria-checked="${e === '?' ? !!(!ex && X.f.unsure) : ex === e}">${esc(e === '?' ? U('gUnsure', 'Chưa rõ') : e)}</button>`).join('')}</div>`;
    const why = !ex && X.f.unsure ? `<div class="gf-why"><b>${esc(U('gfWhyQ', 'Bạn cần chứng chỉ để làm gì?'))}</b>${opts('purpose', purposes().map((p) => [p[1] + ' ' + p[2], p[0], p[1] + (p[2] ? ' ' + p[2] : '')]), '', true)}<small class="gl-hint">${esc(U('gfWhyHint', 'Mỗi trường, mỗi nơi tuyển dụng có yêu cầu riêng. Bạn nên hỏi lại nơi nhận chứng chỉ, hoặc nhắn tư vấn viên.'))}${A.zaloNo() ? ` <button type="button" class="btn b-link gf-sub" data-gfzalo>${esc(U('gfWhyZalo', 'Hỏi tư vấn viên qua Zalo'))}</button>` : ''}</small></div>` : '';
    const nowB = !ex ? '' : `${X.testing ? '' : opts('now', X.LD.map((l) => [l[0], l[1]]), X.now)}
      ${X.testing ? '' : X.S.nowMode === 'test' && X.S.tested ? `<small class="gl-hint">${esc(U('gfTestHint', 'Bài này chỉ kiểm tra ngữ pháp, từ vựng và đọc hiểu, chưa có Nghe, Viết, Nói. Bạn nên học thử Buổi 1 để xem bài có vừa sức không.'))}</small>` : ''}
      ${X.testing ? '' : X.S.nowMode === 'test' && X.S.tested ? `<p class="gf-tres"><span class="tag t-grn">${icon.check(13)} ${esc(U('gfStart', 'Trình độ ước lượng: {muc}', { muc: (X.LD.find((l) => l[0] === X.S.tested) || [, X.S.tested])[1] }))}${X.f.score ? ' · ' + esc(U('gfScore', 'đúng {s} câu', { s: X.f.score })) : ''}</span> <button type="button" class="btn b-link gf-sub" data-gftest>${esc(sets(ex).length > 1 ? U('gfRetest', 'Làm đề khác') : U('gfRetest1', 'Làm lại'))}</button></p>`
        : GS().testOn() && sets(ex).length ? `<button type="button" class="btn btn-sm b-o gf-tbtn" data-gftest>${icon.test(15)} ${esc(U('gfTestBtn', 'Chưa chắc? Làm bài kiểm tra {phut} phút', { n: (sets(ex)[0] || []).length, phut: ((A.GOAL || {}).test || {}).minutes || 5 }))}</button>` : ''}`;
    return row(1, U('gExamQ', 'Bạn thi gì?'), exSeg + why, true)
      + row(2, U('gAdvGoalQ', 'Bạn cần đạt mức nào?'), ex ? opts('goal', X.GL.map((x) => [x[0], x[0], x[1]]), X.goal, true) : '', !!ex)
      + row(3, U('gfWhenQ', 'Bạn cần có chứng chỉ trong bao lâu nữa?'), ex ? opts('when', WHEN(), X.when) : '', !!ex)
      + row(4, U('gfNowQ', 'Hiện bạn đang ở trình độ nào?'), nowB, !!ex);
  }

  /* Tóm tắt lựa chọn gửi kèm khi nhắn Zalo */
  function summary(X) {
    const L = (list, v) => ((list || []).find((x) => String(x[0]) === String(v)) || [, v])[1];
    const parts = [];
    if (!X.ex) parts.push(U('zsExamNo', 'Kỳ thi: mình chưa rõ, nhờ tư vấn giúp nên thi gì'));
    else {
      parts.push(U('zsExam', 'Kỳ thi: {v}', { v: X.ex }));
      if (X.goal) parts.push(U('zsGoal', 'Mức cần đạt: {v}', { v: X.goal }));
      if (X.when !== '') parts.push(U('zsWhen', 'Thời gian cần có chứng chỉ: {v}', { v: L(WHEN(), X.when) }));
      if (X.now) parts.push(U('zsNow', 'Trình độ hiện tại: {v}', { v: L(X.LD, X.now) + (X.S.nowMode === 'test' && X.f.score ? ' (bài kiểm tra ngắn, đúng ' + X.f.score + ' câu)' : '') }));
      if ([X.goal, X.when, X.now].every((v) => v !== '' && v != null)) { const R = GS().run(Object.assign({}, X.S, { exam: X.ex, goal: X.goal, picks: null, plan: null }));
        if (R.ok && R.courses.length) { const P = R.plan || {}; parts.push(U('zsPlan', 'App gợi ý: {chang}, khoảng {tuan} tuần{goi}', { chang: U('gfLeg', 'Chặng {ten}', { ten: R.courses.map((c) => stg(c.id)).join(', ') }).replace(/^Chặng/, 'chặng'), tuan: R.weeks, goi: !R.cls && R.planPrice ? ', gói ' + (P.months || '') + ' tháng ' + A.money(R.planPrice) : '' })); } }
    }
    return parts.map((x) => '- ' + x).join('\n');
  }
  function result(X) {
    const left = [X.ex, X.goal, X.when, X.now].filter((v) => v === '' || v == null).length;
    const cam = `<span class="gf-ic">${icon.sparkle(26)}</span>`;
    if (left) return `<div class="gf-wait">${cam}<b>${esc(U('gfWaitT', 'Lộ trình của bạn sẽ hiện ở đây'))}</b><p class="muted">${esc(U('gfWait', 'Bạn trả lời {n} câu nữa là xem được lộ trình. Bạn không cần để lại số điện thoại.', { n: left }))}</p></div>`;
    const R = GS().run(Object.assign({}, X.S, { exam: X.ex, goal: X.goal, picks: null, plan: null }));
    if (!R.ok) return `<div class="gf-wait">${cam}<b>${esc(U('gfErrT', 'Chưa tính được lộ trình'))}</b><p class="muted">${esc(U('gfErr', 'App chưa có chặng học cho kỳ thi hoặc mức này. Bạn chọn lại hoặc hỏi tư vấn viên nhé.'))}</p>${A.zaloNo() ? `<button type="button" class="btn b-o" data-gfzalo>${esc(U('gfWhyZalo', 'Hỏi tư vấn viên qua Zalo'))}</button>` : ''}</div>`;
    if (!R.courses.length) return `<div class="gf-wait">${cam}<b>${esc(U('gfHaveT', 'Bạn đã đạt mức này'))}</b><p class="muted">${esc(U('gfHave', 'Trình độ hiện tại của bạn đã bằng mức bạn chọn. Bạn có thể chọn mục tiêu cao hơn, hoặc làm bài kiểm tra để xem lại trình độ.'))}</p>${A.zaloNo() ? `<button type="button" class="btn btn-sm b-o" data-gfzalo>${esc(U('gfWhyZalo', 'Hỏi tư vấn viên qua Zalo'))}</button>` : ''}</div>`;
    const hanT = (WHEN().find((w) => +w[0] === +R.W) || [, R.W + ' ' + U('gfWeeks', 'tuần')])[1].replace(/^Trong /, '').toLowerCase();
    const tag = R.tag || 'grn', late = tag === 'red', tight = tag === 'amb';
    const verdict = R.kind === 'classLow' ? U('gfVLow', 'Bạn cần thêm giờ tự học ngoài lớp') : !R.W ? U('gfVFree', 'Chưa gấp, bạn cứ học vừa sức') : late ? U('gfVLate', 'Chưa kịp trong {han}', { han: hanT }) : tight ? U('gfVTight', 'Kịp trong {han} nhưng khá sát', { han: hanT }) : U('gfVOk', 'Kịp trong {han} nếu bạn học đều', { han: hanT });
    /* Trình độ thấp hơn chặng đầu app có (vd TOEIC dưới 300): nói rõ, không lờ đi */
    const I0 = (A.COURSE_INFO || {})[R.courses[0].id] || {}, kN = X.LD.findIndex((l) => l[0] === X.now), kF = X.LD.findIndex((l) => l[0] === String(I0.from || ''));
    const below = kN >= 0 && kF > kN ? `<p class="muted gf-note">${esc(U('gfBelow', 'Chặng đầu tiên dành cho người ở mức {muc}. Bạn vẫn học được, nhưng vài buổi đầu có thể hơi khó. Bạn nên học thử Buổi 1 trước khi quyết định.', { muc: X.LD[kF][1] }))}</p>` : '';
    const legs = [...new Set(R.courses.map((c) => stg(c.id)))], soon = R.courses.some((c) => !A.courseHasLessons(A.findCourse(c.id) || {}));
    const P = R.plan || {}, mo = P.months || P.mo;
    const price = !R.cls && R.planPrice;
    const L1 = firstLesson(R.courses.map((c) => c.id));
    const C = A.CONTACT || {}, zalo = String(C.zalo || '').replace(/\D/g, '');
    const fix = (late || tight) && !R.cls ? `<p class="gf-fix">${esc(U('gfFix', 'Để kịp ngày bạn cần, bạn có thể tăng giờ học mỗi ngày ở trên. Nếu lịch của bạn đã kín, bạn nên chọn đợt thi sau.'))}</p>` : '';
    return `<div class="gf-res" aria-live="polite"><span class="tag t-${tag}">${esc(verdict)}</span>
      <h2>${esc(U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: R.exam, dau: R.goal }))}</h2>
      <ol class="gf-legs">${(() => { const SP = A.goalSplit ? A.goalSplit(R) : [], wk = (id) => (SP.find((x) => x.id === id) || {}).weeks; const ids = [...new Set(R.courses.map((c) => c.id))];
        return ids.map((id, i) => `<li><span>${i + 1}</span><b>${esc(U('gfLeg', 'Chặng {ten}', { ten: stg(id) }))}</b>${wk(id) ? `<small class="muted">${esc(U('gfLegW', 'khoảng {tuan} tuần', { tuan: wk(id) }))}</small>` : ''}</li>`).join('')
          + (wk('mock') ? `<li><span>${icon.timer(13)}</span><b>${esc(U('gfMockLeg', 'Luyện đề trước khi thi'))}</b><small class="muted">${esc(U('gfLegW', 'khoảng {tuan} tuần', { tuan: wk('mock') }))}</small></li>` : ''); })()}</ol>
      <div class="gf-figs"><div><b>${R.weeks}<small> ${esc(U('gfWeeks', 'tuần'))}</small></b><span>${esc(U('gfWeeksS', 'tức khoảng {thang} tháng, nếu bạn học {gio} giờ mỗi ngày.', { gio: nf(R.cls ? R.hpd : R.useD || R.hpd), thang: nf(Math.round(R.weeks / 4.33 * 2) / 2) }))}</span></div>${price ? `<div><b>${A.money(R.planPrice)}</b><span>${esc(U('gfFeeS', 'cho gói {thang} tháng, học được cả lộ trình. Tính ra mỗi tháng khoảng {thangGia}, chưa gồm lệ phí thi.', { thang: mo || '', n: legs.length, thangGia: A.money(Math.round(R.planPrice / Math.max(1, mo || 1) / 1000) * 1000) }))}</span></div>` : R.cls ? `<div><b>${esc(U('gfClsT', 'Lớp có giáo viên'))}</b><span>${esc(U('gfFeeCls', 'Tư vấn viên sẽ báo bạn học phí và lịch lớp.'))}</span></div>` : ''}</div>
      <div class="gf-hpd"><span class="muted">${esc(U('gfHpdQ', 'Mỗi ngày bạn học được khoảng bao lâu?'))}</span><div class="sh-seg" role="radiogroup">${[[1, U('gfH1', '1 giờ')], [1.5, U('gfH15', '1,5 giờ')], [2, U('gfH2', '2 giờ')], [3, U('gfH3', '3 giờ')]].map(([h, t]) => `<button type="button" role="radio" data-gf="hpd" data-gv="${h}" aria-checked="${+R.hpd === h}">${esc(t)}</button>`).join('')}</div></div>
      ${below}${soon ? `<p class="muted gf-note">${esc(U('gfSoon', 'Lộ trình này có chặng đang soạn bài và sẽ mở dần theo lịch. Trong lúc chờ, bạn học trước phần đã có nhé.'))}</p>` : ''}
      ${fix}
      <div class="gf-acts">${L1 && !L1.done ? `<a class="btn b-r" data-tour-at="resume" href="${A.url.lesson(L1.s.id)}">${esc(U('gfTrial', 'Học thử Buổi 1 miễn phí'))} →</a>`
        : `<button type="button" class="btn b-r" data-login="save" data-login-tab="signup">${esc(U('gfSave', 'Tạo tài khoản để lưu lộ trình'))}</button>`}${R.cls ? (zalo ? `<button type="button" class="btn b-o" data-gfzalo>${esc(U('gfClsBtn', 'Hỏi lịch lớp qua Zalo'))}</button>` : '') : late && zalo ? `<button type="button" class="btn b-o" data-gfzalo>${esc(U('gfLateZalo', 'Nhờ tư vấn viên xem giúp'))}</button>` : `<button type="button" class="btn b-o" data-gfbuy>${esc(U('gfBuy', 'Mua theo gợi ý'))}</button>`}</div>
      ${L1 && L1.done ? `<p class="gf-note"><span class="tag t-grn">${icon.check(13)} ${esc(U('gfTried', 'Bạn đã học thử Buổi 1'))}</span> <a class="gf-sub" href="#/hoc-thu">${esc(U('gfTryMore', 'Thử thêm đề luyện và module'))}</a></p>` : `<p class="gf-note muted">${esc(U('gfSaveHint', 'Bạn muốn lưu lộ trình và phần đã học thử?'))} <button type="button" class="btn b-link gf-sub" data-login="save" data-login-tab="signup">${esc(U('gfSaveLink', 'Tạo tài khoản miễn phí'))}</button></p>`}
      <p class="gf-links"><a class="gf-sub" href="${A.url.goal(R.exam)}">${esc(U('gfMore', 'Chỉnh giờ học, tốc độ và cách học'))}</a><button type="button" class="btn b-link gf-sub" data-gfreset>${esc(U('gfReset', 'Làm lại từ đầu'))}</button></p></div>`;
  }

  A.views.guestFind = () => ({
    title: U('gfTitle', 'Tìm lộ trình'), edit: () => '#/chu-giao-dien',
    html() {
      const X = state(), t = tGet(), testing = X.testing;
      return `${A.earlyBanner ? A.earlyBanner() : ''}<section class="gf-head"><div><h2>${esc(U('gfHeadT', 'Bạn nên học gì và bắt đầu từ đâu?'))}</h2><p class="muted">${esc(U('gfHeadS', 'Bạn trả lời 4 câu, app sẽ gợi ý lộ trình, thời gian học và học phí. Bạn chưa cần tạo tài khoản.'))}</p></div>
        <p class="gf-short"><a href="#/khoa-hoc">${esc(U('gfShort', 'Đã biết mình cần học chặng nào? Xem học phí tại đây'))}</a></p></section>
        <div class="gf-wrap"><section class="card gl-qs gf-qs" aria-label="${esc(U('gfQsL', 'Câu hỏi tìm lộ trình'))}">${questions(X)}</section>
        <section class="card gf-panel" id="gf-panel">${testing ? testPanel(t) : result(X)}</section></div>
        <div class="grid g-2 gf-more"><a class="card gt-s" href="#/hoc-thu"><span class="gt-s-ic">${icon.play(20)}</span><span><b>${esc(U('gfTryT', 'Học thử miễn phí'))}</b><small>${esc(U('gfTryS', 'Bạn thử được Buổi 1, đề luyện, đề thi thử và module mà chưa cần tài khoản.'))}</small></span>${icon.next(16)}</a>
          <a class="card gt-s" href="#/khoa-hoc"><span class="gt-s-ic">${icon.wallet(20)}</span><span><b>${esc(U('gfFeeT', 'Các chặng và học phí'))}</b><small>${esc(U('gfFeeS2', 'Xem từng chặng và giá theo số tháng học.'))}</small></span>${icon.next(16)}</a></div>
        <p class="muted gf-acc">${esc(U('gHaveAcc', 'Đã có tài khoản?'))} <button type="button" class="btn b-link" data-login>${esc(U('loginBtn', 'Đăng nhập'))}</button></p>`;
    },
    onClick(b) {
      const toPanel = () => { if (innerWidth < 900) setTimeout(() => { const el = document.getElementById('gf-panel'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); };
      if (b.dataset.gf) {
        const k = b.dataset.gf, v = b.dataset.gv, X0 = state();
        if (k === 'exam') { if (v === '?') save({ exam: '', goal: '' }, { unsure: 1, goal: 0 }); else { if (v !== X0.S.exam) save({ exam: v, goal: '', now: '', tested: '', nowMode: 'self' }, { unsure: 0, goal: 0, now: 0 }); else save({}, { unsure: 0 }); store.get().gExam = v; store.save(); } }
        if (k === 'purpose') { const [ex, goal] = v.split(' '); save({ exam: ex, goal: goal || '', now: '', tested: '', nowMode: 'self' }, { unsure: 0, goal: goal ? 1 : 0, now: 0 }); store.get().gExam = ex; store.save(); }
        if (k === 'goal') save({ goal: v }, { goal: 1 });
        if (k === 'hpd') { save({ hpd: +v }, {}); return true; }
        if (k === 'when') save(v === 'none' ? { whenMode: 'none' } : { whenMode: 'range', when: +v }, { when: 1 });
        if (k === 'now') { save({ now: v, nowMode: 'self', tested: '' }, { now: 1, score: '' }); tSet(null); }
        const X = state(); if ([X.ex, X.goal, X.when, X.now].every((x) => x !== '' && x != null)) toPanel();
        return true;
      }
      if (b.hasAttribute('data-gftest')) { if (tStart(state().ex)) toPanel(); return true; }
      const t = tGet();
      if (t && b.dataset.gfa != null) {
        t.ans[t.i] = +b.dataset.gfa; const QS = sets(t.ex)[t.set] || [];
        if (t.i + 1 < QS.length) { t.i++; tSet(t); return true; }
        if (!b.hasAttribute('data-gfend')) { tSet(t); return true; } /* câu cuối: chọn xong bấm Xem kết quả, bấm nhầm còn sửa được */
        const r = tLevel(t); t.done = 1; tSet(t); save({ nowMode: 'test', tested: r.L[0], now: r.L[0] }, { now: 1, score: r.ok + '/' + r.n }); toPanel(); return true;
      }
      if (t && b.hasAttribute('data-gfprev')) { t.i = Math.max(0, t.i - 1); tSet(t); return true; }
      if (b.hasAttribute('data-gfquit')) { tSet(null); return true; }
      if (b.hasAttribute('data-gfreset')) { tSet(null); save({ exam: '', goal: '', now: '', tested: '', nowMode: 'self', whenMode: 'range', when: 10 }, { unsure: 0, goal: 0, when: 0, now: 0 }); scrollTo(0, 0); return true; }
      if (b.hasAttribute('data-gfzalo')) { A.zaloAsk(summary(state())); return false; }
      if (b.hasAttribute('data-gfbuy')) { const X = state(), R = GS().run(Object.assign({}, X.S, { exam: X.ex, goal: X.goal, picks: null, plan: null })); if (R.ok && R.cart && R.cart.items.length) A.checkout(R.cart); else location.hash = A.url.goal(X.ex); return false; }
      if (b.hasAttribute('data-login') && A.loginDlg) { A.loginDlg(); return false; }
      return undefined;
    }
  });

  /* Số tháng của gói gợi ý ở Tìm lộ trình (đã trả lời đủ, cùng kỳ thi): thanh trượt Học phí đặt sẵn ở số này */
  A.gfPlanMonths = (ex) => { if (!GS() || !GS().on()) return 0; const X = state(); if (X.ex !== ex || ![X.goal, X.when, X.now].every((v) => v !== '' && v != null)) return 0;
    const R = GS().run(Object.assign({}, X.S, { exam: ex, goal: X.goal, picks: null, plan: null })); return R.ok && !R.cls && R.plan ? +(R.plan.months || R.plan.mo || 0) : 0; };
  /* ---------- Học thử miễn phí (#/hoc-thu) ---------- */
  A.views.tryHub = () => ({
    title: U('gfTryT', 'Học thử miễn phí'), edit: () => '#/chu-giao-dien',
    html() {
      const XS = A.goalExams(G(), A.goalData()), g = A.guestExam ? A.guestExam() : '', ex = XS.includes(g) ? g : (GS() && XS.includes(GS().get().exam) ? GS().get().exam : XS[0]);
      const seg = `<div class="sh-seg" role="radiogroup" aria-label="${esc(U('gExamQ', 'Bạn thi gì?'))}">${XS.map((e) => `<button type="button" role="radio" data-gtex="${e}" aria-checked="${e === ex}">${esc(e)}</button>`).join('')}</div>`;
      const path = (A.pathOf ? A.pathOf(ex) : []).map(A.findCourse).filter((c) => c && A.courseHasLessons(c));
      /* Chặng hợp với khách: lộ trình đã tìm ở Trang chủ (cùng kỳ thi) */
      const X = GS() ? state() : null, fit = X && X.ex === ex && [X.goal, X.when, X.now].every((v) => v !== '' && v != null) ? (() => { const R = GS().run(Object.assign({}, X.S, { exam: ex, goal: X.goal, picks: null, plan: null })); return R.ok ? R.courses.map((c) => c.id) : []; })() : [];
      const nP = Math.max(0, A.rule ? A.rule('guestPractice') : 0), nM = Math.max(0, A.rule ? A.rule('guestMocks') : 0);
      const row = (ic, t, d, h, extra) => `<a class="card gt-s" href="${h}"${extra || ''}><span class="gt-s-ic">${icon[ic](20)}</span><span><b>${esc(t)}</b><small>${esc(d)}</small></span>${icon.next(16)}</a>`;
      const tests = `<section class="stack" aria-labelledby="gt-ts-h"><div class="sec-h"><h2 id="gt-ts-h">${esc(U('gtTestT', 'Đề luyện và thi thử'))}</h2></div><div class="grid g-3 gt-ses">
        ${row('test', U('gtS2', 'Luyện tập'), U('gtS2v', '{n} đề mỗi kỳ thi', { n: nP }), '#/luyen-tap')}${row('timer', U('gtS3', 'Thi thử'), U('gtS3v', '{n} đề đủ 4 kỹ năng', { n: nM }), '#/thi-thu')}</div></section>`;
      const ses = path.length ? `<section class="stack" aria-labelledby="gt-ses-h"><div class="sec-h"><h2 id="gt-ses-h">${esc(U('gtSesT', 'Buổi học thử theo chặng'))}</h2></div>${fit.length ? '' : `<p class="muted">${esc(U('gtWhich', 'Chưa biết bắt đầu từ chặng nào?'))} <a href="#/">${esc(U('gtWhichA', 'Trả lời 4 câu để app gợi ý'))}</a></p>`}<div class="grid g-3 gt-ses">${path.map((c) => { const s = A.sessionsOf(c.id)[0], d = A.sessionStats(s).done;
        return `<a class="card gt-s" href="${A.url.lesson(s.id)}"><span class="gt-s-ic">${icon.book(20)}</span><span><b>${esc(U('gfLeg', 'Chặng {ten}', { ten: stg(c.id) }))}${fit.includes(c.id) ? ` <span class="tag t-grn">${esc(U('gtFit', 'Trong lộ trình của bạn'))}</span>` : ''}</b><small>${esc(d ? U('gtSesDone', 'Đã học thử Buổi 1') : U('gtSes1', 'Buổi 1: {ten}', { ten: s.title || '' }))}</small></span>${icon.next(16)}</a>`; }).join('')}</div></section>` : '';
      const MD = A.MODULES ? Object.values(A.MODULES) : [];
      const mods = A.gModsSection ? A.gModsSection(MD, U('gModsTry', 'Thử ngay module luyện thêm'), U('gModsSub2', 'Bạn thử được ngay tại đây mà chưa cần tài khoản. Mỗi module giá {gia}, dùng được khi bạn có khóa học còn hạn.', { gia: A.money(A.MODULE_PRICE || 0) })) : '';
      return `<section class="gf-head"><div><p class="muted">${esc(U('gtHubS', 'Bạn cứ học thử trước rồi hãy chọn lộ trình, chưa cần tài khoản. Tạo tài khoản miễn phí thì kết quả được lưu lại.'))}</p></div><p class="gf-short"><a href="#/">${esc(U('gtHubFind', 'Chưa biết nên học gì? Tìm lộ trình'))}</a></p></section>
        <div class="gt-hex">${seg}</div>${ses}${tests}${mods}`;
    },
    mount() { const v = document.getElementById('view'); if (v && !v._gtgo) { v._gtgo = 1; v.addEventListener('click', (e) => { const a = e.target.closest('[data-gtgo]'); if (!a) return; const el = document.getElementById(a.dataset.gtgo); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }); } },
    onClick(b) {
      if (b.dataset.gtex) { store.get().gExam = b.dataset.gtex; store.save(); return true; }
      return undefined;
    }
  });
})(window.App);
