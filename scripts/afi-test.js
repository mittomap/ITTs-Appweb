/* Bộ kiểm luồng [afi] phía app (docs/luong/afi.md): người từ web sang tạo tài khoản, nhập mã khi đã đăng nhập, mức tài trợ dưới 100%, thu hồi, và Apps Script chuyển dữ liệu cũ sang web.
   Luật của danh sách mã (trần, phân công, quyền) kiểm ở repo itts-app-web-info: node scripts/tai-tro-test.js. Ở đây web là bản giả (scripts/web-tai-tro-gia.js), không gọi mạng thật.
   Chạy: python3 scripts/may-chu.py & node scripts/afi-test.js. Biến môi trường: ORIGIN, SHOT=thư mục lưu ảnh. */
const fs = require('fs'), vm = require('vm'), crypto = require('crypto'), path = require('path');
const ORIGIN = process.env.ORIGIN || 'http://localhost:8765/', SHOT = process.env.SHOT || '', KEY = 'test-key-123';
let fails = 0; const check = (ok, name, info) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (!ok && info !== undefined ? '  ·  ' + JSON.stringify(info).slice(0, 400) : '')); };

/* ---------- Máy chủ cũ (Apps Script): chuyển dữ liệu một lần, rồi chỉ chuyển tiếp ---------- */
const gui = []; let tra = () => ({ ok: true });
const props = { MENTOR_KEY: KEY, AFI_SEED: '1', AFI_EXAMS: '["VSTEP","APTIS"]', AFI_COM: '{"on":false}', AFI_GONE: 'AAAAAAAA' }, cache = {}, sheets = {};
const mkSheet = (name) => { const rows = []; return { rows, name, appendRow: (r) => rows.push(r.slice()), setFrozenRows() {}, hideColumns() {}, getLastRow: () => rows.length, deleteRow: (i) => rows.splice(i - 1, 1), deleteRows: (i, n) => rows.splice(i - 1, n), max: 40, getMaxRows() { return this.max; }, copyTo() { const c = mkSheet(''); c.rows.push(...rows.map((r) => r.slice())); return { setName(n) { c.name = n; sheets[n] = c; return this; }, hideSheet() { return this; } }; }, insertRowsAfter(a, n) { this.max += n; },
  getRange(a, c, nr, nc) { if (typeof a === 'string') return { createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex((r) => String(r[0]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) };
    return { getValues: () => rows.slice(a - 1, a - 1 + nr).map((r) => r.slice(c - 1, c - 1 + nc)), setValues: (v) => { if (a - 1 + nr > sheets[name].max) throw new Error('hết dòng lưới'); if (v.length !== nr || v.some((r) => r.length !== nc)) throw new Error('setValues sai cỡ'); v.forEach((r, i) => { rows[a - 1 + i] = r.slice(); }); } }; } }; };
let NOW = 0, flushes = 0; class D2 extends Date { constructor(...a) { if (a.length) super(...a); else super(D2.now()); } static now() { return Date.now() + NOW; } }
const sb = { Date: D2, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: (k) => { delete props[k]; } }) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) },
  LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
  SpreadsheetApp: { flush() { flushes++; }, getActiveSpreadsheet: () => ({ getName: () => 'Test', getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet(n)) }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
  Utilities: { Charset: { UTF_8: 1 }, DigestAlgorithm: { SHA_256: 1 }, sleep() {}, getUuid: () => crypto.randomUUID(), formatDate: (d) => new Date(d).toISOString(),
    computeDigest: (a, v) => [...crypto.createHash('sha256').update(v).digest()].map((b) => (b > 127 ? b - 256 : b)) }, UrlFetchApp: { fetch(u, o) { gui.push({ u, p: o.payload }); return { getContentText: () => JSON.stringify(tra(o.payload)) }; } } };
