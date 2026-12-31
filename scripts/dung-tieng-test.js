#!/usr/bin/env node
/* Rời câu, rời bài thì tiếng cũ phải dừng (Team academic báo lỗi 31/12/2026: "đã chuyển qua bài tiếp theo nhưng audio cũ vẫn chạy").
   Hai nguồn tiếng: file nghe và giọng đọc của trình duyệt. Giọng giả ở đây làm như giọng tải qua mạng: 400 ms sau mới kêu, lệnh dừng gọi trước lúc đó bị bỏ qua.
   Mọi cách rời: Tiếp tục, Bỏ qua, mũi tên, chọn phần khác, Thoát, Back, đổi menu, đăng xuất; kèm Luyện nhanh, module, học thử.
   Cần máy chủ 8765 (scripts/may-chu.py). Chạy: node scripts/dung-tieng-test.js   (~40 giây) */
'use strict';
const { chromium } = require('./chu-thuong.js');
const B = (process.env.BASE || 'http://localhost:8765').replace(/\/(index\.html.*)?$/, '') + '/index.html';
let sai = 0, tong = 0; const ok = (x, t, v) => { tong++; if (!x) { sai++; console.log('LỖI ' + t + (v === undefined ? '' : ' ' + JSON.stringify(v))); } };
/* Chạy trong trang: ghi mọi file đang phát (kể cả thẻ audio không gắn vào trang) và giọng máy đang kêu */
const gia = () => {
  sessionStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-tour-off', '1');
  const M = []; const P = HTMLMediaElement.prototype, cu = P.play; P.play = function () { if (!M.includes(this)) M.push(this); return cu.call(this); };
  let Q = [], nay = null, h = 0; const G = { log: [] };
  const chay = () => { if (nay || !Q.length) return; const u = nay = Q.shift(); u._keu = false;
    h = setTimeout(() => { u._keu = true; G.log.push(u.text); if (u.onstart) u.onstart(); if (nay === u) h = setTimeout(() => { nay = null; if (u.onend) u.onend(); chay(); }, 6000); }, 400); };
  Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [{ lang: 'en-GB', name: 'Mạng' }], addEventListener() {}, removeEventListener() {}, speak(u) { if (!String(u.text).trim()) return; Q.push(u); chay(); },
    cancel() { const bo = Q; Q = []; if (nay && nay._keu) { bo.unshift(nay); clearTimeout(h); nay = null; } bo.forEach((u) => u.onerror && u.onerror({ error: 'canceled' })); } } });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  window.__keu = () => M.filter((x) => !x.paused && !x.ended && !x.muted).map((x) => x.src.split('/').pop()).concat(nay && nay._keu ? ['giọng: ' + nay.text] : []);
  window.__log = G.log;
};
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const mo = async (w, dn) => { const c = await b.newContext({ viewport: { width: w, height: 860 }, isMobile: w < 500, hasTouch: w < 500 }), p = await c.newPage(); p.setDefaultTimeout(12000); p.on('pageerror', (e) => ok(false, w + 'px lỗi JS', e.message));
    await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort()); await p.addInitScript(gia); if (dn) await p.addInitScript(() => { if (!sessionStorage.getItem('__ra')) sessionStorage.setItem('itts-login', 'demo'); });
    await p.goto(B); await p.waitForFunction(() => window.App && App.store && App.docChon); if (dn) await p.evaluate(() => { const s = App.store.get(); s.tourSeen = true; s.unlockAll = true; App.store.save(); if (App.tourStop) App.tourStop(); }); return p; };
  const keu = (p) => p.evaluate(() => __keu()), di = (p, h) => p.evaluate((x) => { App._skipGuard = true; App.loc.hash = x; }, h);
  /* Đợi quá 400 ms: giọng tải chậm mà lệnh dừng bị bỏ qua thì kêu ở đây */
  const im = async (p, t) => { for (const cho of [250, 450]) { await p.waitForTimeout(cho); const k = await keu(p); if (k.length) return ok(false, t, k); } ok(true, t); };

  await Promise.all([1280, 390].map(async (w) => {
    const p = await mo(w, 1), N = w + 'px ', S = 'aa2-tc-1', G = '#/khoa-hoc/aptis-a2/buoi-1';
    await di(p, G); await p.waitForFunction(() => App.sessionsOf('aptis-a2')[0] && document.querySelector('.quiz,.card'));
    /* Bài 1 phần Phát âm của Aptis A2, đúng chỗ anh gặp: câu xếp nhóm rồi tới câu viết cuối phần */
    const toi = async (qi, ch) => { await di(p, '#/'); await p.waitForTimeout(150); await p.evaluate(([s, qi, g]) => { const L = App.store.lesson(s); L.part = 2; L.parts = { 2: { qi, si: 0, res: {}, streak: 0, best: 0, done: false } }; delete L.kq; delete L.dr; App.store.save(); App.loc.hash = g + '/phan-3'; }, [S, qi, G]);
      await p.waitForSelector('.quiz ' + ch, { state: 'attached' }); const s = p.locator('[data-act=sangcau]'); if (await s.count() && await s.isVisible()) await s.click(); await p.waitForTimeout(150); };
    const nghe = async (t, kieu) => { if (kieu === 'file') { await p.click('.quiz [data-qa=pplay]'); await p.waitForFunction(() => __keu().length); } else await p.evaluate(() => { App.tts.play('old sentence'); }); if (kieu === 'giọng đang kêu') await p.waitForFunction(() => __keu().length); };
    const CACH = { 'nút dưới câu': () => p.locator('.quiz [data-act=next]:visible,.quiz [data-act=skip]:visible').last().click(), 'câu trước': () => p.evaluate(() => { const x = document.querySelector('.quiz [data-act=prev]'); x.click(); }),
      'Thoát': () => p.evaluate(() => { const x = [...document.querySelectorAll('.quiz a,.quiz button')].find((e) => /Thoát/.test(e.textContent + (e.getAttribute('aria-label') || ''))); x.click(); }), 'Back': () => p.goBack(), 'đổi menu': () => di(p, '#/luyen-tap'), 'sang bài khác': () => di(p, '#/khoa-hoc/aptis-a2/buoi-2'), 'phần khác': () => di(p, G + '/phan-1') };
    for (const kieu of ['file', 'giọng chưa kịp kêu', 'giọng đang kêu']) for (const [ten, f] of Object.entries(CACH)) { await toi(3, '[data-qa=pplay]'); await nghe(ten, kieu); await f(); await im(p, `${N}${ten}, ${kieu}: tiếng cũ dừng`); }
    /* Chấm xong nghe lại rồi Tiếp tục */
    await toi(3, '[data-qa=pplay]'); const eq = await p.locator('.quiz .eq').count(); for (let i = 0; i < eq; i++) await p.locator('.quiz .eq').nth(i).locator('.opt').first().click(); await p.click('[data-act=check]'); await p.waitForTimeout(700); await p.click('.quiz [data-qa=pplay]'); await p.waitForFunction(() => __keu().length); await p.click('.fb-bar [data-act=next]'); await im(p, N + 'chấm xong, nghe lại, Tiếp tục: file dừng');
    /* Câu xếp nhóm: không đọc "food, food, food..." */
    await toi(4, 'select.qt-dd'); const n = await p.locator('.quiz select.qt-dd').count(); for (let i = 0; i < n; i++) await p.locator('.quiz select.qt-dd').nth(i).selectOption({ index: 1 }); await p.waitForTimeout(900); await p.evaluate(() => { App.tts.stop(); __log.length = 0; }); await p.click('[data-act=check]'); await p.waitForTimeout(1300); ok(!(await p.evaluate(() => __log.length)), N + 'câu xếp nhóm: chấm xong không đọc lặp tên nhóm', await p.evaluate(() => __log));
    await p.click('.fb-bar [data-act=next]'); await p.waitForSelector('#essay'); ok(/khoảng 6 từ/.test(await p.innerText('.quiz')), N + 'viết 2 từ vào mỗi cột của 3 cột: cần 6 từ');
    /* Dừng câu cũ không được nuốt câu mới; hai tiếng không chồng nhau */
    await p.evaluate(() => { __log.length = 0; App.tts.play('one'); App.tts.play('two'); }); await p.waitForTimeout(1500); ok((await keu(p)).join() === 'giọng: two', N + 'bấm nghe liền hai câu: chỉ câu sau kêu', [await keu(p), await p.evaluate(() => __log)]);
    await p.evaluate(() => { App.tts.stop(); App.tts.play('assets/olms/5d/26fb53387293.mp3'); }); await p.waitForFunction(() => __keu().length); await p.evaluate(() => App.tts.play('three')); await p.waitForTimeout(600); ok((await keu(p)).join() === 'giọng: three', N + 'đang phát file mà bấm giọng đọc: file dừng', await keu(p));
    ok(await p.evaluate(() => { let n = 0; App.tts.play('four', () => n++); App.tts.play('five'); return n; }) === 1, N + 'tiếng mới cắt tiếng cũ: màn cũ được báo để trả nút nghe về');
    await p.evaluate(() => App.tts.stop()); await im(p, N + 'gọi dừng là im');
    if (w > 500) {
      /* Luyện nhanh: chấm xong nghe lại rồi Câu tiếp */
      await di(p, '#/luyen-tap'); await p.waitForFunction(() => App.PRACTICE && App.PRACTICE.length && App.QTYPES); await p.waitForTimeout(500);
      const dang = await p.evaluate(() => Object.keys(App.QTYPES).find((k) => { try { const L = App.luyenNhanh.chon(k); return L.length > 1 && L.slice(0, 2).every((x) => x.q.audio); } catch (e) { return false; } }));
      if (!dang) ok(false, 'Luyện nhanh: không có dạng câu nghe nào để thử'); else {
        await di(p, '#/luyen-tap/dang-cau/' + dang); await p.waitForSelector('[data-pk]'); await p.click('[data-pk="0"]'); await p.locator('button:has-text("Kiểm tra")').first().click(); await p.waitForTimeout(400);
        await p.locator('.audio .play').first().click(); await p.waitForTimeout(700); ok((await keu(p)).length, 'Luyện nhanh: nghe lại được sau khi chấm'); await p.locator('button:has-text("Câu tiếp"),button:has-text("Tiếp tục"),[data-act=next]').first().click(); await im(p, 'Luyện nhanh: sang câu thì dừng'); }
      /* Module */
      await di(p, '#/module/nhin-tranh/' + await p.evaluate(() => App.PIC_SETS[0].id)); const o = p.locator('#pic-in'); await o.fill('zzz'); await o.press('Enter'); await p.click('[data-act=next]'); await im(p, 'Nhìn tranh: sang tranh thì dừng');
      /* Đăng xuất */
      await toi(3, '[data-qa=pplay]'); await nghe('', 'file'); await p.evaluate(() => { sessionStorage.setItem('__ra', 1); (App.auth.logout || App.auth.out || App.auth.signOut).call(App.auth); }); await p.waitForTimeout(500); await im(p, 'đăng xuất: dừng');
    }
    await p.context().close();
  }));
  await b.close(); console.log(sai ? `dung-tieng-test: ${sai}/${tong} lỗi` : `dung-tieng-test: đạt hết (${tong} chỗ)`); process.exit(sai ? 1 : 0);
})().catch((e) => { console.log('LỖI', e.message.slice(0, 600)); process.exit(1); });
