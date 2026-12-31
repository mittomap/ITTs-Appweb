/* Bấm vào bài nào thì mở đúng bài đó (anh báo 31/12/2026: bấm Bài 27 trên con đường ở Trang chủ, màn mở ra còn đứng ở Bài 1).
   Bấm thật từng nút trên con đường ở Trang chủ, so bài ghi trên nút với tên bài ở màn mở ra VÀ bài đang đứng ở cột trái; 18 chương trình VSTEP, APTIS (chặng x tốc độ), máy tính và điện thoại.
   Thêm: các đường bài ở Khóa học, trang khóa, Tiến độ, Lộ trình; người hết hạn, chưa mua; cột trái khi đổi phần sâu, Back, tải lại, học viên tự cuộn.
   Chạy: python3 scripts/may-chu.py & node scripts/dung-bai-test.js [mã khóa...]   (~1 phút; ANH=/tmp/db chụp cột trái; smoke-test.js tự gọi). Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH, D = 864e5, chi = process.argv.slice(2);
const KY = ['vstep', 'aptis'], KHOA = KY.flatMap((k) => ['a2', 'b1', 'b2'].flatMap((l) => ['', 'ft', 'ct'].map((t) => `${k}-${l}${t}`))).filter((c) => !chi.length || chi.includes(c));
let loi = 0, dem = 0; const co = (ok, t) => { dem++; if (!ok) { loi++; console.log('LỖI ' + t); } };
const MAN = { mt: [1440, 900], dt: [390, 844] };
/* n: số bài đã xong; quyen: on, het (hết hạn), chua (chưa mua) */
const vao = async (b, cid, kieu, quyen = 'on') => {
  const [w, h] = MAN[kieu], c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700, reducedMotion: 'reduce' }), p = await c.newPage(); p.setDefaultTimeout(15000);
  p.on('pageerror', (e) => co(false, `${cid} ${kieu}: lỗi JS ${e.message}`));
  await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B); await p.waitForFunction(() => window.App && App.curView);
  await p.evaluate(([cid, quyen, D]) => {
    const A = App, ex = cid.split('-')[0].toUpperCase(), S = A.sessionsOf(cid), lessons = {}, H = quyen === 'chua' ? [] : ['a2', 'b1', 'b2'].flatMap((l) => ['', 'ft', 'ct'].map((t) => ex.toLowerCase() + '-' + l + t));
    if (quyen !== 'chua') S.slice(0, 3).forEach((s) => { lessons[s.id] = { done: true, did: Date.now() }; });
    localStorage.clear(); sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
    localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ contentRev: 99, buddy: 'dau', ownedCourses: H, course: cid, gExam: ex, gExPick: 1, lessons, profile: { name: 'Lan', starts: { [ex]: cid }, focus: { ex, at: Date.now() - 6e4 } }, account: { v2: 1, v3: 1, items: H.map((x) => ({ name: x, cid: x, kind: 'Khóa học', at: Date.now() - (quyen === 'het' ? 240 : 20) * D, months: 6, bundle: ex, price: 1, paid: 1 })) } }));
  }, [cid, quyen, D]);
  await p.goto('about:blank'); await p.goto(B); await p.waitForFunction(() => window.App && App.curView && App.curView()); await p.waitForTimeout(300);
  return { c, p, toi: async (h, s) => { await p.evaluate((h) => { App._skipGuard = true; App.loc.hash = h; }, h); if (s) await p.waitForSelector(s, { state: 'attached' }); } };
};
/* Đứng ở đâu sau khi bấm: tên trang, địa chỉ, và bài thấy ở cột trái */
const dung = (p) => p.evaluate(() => {
  const q = (s) => document.querySelector(s), R = (e) => e.getBoundingClientRect(), t = q('.ses.here .ses-h'), ph = q('.ses.here [aria-current=page]'), chang = q('.stg.on>.stg-h'), o = q('.l-panel'), hien = !!o && !!o.getClientRects().length;
  const thay = (e) => { if (!e || !hien) return null; const r = R(e), x = document.elementFromPoint(r.left + r.width / 2, r.top + Math.min(20, r.height / 2)); return !!x && e.contains(x); };
  return { hash: App.loc.hash, ten: document.title, khoa: !!q('.les-lock'), chu: (q('main') || document.body).innerText.replace(/\s+/g, ' ').slice(0, 160), hien, cotNo: t ? +(t.innerText.match(/\d+(?=\s*(ĐANG|$|\n))/i) || [])[0] || t.innerText : null, tenThay: thay(t), phanThay: thay(ph), duoiChang: t && chang ? Math.round(R(t).top - R(chang).bottom) : null, y: Math.round(scrollY) };
});
const lay = (p, i) => p.evaluate((i) => { const o = [...document.querySelectorAll('.hz-c ol')].find((x) => x.getClientRects().length), L = o ? [...o.querySelectorAll('[data-rds]')] : []; if (i == null) return L.length; const a = L[i]; a.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = a.getBoundingClientRect(), s = App.findSession(a.dataset.rds); return { nhan: a.getAttribute('aria-label') || '', no: s.no, title: s.title, cid: App.courseOfSession(s.id), a: a.tagName === 'A', x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, i);
const cho = (p, no) => p.waitForFunction((no) => new RegExp('/buoi-' + no + '(/|$)').test(App.loc.hash) && document.querySelector('.lesson .l-panel,.les-lock'), no, { timeout: 5000 }).then(() => p.waitForTimeout(80), () => 0);
const soi = (T, m, z, kieu, quyen) => {
  co(new RegExp(`^#/khoa-hoc/${m.cid}/buoi-${m.no}(/|$)`).test(z.hash), T + ` mở ${z.hash}`); co(z.ten.includes(`Bài ${m.no} `) && z.ten.includes(m.title.slice(0, 20)), T + ` tên trang: ${z.ten}`);
  if (quyen !== 'on') co(z.khoa ? /hết hạn|chưa|mở/i.test(z.chu) : m.no <= 1, T + ' bài chưa mở phải nói vì sao: ' + z.chu);
  else if (kieu === 'mt') { co(z.cotNo === m.no, T + ` cột trái ghi đang học ở bài ${z.cotNo}`); co(z.tenThay && z.phanThay, T + ' cột trái không thấy bài, phần đang mở'); co(z.duoiChang >= 0 && z.duoiChang <= 16, T + ` tên bài cách tên chặng ${z.duoiChang}px, phải nằm ngay dưới`); }
};
const duong = async (b, cid, kieu, quyen) => {
  const { c, p, toi } = await vao(b, cid, kieu, quyen), T0 = `${cid} ${kieu}${quyen && quyen !== 'on' ? ' ' + quyen : ''}`; await p.waitForSelector('.hz-c', { timeout: 8000 }).catch(() => {}); const n = await lay(p); co(n > 1, T0 + ': Trang chủ không có con đường');
  for (let i = 0; i < n; i++) {
    if (i) await toi('#/', '.hz-c'); await p.waitForTimeout(60); const m = await lay(p, i), T = `${T0}: bấm "${m.nhan.slice(0, 40)}"`; co(m.a && m.nhan.startsWith(`Bài ${m.no} · ${m.title}`), T + ' nút không có link hay ghi sai bài');
    if (kieu === 'mt') await p.mouse.click(m.x, m.y);
    else { await p.waitForTimeout(80); await p.touchscreen.tap(m.x, m.y); const g = p.locator('.rd-tip .btn'); await g.waitFor({ timeout: 2000 }).catch(() => co(false, T + ' chạm lần đầu không hiện khung')); co((await p.locator('.rd-tip').innerText().catch(() => '')).includes(m.title), T + ' khung ghi bài khác'); await g.tap({ timeout: 2000 }).catch(() => co(false, T + ' nút trong khung không bấm được')); }
    await cho(p, m.no); soi(T, m, await dung(p), kieu, quyen || 'on');
  }
  await c.close();
};
/* Các đường bài khác: nhãn, mã bài và link của từng ô phải là một bài; bấm thật ô đầu và ô cuối */
const khac = async (b, cid) => {
  const { c, p, toi } = await vao(b, cid, 'mt'), ex = cid.split('-')[0];
  for (const [ten, h] of [['Khóa học', '#/khoa-hoc'], ['trang khóa', '#/khoa-hoc/' + cid], ['Tiến độ', '#/tien-do']]) {
    /* trang khóa: danh sách bài ở cột phải (a.ck-b), chỉ bài đã mở mới là link */
    const ds = ten === 'trang khóa', sel = ds ? '.ck-ds a.ck-b' : 'a[data-rds]';
    const L = async () => { await toi(h, sel).catch(() => {}); await p.waitForTimeout(250); return p.$$eval(sel, (A, cid) => A.map((a) => { const hr = a.getAttribute('href').replace(/^[^#]*?(\/khoa-hoc.*?)\/?$/, '#$1'), s = cid ? App.sessionsOf(cid).find((x) => App.url.lesson(x.id) === hr) : App.findSession(a.dataset.rds), l = cid ? 'Bài ' + s.no + ' · ' + a.querySelector('.ck-tx b').innerText : a.getAttribute('aria-label') || ''; return { i: 0, no: s.no, title: s.title, cid: App.courseOfSession(s.id), nhan: l, ok: a.getAttribute('href').replace(/^[^#]*?(\/khoa-hoc.*?)\/?$/, '#$1') === App.url.lesson(s.id) /* rê chuột thì href đổi sang địa chỉ sạch */ && l.startsWith('Bài ' + s.no + ' · ' + s.title), thay: a.checkVisibility({ visibilityProperty: true, opacityProperty: true }) }; }), ds ? cid : ''); };
    const X = await L(); co(X.length > (ds ? 0 : 3), `${cid} ${ten}: không thấy đường bài`); X.filter((x) => !x.ok).forEach((x) => co(false, `${cid} ${ten}: ô "${x.nhan}" dẫn sai bài`));
    const V = X.map((x, i) => i).filter((i) => X[i].thay); for (const i of [V[0], V[V.length - 1]]) { if (i == null) continue; await L(); const a = p.locator(sel).nth(i); await a.scrollIntoViewIfNeeded(); const r = await a.boundingBox(); await p.mouse.click(r.x + r.width / 2, r.y + r.height / 2); await cho(p, X[i].no); soi(`${cid} ${ten}: bấm "${X[i].nhan.slice(0, 40)}"`, X[i], await dung(p), 'mt', 'on'); }
  }
  /* Lộ trình: nút Vào học ở ngày hôm nay */
  await toi('#/lo-trinh'); await p.waitForTimeout(500); const v = await p.$('.nd a[href]'); if (v) { const h = await v.getAttribute('href'), q = await p.evaluate(() => { const x = App.loTrinh.tongQuan().duong.khuc.flatMap((k) => k.ngay)[0].L.find((t) => !App.loTrinh.xong(t)); return x && { h: x.href, t: x.title }; }); co(q && q.h === h && (!/Học Bài/.test(q.t) || new RegExp('/buoi-' + q.t.match(/Bài (\d+)/)[1] + '(/|$)').test(h)), `${cid} Lộ trình: "${q && q.t}" dẫn tới ${h}`); }
  await c.close();
};
/* Cột trái: phần nằm sâu, Back, tải lại, tự cuộn thì không bị giật lại; điện thoại mở mục lục, đóng về chỗ cũ */
const cot = async (b, cid, kieu) => {
  const { c, p, toi } = await vao(b, cid, kieu), T = `${cid} ${kieu} cột bài: `, N = await p.evaluate((c) => App.sessionsOf(c).length, cid), mo = async () => { if (kieu === 'dt') { await p.locator('[data-act=navtoggle]:visible').tap(); } await p.waitForTimeout(150); };
  await p.evaluate(() => { App.store.get().unlockAll = true; App.store.save(); }); /* mở hết phần để vào thẳng phần cuối */
  const xem = async (viec, no) => { await cho(p, no); await mo(); const z = await dung(p); co(z.cotNo === no && z.phanThay && z.tenThay, `${T}${viec}: đứng ở bài ${z.cotNo}, thấy tên ${z.tenThay}, thấy phần ${z.phanThay}`); if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.screenshot({ path: `${ANH}/${cid}-${kieu}-${viec.replace(/ /g, '-')}.png` }); } };
  const pn = await p.evaluate((c) => App.sessionsOf(c)[1].parts.length, cid);
  await toi(`#/khoa-hoc/${cid}/buoi-${N}`, '.lesson'); await xem('bài cuối', N); await toi(`#/khoa-hoc/${cid}/buoi-2/phan-${pn}`); await xem('phần cuối bài 2', 2); await p.goBack(); await xem('bấm Back', N); await p.reload(); await p.waitForSelector('.lesson'); await xem('tải lại', N);
  const tai = async () => { const r = await p.evaluate(() => { const t = document.querySelector('.l-grip span,.l-grip i,.l-grip svg') || document.querySelector('.l-grip'), r = t.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await p.mouse.click(...r); await p.waitForTimeout(400); };
  if (kieu === 'mt') { /* thu cột, đổi bài, tải lại, rồi mở cột */
    await tai(); await toi(`#/khoa-hoc/${cid}/buoi-9`); await p.reload(); await p.waitForSelector('.lesson'); await p.waitForTimeout(200); co(!(await dung(p)).hien, T + 'cột phải đang thu'); await tai(); await xem('thu cột rồi mở', 9);
    await p.evaluate(() => { document.querySelector('.l-panel').scrollTop = 0; }); await p.keyboard.press('Tab'); await p.waitForTimeout(300); co(await p.evaluate(() => document.querySelector('.l-panel').scrollTop) < 5, T + 'học viên tự cuộn thì bị giật lại'); }
  else { await p.locator('[data-act=navtoggle]:visible').tap(); await p.waitForTimeout(200); co((await dung(p)).y < 40, T + 'đóng mục lục phải về lại chỗ câu hỏi'); }
  await c.close();
};
(async () => {
  const b = await chromium.launch(), V = [];
  KHOA.forEach((k, i) => { V.push(() => duong(b, k, 'mt')); if (i % 3 === 1 || chi.length) V.push(() => duong(b, k, 'dt'), () => khac(b, k)); });
  if (!chi.length) { V.push(() => duong(b, 'vstep-b1', 'mt', 'het'), () => duong(b, 'aptis-b1', 'dt', 'het')); }
  ['vstep-b1ft', 'aptis-a2'].filter((k) => KHOA.includes(k)).forEach((k) => ['mt', 'dt'].forEach((m) => V.push(() => cot(b, k, m))));
  await Promise.all([1, 2, 3, 4, 5].map(async () => { for (let f; (f = V.shift());) await f().catch((e) => co(false, 'dừng giữa chừng: ' + e.message.split('\n')[0])); }));
  await b.close(); console.log(loi ? `dung-bai-test: ${loi}/${dem} lỗi` : `dung-bai-test: đạt hết (${dem} chỗ)`); process.exit(loi ? 1 : 0);
})();