vm.createContext(sb); ['mentor.gs', 'afi.gs'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script', f), 'utf8'), sb));
const goiCu = (p) => { try { const cam = require('./ten-cam.js')(p); if (cam) throw new Error('Google từ chối tên trường ' + cam); return JSON.parse(sb.mentorRoute({ parameter: p }).s); } catch (e) { return { ok: false, error: String(e.message) }; } };

const chuyen = () => {
  const put = (n, w, L) => { sheets[n] = mkSheet(n); sheets[n].rows.push(Array(w).fill('đầu')); L.forEach((x) => sheets[n].rows.push(Array(w - 1).fill('x').concat(typeof x === 'string' ? x : JSON.stringify(x)))); };
  put('Tai tro chuong trinh', 7, [{ id: 'van-hien', name: 'ĐH Văn Hiến' }]); put('Tai tro truong nhom', 6, [{ id: 'l1', name: 'Nam' }]); put('Tai tro suat', 9, [{ id: 'g1', c: 'KAAAAAAA' }, '{hỏng']);
  const n = 'a'.repeat(48);
  check(goiCu({ action: 'mentor_afi_chuyen', n: 'ngan' }).error === 'action' && !gui.length, 'chuyển dữ liệu: chuỗi sai khuôn thì không gửi gì');
  check(goiCu({ action: 'mentor_afi_chuyen', n }).error === 'data' && !gui.length, 'chuyển dữ liệu: có dòng hỏng thì dừng, không chuyển thiếu mã');
  sheets['Tai tro suat'].rows.pop(); const r = goiCu({ action: 'mentor_afi_chuyen', n }), d = JSON.parse(gui[0].p.data);
  check(r.ok && Object.keys(r).join() === 'ok,n' && gui[0].u === 'https://thetutors.edu.vn/api/tai-tro' && gui[0].p.n === n && d.P.length === 1 && d.L.length === 1 && d.G[0].c === 'KAAAAAAA' && d.S.seed === 1 && d.S.exams.length === 2 && d.S.gone[0] === 'AAAAAAAA', 'chuyển dữ liệu: đủ ba bảng và cài đặt, gửi thẳng tới web, không trả cho người gọi', [r, d]);
  gui.length = 0; tra = () => ({ ok: true, nhap: { ma: 1 } }); check(goiCu({ action: 'mentor_afi_chuyen', n: 'b'.repeat(48) }).error === 'done' && gui.length === 1 && gui[0].p.action === 'ping', 'đã chuyển rồi thì không gửi lại');
  gui.length = 0; tra = () => ({ ok: true, g: { code: 'KAAAAAAA' } }); check(goiCu({ action: 'mentor_afi_look', code: 'TV-KAAAAAAA', key: KEY }).g.code === 'KAAAAAAA' && gui[0].p.action === 'look' && !('key' in gui[0].p), 'app bản cũ gọi vào: chuyển tiếp sang web, không kèm mật khẩu');
  gui.length = 0; check(goiCu({ action: 'mentor_afi_admin', key: KEY }).error === 'moved' && !gui.length, 'lệnh quản trị cũ: báo đã chuyển');
  sb.afiQuen('0901234567'); check(gui[0].p.action === 'quen' && gui[0].p.k === n && gui[0].p.phone === '0901234567', 'cấp lại mật khẩu: báo web');
};

const ui = async () => {
  const { chromium } = require('./chu-thuong.js'), web = require('./web-tai-tro-gia')(), b = await chromium.launch(), errs = [];
  const ctx = async (w, who) => { const c = await b.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: w < 600 ? 2 : 1, isMobile: w < 600, hasTouch: w < 600 }); await web.noi(c);
    await c.route(/script\.google\.com|googleusercontent/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":false,"error":"action"}' }));
    await c.addInitScript((who) => { try { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', who); ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); } catch (e) { /* bỏ qua */ } }, who);
    const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.setDefaultTimeout(9000); return p; };
  let SN = 0; const shot = async (p, n) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await p.waitForTimeout(400); await p.screenshot({ path: path.join(SHOT, String(++SN).padStart(2, '0') + '-' + n + '.png') }); } };
  const wide = async (p, n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); check(o <= 1, n + ': không tràn ngang', o); };
  const has = (p, t) => p.locator('body').innerText().then((x) => x.includes(t)), wait = (p, t) => p.waitForFunction((t) => document.body.innerText.toLowerCase().includes(t.toLowerCase()), t).then(() => true, () => false);
  const P = ORIGIN + 'index.html#/thanh-vien-dac-biet', HAI = { cids: ['lt-VSTEP', 'lt-APTIS'], pick: 'one' } /* cùng một gói: không phải chọn */, MOT = { cids: ['lt-VSTEP', 'lt-TOEIC'], pick: 'one' }, sangWeb = (p, u) => p.waitForURL('https://thetutors.edu.vn' + u).then(() => true, () => false);
  const dien = async (p, n, ph) => { await p.fill('#lg-n', n); if (ph) await p.fill('#lg-ph', ph); await p.fill('#lg-pw', 'matkhau1'); await p.fill('#lg-pw2', 'matkhau1'); }, tao = (p) => Promise.all([p.waitForNavigation(), p.click('.lg-go')]);

  /* Khách chưa qua web: mọi đường cũ trong app dẫn sang web */
  { const k = await ctx(390, ''), c = web.ma(MOT); await k.goto(P); check(await sangWeb(k, '/thanh-vien-dac-biet/'), 'khách mở trang nhập mã cũ: sang web', k.url());
    await k.goto(P + '/TV-' + c); check(await sangWeb(k, '/thanh-vien-dac-biet/TV-' + c), 'khách mở link, QR cũ: sang web kèm mã', k.url());
    await k.goto(P + '/truong-nhom'); check(await sangWeb(k, '/thanh-vien-dac-biet/truong-nhom'), 'trang trưởng nhóm cũ: sang web', k.url());
    await k.goto(P + '/TV-' + c + '?ve=' + 'x'.repeat(32)); check(await sangWeb(k, '/thanh-vien-dac-biet/TV-' + c), 'vé sai: về web làm lại', k.url()); await k.context().close(); }

  /* Từ web sang, chưa có tài khoản */
  const C1 = web.ma(HAI), V1 = web.goi('hold', { code: C1, phone: '0901234567', cid: 'lt-APTIS' }).ve, m = await ctx(390, '');
  await m.goto(P + '/TV-' + C1 + '?ve=' + V1); await m.waitForSelector('#lg-ph'); check(await m.inputValue('#lg-ph') === '0901234567' && !(await m.locator('#lg-code').count()) && await has(m, 'Voucher TV-' + C1 + ' mở ngay'), 'từ web sang: hộp Tạo tài khoản mở sẵn, điền số, báo voucher sẽ mở, không hỏi mã'); await shot(m, 'dt-tu-web-sang'); await wide(m, 'từ web sang');
  await m.click('.lg-dlg .dlg-x'); check(await wait(m, 'Gói VSTEP và APTIS') && !(await m.locator('[name=afi-cid]').count()), 'đóng hộp: voucher ghi gói VSTEP và APTIS, không hỏi chọn kỳ thi'); await shot(m, 'dt-dong-hop'); await m.click('[data-login=afi].b-r');
  await dien(m, 'Nguyễn Văn An'); await tao(m); check(await wait(m, 'Đã mở gói VSTEP và APTIS'), 'tạo tài khoản xong là khóa tự mở, không nhập lại mã, không chọn lại'); await shot(m, 'dt-da-mo');
  check(await m.evaluate(() => { const L = App.account().items; return L.length > 0 && L.every((i) => i.left > 0 && ['VSTEP', 'APTIS'].includes(App.findCourse(i.cid).exam)) && ['VSTEP', 'APTIS'].every((x) => L.some((i) => App.findCourse(i.cid).exam === x)) && App.store.get().orders[0].total === 0; }), 'mở mọi chặng của cả VSTEP và APTIS'); check(web.G[C1].n === 'Nguyễn Văn An' && web.G[C1].got[0] === 'lt-APTIS', 'máy chủ ghi đúng người, đúng khóa');
  await m.reload(); await wait(m, 'Đã mở'); check(await m.evaluate(() => App.account().items.every((i) => i.left < 200)), 'tải lại không cộng thêm'); await m.click('.afi-pg a.b-r'); await m.waitForTimeout(600); check(/khoa-hoc\/$/.test(m.url()), 'Vào học tới Khóa học', m.url());
  await m.goto(ORIGIN + 'index.html#/khoa-hoc/toeic-450'); check(await wait(m, 'không áp dụng cho TOEIC'), 'xem kỳ thi ngoài voucher: nói rõ, giá như bình thường');

  /* Gõ nhầm số trên web, sửa lúc tạo tài khoản */
  { const c = web.ma(), v = web.goi('hold', { code: c, phone: '0900000001', cid: '' }).ve, p = await ctx(1366, ''); await p.goto(P + '/TV-' + c + '?ve=' + v); await p.waitForSelector('#lg-ph'); await shot(p, 'mt-tu-web-sang'); await dien(p, 'Lê Bình', '0900000002'); await tao(p); check(await wait(p, 'Đã mở gói VSTEP và APTIS') && web.G[c].ph === '0900000002', 'gõ nhầm số trên web: sửa ở hộp Tạo tài khoản vẫn mở được', web.G[c].ph);
    /* Đã có tài khoản, đang đăng nhập, từ web sang bằng số khác: một nút, không tự ý mở vào tài khoản đang dùng */
    const c2 = web.ma(MOT), v2 = web.goi('hold', { code: c2, phone: '0909999999', cid: 'lt-TOEIC' }).ve; await p.goto(P + '/TV-' + c2 + '?ve=' + v2); check(await wait(p, 'Dùng cho tài khoản Lê Bình') && !(await p.locator('[name=afi-cid]').count()), 'đang đăng nhập: hiện rõ dùng cho tài khoản nào'); await shot(p, 'mt-dang-dang-nhap'); await p.click('[data-afiform=act] .b-r'); check(await wait(p, 'Đã mở gói TOEIC'), 'đang đăng nhập: bấm một nút là mở');
    /* Nhập mã trong app khi đã đăng nhập */
    await p.goto(ORIGIN + 'index.html#/ho-so'); await p.click('#lich-su-mua a[href$="thanh-vien-dac-biet"]'); await p.waitForSelector('#afi-code'); await shot(p, 'mt-nhap-ma'); await p.fill('#afi-code', 'tv 123'); await p.click('[data-afiform=code] .b-r'); check(await wait(p, '8 ký tự'), 'nhập mã: mã ngắn'); await p.fill('#afi-code', 'TV-AAAAAAAA'); await p.click('[data-afiform=code] .b-r'); check(await wait(p, 'Không tìm thấy mã'), 'nhập mã: mã lạ');
    const c3 = web.ma(MOT); await p.fill('#afi-code', c3.toLowerCase()); await p.click('[data-afiform=code] .b-r'); await p.waitForSelector('[name=afi-cid]'); await p.click('[data-afiform=act] .b-r'); check(await wait(p, 'chọn một khóa học trước'), 'chưa chọn khóa mà bấm: báo tại chỗ'); await p.click('[name=afi-cid][value=lt-VSTEP]'); await p.click('[data-afiform=act] .b-r'); check(await wait(p, 'Đã cộng thêm 6 tháng') && await p.evaluate(() => App.account().items.find((x) => x.cid === 'vstep-b1').left > 330), 'khóa còn hạn: cộng thêm tháng');
    await p.goto(P); await p.waitForSelector('#afi-code'); await p.fill('#afi-code', 'TN-SMVH-2026-SAOM'); await p.click('[data-afiform=code] .b-r'); check(await sangWeb(p, '/thanh-vien-dac-biet/truong-nhom'), 'nhập mã trưởng nhóm: sang trang trưởng nhóm trên web');
    /* Mã người khác đã dùng */
    await p.goto(P + '/TV-' + C1); check(await wait(p, 'đuôi 567') && !(await p.locator('[data-afiform=act]').count()) && await has(p, 'Đổi tài khoản'), 'mã đã có người dùng: nói rõ, không có nút mở'); await shot(p, 'mt-ma-da-dung'); await p.context().close();
    const g = await ctx(390, ''); await g.goto(P + '/TV-' + C1); check(await wait(g, 'đuôi 567') && g.url().startsWith(ORIGIN), 'khách mở mã đã dùng: ở lại app để đăng nhập, không chạy vòng', g.url()); await g.context().close(); }

  /* Hộp Tạo tài khoản không có ô mã, nút điền mã (anh bỏ 27/12/2026). Mã chỉ vào từ link voucher */
  { const s = await ctx(1366, ''), c = web.ma(MOT), er = (t, n) => s.waitForFunction((t) => ((document.querySelector('.lg-form .er-err') || {}).innerText || '').includes(t), t).then(() => true, () => false).then((o) => check(o, n));
    await s.goto(ORIGIN + 'index.html#/'); await s.waitForTimeout(800); await s.evaluate(() => App.loginDlg('', 'signup')); check(!/kích hoạt|voucher/i.test(await s.locator('.lg-dlg').innerText()) && (await s.locator('.lg-dlg input').count()) === 4, 'tạo tài khoản: chỉ họ tên, số điện thoại, mật khẩu, nhập lại mật khẩu, không nhắc mã');
    await s.goto(P + '/TV-' + C1); await s.click('[data-login=afi][data-login-tab=signup]'); await dien(s, 'Võ Dũng', '0944444444'); await s.click('.lg-go'); await er('đuôi 567', 'mã đã có người dùng: tạo tài khoản bằng số khác thì báo tại ô số điện thoại'); check(await s.evaluate(() => App.auth.guest && !localStorage.getItem('itts-accounts')), 'sai số thì chưa tạo tài khoản');
    const v = web.goi('hold', { code: c, phone: '0944444444', cid: '' }).ve; await s.goto('about:blank'); await s.goto(P + '/TV-' + c + '?ve=' + v); await s.waitForSelector('#lg-ph'); await dien(s, 'Võ Dũng'); await tao(s); check(await wait(s, 'Đã nhận voucher') && (await s.locator('[name=afi-cid]').count()) === 2 && !(await has(s, 'Đã mở')) && web.G[c].acc === 1, 'voucher chưa chọn khóa: báo đã nhận voucher, mời chọn khóa, chưa nói đã mở');
    await s.goto(ORIGIN + 'index.html#/khoa-hoc'); check(await wait(s, 'chưa chọn khóa học'), 'bỏ dở: Khóa học nhắc'); await s.click('.exp-note a:has-text("Chọn khóa học")'); await s.click('[name=afi-cid][value=lt-VSTEP]'); await s.click('[data-afiform=act] .b-r'); check(await wait(s, 'Đã mở gói VSTEP và APTIS'), 'chọn xong mới báo đã mở');
    /* Ô mã ở trang thanh toán */
    const c2 = web.ma(); await s.evaluate(() => App.checkout({ items: [{ cid: 'vstep-b1', plan: 'mo:1' }] })); await s.fill('#co-promo', 'TV-' + c2); await s.click('[data-promo]'); check(await wait(s, 'Đã cộng thêm 6 tháng') && s.url().includes(c2), 'thanh toán: nhập mã tài trợ thì mở luôn', s.url());
    /* Đăng nhập lại khi đang có vé */
    const c3 = web.ma({ pct: 50, months: 3 }), v3 = web.goi('hold', { code: c3, phone: '0944444444' }).ve; await s.evaluate((u) => { sessionStorage.setItem('itts-login', ''); localStorage.removeItem('itts-login-last'); location.hash = u; location.reload(); }, '#/thanh-vien-dac-biet/TV-' + c3 + '?ve=' + v3); await s.waitForSelector('#lg-ph'); await dien(s, 'Võ Dũng'); await s.click('.lg-go'); await s.waitForSelector('#lg-p'); check(await s.inputValue('#lg-u') === '0944444444' && await has(s, 'Số này đã có tài khoản'), 'từ web sang, số đã có tài khoản: tự sang thẻ Đăng nhập, điền sẵn số'); await s.fill('#lg-p', 'matkhau1'); await tao(s); check(await wait(s, 'Đã nhận mức giảm 50%'), 'đã có tài khoản: đăng nhập ngay trong hộp, mã được dùng luôn'); await s.context().close(); }

  /* Tài khoản mẫu không nuốt mã của người thật */
  { const d = await ctx(1366, 'demo'), c = web.ma(); await d.goto(P + '/TV-' + c); check(await wait(d, 'tài khoản mẫu') && !(await d.locator('[data-afiform=act]').count()) && web.goi('look', { code: c }).g.st === 'new', 'tài khoản mẫu không dùng được mã');
    await d.evaluate(() => { App.AFI.on = false; location.hash = '#/thanh-vien-dac-biet'; }); check(await wait(d, 'tạm nghỉ'), 'tắt trang'); await d.context().close(); }

  /* Dưới 100%: qua thanh toán, mất mạng lúc báo đã trả */
  { const c = web.ma({ pct: 50, months: 3 }), v = web.goi('hold', { code: c, phone: '0933333333' }).ve, h = await ctx(390, ''); await h.goto(P + '/TV-' + c + '?ve=' + v); await h.waitForSelector('#lg-ph'); await dien(h, 'Phạm Chi'); await tao(h); check(await wait(h, 'Thanh toán phần còn lại'), 'giảm 50%: tạo tài khoản xong nhận luôn mức giảm'); await shot(h, 'dt-50');
    check(await h.evaluate(() => !(App.store.get().ownedCourses || []).includes('vstep-b2')), 'giảm 50%: chưa trả thì chưa mở'); await h.click('[data-afi=pay]'); await h.waitForTimeout(700); const due = await h.evaluate(() => App.afi.cutPrice(App.goalMonthPrice(App.GOAL, 3, 'VSTEP').price, 50)); check((await h.locator('body').innerText()).includes(due.toLocaleString('de-DE') + 'đ'), 'giảm 50%: đơn đúng nửa giá gói tháng');
    web.tat = true; await payFlow(h); check(await h.evaluate(() => (App.store.get().ownedCourses || []).includes('vstep-b2')), 'giảm 50%: trả xong thì mở'); await h.waitForTimeout(500); check(web.goi('look', { code: c }).g.st === 'claim', 'mất mạng lúc trả tiền: máy chủ chưa biết'); web.tat = false; await h.evaluate(() => App.afi.sync()); await h.waitForTimeout(600); check(web.goi('look', { code: c }).g.st === 'act' && web.G[c].amt === due, 'có mạng lại: máy chủ ghi đã thanh toán'); await h.context().close(); }

  /* Đóng tab giữa lúc kích hoạt, thu hồi, mất mạng */
  { const c = web.ma({ cids: ['lt-APTIS'] }); await m.evaluate((c) => { const st = App.store.get(); st.afiGo = { c, phone: '0901234567', cid: '' }; App.store.save(); return App.afi.sync(); }, c); await m.waitForTimeout(700); check(await m.evaluate(() => !App.store.get().afiGo && Object.keys(App.store.get().afi).length === 2), 'kích hoạt dở dang: mở app lại thì làm tiếp');
    web.thuHoi(C1); await m.evaluate(() => App.afi.sync(true)); check(await m.evaluate(() => { const i = App.account().items.find((x) => x.cid === 'aptis-b1'); return i.left > 150 && i.left < 200; }), 'thu hồi một mã: chỉ mất phần mã đó mở'); web.thuHoi(c); await m.evaluate(() => App.afi.sync(true)); check(await m.evaluate(() => !App.account().items.some((i) => i.left > 0)), 'thu hồi hết: app đóng khóa');
    await m.goto(P + '/TV-' + C1); check(await wait(m, 'đã được thu hồi'), 'thu hồi: trang nói rõ'); await shot(m, 'dt-thu-hoi');
    web.tat = true; const c4 = web.ma(); await m.goto(P + '/TV-' + c4); check(await wait(m, 'Chưa kết nối được máy chủ'), 'mất mạng: báo rõ'); web.tat = false; await m.click('[data-afi=reload]'); check(await wait(m, 'Mở khóa học'), 'thử lại được'); }

  /* Admin app: chỉ còn chữ, chỉ sang Quản trị web */
  { const a = await ctx(1366, 'admin'); for (const r of ['tai-tro', 'tai-tro-chuong-trinh/van-hien', 'tai-tro-dot-nay']) { await a.goto(ORIGIN + 'admin.html#/' + r); check(await wait(a, 'quản lý ở Quản trị web'), 'admin app ' + r + ': nói rõ đã chuyển sang Quản trị web'); } check(!(await a.locator('text=/undefined|\\{\\w+:/').count()), 'admin app: không chữ lạ'); await shot(a, 'admin-app'); await wide(a, 'admin app'); }
  check(!errs.length, 'không lỗi JS', errs); await b.close();
};
const payFlow = async (p) => { for (const [k, v] of [['name', 'Phạm Chi'], ['phone', '0933333333'], ['email', 'chi@example.com']]) { const f = p.locator('#co-' + k); if (await f.count()) await f.fill(v); }
  for (let i = 0; i < 5; i++) { if (await p.evaluate(() => (App.store.get().ownedCourses || []).includes('vstep-b2'))) return; const b = p.locator('[data-nav="1"]:visible').last(); if (await b.count()) await b.click().catch(() => {}); await p.waitForTimeout(1500); } };

(async () => { chuyen(); await ui(); console.log(fails ? `\n${fails} mục CHƯA đạt` : '\nĐạt hết'); process.exit(fails ? 1 : 0); })().catch((e) => { console.error(e); process.exit(1); });
