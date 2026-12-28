/* Trả tiền giả cho bộ kiểm: đơn chuyển khoản tạo xong là coi như trung tâm đã nhận đủ tiền, không gọi máy chủ thật.
   const traTien = require('./tra-tien-gia'); await traTien(page);  — đang ở trang thanh toán, đã có tên và số điện thoại. Xong thì trang ở biên nhận. */
module.exports = async (p) => {
  const don = {};
  await p.route(/script\.google\.com/, (r) => { const q = Object.fromEntries(new URLSearchParams(r.request().postData() || '')), ord = /^mentor_ord_/.test(q.action || ''); if (!ord) return r.fallback();
    if (q.action === 'mentor_ord_new') don[q.id] = { total: +q.total, st: 'wait' }; if (q.action === 'mentor_ord_said') don[q.id].st = 'paid';
    return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true, o: don[q.id] }) }); });
  await p.evaluate(() => { window.ITTS_TK_THU = 1; App.rerenderView(); });
  const o = p.locator('[data-co=agree]'); await o.waitFor(); await o.check(); await p.locator('.co-bar [data-nav="1"]').click(); await p.waitForSelector('.co-qr img'); await p.locator('.co-bar [data-nav="1"]').click();
  await p.waitForFunction(() => /don-hang/.test(App.loc.hash), null, { timeout: 15000 }); await p.waitForTimeout(400);
};
