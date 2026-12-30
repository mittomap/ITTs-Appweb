/* Thẻ lật từ vựng (Team academic 31/12/2026: "ban đầu màu xám nhấn vào đổi tông xanh"; docs/10 mục 80).
   Thẻ có tranh, thẻ chỉ có chữ trong bài học, thẻ lật ở Sổ tay của tôi; ba bé; máy tính, bảng, điện thoại: chưa lật thì xám, lật thì xanh lá,
   bấm lại thì về xám, chữ đọc rõ, lật mà hàng thẻ không cao lên, nghĩa không lộ trước khi lật.
   Chạy: python3 scripts/may-chu.py & node scripts/the-lat-test.js (~30 giây; ANH=/tmp/the-lat chụp từng ca) */
const { chromium } = require('./chu-thuong.js');
const B = (process.env.BASE || 'http://localhost:8765/') + 'dev.html#/', ANH = process.env.ANH;
if (ANH) require('fs').mkdirSync(ANH, { recursive: true });
let bad = 0; const ok = (c, t, x) => { if (!c) bad++; console.log(c ? '✓' : '✗', t, c || x == null ? '' : JSON.stringify(x).slice(0, 400)); };
const san = (p) => p.waitForFunction(() => window.App && App.store && App.VSTEP_SESSIONS && App.COURSE_SESSIONS && App.sessionsOf(App.MAIN_COURSE).length);
/* Chọn trên dữ liệu thật: bộ có tranh nghĩa dài nhất, bộ toàn chữ nghĩa dài nhất */
const timBo = (p) => p.evaluate(() => {
  const A = App, nhat = {};
  [...new Set([A.MAIN_COURSE, ...Object.keys(A.COURSE_SESSIONS)])].filter((c) => !/toeic/.test(c)).forEach((c) => A.sessionsOf(c).forEach((s, si) => (s.parts || []).forEach((P, pi) => (P.pages || []).forEach((q, qi) => {
    if (q.kind !== 'cards' || !q.items || q.items.length < 4) return;
    const h = (w) => { const x = A.theHinh ? A.theHinh(w) : w[3]; return x && !A.picBad(x); }, du = q.items.every((w) => h(w) || A.wordArt(w[0]).own), loai = du && q.items.every(h) ? 'tranh' : du ? 'lan' : 'chu', d = Math.max(...q.items.map((w) => (w[1] || '').length));
    if (/^Hello\. \/ Hi/.test(q.items[0][0]) && !nhat.anh) nhat.anh = { c, s: s.id, no: s.no, si, pi, qi, d, loai: 'anh' }; /* đúng bộ thẻ trong ảnh góp ý */
    if (!nhat[loai] || d > nhat[loai].d) nhat[loai] = { c, s: s.id, no: s.no, si, pi, qi, d, loai };
  }))));
  return Object.values(nhat);
});
/* Màu nền, màu chữ thật và độ tương phản. canvas đổi mọi kiểu ghi màu (color-mix, oklab) về rgb */
const DO = () => {
  const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const L = (c) => { const [r, v, b] = c.map((x) => (x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * v + 0.0722 * b; }, tp = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const tong = ([r, v, b]) => (Math.max(r, v, b) - Math.min(r, v, b) < 10 ? 'xam' : v > r && v > b ? 'xanh' : 'khac');
  return [...document.querySelectorAll('.flash .fc')].map((e) => { const k = getComputedStyle(e), n = rgb(k.backgroundColor), s = e.querySelector('.fc-nghia>u'), ks = getComputedStyle(s), chu = [...e.querySelectorAll('b,i,small')].filter((x) => x.textContent.trim()).map((x) => tp(rgb(getComputedStyle(x).color), n));
    return { tong: k.backgroundImage === 'none' ? tong(n) : 'chuyen', vien: tong(rgb(k.borderTopColor)), tp: Math.min(...chu, tp(rgb(ks.color), rgb(ks.backgroundColor))), cao: Math.round(e.getBoundingClientRect().height), tran: e.scrollWidth > e.clientWidth + 1 || s.scrollWidth > s.clientWidth + 1, chu: s.textContent.trim() }; });
};
(async () => {
  const b = await chromium.launch(), CO = [[1440, 900, 'mt'], [820, 1180, 'bang'], [390, 844, 'dt'], [340, 700, 'nho']];
  await Promise.all(CO.map(async ([w, h, co]) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, deviceScaleFactor: ANH ? 2 : 1 })).newPage(), loi = []; p.setDefaultTimeout(15000); p.on('pageerror', (e) => loi.push(e.message));
    await p.goto(B, { timeout: 60000 }); await san(p); await p.waitForTimeout(500);
    const bo = await timBo(p); if (co === 'mt') ok(bo.some((x) => x.loai === 'tranh') && bo.length > 1, 'các bộ thẻ sẽ soi: ' + bo.map((x) => `${x.loai} ${x.c} bài ${x.no} phần ${x.pi + 1}`).join(', '));
    for (const x of bo) {
      const t = (c, s, y) => ok(c, `${co} ${x.loai}: ${s}`, y);
      await p.evaluate((x) => { App.courseAccess = () => 'on'; const S = App.store.get(), c = App.findCourse(x.c); S.unlockAll = true; if (c) c.owned = true; S.lessons = { [x.s]: { part: x.pi, parts: { [x.pi]: { qi: x.qi, res: {} } } } }; App.store.save(); }, x);
      await p.evaluate((x) => { location.hash = '#/khoa-hoc'; setTimeout(() => { location.hash = `#/khoa-hoc/${x.c}/buoi-${x.no}/phan-${x.pi + 1}`; }, 300); }, x);
      await p.waitForSelector('.flash .fc'); await p.waitForTimeout(500);
      let r = await p.evaluate(DO); const n = r.length, cao = r.map((k) => k.cao);
      t(r.every((k) => k.tong === 'xam' && k.vien === 'xam' && k.chu === 'Xem nghĩa'), `${n} thẻ đều xám, chưa lộ nghĩa`, r.find((k) => k.tong !== 'xam' || k.vien !== 'xam' || k.chu !== 'Xem nghĩa'));
      t(r.every((k) => k.tp >= 4.5 && !k.tran), 'mặt xám: chữ đọc rõ, không tràn', r.find((k) => k.tp < 4.5 || k.tran));
      const chup = async (ten) => { if (ANH) { await p.evaluate(() => document.querySelector('.flash').scrollIntoView({ block: 'center' })); await p.waitForTimeout(150); await p.locator('.flash').first().screenshot({ path: `${ANH}/${co}-${x.loai}-${ten}.png` }); } };
      await chup('1-chua-lat');
      await p.click('.fc >> nth=0'); await p.click('.fc >> nth=2'); await p.mouse.move(0, 0); await p.waitForTimeout(400); r = await p.evaluate(DO);
      t(r[0].tong === 'xanh' && r[0].vien === 'xanh' && r[2].tong === 'xanh' && r[1].tong === 'xam', 'chỉ thẻ vừa bấm sang xanh', r.slice(0, 3));
      await chup('2-lat-hai'); if (ANH) await p.screenshot({ path: `${ANH}/${co}-${x.loai}-man.png` });
      await p.click('.fc >> nth=0'); await p.waitForTimeout(400); r = await p.evaluate(DO); t(r[0].tong === 'xam' && r[0].chu === 'Xem nghĩa', 'bấm lại thì về xám', r[0]); await p.click('.fc >> nth=0');
      for (let i = 0; i < n; i++) if (i !== 0 && i !== 2) await p.click(`.fc >> nth=${i}`);
      await p.waitForTimeout(400); r = await p.evaluate(DO);
      t(r.every((k) => k.tong === 'xanh' && k.tp >= 4.5 && !k.tran), 'lật hết: đều xanh, chữ đọc rõ, không tràn', r.find((k) => k.tong !== 'xanh' || k.tp < 4.5 || k.tran));
      t(r.every((k, i) => Math.abs(k.cao - cao[i]) <= 1), 'lật không làm thẻ cao lên', r.map((k, i) => k.cao - cao[i]));
      await chup('3-lat-het');
      if (co === 'mt') for (const be of ['dau', 'cam', 'dao']) { await p.evaluate((be) => document.documentElement.setAttribute('data-bd', be), be); await p.waitForTimeout(350); const k = (await p.evaluate(DO))[0]; t(k.tong === 'xanh', 'bé ' + be + ': vẫn tông xanh lá', k); }
    }
    /* Sổ tay của tôi: một thẻ lớn lật hai mặt */
    await p.goto(B + 'module/tu-vung/so-tay'); await p.waitForSelector('[data-mode=cards]'); await p.click('[data-mode=cards]'); await p.waitForSelector('.vflash'); await p.waitForTimeout(500);
    const mat = () => p.evaluate(() => { const k = (s) => getComputedStyle(document.querySelector(s)), c = (s) => (k(s).backgroundColor.match(/[\d.]+/g) || []).slice(0, 3).map(Number); return { truoc: c('.f-front'), anh: k('.f-front').backgroundImage, sau: c('.f-back') }; });
    const m = await mat(); ok(m.anh === 'none' && Math.max(...m.truoc) - Math.min(...m.truoc) < 10, co + ' sổ tay: mặt trước xám', m); ok(m.sau[1] > m.sau[0] && m.sau[1] > m.sau[2], co + ' sổ tay: mặt sau xanh', m);
    if (ANH) { await p.locator('.vflash').screenshot({ path: `${ANH}/${co}-sotay-1.png` }); await p.click('.vflash'); await p.waitForTimeout(700); await p.locator('.vflash').screenshot({ path: `${ANH}/${co}-sotay-2.png` }); }
    ok(!loi.length, co + ': không lỗi trang', loi.slice(0, 3));
  }));
  await b.close(); console.log(bad ? bad + ' lỗi' : 'all passed'); process.exit(bad ? 1 : 0);
})();
