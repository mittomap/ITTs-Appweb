/* Lộ trình đến ngày thi: từ ngày thi, mục tiêu, số phút mỗi ngày và các ngày học trong tuần,
   chia toàn bộ việc còn lại (buổi học, đề luyện theo kỹ năng yếu, thi thử) ra từng ngày.
   Việc hôm nay được chốt lúc mở app trong ngày; việc chưa xong tự dồn sang các ngày sau. */
(function (A) {
  const { store } = A;
  const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  /* Ngày học mặc định: đúng số ngày một tuần của tư vấn (GOAL.daysPerWeek), nghỉ Chủ nhật trước */
  const WD = () => [1, 2, 3, 4, 5, 6, 0].slice(0, Math.min(7, Math.max(1, +(A.GOAL || {}).daysPerWeek || 6))).sort();
  const P = () => { const s = store.get(), d = { wd: WD(), day: '', sig: '', tasks: [], miss: 0, tick: {} }; s.plan = s.plan || {}; Object.keys(d).forEach((k) => { if (s.plan[k] == null) s.plan[k] = d[k]; }); return s.plan; };
  /* Số phút mỗi ngày: học viên đã chọn ở Lộ trình; chưa chọn thì theo câu đã tự trả lời lúc tư vấn (A.goalState; số app điền sẵn không tính), chưa tư vấn thì 1,5 giờ như A.myHpd. Không tự ghi giá trị mặc định vào dữ liệu */
  const minsOf = (pl) => { if (+pl.mins > 0) return +pl.mins; const S = A.goalState ? A.goalState.saved() : {}; return S.exam && +S.hpd > 0 && ((S.tk || {}).hpd || (S.gf || {}).hpd) ? Math.round(+S.hpd * 60) : 90; };
  A.planMins = () => minsOf(P());
  /* Số giờ mỗi ngày của học viên cho mọi chỗ nói "bao nhiêu tuần": đã đặt ở Lộ trình, không thì câu trả lời tư vấn, không thì 1,5 giờ như tư vấn */
  const hpdRieng = () => { const m = +P().mins; if (m > 0) return m / 60; const S = A.goalState ? A.goalState.saved() : {}; return S.exam && +S.hpd > 0 && ((S.tk || {}).hpd || (S.gf || {}).hpd) ? +S.hpd : 0; };
  A.myHpd = () => hpdRieng() || 1.5;
  /* Số giờ mỗi ngày để tính một chương trình mất bao lâu ở trang Khóa học, trang khóa, hộp So sánh mở từ đó: không thấp hơn mức ít nhất của tốc độ ghi ngay trên ô. Chưa có khóa, chưa nói mỗi ngày học bao lâu thì tính đúng mức ít nhất đó (31/12/2026: trước đây tốc độ nào cũng tính 1,5 giờ nên Bình thường và Nhanh cùng ra 3 tháng) */
  A.hpdCua = (c) => { const it = A.phutItNhat(c) / 60, h = hpdRieng() || (A.examStages(c.exam).some((x) => x.owned) ? 1.5 : 0); return Math.max(h, it) || 1.5; };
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
  const SM = (c) => A.HBM(c), MOCKM = () => (+(A.GOAL || {}).hoursPerMock || 3) * 60, pf = () => (A.pace ? A.pace.factor() : 1);
  const raw = (s) => { const M = A.partMins(s), f = pf(); return M && M.map((m) => m * f); };
  const lenOf = (s, a, b) => { const M = raw(s); return !M ? SM(A.courseOfSession(s.id)) * pf() : (a == null ? M : M.slice(a, b + 1)).reduce((x, y) => x + y, 0); };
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
      const T = A.PRACTICE.find((x) => x.id === id); if (!T) return null; const m = A.skMeta(T.kn || T.skill);
      return { key, kind: T.skill, ic: m.icon, title: `${k === 'pr' ? 'Làm lại đề' : 'Luyện đề'} ${T.skill === 'mixed' ? T.title.charAt(0).toLowerCase() + T.title.slice(1) : m.name + ': ' + T.title}`, mins: T.mins + 5, href: A.url.exam(id), note: T.skill === 'mixed' && !T._ol ? A.uiTx('mixPlan') : T.skill === 'speaking' ? 'Ghi âm và tự chấm' : A.uiTx('cgPlan'), done: () => tested(id, k === 'pr' ? P().day : null) };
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
  const legName = (id) => { const c = A.findCourse(id) || {}, ten = c.id ? A.changTen(c) : ''; return 'chặng ' + ten; };
  const isDone = (t) => t.manual ? !!P().tick[t.key] : t.done();

  /* Thứ tự đề luyện: kỹ năng yếu trước (xoay vòng các kỹ năng), trong mỗi kỹ năng ưu tiên độ khó gần mục tiêu */
  /* Lộ trình theo khóa của chính học viên (buổi của khóa đang học); đề VSTEP chỉ xếp khi học viên có VSTEP (A.myExams) */
  /* Các chặng tính vào mục tiêu: A.goalLegs (views/pages.js), chung với trang Khóa học */
  const tenThi = () => { const c = A.findCourse(A.myCourse()); return c && c.exam ? ' ' + c.exam : ''; }; /* học từ hai kỳ thi trở lên: số ngày phải nói là kỳ nào */
  const legs = () => { const my = A.myCourse(), c = my && A.findCourse(my); if (!c) return []; const L = A.goalLegs(c.exam).L.map((x) => x.id); return L.length ? L : [my]; };
  /* Chặng đang học còn bài sắp mở thì chưa xếp bài của chặng sau: lịch không được đưa học viên từ Bài 3 của A1 → A2 thẳng lên A2 → B1 (28/12/2026) */
  const tiep = () => { const L = legs(), i = L.findIndex((id) => A.choMoBai && A.choMoBai(A.findCourse(id))); return i < 0 ? L : L.slice(0, i + 1); };
  const MS = () => (A.myCourse() ? [].concat(...tiep().map((id) => A.sessionsOf(id))) : A.sessionsOf(A.MAIN_COURSE).slice(0, Math.max(0, A.rule('trialSes')))); /* chưa mua khóa: chỉ các buổi học thử */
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
    return out.slice(0, 60); /* có hơn 500 đề mỗi kỳ thi, lịch không dùng tới nhiều hơn vậy */
  }

  /* Số đề thi thử còn phải làm = số đề Tư vấn đã tính cho mục tiêu này (GOAL.mocksB1, mocksB2...) trừ các đề đã làm, để hai màn nói cùng một số. APTIS chưa xếp đề vào lịch nhưng vẫn chừa giờ. Đề còn dư là việc làm thêm khi rảnh */
  const deCan = () => { const c = examOn(), G = A.GOAL || {}, ex = c ? c.exam : 'VSTEP'; if ((G.noMock || []).includes(ex)) return 0; const g = A.targetField(ex).val, n = g === 'B1' ? +G.mocksB1 : g === 'B2' ? +G.mocksB2 : +G.mocksOther, D = A.MOCKS.filter((T) => A.examOf(T) === ex && !T.secs), open = D.filter((T) => !tested(T.id) && (ex !== 'VSTEP' || A.guestCan('m', T.id))).length, left = Math.max(0, (isFinite(n) ? n : 3) - D.filter((T) => tested(T.id)).length); return ex === 'VSTEP' ? Math.min(open, left) : left; };
  /* Chia việc từ ngày start đến trước ngày thi. skip: các việc coi như đã xong (việc hôm nay khi xem các ngày sau). */
  /* opt: { mins, exam } để thử số phút, ngày thi khác mà không đổi lộ trình đã lưu */
  const project = (start, skip, opt) => A.nhoQuyen(() => xepLich(start, skip, opt));
  function xepLich(start, skip, opt) {
    opt = opt || {};
    const pl = P(), exam = opt.exam ? new Date(opt.exam) : parse(prof().examDate), { days, rest } = A.goalStudy(Math.round((exam - start) / 864e5), pl.wd, start); /* cùng cách đếm ngày với Tư vấn (goal-calc.js) */
    const cap = Math.max(20, opt.mins || minsOf(pl));
    const out = days.map((d) => ({ d, keys: [], used: 0 })), N = out.length, over = [], sk = new Set(skip || []);
    const skipPart = (id, i) => (skip || []).some((k) => { const [t, x, rg] = k.split(':'); if (t !== 's' || x !== id) return false; if (!rg) return true; const [a, b] = rg.split('-').map(Number); return i >= a && i <= b; });
    /* 1) Các buổi chưa xong, theo thứ tự, từng phần một (khóa hết hạn: không xếp buổi đang khóa vào lộ trình) */
    const ses = MS().filter((s) => !A.sessionStats(s).done && A.sessionOpen(A.courseOfSession(s.id), s.id)), U = [];
    ses.forEach((s, n) => { const M = raw(s); if (!M) { if (!sk.has('s:' + s.id)) U.push({ s, i: -1, m: lenOf(s), n }); return; } M.forEach((m, i) => { if (!skipPart(s.id, i) && !partsDone(s, i, i)) U.push({ s, i, m, n }); }); });
    const mkAll = vOn() ? A.MOCKS.filter((T) => !T.secs && !tested(T.id) && A.guestCan('m', T.id)).sort((x, y) => (A.deGiu(y) ? 1 : 0) - (A.deGiu(x) ? 1 : 0)) /* đề để dành cho Thi thử trước, không trùng câu với Luyện tập */ : [], mkN = deCan(), mk = mkAll.slice(0, mkN), pr = practiceOrder().filter((T) => !sk.has('p:' + T.id));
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
    const f = A.goalFit(A.goalWks(pj.need / 60, x, dpw, pj.N, w), w, Math.max(0, +(A.GOAL || {}).bufferWeeks || 0), A.goalDu(pj.need / 60, x, dpw, Math.round((exam - parse(A.today())) / 864e5))); return f === 'late' ? 'short' : f; };
  A.planState = (mins) => stateOf(project(parse(A.today()), null, { mins }), parse(prof().examDate)); /* mins trống: mức đang chọn */
  /* Giờ học, ngày thi, mục tiêu Lộ trình đang dùng, để Tư vấn (goal.js S0) mở theo; k đổi khi một trong các số này đổi hoặc sang ngày mới */
  A.planSig = (ex) => { try { const c = examOn(), pl = P(), d = prof().examDate || ''; if (!c || !ex || c.exam !== ex || (A.auth && A.auth.guest)) return null; return { k: [A.today(), d, +pl.mins || 0, A.targetField(ex).val].join('|'), hpd: +pl.mins > 0 ? pl.mins / 60 : 0, date: d > A.today() ? d : '' }; } catch (e) { return null; } };
  const examOn = () => A.findCourse(A.myCourse() || '');
  /* Số liệu thật của học viên đang học, đưa vào goalCalc (ans.mine) để Tư vấn và Lộ trình tính cùng một đề bài */
  A.goalMine = (ans) => { const r = A.nhoQuyen((nho) => { const k = 'mine ' + ((ans || {}).exam || ''); if (!nho.has(k)) nho.set(k, soLieu(ans)); return nho.get(k); }); return r && Object.assign({}, r); }; /* chỉ phụ thuộc kỳ thi đang hỏi: Tư vấn thử hơn chục phương án một lượt thì tính một lần */
  const soLieu = (ans) => { try { const c = examOn(); if (!c || !ans || (A.auth && A.auth.guest)) return null; const pl = P(), de = A.MOCKS.filter((T) => A.examOf(T) === ans.exam && !T.secs && tested(T.id)).length /* đề thi thử đã làm */; if (c.exam !== ans.exam) return { rate: pf(), de, wd: pl.wd.slice(), dpw: pl.wd.length || 6 }; /* hỏi kỳ thi khác: vẫn là người này, nên giữ nhịp học, số ngày học */ const r = { rate: pf(), de, wd: pl.wd.slice(), dpw: pl.wd.length || 6, goal: A.targetField(c.exam).val, legs: legs() };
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

  /* Bỏ lỡ việc hôm trước (viec), hoặc nghỉ từ ba ngày trở lên (nghi): cùng một phép đếm ngày nghỉ với câu chào ở Trang chủ; ngày có làm bài là ngày học */
  const lo = () => { const pl = P(); return pl.miss ? { viec: pl.miss, nghi: A.awayDays ? A.awayDays() : 0 } : null; };

  /* Số buổi chưa kịp, tách theo chặng khi lộ trình có từ hai chặng: "24 buổi chặng A2 → B1 và 36 buổi chặng B1 → B2" */
  const quaTai = (over) => new Set(over.filter((k) => /^s:/.test(k)).map((k) => k.split(':')[1]));
  const theoChang = (ids) => { if (!ids.size || legs().length < 2) return ''; const M = {}; ids.forEach((id) => { const c = A.courseOfSession(id); M[c] = (M[c] || 0) + 1; }); const L = Object.keys(M).map((c) => { const I = (A.COURSE_INFO || {})[c] || {}; return `${M[c]} bài chặng ${I.from && I.to ? I.from + ' → ' + I.to : legName(c)}`; }); return L.length > 1 ? L.slice(0, -1).join(', ') + ' và ' + L[L.length - 1] : L[0]; };
  /* Trang chủ: lộ trình chưa kịp ngày thi thì nói luôn, cùng số buổi với trang Lộ trình. '' là kịp, hoặc khối Nhà tiên tri ngay cạnh đã nói rồi */
  const chuaKip = () => { let q; try { q = quaTai(project(parse(A.today())).over); } catch (e) { return ''; } if (!q.size) return ''; try { if (vOn() && A.targetField('VSTEP').set && A.passOdds().late) return ''; } catch (e) { /* bỏ qua */ } return theoChang(q) || q.size + ' bài học'; };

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
  /* Khối Nhà tiên tri cần gì: null là không hiện (không học VSTEP, hoặc chưa đặt mục tiêu: không đoán theo mức app tự gán). tre: chữ "41 bài học" khi lộ trình chưa kịp ngày thi, lúc đó không đưa số % (70% cạnh "còn 41 bài chưa kịp" là hai lời trái nhau) */
  const tienTri = () => { if (!vOn() || !A.targetField('VSTEP').set) return null; let o; try { o = A.passOdds(); } catch (e) { return null; }
    let tre = ''; if (!o.wait && o.late) { try { const q = quaTai(project(parse(A.today())).over); tre = q.size === o.late ? theoChang(q) : ''; } catch (e) { /* bỏ qua */ } tre = tre || o.late + ' bài học'; }
    return Object.assign({}, o, { tre }); };

  /* Đánh dấu xong cho việc không tự nhận biết được */
  const danhDau = (k) => { const pl = P(); if (pl.tick[k]) delete pl.tick[k]; else pl.tick[k] = 1; store.save(); };

  /* Các chặng lớn của lộ trình: [tên, ngày đầu, ngày cuối, ghi chú] */
  function phases(pj) {
    const D = pj.days; if (!D.length) return [];
    const idx = (re) => D.findIndex((o) => o.keys.some((k) => re.test(k)));
    const lastS = D.map((o) => o.keys.some((k) => /^s:/.test(k))).lastIndexOf(true), firstM = idx(/^m1:/);
    const ph = [], coBai = legs().filter((id) => A.sessionsOf(id).length); /* chỉ kể chặng đã có buổi trong lịch */
    if (lastS >= 0) ph.push(['Học nền tảng', 0, lastS, coBai.length > 1 ? 'Các bài còn lại của ' + coBai.map(legName).join(', ') : 'Các bài còn lại của chặng']);
    const p2s = lastS + 1, p2e = firstM > 0 ? firstM - 1 : D.length - 1;
    if (p2e >= p2s) ph.push(D.slice(p2s, p2e + 1).some((o) => o.keys.some((k) => /^pr?:/.test(k))) ? ['Luyện đề theo kỹ năng', p2s, p2e, 'Ưu tiên kỹ năng đang yếu'] : ['Ôn tập', p2s, p2e, 'Ôn lại các bài đã học']); /* APTIS chưa xếp đề vào lịch: không ghi là luyện đề */
    if (firstM >= 0) ph.push(['Thi thử, nước rút', /* bài học xếp tới tận ngày cuối thì tính từ ngày có đề thi thử đầu tiên */ p2s < D.length ? Math.max(firstM, p2s) : firstM, D.length - 1, 'Thi thử đủ 4 kỹ năng, xem nhận xét về thời gian làm bài']);
    return ph.map((p) => ({ ten: p[0], dai: Math.max(1, p[2] - p[1] + 1), ngay: p[1] === p[2] ? short(D[p[1]].d) : short(D[p[1]].d) + ' – ' + short(D[p[2]].d), note: p[3] }));
  }

  /* Toàn bộ lộ trình, mỗi ngày học một nút (next/man/lo-trinh/DuongNgay.tsx). D: ngày học từ hôm nay (nếu hôm nay là ngày học) tới trước ngày thi, over: việc không kịp xếp.
     Chia khúc theo chặng có bài học, rồi tới luyện đề (hoặc ôn tập khi lịch không có đề), rồi thi thử. xong: chặng học hết bài trước ngày thi, chỉ khi đó mới cắm cờ.
     qua: các ngày đã học thật (store.activity), để số thứ tự ngày nối tiếp chứ không về 1 mỗi sáng */
  function khuc(D, over) {
    const td = A.today(), qua = Object.keys(store.get().activity || {}).filter((k) => k < td).sort().map(parse);
    const cua = D.map((o) => { const k = o.keys.find((x) => /^s:/.test(x)); return k ? A.courseOfSession(k.split(':')[1]) : ''; }), cuoi = cua.reduce((x, c, i) => (c ? i : x), -1), m1 = D.findIndex((o, i) => i > cuoi && o.keys.some((k) => /^m[12]:/.test(k))), coDe = D.some((o, i) => i > cuoi && (m1 < 0 || i < m1) && o.keys.some((k) => /^pr?:/.test(k)));
    const thieu = new Set(over.filter((k) => /^s:/.test(k)).map((k) => A.courseOfSession(k.split(':')[1]))), out = []; let nay = cua.find(Boolean) || '';
    D.forEach((o, i) => { if (cua[i]) nay = cua[i]; const ma = i <= cuoi ? nay : m1 >= 0 && i >= m1 ? 'thi' : coDe ? 'de' : 'on'; let k = out[out.length - 1]; if (!k || k.ma !== ma) out.push((k = { ma, tu: qua.length + i + 1, ngay: [] })); k.ngay.push(o); });
    return { qua, khuc: out.map((k) => { const c = A.findCourse(k.ma), het = !!c && !thieu.has(c.id) && A.courseTotalN(c) <= A.sessionsOf(c.id).length && A.sessionsOf(c.id).every((s) => A.sessionOpen(c.id, s.id)); return { ma: k.ma, chang: c ? legName(c.id).replace('chặng ', '') : '', tu: k.tu, xong: het, ngay: k.ngay.map(vA) }; }) };
  }
  const vA = (o) => { const L = o.keys.map(task).filter(Boolean); return { d: o.d, rest: !!o.rest, phut: L.reduce((s, t) => s + t.mins, 0), L: L.filter((t) => t.kind !== 'quick') }; };

  /* Hạn thi học viên đã trả lời lúc tư vấn (ngày cụ thể, hoặc số tuần tính từ hôm nay); chưa trả lời thì trống */
  const askDate = () => { const S = A.goalState ? A.goalState.saved() : {}; if (!S || !S.exam) return ''; if (S.whenMode === 'date') return S.date > A.today() ? S.date : ''; return S.whenMode === 'range' && ((S.gf || {}).when || (S.tk || {}).when) && +S.when > 0 ? A.dayKey(addD(parse(S.whenAt || A.today()), +S.when * 7)) : ''; }; /* whenAt: ngày trả lời câu này, để ngày thi dự tính không trôi theo ngày mở app */
  const MINS = () => (A.rule('planMins') || [60]).map(Number); /* mặc định trùng các mức của Tư vấn (HPD, guest.js) */

  /* Mọi con số trang Lộ trình cần (đã đặt ngày thi, chưa tới ngày). Giao diện: next/man/lo-trinh/LoTrinh.tsx */
  function tongQuan() {
    const T = todayTasks(), pl = P(), td = parse(A.today()), pj = project(td), fut = project(addD(td, 1), pl.tasks), exam = parse(prof().examDate), my = A.myCourse() || A.MAIN_COURSE;
    /* Lời khuyên phải làm theo được: chỉ gợi ý số phút có trong danh sách chọn, không đủ thì nói thẳng và đưa lối khác (đổi chặng, đổi ngày thi) */
    const sesOver = quaTai(pj.over).size, ex0 = (A.findCourse(A.myCourse() || '') || {}).exam || '';
    /* xếp thử với từng mức rồi mới gợi ý, để bấm là kịp thật */
    const LV = { late: 0, short: 1, tight: 2, ok: 3 }, thu = (m) => { const h = pj.N * m; return LV[stateOf({ N: pj.N, need: pj.need, have: h, over: pj.sesM > h + 6 ? ['s:'] : [] }, exam)]; } /* đủ tổng giờ là project() xếp hết bài, nên chỉ cần so giờ */, st = stateOf(pj, exam);
    /* st: xem stateOf. Chưa kịp, thiếu giờ làm đề thì mời mức ít nhất đủ cả bài lẫn đề (cùng số với Tư vấn); vừa kịp thì mời mức có thêm tuần ôn */
    const tight = st === 'tight', OP = st === 'ok' ? [] : MINS().sort((a, b) => a - b).filter((m) => m > minsOf(pl)).map((m) => [m, thu(m)]), up = OP.find((x) => x[1] >= (tight ? 3 : 2)) || (sesOver ? OP.find((x) => x[1]) : 0) || [0, 0];
    /* Khóa hết hạn trước ngày thi: báo từ bây giờ, không đợi tới lúc hết hạn */
    const uE = A.units().filter((u) => !u.wait && u.left > 0 && (u.exams || []).includes(ex0)).sort((a, b) => b.end - a.end)[0], thieu = uE ? Math.ceil((+exam - +uE.end) / 864e5) : 0;
    const f0 = fut.days[0], pf = A.pace ? A.pace.factor() : 1;
    return {
      T, exam, st, sesOver, ex0, tight,
      thieuGioDe: st === 'short',
      conBai: MS().filter((s) => !A.sessionStats(s).done).length, conDe: vOn() ? deCan() : 0, sapMo: soonN(),
      hoiChang: !!(ex0 && A.startNeed && A.startNeed(ex0)), /* chưa hỏi học từ chặng nào thì hỏi trước, chưa đếm quá tải của những chặng có thể không học */
      doiChang: !!(ex0 && A.startWhole && A.startWhole(ex0) && legs().length > 1),
      up: up[0], upDu: up[1] >= 2, nhieuNhat: !up[0] && OP.length ? OP[OP.length - 1][0] : 0 /* mức nào cũng chưa kịp: vẫn mời học nhiều hơn, bớt được số buổi thiếu */, themNgay: pl.wd.length < 7,
      quaTai: theoChang(quaTai(pj.over)) || sesOver + ' bài học', thuaDe: pj.over.length > 0,
      hetHan: thieu > 0 ? { ngay: uE.end, n: thieu, cid: uE.cid || 'app' } : null,
      khoaHet: legs().find((id) => A.courseAccess(id) === 'exp') || '',
      nhip: pf !== 1 ? { that: A.pace.mins(A.sesMins(my)), du: A.sesMins(my) } : null, /* thời lượng bài học đã chỉnh theo nhịp học thật (pace.js) */
      gioBuoi: A.lessonMins(my) <= SM(my) * 0.75 ? SM(my) : 0,
      muc: (A.targetField().label ? A.targetField().label + ' ' : '') + (legs().length ? A.goalLegs(A.findCourse(A.myCourse()).exam).goal : A.targetField().val),
      ph: phases(pj), nghiNay: !pl.wd.includes(td.getDay()), ngay: fut.days.map(vA), duong: khuc((pl.wd.includes(td.getDay()) ? [{ d: td, keys: pl.tasks }] : []).concat(fut.days), fut.over), truoc: f0 ? { d: f0.d, t: task(f0.keys.find((k) => k !== 'q') || 'q') } : null
    };
  }
  /* D: những gì học viên chọn ở Cài đặt lộ trình mà chưa bấm Lưu; chỉ ghi khi bấm nút */
  const luu = (D) => { const pl = P(); if (D.mins) pl.mins = D.mins; if (D.wd) pl.wd = D.wd; Object.keys(D).filter((k) => /^(examDate|target)/.test(k)).forEach((k) => A.setProfile(k, D[k])); store.save(); };
  A.loTrinh = { P, viec: todayTasks, xong: isDone, lo, chuaKip, tienTri, danhDau, tongQuan: () => A.nhoQuyen(tongQuan), luu, phut: () => minsOf(P()), mucPhut: MINS, hanTuVan: askDate, tenThi, DOW, parse, ngan: short, dayDu: full, gio: hm };
})(window.App);
