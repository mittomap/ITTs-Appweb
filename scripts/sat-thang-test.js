/* Lộ trình nằm sát mốc tháng (anh đồng ý 24/12/2026: lộ trình 9 tuần thì gợi ý 2 tháng, không đẩy lên 3; kèm đúng một câu cho khách hiểu).
   Quét mọi kỳ thi, trình độ, giờ học, nhiều ngày bắt đầu: số tháng gợi ý là số nhỏ nhất đủ ngày học, câu dưới thanh khớp số, khách tự kéo ít hơn thì nói thiếu.
   Chạy: node scripts/sat-thang-test.js (cần máy chủ 8765, ~20 giây) */
const { chromium } = require('./chu-thuong.js').hienThu();
const B = process.env.BASE || 'http://localhost:8765/dev.html';
let fail = 0; const ok = (c, t, x) => { if (!c) fail++; console.log((c ? 'ok   ' : 'LỖI  ') + t + (c || x === undefined ? '' : ' ' + JSON.stringify(x).slice(0, 500))); };
(async () => {
  const b = await chromium.launch(), xem = process.argv.includes('--xem');
  for (const d of ['2026-12-24', '2027-01-05', '2027-02-10', '2027-06-15', '2027-07-31']) {
    const p = await (await b.newContext()).newPage(); await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort());
    await p.clock.setFixedTime(new Date(d + 'T03:00:00Z')); await p.goto(B); await p.waitForFunction(() => window.App && App.goalCalc && App.moFit);
    const r = await p.evaluate(() => { const A = App, G = A.GOAL, D = A.goalData(), L = []; D.COURSES = D.COURSES.map((c) => { const x = Object.assign({}, c, { owned: false }); delete x.left; return x; });
      for (const [exam, now, goal] of [['VSTEP', 'A1', 'B1'], ['VSTEP', 'A2', 'B1'], ['VSTEP', 'A1', 'B2'], ['VSTEP', 'A2', 'B2'], ['VSTEP', 'B1', 'B2'], ['APTIS', 'A1', 'B1'], ['APTIS', 'A2', 'B1'], ['APTIS', 'A2', 'B2'], ['APTIS', 'B1', 'B2'], ['TOEIC', '250', '450'], ['TOEIC', '250', '650']])
        for (const focus of ['', 'app', 'mentor']) for (const pace of ['mid', 'fast', 'rush']) for (let hpd = 0.5; hpd <= 3; hpd += 0.25) for (const W of [0, 8, 9, 13]) for (const eD of W ? [0, W * 7 - 3] : [0]) for (const wd of focus ? [null] : [null, [1, 3, 5], [2, 3, 4, 5, 6, 0], [0, 1, 2, 3, 4, 5, 6]]) {
          const R = A.goalCalc({ exam, now, goal, hpd, pace, focus: focus || undefined, weeks: W || undefined, examDays: eD || undefined, mine: wd ? { wd, dpw: wd.length, rate: 1 } : undefined }, G, D); if (!R.ok || !R.byMonth || R.cls) continue;
          const N = A.moNeedOf(R), dem = (d) => { let k = 0; const t = new Date(); for (let i = 0; i < d; i++) { const x = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i); if (N.wd.includes(x.getDay())) k++; } return k; }, m = R.needMonths, dm = A.moDays(m), n = N.nw * 7, hoc = Math.ceil(R.total / Math.min(R.hpd, G.mHpdCap) - 1e-9);
          let cu = 1; while (cu < 12 && A.moDays(cu) < R.needD) cu++;
          L.push({ k: [exam, now, goal, pace, focus, hpd, W, eD, N.wd.length].join(' '), tuan: N.nw, cu, m, dm, thieu: n - dm, hocCo: dem(dm), bay: N.wd.length, xa: W > N.nw, nd: R.needD, den: W ? (eD || W * 7) : 0, nm: N.nm, hoc, late: N.late, truoc: m > 1 ? A.moDays(m - 1) : 0, cau: A.moFit(m, N), it: m > 1 ? A.moFit(m - 1, N) : '', nhieu: m < 12 ? A.moFit(m + 1, N) : '' }); }
      return { L, cut: G.moRestCut }; });
    const L = r.L, sat = L.filter((x) => x.thieu > 0 && x.dm >= x.nm), tim = (f) => L.filter(f).slice(0, 3);
    ok(L.length > 200, d + ': đủ tổ hợp', L.length);
    ok(!tim((x) => x.dm < x.nm && x.m < 12).length && !tim((x) => x.truoc >= x.nm).length, 'gợi ý là số tháng nhỏ nhất đủ ngày học', tim((x) => (x.dm < x.nm && x.m < 12) || x.truoc >= x.nm));
    ok(!tim((x) => !x.late && x.dm >= x.nm && (x.dm < x.hoc || x.hoc - x.hocCo > r.cut)).length, 'đếm theo đúng thứ trong tuần: đủ ngày học, bớt không quá số ngày nghỉ cho phép', tim((x) => x.dm >= x.nm && (x.dm < x.hoc || x.hoc - x.hocCo > r.cut)));
    ok(!tim((x) => x.xa && x.nd - x.nm > 6).length && L.some((x) => x.xa), 'ngày thi còn xa: giữ thời gian ôn, chỉ bớt vài ngày nghỉ', tim((x) => x.xa && x.nd - x.nm > 6));
    ok(!tim((x) => x.late && x.nm > x.den).length, 'chưa kịp: không gợi ý gói dài hơn ngày thi (28/12/2026)', tim((x) => x.late && x.nm > x.den));
    ok(!tim((x) => x.den && x.den <= x.tuan * 7 && x.nm < x.den).length && !tim((x) => x.den && !x.late && !x.xa && x.nm < x.den - 3).length, 'học sát ngày thi: gói còn hạn tới ngày thi', tim((x) => x.den && x.den <= x.tuan * 7 && x.nm < x.den));
    ok(!tim((x) => x.tuan === 9 && !x.den && x.bay < 7 && x.m !== 2).length && L.some((x) => x.tuan === 9), 'lộ trình 9 tuần, chưa có lịch thi: 2 tháng', tim((x) => x.tuan === 9 && !x.den && x.bay < 7 && x.m !== 2));
    ok(!tim((x) => x.cu < x.m || x.cu - x.m > 1).length, 'không bao giờ gợi ý nhiều tháng hơn cách cũ', tim((x) => x.cu < x.m || x.cu - x.m > 1));
    ok(sat.length && !sat.filter((x) => !x.late && !x.den && !(x.hocCo >= x.hoc ? /tuần cuối bạn học xong sớm|vừa đủ để bạn học hết/ : new RegExp('bớt ' + (x.hoc - x.hocCo) + ' ngày nghỉ|vừa đủ để bạn học hết')).test(x.cau)).length, 'số tháng ngắn hơn số tuần: có đúng một câu cho hiểu', sat.filter((x) => !x.late && !x.den && !/xong sớm|ngày nghỉ|vừa đủ/.test(x.cau)).slice(0, 2));
    ok(!tim((x) => x.thieu <= 0 && /xong sớm|ngày nghỉ/.test(x.cau)).length, 'đủ trọn tuần thì không nói thêm', tim((x) => x.thieu <= 0 && /xong sớm|ngày nghỉ/.test(x.cau)));
    ok(!tim((x) => x.it && !/chưa đủ|hết hạn trước ngày thi/.test(x.it)).length && !tim((x) => !x.late && x.nhieu && !/dài hơn/.test(x.nhieu)).length, 'kéo ít hơn thì nói chưa đủ, kéo nhiều hơn thì nói dư', tim((x) => (x.it && !/chưa đủ|hết hạn trước ngày thi/.test(x.it)) || (!x.late && x.nhieu && !/dài hơn/.test(x.nhieu))));
    if (xem) { const M = {}; L.filter((x) => x.cu !== x.m || x.thieu > 0).forEach((x) => { M[x.tuan + ' tuần: ' + x.cu + ' → ' + x.m + ' tháng (' + x.dm + ' ngày, cần ' + x.nm + ')'] = x.cau; }); console.log(M); }
    await p.context().close();
  }
  await b.close(); console.log(fail ? fail + ' LỖI' : 'Sát mốc tháng: đạt'); process.exit(fail ? 1 : 0);
})();
