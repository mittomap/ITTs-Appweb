/* Nút Cỡ chữ trên thanh trên (src/js/co-chu.js, docs/10 mục 85): chọn được, nhớ được, và chọn cỡ nào thì mọi màn cũng không tràn, không đè.
   Cần máy chủ: python3 scripts/may-chu.py &   Chạy: node scripts/co-chu-test.js (~1 phút; ANH=/tmp/co chụp từng màn) */
const { chromium } = require('./chu-thuong.js').hienThu();
const B = process.env.BASE || 'http://localhost:8765/index.html', G = B.replace(/[^/]*$/, ''), ANH = process.env.ANH;
let hong = 0; const ok = (x, t) => { console.log((x ? 'OK   ' : 'FAIL ') + t); if (!x) hong++; };
/* tên: [rộng, cao, mức chọn, phóng thêm mong đợi so với cỡ thường] */
const CO = { 'laptop 1366, Rất lớn': [1366, 680, 2, 1.25], 'laptop 1366, Lớn': [1366, 680, 1, 1.12], 'màn rộng 1920, Rất lớn': [1920, 950, 2, 1.25], 'cửa sổ 1100, Rất lớn': [1100, 700, 2, 1.25], 'cửa sổ 955, Rất lớn (mốc sát nhất của thanh khách)': [955, 700, 2, 1.25], 'máy tính bảng 820, Rất lớn': [820, 1100, 2, 1.25], 'điện thoại 390, Rất lớn': [390, 780, 2, 1.21], 'điện thoại 360, mức lớn nhất': [360, 640, 2, 1.12] };
const HV = ['', 'khoa-hoc', 'khoa-hoc/vstep-b1', 'khoa-hoc/vstep-b1/buoi-1', 'lo-trinh', 'luyen-tap', 'thi-thu', 'tien-do', 'ho-so', 'hoi-mentor'], KH = ['', 'hoc-thu', 'khoa-hoc', 'hoc-cung-mentor', 'giao-vien-1-1'];
const DO = () => { /* tràn ngang, nút trên thanh đè nhau, chữ thẻ lớn */
  const W = innerWidth, loi = [], ten = (e) => e.tagName.toLowerCase() + '.' + String(e.className.baseVal === undefined ? e.className : e.className.baseVal).split(' ').slice(0, 2).join('.');
  if (document.documentElement.scrollWidth - W > 1) loi.push('trang tràn ngang');
  for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(); if (!r.width || r.right <= W + 1.5 || r.left >= W || e.closest('details:not([open])')) continue; let q = e.parentElement, cat = 0; while (q && q !== document.body) { if (getComputedStyle(q).overflowX !== 'visible') { cat = 1; break; } q = q.parentElement; } if (!cat) { loi.push('ra ngoài màn: ' + ten(e)); break; } }
  const T = document.querySelector('.topbar,.l-top,.qtr-top,.exam-bar'), K = T ? [...T.querySelectorAll('.stats>*,.l>*,.brand,.g-tnav,.crumb,.row>*,.qtr-btn,.exam-bar>*')].filter((e) => e.getBoundingClientRect().width > 2) : [];
  K.forEach((x, i) => K.slice(i + 1).forEach((y) => { if (x.contains(y) || y.contains(x)) return; const a = x.getBoundingClientRect(), b = y.getBoundingClientRect(); if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) loi.push(`thanh trên đè nhau: ${ten(x)} và ${ten(y)}`); }));
  return loi; };
