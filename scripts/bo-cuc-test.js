/* Bố cục theo mắt người lướt (docs/14 mục 4): chỗ chọn đứng trước kết quả, không nằm ở góc, bấm thấy ngay; vẽ lại màn không trắng trang; ô chữ trong admin không hiện mã.
   Bản gọn của bo-cuc.js: vài loại người dùng, hai cỡ màn. Bản đủ mọi loại, mọi cỡ: node scripts/bo-cuc.js.
   Chạy: python3 scripts/may-chu.py & node scripts/bo-cuc-test.js */
const { chromium } = require('./chu-thuong.js').hienThu(), path = require('path'), { spawnSync } = require('child_process');
const B = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, '');
let loi = 0; const kiem = (ok, t) => { console.log((ok ? 'ok    ' : 'FAIL  ') + t); if (!ok) loi++; };
{ /* Nút .btn không có kiểu màu (hoặc gõ nhầm tên kiểu, vd b-sm) thì chữ trắng trên nền xám, nhìn như bị khóa (dải báo Hỏi Mentor, anh 24/12/2026) */
  const fs = require('fs'), sai = [], css = fs.readFileSync(path.join(__dirname, '../src/css/app.css'), 'utf8'), co = new Set((css.match(/\.b-[a-z]+/g) || []).map((x) => x.slice(1)));
  const di = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((f) => { const q = path.join(d, f.name); if (f.isDirectory()) return di(q); if (!/\.js$/.test(f.name)) return;
    (fs.readFileSync(q, 'utf8').match(/class="btn(?: [\w -]*)?"/g) || []).forEach((m) => { const k = m.slice(7, -1).split(' ').filter((x) => /^b-/.test(x)); if (!k.length || k.some((x) => !co.has(x))) sai.push(f.name + ' ' + m); }); });
  di(path.join(__dirname, '../src')); kiem(!sai.length, 'Mọi nút .btn có kiểu màu đang có trong app.css' + (sai.length ? ': ' + sai.slice(0, 5).join(', ') : '')); }
