/* Mẹo trên câu hỏi trong buổi học (views/lesson.js, A.lessonTips): đúng kỹ năng, không lộ đáp án, không có ở Mini-test. Quét MỌI hoạt động của mọi khóa.
   Kèm đếm theo câu, Mini-test không trừ tim, làm lại đúng câu sai, nút Quay lại đóng hộp thoại.
   Chạy: python3 scripts/may-chu.py & node scripts/meo-test.js   (~20 giây; ORIGIN đổi cổng; smoke-test.js tự gọi) */
const { chromium } = require('playwright'), O = process.env.ORIGIN || 'http://localhost:8765/', U = O + (process.env.PAGE || 'dev.html');
let fail = 0; const ok = (c, m, i) => { console.log((c ? 'ok   ' : 'FAIL ') + m + (c || i === undefined ? '' : '  ·  ' + JSON.stringify(i))); if (!c) fail++; };
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const w of [390, 1280]) {
    const c = await b.newContext({ viewport: { width: w, height: 800 } }), p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await c.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
    await c.addInitScript(() => { if (location.protocol === 'about:') return; localStorage.setItem('itts-login', 'u1'); sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lê Thu Trâm', phone: '0912000111', pw: 'x1' }])); });
    const di = async (h) => { await p.goto('about:blank'); await p.goto(U + h); await p.waitForFunction(() => window.App && App.lessonTips && document.querySelector('#full .lesson,#view')); await p.waitForTimeout(300); };
    await di('#/');
    if (w === 390) {
      const r = await p.evaluate(() => {
        const A = App, all = Object.assign({ 'vstep-b1': A.VSTEP_SESSIONS }, A.COURSE_SESSIONS), o = { n: 0, show: 0, leak: [], skill: [], mini: [], kept: 0 };
        const norm = (t) => String(t || '').toLowerCase().trim();
        Object.keys(all).forEach((cid) => (all[cid] || []).forEach((s) => s.parts.forEach((P, pi) => P.pages.forEach((q, gi) => {
          const at = [cid, s.no, pi + 1, gi + 1].join('.'), T = A.lessonTips(P, q, false); o.n++; if (T.length) o.show++;
          if (P.key === 'minitest' && T.length) o.mini.push(at);
          /* kiểm lại độc lập: đáp án dài từ 4 chữ cái, có dấu cách hai bên trong mẹo */
          const ks = (q.kind === 'passage' ? q.qs || [] : [q]).flatMap((x) => (x.opts && typeof x.a === 'number' ? [x.opts[x.a]] : x.blanks ? x.blanks.map((b) => b[0]) : ['open', 'type', 'order'].includes(x.kind) ? [x.a] : [])).map(norm).filter((k) => k.length > 3 && /[a-z]/.test(k) && !/^(true|false|không|đúng)/.test(k));
          T.forEach((t) => { const z = ' ' + norm(t).replace(/[.,;:!?()"“”]/g, ' ') + ' '; const k = ks.find((k) => z.includes(' ' + k.replace(/[.,;:!?()"“”]+$/, '') + ' ')); if (k) o.leak.push([at, k, t.slice(0, 60)]); });
          if ((q.audio || q.kind === 'dialogue') && !['speak', 'ar', 'pic', 'rd'].includes(q.kind)) T.forEach((t) => { if (/ghi âm|nói to/i.test(t) && !/nghe|audio/i.test(t)) o.skill.push([at, t.slice(0, 60)]); });
        }))));
        return o;
      });
      console.log(`     ${r.n} hoạt động, ${r.show} có mẹo`);
      ok(r.show > r.n * 0.3, 'vẫn còn mẹo ở nhiều hoạt động', r.show); ok(!r.leak.length, 'mẹo không chứa đáp án của câu đang làm', r.leak.slice(0, 5)); ok(!r.skill.length, 'mẹo nói không hiện ở bài nghe', r.skill.slice(0, 5)); ok(!r.mini.length, 'Mini-test không hiện mẹo', r.mini.slice(0, 5));
    }
    /* Mini-test Buổi 1: sai 6/10 */
    await di('#/khoa-hoc/vstep-b1/buoi-1/phan-1');
    const lam = (bad) => p.evaluate((bad) => { const q = App.VSTEP_SESSIONS[0].parts[0].pages[0], n = document.querySelectorAll('.eq').length; for (let i = 0; i < n; i++) { const e = document.querySelectorAll('.eq')[i], t = e.querySelector('h4').textContent.replace(/^\d+\. /, ''), x = q.qs.find((y) => y.p === t), o = e.querySelectorAll('.opt'); o[i < bad ? (x.a + 1) % o.length : x.a].click(); } }, bad);
    const N = await p.locator('.eq').count(), B = N - 4;
    await p.locator('.eq .opt').first().click(); ok(/Còn \d+ câu chưa làm/.test(await p.innerText('.foot .f-thieu')) && await p.isEnabled('.foot [data-act=check]'), w + ' còn câu chưa làm: ghi cạnh nút, nút vẫn bấm được');
    await p.click('.foot [data-act=check]'); await p.waitForTimeout(200); await p.click('.dlg [data-dlg="1"]'); await p.waitForTimeout(500); ok(await p.evaluate(() => document.querySelector('.eq.rl-cur').dataset.rlq) === '1', w + ' chọn Làm nốt thì nhảy tới câu chưa làm đầu tiên');
    await lam(B); await p.click('[data-act=check]'); await p.waitForTimeout(150);
    ok(await p.evaluate(() => App.store.lesson('v1').parts[0].hearts) === await p.evaluate(() => App.rule('hearts')) && !/−1 tim/.test(await p.innerText('.fb-bar')), w + ' Mini-test không trừ tim');
    await p.click('.fb-bar [data-act=seewrong]'); await p.waitForTimeout(600); ok(await p.evaluate(() => document.querySelector('.eq.rl-cur').dataset.rlq) === '0', w + ' Xem câu sai: tới câu sai đầu tiên');
    await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(150); let t = await p.innerText('.quiz .end');
    ok(t.includes(`Bạn đúng 4/${N} câu`) && t.includes(`Làm lại ${B} câu sai`) && !/Danh hiệu mới|Combo|0 lần/.test(t), w + ' cuối phần: đếm theo câu, chưa đạt thì không có danh hiệu', t);
    ok(await p.locator('.done-acts .b-r').count() === 1, w + ' cuối phần: một nút chính'); ok((await p.locator('.l-wrong').innerText()).includes(String(B)), w + ' số câu sai ở thanh trên khớp');
    await p.click('[data-act=redo]'); await p.waitForTimeout(150); ok(await p.locator('.eq').count() === B, w + ' làm lại: chỉ hiện câu sai', await p.locator('.eq').count());
    await lam(1); await p.click('[data-act=check]'); await p.waitForTimeout(950); /* bấm sát quá thì app coi là bấm đúp (docs/10 mục 55) */ await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(150); t = await p.innerText('.quiz .end'); ok(t.includes(`Bạn đúng ${N - 1}/${N} câu`), w + ' làm lại xong: gộp với câu đã đúng', t);
    /* Câu để trống là chưa làm: không trừ tim, không vào Sổ câu sai; hết tim không chặn; sửa đúng thì sổ giảm ngay; xong phần còn câu sai thì Học tiếp vào phần chưa học */
    await p.evaluate(() => { App.store.get().unlockAll = true; App.store.lesson('v1').parts[1] = { qi: 0, res: {}, hearts: 1, streak: 0, best: 0, xp: 0, done: false }; App.store.save(); }); await di('#/khoa-hoc/vstep-b1/buoi-1/phan-2');
    const so = () => p.evaluate(() => { const y = App.store.lesson('v1').parts[1]; return [y.hearts, App.mistakes.items(App.findSession('v1')).filter((x) => x.pi === 1 && x.st === 'open').reduce((n, x) => n + App.mistakes.qn(x), 0)].join(); });
    const mo = async () => { const s = p.locator('.f-sang'); if (await s.isVisible().catch(() => false)) await s.click(); await p.waitForTimeout(600); }, chon = (n, bad) => p.evaluate(([n, bad]) => { const q = App.VSTEP_SESSIONS[0].parts[1].pages[0]; for (let i = 0; i < n; i++) { const o = document.querySelectorAll('.eq')[i].querySelectorAll('.opt'); o[i < bad ? (q.qs[i].a + 1) % o.length : q.qs[i].a].click(); } }, [n, bad]);
    const cham = async () => { await p.click('.foot [data-act=check]'); await p.waitForTimeout(950); const d = p.locator('.dlg [data-dlg=cham]'); if (await d.count()) await d.click(); await p.waitForTimeout(950); };
    await mo(); await chon(3, 0); await cham(); ok(await so() === '1,0', w + ' đúng hết câu đã làm, còn câu trống: giữ tim, sổ câu sai không thêm', await so());
    { const g = await p.evaluate(() => [...document.querySelectorAll('.eq')].slice(3).filter((e) => e.querySelector('.good, .qx-say') || !e.querySelector('[inert]')).length); ok(g === 0, w + ' còn câu trống: các câu đó chưa mở đáp án, lời giải', g); if (process.env.ANH) await p.screenshot({ path: process.env.ANH + '-' + w + '.png', fullPage: true }); }
    await p.click('[data-act=lamnot]'); await p.waitForTimeout(150); await mo(); await chon(4, 3); await cham(); ok(await so() === '0,3', w + ' sai 3 câu: mất tim, sổ ghi đúng 3 câu', await so());
    await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(200); ok((await so()).split(',')[0] === String(await p.evaluate(() => App.rule('hearts'))) && await p.locator('.quiz .end').count() === 1, w + ' hết tim: đi tiếp là tim đầy lại, không có màn chặn', await so());
    await p.evaluate(() => App.mistakes.redo('v1', ['1:0'])); await p.waitForTimeout(400); await mo(); ok(await p.locator('.eq').count() === 3, w + ' làm lại từ sổ: chỉ mở câu còn sai'); await chon(3, 1); await cham(); ok((await so()).split(',')[1] === '1', w + ' sửa đúng 2 câu: sổ còn 1 câu ngay', await so());
    /* Làm nốt câu sai và câu chưa làm ngay trong buổi học: sửa đúng câu sai mà còn bỏ trống câu khác thì sổ vẫn chuyển câu đó sang Đã xong */
    await p.evaluate(() => { const L = App.store.lesson('v1'), y = L.parts[1]; L.redoN = 0; L.redoQ = null; L.part = 1; y.rq = null; y.qi = App.VSTEP_SESSIONS[0].parts[1].pages.length; Object.keys(y.res).length < y.qi && App.VSTEP_SESSIONS[0].parts[1].pages.forEach((_, i) => { if (y.res[i] == null) y.res[i] = true; }); App.store.save(); }); await di('#/khoa-hoc/vstep-b1/buoi-1/phan-2');
    ok(/còn \d+ câu chưa làm/.test(await p.innerText('.quiz .end')), w + ' cuối phần: câu chưa làm nói riêng', await p.innerText('.quiz .end')); await p.click('[data-act=redo]'); await p.waitForTimeout(300); await mo(); await chon(1, 0); await cham(); ok((await so()).split(',')[1] === '0', w + ' làm lại đúng câu sai, câu khác để trống: sổ hết câu sai', await so());
    await p.evaluate(() => { const L = App.store.lesson('v1'); L.redoN = 0; L.redoQ = null; L.part = 1; Object.assign(L.parts[1], { rq: null, redo: null, done: true, qb: {}, /* phần này đã làm đủ câu, chỉ còn câu sai (bỏ trống hơn nửa thì là phần chưa xong, bài kiểm riêng ở dưới) */ qi: App.VSTEP_SESSIONS[0].parts[1].pages.length }); delete App.store.get().unlockAll; App.store.save(); }); await di('#/khoa-hoc/vstep-b1/buoi-1'); ok(await p.evaluate(() => App.store.lesson('v1').part) === 2, w + ' Học tiếp: phần trước còn câu sai thì vẫn vào phần chưa học', await p.evaluate(() => App.store.lesson('v1').part));
    /* Đang học dở phần 3, mở Sổ câu sai làm lại một bài ở phần 1: làm xong thì về đúng phần 3, không nhảy tới Tự đánh giá; Trang chủ cũng chỉ phần 3 */
    { const R = await p.evaluate(() => { const S = App.findSession('v1'), L = App.store.lesson('v1'), G0 = S.parts[0].pages; App.store.get().unlockAll = true; L.redoN = 0; L.redoQ = null; delete L.back;
        [0, 1].forEach((i) => { L.parts[i] = { qi: S.parts[i].pages.length, res: Object.fromEntries(S.parts[i].pages.map((_, g) => [g, true])), hearts: 5, streak: 0, best: 0, xp: 0, done: true }; });
        const y = L.parts[0], n = G0[0].qs.length; y.res[0] = false; y.pt = { 0: (n - 1) / n }; y.qn = { 0: [n - 1, n] }; y.qw = { 0: [0] }; y.done = false; delete L.parts[2]; L.part = 2; App.store.save(); const at = App.sesAt(S); return { at, ok: App.mistakes.items(S).length }; });
      ok(R.at === 2, w + ' phần học tiếp là phần đang dở', R);
      await p.evaluate(() => { App.loc.hash = '#/luyen-tap'; }); await p.waitForTimeout(300); await p.evaluate(() => App.mistakes.redo('v1', ['0:0'])); await p.waitForTimeout(500);
      if (await p.locator('.eq').count()) { await lam(0); await p.click('.foot [data-act=check]'); await p.waitForTimeout(950); const d = p.locator('.dlg [data-dlg=cham]'); if (await d.count()) await d.click(); await p.waitForTimeout(950); ok(!/Bạn đúng 0/.test(await p.innerText('.fb-bar')) && /làm lại|Đúng câu này|sửa hết/.test(await p.innerText('.fb-bar')), w + ' lời chấm khi làm lại nói về câu vừa làm lại', await p.innerText('.fb-bar')); await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(400); const z = await p.evaluate(() => [App.store.lesson('v1').part, App.loc.hash]); ok(z[0] === 2, w + ' làm lại câu sai xong về phần đang học dở', z); }
      else ok(false, w + ' mở được bài làm lại', R);
      const nua = await p.evaluate(() => { const S = App.findSession('v1'), n = S.parts[0].pages[0].qs.length, y = App.store.lesson('v1').parts[0]; y.qb = { 0: [...Array(n - 2).keys()] }; y.qn = { 0: [2, n] }; delete y.top; const r = App.partFull(S.parts[0], y); y.qb = {}; return r; }); ok(!nua, w + ' phần bỏ trống hơn nửa số câu thì chưa tính là xong'); await p.evaluate(() => { App.store.get().unlockAll = false; App.store.save(); }); }
    /* Sang hoạt động mới: đầu thẻ câu hỏi ở gần đầu màn */
    await p.evaluate(() => { App.store.get().unlockAll = true; App.store.save(); }); await di('#/khoa-hoc/vstep-b1/buoi-1/phan-3'); await p.evaluate(() => scrollTo(0, 9999)); await p.click('.foot [data-act=next]'); await p.waitForTimeout(400);
    const top = await p.evaluate(() => [document.querySelector('.card.quiz').getBoundingClientRect().top, innerHeight, document.querySelector('.l-top').getBoundingClientRect().bottom]); ok(top[0] >= top[2] - 1 && top[0] < top[1] * 0.45, w + ' sang hoạt động mới: thấy đầu thẻ câu hỏi', top);
    /* Quay lại khi đang mở hộp thoại: chỉ đóng hộp thoại */
    const h = await p.evaluate(() => App.loc.hash); await p.evaluate(() => { App.dialog({ title: 'Thử', ok: 'Được' }); }); await p.waitForTimeout(100); await p.goBack().catch(() => {}); await p.waitForTimeout(250);
    ok(!(await p.$('.dlg-back')) && await p.evaluate(() => App.loc.hash) === h, w + ' Quay lại: đóng hộp thoại, vẫn ở bài đang học');
    await p.evaluate(() => { App.dialog({ title: 'Thử', ok: 'Được' }); }); await p.click('[data-dlg="1"]'); await p.waitForTimeout(250); ok(!(await p.evaluate(() => history.state && history.state.ov)), w + ' đóng hộp thoại bằng nút: không để lại mục lịch sử thừa');
    await p.evaluate(() => { App.dialog({ title: 'Thử', ok: 'Đi' }).then(() => { App.loc.hash = '#/luyen-tap'; }); }); await p.click('[data-dlg="1"]'); await p.waitForTimeout(500); ok(await p.evaluate(() => App.loc.hash) === '#/luyen-tap', w + ' hộp thoại dẫn sang trang khác'); await p.goBack(); await p.waitForTimeout(500); ok(await p.evaluate(() => App.loc.hash) === h, w + ' rồi Quay lại một lần là về đúng bài', await p.evaluate(() => App.loc.hash));
    await c.close();
  }
  ok(!errs.length, 'không lỗi JavaScript', errs.slice(0, 3)); await b.close(); console.log(fail ? `\n${fail} LỖI` : '\nMeo-test: đạt'); process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
