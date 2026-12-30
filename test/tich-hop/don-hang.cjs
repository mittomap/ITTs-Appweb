/* Nhân viên xử lý đơn chuyển khoản ở trang quản trị, bấm đủ mọi nút, đối chiếu với sổ đơn trên máy chủ (integration test phía trình duyệt; máy chủ: order.gs, tk.gs thật chạy trong Node)
   Chuyển thiếu, nhận đủ, bấm nhầm, hủy đơn đã nhận tiền, hoàn tiền, mở lại, nhắn Zalo, cấp mật khẩu tạm.
     python3 scripts/may-chu.py &  node test/tich-hop/don-hang.cjs        (~15 giây) */
const { chromium } = require('../../scripts/chu-thuong.js'), may = require('../../scripts/may-chu-gia.js')();
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, ''); let sai = 0, n = 0;
const T = (ten, ok, x) => { n++; if (!ok) { sai++; console.log('✗ ' + ten, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const tok = () => [...Array(32)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
const tao = (id, them) => may.post(Object.assign({ action: 'mentor_ord_new', id, tok: tok(), total: 500000, phone: '0912345678', name: 'Lan Thử', what: '3 tháng VSTEP + APTIS', items: JSON.stringify([]) }, them));
const json = (r) => (typeof r === 'string' ? JSON.parse(r) : r), so = () => json(may.post({ action: 'mentor_ord_list', key: may.KEY })), don = (id) => { const L = so(); return (L.list || L.orders || []).find((o) => o.id === id); };
(async () => {
  for (const id of ['THIEU1', 'HUYCO1', 'NHAM11', 'HUYKO1']) { const r = json(tao(id)); T('tạo đơn ' + id, r.ok, r); }
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1360, height: 900 }, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
  await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => (r.request().isNavigationRequest() ? r.fulfill({ contentType: 'text/html', body: 'ngoai' }) : r.abort())); await may.noi(c);
  const p = await c.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', (e) => T('không lỗi JS', false, e.message)); let zalo = ''; c.on('page', async (q) => { await q.waitForLoadState().catch(() => 0); zalo = q.url(); q.close().catch(() => 0); });
  try {
    await p.goto(O + 'admin.html'); await p.evaluate((k) => { ['itts-tour-off', 'itts-admin-tour-off'].forEach((x) => localStorage.setItem(x, '1')); localStorage.setItem('itts-mq-key', k); }, may.KEY); await p.goto('about:blank'); await p.goto(O + 'admin.html#/don-chuyen-khoan'); await p.waitForSelector('[data-oda=paid]', { timeout: 15000 });
    const nut = (k, id) => p.locator(`[data-oda="${k}"][data-id="${id}"]`).first(), loc = async (v) => { await p.locator(`[data-oda=f][data-v="${v}"]`).first().click(); await p.waitForTimeout(150); }, ok = async () => { await p.locator('.dlg-back .dlg-acts .b-r, .dlg-back .dlg-acts button:last-child').last().click(); await p.waitForTimeout(350); };
    /* Bỏ trống tên thì hỏi lại, đơn chưa đổi */
    await nut('paid', 'NHAM11').click(); await p.fill('#oda-who', ''); await ok(); T('chưa ghi tên: hỏi lại, đơn chưa đổi', don('NHAM11').st === 'wait' && await p.locator('#oda-who').count() === 1); await p.fill('#oda-who', 'Hoa'); await ok(); T('xác nhận đã nhận tiền', don('NHAM11').st === 'paid', don('NHAM11'));
    await loc('paid'); await nut('back', 'NHAM11').click(); await ok(); T('bấm nhầm: bỏ xác nhận được', don('NHAM11').st === 'wait', don('NHAM11'));
    await loc('wait'); await nut('lack', 'THIEU1').click(); await p.fill('#oda-got', '500.000'); await ok(); T('ghi thiếu mà đủ tiền: không ghi', !+don('THIEU1').got); await nut('lack', 'THIEU1').click(); await p.fill('#oda-got', '300.000'); await ok(); T('ghi đã nhận 300.000', +don('THIEU1').got === 300000 && don('THIEU1').st === 'wait', don('THIEU1')); T('màn báo còn thiếu 200.000', /200\.000/.test(await p.locator('#app, body').first().innerText()));
    await nut('zalo', 'THIEU1').click(); const tin = await p.inputValue('#oda-zt'); T('tin Zalo nói đúng số còn thiếu', /300\.000/.test(tin) && /200\.000/.test(tin), tin); await p.fill('#oda-zt', tin + ' Cảm ơn bạn.'); await ok(); await p.waitForTimeout(400); T('mở Zalo đúng số, đã chép tin', /zalo\.me\/0912345678/.test(zalo) && (await p.evaluate(() => navigator.clipboard.readText())).endsWith('Cảm ơn bạn.'), zalo); await p.bringToFront();
    await nut('paid', 'THIEU1').click(); T('nhận nốt: hộp hỏi đúng khoản còn lại', /200\.000/.test(await p.locator('.dlg').innerText())); await ok(); T('đủ tiền: đơn xong', don('THIEU1').st === 'paid');
    await nut('off', 'HUYCO1').click(); await p.click('[data-odafull]'); T('hủy đơn đã chuyển đủ: điền sẵn 500.000', (await p.inputValue('#oda-rec')) === '500.000'); await p.fill('#oda-why', 'Bạn đặt trùng đơn.'); await ok(); await p.waitForTimeout(300); T('đơn hủy, nợ khách 500.000', don('HUYCO1').st === 'off' && +don('HUYCO1').got === 500000, don('HUYCO1'));
    await nut('off', 'HUYKO1').click(); await ok(); T('hủy đơn chưa chuyển: không nợ khách', don('HUYKO1').st === 'off' && !+don('HUYKO1').got);
    await loc('due').catch(() => loc('off')); await nut('refund', 'HUYCO1').click(); await ok(); T('hoàn tiền: ghi số đã hoàn, hết nợ', +don('HUYCO1').refunded === 500000 && !+don('HUYCO1').got, don('HUYCO1')); await loc('off'); T('đơn đã hoàn không còn nút hoàn tiền', !(await nut('refund', 'HUYCO1').count())); await nut('back', 'HUYKO1').click(); await ok(); T('hủy nhầm: mở lại được', don('HUYKO1').st === 'wait');
    /* Mở tài khoản của người mua ở trang Học viên */
    await p.locator('[data-hv=mo]').first().click(); await p.waitForSelector('[data-hv=cap]'); T('mở tài khoản từ đơn: sang trang Học viên, số không nằm trong đường dẫn', /hoc-vien\/xem/.test(p.url()) && !/09\d{8}/.test(p.url()), p.url());
  } catch (e) { T('đi hết các bước', false, e.message.split('\n').slice(0, 3).join(' ')); if (process.env.ANH) await p.screenshot({ path: process.env.ANH }); }
  await b.close(); console.log(sai ? `don-hang: ${sai}/${n} mục sai` : `don-hang: đạt ${n} mục`); process.exit(sai ? 1 : 0);
})();
