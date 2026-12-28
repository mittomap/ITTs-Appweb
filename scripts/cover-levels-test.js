/* Bìa mặc định ở mọi trình độ (A2–C1) và nhiều độ rộng thẻ: cờ + logo phải nằm trọn trong bìa. Ảnh chụp: /tmp/levels-desktop.png, /tmp/levels-mobile.png.
   Chạy: python3 scripts/may-chu.py & node scripts/cover-levels-test.js  (~5 giây; smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js');
(async () => { const b = await chromium.launch(); let bad = 0;
  for (const [name, vp] of [['desktop', { width: 1280, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const p = await (await b.newContext({ viewport: vp, deviceScaleFactor: 2 })).newPage();
    await p.goto(process.env.BASE || 'http://localhost:8765/index.html'); await p.waitForFunction(() => window.App && App.courseCover && App.curView);
    await p.evaluate((mobile) => {
      const W = mobile ? [280, 340] : [300, 420, 560, 760];
      const T = ['A2', 'B1', 'B2', 'C1'];
      document.body.innerHTML = '<div id="lv" style="padding:16px;background:#eef0f4;display:flex;flex-direction:column;gap:12px"></div>';
      const box = document.getElementById('lv');
      W.forEach((w) => { const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap'; T.forEach((t) => { const d = document.createElement('div'); d.className = 'course-card'; d.style.cssText = `width:${w}px;padding:22px`; d.innerHTML = App.courseCover({ id: w + t, exam: 'VSTEP', target: t }) + `<b>${t} · ${w}px</b>`; row.appendChild(d); }); box.appendChild(row); });
    }, name === 'mobile');
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => [...document.querySelectorAll('.c-cover')].map((c) => { const a = c.getBoundingClientRect(), f = c.querySelector('.cv-flag').getBoundingClientRect(); return f.top >= a.top - 0.5 && f.width > 0 && f.right <= a.right + 0.5 && f.left >= a.left - 0.5 && f.bottom <= a.bottom + 0.5 ? 1 : 0; }));
    bad += r.filter((x) => !x).length + (r.length ? 0 : 1); console.log(name, 'flags inside:', r.filter((x) => x).length + '/' + r.length);
    await p.screenshot({ path: `/tmp/levels-${name}.png`, fullPage: true });
  }
  await b.close(); process.exit(bad ? 1 : 0); })();
