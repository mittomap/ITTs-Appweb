#!/usr/bin/env node
/* Một màn một khung (anh 31/12/2026: "bấm bản đồ chặng thì header là trang info, body là trang khóa học").
   Khách chưa đăng nhập chỉ thấy trang dựng bằng khuôn khách; học viên chỉ thấy khung app có menu. Đi mọi lối vào trang chặng: bấm ở Học phí, thoát bài học thử,
   nút Back, tải lại, vào thẳng bằng link, đăng nhập rồi đăng xuất; máy tính và điện thoại. Quét thêm mọi link nội bộ trên các trang khách.
   Cần python3 scripts/may-chu.py (cổng 8765). ANH=/tmp/kk chụp từng ca */
const fs = require('fs'), { chromium } = require('playwright');
const B = (process.env.APP || process.env.BASE || 'http://localhost:8765/').replace(/index\.html.*$/, '') + 'index.html', ANH = process.env.ANH; if (ANH) fs.mkdirSync(ANH, { recursive: true });
let loi = 0; const ok = (d, t, x) => { if (!d) loi++; console.log((d ? 'ok   ' : 'FAIL ') + t + (d || x == null ? '' : ' · ' + JSON.stringify(x))); };
/* Khung đang vẽ: 'khach' (thanh khách, thân khách), 'app' (menu app, thân app), 'day' (màn bài học, thi: không có thanh nào), còn lại là lẫn */
const khung = (p) => p.evaluate(() => {
  const g = !!document.querySelector('.topbar.g-top'), thay = (q) => [...document.querySelectorAll(q)].some((x) => x.getClientRects().length), s = thay('.side .nav-a') || (!g && thay('.tabbar .tab')), hv = !!document.querySelector('#view .course-hero,#view .hz-c,#view [data-ckk],#view .stage-card');
  const full = !!document.getElementById('full'); return { k: full ? 'day' : g && !s && !hv ? 'khach' : !g && s ? 'app' : 'lẫn', g, s, hv, url: location.pathname + location.hash, tieuDe: ((document.querySelector('#view h1,#view h2') || {}).textContent || '').trim() }; });
