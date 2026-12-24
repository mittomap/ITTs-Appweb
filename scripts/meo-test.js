/* Mẹo trên câu hỏi trong buổi học (views/lesson.js, A.lessonTips): đúng kỹ năng, không lộ đáp án, không có ở Mini-test. Quét MỌI hoạt động của mọi khóa.
   Kèm đếm theo câu, Mini-test không trừ tim, làm lại đúng câu sai, nút Quay lại đóng hộp thoại.
   Chạy: python3 scripts/may-chu.py & node scripts/meo-test.js   (~20 giây; ORIGIN đổi cổng; smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js'), O = process.env.ORIGIN || 'http://localhost:8765/', U = O + (process.env.PAGE || 'dev.html');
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
    /* Làm bài như học viên: mỗi màn một câu (docs/10 mục 57). lam(n, bad): làm n câu kế tiếp, bad câu đầu trả lời sai */
    const lam = async (n, bad) => { for (let i = 0; i < n; i++) {
      const s = p.locator('.f-sang'); if (await s.isVisible().catch(() => false)) { await s.click(); await p.waitForTimeout(200); }
      if (await p.locator('.eq').count() !== 1) { ok(false, w + ' mỗi màn đúng một câu', [i, await p.locator('.eq').count()]); return; }
      await p.evaluate((sai) => { const L = App.store.lesson('v1'), P = L.parts[L.part], q = App.VSTEP_SESSIONS[0].parts[L.part].pages[P.qi].qs[P.si], o = document.querySelectorAll('.eq .opt'); o[sai ? (q.a + 1) % o.length : q.a].click(); }, i < bad);
      await p.waitForTimeout(700); await p.click('.foot [data-act=check]'); await p.waitForTimeout(950); /* bấm sát quá thì app coi là bấm đúp (docs/10 mục 56) */ await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(950);
    } };
    const cuoi = () => p.innerText('.quiz .end'), so = (pi) => p.evaluate((pi) => { const y = App.store.lesson('v1').parts[pi]; return [y.hearts, App.mistakes.items(App.findSession('v1')).filter((x) => x.pi === pi && x.st === 'open').reduce((n, x) => n + App.mistakes.qn(x), 0)].join(); }, pi), tim = await p.evaluate(() => App.rule('hearts'));
    /* Mini-test Buổi 1: sai hết, chỉ đúng 4 câu cuối */
    await di('#/khoa-hoc/vstep-b1/buoi-1/phan-1'); const N = await p.evaluate(() => App.VSTEP_SESSIONS[0].parts[0].pages[0].qs.length), B = N - 4;
    await lam(N, B); ok(await so(0) === tim + ',' + B, w + ' Mini-test không trừ tim, câu sai vào sổ đủ', await so(0)); let t = await cuoi();
    ok(t.includes(`Bạn đúng 4/${N} câu`) && t.includes(`Làm lại ${B} câu sai`) && !/Danh hiệu mới|Combo|0 lần/.test(t), w + ' cuối phần: đếm theo câu, chưa đạt thì không có danh hiệu', t);
    ok(await p.locator('.done-acts .b-r').count() === 1, w + ' cuối phần: một nút chính'); ok((await p.locator('.l-wrong').innerText()).includes(String(B)), w + ' số câu sai ở thanh trên khớp');
    await p.click('[data-act=redo]'); await p.waitForTimeout(500); ok((await p.innerText('.q-redo')).includes('1/' + B), w + ' làm lại: chỉ đi qua các câu sai', await p.innerText('.card.quiz'));
    await lam(B, 1); t = await cuoi(); ok(t.includes(`Bạn đúng ${N - 1}/${N} câu`), w + ' làm lại xong: gộp với câu đã đúng', t); ok((await so(0)).split(',')[1] === '1', w + ' đạt mốc mà còn 1 câu sai: câu đó vẫn nằm trong sổ', await so(0));
    /* Hết tim không chặn; sai câu nào vào sổ câu đó; làm lại từ sổ chỉ mở câu còn sai, sửa đúng thì sổ giảm ngay */
    await p.evaluate(() => { App.store.get().unlockAll = true; App.store.lesson('v1').parts[1] = { qi: 0, res: {}, hearts: 1, streak: 0, best: 0, xp: 0, done: false }; App.store.save(); }); await di('#/khoa-hoc/vstep-b1/buoi-1/phan-2');
    await lam(1, 0); ok(await so(1) === '1,0', w + ' câu đúng: giữ tim, sổ không thêm', await so(1)); await lam(3, 3); ok((await so(1)).split(',')[1] === '3' && await p.locator('.eq').count() === 1, w + ' sai 3 câu: sổ ghi đúng 3 câu, hết tim vẫn làm tiếp', await so(1));
    await p.click('.qtop [data-act=next]').catch(() => {}); await p.evaluate(() => App.mistakes.redo('v1', ['1:0'])); await p.waitForTimeout(600); ok((await p.innerText('.q-redo')).includes('1/3'), w + ' làm lại từ sổ: chỉ mở câu còn sai'); await lam(3, 1); ok((await so(1)).split(',')[1] === '1', w + ' sửa đúng 2 câu: sổ còn 1 câu ngay', await so(1));
    /* Còn câu chưa làm: màn cuối phần mời làm nốt, bấm là tới đúng câu chưa làm */
    await p.evaluate(() => { const L = App.store.lesson('v1'); L.redoN = 0; L.redoQ = null; L.part = 1; Object.assign(L.parts[1], { rq: null, qi: App.VSTEP_SESSIONS[0].parts[1].pages.length }); App.store.save(); }); await di('#/khoa-hoc/vstep-b1/buoi-1/phan-2'); const go = p.locator('.end [data-act=rsgo]'); if (await go.count()) { ok(/còn \d+ câu chưa làm/i.test(await cuoi()), w + ' cuối phần: nói rõ còn mấy câu chưa làm', await cuoi()); await go.click(); await p.waitForTimeout(500); }
    ok(await p.evaluate(() => { const y = App.store.lesson('v1').parts[1]; return y.qb[0].includes(y.si) && y.si === 4; }), w + ' Làm nốt: tới câu chưa làm đầu tiên');
    await p.evaluate(() => { const L = App.store.lesson('v1'), y = L.parts[1]; L.redoN = 0; L.redoQ = null; L.part = 1; y.qb = {}; y.res[0] = true; Object.assign(y, { rq: null, redo: null, done: true, qi: App.VSTEP_SESSIONS[0].parts[1].pages.length }); App.VSTEP_SESSIONS[0].parts[1].pages.forEach((_, i) => { if (y.res[i] == null) y.res[i] = true; }); L.parts[0].done = true; delete App.store.get().unlockAll; App.store.save(); }); await di('#/khoa-hoc/vstep-b1/buoi-1'); ok(await p.evaluate(() => App.store.lesson('v1').part) === 2, w + ' Học tiếp: phần trước còn câu sai thì vẫn vào phần chưa học', await p.evaluate(() => App.store.lesson('v1').part));
    /* Đang học dở phần 3, mở Sổ câu sai làm lại một câu ở phần 1: làm xong thì về đúng phần 3, không nhảy tới Tự đánh giá; Trang chủ cũng chỉ phần 3 */
    { const R = await p.evaluate(() => { const S = App.findSession('v1'), L = App.store.lesson('v1'), G0 = S.parts[0].pages; App.store.get().unlockAll = true; L.redoN = 0; L.redoQ = null; delete L.back;
        [0, 1].forEach((i) => { L.parts[i] = { qi: S.parts[i].pages.length, res: Object.fromEntries(S.parts[i].pages.map((_, g) => [g, true])), hearts: 5, streak: 0, best: 0, xp: 0, done: true }; });
        const y = L.parts[0], n = G0[0].qs.length; y.pt = { 0: [n - 1, n] }; y.qn = { 0: [n - 1, n] }; y.qw = { 0: [0] }; delete L.parts[2]; L.part = 2; App.store.save(); return { at: App.sesAt(S), n: App.mistakes.items(S).length }; });
      ok(R.at === 2, w + ' phần học tiếp là phần đang dở', R);
      await p.evaluate(() => { App.loc.hash = '#/luyen-tap'; }); await p.waitForTimeout(300); await p.evaluate(() => App.mistakes.redo('v1', ['0:0'])); await p.waitForTimeout(600); await lam(1, 0);
      const z = await p.evaluate(() => [App.store.lesson('v1').part, App.loc.hash]); ok(z[0] === 2, w + ' làm lại câu sai xong về phần đang học dở', z);
      const nua = await p.evaluate(() => { const S = App.findSession('v1'), n = S.parts[0].pages[0].qs.length, y = App.store.lesson('v1').parts[0]; y.qb = { 0: [...Array(n - 2).keys()] }; y.qn = { 0: [2, n] }; delete y.res[0]; delete y.top; const r = App.partFull(S.parts[0], y); y.qb = {}; return r; }); ok(!nua, w + ' phần bỏ trống hơn nửa số câu thì chưa tính là xong'); await p.evaluate(() => { App.store.get().unlockAll = false; App.store.save(); }); }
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
