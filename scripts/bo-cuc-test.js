/* Bố cục theo mắt người lướt (docs/14 mục 4): chỗ chọn đứng trước kết quả, không nằm ở góc, bấm thấy ngay; vẽ lại màn không trắng trang; ô chữ trong admin không hiện mã.
   Bản gọn của bo-cuc.js: vài loại người dùng, hai cỡ màn. Bản đủ mọi loại, mọi cỡ: node scripts/bo-cuc.js.
   Chạy: python3 -m http.server 8765 & node scripts/bo-cuc-test.js */
const { chromium } = require('playwright'), path = require('path'), { spawnSync } = require('child_process');
const B = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, '');
let loi = 0; const kiem = (ok, t) => { console.log((ok ? 'ok    ' : 'FAIL  ') + t); if (!ok) loi++; };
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
  await b.close();
  const q = spawnSync(process.execPath, [path.join(__dirname, 'bo-cuc.js'), 'khach,vstep,toeic', 'laptop,dt'], { stdio: 'inherit' }); kiem(q.status === 0, 'chỗ chọn ở trên, kết quả ở dưới, không nằm ở góc (bo-cuc.js)');
  console.log(loi ? loi + ' lỗi' : 'all passed'); process.exit(loi ? 1 : 0);
})();
