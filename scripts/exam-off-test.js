/* Ẩn, mở lại một kỳ thi (EXAMS[kỳ thi].on, admin › Thông tin kỳ thi). TOEIC đang ẩn từ 30/12/2026. Bài này chạy CẢ HAI trạng thái, đặt công tắc bằng content-data.js giả, đúng như admin xuất bản:
   - ẩn: khách, học viên chưa mua, học viên VSTEP, người đang có khóa TOEIC, tài khoản demo mở mọi trang đều không còn chữ TOEIC, link thẳng không ra màn trắng, dữ liệu không mất;
     tài khoản quản trị và trang quản trị thấy đủ;
   - mở: mọi vai thấy lại TOEIC, người đang có khóa học tiếp được.
   Chạy: python3 scripts/may-chu.py & node scripts/exam-off-test.js   (~1 phút; GHI=1 in chỗ còn chữ; ANH=/thư-mục chụp màn) */
const { chromium } = require('./chu-thuong.js'), fs = require('fs'), path = require('path');
const O = (process.env.BASE || 'http://localhost:8765/').replace(/[\w-]+\.html.*$/, ''), DAY = 864e5, ANH = process.env.ANH;
let bad = 0; const ok = (c, t, x) => { if (!c) bad++; console.log((c ? 'ok   ' : 'FAIL ') + t + (c || x == null ? '' : '  ·  ' + JSON.stringify(x).slice(0, 1500))); };
const goi = (ids) => ids.map((cid) => ({ name: 'Khóa ' + cid, cid, kind: 'Khóa học', at: Date.now() - 20 * DAY, months: 6, bundle: cid.split('-')[0].toUpperCase(), price: 1, paid: 1 }));
const VA = ['vstep-a2', 'vstep-b1', 'vstep-b2'], TO = ['toeic-450', 'toeic-550', 'toeic-650', 'toeic-750'];
const VAI = { 'khách': { id: '' }, 'demo': { id: 'demo' }, 'chưa mua': { id: 'u1', L: [], gExam: 'TOEIC' }, 'học viên VSTEP': { id: 'u1', L: goi(VA) }, 'chỉ có khóa TOEIC': { id: 'u1', L: goi(TO), gExam: 'TOEIC' }, 'có VSTEP và TOEIC': { id: 'u1', L: goi(VA.concat(TO)), gExam: 'TOEIC' }, 'quản trị': { id: 'admin' } };
const TRANG = Object.keys(JSON.parse(fs.readFileSync(path.join(__dirname, '../src/dia-chi.json'), 'utf8')).trang).filter((t) => t !== 'thanh-vien-dac-biet').map((t) => '#/' + t)
  .concat('#/khoa-hoc/vstep-b1', '#/khoa-hoc/vstep-b1/buoi-1', '#/ket-qua', '#/don-hang', '#/bang-gia', '#/chon-lo-trinh/vstep');
