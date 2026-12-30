/* Tiếng báo đúng, sai (src/js/tieng.js): mọi chỗ chấm từng câu đều kêu, tắt được, Thi thử thì im. Cần máy chủ 8765 (scripts/may-chu.py). ~30 giây */
const { chromium } = require('./chu-thuong.js').hienThu();
const BASE = process.env.BASE || 'http://localhost:8765/'; let fails = 0;
const ok = (c, t, x) => { console.log((c ? 'ok   ' : 'FAIL ') + t + (c || x === undefined ? '' : ' ' + JSON.stringify(x))); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1280, height: 900 } }), p = await c.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { sessionStorage.setItem('itts-login', 'demo'); sessionStorage.setItem('itts-tour-off', '1'); });
  /* Đếm nốt thật sự được phát, không chỉ đếm lần gọi */
  await p.addInitScript(() => { window.__n = 0; const f = OscillatorNode.prototype.start; OscillatorNode.prototype.start = function (t) { window.__n++; return f.call(this, t); }; });
  await p.goto(BASE + 'index.html'); await p.waitForFunction(() => window.App && App.store && App.tieng); await p.evaluate(() => { const s = App.store.get(); s.tourSeen = true; s.unlockAll = true; App.store.save(); if (App.tourStop) App.tourStop(); });
  const at = () => p.evaluate(() => [App.tieng.n || 0, App.tieng.last, window.__n]);
  const go = async (u, sel, st) => { await p.evaluate((u) => { App.loc.hash = u; }, u); await p.waitForSelector(sel, { timeout: 15000, state: st || 'visible' }); await p.waitForTimeout(300); };
  /* Buổi học: đi qua từng dạng câu của buổi demo (Buổi 2 TOEIC), bấm bừa rồi chấm */
  await go('#/khoa-hoc/toeic-450/buoi-2/phan-1', '.quiz');
  let keu = 0, cham = 0; await p.click('[data-act=restart]'); await p.waitForTimeout(400); { const h = await p.$('.dlg .b-r'); if (h) { await h.click(); await p.waitForTimeout(400); } }
  for (let i = 0; i < 8; i++) {
    const a0 = await at();
    for (let k = 0; k < 8 && !(await p.$('[data-act=check]:not([disabled])')); k++) { /* chọn, điền bừa tới khi bấm Kiểm tra được */
      await p.evaluate((k) => { const V = document.querySelector('.quiz'), I = [...V.querySelectorAll('input[type=text],input:not([type]),textarea')].filter((x) => !x.disabled); I.forEach((x) => { x.value = 'zz'; x.dispatchEvent(new Event('input', { bubbles: true })); }); const o = [...V.querySelectorAll('.opt,[data-qa],[data-opt],[data-bank]')].filter((x) => !x.disabled && x.dataset.act !== 'next'); if (o.length) o[k % o.length].click(); }, k); await p.waitForTimeout(120); }
    const nut = await p.$('[data-act=check]:not([disabled])'); if (nut) { await nut.click(); await p.waitForTimeout(350); const h = await p.$('.dlg .b-r'); if (h) { await h.click(); await p.waitForTimeout(350); } }
    if (await p.$('.fb-bar')) { cham++; const a1 = await at(); if (a1[0] === a0[0] + 1 && a1[2] > a0[2]) keu++; else console.log('     im ở câu', i + 1, a0, a1); }
    const nx = await p.$('.quiz [data-act=next]'); if (!nx) break; await nx.click(); await p.waitForTimeout(350); { const h = await p.$('.dlg .b-r'); if (h) { await h.click(); await p.waitForTimeout(300); } }
  }
  ok(cham >= 5 && keu === cham, `buổi học: chấm ${cham} câu, kêu ${keu}`);
  /* Luyện nhanh */
  const kho = async (ten, u, sel, chon, nut) => { await go(u, sel); const bd = await p.$('[data-act=begin]'); if (bd) { await bd.click(); await p.waitForTimeout(300); } const a0 = await at(); await p.click(chon); await p.waitForTimeout(200); await p.click(nut); await p.waitForTimeout(400); const a1 = await at(); ok(a1[0] === a0[0] + 1 && a1[2] > a0[2], ten + ': chấm là kêu (' + a1[1] + ')', [a0, a1]); };
  const T = await p.evaluate(() => { const t = App.PRACTICE.find((x) => x.skill === 'reading' && (x.qs || []).length); return t ? App.url.exam(t.id, true) : ''; });
  if (T) await kho('Luyện tập không bấm giờ', T, '[data-pchk="0"]', '.opt >> nth=0', '[data-pchk="0"]');
  await kho('Luyện nhanh', '#/luyen-tap/luyen-nhanh', '#dr-root', '[data-pk]', '[data-act=check]');
  /* Học viên tắt tiếng */
  await p.evaluate(() => { window.onbeforeunload = null; }); await p.goto(BASE + 'index.html?lai=1'); await p.waitForFunction(() => window.App && App.store && App.tieng); /* mở lại: lượt Luyện nhanh dở có hộp hỏi trước khi rời */
  await go('#/khoa-hoc/toeic-450/buoi-2/phan-1', '[data-tieng]'); await p.evaluate(() => document.querySelector('[data-tieng]').click());
  const m = await p.evaluate(() => [App.store.get().profile.mute, App.tieng('ok'), document.querySelector('[data-tieng]').getAttribute('aria-checked')]); ok(m[0] === true && m[1] === false && m[2] === 'false', 'tắt công tắc thì im', m);
  await go('#/ho-so', '[data-tieng]', 'attached'); ok(await p.evaluate(() => document.querySelector('[data-tieng]').getAttribute('aria-checked')) === 'false', 'Hồ sơ hiện đúng trạng thái đã tắt');
  await p.evaluate(() => document.querySelector('[data-tieng]').click()); ok((await p.evaluate(() => App.tieng('no'))) === true, 'bật lại thì kêu');
  ok(await p.evaluate(() => { const o = App.RULES.ansSound; App.RULES.ansSound = false; const r = App.tieng('ok') === false && App.tiengSw() === ''; App.RULES.ansSound = o; return r; }), 'admin tắt thì cả app im, không còn công tắc');
  /* Mã: màn nào chấm từng câu cũng gọi A.tieng; Thi thử thì không */
  const fs = require('fs'), R = (f) => fs.readFileSync(__dirname + '/../src/js/views/' + f + '.js', 'utf8');
  ['tvideo', 'gtry'].forEach((f) => ok(/A\.tieng\(/.test(R(f)), f + '.js có báo tiếng'));
  ['NhinTranh', 'CauMau', 'LuyenGo'].forEach((f) => ok(/A\.tieng\(/.test(fs.readFileSync(__dirname + '/../next/man/module/' + f + '.tsx', 'utf8')), f + '.tsx có báo tiếng'));
  const M = (f) => fs.readFileSync(__dirname + '/../next/man/' + f, 'utf8');
  ok(/A\.tieng\(/.test(M('bai-hoc/may.ts')), 'bai-hoc/may.ts có báo tiếng');
  ['may.ts', 'LuyenNhanh.tsx', 'SoCauSaiDe.tsx'].forEach((f) => ok(/A\.tieng\(/.test(M('luyen-tap/' + f)), 'luyen-tap/' + f + ' có báo tiếng'));
  ['mayVstep.ts', 'ThiVstep.tsx', 'mayNhieuPhan.ts', 'ThiNhieuPhan.tsx', 'BoCau.tsx', 'chung.tsx'].forEach((f) => ok(!/A\.tieng\(/.test(M('thi-thu/' + f)), f + ' không báo tiếng lúc thi'));
  ['mock', 'mock-a2', 'mock-sets', 'goal'].forEach((f) => ok(!/A\.tieng\(/.test(R(f)), f + '.js không báo tiếng lúc thi'));
  ok(!errs.length, 'không lỗi JS', errs); await b.close(); console.log(fails ? fails + ' LỖI' : 'all passed'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message.slice(0, 500)); process.exit(1); });
