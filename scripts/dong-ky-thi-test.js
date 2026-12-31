/* Ngày thi, mục tiêu ở Cài đặt lộ trình và Hồ sơ: mỗi kỳ thi một dòng, thẳng cột, ngày của kỳ nào giữ ở kỳ đó (anh 31/12/2026; next/man/nen/DongKyThi.tsx, A.examRows, A.examDateOf ở views/pages.js).
   Chạy: python3 scripts/may-chu.py & node scripts/dong-ky-thi-test.js (~20 giây; ANH=/tmp/dk chụp từng ca) */
const { chromium } = require('./chu-thuong.js').hienThu();
const fs = require('fs'), URL0 = `http://127.0.0.1:${process.env.PORT || 8765}/index.html`, ANH = process.env.ANH;
let bad = 0;
const check = (ok, name, info) => { if (!ok) bad++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : '  ·  ' + JSON.stringify(info)}`); };
const CO = { mt: { width: 1280, height: 850 }, bang: { width: 800, height: 1000 }, dt: { width: 390, height: 844 }, nho: { width: 340, height: 700 } };
/* ca: gói đang có, số dòng phải thấy (0: một kỳ thi, hai ô như thường) */
const CA = [{ ten: 'chi-vstep', cids: ['vstep-b1'], dong: 0 }, { ten: 'chi-aptis', cids: ['aptis-b1'], dong: 0 }, { ten: 'vstep-aptis', cids: ['vstep-b1', 'aptis-b1'], dong: 2 }, { ten: 'quan-tri', admin: 1, dong: 3 }];

(async () => {
  if (ANH) fs.mkdirSync(ANH, { recursive: true });
  const b = await chromium.launch();
  const mo = async (ca, vp) => {
    const c = await b.newContext({ viewport: vp, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(); await p.route(/script\.google/, (r) => r.abort());
    p.on('pageerror', (e) => check(false, 'lỗi trang', e.message));
    await p.goto(URL0); await p.waitForFunction(() => window.App && App.store);
    await p.evaluate((ca) => {
      localStorage.clear(); sessionStorage.setItem('itts-login', ca.admin ? 'admin' : 'p1'); if (ca.admin) return;
      const items = ca.cids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 864e5, months: 6, price: 1, paid: 1 }));
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'p1', name: 'Lan', phone: '0900000001', pass: '12345' }]));
      localStorage.setItem('itts-app-v1~up1', JSON.stringify({ ownedCourses: ca.cids, account: { v2: 1, v3: 1, items } }));
    }, ca);
    await p.reload(); await p.waitForFunction(() => window.App && App.curView && App.curView());
    p.to = async (h, cho) => { await p.evaluate((x) => { App.loc.hash = x; App.reroute(); }, h); await p.waitForSelector(cho); await p.waitForTimeout(200); };
    p.soi = (goc) => p.evaluate((goc) => { const G = document.querySelector(goc), D = [...G.querySelectorAll('[data-ky]')].map((d) => ({ ky: d.dataset.ky, chu: [...d.querySelectorAll('label')].map((l) => l.textContent), o: [...d.querySelectorAll('input,select')].map((x) => { const r = x.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), tran: x.scrollWidth > x.clientWidth + 1 }; }) }));
      return { D, ngay: [...G.querySelectorAll('input[type=date]')].map((x) => x.value), nhan: [...G.querySelectorAll('.form label')].map((l) => l.textContent), tran: document.documentElement.scrollWidth > innerWidth + 1 }; }, goc);
    return p;
  };
  const xet = (s, ca, noi) => {
    check(s.D.length === ca.dong && !s.tran, `${noi}: ${ca.dong || 'không tách'} dòng, không tràn ngang`, s);
    s.D.forEach((d) => check(d.chu.join() === `Ngày thi ${d.ky},Mục tiêu ${d.ky}` && d.o.length === 2 && Math.abs(d.o[0].y - d.o[1].y) < 2 && Math.abs(d.o[0].h - d.o[1].h) < 2 && !d.o.some((x) => x.tran), `${noi}: dòng ${d.ky} đủ ngày thi, mục tiêu, nằm ngang nhau`, d));
    if (s.D.length > 1) check([0, 1].every((i) => new Set(s.D.map((d) => d.o[i].x + '|' + d.o[i].w)).size === 1), `${noi}: các dòng thẳng cột`, s.D);
  };
  const chay = async (ca, ten) => {
    const p = await mo(ca, CO[ten]);
    await p.to('#/lo-trinh', '#pl-set'); xet(await p.soi('#pl-set'), ca, `${ca.ten} ${ten} Lộ trình`);
    if (ANH) await (await p.$('#pl-set')).screenshot({ path: `${ANH}/${ca.ten}-${ten}-lo-trinh.png` });
    await p.to('#/ho-so/thong-tin', '#pf-info'); xet(await p.soi('#pf-info'), ca, `${ca.ten} ${ten} Hồ sơ`);
    if (ANH) await (await p.$('#pf-info')).screenshot({ path: `${ANH}/${ca.ten}-${ten}-ho-so.png` });
    await p.context().close();
  };
  await Promise.all(Object.keys(CO).map(async (ten) => { for (const ca of CA) await chay(ca, ten); }));

  /* Mỗi kỳ thi một ngày: ghi, tải lại, học sang kỳ khác, quay về */
  { const p = await mo(CA[2], CO.mt), S = () => p.evaluate(() => ({ cur: App.targetField().exam, d: App.store.get().profile.examDate || '', V: App.examDateOf('VSTEP'), A: App.examDateOf('APTIS'), con: App.examDays() }));
    const [n1, n2, n3] = await p.evaluate(() => [40, 70, 90].map((n) => App.dayKey(new Date(Date.now() + n * 864e5))));
    await p.to('#/lo-trinh', '#pl-set'); const cur = (await S()).cur, kia = cur === 'VSTEP' ? 'aptis' : 'vstep', K = kia.toUpperCase();
    await p.fill('#pl-date-' + kia, n2); await p.selectOption('#pl-target', 'B1'); await p.click('[data-plsave]'); await p.waitForTimeout(200);
    let s = await S(); check(!s.d && !s[K[0]], 'thiếu ngày của kỳ đang học thì chưa lưu', s);
    await p.fill('#pl-date', n1); await p.click('[data-plsave]'); await p.waitForSelector('.pl-hero'); s = await S(); check(s.d === n1 && s[cur[0]] === n1 && s[K[0]] === n2, 'lưu đủ hai ngày, mỗi kỳ một ngày', s);
    check(await p.evaluate(() => [...document.querySelectorAll('#pl-set input[type=date]')].every((x) => x.value)), 'lưu xong hai ô vẫn hiện ngày');
    await p.evaluate((k) => { App.setFocus(k); App.reroute(); }, K); await p.waitForTimeout(300); s = await S(); check(s.cur === K && s.d === n2 && s[cur[0]] === n1 && s.con > 60, 'học sang kỳ kia: đếm theo ngày của kỳ đó, ngày cũ còn', s);
    await p.reload(); await p.waitForFunction(() => window.App && App.curView && App.curView()); s = await S(); check(s.d === n2 && s[cur[0]] === n1, 'tải lại vẫn đúng', s);
    await p.evaluate((k) => App.setFocus(k), cur); await p.to('#/ho-so/thong-tin', '#pf-info'); s = await S(); check(s.d === n1 && s[K[0]] === n2, 'quay về kỳ đầu: ngày cũ còn nguyên', s);
    await p.fill('#f-date-' + kia, n3); await p.evaluate((k) => document.querySelector('#f-date-' + k).dispatchEvent(new Event('change', { bubbles: true })), kia); await p.waitForTimeout(200); s = await S(); check(s.d === n1 && s[K[0]] === n3, 'sửa ngày kỳ kia ở Hồ sơ không đụng kỳ đang học', s);
    /* gõ bằng bàn phím: không mất con trỏ giữa chừng, không lưu năm gõ dở */
    await p.click('#f-date', { position: { x: 20, y: 24 } }); await p.keyboard.type(n2.slice(5, 7) + n2.slice(8) + n2.slice(0, 4), { delay: 40 }); await p.waitForTimeout(200); s = await S(); check(s.d === n2 && await p.evaluate(() => document.activeElement.id) === 'f-date', 'Hồ sơ: gõ ngày bằng bàn phím lưu đúng', s);
    await p.evaluate(([k, d]) => App.setExamDate(k, d), [cur, n1]);
    /* thẻ khóa của kỳ nào ghi ngày của kỳ đó */
    await p.evaluate((k) => App.setProfile('target:' + k, 'B1'), K); /* đặt mục tiêu thì kỳ kia mới có thẻ riêng */
    await p.to('#/khoa-hoc', '.g-own1'); const vn = (d) => d.split('-').reverse().join('/'), chu = await p.evaluate(() => document.querySelector('#view').innerText); check(chu.includes(vn(n1)) && chu.includes(vn(n3)), 'Khóa học: hai thẻ hai ngày thi', [n1, n3, chu.match(/Thi [\d/]+/g)]);
    /* hai máy cùng đổi: máy này sửa ngày VSTEP, máy kia học sang APTIS */
    s = await p.evaluate(() => { const g = { profile: { examDate: '2027-02-01', examOf: 'VSTEP', examDates: { APTIS: '2027-03-01' } } }, a = { profile: { examDate: '2027-02-20', examOf: 'VSTEP', examDates: { APTIS: '2027-03-01' } } }, b = { profile: { examDate: '2027-03-01', examOf: 'APTIS', examDates: { VSTEP: '2027-02-01' } } }; return App.tkMerge ? App.tkMerge(a, b, g).profile : 0; });
    check(!s || (s.examOf === 'APTIS' && s.examDate === '2027-03-01' && s.examDates.VSTEP === '2027-02-20'), 'gộp hai máy: ngày của kỳ nào vẫn ở kỳ đó', s); if (!s) console.log('  (bỏ qua ca gộp: không có tkMerge)');
    await p.to('#/ho-so/thong-tin', '#pf-info');
    /* bản lưu trước 31/12/2026: chỉ có examDate, hoặc ngày kỳ kia đang cất ở examDates */
    await p.evaluate(([k, d, c, e]) => { const f = App.store.get().profile; delete f.examOf; f.examDate = d; f.examDates = { [c]: e }; App.setFocus(k); App.examDateDoi(); }, [K, n2, cur, n1]); s = await S(); check(s.d === n2 && s[cur[0]] === n1, 'mở bản lưu cũ: ngày về đúng kỳ', s);
    await p.context().close(); }
  await b.close(); console.log(bad ? `\n${bad} lỗi` : '\nĐạt hết'); process.exit(bad ? 1 : 0);
})();
