/* Chụp ảnh cho Sổ tay hướng dẫn bằng ảnh.
   1. Đóng gói app (scripts/build.sh) để ảnh đúng giao diện mới nhất.
   2. Đọc chữ sổ tay (A.GUIDEBOOK, A.GUIDEBOOK_BOOKS) từ app, chụp từng trang theo shots.js (độ nét gấp đôi, JPEG),
      tìm vị trí từng "chỗ chỉ" của các dòng giải thích trên ảnh.
   3. Ghi src/js/data/guidebook-shots.js (ảnh + vị trí số), huong-dan/img/*.jpg và bản in huong-dan/index.html (cả hai cuốn, in ra PDF được),
      rồi đóng gói lại để app có dữ liệu ảnh mới.
   Chạy ở thư mục gốc: python3 scripts/may-chu.py &  node scripts/guidebook/build.js
   Biến ONLY=ma-trang,ma-trang chỉ chụp lại vài trang (giữ ảnh các trang khác). */
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const { chromium } = require('../chu-thuong.js');
const SHOTS = require('./shots.js');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(ROOT, 'huong-dan'), IMG = path.join(OUT, 'img');
const DATA = path.join(ROOT, 'src/js/data/guidebook-shots.js');
const BASE = (process.env.BASE || 'http://localhost:8765/').replace(/\/?$/, '/');
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean);
const VP = { d: { width: 1280, height: 800 }, m: { width: 390, height: 844 } };

/* Tìm phần tử của một "chỗ chỉ" (chạy trong trang) */
function findAt(spec) {
  const W = innerWidth, H = innerHeight;
  const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 2 && r.height > 2 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity !== 0; };
  const area = (e) => { const r = e.getBoundingClientRect(); return r.width * r.height; };
  const byText = (t) => {
    const n = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase(), want = n(t);
    const L = [...document.querySelectorAll('body *:not(script):not(style)')].filter((e) => !(e.closest('svg')) && n(e.textContent).includes(want) && vis(e));
    L.sort((a, b) => area(a) - area(b)); return L[0] || null;
  };
  let el = null;
  if (/^text:/.test(spec)) el = byText(spec.slice(5));
  else if (/^box:/.test(spec)) { const t = byText(spec.slice(4)); el = t && t.closest('.sess-row, .card, .dlg, article, li, section, [class*="card"], [class*="-item"], .tour-card, aside'); }
  else if (/^css:/.test(spec)) { try { el = [...document.querySelectorAll(spec.slice(4).replace(/\bad-(?=[a-zA-Z0-9])/g, 'qtr-'))].find(vis) || null; } catch (e) { el = null; } }
  else el = [...document.querySelectorAll(`[data-tour-at="${spec}"]`)].find(vis) || null;
  return el;
}

