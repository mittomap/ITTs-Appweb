/* Tạm tắt mua trên app (A.PAYMENT.buyOn = false, docs/02 mục "Tạm tắt mua trên app"): không màn nào còn nút mua, giỏ hàng, mã QR; mọi đường mua về Liên hệ tư vấn viên.
   Chạy: python3 scripts/may-chu.py & node scripts/tat-mua-test.js   (~40 giây; smoke-test.js tự gọi). Không gọi máy chủ thật.
   ANH=/tmp/thu-muc: chụp từng màn. Bài kiểm luồng mua khi bật: các bài dùng muaThu() ở chu-thuong.js. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/', DAY = 864e5, ANH = process.env.ANH, ONLY = process.argv[2];
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
const goi = (ids, ago) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const WHO = {
  'khách': { khach: 1, w: 1366 }, 'khách điện thoại': { khach: 1, w: 390 },
  'chưa mua': { L: [], w: 1366 }, 'chưa mua, giỏ còn gói': { L: [], w: 390, gio: 1 }, 'chưa mua, đơn đang chờ': { L: [], w: 390, don: 1 },
  'đang học VSTEP': { L: goi(VA, 5), w: 1366, theo: 'VSTEP' }, 'đang học TOEIC': { L: goi(TO, 5), w: 390, theo: 'TOEIC' },
  'sắp hết hạn': { L: goi(VA, 170), w: 390, theo: 'VSTEP' }, 'hết hạn': { L: goi(VA, 240), w: 1366, theo: 'VSTEP' },
  'chỉ có Mentor': { L: [], w: 390, st: { mentor: { used: 0, buys: [{ name: '5 ngày', n: 5, at: Date.now(), price: 1 }] } } }, 'chỉ có module': { L: [], w: 1366, st: { modules: { vocab: Date.now() } } }
};
const TRANG = ['#/', '#/tu-van', '#/hoc-thu', '#/khoa-hoc', '#/khoa-hoc/vstep-b1', '#/khoa-hoc/toeic-450', '#/chon-lo-trinh', '#/lo-trinh', '#/luyen-tap', '#/thi-thu', '#/module', '#/module/tu-vung', '#/module/shadowing', '#/hoi-mentor', '#/ho-so', '#/tien-do', '#/gio-hang', '#/thanh-toan', '#/thanh-toan/vstep-b1', '#/so-tay'];
/* Chữ trên nút, link: hành động mua. "Mua" trong câu kể (đã mua, khóa đã mua) không tính */
const CAM = /^(mua|đặt hàng|thanh toán|thêm vào giỏ|giỏ hàng|vào giỏ|đặt mua|kích hoạt|tới thanh toán|tạo đơn)(\s|$)/i;
let fail = 0; const say = (ok, t) => { if (!ok) fail++; console.log((ok ? 'OK  ' : 'LỖI ') + t); };
(async () => {
  const b = await chromium.launch();
  const mot = async (who) => {
    const W = WHO[who], dt = W.w < 700, c = await b.newContext({ viewport: { width: W.w, height: dt ? 844 : 800 }, isMobile: dt, hasTouch: dt, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(), errs = [], out = [], co = (ok, t) => out.push([!!ok, who + ': ' + t]);
    p.on('pageerror', (e) => errs.push(e.message)); await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([W]) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); if (W.khach) { sessionStorage.setItem('itts-login', ''); return; } const id = 'u1', L = W.L; sessionStorage.setItem('itts-login', id);
      localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~u' + id, JSON.stringify(Object.assign({ ownedCourses: L.map((i) => i.cid), course: (L[0] || {}).cid || 'vstep-b1', profile: { name: 'Lan', focus: W.theo ? { ex: W.theo, at: Date.now() - 6e4 } : undefined }, account: { v2: 1, v3: 1, items: L } }, W.gio ? { coDraft: { items: [{ cid: 'vstep-b1', plan: 'mo:2' }], route: '#/thanh-toan/vstep-b1', mentor: '', qty: 1, mods: ['vocab'], at: Date.now() } } : {}, W.st || {})));
      if (W.don) { const o = JSON.stringify([{ oid: 'DH1', tok: 't', at: Date.now(), said: Date.now(), total: 199000, lines: [] }]); localStorage.setItem('itts-ord-wait', o); localStorage.setItem('itts-ord-wait~u' + id, o); } }, [W]);
    await p.goto('about:blank'); await p.goto(B); await p.waitForTimeout(500);
    co(await p.evaluate(() => App.muaOn() === false && App.payLive() === false), 'công tắc đang tắt');
    const soi = () => p.evaluate((src) => { const R = new RegExp(src, 'i'), nhin = (e) => e.offsetWidth > 2 && e.checkVisibility({ contentVisibilityAuto: true });
      const D = [...document.querySelectorAll('button, a, [role="button"]')].filter(nhin), chu = (e) => (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
      return { at: App.loc.hash || '#/', xau: D.filter((e) => R.test(chu(e)) || /^#?\/?gio-hang/.test((e.getAttribute('href') || '').replace(/^.*\/(?=gio-hang)/, ''))).map(chu).slice(0, 4), qr: !![...document.querySelectorAll('img[src*="vietqr"], .pay-qr, .qr-box')].find(nhin), tv: D.filter((e) => /tư vấn/i.test(chu(e))).length, t: (document.querySelector('#view') || document.body).innerText }; }, CAM.source);
    const chup = async (n) => { if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.screenshot({ path: `${ANH}/${who.replace(/[ ,]+/g, '-')}${n.replace(/[#/ ,]+/g, '_')}.png`, fullPage: true }); } };
    for (const h of TRANG) {
      await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(300); await p.waitForFunction(() => !document.querySelector('.ss-wait'), null, { timeout: 15000 }).catch(() => {});
      const r = await soi(); await chup(h);
      co(!r.xau.length, `${h} không còn nút mua${r.xau.length ? ': ' + r.xau.join(' | ') : ''}`); if (!W.don) co(!r.qr, `${h} không có mã QR`);
      if (/gio-hang|thanh-toan/.test(h) && !W.don) co(!W.gio || !/vstep-b1$/.test(h) || /2 tháng/.test(r.t), `${h} giữ gói đã chọn trước khi tắt mua`); if (/gio-hang|thanh-toan/.test(h) && !W.don) co(r.tv > 0 || /đăng nhập/i.test(r.t), `${h} có đường tới tư vấn viên (${r.at})`);
      for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(150); }
    }
    /* Khung liên hệ: mở từ một gói cụ thể, tin nhắn có tên gói */
    for (const [ten, g, dung] of [['gói app 2 tháng', { items: [{ cid: 'vstep-b1', plan: 'mo:2' }], mods: ['vocab'] }, /2 tháng.*từ vựng/s], ['module', { mods: ['vocab'] }, /module Bộ sưu tập từ vựng/], ['chưa chọn gói', undefined, /đăng ký học trên app/]]) {
      await p.evaluate((x) => { App.muaHoi(x); }, g); await p.waitForTimeout(400); const t = await p.evaluate(() => { const d = [...document.querySelectorAll('.dlg-back, .dlg')].pop(); return d ? d.innerText + ' ' + [...d.querySelectorAll('textarea')].map((e) => e.value).join(' ') : ''; });
      co(/Zalo/.test(t) && (who === 'chỉ có module' || dung.test(t)) /* đã có module Từ vựng thì tin không xin mua lại */ && !/undefined|NaN|\{\w+\}|\[object/.test(t), `khung liên hệ, ${ten}: ${t.replace(/\s+/g, ' ').slice(0, 170)}`); await chup('_khung-' + ten); 
      for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(150); }
    }
    co(!errs.length, 'không lỗi JS ' + errs.slice(0, 2).join(' | ')); await c.close(); return out;
  };
  const L = Object.keys(WHO).filter((w) => !ONLY || w === ONLY), KQ = []; const tho = async () => { while (L.length) { const w = L.shift(); try { KQ.push(...await mot(w)); } catch (e) { KQ.push([false, w + ': ' + e.message.slice(0, 300)]); } } };
  await Promise.all([tho(), tho(), tho(), tho()]); await b.close();
  KQ.forEach(([ok, t]) => say(ok, t)); console.log(fail ? `\n${fail} lỗi` : '\nĐạt'); process.exit(fail ? 1 : 0);
})();
