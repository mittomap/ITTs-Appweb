/* Bộ kiểm hai phía buổi Mentor (anh yêu cầu 17/12/2026): một trình duyệt học viên (index.html › Hỏi Mentor) + một trình duyệt Mentor (mentor.html › Điều hành buổi),
   máy chủ = scripts/apps-script/mentor.gs THẬT chạy trong Node (vm, giả PropertiesService / CacheService / Sheet), Zoom giả DÙNG CHUNG một phòng giữa hai trang
   (vào, rời, đóng tab đều bắn sự kiện user-added / user-removed sang trang kia như Zoom thật). KHÔNG gọi máy chủ thật: mọi yêu cầu script.google.com bị chặn ở đây.
   Đi theo ma trận docs/11-ma-tran-buoi-mentor.md; mỗi bước so chữ, đồng hồ, chấm, nút của cả hai bên. Chạy: python3 scripts/may-chu.py & node scripts/mentor-e2e.js
   (smoke-test.js gọi file này). Biến môi trường: ORIGIN (mặc định http://localhost:8765/), SHOT=thư mục để lưu ảnh từng bước. */
const { chromium } = require('./chu-thuong.js').hienThu();
const fs = require('fs'), vm = require('vm'), crypto = require('crypto'), path = require('path');
const ORIGIN = process.env.ORIGIN || 'http://localhost:8765/', SHOT = process.env.SHOT || '';
const KEY = 'test-key-123';
/* Giờ cố định (22/12/2026): bộ kiểm luôn bắt đầu lúc 10:00 sáng giờ Việt Nam, giữa Ca sáng (09:00 đến 12:00), dù chạy lúc nào. Trước đây dùng giờ thật nên CI chạy sát 12:00
   thì khối "Còn 9 phút hết giờ trực" hiện thêm và làm lệch kết quả. Dời Date (Date.now, new Date()) của cả ba nơi: bộ kiểm, máy chủ giả, mọi trang; đồng hồ vẫn chạy thật.
   CLOCK=11:48 để thử sát giờ hết ca. */
const SHIFT = (() => { const [h, m] = (process.env.CLOCK || '10:00').split(':').map(Number), day = 864e5, vnNow = Date.now() + 7 * 3600e3; return (h * 60 + m) * 60e3 - (vnNow % day); })();
const shiftDate = (ms) => { const D0 = Date; globalThis.Date = class extends D0 { constructor(...a) { if (a.length) super(...a); else super(D0.now() + ms); } static now() { return D0.now() + ms; } }; };
shiftDate(SHIFT);

/* ---------- Máy chủ giả: mentor.gs thật ---------- */
const props = { MENTOR_KEY: KEY, ZOOM_SDK_KEY: 'abc', ZOOM_SDK_SECRET: 'sec', ROOM_p1: '81234567890|pw1', ROOM_p2: '81234567891|pw2', ZOOM_API_ACCOUNT: 'acc', ZOOM_API_ID: 'id', ZOOM_API_SECRET: 'sec',
  MENTOR_CFG: JSON.stringify({ slots: [{ name: 'Cả ngày', from: '00:00', to: '23:59' }], days: [], autoNext: true, callSecs: 30, maxCalls: 2, turnMins: 5, breakSecs: 30 }) /* bằng mặc định của app (settings.js MENTOR_ROOM): lệch là đồng hồ gọi hai bên lệch */ };
const cache = {}, sheets = {};
const mkSheet = (name) => { const rows = []; return { rows, name, appendRow: (r) => rows.push(r.slice()), setFrozenRows() {}, hideColumns() {}, getLastRow: () => rows.length,
  getRange(a, c, nr, nc) { if (typeof a === 'string') return { createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex((r) => String(r[0]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) };
    return { getValues: () => rows.slice(a - 1, a - 1 + nr).map((r) => r.slice(c - 1, c - 1 + nc)), setValues: (v) => { rows[a - 1] = v[0].slice(); } }; } }; };
const pad = (n) => String(n).padStart(2, '0'), vn = (d) => new Date(d.getTime() + 7 * 3600e3);
const sb = { PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = String(v); }, setProperties: (o) => { Object.keys(o).forEach((k) => { props[k] = String(o[k]); }); }, deleteProperty: (k) => { delete props[k]; } }) },
  CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) },
  LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getName: () => 'Test', getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet(n)) }) },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
  Utilities: { Charset: { UTF_8: 1 }, DigestAlgorithm: { SHA_256: 1 }, sleep() {}, getUuid: () => crypto.randomUUID(),
    formatDate: (d, tz, f) => { const x = vn(d); const Y = x.getUTCFullYear(), M = pad(x.getUTCMonth() + 1), D = pad(x.getUTCDate()); if (f === 'u') return String(x.getUTCDay() || 7); if (f === 'yyyy-MM-dd') return `${Y}-${M}-${D}`; if (f === 'HH:mm') return `${pad(x.getUTCHours())}:${pad(x.getUTCMinutes())}`; return `${D}/${M}/${Y} ${pad(x.getUTCHours())}:${pad(x.getUTCMinutes())}`; },
    base64EncodeWebSafe: (s) => Buffer.from(s).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'), base64Encode: (s) => Buffer.from(s).toString('base64'),
    computeHmacSha256Signature: (v, k) => [...crypto.createHmac('sha256', k).update(v).digest()].map((b) => (b > 127 ? b - 256 : b)),
    computeDigest: (a, v) => [...crypto.createHash('sha256').update(v).digest()].map((b) => (b > 127 ? b - 256 : b)) },
  UrlFetchApp: { fetch: (u, o) => { /* Zoom API giả: cấp token, zak (Mentor vào vai chủ trì), tắt phòng chờ */ const j = /oauth\/token/.test(u) ? { access_token: 'tok', expires_in: 3600 } : /token\?type=zak/.test(u) ? { token: 'zak-test' } : /\/meetings\//.test(u) ? { host_id: 'h1', settings: { waiting_room: false } } : {}; return { getResponseCode: () => (o && o.method === 'patch' ? 204 : 200), getContentText: () => JSON.stringify(j) }; } }, Logger: { log() {} }, console, JSON, Date, Math, String, Number, Array, Object, parseInt, encodeURIComponent };
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script', 'mentor.gs'), 'utf8'), sb);
const gas = (p) => { try { const cam = require('./ten-cam.js')(p); if (cam) throw new Error('Google từ chối tên trường ' + cam); return sb.mentorRoute({ parameter: p }).s; } catch (e) { return JSON.stringify({ ok: false, error: String(e.message) }); } };
const post = (o) => JSON.parse(gas(o));
const OFFC = new Set(); const serve = async (r) => { if (OFFC.has(r.request().frame().page().context())) return r.abort('internetdisconnected').catch(() => {}); const q = r.request(), u = new URL(q.url()), body = q.postData(); const p = Object.fromEntries(new URLSearchParams(body || u.search.slice(1)));
  await new Promise((ok) => setTimeout(ok, 120 + Math.floor(Math.random() * (+process.env.JITTER || 900)))); /* Apps Script trả lời chậm và thất thường: 0,12–1 giây (JITTER=ms đổi biên) */
  if (process.env.DBG && !/^mentor_(state|admin|q)$/.test(p.action || '')) console.log('DBGreq', new Date().toISOString().slice(11, 19), p.action, p.id || '', p.room || '');
  r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: gas(p) }).catch(() => {}); };

