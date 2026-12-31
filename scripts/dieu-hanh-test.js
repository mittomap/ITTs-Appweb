/* Điều hành buổi (Cổng Mentor): Phòng Mentor đứng đầu trang, thanh điều khiển và Hàng chờ ngay bên dưới (anh 30/12/2026).
   Đi 9 tình trạng x 7 cỡ màn, máy chủ giả + Zoom giả, rồi kết thúc ca. Mỗi ca kiểm: phòng đứng trên cùng; phòng, thanh điều khiển, Hàng chờ cùng mép trái, cùng bề rộng;
   các nút điều khiển thấy được mà không phải cuộn; đầu trang không có video nổi; cuộn xuống ghi chú thì thanh điều khiển vẫn dính trên cùng (máy tính).
   python3 scripts/may-chu.py & node scripts/dieu-hanh-test.js     (ANH=/tmp/dh chụp từng ca; CO=1366x768 chỉ một cỡ) */
const fs = require('fs'), { chromium } = require('playwright');
const O = process.env.ORIGIN || 'http://127.0.0.1:8765/', ANH = process.env.ANH;
const CO = process.env.CO ? process.env.CO.split(',') : ['1920x1080', '1440x900', '1366x768', '1280x640', '390x844', '390x664', '360x640'];
const U = (i) => String(i).repeat(32), ngu = (ms) => new Promise((ok) => setTimeout(ok, ms));
let n = 0, fail = 0; const check = (ok, t) => { n++; if (!ok) { fail++; console.log('✗ ' + t); } };
const gio10 = (D) => { const l = (3 - new D().getUTCHours()) * 36e5; return class extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + l); } static now() { return D.now() + l; } }; };
/* Zoom giả: khung video đúng cỡ app xin, danh sách người trong phòng lấy từ window.__nguoi */
const ZOOM = `window.__nguoi = []; window.ZoomMtgEmbedded = { destroyClient() {}, createClient() { let v; const co = (o) => { const s = o.viewSizes.default; v.style.width = s.width + 'px'; v.style.height = s.height + 'px'; }; return {
  init(o) { v = document.createElement('div'); v.className = 'zstub'; v.style.cssText = 'background:#0b0d12;color:#8b90a0;display:grid;place-items:center'; v.textContent = 'Video Zoom (giả)'; co(o.customize.video); o.zoomAppRoot.appendChild(v); return Promise.resolve(); },
  join() { return Promise.resolve(); }, on() {}, off() {}, getCurrentUser() { return { userId: 1, isHost: true }; }, getAttendeeslist() { return [{ userId: 1, userName: 'Mentor Thử', isHost: true }].concat(window.__nguoi); },
  mute() { return Promise.resolve(); }, muteAll() { return Promise.resolve(); }, admit() { return Promise.resolve(); }, expel() { return Promise.resolve(); }, setViewType() { return Promise.resolve(); }, addPin() { return Promise.resolve(); }, getPinList() { return []; }, updateVideoOptions(o) { co(o); }, leaveMeeting() { return Promise.resolve(); } }; } };`;
