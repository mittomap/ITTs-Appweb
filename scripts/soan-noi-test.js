/* Kiểm chỗ soạn bài trước khi nói (src/js/soan-noi.js) và link câu mẫu #/cau-mau. ~25 giây.
   python3 scripts/may-chu.py &  node scripts/soan-noi-test.js     (smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js');
const BASE = process.env.BASE || 'http://localhost:8765/';
let fail = 0; const ok = (c, n, x) => { if (!c) fail++; console.log((c ? 'ok   ' : 'FAIL ') + n + (c || x === undefined ? '' : '  ·  ' + JSON.stringify(x))); };
const TXT = 'I think technology has made our daily lives better because we can talk to our family every day and learn new things online. For example, my sister studies English with an app every night and she speaks much better now than she did last year.';
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const open = async (w, h, who, mic) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, permissions: mic ? ['microphone'] : [] }), p = await c.newPage(), errs = [];
    p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.accept()); await p.route(/script\.google|olms\./, (r) => r.abort());
    await p.addInitScript(([who, mic]) => { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', who); sessionStorage.setItem('itts-tour-off', '1'); if (!mic) Object.defineProperty(navigator, 'mediaDevices', { value: undefined }); }, [who, mic]);
    return [p, errs, c];
  };
  const run = async (w, h) => {
    const N = w + 'px ', [p, errs, c] = await open(w, h, '', true);
    /* Khách mở link câu mẫu */
    await p.goto(BASE + 'index.html#/cau-mau'); await p.waitForSelector('.sn-row');
    ok(/Bước 1\/6/.test(await p.textContent('.quiz')), N + 'link câu mẫu mở đúng câu VSTEP Nói Phần 3, không cần đăng nhập');
    ok(await p.isDisabled('[data-act=check]'), N + 'chưa viết, chưa nói thì chưa xem được bài mẫu');
    await p.click('[data-sn=open]'); await p.click('[data-sn=hints]');
    ok((await p.inputValue('#sn-t')).includes('The topic I’d like to talk about'), N + 'chèn gợi ý vào bài soạn');
    ok(await p.isDisabled('[data-act=check]'), N + 'chỉ chèn gợi ý thì chưa tính là đã viết');
    await p.fill('#sn-t', TXT); ok(!(await p.isDisabled('[data-act=check]')), N + 'viết đủ thì xem được bài mẫu');
    await p.reload(); await p.waitForSelector('#sn-t'); ok((await p.inputValue('#sn-t')) === TXT, N + 'tải lại trang vẫn còn bài soạn');
    await p.click('[data-act=rec]'); await p.waitForTimeout(1300);
    ok((await p.textContent('.sn-read')).includes('my sister') && !(await p.$('#sn-t')), N + 'đang ghi âm vẫn thấy bài soạn');
    ok(await p.evaluate(() => { const a = document.querySelector('.sn-read').getBoundingClientRect(), c = document.querySelector('.rec').getBoundingClientRect(); return a.top > 50 && c.bottom <= innerHeight; }), N + 'đang nói: bài soạn và đồng hồ cùng nằm trong màn');
    await p.click('[data-sn=hide]'); ok(!(await p.$('.sn-read')), N + 'ẩn bài soạn để tự nói'); await p.click('[data-sn=hide]');
    await p.click('[data-act=rec]'); await p.waitForSelector('.rec audio'); await p.click('[data-act=check]');
    ok(await p.$('.sn-done') && /Bài mẫu/.test(await p.textContent('.fb-bar')), N + 'xong thì có bài mẫu và bài soạn để so');
    ok(await p.evaluate(() => App.loc.hash === '#/cau-mau' && document.documentElement.scrollWidth <= innerWidth), N + 'giữ link, không tràn ngang');
    /* Chỉ viết rồi nói sau */
    await p.reload(); await p.waitForSelector('#sn-t'); await p.click('[data-act=check]');
    ok(/chưa ghi âm/.test(await p.textContent('.fb-bar')), N + 'chỉ viết: nhắc còn chưa nói'); await p.click('[data-act=rec]'); await p.waitForTimeout(300);
    ok(/Xong! Bạn so với bài mẫu/.test(await p.textContent('.fb-bar')), N + 'chỉ viết: vẫn nói bổ sung được');
    ok(await p.evaluate(() => !App.store.get().lessons['vb2-8'] || !Object.keys(App.store.get().lessons['vb2-8'].parts || {}).length), N + 'câu mẫu không ghi vào tiến độ thật');
    ok(await p.evaluate(() => !App.store.get().xp && !Object.keys(App.store.get().activity).length), N + 'câu mẫu không cộng XP, không tính ngày học');
    await p.evaluate(() => { const x = document.createElement('button'); x.dataset.part = '1'; document.querySelector('.lesson').append(x); x.click(); }); await p.waitForTimeout(400);
    ok(!(await p.$('.quiz')) && /phan-2\/$/.test(p.url()), N + 'link câu mẫu: phần khác của buổi vẫn khóa', p.url());
    await p.evaluate(() => { location.hash = '#/khoa-hoc/vstep-b2/buoi-8/phan-11'; }); await p.waitForTimeout(300);
    ok(!(await p.$('.sn, .quiz')), N + 'link câu mẫu không mở khóa buổi thật'); ok(!errs.length, N + 'không lỗi JS', errs); await c.close();

    /* Học viên mẫu: Tả tranh, Luyện tập, đề Tổng hợp, máy không có micro */
    const [q, er2, c2] = await open(w, h, 'demo', false);
    await q.goto(BASE + 'index.html'); await q.waitForFunction(() => window.App && App.sessionsThen); await q.evaluate(() => new Promise((r) => App.sessionsThen(r)));
    await q.evaluate(() => { const st = App.store.get(); st.unlockAll = true; const S = App.sessionsOf('toeic-450')[1]; const pi = 4, gi = S.parts[pi].pages.findIndex((x) => x.kind === 'pic'); App.store.lesson(S.id).parts = { [pi]: { qi: gi, res: {}, hearts: 5, streak: 0, best: 0, xp: 0 } }; App.store.save(); location.hash = '#/khoa-hoc/toeic-450/buoi-2/phan-5'; });
    await q.waitForSelector('.qx-pics'); await q.click('[data-sn=open]'); await q.fill('#sn-t', TXT); ok(!(await q.isDisabled('[data-act=check]')), N + 'Tả tranh: soạn được, chỉ viết cũng xem được bài mẫu');
    await q.click('[data-qa=rrec]'); await q.waitForSelector('[data-qxclk]'); if (await q.$('#sn-t')) await q.click('[data-qa=rrec]');
    ok(await q.$('.sn-run .sn-read'), N + 'Tả tranh: đang nói vẫn thấy bài soạn');
    const sp = await q.evaluate(() => App.PRACTICE.find((t) => t.skill === 'speaking' && App.examOf(t) === 'VSTEP').id);
    const go = (pm) => q.evaluate(([id, pm]) => { App._skipGuard = true; location.hash = App.url.exam(id, pm); }, [sp, pm]);
    await go(true); await q.waitForSelector('[data-act=spk]'); await q.click('[data-sn=open]'); await q.fill('#sn-t', TXT); await q.click('[data-act=spk]');
    ok(await q.$('.sn-run .sn-read'), N + 'Luyện tập: soạn rồi nói'); await q.click('[data-act=snext]'); ok(await q.$('.sn-row') && !(await q.$('#sn-t')), N + 'Luyện tập: câu sau có ô soạn riêng');
    await go(false); await q.waitForFunction(() => !/khong-bam-gio/.test(App.loc.hash)); await q.waitForTimeout(400); await q.waitForSelector('[data-act=spk]'); ok(!(await q.$('.sn')), N + 'Luyện tập có Bộ đếm: không có chỗ soạn');
    ok(await q.evaluate(() => { App.RULES.spkDraft = false; App.reroute(); return true; }), ''); await go(true); await q.waitForSelector('[data-act=spk]'); ok(!(await q.$('.sn')), N + 'tắt trong admin thì ẩn hết');
    ok(!er2.length, N + 'không lỗi JS (học viên)', er2); await c2.close();
  };
  await Promise.all([run(1366, 860), run(390, 844)]).catch((e) => { fail++; console.log('FAIL', e.message); });
  await b.close(); console.log(fail ? fail + ' lỗi' : 'all passed'); process.exit(fail ? 1 : 0);
})();
