/* Phần luyện thêm (them: 1): nằm cuối bài, có nhãn, không chặn bài sau; hết phần chính có lối sang cuối bài.
   Chạy: python3 scripts/may-chu.py & node scripts/luyen-them-test.js [thư mục lưu ảnh] */
const { chromium } = require('./chu-thuong.js'); const B = (process.env.ORIGIN || 'http://localhost:8765/').replace(/\/?$/, '/'), ANH = process.argv[2];
let fail = 0; const ok = (c, m) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + m); };
(async () => {
  const b = await chromium.launch();
  for (const w of [390, 1366]) {
    const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 768 }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(), N = w + 'px ', errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await c.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(() => { localStorage.clear(); sessionStorage.setItem('itts-login', 'h1'); ['itts-tour-off', 'itts-sw'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'h1', name: 'Lan', user: 'lan', pass: 'x' }]));
      localStorage.setItem('itts-app-v1~uh1', JSON.stringify({ ownedCourses: ['vstep-b1ct'], course: 'vstep-b1ct', profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: [{ name: 'x', cid: 'vstep-b1ct', kind: 'Khóa học', at: Date.now() - 3 * 864e5, months: 6, price: 1, paid: 1 }] } })); });
    const mo = async (h) => { await p.goto('about:blank'); await p.goto(B + h); await p.waitForFunction(() => window.App && document.querySelector('.card.quiz')); await p.waitForTimeout(300); };
    await mo('khoa-hoc/vstep-b1ct/buoi-2/');
    const g = await p.evaluate(() => { const A = App; A.courseAccess = () => 'on'; const S = A.sessionsOf('vstep-b1ct'), s = S[1], NC = A.soChinh(s), L = A.store.lesson(s.id);
      const het = (i) => ({ qi: s.parts[i].pages.length, res: Object.fromEntries(s.parts[i].pages.map((_, k) => [k, true])), streak: 0, best: 0, done: true });
      const r = { NC, cuoi: s.parts.slice(NC).every((x) => x.them) && s.parts.slice(0, NC).every((x) => !x.them), truoc: A.sessionUnlocked(2, S) };
      L.parts = {}; for (let i = 0; i < NC; i++) L.parts[i] = het(i); r.pct = A.sessionStats(s).pct; r.sau = A.sessionUnlocked(2, S); r.prog = A.sessionStats(s).prog;
      L.part = NC - 1; A.store.save(); return r; });
    ok(g.NC === 9 && g.cuoi, N + 'phần luyện thêm nằm cuối bài'); ok(!g.truoc && g.sau && g.pct === 1, N + 'xong phần chính là bài sau mở'); ok(g.prog < 100, N + 'tiến độ vẫn tính cả phần luyện thêm ' + g.prog + '%');
    await mo('khoa-hoc/vstep-b1ct/buoi-2/phan-9/'); await p.evaluate(() => { const s = App.sessionsOf('vstep-b1ct')[1]; App.store.lesson(s.id).parts[8].qi = 2; App.store.save(); App.reroute(); }); await p.waitForTimeout(500);
    ok(await p.locator('[data-them]').count() === 1 && /Luyện thêm|luyện thêm/.test(await p.innerText('[data-act=nextpart]')), N + 'màn hết phần chính mời học thêm hoặc để sau');
    if (ANH) await p.screenshot({ path: `${ANH}/het-${w}.png` });
    if (w > 700) { ok(await p.locator('.pt-them').count() === 5, N + 'mục lục có nhãn Luyện thêm'); if (ANH) { await p.locator('.pt-them').last().scrollIntoViewIfNeeded(); await p.screenshot({ path: `${ANH}/ml.png` }); } }
    await p.click('[data-act=boqua]'); await p.waitForTimeout(300); ok(await p.locator('[data-act=finish]').count() === 1, N + 'Để sau: tới cuối bài'); await p.click('[data-act=finish]'); await p.waitForTimeout(300); ok(await p.locator('.ses-next a.b-r').count() === 1, N + 'hoàn thành, có nút sang bài kế');
    if (ANH) for (const [bai, ph] of [[1, 8], [1, 9], [1, 10], [2, 10], [2, 11], [2, 12], [2, 13], [2, 14]]) { await p.evaluate(() => { App.store.get().unlockAll = true; App.store.save(); }); await mo(`khoa-hoc/vstep-b1ct/buoi-${bai}/phan-${ph}/`); await p.screenshot({ path: `${ANH}/b${bai}p${ph}-${w}.png`, fullPage: true }); }
    ok(!errs.length, N + 'không lỗi ' + errs.slice(0, 2)); await c.close();
  }
  await b.close(); console.log(fail ? fail + ' lỗi' : 'ĐẠT'); process.exit(fail ? 1 : 0);
})();
