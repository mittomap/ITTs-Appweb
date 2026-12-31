/* Ca mẫu quyền dùng Mentor (30/12/2026), đáp án viết trước. Dùng chung cho quyen-mentor-test.js (mã .gs) và next/scripts/kiem-api.mjs (Postgres).
   CA: phép tính theo thời gian, ngày viết tay. luong(): đi như học viên, quản trị thật, qua yêu cầu gửi máy chủ */
const D = (s) => Date.parse(s + 'T05:00:00Z'); /* 12 giờ trưa VN */
/* [tên, gói [loại, số, ngày mua], số ngày đã dùng, ngày cộng bù, hôm nay, { left, unl }], ngày Mentor dùng trong 6 tháng */
exports.CA = [
  ['chưa mua gì', [], 0, 0, '2027-01-10', { left: 0, unl: false }],
  ['mua 5 ngày, dùng 2', [['d', 5, '2027-01-01']], 2, 0, '2027-01-10', { left: 3, unl: false }],
  ['dùng hết 5 ngày', [['d', 5, '2027-01-01']], 5, 0, '2027-01-10', { left: 0, unl: false }],
  ['đúng ngày cuối của 6 tháng', [['d', 5, '2027-01-01']], 0, 0, '2027-07-01', { left: 5, unl: false }],
  ['qua 6 tháng một ngày', [['d', 5, '2027-01-01']], 0, 0, '2027-07-02', { left: 0, unl: false }],
  ['mua 31/8, hạn rơi vào 28/2', [['d', 1, '2026-08-31']], 0, 0, '2027-02-28', { left: 1, unl: false }],
  ['mua 31/8, qua 28/2', [['d', 1, '2026-08-31']], 0, 0, '2027-03-01', { left: 0, unl: false }],
  ['lần mua cũ đã hết hạn, lần mới còn', [['d', 5, '2026-05-01'], ['d', 3, '2027-01-01']], 5, 0, '2027-01-10', { left: 3, unl: false }],
  ['ngày cộng bù trừ sau cùng', [['d', 2, '2027-01-01']], 2, 1, '2027-01-10', { left: 1, unl: false }],
  ['ngày cộng bù đã dùng', [['d', 2, '2027-01-01']], 3, 1, '2027-01-10', { left: 0, unl: false }],
  ['một tháng, ngày cuối', [['m', 1, '2027-01-31']], 0, 0, '2027-02-28', { left: 0, unl: true }],
  ['một tháng, đã hết', [['m', 1, '2027-01-31']], 0, 0, '2027-03-01', { left: 0, unl: false }],
  ['hai tuần', [['w', 2, '2027-01-01']], 0, 0, '2027-01-15', { left: 0, unl: true }],
  ['hai tuần, đã hết', [['w', 2, '2027-01-01']], 0, 0, '2027-01-16', { left: 0, unl: false }],
  ['mua nối tiếp khi tháng trước còn hạn', [['m', 1, '2027-01-01'], ['m', 1, '2027-01-20']], 0, 0, '2027-03-01', { left: 0, unl: true }],
  ['mua lại sau khi hết hạn: tính từ ngày mua lại', [['m', 1, '2027-01-01'], ['m', 1, '2027-03-10']], 0, 0, '2027-04-10', { left: 0, unl: true }],
  ['mua lại sau khi hết hạn, đã hết', [['m', 1, '2027-01-01'], ['m', 1, '2027-03-10']], 0, 0, '2027-04-11', { left: 0, unl: false }],
  ['có cả tháng lẫn ngày', [['m', 1, '2027-01-01'], ['d', 5, '2027-01-01']], 0, 0, '2027-01-10', { left: 5, unl: true }]
];
exports.goi = (L) => L.map(([t, n, at]) => ({ t, n, at: D(at) }));
exports.D = D;

