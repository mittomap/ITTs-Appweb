/* Kiểm việc chia gói tải sau (scripts/chia-goi.js, src/js/sessionsload.js):
   1) Trang không phải chờ gói (A.goiCan rỗng): vẽ khi MỌI gói sau bị chặn phải ra đúng như khi nạp đủ (dev.html). Lệch nghĩa là gói mở đầu thiếu hàm hay khung thiếu dữ liệu.
   2) Trang phải chờ: đủ gói thì ra đúng như dev.html; mất mạng thì có nút Thử lại, có mạng lại bấm là vào được, tiến độ còn nguyên.
   3) Bản nháp, bản xuất bản của admin đè được lên nội dung tải sau. 4) Khách bấm nút trên màn mở đầu có sẵn lúc app chưa tới thì app bấm giúp.
   Chạy: python3 scripts/may-chu.py 8765 & node scripts/goi-test.js   (~2 phút; ORIGIN=... đổi địa chỉ; AI=khách,vstep chỉ chạy vài loại người dùng, AI=mang chỉ chạy phần mất mạng, để chạy song song) */
const { chromium } = require('./chu-thuong.js').hienThu();
const O = process.env.ORIGIN || 'http://localhost:8765/', DAY = 864e5;
let fail = 0; const check = (ok, t) => { if (!ok) fail++; console.log((ok ? 'OK  ' : 'LỖI ') + t); return ok; };
const buy = (cid, ago) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - ago * DAY, months: 6, price: 1, paid: 1 });
const WHO = { khách: null, 'chưa mua': [], vstep: [buy('vstep-b1', 20)], aptis: [buy('aptis-b1', 20)], toeic: [buy('toeic-450', 5)] };
const GOI = /\/(dist|goi)\/(sau|de|bai)-/;
(async () => {
  const b = await chromium.launch();
  const mo = async (who, w, them) => {
    const L = WHO[who], c = await b.newContext({ viewport: { width: w, height: 800 } });
    await c.addInitScript(([id, L2, them2]) => {
      let s = 7; Math.random = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; /* cùng lời bé, cùng thứ tự trộn */
      if (location.protocol === 'about:' || localStorage.getItem('goi-test')) return; localStorage.setItem('goi-test', '1'); sessionStorage.setItem('itts-login', L2 ? id : ''); localStorage.setItem('itts-tour-off', '1');
      if (L2) { localStorage.setItem('itts-login-last', id); localStorage.setItem('itts-accounts', JSON.stringify([{ id, name: 'Lan', phone: '0900000001', pw: 'x' }])); localStorage.setItem('itts-app-v1~u' + id, JSON.stringify({ ownedCourses: L2.map((i) => i.cid), course: (L2[0] || {}).cid || 'vstep-b1', profile: { name: 'Lan', fullName: 'Nguyễn Lan', phone: '0900000001' }, account: { v2: 1, v3: 1, items: L2 }, lessons: { 'vb1-1': { part: 1, idx: 0, done: false, parts: { 0: { qi: 3, res: { 0: true, 1: true, 2: false }, done: false } }, wrong: { '0:2': { u: 'x', st: 'open', t: 1, n: 1 } } } } })); }
      Object.keys(them2 || {}).forEach((k) => localStorage.setItem(k, them2[k]));
    }, ['t' + who.length, L, them]);
    const p = await c.newPage(); p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message)); p.ctx = c;
    await c.route(/script\.google|youtube|ytimg|googletag|fonts\.|facebook/, (r) => r.abort()); return p;
  };
  /* vẽ mới từng trang: mở lại cả app để không dính trạng thái màn trước */
  const ve = async (p, u, xong) => { await p.goto('about:blank'); await p.goto(O + u); await p.waitForFunction(() => window.App && App.curView && App.curView() && document.querySelector('#view, #full')); await p.waitForFunction(() => !document.querySelector('.ss-wait'), null, { timeout: 20000 }); await p.waitForTimeout(120);
    return p.evaluate(() => { const v = document.querySelector('#view, #full').cloneNode(true); v.querySelectorAll('style, script').forEach((x) => x.remove()); return v.innerHTML.replace(/&nbsp;|\u00a0/g, ' ').replace(/\?v=\d+/g, '').replace(/\b(rl|id|u)-?[a-z]*\d{6,}\b/g, '').replace(/\d+:\d\d(:\d\d)?/g, '').replace(/ (class|style|data-k|data-gx\w+|aria-valuenow)="[^"]*"/g, ''); }); };
  const lech = (a, c) => { let i = 0; while (i < a.length && a[i] === c[i]) i++; return `…${a.slice(Math.max(0, i - 60), i + 90)}… ≠ …${c.slice(Math.max(0, i - 60), i + 90)}…`.replace(/\n/g, ' '); };
  const NHE = ['#/', '#/khoa-hoc', '#/khoa-hoc/vstep-b1ft', '#/khoa-hoc/aptis-b1', '#/khoa-hoc/toeic-450', '#/chon-lo-trinh', '#/gio-hang', '#/thanh-toan'];
  const AI = (process.env.AI || '').split(',').filter(Boolean);
  for (const who of Object.keys(WHO).filter((w) => !AI.length || AI.includes(w))) {
    const D = await mo(who, 390), K = await mo(who, 390), J = await mo(who, 390); await K.ctx.route(GOI, (r) => r.abort());
    const L1 = NHE.concat(who === 'khách' ? ['#/tu-van', '#/hoc-thu', '#/module', '#/tien-do'] : []); let ok = 0;
    for (const h of L1) { const x = await ve(D, 'dev.html' + h, true), y = await ve(K, 'index.html' + h); if (x === y) ok++; else check(false, `${who} ${h}: chưa có gói sau mà vẽ khác bản đủ: ${lech(x, y)}`); }
    check(ok === L1.length, `${who}: ${ok}/${L1.length} trang mở đầu vẽ đúng khi chưa có gói nào khác`);
    const L2 = who === 'khách' ? ['#/khoa-hoc/vstep-b1ft/buoi-1', '#/luyen-tap', '#/thi-thu'] : ['#/khoa-hoc/vstep-b1ft/buoi-1', '#/luyen-tap', '#/thi-thu', '#/module', '#/module/tu-vung', '#/module/nghe-chep', '#/tien-do', '#/ho-so', '#/ho-so/danh-hieu', '#/lo-trinh', '#/bai-giao', '#/hoi-mentor', '#/so-tay', '#/dang-ky-thi', '#/khoa-hoc/vstep-b1ft/so-cau-sai', '#/luyen-tap/so-cau-sai']; ok = 0;
    for (const h of L2) { const x = await ve(D, 'dev.html' + h, true), y = await ve(J, 'index.html' + h, true); if (x === y) ok++; else check(false, `${who} ${h}: tải theo gói mà vẽ khác bản đủ: ${lech(x, y)}`); }
    check(ok === L2.length, `${who}: ${ok}/${L2.length} trang tải theo gói vẽ đúng như bản đủ`);
    const E = [...new Set([...K.errs, ...J.errs])]; check(!E.length, `${who}: không lỗi JS ${E.slice(0, 3).join(' | ')}`);
    for (const p of [D, K, J]) await p.ctx.close();
  }
  if (!AI.length || AI.includes('mang')) { /* mất mạng giữa chừng */
    const p = await mo('vstep', 390); let chan = true; await p.ctx.route(GOI, (r) => (chan ? r.abort() : r.continue()));
    for (const [ten, h, dau] of [['buổi học', '#/khoa-hoc/vstep-b1ft/buoi-1', '.les-stage, .lesson, [data-part], .eq'], ['đề luyện', '#/luyen-tap/doc/1', '#view, #full'], ['đề thi thử', '#/thi-thu/1', '#view, #full']]) {
      chan = true; await p.goto('about:blank'); await p.goto(O + 'index.html' + h); const co = await p.waitForSelector('.ss-wait .btn', { timeout: 8000 }).catch(() => null);
      check(co, `mất mạng, ${ten}: có nút Thử lại`); if (!co) continue; await p.click('.ss-wait .btn'); await p.waitForTimeout(400); check(await p.$('.ss-wait .btn'), `mất mạng, ${ten}: bấm Thử lại khi vẫn mất mạng thì nút còn đó`);
      chan = false; await p.click('.ss-wait .btn'); check(await p.waitForFunction(() => !document.querySelector('.ss-wait'), null, { timeout: 10000 }).catch(() => null), `có mạng lại, ${ten}: bấm Thử lại là vào được`); check(await p.$(dau), `${ten}: có nội dung`);
      check(await p.evaluate(() => { const l = App.store.get().lessons['vb1-1']; return !!(l && l.parts && l.parts[0].res[1]); }), `${ten}: tiến độ còn nguyên`);
    }
    await p.ctx.close();
  }
  if (!AI.length || AI.includes('mang')) { /* đã bỏ nhắc "Đã có bản mới" (anh 27/12/2026): máy chủ có bản mới thì app không hỏi, không hiện gì; chỉ khi gói bài đã bị xóa mới tự lấy bản mới, mỗi phiên bản một lần, kể cả địa chỉ còn ?r= */
    const p = await mo('vstep', 390); let hoi = 0, tai = 0, chan = false; await p.ctx.route('**/version.json*', (r) => { hoi++; r.fulfill({ json: { v: '9999999999' } }); }); await p.ctx.route(GOI, (r) => (chan ? r.abort() : r.continue())); p.on('load', () => tai++);
    await p.goto(O + 'index.html#/khoa-hoc'); await p.waitForFunction(() => window.App && App.curView && App.goiCo(['sau', 'main'])); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(500);
    check(!hoi && !(await p.$('.upd-bar')) && !(await p.getByText('Đã có bản mới').count()), `có bản mới: không nhắc, không hỏi phiên bản (${hoi} lượt hỏi)`);
    chan = true; await p.goto('about:blank'); tai = 0; await p.goto(O + 'index.html?r=1#/khoa-hoc/vstep-b1ft/buoi-1'); const nut = await p.waitForSelector('.ss-wait .btn', { timeout: 10000 }).catch(() => null); await p.waitForTimeout(800);
    check(nut && tai === 2, `gói bài đã bị xóa, địa chỉ còn ?r=: tự lấy bản mới đúng một lần rồi mới báo (mở trang ${tai} lần)`); await p.ctx.close();
  }
  if (!AI.length || AI.includes('mang')) { /* bản nháp admin đè nội dung tải sau */
    const d = await mo('vstep', 390); await d.goto(O + 'dev.html'); await d.waitForFunction(() => window.App && App.curView);
    const nhap = await d.evaluate(() => { const c = (x) => JSON.parse(JSON.stringify(x)), P = c(App.PRACTICE.filter((x) => !x._ol)) /* đề trích từ Thi thử không cất trong nháp */, M = c(App.MOCKS).map((s, i) => (i ? { _g: s.id } : s)), V = c(App.VSTEP_SESSIONS).map((s, i) => (i ? { _g: s.id } : s)), S = c(App.ASSIST), G = c(App.GUIDEBOOK); P[0].title = 'Đề nháp'; (P[0].qs || P[0].blocks[0].qs)[0].p = 'Câu nháp?'; M[0].title = 'Thi nháp'; V[0].title = 'Buổi nháp'; S.text.title = 'Bé nháp'; G[0].title = 'Sổ nháp'; return JSON.stringify({ PRACTICE: P, MOCKS: M, VSTEP_SESSIONS: V, ASSIST: S, GUIDEBOOK: G }); });
    await d.ctx.close(); const p = await mo('vstep', 390, { 'itts-admin-draft': nhap }); const lay = (u) => p.goto(O + u).then(() => p.waitForFunction(() => window.App && App.curView && App.goiCo(['sau', 'de', 'main']), null, { timeout: 15000 })).then(() => p.evaluate(() => [App.PRACTICE[0].title, (App.PRACTICE[0].qs || App.PRACTICE[0].blocks[0].qs)[0].p, App.PRACTICE.length, App.MOCKS[0].title, App.VSTEP_SESSIONS[0].title, App.VSTEP_SESSIONS[1].parts[0].pages.length, JSON.stringify(App.VSTEP_SESSIONS).replace(/ ?(?:buổi|bài|học|phần)/gi, '').length, App.ASSIST.text.title, App.ASSIST.faq.length, App.GUIDEBOOK[0].title, JSON.stringify([App.PRACTICE, App.MOCKS, App.GUIDEBOOK, App.ASSIST]).length].join('|')));
    const a = await lay('dev.html'), c = await lay('index.html'); check(a === c && /Đề nháp\|Câu nháp\?/.test(c) && /Buổi nháp/.test(c) && /Bé nháp/.test(c), `bản nháp admin đè được nội dung tải sau, giống bản đủ: ${c}${a === c ? '' : ' ≠ ' + a}`);
    await p.ctx.close();
  }
  if (!AI.length || AI.includes('mang')) { /* màn mở đầu có sẵn + bấm sớm */
    const p = await mo('khách', 390); await p.ctx.route(/\/(dist|goi)\/hv-/, async (r) => { await new Promise((k) => setTimeout(k, 1500)); r.continue(); }); await p.goto(O + 'index.html', { waitUntil: 'commit' });
    const s = await p.waitForSelector('#app .shell #view', { timeout: 1400 }).catch(() => null); check(s && !(await p.evaluate(() => !!window.App)), 'khách: thấy màn mở đầu khi JS chưa tới');
    const cu = await p.evaluate(() => document.querySelector('#view') && document.querySelector('#view').innerText.replace(/\s+/g, ' ')); await p.waitForFunction(() => window.App && App.curView && App.curView()); const moi = await p.evaluate(() => document.querySelector('#view').innerText.replace(/\s+/g, ' '));
    check(cu === moi, `màn có sẵn trùng màn thật (lệch thì chạy build.sh)${cu === moi ? '' : ': ' + lech(cu || '', moi)}`); await p.ctx.close();
  }
  await b.close(); console.log(fail ? `${fail} lỗi` : 'Chia gói: đạt'); process.exitCode = fail ? 1 : 0;
})();
