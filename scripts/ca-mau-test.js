/* CA MẪU PHẦN TƯ VẤN (docs/14 mục 9): người thật kể hoàn cảnh, đáp án viết TRƯỚC khi mở app (test/ca-mau/tu-van.json).
   Bài này tự cộng lại bằng phép tính riêng, KHÔNG gọi hàm tính nào của app để lấy đáp án (chỉ lấy số bài, giờ mỗi bài). Các bài quét khác hỏi "app có khớp với chính nó không"; bài này hỏi "app nói có đúng với người này không".
   Soi hai lớp: lời khuyên (goalCalc, goalAdvise) và từng con số trên màn Tư vấn khi người đó đăng nhập.
   Chạy: python3 scripts/may-chu.py & node scripts/ca-mau-test.js [số ca]   (~25 giây). Anh bắt được lỗi mới thì thêm ca, không xóa ca cũ. */
const { chromium } = require('./chu-thuong.js').hienThu(), CA = require('../test/ca-mau/tu-van.json');
const fs = require('fs'), path = require('path'), WEB = path.join(__dirname, '../../itts-app-web-info/index.html');
const B = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html$/, ''), ONLY = +process.argv[2] || 0, DAY = 864e5;
const lech = (a, b) => { let i = 0; while (a[i] && a[i] === b[i]) i++; return a.slice(Math.max(0, i - 25), i + 50); };
const TEN = { mid: 'Bình thường', fast: 'Nhanh', rush: 'Cấp tốc' };

/* Đếm ngày học trên lịch: học 6 ngày một tuần, nghỉ Chủ nhật; hôm sát ngày thi chỉ ôn nhẹ nên không tính (luật 23/12/2026, docs/02 mục Kịp hay chưa kịp), trừ khi chỉ còn dưới 4 ngày học.
   Trước 01/01/2027 chỗ này lấy số ngày x 6/7: còn 11 ngày thì luôn ra 9, trong khi từ thứ Sáu tới thứ Ba tuần sau nữa có hai Chủ nhật, chỉ còn 8 buổi học thật. Bài kiểm qua hay hỏng tùy chạy vào thứ mấy */
const demNgay = (n, tu) => { let hoc = 0, cn = false; for (let i = 0; i < n; i++) { const d = new Date(tu); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); cn = d.getDay() === 0; if (!cn) hoc++; } return hoc >= 4 && !cn ? hoc - 1 : hoc; };

