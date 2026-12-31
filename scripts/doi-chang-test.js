/* Đổi chặng, đổi tốc độ: chỗ nào chọn được thì bài phải hiện ra (Team academic 30/12/2026: "đổi chặng học có nhiều chỗ không hiển thị, ví dụ chỗ cấp tốc này").
   5 loại tài khoản × 18 chương trình VSTEP, APTIS (3 chặng, 3 tốc độ) × máy tính, điện thoại; ba chỗ đổi: ô tốc độ ở trang khóa, hộp Đổi chặng, tốc độ, cột bài trong màn học. Chạy cả tài khoản demo và quản trị, vì đội ngũ xem app bằng hai tài khoản này.
   Chạy: python3 scripts/may-chu.py & node scripts/doi-chang-test.js   (~40 giây; ANH=/thư/mục để chụp màn; smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH, DAY = 864e5;
const CH = ['a2', 'b1', 'b2'], TD = ['', 'ft', 'ct'], goi = (ids, ago) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, bundle: ids.length > 1 ? cid.split('-')[0].toUpperCase() : undefined, price: 1, paid: 1 }));
const VA = ['vstep', 'aptis'].flatMap((e) => CH.map((c) => e + '-' + c));
/* co: chương trình nào phải mở được bài; mo: bài học được ngay (còn hạn) */
const AI = { demo: { login: 'demo', co: () => 1, mo: 1 }, 'quản trị': { login: 'admin', co: () => 1, mo: 1 }, 'mua gói': { L: goi(VA, 20), co: () => 1, mo: 1 }, 'mua lẻ VSTEP B1': { L: goi(['vstep-b1'], 20), co: (c) => /^vstep-b1/.test(c), mo: 1 }, 'hết hạn': { L: goi(VA, 300), co: () => 1, mo: 0 } };
let fail = 0; const say = (ok, t, x) => { if (!ok) fail++; console.log((ok ? 'OK  ' : 'LỖI ') + t + (ok || x == null ? '' : ': ' + JSON.stringify(x).slice(0, 500))); };
(async () => {
  const b = await chromium.launch();
  const chay = async (ai, w) => {
    const W = AI[ai], dt = w < 700, N = `${w}px ${ai}: `, c = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: dt, hasTouch: dt, reducedMotion: 'reduce' }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); await p.goto(B);
    await p.evaluate((W) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); sessionStorage.setItem('itts-login', W.login || 'u1'); if (W.login) return;
      localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: W.L.map((i) => i.cid), profile: { name: 'Lan', starts: { VSTEP: 'vstep-b1', APTIS: 'aptis-b1' }, focus: { ex: 'VSTEP', at: Date.now() } }, account: { v2: 1, v3: 1, items: W.L } })); }, { login: W.login, L: W.L });
    const to = async (h) => { await p.goto('about:blank'); await p.goto(B + h).catch(() => {}); await p.waitForFunction(() => window.App && App.coBai && document.querySelector('#view .kc-s, .lesson, #full')); await p.waitForTimeout(400); };
    const hong = [], nen = [], hoc = [];
    for (const ky of ['vstep', 'aptis']) {
      await to('#/khoa-hoc/' + ky + '-b1');
      for (const ch of CH) for (const td of TD) {
        const id = `${ky}-${ch}${td}`; if (td === TD[0]) { await p.click(`[data-ckstage="${ky}-${ch}"]`); await p.waitForTimeout(120); } if (await p.locator(`[data-ck="${id}"].mo`).count() === 0) { await p.click(`[data-ck="${id}"]`); await p.waitForTimeout(120); } await p.mouse.move(1, 1); await p.waitForTimeout(150);
        const x = await p.evaluate((id) => { const g = (e) => getComputedStyle(e).backgroundColor, m = document.querySelector('.sp-o.mo'), box = m && m.closest('.sp-g'); return { mo: m && m.dataset.ck, bai: document.querySelectorAll('.ck-ds .sess-row').length, khoa: document.querySelectorAll('.ck-ds .g-locked').length, tong: App.sessionsOf(id).length, khac: !!m && [...box.children].every((e) => e === m || (g(e) !== g(m) && (!e.classList.contains('nay') || (g(e) === g(box.querySelector('.sp-o:not(.nay):not(.mo)') || e) && getComputedStyle(e.querySelector('.so'), '::before').content !== 'none')))), quyen: App.courseAccess(id) }; }, id);
        const can = W.co(id); if (x.mo !== id || x.tong < 12 || x.bai < 3 || (!can && x.khoa < x.bai - 1 /* chưa mua: thấy tên bài, chỉ Bài 1 mở được */) || (can && W.mo && x.khoa) || x.quyen !== (can ? (W.mo ? 'on' : 'exp') : 'none')) hong.push([id, x]); if (!x.khac) nen.push(id);
        if (can && W.mo && !(await p.locator(`[data-ckpick="${id}"]`).count()) && !(await p.evaluate((id) => (App.examCur(App.findCourse(id).exam) || {}).id === id, id))) hoc.push(id);
        if (ANH && td === 'ct' && ch === 'a2') await p.locator('.kc').screenshot({ path: `${ANH}/${ai.replace(/ /g, '-')}-${id}-${w}.png` });
      }
    }
    say(!hong.length, N + '18 chương trình, bấm ô nào hiện đúng bài của ô đó', hong); say(!nen.length, N + 'ô đang mở khác màu hai ô còn lại, ô đang học có chấm riêng', nen); say(!hoc.length, N + 'chương trình khác chương trình đang học có nút Học theo', hoc);
    if (W.mo && W.co('vstep-a2ct')) {
      const sai = [];
      for (const ky of ['vstep', 'aptis']) { const EX = ky.toUpperCase();
        for (const ch of CH) { const id = `${ky}-${ch}ct`; await to('#/khoa-hoc/' + ky); await p.evaluate((ex) => App.startPick(ex), EX); await p.click(`[data-ststage="${EX}|${ky}-${ch}"]`); await p.waitForTimeout(80); const tat = await p.locator('.ch-h .sp-o.cho').count(); if (tat) { sai.push(id + ' ô bị khóa'); continue; } await p.click(`[data-stspeed="${EX}|${id}"]`); await p.waitForTimeout(80); await p.click('[data-stgo]'); await p.waitForTimeout(250);
          const r = await p.evaluate((ex) => [App.startOf(ex), App.examCur(ex).id, App.sessionOpen(App.startOf(ex), App.sessionsOf(App.startOf(ex))[1].id)], EX); if (r.join() !== `${id},${id},true`) sai.push([id, r]); }
        /* cột bài trong màn học: đang học Cấp tốc, xem được cả ba tốc độ của cả ba chặng */
        await to(`#/khoa-hoc/${ky}-b2ct/buoi-1`); if (dt) await p.click('[data-act=navtoggle]:visible');
        for (const ch of CH) for (const td of TD) { const g = `${ky}-${ch}`, id = g + td; if (!(await p.locator(`[data-stgsp="${g}:${id}"]`).count())) { await p.click(`[data-stg="${g}"]`); await p.waitForTimeout(100); } const o = p.locator(`[data-stgsp="${g}:${id}"]`); if (!(await o.count())) { sai.push(id + ' không có ô trong cột bài'); continue; } if (!/ mo/.test(' ' + await o.getAttribute('class'))) { await o.click(); await p.waitForTimeout(100); }
          const n = await p.evaluate(() => document.querySelectorAll('.stg-l a, .stg-l button.cho, .stg-b .ses').length); if (n < 12) sai.push([id, 'cột bài ' + n]); } }
      say(!sai.length, N + 'hộp Đổi chặng, tốc độ chọn được cả ba Cấp tốc, cột bài hiện đủ 9 chương trình mỗi kỳ thi', sai);
    }
    say(!errs.length, N + 'không lỗi JS', errs); await c.close();
  };
  const DS = Object.keys(AI).flatMap((k) => [[k, 1366], [k, 390]]);
  await Promise.all([0, 1, 2, 3].map(async () => { for (let k; (k = DS.shift());) try { await chay(...k); } catch (e) { say(false, k.join(' ') + ': ' + e.message.split('\n').slice(0, 4).join(' ')); } }));
  await b.close(); console.log(fail ? `\n${fail} lỗi` : '\nĐổi chặng, tốc độ: đạt'); process.exit(fail ? 1 : 0);
})();
