/* Các câu nghe chung một đoạn để chung một màn, chấm một lượt (anh chốt 29/12/2026; docs/10 mục 57).
   Đi như học viên trên máy tính và điện thoại: làm thiếu câu thì chưa Kiểm tra được, chấm cả nhóm, lời thoại chỉ mở sau khi chấm, vào lại còn nguyên,
   bấm số thì cuộn tới câu, làm lại chỉ hiện câu sai, làm đúng thì hết trong Sổ câu sai, bài dở theo cách cũ (từng câu) được điền sẵn.
   Chạy: python3 scripts/may-chu.py & node scripts/nghe-chung-test.js (~30 giây) */
const { chromium } = require('./chu-thuong.js');
const B = (process.env.BASE || 'http://localhost:8765/') + 'dev.html#/', BAI = 'khoa-hoc/vstep-b1ft/buoi-5/phan-4';
let bad = 0; const ok = (c, t, x) => { if (!c) bad++; console.log(c ? '✓' : '✗', t, c || x == null ? '' : JSON.stringify(x).slice(0, 400)); };
(async () => {
  const b = await chromium.launch();
  await Promise.all([[1280, 850, 'máy tính'], [390, 844, 'điện thoại']].map(async ([w, h, ten]) => {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500 })).newPage(), loi = []; p.setDefaultTimeout(9000); p.on('pageerror', (e) => loi.push(e.message));
    const t = (c, s, x) => ok(c, ten + ': ' + s, x), L = () => p.evaluate(() => { const l = App.store.get().lessons.v5, s = l.parts[3]; return { res: s.res[0], qn: (s.qn || {})[0], qw: (s.qw || {})[0], qb: (s.qb || {})[0], sai: App.mistakes.count(App.VSTEP_SESSIONS[4]), kq: Object.keys(l.kq || {}).length, streak: s.streak }; });
    const mo = async () => { await p.goto('about:blank'); await p.goto(B + BAI); await p.waitForSelector('.card.quiz .eq'); await p.waitForTimeout(500); }, so = () => p.locator('.card.quiz .eq').count(), kt = () => p.locator('.foot [data-act=check]');
    /* chọn cho các câu đang hiện; sai: số thứ tự (từ 0, theo màn) những câu cố ý làm sai */
    const chon = async (D, sai) => { for (const k of D) await p.evaluate(([k, s]) => { const l = App.store.get().lessons.v5, P = App.VSTEP_SESSIONS[4].parts[3].pages[0], E = document.querySelectorAll('.card.quiz .eq')[k], n = +E.querySelector('h4').textContent.match(/^(\d+)\./)[1] - 1, q = P.qs[n]; E.querySelectorAll('.opt')[s ? (q.a + 1) % q.opts.length : q.a].click(); }, [k, sai.includes(k)]); await p.waitForTimeout(150); };
    await p.goto(B); await p.waitForFunction(() => window.App && App.store && App.VSTEP_SESSIONS); await p.waitForTimeout(500); await p.evaluate(() => { const s = App.store.get(); s.lessons = {}; s.unlockAll = true; App.store.save(); });
    await mo(); const N = await p.evaluate(() => App.VSTEP_SESSIONS[4].parts[3].pages[0].qs.length), all = [...Array(N).keys()];
    t(await so() === N && N > 3, 'cả nhóm trên một màn, một nút Kiểm tra', [await so(), await kt().count()]);
    t(await p.locator('.sc-khoa').count() === 1 && !await p.locator('.transcript').count(), 'chưa chấm thì lời thoại còn khóa');
    await chon(all.slice(0, N - 1), [1, 2]); t(await kt().isDisabled() && /1 câu/.test(await p.locator('.f-thieu').textContent()), 'còn một câu chưa làm thì chưa Kiểm tra được');
    await mo(); t(await p.locator('.opt.sel').count() === N - 1, 'thoát ra vào lại còn các câu đã chọn', await p.locator('.opt.sel').count());
    await chon([N - 1], []); await kt().click(); await p.waitForTimeout(700);
    let r = await L(); t(r.qn[1] === N && r.qn[0] === N - 2 && r.qw.join() === '1,2' && !r.qb && r.sai === 2 && r.kq === N, 'chấm một lượt, ghi từng câu, câu sai vào sổ', r);
    t(await p.locator('.transcript').isVisible() && await p.locator('.eq .fb.ok').count() === N - 2 && await p.locator('.eq .fb.no').count() === 2, 'chấm xong mở lời thoại, lời giải dưới từng câu');
    t(await p.locator('.fb-bar.some').count() === 1, 'thanh kết quả báo đúng mấy câu', await p.locator('.fb-bar').textContent());
    await mo().catch(() => {}); await p.evaluate(() => document.querySelector('[data-jump="3:0:0"]').click()); await p.waitForTimeout(400);
    t(await so() === N && await p.locator('.fb-bar').count() === 1, 'mở lại thấy bài đã chấm');
    await p.evaluate((j) => document.querySelector(`[data-jump="3:0:${j}"]`).click(), N - 1); await p.waitForTimeout(400);
    t(await p.evaluate((k) => { const y = document.querySelectorAll('.card.quiz .eq')[k].getBoundingClientRect(); return y.top > 40 && y.top < innerHeight * 0.8; }, N - 1), 'bấm số câu cuối thì cuộn tới câu đó');
    /* Làm lại câu sai: chỉ hiện hai câu sai */
    await p.evaluate(() => App.mistakes.redo('v5', ['3:0'])); await p.waitForTimeout(900);
    t(await so() === 2 && /2–3\//.test(await p.locator('.q-n, .qtop .stat').first().textContent()), 'làm lại chỉ hiện các câu sai', [await so(), await p.locator('.q-n, .qtop .stat').first().textContent()]);
    t(await p.locator('.sc-khoa').count() === 1, 'đang làm lại thì lời thoại khóa lại'); await chon([0, 1], []); await kt().click(); await p.waitForTimeout(700);
    r = await L(); t(r.sai === 0 && !r.qw && r.res === true && r.qn[0] === N, 'làm đúng lại thì sổ hết câu sai, đủ điểm', r);
    /* Bấm Làm lại rồi bỏ ngang: kết quả cũ không mất. Sai một câu thì làm lại như câu lẻ, còn số thứ tự */
    await mo().catch(() => {}); await p.evaluate(() => document.querySelector('[data-jump="3:0:0"]').click()); await p.waitForTimeout(400); await p.click('[data-act=lamlai]'); await p.waitForTimeout(400); t(await so() === N && !await p.locator('.fb-bar').count(), 'Làm lại: cả nhóm trống để làm mới');
    await p.evaluate(() => { App.store.get().lessons.v5.parts[3].qi = 0; }); await p.evaluate(() => App.views); await p.goto('about:blank'); await p.goto(B + BAI); await p.waitForSelector('.card.quiz'); await p.waitForTimeout(400); await p.evaluate(() => document.querySelector('[data-jump="3:0:0"]').click()); await p.waitForTimeout(400); t(await p.locator('.fb-bar.ok').count() === 1, 'bỏ ngang lượt làm lại thì kết quả cũ còn nguyên');
    await p.click('[data-act=lamlai]'); await p.waitForTimeout(400); await chon(all, [3]); await kt().click(); await p.waitForTimeout(700);
    { const y = () => p.evaluate(() => { const a = document.querySelector('.qt-pass .audio').getBoundingClientRect(); return a.top >= 0 && a.bottom < innerHeight / 2; }); await p.evaluate(() => { const e = document.querySelectorAll('.card.quiz .eq')[3]; scrollTo(0, scrollY + e.getBoundingClientRect().top - 260); }); await p.waitForTimeout(400); t(await y(), 'đang xem lời giải câu 4 vẫn thấy thanh nghe'); }
    await p.evaluate(() => App.mistakes.redo('v5', ['3:0'])); await p.waitForTimeout(900); t(await so() === 1 && await p.locator('.foot [data-act=check]').count() === 1, 'còn một câu sai thì làm lại như câu lẻ', await so()); await p.evaluate(() => { const q = App.VSTEP_SESSIONS[4].parts[3].pages[0].qs[3]; document.querySelectorAll('.card.quiz .opt')[q.a].click(); }); await kt().click(); await p.waitForTimeout(600); r = await L(); t(r.sai === 0 && r.qn[0] === N, 'sửa xong câu cuối thì sổ sạch', r);
    /* Học dở theo cách cũ: mới chấm hai câu đầu */
    await p.evaluate((N) => { const l = App.store.get().lessons.v5, s = l.parts[3]; Object.keys(l.kq).forEach((k) => { if (+k.split('.')[1] > 1) delete l.kq[k]; }); delete s.res[0]; s.qi = 0; s.done = false; s.qn[0] = [2, N]; s.qb = { 0: [...Array(N - 2).keys()].map((i) => i + 2) }; s.redo = s.rq = null; l.redoN = 0; App.store.save(); }, N);
    await mo(); t(await so() === N && await p.locator('.opt.sel').count() === 2 && !await p.locator('.fb-bar').count(), 'bài dở theo cách cũ: điền sẵn hai câu đã làm, làm nốt', await p.locator('.opt.sel').count());
    t(!loi.length, 'không lỗi trang', loi.slice(0, 3));
  }));
  await b.close(); console.log(bad ? bad + ' lỗi' : 'all passed'); process.exit(bad ? 1 : 0);
})();