const LINK = ['#/khoa-hoc/toeic', '#/khoa-hoc/toeic-450', '#/khoa-hoc/toeic-450/buoi-1', '#/khoa-hoc/toeic-450/buoi-1/phan-1', '#/khoa-hoc/toeic-450/so-cau-sai', '#/chon-lo-trinh/toeic', '#/kiem-tra-dau-vao/toeic', '#/luyen-tap/kho-de-toeic', '#/luyen-tap/tong-hop/mix-toeic-450-1', '#/thi-thu/kho-de-toeic', '#/thi-thu/mock-toeic-1', '#/so-tay/video-toeic', '#/hoc-thu/toeic', '#/thanh-toan/toeic-450'];
const doc = (p) => p.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); const T = document.title + '\n' + document.body.innerText + '\n' + [...document.querySelectorAll('[title],[aria-label],[placeholder],[alt]')].map((e) => ['title', 'aria-label', 'placeholder', 'alt'].map((a) => e.getAttribute(a) || '').join(' ')).join('\n') + '\n' + [...document.querySelectorAll('#view a[href], nav a[href], img[src]')].map((e) => e.getAttribute('href') || e.getAttribute('src')).join('\n'), i = T.search(/toeic/i); return { t: i < 0 ? '' : T.slice(Math.max(0, i - 70), i + 60).replace(/\s+/g, ' '), n: document.body.innerText.trim().length }; });
(async () => {
  const b = await chromium.launch();
  const moi = async (on, V, dt) => { const c = await b.newContext({ viewport: dt ? { width: 390, height: 844 } : { width: 1280, height: 900 } }), p = await c.newPage(); p.loi = []; p.on('pageerror', (e) => p.loi.push(e.message));
    await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    if (on != null) await p.route(/content-data\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: `window.ITTS_CONTENT = { EXAMS: { TOEIC: { on: ${on}, dot: 1 } } };` }));
    await p.addInitScript(([V]) => { try { if (sessionStorage.getItem('kiem')) return; sessionStorage.setItem('kiem', '1'); sessionStorage.setItem('itts-login', V.id); sessionStorage.setItem('itts-demo-tab', 'xong'); localStorage.setItem('itts-tour-off', '1'); if (V.id === 'demo') localStorage.setItem('itts-demo-own', '["VSTEP","APTIS","TOEIC"]');
      if (V.L) { localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ gExam: V.gExam, gExPick: V.gExam ? 1 : 0, ownedCourses: V.L.map((i) => i.cid), course: (V.L[V.L.length - 1] || {}).cid || 'vstep-b1', profile: { name: 'Lan', focus: V.gExam ? { ex: V.gExam, at: Date.now() } : undefined }, account: { v2: 1, v3: 1, items: V.L } })); } } catch (e) { /* bỏ qua */ } }, [V]);
    return p; };
  const mo = async (p, u = 'index.html') => { await p.goto(O + u); await p.waitForFunction(() => window.App && App.examList && App.loc && document.querySelector('#view, #full') && document.body.innerText.trim().length > 60, null, { timeout: 30000 }); await p.waitForTimeout(250); };
  const di = async (p, h) => { await p.evaluate((x) => { App._skipGuard = true; App.loc.hash = x; }, h); await p.waitForTimeout(170); };
  const an = async (ai, dt) => { const V = VAI[ai], p = await moi(null /* đúng mặc định đang chạy */, V, dt), ten = ai + (dt ? ', điện thoại' : ''), con = [], trong = []; await mo(p);
    if (V.id === 'demo') await p.evaluate(() => { sessionStorage.setItem('itts-demo-tab', 'xong'); });
    for (const h of TRANG.concat(LINK)) { await di(p, h); const d = await doc(p); if (d.t) con.push(h + ': ' + d.t); if (d.n < 80 && LINK.includes(h)) trong.push(h); if (ANH && /khoa-hoc$|hoc-thu$|^#\/$|thi-thu$|toeic-450$|chon-lo-trinh$/.test(h)) await p.screenshot({ path: `${ANH}/${ten}-${h.replace(/[#/]+/g, '_')}.png` }); for (let i = 0; i < 3 && await p.$('.dlg-back'); i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(60); } }
    ok(!con.length, `ẩn · ${ten}: ${TRANG.length + LINK.length} màn không còn chữ TOEIC`, con); ok(!trong.length, `ẩn · ${ten}: link TOEIC cũ không ra màn trắng`, trong); ok(!p.loi.length, `ẩn · ${ten}: không lỗi JS`, p.loi);
    if (V.id) { const c2 = []; for (const t of ['app', 'mentor', 'mentor|buoi', 'gv', 'module']) { await p.evaluate((t) => { App.loc.hash = '#/khoa-hoc'; App.showShop(...t.split('|')); }, t).catch(() => {}); await p.waitForTimeout(200); const d = await doc(p); if (!(await p.$('.dlg'))) c2.push(t + ': không mở được'); if (d.t) c2.push(t + ': ' + d.t); await p.keyboard.press('Escape'); await p.waitForTimeout(80); } ok(!c2.length, `ẩn · ${ten}: Mua thêm không còn TOEIC`, c2); }
    const be = await p.evaluate(() => { const F = App.assistKB().filter((e) => /toeic/i.test(e.t + ' ' + e.x)).map((e) => e.id), r = App.assistReply('học phí TOEIC bao nhiêu'), v = App.assistReply('học phí VSTEP bao nhiêu'); return { F, r: r.text, v: v.text }; });
    ok(!be.F.length, `ẩn · ${ten}: trợ lý bé không còn câu nào về TOEIC`, be.F); ok(/chưa có TOEIC/.test(be.r) && !/\d{3}\.000/.test(be.r) && /VSTEP/.test(be.v), `ẩn · ${ten}: hỏi thẳng TOEIC thì bé nói app chưa có`, be.r);
    if (V.L) ok(await p.evaluate((n) => (JSON.parse(localStorage.getItem('itts-app-v1~uu1')).account.items || []).length >= n && !App.COURSES.some((c) => c.exam === 'TOEIC' && c.owned), V.L.length), `ẩn · ${ten}: gói đang có không mất khỏi dữ liệu`);
    await p.context().close(); };
  const du = async (on, ai, ma) => { const p = await moi(on, VAI[ai]), t = `${on ? 'mở' : 'ẩn'} · ${ai}`; await mo(p); const r = await p.evaluate(() => ({ L: App.examList(), c: !!App.findCourse('toeic-450'), o: App.COURSES.some((c) => c.exam === 'TOEIC' && c.owned) }));
    ok(r.L.includes('TOEIC') && r.c, `${t}: thấy đủ TOEIC`, r); const thieu = []; for (const h of ma) { await di(p, h); await p.waitForTimeout(150); for (let i = 0; i < 20 && !(await doc(p)).t; i++) await p.waitForTimeout(250); /* máy bận thì màn vẽ chậm */ if (!(await doc(p)).t) thieu.push(h); } ok(!thieu.length, `${t}: ${ma.join(', ')} có TOEIC`, thieu);
    if (/TOEIC|quản trị|demo/.test(ai)) { ok(r.o, `${t}: đang có khóa TOEIC`); await di(p, '#/khoa-hoc/toeic-450/buoi-3'); await p.waitForSelector('.tv-cover', { timeout: 15000 }).catch(() => {}); ok(await p.$('.tv-cover'), `${t}: vào học được bài TOEIC`); }
    ok(!p.loi.length, `${t}: không lỗi JS`, p.loi); await p.context().close(); };
  const qt = async () => { const p = await moi(false, VAI['quản trị']); await p.goto(O + 'admin.html#/thong-tin-ky-thi'); await p.waitForSelector('tr:has(b:text-is("TOEIC")) .qtr-sw', { timeout: 30000 });
    ok(await p.evaluate(() => App.EXAMS.TOEIC.on === false && App.examList().includes('TOEIC') && !!App.findCourse('toeic-450')), 'trang quản trị: kỳ thi đang ẩn vẫn soạn được');
    await p.click('tr:has(b:text-is("TOEIC")) .qtr-sw'); await p.click('text=Lưu thay đổi'); await p.waitForTimeout(900);
    ok(await p.evaluate(() => { const D = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}'); return !!D.EXAMS && D.EXAMS.TOEIC.on === true && D.EXAMS.TOEIC.dot === 1; }), 'trang quản trị: gạt công tắc mở lại là lưu nháp');
    /* bản lưu cũ (trước ngày ẩn) ghi TOEIC đang hiện: không được tự mở lại */
    const q = await moi(null, VAI['khách']); await q.route(/content-data\.js/, (r) => r.fulfill({ contentType: 'text/javascript', body: 'window.ITTS_CONTENT = { EXAMS: { VSTEP: { on: true }, TOEIC: { on: true } } };' })); await mo(q);
    ok(await q.evaluate(() => !App.examList().includes('TOEIC')), 'bản xuất bản cũ còn ghi TOEIC đang hiện: vẫn ẩn'); await p.context().close(); await q.context().close(); };
  const MA = ['#/khoa-hoc', '#/luyen-tap', '#/thi-thu'];
  const V = [() => an('chỉ có khóa TOEIC'), () => an('khách'), () => an('demo'), () => an('có VSTEP và TOEIC'), () => an('chưa mua'), () => an('học viên VSTEP'), () => an('khách', 1), () => an('chỉ có khóa TOEIC', 1), qt, () => du(false, 'quản trị', MA), () => du(true, 'khách', ['#/', '#/hoc-thu', '#/luyen-tap', '#/thi-thu']), () => du(true, 'demo', MA), () => du(true, 'chỉ có khóa TOEIC', MA)];
  await Promise.all([0, 1, 2, 3].map(async () => { while (V.length) { const f = V.shift(); await f().catch((e) => ok(false, 'bài kiểm dừng giữa chừng', e.message)); } }));
  await b.close(); console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
})();
