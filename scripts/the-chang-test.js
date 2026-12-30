/* Thẻ chặng ở Trang chủ (next/man/trang-chu/TheChang.tsx, docs/10 mục "Thẻ chặng ở Trang chủ"): 11 tình trạng học viên x 4 cỡ màn.
   Kiểm: đứng đúng bài, số bài và % khớp, có đích, mốc là bài kiểm tra có thật, chữ và ô không đè nhau, không tràn, nút chính dẫn đúng bài.
   Chạy: python3 scripts/may-chu.py & node scripts/the-chang-test.js   (~30 giây; ANH=/tmp/tc chụp từng ca; smoke-test.js tự gọi). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH, D = 864e5;
const V = ['vstep-a2', 'vstep-b1', 'vstep-b2'], P = ['aptis-a2', 'aptis-b1', 'aptis-b2'], H = V.concat(P);
/* c: chặng, n: số bài đã xong, dang: làm dở bài kế, ngay: mua cách đây mấy ngày. mong: bài đang đứng (0: đã tới đích), nhan: nhãn trên bài đó */
const CA = {
  'mới tinh': { c: 'aptis-a2', n: 0, ngay: 0, mong: 1, nhan: 'Bài tiếp theo' },
  'dở bài 1': { c: 'vstep-a2', n: 0, dang: 1, ngay: 2, mong: 1, nhan: 'Đang học' },
  'mốc ngay sau': { c: 'aptis-a2', n: 3, dang: 1, ngay: 20, mong: 4, nhan: 'Đang học' },
  'mốc ở xa': { c: 'vstep-b1', n: 5, dang: 1, ngay: 20, mong: 6, nhan: 'Đang học' },
  'tên bài dài': { c: 'vstep-b2', n: 23, ngay: 60, mong: 24, nhan: 'Bài tiếp theo' },
  'còn hai bài': { c: 'vstep-b1', n: 33, dang: 1, ngay: 90, mong: 34, nhan: 'Đang học' },
  'còn một bài': { c: 'vstep-b1', n: 34, ngay: 90, mong: 35, nhan: 'Bài tiếp theo' },
  'bài cuối': { c: 'aptis-a2', n: 35, dang: 1, ngay: 90, mong: 36, nhan: 'Đang học' },
  'cấp tốc 12 bài': { c: 'aptis-b1ct', n: 6, ngay: 9, mong: 7, nhan: 'Bài tiếp theo' },
  'học hết mọi chặng': { c: 'vstep-b2', het: 1, ngay: 90, mong: 0 },
  'hết hạn': { c: 'vstep-b1', n: 9, dang: 1, ngay: 240, mong: 10, nhan: 'Đang dừng' }
};
let loi = 0, dem = 0; const co = (ok, t) => { dem++; if (!ok) { loi++; console.log('LỖI ' + t); } };
(async () => {
  const b = await chromium.launch(), L = [];
  for (const k of Object.keys(CA)) for (const [w, h] of [[1440, 900], [1024, 768], [390, 844], [360, 640]]) L.push([k, w, h]);
  const lam = async () => { for (let x; (x = L.shift());) {
    const [k, w, h] = x, C = CA[k], T = (t) => `${k} ${w}px: ${t}`, c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700 }), p = await c.newPage(); p.on('pageerror', (e) => co(false, T('lỗi JS ' + e.message)));
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.waitForFunction(() => window.App && App.curView);
    await p.evaluate(([C, H, D]) => {
      const A = App, ex = C.c.split('-')[0].toUpperCase(), S = A.sessionsOf(C.c), xong = C.het ? A.COURSES.filter((q) => /VSTEP|APTIS/.test(q.exam)).flatMap((q) => A.sessionsOf(q.id)) : S.slice(0, C.n), lessons = {};
      xong.forEach((s) => { lessons[s.id] = { done: true, did: Date.now() }; });
      const s = S[C.n]; if (C.dang) lessons[s.id] = { part: 1, parts: { 0: { res: Object.fromEntries(s.parts[0].pages.map((_, i) => [i, 1])) } } };
      localStorage.clear(); sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-tour-off', '1');
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ buddy: 'dau', ownedCourses: H, course: C.c, gExam: ex, gExPick: 1, lessons, profile: { name: 'Lan', starts: Object.assign({ VSTEP: 'vstep-b1', APTIS: 'aptis-b1' }, { [ex]: C.c }), focus: { ex, at: Date.now() - 6e4 } }, account: { v2: 1, v3: 1, items: H.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - C.ngay * D, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 })) } }));
    }, [C, H, D]);
    await p.goto('about:blank'); await p.goto(B); await p.waitForSelector('.hz-c', { timeout: 15000 }).catch(() => {});
    if (ANH) { await p.waitForTimeout(700); for (let i = 0; i < 4 && await p.getByRole('button', { name: 'Tuyệt vời!' }).count(); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(400); } fs.mkdirSync(ANH, { recursive: true }); await p.locator('.hz-c').screenshot({ path: `${ANH}/${k.replace(/ /g, '-')}-${w}.png` }).catch(() => {}); }
    const r = await p.evaluate(() => {
      const e = document.querySelector('.hz-c'); if (!e) return null;
      const ol = [...e.querySelectorAll('ol')].filter((x) => x.offsetWidth), R = (x) => x.getBoundingClientRect(), K = R(e), li = ol.length ? [...ol[0].children] : [];
      /* ô: chấm bài; chữ: nhãn, thẻ nhỏ. Hai thứ của hai ô khác nhau không được đè nhau */
      const O = li.flatMap((l, i) => [...l.children].map((y) => ({ i, t: y.textContent, r: R(y) }))), de = [];
      O.forEach((a, i) => O.slice(i + 1).forEach((q) => { if (a.i !== q.i && Math.min(a.r.right, q.r.right) - Math.max(a.r.left, q.r.left) > 2 && Math.min(a.r.bottom, q.r.bottom) - Math.max(a.r.top, q.r.top) > 2) de.push(a.t + ' x ' + q.t); }));
      const nut = [...e.querySelectorAll('.hz-a .btn')], N = nut.map(R); O.forEach((a) => N.forEach((n, j) => { if (Math.min(a.r.right, n.right) - Math.max(a.r.left, n.left) > 0 && Math.min(a.r.bottom, n.bottom) - Math.max(a.r.top, n.top) > 0) de.push(a.t + ' x nút ' + nut[j].textContent); }));
      const cur = li.findIndex((l) => l.querySelector('.bg-ac.rounded-full')), moc = li.filter((l) => /^Mốc|Mốc \d/.test(l.textContent)).map((l) => +(l.textContent.match(/Bài\s(\d+)/) || [])[1]), c = App.findCourse(e.dataset.chang);
      const SO = li.slice(0, -1).map((l) => +(l.firstElementChild.getAttribute('aria-label') || (l.firstElementChild.dataset.rds && 'Bài ' + App.findSession(l.firstElementChild.dataset.rds).no) || '').replace(/^\D*(\d+).*/s, '$1'));
      return { nhay: SO.filter((x, i) => i && x - SO[i - 1] > 1).length, cham: [...e.querySelectorAll('[data-nhay]')].filter((x) => x.getClientRects().length).length, cuoi: SO[SO.length - 1], n: ol.length, de, ra: O.filter((a) => a.r.left < K.left - 1 || a.r.right > K.right + 1 || a.r.bottom > K.bottom + 1).map((a) => a.t), so: cur < 0 ? 0 : parseInt(li[cur].firstElementChild.textContent, 10), chu: cur < 0 ? '' : li[cur].innerText, moc: moc.map((x) => App.sessionsOf(c.id)[x - 1].title), dich: li.length ? li[li.length - 1].innerText : '', tien: e.querySelector('.hz-tien') ? e.querySelector('.hz-tien').innerText.replace(/\s+/g, ' ') : '', done: App.courseDoneN(c), tong: App.courseTotalN(c), chinh: nut[0].getAttribute('href'), day: N[0].bottom, cao: innerHeight, muc: App.stageRange(c), tran: document.documentElement.scrollWidth > innerWidth + 1, be: !!e.querySelector('.mascot'), logo: li.length ? li[li.length - 1].querySelectorAll('img[src$="favicon.png"]').length + 10 * li[li.length - 1].querySelectorAll('svg').length : -1 };
    });
    if (!r) { co(false, T('không có thẻ chặng')); await c.close(); continue; }
    co(r.n === 1, T('đúng một con đường hiện ra')); co(!r.de.length, T('chữ, ô đè nhau: ' + r.de.join(' | '))); co(!r.ra.length && !r.tran, T('tràn khỏi thẻ: ' + r.ra.join(' | ')));
    co(r.nhay === r.cham, T(`${r.nhay} đoạn nhảy bài mà có ${r.cham} dấu ba chấm`)); co(r.cuoi === r.tong, T(`trước đích là bài ${r.cuoi}, chặng có ${r.tong} bài`));
    co(r.so === C.mong, T(`đứng ở bài ${r.so}, mong ${C.mong}`)); if (C.nhan) co(r.chu.replace(/\s+/g, ' ').includes(C.nhan), T(`nhãn "${r.chu}", mong "${C.nhan}"`));
    co(r.dich.replace(/\s+/g, ' ').includes(r.muc.replace(/\s+/g, ' ')), T('đích ghi ' + r.dich)); co(r.logo === 1, T('đích phải là logo trung tâm, không phải lá cờ')); co(r.moc.every((t) => /test|mock|kiểm tra|thi thử|check/i.test(t)), T('mốc không phải bài kiểm tra: ' + r.moc.join(' | ')));
    const pt = Math.round(r.done / r.tong * 100); co(r.tien.includes(`${r.done}/${r.tong}`) && r.tien.includes(pt + '%'), T('tiến độ: ' + r.tien)); co(!r.be, T('thẻ không có hình bé'));
    if (C.mong && C.nhan !== 'Đang dừng') co(/bai-|buoi-/.test(r.chinh), T('nút chính dẫn tới ' + r.chinh)); co(r.day < r.cao - (w < 700 ? 60 : 0), T(`nút chính nằm ngoài màn đầu (${Math.round(r.day)}/${r.cao})`));
    await c.close();
  } };
  await Promise.all([1, 2, 3, 4].map(lam)); await b.close(); console.log(loi ? `the-chang-test: ${loi}/${dem} lỗi` : `the-chang-test: đạt hết (${dem} chỗ)`); process.exit(loi ? 1 : 0);
})();