(async () => {
  const b = await chromium.launch();
  for (const [co, w, h] of [['mt', 1366, 860], ['dt', 390, 844]]) {
    const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(), er = []; p.on('pageerror', (e) => er.push(e.message));
    await p.addInitScript(() => { localStorage.setItem('itts-tour-off', '1'); if (!sessionStorage.getItem('kk')) { sessionStorage.setItem('kk', '1'); sessionStorage.setItem('itts-login', ''); } });
    const san = () => p.waitForFunction(() => window.App && App.curView && App.curView() && !App.curView().cho && document.querySelector('#view *,#full *'), null, { timeout: 60000 }).then(() => p.waitForTimeout(350));
    const mo = async (r) => { await p.evaluate((x) => { App._skipGuard = true; App.loc.hash = '#/' + x; }, r); await p.waitForTimeout(250); await san(); };
    const chup = (t) => (ANH ? p.screenshot({ path: `${ANH}/${co}-${t}.png` }) : 0);
    const laChang = async (t, cid) => { const K = await khung(p), m = await p.evaluate(() => (document.querySelector('[data-changkhach]') || { dataset: {} }).dataset.changkhach || ''); ok(K.k === 'khach' && (cid ? m === cid : !!m), `${co} ${t}: trang chặng của khách, một khung`, [K, m]); await chup(t.replace(/\W+/g, '-')); };
    await p.goto(B); await san();
    /* 1. Bấm chặng ở Học phí, Back, tải lại */
    await mo('khoa-hoc'); const nut = p.locator('[data-bdc] a.gx-lnut:visible').first(); const cid = (await nut.getAttribute('href')).split('/').pop(); await nut.click(); await p.waitForTimeout(400); await san();
    await laChang('bam chang o Hoc phi', cid);
    await p.reload(); await san(); await laChang('tai lai', cid);
    await p.goBack(); await p.waitForTimeout(500); await san(); ok((await khung(p)).k === 'khach' && !!(await p.$('.gx-feeg')), `${co} Back về Học phí`);
    /* 2. Bấm chặng ở Học thử, thoát bài: về lại Học thử */
    await mo('hoc-thu'); await p.locator('[data-bdc] a.gx-lc:visible').first().click(); await p.waitForTimeout(600); await san(); ok((await khung(p)).k === 'day', `${co} chặng ở Học thử mở Bài 1`, await khung(p));
    const thoat = p.locator('.l-top a.ib, a.q-exit').first(); ok((await thoat.getAttribute('href')) === '#/hoc-thu' && /Học thử/.test(await thoat.getAttribute('aria-label')), `${co} nút thoát nói và dẫn về Học thử`, await thoat.getAttribute('href'));
    await p.evaluate(() => { App._skipGuard = true; }); await thoat.click(); await p.waitForTimeout(500); await san(); { const K = await khung(p); ok(K.k === 'khach' && !!(await p.$('.gx-thero')), `${co} thoát bài về Học thử, một khung`, K); }
    /* 3. Trang chặng: đổi tốc độ, việc chính, biểu đồ; vào bài bằng link rồi tải lại */
    await mo('khoa-hoc/vstep-b1'); await laChang('vao thang bang link', 'vstep-b1');
    { const n = p.locator('[data-ckhtd]'); if ((await n.count()) > 1) { await n.nth(1).click(); await p.waitForTimeout(300); const K = await p.evaluate(() => [document.querySelector('[data-changkhach]').dataset.changkhach, location.pathname + location.hash]); ok(K[0] !== 'vstep-b1' && K[1].includes(K[0]), `${co} đổi tốc độ: nội dung, địa chỉ cùng đổi`, K); } }
    { const T = await p.evaluate(() => ({ thu: [...document.querySelectorAll('#view a[href*="/buoi-"],#view a[href*="hoc-thu"]')].length, chinh: (document.querySelector('[data-changkhach] a.gx-solid') || { getAttribute: () => '' }).getAttribute('href'), dang: [...document.querySelectorAll('[data-bdc] .gx-lc')].filter((x) => /Bạn.đang.xem/.test(x.textContent) && x.getClientRects().length).length })); ok(!T.thu && T.chinh === '#/tu-van' && T.dang === 1, `${co} trang chặng: nút chính là Tư vấn lộ trình, biểu đồ đánh dấu đúng một chặng`, T); }
    for (const c1 of ['vstep-a2ct', 'aptis-b2ft', 'aptis-b1']) { await mo('khoa-hoc/' + c1); const T = await p.evaluate(() => ({ m: (document.querySelector('[data-changkhach]') || { dataset: {} }).dataset.changkhach, dang: [...document.querySelectorAll('[data-bdc] .gx-lc')].filter((x) => /Bạn.đang.xem/.test(x.textContent) && x.getClientRects().length).length })); ok(T.m === c1 && T.dang === 1, `${co} ${c1}: đánh dấu đúng một chặng`, T); }
    await p.locator('[data-changkhach] a[href="#/khoa-hoc"]').click(); await p.waitForTimeout(500); await san(); ok(/APTIS/.test((await khung(p)).tieuDe), `${co} từ chặng APTIS về Học phí APTIS`, await khung(p));
    await mo('khoa-hoc/vstep-b1/buoi-1'); await p.reload(); await san(); ok((await p.locator('.l-top a.ib, a.q-exit').first().getAttribute('href')) === '#/khoa-hoc/vstep-b1', `${co} vào bài bằng link rồi tải lại: nút thoát về trang chặng của bài`);
    /* 4. Quét mọi link nội bộ của các trang khách */
    const L = new Set(); for (const r of ['', 'hoc-thu', 'khoa-hoc', 'khoa-hoc/vstep-a2', 'hoc-cung-mentor', 'giao-vien-1-1', 'tu-van', 'khoa-hoc/vstep', 'khoa-hoc/aptis-b1']) { await mo(r); const K = await khung(p); ok(K.k === 'khach', `${co} /${r}: khung khách`, K); for (const x of await p.evaluate(() => [...document.querySelectorAll('#app a[href]')].map((a) => a.getAttribute('href')).filter((x) => /^#\//.test(x)))) L.add(x.slice(2)); }
    const xau = []; for (const r of L) { await mo(r); const K = await khung(p); if (!/^(khach|day)$/.test(K.k)) xau.push([r, K.k]); if (/kho-de/.test(r) && !(await p.$('[data-kdkhach] a[href="#/hoc-thu"]'))) xau.push([r, 'thiếu lối về Học thử']); if (/kho-de/.test(r)) await chup(r.replace(/\W+/g, '-')); }
    ok(!xau.length && L.size > 12, `${co} ${L.size} link từ trang khách: không màn nào lẫn khung`, xau);
    /* 4b. Người thật (?thu=1) mở thẳng kho đề, Học thử: vào app của học viên mẫu, đủ khung app, đúng kỳ thi của link */
    for (const r of ['luyen-tap', 'thi-thu/kho-de-aptis', 'hoc-thu']) { const c2 = await b.newContext({ viewport: p.viewportSize(), reducedMotion: 'reduce' }), q = await c2.newPage(); await q.goto(B); await q.evaluate(() => { localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', ''); }); await q.goto(B + '?thu=1#/' + r); const vao = await q.waitForFunction(() => window.App && App.auth && App.auth.trial && App.curView && App.curView() && !App.curView().cho, null, { timeout: 30000 }).then(() => 1, () => 0); await q.waitForTimeout(500); const K = await khung(q); ok(vao && K.k === 'app' && (r === 'hoc-thu' || (await q.evaluate(() => App.loc.hash)).startsWith('#/' + r)), `${co} người thật mở /${r}: đủ khung app của học viên mẫu`, K); await c2.close(); }
    /* 5. Đăng nhập ngay trên trang chặng: đủ khung app; đăng xuất: lại đủ khung khách */
    await mo('khoa-hoc/vstep-a2'); const vai = async (v) => { await p.evaluate((x) => { if (x) localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); sessionStorage.setItem('itts-login', x); }, v); await p.reload(); await san(); };
    await vai('u1'); { const K = await khung(p); ok(K.k === 'app', `${co} đăng nhập: khung app đủ menu`, K); await chup('dang-nhap'); } await vai(''); await laChang('dang xuat', 'vstep-a2');
    ok(!er.length, `${co} không lỗi mã`, er.slice(0, 3)); await c.close();
  }
  await b.close(); console.log(loi ? loi + ' lỗi' : 'Một màn một khung: đạt'); process.exit(loi ? 1 : 0);
})().catch((e) => { console.log('FAIL dừng giữa chừng: ' + e.message); process.exit(1); });
