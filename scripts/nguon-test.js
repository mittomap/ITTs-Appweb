/* Danh sách bài giống OLMS (src/js/data/nguon.js), tên bài theo OLMS; app không còn nhãn OLMS, Demo (Team academic 30/12/2026: khóa đã nhập đủ bài). Chạy: python3 scripts/may-chu.py & node scripts/nguon-test.js   (~15 giây; smoke-test.js tự gọi) */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), R = path.join(__dirname, '..');
const B = process.env.BASE || 'http://localhost:8765/index.html';
let fail = 0; const ok = (t, c, x) => { if (!c) fail++; console.log((c ? 'OK  ' : 'LỖI ') + t + (c || x == null ? '' : ': ' + JSON.stringify(x).slice(0, 300))); };
(async () => {
  /* Dữ liệu: bài ghi là giống OLMS phải đúng là bản công cụ kéo về; ai sửa tay sau đó thì phải chạy lại công cụ (hoặc bỏ bài khỏi data/nguon.js) */
  global.window = { App: {} }; const D = path.join(R, 'src/js/data/'), A = window.App, { hash } = require('./olms/cap-nhat.js'), GOC = require('./olms/tep.js').goc, moc = require('./olms/moc.json'), C = ['vstep-a2ft', 'vstep-b1ft', 'vstep-b2ft', 'aptis-a2ft', 'aptis-b1ft', 'aptis-b2ft'];
  C.forEach((c) => require(D + 'sessions-' + c + '.js')); require(D + 'nguon.js'); A.MOCKS = []; ['vstep', 'aptis'].forEach((k) => require(D + 'mock-olms-' + k + '.js'));
  C.forEach((c) => GOC(c === 'vstep-b1ft' ? A.VSTEP_SESSIONS : A.COURSE_SESSIONS[c])); /* ảnh, file nghe đã nén trong app: so bằng địa chỉ OLMS */
  const S = { ...A.COURSE_SESSIONS, 'vstep-b1ft': A.VSTEP_SESSIONS }, sai = [];
  C.forEach((c) => (A.NGUON.bai[c] || []).forEach((no) => { const s = S[c].find((x) => x.no === no), ids = moc.buoi[c + '/' + no] || [], G = s ? s.parts.filter((p) => !p.them) : [] /* phần Luyện thêm tự soạn, không so với OLMS */; if (!s || s.src !== 'olms' || ids.length !== G.length || G.some((p, i) => hash(p) !== (moc.bai[ids[i]] || {}).out)) sai.push(c + '/' + no); }));
  ok('bài ghi là giống OLMS không bị sửa tay sau lần so cuối', !sai.length, sai);
  ok('đề thi thử OLMS đủ 50 mỗi kỳ thi, mã không trùng', ['VSTEP', 'APTIS'].every((e) => A.MOCKS.filter((t) => t.exam === e || (e === 'VSTEP' && !t.exam)).length >= 50) && new Set(A.MOCKS.map((t) => t.id)).size === A.MOCKS.length);
  const cho = (c, no) => { const s = S[c].find((x) => x.no === no); return s.src !== 'olms' && (A.NGUON.bai[c] || []).includes(no); };
  ok('bài tự soạn không nằm trong danh sách giống OLMS', !C.some((c) => S[c].some((s) => cho(c, s.no))));
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 1366, height: 900 } }), p = await c.newPage(); await p.route(/script\.google\.com|youtube|ytimg/, (r) => r.abort());
  const dem = async (h) => { await p.goto(B); await p.evaluate(() => { sessionStorage.setItem('itts-login', 'demo'); localStorage.setItem('itts-tour-off', '1'); }); await p.goto('about:blank'); await p.goto(B + h); await p.waitForTimeout(1500);
    return p.evaluate(() => [...document.querySelectorAll('.tag')].map((e) => e.textContent.trim()).filter((t) => /^(OLMS|Demo)\b/i.test(t))); };
  for (const h of ['#/khoa-hoc/vstep-a2ct', '#/khoa-hoc/vstep-b2ft', '#/khoa-hoc/aptis-b1', '#/khoa-hoc/vstep-b1ft/buoi-1', '#/thi-thu/kho-de-vstep', '#/luyen-tap/kho-de-aptis', '#/module/tu-vung', '#/module/nghe-chep']) { const L = await dem(h); ok(h + ': không còn nhãn OLMS, Demo', !L.length && (await p.locator('#view').innerText()).length > 100, L); }
  const lechTen = await p.evaluate(() => { const A = App, r = []; Object.entries(A.NGUON.ten).forEach(([c, t]) => (A.SYLLABUS[c] || []).forEach((x) => { if (t[x[0]] && x[1] !== t[x[0]]) r.push(c + ' ' + x[0]); }));
    ['vstep-a2ft', 'vstep-b2ft', 'aptis-a2'].forEach((c) => A.sessionsOf(c).forEach((s) => { const x = A.SYLLABUS[c].find((y) => y[0] === s.no); if (!x || x[1] !== s.title) r.push(c + ' bài ' + s.no); })); return r; });
  ok('tên bài trong hộp chương trình (A.SYLLABUS) trùng tên bài học', !lechTen.length, lechTen);
  /* Nháp cất trước 29/12/2026 còn ghi mã vstep-b2 và Bài 31–36: mở ra phải vào đúng tốc độ Nhanh, không dựng lại bài đã bỏ */
  await p.evaluate(() => { const A = App, L = JSON.parse(JSON.stringify(A.sessionsOf('vstep-b2ft'))); L[1].title = 'Sửa ở nháp cũ'; L.push(Object.assign({}, L[29], { id: 'vb2-31', no: 31 })); localStorage.setItem('itts-admin-draft', JSON.stringify({ COURSE_SESSIONS: { 'vstep-b2': L } })); });
  await dem('#/khoa-hoc/vstep-b2ft'); const cu = await p.evaluate(() => { const A = App, r = [A.sessionsOf('vstep-b2ft').length, A.sessionsOf('vstep-b2ft')[1].title, A.sessionsOf('vstep-b2').length]; localStorage.removeItem('itts-admin-draft'); return r; });
  ok('nháp cũ ghi mã vstep-b2: vào tốc độ Nhanh, còn 30 bài; Bình thường thêm sau vẫn đủ 36 bài', cu.join() === '30,Sửa ở nháp cũ,36', cu);
  await b.close(); console.log(fail ? fail + ' lỗi' : 'all passed'); process.exit(fail ? 1 : 0);
})();
