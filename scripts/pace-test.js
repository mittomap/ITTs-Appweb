/* Kiểm tra Nhịp học (src/js/pace.js): chỉ tính thời gian thao tác thật, loại khoảng đứng yên, dừng khi rời tab,
   cộng tiếp khi tải lại trang, ghi mẫu khi làm bài thật, nhắc làm vội, chỉnh lộ trình, trang quản trị Nội dung cần xem lại (link cũ #/toc-do-hoc vẫn mở được).
   Chạy: python3 scripts/may-chu.py (ở thư mục gốc), rồi node scripts/pace-test.js  (cần Playwright) */
const { chromium } = require('./chu-thuong.js');
const BASE = process.env.BASE || 'http://localhost:8765/index.html', ORIGIN = BASE.replace(/\/[^/]*$/, '/');
(async () => {
  const b = await chromium.launch(); let fail = 0;
  const check = (c, msg) => { console.log((c ? 'ok   ' : 'FAIL ') + msg); if (!c) fail++; };
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } }), p = await ctx.newPage(), errs = [];
  await ctx.addInitScript(() => { try { localStorage.setItem('itts-demo-off', '1'); } catch (e) { /* about:blank */ } }); /* cần trạng thái trống, không dữ liệu mẫu */
  p.on('pageerror', (e) => errs.push(e.message));
  await p.clock.install();
  await p.goto(BASE + '#/'); await p.evaluate(() => localStorage.clear()); await p.goto('about:blank'); await p.goto(BASE + '#/');
  const tap = () => p.evaluate(() => window.dispatchEvent(new Event('pointerdown')));
  const step = async (n, ms) => { for (let i = 0; i < n; i++) { await p.clock.runFor(ms); await tap(); } };
  /* 1. thao tác đều: 3 lần × 10 giây = 30 giây */
  await p.evaluate(() => App.pace.start('t:1', { kd: 'l.mc', sk: 'x', e: 30 }));
  await step(3, 10000);
  let s = await p.evaluate(() => App.pace.answer('t:1', true));
  check(s && Math.abs(s.t - 30) < 1 && !s.x, `đo thao tác đều: ${s && s.t} giây`);
  /* 2. rời tab 60 giây: không tính */
  await p.evaluate(() => { let h = false; Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); window.__hide = (v) => { h = v; document.dispatchEvent(new Event('visibilitychange')); }; });
  await p.evaluate(() => App.pace.start('t:2', { kd: 'l.mc', sk: 'x', e: 30 }));
  await step(1, 10000); await p.evaluate(() => __hide(true)); await p.clock.runFor(60000); await p.evaluate(() => __hide(false)); await step(1, 5000);
  s = await p.evaluate(() => App.pace.answer('t:2', true));
  check(s && Math.abs(s.t - 15) < 1, `rời tab không tính: ${s && s.t} giây`);
  /* 3. đứng yên quá ngưỡng: lần đo bị loại */
  await p.evaluate(() => App.pace.start('t:3', { kd: 'l.mc', sk: 'x', e: 30 }));
  await step(1, 400000);
  s = await p.evaluate(() => App.pace.answer('t:3', true));
  check(s && s.x === 1, 'đứng yên quá ngưỡng: bị loại khỏi thống kê');
  /* 4. tải lại trang giữa chừng: cộng tiếp */
  await p.evaluate(() => App.pace.start('t:4', { kd: 'l.mc', sk: 'x', e: 30 }));
  await step(2, 10000);
  await p.reload(); await p.waitForTimeout(50);
  await p.evaluate(() => App.pace.start('t:4', { kd: 'l.mc', sk: 'x', e: 30 }));
  await step(1, 10000);
  s = await p.evaluate(() => App.pace.answer('t:4', true));
  check(s && Math.abs(s.t - 30) < 1 && s.rl === 1, `tải lại trang cộng tiếp: ${s && s.t} giây`);
  /* 5. làm bài thật trong buổi học: có mẫu l:... với dạng và thời gian dự kiến */
  await p.goto(BASE + '#/khoa-hoc/vstep-b1ft/buoi-1/phan-1'); await p.clock.runFor(500);
  for (let i = 0; i < 6; i++) {
    await p.clock.runFor(4000); await tap();
    const flip = p.locator('[data-flip]'); if (await flip.count()) { for (let j = 0; j < await flip.count(); j++) await flip.nth(j).click(); }
    /* buổi 1 mở đầu bằng trang nhiều câu: chọn đáp án đầu của từng câu */ await p.evaluate(() => { const n = document.querySelectorAll('.qt-pass .eq').length; for (let j = 0; j < n; j++) { const e = document.querySelectorAll('.qt-pass .eq')[j], o = e && e.querySelector('.opt:not([disabled])'); if (o) o.click(); } });
    const pk = p.locator('.qb > [data-pick], .opts:not(.qt-pass *) [data-pick]'); if (await pk.count()) await pk.first().click();
    const ck = p.locator('[data-act="check"]:not([disabled])'); if (await ck.count()) await ck.click();
    /* xong phần 1 có hộp chúc mừng, danh hiệu che nút: đóng lại như học viên */ await p.evaluate(() => { const d = document.querySelector('.dlg-back [data-dlg], .dlg-back button'); if (d) d.click(); }); await p.clock.runFor(400);
    const nx = p.locator('.fb-bar [data-act="next"], .foot [data-act="next"], [data-act="nextpart"]').last(); if (await nx.count()) await nx.click();
    /* nội dung buổi 1 lấy từ OLMS (22/12/2026): mở phần sau khi chưa đạt 90% thì app hỏi lại; học viên đã mua chọn mở luôn */
    await p.clock.runFor(300); const ok = p.locator('.dlg [data-dlg="1"]'); if (await ok.count()) await ok.click();
  }
  const L = await p.evaluate(() => App.store.get().pace.s.filter((x) => /^l:/.test(x.k)));
  check(L.length >= 2 && L.every((x) => x.kd && x.e > 0 && x.t > 0), `bài học ghi ${L.length} mẫu: ${L.map((x) => x.kd + ' ' + x.t + '/' + x.e + 's').join(', ')}`);
  check(L.slice(0, -1).some((x) => x.d != null), 'rời trang ghi thêm tổng thời gian ở trang (d)');
  /* 6. làm vội mà sai: 3/6 câu gần nhất → bé nhắc; không nhắc lại trong 15 phút */
  await p.evaluate(() => { const o = App.buddyEvent; window.__ev = []; App.buddyEvent = (k, d) => { window.__ev.push({ kind: k, data: d || {} }); App.buddyEventAt = 0; }; App.buddyEventAt = 0; }); /* bé vừa nói ở bước 5 (mở phần sau) thì pace.after chờ 3 giây: xóa mốc để đo đúng phần nhắc */
  const ev = await p.evaluate(() => {
    const P = App.store.get().pace; P.s = []; P.nudge = {}; const now = Date.now();
    for (let i = 0; i < 20; i++) P.s.push({ k: 'q:x:' + i, kd: 'q.detail', sk: 'reading', t: 40, e: 40, ok: true, at: now - 60000 });
    for (let i = 0; i < 2; i++) P.s.push({ k: 'q:y:' + i, kd: 'q.detail', sk: 'reading', t: 5, e: 40, ok: false, at: now - 1000 });
    __ev = [];
    const s = { k: 'q:y:9', kd: 'q.detail', sk: 'reading', t: 5, e: 40, ok: false, at: now }; P.s.push(s); App.pace.after(s);
    const a = __ev[0]; App.pace.after(s);
    return { a: a && a.kind, again: __ev.length > 1 };
  });
  check(ev.a === 'rush' && !ev.again, `làm vội mà sai: nhắc "${ev.a}", không lặp lại`);
  /* 7. chậm ở một dạng (đủ dữ liệu) → gợi ý; ít dữ liệu → không kết luận */
  const sl = await p.evaluate(() => {
    const P = App.store.get().pace; P.s = []; P.nudge = {}; const now = Date.now();
    for (let i = 0; i < 4; i++) P.s.push({ k: 'l:a:0:' + i, kd: 'l.match', sk: 'vocab', t: 90, e: 30, ok: false, at: now });
    const few = App.pace.stats().kinds.find((k) => k.kd === 'l.match').slow;
    for (let i = 0; i < 20; i++) P.s.push({ k: 'q:x:' + i, kd: 'q.detail', sk: 'reading', t: 30, e: 30, ok: true, at: now });
    const s = { k: 'l:a:0:9', kd: 'l.match', sk: 'vocab', t: 90, e: 30, ok: false, at: now }; P.s.push(s);
    __ev = []; App.pace.after(s); const a = __ev[0];
    return { few, kind: a && a.kind, t: a && a.data.t };
  });
  check(!sl.few && sl.kind === 'slowWrong' && sl.t === 'Nối cặp', `chậm ở dạng Nối cặp: ${JSON.stringify(sl)}`);
  /* 8. chỉnh lộ trình: 3 phần đo đủ, chậm 1,4 lần → buổi 45 phút thành khoảng 65 phút; trang Tiến độ có thẻ Nhịp học, không có số giây */
  const f = await p.evaluate(() => {
    const P = App.store.get().pace; P.s = P.s.filter((x) => !/^l:/.test(x.k)); const now = Date.now();
    App.VSTEP_SESSIONS[0].parts.slice(0, 3).forEach((part, pi) => { const eAll = part.pages.reduce((t, q) => t + App.pace.est.lesson(q), 0);
      part.pages.forEach((q, gi) => { const e = App.pace.est.lesson(q); P.s.push({ k: `l:${App.VSTEP_SESSIONS[0].id}:${pi}:${gi}`, kd: 'l.' + q.kind, sk: part.key, t: e, e, ok: true, at: now, d: Math.round(part.mins * 60 * 1.4 * e / eAll) }); }); });
    App.store.save(); return { factor: App.pace.factor(), mins: App.pace.mins(45) };
  });
  check(f.factor === 1.4 && f.mins === 65, `hệ số lộ trình ${f.factor}, buổi 45 phút → ${f.mins} phút`);
  await p.goto(BASE + '#/tien-do'); await p.clock.runFor(300);
  const card = await p.locator('.pc-card').innerText();
  /* thẻ so với số phút chuẩn một buổi của khóa đang học (A.sesMins), không ghi cứng 45 */
  const exp = await p.evaluate(() => App.pace.mins(App.sesMins(App.MAIN_COURSE)));
  check(/Nhịp học của bạn/.test(card) && card.includes(exp + ' phút') && !/giây/.test(card), 'Tiến độ: thẻ Nhịp học bằng lời, không có số giây');
  /* 9. trang quản trị */
  await p.goto(ORIGIN + 'admin.html#/toc-do-hoc'); await p.clock.runFor(400);
  const adm = await p.locator('#admin').innerText();
  check(/Câu học viên hay vấp/.test(adm) && /Bài đọc \/ nghe/.test(adm) && /Theo dạng câu/.test(adm) && !/Số liệu mẫu/.test(adm), 'quản trị: link cũ mở trang Câu học viên hay vấp, đủ số liệu thật thì không hiện số liệu mẫu');
  /* máy chưa có lượt đo: hiện số liệu mẫu có nhãn, không để trống */
  const p2 = await b.newPage(); p2.on('pageerror', (e) => errs.push(e.message)); await p2.addInitScript(() => { try { localStorage.setItem('itts-demo-off', '1'); } catch (e) { /* about:blank */ } });
  await p2.goto(ORIGIN + 'admin.html#/noi-dung-can-xem-lai'); await p2.waitForTimeout(600);
  const adm2 = await p2.locator('#admin').innerText();
  check(/Số liệu mẫu/.test(adm2) && /Sửa nội dung/.test(adm2) && /(?:Buổi|Bài học|Bài) \d+ · Phần/.test(adm2), 'quản trị: chưa có số liệu thì hiện số liệu mẫu có nhãn và link sửa');
  check(!errs.length, 'không lỗi JS ' + errs.join(' | '));
  await b.close(); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
})();
