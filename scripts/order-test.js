/* Bộ kiểm đơn chuyển khoản QR (order.gs, docs/luong/ban-khoa.md). Máy chủ = mentor.gs + order.gs THẬT chạy trong Node (vm, giả Sheet).
   Phần 1 gọi thẳng máy chủ: tạo đơn, đọc bằng tok, sai tok, quản trị xác nhận / hủy / mở lại, sai mật khẩu, chặn gửi dồn.
   Phần 2 (trình duyệt, cần python3 scripts/may-chu.py): trang thanh toán chuyển khoản gửi đơn, quản trị bấm Đã nhận tiền, app tự mở khóa.
   Chạy: node scripts/order-test.js (CHI_MAY_CHU=1: chỉ phần 1). KHÔNG gọi máy chủ thật. */
const fs = require('fs'), vm = require('vm'), crypto = require('crypto'), path = require('path'), http = require('http');
const ORIGIN = process.env.ORIGIN || 'http://localhost:8765/', KEY = 'test-key-123';
let fails = 0; const check = (ok, name, info) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (!ok && info !== undefined ? '  ·  ' + JSON.stringify(info).slice(0, 400) : '')); };
const props = { MENTOR_KEY: KEY }, cache = {}, sheets = {};
const mkSheet = (name) => { const rows = []; return { rows, name, appendRow: (r) => rows.push(r.slice()), setFrozenRows() {}, deleteRow: (n) => rows.splice(n - 1, 1), hideColumns() {}, getLastRow: () => rows.length,
  getRange(a, c, nr, nc) { if (typeof a === 'string') return { createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex((r) => String(r[0]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) };
    return { getValues: () => rows.slice(a - 1, a - 1 + nr).map((r) => r.slice(c - 1, c - 1 + nc)), setValues: (v) => { v.forEach((r, i) => { rows[a - 1 + i] = r.slice(); }); } }; } }; };
const sb = { Date, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: (k) => { delete props[k]; } }) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) },
  LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
  SpreadsheetApp: { flush() {}, getActiveSpreadsheet: () => ({ getName: () => 'Test', getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet(n)) }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
  Utilities: { Charset: { UTF_8: 1 }, DigestAlgorithm: { SHA_256: 1 }, sleep() {}, getUuid: () => crypto.randomUUID(), formatDate: (d) => new Date(d).toISOString(),
    computeDigest: (a, v) => [...crypto.createHash('sha256').update(v).digest()].map((b) => (b > 127 ? b - 256 : b)) }, UrlFetchApp: { fetch() { throw new Error('không gọi mạng'); } } };
