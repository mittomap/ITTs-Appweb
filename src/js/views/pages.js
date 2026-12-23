/* Các trang trong khung ứng dụng: Trang chủ, Khóa học, Tiến độ, Hồ sơ */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};

  /* ---------- Thống kê theo buổi ---------- */
  A.sessionStats = (s) => {
    const L = store.get().lessons[s.id] || {}, parts = L.parts || {};
    let total = 0, right = 0, doneN = 0, nHD = 0, pXong = 0; const T = { ok: 0, n: 0, pt: 0 };
    s.parts.forEach((p, i) => {
      nHD += p.pages.length; total += p.pages.reduce((n, q) => n + A.soMan(q), 0); /* mỗi câu một màn */
      if (p.pages.length && A.partFull(p, parts[i])) pXong++;
      right += A.resPts(parts[i]); /* có thể lẻ: hoạt động đúng một phần (A.ptOf) */
      doneN += A.manXong(p, parts[i]);
      const t = A.partTally(p, parts[i]); T.ok += t.ok; T.n += t.n; T.pt += t.pt;
    });
    /* pct: điểm để mở buổi sau (câu tự chấm làm xong là đủ). Số HIỆN cho học viên: prog = % câu, hoạt động đã làm (vòng tròn, thanh tiến độ ở mọi màn), pXong / pTong = số phần đã xong (con số học viên thấy: đếm theo phần cho khỏi ngợp), qOk / qN = câu đúng, acc = % đúng (null: chưa có câu nào chấm được) */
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
  /* Ô chọn mục tiêu ở Hồ sơ, Lộ trình: học nhiều kỳ thi thì mỗi kỳ thi một ô, có tên kỳ thi. attr: 'data-f' / 'data-pf' */
  A.targetInputs = (id, attr, label, draft) => {
    const own = A.examList().filter((e) => A.COURSES.some((c) => c && c.owned && c.exam === e && A.courseAccess(c.id) === 'on')), cur = A.targetField().exam, L = own.length ? own : [cur];
    return L.map((e, i) => { const t = A.targetField(e), k = id + (i ? '-' + e.toLowerCase() : ''), sold = A.goalGoals && A.GOAL ? A.goalGoals(A.GOAL, A.goalData(), e).map((x) => String(x[0])) : t.opts, L2 = t.opts.filter((x) => sold.includes(x) || x === t.val || x === t.mine); /* chỉ mức đang có chặng để học (C1 chưa mở thì không mời), giữ mức đã đặt từ trước */ return `<div class="field"><label for="${k}">${esc(L.length > 1 ? 'Mục tiêu ' + e : label)}</label><select id="${k}" ${attr}="target:${esc(e)}">${t.set || ((draft || {})['target:' + e]) ? '' : `<option value="">${esc(A.uiTx('goalNone'))}</option>`}${L2.map((x) => `<option ${x === ((draft || {})['target:' + e] || (t.set ? t.val : '')) ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>`; }).join('');
  };
  /* Học viên đổi thông tin ở Hồ sơ / Lộ trình. Mục tiêu (f = 'target' hoặc 'target:VSTEP') ghi theo kỳ thi, trang chọn lộ trình đang lưu cùng kỳ thi thì đổi theo */
  A.setProfile = (f, v) => {
    const p = store.get().profile;
    if (/^target\b/.test(f)) { const ex = f.split(':')[1] || A.targetField().exam, G = A.goalState; if (G && G.saved().exam === ex && String(G.get().goal) !== String(v)) G.set({ goal: G.fit(ex, v) }); (p.goals = p.goals || {})[ex] = { v: String(v), by: 'self' }; } else p[f] = v;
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
  A.myCourse = () => {
    const own = (A.COURSES || []).filter((c) => c && c.owned); if (!own.length) return '';
    const live = own.filter((c) => A.courseAccess(c.id) === 'on'), pool = live.length ? live : own;
    const left = (c) => A.sessionsOf(c.id).some((s) => !A.sessionStats(s).done);
    /* Kỳ thi: theo buổi có làm bài gần nhất (chỉ mở xem thì không tính, A.lastWork), rồi kỳ thi của khóa chính. Trong một kỳ thi: chặng sớm nhất của lộ trình (A.goalLegs) còn buổi chưa xong,
       nên Trang chủ, Khóa học, Tiến độ, Lộ trình luôn nói cùng một buổi (22/12/2026) */
    const lx = (A.findCourse(A.lastWork()) || {}).exam, main = (A.findCourse(A.MAIN_COURSE) || {}).exam, EX = [...new Set([A.focusExam && A.focusExam(), lx, main].concat(pool.map((c) => c.exam)).filter(Boolean))].filter((e) => pool.some((c) => c.exam === e));
    const order = (e) => { const L = A.goalLegs(e).L.filter((c) => pool.includes(c)); return L.concat(pool.filter((c) => c.exam === e && !L.includes(c) && A.pathOf(e).indexOf(c.id) > A.pathOf(e).indexOf((L[0] || {}).altOf || (L[0] || {}).id))); };
    const m = EX.map((e) => order(e).find(left)).find(Boolean) || EX.map((e) => order(e).filter((c) => A.courseHasLessons(c)).pop()).find(Boolean) || pool.find((c) => A.courseHasLessons(c)) || pool[0];
    if (m.altOf && !A.courseHasLessons(m) && A.courseAccess(m.altOf) === 'on') return m.altOf; /* khóa nhịp nhanh cũ chưa có bài: học chặng gốc */
    return m.id;
  };
  /* Khóa của buổi vừa làm bài gần nhất; chưa làm câu nào thì khóa của buổi vừa mở */
  /* Đang ở Khóa học, tab Tư vấn, bấm lại mục Khóa học trên thanh: về tab đầu (Mục tiêu của tôi) */
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('.side a, .tabbar a'); if (!a || !/khoa-hoc\/?$/.test(a.getAttribute('href') || '') || !A.loc || A.loc.hash !== '#/khoa-hoc') return; const t = document.querySelector('[data-ctab="own"]'); if (t && A.COURSES.some((c) => c.owned)) t.click(); }, true);
  /* Mở bộ tư vấn từ khối trên cùng thì thêm một mục lịch sử: nút Quay lại (trình duyệt, điện thoại) đóng bộ tư vấn, về các khóa đang học */
  window.addEventListener('popstate', () => { if (A.loc && A.loc.hash === '#/khoa-hoc' && A.reroute && document.querySelector('#view [data-ctab]')) { const want = (history.state || {}).ctab === 'goal', on = !!document.querySelector('#view [data-ctab="own"]'); if (want !== on) A.reroute(); if (A._veDau) { A._veDau = 0; scrollTo(0, 0); setTimeout(() => scrollTo(0, 0), 60); } } }); /* _veDau: vừa nhận lộ trình, về đầu trang để thấy đúng thẻ khóa mới (trình duyệt tự trả chỗ cuộn cũ nên làm lại sau 60ms) */
  A.didSes = (id) => { const L = store.get().lessons[id] || {}; return !!L.done || Object.values(L.parts || {}).some(A.phanCoBai); };
  A.lastWork = () => {
    const st = store.get(), ls = st.lastLesson, of = (id) => (A.courseOfSession ? A.courseOfSession(id) : ''); if (!ls) return '';
    const on = A.didSes, D = Object.keys(st.lessons).filter((id) => (st.lessons[id] || {}).did && of(id)).sort((a, b) => st.lessons[b].did - st.lessons[a].did)[0];
    if (D) return of(D); /* mở lại một buổi đã học để xem (chưa làm thêm câu nào) thì không đổi kỳ thi (vòng chấm 7) */
    if (on(ls)) return of(ls);
    const k = Object.keys(st.lessons).filter((id) => (st.lessons[id] || {}).last && on(id)).sort((a, b) => st.lessons[b].last - st.lessons[a].last)[0]; return of(k || ls);
  };
  A.courseAccess = (cid) => { const it = A.account ? A.account().items.find((x) => x.cid === cid) : null; if (it && it.left > 0) return 'on'; if (viaAlt(cid)) return 'on'; if (it) return 'exp'; const c = A.findCourse(cid); return c && c.owned ? 'on' : 'none'; };
  /* Có khóa nhịp nhanh cũ còn hạn (altOf) mà khóa đó chưa có bài trên app: mở chặng gốc để có bài học ngay, không để hạn trôi */
  const viaAlt = (cid) => !!A.account && A.account().items.some((x) => x.left > 0 && (A.findCourse(x.cid) || {}).altOf === cid && !A.sessionsOf(x.cid).length);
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
  A.lessonLockView = (cid, S) => {
    if (A.auth && A.auth.trial && A.tryLockView) return A.tryLockView('Bài ' + S.no + ' · ' + S.title, ['#/khoa-hoc/' + cid, A.courseName(A.findCourse(cid) || {}) || 'Khóa học']); /* dùng thử như học viên */
    const c = A.findCourse(cid) || {}, exp = A.courseAccess(cid) === 'exp', it = exp && A.account().items.find((x) => x.cid === cid), nm = A.courseName(c) || 'khóa học', part = !exp && A.account().items.some((x) => x.left > 0 && (A.findCourse(x.cid) || {}).exam === c.exam); /* part: đang học một chặng khác cùng kỳ thi */
    const R = (k) => String(A.rule(k) || '').replace(/\{khoa\}/g, nm).replace(/\{kythi\}/g, c.exam || '').replace(/\{ngay\}/g, it ? A.fmtDate(it.end) : '').replace(/\{n\}/g, Math.max(0, A.rule('trialSes')));
    const W = A.ordFor ? A.ordFor(c.exam) : null;
    if (W) return { title: 'Bài ' + S.no + ' · ' + S.title, crumb: ['#/khoa-hoc/' + cid, nm], html: () => `<div class="card empty les-lock">${A.cam('happy', 88)}<h2>${esc(A.uiTx('ordLockT'))}</h2><p class="muted">${esc(A.uiTx('ordLockP'))}</p><div class="row" style="justify-content:center;gap:10px"><button type="button" class="btn b-r" data-ordwait="${esc(W.oid)}">${esc(A.uiTx('ordSee'))}</button><a class="btn b-o" href="#/khoa-hoc/${esc(cid)}">Về trang chặng</a></div></div>` };
    return { title: 'Bài ' + S.no + ' · ' + S.title, crumb: ['#/khoa-hoc/' + cid, nm], edit: () => '#/quy-tac-hoc',
      html: () => `<div class="card empty les-lock">${A.cam('think', 88)}<h2>${esc(R(exp ? 'lockExpTitle' : part ? 'lockPartTitle' : 'lockNoneTitle'))}</h2><p class="muted">${esc(R(exp ? 'lockExpText' : part ? 'lockPartText' : 'lockNoneText'))}</p><div class="row" style="justify-content:center;gap:10px">${exp ? `<button class="btn b-r" data-checkout="${esc(cid)}">${icon.cart(18)} ${esc(R('lockExpBtn'))}</button>` : `<a class="btn b-r" href="${A.url.goal ? A.url.goal(c.exam) : '#/khoa-hoc'}">${esc(R('lockNoneBtn'))}</a>`}<a class="btn b-o" href="#/khoa-hoc/${esc(cid)}">Về trang chặng</a></div></div>` };
  };
  /* Mở thẳng link một buổi đang soạn: nói rõ là sắp mở, đưa về khóa học */
  A.views.lessonSoon = (cid, no) => { const u = A.upcomingOf(cid).find((x) => String(x.no) === String(no)) || {}, nm = A.courseName(A.findCourse(cid)), thu = A.courseAccess(cid) !== 'on' && A.sessionsOf(cid).find((x) => A.sessionOpen(cid, x.id)); return { title: 'Bài ' + no + ' · ' + (u.title || ''), crumb: ['#/khoa-hoc/' + cid, nm], html: () => `<div class="card empty les-lock">${A.cam('think', 88)}<h2>${esc(A.uiTx('sesSoonT', { n: no }))}</h2><p class="muted">${esc(u.title || '')}</p><div class="row" style="justify-content:center;flex-wrap:wrap">${thu ? `<a class="btn b-r" href="#/khoa-hoc/${esc(cid)}/buoi-${esc(thu.no)}">${esc(A.uiTx('sesSoonTry', { n: thu.no }))}</a>` : ''}<a class="btn ${thu ? 'b-o' : 'b-r'}" href="#/khoa-hoc/${esc(cid)}">${esc(A.uiTx('sesSoonGo'))}</a></div></div>` }; };
  A.sesFree = (id) => { const st = store.get(); return !!st.unlockAll || !!(id && A._demoSid === id) || !!(id && (st.openSes || {})[id]) || A.sesForAll(id); };
  A.sessionUnlocked = (i, S) => { S = S || A.VSTEP_SESSIONS; return !!store.get().unlockAll || i === 0 || !S[i - 1] || A.sesFree(S[i] && S[i].id) || A.sessionStats(S[i - 1]).done || A.sessionStats(S[i - 1]).pct >= A.pass() - 1e-9; }; /* buổi trước đã học xong thì buổi này mở, kể cả chưa đạt mốc: không vừa ghi "Đã học xong" vừa nhắc học xong buổi đó, và Trang chủ không kẹt ở buổi cũ */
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

  const greet = () => { const h = new Date().getHours(); return h < 4 ? 'Chào buổi tối' : h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; };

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
    if (my && ns && A.sessionStats(ns).done) { const more = A.courseDoneN(c) < A.courseTotalN(c), mk = !more && (A.MOCKS || []).some((t) => A.examOf(t) === c.exam); return { note: U(more ? 'heroWait' : 'heroDone', { khoa: kh }), href: mk ? '#/thi-thu' : A.url.course(c.id), btn: U(mk ? 'heroDoneBtn' : 'heroWaitBtn'), c, small: U('sideMineC'), soon: 1, side: U(more ? 'heroWaitSide' : 'heroDoneSide') }; }
    if (my && ns) return Object.assign(sesCard(ns, U('sideMine')), { note: U('heroMine', { khoa: kh }), href: A.url.lesson(ns.id), btn: `${A.sessionStats(ns).started ? 'Học tiếp' : 'Bắt đầu'} Bài ${ns.no}`, c, mine: 1 });
    if (my) return { note: U('heroSoon', { khoa: kh }), href: A.url.course(c.id), btn: U('heroSoonBtn'), c, small: U('sideMineC'), soon: 1, side: U('heroSoonSide') };
    /* Chưa mua khóa nào: học thử các buổi đầu (RULES.trialSes) của khóa chính; học thử xong thì mời chọn khóa */
    const S = has ? A.sessionsOf(c.id) : [], trial = S.slice(0, Math.max(0, A.rule('trialSes')));
    const t1 = trial.find((s) => !A.sessionStats(s).done);
    /* Tài khoản chưa chọn mục tiêu: không tự gán chặng, mời chọn trước; Buổi 1 học thử là nút phụ */
    if (PL && !PL.cid && !PL.pend) return { note: U('heroNoCourse'), href: A.url.goal ? A.url.goal(c ? c.exam : A.startExam()) : '#/khoa-hoc', btn: U('heroPickBtn'), none: 1, pick: 1, alt: t1 ? { href: A.url.lesson(t1.id), btn: U('heroNoneBtnKy', { n: t1.no, ky: c.exam }) } : null };
    if (PL && PL.pend && !t1) return { note: U('heroPendDone'), href: '#/luyen-tap', btn: U('hzPrac'), c, none: 1, pick: 1 };
    if (PL && t1) { const I = (A.COURSE_INFO || {})[c.id] || {}, leg = I.from && I.to ? I.from + ' → ' + I.to : c.target; return Object.assign(sesCard(t1, U('heroNoneSide')), { note: U(PL.pend ? 'heroPend' : PL.dau ? 'heroPlan' : 'heroTry', { chang: leg, kythi: c.exam, dau: PL.dau, tuan: PL.wk }), href: A.url.lesson(t1.id), btn: U('heroNoneBtn', { n: t1.no }), c, none: 1, alt: PL.pend || !A.url.goal ? null : { href: A.url.goal(c.exam), btn: U(PL.dau ? 'gxHomeBuy' : 'heroPickBtn') } }); }
    if (t1) return Object.assign(sesCard(t1, U('heroNoneSide')), { note: U('heroNone', { khoa: kh }), href: A.url.lesson(t1.id), btn: U('heroNoneBtn', { n: t1.no }), c, none: 1 });
    return { note: U(trial.length ? 'heroTrialDone' : 'heroNoCourse'), href: A.url.goal ? A.url.goal(c ? c.exam : A.startExam()) : '#/khoa-hoc', btn: U('heroPickBtn'), none: 1 };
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
  A.trialCourse = (exam) => { const P = (A.pathOf ? A.pathOf(exam) : []).map(A.findCourse).filter((c) => c && A.courseHasLessons(c)); return (exam === 'VSTEP' && A.findCourse(A.MAIN_COURSE)) || P.find((c) => /b1$/.test(c.id)) || P[0] || (exam && A.pathOf ? A.findCourse(A.pathOf(exam)[0]) : null) || A.findCourse(A.MAIN_COURSE); };
  /* cat: trang Khóa học và học phí của khách (#/khoa-hoc, 22/12/2026 anh tách phần chưa đăng nhập: Trang chủ = Tìm lộ trình ở views/guest.js,
     Học thử = #/hoc-thu). Không cat: bản Trang chủ khách cũ, chỉ còn dùng khi tắt trang chọn lộ trình (A.GOAL.on = false) */
  /* Chữ bên dưới thanh trượt số tháng (Học phí khách): giá, giá mỗi tháng, hạn, số tháng so với lộ trình (A.moFit; chưa có lộ trình thì câu bậc giá A.moTier), nút mua. Không gạch giá, không nhãn tiết kiệm (anh 22/12/2026). Chữ: gMo* */
  A.gMoInfo = (m, exam, gm) => { if (gm == null && A.gfPlanMonths) gm = A.gfPlanMonths(exam); const T = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (x, y) => (v && v[y] != null ? v[y] : x)); const P = A.monthPlan(m, exam); if (!P) return '';
    const N = A.moNeed ? A.moNeed(exam) : null, nd = (N || {}).gm || 0, fit = A.moFit ? A.moFit(m, N && N.gm ? N : gm ? { gm } : null) : '', end = A.moEnd ? A.moEnd(m) : new Date(Date.now() + m * 30 * 864e5);
    return `<div class="g-mos-i"><div><b class="g-mos-m">${m} ${esc(T('gCcMonth', 'tháng'))}</b>${(nd || gm) === m ? `<span class="tag t-grn">${esc(T('gMoMine', 'Theo lộ trình của bạn'))}</span>` : ''}
      <p class="muted">${esc(fit || (A.moTier ? A.moTier() : ''))}</p>
      <p class="muted">${esc(A.endLine(exam, m, T('gMoEnd', 'Bạn học được mọi chặng {kythi} đến hết ngày {ngay}', { kythi: exam, ngay: end.toLocaleDateString('vi-VN') })))}</p>${A.campLine(m, exam, (x) => A.monthPlan(x, exam).price, 'gmo', '', true, nd)}</div>
      <div class="g-mos-p">${A.campWas(m, exam, P.price)}<b>${A.money(P.price)}</b></div></div>
      <div class="acts"><button type="button" class="btn b-r" data-gmobuy="${m}">${esc(T('gMoBuy', 'Mua {thang} tháng · {gia}', { thang: m, gia: A.money(P.price) }))}</button></div>`; };
  A.views.guestHome = (cat) => ({
    title: cat ? String((A.UI_TEXT || {}).gCatTitle || 'Các chặng và học phí') : 'Trang chủ', edit: () => '#/chu-giao-dien',
    html() {
      const T = (k, d, v) => String((A.UI_TEXT || {})[k] || d).replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));
      const ex = A.guestExam(), exam = GX().includes(ex) ? ex : cat ? GX()[0] : '', c = exam ? A.trialCourse(exam) : null;
      const t1 = c ? A.sessionsOf(c.id)[0] : null, done = t1 && A.sessionStats(t1).done;
      /* Tư vấn chọn khóa theo đầu ra ngay trên Trang chủ khách (anh 22/12/2026: "chưa đăng nhập thì là tư vấn chọn khóa"; chuyên gia trải nghiệm):
         2 câu (kỳ thi, đầu ra), chọn xong hiện gợi ý rút gọn (khóa, số tuần, học phí) với nút Học thử Buổi 1 của khóa gợi ý và Xem lộ trình đầy đủ
         (#/chon-lo-trinh, 5 câu còn lại). Không hiện % khả năng đạt ở đây. Câu trả lời dùng chung với trang chọn lộ trình (A.goalState). Chữ: gAdv*. */
      const GS = !cat && A.goalState && A.goalState.on() && exam ? A.goalState : null, gst = GS ? GS.get() : null;
      const GL = GS ? GS.goals(exam) : [], goal = GL.length === 1 ? GL[0][0] : gst && gst.exam === exam && GL.some((x) => x[0] === gst.goal) ? gst.goal : '';
      const R = goal ? GS.run(Object.assign({}, gst, gst.exam === exam ? {} : { now: '', tested: '', nowMode: 'self', picks: null, plan: null }, { exam, goal })) : null, RC = R && R.ok ? R.courses.map((x) => A.findCourse(x.id)).filter(Boolean) : [];
      const rT = RC.find((x) => A.courseHasLessons(x)), rT1 = rT ? A.sessionsOf(rT.id)[0] : null, rDone = rT1 && A.sessionStats(rT1).done;
      const showAll = !RC.length || sessionStorage.getItem('itts-g-all') === exam;
      const seg = `<div class="sh-seg g-seg" role="radiogroup" aria-label="${esc(T('gExamQ', 'Bạn thi gì?'))}">${(cat ? GX() : GX().concat('?')).map((e) => `<button type="button" role="radio" data-gexam="${e}" aria-checked="${(exam || ex) === e}">${esc(e === '?' ? T('gUnsure', 'Chưa rõ') : e)}</button>`).join('')}</div>`;
      const hero = !ex ? `<p>${esc(T('gPick', 'Chọn kỳ thi để xem bài học thử và các khóa phù hợp.'))}</p>`
        : ex === '?' ? `<p>${esc(T('gUnsureText', 'Chưa rõ trình độ? Bạn làm một đề thi thử để biết mình đang ở bậc nào.'))}</p><div class="acts"><a class="btn b-r" href="#/thi-thu">${esc(T('gUnsureBtn', 'Làm đề thi thử'))} →</a>${GX().map((e) => `<button type="button" class="btn b-o" data-gexam="${e}">${esc(T('gSeeExam', 'Xem khóa {kythi}', { kythi: e }))}</button>`).join('')}</div>`
        : GS && GL.length ? (() => {
          const gq = `<div class="g-q"><b>${esc(T('gAdvGoalQ', 'Bạn cần đạt mức nào?'))}</b><div class="sh-seg g-seg" role="radiogroup" aria-label="${esc(T('gAdvGoalQ', 'Bạn cần đạt mức nào?'))}">${GL.map((x) => `<button type="button" role="radio" data-ggoal="${esc(x[0])}" aria-checked="${goal === x[0]}"${x[1] ? ` title="${esc(x[1])}"` : ''}>${esc(x[0])}</button>`).join('')}</div></div>`;
          if (!RC.length) return `${gq}<p>${esc(goal ? T('gAdvNone', 'Trình độ hiện tại của bạn đã bằng mức bạn chọn. Bạn xem lộ trình đầy đủ để chọn lại trình độ hoặc chọn mục tiêu cao hơn.') : T('gAdvPick', 'Bạn chọn mức cần đạt, app gợi ý lộ trình và học phí.'))}</p>
            <div class="acts">${t1 && !done ? `<a class="btn b-r" data-tour-at="resume" href="${A.url.lesson(t1.id)}">${esc(T('gTrialBtn', 'Học thử Bài 1'))} →</a>` : ''}<a class="btn ${t1 && !done ? 'b-o' : 'b-r'}" href="${A.url.goal(exam)}">${esc(T('gAdvFull', 'Xem lộ trình đầy đủ'))}</a></div>`;
          const LD = GS.ladder(exam), nowL = (LD.find((l) => l[0] === R.now) || [, R.now])[1], gd = (GL.find((x) => x[0] === R.goal) || [])[1], soon = RC.some((x) => !A.courseHasLessons(x));
          const hpd = String(Math.round(R.hpd * 100) / 100).replace('.', ',');
          const info = R.cls ? T('gAdvCls', 'Lớp có giáo viên kéo dài khoảng {tuan} tuần. Tư vấn viên sẽ báo bạn học phí.', { tuan: R.weeks })
            : T('gAdvInfo', 'Khoảng {tuan} tuần nếu bạn học {gio} giờ mỗi ngày · học phí {gia}', { tuan: R.weeks, gio: hpd, gia: R.planPrice ? A.money(R.planPrice) : '0đ' }) + (soon ? ' ' + T('gAdvSoon', '(có khóa đang soạn bài và sẽ mở dần theo lịch)') : '');
          return `${gq}<div class="g-adv" aria-live="polite"><small>${esc(T('gAdvFor', 'Gợi ý cho mục tiêu {dau} {mota}', { dau: R.goal, mota: gd ? '(' + gd + ')' : '' }).trim())}</small><b>${RC.map((x) => esc(A.courseName(x))).join(' <span aria-hidden="true">→</span> ')}</b><span>${esc(info)}</span>
            <small class="muted">${esc(T('gAdvNow', 'Tính cho người đang ở mức {muc}.', { muc: nowL }))}${GS.testOn() ? ` <a href="${A.url.placement(exam)}">${esc(T('gAdvTest', 'Chưa chắc trình độ? Làm bài kiểm tra ngắn'))}</a>` : ''}</small></div>
            <div class="acts">${rT1 && !rDone ? `<a class="btn b-r" data-tour-at="resume" href="${A.url.lesson(rT1.id)}">${esc(T('gAdvTrial', 'Học thử Bài 1 {khoa}', { khoa: A.courseName(rT) }))} →</a>` : ''}<a class="btn ${rT1 && !rDone ? 'b-o' : 'b-r'}" href="${A.url.goal(exam)}">${esc(T('gAdvFull', 'Xem lộ trình đầy đủ'))}</a></div>`;
        })()
        : `<p>${esc(!t1 ? T('gHeroSoon', 'Bài học khóa {khoa} đang được soạn. Trong lúc chờ, bạn xem trước lộ trình và các khóa bên dưới nhé.', { khoa: A.courseName(c) }) : T(done ? 'gHeroDone' : 'gHeroText', done ? 'Bạn đã học thử xong Bài 1 khóa {khoa}. Để học tiếp, bạn chọn gói nhé. Khi bạn tạo tài khoản, phần đã học vẫn được giữ.' : 'Bạn học ngay được Bài 1 khóa {khoa} mà chưa cần tài khoản. Học xong, nếu thấy hợp thì bạn hãy chọn gói.', { khoa: A.courseName(c) }))}</p>
          <div class="acts">${t1 && !done ? `<a class="btn b-r" data-tour-at="resume" href="${A.url.lesson(t1.id)}">${esc(T('gTrialBtn', 'Học thử Bài 1'))} →</a>` : ''}<button type="button" class="btn ${t1 && !done ? 'b-o' : 'b-r'}" data-gscroll="g-cmp">${esc(T('gCoursesBtn', 'Xem các khóa'))}</button></div>`;
      /* Thẻ khóa cho khách (anh 18/12/2026: "đừng làm thông tin khóa hời hợt"): mỗi khóa đủ 5 câu người mua hỏi, đọc lướt từ trên xuống:
         bước mấy trong lộ trình (Dành cho chỉ lấy câu đầu, đủ điều kiện ở trang khóa; từ trình độ nào lên trình độ nào), đầu ra, thời lượng, dành cho ai, học xong làm được gì; chân thẻ là giá Khóa lẻ 6 / 12 tháng
         (A.planPrice, cùng khối giá thẻ khóa khi đã đăng nhập) và nút Chọn gói. Dữ liệu lấy từ khóa (Nội dung học › Khóa học) và Trang giới thiệu khóa
         (COURSE_INFO), không viết riêng cho khách. Khóa chưa có bài trên app ghi rõ để không hứa thứ chưa có. Chữ: admin › Chữ trên app (gCc*). */
      const path = exam ? A.pathOf(exam) : [], all = exam ? path.concat(A.COURSES.filter((x) => x.exam === exam && !x.draft && !path.includes(x.id)).map((x) => x.id)).map(A.findCourse).filter(Boolean) : [];
      /* Khóa đi nhanh (trường altOf) tách nhóm riêng dưới Trọn bộ (chuyên gia bán hàng 18/12/2026): lộ trình chính 3 bước → Trọn bộ → Đi nhanh */
      const MO = A.monthsOn && A.monthsOn(), isFast = (x) => !!(x.altOf && A.findCourse(x.altOf)), CS0 = all.filter((x) => !isFast(x)), FS = showAll && !MO ? all.filter(isFast) : []; /* bán theo tháng: tốc độ học chọn ở trang chọn lộ trình, không bày khóa cấp tốc riêng */
      /* Đã chọn đầu ra: chỉ hiện khóa trong gợi ý (bấm Xem tất cả khóa để mở hết, nhớ trong phiên); bước lộ trình vẫn đánh số theo lộ trình đủ */
      const CS = showAll ? CS0 : RC;
      const hpdN = (A.goalState && +A.goalState.get().hpd) || 1.5;
      const gCard = (x) => {
        const I = (A.COURSE_INFO || {})[x.id] || {}, i = CS0.indexOf(x), alt = isFast(x) && A.findCourse(x.altOf), has = A.courseHasLessons(x);
        const lv = I.from && I.to ? `${I.from} → ${I.to}` : x.target || '';
        const step = alt ? T('gCcFast', 'Bản cấp tốc của {khoa}', { khoa: A.courseName(alt) }) : i >= 0 ? T('gCcStep', 'Bước {n} trong lộ trình', { n: i + 1 }) : '';
        /* Bán theo tháng (học trên app): số tuần theo cùng công thức với Tìm lộ trình (A.goalLegWeeks, giờ mỗi ngày khách đã chọn, mặc định 1,5) */
        const hpdC = (A.goalState && +A.goalState.get().hpd) || 1.5;
        const dur = MO && A.goalLegWeeks ? T('gCcDurMo', '{buoi} bài · khoảng {tuan} tuần', { buoi: x.sessions, tuan: A.goalLegWeeks(x.id, hpdC) }) : x.perWeek ? T('gCcDur', '{buoi} bài · {tuan} tuần', { buoi: x.sessions, tuan: Math.ceil(x.sessions / x.perWeek) }) : A.uiTx('mapSelf', { buoi: x.sessions }); /* thẻ gọn: bỏ số giờ (ở trang chi tiết) */
        const t1x = has ? A.sessionsOf(x.id)[0] : null, CP = A.coursePlans(x.exam), EP = CP[0] && A.earlyPrice ? A.earlyPrice(CP[0], false) : null;
        const fit = x.fit || String(I.who || '').replace(/^([\s\S]*?[.;])\s+[A-ZĐÂÊÔƠƯÁÀẢÃẠ][\s\S]*$/, '$1');
        /* Giá gọn một dòng: giá các gói Khóa lẻ theo số tháng (Early bird thì gói đầu gạch giá cũ); Trọn bộ ở khối ngay dưới nên không nhắc lại */
        const price = MO ? A.planPrice(x) : CP.map((p, j) => `${j ? '<span class="g-cc-or">·</span>' : ''}<span class="nw">${!j && EP != null && EP < +p.price ? `<s>${A.money(+p.price)}</s> ` : ''}<b>${A.money(!j && EP != null ? EP : +p.price)}</b> / ${p.months} ${esc(T('gCcMonth', 'tháng'))}</span>`).join(' ');
        return `<article class="course-card other g-cc"><div class="g-cc-h"><span class="g-cc-th">${A.courseThumb(x, 44)}</span><div><small class="g-cc-k">${esc(step)}${has ? '' : ` · ${esc(T('gCcSoonTx', 'Bài đang soạn'))}`}</small><div class="g-cc-n"><h3>${esc(MO && lv ? T('gfLeg', 'Chặng {ten}', { ten: lv }) : A.courseName(x))}</h3>${lv && !MO ? `<span class="tag g-cc-lv">${esc(lv)}</span>` : ''}</div></div></div>
          <div class="c-info"><div><small>${esc(T('gCmpOut', 'Đầu ra'))}</small><b>${A.escNw(x.out || x.targetName + ' · ' + x.band)}</b></div><div><small>${esc(T('gCmpLen', 'Thời lượng'))}</small><b>${dur.split(' · ').map((d) => `<span class="nw">${esc(d)}</span>`).join(' · ')}</b></div></div>
          ${fit ? `<p class="g-cc-who"><b>${esc(T('gCcWho', 'Hợp với'))}:</b> ${esc(fit)}</p>` : ''}
          <p class="g-cc-links">${has ? `<a href="${A.url.lesson(t1x.id)}">${esc(T('gCcTrial', 'Học thử Bài 1'))}</a><span aria-hidden="true">·</span>` : ''}<a href="#/khoa-hoc/${esc(x.id)}">${esc(MO ? T('gCcMoreMo', 'Xem chi tiết chặng') : T('gCcMore', 'Xem chi tiết khóa'))}</a></p>
          ${MO ? '' : `<div class="g-cc-f"><span class="g-cc-pr">${price}</span><button class="btn b-o btn-sm" data-checkout="${esc(x.id)}">${icon.cart(15)} ${esc(T('gPlanBtn', 'Chọn gói'))}</button></div>`}</article>`;
      };
      const cmp = CS.length ? `<section class="stack" id="g-cmp" aria-labelledby="g-cmp-h"><div class="sec-h"><h2 id="g-cmp-h">${esc(showAll ? (MO ? T('gCcTitleMo', 'Các chặng {kythi}', { kythi: exam }) : T('gCcTitle', 'Các khóa {kythi}', { kythi: exam })) : T('gAdvCcTitle', 'Khóa trong gợi ý của bạn'))}</h2>${!showAll ? `<button type="button" class="b-link" data-gall>${esc(T('gAdvAll', 'Xem tất cả khóa {kythi}', { kythi: exam }))}</button>` : ''}${MO && A.goalLegWeeks ? `<span class="muted" style="font-size:14px">${esc(T('gCcWkNote', 'Số tuần được tính theo mức học {gio} giờ mỗi ngày', { gio: String(hpdN).replace('.', ',') }))}</span>` : ''}<span class="muted" style="font-size:14px"${!cat && showAll && A.MOCKS.some((m) => A.examOf(m) === exam) ? '' : ' hidden'}>${esc(T('gCcSub', 'Chưa rõ nên học khóa nào?'))} <a href="#/thi-thu">${esc(T('gCcUnsure', 'Làm đề thi thử để biết trình độ'))}</a></span></div>
        <div class="grid g-ccs${CS.length === 4 ? ' n4' : ''}">${CS.map(gCard).join('')}</div></section>` : '';
      const fast = FS.length ? `<section class="stack" id="g-fast" aria-labelledby="g-fast-h"><div class="sec-h"><h2 id="g-fast-h">${esc(T('gFastTitle', 'Bạn cần chứng chỉ sớm'))}</h2><span class="muted" style="font-size:14px">${esc(T('gFastSub', 'Khóa này ít bài học hơn vì không có phần học nền, nên hợp với người đã có nền khá hơn'))}${FS.some((x) => !path.includes(x.id)) ? '. ' + esc(T('gCcNoBundle', 'Bán riêng, không thuộc Trọn bộ')) : ''}</span></div>
        <div class="grid g-ccs">${FS.map(gCard).join('')}</div></section>` : '';
      /* Học trọn lộ trình: các gói Trọn bộ, ghi rõ gồm khóa nào, tổng số buổi, hạn, quà; Trọn bộ so với mua lẻ gói rẻ nhất (so trung thực: mỗi khóa lẻ có hạn riêng),
         Trọn bộ + Mentor so với Trọn bộ. Số tự tính từ giá, không viết tay */
      const BP = exam && !MO ? A.bundlePlans(exam).filter((p) => +p.price >= 0) : [], L0 = A.coursePlans(exam).slice().sort((a, b) => a.price - b.price)[0];
      const tot = path.map(A.findCourse).filter(Boolean).reduce((n, x) => n + (+x.sessions || 0), 0), base = BP.find((p) => !p.mentorMonths);
      const bpPrice = (p) => { const ep = A.earlyPrice(p, false); return ep != null ? ep : +p.price; };
      const plans = BP.length && path.length > 1 ? `<section class="stack" id="g-plans" aria-labelledby="g-plans-h"><div class="sec-h"><h2 id="g-plans-h">${esc(T('gBundleTitle', 'Học trọn lộ trình {kythi}', { kythi: exam }))}</h2></div>
        <div class="grid g-2 g-plans">${BP.map((p) => { const pr = bpPrice(p), le = L0 ? path.length * +L0.price : 0;
          const cmpTx = p.mentorMonths ? (base ? T('gPlMentorCmp', 'Thêm {gia} so với Trọn bộ để có Mentor {thang} tháng.', { gia: A.money(pr - bpPrice(base)), thang: p.mentorMonths }) : '')
            : le > pr ? T('gPlCmp', 'Mua lẻ {n} khóa: từ {gia} (mỗi khóa {thang} tháng riêng).', { n: path.length, gia: A.money(le), thang: L0.months }) : '';
          return `<article class="card pad g-plan"><div class="g-plan-h"><b>${esc(A.planName(p, exam))}</b>${p.best ? A.bestMark() : ''}</div>${A.bundleInc ? A.bundleInc(exam, p, true) : ''}
            <div class="g-plan-i"><div><small>${esc(T('gPlTotal', 'Tổng'))}</small><b>${esc(T('gPlTotalV', '{buoi} bài', { buoi: tot }))}</b></div><div><small>${esc(T('gPlTerm', 'Hạn dùng'))}</small><b>${esc(p.mentorMonths ? T('gPlTermM', 'Khóa {thang} tháng · Mentor {mentor} tháng, tính khi bạn bắt đầu', { thang: p.months, mentor: p.mentorMonths }) : T('gPlTermV', '{thang} tháng cho cả bộ', { thang: p.months }))}</b></div></div>
            <p class="muted">${esc(A.priceSub(p, exam).replace(/,?\s*(?:một hạn chung|dùng chung một thời hạn)\s*/i, ' '))}</p>
            ${cmpTx ? `<p class="g-plan-cmp">${esc(cmpTx)}</p>` : ''}
            <div class="g-plan-f"><span class="g-price">${pr < +p.price ? `<s>${A.money(+p.price)}</s>` : ''}<b>${A.money(pr)}</b></span><button class="btn ${p.best ? 'b-r' : 'b-o'}" data-checkout="${esc(path[0])}" data-plan="${esc(p.id)}">${icon.cart(16)} ${esc(T('gPlanBtn', 'Chọn gói'))}</button></div></article>`; }).join('')}</div>
        <p class="muted g-note">${esc(T('gPlansNote', 'Thời hạn tính từ ngày mua.').replace('thời hạn tính từ ngày mua', A.termByOpen(exam) ? A.termNote(exam) : 'thời hạn tính từ ngày mua'))}</p></section>` : '';
      const MD = A.MODULES ? Object.values(A.MODULES) : [];
      const incl = T('gTrialIncl', 'Học thử được Bài 1 của các chặng đã có bài, {luyen} đề luyện và {thithu} đề thi thử {kythi}, cùng vài bài đầu của mỗi module.', (() => { const TC = A.tryCount ? A.tryCount(exam || GX()[0]) : { p: Math.max(0, A.rule('guestPractice')), m: Math.max(0, A.rule('guestMocks')) }; return { thithu: TC.m, luyen: TC.p, kythi: exam || GX()[0] }; })());
      const C = A.CONTACT || {}, zalo = String(C.zalo || '').replace(/\D/g, '');
      /* Phương án A kèm dấu đã thử (anh chọn 18/12/2026): hero giữ nút chính Học thử Buổi 1, bên cạnh là khung thử Nhìn tranh làm được ngay;
         dưới hero là dải 4 lối thử (Khóa, Luyện tập, Thi thử, Module), rồi 6 module thử ngay trong thẻ, rồi các khóa, Trọn bộ, cấp tốc, ba mức Khách / Tài khoản / Mua.
         Chưa rõ kỳ thi: vẫn có dải thử và module, lối Khóa học dẫn vào Buổi 1 của khóa chính. */
      const foot = `<section class="card pad g-foot"><p>${esc(incl)}</p>${zalo ? `<p><button type="button" class="btn b-link" data-gzalo>${icon.zalo(16)} ${esc(T('gAsk', 'Cần hỏi trước? Nhắn tư vấn viên qua Zalo'))}</button></p>` : ''}<p class="muted">${esc(T('gHaveAcc', 'Đã có tài khoản?'))} <button type="button" class="b-link" data-login="">${esc(T('loginBtn', 'Đăng nhập'))}</button>. ${esc(T('gNoAcc', 'Chưa có?'))} <button type="button" class="b-link" data-login="" data-login-tab="signup">${esc(T('gSignupFree', 'Tạo tài khoản miễn phí'))}</button></p></section>`;
      const tc = c || A.trialCourse('VSTEP'), tt1 = t1 || (tc && A.courseHasLessons(tc) ? A.sessionsOf(tc.id)[0] : null);
      const heroA = `<section class="hero bd-hero g-hero gta-hero"><div><div class="eyebrow">${esc(T('gEyebrow', 'Chào bạn'))}</div><h2>${esc(GS && GL.length ? T('gAdvTitle', 'Chọn khóa theo mức bạn cần đạt và học thử trước khi mua') : T('gHeroTitle', 'Học thử Bài 1 miễn phí trước khi chọn khóa'))}</h2><div class="g-q"><b>${esc(T('gExamQ', 'Bạn thi gì?'))}</b>${seg}</div>${hero}</div>
        <div class="gta-side" data-tour-at="buddy"><div class="bd-stage-top">${cam('hi', 64)}<p class="bd-bub">${A.buddyName()}: ${esc(ex === '?' ? T('gBuddyUnsure', 'Làm thử một đề với mình nhé, xong mình gợi ý khóa hợp với bạn!') : T('gtaBub', 'Nhìn hình, gõ từ tiếng Anh với mình nhé!'))}</p></div>${A.buddyChips('stage')}${A.MODULES.pic ? A.gModCard(A.MODULES.pic, { noDesc: true, set: 1 }) : ''}</div></section>`;
      const modsA = A.gModsSection(MD.filter((M) => M.id !== 'pic' || !A.MODULES.pic), T('gModsTry', 'Thử ngay module luyện thêm'), T('gModsSub2', 'Bạn thử được ngay tại đây mà chưa cần tài khoản. Mỗi module giá {gia}, dùng được khi bạn có khóa học còn hạn.', { gia: A.money(A.MODULE_PRICE || 0) }));
      /* Bán theo tháng (anh 22/12/2026): thay khối Trọn bộ bằng bảng giá theo tháng của cả lộ trình, số tháng chọn ở trang chọn lộ trình (mốc GOAL.mMarks) */
      /* Gói tháng: thanh trượt 1–mMax tháng, thông tin ngay bên dưới (anh 22/12/2026: "bán theo tháng thì cứ thanh trượt từ 1-12, hiện thông tin bên dưới").
         Kéo là đổi chữ ngay (onInput, A.gMoInfo), số tháng nhớ trong sessionStorage 'itts-g-mo'. Nút mua: gói mo:N cho chặng đầu của kỳ thi (gói mở cả lộ trình) */
      const moPlans = MO && exam && A.monthPlan ? (() => { const G = A.GOAL || {}, mM = Math.max(1, Math.round(+G.mMax || 12)), gm = Math.min(mM, A.moNeed ? A.moSug(A.moNeed(exam)) : 0), m0 = gm || Math.min(mM, Math.max(1, +(sessionStorage.getItem('itts-g-mo') || G.mStart || 3) || 3));
        return `<section class="stack" id="g-plans" aria-labelledby="g-plans-h"><div class="sec-h"><h2 id="g-plans-h">${esc(T('gMoTitle', 'Học phí {goi} theo tháng', { kythi: exam, goi: A.packName(exam) }))}</h2><span class="muted" style="font-size:14px">${esc(A.packNote(exam))}</span></div>
        <div class="card pad g-mos">${A.glSlider ? (() => { const ST = Array.from({ length: mM }, (x, k) => k + 1); A.glFmt.gmo = (m) => m + ' ' + T('gCcMonth', 'tháng') + ' · ' + A.money(A.monthPlan(m, exam).price);
            return A.glSlider('gmo', ST, m0, A.glFmt.gmo, T('gMoPick', 'Kéo để chọn số tháng'), A.moMarks(ST, T('gCcMonth', 'tháng')), null); })() : ''}
          <div id="g-mo-info" aria-live="polite">${A.gMoInfo(m0, exam, gm)}</div></div>
        <p class="muted g-note">${esc(T('gMoNote2', 'Bạn chưa biết nên học mấy tháng?'))} <a href="${cat ? '#/' : A.url.goal(exam)}">${esc(T('gMoFind', 'Trả lời 4 câu để app gợi ý'))}</a></p></section>`; })() : '';
      if (cat) return `${A.earlyBanner()}<section class="card pad g-cat"><div class="g-q"><b>${esc(T('gExamQ', 'Bạn thi gì?'))}</b>${seg}</div><p class="muted">${esc(T('gCatSub', 'Chưa biết nên học gì?'))} <a href="#/tu-van">${esc(T('gCatFind', 'Tư vấn lộ trình'))}</a></p></section>${exam ? cmp + plans + moPlans + fast : ''}${foot}`;
      return `${A.earlyBanner()}${heroA}${A.gTryStrip(exam, tc, tt1, done)}${cmp}${modsA}${plans}${moPlans}${fast}${A.gTiers(exam)}${foot}`;
    },
    onInput(e) { const r = e.target; if (!r || !r.dataset || r.dataset.gr !== 'gmo') return; const m = r.dataset.stops.split(',').map(Number)[+r.value], ex = A.guestExam(); /* chữ trên thanh, màu thanh: bộ chung ở goal.js */
      try { sessionStorage.setItem('itts-g-mo', m); } catch (x) { /* bỏ qua */ } const el = document.getElementById('g-mo-info'); if (el) el.innerHTML = A.gMoInfo(m, GX().includes(ex) ? ex : GX()[0]); },
    onClick(b) { if (b.hasAttribute('data-gzalo') && A.zaloAsk) { const ex = A.guestExam(), r = document.getElementById('gl-r-gmo'), rv = r ? r.dataset.stops.split(',')[+r.value] : ''; const P = rv && A.monthPlan ? A.monthPlan(+rv, ex) : null; A.zaloAsk(GX().includes(ex) ? { topic: A.uiTx('zsCat', { kythi: ex }), lines: [P ? A.uiTx('zsMo', { thang: rv, gia: A.money(P.price) }) : ''] } : { ask: A.uiTx('zsExamNo') }); return false; }
      if (b.dataset.gmobuy) { const ex0 = A.guestExam(), ex = GX().includes(ex0) ? ex0 : GX()[0], cid = (A.pathOf(ex) || [])[0]; if (cid && A.checkout) A.checkout({ items: [{ cid, plan: 'mo:' + b.dataset.gmobuy }] }); return false; }
      if (b.dataset.gexam) { A.setGuestExam(b.dataset.gexam); if (A.goalState && b.dataset.gexam !== '?' && A.goalState.get().exam !== b.dataset.gexam) A.goalState.set({ exam: b.dataset.gexam, goal: '', now: '', tested: '' }); return true; }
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
    const AK = ((A.mq.read() || {}).asks || []).filter((a) => a.me), moi = AK.filter((a) => a.status === 'ans' && !a.seen).length, tre = AK.some((a) => A.mq.askLate && A.mq.askLate(a));
    if (moi) return { k: 'ans' + moi, top: true, on: true, t: U('hmMAnsT', 'Mentor đã trả lời bạn'), sub: U('hmMAnsS', '{n} câu trả lời mới, bấm để đọc').replace('{n}', moi) };
    if (tre) return { k: 'late', top: true, on: false, t: U('hmMLateT', 'Mentor trả lời trễ'), sub: U('hmMLateS', 'Bạn bấm vào để nhắn trung tâm nhắc giúp nhé') };
    if (has) {
      const on = !!A.mq.nowSlot() && !A.mq.late(''), gift = !!R.gift;
      if (on) return { k: 'on' + (gift ? 'g' : ''), top: true, on, t: U('hmMOnT', 'Mentor đang trực'), sub: gift ? U('hmMOnGift', 'Vào hàng chờ để gọi video với Mentor. Hôm nào gọi thì trừ một ngày bạn đang có') : U('hmMOn', 'Vào hàng chờ để gọi video với Mentor, hoặc nhắn câu hỏi') };
      /* Đang trong khung giờ mà Mentor chưa vào ca hoặc hàng đã đủ người kịp gặp: không ghi "mở lại" ca sau cho khỏi hiểu là cả buổi đã đóng.
         Chưa có lịch ca sau: câu riêng, không ghép "mở lại" với câu "chưa có lịch" */
      const inH = !!(A.mq.hoursNow && A.mq.hoursNow()), nx = !!(A.mq.nextSlot && A.mq.nextSlot()), msg = gift ? '' : ' ' + U('hmMText', 'Bạn vẫn nhắn câu hỏi được.');
      const chua = !!(A.mq.loading && A.mq.loading()); /* chưa hỏi được máy chủ: không nói Mentor chưa vào phòng */
      const sub = inH && chua ? U('hmMText', 'Bạn vẫn nhắn câu hỏi được.') : inH && !A.mq.nowSlot() ? U('hmMNot', 'Mentor chưa vào phòng.') + msg : inH ? U('hmMWait', 'Phòng Mentor hiện chưa nhận thêm người. Bấm để xem hàng chờ.') : nx ? U('hmMOff', 'Mentor trực lại {luc}.').replace('{luc}', A.mq.nextTxt()) + msg : U('hmMOffNone', 'Giờ gặp Mentor sắp tới được báo ở trang Hỏi Mentor.') + msg;
      return { k: 'off' + (chua ? 'w' : '') + (gift ? 'g' : '') + (inH ? 'h' : nx ? 'n' : ''), top: false, on, t: U('hmMT', 'Hỏi Mentor'), sub };
    }
    if (M.pend) return null;
    /* Chỉ báo "gói đã hết" cho người từng mua gói Mentor (không tính buổi quà Trọn bộ) */
    if (M.unl || (M.buys || []).some((x) => !A.mentorGift || !A.mentorGift(x))) return { k: 'exp', top: false, on: false, t: U('hmMExpT', 'Gói Mentor đã hết'), sub: U('hmMExp', 'Nếu cần hỏi tiếp, bạn xem các gói Mentor nhé') };
    if (!owns) return null;
    const f = A.mq.freeLeft ? A.mq.freeLeft() : 0;
    return { k: 'free' + (f ? 1 : 0), top: false, on: false, t: U('hmMT', 'Hỏi Mentor'), sub: f ? U('hmMFree', 'Bạn được hỏi thử {n} câu miễn phí').replace('{n}', f) : U('hmMNone', 'Bạn có thể hỏi bài và nhờ Mentor chữa bài Viết, Nói. Xem các gói Mentor') };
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
  A.views.home = () => (A.auth && A.auth.guest ? (A.views.guestFind && A.goalState && A.goalState.on() ? A.views.guestFind() : A.views.guestHome()) : {
    title: 'Trang chủ', edit: () => '#/chu-giao-dien',
    html() {
      const st = store.get(), name = st.profile.name || 'bạn';
      const H = A.heroCta(), mc = H.c ? H.c.id : A.MAIN_COURSE;
      const U2 = (k, d) => (A.UI_TEXT || {})[k] || d, owns = A.COURSES.some((c) => c.owned), mineMods = Object.values(A.MODULES || {}).filter((M) => !A.modOwned(M.id)), ac = A.account(), b1 = owns && H.c ? A.sessionsOf(H.c.id)[0] : null;
      const HM = A.homeMentorState ? A.homeMentorState(owns) : null, hmTop = HM && HM.top ? A.homeMentor(HM) : '', hmLow = HM && !HM.top ? A.homeMentor(HM) : '', mHas = (A.mentor && A.mq) ? A.mq.right().ok || !!A.mentor().pend : false;
      homeMentorWatch();
      const away = H.mine && A.awayDays ? A.awayDays() : 0, back = away >= 2; /* nghỉ từ 2 ngày trọn: chào ngắn, nút chính là việc 5 phút (VSTEP, có Luyện nhanh) */
      const days = st.profile.examDate ? Math.ceil((new Date(st.profile.examDate) - new Date(A.today())) / 864e5) : null;
      /* Nút thứ hai: người học hai kỳ thi có lối vào buổi kế tiếp của kỳ thi kia; còn lại là Luyện tập */
      const oth = H.mine && [...new Set(A.COURSES.map((c) => c.exam))].flatMap((e) => (e === H.c.exam ? [] : A.goalLegs(e).L)).concat(A.COURSES).map((c) => (c.owned && c.exam !== H.c.exam && A.courseAccess(c.id) === 'on' ? { c, s: nextSession(c.id) } : null)).find((x) => x && x.s);
      const quick = back && H.s && !H.renew && A.openQs && H.c.exam === 'VSTEP'; const second = H.alt ? `<a class="btn b-o" href="${H.alt.href}">${esc(H.alt.btn)}</a>` : oth ? `<a class="btn b-o" href="${A.url.lesson(oth.s.id)}">${esc(oth.c.exam)}: Bài ${oth.s.no}</a>` : A.testExams(A.PRACTICE).length && H.href !== '#/luyen-tap' ? '<a class="btn b-o" href="#/luyen-tap">Luyện tập</a>' : '';
      /* Quay lại giữa buổi: nói đang dở phần nào và còn mấy câu sai của buổi đó, để biết bấm Học tiếp là vào đâu */
      const dangDo = H.s && H.started && H.mine ? (() => { const L = store.get().lessons[H.s.id] || {}, NP = H.s.parts.length, i = A.sesAt(H.s), w = A.mistakes ? A.mistakes.count(H.s) : 0; return [i >= 0 ? A.uiTx('heroPart', { i: i + 1, n: NP, ten: H.s.parts[i].title || H.s.parts[i].name }) : '', w ? A.uiTx('heroWrong', { n: w }) : ''].filter(Boolean).join('. '); })() : '';
      const hoi = A.startAskAll();
      return `${A.ordCard ? A.ordCard() : '' /* đơn chờ xác nhận là điều học viên mở app để xem: nằm trên cùng */}${hoi}
      ${hoi ? '' /* đang hỏi bắt đầu từ chặng nào thì chưa ghi sẵn chặng, chưa mời học bài: hai chỗ sẽ nói khác nhau */ : A.hz({ tour: '', beTour: 'buddy', mood: H.renew ? 'think' : 'hi', k: `<span>${greet()}, ${esc(name)}</span>${A.titles ? A.titles.chip() : ''}`,
        t: H.s ? `${esc(A.uiTx('hzLesson', { n: H.s.no }))}<br>${esc(H.s.title)}` : H.renew ? esc(A.uiTx('hzExpired')) : esc(!owns && !H.mine ? A.uiTx('heroNewT') : (A.UI_TEXT || {}).heroTitle || 'Hôm nay bạn học gì?'),
        s: `${quick ? esc(A.uiTx('hzBack', { n: away })) : esc(dangDo || H.note)}${!quick && days != null && days >= 0 && H.mine && !(A.planCard && owns) ? esc(A.uiTx('heroDays', { n: days })) : ''}.`,
        mid: H.c && H.mine ? A.hzSteps(A.sessionsOf(H.c.id), A.courseTotalN(H.c), H.s, A.courseDoneTx(H.c) + (((I) => (I.from && I.to ? ' chặng ' + I.from + ' → ' + I.to : ''))((A.COURSE_INFO || {})[H.c.id] || {}))) : '',
        cta: quick ? `<a class="btn b-r" data-tour-at="resume" href="#/luyen-tap/luyen-nhanh">${esc(A.uiTx('hzBack5'))} ${icon.next(18)}</a>` : `<a class="btn b-r"${H.s ? ' data-tour-at="resume"' : '' /* bước tour nói về nút Học tiếp */}${H.renew ? ` data-renew="${esc(H.renew)}"` : ''} href="${H.href}">${esc(H.s ? A.uiTx(H.started ? 'hzGoOn' : 'hzStart') : H.btn)} ${icon.next(18)}</a>`, more: quick ? `<a class="btn b-o" href="${H.href}">${esc(A.uiTx('hzLesson', { n: H.s.no }))}</a>` : second,
        say: `${H.renew ? esc(A.uiTx('hzExpSay')) : A.line('hi', new Date().getDate())} <a class="hz-chg" href="#/ho-so/ban-dong-hanh">${esc(A.uiTx('hzBuddy'))}</a>` })}
      ${A.afiPickNote ? A.afiPickNote() : ''}${owns && A.account().active.length ? A.expiryNote() : '' /* hết hạn hẳn: khối đầu trang đã có nút Gia hạn */}
      ${A.tkNote ? A.tkNote() : ''}${owns || !A.hasAccount() ? '' : A.accountCard()}
      ${!A.hien('thu') ? '' : `<section class="card pad f-open"><h2>${esc(owns ? A.uiTx('fHomeTExp') : U2('fHomeT', 'Dùng thử miễn phí'))}</h2><div class="f-open-g">${[owns && b1 ? ['book', A.didSes(b1.id) ? 'fHomeE' : 'fHomeE0', 'Học lại Bài 1', A.url.lesson(b1.id)] : null, ['test', owns ? 'fHomeAExp' : 'fHomeA', 'Đề luyện tập dùng thử', '#/luyen-tap'], ['timer', owns ? 'fHomeBExp' : 'fHomeB', 'Đề thi thử dùng thử', '#/thi-thu'], ['mentor', 'fHomeD', 'Hỏi Mentor {n} câu miễn phí', '#/hoi-mentor']].filter((x) => x && !(x[0] === 'mentor' && (owns || mHas || (A.mq && A.mq.freeLeft && !A.mq.freeLeft())))).map((x) => `<a class="gt-s" href="${x[3]}"><span class="gt-s-ic">${icon[x[0]](20)}</span><span><b>${esc(String(U2(x[1], x[2])).replace('{n}', A.mq && A.mq.freeLeft ? A.mq.freeLeft() : 1) /* hết câu thử hay đã có gói Mentor thì ẩn ô này (filter ở trên) */)}</b></span>${icon.next(16)}</a>`).join('')}</div></section>`}
      ${A.earlyBanner()}
      ${A.planCard && (!H.renew || (days != null && days < 0)) ? A.planCard() : '' /* đang hết hạn: không giao việc hôm nay; qua ngày thi thì vẫn hỏi kết quả */}
      ${A.examRegReminder ? A.examRegReminder() : ''}
      ${A.todoTiles ? A.todoTiles(hmTop || hmLow) : hmTop || hmLow}
      <span data-hm-home hidden></span>${owns ? A.accountCard() : ''}
      ${owns ? `<section class="stack">
        <div class="sec-h"><h2>${esc(A.loaiHV() === 'het' ? A.uiTx(A.daLam() ? 'homeMineExp' : 'homeMineExp0') : U2('homeMine', 'Chặng đang học'))}</h2><a class="muted" style="font-size:14px" href="#/khoa-hoc">Xem tất cả</a></div>
        <div class="grid g-2">${homeLegs().map((c) => A.courseCard(c)).join('')}</div>
      </section>` : ''}
      ${mineMods.length && !A.hien('moduleThu') && A.gModsRow ? A.gModsRow(mineMods, U2('mineMods', 'Module luyện thêm')) : mineMods.length && A.gModsSection ? A.gModsSection(mineMods.slice(0, 3), U2('mineMods', 'Module luyện thêm'), !ac.endWait && ac.left > 0 && ac.left <= 30 ? A.uiTx('mineModsHan', { gia: A.money(A.MODULE_PRICE || 0), ngay: A.fmtDate(ac.end) }) : U2('mineModsSub', 'Bạn thử được ngay tại đây. Mỗi module giá {gia}, dùng được khi bạn có khóa học còn hạn.').replace('{gia}', A.money(A.MODULE_PRICE || 0))) : ''}`;
    },
    onClick(b) { if (A.planClick && A.planClick(b)) return true; }
  });
  /* Đã học mấy buổi trên tổng số buổi: MỘT cách tính cho mọi màn, nên số % luôn khớp dòng "Đã học n/tổng buổi". % câu đúng nằm ở từng buổi, không trộn vào đây */
  A.courseDoneN = (c) => (A.courseHasLessons(c) ? A.sessionsOf(c.id).filter((s) => A.sessionStats(s).done).length : 0);
  A.courseTotalN = (c) => Math.max(+c.sessions || 0, A.sessionsOf(c.id).length);
  A.courseProgress = (c) => { const t = A.courseTotalN(c); return t ? Math.round(A.courseDoneN(c) / t * 100) : 0; };
  /* Các chặng tính vào mục tiêu của một kỳ thi: khóa đã mua còn hạn, từ thấp tới đầu ra học viên chọn (chọn B1 mà đã mua cả B2 thì dừng ở B1; học xong B1 rồi thì tính tiếp chặng sau).
     Trang Khóa học và Lộ trình đến ngày thi cùng gọi hàm này nên số buổi luôn khớp. Khóa nhịp nhanh (altOf) trùng chặng đã có thì không cộng đôi. goal: đầu ra để ghi trên màn */
  A.goalLegs = (ex) => {
    const did = (c) => A.sessionsOf(c.id).some((s) => A.didSes(s.id));
    const own = A.COURSES.filter((c) => c.owned && c.exam === ex), on = own.filter((c) => A.courseAccess(c.id) === 'on'), P = A.pathOf ? A.pathOf(ex) : [], rk = (c) => { const i = P.indexOf(c.id); return i >= 0 ? i : c.altOf && P.includes(c.altOf) ? P.indexOf(c.altOf) + 0.5 : 99; };
    const L = (on.length ? on : own).sort((a, b) => rk(a) - rk(b)).filter((c, i, all) => (c.id === (A.startOf ? A.startOf(ex) : '') ? true : !(c.altOf && all.some((x) => x.id === c.altOf)) && !all.some((x) => x.altOf === c.id && A.startOf && A.startOf(ex) === x.id))); /* đang học nhịp nhanh thì bỏ chặng gốc cùng đoạn, còn lại bỏ nhịp nhanh */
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
    const tb = Q && !Q.has ? `<div class="pr-old pr-tb">${Q.from.length ? 'Nâng lên' : 'hoặc'} Trọn bộ ${Q.path.length} khóa ${esc(c.exam)}: ${A.money(Q.price)}</div>` : '';
    const it0 = c && A.account && A.account().items.find((x) => x.cid === c.id), EP = A.earlyPrice(P[0], !!(it0 && (it0.left > 0 || it0.bundle))); /* cùng quy tắc với A.orderCalc: khóa lẻ hết hạn được giá Early bird, gia hạn khóa còn hạn / Trọn bộ giữ giá thường */ if (EP != null) { const E = A.early(); return `<b><s>${A.money(P[0].price)}</s>${A.money(EP)}<span class="pr-per"> ${esc(A.perLe(P[0].months))}</span></b><div class="pr-old pr-offer">${icon.sparkle(13)} ${esc(E.label)}: Khóa lẻ ${A.money(EP)}</div>${leOr(P.slice(1))}${tb}${A.upCountdown(E.end)}`; }
    const [a, ...r] = P; return `<b>${A.money(a.price)}<span class="pr-per"> ${esc(A.perLe(a.months))}</span></b>${leOr(r)}${tb}`; };
  /* Thời lượng một buổi tự học: trung bình thời lượng các buổi đã soạn của khóa, chưa có thì 45 phút (mức chuẩn của một buổi handout) */
  A.lessonMins = (c) => { const id = c && typeof c === 'object' ? c.id : c; /* nhận cả mã khóa (website đồng bộ gọi bằng mã) */ const L = (A.sessionsOf ? A.sessionsOf(id) : []).filter((s) => s.mins); return L.length ? Math.round(L.reduce((t, s) => t + s.mins, 0) / L.length / 5) * 5 : 45; };
  /* Thời lượng một buổi để hiện cho học viên: khóa có c.mins (theo chính sách khóa của sale, vd 120 = 2 giờ/buổi, sửa ở admin › Thông tin khóa) thì dùng số đó;
     không thấp hơn số giờ một buổi của công thức tư vấn.
     SỐ GIỜ MỘT NGUỒN (vòng 3, 23/12/2026): tư vấn tính mỗi buổi GOAL.hoursPerSession giờ (học trên app + ôn, làm bài tập). Mọi màn nói số phút của phần, buổi, chặng đọc từ
     bốn hàm dưới đây: A.HBM (phút một buổi), A.partMins (phút từng phần), A.sesOwnMins (phút của một buổi), A.sesMins (một buổi của chặng). Buổi dài buổi ngắn vẫn khác nhau,
     nhưng cộng cả chặng thì đúng bằng số buổi × số giờ một buổi như tư vấn. A.lessonMins giữ nghĩa cũ: riêng phần bài soạn trên app. Kiểm: scripts/so-gio-test.js */
  A.HBM = () => (+(A.GOAL || {}).hoursPerSession || 2) * 60;
  const pSum = (s) => { const M = (s.parts || []).map((p) => +p.mins || 0); return M.length && M.every((m) => m > 0) ? M.reduce((a, b) => a + b, 0) : 0; }, SCL = {};
  A.partScale = (cid) => { const c = SCL[cid], now = Date.now(); if (c && now - c.at < 500) return c.k; const L = A.sessionsOf(cid).map(pSum).filter(Boolean), t = L.reduce((a, b) => a + b, 0), k = t ? L.length * A.HBM() / t : 1; SCL[cid] = { at: now, k }; return k; };
  A.partMins = (s) => { if (!pSum(s)) return null; const k = A.partScale(A.courseOfSession(s.id)); return s.parts.map((p) => p.mins * k); };
  A.sesOwnMins = (s) => { const M = A.partMins(s); return M ? Math.max(5, Math.round(M.reduce((a, b) => a + b, 0) / 5) * 5) : A.HBM(); };
  A.sesMins = (c) => { const x = c && typeof c === 'object' ? c : A.findCourse(c); return Math.max((x && +x.mins) || 0, A.HBM()); };
  /* Số phần của mỗi buổi, lấy từ bài thật (câu giới thiệu ở trang chặng) */
  A.partsTx = (c) => { const N = A.sessionsOf(c.id).map((s) => (s.parts || []).length).filter(Boolean); if (!N.length) return ''; const a = Math.min(...N), b = Math.max(...N); return a === b ? String(a) : A.uiTx('partRange', { a, b }); };
  A.sesLen = (c, cap) => { const x = c && typeof c === 'object' ? c : A.findCourse(c), m = A.sesMins(x || c), t = m >= 60 && m % 60 === 0 ? m / 60 + ' giờ' : m + ' phút', s = t; return cap ? s[0].toUpperCase() + s.slice(1) : s; };
  /* Chặng đã có mà app chưa có buổi nào: không ghi "Đang mở" */
  const ownTag = (c) => (c && !A.courseHasLessons(c) ? T_('stageSoon', 'Đang soạn bài') : T_('stageOpen', 'Đang mở')), ownCls = (c) => (c && !A.courseHasLessons(c) ? 't-gray' : 't-grn'), ownIc = (c) => (c && !A.courseHasLessons(c) ? icon.clock(13) : icon.check(13));
  A.courseCard = (c, detail, reco) => {
    const p = A.courseProgress(c);
    const status = !c.owned ? `<span class="tag t-gray">Chưa mua</span>` : A.courseAccess(c.id) === 'exp' ? `<span class="tag t-red">${esc(T_('mapExp', 'Đã hết hạn'))}</span>` : `<span class="tag ${ownCls(c)}">${ownIc(c)} ${esc(ownTag(c))}</span>`;
    const info = detail ? `<div class="c-info"><div><small>Số ${A.sesW(c)}</small><b>${c.sessions} ${A.sesW(c)}</b></div><div><small>Mỗi bài</small><b>${A.sesLen(c, 1)}</b></div><div><small>Mục tiêu</small><b>${esc(c.targetName)}</b></div><div><small>Thang điểm</small><b>${A.escNw(c.band)}</b></div></div>` : `<p class="c-band">${c.targetName.includes(c.target) ? '' : esc(c.targetName) + ' · '}${esc(c.band)}</p>`;
    const foot = !c.owned
      ? `<div class="price"><div class="pr-l">${A.planPrice(c)}<small class="muted">${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}/${A.curClass(c) ? 'buổi' : 'bài học'}</small></div><span class="pr-acts">${A.monthsOn && A.monthsOn() ? `<span class="btn b-r btn-sm" role="button" data-checkout="${c.id}">${esc((A.auth && A.auth.guest ? T_('gNavFind', 'Tư vấn lộ trình') : T_('cdMonthBtn', 'Chọn lộ trình')))}</span>` : ''}${A.monthsOn && A.monthsOn() ? '' : A.cart && A.cart.has(c.id) ? `<span class="btn btn-sm b-o co-incart" role="button" data-gocart>${icon.check(14)} Trong giỏ</span>` : `<span class="btn btn-sm b-o pr-cart" role="button" data-addcart="${c.id}" aria-label="Thêm ${esc(A.courseName(c))} vào giỏ" title="Thêm vào giỏ">${icon.cart(16)}<span class="vh">Thêm vào giỏ</span></span>`}${A.monthsOn && A.monthsOn() ? '' : `<span class="btn b-r btn-sm" role="button" data-checkout="${c.id}">Mua ngay</span>`}</span></div>`
      : A.courseHasLessons(c)
        ? `<div class="stack" style="gap:6px"><div class="row" style="font-size:13px"><span class="muted">${esc(A.courseDoneTx(c))}</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div>${c.owned && A.titles ? A.titles.hint(c.id) : ''}<span class="btn ${A.courseAccess(c.id) === 'exp' ? 'b-o' : 'b-r'} c-go">${esc(A.uiTx(A.courseAccess(c.id) === 'exp' ? 'ccSeeExp' : 'ccGo'))} ${icon.next()}</span>`
        : `<div class="stack" style="gap:10px;margin-top:auto"><span class="muted" style="font-size:13px">Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó.</span><span class="btn b-o c-go">Xem chặng ${icon.next()}</span></div>`;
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
    const T = A.UI_TEXT || {}, S = has ? A.sessionsOf(c.id) : [];
    const nx = S.find((s) => !A.sessionStats(s).done);
    const started = S.some((s) => A.sessionStats(s).started);
    const nextRow = has ? `<div class="c-next"><small>${esc(nx ? (started ? T.ownedNext || 'Học tiếp' : T.ownedStart || 'Bắt đầu từ') : T.ownedAllDone || 'Đã học xong chặng này')}</small>${nx ? `<b>Bài ${nx.no} · ${esc(nx.title)}</b>` : ''}</div>` : '';
    const doneTx = A.courseDoneTx(c);
    return `<a class="course-card mini owned" href="#/khoa-hoc/${c.id}" data-tour-at="owned">${A.courseCover(c)}
      <div class="c-head"><h3>${esc(A.courseName(c))}</h3>${exp ? `<span class="tag t-red">${esc(T.mapExp || 'Đã hết hạn')}</span>` : `<span class="tag ${ownCls(c)}">${ownIc(c)} ${esc(ownTag(c))}</span>`}</div>
      <div class="c-info"><div><small>Mục tiêu</small><b>${esc(c.targetName)}</b></div><div><small>Thang điểm</small><b>${A.escNw(c.band)}</b></div><div><small>Số ${A.sesW(c)}</small><b>${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}</b></div><div><small>Học tới ngày</small><b${it && it.left <= 0 ? ' class="c-exp"' : ''}>${esc(until)}</b></div>${nextRow}</div>
      ${has ? `<div class="stack c-prog" style="gap:6px"><div class="row" style="font-size:13px"><span class="muted">${esc(doneTx)}</span><b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div></div>` : '<span class="muted c-prog" style="font-size:13px">Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó.</span>'}
      ${exp ? `<span class="btn b-r c-go" role="button" data-renew="${c.id}">${esc(T.mapRenew || 'Gia hạn')} ${icon.next()}</span>` : `<span class="btn ${has ? 'b-r' : 'b-o'} c-go">${has ? 'Vào học' : 'Xem chặng'} ${icon.next()}</span>`}</a>`;
  };
  /* Bán theo tháng (anh 22/12/2026: "đã sở hữu này lỗi thời chưa", học theo mục tiêu đầu ra): tab của tôi gom các khóa đã có theo kỳ thi
     thành một thẻ "Mục tiêu VSTEP B2": tiến độ cả lộ trình, hạn, buổi học tiếp; bên dưới là các chặng đã có (khóa mua lẻ trước đây giữ hạn riêng, vẫn mở trang khóa được);
     việc tiếp theo là gia hạn thêm tháng (Mua thêm) hoặc nâng đầu ra (trang chọn lộ trình). Chữ: admin › Chữ trên app (own*). */
  /* Trang chủ chỉ bày chặng nằm trên đường tới mục tiêu và chặng đã học dở; chặng đã mua ngoài mục tiêu xem ở Khóa học */
  /* Trang chủ: mỗi kỳ thi một chặng đang học, tối đa hai; đủ mọi chặng xem ở Khóa học (vòng chấm 2: tài khoản 11 chặng, Trang chủ dài 6.600px) */
  const homeLegs = () => { const my = A.myCourse(), live = (c) => A.courseAccess(c.id) === 'on', out = [A.findCourse(my)].filter(Boolean); A.studyExams().forEach((e) => { if (out.some((c) => c.exam === e)) return; const L = A.goalLegs(e).L.filter((c) => live(c) && A.courseHasLessons(c)), c = L.find((x) => A.courseDoneN(x) < A.courseTotalN(x)) || L[0]; if (c) out.push(c); }); return out.slice(0, 2); };
  /* Gói chung VSTEP và APTIS: kỳ thi có trong gói mà học viên chưa theo thì một dòng mời xem lộ trình, không bày cả thẻ 0% */
  const packMore = (X) => { const S = A.studyExams(), N = X.filter((e) => !S.includes(e) && A.packTerm(e).has); return N.map((e) => `<div class="card pad row pk-more"><span>${esc(A.uiTx('packMore', { kythi: e }))}</span><a class="btn btn-sm b-o" href="${A.url.goal ? A.url.goal(e) : '#/khoa-hoc'}">${esc(A.uiTx('packMoreBtn', { kythi: e }))}</a></div>`).join(''); };
  A.goalOwnCard = (ex) => {
    const T = A.UI_TEXT || {}, P = A.pathOf ? A.pathOf(ex) : [], rk = (c) => { const i = P.indexOf(c.id); return i < 0 ? 99 : i; };
    const cs = A.COURSES.filter((c) => c.owned && c.exam === ex).sort((a, b) => rk(a) - rk(b)); if (!cs.length) return '';
    const IT = (A.account ? A.account().items || [] : []).filter((x) => cs.some((c) => c.id === x.cid)), best = IT.slice().sort((a, b) => (b.left || 0) - (a.left || 0))[0];
    const top = cs.filter((c) => rk(c) < 99).pop() || cs[cs.length - 1], exp = !!(best && best.left <= 0);
    const st = (c) => { const S = A.courseHasLessons(c) ? A.sessionsOf(c.id) : []; return { S, done: S.filter((x) => A.sessionStats(x).done).length }; };
    const SS = cs.map((c) => Object.assign({ c }, st(c))), GL = A.goalLegs(ex), tot = GL.L.reduce((n, c) => n + A.courseTotalN(c), 0), dn = GL.L.reduce((n, c) => n + A.courseDoneN(c), 0), pc = tot ? Math.round(dn / tot * 100) : 0;
    const my = A.myCourse && A.myCourse(), con = (x) => x.S.length && x.done < x.S.length, trong = SS.filter((x) => GL.L.some((c) => c.id === x.c.id)); /* đang học kỳ thi khác: thẻ này vẫn ở đúng chặng đang dở, rồi tới chặng đầu trong lộ trình, không nhảy về chặng trước mức bắt đầu */
    const cur = SS.find((x) => x.c.id === my) || trong.find((x) => con(x) && x.done) || trong.find(con) || SS.find(con) || SS[0];
    const nx = cur.S.find((x) => !A.sessionStats(x).done);
    const fill = (t, v) => String(t).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
    const stg = (c) => { const I = (A.COURSE_INFO || {})[c.id]; return I && I.from && I.to ? I.from + ' → ' + I.to : c.target; };
    /* Mục tiêu là đích học viên chọn (A.targetField: đổi ở Lộ trình, Hồ sơ, trang mục tiêu), không lấy đầu ra của khóa đã mua; chặng đang học ghi riêng (đợt kiểm UX 22/12/2026) */
    const goalV = GL.goal || top.target;
    const ends = new Set(IT.map((x) => (x.end ? A.fmtDate(x.end) : ''))), until = best && best.end ? (best.left > 0 ? A.endTx(best).replace(/^./, (x) => x.toUpperCase()) : T.mapExp || 'Đã hết hạn') : '—';
    const rows = SS.map((x) => { const it = IT.find((y) => y.cid === x.c.id); return `<a class="gl-ci" href="#/khoa-hoc/${x.c.id}"><span class="gl-cit"><b>${esc(fill(T.ownStage || 'Chặng {chang}', { chang: stg(x.c) }))}</b><small>${esc([A.pathOf && SS.length > A.pathOf(ex).length && !A.pathOf(ex).includes(x.c.id) ? A.uiTx('ownAlt') : '', fill(T.ownedDone || 'Đã học {n}/{tong} bài', { n: x.done, tong: x.c.sessions }), x.c.altOf && !GL.L.some((c) => c.id === x.c.id) && (A.pathOf(ex).includes(x.c.id)) ? A.uiTx('ownAlt') : GL.L.length && rk(x.c) < 99 && rk(x.c) > Math.max(...GL.L.map(rk)) ? fill(T.ownPast || 'Sau mục tiêu {daura}', { daura: goalV }) : GL.L.length && rk(x.c) < Math.min(...GL.L.map(rk)) ? T.ownPre || 'Trước mức bắt đầu' : '', ends.size > 1 && it && it.end ? (it.left > 0 ? (it.wait ? A.endTx(it) : A.uiTx('ownTill', { ngay: A.endTx(it) })) : T.mapExp || 'Đã hết hạn') : ''].filter(Boolean).join(' · '))}</small></span>${icon.next(16)}</a>`; }).join('');
    const need = !!(A.startNeed && A.startNeed(ex)); /* chưa hỏi học từ chặng nào: thẻ hỏi nằm ngay trên, không ghi sẵn chặng đang học */
    /* Bậc thang: từ mức lúc bắt đầu tới đích, chỉ khi các chặng nối liền nhau */
    const LG = GL.L.length ? GL.L : [cur.c], inf = (c) => (A.COURSE_INFO || {})[c.id] || {}, legI = Math.max(0, LG.findIndex((c) => c.id === cur.c.id)), fin = !exp && !nx && cur.S.length && LG.every((c) => A.courseTotalN(c) && A.courseDoneN(c) >= A.courseTotalN(c));
    const nextLeg = LG[legI + 1], stair = need || !LG.every((c) => inf(c).from && inf(c).to) ? '' : A.hzStair([{ t: inf(LG[0]).from, p: 100 }].concat(LG.map((c) => ({ t: inf(c).to, k: inf(c).from + ' → ' + inf(c).to, p: Math.round(A.courseDoneN(c) / Math.max(1, A.courseTotalN(c)) * 100), href: '#/khoa-hoc/' + c.id, tip: A.courseDoneTx(c) }))), fin ? LG.length : legI, exp ? 'think' : fin ? 'cheer' : 'happy');
    const soon = !exp && best && !best.wait && best.left <= 14; /* sắp hết hạn mới nhắc gia hạn bằng nút; còn xa thì chỉ là một dòng link */
    const goalT = fill(T.ownGoal || 'Mục tiêu {kythi} {daura}', { kythi: ex, daura: goalV }), chg = `<a class="b-link g-own-chg" href="${A.url.goal ? A.url.goal(ex) : '#/khoa-hoc'}">${esc(T.ownGoalChg || 'Đổi mục tiêu')}</a>${A.startWhole && A.startWhole(ex) && !need ? `<button type="button" class="b-link g-own-chg" data-stpick="${esc(ex)}">${esc(A.uiTx('stChange'))}</button>` : ''}`;
    /* Có từ 2 kỳ thi (anh 23/12/2026: "background giống nhau nên nhìn ko phân biệt được"): mỗi kỳ thi một nền nhạt, họa tiết riêng theo màu kỳ thi (A.EXAMS[ex].color), tên kỳ thi to ở đầu thẻ */
    const exC = ((A.EXAMS || {})[ex] || {}).color || '', exOn = !!exC && new Set(A.COURSES.filter((c) => c && c.owned).map((c) => c.exam)).size > 1; /* đếm kỳ thi thật có khóa (không theo ownExamsOnly) */
    /* Đã nhận lộ trình mà hạn không đủ (bấm Học luôn, chưa gia hạn): nhắc đúng con số của form tư vấn, chỉ ở kỳ thi đang theo */
    const FS = !exp && !need && A.goalLeft && A.goalState && A.focusExam() === ex ? A.goalState.saved() : null, FR = FS && FS.exam === ex && String(FS.goal) === String(goalV) && (FS.now || FS.tested) ? A.goalLeft(A.goalState.run(Object.assign(A.goalState.get(), { whenMode: 'none' }))) : null, thieu = FR && FR.st === 'thieu' ? A.uiTx('ownShort', { con: FR.conNgay, can: FR.canNgay }) : '';
    return `<section class="g-own1 stack${exOn ? ' ex-on' : ''}" data-tour-at="owned" data-ex="${esc(ex)}"${exOn && exC ? ` style="--ex:${esc(exC)}"` : ''}>${A.hz({ mood: exp ? 'think' : 'happy',
        k: exOn ? `<span class="ex-chip">${esc(ex)}</span>${need ? '' : `<span>${esc(fill(T.ownGoalX || 'Mục tiêu {daura}', { daura: goalV }))}</span>`}` : need ? '' : `<span>${esc(goalT)}</span>` /* need: tiêu đề đã là mục tiêu, không lặp */,
        t: exp ? esc(A.uiTx('hzExpired')) : nx && !need ? `${esc(A.uiTx('hzLesson', { n: nx.no }))} · ${esc(nx.title)}` : esc(fin ? A.uiTx('hzGoalDone', { muc: goalV }) : cur.S.length && !need ? A.uiTx('hzAllDone') : goalT),
        s: exp ? esc(`${A.courseDoneTx(cur.c)}. ${A.uiTx('hzExpiredS')}`) : need ? '' : esc(`${fill(T.ownStage || 'Chặng {chang}', { chang: stg(cur.c) })} · ${A.courseDoneTx(cur.c)}`),
        cls: 'hz-g' + (need ? '' : ' hz-r' + (exp || LG.length > 3 ? '' : ' hz-ngan') /* hz-ngan: dòng chặng ngắn, máy tính đặt cạnh nhãn mục tiêu */ + (stair ? ' hz-rs' : '')) /* hz-g: đủ mọi phần như cũ, chỉ thu nhỏ cỡ (app.css) */, art: stair, wide: need ? '' : A.hzRoad(cur.S, A.courseTotalN(cur.c), nx, { win: 8, key: cur.c.id, goal: stg(cur.c).split(' ').pop(), sub: store.get().profile.examDate && cur.c.id === (GL.L[GL.L.length - 1] || {}).id ? A.uiTx('hzExam', { ngay: A.fmtDate(new Date(store.get().profile.examDate)) }) : nextLeg && nextLeg.owned ? A.uiTx('ownNextLeg', { muc: inf(nextLeg).to || nextLeg.target }) : '', label: A.courseDoneTx(cur.c), open: exp ? A.uiTx('hzAllSes') : '', link: (x) => (exp ? '#/khoa-hoc/' + cur.c.id : A.url.lesson(x.id)) }),
        cta: exp ? `<button type="button" class="btn b-r" data-renew="${top.id}">${esc(T.mapRenew || 'Gia hạn')}</button>` : nx && !need ? `<a class="btn b-r" href="${A.url.lesson(nx.id)}">${esc(A.uiTx(A.sessionStats(nx).started ? 'hzGoOn' : 'hzStart'))} ${icon.next(18)}</a>` : fin ? `<a class="btn b-r" href="#/thi-thu">${esc(T.heroDoneBtn || 'Vào thi thử')} ${icon.next(18)}</a>` : '',
        more: `<a class="btn b-o" href="#/khoa-hoc/${cur.c.id}">${esc(A.uiTx('hzAllSes'))}</a>` })}
      <div class="card pad g-own-info">${SS.length > 1 ? `<div class="g-own-st">${rows}</div>` : ''}<div class="g-own-l2"><span><small>${esc(T.ownTerm || 'Học tới ngày')}</small><b${exp || soon ? ' class="c-exp"' : ''}>${esc(soon ? `${until} · ${A.uiTx('ownLeft', { n: best.left })}` : until)}</b></span>${SS.length > 1 ? `<span><small>${esc(T.ownAll || 'Cả lộ trình')}</small><b>${dn}/${tot} bài</b></span>` : ''}<span class="g-own-l">${exp ? '' : `<button type="button" class="${soon ? 'btn btn-sm b-o' : 'b-link g-own-chg'}" data-renew="${top.id}" data-tour-at="goal-more">${esc(T.ownMore || 'Gia hạn')}</button>`}${chg}</span></div>${thieu ? `<p class="g-own-sh">${icon.clock(16)}<span>${esc(thieu)}</span></p>` : ''}</div></section>`;
  };
  /* Thẻ mời nâng lên Trọn bộ (A.upsell, sửa trong admin: Bán hàng › Gợi ý học tiếp): nằm cuối hàng khóa đã sở hữu.
     Khác hẳn thẻ đã sở hữu: viền nét đứt màu ưu đãi, giá Trọn bộ gạch và số phải trả sau khi trừ phần đã trả, không có tiến độ */
  A.upsellCard = () => {
    const U = A.upsell && A.upsell(); if (!U || !U.c) return '';
    const c = U.c, Q = U.quote, R = (A.recoCourses ? A.recoCourses() : []).find((x) => x.c.id === c.id);
    return `<a class="course-card mini offer" href="#/khoa-hoc/${c.id}" data-checkout="${c.id}" data-plan="${esc(U.plan.id)}" data-tour-at="upsell">${A.courseCover(c)}
      <div class="c-offer-l"><span>${icon.sparkle(14)} ${esc(U.label)}</span>${A.adminMode && A.adminMode() ? `<span class="c-offer-ed" role="button" tabindex="0" data-admat="#/uu-dai-khoa-them" title="Sửa thẻ nâng cấp trong trình soạn">${icon.pen(13)} Sửa thẻ</span>` : ''}</div>
      <div class="c-head"><h3>${esc(U.name)}</h3><span class="tag t-red">${Q.path.length} khóa</span></div>
      ${R ? `<p class="c-offer-why" data-tour-at="reco"><b>${esc((A.UPSELL || {}).recoLabel || 'Gợi ý cho bạn')}:</b> ${esc(R.why || '')}</p>` : ''}
      <p>${esc(U.text)}</p>${A.upCountdown(Q.early ? A.early().end : U.end)}
      <div class="price"><div class="pr-l"><b>${Q.price < Q.full ? `<s>${A.money(Q.full)}</s>` : ''}${A.money(Q.price)}<span class="pr-per"> ${esc(perTx('priceUp', 'trả thêm', U.plan.months))}</span></b><small class="muted">${Q.early ? esc(String((A.UI_TEXT || {}).upEarlyCard || '{label}, bạn nâng cấp với giá như người mới mua').replace('{label}', A.early().label)) : (Q.credit ? 'Đã trừ ' + A.money(Q.credit) + ' bạn trả cho ' + esc(Q.from.map((x) => x.short).join(', ')) : '') + (U.off ? ' · ưu đãi thêm ' + A.money(U.off) : '')}</small></div><span class="btn b-r btn-sm" role="button" data-checkout="${c.id}" data-plan="${esc(U.plan.id)}">${esc(U.btn)}</span></div></a>`;
  };

  /* ---------- Thông tin chi tiết khóa ---------- */
  const KIND_TAG = { test: ['t-red', 'Kiểm tra'], review: ['t-gray', 'Ôn & chữa'], learn: ['', ''] };
  A.courseDetail = (c, showAll) => {
    const I = A.COURSE_INFO[c.id]; if (!I) return '';
    const S = A.SYLLABUS[c.id] || [], path = A.PATHS[c.exam] || [], FAST = (id) => !!(A.findCourse(id) || {}).altOf; /* chặng nhịp nhanh là đường thay thế, không nằm trong chuỗi mũi tên */
    /* Chia chặng theo mốc kiểm tra thật trong lộ trình: mỗi chặng gồm các buổi học, kết thúc ở bài kiểm tra / Mock (kèm buổi chữa, ôn ngay sau đó).
       Khóa chỉ có 1 chặng (vd khóa chỉ toàn đề thi thử) thì không chia. */
    const stages = A.curStages(S);
    /* Thu gọn: trọn giai đoạn đầu (kể cả buổi kiểm tra ở cuối), dài quá thì 9 buổi */
    const g1 = stages.length > 1 ? stages[0].items.length : 0, list = showAll ? S : S.slice(0, g1 > 6 && g1 < 13 ? g1 : 9);
    /* Khóa mới mở vài buổi: buổi đã có bài bấm vào được, buổi còn soạn có ổ khóa */
    const mua = A.courseAccess(c.id) === 'on', S1 = A.sessionsOf(c.id), mo1 = new Set(S1.filter((x) => mua || A.sessionOpen(c.id, x.id)).map((x) => String(x.no))) /* chưa mua: chỉ buổi học thử bấm vào được */, dang = S1.length < S.length && mo1.size > 0 && mo1.size < S.length;
    /* Buổi demo (tên bắt đầu bằng "Demo:") đứng tạm chỗ một buổi của lộ trình: gắn nhãn riêng, nói rõ buổi thật học gì */
    const DEMO = /^Demo\s*:\s*/i, laDemo = (s) => DEMO.test(s.title || ''), hoaDau = (t) => t.charAt(0).toUpperCase() + t.slice(1), nDemo = dang ? S1.filter((s) => mo1.has(String(s.no)) && laDemo(s)).length : 0;
    const shown = new Set(list.map((x) => x[0]));
    const weeks = (stages.length > 1 ? stages : [{ items: S }]).map((g, i) => ({ g, i, W: g.items.filter((x) => shown.has(x[0])) })).filter((o) => o.W.length);
    return `<section class="cd-facts">
        <div><small>Thời lượng</small>${(() => { /* Số tuần: cùng phép tính với tư vấn (A.goalLegWeeks), theo số giờ mỗi ngày của người đang xem */ const h = A.myHpd(), gm = Math.round(h * 60), wk = A.goalLegWeeks ? A.goalLegWeeks(c.id, h) : 0, mk = A.goalMockWeeks ? A.goalMockWeeks(c.id, h) : 0, ses = (+(A.GOAL || {}).hoursPerSession || 2) * 60, cl = A.curClass(c); if (cl) return `<b>${esc(A.uiTx('durWk', { buoi: c.sessions, tuan: Math.ceil(c.sessions / cl.lop) }))}</b><span>${esc(A.uiTx('curClass', cl))}</span>`; /* lớp có giáo viên: số tuần theo lịch lớp */ return `<b>${esc(A.uiTx('durWk', { buoi: c.sessions, tuan: wk }))}${mk ? ', ' + esc(A.uiTx('durMock', { tuan: mk })) : ''}</b><span>${esc(A.uiTx('durWkSub', { gio: gm % 60 ? (gm > 60 ? Math.floor(gm / 60) + ' giờ ' : '') + gm % 60 + ' phút' : gm / 60 + ' giờ', ngay: +(A.GOAL || {}).daysPerWeek || 6 }))}${A.lessonMins(c) <= ses * 0.75 ? ' ' + esc(A.uiTx('durWkApp', { phut: A.lessonMins(c), tong: ses / 60 })) : ''}</span>`; })()}</div>
        <div><small>Đầu vào → đầu ra</small><b>${esc(I.from)} → ${esc(I.to)}</b><span>${esc(c.targetName)} · ${esc(c.band)}</span></div>
        <div><small>Học liệu</small><b>${esc(I.booksHead || 'Sách gốc và tài liệu của trung tâm')}</b><span>${esc(I.books)}</span></div></section>
      ${path.length && path.includes(c.id) ? `<section class="card pad"><h3 class="cd-h">Vị trí trong lộ trình ${c.exam}</h3><div class="cd-path">${path.filter((id) => !FAST(id)).map((id, i) => { const x = A.findCourse(id); return `${i ? '<span class="cd-arr" aria-hidden="true">→</span>' : ''}<a class="cd-step${id === c.id ? ' on' : ''}" href="#/khoa-hoc/${id}"><b>${esc(A.courseName(x))}</b><small>${x.sessions} ${A.sesW(x)}</small></a>`; }).join('')}</div>${path.some(FAST) ? `<div class="cd-fast"><span>${esc(A.uiTx('cdFast'))}</span>${path.filter(FAST).map((id) => { const x = A.findCourse(id); return `<a class="cd-step${id === c.id ? ' on' : ''}" href="#/khoa-hoc/${id}"><b>${esc(A.courseName(x))}</b><small>${x.sessions} ${A.sesW(x)}</small></a>`; }).join('')}</div>` : ''}</section>` : ''}
      <div class="grid g-2">
        <section class="card pad"><h3 class="cd-h">Chặng này dành cho ai</h3><p>${esc(I.who)}</p><h3 class="cd-h" style="margin-top:16px">Trọng tâm đào tạo</h3><ul class="cd-ul">${I.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></section>
        <section class="card pad"><h3 class="cd-h">Học xong, bạn có thể</h3><ul class="cd-ul ok">${I.can.map((f) => `<li>${icon.check(16)}<span>${esc(f)}</span></li>`).join('')}</ul></section>
      </div>
      <section class="card pad"><h3 class="cd-h">Kiểm tra và đánh giá</h3><div class="cd-checks">${I.checks.map((x) => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div><p class="cd-next">${icon.bulb(16)} ${esc(I.next)}</p></section>
      ${S.length ? `<section class="card pad"><div class="row"><h3 class="cd-h" style="margin:0">Lộ trình ${S.length} ${A.sesW(c)}</h3>${A.curCmp(c.id)}<span class="muted" style="font-size:13px">${dang ? esc(A.uiTx(nDemo ? (!mua && A.auth && A.auth.guest ? 'sesDemoNote' : 'sesDemoNote2') : mua ? 'sesOpenNote' : A.auth && A.auth.guest ? 'sesTryNote' : 'sesTryNote2', { n: mo1.size, tong: S.length, demo: nDemo, hoc: mo1.size - nDemo })) : 'Bạn nên học lần lượt từng bài học'}</span></div>
        <div class="cd-weeks">${weeks.map(({ g, i, W }) => `<div class="cd-week${stages.length > 1 ? '' : ' flat'}">${stages.length > 1 ? `<div class="cd-wk"><b>Giai đoạn ${i + 1} · Bài ${g.items[0][0]}–${g.items[g.items.length - 1][0]}</b>${g.test ? `<small>Mốc cuối giai đoạn: ${esc(g.test)}</small>` : ''}</div>` : ''}<div>${W.map((x) => { const mo = dang && mo1.has(String(x[0])), s1 = mo && S1.find((y) => String(y.no) === String(x[0])), kh = s1 && s1.title && s1.title !== x[1] ? s1 : null, /* buổi mẫu có tên khác lộ trình: ghi đúng tên sẽ thấy khi mở */ tg = dang ? 'a' : 'div', dm = kh && laDemo(kh); return `<${tg} class="cd-ses${x[3] !== 'learn' ? ' ' + x[3] : ''}${dang && !mo ? ' cho' : ''}"${dang ? ` href="#/khoa-hoc/${c.id}/buoi-${x[0]}"` : ''}><span class="n">${x[0]}</span><div>${mo ? `<span class="tag t-grn cd-mo">${esc(A.uiTx(dm ? 'sesDemoGo' : mua ? 'sesOpen' : 'sesTry'))}${A.icon.next(14)}</span>` : dang ? `<span class="tag t-gray cd-mo">${esc(((t) => t[0].toUpperCase() + t.slice(1))(A.uiTx('hzSoon')))}</span>` : ''}${dm ? `<span class="tag t-blu">${esc(A.uiTx('sesDemoTag'))}</span> ` : ''}<b>${esc(dm ? hoaDau(kh.title.replace(DEMO, '')) : kh ? kh.title : x[1])}</b>${KIND_TAG[x[3]][1] ? ` <span class="tag ${KIND_TAG[x[3]][0]}">${KIND_TAG[x[3]][1]}</span>` : ''}<small>${esc(dm ? A.uiTx('sesDemoSub', { ten: x[1] }) : kh ? kh.sub || '' : x[2])}</small></div></${tg}>`; }).join('')}</div></div>`).join('')}</div>
        ${S.length > list.length || showAll ? `<button class="btn b-o btn-sm" data-allses style="align-self:center">${showAll ? 'Thu gọn' : `Xem đủ ${S.length} bài`}</button>` : ''}</section>` : ''}`;
  };

  /* ---------- Danh sách khóa học ----------
     Anh 22/12/2026: bỏ hết các kiểu sơ đồ (A bảng lộ trình, D chọn theo mục tiêu ở tab kỳ thi, E bản đồ tuyến) và thanh "Xem thử kiểu trang".
     Trang Khóa học chỉ còn: Đã sở hữu (khi có khóa) + Theo mục tiêu (views/goal.js, A.goalUI), dưới cùng là danh sách gọn từng khóa để xem thông tin. */
  const T_ = (k, d) => (A.UI_TEXT || {})[k] || d;
  /* Tour, Sổ tay: chỗ chỉ nằm ở tab khác của trang Khóa học (khóa đã có ở tab Đã sở hữu, bộ câu hỏi ở tab Theo mục tiêu) thì bấm lần lượt các tab tới khi thấy */
  A.tourReveal = (at) => {
    const vis = () => [...document.querySelectorAll(`[data-tour-at="${at}"]`)].some((e) => e.getClientRects().length);
    if (vis()) return; /* mỗi lần bấm là vẽ lại trang: tìm lại nút theo mã tab, nút cũ đã bị thay */
    A._ctabQuiet = true; /* tour tự chuyển: không thêm, không lùi mục lịch sử */ try { for (const t of ['goal', 'own']) { const b = document.querySelector(`[data-ctab="${t}"]`); if (b) b.click(); if (vis()) return; } } finally { A._ctabQuiet = false; }
  };
  /* Danh sách gọn từng khóa (dưới bộ câu hỏi): chỉ để xem thông tin khóa, việc chọn khóa nào để bộ câu hỏi lo */
  A.courseIndex = () => {
    const ex = (A.examList ? A.examList() : Object.keys(A.PATHS || {})).filter((e) => A.COURSES.some((c) => c.exam === e));
    if (!ex.length) return '';
    const row = (c) => { const I = (A.COURSE_INFO || {})[c.id] || {}, lv = I.from && I.to ? `${I.from} → ${I.to}` : c.target || '';
      return `<a class="gl-ci" href="#/khoa-hoc/${c.id}">${A.courseThumb(c, 36)}<span class="gl-cit"><b>${esc(A.courseName(c))}</b><small>${esc([lv, c.sessions ? c.sessions + ' bài học' : ''].filter(Boolean).join(' · '))}</small></span>${c.owned ? `<span class="tag t-grn">${esc(T_('tabOwned', 'Đã sở hữu'))}</span>` : ''}${icon.next(16)}</a>`; };
    return `<details class="card gl-all" data-tour-at="cindex"><summary>${esc(T_('cIndexT', 'Xem thông tin từng chặng'))}<small>${esc(T_('cIndexS', 'Xem nội dung, số bài và mức đạt được của mỗi chặng'))}</small></summary>
      ${ex.map((e) => `<div class="gl-cg"><h3>${esc(e)}</h3><div class="gl-cis">${A.COURSES.filter((c) => c.exam === e && !c.draft).map(row).join('')}</div></div>`).join('')}</details>`;
  };
  /* Vừa nhận khóa: nút Vào học luôn mở tab Mục tiêu của tôi */
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-gomine]')) try { sessionStorage.removeItem('itts-courses-tab'); } catch (x) { /* bỏ qua */ } }, true);
  /* Nút phụ "Mua N tháng · giá" cho người đã tư vấn: số tháng của lộ trình (A.moNeed), giá đúng như trang thanh toán (A.orderCalc). Chưa tư vấn thì không có nút */
  A.buyMoBtn = (c, cls) => { const W = c && A.ordFor ? A.ordFor(c.exam) : null; if (W) return `<button type="button" class="btn ${cls || 'b-o'}" data-ordwait="${esc(W.oid)}">${esc(A.uiTx('ordSee'))}</button>`; /* đơn của kỳ thi này đã báo chuyển khoản: không mời mua lại */ const N = c && A.monthsOn && A.monthsOn() && A.moNeed ? A.moNeed(c.exam) : null, m = A.moSug(N); if (!m || !A.orderCalc) return ''; const x = (A.orderCalc({ items: [{ cid: c.id, plan: 'mo:' + m }] }).lines || [])[0]; return x ? `<button type="button" class="btn ${cls || 'b-o'}" data-checkout="${esc(c.id)}" data-plan="mo:${m}">${esc(A.uiTx('buyMo', { thang: m, gia: A.money(x.price) }))}</button>` : ''; };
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
  A.views.courses = () => { const own1 = A.COURSES.some((c) => c.owned) ? 1 : 0; let doi = false, tab = String(sessionStorage.getItem('itts-courses-tab') || '').split('|').reduce((t, o) => (o == null || +o === own1 ? t : ''));
    /* Đã có khóa: lần nào vào Khóa học cũng mở Mục tiêu của tôi. Tab Tư vấn chỉ giữ theo mục lịch sử (tải lại, bấm Back) và khi vào bằng link /tu-van/ */
    if (own1) { try { sessionStorage.removeItem('itts-courses-tab'); } catch (e) { /* bỏ qua */ } if (tab) history.replaceState(Object.assign({}, history.state, { ctab: tab }), ''); else tab = (history.state || {}).ctab || ''; } /* tab đã chọn lúc chưa có khóa không giữ sang lúc đã có: vừa mua hay vừa được tặng thì mở Mục tiêu của tôi */ let gui = A.goalUI ? A.goalUI() : null; return { edit: () => (tab === 'goal' ? '#/chon-lo-trinh' : '#/soan/khoa-hoc'),
    title: 'Khóa học',
    onChange(e) { return tab === 'goal' && gui ? gui.change(e) : undefined; },
    onClick(b) { if (tab === 'goal' && gui && !b.dataset.ctab) { const r = gui.click(b); if (b.hasAttribute('data-gaccept') && /^#\/khoa-hoc\/?$/.test(A.loc.hash)) { /* form mở ngay trong trang này: nhận lộ trình xong thì về các thẻ khóa */ gui = A.goalUI(); if (own1 && (history.state || {}).ctabP) { A._veDau = 1; history.back(); return true; } tab = 'own'; history.replaceState(Object.assign({}, history.state, { ctab: 'own', ctabP: 0 }), ''); scrollTo(0, 0); return true; } if (r !== undefined) return r; }
      if (b.hasAttribute('data-gdoi')) { doi = !doi; return true; }
      if (b.dataset.gaex && A.goalState) { const S = A.goalState.get(), ex = b.dataset.gaex, g = b.dataset.gagoal || '', k = [ex, g, 'gaup' in b.dataset ? 1 : 0].join('|'), giu = S.nhap && S.nhapK === k; /* giu: lần trước chọn dở từ chính câu hỏi này, mở lại còn nguyên */ if (!giu && (S.exam !== ex || (g && String(S.goal) !== g) || !(S.tk || {}).when)) A.goalState.set(Object.assign(S.exam === ex ? {} : { now: '', tested: '', nowMode: 'self', goal: '' }, { exam: ex }, g ? { goal: g } : {}, 'gaup' in b.dataset || !(S.tk || {}).when ? { whenMode: 'none' } : {}), true); if (!giu) A.goalState.set({ nhap: 0, nhapK: k }, true); gui = A.goalUI(); if ('gaup' in b.dataset && innerWidth < 900) setTimeout(() => { const e = document.querySelector('#gl-res, .gl-res'); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 76); }, 60); } /* ngày thi đang có là của đích cũ, còn chưa chọn thì không tự đoán 2 tháng: để Chưa có lịch thì form so thẳng với hạn còn lại; điện thoại thì cuộn tới phần gợi ý */ /* mở sẵn đúng kỳ thi, đầu ra trên thanh; mục tiêu đang học chưa đổi cho tới khi học viên nhận lộ trình mới */
      if (b.dataset.ctab) { const to = b.dataset.ctab; if (own1 && to === 'own' && (history.state || {}).ctabP && !A._ctabQuiet) { history.back(); return true; } tab = to; if (own1 && to === 'goal' && !A._ctabQuiet) history.pushState(Object.assign({}, history.state, { ctab: tab, ctabP: 1 }), ''); else if (own1) history.replaceState(Object.assign({}, history.state, { ctab: tab, ctabP: 0 }), ''); else sessionStorage.setItem('itts-courses-tab', tab + '|' + own1); return true; } },
    html() {
      const mine = A.COURSES.filter((c) => c.owned);
      /* Hai tab: Đã sở hữu (khi có khóa) và Theo mục tiêu. Người chưa có khóa mở thẳng vào Theo mục tiêu */
      const MO = A.monthsOn && A.monthsOn(), myEx = MO ? A.examList().concat(Object.keys(A.PATHS || {})).filter((e, i, L) => L.indexOf(e) === i && mine.some((c) => c.exam === e)) : [];
      const tabs = (mine.length ? [['own', MO ? T_('tabMine', 'Mục tiêu của tôi') : T_('tabOwned', 'Đã sở hữu'), MO ? '' : mine.length]] : []).concat(gui ? [['goal', (A.GOAL || {}).tabName || 'Tư vấn đạt mục tiêu', '']] : []);
      const song = (e) => mine.some((c) => c.exam === e && A.courseAccess(c.id) === 'on') ? 0 : 1; myEx.sort((a, b) => song(a) - song(b)); /* khóa còn hạn đứng trước khóa hết hạn */
      if (!tabs.some((t) => t[0] === tab)) tab = tabs.length ? tabs[0][0] : '';
      /* Đã có khóa (23/12/2026, anh: hai nút chuyển nhỏ dễ bị bỏ qua): không còn thanh tab. Tư vấn đạt mục tiêu mới là một khối trên cùng, đúng một dòng: tên và nút,
         bấm vào thì trang hiện bộ tư vấn, có nút quay về các khóa đang học. Người chưa có khóa vẫn mở thẳng vào bộ tư vấn (đó là việc chính của họ) */
      const two = tabs.length > 1, ask = two && tab !== 'goal' ? A.goalAsk() : null;
      const bar = !two ? '' : tab === 'goal' ? `<button type="button" class="btn b-link co-back" data-ctab="own">${icon.back(16)} ${esc(new Set(mine.map((c) => c.exam)).size > 1 ? T_('goalBackN', 'Về các khóa đang học') : T_('goalBack', 'Về khóa đang học'))}</button>`
        : `<div class="exp-note gn-note" data-tour-at="ctabs"><span class="exp-ic" aria-hidden="true">${icon.sparkle(20)}</span><p><b>${esc(T_('goalNewT', 'Tư vấn đạt mục tiêu mới'))}</b>${ask ? `<span>${esc(ask.q)}</span>` : ''}</p><button type="button" class="btn btn-sm ${ask && ask.sub ? 'b-o' : 'b-r'}" data-ctab="goal"${ask ? ` data-gaex="${esc(ask.ex)}" data-gagoal="${esc(ask.goal)}"${ask.up ? ' data-gaup' : ''}` : ''}>${esc(ask && ask.up ? T_('goalAskBtn', 'Xem lộ trình') : ask && ask.sub ? T_('ownGoalChg', 'Đổi mục tiêu') : T_('goalNewBtn', 'Bắt đầu tư vấn'))}</button></div>`;
      const theo = A.focusExam(); /* kỳ thi đang theo (vừa đổi mục tiêu sang) đứng trước */
      const pk = A.afiPickNote ? A.afiPickNote() : '';
      /* Chưa mua nhưng đã tư vấn, đã đặt đơn hay đang học thử (A.planned): chặng đang học thử và nút Học tiếp nằm trên, bộ câu hỏi thu vào nút Đổi mục tiêu (vòng 3) */
      const PL = tab === 'goal' && !own1 && gui && !(A.auth && A.auth.guest) && A.planned ? A.planned() : {}, H = PL.cid ? A.heroCta() : null, tr = H && H.s ? H : null;
      const trC = tr ? A.hz({ mood: 'happy', k: `<span>${esc(A.courseName(tr.c))}</span>`, t: `${esc(A.uiTx('hzLesson', { n: tr.s.no }))}<br>${esc(tr.s.title)}`, s: esc(tr.note) + (/[.!?]$/.test(tr.note) ? '' : '.'), cta: `<a class="btn b-r" href="${tr.href}">${esc(tr.started ? A.uiTx('hzGoOn') : tr.btn)} ${icon.next(18)}</a>`, more: `${A.buyMoBtn(tr.c, 'b-o')}<button type="button" class="btn b-link" data-gdoi aria-expanded="${doi}">${esc(T_('ownGoalChg', 'Đổi mục tiêu'))}</button>` }) : '';
      if (tab === 'goal') return `${pk}${bar}${A.earlyBanner()}${A.ordCard ? A.ordCard() : ""}${trC}${trC && !doi ? '' : `<div data-tour-at="goalplan">${gui.html()}</div>`}${A.courseIndex()}`;
      return `${pk}${bar}${A.earlyBanner()}${A.ordCard ? A.ordCard() : ""}${A.startAskAll()}<section class="stack"><div class="grid g-own">${MO ? A.xepKy(A.studyExams().filter((e) => myEx.includes(e)).sort((x, y) => (y === theo) - (x === theo))).map(A.goalOwnCard).join('') + packMore(myEx) : mine.map((c) => A.courseCardMini(c)).join('') + A.upsellCard()}</div></section>`;
    }
  }; };

  /* ---------- Trang khóa học ---------- */
  A.views.course = (id) => {
    const c = A.findCourse(id);
    if (!c || (c.altOf && !c.owned && !A.curReady(c) && !A.PV && !(A.adminMode && A.adminMode()))) return A.views.notFound();
    /* Khóa có bài học: học viên đã mua thì vào học; người soạn (xem trước, sửa trực tiếp) luôn thấy bài học */
    if (!A.courseHasLessons(c) || (!c.owned && !viaAlt(c.id) && !c.content && !A.PV && !(A.adminMode && A.adminMode()))) return soon(c);
    const VS = c.exam === 'VSTEP', FM = VS || c.exam === 'TOEIC' ? A.examFormat(c.exam) || [] : []; /* thẻ Cấu trúc đề */
    let filter = sessionStorage.getItem('itts-ctab-' + c.id) || 'all', allSes = false;
    return {
      title: A.courseName(c), crumb: ['#/khoa-hoc', A.auth && A.auth.guest ? esc(A.uiTx('gNavFee')) : 'Khóa học'], edit: () => '#/soan/khoa-hoc/' + c.id,
      html() {
        const S = A.sessionsOf(c.id), UP = A.upcomingOf(c.id);
        const p = A.courseProgress(c);
        const tabs = [['all', 'Bài học'], ['info', 'Thông tin chặng']].concat(FM.length ? [['format', 'Cấu trúc đề']] : [], VS ? [['levels', 'Thang điểm']] : []);
        if (!tabs.some((t) => t[0] === filter)) filter = 'all';
        let main = '';
        if (filter === 'all') {
          const G = A.auth && A.auth.guest, gt = A.guestTrim(S, (s) => A.sessionOpen(c.id, s.id)); /* khách: buổi học thử + 2 buổi khóa + dòng +N (login.js) */
          /* Danh sách dài: hiện các buổi đã mở + 3 buổi kế, phần còn lại sau nút Xem đủ */
          const lastOn = S.reduce((n, s, i) => (A.sessionOpen(c.id, s.id) && A.sessionUnlocked(i, S) ? i : n), 0), cut = G || allSes || S.length <= lastOn + 6 ? S.length : lastOn + 4;
          main = `${A.curCmp(c.id)}<div class="path">${(G ? gt.show : S.slice(0, cut)).map((s) => sessionRow(s, S.indexOf(s), S)).join('')}${G ? A.guestMore(gt.more + UP.length, 'bài học', ` data-checkout="${esc(c.id)}"`) : ''}${cut < S.length ? `<button type="button" class="btn b-o" data-allses style="align-self:center">${esc(A.uiTx('sesShowAll', { n: S.length + UP.length }))}</button>` : ''}${(G || cut < S.length ? [] : UP).map((u) => `
            <div class="sess locked" aria-disabled="true"><span class="pring locked"><span>${icon.lock(16)}</span></span><div class="tx"><span class="k">Bài ${u.no} · Sắp mở</span><b>${esc(u.title)}</b><small>${esc(u.focus)}</small></div></div>`).join('')}</div>`;
        } else if (filter === 'info') {
          main = A.courseDetail(c, allSes);
        } else if (filter === 'format') {
          main = `<div class="card"><div class="table-wrap"><table class="format"><thead><tr><th>Kỹ năng</th><th>Thời gian</th><th>Số phần / câu</th><th>Nội dung</th></tr></thead><tbody>${FM.map((f) => { const m = A.skMeta(f.skill); return `<tr><td><span class="row" style="justify-content:flex-start;gap:8px;flex-wrap:nowrap"><span class="ico" style="width:32px;height:32px;border-radius:9px;background:${m.tint};color:${m.color}">${icon[m.icon](16)}</span><b>${m.name}</b></span></td><td data-l="Thời gian">${f.time}</td><td data-l="Số phần / câu">${f.parts}</td><td data-l="Nội dung">${esc(f.what)}</td></tr>`; }).join('')}</tbody></table></div>
            <p class="muted" style="font-size:13px;padding:12px 16px">${esc((A.UI_TEXT || {})[VS ? 'fmtNote' : 'fmtNoteToeic'] || '')}</p></div>`;
        } else {
          main = `<div class="card pad stack"><p class="muted">Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5).</p><div class="levels">${A.VSTEP_LEVELS.map((l) => `<div class="level"><small>${l.band}</small><b>${l.level}</b><small>${l.note}</small></div>`).join('')}</div></div>`;
        }
        return `${!c.owned && A.afiNote ? A.afiNote(c.exam) : ''}
        ${A.courseAccess(c.id) === 'on' ? (() => { const n = nextSession(c.id), nx = n && !A.sessionStats(n).done ? n : null;
          return A.hz({ mood: 'happy', cls: 'hz-c', k: `<span>${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}/${A.curClass(c) ? 'buổi' : 'bài học'}</span>`, t: esc(A.courseName(c)), s: esc(`${c.targetName} · ${c.band}`), mid: A.hzSteps(S, A.courseTotalN(c), nx, A.courseDoneTx(c), 0, A.courseAccess(c.id) !== 'on') + (c.owned && A.titles ? A.titles.hint(c.id) : ''),
            cta: nx ? `<a class="btn b-r" data-tour-at="course-go" href="${A.url.lesson(nx.id)}">${A.sessionStats(nx).started ? 'Học tiếp' : 'Bắt đầu'} Bài ${nx.no} ${icon.next(18)}</a>` : '' }); })() : `<section class="course-hero">
          <div><div class="row" style="justify-content:flex-start;gap:10px">${A.courseAccess(c.id) === 'exp' ? `<span class="tag t-red">${icon.clock(13)} Đã hết hạn · học thử ${Math.max(0, A.rule('trialSes'))} bài đầu</span>` : c.owned || viaAlt(c.id) ? `<span class="tag t-grn">${ownIc(c)} ${esc(ownTag(c))}</span>` : `<span class="tag t-gray">Chưa mua · học thử ${Math.max(0, A.rule('trialSes'))} bài đầu</span>`}<span class="tag t-gray">${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}/${A.curClass(c) ? 'buổi' : 'bài học'}</span></div><div class="row" style="justify-content:flex-start;gap:14px;flex-wrap:nowrap;margin-top:10px">${A.levelBadge(c, true)}<h2 style="margin:0">${esc(A.courseName(c))}<small class="h-sub">${esc(c.targetName)} · ${esc(c.band)}</small></h2></div><p class="cd-short">${esc(c.short)}${c.owned ? '' : (c.format === 'video' ? ' ' + ((A.UI_TEXT || {}).tvCourse || '') : A.partsTx(c) ? ' ' + A.uiTx('cdParts', { n: A.partsTx(c) }) : '')}</p>${c.owned && A.titles ? A.titles.hint(c.id) : ''}${A.courseAccess(c.id) === 'exp' ? `<div class="acts"><button class="btn b-r" data-renew="${esc(c.id)}">${esc(A.uiTx('expRenewBtn'))}</button></div>` : A.courseAccess(c.id) === 'on' && nextSession(c.id) && !A.sessionStats(nextSession(c.id)).done ? (() => { const n = nextSession(c.id); return `<div class="acts"><a class="btn b-r" data-tour-at="course-go" href="${A.url.lesson(n.id)}">${A.sessionStats(n).started ? 'Học tiếp' : 'Bắt đầu'} Bài ${n.no} →</a></div>`; })() : ''}${c.owned || viaAlt(c.id) ? '' : A.buyMoBtn(c) && c.exam ? `<div class="acts co-buy">${(() => { const s = A.sessionsOf(c.id).slice(0, Math.max(0, A.rule('trialSes'))).find((x) => !A.sessionStats(x).done); return s ? `<a class="btn b-r" data-tour-at="course-go" href="${A.url.lesson(s.id)}">${esc(A.sessionStats(s).started ? A.uiTx('hzGoOn') : A.uiTx('heroNoneBtn', { n: s.no }))} ${icon.next(18)}</a>${A.buyMoBtn(c)}` : A.buyMoBtn(c, 'b-r'); })()}<span class="muted">${esc(T_('cdMonthK', 'Gói {goi}, mua theo tháng').replace('{goi}', A.packName(c.exam)).replace('{kythi}', c.exam))}</span></div>` : A.monthsOn && A.monthsOn() && A.url.goal ? `<div class="acts co-buy"><a class="btn b-r" href="${A.url.goal(c.exam)}">${esc((A.auth && A.auth.guest ? T_('gNavFind', 'Tư vấn lộ trình') : T_('cdMonthBtn', 'Chọn lộ trình')))}</a><span class="muted">${esc(T_('cdMonthK', 'Gói {goi}, mua theo tháng').replace('{goi}', A.packName(c.exam)).replace('{kythi}', c.exam))} · ${A.planPrice(c)}</span></div>` : `<div class="acts co-buy">${A.cartBtn ? A.cartBtn(c) : ''}<button class="btn b-r" data-checkout="${c.id}">${icon.cart(18)} Mua khóa · ${(() => { const P = A.coursePlans()[0] || {}, ep = A.earlyPrice(P, false); return A.money(ep != null ? ep : P.price || 0); })()}</button><span class="muted">Bạn đang xem trước. Mua khóa để học đủ ${c.sessions} ${A.sesW(c)}</span></div>`}</div>
          ${A.auth && A.auth.guest ? '' : `<div class="ring lg" style="--p:${p}"><span>${p}%<small>hoàn thành</small></span></div>`}
        </section>`}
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
          if (A.sessionOpen && !A.sessionOpen(c.id, ses.id)) { A.loc.hash = A.url.lesson(ses.id); return; }
          A.askSkip({ s: 'Bài ' + ses.no, prev: 'Bài ' + si }).then((r) => { if (!r) return; A.openSession(ses.id, r === 'all'); A.toast(r === 'all' ? 'Đã mở toàn bộ bài học và phần' : 'Đã mở Bài ' + ses.no); A.loc.hash = A.url.lesson(ses.id); });
        }
      }
    };
  };
  /* Khóa có ghi cố định thời lượng buổi (vd 2 giờ theo chính sách khóa) thì thẻ buổi không ghi số phút của phần bài trên app, tránh hai con số khác nhau trên cùng trang */
  /* Khung thông tin khi rê, chạm vào một buổi trên đường buổi học (duong-buoi.js): cùng số phút, số phần, nội dung như hàng buổi ở trang chặng */
  A.sesTip = (s, stt, dn) => `<small>${esc(A.uiTx('hzLesson', { n: s.no }))}<span class="rd-tt${dn ? ' on' : ''}">${esc(stt)}</span></small><b>${esc(s.title)}</b>${(s.focus || []).length ? `<ul>${s.focus.slice(0, 3).map((f) => `<li><span>${esc(f[0] === 'G' ? A.uiTx('fxG') : f[0] === 'V' ? A.uiTx('fxV') : f[0])}</span>${esc(f[1])}</li>`).join('')}</ul>` : ''}<p>${icon.clock(13)} ${[fixedMins(s) ? A.sesLen(A.courseOfSession(s.id)) : `khoảng ${A.sesOwnMins(s)} phút`, (s.parts || []).length ? s.parts.length + ' phần' : ''].filter(Boolean).join(' · ')}</p>`;
  const fixedMins = (s) => { const c = A.courseOfSession && A.findCourse ? A.findCourse(A.courseOfSession(s.id)) : null; return !!(c && +c.mins); };
  function sessionRow(s, i, SS) {
    /* Buổi chưa mở theo gói (khách, tài khoản chưa mua, khóa hết hạn; rà 18/12/2026: tài khoản chưa mua trước đây thấy buổi 2 "Sẵn sàng") hiện ổ khóa chung (login.js), không nút Mở buổi, không sổ; bấm là sang đơn mua khóa */
    if (!A.sessionOpen(A.courseOfSession(s.id), s.id)) return `<div class="sess-row"><div class="sess locked g-locked" data-checkout="${esc(A.courseOfSession(s.id))}" role="button" tabindex="0"><span class="pring locked"><span>${icon.lock(16)}</span></span><div class="tx"><span class="k">Bài ${s.no}</span><b>${esc(s.title)}</b>${A.guestLockLine(1, (A.findCourse(A.courseOfSession(s.id)) || {}).exam)}</div></div></div>`;
    const st = A.sessionStats(s), open = A.sessionUnlocked(i, SS), pct = st.prog;
    const state = !open ? 'locked' : st.pct >= A.pass() - 1e-9 ? 'passed' : st.done ? 'done' : st.started ? 'doing' : 'new';
    const inner = !open ? icon.lock(16) : state === 'passed' || state === 'done' || pct >= 100 ? icon.check(18) : pct + '%';
    const dung = st.acc == null ? '' : ` · đúng ${st.acc}%`; /* vòng tròn: % hoạt động đã làm, cùng số với màn học; % đúng ghi bằng chữ */
    const badge = { locked: `${icon.bulb(13)} ${esc(A.skipText('skipBadge', { prev: 'Bài ' + i }))}`, passed: `${icon.check(13)} Đã đạt${dung}`, doing: `Đang học${dung}`, done: 'Đã học xong' + dung, new: 'Sẵn sàng' }[state];
    const H = A.hw && open && (st.done || st.doneN >= st.total) ? A.hw.nav(s) : null, hwT = H && H.left ? ` <span class="tag er-t-${H.c} sess-hw">${esc(H.t)}</span>` : ''; /* học xong mà còn bài chưa nộp: nói ngay ở danh sách buổi, không để dấu tích xanh che mất */
    const cur = open && !st.done && (nextSession(A.courseOfSession(s.id)) || {}).id === s.id; /* buổi nên học tiếp: nhãn riêng để tìm thấy ngay trong danh sách dài */
    const inside = `<span class="pring ${state}" style="--p:${open ? pct : 0}"><span>${inner}</span></span>
      <div class="tx"><span class="k">Bài ${s.no}${fixedMins(s) ? '' : ` · khoảng ${A.sesOwnMins(s)} phút`} · ${(s.parts || []).length ? s.parts.length + ' phần' : st.total + ' hoạt động'}${cur && !st.started ? `</span><span class="tag t-red sess-now">${esc(A.uiTx('sesNext'))}` : ''}</span><b>${esc(s.title)}</b><small>${s.focus.map((f) => `<span class="fx">${f[0]}</span> ${esc(f[1])}`).join('<br>')}</small><span class="badge b-${state}">${badge}</span>${hwT}</div>
      `;
    const side = `<div class="sess-side">${open ? `<a class="btn btn-sm ${state === 'new' ? 'b-r' : 'b-o'}" href="${A.url.lesson(s.id)}" tabindex="-1">${state === 'new' ? 'Bắt đầu' : state === 'passed' || state === 'done' ? 'Ôn lại' : 'Học tiếp'}</a>` : `<button class="btn btn-sm b-o" data-locked="${i}" tabindex="-1">${esc(A.skipText('skipBtn', { s: 'Bài ' + s.no }))}</button>`}${A.notesBtns ? `<div class="sess-nb">${A.notesBtns(s, 'sn-btn')}</div>` : ''}</div>`;
    return `<div class="sess-row" data-tour-at="sessions">${open ? `<a class="sess ${state}" href="${A.url.lesson(s.id)}">${inside}</a>` : `<button class="sess locked" data-locked="${i}" aria-label="Bài ${s.no}: ${esc(s.title)}. ${esc(A.skipText('skipBadge', { prev: 'Bài ' + i }))}. Bấm để mở">${inside}</button>`}${side}</div>`;
  }
  function soon(c) {
    let all = false;
    const hero = () => `<section class="course-hero cd-hero"><div>
        <div class="row" style="justify-content:flex-start;gap:8px"><span class="tag ${A.courseAccess(c.id) === 'exp' ? 't-red' : c.owned ? ownCls(c) : 't-gray'}">${A.courseAccess(c.id) === 'exp' ? esc(T_('mapExp', 'Đã hết hạn')) : c.owned ? ownIc(c) + ' ' + esc(ownTag(c)) : 'Chưa mua'}</span><span class="tag t-gray">${c.exam}</span></div>
        <div class="row" style="justify-content:flex-start;gap:14px;flex-wrap:nowrap;margin-top:10px">${A.levelBadge(c, true)}<h2 style="margin:0">${esc(A.courseName(c))}<small class="h-sub">${esc(A.COURSE_INFO[c.id] ? A.COURSE_INFO[c.id].name : c.targetName + ' · ' + c.band)}</small></h2></div>
        <p>${esc(c.short)}</p>
        <p class="muted" style="font-size:13px;margin:6px 0 0">${icon.clock ? icon.clock(13) + ' ' : ''}${A.courseHasLessons(c) ? A.sessionsOf(c.id).length < (c.sessions || 0) ? `Trên app đã mở ${A.sessionsOf(c.id).length}/${c.sessions} ${A.sesW(c)}, các bài còn lại đang được soạn và sẽ mở dần.` : `Chặng có ${A.sessionsOf(c.id).length} bài học trên app. Bạn mua gói để học toàn bộ bài.` : `Bài học của chặng này đang được soạn, bài nào soạn xong sẽ mở ngay.${c.owned ? ' Trong lúc chờ, bạn vẫn học tiếp chặng đang học, Luyện tập và Thi thử như bình thường.' : ''}`}</p></div>
        ${c.owned ? `<div class="stack" style="gap:8px"><a class="btn b-o" href="#/khoa-hoc/${A.myCourse() || A.MAIN_COURSE}">Học tiếp ${esc(A.courseName(A.findCourse(A.myCourse() || A.MAIN_COURSE)))}</a><a class="btn b-link" href="#/luyen-tap">Luyện tập</a></div>` : A.monthsOn && A.monthsOn() && A.url.goal ? `<div class="price big"><div class="pr-l"><span class="pr-k">${esc(T_('cdMonthK', 'Gói {goi}, mua theo tháng').replace('{goi}', A.packName(c.exam)).replace('{kythi}', c.exam))}</span>${A.planPrice(c)}</div><div class="pr-acts">${(() => { const n = A.auth && A.auth.guest && nextSession(c.id); return n && A.sessionOpen(c.id, n.id) ? `<a class="btn b-r" href="${A.url.lesson(n.id)}">${A.sessionStats(n).started ? 'Học thử tiếp' : 'Học thử'} Bài ${n.no}</a>` : ''; })()}<a class="btn ${A.auth && A.auth.guest && nextSession(c.id) && A.sessionOpen(c.id, nextSession(c.id).id) ? 'b-o' : 'b-r'}" href="${A.url.goal(c.exam)}">${esc((A.auth && A.auth.guest ? T_('gNavFind', 'Tư vấn lộ trình') : T_('cdMonthBtn', 'Chọn lộ trình')))}</a>${A.buyMoBtn(c, 'b-o')}</div></div>` : `<div class="price big"><div class="pr-l"><span class="pr-k">Khóa lẻ cho khóa này</span>${A.planPrice(c)}</div><div class="pr-acts">${A.cartBtn ? A.cartBtn(c) : ''}<button class="btn b-r" data-buy="${c.id}">Mua ngay</button></div></div>${A.url.goal ? `<a class="cd-goal" href="${A.url.goal(c.exam)}">${icon.sparkle(14)} ${esc(T_('cdGoal', 'Chưa chắc khóa này có hợp không? Bấm để app tư vấn lộ trình và gói cho bạn'))}</a>` : ''}`}</section>`;
    return {
      title: A.courseName(c), crumb: ['#/khoa-hoc', A.auth && A.auth.guest ? esc(A.uiTx('gNavFee')) : 'Khóa học'], edit: () => '#/soan/khoa-hoc/' + c.id,
      onClick(b) {
        if (b.dataset.buy) A.checkout({ cid: c.id });
        if (b.hasAttribute('data-allses')) { all = !all; return true; }
      },
      html: () => (!c.owned && A.afiNote ? A.afiNote(c.exam) : '') + hero() + (A.COURSE_INFO[c.id] ? A.courseDetail(c, all) : `<div class="card pad"><p class="muted">Thông tin chi tiết của khóa này đang được cập nhật.</p></div>`)
    };
  }

  /* ---------- Tiến độ ----------
     Tầng 1: số liệu chung (chuỗi ngày, XP). Tầng 2: theo khóa đang chọn. Tầng 3: Luyện tập theo kỳ thi (kho chung, không thuộc khóa). */
  const lessonSkill = (sessions) => {
    const out = { listening: [0, 0], reading: [0, 0], writing: [0, 0], speaking: [0, 0] };
    const map = (q) => A.qt && (A.qt.EXT[q.kind] || {}).skill ? A.qt.EXT[q.kind].skill : q.kind === 'speak' || q.kind === 'ar' ? 'speaking' : q.kind === 'write' ? 'writing' : q.audio || q.kind === 'dialogue' ? 'listening' : 'reading';
    sessions.forEach((s) => { const L = store.get().lessons[s.id] || {}, parts = L.parts || {}; s.parts.forEach((p, pi) => p.pages.forEach((q, gi) => { const ps = parts[pi], k = map(q); if (A.bestRes(ps)[gi] == null) { /* chỉ tính câu đã làm: chưa học tới thì không kéo % xuống; bài nhiều câu làm dở tính theo phần đã làm */ const z = A.nhieuCau(q) && ((ps || {}).qn || {})[gi]; if (z) { out[k][1] += (z[1] - ((ps.qb || {})[gi] || []).length) / z[1]; out[k][0] += z[0] / z[1]; } return; } out[k][1]++; out[k][0] += A.ptOf(A.bestRes(parts[pi])[gi], A.bestPt(parts[pi])[gi]); })); });
    return out;
  };
  /* Dòng lịch sử mở lại được bài: đề luyện có bài đã nộp (chỉ lần gần nhất của đề), đề thi thử, đề Tổng hợp mở màn kết quả của đề */
  const histUrl = (t) => { const L = store.get().tests; if (L.find((x) => x.id === t.id) !== t) return ''; if (t.skill === 'mock') return A.MOCKS.some((x) => x.id === t.id) && A.testDone('m', t.id) ? A.url.mock(t.id) : ''; if (t.skill === 'mixed') return A.PRACTICE.some((x) => x.id === t.id) ? A.url.exam(t.id, true) : ''; return A.lastResult && A.lastResult(t.id) ? A.url.result(t.id) : ''; };
  const courseSessions = (c) => A.sessionsOf(c.id);
  A.views.progress = () => {
    const owned = ((L, K) => L.sort((a, b) => K.indexOf(a.exam) - K.indexOf(b.exam)))(A.COURSES.filter((c) => c.owned), A.xepKy(A.examList())); /* kỳ thi còn hạn trước */
    let cid = sessionStorage.getItem('itts-prog-c'); { const e = sessionStorage.getItem('itts-ex'), k = owned.find((c) => c.id === cid); if (e && (!k || k.exam !== e)) cid = (owned.find((c) => c.exam === e && c.id === A.myCourse()) || owned.find((c) => c.exam === e && A.courseAccess(c.id) === 'on') || owned.find((c) => c.exam === e) || {}).id || cid; } if (!owned.find((c) => c.id === cid)) cid = (owned.find((c) => c.id === A.myCourse()) || owned.find((c) => c.id === A.MAIN_COURSE) || owned[0] || {}).id;
    return {
      title: 'Tiến độ học tập', edit: () => '#/quy-tac-hoc',
      html() {
        const st = store.get(), c = owned.find((x) => x.id === cid), PT = A.pager('tests', st.tests || []);
        const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = A.dayKey(d); return { k, v: st.activity[k] || 0, l: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()] }; });
        const max = Math.max(A.dailyGoal(st.profile), ...days.map((d) => d.v));
        const skillRows = (sk) => `<div class="skill-rows">${Object.keys(sk).map((k) => { const m = A.skillMeta[k], v = sk[k][1] >= 5 ? /* mới làm một hai hoạt động thì chưa đủ để nói bao nhiêu % */ Math.round(sk[k][0] / sk[k][1] * 100) : 0; return `<div class="skill-row"><span class="nm"><span class="ico" style="width:30px;height:30px;border-radius:8px;background:${m.tint};color:${m.color}">${icon[m.icon](15)}</span>${m.name}</span><div class="bar"><i style="width:${v}%;background:${m.color}"></i></div><span class="v">${sk[k][1] >= 5 ? v + '%' : '–'}</span></div>`; }).join('')}</div>`;
        /* Sắp lại 16/12/2026 theo điều học viên cần biết nhất (docs/02): 1) Tổng quan: tỷ lệ đậu, khóa, thi thử, chuỗi ngày, XP;
           2) Cần luyện thêm: điểm mạnh, yếu theo dạng câu (kèm gợi ý luyện) cạnh kỹ năng trong bài học của khóa; 3) Thói quen: XP 7 ngày, nhịp học; 4) Lịch sử */
        /* Điểm luyện tập TB chỉ tính đề của kỳ thi khóa đang chọn; quy ra bậc chỉ với VSTEP */
        const exP = (owned.find((x) => x.id === cid) || {}).exam || A.startExam(), exOf = (t) => { const T = A.PRACTICE.find((x) => x.id === t.id); return T ? A.examOf(T) : 'VSTEP'; };
        const pt = st.tests.filter((t) => t.skill !== 'mock' && !t.phan && exOf(t) === exP), hasP = A.PRACTICE.some((x) => A.examOf(x) === exP), hasM = A.MOCKS.some((x) => A.examOf(x) === exP); /* kỳ thi chưa có đề (TOEIC học bằng video): không hiện ô điểm luyện tập, thi thử, lối sang Luyện tập */
        const sc = pt.filter((t) => t.score10 != null), avg = sc.length ? sc.reduce((a, t) => a + t.score10, 0) / sc.length : null;
        const tabs = owned.length > 3 ? `<label class="pg-csel"><span class="vh">Chọn chặng</span><select class="mk-sel" data-pcs>${owned.map((x) => `<option value="${x.id}"${x.id === cid ? ' selected' : ''}>${esc(A.courseName(x))}</option>`).join('')}</select></label>` : owned.length > 1 ? `<div class="pg-ctabs" role="tablist" aria-label="Chọn chặng">${owned.map((x) => `<button role="tab" data-pc="${x.id}" aria-selected="${x.id === cid}">${esc(A.courseName(x))}</button>`).join('')}</div>` : '';
        let kC = '', kM = '', skills = '';
        if (c) {
          const S = courseSessions(c), done = S.filter((s) => A.sessionStats(s).done).length, tot = A.courseTotalN(c), pct = A.courseProgress(c);
          const mocks = st.tests.filter((t) => { if (t.skill !== 'mock' || t.score10 == null || t.phan) return false; const M = A.MOCKS.find((x) => x.id === t.id); return M ? A.examOf(M) === c.exam : c.exam === 'VSTEP'; });
          kC = `<div class="card kpi"><small>Hoàn thành ${esc(A.courseName(c))}</small><b>${pct}%</b><div class="bar"><i style="width:${pct}%"></i></div><small>${done}/${tot} bài${S.length ? '' : ' · bài học đang soạn'}</small></div>`;
          if (hasM) kM = `<div class="card kpi"><small>Thi thử ${c.exam} gần nhất</small><b>${mocks.length ? A.num1(mocks[0].score10) : '—'}</b><small>${mocks.length ? mocks.length + ' lần thi' : esc(A.uiTx(st.tests.some((t) => { const M = t.skill === 'mock' && t.phan && A.MOCKS.find((x) => x.id === t.id); return M && A.examOf(M) === c.exam; }) ? 'kpMkPhan' : 'kpMk0'))}</small></div>`;
          skills = `<section class="card pad stack pg-sk"><h3 class="pg-h3">Kỹ năng trong bài học ${esc(A.courseName(c))}</h3><p class="muted pg-note">Tỷ lệ đúng trong những câu bạn đã làm.</p>${S.length ? skillRows(lessonSkill(S)) : '<p class="muted">Chặng này chưa mở bài nào. Số liệu sẽ hiện khi bạn bắt đầu học.</p>'}</section>`;
        }
        const kP = !hasP || (c && avg == null) ? '' : `<div class="card kpi"><small>Điểm luyện tập ${esc(exP)} trung bình</small><b>${avg == null ? '—' : A.num1(avg)}</b><small>${avg == null ? 'Chưa làm đề nào' : /* đề luyện từng kỹ năng, đề rút gọn: chỉ nói điểm, không quy ra bậc cả bài thi */ pt.length + ' đề'}</small></div>`;
        /* Tỷ lệ đậu chỉ tính cho VSTEP (A.passOdds): khóa APTIS thì không hiện. Tab khóa nằm ngay trên các ô nó điều khiển, tách khỏi ô tỷ lệ đậu (theo trình độ mục tiêu ở Hồ sơ) */
        const odds = A.oddsBlock && exP === 'VSTEP' ? A.oddsBlock() : '';
        const s1 = A.sessionsOf(cid || A.myCourse() || A.MAIN_COURSE)[0], fresh = !st.tests.length && !Object.keys(st.lessons || {}).length;
        /* Khối mở đầu: đã học tới đâu và bấm học tiếp. Chưa có bài chấm điểm thì KHÔNG bày biểu đồ trống, chỉ nói một câu là sẽ có gì (người duyệt 22/12/2026) */
        const cs = c ? courseSessions(c) : [], live = !!c && A.courseAccess(c.id) === 'on', nx = live ? cs.find((x) => !A.sessionStats(x).done) : null, scored = st.tests.some((t) => t.score10 != null) || cs.some((x) => A.sessionStats(x).started);
        const hero = !c ? '' : A.hz({ mood: 'happy', k: tabs ? tabs : `<span>${esc(A.courseName(c))}</span>`, t: `${A.courseDoneN(c)}<small>/${A.courseTotalN(c)}</small> ${esc(A.uiTx('hzSes'))}`,
          s: nx ? esc(A.uiTx('hzNextIs', { n: nx.no, ten: nx.title })) : '', mid: A.hzSteps(cs, A.courseTotalN(c), nx, A.courseDoneTx(c), 1, !live),
          cta: nx ? `<a class="btn b-r" href="${A.url.lesson(nx.id)}">${esc(A.uiTx(A.sessionStats(nx).started ? 'hzGoOn' : 'hzStart'))} ${icon.next(18)}</a>` : A.courseAccess(c.id) === 'exp' ? `<button type="button" class="btn b-r" data-renew="${c.id}">${esc(T_('mapRenew', 'Gia hạn'))}</button>` : '', more: store.streak() > 0 ? `<button type="button" class="hz-tip" data-streak>${icon.flame(16)} ${esc(A.uiTx('hzStreak', { n: store.streak() }))}</button>` : '' });
        /* Chưa có điểm: bày sẵn bốn kỹ năng, bấm ô nào làm bài đầu tiên của kỹ năng đó, thay cho trang trống */
        const skEmpty = () => { const L = (exP === 'APTIS' ? ['core'] : []).concat(['listening', 'reading', 'writing', 'speaking']).map((k) => { const P = A.PRACTICE.filter((x) => x.skill === k && A.examOf(x) === exP); return P.length ? { m: A.skMeta(k), T: P.find((x) => A.guestCan('p', x.id)) } : null; }).filter(Boolean); if (L.length < 2) return '';
          return `<section class="stack"><h2>${esc(A.uiTx('hzSkill'))}</h2><div class="hz-next hz-sk">${L.map(({ m, T }) => `<${T ? `a href="${A.url.exam(T.id)}"` : 'div'} class="card hz-n"><span class="ico" style="background:${m.tint};color:${m.color}">${icon[m.icon](20)}</span><b>${esc(m.name)}</b><i class="bar"></i><span class="muted">${esc(A.uiTx('hzNoScore'))}</span>${T ? `<small>${esc(A.uiTx('hzTry1'))} ${icon.next(14)}</small>` : ''}</${T ? 'a' : 'div'}>`).join('')}</div></section>`; };
        if (!c && fresh) return A.hz({ mood: 'hi', t: esc(A.uiTx('hzFirst')), s: esc(A.uiTx(hasP ? 'progFresh' : 'progFreshLes')), cta: ((H) => `<a class="btn b-r" href="${H.href}">${esc(H.btn)}</a>`)(A.heroCta()), more: hasP ? `<a class="btn b-o" href="#/luyen-tap">${esc(A.uiTx('hzPrac'))}</a>` : '' }) + skEmpty();
        if (hero && !scored) return `${hero}${skEmpty() || `<section class="card pad hz-wait">${icon.chart(28)}<div><b>${esc(A.uiTx('hzNoData'))}</b><p class="muted">${esc(A.uiTx(hasP ? 'hzNoDataS' : 'progFreshLes'))}</p></div>${hasP ? `<a class="btn b-o" href="#/luyen-tap">${esc(A.uiTx('hzPrac'))}</a>` : ''}</section>`}`;
        if (hero) { kC = ''; if (!st.tests.some((t) => t.skill === 'mock' && (t.score10 != null || t.phan))) kM = ''; }
        return `${hero}
        <section class="stack pg-sec"><div class="sec-h"><h2>Tổng quan</h2></div>
          <div class="pg-top${odds ? '' : ' no-odds'}">${odds ? `<div class="card pad pg-odds">${odds}</div>` : ''}<div class="kpis pg-kpis">${kC}${kM}${kP}
            ${hero ? '' : `<button class="card kpi kpi-btn" data-streak><small>Chuỗi ngày học <span class="kpi-ic" style="color:var(--org)">${icon.flame(14)}</span></small><b>${store.streak()} ngày</b><small>Bấm để xem lịch</small></button>`}</div></div></section>
        <section class="stack pg-sec"><div class="sec-h"><h2>${esc(A.uiTx('hzSkill'))}</h2>${hasP ? '<a class="muted" style="font-size:14px" href="#/luyen-tap">Mở Luyện tập</a>' : ''}</div>
          ${fresh ? `<div class="card empty">${cam('think', 64)}<p class="muted">${esc(A.uiTx(!hasP ? 'progFreshLes' : 'progFresh'))}</p><div class="row" style="justify-content:center;gap:8px">${s1 ? `<a class="btn b-r" href="${A.url.lesson(s1.id)}">Học Bài 1</a>` : ''}${hasP ? `<a class="btn ${s1 ? 'b-o' : 'b-r'}" href="#/luyen-tap">Làm đề luyện</a>` : ''}</div></div>` : `<div class="pg-two">${A.weakCard && A.myExams(A.examList()).includes('VSTEP') && A.weakTypes().some((x) => x.n) ? A.weakCard() : ''}${skills}</div>`}</section>
        <section class="stack pg-sec"><div class="sec-h"><h2>Thói quen học</h2><span class="muted" style="font-size:13px">Chung cho mọi chặng</span></div>
          <div class="pg-two"><section class="card pad stack pg-xp"><div class="row"><h3 class="pg-h3">XP 7 ngày qua</h3><button class="b-link pg-xpbtn" data-xp>Hôm nay ${store.todayXP()}/${A.dailyGoal(st.profile)} · tổng ${st.xp} XP ›</button></div>
            <div class="week" role="img" aria-label="Biểu đồ XP 7 ngày">${days.map((d) => `<div><span>${d.v || ''}</span><i class="${d.v ? '' : 'zero'}" style="height:calc((100% - 46px) * ${Math.max(0.03, d.v / max).toFixed(3)})"></i><small>${d.l}</small></div>`).join('')}</div></section>${A.pace ? A.pace.card() : ''}</div></section>
        ${!hasP && !hasM && !st.tests.length ? '' : `<section class="card pad stack pg-sec"><div class="row"><h3 class="pg-h3">Lịch sử luyện tập & thi thử</h3></div>
            ${st.tests.length ? `<div class="hist" data-pgl="tests">${PT.rows.map((t) => { const u = histUrl(t); return `<${u ? `a href="${u}"` : 'div'}><span>${esc(t.title)}${t.flags ? ` <i class="tag ${A.clk.cheated(t.flags) ? 't-red' : 't-gray'} clk-tag" title="${esc(A.clk.text(t.flags))}">${A.clk.cheated(t.flags) ? 'Có can thiệp' : 'Rời trang'}</i>` : ''}</span><span class="muted">${new Date(t.date).toLocaleDateString('vi-VN')}</span><b>${t.score10 != null ? (t.n ? `<small class="muted">${esc(A.uiTx('histRaw', { dung: A.num1(t.r), tong: t.n }))}</small> ` : '') + A.num1(t.score10) + '/10' + (t.phan ? ` <small class="muted">${esc(A.uiTx('histPhan'))}</small>` : '') : t.trang ? esc(A.uiTx('histTrang')) : t.skill === 'speaking' ? 'Đã nói' : t.words + ' từ'}${u ? icon.next(14) : ''}</b></${u ? 'a' : 'div'}>`; }).join('')}</div>${PT.html}` : `<p class="muted">${esc(A.uiTx('progNoHist'))}</p>`}
          </section>`}`;
      },
      onChange(e) { if (e.target.dataset.pcs == null) return; cid = e.target.value; sessionStorage.setItem('itts-prog-c', cid); A.pickExam((A.findCourse(cid) || {}).exam); return true; },
      onClick(b) { if (b.dataset.pc) { cid = b.dataset.pc; sessionStorage.setItem('itts-prog-c', cid); A.pickExam((A.findCourse(cid) || {}).exam); return true; } }
    };
  };

  /* ---------- Hồ sơ ---------- */
  /* Thẻ đầu trang giữ hai việc hay cần nhất: Cập nhật thông tin (mở form ngay dưới thẻ) và Đăng xuất (anh 22/12/2026: không để tận cuối trang) */
  A.views.profile = () => { let editing = /thong-tin$/.test(A.loc.hash); /* #/ho-so/thong-tin: mở sẵn form */
    const av = (p) => esc((p.name || 'B').trim().charAt(0).toUpperCase()), nm = (p) => esc(p.name || 'Học viên The Tutors'), goalL = () => { const t = A.targetField(); return `${t.set ? 'Mục tiêu ' + esc(t.exam + ' ' + t.val) : esc(A.uiTx('noGoal'))} · ${store.get().xp} XP`; };
    return {
    title: 'Hồ sơ', edit: () => (/ban-dong-hanh/.test(A.loc.hash) ? '#/ban-dong-hanh' : '#/thong-tin-trung-tam'),
    html() {
      const p = store.get().profile;
      /* Mục ít dùng thu thành một dòng, bấm thì mở tại chỗ (docs/10: việc hay làm ở trên, phần còn lại gập) */
      const sec = (id, ic, key, body, open) => `<details class="pf-sec" id="${id}"${open || (document.getElementById(id) || {}).open ? ' open' : ''}><summary class="hb-row"><span class="hw-ic" aria-hidden="true">${(icon[ic] || icon.gear)(18)}</span><span class="hb-tx"><b>${esc(A.uiTx(key))}</b></span>${icon.next(16)}</summary><div class="stack pf-body">${body}</div></details>`;
      const u = A.auth && A.auth.user(), T = A.UI_TEXT || {};
      return `<section class="card pad pf-head"><span class="avatar">${av(p)}</span><div><h2 style="font-size:22px">${nm(p)}</h2><p class="muted pf-goal">${goalL()}</p>${u ? `<p class="muted pf-acct">${esc(T.acctTitle || 'Tài khoản')}: ${esc(u.phone || u.id + (u.id === 'admin' ? ' · quản trị' : ' · học viên mẫu'))}</p>` : ''}${A.titles ? A.titles.chip() : ''}</div>
        <div class="pf-acts"><button class="btn b-o btn-sm" data-act="pfedit" aria-expanded="${editing}">${editing ? icon.check(16) : icon.pen(16)} ${esc(editing ? A.uiTx('profEditDone', {}) || 'Xong' : A.uiTx('profEditBtn', {}) || 'Cập nhật thông tin')}</button>${u ? `<button class="btn b-link btn-sm" data-logout>${esc(T.logoutBtn || 'Đăng xuất')}</button>` : ''}</div></section>
      ${A.auth && A.auth.who === 'demo' && A.demoOwnAsk ? (() => { const O = A.demoOwn(); return `<button type="button" class="hb-row pf-own" data-demoown><span class="hw-ic" aria-hidden="true">${icon.book ? icon.book(18) : icon.gear(18)}</span><span class="hb-tx"><b>${esc(A.uiTx('demoOwnRow', {}))}</b><small>${esc(O.length ? O.join(', ') : A.uiTx('demoOwnNone', {}))}</small></span><span class="btn b-o btn-sm">${esc(A.uiTx('demoOwnEdit', {}))}</span></button>`; })() : ''}
      ${A.ordCard ? A.ordCard() : ''}
      ${editing ? `<section class="card pad stack" id="pf-info"><div><h2 style="font-size:18px">Thông tin học tập</h2><p class="muted" style="font-size:14px">${esc(A.uiTx('profEditNote', {}))}</p></div>
        <div class="form">
          <div class="field"><label for="f-name">Tên hiển thị</label><input id="f-name" data-f="name" value="${esc(p.name)}" placeholder="Ví dụ: Lan" autocomplete="nickname"></div>
          <div class="field"><label for="f-full">Họ và tên đầy đủ</label><input id="f-full" data-f="fullName" value="${esc(p.fullName || '')}" placeholder="Ví dụ: Nguyễn Thị Lan" autocomplete="name" maxlength="60"></div>
          <div class="field"><label for="f-phone">Số điện thoại</label><input id="f-phone" type="tel" inputmode="tel" maxlength="11" data-f="phone" value="${esc(p.phone || '')}" autocomplete="tel"></div>
          <div class="field"><label for="f-email">Email</label><input id="f-email" type="email" data-f="email" value="${esc(p.email || '')}" autocomplete="email" maxlength="80"><small class="muted">Dùng khi mua khóa và nhận biên nhận</small></div>
          ${A.targetInputs('f-target', 'data-f', 'Trình độ mục tiêu')}
          <div class="field"><label for="f-date">Ngày thi dự kiến</label><input id="f-date" type="date" data-f="examDate" value="${esc(p.examDate)}">${A.hien('lotrinh') ? '<a class="pf-plan" href="#/lo-trinh">Xem lộ trình đến ngày thi ›</a>' : ''}</div>
          <div class="field"><label for="f-goal">Mục tiêu XP mỗi ngày</label><select id="f-goal" data-f="dailyGoal">${[...new Set([].concat(A.rule('goalOptions') || [], A.dailyGoal(p)).map(Number).filter((x) => x > 0))].sort((a, b) => a - b).map((x) => `<option value="${x}" ${x === A.dailyGoal(p) ? 'selected' : ''}>${x} XP</option>`).join('')}</select></div>
        </div></section>` : ''}
      ${A.accountTable()}${A.orderHistory ? A.orderHistory() : ''}
      ${A.examRegCard ? A.examRegCard() : ''}
      ${A.tkNote ? A.tkNote() : ''}
      <section class="card pad stack"><div><h2 style="font-size:18px">${esc(A.uiTx('pfMore'))}</h2>${A.tk && A.tk.savedAt && A.tk.savedAt() ? `<p class="muted" style="font-size:14px">${esc(A.uiTx('tkSaved', { luc: ((d) => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' ' + A.fmtDate(d))(new Date(A.tk.savedAt())) }))}</p>` : ''}</div><div class="hb-l">
      ${A.auth && A.auth.canPass ? `<button type="button" class="hb-row" data-passdlg><span class="hw-ic" aria-hidden="true">${icon.lock(18)}</span><span class="hb-tx"><b>${esc(A.uiTx('passT'))}</b></span>${icon.next(16)}</button>` : ''}
      ${A.titles && A.titles.count ? `<a class="hb-row" href="${A.url.titles()}"><span class="hw-ic" aria-hidden="true">${icon.award(18)}</span><span class="hb-tx"><b>${esc(A.uiTx('pfTitles'))}</b><small>${esc(A.uiTx('pfTitlesN', A.titles.count()))}</small></span>${icon.next(16)}</a>` : ''}
      ${sec('buddy', 'user', 'pfBuddy', `<p class="muted" style="font-size:14px">Bạn đồng hành khen, chọc và động viên bạn trong bài học, tập viết và thi thử. Mỗi bé một giọng, đổi lúc nào cũng được. Bạn có thể đặt tên riêng cho bé, tên mới hiện ở mọi lời thoại (lưu trên máy này).</p>${A.buddyCards()}`, /ban-dong-hanh/.test(A.loc.hash))}
      ${sec('giao-dien', 'gear', 'pfLook', `<div class="stack" style="gap:6px"><b style="font-size:14px">Màu nhấn</b><div class="seg" role="group" aria-label="Màu nhấn">${[['buddy', 'Theo bé đồng hành'], ['brand', 'Đỏ The Tutors']].map((t) => `<button data-bdtheme="${t[0]}" aria-pressed="${(p.bdTheme || 'buddy') === t[0]}">${t[1]}</button>`).join('')}</div><p class="muted" style="font-size:13px">Khi chọn Theo bé, nút chính, mục đang chọn và khung chào sẽ có màu của ${A.buddyName()}. Màu báo đúng, sai vẫn giữ nguyên.</p></div>${A.tiengSw()}`)}
      ${(() => { const C = A.contact(), tel = String(C.hotline || '').replace(/[^\d+]/g, ''), row = (k, v) => (v ? `<div class="co-kv-r"><span>${k}</span><b>${v}</b></div>` : '');
        return C.hotline || C.zalo || C.email || (C.branches || []).length ? sec('lien-he', 'phone', 'pfContact', `<div><p class="muted" style="font-size:14px">Cần hỗ trợ về khóa học, thanh toán hay đăng ký thi, bạn gọi hoặc nhắn cho ${esc(C.brand || 'trung tâm')}.</p></div>
          <div class="co-kv">${row('Hotline', tel ? `<a href="tel:${esc(tel)}">${esc(C.hotline)}</a>` : '')}${row('Zalo', C.zalo ? `<a href="https://zalo.me/${esc(String(C.zalo).replace(/[^\d]/g, ''))}" target="_blank" rel="noopener">${esc(C.zalo)}</a>` : '')}${row('Email', C.email ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : '')}${row('Website', /^https?:\/\//.test(C.website || '') ? `<a href="${esc(C.website)}" target="_blank" rel="noopener">${esc(String(C.website).replace(/^https?:\/\//, ''))}</a>` : '')}${[C.facebook, C.facebook2].filter((u) => /^https?:\/\//.test(u || '')).map((u, i, L) => row(L.length > 1 ? 'Fanpage ' + (i + 1) : 'Fanpage', `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(String(u).replace(/^https?:\/\/(www\.)?/, ''))}</a>`)).join('')}${(C.branches || []).filter(Boolean).map((b, i) => row('Cơ sở ' + (i + 1), esc(b))).join('')}</div>${C.company ? `<small class="muted">${esc(C.company)}</small>` : ''}`) : ''; })()}
      ${sec('du-lieu', 'trash', 'pfData', `${A.demo && A.demo.on() ? `<div class="row pf-dt"><div><b>Dữ liệu mẫu</b><p class="muted" style="font-size:14px">Bản demo có sẵn tiến độ, câu sai, kết quả và đơn mua để bạn xem app hoạt động thế nào. Dữ liệu được làm mới mỗi ngày, nên những gì bạn làm hôm nay sẽ được thay bằng bộ mẫu vào ngày mai.</p></div><button class="btn b-o" data-act="reset">Làm mới ngay</button></div>`
        : `<div class="row pf-dt"><div><b>Xóa tiến độ học</b><p class="muted" style="font-size:14px">Xóa bài đã học, XP và kết quả làm bài, không lấy lại được. Khóa đã mua, đơn hàng và ngày Mentor vẫn giữ nguyên.</p></div><button class="btn b-o" data-act="reset">Xóa tiến độ</button></div>`}${u && u.phone ? `<div class="row pf-dt"><div><b>${esc(T.acctDel || 'Gỡ tài khoản khỏi máy này')}</b><p class="muted" style="font-size:14px">${esc(T.acctDelNote || 'Thao tác này xóa họ tên, số điện thoại, mật khẩu và mọi tiến độ của tài khoản khỏi trình duyệt. Sau khi xóa thì không khôi phục được.')}</p></div><button class="btn b-o" data-act="delacct">${esc(T.acctDelBtn || 'Xóa tài khoản')}</button></div>` : ''}`)}
      </div></section>${A.SHOW_ADMIN_LINK ? `<a class="pf-adm" href="admin.html">${A.icon.gear(18)} Trang quản trị</a>` : ''}`;
    },
    onClick(b) {
      const p = store.get().profile;
      if (b.dataset.act === 'pfedit') { editing = !editing; return true; }
      if (b.dataset.bdtheme) { p.bdTheme = b.dataset.bdtheme; store.save(); A.applyBuddyTheme(); document.querySelectorAll('[data-bdtheme]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.bdtheme === p.bdTheme)); return true; }
      /* Xóa tài khoản tạo trên máy (auth.js): bấm hai lần như Xóa tiến độ. Bản thật phải xóa ở máy chủ (docs/04) */
      if (b.dataset.act === 'delacct') { if (b.dataset.confirm) { const xoa = () => A.auth.removeAccount(); /* lưu lần cuối lên máy chủ rồi mới gỡ khỏi máy */ if (A.tk && A.tk.sync) { b.disabled = true; Promise.race([A.tk.sync(), new Promise((r) => setTimeout(r, 6000))]).then(xoa, xoa); } else xoa(); return true; } b.dataset.confirm = '1'; b.textContent = (A.UI_TEXT || {}).acctDelSure || 'Bấm lần nữa để gỡ'; b.className = 'btn b-r'; return; }
      if (b.dataset.act === 'reset') {
        const demo = A.demo && A.demo.on();
        if (b.dataset.confirm) { if (demo) A.demo.seed(); else store.reset(); A.toast(demo ? 'Đã làm mới dữ liệu mẫu' : 'Đã xóa tiến độ'); return true; }
        b.dataset.confirm = '1'; b.textContent = demo ? 'Bấm lần nữa để làm mới' : 'Bấm lần nữa để xóa'; b.className = 'btn b-r';
      }
    },
    onChange(e) {
      const f = e.target.dataset.f; if (!f) return;
      A.setProfile(f, f === 'dailyGoal' ? +e.target.value : e.target.value); A.toast('Đã lưu');
      /* Chỉ thay chữ ở thẻ đầu, không vẽ lại trang: vẽ lại thì Tab sang ô sau mất con trỏ, gõ xong bấm thẳng nút thì mất cú bấm */
      const H = document.querySelector('.pf-head'), p = store.get().profile; if (!H) return true;
      H.querySelector('.avatar').innerHTML = av(p); H.querySelector('h2').innerHTML = nm(p); H.querySelector('.pf-goal').innerHTML = goalL();
    }
  }; };

  /* Link sai, đề đã gỡ, hay link riêng của tài khoản khác (đơn hàng, bài Mentor giao): nói vì sao và đưa về đúng khu vừa mở */
  A.views.notFound = () => { const h = A.loc.hash, own = /^#\/(thanh-toan\/don-hang|luyen-tap\/bai-mentor|dang-ky-thi)\//.test(h), g = A.auth && A.auth.guest;
    const up = [['#/luyen-tap', 'Luyện tập'], ['#/thi-thu', 'Thi thử'], ['#/khoa-hoc', 'Khóa học'], ['#/module', 'Module']].find((x) => h.indexOf(x[0] + '/') === 0);
    return { title: 'Không tìm thấy', html: () => `<div class="card empty">${cam('sad', 96)}<h2>${esc(A.uiTx('nfT'))}</h2><p class="muted">${esc(A.uiTx(own ? 'nfOwn' : 'nfS'))}</p><div class="row" style="justify-content:center;gap:8px">${own && g ? `<button type="button" class="btn b-r" data-login="page">${esc(A.uiTx('loginBtn'))}</button>` : ''}${up ? `<a class="btn ${own && g ? 'b-o' : 'b-r'}" href="${up[0]}">${esc(A.uiTx('nfUp', { trang: up[1] }))}</a>` : ''}<a class="btn ${up || (own && g) ? 'b-o' : 'b-r'}" href="#/">Về trang chủ</a></div></div>` }; };
})(window.App);
