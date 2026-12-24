/* Lộ trình đến ngày thi: từ ngày thi, mục tiêu, số phút mỗi ngày và các ngày học trong tuần,
   chia toàn bộ việc còn lại (buổi học, đề luyện theo kỹ năng yếu, thi thử) ra từng ngày.
   Việc hôm nay được chốt lúc mở app trong ngày; việc chưa xong tự dồn sang các ngày sau. */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.views = A.views || {};
  const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  /* Ngày học mặc định: đúng số ngày một tuần của tư vấn (GOAL.daysPerWeek), nghỉ Chủ nhật trước */
  const WD = () => [1, 2, 3, 4, 5, 6, 0].slice(0, Math.min(7, Math.max(1, +(A.GOAL || {}).daysPerWeek || 6))).sort();
  const P = () => { const s = store.get(), d = { wd: WD(), day: '', sig: '', tasks: [], miss: 0, tick: {} }; s.plan = s.plan || {}; Object.keys(d).forEach((k) => { if (s.plan[k] == null) s.plan[k] = d[k]; }); return s.plan; };
  /* Số phút mỗi ngày: học viên đã chọn ở Lộ trình; chưa chọn thì theo câu đã tự trả lời lúc tư vấn (A.goalState; số app điền sẵn không tính), chưa tư vấn thì 1,5 giờ như A.myHpd. Không tự ghi giá trị mặc định vào dữ liệu */
  const minsOf = (pl) => { if (+pl.mins > 0) return +pl.mins; const S = A.goalState ? A.goalState.saved() : {}; return S.exam && +S.hpd > 0 && ((S.tk || {}).hpd || (S.gf || {}).hpd) ? Math.round(+S.hpd * 60) : 90; };
  A.planMins = () => minsOf(P());
  /* Số giờ mỗi ngày của học viên cho mọi chỗ nói "bao nhiêu tuần": đã đặt ở Lộ trình, không thì câu trả lời tư vấn, không thì 1,5 giờ như tư vấn */
  A.myHpd = () => { const m = +P().mins; if (m > 0) return m / 60; const S = A.goalState ? A.goalState.saved() : {}; return S.exam && +S.hpd > 0 && ((S.tk || {}).hpd || (S.gf || {}).hpd) ? +S.hpd : 1.5; };
  const prof = () => store.get().profile;
  const parse = (k) => { const [y, m, d] = String(k).split('-').map(Number); return new Date(y, m - 1, d); };
  const addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const short = (d) => `${DOW[d.getDay()]} ${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  const full = (d) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  const hm = (m) => m >= 60 ? Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + (m % 60) + ' phút' : '') : m + ' phút';
  A.examDays = () => prof().examDate ? Math.round((parse(prof().examDate) - parse(A.today())) / 864e5) : null;

  const tested = (id, day) => store.get().tests.some((t) => t.id === id && (!day || A.dayKey(new Date(t.date)) === day));
  const mockState = (id) => { try { return JSON.parse(localStorage.getItem('itts-mock-' + id) || 'null'); } catch (e) { return null; } };

  /* Một việc trong lộ trình, theo khóa: s:buổi, p:đề luyện, pr:làm lại đề, m1/m2:nửa đầu/nửa sau đề thi thử, q:luyện nhanh, d:luyện dạng, r:ôn nhẹ */
  /* Buổi học chia theo phần, nối tiếp nhau cho đầy số phút mỗi ngày: khóa việc là s:<buổi> hoặc s:<buổi>:<phần đầu>-<phần cuối> (đếm từ 0).
     Số phút mỗi phần lấy từ A.partMins (views/pages.js): cộng cả chặng đúng bằng số buổi × số giờ một buổi của tư vấn, nên lúc tư vấn nói kịp thì ở đây cũng kịp; nhịp học thật (A.pace) chỉnh thêm */
  const SM = () => (+(A.GOAL || {}).hoursPerSession || 2) * 60, MOCKM = () => (+(A.GOAL || {}).hoursPerMock || 3) * 60, pf = () => (A.pace ? A.pace.factor() : 1);
  const raw = (s) => { const M = A.partMins(s), f = pf(); return M && M.map((m) => m * f); };
  const lenOf = (s, a, b) => { const M = raw(s); return !M ? SM() * pf() : (a == null ? M : M.slice(a, b + 1)).reduce((x, y) => x + y, 0); };
  const r5 = (m) => Math.max(5, Math.round(m / 5) * 5);
  const partsDone = (s, a, b) => { const L = store.get().lessons[s.id] || {}; if (L.done) return true; for (let i = a; i <= b; i++) if (!A.partFull(s.parts[i], (L.parts || {})[i])) return false; return true; };
  function task(key) {
    const [k, id, rng] = key.split(':');
    if (k === 's' && rng) { const s = A.findSession(id), [a, b] = rng.split('-').map(Number); if (!s || !s.parts[b]) return null;
      const n0 = s.parts.findIndex((p, i) => i >= a && i <= b && !partsDone(s, i, i));
      const lo = n0 < 0 ? a : n0; /* đang học dở: ghi từ phần đang dở, số phút là phần còn lại (vòng chấm 7) */
      return { key, kind: 'learn', ic: 'book', title: `Học Bài ${s.no}${legs().length > 1 ? ` (${legName(A.courseOfSession(s.id))})` : ''}, ${lo === b ? 'phần ' + (b + 1) : `phần ${lo + 1} đến ${b + 1}`}: ${s.title}`, mins: r5(lenOf(s, lo, b)), href: A.url.lesson(id, (() => { const L = store.get().lessons[id] || {}, p = L.part, x = (L.parts || {})[p] || {}; return p >= a && p <= b && (x.qi > 0 || Object.keys(x.res || {}).length) && !partsDone(s, p, p) ? p : n0 < 0 ? a : n0; })()) /* phần đã làm dở câu nào thì mở đúng phần đó; chỉ mở ra xem thì không tính */, done: () => partsDone(s, a, b) }; }
    if (k === 's') { const s = A.findSession(id); return s && { key, kind: 'learn', ic: 'book', title: `Học Bài ${s.no}${legs().length > 1 ? ` (${legName(A.courseOfSession(s.id))})` : ''}: ${s.title}`, mins: r5(lenOf(s)), note: (() => { const c = A.courseOfSession && A.findCourse(A.courseOfSession(s.id)); return c && A.partScale(c.id) > 1.3 ? (A.UI_TEXT || {}).appPart || '' : ''; })(), href: A.url.lesson(id), done: () => A.sessionStats(s).done }; }
    if (k === 'p' || k === 'pr') {
      const T = A.PRACTICE.find((x) => x.id === id); if (!T) return null; const m = A.skMeta(T.skill);
      return { key, kind: T.skill, ic: m.icon, title: `${k === 'pr' ? 'Làm lại đề' : 'Luyện đề'} ${T.skill === 'mixed' ? T.title.charAt(0).toLowerCase() + T.title.slice(1) : m.name + ': ' + T.title}`, mins: T.mins + 5, href: A.url.exam(id), note: T.skill === 'mixed' ? A.uiTx('mixPlan') : T.skill === 'speaking' ? 'Ghi âm và tự chấm' : 'Có bấm giờ, xem nhận xét về thời gian sau khi nộp', done: () => tested(id, k === 'pr' ? P().day : null) };
    }
    if (k === 'm1' || k === 'm2') {
      const T = A.MOCKS.find((x) => x.id === id); if (!T) return null;
      return { key, kind: 'mock', ic: 'timer', title: `Thi thử ${T.title}: ${k === 'm1' ? 'Nghe + Đọc' : 'Viết + Nói'}`, mins: k === 'm1' ? 100 : 75, href: A.url.mock(id), note: k === 'm1' ? 'Bạn làm liền 2 phần, nếu thoát giữa chừng thì bài vẫn được giữ' : 'Làm tiếp phần Viết và Nói của đề này',
        done: () => { const D = mockState(id); return k === 'm1' ? !!(D && D.sec >= 2) || tested(id) : tested(id); } };
    }
    if (k === 'q') return { key, kind: 'quick', ic: 'bolt', title: 'Luyện nhanh 5 phút', mins: 5, href: '#/luyen-tap/luyen-nhanh', note: store.streak() ? 'Giữ chuỗi ngày học' : 'Bắt đầu chuỗi ngày học', done: () => !!(store.get().daily || {})[A.today()] };
    if (k === 'd') { const t = A.QTYPES[id]; return t && { key, kind: 'drill', ic: 'test', title: `Luyện riêng dạng ${t.name} (${t.skill === 'reading' ? 'Đọc' : 'Nghe'})`, mins: 15, href: A.url.drill(id), manual: true }; }
    if (k === 'r') return { key, kind: 'rest', ic: 'book', title: 'Ôn nhẹ trước ngày thi: xem lại Sổ tay, câu mẫu Viết, mẹo từng dạng câu', mins: 30, href: '#/tien-do', note: 'Hôm nay bạn không cần làm đề mới, nhớ ngủ sớm nhé', manual: true };
    return null;
  }
  const legName = (id) => { const c = A.findCourse(id) || {}, I = (A.COURSE_INFO || {})[id] || {}; return 'chặng ' + (I.from && I.to ? I.from + ' → ' + I.to : c.target || ''); };
  const isDone = (t) => t.manual ? !!P().tick[t.key] : t.done();

  /* Thứ tự đề luyện: kỹ năng yếu trước (xoay vòng các kỹ năng), trong mỗi kỹ năng ưu tiên độ khó gần mục tiêu */
  /* Lộ trình theo khóa của chính học viên (buổi của khóa đang học); đề VSTEP chỉ xếp khi học viên có VSTEP (A.myExams) */
  /* Các chặng tính vào mục tiêu: A.goalLegs (views/pages.js), chung với trang Khóa học */
  const tenThi = () => { const c = A.findCourse(A.myCourse()); return c && c.exam ? ' ' + A.esc(c.exam) : ''; }; /* học từ hai kỳ thi trở lên: số ngày phải nói là kỳ nào */
  const legs = () => { const my = A.myCourse(), c = my && A.findCourse(my); if (!c) return []; const L = A.goalLegs(c.exam).L.map((x) => x.id); return L.length ? L : [my]; };
  const MS = () => (A.myCourse() ? [].concat(...legs().map((id) => A.sessionsOf(id))) : A.sessionsOf(A.MAIN_COURSE).slice(0, Math.max(0, A.rule('trialSes')))); /* chưa mua khóa: chỉ các buổi học thử */
  const soonN = () => (A.myCourse() ? legs().reduce((n, id) => n + Math.max(0, A.courseTotalN(A.findCourse(id)) - A.sessionsOf(id).length), 0) : 0); /* buổi trong lộ trình nhưng bài chưa mở trên app */
  /* Đề luyện, thi thử, Luyện nhanh trong lộ trình là đề VSTEP: chỉ xếp khi đang học VSTEP (học cả hai kỳ mà đang ở APTIS thì không trộn đề VSTEP vào) */
  const vOn = () => { const c = A.findCourse(A.myCourse() || ''); return c ? c.exam === 'VSTEP' : A.myExams(A.examList()).includes('VSTEP'); };
  function practiceOrder() {
    /* Mức đề theo mục tiêu; đang học chặng thấp hơn khóa cao nhất đã mua (vd A2, B1 trong bộ tới B2) thì theo chặng đang học, chặng A2 thêm đề A2 */
    const goal = A.targetField('VSTEP').val, now = A.stageOf('VSTEP'), N = { A2: 0, B1: 1, B2: 2, C1: 3 }, up = A.COURSES.some((c) => c.owned && c.exam === 'VSTEP' && N[c.target] > N[now]), a2 = now === 'A2';
    const tn = a2 ? 1 : (up && N[now]) || N[goal] || 2, lvl = (T) => (a2 && A.courseOfT(T) === 'vstep-a2' ? 0 : 1), tests = store.get().tests;
    const pool = !vOn() ? [] : A.PRACTICE.filter((T) => (A.isV35(T) || (A.examOf(T) === 'VSTEP' && (a2 || A.courseOfT(T) !== 'vstep-a2'))) && !tested(T.id) && A.guestCan('p', T.id) && !(tn === 1 && A.diff(T.level).n === 3)); /* chỉ gợi ý đề đang mở (đề thuộc khóa còn hạn, hoặc đề thử) */
    const sc = (k) => { const L = tests.filter((t) => t.skill === k && t.score10 != null); return L.length ? L.reduce((s, t) => s + t.score10, 0) / L.length : 5.5; };
    const skills = Object.keys(A.skillMeta).sort((a, b) => sc(a) - sc(b)).concat('mixed'); /* đề Tổng hợp xếp sau mỗi vòng đủ 4 kỹ năng */
    const by = skills.map((k) => pool.filter((T) => T.skill === k).sort((x, y) => lvl(x) - lvl(y) || Math.abs(A.diff(x.level).n - tn) - Math.abs(A.diff(y.level).n - tn) || A.diff(x.level).n - A.diff(y.level).n));
    const out = []; for (let i = 0; by.some((L) => L[i]); i++) by.forEach((L) => { if (L[i]) out.push(L[i]); });
    return out;
  }

  /* Số đề thi thử còn phải làm = số đề Tư vấn đã tính cho mục tiêu này (GOAL.mocksB1, mocksB2...) trừ các đề đã làm, để hai màn nói cùng một số. APTIS chưa xếp đề vào lịch nhưng vẫn chừa giờ. Đề còn dư là việc làm thêm khi rảnh */
  const deCan = () => { const c = examOn(), G = A.GOAL || {}, ex = c ? c.exam : 'VSTEP'; if ((G.noMock || []).includes(ex)) return 0; const g = A.targetField(ex).val, n = g === 'B1' ? +G.mocksB1 : g === 'B2' ? +G.mocksB2 : +G.mocksOther, D = A.MOCKS.filter((T) => A.examOf(T) === ex && !T.secs), open = D.filter((T) => !tested(T.id) && (ex !== 'VSTEP' || A.guestCan('m', T.id))).length, left = Math.max(0, (isFinite(n) ? n : 3) - D.filter((T) => tested(T.id)).length); return ex === 'VSTEP' ? Math.min(open, left) : left; };
  /* Chia việc từ ngày start đến trước ngày thi. skip: các việc coi như đã xong (việc hôm nay khi xem các ngày sau). */
  /* opt: { mins, exam } để thử số phút, ngày thi khác mà không đổi lộ trình đã lưu */
  function project(start, skip, opt) {
    opt = opt || {};
    const pl = P(), exam = opt.exam ? new Date(opt.exam) : parse(prof().examDate), { days, rest } = A.goalStudy(Math.round((exam - start) / 864e5), pl.wd, start); /* cùng cách đếm ngày với Tư vấn (goal-calc.js) */
    const cap = Math.max(20, opt.mins || minsOf(pl));
    const out = days.map((d) => ({ d, keys: [], used: 0 })), N = out.length, over = [], sk = new Set(skip || []);
    const skipPart = (id, i) => (skip || []).some((k) => { const [t, x, rg] = k.split(':'); if (t !== 's' || x !== id) return false; if (!rg) return true; const [a, b] = rg.split('-').map(Number); return i >= a && i <= b; });
    /* 1) Các buổi chưa xong, theo thứ tự, từng phần một (khóa hết hạn: không xếp buổi đang khóa vào lộ trình) */
    const ses = MS().filter((s) => !A.sessionStats(s).done && A.sessionOpen(A.courseOfSession(s.id), s.id)), U = [];
    ses.forEach((s, n) => { const M = raw(s); if (!M) { if (!sk.has('s:' + s.id)) U.push({ s, i: -1, m: lenOf(s), n }); return; } M.forEach((m, i) => { if (!skipPart(s.id, i) && !partsDone(s, i, i)) U.push({ s, i, m, n }); }); });
    const mkAll = vOn() ? A.MOCKS.filter((T) => !T.secs && !tested(T.id) && A.guestCan('m', T.id)) : [], mkN = deCan(), mk = mkAll.slice(0, mkN), pr = practiceOrder().filter((T) => !sk.has('p:' + T.id));
    const sesM = U.reduce((t, x) => t + x.m, 0), need = sesM + mkN * MOCKM(), have = N * cap;
    if (opt.sum) return { days: [], over: [], N, need, have, sesM }; /* chỉ cần số giờ, không xếp ngày */
    /* Còn dư giờ thì cứ vài buổi xen một đề luyện, không dồn hết đề về cuối */
    const mixN = opt.lax ? 0 : Math.min(pr.length, Math.floor(ses.length / 3), Math.max(0, Math.floor((have - need) / 2 / 45))), step = mixN ? Math.max(3, Math.floor(ses.length / mixN)) : 0, line = [];
    { let k = 0; U.forEach((x, i) => { line.push(x); if (step && k < mixN && x.n % step === step - 1 && (U[i + 1] || {}).n !== x.n) { const t = task('p:' + pr[k].id); if (t && !t.done()) line.push({ key: t.key, m: t.mins }); k++; } }); pr.splice(0, k); }
    let di = 0, E = 0, cum = 0;
    line.forEach((x) => {
      if (opt.lax) { while (di < N - 1 && cum + x.m / 2 > (di + 1) * cap) di++; cum += x.m; } else while (di < N && out[di].used > 0 && out[di].used + x.m > cap + 2) di++;
      if (di >= N) { const k = x.key || 's:' + x.s.id; if (!over.includes(k)) over.push(k); return; }
      const o = out[di]; o.used += x.m; if (x.key) { o.keys.push(x.key); return; }
      E = di + 1; if (x.i < 0) { o.keys.push('s:' + x.s.id); return; }
      const l = o.last && o.last.s === x.s ? o.last : null, a = l ? l.a : x.i, n = x.s.parts.length, key = a === 0 && x.i === n - 1 ? 's:' + x.s.id : `s:${x.s.id}:${a}-${x.i}`;
      if (l) o.keys[l.at] = key; else o.keys.push(key);
      o.last = { s: x.s, a, at: l ? l.at : o.keys.length - 1 };
    });
    /* Đủ giờ mà không xếp hết chỉ vì mỗi ngày lẻ vài phút: xếp lại sát hơn, ngày hơn vài phút bù ngày kém, để không báo thiếu khi tổng giờ đã đủ */
    if (!opt.lax && sesM <= have + 6 && over.some((k) => /^s:/.test(k))) return project(start, skip, Object.assign({}, opt, { lax: 1 }));
    /* 2) Thi thử rải đều từ lúc học xong tới ngày thi; 3) đề luyện lấp vào các ngày còn chỗ */
    const put = (key, from, min) => { const t = task(key); if (!t || t.done() || sk.has(key)) return from; const ok = (o) => !o.used || o.used + t.mins <= cap; let d = -1; for (let i = Math.min(from, N); i < N && d < 0; i++) if (ok(out[i])) d = i; for (let i = Math.min(from, N) - 1; i >= min && d < 0; i--) if (ok(out[i])) d = i; if (d < 0) { over.push(key); return from; } out[d].keys.push(key); out[d].used += t.mins; return d; };
    const E0 = Math.min(N, Math.max(E, Math.floor(N * 0.3)));
    mk.forEach((T, i) => { const d = put('m1:' + T.id, N - E0 < mk.length * 3 ? E : E0 + Math.floor((i + 1) * (N - E0) / (mk.length + 1)), E); put('m2:' + T.id, d, d); });
    pr.forEach((T, i) => put('p:' + T.id, E + Math.floor(i / pr.length * (N - E)), E));
    { const k = over.length; mkAll.slice(mkN).forEach((T) => { const d = put('m1:' + T.id, Math.floor(N * 0.8), E); if (over.length === k) put('m2:' + T.id, d, d); over.length = k; }); } /* đề còn dư: có ngày trống thì xếp, không thì thôi */
    /* Ngày còn trống: ôn dạng câu yếu, làm lại đề điểm thấp */
    const W = A.weakTypes && vOn() ? A.weakTypes().map((x) => x.t) : [];
    const low = store.get().tests.filter((t) => t.score10 != null && t.score10 < 6.5 && A.PRACTICE.some((T) => T.id === t.id && A.myExams(A.examList()).includes(A.examOf(T)))).map((t) => t.id).filter((v, i, a) => a.indexOf(v) === i);
    let fi = 0;
    out.forEach((o) => { if (o.used > cap * 0.5) return; const tryAdd = (k) => { const t = task(k); if (t && o.used + t.mins <= cap) { o.keys.push(k); o.used += t.mins; } };
      if (W.length) tryAdd('d:' + W[fi % Math.min(3, W.length)]); if (low.length) tryAdd('pr:' + low[fi % low.length]); fi++; });
    if (vOn()) out.forEach((o) => { if (o.used + 5 <= cap) o.keys.unshift('q'); }); /* ngày đã đủ giờ thì thôi, không vượt số phút học viên chọn */
    if (rest) out.push({ d: rest, keys: (vOn() ? ['q'] : []).concat('r'), used: 35, rest: true });
    return { days: out, over, N, need, have, sesM };
  }
  /* Kịp hay chưa, dùng chung phép tính với Tư vấn: late = bài học chưa đủ giờ, short = đủ giờ học hết bài nhưng thiếu giờ làm đề thi thử, tight = vừa kịp, chưa đủ tuần ôn, ok = kịp */
  const stateOf = (pj, exam) => { const w = Math.max(1, Math.floor((exam - parse(A.today())) / 6048e5)), dpw = P().wd.length || 1, x = pj.N ? pj.have / pj.N / 60 : 1; if (pj.over.some((k) => /^s:/.test(k))) return 'late';
    const f = A.goalFit(A.goalWks(pj.need / 60, x, dpw, pj.N, w), w, Math.max(0, +(A.GOAL || {}).bufferWeeks || 0)); return f === 'late' ? 'short' : f; };
  A.planState = (mins) => stateOf(project(parse(A.today()), null, { mins }), parse(prof().examDate)); /* mins trống: mức đang chọn */
  /* Giờ học, ngày thi, mục tiêu Lộ trình đang dùng, để Tư vấn (goal.js S0) mở theo; k đổi khi một trong các số này đổi hoặc sang ngày mới */
  A.planSig = (ex) => { try { const c = examOn(), pl = P(), d = prof().examDate || ''; if (!c || !ex || c.exam !== ex || (A.auth && A.auth.guest)) return null; return { k: [A.today(), d, +pl.mins || 0, A.targetField(ex).val].join('|'), hpd: +pl.mins > 0 ? pl.mins / 60 : 0, date: d > A.today() ? d : '' }; } catch (e) { return null; } };
  const examOn = () => A.findCourse(A.myCourse() || '');
  /* Số liệu thật của học viên đang học, đưa vào goalCalc (ans.mine) để Tư vấn và Lộ trình tính cùng một đề bài */
  A.goalMine = (ans) => { try { const c = examOn(); if (!c || !ans || (A.auth && A.auth.guest)) return null; const pl = P(); if (c.exam !== ans.exam) return { rate: pf(), wd: pl.wd.slice(), dpw: pl.wd.length || 6 }; /* hỏi kỳ thi khác: vẫn là người này, nên giữ nhịp học, số ngày học */ const r = { rate: pf(), wd: pl.wd.slice(), dpw: pl.wd.length || 6, goal: A.targetField(c.exam).val, legs: legs() };
    if (!soonN() && MS().every((s) => A.sessionOpen(A.courseOfSession(s.id), s.id))) { const q = project(parse(A.today()), null, { exam: addD(parse(A.today()), 30), sum: 1 }); r.sesH = q.sesM / 60; r.mockH = (q.need - q.sesM) / 60; }
    return r; } catch (e) { return null; } };
  /* Khả năng đạt ở Tư vấn cho đúng mục tiêu VSTEP đang học: đúng số của Nhà tiên tri ở Trang chủ, tính lại phần thời gian theo giờ học, ngày thi đang chọn. Bài học còn chưa đủ giờ thì chưa đoán, như Trang chủ */
  A.oddsMine = (R) => { try { if (!R || !R.same || R.exam !== 'VSTEP' || !vOn()) return null; const have = R.studyN * R.hpd, o = A.passOdds(R.W ? { v: Math.min(1, R.total ? (have + 0.1) / R.total : 1) } : { v: 1 }); return !o || o.wait || o.pct == null ? null : R.W && R.lesH > have + 0.1 ? 'late' : o.pct; } catch (e) { return null; } };

  const sig = () => [prof().examDate, A.targetField().val, A.targetField('VSTEP').val, minsOf(P()), P().wd.join(''), legs().join('+'), A.myExams(A.examList()).join(''), 'v2'].join('|');
  /* Chốt việc hôm nay (một lần mỗi ngày, hoặc khi đổi cài đặt) */
  function todayTasks() {
    const pl = P(), td = A.today();
    if (pl.day !== td || pl.sig !== sig()) {
      if (pl.day && pl.day < td) pl.miss = pl.tasks.map(task).filter((t) => t && t.kind !== 'quick' && !(t.manual ? pl.tick[t.key] : t.done())).length;
      if (pl.day !== td) pl.tick = {};
      const pj = project(parse(td));
      const first = pj.days[0];
      pl.tasks = first && A.dayKey(first.d) === td ? first.keys.slice() : vOn() ? ['q'] : [];
      pl.day = td; pl.sig = sig(); store.save();
    }
    return pl.tasks.map(task).filter(Boolean);
  }

  /* Bỏ lỡ việc hôm trước, hoặc nghỉ cả tuần trở lên: nói đúng số ngày đã nghỉ */
  const missNote = () => { const pl = P(), nghi = A.awayDays ? A.awayDays() : 0; /* cùng một phép đếm với câu chào ở Trang chủ; ngày có làm bài là ngày học */ return !pl.miss ? '' : `<p class="pl-miss">${icon.bulb(14)} ${nghi >= 3 ? esc(A.uiTx('plGap', { n: nghi })) : `Hôm trước còn ${pl.miss} việc chưa xong, app đã dời sang các ngày tới.`}</p>`; };

  /* Số buổi chưa kịp, tách theo chặng khi lộ trình có từ hai chặng: "24 buổi chặng A2 → B1 và 36 buổi chặng B1 → B2" */
  const quaTai = (over) => new Set(over.filter((k) => /^s:/.test(k)).map((k) => k.split(':')[1]));
  const theoChang = (ids) => { if (!ids.size || legs().length < 2) return ''; const M = {}; ids.forEach((id) => { const c = A.courseOfSession(id); M[c] = (M[c] || 0) + 1; }); const L = Object.keys(M).map((c) => { const I = (A.COURSE_INFO || {})[c] || {}; return `${M[c]} bài chặng ${I.from && I.to ? I.from + ' → ' + I.to : legName(c)}`; }); return L.length > 1 ? L.slice(0, -1).join(', ') + ' và ' + L[L.length - 1] : L[0]; };
  /* Trang chủ: lộ trình chưa kịp ngày thi thì nói luôn, cùng số buổi với trang Lộ trình */
  const lateNote = () => { let n = 0; try { n = quaTai(project(parse(A.today())).over).size; } catch (e) { /* bỏ qua */ } let o = 0; try { o = n && vOn() && A.targetField('VSTEP').set && A.passOdds().late ? 1 : 0; } catch (e) { /* bỏ qua */ } /* khối Nhà tiên tri ngay cạnh đã nói thì không lặp */ return n && !o ? `<p class="pl-miss">${icon.bulb(14)}<span>${esc(A.uiTx('plOver', { n: theoChang(quaTai(project(parse(A.today())).over)) || n + ' bài học' }))} <a href="#/lo-trinh">${esc(A.uiTx('oddsLateGo'))}</a></span></p>` : ''; };

  function taskRow(t, today) {
    const ok = isDone(t);
    return `<li class="pl-t${ok ? ' ok' : ''}"><span class="pl-ic">${ok ? icon.check(16) : (icon[t.ic] || icon.book)(16)}</span><span class="pl-tt"><b>${esc(t.title)}</b><small>${hm(t.mins)}${t.note ? ' · ' + esc(t.note) : ''}</small></span>
      ${today && t.manual ? `<button class="btn btn-sm b-o pl-tick" data-ptick="${esc(t.key)}" aria-pressed="${ok}">${ok ? 'Đã xong' : 'Đánh dấu xong'}</button>` : ''}${today && !ok ? `<a class="btn btn-sm b-r" href="${t.href}">Làm</a>` : ''}</li>`;
  }

  /* Nhà tiên tri: tỷ lệ đậu mục tiêu, tính từ dữ liệu thật của học viên. Trọng số, số bài tối thiểu, các mốc đổi câu thoại ở RULES.odds (admin).
     - Điểm: trung bình các bài VSTEP có chấm điểm gần nhất (thi thử tính gấp đôi) so với mốc của bậc mục tiêu trong bảng Quy đổi điểm VSTEP;
       đúng mốc = 50%, hơn mốc 1 điểm ≈ 80%, kém 1 điểm ≈ 20% (đường cong logistic).
     - Tiến độ: số buổi đã xong / tổng buổi của khóa. Học đều: số ngày có học / số ngày học theo lịch trong 14 ngày qua.
     - Lộ trình: phần việc còn lại xếp kịp trước ngày thi với số phút mỗi ngày đang chọn.
     Chưa đủ số bài có chấm điểm thì không đưa ra số. */
  const R = (k) => (A.oddsRule ? A.oddsRule(k) : 0);
  const lvMin = (lv) => { const x = (A.VSTEP_LEVELS || []).find((r) => r && r.level === lv), m = x && String(x.band || '').replace(',', '.').match(/\d+(\.\d+)?/); return m ? +m[0] : { B1: 4, B2: 6, C1: 8.5 }[lv] || 6; };
  const vstepTest = (t) => { if (t.score10 == null || t.phan) return 0; const M = A.MOCKS.find((x) => x.id === t.id); if (M) return M.secs ? 0 : 2; const T = A.PRACTICE.find((x) => x.id === t.id); return T && A.examOf(T) === 'VSTEP' && A.courseOfT(T) !== 'vstep-a2' ? 1 : 0; };
  A.passOdds = (gia) => {
    const tg = A.targetField('VSTEP').val, min = lvMin(tg), need = Math.max(1, R('minTests'));
    const L = store.get().tests.map((t) => ({ t, w: vstepTest(t) })).filter((x) => x.w).sort((a, b) => new Date(b.t.date) - new Date(a.t.date)).slice(0, Math.max(need, R('recent')));
    if (L.length < need) return { tg, min, wait: need - L.length, have: L.length };
    const W = L.reduce((s, x) => s + x.w, 0), avg = L.reduce((s, x) => s + x.t.score10 * x.w, 0) / W;
    const ses = MS(), doneS = ses.filter((x) => A.sessionStats(x).done).length;
    const pl = P(), act = store.get().activity || {}; let planned = 0, active = 0;
    for (let i = 0; i < 14; i++) { const d = addD(parse(A.today()), -i); if (pl.wd.includes(d.getDay())) planned++; if (act[A.dayKey(d)] != null) active++; }
    let fit = 1, st = 'ok';
    try { const pj = project(parse(A.today())); st = stateOf(pj, parse(prof().examDate)); fit = gia ? gia.v : st === 'late' || st === 'short' ? Math.min(1, pj.have / Math.max(1, pj.need)) : 1; } catch (e) { if (gia) fit = gia.v; }
    const F = [
      { k: 'score', w: R('wScore'), v: 1 / (1 + Math.exp(-(avg - min) / 0.72)), name: 'Điểm làm đề gần đây', note: `Trung bình ${A.num1(avg)}/10 của ${L.length} bài gần nhất (thi thử tính gấp đôi), mốc ${tg} là ${A.num1(min)}` },
      { k: 'progress', w: R('wProgress'), v: ses.length ? doneS / ses.length : 0, name: 'Tiến độ chặng', note: `Đã xong ${doneS}/${ses.length} bài` },
      { k: 'habit', w: R('wHabit'), v: planned ? Math.min(1, active / planned) : 0, name: 'Học đều theo lịch', note: `Có học ${active}/${planned} ngày học theo lịch trong 14 ngày qua` },
      { k: 'time', w: R('wTime'), v: fit, name: 'Lộ trình kịp trước ngày thi', note: A.uiTx({ late: 'plLateS', short: 'plShortS', tight: 'plTightS' }[st] || 'plOkS', { gio: hm(minsOf(pl)) }) }
    ].filter((f) => f.w > 0);
    const tw = F.reduce((s, f) => s + f.w, 0) || 1;
    const pct = Math.max(1, Math.min(99, Math.round(F.reduce((s, f) => s + f.v * f.w, 0) / tw * 100)));
    const late = new Set(project(parse(A.today())).over.filter((k) => /^s:/.test(k)).map((k) => k.split(':')[1])).size; /* số buổi không kịp: cùng con số với trang Lộ trình */
    return { tg, min, pct, late, soBo: !L.some((x) => x.w === 2) /* chưa có đề thi thử đủ phần */, F: F.map((f) => Object.assign(f, { share: Math.round(f.w / tw * 100) })), lv: pct >= R('lv3') ? 3 : pct >= R('lv2') ? 2 : pct >= R('lv1') ? 1 : 0 };
  };
  const MOOD = ['sad', 'think', 'ok', 'win'];
  function oddsBlock() {
    if (!vOn()) return ''; /* Nhà tiên tri tính theo đề VSTEP: học viên không có VSTEP thì không hiện */
    if (!A.targetField('VSTEP').set) return ''; /* chưa đặt mục tiêu: không đoán theo mức app tự gán */
    let o; try { o = A.passOdds(); } catch (e) { return ''; }
    const head = `<div class="eyebrow">Nhà tiên tri ${A.buddyName()}</div>`;
    /* Chưa đủ dữ liệu: một dòng nói còn thiếu gì, không bày vòng "?" trống */
    if (o.wait) return `<div class="po-wait" data-tour-at="odds">${cam('think', 44)}<p>${esc(A.uiTx('oddsNeed', { n: o.wait, dich: o.tg }))}</p><a class="btn btn-sm b-o" href="#/luyen-tap">${esc(A.uiTx('hzPrac'))}</a></div>`;
    /* Lộ trình chưa kịp ngày thi: không đưa số % (70% cạnh "còn 41 buổi chưa kịp" là hai lời trái nhau), nói đúng việc cần làm */
    if (o.late) return `<div class="po-wait" data-tour-at="odds">${cam('think', 44)}<p>${esc(A.uiTx('oddsLate', { n: (() => { try { const q = quaTai(project(parse(A.today())).over); return q.size === o.late ? theoChang(q) : ''; } catch (e) { return ''; } })() || o.late + ' bài học' }))}</p>${/lo-trinh/.test(A.loc.hash) ? '' : `<a class="btn btn-sm b-o" href="#/lo-trinh">${esc(A.uiTx('oddsLateGo'))}</a>`}</div>`;
    const seed = Math.floor(Date.now() / 864e5);
    return `<div class="pl-odds" data-tour-at="odds"><div class="pl-count pl-pct lv${o.lv}" role="img" aria-label="Khả năng đạt ${esc(o.tg)} khoảng ${o.pct}%"><b>${o.pct}%</b><small>khả năng <br>đạt ${esc(o.tg)}</small></div>
      <div class="po-body">${head}<div class="bd-say">${cam(MOOD[o.lv], 40)}<p>${A.line('odds' + o.lv, seed, o.pct)}</p></div>${o.soBo ? `<p class="muted po-sb">${esc(A.uiTx('oddsSoBo'))}</p>` : ''}
      <details class="po-why"><summary>Dựa vào gì?</summary><ul class="po-f">${o.F.map((f) => `<li><div class="po-fh"><b>${f.name}</b><span>Đạt ${Math.round(f.v * 100)}% · tính ${f.share}% tổng</span></div><div class="bar"><i style="width:${Math.round(f.v * 100)}%"></i></div><small>${esc(f.note)}</small></li>`).join('')}</ul>
      <p class="muted po-note">Bé tính lại mỗi khi bạn làm bài. Đây là ước đoán để tham khảo, không phải kết quả thi.</p></details></div></div>`;
  }

  A.oddsBlock = oddsBlock; /* dùng lại ở đầu trang Tiến độ */
  /* Qua ngày thi: hỏi kết quả ngay trên thẻ lộ trình (Trang chủ, trang Lộ trình), trả lời xong thì chỉ đúng việc tiếp theo. Lưu ở profile.examRes = { d: ngày thi, r: 'ok' | 'no' } */
  A.examAsk = () => { const U = (k) => esc(A.uiTx(k)), x = prof().examRes || {}, r = x.d === prof().examDate ? x.r : '', ex = A.targetField().exam;
    return `<section class="card pad pl-cta pl-ask" data-tour-at="today">${cam(r === 'ok' ? 'win' : r ? 'hi' : 'think', 64)}<div><h3>${U(r === 'ok' ? 'exOkT' : r ? 'exNoT' : 'exAskT')}</h3><p class="muted">${U(r === 'ok' ? 'exOkS' : r ? 'exNoS' : 'exAskS')}</p></div><div class="pl-askb">${r === 'ok' ? `<a class="btn b-r" href="${A.url.goal ? A.url.goal(ex) : '#/khoa-hoc'}">${U('heroPickBtn')}</a>` : r ? '' : `<button type="button" class="btn b-r" data-exres="ok">${U('exOk')}</button><button type="button" class="btn b-o" data-exres="no">${U('exNo')}</button>`}${/lo-trinh/.test(A.loc.hash) ? '' : `<a class="btn ${r === 'no' ? 'b-r' : r ? 'b-o' : 'b-link'}" href="${A.hien('lotrinh') ? '#/lo-trinh' : '#/ho-so/thong-tin'}">${U('plFixDate')}</a>`}</div></section>`; };
  /* Thẻ ở Trang chủ */
  A.planCard = () => {
    const days = A.examDays();
    if (!A.hien('lotrinh') && !(days != null && days < 0 && A.loaiHV() === 'het')) return ''; /* chưa có khóa còn hạn thì không có buổi nào để chia việc (loai-hv.js) */
    if (days < 0 && days != null) return A.examAsk();
    const aD = days == null ? askDate() : '';
    if (aD) return `<section class="card pad pl-cta" data-tour-at="today">${cam('hi', 64)}<div><h3>${esc(A.uiTx('plAskT', { ngay: full(parse(aD)) }))}</h3><p class="muted">${esc(A.uiTx('plAskS'))}</p></div><a class="btn b-r" href="#/lo-trinh">${esc(A.uiTx('plAskBtn'))} ${icon.next(16)}</a></section>`;
    if (days == null) return `<section class="card pad pl-cta" data-tour-at="today">${cam('hi', 64)}<div><div class="eyebrow">Lộ trình đến ngày thi</div><h3>Đặt ngày thi để có lộ trình học riêng</h3><p class="muted">App chia sẵn việc cần làm mỗi ngày cho đến hôm thi, gồm bài học, đề luyện cho kỹ năng còn yếu và thi thử. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau.</p></div><a class="btn b-r" href="#/lo-trinh">Lập lộ trình ${icon.next(16)}</a></section>`;
    if (days === 0) return `<section class="card pad pl-cta" data-tour-at="today">${cam('happy', 64)}<div><div class="eyebrow">Hôm nay thi</div><h3>Chúc bạn thi thật tốt!</h3><p class="muted">Bạn nhớ ăn sáng, mang giấy tờ tùy thân và đến sớm 30 phút nhé. Bạn đã chuẩn bị rồi, tự tin lên!</p></div></section>`;
    const T = todayTasks(), n = T.filter(isDone).length, all = n === T.length;
    return `<section class="card pad pl-home" data-tour-at="today"><a class="pl-count" href="#/lo-trinh" aria-label="${days} ngày đến ngày thi${tenThi()}, xem lộ trình"><b>${days}</b><small>ngày đến <br>${tenThi() ? 'thi' + tenThi() : 'ngày thi'}</small></a>
      <div class="pl-today"><div class="row"><div><div class="eyebrow">Hôm nay · ${short(parse(A.today()))}</div><h3>${all ? 'Xong hết việc hôm nay rồi!' : `Việc hôm nay (${n}/${T.length})`}</h3></div><a class="btn b-link" href="#/lo-trinh">Xem cả lộ trình ›</a></div>
      ${lateNote()}<ul class="pl-list">${T.map((t) => taskRow(t, true)).join('')}</ul>${missNote()}</div>${oddsBlock()}</section>`;
  };

  /* Bấm Đánh dấu xong cho việc không tự nhận biết được */
  A.planClick = (b) => { if (b.dataset.exres) { prof().examRes = { d: prof().examDate, r: b.dataset.exres }; store.save(); return true; } const k = b.dataset.ptick; if (!k) return false; const pl = P(); if (pl.tick[k]) delete pl.tick[k]; else pl.tick[k] = 1; store.save(); return true; };

  function phases(pj) {
    const D = pj.days; if (!D.length) return '';
    const idx = (re) => D.findIndex((o) => o.keys.some((k) => re.test(k)));
    const lastS = D.map((o) => o.keys.some((k) => /^s:/.test(k))).lastIndexOf(true), firstM = idx(/^m1:/);
    const ph = [], coBai = legs().filter((id) => A.sessionsOf(id).length); /* chỉ kể chặng đã có buổi trong lịch */
    if (lastS >= 0) ph.push(['Học nền tảng', 0, lastS, coBai.length > 1 ? 'Các bài còn lại của ' + coBai.map(legName).join(', ') : 'Các bài còn lại của chặng']);
    const p2s = lastS + 1, p2e = firstM > 0 ? firstM - 1 : D.length - 1;
    if (p2e >= p2s) ph.push(['Luyện đề theo kỹ năng', p2s, p2e, 'Ưu tiên kỹ năng đang yếu']);
    if (firstM >= 0) ph.push(['Thi thử, nước rút', Math.max(firstM, p2s > firstM ? p2s : firstM), D.length - 1, 'Thi thử đủ 4 kỹ năng, xem nhận xét về thời gian làm bài']);
    if (!ph.length) return '';
    return `<div class="pl-ph">${ph.map((p, i) => `<div style="flex:${Math.max(1, p[2] - p[1] + 1)}" class="ph${i}"><i></i><b>${p[0]}</b><small>${p[1] === p[2] ? short(D[p[1]].d) : short(D[p[1]].d) + ' – ' + short(D[p[2]].d)}</small><small>${p[3]}</small></div>`).join('')}</div>`;
  }

  /* D: những gì đang chọn mà chưa bấm Lưu. Chỉ ghi vào lộ trình khi bấm nút (22/12/2026: trước đây chạm vào là lưu luôn) */
  /* Hạn thi học viên đã trả lời lúc tư vấn (ngày cụ thể, hoặc số tuần tính từ hôm nay); chưa trả lời thì trống */
  const askDate = () => { const S = A.goalState ? A.goalState.saved() : {}; if (!S || !S.exam) return ''; if (S.whenMode === 'date') return S.date > A.today() ? S.date : ''; return S.whenMode === 'range' && ((S.gf || {}).when || (S.tk || {}).when) && +S.when > 0 ? A.dayKey(addD(parse(S.whenAt || A.today()), +S.when * 7)) : ''; }; /* whenAt: ngày trả lời câu này, để ngày thi dự tính không trôi theo ngày mở app */
  const MINS = () => (A.rule('planMins') || [60]).map(Number); /* mặc định trùng các mức của Tư vấn (HPD, guest.js) */
  function settings(first, D) {
    const p = prof(), pl = P(), mins = D.mins || minsOf(pl), wd = D.wd || pl.wd;
    if (first && D.examDate == null) { /* lấy sẵn hạn đã trả lời lúc tư vấn */ const g = askDate(); if (g) { D.examDate = g; D.goi = 1; } }
    return `<section class="card pad stack" id="pl-set"><h2 style="font-size:18px">${first ? 'Lập lộ trình của bạn' : 'Cài đặt lộ trình'}</h2>
      <div class="form">
        <div class="field"><label for="pl-date">Ngày thi${A.studyExams && A.studyExams().length > 1 && A.targetField().exam ? ' ' + esc(A.targetField().exam) : ''}</label><input id="pl-date" type="date" data-pf="examDate" min="${A.today()}" value="${esc(D.examDate != null ? D.examDate : first ? '' : p.examDate)}">${D.goi ? `<small class="muted">${esc(A.uiTx('plFromAsk'))}</small>` : ''}</div>
        ${A.targetInputs('pl-target', 'data-pf', 'Mục tiêu', D)}
      </div>
      <div class="field"><span class="pl-lb">Thời gian học mỗi ngày</span><div class="seg" role="group" aria-label="Thời gian học mỗi ngày">${[...new Set(MINS().concat(mins))].sort((a, b) => a - b).map((m) => `<button data-dmins="${m}" aria-pressed="${mins === m}">${hm(m)}</button>`).join('')}</div></div>
      <div class="field"><span class="pl-lb">Ngày học trong tuần</span><div class="seg pl-wd" role="group" aria-label="Ngày học trong tuần">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button data-dwd="${d}" aria-pressed="${wd.includes(d)}">${DOW[d]}</button>`).join('')}</div></div>
      <div><button type="button" class="btn b-r" data-plsave${first || Object.keys(D).length ? '' : ' disabled'}>${esc(A.uiTx('plSave'))}</button></div></section>`;
  }

  /* Mở thẳng #/lo-trinh khi chưa có khóa còn hạn: nói vì sao, đưa đúng một nút */
  const planLock = () => { const het = A.loaiHV() === 'het', W = !het && A.ordSaid ? A.ordSaid() : null, U = (k) => esc(A.uiTx(k)), my = A.myCourse();
    return { title: 'Lộ trình đến ngày thi', edit: () => '#/chu-giao-dien', crumb: ['#/', 'Trang chủ'], html: () => `<div class="card empty les-lock">${cam('think', 88)}<h2>${U('plLockT')}</h2><p class="muted">${U(het ? 'plLockExp' : W ? 'plLockOrd' : 'plLockS')}</p><div class="row" style="justify-content:center;gap:10px">${het ? `<button type="button" class="btn b-r" data-renew="${esc(my)}">${U('plExpBtn')}</button>` : W ? `<button type="button" class="btn b-r" data-ordwait="${esc(W.oid)}">${U('ordSee')}</button>` : `<a class="btn b-r" href="${A.url.goal ? A.url.goal(A.startExam()) : '#/khoa-hoc'}">${U('heroPickBtn')}</a>`}</div></div>` }; };
  A.views.plan = () => { if (!A.hien('lotrinh')) return planLock(); let D = {}; return {
    edit: () => '#/quy-tac-hoc',
    title: 'Lộ trình đến ngày thi',
    crumb: ['#/', 'Trang chủ'],
    html() {
      const days = A.examDays();
      if (days == null || days <= 0) {
        return `${days < 0 && days != null ? A.examAsk() : A.pageHead({ mood: 'hi', title: 'Lộ trình đến ngày thi', sub: days === 0 ? 'Hôm nay là ngày thi, chúc bạn thi thật tốt! Nếu còn thi tiếp, bạn đặt ngày thi mới nhé.' : 'Bạn chọn ngày thi, app sẽ chia sẵn việc cần làm mỗi ngày. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau.' })}${settings(true, D)}`;
      }
      const T = todayTasks(), pl = P(), td = parse(A.today());
      const pj = project(td), fut = project(addD(td, 1), pl.tasks);
      const n = T.filter(isDone).length, exam = parse(prof().examDate);
      const sesLeft = MS().filter((s) => !A.sessionStats(s).done).length, mkLeft = vOn() ? deCan() : 0;
      /* Lời khuyên phải làm theo được: chỉ gợi ý số phút có trong danh sách chọn, không đủ thì nói thẳng và đưa lối khác (đổi chặng, đổi ngày thi) */
      const U = (k, v) => esc(A.uiTx(k, v)), sesOver = new Set(pj.over.filter((k) => /^s:/.test(k)).map((k) => k.split(':')[1])).size, ex0 = (A.findCourse(A.myCourse() || '') || {}).exam || '';
      /* xếp thử với từng mức rồi mới gợi ý, để bấm là kịp thật */
      const LV = { late: 0, short: 1, tight: 2, ok: 3 }, thu = (m) => { const h = pj.N * m; return LV[stateOf({ N: pj.N, need: pj.need, have: h, over: pj.sesM > h + 6 ? ['s:'] : [] }, exam)]; } /* đủ tổng giờ là project() xếp hết bài, nên chỉ cần so giờ */, st = stateOf(pj, exam);
      /* st: xem stateOf. Chưa kịp, thiếu giờ làm đề thì mời mức ít nhất đủ cả bài lẫn đề (cùng số với Tư vấn); vừa kịp thì mời mức có thêm tuần ôn */
      const tight = st === 'tight', short_ = st === 'short', OP = st === 'ok' ? [] : MINS().sort((a, b) => a - b).filter((m) => m > minsOf(pl)).map((m) => [m, thu(m)]), up = (OP.find((x) => x[1] >= (tight ? 3 : 2)) || (sesOver ? OP.find((x) => x[1]) : 0) || [0])[0], more = pl.wd.length < 7, mxm = !up && OP.length ? OP[OP.length - 1][0] : 0; /* mức nào cũng chưa kịp: vẫn mời học nhiều hơn, bớt được số buổi thiếu */
      /* chưa hỏi học từ chặng nào thì hỏi trước, chưa đếm quá tải của những chặng có thể không học */
      const need = !!(ex0 && A.startNeed && A.startNeed(ex0));
      const status = need ? '' : tight && up ? `<div class="pl-warn">${icon.bulb(15)}<div><span>${U('plTight', { gio: hm(minsOf(pl)), them: hm(up) })}</span><div class="pl-fix"><button type="button" class="btn btn-sm b-o" data-pmins="${up}">${U('plFixMins', { gio: hm(up) })}</button></div></div></div>` : sesOver || short_
        ? `<div class="pl-warn">${icon.bulb(15)}<div><span>${short_ ? U('plShort', { gio: hm(minsOf(pl)) }) : U('plOver', { n: theoChang(quaTai(pj.over)) || sesOver + ' bài học' })} ${up ? U(OP.find((x) => x[0] === up)[1] >= 2 ? 'plOverUp' : 'plOverUpS', { gio: hm(up) }) : U(!more && !mxm && !(ex0 && A.startWhole && A.startWhole(ex0) && legs().length > 1) ? 'plOverOne' : 'plOverNo')}</span><div class="pl-fix">${up ? `<button type="button" class="btn btn-sm b-o" data-pmins="${up}">${U('plFixMins', { gio: hm(up) })}</button>` : ''}${mxm ? `<button type="button" class="btn btn-sm b-o" data-pmins="${mxm}">${U('plFixMins', { gio: hm(mxm) })}</button>` : ''}${more && !up ? `<button type="button" class="btn btn-sm b-o" data-pwall>${U('plFixDays')}</button>` : ''}${ex0 && A.startWhole && A.startWhole(ex0) && legs().length > 1 ? `<button type="button" class="btn btn-sm b-o" data-stpick="${esc(ex0)}">${U('stChange')}</button>` : ''}<button type="button" class="btn btn-sm b-o" data-pdate>${U('plFixDate')}</button></div></div></div>`
        : soonN() ? `<p class="pl-ok">${icon.info ? icon.info(15) : icon.check(15)}<span>${U('plSoon')}</span></p>`
        : `<p class="pl-ok">${icon.check(15)}<span>${U(tight ? 'plOkTight' : 'plOkAll', { gio: hm(minsOf(pl)), ngay: pl.wd.length })}${pj.over.length ? ' ' + U('plOverTest') : ''}</span></p>`;
      /* Khóa hết hạn trước ngày thi: báo từ bây giờ, không đợi tới lúc hết hạn */
      const uE = A.units().filter((u) => !u.wait && u.left > 0 && (u.exams || []).includes(ex0)).sort((a, b) => b.end - a.end)[0], lack = uE ? Math.ceil((+exam - +uE.end) / 864e5) : 0;
      const lackNote = lack > 0 ? `<p class="pl-warn pl-exp">${icon.clock(15)}<span>${U('plLack', { ngay: A.fmtDate(uE.end), n: lack })}</span><button class="btn btn-sm b-o" data-renew="${esc(uE.cid || 'app')}">${U('plExpBtn')}</button></p>` : '';
      /* Thời lượng buổi học đã chỉnh theo nhịp học thật (xem pace.js) */
      const pf = A.pace ? A.pace.factor() : 1;
      const paceNote = pf !== 1 ? `<p class="pl-miss">${icon.bulb(14)}<span>Theo tốc độ học bài của bạn, mỗi bài học mất khoảng ${hm(A.pace.mins(A.sesMins(A.myCourse() || A.MAIN_COURSE)))} (dự kiến là ${hm(A.sesMins(A.myCourse() || A.MAIN_COURSE))}).</span></p>` : '';
      const xc = legs().find((id) => A.courseAccess(id) === 'exp'), expNote = xc ? `<p class="pl-warn pl-exp">${icon.clock(15)}<span>${esc(A.uiTx('plExp', { khoa: A.courseName(A.findCourse(xc)) }))}</span><button class="btn btn-sm b-o" data-checkout="${esc(xc)}">${esc(A.uiTx('plExpBtn'))}</button></p>` : '';
      const week = fut.days.slice(0, 7);
      const dayCard = (o) => `<li class="pl-day${o.rest ? ' rest' : ''}"><div class="pl-dh"><b>${short(o.d)}</b><small>${hm(o.keys.map(task).filter(Boolean).reduce((s, t) => s + t.mins, 0))}</small></div><ul>${o.keys.map(task).filter(Boolean).filter((t) => t.kind !== 'quick').map((t) => `<li><span class="pl-dot k-${t.kind}"></span>${esc(t.title)}</li>`).join('') || '<li class="muted">Luyện nhanh 5 phút</li>'}</ul></li>`;
      return `<section class="pl-hero card pad"><div class="pl-count big"><b>${days}</b><small>ngày đến ngày thi${tenThi()}</small></div>
          <div class="pl-sum"><div class="eyebrow">Thi ngày ${full(exam)} · Mục tiêu ${esc((A.targetField().label ? A.targetField().label + ' ' : '') + (legs().length ? A.goalLegs(A.findCourse(A.myCourse()).exam).goal : A.targetField().val))}</div><h2>Còn ${sesLeft} bài học${soonN() ? ` (thêm ${soonN()} bài sắp mở)` : ''}${mkLeft ? `, ${mkLeft} đề thi thử` : ''}</h2>${expNote || lackNote + status}${paceNote}${A.lessonMins(A.myCourse() || A.MAIN_COURSE) <= SM() * 0.75 ? `<p class="muted pl-app">${U('plApp', { gio: hm(SM()) })}</p>` : ''}</div>${cam(sesOver ? 'think' : 'happy', 84)}</section>
        ${need ? A.startAsk(ex0) : phases(pj)}
        <section class="card pad stack"><div class="row"><div><div class="eyebrow">Hôm nay · ${short(td)}</div><h2 style="font-size:20px">${n === T.length ? 'Xong hết việc hôm nay rồi!' : `Việc hôm nay (${n}/${T.length})`}</h2></div>${n === T.length ? cam('happy', 48) : ''}</div>
          ${pl.wd.includes(td.getDay()) ? '' : '<p class="muted">Hôm nay là ngày nghỉ theo lịch của bạn. Bạn làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé.</p>'}
          <ul class="pl-list">${T.map((t) => taskRow(t, true)).join('')}</ul>
          ${missNote()}
          ${n === T.length && fut.days[0] ? `<p class="muted" style="font-size:14px">Bạn còn thời gian? Làm trước việc của ${short(fut.days[0].d)}: <a href="${(task(fut.days[0].keys.find((k) => k !== 'q') || 'q') || {}).href}">${esc((task(fut.days[0].keys.find((k) => k !== 'q') || 'q') || {}).title || '')}</a></p>` : ''}</section>
        <section class="stack"><div class="sec-h"><h2>7 ngày học tới</h2></div>${week.length ? `<ul class="pl-week">${week.map(dayCard).join('')}</ul>` : '<p class="muted">Không còn ngày học nào trước ngày thi.</p>'}</section>
        ${fut.days.length > 7 ? `<details class="card pad pl-all"><summary><b>Xem toàn bộ lộ trình (${fut.days.length} ngày học)</b></summary><ul class="pl-week">${fut.days.slice(7).map(dayCard).join('')}</ul></details>` : ''}
        ${settings(false, D)}`;
    },
    onClick(b) {
      if (A.planClick(b)) return true;
      const pl = P();
      if (b.dataset.pmins) { pl.mins = +b.dataset.pmins; store.save(); return true; }
      if (b.dataset.pwall != null) { pl.wd = [0, 1, 2, 3, 4, 5, 6]; store.save(); return true; }
      if (b.dataset.pdate != null) { const i = document.getElementById('pl-date'); if (i) { i.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); i.focus({ preventScroll: true }); } return false; }
      if (b.dataset.dmins) { D.mins = +b.dataset.dmins; return true; }
      if (b.dataset.dwd) { const d = +b.dataset.dwd, w = D.wd || pl.wd; if (w.includes(d)) { if (w.length > 1) D.wd = w.filter((x) => x !== d); else A.toast('Bạn chọn ít nhất 1 ngày học nhé'); } else D.wd = w.concat(d).sort(); return true; }
      if (b.dataset.plsave != null) {
        if (!(D.examDate != null ? D.examDate : A.examDays() > 0 ? prof().examDate : '')) { A.toast(A.uiTx('plNoDate')); const i = document.getElementById('pl-date'); if (i) i.focus(); return false; }
        const TF = A.targetField(); if (!TF.set && !D['target:' + TF.exam]) { A.toast(A.uiTx('plNoGoal')); const i = document.getElementById('pl-target'); if (i) i.focus(); return false; } /* không tự gán mục tiêu */
        if (D.mins) pl.mins = D.mins; if (D.wd) pl.wd = D.wd; Object.keys(D).filter((k) => /^(examDate|target)/.test(k)).forEach((k) => A.setProfile(k, D[k]));
        store.save(); D = {}; A.toast('Đã cập nhật lộ trình'); setTimeout(() => scrollTo({ top: 0 }), 0); return true; }
    },
    onChange(e) {
      const f = e.target.dataset && e.target.dataset.pf; if (!f) return;
      D[f] = e.target.value; delete D.goi; const b = document.querySelector('[data-plsave]'); if (b) b.disabled = false; /* không vẽ lại: đang gõ ngày thì không mất con trỏ */
    }
  }; };
})(window.App);
