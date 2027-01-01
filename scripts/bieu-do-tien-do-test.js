/* Biểu đồ đầu trang Tiến độ (next/man/hoc-vien/BieuDo.tsx, docs/10 mục 84): chấm, cột nằm đúng trị số trên trục; phần trăm cộng lại đủ 100;
   nhãn không đè trục, không đè nhau, không tràn thẻ; còn số mẫu thì có nhãn "Dữ liệu mẫu"; Core chỉ hiện khi chặng đang xem là APTIS; người chưa học gì không thấy số mẫu.
   Chạy: python3 scripts/may-chu.py & node scripts/bieu-do-tien-do-test.js   (~20 giây; ANH=/thư/mục để chụp từng ca; smoke-test.js tự gọi) */
const { chromium } = require('./chu-thuong.js');
const B = process.env.BASE || 'http://localhost:8765/index.html', ANH = process.env.ANH;
let fail = 0; const say = (ok, t, x) => { if (!ok) fail++; console.log((ok ? 'OK  ' : 'LỖI ') + t + (ok || x == null ? '' : ': ' + JSON.stringify(x).slice(0, 500))); };
const NGAY = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'], ngay = (L, m) => ({ mucTieu: m, ds: L.map((v, i) => [NGAY[i], v]) }), tuan = (L) => L.map((v, i) => ['Tuần ' + (i + 1), v]), kn = (L) => ['core', 'listening', 'reading', 'writing', 'speaking'].map((k, i) => [k, L[i]]);
/* pt: phần trăm viết sẵn; core: có Core không */
const CA = {
  mau: { pt: [33, 14, 53], core: 0 },
  'mới học': { D: { baiHoc: { xong: 0, dang: 1, chua: 35 }, phutNgay: ngay([0, 0, 0, 0, 0, 0, 8], 30), diemTuan: tuan([40]), kyNang: kn([null, 50, null, null, 70]) }, pt: [0, 3, 97], core: 0 },
  'học xong': { D: { baiHoc: { xong: 27, dang: 0, chua: 0 }, phutNgay: ngay([240, 180, 300, 95, 120, 415, 60], 90), diemTuan: tuan([100, 100, 100, 100, 100]), kyNang: kn([100, 100, 100, 100, 100]) }, pt: [100, 0, 0], core: 0 },
  'lên xuống mạnh': { D: { baiHoc: { xong: 1, dang: 1, chua: 1 }, phutNgay: ngay([44, 43, 46, 40, 5, 0, 38], 45), diemTuan: tuan([50, 60, 20, 95, 30, 88, 10, 70, 60, 75]), kyNang: kn([10, 100, 0, 95, 50]) }, pt: [34, 33, 33], core: 0 },
  'giảm dần, không đặt mục tiêu': { D: { baiHoc: { xong: 12, dang: 5, chua: 19 }, phutNgay: ngay([45, 30, 60, 25, 50, 75, 40], 0), diemTuan: tuan([82, 76, 75, 75, 60]), kyNang: kn([82, 75, 68, 60, 70]) }, pt: [33, 14, 53], core: 0 },
  'chỉ VSTEP': { L: ['vstep-b1'], pt: [33, 14, 53], core: 0 },
  'chỉ APTIS': { L: ['aptis-b1'], pt: [33, 14, 53], core: 1 },
};
const vaoKhoa = (W) => { localStorage.clear(); localStorage.setItem('itts-tour-off', '1'); sessionStorage.clear(); sessionStorage.setItem('itts-login', W ? 'u1' : 'demo'); if (!W) return;
  localStorage.setItem('itts-accounts', JSON.stringify([{ id: 'u1', name: 'Lan', phone: '0900000001', pw: 'x' }])); const items = W.L.map((cid) => ({ name: cid, cid, kind: 'Khóa học', at: Date.now() - 20 * 864e5, months: 6, price: 1, paid: 1 }));
  localStorage.setItem('itts-app-v1~uu1', JSON.stringify({ ownedCourses: W.L, tests: W.moi ? [] : [{ id: 'x', title: 'Đề', skill: 'reading', score10: 7, date: Date.now() }], profile: { name: 'Lan' }, account: { v2: 1, v3: 1, items } })); };
