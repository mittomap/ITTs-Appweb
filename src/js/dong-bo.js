/* Tài khoản đi theo người, không theo máy (22/12/2026). Máy chủ: scripts/apps-script/tk.gs (action mentor_tk_...), chung link với Hỏi Mentor (A.afi.api).
   - Đăng nhập trên máy lạ: hỏi máy chủ, đúng số và mật khẩu thì dựng tài khoản trên máy này kèm khóa đã mua, tiến độ.
   - Đang học: có thay đổi thì tự lưu lên (vài phút một lần, lúc rời app, ngay sau khi có đơn mới). Mở app thì lấy phần học ở máy kia về.
   - Hai máy cùng đổi: gộp, giữ bài nào làm được nhiều hơn, đơn và khóa của cả hai. Không có mạng thì app chạy như cũ, lần sau lưu bù.
   Không gửi: đăng ký thi (đã có ở máy chủ riêng, thi.gs, tự tải về), phản ánh, bản nháp đang gõ, bản ghi âm. Tài khoản mẫu, khách, trang quản trị không đồng bộ. */
(function (A) {
  if (window.ITTS_ADMIN || !A.auth) return;
  const KEYS = /^itts-(app-v1|goal|mq-uid|ord-wait|tour-state|co-chu|phong|mock-[\w-]+)$/, MAX = 260000, CHON = ['itts-co-chu', 'itts-phong'];
  const L = window.localStorage, raw = Storage.prototype, au = A.auth;
  const sfx = (id) => '~u' + id, T = (k, d) => (A.UI_TEXT || {})[k] || d;
  /* Trình duyệt tự động (test, chụp ảnh) không được chạm máy chủ thật: bộ kiểm dùng máy chủ giả thì đặt window.ITTS_TK_THU */
  const url = () => { const u = A.afi && A.afi.api ? A.afi.api() : ''; return !u || (navigator.webdriver && !window.ITTS_TK_THU) ? '' : u; };
  const send = (act, p, keep) => {
    const u = url(); if (!u) return Promise.resolve({ ok: false, error: 'net' });
    const body = new URLSearchParams({ action: 'mentor_tk_' + act }); body.set('dev', may()); body.set('dv', '1'); /* app biết giới hạn 3 thiết bị: máy lạ mà không phải vừa đăng nhập thì máy chủ trả lỗi 'dev' (tk.gs tkOpen) */ Object.keys(p).forEach((k) => body.set(k, String(p[k] == null ? '' : p[k])));
    const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 25000);
    return fetch(u, { method: 'POST', body, signal: ac ? ac.signal : undefined, keepalive: !!keep && String(body).length < 60000 }).then((r) => r.json()).then((r) => (r && typeof r === 'object' ? r : { ok: false, error: 'net' })).catch(() => ({ ok: false, error: 'net' })).finally(() => clearTimeout(tm));
  };
  /* Mã của máy này: số đang bị khóa vì có người gõ sai thì máy đã từng vào đúng vẫn lưu được (tk.gs tkOpen) */
  const may = () => { let d = raw.getItem.call(L, 'itts-tk-may'); if (!d) { d = [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, '0')).join(''); try { raw.setItem.call(L, 'itts-tk-may', d); } catch (e) { /* đầy */ } } return d; };
  const sha = async (s) => { if (!(window.crypto && crypto.subtle)) return ''; const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); };
  const dig = (v) => String(v || '').replace(/\D/g, '');
  const mark = (phone, pw) => sha('itts-tk|' + dig(phone) + '|' + String(pw));

  /* ---------- Gói dữ liệu của một tài khoản: { v, k: { khóa: chuỗi } } ---------- */
  const pack = (id) => { const k = {}, end = sfx(id); Object.keys(L).filter((x) => x.slice(-end.length) === end && KEYS.test(x.slice(0, -end.length))).sort().forEach((x) => { k[x.slice(0, -end.length)] = raw.getItem.call(L, x); });
    let s = JSON.stringify({ v: 1, k }); /* quá lớn thì bỏ bài thi thử đang làm dở trước, khóa và tiến độ luôn giữ */
    if (s.length > MAX * 4) { Object.keys(k).filter((x) => /^itts-mock-/.test(x)).forEach((x) => delete k[x]); s = JSON.stringify({ v: 1, k }); } return s; };
  const put = (id, k) => Object.keys(k || {}).forEach((x) => { if (KEYS.test(x) && typeof k[x] === 'string') raw.setItem.call(L, x + sfx(id), k[x]); });
  /* Học lâu, dữ liệu vượt sức chứa một dòng Sheet: nén lại (khoảng 5 lần nhỏ hơn). Đủ chỗ thì để nguyên cho máy cũ đọc được */
  const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  const nen = async (s) => { if (s.length <= MAX || !window.CompressionStream) return s; const u = new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); return JSON.stringify({ v: 1, z: b64(u) }); };
  const mo = async (s) => { const D = J(s); if (!D.z) return D; if (!window.DecompressionStream) return { loi: 1 }; const u = Uint8Array.from(atob(D.z), (c) => c.charCodeAt(0)); return J(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()); };
  const J = (s) => { try { return JSON.parse(s) || {}; } catch (e) { return {}; } };

  const uni = (a, b, key) => { const O = new Map(); (b || []).concat(a || []).forEach((x) => { const k = key(x), o = O.get(k); O.set(k, o && x && typeof x === 'object' ? Object.assign({}, o, x, o.ext || x.ext ? { ext: Math.max(+o.ext || 0, +x.ext || 0) } : {}) : x); }); return [...O.values()]; };
  const more = (a, b) => { if (!a) return b; if (!b) return a; if (!!a.done !== !!b.done) return a.done ? a : b; return JSON.stringify(b).length > JSON.stringify(a).length ? b : a; };
  /* a: máy này, b: máy chủ, g: bản lúc hai bên giống nhau lần cuối (phần nhỏ: hồ sơ, lộ trình, khóa). Chỉ một bên đổi thì lấy bên đổi; cả hai cùng đổi thì lấy máy này.
     Máy nào vừa bấm "Xóa tiến độ" sau cùng thì phần học theo máy đó */
  const E = (x) => JSON.stringify(x === undefined ? null : x);
  const pick = (a, b, g, k) => { const O = (x) => x && typeof x === 'object' && !Array.isArray(x), r = {}; Object.keys(Object.assign({}, b, a)).forEach((x) => { const u = (a || {})[x], v = (b || {})[x], w = (g || {})[x]; r[x] = g && E(u) === E(w) ? v : v === undefined || (g && E(v) === E(w)) ? u : u === undefined && !g ? v : k && O(u) && O(v) ? pick(u, v, w || undefined, k - 1) : u; if (r[x] === undefined) delete r[x]; }); return r; };
  /* Mỗi khóa một dòng (theo mã khóa): hai máy cùng tự mở một đơn thì vẫn là một, không cộng tháng hai lần */
  const items = (a, b, g) => { const K = (x) => x.cid || x.name, M = (L2) => new Map((L2 || []).map((x) => [K(x), x])), x = M(a), y = M(b), z = M(g); return [...new Set([...y.keys(), ...x.keys()])].map((k) => { const u = x.get(k), v = y.get(k), w = z.get(k); if (!u || !v) return u || v; const dg = (p, q) => +p.dong && !(+q.at > +p.dong) && +p.dong >= (+q.dong || 0); if (dg(u, v)) return u; if (dg(v, u)) return v; /* trung tâm đã thu hồi ở một máy: bản mua trước lúc đó ở máy khác không làm gói sống lại */ if (w && E(u) === E(w)) return v; if (w && E(v) === E(w)) return u; const n = (+u.at || 0) >= (+v.at || 0) ? u : v; return u.at === v.at ? Object.assign({}, v, u, u.ext || v.ext ? { ext: Math.max(+u.ext || 0, +v.ext || 0) } : {}) : n; }); };
  /* Ngày thi: gộp theo từng kỳ thi rồi mới tách lại examDate, examOf, examDates. Ba ô này gộp rời thì ngày của kỳ này lọt sang kỳ kia */
  const ngayThi = (r, a, b, g) => { const M = (s) => { const p = (s || {}).profile || {}; return p.examOf ? Object.assign({}, p.examDates, { [p.examOf]: p.examDate || '' }) : null; }, x = M(a), y = M(b); if (!x || !y) return;
    const D = pick(x, y, M(g), 0), e = r.profile.examOf; r.profile.examDate = D[e] || ''; delete D[e]; r.profile.examDates = D; };
  const merge = (a, b, g) => {
    const r = pick(a, b, g, 2); ngayThi(r, a, b, g); const ca = +a.clearedAt || 0, cb = +b.clearedAt || 0;
    if (ca !== cb) { const w = ca > cb ? a : b; ['lessons', 'tests', 'activity', 'lastLesson', 'clearedAt'].forEach((k) => { r[k] = w[k]; }); }
    else {
      r.lessons = {}; Object.keys(Object.assign({}, a.lessons, b.lessons)).forEach((k) => { r.lessons[k] = more((a.lessons || {})[k], (b.lessons || {})[k]); });
      r.tests = uni(a.tests, b.tests, (x) => (x && x.date) + '|' + (x && x.id)).sort((x, y) => (String(x.date) < String(y.date) ? 1 : -1)).slice(0, 50);
      r.activity = {}; Object.keys(Object.assign({}, a.activity, b.activity)).forEach((d) => { r.activity[d] = Math.max(+(a.activity || {})[d] || 0, +(b.activity || {})[d] || 0); });
    }
    if (a.qc || b.qc) r.qc = (+(a.qc || {}).luc || 0) >= (+(b.qc || {}).luc || 0) ? a.qc : b.qc; /* đồng ý gửi số điện thoại: lần chọn sau cùng thắng, rút lại ở một máy là rút ở mọi máy */
    delete r.xp; if (r.profile) delete r.profile.dailyGoal; /* bản lưu trước 24/12/2026 còn điểm kinh nghiệm */
    if (a.account || b.account) r.account = Object.assign({}, r.account, { items: items((a.account || {}).items, (b.account || {}).items, ((g || {}).account || {}).items) });
    /* Ngày Mentor trung tâm cấp: có ở một máy là giữ, vì mã đã đánh dấu nhận rồi thì không cấp lại */
    const ma = a.mentor || {}, mb = b.mentor || {}, da = +ma.dong || 0, db = +mb.dong || 0, T0 = Math.max(da, db);
    if (da !== db) r.mentor = Object.assign({}, da > db ? ma : mb); /* một máy đã nhận lệnh thu hồi Mentor: theo máy đó, chỉ thêm gói có sau lúc thu hồi */ if (da !== db) { const N = da > db ? mb : ma, K = (x) => [x.at, x.n, x.name].join('|'), co = new Set((r.mentor.buys || []).map(K)); r.mentor.buys = (r.mentor.buys || []).concat((N.buys || []).filter((x) => x && !x.cap && +x.at > T0 && !co.has(K(x)))); if (!r.mentor.unl && N.unl && +N.unl.at > T0) r.mentor.unl = N.unl; }
    if (r.mentor && (r.caps || r.afi)) { const B = (r.mentor.buys || []).slice(), vt = new Map(); B.forEach((x, i) => { if (x.cap) vt.set(x.cap, i); });
      [].concat(ma.buys || [], mb.buys || []).forEach((x) => { if (!x || !x.cap) return; const i = vt.get(x.cap); if (i == null) { if (da === db || +x.at > T0) { vt.set(x.cap, B.length); B.push(x); } } else if ((x.dong && !B[i].dong) || (x.thu && !B[i].thu && !B[i].dong)) B[i] = x; });
      r.mentor = Object.assign({}, r.mentor, { buys: B.filter((x) => !(x.afi && !x.thu && !x.dong && ((r.afi || {})[x.afi] || {}).off)) }); /* suất tài trợ đã thu hồi (afi.js): ngày được tặng mà chưa trừ thì bỏ */ }
    ['ownedCourses', 'orders'].forEach((k) => { if (Array.isArray(a[k]) || Array.isArray(b[k])) r[k] = uni(a[k], b[k], (x) => (x && typeof x === 'object' ? x.oid || x.id || JSON.stringify(x) : x)); });
    return r;
  };
  const h32 = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return s.length + '.' + (h >>> 0).toString(36); };
  /* Phần nhỏ giữ lại làm mốc so sánh cho lần gộp sau */
  const goc = (s) => { const o = Object.assign({}, J(s)); ['lessons', 'tests', 'activity', 'xp', 'orders'].forEach((k) => delete o[k]); return o; };
  /* Mốc của lần khớp máy chủ gần nhất: goc (phần nhỏ của itts-app-v1) và dấu băm từng khóa còn lại */
  const moc = (k) => { const kh = {}; Object.keys(k || {}).forEach((x) => { if (x !== 'itts-app-v1' && x !== 'itts-ord-wait') kh[x] = h32(k[x]); }); return { goc: goc((k || {})['itts-app-v1']), kh }; };
  /* Gộp bản máy chủ R vào máy này (id), m: mốc cũ, sua: máy này có thay đổi chưa gửi. Khóa nào máy này không đổi từ mốc thì theo máy chủ, kể cả khi máy chủ đã xóa */
  const ghep = (id, R, m, sua) => {
    const lay = (x) => raw.getItem.call(L, x + sfx(id)), k = Object.assign({}, R), g = (m && m.goc) || null, kh = (m && m.kh) || {}, end = sfx(id), xoa = [];
    const co = Object.keys(L).filter((x) => x.slice(-end.length) === end).map((x) => x.slice(0, -end.length)).filter((x) => KEYS.test(x) && x !== 'itts-app-v1' && x !== 'itts-ord-wait');
    co.forEach((x) => { const moiO = sua && h32(lay(x)) !== kh[x]; if (moiO) delete k[x]; else if (!(x in k) && x in kh && !CHON.includes(x)) xoa.push(x); /* CHON không bao giờ bị xóa; máy chủ thiếu là do máy còn chạy bản app cũ gửi lên */ });
    if (sua) Object.keys(k).forEach((x) => { if (x in kh && lay(x) == null && !CHON.includes(x)) delete k[x]; }); /* máy này vừa xóa (vd nộp xong đề đang làm dở) */
    if (sua && R['itts-app-v1'] && lay('itts-app-v1')) { const r = merge(J(lay('itts-app-v1')), J(R['itts-app-v1']), g);
      /* Suất tài trợ đã đóng ở một máy (thu hồi) thì không sống lại vì bản cũ của máy khác */
      ((r.account || {}).items || []).forEach((i) => { const S = i.afi && (r.afi || {})[i.afi]; if (S && S.off) { i.months = 0; i.ext = 0; i.bundle = ''; delete i.afi; } }); k['itts-app-v1'] = JSON.stringify(r); }
    /* Đơn chuyển khoản đang chờ: gộp theo mã đơn, đơn đã mở quyền lợi rồi thì thôi chờ */
    { const W = (s) => { const x = J(s); return Array.isArray(x) ? x : []; }, xong = new Set((J(k['itts-app-v1'] || lay('itts-app-v1')).orders || []).map((o) => o.oid).filter(Boolean)), w = uni(W(lay('itts-ord-wait')), W(R['itts-ord-wait']), (x) => x.oid).filter((x) => x && !xong.has(x.oid)); if (w.length || lay('itts-ord-wait')) k['itts-ord-wait'] = JSON.stringify(w.slice(-10)); }
    put(id, k); xoa.forEach((x) => raw.removeItem.call(L, x + sfx(id)));
  };
  A.tkMerge = merge; /* bộ kiểm gọi thẳng */

  /* ---------- Đăng nhập, tạo tài khoản, đổi mật khẩu (login.js) ---------- */
  /* Nút Nhắn Zalo trên thẻ báo thu hồi, tạm khóa (login.js dùng chung). Nằm trước A.tk vì khách chưa đăng nhập thì file dừng ngay sau đó */
  const hoiTT = () => (A.zaloNum && A.zaloNum() ? { action: { label: T('thuHoi', 'Nhắn Zalo'), fn: () => A.zaloGo(T('thuHoiChu', 'tài khoản học trên app'), [], '', { ask: T('thuHoiAsk', 'mình cần hỏi về tài khoản học trên app'), end: T('thuHoiEnd', 'Trung tâm xem giúp mình nhé.') }) } } : {});
  const MA_SAI = /^ma(|tat|het|day)$/;
  /* Câu báo mã giới thiệu không dùng được, chung cho ô ở hộp Tạo tài khoản và thẻ báo sau khi đăng nhập */
  A.maErr = (e) => (e === 'matat' ? T('maTat', 'Mã này đã ngừng nhận.') : e === 'mahet' ? T('maHet', 'Mã này đã hết hạn nhập.') : e === 'maday' ? T('maDay', 'Mã này đã đủ số người dùng.') : e === 'net' ? T('maNet', 'Chưa kiểm tra được mã vì mạng trục trặc. Bạn thử lại nhé.') : T('maSai', 'Mã chưa đúng. Bạn xem lại hoặc để trống ô này.'));
  A.tk = { hoiTT: () => hoiTT(),
    mark,
    /* Tài khoản chưa có trên máy, hoặc mật khẩu khác bản trên máy: hỏi máy chủ. '' là vào được */
    async login(phone, pw) {
      const p = dig(phone); if (!/^0\d{9}$/.test(p)) return 'no'; const pk = await mark(p, pw), r = pk ? await send('get', { phone: p, pk, vao: 1 }) : { error: 'net' };
      if (!r.ok) { if (r.error === 'khoa') A.tk.ly = r.ly || ''; return r.error || 'net'; }
      const D0 = await mo(r.data); if (D0.loi) return 'cu'; const id = au.adopt({ phone: p, name: r.name, pw, sk: pk, at: r.at }), D = D0.k || {}, mk = 'itts-tk' + sfx(id), m0 = J(raw.getItem.call(L, mk)), co = raw.getItem.call(L, 'itts-app-v1' + sfx(id));
      ghep(id, D, m0, !!co); raw.setItem.call(L, mk, JSON.stringify(Object.assign({ rev: r.rev, sig: '', tam: r.tam || 0 }, moc(D)))); au.enter(id); return '';
    },
    /* Trước khi tạo tài khoản: số này đã có ai dùng chưa. '' là tạo được (kể cả khi mất mạng: máy này tạo trước, lần sau lưu bù) */
    async taken(phone, pw) { const pk = await mark(phone, pw), r = pk ? await send('get', { phone: dig(phone), pk }) : {}; return r.ok || /^(pass|lock|khoa)$/.test(r.error) ? 'co' : ''; },
    /* Trung tâm đang tạm khóa, máy này đã biết ở lần đồng bộ trước: đăng nhập phải hỏi máy chủ, không vào bằng bản trên máy */
    /* Mã giới thiệu (ITTs...): hỏi trước khi tạo tài khoản. '' là dùng được, khác '' là tên lỗi (ma, matat, mahet, maday, net) */
    async ma(v) { const r = await send('ma', { ma: v, xem: 1 }); return r.ok ? '' : MA_SAI.test(r.error) ? r.error : 'net'; },
    khoa(phone) { const u = JSON.parse(L.getItem('itts-accounts') || '[]').find((x) => dig(x.phone) === dig(phone)); return !!u && !!J(raw.getItem.call(L, 'itts-tk' + sfx(u.id))).khoa; },
    async pass(old, nw) { const u = au.user(); if (!u || !u.phone || !u.sk) return; /* chưa đưa lên máy chủ thì chỉ đổi trên máy này */ const pk = u.sk, nk = await mark(u.phone, nw); if (!nk) return; au.setSk(nk, pk); await fix(); const k = 'itts-tk' + sfx(au.who), m = J(raw.getItem.call(L, k)); if (m.tam || m.sai) { delete m.tam; delete m.sai; raw.setItem.call(L, k, JSON.stringify(m)); } if (A.rerenderView) A.rerenderView(); }
  };
  const lyGon = (s) => String(s || '').trim().replace(/[.\s]+$/, '');
  /* Câu báo lỗi đăng nhập, dùng chung hộp đăng nhập và hộp nhập lại */
  A.tkErr = (e) => (e === 'pass' ? T('tkBad', 'Mật khẩu chưa đúng. Quên mật khẩu thì bạn nhắn Zalo cho trung tâm để đặt lại nhé.') : e === 'lock' ? T('tkLock', 'Mật khẩu sai quá nhiều lần. Bạn thử lại sau 1 giờ, hoặc nhắn trung tâm nhé.') : e === 'het' ? T('tkHet', 'Mật khẩu tạm đã hết hạn. Bạn nhắn trung tâm để lấy mật khẩu mới nhé.') : e === 'khoa' ? A.uiTx('tkKhoa', { ly: lyGon(A.tk.ly) }) : e === 'cu' ? T('tkCu', 'Trình duyệt này cũ quá, chưa mở được tài khoản của bạn. Bạn cập nhật trình duyệt rồi thử lại nhé.') : T('tkNet', 'Chưa kiểm tra được số điện thoại này vì mạng trục trặc. Bạn thử lại nhé.'));
  /* Đổi mật khẩu lúc mất mạng: giữ dấu cũ (osk), có mạng thì báo máy chủ */
  const fix = async () => { const u = au.user(); if (!u || !u.osk) return true; const r = await send('pass', { phone: u.phone, pk: u.osk, nk: u.sk }); if (r.ok || r.error === 'none' || r.error === 'pass') { au.setSk(u.sk, ''); return true; } return false; };

  /* ---------- Tự đồng bộ của người đang đăng nhập ---------- */
  const me = au.user(); if (au.sample) try { sessionStorage.removeItem('itts-ma-cho'); } catch (e) { /* bỏ qua */ } if (!me || au.sample || !me.phone) return;
  const MK = 'itts-tk' + sfx(au.who), meta = () => J(raw.getItem.call(L, MK)), setMeta = (m) => { try { raw.setItem.call(L, MK, JSON.stringify(m)); } catch (e) { /* đầy */ } };
  let busy = null, again = false, upAt = 0, hoi = 0;
  /* Trang Học viên ở admin đọc câu này để lọc còn hạn, hết hạn (tk.gs tkTinh, hoc-vien.ts tinhTrang tìm ngày dạng 30/06/2027 và "Mentor 3 ngày"): đổi cách viết thì đổi cả hai nơi đó */
  const what = () => { try { const M = A.mentor(); return A.units().filter((u) => !u.demo).sort((a, b) => b.left - a.left).slice(0, 5).map((u) => u.title + (u.wait ? ', ' : ' đến ') + A.endTx(u)).concat(M.uLeft > 0 ? 'Mentor đến ' + A.fmtDate(M.uEnd) : [], M.left > 0 ? 'Mentor ' + M.left + ' ngày' : []).join('; '); } catch (e) { return ''; } };
  const app = () => raw.getItem.call(L, 'itts-app-v1' + sfx(au.who));
  /* Đang làm bài thì chưa vẽ lại dưới tay học viên: dữ liệu đã ghi, rời bài là thấy */
  const inWork = () => /\/buoi-\d+|\/(thi-thu|luyen-tap)\/(?!kho-de-)./.test(A.loc.hash) || !!(A.guardMsg && A.guardMsg());
  const adopt = (D, both, m) => {
    const now = J(app());
    const own0 = JSON.stringify(now.ownedCourses || []), co = [A.coK(), au.chon('itts-phong')]; ghep(au.who, D.k || {}, m, both); A.store.reload();
    if (A.coK() !== co[0]) A.coChuLai(); if (au.chon('itts-phong') !== co[1]) A.phongLai(); /* máy kia đổi cỡ chữ, phông */
    const giu = !!(A.sauDongBo && A.sauDongBo()) || CHON.some((x) => L.getItem(x) != null && !(x in (D.k || {}))); /* màn học đang mở: phần đang làm trên máy này ghi lại ngay, khác bản máy chủ thì phải gửi lên */
    /* Có thêm khóa từ máy kia: tải lại trang để mở khóa ở mọi chỗ; đang làm bài thì lần mở sau */
    if (JSON.stringify(A.store.get().ownedCourses || []) !== own0 && !inWork() && !document.querySelector('.dlg-back')) { setTimeout(() => location.reload(), 0); return giu; }
    if (!inWork() && A.reroute && document.getElementById('app')) { const f = document.activeElement; if (!(f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)) && !document.querySelector('.dlg-back')) A.reroute(); }
    return giu;
  };
  /* Máy chủ không nhận mật khẩu của máy này: thôi gửi (gửi mãi thì khóa cả số), hiện thẻ xin nhập lại (A.tkNote) */
  const VAO = 'itts-tk-vao', vua = () => raw.getItem.call(L, VAO) === au.who;
  const bad = (r) => { if (r.error === 'khoa') { /* trung tâm tạm khóa: đăng xuất, bài chưa gửi vẫn nằm trên máy. Đang làm bài thì đợi xong */ if (inWork()) return; setMeta(Object.assign(meta(), { khoa: 1 })); thoat.call(au); try { sessionStorage.setItem('itts-bye', 'khoa'); sessionStorage.setItem('itts-bye-ly', lyGon(r.ly)); } catch (e) { /* bỏ qua */ } return; } if (r.error === 'dev') { /* tài khoản đã đăng nhập ở 3 thiết bị khác: đăng xuất máy này, bài chưa gửi vẫn nằm trên máy, đăng nhập lại là gộp. Đang làm bài thì đợi xong */ if (inWork()) return; thoat.call(au); try { sessionStorage.setItem('itts-bye', 'dev'); } catch (e) { /* bỏ qua */ } return; } const m = meta(), l0 = m.loi || ''; m.loi = r.error === 'pass' || r.error === 'lock' || r.error === 'big' ? r.error : ''; if (r.error === 'pass') m.sai = (au.user() || {}).sk; if (m.loi !== l0) { setMeta(m); if (!inWork() && A.rerenderView && !document.querySelector('.dlg-back')) A.rerenderView(); } };
  /* Trung tâm cấp khóa, ngày Mentor từ trang quản trị (tk.gs act cap): mỗi mã nhận một lần, ghi nhớ ở store.caps nên máy thứ hai không cộng lần nữa. Giờ cấp lấy của máy chủ để hai máy ra cùng một hạn */
  const nhanCap = (L) => {
    const st = A.store.get(), co = st.caps || {}, laThu = (c) => !!(c.thu && (c.thu.loai === 'mentor' || A.packPath(c.thu.kt).length)), moi = (Array.isArray(L) ? L : []).filter((c) => c && c.id && !co[c.id] && (laThu(c) || (!(+c.thang > 0) || A.packPath(c.kt).length) && (+c.thang > 0 || +c.ngay > 0 || +c.mm > 0))).sort((a, b) => a.at - b.at); if (!moi.length || !A.afi || !A.afi.moCap) return false;
    moi.forEach((c) => { st.caps = Object.assign({}, st.caps, { [c.id]: +c.at || 1 }); if (c.thu) A.thuHoi(c); else A.afi.moCap(c); }); A.store.save();
    if (moi.some((c) => c.thu)) document.querySelectorAll('.toast').forEach((x) => { if (x._key === 'cap') x._close(true); }); /* thẻ "vừa mở cho bạn" còn trên màn thì gỡ */
    moi.filter((c) => c.thu).forEach((c) => A.toast(A.uiTx('thuGot', { gi: A.thuTen(c.thu), ly: lyGon(c.ly) }), Object.assign({ type: 'warn', sticky: true, key: 'thu-' + c.thu.loai }, hoiTT())));
    const cap = moi.map((c, i) => { const bo = (l) => moi.slice(i + 1).some((x) => x.thu && x.thu.loai === l && (l === 'mentor' || A.packOf(x.thu.kt).includes(c.kt))); return Object.assign({}, c, { thang: bo('app') ? 0 : c.thang, ngay: bo('mentor') ? 0 : c.ngay, mm: bo('mentor') ? 0 : c.mm }); }).filter((c) => !c.thu && (+c.thang > 0 || +c.ngay > 0 || +c.mm > 0)) /* cấp rồi thu hồi luôn trong cùng lượt nhận: chỉ báo thu hồi */, c = cap[cap.length - 1] || {}, G = [+c.thang > 0 ? T('capApp', '{thang} tháng học {goi}').replace('{thang}', c.thang).replace('{goi}', A.packName(c.kt)) : '', +c.mm > 0 ? T('capMm', '{thang} tháng Mentor').replace('{thang}', c.mm) : '', +c.ngay > 0 ? T('capMt', '{ngay} ngày Mentor').replace('{ngay}', c.ngay) : ''].filter(Boolean).join(', ');
    if (cap.length) A.toast(T('capGot', 'The Tutors vừa mở cho bạn {gi}.').replace('{gi}', G), { type: 'ok', sticky: true, key: 'cap' }); if (!inWork() && A.rerenderView && !document.querySelector('.dlg-back')) A.rerenderView(); return true;
  };
  /* Mã giới thiệu nhập ở hộp Tạo tài khoản, hoặc mở link ?ma= khi đã đăng nhập: chờ tài khoản lên máy chủ rồi xin mở gói. Mất mạng thì giữ, lần sau xin tiếp. Máy chủ tự kiểm mã, mỗi số một lần (ma.gs) */
  const MAK = 'itts-ma' + sfx(au.who), maCho = () => raw.getItem.call(L, MAK) || '';
  try { const v = sessionStorage.getItem('itts-ma-cho'); if (v) { raw.setItem.call(L, MAK, v); sessionStorage.removeItem('itts-ma-cho'); } sessionStorage.removeItem('itts-ma-mo'); } catch (e) { /* bỏ qua */ }
  const dongMa = () => document.querySelectorAll('.toast').forEach((x) => { if (x._key === 'cap' || x._key === 'ma') x._close(true); });
  /* Chưa xin được (mất mạng ở bất kỳ bước nào): mỗi lần mở app báo một lần, có nút thử lại */
  let daBao = false; const treoMa = () => { if (!maCho() || daBao) return; daBao = true; dongMa(); A.toast(T('maLau', 'Chưa mở được khóa theo mã {ma}. App tự thử lại khi có mạng.').replace('{ma}', maCho()), { type: 'warn', sticky: true, key: 'ma', action: { label: T('maThuLai', 'Thử lại'), fn: () => { daBao = false; dangMo(); sync(); } } }); };
  const dangMo = () => A.toast(T('maDang', 'App đang mở khóa theo mã {ma}…').replace('{ma}', maCho()), { type: 'info', sticky: true, key: 'cap' });
  const nhanMa = async (u) => {
    const v = maCho(); if (!v) return false; const r = await send('ma', { phone: u.phone, pk: u.sk, ma: v }); if (!r.ok && /^(net|busy)$/.test(r.error)) return false;
    raw.removeItem.call(L, MAK); dongMa(); if (r.ok && nhanCap(r.cap)) return true;
    if (r.ok) { if (r.roi) A.toast(T('maRoi', 'Tài khoản này đã dùng mã {ma} rồi. Mỗi tài khoản dùng một lần.').replace('{ma}', v), { type: 'warn', key: 'ma' }); }
    else A.toast(MA_SAI.test(r.error) ? A.maErr(r.error) : T('maHong', 'Chưa mở được khóa theo mã {ma}. Bạn nhắn trung tâm để được hỗ trợ.').replace('{ma}', v), Object.assign({ type: 'warn', sticky: true, key: 'ma' }, hoiTT()));
    return false;
  };
  const run = async (keep) => {
    const u = au.user(); if (!url() || !u || !u.sk || meta().sai === u.sk) return;
    if (!await fix()) return;
    hoi = Date.now(); const m = meta(); delete m.sai; let s = pack(au.who), dirty = h32(s) !== m.sig;
    if (!keep || !m.rev) { const r = await send('get', { phone: u.phone, pk: u.sk, rev: m.rev || 0, ...(vua() ? { vao: 1 } : {}) }); if (r.ok) raw.removeItem.call(L, VAO);
      if (r.ok && !r.same) { const D = await mo(r.data); if (D.loi) return; s = pack(au.who); dirty = h32(s) !== m.sig; const hoc = () => { const a = J(app()); return E([a.lessons, a.tests]); }, h0 = hoc(), giu = adopt(D, dirty, m); if (m.rev && hoc() !== h0 && !inWork() && !(r.cap || []).length) A.toast(T('tkPull', 'Đã lấy bài bạn vừa học ở máy khác.'), 'ok'); /* máy kia chỉ đổi cỡ chữ, bé... thì không báo */ m.rev = r.rev; s = pack(au.who); Object.assign(m, moc(D.k)); if (giu) dirty = true; else if (!dirty) m.sig = h32(s); m.tam = r.tam || 0; m.loi = ''; m.luc = Date.now(); setMeta(m); }
      else if (r.ok) { if (m.loi || !!m.tam !== !!r.tam) { m.loi = ''; m.tam = r.tam || 0; setMeta(m); } }
      else if (r.error !== 'none') { bad(r); return; }
      if (r.ok && nhanCap(r.cap)) { s = pack(au.who); dirty = h32(s) !== m.sig; }
      /* Tài khoản chưa chọn cỡ chữ, phông: nhận lựa chọn đang dùng trên máy này. Làm sau khi hỏi máy chủ để không đè lựa chọn ở máy khác */
      CHON.forEach((x) => { const v = au.chon(x); if (v && L.getItem(x) == null) { L.setItem(x, v); s = pack(au.who); dirty = true; } }); }
    for (let i = 0; dirty && i < 3; i++) {
      s = pack(au.who); const r = await send('up', { phone: u.phone, pk: u.sk, name: u.name, rev: m.rev || 0, what: what(), nhan: Object.keys(A.store.get().caps || {}).slice(-60).join(','), data: await nen(s) }, keep);
      if (r.ok) { m.rev = r.rev; m.sig = h32(s); Object.assign(m, moc(J(s).k)); m.loi = ''; m.luc = upAt = Date.now(); setMeta(m); if (nhanCap(r.cap)) { again = true; dirty = true; continue; } break; }
      if (r.error === 'old') { const D = await mo(r.data); if (D.loi) return; adopt(D, true, m); m.rev = r.rev; Object.assign(m, moc(D.k)); setMeta(m); continue; }
      bad(r); return;
    }
    if (!keep && maCho() && await nhanMa(u)) again = true; /* gửi ngay phần vừa mở lên máy chủ */
  };
  /* Đang gửi dở mà gọi tiếp: xong lượt này chạy thêm lượt nữa, ai gọi cũng chờ tới lượt cuối */
  const sync = (keep) => { if (busy) { again = true; return busy; } busy = (async () => { try { do { again = false; await run(keep); } while (again); if (!keep) treoMa(); } finally { busy = null; } })(); return busy; };
  /* Kèm theo câu hỏi, lượt xếp hàng gặp Mentor: máy chủ xem tài khoản này có gói Mentor hay không (mentor.gs mqQuyen). Khách, tài khoản mẫu: không có gì để gửi */
  A.tk.kem = () => { const u = au.user(); return url() && u && u.sk ? { phone: u.phone, pk: u.osk || u.sk /* đổi mật khẩu lúc mất mạng: máy chủ còn biết dấu cũ */, dev: may(), dv: 1 } : {}; };
  A.tk.sync = sync;
  A.tk.savedAt = () => +meta().luc || 0;
  const dirtyNow = () => h32(pack(au.who)) !== meta().sig;
  if (maCho() && url() && me.sk) setTimeout(() => { if (!daBao && maCho()) dangMo(); }, 100);
  setTimeout(() => { sync(); }, maCho() ? 200 : 1500);
  setInterval(() => { if (!document.hidden && Date.now() - upAt > 12e4 && dirtyNow()) sync(); }, 6e4);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (Date.now() - upAt > 15e3 && dirtyNow()) sync(true); } else if (Date.now() - hoi > 6e4) sync(); /* mở lại app liên tục thì không hỏi máy chủ mỗi lần */ });
  /* Rời một buổi học, một đề: lưu ngay */
  let truoc = inWork(); window.addEventListener('hashchange', () => { const n = inWork(); if (truoc && !n) setTimeout(() => { if (dirtyNow()) sync(); }, 800); else if (!n && Date.now() - hoi > 6e4) sync(); /* sang trang khác, hơn một phút chưa hỏi: lấy bài vừa học ở máy kia */ truoc = n; });
  /* Có đơn mới, khóa mới: lưu ngay, không chờ nhịp */
  let own = ''; const sig = () => { const s = A.store.get(); return JSON.stringify([(s.account || {}).items, s.orders, (A.ordWaits ? A.ordWaits() : []).map((w) => w.oid + (w.off ? '-' : '')), /* lựa chọn của người học: bé, mục tiêu, ngày thi, chặng bắt đầu, giờ học, tour đã xem; sang máy khác phải có ngay */ s.buddy, s.buddyNames, (s.profile || {}).mute, (s.profile || {}).goals, (s.profile || {}).examDate, (s.profile || {}).examDates, (s.profile || {}).starts, (s.plan || {}).mins, (s.plan || {}).wd, localStorage.getItem('itts-goal'), localStorage.getItem('itts-tour-state'), localStorage.getItem('itts-co-chu'), localStorage.getItem('itts-phong')]); };
  setTimeout(() => { own = sig(); if (!busy && dirtyNow()) sync(); /* đổi trong mấy giây đầu, sau lượt đồng bộ mở app */ setInterval(() => { const n = sig(); if (n !== own) { own = n; sync(); } }, 3000); }, 2500);
  /* Đăng xuất, đổi người: lưu lần cuối rồi mới thoát (chờ tối đa 6 giây) */
  const thoat = au.logout; au.logout = function () { if (!url() || !dirtyNow()) return thoat.call(au); A.toast(T('tkSaving', 'Đang lưu tiến độ…')); return Promise.race([sync(), new Promise((r) => setTimeout(r, 6000))]).then(() => 0, () => 0).then(() => { let d = ''; try { d = sessionStorage.getItem('itts-bye'); } catch (e) { /* bỏ qua */ } if (d !== 'dev' && d !== 'khoa') thoat.call(au); }); /* 'dev': lượt đồng bộ vừa đăng xuất máy này rồi */ };

  /* ---------- Thẻ nhắc ở Trang chủ, Hồ sơ: máy này chưa lưu được lên tài khoản, hoặc đang dùng mật khẩu tạm ---------- */
  /* nha: Trang chủ không hiện lời mời lưu (anh 30/12/2026), tài khoản cũ lưu ở Hồ sơ; thẻ báo lỗi lưu, sai mật khẩu, mật khẩu tạm vẫn hiện cả hai nơi */
  A.tkNote = (nha) => {
    const u = au.user(), m = meta(); if (!url() || !u || (nha && !u.sk)) return ''; const esc = A.esc, icon = A.icon || {};
    const k = !u.sk ? ['tkNew', 'Lưu tiến độ lên tài khoản để học tiếp được trên máy khác.', 'tkNewBtn', 'Lưu'] : m.sai === u.sk ? ['tkPass', 'Mật khẩu của số này đã đổi ở máy khác. Máy này chưa lưu được tiến độ mới.', 'tkPassBtn', 'Nhập lại'] : m.loi ? ['tkSaveErr', 'Tiến độ mới đang nằm trên máy này, chưa lưu lên tài khoản được. Bạn nhắn trung tâm để được hỗ trợ.', '', ''] : m.tam ? ['tkTam', 'Bạn đang dùng mật khẩu tạm. Đổi ngay để còn vào được trên máy khác.', 'passT', 'Đổi mật khẩu'] : null;
    if (m.tam && k && k[0] === 'tkTam' && A.passDlg && sessionStorage.getItem('itts-tam') !== u.phone) setTimeout(() => { if (!au.user() || sessionStorage.getItem('itts-tam') === u.phone || document.querySelector('.dlg-back')) return; sessionStorage.setItem('itts-tam', u.phone); A.passDlg(true); }, 600); /* vào bằng mật khẩu tạm: mời đặt mật khẩu mới ngay */
    return k ? `<div class="exp-note warn" role="status"><span class="exp-ic" aria-hidden="true">${icon.lock ? icon.lock(20) : ''}</span><p>${esc(T(k[0], k[1]))}</p>${k[2] ? `<button type="button" class="btn btn-sm b-o" ${k[0] === 'tkTam' ? 'data-passdlg="tam"' : 'data-tkre'}>${esc(T(k[2], k[3]))}</button>` : ''}</div>` : '';
  };
  const lai = () => A.dialog({ title: A.esc(T('tkReT', 'Nhập mật khẩu')), cls: 'dlg-sm', html: `<form class="stack lg-form gap-3" data-tkform novalidate><p class="muted">${A.esc(T('tkReS', 'Mật khẩu của tài khoản {sdt}').replace('{sdt}', au.user().phone))}</p><div class="field"><label for="tk-pw">${A.esc(T('loginPass', 'Mật khẩu'))}</label><input id="tk-pw" type="password" autocomplete="current-password"></div><p class="er-err" role="alert" hidden></p><button type="submit" class="btn b-r">${A.esc(T('tkReGo', 'Tiếp tục'))}</button></form>` });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-tkre]'); if (b) { e.preventDefault(); lai(); } });
  document.addEventListener('submit', (e) => { const f = e.target; if (!f.matches || !f.matches('[data-tkform]')) return; e.preventDefault(); e.stopPropagation();
    const pw = f.querySelector('input').value, er = f.querySelector('.er-err'), noi = (t) => { er.hidden = !t; er.textContent = t; f.querySelector('.field').classList.toggle('er-bad', !!t); }; if (!pw) return noi(T('tkReNone', 'Bạn nhập mật khẩu nhé.'));
    const cu = !au.user().sk; /* tài khoản tạo từ trước, máy chủ chưa có: mật khẩu phải đúng với máy này */
    A.busyBtn((async () => { const p = me.phone, pk = await mark(p, pw), r = pk ? await send('get', { phone: p, pk, vao: 1 }) : { error: 'net' };
      if (r.error === 'none' && cu && !au.samePw(pw)) return noi(T('tkBad', 'Mật khẩu chưa đúng.'));
      if (r.error === 'khoa') A.tk.ly = r.ly || ''; if (!r.ok && r.error !== 'none') return noi(A.tkErr(r.error));
      au.adopt({ phone: p, name: me.name, pw, sk: pk, at: me.at }); const m = meta(); delete m.sai; m.loi = ''; m.tam = r.tam || 0; setMeta(m); await sync(); const x = f.closest('.dlg').querySelector('.dlg-x'); if (x) x.click(); A.toast(T('tkReOk', 'Xong, tiến độ đã lưu lên tài khoản.'), { type: 'ok' }); if (A.rerenderView) A.rerenderView();
    })(), f.querySelector('button')); }, true);
})(window.App);