(async () => {
  console.log('Đóng gói app...'); execSync('./scripts/build.sh', { cwd: ROOT, stdio: 'inherit' });
  fs.mkdirSync(IMG, { recursive: true });
  let old = {}; try { const m = fs.readFileSync(DATA, 'utf8').match(/GUIDEBOOK_SHOTS = (\{[\s\S]*\});/); old = m ? JSON.parse(m[1]) : {}; } catch (e) { old = {}; }
  const browser = await chromium.launch();
  const ctxFor = (vp, h) => browser.newContext({ viewport: { width: VP[vp].width, height: h || VP[vp].height }, deviceScaleFactor: 2, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', isMobile: vp === 'm', hasTouch: vp === 'm' });
  const c0 = await ctxFor('d'), p0 = await c0.newPage();
  await p0.goto(BASE + 'index.html#/'); await p0.waitForTimeout(800);
  const D = await p0.evaluate(() => ({ pages: App.GUIDEBOOK, books: App.GUIDEBOOK_BOOKS, pct: App.RULES.unlockPct }));
  await c0.close();
  const out = {}; let miss = 0;
  for (const pg of D.pages) {
    if (pg.on === false) continue;
    if (ONLY.length && !ONLY.includes(pg.id)) { if (old[pg.id]) out[pg.id] = old[pg.id]; continue; }
    const app = pg.book === 'quan-tri' ? 'admin.html' : 'index.html';
    const list = SHOTS[pg.id] || (pg.book === 'quan-tri' ? [{ app, route: pg.open || '#/tong-quan', vp: 'd' }] : [{ app, route: pg.open || '#/', vp: 'd' }, { app, route: pg.open || '#/', vp: 'm' }]);
    const ats = (pg.items || []).map((it) => it[2]).filter(Boolean);
    const figs = []; let g = 0;
    for (const [k, sh0] of list.entries()) {
      const sh = Object.assign({ app }, sh0); if (sh.vp !== 'm') g++;
      const ctx = await ctxFor(sh.vp, sh.h), p = await ctx.newPage();
      /* Ảnh Sổ tay chụp bản demo: máy chủ Apps Script trả lời như Sheet đăng ký chưa có mentor.gs */
      await p.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }));
      p.on('pageerror', (e) => console.log(`  [${pg.id}] lỗi trang:`, e.message));
      await p.addInitScript(require('../ngay-chup.js'));
      if (pg.mua === 1) await p.addInitScript(() => { window.ITTS_MUA_THU = 1; }); /* trang tả cách mua trên app: chụp như lúc cho mua (A.muaOn), dù đang tạm tắt */
      if (pg.id !== 'video-toeic') await p.addInitScript(() => sessionStorage.setItem('itts-nhu-hv', '1')); /* thấy như học viên: không lộ kỳ thi đang ẩn (A.xemDu); trang đó chụp ở bài TOEIC nên cần thấy đủ */
      if (sh.ss) await p.addInitScript((o) => Object.entries(o).forEach(([a, b]) => sessionStorage.setItem(a, b)), sh.ss); /* vd { 'itts-login': '' } = chụp vai khách */
      if (sh.ls) { await p.goto(BASE + sh.app); await p.evaluate((o) => Object.entries(o).forEach(([a, b]) => localStorage.setItem(a, b)), sh.ls); }
      await p.goto(BASE + sh.app + (sh.query || '') + (sh.route || '')); await p.waitForTimeout(1300);
      if (sh.giao) { await p.evaluate((r) => { const [, , cid, b] = r.split('/'), S = App.sessionsOf(cid).find((x) => x.no === +b.slice(5)) || App.sessionsOf(cid)[+b.slice(5) - 1];
        Object.assign(S, { docs: [{ id: 'd1', name: 'Bảng tóm tắt: trạng từ trong câu', url: 'assets/toeic/tai-lieu-mau.pdf', note: 'Bạn đọc trước khi làm bài.' }], tasks: [{ id: 't1', name: 'Viết 5 câu có trạng từ', text: 'Bạn viết 5 câu tiếng Anh, mỗi câu có một trạng từ, gạch chân trạng từ đó. Bạn gõ thẳng vào ô, dán link hoặc chụp ảnh bài viết tay.', url: '' }] }); location.hash = '#/khoa-hoc'; }, sh.route);
        await p.waitForTimeout(700); await p.evaluate((r) => { location.hash = r; }, sh.route); await p.waitForTimeout(1300); }
      if (sh.thi) { await p.evaluate((n) => { const d = new Date(Date.now() + n * 864e5); App.store.get().profile.examDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; App.store.save(); }, sh.thi); await p.reload(); await p.waitForTimeout(1300); }
      await p.evaluate(() => document.querySelectorAll('[data-t="hide"]').forEach((x) => x.offsetParent && x.click())); await p.waitForTimeout(250);
      await p.addStyleTag({ content: ".cm-pick{display:none!important}" }); /* thanh "Xem thử kiểu" trang Khóa học là công cụ duyệt tạm của anh, học viên không thấy theo ý đồ: không đưa vào Sổ tay */
      for (const c of [].concat(sh.click || [])) { try { await p.locator(c).first().click({ timeout: 4000 }); } catch (e) { console.log(`  [${pg.id}] không bấm được ${c}`); } await p.waitForTimeout(800); }
      if (sh.scroll) { await p.evaluate(([f, s]) => { const el = new Function('return ' + f)()(s) || document.querySelector(/^[\w-]+$/.test(s) ? `[data-tour-at="${s}"]` : s.replace(/^css:/, '')); if (el) { el.scrollIntoView({ block: 'start' }); scrollBy(0, -90); } }, [findAt.toString(), sh.scroll]); await p.waitForTimeout(300); }
      /* Mục menu admin nằm trong nhóm đang đóng thì mở nhóm (A.admReveal); nằm dưới khung nhìn thì cuộn menu tới mục đó */
      await p.evaluate((ats) => ats.map((a) => a.replace(/^\d+\|/, '')).filter((a) => /^m-/.test(a)).forEach((a) => { if (window.App && window.App.admReveal) window.App.admReveal(a); const el = document.querySelector(`[data-tour-at="${a}"]`); if (el) { const r = el.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) el.scrollIntoView({ block: 'center' }); } }), ats);
      const vw = VP[sh.vp].width, vh = sh.h || VP[sh.vp].height;
      const clip = sh.clip || { x: 0, y: 0, width: vw, height: vh };
      const marks = await p.evaluate(([f, ats, C, g]) => {
        const find = new Function('return ' + f)(), o = {};
        ats.forEach((full) => {
          const m = full.match(/^(\d+)\|(.*)$/); if (m && +m[1] !== g) return;
          const el = find(m ? m[2] : full); if (!el) return;
          const r = el.getBoundingClientRect(), x = Math.max(r.left, C.x), y = Math.max(r.top, C.y), x2 = Math.min(r.right, C.x + C.width), y2 = Math.min(r.bottom, C.y + C.height);
          if (x2 - x < 2 || y2 - y < 2) return;
          const q = (v) => Math.round(v * 100) / 100;
          o[full] = [q((x - C.x) / C.width * 100), q((y - C.y) / C.height * 100), q((x2 - x) / C.width * 100), q((y2 - y) / C.height * 100)];
        });
        return o;
      }, [findAt.toString(), ats, clip, g]);
      const file = `${pg.id}-${k + 1}.jpg`;
      await p.screenshot({ path: path.join(IMG, file), type: 'jpeg', quality: 80, clip });
      figs.push({ img: 'huong-dan/img/' + file, vp: sh.vp, w: clip.width, h: clip.height, marks });
      await ctx.close();
    }
    const lost = ats.filter((a) => !figs.some((f) => f.marks[a]));
    miss += lost.length;
    console.log(`${pg.id}: ${figs.length} ảnh, ${ats.length - lost.length}/${ats.length} số${lost.length ? '  · không thấy: ' + lost.join(' ; ') : ''}`);
    out[pg.id] = figs;
  }
  await browser.close();
  fs.writeFileSync(DATA, '/* SINH RA bởi scripts/guidebook/build.js: ảnh và vị trí số chú thích của Sổ tay bằng ảnh ([trái, trên, rộng, cao] theo % ảnh). Không sửa tay. */\nwindow.App.GUIDEBOOK_SHOTS = ' + JSON.stringify(out) + ';\n');
  /* Giờ chụp từng trang: dong-bo-test.js so với lần sửa màn hình để biết ảnh có cũ không */
  const FC = path.join(OUT, 'chup.json'); let CH = {}; try { CH = JSON.parse(fs.readFileSync(FC, 'utf8')); } catch (e) { /* lần đầu */ }
  Object.keys(out).forEach((id) => { if (!ONLY.length || ONLY.includes(id)) CH[id] = Math.round(Date.now() / 1000); }); Object.keys(CH).forEach((id) => { if (!out[id]) delete CH[id]; });
  fs.writeFileSync(FC, JSON.stringify(CH, null, 1) + '\n');
  /* Ảnh cũ không còn dùng thì xóa */
  const used = new Set(Object.values(out).flat().map((f) => path.basename(f.img)));
  fs.readdirSync(IMG).forEach((f) => { if (/\.jpg$/.test(f) && !used.has(f)) fs.unlinkSync(path.join(IMG, f)); });
  /* Bản in: cả hai cuốn trong một trang, dữ liệu nhúng sẵn */
    fs.writeFileSync(path.join(OUT, 'index.html'), require('./in.js')());
  fs.copyFileSync(path.join(ROOT, 'assets/logo.png'), path.join(IMG, 'logo.png'));
  console.log(`Xong: ${Object.keys(out).length} trang, ${used.size} ảnh${miss ? `, ${miss} chỗ chỉ không thấy (sửa ô chỗ chỉ hoặc shots.js)` : ''}. Đóng gói lại...`);
  execSync('./scripts/build.sh', { cwd: ROOT, stdio: 'inherit' });
})();
