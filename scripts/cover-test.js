/* Kiểm tra bìa thẻ khóa: bìa mặc định không chữ, thân thẻ không lặp logo/huy hiệu, ảnh bìa từ admin hiển thị, link hỏng không vỡ.
   Chạy: python3 -m http.server 8765 (ở thư mục gốc), rồi node scripts/cover-test.js */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = []; let fail = 0;
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
  for (const file of ['index.html', 'dev.html']) {
    const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    p.on('pageerror', (e) => errs.push(file + ': ' + e.message));
    for (const r of ['#/', '#/courses', '#/course/vstep-b1', '#/khoa-hoc/vstep-a2', '#/practice', '#/progress', '#/profile']) {
      await p.goto(`http://localhost:8765/${file}${r}`); await p.waitForTimeout(400);
    }
    await p.goto(`http://localhost:8765/${file}#/courses`); await p.waitForSelector('.course-card');
    const r = await p.evaluate(() => ({
      cards: document.querySelectorAll('.course-card').length,
      covers: document.querySelectorAll('.course-card > .c-cover').length,
      coverText: [...document.querySelectorAll('.c-cover')].map((e) => e.textContent.trim()).join(''),
      dup: document.querySelectorAll('.course-card .logo, .course-card .lvl').length,
      ids: new Set([...document.querySelectorAll('.c-cover pattern')].map((e) => e.id)).size,
      pats: document.querySelectorAll('.c-cover pattern').length
    }));
    ok(r.cards === r.covers && r.cards >= 10, `${file}: mọi thẻ có bìa (${r.covers}/${r.cards})`);
    ok(r.coverText === '', `${file}: bìa mặc định không có chữ`);
    ok(r.dup === 0, `${file}: thân thẻ không còn ô logo / huy hiệu trình độ`);
    ok(r.ids === r.pats, `${file}: id hoa văn không trùng`);
    // ảnh bìa từ admin (bản nháp xem trước), rồi link hỏng
    const setCover = async (url) => { await p.evaluate((url) => { const C = App.COURSES.map((x) => Object.assign({}, x)); C.find((x) => x.id === 'vstep-a2').cover = url; localStorage.setItem('itts-admin-draft', JSON.stringify({ COURSES: C })); }, url); await p.reload(); await p.waitForSelector('.course-card'); await p.waitForTimeout(600); return p.evaluate(() => { const a = document.querySelector('a[href="#/khoa-hoc/vstep-a2"] .c-cover'); return { cls: a.className, img: !!a.querySelector('img'), svg: !!a.querySelector('svg') }; }); };
    const u = await setCover('assets/logo.png');
    ok(u.cls.includes('has-img') && u.img && !u.svg, `${file}: ảnh bìa từ admin hiển thị thay bìa mặc định`);
    const bad = await setCover('nope/missing.png');
    ok(!bad.cls.includes('has-img') && !bad.img, `${file}: link ảnh hỏng thì rơi về nền màu, không vỡ`);
    await p.evaluate(() => localStorage.removeItem('itts-admin-draft')); await p.reload(); await p.waitForSelector('.course-card');
    await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; }); await p.waitForTimeout(200); 
  }
  ok(errs.length === 0, 'không có lỗi JS' + (errs.length ? ': ' + errs.join('; ') : ''));
  await b.close(); process.exit(fail ? 1 : 0);
})();
