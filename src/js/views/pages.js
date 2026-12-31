/* Các trang trong khung ứng dụng: Trang chủ, Khóa học, Tiến độ, Hồ sơ */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};

  /* ---------- Thống kê theo buổi ---------- */
  A.sessionStats = (s) => {
    const L = store.get().lessons[s.id] || {}, parts = L.parts || {};
    const NC = A.soChinh(s); let total = 0, right = 0, doneN = 0, nHD = 0, pXong = 0; const T = { ok: 0, n: 0, pt: 0 };
    s.parts.forEach((p, i) => {
      if (i < NC) { nHD += p.pages.length; right += A.resPts(parts[i]); /* có thể lẻ: hoạt động đúng một phần (A.ptOf) */ } total += p.pages.reduce((n, q) => n + A.soMan(q, p), 0); /* mỗi câu một màn */
      if (p.pages.length && A.partFull(p, parts[i])) pXong++;
      doneN += A.manXong(p, parts[i]);
      const t = A.partTally(p, parts[i]); T.ok += t.ok; T.n += t.n; T.pt += t.pt;
    });
    /* pct: điểm để mở buổi sau (câu tự chấm làm xong là đủ), không tính phần luyện thêm. Số HIỆN cho học viên: prog = % câu, hoạt động đã làm (vòng tròn, thanh tiến độ ở mọi màn), pXong / pTong = số phần đã xong (con số học viên thấy: đếm theo phần cho khỏi ngợp), qOk / qN = câu đúng, acc = % đúng (null: chưa có câu nào chấm được) */
    return { total, right, doneN, pXong, pTong: s.parts.length, pct: nHD ? right / nHD : 0, prog: total ? Math.floor(doneN / total * 100) : 0, qOk: T.ok, qN: T.n, acc: A.tallyPct(T), done: !!L.done, started: doneN > 0 };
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
  A.testExams = (L) => { const has = new Set(L.map(A.examOf)), own = (A.COURSES || []).some((c) => c && c.owned) && A.rule('ownExamsOnly') !== false; return A.xepKy(own ? A.myExams(A.examList()) : A.examList().filter((e) => has.has(e) || e === A.startExam())); }; /* kỳ thi còn hạn đứng trước kỳ thi đã hết hạn (loai-hv.js) */
  A.testEmpty = (ex, what) => { const T = (A.UI_TEXT || {}), c = A.COURSES.find((x) => x.exam === ex && x.owned) || A.trialCourse(ex), s = c && A.sessionsOf(c.id)[0];
    return `<div class="card empty">${cam('think', 72)}<h2>${esc(String(T.testEmptyT || 'Chưa có đề {loai} {kythi}').replace('{loai}', what).replace('{kythi}', ex))}</h2><p class="muted">${esc(String((A.PRACTICE.some((x) => A.examOf(x) === ex) && T.testEmptyXP) || T.testEmptyX || 'Đề {kythi} đang được soạn. Trong lúc chờ, bạn luyện bằng các câu hỏi có sẵn trong video bài học nhé.').replace(/\{kythi\}/g, ex))}</p>${c ? `<a class="btn b-r" href="${s ? A.url.lesson(s.id) : A.url.course(c.id)}">${esc(s ? T.testEmptyB || 'Mở bài học video' : T.testEmptyC || 'Xem lộ trình')}</a>` : ''}</div>`; };
  /* Mục tiêu của học viên (Hồ sơ, Lộ trình, dự đoán đậu, thứ tự đề), lưu riêng từng kỳ thi ở profile.goals = { VSTEP: { v: 'B2', by } }. exam bỏ trống = kỳ thi đang học.
     by 'self' = tự chọn ở Hồ sơ / Lộ trình, 'ask' = bấm ở trang chọn lộ trình (views/goal.js toProfile). Lần chọn sau cùng được tính,
     trừ khi mua lẻ từng chặng mà chọn kiểu 'ask' thấp hơn đầu ra đã mua (thường là xem thử, hoặc chọn trước rồi mua lên): theo đầu ra đã mua, muốn hạ thì chọn ở Hồ sơ. Chưa chọn: đầu ra cao nhất trong khóa đã mua, chưa mua gì thì B2.
     profile.target là ô của bản lưu cũ ('B2' là giá trị mặc định nên không tính là học viên chọn).
     Kỳ thi tính điểm (TOEIC) chọn mức điểm; VSTEP không có đích A2 (A2 là chặng nền của VSTEP). set = biết mục tiêu, mine = học viên đã tự nói ra */
  A.targetField = (exam) => {
    const p = store.get().profile, own = (A.COURSES || []).filter((c) => c && c.owned), scored = (e) => !!(A.EXAMS[e] || {}).scored;
    const ex = exam || (A.findCourse(A.myCourse()) || {}).exam || A.startExam(), /* chỉ hỏi khóa đang học khi không nói rõ kỳ thi: A.myCourse gọi ngược A.goalLegs */ lv = [...new Set(A.pathOf(ex).map((id) => (A.findCourse(id) || {}).target).filter(Boolean).map(String))];
    const opts = scored(ex) || ex === 'APTIS' ? lv : ['B1', 'B2', 'C1'], g = (p.goals || {})[ex], ownV = !own.length || own.some((c) => c.exam === 'VSTEP'), old = scored(ex) ? p.targetScore : p.target !== 'B2' && (ex === 'VSTEP' || !ownV) ? p.target : ''; /* ô cũ dùng chung mọi kỳ thi: tính cho VSTEP, chỉ có kỳ thi khác thì tính cho kỳ thi đó */
    const said = g ? { v: String(g.v), by: g.by } : { v: String(old || ''), by: 'ask' }, ownEx = own.filter((c) => c.exam === ex), top = opts.filter((o) => ownEx.some((c) => String(c.target) === o)).pop() || (ownEx.length ? opts[0] : ''), whole = ((store.get().account || {}).items || []).some((i) => A.packSame(i.bundle, ex)); /* mua theo tháng, được tặng cả lộ trình: có mọi chặng, nên chặng cao nhất không nói lên đích của học viên */
    const mine = opts.includes(said.v) ? (said.by !== 'self' && !whole && opts.indexOf(top) > opts.indexOf(said.v) ? top : said.v) : '', known = mine || top;
    return { opts, val: known || (opts.includes('B2') ? 'B2' : opts[0]), set: !!known, mine, exam: ex, label: scored(ex) ? ex : '' };
  };
  /* Ngày thi của từng kỳ thi. profile.examDate là ngày của kỳ thi đang học (Lộ trình, Trang chủ, đếm ngược đều đọc ô này), profile.examOf ghi ngày đó là của kỳ nào,
     ngày của các kỳ khác cất ở profile.examDates. Học sang kỳ thi khác thì A.examDateDoi đổi chỗ hai ô, gọi trước mỗi lần vẽ màn (app.js).
     Chưa có khóa nào thì chỉ có một ngày, theo lần tư vấn; examOf vẫn ghi kỳ đã tư vấn để mua kỳ khác thì ngày không đi nhầm */
  const coKhoa = () => (A.COURSES || []).some((c) => c && c.owned);
  A.examDateDoi = () => {
    if (!coKhoa()) return; const p = store.get().profile, ky = A.targetField().exam, cu = p.examOf || ((p.examDates || {})[ky] ? (p.focus || {}).ex : '') /* bản lưu trước 31/12/2026 chưa ghi examOf */; if (!ky || cu === ky) return;
    if (cu) { const D = Object.assign({}, p.examDates, { [cu]: p.examDate || '' }); p.examDate = D[ky] || ''; delete D[ky]; p.examDates = D; } else if (!p.examDate && !(p.examDates || {})[ky]) return; /* chưa đặt ngày nào: không ghi gì */
    else if (!p.examDate) p.examDate = p.examDates[ky];
    p.examOf = ky; store.save();
  };
  A.examDateOf = (ex) => { A.examDateDoi(); const p = store.get().profile; return (A.targetField().exam === ex ? p.examDate : (p.examDates || {})[ex]) || ''; };
  A.setExamDate = (ex, v) => {
    A.examDateDoi(); const p = store.get().profile;
    if (!coKhoa() || A.targetField().exam === ex) { p.examDate = v; p.examOf = ex; } else p.examDates = Object.assign({}, p.examDates, { [ex]: v });
    store.save();
  };
  /* Ngày thi, mục tiêu ở Hồ sơ, Lộ trình: mỗi kỳ thi còn hạn một dòng (next/man/nen/DongKyThi.tsx). goal trống là chưa chọn mục tiêu */
  A.examRows = () => A.nhoQuyen(() => dongKyThi());
  const dongKyThi = () => {
    const own = A.examList().filter((e) => A.COURSES.some((c) => c && c.owned && c.exam === e && A.courseAccess(c.id) === 'on')), cur = A.targetField().exam;
    return (own.includes(cur) ? own : [cur].concat(own)).map((e) => { const t = A.targetField(e), sold = A.goalGoals && A.GOAL ? A.goalGoals(A.GOAL, A.goalData(), e).map((x) => String(x[0])) : t.opts;
      return { ex: e, dang: e === cur, ngay: A.examDateOf(e), goal: t.set ? t.val : '', opts: t.opts.filter((x) => sold.includes(x) || x === t.val || x === t.mine) /* chỉ mức đang có chặng để học (C1 chưa mở thì không mời), giữ mức đã đặt từ trước */ }; });
  };
  /* Học viên đổi thông tin ở Hồ sơ / Lộ trình. Mục tiêu (f = 'target' hoặc 'target:VSTEP') ghi theo kỳ thi, ngày thi ('examDate', 'examDate:VSTEP') cũng vậy; trang chọn lộ trình đang lưu cùng kỳ thi thì đổi theo */
  A.setProfile = (f, v) => {
    const p = store.get().profile;
    if (/^target\b/.test(f)) { const ex = f.split(':')[1] || A.targetField().exam, G = A.goalState; if (G && G.saved().exam === ex && String(G.get().goal) !== String(v)) G.set({ goal: G.fit(ex, v) }); (p.goals = p.goals || {})[ex] = { v: String(v), by: 'self' }; } else if (/^examDate\b/.test(f)) A.setExamDate(f.split(':')[1] || A.targetField().exam, v); else p[f] = v;
    store.save();
  };
  /* Đầu ra của chặng đang học trong một kỳ thi (khóa đang học), '' nếu chưa có khóa của kỳ thi đó. Học viên học dần A2, B1, B2 thì đề hợp chặng này lên trước */
  A.stageOf = (ex) => { const c = A.findCourse(A.myCourse()), own = (A.COURSES || []).filter((x) => x && x.owned && x.exam === ex); if (c && c.exam === ex) return String(c.target || ''); return own.length === 1 ? String(own[0].target || '') : ''; };
  /* Nhóm đề ở Luyện tập, Thi thử theo đầu ra (không theo khóa: khóa cùng đầu ra chung một nhóm). Chặng đang học đứng đầu, rồi mục tiêu của học viên, rồi các đầu ra đã mua, rồi từ thấp đến cao; chưa rõ mục tiêu thì đầu ra của khóa chính đứng đầu */
  A.testGroups = (list, ex) => {
    const by = {}, rest = [], TF = A.targetField(ex), mine = TF.set ? String(TF.val) : '', stage = A.stageOf(ex), main = String((A.findCourse(A.MAIN_COURSE) || {}).target || ''), ord = [...new Set((A.COURSES || []).filter((c) => c && c.exam === ex).map((c) => String(c.target || '')))];
    list.forEach((T) => { const c = A.findCourse(A.courseOfT(T)), t = c && c.target ? String(c.target) : ''; if (t) (by[t] = by[t] || []).push(T); else rest.push(T); });
    /* Chưa có khóa còn hạn: đề, nhóm đề làm được đứng trước đề đang khóa (23/12/2026) */
    const mo = A.examOn(ex) ? () => 1 : (T) => (A.guestCan(A.MOCKS.includes(T) ? 'm' : 'p', T.id) ? 1 : 0), coMo = (t) => (by[t].some(mo) ? 1 : 0); if (!A.examOn(ex)) Object.keys(by).forEach((t) => by[t].sort((a, b) => mo(b) - mo(a)));
    const own = (t) => (A.COURSES.some((c) => c && c.owned && c.exam === ex && String(c.target) === t) ? 1 : 0), w = (t) => (t === stage ? 3 : t === mine ? 2 : own(t) || (!mine && t === main ? 0.5 : 0));
    const out = Object.keys(by).sort((a, b) => coMo(b) - coMo(a) || w(b) - w(a) || ord.indexOf(a) - ord.indexOf(b)).map((t) => ({ id: t, title: A.uiTx('grpGoal', { kythi: ex, dich: t }), sub: t === mine || t === stage ? A.uiTx(t === mine ? 'grpMine' : 'grpNow') + ' · ' : '', list: by[t] }));
    return rest.length ? out.concat({ id: '_', title: A.uiTx('grpAll'), sub: '', list: rest }) : out;
  };
  /* Khóa đang học của học viên này: khóa chính (MAIN_COURSE) nếu đã mua, không thì khóa đã mua có bài học, rồi khóa đã mua đầu tiên; chưa mua khóa nào thì '' */
  A.choMoBai = (c) => A.startOf && A.startOf(c.exam) === c.id && A.sessionsOf(c.id).length < +c.sessions; /* chặng học viên đã chọn, chưa mở đủ bài */
  A.myCourse = () => A.nhoQuyen((nho) => { if (!nho.has(' dang hoc')) nho.set(' dang hoc', khoaDangHoc()); return nho.get(' dang hoc'); });
  const khoaDangHoc = () => {
    const own = (A.COURSES || []).filter((c) => c && c.owned); if (!own.length) return '';
    const live = own.filter((c) => A.courseAccess(c.id) === 'on'), pool = live.length ? live : own;
    const left = (c) => A.sessionsOf(c.id).some((s) => !A.sessionStats(s).done) || A.choMoBai(c); /* học hết bài đã mở mà chặng còn bài sắp mở: vẫn ở chặng này, không nhảy lên chặng khó hơn */
    /* Kỳ thi: theo buổi có làm bài gần nhất (chỉ mở xem thì không tính, A.lastWork), rồi kỳ thi của khóa chính. Trong một kỳ thi: chặng sớm nhất của lộ trình (A.goalLegs) còn buổi chưa xong,
       nên Trang chủ, Khóa học, Tiến độ, Lộ trình luôn nói cùng một buổi (22/12/2026) */
    const lx = (A.findCourse(A.lastWork()) || {}).exam, main = (A.findCourse(A.MAIN_COURSE) || {}).exam, EX = [...new Set([A.focusExam && A.focusExam(), lx, main].concat(pool.map((c) => c.exam)).filter(Boolean))].filter((e) => pool.some((c) => c.exam === e));
    const order = (e) => { const L = A.goalLegs(e).L.filter((c) => pool.includes(c)), goc = (c) => c.altOf || c.id, G = L.map(goc); return L.concat(pool.filter((c) => c.exam === e && !G.includes(goc(c)) /* học hết chặng thì không mời học lại chính chặng đó ở tốc độ khác (30/12/2026) */ && A.pathOf(e).indexOf(c.id) > A.pathOf(e).indexOf((L[0] || {}).altOf || (L[0] || {}).id))); };
    const m = EX.map((e) => order(e).find(left)).find(Boolean) || EX.map((e) => order(e).filter((c) => A.courseHasLessons(c)).pop()).find(Boolean) || pool.find((c) => A.courseHasLessons(c)) || pool[0];
    if (m.altOf && !A.courseHasLessons(m) && A.courseAccess(m.altOf) === 'on') return (A.startThay && A.startThay(m.altOf)) || m.altOf; /* khóa nhịp nhanh cũ chưa có bài: học chặng gốc */
    return m.id;
  };
  /* Khóa của buổi vừa làm bài gần nhất; chưa làm câu nào thì khóa của buổi vừa mở */
  /* Đang ở Khóa học, tab Tư vấn, bấm lại mục Khóa học trên thanh: về tab đầu (Mục tiêu của tôi) */
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('.side a, .tabbar a'); if (!a || !/khoa-hoc\/?$/.test(a.getAttribute('href') || '') || !A.loc || A.loc.hash !== A.url.courses()) return; const t = document.querySelector('[data-ctab="own"]'); if (t && A.COURSES.some((c) => c.owned)) t.click(); }, true);
  /* Mở bộ tư vấn từ khối trên cùng thì thêm một mục lịch sử: nút Quay lại (trình duyệt, điện thoại) đóng bộ tư vấn, về các khóa đang học */
  window.addEventListener('popstate', () => { if (A.loc && A.loc.hash === A.url.courses() && A.reroute && document.querySelector('#view [data-ctab]')) { const want = (history.state || {}).ctab === 'goal', on = !!document.querySelector('#view [data-ctab="own"]'); if (want !== on) A.reroute(); if (A._veDau) { A._veDau = 0; scrollTo(0, 0); setTimeout(() => scrollTo(0, 0), 60); } } }); /* _veDau: vừa nhận lộ trình, về đầu trang để thấy đúng thẻ khóa mới (trình duyệt tự trả chỗ cuộn cũ nên làm lại sau 60ms) */
  A.didSes = (id) => { const L = store.get().lessons[id] || {}; return !!L.done || Object.values(L.parts || {}).some(A.phanCoBai); };
  A.lastWork = () => {
    const st = store.get(), ls = st.lastLesson, of = (id) => (A.courseOfSession ? A.courseOfSession(id) : ''); if (!ls) return '';
    const on = A.didSes, D = Object.keys(st.lessons).filter((id) => (st.lessons[id] || {}).did && of(id)).sort((a, b) => st.lessons[b].did - st.lessons[a].did)[0];
    if (D) return of(D); /* mở lại một buổi đã học để xem (chưa làm thêm câu nào) thì không đổi kỳ thi (vòng chấm 7) */
    if (on(ls)) return of(ls);
    const k = Object.keys(st.lessons).filter((id) => (st.lessons[id] || {}).last && on(id)).sort((a, b) => st.lessons[b].last - st.lessons[a].last)[0]; return of(k || ls);
  };
  /* Gói đã mua ứng với một khóa: đúng mã, không thì gói của chặng gốc chưa có bài mà app đang cho học ở khóa này (mua ghi mã gốc, học ở tốc độ Nhanh). Cần hạn, tình trạng gói của một khóa thì hỏi hàm này, không tự so cid */
  /* Mua lẻ một chặng là mở luôn tốc độ tự học khác của chặng đó, kể cả khi chặng gốc đã có bài: người đang học tốc độ Nhanh không bị khóa lại (lớp có giáo viên thì học phí riêng) */
  const moTheoGoc = A.moTheoGoc = (x, cid) => { const c = A.findCourse(cid); return !!(c && x && !x.bundle && c.altOf === x.cid && !(A.curClass && A.curClass(c)) && A.courseHasLessons(c)); };
  /* Khóa c có trong các gói L không (bỏ gói mẫu): checkout.js gắn c.owned, admin › Học viên dùng chung */
  A.coKhoa = (c, L) => L.some((x) => (x.cid === c.id || (c.altOf === x.cid && A.startThay && (A.startThay(x.cid) === c.id || moTheoGoc(x, c.id)))) && !x.demo);
  A.goiCua = (cid, L) => { const I = L || goiTK(); return I.find((x) => x.cid === cid) || (A.startThay && I.find((x) => A.startThay(x.cid) === cid || moTheoGoc(x, cid))) || undefined; };
  /* A.nhoQuyen(f): f(nho) có thể cất thêm kết quả của lượt đó vào nho. Trong lúc f chạy (một lượt tính liền, không đổi gói) thì quyền của mỗi khóa chỉ tính một lần, xong là quên ngay. Lộ trình, Tư vấn hỏi quyền hàng chục nghìn lần, không nhớ thì trang đứng hơn 2 giây (30/12/2026) */
  let nhoQ = null; A.nhoQuyen = (f) => { if (nhoQ) return f(nhoQ); nhoQ = new Map(); try { return f(nhoQ); } finally { nhoQ = null; } };
  /* các gói của tài khoản, cũng chỉ tính một lần trong lượt đó (31/12/2026: máy yếu vẽ Lộ trình của người có nhiều khóa gần 2 giây) */
  const goiTK = () => { if (!A.account) return []; if (!nhoQ) return A.account().items; if (!nhoQ.has(' goi')) nhoQ.set(' goi', A.account().items); return nhoQ.get(' goi'); };
  A.courseAccess = (cid) => { if (!nhoQ) return quyenKhoa(cid); if (!nhoQ.has(cid)) nhoQ.set(cid, quyenKhoa(cid)); return nhoQ.get(cid); };
  const quyenKhoa = (cid) => { const it = A.goiCua(cid); if (it && it.left > 0) return 'on'; if (viaAlt(cid)) return 'on'; if (it) return 'exp'; const c = A.findCourse(cid); return c && c.owned ? 'on' : 'none'; };
  /* Có khóa nhịp nhanh cũ còn hạn (altOf) mà khóa đó chưa có bài trên app: mở chặng gốc để có bài học ngay, không để hạn trôi */
  const viaAlt = A.viaAlt = (cid) => goiTK().some((x) => { const g = x.left > 0 && (A.findCourse(x.cid) || {}).altOf; return g && (g === cid || (A.startThay && A.startThay(g) === cid)) /* chặng gốc chưa có bài thì mở tốc độ Nhanh của chặng đó */ && (!A.sessionsOf(x.cid).length || ['vstep-b1ct', 'vstep-b2ct'].includes(x.cid) || (A.curClass && A.curClass(A.findCourse(x.cid)))) /* VSTEP B1, B2 Cấp tốc từng bán riêng như lớp có giáo viên (tới 29/12/2026): người đã mua vẫn giữ quyền học chặng gốc như trước */; });
  /* Buổi có free = '1' (trình soạn › Thông tin buổi › Ai được học): mở cho mọi người, không cần mua khóa hay học theo thứ tự. Đang dùng cho 3 buổi mẫu TOEIC 450 */
  A.sesForAll = (sid) => { const c = A.courseOfSession ? A.courseOfSession(sid) : '', x = c && A.sessionsOf(c).find((y) => y.id === sid); return !!(x && +x.free); };
  A.sessionOpen = (cid, sid) => {
    if (A.sesForAll(sid) || A._demoSid === sid) return true; /* _demoSid: link câu mẫu (soan-noi.js) */
    if (A.auth && A.auth.trial) { /* Dùng thử như học viên: buổi học thử, buổi đã học trong dữ liệu mẫu và buổi kế tiếp mở; các buổi sau ổ khóa như khách */
      const L = A.sessionsOf(cid), i = L.findIndex((x) => x.id === sid); if (i < 0) return false; if (i < Math.max(0, A.rule('trialSes'))) return true;
      let cap = {}; try { cap = JSON.parse(localStorage.getItem('itts-cap~thu') || '{}') || {}; } catch (e) { cap = {}; } /* mốc chốt lúc mới vào (theo dữ liệu mẫu), học thêm không mở thêm buổi */
      if (cap[cid] == null) { let last = -1; L.forEach((x, j) => { const st = A.sessionStats(x); if (st.done || st.started) last = j; }); cap[cid] = last + 1; try { localStorage.setItem('itts-cap~thu', JSON.stringify(cap)); } catch (e) { /* bỏ qua */ } }
      return i <= cap[cid]; }
    if (A.PV || (A.adminMode && A.adminMode()) || A.courseAccess(cid) === 'on') return true;
    const i = A.sessionsOf(cid).findIndex((x) => x.id === sid); return i >= 0 && i < Math.max(0, A.rule('trialSes'));
  };
  /* Buổi chưa học được, buổi đang soạn viết bằng React: next/man/bai-hoc/ChuaMo.tsx */
  A.sesFree = (id) => { const st = store.get(); return !!st.unlockAll || !!(id && A._demoSid === id) || !!(id && (st.openSes || {})[id]) || A.sesForAll(id); };
  /* Nhãn Học trước (truoc: 1, khóa Cấp tốc): người ít thời gian đi thẳng qua các phần này. Phần có nhãn mở khi mọi phần có nhãn đứng trước đã đạt; đạt hết thì bài sau mở */
  A.truocMo = (s, pi) => { const N = s.parts.length, l = (store.get().lessons || {})[s.id] || {}, dat = (i) => A.resPts((l.parts || {})[i]) / s.parts[i].pages.length >= A.pass() - 1e-9; if (pi < N && !s.parts[pi].truoc) return false; let co = 0; for (let i = 0; i < pi; i++) if (s.parts[i].truoc) { co++; if (!dat(i)) return false; } return pi < N || co > 0; };
  A.sessionUnlocked = (i, S) => { S = S || A.VSTEP_SESSIONS; return !!store.get().unlockAll || i === 0 || !S[i - 1] || A.sesFree(S[i] && S[i].id) || A.sessionStats(S[i - 1]).done || A.sessionStats(S[i - 1]).pct >= A.pass() - 1e-9 || A.truocMo(S[i - 1], S[i - 1].parts.length); }; /* buổi trước đã học xong thì buổi này mở, kể cả chưa đạt mốc: không vừa ghi "Đã học xong" vừa nhắc học xong buổi đó, và Trang chủ không kẹt ở buổi cũ */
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
    const map = (q) => A.qt && (A.qt.EXT[q.kind] || {}).skill ? A.qt.EXT[q.kind].skill : q.kind === 'speak' || q.kind === 'ar' ? 'speaking' : q.kind === 'write' ? 'writing' : q.audio || q.kind === 'dialogue' ? 'listening' : 'reading';
    A.VSTEP_SESSIONS.forEach((s) => {
      const L = store.get().lessons[s.id] || {}, parts = L.parts || {};
      s.parts.forEach((p, pi) => p.pages.forEach((q, gi) => {
        const k = map(q); out[k][1]++;
        out[k][0] += A.ptOf(A.bestRes(parts[pi])[gi], A.bestPt(parts[pi])[gi]);
      }));
    });
    store.get().tests.forEach((t) => { if (out[t.skill] && t.score10 != null) { out[t.skill][0] += t.score10 / 10 * 5; out[t.skill][1] += 5; } });
    return out;
  };


  /* Buổi đang học = buổi sớm nhất chưa xong của khóa. Mở xem trước buổi sau không làm đổi (22/12/2026). Học xong hết thì trả buổi cuối */
  const nextSession = A.nextSession = (cid) => { const S = A.sessionsOf(cid); return S.find((s) => !A.sessionStats(s).done) || S[S.length - 1]; };
  /* Đầu Trang chủ theo từng học viên: khóa đang học có bài trên app (học tiếp), khóa đã mua nhưng bài đang soạn, hay chưa mua khóa nào (học thử buổi đầu khóa chính) */
  /* Chưa mua: chặng học viên đang nhắm tới, theo thứ tự đơn đang chờ xác nhận, câu trả lời tư vấn, buổi học thử đang làm dở. { cid, ex, dau, wk, pend }; {} là chưa biết gì, app không tự gán (vòng chấm 2, 23/12/2026) */
  A.planned = () => {
    const w = A.ordSaid ? A.ordSaid() : null, S = A.goalState ? A.goalState.saved() : {}, ok = (id) => { const c = A.findCourse(id); return !!c && A.courseHasLessons(c); }, from = (ex) => (A.startFrom ? A.startFrom(ex) : '');
    const K = S.tk || {}, said = !!S.tested || !!(K.goal && K.now); /* mở trang chọn lộ trình xem rồi ra thì máy có lưu mức gợi sẵn, không tính là đã trả lời */
    let ex = '', cid = '';
    if (w && (w.cids || []).length) { ex = (A.findCourse(w.cids[0]) || {}).exam || ''; const f = from(ex); cid = w.cids.includes(f) ? f : w.cids[0]; }
    else if (said && S.exam && S.goal && from(S.exam)) { ex = S.exam; cid = from(ex); }
    else { const l = A.lastWork(); if (l && A.didSes(store.get().lastLesson)) { cid = l; ex = (A.findCourse(l) || {}).exam; } }
    if (!cid || !ok(cid)) return w ? { pend: w } : {};
    const N = A.moNeed ? A.moNeed(ex) : null;
    return { cid, ex, pend: w, dau: said && S.exam === ex ? S.goal || '' : '', wk: N && said && S.exam === ex ? N.nw : 0 };
  };
  A.heroCta = () => {
    const U = (k, v) => String((A.UI_TEXT || {})[k] || '').replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m)).replace(/[.\s]+$/, '');
    const gx = store.get().gExam, my = A.myCourse(), PL = my || (A.auth && A.auth.guest) ? null : A.planned(), c = A.findCourse(my || (PL && PL.cid) || (A.trialCourse && A.examList().includes(gx) ? A.trialCourse(gx).id : A.MAIN_COURSE)), /* chưa mua: khóa học thử theo kỳ thi đã chọn lúc là khách */ has = c && A.courseHasLessons(c), ns = has ? nextSession(c.id) : null, kh = c ? A.courseName(c) : '';
    const sesCard = (s, small) => { const st = A.sessionStats(s); return { s, small, pct: st.prog, started: st.started }; };
    if (my && A.courseAccess(my) === 'exp') return { note: U('heroExp', { khoa: kh }), href: A.url.course(c.id), btn: U('heroExpBtn'), c, renew: my, small: U('sideMineC'), soon: 1, side: U('heroExpBtn') };
    /* Học xong hết các buổi đang có: không mời "Học tiếp" buổi cuối nữa */
    if (my && ns && A.sessionStats(ns).done) { const more = A.courseDoneN(c) < A.courseTotalN(c), mk = !more && (A.MOCKS || []).some((t) => A.examOf(t) === c.exam); const cho = more && A.hocCho ? A.hocCho(c) : null; if (cho) return { note: U('heroWait', { khoa: kh }), href: A.url.course(cho.id), btn: U('sesSoonAltGo', cho), c, small: U('sideMineC'), soon: 1, side: U('heroWaitSide') }; return { note: U(more ? 'heroWait' : 'heroDone', { khoa: kh }), href: mk ? A.url.khoThi(c.exam) : A.url.course(c.id), btn: U(mk ? 'heroDoneBtn' : 'heroWaitBtn'), c, small: U('sideMineC'), soon: 1, side: U(more ? 'heroWaitSide' : 'heroDoneSide') }; }
    if (my && ns) return Object.assign(sesCard(ns, U('sideMine')), { note: U('heroMine', { khoa: kh }), href: A.url.lesson(ns.id), btn: `${A.sessionStats(ns).started ? 'Học tiếp' : 'Bắt đầu'} Bài ${ns.no}`, c, mine: 1 });
    if (my) return { note: U('heroSoon', { khoa: kh }), href: A.url.course(c.id), btn: U('heroSoonBtn'), c, small: U('sideMineC'), soon: 1, side: U('heroSoonSide') };
    /* Chưa mua khóa nào: học thử các buổi đầu (RULES.trialSes) của khóa chính; học thử xong thì mời chọn khóa */
    const S = has ? A.sessionsOf(c.id) : [], trial = S.slice(0, Math.max(0, A.rule('trialSes')));
    const t1 = trial.find((s) => !A.sessionStats(s).done);
    /* Tài khoản chưa chọn mục tiêu: không tự gán chặng, mời chọn trước. Không kèm nút học thử (31/12/2026: không cắt luồng tư vấn) */
    if (PL && !PL.cid && !PL.pend) return { note: U('heroNoCourse'), href: A.url.goal ? A.url.goal(c ? c.exam : A.startExam()) : A.url.courses(), btn: U('heroPickBtn'), none: 1, pick: 1 };
    if (PL && PL.pend && !t1) return { note: U('heroPendDone'), href: A.url.practice(), btn: U('hzPrac'), c, none: 1, pick: 1 };
    if (PL && t1) { const leg = A.changTen(c); return Object.assign(sesCard(t1, U('heroNoneSide')), { note: U(PL.pend ? 'heroPend' : PL.dau ? 'heroPlan' : 'heroTry', { chang: leg, kythi: c.exam, dau: PL.dau, tuan: PL.wk }), href: A.url.lesson(t1.id), btn: U('heroNoneBtn', { n: t1.no }), c, none: 1, alt: PL.pend || !A.url.goal ? null : { href: A.url.goal(c.exam), btn: U(PL.dau ? 'gxHomeBuy' : 'heroPickBtn') } }); }
    if (t1) return Object.assign(sesCard(t1, U('heroNoneSide')), { note: U('heroNone', { khoa: kh }), href: A.url.lesson(t1.id), btn: U('heroNoneBtn', { n: t1.no }), c, none: 1 });
    return { note: U(trial.length ? 'heroTrialDone' : 'heroNoCourse'), href: A.url.goal ? A.url.goal(c ? c.exam : A.startExam()) : A.url.courses(), btn: U('heroPickBtn'), none: 1 };
  };

  /* ---------- Trang chủ của khách (chưa đăng nhập, src/js/auth.js; anh 18/12/2026) ----------
     Khách chỉ thấy: Bạn thi gì? (VSTEP / APTIS / Chưa rõ), học thử Buổi 1 của khóa hợp kỳ thi (Chưa rõ: làm một đề thi thử để biết bậc),
     các gói của kỳ thi đó (bấm là sang trang thanh toán, thanh toán thì phải đăng nhập), lối Đăng nhập cho người đã có tài khoản.
     Chữ sửa ở admin › Chữ trên app (khóa g*, login*). Số bài thử: admin › Cài đặt › Quy tắc học (guestPractice, guestMocks). */
  const GX = () => A.examList(); let kyDone = false;
  /* Kỳ thi của khách: đã chọn thì giữ; chưa chọn thì lấy theo link (?ky=aptis, web giới thiệu trang APTIS), không có thì VSTEP (khóa chính)
     để người lướt thấy ngay nút học thử và giá, không gặp trang trống (người duyệt, chuyên gia 18/12/2026) */
  /* Khách tự chọn kỳ thi (hoặc vào từ link có ?ky): ghi thêm gExPick, để biết khác với VSTEP do app đặt sẵn. A.guestPicked(): '' khi khách chưa chọn */
  A.setGuestExam = (e) => { const st = store.get(); st.gExam = e; st.gExPick = e === '?' ? 0 : 1; store.save(); };
  A.guestPicked = () => { const st = store.get(), e = st.gExam; A.guestExam(); return GX().includes(st.gExam) && (st.gExPick || (e && e !== 'VSTEP')) ? st.gExam : ''; };
  A.guestExam = () => {
    /* Link có ?ky (web giới thiệu mở app từ trang kỳ thi, landing) thì theo link, một lần mỗi lần mở trang; sau đó khách tự bấm đổi thì giữ lựa chọn của khách (thread web 18/12/2026) */
    const st = store.get(); let e = st.gExam;
    if (!kyDone) { kyDone = true; const q = String(new URLSearchParams(A.loc.vao).get('ky') || '').toUpperCase(); if (GX().includes(q) && q !== e) { e = q; A.setGuestExam(e); } }
    if (!(GX().includes(e) || e === '?')) { e = 'VSTEP'; st.gExam = e; store.save(); }
    return e;
  };
  /* Kỳ thi mở sẵn ở Luyện tập, Thi thử: khóa đang học; chưa mua khóa nào (khách hay tài khoản mới) thì theo kỳ thi đã chọn ở Trang chủ khách
     (rà 18/12/2026: khách chọn APTIS mà Luyện tập vẫn mở VSTEP) */
  A.startExam = () => { const my = A.myCourse(), c = A.findCourse(my || A.MAIN_COURSE), g = A.auth && A.auth.guest ? A.guestExam() : store.get().gExam; return !my && GX().includes(g) ? g : (c && c.exam) || 'VSTEP'; };
  /* Kỳ thi đang xem ở Luyện tập, Thi thử, Tiến độ: chọn một lần, sang trang kia vẫn giữ (theo tab trình duyệt) */
  A.pickExam = (ex) => { if (ex) sessionStorage.setItem('itts-ex', ex); const v = sessionStorage.getItem('itts-ex'); return v && A.examList().includes(v) ? v : A.startExam(); };
  /* Khóa học thử của kỳ thi: khóa chính (B1) nếu có bài, không thì khóa đầu tiên có bài trong lộ trình */
  A.trialCourse = (exam) => { const P = (A.pathOf ? A.pathOf(exam) : []).map((id) => A.findCourse((A.startThay && A.startThay(id)) || id) /* chặng gốc chưa có bài thì học thử ở tốc độ đã có bài */).filter((c) => c && A.courseHasLessons(c)); return (exam === 'VSTEP' && A.findCourse(A.MAIN_COURSE)) || P.find((c) => /-b1(ft)?$/.test(c.id)) || P[0] || (exam && A.pathOf ? A.findCourse(A.pathOf(exam)[0]) : null) || A.findCourse(A.MAIN_COURSE); };
  /* ---------- Trang chủ ---------- */
  /* Dòng Mentor ở Trang chủ (anh chọn 18/12/2026, chuyên gia điện thoại: tab Mentor + dòng ở Trang chủ; người duyệt 22/12/2026): tài khoản đã đăng nhập.
     A.homeMentorState() trả { k (mã trạng thái), top (đặt ngay dưới lời chào), t, sub, on } hoặc null:
     - Có gói dùng được: "đang trực" chỉ khi Mentor đang trong ca VÀ còn nhận người mới (nowSlot, late như trang Hỏi Mentor); chỉ còn ngày quà
       thì không hứa nhắn câu hỏi (ngày quà chỉ để gặp Zoom). Đang trực thì đặt trên cùng, còn lại đặt dưới Lộ trình hôm nay.
     - Mentor tháng chưa bắt đầu (chưa có gói dùng được): không hiện, vì ô Thời hạn đã có nút Bắt đầu Mentor.
     - Gói Mentor đã hết: báo hết hạn, bấm xem gói mới. Chưa từng có gói: số câu hỏi thử (tài khoản chưa mua khóa có ô này ở khối
       "Tài khoản của bạn đang có" nên không lặp). Chữ: admin › Chữ trên app (hmM*). Tắt phòng Mentor (MENTOR_ROOM.on = false) thì ẩn.
     Trạng thái đổi khi đang mở trang (ca trực mở, đóng, quay lại tab): vẽ lại Trang chủ (useTrucMentor ở next/man/trang-chu/TrangChu.tsx). */
  A.homeMentorState = (owns) => {
    if ((A.auth && A.auth.guest) || !A.mentor || !A.mq || (A.MENTOR_ROOM && A.MENTOR_ROOM.on === false)) return null;
    const U = (k, d) => String((A.UI_TEXT || {})[k] || d), M = A.mentor(), R = A.mq.right(), has = !!R.ok;
    const AK = ((A.mq.read() || {}).asks || []).filter((a) => a.me), moi = AK.filter((a) => a.status === 'ans' && !a.seen).length, tre = AK.some((a) => A.mq.askLate && A.mq.askLate(a));
    if (moi) return { k: 'ans' + moi, top: true, on: true, t: U('hmMAnsT', 'Mentor đã trả lời bạn'), sub: U('hmMAnsS', '{n} câu trả lời mới, bấm để đọc').replace('{n}', moi) };
    if (tre) return { k: 'late', top: true, on: false, t: U('hmMLateT', 'Mentor trả lời trễ'), sub: U('hmMLateS', 'Bạn bấm vào để nhắn trung tâm nhắc giúp nhé') };
    if (has) {
      const on = !!A.mq.nowSlot() && !A.mq.late(''), gift = !!R.gift;
      if (on) return { k: 'on' + (gift ? 'g' : ''), top: true, on, t: U('hmMOnT', 'Có phòng Mentor đang mở'), sub: gift ? U('hmMOnGift', 'Vào hàng chờ để gọi video với Mentor. Hôm nào gọi thì trừ một ngày bạn đang có') : U('hmMOn', 'Vào hàng chờ để gọi video với Mentor, hoặc nhắn câu hỏi') };
      /* Học viên chỉ cần biết lúc này có phòng nào mở không (anh 24/12/2026): không ghi giờ trực, giờ mở lại */
      const msg = gift ? '' : ' ' + U('hmMText', 'Bạn vẫn nhắn câu hỏi được.');
      const chua = !!(A.mq.loading && A.mq.loading()); /* chưa hỏi được máy chủ: không nói Mentor chưa vào phòng */
      const sub = chua ? (gift ? A.mq.tx('loading') : U('hmMText', 'Bạn vẫn nhắn câu hỏi được.')) : A.mq.nowSlot() ? U('hmMWait', 'Phòng Mentor hiện chưa nhận thêm người. Bấm để xem hàng chờ.') : U('hmMNot', 'Chưa có phòng Mentor nào mở.') + msg;
      return { k: 'off' + (chua ? 'w' : '') + (gift ? 'g' : '') + (A.mq.nowSlot() ? 'h' : ''), top: false, on, t: U('hmMT', 'Hỏi Mentor'), sub };
    }
    /* Còn ngày Mentor mà gói app hết hạn: ngày vẫn còn đó, gia hạn app là dùng tiếp (28/12/2026) */
    if (R.cho) return { k: 'cho', top: false, on: false, t: A.mq.tx('hanTitle', { n: R.left }), sub: A.mq.tx(A.units().length ? 'hanBtn' : 'hanText0') };
    if (M.pend) return null;
    /* Chỉ báo "gói đã hết" cho người từng mua gói Mentor (không tính ngày quà Trọn bộ) */
    if (M.unl || (M.buys || []).some((x) => !A.mentorGift || !A.mentorGift(x))) return { k: 'exp', top: false, on: false, t: U('hmMExpT', 'Gói Mentor đã hết'), sub: U('hmMExp', 'Nếu cần hỏi tiếp, bạn xem các gói Mentor nhé') };
    if (!owns) return null;
    const f = A.mq.freeLeft ? A.mq.freeLeft() : 0;
    return { k: 'free' + (f ? 1 : 0), top: false, on: false, t: U('hmMT', 'Hỏi Mentor'), sub: f ? U('hmMFree', 'Bạn được hỏi thử {n} câu miễn phí').replace('{n}', f) : U('hmMNone', 'Bạn có thể hỏi bài và nhờ Mentor chữa bài Viết, Nói. Xem các gói Mentor') };
  };
  A.homeMentor = (S) => !S ? '' : `<a class="card gt-s hm-m [&_b]:inline-flex [&_b]:items-center [&_b]:gap-2" href="${A.url.mentor()}" data-tour-at="home-mentor" data-k="${S.k}"><span class="gt-s-ic" style="--mi:${A.mauMuc('mentor') || 'var(--org)'}">${A.icon.mentor(20)}</span><span><b>${A.esc(S.t)}${S.on ? '<i class="w-2.25 h-2.25 rounded-[50%] bg-[color:var(--grn,#16a34a)] flex-none" aria-hidden="true"></i>' : ''}</b><small>${A.esc(S.sub)}</small></span>${A.icon.next(16)}</a>`;
  /* Trang chủ của khách; trang chủ người đã đăng nhập: next/man/trang-chu/TrangChu.tsx */
  A.homeGuest = () => (A.goalState && A.goalState.on() ? A.views.guestFind() : A.views.tryHub()); /* admin tắt Trang chọn lộ trình: Trang chủ khách là trang Học thử */
  /* Đã học mấy buổi trên tổng số buổi: MỘT cách tính cho mọi màn, nên số % luôn khớp dòng "Đã học n/tổng buổi". % câu đúng nằm ở từng buổi, không trộn vào đây */
  A.courseDoneN = (c) => (A.courseHasLessons(c) ? A.sessionsOf(c.id).filter((s) => A.sessionStats(s).done).length : 0);
  A.courseTotalN = (c) => Math.max(+c.sessions || 0, A.sessionsOf(c.id).length);
  A.courseProgress = (c) => { const t = A.courseTotalN(c); return t ? Math.round(A.courseDoneN(c) / t * 100) : 0; };
  /* Các chặng tính vào mục tiêu của một kỳ thi: khóa đã mua còn hạn, từ thấp tới đầu ra học viên chọn (chọn B1 mà đã mua cả B2 thì dừng ở B1; học xong B1 rồi thì tính tiếp chặng sau).
     Trang Khóa học và Lộ trình đến ngày thi cùng gọi hàm này nên số buổi luôn khớp. Khóa nhịp nhanh (altOf) trùng chặng đã có thì không cộng đôi. goal: đầu ra để ghi trên màn */
  A.goalLegs = (ex) => A.nhoQuyen(() => cacChang(ex));
  const cacChang = (ex) => {
    const did = (c) => A.sessionsOf(c.id).some((s) => A.didSes(s.id));
    const own = A.COURSES.filter((c) => c.owned && c.exam === ex), on = own.filter((c) => A.courseAccess(c.id) === 'on'), P = A.pathOf ? A.pathOf(ex) : [], rk = (c) => { const i = P.indexOf(c.id); return i >= 0 ? i : c.altOf && P.includes(c.altOf) ? P.indexOf(c.altOf) + 0.5 : 99; };
    /* Mỗi chặng tính đúng một chương trình: tốc độ học viên đang theo, rồi cùng tốc độ với chặng đang theo, rồi chặng gốc; chặng chưa có bài nào thì lấy tốc độ đã có bài (28/12/2026) */
    const s1 = A.startOf ? A.startOf(ex) : '', sp1 = s1 ? A.speedOf(A.findCourse(s1)) : 'mid', goc = (c) => (P.includes(c.altOf) ? c.altOf : c.id), O = (on.length ? on : own).sort((a, b) => rk(a) - rk(b));
    const lw = A.lastWork ? A.lastWork() : '', le = goiTK().filter((x) => !x.bundle && x.left > 0).map((x) => x.cid);
    const L = [...new Set(O.map(goc))].map((g) => { const N = O.filter((c) => goc(c) === g), co = N.filter((c) => A.courseHasLessons(c)), T = co.length ? co : N; return T.find((c) => c.id === s1) || (s1 && sp1 === 'mid' && N.find((c) => c.id === g)) /* đang theo Bình thường: chặng sau cũng Bình thường, kể cả khi chưa mở bài, để tổng số bài khớp Tư vấn */ || T.find((c) => sp1 !== 'mid' && A.speedOf(c) === sp1) || T.find((c) => c.id === g) || T.find((c) => c.id === lw) || T.find((c) => le.includes(c.id)) || T.find((c) => A.speedOf(c) === 'fast') || T[0]; }); /* chưa chọn tốc độ: theo tốc độ vừa học, tốc độ đã mua riêng, rồi Nhanh; Cấp tốc chỉ khi học viên tự chọn (29/12/2026) */
    { const s0 = (A.startOf ? A.startOf(ex) : '') || (L.length > 1 && !did(L[0]) ? (L.find(did) || {}).id : '') /* chưa chọn chặng bắt đầu, đã làm bài ở chặng trên mà chưa động tới chặng dưới: tính từ chặng đang học */, i0 = L.findIndex((c) => c.id === s0); if (i0 > 0) L.splice(0, i0); } /* chặng thấp hơn chỗ bắt đầu: vẫn mở được, không tính vào lộ trình */
    const g = String((A.targetField ? A.targetField(ex).val : '') || ''), k = L.findIndex((c) => String(c.target) === g), cut = k < 0 ? L : L.slice(0, k + 1);
    const met = k >= 0 && k < L.length - 1 && cut.every((c) => A.courseHasLessons(c) && A.courseDoneN(c) >= A.courseTotalN(c));
    return { L: met ? L : cut, goal: met ? String(L[L.length - 1].target) : g || String((L[L.length - 1] || {}).target || '') };
  };
  A.courseDoneTx = (c) => String((A.UI_TEXT || {}).ownedDone || 'Đã học {n}/{tong} bài').replace('{n}', A.courseDoneN(c)).replace('{tong}', A.courseTotalN(c));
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
  A.planPrice = (c) => { if (c && A.monthsOn && A.monthsOn()) { const M = A.monthPlan(1, c.exam); return M && M.price ? `<b>${A.money(M.price)}<span class="pr-per"> ${esc((A.UI_TEXT || {}).moOne || 'cho 1 tháng')}</span></b>` : ''; } /* vòng chấm 2: "Từ … mỗi tháng" sai khi gói dài hơn rẻ hơn mỗi tháng; nói đúng giá 1 tháng */ /* bán theo tháng: giá 1 tháng của lộ trình, mua nhiều tháng rẻ hơn */
    const P = A.coursePlans(c && c.exam); if (!P.length) return '';
    /* Dòng nhắc Trọn bộ: khóa này còn có trong Trọn bộ cả lộ trình kỳ thi (giá đã trừ phần học viên đã trả nếu là nâng cấp) */
    const B = c && A.bundlePlans().find((p) => !p.mentorMonths), Q = B && A.pathOf(c.exam).length > 1 && A.pathOf(c.exam).includes(c.id) && A.bundleQuote(B, c.exam); /* khóa ngoài lộ trình (vd B1 Cấp tốc) không thuộc Trọn bộ: không nhắc Trọn bộ (người duyệt 18/12/2026) */
    const tb = Q && !Q.has ? `<div class="pr-old pr-tb font-semibold text-acI">${Q.from.length ? 'Nâng lên' : 'hoặc'} Trọn bộ ${Q.path.length} khóa ${esc(c.exam)}: ${A.money(Q.price)}</div>` : '';
    const it0 = c && A.account && A.goiCua(c.id), EP = A.earlyPrice(P[0], !!(it0 && (it0.left > 0 || it0.bundle))); /* cùng quy tắc với A.orderCalc: khóa lẻ hết hạn được giá Early bird, gia hạn khóa còn hạn / Trọn bộ giữ giá thường */ if (EP != null) { const E = A.early(); return `<b><s>${A.money(P[0].price)}</s>${A.money(EP)}<span class="pr-per"> ${esc(A.perLe(P[0].months))}</span></b><div class="pr-old pr-offer text-redI font-semibold items-center">${icon.sparkle(13)} ${esc(E.label)}: Khóa lẻ ${A.money(EP)}</div>${leOr(P.slice(1))}${tb}${A.upCountdown(E.end)}`; }
    const [a, ...r] = P; return `<b>${A.money(a.price)}<span class="pr-per"> ${esc(A.perLe(a.months))}</span></b>${leOr(r)}${tb}`; };
  /* Thời lượng một buổi tự học: trung bình thời lượng các buổi đã soạn của khóa, chưa có thì 45 phút (mức chuẩn của một buổi handout) */
  A.lessonMins = (c) => { const id = c && typeof c === 'object' ? c.id : c; /* nhận cả mã khóa (website đồng bộ gọi bằng mã) */ const L = (A.sessionsOf ? A.sessionsOf(id) : []).filter((s) => s.mins); return L.length ? Math.round(L.reduce((t, s) => t + s.mins, 0) / L.length / 5) * 5 : 45; };
  /* Thời lượng một buổi để hiện cho học viên: khóa có c.mins (theo chính sách khóa của sale, vd 120 = 2 giờ/buổi, sửa ở admin › Thông tin khóa) thì dùng số đó;
     không thấp hơn số giờ một buổi của công thức tư vấn.
     SỐ GIỜ MỘT NGUỒN (vòng 3, 23/12/2026): tư vấn tính mỗi buổi GOAL.hoursPerSession giờ (học trên app + ôn, làm bài tập). Mọi màn nói số phút của phần, buổi, chặng đọc từ
     bốn hàm dưới đây: A.HBM (phút một buổi), A.partMins (phút từng phần), A.sesOwnMins (phút của một buổi), A.sesMins (một buổi của chặng). Buổi dài buổi ngắn vẫn khác nhau,
     nhưng cộng cả chặng thì đúng bằng số buổi × số giờ một buổi như tư vấn. A.lessonMins giữ nghĩa cũ: riêng phần bài soạn trên app. Kiểm: scripts/so-gio-test.js */
  /* Khóa có tổng số giờ thiết kế riêng (hours, vd APTIS A1 → A2 bình thường 36 bài × 3 giờ) thì chia đều cho số bài, như sesH ở goal-calc.js */
  A.HBM = (c) => { const x = c && typeof c === 'object' ? c : c && A.findCourse(c); return (x && +x.hours > 0 && +x.sessions > 0 ? +x.hours / +x.sessions : +(A.GOAL || {}).hoursPerSession || 2) * 60; };
  const pSum = (s) => { const M = (s.parts || []).map((p) => +p.mins || 0); return M.length && M.every((m) => m > 0) ? M.reduce((a, b) => a + b, 0) : 0; }, SCL = {};
  A.partScale = (cid) => { const c = SCL[cid], now = Date.now(); if (c && now - c.at < 500) return c.k; const H = A.HBM(cid), L = A.sessionsOf(cid).map(pSum).filter(Boolean), t = L.reduce((a, b) => a + b, 0), k = t ? L.length * H / t : 1; SCL[cid] = { at: now, k, du: t > 0 && Math.min(...L) >= H * .98 }; return k; };
  /* Khóa mà bài nào cũng đủ khung (APTIS, VSTEP Nhanh: 180, 240, 300 phút) thì từng bài tính đúng bằng khung; bài OLMS dài hơn khung co lại, không kéo bài khác ngắn theo */
  A.partMins = (s) => { const t = pSum(s); if (!t) return null; const cid = A.courseOfSession(s.id), k0 = A.partScale(cid), k = SCL[cid].du ? A.HBM(cid) / t : k0; return s.parts.map((p) => p.mins * k); };
  A.sesOwnMins = (s) => { const M = A.partMins(s); return M ? Math.max(5, Math.round(M.reduce((a, b) => a + b, 0) / 5) * 5) : A.HBM(A.courseOfSession(s.id)); };
  A.sesMins = (c) => { const x = c && typeof c === 'object' ? c : A.findCourse(c); return Math.max((x && +x.mins) || 0, A.HBM(x)); };
  /* Số phần của mỗi buổi, lấy từ bài thật (câu giới thiệu ở trang chặng) */
  A.partsTx = (c) => { const N = A.sessionsOf(c.id).map((s) => (s.parts || []).length).filter(Boolean); if (!N.length) return ''; const a = Math.min(...N), b = Math.max(...N); return a === b ? String(a) : A.uiTx('partRange', { a, b }); };
  A.sesLen = (c, cap) => { const x = c && typeof c === 'object' ? c : A.findCourse(c), m = A.sesMins(x || c), t = m >= 60 && m % 60 === 0 ? m / 60 + ' giờ' : m + ' phút', s = t; return cap ? s[0].toUpperCase() + s.slice(1) : s; };
  /* ---------- Danh sách khóa học ----------
     Anh 22/12/2026: bỏ hết các kiểu sơ đồ (A bảng lộ trình, D chọn theo mục tiêu ở tab kỳ thi, E bản đồ tuyến) và thanh "Xem thử kiểu trang".
     Trang Khóa học chỉ còn: Đã sở hữu (khi có khóa) + Theo mục tiêu (next/man/tu-van), dưới cùng là danh sách gọn từng khóa để xem thông tin. */
  const T_ = (k, d) => A.uiRaw(k) || d;
  /* Tour: chỗ chỉ nằm ở tab khác của trang Khóa học (khóa đã có ở tab Đã sở hữu, bộ câu hỏi ở tab Theo mục tiêu) thì bấm lần lượt các tab tới khi thấy */
  A.tourReveal = (at) => {
    const vis = () => [...document.querySelectorAll(`[data-tour-at="${at}"]`)].some((e) => e.getClientRects().length);
    if (vis()) return; /* mỗi lần bấm là vẽ lại trang: tìm lại nút theo mã tab, nút cũ đã bị thay */
    A._ctabQuiet = true; /* tour tự chuyển: không thêm, không lùi mục lịch sử */ try { for (const t of ['goal', 'own']) { const b = document.querySelector(`[data-ctab="${t}"]`); if (b) b.click(); if (vis()) return; } } finally { A._ctabQuiet = false; }
  };
  /* Vừa nhận khóa: nút Vào học luôn mở tab Mục tiêu của tôi */
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-gomine]')) try { sessionStorage.removeItem('itts-courses-tab'); } catch (x) { /* bỏ qua */ } }, true);
  /* Nút phụ "Mua N tháng · giá" cho người đã tư vấn: số tháng của lộ trình (A.moNeed), giá đúng như trang thanh toán (A.orderCalc). Chưa tư vấn thì không có nút */
  A.buyMoBtn = (c, cls) => { const W = c && A.ordFor ? A.ordFor(c.exam) : null; if (W) return `<button type="button" class="btn ${cls || 'b-o'}" data-ordwait="${esc(W.oid)}">${esc(A.uiTx('ordSee'))}</button>`; /* đơn của kỳ thi này đã báo chuyển khoản: không mời mua lại */ const N = c && A.monthsOn && A.monthsOn() && A.moNeed ? A.moNeed(c.exam) : null, m = A.moSug(N); if (!m || !A.orderCalc) return ''; const x = (A.orderCalc({ items: [{ cid: c.id, plan: 'mo:' + m }] }).lines || [])[0]; return x ? `<button type="button" class="btn ${cls || 'b-o'}" data-checkout="${esc(c.id)}" data-plan="mo:${m}">${(A.muaOn() ? '' : icon.chat(16) + ' ')}${esc(A.uiTx('buyMo', { thang: m, gia: A.money(x.price) }))}</button>` : ''; };
  /* Câu hỏi trên thanh tư vấn của người đã có khóa: mời đích kế tiếp của kỳ thi đang học. Trả { q, ex, goal, up } để bộ tư vấn mở sẵn đúng đích đó (goal '' = để học viên tự chọn).
     Mua là học được mọi đầu ra của VSTEP và APTIS nên câu hỏi chỉ mời đổi mục tiêu; TOEIC bán riêng nên không tự mời người chưa có. Khóa hết hạn thì hỏi học tiếp */
  A.goalAsk = () => {
    const c = A.findCourse(A.myCourse()); if (!c || !A.goalState || !A.goalState.on()) return null;
    const ex = c.exam, lv = (e) => A.goalState.goals(e).map((x) => String(x[0])), L = lv(ex), GL = A.goalLegs(ex), i = L.indexOf(A.goalState.fit(ex, GL.goal)), diem = (e) => !!((A.EXAMS || {})[e] || {}).scored, nhieu = A.studyExams().length > 1, ten = (e, g) => (diem(e) || nhieu ? e + ' ' + g : g); /* đang học từ 2 kỳ thi thì ghi rõ "VSTEP B2" */
    const other = { q: T_('goalAskAny', 'Bạn có muốn đổi mục tiêu không?'), ex, goal: L[i] || '' }; /* mở form ở đúng đích đang học */
    if (A.COURSES.some((x) => x.exam === ex && x.owned) && !A.COURSES.some((x) => x.exam === ex && x.owned && A.courseAccess(x.id) === 'on')) return Object.assign(other, { sub: 1 }); /* hết hạn: Gia hạn trên thẻ khóa là việc chính, đổi mục tiêu là việc phụ */
    if (A.startNeed && A.startNeed(ex)) return other; /* còn chưa chọn chặng bắt đầu */
    const tot = GL.L.reduce((t, x) => t + (A.courseTotalN(x) || 0), 0), pc = tot ? GL.L.reduce((t, x) => t + Math.min(A.courseDoneN(x) || 0, A.courseTotalN(x) || 0), 0) / tot * 100 : 0; /* mới học thì chưa mời lên mức cao hơn (GOAL.askUpPct) */
    if (i >= 0 && i < L.length - 1) return pc < (+(A.GOAL || {}).askUpPct || 0) ? other : { q: String(T_('goalAskUp', 'Bạn có muốn học tiếp lên {daura} không?')).replace('{daura}', ten(ex, L[i + 1])), ex, goal: L[i + 1], up: 1 };
    /* Đích cao nhất: học xong rồi mới mời kỳ thi khác, ưu tiên kỳ thi đang có quyền học; còn đang học dở thì chỉ hỏi có đổi mục tiêu không */
    if (!GL.L.length || !GL.L.every((x) => A.courseTotalN(x) && A.courseDoneN(x) >= A.courseTotalN(x))) return other;
    const co = (e) => A.COURSES.some((x) => x.exam === e && x.owned && A.courseAccess(x.id) === 'on'), done = (e) => { const G2 = A.goalLegs(e).L; return G2.length && G2.every((x) => A.courseTotalN(x) && A.courseDoneN(x) >= A.courseTotalN(x)); };
    const e2 = A.examList().filter((e) => e !== ex && lv(e).length && (co(e) || A.packSame(e, ex)) && !(co(e) && done(e))).sort((a, b) => co(b) - co(a))[0]; if (!e2) return other;
    return { q: String(T_('goalAskEx', 'Bạn có muốn thi thêm {kythi} không?')).replace('{kythi}', e2), ex: e2, goal: A.targetField(e2).mine ? A.goalState.fit(e2, A.targetField(e2).mine) : '' };
  };
  /* Khóa có ghi cố định thời lượng buổi (vd 2 giờ theo chính sách khóa) thì thẻ buổi không ghi số phút của phần bài trên app, tránh hai con số khác nhau trên cùng trang */
  /* Khung thông tin khi rê, chạm vào một buổi trên đường buổi học (duong-buoi.js): cùng số phút, số phần, nội dung như hàng buổi ở trang chặng */
  A.sesTip = (s, stt, dn) => `<small>${esc(A.uiTx('hzLesson', { n: s.no }))}<span class="rd-tt${dn ? ' on' : ''}">${esc(stt)}</span></small><b>${esc(s.title)}</b>${(s.focus || []).length ? `<ul>${s.focus.slice(0, 3).map((f) => `<li><span>${esc(f[0] === 'G' ? A.uiTx('fxG') : f[0] === 'V' ? A.uiTx('fxV') : f[0])}</span>${esc(f[1])}</li>`).join('')}</ul>` : ''}<p>${icon.clock(13)} ${[fixedMins(s) ? A.sesLen(A.courseOfSession(s.id)) : `khoảng ${A.sesOwnMins(s)} phút`, (s.parts || []).length ? s.parts.length + ' phần' : ''].filter(Boolean).join(' · ')}</p>`;
  const fixedMins = (s) => { const c = A.courseOfSession && A.findCourse ? A.findCourse(A.courseOfSession(s.id)) : null; return !!(c && +c.mins); };
  /* ---------- Tiến độ: phần tính ---------- */
  const lessonSkill = (sessions) => {
    const out = { listening: [0, 0], reading: [0, 0], writing: [0, 0], speaking: [0, 0] };
    const map = (q) => A.qt && (A.qt.EXT[q.kind] || {}).skill ? A.qt.EXT[q.kind].skill : q.kind === 'speak' || q.kind === 'ar' ? 'speaking' : q.kind === 'write' ? 'writing' : q.audio || q.kind === 'dialogue' ? 'listening' : 'reading';
    sessions.forEach((s) => { const L = store.get().lessons[s.id] || {}, parts = L.parts || {}; s.parts.forEach((p, pi) => p.pages.forEach((q, gi) => { const ps = parts[pi], k = map(q); if (A.bestRes(ps)[gi] == null) { /* chỉ tính câu đã làm: chưa học tới thì không kéo % xuống; bài nhiều câu làm dở tính theo phần đã làm */ const z = A.nhieuCau(q) && ((ps || {}).qn || {})[gi]; if (z) { out[k][1] += (z[1] - ((ps.qb || {})[gi] || []).length) / z[1]; out[k][0] += z[0] / z[1]; } return; } out[k][1]++; out[k][0] += A.ptOf(A.bestRes(parts[pi])[gi], A.bestPt(parts[pi])[gi]); })); });
    return out;
  };
  /* Dòng lịch sử mở lại được bài: đề luyện có bài đã nộp (chỉ lần gần nhất của đề), đề thi thử, đề Tổng hợp mở màn kết quả của đề */
  const histUrl = (t) => { const L = store.get().tests; if (L.find((x) => x.id === t.id) !== t) return ''; if (t.skill === 'mock') return A.MOCKS.some((x) => x.id === t.id) && A.testDone('m', t.id) ? A.url.mock(t.id) : ''; if (t.skill === 'mixed') return A.PRACTICE.some((x) => x.id === t.id) ? A.url.exam(t.id, true) : ''; return A.lastResult && A.lastResult(t.id) ? A.url.result(t.id) : ''; };
  /* Tiến độ: mỗi chặng một mục, là tốc độ đang theo; tốc độ khác chỉ thêm khi đã học bài ở đó (gói chung mở sẵn mọi tốc độ) */
  /* Chặng chưa học: đúng chương trình mà lộ trình đã chọn (A.goalLegs), không có thì cùng tốc độ với chỗ đang học. Người theo Nhanh không bị hiện chặng sau ở Bình thường (30/12/2026) */
  const cungNhip = (g) => { const cua = (x) => A.gocChang(x) === g, leg = A.goalLegs(g.exam).L.find(cua); if (leg) return leg.id; const m = A.findCourse(A.myCourse()), x = m && m.exam === g.exam && m.altOf && A.COURSES.find((x) => x.owned && x.altOf && cua(x) && A.speedOf(x) === A.speedOf(m) && A.courseHasLessons(x)); return x ? x.id : ''; };
  const motTocDo = (c) => { const v0 = A.startOf ? A.startOf(c.exam) : '', v = (A.startThay && A.startThay(v0)) || v0, g = A.gocChang(c), theo = A.gocChang(A.findCourse(v)) === g ? v : (A.startThay && A.startThay(g.id)) /* chặng gốc chưa có bài: mục của tốc độ đang học được */ || cungNhip(g) || (A.COURSES.some((x) => x.id === g.id && x.owned) ? g.id : c.id); return c.id === theo || A.sessionsOf(c.id).some((s) => A.didSes(s.id)); };
  const kyTD = () => { const K = A.xepKy(A.examList()), hang = (c) => (A.pathOf(c.exam) || []).indexOf(c.altOf || c.id); return A.COURSES.filter((c) => c.owned && motTocDo(c)).sort((a, b) => K.indexOf(a.exam) - K.indexOf(b.exam) || hang(a) - hang(b)); }; /* kỳ thi còn hạn trước, trong kỳ thi thì từ chặng thấp lên */
  /* Màn Tiến độ, Hồ sơ viết bằng React: next/man/hoc-vien/ */
  /* bieuDo(mã chặng): số liệu hai khối biểu đồ đầu trang, hiện trả dữ liệu mẫu (data/tien-do-mau.js); bản Học thử tính từ dữ liệu của học viên mẫu (hoc-thu-mau.js) */
  A.tienDo = { ky: kyTD, kyNang: lessonSkill, link: histUrl, bieuDo: (cid) => (A.auth && A.auth.trial && A.hocThuBieuDo ? A.hocThuBieuDo(cid) : A.TIEN_DO_MAU) };
})(window.App);
