/* Đo tốc độ như sinh viên máy yếu, mạng 3G nhanh (docs/15-thang-cham.md): CPU chậm 4 lần, 1,6 Mb/giây, trễ 150 ms, bộ nhớ đệm trống.
   Chạy: node scripts/toc-do.js [địa chỉ gốc]   (mặc định http://localhost:8765/). Máy chủ thử không nén nên tự tính số giây tải theo dung lượng đã nén gzip.
   In: chữ đầu tiên hiện (FCP), khối lớn nhất (LCP), lúc bấm được (app chạy, trang thật hiện), bấm phản hồi chậm nhất. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const GOC = process.argv[2] || '', ROOT = path.join(__dirname, '..'), MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json' };
/* máy chủ nhỏ có nén gzip như GitHub Pages, Vercel: đo mới đúng */
const nho = {}, sv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  const t = MIME[path.extname(f)] || 'application/octet-stream', z = /text|javascript|json|svg/.test(t); if (!nho[f]) nho[f] = z ? zlib.gzipSync(fs.readFileSync(f)) : fs.readFileSync(f); r.writeHead(200, Object.assign({ 'content-type': t }, z ? { 'content-encoding': 'gzip' } : {})); r.end(nho[f]); });
(async () => {
  await new Promise((ok) => sv.listen(0, ok)); const B = GOC || `http://localhost:${sv.address().port}/`, b = await chromium.launch(); let xau = 0;
  const HV = JSON.stringify({ ownedCourses: ['vstep-b1'], course: 'vstep-b1', profile: { name: 'Lan', fullName: 'Nguyễn Lan', phone: '0900000001' }, account: { v2: 1, v3: 1, items: [{ name: 'VSTEP B1', cid: 'vstep-b1', kind: 'Khóa học', at: Date.now() - 864e6, months: 6, price: 1, paid: 1 }] } });
  /* [tên, đường dẫn, người dùng: '' = khách, 'hv' = học viên VSTEP B1] */
  for (const [ten, u, ai] of [['Khách mở trang đầu', 'index.html', ''], ['Khách học thử buổi 1', 'index.html#/khoa-hoc/vstep-b1ft/buoi-1', ''], ['Học viên mở Trang chủ', 'index.html', 'hv'], ['Học viên mở buổi học', 'index.html#/khoa-hoc/vstep-b1ft/buoi-1', 'hv'], ['Học viên mở đề luyện', 'index.html#/luyen-tap/doc/1', 'hv'], ['Cổng Mentor', 'mentor.html', '']]) {
    const c = await b.newContext({ viewport: { width: 390, height: 760 }, isMobile: true, hasTouch: true }), p = await c.newPage(), k = await c.newCDPSession(p);
    await p.addInitScript(([id, S]) => { try { sessionStorage.setItem('itts-login', id); localStorage.setItem('itts-tour-off', '1'); if (id) { localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~u' + id, S); } } catch (e) { /* trang trống */ } }, [ai, HV]);
    await p.route(/script\.google|youtube|facebook|googletag|fonts\./, (r) => r.abort()); await k.send('Network.enable'); await k.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 75e4 / 8 }); await k.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.addInitScript(() => { window.__l = 0; new PerformanceObserver((L) => L.getEntries().forEach((e) => { window.__l = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true }); });
    /* bấm được = app đã chạy và đang hiện trang thật (không tính màn có sẵn, màn chờ); KB trước = dung lượng tải tới lúc đó */
    const t0 = Date.now(); await p.goto(B + u, { waitUntil: 'commit' }); await p.waitForFunction(() => window.App && (window.ITTS_ADMIN ? document.querySelector('#admin button') : App.curView && App.curView() && document.querySelector('#view button, #view a, #full button') && !document.querySelector('.ss-wait')), null, { timeout: 60000, polling: 50 }); const dung = Date.now() - t0;
    const truoc = await p.evaluate(() => Math.round(performance.getEntriesByType('resource').reduce((n, e) => n + e.transferSize, 0) / 1024)); await p.waitForTimeout(1500);
    const m = await p.evaluate(() => ({ fcp: (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime || 0, lcp: window.__l, kb: Math.round(performance.getEntriesByType('resource').reduce((n, e) => n + e.transferSize, 0) / 1024) }));
    const bam = await p.evaluate(async () => { let x = 0; for (const e of [...document.querySelectorAll('#view button:not([disabled])')].filter((e) => e.getClientRects().length).slice(0, 4)) { if (!e.isConnected) continue; const t = performance.now(); e.click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r))); x = Math.max(x, performance.now() - t); } return Math.round(x); });
    if (dung > 4000) xau++; console.log(`${ten}: chữ đầu ${(m.fcp / 1000).toFixed(1)}s, khối lớn nhất ${(m.lcp / 1000).toFixed(1)}s, bấm được ${(dung / 1000).toFixed(1)}s, bấm phản hồi ${bam}ms, tải trước ${truoc} KB (tới lúc đo xong ${m.kb} KB)`); await c.close();
  }
  await b.close(); sv.close(); process.exitCode = 0; if (xau) console.log(`${xau} trang chưa bấm được dưới 4 giây`);
})();
