/* Chụp HTML màn mở đầu của khách từ app thật → src/man-dau.json, để index.html có sẵn chữ và nút trước khi JS tới (scripts/trang-goi.js).
   build.sh gọi sau khi dựng xong index.html. Máy không có Playwright thì giữ bản đã lưu, không làm hỏng lần build (goi-test.js nhắc khi bản lưu cũ).
   node scripts/man-dau.js   → in "đổi" nếu nội dung khác bản đang lưu. Khung giống nhau ở mọi bề rộng, CSS lo phần co giãn. */
const fs = require('fs'), path = require('path'), http = require('http'), ROOT = path.join(__dirname, '..'), RA = path.join(ROOT, 'src/man-dau.json');
let pw; try { pw = require('playwright'); } catch (e) { process.exit(0); }
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json' };
const sv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((k) => sv.listen(0, '127.0.0.1', k));
  let zoom = '1'; /* cỡ hiển thị trên máy tính (DISPLAY.uiZoom), lấy ở lần chụp 1366px */
  const b = await pw.chromium.launch(), lay = async (w) => {
    const c = await b.newContext({ viewport: { width: w, height: 800 } }); await c.addInitScript(() => sessionStorage.setItem('itts-login', '')); await c.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort());
    const p = await c.newPage(); await p.goto(`http://127.0.0.1:${sv.address().port}/index.html`); await p.waitForFunction(() => window.App && App.curView && App.curView() && !App.curView().cho && document.querySelector('#view')); await p.waitForTimeout(150);
    const h = await p.evaluate(() => document.querySelector('#app').innerHTML); zoom = await p.evaluate(() => (document.documentElement.style.zoom || '1') + ((App.DISPLAY || {}).uiFill === false ? '' : ' rong')); await c.close(); return h.replace(/\?v=\d+/g, '').replace(/ data-(gxs|gxin|k)="[^"]*"/g, '').replace(/ gx-pop\b/g, '').replace(/[ \t]*\n\s*/g, '\n').trim();
  };
  const h = await lay(390), h2 = await lay(1366); await b.close(); sv.close();
  if (h !== h2) { console.error('man-dau.js: màn mở đầu dựng khác nhau theo bề rộng, dùng bản điện thoại'); if (process.argv[2]) { let i = 0; while (h[i] === h2[i]) i++; console.error(h.slice(i - 80, i + 120), '\n≠\n', h2.slice(i - 80, i + 120)); } }
  const cu = fs.existsSync(RA) ? fs.readFileSync(RA, 'utf8').trim() : '';
  const ra = JSON.stringify({ _: 'SINH RA bởi scripts/man-dau.js, không sửa tay', zoom: zoom.replace(' rong', ''), rong: / rong/.test(zoom), html: h }, null, 1);
  if (cu !== ra) { fs.writeFileSync(RA, ra + '\n'); console.log('đổi'); }
})().catch((e) => { console.error('man-dau.js: ' + e.message.split('\n')[0] + ' (giữ bản đã lưu)'); process.exit(0); });
