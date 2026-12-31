/* Khung màn làm đề Thi thử, Luyện tập (next/man/nen/khung-de.tsx; anh duyệt 30/12/2026; docs/10 mục 70).
   Ca mẫu: 5 kỹ năng, 2 kỳ thi, làm bài và sau khi nộp, 4 cỡ màn hình. Soi: cột trái đúng số phần và chỉ có trên máy tính; bảng nghe đổi theo câu đang đọc;
   chân thẻ luôn trong màn; Quay lại, Phần tiếp tới đúng phần; cuộn hết thì câu cuối sáng; hai mép thẳng nhau; đang thi không có bé nổi.
   Chạy: python3 scripts/may-chu.py & node scripts/khung-de-test.js (~40 giây; smoke-test.js tự gọi). */
const { chromium } = require('./chu-thuong.js');
const B = process.env.BASE || 'http://localhost:8765/index.html';
let n = 0, loi = 0; const ok = (c, t, x) => { n++; if (!c) { loi++; console.log('LỖI ' + t + (x === undefined ? '' : ' ' + JSON.stringify(x))); } };
const doc = () => {
  const T = (s) => [...document.querySelectorAll(s)].find((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'), R = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), l: Math.round(r.left), r: Math.round(r.right) }; };
  return { ben: R(T('.kd-ben')), phan: document.querySelectorAll('.kd-ben [data-ben]').length, bai: document.querySelectorAll('.kd-ben a.bai').length, bn: (T('.kd-ben [data-ben][aria-current]') || {}).textContent || '', chan: R(T('.kd-chan')), ghim: R(T('.mk-gk')), the: R(T('.kd-the')), trai: R(T('.kd-trai')), phai: R(T('.kd-phai')),
    nghe: (T('.kd-nghe') || {}).textContent || '', choi: !!T('.kd-nghe .play'), nut: R(T('.kd-mic')), be: !!T('.tutor-fab .tutor-cam'), nay: (document.querySelector('.mk-day [aria-current=step]') || {}).textContent || '', cuoi: ([...document.querySelectorAll('.mk-day .mk-q')].pop() || {}).textContent || '',
    tran: document.documentElement.scrollWidth - innerWidth, h: innerHeight };
};
(async () => {
  const b = await chromium.launch();
  await Promise.all([[1440, 860], [1240, 760], [1120, 760], [820, 1100], [390, 844, 1]].map(async ([w, h, dt]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!dt, hasTouch: !!dt }), p = await c.newPage(), N = `${w}px `, mt = w >= 1220; p.on('pageerror', (e) => ok(false, N + 'lỗi JS', e.message));
    await p.route(/script\.google\.com|youtube|ytimg|olms/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(() => { localStorage.clear(); sessionStorage.setItem('itts-login', 'demo'); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); });
    const to = async (x, s = '.kd') => { await p.goto('about:blank'); await p.goto(B + x); await p.waitForSelector(s, { timeout: 25000 }); await p.waitForTimeout(200); };
    const chung = async (t, thi) => {
      const r = await p.evaluate(doc); ok(!!r.ben === mt, t + 'cột trái chỉ có trên máy tính', r.ben); ok(r.tran <= 1, t + 'không tràn ngang', r.tran);
      ok(r.chan && r.chan.b <= r.h + 1 && r.chan.t > 0, t + 'chân thẻ nằm trong màn', r.chan); if (r.ghim) ok(Math.abs(r.ghim.l - r.the.l) <= 1 && Math.abs(r.ghim.r - r.the.r) <= 1, t + 'thanh số câu và thẻ chung hai mép', [r.ghim, r.the]);
      if (r.trai && r.phai && w > 900) ok(r.trai.r < r.phai.l && Math.abs((r.trai.l - r.the.l) - (r.the.r - r.phai.r)) <= 2, t + 'hai cột, lề hai bên bằng nhau', [r.trai, r.phai, r.the]);
      if (thi) ok(!r.be, t + 'đang thi không có bé nổi'); return r;
    };
    /* kỹ năng: [tên, số phần, bảng nghe] */
    for (const [ky, KN] of [['VSTEP', [['Nghe', 3, 1], ['Đọc', 4], ['Viết', 2], ['Nói', 0]]], ['APTIS', [['Core', 6], ['Đọc', 4], ['Nghe', 5, 1], ['Viết', 4], ['Nói', 4]]]]) {
      await to('#/thi-thu', '#view'); const id = await p.waitForFunction((k) => window.App && App.MOCKS && (App.MOCKS.find((m) => App.examOf(m) === k) || {}).id, ky).then((x) => x.jsonValue());
      await to('#/thi-thu/' + id, '[data-act=start]'); await p.click('[data-act=start]'); await p.waitForSelector('.kd');
      for (let s = 0; s < KN.length; s++) {
        const [ten, phan, nghe] = KN[s], t = `${N}${ky} ${ten}: `;
        if (s) { await p.goto(B + '#/'); await p.waitForTimeout(80); await p.evaluate(([i, x]) => { const k = 'itts-mock-' + i, D = JSON.parse(localStorage[k]); D.sec = x; D.tab = 0; D.st = 0; localStorage[k] = JSON.stringify(D); }, [id, s]); await to('#/thi-thu/' + id); }
        const r = await chung(t, 1); if (phan) ok(r.phan === phan, t + `cột trái có ${phan} phần`, r.phan); ok(!!r.choi === !!nghe, t + (nghe ? 'có bảng nghe' : 'không có bảng nghe'), r.choi);
        if (ky === 'APTIS' && ten === 'Đọc') { /* "cupboard" từng gãy thành "cupboa / rd": đổ bộ đáp án có từ dài nhất của mọi đề vào câu đầu, không từ nào được gãy */
          const x = await p.evaluate(() => { const L = []; App.MOCKS.forEach((T) => { try { (App.mockBuild(T) || []).forEach((S) => (S.parts || []).forEach((P) => (P.qs || []).forEach((q) => { const o = Array.isArray(q) ? q[0] : q.opts; if (P.type === 'cloze' && Array.isArray(o) && o.length === 3 && o.every((v) => !/\s/.test(v))) L.push(o); }))); } catch (e) { /* đề VSTEP không dựng theo kiểu này */ } });
            const dai = L.sort((m, n) => n.join('').length - m.join('').length)[0], O = [...document.querySelectorAll('.a2-opts')].find((e) => e.getClientRects().length); if (!dai || !O) return { so: L.length, o: !!O };
            const S = [...O.querySelectorAll('.opt')].map((e) => [...e.querySelectorAll('span')].pop()); S.forEach((e, i) => { e.textContent = dai[i]; });
            return { so: L.length, dai, gay: S.filter((e) => { const g = document.createRange(); g.selectNodeContents(e); return new Set([...g.getClientRects()].map((q) => Math.round(q.top))).size > 1; }).map((e) => e.textContent), tran: O.scrollWidth - O.clientWidth }; });
          ok(x.so > 100 && !x.gay.length && x.tran <= 1, t + 'từ dài nhất ở ô chọn không gãy giữa chữ, không tràn', x);
        }
        if (nghe) { const a = r.nghe; await p.evaluate(() => { document.querySelectorAll('.mk-day .mk-q')[2].click(); }); await p.waitForTimeout(900); const x = await p.evaluate(doc); ok(x.nghe !== a && x.nghe.includes(ky === 'VSTEP' ? 'Đoạn 3' : 'Câu 3'), t + 'sang câu 3 thì bảng nghe là đoạn của câu 3', x.nghe); }
        if (r.cuoi && !await p.locator('.rl-tabs').isVisible()) { await p.evaluate(() => { dispatchEvent(new Event('wheel')); scrollTo(0, 1e6); }); await p.waitForTimeout(300); const x = await p.evaluate(doc), dai = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight); ok(dai <= 40 || x.nay === x.cuoi, t + 'cuộn hết phần thì số câu cuối sáng', [x.nay, x.cuoi]); }
        if (ten === 'Nói' && !dt) ok(r.nut && r.nut.b <= r.h, t + 'thấy nút thu ngay', r.nut);
        if (phan > 1) { ok(await p.isDisabled('[data-act=prevtab]'), t + 'phần đầu thì chưa Quay lại được'); await p.click('[data-act=nexttab]'); await p.waitForTimeout(150); ok(await p.evaluate(() => [...document.querySelectorAll('.mk-tabs [data-tab]')].findIndex((e) => e.getAttribute('aria-pressed') === 'true')) === 1, t + 'Phần tiếp sang phần 2'); await p.click('[data-act=prevtab]'); await p.waitForTimeout(150); ok(await p.isDisabled('[data-act=prevtab]'), t + 'Quay lại về phần 1'); }
      }
      await p.goto(B + '#/'); await p.waitForTimeout(80); await p.evaluate(([i, x]) => { const k = 'itts-mock-' + i, D = JSON.parse(localStorage[k]); D.sec = x; D.tab = 0; localStorage[k] = JSON.stringify(D); }, [id, KN.length]); await to('#/thi-thu/' + id, '.mk-res .kd');
      const x = await p.evaluate(doc); ok(!x.ben && !x.chan && x.tran <= 1, `${N}${ky} xem lại: không còn cột trái, chân thẻ`, x);
    }
    if (w === 1440) {
      /* Phần vừa có bài đọc vừa có đoạn nghe thì khung chưa có chỗ đặt bảng nghe: có đề như vậy phải làm thêm trước khi đăng */
      const x = await p.evaluate(() => App.MOCKS.flatMap((T) => { let S = []; try { S = App.mockBuild(T) || []; } catch (e) { /* đề VSTEP không dựng theo kiểu này */ } return S[0] && S[0].parts ? S.flatMap((s) => s.parts.filter((P) => Array.isArray(P.text) && P.text.length && (P.audio || (P.items || []).some((q) => q.audio))).map((P) => T.id + ' ' + P.title)) : []; })); ok(!x.length, N + 'không có phần nào vừa bài đọc vừa đoạn nghe', x.slice(0, 5));
      /* File nghe treo (mạng nghẽn, không báo lỗi): sau 12 giây trả lại lượt, bảng nghe không kẹt */
      await to('#/thi-thu', '#view'); const id = await p.evaluate(() => App.MOCKS.find((m) => App.examOf(m) === 'VSTEP').id); await p.evaluate((i) => localStorage.removeItem('itts-mock-' + i), id); await to('#/thi-thu/' + id, '[data-act=start]'); await p.click('[data-act=start]'); await p.waitForSelector('.kd-nghe .play');
      await p.evaluate(() => { HTMLMediaElement.prototype.play = function () { return new Promise(() => {}); }; App.tep = () => 'https://thu.invalid/a.mp3'; Object.defineProperty(HTMLMediaElement.prototype, 'src', { set() {}, get() { return ''; } }); const G = window.Audio; window.Audio = function () { return new G(); }; window.Audio.prototype = G.prototype; });
      await p.click('.kd-nghe .play'); await p.waitForTimeout(300); ok(await p.isDisabled('.kd-nghe .play'), N + 'đang phát thì không bấm lại được'); await p.click('[data-ben="1"]'); await p.waitForTimeout(200); ok(/phần trước/.test(await p.innerText('.kd-nghe')), N + 'sang phần khác: bảng nghe báo đoạn cũ còn đang phát'); await p.click('[data-ben="0"]');
      await p.waitForTimeout(13500); ok(!await p.isDisabled('.kd-nghe .play') && /một lần/.test(await p.innerText('.kd-nghe')), N + 'file nghe treo: trả lại lượt, bấm nghe lại được', await p.innerText('.kd-nghe'));
    }
    for (const [ky, kn] of [['VSTEP', 'listening'], ['VSTEP', 'reading'], ['VSTEP', 'writing'], ['VSTEP', 'speaking'], ['APTIS', 'core'], ['APTIS', 'listening']]) {
      const u = await p.evaluate(([k, s]) => { const T = App.PRACTICE.find((x) => App.examOf(x) === k && x.skill === s); return App.url.exam(T.id, true); }, [ky, kn]); await to(u); const t = `${N}Luyện tập ${ky} ${kn}: `, r = await chung(t);
      ok(r.bai > 1, t + 'cột trái có danh sách bài', r.bai); if (kn === 'listening') ok(r.choi, t + 'có bảng nghe');
      if (kn === 'reading' && mt) { await p.locator('.kd-ben a.bai').nth(1).click(); await p.waitForTimeout(500); ok(await p.locator('.kd-ben a.bai').nth(1).getAttribute('aria-current') === 'page', t + 'bấm bài thứ hai ở cột trái thì mở bài đó'); }
    }
    await c.close();
  }));
  await b.close(); console.log(loi ? `khung-de-test: ${loi}/${n} lỗi` : `khung-de-test: đạt hết (${n} chỗ)`); process.exit(loi ? 1 : 0);
})();
