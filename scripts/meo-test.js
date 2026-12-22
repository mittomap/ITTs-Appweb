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
    await lam(1); await p.click('[data-act=check]'); await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(150); t = await p.innerText('.quiz .end'); ok(t.includes(`Bạn đúng ${N - 1}/${N} câu`), w + ' làm lại xong: gộp với câu đã đúng', t);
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
