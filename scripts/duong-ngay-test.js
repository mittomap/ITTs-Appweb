/* Đường các ngày ở Lộ trình (next/man/lo-trinh/DuongNgay.tsx, docs/10 mục 76): 11 tình trạng học viên x 5 cỡ màn.
   Kiểm: số nút đúng bằng số ngày học, ngày tăng dần không sót không trùng, số thứ tự nối tiếp ngày đã học, khúc theo đúng chặng có bài, cờ chỉ cắm khi học hết chặng,
   nút kề nhau nằm cạnh nhau (đường liền), nhãn không đè nhau, không tràn, rê chuột hoặc chạm hiện đúng việc của ngày.
   Chạy: python3 scripts/may-chu.py & node scripts/duong-ngay-test.js   (~40 giây; ANH=/tmp/dn chụp từng ca; CA="tên ca" chạy một ca; smoke-test.js tự gọi). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH;
const V = ['vstep-a2', 'vstep-b1', 'vstep-b2'], P = ['aptis-a2', 'aptis-b1', 'aptis-b2'];
/* c: chặng bắt đầu, dich: mục tiêu, con: còn mấy ngày tới ngày thi, n: số bài đã xong, qua: số ngày đã học. khuc: các khúc mong đợi, co: các cờ mong đợi, nghi: hôm nay là ngày nghỉ */
const CA = {
  'mới mua, ba chặng, thi xa': { c: 'vstep-a2', dich: 'B2', con: 420, mins: 120, khuc: ['vstep-a2', 'vstep-b1', 'vstep-b2', '*'], co: 3 },
  'đang học, hai chặng': { c: 'vstep-b1', dich: 'B2', con: 260, mins: 120, n: 9, qua: 23, khuc: ['vstep-b1', 'vstep-b2', '*'], co: 2 },
  'học lâu rồi': { c: 'vstep-b1', dich: 'B1', con: 90, mins: 120, n: 28, qua: 88, khuc: ['vstep-b1', '*'], co: 1 },
  'một chặng APTIS': { c: 'aptis-b1', dich: 'B1', con: 150, mins: 90, n: 2, qua: 4, khuc: ['aptis-b1', 'on'], co: 1 },
  'không kịp ngày thi': { c: 'vstep-b1', dich: 'B2', con: 40, mins: 30, n: 3, qua: 6, khuc: ['vstep-b1', 'on'], co: 0 },
  'hôm nay nghỉ': { c: 'vstep-b1', dich: 'B1', con: 200, mins: 90, nghi: 1, khuc: ['vstep-b1', '*'], co: 1 },
  'học hết bài, chỉ còn thi thử': { c: 'vstep-b1', dich: 'B1', con: 30, mins: 120, het: 1, co1: 1, qua: 60, khuc: ['*'], co: 0 },
  'mai thi': { c: 'vstep-b1', dich: 'B1', con: 1, mins: 60, n: 30, qua: 40, khuc: ['vstep-b1'], co: 0 },
  'học ba ngày một tuần': { c: 'aptis-a2', dich: 'B1', con: 330, mins: 120, wd: 3, khuc: ['aptis-a2', 'aptis-b1', '*'], co: 2 },
  'hôm nay chưa có bài': { c: 'aptis-a2', dich: 'A2', con: 25, mins: 90, het: 1, co1: 1, khuc: ['on'], co: 0, chuaXong: 1 },
  'bé Cam': { c: 'aptis-a2', dich: 'A2', con: 120, mins: 90, be: 'cam', qua: 1, n: 1, khuc: ['aptis-a2', 'on'], co: 1 }
};
let loi = 0, dem = 0; const co = (ok, t, x) => { dem++; if (!ok) { loi++; console.log('FAIL ' + t, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
(async () => {
  const b = await chromium.launch(), Q = [];
  for (const k of Object.keys(CA)) if (!process.env.CA || process.env.CA === k) for (const [w, h] of [[1440, 900], [1024, 768], [800, 1000], [390, 844], [360, 640]]) Q.push([k, w, h]);
  const lam = async () => { for (let x; (x = Q.shift());) {
    const [k, w, h] = x, C = CA[k], T = (t) => `${k} ${w}px: ${t}`, dt = w < 700, c = await b.newContext({ viewport: { width: w, height: h }, isMobile: dt, hasTouch: dt, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(); p.on('pageerror', (e) => co(false, T('lỗi JS ' + e.message)));
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B); await p.waitForFunction(() => window.App && App.curView);
    await p.evaluate(([C, H]) => {
      const A = App, D = 864e5, ex = C.c.split('-')[0].toUpperCase(), key = (n) => A.dayKey(new Date(Date.now() + n * D)), S = A.sessionsOf(C.c), lessons = {}, activity = {}, dow = new Date().getDay();
      (C.het ? S : S.slice(0, C.n || 0)).forEach((s) => { lessons[s.id] = { done: true, did: Date.now() - D }; });
      for (let i = 1; i <= (C.qua || 0); i++) activity[key(-i)] = 1;
      const wd = C.nghi ? [0, 1, 2, 3, 4, 5, 6].filter((d) => d !== dow) : C.wd ? [dow, (dow + 2) % 7, (dow + 4) % 7].sort() : [0, 1, 2, 3, 4, 5, 6];
      localStorage.clear(); sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-tour-off', '1');
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ buddy: C.be || 'dau', ownedCourses: H, course: C.c, gExam: ex, gExPick: 1, lessons, activity, plan: { mins: C.mins, wd },
        profile: { name: 'Lan', examDate: key(C.con), starts: { [ex]: C.c }, targets: { [ex]: C.dich }, ['target:' + ex]: C.dich, target: C.dich },
        account: { items: [{ name: 'Gói', cid: H[0], kind: 'Khóa học', at: Date.now() - 100 * D, months: 24, price: 1, paid: 1, bundle: ex }] } }));
    }, [C, C.co1 ? [C.c] : C.c.startsWith('v') ? V : P]);
    await p.goto('about:blank'); await p.goto(B); await p.waitForFunction(() => window.App && App.curView); await p.evaluate(([ex, dich]) => { App.setProfile('target:' + ex, dich); App.store.save(); location.hash = '#/lo-trinh'; }, [C.c.split('-')[0].toUpperCase(), C.dich]);
    await p.waitForSelector('.nd', { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(500);
    for (let i = 0; i < 5 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(300); }
    if (ANH) { fs.mkdirSync(ANH, { recursive: true }); const e = await p.$('.nd-the'); if (e) await e.screenshot({ path: `${ANH}/${k.replace(/[ ,]+/g, '-')}-${w}.png` }); }
    const cuoi = await p.evaluate(() => !!document.querySelector('.nd-cuoi') || !!document.querySelector('.nd-o.dich'));
    /* khung hẹp (kể cả máy tính bảng 800px còn cột menu) thì các chặng gập lại */ for (let i = 0; i < 6 && await p.$('.nd-mo[aria-expanded=false]'); i++) { const m = await p.$('.nd-mo[aria-expanded=false]'), t0 = Date.now(); await (dt ? m.tap() : m.click()); await p.waitForFunction((x) => x.getAttribute('aria-expanded') === 'true', m, { timeout: 5000 }).catch(() => co(false, T('bấm tên chặng phải mở ra'))); if (process.env.DO) console.log(k, w, 'mở', Date.now() - t0, 'ms'); await p.waitForTimeout(700); }
    const r = await p.evaluate(() => {
      const A = App, q = A.loTrinh.tongQuan(), the = document.querySelector('.nd-the'); if (!the) return null;
      const nay = A.loTrinh.P().wd.includes(new Date().getDay()) ? 1 : 0, F = q.duong.khuc.flatMap((k) => k.ngay), D = F.map((o) => A.dayKey(o.d));
      const nut = [...the.querySelectorAll('.nd-o')].filter((e) => !e.classList.contains('dich') && !/Đã học/.test(e.querySelector('[data-rdh]').dataset.rdh)), so = nut.map((e) => +(e.querySelector('[data-rdh]').getAttribute('aria-label').match(/\d+/) || [])[0]);
      const R = (e) => e.getBoundingClientRect(), xa = [], de = [];
      the.querySelectorAll('.nd').forEach((o) => { const L = [...o.children]; L.forEach((e, i) => { const f = L[i + 1]; if (!f) return; const a = R(e), b = R(f), ngang = Math.abs(a.top - b.top) < 2 && Math.abs(Math.abs(a.left - b.left) - a.width) < 2, doc = Math.abs(a.left - b.left) < 2 && Math.abs(b.top - a.top - a.height) < 2; if (!ngang && !doc) xa.push(i); });
        /* hở ít nhất 3px: sát hơn thì đổi ngày, đổi máy là đè nhau */ const N = [...o.querySelectorAll('.nd-nh')]; N.forEach((a, i) => N.slice(i + 1).forEach((b) => { const x = R(a), y = R(b); if (x.left < y.right + 3 && y.left < x.right + 3 && x.top < y.bottom - 1 && y.top < x.bottom - 1) de.push(a.textContent + '|' + b.textContent); })); });
      const kh = R(the), tran = [...the.querySelectorAll('.nd-nh,.nd-o>*')].filter((e) => R(e).left < kh.left || R(e).right > kh.right).map((e) => e.textContent);
      return { con: q.ngay.length + nay, F: F.length, D, nut: nut.length, so, xa, de, tran, qua: q.duong.qua.length, khuc: q.duong.khuc.map((k) => k.ma), co: the.querySelectorAll('.nd-o.co').length, dich: the.querySelectorAll('.nd-o.dich').length, over: q.sesOver, thieu: (the.querySelector('.nd-thieu') || {}).textContent || '', xong: the.querySelectorAll('.nay.xong').length, chu: the.innerText.slice(0, 200), homNay: the.querySelectorAll('[aria-current=step]').length, nay, ngang: document.documentElement.scrollWidth > innerWidth + 1, exam: A.store.get().profile.examDate };
    });
    if (!r) { co(false, T('không thấy đường')); await c.close(); continue; }
    co(r.nut === r.con && r.F === r.con, T('số nút bằng số ngày học'), [r.nut, r.con]); co(r.chu.includes(`Còn ${r.con} ngày học`), T('dòng tiêu đề ghi đúng số ngày'), r.chu);
    co(r.D.every((d, i) => !i || d > r.D[i - 1]) && r.D[r.D.length - 1] < r.exam, T('ngày tăng dần, trước ngày thi'));
    co(r.qua === (C.qua || 0) && r.so.every((s, i) => s === r.qua + i + 1), T('số thứ tự nối tiếp ngày đã học'), r.so.slice(0, 5));
    const mong = C.khuc.filter((x) => x !== '*'); co(mong.every((m, i) => r.khuc[i] === m) && r.khuc.slice(mong.length).every((m) => ['de', 'thi', 'on'].includes(m)) && (C.khuc.includes('*') || r.khuc.length === mong.length), T('khúc đúng chặng'), r.khuc);
    co(r.co === C.co, T('cờ cuối chặng'), [r.co, C.co, r.over]); co(r.dich === 1 && r.homNay === r.nay, T('có ngày thi, một nút hôm nay'), [r.dich, r.homNay]);
    co(!!r.thieu === r.over > 0, T('còn bài chưa kịp thì phải nói'), [r.thieu, r.over]); if (C.chuaXong) co(!r.xong, T('chưa làm gì thì hôm nay không có dấu xong')); if (dt) co(cuoi, T('điện thoại luôn thấy ngày thi khi khúc cuối đang gập'));
    co(!r.xa.length, T('đường liền'), r.xa); co(!r.de.length, T('nhãn đè nhau'), r.de.slice(0, 5)); co(!r.tran.length && !r.ngang, T('tràn khung'), r.tran.slice(0, 5));
    /* Rê chuột, chạm: khung đúng ngày, đúng việc */
    const N = p.locator('.nd-the .nd-o:not(.dich):not(.xong) > [data-rdh]'), n = await N.count();
    for (const i of [...new Set([0, Math.floor(n / 2), n - 1])]) { const e = N.nth(i); if (!n) break; await e.scrollIntoViewIfNeeded(); await p.evaluate(() => { const v = document.querySelectorAll('.nd-the .nd-o:not(.dich):not(.xong) > [data-rdh]'); return v.length; }); await p.waitForTimeout(150); await p.mouse.move(2, 2);
      await e.evaluate((x) => x.scrollIntoView({ block: 'center' })); await p.waitForTimeout(200); if (dt) await e.tap(); else await e.hover(); await p.waitForTimeout(150);
      const z = await e.evaluate((x) => { const n = +x.getAttribute('aria-label').match(/\d+/)[0], q = App.loTrinh.tongQuan().duong, F = q.khuc.flatMap((k) => k.ngay), o = F[n - q.qua.length - 1], t = document.querySelector('.rd-tip'), R = t && t.getBoundingClientRect(); return { chu: t ? t.innerText : '', viec: o.L.map((v) => v.title), ngay: App.loTrinh.ngan(o.d), trong: !!R && R.left >= 0 && R.right <= innerWidth + 1 && R.top >= 0, hash: App.loc.hash }; });
      co(z.chu.includes(z.ngay) && z.viec.every((v) => z.chu.includes(v)) && z.trong && z.hash === '#/lo-trinh', T('khung chi tiết ngày thứ ' + (i + 1)), z);
      if (ANH && i === Math.floor(n / 2)) await p.screenshot({ path: `${ANH}/khung-${k.replace(/[ ,]+/g, '-')}-${w}.png` }); await p.mouse.move(2, 2); if (dt) await p.keyboard.press('Escape'); }
    if (!dt) { await N.first().evaluate((x) => x.scrollIntoView({ block: 'center', behavior: 'instant' })); await p.waitForTimeout(250); await N.first().focus(); await p.waitForTimeout(100); await p.keyboard.press('ArrowRight'); const f = await p.evaluate(() => [document.activeElement.getAttribute('aria-label') || '', !!document.querySelector('.rd-tip')]); if (n > 2) co(/^Ngày \d+/.test(f[0]) && f[1], T('phím mũi tên'), f); }
    await c.close();
  } };
  await Promise.all([lam(), lam(), lam(), lam()]); await b.close(); console.log(`${dem - loi} ok, ${loi} fail`); process.exit(loi ? 1 : 0);
})();
