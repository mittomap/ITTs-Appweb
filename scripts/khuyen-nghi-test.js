/* KHUYẾN NGHỊ TỐC ĐỘ (anh 23/12/2026: "phần khuyến nghị chọn khóa phải tính cho cẩn thận"): quét MỌI tổ hợp kỳ thi × mức đang có × mức cần đạt × ngày thi (chưa có, 1 tới 52 tuần) × giờ mỗi ngày × tốc độ đang chọn.
   Tự tính lại từ số buổi, số đề, lịch lớp, không đọc lại kết quả trung gian của goalCalc. Có repo web đặt cạnh thì chạy cùng tổ hợp bằng dữ liệu của web và so từng câu. Rồi bấm thử màn thật (khách, học viên).
   Chạy: ./scripts/build.sh; python3 scripts/may-chu.py & node scripts/khuyen-nghi-test.js   (~30 giây; ảnh: ANH=/thu/muc) */
const { chromium } = require('./chu-thuong.js'), fs = require('fs'), path = require('path');
const B = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html$/, ''), ANH = process.env.ANH, WEB = path.join(__dirname, '../../itts-app-web-info/index.html');
let bad = 0; const check = (ok, t, x) => { if (!ok) { bad++; console.log('LỖI  ' + t + (x !== undefined ? ' · ' + JSON.stringify(x).slice(0, 500) : '')); } else console.log('ok   ' + t); };
const quet = (p, web) => p.evaluate((W0) => {
  const G = W0 ? W0.G : App.GOAL, D = W0 ? W0.D : App.goalData(), err = {}, out = {}, dem = {}; let n = 0; const loi = (k, c) => { (err[k] = err[k] || []).push(c); };
  const C = (id) => D.COURSES.find((c) => c.id === id), DAY = G.daysPerWeek, CAP = G.mHpdCap, H = G.hpdOptions.filter((h) => h <= CAP), gio = App.goalHm;
  /* Giờ học của một tốc độ: cộng từng chặng phải học, theo bảng Chương trình theo tốc độ (số thật, chỗ chưa có thì số tạm; phép tính số tạm soi riêng ở ca-mau-test) */
  const BANG = App.paceTable(G, D), CHANG = (now, g, ex) => { const LV = App.goalLadder(G, D, ex).map((x) => x[0]).concat(App.goalGoals(G, D, ex).map((x) => x[0])), rk = (x) => LV.indexOf(x); return D.PATHS[ex].map(C).filter((c) => c && !c.altOf && (rk(c.target) < 0 || rk(now) < 0 || (c.target !== now && rk(c.target) > rk(now))) && rk(c.target) <= rk(g)); };
  for (const ex of App.goalExams(G, D)) for (const now of App.goalLadder(G, D, ex).map((x) => x[0])) for (const g of App.goalGoals(G, D, ex).map((x) => x[0])) for (const w of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 22, 26, 35, 52]) for (const h of H) for (const pace of ['mid', 'fast', 'rush']) {
    const R = App.goalCalc({ exam: ex, goal: g, now, weeks: w, hpd: h, pace }, G, D); if (!R.ok || !R.courses.length || R.goal !== g) continue; n++;
    const c = [ex, now, '→', g, w + ' tuần', h + ' giờ', pace].join(' '), S = App.goalSay(R, G), a = R.adv, moc = R.mocks * G.hoursPerMock;
    /* Tự tính tổng giờ, số tuần, giờ ít nhất của từng tốc độ */
    const L = CHANG(now, g, ex), T = {}; R.speeds.forEach((s) => { const tong = L.reduce((t, c) => t + BANG.find((x) => x.goc === c.id && x.sp === s.id).gio, 0) + moc;
      T[s.id] = { tong, kip: (x) => !w || Math.ceil(tong / (x * DAY) - 1e-9) <= w };
      if (Math.abs(s.total - tong) > 1) loi('tổng số giờ sai', c + ' ' + s.id + ' ' + s.total + ' / ' + tong); });
    if (R.speeds.map((s) => s.id).join() !== 'mid,fast,rush') loi('không đủ ba tốc độ (anh 28/12/2026)', c + R.speeds.map((s) => s.id));
    const ngan = !!w && w < (G.advMinWeeks || 0) * L.length, it = (k) => (ngan ? 0 : H.find((x) => T[k].kip(x)) || 0), KS = Object.keys(T);
    if (Math.abs(R.minH - it(R.pace)) > 1e-9) loi('giờ ít nhất sai', c + ' ' + R.minH + ' / ' + it(R.pace));
    /* Gợi ý: đúng thứ tự, không bao giờ gợi ý tốc độ không kịp hoặc không có */
    /* tốc độ kỹ nhất học hết trước ngày thi ở đúng số giờ đang có; không có thì tốc độ cần ít giờ nhất mỗi ngày */
    const vua = KS.find((k) => T[k].kip(h)), ky = vua === 'rush' && w > G.advRushWeeks && ['mid', 'fast'].find((k) => it(k) && it(k) <= Math.min(G.advMaxH, h + 0.5)); /* chỉ Cấp tốc mới vừa mà thêm tới 30 phút là học được bản kỹ hơn: khuyên bản kỹ hơn */
    const nen = !w ? 'mid' : ky || vua || (ngan ? '' : KS.filter(it).sort((x, y) => it(x) - it(y))[0] || '');
    if (a.pace !== nen) loi('gợi ý sai tốc độ', c + ' ' + a.pace + ' / ' + nen); dem[nen || (ngan ? 'quá gần' : 'không kịp')] = (dem[nen || (ngan ? 'quá gần' : 'không kịp')] || 0) + 1;
    if (a.pace && w && !T[a.pace].kip(Math.max(h, a.h))) loi('gợi ý mà vẫn không kịp', c);
    /* Đổi giờ học không tự đổi tốc độ; tổng giờ của chương trình không đổi theo giờ học, ngày thi */
    const k0 = [ex, now, g, pace].join('|'), t0 = R.pace + '/' + (R.speeds.find((s) => s.id === R.pace) || {}).total; if (out['#' + k0] && out['#' + k0] !== t0) loi('đổi giờ học, ngày thi mà tốc độ hoặc tổng giờ đổi theo', c + t0); out['#' + k0] = t0;
    /* Câu chữ */
    const all = [S.recWhy, S.recAll, S.note, S.sug, S.hours, S.late, S.minBtn].join(' | '); if (/NaN|undefined|\{|null|\d\.\d (giờ|tuần)/.test(all) || [S.recWhy, S.sug, S.late].some((x) => /  |^ | $/.test(x))) loi('câu còn biến hoặc số sai kiểu', c + all);
    const kipNay = T[R.pace].kip(h), lop = !!R.cls; if (w && !lop && !kipNay && Math.ceil(T[R.pace].tong / (h * DAY) - 1e-9) > w && !S.late) loi('không kịp mà không nói', c); if ((!w || kipNay) && !lop && S.late) loi('kịp mà báo chưa kịp', c + S.late);
    if (S.minH && (!S.late.includes(gio(S.minH)) || (!lop && !T[R.pace].kip(S.minH)) || S.minH <= h)) loi('nút giờ ít nhất sai', c + S.minH + S.late);
    if (!lop && S.minH > G.advMaxH && !/nặng/.test(S.late)) loi('khuyên giờ cao mà không nói là nặng', c); if (S.late && !S.minH && !lop && !/tháng \d+\/\d{4}/.test(S.late)) loi('không kịp nổi mà không nêu tháng nên thi', c + S.late);
    if (S.sug && a.pace === R.pace) loi('đang chọn đúng gợi ý mà vẫn mời đổi', c); if (lop !== /Lịch lớp cố định/.test(S.hours) || lop === /^(Bạn đã học .*)?Học nhiều hơn mỗi ngày thì xong sớm hơn/.test(S.hours)) loi('lớp có lịch cố định, app thì học nhiều hơn xong sớm hơn', c + S.hours);
    if (/không phù hợp/.test(all)) loi('nói học viên không phù hợp', c);
    out[c] = [a.pace, a.kind, R.minH, R.ownW, R.weeks, all].join(' # ');
  }
  return { n, dem, out, err: Object.entries(err).map(([k, L]) => `${k} (${L.length} ca), ví dụ ${L[0]}`) };
}, web);
(async () => {
  const br = await chromium.launch();
  try {
    const mo = async (vp, guest) => { const c = await br.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 }); if (guest) await c.addInitScript(() => { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', ''); }); await c.addInitScript(() => { try { ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); } catch (e) { /* bỏ qua */ } });
      const p = await c.newPage(); p.setDefaultTimeout(15000); await p.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (r) => r.abort()); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message)); await p.goto(B + 'index.html'); await p.waitForFunction(() => window.App && App.goalSay && App.goalState); return p; };
    for (const vp of [{ width: 1366, height: 860 }, { width: 390, height: 844 }]) {
      const p = await mo(vp, true), t = 'khách ' + vp.width + ': ', shot = (n) => (ANH ? p.screenshot({ path: `${ANH}/kn-${vp.width}-${n}.png` }) : null);
      if (vp.width > 500) { const A1 = await quet(p); check(!A1.err.length, 'quét ' + A1.n + ' tổ hợp trên app ' + JSON.stringify(A1.dem), A1.err); check(['mid', 'fast', 'rush', 'quá gần'].every((k) => A1.dem[k]), 'mọi kiểu kết quả đều có ca');
        if (fs.existsSync(WEB)) { const m = fs.readFileSync(WEB, 'utf8').match(/data-plan-data[^>]*>([\s\S]*?)<\/script>/), P = JSON.parse(m[1]), W1 = await quet(p, { G: P.G, D: P.D }), lech = Object.keys(A1.out).filter((k) => A1.out[k] !== W1.out[k]);
          check(!W1.err.length && W1.n === A1.n && !lech.length, 'web: ' + W1.n + ' tổ hợp ra đúng từng câu như app', [W1.err, lech.length, lech[0], A1.out[lech[0]], W1.out[lech[0]]]);
          check(fs.readFileSync(path.join(__dirname, '../src/js/goal-calc.js'), 'utf8') === fs.readFileSync(path.join(WEB, '../assets/js/goal-calc.js'), 'utf8'), 'web dùng đúng file tính của app (goal-calc.js)'); } }
      const dat = (o) => p.evaluate((x) => { App.goalState.set(Object.assign({ exam: 'VSTEP', goal: 'B1', now: 'A2', nowMode: 'self', whenMode: 'range', pace: 'mid', gf: { goal: 1, when: 1, now: 1, hpd: 1 } }, x)); sessionStorage.setItem('itts-gf-step', 'res'); App.loc.hash = '#/khoa-hoc'; App.loc.hash = '#/tu-van'; }, o).then(() => p.waitForTimeout(500));
      const chu = () => p.innerText('.gx-route');
      await dat({ when: 8, hpd: 1 }); await p.evaluate(() => { const S = App.goalState.get(); App.goalState.paceSet(S, 'mid'); App.rerenderView(); }); await p.waitForTimeout(400); await shot('chua-kip');
      const c1 = await chu(); check(/Học 1 giờ 20 phút mỗi ngày/.test(c1) && /63 giờ/.test(c1), t + 'chưa kịp: nói thẳng, nêu số giờ ít nhất và tổng số giờ', c1);
      await p.locator('.gl-kn [data-kno]', { hasText: /mỗi\sngày/ }).first().click(); await p.waitForTimeout(400); const c2 = await chu(); check(!/nhiều hơn số giờ bạn có/.test(c2) && await p.evaluate(() => App.goalState.run(App.goalState.get()).pace) === 'mid', t + 'bấm nhận 1 giờ 20 phút: học hết trước ngày thi, vẫn Bình thường', c2);
      await dat({ when: 7, hpd: 1 }); await p.evaluate(() => { App.goalState.paceSet(App.goalState.get(), 'mid'); App.rerenderView(); }); await p.waitForTimeout(400); const c3 = await chu(); await shot('goi-y-cap-toc'); check(/Học 1 giờ 30 phút mỗi ngày/.test(c3) && /Đổi sang tốc độ/.test(c3), t + 'gần ngày thi: nêu số giờ cần và tốc độ nên đổi', c3);
      const cd = await p.$$eval('[data-gf=pace]', (L) => L.map((b) => b.innerText.replace(/\s+/g, ' ') + (b.disabled ? ' MỜ' : ''))); check(cd.length === 3 && !/MỜ|Chưa có/.test(cd.join()) && cd.filter((x) => /App gợi ý/.test(x)).length === 1 && !/App gợi ý/.test(cd[0]) && cd.every((x) => /Tối thiểu \d+ giờ|Còn khoảng \d+ giờ/.test(x)) && /63 giờ/.test(cd[0]), t + 'ba thẻ tốc độ chọn được cả, một nhãn App gợi ý, thẻ nào cũng có số giờ tối thiểu', cd);
      await dat({ when: 3, hpd: 1 }); await p.evaluate(() => { App.goalState.paceSet(App.goalState.get(), 'mid'); App.rerenderView(); }); await p.waitForTimeout(400); const c4 = await chu(); await shot('qua-gan'); check(/Dời ngày thi sang khoảng tháng \d+\/20/.test(c4) && /Vẫn học 1 giờ mỗi ngày và (đăng ký )?học 1\D*1/.test(c4), t + 'quá gần ngày thi: khuyên dời, hoặc giữ giờ và học 1-1', c4);
      /* đi từ câu đầu: tổng số câu không đổi giữa chừng; Làm lại từ đầu thì bỏ hết lựa chọn cũ */
      await p.click('[data-gfreset]'); await p.waitForTimeout(400); check(!await p.locator('.gx-pick').count(), t + 'Làm lại từ đầu: không còn nhãn đã chọn'); const dem = [];
      for (const [k, v] of [['exam', 'VSTEP'], ['goal', 'B1'], ['when', '4'], ['now', 'A2'], ['hpd', '1']]) { await p.click(`[data-gf="${k}"][data-gv="${v}"]`); await p.waitForTimeout(550); /* dưới 0,4 giây là bấm đúp, app bỏ qua (util.js) */ dem.push(await p.innerText('.gx-eb').catch(() => '')); }
      check(dem.join() === 'Câu 2/5,Câu 3/5,Câu 4/5,Câu 5/5,Lộ trình VSTEP B1 của bạn', t + 'đếm câu một kiểu, tổng số câu không đổi', dem); const cao = await p.evaluate(() => document.querySelector('.gx-picks').offsetHeight); check(vp.width > 500 || cao < 50, t + 'nhãn đã chọn gọn trong một hàng', cao);
      check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), t + 'không tràn ngang'); check(!p.errs.length, t + 'không lỗi mã', p.errs); await p.context().close();
      const q = await mo(vp), u = 'học viên ' + vp.width + ': ';
      /* đang học dở: chỉ tính giờ phần còn lại; đổi số buổi đã học thì tổng giờ của chương trình không đổi */
      const dh = await q.evaluate(() => { const D = App.goalData(), G = App.GOAL, run = (n) => App.goalCalc({ exam: 'VSTEP', goal: 'B1', now: 'A2', weeks: 8, hpd: 1, pace: 'mid', focus: 'app' }, G, Object.assign({}, D, { COURSES: D.COURSES.map((c) => (c.id === 'vstep-b1' ? Object.assign({}, c, { doneN: n }) : c)) })); return [0, 3, 14, 27, 99].map((n) => { const R = run(n); return [R.total, R.speeds[0].total, R.weeks, R.minH, App.goalSplit(R).reduce((t, x) => t + x.weeks, 0) === R.weeks, App.goalSay(R, G).hours]; }); });
      check(dh.every((x, i) => x[1] === dh[0][1] && x[4] && (!i || x[0] < dh[i - 1][0] || i === 4)) && dh[4][0] === dh[3][0] && dh[2][2] < dh[0][2] && dh[2][3] < dh[0][3] && /đã học 3 bài/.test(dh[1][5]) && /xong sớm hơn/.test(dh[0][5]), u + 'học dở thì chỉ tính phần còn lại', dh);
      const xg = await q.evaluate(() => { const D = App.goalData(), G = App.GOAL, run = (a, dn, left) => { const R = App.goalCalc(Object.assign({ pace: 'mid', focus: 'app' }, a), G, Object.assign({}, D, { COURSES: D.COURSES.map((c) => (c.id in dn ? Object.assign({}, c, { doneN: dn[c.id], owned: left > 0, left }) : Object.assign({}, c, { doneN: 0 }))) })); return Object.assign(R, { say: App.goalSay(R, G), sp: App.goalSplit(R) }); };
        const a = run({ exam: 'VSTEP', goal: 'B1', now: 'A2', weeks: 3, hpd: 1.5 }, { 'vstep-b1': 20 }, 200), b = run({ exam: 'VSTEP', goal: 'B1', now: 'A1', weeks: 7, hpd: 1.5 }, { 'vstep-a2': 24 }, 200), c = run({ exam: 'TOEIC', goal: '450', now: '0', weeks: 8, hpd: 1 }, { 'toeic-450': 20 }, 0), d = run({ exam: 'VSTEP', goal: 'B1', now: 'A2', weeks: 1, hpd: 1.5 }, { 'vstep-b1': 27 }, 200);
        return { a: [a.adv.kind, a.say.note], b: [b.courses.map((x) => x.id).join(), b.adv.kind, b.nowFrom, b.sp.some((x) => !x.weeks)], c: [c.done, c.totalPrice, c.needMonths, c.say.hours, c.say.recWhy, c.say.note], d: [d.adv.kind, d.done, d.total] }; });
      const cg = await q.evaluate(() => { const D = App.goalData(), G = App.GOAL, run = (o) => App.goalCalc({ exam: 'VSTEP', goal: 'B1', now: 'A2', weeks: 8, hpd: 2, pace: 'mid', focus: 'app' }, G, Object.assign({}, D, { COURSES: D.COURSES.map((c) => (c.id === 'vstep-b1' ? Object.assign({}, c, { doneN: 0, owned: o, left: o ? 90 : 0 }) : c)) })).adv.pace; return [run(false), run(true)]; });
      const on = await q.evaluate(() => { const D = App.goalData(), G = App.GOAL, run = (w, h) => { const R = App.goalCalc({ exam: 'VSTEP', goal: 'B1', now: 'A2', weeks: w, hpd: h, pace: 'mid', focus: 'app' }, G, D), H = App.goalHead(R, G); return [H.fit, H.line, R.W - (R.ownW || R.weeks), H.tag]; }; return { a: run(8, 1.5), b: run(7, 1.5), c: run(26, 1.5), note: G.text.note }; });
      check(on.a[2] === 1 && /còn khoảng 2 tuần để ôn/.test(on.a[1]) /* tài khoản mẫu đã học 3 bài: còn 57 giờ, 44 ngày; tính theo ngày */ && /còn khoảng 1 tuần để ôn/.test(on.b[1]) && on.c[0] === 'ok' && /khoảng 4(,5)? tháng để ôn/.test(on.c[1]) /* 19 tuần, ghi theo tháng */ && !/\d+ tuần/.test(on.note), u + 'kịp thì nói còn mấy tuần để ôn, sát ngày thì nói sát, ghi chú cuối không hứa thêm tuần ôn', on);
      check(cg.join() === 'mid,mid', u + '8 tuần, 2 giờ mỗi ngày đủ cho Bình thường: có khóa hay chưa đều khuyên như nhau', cg);
      check(xg.a[0] === 'ok' && !xg.a[1], u + 'sắp học xong thì không khuyên dời ngày thi', xg.a); check(xg.b[0] === 'vstep-b1' && xg.b[1] !== 'short' && !xg.b[3], u + 'chặng đã học xong thì không đếm nữa', xg.b); check(xg.c[0] === true && !xg.c[1] && !xg.c[2] && /đã học hết/.test(xg.c[3]) && !xg.c[4] && !xg.c[5], u + 'học hết buổi thì không gợi ý mua, không nói 0 giờ', xg.c); check(xg.d[0] !== 'short' && !xg.d[1] && xg.d[2] > 0, u + 'chỉ còn luyện đề', xg.d); await q.evaluate(() => { App.goalState.set({ exam: 'VSTEP', goal: 'B1', now: 'A2', nowMode: 'self', whenMode: 'range', when: 8, hpd: 1, pace: 'mid' }); App.loc.hash = '#/chon-lo-trinh'; }); await q.waitForSelector('.gl-verdict'); if (ANH) await q.screenshot({ path: `${ANH}/kn-${vp.width}-hoc-vien.png`, fullPage: true });
      check(/Học 1 giờ (20|30) phút mỗi ngày/ /* 27 buổi, đã học 3 */.test(await q.innerText('.gl-res')), u + 'nêu số giờ ít nhất'); await q.locator('.gl-kn [data-kno]', { hasText: /mỗi\sngày/ }).first().click(); await q.waitForTimeout(400); check((await q.getAttribute('.gl-kn', 'data-kn')) !== 'late' && +(await q.evaluate(() => App.goalState.get().hpd)) > 1, u + 'bấm nhận là đổi giờ, kịp'); check(!q.errs.length, u + 'không lỗi mã', q.errs); await q.context().close();
    }
  } catch (e) { bad++; console.log('LỖI  ' + e.message.slice(0, 600)); }
  await br.close(); console.log(bad ? bad + ' lỗi' : 'Khuyến nghị tốc độ: đạt'); process.exit(bad ? 1 : 0);
})();
