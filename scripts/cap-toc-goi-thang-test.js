/* VSTEP Cấp tốc là tự học theo gói tháng (Team academic chọn 29/12/2026): gói tháng VSTEP mở cả ba chặng Cấp tốc, trang khóa không còn chữ lớp, giáo viên, học phí riêng;
   người mua lớp cũ vẫn học được; bản lưu cũ của admin tự chuyển.
   Chạy: ./scripts/build.sh; python3 scripts/may-chu.py & node scripts/cap-toc-goi-thang-test.js   (~20 giây; ảnh: ANH=/thu/muc) */
const { chromium } = require('./chu-thuong.js'); const B = (process.env.BASE || 'http://localhost:8765/').replace(/index\.html$/, ''), ANH = process.env.ANH;
let bad = 0; const ok = (c, t, x) => { if (!c) bad++; console.log((c ? 'ok   ' : 'LỖI  ') + t + (!c && x !== undefined ? ' · ' + JSON.stringify(x).slice(0, 400) : '')); };
const goi = { name: 'Gói VSTEP 3 tháng', cid: 'vstep-b1', bundle: 'VSTEP', kind: 'Khóa học', at: Date.now() - 2 * 864e5, months: 3, price: 399000, paid: 399000 };
const lop = (cid) => ({ name: 'x', cid, kind: 'Khóa học', at: Date.now() - 3 * 864e5, months: 6, price: 1, paid: 1 });
const CU = { GOAL: { classes: [{ cid: 'vstep-b1ct', selfMin: 45, fee: 2990000 }, { cid: 'vstep-b2ct', selfMin: 60, fee: 3490000 }] }, _mv: { GOAL: 1 } };
(async () => {
  const b = await chromium.launch();
  const mo = async (w, items, h, nhap) => { const c = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message)); await c.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
    await c.addInitScript(([items, nhap]) => { if (localStorage.getItem('san')) return; localStorage.setItem('san', '1'); sessionStorage.setItem('itts-login', 'h1'); ['itts-tour-off', 'itts-sw'].forEach((k) => localStorage.setItem(k, '1')); if (nhap) localStorage.setItem('itts-admin-draft', JSON.stringify(nhap));
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'h1', name: 'Lan', user: 'lan', pass: 'x' }])); localStorage.setItem('itts-app-v1~uh1', JSON.stringify({ ownedCourses: items.map((x) => x.cid), course: items[0].cid, profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items } })); }, [items, nhap]);
    await p.goto(B + h); await p.waitForFunction(() => window.App && App.courseAccess && (document.querySelector('.card.quiz') || (document.getElementById('view') && document.getElementById('view').innerText.length > 80))); await p.waitForTimeout(400); return p; };
  const chu = (p) => p.evaluate(() => (document.getElementById('view') || document.body).innerText);
  await Promise.all([390, 1366].map(async (w) => { const N = w + 'px ';
    const p = await mo(w, [goi], 'khoa-hoc/vstep-b1ct/');
    const q = await p.evaluate(() => ['vstep-a2ct', 'vstep-b1ct', 'vstep-b2ct'].map((id) => [id, App.courseAccess(id), App.sessionOpen(id, App.sessionsOf(id)[1].id)])); ok(q.every((x) => x[1] === 'on' && x[2]), N + 'gói tháng VSTEP mở cả ba chặng Cấp tốc', q);
    for (const [id, n] of [['vstep-b1ct', 12], ['vstep-b2ct', 15]]) { await p.evaluate((x) => { App.loc.hash = '#/khoa-hoc/' + x; }, id); await p.waitForTimeout(600); const t = await chu(p);
      ok(!/giáo viên|OLMS|1-1|học phí|2\.990|3\.490|[Bb]uổi \d|\d buổi|lớp cấp tốc/i.test(t), N + id + ': không còn chữ lớp, giáo viên, học phí', (t.match(/.{0,40}(giáo viên|OLMS|1-1|học phí|2\.990|3\.490|[Bb]uổi \d|\d buổi|lớp cấp tốc).{0,40}/gi) || [])); ok(new RegExp(n + ' bài').test(t), N + id + ': ghi ' + n + ' bài', t.slice(0, 400));
      if (ANH) await p.screenshot({ path: `${ANH}/${id}-${w}.png`, fullPage: true }); }
    ok(!p.errs.length, N + 'không lỗi mã', p.errs); }));
  { const p = await mo(390, [goi], 'khoa-hoc/vstep-b2ct/buoi-2/'); const t = await chu(p); ok(!!(await p.$('.card.quiz')) && !/chưa có trong gói/.test(t), 'gói tháng: vào được Bài 2 B2 Cấp tốc', t.slice(0, 200)); }
  { const p = await mo(390, [lop('vstep-b1ct')], 'khoa-hoc/vstep-b1ct/', CU); const s = await p.evaluate(() => ({ ct: App.courseAccess('vstep-b1ct'), goc: App.courseAccess('vstep-b1'), nh: App.courseAccess('vstep-b1ft'), b2: App.courseAccess('vstep-b2ct'), lop: App.GOAL.classes.length }));
    ok(s.ct === 'on' && s.goc === 'on' && s.nh === 'on' && s.b2 !== 'on', 'người mua lớp cũ giữ nguyên quyền học', s); ok(s.lop === 0, 'bản lưu cũ của admin: hai lớp mặc định tự chuyển sang tự học', s); }
  { const xem = async (it) => { const p = await mo(390, it, 'khoa-hoc/'); return p.evaluate(() => App.goalLegs('VSTEP').L.map((c) => c.id).join()); }, r = await Promise.all([[lop('vstep-b1')], [lop('vstep-b1ct')], [goi]].map(xem));
    ok(r[0] === 'vstep-b1ft' && r[1].split(',').includes('vstep-b1ct') && r[2] === 'vstep-a2ft,vstep-b1ft,vstep-b2ft', 'chưa chọn tốc độ thì không tự đưa vào Cấp tốc, trừ người đã mua riêng Cấp tốc', r); }
  { const p = await mo(390, [goi], '', null); const r = await p.evaluate(() => { const A = App, c = Object.assign({}, A.findCourse('vstep-b1ct'), { mins: 120, way: 'được giáo viên chấm 6 bài Viết', short: 'Chữ tự viết' }); delete c.speed; delete c.hours;
      const o = A.contentFill('COURSES', [c], undefined, ['vstep-b1ct']).find((x) => x.id === 'vstep-b1ct'); return { sp: o.speed, m: o.mins, gv: /giáo viên/.test(o.way), giu: o.short, info: A.contentFill('COURSE_INFO', { 'vstep-b1ct': { booksHead: 'Tài liệu trung tâm + OLMS', who: 'x' } }, undefined, 1)['vstep-b1ct'].booksHead, lopMoi: A.contentFill('GOAL', Object.assign({}, A.GOAL, { classes: [{ cid: 'vstep-b1ct', selfMin: 45, fee: 0 }] }), undefined, 2).classes.length }; });
    ok(r.sp === 'rush' && r.m === 300 && !r.gv && r.giu === 'Chữ tự viết' && r.info === 'Bài học soạn theo' && r.lopMoi === 1, 'bản lưu cũ của khóa: lấy chữ mới, giữ chữ tự viết, lớp admin tự mở sau này vẫn giữ', r); }
  await b.close(); console.log(bad ? bad + ' LỖI' : 'ĐẠT'); process.exit(bad ? 1 : 0);
})();
