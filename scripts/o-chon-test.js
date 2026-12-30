/* Ô chọn (<select>) theo kiểu app (src/js/o-chon.js, docs/10 mục 67): mở, chọn, bàn phím, hộp thoại, điện thoại; chữ mục đang chọn không bị cắt.
   Chạy: python3 scripts/may-chu.py & node scripts/o-chon-test.js  (~20 giây; smoke-test.js tự gọi). ANH=/tmp/thu-muc: chụp từng ca */
const { chromium } = require('./chu-thuong.js'), fs = require('fs');
const B = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, ''), ANH = process.env.ANH; let fail = 0;
const ok = (c, t, x) => { if (!c) fail++; console.log((c ? 'OK  ' : 'FAIL ') + t + (c || x == null ? '' : ' → ' + JSON.stringify(x).slice(0, 300))); };
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'];
/* Ô nào có chữ (mục dài nhất) rộng hơn chỗ dành cho chữ */
const CAT = () => [...document.querySelectorAll('select')].filter((s) => s.offsetWidth > 2 && s.checkVisibility()).map((s) => { const c = getComputedStyle(s), x = document.createElement('canvas').getContext('2d'); x.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;
  const o = s.selectedOptions[0], can = o ? x.measureText(o.text).width : 0, co = s.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); return can > co + 1 ? `${s.id || s.className.slice(0, 30)}: "${o.text}" cần ${Math.round(can)}, có ${Math.round(co)}` : ''; }).filter(Boolean);
