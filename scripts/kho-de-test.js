/* Luyện tập chia ba tab kỳ thi (anh 27/12/2026), mỗi tab luyện theo dạng hoặc đề mini (28/12/2026), Thi thử ba tab cùng cách (anh 28/12/2026): mỗi kỳ thi một tab, một địa chỉ, đề và bộ lọc riêng; ai chỉ có một kỳ thi thì không thấy tab.
   Chạy: python3 scripts/may-chu.py & node scripts/kho-de-test.js   (~60 giây; smoke-test.js tự gọi). ANH=/tmp/thu-muc: chụp luôn ảnh. Không gọi máy chủ thật. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH, NGAY = 864e5;
const goi = (ids) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 5 * NGAY, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const VS = ['vstep-a2', 'vstep-b1', 'vstep-b2'], AP = ['aptis-a2', 'aptis-b1', 'aptis-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
/* kho: các tab phải thấy, đúng thứ tự (rỗng: không có tab); ky: kho mở đầu tiên */
const WHO = {
  khach: { khach: 1, kho: ['VSTEP', 'APTIS', 'TOEIC'], ky: 'VSTEP' },
  'chua-mua': { L: [], kho: ['VSTEP', 'APTIS', 'TOEIC'], ky: 'VSTEP' },
  'vstep-aptis': { L: goi(VS.concat(AP)), kho: ['VSTEP', 'APTIS'], ky: 'VSTEP' },
  'chi-toeic': { L: goi(TO), kho: [], ky: 'TOEIC' },
  'mua-vstep': { L: goi(VS), kho: ['VSTEP', 'APTIS'], ky: 'VSTEP' }, /* mua VSTEP là học được cả APTIS (23/12/2026) */
  'ca-ba': { L: goi(VS.concat(AP, TO)), kho: ['VSTEP', 'APTIS', 'TOEIC'], ky: 'VSTEP' }
};
let hong = 0; const cl = (e) => 'kho-de-' + e.toLowerCase();
(async () => {
  const b = await chromium.launch();
  const mot = async (who, w) => {
    const W = WHO[who], c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 800 }, isMobile: w < 700, hasTouch: w < 700, deviceScaleFactor: ANH ? 2 : 1 }), p = await c.newPage(), ra = [], loi = []; p.on('pageerror', (e) => loi.push(e.message));
    const co = (ok, t) => ra.push([!!ok, `${who} ${w}px: ${t}`]);
    await p.route(/script\.google\.com|youtube|ytimg|vietqr/, (r) => r.abort()); await p.goto(B);
    await p.evaluate(([W, id]) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); sessionStorage.setItem('itts-login', W.khach ? '' : id); if (W.khach) return;
      localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~u' + id, JSON.stringify({ ownedCourses: W.L.map((i) => i.cid), course: (W.L[0] || {}).cid || 'vstep-b1', profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items: W.L } })); }, [W, 'u1']);
    const xem = () => p.evaluate(() => { const N = [...document.querySelectorAll('.pr-kho a')], m = document.querySelector('.pr-kho [aria-current=page]'), A = App, ma = [...document.querySelectorAll('.grp-flow [data-start], .ltd .g-auto [data-start]')].map((x) => x.dataset.start), tam = document.querySelector('[data-tam]'); /* tam: kỳ thi đang tạm khóa đề (RULES.deTam), không có nút làm */
      return { h: A.loc.hash, kho: N.map((x) => x.dataset.ex), so: N.every((x) => +x.querySelector('i').textContent === A.PRACTICE.filter((t) => A.examOf(t) === x.dataset.ex).length), on: m ? m.dataset.ex : '', ky: tam ? tam.dataset.tam : [...new Set(ma.map((i) => A.examOf(A.PRACTICE.find((t) => t.id === i))))].join(), n: tam ? 1 : ma.length,
        loc: (document.querySelector('#pr-filter [aria-pressed=true]') || { dataset: {} }).dataset.filter || '', tran: document.documentElement.scrollWidth > innerWidth + 1, y: N[0] ? Math.round(N[0].getBoundingClientRect().top + scrollY) : 0, hang: new Set(N.map((x) => Math.round(x.getBoundingClientRect().top))).size, day: !N[0] || innerWidth > 560 || N[0].parentElement.getBoundingClientRect().width > innerWidth - 40, rong: N.every((x) => x.scrollWidth <= x.clientWidth + 1) }; });
    const cho = (h) => p.waitForFunction((h) => window.App && App.loc && App.loc.hash === h && document.querySelector('#pr-filter'), h, { timeout: 9000 }).then(() => p.waitForTimeout(120), () => 0);
    const toi = async (h, dich) => { await p.goto('about:blank'); await p.goto(B + h); await cho(dich || h); };
    const chup = async (t) => { if (!ANH) return; fs.mkdirSync(ANH, { recursive: true }); await p.screenshot({ path: `${ANH}/${who}-${w}-${t}.png` }); };
    /* Hàng tab đứng yên dưới thanh đầu trang khi trượt (anh 28/12/2026); đang ở giữa trang bấm tab khác thì thấy danh sách mới từ đầu */
    const treo = async (tr, e) => { const P = () => p.evaluate(() => { const k = document.querySelector('.pr-khod'), n = k.querySelector('.pr-kho').getBoundingClientRect(), d = document.querySelector('.topbar').getBoundingClientRect(), tren = (x, y) => { const z = document.elementFromPoint(x, y); return !!z && k.contains(z); }; return { tb: Math.round(n.top - d.bottom), y: scrollY, noi: tren(n.left + 20, n.top + n.height / 2) && tren(k.getBoundingClientRect().right - 4, n.top + n.height / 2), ho: Math.round(k.getBoundingClientRect().top - d.bottom) }; });
      const v0 = await P(), L = [], khach = await p.evaluate(() => !!App.auth.guest); /* khách có dòng tên trang phía trên hàng tab nên lúc chưa trượt hàng tab nằm thấp hơn */ for (const y of [300, 700, 1e6]) { await p.evaluate((y) => { const v = document.querySelector('#view').getBoundingClientRect().bottom + scrollY - innerHeight; /* chân trang trung tâm nằm sau #view: qua hết danh sách đề thì tab trôi đi là đúng */ scrollTo(0, Math.min(y, Math.max(0, v))); }, y); await p.waitForTimeout(150); L.push(await P()); } await chup('treo-' + tr);
      co(L.every((x) => !x.y) || /* trang ngắn hơn màn hình (chưa mua, ít thẻ): không có gì để trượt */ L.every((x) => x.y > 9 && x.noi && x.ho <= 10 && Math.abs(x.tb - (khach ? L[0] : v0).tb) <= 4), `${tr}: trượt xuống, hàng tab đứng yên dưới thanh đầu trang (${v0.tb}; ${L.map((x) => x.tb + '@' + Math.round(x.y))})`);
      await p.click(`.pr-kho [data-ex=${e}]`); await p.waitForFunction((e) => (document.querySelector('.pr-kho [aria-current=page]') || { dataset: {} }).dataset.ex === e, e); await p.waitForTimeout(200); const x = await P(); const pt = await p.evaluate(() => { const a = document.activeElement; return a.matches('.pr-kho [aria-current=page]'); }); co(pt, `${tr}: bấm tab xong con trỏ bàn phím ở tab đang mở`);
      if (w < 700) { await p.setViewportSize({ width: 740, height: 360 }); await p.evaluate(() => scrollTo(0, 300)); await p.waitForTimeout(200); const n = await p.evaluate(() => { const r = document.querySelector('.pr-khod').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), Math.round(scrollY)]; }); await chup('ngang-' + tr); co(n[2] < 80 || (n[0] === 0 && n[1] < 90), `${tr}: xoay ngang, chỉ hàng tab đứng yên (${n})`); await p.evaluate(() => scrollTo(0, 0)); await p.setViewportSize({ width: w, height: 844 }); await p.waitForTimeout(100); }
      co(x.y < 5 && Math.abs(x.tb - v0.tb) <= 2, `${tr}: đang trượt mà sang ${e} thì xem từ đầu danh sách, tab không nhảy (${x.y}, ${x.tb})`); };
    const nhieu = W.kho.length > 1, goc = nhieu ? '#/luyen-tap/' + cl(W.ky) : '#/luyen-tap';
    await toi('#/luyen-tap', goc); let v = await xem(); await chup('mo');
    co(v.h === goc && v.ky === W.ky && v.n, `mở Luyện tập vào kho ${W.ky} (${v.h}, ${v.n} đề ${v.ky})`);
    co(v.kho.join() === W.kho.join() && v.so && !v.tran, nhieu ? `đủ tab ${v.kho.join(', ')}, số đề đúng` : 'không có tab');
    if (nhieu) {
      co(v.on === W.ky && v.hang === 1 && v.rong && v.day, 'tab sáng đúng kho, một hàng, không cắt chữ');
      const y0 = v.y, bam = async (e) => { await p.click(`.pr-kho [data-ex=${e}]`); await cho('#/luyen-tap/' + cl(e)); return xem(); };
      await p.click('#pr-filter [data-filter=reading]');
      for (const e of W.kho.slice(1)) { v = await bam(e); await chup(e); co(v.on === e && v.ky === e && v.n && v.y === y0 && !v.tran, `sang kho ${e}: ${v.n} đề ${v.ky}, tab sáng ${v.on}, đứng yên ${y0}/${v.y}${v.tran ? ', TRÀN ngang' : ''}`); co(v.loc !== 'reading', `kho ${e} không dính bộ lọc của kho ${W.ky}`); }
      v = await bam(W.ky); co(v.loc === 'reading', `về kho ${W.ky} còn bộ lọc Đọc (${v.loc})`);
      await p.goBack(); const cuoi = W.kho[W.kho.length - 1], truoc = W.kho.filter((e) => e !== 'TOEIC').pop(); /* TOEIC tạm khóa: mở đề của kỳ thi khác */ await cho('#/luyen-tap/' + cl(cuoi)); v = await xem(); co(v.on === cuoi, `Back về kho ${cuoi} (${v.h})`); if (cuoi !== truoc) await bam(truoc);
      /* Mở một đề của kho khác VSTEP rồi thoát: về đúng kho đó */
      await p.click('.ltd .g-auto [data-start]'); await p.click('.cg-hop [data-dlg=khong]'); await p.waitForFunction(() => /luyen-tap\/(?!kho-de)/.test(App.loc.hash)); await p.waitForTimeout(250); await p.click('.exam-bar a.ib'); await cho('#/luyen-tap/' + cl(truoc)); v = await xem(); co(v.on === truoc, `thoát đề thì về kho ${truoc} (${v.h})`);
      const n0 = await p.evaluate(() => history.length), menu = p.locator('.side a[href*="luyen-tap"][aria-current=page], .tabbar a[href*="luyen-tap"]').locator('visible=true').first();
      if (await menu.count()) { await menu.click(); await p.waitForTimeout(150); co(await p.evaluate(() => history.length) === n0 && (await xem()).on === truoc, 'bấm lại mục Luyện tập không thêm lịch sử'); }
      await treo('Luyện tập', W.kho[0]); await bam(truoc);
      /* Menu trái: nhánh Luyện tập mở, gập được, bên trong từng kỳ thi (anh 28/12/2026) */
      const mn = () => p.evaluate(() => [...document.querySelectorAll('.side .nav-a')].filter((x) => x.offsetWidth && /luyen-tap/.test(x.getAttribute('href'))).map((x) => [x.innerText.trim(), x.getAttribute('aria-current') === 'page']));
      if (w >= 1024 && !W.khach) { for (const e of W.kho) { await p.click(`.side .nav-kho[href$="${cl(e)}"]`); await cho('#/luyen-tap/' + cl(e)); v = await xem(); const m = await mn(); co(v.on === e && v.ky === e && m.map((x) => x[0]).join() === W.kho.join() && m.filter((x) => x[1]).map((x) => x[0]).join() === e, `menu Luyện tập, mục ${e}: mở đúng kho, sáng đúng mục (${JSON.stringify(m)})`); }
        const cha = p.locator('.side [data-nhanh=practice] .nav-cha'), tt = async () => [await cha.getAttribute('aria-expanded'), await cha.getAttribute('aria-current'), await p.locator('.side [data-nhanh=practice] .nav-kho').count()].join(), h0 = await p.evaluate(() => App.loc.hash);
        co(/Luyện tập/.test(await cha.innerText()) && await cha.locator('.chev svg').count() === 1 && await tt() === 'true,false,' + W.kho.length, 'menu: hàng Luyện tập có mũi tên, mở sẵn'); await cha.click(); await p.waitForTimeout(80); co(await tt() === 'false,true,0' && await p.evaluate(() => App.loc.hash) === h0 && await p.evaluate(() => document.activeElement.matches('.nav-cha')), 'menu: bấm thì gập, hàng Luyện tập sáng thay, trang không đổi, con trỏ còn ở đó');
        await p.reload(); await cho(h0); co(await tt() === 'false,true,0', 'menu: tải lại trang vẫn nhớ đang gập'); await cha.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(80); co(await tt() === 'true,false,' + W.kho.length, 'menu: phím Enter mở lại');
        await p.setViewportSize({ width: 900, height: 700 }); const g = await mn(); co(g.length === 1 && g[0][1], 'menu chỉ có biểu tượng: một mục Luyện tập'); await p.setViewportSize({ width: w, height: 800 }); }
    } else {
      const khac = W.ky === 'TOEIC' ? 'VSTEP' : 'TOEIC'; await toi('#/luyen-tap/' + cl(khac), '#/luyen-tap'); const bao = await p.waitForFunction((k) => ((document.querySelector('.pr-khono') || {}).innerText || '').includes(k), khac, { timeout: 5000 }).then(() => 1, () => 0); v = await xem(); await chup('link-khac');
      co(v.ky === W.ky && bao, `link kho ${khac} mà chưa có khóa: mở kho ${W.ky} và nói rõ`);
    }
    if (who === 'ca-ba') {
      await p.goto('about:blank'); await p.goto(B + '#/luyen-tap/kho-de-ielts'); await p.waitForTimeout(700); co(/Không tìm thấy trang/.test(await p.innerText('body')), 'kho không có thật thì báo Không tìm thấy trang');
      await toi('#/luyen-tap', goc); await p.evaluate(() => { App.PATHS.TOEIC && (App.examOff = (e) => e === 'TOEIC'); App.loc.hash = '#/'; }); await p.waitForTimeout(250); await p.evaluate(() => { App.loc.hash = '#/luyen-tap/kho-de-toeic'; }); await cho('#/luyen-tap/' + cl('VSTEP')); v = await xem(); co(!await p.locator('.pr-khono').count(), 'kỳ thi admin đã ẩn thì không nhắc tên'); co(!v.kho.includes('TOEIC') && v.kho.length === 2 && v.ky !== 'TOEIC', 'admin ẩn TOEIC: mất tab TOEIC, link TOEIC về kho khác');
    }
    /* Thi thử: cùng hàng tab, cùng cách đi */
    { const xt = () => p.evaluate(() => { const A = App, N = [...document.querySelectorAll('.pr-kho a')], m = document.querySelector('.pr-kho [aria-current=page]'), T = [...document.querySelectorAll('.mock-card h3')].map((x) => x.textContent.trim());
        return { h: A.loc.hash, kho: N.map((x) => x.dataset.ex), so: N.every((x) => +x.querySelector('i').textContent === A.MOCKS.filter((t) => A.examOf(t) === x.dataset.ex).length), on: m ? m.dataset.ex : '', ky: [...new Set(T.map((x) => A.examOf(A.MOCKS.find((t) => t.title === x) || {})))].join(), n: T.length, ten: document.title,
          tran: document.documentElement.scrollWidth > innerWidth + 1, y: N[0] ? Math.round(N[0].getBoundingClientRect().top + scrollY) : 0, hang: new Set(N.map((x) => Math.round(x.getBoundingClientRect().top))).size, day: !N[0] || innerWidth > 560 || N[0].parentElement.getBoundingClientRect().width > innerWidth - 40, rong: N.every((x) => x.scrollWidth <= x.clientWidth + 1), cu: !!document.querySelector('.filters [data-ex]') }; });
      const ct = (h) => p.waitForFunction((h) => window.App && App.loc && App.loc.hash === h && document.querySelector('.mk-fmt'), h, { timeout: 9000 }).then(() => p.waitForTimeout(120), () => 0), tt = async (h, d) => { await p.evaluate(() => sessionStorage.removeItem('itts-ex')); await p.goto('about:blank'); await p.goto(B + h); await ct(d); }, G = nhieu ? '#/thi-thu/' + cl(W.ky) : '#/thi-thu';
      await tt('#/thi-thu', G); let x = await xt(); await chup('thi-mo'); co(x.h === G && x.ky === W.ky && x.n && !x.cu, `Thi thử mở đúng ${W.ky} (${x.h}, ${x.n} đề ${x.ky})`); co(x.kho.join() === W.kho.join() && x.so && !x.tran, nhieu ? 'Thi thử: đủ tab, số đề đúng' : 'Thi thử: không có tab');
      if (nhieu) {
        co(x.on === W.ky && x.hang === 1 && x.rong && x.day && x.ten.includes('Thi thử ' + W.ky), 'Thi thử: tab sáng đúng, một hàng, không cắt chữ, tên trang theo tab');
        const y0 = x.y; for (const e of W.kho.slice(1)) { await p.click(`.pr-kho [data-ex=${e}]`); await ct('#/thi-thu/' + cl(e)); x = await xt(); await chup('thi-' + e); co(x.on === e && x.ky === e && x.n && x.y === y0 && !x.tran, `Thi thử sang ${e}: ${x.n} đề ${x.ky}, đứng yên ${y0}/${x.y}`); }
        const cuoi = W.kho.filter((e) => e !== 'TOEIC').pop(), lk = '#/thi-thu/' + cl(cuoi), n0 = await (async () => { await p.click(`.pr-kho [data-ex=${cuoi}]`); await ct(lk); return p.evaluate(() => history.length); })(), menu = p.locator('.side a[href*="thi-thu"], .tabbar a[href*="thi-thu"]').locator('visible=true').first();
        if (await menu.count()) { await menu.click(); await p.waitForTimeout(150); co(await p.evaluate(() => history.length) === n0 && (await xt()).on === cuoi, 'bấm lại mục Thi thử không thêm lịch sử'); }
        await treo('Thi thử', W.kho[0]); await p.click(`.pr-kho [data-ex=${cuoi}]`); await ct(lk);
        await p.click('.mock-card:not(.g-locked) .tc-acts a'); await p.waitForFunction(() => /thi-thu\/(?!kho-de)/.test(App.loc.hash)); await p.waitForTimeout(250); await p.click('.exam-bar a.ib'); await ct(lk); x = await xt(); co(x.h === lk && x.on === cuoi, `thoát đề thi thì về tab ${cuoi} (${x.h})`);
        await p.evaluate(() => { App.loc.hash = '#/luyen-tap'; }); await cho('#/luyen-tap/' + cl(cuoi)); co((await xem()).on === cuoi, 'sang Luyện tập vẫn đúng kỳ thi vừa xem');
      }
      /* Đầu trang không có khối mở đầu (anh 31/12/2026): đề đang dở đứng đầu, đề nên làm trước chỉ mang nhãn nhỏ, mọi đề đều vào thi được từ thẻ */
      co(!await p.locator('#view .hz').count(), 'Thi thử: không có khối mở đầu');
      if (who === 'khach') co(!await p.locator('.tc-st.goi').count(), 'Thi thử, khách chỉ có một đề: không gắn nhãn Nên làm trước');
      if (who === 'vstep-aptis') for (const e of ['VSTEP', 'APTIS']) {
        const h = '#/thi-thu/' + cl(e), ve = async (nhap, xong) => { await p.evaluate(([e, nhap, xong]) => { const A = App, M = A.MOCKS.filter((T) => A.examOf(T) === e), S = A.store.get(); Object.keys(localStorage).filter((k) => k.startsWith('itts-mock-')).forEach((k) => localStorage.removeItem(k)); S.tests = [];
            const con = M.filter((T) => !A.deGiu(T)), giu = M.filter(A.deGiu); if (nhap) localStorage.setItem('itts-mock-' + con[con.length - 1].id, JSON.stringify({ sec: 1, left: [60, 60, 60, 60, 60] })); giu.slice(0, xong).forEach((T) => S.tests.push({ id: T.id, skill: 'mock', score10: 5, at: Date.now() })); A.store.save(); A.loc.hash = '#/'; }, [e, nhap, xong]); await p.waitForTimeout(150); await p.evaluate((h) => { App.loc.hash = h; }, h); await ct(h);
            return p.evaluate(() => { const C = [...document.querySelectorAll('.mock-card')], ten = (c) => c && c.querySelector('h3').textContent, g = C.filter((c) => c.querySelector('.tc-st.goi')); return { dau: ten(C[0]), tt: (C[0].querySelector('.tc-st') || {}).textContent || '', nut: C[0].querySelector('.tc-acts a').textContent, goi: g.map(ten), top: Math.round(C[0].getBoundingClientRect().top + scrollY) }; }); };
        const con = await p.evaluate((e) => { const L = App.MOCKS.filter((T) => App.examOf(T) === e), c = L.filter((T) => !App.deGiu(T)), g = L.filter(App.deGiu); return { cuoi: c[c.length - 1].title, giu: g.map((T) => T.title), con0: c[0].title }; }, e);
        let y = await ve(0, 0); await chup('nhan-' + e); co(y.dau === con.giu[0] && y.goi.join() === con.giu[0] && y.top < 640, `${e} chưa làm đề nào: ${con.giu[0]} đứng đầu, một nhãn Nên làm trước, thấy ngay màn đầu (${JSON.stringify(y)})`);
        y = await ve(1, 2); await chup('dang-do-' + e); co(y.dau === con.cuoi && /làm dở/.test(y.tt) && /Làm tiếp/.test(y.nut) && !y.goi.length, `${e} đang dở đề cuối kho: đề đó đứng đầu, có nút Làm tiếp (${JSON.stringify(y)})`);
        y = await ve(0, 12); co(y.goi.join() === con.giu[12] && y.dau === con.giu[12], `${e} đã làm 12 đề: đề thứ 13 vẫn thấy ngay (${JSON.stringify(y)})`);
        y = await ve(0, 99); co(y.goi.join() === con.con0 && y.dau === con.con0, `${e} làm hết nhóm trọn vẹn: nhóm kia lên trước (${JSON.stringify(y)})`);
        if (w >= 1024) { await ve(0, 0); while (await p.locator('[data-allg]', { hasText: 'Xem đủ' }).count()) await p.locator('[data-allg]', { hasText: 'Xem đủ' }).first().click();
          const L = await p.evaluate(() => [...document.querySelectorAll('.mock-card .tc-acts a')].map((a) => a.getAttribute('href'))), hu = []; for (const l of L) { await p.evaluate((l) => { App.loc.hash = l; }, l); await p.waitForFunction((l) => App.loc.hash === l && [...document.querySelectorAll('button')].some((x) => /Bắt đầu thi/.test(x.textContent)), l, { timeout: 5000 }).catch(() => hu.push(l)); }
          co(L.length === 50 && new Set(L).size === 50 && !hu.length, `${e}: 50 thẻ đều vào thi được (${L.length}, hỏng ${hu.join()})`); }
        await p.evaluate((h) => { App.loc.hash = h; }, h); await ct(h);
      }
      /* Nút trên thẻ đề: rê chuột, đi tới bằng bàn phím thì nền màu nhấn chữ trắng (anh 31/12/2026); máy cảm ứng chạm xong không kẹt màu */
      if (who === 'vstep-aptis') for (const [ten, h, o] of [['Thi thử', '#/thi-thu/kho-de-vstep', '.mock-card .tc-acts .btn'], ['Luyện tập', '#/luyen-tap/kho-de-vstep', '.ltd .tc-acts .btn']]) {
        await p.evaluate((h) => { App.loc.hash = h; }, h); await p.waitForSelector(o); await p.waitForTimeout(200); const n = p.locator(o).first(), mau = async () => { await p.waitForTimeout(350); return n.evaluate((x) => { const c = getComputedStyle(x), t = document.createElement('i'); t.style.color = 'var(--ac)'; document.body.append(t); const ac = getComputedStyle(t).color; t.remove(); return c.backgroundColor === ac && c.color === 'rgb(255, 255, 255)'; }); };
        await n.scrollIntoViewIfNeeded(); await p.mouse.move(1, 1); const thuong = await mau(); await n.hover(); const re = await mau(); await chup('re-' + (ten === 'Thi thử' ? 'thi' : 'luyen')); await p.mouse.move(1, 1); await n.focus(); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); const phim = await mau();
        co(!thuong && re === (w >= 700) && phim, `${ten}: nút trên thẻ ${w >= 700 ? 'rê chuột thì đỏ' : 'chạm xong không kẹt đỏ'}, bàn phím tới thì đỏ (${thuong}, ${re}, ${phim})`); }
      if (!nhieu) { const khac = W.ky === 'TOEIC' ? 'VSTEP' : 'TOEIC'; await tt('#/thi-thu/' + cl(khac), '#/thi-thu'); x = await xt(); await chup('thi-link-khac'); co(x.ky === W.ky && ((await p.locator('.pr-khono').innerText().catch(() => '')) || '').includes(khac), `link Thi thử ${khac} mà chưa có khóa: mở ${W.ky} và nói rõ`); const mh = await p.evaluate(() => [...document.querySelectorAll('.side a,.tabbar a')].map((a) => a.getAttribute('href')).filter((h) => /luyen-tap|thi-thu/.test(h))); co(mh.length && mh.every((h) => !/kho-de/.test(h)), 'một kỳ thi: mục trên menu trỏ địa chỉ gọn (' + mh + ')'); co(!await p.locator('[data-nhanh=practice]').count(), 'một kỳ thi: menu là mục Luyện tập, không có nhánh'); }
    }
    co(!loi.length, 'không lỗi JS ' + loi.slice(0, 2).join(' | ')); await c.close(); return ra;
  };
  const V = Object.keys(WHO).flatMap((x) => [[x, 1366], [x, x === 'ca-ba' ? 360 : 390]]), KQ = [];
  await Promise.all([0, 1, 2].map(async () => { while (V.length) { const [x, w] = V.shift(); KQ.push(...await mot(x, w).catch((e) => [[false, `${x} ${w}px: ${e.message.split('\n')[0]}`]])); } }));
  KQ.forEach(([ok, t]) => { if (!ok) hong++; console.log((ok ? 'OK  ' : 'LỖI ') + t); });
  await b.close(); console.log(hong ? hong + ' lỗi' : 'all passed'); process.exit(hong ? 1 : 0);
})();
