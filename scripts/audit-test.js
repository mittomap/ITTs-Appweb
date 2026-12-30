/* Lỗi đã gặp trong đợt rà 22/12/2026, giữ bài kiểm để không tái phát (docs/03 mục 4):
   chấm chữ gõ, nhập Excel, đồng hồ thi, lượt nghe, xóa tiến độ, bảo vệ chuỗi, lộ trình khi hết hạn, link hỏng,
   bản nháp admin (dấu đã chuyển đổi, xóa khóa, hai tab cùng sửa), phản ánh gộp mọi tài khoản.
   Chạy: python3 scripts/may-chu.py (ở thư mục gốc), rồi node scripts/audit-test.js  (~40 giây, cần Playwright) */
const { chromium } = require('./chu-thuong.js').hienThu(), Q = require('../src/js/qt.js'), I = require('../src/admin/import-parse.js');
const O = process.env.ORIGIN || 'http://localhost:8765/', U = O + 'index.html';
let fail = 0; const check = (c, m, i) => { console.log((c ? 'ok   ' : 'FAIL ') + m + (c || i === undefined ? '' : '  ·  ' + JSON.stringify(i))); if (!c) fail++; };

/* ---------- Không cần trình duyệt ---------- */
{ const y = [['well-known', 'well known'], ['It’s fine', "it is fine"], ["doesn't", 'does not'], ["let's", 'let us'], ["I'd go home", 'I would go home'], ["she'd left already", 'she had left already'], ['don´t', "don't"], ['20 – 30 days', '20 - 30 days']];
  const n = [['its', "it's"], ['2.5', '25'], ['-5', '5'], ["she'd go", 'she has go']];
  const bad = y.filter((x) => !Q.okText(x[0], x[1])).concat(n.filter((x) => Q.okText(x[0], x[1])));
  check(!bad.length, 'chấm chữ gõ: gạch nối, dấu nháy, viết tắt được nhận; khác nghĩa thì không', bad); }
{ const P = (a, t, o) => I.rowsToItems([['Dạng', 'Câu hỏi', 'A', 'B', 'C', 'Đáp án'], [t || 'Đúng sai', 'x'].concat(o || ['', '', ''], [a])])[0];
  check(P('FALSE').a === 1 && P('TRUE').a === 0 && P('Đúng').a === 0 && P('?').a === -1, 'nhập Excel: Đúng/Sai đọc đúng, không đọc được thì để trống');
  const c = I.convert(P('?'), 'page'); check(c.a === null && Q.err(c).length > 0, 'nhập Excel: câu Đúng/Sai thiếu đáp án thì trình soạn báo', c);
  check(P('a', 'Trắc nghiệm', ['the', 'a', 'an']).a === 1, 'nhập Excel: đáp án "a" khớp phương án "a", không hiểu thành phương án A'); }