/* ---------- Zoom giả dùng chung ---------- */
let uidN = 100; const MEET = {}; /* mn -> Map(userId -> { userId, userName, isHost, bHold, page }) */
const pages = new Set();
const zList = (mn) => [...(MEET[mn] || new Map()).values()].map(({ page, ...u }) => u);
const zPush = async (mn, ev, u) => { for (const pg of pages) { if (pg.isClosed()) continue; await pg.evaluate(([mn, L, ev, u]) => { if (window.__zMn !== mn) return; window.__zList = L; (window.__zOn[ev] || []).forEach((f) => { try { f(u); } catch (e) { /* bỏ qua */ } }); }, [mn, zList(mn), ev, u]).catch(() => {}); } };
const zDrop = async (page) => { for (const mn of Object.keys(MEET)) for (const [id, u] of MEET[mn]) if (u.page === page) { MEET[mn].delete(id); await zPush(mn, 'user-removed', { userId: id }); } };
const STUB = `window.ZoomMtgEmbedded = { destroyClient() {}, createClient() { let root, me = 0; window.__zOn = window.__zOn || {}; return {
  init(o) { root = o.zoomAppRoot; root.innerHTML = '<div class="zstub" style="width:640px;height:360px;background:#111;color:#bbb;display:grid;place-items:center">Zoom giả lập<video style="width:120px;height:68px;background:#444"></video><button class="zcam" aria-label="Stop Video">cam</button></div>'; window.__zCam = 1; root.querySelector('.zcam').onclick = function () { window.__zCam = window.__zCam ? 0 : 1; this.setAttribute('aria-label', window.__zCam ? 'Stop Video' : 'Start Video'); }; return Promise.resolve(); },
  join(o) { window.__zMn = String(o.meetingNumber); return window.__zJoin(String(o.meetingNumber), o.userName, !!o.zak).then((r) => { me = r.id; window.__zList = r.list; }); },
  on(ev, f) { (window.__zOn[ev] = window.__zOn[ev] || []).push(f); }, off() {},
  getCurrentUser() { return { userId: me, isHost: true }; }, getAttendeeslist() { return (window.__zList || []).slice(); },
  mute() { return Promise.resolve(); }, muteAll() { return Promise.resolve(); }, admit(id) { return window.__zAdmit(id); }, expel(id) { return window.__zExpel(id); },
  setViewType() { return Promise.reject(new Error('multi')); }, addPin() { return Promise.resolve(); }, getPinList() { return []; }, updateVideoOptions() {},
  leaveMeeting() { return window.__zLeave(); } }; } };`;

