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
  let g = api('give', { tok: T, prog: P, n: 1, note: 'đợt 1' });
  check(g.ok && g.added.length === 1 && g.grants[0].nt === 'đợt 1' && !g.grants[0].n, 'lấy một mã, không cần tên, số điện thoại', g);
  check([0, 'x', -2, undefined, 51].every((n) => api('give', { tok: T, prog: P, n: n === undefined ? '' : n }).error) && api('give', { tok: T, prog: P, list: [{ n: 'An', ph: '0901234567' }] }).error, 'số lượng sai thì không cấp');
  { const x = api('give', { tok: T, prog: P2, n: 2, rid: 'yeucau0001' }), y = api('give', { tok: T, prog: P2, n: 2, rid: 'yeucau0001' }); check(x.added.join() === y.added.join() && y.progs[1].used === 2, 'mất mạng rồi bấm lại: trả đúng lô cũ, không trừ suất hai lần'); const z = api('sent', { tok: T2, ids: x.added[0] }); check(!z.grants.length && !api('me', { tok: T }).grants.some((q) => q.sent), 'nhóm khác không đánh dấu được'); check(api('sent', { tok: T, ids: x.added[0] }).grants.filter((q) => q.sent).length === 1, 'đánh dấu đã gửi'); x.added.forEach((id) => api('drop', { tok: T, id })); }
  check(/còn 1 suất/.test(api('give', { tok: T, prog: P, n: 2 }).error) && api('me', { tok: T }).progs[0].used === 1, 'vượt trần thì không cấp mã nào');
  api('give', { tok: T, prog: P, n: 1 });
  check(/hết/.test(api('give', { tok: T, prog: P, n: 1 }).error), 'hết trần thì dừng');
  check(api('me', { tok: T2 }).progs[0].left === 1, 'tổng suất của chương trình chặn cả nhóm khác');
  g = api('me', { tok: T }); const [cuc, an] = g.grants.filter((x) => x.p === P);
  check(api('drop', { tok: T2, id: an.id }).error, 'trưởng nhóm khác không thu hồi được');
  check(api('drop', { tok: T, id: cuc.id }).progs[0].left === 1, 'thu hồi mã chưa dùng thì trả lại trần');
  let k = api('look', { code: 'tv-' + an.c.toLowerCase() }); check(k.ok && k.g.tail === '' && k.g.st === 'new', 'mã chưa ai dùng', k);
  check(api('look', { code: 'TV-AAAAAAAA' }).error === 'code' && api('act', { code: an.c, phone: '0901234567', cid: 'vstep-b1' }).error === 'dev', 'mã lạ, thiếu mã máy');
  check(api('act', { code: an.c, cid: 'vstep-b1', dev: dev('a') }).error === 'needphone', 'tài khoản chưa có số điện thoại thì hỏi');
  check(api('act', { code: an.c, phone: '0901234567', cid: 'toeic-450', dev: dev('a') }).error === 'cid', 'chọn khóa ngoài danh sách thì không được');
  k = api('act', { code: an.c, phone: '84901234567', name: 'Nguyễn An', cid: 'vstep-b2', dev: dev('a') }); check(k.ok && k.g.st === 'act' && k.g.got[0] === 'vstep-b2', 'kích hoạt', k); { const v = api('me', { tok: T }).grants.find((x) => x.c === an.c), w = adm('admin').grants.find((x) => x.c === an.c), q = JSON.stringify(api('look', { code: an.c })); check(v.n === 'Nguyễn An' && v.ph === '•••567' && w.ph === '0901234567' && !q.includes('0901234567') && !q.includes('Nguyễn An'), 'trưởng nhóm chỉ thấy tên và 3 số cuối, quản trị thấy đủ, người mở mã không thấy gì', [v, w]); }
  check(api('act', { code: an.c, phone: '0900000000', cid: 'vstep-b1', dev: dev('b') }).error === 'phone', 'mã đã dùng: số khác không dùng lại được');
  k = api('act', { code: an.c, phone: '0901234567', cid: 'vstep-b1', dev: dev('b') }); check(k.ok && k.g.got[0] === 'vstep-b2', 'máy thứ hai vẫn là khóa đã chọn');
  check(api('act', { code: an.c, phone: '0901234567', dev: dev('c') }).error === 'devs', 'quá số máy');
  adm('resetdev', { id: an.id }); check(api('act', { code: an.c, phone: '0901234567', dev: dev('c') }).ok, 'quản trị mở lại số máy'); check(api('check', { codes: an.c, dev: dev('a') }).st[an.c] === 'moved', 'mở máy mới thì máy cũ bị đóng');
  check(/quản trị/.test(api('drop', { tok: T, id: an.id }).error), 'đã kích hoạt thì trưởng nhóm không thu hồi được');
  adm('resetdev', { id: an.id, ph: '1' }); check(api('look', { code: an.c }).g.tail === '' && api('act', { code: an.c, phone: '0901234599', dev: dev('c') }).ok, 'gõ nhầm số: quản trị gỡ số, gắn số khác được'); check(api('check', { codes: an.c, dev: dev('a') }).st[an.c] === 'moved', 'gỡ số thì máy cũ đóng');
  const old = adm('admin').progs[0]; adm('prog', { v: Object.assign({}, old, { pct: 10, months: 1, on: false }) });
  k = api('look', { code: an.c }); check(k.g.pct === 100 && k.g.months === 6, 'sửa chương trình không đổi suất đã cấp');
  check(/tạm dừng/.test(api('give', { tok: T, prog: P, n: 1 }).error), 'chương trình tạm dừng thì không cấp mới'); adm('prog', { v: old });
  check(adm('progdel', { id: P }).error && adm('leaddel', { id: L }).error, 'đã cấp suất thì không xóa chương trình, trưởng nhóm');
  g = api('give', { tok: T, prog: P, n: 1 }); const du = g.grants[0]; NOW = 11 * DAY;
  check(api('act', { code: du.c, phone: '0901234562', cid: 'vstep-b1', dev: dev('d') }).error === 'exp' && api('me', { tok: T }).progs[0].left === 1, 'quá hạn mã: không dùng được, trả lại trần'); NOW = 0;
  adm('revoke', { id: an.id }); check(api('check', { codes: an.c, dev: dev('c') }).st[an.c] === 'off' && !api('check', { codes: an.c, dev: dev('z') }).st[an.c], 'thu hồi suất đang học: app hỏi thì biết, máy lạ hỏi thì không');
  g = api('give', { tok: T, prog: P2, n: 1 }); const nu = g.grants[0]; k = api('act', { code: nu.c, phone: '0901234563', dev: dev('e') });
  check(k.g.st === 'claim' && api('paid', { code: nu.c, dev: dev('f') }).error === 'dev', 'dưới 100%: chờ thanh toán, máy lạ không báo đã trả được'); k = api('paid', { code: nu.c, dev: dev('e'), ord: 'IT1' }); check(k.g.st === 'act' && k.g.start > 0, 'báo đã thanh toán thì mở');
  { const V = (o) => api('vid', Object.assign({ tok: T, url: 'https://facebook.com/story/1', agree: '1' }, o)); adm('lead', { v: Object.assign({}, adm('admin').leads.find((x) => x.id === L), { vn: 2, vdue: '2027-01-31' }) }); check(api('me', { tok: T }).me.vn === 2, 'đặt số video cần gửi');
    check(['http://a.com/x', 'javascript:alert(1)', 'https://a.com/"onx', ''].every((url) => V({ url }).error) && V({ agree: '' }).error, 'link sai, chưa đồng ý thì không nhận'); check(V().me.vids.length === 1 && V().error, 'gửi link video, gửi trùng thì báo');
    const id = api('me', { tok: T }).me.vids[0].id; check(api('vidset', { key: T, id: L, vid: id, st: 'ok' }).error === 'key' && adm('vidset', { id: L, vid: id, st: 'ok' }).ok && api('viddel', { tok: T, vid: id }).error, 'chỉ quản trị duyệt, đã duyệt thì nhóm không tự xóa'); V({ url: 'https://tiktok.com/@a/2' }); const M = api('me', { tok: T }).me.vids; check(api('viddel', { tok: T, vid: M[1].id }).me.vids.length === 1, 'xóa link chưa duyệt');
    adm('lead', { v: Object.assign({}, adm('admin').leads.find((x) => x.id === L), { name: 'Lan' }) }); check(api('me', { tok: T }).me.vids.length === 1, 'sửa trưởng nhóm không mất video'); }
  /* Hoa hồng: tắt sẵn; bật thì chỉ tính tiền đã xác nhận từ lúc bật, chốt % lúc đó */
  { const lead = () => adm('admin').leads.find((x) => x.id === L), R = (amt, o) => adm('recv', Object.assign({ id: nu.id, amt }, o));
    check(adm('admin').com.on === false && api('me', { tok: T }).com === null, 'hoa hồng tắt sẵn, trưởng nhóm không thấy'); R(100000); check(lead().cs.got === 0, 'đang tắt: xác nhận tiền không sinh hoa hồng'); R('');
    check(api('com', { key: T, v: { on: true } }).error === 'key' && api('recv', { tok: T, id: nu.id, amt: 9 }).error === 'key', 'trưởng nhóm không tự bật, không tự xác nhận tiền'); adm('com', { v: { on: true, pct: 20 } });
    check(adm('recv', { id: an.id, amt: 5000 }).error && R(-5).error && R('abc').error && adm('com', { v: { on: true, pct: '' } }).error, 'mã miễn phí, số tiền sai thì không nhận'); R(100000); check(lead().cs.left === 20000 && api('me', { tok: T }).com.left === 20000 && api('me', { tok: T }).com.pct === 20, 'tính 20% trên tiền đã nhận', lead().cs);
    adm('com', { v: { on: true, pct: 50 } }); check(lead().cs.got === 20000, 'đổi % không đổi khoản đã xác nhận'); R(''); check(lead().cs.got === 0, 'bỏ xác nhận thì trừ ra'); adm('lead', { v: Object.assign({}, lead(), { com: 5 }) }); R(200000); check(lead().cs.left === 10000, 'mức riêng của trưởng nhóm');
    check(/thay đổi/.test(adm('compay', { id: L, sum: 1 }).error) && adm('compay', { id: L, sum: 10000 }).ok && lead().cs.paid === 10000 && lead().cs.left === 0, 'chuyển hoa hồng: số lệch thì không ghi'); check(adm('compay', { id: L, sum: 0 }).error, 'bấm chuyển lần hai không ghi thêm'); check(R(300000).error, 'đã xác nhận thì tab cũ không ghi đè'); R(''); check(lead().cs.left === -10000 && adm('compay', { id: L, sum: -10000 }).error, 'hoàn tiền sau khi đã chuyển: thành số âm để cấn trừ'); R(300000); check(lead().cs.left === 5000, 'lần sau tự cấn trừ', lead().cs); R(''); R(0); check(lead().cs.got === 0 && adm('admin').grants.find((x) => x.id === nu.id).recAt > 0, 'không nhận được tiền: rời danh sách chờ, không hoa hồng');
    adm('com', { v: { on: false, pct: 10 } }); check(api('me', { tok: T }).com === null, 'tắt lại thì trưởng nhóm không thấy'); }
  g = api('give', { tok: T, prog: P2, n: 1 }); check(g.grants[0].one === false && !/^TV/.test(g.grants[0].c), 'suất một khóa không ghi là tự chọn');
  { const v = adm('admin').leads[0]; adm('lead', { v: Object.assign({}, v, { caps: Object.assign({}, v.caps, { [P2]: 60 }) }) }); const z = api('give', { tok: T, prog: P2, n: 50 }); check(z.ok && z.added.length === 50, 'lấy 50 mã, Sheet hết dòng thì tự thêm dòng', z.error); const o = adm('leadoff', { id: L }); check(o.hit >= 51 && o.grants.find((x) => x.id === nu.id).st === 'act' && !o.grants.some((x) => x.l === L && x.st === 'new'), 'thu hồi một lượt suất chưa dùng, giữ suất đã kích hoạt', o.hit); }
  { const R = sheets['Tai tro suat'].rows, i = R.length - 1, c = R[i].length - 1, v = R[i][c]; R[i][c] = 'hỏng'; check(/không đọc được/.test(api('give', { tok: T, prog: P2, n: 1 }).error) && adm('admin').bad === 1, 'dòng Sheet bị sửa hỏng thì ngừng cấp'); R[i][c] = v; }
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
  await a.click('[data-afa=voucher]'); check(await a.waitForSelector('.vc-img').then(() => true, () => false) && await has(a, 'chỉ để xem'), 'admin: xem thử voucher'); await a.waitForTimeout(300); if (SHOT) await a.screenshot({ path: path.join(SHOT, 'admin-voucher.png') }); await a.click('[data-vc=x]');
  await a.goto(ORIGIN + 'admin.html#/tai-tro-truong-nhom'); await a.click('[data-afa=addlead]'); await a.fill('#afl-club', 'CLB Tiếng Anh Đại học A'); await a.fill('#afl-name', 'Lê Minh Lan'); const caps = a.locator('[data-aficap]'); await caps.nth(0).fill('5'); await caps.nth(1).fill('2'); await shot(a, 'admin-truong-nhom-moi'); await a.click('[data-afaform=lead] .pri');
  check(await wait(a, 'Mã chỉ hiện một lần'), 'admin: tạo trưởng nhóm, hiện mã một lần'); const TOK = (await a.locator('.afa-tok').innerText()).trim(); await a.click('[data-afa=copytok]'); const lm = await a.evaluate(() => window.__clip); check(lm.includes(TOK) && lm.includes('/#/thanh-vien-dac-biet/truong-nhom'), 'admin: lời nhắn có link và mã', lm); await shot(a, 'admin-truong-nhom');

  /* Trưởng nhóm (điện thoại) */
  const t = await ctx(390, ''); await t.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/truong-nhom'); check(await wait(t, 'Mã trưởng nhóm'), 'trưởng nhóm: màn nhập mã'); await shot(t, 'dt-truong-nhom-dang-nhap');
  await t.fill('#afi-tok', 'TN-AAAA-AAAA-AAAA'); await t.click('[data-afiform=tok] button'); check(await wait(t, 'chưa đúng'), 'trưởng nhóm: mã sai');
  await t.fill('#afi-tok', TOK); await t.click('[data-afiform=tok] button'); check(await wait(t, 'suất còn lại'), 'trưởng nhóm: vào trang'); await shot(t, 'dt-truong-nhom-trong');
  await t.fill('#afi-num', '9'); await t.click('.afi-go'); check(await wait(t, 'giảm số mã'), 'trưởng nhóm: quá số suất thì báo');
  await t.fill('#afi-num', '2'); await t.fill('#afi-note', 'đợt 1'); await t.click('.afi-go'); check(await wait(t, '2 mã mới'), 'trưởng nhóm: lấy hai mã'); await wide(t, 'trưởng nhóm điện thoại'); await shot(t, 'dt-truong-nhom-da-cap');
  await t.click('[data-afi=copyall]'); let ms = await t.evaluate(() => window.__clip); check(/^TV-\w{8}  http\S+\nTV-\w{8}  http\S+$/.test(ms), 'trưởng nhóm: chép hai mã kèm link', ms); const [C1, C2] = ms.split('\n').map((x) => x.slice(0, 11));
  await t.click('[data-afif=fresh]'); check(await wait(t, 'Không có mã nào khớp'), 'trưởng nhóm: chép rồi thì không còn ở mục Chưa gửi'); await t.click('[data-afif=all]');
  await t.click('.afi-new [data-aficopy]'); ms = await t.evaluate(() => window.__clip); check(ms.includes(C1) && ms.includes('/#/thanh-vien-dac-biet/' + C1) && !/[{}]|undefined/.test(ms), 'trưởng nhóm: chép lời nhắn', ms); console.log(ms);
  /* Voucher: ảnh có QR đúng link, tải ảnh, tải cả loạt .zip, chia sẻ */
  await t.click('.afi-new [data-afivc]'); check(await t.waitForSelector('.vc-img').then(() => true, () => false), 'voucher: mở được'); await t.waitForTimeout(300); if (SHOT) await t.screenshot({ path: path.join(SHOT, 'dt-voucher.png') });
  { const [dl] = await Promise.all([t.waitForEvent('download'), t.click('[data-vc=save]')]), fp = await dl.path(), buf = fs.readFileSync(fp); check(dl.suggestedFilename() === 'voucher-' + C1 + '.png' && buf.readUInt32BE(16) === 1080 && buf.readUInt32BE(20) === 1440, 'voucher: tải ảnh 1080×1440'); if (SHOT) fs.writeFileSync(path.join(SHOT, 'voucher.png'), buf);
    let JQ = null; try { JQ = [require('jsqr'), require('pngjs').PNG]; } catch (e) { /* máy không cài thì bỏ qua */ } if (JQ) { const im = JQ[1].sync.read(buf), q = JQ[0](im.data, im.width, im.height); check(q && q.data.endsWith('/#/thanh-vien-dac-biet/' + C1), 'voucher: QR quét ra đúng link', q && q.data); }
    await t.evaluate(() => { navigator.canShare = () => true; navigator.share = (o) => { window.__share = { n: o.files[0].name, t: o.text }; return Promise.resolve(); }; }); await t.click('[data-vc=x]'); check(!(await t.locator('.vc-dlg').count()), 'voucher: đóng'); await t.click('.afi-new [data-afivc]'); await t.click('[data-vc=share]'); const sh = await t.evaluate(() => window.__share); check(sh && sh.n.includes(C1) && sh.t.includes(C1), 'voucher: chia sẻ ảnh kèm lời nhắn', sh); await t.click('[data-vc=x]');
    const [z] = await Promise.all([t.waitForEvent('download'), t.click('[data-afi=vcall]')]), zp = await z.path(); let names = ''; try { names = require('child_process').execFileSync('python3', ['-c', 'import zipfile,sys;z=zipfile.ZipFile(sys.argv[1]);print(z.testzip(),*z.namelist())', zp]).toString().trim(); } catch (e) { names = 'lỗi ' + e.message; } check(names === `None voucher-${C2}.png voucher-${C1}.png` || names === `None voucher-${C1}.png voucher-${C2}.png`, 'voucher: tải cả loạt một file zip mở được', names); }
  await t.click('[data-afi=closeres]'); await t.click('.afi-prog >> nth=1'); await t.fill('#afi-num', '1'); await t.click('.afi-go'); await wait(t, 'Mã mới'); await t.click('.afi-new [data-aficopy]'); ms = await t.evaluate(() => window.__clip); check(/mã giảm 50%/.test(ms), 'lời nhắn nói rõ mức giảm', ms); const C3 = ms.match(/TV-\w{8}/)[0];
  await t.reload(); check(await wait(t, 'Mã đã lấy'), 'trưởng nhóm: tải lại vẫn ở trong trang');
  const t2 = await ctx(1366, ''); await t2.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/truong-nhom'); await t2.fill('#afi-tok', TOK); await t2.click('[data-afiform=tok] button'); await wait(t2, 'suất còn lại'); await shot(t2, 'mt-truong-nhom'); await wide(t2, 'trưởng nhóm máy tính');

  /* Thành viên 100%: khách, tạo tài khoản, kích hoạt */
  const m = await ctx(390, ''); await m.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet'); await m.waitForSelector('#afi-code'); await shot(m, 'dt-nhap-ma'); await m.fill('#afi-code', 'tv 123'); await m.click('[data-afiform=code] button'); check(await wait(m, '8 ký tự'), 'thành viên: mã ngắn'); await m.fill('#afi-code', 'TV-AAAAAAAA'); await m.click('[data-afiform=code] button'); check(await wait(m, 'Không tìm thấy mã'), 'thành viên: mã lạ');
  await m.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C1); check(await wait(m, 'gửi bạn'), 'thành viên: mở link'); await shot(m, 'dt-khach-mo-link'); await wide(m, 'thành viên điện thoại');
  await m.click('[data-login=afi]'); check((await m.inputValue('#lg-code')) === C1, 'tạo tài khoản: mã điền sẵn từ link'); await m.fill('#lg-n', 'Nguyễn Văn An'); await m.fill('#lg-ph', '0901234567'); await m.fill('#lg-pw', 'matkhau1'); await shot(m, 'dt-tao-tai-khoan'); await Promise.all([m.waitForNavigation(), m.click('.lg-form button:not([type=button])')]);
  check(await wait(m, 'Khóa học đã mở'), 'tạo tài khoản xong là khóa tự mở, không bấm thêm'); await shot(m, 'dt-da-kich-hoat');
  const own = await m.evaluate(() => { const s = App.store.get(); return { o: s.ownedCourses, it: App.account().items.map((i) => [i.cid, i.left > 0, i.months]), od: s.orders.length, tot: s.orders[0].total }; }); check(own.o.includes('vstep-b1') && own.it.length === 1 && own.it[0][1] && own.tot === 0, 'thành viên: chỉ khóa được tài trợ mở', own);
  await m.click('text=Vào học'); await m.waitForTimeout(700); check(/khoa-hoc\/vstep-b1/.test(m.url()), 'thành viên: vào khóa', m.url());
  await m.goto(ORIGIN + 'index.html#/ho-so'); await m.waitForTimeout(500); await shot(m, 'dt-ho-so'); await m.reload(); check(await m.evaluate(() => App.account().items.length === 1), 'thành viên: tải lại không cộng thêm');

  /* Tạo tài khoản ở bất kỳ trang nào, tự gõ mã: mã sai báo tại ô, mã đã có người dùng, rồi mã đúng */
  { const x = api('give', { tok: TOK, prog: api('me', { tok: TOK }).progs[0].id, n: 1 }).grants[0].c, s = await ctx(1366, ''); await s.goto(ORIGIN + 'index.html#/'); await s.waitForTimeout(800); await s.evaluate(() => App.loginDlg('', 'signup')); check((await s.inputValue('#lg-code')) === '', 'tạo tài khoản: có ô mã, để trống được'); await s.fill('#lg-n', 'Võ Dũng'); await s.fill('#lg-ph', '0944444444'); await s.fill('#lg-pw', 'matkhau1');
    const go = () => s.click('.lg-go'), er = async (c, t, n) => { await s.fill('#lg-code', c); await go(); check(await s.waitForFunction((t) => (document.querySelector('.lg-form .er-err') || {}).innerText && document.querySelector('.lg-form .er-err').innerText.includes(t), t).then(() => true, () => false), n); };
    await er('ABC', '8 ký tự', 'tạo tài khoản: mã sai khuôn'); await er('TV-AAAAAAAA', 'Không tìm thấy', 'tạo tài khoản: mã lạ'); await shot(s, 'mt-tao-tai-khoan-ma-sai'); await er(C1, 'đuôi 567', 'tạo tài khoản: mã đã có người dùng'); check(await s.evaluate(() => App.auth.guest && !localStorage.getItem('itts-accounts')), 'mã sai thì chưa tạo tài khoản');
    await s.fill('#lg-code', 'tv ' + x.toLowerCase()); await Promise.all([s.waitForNavigation(), go()]); check(await wait(s, 'Khóa học đã mở'), 'tạo tài khoản với mã tự gõ: vào luôn'); check(/thanh-vien-dac-biet\/TV-/.test(s.url()), 'đứng ở trang mã', s.url());
    /* Đăng xuất rồi đăng nhập lại khi đang mở một mã khác: mã được dùng luôn */
    const y = api('give', { tok: TOK, prog: api('me', { tok: TOK }).progs[1].id, n: 1 }).grants[0].c; await s.evaluate((y) => { sessionStorage.setItem('itts-login', ''); localStorage.removeItem('itts-login-last'); location.hash = '#/thanh-vien-dac-biet/TV-' + y; location.reload(); }, y); await s.waitForTimeout(1200); await wait(s, '50%'); await s.click('[data-login=afi]'); await s.click('[data-lg=login]'); check(await has(s, 'dùng ngay sau khi bạn đăng nhập'), 'đăng nhập: báo mã sẽ được dùng'); await s.fill('#lg-u', '0944444444'); await s.fill('#lg-p', 'matkhau1'); await Promise.all([s.waitForNavigation(), go()]); check(await wait(s, 'Đã nhận mức giảm 50%'), 'đăng nhập kèm mã: nhận luôn mức giảm');
    /* Ô mã ở trang thanh toán */
    await s.evaluate(() => App.checkout({ items: [{ cid: 'vstep-b1', plan: App.monthsOn && App.monthsOn() ? 'mo:1' : '' }] }) /* bán theo tháng: nút mua không gói đưa sang trang chọn lộ trình */); await s.waitForSelector('#co-promo'); await shot(s, 'mt-thanh-toan-o-ma'); await s.fill('#co-promo', C2); await s.click('[data-promo]'); check(await wait(s, 'Đã cộng thêm 6 tháng') && s.url().includes(C2), 'thanh toán: nhập mã kích hoạt thì mở luôn, khóa còn hạn thì cộng thêm tháng', s.url()); check(await s.evaluate(() => App.account().items.find((x) => x.cid === 'vstep-b1').left > 330), 'cộng đủ số tháng');
    await s.goto(ORIGIN + 'index.html#/ho-so'); check(await s.locator('#lich-su-mua a[href$="thanh-vien-dac-biet"]').count() === 1, 'Hồ sơ có nút nhập mã'); await s.locator('#lich-su-mua').screenshot({ path: '/tmp/ho-so.png' });
    /* Mã người khác đã dùng */
    await s.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C1); check(await wait(s, 'đuôi 567') && !(await s.locator('[data-afiform=act]').count()), 'mã đã có người dùng: nói rõ, không có nút'); await shot(s, 'mt-ma-da-dung'); await s.close(); }

  /* Học viên đang có tài khoản, máy tính */
  const d = await ctx(1366, 'demo'), C4 = api('give', { tok: TOK, prog: api('me', { tok: TOK }).progs[0].id, n: 1 }).grants[0].c; await d.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C4); check(await wait(d, 'tài khoản mẫu') && !(await d.locator('[data-afiform=act]').count()), 'tài khoản mẫu không dùng được mã'); await shot(d, 'mt-tai-khoan-mau'); check(api('look', { code: C4 }).g.st === 'new', 'mã vẫn còn nguyên');
  /* Đóng tab giữa lúc kích hoạt: máy chủ đã ghi, app chưa kịp mở; lần mở sau làm tiếp */
  await m.evaluate((c) => { const st = App.store.get(); st.afiGo = { c, phone: '0901234567', cid: '' }; App.store.save(); return App.afi.sync(); }, C4); await m.waitForTimeout(700); check(await m.evaluate(() => { const st = App.store.get(); return !st.afiGo && Object.keys(st.afi).length === 2; }), 'kích hoạt dở dang: mở app lại thì làm tiếp');

  /* Dưới 100%: qua thanh toán */
  const h = await ctx(390, ''); await h.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C3); await wait(h, '50%'); await h.click('[data-login=afi]'); await h.fill('#lg-n', 'Phạm Chi'); await h.fill('#lg-ph', '0933333333'); await h.fill('#lg-pw', 'matkhau1'); await Promise.all([h.waitForNavigation(), h.click('.lg-form button:not([type=button])')]);
  check(await wait(h, 'Thanh toán phần còn lại'), 'giảm 50%: tạo tài khoản xong nhận luôn mức giảm'); await shot(h, 'dt-50-cho-thanh-toan');
  check(await h.evaluate(() => !(App.store.get().ownedCourses || []).includes('vstep-b2')), 'giảm 50%: chưa trả thì chưa mở'); await h.click('[data-afi=pay]'); await h.waitForTimeout(700); await shot(h, 'dt-50-thanh-toan'); await wide(h, 'thanh toán');
  const co = await h.locator('body').innerText(); check(/Thành viên đặc biệt 3 tháng/.test(co), 'giảm 50%: trang thanh toán có gói tài trợ'); check(/^[\s\S]*Tổng\s*123\.000đ/.test(co), 'giảm 50%: đơn tính đúng mức còn lại', co.slice(-500));
  down = true; await payFlow(h); check(await h.evaluate(() => (App.store.get().ownedCourses || []).includes('vstep-b2')), 'giảm 50%: trả xong thì mở'); await h.waitForTimeout(600); await shot(h, 'dt-50-xong'); check(api('look', { code: C3 }).g.st === 'claim', 'mất mạng lúc trả tiền: máy chủ chưa biết'); down = false; await h.evaluate(() => App.afi.sync()); await h.waitForTimeout(600); check(api('look', { code: C3 }).g.st === 'act', 'giảm 50%: máy chủ ghi đã thanh toán');

  /* Hoa hồng: tắt sẵn, bật, xác nhận tiền, chi */
  await a.goto(ORIGIN + 'admin.html#/tai-tro-hoa-hong'); await a.reload(); check(await wait(a, 'Đang tắt') && !(await has(a, 'Chờ xác nhận tiền')), 'admin hoa hồng: tắt sẵn'); await shot(a, 'admin-hoa-hong-tat');
  await a.click('[data-afaform=com] .qtr-sw'); await a.fill('#afc-pct', '10'); await a.click('[data-afaform=com] .pri'); check(await wait(a, 'Chờ xác nhận tiền'), 'admin hoa hồng: bật'); check((await a.inputValue('[data-afirec]')) === '123000', 'admin hoa hồng: điền sẵn số tiền của đơn'); await shot(a, 'admin-hoa-hong-bat'); await a.click('[data-afa=recv]'); check(await wait(a, '12.300đ'), 'admin hoa hồng: tính 10%'); await shot(a, 'admin-hoa-hong'); await wide(a, 'admin hoa hồng');
  await t.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/truong-nhom'); await t.reload(); check(await wait(t, 'Hoa hồng của bạn') && await has(t, '12.300đ'), 'trưởng nhóm thấy hoa hồng khi bật'); await shot(t, 'dt-truong-nhom-hoa-hong');
  await t.fill('#afi-vu', 'https://www.facebook.com/clb/videos/123456'); await t.click('[data-afiform=vid] button[type=submit]'); check(await wait(t, 'ô đồng ý'), 'video review: chưa đồng ý thì nhắc'); await t.check('#afi-va'); await t.click('[data-afiform=vid] button[type=submit]'); check(await wait(t, 'Chờ xem'), 'video review: gửi link'); await shot(t, 'dt-video-review'); await wide(t, 'video review điện thoại');
  await a.goto(ORIGIN + 'admin.html#/tai-tro-truong-nhom'); await a.click('[data-afa=reload], [data-afa=vidset]').catch(() => {}); await a.reload(); check(await wait(a, 'facebook.com/clb'), 'admin: thấy video chờ duyệt'); await shot(a, 'admin-video-review'); await a.click('[data-afa=vidset][data-v=no]'); await a.fill('#afa-why', 'chưa thấy màn hình học'); await a.click('.dlg [data-dlg="1"]'); check(await wait(a, 'chưa thấy màn hình học'), 'admin: cần quay lại, kèm lý do'); await a.click('[data-afa=vidset][data-v=ok]'); check(await wait(a, 'đã duyệt 1/1'), 'admin: duyệt video'); await a.goto(ORIGIN + 'admin.html#/tai-tro-hoa-hong'); await wait(a, 'Ghi đã chuyển');
  await a.click('[data-afa=compay]'); await a.click('.dlg .b-r, .dlg .pri, .dlg [data-dlg=ok]'); check(await wait(a, 'đã chuyển 2'), 'admin hoa hồng: ghi đã chuyển'); await a.waitForTimeout(500); await a.click('[data-afaform=com] .qtr-sw'); await a.click('[data-afaform=com] .pri'); check(await wait(a, 'Đang tắt'), 'admin hoa hồng: tắt lại');

  /* Quản trị: danh sách, thu hồi, app đóng khóa */
  await a.goto(ORIGIN + 'admin.html#/tai-tro'); await a.reload(); check(await wait(a, 'Nguyễn Văn An'), 'admin: thấy suất đã cấp'); await shot(a, 'admin-suat'); await wide(a, 'admin suất');
  await a.fill('#afa-q', 'Phạm Chi'); check((await a.locator('#afa-tb tbody tr').count()) === 1, 'admin: tìm'); await a.fill('#afa-q', C1); await a.click('[data-afa=revoke]'); await a.click('.dlg .b-r, .dlg .pri, .dlg [data-dlg=ok]'); await a.waitForTimeout(700); check(api('look', { code: C1 }).g.st === 'off', 'admin: thu hồi suất');
  await m.evaluate(() => App.afi.sync(true)); check(await m.evaluate(() => { const i = App.account().items.find((x) => x.cid === 'vstep-b1'); return i.left > 150 && i.left < 200; }), 'thu hồi một mã: chỉ mất phần mã đó mở, phần của mã khác giữ nguyên'); api('admin'); adm('revoke', { id: adm('admin').grants.find((x) => x.c === C4).id }); await m.evaluate(() => App.afi.sync(true)); check(await m.evaluate(() => !App.account().items.some((i) => i.cid === 'vstep-b1' && i.left > 0)), 'thu hồi: app đóng khóa'); await m.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C1); check(await wait(m, 'đã được thu hồi'), 'thu hồi: trang nói rõ'); await shot(m, 'dt-thu-hoi');
  const am = await ctx(390, 'admin'); await am.addInitScript((k) => localStorage.setItem('itts-mq-key', k), KEY); for (const [r, n] of [['tai-tro', 'dt-admin-suat'], ['tai-tro-chuong-trinh', 'dt-admin-chuong-trinh'], ['tai-tro-truong-nhom', 'dt-admin-truong-nhom'], ['tai-tro-hoa-hong', 'dt-admin-hoa-hong'], ['tai-tro-duong-dan', 'dt-admin-duong-dan']]) { await am.goto(ORIGIN + 'admin.html#/' + r); await am.waitForTimeout(900); await shot(am, n); await wide(am, n); }
  await a.goto(ORIGIN + 'admin.html#/tai-tro-duong-dan'); await a.waitForTimeout(600); await shot(a, 'admin-duong-dan'); check(await has(a, 'Đường dẫn của trang'), 'admin: sửa đường dẫn, chữ');

  /* Đổi đường dẫn, tắt trang, mất mạng */
  await d.goto(ORIGIN + 'index.html#/'); await d.evaluate(() => { App.AFI.slug = 'Đại sứ CLB'; location.hash = '#/dai-su-clb'; }); check(await d.waitForSelector('#afi-code').then(() => true, () => false), 'đổi đường dẫn thì chạy theo'); await d.evaluate(() => { location.hash = '#/thanh-vien-dac-biet/truong-nhom'; }); check(await wait(d, 'Mã trưởng nhóm'), 'đường dẫn gốc vẫn mở được');
  await d.evaluate(() => { App.AFI.on = false; location.hash = '#/dai-su-clb'; }); check(await wait(d, 'tạm nghỉ'), 'tắt trang');
  down = true; await t.goto(ORIGIN + 'index.html#/thanh-vien-dac-biet/' + C2); await t.reload(); check(await wait(t, 'Chưa kết nối được máy chủ'), 'mất mạng: báo rõ'); await shot(t, 'dt-mat-mang'); down = false; await t.click('[data-afi=reload]'); check(await wait(t, 'gửi bạn'), 'thử lại được');
  check(!errs.length, 'không lỗi JS', errs); await b.close();
};
/* Trang thanh toán của app: điền người mua nếu cần rồi bấm tới khi xong đơn (bản demo: "Tôi đã chuyển khoản" là xong) */
const payFlow = async (p) => { for (const [k, v] of [['name', 'Phạm Chi'], ['phone', '0933333333'], ['email', 'chi@example.com']]) { const f = p.locator('#co-' + k); if (await f.count()) await f.fill(v); }
  for (let i = 0; i < 5; i++) { if (await p.evaluate(() => (App.store.get().ownedCourses || []).includes('vstep-b2'))) return; const b = p.locator('[data-nav="1"]:visible').last(); if (await b.count()) await b.click().catch(() => {}); await p.waitForTimeout(1500); } };

(async () => { rules(); if (process.env.CHI_MAY_CHU !== '1') { wipe(); await ui(); } console.log(fails ? `\n${fails} mục CHƯA đạt` : '\nĐạt hết'); process.exit(fails ? 1 : 0); })().catch((e) => { console.error(e); process.exit(1); });
