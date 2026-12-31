/* Các nút trên thanh đầu trang phải đều nhau (docs/10 mục 87; Team academic 31/12/2026: "tinh chỉnh kích thước header lại đều hơn").
   Trong một thanh: cùng chiều cao, bo góc, cỡ chữ, cỡ hình, khoảng cách, cùng tâm ngang; không tràn, không đè nhau, không nút nào bị cắt chữ.
   Chạy: python3 scripts/may-chu.py & node scripts/nut-dau-trang-test.js (~40 giây; smoke-test.js tự gọi). ANH=/tmp/thu-muc: chụp từng ca */
const { chromium } = require('./chu-thuong.js'), fs = require('fs');
const B = (process.env.BASE || 'http://localhost:8765/index.html').replace(/[^/]*$/, ''), ANH = process.env.ANH; let fail = 0, dem = 0;
const ok = (c, t, x) => { dem++; if (!c) { fail++; console.log('FAIL ' + t + ' → ' + JSON.stringify(x).slice(0, 400)); } };
/* ai: [đăng nhập, trang, thanh, chỗ chứa nút, số nút ở máy tính] */
const AI = {
  'khách': ['', 'index.html#/khoa-hoc', '.topbar', '.stats', 5], 'khách, đang mở bán': ['', 'index.html#/khoa-hoc', '.topbar', '.stats', 6],
  'học viên': ['demo', 'index.html#/luyen-tap', '.topbar', '.stats', 5], 'quản trị vào app': ['admin', 'index.html#/luyen-tap', '.topbar', '.stats', 6],
  'màn làm bài': ['demo', 'index.html#/khoa-hoc/vstep-b1/buoi-1', '.l-top', ':scope>.row', 4], 'trang quản trị': ['admin', 'admin.html', '.qtr-top', ':scope', 4],
};
/* Số nút được bớt theo bề rộng thật sau khi phóng chữ, chỉ nút đã có lối khác: Cỡ chữ (màn 320px không phóng thêm được; máy hẹp phóng tới còn khoảng 322px là dừng), fanpage (chân trang), Hồ sơ (bảng Thêm), Liên hệ và Cỡ chữ trong bài (hộp Hướng dẫn), Đăng xuất của quản trị */
const hep = (w) => (w <= 359 ? 1 : 0), BOT = { 'khách': hep, 'khách, đang mở bán': hep, 'học viên': hep, 'quản trị vào app': (w) => (w <= 321 ? 2 : w <= 440 ? 1 : 0), 'màn làm bài': (w) => (w <= 640 ? 2 : 0), 'trang quản trị': (w) => (w <= 321 ? 2 : w <= 640 ? 1 : 0) };
const RONG = [1440, 1280, 1200, 1024, 820, 760, 390, 360, 320];
(async () => {
  const b = await chromium.launch(), viec = []; if (ANH) fs.mkdirSync(ANH, { recursive: true });
  const ca = async (ai, w, cc, khongPhong) => {
    const [dn, tr, thanh, cho, it] = AI[ai], dt = w < 700, T = `${ai}, ${w}px${cc ? ', chữ ' + cc + '%' : ''}${khongPhong ? ', phông chưa tải tới' : ''}`;
    const c = await b.newContext({ viewport: { width: w, height: 800 }, isMobile: dt, hasTouch: dt, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(); p.setDefaultTimeout(20000);
    try {
      await p.addInitScript(([dn, cc]) => { localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); sessionStorage.setItem('itts-login', dn); if (cc) localStorage.setItem('itts-co-chu~khach', cc), localStorage.setItem('itts-co-chu', cc); }, [dn, cc]);
      if (/mở bán/.test(ai)) await p.addInitScript(() => { window.ITTS_MUA_THU = true; }); /* đang tắt mua: chỉ ca này có nút giỏ */
      if (khongPhong) await p.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort()); await p.goto(B + tr); await p.waitForSelector(thanh + ' [data-hub=guide],' + thanh + ' [data-tour-open]', { state: 'attached' }); await p.waitForTimeout(500);
      const r = await p.evaluate(([thanh, cho]) => {
        const t = document.querySelector(thanh), z = t.getBoundingClientRect().height / t.offsetHeight || 1, k = cho === ':scope' ? t : t.querySelector(cho);
        const N = [...k.querySelectorAll('.chip-stat,.l-notes,.qtr-btn')].filter((e) => e.offsetWidth && !e.closest('.cc-hop')).map((e) => { const s = e.getBoundingClientRect(), c = getComputedStyle(e), v = e.querySelector('svg'), h = v && v.getBoundingClientRect(); return { e, ten: (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 12), l: s.left / z, r: s.right / z, cao: Math.round(s.height / z), giua: Math.round((s.top + s.bottom) / 2 / z), bo: c.borderRadius, chu: c.fontSize, vien: c.borderTopWidth, hinh: h && Math.round(h.width / z), tran: e.scrollWidth - e.clientWidth }; });
        const kc = N.slice(1).map((n, i) => Math.round(n.l - N[i].r)), nav = [...t.querySelectorAll('.g-tnav a')].filter((e) => e.offsetWidth), logo = t.querySelector('.brand'), cuoi = nav.length ? nav[nav.length - 1] : logo && logo.offsetWidth ? logo : null;
        return { n: N.length, cao: [...new Set(N.map((n) => n.cao))], giua: [...new Set(N.map((n) => n.giua))], bo: [...new Set(N.map((n) => n.bo))], vien: [...new Set(N.map((n) => n.vien))], chu: [...new Set(N.filter((n) => n.ten && n.chu !== '0px' && !n.e.matches('.chip-streak')).map((n) => n.chu))], hinh: [...new Set(N.map((n) => n.hinh).filter(Boolean))], kc: [...new Set(kc)], tran: N.filter((n) => n.tran > 1).map((n) => n.ten), ho: cuoi && N.length ? Math.round(N[0].l - cuoi.getBoundingClientRect().right / z) : 99, cuon: document.documentElement.scrollWidth - innerWidth };
      }, [thanh, cho]);
      const deu = ['cao', 'bo', 'chu', 'hinh', 'vien'].filter((k) => r[k].length > 1); ok(!deu.length, `${T}: các nút cùng cao, bo góc, viền, cỡ chữ, cỡ hình`, deu.map((k) => [k, r[k]]));
      ok(Math.max(...r.giua) - Math.min(...r.giua) <= 1, `${T}: các nút thẳng một hàng`, r.giua); ok(!r.kc.length || (Math.max(...r.kc) - Math.min(...r.kc) <= 1 && Math.min(...r.kc) >= 2), `${T}: khoảng cách giữa các nút đều`, r.kc);
      ok(!r.tran.length && r.cuon <= 0, `${T}: không cắt chữ, không tràn trang`, r); ok(r.ho >= (w >= 760 ? 10 : 4), `${T}: hở với menu, logo`, r.ho); const can = it - (BOT[ai] || (() => 0))(cc ? Math.max(322, w * 100 / cc) : w); ok(r.n === can, `${T}: đủ ${can} nút`, r.n);
      if (ANH) await p.screenshot({ path: `${ANH}/${ai.replace(/[ ,]+/g, '-')}-${w}${cc ? '-' + cc : ''}.png`, clip: { x: 0, y: 0, width: w, height: 120 } });
    } catch (e) { ok(false, T + ': dừng giữa chừng', e.message.split('\n')[0]); }
    await c.close();
  };
  for (const ai of Object.keys(AI)) { for (const w of RONG) viec.push(() => ca(ai, w, '')); for (const w of [1440, 1024, 390]) viec.push(() => ca(ai, w, '125')); for (const w of [1440, 1280, 800, 360]) viec.push(() => ca(ai, w, '', 1)); }
  await Promise.all([0, 1, 2, 3].map(async (k) => { for (let i = k; i < viec.length; i += 4) await viec[i](); }));
  await b.close(); console.log(fail ? `CÒN ${fail} LỖI` : `Đạt hết (${dem} mục, ${viec.length} ca)`); process.exit(fail ? 1 : 0);
})();
