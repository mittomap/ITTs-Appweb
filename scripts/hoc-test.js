/* Màn học (vòng chấm 2, 23/12/2026): Học tiếp về đúng chỗ dở, sang phần kế không hỏi lại và đổi địa chỉ, nối cặp chấm khi bấm Kiểm tra,
   đếm theo ô, nút Kiểm tra luôn trong màn, Luyện tập chọn rồi mới chấm, mất mạng tải lại vẫn còn bài.
   Chạy: python3 scripts/may-chu.py & node scripts/hoc-test.js   (~20 giây; smoke-test.js tự gọi; ORIGIN đổi địa chỉ máy chủ) */
const { chromium } = require('playwright'); const B = (process.env.ORIGIN || 'http://localhost:8765/').replace(/\/?$/, '/'), DAY = 864e5;
let fail = 0; const ok = (c, m) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + m); };
(async () => {
  const b = await chromium.launch();
  await Promise.all([390, 1366].map(async (w) => {
    const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 768 }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(), N = w + 'px ', errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await c.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); await p.goto(B);
    await p.evaluate((D) => { localStorage.clear(); sessionStorage.setItem('itts-login', 'h1'); ['itts-tour-off', 'itts-sw'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'h1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uh1', JSON.stringify({ ownedCourses: ['vstep-a2'], course: 'vstep-a2', profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: [{ name: 'x', cid: 'vstep-a2', kind: 'Khóa học', at: Date.now() - 3 * D, months: 6, price: 1, paid: 1 }] } })); }, DAY);
    const S0 = 'khoa-hoc/vstep-a2/buoi-1/', to = async (h) => { await p.goto('about:blank'); await p.goto(B + h); await p.waitForFunction(() => window.App && App.curView && App.curView() && document.querySelector('.card.quiz,.eq,.dr,.ho'), null, { timeout: 12000 }); await p.waitForTimeout(200); };
    const qn = () => p.evaluate(() => { const L = App.store.lesson('va2-1'); return L.part + ':' + ((L.parts[L.part] || {}).qi); });
    await to(S0);
    const M = await p.evaluate(() => { const A = App, P = A.findSession('va2-1').parts, f = (t) => { for (let i = 0; i < P.length; i++) for (let k = 0; k < P[i].pages.length; k++) if (t(P[i].pages[k])) return [i, k]; }; return { match: f((q) => q.kind === 'match'), o: f((q) => q.kind === 'passage' && q.qs.length === 1 && q.qs[0].kind === 'dd' && q.qs[0].blanks.length > 4), cards: f((q) => q.kind === 'cards'), n: P[0].pages.length }; });
    const dat = async (m) => { await p.evaluate(([pi, gi]) => { const L = App.store.lesson('va2-1'); L.parts = {}; L.dr = {}; L.parts[pi] = { qi: gi, res: {}, hearts: 5, streak: 0, best: 0, xp: 0, done: false }; L.part = pi; App.openSession('va2-1'); App.store.save(); }, m); await to(S0 + 'phan-' + (m[0] + 1) + '/'); };
    const nut = () => p.evaluate(() => { const z = document.querySelector('.card.quiz>.foot'), r = z && z.getBoundingClientRect(); return !!r && r.top > 0 && r.bottom <= innerHeight + 1; });
    if (M.match) { await dat(M.match); ok(await nut(), N + 'nối cặp: nút nằm trong màn'); const n = await p.locator('[data-m^=L]').count(); await p.click('[data-m=L0]'); await p.click('[data-m=R0]'); await p.click('[data-m=L0]'); ok(await p.locator('.mt-on').count() === 0, N + 'nối cặp: bấm lại là gỡ');
      for (let i = 0; i < n; i++) { await p.click(`[data-m=L${i}]`); await p.click(`[data-m=R${i < 2 ? 1 - i : i}]`); } ok(await p.locator('.mt-kq').count() === 0, N + 'nối đủ cặp: chưa chấm khi chưa bấm Kiểm tra');
      await p.click('[data-act=check]'); ok(await p.locator('.mt-kq .no').count() === 2 && await p.locator('.mt-dung').count() === 2 && new RegExp(`${n - 2}/${n} cặp`).test(await p.innerText('.fb-bar')), N + 'nối cặp: chỉ rõ cặp sai và cặp đúng'); }
    if (M.o) { await dat(M.o); ok(await nut(), N + 'bài dài: nút Kiểm tra trong màn'); await p.evaluate(() => { const q = App.findSession('va2-1').parts[App.store.lesson('va2-1').part].pages[App.store.lesson('va2-1').parts[App.store.lesson('va2-1').part].qi].qs[0]; document.querySelectorAll('.q-body select').forEach((s, i) => { const v = Array.isArray(q.blanks[i]) ? q.blanks[i][0] : '', o = [...s.options]; s.value = (i % 2 ? o.find((x) => x.value && x.text !== v) : o.find((x) => x.text === v) || o[1]).value; s.dispatchEvent(new Event('input', { bubbles: true })); }); }); await p.click('[data-act=check]'); const t = await p.innerText('.fb-bar'); ok(/\d+\/\d+ ô/.test(t) && !/0\/1 câu/.test(t), N + 'một câu nhiều ô: đếm theo ô ' + (t.match(/\d+\/\d+ \S+/) || '')); }
    if (M.cards) { await dat(M.cards); for (let i = 0, n = await p.locator('[data-flip]').count(); i < n; i++) await p.locator('[data-flip]').nth(i).click(); await p.click('[data-act=check]'); ok(await qn() === M.cards[0] + ':' + (M.cards[1] + 1), N + 'thẻ từ: một nút là sang câu kế'); }
    /* Học tiếp */
    await p.evaluate((n) => { const L = App.store.lesson('va2-1'), res = {}; for (let i = 0; i < n; i++) res[i] = i > 2; L.parts = { 0: { qi: n, res, hearts: 5, streak: 0, best: 1, xp: 9, done: true }, 2: { qi: 1, res: { 0: true, 1: false }, hearts: 4, streak: 0, best: 1, xp: 9, done: false } }; L.part = 2; delete App.store.get().openSes; App.store.save(); }, M.n);
    await to(S0); ok(await qn() === '2:2', N + 'Học tiếp: về đúng hoạt động đang dở ' + await qn());
    await to(S0 + 'phan-1/'); await p.click('[data-act=nextpart]'); await p.waitForTimeout(200); ok(/phan-2\/?$/.test(p.url()) && await p.locator('.dlg').count() === 0, N + 'sang phần kế: không hỏi lại, địa chỉ đổi theo');
    /* Luyện tập, Luyện nhanh: chọn rồi mới chấm */
    await to('luyen-tap/luyen-nhanh/'); await p.click('.dr [data-pk="0"]'); ok(await p.locator('.dr .opt.good').count() === 0, N + 'Luyện nhanh: chạm đáp án chưa chấm'); await p.click('.dr [data-pk="1"]'); await p.click('.dr [data-act=check]'); ok(await p.locator('.dr .opt.good').count() === 1 && await p.locator('.dr [data-act=next]').count() === 1, N + 'Luyện nhanh: Kiểm tra mới chấm');
    /* Mất mạng */
    await to(S0 + 'phan-1/'); const du = async () => { const k = await caches.keys(); if (!k.length) return false; const c = await caches.open(k[0]), L = await c.keys(), v = document.querySelector('meta[name="app-version"]').content.replace('?v=', ''), can = performance.getEntriesByType('resource').map((x) => x.name).filter((x) => /\/dist\/.*\.(js|css)(\?|$)/.test(x)); return L.length && can.length && can.every((x) => L.some((r) => r.url === x)) && L.some((r) => /404\.html$/.test(r.url)); }; /* tự hỏi lại: waitForFunction không chờ hàm async */ let co = false; for (let k = 0; k < 60 && !(co = await p.evaluate(du)); k++) await p.waitForTimeout(400); if (!co) ok(false, N + 'kho ngoại tuyến không đủ gói');
    await c.setOffline(true); await p.reload().catch(() => {}); const con = await p.waitForSelector('.card.quiz', { timeout: 12000 }).then(() => true, () => false); ok(con, N + 'mất mạng, tải lại: vẫn thấy bài đang học'); await c.setOffline(false);
    ok(!errs.length, N + 'không lỗi JS ' + (errs[0] || '')); await c.close();
  }));
  await b.close(); console.log(fail ? fail + ' lỗi' : 'hoc-test: đạt'); process.exit(fail ? 1 : 0);
})();
