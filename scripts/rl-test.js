/* Kiểm tra bài Đọc / Nghe sinh động (src/js/rl.js): đoạn liên quan sáng lên, thanh số câu, đánh dấu, tab điện thoại, màn kết quả, thi thử.
   Chạy: python3 scripts/may-chu.py (ở thư mục gốc), rồi node scripts/rl-test.js  (cần Playwright) */
const { chromium } = require('./chu-thuong.js');
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const check = (c, msg) => { console.log((c ? 'ok   ' : 'FAIL ') + msg); if (!c) fail++; };
  const page = async (vp) => { const p = await b.newPage({ viewport: vp }); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message)); return p; };
  let p = await page({ width: 1280, height: 800 });
  await p.goto('about:blank'); await p.goto(BASE + '#/'); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  /* Luyện tập Đọc không bấm giờ: bấm câu → đoạn sáng; nút Đoạn; đánh dấu; thanh số câu */
  await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap/doc/de-1/khong-bam-gio'); await p.waitForTimeout(400);
  check(await p.locator('.rl-pass [data-para]').count() === 4, 'practice: passage có 4 đoạn đánh số');
  await p.locator('[data-rlq="1"] h4').click(); await p.waitForTimeout(150);
  check(await p.locator('.rl-pass [data-para="0"].rl-hi').count() === 1 && await p.locator('.rl-hi').count() === 1, 'practice: câu 2 (paragraph 1) làm sáng đoạn 1');
  check(await p.locator('[data-rlq="1"].rl-cur').count() === 1, 'practice: thẻ câu đang chọn được viền');
  check(/Đoạn 1/.test(await p.locator('[data-rlq="1"] .rl-chip').innerText()), 'practice: nút "Đoạn 1" trên câu 2');
  check(/Cả bài/.test(await p.locator('[data-rlq="0"] .rl-chip').innerText()), 'practice: câu ý chính ghi "Cả bài"');
  await p.click('[data-flag="2"]'); await p.waitForTimeout(150);
  check(await p.locator('.mk-nav .mk-q.fl').count() === 1 && await p.locator('[data-flag="2"][aria-pressed="true"]').count() === 1, 'practice: đánh dấu câu 3 hiện trên thanh số câu');
  /* chọn đúng đáp án câu 1 theo dữ liệu đề (thứ tự phương án có thể đổi khi soạn lại đề) */
  const a0 = await p.evaluate(() => App.PRACTICE.find((x) => x.id === 'reading-1').qs[0].a);
  await p.click(`[data-q="0:${a0}"]`); await p.click('[data-pchk="0"]'); await p.waitForTimeout(150);
  check(await p.locator('.mk-nav .mk-q').first().evaluate((e) => e.classList.contains('good')), 'practice: câu 1 đúng → ô số 1 xanh');
  check(await p.locator('.rl-hi').count() === 0, 'practice: câu ý chính không làm sáng đoạn nào');
  await p.click('[data-rlnav="4"]'); await p.waitForTimeout(500);
  check(await p.locator('[data-rlq="4"].rl-cur').count() === 1 && await p.locator('.rl-pass [data-para="2"].rl-hi').count() === 1, 'practice: bấm số 5 → nhảy tới câu 5, sáng đoạn 3');
  await p.click('[data-act="submit"]'); await p.click('.dlg [data-dlg=cham]'); /* còn câu trống: cùng hộp hỏi với buổi học */ await p.waitForTimeout(400);
  check(await p.locator('.rl-say').count() === 1 && /Bé|Cam|Đào|Dâu/.test(await p.locator('.rl-say').innerText()), 'practice: màn kết quả có bé nhận xét');
  check(await p.locator('.mk-nav .mk-q.skip').count() === 5 && await p.locator('.qx').count() === 6, 'practice: thanh kết quả (5 bỏ trống) + giải thích 6 câu');
  await p.click('[data-only="bad"]'); await p.waitForTimeout(150);
  check(await p.locator('.eq[data-rlq]').count() === 5, 'practice: lọc Câu sai, bỏ trống');
  /* Có bộ đếm: không gợi ý đoạn */
  await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap/doc/de-1'); await p.waitForTimeout(300); await p.click('[data-act="begin"]'); await p.waitForTimeout(200);
  await p.locator('[data-rlq="1"] h4').click(); await p.waitForTimeout(150);
  check(await p.locator('.rl-hi').count() === 0 && await p.locator('.rl-chip').count() === 0, 'practice bấm giờ: không sáng đoạn, không nút Đoạn');
  check(await p.locator('.mk-nav .mk-q').count() === 6, 'practice bấm giờ: vẫn có thanh số câu');
  /* Nghe */
  await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap/nghe/de-1/khong-bam-gio'); await p.waitForTimeout(300);
  check(await p.locator('.mk-nav .mk-q').count() === 5 && await p.locator('[data-flag]').count() === 5, 'practice nghe: thanh số câu + đánh dấu');
  check(!p.errs.length, 'practice: không lỗi JS ' + p.errs.join(' | '));
  /* Thi thử: đang thi không gợi ý; xem lại thì có */
  await p.goto('about:blank'); await p.goto(BASE + '#/thi-thu/de-1'); await p.waitForTimeout(300); await p.click('[data-act="start"]'); await p.waitForTimeout(200);
  await p.click('[data-flag="L0"]'); await p.waitForTimeout(150);
  check(await p.locator('.mk-nav .mk-q.fl').count() === 1, 'mock: đánh dấu câu Nghe');
  const nop = async () => { await p.click('[data-act="submitsec"]'); await p.waitForTimeout(150); { const c = p.locator('.dlg-dam button', { hasText: 'Nộp luôn' }); if (await c.count()) await c.click(); } }; await nop(); await p.waitForTimeout(200);
  await p.locator('#rq1 h4').click(); await p.waitForTimeout(150);
  check(await p.locator('.rl-hi').count() === 0 && await p.locator('.rl-chip').count() === 0, 'mock: đang thi Đọc không sáng đoạn');
  for (let k = 0; k < 3 && await p.locator('[data-act="submitsec"]').count(); k++) { await nop(); await p.waitForTimeout(120); }
  for (let k = 0; k < 10 && await p.locator('[data-act="snext"]').count(); k++) { await p.click('[data-act="snext"]'); await p.waitForTimeout(80); const c = p.locator('.dlg-dam button', { hasText: 'Nộp luôn' }); if (await c.count()) { check(/câu bạn chưa nói/.test(await p.innerText('.dlg-dam')), 'mock: chưa nói câu nào thì hỏi trước khi nộp'); await c.click(); await p.waitForTimeout(150); } }
  check(await p.locator('.rl-say').count() === 1, 'mock: kết quả có bé nhận xét');
  await p.click('[data-rev="R"]'); await p.waitForTimeout(200); await p.locator('#rq1 h4').click(); await p.waitForTimeout(200);
  check(await p.locator('.rl-hi').count() >= 1 && await p.locator('.mk-nav .mk-q.skip').count() > 0, 'mock: xem lại Đọc có sáng đoạn và thanh kết quả');
  check(!p.errs.length, 'mock: không lỗi JS ' + p.errs.join(' | '));
  await p.close();
  /* Điện thoại: tab Bài đọc / Câu hỏi, nút Đoạn chuyển sang bài đọc */
  p = await page({ width: 390, height: 844 });
  await p.goto('about:blank'); await p.goto(BASE + '#/luyen-tap/doc/de-1/khong-bam-gio'); await p.waitForTimeout(400);
  check(await p.locator('.rl-tabs').isVisible() && await p.locator('.rl-pass').isVisible(), 'mobile: mở ra là tab Bài đọc, đọc trước rồi mới làm câu hỏi');
  await p.click('[data-rltab="q"]'); await p.waitForTimeout(200); check(!(await p.locator('.rl-pass').isVisible()), 'mobile: sang tab Câu hỏi thì bài đọc ẩn');
  await p.click('[data-rlq="2"] .eq-doan summary'); await p.waitForTimeout(200);
  check(await p.locator('[data-rlq="2"] .eq-doan p').isVisible() && !(await p.locator('.rl-pass').isVisible()), 'mobile: mở đoạn 2 ngay dưới câu hỏi, không phải lật thẻ');
  await p.click('[data-rltab="q"]'); await p.waitForTimeout(200);
  check(await p.locator('[data-rlq="0"]').isVisible(), 'mobile: quay lại tab Câu hỏi');
  check(!p.errs.length, 'mobile: không lỗi JS ' + p.errs.join(' | '));
  await b.close();
  console.log(fail ? `\n${fail} lỗi` : '\nTất cả đạt'); process.exit(fail ? 1 : 0);
})();
