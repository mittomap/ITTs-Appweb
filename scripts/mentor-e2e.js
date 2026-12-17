/* Bộ kiểm hai phía buổi Mentor (anh yêu cầu 17/12/2026): một trình duyệt học viên (index.html › Hỏi Mentor) + một trình duyệt Mentor (mentor.html › Điều hành buổi),
   máy chủ = scripts/apps-script/mentor.gs THẬT chạy trong Node (vm, giả PropertiesService / CacheService / Sheet), Zoom giả DÙNG CHUNG một phòng giữa hai trang
   (vào, rời, đóng tab đều bắn sự kiện user-added / user-removed sang trang kia như Zoom thật). KHÔNG gọi máy chủ thật: mọi yêu cầu script.google.com bị chặn ở đây.
   Đi theo ma trận docs/11-ma-tran-buoi-mentor.md; mỗi bước so chữ, đồng hồ, chấm, nút của cả hai bên. Chạy: python3 -m http.server 8765 & node scripts/mentor-e2e.js
   (smoke-test.js gọi file này). Biến môi trường: ORIGIN (mặc định http://localhost:8765/), SHOT=thư mục để lưu ảnh từng bước. */
const { chromium } = require('playwright');
const fs = require('fs'), vm = require('vm'), crypto = require('crypto'), path = require('path');
const ORIGIN = process.env.ORIGIN || 'http://localhost:8765/', SHOT = process.env.SHOT || '';
const KEY = 'test-key-123';

/* ---------- Máy chủ giả: mentor.gs thật ---------- */
const props = { MENTOR_KEY: KEY, ZOOM_SDK_KEY: 'abc', ZOOM_SDK_SECRET: 'sec', ROOM_p1: '81234567890|pw1', ROOM_p2: '81234567891|pw2', ZOOM_API_ACCOUNT: 'acc', ZOOM_API_ID: 'id', ZOOM_API_SECRET: 'sec',
  MENTOR_CFG: JSON.stringify({ slots: [{ name: 'Cả ngày', from: '00:00', to: '23:59' }], days: [], autoNext: true, callSecs: 60, maxCalls: 2, turnMins: 15 }) };
const cache = {}, sheets = {};
const mkSheet = (name) => { const rows = []; return { rows, name, appendRow: (r) => rows.push(r.slice()), setFrozenRows() {}, hideColumns() {}, getLastRow: () => rows.length,
  getRange(a, c, nr, nc) { if (typeof a === 'string') return { createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex((r) => String(r[0]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) };
    return { getValues: () => rows.slice(a - 1, a - 1 + nr).map((r) => r.slice(c - 1, c - 1 + nc)), setValues: (v) => { rows[a - 1] = v[0].slice(); } }; } }; };
const pad = (n) => String(n).padStart(2, '0'), vn = (d) => new Date(d.getTime() + 7 * 3600e3);
const sb = { PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = String(v); }, deleteProperty: (k) => { delete props[k]; } }) },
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
const gas = (p) => { try { return sb.mentorRoute({ parameter: p }).s; } catch (e) { return JSON.stringify({ ok: false, error: String(e.message) }); } };
const post = (o) => JSON.parse(gas(o));
const serve = async (r) => { const q = r.request(), u = new URL(q.url()), body = q.postData(); const p = Object.fromEntries(new URLSearchParams(body || u.search.slice(1)));
  await new Promise((ok) => setTimeout(ok, 120)); /* Apps Script trả lời chậm: giả 120 ms */
  r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: gas(p) }).catch(() => {}); };

