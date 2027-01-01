/* Bấm hết mọi nút (integration test phía trình duyệt): đi từng vai (khách, đang học VSTEP + APTIS, TOEIC, hết hạn, demo, nhân viên quản trị, Mentor),
   theo mọi đường dẫn tìm thấy, bấm thử mỗi kiểu nút, điền mỗi kiểu ô một lần, kể cả nút nằm trong hộp thoại vừa mở.
   Hỏng khi: có lỗi JavaScript, hoặc bấm xong màn thành trắng. Máy chủ là mã .gs thật chạy trong Node (scripts/may-chu-gia.js), không gọi mạng thật.
     python3 scripts/may-chu.py &  node test/tich-hop/bam-het.cjs [vai] [dt]        (~4 phút; dt: chỉ màn điện thoại, mt: chỉ máy tính; GHI=1 in từng chỗ đã bấm) */
const { chromium } = require('../../scripts/chu-thuong.js').hienThu(), fs = require('fs'), path = require('path'), maySV = require('../../scripts/may-chu-gia.js');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, ''), [ONLY, COO] = process.argv.slice(2), DAY = 864e5;
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2', 'aptis-a2', 'aptis-b1', 'aptis-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
const goi = (ids, ago) => ids.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const VAI = {
  'khách': { trang: 'index.html' }, demo: { trang: 'index.html', demo: 1 },
  'VSTEP + APTIS': { trang: 'index.html', L: goi(VA, 20), ex: 'VSTEP', mentor: { v2: 1, used: 1, buys: [{ name: 'Mentor 5 ngày', n: 5, at: Date.now() - DAY, price: 1 }] }, modules: { vocab: Date.now() } },
  TOEIC: { trang: 'index.html', L: goi(TO, 5), ex: 'TOEIC' }, 'hết hạn': { trang: 'index.html', L: goi(VA, 240), ex: 'APTIS' },
  'quản trị': { trang: 'admin.html', nv: 1 }, Mentor: { trang: 'mentor.html', nv: 1 },
};
const TRANG = Object.keys(JSON.parse(fs.readFileSync(path.join(__dirname, '../../src/dia-chi.json'), 'utf8')).trang).map((t) => '#/' + t)
  .concat('#/khoa-hoc/vstep-b1', '#/khoa-hoc/toeic-450', '#/khoa-hoc/vstep-b1ft/buoi-1', '#/khoa-hoc/vstep-b1ft/buoi-1/phan-1', '#/khoa-hoc/vstep-b1ft/buoi-1/phan-2', '#/khoa-hoc/toeic-450/buoi-1/phan-1', '#/thi-thu/de-1', '#/ket-qua', '#/don-hang');
