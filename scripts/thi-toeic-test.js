/* Đề thi thử TOEIC (views/mock-sets.js, data/mock-toeic.js). Chạy: python3 -m http.server 8765 & node scripts/thi-toeic-test.js   (smoke-test.js tự gọi)
   Tiếng giả: mỗi đoạn "phát" 0,2 giây. Kiểm dữ liệu, số câu, tự phát câu kế, nghe một lần, chữ Part 1 và 2 không lộ, điểm ước lượng, Sổ câu sai, trang soạn. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs'), path = require('path');
const BASE = process.env.BASE || 'http://localhost:8765/', ID = 'mock-toeic-1'; let bad = 0;
const ok = (c, m, x) => { if (!c) { bad++; console.log('LỖI: ' + m + (x !== undefined ? ' ' + JSON.stringify(x) : '')); } };
(async () => {
  const b = await chromium.launch(), errs = [];
  /* Đề TOEIC đang tạm khóa (RULES.deTam, anh 28/12/2026): mở khóa trong bài kiểm, để lúc bật lại là chạy được ngay */
  const mo = async (p) => { await p.route(/\/dist\/hv-\d+\.js/, async (r) => { const x = await r.fetch(), s = await x.text(); await r.fulfill({ response: x, body: s.replace(/deTam: ?(["'])TOEIC\1/, 'deTam: ""') }); }); return p; };
  for (const [w, h] of [[1280, 850], [390, 844]]) {
    const p = await mo(await b.newPage({ viewport: { width: w, height: h } })), N = w + 'px '; p.on('pageerror', (e) => errs.push(e.message));
    await p.addInitScript(() => { try { sessionStorage.setItem('itts-tour-off', '1'); } catch (e) { /* bỏ qua */ } window.__p = []; window.Audio = class { constructor(s) { this.src = s; } play() { window.__p.push(this.src.split('/').pop()); setTimeout(() => this.onended && this.onended(), 200); return Promise.resolve(); } pause() {} }; });
    await p.goto(BASE + 'index.html'); await p.waitForFunction(() => window.App && App.MOCKS && App.url); await p.evaluate((k) => localStorage.removeItem('itts-mock-' + k), ID);
    if (w > 1000) {
      const D = await p.evaluate((id) => { const T = App.MOCKS.find((x) => x.id === id), o = { n: [], bad: [], f: [] }; T.secs.forEach((S) => S.parts.forEach((P) => { let n = 0; P.sets.forEach((s, i) => { if (s.audio) o.f.push(s.audio); if (s.audio && !s.tr) o.bad.push(P.title + ' bộ ' + (i + 1) + ' thiếu lời thoại'); if (s.pic && !App.art[s.pic]) o.bad.push('không có tranh ' + s.pic); s.qs.forEach((q) => { n++; if (!(q[2] >= 0 && q[2] < q[1].length) || !q[3] || new Set(q[1]).size !== q[1].length) o.bad.push(P.title + ': ' + q[0]); }); }); o.n.push(n); })); return o; }, ID);
      ok(D.n.join() === '6,25,39,30,30,16,54', 'đủ 7 phần, 200 câu', D.n); ok(!D.bad.length, 'dữ liệu từng câu', D.bad.slice(0, 5)); const lost = D.f.filter((f) => /^assets\//.test(f) && !fs.existsSync(path.join(__dirname, '..', f))); ok(!lost.length, 'đủ file nghe', lost);
    }
    await p.evaluate((id) => { App.loc.hash = App.url.mock(id); }, ID); await p.waitForSelector('[data-act=start]'); await p.click('[data-act=start]'); await p.waitForSelector('[data-play]');
    ok(!/He is carrying a box/.test(await p.textContent('.a2-sec')), N + 'Part 1: đang thi không hiện chữ của phương án');
    await p.click('[data-play]'); await p.waitForSelector('[data-tsact=now]'); ok(await p.locator('[data-play]').first().isDisabled(), N + 'mỗi đoạn chỉ nghe một lần');
    for (let i = 0; i < 6; i++) { await p.click('[data-tsact=now]'); await p.waitForTimeout(100); await p.waitForSelector('[data-tsact=now]'); }
    const L = await p.evaluate(() => [window.__p.join(), document.querySelector('.mk-tabs [aria-pressed=true]').textContent]); ok(/p1-06.mp3,p2-01.mp3$/.test(L[0]) && /Part 2/.test(L[1]), N + 'tự phát câu kế, hết Part 1 thì sang Part 2', L);
    await p.click('[data-tsact=hold]'); ok(!(await p.$('[data-tsact]')), N + 'Tạm dừng: thôi đếm'); const y = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(y <= 1, N + 'không tràn ngang', y);
    const right = async (sec, miss) => { /* làm đúng mọi câu của phần, trừ miss câu cuối */ await p.evaluate(([id, sec, miss]) => { const k = 'itts-mock-' + id, D = JSON.parse(localStorage.getItem(k)); window.__want = { sec, miss }; localStorage.setItem(k, JSON.stringify(D)); }, [ID, sec, miss]);
      const tabs = await p.locator('.mk-tabs [data-tab]').count(); for (let t = 0; t < tabs; t++) { await p.locator(`.mk-tabs [data-tab="${t}"]`).evaluate((e) => e.click()); const T = await p.evaluate(([id, sec, t]) => { const S = App.MOCKS.find((x) => x.id === id).secs[sec], P = S.parts[t]; return P.sets.flatMap((s) => s.qs.map((q) => ({ o: P.fixed ? null : q[1][q[2]], a: q[2] }))); }, [ID, sec, t]);
        const ns = await p.evaluate(() => [...new Set([...document.querySelectorAll('[data-a]')].map((x) => +x.dataset.a.split(':')[0]))]); if (ns.length !== T.length) { ok(false, N + 'số câu trên màn', [ns.length, T.length]); return; }
        for (let i = 0; i < T.length; i++) { if (t === tabs - 1 && i >= T.length - miss) break; await p.evaluate(([n, q]) => { const B = [...document.querySelectorAll(`[data-a^="${n}:"]`)]; (q.o == null ? B[q.a] : B.find((x) => x.querySelector('span:last-child').textContent === q.o)).click(); }, [ns[i], T[i]]); } } };
    const submit = async () => { for (let i = 0; i < 2; i++) { const s = await p.$('[data-act=submitsec]'); if (s) await s.click(); await p.waitForTimeout(150); { const c = p.locator('.dlg-dam button', { hasText: 'Nộp luôn' }); if (await c.count()) await c.click(); } await p.waitForTimeout(150); const g = await p.evaluate(() => document.querySelector('.mk-tabs')?.textContent || ''); if (/Part 5|Xem lại/.test(g) && i === 0) break; } };
    if (w > 1000) await right(0, 0); await submit(); ok(/Part 5/.test(await p.textContent('.mk-tabs')) && await p.locator('.mk-ghim #nq101').count() === 1, N + 'phần Đọc đánh số từ 101');
    if (w > 1000) { await right(1, 10); /* 10 câu cuối: chọn sai 3, bỏ trống 7 */ await p.evaluate((id) => { const P = App.MOCKS.find((x) => x.id === id).secs[1].parts, T = P[P.length - 1].sets.flatMap((s) => s.qs); const ns = [...new Set([...document.querySelectorAll('[data-a]')].map((x) => +x.dataset.a.split(':')[0]))]; for (let i = T.length - 3; i < T.length; i++) [...document.querySelectorAll(`[data-a^="${ns[i]}:"]`)].find((x) => x.querySelector('span:last-child').textContent !== T[i][1][T[i][2]]).click(); }, ID); } await p.waitForTimeout(100); for (let i = 0; i < 2 && !(await p.$('.mk-res')); i++) { await p.click('[data-act=submitsec]'); await p.waitForTimeout(150); { const c = p.locator('.dlg-dam button', { hasText: 'Nộp luôn' }); if (await c.count()) await c.click(); } await p.waitForTimeout(250); }
    const R = await p.evaluate(() => [document.querySelector('.ts-score b').textContent, document.querySelector('.rl-score .big').textContent]);
    if (w > 1000) { ok(R[1] === '190/200' && R[0] === '910 – 960', 'làm đúng 190 câu: điểm ước lượng', R); ok(/He is carrying a box/.test(await p.textContent('.mk-res')), 'nộp bài rồi mới hiện chữ phương án Part 1');
      ok(await p.evaluate((id) => App.wbook.count('m', id), ID) === 3, 'chỉ câu chọn sai vào Sổ câu sai, câu bỏ trống thì không'); await p.goto(BASE + 'index.html#/thi-thu'); }
    else ok(/^10 /.test(R[0]), N + 'bỏ trống hết: điểm thấp nhất', R);
    await p.close();
  }
  { /* Đang nghe mà tải lại trang: không mất lượt nghe, bấm là nghe tiếp từ chỗ dừng */
    const q = await mo(await b.newPage({ viewport: { width: 390, height: 844 } })); q.on('pageerror', (e) => errs.push('ngắt: ' + e.message));
    await q.addInitScript(() => { try { sessionStorage.setItem('itts-tour-off', '1'); } catch (e) { /* bỏ qua */ } window.Audio = class { constructor(s) { this.src = s; this.currentTime = 0; window.__a = this; } play() { return Promise.resolve(); } pause() {} }; });
    await q.goto(BASE + 'index.html'); await q.waitForFunction(() => window.App && App.MOCKS && App.url); await q.evaluate((id) => { localStorage.removeItem('itts-mock-' + id); App.loc.hash = App.url.mock(id); }, ID);
    await q.waitForSelector('[data-act=start]'); await q.click('[data-act=start]'); await q.click('[data-play]'); await q.evaluate(() => { __a.currentTime = 7; __a.ontimeupdate(); }); await q.reload(); await q.waitForSelector('[data-play]');
    ok(/bị ngắt/.test(await q.textContent('.audio')) && await q.locator('[data-play]').first().isEnabled(), 'tải lại giữa bài nghe: được nghe tiếp'); await q.locator('[data-play]').first().click(); ok(await q.evaluate(() => __a.currentTime) === 7, 'nghe tiếp đúng chỗ dừng');
    await q.evaluate(() => __a.onended()); await q.waitForTimeout(150); ok(await q.locator('[data-play]').first().isDisabled(), 'nghe hết rồi thì thôi'); await q.reload(); await q.waitForSelector('[data-play]'); ok(await q.locator('[data-play]').first().isDisabled(), 'nghe hết rồi tải lại: không được nghe thêm');
    await q.click('[data-act=submitsec]'); await q.waitForSelector('.dlg-dam'); ok(/Còn 100 câu chưa làm/.test(await q.textContent('.dlg-dam')), 'nộp khi còn trống: báo số câu chưa làm'); await q.close();
  }
  const p = await mo(await b.newPage({ viewport: { width: 1400, height: 900 } })); p.on('pageerror', (e) => errs.push('admin: ' + e.message)); await p.goto(BASE + 'admin.html'); await p.waitForFunction(() => window.App && App.MOCKS);
  const i = await p.evaluate((id) => App.MOCKS.findIndex((x) => x.id === id), ID); await p.evaluate((i) => { App.loc.hash = '#/soan/thi-thu/' + i + '/0/2/10'; }, i); await p.waitForTimeout(1500);
  const H = await p.evaluate(() => document.body.innerText); ok(/Đề TOEIC/.test(H) && /Các bộ câu/.test(H) && /Lời thoại/.test(H) && /Bộ 11/.test(H), 'trang soạn: mở đúng bộ câu, đủ ô');
  await b.close(); ok(!errs.length, 'không lỗi JS', errs.slice(0, 3)); console.log(bad ? bad + ' lỗi' : 'thi-toeic-test: all passed'); process.exit(bad ? 1 : 0);
})();