(async () => {
  const b = await chromium.launch(); if (ANH) fs.mkdirSync(ANH, { recursive: true });
  await Promise.all([1920, 1280, 700, 390, 360].map(async (w) => {
    const dt = w < 760, c = await b.newContext({ viewport: { width: w, height: 820 }, isMobile: dt, hasTouch: dt, reducedMotion: 'reduce' }), p = await c.newPage(), T = (t) => `${w}px ${t}`;
    p.on('pageerror', (e) => ok(false, T('lỗi JS'), e.message)); await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort());
    await p.addInitScript((ids) => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', 'u1'); if (localStorage.getItem('itts-accounts')) return; localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ buddy: 'dau', ownedCourses: ids, course: 'aptis-b1', profile: { name: 'Lan', focus: { ex: 'APTIS', at: Date.now() - 6e4 } }, account: { v2: 1, v3: 1, items: ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 5 * 864e5, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 })) } })); }, VA);
    await p.goto(B + 'index.html'); await p.waitForFunction(() => window.App && App.curView && App.curView());
    const di = async (h) => { await p.evaluate((h) => { App._skipGuard = true; App.loc.hash = h; }, h); await p.waitForTimeout(500); await p.waitForFunction(() => !document.querySelector('.ss-wait')); }, chup = (t) => ANH && p.screenshot({ path: `${ANH}/${w}-${t}.png` });
    /* Tên chặng dài nhất: có kèm tốc độ (anh gửi ảnh 30/12/2026) */
    await p.evaluate(() => { const N = App.courseName; App.courseName = (x) => N(x) + (/tốc độ/.test(N(x)) ? '' : ', tốc độ nhanh'); }); await di('#/tien-do');
    const S = '.pg-csel select'; await p.waitForSelector(S); await p.evaluate(() => document.fonts.ready);
    const chat = await p.evaluate(CAT); ok(!chat.length, T('Tiến độ: tên chặng kèm tốc độ hiện trọn trong ô chọn'), chat); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), T('Tiến độ: không tràn ngang'));
    const v0 = await p.inputValue(S);
    if (dt) { await p.evaluate((s) => { const e = document.querySelector(s), o = { bubbles: true, cancelable: true }; e.dispatchEvent(new PointerEvent('pointerdown', { ...o, pointerType: 'touch' })); window.KQ = e.dispatchEvent(new MouseEvent('mousedown', o)); }, S);
      ok(await p.evaluate(() => KQ && !document.querySelector('.oc-ds')), T('chạm tay thì để máy mở bảng chọn của máy')); await chup('tien-do'); }
    else {
      await p.click(S); await p.waitForSelector('.oc-ds'); await chup('tien-do');
      const h = await p.evaluate((s) => { const a = document.querySelector(s).getBoundingClientRect(), d = document.querySelector('.oc-ds').getBoundingClientRect(); return { trai: Math.abs(a.left - d.left), tren: d.top - a.bottom, rong: d.width - a.width, phai: innerWidth - d.right, n: document.querySelectorAll('.oc-o').length, cuon: document.querySelector('.oc-ds').scrollHeight - document.querySelector('.oc-ds').clientHeight }; }, S);
      ok(h.trai < 2 && h.tren >= 3 && h.tren < 12 && h.rong > -2 && h.phai > 0 && h.n === 6 && h.cuon < 2, T('danh sách nằm ngay dưới ô, đủ 6 chặng, không phải cuộn'), h);
      await p.click('.oc-o:first-child'); await p.waitForTimeout(300); ok(await p.inputValue(S) !== v0 && !(await p.$('.oc-ds')), T('bấm một dòng thì đổi chặng, danh sách đóng')); const v1 = await p.inputValue(S);
      await p.focus(S); await p.keyboard.press('ArrowDown'); await p.waitForSelector('.oc-ds'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Escape'); ok(await p.inputValue(S) === v1 && !(await p.$('.oc-ds')), T('Esc thì đóng, không đổi'));
      await p.keyboard.press(' '); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); ok(await p.inputValue(S) === await p.$eval(S, (e) => e.options[e.options.length - 1].value), T('bàn phím: Space, End, Enter'));
      await p.focus(S); await p.keyboard.press(' '); await p.keyboard.type('vstep'); await p.keyboard.press('Enter'); await p.waitForTimeout(300); ok(/^VSTEP/.test(await p.$eval(S, (e) => e.selectedOptions[0].text)), T('gõ chữ thì nhảy tới dòng đó'));
      await p.click(S); await p.click(S); ok(!(await p.$('.oc-ds')), T('bấm ô lần nữa thì đóng')); await p.click(S); await p.mouse.click(w - 5, 400); ok(!(await p.$('.oc-ds')), T('bấm ra ngoài thì đóng'));
      await p.click(S); await p.evaluate(() => { App.loc.hash = '#/ho-so'; }); await p.waitForTimeout(400); ok(!(await p.$('.oc-ds')), T('sang trang khác thì danh sách không còn'));
    }
    let so = 0; for (const h of ['#/ho-so/thong-tin', '#/dang-ky-thi/moi', '#/module/tu-vung/so-tay']) { await di(h); if (/dang-ky/.test(h)) { await p.click('#view [data-ex=VSTEP]'); await p.click('#view [data-nav="1"]'); await p.waitForTimeout(300); }
      so += await p.$$eval('#view select', (L) => L.length); const L = await p.evaluate(CAT); ok(!L.length, T(h + ': ô chọn không cắt chữ'), L); await chup(h.replace(/\W+/g, '_')); } ok(so >= 3, T('có soi được ô chọn ở Hồ sơ, Đăng ký thi (' + so + ' ô)'));
    /* Câu chọn từ thả xuống trong bài học: chọn xong ô ghi đúng từ, không phải kiểm bằng danh sách của trình duyệt */
    await di('#/tien-do'); const q = await p.evaluate(() => { App.store.get().unlockAll = true; for (const id of ['vstep-b1', 'vstep-a2', 'aptis-a2', 'aptis-b1', 'vstep-b2']) for (const s of App.sessionsOf(id)) for (let i = 1; i < (s.parts || []).length; i++) { const g = s.parts[i].pages.findIndex((x) => x.kind === 'dd'); if (g >= 0) { App.store.lesson(s.id).parts = { [i]: { qi: g, res: {} } }; return App.url.lesson(s.id, i); } } return null; });
    if (q) { await di(q); const D = '#full select.qt-dd'; if (await p.waitForSelector(D, { timeout: 4000 }).catch(() => null)) { const L = await p.evaluate(CAT); ok(!L.length, T('màn học: ô thả xuống không cắt chữ'), L); await chup('man-hoc');
      if (!dt) { await p.click(D); await p.waitForSelector('.oc-ds'); await chup('man-hoc-mo'); await p.click('.oc-o:nth-child(2)'); await p.waitForTimeout(200); ok(!!(await p.$eval(D, (e) => e.value)), T('màn học: chọn từ trong danh sách thì ô có từ đó')); } } else console.log('    chưa mở được câu thả xuống ở', q); }
    await c.close();
  }));
  /* Hộp thoại: Esc chỉ đóng danh sách, không đóng hộp; mục tắt không chọn được; ô sát đáy thì danh sách mở lên trên */
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort()); await p.goto(B + 'index.html'); await p.waitForFunction(() => window.App && App.curView && App.curView());
  await p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = '<select id="t1" style="position:fixed;left:900px;bottom:12px;z-index:900"><option>Một</option><option disabled>Hai</option><optgroup label="Nhóm"><option>Ba</option></optgroup></select>'; document.body.appendChild(d); window.ESC = 0; window.DOI = 0; document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ESC++; }); d.addEventListener('change', () => DOI++); });
  await p.click('#t1'); await p.waitForSelector('.oc-ds'); const r = await p.evaluate(() => { const a = document.querySelector('#t1').getBoundingClientRect(), d = document.querySelector('.oc-ds').getBoundingClientRect(); return [d.bottom <= a.top, d.top >= 0]; }); ok(r[0] && r[1], 'ô sát đáy: danh sách mở lên trên', r);
  await p.keyboard.press('Escape'); ok(await p.evaluate(() => ESC === 0 && !document.querySelector('.oc-ds')), 'Esc chỉ đóng danh sách, hộp thoại bên dưới không nhận');
  await p.click('#t1'); await p.click('.oc-o[aria-disabled]', { force: true }); ok(await p.inputValue('#t1') === 'Một', 'dòng đang tắt thì không chọn được'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); ok(await p.inputValue('#t1') === 'Ba' && await p.evaluate(() => DOI) === 1, 'bàn phím bỏ qua dòng tắt, phát change đúng một lần');
  /* Người duyệt bắt 30/12/2026: trang tự thu phóng mà không có App.zf (web); mục bị vẽ lại lúc đang mở; khung khác tự cuộn */
  for (const z of ['0.9', '1.15']) { await p.evaluate((z) => { App.zf = null; document.documentElement.style.zoom = z; const s = document.querySelector('#t1'); s.style.bottom = 'auto'; s.style.top = '90px'; s.style.left = '500px'; }, z); await p.click('#t1'); const h = await p.evaluate(() => { const a = document.querySelector('#t1').getBoundingClientRect(), d = document.querySelector('.oc-ds').getBoundingClientRect(); return [d.left - a.left, d.top - a.bottom, d.width - a.width].map(Math.round); }); ok(Math.abs(h[0]) < 2 && h[1] >= 3 && h[1] < 12 && h[2] > -2, `trang thu phóng ${z}: danh sách vẫn khớp ô`, h); await p.keyboard.press('Escape'); }
  await p.evaluate(() => { const s = document.querySelector('#t1'); s.innerHTML = '<option>Một</option><option>Hai</option><option>Ba</option>'; const k = document.createElement('div'); k.id = 'kk'; k.style.cssText = 'height:40px;overflow:auto'; k.innerHTML = '<p style="height:400px">x</p>'; document.body.appendChild(k); });
  await p.click('#t1'); await p.evaluate(() => { document.querySelector('#kk').scrollTop = 50; }); await p.waitForTimeout(100); ok(!!(await p.$('.oc-ds')), 'khung khác tự cuộn thì danh sách vẫn mở');
  await p.evaluate(() => { document.querySelector('#t1').innerHTML = '<option>Không</option><option>Một</option><option>Hai</option><option>Ba</option>'; }); await p.click('.oc-o:nth-child(3)'); ok(await p.inputValue('#t1') === 'Ba', 'mục bị vẽ lại lúc đang mở: vẫn chọn đúng dòng', await p.inputValue('#t1'));
  await b.close(); console.log(fail ? `\n${fail} lỗi` : '\nĐạt'); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
