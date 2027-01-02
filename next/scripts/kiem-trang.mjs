/* Kiểm các trang App Router trên bản đã build:
   1. Mọi trang: tiêu đề, mô tả, canonical, og đúng như trang tĩnh; đang chặn Google; không còn ITTS_GOC, document.write.
   2. Trình duyệt: mở thẳng từng nhóm trang, chuyển trang, Quay lại, hộp thoại; Next không tải lại trang, không đổi địa chỉ, không trả tiêu đề cũ.
   Cần npm run build && npm run start (O=địa chỉ khác), database đã nạp bài (npm run bai -- nap).   node scripts/kiem-trang.mjs   (~40 giây) */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { GOC } from './env.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const O = (process.env.O || 'http://localhost:3100').replace(/\/$/, ''), { trang, goc } = JSON.parse(readFileSync(path.join(GOC, '.goi/trang.json'), 'utf8')), d = (p) => (p ? `/${p}/` : '/');
let sai = 0; const la = (t, ok, x) => { if (!ok) sai++; console.log(ok ? '✓' : '✗', t, ok || x === undefined ? '' : JSON.stringify(x).slice(0, 500)); };
const bo = (s) => (s || '').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');

const lech = [], P = Object.keys(trang), seo = JSON.parse(readFileSync(path.join(GOC, '.goi/trang.json'), 'utf8')).seo.seo;
for (let i = 0; i < P.length; i += 20) await Promise.all(P.slice(i, i + 20).map(async (p) => {
  const r = await fetch(O + d(p)), h = await r.text(), dau = h.slice(0, h.indexOf('</head>')), m = (n) => bo((dau.match(new RegExp(`(?:name|property)="${n}" content="([^"]*)"`)) || [])[1]), x = trang[p], t = seo[p] && seo[p][0] ? seo[p][0] : x.t;
  const co = [r.status, bo((dau.match(/<title>([^<]*)/) || [])[1]), bo((dau.match(/rel="canonical" href="([^"]*)/) || [])[1]), m('og:title'), m('og:url'), m('og:image'), /^noindex/.test(m('robots')), !!m('description'), !/ITTS_GOC\s*=[^=]|document\.write/.test(h)];
  const mong = [200, t, goc.replace(/\/*$/, '/') + x.c, t, goc.replace(/\/*$/, '/') + x.c, x.a, true, true, true]; if (JSON.stringify(co) !== JSON.stringify(mong)) lech.push([p, co, mong]);
}));
la(`${P.length} trang: thẻ đầu trang đúng, chặn Google, không ITTS_GOC, document.write`, !lech.length, lech[0]);
const ma = async (u) => (await fetch(O + u, { redirect: 'manual' })).status;
la('đề vừa thêm, địa chỉ sâu mở được; file không có thì 404', (await ma('/thi-thu/de-chua-co/')) === 200 && (await ma('/khoa-hoc/vstep-b1ft/buoi-3/phan-1/')) === 200 && (await ma('/thi-thu/x.js')) === 404 && (await ma('/a/b/c.png')) === 404 && (await ma('/api/khong-co')) === 404);

const motFile = [...(await (await fetch(O + '/thi-thu/')).text()).matchAll(/<script src="\/_next\/static\/chunks\/([^"]+)" async/g)].map((m) => m[1]).pop();
const b = await chromium.launch(), loi = [];
const mo = async (w, h, khach) => {
  const c = await b.newContext({ viewport: { width: w, height: h } }); await c.addInitScript((k) => { try { ['itts-tour-off', 'itts-sw-off'].forEach((x) => localStorage.setItem(x, '1')); if (k) sessionStorage.setItem('itts-login', ''); } catch { /* bỏ qua */ } }, khach);
  const p = await c.newPage(); p.setDefaultTimeout(15000); p.on('pageerror', (e) => loi.push(p.url() + ' ' + e.message.slice(0, 200))); p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) loi.push(p.url() + ' ' + m.text().slice(0, 200)); }); return p;
};
const san = (p) => p.waitForFunction(() => window.App && App.goiCo && App.goiCo(['react']) && (document.getElementById('full') || document.getElementById('view') || { children: [] }).children.length && !document.querySelector('.ss-wait') && window.next && document.readyState === 'complete');
const nghi = (p, n = 500) => p.waitForTimeout(n);
await Promise.all([[390, 844], [1280, 860]].map(async ([w, h]) => {
  const p = await mo(w, h), ten = w < 600 ? 'điện thoại' : 'máy tính', T = {};
  for (const u of ['', 'thi-thu', 'thi-thu/kho-de-vstep', 'khoa-hoc/vstep-b1', 'khoa-hoc/vstep-b1ft/so-cau-sai', 'luyen-tap/kho-de-aptis', 'module/tu-vung', 'chon-lo-trinh/aptis', 'ho-so', 'dang-ky-thi/moi', 'thanh-toan', 'tien-do', 'khoa-hoc/vstep-b1ft/buoi-1']) {
    await p.goto(O + d(u)); await san(p).catch(async (e) => { console.log('  kẹt ở', d(u), await p.evaluate(() => JSON.stringify([!!window.App, !!window.ITTS_REACT, !!window.next, document.readyState, document.title, (document.getElementById('app') || {}).outerHTML?.slice(0, 300)]))); throw e; }); await nghi(p, 700);
    T[u] = await p.evaluate(() => ({ t: document.title, u: location.pathname, chu: document.getElementById('app').innerText.length, lap: document.querySelectorAll('#app').length }));
  }
  const xau = Object.entries(T).filter(([, x]) => x.chu < 80 || x.lap !== 1 || !/The Tutors/.test(x.t) || (x.t === 'The Tutors'));
  la(`${ten}: ${Object.keys(T).length} trang mở thẳng đều có nội dung, tiêu đề của app`, !xau.length, xau);
  await p.goto(O + '/thi-thu/'); await san(p); await nghi(p); await p.evaluate(() => { window.__mot = 1; });
  const di = async (k) => { await p.evaluate((x) => { App.loc.hash = x; }, k); await nghi(p); }, o = () => p.evaluate(() => [location.pathname, window.__mot || 0, document.title.split(' · ')[0]]);
  await di('#/luyen-tap'); await di('#/ho-so'); const a = await o(); await p.goBack(); await nghi(p); const c1 = await o(); await p.goBack(); await nghi(p); const c2 = await o(); await p.goForward(); await nghi(p); const c3 = await o();
  la(`${ten}: chuyển trang, Quay lại, Tiến: đúng địa chỉ, không tải lại`, a[0] === '/ho-so/' && /^\/luyen-tap\//.test(c1[0]) && /^\/thi-thu\//.test(c2[0]) && /^\/luyen-tap\//.test(c3[0]) && [a, c1, c2, c3].every((x) => x[1] === 1) && c2[2] !== c1[2], [a, c1, c2, c3]);
  await p.evaluate(() => { App.dialog({ title: 'Thử', body: '<p>Thử</p>', ok: 'Được' }); }); await nghi(p); const coHop = await p.locator('.dlg-back').count(); await p.goBack(); await nghi(p); const e = await o();
  la(`${ten}: Quay lại chỉ đóng hộp thoại`, coHop === 1 && !(await p.locator('.dlg-back').count()) && /^\/luyen-tap\//.test(e[0]) && e[1] === 1, e);
  /* Đổi trang liền tay: Next không được ghi lại địa chỉ cũ */
  await p.evaluate(async () => { for (const k of ['#/ho-so', '#/thi-thu', '#/module', '#/tien-do']) { App.loc.hash = k; await new Promise((r) => setTimeout(r, 15)); } }); await nghi(p, 800); const f = await o(); la(`${ten}: đổi trang liền tay vẫn đứng ở trang cuối`, f[0] === '/tien-do/' && f[1] === 1, f);
  la(`${ten}: màn và Next dùng chung một bản React`, await p.evaluate(() => !!window.ITTS_REACT && !performance.getEntriesByType('resource').some((x) => /\/goi\/react-\d/.test(x.name)) && performance.getEntriesByType('resource').some((x) => /\/goi\/react-n-/.test(x.name))));
}));
const k = await mo(390, 844, true); await k.goto(O + '/'); await san(k); await nghi(k, 800); la('khách: trang chủ có nút chọn kỳ thi', (await k.locator('[data-gxoex]').count()) > 1); await k.evaluate(() => { App.loc.hash = '#/thi-thu'; }); await nghi(k, 900); const k1 = await k.evaluate(() => location.pathname); await k.goBack(); await nghi(k, 700); la('khách: sang Thi thử rồi Quay lại Trang chủ', /^\/thi-thu/.test(k1) && (await k.locator('[data-gxoex]').count()) > 1, k1);
/* Mã của Next hỏng (vừa đăng bản mới, mạng chập chờn): app vẫn chạy, không tải lại liên tục */
await Promise.all([['hỏng hết', () => true], ['hỏng một file', (u) => u.includes(motFile)]].map(async ([ten, chan]) => {
  const x = await mo(390, 844); let tai = 0; await x.route('**/_next/static/chunks/**', (r) => (chan(r.request().url()) ? r.abort() : r.continue())); x.on('request', (r) => { if (r.isNavigationRequest()) tai++; });
  await x.goto(O + '/thi-thu/'); const duoc = await x.waitForFunction(() => window.App && document.getElementById('view') && document.getElementById('view').children.length && !document.querySelector('.ss-wait'), null, { timeout: 14000 }).then(() => 1, () => 0); await nghi(x, 2500); la(`mã của Next ${ten}: app vẫn mở, tải trang đúng một lần`, duoc && tai === 1, [duoc, tai]);
}));
/* Có thứ chen vào trang trước lúc React nhận trang: dải "Đang xem bản nháp", thẻ lạ của tiện ích trình duyệt */
await Promise.all([['bản nháp trong máy', (p) => p.addInitScript(() => { localStorage.setItem('itts-admin-draft', JSON.stringify({ CONTACT: { hotline: '' } })); })], ['tiện ích chen thẻ lạ', (p) => p.addInitScript(() => { addEventListener('DOMContentLoaded', () => { const x = document.createElement('div'); x.innerHTML = '<p>lạ</p>'; document.body.prepend(x, document.createElement('noscript')); document.body.append('chữ lạ'); }); })]].map(async ([ten, dat], i) => {
  const c = await b.newContext({ viewport: { width: 1280, height: 860 } }), x = await c.newPage(); x.on('pageerror', (e) => { if (!i) loi.push(ten + ' ' + e.message.slice(0, 160)); }); await x.addInitScript(() => localStorage.setItem('itts-tour-off', '1')); await dat(x);
  await x.goto(O + '/khoa-hoc/'); await nghi(x, 4000); const n = await x.evaluate(() => document.getElementById('app').innerText.length); await x.evaluate(() => { App.loc.hash = '#/thi-thu'; }); await nghi(x, 700); const m = await x.evaluate(() => document.getElementById('app').innerText); la(`${ten}: app còn nguyên, bấm sang trang khác được`, n > 200 && m.length > 200 && /thi-thu/.test(x.url()), [n, m.length, x.url()]);
}));
const kx = await mo(1280, 860); await kx.goto(O + '/version.json'); await kx.setContent(`<iframe src="${O}/index.html?pv=1" style="width:400px;height:800px"></iframe>`); await nghi(kx, 3500); const fx = kx.frames()[1]; await fx.evaluate(() => { window.__mot = 1; const a = document.createElement('a'); a.href = '#/thi-thu'; document.body.appendChild(a); a.click(); }); await nghi(kx, 900);
la('khung xem trước trong trang quản trị: bấm link vẫn giữ chế độ xem trước', (await fx.evaluate(() => window.__mot === 1 && location.search)) === '?pv=1', fx.url());
const q = await mo(1280, 860); await q.goto(O + '/admin/khoa-hoc/'); await q.waitForFunction(() => document.querySelector('#admin').children.length > 1 || document.querySelector('#adm-u, .qtr-side, nav')); await nghi(q, 900); await nghi(q, 9000); /* quá 8 giây: React dự phòng không được chen vào trang quản trị */ la('trang quản trị không nạp React dự phòng', await q.evaluate(() => !performance.getEntriesByType('resource').some((x) => /react-g-/.test(x.name)))); la('trang quản trị mở', (await q.evaluate(() => document.querySelector('#admin').innerText.length)) > 40 && /Quản trị|quản trị/.test(await q.title()), await q.title());
await q.goto(O + '/mentor/'); await q.waitForFunction(() => document.querySelector('#admin').innerText.length > 40); await nghi(q, 700); la('Cổng Mentor mở', /Mentor/.test(await q.title()), await q.title());
/* Màn chờ nằm chính giữa (anh 30/12/2026); chưa đăng nhập thì ô đăng nhập hiện ngay, không chờ tải bài, không đụng nháp trên máy; đăng nhập xong đủ bài */
await Promise.all([[1895, 727], [1280, 800], [390, 844]].flatMap(([w, h]) => ['/admin/', '/mentor/'].map(async (u) => {
  const x = await mo(w, h); await x.route(/\/(goi|bai)\/[^?]*\.js|content-data/, () => {}); x.goto(O + u).catch(() => {}); await x.waitForSelector('#admin p'); await x.waitForFunction(() => getComputedStyle(document.getElementById('admin')).display === 'grid');
  const l = await x.evaluate(() => { const g = document.createRange(); g.selectNodeContents(document.querySelector('#admin p')); const r = g.getBoundingClientRect(); return [r.left + r.width / 2 - document.documentElement.clientWidth / 2, r.top + r.height / 2 - innerHeight / 2].map(Math.round); }); la(`màn chờ ${u} ${w}x${h} nằm chính giữa`, l.every((v) => Math.abs(v) <= 1), l); await x.context().close();
})));
{ const x = await mo(1280, 800); await x.addInitScript(() => { if (sessionStorage.getItem('itts-login') == null) sessionStorage.setItem('itts-login', ''); }); const nhap = JSON.stringify({ CONTACT: { hotline: '0909' }, VSTEP_SESSIONS: [{ _g: 'khong-co' }], _mv: {} }), mayGiu = () => x.evaluate(() => localStorage.getItem('itts-admin-draft'));
  await x.goto(O + '/version.json'); await x.evaluate((n) => { localStorage.setItem('itts-admin-draft', n); localStorage.setItem('itts-admin-unsaved', JSON.stringify({ at: Date.now(), v: { PRACTICE: [] }, b: { PRACTICE: 'x' } })); }, nhap); let ham = true; await x.route('**/bai/**', async (r) => { while (ham) await nghi(x, 100); r.continue().catch(() => {}); });
  await x.goto(O + '/admin/khoa-hoc/', { waitUntil: 'commit' }); la('chưa đăng nhập: ô đăng nhập hiện khi bài chưa tải xong', await x.waitForSelector('#adm-u', { timeout: 10000 }).then(() => true, () => false)); await nghi(x, 1500); la('màn đăng nhập không đụng nháp trên máy', (await mayGiu()) === nhap); await x.reload({ waitUntil: 'commit' }); await x.waitForSelector('#adm-u'); la('màn đăng nhập không đụng phần đang sửa chưa lưu', await x.evaluate(() => /PRACTICE/.test(localStorage.getItem('itts-admin-unsaved') || ''))); ham = false;
  await x.evaluate(() => localStorage.removeItem('itts-admin-draft')); await x.fill('#adm-u', 'admin'); await x.fill('#adm-p', 'admin'); await x.keyboard.press('Enter'); await x.waitForSelector('.qtr-side'); const n = await x.evaluate(() => [location.pathname, App.adm.W.VSTEP_SESSIONS.length, App.adm.W.VSTEP_SESSIONS.concat(...Object.values(App.adm.W.COURSE_SESSIONS)).filter((s) => !(s.parts || []).length || !s.parts.some((q) => (q.pages || []).length)).length, App.adm.W.MOCKS.filter((m) => !(m.secs || m.L)).length]);
  if (!n[1]) console.log('  Trang quản trị không có bài nào. Database của máy chủ này đã nạp bài chưa: npm run bai -- nap'); la('đăng nhập xong: đúng trang, đủ nội dung bài và đề', n[0] === '/admin/khoa-hoc/' && n[1] > 0 && !n[2] && !n[3], n); }
la('không lỗi JavaScript, không lỗi nhận trang của React', !loi.length, loi.slice(0, 5));
await b.close(); console.log(sai ? sai + ' lỗi' : 'đạt hết'); process.exit(sai ? 1 : 0);
