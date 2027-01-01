/* Máy chủ giả dùng chung cho bộ kiểm giao diện: mọi file .gs THẬT (mentor, afi, bai, order, hoi, tk, thi) chạy trong Node (vm, giả Sheet), không gọi máy chủ thật.
   const may = require('./may-chu-gia')(); may.post({ action: 'mentor_me', key: 'mentor-12345' }); await may.noi(context) (chặn script.google.com của mọi trang trong context rồi trả lời thay). */
const fs = require('fs'), vm = require('vm'), crypto = require('crypto'), path = require('path');
module.exports = (them = {}) => {
  const may = {}; /* goiMang(url, tuỳ chọn): bài kiểm đặt để trả lời thay Zoom (zoom-cau-hinh-test.js) */
  let khoa = true; /* may.moKhoa(false): khóa ghi đang có người giữ (mentor-noi-test.js) */
  const KEY = 'test-key-123', props = Object.assign({ MENTOR_KEY: KEY, AFI_O_DAY: '1' /* app đang giữ mã tài trợ */, ZOOM_SDK_KEY: 'gia', ZOOM_SDK_SECRET: 'gia', ROOM_p1: '81234567890|pw1', ROOM_p2: '81234567891|pw2', /* hai phòng đã nối Zoom; thử phòng chưa nối: truyền { ROOM_p1: '', ROOM_p2: '' } */ MENTOR_CFG: JSON.stringify({ slots: [{ name: 'Cả ngày', from: '00:00', to: '23:59' }], days: [] }) }, them), cache = {}, sheets = {};
  const mkSheet = () => { const rows = []; return { rows, appendRow: (r) => rows.push(r.slice()), setFrozenRows() {}, hideColumns() {}, getLastRow: () => rows.length, getLastColumn: () => Math.max(1, ...rows.map((r) => r.length)), getMaxRows: () => 5000, deleteRow: (i) => rows.splice(i - 1, 1),
    getRange(a, c, nr, nc) { if (typeof a === 'string') return { createTextFinder: (t) => ({ matchEntireCell: () => ({ findNext: () => { const i = rows.findIndex((r) => String(r[0]) === t); return i < 0 ? null : { getRow: () => i + 1 }; } }) }) };
      return { getValues: () => rows.slice(a - 1, a - 1 + nr).map((r) => r.slice(c - 1, c - 1 + nc)), setValues: (v) => v.forEach((r, i) => { rows[a - 1 + i] = r.slice(); }), clearContent() { rows.splice(a - 1, nr); } }; } }; };
  const vn = (d) => new Date(+d + 7 * 3600e3).toISOString();
  const byte = (b) => [...b].map((x) => (x > 127 ? x - 256 : x));
  const sb = { Date, PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, getProperties: () => Object.assign({}, props), setProperty: (k, v) => { props[k] = String(v); }, setProperties: (o) => { Object.keys(o).forEach((k) => { props[k] = String(o[k]); }); }, deleteProperty: (k) => { delete props[k]; } }) },
    CacheService: { getScriptCache: () => ({ get: (k) => cache[k] || null, put: (k, v) => { cache[k] = v; }, remove: (k) => { delete cache[k]; } }) },
    LockService: { getScriptLock: () => ({ tryLock: () => khoa, releaseLock() {} }) },
    SpreadsheetApp: { flush() {}, getActiveSpreadsheet: () => ({ getName: () => 'Test', getSheets: () => Object.keys(sheets).map((n) => Object.assign({ getName: () => n }, sheets[n])), getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet()) }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (s) => ({ s, setMimeType() { return this; } }) },
    Utilities: { Charset: { UTF_8: 1 }, DigestAlgorithm: { SHA_256: 1 }, sleep() {}, getUuid: () => crypto.randomUUID(),
      formatDate: (d, tz, f) => { const s = vn(d); if (f === 'u') return String(new Date(s).getUTCDay() || 7); return String(f).replace(/yyyy/g, s.slice(0, 4)).replace(/MM/g, s.slice(5, 7)).replace(/dd/g, s.slice(8, 10)).replace(/HH/g, s.slice(11, 13)).replace(/mm/g, s.slice(14, 16)).replace(/ss/g, s.slice(17, 19)); },
      base64Decode: (s) => byte(Buffer.from(s, 'base64')), newBlob: (b) => b, gzip: (b) => ({ getBytes: () => byte(require('zlib').gzipSync(Buffer.from(b))) }), ungzip: (b) => ({ getDataAsString: () => require('zlib').gunzipSync(Buffer.from(b.map((x) => x & 255))).toString() }),
      base64EncodeWebSafe: (s) => Buffer.from(s).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'), base64Encode: (s) => Buffer.from(s).toString('base64'),
      computeHmacSha256Signature: (v, k) => byte(crypto.createHmac('sha256', k).update(v).digest()), computeDigest: (a, v) => byte(crypto.createHash('sha256').update(v).digest()) },
    UrlFetchApp: { fetch(u, o) { if (may.goiMang) return may.goiMang(u, o || {}); throw new Error('không gọi mạng'); } } };
  vm.createContext(sb); ['mentor.gs', 'afi-luat.gs', 'afi.gs', 'bai.gs', 'order.gs', 'hoi.gs', 'tk.gs', 'ma.gs', 'nv.gs', 'thi.gs', 'chuyen.gs'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, 'apps-script', f), 'utf8'), sb));
  const gas = (p) => { try { const cam = require('./ten-cam.js')(p); if (cam) throw new Error('Google từ chối tên trường ' + cam); return sb.mentorRoute({ parameter: p }).s; } catch (e) { return JSON.stringify({ ok: false, error: String(e.message) }); } };
  /* Có sẵn một Mentor: token dùng thử mentor-12345 vào được cổng */
  gas({ action: 'mentor_teamset', key: KEY, team: JSON.stringify([{ id: 'm1', name: 'Mentor Thử', on: true, rooms: [], shifts: [] }]), codes: JSON.stringify({ m1: 'MT-THU-TEST-0001' }) });
  let cid = '';
  may.tt = require('./tai-tro-gia')(may); /* tạo, sửa mã tài trợ cho bài kiểm */
  return Object.assign(may, { datGoc: (u) => { sb.CHUYEN_GOC = u; } /* máy chủ thử (chuyen.gs) */, props, KEY, sheets, quen: (sdt) => sb.afiQuen(sdt), quenTam: () => Object.keys(cache).forEach((k) => delete cache[k]) /* như bộ nhớ tạm của Google hết hạn */, moKhoa: (v) => { khoa = v; }, datGio: (D) => { sb.Date = D; } /* dong-vai.js: dời ngày giờ của máy chủ */, cid: () => cid /* máy đang trực: để bộ kiểm báo hộ là Mentor đã ở trong Zoom */, post: (o) => { const q = {}; Object.keys(o).forEach((k) => { q[k] = typeof o[k] === 'object' ? JSON.stringify(o[k]) : String(o[k]); }); return JSON.parse(gas(q)); },
    noi: async (c, o) => { if (!o || o.tk !== false) await c.addInitScript(() => { window.ITTS_TK_THU = 1; }); /* cho js/dong-bo.js chạy với máy chủ giả */ return c.route(/script\.google\.com|googleusercontent/, (r) => { const q = r.request(), p = Object.fromEntries(new URLSearchParams(new URL(q.url()).search)); Object.assign(p, Object.fromEntries(new URLSearchParams(q.postData() || ''))); if (may.tt.tat && /^mentor_afi_/.test(p.action || '')) return r.abort().catch(() => {}); if (p.live && p.cid) cid = p.cid;
      r.fulfill({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: gas(p) }).catch(() => {}); }); } });
};