/* ---------- Kiểm ---------- */
const res = []; let fails = 0; const NT = []; /* mọi thông báo hiện ra ở hai trang: bong bóng (neo trỏ chuột) hay thẻ cố định */
const check = (ok, name, info) => { res.push({ ok, name, info }); if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ·  ' + info : '')); };
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const until = async (fn, ms = 15000, step = 500) => { const t0 = Date.now(); let v; while (Date.now() - t0 < ms) { v = await fn().catch(() => null); if (v) return v; await sleep(step); } return v; };
const mm = (s) => { const m = String(s || '').match(/(-?\d+):(\d\d)/); return m ? (+m[1]) * 60 + (m[1].startsWith('-') ? -1 : 1) * +m[2] : null; };

(async () => {
  post({ action: 'mentor_teamset', key: KEY, team: JSON.stringify([{ id: 'm1', name: 'Thầy Danh', on: true, rooms: [], shifts: [] }]), codes: JSON.stringify({ m1: 'MT-DANH-TEST-0001' }) });
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const errs = [];
  const mkCtx = async (vp, tag) => {
    const c = await b.newContext(Object.assign({ viewport: vp, permissions: ['microphone', 'camera'] }, vp.width < 800 ? { hasTouch: true, isMobile: true } : {}));
    await c.addInitScript(`(${shiftDate})(${SHIFT})`);
    await c.route(/script\.google\.com|googleusercontent/, serve);
    await c.addInitScript(() => { try { if (!localStorage.getItem('itts-mq-consent')) localStorage.setItem('itts-mq-consent', JSON.stringify({ at: Date.now(), v: 2 })); } catch (e) { /* bỏ qua */ } }); /* học viên đã tích ô đồng ý gửi cho Mentor (smoke-test kiểm phần giao diện của ô này) */
    await c.route(/source\.zoom\.us/, (r) => r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body: /zoom-meeting-embedded/.test(r.request().url()) ? STUB : '' }));
    await c.exposeBinding('__zJoin', async ({ page }, mn, name, host) => { const id = ++uidN; (MEET[mn] = MEET[mn] || new Map()).set(id, { userId: id, userName: name, isHost: host, bHold: false, page }); await zPush(mn, 'user-added', { userId: id, userName: name }); return { id, list: zList(mn) }; }); /* như Zoom thật: vừa vào là thấy đủ người đang trong phòng (cả khi Mentor F5) */
    await c.exposeBinding('__zLeave', async ({ page }) => { await zDrop(page); });
    await c.exposeBinding('__zAdmit', async () => {});
    await c.exposeBinding('__zExpel', async (src, id) => { for (const mn of Object.keys(MEET)) { const u = MEET[mn].get(id); if (u) { MEET[mn].delete(id); await zPush(mn, 'user-removed', { userId: id }); } } });
    await c.exposeBinding('__nt', (src, k, t) => { NT.push({ who: tag, k, t, at: Date.now() }); });
    await c.addInitScript(() => { const seen = new WeakSet(); const f = () => { document.querySelectorAll('.tpop, .toast').forEach((n) => { if (seen.has(n)) return; seen.add(n); setTimeout(() => { try { window.__nt(n.classList.contains('tpop') ? 'bong-bong' : 'the', (n.innerText || '').replace(/\n/g, ' ').trim()); } catch (e) { /* bỏ qua */ } }, 400); }); };
      document.addEventListener('DOMContentLoaded', () => { try { new MutationObserver(f).observe(document.body, { childList: true, subtree: true }); } catch (e) { /* bỏ qua */ } }); });
    await c.addInitScript(() => { try { ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); } catch (e) { /* bỏ qua */ } });
    await c.addInitScript(() => { window.__k = []; const Q = AudioBufferSourceNode.prototype, s = Q.start, x = Q.stop; Q.start = function (...a) { this.__r = { t: Date.now(), d: this.buffer.duration }; window.__k.push(this.__r); return s.apply(this, a); }; Q.stop = function (...a) { if (this.__r) this.__r.x = 1; return x.apply(this, a); }; }); /* ghi mọi tiếng đã phát */
    c.on('page', (pg) => { pages.add(pg); pg.on('close', () => { zDrop(pg); pages.delete(pg); }); pg.on('framenavigated', (f) => { if (f === pg.mainFrame()) zDrop(pg); }); /* F5 = rời Zoom như thật */ pg.on('pageerror', (e) => errs.push(tag + ': ' + e.message)); });
    return c;
  };
  const shot = async (pg, n) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await pg.screenshot({ path: path.join(SHOT, n + '.png') }).catch(() => {}); } };
  /* Đọc trạng thái hai bên */
  const M = async (p) => p.evaluate(() => { const q = (s) => document.querySelector(s); const row = q('.mqs-trow.live');
    return { bar: (q('.mqc-bar .mqs-clock') || {}).innerText || '', cls: (q('.mqc-bar .mqs-clock') || {}).className || '', clock: ((q('.mqc-bar .mqs-clock b') || {}).innerText || ''), gone: (q('.mqs-gone:not(.mqs-shift)') || {}).innerText || '', goneWait: !!q('.mqs-gone.wait:not(.mqs-shift)') /* .mqs-shift là khối báo hết ca, không phải khối học viên vắng */,
      row: row ? row.innerText.replace(/\n/g, ' / ') : '', dot: row ? (row.querySelector('.mp-av') || {}).className || '' : '', cards: [...document.querySelectorAll('.toast')].map((e) => e.innerText.replace(/\n/g, ' / ')),
      lobby: !!q('[data-a="mqgo"]'), live: !!q('.mqc-bar'), z: !!q('.mqh-zhost .zstub, #mq-zslot .zstub'), cam: window.__zCam }; });
  const S = async (p) => p.evaluate(() => { const q = (s) => document.querySelector(s); const t = q('[data-mq-turn]') || q('.mq-myin');
    return { card: ((q('.mq-myin') || q('.mq-mywait') || q('.mq-alert') || {}).innerText || '').replace(/\n/g, ' / '), turn: t ? t.innerText.replace(/\n/g, ' ') : '', inZoom: !!q('.mq-zhost .zstub, .zstub'),
      wait: !!q('.mq-mywait'), alert: !!q('.mq-alert'), dlg: ((q('.dlg') || {}).innerText || '').replace(/\n/g, ' / ') }; });
  /* Học viên bấm Xếp hàng (kèm hộp xác nhận nếu có) */
  const joinQ = async (pg) => { await pg.evaluate(() => localStorage.setItem('itts-mq-consent', JSON.stringify({ at: Date.now(), v: 2 }))).catch(() => {}); /* ô đồng ý gửi cho Mentor: smoke-test kiểm phần giao diện */ const jb = await until(async () => (await pg.$('.dlg-back .dlg [data-dlg="1"]')) || pg.$('[data-mqwant], [data-mqa="join"], [data-mqa="requeue"]'), 12000); if (jb) await jb.click().catch(() => {}); await sleep(2000);
    const q = await pg.$('[data-mqgo], .dlg [data-dlg="1"]'); if (q && !(await pg.$('.mq-mywait'))) { await q.click().catch(() => {}); await sleep(1500); } return until(async () => (await S(pg)).wait || (await S(pg)).alert, 10000); };
  /* Mentor: bấm Mở phòng Mentor nếu app đang mời bấm (như người thật) */
  const zOpen = async () => { const z = await P.$('[data-a="mqzopen"]:not([disabled])'); if (z) await z.click().catch(() => {}); };
  const inRoom = (a) => /trong phòng/.test(a.bar) && !/pause/.test(a.cls) && /live/.test(a.dot);
  const clockPair = async (pg) => { const a = await M(P), s = await S(pg); return { a, s, d: Math.abs((mm(a.clock) ?? 999) - (mm(s.turn) ?? -999)) }; };
  const ZOFF = new Map(); /* mất mạng: người bị Zoom tạm rớt, nối lại thì vào lại đúng phòng */
  const zNetDrop = async (page) => { for (const mn of Object.keys(MEET)) for (const [id, u] of MEET[mn]) if (u.page === page) { ZOFF.set(page, { mn, u }); MEET[mn].delete(id); await zPush(mn, 'user-removed', { userId: id }); } };
  const zNetBack = async (page) => { const x = ZOFF.get(page); if (!x) return; ZOFF.delete(page); MEET[x.mn].set(x.u.userId, x.u); await zPush(x.mn, 'user-added', { userId: x.u.userId, userName: x.u.userName }); };
  const srvCur = () => { const st = post({ action: 'mentor_admin', key: KEY }); return (st.state.list || []).find((x) => x.status === 'in') || null; };
  const zoomHas = (re) => Object.values(MEET).some((m) => [...m.values()].some((u) => re.test(u.userName)));

  /* 1. Mentor vào trực + mở phòng Mentor */
  const MV = (process.env.MVP || '1440x900').split('x').map(Number); const mc = await mkCtx({ width: MV[0], height: MV[1] }, 'Mentor'); const P = await mc.newPage();
  /* Cổng chỉ đăng nhập bằng token (anh 18/12/2026): dòng gợi ý ghi token dùng thử (mặc định mentor-12345 = Mentor đầu tiên), token riêng vẫn dùng được */
  { const me = post({ action: 'mentor_me', key: 'MT-DANH-TEST-0001' }), dm = post({ action: 'mentor_me', key: 'mentor-12345' }), bad = post({ action: 'mentor_me', key: 'sai-token-123' }), pg = post({ action: 'mentor_ping' });
    check(me.ok && dm.ok && dm.me.name === 'Thầy Danh' && bad.error === 'key' && pg.tok === 'mentor-12345' && !('openT' in pg), 'Máy chủ: token riêng và token dùng thử vào được, token sai bị chặn, ping trả token dùng thử', JSON.stringify({ me: me.ok, dm: dm.me && dm.me.name, bad: bad.error, tok: pg.tok })); }
  await P.goto(ORIGIN + 'mentor.html'); await P.waitForSelector('#mp-code', { timeout: 20000 });
  { const lg = await P.evaluate(() => ({ hint: (document.querySelector('.mp-login-card') || {}).innerText || '', names: document.querySelectorAll('.mp-ob').length })); check(/mentor-12345/.test(lg.hint) && !lg.names, 'Cổng Mentor: chỉ có ô token, dòng gợi ý ghi token dùng thử', lg.hint.replace(/\n/g, ' / ').slice(-120)); }
  await P.fill('#mp-code', 'mentor-12345'); await P.press('#mp-code', 'Enter');
  await P.waitForSelector('.qtr-side', { timeout: 15000 }); await P.goto(ORIGIN + 'mentor.html#/hang-cho-mentor'); /* vào cổng là ở Tổng quan; sang Điều hành buổi để Vào trực */
  await until(async () => (await P.$('[data-a="mqgo"]')) || (await P.$('.mqc-bar')), 15000);
  if (MV[0] > 800) await P.mouse.move(980, 330); /* con trỏ Mentor để giữa trang: bong bóng tự đến neo theo con trỏ */
  if (await P.$('[data-a="mqgo"]')) await P.click('[data-a="mqgo"]');
  const m1 = await until(async () => { const z = await P.$('[data-a="mqzopen"]:not([disabled])'); if (z) await z.click().catch(() => {}); const s = await M(P); return s.live ? s : null; }, 25000, 1000);
  check(!!m1, 'Mentor vào trực: thanh lượt "Chưa có ai"', m1 ? m1.bar.replace(/\n/g, ' ') : JSON.stringify(await M(P)));
  await shot(P, '01-mentor-vao-truc');
  if (process.env.DBG) { const st = post({ action: 'mentor_admin', key: KEY }); console.log('DBG state', JSON.stringify(st).slice(0, 1500)); console.log('DBG page', await P.evaluate(() => JSON.stringify({ hb: App.mq && App.mq.hb && App.mq.hb(), html: (document.querySelector('.mqc-bar') || {}).outerHTML, zh: (document.querySelector('.mqh-zhost, #mq-zslot') || {}).outerHTML, btns: [...document.querySelectorAll('[data-a]')].map((e) => e.dataset.a).join(',') })).catch((e) => e.message)); }

  /* 2. Học viên xếp hàng → được gọi */
  const lc = await mkCtx({ width: 1280, height: 800 }, 'Hoc vien'); let L = await lc.newPage();
  await L.goto(ORIGIN + 'index.html#/hoi-mentor'); await sleep(3000);
  const jb = await until(() => L.$('[data-mqwant], [data-mqa="join"]'), 10000); if (jb) await jb.click(); await sleep(2500);
  const q2 = await L.$('[data-mqgo], .dlg [data-dlg="1"]'); if (q2 && !(await L.$('.mq-mywait'))) { await q2.click().catch(() => {}); await sleep(2000); }
  const call = await until(async () => { const s = await S(L); return s.alert ? s : null; }, 20000);
  check(!!call, 'Học viên xếp hàng và được gọi (lần 1/2)', call ? call.card.slice(0, 80) : JSON.stringify(await S(L)));
  /* Mentor biết qua lượt hỏi riêng của mình (1,5 giây): chờ tới 8 giây, ghi độ lệch giữa hai bên */
  const t2m = Date.now(), mc2 = await until(async () => { const x = await M(P); return /Đang gọi|đang vào phòng/.test(x.bar) ? x : null; }, 8000, 300) || await M(P);
  check(/Đang gọi|đang vào phòng/.test(mc2.bar), 'Mentor: thanh lượt báo đang gọi', `sau ${((Date.now() - t2m) / 1000).toFixed(1)}s · ${mc2.bar.replace(/\n/g, ' ')}`);
  { const a = await M(P); check(a.z, 'Có người chờ: phòng Mentor (Zoom) tự mở', ''); }
  await shot(L, '02-hoc-vien-duoc-goi'); await shot(P, '02-mentor-dang-goi');

  /* 3. Học viên bấm Vào phòng → hai bên cùng "trong phòng", đồng hồ khớp */
  const go = await until(() => L.$('[data-mqal="go"]'), 8000); if (go) await go.click().catch(() => {});
  if (process.env.DBG) { await sleep(1500); console.log('DBG3', JSON.stringify(await S(L)), await L.evaluate(() => [...document.querySelectorAll('.dlg button, .mq-alert button')].map((b) => b.outerHTML.slice(0, 200)).join('\n'))); }
  let shot3 = false; const in3 = await until(async () => { if (!shot3 && await P.$('.tpop, .toast')) { shot3 = true; await sleep(700); await shot(P, '03a-mentor-thong-bao-vao-phong'); } const a = await M(P), s = await S(L); return /trong phòng/.test(a.bar) && !/pause/.test(a.cls) && /live/.test(a.dot) && s.inZoom ? [a, s] : null; }, 25000, 700);
  check(!!in3, 'Vào phòng: Mentor "trong phòng" + chấm xanh, học viên ở trong Zoom', in3 ? in3[0].bar.replace(/\n/g, ' ') + ' | ' + in3[1].turn : JSON.stringify([await M(P), await S(L)]));
  await sleep(6000); { const a = await M(P), s = await S(L), d = Math.abs((mm(a.clock) ?? 999) - (mm(s.turn) ?? -999)); check(d <= 3, 'Đồng hồ hai bên lệch ≤ 3 giây khi cùng trong phòng', `Mentor ${a.clock} · học viên ${s.turn}`); }
  check((await M(P)).cam === 1, 'Có học viên trong phòng: camera Mentor bật', '');
  { const g = await P.evaluate(() => (document.querySelector('.mqp-goal') || {}).innerText || ''); check(/Mục tiêu (VSTEP|APTIS|TOEIC) \S+/.test(g) && /ngày thi|Thi \d/.test(g) && /Tốc độ/.test(g), 'Hồ sơ ở Cổng Mentor: thấy mục tiêu, ngày thi, tốc độ của học viên', g.replace(/\n/g, ' ')); await shot(P, 'ho-so-mentor'); }
  await shot(P, '03-mentor-trong-phong');
  /* Mở Cổng Mentor thêm một tab lúc đang có học viên: tab đó không tự mở thêm phòng Zoom (hai Zoom một máy thì vọng tiếng), không đổ chuông; tab đang dạy cũng im (anh báo 24/12/2026) */
  { const P9 = await mc.newPage(); await P9.goto(ORIGIN + 'mentor.html#/hang-cho-mentor'); const v9 = await until(async () => (await M(P9)).live, 15000); await sleep(6000);
    const x = await P9.evaluate(() => ({ z: document.querySelectorAll('.zstub').length, k: window.__k.length })), k0 = await P.evaluate(() => window.__k.filter((r) => !r.x && Date.now() - r.t < r.d * 1000).length);
    check(!!v9 && !x.z && !x.k && !k0, 'Cổng Mentor ở tab thứ hai: không mở thêm phòng, không đổ chuông', JSON.stringify([v9, x, k0])); await P9.close(); await sleep(1500); await P.bringToFront(); check(/trong phòng/.test((await M(P)).bar), 'Đóng tab thứ hai: phòng đang dạy vẫn chạy', ''); }
  if (process.env.STOP === '3') { await b.close(); process.exit(0); }

  if (!process.env.QUICK) {
  /* 3b. Học viên F5 khi đang trong phòng: tự vào lại, Mentor không bật khối vàng */
  await L.reload(); const t3b = Date.now(); let saw3b = false;
  const r3b = await until(async () => { const a = await M(P), s = await S(L); if (a.gone || /rời phòng/.test(a.bar)) saw3b = true; return inRoom(a) && s.inZoom ? a : null; }, 30000, 500);
  check(!!r3b && !saw3b, 'Học viên F5 trong phòng: tự vào lại, Mentor không báo rời phòng, không bật khối vàng', r3b ? `sau ${((Date.now() - t3b) / 1000).toFixed(1)}s` : JSON.stringify(await M(P)));
  await sleep(4000); { const c = await clockPair(L); check(c.d <= 3, 'Sau F5 học viên: đồng hồ hai bên lệch ≤ 3 giây', `Mentor ${c.a.clock} · học viên ${c.s.turn}`); }

  /* 3c. Mentor F5 khi cả hai trong phòng: về lại "trong phòng", không báo vắng */
  const t3c = Date.now(); await P.reload(); let saw3c = false;
  const r3c = await until(async () => { await zOpen(); const a = await M(P); if (a.gone) saw3c = true; return inRoom(a) ? a : null; }, 30000, 1000);
  /* zSeen phải được Mentor (sau F5) báo mới, tức mốc sau lúc tải lại; chờ tới 15 giây cho máy CI chậm (máy chủ coi vắng sau 40 giây) */
  { const e = await until(async () => { const x = srvCur(); return x && !x.zMiss && +x.zSeen > t3c ? x : null; }, 15000, 500) || srvCur(); check(e && !e.zMiss && +e.zSeen > t3c, 'Mentor F5: Zoom của Mentor thấy lại học viên, báo máy chủ (zSeen mới)', JSON.stringify(e && { zMiss: e.zMiss, zSeenSauF5: e.zSeen - t3c })); }
  check(!!r3c && !saw3c, 'Mentor F5 khi cả hai trong phòng: về "trong phòng", không báo vắng', r3c ? r3c.bar.replace(/\n/g, ' ') : JSON.stringify(await M(P)));
  await sleep(4000); { const c = await clockPair(L); check(c.d <= 3, 'Sau F5 Mentor: đồng hồ hai bên lệch ≤ 3 giây', `Mentor ${c.a.clock} · học viên ${c.s.turn}`); }

  /* 3d. Học viên mất mạng 12 giây (Zoom rớt rồi tự nối lại) */
  await lc.setOffline(true); OFFC.add(lc); await zNetDrop(L);
  const n1 = await until(async () => { const a = await M(P); if (process.env.DBG) console.log('DBG3d', a.bar.replace(/\n/g, ' '), JSON.stringify(await P.evaluate(() => ({ ppl: App.mq.zoom.people().map((u) => u.name || u.userName), conn: App.mq.zoom.conn && App.mq.zoom.conn(), dlg: (document.querySelector('.dlg-back') || {}).innerText }))), JSON.stringify((({ pz, run, zMiss } = srvCur() || {}) => ({ pz, run, zMiss }))())); return /rời phòng/.test(a.bar) ? a : null; }, 12000, 1000);
  check(!!n1, 'Học viên mất mạng: Mentor báo "vừa rời phòng", đồng hồ dừng', n1 ? n1.bar.replace(/\n/g, ' ') : JSON.stringify(await M(P)));
  await sleep(4000); await lc.setOffline(false); OFFC.delete(lc); await zNetBack(L);
  const n2 = await until(async () => { const a = await M(P); return inRoom(a) && !a.gone ? a : null; }, 20000, 500);
  check(!!n2, 'Có mạng lại: Mentor về "trong phòng"', n2 ? n2.bar.replace(/\n/g, ' ') : JSON.stringify(await M(P)));
  await sleep(6000); { const c = await clockPair(L); check(c.d <= 3, 'Sau mất mạng: đồng hồ hai bên lệch ≤ 3 giây', `Mentor ${c.a.clock} · học viên ${c.s.turn}`); } await shot(L, '03-hoc-vien-trong-phong');
  /* 3e. Zoom chập chờn: học viên rớt khỏi danh sách 3 giây rồi có lại — không báo rời phòng, máy chủ không dừng đồng hồ */
  { const x = [...(MEET[Object.keys(MEET)[0]] || new Map()).values()].find((u) => u.page === L); let saw = false, srvBad = false;
    if (x) { await zNetDrop(L); for (let i = 0; i < 6; i++) { await sleep(500); const a = await M(P); if (/rời phòng/.test(a.bar)) saw = true; const e = srvCur(); if (e && e.pz) srvBad = true; } await zNetBack(L); }
    await sleep(2000); const e = srvCur(); check(!!x && !saw && !srvBad && e && e.run, 'Zoom chập chờn 3 giây: Mentor không báo rời phòng, máy chủ không dừng đồng hồ', JSON.stringify({ saw, srvBad, run: e && e.run, pz: e && e.pz })); }

  /* 3f. Zoom của Mentor đang nối lại (danh sách trống 10 giây): máy chủ không được tính học viên vắng */
  { await P.evaluate(() => { window.__zSave = window.__zList; window.__zList = []; (window.__zOn['connection-change'] || []).forEach((f) => f({ state: 'Reconnecting' })); (window.__zOn['user-removed'] || []).forEach((f) => f({})); });
    let bad = ''; for (let i = 0; i < 10; i++) { await sleep(1000); const e = srvCur(), a = await M(P); if (!e || e.pz === 's' || /rời phòng/.test(a.bar)) { bad = JSON.stringify({ pz: e && e.pz, run: e && e.run, bar: a.bar }); break; } }
    await P.evaluate(() => { window.__zList = window.__zSave; (window.__zOn['connection-change'] || []).forEach((f) => f({ state: 'Connected' })); (window.__zOn['user-added'] || []).forEach((f) => f({})); });
    if (process.env.STOP === '3f') { await b.close(); process.exit(0); }
    check(!bad, 'Zoom Mentor nối lại 10 giây: máy chủ không tính học viên vắng, thanh không báo rời phòng', bad);
    const ok = await until(async () => inRoom(await M(P)) ? 1 : null, 10000); check(!!ok, 'Zoom Mentor nối lại xong: thanh về "trong phòng"', ''); }

  /* 4. Học viên đóng tab: 0 / 6 / 32 giây */
  await L.close(); const t0 = Date.now();
  await sleep(1500); { const a = await M(P); check(!/vắng hơn/.test(a.gone), 'Đóng tab, 1,5 giây: chưa bật khối vàng', a.bar.replace(/\n/g, ' ')); }
  const l6 = await until(async () => { const a = await M(P); return /rời phòng/.test(a.bar) ? a : null; }, 9000, 500);
  check(!!l6 && /off/.test(l6.dot) && /Đã rời phòng/.test(l6.row), 'Đóng tab, ~5 giây: thanh "vừa rời phòng", Hôm nay "Đã rời phòng", chấm xám', l6 ? `${((Date.now() - t0) / 1000).toFixed(1)}s · ${l6.bar.replace(/\n/g, ' ')} · ${l6.dot}` : JSON.stringify(await M(P)));
  await shot(P, '04-mentor-vang-5s');
  const c1 = mm((await M(P)).clock); await sleep(4000); const c2 = mm((await M(P)).clock); check(c1 === c2, 'Đang vắng: đồng hồ Mentor đứng yên', `${c1} → ${c2}`);
  const g30 = await until(async () => { const a = await M(P); return /vắng hơn 30 giây/.test(a.gone) ? a : null; }, 32000 - (Date.now() - t0) + 4000, 500);
  check(!!g30 && /Chờ thêm/.test(g30.gone) && /Xong lượt/.test(g30.gone), 'Vắng 30 giây: khối vàng có Chờ thêm + Xong lượt', g30 ? `${((Date.now() - t0) / 1000).toFixed(1)}s` : JSON.stringify(await M(P)));
  check(!!g30 && !g30.cards.some((c) => /rời phòng hơn 30 giây/.test(c)), 'Vắng 30 giây: không còn thẻ nổi cũ', g30 ? g30.cards.join(' | ') : '');
  { const e1 = srvCur(); await sleep(3000); const e2 = srvCur(); check(e1 && e2 && e1.pz === 's' && !e2.run && e2.used === e1.used, 'Đang vắng: máy chủ dừng đồng hồ (pz s, used không tăng)', JSON.stringify(e2 && { pz: e2.pz, run: e2.run, used: [e1 && e1.used, e2.used] })); }
  await shot(P, '05-mentor-vang-30s');

  /* 5. Mentor F5 khi đang vắng: khối vàng dựng lại */
  await P.reload(); const f5 = await until(async () => { const z = await P.$('[data-a="mqzopen"]:not([disabled])'); if (z) await z.click().catch(() => {}); const a = await M(P); return /vắng hơn 30 giây|Đang chờ/.test(a.gone) ? a : null; }, 25000, 1000);
  check(!!f5, 'Mentor F5 lúc học viên vắng: khối vàng dựng lại đúng', f5 ? f5.bar.replace(/\n/g, ' ') : JSON.stringify(await M(P)));
  await shot(P, '06-mentor-f5-luc-vang');

  /* 6. Chờ thêm → thu gọn */
  const w = await P.$('[data-a="mqgwait"]'); if (w) await w.click(); await sleep(600);
  { const a = await M(P); check(a.goneWait && /Đang chờ/.test(a.gone), 'Bấm Chờ thêm: khối thu gọn "Đang chờ … vào lại"', a.gone.replace(/\n/g, ' ')); }

  /* 7. Học viên mở lại tab → tự vào lại, hai bên về "trong phòng", đồng hồ chạy tiếp, khớp */
  L = await lc.newPage(); await L.goto(ORIGIN + 'index.html#/hoi-mentor'); const t7 = Date.now();
  const back = await until(async () => { const a = await M(P); return /trong phòng/.test(a.bar) && !/pause/.test(a.cls) && !a.gone && /live/.test(a.dot) ? a : null; }, 40000, 500);
  check(!!back, 'Học viên mở lại tab: Mentor về "trong phòng", khối vàng tắt, chấm xanh', back ? `sau ${((Date.now() - t7) / 1000).toFixed(1)}s` : JSON.stringify(await M(P)));
  if (process.env.DBG) for (let i = 0; i < 4; i++) { await sleep(1500); const st = post({ action: 'mentor_admin', key: KEY }); const e = ((st.state || {}).list || []).find((x) => x.status === 'in'); console.log('DBG7 srv', e && JSON.stringify({ run: e.run, pz: e.pz, used: e.used, zSeen: e.zSeen, sGone: e.sGone }), 'zk', JSON.stringify(sb.MQ_LIVE || null), 'M', await P.evaluate(() => { const e = App.mq.read(false).list.find((x) => x.status === 'in'); return JSON.stringify(e && { run: e.run, pz: e.pz, used: e.used, rx: e._rx, tl: App.mq.turnLeft(e), clocks: [...document.querySelectorAll('.mqs-clock')].map((c) => c.outerHTML.slice(0, 160)) }); })); }
  await sleep(6000); { const a = await M(P), s = await S(L), d = Math.abs((mm(a.clock) ?? 999) - (mm(s.turn) ?? -999)); check(d <= 3, 'Sau khi vào lại: đồng hồ hai bên lệch ≤ 3 giây', `Mentor ${a.clock} · học viên ${s.turn}`);
    const c3 = mm(a.clock); await sleep(3000); const c4 = mm((await M(P)).clock); check(c4 !== null && c3 !== null && c4 < c3, 'Sau khi vào lại: đồng hồ Mentor chạy tiếp', `${c3} → ${c4}`); }
  { const e = srvCur(); check(e && e.run && !e.pz, 'Sau khi vào lại: máy chủ chạy đồng hồ (run, pz rỗng)', JSON.stringify(e && { run: e.run, pz: e.pz })); }
  await shot(P, '07-mentor-vao-lai'); await shot(L, '07-hoc-vien-vao-lai');

  /* 8. Đóng tab lần nữa, Mentor bấm Xong lượt trong khối → học viên mở lại thấy báo lượt gặp sự cố, không tự vào Zoom */
  await L.close();
  const g8 = await until(async () => { const a = await M(P); return /vắng hơn 30 giây/.test(a.gone) ? a : null; }, 45000, 1000);
  check(!!g8, 'Đóng tab lần 2: khối vàng hiện lại', '');
  const xb = await P.$('[data-a="mqgend"]'); if (xb) await xb.click(); await sleep(2500);
  { const a = await M(P); check(!a.gone && !/trong phòng|rời phòng/.test(a.bar), 'Mentor bấm Xong lượt: lượt đóng, khối tắt', a.bar.replace(/\n/g, ' ')); }
  { const st = post({ action: 'mentor_admin', key: KEY }); const e = [...((st.state || {}).list || []), ...((st.state || {}).hist || [])].find((x) => x.status === 'done'); check(!!(e && e.lost), 'Máy chủ ghi lượt đóng lúc vắng có cờ lost', e ? `endWhy ${e.endWhy}, lost ${e.lost}` : 'không thấy lượt'); }
  L = await lc.newPage(); await L.goto(ORIGIN + 'index.html#/hoi-mentor'); await sleep(7000);
  { const s = await S(L); check(!s.inZoom && !zoomHas(/^(?!Thầy|Mentor).*/), 'Học viên mở lại sau khi lượt đóng: không tự vào Zoom', ''); check(/sự cố|gián đoạn|xếp hàng lại/i.test(s.dlg + ' ' + s.card + ' ' + (await L.innerText('body')).slice(0, 4000)), 'Học viên thấy báo lượt gặp sự cố + mời xếp hàng lại', (s.dlg || s.card).slice(0, 120)); await shot(L, '08-hoc-vien-luot-su-co'); }

  } else { const d = await P.$('[data-a="mqdone"][data-next]'); if (d) await d.click(); await sleep(3000); } /* QUICK=1: bỏ qua phần vắng / F5 để gỡ nhanh phần hàng chờ */
  /* 10. Xếp hàng lại → gọi 1/2 → 2/2 → hết lượt gọi: bỏ lượt (endWhy nocall) */
  await joinQ(L); const t10 = Date.now();
  const c10 = await until(async () => { await zOpen(); return (await S(L)).alert ? 1 : null; }, 40000, 1000);
  check(!!c10, 'Xếp hàng lại sau sự cố: được gọi lại', c10 ? `sau ${((Date.now() - t10) / 1000).toFixed(1)}s` : JSON.stringify(await S(L)));
  /* 24/12/2026: học viên bấm Vào phòng ở lần gọi 1 rồi Zoom hỏng (chỉ một nhịp hold). Mentor thấy "đang kết nối", tới lần 2 phải về "Đang gọi (lần 2/2)" và có lại nút Bỏ lượt */
  await L.evaluate(() => { const A = window.App, e = A.mq.read(false).list.find((x) => x.me && x.status === 'call'); return e && A.mq.hold(e.id); });
  const k10 = await until(() => P.$('.mqs-clock.conn'), 8000, 300); check(!!k10, 'Lần gọi 1 học viên bấm Vào phòng: Mentor thấy đang kết nối', JSON.stringify(await M(P)));
  const c10b = await until(async () => { const a = await M(P); return /lần 2\/2/.test(a.bar) ? a : null; }, 45000, 1000);
  /* hai bên đổi sang 2/2 cách nhau không quá 5 giây (mỗi bên tự hỏi máy chủ theo nhịp riêng) */
  const t10b = Date.now(), s10b = await until(async () => /2\/2/.test((await S(L)).dlg) ? 1 : null, 5000, 300);
  check(!!c10b && !!s10b, 'Không bấm Vào phòng: gọi lần 2/2 ở cả hai bên', c10b ? `${c10b.bar.replace(/\n/g, ' ')} · học viên sau ${((Date.now() - t10b) / 1000).toFixed(1)}s` : JSON.stringify(await M(P)));
  if (process.env.DBG) for (let i = 0; i < 8; i++) { const st = post({ action: 'mentor_admin', key: KEY }); const e = (st.state.list || []).find((x) => x.status === 'call'); console.log('DBG10b', e && JSON.stringify({ calls: e.calls, age: Math.round((Date.now() - e.callAt) / 1000), zSeen: e.zSeen ? Math.round((Date.now() - e.zSeen) / 1000) : 0 }), 'MEET', JSON.stringify(Object.values(MEET).map((m) => [...m.values()].map((u) => u.userName))), (await M(P)).bar.replace(/\n/g, ' ')); await sleep(5000); }
  check(!(await P.$('.mqs-clock.conn')) && !!(await P.$('[data-a="mqskip"]')), 'Lần gọi 2: Mentor hết "đang kết nối", có lại nút Bỏ lượt', '');
  const t10c = Date.now(); const e10 = await until(async () => { const st = post({ action: 'mentor_admin', key: KEY }); return (st.state.list || []).filter((x) => x.status === 'skip' && x.endWhy === 'nocall').pop() || null; }, 45000, 1000);
  await sleep(3000); { const a = await M(P); check(!!e10 && !/Đang gọi/.test(a.bar), 'Hết 2 lần gọi: máy chủ bỏ lượt (nocall), Mentor hết "Đang gọi"', e10 ? `sau ${((Date.now() - t10c) / 1000).toFixed(0)}s · ${a.bar.replace(/\n/g, ' ')}` : 'không thấy lượt bỏ · ' + a.bar.replace(/\n/g, ' ')); }
  await sleep(2500); { const s = await S(L); check(!s.alert && !s.inZoom, 'Học viên lỡ lượt: hộp gọi tắt, không vào Zoom', (s.card || s.dlg).slice(0, 120)); await shot(L, '10-hoc-vien-lo-luot'); }

  /* 11. Xếp hàng → được gọi → Mentor bấm Bỏ lượt */
  await shot(L, '11a-truoc-xep-hang'); const j11 = await joinQ(L); await shot(L, '11b-sau-xep-hang'); if (process.env.DBG) console.log('DBG11j', !!j11, await L.evaluate(() => [...document.querySelectorAll('[data-mqwant],[data-mqa],.dlg-back button')].map((b) => (b.dataset.mqa || b.dataset.dlg || 'want') + ':' + b.innerText.trim().slice(0, 20)).join(' | ')));
  const c11 = await until(async () => { await zOpen(); return (await S(L)).alert ? 1 : null; }, 40000, 1000);
  if (process.env.DBG) console.log('DBG11', !!c11, JSON.stringify(await M(P)), JSON.stringify(await S(L)));
  const sk = await until(() => P.$('[data-a="mqskip"]'), 8000); if (sk) await P.locator('[data-a="mqskip"]').first().click({ timeout: 8000 }); /* locator tự tìm lại nút khi thanh vừa vẽ lại */ const t11 = Date.now();
  /* học viên biết qua lượt hỏi kế tiếp (1,5 giây khi đang gọi) + độ trễ máy chủ: chờ tới 8 giây, ghi thời gian thật */
  await until(async () => { const s = await S(L), a = await M(P); return !s.alert && !/Đang gọi/.test(a.bar) ? 1 : null; }, 8000, 300);
  { const s = await S(L), a = await M(P); check(!!c11 && !!sk && !s.alert && !/Đang gọi/.test(a.bar), 'Mentor bấm Bỏ lượt lúc đang gọi: học viên hết hộp gọi, Mentor hết "Đang gọi"', `sau ${((Date.now() - t11) / 1000).toFixed(1)}s · ${a.bar.replace(/\n/g, ' ')} | ${(s.card || s.dlg).slice(0, 80)}`); }

  /* 12. Lượt bình thường → Xong lượt, giải lao 30 giây; học viên thứ hai xếp hàng lúc giải lao chỉ được gọi khi hết giờ */
  await joinQ(L); await until(async () => { await zOpen(); return (await S(L)).alert ? 1 : null; }, 40000, 1000);
  { const g = await until(() => L.$('[data-mqal="go"]'), 8000); if (g) await g.click().catch(() => {}); }
  const in12 = await until(async () => { const a = await M(P), s = await S(L); return inRoom(a) && s.inZoom ? a : null; }, 25000, 700);
  check(!!in12, 'Lượt mới: hai bên vào phòng', in12 ? in12.bar.replace(/\n/g, ' ') : '');
  const bk = await P.$('[data-a="mqdone"][data-brk]'); if (bk) await bk.click(); const t12 = Date.now();
  await until(async () => { const a = await M(P), s = await S(L); return /pause/.test(a.cls) && !s.inZoom ? 1 : null; }, 8000, 300); /* chờ máy chủ trả lời (CI chậm) */
  { const a = await M(P), s = await S(L); check(!!bk && /pause/.test(a.cls) && !s.inZoom, 'Xong lượt, giải lao: Mentor đếm giải lao, học viên ra khỏi Zoom', `sau ${((Date.now() - t12) / 1000).toFixed(1)}s · ${a.bar.replace(/\n/g, ' ')} | ${s.card.slice(0, 80)}`); await shot(P, '12-mentor-giai-lao'); await shot(L, '12-hoc-vien-xong-luot'); }
  { const cm = await until(async () => ((await M(P)).cam === 0 ? 1 : null), 6000); check(!!cm, 'Xong lượt (học viên đã ra): camera Mentor tự tắt', ''); }
  const lc2 = await mkCtx({ width: 390, height: 844 }, 'Hoc vien 2'); const L2 = await lc2.newPage(); await L2.goto(ORIGIN + 'index.html#/hoi-mentor'); await sleep(2500); await joinQ(L2);
  await sleep(Math.max(0, 15000 - (Date.now() - t12))); { const s = await S(L2); check(!s.alert && s.wait, 'Đang giải lao: người mới xếp hàng chưa bị gọi', ''); }
  const c12 = await until(async () => { await zOpen(); return (await S(L2)).alert ? 1 : null; }, 30000, 1000);
  check(!!c12, 'Hết 30 giây giải lao: app tự gọi người kế tiếp', c12 ? `sau ${((Date.now() - t12) / 1000).toFixed(1)}s` : JSON.stringify(await M(P)));
  await shot(L2, '12-hoc-vien-2-dien-thoai-duoc-goi');

  /* 13. Rời hàng: học viên 1 đang chờ bấm Rời hàng; học viên 2 rời ngay lúc đang được gọi */
  await joinQ(L);
  const lv = await until(async () => L.$('[data-mqa="leave"]'), 10000, 300); /* chờ nút Rời hàng hiện (CI chậm: trước đây chờ cứng 1,5 giây nên có lần không thấy) */ if (lv) { await lv.click(); await sleep(800); const ok = await L.$('.dlg [data-dlg="1"]'); if (ok) await ok.click(); } await sleep(3000);
  { const st = post({ action: 'mentor_admin', key: KEY }); const mine = (st.state.list || []).filter((x) => x.status === 'wait'); const s = await S(L); check(!!lv && !mine.length && !s.wait, 'Học viên rời hàng chờ: máy chủ bỏ khỏi hàng, trang học viên về chưa xếp hàng', lv ? `${mine.length} người chờ` : 'không thấy nút Rời hàng'); }
  { const h = await L2.$('[data-mqal="hide"]'); if (h) { await h.click({ timeout: 5000 }).catch(() => {}); await sleep(800); } }
  const lv2 = await L2.$('[data-mqa="leave"]');
  if (lv2) { await lv2.click(); await sleep(800); const ok = await L2.$('.dlg [data-dlg="1"]'); if (ok) await ok.click(); const t13 = Date.now(); const a = await until(async () => { const x = await M(P); return /Đang gọi/.test(x.bar) ? null : x; }, 10000, 300) || await M(P); const sv = (post({ action: 'mentor_admin', key: KEY }).state.list || []).filter((x) => x.status === 'call' || x.status === 'wait').map((x) => x.status + ':' + x.name); check(!/Đang gọi/.test(a.bar), 'Học viên rời đúng lúc đang được gọi: Mentor hết lượt đang gọi', `sau ${((Date.now() - t13) / 1000).toFixed(1)}s · ${a.bar.replace(/\n/g, ' ')} · máy chủ: ${sv.join(', ') || 'trống'}`); }
  else check(false, 'Học viên rời đúng lúc đang được gọi: không thấy nút Rời hàng sau khi ẩn hộp gọi', (await S(L2)).card.slice(0, 120));
  /* Sau một lượt thật, hàng trống: Mentor vẫn ở phòng Mentor (chờ người kế) nhưng camera tự tắt (anh 17/12/2026). Phòng tự đóng chỉ khi app tự mở mà chưa ai vào (mqZ.auto) */
  const zc = await until(async () => ((await M(P)).cam === 0 ? 1 : null), 8000, 1000);
  check(!!zc, 'Hàng trống sau lượt: camera Mentor tắt', JSON.stringify({ z: (await M(P)).z, cam: (await M(P)).cam }));
  await lc2.close();

  /* 9. Kết thúc ca → F5: không tự vào trực lại */
  const end = await P.$('[data-a="mqlive"][data-on=""]'); if (end) await end.click(); await sleep(500); { const c = await P.$('.dlg [data-dlg="1"]'); if (c) await c.click(); } await sleep(2500);
  { const bye = await P.evaluate(() => { const b = document.querySelector('.mp-bye'); return b ? b.innerText : ''; }); check(/Đã kết thúc ca lúc/.test(bye) && /đã gặp \d+ lượt/.test(bye), 'Kết thúc ca: có màn tổng kết giờ, số lượt đã gặp', bye); await shot(P, '09a0-mentor-tong-ket-ca'); await P.evaluate(() => { const b = document.querySelector('[data-a="mpbye"]'); if (b) b.click(); }); await sleep(500); }
  { const a = await M(P), lg = await P.evaluate(() => !!document.querySelector('.mp-login #mp-code') && !document.querySelector('.qtr-side') && !localStorage.getItem('itts-mp-key')); check(!a.live && lg, 'Kết thúc ca: tự đăng xuất, về thẻ nhập token riêng (không còn menu cổng)', ''); await shot(P, '09a-mentor-ket-thuc-ca-dang-xuat'); }
  await P.reload(); await sleep(6000);
  { const a = await M(P); check(!a.live, 'Kết thúc ca rồi F5: KHÔNG tự vào trực lại', a.live ? a.bar : ''); await shot(P, '09-mentor-ket-thuc-ca-f5'); }

  { const mc = NT.filter((x) => x.who === 'Mentor'); const cards = mc.filter((x) => x.k === 'the' && x.t);
    console.log('Thông báo Mentor đã hiện: ' + mc.map((x) => `[${x.k}] ${x.t.slice(0, 60)}`).join(' | '));
    check(mc.some((x) => x.k === 'bong-bong') && !cards.length, 'Mọi thông báo trang Mentor là bong bóng neo trỏ chuột, không thẻ góc màn hình', cards.map((x) => x.t.slice(0, 60)).join(' | '));
    const lcards = NT.filter((x) => /Hoc vien/.test(x.who) && x.k === 'the' && x.t && !/Xem|Mở/.test(x.t)); check(!lcards.length, 'Trang học viên: thông báo không cần bấm đều là bong bóng', lcards.map((x) => x.t.slice(0, 60)).join(' | ')); }
  check(!errs.length, 'Không có lỗi JavaScript ở hai trang', errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${res.length - fails}/${res.length} bước qua`);
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
