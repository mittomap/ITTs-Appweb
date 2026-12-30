/* Biểu đồ chặng ở Học thử, Học phí của khách (next/man/khach/BieuDoChang.tsx, màu ở next/man/nen/mau-chang.ts). Ca mẫu có đáp án viết sẵn.
   Chạy: python3 scripts/may-chu.py & node scripts/bieu-do-chang-test.js   (~40 giây; ANH=/tmp/bd chụp từng ca) */
const { chromium } = require('playwright'), fs = require('fs');
const B = 'http://localhost:' + (process.env.PORT || 8765) + '/index.html', ANH = process.env.ANH;
let loi = 0;
const ok = (d, t, x) => { if (!d) { loi++; console.log('LỖI ' + t, x === undefined ? '' : JSON.stringify(x)); } };
const tv = (exam, goal, now, hpd, pace) => ({ exam, goal, now, nowMode: 'self', whenMode: 'none', hpd, pace, gf: { goal: 1, when: 1, now: 1, hpd: 1 } });
/* bai, bon, nhanh: đáp án theo số giờ từng chặng (108 giờ mỗi chặng Bình thường; Nhanh VSTEP 96, 108, 120, APTIS 96 giờ), 6 ngày mỗi tuần. Đổi chương trình thì sửa ở đây */
const V = { bai: [108, 81], tong: ['8,5 tháng', '8,5 tháng'], bon: ['3 tháng', '3 tháng', '3 tháng'], nhanh: ['2,5 tháng', '3 tháng', '3 tháng'] };
const AP = { bai: [108, 72], tong: ['8,5 tháng', '7,5 tháng'], bon: ['3 tháng', '3 tháng', '3 tháng'], nhanh: ['2,5 tháng', '2,5 tháng', '2,5 tháng'] };
const CA = [
  { ten: 'vstep-chua-tu-van', ex: 'VSTEP', trong: 0, mo: 'mid', ...V },
  { ten: 'aptis-chua-tu-van', ex: 'APTIS', trong: 0, mo: 'mid', ...AP },
  { ten: 'vstep-a2-b2-binh-thuong', ex: 'VSTEP', S: tv('VSTEP', 'B2', 'A2', 1.5, 'mid'), trong: 2, mo: 'mid', ...V },
  { ten: 'vstep-a1-b1-nhanh', ex: 'VSTEP', S: tv('VSTEP', 'B1', 'A1', 1.5, 'fast'), trong: 2, mo: 'fast', ...V },
  { ten: 'aptis-a1-b2-mot-gio', ex: 'APTIS', S: tv('APTIS', 'B2', 'A1', 1, 'mid'), trong: 3, mo: 'mid', ...AP, bon: ['4 tháng', '4 tháng', '4 tháng'], tong: ['12,5 tháng', '7,5 tháng'], haiGio: 1 },
  { ten: 'aptis-b1-b2-nhanh', ex: 'APTIS', S: tv('APTIS', 'B2', 'B1', 1.5, 'fast'), trong: 1, mo: 'fast', ...AP },
];
const CO = [['mt', 1366, 900], ['hep', 1024, 768], ['bang', 820, 1100], ['dt', 390, 844], ['nho', 340, 640]];
/* chạy trong trang */
const doc = () => {
  const R = document.querySelector('[data-bdc]'), hien = (e) => e.offsetParent !== null, truc = R.querySelector('[data-bdc-truc]');
  const the = (e) => { const g = getComputedStyle(e, '::before'), a = e.closest('a') || e.querySelector('a'); return { nen: g.backgroundColor, hinh: /polygon/.test(g.clipPath), nut: [...e.querySelectorAll('.btn')].filter(hien).length, href: !!a && !!a.getAttribute('href'), chu: e.innerText.replace(/\u00a0/g, ' '), cao: e.offsetHeight }; };
  return {
    hang: [...R.querySelectorAll('[data-bdhang]')].map((x) => ({ sp: x.dataset.bdhang, hien: hien(x), dau: x.querySelector('h3 + span').textContent.replace(/\u00a0/g, ' '), bai: +(x.querySelector('h3 + span b').textContent.match(/\d+/) || [])[0], the: [...x.querySelectorAll('.gx-lc')].map(the) })),
    trong: R.querySelectorAll('.gx-lnh.dam').length, truc: hien(truc) ? truc.innerText.replace(/\u200b/g, '').replace(/\u00a0/g, ' ') : '', chan: R.lastElementChild.textContent.replace(/\u00a0/g, ' '), tran: document.documentElement.scrollWidth - innerWidth,
  };
};
const moKhach = async (p) => { await p.goto(B); await p.waitForFunction(() => window.App && App.goalState && App.curView()); };
(async () => {
  const b = await chromium.launch();
  if (ANH) fs.mkdirSync(ANH, { recursive: true });
  for (const [mt, w, h] of CO) for (const k of CA) {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: ANH ? 2 : 1, reducedMotion: 'reduce' }), p = await c.newPage(), er = [], rong = w > 1000;
    p.on('pageerror', (e) => er.push(e.message));
    await p.addInitScript(() => sessionStorage.setItem('itts-login', ''));
    await moKhach(p);
    await p.evaluate(([ex, S]) => { if (S) App.goalState.set(S); App.setGuestExam(ex); }, [k.ex, k.S]);
    for (const tr of ['khoa-hoc', 'hoc-thu']) {
      await p.evaluate((t) => { App.loc.hash = '#/' + t; }, tr);
      await p.waitForSelector('[data-bdc]'); await p.waitForTimeout(250);
      const T = `${mt} ${k.ten} ${tr}: `, D = await p.evaluate(doc), thay = D.hang.filter((x) => x.hien);
      ok(D.hang.length === 2 && D.hang.every((x) => x.the.length === 3 && x.the.every((t) => t.hinh)), T + '2 tốc độ, mỗi tốc độ 3 thẻ mũi tên', D.hang.length);
      ok(D.hang.map((x) => x.bai).join() === k.bai.join(), T + 'tổng số bài', D.hang.map((x) => x.bai));
      ok(D.trong === k.trong, T + 'số thẻ Trong lộ trình', D.trong);
      ok(D.tran <= 0, T + 'tràn ngang', D.tran);
      ok(new Set(D.hang.flatMap((x) => x.the.map((t) => t.nen))).size === 6, T + 'mỗi thẻ một màu');
      ok(thay.every((x) => x.the.every((t) => t.nut === 1 && t.href)), T + 'thẻ nào cũng có một nút');
      if (rong) ok(thay.every((x) => new Set(x.the.map((t) => t.cao)).size === 1), T + 'thẻ cùng hàng cao bằng nhau');
      ok(k.haiGio ? /học 1 giờ mỗi ngày/.test(D.hang[0].dau) && /học 1 giờ 30 mỗi ngày/.test(D.hang[1].dau) && !/Thời gian tính/.test(D.chan) : /học 1 giờ 30 mỗi ngày/.test(D.chan), T + 'ghi rõ số giờ mỗi ngày', [D.chan, D.hang.map((x) => x.dau)]);
      ok(D.hang.every((x, i) => x.dau.includes('cả 3 chặng khoảng ' + k.tong[i]) && !/ít hơn|tiết kiệm/i.test(x.dau)), T + 'tổng thời gian, không khoe ít bài hơn', D.hang.map((x) => x.dau));
      if (rong) {
        const L = D.truc.match(/(Bình thường|Nhanh): [\d,]+ \S+/g) || [], M = k.bon.flatMap((x, i) => ['Bình thường: ' + x, 'Nhanh: ' + k.nhanh[i]]);
        ok(thay.length === 2, T + 'thấy đủ hai tốc độ');
        ok(L.join('|') === M.join('|') && /^A1/.test(D.truc) && /B2$/.test(D.truc.trim()), T + 'trục mốc và thời gian', D.truc);
      } else {
        const E = k.mo === 'mid' ? k.bon : k.nhanh, kia = k.mo === 'mid' ? 'fast' : 'mid';
        ok(!D.truc && thay.length === 1 && thay[0].sp === k.mo, T + 'mở sẵn tốc độ trong lộ trình', thay.map((x) => x.sp));
        ok(thay[0].the.every((t, i) => t.chu.includes('khoảng ' + E[i])), T + 'thời gian ghi trong thẻ', thay[0].the.map((t) => t.chu));
        await p.click(`[data-bdsp=${kia}]`);
        ok(await p.isVisible(`[data-bdhang=${kia}]`) && !(await p.isVisible(`[data-bdhang=${k.mo}]`)), T + 'đổi tốc độ');
        await p.click(`[data-bdsp=${k.mo}]`);
      }
      if (ANH) {
        await p.addStyleTag({ content: '.topbar,nav,.gx-top,[class*=float]{visibility:hidden!important}' });
        await (await p.$('section:has(>[data-bdc])')).screenshot({ path: `${ANH}/${mt}-${k.ten}-${tr}.png` });
      }
    }
    if (k.trong) { /* util.js chặn bấm đúp cùng chỗ trong 0,4 giây: chờ như người thật */
      await p.waitForTimeout(500);
      await p.locator('[data-bdhang] .gx-lc:has(.gx-lnh.dam) .btn >> visible=true').first().click(); await p.waitForFunction(() => !/hoc-thu/.test(App.loc.hash), null, { timeout: 6000 }).catch(() => 0);
      const d = await p.evaluate(() => App.loc.hash); ok(/bai-1|buoi-1|bai\//.test(d), `${mt} ${k.ten}: Học ngay mở Bài 1`, d);
    }
    ok(!er.length, `${mt} ${k.ten}: lỗi JS`, er); await c.close();
  }
  /* TOEIC đang mở: mỗi chặng một chương trình thì không nói tới tốc độ, không có nút chọn tốc độ */
  for (const [mt, w] of [['mt', 1366], ['dt', 390]]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 } }), p = await c.newPage();
    await p.route(/content-data\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: 'window.ITTS_CONTENT = { EXAMS: { TOEIC: { on: true, dot: 1 } } };' }));
    await p.addInitScript(() => sessionStorage.setItem('itts-login', '')); await moKhach(p);
    await p.evaluate(() => { App.setGuestExam('TOEIC'); App.loc.hash = '#/khoa-hoc'; }); await p.waitForSelector('[data-bdc]'); await p.waitForTimeout(250);
    const s = await p.innerText('[data-bdc]'), n = (await p.$$('[data-bdhang]')).length;
    ok(!/ốc độ|Nhanh/.test(s) && n === 1, mt + ' TOEIC: một hàng, không nói tốc độ', s.slice(0, 200));
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), mt + ' TOEIC: tràn ngang');
    if (ANH) await (await p.$('[data-bdc]')).screenshot({ path: `${ANH}/${mt}-toeic.png` });
    await c.close();
  }
  await b.close(); console.log(loi ? `biểu đồ chặng: ${loi} lỗi` : 'Đạt hết: biểu đồ chặng'); process.exit(loi ? 1 : 0);
})();