(async () => {
  const b = await chromium.launch();
  { /* Vẽ lại khung (mở danh hiệu, đổi bé, đồng bộ xong) thì ruột trang phải còn */
    const p = await b.newPage({ viewport: { width: 1366, height: 700 } }); await p.route(/script\.google/, (r) => r.abort());
    await p.goto(B + 'index.html');
    await p.evaluate(() => { localStorage.clear(); sessionStorage.setItem('itts-login', 'bc1'); localStorage.setItem('itts-tour-off', '1');
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'bc1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~ubc1', JSON.stringify({ ownedCourses: ['vstep-b1'], course: 'vstep-b1', invoices: [{ name: 'vstep-b1', cid: 'vstep-b1', kind: 'Khóa học', at: Date.now() - 864e6, months: 6, price: 1, paid: 1 }] })); });
    await p.reload(); await p.waitForTimeout(600); const trang = [];
    for (const h of ['#/', '#/khoa-hoc', '#/lo-trinh', '#/tien-do', '#/luyen-tap', '#/luyen-tap/nhanh', '#/thi-thu', '#/module', '#/module/shadowing', '#/module/cau-mau', '#/module/tranh', '#/module/tu-vung', '#/so-tay', '#/ho-so', '#/hoi-mentor']) {
      await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(350);
      const n = await p.evaluate(() => { const v = () => (document.getElementById('view') || document.body).innerText.trim().length, a = v(); App.rerenderView(); return [a, v()]; });
      if (n[0] > 40 && n[1] < n[0] * 0.5) trang.push(`${h} ${n[0]} còn ${n[1]} chữ`);
    }
    kiem(!trang.length, 'vẽ lại màn không làm trắng trang' + (trang.length ? ': ' + trang.join('; ') : '')); await p.close(); }
  { /* Ô chữ trong admin: tên ô phải là tiếng Việt, không phải mã */
    const p = await b.newPage({ viewport: { width: 1366, height: 700 } }); await p.route(/script\.google/, (r) => r.abort());
    await p.goto(B + 'admin.html'); await p.evaluate(() => { sessionStorage.setItem('itts-login', 'admin'); localStorage.setItem('itts-admin-tour-off', '1'); });
    await p.goto(B + 'admin.html#/chu-giao-dien'); await p.reload(); await p.waitForTimeout(2000);
    const r = await p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); const L = [...document.querySelectorAll('.qtr-content label, .qtr-content .qtr-f')].map((l) => ((l.querySelector('span,b') || l).textContent || '').trim()); return { n: L.length, x: L.filter((t) => /^[a-z]+([A-Z0-9_][A-Za-z0-9_]*)+$/.test(t)) }; });
    kiem(r.n > 100 && !r.x.length, `admin › Chữ giao diện: ${r.n} ô, không ô nào hiện mã` + (r.x.length ? ': ' + r.x.slice(0, 8).join(', ') : '')); await p.close(); }
  { /* Ảnh màn app phải nằm trong khung điện thoại, đúng kỳ thi đang chọn; tên bài trên thanh đầu bài không bị bóp hẹp (docs/10 mục 55) */
    for (const w of [320, 390, 1280]) { const p = await (await b.newContext({ viewport: { width: w, height: 800 } })).newPage(); await p.route(/script\.google/, (r) => r.abort());
      await p.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); if (/hoc-thu/.test(location.href)) sessionStorage.setItem('itts-login', ''); else sessionStorage.removeItem('itts-login'); /* trang Học thử chỉ dành cho khách */ }); await p.goto(B + 'index.html#/hoc-thu'); const hong = [];
      for (const e of ['VSTEP', 'APTIS', 'TOEIC']) { await p.locator(`[data-gtex=${e}]`).first().click(); await p.waitForTimeout(400);
        hong.push(...await p.evaluate((e) => [...document.querySelectorAll('.gx-ti img')].filter((i) => i.offsetParent).flatMap((i) => { const s = i.getAttribute('src') || '', k = /(vstep|aptis|toeic)/.exec(s);
          return [!i.closest('.gx-thb .gx-dev.ph') && 'thiếu khung ' + s, k && k[1] !== e.toLowerCase() && e + ' hiện ảnh ' + s].filter(Boolean); }), e)); }
      kiem(!hong.length, `Học thử ${w}px: ảnh có khung, đúng kỳ thi` + (hong.length ? ': ' + hong.slice(0, 4).join('; ') : ''));
      if (w < 400) { await p.goto('about:blank'); await p.goto(B + 'index.html#/luyen-tap/doc/de-4/khong-bam-gio'); await p.waitForSelector('.rl-exam');
        const r = await p.evaluate(() => { const t = [...document.querySelectorAll('.exam-bar *')].find((e) => !e.children.length && /Bài đọc \d+/.test(e.textContent)); if (!t) return null; const g = document.createRange(); g.selectNodeContents(t); return new Set([...g.getClientRects()].map((x) => Math.round(x.top))).size; });
        kiem(r === 1, `thanh đầu bài ${w}px: tên bài nằm một hàng (${r === null ? 'không thấy tên bài' : r + ' hàng'})`);
        const v = await p.evaluate(() => [...document.querySelectorAll('.rl-exam, .rl-exam *')].flatMap((e) => ['::before', '::after'].filter((x) => { const c = getComputedStyle(e, x); if (c.content === 'none' || c.display === 'none' || c.position !== 'absolute') return false;
          for (let q = e; q && q !== document.body; q = q.parentElement) { const z = getComputedStyle(q); if (z.position !== 'static' || z.transform !== 'none') return false; } return true; }).map((x) => e.className + x)));
        kiem(!v.length, `bài đọc ${w}px: không có dải mờ rơi giữa màn` + (v.length ? ': ' + v.join(', ') : '')); }
      await p.context().close(); } }
  await b.close();
  const q = spawnSync(process.execPath, [path.join(__dirname, 'bo-cuc.js'), 'khach,vstep,toeic', 'laptop,dt'], { stdio: 'inherit' }); kiem(q.status === 0, 'chỗ chọn ở trên, kết quả ở dưới, không nằm ở góc (bo-cuc.js)');
  console.log(loi ? loi + ' lỗi' : 'all passed'); process.exit(loi ? 1 : 0);
})();
