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
  const dau = (pw) => pk('itts-tk|' + A.phone + '|' + pw), g = (k, dev) => api('get', { phone: A.phone, pk: k, dev }), M1 = 'maymot00001', M2 = 'mayhai00002';
  check(api('reset', { phone: A.phone, key: 'sai' }).error === 'key', 'cấp mật khẩu tạm: sai mật khẩu máy chủ thì từ chối');
  g(A.pk, M1); { const r = api('reset', { phone: A.phone, key: may.KEY }), t = dau(r.tam); check(/^\d{6}$/.test(r.tam) && g(A.pk, M1).ok, 'cấp mật khẩu tạm: máy cũ tải lại trang không làm mất lượt cấp', r);
    check(g(pk('doan'), M2).error === 'pass' && g(t, M2).tam === 1 && g(A.pk, M1).error === 'pass', 'mật khẩu tạm vào được, mật khẩu cũ hết dùng');
    check(api('pass', { phone: A.phone, pk: t, nk: pk('n2'), dev: M2 }).ok && g(pk('n2'), M2).tam === 0, 'đổi mật khẩu tạm thành mật khẩu riêng'); }
  { const r = api('reset', { phone: A.phone, key: may.KEY }), D0 = Date.now; const S = may.sheets['Tai khoan'].rows, k = S.findIndex((x) => String(x[0]).includes(A.phone)), m = JSON.parse(S[k][5]); m.reset -= 25 * 36e5; S[k][5] = JSON.stringify(m); check(g(dau(r.tam), M2).error === 'het' && g(pk('n2'), M2).ok, 'mật khẩu tạm quá 24 giờ: nói rõ, mật khẩu cũ vẫn dùng'); void D0; }
  { let r; for (let i = 0; i < 11; i++) r = g(pk('do' + i), 'keladoan' + i); check(r.error === 'lock' && g(pk('n2'), 'maylamoi0001').error === 'lock' && g(pk('n2'), M2).ok, 'dò 10 lần thì khóa máy lạ một giờ, máy đang học vẫn lưu được'); }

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
  /* Máy cũ còn mật khẩu cũ: thôi gửi, báo rõ, nhập lại là chạy; không làm khóa số của người học */
  { const u = '0987111222', c = () => may.goi || 0; void c; await may2.reload(); await may2.waitForFunction(() => window.App && App.tk && App.tk.sync); await may2.evaluate(() => App.tk.sync()); let n = 0; const dem = (q) => { if (/mentor_tk_/.test(q.postData() || '')) n++; }; may2.on('request', dem); for (let i = 0; i < 12; i++) await may2.evaluate(() => App.tk.sync()); check(n === 0, 'mật khẩu đã đổi ở máy khác: máy này thôi gửi', n); may2.off('request', dem);
    await may2.evaluate(() => { location.hash = '#/'; App.rerenderView(); }); await may2.waitForSelector('[data-tkre]'); await may2.click('[data-tkre]'); await may2.fill('#tk-pw', 'sai99'); await may2.click('[data-tkform] button'); await may2.waitForFunction(() => /Mật khẩu chưa đúng/.test((document.querySelector('[data-tkform] .er-err') || {}).textContent || '')); await may2.fill('#tk-pw', 'matkhau2'); await may2.click('[data-tkform] button'); await may2.waitForFunction(() => !document.querySelector('[data-tkform]') && !document.querySelector('[data-tkre]')); check(true, 'nhập lại đúng mật khẩu: lưu tiếp được'); void u; }
  /* Hai máy đổi hai chuyện khác nhau; đơn chờ đi theo tài khoản; cùng một khóa không nhân đôi */
  await may3.evaluate(() => App.tk.sync()); await may2.evaluate(() => App.tk.sync()); await may3.evaluate(() => App.tk.sync());
  await may2.evaluate(() => { const s = App.store.get(); s.profile.examDate = '2027-05-05'; App.store.save(); localStorage.setItem('itts-ord-wait', JSON.stringify([{ oid: 'DON11111', tok: 't1', at: Date.now(), tot: 5 }])); return App.tk.sync(); });
  const don = await may3.evaluate(async () => { const s = App.store.get(); s.profile.starts = { VSTEP: 'vstep-b1' }; App.store.save(); await App.tk.sync(); return App.ordWaits().map((w) => w.oid).join(); }); /* đọc ngay: nhịp hỏi máy chủ sẽ gỡ mã đơn giả này */ await may2.evaluate(() => App.tk.sync()); await may2.waitForTimeout(300);
  { const xem = (p) => p.evaluate(() => { const s = App.store.get(); return [s.profile.examDate, (s.profile.starts || {}).VSTEP]; }), x = await xem(may2), y = await xem(may3); check(don === 'DON11111' && x.join() === '2027-05-05,vstep-b1' && y.join() === x.join(), 'máy này đổi ngày thi, máy kia đổi chặng: giữ cả hai; đơn đang chờ thấy ở cả hai máy', [x, y, don]); }
  { const r = await may2.evaluate(() => { const g = { account: { items: [{ cid: 'a', at: 1, months: 1 }] } }, C = (x) => JSON.parse(JSON.stringify(x)), a = C(g), b = C(g); a.account.items.push({ cid: 'b', at: 5, months: 3 }); b.account.items.push({ cid: 'b', at: 9, months: 3 }); b.account.items[0].months = 0; return App.tkMerge(a, b, g).account.items; }); check(r.length === 2 && r.find((x) => x.cid === 'a').months === 0, 'hai máy cùng tự mở một đơn: một dòng khóa; khóa bị thu hồi không sống lại', r); }
  /* Đăng xuất ngay sau khi học: bài vẫn lên máy chủ */
  await may3.evaluate(() => { App.store.lesson('vstep-a2-9').done = true; App.store.save(); App.auth.logout(); }); await may3.waitForFunction(() => window.App && App.auth && App.auth.guest, null, { timeout: 12000 }); await may2.evaluate(() => App.tk.sync()); await may2.waitForTimeout(300); check((await doc(may2)).done.includes('vstep-a2-9'), 'đăng xuất ngay sau khi học: bài không mất');
  /* Học rất lâu: dữ liệu lớn tự nén, máy khác đọc lại đủ */
  { const N = await may2.evaluate(async () => { const s = App.store.get(); for (let i = 0; i < 3000; i++) s.lessons['x' + i] = { a: { [i]: 'câu trả lời số ' + i + ' của học viên, hoạt động ' + i * 7, k: Array(8).fill(i) } }; App.store.save(); await App.tk.sync(); return JSON.stringify(s).length; }); const may5 = await mayMoi(); await vao(may5, 'login', { u: '0987111222', p: 'matkhau2' }); await xong(may5); const k = await may5.evaluate(() => Object.keys(App.store.get().lessons).length); check(N > 300000 && k > 3000, 'dữ liệu lớn: nén, máy khác đọc đủ', [N, k]); }
  /* Máy đã đăng xuất, còn bản cũ, đăng nhập lại: cài đặt mới, lộ trình, đề đã nộp theo máy chủ; suất đã thu hồi không sống lại */
  { const p = await mayMoi(), q = await mayMoi(), vao1 = async (x) => { await vao(x, 'login', { u: '0987111222', p: 'matkhau2' }); await xong(x); await x.waitForTimeout(1800); await x.evaluate(() => App.tk.sync()); };
    await vao1(p); await p.evaluate(() => { const s = App.store.get(); s.account.items.push({ name: 'x', cid: 'aptis-b1', at: 7, months: 6, afi: 'MA1' }); s.afi = { MA1: { how: {}, months: 6 } }; App.store.save(); localStorage.setItem('itts-goal', '"CU"'); localStorage.setItem('itts-mock-de1', '{"a":1}'); return App.tk.sync(); });
    await vao1(q); await q.evaluate(() => App.auth.logout()); await q.waitForFunction(() => window.App && App.auth && App.auth.guest);
    await p.evaluate(() => { const s = App.store.get(), i = s.account.items.find((x) => x.cid === 'aptis-b1'); i.months = 0; delete i.afi; s.afi.MA1.off = 1; s.profile.examDate = '2027-09-09'; App.store.save(); localStorage.setItem('itts-goal', '"MOI"'); localStorage.removeItem('itts-mock-de1'); return App.tk.sync(); });
    await vao1(q); await q.evaluate(() => { App.store.lesson('vstep-a2-12').done = true; App.store.save(); return App.tk.sync(); }); await p.evaluate(() => App.tk.sync()); await p.waitForTimeout(300);
    const xem = (x) => x.evaluate(() => { const s = App.store.get(); return [s.account.items.find((i) => i.cid === 'aptis-b1').months, s.profile.examDate, localStorage.getItem('itts-goal'), localStorage.getItem('itts-mock-de1'), !!s.lessons['vstep-a2-12']]; }), x1 = await xem(p), x2 = await xem(q);
    check([x1, x2].every((x) => x.join() === '0,2027-09-09,"MOI",,true'), 'máy cầm bản cũ đăng nhập lại: không trả về cài đặt cũ, suất đã thu hồi không sống lại', [x1, x2]); }
  /* Tài khoản tạo từ trước ngày có máy chủ: nhập mật khẩu một lần */
  { const p = await mayMoi(); await p.evaluate(() => { const h = (s) => { let x = 5381; for (const ch of s) x = ((x << 5) + x + ch.charCodeAt(0)) | 0; return (x >>> 0).toString(36); }; localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'cu1', name: 'Người Cũ', phone: '0987555666', pw: h('matcu') }])); sessionStorage.setItem('itts-login', 'cu1'); }); await p.reload(); await p.waitForSelector('[data-tkre]'); await p.evaluate(() => { App.auth.changePass('matcu', 'matcu'); return App.tk.pass('matcu', 'matcu'); }); await p.evaluate(() => App.tk.sync()); check(!JSON.stringify(may.sheets['Tai khoan'].rows).includes('0987555666'), 'tài khoản cũ: chưa bấm Lưu thì không gửi gì, kể cả khi đổi mật khẩu'); await p.click('[data-tkre]'); await p.fill('#tk-pw', 'matcu'); await p.click('[data-tkform] button'); await p.waitForFunction(() => !document.querySelector('[data-tkform]')); check(api('get', { phone: '0987555666', pk: pk('itts-tk|0987555666|matcu') }).ok, 'tài khoản cũ: nhập mật khẩu một lần là lên máy chủ'); }
  await b.close(); console.log(fails ? 'tk-test: ' + fails + ' LỖI' : 'tk-test: đạt hết'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('FAIL tk-test dừng giữa chừng: ' + e.message.slice(0, 400)); process.exit(1); });
