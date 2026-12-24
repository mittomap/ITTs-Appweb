/* Dò phần nổi (thanh ưu đãi, nút nổi, bong bóng bé, popup, thanh admin) chồng nhau hoặc che nút, chữ của trang.
   Chụp màn hình lúc 0,3s / 1s / 3s sau khi mở trang ở 375, 390, 1280, 1440, 1920px, rồi dò ở đầu, giữa, cuối trang.
   Dùng cho cả app và web giới thiệu. Xem quy trình ở docs/09-quy-trinh-audit-giao-dien.md. Ảnh lưu ở /tmp/fa. */
// Chạy: node scripts/float-audit.js <tên> <guest|admin> <url> [url...]   (admin = bật Sửa trực tiếp của app)
// Chụp 0.3s/1s/3s ở nhiều cỡ màn; dò phần nổi (fixed/sticky) chồng nhau, che nút/chữ lúc vừa tải, giữa trang, cuối trang.
const { chromium } = require('./chu-thuong.js');
const [name, role, ...urls] = process.argv.slice(2);
const VPS = [[375, 667], [390, 844], [1280, 720], [1440, 900], [1920, 1080]];
const probe = () => {
  const vis = (e) => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };
  const label = (e) => (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + '<' + e.tagName.toLowerCase() + '> "' + (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 40) + '"';
  const all = [...document.querySelectorAll('body *')];
  let fl = all.filter((e) => { const p = getComputedStyle(e).position; return (p === 'fixed' || p === 'sticky') && vis(e); });
  fl = fl.filter((e) => !fl.some((o) => o !== e && o.contains(e))); // chỉ lấy khối ngoài cùng
  const isHead = (e) => { const r = e.getBoundingClientRect(); return r.top <= 1 && r.width >= innerWidth * 0.6 && r.height < 130; };
  const isBar = (e) => { const r = e.getBoundingClientRect(); return r.width >= innerWidth * 0.6 && r.bottom >= innerHeight - 1 && r.height < 160; }; // thanh dưới (tab, tổng tiền): chỉ xét ở cuối trang
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const isSide = (e) => { const r = e.getBoundingClientRect(); return r.height >= innerHeight * 0.8; }; // thanh bên, khung app
  const out = [];
  const R = fl.map((e) => [e, e.getBoundingClientRect()]);
  for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) {
    const [a, ra] = R[i], [b, rb] = R[j];
    const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left), h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
    if (w > 6 && h > 6 && !isSide(a) && !isSide(b)) out.push('CHỒNG NHAU: ' + label(a) + ' ↔ ' + label(b) + ` (${Math.round(w)}×${Math.round(h)}px)`);
  }
  // phần nổi (không phải thanh đầu/thanh bên) che nút hoặc chữ của trang
  const floats = fl.filter((e) => !isHead(e) && !isSide(e) && (atEnd || !isBar(e)));
  const targets = all.filter((e) => !floats.some((f) => f.contains(e)) && !fl.some((f) => f.contains(e) && (isHead(f))) && vis(e) && (e.matches('a,button,input,select,textarea,[role=button]') || ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 2) && !e.closest('a,button'))));
  const hit = new Map();
  for (const t of targets) { const r = t.getBoundingClientRect(); const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 4, r.top + r.height / 2], [r.right - 4, r.top + r.height / 2]];
    for (const [x, y] of pts) { if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue; const top = document.elementFromPoint(x, y); const f = top && floats.find((f) => f.contains(top) && !f.contains(t)); if (f) { const k = label(f); hit.set(k, (hit.get(k) || []).concat(label(t))); break; } } }
  for (const [k, v] of hit) out.push('CHE NỘI DUNG: ' + k + ' che ' + v.length + ' chỗ, vd ' + v.slice(0, 3).join(' | '));
  // chữ quá nhỏ: cỡ thật trên màn = cỡ CSS × zoom của trang (cỡ hiển thị). Dưới 11px thật là khó đọc (docs/10)
  const zp = parseFloat(document.documentElement.style.zoom) || 1, tiny = new Map();
  for (const e of all) { if (!vis(e) || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const px = parseFloat(getComputedStyle(e).fontSize) * zp; if (px < 11) { const k = Math.round(px * 10) / 10 + 'px'; tiny.set(k, (tiny.get(k) || []).concat(label(e))); } }
  for (const [k, v] of tiny) out.push('CHỮ NHỎ ' + k + ': ' + v.length + ' chỗ, vd ' + v.slice(0, 3).join(' | '));
  return out;
};
(async () => {
  const b = await chromium.launch(); const report = [];
  for (const u of urls) for (const [w, h] of VPS) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 500, hasTouch: w < 500 });
    if (role === 'admin') await ctx.addInitScript(() => { try { localStorage.setItem('itts-admin-mode', '1'); } catch (e) {} });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.route(/script\.google/, (r) => r.abort());
    const t0 = Date.now(); await p.goto(u, { waitUntil: 'commit' });
    const tag = name + '-' + role + '-' + (u.split('/').slice(3).join('_').replace(/[#?=&\/.]+/g, '_') || 'home') + '-' + w;
    for (const ms of [300, 1000, 3000]) { await p.waitForTimeout(Math.max(0, ms - (Date.now() - t0))); await p.screenshot({ path: `/tmp/fa/${tag}-${ms}.jpg`, type: 'jpeg', quality: 50 });
      const f = await p.evaluate(probe).catch((e) => ['(lỗi dò: ' + e.message + ')']); f.forEach((x) => report.push(`${tag} @${ms}ms ${x}`)); }
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    for (const [k, y] of [['giữa', H / 2], ['cuối', H]]) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(700); const f = await p.evaluate(probe).catch((e) => ['(lỗi dò)']); f.forEach((x) => report.push(`${tag} @${k} ${x}`)); if (k === 'cuối') await p.screenshot({ path: `/tmp/fa/${tag}-cuoi.jpg`, type: 'jpeg', quality: 50 }); }
    errs.forEach((e) => report.push(`${tag} LỖI JS: ${e}`));
    await ctx.close();
  }
  await b.close(); console.log(report.join('\n') || 'không thấy vấn đề');
})();
