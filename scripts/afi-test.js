/* Bộ kiểm luồng [afi] tài trợ thành viên (docs/luong/afi.md). Máy chủ = mentor.gs + afi.gs THẬT chạy trong Node (vm, giả Sheet, PropertiesService...).
   Phần 1 gọi thẳng máy chủ để soát luật (trần, trùng số, hạn, thu hồi, số máy, quyền). Phần 2 mở trình duyệt đi đủ ba vai: quản trị, trưởng nhóm, thành viên.
   KHÔNG gọi máy chủ thật: script.google.com bị chặn ở đây. Chạy: python3 -m http.server 8765 & node scripts/afi-test.js
   (chỉ phần 1: CHI_MAY_CHU=1). Biến môi trường: ORIGIN, SHOT=thư mục lưu ảnh. */
const fs = require('fs'), vm = require('vm'), crypto = require('crypto'), path = require('path');
const ORIGIN = process.env.ORIGIN || 'http://localhost:8765/', SHOT = process.env.SHOT || '', KEY = 'test-key-123';
let fails = 0; const check = (ok, name, info) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (!ok && info !== undefined ? '  ·  ' + JSON.stringify(info).slice(0, 400) : '')); };

/* ---------- Máy chủ ---------- */
const props = { MENTOR_KEY: KEY }, cache = {}, sheets = {};
const mkSheet = (name) => { const rows = []; return { rows, name, appendRow: (r) => rows.push(r.slice()), setFrozenRows() {}, hideColumns() {}, getLastRow: () => rows.length, deleteRow: (i) => rows.splice(i - 1, 1), max: 40, getMaxRows() { return this.max; }, insertRowsAfter(a, n) { this.max += n; },
  getRange(a, c, nr, nc) { if (typeof a === 'string') return { createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex((r) => String(r[0]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) };
    return { getValues: () => rows.slice(a - 1, a - 1 + nr).map((r) => r.slice(c - 1, c - 1 + nc)), setValues: (v) => { if (a - 1 + nr > sheets[name].max) throw new Error('hết dòng lưới'); if (v.length !== nr || v.some((r) => r.length !== nc)) throw new Error('setValues sai cỡ'); v.forEach((r, i) => { rows[a - 1 + i] = r.slice(); }); } }; } }; };
let NOW = 0, flushes = 0; class D2 extends Date { constructor(...a) { if (a.length) super(...a); else super(D2.now()); } static now() { return Date.now() + NOW; } }
const sb = { Date: D2, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: (k) => { delete props[k]; } }) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) },
  LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
  SpreadsheetApp: { flush() { flushes++; }, getActiveSpreadsheet: () => ({ getName: () => 'Test', getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet(n)) }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
  Utilities: { Charset: { UTF_8: 1 }, DigestAlgorithm: { SHA_256: 1 }, sleep() {}, getUuid: () => crypto.randomUUID(), formatDate: (d) => new Date(d).toISOString(),
    computeDigest: (a, v) => [...crypto.createHash('sha256').update(v).digest()].map((b) => (b > 127 ? b - 256 : b)) }, UrlFetchApp: { fetch() { throw new Error('không gọi mạng'); } } };
