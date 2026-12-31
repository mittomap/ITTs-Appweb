/* admin › Học viên (docs/luong/quan-tri.md): danh sách tài khoản, xem lộ trình, gói và hạn, Mentor còn lại, cấp, thu hồi, mật khẩu tạm, tạm khóa. Vẽ ở next/man/quan-tri/hoc-vien.tsx.
   Máy chủ: tk.gs và next/lib/may-chu/hoc-vien.ts (ds, xem, khoa), act cap (cấp, thu, rút lại), act reset (mật khẩu tạm). Gói, hạn do app của học viên giữ và lưu lên, nên trang này nói theo lần lưu gần nhất;
   lệnh cấp, thu hồi có hiệu lực khi app của học viên mở và có mạng.
   Số điện thoại không nằm trong đường dẫn: máy nhớ ở sessionStorage. Link ngoài mở <admin app>/hoc-vien#sdt=09... (duong-dan.js cất số đó vào sessionStorage rồi gỡ khỏi địa chỉ). */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const { esc } = A, U = () => A.adm, SK = 'itts-qt-sdt';
  const X = { q: '', loc: 'tat', ds: null, dem: {}, tong: 0, busy: false, err: '', at: 0, sdt: '', hv: null, hvErr: '', hvBusy: false };
  const KEY = () => (A.mq && A.mq.AKEY) || 'itts-mq-key', key = () => localStorage.getItem(KEY()) || '';
  const api = () => (A.afi && A.afi.api ? A.afi.api() : '');
  const so = (v) => { const s = String(v || '').replace(/\D/g, '').replace(/^84(?=\d{9}$)/, '0'); return /^0\d{9}$/.test(s) ? s : ''; };
  const nho = () => { try { return so(sessionStorage.getItem(SK)); } catch (e) { return ''; } };
  const r0 = () => (U() ? U().route() : ''), on = () => /^hocvien(\/|$)/.test(r0()), xem = () => /^hocvien\/xem/.test(r0());
  const redraw = () => { if (on()) U().rerender(); };
  const send = (act, p) => { const u = api(); if (!u) return Promise.resolve({ ok: false, error: 'noapi' });
    return fetch(u, { method: 'POST', body: new URLSearchParams(Object.assign({ action: 'mentor_tk_' + act, key: key() }, p)) }).then((r) => r.json()).then((r) => (r && typeof r === 'object' ? r : { ok: false, error: 'net' })).catch(() => ({ ok: false, error: 'net' })); };
  const errText = (e) => (e === 'key' ? 'Bạn đang vào bằng mật khẩu dùng chung, hoặc mật khẩu máy chủ đã đổi. Bạn đăng xuất rồi đăng nhập lại bằng mật khẩu máy chủ.' : e === 'quyen' ? 'Học viên này do người khác phụ trách, hoặc chức danh của bạn không làm được việc này.' : e === 'noapi' ? 'Chưa có địa chỉ máy chủ (mục Hỏi Mentor › Máy chủ).' : e === 'action' ? 'Máy chủ chưa cập nhật phần này, bạn thử lại sau ít phút.' : e === 'nhan' ? 'App của học viên đã nhận rồi nên không rút lại được. Bạn dùng Thu hồi nhé.' : e === 'none' ? 'Chưa có tài khoản nào với số này.' : e === 'bad' ? 'Máy chủ không nhận. Bạn xem lại số đã nhập rồi thử lại.' : 'Chưa kết nối được máy chủ. Bạn kiểm tra mạng rồi thử lại.');
  const LOC = [['tat', 'Tất cả'], ['co', 'Đang có gói'], ['het', 'Đã hết hạn'], ['chua', 'Chưa có gói'], ['cu', 'Chưa rõ hạn'], ['khoa', 'Đang tạm khóa']];

  /* ---------- Danh sách ---------- */
  let lan = 0;
  const tai = (them) => { if (!key()) return Promise.resolve(); const n = ++lan; X.busy = true; X.err = '';
    return send('ds', { q: X.q.trim(), loc: X.loc, tu: them && X.ds ? X.ds.length : 0 }).then((r) => { if (n !== lan) return; /* đã gõ tiếp: bỏ câu trả lời cũ */ X.busy = false; X.at = Date.now(); if (r.ok) { X.ds = them && X.ds ? X.ds.concat(r.ds) : r.ds; X.dem = r.dem; X.tong = r.tong; } else X.err = r.error || 'net'; redraw(); }); };
  const moDs = () => { if (key() && !X.busy && X.err !== 'key' && (!X.ds ? !X.err : Date.now() - X.at > 60000)) tai(); };

  /* ---------- Một học viên ---------- */
  const taiHv = (v) => { X.hvBusy = true; X.hvErr = ''; return send('xem', { phone: v }).then((r) => { if (v !== X.sdt) return; X.hvBusy = false; if (r.ok) X.hv = Object.assign(r, tinh(r)); else X.hvErr = r.error || 'net'; redraw(); }); };
  const moHv = () => { const v = nho(); if (v !== X.sdt) { X.sdt = v; X.hv = null; X.hvErr = ''; X.hvBusy = false; } if (v && key() && !X.hv && !X.hvErr && !X.hvBusy) taiHv(v); };
  const mo = (v) => { v = so(v); if (!v) return; try { sessionStorage.setItem(SK, v); } catch (e) { /* bỏ qua */ } X.sdt = ''; if (xem()) redraw(); else A.loc.hash = '#/hoc-vien/xem'; };
  A.hvMo = mo; /* trang Tài trợ thành viên mở tài khoản của người nhận mã */
  /* Vừa vào bằng link có #sdt=: mở thẳng tài khoản đó. Chỉ hỏi lúc trang đã vẽ, tức là đã đăng nhập quản trị */
  const moLink = () => { try { const c = sessionStorage.getItem('itts-qt-mo'); if (c) sessionStorage.removeItem('itts-qt-mo'); return !!c && !!nho(); } catch (e) { return false; } };

  /* Tính gói, hạn bằng đúng hàm của app (A.units, A.mentor) trên dữ liệu học viên lưu lên, không viết phép tính thứ hai */
  const muon = (hoc, bu, f) => { const S = A.store, g = [S.get, S.save, A.demoOwn, A.demoAdd, A.mq && A.mq.bonus], st = JSON.parse(JSON.stringify(Object.assign({ account: hoc.account || { v2: 1, v3: 1, items: [] }, mentor: hoc.mentor || { buys: [], used: 0, v2: 1 }, afi: hoc.afi || {}, profile: {}, activity: {}, lessons: {}, tests: [] }, hoc.lo || {}))), kh = (A.COURSES || []).filter(Boolean), cu = kh.map((c) => c.owned), gs = A.goalState, gc = A.guestCan;
    S.get = () => st; S.save = () => {}; A.demoOwn = () => []; A.demoAdd = () => ({ mt: [] }); if (A.mq) A.mq.bonus = (tu) => (bu || []).filter((x) => !tu || x.at > tu).reduce((t, x) => t + x.n, 0);
    A.goalState = st.goal ? { saved: () => st.goal } : undefined; /* câu trả lời tư vấn của học viên */
    A.guestCan = (k, id) => { const t = (k === 'm' ? A.MOCKS : A.PRACTICE).find((x) => x && x.id === id); return !t || !(A.deTam && A.deTam(A.examOf(t))); }; /* login.js không nạp ở đây; lịch chỉ tính cho người còn hạn, tức mọi đề đều mở */
    try { const its = A.account().items; kh.forEach((c) => { c.owned = A.coKhoa(c, its); }); return f(); } finally { kh.forEach((c, i) => { c.owned = cu[i]; }); A.goalState = gs; A.guestCan = gc; S.get = g[0]; S.save = g[1]; A.demoOwn = g[2]; A.demoAdd = g[3]; if (A.mq) A.mq.bonus = g[4]; } };
  /* Lộ trình, tiến độ: gọi đúng các hàm trang Lộ trình, Khóa học của app dùng (A.goalLegs, A.courseDoneN, A.loTrinh), chạy trong muon(). null: máy chủ chưa gửi phần này */
  const KIP = { ok: ['er-t-grn', 'Kịp ngày thi'], tight: ['er-t-amb', 'Vừa kịp ngày thi'], short: ['er-t-amb', 'Đủ giờ học bài, thiếu giờ làm đề'], late: ['er-t-red', 'Chưa kịp học hết bài'] };
  const loTrinh = (H) => { if (!H.lo) return null; const cid = A.myCourse(), nay = A.findCourse(cid) || {}, L = A.loTrinh, thi = (H.lo.profile || {}).examDate || '', con = thi ? A.examDays() : null, de = H.lo.tests || [];
    const ky = !cid ? [] : A.studyExams().map((ex) => { const G = A.goalLegs(ex), T = A.targetField(ex); /* ro: học viên đã tự chọn mục tiêu, chặng hoặc đã làm bài; chưa thì đây chỉ là mặc định của app, trang không được nói như đã chọn */
      const ro = !!(T.mine || A.startOf(ex) || G.L.some((c) => A.sessionsOf(c.id).some((s) => A.didSes(s.id)))); return { ex, goal: T.mine || '', ro, hoi: A.startNeed(ex), chang: G.L.map((c) => ({ ten: A.changTen(c), xong: A.courseDoneN(c), tong: A.courseTotalN(c), nay: c.id === cid })) }; }).filter((k) => k.ro);
    const on = !!cid && A.courseAccess(cid) === 'on', s = on && A.sessionsOf(cid).find((x) => !A.sessionStats(x).done), Q = con > 0 && on ? L.tongQuan() : null; /* chưa chọn chặng, còn bài sắp mở: app cũng chưa nói kịp hay không */
    return { mua: !!cid, cid: cid ? A.changTen(nay) : '', on, ky, nay: nay.exam || '', bai: s ? `Bài ${s.no}: ${s.title}` : '', thi: thi ? A.fmtDate(thi + 'T00:00:00') : '', con, kip: Q && !Q.hoiChang && !Q.sapMo ? KIP[Q.st] : null, lich: `${L.gio(L.phut())} mỗi ngày, ${L.P().wd.length} ngày mỗi tuần`, tuChon: +(H.lo.plan || {}).mins > 0,
      de: de.length, deCuoi: de[0] ? { t: de[0].title, d: de[0].score10, at: A.fmtDate(de[0].date) } : null }; };
  const ma = (c) => (A.afi && A.afi.show ? A.afi.show(c) : 'TV-' + c);
  const capGoi = (c) => (c.thu ? (c.thu.loai === 'mentor' ? 'gói Mentor' : 'Gói ' + A.packName(c.thu.kt)) : [+c.thang > 0 ? `${c.thang} tháng ${A.packName(c.kt)}` : '', +c.mm > 0 ? `${c.mm} tháng Mentor` : '', +c.ngay > 0 ? `${c.ngay} ngày Mentor` : ''].filter(Boolean).join(', '));
  /* Suất cả lộ trình (lt) thì gọi tên gói, lẻ chặng mới kể từng chặng */
  const tenCid = (g) => ((g.lt || []).length ? [...new Set(g.lt.map((x) => A.packName(x)))].join(', ') : A.afi.names(g.cids, g.pct));
  const THEM = { md: (n) => `${n} ngày Mentor`, mm: (n) => `${n} tháng Mentor`, m1: (n) => `${n} buổi Mentor 1-1`, g1: (n) => `${n} buổi Giáo viên 1-1` };
  const tinh = (r) => {
    const H = r.hoc || {}, L = []; /* L: lịch sử, mỗi việc một dòng */
    (r.cap || []).forEach((c) => L.push({ at: +c.at, k: c.thu ? 'thu' : 'cap', t: capGoi(c), ly: c.ly, by: c.by, app: c.thu ? c.thu.loai === 'app' : +c.thang > 0, mt: c.thu ? c.thu.loai === 'mentor' : +c.ngay > 0 || +c.mm > 0, cho: !c.nhan, id: c.id }));
    (r.don || []).forEach((o) => L.push({ at: +o.at, k: 'don', t: o.what, tien: o.total, ma: o.ref || o.id, st: o.st, by: o.by, got: +o.got || 0, app: o.st === 'paid', mt: o.st === 'paid' && /Mentor/.test(o.what) }));
    const co = new Set((r.don || []).map((o) => o.id)); /* đơn 0 đồng (mã giảm 100%) không qua máy chủ, chỉ app giữ */
    (H.orders || []).forEach((o) => { if (!/^(TV|CAP)/.test(o.id) && !co.has(o.oid || o.id) && !o.demo) L.push({ at: +o.at, k: 'don', t: (o.lines || []).map((x) => x.name + (x.course ? ' ' + x.course : '')).join(', '), tien: +o.total || 0, ma: o.ref || o.id, st: 'paid', app: true, mt: (o.lines || []).some((x) => /^mentor/.test(x.k)) }); });
    Object.keys(H.afi || {}).forEach((c) => { const g = H.afi[c]; if (!g || !g.at) return; const add = (g.add || []).filter((x) => THEM[x.k] && +x.n > 0); L.push({ at: +g.at, k: 'afi', ma: ma(c), t: [+g.months > 0 && +g.pct >= 100 ? `${g.months} tháng ${tenCid(g)}` : +g.months > 0 ? `Tài trợ ${g.pct}% cho ${g.months} tháng` : ''].concat(add.map((x) => THEM[x.k](x.n))).filter(Boolean).join(', '), ly: [g.club, g.prog].filter(Boolean).join(', '), off: +g.off || 0, app: !!g.paid, mt: add.some((x) => /^m[dm]$/.test(x.k)), g }); });
    L.sort((a, b) => b.at - a.at);
    const D = { ls: L, goi: [], buoi: [], lt: null, mt: null }; if (!r.hoc) return D;
    /* Nguồn của gói đang có: những lần mở từ sau lần thu hồi gần nhất */
    const nguon = (k, dong) => [...new Set(L.filter((x) => x[k] && x.k !== 'thu' && !x.cho && !x.off && x.at > (dong || 0)).map((x) => (x.k === 'afi' ? `Mã tài trợ ${x.ma}` : x.k === 'cap' ? (/^Mã giới thiệu /.test(x.ly || '') ? x.ly : 'Trung tâm cấp') : 'Mua trên app')))];
    try { muon(H, r.bu, () => { const thuCho = (loai, ex) => L.find((x) => x.k === 'thu' && x.cho && (loai === 'mentor' ? x.mt : x.app && (r.cap.find((c) => c.id === x.id).thu || {}).kt && A.packOf(ex).includes(r.cap.find((c) => c.id === x.id).thu.kt)));
      A.units().forEach((u) => { const ex = (u.exams || [])[0] || (A.findCourse(u.cid) || {}).exam; D.goi.push({ k: 'app', ex, t: u.bundle ? u.title : 'Khóa ' + u.short, het: u.left <= 0, han: A.endTx(u), con: u.wait ? '' : u.left, dong: u.left <= 0 && +u.dong || 0, ng: u.left > 0 ? nguon('app', u.dong) : [], cho: thuCho('app', ex) }); });
      const M = A.mentor(), cho = thuCho('mentor'), ng = nguon('mt', (H.mentor || {}).dong).concat(M.bonus > 0 ? ['Cộng bù'] : []);
      if (M.unl) D.goi.push({ k: 'mentor', t: 'Mentor theo tháng', het: M.uLeft <= 0, han: A.fmtDate(M.uEnd), con: M.uLeft, ng, cho });
      if (M.total > 0) D.goi.push({ k: 'mentor', t: 'Mentor theo ngày', het: M.left <= 0, han: M.left > 0 && M.nextExp ? A.fmtDate(M.nextExp) : '', ngay: [M.left, M.total], ng, cho });
      if (!M.unl && !M.total && M.pend) D.goi.push({ k: 'mentor', t: `Mentor ${M.pend} tháng`, het: false, han: 'tính từ lúc học viên bấm bắt đầu', con: '', ng, cho });
      D.mt = { ngay: M.left, han: M.left > 0 && M.nextExp ? A.fmtDate(M.nextExp) : '', thang: M.uLeft, thangHan: M.uLeft > 0 ? A.fmtDate(M.uEnd) : '', cho: M.pend };
      try { D.lt = loTrinh(H); } catch (e) { console.warn('hoc-vien: lộ trình', e); } });
    } catch (e) { D.loi = 1; }
    D.goi.sort((a, b) => a.het - b.het);
    L.forEach((x) => { if (x.k === 'afi' && !x.off) (x.g.add || []).forEach((y) => { if (/^[mg]1$/.test(y.k) && +y.n > 0) D.buoi.push([THEM[y.k](y.n), x.ma]); }); });
    return D;
  };

  A.hvQt = { X, LOC, U, key, api, errText, so, moDs, moHv, when: (t) => U().dtx(t), get kyGoi() { return kyGoi; }, /* src/admin/ma-gioi-thieu.js dùng chung */ send, get hop() { return hop; }, get o() { return o; }, get ten() { return ten; } };
  A.admPages = Object.assign(A.admPages || {}, { hocvien: (c1) => { if (moLink()) setTimeout(() => mo(nho()), 0); return c1 ? A.qtrMan.hocVienXem() : A.qtrMan.hocVien(); } });
  const kyGoi = () => { const S = []; A.examList().forEach((x) => { if (!S.some((y) => A.packOf(y).includes(x))) S.push(x); }); return S; };

  /* ---------- Hộp có ô nhập ----------
     f: giá trị các ô (data-hvi="tên"), kiem(f) trả câu lỗi hoặc ''. Bấm nút chính mà còn lỗi thì hộp mở lại, giữ nguyên chữ đã gõ. Trả f hoặc null */
  const WK = 'itts-adm-ten';
  const o = (f, k, t, a, goi) => `<label class="qtr-f"><span>${t}</span><input class="qtr-in" data-hvi="${k}" value="${esc(f[k] || '')}" ${a || ''}>${goi ? `<small class="qtr-hint">${goi}</small>` : ''}</label>`;
  const ten = (f) => o(f, 'by', 'Tên bạn (ghi vào lịch sử)', 'maxlength="60" autocomplete="name" placeholder="Ví dụ: Hoa"');
  const hop = (tieu, ve, ok, f, kiem, loi) => { const nghe = (e) => { const k = e.target.dataset && e.target.dataset.hvi; if (!k) return; f[k] = e.target.value; const l = document.querySelector('.hv-hop .mq-err'); if (l) l.remove(); }; document.addEventListener('input', nghe); document.addEventListener('change', nghe);
    const p = A.dialog({ cls: 'dlg-sm', title: esc(tieu), html: `<div class="muted dlg-who hv-hop">${ve(f)}${loi ? `<p class="mq-err" role="alert">${esc(loi)}</p>` : ''}</div>`, ok, cancel: 'Thôi' });
    return p.then((y) => { document.removeEventListener('input', nghe); document.removeEventListener('change', nghe); if (!y) return null; Object.keys(f).forEach((k) => { if (typeof f[k] === 'string') f[k] = f[k].trim(); }); const l = kiem(f) || (!f.by ? 'Bạn ghi tên mình để sau này biết ai đã làm.' : ''); if (l) return hop(tieu, ve, ok, f, kiem, l); try { localStorage.setItem(WK, f.by); } catch (e) { /* bỏ qua */ } return f; }); };
  const toi = () => String(localStorage.getItem(WK) || '').trim();
  const ai = () => { const h = X.hv || {}; return h.co ? `<b>${esc(h.ten || 'Chưa có tên')}</b>, số <b class="qtr-nowrap">${esc(X.sdt)}</b>` : `số <b class="qtr-nowrap">${esc(X.sdt)}</b>`; };
  /* Gửi lệnh; mất mạng giữa chừng thì gửi lại cùng mã, máy chủ chỉ ghi một lần */
  const gui = (b, act, p, xong) => { const v = X.sdt, di = () => send(act, Object.assign({ phone: v }, p)).then((r) => { if (r.ok) { xong(r); return taiHv(v).then(() => { X.at = 0; }); }
    if (r.error === 'net') return A.dialog({ cls: 'dlg-sm', title: 'Chưa rõ máy chủ đã nhận chưa', html: '<p class="muted">Mạng bị ngắt giữa chừng. Bấm Gửi lại thì vẫn chỉ tính một lần.</p>', ok: 'Gửi lại', cancel: 'Thôi' }).then((y) => (y ? di() : 0)); A.toast(errText(r.error), { type: 'warn' }); }); return A.busyBtn(di(), b); };
  const maMoi = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  const cap = (b) => { const K = kyGoi(), h = X.hv || {}, f = { kt: K[0], thang: '', ngay: '', ly: '', by: toi() };
    hop('Cấp gói', () => `<p>Cấp cho ${ai()}. ${h.co ? 'Gói đang còn hạn thì cộng thêm tháng.' : 'Số này chưa có tài khoản, bạn xem lại số. Học viên tạo tài khoản bằng đúng số này là nhận.'}</p>
      <label class="qtr-f"><span>Gói học</span><select class="qtr-in" data-hvi="kt">${K.map((x) => `<option value="${esc(x)}"${f.kt === x ? ' selected' : ''}>${esc(A.packName(x))}</option>`).join('')}</select></label>
      <div class="hv-hai">${o(f, 'thang', 'Số tháng học', 'type="number" min="0" max="36" inputmode="numeric" placeholder="0"')}${o(f, 'ngay', 'Số ngày Mentor', 'type="number" min="0" max="60" inputmode="numeric" placeholder="0"')}</div>
      <p class="qtr-hint">Ngày Mentor dùng trong ${A.MENTOR_VALID} tháng. Buổi Mentor 1-1, Giáo viên 1-1 ghi ở bảng theo dõi của trung tâm, không cấp ở đây.</p>
      ${o(f, 'ly', 'Lý do (học viên đọc được)', 'maxlength="80" placeholder="Ví dụ: Đóng tiền tại trung tâm"')}${ten(f)}`, 'Cấp gói', f,
    (v) => { const a = +v.thang || 0, n = +v.ngay || 0; return !a && !n ? 'Bạn nhập số tháng học hoặc số ngày Mentor.' : a < 0 || a > 36 || n < 0 || n > 60 || a % 1 || n % 1 ? 'Số tháng từ 0 đến 36, số ngày từ 0 đến 60.' : ''; })
      .then((v) => { if (!v) return; const c = { id: maMoi(), kt: v.kt, thang: +v.thang || 0, ngay: +v.ngay || 0, ly: v.ly, by: v.by }; gui(b, 'cap', c, () => { U().log('Cấp cho học viên ' + X.sdt + ': ' + capGoi(c)); A.toast(h.co ? 'Đã cấp. App của học viên nhận khi mở và có mạng.' : 'Đã cấp trước cho số này.', 'ok'); }); }); };
  const thu = (b) => { const G = X.hv.goi[+b.dataset.i], mt = G.k === 'mentor', tenG = mt ? 'mọi gói Mentor' : G.t, tt = G.ng.filter((x) => /^Mã tài trợ/.test(x)), f = { ly: '', by: toi() };
    hop('Thu hồi gói?', () => `<p>Đóng <b>${esc(tenG)}</b> của ${ai()}${G.con ? `, còn ${G.con} ngày` : G.ngay ? `, còn ${G.ngay[0]} ngày` : ''}.</p><ul class="hv-ds"><li>${mt ? (A.selling && A.selling() ? 'Lượt gặp Mentor bị chặn ngay. ' : '') + 'App của học viên đóng gói khi mở và có mạng.' : 'Gói đóng khi app của học viên mở và có mạng.'}</li><li>Tiến độ học vẫn giữ.</li><li>App không tự hoàn tiền.</li>${tt.length ? `<li>${esc(tt.join(', '))} vẫn tính là đã dùng. Muốn thu hồi cả suất, bạn mở mục Tài trợ thành viên, thẻ Mã đã phát.</li>` : ''}<li>Cấp nhầm số ${mt ? 'ngày' : 'tháng'} thì thu hồi xong, bạn cấp lại số đúng.</li></ul>
      ${o(f, 'ly', 'Lý do (học viên đọc được)', 'maxlength="80" placeholder="Ví dụ: Đã hoàn tiền theo yêu cầu"')}${ten(f)}`, 'Thu hồi', f, (v) => (v.ly ? '' : 'Bạn ghi lý do, học viên sẽ đọc được.'))
      .then((v) => v && gui(b, 'cap', Object.assign({ id: maMoi(), thu: G.k, ly: v.ly, by: v.by }, mt ? {} : { kt: G.ex }), () => { U().log('Thu hồi ' + tenG + ' của học viên ' + X.sdt + ' (' + v.ly + ')'); A.toast('Đã gửi lệnh thu hồi.', 'ok'); })); };
  const rut = (b) => gui(b, 'cap', { huy: b.dataset.id }, () => { U().log('Rút lại một lệnh của học viên ' + X.sdt); A.toast('Đã rút lại.', 'ok'); });
  const khoa = (b) => { if (X.hv.khoa) return A.dialog({ cls: 'dlg-sm', title: 'Mở khóa tài khoản?', html: `<p class="muted">${ai()} đăng nhập và học tiếp được ngay. Gói và tiến độ còn nguyên.</p>`, ok: 'Mở khóa', cancel: 'Thôi' }).then((y) => y && gui(b, 'khoa', { mo: 1 }, () => { U().log('Mở khóa tài khoản học viên ' + X.sdt); A.toast('Đã mở khóa.', 'ok'); }));
    const f = { ly: '', by: toi() }; hop('Tạm khóa tài khoản?', () => `<p>${ai()} không đăng nhập được cho tới khi bạn mở khóa.</p><ul class="hv-ds"><li>Máy đang học thì đăng xuất ở lần kết nối tới, sau khi làm xong bài đang mở.</li><li>Gói và tiến độ giữ nguyên, hạn gói vẫn tính tiếp.</li></ul>${o(f, 'ly', 'Lý do (học viên đọc được)', 'maxlength="160" placeholder="Ví dụ: Nhiều người dùng chung tài khoản"')}${ten(f)}`, 'Tạm khóa', f, (v) => (v.ly ? '' : 'Bạn ghi lý do, học viên đọc được khi đăng nhập.'))
      .then((v) => v && gui(b, 'khoa', { ly: v.ly, by: v.by }, () => { U().log('Tạm khóa tài khoản học viên ' + X.sdt + ' (' + v.ly + ')'); A.toast('Đã tạm khóa.', 'ok'); })); };
  const matKhau = (b) => { const v = X.sdt; A.dialog({ cls: 'dlg-sm', title: 'Cấp mật khẩu tạm?', html: `<p class="muted">Cho ${ai()}. Bạn hỏi đúng tên và gói đã mua trước khi cấp. Mật khẩu cũ hết dùng khi học viên đăng nhập bằng mật khẩu tạm.</p>`, ok: 'Cấp mật khẩu', cancel: 'Thôi' }).then((y) => { if (!y) return;
    A.busyBtn(send('reset', { phone: v }).then((r) => { if (!r.ok) { A.toast(errText(r.error), { type: 'warn' }); return; } U().log('Đặt lại mật khẩu học viên ' + v); const t = `Mật khẩu tạm của ${r.name || 'bạn'} (${v}): ${r.tam}. Mã này chỉ dùng một lần. Bạn đăng nhập trong hôm nay rồi đổi mật khẩu ở Hồ sơ nhé.`;
      A.dialog({ cls: 'dlg-sm', title: 'Mật khẩu tạm', html: `<p>${esc(r.name || 'Học viên')}: <b style="font-size:22px;letter-spacing:2px">${esc(r.tam)}</b></p><p class="muted">Gửi vào Zalo số ${esc(v)}. Đóng hộp này là không xem lại được.</p>`, ok: 'Chép tin nhắn', cancel: 'Đóng' }).then((k) => { if (k && navigator.clipboard) navigator.clipboard.writeText(t).then(() => A.toast('Đã chép tin nhắn'), () => A.toast(t, { long: true })); }); }), b); }); };

  let hen = 0;
  document.addEventListener('input', (e) => { if (!(e.target.dataset && 'hvq' in e.target.dataset)) return; X.q = e.target.value; clearTimeout(hen); hen = setTimeout(() => tai(), 350); });
  document.addEventListener('click', (e) => { const b = e.target.closest && (e.target.closest('[data-hv]') || (!String(getSelection()) && e.target.closest('[data-hvr]'))); if (!b) return; if (b.dataset.hvr) return mo(b.dataset.hvr); /* bấm đâu trong hàng cũng mở; đang bôi đen chép số thì thôi */ const k = b.dataset.hv;
    if (k === 'mo') { e.preventDefault(); mo(b.dataset.p); }
    else if (k === 'loc') { X.loc = b.dataset.v; redraw(); tai(); }
    else if (k === 'them') A.busyBtn(tai(true), b);
    else if (k === 'tai') A.busyBtn(xem() ? taiHv(X.sdt) : tai(), b);
    else if (k === 'cap') cap(b); else if (k === 'thu') thu(b); else if (k === 'rut') rut(b); else if (k === 'khoa') khoa(b); else if (k === 'mk') matKhau(b); });
  /* Tab đang mở sẵn trang quản trị mà nhận link có #sdt= (duong-dan.js báo) */
  window.addEventListener('itts-sdt', () => { if (moLink()) mo(nho()); });
  if (U() && on()) redraw();
})(window.App);