/* Đáp án: chỉ dùng số bài, giờ mỗi bài, số đề */
const dapAn = (ca, KH, HOC) => { /* HOC: nhịp đang học dở; bài đã học chỉ tính cho nhịp đó, vì mỗi nhịp là một chương trình riêng */
  const bac = KH.bac, i = (x) => bac.indexOf(String(x)), ch = KH.chang.filter((c) => i(c.dich) > i(ca.now) && i(c.dich) <= i(ca.goal));
  const ngayHoc = ca.ngay ? demNgay(ca.ngay, ca.tu || Date.now()) : 0, nhip = {};
  for (const n of ['mid', 'fast', 'rush']) { if (!ch.length || !ch.every((c) => c[n])) continue; let con = 0, ca0 = 0; ch.forEach((c, k) => { const [bai, gio] = c[n], xong = k || n !== HOC ? 0 : ca.daHoc; con += (bai - xong) * gio; ca0 += bai * gio; });
    const con2 = con + Math.max(0, KH.de - ca.deDaLam) * KH.gioDe; nhip[n] = { con: con2, tong: ca0 + KH.de * KH.gioDe, moiNgay: ngayHoc ? con2 / ngayHoc : 0, xong: Math.ceil(con2 / ca.gio / 6 * 7) }; }
  /* Giờ tối thiểu mỗi ngày của Nhanh, Cấp tốc (anh 30/12/2026: "cần học tối thiểu bao nhiêu tiếng mỗi ngày, khác nhau chỗ đó"): học ít giờ hơn mức đó thì nhịp này không hợp; đang học dở thì không chặn */
  const san = (n) => (n === 'mid' || (n === HOC && ca.daHoc) ? 0 : (KH.san || {})[n] || 0), can = (n) => Math.max(san(n), nhip[n].moiNgay); if (ca.ngay && !Object.keys(nhip).some((n) => can(n) <= ca.gio)) { const x = Object.keys(nhip).sort((a, b) => Math.ceil(can(a) * 2 - 1e-9) - Math.ceil(can(b) * 2 - 1e-9))[0]; if (can(x) <= 3) return { nhip, duoc: [x], thieu: true }; }
  const ds = Object.keys(nhip), vua = ds.filter((n) => can(n) <= ca.gio), nen = (ca.daHoc && vua.includes(HOC) ? HOC : vua[0]) /* đang học dở nhịp nào mà còn vừa sức thì học tiếp nhịp đó, không bắt đầu lại từ Bài 1 */ || ds.slice().sort((a, b) => nhip[a].con - nhip[b].con)[0];
  /* Còn trên 8 tuần mà chỉ Cấp tốc mới vừa: thêm tới 30 phút mỗi ngày để học nhịp kỹ hơn (hội đồng 28/12/2026, ca 8) */
  const ky = ca.ngay > 62 && nen === 'rush' && ds.filter((n) => n !== 'rush').find((n) => nhip[n].moiNgay <= ca.gio + 0.5); if (ky) return { nhip, duoc: [ky], thieu: true };
  /* Vừa mà không còn tuần ôn thì nhịp gọn hơn cũng là lời khuyên tốt */
  const duoc = [nen]; if (ca.ngay && vua.length > 1 && (nhip[nen].xong > ca.ngay - 14 || nhip[nen].moiNgay > ca.gio * 0.85)) duoc.push(vua[1]);
  /* Đang học dở mà nhịp gọn hơn chỉ vừa khít (phải bỏ bài đã học, không còn ngày ôn): học tiếp nhịp cũ, thêm tới 30 phút mỗi ngày cũng là lời khuyên tốt (ca 22) */
  if (ca.daHoc && nen !== HOC && nhip[HOC] && nhip[HOC].moiNgay <= ca.gio + 0.5 && nhip[nen].moiNgay > ca.gio * 0.85) duoc.push(HOC);
  return { nhip, duoc, thieu: !!ca.ngay && !vua.length };
};
/* Ngày ra tháng gói; dư trong một tuần không tính thêm tháng (anh đồng ý 24/12/2026: bớt vài ngày nghỉ) */
const thang = (ngay) => Math.max(0, Math.ceil((ngay - 7) / 30.44));