const doc = () => { const q = (s) => document.querySelector(s), r = (e) => { if (!e) return null; const x = e.getBoundingClientRect(); return { l: Math.round(x.left), w: Math.round(x.width), t: Math.round(x.top + scrollY), b: Math.round(x.bottom + scrollY) }; };
  const nut = [...document.querySelectorAll('.mqc-acts .qtr-btn')].map(r);
  return { dau: r(q('.qtr-top')).b, z: r(q('.mqh-zslot')), bar: r(q('.mqc-bar')), q: r(q('.mqs-qs')), v: r(q('.zstub')), side: r(q('.mqs-side')), khac: [...document.querySelectorAll('.mqc-ring')].map(r), nut, nutB: Math.max(...nut.map((x) => x.b)), H: innerHeight, W: innerWidth, tran: document.documentElement.scrollWidth > innerWidth + 1, noi: !!q('.mq-dock'), maTho: /<(svg|path|span|b)\b/.test(document.body.innerText) }; };
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  await Promise.all(CO.map(async (co) => {
    const [w, h] = co.split('x').map(Number), dt = w < 900, M = require('./may-chu-gia')();
    const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: dt, hasTouch: dt, deviceScaleFactor: ANH ? 2 : 1, permissions: ['microphone', 'camera'] });
    M.datGio(gio10(Date)); await M.noi(c); await c.addInitScript(`window.Date = (${gio10})(Date)`);
    await c.route(/source\.zoom\.us/, (r) => r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body: /zoom-meeting-embedded/.test(r.request().url()) ? ZOOM : '' }));
    await c.addInitScript(() => { try { localStorage.setItem('itts-admin-tour-off', '1'); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); } catch (e) { /* trang trống */ } });
    const p = await c.newPage(); p.on('pageerror', (e) => check(false, co + ' lỗi JS ' + e.message));
    await p.goto(O + 'mentor.html'); await p.fill('#mp-code', 'MT-THU-TEST-0001'); await p.press('#mp-code', 'Enter'); await p.waitForSelector('.qtr-side', { state: 'attached', timeout: 15000 });
    await p.evaluate(() => { location.hash = '#/hang-cho-mentor'; }); await p.click('[data-a=mqgo]'); await p.waitForSelector('[data-a=mqlive]', { timeout: 15000 });
    const soi = async (ten) => { await p.evaluate(() => scrollTo(0, 0)); await ngu(900); if (ANH) { fs.mkdirSync(ANH, { recursive: true }); await p.screenshot({ path: `${ANH}/${co}-${ten}.png` }); }
      const d = await p.evaluate(doc), o = `${co} ${ten}: `; if (process.env.DO) console.log(o, JSON.stringify(d));
      if (!d.z || !d.bar || !d.q) return check(false, o + 'thiếu khối');
      check(d.z.b <= d.bar.t && d.z.b <= d.q.t && d.khac.every((x) => d.z.b <= x.t) && d.z.t <= d.dau + 40, o + 'Phòng Mentor phải đứng trên thanh điều khiển, Hàng chờ và mọi dòng báo');
      check([d.bar, d.q, ...d.khac].every((x) => x.l === d.z.l && x.w === d.z.w), o + 'các khối lệch mép hoặc khác bề rộng ' + JSON.stringify([d.z, d.bar, d.q, ...d.khac].map((x) => [x.l, x.w])));
      check(d.nutB <= d.H, o + `nút điều khiển phải thấy ngay, không cuộn (đáy nút ${d.nutB}, màn cao ${d.H})`);
      check(!d.maTho, o + 'mã html hiện thành chữ trên màn');
      check(!d.v || (d.v.t >= d.z.t && d.v.b <= d.z.b + 1 && d.v.w <= d.z.w), o + 'video nằm trọn trong khung');
      check(!d.tran, o + 'tràn ngang'); check(!d.noi, o + 'ở đầu trang mà video đã nổi ra góc'); };
    await soi('1-chua-co-ai');
    await p.evaluate(() => { const Q = window.App.qtr; Q.mqSnd = 'block'; Q.mqZ = { st: '', err: 'Zoom chưa mở được phòng. Bạn bấm Thử lại, vẫn lỗi thì báo sự cố. (mã 3000)' }; Q.rerender(); }); await soi('1b-mo-loi-tat-tieng');
    check(await p.locator('[data-a=mqzopen]').count() === 1, co + ' mở lỗi: đúng một nút Thử lại');
    await p.evaluate(() => { const Q = window.App.qtr; Q.mqSnd = ''; Q.mqZ = { st: '' }; Q.rerender(); });
    await p.click('[data-a=mqpause]'); await ngu(600); await soi('2-tam-nghi'); await p.click('[data-a=mqpause]').catch(() => {});
    if (!dt) { const g = p.locator('.mqs-side .l-grip'); await g.click(); await soi('2b-thu-cot-phai'); await g.click(); }
    for (let i = 1; i < 4; i++) M.post({ action: 'mentor_join', uid: U(i), name: ['', 'Nguyễn Hoàng Minh Anh', 'Trần Bảo Ngọc', 'Lê Quốc Huy'][i], skill: 'Viết', text: 'Em viết thư mà bị trừ điểm phần từ nối, em chưa hiểu vì sao câu này sai và nên sửa thế nào.' });
    await p.waitForSelector('.zstub', { timeout: 20000 }).catch(() => check(false, co + ' phòng không tự mở')); 
    await p.evaluate(() => { window.App.qtr.mqZ.host = true; }); /* như có khóa Zoom API: Mentor vào vai chủ trì */
    await p.waitForSelector('.mqs-clock.call', { timeout: 15000 }).catch(() => {}); if (!(await p.$('.mqs-clock.call'))) { await p.click('[data-a=mqnext]').catch(() => {}); await ngu(1500); }
    await soi('3-dang-goi');
    const g = M.post({ action: 'mentor_admin', key: M.KEY }).state.list.find((x) => x.status === 'call');
    check(!!g, co + ' mời được học viên'); if (g) {
      M.post({ action: 'mentor_enter', uid: U({ N: 1, T: 2, L: 3 }[g.name[0]]), id: g.id }); await p.evaluate((x) => { window.__nguoi = [{ userId: 9, userName: x.name + (x.zc ? ' (' + x.zc + ')' : '') }]; }, g);
      await p.waitForSelector('[data-a=mqdone]', { timeout: 15000 }).catch(() => {}); await ngu(2500); await soi('4-dang-gap');
      /* cuộn xuống ghi chú: video nổi, thanh điều khiển vẫn trong tầm tay ở máy tính */
      await p.evaluate(() => document.querySelector('[data-tour-at=mqh-note]').scrollIntoView({ block: 'start' })); await p.evaluate(() => scrollBy(0, 60)); await ngu(900);
      if (ANH) await p.screenshot({ path: `${ANH}/${co}-5-cuon-xuong.png` });
      const x = await p.evaluate(() => { const r = document.querySelector('.mqc-bar').getBoundingClientRect(), z = document.querySelector('#mq-zslot').getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), z: Math.round(z.bottom), noi: !!document.querySelector('.mq-dock'), H: innerHeight, cuoi: scrollY + innerHeight >= document.documentElement.scrollHeight - 2 }; });
      if (process.env.DO) console.log(co, 'cuộn', JSON.stringify(x));
      if (!dt) check(x.t >= 0 && x.b <= x.H, co + ' cuộn xuống ghi chú: thanh điều khiển phải còn trên màn ' + JSON.stringify(x));
      check(x.z >= 60 || x.noi, co + ' khung khuất thì video phải nổi ' + JSON.stringify(x)); 
      await p.evaluate(() => { window.__nguoi = []; }); await ngu(9000); await soi('6-hoc-vien-roi-phong'); const z0 = await p.evaluate(doc); await p.waitForSelector('.mqs-gone', { timeout: 40000 }).catch(() => check(false, co + ' vắng lâu: không có khối báo')); await soi('7-vang-lau'); const z1 = await p.evaluate(doc); check(Math.abs(z0.z.b - z1.z.b) <= 4, co + ` khối báo vắng làm khung phòng đổi cao (${z0.z.b} sang ${z1.z.b})`); }
    /* Kết thúc ca (anh 31/12/2026): không đăng xuất, về màn Sẵn sàng vào trực; F5 vẫn còn đăng nhập, không tự vào trực lại */
    await p.evaluate(() => scrollTo(0, 0)); await p.click('[data-a=mqlive]'); await p.click('.dlg [data-dlg="1"]'); await p.waitForSelector('[data-a=mqgo]', { timeout: 10000 }).catch(() => {}); await ngu(600);
    if (ANH) await p.screenshot({ path: `${ANH}/${co}-8-ket-thuc-ca.png` });
    const kt = () => p.evaluate(() => ({ go: !!document.querySelector('[data-a=mqgo]'), login: !!document.querySelector('#mp-code'), key: !!localStorage.getItem('itts-mp-key'), bye: (document.querySelector('.mqc-bye') || {}).innerText || '' }));
    const k1 = await kt(); check(k1.go && k1.key && !k1.login && /Đã kết thúc ca lúc/.test(k1.bye), co + ' kết thúc ca phải về màn Sẵn sàng vào trực, vẫn đăng nhập, có dòng tổng kết ' + JSON.stringify(k1));
    await p.reload(); await p.waitForSelector('[data-a=mqgo]', { timeout: 15000 }).catch(() => {}); const k2 = await kt(); check(k2.go && !k2.login && !k2.bye, co + ' kết thúc ca rồi F5: vẫn ở màn Sẵn sàng vào trực ' + JSON.stringify(k2));
    await c.close();
  }));
  await b.close(); console.log(fail ? `dieu-hanh-test: ${fail}/${n} lỗi` : `dieu-hanh-test: đạt hết (${n} chỗ)`); process.exit(fail ? 1 : 0);
})();
