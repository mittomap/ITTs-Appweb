/* Chữ mặc định đổi thì bản nháp / bản đã xuất bản còn ĐÚNG câu mặc định cũ cũng đổi theo; câu anh đã tự sửa thì giữ nguyên.
   Chạy: node scripts/chu-cu.js <mốc git cũ> [mốc khác...]   (vd: node scripts/chu-cu.js origin/main), sau khi sửa chữ trong src/, trước build.sh.
   So chữ mặc định ở từng mốc với bản đang có, ghi thêm cặp (mã câu cũ → câu mới) vào src/js/data/chu-cu.js. Cặp đã ghi từ trước được giữ. */
const { execSync } = require('child_process'), fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'src/js/data/chu-cu.js'), refs = process.argv.slice(2);
if (!refs.length) { console.error('Thiếu mốc git. Ví dụ: node scripts/chu-cu.js origin/main'); process.exit(1); }
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const serve = (dir) => new Promise((ok) => { const s = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0, () => ok(s)); });
/* Bài học, đề, từ vựng không phải chữ giao diện: không so */
const SKIP = ['VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS', 'VTOPICS', 'CHEP', 'VOCAB_TOPICS', 'WORD_PIC', 'TOPIC_ART', 'POS', 'PIC_SETS', 'SHADOW', 'PHRASES', 'COPY_EXTRA', 'SYLLABUS'];
const dump = async (br, dir) => {
  const s = await serve(dir), pg = await br.newPage();
  await pg.route('**/content-data.js*', (r) => r.fulfill({ contentType: 'text/javascript', body: '' }));
  await pg.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await pg.goto(`http://localhost:${s.address().port}/dev.html`, { waitUntil: 'load' }); await pg.waitForTimeout(1500); /* trang tự chuyển địa chỉ lúc mở */ await pg.waitForFunction(() => window.App && window.App.CONTENT_KEYS);
  const d = await pg.evaluate((SKIP) => { const A = window.App, o = {}; A.CONTENT_KEYS.forEach((k) => { if (!SKIP.includes(k) && A[k] !== undefined) o[k] = JSON.parse(JSON.stringify(A[k])); }); return o; }, SKIP);
  await pg.close(); s.close(); return d;
};
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length.toString(36); };
const id = (x) => x && typeof x === 'object' && !Array.isArray(x) && (x.id || (x.at && (x.page || '') + ':' + x.at));
const uniq = (a) => a.every(id) && new Set(a.map(id)).size === a.length;
const pairs = (o, n, out) => {
  if (typeof o === 'string' && typeof n === 'string') { if (o !== n && /\s/.test(o)) out.push([o, n]); return; }
  if (Array.isArray(o) && Array.isArray(n)) { if (o.length && uniq(o) && uniq(n)) o.forEach((x) => { const y = n.find((z) => id(z) === id(x)); if (y) pairs(x, y, out); }); else if (o.length === n.length) o.forEach((x, i) => pairs(x, n[i], out)); return; }
  if (o && n && typeof o === 'object' && typeof n === 'object' && !Array.isArray(o) && !Array.isArray(n)) Object.keys(o).forEach((k) => pairs(o[k], n[k], out));
};
/* Bản cũ trước 29/12/2026 còn dev.html trong git; từ đó dựng từ danh sách nạp mã của chính bản đó */
const dungDev = (dir) => { const f = path.join(dir, 'src/thu-tu-ma.json'); if (!fs.existsSync(f)) throw new Error('bản cũ hơn 29/12/2026: dùng scripts/chu-cu.js của bản đó'); return `<!DOCTYPE html><meta charset="utf-8"><div id="app"></div>${JSON.parse(fs.readFileSync(f, 'utf8')).app.map((x) => `<script src="${x}"></script>`).join('')}`; };
(async () => {
  let old = {}; if (fs.existsSync(OUT)) { const w = { App: {} }; new Function('window', fs.readFileSync(OUT, 'utf8'))(w); old = w.App.CHU_CU || {}; }
  const br = await chromium.launch(), now = await dump(br, ROOT), map = {};
  Object.keys(old).forEach((k) => { map[k] = Object.assign({}, old[k]); });
  const olds = [];
  for (const ref of refs) { const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'chucu-')); execSync(`git archive ${ref} src | tar -x -C ${dir}`, { cwd: ROOT }); fs.writeFileSync(path.join(dir, 'dev.html'), dungDev(dir)); olds.push(await dump(br, dir)); fs.rmSync(dir, { recursive: true, force: true }); }
  await br.close();
  let n = 0;
  olds.forEach((o) => Object.keys(o).forEach((k) => { const out = []; pairs(o[k], now[k], out); if (!out.length) return; const m = map[k] = map[k] || {}, h = {}; out.forEach(([a, b]) => { const x = hash(a); if (h[x] !== undefined && h[x] !== b) h[x] = null; else if (h[x] !== null) h[x] = b; }); /* một câu cũ thành hai câu mới khác nhau thì bỏ, không đoán */ Object.keys(h).forEach((x) => { if (h[x] === null) delete m[x]; else { m[x] = hash(h[x]); n++; } }); }));
  /* Quay lại câu từng dùng: câu đang là mặc định thì không được đổi sang câu khác */
  olds.forEach((o) => Object.keys(o).forEach((k) => { const out = []; pairs(o[k], now[k], out); out.forEach(([, b]) => { if (map[k]) delete map[k][hash(b)]; }); }));
  /* Đổi nhiều đợt: câu cũ → câu giữa → câu mới */
  Object.values(map).forEach((m) => Object.keys(m).forEach((x) => { let v = m[x], i = 0; while (m[v] && i++ < 20) v = m[v]; if (v === x) delete m[x]; else m[x] = v; }));
  fs.writeFileSync(OUT, '/* FILE SINH RA (scripts/chu-cu.js): mã câu mặc định cũ → mã câu mặc định mới, theo khóa nội dung. content.js dùng để bản nháp, bản đã xuất bản còn đúng câu cũ thì lấy câu mới; câu đã tự sửa giữ nguyên */\nwindow.App.CHU_CU = ' + JSON.stringify(map).replace(/\},"/g, '},\n"') + ';\n');
  console.log('Đã ghi', n, 'cặp vào src/js/data/chu-cu.js,', Math.round(fs.statSync(OUT).size / 1024), 'KB');
})().catch((e) => { console.error(e); process.exit(1); });