(async () => {
  const b = await chromium.launch();
  const mo = async (w, h, ai, muc) => { const c = await b.newContext({ viewport: { width: w, height: h }, locale: 'vi-VN', reducedMotion: 'reduce', hasTouch: w < 500 }), p = await c.newPage(); p.loi = []; p.on('pageerror', (e) => p.loi.push(e.message));
    await c.route((u) => /^http/.test(u.protocol) && !u.href.startsWith(G), (r) => (/script\.google/.test(r.request().url()) ? r.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }) : r.abort()));
    await p.goto(G + 'version.json'); await p.evaluate(([a, m]) => { localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); sessionStorage.setItem('itts-login', a); if (m) localStorage.setItem('itts-co-chu', String(m)); }, [ai, muc]);
    const di = async (x) => { await p.goto('about:blank'); await p.goto(x); await p.waitForFunction(() => window.App && App.zf && document.querySelector('#view,#full,.qtr-content') && !(App.curView && App.curView() && App.curView().cho)); await p.waitForTimeout(450); };
    return { c, p, di }; };
  const viec = [];
  for (const [ten, [w, h, m, k]] of Object.entries(CO)) for (const ai of ['demo', '']) viec.push(async () => {
    const { c, p, di } = await mo(w, h, ai, m), loi = [];
    for (const t of ai ? HV : KH) { await di(B + '#/' + t); (await p.evaluate(DO)).forEach((x) => loi.push(`${t || 'trang chủ'}: ${x}`)); if (ANH) await p.screenshot({ path: `${ANH}/${w}-${m}-${ai || 'khach'}-${(t || 'nha').replace(/\//g, '_')}.png` }); }
    const r = await p.evaluate(() => ({ k: App.coK(), z: +(document.documentElement.style.zoom || 1) }));
    if (Math.abs(r.k - k) > 0.005) loi.push(`phóng ${r.k}, mong ${k}`); if (p.loi.length) loi.push('lỗi JS: ' + p.loi[0]);
    ok(!loi.length, `${ten}, ${ai ? 'học viên' : 'khách'}: ${(ai ? HV : KH).length} màn không tràn, không đè (zoom ${r.z})` + (loi.length ? '\n       ' + loi.join('\n       ') : '')); await c.close(); });
  /* Bấm thật: hiện hộp, chọn, đổi ngay, nhớ, về cỡ thường */
  for (const [w, h, ai] of [[1366, 680, 'demo'], [390, 780, 'demo'], [390, 780, ''], [375, 667, 'demo'], [360, 640, 'admin']]) viec.push(async () => {
    const { c, p, di } = await mo(w, h, ai), z = () => p.evaluate(() => +(document.documentElement.style.zoom || 1)); await di(B); const z0 = await z(), mocCu = await p.evaluate(() => getComputedStyle(document.querySelector('.topbar')).padding);
    await p.click('.topbar .cc-menu>summary'); const n = await p.$$eval('.cc-hop [data-cochu]', (L) => L.length), trong = await p.$eval('.cc-hop', (e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; });
    await p.click(`.cc-hop [data-cochu="${n - 1}"]`); await p.waitForTimeout(250); const z1 = await z(), chon = await p.$eval('.cc-hop [aria-checked=true]', (e) => +e.dataset.cochu), mo1 = await p.$eval('.cc-hop', (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= innerWidth + 1; });
    if (ANH) await p.screenshot({ path: `${ANH}/hop-${w}-${ai || 'khach'}.png` });
    await p.mouse.click(w / 2, h - 120); await di(B); const z2 = await z(); await p.click('.topbar .cc-menu>summary'); await p.click('.cc-hop [data-cochu="0"]'); await p.waitForTimeout(250); const z3 = await z(), mocMoi = await p.evaluate(() => getComputedStyle(document.querySelector('.topbar')).padding);
    ok(trong && mo1 && n === (w < 380 ? 2 : 3) && z1 > z0 * 1.1 && chon === n - 1 && z2 === z1 && z3 === z0 && mocCu === mocMoi && !p.loi.length, `${w}px, ${ai || 'khách'}: bấm Cỡ chữ thấy ${n} mức, chọn là đổi ngay (${z0} → ${z1}), tải lại còn nhớ, về Vừa thì y như cũ` + (p.loi[0] || '')); await c.close(); });
  viec.push(async () => { /* mốc màn hình đi theo cỡ chữ, không có khe hở giữa hai mốc liền nhau */
    const { c, p, di } = await mo(1366, 680, 'demo', 2); await di(B + '#/khoa-hoc');
    const r = await p.evaluate(() => { const D = []; const di = (L) => { for (const x of L) { if (x.media && x.media.mediaText !== undefined) D.push(x.media.mediaText); if (x.cssRules) di(x.cssRules); } }; [...document.styleSheets].forEach((s) => { try { di(s.cssRules); } catch (e) { /* phông */ } });
      const so = (t, m) => D.map((q) => (q.match(new RegExp(t + '-width: ([\\d.]+)px')) || [])[1]).filter(Boolean).map(Number), hai = so('min').filter((x) => Math.abs(x - 950) < 0.01).length, ba = so('max').filter((x) => Math.abs(x - 949.98) < 0.01).length;
      return { hai, ba, cu: D.filter((q) => /(min-width: 760px|max-width: 759px)/.test(q)).length, k: App.khopMan('(max-width: 1100px)') && !App.khopMan('(max-width: 1090px)') }; });
    ok(r.hai && r.ba && !r.cu && r.k, `mốc 760 thành 950 ở cỡ 125%, không sót mốc cũ (${r.hai}, ${r.ba}, ${r.cu})`); await c.close(); });
  viec.push(async () => { /* đang làm bài thì đổi cỡ: không mất câu đang chọn; điện thoại chọn qua hộp Liên hệ; máy khác cỡ không lẫn */
    const { c, p, di } = await mo(1366, 680, 'demo'); await di(B + '#/khoa-hoc/vstep-b1/buoi-1'); await p.locator('.q-body button:has-text("works")').first().click(); const c0 = await p.locator('.lesson .q-body [aria-checked=true],.lesson .q-body [aria-pressed=true],.lesson .q-body .sel').count();
    await p.click('.l-top .cc-menu>summary'); await p.click('.cc-hop [data-cochu="2"]'); await p.waitForTimeout(400); const c1 = await p.locator('.lesson .q-body [aria-checked=true],.lesson .q-body [aria-pressed=true],.lesson .q-body .sel').count(), l = await p.evaluate(DO);
    ok(c0 > 0 && c0 === c1 && !l.length, `trong bài học: đổi cỡ, câu đang chọn còn nguyên (${c0}, ${c1}) ${l.join(', ')}`); await c.close();
    const d = await mo(390, 780, 'demo'); await d.di(B + '#/khoa-hoc/vstep-b1/buoi-1'); await d.p.click('.l-top .chip-guide'); await d.p.click('[data-dlg=cochu]'); await d.p.waitForTimeout(300); await d.p.click('.dlg [data-cochu="2"]'); await d.p.waitForTimeout(250); const l2 = await d.p.evaluate(DO); if (ANH) await d.p.screenshot({ path: ANH + '/hop-bai-390.png' });
    ok((await d.p.evaluate(() => App.coK())) === 1.21 && !l2.length, 'trong bài học trên điện thoại: chọn cỡ chữ ở hộp Liên hệ ' + l2.join(', ')); await d.c.close(); });
  for (const [w, h, m] of [[1366, 680, 2], [820, 1100, 2], [390, 780, 2]]) viec.push(async () => { /* đang làm đề thi thử: thanh đầu bài, khung đề */
    const { c, p, di } = await mo(w, h, 'demo', m), loi = []; await di(B + '#/thi-thu'); const D = await p.evaluate(() => ['VSTEP', 'APTIS'].map((k) => (App.MOCKS.find((x) => App.examOf(x) === k) || {}).id));
    for (const id of D) { await di(B + '#/thi-thu/' + id); await p.click('[data-act=start]'); await p.waitForSelector('.kd'); await p.waitForTimeout(300); const nut = await p.evaluate(() => { const e = document.querySelector('.exam-bar .cc-menu'); return !!e && e.offsetWidth > 0; }), dem = await p.evaluate(() => { const e = document.querySelector('.kd .o, .kd button, .kd label'); return !!e; }); (await p.evaluate(DO)).forEach((x) => loi.push(id + ': ' + x)); const cao = await p.evaluate(() => document.querySelector('.exam-bar').offsetHeight); if (cao > 120) loi.push(`${id}: thanh đề cao ${cao}px, nút rớt hàng`); if (!nut) loi.push(id + ': thiếu' + ' nút Cỡ chữ trên thanh đề'); if (!dem) loi.push(id + ': đề trống'); if (ANH) await p.screenshot({ path: `${ANH}/de-${w}-${id}.png` }); }
    ok(!loi.length && !p.loi.length, `${w}px: đang làm đề VSTEP, APTIS ở mức lớn nhất không tràn, không đè ` + loi.concat(p.loi).join('; ')); await c.close(); });
  viec.push(async () => { for (const f of ['admin.html', 'mentor.html']) for (const [w, h] of [[1366, 680], [390, 780]]) {
    const { c, p, di } = await mo(w, h, 'admin', 2); if (f === 'mentor.html') { await p.goto(G + f); await p.waitForSelector('.mp-login,.qtr-top', { timeout: 15000 }); await p.waitForTimeout(400); } else await di(G + f); const l = await p.evaluate(DO), n = await p.$('.qtr-top .cc-menu>summary'); let hop = true;
    if (n) { await n.click(); hop = await p.$eval('.cc-hop', (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= innerWidth; }); } if (ANH) await p.screenshot({ path: `${ANH}/${f[0]}-${w}.png` });
    ok(!l.length && hop && (n || f === 'mentor.html') && !p.loi.length, `${f} ${w}px, Rất lớn: không tràn, có nút ` + l.concat(p.loi).join(', ')); await c.close(); } });
  viec.push(async () => { const { c, p, di } = await mo(1366, 680, 'demo', 2); await di(B); const r = await p.evaluate(() => { App.DISPLAY.coChu = false; App.applyUiZoom(); return { z: document.documentElement.style.zoom, nut: App.coChuBtn() }; }); ok(r.z === '0.9' && r.nut === '', 'tắt ở admin › Cỡ hiển thị: về cỡ gọn 90%, không còn nút'); await c.close();
    const k = await mo(320, 640, 'demo', 2); await k.di(B); ok(!(await k.p.$('.cc-menu')) && (await k.p.evaluate(() => App.coK())) === 1, 'màn 320px: không còn chỗ để phóng thì không có nút'); await k.c.close(); });
  viec.push(async () => { for (const [w, h] of [[1366, 680], [390, 780]]) { const { c, p, di } = await mo(w, h, '', 2); await di(B); const that = await p.evaluate(() => document.documentElement.style.zoom); await c.route(/dist\/(?!.*\.css)/, (r) => r.abort()); await p.goto('about:blank'); await p.goto(B); await p.waitForTimeout(300); const cho = await p.evaluate(() => document.documentElement.style.zoom); ok(cho === that, `khách ${w}px: màn chờ và app cùng cỡ (${cho}, ${that})`); await c.close(); } });
  await Promise.all([0, 1, 2, 3].map(async () => { while (viec.length) { try { await viec.shift()(); } catch (e) { ok(false, 'dừng giữa chừng: ' + e.message.split('\n').slice(0, 3).join(' ')); } } }));
  await b.close(); console.log(hong ? hong + ' failed' : 'all passed'); process.exit(hong ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