/* Chạy trong trang: bấm từng kiểu nút chưa bấm lần nào ở vai này. Trang tải lại giữa chừng thì phía Node gọi lại, phần đã bấm không lặp (window.__daBam ghi trước khi bấm) */
const bamTrang = async (h) => {
  const ngu = (ms) => new Promise((r) => setTimeout(r, ms)), da = window.__bam, DEM = [];
  const thay = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.disabled && getComputedStyle(e).visibility !== 'hidden'; };
  const kieu = (e) => { const d = [...e.attributes].filter((a) => /^data-/.test(a.name)).map((a) => a.name + (/^data-(a|act|go|t|k|tab|view|m)$/.test(a.name) && a.value.length < 24 ? '=' + a.value.replace(/\d+/g, '#') : '')).sort().join(','), c = [...e.classList].filter((x) => !/^(on|cur|ok|sel|bad|open|active|is-.*)$/.test(x)).slice(0, 4).join('.');
    return [e.tagName, e.type && e.tagName === 'INPUT' ? e.type : '', e.id.replace(/\d+/g, '#'), c, d, d || e.id ? '' : (e.closest('.dlg-back,[class*="page"],main,section') || document.body).className.toString().split(' ')[0]].join('|'); };
  const tim = () => [...document.querySelectorAll('button, summary, select, textarea, input, [role=button], [role=tab], [data-a], [contenteditable=true], td[data-id], tr[data-id]')].filter((e) => thay(e) && e.type !== 'file' && !da[kieu(e)]);
  const ve = async () => { for (let i = 0; i < 4 && document.querySelector('.dlg-back'); i++) { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await ngu(25); } if (location.hash !== h && window.App) { App._skipGuard = true; (App.loc || location).hash = h; await ngu(120); } };
  const mot = async (e) => { const k = kieu(e); da[k] = 1; await window.__daBam(k); DEM.push(k); const v = e.tagName;
    if (v === 'SELECT') { e.selectedIndex = Math.max(0, (e.selectedIndex + 1) % e.options.length); ['input', 'change'].forEach((t) => e.dispatchEvent(new Event(t, { bubbles: true }))); }
    else if (v === 'TEXTAREA' || (v === 'INPUT' && !/checkbox|radio|button|submit/.test(e.type)) || e.isContentEditable) { e.focus(); const x = /number|range/.test(e.type) ? '3' : e.type === 'date' ? '2027-03-01' : e.type === 'time' ? '09:30' : /tel/.test(e.type) ? '0900000002' : 'Thử <b>chữ</b> 123';
      if (e.isContentEditable) e.textContent = x; else { const P = v === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement; Object.getOwnPropertyDescriptor(P.prototype, 'value').set.call(e, x); }
      ['input', 'change'].forEach((t) => e.dispatchEvent(new Event(t, { bubbles: true }))); e.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); e.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true })); if (e.isConnected) e.blur(); }
    else e.click();
    await ngu(45); const a = document.querySelector('#app') || document.body; if ((a.innerText || '').trim().length < 8 && !document.querySelector('.dlg-back')) { await ngu(900); if ((a.innerText || '').trim().length < 8 && !document.querySelector('.dlg-back')) await window.__trang(k); } };
  await ve(); const T0 = Date.now();
  for (let vong = 0; vong < 160 && Date.now() - T0 < 25000; vong++) {
    const L = tim(), hop = L.filter((e) => e.closest('.dlg-back')); const e = (hop.length ? hop : L)[0]; if (!e) { if (document.querySelector('.dlg-back') || location.hash !== h) { await ve(); if (!tim().length) break; continue; } break; }
    await mot(e); if (!hop.length && location.hash !== h) { /* nút dẫn sang màn khác: bấm thử vài nút ở đó luôn */ for (let j = 0; j < 6; j++) { const M = tim(); if (!M.length) break; await mot(M[0]); } await ve(); }
  }
  await ve(); return { n: DEM.length, link: [...new Set([...document.querySelectorAll('a[href^="#/"], a[href^="/"]')].map((a) => { const x = a.getAttribute('href'); return x[0] === '#' ? x : '#' + x; }))] };
};
(async () => {
  const b = await chromium.launch(); let sai = 0, tong = 0, man = 0; const LOI = new Map();
  const vai = async (ten, co) => {
    const W = VAI[ten], may = maySV(), _ = ten === 'quản trị' && ['CHO001', 'CHO002'].forEach((id) => may.post({ action: 'mentor_ord_new', id, tok: id.repeat(6), total: 500000, phone: '0912345678', name: 'Lan Thử', what: '3 tháng' })), c = await b.newContext({ viewport: co === 'dt' ? { width: 390, height: 844 } : { width: 1280, height: 850 }, isMobile: co === 'dt', hasTouch: co === 'dt', locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh', reducedMotion: 'reduce' });
    await c.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => (r.request().isNavigationRequest() ? r.fulfill({ contentType: 'text/html', body: 'ngoai' }) : r.abort())); await may.noi(c);
    const p = await c.newPage(), da = {}; let cuoi = '', dang = '';
    const loi = (k, x) => { const s = `${ten}, ${co}, ${dang}`; const g = k + ' ‹' + x + '›'; if (!LOI.has(g)) { LOI.set(g, s); sai++; } };
    c.on('page', (q) => { if (q !== p) q.close().catch(() => {}); }); p.on('dialog', (d) => d.accept('Thử').catch(() => {})); p.on('pageerror', (e) => loi('LỖI JS ' + e.message.split('\n')[0] + ' @' + (String(e.stack).split('\n').slice(1, 4).map((x) => x.trim().replace(/https?:\/\/[^/]+\/|\?v=\d+/g, '')).join(' < ')), cuoi));
    await p.exposeFunction('__daBam', (k) => { da[k] = 1; cuoi = k; if (process.env.GHI) console.log(`${ten} ${dang} ${k}`); }); await p.exposeFunction('__trang', (k) => loi('Màn trắng', k));
    await p.addInitScript(() => { window.print = () => {}; window.close = () => {}; });
    await p.goto(O + W.trang); await p.evaluate((W) => { localStorage.setItem('itts-tour-off', '1'); localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-hints-seen', '["x"]'); if (W.nv) { localStorage.setItem('itts-mp-key', 'mentor-12345'); localStorage.setItem('itts-mq-key', W.khoa); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); return; }
      if (W.demo) { sessionStorage.setItem('itts-login', 'demo'); sessionStorage.setItem('itts-demo-tab', 'xong'); return; } if (!W.L) { sessionStorage.setItem('itts-login', ''); return; }
      sessionStorage.setItem('itts-login', 'u1'); localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }]));
      localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: W.L.map((i) => i.cid), course: W.L[1].cid, profile: { name: 'Lan', focus: { ex: W.ex, at: Date.now() } }, account: { v2: 1, v3: 1, items: W.L }, mentor: W.mentor, modules: W.modules })); }, { ...W, khoa: may.KEY });
    await p.goto('about:blank'); await p.goto(O + W.trang); await p.waitForTimeout(900); if (W.nv) await p.waitForFunction(() => document.querySelectorAll('nav a[href^="#/"]').length > 3, null, { timeout: 20000 });
    const giu = await p.evaluate(() => [Object.assign({}, localStorage), Object.assign({}, sessionStorage)]), Q = W.nv ? ['#/'].concat(await p.$$eval('a[href^="#/"]', (L) => [...new Set(L.map((x) => x.getAttribute('href')))])) : TRANG.slice(), xep = new Set(Q.map((x) => x.replace(/\d+/g, '#')));
    for (let i = 0; i < Q.length && i < 260; i++) { const h = Q[i]; dang = h; man++; let r = null;
      for (let lan = 0; lan < 12 && !r; lan++) try {
        if (!p.url().startsWith(O) || lan) { await p.goto(O + W.trang); await p.waitForTimeout(500); }
        if (await p.evaluate(([l, s]) => sessionStorage.getItem('itts-login') !== s || localStorage.getItem('itts-mp-key') !== l, [giu[0]['itts-mp-key'] ?? null, giu[1]['itts-login'] ?? null])) { /* vừa bấm Đăng xuất: vào lại */ await p.evaluate(([l, s]) => { localStorage.clear(); Object.assign(localStorage, l); sessionStorage.clear(); Object.assign(sessionStorage, s); }, giu); await p.reload(); await p.waitForTimeout(500); }
        await p.evaluate(([h, d]) => { window.__bam = d; if (window.App) { App._skipGuard = true; (App.loc || location).hash = h; } }, [h, da]); await p.waitForTimeout(250); r = await p.evaluate(bamTrang, h);
      } catch (e) { if (!/navigat|destroyed|closed|detached/i.test(e.message)) { loi('Bài kiểm vướng ' + e.message.split('\n')[0], cuoi); break; } await p.waitForTimeout(200); }
      if (!r) loi('Mở 12 lần không đi hết được màn', cuoi);
      if (r) { tong += r.n; r.link.forEach((x) => { const k = x.replace(/\?.*/, '').replace(/\d+/g, '#').replace(/(vstep|aptis|toeic)-[ab#]\w*/, 'khoa'); if (!xep.has(k)) { xep.add(k); Q.push(x); } }); } }
    const it = Object.keys(da).length, can = ten === 'Mentor' ? 20 : 120; if (it < can) loi(`Chỉ bấm được ${it} kiểu nút, phải từ ${can}`, 'có thể trang không nạp hoặc chưa vào được vai');
    console.log(`${ten}, ${co}: ${Object.keys(da).length} kiểu nút, ô; ${Q.length} đường dẫn`); await c.close();
  };
  const V = []; Object.keys(VAI).forEach((t) => { if (ONLY && ONLY !== t) return; if (COO !== 'dt') V.push([t, 'mt']); if (COO !== 'mt' && ['khách', 'VSTEP + APTIS', 'Mentor'].includes(t)) V.push([t, 'dt']); });
  await Promise.all([0, 1, 2].map(async () => { while (V.length) await vai(...V.shift()); })); await b.close();
  LOI.forEach((o, k) => console.log(k + '\n      ' + o)); console.log(sai ? `bam-het: ${sai} lỗi, đã bấm ${tong} lần ở ${man} màn` : `bam-het: đạt, đã bấm ${tong} lần ở ${man} màn, không lỗi`); process.exit(sai ? 1 : 0);
})();