(async () => {
  const b = await chromium.launch(), errs = [];
  const open = async (o) => { const c = await b.newContext({ viewport: { width: 1280, height: 850 } }); await c.addInitScript((o) => { if (location.protocol === 'about:') return; if (!sessionStorage.getItem('__i')) { sessionStorage.setItem('__i', '1'); if (!localStorage.getItem('__i')) { localStorage.setItem('__i', '1'); Object.keys(o.ls || {}).forEach((k) => localStorage.setItem(k, o.ls[k])); } if (o.who != null) sessionStorage.setItem('itts-login', o.who); } }, o || {}); return c; };
  const page = async (c, u) => { const p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); await p.goto(u); await p.waitForTimeout(700); return p; };
  const ACC = { 'itts-accounts': JSON.stringify([{ id: '0912345678', name: 'An', phone: '0912345678', pass: 'x' }]) };

  const app = async () => {
    const c = await open(), p = await page(c, U + '#/');
    const clk = await p.evaluate(async () => { const x = App.clk.make(0.2); let n = 0; const stop = App.clk.run(x, { end: () => n++ }); await new Promise((r) => setTimeout(r, 350)); stop(); return { n, left: x.left }; });
    check(clk.n === 0 && clk.left === 0, 'đồng hồ thi: bấm nộp đúng lúc hết giờ không nộp thêm lần nữa', clk);
    /* file nghe không mở được: trả lại lượt nghe (thi thử VSTEP) */
    const T = await p.evaluate(() => { const M = App.MOCKS.find((x) => !x.secs && App.examOf(x) === 'VSTEP'); App.tts.play = function (t, cb) { this.failed = !!window.__bad; setTimeout(cb, 60); return true; }; return M.id; });
    await p.evaluate((id) => { location.hash = App.url.mock(id); }, T); await p.waitForTimeout(500);
    await p.click('[data-act=start]'); await p.waitForTimeout(300);
    const D = () => p.evaluate((id) => Object.keys(JSON.parse(localStorage.getItem('itts-mock-' + id)).played).length, T);
    await p.evaluate(() => { window.__bad = 1; }); await p.click('[data-play]'); await p.waitForTimeout(250); const a = await D();
    await p.evaluate(() => { window.__bad = 0; }); await p.click('[data-play]'); await p.waitForTimeout(250);
    check(a === 0 && await D() === 1, 'thi thử: file nghe lỗi thì không mất lượt nghe');
    /* đang thi thì app giữ người làm bài lại: mở trang mới rồi mới thử các đường dẫn */
    const moi = async (h) => { await p.goto('about:blank'); await p.goto(U + h); await p.waitForTimeout(500); };
    for (const h of ['#/luyen-tap/doc/%E1%BA', '#/thi-thu/%E1%BA', '#/module/tu-vung/%E1%BA']) { await moi(h); check(await p.evaluate(() => !!document.getElementById('view') && document.getElementById('view').innerText.length > 50), 'link bị cắt giữa chừng: app vẫn chạy (' + h.split('/')[1] + ')'); }
    /* lộ trình khi khóa hết hạn */
    const pl = await p.evaluate(async () => { const s = App.store.get(); s.profile.examDate = App.dayKey(new Date(Date.now() + 40 * 864e5)); s.plan = null; App.account(); s.account.items = s.account.items.filter((i) => !/^toeic/.test(i.cid)); App.COURSES.forEach((c) => { if (c.exam === 'TOEIC') c.owned = false; }); /* TOEIC tính hạn từ ngày mở đủ bài, không hết hạn được */ s.account.items.forEach((i) => { i.at = Date.now() - 900 * 864e5; i.ext = 0; i.extD = 0; }); App.store.save(); location.hash = '#/lo-trinh'; for (let i = 0; i < 40 && !document.querySelector('#view [data-renew]'); i++) await new Promise((r) => setTimeout(r, 100)); return { exp: !!document.querySelector('#view [data-renew]'), at: App.loc.hash, txt: document.querySelector('#view').innerText.slice(0, 300), hoc: [...document.querySelectorAll('.pl-day li, .pl-task')].filter((x) => /Học Buổi/.test(x.textContent)).length, acc: App.courseAccess(App.myCourse()) }; });
    check(pl.exp && pl.hoc <= 7 && pl.acc === 'exp', 'lộ trình: khóa hết hạn thì có nút Gia hạn, không xếp buổi đang khóa', pl);
    /* xóa tiến độ giữ khóa đã mua */
    const rs = await p.evaluate(() => { const s = App.store.get(); s.account.items.forEach((i) => { i.at = Date.now(); }); s.orders = [{ id: 'X1' }]; s.xp = 500; localStorage.setItem('itts-vocab', '{"a":1}'); const n = s.account.items.length; App.store.reset(); const t = App.store.get(); return { n, items: t.account.items.length, own: (t.ownedCourses || []).length, od: t.orders.length, xp: t.xp, v: localStorage.getItem('itts-vocab') }; });
    check(rs.items === rs.n && rs.n > 0 && rs.od === 1 && rs.xp === undefined && rs.v === null, 'xóa tiến độ: khóa đã mua, đơn còn nguyên; bài học, từ vựng về 0', rs);
    /* bảo vệ chuỗi */
    const sk = await p.evaluate(async () => { const s = App.store.get(), d = (n) => App.dayKey(new Date(Date.now() - n * 864e5)); s.activity = { [d(2)]: 5, [d(3)]: 5, [d(4)]: 5 }; s.streakShield = 1; s.shieldDays = {}; App.store.save(); App.showStreak(); await new Promise((r) => setTimeout(r, 200)); const a = { n: App.store.streak(), sh: App.store.get().streakShield }; document.querySelector('.dlg-x').click(); return a; });
    check(sk.n === 3 && sk.sh === 0, 'bảo vệ chuỗi: lỡ một ngày thì tự dùng lượt, chuỗi giữ nguyên', sk);
    await c.close();
  };

  const draft = async () => {
    const mk = (mv) => ({ ls: { 'itts-admin-preview': '1' }, mv }), get = async (d) => { const c = await open({ ls: { 'itts-admin-draft': JSON.stringify(d) } }), p = await page(c, U + '#/khoa-hoc'); const r = await p.evaluate(() => ({ t: App.MENTOR_ROOM.turnMins, tel: App.CONTACT.hotline, n: App.COURSES.map((x) => x.id), ok: document.getElementById('app').innerText.length > 100 })); r.p = p; r.c = c; return r; };
    const c0 = await open(), p0 = await page(c0, U + '#/'); const base = await p0.evaluate(() => JSON.parse(JSON.stringify({ M: App.MENTOR_ROOM, C: App.CONTACT, K: App.COURSES, S: App.contentStamp('COURSES') }))); await c0.close(); void mk;
    const D = { MENTOR_ROOM: Object.assign({}, base.M, { turnMins: 15 }), CONTACT: Object.assign({}, base.C, { hotline: '' }), COURSES: base.K.filter((x) => x.id !== 'aptis-b2') };
    const cu = await get(D), moi = await get(Object.assign({ _mv: { MENTOR_ROOM: 1, CONTACT: 1, COURSES: base.S } }, D));
    check(cu.t === 10 && cu.tel && cu.n.includes('aptis-b2'), 'bản nháp cũ: vẫn được chuyển đổi như trước', { t: cu.t, tel: cu.tel });
    check(moi.t === 15 && moi.tel === '' && !moi.n.includes('aptis-b2'), 'bản nháp mới: lượt 15 phút, bỏ số điện thoại, xóa khóa đều giữ đúng ý người sửa', { t: moi.t, tel: moi.tel });
    for (const h of ['#/', '#/khoa-hoc', '#/chon-lo-trinh', '#/chon-lo-trinh/aptis', '#/thi-thu', '#/luyen-tap', '#/tien-do', '#/ho-so', '#/khoa-hoc/aptis-b2']) { await moi.p.evaluate((h) => { location.hash = h; }, h); await moi.p.waitForTimeout(200); }
    check(await moi.p.evaluate(() => document.getElementById('app').innerText.length > 50), 'đã xóa một khóa: các trang vẫn mở'); await cu.c.close(); await moi.c.close();
  };

  const adm = async () => {
    const c = await open({ who: 'admin' }), a = await page(c, O + 'admin.html#/'), z = await page(c, O + 'admin.html#/');
    await a.waitForFunction(() => window.App && App.adm); await z.waitForFunction(() => window.App && App.adm);
    await a.evaluate(() => { App.adm.W.PRACTICE[0].title = 'Tab A'; App.adm.saveKeys(['PRACTICE']); });
    /* bộ nhớ trình duyệt sang tab khác mất vài mili giây (máy CI chậm thì lâu hơn): người thật chuyển tab chậm hơn thế nhiều, nên đợi tab kia đọc được rồi mới sửa tiếp */
    const thay = (p, chu) => p.waitForFunction((t) => (localStorage.getItem('itts-admin-draft') || '').includes(t), chu, { timeout: 15000 }); await thay(z, 'Tab A');
    await z.evaluate(() => { App.adm.W.CONTACT.brand = 'Tab B'; App.adm.saveKeys(['CONTACT']); }); await z.waitForTimeout(200);
    await z.evaluate(() => { App.adm.W.PRACTICE[1].title = 'Tab B'; App.adm.saveKeys(['PRACTICE']); }); await a.waitForFunction(() => App.adm.W.PRACTICE[1].title === 'Tab B', null, { timeout: 15000 }).catch(() => {});
    const d = await a.evaluate(() => { const x = JSON.parse(localStorage.getItem('itts-admin-draft')); return [x.PRACTICE[0].title, x.PRACTICE[1].title, x.CONTACT.brand, App.adm.W.PRACTICE[1].title, !!x._mv.PRACTICE]; });
    check(d.join() === 'Tab A,Tab B,Tab B,Tab B,true', 'admin mở hai tab: sửa ở tab nào cũng còn, hai tab thấy phần của nhau', d);
    /* sửa cùng một mục mà tab kia chưa kịp nhận: trộn theo từng ô */
    const m = await a.evaluate(() => { const k = 'itts-admin-draft', x = JSON.parse(localStorage.getItem(k)); x.PRACTICE[2].title = 'Tab C'; localStorage.setItem(k, JSON.stringify(x)); App.adm.W.PRACTICE[3].title = 'Tab A2'; App.adm.saveKeys(['PRACTICE']); const y = JSON.parse(localStorage.getItem(k)).PRACTICE; return [y[2].title, y[3].title]; });
    check(m.join() === 'Tab C,Tab A2', 'admin: cùng sửa danh sách đề ở hai tab thì trộn từng đề, không đè nhau', m);
    /* nội dung buổi hơn 5 triệu ký tự: nháp chỉ cất buổi đã sửa, app ghép lại đủ (22/12/2026: cất nguyên thì trang quản trị không lưu được gì) */
    const g = await a.evaluate(() => { const W = App.adm.W, k = 'itts-admin-draft'; W.COURSE_SESSIONS['aptis-b1ft'][1].title = 'Buổi vừa sửa'; W.COURSE_SESSIONS['vstep-b2ft'].splice(3, 1); W.VSTEP_SESSIONS[2].title = 'B1 vừa sửa'; const r = App.adm.saveKeys(['COURSE_SESSIONS', 'VSTEP_SESSIONS']); const x = JSON.parse(localStorage.getItem(k)); return { r, kb: Math.round((JSON.stringify(x.COURSE_SESSIONS).length + JSON.stringify(x.VSTEP_SESSIONS).length) / 1024), sua: x.COURSE_SESSIONS['aptis-b1ft'][1].title, mo: App.adm.W.COURSE_SESSIONS['aptis-b1ft'][2].parts.length > 3 }; });
    check(g.r !== -1 && g.kb < 400 && g.sua === 'Buổi vừa sửa' && g.mo, 'admin: sửa buổi học lưu được, nháp chỉ cất buổi đã sửa', g);
    const v = await page(c, U + '#/khoa-hoc/aptis-b1ft'); await v.waitForFunction(() => App.sessionsFull(), null, { timeout: 15000 }); const h = await v.evaluate(() => { const C = App.COURSE_SESSIONS, B = C['aptis-b1ft']; return { t: B[1].title, du: B.length === 24 && B.every((s) => s.parts.every((p) => p.pages.every((x) => Object.keys(x).length > 1))), b2: C['vstep-b2ft'].length, b1: App.VSTEP_SESSIONS[2].title, a2: C['vstep-a2ft'].length }; });
    check(h.t === 'Buổi vừa sửa' && h.du && h.b2 === 29 && h.b1 === 'B1 vừa sửa' && h.a2 === 24, 'app mở bản nháp: buổi đã sửa đúng, buổi khác đủ nội dung, buổi đã xóa không hiện lại', h);
    const y = await v.evaluate(() => { App.applyContent(JSON.parse(localStorage.getItem('itts-admin-draft'))); return [App.sessionsFull(), App.COURSE_SESSIONS['aptis-b1ft'][1].title, App.COURSE_SESSIONS['aptis-b2ft'][0].parts[0].pages[0].kind && Object.keys(App.COURSE_SESSIONS['aptis-b2ft'][0].parts[0].pages[0]).length > 1]; }); check(y.join() === 'true,Buổi vừa sửa,true', 'app: bật Sửa trực tiếp sau khi trang đã tải xong, buổi học không quay về khung', y); await v.close();
    const u = await a.evaluate(() => { App.adm.W.COURSE_SESSIONS['aptis-b1ft'][4].title = 'Chưa lưu'; const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); const x = localStorage.getItem('itts-admin-unsaved') || ''; App.adm.saveKeys(['COURSE_SESSIONS']); return [x.includes('Chưa lưu'), x.length < 4e5]; }); check(u.join() === 'true,true', 'admin: buổi đang sửa chưa lưu vẫn cất được để khôi phục', u);
    const q = await a.evaluate(() => { const s = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error('QuotaExceededError'); }; App.adm.W.PRACTICE[0].title = 'x'; const r = App.adm.saveKeys(['PRACTICE']); Storage.prototype.setItem = s; return { r, t: document.body.innerText.includes('Chưa lưu được') }; });
    check(q.r === -1 && q.t, 'admin: hết bộ nhớ thì báo chưa lưu, không báo đã lưu', q);
    await c.close();
    /* phản ánh của học viên có tài khoản riêng: admin thấy, đổi trạng thái ghi về đúng chỗ */
    const c2 = await open({ who: '0912345678', ls: ACC }), s = await page(c2, U + '#/'); await s.evaluate(() => App.saveReports([{ id: 'r1', at: Date.now(), where: 'Câu 1', status: 'new' }]));
    const ad = await c2.newPage(); await ad.addInitScript(() => sessionStorage.setItem('itts-login', 'admin')); await ad.goto(O + 'admin.html#/'); await ad.waitForTimeout(600);
    const r = await ad.evaluate(() => { const L = App.reports(), n = L.length; if (n) { L.find((x) => x.id === 'r1').status = 'done'; App.saveReports(L); } return n; });
    check(r >= 1 && await s.evaluate(() => App.reports()[0].status === 'done' && App.reports().length === 1), 'phản ánh từ tài khoản riêng: admin thấy và xử lý được', r); await c2.close();
  };
  await Promise.all([app(), draft(), adm()].map((x) => x.catch((e) => check(false, String(e.message).split('\n')[0]))));
  check(!errs.length, 'không lỗi JS', errs.slice(0, 3)); await b.close();
  console.log(fail ? fail + ' lỗi' : 'all passed'); process.exit(fail ? 1 : 0);
})();
