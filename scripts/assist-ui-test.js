/* Trợ lý bé: máy chủ hoi.gs (chạy THẬT trong Node, giả Sheet) + khung chat (máy tính, iPhone; khách, học viên). Không gọi máy chủ thật.
   python3 scripts/may-chu.py & node scripts/assist-ui-test.js   (SHOT=/tmp/x để lưu ảnh; ~40 giây) */
const { chromium, devices } = require('./chu-thuong.js'), fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const BASE = (process.env.BASE || 'http://localhost:8765/').replace(/\/?$/, '/'), SHOT = process.env.SHOT, KEY = 'mat-khau-thu-1234';
let bad = 0; const check = (ok, t, x) => { if (!ok) bad++; console.log((ok ? '  ok   ' : '  LỖI  ') + t + (ok || x === undefined ? '' : ' ' + JSON.stringify(x))); };

const props = { MENTOR_KEY: KEY }, cache = {}, sheets = {};
const mkSheet = () => { const rows = []; return { rows, appendRow: (r) => rows.push(r.slice()), setFrozenRows() {}, hideColumns() {}, getLastRow: () => rows.length, deleteRow: (i) => rows.splice(i - 1, 1), deleteRows: (i, n) => rows.splice(i - 1, n), getMaxRows: () => 5000,
  getRange(a, c, nr, nc) { if (typeof a === 'string') return { createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex((r) => String(r[0]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) };
    return { getValues: () => rows.slice(a - 1, a - 1 + nr).map((r) => r.slice(c - 1, c - 1 + nc)), setValues: (v) => v.forEach((r, i) => { rows[a - 1 + i] = r.slice(); }) }; } }; };
const sb = { PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: (k) => { delete props[k]; } }) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) }, LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
  SpreadsheetApp: { flush() {}, getActiveSpreadsheet: () => ({ getName: () => 'Test', getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet()) }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
  Utilities: { Charset: { UTF_8: 1 }, DigestAlgorithm: { SHA_256: 1 }, sleep() {}, getUuid: () => crypto.randomUUID(), formatDate: (d) => new Date(d).toISOString(), computeDigest: (a, v) => [...crypto.createHash('sha256').update(v).digest()].map((b) => (b > 127 ? b - 256 : b)) }, UrlFetchApp: { fetch() { throw new Error('không gọi mạng'); } } };
