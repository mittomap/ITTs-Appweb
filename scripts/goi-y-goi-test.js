/* LỜI KHUYÊN CHỌN GÓI (anh 28/12/2026: "kiểm logic chỗ tư vấn chọn gói chọn tháng, thông minh và đủ toàn bộ trường hợp"): quét mọi tổ hợp kỳ thi × trình độ × đầu ra × ngày thi × giờ mỗi ngày × tốc độ × thứ mua thêm × số tháng, với người chưa mua và người đang có gói.
   Hỏi từng lời khuyên: câu có trọn không, cách đổi có giải quyết được thật không, số tháng tối thiểu ghi trên nút có đúng số tháng sẽ đăng ký không, có mời mua thứ không giúp được không.
   Có repo web đặt cạnh thì chạy cùng tổ hợp bằng dữ liệu của web, hai bên phải nói y hệt. Chạy: python3 scripts/may-chu.py & node scripts/goi-y-goi-test.js (~30 giây) */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs'), path = require('path');
const B = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html$/, ''), WEB = path.join(__dirname, '../../itts-app-web-info/index.html');
const quet = (p, W0, moi) => p.evaluate(([W0, moi]) => {
  const G = W0 ? W0.G : App.GOAL, D0 = W0 ? W0.D : App.goalData(), err = {}, dem = {}, noi = {}, lech = {}; let n = 0;
  const loi = (k, c) => { (err[k] = err[k] || []).push(c); }, soT = (t) => { const m = String(t).match(/([\d,]+) (tháng|tuần|năm)/); return !m ? 0 : m[2] === 'năm' ? 12 : +m[1].replace(',', '.') * (m[2] === 'tuần' ? 7 / 30.44 : 1); };
  const chay = (co) => {
    const D = Object.assign({}, D0, { COURSES: D0.COURSES.map((c) => Object.assign({}, c, { doneN: 0, owned: co && c.exam !== 'TOEIC', left: co && c.exam !== 'TOEIC' ? co : 0 })), haveD: undefined, mentorCap: undefined }), run = (a) => App.goalCalc(a, G, D);
    for (const ex of App.goalExams(G, D)) for (const now of App.goalLadder(G, D, ex).map((x) => x[0])) for (const goal of App.goalGoals(G, D, ex).map((x) => x[0])) for (const weeks of moi.w) for (const hpd of moi.h) for (const pace of moi.pace) for (const focus of moi.focus) for (const plan of moi.plan) {
      const a = { exam: ex, now, goal, weeks, hpd, pace, focus }; if (plan) a.plan = 'mo:' + plan;
      const R = run(a); if (!R.ok || !R.courses.length || R.goal !== goal) continue; const K = App.goalAdvise(a, run, G, () => false); if (!K) { if (!R.done) loi('không có lời khuyên', JSON.stringify(a)); continue; }
      n++; dem[K.st] = (dem[K.st] || 0) + 1; const c = [co ? 'còn ' + co + ' ngày' : 'chưa mua', ex, now, '→', goal, weeks + ' tuần', hpd + ' giờ', pace, focus, plan ? plan + ' tháng' : ''].join(' ');
      const chu = [K.t, K.s, K.optT].concat(K.opts.flatMap((o) => [o.t, o.s, o.dk]), K.nguoi ? [K.nguoi.s, K.nguoi.btn || ''] : []); noi[c] = chu.filter(Boolean).join(' | ');
      if (/NaN|undefined|null|[{}]|Infinity|  /.test(noi[c]) || !K.t) loi('câu còn biến hoặc trống', c + ' ' + noi[c]);
      const w = R.cls ? R.weeks : R.ownW || R.weeks, tre = !!R.W && w > R.W; if (!R.cls && tre !== (K.st === 'late')) loi('kịp hay chưa kịp nói sai', c + ' ' + K.st);
      if (/^(late|short|long)$/.test(K.st) && !R.cls && !K.opts.length && !K.nguoi) loi('nêu khó khăn mà không có cách nào', c + ' ' + K.st);
      /* Thời gian ghi theo tháng: không được cãi nhau với số tháng nên đăng ký, với ngày thi, với tổng các chặng */
      const LT = App.lauR(R), can = soT(LT), M = R.needMonths || 0; if (/[2-9]\d* tuần|\d\d tuần/.test(noi[c].replace(/[123] tuần/g, ''))) loi('còn ghi theo tuần', c + ' ' + noi[c]);
      if (!R.cls && !R.W && !R.haveD && M && w >= 4 && (can > M && w * 7 <= 366 || can <= M - 1)) loi('số tháng học cãi số tháng đăng ký', c + ' ' + LT + ' / ' + M);
      if (tre && can <= soT(App.goalWhenTx(R.W)) && R.W < 52) loi('chưa kịp mà thời gian cần không dài hơn thời gian còn', c + ' ' + LT + ' / ' + App.goalWhenTx(R.W));
      if (!R.cls && !R.done) { const cg = App.goalSplit(Object.assign({}, R, { weeks: w })).reduce((t, x) => t + soT(App.lauTx(x.weeks, 'con')), 0); lech[Math.round(Math.abs(cg - can) * 2) / 2] = (lech[Math.round(Math.abs(cg - can) * 2) / 2] || 0) + 1; if (Math.abs(cg - can) > 1.01) loi('các chặng cộng lại lệch tổng hơn 1 tháng', c + ' ' + cg + ' / ' + can); }
      if (pace === 'auto') { const A1 = R.adv || {}, dung = A1.pace && !(R.speeds.find((x) => x.id === A1.pace) || {}).cls ? A1.pace : ''; if (dung && R.pace !== dung) loi('tốc độ chọn sẵn khác thẻ App gợi ý', c + ' ' + R.pace + ' / ' + dung); if (R.cls) loi('tự chọn sẵn lớp trả thêm tiền', c); if (!K.theo && !R.own && /^(ok|free|early)$/.test(K.st) && App.goalHead) loi('chọn sẵn mà không phải theo gợi ý', c); }
      if (K.opts.length > 3) loi('quá ba cách', c); if (new Set(K.opts.map((o) => o.t)).size !== K.opts.length) loi('hai cách trùng nhau', c);
      if (K.theo && /^(late|short|end|more|better)$/.test(K.st)) loi('vừa khen đang tối ưu vừa báo thiếu', c);
      const het = (r, W) => (W * 7) - ((r.haveD || 0) + App.moDays((r.plan || {}).months || 0)); if (/hết trước ngày thi/.test(K.t + K.s) && !(R.W && het(R, R.W) >= 6)) loi('nói gói hết trước ngày thi mà không phải', c + ' ' + K.t);
      if (K.theo && /mới học được/.test(K.s)) loi('đang theo gợi ý mà gói không đủ học hết', c);
      K.opts.forEach((o) => { const r = run(Object.assign({}, a, o.set)); if (!r.ok) return loi('cách đổi không tính được', c + ' ' + o.t); if (!r.cls && r.byMonth && r.W && (r.ownW || r.weeks) <= r.W && het(r, r.W) > 13 && !/hết trước ngày thi/.test(o.s)) loi('cách đổi không nói gói hết trước ngày thi', c + ' ' + o.t);
        const w2 = r.cls ? r.weeks : r.ownW || r.weeks; if (K.st === 'late' && r.W && w2 > r.W && !o.set.plan && !(o.set.pace && /mỗi ngày/.test(o.s || '')) /* đổi tốc độ mà còn trễ thì cách đó phải ghi số giờ cần mỗi ngày */) loi('chưa kịp mà cách đổi vẫn không kịp', c + ' ' + o.t);
        const m = r.byMonth ? (r.plan || {}).months || 0 : 0; if (o.dk && /\d/.test(o.dk) && soT(o.dk) !== m) loi('số tháng ghi sai', c + ' ' + o.t + ' ' + o.dk + ' / ' + m); if (m && !r.cls && !o.dk && !/^mo:/.test(o.set.plan || '')) loi('thiếu số tháng nên đăng ký', c + ' ' + o.t); if (/tối thiểu/.test(o.dk) && m > r.needMonths) loi('ghi tối thiểu mà gói dài hơn mức cần', c + ' ' + o.t); if (/(thêm|bớt) [\d.]+đ|không thêm tiền/.test(o.t + o.s + o.dk)) loi('còn ghi tiền chênh', c + ' ' + o.t);
        if (r.pace !== (o.set.pace || R.pace) || (!o.set.pace && r.pace !== R.pace)) loi('bấm cách này thì đổi sang tốc độ khác mà không nói', c + ' ' + o.t); if (!r.cls && (r.speeds.find((s) => s.id === r.pace) || {}).soon) loi('khuyên tốc độ chưa có bài', c + ' ' + o.t); });
      if (K.st === 'late' && !R.own && R.plan && R.byMonth) { const mx = R.kem ? App.comboUp(G, ex, R.needMonths) : R.needMonths; if (R.sugMonths > mx && R.plans[R.sugMonths - 1].price > R.plans[mx - 1].price) loi('chưa kịp mà gợi ý gói dài hơn ngày thi', c + ' ' + R.sugMonths); }
      if (K.nguoi && K.nguoi.kind === 'buoi' && K.st === 'late' && K.k < 85) loi('thiếu giờ học nhiều mà mời mua Mentor', c);
      if (K.nguoi && K.nguoi.set) { const r = run(Object.assign({}, a, K.nguoi.set)); if (!r.ok || !r.cart.mentor) loi('bấm nhận Mentor mà giỏ không có', c); if (K.nguoi.kind === 'kem' && !(r.totalPrice < R.totalPrice)) loi('cách rẻ hơn mà không rẻ hơn', c); }
    } };
  (moi.co || [0]).forEach(chay); return { n, dem, err, lech, noi: moi.noi ? noi : null };
}, [W0, moi]);
(async () => {
  const br = await chromium.launch(); let bad = 0; const check = (ok, t, x) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'LỖI  ') + t + (!ok && x !== undefined ? ' · ' + JSON.stringify(x).slice(0, 700) : '')); };
  try {
    const p = await br.newPage(); await p.goto(B + 'dev.html'); await p.waitForFunction(() => window.App && App.goalAdvise && App.goalData);
    const W = [0, 1, 2, 4, 6, 8, 13, 17, 26, 39, 52], H = await p.evaluate(() => App.GOAL.hpdOptions.filter((h) => h <= App.GOAL.mHpdCap));
    const nhom = [['tốc độ, giờ học, ngày thi', { w: W, h: H, pace: ['auto', 'mid', 'fast', 'rush'], focus: ['app'], plan: [0], noi: 1 }], ['kèm Mentor', { w: W, h: H, pace: ['auto'], focus: ['addon'], plan: [0], noi: 1 }], ['tự chọn số tháng', { w: [0, 4, 13, 26], h: [0.5, 1, 2], pace: ['auto'], focus: ['app', 'addon'], plan: [1, 2, 3, 5, 6, 8, 9, 12] }], ['đang có gói app', { w: [0, 4, 13, 26], h: [0.5, 1, 2], pace: ['auto'], focus: ['app', 'addon'], plan: [0, 1, 6], co: [10, 45, 200] }]];
    const app = []; for (const [t, m] of nhom) { const r = await quet(p, null, m); app.push(r); const k = Object.keys(r.err); check(r.n > 100 && !k.length, `${t}: ${r.n} tổ hợp, ${JSON.stringify(r.dem)}, chặng lệch tổng ${JSON.stringify(r.lech)}`, k.map((x) => [x, r.err[x].length, r.err[x].slice(0, 2)])); }
    if (fs.existsSync(WEB)) { const h = fs.readFileSync(WEB, 'utf8'), P = JSON.parse(h.match(/data-plan-data[^>]*>([\s\S]*?)<\/script>/)[1]), q = await br.newPage(); await q.goto('about:blank'); await q.addScriptTag({ content: 'window.App = window.App || {}; App.MENTOR_UNITS = null;' }); await q.addScriptTag({ path: path.join(__dirname, '../../itts-app-web-info/assets/js/goal-calc.js') });
      await q.evaluate((P) => { App.GOAL = P.G; App.MENTOR_UNITS = P.D.MENTOR_UNITS; App.TUTOR = P.tutor || { on: false }; }, P);
      for (const i of [0, 1]) { const r = await quet(q, { G: P.G, D: P.D }, nhom[i][1]), OFF = JSON.parse(fs.readFileSync(path.join(WEB, '../src/app-data.json'), 'utf8')).examsOff || [], K = Object.keys(app[i].noi).filter((k) => !OFF.some((e) => k.includes(' ' + e + ' '))) /* kỳ thi web đang ẩn thì không so */, lech = K.filter((k) => r.noi[k] !== app[i].noi[k]); check(Object.keys(r.noi).filter((k) => !OFF.some((e) => k.includes(' ' + e + ' '))).length === K.length && !lech.length, `web nói giống app (${nhom[i][0]}): ${K.length} tổ hợp`, lech.slice(0, 2).map((k) => { const a = app[i].noi[k], b = r.noi[k] || ''; let j = 0; while (a[j] && a[j] === b[j]) j++; return [k, a.slice(Math.max(0, j - 40), j + 60), b.slice(Math.max(0, j - 40), j + 60)]; })); } }
  } catch (e) { bad++; console.log('LỖI  ' + e.message.slice(0, 500)); }
  await br.close(); console.log(bad ? bad + ' lỗi' : 'Lời khuyên chọn gói: đạt'); process.exit(bad ? 1 : 0);
})();