vm.createContext(sb); ['mentor.gs', 'afi.gs'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script', f), 'utf8'), sb));
const gas = (p) => { try { return sb.mentorRoute({ parameter: p }).s; } catch (e) { return JSON.stringify({ ok: false, error: String(e.message) }); } };
const api = (act, p) => { const o = { action: 'mentor_afi_' + act }; Object.keys(p || {}).forEach((k) => { o[k] = typeof p[k] === 'object' ? JSON.stringify(p[k]) : String(p[k]); }); return JSON.parse(gas(o)); };
const adm = (act, p) => api(act, Object.assign({ key: KEY }, p)), dev = (n) => String(n).repeat(32).slice(0, 32), DAY = 864e5;
const wipe = () => { Object.keys(sheets).forEach((k) => delete sheets[k]); NOW = 0; };

const rules = () => {
  check(api('ping').afi === 1, 'ping');
  check(api('admin', { key: 'sai-mat-khau' }).error === 'key' && api('admin').error === 'key', 'sai hoặc thiếu mật khẩu thì không xem được');
  check(adm('prog', { v: { name: 'X', cids: ['vstep-b1'] } }).error.includes('tên') && adm('prog', { v: { name: 'Thiếu khóa', cids: [] } }).error.includes('khóa'), 'chương trình thiếu tên, thiếu khóa thì báo');
  let A = adm('prog', { v: { name: 'Miễn phí', pct: 100, cids: ['vstep-b1', 'vstep-b2'], pick: 'one', months: 6, codeDays: 10, devs: 2, cap: 3, on: true } }); const P = A.progs[0].id;
  check(A.ok && A.progs[0].pick === 'one' && A.progs[0].used === 0, 'tạo chương trình', A);
  A = adm('prog', { v: { name: 'Giảm nửa', pct: 50, cids: ['aptis-b1'], months: 3, codeDays: 0, devs: 1, on: true } }); const P2 = A.progs[1].id;
  A = adm('prog', { v: { name: 'Vượt mức', pct: 999, cids: ['a'], months: 999 } }); check(A.progs[2].pct === 100 && A.progs[2].months === 36, 'mức giảm, số tháng ngoài khoảng bị kẹp lại');
  A = adm('progdel', { id: A.progs[2].id }); check(A.ok && A.progs.length === 2, 'xóa chương trình chưa cấp suất');
  A = adm('lead', { v: { club: 'CLB A', name: 'Lan', caps: { [P]: 2, [P2]: 5 }, on: true } }); const T = A.tok, L = A.id;
  check(/^TN-\w{4}-\w{4}-\w{4}$/.test(T) && !JSON.stringify(A.leads).includes('"h"') && !JSON.stringify(sheets).includes(T), 'mã trưởng nhóm chỉ trả một lần, máy chủ chỉ giữ bản băm');
  const T2 = adm('lead', { v: { club: 'CLB B', name: 'Huy', caps: { [P]: 5 }, on: true } }).tok;
  const me = api('me', { tok: T.toLowerCase() }); check(me.ok && me.progs.length === 2 && me.progs[0].left === 2, 'trưởng nhóm đăng nhập, thấy số suất còn', me);
  check(api('me', { tok: 'TN-AAAA-AAAA-AAAA' }).error === 'tok' && api('prog', { key: T, v: {} }).error === 'key', 'mã sai không vào được, trưởng nhóm không làm được việc của quản trị');
  let g = api('give', { tok: T, prog: P, list: [{ n: 'An', ph: '0901 234 567' }, { n: 'An', ph: '+84901234567' }, { n: '', ph: '0901234568' }, { n: 'Bi', ph: '123' }] });
  check(g.ok && g.added.length === 1 && g.bad.length === 3, 'cấp suất: bỏ dòng trùng số, thiếu tên, sai số', g);
  check(/còn 1 suất/.test(api('give', { tok: T, prog: P, list: [{ n: 'Cu', ph: '0901234561' }, { n: 'Du', ph: '0901234562' }] }).error), 'vượt trần thì không cấp dòng nào');
  api('give', { tok: T, prog: P, list: [{ n: 'Cúc', ph: '0901234561' }] });
  check(/hết/.test(api('give', { tok: T, prog: P, list: [{ n: 'Du', ph: '0901234562' }] }).error), 'hết trần thì dừng');
  check(api('me', { tok: T2 }).progs[0].left === 1, 'tổng suất của chương trình chặn cả nhóm khác');
  check(/ở chương trình/.test(api('give', { tok: T2, prog: P, list: [{ n: 'Ân', ph: '0901234567' }] }).bad[0].why), 'một số chỉ có một suất mỗi chương trình, kể cả khác nhóm');
  g = api('me', { tok: T }); const an = g.grants.find((x) => x.n === 'An'), cuc = g.grants.find((x) => x.n === 'Cúc');
  check(api('drop', { tok: T2, id: an.id }).error, 'trưởng nhóm khác không thu hồi được');
  check(api('drop', { tok: T, id: cuc.id }).progs[0].left === 1, 'thu hồi suất chưa dùng thì trả lại trần');
  let k = api('look', { code: 'tv-' + an.c.toLowerCase() }); check(k.ok && k.g.tail === '567' && !JSON.stringify(k).includes('0901234567') && !JSON.stringify(k).includes('An"'), 'mở mã không lộ họ tên, số điện thoại', k);
  check(api('look', { code: 'TV-AAAAAAAA' }).error === 'code' && api('act', { code: an.c, phone: '0901234567', cid: 'vstep-b1' }).error === 'dev', 'mã lạ, thiếu mã máy');
  check(api('act', { code: an.c, phone: '0900000000', cid: 'vstep-b1', dev: dev('a') }).error === 'phone', 'sai số điện thoại thì không kích hoạt');
  check(api('act', { code: an.c, phone: '0901234567', cid: 'toeic-450', dev: dev('a') }).error === 'cid', 'chọn khóa ngoài danh sách thì không được');
  k = api('act', { code: an.c, phone: '84901234567', cid: 'vstep-b2', dev: dev('a') }); check(k.ok && k.g.st === 'act' && k.g.got[0] === 'vstep-b2', 'kích hoạt', k);
  k = api('act', { code: an.c, phone: '0901234567', cid: 'vstep-b1', dev: dev('b') }); check(k.ok && k.g.got[0] === 'vstep-b2', 'máy thứ hai vẫn là khóa đã chọn');
  check(api('act', { code: an.c, phone: '0901234567', dev: dev('c') }).error === 'devs', 'quá số máy');
  adm('resetdev', { id: an.id }); check(api('act', { code: an.c, phone: '0901234567', dev: dev('c') }).ok, 'quản trị mở lại số máy'); check(api('check', { codes: an.c, dev: dev('a') }).st[an.c] === 'moved', 'mở máy mới thì máy cũ bị đóng');
  check(/quản trị/.test(api('drop', { tok: T, id: an.id }).error), 'đã kích hoạt thì trưởng nhóm không thu hồi được');
  const old = adm('admin').progs[0]; adm('prog', { v: Object.assign({}, old, { pct: 10, months: 1, on: false }) });
  k = api('look', { code: an.c }); check(k.g.pct === 100 && k.g.months === 6, 'sửa chương trình không đổi suất đã cấp');
  check(/tạm dừng/.test(api('give', { tok: T, prog: P, list: [{ n: 'Du', ph: '0901234562' }] }).error), 'chương trình tạm dừng thì không cấp mới'); adm('prog', { v: old });
  check(adm('progdel', { id: P }).error && adm('leaddel', { id: L }).error, 'đã cấp suất thì không xóa chương trình, trưởng nhóm');
  g = api('give', { tok: T, prog: P, list: [{ n: 'Du', ph: '0901234562' }] }); const du = g.grants[0]; NOW = 11 * DAY;
  check(api('act', { code: du.c, phone: '0901234562', cid: 'vstep-b1', dev: dev('d') }).error === 'exp' && api('me', { tok: T }).progs[0].left === 1, 'quá hạn mã: không dùng được, trả lại trần'); NOW = 0;
  adm('revoke', { id: an.id }); check(api('check', { codes: an.c, dev: dev('c') }).st[an.c] === 'off' && !api('check', { codes: an.c, dev: dev('z') }).st[an.c], 'thu hồi suất đang học: app hỏi thì biết, máy lạ hỏi thì không');
  g = api('give', { tok: T, prog: P2, list: [{ n: 'Nửa', ph: '0901234563' }] }); const nu = g.grants[0]; k = api('act', { code: nu.c, phone: '0901234563', dev: dev('e') });
  check(k.g.st === 'claim' && api('paid', { code: nu.c, dev: dev('f') }).error === 'dev', 'dưới 100%: chờ thanh toán, máy lạ không báo đã trả được'); k = api('paid', { code: nu.c, dev: dev('e'), ord: 'IT1' }); check(k.g.st === 'act' && k.g.start > 0, 'báo đã thanh toán thì mở');
  g = api('give', { tok: T, prog: P2, list: [{ n: 'Trễ', ph: '0901234564' }] }); check(g.grants[0].one === false && !/^TV/.test(g.grants[0].c), 'suất một khóa không ghi là tự chọn');
  { const m = Array.from({ length: 50 }, (x, i) => ({ n: 'Người ' + i, ph: '09' + String(70000000 + i) })); const v = adm('admin').leads[0]; adm('lead', { v: Object.assign({}, v, { caps: Object.assign({}, v.caps, { [P2]: 60 }) }) }); const z = api('give', { tok: T, prog: P2, list: m }); check(z.ok && z.added.length === 50, 'cấp 50 người, Sheet hết dòng thì tự thêm dòng', z.error); const o = adm('leadoff', { id: L }); check(o.hit >= 51 && o.grants.find((x) => x.id === nu.id).st === 'act' && !o.grants.some((x) => x.l === L && x.st === 'new'), 'thu hồi một lượt suất chưa dùng, giữ suất đã kích hoạt', o.hit); }
  { const R = sheets['Tai tro suat'].rows, i = R.length - 1, c = R[i].length - 1, v = R[i][c]; R[i][c] = 'hỏng'; check(/không đọc được/.test(api('give', { tok: T, prog: P2, list: [{ n: 'Xx', ph: '0901234569' }] }).error) && adm('admin').bad === 1, 'dòng Sheet bị sửa hỏng thì ngừng cấp'); R[i][c] = v; }
  check(flushes > 10, 'ghi xong Sheet rồi mới nhả khóa');
  const l0 = adm('admin').leads[0]; adm('lead', { v: Object.assign({}, l0, { on: false }) }); check(api('me', { tok: T }).error === 'locked' && api('look', { code: nu.c }).ok, 'tạm khóa trưởng nhóm, suất đã cấp vẫn dùng');
  adm('lead', { v: Object.assign({}, l0, { on: true, until: '2020-01-01' }) }); check(api('me', { tok: T }).error === 'ended', 'hết hạn quyền cấp');
  adm('lead', { v: Object.assign({}, l0, { on: true, until: '' }) }); const n = adm('leadtok', { id: L }); check(api('me', { tok: T }).error === 'tok' && api('me', { tok: n.tok }).ok, 'tạo mã mới thì mã cũ hết dùng');
  check(adm('admin').grants.length === adm('admin').total && Object.keys(sheets).length >= 3, 'quản trị thấy đủ suất');
};

/* ---------- Ba vai trên trình duyệt ---------- */
const ui = async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch(), errs = []; let down = false;
  const ctx = async (w, who) => { const c = await b.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: w < 600 ? 2 : 1, isMobile: w < 600, hasTouch: w < 600 });
    await c.route(/script\.google\.com|googleusercontent/, async (r) => { if (down) return r.abort(); await new Promise((ok) => setTimeout(ok, 120)); r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: gas(Object.fromEntries(new URLSearchParams(r.request().postData() || new URL(r.request().url()).search))) }); });
    await c.addInitScript((who) => { try { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', who); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { window.__clip = t; return Promise.resolve(); } } }); } catch (e) { /* bỏ qua */ } }, who);
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.setDefaultTimeout(9000); return p; };
  let SN = 0; const shot = async (p, n) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.waitForTimeout(400); await p.screenshot({ path: path.join(SHOT, String(++SN).padStart(2, '0') + '-' + n + '.png'), fullPage: true }); } };
  const wide = async (p, n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); check(o <= 1, n + ': không tràn ngang', o); };
  const has = (p, t) => p.locator('body').innerText().then((x) => x.includes(t));
  const wait = (p, t) => p.waitForFunction((t) => document.body.innerText.toLowerCase().includes(t.toLowerCase()), t).then(() => true, () => false);

  /* Quản trị */
  const a = await ctx(1366, 'admin'); await a.goto(ORIGIN + 'admin.html#/tai-tro');
  check(await wait(a, 'Nhập mật khẩu Mentor'), 'admin: hỏi mật khẩu máy chủ'); await shot(a, 'admin-mat-khau');
  await a.fill('#afa-key', 'sai'); await a.click('[data-afaform=key] .pri'); check(await wait(a, 'Mật khẩu chưa đúng'), 'admin: báo sai mật khẩu');
  await a.fill('#afa-key', KEY); await a.click('[data-afaform=key] .pri'); check(await wait(a, 'Tạo chương trình'), 'admin: trang trống chỉ hai bước đầu'); await shot(a, 'admin-trong');
  await a.goto(ORIGIN + 'admin.html#/tai-tro-chuong-trinh'); await a.click('[data-afa=addprog]'); await a.click('[data-afaform=prog] .pri'); check(await wait(a, 'Đặt tên cho chương trình'), 'admin: thiếu tên thì báo');
  await a.fill('#afp-name', 'Tài trợ CLB tiếng Anh'); await a.check('[data-afic="vstep-b1"]'); await shot(a, 'admin-chuong-trinh-moi'); await wide(a, 'admin chương trình'); await a.click('[data-afaform=prog] .pri'); check(await wait(a, 'Tài trợ toàn bộ'), 'admin: lưu chương trình 100%');
  await a.click('[data-afa=addprog]'); await a.fill('#afp-name', 'Giảm một nửa'); await a.fill('#afp-pct', '50'); await a.fill('#afp-mo', '3'); await a.check('[data-afic="vstep-b2"]'); const pl = await a.locator('#afp-price').innerText(); check(/Thành viên trả/.test(pl), 'admin: hiện số tiền còn phải trả', pl); await a.click('[data-afaform=prog] .pri'); await wait(a, 'Tài trợ 50%'); await shot(a, 'admin-chuong-trinh');
  await a.goto(ORIGIN + 'admin.html#/tai-tro-truong-nhom'); await a.click('[data-afa=addlead]'); await a.fill('#afl-club', 'CLB Tiếng Anh Đại học A'); await a.fill('#afl-name', 'Lê Minh Lan'); const caps = a.locator('[data-aficap]'); await caps.nth(0).fill('3'); await caps.nth(1).fill('2'); await shot(a, 'admin-truong-nhom-moi'); await a.click('[data-afaform=lead] .pri');
  check(await wait(a, 'Mã chỉ hiện một lần'), 'admin: tạo trưởng nhóm, hiện mã một lần'); const TOK = (await a.locator('.afa-tok').innerText()).trim(); await a.click('[data-afa=copytok]'); const lm = await a.evaluate(() => window.__clip); check(lm.includes(TOK) && lm.includes('/#/thanh-vien-dac-biet/truong-nhom'), 'admin: lời nhắn có link và mã', lm); await shot(a, 'admin-truong-nhom');

  /* Trưởng nhóm (điện thoại) */
  const t = await ctx(390, ''); await t.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/truong-nhom'); check(await wait(t, 'Mã trưởng nhóm'), 'trưởng nhóm: màn nhập mã'); await shot(t, 'dt-truong-nhom-dang-nhap');
  await t.fill('#afi-tok', 'TN-AAAA-AAAA-AAAA'); await t.click('[data-afiform=tok] button'); check(await wait(t, 'chưa đúng'), 'trưởng nhóm: mã sai');
  await t.fill('#afi-tok', TOK); await t.click('[data-afiform=tok] button'); check(await wait(t, 'suất còn lại'), 'trưởng nhóm: vào trang'); await shot(t, 'dt-truong-nhom-trong');
  await t.click('[data-afihow=many]'); await t.fill('#afi-b', '1. Nguyễn Văn An, 0901234567\nTrần Thị Bình\t0912 345 678\nThiếu số'); await t.click('.afi-go'); check(await wait(t, 'Đã cấp 2 suất') && await has(t, '1 dòng chưa cấp'), 'trưởng nhóm: cấp hai người, báo dòng sai'); await wide(t, 'trưởng nhóm điện thoại'); await shot(t, 'dt-truong-nhom-da-cap');
  await wait(t, 'để tự tách ra gửi'); await t.click('[data-afi=copyall]'); let ms = await t.evaluate(() => window.__clip); check(/Chào An/.test(ms) && /Chào Bình/.test(ms) && !/[{}]/.test(ms), 'trưởng nhóm: chép lời nhắn', ms);
  const C1 = ms.match(/Chào An[\s\S]*?Mã của bạn: (TV-\w{8})/)[1], C2 = ms.match(/Chào Bình[\s\S]*?Mã của bạn: (TV-\w{8})/)[1];
  await t.click('[data-afi=closeres]'); await t.click('.afi-prog >> nth=1'); await t.click('[data-afihow=one]'); await t.fill('#afi-n', 'Phạm Chi'); await t.fill('#afi-p', '0933333333'); await t.click('.afi-go'); await wait(t, 'Đã cấp 1 suất'); await t.click('[data-afi=copyall]'); ms = await t.evaluate(() => window.__clip); const C3 = ms.match(/TV-\w{8}/)[0];
  await t.reload(); check(await wait(t, 'Thành viên đã cấp'), 'trưởng nhóm: tải lại vẫn ở trong trang');
  const t2 = await ctx(1366, ''); await t2.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/truong-nhom'); await t2.fill('#afi-tok', TOK); await t2.click('[data-afiform=tok] button'); await wait(t2, 'suất còn lại'); await shot(t2, 'mt-truong-nhom'); await wide(t2, 'trưởng nhóm máy tính');

  /* Thành viên 100%: khách, tạo tài khoản, kích hoạt */
  const m = await ctx(390, ''); await m.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet'); await m.waitForSelector('#afi-code'); await shot(m, 'dt-nhap-ma'); await m.fill('#afi-code', 'tv 123'); await m.click('[data-afiform=code] button'); check(await wait(m, '8 ký tự'), 'thành viên: mã ngắn'); await m.fill('#afi-code', 'TV-AAAAAAAA'); await m.click('[data-afiform=code] button'); check(await wait(m, 'Không tìm thấy mã'), 'thành viên: mã lạ');
  await m.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C1); check(await wait(m, 'tài trợ cho bạn'), 'thành viên: mở link'); await shot(m, 'dt-khach-mo-link'); await wide(m, 'thành viên điện thoại');
  await m.click('[data-login=afi]'); await m.fill('#lg-n', 'Nguyễn Văn An'); await m.fill('#lg-ph', '0901234567'); await m.fill('#lg-pw', 'matkhau1'); await shot(m, 'dt-tao-tai-khoan'); await Promise.all([m.waitForNavigation(), m.click('.lg-form button:not([type=button])')]);
  check(await wait(m, 'Kích hoạt khóa học'), 'thành viên: tạo tài khoản xong quay lại đúng suất'); check((await m.inputValue('#afi-ph')) === '0901234567', 'thành viên: điền sẵn số của tài khoản'); await shot(m, 'dt-truoc-kich-hoat');
  await m.fill('#afi-ph', '0999999999'); await m.click('[data-afiform=act] button'); check(await wait(m, 'chưa khớp'), 'thành viên: sai số thì báo'); await m.fill('#afi-ph', '0901234567'); await m.click('[data-afiform=act] button'); check(await wait(m, 'Khóa học đã mở'), 'thành viên: kích hoạt xong'); await shot(m, 'dt-da-kich-hoat');
  const own = await m.evaluate(() => { const s = App.store.get(); return { o: s.ownedCourses, it: App.account().items.map((i) => [i.cid, i.left > 0, i.months]), od: s.orders.length, tot: s.orders[0].total }; }); check(own.o.includes('vstep-b1') && own.it.length === 1 && own.it[0][1] && own.tot === 0, 'thành viên: chỉ khóa được tài trợ mở', own);
  await m.click('text=Vào học'); await m.waitForTimeout(700); check(/khoa-hoc\/vstep-b1/.test(m.url()), 'thành viên: vào khóa', m.url());
  await m.goto(ORIGIN + 'index.html#/ho-so'); await m.waitForTimeout(500); await shot(m, 'dt-ho-so'); await m.reload(); check(await m.evaluate(() => App.account().items.length === 1), 'thành viên: tải lại không cộng thêm');

  /* Học viên đang có tài khoản, máy tính */
  const d = await ctx(1366, 'demo'); await d.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C2); await wait(d, 'Kích hoạt khóa học'); await shot(d, 'mt-suat'); const e0 = await d.evaluate(() => { const i = App.account().items.find((x) => x.cid === 'vstep-b1'); return i ? +i.end : 0; }); await d.fill('#afi-ph', '0912345678'); await d.click('[data-afiform=act] button'); await wait(d, 'Khóa học đã mở'); await shot(d, 'mt-da-kich-hoat'); const e1 = await d.evaluate(() => +App.account().items.find((x) => x.cid === 'vstep-b1').end); check(e1 > e0 + 150 * DAY || !e0, 'đang có khóa thì cộng thêm tháng', [e0, e1]);

  /* Dưới 100%: qua thanh toán */
  const h = await ctx(390, ''); await h.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C3); await wait(h, '50%'); await h.click('[data-login=afi]'); await h.fill('#lg-n', 'Phạm Chi'); await h.fill('#lg-ph', '0933333333'); await h.fill('#lg-pw', 'matkhau1'); await Promise.all([h.waitForNavigation(), h.click('.lg-form button:not([type=button])')]);
  await wait(h, 'Nhận mức tài trợ'); await h.click('[data-afiform=act] button'); check(await wait(h, 'Thanh toán phần còn lại'), 'giảm 50%: nhận mức tài trợ'); await shot(h, 'dt-50-cho-thanh-toan');
  check(await h.evaluate(() => !(App.store.get().ownedCourses || []).includes('vstep-b2')), 'giảm 50%: chưa trả thì chưa mở'); await h.click('[data-afi=pay]'); await h.waitForTimeout(700); await shot(h, 'dt-50-thanh-toan'); await wide(h, 'thanh toán');
  const co = await h.locator('body').innerText(); check(/Thành viên đặc biệt 3 tháng/.test(co), 'giảm 50%: trang thanh toán có gói tài trợ'); check(/^[\s\S]*Tổng\s*123\.000đ/.test(co), 'giảm 50%: đơn tính đúng mức còn lại', co.slice(-500));
  down = true; await payFlow(h); check(await h.evaluate(() => (App.store.get().ownedCourses || []).includes('vstep-b2')), 'giảm 50%: trả xong thì mở'); await h.waitForTimeout(600); await shot(h, 'dt-50-xong'); check(api('look', { code: C3 }).g.st === 'claim', 'mất mạng lúc trả tiền: máy chủ chưa biết'); down = false; await h.evaluate(() => App.afi.sync()); await h.waitForTimeout(600); check(api('look', { code: C3 }).g.st === 'act', 'giảm 50%: máy chủ ghi đã thanh toán');

  /* Quản trị: danh sách, thu hồi, app đóng khóa */
  await a.goto(ORIGIN + 'admin.html#/tai-tro'); await a.reload(); check(await wait(a, 'Nguyễn Văn An'), 'admin: thấy suất đã cấp'); await shot(a, 'admin-suat'); await wide(a, 'admin suất');
  await a.fill('#afa-q', 'Phạm'); check((await a.locator('#afa-tb tbody tr').count()) === 1, 'admin: tìm'); await a.fill('#afa-q', 'Nguyễn Văn An'); await a.click('[data-afa=revoke]'); await a.click('.dlg .b-r, .dlg .pri, .dlg [data-dlg=ok]'); await a.waitForTimeout(700); check(api('look', { code: C1 }).g.st === 'off', 'admin: thu hồi suất');
  await m.evaluate(() => App.afi.sync(true)); check(await m.evaluate(() => !App.account().items.some((i) => i.cid === 'vstep-b1' && i.left > 0)), 'thu hồi: app đóng khóa'); await m.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C1); check(await wait(m, 'đã được thu hồi'), 'thu hồi: trang nói rõ'); await shot(m, 'dt-thu-hoi');
  const am = await ctx(390, 'admin'); await am.addInitScript((k) => localStorage.setItem('itts-mq-key', k), KEY); for (const [r, n] of [['tai-tro', 'dt-admin-suat'], ['tai-tro-chuong-trinh', 'dt-admin-chuong-trinh'], ['tai-tro-truong-nhom', 'dt-admin-truong-nhom'], ['tai-tro-duong-dan', 'dt-admin-duong-dan']]) { await am.goto(ORIGIN + 'admin.html#/' + r); await am.waitForTimeout(900); await shot(am, n); await wide(am, n); }
  await a.goto(ORIGIN + 'admin.html#/tai-tro-duong-dan'); await a.waitForTimeout(600); await shot(a, 'admin-duong-dan'); check(await has(a, 'Đường dẫn của trang'), 'admin: sửa đường dẫn, chữ');

  /* Đổi đường dẫn, tắt trang, mất mạng */
  await d.goto(ORIGIN + 'index.html#/'); await d.evaluate(() => { App.AFI.slug = 'Đại sứ CLB'; location.hash = '#/dai-su-clb'; }); check(await d.waitForSelector('#afi-code').then(() => true, () => false), 'đổi đường dẫn thì chạy theo'); await d.evaluate(() => { location.hash = '#/thanh-vien-dac-biet/truong-nhom'; }); check(await wait(d, 'Mã trưởng nhóm'), 'đường dẫn gốc vẫn mở được');
  await d.evaluate(() => { App.AFI.on = false; location.hash = '#/dai-su-clb'; }); check(await wait(d, 'tạm nghỉ'), 'tắt trang');
  down = true; await t.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C2); await t.reload(); check(await wait(t, 'Chưa kết nối được máy chủ'), 'mất mạng: báo rõ'); await shot(t, 'dt-mat-mang'); down = false; await t.click('[data-afi=reload]'); check(await wait(t, 'tài trợ cho bạn'), 'thử lại được');
  check(!errs.length, 'không lỗi JS', errs); await b.close();
};
/* Trang thanh toán của app: điền người mua nếu cần rồi bấm tới khi xong đơn (bản demo: "Tôi đã chuyển khoản" là xong) */
const payFlow = async (p) => { for (const [k, v] of [['name', 'Phạm Chi'], ['phone', '0933333333'], ['email', 'chi@example.com']]) { const f = p.locator('#co-' + k); if (await f.count()) await f.fill(v); }
  for (let i = 0; i < 5; i++) { if (await p.evaluate(() => (App.store.get().ownedCourses || []).includes('vstep-b2'))) return; const b = p.locator('[data-nav="1"]:visible').last(); if (await b.count()) await b.click().catch(() => {}); await p.waitForTimeout(1500); } };

(async () => { rules(); if (process.env.CHI_MAY_CHU !== '1') { wipe(); await ui(); } console.log(fails ? `\n${fails} mục CHƯA đạt` : '\nĐạt hết'); process.exit(fails ? 1 : 0); })().catch((e) => { console.error(e); process.exit(1); });
