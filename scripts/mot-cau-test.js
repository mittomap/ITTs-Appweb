/* Màn học một câu mỗi màn (nguyên tắc cứng của anh, 23/12/2026; docs/10 mục 57); riêng các câu nghe chung một đoạn thì đủ cả nhóm trên một màn (anh chốt 29/12/2026, đi kỹ hơn: nghe-chung-test.js).
   Mở từng câu của mọi bài học, mọi khóa ngay trong trình duyệt: màn nào có từ 2 câu mà không phải nhóm nghe chung là trượt. Sau đó bấm thử như học viên ở bài đọc, bài nghe nhiều câu:
   chấm từng câu, thoát ra vào lại, làm lại câu sai, tiến độ cũ (trước 23/12) còn nguyên.
   Chạy: python3 scripts/may-chu.py & node scripts/mot-cau-test.js [mã khóa] (cả bộ khoảng 12 phút, một khóa 1 đến 2 phút) */
const { chromium } = require('./chu-thuong.js');
const B = (process.env.BASE || 'http://localhost:8765/') + 'dev.html#/', chi = process.argv[2];
let bad = 0; const ok = (c, t, x) => { if (!c) { bad++; console.log('✗', t, x == null ? '' : JSON.stringify(x).slice(0, 400)); } else console.log('✓', t); };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 850 } }); p.setDefaultTimeout(8000); const loi = []; p.on('pageerror', (e) => loi.push(e.message));
  const sach = () => p.evaluate(() => { const s = App.store.get(); s.lessons = {}; s.unlockAll = true; App.store.save(); });
  await p.goto(B); await p.waitForFunction(() => window.App && App.store && App.VSTEP_SESSIONS); await p.waitForTimeout(600); await sach();
  const khoa = await p.evaluate(() => [App.MAIN_COURSE].concat(Object.keys(App.COURSE_SESSIONS)).filter((c) => !(App.findCourse(c) || {}).draft));
  /* 1. Mọi câu của mọi bài */
  /* ba khóa một lúc, mỗi khóa một trình duyệt riêng: quét lần lượt mất 24 phút (30/12/2026), bộ kiểm trên GitHub bị cắt giữa chừng */
  const hang = khoa.slice(), quet = async () => { const x = await (await b.newContext({ viewport: { width: 1280, height: 850 } })).newPage(); x.setDefaultTimeout(8000); x.on('pageerror', (e) => loi.push(e.message));
  await x.goto(B, { timeout: 60000 }); await x.waitForFunction(() => window.App && App.store && App.VSTEP_SESSIONS, null, { timeout: 60000 }); await x.waitForTimeout(600); await x.evaluate(() => { const s = App.store.get(); s.lessons = {}; s.unlockAll = true; App.store.save(); });
  for (let c; (c = hang.shift());) {
    if (chi && !chi.split(',').includes(c)) continue; if (!await x.evaluate((c) => !!App.findCourse(c), c)) continue;
    const r = await x.evaluate(async (c) => {
      App.courseAccess = () => 'on'; /* lớp Cấp tốc không nằm trong gói demo: mở để quét đủ mọi bài */
      const out = { man: 0, cau: 0, loi: [] }, S = App.sessionsOf(c), d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;top:0;width:1280px'; document.body.appendChild(d);
      const bam = (j) => d.querySelector(`[data-jump="${j}"]`).click();
      for (const s of S) {
        for (let pi = 0; pi < s.parts.length; pi++) {
          const v = App.views.lesson(s.id, pi); if (!v.mount) continue; v.mount(d);
          const J = [...d.querySelectorAll('[data-jump]')].map((x) => x.dataset.jump), nq = s.parts[pi].pages.reduce((t, q, gi) => t + (App.gopGiang(s.parts[pi], gi) ? 0 : q.kind === 'passage' ? Math.max(1, (q.qs || []).length) : 1), 0);
          if (J.length > 0 && J.length !== nq) out.loi.push(`${s.id} phần ${pi + 1}: ${J.length} ô, ${nq} câu`); out.cau += nq;
          for (const j of J.length ? J : [`${pi}:0:0`]) {
            if (J.length) bam(j); out.man++; const z = d.querySelector('.card.quiz'), n = z ? z.querySelectorAll('.eq').length : -1, o = z ? z.querySelectorAll('.opts').length : 0, nut = z ? z.querySelectorAll('[data-act=check]').length : 0, so = z ? z.querySelectorAll('.rl-navw').length : 0;
            const [, gi] = j.split(':'), F = s.parts[pi].pages[+gi], nhom = App.gomNghe(F) ? F.qs.length : 0; if (nhom ? n !== nhom || nut !== 1 || so : n < 0 || n > 1 || o > 1 || nut > 1 || so) out.loi.push(`${s.id} phần ${pi + 1} ${j}: ${n} câu, ${o} bộ lựa chọn, ${nut} nút`);
            /* câu viết, nói phải có bài giảng của nó bên cạnh (docs/10 mục 64) */ const g = App.kemGiang(s.parts[pi], +gi), cot = z && z.querySelector('.ls-kem>.ls-gi'); if (J.length && (g >= 0) !== !!cot || cot && (cot.textContent.trim().length < 15 || !z.querySelector('.ls-kem>.rl-col-q textarea,.ls-kem>.rl-col-q input,.ls-kem>.rl-col-q [data-act=rec],.ls-kem>.rl-col-q button'))) out.loi.push(`${s.id} phần ${pi + 1} ${j}: bài giảng cạnh bài làm chưa đúng`);
          }
          v.unmount(); App.store.get().lessons = {};
        }
        await new Promise((r) => setTimeout(r));
      }
      d.remove(); return out;
    }, c);
    ok(!r.loi.length && r.man >= r.cau, `${c}: ${r.man} màn, mỗi màn một câu`, r.loi.slice(0, 5).concat(r.loi.length));
  }
  await x.context().close(); };
  await Promise.all([quet(), quet(), quet()]);
  /* 2. Bấm như học viên */
  for (const w of [1280, 390]) {
    const m = w < 500 ? 'điện thoại' : 'máy tính'; await p.setViewportSize({ width: w, height: 844 });
    const mo = async (h) => { await p.goto('about:blank'); await p.goto(B + h); await p.waitForSelector('.card.quiz', { timeout: 20000 }); await p.waitForTimeout(700); };
    const so = () => p.evaluate(() => +((document.querySelector('.q-n') || document.querySelector('.qtop .stat') || {}).textContent || '').split('/')[0]);
    const sang = async () => { const s = p.locator('.f-sang'); if (await s.isVisible().catch(() => false)) { await s.click(); await p.waitForTimeout(250); } };
    /* chọn đúng / sai câu đang mở rồi Kiểm tra */
    const lam = async (dung) => {
      await sang(); await p.evaluate((dung) => { const L = App.store.get().lessons.v1, P = L.parts[L.part], q = App.VSTEP_SESSIONS[0].parts[L.part].pages[P.qi].qs[P.si], k = dung ? q.a : (q.a + 1) % q.opts.length; document.querySelectorAll('.card.quiz .opt')[k].click(); }, dung);
      await p.waitForTimeout(800); await p.click('.foot [data-act=check]'); await p.waitForTimeout(950);
    };
    const tiep = async () => { await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(950); }, L = () => p.evaluate(() => { const L = App.store.get().lessons.v1, x = L.parts[L.part]; return { res: x.res, qw: x.qw, qb: x.qb, sai: App.mistakes.count(App.VSTEP_SESSIONS[0]) }; });
    await p.goto(B); await p.waitForTimeout(800); await sach(); await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-2');
    const N = await p.evaluate(() => App.VSTEP_SESSIONS[0].parts[1].pages[0].qs.length); ok(await so() === 1 && N > 3, m + ': bài đọc nhiều câu mở ở câu 1');
    await lam(true); ok(await so() === 1 && await p.locator('.fb-bar.ok').count() === 1, m + ': chấm xong ở nguyên câu 1'); await tiep(); ok(await so() === 2, m + ': Tiếp tục sang câu 2');
    if (w < 500) ok(await p.locator('.card.quiz .opt').first().isVisible(), m + ': sang câu sau vẫn ở thẻ câu hỏi'); else ok(await p.locator('.rl-pass').isVisible(), m + ': bài đọc vẫn ở cạnh câu 2');
    await lam(false); let r = await L(); ok(r.sai === 1 && r.res[0] == null && r.qw[0].join() === '1' && r.qb[0].length === N - 2, m + ': sai câu 2 vào sổ ngay, bài đọc chưa tính là xong', r);
    await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-2'); ok(await so() === 3, m + ': thoát ra vào lại thì tới câu 3', await so());
    await p.click('.qtop [data-act=prev]'); await p.waitForTimeout(400); ok(await so() === 2 && await p.locator('.fb-bar.no').count() === 1, m + ': lùi về câu 2 còn nguyên bài đã chấm'); await p.click('.qtop [data-act=next]'); await p.waitForTimeout(400);
    for (let i = 2; i < N; i++) { await lam(true); await tiep(); }
    r = await L(); ok(r.res[0] === true && !r.qb[0], m + ': đủ câu thì bài đọc có kết quả', r); ok(await p.locator('.end [data-act=redo]').count() === 1, m + ': màn cuối phần mời làm lại câu sai');
    await p.click('.end [data-act=redo]'); await p.waitForTimeout(500); ok(await so() === 2, m + ': làm lại mở đúng câu 2', await so()); await lam(true); r = await L(); ok(r.sai === 0 && !(r.qw || {})[0], m + ': làm đúng lại thì sổ hết câu sai', r);
    /* tiến độ ghi theo cách cũ: cả bài một lần, có câu sai và câu trống */
    await p.evaluate((N) => { const s = App.store.get(), q = App.VSTEP_SESSIONS[0].parts[1].pages[0], sub = App.qt.fresh(q).sub; sub.forEach((x, i) => { if (i < N - 1) x.pick = i === 1 ? (q.qs[i].a + 1) % 3 : q.qs[i].a; }); s.lessons = { v1: { part: 1, parts: { 1: { qi: 0, res: { 0: true }, pt: {}, qn: { 0: [N - 2, N] }, qw: { 0: [1] }, qb: { 0: [N - 1] }, sf: {}, streak: 0, best: 0, done: false } }, kq: { '1:0': { n: JSON.stringify(q).length, res: true, x: Object.assign(App.qt.fresh(q), { sub }) } } } }; App.store.save(); }, N);
    await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-2'); const mau = await p.evaluate(() => [...document.querySelectorAll('[data-jump]')].map((x) => (x.classList.contains('ok') ? 'd' : x.classList.contains('no') ? 's' : '-')).join('')); await p.evaluate(() => document.querySelectorAll('[data-jump]')[0].click()); await p.waitForTimeout(400);
    ok(await p.evaluate(() => document.querySelector('.fb-bar.ok') && document.querySelector('.card.quiz .opt.good')) !== null, m + ': tiến độ cũ: mở lại câu 1 thấy bài đã chấm', mau); ok(/^ds/.test(mau.replace(/^-/, 'd')) || w < 500, m + ': tiến độ cũ: ô xanh, đỏ đúng chỗ', mau);
  }
  /* Làm lại từ Sổ câu sai qua hai phần: ôn xong mở lại phần 2 thì tới câu chưa làm, đi hết được mọi câu. Làm nốt một câu bị bỏ qua: xong về thẳng màn cuối phần. */
  { const m = 'người duyệt', nut = async (s, t = 950) => { await p.click(s); await p.waitForTimeout(t); }, sang = async () => { const s = p.locator('.f-sang'); if (await s.isVisible().catch(() => false)) { await s.click(); await p.waitForTimeout(800); } }, vt = () => p.evaluate(() => { const L = App.store.get().lessons.v1, x = L.parts[L.part]; return [L.part, x.qi, x.si || 0].join(':'); });
    const tl = async (dung) => { await sang(); await p.evaluate((dung) => { const L = App.store.get().lessons.v1, P = L.parts[L.part], g = App.VSTEP_SESSIONS[0].parts[L.part].pages[P.qi], q = g.qs[P.si || 0]; document.querySelectorAll('.card.quiz .opt')[dung ? q.a : (q.a + 1) % q.opts.length].click(); }, dung); await p.waitForTimeout(700); await nut('.foot [data-act=check]'); }, mo = async (h) => { await p.goto('about:blank'); await p.goto(B + h); await p.waitForSelector('.card.quiz', { timeout: 20000 }); await p.waitForTimeout(900); };
    await sach(); await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-2'); for (const d of [1, 0, 0, 1]) { await tl(d); await nut('.fb-bar [data-act=next]'); } await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-3'); await tl(0); await nut('.fb-bar [data-act=next]');
    await p.evaluate(() => App.mistakes.redo('v1', ['1:0', '2:0'])); await p.waitForTimeout(900); for (let i = 0; i < 3; i++) { await tl(1); await nut('.fb-bar [data-act=next]'); } ok((await vt()).startsWith('2:'), m + ': ôn xong về phần đang dở', await vt());
    await mo('khoa-hoc/vstep-b1ft/buoi-1/phan-2'); ok(await vt() === '1:0:4', m + ': mở lại phần đã ôn thì tới câu 5 chưa làm', await vt());
    await nut('.foot [data-act=next]'); const N = await p.evaluate(() => App.VSTEP_SESSIONS[0].parts[1].pages[0].qs.length); for (let i = 5; i < N; i++) { await tl(1); await nut('.fb-bar [data-act=next]'); } await nut('.end [data-act=rsgo]'); ok(await vt() === '1:0:4', m + ': Làm nốt tới đúng câu bỏ qua', await vt());
    await tl(1); await nut('.fb-bar [data-act=next]'); ok(await p.locator('.end').count() === 1, m + ': làm nốt xong về thẳng màn cuối phần', await vt());
    await nut('.end [data-act=prev]'); await nut('[data-act=lamlai]'); await tl(0); await nut('[data-act=lamlai]'); await tl(1); ok(await p.locator('.fb-bar.ok').count() === 1 && !/XP/.test(await vt()), m + ': làm lại câu đã đúng vẫn chấm được, không còn chữ XP'); }
  /* Điện thoại: sang một bài khác thì mở thẻ bài đọc / bài giảng trước, câu sau của cùng bài thì ở luôn thẻ câu hỏi */
  await sach(); await p.goto('about:blank'); await p.goto(B + 'khoa-hoc/vstep-b1ft/buoi-1/phan-3'); await p.waitForSelector('.rl-tabs'); await p.waitForTimeout(700);
  { const x = [], n = await p.evaluate(() => App.VSTEP_SESSIONS[0].parts[2].pages[0].qs.length); for (let i = 0; i <= n; i++) { x.push(await p.evaluate(() => [...document.querySelectorAll('.rl-tabs button')].map((b) => +(b.getAttribute('aria-selected') === 'true' || b.getAttribute('aria-pressed') === 'true')).join(''))); await p.click('.qtop [data-act=next]'); await p.waitForTimeout(500); }
    ok(x[0] === '10' && x[n] === '10' && x.slice(1, n).every((y) => y === '01'), 'điện thoại: bài mới thì đọc trước, câu sau của cùng bài thì ở thẻ câu hỏi', x); }
  ok(!loi.length, 'không lỗi trang', loi.slice(0, 3)); await b.close(); console.log(bad ? bad + ' lỗi' : 'all passed'); process.exit(bad ? 1 : 0);
})();