(async () => {
  const br = await chromium.launch();
  /* Ca có ca.tu (mốc giờ) thì trình duyệt chạy như đang ở ngày đó */
  const ngu = async (ca) => { const c = await br.newContext({ viewport: { width: 1366, height: 900 } }); if (ca.tu) await c.clock.setFixedTime(ca.tu); return c; };
  const CHU_K = "(K) => (K ? [K.t, K.s, K.optT].concat(K.opts.flatMap((o) => [o.t, o.s, o.gia]), K.nguoi ? [K.nguoi.t, K.nguoi.s, K.nguoi.btn] : []).filter(Boolean).join(' | ') : '').replace(/\\u2060/g, '').replace(/\\u00a0/g, ' ')";
  /* Lời khuyên cho người chưa có khóa: khách ở app; web tính bằng dữ liệu nằm trong trang chủ của web */
  const khach = async (ca) => { const c = await ngu(ca), q = await c.newPage(); await q.route(/script\.google\.com|youtube|ytimg|vietqr/, (x) => x.abort()); await q.goto(B + 'index.html'); await q.evaluate(() => sessionStorage.setItem('itts-login', '')); await q.reload(); await q.waitForFunction(() => window.App && App.goalState && App.curView && App.curView());
    const g = await q.evaluate(([ca, f]) => { const A = App, d = new Date(A.today() + 'T00:00:00'), T = A.goalState; if (!A.auth.guest) return { pace: 'mid', mua: -1, chu: 'KHÔNG VÀO ĐƯỢC VAI KHÁCH' }; d.setDate(d.getDate() + ca.ngay); T.set({ exam: ca.exam, goal: ca.goal, now: ca.now, nowMode: 'self', whenMode: ca.ngay ? 'date' : 'none', date: ca.ngay ? A.dayKey(d) : '', hpd: ca.gio, tk: { goal: 1, now: 1, when: 1, hpd: 1 } });
      const R0 = T.run(T.get()), n = R0.adv && R0.adv.pace; if (n && n !== R0.pace) T.paceSet(T.get(), n); const R = T.run(T.get()); return { pace: R.pace, mua: R.plan ? R.sugMonths || 0 : 0, chu: eval(f)(T.khuyen(T.get())) }; }, [ca, CHU_K]); await c.close(); return g; };
  const web = async (ca) => { if (!fs.existsSync(WEB)) return null; if ((JSON.parse(fs.readFileSync(path.join(WEB, '../src/app-data.json'), 'utf8')).examsOff || []).includes(ca.exam)) return null; /* kỳ thi web đang ẩn thì không so */ const P = JSON.parse(fs.readFileSync(WEB, 'utf8').match(/data-plan-data[^>]*>([\s\S]*?)<\/script>/)[1]), c = await ngu(ca), q = await c.newPage(); await q.goto('about:blank'); await q.addScriptTag({ content: 'window.App = {};' }); await q.addScriptTag({ path: path.join(WEB, '../assets/js/goal-calc.js') });
    const g = await q.evaluate(([ca, P, f]) => { if (!P.real) P.soon = []; /* như site.js */ App.GOAL = P.G; App.MENTOR_UNITS = P.D.MENTOR_UNITS; App.TUTOR = P.tutor || { on: false }; const a = { exam: ca.exam, now: ca.now, goal: ca.goal, weeks: ca.ngay ? Math.max(1, Math.floor(ca.ngay / 7)) : 0, examDays: ca.ngay || undefined, hpd: ca.gio, pace: 'auto' }, run = (x) => App.goalCalc(x, P.G, P.D);
      let R = run(a); const n = R.adv && R.adv.pace; if (n && n !== R.pace) { a.pace = n; R = run(a); } return { pace: R.pace, mua: R.plan ? R.sugMonths || 0 : 0, chu: eval(f)(App.goalAdvise(a, run, P.G, (ids) => ids.some((id) => (P.soon || []).includes(id)))) }; }, [ca, P, CHU_K]); await c.close(); return g; };
  const mot = async (ca) => {
    const loi = [], c = await ngu(ca), q = await c.newPage(); await q.route(/script\.google\.com|youtube|ytimg|vietqr/, (x) => x.abort()); await q.goto(B + 'index.html');
    /* Người này đăng nhập thật: gói đang có, số bài, số đề đã làm, rồi trả lời form Tư vấn */
    await q.evaluate(([ca, DAY]) => { localStorage.clear(); sessionStorage.setItem('itts-login', 'c1'); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'c1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      const ids = !ca.goiCon && !ca.daHoc ? [] : ca.exam === 'TOEIC' ? ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'] : ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'];
      const hom = new Date(); hom.setHours(12, 0, 0, 0); const at = +hom + ((ca.goiCon || -5) - 366) * DAY; /* gói 12 tháng = 366 ngày (A.moAdd) */
      const dau = { VSTEP: { A1: 'vstep-a2', A2: 'vstep-b1', B1: 'vstep-b2' }, TOEIC: { 550: 'toeic-650' } }[ca.exam] || {}, L = ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at, months: 12, bundle: ca.exam, price: 1, paid: 1 })), cd = (dau[ca.now] || ids[0]) + (ca.hoc || '') /* hoc: 'ft' là người đang học tốc độ Nhanh */;
      localStorage.setItem('itts-app-v1~uc1', JSON.stringify({ ownedCourses: ids, course: cd, profile: { name: 'Lan', fullName: 'Nguyễn Lan', phone: '0900000001', target: ca.goal, targets: { [ca.exam]: ca.goal }, starts: ids.length ? { [ca.exam]: cd } : {}, focus: ids.length ? { ex: ca.exam, at: Date.now() - 6e4 } : undefined }, purchases: L, orders: L, account: { v2: 1, v3: 1, items: L } })); }, [ca, DAY]);
    await q.goto('about:blank'); await q.goto(B + 'index.html'); await q.waitForFunction(() => window.App && App.goalState && App.goalAdvise && App.curView && App.curView()); await q.waitForTimeout(400);
    const r = await q.evaluate((ca) => {
      const A = App, G = A.GOAL, S = A.store.get();
      if (ca.daHoc) { const ses = A.sessionsOf(A.myCourse()).slice(0, ca.daHoc); if (ses.length < ca.daHoc) return { bo: 'app mới có ' + ses.length + ' bài ở chặng này' }; ses.forEach((s) => { A.store.lesson(s.id).done = true; }); }
      if (ca.goiCon) A.setProfile('target', ca.goal);
      A.MOCKS.filter((T) => A.examOf(T) === ca.exam && !T.secs).slice(0, ca.deDaLam).forEach((T) => S.tests.push({ id: T.id, skill: T.skill, date: new Date().toISOString(), score10: 6 }));
      const d = new Date(A.today() + 'T00:00:00'); d.setDate(d.getDate() + ca.ngay); const k = A.dayKey(d); if (ca.ngay) S.profile.examDate = k; (S.plan || (S.plan = {})).mins = ca.gio * 60;
      A.goalState.set({ exam: ca.exam, goal: ca.goal, now: ca.now, nowMode: 'self', whenMode: ca.ngay ? 'date' : 'none', date: ca.ngay ? k : '', hpd: ca.gio, tk: { goal: 1, now: 1, when: 1, hpd: 1 } }); A.store.save();
      const run = A.goalState.run, R0 = run(A.goalState.get()), nhan = R0.adv && R0.adv.pace; if (nhan && nhan !== R0.pace) A.goalState.paceSet(A.goalState.get(), nhan);
      const a = A.goalState.get(), R = run(a), D = A.goalData(), K = A.goalState.khuyen(a); location.hash = '#/chon-lo-trinh';
      /* Khung chương trình: số bài, giờ mỗi bài. Chỉ dữ liệu này lấy từ app */
      const P = (D.PATHS[ca.exam] || []).map((id) => D.COURSES.find((c) => c.id === id)), gio = (c) => [c.sessions, +c.hours > 0 ? c.hours / c.sessions : G.hoursPerSession], bac = A.goalLadder(G, D, ca.exam).map((x) => x[0]); P.forEach((c) => { if (!bac.includes(String(c.target))) bac.push(String(c.target)); });
      const lop = (G.classes || []).map((x) => x.cid), chang = P.filter((c) => !c.altOf).map((c) => { const o = { dich: String(c.target), mid: gio(c) }; D.COURSES.filter((x) => x.altOf === c.id && !lop.includes(x.id)).forEach((x) => { o[x.speed === 'rush' ? 'rush' : 'fast'] = gio(x); }); return o; });
      /* Mọi chặng có đủ ba nhịp (anh 28/12/2026): nhịp chưa có chương trình thật thì lấy số bài, giờ mỗi bài TẠM mà app đang dùng */
      ['fast', 'rush'].forEach((n) => { const x = A.goalRun({ exam: ca.exam, now: bac[0], goal: bac[bac.length - 1], weeks: 0, hpd: 1, pace: n, mine: null }); x.courses.forEach((c) => { const g0 = (A.findCourse(c.id) || {}).altOf || c.id, o = chang.find((y) => y.dich === String((A.findCourse(g0) || {}).target)); if (o && !o[n]) o[n] = [c.sessions, c.hb]; }); });
      const that = ca.daHoc ? A.sessionsOf(A.myCourse()).slice(ca.daHoc).reduce((t, s) => t + A.sesOwnMins(s), 0) / 60 : 0; /* bài dài bài ngắn: tổng số phút ghi ở từng bài còn lại trên trang khóa */
      const chu = K ? [K.t, K.s, K.optT].concat(K.opts.flatMap((o) => [o.t, o.s, o.gia]), K.nguoi ? [K.nguoi.t, K.nguoi.s, K.nguoi.btn] : []).filter(Boolean).join(' | ') : '';
      return { hoc: (A.findCourse(A.myCourse()) || {}).altOf ? 'fast' : 'mid', that, KH: { bac, chang, san: G.paceMinH, de: (G.noMock || []).includes(ca.exam) ? 0 : ca.goal === 'B2' ? G.mocksB2 : G.mocksB1, gioDe: G.hoursPerMock }, pace: R.pace, lop: !!R.cls, con: R.appH + R.mockH, sp: R.speeds.map((s) => ({ id: s.id, cls: s.cls, needH: s.needH })), mua: R.own ? 0 : R.plan ? R.sugMonths || 0 : 0, chu: chu.replace(/\u2060/g, '').replace(/\u00a0/g, ' ') };
    }, ca);
    if (r.bo) { await c.close(); return { ca, bo: r.bo }; }
    await q.waitForTimeout(500); if (process.env.ANH) { fs.mkdirSync(process.env.ANH, { recursive: true }); await q.addStyleTag({ content: '.dlg-back,.dlg-back+*[class*=conf],[class*=badge-pop],[class*=confetti]{display:none!important}' }); /* khung danh hiệu hiện vì ca mẫu tự đánh dấu xong bài */
      await q.addStyleTag({ content: '.dlg-back{display:none!important}' }); await q.evaluate(() => document.body.classList.remove('dlg-open')); /* hộp danh hiệu che màn cần soi */ for (const [ten, w, h] of [['may-tinh', 1366, 900], ['dien-thoai', 390, 844]]) { await q.setViewportSize({ width: w, height: h }); await q.waitForTimeout(250); await q.screenshot({ path: `${process.env.ANH}/ca-${ca.id}-${ten}.jpg`, type: 'jpeg', quality: 80, fullPage: true }); } }
    const man = await q.evaluate(() => document.querySelector('#view').innerText.replace(/\u2060/g, '').replace(/\u00a0/g, ' ')); await c.close();

    /* 0. Cùng một người chưa có khóa: khách, web phải khuyên y như lúc đã đăng nhập */
    if (!ca.goiCon && !ca.daHoc) for (const [ten, g] of [['khách chưa đăng nhập', await khach(ca)], ['web', await web(ca)]]) if (g && (g.pace !== r.pace || g.mua !== r.mua || g.chu !== r.chu)) loi.push(`${ten} khuyên khác lúc đã đăng nhập: ${TEN[g.pace]}, ${g.mua} tháng, "${lech(g.chu, r.chu)}" / ${TEN[r.pace]}, ${r.mua} tháng, "${lech(r.chu, g.chu)}"`);
    const M = dapAn(ca, r.KH, r.hoc), N = M.nhip[r.pace], hm = (x) => x.toFixed(1) + ' giờ mỗi ngày';
    if (!N && !r.lop) { return { ca, loi: ca.daHoc && !r.con ? [] : ['không tính được nhịp ' + r.pace], chu: r.chu, man }; }
    /* 1. Nhịp nên học. Chưa có ngày thi thì chưa có luật nào được chốt, để người đọc */
    if (ca.ngay && (r.lop ? !M.thieu : !M.duoc.includes(r.pace))) loi.push(`nhịp: app chọn ${TEN[r.pace]}${N && ca.ngay ? ' (cần ' + hm(N.moiNgay) + ')' : ''}, nên là ${M.duoc.map((x) => TEN[x]).join(' hoặc ')}${ca.ngay ? ' (cần ' + hm(M.nhip[M.duoc[0]].moiNgay) + ')' : ''}`);
    /* 2. Giờ còn phải học, giờ cần mỗi ngày */
    if (N && !r.lop && r.pace === r.hoc && ca.daHoc) { const x = r.that + Math.max(0, r.KH.de - ca.deDaLam) * r.KH.gioDe; if (Math.abs(x - r.con) < 1 && r.con < N.con) { N.con = x; N.moiNgay = x / Math.max(1, demNgay(ca.ngay, ca.tu || Date.now())); } } /* cộng số phút của đúng các bài còn lại, chính xác hơn số bài nhân giờ trung bình */
    if (N && !r.lop && Math.abs(r.con - N.con) > Math.max(1, N.con * 0.15)) loi.push(`giờ còn lại: app ${Math.round(r.con * 10) / 10}, tính tay ${N.con}`);
    if (ca.ngay) r.sp.filter((s) => !s.cls && s.needH && M.nhip[s.id]).forEach((s) => { const x = M.nhip[s.id].moiNgay; if (s.needH < x - 0.1 || s.needH > x + 0.5) loi.push(`giờ cần mỗi ngày, nhịp ${TEN[s.id]}: app ${s.needH}, tính tay ${x.toFixed(1)}`); });
    /* 3. Số tháng: ít nhất đủ học xong hoặc tới ngày thi, nhiều nhất phủ tới ngày thi (dời thi thì phủ ngày mới); 5 lên 6 vì 6 tháng rẻ hơn */
    if (N && !r.lop) { const g = ca.goiCon, lo = thang((ca.ngay ? Math.min(ca.ngay, N.xong) : N.xong) - g), xa = ca.ngay || N.xong + 14; let hi = Math.max(lo, thang(xa - g + (ca.ngay && ca.ngay - N.xong >= 14 ? 3 : 6)) /* xong sớm từ 2 tuần thì không mua thêm tháng vì vài ngày (ca 13: 276 ngày là 9 tháng) */, M.thieu ? thang(N.xong + 20 - g) : 0); if (hi === 5) hi = 6; if (r.mua < lo || r.mua > hi) loi.push(`số tháng: app ${r.mua}, hợp lý ${lo} đến ${hi}`); }
    /* 4. Hướng đi phải có trong lời khuyên */
    const CO = { gio: [/(học|lên|thêm)[^|]*\d+ (giờ|phút)[^|]*mỗi ngày/i, 'học bao nhiêu giờ mỗi ngày thì đủ'], '1-1': [/1.1/, 'học theo buổi 1-1'], doi: [/dời/i, 'dời ngày thi'] }, cach = r.chu.split(' | ').slice(2).join(' | ');
    if (M.thieu || r.lop) ca.noi.filter((k) => !CO[k][0].test(cach)).forEach((k) => loi.push('thiếu hướng: ' + CO[k][1]));
    /* 5. Con số trên màn: người đang học không thấy giờ của cả chương trình; số ngày của gói, số ngày tới lúc thi phải gọi đúng tên */
    const cau = [...new Set(man.split(/\n+|(?<=[.!?]) /).map((x) => x.trim()).filter(Boolean))], nhacC = [];
    if (ca.daHoc && N && r.pace === r.hoc) /* khuyên đổi sang tốc độ chưa học bài nào thì phải nói đủ giờ của chương trình đó */ cau.forEach((x) => { if ((x.match(/\d+ giờ/g) || []).some((v) => parseInt(v) === N.tong && N.tong !== N.con)) nhacC.push(x); }); if (nhacC.length) loi.push(`màn: đang học dở mà vẫn thấy số cả chương trình (${N.tong} giờ, còn ${N.con} giờ) ở ${nhacC.length} chỗ: ${nhacC.join(" / ").slice(0, 300)}`);
    if (ca.ngay) cau.filter((x) => /^Cần học.*mỗi ngày/.test(x)).forEach((x) => { const m = x.match(/(?:(\d+) giờ)? ?(?:(\d+) phút)? mỗi ngày/), v = (+m[1] || 0) + (+m[2] || 0) / 60; if (!Object.values(M.nhip).some((n) => v >= n.moiNgay - 0.1 && v <= n.moiNgay + 0.3)) loi.push(`màn: "${x}", tính tay ${Object.keys(M.nhip).map((n) => TEN[n] + ' ' + hm(M.nhip[n].moiNgay)).join(', ')}`); });
    cau.forEach((x) => (x.match(/\d+ ngày/g) || []).forEach((v) => { const n = parseInt(v); if (n < 14) return;
      if (ca.goiCon > 13 && Math.abs(n - ca.goiCon) <= 1 && !/gói|hạn/i.test(x)) loi.push(`màn: ${n} ngày là hạn gói mà câu không nói: "${x}"`);
      if (ca.ngay > 13 && Math.abs(n - ca.ngay) <= 1 && !/thi/i.test(x)) loi.push(`màn: ${n} ngày là số ngày tới lúc thi mà câu gọi tên khác: "${x}"`); }));
    if (!ca.ngay && cau.some((x) => /^(Kịp|Chưa kịp|Vừa kịp)/.test(x))) loi.push('màn: chưa có ngày thi mà nói kịp hay không');
    return { ca, loi: [...new Set(loi)], chu: r.chu, man };
  };
  /* Còn dưới 3 tuần thì một ngày lệch là đổi hẳn số giờ: chạy đủ bảy thứ trong tuần. NGAY=2027-01-04 chạy mọi ca như đang ở ngày đó */
  const HN = process.env.NGAY ? +new Date(process.env.NGAY + 'T12:00:00') : 0, ds = CA.filter((c) => !ONLY || c.id === ONLY).flatMap((c) => [HN ? { ...c, tu: HN } : c].concat(c.ngay && c.ngay < 21 ? [1, 2, 3, 4, 5, 6].map((i) => ({ ...c, tu: (HN || Date.now()) + i * DAY })) : [])), kq = [], hang = ds.slice(); await Promise.all([1, 2, 3, 4].map(async () => { let c; while ((c = hang.shift())) kq.push(await mot(c).catch((e) => ({ ca: c, loi: ['không chạy được: ' + e.message.slice(0, 200)] }))); }));
  /* Máy chỉ soi được con số và hướng đi. Điều phải nói, không được nói là phần của người duyệt: in ra cho họ, không coi "máy qua" là đạt */
  let sai = 0, bo = 0; const TT = {}; kq.sort((a, b) => a.ca.id - b.ca.id).forEach((k) => { const t = TT[k.ca.tinhTrang] = TT[k.ca.tinhTrang] || [0, 0]; t[1]++; if (k.bo) bo++; else if (k.loi.length) sai++; else t[0]++;
    console.log(`${k.bo ? 'CHƯA CHẠY' : k.loi.length ? 'SAI      ' : 'MÁY QUA  '} ca ${k.ca.id}${k.ca.tu ? ', ' + ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'][new Date(k.ca.tu).getDay()] : ''} (${k.ca.tinhTrang}): ${k.ca.nguoi}${k.bo ? ' · ' + k.bo : ''}`); (k.loi || []).forEach((x) => console.log('      ' + x));
    if (process.env.CHU) console.log('      app nói: ' + k.chu + `\n      người đọc kiểm, phải nói: ${k.ca.phaiNoi.join(' · ')}\n      không được nói: ${k.ca.camNoi.join(' · ')}` + (ONLY ? '\n' + k.man : '')); });
  await br.close(); console.log('\nTheo tình trạng (máy qua / tổng): ' + Object.keys(TT).map((t) => `${t} ${TT[t][0]}/${TT[t][1]}`).join(' · ')); console.log(`${new Set(ds.map((c) => c.id)).size} người, ${ds.length} lượt: ${ds.length - sai - bo} lượt máy qua, ${sai} lượt sai${bo ? ', ' + bo + ' lượt CHƯA CHẠY (tính là trượt)' : ''}. Lời khuyên từng ca: chạy với CHU=1 ANH=/tmp/ca, đưa người duyệt đọc.`); process.exit(sai + bo ? 1 : 0);
})().catch((e) => { console.log('LỖI  ' + e.message.slice(0, 400)); process.exit(1); });
