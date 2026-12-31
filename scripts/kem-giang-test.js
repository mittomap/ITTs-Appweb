/* Lý thuyết nằm cạnh ô viết, ô nói (Team academic 29/12/2026: "kết hợp cùng lý thuyết ở bên trái và phần viết ở bên phải"; docs/10 mục 64).
   Đi như học viên trên máy tính và điện thoại: bài giảng không chiếm một câu riêng, đứng cạnh mọi câu viết sau nó, viết nộp xong thì bài mẫu ngay dưới bài viết, bài giảng tính là đã học;
   lùi, tiến, thoát ra vào lại, tiến độ cũ đang đứng ở bài giảng, tắt công tắc trong admin. Quét đủ mọi bài: mot-cau-test.js.
   Chạy: python3 scripts/may-chu.py & node scripts/kem-giang-test.js (~20 giây) */
const { chromium } = require('./chu-thuong.js');
const B = (process.env.BASE || 'http://localhost:8765/') + 'dev.html#/', BAI = 'khoa-hoc/vstep-b2ft/buoi-2/phan-10', PI = 9;
const VAN = 'I love travelling because it helps me release stress and broaden my horizons, and whenever I visit a new place I try to talk to local people, which teaches me a lot about life there.';
let bad = 0; const ok = (c, t, x) => { if (!c) bad++; console.log(c ? '✓' : '✗', t, c || x == null ? '' : JSON.stringify(x).slice(0, 400)); };
(async () => {
  const b = await chromium.launch();
  { /* Dữ liệu: phần có bài giảng nằm chung màn thì chữ không gọi "hoạt động N" (lệch số học viên thấy); không kèm bài giảng qua một bài đọc khác */
    const p = await b.newPage(); await p.goto(B); await p.waitForFunction(() => window.App && App.COURSE_SESSIONS && App.VSTEP_SESSIONS); const r = await p.evaluate(() => { const o = { so: [], xa: 0, n: 0 }; [App.MAIN_COURSE].concat(Object.keys(App.COURSE_SESSIONS)).forEach((c) => App.sessionsOf(c).forEach((s) => s.parts.forEach((x, pi) => { if (x.pages.some((q, i) => App.gopGiang(x, i)) && /hoạt động \d/i.test(JSON.stringify(x))) o.so.push(s.id + ' phần ' + (pi + 1)); x.pages.forEach((q, i) => { const g = App.kemGiang(x, i); if (g < 0) return; o.n++; if (x.pages.slice(g + 1, i).some((y) => y.kind === 'passage' && (y.text || []).join('').trim())) o.xa++; }); }))); return o; });
    ok(!r.so.length, 'chữ trong bài không gọi số hoạt động đã đổi', r.so); ok(r.n > 900 && !r.xa, 'mọi câu kèm đúng bài giảng gần nhất (' + r.n + ' câu)', r); await p.close(); }
  await Promise.all([[1440, 900, 'máy tính'], [390, 844, 'điện thoại']].map(async ([w, h, ten]) => {
    const dt = w < 500, p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: dt })).newPage(), loi = []; p.setDefaultTimeout(9000); p.on('pageerror', (e) => loi.push(e.message));
    const t = (c, s, x) => ok(c, ten + ': ' + s, x), so = () => p.evaluate(() => (document.querySelector('.q-n') || document.querySelector('.qtop .stat')).textContent.trim());
    const mo = async () => { await p.goto('about:blank'); await p.goto(B + BAI); await p.waitForSelector('.card.quiz'); await p.waitForTimeout(500); };
    const P = () => p.evaluate((pi) => { const s = App.sessionsOf('vstep-b2ft')[1], L = App.store.get().lessons[s.id]; return { qi: L.parts[pi].qi, res: L.parts[pi].res, xong: App.partFull(s.parts[pi], L.parts[pi]), man: App.manXong(s.parts[pi], L.parts[pi]) }; }, PI);
    const dat = (x) => p.evaluate(([pi, x]) => { const s = App.sessionsOf('vstep-b2ft')[1], S = App.store.get(); S.unlockAll = true; App.findCourse('vstep-b2ft').owned = true; S.lessons = { [s.id]: { part: pi, parts: { [pi]: Object.assign({ qi: 0, res: {}, streak: 0, best: 0, done: false }, x) } } }; App.store.save(); }, [PI, x]);
    const hien = (s) => p.locator(s).first().isVisible();
    await p.goto(B); await p.waitForFunction(() => window.App && App.store && App.VSTEP_SESSIONS && App.sessionsOf('vstep-b2ft').length); await p.waitForTimeout(600);
    /* Tiến độ lưu lúc bài giảng còn là một màn riêng: đang đứng đúng ở bài giảng */
    await dat({ qi: 1, res: { 0: true } }); await mo();
    t(await so() === '4/11', 'đang đứng ở bài giảng thì mở thẳng câu viết của nó', await so());
    t(await p.locator('.ls-kem>.ls-gi').textContent().then((x) => /Khung collocation/.test(x)), 'có bài giảng cạnh ô viết');
    if (dt) { t(await hien('.ls-kem .theory-box') && !await hien('#essay'), 'mở thẻ Bài giảng trước'); await p.click('.f-sang'); await p.waitForTimeout(200); t(await hien('#essay') && !await hien('.ls-kem .theory-box'), 'nút Sang bài làm mở ô viết'); }
    else {
      const K = () => p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(), a = r('.ls-kem .theory-box'), e = r('#essay'), f = r('.quiz .foot'); return { trai: a.right < e.left, dinh: e.top, day: f.top - e.bottom, cuoi: f.top - a.bottom }; });
      let k = await K(); t(k.trai, 'bài giảng ở trái, ô viết ở phải', k);
      await p.evaluate(() => { const y = (s) => document.querySelector(s).getBoundingClientRect(); scrollTo(0, scrollY + (y('.ls-kem .theory-box').bottom - y('.quiz .foot').top + 6)); }); await p.waitForTimeout(400); k = await K(); t(k.cuoi > -2 && k.dinh > 60 && k.day > 0, 'cuộn tới cuối bài giảng dài vẫn thấy trọn ô viết', k);
    }
    await p.fill('#essay', VAN); await p.waitForTimeout(700); await mo(); t(await hien('#essay') && await p.inputValue('#essay') === VAN, 'viết dở rồi tải lại: còn bài, mở đúng thẻ Bài làm'); await p.click('.foot [data-act=check]'); await p.waitForTimeout(900);
    let r = await P(); t(r.res[1] === true && r.res[2] === true && r.man === 4, 'nộp bài viết thì bài giảng cũng tính là đã học', r);
    t(await p.evaluate(() => { const e = document.querySelector('#essay').getBoundingClientRect(), m = document.querySelector('.ls-mau').getBoundingClientRect(); return Math.abs(m.left - e.left) < 4 && m.top > e.bottom; }), 'bài mẫu ngay dưới bài viết, cùng cột');
    await p.click('.fb-bar [data-act=next]'); await p.waitForTimeout(900);
    t(await so() === '5/11' && await hien('#essay') && await p.locator('.ls-kem>.ls-gi').count() === 1, 'câu viết kế vẫn có bài giảng, điện thoại ở luôn thẻ Bài làm', await so());
    if (dt) { await p.click('[data-rltab=p]'); await p.waitForTimeout(150); t(await hien('.ls-kem .theory-box'), 'xem lại bài giảng bằng thẻ'); await p.click('[data-rltab=q]'); }
    await p.click('.qtop [data-act=prev]'); await p.waitForTimeout(500); await p.click('.qtop [data-act=prev]'); await p.waitForTimeout(500);
    t(await so() === '3/11', 'lùi từ câu 4 về câu 3, không kẹt ở bài giảng', await so()); await p.click('.qtop [data-act=next]'); await p.waitForTimeout(500); t(await so() === '4/11', 'tiến lại câu 4', await so());
    /* Đã làm xong câu viết theo cách cũ nhưng bỏ qua bài giảng */
    await dat({ qi: 3, res: Object.fromEntries([0, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => [i, true])) }); await mo(); r = await P(); t(r.xong && r.man === 11, 'tiến độ cũ bỏ qua bài giảng: phần vẫn tính đủ', r);
    await dat({}); await p.evaluate(() => { App.RULES.kemGiang = false; location.hash = '#/khoa-hoc'; }); await p.waitForTimeout(300); await p.evaluate((x) => { location.hash = '#/' + x; }, BAI); await p.waitForSelector('.card.quiz'); await p.waitForTimeout(500);
    t(/\/12$/.test(await so()), 'tắt trong admin thì bài giảng là một câu riêng như cũ', await so());
    t(!loi.length, 'không lỗi trang', loi.slice(0, 3));
  }));
  await b.close(); console.log(bad ? bad + ' lỗi' : 'all passed'); process.exit(bad ? 1 : 0);
})();
