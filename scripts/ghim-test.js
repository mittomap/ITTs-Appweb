/* Thanh phần thi, số câu đứng yên khi cuộn (anh 30/12/2026: "kéo xuống không bị mất ở trang thi thử", "làm gọn lại danh sách trang"; docs/10 mục 26, 42).
   Mọi kỹ năng, mọi phần của một đề VSTEP, APTIS và màn Luyện tập Đọc, Nghe, 5 cỡ màn hình: cuộn xuống vẫn thấy, một dòng, không đè khối khác, không chiếm quá 1/3 màn;
   số đang sáng theo câu đang đọc; bảng đủ mọi câu nhảy đúng câu ở phần khác; nộp xong đổi phần không văng về đầu trang.
   Chạy: python3 scripts/may-chu.py & node scripts/ghim-test.js (~40 giây; smoke-test.js tự gọi). */
const { chromium } = require('./chu-thuong.js');
const B = process.env.BASE || 'http://localhost:8765/index.html';
let n = 0, loi = 0; const ok = (c, t, x) => { n++; if (!c) { loi++; console.log('LỖI ' + t + (x === undefined ? '' : ' ' + JSON.stringify(x))); } };
const do1 = () => {
  const H = (s) => [...document.querySelectorAll(s)].find((e) => e.offsetHeight), R = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; };
  const so = [...document.querySelectorAll('.mk-day .mk-nav>*')].filter((e) => e.offsetHeight);
  return { bar: R(H('.exam-bar')), g: R(H('.mk-ghim')), rl: R(H('.rl-tabs')), rlS: H('.rl-tabs') ? getComputedStyle(H('.rl-tabs')).position : '', pas: R(H('.dinh-tren')), pasS: H('.dinh-tren') ? getComputedStyle(H('.dinh-tren')).position : '', cot: !!(H('.mk-ghim') && H('.mk-ghim').closest('.rl-col-q')),
    dong: new Set(so.map((e) => Math.round(e.getBoundingClientRect().top + e.getBoundingClientRect().height / 2))).size, so: so.length, tong: document.querySelectorAll('.mk-day .mk-q').length, nay: document.querySelectorAll('.mk-day [aria-current=step]').length, thay: !document.querySelector('.mk-day [aria-current=step][hidden]'),
    y: scrollY, het: scrollY + innerHeight > document.documentElement.scrollHeight - 4, tran: document.documentElement.scrollWidth - innerWidth, h: innerHeight };
};
(async () => {
  const b = await chromium.launch();
  await Promise.all([[1440, 800], [768, 1024], [390, 844, 1], [844, 390, 1], [320, 640, 1]].map(async ([w, h, dt]) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!dt, hasTouch: !!dt }), p = await c.newPage(), N = `${w}x${h} `; p.on('pageerror', (e) => ok(false, N + 'lỗi JS', e.message));
    await p.route(/script\.google\.com|youtube|ytimg|olms/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(() => { localStorage.clear(); sessionStorage.setItem('itts-login', 'demo'); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); });
    const to = async (x) => { await p.goto('about:blank'); await p.goto(B + x); }, cuon = async (y) => { await p.evaluate((t) => scrollTo(0, t), y); await p.waitForTimeout(120); };
    const soat = async (t) => {
      await cuon(700); const r = await p.evaluate(do1); if (!r.g) { ok(false, t + 'có thanh ghim'); return; }
      const tren = r.cot && r.rl && r.rlS === 'sticky' ? r.rl[1] : r.bar[1]; ok(r.y < 60 || Math.abs(r.g[0] - tren) <= 10, t + 'cuộn xuống, thanh nằm ngay dưới thanh đầu bài', r);
      ok(r.dong <= 1, t + 'số câu một dòng', r.dong); ok(!r.so || r.h < 500 || r.so >= Math.min(r.tong, w < 360 ? 3 : 4), t + 'thấy đủ nhiều số', [r.so, r.tong]); ok(!r.so || (r.nay === 1 && r.thay), t + 'có đúng một số đang sáng và nhìn thấy', [r.nay, r.thay]);
      if (r.rl && !r.cot && r.rlS === 'sticky') ok(r.rl[0] >= r.g[1] - 10, t + 'thẻ Bài đọc, Câu hỏi không bị đè', r);
      if (r.pas && !r.cot && r.pasS === 'sticky' && !r.het) ok(r.pas[0] >= r.g[1] - 6 && r.pas[1] <= r.h + 1, t + 'bài đọc nằm trọn dưới thanh', r);
      ok(Math.max(r.g[1], r.rl ? r.rl[1] : 0) <= r.h * (h < 500 ? 0.5 : w < 360 ? 0.36 : 0.34), t + 'phần đứng yên không chiếm quá 1/3 màn', r); ok(r.tran <= 1, t + 'không tràn ngang', r.tran);
    };
    for (const [ky, vi, KN] of [['VSTEP', 0, 3], ['APTIS', 0, 5]]) {
      await to('#/thi-thu'); const id = await p.waitForFunction((k) => window.App && App.MOCKS && (App.MOCKS.find((m) => App.examOf(m) === k) || {}).id, ky).then((x) => x.jsonValue());
      const mo = async (s) => { await p.goto(B + '#/'); await p.waitForTimeout(80); await p.evaluate(([i, x]) => { const k = 'itts-mock-' + i, D = JSON.parse(localStorage[k]); D.sec = x; D.tab = 0; localStorage[k] = JSON.stringify(D); }, [id, s]); await to('#/thi-thu/' + id); };
      await to('#/thi-thu/' + id); await p.waitForSelector('[data-act=start]', { timeout: 25000 }); await p.click('[data-act=start]'); await p.waitForSelector('.mk-ghim');
      for (let s = 0; s < KN; s++) {
        if (s) { await mo(s); await p.waitForSelector('.mk-ghim', { timeout: 25000 }); }
        const T = await p.locator('.mk-ghim .mk-tabs [data-tab]').count();
        for (let t = 0; t < Math.max(1, T); t++) { if (t) await p.locator(`.mk-ghim .mk-tabs [data-tab="${t}"]`).evaluate((e) => e.click()); await soat(`${N}${ky} kỹ năng ${s + 1} phần ${t + 1}: `); }
      }
      /* Bảng đủ mọi câu: từ phần đầu nhảy tới câu cuối của phần cuối */
      await mo(0); await p.waitForSelector('.mk-tong'); await p.click('.mk-tong'); const cuoi = p.locator('.mk-soat button.mk-q').last(), so = await cuoi.textContent(); await cuoi.scrollIntoViewIfNeeded(); await cuoi.click(); await p.waitForTimeout(900);
      const r = await p.evaluate(() => ({ nay: (document.querySelector('.mk-day [aria-current=step]') || {}).textContent, mo: !!document.querySelector('.mk-soat'), q: Math.round((document.querySelector('.rl-cur,.kd .qt-dd') || document.body).getBoundingClientRect().top), g: Math.round(document.querySelector('.mk-ghim').getBoundingClientRect().bottom) }));
      ok(r.nay === so && !r.mo, `${N}${ky}: bấm câu ${so} trong bảng, số đó sáng, bảng đóng lại`, r); ok(r.q >= r.g - 8 && r.q < h, `${N}${ky}: đầu câu ${so} không bị thanh che`, r);
      /* Nộp hết: đổi phần khi xem lại thì ở nguyên chỗ xem lại */
      if (ky === 'APTIS') { await mo(5); await p.waitForSelector('.mk-res .mk-ghim', { timeout: 25000 }); await cuon(9999); await p.locator('.mk-res .mk-ghim [data-tab="1"]').evaluate((e) => e.click()); await p.waitForTimeout(150); const x = await p.evaluate(do1); ok(x.y > 200 && x.g[0] < h / 2, N + 'xem lại: đổi phần không văng về đầu trang', x); }
    }
    for (const u of ['doc', 'nghe']) { await to(`#/luyen-tap/${u}/de-1/khong-bam-gio`); await p.waitForSelector('.mk-ghim', { timeout: 25000 }).catch(() => {}); if (u === 'doc' && await p.locator('[data-rltab=q]').isVisible()) await p.click('[data-rltab=q]'); await soat(`${N}Luyện tập ${u}: `); }
    await c.close();
  }));
  await b.close(); console.log(loi ? `ghim-test: ${loi}/${n} lỗi` : `ghim-test: đạt hết (${n} chỗ)`); process.exit(loi ? 1 : 0);
})();
