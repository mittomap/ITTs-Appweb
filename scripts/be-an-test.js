/* Bé nổi khi đã đăng nhập (tutor.js, docs/10 mục 73): bé ẩn ở mọi trang, chỉ hiện khi có lời cần nhắn rồi ẩn lại; hỏi bé từ nút Hướng dẫn; nút Liên hệ chỉ có cách gặp người thật. Khách giữ như cũ.
   Chạy: python3 scripts/may-chu.py & node scripts/be-an-test.js  (~30 giây; smoke-test.js tự gọi). ANH=/tmp/thu-muc: chụp từng ca */
const { chromium } = require('./chu-thuong.js'), fs = require('fs');
const B = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, ''), ANH = process.env.ANH; let fail = 0;
const ok = (c, t, x) => { if (!c) fail++; console.log((c ? 'OK  ' : 'FAIL ') + t + (c || x == null ? '' : ' → ' + JSON.stringify(x).slice(0, 300))); };
const TRANG = ['#/', '#/khoa-hoc', '#/khoa-hoc/vstep-b1', '#/lo-trinh', '#/luyen-tap', '#/thi-thu', '#/module', '#/tien-do', '#/ho-so', '#/hoi-mentor', '#/dang-ky-thi'];
/* con: số ngày gói còn lại; nghi: số ngày chưa học */
const AI = { 'đang học': { con: 90, nghi: 0 }, 'sắp hết hạn': { con: 3, nghi: 0 }, 'đã hết hạn': { con: -5, nghi: 0 }, 'lâu chưa học': { con: 90, nghi: 6 }, 'chưa mua': { con: null, nghi: null } };
(async () => {
  const b = await chromium.launch(); if (ANH) fs.mkdirSync(ANH, { recursive: true });
  const mo = async (w, ai) => {
    const dt = w < 760, c = await b.newContext({ viewport: { width: w, height: dt ? 844 : 860 }, isMobile: dt, hasTouch: dt, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(); p.setDefaultTimeout(15000);
    p.on('pageerror', (e) => ok(false, `${w}px ${ai}: lỗi JS`, e.message)); await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort());
    await p.addInitScript((x) => { localStorage.setItem('itts-tour-off', '1'); if (!x) { sessionStorage.setItem('itts-login', ''); return; } sessionStorage.setItem('itts-login', 'u1'); if (localStorage.getItem('itts-accounts')) return;
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); const D = 864e5, ngay = (n) => new Date(Date.now() - n * D).toLocaleDateString('sv');
      const items = x.con == null ? [] : [{ name: 'VSTEP B1', cid: 'vstep-b1', kind: 'Khóa học', at: Date.now() - 200 * D, months: 1, until: Date.now() + x.con * D, end: Date.now() + x.con * D, bundle: 'VSTEP', price: 1, paid: 1 }];
      if (items.length) { const d = new Date(Date.now() + x.con * D); d.setMonth(d.getMonth() - 1); items[0].at = +d; }
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ buddy: 'dau', ownedCourses: items.map((i) => i.cid), course: 'vstep-b1', activity: x.nghi == null ? {} : { [ngay(x.nghi)]: 5 }, profile: { name: 'Lan', focus: { ex: 'VSTEP', at: Date.now() - 6e4 } }, account: { v2: 1, v3: 1, items } })); }, ai === 'khách' ? null : AI[ai]);
    await p.goto(B + 'index.html'); await p.waitForFunction(() => window.App && App.curView && App.curView() && document.querySelector('.tutor-fab'));
    return { c, p, thay: () => p.evaluate(() => { const e = document.querySelector('.tutor-cam'), t = document.querySelector('.tb-txt'); return { be: !!(e && e.checkVisibility({ visibilityProperty: true, opacityProperty: true })), loi: t && t.checkVisibility() ? t.textContent : '', cao: getComputedStyle(document.documentElement).getPropertyValue('--fab-h').trim() }; }),
      di: async (h) => { await p.evaluate((h) => { App._skipGuard = true; App.loc.hash = h; }, h); await p.waitForTimeout(350); }, chup: (t) => ANH && p.screenshot({ path: `${ANH}/${w}-${t}.png` }) };
  };
  const ca = (w, ai, f) => mo(w, ai).then(async (m) => { try { await f(m, (t) => `${w}px ${ai}: ${t}`); } catch (e) { ok(false, `${w}px ${ai}: dừng giữa chừng`, e.message.split('\n')[0]); } await m.c.close(); });
  const viec = [];
  for (const w of [1440, 900, 390]) {
    viec.push(() => ca(w, 'đang học', async ({ p, thay, di, chup }, T) => {
      await p.waitForTimeout(2200); ok(!(await thay()).be, T('mở app không tự chào'), await thay());
      const hien = []; for (const h of TRANG) { await di(h); const r = await thay(); if (r.be || r.cao !== '0px') hien.push([h, r]); if (h === '#/thi-thu') await chup('dang-hoc-thi-thu'); } ok(!hien.length, T(`${TRANG.length} trang không có nút bé, không chừa chỗ`), hien);
      await p.evaluate(() => { document.querySelector('.topbar [data-hub=help]').click(); }); await p.waitForSelector('.dlg-hub'); ok(await p.evaluate(() => { const L = [...document.querySelectorAll('.dlg-hub .hb-row')], n = document.querySelector('.topbar .chip-help'); return L[0].dataset.dlg === 'zalo' && /^tel:/.test(L[1].getAttribute('href')) && !L.some((x) => /^(be|tour)$/.test(x.dataset.dlg)) && /^Liên hệ/.test(n.innerText.trim()); }), T('nút trên cùng ghi Liên hệ, hộp chỉ có cách gặp người thật, Zalo, hotline đứng đầu')); await p.waitForTimeout(300); await chup('lien-he'); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      await p.evaluate(() => { document.querySelector('.topbar [data-hub=guide]').click(); }); await p.waitForSelector('.dlg-hub [data-dlg=be]'); ok(await p.evaluate((w) => { const L = [...document.querySelectorAll('.dlg-hub .hb-row')].map((x) => x.dataset.dlg); return L[0] === 'tour' && L[1] === 'be' && !L.includes('zalo') && L.length <= (w < 400 ? 3 : 2) && document.querySelector('.topbar .chip-guide').innerText.trim() === 'Hướng dẫn'; }, w), T('nút Hướng dẫn riêng: Xem hướng dẫn, Hỏi bé')); await chup('huong-dan');
      await p.click('.dlg-hub [data-dlg=be]'); await p.waitForSelector('.as-box'); await p.click('.as-ic[data-as=x]'); await p.waitForTimeout(300); ok(!(await thay()).be, T('đóng khung chat thì bé không ở lại'));
      const bar = () => p.evaluate(() => [...document.querySelectorAll('.tabbar a, .tabbar button')].map((x) => Math.round(x.getBoundingClientRect().left)).join()), x0 = await bar();
      await p.evaluate(() => App.buddyEvent('wrongStreak', {})); await p.waitForTimeout(500); let r = await thay(); ok(r.be && r.loi, T('sai liền thì bé hiện kèm lời nhắn'), r); ok(await bar() === x0, T('bé ghé qua không xê dịch thanh dưới')); await chup('loi-nhan');
      ok(await p.evaluate(() => { const f = document.querySelector('.tutor-fab').getBoundingClientRect(), t = document.querySelector('.tabbar'), q = t && t.offsetWidth && t.getBoundingClientRect(); return f.left >= 0 && f.right <= innerWidth && f.bottom <= (q ? q.top : innerHeight); }), T('bé và lời nhắn nằm trọn trong màn, trên thanh dưới'));
      await p.waitForTimeout(9000); ok(!(await thay()).be, T('nhắn xong thì tự ẩn'));
      await p.evaluate(() => App.buddyEvent('combo', { n: 5 })); await p.waitForTimeout(400); await p.click('.tutor-cam'); await p.waitForSelector('.as-box'); ok(true, T('đang nhắn mà bấm bé thì mở trợ lý')); await p.click('.as-ic[data-as=x]');
      await p.evaluate(() => App.buddyEvent('combo', { n: 6 })); await p.waitForTimeout(400); await p.click('.tutor-bubble .tp-x'); await p.waitForTimeout(200); ok(!(await thay()).be, T('đóng lời nhắn thì bé ẩn')); await p.evaluate(() => App.buddyEvent('wrongStreak', {})); await p.waitForTimeout(400); ok((await thay()).be, T('đóng một lời thì lời sau vẫn nhắn'));
      ok(await p.evaluate(() => App.tutorSay('Mình vừa mở trang học phí')) && (await thay()).be, T('trợ lý mở giúp trang thì bé vẫn báo được'));
      await p.evaluate(() => { App.DISPLAY.beAn = false; dispatchEvent(new Event('itts:sau')); }); await p.waitForTimeout(300); ok((await thay()).be, T('tắt trong admin thì bé đứng sẵn như trước'));
    }));
    viec.push(() => ca(w, 'khách', async ({ p, thay, di, chup }, T) => { await di('#/thi-thu'); await p.waitForTimeout(500); const r = await thay(); ok(r.be, T('vẫn thấy bé'), r); await chup('khach'); }));
  }
  /* Lời nào gọi bé ra lúc mở app (máy tính; điện thoại không tự nhắn lúc vừa mở, DISPLAY.greetPhone) */
  for (const [ai, muon] of [['sắp hết hạn', /VSTEP|hạn/], ['đã hết hạn', /hạn/], ['lâu chưa học', /./], ['chưa mua', null]]) viec.push(() => ca(1440, ai, async ({ p, thay, di, chup }, T) => {
    await p.waitForTimeout(2300); const r = await thay(); ok(muon ? r.be && muon.test(r.loi) : !r.be, T(muon ? 'mở app bé nhắn đúng chuyện' : 'không có gì cần nhắn thì không hiện'), r); await chup(ai.replace(/ /g, '-')); if (!muon) return;
    await p.waitForTimeout(8500); await p.evaluate(() => { const n = Date.now; Date.now = () => n() + 1e5; }); await di('#/ho-so'); await p.waitForTimeout(300); ok(!(await thay()).be, T('nhắn một lần, sang trang không nhắc lại'), await thay()); }));
  /* Người duyệt bắt được 30/12/2026: mở thẳng vào bài học thì bé đứng trơ không có lời, mất luôn lời nhắc; bấm vào trang là lời hạn khóa biến mất ngay */
  viec.push(() => ca(1440, 'lâu chưa học', async ({ p, thay, di }, T) => { await p.evaluate(() => sessionStorage.clear()); await p.evaluate(() => { sessionStorage.setItem('itts-login', 'u1'); }); await p.goto(B + 'version.json'); await p.goto(B + 'index.html#/khoa-hoc/vstep-b1/buoi-1'); await p.waitForSelector('.tutor-fab.in-lesson', { state: 'attached' }); await p.waitForTimeout(2300); ok(!(await thay()).be, T('mở thẳng bài học: bé không đứng trơ'), await thay()); await di('#/ho-so'); await p.waitForTimeout(400); ok((await thay()).loi, T('ra khỏi bài thì mới nhắc'), await thay()); }));
  viec.push(() => ca(1440, 'sắp hết hạn', async ({ p, thay }, T) => { await p.waitForFunction(() => !document.querySelector('.tutor-fab').classList.contains('quiet')); await p.mouse.click(700, 20); await p.waitForTimeout(800); ok((await thay()).loi, T('bấm vào trang thì lời hạn khóa còn nán lại')); await p.waitForTimeout(3200); ok(!(await thay()).be, T('rồi mới ẩn')); }));
  await Promise.all([0, 1, 2, 3].map(async (k) => { for (let i = k; i < viec.length; i += 4) await viec[i](); }));
  await b.close(); console.log(fail ? `CÒN ${fail} LỖI` : 'Đạt hết'); process.exit(fail ? 1 : 0);
})();
