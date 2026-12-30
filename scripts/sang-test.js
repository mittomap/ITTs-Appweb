/* Luôn nền sáng (docs/10 mục 45): máy để chế độ tối, tài khoản cũ từng chọn nền tối, mọi trang chính vẫn nền sáng, chữ đậm.
   Chạy: python3 scripts/may-chu.py (ở thư mục gốc) rồi node scripts/sang-test.js. SHOT=<thư mục> để lưu ảnh. smoke-test.js gọi sẵn. */
const { chromium } = require('./chu-thuong.js'), fs = require('fs'), path = require('path');
const BASE = process.env.BASE || 'http://localhost:8765/', SHOT = process.env.SHOT || '';
let fail = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail++; };
const APP = ['#/', '#/khoa-hoc', '#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/vstep-b1ft/buoi-1/phan-1', '#/luyen-tap', '#/thi-thu', '#/module', '#/tien-do', '#/ho-so', '#/lo-trinh', '#/dang-ky-thi', '#/hoi-mentor', '#/thanh-toan', '#/thanh-vien-dac-biet'];
const GUEST = ['#/', '#/hoc-thu', '#/khoa-hoc', '#/hoc-cung-mentor', '#/giao-vien-1-1']; /* trang mã tài trợ nay ở web, app chỉ chuyển sang */
/* Độ sáng nền trang và mọi khối lớn (từ nửa bề ngang, cao từ 120px) trên màn; bỏ video, khung gọi */
const probe = () => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1; const g = cv.getContext('2d', { willReadFrequently: true });
  const lum = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = c; g.fillRect(0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return d[3] < 200 ? null : (0.299 * d[0] + 0.587 * d[1] + 0.114 * d[2]) / 255; };
  const cs = getComputedStyle(document.documentElement), out = [], bg = lum(getComputedStyle(document.body).backgroundColor), ink = lum(getComputedStyle(document.body).color);
  if (!/light/.test(cs.colorScheme) || /dark/.test(cs.colorScheme)) out.push('color-scheme: ' + cs.colorScheme);
  if (!document.querySelector('meta[name="color-scheme"][content="only light"]')) out.push('thiếu meta color-scheme');
  if (bg == null || bg < 0.85) out.push('nền trang ' + bg); if (ink > 0.35) out.push('chữ trang ' + ink);
  document.querySelectorAll('body *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width < innerWidth / 2 || r.height < 120 || r.top > innerHeight || r.bottom < 0 || e.closest('video, iframe, .gx-dev, [class*="tv-"], [class*="mq-dk"], .dlg-back, .tour')) return; const l = lum(getComputedStyle(e).backgroundColor); if (l != null && l < 0.3) out.push('khối tối .' + String(e.className).slice(0, 40)); });
  return out;
};
(async () => {
  /* Mã nguồn: không ai thêm lại nền tối */
  const root = path.join(__dirname, '..'), bad = [], walk = (d) => fs.readdirSync(path.join(root, d), { withFileTypes: true }).forEach((f) => { const q = d + '/' + f.name; if (f.isDirectory()) walk(q); else if (/\.(js|css)$/.test(f.name) && /prefers-color-scheme|data-theme=["']?dark/.test(fs.readFileSync(path.join(root, q), 'utf8'))) bad.push(q); });
  walk('src'); ok(!bad.length, 'mã nguồn không có nền tối' + (bad.length ? ': ' + bad.join(', ') : ''));
  const b = await chromium.launch();
  const run = async (who, list, w) => {
    const c = await b.newContext({ viewport: { width: w, height: w < 800 ? 844 : 800 }, colorScheme: 'dark', isMobile: w < 800, hasTouch: w < 800 });
    await c.addInitScript((who) => { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', who); }, who);
    const p = await c.newPage(); await p.goto(BASE + 'index.html#/'); await p.waitForFunction(() => window.App && App.store);
    await p.evaluate(() => { App.store.get().profile.theme = 'dark'; App.store.save(); }); await p.reload(); await p.waitForTimeout(500);
    for (const h of list) { await p.goto(h[0] === '#' ? BASE + 'index.html' + h : BASE + h); await p.waitForTimeout(h[0] === '#' ? 350 : 1200); const r = await p.evaluate(probe); ok(!r.length, `${w}px máy tối, ${who || 'khách'} ${h}: nền sáng${r.length ? ' · ' + r.slice(0, 4).join(' | ') : ''}`);
      if (SHOT) await p.screenshot({ path: path.join(SHOT, `${w}-${who || 'khach'}-${h.replace(/[^\w-]+/g, '_')}.png`) }); }
    await c.close();
  };
  await Promise.all([run('demo', APP, 390), run('', GUEST, 390), run('admin', APP.slice(0, 9).concat(['admin.html', 'mentor.html', '404.html']), 1280)]);
  await b.close(); console.log(fail ? fail + ' failed' : 'all passed'); process.exit(fail ? 1 : 0);
})();
