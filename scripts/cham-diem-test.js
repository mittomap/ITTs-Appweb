/* Kiểm chấm từng phần (RULES.partial) và loại phần 'qt' trong Thi thử. ~50 giây.
   python3 scripts/may-chu.py &  node scripts/cham-diem-test.js     (smoke-test.js tự gọi)
   Công thức A.qt.points · buổi học (%, làm lại, tắt công tắc) · Luyện tập + sổ câu sai làm lại đúng dạng · đề APTIS B1 số 2 từ lúc thi tới xem lại · trình soạn. SHOT=<thư mục> để chụp ảnh. */
const { chromium } = require('./chu-thuong.js').hienThu();
const BASE = process.env.BASE || 'http://localhost:8765/', SHOT = process.env.SHOT || '';
let fail = 0; const ok = (c, n, x) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + n + (c || x === undefined ? '' : '  ·  ' + JSON.stringify(x))); };
const Q = require('../src/js/qt.js');
{
  const pt = (q, m) => { const s = Q.fresh(q); m(s); const r = Q.raw(q, s); return r.r + '/' + r.n; }, ms = { kind: 'ms', opts: ['a', 'b', 'c', 'd'], a: [0, 1] };
  ok(pt(ms, (s) => { s.picks = [0]; }) === '1/2' && pt(ms, (s) => { s.picks = [0, 1, 2]; }) === '1/2' && pt(ms, (s) => { s.picks = [0, 1, 2, 3]; }) === '0/2', 'chọn nhiều: bấm hết mọi ô không được điểm');
  { const m3 = { kind: 'ms', q: 'x', opts: ['a', 'b', 'c', 'd'], a: [0, 1, 2] };
    ok(pt(m3, (s) => { s.picks = [0, 1, 2, 3]; }) === '0/3' && pt(m3, (s) => { s.picks = [0, 1]; }) === '2/3', 'chọn nhiều đáp án: bấm hết mọi ô được 0 điểm kể cả khi đáp án đúng quá nửa'); }
  ok(pt({ kind: 'fill', s: '{{1}} {{2}} {{3}}', blanks: [['a', [], []], ['b', [], []], ['c', [], []]] }, (s) => { s.vals = ['a', 'x', 'c']; }) === '2/3', 'điền từ: mỗi ô một ý');
  ok(pt({ kind: 'mc', opts: ['a', 'b'], a: 1 }, (s) => { s.pick = 1; }) === '1/1' && pt({ kind: 'mc', opts: ['a', 'b'], a: 1 }, (s) => { s.pick = 0; }) === '0/1', 'trắc nghiệm: 1 ý');
  ok(pt({ kind: 'passage', qs: [{ kind: 'mc', opts: ['a', 'b'], a: 1 }, ms] }, (s) => { s.sub[0].pick = 1; s.sub[1].picks = [0]; }) === '2/3', 'bài đọc: cộng ý của các câu con');
}
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const open = async (w, h) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: SHOT ? 2 : 1, permissions: ['microphone'] }), p = await c.newPage(), errs = [];
    p.on('pageerror', (x) => errs.push(x.message)); p.on('dialog', (d) => d.accept()); await p.route(/script\.google/, (r) => r.abort());
    await p.addInitScript(() => { try { sessionStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); } catch (e) { /* bỏ qua */ } });
    return [p, errs, c];
  };
  const shot = async (p, n) => { if (SHOT) await p.screenshot({ path: SHOT + '/' + n + '.png' }); };
  const over = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const SID = 't45s2', PI = 4, HASH = '#/khoa-hoc/toeic-450/buoi-2';

  /* ---------- Buổi học ---------- */
  const lesson = async (w, h) => {
    const [p, errs, c] = await open(w, h), N = w + 'px buổi học: ';
    try {
      await p.goto(BASE + 'index.html' + HASH); await p.waitForFunction(() => window.App && App.sessionsOf && App.sessionsOf('toeic-450').length > 1);
      const K = await p.evaluate((PI) => App.sessionsOf('toeic-450')[1].parts[PI].pages.map((x) => [x.kind, (x.items || x.blanks || []).length]), PI), gi = K.findIndex((x) => x[0] === 'lm'), n = K[gi][1], T = K.length;
      /* làm câu ghép danh sách với `good` ý đúng */
      const go = async (good, reset, fast) => {
        await p.evaluate(([gi, PI, SID, reset]) => { const L = App.store.lesson(SID), o = L.parts[PI] || {}; L.parts[PI] = Object.assign(o, { qi: gi, streak: 2, done: false }, reset ? { res: {}, pt: {}, again: 0 } : {}); if (reset) { L.wrong = {}; ['top', 'topPt', 'topDone', 'topQi', 'topBest', 'rsV'].forEach((k) => delete o[k]); } location.hash = '#/khoa-hoc'; }, [gi, PI, SID, reset]);
        await p.waitForTimeout(120); await p.evaluate((h) => { location.hash = h; }, HASH + '/phan-' + (PI + 1)); await p.waitForSelector('[data-act=check],[data-act=lamlai]');
        /* mở lại phần thì app đưa tới hoạt động chưa làm: đi mũi tên về đúng câu cần thử */
        for (let k = 0; k < 20; k++) { const at = await p.evaluate(([PI, SID]) => App.store.lesson(SID).parts[PI].qi, [PI, SID]); if (at === gi) break; await p.click('.nav[data-act=' + (at > gi ? 'prev' : 'next') + '], .end [data-act=prev]'); await p.waitForTimeout(60); }
        if (await p.$('[data-act=lamlai]')) { await p.click('[data-act=lamlai]'); await p.waitForTimeout(900); /* bấm sát quá bị coi là bấm đúp */ } /* bài đã chấm mở lại vẫn hiện kết quả, bấm Làm lại mới làm tiếp được */
        const sel = p.locator('select[data-qin=lm]'), it = await p.evaluate(([gi, PI]) => { const q = App.sessionsOf('toeic-450')[1].parts[PI].pages[gi]; return { a: q.items.map((x) => x[1]), n: q.list.length }; }, [gi, PI]);
        /* ý sai: dùng mục thừa hoặc đổi chỗ các mục của những câu còn lại */
        const rest = it.a.slice(good), wrong = rest.length > 1 ? rest.slice(1).concat(rest[0]) : rest.map((a) => [...Array(it.n).keys()].find((x) => !it.a.includes(x)));
        await p.waitForTimeout(500); for (let i = 0; i < it.a.length; i++) await sel.nth(i).selectOption(String(i < good ? it.a[i] : wrong[i - good]));
        await p.click('[data-act=check]'); await p.waitForTimeout(80);
        return p.evaluate(([gi, PI, SID]) => { const s = App.store.lesson(SID).parts[PI], f = document.querySelector('.fb-bar'); return { res: s.res[gi], pt: (s.pt || {})[gi] || null, streak: s.streak, cls: f.className, t: f.innerText, pts: App.resPts(s), wr: (App.store.lesson(SID).wrong || {})[PI + ':' + gi] }; }, [gi, PI, SID]);
      };
      let r = await go(n - 1, true);
      ok(r.res === false && r.pt && r.pt[0] === n - 1 && r.pt[1] === n && /some/.test(r.cls) && !/Sai rồi|Đáp án đúng:/.test(r.t) && r.t.includes((n - 1) + '/' + n), N + 'đúng gần hết: ghi điểm lẻ, thanh vàng, không gọi là sai', r);
      ok(r.streak === 0 && r.wr && r.wr.pt, N + 'tính điểm theo phần, đứt chuỗi, vào sổ câu sai', r);
      ok(Math.abs(r.pts - (n - 1) / n) < 1e-6, N + 'phần học được tính ' + (n - 1) + '/' + n + ' hoạt động', r.pts); ok(await over(p) <= 0, N + 'không tràn ngang');
      await shot(p, 'buoi-hoc-dung-mot-phan-' + w);
      r = await go(1, false); ok(r.pt[0] === 1 && !/(^|\s)tim(\s|$)|XP/i.test(r.t), N + 'làm lại kém hơn: theo lần mới nhất, không còn chữ tim, XP', r);
      r = await go(n, false); ok(r.res === true && !r.pt && /ok/.test(r.cls), N + 'làm lại đúng hết: xóa điểm lẻ', r);
      r = await go(0, true); ok(r.res === false && !r.pt && /no/.test(r.cls), N + 'sai hết: như cũ', r);
      if (w > 700) {
        /* màn hết phần, làm lại cả phần rồi giữ kết quả cũ */
        await go(n - 1, true);
        await p.evaluate(([gi, PI, SID, T]) => { const s = App.store.lesson(SID).parts[PI]; for (let i = 0; i < T; i++) if (i !== gi) s.res[i] = true; s.qi = T; s.done = true; location.hash = '#/khoa-hoc'; }, [gi, PI, SID, T]);
        await p.waitForTimeout(120); await p.evaluate((h) => { location.hash = h; }, HASH + '/phan-' + (PI + 1)); await p.waitForSelector('.quiz .end'); const e = await p.innerText('.quiz .end');
        const so = await p.evaluate(([PI, SID]) => { const A = App, P = A.findSession(SID).parts[PI], t = A.partTally(P, A.store.lesson(SID).parts[PI]); return t.ok + '/' + t.n; }, [PI, SID]);
        ok(/^\d+\/[1-9]\d*$/.test(so) && e.includes('Bạn đúng ' + so + ' câu'), N + 'màn hết phần đếm theo câu, khớp A.partTally', e.slice(0, 400)); await shot(p, 'het-phan-' + w);
        await p.click('[data-act=restart]'); await p.click('.dlg [data-dlg=ok], dialog [value=ok], .dlg .b-r'); await p.waitForTimeout(150);
        let s = await p.evaluate(([PI, SID]) => { const x = App.store.lesson(SID).parts[PI]; return { top: x.topPt, pts: App.resPts(x), pt: x.pt }; }, [PI, SID]);
        ok(s.top && Math.abs(s.pts - (T - 1 / n)) < 1e-6 && !Object.keys(s.pt).length, N + 'làm lại cả phần: điểm lẻ cũ vẫn được ghi nhận', s);
        await p.evaluate(([PI, SID, T]) => { const x = App.store.lesson(SID).parts[PI]; for (let i = 0; i < T; i++) x.res[i] = false; x.qi = T; x.done = true; location.hash = '#/khoa-hoc'; }, [PI, SID, T]);
        await p.waitForTimeout(120); await p.evaluate((h) => { location.hash = h; }, HASH + '/phan-' + (PI + 1)); await p.click('[data-act=rsold]'); await p.waitForTimeout(100);
        s = await p.evaluate(([PI, SID]) => { const x = App.store.lesson(SID).parts[PI]; return { pts: App.resPts(x), top: x.top || x.topPt || null }; }, [PI, SID]); ok(Math.abs(s.pts - (T - 1 / n)) < 1e-6 && !s.top, N + 'giữ kết quả cũ: trả lại cả điểm lẻ', s);
        await p.evaluate(() => { App.RULES.partial = false; });
        r = await go(n - 1, true); ok(r.res === false && !r.pt && /no/.test(r.cls) && r.pts === 0, N + 'tắt công tắc: sai một ý là cả câu sai', r);
        await p.evaluate(() => { App.RULES.partial = true; });
      }
      ok(!errs.length, N + 'không lỗi JS', errs.slice(0, 3));
    } catch (e) { ok(false, N + e.message.slice(0, 200)); }
    await c.close();
  };

  /* ---------- Luyện tập + sổ câu sai ---------- */
  const practice = async (w, h) => {
    const [p, errs, c] = await open(w, h), N = w + 'px luyện tập: ';
    try {
      await p.goto(BASE + 'index.html#/luyen-tap'); await p.waitForFunction(() => window.App && App.PRACTICE && App.goiCo(['de']));
      await p.evaluate(() => { App.PRACTICE.push({ id: 'thu-pt', course: 'vstep-b1', skill: 'reading', title: 'Đề thử', mins: 10, level: 'B1', desc: '', passage: { title: 'Bài thử', text: ['One.', 'Two.'], vocab: [] }, qs: [
        { kind: 'lm', p: 'Ghép', list: ['a', 'b', 'c', 'd'], items: [['one', 0], ['two', 1], ['three', 2]], ex: 'x' }, { p: 'Chọn', opts: ['a', 'b', 'c', 'd'], a: 0, ex: 'y' }] }); location.hash = App.url.exam('thu-pt', true); });
      if (await p.locator('.rl-tabs [data-rltab=q]').isVisible()) await p.click('.rl-tabs [data-rltab=q]'); /* điện thoại mở ở thẻ Bài đọc */
      await p.waitForSelector('select[data-qin=lm]'); for (const [i, v] of [[0, '0'], [1, '1'], [2, '3']]) await p.locator('select[data-qin=lm]').nth(i).selectOption(v);
      await p.click('[data-pchk="0"]'); ok(await p.locator('.fb.some').count() === 1 && /2\/3 ý/.test(await p.innerText('.fb.some')), N + 'câu đúng một phần báo 2/3 ý');
      await p.waitForTimeout(900); await p.click('[data-q="1:0"]'); await p.click('[data-act=submit]'); const t = await p.innerText('.rl-score'); ok(/3\/4 ý/.test(t) && /7[.,]5/.test(t), N + 'điểm = ý đúng / tổng ý', t);
      await shot(p, 'luyen-tap-' + w);
      await p.evaluate(() => { location.hash = App.url.practiceWrong(); }); await p.waitForSelector('.ws-page'); await p.locator('.ws-page button', { hasText: /^\s*Đề thử\s*$/ }).first().click(); /* nhiều câu sai thì sổ chia trang: lọc đúng đề thử */
      const cd = p.locator('.ws-card', { hasText: 'Đề thử · ' }).first(); ok(/Đúng 2\/3 ý/.test(await cd.innerText()), N + 'sổ câu sai ghi Đúng 2/3 ý');
      if (!await cd.evaluate((x) => x.open)) await cd.locator('summary').first().click(); await cd.locator('[data-wb^="redo"]').click(); await p.waitForSelector('.ws-qx select');
      ok(await p.locator('.ws-qx select').count() === 3, N + 'làm lại trong sổ đúng dạng câu gốc'); for (const [i, v] of [[0, '0'], [1, '2'], [2, '1']]) await p.locator('.ws-qx select').nth(i).selectOption(v);
      await p.click('.ws-qx [data-wbtry]'); ok(/1\/3 ý/.test(await p.innerText('.ws-fb')), N + 'làm lại sai: báo số ý'); await shot(p, 'so-cau-sai-' + w);
      await p.locator('.ws-card', { hasText: 'Đề thử · ' }).first().locator('[data-wb^="redo"]').click(); for (const i of [0, 1, 2]) await p.locator('.ws-qx select').nth(i).selectOption(String(i)); await p.click('.ws-qx [data-wbtry]'); await p.waitForTimeout(80);
      ok(await p.evaluate(() => App.store.get().pwrong['thu-pt:0'].st) === 'fixed', N + 'làm lại đúng: sang Đã xong'); ok(!errs.length, N + 'không lỗi JS', errs.slice(0, 3));
    } catch (e) { ok(false, N + e.message.slice(0, 200)); }
    await c.close();
  };

  /* ---------- Thi thử ---------- */
  const MID = 'mock-aptis-b1-2', THEM = require('fs').readFileSync(__dirname + '/fixtures/de-thu-aptis.js', 'utf8'); /* đề thử đủ mọi dạng, có Core: chỉ dùng cho bài kiểm, không có trong app */
  const them = (p) => p.route(/\/dist\/de-\d+\.js/, async (r) => { const x = await r.fetch(); await r.fulfill({ response: x, body: (await x.text()).replace(/\w+\.goiXong\("de"\)/, (m) => '(()=>{' + THEM + '})(),' + m) }); });
  const mock = async (w, h) => {
    const [p, errs, c] = await open(w, h), N = w + 'px thi thử: ';
    try {
      await them(p);
      await p.goto(BASE + 'index.html#/thi-thu'); await p.waitForFunction(() => window.App && App.MOCKS && App.store);
      await p.evaluate(() => { App.store.get().account.items.push({ name: 'Khóa APTIS B1', cid: 'aptis-b1', kind: 'Khóa học', at: Date.now(), months: 6, price: 490000 }); App.store.save(); });
      const openM = async () => { await p.evaluate(() => { location.hash = '#/ho-so'; }); await p.waitForTimeout(150); await p.evaluate((m) => { location.hash = '#/thi-thu/' + m; }, MID); await p.waitForSelector('.lesson.mock'); await p.waitForTimeout(100); };
      await openM(); const intro = await p.innerText('.mk-intro'); ok(/50 câu/.test(intro) && /29 câu/.test(intro) && /25 câu/.test(intro), N + 'màn trước giờ thi đếm đúng số câu theo ý', intro.slice(0, 300)); await shot(p, 'thi-thu-mo-dau-' + w);
      await p.click('[data-act=start]'); await p.waitForSelector('[data-tab="1"]', { state: 'attached' }); await p.locator('[data-tab="1"]').first().evaluate((e) => e.click());
      /* từ vựng: bộ đầu đúng 4/5 ý */
      const sel = p.locator('[data-mq] select'); const A5 = [0, 4, 3, 5, 7]; for (let i = 0; i < 5; i++) await sel.nth(i).selectOption(String(A5[i]));
      ok(await p.locator('#nq26.ok').count() === 1 && /26–30/.test(await p.innerText('#nq26')), N + 'thanh số câu: một câu chiếm 26–30, đã làm'); ok(await p.locator('.qt-fix, .fb').count() === 0, N + 'đang thi không lộ đáp án'); ok(await over(p) <= 0, N + 'không tràn ngang');
      await shot(p, 'thi-thu-tu-vung-' + w); await p.reload(); await p.waitForSelector('[data-mq] select'); ok(await sel.nth(4).inputValue() === '7', N + 'tải lại trang vẫn giữ bài');
      const next = async () => { const a = p.locator('[data-act=submitsec]'); await a.click(); await p.waitForTimeout(150); { const c = p.locator('.dlg-dam button', { hasText: 'Nộp luôn' }); if (await c.count()) await c.click(); } if (await p.locator('[data-act=submitsec]', { hasText: 'Bấm lần nữa' }).count()) await p.locator('[data-act=submitsec]').click(); await p.waitForTimeout(120); };
      await next(); /* Đọc */ await p.locator('[data-tab="1"]').first().evaluate((e) => e.click()); const its = await p.evaluate((m) => App.MOCKS.find((x) => x.id === m).secs[1].parts[1].qs[0].items, MID);
      for (const x of its) await p.locator('[data-mq="6"] [data-qa=sqa]', { hasText: x }).click(); /* đúng hết 6–10 */ ok(await p.locator('#nq6.ok').count() === 1, N + 'sắp xếp đoạn: xếp xong thì tính đã làm'); await shot(p, 'thi-thu-sap-xep-' + w);
      await p.locator('[data-tab="2"]').first().evaluate((e) => e.click()); await p.waitForTimeout(80); await shot(p, 'thi-thu-doc-' + w); ok(await over(p) <= 0, N + 'bài đọc 4 người không tràn ngang'); await p.locator('[data-tab="3"]').first().evaluate((e) => e.click()); ok(await over(p) <= 0, N + 'ghép tiêu đề không tràn ngang');
      await next(); await p.locator('[data-tab="1"]').first().evaluate((e) => e.click()); ok(await p.locator('.kd .audio [data-play]').count() === 1, N + 'phần nghe: đoạn nghe chung có đếm lượt'); await p.click('[data-play]'); await p.waitForTimeout(100); ok(/lượt|phát/.test(await p.innerText('.kd .audio')), N + 'đếm lượt nghe');
      await next(); /* Viết */ await p.locator('[data-qin=mw]').first().fill('I am a nurse.'); await shot(p, 'thi-thu-viet-' + w); await p.locator('[data-tab="3"]').first().evaluate((e) => e.click()); ok(await over(p) <= 0, N + 'phần Viết không tràn ngang');
      await next(); /* Nói */ await p.locator('[data-tab="1"]').first().evaluate((e) => e.click()); await p.locator('[data-qa=rrec]').first().click(); await p.waitForTimeout(400); ok(await p.locator('[data-qxclk]').count() === 1, N + 'tả tranh: đồng hồ chạy'); await p.locator('[data-tab="2"]').first().evaluate((e) => e.click()); await p.waitForTimeout(150); ok(await p.locator('[data-qxclk]').count() === 0, N + 'chuyển phần thì dừng thu âm'); await shot(p, 'thi-thu-noi-' + w); ok(await over(p) <= 0, N + 'hai tranh không tràn ngang');
      await next(); await p.waitForSelector('.mk-res'); const res = await p.innerText('.rl-score'); ok(/9\s*\/104/.test(res.replace(/\n/g, '')), N + 'kết quả: 4 ý từ vựng + 5 ý sắp xếp trên 104', res.slice(0, 160)); await shot(p, 'thi-thu-ket-qua-' + w);
      await p.locator('[data-tab="1"]').first().evaluate((e) => e.click()); ok(await p.locator('.fb.some').count() === 1 && /4\/5 ý/.test(await p.innerText('.fb.some')) && await p.locator('.mk-nav .mk-q.some').count() === 1, N + 'xem lại: câu đúng một phần màu vàng, 4/5 ý'); await p.locator('.fb.some').scrollIntoViewIfNeeded(); await shot(p, 'thi-thu-xem-lai-' + w); ok(await over(p) <= 0, N + 'xem lại không tràn ngang');
      const W = await p.evaluate((m) => Object.values(App.store.get().mwrong).filter((x) => x.src === m), MID); ok(W.some((x) => x.pr && x.pr[0] === 4 && x.qx) && !W.some((x) => /Sắp xếp|A new community/.test(x.q)), N + 'sổ câu sai có câu 4/5 ý kèm câu gốc, không có câu đúng hết', W.length);
      if (w > 700) { await p.evaluate(() => { App.RULES.partial = false; location.hash = '#/thi-thu'; }); await p.waitForTimeout(120); await openM(); const r2 = await p.innerText('.rl-score'); ok(/9\s*\/104/.test(r2.replace(/\n/g, '')), N + 'tắt chấm từng phần: Thi thử vẫn tính từng ý như đề thật', r2.slice(0, 120)); }
      ok(!errs.length, N + 'không lỗi JS', errs.slice(0, 3));
    } catch (e) { ok(false, N + e.message.slice(0, 300)); if (SHOT) await p.screenshot({ path: SHOT + '/loi-' + w + '.png' }); }
    await c.close();
  };

  /* ---------- Trình soạn ---------- */
  const studio = async () => {
    const [p, errs, c] = await open(1440, 900), N = 'trình soạn: ';
    try {
      await p.goto(BASE + 'admin.html#/soan/thi-thu'); await p.waitForFunction(() => window.App && App.MOCKS); await p.evaluate(THEM);
      const mi = await p.evaluate((m) => { const W = App.adm.W.MOCKS; if (!W.some((x) => x.id === m)) W.push(JSON.parse(JSON.stringify(App.MOCKS.find((x) => x.id === m)))); return W.findIndex((x) => x.id === m); }, MID);
      await p.evaluate((h) => { location.hash = h; }, '#/soan/thi-thu/' + mi + '/1/1/0'); await p.waitForSelector('#st-kind'); ok(await p.inputValue('#st-kind') === 'seq', N + 'mở câu sắp xếp trong đề thi thử'); ok(await p.locator('.st-fit').count() === 0, N + 'dạng có trong đề APTIS thật: không nhắc'); await shot(p, 'admin-thi-thu');
      const n0 = await p.locator('.st-strip').nth(1).locator('a.st-tile').count(), S = p.locator('.st-strip').nth(1); await S.locator('[data-menu]').scrollIntoViewIfNeeded(); await p.waitForTimeout(500); /* menu tự đóng khi trang còn cuộn */ await S.locator('[data-menu]').click(); await S.locator('[data-tpl="tn"]').click(); await p.waitForTimeout(200);
      ok(await p.locator('.st-strip').nth(1).locator('a.st-tile').count() === n0 + 1 && await p.inputValue('#st-kind') === 'tn', N + 'thêm câu dạng khác'); ok(await p.locator('.st-fit').count() === 1, N + 'dạng không có trong đề APTIS thật: có lời nhắc'); ok(await p.locator('.st-strip').nth(1).locator('[data-tpl="passage"], [data-tpl="tvideo"], [data-tpl="cards"]').count() === 0, N + 'không cho thêm video, trang học vào đề thi');
      ok(await p.locator('.st-strip').nth(0).locator('[data-tpl="qt"]').count() === 1, N + 'thêm được loại phần Dạng câu khác');
      await p.evaluate(() => { location.hash = '#/quy-tac-hoc'; }); await p.waitForTimeout(400); const t = await p.innerText('body'); ok(/Chấm từng phần/.test(t), N + 'có công tắc Chấm từng phần ở Quy tắc học'); if (SHOT) { const el = p.getByText('Chấm từng phần', { exact: false }).first(); await el.scrollIntoViewIfNeeded(); await shot(p, 'admin-cong-tac'); }
      ok(!errs.length, N + 'không lỗi JS', errs.slice(0, 3));
    } catch (e) { ok(false, N + e.message.slice(0, 300)); if (SHOT) await p.screenshot({ path: SHOT + '/loi-admin.png' }); }
    await c.close();
  };
  await Promise.all([lesson(1280, 900), lesson(390, 844), practice(1280, 900), practice(390, 844)]); await Promise.all([mock(1280, 900), mock(390, 844), studio()]);
  await b.close(); console.log(fail ? fail + ' lỗi' : 'Chấm từng phần, dạng câu khác trong Thi thử: đạt'); process.exit(fail ? 1 : 0);
})();