/* goi(yêu cầu) → câu trả lời; KEY: mật khẩu quản trị; ok(đúng, tên, thêm) */
exports.luong = async (goi, KEY, ok) => {
  const cfg = (o) => ({ action: 'mentor_cfg', key: KEY, cfg: JSON.stringify(Object.assign({ slots: [{ from: '00:00', to: '23:59' }], days: [0, 1, 2, 3, 4, 5, 6], freeAsks: 1, validMonths: 6 }, o)) });
  const TRUC = { cid: 'mayquyenmentor', live: 'p1', zk: 'p1' }; /* máy Mentor đang mở phòng */ let n = 0; const pk = (c) => c.repeat(64);
  const nguoi = async (o = {}) => { const i = String(++n).padStart(2, '0'), T = { phone: '09111111' + i, pk: pk('a'), dev: 'mayquyen' + i, dv: '1' }, uid = 'hoc-vien-quyen-mentor-' + i;
    if (!o.khongTk) await goi({ action: 'mentor_tk_up', ...T, vao: '1', rev: 0, data: '{"k":{}}', name: 'HV ' + i });
    return { T, uid, i, gui: (act, x) => goi({ action: 'mentor_' + act, uid, name: 'HV ' + i, ...T, ...x }) }; };
  const xep = (h, x) => h.gui('join', { text: 'Câu hỏi của em', ...x }), roi = (h, r) => h.gui('leave', { id: r.id });
  /* Đặt đơn rồi quản trị xác nhận. mon: [mã món Mentor, tên] */
  const mua = async (h, [id, ten], o = {}) => { const ma = 'QM' + String(1000 + ++n), tok = 'tokquyenmentor' + 'x'.repeat(20), k = /^md/.test(id) ? 'mentorS' : 'mentorM';
    const it = [{ k: 'app', id: 'vstep:3', cid: 'vstep-b1', name: 'App 3 tháng', exam: 'VSTEP', months: 3, n: 1, price: 500000 }, { k, id, cid: '', name: ten, exam: '', months: 0, n: +id.split(':')[1], price: 100000 }];
    await goi({ action: 'mentor_ord_new', id: ma, tok, total: 600000, ref: ma, name: 'Người mua', phone: o.phone || h.T.phone, acc: o.acc === undefined ? h.T.phone : o.acc, what: o.what || it.map((x) => x.name).join(' + '), ...(o.cu ? {} : { items: JSON.stringify(it) }) });
    if (o.st !== 'wait') await goi({ action: 'mentor_ord_paid', key: KEY, id: ma, by: 'QT' });
    if (!o.st) await goi({ action: 'mentor_ord_get', id: ma, tok }); return { ma, tok }; };
  const vao = async (h, r) => { await goi({ action: 'mentor_callto', key: KEY, ...TRUC, id: r.id, room: 'p1' }); const ve = await h.gui('ticket', { id: r.id }), v = await h.gui('enter', { id: r.id }); return { ve, v }; };
  const xong = (r) => goi({ action: 'mentor_finish', key: KEY, id: r.id, room: 'p1' });

  await goi(cfg({})); await goi({ action: 'mentor_live', key: KEY, room: 'p1', on: '1', cid: 'mayquyenmentor' });
  /* Chưa bán thật: đội ngũ thử như cũ, không cần tài khoản */
  const thu = { uid: 'tai-khoan-mau-dung-thu-01' }; let r = await goi({ action: 'mentor_join', ...thu, name: 'Mẫu', text: 'Thử hàng chờ' }); ok(r.ok, 'chưa bán thật: tài khoản mẫu vẫn vào hàng chờ', r.error);
  await goi(cfg({ ban: 1 })); r = await goi({ action: 'mentor_admin', key: KEY }); ok(r.ban === 1, 'máy chủ báo đang kiểm gói', r.ban);
  await goi(cfg({ maxQueue: 0 })); r = await goi({ action: 'mentor_admin', key: KEY }); ok(r.ban === 1, 'admin bản cũ gửi cài đặt không có ban: vẫn đang kiểm', r.ban);
  const cho = (await goi({ action: 'mentor_state', ...thu })).state.list.find((x) => x.me); await goi({ action: 'mentor_callto', key: KEY, ...TRUC, id: cho.id, room: 'p1' });
  r = await goi({ action: 'mentor_ticket', ...thu, id: cho.id }); ok(!r.ok && !r.zoom, 'lượt xếp trước khi bật bán thật: không gói thì không có vé', r); r = await goi({ action: 'mentor_enter', ...thu, id: cho.id, session: '1' }); ok(!r.ok, 'và không vào phòng được', r.error);
  await goi({ action: 'mentor_leave', ...thu, id: cho.id });

  /* Mã giới thiệu lúc tạo tài khoản kèm 1 tháng Mentor (ma.gs): máy chủ mở quyền ngay, tới khi thu hồi */
  await goi({ action: 'mentor_tk_maghi', key: KEY, moi: 1, ma: 'KIEMMT', ten: 'Kiểm', on: 1, max: 2, het: '', kt: 'VSTEP', thang: 1, mm: 1, ngay: 0, by: 'QT' });
  const gt = await nguoi(); r = await goi({ action: 'mentor_tk_ma', ...gt.T, ma: 'kiemmt' }); ok(r.ok && r.cap.length === 1 && r.cap[0].mm === 1, 'nhập mã giới thiệu: được cấp tháng Mentor', r);
  r = await xep(gt); ok(r.ok, 'nhập mã giới thiệu có Mentor: vào được hàng chờ', r.error); await roi(gt, r); r = await gt.gui('ask', { text: 'Câu của người có mã' }); ok(r.ok && !r.state.asks.find((a) => a.id === r.id).trial, 'và nhắn hỏi không tính câu thử', r.error);
  await goi({ action: 'mentor_tk_cap', key: KEY, phone: gt.T.phone, id: 'thumagt01', thu: 'mentor', ly: 'Thử', by: 'QT' }); r = await xep(gt); ok(!r.ok, 'thu hồi Mentor của mã giới thiệu: máy chủ chặn', r.ok);

  const k1 = await nguoi(); r = await xep(k1); ok(r.error === 'goi', 'có tài khoản, chưa mua Mentor: không vào hàng chờ', r.error);
  r = await k1.gui('ask', { text: 'Câu thử đầu tiên' }); ok(r.ok && r.state.asks.some((a) => a.id === r.id && a.trial), 'chưa mua: gửi được một câu hỏi thử, máy chủ tự ghi là câu thử', r.error);
  const cau = r.id; r = await k1.gui('ask', { text: 'Câu thử thứ hai', trial: '' }); ok(r.error === 'thu', 'câu thứ hai bị từ chối dù app nói không phải câu thử', r.error);
  r = await k1.gui('ask', { uid: 'ma-may-khac-cua-nguoi-nay-1', text: 'Đổi mã máy để hỏi tiếp' }); ok(r.error === 'thu', 'đổi mã máy vẫn tính là một tài khoản', r.error);
  await k1.gui('withdraw', { id: cau }); r = await k1.gui('ask', { text: 'Rút rồi hỏi lại' }); ok(r.ok, 'rút câu thử thì được trả lượt', r.error);
  await goi({ action: 'mentor_answer', key: KEY, id: r.id, text: 'Trả lời', by: 'QT' }); r = await k1.gui('followup', { id: r.id, text: 'Hỏi thêm nữa' }); ok(r.error === 'thu', 'hỏi thêm khi hết câu thử: từ chối', r.error);
  r = await goi({ action: 'mentor_join', uid: k1.uid, name: 'x', text: 'App bản cũ' }); ok(!r.ok && /tải lại/.test(r.error), 'app bản cũ không gửi tài khoản: nhờ tải lại trang', r.error);
  r = await xep(k1, { pk: pk('f'), dev: 'maylakhac01' }); ok(r.error === 'tk', 'sai mật khẩu: không nhận', r.error);
  const la = await nguoi({ khongTk: 1 }); r = await xep(la); ok(r.error === 'tk', 'số chưa có tài khoản trên máy chủ', r.error);

  /* Gói tự khai trong dữ liệu đồng bộ không có giá trị */
  const g1 = await nguoi(); await goi({ action: 'mentor_tk_up', ...g1.T, rev: 1, data: JSON.stringify({ k: { 'itts-app-v1': JSON.stringify({ mentor: { buys: [{ name: 'Mentor 99 ngày', n: 99, at: Date.now() }], used: 0 }, mt: { d: [], f: -9 } }) } }), name: 'x' }); r = await xep(g1); ok(r.error === 'goi', 'tự khai 99 ngày trong dữ liệu máy: không được', r.error);

  const m1 = await nguoi(), d1 = await mua(m1, ['md:1', 'Mentor 1 ngày'], { st: 'wait' }); r = await xep(m1); ok(r.error === 'goi', 'đơn còn chờ tiền: chưa được', r.error);
  await goi({ action: 'mentor_ord_paid', key: KEY, id: d1.ma, by: 'QT' }); r = await xep(m1); ok(r.ok, 'quản trị xác nhận tiền: vào hàng chờ được', r.error);
  ok(!JSON.stringify(r.state).includes(m1.T.phone) && !r.state.list.some((x) => 'acc' in x), 'câu trả lời không lộ tài khoản');
  { const a = await m1.gui('join', { uid: 'may-thu-hai-cung-tai-khoan', text: 'Cùng tài khoản, máy khác' }); ok(!a.ok && /hàng chờ/.test(a.error), 'cùng tài khoản ở máy khác: không xếp hai chỗ', a.error); }
  let v = await vao(m1, r); ok(v.ve.zoom && v.v.ok && v.v.state.list.find((x) => x.id === r.id).usedSession, 'vào phòng: máy chủ tự trừ một ngày dù app không báo', v.v.error); await xong(r);
  r = await xep(m1); ok(r.ok, 'vào lại trong ngày đã trừ: vẫn được', r.error); v = await vao(m1, r); ok(v.v.ok && !v.v.state.list.find((x) => x.id === r.id).usedSession, 'lượt sau trong ngày không trừ thêm'); await xong(r);
  r = await m1.gui('ask', { text: 'Nhắn khi vừa hết ngày' }); ok(r.ok && r.state.asks.find((a) => a.id === r.id).trial, 'hết ngày Mentor: nhắn hỏi tính vào câu thử', r.error);

  const m2 = await nguoi(); await mua(m2, ['md:3', 'Mentor 3 ngày'], { phone: '0988888888' }); r = await xep(m2); ok(r.ok, 'người mua ghi số khác, tài khoản đặt đơn vẫn có quyền', r.error); await roi(m2, r);
  r = await m2.gui('ask', { text: 'Nhắn khi có gói', trial: '1' }); ok(r.ok && !r.state.asks.find((a) => a.id === r.id).trial, 'có gói: nhắn hỏi không tính câu thử', r.error);
  const m3 = await nguoi(); await mua(m3, ['mm:3', 'Mentor 3 tháng']); r = await xep(m3); ok(r.ok, 'Mentor theo tháng', r.error); v = await vao(m3, r); ok(v.v.ok && !v.v.state.list.find((x) => x.id === r.id).usedSession, 'Mentor theo tháng: vào phòng không trừ ngày', v.v.error); await xong(r);
  const m4 = await nguoi(), d4 = await mua(m4, ['mw:1', 'Mentor 1 tuần']); r = await xep(m4); ok(r.ok, 'Mentor theo tuần', r.error); await roi(m4, r);
  await goi({ action: 'mentor_ord_back', key: KEY, id: d4.ma }); r = await xep(m4); ok(r.error === 'goi', 'quản trị mở lại đơn (chưa nhận tiền): mất quyền', r.error);
  const m5 = await nguoi(); await mua(m5, ['md:2', 'Mentor 2 ngày'], { acc: '', cu: 1 }); r = await xep(m5); ok(r.ok, 'đơn từ app bản cũ, chỉ có chữ: vẫn nhận theo số người mua', r.error); await roi(m5, r);

  /* Tên món nói một đằng, số lượng một nẻo: nhân viên phải thấy số thật */
  const m6 = await nguoi(); await mua(m6, ['md:60', 'Mentor 1 ngày']); r = (await goi({ action: 'mentor_ord_list', key: KEY })).list.find((o) => o.phone === m6.T.phone); ok(/60 ngày/.test(r.what), 'nhân viên thấy đúng số ngày trong đơn', r.what);

  { const h = await nguoi(), id = 'QMPHI1', it = [{ k: 'app', id: 'x', name: 'Khóa lẻ 6 tháng', price: 600000 }, { k: 'mentorM', id: 'mm:12', name: 'Phí', price: 0 }]; await goi({ action: 'mentor_ord_new', id, tok: 'tokquyenmentorphi' + 'x'.repeat(20), total: 600000, phone: h.T.phone, acc: h.T.phone, what: 'Khóa lẻ 6 tháng', items: JSON.stringify(it) });
    r = (await goi({ action: 'mentor_ord_list', key: KEY })).list.find((o) => o.id === id); ok(/Mentor 12 tháng/.test(r.what), 'món đặt tên khác đi: nhân viên vẫn thấy chữ Mentor 12 tháng', r.what); }
  const m7 = await nguoi(), d7 = await mua(m7, ['md:1', 'Mentor 1 ngày']); r = await xep(m7); await goi({ action: 'mentor_ord_back', key: KEY, id: d7.ma }); v = await vao(m7, r); ok(!v.ve.zoom && v.v.error === 'goi', 'đơn bị mở lại sau lúc xếp hàng: không có vé, không vào được', [v.ve.error, v.v.error]); await xong(r);

  /* Trung tâm thu hồi Mentor: mọi gói trước đó hết hiệu lực ngay ở máy chủ, không chờ app; cấp lại sau đó thì tính lại từ đầu */
  { const h = await nguoi(), C = (o) => goi({ action: 'mentor_tk_cap', key: KEY, phone: h.T.phone, by: 'QT', ...o }), doi = () => new Promise((x) => setTimeout(x, 5)); await mua(h, ['mm:3', 'Mentor 3 tháng']); await C({ id: 'thuquyen1', ngay: 5 }); r = await xep(h); ok(r.ok, 'trước khi thu hồi: vào được', r.error); await roi(h, r); await doi();
    await C({ id: 'thuquyen2', thu: 'mentor', ly: 'Đã hoàn tiền' }); r = await xep(h); ok(r.error === 'goi', 'thu hồi Mentor: mất quyền ngay, cả tháng lẫn ngày', r.error); await doi();
    await C({ id: 'thuquyen3', ngay: 1 }); r = await xep(h); ok(r.ok, 'cấp lại sau khi thu hồi: vào được', r.error); await roi(h, r);
    await C({ id: 'thuquyen4', thu: 'app', kt: 'VSTEP', ly: 'Thử' }); r = await xep(h); ok(r.ok, 'thu hồi gói app: không đụng Mentor', r.error); await roi(h, r);
    await goi({ action: 'mentor_tk_khoa', key: KEY, phone: h.T.phone, ly: 'Thử khóa' }); r = await xep(h); ok(r.error === 'tk', 'tài khoản đang tạm khóa: không vào hàng chờ', r.error); }
  /* Đã vào phòng hôm nay rồi mới bị thu hồi: không vào lại được; cấp lại trong ngày thì tính ngày mới. Đang xếp hàng mà bị tạm khóa: không có vé */
  { const h = await nguoi(), C = (o) => goi({ action: 'mentor_tk_cap', key: KEY, phone: h.T.phone, by: 'QT', ...o }), doi = () => new Promise((x) => setTimeout(x, 5)); await C({ id: 'thutrong1', ngay: 5 }); r = await xep(h); v = await vao(h, r); ok(v.v.ok && v.v.state.list.find((x) => x.id === r.id).usedSession, 'vào phòng, trừ một ngày', v.v.error); await xong(r); await doi();
    await C({ id: 'thutrong2', thu: 'mentor', ly: 'Đã hoàn tiền' }); r = await xep(h); ok(r.error === 'goi', 'thu hồi sau khi đã vào phòng trong ngày: không vào lại được', r.error); await doi();
    await C({ id: 'thutrong3', ngay: 1 }); r = await xep(h); v = await vao(h, r); ok(v.v.ok && v.v.state.list.find((x) => x.id === r.id).usedSession, 'cấp lại trong ngày: vào phòng thì trừ ngày mới', v.v.error); await xong(r);
    r = await xep(h); ok(r.ok, 'ngày mới đã trừ: vào lại trong ngày được', r.error); await goi({ action: 'mentor_tk_khoa', key: KEY, phone: h.T.phone, ly: 'Thử khóa' }); v = await vao(h, r); ok(!v.ve.zoom && !v.v.ok, 'tạm khóa lúc đang xếp hàng: không có vé, không vào được', [v.ve.error, v.v.error]); await xong(r); }
  /* Đang ở trong phòng, Mentor tắt phòng (về lại hàng chờ vì còn phòng khác), trung tâm thu hồi hoặc tạm khóa, phòng mở gọi lại: không vào được. Không bị gì thì vẫn vào lại được */
  for (const [ten, lam, vaoDuoc] of [['không bị gì', null, 1], ['thu hồi', (h) => ({ action: 'mentor_tk_cap', id: 'thulai' + h.T.phone, thu: 'mentor', ly: 'Hoàn tiền' }), 0], ['tạm khóa', () => ({ action: 'mentor_tk_khoa', ly: 'Thử' }), 0]]) {
    const h = await nguoi(); await goi({ action: 'mentor_tk_cap', key: KEY, phone: h.T.phone, id: 'vaolai' + h.T.phone, ngay: 2, by: 'QT' }); r = await xep(h); v = await vao(h, r); ok(v.v.ok, 'vào phòng lần đầu: ' + ten, v.v.error);
    const P2 = { key: KEY, room: 'p2', cid: 'mayquyenmentor2' }; await goi({ action: 'mentor_live', on: '1', ...P2 }); await goi({ action: 'mentor_live', key: KEY, room: 'p1', on: '0', cid: 'mayquyenmentor' }); await new Promise((x) => setTimeout(x, 5)); if (lam) await goi({ key: KEY, phone: h.T.phone, by: 'QT', ...lam(h) });
    await goi({ action: 'mentor_callto', live: 'p2', zk: 'p2', id: r.id, ...P2 }); v = { ve: await h.gui('ticket', { id: r.id }), v: await h.gui('enter', { id: r.id }) }; ok(vaoDuoc ? v.v.ok : !v.ve.zoom && !v.v.ok, 'Mentor tắt phòng rồi gọi lại: ' + ten, [v.ve.error, v.v.error]); await goi({ action: 'mentor_finish', id: r.id, ...P2 }); await goi({ action: 'mentor_live', key: KEY, room: 'p1', on: '1', cid: 'mayquyenmentor' }); await goi({ action: 'mentor_live', on: '0', ...P2 }); }
  const c1 = await nguoi(); await goi({ action: 'mentor_tk_cap', key: KEY, phone: c1.T.phone, id: 'capquyen01', ngay: 2, by: 'QT' }); r = await xep(c1); ok(r.ok, 'ngày Mentor trung tâm cấp', r.error);
  v = await vao(c1, r); await xong(r); ok(v.v.ok, 'và vào phòng được'); await goi({ action: 'mentor_credit', key: KEY, id: r.id, n: 1, why: 'Zoom lỗi', by: 'QT' });
  const c2 = await nguoi(); await goi({ action: 'mentor_tk_cap', key: KEY, phone: c2.T.phone, id: 'capquyen02', kt: 'VSTEP', thang: 3, by: 'QT' }); r = await xep(c2); ok(r.error === 'goi', 'chỉ được cấp khóa app: chưa có Mentor', r.error);
  await goi(cfg({ ban: 0 })); r = await goi({ action: 'mentor_admin', key: KEY }); ok(r.ban === 1, 'bản admin khác gửi ban 0: không tự mở cửa lại', r.ban);
  await goi({ ...cfg({}), tatban: '1' }); r = await goi({ action: 'mentor_admin', key: KEY }); ok(r.ban === 0, 'tắt Đang bán thật thì thôi kiểm', r.ban); await goi({ action: 'mentor_live', key: KEY, room: 'p1', on: '0', cid: 'mayquyenmentor' });

  /* Vé chủ trì chỉ cho Mentor đang trực đúng phòng đó (31/12/2026): không trực, trực phòng khác, vừa hết ca đều không có */
  { const cu = (await goi({ action: 'mentor_team', key: KEY })).team || [], M = [['chutri1', 'MT-CHU-TRI-0001'], ['chutri2', 'MT-CHU-TRI-0002']], T = (L, codes) => goi({ action: 'mentor_teamset', key: KEY, team: JSON.stringify(L), codes: JSON.stringify(codes || {}) });
    r = await T([...cu, ...M.map(([id]) => ({ id, name: id, on: true, rooms: [], shifts: [] }))], Object.fromEntries(M)); ok(r.ok, 'thêm hai Mentor để thử vé chủ trì', r.error);
    const A = { key: M[0][1], cid: 'maychutri0001' }, B = { key: M[1][1], cid: 'maychutri0002' }, ve = (ai, room) => goi({ action: 'mentor_host', room, ...ai }), ca = (ai, room, on) => goi({ action: 'mentor_live', room, on, ...ai });
    r = await ve(A, 'p1'); ok(!r.ok && !r.zoom, 'chưa vào ca: không có vé chủ trì');
    r = await ca(A, 'p1', '1'); ok(r.ok, 'Mentor thứ nhất vào ca phòng 1', r.error); r = await ca(B, 'p2', '1'); ok(r.ok, 'Mentor thứ hai vào ca phòng 2', r.error);
    r = await ve(A, 'p1'); ok(r.ok && r.zoom, 'đang trực phòng 1: có vé phòng 1', r.error); r = await ve(B, 'p2'); ok(r.ok && r.zoom, 'đang trực phòng 2: có vé phòng 2', r.error);
    r = await ve(B, 'p1'); ok(!r.ok && !r.zoom, 'trực phòng 2: không có vé phòng 1'); r = await ve({ key: KEY }, 'p1'); ok(r.ok && r.zoom, 'quản trị: có vé', r.error);
    r = await goi({ action: 'mentor_next', room: 'p1', ...B }); ok(!r.ok, 'trực phòng 2: không mời người vào phòng 1');
    await goi({ action: 'mentor_finish', room: 'p1', brk: '1', ...B }); r = await goi({ action: 'mentor_admin', key: KEY }); ok(!((r.liveBy || {}).p1 || {}).pause, 'trực phòng 2: không cho phòng 1 tạm nghỉ được', (r.liveBy || {}).p1);
    ok(!(await goi({ action: 'mentor_finish', room: 'p1', ...B })).ok, 'trực phòng 2: không kết thúc lượt của phòng 1');
    { const L = { key: B.key, cid: A.cid }; r = await goi({ action: 'mentor_host', room: 'p1', live: 'p1', ...L }); ok(!r.ok && !r.zoom, 'gửi kèm mã máy của người khác: vẫn không có vé'); r = await ca(L, 'p1', '0'); ok(!r.ok, 'gửi kèm mã máy của người khác: không kết thúc ca giúp được'); r = await ve(A, 'p1'); ok(r.ok && r.zoom, 'phòng 1 vẫn của Mentor thứ nhất', r.error); }
    /* Một người mở cả trang quản trị lẫn Cổng Mentor trên một máy: nhịp của trang quản trị không được lấy mất ca của Mentor */
    await goi({ action: 'mentor_admin', key: KEY, cid: A.cid, live: 'p1' }); r = await ve(A, 'p1'); ok(r.ok && r.zoom, 'quản trị mở cùng máy: Mentor vẫn giữ phòng', r.error); r = await ca(A, 'p1', '1'); ok(r.ok, 'quản trị mở cùng máy: Mentor vẫn bấm được việc của phòng', r.error);
    r = await ca(A, 'p1', '0'); ok(r.ok && !((r.state || r).live || []).includes('p1'), 'quản trị mở cùng máy: Mentor kết thúc được ca', r.error); r = await ve(A, 'p1'); ok(!r.ok && !r.zoom, 'vừa kết thúc ca: hết vé'); await ca(B, 'p2', '0'); await T(cu); }
};
