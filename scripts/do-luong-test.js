/* Bài kiểm đo lường quảng cáo (src/js/do-luong.js, duong-dan.js): Meta Pixel, Tag Manager, thanh cookie, vé tài trợ. Facebook và Google là máy giả, không gọi ra ngoài.
   node scripts/do-luong-test.js      (cần máy chủ may-chu.py ở cổng 8765; ~40 giây; ANH=/tmp/dl chụp màn) */
const { chromium } = require('playwright'), O = process.env.O || 'http://localhost:8765/', ANH = process.env.ANH;
let hong = 0; const ok = (d, t, x) => { if (!d) hong++; console.log((d ? 'ok   ' : 'FAIL ') + t + (d || x == null ? '' : ' ' + JSON.stringify(x))); };
const FB = `(function(){var f=window.fbq,on=true,q=f.queue.splice(0);function g(a){if(a[0]==='consent'){on=a[1]==='grant';return}(window.__fb=window.__fb||[]).push([on].concat([].slice.call(a)).concat([location.href]))}f.callMethod=function(){g(arguments)};q.forEach(g)})();`;
(async () => {
  const b = await chromium.launch();
  const mo = async ({ ck, who = 'khach', path = '', w = 1280, h = 800, thu = 1, ref } = {}) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' }), tai = [], gui = [];
    await c.route(/^https?:\/\/(?!localhost)/, (r) => { const u = r.request().url(); if (/facebook|googletagmanager|google-analytics/.test(u)) tai.push({ u, trang: r.request().frame().url(), rf: r.request().headers().referer || '' }); return /fbevents\.js/.test(u) ? r.fulfill({ contentType: 'text/javascript', body: FB }) : /gtm\.js/.test(u) ? r.fulfill({ contentType: 'text/javascript', body: '' }) : r.abort(); });
    await c.route('**/api/do-luong', (r) => { gui.push(JSON.parse(r.request().postData())); return r.fulfill({ status: 204 }); });
    await c.addInitScript(([ck, who, thu]) => { if (thu) { window.ITTS_DL_THU = thu; window.ITTS_NEXT = 1; } if (!sessionStorage.getItem('__d')) { sessionStorage.setItem('__d', '1'); if (ck) localStorage.setItem('itts-ck', ck); if (who !== null) { sessionStorage.setItem('itts-login', who === 'khach' ? '' : who); localStorage.setItem('itts-login', who === 'khach' ? '' : who); } } }, [ck, who, thu]);
    const p = await c.newPage(); p.on('pageerror', (e) => ok(false, 'lỗi JS: ' + e.message)); if (ref) await p.goto(O + ref); await p.goto(O + path); await p.waitForFunction(() => window.App && document.querySelector('#app .shell, #app main')); await p.waitForTimeout(1500);
    return { c, p, tai, gui, fb: () => p.evaluate(() => (window.__fb || []).filter((x) => x[1] !== 'set')), dl: () => p.evaluate(() => (window.dataLayer || []).map((x) => (x && x.site ? 'site:' + x.site : x && x.event ? x.event : x && x[0] === 'consent' ? x[1] + ':' + x[2].ad_storage : '?'))), sang: async (k) => { await p.evaluate((k) => { window.App.loc.hash = k; }, k); await p.waitForTimeout(700); } };
  };
  const px = (t) => t.filter((x) => /fbevents/.test(x.u)).length, gt = (t) => t.filter((x) => /gtm\.js/.test(x.u)).length, pv = (f) => f.filter((x) => x[0] && x[2] === 'PageView').length;

  await Promise.all([
    (async () => { const s = await mo({ thu: 0 }); ok(!s.tai.length && !(await s.p.$('.ck-thanh')), 'máy lập trình: không tải gì, không hỏi cookie', s.tai); await s.c.close(); })(),
    (async () => { const s = await mo({ who: 'admin', ck: 'y' }); ok(!s.tai.length, 'tài khoản quản trị: không tải gì', s.tai); await s.c.close(); })(),
    (async () => { /* khách mới: hỏi, từ chối, đổi ý */
      const s = await mo(); ok(px(s.tai) === 0 && gt(s.tai) === 1, 'chưa chọn: không có Pixel, Tag Manager ở chế độ từ chối', s.tai); ok(JSON.stringify((await s.dl()).slice(0, 3)) === '["site:app","default:denied","gtm.js"]', 'dataLayer: site app, rồi mặc định từ chối, rồi mới chạy', await s.dl());
      if (ANH) await s.p.screenshot({ path: ANH + '/mt-khach.png' });
      await s.p.click('.ck-thanh [data-dlck=n]'); await s.sang('#/khoa-hoc'); ok(px(s.tai) === 0 && !(await s.p.$('.ck-thanh')), 'Từ chối: không tải Pixel, không hỏi lại');
      await s.p.reload(); await s.p.waitForTimeout(1500); ok(!(await s.p.$('.ck-thanh')) && px(s.tai) === 0, 'tải lại: nhớ lựa chọn');
      await s.p.evaluate(() => document.querySelector('.ct-foot [data-ck-mo]').click()); await s.p.waitForSelector('[data-ck-o]'); if (ANH) await s.p.screenshot({ path: ANH + '/mt-hop.png' }); await s.p.check('[data-ck-o]'); await s.p.click('[data-dlg="1"]'); await s.p.waitForTimeout(600);
      ok(px(s.tai) === 1 && pv(await s.fb()) === 1, 'đổi ý ở chân trang: Pixel tải một lần, một lượt xem', await s.fb()); await s.c.close(); })(),
    (async () => { /* đồng ý: mỗi trang đúng một lượt */
      const s = await mo(); await s.p.click('.ck-thanh [data-dlck=y]'); await s.p.waitForTimeout(500); let f = await s.fb(); ok(px(s.tai) === 1 && pv(f) === 1 && f.some((x) => x[1] === 'init' && x[2] === '1229117753094846' && x.length === 4), 'Đồng ý: tải Pixel đúng mã, không kèm thông tin cá nhân, một lượt xem', f);
      ok((await s.dl()).includes('update:granted'), 'Đồng ý: báo Tag Manager'); await s.sang('#/khoa-hoc'); await s.sang('#/hoc-thu'); await s.sang('#/hoc-thu'); ok(pv(await s.fb()) === 3 && px(s.tai) === 1, 'đổi hai trang: thêm đúng hai lượt', await s.fb());
      await s.p.goBack(); await s.p.waitForTimeout(700); ok(pv(await s.fb()) === 4, 'nút Quay lại: thêm một lượt'); ok(await s.p.evaluate(() => window.fbq.allowDuplicatePageViews === true), 'Pixel: cho đếm từ trang thứ hai'); const ga = await s.p.evaluate(() => (window.dataLayer || []).filter((x) => x[0] === 'event' && x[1] === 'page_view').map((x) => x[2].page_location.replace(/^.*?\/\/[^/]*/, ''))); ok(ga.length === 3 && /khoa-hoc/.test(ga[0]) && /hoc-thu/.test(ga[1]) && /khoa-hoc/.test(ga[2]), 'Google Analytics: trang đầu tự đếm, ba lần đổi trang báo đúng ba lượt', ga); await s.c.close(); })(),
    (async () => { /* link có vé: không tải gì, kể cả sang trang khác trong cùng lần mở */
      for (const path of ['itts/ABCD-2345', 'khoa-hoc/?ve=VEBIMAT123', 'itts/?ve=VEBIMAT123', '#/itts/ABCD-2345']) { const s = await mo({ ck: 'y', path }); ok(!s.tai.length, 'mở thẳng link có vé, mã: không tải gì (' + path + ')', s.tai); await s.sang('#/khoa-hoc'); ok(!s.tai.length, '... sang trang khác vẫn không'); await s.p.goto(O + 'hoc-thu/'); await s.p.waitForTimeout(1200); ok(!s.tai.some((x) => /VEBIMAT|ABCD/.test(JSON.stringify(x))), '... trang mở sau không mang link cũ', s.tai); await s.c.close(); } })(),
    (async () => { /* đang đo mà sang link có vé */
      const s = await mo({ ck: 'y' }); await s.p.evaluate(() => { window.__cu = 1; const f = window.fbq; window.__lo = []; setInterval(() => { if (/ABCD|VEBIMAT/.test(location.href)) sessionStorage.setItem('__lo', location.href); }, 1); });
      const n = s.tai.length; await s.p.evaluate(() => { window.App.loc.hash = '#/itts/ABCD-2345'; }); await s.p.waitForTimeout(2500); ok(await s.p.evaluate(() => !window.__cu && !window.fbq && !window.ITTS_GTM && /ABCD/.test(location.href)), 'đang đo mà sang trang có mã: tải lại trang, trang mới không có Pixel, Tag Manager'); ok(!(await s.p.evaluate(() => sessionStorage.getItem('__lo'))) && s.tai.length === n, '... trang đang đo chưa lúc nào mang địa chỉ có mã'); await s.c.close(); })(),
    (async () => { /* tạo tài khoản có tích ô; rút lại */
      const s = await mo({ thu: 2, ck: 'y', path: 'khoa-hoc/', w: 390, h: 844 }); await s.p.evaluate(() => window.App.loginDlg('', 'signup')); await s.p.waitForSelector('[data-qc]'); ok(!(await s.p.isChecked('[data-qc]')), 'form tạo tài khoản: ô đo quảng cáo để trống sẵn'); if (ANH) await s.p.screenshot({ path: ANH + '/dt-dang-ky.png' });
      await s.p.route(/script\.google|\/exec/, (r) => r.fulfill({ contentType: 'application/json', body: '{"ok":true}' }));
      await s.p.fill('#lg-n', 'Nguyễn Thử'); await s.p.fill('#lg-ph', '0912345678'); await s.p.fill('#lg-pw', 'abcde'); await s.p.fill('#lg-pw2', 'xxxxx'); await s.p.check('[data-qc]'); await s.p.click('.lg-go'); await s.p.waitForTimeout(500); ok(await s.p.isChecked('[data-qc]') && !s.gui.length, 'gõ sai mật khẩu lần hai: ô đã tích giữ nguyên, chưa báo gì');
      await s.p.evaluate(() => { const T = window.App.tk; if (T) { T.taken = async () => false; T.up = async () => ''; } }); await s.p.fill('#lg-pw2', 'abcde'); await s.p.click('.lg-go'); await s.p.waitForTimeout(4000);
      const g = s.gui.filter((x) => x.ev === 'CompleteRegistration'), f = (await s.fb()).filter((x) => x[2] === 'CompleteRegistration'); ok(g.length === 1 && f.length === 1 && g[0].id === f[0][4].eventID && g[0].sdt === '0912345678', 'tạo xong: Pixel và máy chủ mỗi bên một lần, cùng mã id', { g, f });
      ok(!/0912345678|Nguy|abcde/.test(JSON.stringify([await s.fb(), await s.p.evaluate(() => JSON.stringify(window.dataLayer || [])), s.tai])), 'Pixel, dataLayer, link gọi đi không có tên, số điện thoại');
      await s.p.reload(); await s.p.waitForTimeout(1500); ok(s.gui.filter((x) => x.ev === 'CompleteRegistration').length === 1, 'tải lại trang: không báo lần hai');
      await s.sang('#/ho-so'); await s.p.waitForTimeout(800); await s.p.click('[data-ck-mo]'); await s.p.waitForSelector('[data-qc-o2]'); ok(await s.p.isChecked('[data-qc-o2]'), 'Hồ sơ: thấy lại lựa chọn'); if (ANH) await s.p.screenshot({ path: ANH + '/dt-ho-so.png' });
      await s.p.uncheck('[data-qc-o2]'); await s.p.click('[data-dlg="1"]'); await s.p.waitForTimeout(400); await s.p.evaluate(() => { const a = document.createElement('a'); a.href = 'tel:0900'; a.onclick = () => false; document.body.appendChild(a); a.click(); }); await s.p.waitForTimeout(300);
      const l = s.gui[s.gui.length - 1]; ok(l.ev === 'Contact' && !l.sdt && l.fbp != null, 'rút lại: sự kiện sau không còn số điện thoại', l); await s.c.close(); })(),
    (async () => { const s = await mo({ w: 390, h: 844 }); const r = await s.p.evaluate(() => { const a = document.querySelector('.ck-thanh').getBoundingClientRect(), t = document.querySelector('.tabbar').getBoundingClientRect(); return { a: a.bottom, t: t.top, h: a.height, w: a.right }; }); ok(r.a <= r.t && r.h < 110 && r.w <= 390, 'điện thoại: thanh cookie không che thanh dưới, không cao quá', r); if (ANH) await s.p.screenshot({ path: ANH + '/dt-khach.png' }); await s.c.close(); })()
  ]);
  await b.close(); console.log(hong ? hong + ' lỗi' : 'Đạt hết'); process.exit(hong ? 1 : 0);
})();