/* ---------- Zoom giả dùng chung ---------- */
let uidN = 100; const MEET = {}; /* mn -> Map(userId -> { userId, userName, isHost, bHold, page }) */
const pages = new Set();
const zList = (mn) => [...(MEET[mn] || new Map()).values()].map(({ page, ...u }) => u);
const zPush = async (mn, ev, u) => { for (const pg of pages) { if (pg.isClosed()) continue; await pg.evaluate(([mn, L, ev, u]) => { if (window.__zMn !== mn) return; window.__zList = L; (window.__zOn[ev] || []).forEach((f) => { try { f(u); } catch (e) { /* bỏ qua */ } }); }, [mn, zList(mn), ev, u]).catch(() => {}); } };
const zDrop = async (page) => { for (const mn of Object.keys(MEET)) for (const [id, u] of MEET[mn]) if (u.page === page) { MEET[mn].delete(id); await zPush(mn, 'user-removed', { userId: id }); } };
const STUB = `window.ZoomMtgEmbedded = { destroyClient() {}, createClient() { let root, me = 0; window.__zOn = window.__zOn || {}; return {
  init(o) { root = o.zoomAppRoot; root.innerHTML = '<div class="zstub" style="width:640px;height:360px;background:#111;color:#bbb;display:grid;place-items:center">Zoom giả lập<video style="width:120px;height:68px;background:#444"></video></div>'; return Promise.resolve(); },
  join(o) { return window.__zJoin(String(o.meetingNumber), o.userName, !!o.zak).then((id) => { me = id; window.__zMn = String(o.meetingNumber); }); },
  on(ev, f) { (window.__zOn[ev] = window.__zOn[ev] || []).push(f); }, off() {},
  getCurrentUser() { return { userId: me, isHost: true }; }, getAttendeeslist() { return (window.__zList || []).slice(); },
  mute() { return Promise.resolve(); }, muteAll() { return Promise.resolve(); }, admit(id) { return window.__zAdmit(id); }, expel(id) { return window.__zExpel(id); },
  setViewType() { return Promise.reject(new Error('multi')); }, addPin() { return Promise.resolve(); }, getPinList() { return []; }, updateVideoOptions() {},
  leaveMeeting() { return window.__zLeave(); } }; } };`;