vm.createContext(sb); ['mentor.gs', 'afi-luat.gs', 'afi.gs', 'order.gs', 'hoi.gs', 'tk.gs', 'ma.gs', 'nv.gs'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script', f), 'utf8'), sb));
const gas = (p) => { try { const cam = require('./ten-cam.js')(p); if (cam) throw new Error('Google từ chối tên trường ' + cam); return sb.mentorRoute({ parameter: p }).s; } catch (e) { return JSON.stringify({ ok: false, error: String(e.message) }); } };
const api = (act, p) => { const o = { action: 'mentor_ord_' + act }; Object.keys(p || {}).forEach((k) => { o[k] = String(p[k]); }); return JSON.parse(gas(o)); };
const tok = () => crypto.randomBytes(16).toString('hex');

/* ---------- Phần 1: luật máy chủ ---------- */
const T = tok(), base = { id: 'ABC123', tok: T, total: 805000, ref: 'TT ABC123', name: 'Nguyễn Văn A', phone: '0912345678', email: 'a@b.vn', what: 'Lộ trình VSTEP 6 tháng' };
check(api('ping').ord === 1, 'ping');
check(api('new', base).o.st === 'wait', 'tạo đơn: Chờ tiền');
check(api('new', base).ok && api('new', Object.assign({}, base, { tok: tok() })).error === 'id', 'gửi lại cùng tok thì đọc lại đơn; khác tok thì không đè');
check(api('get', { id: 'ABC123', tok: T }).o.st === 'wait' && api('get', { id: 'ABC123', tok: tok() }).error === 'id', 'đọc đơn cần đúng tok');
check(api('new', Object.assign({}, base, { id: 'XX11', tok: tok(), total: 0 })).error === 'bad' && api('new', Object.assign({}, base, { id: 'XX22', tok: tok(), phone: '123' })).error === 'bad', 'số tiền 0 hoặc số điện thoại sai: từ chối');
check(api('list', { key: 'sai' }).error === 'key' && api('paid', { id: 'ABC123' }).error === 'key', 'quản trị cần mật khẩu');
const L = api('list', { key: KEY }); check(L.ok && L.list.length === 1 && L.list[0].phone === '0912345678', 'quản trị thấy đơn', L);
check(api('paid', { key: KEY, id: 'ABC123', by: 'Ngân' }).o.st === 'paid' && api('get', { id: 'ABC123', tok: T }).o.st === 'paid', 'bấm Đã nhận tiền: học viên đọc thấy paid');
check(api('off', { key: KEY, id: 'ABC123' }).error === 'paid', 'đơn đã nhận tiền không hủy được');
check(api('back', { key: KEY, id: 'ABC123' }).o.st === 'wait', 'bỏ xác nhận (nhầm): về Chờ tiền');
check(api('drop', { id: 'ABC123', tok: tok() }).error === 'id' && api('drop', { id: 'ABC123', tok: T }).o.st === 'off' && api('back', { key: KEY, id: 'ABC123' }).o.st === 'wait', 'học viên đổi đơn: chỉ người có tok bỏ được đơn, nhân viên mở lại được');
{ api('paid', { key: KEY, id: 'ABC123' }); check(api('drop', { id: 'ABC123', tok: T }).o.st === 'paid', 'đơn đã nhận tiền thì đổi đơn không làm mất'); api('back', { key: KEY, id: 'ABC123' }); }
{ const K = { key: KEY, id: 'ABC123' }, g = (x) => api('lack', Object.assign({ got: x }, K)); /* khách chuyển thiếu: số đã nhận nằm ở máy chủ, đơn hủy vẫn giữ để nhớ hoàn tiền */
  check(api('lack', { id: 'ABC123', got: 1 }).error === 'key' && g(-5).error === 'bad' && g('abc').error === 'bad' && g(200000).o.got === 200000 && api('off', K).o.got === 200000 && g(0).o.got === 0 && api('back', K).o.st === 'wait', 'chuyển thiếu: ghi số đã nhận, hủy vẫn giữ, hoàn xong thì xóa');
  g(5000); check(api('get', { id: 'ABC123', tok: T }).o.got === 5000, 'chuyển thiếu: app của học viên đọc được số trung tâm đã nhận'); check(api('paid', K).o.got === 0 && g(1).error === 'bad' && api('get', { id: 'ABC123', tok: T }).o.got === 0, 'nhận đủ thì xóa ghi chú thiếu'); api('back', K); }
{ const K = { key: KEY, id: 'ABC123' }, me = () => api('get', { id: 'ABC123', tok: T }).o; /* học viên đọc: thiếu bao nhiêu, đã hủy, đã hoàn; hoàn tiền giữ số, giờ, tên */
  api('lack', Object.assign({ got: 229000 }, K)); check(me().short === 576000 && me().canceled === false, 'chuyển thiếu: học viên đọc được còn thiếu bao nhiêu', me());
  check(api('refund', K).error === 'bad' && api('refund', { id: 'ABC123' }).error === 'key', 'đơn chưa hủy hoặc thiếu mật khẩu: không ghi hoàn tiền');
  api('off', Object.assign({ by: 'Mai', why: 'đặt trùng đơn' }, K)); check(me().canceled && me().why === 'đặt trùng đơn' && !me().short && !me().refunded, 'hủy: học viên đọc canceled và lý do', me());
  const r = api('refund', Object.assign({ by: 'Hoa' }, K)).o; api('refund', K); const q = api('list', { key: KEY }).list[0];
  check(r.refunded === 229000 && r.refundBy === 'Hoa' && r.refundAt > 0 && q.refunded === 229000 && q.refundBy === 'Hoa' && !q.got && me().refunded === 229000, 'hoàn tiền: giữ số tiền, giờ, tên; bấm hai lần không cộng dồn', q);
  api('back', K); check(!me().canceled && !me().why, 'mở lại đơn: thôi báo hủy'); api('drop', { id: 'ABC123', tok: T }); check(me().st === 'off' && !me().canceled, 'học viên tự đổi đơn: không báo trung tâm hủy'); api('back', K); }
{ const K = { key: KEY, id: 'ABC123' }; /* khách đã chuyển ĐỦ tiền mà đơn phải hủy: khoản hoàn ghi được ngay lúc hủy */
  const x = api('off', Object.assign({ got: 805000 }, K)).o; check(x.got === 805000 && x.st === 'off' && api('get', { id: 'ABC123', tok: T }).o.got === 805000, 'hủy đơn đã nhận đủ tiền: giữ số phải hoàn', x);
  check(api('refund', K).o.refunded === 805000 + 229000 && !api('list', K).list[0].got, 'hoàn đủ tiền: ghi số đã hoàn, hết cần hoàn'); api('back', K);
  check(api('off', Object.assign({ got: 'abc' }, K)).error === 'bad' && api('off', Object.assign({ got: 0 }, K)).o.got === 0, 'hủy đơn: số lạ thì từ chối, 0 là chưa nhận đồng nào'); api('back', K); }
{ const h = (a, x) => JSON.parse(gas(Object.assign({ action: 'mentor_hoi_' + a }, x))), o = { id: 'r1', where: 'Buổi 1 · Câu 2', key: 'VSTEP_SESSIONS', path: [0, 'parts', 1], link: '#/a" onx="1', ed: '#/soan/khoa-hoc/vstep-b1ft/0/1/2', reason: 'Đáp án chưa đúng', text: '<b>sai</b>', name: 'An', phone: '0912345678' };
  check(h('rpadd', { o: JSON.stringify(o) }).ok && h('rpadd', { o: JSON.stringify(o) }).ok && h('rplist', { key: 'sai' }).error === 'key', 'phản ánh: học viên gửi được, đọc cần mật khẩu');
  const l = h('rplist', { key: KEY }).list; check(l.length === 1 && l[0].link === '' && l[0].ed === o.ed && !/[<>]/.test(l[0].text) && l[0].phone === o.phone, 'phản ánh: không trùng, lọc link lạ và thẻ HTML', l);
  check(h('rpset', { key: KEY, id: 'r1', st: 'fixed', by: 'Mai' }).r.status === 'fixed' && h('rpset', { key: KEY, id: 'r1', st: 'xx' }).error === 'data' && h('rplist', { key: KEY }).list[0].by === 'Mai' && h('rpdel', { key: KEY, id: 'r1' }).ok && !h('rplist', { key: KEY }).list.length, 'phản ánh: trạng thái chung mọi máy, xóa được'); }
check(sheets['Don hang'].rows[1][8] === 'Mở QR, chưa báo đã chuyển', 'đơn chỉ mới mở QR: Sheet ghi rõ chưa báo đã chuyển');
check(api('said', { id: 'ABC123', tok: tok() }).error === 'id' && api('said', { id: 'ABC123', tok: T }).ok && api('list', { key: KEY }).list[0].said > 0, 'học viên báo đã chuyển: cần đúng tok, quản trị thấy giờ báo');
const row = sheets['Don hang'].rows[1]; check(row[8] === 'Chờ tiền' && !JSON.stringify(row).includes(T), 'Sheet ghi trạng thái chữ, không lưu tok gốc');
for (let i = 0; i < 20; i++) api('new', Object.assign({}, base, { id: 'D' + i + 'AA', tok: tok() }));
check(api('new', Object.assign({}, base, { id: 'ZZZ999', tok: tok() })).error === 'many', 'một số điện thoại quá 20 đơn chờ: chặn');

/* ---------- Phần 2: trình duyệt ---------- */
(async () => {
  if (process.env.CHI_MAY_CHU) { console.log(fails ? fails + ' lỗi' : 'all passed'); process.exit(fails ? 1 : 0); }
  Object.keys(sheets).forEach((k) => delete sheets[k]);
  let guiMon = null;
  const srv = http.createServer((q, r) => { let b = ''; q.on('data', (d) => { b += d; }); q.on('end', () => { const p = Object.fromEntries(new URLSearchParams(b)); if (p.items) guiMon = p; r.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); r.end(gas(p)); }); }).listen(0);
  const API = 'http://localhost:' + srv.address().port + '/x';
  const { chromium } = require('./chu-thuong.js').muaThu(); const br = await chromium.launch(), ctx = await br.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await ctx.addInitScript((api) => { window.ITTS_TEST_API = api; }, API);
  await p.goto(ORIGIN + 'index.html#/'); await p.waitForTimeout(1200);
  await p.evaluate((api) => { const A = window.App; A.auth.sample = false; /* tài khoản mẫu không được chuyển tiền */ A.MENTOR_ROOM.api = api; Object.assign(A.PAYMENT, { qrLive: true, bankCode: 'MB', accountNo: '0123456789', accountName: 'CONG TY TEST' }); }, API);
  await p.evaluate(() => window.App.checkout({ cid: 'vstep-b2', plan: 'mo:6' })); await p.waitForTimeout(600);
  const t0 = await p.evaluate(() => document.querySelector('.co-bar b') && document.querySelector('.co-bar b').textContent);
  await p.evaluate(() => { const b = document.querySelector('[data-pay="bank"]'); if (b) b.click(); }); await p.waitForTimeout(200); await p.check('[data-co=agree]');
  await p.click('.co-bar .btn.b-r'); await p.waitForTimeout(1500);
  const st = await p.evaluate(() => ({ qr: !!document.querySelector('.co-qr img'), wait: !!document.querySelector('.co-wait'), demo: /giả lập/.test(document.body.innerText) }));
  check(st.qr && st.wait && !st.demo, 'bước chuyển khoản: QR thật, báo đang chờ trung tâm xác nhận, không còn nút giả lập', st);
  const L2 = api('list', { key: KEY }); check(L2.list.length === 1 && L2.list[0].st === 'wait' && L2.list[0].total > 0, 'đơn đã vào máy chủ (admin thấy) với số tiền ' + t0, L2);
  const mon = JSON.parse(guiMon ? guiMon.items : '[]'); check(mon.length > 0 && mon.every((x) => x.k && x.name && x.price > 0) && mon[0].cid && mon.reduce((t, x) => t + x.price, 0) >= +guiMon.total, 'đơn gửi kèm từng món: loại, mã khóa, tên, giá', mon);
  /* Vòng chấm 1: mới mở QR chưa phải đơn chờ; bấm "Tôi đã chuyển khoản" mới thành thẻ đơn ở Trang chủ (thay thẻ "chưa mua khóa nào") */
  const rt = await p.evaluate(() => App.loc.hash); await p.evaluate(() => { App.loc.hash = '#/'; }); await p.waitForTimeout(800);
  const h0 = await p.evaluate(() => ({ the: !!document.querySelector('.od-w'), chua: /chưa mua khóa nào/i.test(document.body.innerText) }));
  check(!h0.the, 'mới mở QR rồi quay lại: chưa có thẻ đơn chờ', h0);
  await p.evaluate((r) => { const w = App.ordWaits()[0]; App.ordWaitOpen(w.oid); }, rt); await p.waitForTimeout(800);
  const said = await p.evaluate(() => (document.querySelector('.co-bar .btn.b-r') || {}).innerText); await p.click('.co-bar .btn.b-r'); await p.waitForTimeout(800);
  await p.evaluate(() => { App.loc.hash = '#/'; }); await p.waitForTimeout(800);
  const h1 = await p.evaluate(() => ({ the: !!document.querySelector('.od-w'), chua: /chưa mua khóa nào/i.test(document.body.innerText), ma: (document.querySelector('.od-w') || {}).innerText }));
  check(/đã chuyển/i.test(said || '') && h1.the && !h1.chua && /xác nhận/.test(h1.ma || ''), 'bấm Tôi đã chuyển khoản: Trang chủ có thẻ đơn (mã, ai xác nhận), không còn "chưa mua khóa nào"', { said, h1 });
  check(api('list', { key: KEY }).list[0].said > 0, 'quản trị thấy học viên đã báo chuyển');
  /* Chuyển thiếu: mở lại đơn thì ô số tiền, nút Chép, mã QR, thanh đáy đều là số CÒN THIẾU */
  { const d = L2.list[0], thieu = 29000; api('lack', { key: KEY, id: d.id, got: d.total - thieu }); await p.evaluate(() => App.ordPoll()); await p.waitForTimeout(1200);
    const the = await p.evaluate(() => (document.querySelector('.od-w') || {}).innerText); await p.click('[data-ordwait]'); await p.waitForTimeout(800);
    const m = await p.evaluate(() => ({ chep: document.querySelector('.co-kv [data-copy]').dataset.copy, o: document.querySelector('.co-kv-r').innerText, qr: document.querySelector('.co-qr img').src, luu: document.querySelector('[data-qrsave]').dataset.qrsave, day: document.querySelector('.co-bar b').textContent }));
    check(/29\.000đ/.test(the || '') && m.chep === '29000' && /29\.000đ/.test(m.o) && /amount=29000\b/.test(m.qr) && m.luu === m.qr && /29\.000đ/.test(m.day), 'chuyển thiếu: xem lại đơn thấy đúng số còn thiếu ở mọi chỗ', { the, m }); await p.evaluate(() => { App.loc.hash = '#/'; }); await p.waitForTimeout(500); }
  api('paid', { key: KEY, id: L2.list[0].id });
  await p.waitForTimeout(9500);
  const done = await p.evaluate(() => ({ hash: App.loc.hash, own: window.App.COURSES.filter((c) => c.exam === 'VSTEP' && c.owned).length }));
  check(/don-hang/.test(done.hash) && done.own >= 2, 'quản trị bấm Đã nhận tiền: app tự mở cả lộ trình VSTEP, sang biên nhận', done);
  /* Đơn bị hủy: app nói rõ, cho đặt đơn mới. Quản trị mở lại đơn cũ rồi nhận tiền: vẫn mở được khóa */
  await p.evaluate(() => window.App.checkout({ cid: 'aptis-b2', plan: 'mo:2' })); await p.waitForTimeout(600); await p.evaluate(() => { const b = document.querySelector('[data-pay="bank"]'); if (b) b.click(); }); await p.waitForTimeout(200); await p.check('[data-co=agree]'); await p.click('.co-bar .btn.b-r'); await p.waitForTimeout(1500);
  const o2 = api('list', { key: KEY }).list.find((x) => x.st === 'wait'); check(!!o2, 'đơn thứ hai vào máy chủ'); if (o2) {
    api('off', { key: KEY, id: o2.id, why: 'Khách đổi gói' }); await p.waitForTimeout(9500);
    const off = await p.evaluate(() => ({ tx: document.body.innerText, bao: /đã được hủy/.test(document.body.innerText), qr: !!document.querySelector('.co-qr img'), nut: (document.querySelector('.co-bar .btn.b-r') || {}).innerText }));
    check(off.bao && /Lý do: Khách đổi gói\./.test(off.tx) && !off.qr && /Đặt đơn mới/.test(off.nut || ''), 'đơn bị hủy: báo rõ, cất mã QR, có nút Đặt đơn mới', off);
    api('back', { key: KEY, id: o2.id }); await p.evaluate(() => { location.hash = '#/'; }); await p.reload(); await p.waitForTimeout(1500); await p.evaluate((x) => { window.App.MENTOR_ROOM.api = x; }, API);
    const k1 = await p.evaluate(() => ({ minh: !!document.querySelector('.od-w') || !!(window.App.ordWaits && window.App.ordWaits().length) || Object.keys(localStorage).filter((k) => /^itts-ord-wait/.test(k)).map((k) => localStorage[k]).join('').length > 5 })); check(k1.minh, 'tải lại trang: đơn đang chờ vẫn còn', k1);
    api('paid', { key: KEY, id: o2.id }); await p.waitForTimeout(12000); const own = await p.evaluate(() => window.App.COURSES.filter((c) => c.exam === 'APTIS' && c.owned).length); check(own >= 1, 'mở lại đơn rồi nhận tiền: khóa tự mở dù học viên đã rời trang thanh toán', own); }
  /* Đơn treo (vòng chấm 1): mở QR mà chưa báo đã chuyển quá 1 ngày, hoặc gói trong đơn đã mở bằng đường khác (mã 0đ): app tự hủy */
  const T4 = tok(), T5 = tok(); api('new', { id: 'OLDQR1', tok: T4, total: 99000, phone: '0912345678', name: 'A B' }); api('new', { id: 'OWNED1', tok: T5, total: 99000, phone: '0912345678', name: 'A B' });
  await p.evaluate(([a, b]) => { const L = JSON.parse(localStorage.getItem('itts-ord-wait') || '[]'); const own = (App.COURSES.find((c) => c.owned) || {}).id; L.push({ oid: 'OLDQR1', tok: a, at: Date.now() - 2 * 864e5, tot: 99000 }, { oid: 'OWNED1', tok: b, at: Date.now(), tot: 99000, cids: [own] }); localStorage.setItem('itts-ord-wait', JSON.stringify(L)); App.ordPoll(); }, [T4, T5]);
  await p.waitForTimeout(2000);
  check(api('get', { id: 'OLDQR1', tok: T4 }).o.st === 'off' && api('get', { id: 'OWNED1', tok: T5 }).o.st === 'off' && !(await p.evaluate(() => App.ordWaits().some((w) => /OLDQR1|OWNED1/.test(w.oid)))), 'đơn treo (mở QR quá 1 ngày, hoặc gói đã mở bằng đường khác): tự hủy');
  check(!errs.length, 'không lỗi JS', errs);
  await br.close(); srv.close();
  console.log(fails ? fails + ' lỗi' : 'all passed'); process.exit(fails ? 1 : 0);
})();