vm.createContext(sb); ['mentor.gs', 'afi.gs', 'hoi.gs'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script', f), 'utf8'), sb));
const gas = (p) => { try { const cam = require('./ten-cam.js')(p); if (cam) throw new Error('Google từ chối tên trường ' + cam); return JSON.parse(sb.mentorRoute({ parameter: p }).s); } catch (e) { return { ok: false, error: String(e.message) }; } };
const add = (o) => gas({ action: 'mentor_hoi_add', o: JSON.stringify(o) });

const rules = () => {
  check(gas({ action: 'mentor_hoi_list' }).error === 'key' && gas({ action: 'mentor_hoi_del', id: 'a' }).error === 'key', 'không có mật khẩu thì không xem, không xóa được câu hỏi');
  check(!add({ id: 'a1' }).ok && !gas({ action: 'mentor_hoi_add', o: '{hỏng' }).ok, 'câu trống, dữ liệu hỏng thì từ chối');
  add({ id: 'a1', q: '=HYPERLINK("x") có học bổng không', why: 'khong', who: 'Khách', page: 'Trang chủ' }); add({ id: 'a2', q: '=hyperlink("x") có học bổng không', why: 'khong' });
  let L = gas({ action: 'mentor_hoi_list', key: KEY }).list; check(L.length === 1 && L[0].n === 2, 'cùng một câu thì cộng số lần, không thêm dòng', L);
  check(!/^=/.test(String(sheets['Tro ly chua biet'].rows[1][2])), 'câu giống công thức không chạy trong Sheet');
  for (let i = 0; i < 60; i++) add({ id: 'b' + i, q: 'câu ' + i }); L = gas({ action: 'mentor_hoi_list', key: KEY }).list; check(L.length <= 31, 'gửi dồn trong một phút thì chỉ nhận 30 câu', L.length);
  gas({ action: 'mentor_hoi_del', key: KEY, id: 'a1' }); check(!gas({ action: 'mentor_hoi_list', key: KEY }).list.some((x) => x.id === 'a1'), 'xóa được câu đã xử lý');
};

const chat = async (b, name, opt, guest) => {
  const c = await b.newContext(opt), p = await c.newPage(); p.setDefaultTimeout(6000); const T = `${name}, ${guest ? 'khách' : 'học viên'}: `, sent = [];
  p.on('pageerror', (e) => check(false, T + 'lỗi trang ' + e.message)); await p.route(/script\.google/, (r) => { sent.push(r.request().url() + (r.request().postData() || '')); return r.fulfill({ json: { ok: true, list: [] }, headers: { 'access-control-allow-origin': '*' } }); });
  if (guest) await c.addInitScript(() => sessionStorage.setItem('itts-login', ''));
  const shot = async (n) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.waitForTimeout(350); await p.screenshot({ path: `${SHOT}/${opt.isMobile ? 'dt' : 'mt'}-${guest ? 'khach' : 'hv'}-${n}.png` }); } };
  const ask = async (q) => { await p.fill('.as-form textarea', q); await p.press('.as-form textarea', 'Enter'); await p.waitForFunction((q) => { const m = [...document.querySelectorAll('.as-log > .as-m')], i = m.map((x) => x.classList.contains('as-me') && x.textContent.trim() === q).lastIndexOf(true); return i >= 0 && m[i + 1] && !m[i + 1].classList.contains('as-wait'); }, q); await p.waitForTimeout(150); return p.evaluate(() => [...document.querySelectorAll('.as-log .as-m:not(.as-me)')].pop().innerText); };
  await p.goto(BASE + 'dev.html#/', { timeout: 40000 }); await p.waitForSelector('.tutor-cam', { state: 'attached' }); await p.waitForTimeout(500);
  /* Khách bấm bé; học viên đã đăng nhập mở từ Liên hệ trung tâm › Hỏi bé (bé ẩn, docs/10 mục 73) */
  const moBe = async () => { if (guest) return p.locator('.tutor-cam:visible, .gx-stbe:visible').first().click(); await p.locator('.topbar [data-hub=help]').click(); await p.click('.dlg-hub [data-dlg=be]'); };
  await moBe(); await p.waitForSelector('.as-box'); check(await p.locator('.as-chip').count() >= 3, T + (guest ? 'bấm bé' : 'Liên hệ trung tâm › Hỏi bé') + ' mở khung chat, có câu gợi ý'); await shot('1-mo');
  const box = await p.evaluate(async () => { await Promise.all(document.querySelector('.as-box').getAnimations().map((a) => a.finished)); /* đo khi hiệu ứng mở đã xong */ const r = document.querySelector('.as-box').getBoundingClientRect(), f = document.querySelector('.as-foot').getBoundingClientRect(); return { l: r.left >= 0, r: r.right <= innerWidth + .5, b: f.bottom <= innerHeight + .5, w: document.documentElement.scrollWidth <= innerWidth }; });
  check(Object.values(box).every(Boolean), T + 'khung chat nằm gọn trong màn hình', box);
  await p.click('.as-chip >> nth=0'); await p.waitForTimeout(700); check(await p.locator('.as-me').count() === 1 && await p.locator('.as-log > .as-m').count() >= 3, T + 'bấm câu gợi ý có câu trả lời');
  let a = await ask('vstep 3 thang bao nhiu tien'); check(/\d{1,3}(\.\d{3})+/.test(a), T + 'hỏi giá trả lời đúng con số', a.slice(0, 160)); await shot('2-gia');
  a = await ask('trung tâm có dạy tiếng Hàn không'); check(!/\d{3}\.\d{3}/.test(a) && await p.locator('.as-log [data-as=zalo], .as-log .as-chip').count() > 0, T + 'câu không biết thì chuyển người hoặc đưa lựa chọn, không đoán', a.slice(0, 160)); await shot('3-khong-biet');
  if (!guest) { a = await ask('goi cua minh con han toi khi nao'); check(/\d{1,2}\/\d{1,2}|chưa/.test(a), T + 'hỏi hạn gói trả lời theo tài khoản', a.slice(0, 160)); await shot('4-han-goi'); }
  a = await ask('số mình 0912345678 gọi lại tư vấn cho mình với'); check(!JSON.stringify([await p.evaluate(() => localStorage.getItem('itts-as-miss')), sent]).includes('0912345678'), T + 'không lưu, không gửi số điện thoại');
  await p.click('.as-foot [data-as=zalo]'); await p.waitForTimeout(400); const z = await p.evaluate(() => { const d = [...document.querySelectorAll('.dlg')].pop(); return d ? d.innerText + [...d.querySelectorAll('textarea')].map((t) => t.value).join(' ') : ''; }); check(/Zalo/.test(z) && /gọi lại/.test(z), T + 'nút Nhắn tư vấn viên mở khung Zalo kèm câu vừa hỏi', z.slice(0, 200)); await shot('5-zalo');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); if (!await p.locator('.as-box').count()) await moBe(); await p.waitForSelector('.as-box'); check(await p.locator('.as-me').count() >= 3, T + 'mở lại vẫn còn đoạn chat'); await p.click('.as-ic[data-as=x]'); check(!await p.locator('.as-box').count(), T + 'đóng được');
  await c.close();
};

(async () => {
  rules(); const b = await chromium.launch(), pc = { viewport: { width: 1366, height: 768 }, deviceScaleFactor: SHOT ? 2 : 1 }, mb = { ...devices['iPhone 13'] }; delete mb.defaultBrowserType;
  const run = (...a) => chat(b, ...a).catch((e) => check(false, a[0] + (a[2] ? ' khách' : ' học viên') + ' dừng giữa chừng: ' + e.message.split('\n')[0]));
  await Promise.all([run('máy tính', pc, 0), run('máy tính', pc, 1)]); await Promise.all([run('iPhone', mb, 0), run('iPhone', mb, 1)]);
  await b.close(); console.log(bad ? `CÒN ${bad} LỖI` : 'Đạt hết'); process.exit(bad ? 1 : 0);
})();
