/* Nhãn OLMS / Demo (src/js/nguon.js) và tên bài theo OLMS. Chạy: python3 scripts/may-chu.py & node scripts/nguon-test.js   (~15 giây; smoke-test.js tự gọi) */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), R = path.join(__dirname, '..');
const B = process.env.BASE || 'http://localhost:8765/index.html';
let fail = 0; const ok = (t, c, x) => { if (!c) fail++; console.log((c ? 'OK  ' : 'LỖI ') + t + (c || x == null ? '' : ': ' + JSON.stringify(x).slice(0, 300))); };
(async () => {
  /* Dữ liệu: bài mang nhãn OLMS phải đúng là bản công cụ kéo về; ai sửa tay sau đó thì phải chạy lại công cụ (hoặc bỏ bài khỏi data/nguon.js) */
  global.window = { App: {} }; const D = path.join(R, 'src/js/data/'), A = window.App, { hash } = require('./olms/cap-nhat.js'), GOC = require('./olms/tep.js').goc, moc = require('./olms/moc.json'), C = ['vstep-a2ft', 'vstep-b1ft', 'vstep-b2ft', 'aptis-a2ft', 'aptis-b1ft', 'aptis-b2ft'];
  C.forEach((c) => require(D + 'sessions-' + c + '.js')); require(D + 'nguon.js'); A.MOCKS = []; ['vstep', 'aptis'].forEach((k) => require(D + 'mock-olms-' + k + '.js'));
  C.forEach((c) => GOC(c === 'vstep-b1ft' ? A.VSTEP_SESSIONS : A.COURSE_SESSIONS[c])); /* ảnh, file nghe đã nén trong app: so bằng địa chỉ OLMS */
  const S = { ...A.COURSE_SESSIONS, 'vstep-b1ft': A.VSTEP_SESSIONS }, sai = [];
  C.forEach((c) => (A.NGUON.bai[c] || []).forEach((no) => { const s = S[c].find((x) => x.no === no), ids = moc.buoi[c + '/' + no] || [], G = s ? s.parts.filter((p) => !p.them) : [] /* phần Luyện thêm tự soạn, không so với OLMS */; if (!s || s.src !== 'olms' || ids.length !== G.length || G.some((p, i) => hash(p) !== (moc.bai[ids[i]] || {}).out)) sai.push(c + '/' + no); }));
  ok('bài có nhãn OLMS không bị sửa tay sau lần so cuối', !sai.length, sai);
  ok('đề thi thử OLMS đủ 50 mỗi kỳ thi, mã không trùng', ['VSTEP', 'APTIS'].every((e) => A.MOCKS.filter((t) => t.exam === e || (e === 'VSTEP' && !t.exam)).length >= 50) && new Set(A.MOCKS.map((t) => t.id)).size === A.MOCKS.length);
  const cho = (c, no) => { const s = S[c].find((x) => x.no === no); return s.src !== 'olms' && (A.NGUON.bai[c] || []).includes(no); };
  ok('bài tự soạn không mang nhãn OLMS', !C.some((c) => S[c].some((s) => cho(c, s.no))));
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1366, height: 900 } }), p = await c.newPage(); await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort());
  const dem = async (h, nhan) => { await p.goto(B); await p.evaluate((n) => { sessionStorage.setItem('itts-login', 'demo'); localStorage.setItem('itts-tour-off', '1'); if (n) localStorage.setItem('itts-nhan', '1'); else localStorage.removeItem('itts-nhan'); }, nhan); await p.goto('about:blank'); await p.goto(B + h); await p.waitForTimeout(1500); return p.evaluate(() => [...document.querySelectorAll('.ng-tag')].map((e) => e.textContent)); };
  ok('ảnh tự chụp không có nhãn', !(await dem('#/khoa-hoc/vstep-b2ft')).length);
  let L = await dem('#/khoa-hoc/vstep-b2ft', 1); ok('chặng toàn bài OLMS (30 bài, đã bỏ Bài 31–36 tự soạn 29/12/2026): chỉ nhãn OLMS, không còn nhãn Demo', L.length > 0 && /^OLMS/.test(L[L.length - 1]) && await p.evaluate(() => { const x = App.nguonChang(App.findCourse('vstep-b2ft')); return /OLMS/.test(x) && !/Demo/.test(x); }), L); /* hai tốc độ kia của chặng là bài tự soạn nên có nhãn Demo ở ô của chúng */
  const h = await p.evaluate(() => { const A = App, c = A.findCourse('vstep-b2ft'), r = []; A.RULES.nguonOn = false; r.push(A.nguonChang(c)); A.RULES.nguonOn = true; A.RULES.selling = true; r.push(A.nguonChang(c)); A.RULES.selling = false; return r; }); ok('tắt công tắc hoặc bán thật: không còn nhãn', h.join('') === '', h);
  const lechTen = await p.evaluate(() => { const A = App, r = []; Object.entries(A.NGUON.ten).forEach(([c, t]) => (A.SYLLABUS[c] || []).forEach((x) => { if (t[x[0]] && x[1] !== t[x[0]]) r.push(c + ' ' + x[0]); }));
    ['vstep-a2ft', 'vstep-b2ft', 'aptis-a2'].forEach((c) => A.sessionsOf(c).forEach((s) => { const x = A.SYLLABUS[c].find((y) => y[0] === s.no); if (!x || x[1] !== s.title) r.push(c + ' bài ' + s.no); })); return r; });
  ok('tên bài trong hộp chương trình (A.SYLLABUS) trùng tên bài học', !lechTen.length, lechTen);
  /* Sửa một bài trong admin (bản nháp, bản xuất bản) thì bài đó về Demo, bài khác giữ nguyên */
  await p.evaluate(() => { const A = App, L = JSON.parse(JSON.stringify(A.sessionsOf('vstep-b2ft'))); L[0].title = 'Tên sửa tay'; localStorage.setItem('itts-admin-draft', JSON.stringify(A.draftPack({ COURSE_SESSIONS: { 'vstep-b2ft': L } }))); });
  await dem('#/khoa-hoc/vstep-b2ft', 1); const t = await p.evaluate(() => { const r = [App.sessionsOf('vstep-b2ft')[0].title, App.laOlms('vstep-b2ft', 1), App.laOlms('vstep-b2ft', 2)]; localStorage.removeItem('itts-admin-draft'); return r; });
  ok('bài sửa tay trong admin về Demo, bài khác vẫn OLMS', t[0] === 'Tên sửa tay' && t[1] === false && t[2] === true, t);
  /* Nháp cất trước 29/12/2026 còn ghi mã vstep-b2 và Bài 31–36: mở ra phải vào đúng tốc độ Nhanh, không dựng lại bài đã bỏ */
  await p.evaluate(() => { const A = App, L = JSON.parse(JSON.stringify(A.sessionsOf('vstep-b2ft'))); L[1].title = 'Sửa ở nháp cũ'; L.push(Object.assign({}, L[29], { id: 'vb2-31', no: 31 })); localStorage.setItem('itts-admin-draft', JSON.stringify({ COURSE_SESSIONS: { 'vstep-b2': L } })); });
  await dem('#/khoa-hoc/vstep-b2ft', 1); const cu = await p.evaluate(() => { const A = App, r = [A.sessionsOf('vstep-b2ft').length, A.sessionsOf('vstep-b2ft')[1].title, A.sessionsOf('vstep-b2').length]; localStorage.removeItem('itts-admin-draft'); return r; });
  ok('nháp cũ ghi mã vstep-b2: vào tốc độ Nhanh, còn 30 bài; Bình thường thêm sau vẫn đủ 36 bài', cu.join() === '30,Sửa ở nháp cũ,36', cu);
  L = await dem('#/thi-thu/kho-de-vstep', 1); ok('đề thi thử VSTEP lấy từ OLMS: nhãn OLMS', L.length && L.every((x) => x === 'OLMS'), L.slice(0, 5));
  L = await dem('#/luyen-tap/kho-de-aptis', 1); ok('đề luyện APTIS tách từ đề OLMS: nhãn OLMS', L.length && L.every((x) => x === 'OLMS'), L.slice(0, 5));
  L = await dem('#/thi-thu/kho-de-toeic', 1); ok('đề TOEIC tự soạn: nhãn Demo', L.length && L.every((x) => x === 'Demo'), L.slice(0, 5));
  await b.close(); console.log(fail ? fail + ' lỗi' : 'all passed'); process.exit(fail ? 1 : 0);
})();
