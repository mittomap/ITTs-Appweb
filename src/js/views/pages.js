/* Các trang trong khung ứng dụng: Trang chủ, Khóa học, Tiến độ, Hồ sơ */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};

  /* ---------- Thống kê theo buổi ---------- */
  A.sessionStats = (s) => {
    const L = store.get().lessons[s.id] || {}, parts = L.parts || {};
    let total = 0, right = 0, doneN = 0;
    s.parts.forEach((p, i) => {
      const br = A.bestRes(parts[i]); /* lần tốt nhất, kể cả trước khi làm lại cả phần */
      total += p.pages.length;
      right += Object.values(br).filter(Boolean).length;
      doneN += Object.keys(br).length;
    });
    return { total, right, doneN, pct: total ? right / total : 0, done: !!L.done, started: doneN > 0 };
  };
  /* Buổi sau mở khi buổi trước đạt mốc mở khóa (admin › Cài đặt › Quy tắc học, mặc định 90%).
     Mốc này chỉ là gợi ý tiến độ: học viên đã mua khóa có quyền mở bất kỳ buổi nào (nút Mở buổi này trên thẻ buổi, lưu ở store.openSes)
     hoặc mở toàn bộ (store.unlockAll). Buổi đã tự mở thì mọi phần trong buổi cũng mở. */
  /* Quyền vào bài (audit 4): 'on' = khóa còn hạn, 'exp' = đã hết hạn, 'none' = chưa mua. Chưa mua / hết hạn chỉ học thử RULES.trialSes buổi đầu.
     Người soạn (xem trước, sửa trực tiếp) luôn vào được. Bản thật phải chặn cả ở máy chủ (docs/04). */
  /* Kỳ thi học viên được thấy ở Luyện tập, Thi thử: chỉ kỳ thi của khóa đã mua (RULES.ownExamsOnly, tắt ở admin › Cài đặt › Quy tắc học). Chưa mua khóa nào thì thấy mọi kỳ thi để xem thử */
  A.myExams = (all) => { const own = [...new Set((A.COURSES || []).filter((c) => c && c.owned).map((c) => c.exam))]; const mine = all.filter((e) => own.includes(e)); return A.rule('ownExamsOnly') !== false && own.length ? mine : all; };
  /* Tab kỳ thi ở Luyện tập, Thi thử (L = A.PRACTICE / A.MOCKS): kỳ thi của khóa đã mua, kể cả khi chưa có đề (vd TOEIC học bằng video: trang nói rõ vì sao trống,
     không chuyển sang đề VSTEP); chưa mua gì thì các kỳ thi có đề, thêm kỳ thi đang chọn ở Trang chủ */
  A.testExams = (L) => { const has = new Set(L.map(A.examOf)), own = (A.COURSES || []).some((c) => c && c.owned) && A.rule('ownExamsOnly') !== false; return own ? A.myExams(A.examList()) : A.examList().filter((e) => has.has(e) || e === A.startExam()); };
  A.testEmpty = (ex, what) => { const T = (A.UI_TEXT || {}), c = A.COURSES.find((x) => x.exam === ex && x.owned) || A.trialCourse(ex), s = c && A.sessionsOf(c.id)[0];
    return `<div class="card empty">${cam('think', 72)}<h2>${esc(String(T.testEmptyT || 'Chưa có đề {loai} {kythi}').replace('{loai}', what).replace('{kythi}', ex))}</h2><p class="muted">${esc(String(T.testEmptyX || 'Đề {kythi} đang được soạn. Hiện bạn luyện {kythi} bằng câu hỏi nằm ngay trong video bài học.').replace(/\{kythi\}/g, ex))}</p>${c ? `<a class="btn b-r" href="${s ? A.url.lesson(s.id) : A.url.course(c.id)}">${esc(s ? T.testEmptyB || 'Mở bài học video' : T.testEmptyC || 'Xem lộ trình khóa')}</a>` : ''}</div>`; };
  /* Ô Trình độ mục tiêu (Hồ sơ, Lộ trình): học viên chỉ học kỳ thi tính điểm (TOEIC) thì chọn mức điểm, còn lại chọn bậc B1, B2, C1 */
  A.targetField = () => { const p = store.get().profile, own = (A.COURSES || []).filter((c) => c && c.owned), only = own.length && own.every((c) => (A.EXAMS[c.exam] || {}).scored) ? own[0].exam : '';
    if (!only) return { key: 'target', opts: ['B1', 'B2', 'C1'], val: p.target || 'B2' };
    const opts = A.pathOf(only).map((id) => A.findCourse(id).target), top = own.filter((c) => c.exam === only).map((c) => c.target).sort((a, b) => a - b).pop();
    return { key: 'targetScore', opts, val: opts.includes(p.targetScore) ? p.targetScore : opts.includes(top) ? top : opts[0], label: only }; };
  /* Khóa đang học của học viên này: khóa chính (MAIN_COURSE) nếu đã mua, không thì khóa đã mua có bài học, rồi khóa đã mua đầu tiên; chưa mua khóa nào thì '' */
  A.myCourse = () => {
    const own = (A.COURSES || []).filter((c) => c && c.owned); if (!own.length) return '';
    const live = own.filter((c) => A.courseAccess(c.id) === 'on'), pool = live.length ? live : own;
    const left = (c) => A.sessionsOf(c.id).some((s) => !A.sessionStats(s).done);
    const ls = store.get().lastLesson, lc = ls && A.courseOfSession ? A.courseOfSession(ls) : '';
    /* Ưu tiên: khóa của buổi học gần nhất (còn buổi chưa xong), khóa chính, khóa còn buổi chưa học, khóa có bài, khóa đầu tiên. Khóa còn hạn trước khóa hết hạn */
    const m = pool.find((c) => c.id === lc && left(c)) || pool.find((c) => c.id === A.MAIN_COURSE && (left(c) || !A.courseHasLessons(c))) || pool.find(left) || pool.find((c) => A.courseHasLessons(c)) || pool[0];
    return m.id;
  };
  A.courseAccess = (cid) => { const it = A.account ? A.account().items.find((x) => x.cid === cid) : null; if (it) return it.left > 0 ? 'on' : 'exp'; const c = A.findCourse(cid); return c && c.owned ? 'on' : 'none'; };
  /* Buổi có free = '1' (trình soạn › Thông tin buổi › Ai được học): mở cho mọi người, không cần mua khóa hay học theo thứ tự. Đang dùng cho 3 buổi mẫu TOEIC 450 */
  A.sesForAll = (sid) => { const c = A.courseOfSession ? A.courseOfSession(sid) : '', x = c && A.sessionsOf(c).find((y) => y.id === sid); return !!(x && +x.free); };
  A.sessionOpen = (cid, sid) => {
    if (A.sesForAll(sid)) return true;
    if (A.PV || (A.adminMode && A.adminMode()) || A.courseAccess(cid) === 'on') return true;
    const i = A.sessionsOf(cid).findIndex((x) => x.id === sid); return i >= 0 && i < Math.max(0, A.rule('trialSes'));
  };
  A.lessonLockView = (cid, S) => {
    const c = A.findCourse(cid) || {}, exp = A.courseAccess(cid) === 'exp', it = exp && A.account().items.find((x) => x.cid === cid), nm = A.courseName(c) || 'khóa học';
    const R = (k) => String(A.rule(k) || '').replace(/\{khoa\}/g, nm).replace(/\{ngay\}/g, it ? A.fmtDate(it.end) : '').replace(/\{n\}/g, Math.max(0, A.rule('trialSes')));
    return { title: 'Buổi ' + S.no + ' · ' + S.title, crumb: ['#/khoa-hoc/' + cid, nm], edit: () => '#/quy-tac-hoc',
      html: () => `<div class="card empty les-lock">${A.cam('think', 88)}<h2>${esc(R(exp ? 'lockExpTitle' : 'lockNoneTitle'))}</h2><p class="muted">${esc(R(exp ? 'lockExpText' : 'lockNoneText'))}</p><div class="row" style="justify-content:center;gap:10px"><button class="btn b-r" data-checkout="${esc(cid)}">${icon.cart(18)} ${exp ? 'Gia hạn khóa' : 'Mua khóa'}</button><a class="btn b-o" href="#/khoa-hoc/${esc(cid)}">Về trang khóa</a></div></div>` };
  };
  A.sesFree = (id) => { const st = store.get(); return !!st.unlockAll || !!(id && (st.openSes || {})[id]) || A.sesForAll(id); };
  A.sessionUnlocked = (i, S) => { S = S || A.VSTEP_SESSIONS; return !!store.get().unlockAll || i === 0 || !S[i - 1] || A.sesFree(S[i] && S[i].id) || A.sessionStats(S[i - 1]).pct >= A.pass(); };
  /* Lời nhắc khi mở trước (admin › Quy tắc học, sửa trực tiếp được): {s} = buổi/phần định mở, {prev} = buổi/phần nên học trước, {pct} = mốc gợi ý, {be} = tên bé đang chọn */
  A.skipText = (k, v) => String(A.rule(k) || '').replace(/\{(s|prev|pct|be)\}/g, (_, x) => (x === 'pct' ? A.passPct() : x === 'be' ? (A.bName ? A.bName() : 'Bé') : v[x] || ''));
  /* Hỏi nhẹ trước khi mở: trả về true (mở mục này), 'all' (mở toàn bộ) hoặc false (học theo gợi ý) */
  A.askSkip = (v) => A.dialog({
    title: esc(A.skipText('skipTitle', v)), art: A.cam ? A.cam('think', 72) : '', cls: 'dlg-sm dlg-skip',
    html: `<p class="muted">${esc(A.skipText('skipAsk', v))}</p><button type="button" class="btn b-link skip-all" data-dlg="all">${esc(A.skipText('skipAll', v))}</button>${A.adminMode && A.adminMode() ? `<button type="button" class="btn btn-sm b-o skip-edit" data-dlg="edit">${icon.pen(14)} Sửa lời nhắc này</button>` : ''}`,
    ok: esc(A.skipText('skipOk', v)), cancel: esc(A.skipText('skipBack', v))
  }).then((r) => { if (r === 'edit' && A.adminEdit) { A.adminEdit('#/quy-tac-hoc'); return false; } return r; });
  A.openSession = (id, all) => { const st = store.get(); if (all) st.unlockAll = true; else (st.openSes = st.openSes || {})[id] = true; store.save(); };
  A.skillProgress = () => {
    const out = { listening: [0, 0], reading: [0, 0], writing: [0, 0], speaking: [0, 0] };
    const map = (q) => q.kind === 'speak' || q.kind === 'ar' ? 'speaking' : q.kind === 'write' ? 'writing' : q.audio || q.kind === 'dialogue' ? 'listening' : 'reading';
    A.VSTEP_SESSIONS.forEach((s) => {
      const L = store.get().lessons[s.id] || {}, parts = L.parts || {};
      s.parts.forEach((p, pi) => p.pages.forEach((q, gi) => {
        const k = map(q); out[k][1]++;
        if (A.bestRes(parts[pi])[gi]) out[k][0]++;
      }));
    });
    store.get().tests.forEach((t) => { if (out[t.skill] && t.score10 != null) { out[t.skill][0] += t.score10 / 10 * 5; out[t.skill][1] += 5; } });
    return out;
  };

  const greet = () => { const h = new Date().getHours(); return h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; };

  function nextSession(cid) {
    const S = A.sessionsOf(cid);
    const last = store.get().lastLesson && A.findSession(store.get().lastLesson);
    if (last && S.includes(last) && !A.sessionStats(last).done) return last;
    /* Không còn buổi nào vừa mở vừa chưa xong (vd xong Buổi 1 nhưng chưa đạt để mở Buổi 2): về buổi đã mở xa nhất, không nhảy tới buổi cuối khóa */
    return S.find((s, i) => A.sessionUnlocked(i, S) && !A.sessionStats(s).done) || S.filter((s, i) => A.sessionUnlocked(i, S)).pop() || S[0];
  }
  /* Đầu Trang chủ theo từng học viên: khóa đang học có bài trên app (học tiếp), khóa đã mua nhưng bài đang soạn, hay chưa mua khóa nào (học thử buổi đầu khóa chính) */
  A.heroCta = () => {
    const U = (k, v) => String((A.UI_TEXT || {})[k] || '').replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m)).replace(/[.\s]+$/, '');
    const gx = store.get().gExam, my = A.myCourse(), c = A.findCourse(my || (A.trialCourse && A.examList().includes(gx) ? A.trialCourse(gx).id : A.MAIN_COURSE)), /* chưa mua: khóa học thử theo kỳ thi đã chọn lúc là khách */ has = c && A.courseHasLessons(c), ns = has ? nextSession(c.id) : null, kh = c ? A.courseName(c) : '';
    const sesCard = (s, small) => { const st = A.sessionStats(s); return { s, small, pct: Math.round(st.pct * 100), started: st.started }; };
    if (my && A.courseAccess(my) === 'exp') return { note: U('heroExp', { khoa: kh }), href: A.url.course(c.id), btn: U('heroExpBtn'), c, small: U('sideMineC'), soon: 1, side: U('heroExpBtn') };
    if (my && ns) return Object.assign(sesCard(ns, U('sideMine')), { note: U('heroMine', { khoa: kh }), href: A.url.lesson(ns.id), btn: `${A.sessionStats(ns).started ? 'Học tiếp' : 'Bắt đầu'} Buổi ${ns.no}`, c, mine: 1 });
    if (my) return { note: U('heroSoon', { khoa: kh }), href: A.url.course(c.id), btn: U('heroSoonBtn'), c, small: U('sideMineC'), soon: 1, side: U('heroSoonSide') };
    /* Chưa mua khóa nào: học thử các buổi đầu (RULES.trialSes) của khóa chính; học thử xong thì mời chọn khóa */
    const S = has ? A.sessionsOf(c.id) : [], trial = S.slice(0, Math.max(0, A.rule('trialSes')));
    const t1 = trial.find((s) => !A.sessionStats(s).done);
    if (t1) return Object.assign(sesCard(t1, U('heroNoneSide')), { note: U('heroNone', { khoa: kh }), href: A.url.lesson(t1.id), btn: U('heroNoneBtn', { n: t1.no }), c, none: 1 });
    return { note: U(trial.length ? 'heroTrialDone' : 'heroNoCourse'), href: '#/khoa-hoc', btn: U('heroPickBtn'), none: 1 };
  };

  /* ---------- Trang chủ của khách (chưa đăng nhập, src/js/auth.js; anh 18/12/2026) ----------
     Khách chỉ thấy: Bạn thi gì? (VSTEP / APTIS / Chưa rõ), học thử Buổi 1 của khóa hợp kỳ thi (Chưa rõ: làm một đề thi thử để biết bậc),
     các gói của kỳ thi đó (bấm là sang trang thanh toán, thanh toán thì phải đăng nhập), lối Đăng nhập cho người đã có tài khoản.
     Chữ sửa ở admin › Chữ trên app (khóa g*, login*). Số bài thử: admin › Cài đặt › Quy tắc học (guestPractice, guestMocks). */
  const GX = () => A.examList(); let kyDone = false;
  /* Kỳ thi của khách: đã chọn thì giữ; chưa chọn thì lấy theo link (?ky=aptis, web giới thiệu trang APTIS), không có thì VSTEP (khóa chính)
     để người lướt thấy ngay nút học thử và giá, không gặp trang trống (người duyệt, chuyên gia 18/12/2026) */
  A.guestExam = () => {
    /* Link có ?ky (web giới thiệu mở app từ trang kỳ thi, landing) thì theo link, một lần mỗi lần mở trang; sau đó khách tự bấm đổi thì giữ lựa chọn của khách (thread web 18/12/2026) */
    const st = store.get(); let e = st.gExam;
    if (!kyDone) { kyDone = true; const q = String(new URLSearchParams(location.search).get('ky') || '').toUpperCase(); if (GX().includes(q) && q !== e) { e = q; st.gExam = e; store.save(); } }
    if (!(GX().includes(e) || e === '?')) { e = 'VSTEP'; st.gExam = e; store.save(); }
    return e;
  };
  /* Kỳ thi mở sẵn ở Luyện tập, Thi thử: khóa đang học; chưa mua khóa nào (khách hay tài khoản mới) thì theo kỳ thi đã chọn ở Trang chủ khách
     (rà 18/12/2026: khách chọn APTIS mà Luyện tập vẫn mở VSTEP) */
  A.startExam = () => { const my = A.myCourse(), c = A.findCourse(my || A.MAIN_COURSE), g = A.auth && A.auth.guest ? A.guestExam() : store.get().gExam; return !my && GX().includes(g) ? g : (c && c.exam) || 'VSTEP'; };
  /* Khóa học thử của kỳ thi: khóa chính (B1) nếu có bài, không thì khóa đầu tiên có bài trong lộ trình */
  A.trialCourse = (exam) => { const P = (A.pathOf ? A.pathOf(exam) : []).map(A.findCourse).filter((c) => c && A.courseHasLessons(c)); return (exam === 'VSTEP' && A.findCourse(A.MAIN_COURSE)) || P.find((c) => /b1$/.test(c.id)) || P[0] || (exam && A.pathOf ? A.findCourse(A.pathOf(exam)[0]) : null) || A.findCourse(A.MAIN_COURSE); };
  A.views.guestHome = () => ({
    title: 'Trang chủ', edit: () => '#/chu-giao-dien',
    html() {
      const T = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));
      const ex = A.guestExam(), exam = GX().includes(ex) ? ex : '', c = exam ? A.trialCourse(exam) : null;
      const t1 = c ? A.sessionsOf(c.id)[0] : null, done = t1 && A.sessionStats(t1).done;
      /* Tư vấn chọn khóa theo đầu ra ngay trên Trang chủ khách (anh 22/12/2026: "chưa đăng nhập thì là tư vấn chọn khóa"; chuyên gia trải nghiệm):
         2 câu (kỳ thi, đầu ra), chọn xong hiện gợi ý rút gọn (khóa, số tuần, học phí) với nút Học thử Buổi 1 của khóa gợi ý và Xem lộ trình đầy đủ
         (#/chon-lo-trinh, 5 câu còn lại). Không hiện % khả năng đạt ở đây. Câu trả lời dùng chung với trang chọn lộ trình (A.goalState). Chữ: gAdv*. */
      const GS = A.goalState && A.goalState.on() && exam ? A.goalState : null, gst = GS ? GS.get() : null;
      const GL = GS ? GS.goals(exam) : [], goal = GL.length === 1 ? GL[0][0] : gst && gst.exam === exam && GL.some((x) => x[0] === gst.goal) ? gst.goal : '';
      const R = goal ? GS.run(Object.assign({}, gst, gst.exam === exam ? {} : { now: '', tested: '', nowMode: 'self', picks: null, plan: null }, { exam, goal })) : null, RC = R && R.ok ? R.courses.map((x) => A.findCourse(x.id)).filter(Boolean) : [];
      const rT = RC.find((x) => A.courseHasLessons(x)), rT1 = rT ? A.sessionsOf(rT.id)[0] : null, rDone = rT1 && A.sessionStats(rT1).done;
      const showAll = !RC.length || sessionStorage.getItem('itts-g-all') === exam;
      const seg = `<div class="sh-seg g-seg" role="radiogroup" aria-label="${esc(T('gExamQ', 'Bạn thi gì?'))}">${GX().concat('?').map((e) => `<button type="button" role="radio" data-gexam="${e}" aria-checked="${ex === e}">${esc(e === '?' ? T('gUnsure', 'Chưa rõ') : e)}</button>`).join('')}</div>`;
      const hero = !ex ? `<p>${esc(T('gPick', 'Chọn kỳ thi để xem buổi học thử và các khóa phù hợp.'))}</p>`
        : ex === '?' ? `<p>${esc(T('gUnsureText', 'Chưa rõ trình độ? Làm một đề thi thử để biết bậc của bạn, rồi chọn khóa vừa sức.'))}</p><div class="acts"><a class="btn b-r" href="#/thi-thu">${esc(T('gUnsureBtn', 'Làm đề thi thử'))} →</a>${GX().map((e) => `<button type="button" class="btn b-o" data-gexam="${e}">${esc(T('gSeeExam', 'Xem khóa {kythi}', { kythi: e }))}</button>`).join('')}</div>`
        : GS && GL.length ? (() => {
          const gq = `<div class="g-q"><b>${esc(T('gAdvGoalQ', 'Bạn cần đầu ra nào?'))}</b><div class="sh-seg g-seg" role="radiogroup" aria-label="${esc(T('gAdvGoalQ', 'Bạn cần đầu ra nào?'))}">${GL.map((x) => `<button type="button" role="radio" data-ggoal="${esc(x[0])}" aria-checked="${goal === x[0]}"${x[1] ? ` title="${esc(x[1])}"` : ''}>${esc(x[0])}</button>`).join('')}</div></div>`;
          if (!RC.length) return `${gq}<p>${esc(goal ? T('gAdvNone', 'Với trình độ đang tính, bạn đã có đầu ra này. Xem lộ trình đầy đủ để chọn lại trình độ hoặc đầu ra cao hơn.') : T('gAdvPick', 'Chọn đầu ra, app gợi ý khóa nên học, số tuần và học phí. Muốn xem cách học trước thì học thử Buổi 1.'))}</p>
            <div class="acts">${t1 && !done ? `<a class="btn b-r" data-tour-at="resume" href="${A.url.lesson(t1.id)}">${esc(T('gTrialBtn', 'Học thử Buổi 1'))} →</a>` : ''}<a class="btn ${t1 && !done ? 'b-o' : 'b-r'}" href="${A.url.goal(exam)}">${esc(T('gAdvFull', 'Xem lộ trình đầy đủ'))}</a></div>`;
          const LD = GS.ladder(exam), nowL = (LD.find((l) => l[0] === R.now) || [, R.now])[1], gd = (GL.find((x) => x[0] === R.goal) || [])[1], soon = RC.some((x) => !A.courseHasLessons(x));
          const hpd = String(Math.round(R.hpd * 100) / 100).replace('.', ',');
          const info = R.cls ? T('gAdvCls', 'Lớp có giáo viên, khoảng {tuan} tuần. Học phí được tư vấn.', { tuan: R.weeks })
            : T('gAdvInfo', 'Khoảng {tuan} tuần nếu học {gio} giờ mỗi ngày · học phí {gia}', { tuan: R.weeks, gio: hpd, gia: R.planPrice ? A.money(R.planPrice) : '0đ' }) + (soon ? ' ' + T('gAdvSoon', '(có khóa đang soạn bài, mở dần theo lịch)') : '');
          return `${gq}<div class="g-adv" aria-live="polite"><small>${esc(T('gAdvFor', 'Gợi ý cho đầu ra {dau} {mota}', { dau: R.goal, mota: gd ? '(' + gd + ')' : '' }).trim())}</small><b>${RC.map((x) => esc(A.courseName(x))).join(' <span aria-hidden="true">→</span> ')}</b><span>${esc(info)}</span>
            <small class="muted">${esc(T('gAdvNow', 'Tính cho người đang ở mức {muc}.', { muc: nowL }))}${GS.testOn() ? ` <a href="${A.url.placement(exam)}">${esc(T('gAdvTest', 'Chưa chắc trình độ? Làm bài kiểm tra ngắn'))}</a>` : ''}</small></div>
            <div class="acts">${rT1 && !rDone ? `<a class="btn b-r" data-tour-at="resume" href="${A.url.lesson(rT1.id)}">${esc(T('gAdvTrial', 'Học thử Buổi 1 {khoa}', { khoa: A.courseName(rT) }))} →</a>` : ''}<a class="btn ${rT1 && !rDone ? 'b-o' : 'b-r'}" href="${A.url.goal(exam)}">${esc(T('gAdvFull', 'Xem lộ trình đầy đủ'))}</a></div>`;
        })()
        : `<p>${esc(!t1 ? T('gHeroSoon', 'Bài học khóa {khoa} đang được soạn. Bạn xem trước lộ trình và các khóa bên dưới.', { khoa: A.courseName(c) }) : T(done ? 'gHeroDone' : 'gHeroText', done ? 'Bạn đã học thử xong Buổi 1 khóa {khoa}. Chọn gói để học tiếp, tiến độ được giữ lại khi bạn tạo tài khoản.' : 'Học thử miễn phí Buổi 1 khóa {khoa}, không cần tài khoản. Thấy hợp rồi hãy chọn gói.', { khoa: A.courseName(c) }))}</p>
          <div class="acts">${t1 && !done ? `<a class="btn b-r" data-tour-at="resume" href="${A.url.lesson(t1.id)}">${esc(T('gTrialBtn', 'Học thử Buổi 1'))} →</a>` : ''}<button type="button" class="btn ${t1 && !done ? 'b-o' : 'b-r'}" data-gscroll="g-cmp">${esc(T('gCoursesBtn', 'Xem các khóa'))}</button></div>`;
      /* Thẻ khóa cho khách (anh 18/12/2026: "đừng làm thông tin khóa hời hợt"): mỗi khóa đủ 5 câu người mua hỏi, đọc lướt từ trên xuống:
         bước mấy trong lộ trình (Dành cho chỉ lấy câu đầu, đủ điều kiện ở trang khóa; từ trình độ nào lên trình độ nào), đầu ra, thời lượng, dành cho ai, học xong làm được gì; chân thẻ là giá Khóa lẻ 6 / 12 tháng
         (A.planPrice, cùng khối giá thẻ khóa khi đã đăng nhập) và nút Chọn gói. Dữ liệu lấy từ khóa (Nội dung học › Khóa học) và Trang giới thiệu khóa
         (COURSE_INFO), không viết riêng cho khách. Khóa chưa có bài trên app ghi rõ để không hứa thứ chưa có. Chữ: admin › Chữ trên app (gCc*). */
      const path = exam ? A.pathOf(exam) : [], all = exam ? path.concat(A.COURSES.filter((x) => x.exam === exam && !path.includes(x.id)).map((x) => x.id)).map(A.findCourse).filter(Boolean) : [];
      /* Khóa đi nhanh (trường altOf) tách nhóm riêng dưới Trọn bộ (chuyên gia bán hàng 18/12/2026): lộ trình chính 3 bước → Trọn bộ → Đi nhanh */
      const isFast = (x) => !!(x.altOf && A.findCourse(x.altOf)), CS0 = all.filter((x) => !isFast(x)), FS = showAll ? all.filter(isFast) : [];
      /* Đã chọn đầu ra: chỉ hiện khóa trong gợi ý (bấm Xem tất cả khóa để mở hết, nhớ trong phiên); bước lộ trình vẫn đánh số theo lộ trình đủ */
      const CS = showAll ? CS0 : RC;
      const gCard = (x) => {
        const I = (A.COURSE_INFO || {})[x.id] || {}, i = CS0.indexOf(x), alt = isFast(x) && A.findCourse(x.altOf), has = A.courseHasLessons(x);
        const lv = I.from && I.to ? `${I.from} → ${I.to}` : x.target || '';
        const step = alt ? T('gCcFast', 'Bản cấp tốc của {khoa}', { khoa: A.courseName(alt) }) : i >= 0 ? T('gCcStep', 'Bước {n} trong lộ trình', { n: i + 1 }) : '';
        const dur = x.perWeek ? T('gCcDur', '{buoi} buổi · {tuan} tuần', { buoi: x.sessions, tuan: Math.ceil(x.sessions / x.perWeek) }) : A.uiTx('mapSelf', { buoi: x.sessions }); /* thẻ gọn: bỏ số giờ (ở trang chi tiết) */
        const t1x = has ? A.sessionsOf(x.id)[0] : null, CP = A.coursePlans(x.exam), EP = CP[0] && A.earlyPrice ? A.earlyPrice(CP[0], false) : null;
        const fit = x.fit || String(I.who || '').split(/(?<=[.;])\s+(?=[A-ZĐÂÊÔƠƯÁÀẢÃẠ])/)[0];
        /* Giá gọn một dòng: giá các gói Khóa lẻ theo số tháng (Early bird thì gói đầu gạch giá cũ); Trọn bộ ở khối ngay dưới nên không nhắc lại */
        const price = CP.map((p, j) => `${j ? '<span class="g-cc-or">·</span>' : ''}<span class="nw">${!j && EP != null && EP < +p.price ? `<s>${A.money(+p.price)}</s> ` : ''}<b>${A.money(!j && EP != null ? EP : +p.price)}</b> / ${p.months} ${esc(T('gCcMonth', 'tháng'))}</span>`).join(' ');
        return `<article class="course-card other g-cc"><div class="g-cc-h"><span class="g-cc-th">${A.courseThumb(x, 44)}</span><div><small class="g-cc-k">${esc(step)}${has ? '' : ` · ${esc(T('gCcSoonTx', 'Bài đang soạn'))}`}</small><div class="g-cc-n"><h3>${esc(A.courseName(x))}</h3>${lv ? `<span class="tag g-cc-lv">${esc(lv)}</span>` : ''}</div></div></div>
          <div class="c-info"><div><small>${esc(T('gCmpOut', 'Đầu ra'))}</small><b>${A.escNw(x.out || x.targetName + ' · ' + x.band)}</b></div><div><small>${esc(T('gCmpLen', 'Thời lượng'))}</small><b>${dur.split(' · ').map((d) => `<span class="nw">${esc(d)}</span>`).join(' · ')}</b></div></div>
          ${fit ? `<p class="g-cc-who"><b>${esc(T('gCcWho', 'Hợp với'))}:</b> ${esc(fit)}</p>` : ''}
          <p class="g-cc-links">${has ? `<a href="${A.url.lesson(t1x.id)}">${esc(T('gCcTrial', 'Học thử Buổi 1'))}</a><span aria-hidden="true">·</span>` : ''}<a href="#/khoa-hoc/${esc(x.id)}">${esc(T('gCcMore', 'Xem chi tiết khóa'))}</a></p>
          <div class="g-cc-f"><span class="g-cc-pr">${price}</span><button class="btn b-o btn-sm" data-checkout="${esc(x.id)}">${icon.cart(15)} ${esc(T('gPlanBtn', 'Chọn gói'))}</button></div></article>`;
      };
      const cmp = CS.length ? `<section class="stack" id="g-cmp" aria-labelledby="g-cmp-h"><div class="sec-h"><h2 id="g-cmp-h">${esc(showAll ? T('gCcTitle', 'Các khóa {kythi}', { kythi: exam }) : T('gAdvCcTitle', 'Khóa trong gợi ý của bạn'))}</h2>${!showAll ? `<button type="button" class="b-link" data-gall>${esc(T('gAdvAll', 'Xem tất cả khóa {kythi}', { kythi: exam }))}</button>` : ''}<span class="muted" style="font-size:14px"${showAll && A.MOCKS.some((m) => A.examOf(m) === exam) ? '' : ' hidden'}>${esc(T('gCcSub', 'Chưa rõ nên học khóa nào?'))} <a href="#/thi-thu">${esc(T('gCcUnsure', 'Làm đề thi thử để biết trình độ'))}</a></span></div>
        <div class="grid g-ccs${CS.length === 4 ? ' n4' : ''}">${CS.map(gCard).join('')}</div></section>` : '';
      const fast = FS.length ? `<section class="stack" id="g-fast" aria-labelledby="g-fast-h"><div class="sec-h"><h2 id="g-fast-h">${esc(T('gFastTitle', 'Cần chứng chỉ sớm: khóa cấp tốc'))}</h2><span class="muted" style="font-size:14px">${esc(T('gFastSub', 'Ít buổi hơn, bỏ phần học nền, cần đầu vào cao hơn'))}${FS.some((x) => !path.includes(x.id)) ? '. ' + esc(T('gCcNoBundle', 'Bán riêng, không thuộc Trọn bộ')) : ''}</span></div>
        <div class="grid g-ccs">${FS.map(gCard).join('')}</div></section>` : '';
      /* Học trọn lộ trình: các gói Trọn bộ, ghi rõ gồm khóa nào, tổng số buổi, hạn, quà; Trọn bộ so với mua lẻ gói rẻ nhất (so trung thực: mỗi khóa lẻ có hạn riêng),
         Trọn bộ + Mentor so với Trọn bộ. Số tự tính từ giá, không viết tay */
      const BP = exam ? A.bundlePlans(exam).filter((p) => +p.price >= 0) : [], L0 = A.coursePlans(exam).slice().sort((a, b) => a.price - b.price)[0];
      const tot = path.map(A.findCourse).filter(Boolean).reduce((n, x) => n + (+x.sessions || 0), 0), base = BP.find((p) => !p.mentorMonths);
      const bpPrice = (p) => { const ep = A.earlyPrice(p, false); return ep != null ? ep : +p.price; };
      const plans = BP.length && path.length > 1 ? `<section class="stack" id="g-plans" aria-labelledby="g-plans-h"><div class="sec-h"><h2 id="g-plans-h">${esc(T('gBundleTitle', 'Học trọn lộ trình {kythi}', { kythi: exam }))}</h2></div>
        <div class="grid g-2 g-plans">${BP.map((p) => { const pr = bpPrice(p), le = L0 ? path.length * +L0.price : 0;
          const cmpTx = p.mentorMonths ? (base ? T('gPlMentorCmp', 'Thêm {gia} so với Trọn bộ để có Mentor {thang} tháng.', { gia: A.money(pr - bpPrice(base)), thang: p.mentorMonths }) : '')
            : le > pr ? T('gPlCmp', 'Mua lẻ {n} khóa: từ {gia} (mỗi khóa {thang} tháng riêng).', { n: path.length, gia: A.money(le), thang: L0.months }) : '';
          return `<article class="card pad g-plan"><div class="g-plan-h"><b>${esc(A.planName(p, exam))}</b>${p.best ? A.bestMark() : ''}</div>${A.bundleInc ? A.bundleInc(exam, p, true) : ''}
            <div class="g-plan-i"><div><small>${esc(T('gPlTotal', 'Tổng'))}</small><b>${esc(T('gPlTotalV', '{buoi} buổi', { buoi: tot }))}</b></div><div><small>${esc(T('gPlTerm', 'Hạn dùng'))}</small><b>${esc(p.mentorMonths ? T('gPlTermM', 'Khóa {thang} tháng · Mentor {mentor} tháng, tính khi bạn bắt đầu', { thang: p.months, mentor: p.mentorMonths }) : T('gPlTermV', '{thang} tháng, chung cho cả bộ', { thang: p.months }))}</b></div></div>
            <p class="muted">${esc(A.priceSub(p, exam).replace(/,?\s*một hạn chung\s*/i, ' '))}</p>
            ${cmpTx ? `<p class="g-plan-cmp">${esc(cmpTx)}</p>` : ''}
            <div class="g-plan-f"><span class="g-price">${pr < +p.price ? `<s>${A.money(+p.price)}</s>` : ''}<b>${A.money(pr)}</b></span><button class="btn ${p.best ? 'b-r' : 'b-o'}" data-checkout="${esc(path[0])}" data-plan="${esc(p.id)}">${icon.cart(16)} ${esc(T('gPlanBtn', 'Chọn gói'))}</button></div></article>`; }).join('')}</div>
        <p class="muted g-note">${esc(T('gPlansNote', 'Bấm Chọn gói để xem đơn. Đến bước thanh toán, bạn đăng nhập hoặc tạo tài khoản; hạn dùng tính từ ngày mua.').replace('hạn dùng tính từ ngày mua', A.termByOpen(exam) ? A.termNote(exam) : 'hạn dùng tính từ ngày mua'))}</p></section>` : '';
      const MD = A.MODULES ? Object.values(A.MODULES) : [];
      const incl = T('gTrialIncl', 'Học thử gồm: Buổi 1 của các khóa đã có bài, {luyen} đề luyện và {thithu} đề thi thử mỗi kỳ thi, các bài đầu của mọi module. Tài khoản miễn phí giữ tiến độ; các đề còn lại mở khi bạn có khóa còn hạn của kỳ thi đó.', { thithu: Math.max(0, A.rule('guestMocks')), luyen: Math.max(0, A.rule('guestPractice')) });
      const C = A.CONTACT || {}, zalo = String(C.zalo || '').replace(/\D/g, '');
      /* Phương án A kèm dấu đã thử (anh chọn 18/12/2026): hero giữ nút chính Học thử Buổi 1, bên cạnh là khung thử Nhìn tranh làm được ngay;
         dưới hero là dải 4 lối thử (Khóa, Luyện tập, Thi thử, Module), rồi 6 module thử ngay trong thẻ, rồi các khóa, Trọn bộ, cấp tốc, ba mức Khách / Tài khoản / Mua.
         Chưa rõ kỳ thi: vẫn có dải thử và module, lối Khóa học dẫn vào Buổi 1 của khóa chính. */
      const foot = `<section class="card pad g-foot"><p>${esc(incl)}</p>${zalo ? `<p><a href="https://zalo.me/${esc(zalo)}" target="_blank" rel="noopener">${esc(T('gAsk', 'Cần hỏi trước? Nhắn tư vấn viên qua Zalo'))}</a></p>` : ''}<p class="muted">${esc(T('gHaveAcc', 'Đã có tài khoản?'))} <button type="button" class="b-link" data-login="">${esc(T('loginBtn', 'Đăng nhập'))}</button>. ${esc(T('gNoAcc', 'Chưa có?'))} <button type="button" class="b-link" data-login="" data-login-tab="signup">${esc(T('gSignupFree', 'Tạo tài khoản miễn phí'))}</button></p></section>`;
      const tc = c || A.trialCourse('VSTEP'), tt1 = t1 || (tc && A.courseHasLessons(tc) ? A.sessionsOf(tc.id)[0] : null);
      const heroA = `<section class="hero bd-hero g-hero gta-hero"><div><div class="eyebrow">${esc(T('gEyebrow', 'Chào bạn'))}</div><h2>${esc(GS && GL.length ? T('gAdvTitle', 'Chọn khóa theo đầu ra bạn cần, học thử trước khi mua') : T('gHeroTitle', 'Học thử Buổi 1 miễn phí trước khi chọn khóa'))}</h2><div class="g-q"><b>${esc(T('gExamQ', 'Bạn thi gì?'))}</b>${seg}</div>${hero}</div>
        <div class="gta-side" data-tour-at="buddy"><div class="bd-stage-top">${cam('hi', 64)}<p class="bd-bub">${A.buddyName()}: ${esc(ex === '?' ? T('gBuddyUnsure', 'Làm một đề thi thử với mình nhé, xong mình gợi ý khóa vừa sức!') : T('gtaBub', 'Nhìn hình, gõ từ tiếng Anh với mình nhé!'))}</p></div>${A.buddyChips('stage')}${A.MODULES.pic ? A.gModCard(A.MODULES.pic, { noDesc: true, set: 1 }) : ''}</div></section>`;
      const modsA = A.gModsSection(MD.filter((M) => M.id !== 'pic' || !A.MODULES.pic), T('gModsTry', 'Thử ngay module luyện thêm'), T('gModsSub2', 'Thử ngay trong thẻ, chưa cần tài khoản · {gia} một module, mua kèm khóa còn hạn', { gia: A.money(A.MODULE_PRICE || 0) }));
      return `${A.earlyBanner()}${heroA}${A.gTryStrip(exam, tc, tt1, done)}${cmp}${modsA}${plans}${fast}${A.gTiers(exam)}${foot}`;
    },
    onClick(b) { if (b.dataset.gexam) { store.get().gExam = b.dataset.gexam; store.save(); if (A.goalState && b.dataset.gexam !== '?' && A.goalState.get().exam !== b.dataset.gexam) A.goalState.set({ exam: b.dataset.gexam, goal: '', now: '', tested: '' }); return true; }
      if (b.dataset.ggoal) { const ex = A.guestExam(); A.goalState.set(Object.assign(A.goalState.get().exam === ex ? {} : { now: '', tested: '', nowMode: 'self' }, { exam: ex, goal: b.dataset.ggoal })); return true; }
      if (b.hasAttribute('data-gall')) { sessionStorage.setItem('itts-g-all', A.guestExam()); return true; } if (b.dataset.gscroll) { const el = document.getElementById(b.dataset.gscroll); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
  });

  /* ---------- Trang chủ ---------- */
  /* Dòng Mentor ở Trang chủ (anh chọn 18/12/2026, chuyên gia điện thoại: tab Mentor + dòng ở Trang chủ; người duyệt 22/12/2026): tài khoản đã đăng nhập.
     A.homeMentorState() trả { k (mã trạng thái), top (đặt ngay dưới lời chào), t, sub, on } hoặc null:
     - Có gói dùng được: "đang trực" chỉ khi Mentor đang trong ca VÀ còn nhận người mới (nowSlot, late như trang Hỏi Mentor); chỉ còn buổi quà
       thì không hứa nhắn câu hỏi (buổi quà chỉ để gặp Zoom). Đang trực thì đặt trên cùng, còn lại đặt dưới Lộ trình hôm nay.
     - Mentor tháng chưa bắt đầu (chưa có gói dùng được): không hiện, vì ô Thời hạn đã có nút Bắt đầu Mentor.
     - Gói Mentor đã hết: báo hết hạn, bấm xem gói mới. Chưa từng có gói: số câu hỏi thử (tài khoản chưa mua khóa có ô này ở khối
       "Tài khoản của bạn đang có" nên không lặp). Chữ: admin › Chữ trên app (hmM*). Tắt phòng Mentor (MENTOR_ROOM.on = false) thì ẩn.
     Trạng thái đổi khi đang mở trang (ca trực mở, đóng, quay lại tab): vẽ lại Trang chủ (homeMentorWatch). */
  A.homeMentorState = (owns) => {
    if ((A.auth && A.auth.guest) || !A.mentor || !A.mq || (A.MENTOR_ROOM && A.MENTOR_ROOM.on === false)) return null;
    const U = (k, d) => String((A.UI_TEXT || {})[k] || d), M = A.mentor(), R = A.mq.right(), has = !!R.ok;
    if (has) {
      const on = !!A.mq.nowSlot() && !A.mq.late(''), gift = !!R.gift;
      if (on) return { k: 'on' + (gift ? 'g' : ''), top: true, on, t: U('hmMOnT', 'Mentor đang trực'), sub: gift ? U('hmMOnGift', 'Vào hàng chờ gặp Mentor qua Zoom bằng buổi bạn đang có') : U('hmMOn', 'Vào hàng chờ gặp Mentor qua Zoom, hoặc nhắn câu hỏi') };
      /* Đang trong khung giờ mà Mentor chưa vào ca hoặc hàng đã đủ người kịp gặp: không ghi "mở lại" ca sau cho khỏi hiểu là cả buổi đã đóng.
         Chưa có lịch ca sau: câu riêng, không ghép "mở lại" với câu "chưa có lịch" */
      const inH = !!(A.mq.hoursNow && A.mq.hoursNow()), nx = !!(A.mq.nextSlot && A.mq.nextSlot()), msg = gift ? '' : ' ' + U('hmMText', 'Bạn vẫn nhắn câu hỏi được.');
      const sub = inH ? U('hmMWait', 'Đang trong giờ gặp Mentor, hiện chưa nhận thêm người. Bấm để xem hàng chờ.') : nx ? U('hmMOff', 'Mentor trực lại {luc}.').replace('{luc}', A.mq.nextTxt()) + msg : U('hmMOffNone', 'Giờ gặp Mentor sắp tới sẽ báo ở trang Hỏi Mentor.') + msg;
      return { k: 'off' + (gift ? 'g' : '') + (inH ? 'h' : nx ? 'n' : ''), top: false, on, t: U('hmMT', 'Hỏi Mentor'), sub };
    }
    if (M.pend) return null;
    /* Chỉ báo "gói đã hết" cho người từng mua gói Mentor (không tính buổi quà Trọn bộ) */
    if (M.unl || (M.buys || []).some((x) => !A.mentorGift || !A.mentorGift(x))) return { k: 'exp', top: false, on: false, t: U('hmMExpT', 'Gói Mentor đã hết'), sub: U('hmMExp', 'Xem các gói Mentor khi bạn cần hỏi tiếp') };
    if (!owns) return null;
    const f = A.mq.freeLeft ? A.mq.freeLeft() : 0;
    return { k: 'free' + (f ? 1 : 0), top: false, on: false, t: U('hmMT', 'Hỏi Mentor'), sub: f ? U('hmMFree', 'Bạn được hỏi thử {n} câu miễn phí').replace('{n}', f) : U('hmMNone', 'Hỏi bài, chữa bài Viết và Nói với Mentor. Xem các gói Mentor') };
  };
  A.homeMentor = (S) => !S ? '' : `<a class="card gt-s hm-m" href="#/hoi-mentor" data-tour-at="home-mentor" data-k="${S.k}"><span class="gt-s-ic">${A.icon.mentor(20)}</span><span><b>${A.esc(S.t)}${S.on ? '<i class="hm-dot" aria-hidden="true"></i>' : ''}</b><small>${A.esc(S.sub)}</small></span>${A.icon.next(16)}</a>`;
  /* Mỗi phút và khi quay lại tab: trạng thái dòng Mentor khác lúc vẽ thì vẽ lại Trang chủ (giữ chỗ cuộn) */
  const homeMentorWatch = () => {
    if (A._hmWatch) return; A._hmWatch = 1;
    const chk = () => {
      if (document.hidden || !document.querySelector('[data-hm-home]') || !A.reroute) return;
      const el = document.querySelector('.hm-m'), S = A.homeMentorState(A.COURSES.some((c) => c.owned));
      if ((el ? el.dataset.k : '') !== (S ? S.k : '')) A.reroute();
    };
    /* Có máy chủ: danh sách Mentor đang trực chỉ có sau lần hỏi máy chủ, nên hỏi ngay rồi kiểm lại khi có dữ liệu (onSync) */
    const fresh = () => { if (A.mq.poll) A.mq.poll(true); chk(); };
    if (A.mq.onSync) A.mq.onSync(() => setTimeout(chk, 0));
    setInterval(chk, 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) fresh(); });
    setTimeout(fresh, 0);
  };
  A.views.home = () => (A.auth && A.auth.guest ? A.views.guestHome() : {
    title: 'Trang chủ', edit: () => '#/chu-giao-dien',
    html() {
      const st = store.get(), name = st.profile.name || 'bạn', goal = A.dailyGoal(st.profile), today = store.todayXP();
      const gp = Math.min(100, Math.round(today / goal * 100));
      const H = A.heroCta(), mc = H.c ? H.c.id : A.MAIN_COURSE;
      const U2 = (k, d) => (A.UI_TEXT || {})[k] || d, owns = A.COURSES.some((c) => c.owned), mineMods = Object.values(A.MODULES || {}).filter((M) => !A.modOwned(M.id));
      const HM = A.homeMentorState ? A.homeMentorState(owns) : null, hmTop = HM && HM.top ? A.homeMentor(HM) : '', hmLow = HM && !HM.top ? A.homeMentor(HM) : '', mHas = (A.mentor && A.mq) ? A.mq.right().ok || !!A.mentor().pend : false;
      homeMentorWatch();
      const days = st.profile.examDate ? Math.ceil((new Date(st.profile.examDate) - new Date(A.today())) / 864e5) : null;
      return `
      <section class="hero bd-hero">
        <div><div class="eyebrow">${greet()}, ${esc(name)}</div>${A.titles ? A.titles.chip() : ''}<h2>${esc((A.UI_TEXT || {}).heroTitle || 'Hôm nay học gì? Bấm vào là đi')}</h2>
          <p>${H.mine ? esc((((mc && +(A.findCourse(mc) || {}).mins && (A.UI_TEXT || {}).heroNoteFixed) || (A.UI_TEXT || {}).heroNote || '').replace('{tuhoc}', (A.lessonMins ? A.lessonMins(mc) : 45) + ' phút')).replace('{thoiluong}', A.sesLen ? A.sesLen(mc) : 'khoảng 45 phút').replace('{phut}', A.sesMins ? A.sesMins(mc) : 45)) + ' ' : ''}${esc(H.note)}${days != null && days >= 0 && H.mine ? esc(A.uiTx('heroDays', { n: days })) : ''}.</p>
          <div class="acts"><a class="btn b-r" data-tour-at="resume" href="${H.href}">${esc(H.btn)} →</a><a class="btn b-o" href="#/luyen-tap">Luyện tập</a></div></div>
        <div class="bd-stage" data-tour-at="buddy"><div class="bd-stage-top">${cam('hi', 112)}<p class="bd-bub">${A.buddyName()}: ${A.line('hi', new Date().getDate())}</p></div>${A.buddyChips('stage')}<a class="b-link bd-more" href="#/ho-so/ban-dong-hanh">Xem phong cách từng bé ›</a></div>
      </section>
      ${hmTop}
      ${owns ? '' : `<section class="card pad f-open"><h2>${esc(U2('fHomeT', 'Tài khoản của bạn đang có'))}</h2><div class="f-open-g">${[['test', 'fHomeA', 'Đề luyện tập dùng thử', '#/luyen-tap'], ['timer', 'fHomeB', 'Đề thi thử dùng thử', '#/thi-thu'], ['chart', 'fHomeC', 'Sổ câu sai, Lộ trình, Tiến độ', '#/tien-do'], ['mentor', 'fHomeD', 'Hỏi Mentor {n} câu miễn phí', '#/hoi-mentor']].filter((x) => !(x[0] === 'mentor' && (mHas || (A.mq && A.mq.freeLeft && !A.mq.freeLeft())))).map((x) => `<a class="gt-s" href="${x[3]}"><span class="gt-s-ic">${icon[x[0]](20)}</span><span><b>${esc(String(U2(x[1], x[2])).replace('{n}', A.mq && A.mq.freeLeft ? A.mq.freeLeft() : 1) /* hết câu thử hay đã có gói Mentor thì ẩn ô này (filter ở trên) */)}</b></span>${icon.next(16)}</a>`).join('')}</div></section>`}
      ${A.earlyBanner()}
      ${A.planCard ? A.planCard() : ''}
      ${A.examRegReminder ? A.examRegReminder() : ''}
      ${hmLow}
      <span data-hm-home hidden></span>${A.accountCard()}
      <div class="grid g-3">
        <div class="card pad goal"><div class="ring" style="--p:${gp};width:64px;height:64px"><span style="width:52px;height:52px">${gp}%</span></div><div><div class="eyebrow">Mục tiêu hôm nay</div><b style="font-size:20px">${today}/${goal} XP</b><p class="muted" style="font-size:13px">${gp >= 100 ? 'Xong mục tiêu rồi, quá đỉnh!' : 'Làm thêm vài hoạt động là đạt.'}</p></div></div>
        <div class="card pad goal"><span class="ico" style="background:#FFE8DC;color:var(--org);width:64px;height:64px;border-radius:50%">${icon.flame(30)}</span><div><div class="eyebrow">Chuỗi ngày học</div><b style="font-size:20px">${store.streak()} ngày</b><p class="muted" style="font-size:13px">Học mỗi ngày để giữ lửa.</p></div></div>
        <div class="card pad goal"><span class="ico" style="background:#FFF4E0;color:#975A00;width:64px;height:64px;border-radius:50%">${icon.bolt(30)}</span><div><div class="eyebrow">Tổng điểm kinh nghiệm</div><b style="font-size:20px">${st.xp} XP</b><p class="muted" style="font-size:13px">Đúng liên tiếp 3 câu được thưởng combo.</p></div></div>
      </div>
      ${owns ? `<section class="stack">
        <div class="sec-h"><h2>Khóa học của bạn</h2><a class="muted" style="font-size:14px" href="#/khoa-hoc">Xem tất cả</a></div>
        ${A.COURSES.some((c) => c.owned) ? `<div class="grid g-2">${A.COURSES.filter((c) => c.owned).map((c) => A.courseCard(c)).join('')}</div>` : `<div class="card empty">${cam('hi', 72)}<p class="muted">${esc(U2('fHomeEmpty', 'Bạn chưa có khóa học nào. Chọn khóa theo kỳ thi và trình độ mục tiêu để học tiếp sau buổi học thử.'))}</p><a class="btn b-r" href="#/khoa-hoc">Xem các khóa học</a></div>`}
      </section>` : ''}
      ${mineMods.length && A.gModsSection ? A.gModsSection(mineMods, U2('mineMods', 'Module luyện thêm'), U2('mineModsSub', 'Thử ngay trong thẻ · {gia} một module, mua kèm khóa còn hạn').replace('{gia}', A.money(A.MODULE_PRICE || 0))) : ''}`;
    },
    onClick(b) { if (A.planClick && A.planClick(b)) return true; }
  });
  A.courseProgress = (c) => {
    if (!A.courseHasLessons(c)) return 0;
    const S = A.sessionsOf(c.id), tot = S.reduce((x, y) => x + A.sessionStats(y).right, 0), all = S.reduce((x, y) => x + A.sessionStats(y).total, 0);
    return all ? Math.round(tot / all * 100) : 0;
  };
  const lvl = (c, big) => `<span class="lvl${big ? ' big' : ''}" style="--lc:${A.LEVEL_COLORS[c.target] || '#334155'}"><small>${esc(c.lvlLabel || "Đầu ra")}</small><b>${esc(c.target)}</b></span>`;
  A.levelBadge = lvl;
  /* Thẻ khóa: bìa (tranh, không chữ) + tên khóa (kỳ thi và trình độ chỉ ghi một lần ở đây) + trạng thái, khóa đã sở hữu có tiến độ */
  /* Giá khóa chưa mua: gói ngắn nhất làm giá chính, gói dài ghi bên dưới */
  /* Chữ nhỏ sau giá (16/12 anh duyệt): ghi rõ giá trả một lần cho một khóa / một gói, {thang} là thời hạn học, tránh hiểu nhầm "/ 6 tháng" là trả theo kỳ. Sửa ở admin › Chữ giao diện */
  const perTx = (k, d, m) => String((A.UI_TEXT || {})[k] || d).replace(/\{thang\}/g, m);
  A.perLe = (m) => perTx('priceLe', '/ khóa · học trong {thang} tháng', m);
  A.perGoi = (m) => perTx('priceGoi', '/ cả lộ trình · học trong {thang} tháng', m);
  /* Dòng giá các gói Khóa lẻ còn lại (12 tháng); giữ cả khi đang Early bird để người mua thấy đủ hai mức (người duyệt 18/12/2026) */
  const leOr = (r) => r.length ? `<div class="pr-old">${r.map((p) => esc(String((A.UI_TEXT || {}).priceLeOr || 'hoặc {gia} nếu học trong {thang} tháng').replace(/\{gia\}/g, A.money(p.price)).replace(/\{thang\}/g, p.months))).join(' · ')}</div>` : '';
  A.planPrice = (c) => { const P = A.coursePlans(c && c.exam); if (!P.length) return '';
    /* Dòng nhắc Trọn bộ: khóa này còn có trong Trọn bộ cả lộ trình kỳ thi (giá đã trừ phần học viên đã trả nếu là nâng cấp) */
    const B = c && A.bundlePlans().find((p) => !p.mentorMonths), Q = B && A.pathOf(c.exam).length > 1 && A.pathOf(c.exam).includes(c.id) && A.bundleQuote(B, c.exam); /* khóa ngoài lộ trình (vd B1 Cấp tốc) không thuộc Trọn bộ: không nhắc Trọn bộ (người duyệt 18/12/2026) */
    const tb = Q && !Q.has ? `<div class="pr-old pr-tb">${Q.from.length ? 'Nâng lên' : 'hoặc'} Trọn bộ ${Q.path.length} khóa ${esc(c.exam)}: ${A.money(Q.price)}</div>` : '';
    const it0 = c && A.account && A.account().items.find((x) => x.cid === c.id), EP = A.earlyPrice(P[0], !!(it0 && (it0.left > 0 || it0.bundle))); /* cùng quy tắc với A.orderCalc: khóa lẻ hết hạn được giá Early bird, gia hạn khóa còn hạn / Trọn bộ giữ giá thường */ if (EP != null) { const E = A.early(); return `<b><s>${A.money(P[0].price)}</s>${A.money(EP)}<span class="pr-per"> ${esc(A.perLe(P[0].months))}</span></b><div class="pr-old pr-offer">${icon.sparkle(13)} ${esc(E.label)}: Khóa lẻ ${A.money(EP)}</div>${leOr(P.slice(1))}${tb}${A.upCountdown(E.end)}`; }
    const [a, ...r] = P; return `<b>${A.money(a.price)}<span class="pr-per"> ${esc(A.perLe(a.months))}</span></b>${leOr(r)}${tb}`; };
  /* Thời lượng một buổi tự học: trung bình thời lượng các buổi đã soạn của khóa, chưa có thì 45 phút (mức chuẩn của một buổi handout) */
  A.lessonMins = (c) => { const id = c && typeof c === 'object' ? c.id : c; /* nhận cả mã khóa (website đồng bộ gọi bằng mã) */ const L = (A.sessionsOf ? A.sessionsOf(id) : []).filter((s) => s.mins); return L.length ? Math.round(L.reduce((t, s) => t + s.mins, 0) / L.length / 5) * 5 : 45; };
  /* Thời lượng một buổi để hiện cho học viên: khóa có c.mins (theo chính sách khóa của sale, vd 120 = 2 giờ/buổi, sửa ở admin › Thông tin khóa) thì dùng số đó;
     chưa có thì ước tính từ bài đã soạn (A.lessonMins). Lộ trình (pace.js) vẫn tính theo A.lessonMins: thời gian làm bài thật trên app. */
  A.sesMins = (c) => { const x = c && typeof c === 'object' ? c : A.findCourse(c); return (x && +x.mins) || A.lessonMins(x || c); };
  A.sesLen = (c, cap) => { const x = c && typeof c === 'object' ? c : A.findCourse(c), m = A.sesMins(x || c), t = m >= 60 && m % 60 === 0 ? m / 60 + ' giờ' : m + ' phút', s = x && +x.mins ? t : 'khoảng ' + t; return cap ? s[0].toUpperCase() + s.slice(1) : s; };
  A.courseCard = (c, detail, reco) => {
    const p = A.courseProgress(c);
    const status = !c.owned ? `<span class="tag t-gray">Chưa mua</span>` : A.courseHasLessons(c) ? `<span class="tag t-grn">${icon.check(13)} Đã sở hữu</span>` : `<span class="tag t-grn">${icon.check(13)} Đã sở hữu</span>`;
    const info = detail ? `<div class="c-info"><div><small>Số buổi</small><b>${c.sessions} buổi</b></div><div><small>Mỗi buổi</small><b>${A.sesLen(c, 1)}</b></div><div><small>Mục tiêu</small><b>${esc(c.targetName)}</b></div><div><small>Thang điểm</small><b>${A.escNw(c.band)}</b></div></div>` : `<p class="c-band">${c.targetName.includes(c.target) ? '' : esc(c.targetName) + ' · '}${esc(c.band)}</p>`;
    const foot = !c.owned
      ? `<div class="price"><div class="pr-l">${A.planPrice(c)}<small class="muted">${c.sessions} buổi · ${A.sesLen(c)}/buổi</small></div><span class="pr-acts">${A.cart && A.cart.has(c.id) ? `<span class="btn btn-sm b-o co-incart" role="button" data-gocart>${icon.check(14)} Trong giỏ</span>` : `<span class="btn btn-sm b-o pr-cart" role="button" data-addcart="${c.id}" aria-label="Thêm ${esc(A.courseName(c))} vào giỏ" title="Thêm vào giỏ">${icon.cart(16)}<span class="vh">Thêm vào giỏ</span></span>`}<span class="btn b-r btn-sm" role="button" data-checkout="${c.id}">Mua ngay</span></span></div>`
      : A.courseHasLessons(c)
        ? `<div class="stack" style="gap:6px"><div class="row" style="font-size:13px"><span class="muted">${A.sessionsOf(c.id).length} buổi đã mở${A.upcomingOf(c.id).length ? ` · ${A.upcomingOf(c.id).length} buổi sắp mở` : ''}</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div>${c.owned && A.titles ? A.titles.hint(c.id) : ''}<span class="btn b-r c-go">Vào khóa học ${icon.next()}</span>`
        : `<div class="stack" style="gap:10px;margin-top:auto"><span class="muted" style="font-size:13px">Bài học trên app đang được soạn, buổi nào xong sẽ mở ngay.</span><span class="btn b-o c-go">Xem khóa ${icon.next()}</span></div>`;
    return `<a class="course-card${c.owned ? ' owned' : ' other'}${reco ? ' reco' : ''}" href="#/khoa-hoc/${c.id}"${reco ? ' data-tour-at="reco"' : ''}>${A.courseCover(c)}
      ${reco ? `<div class="c-reco"><b>${icon.sparkle(14)} ${esc((A.UPSELL || {}).recoLabel || 'Gợi ý cho bạn')}</b>${reco.why ? `<span>${esc(reco.why)}</span>` : ''}</div>` : ''}
      <div class="c-head"><h3>${esc(A.courseName(c))}</h3>${status}</div>
      <p>${esc(c.short)}</p>${info}${foot}</a>`;
  };

  /* Thẻ khóa thu gọn (trang Khóa học, mục Khóa đã sở hữu): bìa thấp, tên, tiến độ, nút vào học */
  A.courseCardMini = (c) => {
    const p = A.courseProgress(c), has = A.courseHasLessons(c), it = A.account ? (A.account().items || []).find((x) => x.cid === c.id) : null;
    const until = it && it.end ? (it.left > 0 ? A.endTx(it).replace(/^./, (x) => x.toUpperCase()) : 'Đã hết hạn') : '—', exp = !!(it && it.left <= 0); /* khóa hết hạn: nhãn đỏ + nút Gia hạn, khớp sơ đồ lộ trình */
    /* Buổi học tiếp của chính khóa này (buổi đang học dở, không thì buổi đầu chưa xong) và số buổi đã học xong:
       lấp chỗ trống của thẻ bằng việc cần làm tiếp. Chữ sửa ở admin › Chữ giao diện (ownedNext, ownedStart, ownedDone, ownedAllDone). */
    const T = A.UI_TEXT || {}, S = has ? A.sessionsOf(c.id) : [], doneN = S.filter((s) => A.sessionStats(s).done).length;
    const lastS = S.find((s) => s.id === store.get().lastLesson), nx = lastS && !A.sessionStats(lastS).done ? lastS : S.find((s) => !A.sessionStats(s).done);
    const started = S.some((s) => A.sessionStats(s).started);
    const nextRow = has ? `<div class="c-next"><small>${esc(nx ? (started ? T.ownedNext || 'Học tiếp' : T.ownedStart || 'Bắt đầu từ') : T.ownedAllDone || 'Đã học xong cả khóa')}</small>${nx ? `<b>Buổi ${nx.no} · ${esc(nx.title)}</b>` : ''}</div>` : '';
    const doneTx = (T.ownedDone || 'Đã học {n}/{tong} buổi').replace('{n}', doneN).replace('{tong}', c.sessions);
    return `<a class="course-card mini owned" href="#/khoa-hoc/${c.id}" data-tour-at="owned">${A.courseCover(c)}
      <div class="c-head"><h3>${esc(A.courseName(c))}</h3>${exp ? `<span class="tag t-red">${esc(T.mapExp || 'Đã hết hạn')}</span>` : `<span class="tag t-grn">${icon.check(13)} Đã sở hữu</span>`}</div>
      <div class="c-info"><div><small>Mục tiêu</small><b>${esc(c.targetName)}</b></div><div><small>Thang điểm</small><b>${A.escNw(c.band)}</b></div><div><small>Số buổi</small><b>${c.sessions} buổi · ${A.sesLen(c)}</b></div><div><small>Hạn dùng</small><b${it && it.left <= 0 ? ' class="c-exp"' : ''}>${esc(until)}</b></div>${nextRow}</div>
      ${has ? `<div class="stack c-prog" style="gap:6px"><div class="row" style="font-size:13px"><span class="muted">${esc(doneTx)}</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div>` : '<span class="muted c-prog" style="font-size:13px">Bài học đang được soạn, buổi nào xong sẽ mở ngay.</span>'}
      ${exp ? `<span class="btn b-r c-go" role="button" data-renew="${c.id}">${esc(T.mapRenew || 'Gia hạn')} ${icon.next()}</span>` : `<span class="btn ${has ? 'b-r' : 'b-o'} c-go">${has ? 'Vào khóa học' : 'Xem khóa'} ${icon.next()}</span>`}</a>`;
  };
  /* Thẻ mời nâng lên Trọn bộ (A.upsell, sửa trong admin: Bán hàng › Gợi ý & nâng lên Trọn bộ): nằm cuối hàng khóa đã sở hữu.
     Khác hẳn thẻ đã sở hữu: viền nét đứt màu ưu đãi, giá Trọn bộ gạch và số phải trả sau khi trừ phần đã trả, không có tiến độ */
  A.upsellCard = () => {
    const U = A.upsell && A.upsell(); if (!U || !U.c) return '';
    const c = U.c, Q = U.quote, R = (A.recoCourses ? A.recoCourses() : []).find((x) => x.c.id === c.id);
    return `<a class="course-card mini offer" href="#/khoa-hoc/${c.id}" data-checkout="${c.id}" data-plan="${esc(U.plan.id)}" data-tour-at="upsell">${A.courseCover(c)}
      <div class="c-offer-l"><span>${icon.sparkle(14)} ${esc(U.label)}</span>${A.adminMode && A.adminMode() ? `<span class="c-offer-ed" role="button" tabindex="0" data-admat="#/uu-dai-khoa-them" title="Sửa thẻ nâng cấp trong trình soạn">${icon.pen(13)} Sửa thẻ</span>` : ''}</div>
      <div class="c-head"><h3>${esc(U.name)}</h3><span class="tag t-red">${Q.path.length} khóa</span></div>
      ${R ? `<p class="c-offer-why" data-tour-at="reco"><b>${esc((A.UPSELL || {}).recoLabel || 'Gợi ý cho bạn')}:</b> ${esc(R.why || '')}</p>` : ''}
      <p>${esc(U.text)}</p>${A.upCountdown(Q.early ? A.early().end : U.end)}
      <div class="price"><div class="pr-l"><b>${Q.price < Q.full ? `<s>${A.money(Q.full)}</s>` : ''}${A.money(Q.price)}<span class="pr-per"> ${esc(perTx('priceUp', 'trả thêm', U.plan.months))}</span></b><small class="muted">${Q.early ? esc(String((A.UI_TEXT || {}).upEarlyCard || '{label}: nâng cấp cùng giá người mới, không cần trừ tiền đã trả').replace('{label}', A.early().label)) : (Q.credit ? 'Đã trừ ' + A.money(Q.credit) + ' bạn trả cho ' + esc(Q.from.map((x) => x.short).join(', ')) : '') + (U.off ? ' · ưu đãi thêm ' + A.money(U.off) : '')}</small></div><span class="btn b-r btn-sm" role="button" data-checkout="${c.id}" data-plan="${esc(U.plan.id)}">${esc(U.btn)}</span></div></a>`;
  };

  /* ---------- Thông tin chi tiết khóa ---------- */
  const KIND_TAG = { test: ['t-red', 'Kiểm tra'], review: ['t-gray', 'Ôn & chữa'], learn: ['', ''] };
  A.courseDetail = (c, showAll) => {
    const I = A.COURSE_INFO[c.id]; if (!I) return '';
    const S = A.SYLLABUS[c.id] || [], path = A.PATHS[c.exam] || [];
    const list = showAll ? S : S.slice(0, 9);
    /* Chia chặng theo mốc kiểm tra thật trong lộ trình: mỗi chặng gồm các buổi học, kết thúc ở bài kiểm tra / Mock (kèm buổi chữa, ôn ngay sau đó).
       Khóa chỉ có 1 chặng (vd khóa chỉ toàn đề thi thử) thì không chia. */
    const stages = []; let cur = null, closing = false;
    S.forEach((x) => {
      if (!cur || (closing && x[3] === 'learn')) { cur = { items: [], test: null }; stages.push(cur); closing = false; }
      cur.items.push(x); if (x[3] === 'test') { closing = true; if (!cur.test) cur.test = x[1]; }
    });
    const shown = new Set(list.map((x) => x[0]));
    const weeks = (stages.length > 1 ? stages : [{ items: S }]).map((g, i) => ({ g, i, W: g.items.filter((x) => shown.has(x[0])) })).filter((o) => o.W.length);
    return `<section class="cd-facts">
        <div><small>Thời lượng</small>${c.perWeek ? `<b>${esc(A.uiTx('durHead', { buoi: c.sessions, gio: Math.round(c.sessions * A.sesMins(c) / 60), tuan: Math.ceil(c.sessions / c.perWeek) }))}</b><span>${esc(A.uiTx('durSub', { moiBuoi: A.sesLen(c), soBuoi: c.perWeek }))} <a href="#/lo-trinh">Lộ trình</a> chia việc mỗi ngày theo ngày thi của bạn.</span>` : `<b>${c.sessions} buổi tự học · khoảng ${Math.round(c.sessions * A.lessonMins(c) / 60)} giờ</b><span>Mỗi buổi khoảng ${A.lessonMins(c)} phút, học lúc nào cũng được. <a href="#/lo-trinh">Lộ trình</a> chia việc mỗi ngày theo ngày thi của bạn.</span>`}</div>
        <div><small>Đầu vào → đầu ra</small><b>${esc(I.from)} → ${esc(I.to)}</b><span>${esc(c.targetName)} · ${esc(c.band)}</span></div>
        <div><small>Học liệu</small><b>${esc(I.booksHead || 'Sách gốc + tài liệu trung tâm')}</b><span>${esc(I.books)}</span></div></section>
      ${path.length && path.includes(c.id) ? `<section class="card pad"><h3 class="cd-h">Vị trí trong lộ trình ${c.exam}</h3><div class="cd-path">${path.map((id, i) => { const x = A.findCourse(id); return `${i ? '<span class="cd-arr" aria-hidden="true">→</span>' : ''}<a class="cd-step${id === c.id ? ' on' : ''}" href="#/khoa-hoc/${id}"><b>${esc(A.courseName(x))}</b><small>${x.sessions} buổi</small></a>`; }).join('')}</div></section>` : ''}
      <div class="grid g-2">
        <section class="card pad"><h3 class="cd-h">Khóa này dành cho ai</h3><p>${esc(I.who)}</p><h3 class="cd-h" style="margin-top:16px">Trọng tâm đào tạo</h3><ul class="cd-ul">${I.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></section>
        <section class="card pad"><h3 class="cd-h">Sau khóa học, bạn có thể</h3><ul class="cd-ul ok">${I.can.map((f) => `<li>${icon.check(16)}<span>${esc(f)}</span></li>`).join('')}</ul></section>
      </div>
      <section class="card pad"><h3 class="cd-h">Kiểm tra và đánh giá</h3><div class="cd-checks">${I.checks.map((x) => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div><p class="cd-next">${icon.bulb(16)} ${esc(I.next)}</p></section>
      ${S.length ? `<section class="card pad"><div class="row"><h3 class="cd-h" style="margin:0">Lộ trình ${S.length} buổi</h3><span class="muted" style="font-size:13px">Học theo thứ tự, xong buổi trước mở buổi sau</span></div>
        <div class="cd-weeks">${weeks.map(({ g, i, W }) => `<div class="cd-week${stages.length > 1 ? '' : ' flat'}">${stages.length > 1 ? `<div class="cd-wk"><b>Chặng ${i + 1} · Buổi ${g.items[0][0]}–${g.items[g.items.length - 1][0]}</b>${g.test ? `<small>Mốc cuối chặng: ${esc(g.test)}</small>` : ''}</div>` : ''}<div>${W.map((x) => `<div class="cd-ses${x[3] !== 'learn' ? ' ' + x[3] : ''}"><span class="n">${x[0]}</span><div><b>${esc(x[1])}</b>${KIND_TAG[x[3]][1] ? ` <span class="tag ${KIND_TAG[x[3]][0]}">${KIND_TAG[x[3]][1]}</span>` : ''}<small>${esc(x[2])}</small></div></div>`).join('')}</div></div>`).join('')}</div>
        ${S.length > list.length || showAll ? `<button class="btn b-o btn-sm" data-allses style="align-self:center">${showAll ? 'Thu gọn' : `Xem đủ ${S.length} buổi`}</button>` : ''}</section>` : ''}`;
  };

  /* ---------- Danh sách khóa học ---------- */
  /* Anh 17/12/2026: trang Khóa học chia tab Đã sở hữu / VSTEP / APTIS; tab kỳ thi là sơ đồ lộ trình một khối (A.courseMap) theo Course Map của Sheet sale.
     Lộ trình chính = A.PATHS[kỳ thi] bỏ khóa đi nhanh; khóa đi nhanh (trường altOf = mã khóa nó thay) treo ngay dưới khóa đó;
     khóa chưa có trên app (A.COURSE_MAP.soon) hiện "Sắp có". Chân sơ đồ là Trọn bộ của kỳ thi (giá nâng cấp nếu đã có khóa lẻ).
     Chữ sửa ở admin › Chữ trên app (tabOwned, map*); thứ tự kỳ thi, lời khuyên, khóa sắp có ở Thông tin kỳ thi › Sơ đồ lộ trình (COURSE_MAP); trường khóa altOf, out sửa ở Nội dung học › Khóa học. */
  const T_ = (k, d) => (A.UI_TEXT || {})[k] || d;
  const mapNode = (c) => {
    const I = (A.COURSE_INFO || {})[c.id] || {}, P = A.coursePlans(c.exam)[0] || {}, EP = P.price && A.earlyPrice ? A.earlyPrice(P) : null;
    return { c, id: c.id, name: A.courseName(c), lv: I.from && I.to ? `${I.from} → ${I.to}` : c.target,
      dur: c.perWeek ? A.uiTx('durHead', { buoi: c.sessions, gio: Math.round(c.sessions * A.sesMins(c) / 60), tuan: Math.ceil(c.sessions / c.perWeek) }) : A.uiTx('mapSelf', { buoi: c.sessions }),
      out: c.out || `${c.target} · ${c.band}`, owned: !!c.owned, exp: !!c.owned && A.courseAccess(c.id) === 'exp', pct: c.owned ? A.courseProgress(c) : 0, price: P.price ? A.money(EP != null ? EP : P.price) : '' };
  };
  const mapData = (exam) => {
    const path = A.pathOf(exam), ids = path.concat(A.COURSES.filter((c) => c.exam === exam && c.altOf && !path.includes(c.id)).map((c) => c.id));
    const all = ids.map(A.findCourse).filter(Boolean), main = all.filter((c) => !c.altOf || !ids.includes(c.altOf)).map(mapNode);
    const fast = all.filter((c) => c.altOf && ids.includes(c.altOf)).map((c) => Object.assign(mapNode(c), { altOf: c.altOf }))
      .concat(((A.COURSE_MAP || {}).soon || []).filter((x) => x && x.on !== false && x.exam === exam && x.title).map((x) => ({ soon: true, name: x.title, lv: x.level || '', dur: x.note || '', out: x.text || '', altOf: x.altOf })));
    /* Đã có khóa mà khóa đi nhanh thay thế thì không mời mua khóa đi nhanh nữa (chỉ ghi đã có), khóa sắp có thì ẩn */
    fast.forEach((f) => { f.col = main.findIndex((m) => m.id === f.altOf); const m = main[f.col]; f.covered = !!(m && m.owned && !m.exp && !f.owned) && m.name; });
    /* Đã có khóa cấp tốc thì khóa nó thay coi như đã qua: không mời mua, ghi Bạn đã có (khóa cấp tốc) */
    fast.forEach((f) => { const m = main[f.col]; if (m && f.owned && !f.exp && !m.owned) m.covered = f.name; });
    /* top: vị trí cao nhất đã tới trên lộ trình chính (khóa đã có, hoặc khóa mà khóa cấp tốc đã có thay) */
    const top = Math.max(main.reduce((k, x, j) => (x.owned && !x.exp ? j : k), -1), ...fast.filter((f) => f.owned && !f.exp).map((f) => f.col)); /* khóa hết hạn không tính là đã tới (người duyệt 18/12/2026) */
    main.forEach((m, j) => { if (j < top && !m.owned && !m.covered) m.below = true; });
    fast.forEach((f) => { if (f.col < top && !f.owned && !f.covered) f.below = true; });
    return { exam, main, top, fast: fast.filter((f) => f.col >= 0 && !(f.soon && f.covered)) };
  };
  const mapDot = (n, i) => `<span class="cm-dot${n.owned && !n.exp ? ' own' : ''}" aria-hidden="true">${n.owned && n.pct >= 100 ? icon.check(15) : i + 1}</span>`;
  const mapAct = (n) => n.below ? `<span class="cm-m">${esc(T_('mapBelow', 'Bạn đã có khóa cao hơn'))}</span>` : n.covered ? `<span class="cm-m">${esc(A.uiTx('mapCovered', { khoa: n.covered }))}</span>` : n.soon ? `<span class="tag t-gray">${esc(T_('mapSoonTag', 'Sắp có'))}</span>`
    : n.exp ? `<span class="cm-own exp"><i></i>${esc(T_('mapExp', 'Đã hết hạn'))}</span><span class="btn b-r btn-sm" role="button" data-renew="${n.id}">${esc(T_('mapRenew', 'Gia hạn'))}</span>`
    : n.owned ? `<span class="cm-own"><i></i>${esc(T_('mapOwned', 'Đã sở hữu'))} · ${esc(A.uiTx('mapDone', { pt: n.pct }))}</span><span class="btn b-r btn-sm">${esc(T_('mapGo', 'Vào học'))}</span>`
    : `<span class="cm-price">${n.price}</span><span class="pr-acts">${A.cart && A.cart.has(n.id) ? `<span class="btn btn-sm b-o co-incart" role="button" data-gocart>${icon.check(14)} Trong giỏ</span>` : `<span class="btn btn-sm b-o pr-cart" role="button" data-addcart="${n.id}" aria-label="Thêm ${esc(n.name)} vào giỏ" title="Thêm vào giỏ">${icon.cart(16)}<span class="vh">Thêm vào giỏ</span></span>`}<span class="btn b-r btn-sm" role="button" data-checkout="${n.id}">Mua ngay</span></span>`;
  const mapFoot = (D) => {
    const B = A.bundlePlans().find((p) => !p.mentorMonths); if (!B) return '';
    const Q = A.bundleQuote(B, D.exam); if (Q.path.length < 2) return '';
    /* Nâng lên Trọn bộ chỉ đáng khi còn từ 2 khóa phía trên chỗ đã tới (không mời trả tiền cho khóa thấp hơn trình độ đã có) */
    if (!Q.has && D.top >= 0 && D.main.filter((x, j) => j > D.top && !x.owned).length < 2) return '';
    if (Q.has) return `<div class="cm-foot"><div><small class="cm-k">${icon.check(13)} ${esc(T_('mapBundleHead', 'Học trọn lộ trình'))}</small><b class="cm-n">${esc(A.uiTx('mapBundleHas', { goi: A.planName(B, D.exam) }))}</b></div></div>`;
    const sub = Q.from.length ? A.uiTx('mapBundleFrom', { tien: A.money(Q.credit || Q.paid), khoa: Q.from.map((x) => A.courseName(A.findCourse(x.cid))).join(', ') }) : A.uiTx('mapBundleSub', { n: Q.path.length, thang: B.months });
    return `<div class="cm-foot" data-tour-at="bundle"><div><small class="cm-k">${icon.sparkle(13)} ${esc(T_('mapBundleHead', 'Học trọn lộ trình'))}</small><b class="cm-n">${esc(A.planName(B, D.exam))}</b><span class="cm-m">${esc(sub)}</span></div>
      <div class="cm-fp"><b>${Q.price < Q.full ? `<s>${A.money(Q.full)}</s> ` : ''}${A.money(Q.price)}</b><span class="btn b-r btn-sm" role="button" data-checkout="${Q.path[0]}" data-plan="${esc(B.id)}">${esc(Q.from.length ? T_('mapBundleUp', 'Nâng lên Trọn bộ') : T_('bundleBtn', 'Học trọn lộ trình'))}</span></div></div>`;
  };
  /* Phương án A: bảng lộ trình một khối (các khóa là cột trên đường ray, khóa cấp tốc treo dưới khóa nó thay, Trọn bộ ở chân) */
  const mapA = (exam) => {
    const D = mapData(exam); if (!D.main.length) return '';
    /* Nhãn Gợi ý chỉ ở khóa gợi ý đầu tiên của kỳ thi này: mỗi vùng một điểm nhấn */
    const RC = (A.recoCourses ? A.recoCourses() : []).filter((x) => x.c.exam === exam).slice(0, 1), reco = (n) => RC.find((x) => x.c.id === n.id);
    const reTag = (n) => reco(n) ? ` <span class="cm-reco" data-tour-at="reco">${icon.sparkle(12)} ${esc((A.UPSELL || {}).recoLabel || 'Gợi ý cho bạn')}</span>` : '';
    const fastCard = (f) => `<a class="cm-fast${f.soon ? ' soon' : ''}"${f.soon ? '' : ` href="#/khoa-hoc/${f.id}"`} style="--c:${f.col + 1}" data-tour-at="fast">${f.c ? `<span class="cm-th">${A.courseThumb(f.c, 44)}</span>` : ''}<small class="cm-k cm-fk">${icon.bolt(13)} ${esc(T_('mapOr', 'Hoặc đi nhanh'))}${f.lv ? ' · ' + esc(f.lv) : ''}${reTag(f)}</small><b class="cm-n">${esc(f.name)}</b>${f.dur ? `<span class="cm-m">${esc(f.dur)}</span>` : ''}${f.out ? `<span class="${f.soon ? 'cm-m' : 'cm-o'}">${A.escNw(f.out)}</span>` : ''}<span class="cm-s">${mapAct(f)}</span></a>`;
    const topO = D.top;
    return `<div class="card cm" style="--n:${D.main.length};--o:${topO}" data-tour-at="map">${topO > 0 ? '<span class="cm-rail" aria-hidden="true"></span>' : ''}
      ${D.main.map((n, i) => `<a class="cm-col" href="#/khoa-hoc/${n.id}" style="--c:${i + 1}"${n.owned ? ' data-tour-at="owned"' : ''}>${mapDot(n, i)}<span class="cm-th">${A.courseThumb(n.c, 48)}</span>
        <small class="cm-k">${esc(A.uiTx('mapStep', { n: i + 1 }))} · ${esc(n.lv)}${reTag(n)}</small><b class="cm-n">${esc(n.name)}</b><span class="cm-m">${esc(n.dur)}</span><span class="cm-o">${A.escNw(n.out)}</span><span class="cm-s">${mapAct(n)}</span></a>
      ${D.fast.filter((f) => f.col === i).map(fastCard).join('')}`).join('')}
      ${D.fast.length && !D.fast.some((f) => f.col === 0) && !D.main.concat(D.fast).some((n) => n.owned) && (A.COURSE_MAP || {}).startTip ? `<p class="cm-tip">${icon.bulb(15)}<span>${esc(A.COURSE_MAP.startTip)}</span></p>` : ''}
      ${mapFoot(D)}</div>`;
  };
  const mapExpTx = () => `<span class="cm-own exp"><i></i>${esc(T_('mapExp', 'Đã hết hạn'))}</span>`;
  /* Phương án D (anh chọn 17/12/2026): tab kỳ thi hỏi Mục tiêu (chứng chỉ B1, B2...), mỗi mục tiêu có tối đa 3 con đường theo trình độ hiện tại:
     Chưa vững (học lần lượt từ khóa đầu; tới mục tiêu cuối thì là Trọn bộ), Đã có trình độ vào (một khóa), Cần chứng chỉ sớm (khóa đi nhanh altOf).
     Đã có khóa: vẫn hiện đủ đường; khóa đã mua ghi Đã sở hữu, khóa thấp hơn khóa đã có / khóa cấp tốc thay khóa đã có ghi lý do và không tính tiền; đường có khóa đã mua gọi Đường bạn đang học. */
  const mapWk = (n) => (n.c && n.c.perWeek ? Math.ceil(n.c.sessions / n.c.perWeek) : 0);
  const mapRoutes = (D, Q) => {
    const top = D.top, groups = [], from = (n) => String(((A.COURSE_INFO || {})[n.id] || {}).from || '').replace(/^Dưới/, 'dưới');
    /* Mỗi mục tiêu (trình độ ra của khóa thứ i) có các đường: bắt đầu từ khóa j (j = 0 là học từ đầu, tới mục tiêu cuối là Trọn bộ; j > 0 là đã có nền) và khóa cấp tốc thay khóa i.
       Kỳ thi chỉ có một khóa, hoặc có khóa cấp tốc thay khóa đầu: mục tiêu của khóa đầu cũng có. Anh 17/12/2026 + người duyệt: thiếu đường Đã có A2 lên B2. */
    D.main.forEach((m, i) => {
      if (!i && D.main.length > 1 && !D.fast.some((f) => f.col === 0) && !(A.EXAMS[D.exam] || {}).scored) return; /* kỳ thi tính điểm (TOEIC): mức đầu 450 cũng là một mục tiêu */
      const rs = [];
      for (let j = 0; j <= i; j++) {
        /* khóa thường đã được khóa cấp tốc (đã mua) thay: trong đường hiện chính khóa cấp tốc đó, ghi Đã sở hữu (không ẩn khóa đã mua) */
        const seq = D.main.slice(j, i + 1).map((n, k) => (n.covered && D.fast.find((f) => f.col === j + k && f.owned)) || n);
        rs.push(j === 0 && i > 0 ? { k: 'base', kind: A.uiTx('mapRouteBase', { td: D.main[0].c.target }), why: A.uiTx('mapRouteBaseWhy', { td: from(D.main[0]) }), seq, bundle: i === D.main.length - 1 && Q && !Q.has && Q.path.length > 1 && !seq.some((n) => n.owned || n.below || n.covered) } /* đã có khóa trong đường thì không mời Trọn bộ ở đây (ô Trọn bộ dưới cùng lo phần nâng cấp) */
          : { k: 'has', kind: j === 0 ? A.uiTx('mapRouteStart', { td: from(m) || m.c.target }) : A.uiTx('mapRouteHas', { td: from(D.main[j]) || D.main[j - 1].c.target }), why: seq.length > 1 ? A.uiTx('mapRouteHasN', { n: seq.length }) : T_('mapRouteHasWhy', 'Học tiếp một khóa'), seq });
      }
      D.fast.filter((f) => f.col === i).forEach((f) => rs.push({ k: 'fast', kind: T_('mapRouteFast', 'Cần chứng chỉ sớm'), why: A.uiTx('mapRouteFastWhy', { td: f.soon ? (f.lv.split('→')[0] || '').trim() : from(f) }), seq: [f], fast: true, save: !f.soon && mapWk(m) && mapWk(f) ? mapWk(m) - mapWk(f) : 0 }));
      /* Anh 18/12/2026: đã mua vẫn hiện đủ mọi đường và mọi khóa, khóa đã mua đổi trạng thái Đã sở hữu (không ẩn, không thu gọn). Mục tiêu đã đủ khóa: done (để chọn sẵn mục tiêu khác) */
      const done = rs.find((r) => r.seq.every((n) => n.owned));
      /* một đường "Đường bạn đang học": đường thường có nhiều khóa đã mua nhất (bằng nhau thì đường ít khóa thấp hơn chỗ đã tới, rồi đường ngắn hơn, tức bắt đầu từ khóa đã mua) */
      const oc = (r) => r.seq.filter((n) => n.owned).length, sk = (r) => r.seq.filter((n) => n.below || n.covered).length, mineR = rs.filter((r) => !r.fast && oc(r)).sort((a, b) => oc(b) - oc(a) || sk(a) - sk(b) || a.seq.length - b.seq.length)[0];
      if (mineR) mineR.mine = true;
      /* đường khác trùng phần còn lại với Đường bạn đang học: vẫn hiện đủ khóa, nhưng không lặp nút mua / Vào học (người duyệt 18/12/2026) */
      const lk = (r) => r.seq.filter((n) => !n.owned && !n.below && !n.covered).map((n) => n.id).join(',');
      if (mineR) rs.forEach((r) => { if (r !== mineR && !r.fast && lk(r) === lk(mineR)) r.same = true; });
      groups.push({ lv: m.c.target, m, out: m.out, rs, done, exp: rs.some((r) => r.seq.some((n) => n.exp)) });
    });
    return groups;
  };
  const mapD = (exam, goal) => {
    const D = mapData(exam); if (!D.main.length) return '';
    const B = A.bundlePlans().find((p) => !p.mentorMonths), Q = B ? A.bundleQuote(B, exam) : null;
    const G = mapRoutes(D, Q); if (!G.length) return '';
    /* mục tiêu chọn sẵn: mục tiêu có khóa hết hạn (để thấy Gia hạn), rồi mục tiêu chưa xong đầu tiên */
    const gi = (k) => G.findIndex((g) => g.m === D.main[k]), at = D.top >= 0 ? gi(D.top) : -1, atG = at >= 0 ? (G[at].done && G[at + 1] ? G[at + 1] : G[at]) : null;
    /* mục tiêu chọn sẵn: mục tiêu có khóa hết hạn (để thấy Gia hạn), rồi mục tiêu ở chỗ đã tới (đủ rồi thì mục tiêu kế), chưa mua gì thì mục tiêu chưa xong đầu tiên */
    const sel = (G.find((g) => g.lv === goal) || G.find((g) => g.exp) || atG || G.find((g) => !g.done) || G[G.length - 1]).lv;
    const anyOwned = D.main.concat(D.fast).some((n) => n.owned);
    /* Nhãn Gợi ý: chỉ một, ở đường có khóa gợi ý đầu tiên của kỳ thi này */
    const RC = (A.recoCourses ? A.recoCourses() : []).filter((x) => x.c.exam === exam).slice(0, 1).map((x) => x.c.id);
    const unit = (n) => { const P = A.coursePlans(exam)[0] || {}, EP = P.price && A.earlyPrice ? A.earlyPrice(P) : null; return EP != null ? EP : (P.price || 0); };
    const recoAt = new Map(); /* chỉ một nhãn Gợi ý mỗi mục tiêu */
    const card = (r, g) => {
      const skip = (n) => n.below || n.covered, left = r.seq.filter((n) => !n.owned && !skip(n)), exp = r.seq.filter((n) => n.exp), has = r.seq.some((n) => n.owned), mine = !!r.mine, wk = left.reduce((s, n) => s + mapWk(n), 0), ses = left.reduce((s, n) => s + n.c.sessions, 0);
      const soon = r.seq.some((n) => n.soon), reco = left.some((n) => RC.includes(n.id)) && !soon && !r.same && !anyOwned /* đã mua khóa thì nhãn Bạn đang học thay cho Gợi ý (mỗi vùng một điểm nhấn) */ && (!recoAt.has(g) || recoAt.get(g) === r) && !!recoAt.set(g, r);
      const price = r.bundle ? Q.price : left.reduce((s, n) => s + unit(n), 0), full = r.bundle && Q.price < Q.full ? Q.full : 0;
      const nx = D.main[D.main.indexOf(r.seq[r.seq.length - 1]) + 1], add = r.k === 'base' && !r.bundle && !has && nx && Q && !Q.has && Q.path.length > 1 ? Q.price - price : 0;
      const li = (n) => `<li class="${n.owned && !n.exp ? 'own' : ''}"><span class="vd-th">${A.courseThumb(n.c || { exam, target: (n.lv.split('→')[1] || '').trim(), altOf: n.altOf, id: '' }, 44)}${n.owned && !n.exp ? `<i aria-hidden="true">${icon.check(11)}</i>` : ''}</span>${n.soon ? `<b>${esc(n.name)}</b>` : `<a href="#/khoa-hoc/${n.id}">${esc(n.name)}</a>`}<small>${esc(n.lv)} · ${esc(mapWk(n) ? A.uiTx('mapWeeksN', { n: mapWk(n) }) : A.uiTx('mapSelf', { buoi: n.c ? n.c.sessions : '' }))}</small>${n.exp ? `<span class="vd-st">${mapExpTx()}</span>` : n.owned ? `<span class="vd-st"><span class="cm-own"><i></i>${esc(T_('mapOwned', 'Đã sở hữu'))} · ${esc(A.uiTx('mapDone', { pt: n.pct }))}</span></span>` : skip(n) ? `<span class="vd-st cm-m">${esc(n.covered ? A.uiTx('mapCovered', { khoa: n.covered }) : T_('mapBelow', 'Bạn đã có khóa cao hơn'))}</span>` : (n.soon ? n.out : n.c.way) ? `<span class="vd-way">${esc(n.soon ? n.out : n.c.way)}</span>` : ''}</li>`;
      const foot = soon ? `<span class="tag t-gray">${esc(T_('mapSoonTag', 'Sắp có'))}</span>${r.seq[0].dur ? `<span class="cm-m">${esc(r.seq[0].dur)}</span>` : ''}`
        : r.same ? `<span class="cm-m">${esc(T_('mapSame', 'Giống đường bạn đang học'))}</span>`
        : exp.length && !left.length ? `<span class="cm-m">${esc(T_('mapRenewWhy', 'Gia hạn để học tiếp'))}</span><span class="btn b-r btn-sm" role="button" data-renew="${exp[0].id}">${esc(T_('mapRenew', 'Gia hạn'))}</span>`
        : !left.length && has ? (() => { const go = r.seq.filter((n) => n.owned).find((n) => n.pct < 100) || r.seq.filter((n) => n.owned).pop(); return `<span></span><a class="btn b-r btn-sm" href="#/khoa-hoc/${go.id}">${esc(T_('mapGo', 'Vào học'))}</a>`; })()
        : !left.length ? `<span class="cm-m">${esc(T_('mapNoNeed', 'Không cần mua thêm'))}</span>`
        : `<span class="vd-sum">${r.bundle ? `<span class="vd-tag">${icon.sparkle(12)} ${esc(A.planName(B, exam))}</span>` : ''}<span>${esc(wk ? A.uiTx('mapWeeks', { n: wk }) : A.uiTx('mapSelf', { buoi: ses }))}${left.length < r.seq.length ? ' ' + esc(T_('mapLeft', 'còn lại')) : ''}</span></span>
          <span class="vd-pr"><b class="cm-price">${full ? `<s>${A.money(full)}</s> ` : ''}${A.money(price)}</b>${r.bundle ? `<span class="btn b-r btn-sm" role="button" data-checkout="${Q.path[0]}" data-plan="${esc(B.id)}">${esc(Q.from.length ? T_('mapBundleUp', 'Nâng lên Trọn bộ') : T_('bundleBtn', 'Học trọn lộ trình'))}</span>`
            : left.length > 1 ? `<span class="btn b-r btn-sm" role="button" data-buymany="${left.map((n) => n.id).join(',')}">${esc(A.uiTx('mapBuyN', { n: left.length }))}</span>`
            : `${A.cart && A.cart.has(left[0].id) ? `<span class="btn btn-sm b-o co-incart" role="button" data-gocart>${icon.check(14)} Trong giỏ</span>` : `<span class="btn btn-sm b-o pr-cart" role="button" data-addcart="${left[0].id}" aria-label="Thêm ${esc(left[0].name)} vào giỏ" title="Thêm vào giỏ">${icon.cart(16)}<span class="vh">Thêm vào giỏ</span></span>`}<span class="btn b-r btn-sm" role="button" data-checkout="${left[0].id}">Mua ngay</span>`}</span>
          ${add > 0 ? `<span class="vd-up">${icon.sparkle(12)} ${esc(A.uiTx('mapUpsell', { tien: A.money(add), khoa: nx.name, goi: A.planName(B, exam) }))}</span>` : ''}`;
      return `<div class="vd-r${r.fast ? ' fast' : ''}${!left.length ? ' off' : ''}"${r.fast ? ' data-tour-at="fast"' : r.bundle ? ' data-tour-at="bundle"' : ''}>
        <div class="vd-h"><span class="vd-kind">${r.fast ? icon.bolt(14) : ''}${esc(r.kind)}${mine ? ` <span class="tag t-grn">${esc(T_('mapRouteMine', 'Bạn đang học'))}</span>` : ''}${reco ? ` <span class="cm-reco" data-tour-at="reco">${icon.sparkle(12)} ${esc((A.UPSELL || {}).recoLabel || 'Gợi ý cho bạn')}</span>` : ''}</span><span class="cm-m">${esc(r.k === 'has' && has && left.length ? (left.length > 1 ? A.uiTx('mapRouteHasN', { n: left.length }) : T_('mapRouteHasWhy', 'Học tiếp một khóa')) : r.why)}</span></div>
        <ol class="vd-seq">${r.seq.map(li).join('')}</ol>
        ${r.save > 0 && left.length ? `<span class="tag t-gray vd-save">${icon.clock(12)} ${esc(A.uiTx('mapFaster', { n: r.save }))}</span>` : ''}
        <div class="vd-f">${foot}</div></div>`;
    };
    /* Ô Trọn bộ riêng chỉ khi đường Chưa vững (có Trọn bộ) đã bị ẩn, và nâng cấp còn đáng (còn từ 2 khóa phía trên khóa cao nhất đã có) */
    const top = D.top;
    const foot = Q && Q.has ? `<div class="cm-foot"><div><small class="cm-k">${icon.check(13)} ${esc(T_('mapBundleHead', 'Học trọn lộ trình'))}</small><b class="cm-n">${esc(A.uiTx('mapBundleHas', { goi: A.planName(B, exam) }))}</b></div></div>`
      : Q && Q.path.length > 1 && !G.some((g) => g.rs.some((r) => r.bundle)) && D.main.filter((x, j) => j > top && !x.owned).length >= 2 ? (() => {
        const sub = Q.from.length ? A.uiTx('mapBundleFrom', { tien: A.money(Q.credit || Q.paid), khoa: Q.from.map((x) => A.courseName(A.findCourse(x.cid))).join(', ') }) : A.uiTx('mapBundleSub', { n: Q.path.length, thang: B.months });
        return `<div class="cm-foot" data-tour-at="bundle"><div><small class="cm-k">${icon.sparkle(13)} ${esc(T_('mapBundleHead', 'Học trọn lộ trình'))}</small><b class="cm-n">${esc(A.planName(B, exam))}</b><span class="cm-m">${esc(sub)}</span></div>
          <div class="cm-fp"><b>${Q.price < Q.full ? `<s>${A.money(Q.full)}</s> ` : ''}${A.money(Q.price)}</b><span class="btn b-r btn-sm" role="button" data-checkout="${Q.path[0]}" data-plan="${esc(B.id)}">${esc(Q.from.length ? T_('mapBundleUp', 'Nâng lên Trọn bộ') : T_('bundleBtn', 'Học trọn lộ trình'))}</span></div></div>`; })() : '';
    const tip = !anyOwned && (A.COURSE_MAP || {}).lvTip ? `<p class="vd-lvq">${icon.help(15)}<span>${A.escNw((A.COURSE_MAP || {}).lvTip).replace(/\[([^\]]+)\]/, '<a href="#/thi-thu">$1</a>')}</span></p>` : '';
    return `<div class="card vd" data-tour-at="map">${tip}
      <div class="vd-top"><span class="vd-q" id="vd-q-${esc(exam)}">${esc(T_('mapGoal', 'Mục tiêu của bạn'))}</span><div class="sh-seg" role="radiogroup" aria-labelledby="vd-q-${esc(exam)}" data-tour-at="goal">${G.map((g) => `<button type="button" role="radio" aria-checked="${g.lv === sel}" data-cgoal="${esc(g.lv)}">${esc(A.uiTx((A.EXAMS[exam] || {}).scored ? 'mapGoalScore' : 'mapGoalBtn', { td: g.lv }))}</button>`).join('')}</div></div>
      ${G.filter((g) => g.lv === sel).map((g) => { const hi = D.main.indexOf(g.m) < D.top ? G.find((x) => D.main.indexOf(x.m) >= D.top) : null, hiN = hi && (D.main[D.top].owned ? D.main[D.top].name : D.main[D.top].covered);
        return `<section class="vd-g" data-g="${esc(g.lv)}"><p class="cm-m vd-out">${esc(g.out)}</p>
        ${hi ? `<p class="vd-hi">${icon.check(14)}<span>${esc(A.uiTx('mapGoalPast', { khoa: hiN }))}</span><button type="button" class="btn btn-sm b-o" data-cgoal="${esc(hi.lv)}">${esc(A.uiTx('mapGoalSee', { td: hi.lv }))}</button></p>` : ''}
        <div class="vd-rs" style="--n:${g.rs.length}">${g.rs.map((r) => card(r, g)).join('')}</div></section>`; }).join('')}
      ${foot}</div>`;
  };
  /* Phương án E: bản đồ tuyến. Trạm là trình độ (A1, A2, B1, B2), tuyến chuẩn và tuyến Đi nhanh chạy song song, mỗi khóa là một đoạn giữa hai trạm.
     Điện thoại: bỏ trạm ngang, các khóa xếp dọc theo tuyến. Đường nối dùng màu xám trung tính (không vạch màu để nhấn, docs/10). */
  const LVS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const lvPos = (lv) => { const x = String(lv || '').split('/')[0].trim(), i = LVS.indexOf(x.replace('+', '')); return i < 0 ? -1 : i + (/\+/.test(x) ? 0.35 : 0); };
  const ioOf = (n) => { const I = (A.COURSE_INFO || {})[n.id] || {}; if (I.from) return [I.from, I.to]; const p = String(n.lv || '').split('→').map((x) => x.trim()); return [p[0], p[1] || n.c && n.c.target]; };
  const mapE = (exam) => {
    const D = mapData(exam); if (!D.main.length) return '';
    const all = D.main.concat(D.fast), ps = all.map(ioOf).flat().map(lvPos).filter((x) => x >= 0), lo = Math.floor(Math.min(...ps)), hi = Math.ceil(Math.max(...ps)), K = Math.max(1, hi - lo), G = 20;
    const top = D.top;
    const seg = (n, fast) => { const io = ioOf(n), b = Math.min(K, Math.max(1, lvPos(io[1]) - lo)), a = Math.min(Math.max(0, lvPos(io[0]) - lo), b - 1), below = n.below, ord = fast ? (n.col + 1) * 2 + 1 : (D.main.indexOf(n) + 1) * 2;
      return `<${n.soon ? 'div' : 'a'} class="ve-seg${fast ? ' fast' : ''}"${n.soon ? '' : ` href="#/khoa-hoc/${n.id}"`} style="grid-column:${Math.round(a * G) + 1}/${Math.round(b * G) + 1};order:${ord}"${fast ? ' data-tour-at="fast"' : n.owned ? ' data-tour-at="owned"' : ''}><span class="ve-bar"></span>
        <span class="ve-card"><span class="ve-hd">${n.c ? A.courseThumb(n.c, 40) : ''}<span><small class="cm-k">${fast ? icon.bolt(13) + ' ' : ''}${esc(n.lv)}</small><b class="cm-n">${esc(n.name)}</b></span></span>${n.dur ? `<span class="cm-m">${esc(n.dur)}</span>` : ''}${n.out ? `<span class="${n.soon ? 'cm-m' : 'cm-o'}">${A.escNw(n.out)}</span>` : ''}${!n.owned && !n.soon && n.c.way ? `<span class="ve-way">${esc(n.c.way)}</span>` : ''}
        <span class="cm-s">${below ? `<span class="cm-m">${esc(T_('mapBelow', 'Bạn đã có khóa cao hơn'))}</span>` : mapAct(n)}</span></span></${n.soon ? 'div' : 'a'}>`; };
    /* trạm đã tới: trình độ ra cao nhất trong các khóa đã có còn hạn (tô xanh) */
    const reach = Math.max(-1, ...all.filter((n) => n.owned && !n.exp).map((n) => lvPos(ioOf(n)[1])));
    const none = !all.some((n) => n.owned), tip = none && (A.COURSE_MAP || {}).lvTip ? `<p class="vd-lvq">${icon.help(15)}<span>${A.escNw(A.COURSE_MAP.lvTip).replace(/\[([^\]]+)\]/, '<a href="#/thi-thu">$1</a>')}</span></p>` : '';
    return `<div class="card ve" style="--g:${K * G}" data-tour-at="map">${tip}
      <div class="ve-row ve-st" aria-hidden="true"><span class="ve-lab"></span><div class="ve-g">${LVS.slice(lo, hi + 1).map((l, i) => `<span class="ve-stn${i + lo <= reach ? ' on' : ''}"><i></i>${l}</span>`).join('')}</div></div>
      <div class="ve-row"><span class="ve-lab">${esc(T_('mapLineMain', 'Lộ trình chuẩn'))}</span><div class="ve-g">${D.main.map((n) => seg(n)).join('')}</div></div>
      ${D.fast.length ? `<div class="ve-row"><span class="ve-lab">${icon.bolt(13)} ${esc(T_('mapLineFast', 'Đi nhanh'))}</span><div class="ve-g">${D.fast.map((n) => seg(n, true)).join('')}</div></div>` : ''}
      ${mapFoot(D)}</div>`;
  };
  /* Kiểu trang Khóa học: admin › Thông tin kỳ thi › Sơ đồ lộ trình (COURSE_MAP.style). Trong lúc anh còn duyệt (COURSE_MAP.review), thanh "Xem thử kiểu trang" trên trang
     cho bấm đổi A / D / E, lưu trên máy này (itts-courses-style). Chốt xong: tắt review trong admin, gỡ phương án không dùng (docs/04). */
  const STYLES = { A: mapA, D: mapD, E: mapE }; /* anh bỏ F Thanh thời gian 18/12/2026; máy còn lưu F thì về kiểu mặc định */
  A.courseReview = () => !window.ITTS_HIDE_ADMIN && (A.COURSE_MAP || {}).review !== false; /* công cụ duyệt tạm: hiện cả với khách / chưa đăng nhập (anh 18/12/2026), tắt bằng ô Đang duyệt trong admin */
  A.courseStyle = () => { const L = A.courseReview() && localStorage.getItem('itts-courses-style'); return STYLES[L] ? L : STYLES[(A.COURSE_MAP || {}).style] ? A.COURSE_MAP.style : 'D'; };
  A.courseMap = (exam, goal) => STYLES[A.courseStyle()](exam, goal);
  /* Mua nhiều khóa một lần (đường Chưa vững khi chưa tới Trọn bộ): bỏ cả vào giỏ rồi mở giỏ */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-buymany]'); if (!b) return; e.preventDefault(); e.stopPropagation();
    b.dataset.buymany.split(',').forEach((id) => { if (A.findCourse(id)) A.cart.add(id); }); location.hash = A.url.cart(); }, true);
  /* Tour, Sổ tay: chỗ chỉ nằm ở tab khác của trang Khóa học (sơ đồ ở tab kỳ thi, khóa đã có ở tab Đã sở hữu) thì bấm lần lượt các tab tới khi thấy */
  A.tourReveal = (at) => {
    const vis = () => [...document.querySelectorAll(`[data-tour-at="${at}"]`)].some((e) => e.getClientRects().length);
    if (vis()) return; /* mỗi lần bấm là vẽ lại trang: tìm lại nút theo mã tab, nút cũ đã bị thay */
    for (const t of [...document.querySelectorAll('[data-ctab]')].map((b) => b.dataset.ctab)) { const b = document.querySelector(`[data-ctab="${t}"]`); if (b) b.click(); if (vis()) return;
      for (const g of [...document.querySelectorAll('[data-cgoal]')].map((x) => x.dataset.cgoal)) { const x = document.querySelector(`[data-cgoal="${g}"]`); if (x) x.click(); if (vis()) return; } }
  };
  A.views.courses = () => { let tab = sessionStorage.getItem('itts-courses-tab') || '', goal = sessionStorage.getItem('itts-courses-goal') || ''; const gui = A.goalUI ? A.goalUI() : null; return { edit: () => (tab === 'goal' ? '#/chon-lo-trinh' : '#/soan/khoa-hoc'),
    title: 'Khóa học',
    onChange(e) { return tab === 'goal' && gui ? gui.change(e) : undefined; },
    onClick(b) { if (tab === 'goal' && gui && !b.dataset.ctab) { const r = gui.click(b); if (r !== undefined) return r; }
      if (b.dataset.ctab) { tab = b.dataset.ctab; goal = ''; sessionStorage.setItem('itts-courses-tab', tab); sessionStorage.removeItem('itts-courses-goal'); return true; }
      if (b.dataset.cgoal) { goal = b.dataset.cgoal; sessionStorage.setItem('itts-courses-goal', goal); return true; }
      if (b.dataset.cstyle) { localStorage.setItem('itts-courses-style', b.dataset.cstyle); return true; } },
    html() {
      const mine = A.COURSES.filter((c) => c.owned), has = (e) => mine.some((c) => c.exam === e);
      /* Thứ tự tab kỳ thi: kỳ thi đã có khóa lên trước, còn lại theo admin (examOrder); chưa có khóa nào thì không có tab Đã sở hữu */
      const ord = String((A.COURSE_MAP || {}).examOrder || '').split(/[,\s]+/).filter((e) => (A.PATHS || {})[e]);
      Object.keys(A.PATHS || {}).forEach((e) => { if (!ord.includes(e)) ord.push(e); });
      const exams = ord.filter((e) => A.COURSES.some((c) => c.exam === e)).map((e, i) => [e, i]).sort((a, b) => has(b[0]) - has(a[0]) || a[1] - b[1]).map((x) => x[0]);
      /* Tab "Theo mục tiêu" (trang chọn lộ trình, views/goal.js) đứng đầu: người chưa có khóa mở vào đây trước, người đã có khóa vào Đã sở hữu */
      const GON = gui && (A.GOAL || {}).on !== false;
      const tabs = (mine.length ? [['own', T_('tabOwned', 'Đã sở hữu'), mine.length]] : []).concat(GON ? [['goal', (A.GOAL || {}).tabName || 'Theo mục tiêu', '']] : []).concat(exams.map((e) => [e, e, A.COURSES.filter((c) => c.exam === e).length]));
      if (!tabs.some((t) => t[0] === tab)) tab = tabs.length ? tabs[0][0] : '';
      const bar = `<div class="filters cm-tabs" role="group" aria-label="${esc(T_('tabsAria', 'Nhóm khóa học'))}" data-tour-at="ctabs">${tabs.map((t) => `<button data-ctab="${t[0]}" aria-pressed="${tab === t[0]}"${t[0] === 'goal' ? ' data-tour-at="goalplan"' : ''}>${t[0] === 'goal' ? icon.sparkle(15) + ' ' : ''}${esc(t[1])}${t[2] !== '' ? ` <small>${t[2]}</small>` : ''}</button>`).join('')}</div>`;
      if (tab === 'goal') return `${A.earlyBanner()}${bar}${gui.html()}`;
      const body = tab === 'own' ? `<div class="grid g-own">${mine.map((c) => A.courseCardMini(c)).join('')}${A.upsellCard()}</div>` : A.courseMap(tab, goal);
      /* Thanh xem thử kiểu trang: chỉ khi đang duyệt (COURSE_MAP.review) và bản có nút Quản trị; ở tab kỳ thi */
      const ST = A.courseStyle(), names = (A.COURSE_MAP || {}).styleNames || {};
      const pick = A.courseReview() && tab !== 'own' ? `<div class="cm-pick"><span class="cm-m">${esc(T_('mapPick', 'Xem thử kiểu trang (đang duyệt, chưa chốt):'))}</span><div class="sh-seg" role="radiogroup" aria-label="${esc(T_('mapPick', 'Xem thử kiểu trang'))}">${Object.keys(STYLES).map((k) => `<button type="button" role="radio" aria-checked="${k === ST}" data-cstyle="${k}">${esc(k + (names[k] ? ': ' + names[k] : ''))}</button>`).join('')}</div></div>` : '';
      return `${A.earlyBanner()}${bar}${pick}<section class="stack">${body}</section>`;
    }
  }; };

  /* ---------- Trang khóa học ---------- */
  A.views.course = (id) => {
    const c = A.findCourse(id);
    if (!c) return A.views.notFound();
    /* Khóa có bài học: học viên đã mua thì vào học; người soạn (xem trước, sửa trực tiếp) luôn thấy bài học */
    if (!A.courseHasLessons(c) || (!c.owned && !c.content && !A.PV && !(A.adminMode && A.adminMode()))) return soon(c);
    const VS = c.exam === 'VSTEP', FM = VS || c.exam === 'TOEIC' ? A.examFormat(c.exam) || [] : []; /* thẻ Cấu trúc đề */
    let filter = sessionStorage.getItem('itts-ctab-' + c.id) || 'all', allSes = false;
    return {
      title: A.courseName(c), crumb: ['#/khoa-hoc', 'Khóa học'], edit: () => '#/soan/khoa-hoc/' + c.id,
      html() {
        const S = A.sessionsOf(c.id), UP = A.upcomingOf(c.id);
        const tot = S.reduce((s, x) => s + A.sessionStats(x).right, 0), all = S.reduce((s, x) => s + A.sessionStats(x).total, 0);
        const p = all ? Math.round(tot / all * 100) : 0;
        const tabs = [['all', 'Bài học'], ['info', 'Thông tin khóa']].concat(FM.length ? [['format', 'Cấu trúc đề']] : [], VS ? [['levels', 'Thang điểm']] : []);
        if (!tabs.some((t) => t[0] === filter)) filter = 'all';
        let main = '';
        if (filter === 'all') {
          const G = A.auth && A.auth.guest, gt = A.guestTrim(S, (s) => A.sessionOpen(c.id, s.id)); /* khách: buổi học thử + 2 buổi khóa + dòng +N (login.js) */
          main = `<div class="path">${(G ? gt.show : S).map((s) => sessionRow(s, S.indexOf(s), S)).join('')}${G ? A.guestMore(gt.more + UP.length, 'buổi', ` data-checkout="${esc(c.id)}"`) : ''}${(G ? [] : UP).map((u) => `
            <div class="sess locked" aria-disabled="true"><span class="pring locked"><span>${icon.lock(16)}</span></span><div class="tx"><span class="k">Buổi ${u.no} · Sắp mở</span><b>${esc(u.title)}</b><small>${esc(u.focus)}</small></div></div>`).join('')}</div>`;
        } else if (filter === 'info') {
          main = A.courseDetail(c, allSes);
        } else if (filter === 'format') {
          main = `<div class="card"><div class="table-wrap"><table class="format"><thead><tr><th>Kỹ năng</th><th>Thời gian</th><th>Số phần / câu</th><th>Nội dung</th></tr></thead><tbody>${FM.map((f) => { const m = A.skMeta(f.skill); return `<tr><td><span class="row" style="justify-content:flex-start;gap:8px;flex-wrap:nowrap"><span class="ico" style="width:32px;height:32px;border-radius:9px;background:${m.tint};color:${m.color}">${icon[m.icon](16)}</span><b>${m.name}</b></span></td><td data-l="Thời gian">${f.time}</td><td data-l="Số phần / câu">${f.parts}</td><td data-l="Nội dung">${esc(f.what)}</td></tr>`; }).join('')}</tbody></table></div>
            <p class="muted" style="font-size:13px;padding:12px 16px">${esc((A.UI_TEXT || {})[VS ? 'fmtNote' : 'fmtNoteToeic'] || '')}</p></div>`;
        } else {
          main = `<div class="card pad stack"><p class="muted">Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5).</p><div class="levels">${A.VSTEP_LEVELS.map((l) => `<div class="level"><small>${l.band}</small><b>${l.level}</b><small>${l.note}</small></div>`).join('')}</div></div>`;
        }
        return `
        <section class="course-hero">
          <div><div class="row" style="justify-content:flex-start;gap:10px">${A.courseAccess(c.id) === 'exp' ? `<span class="tag t-red">${icon.clock(13)} Đã hết hạn · học thử ${Math.max(0, A.rule('trialSes'))} buổi đầu</span>` : c.owned ? `<span class="tag t-grn">${icon.check(13)} Đã sở hữu</span>` : `<span class="tag t-gray">Chưa mua · học thử ${Math.max(0, A.rule('trialSes'))} buổi đầu</span>`}<span class="tag t-gray">${c.sessions} buổi · ${A.sesLen(c)}/buổi</span></div><div class="row" style="justify-content:flex-start;gap:14px;flex-wrap:nowrap;margin-top:10px">${A.levelBadge(c, true)}<h2 style="margin:0">${esc(A.courseName(c))}<small class="h-sub">${esc(c.targetName)} · ${esc(c.band)}</small></h2></div><p class="cd-short">${esc(c.short)}${c.owned ? '' : (c.id === A.MAIN_COURSE ? ' Mỗi buổi gồm 5 phần: Vocabulary, Noticing, Grammar, Practice và VSTEP, kèm đáp án giải thích và tự đánh giá.' : c.format === 'video' ? ' ' + ((A.UI_TEXT || {}).tvCourse || '') : ' Mỗi buổi gồm nhiều phần ngắn, kèm đáp án giải thích và tự đánh giá.')}</p>${c.owned && A.titles ? A.titles.hint(c.id) : ''}${c.owned ? '' : `<div class="acts co-buy">${A.cartBtn ? A.cartBtn(c) : ''}<button class="btn b-r" data-checkout="${c.id}">${icon.cart(18)} Mua khóa · ${(() => { const P = A.coursePlans()[0] || {}, ep = A.earlyPrice(P, false); return A.money(ep != null ? ep : P.price || 0); })()}</button><span class="muted">Đang xem trước, mua để học đủ ${c.sessions} buổi</span></div>`}</div>
          ${A.auth && A.auth.guest ? '' : `<div class="ring lg" style="--p:${p}"><span>${p}%<small>hoàn thành</small></span></div>`}
        </section>
        <div class="row c-tabs"><div class="filters" role="group" aria-label="Mục" data-tour-at="course-tabs">${tabs.map((t) => `<button data-filter="${t[0]}" aria-pressed="${filter === t[0]}">${t[1]}</button>`).join('')}</div>${A.mistakes && !(A.auth && A.auth.guest) ? (() => { const w = A.mistakes.total(c.id); return `<a class="btn btn-sm b-o ws-link" data-tour-at="wrongbook" href="${A.url.mistakes(c.id)}">${icon.redo(15)} Sổ câu sai${w ? ` <i>${w}</i>` : ''}</a>`; })() : ''}</div>
        ${main}`;
      },
      onClick(b) {
        if (b.dataset.filter) { filter = b.dataset.filter; sessionStorage.setItem('itts-ctab-' + c.id, filter); return true; }
        if (b.hasAttribute('data-allses')) { allSes = !allSes; return true; }
        if (b.dataset.locked) {
          const si = +b.dataset.locked, ses = A.sessionsOf(c.id)[si];
          if (!ses) return;
          /* Chưa mua / hết hạn: lời nhắc "đã mua khóa nên vẫn mở được" sai với người này, đưa thẳng tới trang mở khóa của buổi */
          if (A.sessionOpen && !A.sessionOpen(c.id, ses.id)) { location.hash = A.url.lesson(ses.id); return; }
          A.askSkip({ s: 'Buổi ' + ses.no, prev: 'Buổi ' + si }).then((r) => { if (!r) return; A.openSession(ses.id, r === 'all'); A.toast(r === 'all' ? 'Đã mở toàn bộ buổi và phần' : 'Đã mở Buổi ' + ses.no); location.hash = A.url.lesson(ses.id); });
        }
      }
    };
  };
  /* Khóa có ghi cố định thời lượng buổi (vd 2 giờ theo chính sách khóa) thì thẻ buổi không ghi số phút của phần bài trên app, tránh hai con số khác nhau trên cùng trang */
  const fixedMins = (s) => { const c = A.courseOfSession && A.findCourse ? A.findCourse(A.courseOfSession(s.id)) : null; return !!(c && +c.mins); };
  function sessionRow(s, i, SS) {
    /* Buổi chưa mở theo gói (khách, tài khoản chưa mua, khóa hết hạn; rà 18/12/2026: tài khoản chưa mua trước đây thấy buổi 2 "Sẵn sàng") hiện ổ khóa chung (login.js), không nút Mở buổi, không sổ; bấm là sang đơn mua khóa */
    if (!A.sessionOpen(A.courseOfSession(s.id), s.id)) return `<div class="sess-row"><div class="sess locked g-locked" data-checkout="${esc(A.courseOfSession(s.id))}" role="button" tabindex="0"><span class="pring locked"><span>${icon.lock(16)}</span></span><div class="tx"><span class="k">Buổi ${s.no}</span><b>${esc(s.title)}</b>${A.guestLockLine(1)}</div></div></div>`;
    const st = A.sessionStats(s), open = A.sessionUnlocked(i, SS), pct = Math.round(st.pct * 100);
    const state = !open ? 'locked' : pct >= 90 ? 'passed' : st.done ? 'done' : st.started ? 'doing' : 'new';
    const inner = !open ? icon.lock(16) : state === 'passed' ? icon.check(18) : pct + '%';
    const badge = { locked: `${icon.bulb(13)} ${esc(A.skipText('skipBadge', { prev: 'Buổi ' + i }))}`, passed: `${icon.check(13)} Đã đạt ${pct}%`, doing: `Đang học · ${pct}% đúng`, done: `Đã học xong · ${pct}% đúng`, new: 'Sẵn sàng' }[state];
    const parts = s.parts.map((p) => p.name).join(' · ');
    const inside = `<span class="pring ${state}" style="--p:${open ? pct : 0}"><span>${inner}</span></span>
      <div class="tx"><span class="k">Buổi ${s.no}${fixedMins(s) ? '' : ` · ${s.mins} phút`} · ${st.total} hoạt động</span><b>${esc(s.title)}</b><small>${s.focus.map((f) => `<span class="fx">${f[0]}</span> ${esc(f[1])}`).join('<br>')}</small><small class="muted">${parts}</small><span class="badge b-${state}">${badge}</span></div>
      `;
    const side = `<div class="sess-side">${open ? `<a class="btn btn-sm ${state === 'new' ? 'b-r' : 'b-o'}" href="${A.url.lesson(s.id)}" tabindex="-1">${state === 'new' ? 'Bắt đầu' : state === 'passed' || state === 'done' ? 'Ôn lại' : 'Học tiếp'}</a>` : `<button class="btn btn-sm b-o" data-locked="${i}" tabindex="-1">${esc(A.skipText('skipBtn', { s: 'Buổi ' + s.no }))}</button>`}${A.notesBtns ? `<div class="sess-nb">${A.notesBtns(s, 'sn-btn')}</div>` : ''}</div>`;
    return `<div class="sess-row" data-tour-at="sessions">${open ? `<a class="sess ${state}" href="${A.url.lesson(s.id)}">${inside}</a>` : `<button class="sess locked" data-locked="${i}" aria-label="Buổi ${s.no}: ${esc(s.title)}. ${esc(A.skipText('skipBadge', { prev: 'Buổi ' + i }))}. Bấm để mở">${inside}</button>`}${side}</div>`;
  }
  function soon(c) {
    let all = false;
    const hero = () => `<section class="course-hero cd-hero"><div>
        <div class="row" style="justify-content:flex-start;gap:8px"><span class="tag ${c.owned ? 't-grn' : 't-gray'}">${c.owned ? icon.check(13) + ' Đã sở hữu' : 'Chưa mua'}</span><span class="tag t-gray">${c.exam}</span></div>
        <div class="row" style="justify-content:flex-start;gap:14px;flex-wrap:nowrap;margin-top:10px">${A.levelBadge(c, true)}<h2 style="margin:0">${esc(A.courseName(c))}<small class="h-sub">${esc(A.COURSE_INFO[c.id] ? A.COURSE_INFO[c.id].name : c.targetName + ' · ' + c.band)}</small></h2></div>
        <p>${esc(c.short)}</p>
        <p class="muted" style="font-size:13px;margin:6px 0 0">${icon.clock ? icon.clock(13) + ' ' : ''}${A.courseHasLessons(c) ? A.sessionsOf(c.id).length < (c.sessions || 0) ? `Trên app đã mở ${A.sessionsOf(c.id).length}/${c.sessions} buổi, các buổi còn lại đang soạn, buổi nào xong sẽ mở ngay.` : `Khóa có ${A.sessionsOf(c.id).length} buổi học trên app. Mua gói để mở toàn bộ bài học.` : `Bài học trên app của khóa này đang được soạn, buổi nào xong sẽ mở ngay.${c.owned ? ' Trong lúc chờ, bạn vẫn học tiếp khóa đang học, Luyện tập và Thi thử như bình thường.' : ''}`}</p></div>
        ${c.owned ? `<div class="stack" style="gap:8px"><a class="btn b-o" href="#/khoa-hoc/${A.myCourse() || A.MAIN_COURSE}">Học tiếp ${esc(A.courseName(A.findCourse(A.myCourse() || A.MAIN_COURSE)))}</a><a class="btn b-link" href="#/luyen-tap">Luyện tập</a></div>` : `<div class="price big"><div class="pr-l"><span class="pr-k">Khóa lẻ cho khóa này</span>${A.planPrice(c)}</div><div class="pr-acts">${A.cartBtn ? A.cartBtn(c) : ''}<button class="btn b-r" data-buy="${c.id}">Mua ngay</button></div></div>`}</section>`;
    return {
      title: A.courseName(c), crumb: ['#/khoa-hoc', 'Khóa học'], edit: () => '#/soan/khoa-hoc/' + c.id,
      onClick(b) {
        if (b.dataset.buy) A.checkout({ cid: c.id });
        if (b.hasAttribute('data-allses')) { all = !all; return true; }
      },
      html: () => hero() + (A.COURSE_INFO[c.id] ? A.courseDetail(c, all) : `<div class="card pad"><p class="muted">Thông tin chi tiết của khóa này đang được cập nhật.</p></div>`)
    };
  }

  /* ---------- Tiến độ ----------
     Tầng 1: số liệu chung (chuỗi ngày, XP). Tầng 2: theo khóa đang chọn. Tầng 3: Luyện tập theo kỳ thi (kho chung, không thuộc khóa). */
  const lessonSkill = (sessions) => {
    const out = { listening: [0, 0], reading: [0, 0], writing: [0, 0], speaking: [0, 0] };
    const map = (q) => q.kind === 'speak' || q.kind === 'ar' ? 'speaking' : q.kind === 'write' ? 'writing' : q.audio || q.kind === 'dialogue' ? 'listening' : 'reading';
    sessions.forEach((s) => { const L = store.get().lessons[s.id] || {}, parts = L.parts || {}; s.parts.forEach((p, pi) => p.pages.forEach((q, gi) => { const k = map(q); out[k][1]++; if (A.bestRes(parts[pi])[gi]) out[k][0]++; })); });
    return out;
  };
  const courseSessions = (c) => A.sessionsOf(c.id);
  A.views.progress = () => {
    const owned = A.COURSES.filter((c) => c.owned);
    let cid = sessionStorage.getItem('itts-prog-c'); if (!owned.find((c) => c.id === cid)) cid = (owned.find((c) => c.id === A.MAIN_COURSE) || owned[0] || {}).id;
    return {
      title: 'Tiến độ học tập', edit: () => '#/quy-tac-hoc',
      html() {
        const st = store.get(), c = owned.find((x) => x.id === cid), PT = A.pager('tests', st.tests || []);
        const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = A.dayKey(d); return { k, v: st.activity[k] || 0, l: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()] }; });
        const max = Math.max(A.dailyGoal(st.profile), ...days.map((d) => d.v));
        const skillRows = (sk) => `<div class="skill-rows">${Object.keys(sk).map((k) => { const m = A.skillMeta[k], v = sk[k][1] ? Math.round(sk[k][0] / sk[k][1] * 100) : 0; return `<div class="skill-row"><span class="nm"><span class="ico" style="width:30px;height:30px;border-radius:8px;background:${m.tint};color:${m.color}">${icon[m.icon](15)}</span>${m.name}</span><div class="bar"><i style="width:${v}%;background:${m.color}"></i></div><span class="v">${sk[k][0] ? v + '%' : '–'}</span></div>`; }).join('')}</div>`;
        /* Sắp lại 16/12/2026 theo điều học viên cần biết nhất (docs/02): 1) Tổng quan: tỷ lệ đậu, khóa, thi thử, chuỗi ngày, XP;
           2) Cần luyện thêm: điểm mạnh, yếu theo dạng câu (kèm gợi ý luyện) cạnh kỹ năng trong bài học của khóa; 3) Thói quen: XP 7 ngày, nhịp học; 4) Lịch sử */
        /* Điểm luyện tập TB chỉ tính đề của kỳ thi khóa đang chọn; quy ra bậc chỉ với VSTEP */
        const exP = (owned.find((x) => x.id === cid) || {}).exam || A.myExams(A.examList())[0], exOf = (t) => { const T = A.PRACTICE.find((x) => x.id === t.id); return T ? A.examOf(T) : 'VSTEP'; };
        const pt = st.tests.filter((t) => t.skill !== 'mock' && exOf(t) === exP);
        const sc = pt.filter((t) => t.score10 != null), avg = sc.length ? sc.reduce((a, t) => a + t.score10, 0) / sc.length : null;
        const tabs = owned.length > 1 ? `<div class="pg-ctabs" role="tablist" aria-label="Chọn khóa">${owned.map((x) => `<button role="tab" data-pc="${x.id}" aria-selected="${x.id === cid}">${esc(A.courseName(x))}</button>`).join('')}</div>` : '';
        let kC = `<div class="card kpi"><small>Khóa học</small><b>—</b><small>Bạn chưa sở hữu khóa nào</small></div>`, kM = '', skills = '';
        if (c) {
          const S = courseSessions(c), done = S.filter((s) => A.sessionStats(s).done).length, tot = c.sessions, pct = Math.round(done / tot * 100);
          const mocks = st.tests.filter((t) => { if (t.skill !== 'mock' || t.score10 == null) return false; const M = A.MOCKS.find((x) => x.id === t.id); return M ? A.examOf(M) === c.exam : c.exam === 'VSTEP'; });
          kC = `<div class="card kpi"><small>Hoàn thành ${esc(A.courseName(c))}</small><b>${pct}%</b><div class="bar"><i style="width:${pct}%"></i></div><small>${done}/${tot} buổi${S.length ? '' : ' · bài học đang soạn'}</small></div>`;
          kM = `<div class="card kpi"><small>Thi thử ${c.exam} gần nhất</small><b>${mocks.length ? mocks[0].score10.toFixed(1) : '—'}</b><small>${mocks.length ? mocks.length + ' lần thi' : 'Chưa thi lần nào'}</small></div>`;
          skills = `<section class="card pad stack pg-sk"><h3 class="pg-h3">Kỹ năng trong bài học ${esc(A.courseName(c))}</h3><p class="muted pg-note">Tỉ lệ hoạt động làm đúng trong các buổi của khóa.</p>${S.length ? skillRows(lessonSkill(S)) : '<p class="muted">Khóa này chưa mở buổi nào, số liệu sẽ hiện khi bạn bắt đầu học.</p>'}</section>`;
        }
        const kP = `<div class="card kpi"><small>Điểm luyện tập ${esc(exP)} trung bình</small><b>${avg == null ? '—' : avg.toFixed(1)}</b><small>${avg == null ? 'Chưa làm đề nào' : (exP !== 'VSTEP' ? '' : (/^Chưa/.test(A.vstepLevel(avg)) ? A.vstepLevel(avg) : 'Tương đương ' + A.vstepLevel(avg)) + ' · ') + pt.length + ' đề'}</small></div>`;
        /* Tỷ lệ đậu chỉ tính cho VSTEP (A.passOdds): khóa APTIS thì không hiện. Tab khóa nằm ngay trên các ô nó điều khiển, tách khỏi ô tỷ lệ đậu (theo trình độ mục tiêu ở Hồ sơ) */
        const odds = A.oddsBlock && (!c || c.exam === 'VSTEP') ? A.oddsBlock() : '';
        const fresh = !st.tests.length && !Object.keys(st.lessons || {}).length;
        return `
        <section class="stack pg-sec"><div class="sec-h"><h2>Tổng quan</h2></div>
          <div class="pg-top${odds ? '' : ' no-odds'}">${odds ? `<div class="card pad pg-odds">${odds}</div>` : ''}<div class="kpis pg-kpis">${tabs ? `<div class="pg-kt"><span class="muted">Khóa:</span>${tabs}</div>` : ''}${kC}${kM}${kP}
            <button class="card kpi kpi-btn" data-streak><small>Chuỗi ngày học <span class="kpi-ic" style="color:var(--org)">${icon.flame(14)}</span></small><b>${store.streak()} ngày</b><small>Bấm để xem lịch</small></button></div></div></section>
        <section class="stack pg-sec"><div class="sec-h"><h2>Cần luyện thêm</h2><a class="muted" style="font-size:14px" href="#/luyen-tap">Mở Luyện tập</a></div>
          ${fresh ? `<div class="card empty">${cam('think', 64)}<p class="muted">Chưa có số liệu. Học buổi đầu tiên hoặc làm một đề luyện, app sẽ chỉ ra dạng câu và kỹ năng bạn còn yếu.</p><div class="row" style="justify-content:center;gap:8px"><a class="btn b-r" href="${A.url.lesson((A.sessionsOf(A.myCourse() || A.MAIN_COURSE)[0] || {}).id || '')}">Học buổi 1</a><a class="btn b-o" href="#/luyen-tap">Làm đề luyện</a></div></div>` : `<div class="pg-two">${A.weakCard && A.myExams(A.examList()).includes('VSTEP') ? A.weakCard() : ''}${skills}</div>`}</section>
        <section class="stack pg-sec"><div class="sec-h"><h2>Thói quen học</h2><span class="muted" style="font-size:13px">Chung cho mọi khóa</span></div>
          <div class="pg-two"><section class="card pad stack pg-xp"><div class="row"><h3 class="pg-h3">XP 7 ngày qua</h3><button class="b-link pg-xpbtn" data-xp>Hôm nay ${store.todayXP()}/${A.dailyGoal(st.profile)} · tổng ${st.xp} XP ›</button></div>
            <div class="week" role="img" aria-label="Biểu đồ XP 7 ngày">${days.map((d) => `<div><span>${d.v || ''}</span><i class="${d.v ? '' : 'zero'}" style="height:${Math.max(3, d.v / max * 100)}%"></i><small>${d.l}</small></div>`).join('')}</div></section>${A.pace ? A.pace.card() : ''}</div></section>
        <section class="card pad stack pg-sec"><div class="row"><h3 class="pg-h3">Lịch sử luyện tập & thi thử</h3></div>
            ${st.tests.length ? `<div class="hist" data-pgl="tests">${PT.rows.map((t) => `<div><span>${esc(t.title)}${t.flags ? ` <i class="tag ${A.clk.cheated(t.flags) ? 't-red' : 't-gray'} clk-tag" title="${esc(A.clk.text(t.flags))}">${A.clk.cheated(t.flags) ? 'Có can thiệp' : 'Rời trang'}</i>` : ''}</span><span class="muted">${new Date(t.date).toLocaleDateString('vi-VN')}</span><b>${t.score10 != null ? t.score10.toFixed(1) + '/10' : t.skill === 'speaking' ? 'Đã nói' : t.words + ' từ'}</b></div>`).join('')}</div>${PT.html}` : '<p class="muted">Chưa có bài nào. Vào Luyện tập để làm đề đầu tiên.</p>'}
          </section>`;
      },
      onClick(b) { if (b.dataset.pc) { cid = b.dataset.pc; sessionStorage.setItem('itts-prog-c', cid); return true; } }
    };
  };

  /* ---------- Hồ sơ ---------- */
  A.views.profile = () => ({
    title: 'Hồ sơ', edit: () => (/ban-dong-hanh/.test(location.hash) ? '#/ban-dong-hanh' : '#/thong-tin-trung-tam'),
    html() {
      const p = store.get().profile;
      return `<section class="card pad row" style="justify-content:flex-start;gap:18px"><span class="avatar">${esc((p.name || 'B').trim().charAt(0).toUpperCase())}</span><div><h2 style="font-size:22px">${esc(p.name || 'Học viên The Tutors')}</h2><p class="muted">Mục tiêu ${esc(((A.findCourse(A.myCourse()) || {}).exam || '') + ' ')}${esc(p.target)} · ${store.get().xp} XP</p>${A.titles ? A.titles.chip() : ''}</div></section>
      <a class="card pad row gb-pcard pf-prog" href="#/tien-do">${A.icon.chart ? A.icon.chart(22) : ''}<span><b>${esc(A.uiTx('profProgT', {}) || 'Tiến độ')}</b><small class="muted">${esc(A.uiTx('profProgS', {}) || 'Kết quả, thời gian học, kỹ năng còn yếu')}</small></span>${A.icon.next(18)}</a>
      ${A.titles ? A.titles.profileCard() : ''}
      <a class="card pad row gb-pcard" href="#/so-tay">${A.icon.guide(22)}<span><b>Sổ tay hướng dẫn</b><small class="muted">Ảnh chụp từng màn hình của app, đánh số chỗ cần biết</small></span>${A.icon.next(18)}</a>
      ${A.accountTable()}${A.orderHistory ? A.orderHistory() : ''}
      ${A.examRegCard ? A.examRegCard() : ''}
      <section class="card pad stack" id="buddy"><div><h2 style="font-size:18px">Chọn bạn đồng hành</h2><p class="muted" style="font-size:14px">Bạn đồng hành khen, chọc và động viên bạn trong bài học, tập viết và thi thử. Mỗi bé một giọng, đổi lúc nào cũng được. Bạn có thể đặt tên riêng cho bé, tên mới hiện ở mọi lời thoại (lưu trên máy này).</p></div>${A.buddyCards()}</section>
      <section class="card pad stack"><h2 style="font-size:18px">Thông tin học tập</h2>
        <div class="form">
          <div class="field"><label for="f-name">Tên hiển thị</label><input id="f-name" data-f="name" value="${esc(p.name)}" placeholder="Ví dụ: Lan" autocomplete="nickname"></div>
          <div class="field"><label for="f-full">Họ và tên đầy đủ</label><input id="f-full" data-f="fullName" value="${esc(p.fullName || '')}" placeholder="Ví dụ: Nguyễn Thị Lan" autocomplete="name" maxlength="60"></div>
          <div class="field"><label for="f-phone">Số điện thoại</label><input id="f-phone" type="tel" inputmode="tel" maxlength="11" data-f="phone" value="${esc(p.phone || '')}" autocomplete="tel"></div>
          <div class="field"><label for="f-email">Email</label><input id="f-email" type="email" data-f="email" value="${esc(p.email || '')}" autocomplete="email" maxlength="80"><small class="muted">Dùng khi mua khóa và nhận biên nhận</small></div>
          <div class="field"><label for="f-target">Trình độ mục tiêu</label><select id="f-target" data-f="${A.targetField().key}">${A.targetField().opts.map((x) => `<option ${x === A.targetField().val ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          <div class="field"><label for="f-date">Ngày thi dự kiến</label><input id="f-date" type="date" data-f="examDate" value="${esc(p.examDate)}"><a class="pf-plan" href="#/lo-trinh">Xem lộ trình đến ngày thi ›</a></div>
          <div class="field"><label for="f-goal">Mục tiêu XP mỗi ngày</label><select id="f-goal" data-f="dailyGoal">${[...new Set([].concat(A.rule('goalOptions') || [], A.dailyGoal(p)).map(Number).filter((x) => x > 0))].sort((a, b) => a - b).map((x) => `<option value="${x}" ${x === A.dailyGoal(p) ? 'selected' : ''}>${x} XP</option>`).join('')}</select></div>
        </div></section>
      ${(() => { const C = A.contact(), tel = String(C.hotline || '').replace(/[^\d+]/g, ''), row = (k, v) => (v ? `<div class="co-kv-r"><span>${k}</span><b>${v}</b></div>` : '');
        return C.hotline || C.zalo || C.email || (C.branches || []).length ? `<section class="card pad stack" id="lien-he"><div><h2 style="font-size:18px">Liên hệ trung tâm</h2><p class="muted" style="font-size:14px">Cần hỗ trợ về khóa học, thanh toán hay đăng ký thi, bạn gọi hoặc nhắn cho ${esc(C.brand || 'trung tâm')}.</p></div>
          <div class="co-kv">${row('Hotline', tel ? `<a href="tel:${esc(tel)}">${esc(C.hotline)}</a>` : '')}${row('Zalo', C.zalo ? `<a href="https://zalo.me/${esc(String(C.zalo).replace(/[^\d]/g, ''))}" target="_blank" rel="noopener">${esc(C.zalo)}</a>` : '')}${row('Email', C.email ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : '')}${row('Website', /^https?:\/\//.test(C.website || '') ? `<a href="${esc(C.website)}" target="_blank" rel="noopener">${esc(String(C.website).replace(/^https?:\/\//, ''))}</a>` : '')}${[C.facebook, C.facebook2].filter((u) => /^https?:\/\//.test(u || '')).map((u, i, L) => row(L.length > 1 ? 'Fanpage ' + (i + 1) : 'Fanpage', `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(String(u).replace(/^https?:\/\/(www\.)?/, ''))}</a>`)).join('')}${(C.branches || []).filter(Boolean).map((b, i) => row('Cơ sở ' + (i + 1), esc(b))).join('')}</div>${C.company ? `<small class="muted">${esc(C.company)}</small>` : ''}</section>` : ''; })()}
      <section class="card pad stack"><h2 style="font-size:18px">Giao diện</h2>
        <div class="stack" style="gap:6px"><b style="font-size:14px">Chế độ màu</b><div class="seg" role="group" aria-label="Chế độ màu">${[['light', 'Sáng'], ['dark', 'Tối'], ['system', 'Theo máy']].map((t) => `<button data-theme="${t[0]}" aria-pressed="${p.theme === t[0]}">${t[1]}</button>`).join('')}</div></div>
        <div class="stack" style="gap:6px"><b style="font-size:14px">Màu nhấn</b><div class="seg" role="group" aria-label="Màu nhấn">${[['buddy', 'Theo bé đồng hành'], ['brand', 'Đỏ The Tutors']].map((t) => `<button data-bdtheme="${t[0]}" aria-pressed="${(p.bdTheme || 'buddy') === t[0]}">${t[1]}</button>`).join('')}</div><p class="muted" style="font-size:13px">Theo bé: nút chính, mục đang chọn và khung chào đổi sang màu của ${A.buddyName()}. Màu báo đúng/sai không đổi.</p></div></section>
      ${A.demo && A.demo.on() ? `<section class="card pad row"><div><b>Dữ liệu mẫu</b><p class="muted" style="font-size:14px">Bản demo có sẵn tiến độ, câu sai, kết quả, đơn mua để xem đủ cách app vận hành. Dữ liệu tự làm mới mỗi ngày; những gì bạn tự làm hôm nay sẽ được thay bằng bộ mẫu vào ngày mai.</p></div><button class="btn b-o" data-act="reset">Làm mới ngay</button></section>`
        : `<section class="card pad row"><div><b>Xóa tiến độ trên máy này</b><p class="muted" style="font-size:14px">Tiến độ được lưu trong trình duyệt này. Xóa sẽ không khôi phục được.</p></div><button class="btn b-o" data-act="reset">Xóa tiến độ</button></section>`}${A.auth && A.auth.user() ? (() => { const u = A.auth.user(), T = A.UI_TEXT || {}; return `<section class="card pad row pf-acct"><div><b>${esc(T.acctTitle || 'Tài khoản đang đăng nhập')}</b><p class="muted" style="font-size:14px">${esc(u.phone ? u.name + ' · ' + u.phone : u.id + (u.id === 'admin' ? ' · quản trị' : ' · học viên mẫu'))}</p></div><button class="btn b-o" data-logout>${esc(T.logoutBtn || 'Đăng xuất')}</button></section>${u.phone ? `<section class="card pad row"><div><b>${esc(T.acctDel || 'Xóa tài khoản trên máy này')}</b><p class="muted" style="font-size:14px">${esc(T.acctDelNote || 'Xóa họ tên, số điện thoại, mật khẩu và mọi tiến độ của tài khoản này khỏi trình duyệt. Không khôi phục được.')}</p></div><button class="btn b-o" data-act="delacct">${esc(T.acctDelBtn || 'Xóa tài khoản')}</button></section>` : ''}`; })() : ''}${A.SHOW_ADMIN_LINK ? `<a class="pf-adm" href="admin.html">${A.icon.gear(18)} Trang quản trị</a>` : ''}`;
    },
    onClick(b) {
      const p = store.get().profile;
      if (b.dataset.theme) { p.theme = b.dataset.theme; store.save(); A.applyTheme(); return true; }
      if (b.dataset.bdtheme) { p.bdTheme = b.dataset.bdtheme; store.save(); A.applyBuddyTheme(); document.querySelectorAll('[data-bdtheme]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.bdtheme === p.bdTheme)); return true; }
      /* Xóa tài khoản tạo trên máy (auth.js): bấm hai lần như Xóa tiến độ. Bản thật phải xóa ở máy chủ (docs/04) */
      if (b.dataset.act === 'delacct') { if (b.dataset.confirm) { A.auth.removeAccount(); return true; } b.dataset.confirm = '1'; b.textContent = (A.UI_TEXT || {}).acctDelSure || 'Bấm lần nữa để xóa'; b.className = 'btn b-r'; return; }
      if (b.dataset.act === 'reset') {
        const demo = A.demo && A.demo.on();
        if (b.dataset.confirm) { if (demo) A.demo.seed(); else store.reset(); A.applyTheme(); A.toast(demo ? 'Đã làm mới dữ liệu mẫu' : 'Đã xóa tiến độ'); return true; }
        b.dataset.confirm = '1'; b.textContent = demo ? 'Bấm lần nữa để làm mới' : 'Bấm lần nữa để xóa'; b.className = 'btn b-r';
      }
    },
    onChange(e) {
      const f = e.target.dataset.f; if (!f) return;
      store.get().profile[f] = f === 'dailyGoal' ? +e.target.value : e.target.value; store.save(); A.toast('Đã lưu'); return true;
    }
  });

  A.views.notFound = () => ({ title: 'Không tìm thấy', html: () => `<div class="card empty">${cam('sad', 96)}<h2>Không tìm thấy trang</h2><a class="btn b-r" href="#/">Về trang chủ</a></div>` });
})(window.App);