const doc = () => { const R = (e) => e.getBoundingClientRect(), o = [], $ = (q, r = document) => [...r.querySelectorAll(q)], D = App.tienDo.bieuDo(''), S = $('[data-bdtd]'); if (S.length !== 2) return { thieu: 1 };
  const cham = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
  $('.card', S[0]).concat($('.card', S[1])).forEach((c) => { const k = R(c); $('*', c).forEach((n) => { const q = R(n); if (q.width && (q.right > k.right + 1 || q.left < k.left - 1 || q.top < k.top - 1 || q.bottom > k.bottom + 1)) o.push('tràn thẻ: ' + n.textContent.slice(0, 20)); }); });
  /* trục: đọc hai mốc rồi đo chấm, cột bằng chính trục đang vẽ */
  const truc = (box) => { const M = $('[data-moc]', box).map((e) => [+e.dataset.moc, R(e).top]), a = M[0], b = M[M.length - 1]; return { cua: (y) => a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]), so: $('[data-moc] > span', box).map(R) }; };
  $('[data-ve]').forEach((box) => { const T = truc(box), g = (T.cua(0) - T.cua(100)) / 100, N = $('[data-nhan]', box).map(R);
    $('[data-tri]', box).forEach((e) => { const q = R(e), y = e.hasAttribute('data-cot') ? q.top : (q.top + q.bottom) / 2, v = T.cua(y); if (Math.abs(v - +e.dataset.tri) > Math.abs(g) * 1.6) o.push(`${box.dataset.ve}: ${e.dataset.tri} vẽ ở ${v.toFixed(1)}`); });
    N.forEach((n, i) => { if (T.so.some((s) => cham(n, s))) o.push(box.dataset.ve + ': nhãn đè số trục'); N.slice(i + 1).forEach((m) => { if (cham(n, m)) o.push(box.dataset.ve + ': hai nhãn đè nhau'); }); });
    const mt = box.querySelector('[data-muc]'); if (mt) $('[data-nhan]', box).forEach((e) => { const q = R(e), y = R(mt).top; if (!e.closest('[data-tri]') && y > q.top + 2 && y < q.bottom - 2) o.push('nhãn ' + e.textContent + ' đè vạch mục tiêu'); }); });
  /* màu nói xu hướng (anh 01/01/2027): cột đạt, chưa đạt; đoạn tăng, giảm, đi ngang; có chú thích, mỗi nghĩa một màu */
  const muc = D.phutNgay.mucTieu, cot = $('[data-cot]').map((e) => e.dataset.mau).join(), cotDung = D.phutNgay.ds.map((d) => (muc ? (d[1] >= muc ? 'dat' : 'chua') : 'khong')).join(); if (cot !== cotDung) o.push('màu cột: ' + cot);
  const W = D.diemTuan.slice(-8).map((d) => d[1]), huong = $('[data-doan]').map((e) => e.dataset.doan).join(), hDung = W.slice(1).map((v, i) => (Math.abs(v - W[i]) < 2 ? 'ngang' : v > W[i] ? 'len' : 'xuong')).join(); if (huong !== hDung) o.push('màu đoạn: ' + huong);
  const mau = {}; $('[data-cot]').forEach((e) => { mau[e.dataset.mau] = getComputedStyle(e).backgroundColor; }); $('[data-doan]').forEach((e) => { mau[e.dataset.doan] = getComputedStyle(e).stroke; }); if (mau.dat && mau.dat === mau.chua) o.push('đạt, chưa đạt cùng màu'); const mh = ['len', 'xuong', 'ngang'].map((k) => mau[k]).filter(Boolean); if (new Set(mh).size !== mh.length) o.push('hai hướng cùng màu');
  if ($('[data-chu-thich]').map((e) => e.children.length).join() !== [3, muc ? 2 : 0, W.length > 1 ? 3 : 0].filter(Boolean).join()) o.push('thiếu chú thích màu');
  const V = $('[data-vong] [data-phan]').map(R); V.forEach((n, i) => V.slice(i + 1).forEach((m) => { if (cham(n, m)) o.push('nhãn vòng tròn đè nhau'); }));
  return { loi: o, pt: document.querySelector('[data-vong]').getAttribute('aria-label').match(/\d+(?=%)/g).map(Number), core: !!$('[data-kn=core]').length, mau: S.every((s) => /Dữ liệu mẫu/.test(s.textContent)) === !!D.mau, ngang: document.documentElement.scrollWidth <= innerWidth, dau: !document.querySelector('#view .hz') && !document.querySelector('#view .mascot') /* anh bỏ thẻ chặng 31/12/2026 */ }; };
