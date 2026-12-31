/* Điều chính sách nói tới thì app phải có (repo web docs/chinh-sach.md): ô đồng ý trước khi gửi đơn, đơn thật vào máy chủ (không còn mô phỏng), hợp đồng mở được,
   nút Đổi, bảo lưu, dừng gói, tối đa 3 thiết bị. Máy chủ = .gs THẬT chạy trong Node, chữ chính sách lấy từ repo web đặt cạnh (không có thì dùng bản mẫu).
   python3 scripts/may-chu.py & node scripts/chinh-sach-test.js   (~20 giây; SHOT=/tmp/x để lưu ảnh) */
const fs = require('fs'), path = require('path'), { chromium } = require('./chu-thuong.js').muaThu(), may = require('./may-chu-gia')(), O = 'http://localhost:8765/', SHOT = process.env.SHOT;
let sai = 0; const check = (ok, n, x) => { if (!ok) sai++; console.log((ok ? 'ok   ' : 'FAIL ') + n + (ok ? '' : ' → ' + JSON.stringify(x).slice(0, 400))); };
const W = path.join(__dirname, '../../itts-app-web-info/assets/data/chinh-sach.json'), mau = { date: '2027-01-01', versions: ['2027-01-01'], pages: ['thong-tin-doanh-nghiep', 'dieu-khoan-su-dung', 'chinh-sach-hoan-tien'].map((slug) => ({ slug, name: slug, h1: slug, html: '<p>Mẫu</p>' })) }, CS = fs.existsSync(W) ? fs.readFileSync(W, 'utf8') : JSON.stringify(mau);
(async () => {
  /* Máy chủ tài khoản: 3 thiết bị */
  const T = (act, p) => JSON.parse(JSON.stringify(may.post(Object.assign({ action: 'mentor_tk_' + act }, p)))), pk = 'a'.repeat(64), t = { phone: '0988000111', pk, dv: '1' }, M = (i) => 'thietbi0000' + i;
  T('up', { ...t, dev: M(1), rev: 0, name: 'Lan', data: '{"v":1,"k":{}}' });
  const vao = [2, 3, 4].map((i) => T('get', { ...t, dev: M(i), vao: '1' }).ok);
  check(vao.every(Boolean), '3 thiết bị: đăng nhập máy thứ tư vẫn vào được', vao);
  check(T('get', { ...t, dev: M(1) }).error === 'dev' && T('up', { ...t, dev: M(1), rev: 1, data: '{"v":1,"k":{}}' }).error === 'dev' && T('get', { ...t, dev: M(2) }).ok, 'máy vào sớm nhất bị đẩy ra, các máy còn lại vẫn dùng');
  check(T('get', { ...t, dv: '', dev: M(1) }).ok, 'app bản cũ chưa biết giới hạn thì chưa bị đẩy ra');
  { const n = { ...t, phone: '0988000222' }; T('up', { ...n, name: 'Lan', data: '{}', rev: 0, dev: M(1) }); [2, 3].forEach((i) => T('get', { ...n, vao: '1', dev: M(i) }));
    T('get', { ...n, dv: '', dev: M(8) }); check(T('get', { ...n, dev: M(2) }).ok, 'app bản cũ tự đồng bộ không đẩy máy nào ra');
    T('up', { ...n, data: '{"a":1}', rev: T('get', { ...n, dev: M(1) }).rev, dev: M(1) }); T('get', { ...n, vao: '1', dev: M(4) });
    check(T('get', { ...n, dev: M(1) }).ok && T('get', { ...n, dev: M(2) }).error === 'dev', 'máy thứ tư vào: máy đang học giữ lại, máy lâu không dùng bị đẩy ra'); }

  const b = await chromium.launch(), loi = [];
  const moi = async (w) => { const c = await b.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 } }); await may.noi(c); await c.route('https://thetutors.edu.vn/assets/data/**', (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: CS })); await c.route(/img\.vietqr\.io/, (r) => r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><rect width="220" height="220" fill="#ddd"/></svg>' }));
    await c.addInitScript(() => { if (sessionStorage.getItem('itts-login') == null && !localStorage.getItem('itts-login-last')) sessionStorage.setItem('itts-login', ''); ['itts-tour-off', 'itts-tour-done'].forEach((k) => localStorage.setItem(k, '1')); }); const p = await c.newPage(); p.on('pageerror', (e) => loi.push(e.message)); return p; };
  const anh = async (p, n) => { if (SHOT) await p.screenshot({ path: `${SHOT}/${n}.png` }); }, bam = async (p, s) => { await p.locator(s).last().click(); await p.waitForTimeout(500); };
  const luot = async (w) => {
    const n = w < 600 ? 'dt' : 'mt', X = (m) => `${w}px: ${m}`, p = await moi(w), sdt = w < 600 ? '0977000222' : '0977000333';
    await p.goto(O + '#/thanh-toan/vstep-b1'); await p.waitForSelector('[data-co=agree]');
    await bam(p, '.co-bar [data-nav="1"]'); check(await p.locator('.co-agree .er-err').count() === 1 && !(await p.locator('.lg-dlg').count()), X('khách chưa đánh dấu đồng ý: báo tại ô, chưa mở hộp đăng nhập')); await p.waitForTimeout(300); await anh(p, n + '-1-chua-dong-y');
    const L = await p.$$eval('.co-agree a', (a) => a.map((x) => x.href)); check(L.length === 2 && /dieu-khoan-su-dung/.test(L[0]) && /chinh-sach-hoan-tien/.test(L[1]), X('ô đồng ý có link điều khoản, chính sách hoàn tiền'), L);
    await p.check('[data-co=agree]'); await bam(p, '.co-bar [data-nav="1"]'); await p.waitForSelector('.lg-dlg'); if (await p.locator('[data-lg=signup][aria-selected=false]').count()) await bam(p, '[data-lg=signup]'); await anh(p, n + '-2-tao-tai-khoan');
    check(await p.locator('.lg-priv a').count() === 2 && /16 tuổi/.test(await p.innerText('.lg-priv')), X('tạo tài khoản: dòng đồng ý có hai link, nhắc dưới 16 tuổi'));
    for (const [k, v] of Object.entries({ n: 'Lê Thu Hà', ph: sdt, pw: 'matkhau1', pw2: 'matkhau1' })) await p.fill('#lg-' + k, v);
    await p.click('.lg-go'); await p.waitForSelector('.co-qr img', { timeout: 20000 }); await p.waitForTimeout(500); await anh(p, n + '-3-chuyen-khoan');
    const ck = await p.innerText('#view'); check(/Techcombank/.test(ck) && !/mô phỏng|minh họa|bản demo/i.test(ck), X('tạo tài khoản xong tới thẳng màn chuyển khoản vào tài khoản công ty, không còn mô phỏng'), ck.slice(0, 300));
    const don = may.post({ action: 'mentor_ord_list', key: may.KEY }).list.find((x) => x.phone === sdt); check(don && don.st === 'wait' && don.total > 0, X('đơn đã vào máy chủ'), don); if (!don) return;
    await bam(p, '.co-bar [data-nav="1"]'); may.post({ action: 'mentor_ord_paid', key: may.KEY, id: don.id }); await p.evaluate(() => App.ordPoll()); await p.waitForSelector('[data-hopdong]', { timeout: 20000 }); await p.waitForTimeout(500); await anh(p, n + '-4-bien-nhan');
    check(await p.evaluate(() => App.store.get().orders[0].dongY > 0), X('giờ đồng ý ghi trong đơn'));
    check(await p.evaluate(() => { const S = App.store.get(), o = S.orders[0], g = (x) => { S.orders.unshift({ ...o, ...x }); const r = App.coHopDong(x.id); S.orders.shift(); return r; }; return !g({ id: 'CU1', dongY: 0 }) && g({ id: 'CAPX1', dongY: 0 }) && g({ id: 'MOI1', dongY: 1 }); }), X('hợp đồng chỉ ở đơn đã đồng ý và gói trung tâm cấp'));
    check(await p.evaluate(() => { const N = { date: '2026-12-31', id: '2026-12-31-1500', versions: ['2026-12-30', '2026-12-31-1000', '2026-12-31-1500'] }, g = (h, m) => App.banChinhSach(N, new Date(2026, 11, 31, h, m).getTime()); return g(8, 0) === '2026-12-30' && g(12, 0) === '2026-12-31-1000' && g(15, 1) === '2026-12-31-1500' && App.banChinhSach(N, new Date(2026, 0, 1).getTime()) === '2026-12-30'; }), X('đổi thời hạn hai lần trong ngày: hợp đồng mở đúng bản lúc khách đồng ý'));
    const [hd] = await Promise.all([p.context().waitForEvent('page'), p.locator('[data-hopdong]').first().click()]); await hd.waitForSelector('section', { timeout: 15000 }); const tx = await hd.innerText('body'); check(/Lê Thu Hà/.test(tx) && tx.includes(don.id) && /đồng ý điều khoản lúc/.test(tx) && !/undefined|\{\w+\}/.test(tx) && await hd.locator('section').count() >= 3, X('hợp đồng có người mua, mã đơn, giờ đồng ý, nguyên văn chính sách'), tx.slice(0, 400)); if (SHOT) await hd.screenshot({ path: `${SHOT}/${n}-5-hop-dong.png` }); await hd.close();
    await p.goto(O + '#/ho-so'); await p.waitForSelector('[data-doigoi]'); await p.locator('[data-doigoi]').scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await anh(p, n + '-6-ho-so'); await bam(p, '[data-doigoi]'); await anh(p, n + '-7-doi-goi');
    check(await p.locator('.dlg [data-dlg=doi], .dlg [data-dlg=luu], .dlg [data-dlg=dung]').count() === 3, X('hộp Đổi, bảo lưu, dừng gói có ba lựa chọn')); await bam(p, '[data-dlg=luu]'); await p.waitForTimeout(400); const z = await p.innerText('.dlg'); check(/bảo lưu gói đang học/.test(z) && z.includes(don.id) && z.includes(sdt), X('tin gửi trung tâm có việc cần làm, mã đơn, số điện thoại'), z); await anh(p, n + '-8-zalo');
    /* Bị đẩy ra vì đăng nhập ở 3 máy khác */
    await p.keyboard.press('Escape'); const u = await p.evaluate(() => ({ pk: App.auth.user().sk })); [5, 6, 7].forEach((i) => T('get', { phone: sdt, pk: u.pk, dv: '1', vao: '1', dev: M(i) }));
    await p.evaluate(() => { App.tk.sync(); }); await p.waitForFunction(() => window.App && App.auth && App.auth.guest && document.querySelector('.toast'), null, { timeout: 20000 }).catch(() => 0); const o = await p.evaluate(() => ({ g: App.auth.guest, t: document.body.innerText.includes('3 thiết bị') })); check(o.g && o.t, X('đã có 3 máy khác vào: máy này đăng xuất và nói vì sao'), o); await anh(p, n + '-9-dang-xuat');
    await p.evaluate(() => App.loginDlg('')); await p.fill('#lg-u', sdt); await p.fill('#lg-p', 'matkhau1'); await p.click('.lg-go'); await p.waitForFunction(() => window.App && App.auth && !App.auth.guest && App.tk && App.tk.sync, null, { timeout: 15000 }); await p.evaluate(() => App.tk.sync()); await p.waitForTimeout(1200); check(await p.evaluate(() => !App.auth.guest && App.COURSES.some((c) => c.owned)), X('đăng nhập lại: vào được, khóa đã mua còn nguyên'));
  };
  await Promise.all([390, 1280].map((w) => luot(w).catch((e) => check(false, w + 'px: dừng giữa chừng', e.message))));
  check(!loi.length, 'không lỗi JS', loi); await b.close(); console.log(sai ? sai + ' lỗi' : 'all passed'); process.exit(sai ? 1 : 0);
})();
