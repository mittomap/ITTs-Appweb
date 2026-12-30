/* TƯ VẤN LỘ TRÌNH VỪA MỘT KHUNG HÌNH (anh 30/12/2026: "không có UX-UI trong 1 khung hình, hãy fit cho nó padding và kích cỡ nó khớp tỉ lệ 100% của màn hình bao gồm cả mobile"; docs/10 mục 71).
   Cỡ đo = phần trang còn thấy sau khi trừ thanh trình duyệt, trình duyệt để 100%. Mỗi màn (từng câu hỏi, từng thẻ của kết quả, form trong tài khoản) phải nằm trọn từ đầu trang tới hết khối, không phải cuộn; giá và nút chính luôn thấy; chữ không dưới 13px (nhãn phụ 12px).
   Thẻ Chi tiết là phần đọc thêm: được cuộn, nhưng nút chính vẫn thấy trên điện thoại.
   Chạy: python3 scripts/may-chu.py & node scripts/mot-khung-test.js [cỡ, vd 390x664]   (~1 phút). ANH=/tmp/khung chụp từng màn, BANG=1 in mọi số đo, CHI=mo-dau chỉ màn mở đầu của khách (~10 giây) */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH, BANG = process.env.BANG, ONLY = process.argv[2];
const CO = [[1920, 950], [1440, 780], [1366, 650], [390, 664], [360, 560]];
const D = { exam: 'VSTEP', nowMode: 'self', whenMode: 'range', when: 13, hpd: 1, focus: 'app' };
const Q = (o) => Object.assign({}, D, o, { tk: { exam: 1, goal: 1, now: 1, when: 1, hpd: 1 }, gf: { goal: 1, now: 1, when: 1, hpd: 1 } });
/* Đủ kiểu lời khuyên: chưa kịp (nhiều cách đổi nhất), sát, thong thả, chưa có lịch, đường dài */
const CA = {
  'chưa kịp': Q({ goal: 'B1', now: 'A1', when: 8 }), 'chưa kịp, thi trong 1 tháng': Q({ exam: 'APTIS', goal: 'B2', now: 'A1', when: 4, hpd: 0.5 }), 'APTIS B1 trong 4 tháng': Q({ exam: 'APTIS', goal: 'B1', now: 'A1', when: 17 }),
  'vừa kịp': Q({ goal: 'B1', now: 'A1', when: 26, hpd: 1.5 }), 'dư nhiều': Q({ goal: 'B1', now: 'A2', when: 40, hpd: 2 }), 'chưa có lịch': Q({ goal: 'B2', now: 'A2', whenMode: 'none', hpd: 1.5 }), 'đường dài': Q({ goal: 'B2', now: 'A1', whenMode: 'none', hpd: 0.5 }), 'đã có B1, thi gấp': Q({ goal: 'B2', now: 'B1', when: 13, hpd: 2 })
};
let loi = 0;
const nap = async (p, S, vai, buoc) => {
  await p.goto(B); await p.evaluate(([S, vai, buoc]) => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-goal~khach', JSON.stringify(S)); sessionStorage.setItem('itts-gf-step', buoc || 'res'); sessionStorage.setItem('itts-login', vai ? 'u1' : '');
    if (vai) { localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-goal~uu1', JSON.stringify(S)); localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: [], profile: { name: 'Lan' } })); } }, [S, vai, buoc]);
  await p.goto('about:blank'); await p.goto(B); await p.waitForFunction(() => window.App && document.querySelector('#view') && document.querySelector('#view').children.length);
  await p.evaluate((vai) => { window.__vaoHoi = performance.now(); /* bỏ qua clip của trang chủ khách vừa mở trước đó */ App.loc.hash = vai ? '#/chon-lo-trinh' : '#/tu-van'; }, vai); await p.waitForSelector(vai ? '.tv-bo' : '.gx-res,.gx-qcol'); await p.waitForTimeout(350);
};
const do1 = (p, sel) => p.evaluate((sel) => { scrollTo(0, 0); const hien = (e) => e && e.offsetParent && getComputedStyle(e).visibility !== 'hidden', V = innerHeight, tb = [...document.querySelectorAll('.tabbar')].find((e) => e.getBoundingClientRect().height > 10 && getComputedStyle(e).display !== 'none'), day = tb ? tb.getBoundingClientRect().top : V;
  const K = [...document.querySelectorAll(sel)].filter(hien), duoi = Math.round(Math.max(0, ...K.map((e) => e.getBoundingClientRect().bottom))), nut = [...document.querySelectorAll('.tv-mua .btn')].find(hien), rn = nut && nut.getBoundingClientRect(), tien = [...document.querySelectorAll('.tv-mua .tv-tien b,.gx-mop b,#gx-tot b')].find(hien), rt = tien && tien.getBoundingClientRect();
  const nho = [...new Set(K.flatMap((k) => [...k.querySelectorAll('*')]).filter((e) => hien(e) && !e.closest('[aria-hidden=true],.gl-sao,.vh') && [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())).filter((e) => parseFloat(getComputedStyle(e).fontSize) < 12.4).map((e) => e.textContent.trim().slice(0, 30)))];
  /* bé nổi hay khối khác đè lên nút chính */ const o = rn && document.elementFromPoint(rn.right - 12, rn.top + rn.height / 2);
  return { duoi, day: Math.round(day), nut: nut ? rn.top >= 0 && rn.bottom <= day + 1 : null, de: nut && o && !nut.contains(o) ? o.className || o.tagName : '', tien: tien ? rt.top >= 0 && rt.bottom <= day + 1 : null, nho, ngang: document.documentElement.scrollWidth - innerWidth }; }, sel);
(async () => {
  const b = await chromium.launch(); let so = 0; if (ANH) fs.mkdirSync(ANH, { recursive: true });
  await Promise.all(CO.filter((c) => !ONLY || c.join('x') === ONLY).map(async ([w, h]) => {
    const dt = w < 700, c = await b.newContext({ viewport: { width: w, height: h }, isMobile: dt, hasTouch: dt }), p = await c.newPage(), er = []; p.on('pageerror', (e) => er.push(e.message)); await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort());
    const soat = async (ten, sel, o = {}) => { so++; const r = await do1(p, sel), L = [];
      if (!r.duoi) L.push('không thấy khối cần đo'); if (r.duoi > r.day + 1 && !o.doc) L.push(`tràn ${r.duoi - r.day}px xuống dưới khung`);
      if (o.gia && !(r.nut && r.tien)) L.push('không thấy giá hoặc nút chính'); if (o.gia && r.de) L.push('có khối đè lên nút chính: ' + r.de); if (r.nho.length) L.push('chữ quá nhỏ: ' + r.nho.join(' / ')); if (r.ngang > 1) L.push(`tràn ngang ${r.ngang}px`); if (er.length) L.push('lỗi JS: ' + er.splice(0).join('; '));
      if (L.length) { loi++; console.log(`LỖI ${w}x${h}, ${ten}: ${L.join('; ')}`); } else if (BANG) console.log(`OK  ${w}x${h}, ${ten}: ${r.duoi}/${r.day}`);
      if (ANH) await p.screenshot({ path: `${ANH}/${w}-${ten.replace(/[ ,:]+/g, '-')}.png` }); };
    /* màn hỏi không được tải clip, ảnh cảnh quay (anh 30/12/2026: tốn hiệu năng) */
    const khongClip = async (ten) => { const n = await p.evaluate(() => { const t = window.__vaoHoi || 0; return performance.getEntriesByType('resource').filter((r) => r.startTime > t && /\.mp4|\.webm|lo-trinh\.webp/.test(r.name)).map((r) => r.name).concat([...document.querySelectorAll('.gx-ask video,.gx-ask .gx-stg')].map(() => 'khung clip')); }); if (n.length) { loi++; console.log(`LỖI ${w}x${h}, ${ten}: màn hỏi còn tải clip (${n[0].split('/').pop()})`); } };
    const the = async (ten, sel) => { const L = await p.evaluate(() => [...document.querySelectorAll('.tv-the button')].filter((e) => e.offsetParent).map((e) => e.dataset.tv)); for (const t of L) { await p.click(`.tv-the [data-tv="${t}"]`); await p.waitForTimeout(60); await soat(`${ten}, thẻ ${t}`, sel, { gia: 1, doc: t === 'ct' }); } };
    /* Màn mở đầu của khách (docs/10 mục 75): máy tính trọn thẻ tính lộ trình và khung máy; điện thoại giá, nút chính luôn thấy; máy, bé, hàng chọn bé không đè nhau */
    for (const [ten, S] of [['VSTEP A2 lên B2', Q({ goal: 'B2', now: 'A2', whenMode: 'none', hpd: 3 })], ['APTIS A1 lên B2, 30 phút', Q({ exam: 'APTIS', goal: 'B2', now: 'A1', whenMode: 'none', hpd: 0.5 })], ['thi gấp', CA['chưa kịp']], ['thi sau 4 tháng, gói dư', Q({ goal: 'B2', now: 'A2', when: 17, hpd: 3 })]]) {
      await p.goto(B); await p.evaluate((S) => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-goal~khach', JSON.stringify(S)); sessionStorage.setItem('itts-login', ''); }, S); await p.goto('about:blank'); await p.goto(B); await p.waitForSelector('.gx-oroute .gx-ofee'); await p.waitForTimeout(700); so++;
      const r = await p.evaluate(() => { scrollTo(0, 0); const q = (s) => document.querySelector(s).getBoundingClientRect(), tb = [...document.querySelectorAll('.tabbar')].find((e) => e.getBoundingClientRect().height > 10), day = tb ? tb.getBoundingClientRect().top : innerHeight, de = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1, may = q('.gx-stto .gx-dev'); return { day, the: q('.gx-oroute').bottom, may: q('.gx-stto .gx-ocap').bottom, nut: q('.gx-otra .gx-solid').bottom, gia: q('.gx-otra .gx-ofee b').bottom, de: de(q('.gx-opick .bd-seg'), may) || de(q('.gx-stto .gx-stbe'), may), ngang: document.documentElement.scrollWidth - innerWidth, chu: [...document.querySelectorAll('.gx-oroute *')].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== 'inline').map((e) => e.className || e.tagName) }; });
      const L = []; if (r.nut > r.day + 1 || r.gia > r.day + 1) L.push('giá hoặc nút chính nằm dưới khung'); if (!dt && Math.max(r.the, r.may) > r.day + 1) L.push(`tràn ${Math.round(Math.max(r.the, r.may) - r.day)}px xuống dưới khung`); if (r.de) L.push('khung máy đè lên bé hoặc hàng chọn bé'); if (r.ngang > 1) L.push('tràn ngang'); if (r.chu.length) L.push('chữ lòi khỏi khối: ' + r.chu.join(', '));
      if (L.length) { loi++; console.log(`LỖI ${w}x${h}, màn mở đầu, ${ten}: ${L.join('; ')}`); } else if (BANG) console.log(`OK  ${w}x${h}, màn mở đầu, ${ten}`);
      if (ANH) await p.screenshot({ path: `${ANH}/${w}-mo-dau-${ten.replace(/[ ,:]+/g, '-')}.png` });
    }
    if (process.env.CHI === 'mo-dau') { await c.close(); return; }
    for (const k of ['exam', 'goal', 'when', 'now', 'hpd']) { await nap(p, CA['chưa kịp'], 0, k); await soat('khách, câu ' + k, '.gx-qcol,.gx-pcol'); await khongClip('câu ' + k); }
    await nap(p, null, 0, 'exam'); await soat('khách, chưa trả lời', '.gx-qcol,.gx-pcol'); await khongClip('chưa trả lời');
    for (const [ten, S] of Object.entries(CA)) { await nap(p, S, 0); await the('khách, ' + ten, '.tv-khung'); await nap(p, S, 1); await the('tài khoản, ' + ten, '.tv-khung,.gl-qs'); }
    /* người đã mua: tài khoản mẫu còn gói, có ngày thi đã đặt (người duyệt 30/12/2026) */
    await p.goto(B); await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem('itts-tour-off', '1'); }); await p.goto('about:blank'); await p.goto(B); await p.waitForFunction(() => window.App && document.querySelector('#view') && document.querySelector('#view').children.length);
    await p.evaluate(() => { App.loc.hash = '#/chon-lo-trinh/vstep'; }); await p.waitForSelector('.tv-bo'); await p.waitForTimeout(350);
    { const L = await p.evaluate(() => [...document.querySelectorAll('.tv-the button')].filter((e) => e.offsetParent).map((e) => e.dataset.tv)); if (!L.length) { loi++; console.log('LỖI: tài khoản đã mua không có thẻ kết quả'); } for (const t of L) { await p.click(`.tv-the [data-tv="${t}"]`); await p.waitForTimeout(60); await soat(`đã mua, thẻ ${t}`, '.tv-khung,.gl-qs', { doc: t === 'ct' }); if (!(await p.evaluate(() => { const n = [...document.querySelectorAll('.tv-mua .btn')].filter((e) => e.offsetParent); return n.length && n.every((e) => e.getBoundingClientRect().bottom <= innerHeight + 1 && e.scrollWidth <= e.clientWidth + 1); }))) { loi++; console.log(`LỖI ${w}x${h}, đã mua, thẻ ${t}: nút bị cắt hoặc nằm ngoài màn`); } } }
    await nap(p, CA['chưa kịp'], 1);
    if (dt) for (let i = 0; i < 5; i++) { await p.click(`.tv-dau [data-tvcau="${i}"]:is(.gx-pick)`); await p.waitForTimeout(60); await soat('tài khoản, câu ' + (i + 1), '.gl-qs'); }
    await c.close();
  }));
  await b.close(); console.log(loi ? `\n${loi}/${so} màn chưa vừa một khung hình` : `Đạt: ${so} màn tư vấn vừa một khung hình ở ${ONLY || CO.map((c) => c.join('x')).join(', ')}`); process.exit(loi ? 1 : 0);
})();