/* ---------- Kiểm ---------- */
const res = []; let fails = 0;
const check = (ok, name, info) => { res.push({ ok, name, info }); if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ·  ' + info : '')); };
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const until = async (fn, ms = 15000, step = 500) => { const t0 = Date.now(); let v; while (Date.now() - t0 < ms) { v = await fn().catch(() => null); if (v) return v; await sleep(step); } return v; };
const mm = (s) => { const m = String(s || '').match(/(-?\d+):(\d\d)/); return m ? (+m[1]) * 60 + (m[1].startsWith('-') ? -1 : 1) * +m[2] : null; };

(async () => {
  post({ action: 'mentor_teamset', key: KEY, team: JSON.stringify([{ id: 'm1', name: 'Thầy Danh', on: true, open: true, rooms: [], shifts: [] }]), codes: JSON.stringify({ m1: 'MT-DANH-TEST-0001' }) });
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const errs = [];
  const mkCtx = async (vp, tag) => {
    const c = await b.newContext({ viewport: vp, permissions: ['microphone', 'camera'] });
    await c.route(/script\.google\.com|googleusercontent/, serve);
    await c.route(/source\.zoom\.us/, (r) => r.fulfill({ status: 200, contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body: /zoom-meeting-embedded/.test(r.request().url()) ? STUB : '' }));
    await c.exposeBinding('__zJoin', async ({ page }, mn, name, host) => { const id = ++uidN; (MEET[mn] = MEET[mn] || new Map()).set(id, { userId: id, userName: name, isHost: host, bHold: false, page }); await zPush(mn, 'user-added', { userId: id, userName: name }); return id; });
    await c.exposeBinding('__zLeave', async ({ page }) => { await zDrop(page); });
    await c.exposeBinding('__zAdmit', async () => {});
    await c.exposeBinding('__zExpel', async (src, id) => { for (const mn of Object.keys(MEET)) { const u = MEET[mn].get(id); if (u) { MEET[mn].delete(id); await zPush(mn, 'user-removed', { userId: id }); } } });
    await c.addInitScript(() => { try { ['itts-tour-off', 'itts-admin-tour-off'].forEach((k) => localStorage.setItem(k, '1')); localStorage.setItem('itts-admtour-state', JSON.stringify({ done: 1, off: 1 })); } catch (e) { /* bỏ qua */ } });
    c.on('page', (pg) => { pages.add(pg); pg.on('close', () => { zDrop(pg); pages.delete(pg); }); pg.on('framenavigated', (f) => { if (f === pg.mainFrame()) zDrop(pg); }); /* F5 = rời Zoom như thật */ pg.on('pageerror', (e) => errs.push(tag + ': ' + e.message)); });
    return c;
  };
  const shot = async (pg, n) => { if (SHOT) { fs.mkdirSync(SHOT, { recursive: true }); await pg.screenshot({ path: path.join(SHOT, n + '.png') }).catch(() => {}); } };
  /* Đọc trạng thái hai bên */
  const M = async (p) => p.evaluate(() => { const q = (s) => document.querySelector(s); const row = q('.mqs-trow.live');
    return { bar: (q('.mqc-bar .mqs-clock') || {}).innerText || '', cls: (q('.mqc-bar .mqs-clock') || {}).className || '', clock: ((q('.mqc-bar .mqs-clock b') || {}).innerText || ''), gone: (q('.mqs-gone') || {}).innerText || '', goneWait: !!q('.mqs-gone.wait'),
      row: row ? row.innerText.replace(/\n/g, ' / ') : '', dot: row ? (row.querySelector('.mp-av') || {}).className || '' : '', cards: [...document.querySelectorAll('.toast')].map((e) => e.innerText.replace(/\n/g, ' / ')),
      lobby: !!q('[data-a="mqgo"]'), live: !!q('.mqc-bar'), z: !!q('.mqh-zhost .zstub, #mq-zslot .zstub') }; });
  const S = async (p) => p.evaluate(() => { const q = (s) => document.querySelector(s); const t = q('[data-mq-turn]') || q('.mq-myin');
    return { card: ((q('.mq-myin') || q('.mq-mywait') || q('.mq-alert') || {}).innerText || '').replace(/\n/g, ' / '), turn: t ? t.innerText.replace(/\n/g, ' ') : '', inZoom: !!q('.mq-zhost .zstub, .zstub'),
      wait: !!q('.mq-mywait'), alert: !!q('.mq-alert'), dlg: ((q('.dlg') || {}).innerText || '').replace(/\n/g, ' / ') }; });
  const zoomHas = (re) => Object.values(MEET).some((m) => [...m.values()].some((u) => re.test(u.userName)));

  /* 1. Mentor vào trực + mở phòng Mentor */
  const mc = await mkCtx({ width: 1440, height: 900 }, 'Mentor'); const P = await mc.newPage();
  await P.goto(ORIGIN + 'mentor.html'); await P.waitForSelector('.mp-ob:not([disabled])', { timeout: 20000 }); await P.click('.mp-ob:not([disabled]) >> nth=0');
  await until(async () => (await P.$('[data-a="mqgo"]')) || (await P.$('.mqc-bar')), 15000);
  if (await P.$('[data-a="mqgo"]')) await P.click('[data-a="mqgo"]');
  const m1 = await until(async () => { const z = await P.$('[data-a="mqzopen"]:not([disabled])'); if (z) await z.click().catch(() => {}); const s = await M(P); return s.live ? s : null; }, 25000, 1000);
  check(!!m1, 'Mentor vào trực: thanh lượt "Chưa có ai"', m1 ? m1.bar.replace(/\n/g, ' ') : JSON.stringify(await M(P)));
  await shot(P, '01-mentor-vao-truc');
  if (process.env.DBG) { const st = post({ action: 'mentor_admin', key: KEY }); console.log('DBG state', JSON.stringify(st).slice(0, 1500)); console.log('DBG page', await P.evaluate(() => JSON.stringify({ hb: App.mq && App.mq.hb && App.mq.hb(), html: (document.querySelector('.mqc-bar') || {}).outerHTML, zh: (document.querySelector('.mqh-zhost, #mq-zslot') || {}).outerHTML, btns: [...document.querySelectorAll('[data-a]')].map((e) => e.dataset.a).join(',') })).catch((e) => e.message)); }

  /* 2. Học viên xếp hàng → được gọi */
  const lc = await mkCtx({ width: 1280, height: 800 }, 'Hoc vien'); let L = await lc.newPage();
  await L.goto(ORIGIN + 'index.html#/hoi-mentor'); await sleep(3000);
  const jb = await until(() => L.$('[data-mqwant], [data-mqa="join"]'), 10000); if (jb) await jb.click(); await sleep(2500);
  const q2 = await L.$('[data-mqgo], .dlg [data-ok]'); if (q2 && !(await L.$('.mq-mywait'))) { await q2.click().catch(() => {}); await sleep(2000); }
  const call = await until(async () => { const s = await S(L); return s.alert ? s : null; }, 20000);
  check(!!call, 'Học viên xếp hàng và được gọi (lần 1/2)', call ? call.card.slice(0, 80) : JSON.stringify(await S(L)));
  const mc2 = await M(P); check(/Đang gọi|đang vào phòng/.test(mc2.bar), 'Mentor: thanh lượt báo đang gọi', mc2.bar.replace(/\n/g, ' '));
  { const a = await M(P); check(a.z, 'Có người chờ: phòng Mentor (Zoom) tự mở', ''); }
  await shot(L, '02-hoc-vien-duoc-goi'); await shot(P, '02-mentor-dang-goi');

  /* 3. Học viên bấm Vào phòng → hai bên cùng "trong phòng", đồng hồ khớp */
  const go = await until(() => L.$('[data-mqal="go"]'), 8000); if (go) await go.click().catch(() => {});
  if (process.env.DBG) { await sleep(1500); console.log('DBG3', JSON.stringify(await S(L)), await L.evaluate(() => [...document.querySelectorAll('.dlg button, .mq-alert button')].map((b) => b.outerHTML.slice(0, 200)).join('\n'))); }
  const in3 = await until(async () => { const a = await M(P), s = await S(L); return /trong phòng/.test(a.bar) && !/pause/.test(a.cls) && /live/.test(a.dot) && s.inZoom ? [a, s] : null; }, 25000, 700);
  check(!!in3, 'Vào phòng: Mentor "trong phòng" + chấm xanh, học viên ở trong Zoom', in3 ? in3[0].bar.replace(/\n/g, ' ') + ' | ' + in3[1].turn : JSON.stringify([await M(P), await S(L)]));
  await sleep(6000); { const a = await M(P), s = await S(L), d = Math.abs((mm(a.clock) ?? 999) - (mm(s.turn) ?? -999)); check(d <= 3, 'Đồng hồ hai bên lệch ≤ 3 giây khi cùng trong phòng', `Mentor ${a.clock} · học viên ${s.turn}`); }
  await shot(P, '03-mentor-trong-phong');
  if (process.env.STOP === '3') { await b.close(); process.exit(0); } await shot(L, '03-hoc-vien-trong-phong');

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

  /* 9. Kết thúc ca → F5: không tự vào trực lại */
  const end = await P.$('[data-a="mqlive"][data-on=""]'); if (end) await end.click(); await sleep(3000);
  { const a = await M(P); check(!a.live, 'Kết thúc ca: về màn chưa trực', ''); }
  await P.reload(); await sleep(6000);
  { const a = await M(P); check(!a.live, 'Kết thúc ca rồi F5: KHÔNG tự vào trực lại', a.live ? a.bar : ''); await shot(P, '09-mentor-ket-thuc-ca-f5'); }

  check(!errs.length, 'Không có lỗi JavaScript ở hai trang', errs.slice(0, 3).join(' | '));
  await b.close();
  console.log(`\n${res.length - fails}/${res.length} bước qua`);
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
