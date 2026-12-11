/* Quay màn hình app cho video giới thiệu (xem README.md cùng thư mục).
   Chạy kịch bản trong scenes.js bằng Chromium không giao diện, chụp liên tục màn hình 1280x720 ở độ nét gấp đôi (2560x1440, ~11 hình/giây)
   (con trỏ chuột vẽ sau ở render.py cho mượt) và ghi lại dòng thời gian: chú thích, thẻ tiêu đề, phóng to vào vùng đang nói tới.
   Chạy: node record.js <thư mục ra> [địa chỉ app, mặc định http://localhost:8765/]
   Biến ONLY=tên-cảnh,tên-cảnh chỉ quay vài cảnh (để thử kịch bản nhanh). */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const OUT = path.resolve(process.argv[2] || 'out');
const BASE = (process.argv[3] || 'http://localhost:8765/').replace(/\/?$/, '/');
const W = 1280, H = 720, DPR = 2;
const now = () => Date.now() / 1000;
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh' });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('  [lỗi trang]', e.message));
  page.on('dialog', (d) => (d.type() === 'beforeunload' ? d.accept() : d.dismiss()).catch(() => {}));
  const events = [], frames = [];
  let cur = [640, 400];

  /* ---- công cụ cho kịch bản ---- */
  const loc = (sel) => (typeof sel === 'string' ? page.locator(sel).first() : sel);
  const rectOf = async (sel) => { const b = await loc(sel).boundingBox(); if (!b) throw new Error('Không thấy phần tử: ' + sel); return b; };
  const D = {
    page, BASE, sleep,
    /* Chuyển trang: giữ hình cũ trên video trong lúc tải (render.py chuyển mờ sang trang mới), không lộ trang trắng */
    go: async (url, settle = 0.9) => {
      events.push({ t: now(), type: 'freeze' });
      rec = false; await inflight; /* ngừng chụp trong lúc tải trang (chụp giữa lúc tải dễ bị treo) */
      await page.goto('about:blank'); await page.goto(BASE + url); await page.waitForLoadState('networkidle').catch(() => {}); await sleep(settle);
      rec = true; const n0 = frames.length; for (let i = 0; i < 60 && frames.length < n0 + 2; i++) await sleep(0.05); /* có khung hình của trang mới rồi mới thôi giữ hình */
      events.push({ t: now(), type: 'thaw' });
    },
    hash: async (h, settle = 0.8) => { await page.evaluate((x) => { location.hash = x; }, h); await sleep(settle); },
    /* Chú thích dưới màn hình: giữ đến chú thích kế tiếp, D.clear() hoặc thẻ tiêu đề */
    cap: async (text, hold = 0) => { events.push({ t: now(), type: 'cap', text }); if (hold) await sleep(hold); },
    clear: () => events.push({ t: now(), type: 'clear' }),
    /* Thẻ tiêu đề toàn màn hình; trong lúc thẻ hiện, kịch bản vẫn chạy tiếp (chuyển trang sau thẻ) */
    card: (o) => { events.push({ t: now(), type: 'card', ...o }); },
    /* Phóng to vào một vùng (selector hoặc {x,y,width,height} theo px CSS). s: độ phóng, mặc định vừa khít vùng */
    zoom: async (sel, s, hold = 0) => {
      const r = typeof sel === 'object' && sel.width ? sel : await rectOf(sel);
      const fit = Math.min(W / (r.width + 80), H / (r.height + 80));
      events.push({ t: now(), type: 'zoom', x: r.x + r.width / 2, y: r.y + r.height / 2, s: s || Math.max(1, Math.min(2, fit)) });
      if (hold) await sleep(hold);
    },
    zoomOut: async (hold = 0) => { events.push({ t: now(), type: 'zoom', x: W / 2, y: H / 2, s: 1 }); if (hold) await sleep(hold); },
    move: async (sel, ms) => {
      await loc(sel).scrollIntoViewIfNeeded().catch(() => {});
      const b = await rectOf(sel); const x = b.x + b.width / 2, y = b.y + b.height / 2;
      const d = Math.hypot(x - cur[0], y - cur[1]); ms = ms || Math.max(380, Math.min(1100, d * 1.3));
      events.push({ t: now(), type: 'move', from: cur, to: [x, y], dur: ms / 1000 }); cur = [x, y]; await sleep(ms / 1000 + 0.12);
    },
    click: async (sel, after = 0.7) => {
      await D.move(sel); events.push({ t: now(), type: 'tap', at: cur }); await sleep(0.15);
      await loc(sel).click(); await sleep(after);
    },
    type: async (sel, text, after = 0.5) => { await D.click(sel, 0.2); await loc(sel).pressSequentially(text, { delay: 45 }); await sleep(after); },
    scroll: async (y, ms = 900) => { await page.evaluate(([y]) => window.scrollTo({ top: y, behavior: 'smooth' }), [y]); await sleep(ms / 1000); },
    scrollTo: async (sel, off = 90) => { const b = await rectOf(sel); const y = b.y + (await page.evaluate(() => scrollY)) - off; await D.scroll(y); },
    exists: async (sel) => (await page.locator(sel).count()) > 0
  };

  /* ---- ghi khung hình: chụp liên tục trong lúc kịch bản chạy ---- */
  let rec = false, n = 0, inflight = Promise.resolve();
  const loop = (async () => {
    while (true) {
      if (!rec) { if (rec === null) return; await sleep(0.02); continue; }
      const t = now();
      try {
        inflight = page.screenshot({ type: 'jpeg', quality: 86, animations: 'allow', caret: 'initial', timeout: 5000 }).catch(() => null);
        const buf = await inflight; if (!buf) throw new Error('chụp lỗi');
        const file = `f${String(n++).padStart(6, '0')}.jpg`;
        fs.writeFileSync(path.join(OUT, 'frames', file), buf); frames.push({ t: t + 0.02, file });
      } catch (e) { await sleep(0.05); }
    }
  })();
  const save = () => fs.writeFileSync(path.join(OUT, 'timeline.json'), JSON.stringify({ size: [W, H], dpr: DPR, frames, events }, null, 1));

  const scenes = require('./scenes.js');
  const only = (process.env.ONLY || '').split(',').filter(Boolean);
  await scenes.setup(D);
  rec = true; await sleep(0.5);
  events.push({ t: now(), type: 'start' });
  for (const sc of scenes.list) {
    if (only.length && !only.includes(sc.name)) continue;
    console.log('Cảnh:', sc.name); const t = now();
    try { await sc.run(D); } catch (e) {
      rec = null; await loop; save(); await page.screenshot({ path: path.join(OUT, 'loi.png') });
      console.error(`Lỗi ở cảnh ${sc.name}:`, e.message.split('\n')[0], '(ảnh màn hình lúc lỗi: loi.png)'); await browser.close(); process.exit(1);
    }
    console.log(`  ${(now() - t).toFixed(1)} giây`);
  }
  events.push({ t: now(), type: 'end' });
  await sleep(0.3); rec = null; await loop; save();

  /* ---- vẽ chú thích và thẻ tiêu đề thành ảnh PNG (dùng font, màu và linh vật của app) ---- */
  const op = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await op.goto(BASE + 'index.html#/'); await op.waitForLoadState('networkidle').catch(() => {}); await sleep(1);
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../../assets/logo.png')).toString('base64');
  let k = 0;
  for (const e of events) {
    if (e.type !== 'cap' && e.type !== 'card') continue;
    e.png = `${e.type}-${k++}.png`;
    await op.evaluate(([e, logo]) => {
      const esc = (s) => String(s || '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
      document.documentElement.style.background = 'transparent';
      document.body.style.cssText = 'margin:0;background:transparent;width:1920px;height:1080px;overflow:hidden;font-family:Lexend,system-ui,sans-serif';
      if (e.type === 'cap') {
        const [tag, ...rest] = e.text.split('|');
        const txt = rest.length ? rest.join('|') : tag;
        /* Nền đen bóng trong suốt ~74%, chữ trắng; render.py làm mờ hình phía sau khung cho cảm giác kính */
        document.body.innerHTML = `<div style="position:absolute;left:0;right:0;bottom:56px;display:flex;justify-content:center">
          <div style="max-width:1480px;display:flex;align-items:center;gap:22px;border-radius:22px;padding:22px 36px 22px ${rest.length ? 22 : 36}px;
            background:linear-gradient(180deg,rgba(255,255,255,.13) 0%,rgba(255,255,255,.04) 48%,rgba(255,255,255,0) 52%),rgba(10,12,16,.74);
            box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.10)">
          ${rest.length ? `<span style="flex:none;background:#E11D2A;color:#fff;font-weight:700;font-size:21px;letter-spacing:.06em;text-transform:uppercase;padding:8px 16px;border-radius:999px">${esc(tag)}</span>` : ''}
          <span style="color:#fff;font-size:36px;font-weight:500;line-height:1.35;text-shadow:0 1px 2px rgba(0,0,0,.35)">${esc(txt)}</span></div></div>`;
      } else {
        const big = e.kind === 'intro' || e.kind === 'outro';
        const art = window.App && App.buddyArt ? App.buddyArt(big ? 'combo' : 'hi', big ? 230 : 190) : '';
        document.body.innerHTML = `<div style="position:absolute;inset:0;background:radial-gradient(1200px 700px at 85% 20%,#FFE3DF 0%,rgba(255,227,223,0) 60%),linear-gradient(135deg,#FFFFFF 0%,#F6F7F9 100%);display:flex;align-items:center;padding:0 160px;box-sizing:border-box">
          <img src="${logo}" style="position:absolute;left:150px;top:90px;height:${big ? 120 : 84}px">
          <div style="flex:1">
            ${e.num ? `<div style="display:inline-block;background:#E11D2A;color:#fff;font-weight:700;font-size:30px;padding:10px 26px;border-radius:999px;margin-bottom:34px;letter-spacing:.04em">${esc(e.num)}</div>` : ''}
            <div style="font-size:${big ? 84 : 92}px;font-weight:700;color:#12151C;line-height:1.12;letter-spacing:-.01em;max-width:1200px">${esc(e.title)}</div>
            ${e.sub ? `<div style="font-size:38px;color:#454C5A;margin-top:30px;line-height:1.45;max-width:1150px">${esc(e.sub)}</div>` : ''}
          </div>
          <div style="flex:none;transform:translateY(${big ? 0 : 10}px)">${art}</div></div>`;
      }
    }, [e, logo]);
    await sleep(0.15);
    await op.screenshot({ path: path.join(OUT, e.png), omitBackground: e.type === 'cap' });
  }
  save();
  console.log(`Đã quay ${frames.length} khung hình, ${events.length} sự kiện → ${OUT}`);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
