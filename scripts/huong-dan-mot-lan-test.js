/* Hướng dẫn chỉ tự hiện đúng một lần (tour.js: plan, daHien, A.tourLai; anh dặn 31/12/2026): trang quản trị và lời mời ở Trang chủ học viên.
   Chạy: python3 scripts/may-chu.py & node scripts/huong-dan-mot-lan-test.js  (~30 giây; smoke-test.js tự gọi). ANH=/tmp/thu-muc: chụp lần đầu, lần sau */
const { chromium } = require('./chu-thuong.js'), fs = require('fs');
const B = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, ''), ANH = process.env.ANH; let fail = 0;
const ok = (c, t, x) => { if (!c) fail++; console.log((c ? 'OK  ' : 'FAIL ') + t + (c || x == null ? '' : ' → ' + JSON.stringify(x).slice(0, 300))); };
(async () => {
  const b = await chromium.launch(); if (ANH) fs.mkdirSync(ANH, { recursive: true });
  const moi = async (ai, w = 1440, dau) => {
    const c = await b.newContext({ viewport: { width: w, height: 820 }, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(); p.setDefaultTimeout(30000); p.on('pageerror', (e) => ok(false, 'lỗi JS', e.message));
    await c.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort());
    /* trình duyệt máy thì tour không tự chạy: giả như người thật */
    await c.addInitScript((a) => { if (location.protocol === 'about:') return; Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }); if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', a); if (a === 'admin' && !localStorage.getItem('kiem-khoa')) { localStorage.setItem('kiem-khoa', '1'); localStorage.setItem('itts-mq-key', 'nv1.kiem'); localStorage.setItem('itts-ad-ok', String(Date.now())); localStorage.setItem('itts-nv', '{"ten":"Quản trị","vt":"director","ld":0}'); } /* máy đang nhớ phiên quản trị; mạng bị chặn nên không ai từ chối khóa này */ /* đã qua cửa mật khẩu admin, chọn Chỉ soạn nội dung (cua.js) */ }, ai);
    if (dau) await c.addInitScript(dau);
    return { c, p };
  };
  /* cho: đang mong hướng dẫn hiện thì đợi tới 15 giây (máy bận), không thì đợi quá mốc 0,15 giây của tour.js */
  const vao = async (p, h = '#/tong-quan', cho) => { await p.goto('about:blank'); await p.goto(B + 'admin.html' + h); await p.waitForSelector('.qtr-top [data-tour-open]'); if (cho) await p.waitForSelector('.tour-card', { timeout: 15000 }).catch(() => 0); else await p.waitForTimeout(1600); await p.waitForTimeout(300); return p.locator('.tour-card').count(); };
  const CA = {
    'bấm Bỏ qua': (p) => p.click('.tour-card .b-o[data-tour=close], .tour-card [data-tour=close]'),
    'bấm Esc': (p) => p.keyboard.press('Escape'),
    'tải lại giữa chừng': async () => {},
    'xem dở rồi rời trang': async (p) => { await p.click('.tour-card [data-tour=next]'); await p.waitForTimeout(500); }
  };
  const viec = [
    ...Object.entries(CA).map(([ten, f], i) => async () => {
      const { c, p } = await moi('admin', i % 2 ? 390 : 1440); ok(await vao(p, undefined, 1) === 1, `quản trị, ${ten}: lần đầu có hiện`); if (ANH && i < 2) await p.screenshot({ path: `${ANH}/${i}-lan-dau.png` });
      await f(p); await p.waitForTimeout(400); const sau = [await vao(p), await vao(p)]; if (ANH && i < 2) await p.screenshot({ path: `${ANH}/${i}-lan-sau.png` });
      /* thẻ mới, cùng trình duyệt */
      const q = await c.newPage(); sau.push(await vao(q)); ok(sau.join() === '0,0,0', `quản trị, ${ten}: các lần sau không hiện`, sau);
      if (!i) { await q.click('.qtr-top [data-tour-open]'); await q.waitForTimeout(700); ok(await q.locator('.tour-card').count() === 1, 'nút Hướng dẫn vẫn mở lại được'); await q.keyboard.press('Escape');
        await vao(q, '#/huong-dan'); await q.click('[data-a=admtourreset]'); const lai = [await vao(q, undefined, 1), await vao(q)]; ok(lai.join() === '1,0', 'Hiện lại hướng dẫn lần đầu: hiện thêm đúng một lần', lai); }
      await c.close();
    }),
    async () => { /* đăng xuất thật rồi đăng nhập lại bằng form */
      const { c, p } = await moi('admin'); await vao(p, undefined, 1); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
      await p.click('[data-a=admlogout]:visible'); await p.waitForTimeout(800);
      await require('./may-chu-gia')().noi(c); await p.goto('about:blank'); await p.goto(B + 'admin.html'); await p.fill('#adm-u', 'admin'); await p.fill('#adm-p', 'admin'); await p.press('#adm-p', 'Enter');
      await p.waitForSelector('.qtr-top [data-tour-open]'); await p.waitForTimeout(1800); ok(await p.locator('.tour-card').count() === 0, 'quản trị, đăng xuất rồi đăng nhập lại: không hiện'); await c.close(); },
    async () => { /* thêm bước mới (app lên bản mới) */
      const { c, p } = await moi('admin'); await vao(p, undefined, 1); await p.keyboard.press('Escape'); await p.evaluate(() => { const o = JSON.parse(localStorage.getItem('itts-admtour-state')); o.pages.main.ids.pop(); o.pages.main.all.pop(); localStorage.setItem('itts-admtour-state', JSON.stringify(o)); });
      ok(await vao(p) === 0, 'quản trị, bản mới có thêm bước: không hiện lại'); await c.close(); },
    async () => { /* bộ nhớ trình duyệt đầy: không ghi được localStorage */
      const { c, p } = await moi('admin', 1440, () => { if (location.protocol === 'about:') return; const s = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (this === localStorage && k === 'itts-admtour-state') throw new DOMException('đầy', 'QuotaExceededError'); return s.call(this, k, v); }; });
      const L = [await vao(p, undefined, 1), await vao(p)]; ok(L.join() === '1,0', 'quản trị, bộ nhớ trình duyệt đầy: vẫn chỉ hiện một lần', L); await c.close(); },
    async () => { /* học viên: lời mời ở Trang chủ */
      const { c, p } = await moi('u1', 1440, () => { if (location.protocol === 'about:' || localStorage.getItem('itts-accounts')) return; localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
        localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ contentRev: 999, buddy: 'dau', ownedCourses: ['vstep-b1'], course: 'vstep-b1', profile: { name: 'Lan' }, lessons: { 'vb1-tc-1': { part: 0, parts: { 0: { qi: 2, res: { 0: true, 1: true } } } } } })); });
      const L = []; for (let i = 0; i < 3; i++) { await p.goto('about:blank'); await p.goto(B + 'index.html#/'); await p.waitForFunction(() => window.App && App.tourPlan && document.querySelector('.topbar')); await p.waitForTimeout(1800); L.push(await p.evaluate(() => [...document.querySelectorAll('.toast')].filter((x) => x._key === 'tour-moi').length)); }
      ok(L.join() === '1,0,0', 'học viên: lời mời xem hướng dẫn chỉ hiện một lần', L); await c.close(); }
  ];
  /* ba việc một lúc: trang quản trị nặng, mở cả loạt thì máy bận quá hạn chờ */
  await Promise.all([0, 1, 2].map(async () => { while (viec.length) await viec.shift()(); }));
  await b.close(); console.log(fail ? `LỖI: ${fail}` : 'Đạt: hướng dẫn chỉ tự hiện một lần'); process.exit(fail ? 1 : 0);
})();
