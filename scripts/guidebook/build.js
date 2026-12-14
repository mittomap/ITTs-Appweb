/* Dựng Sổ tay hướng dẫn bằng ảnh vào thư mục huong-dan/ (index.html + img/).
   1. Mở app và trang quản trị bằng Chromium, đọc chữ tour (A.TOUR, A.ADMIN_TOUR) và Sổ tay công việc (A.ADMIN_GUIDES).
   2. Chụp từng màn hình khai báo trong book.js (độ nét gấp đôi), ghi lại vị trí các chỗ tour chỉ vào để đánh số.
   3. Ghép vào template.html: số chú thích là chữ HTML đè lên ảnh (nét ở mọi cỡ, in được), không vẽ vào ảnh.
   Chạy (ở thư mục gốc): python3 -m http.server 8765 & node scripts/guidebook/build.js
   Biến BASE đổi địa chỉ app (mặc định http://localhost:8765/). */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const BOOK = require('./book.js');
const ROOT = path.resolve(__dirname, '../..'), OUT = path.join(ROOT, 'huong-dan'), IMG = path.join(OUT, 'img');
const BASE = (process.env.BASE || 'http://localhost:8765/').replace(/\/?$/, '/');
const LIVE = 'https://mittomap.github.io/ITTs-Appweb/'; /* nút "Mở màn hình này" trỏ tới bản đang chạy */
const VP = { d: { width: 1280, height: 800 }, m: { width: 390, height: 844 } };
const SKIP_AT = ['center', 'pick'];

(async () => {
  fs.rmSync(IMG, { recursive: true, force: true }); fs.mkdirSync(IMG, { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'assets/logo.png'), path.join(IMG, 'logo.png'));
  const browser = await chromium.launch();
  const ctxFor = (vp) => browser.newContext({ viewport: VP[vp], deviceScaleFactor: 2, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', isMobile: vp === 'm', hasTouch: vp === 'm' });

  /* 1. Chữ từ app (đã gồm nội dung đã xuất bản trong content-data.js) */
  const c0 = await ctxFor('d'), p0 = await c0.newPage();
  await p0.goto(BASE + 'index.html#/'); await p0.waitForTimeout(800);
  const D = await p0.evaluate(() => ({ TOUR: App.TOUR, ADMIN_TOUR: App.ADMIN_TOUR, GUIDES: App.ADMIN_GUIDES, pct: App.RULES.unlockPct }));
  await c0.close();
  const fill = (s) => String(s || '').replace(/\{be\}/g, 'Bé Cam').replace(/\{pct\}/g, D.pct);

  /* Cuốn quản trị: thêm các chương sinh từ Sổ tay công việc */
  const qt = BOOK.books.find((b) => b.id === 'quan-tri');
  const groups = [];
  D.GUIDES.forEach((g, i) => { if (g.on === false) return; let ch = groups.find((x) => x.title === g.group); if (!ch) groups.push(ch = { title: g.group, pages: [] });
    const extra = qt.guidePages[i] || {};
    ch.pages.push({ id: extra.id || 'viec-' + (i + 1), title: g.title, guide: i, lead: g.when, shots: extra.shots }); });
  qt.chapters = qt.chapters.concat(groups);

  /* 2. Chụp và đánh số */
  const stepsOf = (pg) => {
    if (pg.tour) { const src = pg.tour === 'main' || /^(soan|guide)/.test(pg.tour) ? D.ADMIN_TOUR : D.TOUR;
      return src.filter((s) => s.on !== false && (s.page || 'home') === pg.tour && !SKIP_AT.includes(s.at)).map((s) => ({ title: fill(s.title), text: fill(s.text), at: s.at, sel: s.sel })); }
    if (pg.guide != null) return (D.GUIDES[pg.guide].steps || []).map((t) => ({ text: fill(t) }));
    return [];
  };
  let shotNo = 0;
  for (const book of BOOK.books) for (const ch of book.chapters) for (const pg of ch.pages) {
    if (!pg.shots) continue;
    pg.items = stepsOf(pg);
    pg.figs = [];
    for (const sh of pg.shots) {
      const ctx = await ctxFor(sh.vp), p = await ctx.newPage();
      p.on('pageerror', (e) => console.log('  [lỗi trang]', e.message));
      await p.goto(BASE + sh.app + sh.route); await p.waitForTimeout(1300);
      /* đóng thông báo nổi (nhắc gia hạn...) để ảnh gọn */
      await p.evaluate(() => document.querySelectorAll('[data-t="hide"]').forEach((x) => x.offsetParent && x.click())); await p.waitForTimeout(300);
      for (const c of [].concat(sh.click || [])) { await p.locator(c).first().click(); await p.waitForTimeout(700); } /* thao tác trước khi chụp (vd. mở một câu) */
      const want = pg.items.map((it, i) => {
        if (sh.marks.tour) return it.at === 'custom' ? it.sel : it.at ? `[data-tour-at="${it.at}"]` : null;
        const a = (sh.marks.at || [])[i]; return a ? `[data-tour-at="${a}"]` : null;
      });
      const clip = sh.clip || { x: 0, y: 0, width: VP[sh.vp].width, height: VP[sh.vp].height }; /* clip: chỉ chụp một vùng (px) */
      const marks = await p.evaluate(([want, C]) => {
        const W = innerWidth, H = innerHeight, out = [];
        want.forEach((sel, i) => {
          if (!sel) return;
          const el = [...document.querySelectorAll(sel)].find((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W && getComputedStyle(e).visibility !== 'hidden'; });
          if (!el) return;
          const r = el.getBoundingClientRect(), x = Math.max(0, r.left), y = Math.max(0, r.top), x2 = Math.min(W, r.right), y2 = Math.min(H, r.bottom);
          const cx = Math.max(x, C.x), cy = Math.max(y, C.y), cx2 = Math.min(x2, C.x + C.width), cy2 = Math.min(y2, C.y + C.height);
          if (cx2 <= cx || cy2 <= cy) return;
          out.push({ n: i + 1, x: (cx - C.x) / C.width * 100, y: (cy - C.y) / C.height * 100, w: (cx2 - cx) / C.width * 100, h: (cy2 - cy) / C.height * 100 });
        });
        return out;
      }, [want, clip]);
      const file = `${pg.id}-${++shotNo}.jpg`;
      await p.screenshot({ path: path.join(IMG, file), type: 'jpeg', quality: 82, clip });
      const miss = want.map((s, i) => s && !marks.some((m) => m.n === i + 1) ? i + 1 : 0).filter(Boolean);
      console.log(`${file}: ${marks.length} chú thích${miss.length ? ' (không thấy trên màn hình này: ' + miss.join(', ') + ')' : ''}`);
      pg.figs.push({ img: 'img/' + file, vp: sh.vp, w: clip.width, h: clip.height, marks, open: LIVE + sh.app + sh.route });
      await ctx.close();
    }
    delete pg.shots;
  }
  await browser.close();

  /* 3. Ghép trang */
  const data = { books: BOOK.books.map((b) => ({ id: b.id, name: b.name, who: b.who, intro: b.intro, chapters: b.chapters.map((c) => ({ title: c.title, pages: c.pages.map((p) => ({ id: p.id, title: p.title, lead: p.lead || '', items: p.items || null, figs: p.figs || null, guide: p.guide != null })) })) })) };
  const tpl = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  fs.writeFileSync(path.join(OUT, 'index.html'), tpl.replace('/*__DATA__*/null', json));
  console.log('Xong: huong-dan/index.html');
})();