(async () => {
  const b = await chromium.launch();
  await Promise.all([[1440, 900], [1100, 800], [768, 1024], [390, 844], [360, 740]].map(async ([w, h]) => {
    const dt = w < 700, c = await b.newContext({ viewport: { width: w, height: h }, isMobile: dt, hasTouch: dt, reducedMotion: 'reduce' }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message)); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort()); await p.goto(B);
    const vao = async (W) => { await p.goto(B.replace(/[^/]*$/, 'version.json')); /* rời app rồi mới đổi tài khoản, không thì trang cũ ghi đè dữ liệu lúc đóng */ await p.evaluate(vaoKhoa, W); await p.goto(B + '#/tien-do'); await p.waitForFunction(() => window.App && document.querySelector('#view .hz-wait, #view .pg-sec')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); };
    let truoc = null;
    for (const [ten, C] of Object.entries(CA)) { const k = C.L ? ten : 'demo'; if (k !== truoc) await vao(C.L ? C : null); truoc = k; if (C.D) { await p.evaluate((D) => { App.tienDo.bieuDo = () => D; App.rerenderView(); }, C.D); await p.waitForTimeout(150); }
      const r = await p.evaluate(doc); say(!r.thieu && !r.loi.length && r.pt.join() === C.pt.join() && r.core === !!C.core && r.mau && r.ngang && r.dau, `${w}px ${ten}: đúng trị số, nhãn không đè, đủ 100%`, r); if (ANH) await p.screenshot({ path: `${ANH}/${ten.replace(/ /g, '-')}-${w}.png`, fullPage: true }); }
    /* người học cả hai kỳ thi: đổi chặng thì Core đổi theo */
    await vao({ L: ['vstep-b1', 'aptis-b1'] }); for (const k of ['VSTEP', 'APTIS', 'VSTEP']) { await p.selectOption('[data-bdtd=tong] .pg-csel select', k.toLowerCase() + '-b1', { force: true }); await p.waitForTimeout(250); const r = await p.evaluate(doc); say(r.core === (k === 'APTIS') && !r.loi.length, `${w}px học hai kỳ thi, chọn chặng ${k}: Core đúng`, r); }
    /* máy không tải được phông của app, phông thay thế to hơn (GitHub bắt 30/12/2026) */
    await p.addStyleTag({ content: '[data-ve] *{font-family:"DejaVu Sans"!important}' }); await p.waitForTimeout(100); await p.evaluate(() => App.rerenderView()); await p.waitForTimeout(250); { const r = await p.evaluate(doc); say(!r.loi.length, `${w}px phông thay thế to: nhãn không đè`, r); }
    await vao({ L: ['vstep-b1'], moi: 1 }); say(!(await p.locator('[data-bdtd]').count()), `${w}px chưa học gì: không thấy số mẫu`); say(await p.locator('#view .hz-wait .b-r').count() === 1 && !(await p.locator('#view .hz').count()), `${w}px chưa học gì: có nút Học Bài 1, không có thẻ chặng`); if (ANH) await p.screenshot({ path: `${ANH}/chua-hoc-${w}.png`, fullPage: true }); say(!errs.length, `${w}px không lỗi JS`, errs); await c.close();
  }));
  await b.close(); console.log(fail ? `\n${fail} lỗi` : '\nBiểu đồ Tiến độ: đạt'); process.exit(fail ? 1 : 0);
})();
