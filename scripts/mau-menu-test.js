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
      sessionStorage.setItem('itts-login', vai ? 'u1' : ''); if (vai) { localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001'}])); const L = ['vstep-b1', 'aptis-b1']; localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: L, profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: L.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 864e6, months: 6, price: 1, paid: 1 })) } })); }
      if (cu) localStorage.setItem('itts-admin-draft', JSON.stringify({ DISPLAY: { uiZoom: 90, navMau: { home: '#123456' } } }));
    }, [vai, cu]);
    await p.goto(GOC + (hash || '')); await p.waitForSelector(w < 760 ? '.tabbar .tab svg' : vai ? '.side .nav-a svg' : '.g-tn'); await p.waitForTimeout(ANH ? 1200 : 300); return p;
  };
  const doc = (p, o) => p.$$eval(o, (L) => L.filter((x) => x.getClientRects().length).map((x) => { const s = x.querySelector(':scope>svg,:scope>.hw-ic>svg'); let n = x, nen = 'rgb(255, 255, 255)'; for (; n; n = n.parentElement) { const m = getComputedStyle(n).backgroundColor; if (!/, 0\)$/.test(m)) { nen = m.startsWith('rgb') ? m : nen; break; } } return { ten: x.textContent.trim().slice(0, 24), mau: getComputedStyle(s).color, nen, bien: x.style.getPropertyValue('--mi') }; }));
  const soi = (L, t, it) => { const M = new Set(L.map((x) => x.mau)); ok(L.length >= it && L.every((x) => x.bien), `${t}: ${L.length} mục đều có màu riêng`); ok(M.size === L.length, `${t}: không mục nào trùng màu`); const te = L.filter((x) => tuongPhan(x.mau, x.nen) < 2.9); ok(!te.length, `${t}: biểu tượng đủ rõ trên nền` + te.map((x) => ` [${x.ten} ${tuongPhan(x.mau, x.nen).toFixed(2)}]`).join('')); };
  const chup = (p, t) => ANH && p.screenshot({ path: `${ANH}/${t}.png` });
  const MUC = '.side>nav>.nav-a,.side .nav-cha';
  await Promise.all([
    ...[['mt', 1440, 900, ''], ['mt-module', 1440, 900, 'module/'], ['mt-khoa', 1440, 900, 'khoa-hoc/'], ['bang', 900, 1100, '']].map(async ([t, w, h, hash]) => { const p = await mo(w, h, hash, 1); await chup(p, t); soi(await doc(p, MUC), `Menu trái ${w}px /${hash}`, 9); }),
    (async () => { const p = await mo(390, 844, '', 1); await chup(p, 'dt'); soi(await doc(p, '.tabbar a.tab'), 'Thanh dưới điện thoại', 4); await p.click('[data-hub=more]'); await p.waitForSelector('.hb-row'); await p.waitForTimeout(500); await chup(p, 'dt-them'); soi(await doc(p, '.hb-row'), 'Bảng Thêm', 5); })(),
    (async () => { const p = await mo(390, 844, 'khoa-hoc/', 0); await chup(p, 'dt-khach'); soi(await doc(p, '.tabbar a.tab'), 'Khách, điện thoại', 2); })(),
    (async () => { if (ANH) return; const p = await mo(1440, 900, '', 1, 1), L = await doc(p, MUC); ok(L[0].mau === 'rgb(18, 52, 86)', 'Đổi màu Trang chủ trong admin: menu theo màu mới'); ok(L.every((x) => x.bien), 'Bản lưu thiếu màu các mục khác: tự lấy màu mặc định'); })()
  ]);
  await b.close(); console.log(sai ? `${sai} lỗi` : 'Đạt'); process.exit(sai ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
