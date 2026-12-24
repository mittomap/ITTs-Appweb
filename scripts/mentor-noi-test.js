/* Hỏi Mentor khi máy chủ chậm, mất mạng, và chỗ đứng của phòng Mentor trên trang (anh báo 23/12/2026):
   học viên xếp hàng giữa mấy học viên mẫu trong khi Mentor thật thấy hàng chờ 0, vì app tưởng máy chủ chưa có thì lặng lẽ chạy bản demo.
   Máy chủ giả = các file .gs thật (may-chu-gia.js) + độ trễ, mất mạng do bài kiểm đặt. Chạy: python3 scripts/may-chu.py & node scripts/mentor-noi-test.js (~40 giây)
   Biến môi trường: ORIGIN, SHOT=thư mục lưu ảnh. */
const { chromium } = require('./chu-thuong.js');
const O = process.env.ORIGIN || 'http://localhost:8765/', SHOT = process.env.SHOT || '', KEY = 'mentor-12345';
/* Giờ cố định 10:00 sáng giờ Việt Nam như mentor-e2e.js: chạy sát nửa đêm thì hết giờ trực, máy chủ không nhận xếp hàng (CI 23:57 ngày 23/12/2026) */
const SHIFT = (() => { const [h, m] = (process.env.CLOCK || '10:00').split(':').map(Number); return (h * 60 + m) * 60e3 - ((Date.now() + 7 * 3600e3) % 864e5); })();
const shiftDate = (ms) => { const D0 = Date; globalThis.Date = class extends D0 { constructor(...a) { if (a.length) super(...a); else super(D0.now() + ms); } static now() { return D0.now() + ms; } }; };
shiftDate(SHIFT);
let hong = 0; const ok = (c, t, i) => { if (!c) hong++; console.log((c ? 'ok   ' : 'FAIL ') + t + (!c && i !== undefined ? '  ·  ' + JSON.stringify(i).slice(0, 300) : '')); };
const ngu = (ms) => new Promise((r) => setTimeout(r, ms));
const doi = async (f, ms = 12000) => { const t = Date.now(); let v; while (Date.now() - t < ms) { v = await f().catch(() => null); if (v) return v; await ngu(250); } return v; };
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  /* Mỗi ca một máy chủ giả riêng, chạy song song. tre(action) = số ms chờ trước khi trả lời, -1 = đứt mạng */
  const mo = async (o = {}) => {
    const may = require('./may-chu-gia')(o.may), c = await b.newContext({ viewport: o.vp || { width: 1280, height: 900 }, permissions: ['microphone', 'camera'] }), log = []; const m = { may, c, log, tre: o.tre || (() => 0) };
    await c.addInitScript(`(${shiftDate})(${SHIFT})`); await may.noi(c);
    await c.route(/script\.google\.com/, async (r) => { const q = r.request(), a = new URLSearchParams(q.postData() || new URL(q.url()).search).get('action'); log.push(a); const t = m.tre(a); if (t < 0) return r.abort('internetdisconnected').catch(() => {}); if (t) await ngu(t); return r.fallback().catch(() => {}); });
    await c.addInitScript((cu) => { try { ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-mq-consent', JSON.stringify({ at: Date.now(), v: 2 }));
      if (cu) localStorage.setItem('itts-mq-force', 'open'); /* như máy anh: từng bấm "xem như trong giờ" lúc chưa có máy chủ */ } catch (e) { /* bỏ qua */ } }, o.cu !== false);
    m.truc = () => may.post({ action: 'mentor_admin', key: KEY, live: 'p1', cid: 'may-mentor', by: 'Mentor Thử' });
    m.p = await c.newPage(); m.loi = []; m.p.on('pageerror', (e) => m.loi.push(e.message)); return m;
  };
  const xem = (p) => p.evaluate(() => { const y = (s) => { const e = document.querySelector(s); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : null; }, A = window.App, d = A.mq.read(false);
    return { srv: A.mq.srv(), gia: d.list.filter((x) => x.fake).length, kho: /"fake":true/.test(localStorage.getItem('itts-mentor-q') || ''), mo: !!A.mq.nowSlot(), tai: !!document.querySelector('.mq-load'), chu: document.querySelector('#app').innerText, phong: y('.mq-live'), hoi: y('[data-tour-at="mq-asks"]'), cho: !!document.querySelector('.mq-mywait') }; });
  const chup = async (m, n) => { if (SHOT) { require('fs').mkdirSync(SHOT, { recursive: true }); await m.p.screenshot({ path: SHOT + '/' + n + '.png', fullPage: false }); } };
  const TR = O + 'index.html#/hoi-mentor';

  const cham = async () => { /* 1. Máy chủ trả lời lần đầu sau 15 giây */
    const m = await mo(); let lan = 0; m.tre = (a) => (a === 'mentor_ping' && !lan++ ? 15000 : 0); m.truc(); await m.p.goto(TR);
    await ngu(3000); let x = await xem(m.p); ok(x.tai && !x.gia && !x.kho, 'Đang hỏi máy chủ: màn chờ, không có học viên mẫu', x);
    await ngu(10500); x = await xem(m.p); ok(x.srv === 'off' && x.tai && /Chưa nối được/.test(x.chu) && !x.gia && !x.mo, 'Quá 12 giây: báo chưa nối được, không chạy bản demo, phòng không hiện mở', x); await chup(m, 'chua-noi');
    m.truc(); x = await doi(async () => { const v = await xem(m.p); return v.srv === 'ok' && !v.tai && v.mo ? v : null; }); ok(x && !x.gia, 'Trả lời muộn vẫn dùng: tự vào phòng thật, không phải tải lại trang', x);
    ok(!m.loi.length, 'Máy chủ chậm: không lỗi JavaScript', m.loi); await m.c.close(); };
  const dut = async () => { /* 2. Mất mạng lúc mở, có lại; xếp hàng thì phía Mentor phải thấy */
    const m = await mo(); m.tre = () => -1; await m.p.goto(TR); let x = await doi(async () => { const v = await xem(m.p); return v.srv === 'off' ? v : null; }); ok(x && x.tai && !x.gia && !x.kho, 'Mất mạng: báo chưa nối được, không có hàng chờ giả', x);
    m.tre = () => 0; m.truc(); x = await doi(async () => { const v = await xem(m.p); return v.srv === 'ok' && v.mo ? v : null; }); ok(!!x, 'Có mạng lại: tự nối trong khoảng 5 giây', x);
    await m.p.waitForSelector('[data-mqa="join"], [data-mqgo]'); m.may.post({ action: 'mentor_pause', key: KEY, room: 'p1', on: '1', cid: 'may-mentor' }); await m.p.click('[data-mqgo], [data-mqa="join"]');
    const S = await doi(async () => { const s = m.may.post({ action: 'mentor_admin', key: KEY, live: 'p1', cid: 'may-mentor', by: 'Mentor Thử' }).state.list; return s.length ? s : null; }); ok(S && S.length === 1, 'Học viên xếp hàng: Mentor thấy đúng 1 người', S);
    await doi(async () => (await xem(m.p)).cho, 5000); x = await xem(m.p); ok(!x.gia && !/[1-9]\d* lượt/.test(x.chu.split('Dự kiến')[0].split('Còn trước bạn')[1] || ''), 'Học viên: không có ai trước mình', x);
    m.tre = () => -1; x = await doi(async () => { const v = await xem(m.p); return /Mất kết nối/.test(v.chu) ? v : null; }, 40000); ok(!!x, 'Đang chờ mà mất mạng: báo số lượt chờ có thể chưa đúng'); await m.c.close(); };
  const som = async () => { /* 3. Gửi câu hỏi lúc còn đang hỏi thử máy chủ: vẫn tới Mentor */
    const m = await mo(); m.tre = (a) => (a === 'mentor_ping' ? 5000 : 0); await m.p.goto(O + 'index.html#/'); await m.p.waitForFunction(() => window.App && window.App.mq);
    const r = await m.p.evaluate(() => { const A = window.App; A.mq.ask({ skill: 'Đọc', text: 'Câu hỏi gửi sớm', from: 'text' }); return A.mq.sent(); });
    const L = m.may.post({ action: 'mentor_admin', key: KEY }).state.asks; ok(r && L.some((a) => a.text === 'Câu hỏi gửi sớm'), 'Câu hỏi gửi trước khi nối xong: Mentor vẫn nhận được', L); await m.c.close(); };
  const bu = async () => { /* 3b. Câu hỏi từng kẹt trên máy lúc app chạy nhầm bản demo: nối được thì gửi bù đúng một lần */
    const m = await mo(); await m.c.addInitScript(() => { if (!localStorage.getItem('itts-mentor-q')) localStorage.setItem('itts-mentor-q', JSON.stringify({ day: '', seq: 1, list: [], hist: [], cred: [], asks: [{ id: 'k1', me: true, name: 'A', skill: 'Đọc', text: 'Câu bị kẹt', files: [], at: Date.now() - 36e5, from: 'text', status: 'new' }, { id: 'k2', me: true, demo: true, name: 'A', text: 'Câu mẫu', files: [], at: Date.now(), status: 'new' }] })); });
    const dem = () => m.may.post({ action: 'mentor_admin', key: KEY }).state.asks.map((a) => a.text); await m.p.goto(TR); await doi(async () => dem().length); await m.p.reload(); await ngu(3000); ok(dem().join() === 'Câu bị kẹt', 'Câu hỏi từng kẹt trên máy: gửi bù đúng một lần, không gửi câu mẫu', dem()); await m.c.close(); };
  const cu = async () => { /* 4. Lựa chọn "xem như trong giờ" cũ trên máy không làm phòng hiện mở khi không ai trực */
    const m = await mo(); await m.p.goto(TR); const x = await doi(async () => { const v = await xem(m.p); return v.srv === 'ok' && !v.tai ? v : null; }); ok(x && !x.mo, 'Không Mentor nào trực: phòng không hiện mở', x); await m.c.close(); };
  const thuTu = async (vp, ten) => { /* 5. Phòng Mentor luôn trên câu hỏi cũ */
    const m = await mo({ vp }); m.truc(); await m.p.goto(TR); await doi(async () => (await xem(m.p)).mo);
    await m.p.evaluate(() => { const A = window.App; A.mq.ask({ skill: 'Đọc', text: 'Vì sao câu này sai?', ctx: { where: 'Buổi 2 · Phần 2 (Noticing), hoạt động 3' }, from: 'lesson' }); return A.mq.sent(); });
    const id = m.may.post({ action: 'mentor_admin', key: KEY }).state.asks[0].id, tren = (v) => v.phong != null && v.hoi != null && v.phong < v.hoi;
    let x = await doi(async () => { const v = await xem(m.p); return /Vì sao câu này/.test(v.chu) ? v : null; }) || await xem(m.p); ok(/Vì sao câu này/.test(x.chu) && tren(x), ten + ': vừa gửi câu hỏi, phòng Mentor vẫn ở trên', x); ok(/Bài 2 · Phần 2/.test(x.chu) && !/Buổi 2/.test(x.chu), ten + ': câu hỏi cũ ghi "Bài 2"');
    /* Trễ hẹn: chỉ đổi đồng hồ của phép so trễ */
    await m.p.evaluate(() => { const A = window.App; A.mq._late = A.mq.askLate; A.mq.askLate = (a) => a.status === 'new'; A.rerenderView(); }); x = await xem(m.p); ok(tren(x) && /chờ lâu hơn hẹn/.test(x.chu), ten + ': câu trễ hẹn chỉ thêm một dòng báo', x); await chup(m, ten + '-tre');
    await m.p.evaluate(() => { window.App.mq.askLate = window.App.mq._late; });
    m.may.post({ action: 'mentor_answer', key: KEY, id, text: 'Vì chủ ngữ số ít.', by: 'Mentor Thử' }); x = await doi(async () => { const v = await xem(m.p); return /Mentor đã trả lời câu hỏi/.test(v.chu) ? v : null; }); ok(x && tren(x), ten + ': có câu trả lời mới, phòng vẫn ở trên', x);
    await m.p.click('[data-mqa="toAsks"]'); ok(await doi(() => m.p.evaluate(() => { const r = document.querySelector('[data-tour-at="mq-asks"]').getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight * 0.6; }), 3000), ten + ': nút Đọc câu trả lời đưa tới đúng chỗ'); await m.p.evaluate(() => scrollTo(0, 0));
    m.may.post({ action: 'mentor_pause', key: KEY, room: 'p1', on: '1', cid: 'may-mentor' }); await m.p.click('[data-mqgo], [data-mqa="join"]'); x = await doi(async () => { const v = await xem(m.p); return v.cho ? v : null; }); ok(x && tren(x), ten + ': đã xếp hàng, phòng vẫn ở trên', x); await chup(m, ten + '-xep-hang'); x = await doi(async () => { const v = await xem(m.p); return /đang tạm nghỉ/.test(v.chu) ? v : null; }) || x; ok(/đang tạm nghỉ/.test(x.chu) && !/đang sẵn sàng|Sắp tới lượt/.test(x.chu), ten + ': Mentor tạm nghỉ thì không ghi đang sẵn sàng, sắp tới lượt', x);
    ok(!m.loi.length, ten + ': không lỗi JavaScript', m.loi); await m.c.close(); };
  const mcu = async () => { /* 6. Máy chủ đời cũ (trả lời mà chưa có mentor.gs): vẫn là bản demo để xem thử */
    const m = await mo(); await m.c.route(/script\.google\.com/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true,"sheet":"x"}' })); await m.p.goto(TR);
    const x = await doi(async () => { const v = await xem(m.p); return v.srv === 'no' ? v : null; }); ok(!!x && !x.tai, 'Máy chủ chưa có mã Hỏi Mentor: bản demo như cũ', x); await m.c.close(); };
  const chuong = async () => { /* 8. Anh báo 24/12/2026: bấm Vào phòng rồi mà tiếng gọi còn vọng, chuông kêu mấy lần. Hai tab một máy + một máy khác cùng tài khoản; đếm mọi tiếng thật sự phát ra */
    const m = await mo({ may: { MENTOR_CFG: JSON.stringify({ slots: [{ name: 'Cả ngày', from: '00:00', to: '23:59' }], days: [], autoNext: true, callSecs: 30, maxCalls: 2 }) } }), D = () => { window.__k = []; const P = AudioBufferSourceNode.prototype, s = P.start, x = P.stop; P.start = function (...a) { const r = { t: Date.now(), d: this.buffer.duration, st: this.context.state }; this.__r = r; window.__k.push(r); return s.apply(this, a); }; P.stop = function (...a) { if (this.__r) this.__r.x = Date.now(); return x.apply(this, a); }; };
    const T = async (p) => p.evaluate(() => window.__k.map((r) => ({ ago: Date.now() - r.t, dang: !r.x && Date.now() - r.t < r.d * 1000, cho: r.st !== 'running' })));
    await m.c.addInitScript(D); let cham = 0; m.tre = (a) => (a === 'mentor_ticket' && cham ? cham : 0); m.truc(); await m.p.goto(TR);
    await doi(async () => { const v = await xem(m.p); return v.srv === 'ok' && v.mo ? v : null; }); await m.p.waitForSelector('[data-mqa="join"], [data-mqgo]'); await m.p.click('[data-mqgo], [data-mqa="join"]');
    const goi = () => m.may.post({ action: 'mentor_admin', key: KEY, live: 'p1', zk: 'p1', zr: '1', cid: 'may-mentor', by: 'Mentor Thử' });
    await doi(async () => m.may.post({ action: 'mentor_admin', key: KEY }).state.list.length);
    const p2 = await m.c.newPage(); await p2.goto(O + 'index.html#/'); await p2.waitForFunction(() => window.App && window.App.mq); await p2.mouse.click(5, 300);
    const p3 = await m.c.newPage(); await p3.goto(O + 'index.html#/'); await p3.waitForFunction(() => window.App && window.App.mq); /* tab chưa ai bấm: không được dồn tiếng */
    const uid = await m.p.evaluate(() => localStorage.getItem('itts-mq-uid')), c2 = await b.newContext({ viewport: { width: 390, height: 844 } }); await c2.addInitScript(`(${shiftDate})(${SHIFT})`); await m.may.noi(c2); await c2.addInitScript(D);
    await c2.addInitScript((u) => { ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-mq-uid', u); }, uid); const p4 = await c2.newPage(); await p4.goto(O + 'index.html#/'); await p4.waitForFunction(() => window.App && window.App.mq); await p4.mouse.click(5, 300);
    const nhip = setInterval(goi, 3000), L = (await doi(async () => { const l = goi().state.list; return l.some((e) => e.status === 'call') ? l : null; })) || goi().state.list; ok(L.some((e) => e.status === 'call'), 'Chuông: Mentor mở phòng thì học viên được gọi', L);
    await doi(async () => (await T(m.p)).concat(await T(p2), await T(p3)).length); await ngu(13000); let k = (await T(m.p)).concat(await T(p2), await T(p3)); ok(k.length === 2, 'Chuông: mở ba tab, 13 giây đầu chỉ một câu gọi và một tiếng chuông', k);
    ok(!k.some((r) => r.cho), 'Chuông: tab chưa được phép phát tiếng thì không để dồn tiếng', k); ok((await T(p4)).length === 2, 'Chuông: máy thứ hai cùng tài khoản cũng được gọi', await T(p4));
    /* Bấm Vào phòng đúng lúc câu gọi đang đọc (gọi lần 2) ở tab này: cả ba tab và máy kia đều im */
    await doi(async () => { const q = (await T(m.p)).concat(await T(p2), await T(p3)); return q.length >= 3 && q.some((r) => r.dang) ? 1 : null; }, 40000); cham = 14000; await m.p.evaluate(() => { const e = document.querySelector('[data-mqal="go"], [data-mqa="enter"]'); if (e) e.click(); }); await ngu(1500);
    k = (await T(m.p)).concat(await T(p2), await T(p3)); const n0 = k.length; ok(!k.some((r) => r.dang), 'Chuông: bấm Vào phòng là tắt tiếng đang đọc ở mọi tab', k); ok(!(await p2.$('.mq-alert')), 'Chuông: tab kia cũng đóng hộp báo');
    await ngu(1000); cham = 1; const id = L[0].id; m.may.post({ action: 'mentor_hold', uid, id }); await ngu(4500); const n4 = (await T(p4)).length; ok(!(await T(p4)).some((r) => r.dang) && !(await p4.$('.mq-alert')), 'Chuông: máy thứ hai cũng im khi lượt đang được vào', await T(p4));
    await ngu(5500); k = (await T(m.p)).concat(await T(p2), await T(p3)); ok(k.length === n0 && (await T(p4)).length === n4, 'Chuông: đang vào phòng thì không kêu thêm tiếng nào', [n0, k.length, n4, (await T(p4)).length]);
    await m.p.evaluate(() => window.App.mq.engage('')); ok(await doi(async () => { const e = m.may.post({ action: 'mentor_admin', key: KEY }).state.list.find((x) => x.id === id); if (!e || e.status !== 'call') return 'hết lượt gọi'; return (await T(m.p)).concat(await T(p2), await T(p3)).length > k.length ? 'kêu' : null; }, 22000), 'Chuông: vào phòng lỗi thì nhắc lại');
    ok(!m.loi.length, 'Chuông: không lỗi JavaScript', m.loi); clearInterval(nhip); await c2.close(); await m.c.close(); };
  const khoa = async () => { /* 7. mentor.gs: hỏi thử và xem hàng chờ không chờ khóa ghi */
    const may = require('./may-chu-gia')(), uid = 'a'.repeat(32); may.post({ action: 'mentor_admin', key: KEY, live: 'p1', cid: 'x1', by: 'M' }); may.moKhoa(false);
    const g = may.post({ action: 'mentor_ping' }), s = may.post({ action: 'mentor_state', uid }), j = may.post({ action: 'mentor_join', uid, name: 'A', text: 'x' }); ok(g.ok && g.zoom && s.ok && s.live.join() === 'p1' && s.lj.ok, 'Khóa đang bận: ping, xem hàng chờ vẫn trả lời ngay', [g, s]); ok(j.error === 'busy', 'Khóa đang bận: việc phải ghi vẫn chờ khóa', j); };
  const ma = async () => { /* 9. màn đăng nhập Cổng Mentor vẽ lại lúc máy chủ trả lời: mã vừa điền không được mất (24/12/2026) */
    const ket = await Promise.all([300, 1200, 1500, 1800, 2100, 2400].map(async (tre) => { const m = await mo(); m.tre = (a) => (a === 'mentor_ping' ? tre : 0); await m.p.goto(O + 'mentor.html'); await m.p.locator('.mp-tokfill').click({ timeout: 20000 });
      let mat = 0; for (let i = 0; i < 20; i++) { await ngu(100); if (await m.p.locator('#mp-code').inputValue() !== KEY) mat++; } await m.c.close(); return mat; }));
    ok(!ket.some(Boolean), 'Cổng Mentor: bấm điền mã rồi màn vẽ lại, mã vẫn còn trong ô', ket); };
  const mang = async () => { /* 10. máy đã lưu mã mà mất mạng: không được gọi máy chủ, vẽ lại dồn dập (24/12/2026: từng 300 lần mỗi giây) */
    const c = await b.newContext(), p = await c.newPage(); await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort());
    await p.addInitScript((k) => { localStorage.setItem('itts-mp-key', k); window.soGoi = 0; const f = window.fetch; window.fetch = function () { window.soGoi++; return f.apply(this, arguments); }; }, KEY);
    await p.goto(O + 'mentor.html'); await ngu(4000); const n = await p.evaluate(() => window.soGoi); ok(n < 15 && await p.$('#mp-code'), 'Cổng Mentor: mất mạng thì vài giây mới thử lại một lần', n); await c.close(); };
  const chay = async (f, t) => { try { await f(); } catch (e) { ok(false, t + ': ' + e.message.split('\n')[0]); } };
  await Promise.all([chay(cham, 'cham'), chay(dut, 'dut'), chay(som, 'som')]);
  await Promise.all([chay(bu, 'bu'), chay(cu, 'cu'), chay(() => thuTu({ width: 1280, height: 900 }, 'may-tinh'), 'may-tinh'), chay(() => thuTu({ width: 390, height: 844 }, 'dien-thoai'), 'dien-thoai'), chay(mcu, 'mcu')]); await chay(khoa, 'khoa'); await chay(mang, 'mang'); await chay(chuong, 'chuong'); await chay(ma, 'ma');
  await b.close(); console.log(hong ? hong + ' lỗi' : 'Đạt hết'); process.exit(hong ? 1 : 0);
})();
