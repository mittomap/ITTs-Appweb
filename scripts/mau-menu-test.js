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
    ...[[1440, 1], [390, 1], [1440, 0]].map(async ([w, vai]) => { const p = await mo(w, 900, '', vai); await p.evaluate(() => { App.helpSheet(); }); await p.waitForSelector('.hb-row'); await p.waitForTimeout(500); await chup(p, `tro-giup-${w}-${vai}`); const L = (await doc(p, '.hb-row')).filter((x) => !/Zalo/.test(x.ten)); soi(L, `Hộp Liên hệ trung tâm ${w}px ${vai ? 'học viên' : 'khách'}`, vai ? 4 : 2); }),
    (async () => { const p = await mo(390, 844, 'khoa-hoc/', 0); await chup(p, 'dt-khach'); soi(await doc(p, '.tabbar a.tab'), 'Khách, điện thoại', 2); })(),
    (async () => { if (ANH) return; const p = await mo(1440, 900, '', 1, 1), L = await doc(p, MUC); ok(L[0].mau === 'rgb(18, 52, 86)', 'Đổi màu Trang chủ trong admin: menu theo màu mới'); ok(L.every((x) => x.bien), 'Bản lưu thiếu màu các mục khác: tự lấy màu mặc định'); })()
  ]);
  /* Trang quản trị, Cổng Mentor: mỗi mục, mỗi nhóm một màu (DISPLAY.navMauQt) */
  if (!GOC.includes('8766')) await Promise.all([['admin', 1440, 'admin.html', 12], ['admin', 390, 'admin.html', 12], ['mentor', 1440, 'mentor.html', 6], ['mentor', 390, 'mentor.html', 6]].map(async ([ai, w, tr, so]) => {
    const M = require('./may-chu-gia')(), c = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 760, hasTouch: w < 760, deviceScaleFactor: ANH ? 2 : 1 }); await M.noi(c);
    await c.addInitScript(() => { try { localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); } catch (e) { /* trang trống */ } });
    const p = await c.newPage(); await p.goto(GOC + tr); if (ai === 'mentor') { await p.fill('#mp-code', 'MT-THU-TEST-0001'); await p.press('#mp-code', 'Enter'); } await p.waitForSelector('.qtr-side', { state: 'attached' }); if (w < 760) await p.click('.qtr-menu'); await p.waitForTimeout(700); await chup(p, `${ai}-${w}`);
    const L = await doc(p, '.qtr-g0>.qtr-ni,.qtr-gh'), t = `${ai === 'admin' ? 'Trang quản trị' : 'Cổng Mentor'} ${w}px`, rgb = (x) => x.mau.match(/\d+/g).slice(0, 3).join(','); soi(L, t, so); const gan = L.flatMap((a, i) => L.slice(i + 1).filter((b) => xa(rgb(a), rgb(b)) < .06).map((b) => a.ten + ' ~ ' + b.ten)); ok(!gan.length, `${t}: không màu nào gần giống nhau ` + gan.join('; '));
    if (ai === 'admin') { const n = await p.$$eval('.qtr-gh', (E) => E.length), loi = []; let dem = 0; /* mục con: đủ hình, không trùng hình trong nhóm, màu theo nhóm */
      for (let i = 0; i < n; i++) { await p.evaluate((i) => { const b = document.querySelectorAll('.qtr-gh')[i]; if (!b.parentElement.classList.contains('open')) b.click(); }, i); await p.waitForTimeout(150);
        const r = await p.evaluate((i) => { const g = document.querySelectorAll('.qtr-gh')[i], m = (x) => getComputedStyle(x).color, C = [...g.parentElement.querySelectorAll('.qtr-gi .qtr-ni')].map((a) => { const s = a.querySelector(':scope>svg:first-child'); return { t: a.innerText.trim(), h: s ? s.innerHTML : '', thay: !!s && s.getBoundingClientRect().width > 12, dung: !!s && m(s) === m(g.querySelector('svg')), cat: (() => { const x = a.querySelector('span'); return x.scrollWidth > x.clientWidth + 1; })() }; }); return { ten: g.innerText.trim(), C }; }, i);
        dem += r.C.length; r.C.forEach((x, k) => { if (!x.thay || !x.dung) loi.push(r.ten + ' › ' + x.t + ': thiếu hình hoặc sai màu'); if (r.C.findIndex((y) => y.h === x.h) !== k) loi.push(r.ten + ' › ' + x.t + ': trùng hình'); if (process.env.CAT && x.cat) console.log('  cắt chữ:', x.t); }); await chup(p, `con-${w}-${i}`); }
      ok(dem > 25 && !loi.length, `${t}: ${dem} mục con đều có biểu tượng, màu theo nhóm ` + loi.join('; ')); }
    if (ai === 'admin' && w > 760) { await p.click('.qtr-gh'); await p.waitForTimeout(300); await chup(p, 'admin-mo-nhom'); }
  }));
  /* Trang quản trị mở sẵn mà máy chủ có bản mới: tự tải lại một lần, đúng trang đang xem; đang gõ dở thì không */
  if (!GOC.includes('8766')) await Promise.all([0, 1].map(async (go) => { const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); let tai = 0, so = 'cu'; await p.route(/version\.json/, (r) => (so === 'cu' ? r.continue() : r.fulfill({ contentType: 'application/json', body: '{"v":"9999999999"}' })));
    await p.goto(GOC + 'admin.html#/bang-gia'); await p.waitForSelector('.qtr-gh'); await p.waitForTimeout(2500); p.on('load', () => tai++); so = 'moi'; await p.evaluate((x) => { const n = Date.now; Date.now = () => n() + 12e4; if (x) document.querySelector('#qtr-content').dispatchEvent(new Event('input', { bubbles: true })); document.dispatchEvent(new Event('visibilitychange')); }, go); await p.waitForTimeout(6000);
    ok(go ? tai === 0 : tai === 1 && /bang-gia/.test(p.url()), go ? 'Có bản mới, đang gõ dở: không tải lại' : `Có bản mới: trang quản trị tự tải lại một lần, đúng trang đang xem (${tai} lần)`); }));
  /* Form tư vấn: ba nhóm câu, ba màu ô đang chọn, không màu nào là đỏ của nút chính, chữ trắng đọc rõ (docs/10 mục 77) */
  if (!GOC.includes('8766')) await Promise.all([[1440, 1, 'chon-lo-trinh', '.tv-bo'], [390, 0, 'tu-van', '.gx-qcol'], [1440, 0, '', '.gx-pills']].map(async ([w, vai, tr, cho]) => {
    const S = { exam: 'APTIS', goal: 'B1', now: 'A1', nowMode: 'self', whenMode: 'range', when: 13, hpd: 1, focus: 'app', tk: { exam: 1, goal: 1, now: 1, when: 1, hpd: 1 }, gf: { goal: 1, now: 1, when: 1, hpd: 1 } }, M = {}; let p, nut = '';
    for (const buoc of tr === 'tu-van' ? ['exam', 'goal', 'now', 'when', 'hpd'] : ['']) {
      const c = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 760, hasTouch: w < 760 }); p = await c.newPage();
      await p.addInitScript(([S, vai, buoc]) => { localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-goal~khach', JSON.stringify(S)); localStorage.setItem('itts-goal~uu1', JSON.stringify(S)); sessionStorage.setItem('itts-login', vai ? 'u1' : ''); if (buoc) sessionStorage.setItem('itts-gf-step', buoc); if (vai) localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001' }])); }, [S, vai, buoc]);
      await p.goto(GOC + (tr ? '#/' + tr : '')); await p.waitForSelector(cho); await p.waitForTimeout(500);
      if (buoc) { const n = await p.$(`[data-gxstep=${buoc}]`); if (n) { await n.evaluate((x) => x.click()); await p.waitForTimeout(500); } }
      const r = await p.evaluate(() => { const o = [...document.querySelectorAll('[role=radio][aria-checked=true]')].filter((e) => e.getClientRects().length).map((e) => { const d = e.dataset, k = d.gq || d.gf || (d.gxoex ? 'exam' : d.gxog ? 'goal' : d.gxon ? 'now' : d.gxoh ? 'hpd' : ''); return [k === 'whenPick' ? 'when' : k, getComputedStyle(e).backgroundColor, getComputedStyle(e).color]; }).filter((x) => x[0]), n = [...document.querySelectorAll('.b-r')].find((e) => e.getClientRects().length); return { o, n: n ? getComputedStyle(n).backgroundColor : '' }; });
      r.o.forEach(([k, m, chu]) => { M[k] = [m, chu]; }); nut = r.n || nut;
    }
    const t = `Form tư vấn ${vai ? 'tài khoản' : tr ? 'khách' : 'màn mở đầu'} ${w}px`, m = (k) => (M[k] || [])[0], nhom = [m('exam'), m('now'), m('hpd')];
    ok(nhom.every(Boolean) && new Set(nhom).size === 3 && m('goal') === m('exam') && (!tr || m('when') === m('hpd')), `${t}: đúng ba màu theo ba nhóm câu ${JSON.stringify(Object.fromEntries(Object.entries(M).map(([k, v]) => [k, v[0]])))}`);
    ok((!!nut || w < 760) && !nhom.includes(nut), `${t}: không trùng màu nút chính`); ok(Object.values(M).every((x) => tuongPhan(x[1], x[0]) >= 4.5), `${t}: chữ trong ô đang chọn đọc rõ`);
  }));
  /* Lộ trình: mỗi ngày trong tuần đang chọn một màu sáng (docs/10 mục 81) */
  if (!GOC.includes('8766')) await Promise.all([1440, 390].map(async (w) => {
    const p = await mo(w, 900, '', 1), t = `Ngày học trong tuần ${w}px`; await p.evaluate(() => { location.hash = '#/lo-trinh'; }); await p.waitForSelector('[data-dwd]'); await p.waitForTimeout(500);
    for (const x of await p.$$('[data-dwd][aria-pressed=false]')) { await x.evaluate((e) => e.click()); await p.waitForTimeout(200); }
    const doc7 = () => p.$$eval('[data-dwd]', (L) => L.map((e) => [e.dataset.dwd, getComputedStyle(e).backgroundColor, getComputedStyle(e).color, e.getAttribute('aria-pressed')])); await p.waitForTimeout(400); const L = await doc7(); if (ANH) await (await p.$('#pl-set')).screenshot({ path: `${ANH}/ngay-${w}.png` });
    ok(L.length === 7 && L.every((x) => x[3] === 'true') && !L.some((x, i) => L.slice(i + 1).some((y) => xa(x[1], y[1]) < .06)), `${t}: bảy ngày bảy màu khác hẳn nhau`); ok(L.every((x) => tuongPhan(x[2], x[1]) >= 7 && sang(x[1]) > .35), `${t}: màu sáng, chữ đọc rõ`);
    await p.$eval('[data-dwd="3"]', (e) => e.click()); await p.waitForTimeout(500); const S = await doc7(); ok(S[2][3] === 'false' && !L.some((x) => x[1] === S[2][1]), `${t}: bỏ chọn thì ô trắng lại`); if (ANH) await (await p.$('#pl-set')).screenshot({ path: `${ANH}/ngay-bo-${w}.png` });
    const do1 = await p.$eval('[data-dmins][aria-pressed=true]', (e) => getComputedStyle(e).backgroundColor); ok(xa(do1, 'rgb(200,16,46)') < .08, `${t}: Thời gian học mỗi ngày vẫn đỏ`); }));
  await b.close(); console.log(sai ? `${sai} lỗi` : 'Đạt'); process.exit(sai ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
