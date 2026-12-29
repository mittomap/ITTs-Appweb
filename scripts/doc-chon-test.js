/* Đọc đáp án khi bấm chọn (src/js/doc-chon.js) trong màn học thật: bấm là đọc, sai thì đọc đáp án đúng, câu có đoạn nghe thì im, sang câu thì dừng, công tắc nhớ. Quy tắc từng loại câu: test/don-vi/doc-chon.test.cjs.
   Cần máy chủ 8765 (scripts/may-chu.py). ~30 giây. ANH=/tmp/doc: chụp màn từng ca, máy tính và điện thoại */
const { chromium } = require('./chu-thuong.js'), fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8765/', ANH = process.env.ANH; let fails = 0;
const ok = (c, t, x) => { console.log((c ? 'ok   ' : 'FAIL ') + t + (c || x === undefined ? '' : ' ' + JSON.stringify(x))); if (!c) fails++; };
/* Ca mẫu: tìm câu thật đầu tiên hợp điều kiện trong nội dung khóa. k: dạng câu, p: tên phần, f: thân hàm (x câu, q trang) */
const CA = {
  am: ['aptis-a2', 'Pronunciation|Vocab', 'mc,dd', '/class|âm nào/.test(x.p||"") && /^\\/[^\\/]+\\/$/.test((x.opts||[])[0]||"") && !x.audio && !q.audio'],
  tu: ['aptis-a2ft', 'Vocabulary', 'mc', 'd && d.kieu==="chon" && x.opts.length>2 && !q.audio'],
  duoi: ['aptis-b2ft', 'Pron', 'mc', 'd && d.kieu==="chon" && x.opts.includes("/ɪd/")'],
  dd: ['aptis-a2ft', 'Pronunciation', 'dd', 'd && d.kieu==="chon"'],
  go: ['aptis-a2', 'Grammar', 'fill', 'd && d.go && x.blanks.length===1'],
  trongAm: ['aptis-a2ft', 'Vocab|Pron|Grammar|Practice', 'mc', 'd && d.kieu==="sau" && /[a-z]-[A-Z]{2}/.test(x.opts.join(" "))'],
  dai: ['aptis-b2ft', 'Vocabulary', 'mc', 'd && d.kieu==="chon" && x.opts.some((o)=>o.length>22)'],
  nghe: ['aptis-a2', 'Listening', 'mc', '/Duc.s wallet/.test(x.p||"")'],
  thi: ['aptis-a2ft', 'Exam practice', 'mc', 'x.opts.every((o)=>o.length<15)'],
  mini: ['aptis-a2ft', 'Mini-test', 'mc', 'x.opts.every((o)=>o.length<15)']
};
(async () => {
  const b = await chromium.launch(), errs = [];
  await Promise.all([['mt', { width: 1280, height: 900 }], ['dt', { width: 390, height: 844 }]].map(async ([ten, vp]) => {
    const c = await b.newContext({ viewport: vp, deviceScaleFactor: ANH ? 2 : 1, isMobile: ten === 'dt', hasTouch: ten === 'dt' }), p = await c.newPage(); p.setDefaultTimeout(9000); p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript(() => {
      sessionStorage.setItem('itts-login', 'demo'); sessionStorage.setItem('itts-tour-off', '1'); window.__s = []; window.__cancel = 0;
      const g = { getVoices: () => [{ lang: 'en-US', name: 'My' }, { lang: 'en-GB', name: 'Anh' }], cancel() { window.__cancel++; }, removeEventListener() {}, speak(u) { if (u.text.trim()) window.__s.push([u.text, u.voice && u.voice.lang]); }, addEventListener() {} };
      Object.defineProperty(window, 'speechSynthesis', { value: g }); window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    });
    await p.goto(BASE + 'index.html'); await p.waitForFunction(() => window.App && App.store && App.docChon);
    await p.evaluate(() => { const s = App.store.get(); s.tourSeen = true; s.unlockAll = true; App.store.save(); if (App.tourStop) App.tourStop(); });
    const mo = async (ca) => {
      const [cid, ph, ks, f] = CA[ca]; await p.evaluate((c) => { App.loc.hash = '#/khoa-hoc/' + c + '/buoi-1'; }, cid); await p.waitForFunction((c) => App.sessionsOf(c)[0] && document.querySelector('.quiz,.card'), cid); await p.waitForTimeout(400);
      const r = await p.evaluate(([cid, ph, ks, f]) => {
        const F = new Function('x', 'q', 'd', 'return ' + f), re = new RegExp(ph);
        for (const S of App.sessionsOf(cid)) for (let pi = 0; pi < S.parts.length; pi++) { const P = S.parts[pi]; if (!re.test(P.name)) continue;
          for (let qi = 0; qi < P.pages.length; qi++) { const q = P.pages[qi], X = (q.qs || []).length ? q.qs : [q];
            for (let si = 0; si < X.length; si++) { const x = X[si]; if (!ks.split(',').includes(x.kind)) continue; const d = App.docChon.cau(P, q.kind === 'passage' ? { ...q, qs: [x] } : q); if (!F(x, q, d)) continue;
              const L = App.store.lesson(S.id); L.part = pi; L.parts = L.parts || {}; L.parts[pi] = { qi, si, res: {}, streak: 0, best: 0, done: false }; delete L.kq; delete L.dr; App.store.save();
              window.__s = []; App.loc.hash = '#/khoa-hoc/' + cid + '/buoi-' + S.no + '/phan-' + (pi + 1); return { no: S.no, pi: pi + 1, qi, si, p: x.p, opts: x.opts, a: x.a, blanks: x.blanks, sau: d && d.sau }; } } }
        return null; }, [cid, ph, ks, f]);
      if (!r) { ok(false, ca + ': không tìm thấy câu mẫu'); return null; }
      await p.waitForTimeout(700); const sang = p.locator('[data-act=sangcau]'); if (await sang.count() && await sang.isVisible()) { await sang.click(); await p.waitForTimeout(250); } /* điện thoại: bài giảng và câu hỏi ở hai thẻ */ return r;
    };
    const noi = () => p.evaluate(() => window.__s.map((x) => x[0])), chup = async (t) => { if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${ANH}/${ten}-${t}.png` }); } };
    const O = '.quiz .opt', cham = async () => { await p.click('[data-act=check]'); await p.waitForTimeout(950); };
    let q = await mo('am');
    if (q) { ok(await p.locator('.opt-loa small').count() === q.opts.length && await p.locator('.q-more [data-docchon],.qb [data-docchon]').count() === 1, ten + ' ký hiệu âm: ô có hình loa kèm từ mẫu, có công tắc', q);
      const sai = q.a === 0 ? 1 : 0; await p.locator(O).nth(sai).click(); let s = await noi(); ok(s.length === 1 && /^[a-z]+$/.test(s[0]), ten + ' bấm ký hiệu âm: đọc từ mẫu', s); ok(await p.evaluate(() => window.__s[0][1]) === 'en-GB', ten + ' dùng giọng Anh-Anh');
      await p.waitForTimeout(400); await p.locator(O).nth(sai).click(); ok((await noi()).length === 2, ten + ' bấm lại ô đang chọn: đọc lại'); await chup('am'); await cham(); s = await noi(); ok(s.length === 3 && s[2] === q.sau, ten + ' chọn sai: chấm xong đọc đáp án đúng', [s, q.sau]); await chup('am-sai');
      await p.click('[data-act=nghedap]'); ok((await noi()).length === 4, ten + ' nút nghe lại đáp án'); await p.locator(O).nth(sai).click(); s = await noi(); ok(s.length === 5 && s[4] === s[0] && await p.locator('.fb-bar').count() === 1, ten + ' chấm xong: bấm ô vẫn nghe lại, không đổi kết quả', s); }
    q = await mo('duoi'); if (q) { const t = await p.locator('.opt-loa small').allTextContents(); ok(t.length && t.length % q.opts.length === 0 && t.every((x) => /ed$/.test(x)), ten + ' đuôi -ed: từ mẫu có đuôi -ed', t); if (t.length > q.opts.length) { await p.locator('.quiz .eq').nth(1).locator('.opt').first().click(); const s = await noi(); ok(s.length === 1 && s[0] === t[q.opts.length], ten + ' nhóm nghe chung: bấm ô của câu 2 thì đọc đúng ô đó', s); } await chup('duoi'); }
    q = await mo('tu');
    if (q) { await p.locator(O).nth(q.a).click(); let s = await noi(); ok(s.length === 1, ten + ' từ vựng: bấm là đọc', s); await chup('tu'); await cham(); ok((await noi()).length === 1, ten + ' chọn đúng: không đọc lại lần nữa', await noi()); await chup('tu-dung'); }
    q = await mo('tu');
    if (q) { await p.locator(O).nth((q.a + 1) % q.opts.length).click(); await p.click('[data-act=check]'); await p.waitForTimeout(250); await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(1000); ok((await noi()).length === 1, ten + ' sang câu khác ngay: không đọc đuổi theo', await noi()); }
    q = await mo('dd'); if (q) { const v = q.blanks[0][0]; await p.locator('select.qt-dd').first().selectOption({ label: v }); ok((await noi()).length === 1, ten + ' ô thả xuống: chọn là đọc', await noi()); await chup('dd'); }
    q = await mo('go'); if (q) { await p.locator('.quiz .qt-gap,.quiz #ans').first().fill(q.blanks[0][0]); ok(!(await noi()).length, ten + ' tự gõ: đang gõ thì im'); await cham(); const s = await noi(); ok(s.length === 1 && s[0] === q.sau, ten + ' tự gõ: chấm xong đọc đáp án', [s, q.sau]); await chup('go'); }
    q = await mo('trongAm'); if (q) { ok(!await p.locator('.opt-loa,.quiz [data-docchon]').count(), ten + ' trọng âm: không có hình loa, không công tắc'); await p.locator(O).nth(q.a).click(); ok(!(await noi()).length, ten + ' trọng âm: bấm thì im'); await chup('trong-am'); await cham(); ok((await noi()).length === 1, ten + ' trọng âm: chấm xong mới đọc', await noi()); }
    if (await mo('dai')) await chup('dai');
    for (const k of ['nghe', 'thi', 'mini']) { q = await mo(k); if (!q) continue; ok(!await p.locator('.opt-loa,.q-more [data-docchon],.qb [data-docchon]').count(), ten + ' ' + k + ': không hình loa, không công tắc'); { const n = await p.locator('.quiz .eq').count(); if (n > 1) for (let i = 0; i < n; i++) await p.locator('.quiz .eq').nth(i).locator('.opt').first().click(); /* các câu nghe chung một đoạn: đủ câu mới chấm được */ else await p.locator(O).first().click(); } await cham(); ok(!(await noi()).length, ten + ' ' + k + ': im', await noi()); if (k === 'nghe') await chup('nghe'); }
    q = await mo('tu'); if (q) { await p.click('.quiz [data-docchon]'); await p.waitForTimeout(200); ok(!await p.locator('.opt-loa').count() && await p.locator('.quiz [data-docchon][aria-checked=false]').count() === 1, ten + ' tắt công tắc: hết hình loa, công tắc còn đó'); await p.locator(O).first().click(); ok(!(await noi()).length, ten + ' đã tắt thì im'); await chup('tat');
      await p.evaluate(() => { App.loc.hash = '#/ho-so'; }); await p.waitForSelector('[data-docchon]', { state: 'attached' }); ok(await p.locator('[data-docchon][aria-checked=false]').count() === 1, ten + ' Hồ sơ nhớ đã tắt'); await p.evaluate(() => document.querySelector('[data-docchon]').click()); ok(await p.evaluate(() => App.docChon.bat()), ten + ' bật lại ở Hồ sơ'); }
    await c.close();
  }));
  /* Luyện tập, Thi thử, video không gọi tới */
  const cay = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? cay(d + '/' + e.name) : [d + '/' + e.name])), M = __dirname + '/../next/man/';
  ['luyen-tap', 'thi-thu', 'khach'].filter((d) => fs.existsSync(M + d)).forEach((d) => ok(!cay(M + d).some((f) => /docChon/.test(fs.readFileSync(f, 'utf8'))), d + ' không đọc đáp án'));
  ok(!errs.length, 'không lỗi JS', errs); await b.close(); console.log(fails ? fails + ' LỖI' : 'all passed'); process.exit(fails ? 1 : 0);
})().catch((e) => { console.log('FAIL ' + e.message.slice(0, 500)); process.exit(1); });
