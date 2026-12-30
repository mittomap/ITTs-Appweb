/* Mở app ở ba thẻ cùng lúc trên một trình duyệt mới (30/12/2026): thẻ này ghi dữ liệu thì thẻ kia chỉ vẽ lại vài lần, không đứng im;
   thẻ kia vẫn nhận dữ liệu mới và vẽ lại, đang gõ dở thì không vẽ lại dưới tay. ~15 giây.
     python3 scripts/may-chu.py &  node scripts/hai-the-test.js     (smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js').hienThu();
const BASE = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html.*$/, '');
let sai = 0; const ok = (c, t, x) => { if (!c) sai++; console.log((c ? 'ok   ' : 'FAIL ') + t + (c || x === undefined ? '' : '  ·  ' + JSON.stringify(x))); };
(async () => {
  const b = await chromium.launch();
  try {
    for (const vai of ['', 'admin']) {
      const c = await b.newContext({ viewport: { width: 1280, height: 850 } }), T = (vai || 'khách') + ': ';
      await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
      await c.addInitScript((w) => { if (w) sessionStorage.setItem('itts-login', w); localStorage.setItem('itts-tour-off', '1'); window.__ve = 0; window.__nghe = 0;
        addEventListener('storage', () => { window.__nghe++; });
        let cu; Object.defineProperty(window, '__dem', { value: () => { if (cu || !window.App || !App.reroute) return; cu = App.reroute; App.reroute = function () { window.__ve++; return cu.apply(this, arguments); }; } }); const t = setInterval(() => { window.__dem(); if (cu) clearInterval(t); }, 1); }, vai);
      const P = await Promise.all([0, 1, 2].map(() => c.newPage())), loi = []; P.forEach((p) => p.on('pageerror', (e) => loi.push(e.message)));
      await Promise.all(P.map((p) => p.goto(BASE + 'index.html'))); await P[0].waitForTimeout(2500);
      const R = await Promise.all(P.map((p) => p.evaluate(() => [window.__nghe, window.__ve])));
      ok(R.some((r) => r[0] >= 10), T + 'ca thử đúng là có nhiều lượt ghi giữa các thẻ', R);
      ok(R.every((r) => r[1] <= 8), T + 'ba thẻ mở cùng lúc: mỗi thẻ vẽ lại không quá 8 lần', R);
      /* Dữ liệu sang thẻ kia ngay, màn vẽ lại một lần dù ghi 20 lượt */
      await P[1].evaluate(() => { window.__ve = 0; });
      await P[0].evaluate(() => { for (let i = 1; i <= 20; i++) { App.store.get().thuHaiThe = i; App.store.save(); } });
      await P[1].waitForFunction(() => App.store.get().thuHaiThe === 20, null, { timeout: 5000 }).catch(() => 0); await P[1].waitForFunction(() => window.__ve > 0, null, { timeout: 5000 }).catch(() => 0); await P[1].waitForTimeout(700);
      const s = await P[1].evaluate(() => [App.store.get().thuHaiThe, window.__ve]); ok(s[0] === 20 && s[1] >= 1 && s[1] <= 2, T + 'thẻ kia ghi 20 lượt: nhận đủ, vẽ lại một, hai lần', s);
      /* Đang gõ dở: chờ rời ô mới vẽ */
      await P[1].evaluate(() => { const i = document.createElement('input'); i.id = 'thu-go'; document.getElementById('app').appendChild(i); i.focus(); window.__ve = 0; });
      await P[0].evaluate(() => { App.store.get().thuHaiThe = 21; App.store.save(); }); await P[1].waitForFunction(() => App.store.get().thuHaiThe === 21, null, { timeout: 5000 }).catch(() => 0); await P[1].waitForTimeout(900);
      const g = await P[1].evaluate(() => [window.__ve, App.store.get().thuHaiThe]); await P[1].evaluate(() => document.getElementById('thu-go').blur()); await P[1].waitForTimeout(700); const g2 = await P[1].evaluate(() => window.__ve);
      ok(g[0] === 0 && g[1] === 21 && g2 >= 1, T + 'đang gõ dở thì không vẽ lại, rời ô mới vẽ', [g, g2]); ok(!loi.length, T + 'không lỗi JS', loi); await c.close();
    }
  } catch (e) { ok(false, 'dừng giữa chừng: ' + e.message.split('\n')[0]); }
  await b.close(); console.log(sai ? sai + ' lỗi' : 'Mở nhiều thẻ: đạt'); process.exit(sai ? 1 : 0);
})();
