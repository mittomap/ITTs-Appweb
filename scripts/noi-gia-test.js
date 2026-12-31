/* Giá, giờ trực, thời hạn, số máy, số tài khoản: MỘT nguồn (admin app), mọi màn đọc theo (anh 31/12/2026: "nhớ tạo liên kết động, ko để chỗ nào bị lỗi thời", "cấu trúc và bố cục có thể thay đổi sau mỗi lần thiết kế").
   Cách kiểm không phụ thuộc bố cục: giả một bản xuất bản có mọi con số khác hẳn, mở MỌI màn của mọi vai (nhom-viec-test.js), đọc chữ thật, tìm số cũ. Còn số cũ là có chỗ gõ tay.
   Kèm trợ lý bé và hợp đồng. Bên web: scripts/kiem-tra-noi-gia.js. Chạy: python3 scripts/may-chu.py & node scripts/noi-gia-test.js (~1 phút); smoke-test tự gọi.
   Chữ cố ý để cứng thì đọc CO_Y ở dưới, thêm phải ghi lý do. */
const { chromium } = require('./chu-thuong.js').hienThu(), fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const O = (process.env.BASE || 'http://localhost:8765/index.html').replace(/index\.html.*$/, ''), T0 = fs.mkdtempSync(path.join(os.tmpdir(), 'noi-gia-')), FILE = path.join(T0, 'content.js'), GHI = path.join(T0, 'chu');
const tien = (n) => Number(n).toLocaleString('de-DE');
const CO_Y = [/nhóm cũ hơn 30 ngày/ /* cách chia nhóm Lịch sử ở Cổng Mentor, không phải thời hạn bán */, /ví dụ/i /* số minh họa cách gõ trong admin */, /Khóa lẻ \d+ tháng/ /* gói cũ trước 28/12/2026, admin › Gói app giữ để tra */, /Thói quen học|có học trong 7 ngày/ /* cửa sổ 7 ngày của biểu đồ, không phải hạn đổi gói */];
(async () => {
  let sai = 0; const loi = (t) => { sai++; console.log('LỖI ' + t); }, b = await chromium.launch(), c0 = await b.newContext(), p = await c0.newPage();
  await p.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort()); await p.goto(O + 'index.html'); await p.waitForFunction(() => window.App && App.TUTOR && App.contentStamp);
  const R = await p.evaluate(() => { const A = App, cu = { gia: [], so: [], chu: [] }, J = (x) => JSON.parse(JSON.stringify(x)), le = (n) => { if (!(n > 0)) return n; cu.gia.push(n); return n + 7300; };
    const G = J(A.GOAL), U = J(A.MENTOR_UNITS), T = J(A.TUTOR), P = J(A.PAYMENT), M = J(A.MENTOR_ROOM), C = J(A.CONTACT), MD = J(A.MODULES), V = A.hanV(A.TUTOR, A.PAYMENT);
    const D = { GOAL: G, MENTOR_UNITS: U, TUTOR: T, PAYMENT: P, MENTOR_ROOM: M, CONTACT: C, MODULES: MD }; MD.vocab.gia = 98700; MD.dict.gia = 87600;
    const g = G.G || G; Object.keys(g.mTable).forEach((e) => { g.mTable[e] = g.mTable[e].map(le); }); Object.keys(g.mPrice).forEach((e) => { g.mPrice[e] = le(g.mPrice[e]); });
    ['day', 'month'].forEach((k) => { U[k].table = U[k].table.map(le); U[k].price = le(U[k].price); }); T.gia = T.gia.map((r) => Object.assign({}, r, { mentor: le(r.mentor), gv: le(r.gv) }));
    cu.so = [M.slots[0].from, M.slots[0].to, P.accountNo, C.hotline, C.zalo, C.hotline.replace(/\D/g, ''), C.zalo.replace(/\D/g, '')];
    /* Thời hạn: số trần dễ trùng chữ khác nên soi cả cụm */
    cu.chu = [`${V.doiGio} giờ`, `${V.luuNgay} ngày`, `trong ${V.doiNgay} ngày`, `quá ${V.doiBai} bài`, `trong ${V.hoanNgay} ngày`, `từ ${V.hoanThang} tháng`, `Dùng trong ${V.hanBuoi} tháng`, `buổi ${V.phutBuoi} phút`, `tối đa ${M.turnMins || 10} phút`];
    M.slots = [{ name: 'Ca tối', from: '19:15', to: '21:45', on: true }]; P.accountNo = '123123123'; C.hotline = '0900 111 222'; C.zalo = '0900 333 444'; M.validMonths = 8; M.turnMins = 13;
    Object.assign(T, { mins: 55, max: 23, han: 9, doi: 47 }); Object.assign(P, { hoanThang: 4, hoanNgay: 5, doiNgay: 11, doiBai: 6, luuNgay: 41 }); D._mv = {}; Object.keys(D).forEach((k) => { if (k !== '_mv') D._mv[k] = A.contentStamp(k); });
    return { cu, D }; });
  fs.writeFileSync(FILE, `window.ITTS_CONTENT_ID = 99;\nwindow.ITTS_CONTENT = ${JSON.stringify(R.D)};\n`); await c0.close();
  /* 1. Mọi màn mọi vai */
  spawnSync(process.execPath, [path.join(__dirname, 'nhom-viec-test.js')], { env: Object.assign({}, process.env, { DOI_GIA: FILE, GHI }), encoding: 'utf8' });
  const gia = [...new Set(R.cu.gia)].map(tien), SOT = new Map(); let moi = 0, man = 0; const F = fs.existsSync(GHI) ? fs.readdirSync(GHI) : [];
  const la = { hs: gia.concat(R.cu.so, R.cu.chu) };
  const quet = (ai, h, t) => { if (/156\.300|19:15|9 tháng, dời|47 giờ/.test(t)) moi++;
    la.hs.forEach((x) => { for (let i = t.indexOf(x); i >= 0; i = t.indexOf(x, i + 1)) { if (/[\d.]/.test(t[i - 1] || '') || /^(\.\d|\d)/.test(t.slice(i + x.length, i + x.length + 2))) continue; const d = t.slice(Math.max(0, i - 60), i + x.length + 30).replace(/\s+/g, ' '); if (CO_Y.some((r) => r.test(d))) continue; const k = `${x}: …${d}…`; if (!SOT.has(k)) SOT.set(k, []); SOT.get(k).push(`${ai} ${h}`); break; } }); };
  F.forEach((f) => fs.readFileSync(path.join(GHI, f), 'utf8').split('\n##### ').slice(1).forEach((s) => { man++; const i = s.indexOf('\n'); quet(f.replace('.txt', ''), s.slice(0, i), s.slice(i)); }));
  if (F.length < 10 || man < 100) loi(`chỉ đọc được ${man} màn ở ${F.length} vai`); if (moi < 5) loi(`giá mới chỉ hiện ở ${moi} màn: app không nhận bản xuất bản`);
  /* 2. Trợ lý bé, hợp đồng, câu tin nhắn gửi tư vấn viên: chữ sinh lúc bấm nên hỏi thẳng */
  const c = await b.newContext(), q = await c.newPage(); await q.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) => r.abort()); await q.route(/content-data\.js/, (r) => r.fulfill({ contentType: 'application/javascript', path: FILE }));
  await q.goto(O + 'dev.html'); await q.waitForFunction(() => window.App && App.assistReply && App.TUTOR);
  const be = await q.evaluate(() => ['học phí bao nhiêu', 'giá gói 3 tháng', 'giá mentor theo tháng', 'mentor theo ngày bao nhiêu tiền', 'giáo viên 1-1 giá bao nhiêu', 'mentor 1-1 bao nhiêu một buổi', 'dời lịch buổi học', 'bảo lưu được không', 'hoàn tiền thế nào', 'đổi gói được không', 'mentor trực giờ nào', 'mỗi lượt gặp mentor bao lâu', 'số hotline', 'zalo trung tâm', 'chuyển khoản số tài khoản nào', 'gói mentor dùng trong bao lâu'].map((x) => [x, JSON.stringify(App.assistReply(x)).replace(/<[^>]+>/g, ' ')]).concat((App.ASSIST.faq || []).map((f) => ['câu soạn sẵn ' + f.id, JSON.stringify(App.uiTx ? App.uiTx(f.a) : f.a)])));
  be.forEach(([h, t]) => { man++; quet('trợ lý bé', h, t); }); if (!be.some(([, t]) => /156\.300|156k/.test(t))) loi('trợ lý bé không đọc giá mới');
  /* 3. Màn chọn lúc vào bản học thử (anh 31/12/2026: "phải có liên kết, phù hợp với chính sách bán và giá bán mới nhất"): gói app, Mentor, module, buổi 1-1 theo Bảng giá */
  await q.goto('about:blank'); await q.goto(O + 'dev.html?khach=1&thu=1#/hoc-thu'); await q.waitForSelector('.try-bar [data-thuchon]'); await q.click('.try-bar [data-thuchon]'); await q.waitForSelector('.dlg-do'); man++;
  const mc = await q.evaluate(() => ({ t: document.querySelector('.dlg-do').innerText.replace(/\u00a0/g, ' '), can: [App.goalMonthPrice(App.GOAL, 1, 'VSTEP').price, App.MENTOR_UNITS.day.table[0], App.MENTOR_UNITS.month.table[0], App.MODULES.vocab.gia, App.MODULES.dict.gia].map((x) => App.money(x)) })); quet('khách', 'màn chọn học thử', mc.t); mc.can.forEach((x) => { if (!mc.t.includes(x)) loi('màn chọn học thử không có giá mới ' + x); });
  await b.close();
  for (const [k, ds] of SOT) loi(`còn số cũ ${k}\n      ${ds.length} màn: ${ds.slice(0, 4).join(' · ')}`);
  if (sai && process.env.GIU) console.log('Chữ từng màn: ' + GHI); else fs.rmSync(T0, { recursive: true, force: true });
  console.log(sai ? `noi-gia: ${sai} lỗi` : `noi-gia: đạt, đổi thử mọi giá, giờ trực, thời hạn, số máy, tài khoản thì ${man} màn, câu trả lời đều theo`); process.exit(sai ? 1 : 0);
})();
