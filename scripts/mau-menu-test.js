/* Màu biểu tượng menu (docs/10 mục 67): mỗi mục một màu ở menu trái, thanh dưới điện thoại, bảng Thêm; không trùng nhau, đủ rõ trên nền trắng, bản lưu cũ chưa có màu vẫn mở được.
   Chạy: python3 scripts/may-chu.py & node scripts/mau-menu-test.js (~15 giây; ANH=/tmp/mau chụp từng màn, GOC=địa chỉ khác để chụp bản cũ) */
const { chromium } = require('./chu-thuong.js'), GOC = process.env.GOC || process.env.BASE || 'http://localhost:8765/', ANH = process.env.ANH;
if (ANH) require('fs').mkdirSync(ANH, { recursive: true });
let sai = 0; const ok = (d, t) => { console.log((d ? '✓ ' : '✗ ') + t); if (!d) sai++; };
const sang = (rgb) => { const c = rgb.match(/\d+/g).slice(0, 3).map((x) => x / 255).map((x) => (x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const tuongPhan = (a, b) => { const [x, y] = [sang(a), sang(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
(async () => {
  const b = await chromium.launch();
  const mo = async (w, h, hash, vai, cu) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: ANH ? 2 : 1, isMobile: w < 760, hasTouch: w < 760 }), p = await c.newPage();
    await p.addInitScript(([vai, cu]) => {
      localStorage.setItem('itts-tour-off', '1');
      sessionStorage.setItem('itts-login', vai ? 'u1' : ''); if (vai) { localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001'}])); const L = vai === 'chua' ? [] : ['vstep-b1', 'aptis-b1'], han = vai === 'het' ? 400 : 1; localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: L, profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: L.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 864e6 * han, months: 6, price: 1, paid: 1 })) } })); }
      if (cu) localStorage.setItem('itts-admin-draft', JSON.stringify({ DISPLAY: { uiZoom: 90, navMau: { home: '#123456' } } }));
    }, [vai, cu]);
    await p.goto(GOC + (hash || '')); await p.waitForSelector(w < 760 ? '.tabbar .tab svg' : vai ? '.side .nav-a svg' : '.g-tn'); await p.waitForTimeout(ANH ? 1200 : 300); return p;
  };
  const doc = (p, o) => p.$$eval(o, (L) => L.filter((x) => x.getClientRects().length).map((x) => { const s = x.querySelector(':scope>svg,:scope>.hw-ic>svg'); let n = x, nen = 'rgb(255, 255, 255)'; for (; n; n = n.parentElement) { const m = getComputedStyle(n).backgroundColor; if (!/, 0\)$/.test(m)) { nen = m.startsWith('rgb') ? m : nen; break; } } return { ten: x.textContent.trim().slice(0, 24), mau: getComputedStyle(s).color, nen, bien: x.style.getPropertyValue('--mi') }; }));
  const soi = (L, t, it) => { const M = new Set(L.map((x) => x.mau)); ok(L.length >= it && L.every((x) => x.bien), `${t}: ${L.length} mục đều có màu riêng`); ok(M.size === L.length, `${t}: không mục nào trùng màu`); const te = L.filter((x) => tuongPhan(x.mau, x.nen) < 2.9); ok(!te.length, `${t}: biểu tượng đủ rõ trên nền` + te.map((x) => ` [${x.ten} ${tuongPhan(x.mau, x.nen).toFixed(2)}]`).join('')); };
  const chup = (p, t) => ANH && p.screenshot({ path: `${ANH}/${t}.png` });
  const MUC = '.side>nav>.nav-a,.side .nav-cha';
  /* Trang chủ: các ô học thử, việc của bạn, module (.gt-s-ic) đứng cùng trang thì không trùng, không gần giống màu nhau (anh 30/12/2026) */
  const xa = (a, b) => { const lab = (t) => { const [r, g, u] = t.match(/\d+/g).slice(0, 3).map((x) => x / 255).map((x) => (x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4)), l = Math.cbrt(.4122 * r + .5363 * g + .0515 * u), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * u), s = Math.cbrt(.0883 * r + .2817 * g + .63 * u); return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s]; }; const [x, y] = [lab(a), lab(b)]; return Math.hypot(...x.map((v, i) => v - y[i])); };
  const nha = async (vai, w, it) => { const p = await mo(w, w < 760 ? 844 : 900, '', vai), t = `Trang chủ ${vai === 'chua' ? 'chưa mua' : vai === 'het' ? 'hết hạn' : 'đang học'} ${w}px`; await p.waitForSelector('.gt-s-ic,.gm-card').catch(() => {}); await p.waitForTimeout(300); if (ANH) await p.screenshot({ path: `${ANH}/nha-${vai}-${w}.png`, fullPage: true });
    const L = await p.$$eval('.gt-s-ic,.gm-card>div:first-child>span', (E) => E.filter((x) => x.getClientRects().length).map((x) => ({ ten: (x.closest('a,.gm-card').querySelector('b,h3') || x).textContent.trim().slice(0, 24), mau: getComputedStyle(x).color })));
    const gan = L.flatMap((a, i) => L.slice(i + 1).filter((b) => xa(a.mau, b.mau) < .06).map((b) => `${a.ten} ~ ${b.ten}`)); ok(L.length >= it && !gan.length, `${t}: ${L.length} biểu tượng, mỗi cái một màu` + gan.map((x) => ` [${x}]`).join('')); };
  if (!GOC.includes('8766')) { const p = await mo(1440, 900, '', 1), D = await p.evaluate(() => Object.values(App.MODULES).map((M) => [M.name, M.color]).concat(Object.keys(App.DISPLAY.navMau).map((k) => [k, App.DISPLAY.navMau[k]]))), rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(','); const gan = D.flatMap((a, i) => D.slice(i + 1).filter((b) => xa(rgb(a[1]), rgb(b[1])) < .06).map((b) => a[0] + ' ~ ' + b[0])); ok(!gan.length, 'Sáu module và mọi mục menu: không màu nào gần giống nhau ' + gan.join('; ')); }
  await Promise.all([
    nha('chua', 1440, 5), nha('chua', 390, 5), nha('het', 1440, 3), nha('hoc', 1440, 1),
    ...[['mt', 1440, 900, ''], ['mt-module', 1440, 900, 'module/'], ['mt-khoa', 1440, 900, 'khoa-hoc/'], ['bang', 900, 1100, '']].map(async ([t, w, h, hash]) => { const p = await mo(w, h, hash, 1); await chup(p, t); soi(await doc(p, MUC), `Menu trái ${w}px /${hash}`, 9); if (w < 1024) return; const con = await doc(p, '.side [data-nhanh=practice] .nav-con .nav-a'); ok(con.length >= 2 && con.every((x) => x.bien), `Menu trái ${w}px /${hash}: ${con.length} mục con của Luyện tập đều có biểu tượng màu`); soi(await doc(p, '.side>nav>.nav-a,.side .nav-cha,.side .nav-con .nav-a'), `Menu trái ${w}px /${hash}, cả mục con`, 11); }),
    (async () => { const p = await mo(390, 844, '', 1); await chup(p, 'dt'); soi(await doc(p, '.tabbar a.tab'), 'Thanh dưới điện thoại', 4); await p.click('[data-hub=more]'); await p.waitForSelector('.hb-row'); await p.waitForTimeout(500); await chup(p, 'dt-them'); soi(await doc(p, '.hb-row'), 'Bảng Thêm', 5); })(),
    (async () => { const p = await mo(390, 844, 'khoa-hoc/', 0); await chup(p, 'dt-khach'); soi(await doc(p, '.tabbar a.tab'), 'Khách, điện thoại', 2); })(),
    (async () => { if (ANH) return; const p = await mo(1440, 900, '', 1, 1), L = await doc(p, MUC); ok(L[0].mau === 'rgb(18, 52, 86)', 'Đổi màu Trang chủ trong admin: menu theo màu mới'); ok(L.every((x) => x.bien), 'Bản lưu thiếu màu các mục khác: tự lấy màu mặc định'); })()
  ]);
  /* Trang quản trị, Cổng Mentor: mỗi mục, mỗi nhóm một màu (DISPLAY.navMauQt) */
  if (!GOC.includes('8766')) await Promise.all([['admin', 1440, 'admin.html', 12], ['admin', 390, 'admin.html', 12], ['mentor', 1440, 'mentor.html', 6], ['mentor', 390, 'mentor.html', 6]].map(async ([ai, w, tr, so]) => {
    const M = require('./may-chu-gia')(), c = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 760, hasTouch: w < 760, deviceScaleFactor: ANH ? 2 : 1 }); await M.noi(c);
    await c.addInitScript(() => { try { localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); } catch (e) { /* trang trống */ } });
    const p = await c.newPage(); await p.goto(GOC + tr); if (ai === 'mentor') { await p.fill('#mp-code', 'MT-THU-TEST-0001'); await p.press('#mp-code', 'Enter'); } await p.waitForSelector('.qtr-side', { state: 'attached' }); if (w < 760) await p.click('.qtr-menu'); await p.waitForTimeout(700); await chup(p, `${ai}-${w}`);
    const L = await doc(p, '.qtr-g0>.qtr-ni,.qtr-gh'), t = `${ai === 'admin' ? 'Trang quản trị' : 'Cổng Mentor'} ${w}px`, rgb = (x) => x.mau.match(/\d+/g).slice(0, 3).join(','); soi(L, t, so); const gan = L.flatMap((a, i) => L.slice(i + 1).filter((b) => xa(rgb(a), rgb(b)) < .06).map((b) => a.ten + ' ~ ' + b.ten)); ok(!gan.length, `${t}: không màu nào gần giống nhau ` + gan.join('; '));
    if (ai === 'admin' && w > 760) { await p.click('.qtr-gh'); await p.waitForTimeout(300); await chup(p, 'admin-mo-nhom'); }
  }));
  await b.close(); console.log(sai ? `${sai} lỗi` : 'Đạt'); process.exit(sai ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
