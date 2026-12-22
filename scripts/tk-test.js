/* Tài khoản đi theo người (tk.gs, js/dong-bo.js): đổi máy, mất máy vẫn còn khóa đã mua và tiến độ. Máy chủ = .gs THẬT chạy trong Node, không gọi mạng.
   python3 -m http.server 8765 & node scripts/tk-test.js   (~25 giây; ORIGIN=... đổi địa chỉ) */
const { chromium } = require('playwright'), crypto = require('crypto');
const O = process.env.ORIGIN || 'http://localhost:8765/', may = require('./may-chu-gia')();
let fails = 0; const check = (ok, n, i) => { if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + n + (!ok && i !== undefined ? '  ·  ' + JSON.stringify(i).slice(0, 300) : '')); };
const api = (act, p) => { const r = may.post(Object.assign({ action: 'mentor_tk_' + act }, p)); return typeof r === 'string' ? JSON.parse(r) : r; };
const pk = (s) => crypto.createHash('sha256').update(s).digest('hex');
(async () => {
  /* ---------- Máy chủ ---------- */
  const A = { phone: '0911000222', pk: pk('a'), name: 'Lan', rev: 0, data: JSON.stringify({ v: 1, k: { x: 'z'.repeat(100000) } }) };
  check(api('get', A).error === 'none', 'số chưa có: none');
  check(api('up', A).rev === 1 && api('get', { phone: A.phone, pk: A.pk }).data === A.data, 'lưu 100.000 ký tự (cắt nhiều ô), đọc lại y nguyên');
  check(api('get', { phone: A.phone, pk: A.pk, rev: 1 }).same === 1, 'không đổi gì thì không gửi lại dữ liệu');
  { const r = api('up', Object.assign({}, A, { data: '{}' })); check(r.error === 'old' && r.rev === 1 && r.data === A.data, 'máy cầm bản cũ không đè được, nhận lại bản mới', r.error); }
  check(api('up', Object.assign({}, A, { pk: pk('b'), rev: 1 })).error === 'pass' && api('up', Object.assign({}, A, { phone: '123' })).error === 'bad' && api('up', Object.assign({}, A, { rev: 1, data: 'x'.repeat(300000) })).error === 'big', 'sai mật khẩu, số hỏng, quá lớn: từ chối');
  check(!JSON.stringify(may.sheets['Tai khoan'].rows).includes(A.pk), 'Sheet không chứa dấu mật khẩu gốc');
  check(api('reset', { phone: A.phone, key: 'sai' }).error === 'key' && api('reset', { phone: A.phone, key: may.KEY }).ok && api('get', { phone: A.phone, pk: pk('moi') }).ok && api('get', { phone: A.phone, pk: pk('khac') }).error === 'pass' && api('get', { phone: A.phone, pk: pk('moi') }).ok, 'quản trị đặt lại: mật khẩu gõ đầu tiên thành mật khẩu mới, người sau không vào được');
  check(api('pass', { phone: A.phone, pk: pk('moi'), nk: pk('n2') }).ok && api('get', { phone: A.phone, pk: pk('n2') }).ok, 'đổi mật khẩu');
  { let r; for (let i = 0; i < 11; i++) r = api('get', { phone: A.phone, pk: pk('do' + i) }); check(r.error === 'lock' && api('get', { phone: A.phone, pk: pk('n2') }).error === 'lock', 'dò 10 lần thì khóa một giờ'); }

  /* ---------- Trình duyệt: hai máy ---------- */
  const b = await chromium.launch(); const mayMoi = async () => { const c = await b.newContext({ viewport: { width: 390, height: 800 } }); await may.noi(c); await c.addInitScript(() => { if (location.protocol !== 'about:' && sessionStorage.getItem('itts-login') == null && !localStorage.getItem('itts-login-last')) sessionStorage.setItem('itts-login', ''); }); const p = await c.newPage(); p.on('pageerror', (e) => check(false, 'lỗi trang', String(e))); await p.goto(O + 'index.html#/'); await p.waitForFunction(() => window.App && App.loginDlg); return p; };
  const vao = async (p, tab, F) => { await p.evaluate((t) => App.loginDlg('', t), tab); for (const k of Object.keys(F)) await p.fill('#lg-' + k, F[k]); await p.click('.lg-go'); };
  const xong = (p) => p.waitForFunction(() => window.App && App.auth && App.auth.who && App.store && document.getElementById('view') && !document.querySelector('.lg-dlg'), null, { timeout: 15000 });
  const loi = async (p) => { await p.waitForSelector('.lg-dlg .er-err'); return p.innerText('.lg-dlg .er-err'); };
  const may1 = await mayMoi(), may2 = await mayMoi();
  await vao(may1, 'signup', { n: 'Trần Hà', ph: '0987111222', pw: 'matkhau1' }); await xong(may1);
  await may1.evaluate(() => { const s = App.store.get(); App.account(); App.pathOf('VSTEP').forEach((id) => s.account.items.push({ name: id, cid: id, kind: 'Khóa học', at: Date.now(), months: 6, bundle: 'VSTEP', price: 1, paid: 1 })); s.ownedCourses = App.pathOf('VSTEP').slice(); App.store.lesson('vstep-a2-1').done = true; App.store.addXP(40); });
  await may1.evaluate(() => App.tk.sync());
  await vao(may2, 'signup', { n: 'Người Khác', ph: '0987111222', pw: 'matkhac' }); check(/đã có tài khoản/.test(await loi(may2)), 'máy khác tạo trùng số: báo số đã có tài khoản');
  await may2.reload(); await may2.waitForFunction(() => window.App && App.loginDlg);
  await vao(may2, 'login', { u: '0987111222', p: 'saimatkhau' }); check(/Mật khẩu chưa đúng/.test(await loi(may2)), 'máy khác gõ sai mật khẩu: báo đúng lỗi');
  await may2.fill('#lg-p', 'matkhau1'); await may2.click('.lg-go'); await xong(may2);
  const doc = (p) => p.evaluate(() => { const s = App.store.get(); return { own: App.COURSES.filter((c) => c.owned).length, items: s.account.items.length, done: Object.keys(s.lessons).filter((k) => s.lessons[k].done), xp: s.xp, ten: App.auth.user().name, han: App.account().active.length }; });
  let d = await doc(may2); check(d.own >= 3 && d.items >= 3 && d.done.includes('vstep-a2-1') && d.xp === 40 && d.ten === 'Trần Hà' && d.han >= 3, 'máy mới đăng nhập: đủ khóa, hạn, bài đã học, tên', d);
  /* Cả hai máy cùng học khi chưa kịp đồng bộ */
  await may2.waitForTimeout(1800); await may2.evaluate(() => { App.store.lesson('vstep-a2-2').done = true; App.store.addXP(10); return App.tk.sync(); });
  await may1.evaluate(() => { App.store.lesson('vstep-a2-3').done = true; App.store.save(); return App.tk.sync(); }); await may1.waitForTimeout(300); await may2.evaluate(() => App.tk.sync()); await may2.waitForTimeout(300);
  const d1 = await doc(may1), d2 = await doc(may2); check(['vstep-a2-1', 'vstep-a2-2', 'vstep-a2-3'].every((x) => d1.done.includes(x) && d2.done.includes(x)) && d1.items === d.items && d2.items === d.items, 'hai máy cùng học: gộp đủ bài, không nhân đôi khóa', [d1, d2]);
  /* Đổi mật khẩu ở máy 1 */
  await may1.evaluate(() => { App.auth.changePass('matkhau1', 'matkhau2'); return App.tk.pass('matkhau1', 'matkhau2'); }); await may1.waitForTimeout(300);
  const may3 = await mayMoi(); await vao(may3, 'login', { u: '0987111222', p: 'matkhau1' }); check(/Mật khẩu chưa đúng/.test(await loi(may3)), 'đổi mật khẩu ở máy 1: mật khẩu cũ không vào được ở máy khác');
  await may3.fill('#lg-p', 'matkhau2'); await may3.click('.lg-go'); await xong(may3); check((await doc(may3)).own >= 3, 'mật khẩu mới vào được');
  /* Xóa tiến độ thì không bị máy khác trả lại */
  await may3.evaluate(() => { App.store.reset(); return App.tk.sync(); }); await may1.evaluate(() => App.tk.sync()); await may1.waitForTimeout(400); { await may1.reload(); await may1.waitForFunction(() => window.App && App.auth && App.auth.who); const x = await doc(may1); check(!x.done.length && x.own >= 3, 'xóa tiến độ ở một máy: máy kia cũng xóa, khóa còn', x); }
  /* Mất mạng vẫn tạo được tài khoản, có mạng thì lưu bù; hồ sơ thi không gửi đi */
  const may4 = await mayMoi(); await may4.context().route(/script\.google/, (r) => r.abort()); await vao(may4, 'signup', { n: 'Mất Mạng', ph: '0987333444', pw: 'abcde' }); await xong(may4); check(true, 'mất mạng vẫn tạo được tài khoản');
  await may4.evaluate(() => localStorage.setItem('itts-exam-reg', JSON.stringify([{ idNo: '079123456789' }]))); await may4.context().unroute(/script\.google/); await may.noi(may4.context()); await may4.evaluate(() => App.tk.sync());
  check(api('get', { phone: '0987333444', pk: pk('itts-tk|0987333444|abcde') }).ok && !JSON.stringify(may.sheets['Tai khoan'].rows).includes('079123456789'), 'có mạng: lưu bù; số CCCD không lên máy chủ');
  await b.close(); console.log(fails ? 'tk-test: ' + fails + ' LỖI' : 'tk-test: đạt hết'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('FAIL tk-test dừng giữa chừng: ' + e.message.slice(0, 400)); process.exit(1); });
