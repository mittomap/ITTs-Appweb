/* Nội dung chỉnh từ trang quản trị.
   - window.ITTS_CONTENT (file content-data.js ở thư mục gốc): bản đã xuất bản, áp cho mọi học viên.
   - localStorage 'itts-admin-draft': bản nháp của người quản trị, chỉ áp trên máy đó khi bật xem trước.
   Chạy sau mọi file dữ liệu và trước app.js, nên lần vẽ đầu tiên đã dùng nội dung mới. */
(function (A) {
  const KEYS = ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'EXAMS', 'PATHS', 'COURSE_MAP', 'VSTEP_FORMAT', 'VSTEP_LEVELS', 'LEVEL_COLORS',
    'PRACTICE', 'MOCKS', 'QTYPES', 'VTOPICS', 'CHEP', 'VOCAB_TOPICS', 'WORD_PIC', 'TOPIC_ART', 'POS',
    'MODULES', 'PIC_SETS', 'SHADOW', 'PHRASES', 'COPY_EXTRA',
    'APP_PLANS', 'PROMOS', 'UPSELL', 'EARLY', 'AFI', 'HOMEWORK', 'ASSIST', 'CONSULT', 'MENTOR_ROOM', 'MENTOR', 'MENTOR_UNITS', 'TUTOR', 'CAMPS', 'MODULE_PRICE', 'MODULE_OFF', 'MODULE_ALL', 'MAIN_COURSE',
    'BUDDIES', 'BUBBLES', 'EXAM_CENTERS', 'EXAM_REG',
    'APTIS_FORMAT', 'TOEIC_FORMAT', 'RULES', 'DISPLAY', 'PAYMENT', 'LESSON_RANKS', 'COURSE_TITLES', 'UI_TEXT', 'UI_EDITS', 'TOUR', 'ADMIN_TOUR', 'MENTOR_TOUR', 'ADMIN_GUIDES', 'NHAN_SU', 'HINTS', 'DIFFS', 'REPORT_REASONS', 'REG_PURPOSES', 'CONTACT', 'GOAL'];
  const clone = (v) => JSON.parse(JSON.stringify(v));
  A.CONTENT_KEYS = KEYS;
  /* Kiểm tra hình dạng dữ liệu trước khi áp: bản nháp/bản xuất bản hỏng (sửa tay, bản cũ) thì bỏ khóa đó, dùng nội dung gốc, không làm trắng trang */
  const kind = (v) => (Array.isArray(v) ? 'arr' : v === null ? 'null' : typeof v);
  const isO = (v) => kind(v) === 'object', isA = Array.isArray, every = (a, f) => isA(a) && a.every(f);
  const SHAPE = {
    ASSIST: (v) => isO(v) && every(v.faq, (f) => isO(f) && typeof f.id === 'string'),
    MENTOR_UNITS: (v) => isO(v) && ['day', 'week', 'month'].every((x) => !v[x] || isO(v[x])), TUTOR: (v) => isO(v) && (!v.goals || isA(v.goals)) && (!v.gifts || isA(v.gifts)), CAMPS: (v) => every(v, isO),
    GOAL: (v) => isO(v) && (!v.addons || isA(v.addons)) && (!v.test || isO(v.test)),
    VSTEP_SESSIONS: (v) => every(v, (s) => isO(s) && every(s.parts, (p) => isO(p) && every(p.pages, (g) => isO(g) && typeof g.kind === 'string'))),
    COURSE_SESSIONS: (v) => isO(v) && Object.values(v).every((ss) => every(ss, (s) => isO(s) && typeof s.id === 'string' && every(s.parts, (p) => isO(p) && every(p.pages, (g) => isO(g) && typeof g.kind === 'string')))),
    MOCKS: (v) => every(v, (m) => isO(m) && typeof m.id === 'string' && (m.secs ? every(m.secs, (s) => isO(s) && typeof s.k === 'string' && every(s.parts, (p) => isO(p) && typeof p.type === 'string' && (p.type !== 'qt' || every(p.qs, isO))))
      : isO(m.L) && isA(m.L.p1) && isA(m.L.p2) && isA(m.L.p3) && every(m.R, (r) => isO(r) && isA(r.qs) && isA(r.text)) && every(m.W, isO) && every(m.S, isO))),
    PRACTICE: (v) => every(v, (t) => isO(t) && typeof t.id === 'string' && typeof t.skill === 'string' && (t.skill !== 'mixed' || (every(t.blocks, (b) => isO(b) && typeof b.skill === 'string' && (b.qs ? isA(b.qs) : b.skill === 'writing' ? isA(b.checks) : isA(b.stages)))))),
    COURSES: (v) => every(v, (c) => isO(c) && typeof c.id === 'string'),
    SYLLABUS: (v) => isO(v) && Object.values(v).every((rows) => every(rows, isA))
  };
  const DEF0 = {}; KEYS.forEach((k) => { DEF0[k] = kind(A[k]); });
  /* Bản đóng gói (index.html, mentor.html): khóa nằm ở gói tải sau (scripts/chia-goi.js). Bản xuất bản, bản nháp áp lúc này được ghi lại ở GHI,
     gói tới thì A.contentLate đặt nội dung gốc rồi áp lại đúng thứ tự, kết quả như khi mọi thứ nạp cùng lúc */
  const KHO = ['VTOPICS', 'CHEP'], GON = KHO.concat('MOCKS'); /* kho lớn lấy từ OLMS (scripts/olms/kho.js), gói 'khotu', 'khochep' */
  const SAU = new Set(window.ITTS_GOI ? (A.GOI_SAU_KEYS || []).concat(KHO) : []), GHI = window.ITTS_GOI ? {} : null, DE = new Set(['PRACTICE', 'MOCKS']);
  A.contentOK = (k, v) => { try { return v !== undefined && (DEF0[k] === 'undefined' || kind(v) === DEF0[k]) && (!SHAPE[k] || SHAPE[k](v)); } catch (e) { return false; } };
  /* Question template theo đặc tả: nội dung cũ (kind type, mc Đúng/Sai…) chuyển sang dạng mới trước khi dùng */
  const mig = () => { if (A.qt) A.qt.migrateAll(A); };
  mig();
  if (window.ITTS_ADMIN) { A.CONTENT_DEFAULTS = {}; KEYS.forEach((k) => { if (A[k] !== undefined) A.CONTENT_DEFAULTS[k] = clone(A[k]); }); }
  /* Bản nháp chỉ giữ buổi đã sửa: buổi giống nội dung gốc cất bằng dấu { _g: mã buổi }, khóa giống hết thì cất '='. Nội dung các khóa hơn 5 triệu ký tự,
     cất nguyên thì vượt bộ nhớ trình duyệt và không lưu được gì. Buổi không sửa vì thế cũng tự theo nội dung gốc mới (vd bài vừa kéo từ OLMS).
     Mở trong app khi nội dung gốc còn là khung (__stub) thì ghép tạm bằng khung, gói nội dung tới thì ghép lại (sessionsload.js) */
  const BGOC = window.ITTS_ADMIN ? A.CONTENT_DEFAULTS : { VSTEP_SESSIONS: A.VSTEP_SESSIONS, COURSE_SESSIONS: Object.assign({}, A.COURSE_SESSIONS), VTOPICS: A.VTOPICS, CHEP: A.CHEP, MOCKS: A.MOCKS };
  const goiL = (L, B) => { if (!isA(L) || !isA(B)) return L; const M = {}; B.forEach((s) => { M[s.id] = JSON.stringify(s); }); const r = L.map((s) => (isO(s) && M[s.id] && M[s.id] === JSON.stringify(s) ? { _g: s.id } : s)); return r.length === B.length && r.every((s, i) => s._g && s._g === B[i].id) ? '=' : r; };
  const moL = (L, B) => { if (L === '=') return B; if (!isA(L) || !L.some((s) => isO(s) && s._g)) return L; const r = L.map((s) => (isO(s) && s._g ? (B || []).find((b) => b.id === s._g) : s)).filter(Boolean); if (B && B.__stub) { Object.defineProperty(r, '__stub', { value: true }); Object.defineProperty(r, '__goi', { value: L }); } return r; };
  const quaBuoi = (f) => (d) => { if (!isO(d)) return d; const o = Object.assign({}, d), G = BGOC || {};
    if ('VSTEP_SESSIONS' in o) o.VSTEP_SESSIONS = f(o.VSTEP_SESSIONS, G.VSTEP_SESSIONS);
    GON.forEach((k) => { if (k in o) o[k] = f(o[k], G[k]); }); /* topic, bài chép, đề thi thử: cũng chỉ cất mục đã sửa */
    if (isA(o.PRACTICE) && o.PRACTICE.some((t) => t && t._ol)) o.PRACTICE = o.PRACTICE.filter((t) => !(t && t._ol)); /* đề trích từ Thi thử: app tự dựng (de-luyen.js), không cất */
    if (isO(o.COURSE_SESSIONS)) { const C = o.COURSE_SESSIONS, g = G.COURSE_SESSIONS || {}, r = {}; Object.keys(C).forEach((k) => { const v = f(C[k], g[k]); if (v !== undefined) r[k] = v; }); if (f === moL) Object.keys(g).forEach((k) => { if (!(k in r)) r[k] = g[k]; }); /* khóa thêm sau khi cất nháp (vd ba chặng VSTEP Bình thường 30/12/2026): lấy bản gốc, không để trống */ o.COURSE_SESSIONS = r; }
    return o; };
  /* 29/12/2026: 24, 27, 30 bài OLMS của ba chặng VSTEP chuyển sang tốc độ Nhanh, mã khóa thêm đuôi ft. Nháp, bản xuất bản lưu trước ngày đó còn mã cũ thì đổi theo;
     mã gốc (tốc độ Bình thường, 36 bài) tự điền từ bản gốc ở contentFill. Khóa mới có trong bản lưu rồi thì thôi */
  const soBai = (x) => +(isA(x) ? x[0] : isO(x) ? x.no || String(x._g || '').replace(/^vb2-/, '') : 0);
  const doiMaVstep = (s) => { if (!isO(s)) return s; const CU = ['vstep-a2', 'vstep-b1', 'vstep-b2'], o = Object.assign({}, s), co = (m) => Object.keys(m).some((id) => /^vstep-(?:a2|b1|b2)ft$/.test(id));
    if (o.MAIN_COURSE === 'vstep-b1') o.MAIN_COURSE = 'vstep-b1ft';
    if (isA(o.COURSES) && !o.COURSES.some((c) => c && /^vstep-(?:a2|b1|b2)ft$/.test(c.id))) o.COURSES = o.COURSES.map((c) => { if (!c || !CU.includes(c.id)) return c; const n = A.COURSES.find((x) => x.id === c.id + 'ft') || {}; return Object.assign({}, c, { id: c.id + 'ft', altOf: c.id, title: n.title, lvlLabel: n.lvlLabel, band: n.band, fit: n.fit, way: n.way, short: n.short, sessions: n.sessions }); });
    ['COURSE_INFO', 'SYLLABUS', 'COURSE_SESSIONS'].forEach((k) => { if (!isO(o[k]) || co(o[k])) return; const m = {}; Object.keys(o[k]).forEach((id) => { m[CU.includes(id) ? id + 'ft' : id] = o[k][id]; }); if (k !== 'COURSE_INFO' && isA(m['vstep-b2ft'])) m['vstep-b2ft'] = m['vstep-b2ft'].filter((x) => !(soBai(x) > 30)); /* Bài 31–36 đã bỏ */ o[k] = m; });
    if (isO(o.PATHS) && isA(o.PATHS.VSTEP) && !o.PATHS.VSTEP.includes('vstep-b1ft')) o.PATHS = Object.assign({}, o.PATHS, { VSTEP: o.PATHS.VSTEP.flatMap((id) => (CU.includes(id) ? [id, id + 'ft'] : [id])) });
    return o; };
  A.draftPack = quaBuoi(goiL); A.draftOpen = (d) => quaBuoi(moL)(doiMaVstep(d)); A.draftJoin = moL; A.draftBase = (k, v, main) => { const x = window.ITTS_ADMIN ? clone(v) : v; if (main) BGOC.VSTEP_SESSIONS = x; else BGOC.COURSE_SESSIONS[k] = x; };
  const pub = A.draftOpen(window.ITTS_CONTENT || {}); /* bản xuất bản từ database (next/) cũng cất gọn như bản nháp: chỉ giữ buổi đã sửa */
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}') || {}; if (!isO(draft)) draft = {}; } catch (e) { draft = {}; }
  /* Bật "Quyền admin" trên app thì luôn dùng bản nháp để sửa trực tiếp */
  const preview = localStorage.getItem('itts-admin-preview') !== '0' || localStorage.getItem('itts-admin-mode') === '1';
  /* Mục mới thêm vào code sau khi admin đã lưu bản nháp / xuất bản (vd. nhóm câu thoại mới của bé, quy tắc mới) thì lấy từ nội dung gốc,
     để bản đã lưu không làm mất mục mới, và trang quản trị vẫn hiện mục đó để sửa */
  const FILLP = { COURSES: clone(A.COURSES || []), COURSE_INFO: clone(A.COURSE_INFO || {}), SYLLABUS: clone(A.SYLLABUS || {}), EXAMS: clone(A.EXAMS || {}), PATHS: clone(A.PATHS || {}), LEVEL_COLORS: clone(A.LEVEL_COLORS || {}) };
  let MIX0 = (A.PRACTICE || []).filter((t) => t && t.skill === 'mixed').map(clone);
  const FILL0 = { COURSE_MAP: clone(A.COURSE_MAP || {}), BUDDIES: clone(A.BUDDIES || {}), RULES: clone(A.RULES || {}), DISPLAY: clone(A.DISPLAY || {}), UPSELL: clone(A.UPSELL || {}), EARLY: clone(A.EARLY || {}), AFI: clone(A.AFI || {}), HOMEWORK: clone(A.HOMEWORK || {}), ASSIST: clone(A.ASSIST || {}), CONSULT: clone(A.CONSULT || {}), GOAL: clone(A.GOAL || {}), MENTOR_UNITS: clone(A.MENTOR_UNITS || {}), TUTOR: clone(A.TUTOR || {}), MENTOR_ROOM: clone(A.MENTOR_ROOM || {}), TOUR: clone(A.TOUR || []), ADMIN_TOUR: clone(A.ADMIN_TOUR || []), APP_PLANS: clone(A.APP_PLANS || []), CONTACT: clone(A.CONTACT || {}), PAYMENT: clone(A.PAYMENT || {}), UI_TEXT: clone(A.UI_TEXT || {}) };
  /* Cách bán mới (15/12/2026): bản nháp / bản xuất bản cũ còn Combo Toàn diện, ưu đãi giảm % khóa thêm, chữ Early bird "Gói App Tự học" thì đổi sang bảng mới, giữ giá Khóa lẻ đã sửa */
  const OLD_TEXT = /\{pct\}|Gói App Tự học \{gia\} cho mọi khóa|^Mua app \{gia\}/;
  /* Dấu "đã chuyển đổi" theo khóa (cất ở _mv cạnh bản nháp / bản xuất bản, trang quản trị ghi mỗi lần lưu): bản đã lưu sau khi chuyển đổi thì giá trị nào
     cũng là ý của người sửa, không đổi lại nữa (vd lượt 15 phút, bỏ trống số điện thoại, xóa một khóa, bớt một buổi). COURSES, tour: cất mã đã biết, để mục thêm vào code về sau vẫn tự có */
  const tourId = (s) => (s && (s.page || '') + ':' + (s.sel || s.at)) || '';
  /* Dấu = 1. Viết chuyển đổi mới sau này: đổi số dấu thành 2 ở đây và so (+mv || 0) < 2 ở chuyển đổi đó, vì bản đã lưu trước đang mang dấu 1 */
  A.contentStamp = (k) => (k === 'COURSES' ? FILLP.COURSES.map((c) => c.id) : k === 'TOUR' || k === 'ADMIN_TOUR' ? (FILL0[k] || []).map(tourId) : k === 'MOCKS' ? ((BGOC || {}).MOCKS || []).map((t) => t.id) : k === 'PRACTICE' || k === 'GOAL' || k === 'DISPLAY' ? 2 : 1);
  /* Đề demo VSTEP, APTIS đã bỏ 28/12/2026 (thay bằng đề OLMS): bản nháp, bản xuất bản lưu trước đó còn giữ thì lọc đi, kể cả đề đã sửa tay */
  A.deCu = (id) => /^(mock-[1-5]|mock-aptis-(a2|b1|b2|b1-2)|(reading|listening)-[1-8]|writing-[1-8]|speaking-[1-5]|(reading|listening)-olms-b[12]-[1-8]|(vp-a2|ap-(a2|b1|b2))-(core|reading|listening|writing|speaking)-\d|mix-(vstep|aptis)-(a2|b1|b2)-\d)$/.test(String(id || ''));
  A.contentFill = (k, v, def, mv) => {
    def = def || FILL0[k]; const known = isA(mv) ? mv : [];
    if (k === 'PRACTICE' && isA(v) && (+mv || 0) < 2) v = v.filter((t) => !(t && A.deCu(t.id)));
    /* Đề thi thử: bản lưu trước 28/12/2026 (dấu = 1) thì bỏ đề demo cũ; đề có trong nội dung gốc mà bản lưu chưa từng thấy thì thêm vào đúng thứ tự */
    if (k === 'MOCKS' && isA(v)) { const B = (BGOC || {}).MOCKS || [], co = new Set(v.map((t) => t && t.id)), cu = isA(mv) ? v : v.filter((t) => !(t && A.deCu(t.id))), moi = B.filter((t) => !co.has(t.id) && !known.includes(t.id) && (isA(mv) || t.src === 'olms')); return moi.length ? moi.concat(cu) : cu; }
    /* 22/12/2026: đề Tổng hợp thêm sau: kỳ thi nào trong bản đã lưu chưa có đề Tổng hợp thì thêm bộ mẫu của kỳ thi đó, giữ nguyên mọi đề đã sửa */
    if (k === 'PRACTICE' && isA(v) && !mv) { const mx = v.filter((t) => t && t.skill === 'mixed'), exT = (t) => t.exam || (/^(aptis|toeic)-/.exec(t.course || '') || ['', 'vstep'])[1].toUpperCase(), has = new Set(mx.map(exT));
      /* bản lưu trước khi có ô "Ai được làm" (chưa đề nào của kỳ thi có khóa free): mở đề mẫu mặc định cho khách; admin đã chọn thì giữ */
      const open = MIX0.filter((d) => d.free === '1' && has.has(d.exam) && !mx.some((t) => exT(t) === d.exam && 'free' in t)).map((d) => d.id);
      return (open.length ? v.map((t) => (t && open.includes(t.id) ? Object.assign({}, t, { free: '1' }) : t)) : v).concat(clone(MIX0.filter((t) => !has.has(t.exam)))); }
    /* 22/12/2026: kỳ thi, giá theo kỳ thi thêm sau (TOEIC): bản đã lưu thiếu thì lấy bản gốc, giữ mọi giá trị đã sửa */
    if ((k === 'EXAMS' || k === 'PATHS' || k === 'LEVEL_COLORS') && isO(v) && isO(FILLP[k])) { v = Object.assign(clone(FILLP[k]), clone(v)); if (k === 'EXAMS') Object.keys(v).forEach((e) => { if (!isO(v[e])) return; const d = isO(FILLP.EXAMS[e]) ? FILLP.EXAMS[e] : {}; if (v[e].on == null) v[e].on = d.on !== false; if (d.dot && v[e].dot !== d.dot) { v[e].on = d.on; v[e].dot = d.dot; } /* bản lưu từ trước ngày ẩn TOEIC (30/12/2026) còn ghi đang hiện: theo mặc định mới một lần, sau đó admin gạt thế nào thì theo thế ấy */ }); return v; }
    /* 22/12/2026: anh chốt chuyển khoản QR; bản đã lưu trước đó (chưa có qrLive) còn bật ví chưa nối cổng thì tắt */
    if (k === 'PAYMENT' && isO(v) && v.qrLive === undefined && Array.isArray(v.methods)) v = Object.assign(clone(v), { methods: v.methods.map((m) => (m && ['momo', 'zalopay', 'vnpay'].includes(m.id) ? Object.assign({}, m, { on: false }) : m)) });
    if (k === 'COURSE_MAP' && isO(v) && v.examOrder === 'VSTEP, APTIS') v = Object.assign(clone(v), { examOrder: def.examOrder });
    /* Anh bỏ các kiểu sơ đồ lộ trình 22/12/2026: nháp cũ còn ô kiểu trang, đang duyệt, lời khuyên, khóa sắp có thì bỏ đi */
    if (k === 'COURSE_MAP' && isO(v)) { v = clone(v); ['style', 'review', 'styleNames', 'startTip', 'lvTip', 'soon'].forEach((x) => delete v[x]); }
    if (k === 'APP_PLANS' && isA(v) && isA(def)) v = v.map((p) => { const d = p && def.find((y) => y && y.id === p.id); return d && d.priceBy ? Object.assign({}, p, { priceBy: Object.assign(clone(d.priceBy), isO(p.priceBy) ? clone(p.priceBy) : {}) }) : p; });
    /* 17/12/2026, chính sách khóa theo Sheet sale (docs/chinh-sach-khoa-hoc.md): bản nháp / bản xuất bản cũ thiếu khóa mới (VSTEP B1 Cấp tốc) thì thêm,
       thiếu ô mới (mins, perWeek, title) thì điền mặc định; giá trị đúng bằng chính sách cũ thì đổi sang chính sách mới; trang giới thiệu, lộ trình buổi
       của khóa VSTEP còn bản trước 17/12 (chưa có câu "Chưa đạt", còn buổi 30 của B1) thì lấy bản mới. Khóa Luyện đề (vstep-ld) bị bỏ ở prune(). */
    const POL = FILLP[k];
    /* 29/12/2026: VSTEP B1, B2 Cấp tốc từ lớp có giáo viên bán riêng thành tự học theo gói tháng. Bản đã lưu trước đó (khóa chưa có ô speed, chữ còn nhắc giáo viên chấm) thì lấy bản mới; chữ đã tự viết thì giữ */
    if (/^(COURSES|COURSE_INFO|SYLLABUS)$/.test(k) && v && POL) { const CT = ['vstep-b1ct', 'vstep-b2ct'];
      if (k === 'COURSES' && isA(v)) v = v.map((c) => { const d = c && CT.includes(c.id) && c.speed == null && POL.find((y) => y && y.id === c.id); if (!d) return c; const o = Object.assign({}, c, { speed: d.speed, hours: d.hours }); if (+c.mins === 120 || c.mins == null) o.mins = d.mins; ['way', 'short'].forEach((r) => { if (/giáo viên/i.test(c[r] || '')) o[r] = d[r]; }); return o; });
      else if (isO(v)) CT.forEach((id) => { const x = v[id]; if (x && POL[id] && (k === 'COURSE_INFO' ? x.booksHead === 'Tài liệu trung tâm + OLMS' : /thi Nói thử 1-1 với giáo viên|Thi Nói thử 1-1 và chữa Viết cá nhân/.test(JSON.stringify(x)))) v = Object.assign({}, v, { [id]: clone(POL[id]) }); }); }
    /* 30/12/2026: VSTEP Cấp tốc thôi nói theo tuần (vênh với ô Thời lượng tính theo giờ học mỗi ngày). Bản đã lưu còn câu cũ thì đổi, chữ tự viết thì giữ */
    if (k === 'COURSES' && isA(v)) v = v.map((c) => (c && /^vstep-(a2|b1|b2)ct$/.test(c.id) && /, học 3 bài mỗi tuần thì xong trong \d tuần/.test(c.short || '') ? Object.assign({}, c, { short: c.short.replace(/, học 3 bài mỗi tuần thì xong trong \d tuần/, '') }) : c));
    if (k === 'COURSE_INFO' && isO(v) && POL) ['vstep-a2ct', 'vstep-b1ct', 'vstep-b2ct'].forEach((id) => { const x = v[id]; if (x && isA(x.focus) && POL[id] && /^Tuần 1( |:)/.test(x.focus[0] || '')) v = Object.assign({}, v, { [id]: Object.assign({}, x, { focus: clone(POL[id].focus) }) }); });
    /* 30/12/2026: VSTEP Nhanh lên 4 giờ một bài. Bản đã lưu còn 120 phút và chưa có ô hours thì lấy số mới; số đã tự nhập thì giữ */
    if (k === 'COURSES' && isA(v) && isA(POL)) v = v.map((c) => { const d = c && /^vstep-(a2|b1|b2)ft$/.test(c.id) && +c.mins === 120 && c.hours == null && POL.find((y) => y && y.id === c.id); return d ? Object.assign({}, c, { mins: d.mins, hours: d.hours }) : c; });
    if (k === 'GOAL' && isO(v) && isA(v.classes) && (+mv || 0) < 2) v = Object.assign({}, v, { classes: v.classes.filter((x) => !(x && ((x.cid === 'vstep-b1ct' && +x.fee === 2990000) || (x.cid === 'vstep-b2ct' && +x.fee === 3490000)))) });
    if (k === 'COURSES' && isA(v)) v = v.map((c) => (c && c.openDate == null ? Object.assign({}, c, { openDate: '' }) : c)); /* ô Ngày mở đủ bài cho bản lưu cũ */
    if (k === 'COURSES' && isA(v) && isA(POL)) { v = clone(v); const ids = new Set(v.map((c) => c && c.id)), OLD = { 'vstep-a2ft': { targetName: 'Nền tảng A2' }, 'vstep-b1ft': { sessions: [30, 29], short: ['Đạt B1 với đủ 4 kỹ năng theo đúng dạng đề VSTEP B1–C1, có 2 Full Mock trên máy kèm đáp án và tiêu chí tự chấm.', 'Đạt B1 với đủ 4 kỹ năng theo đúng dạng đề VSTEP bậc 3–5, có 2 Full Mock trên máy và chữa 1-1.'] }, 'vstep-b2ft': { targetName: 'Đạt B2' }, 'vstep-b2ct': { sessions: 18, short: ['Đường nhanh cho học viên đã có B1 cần chứng chỉ B2 sớm: 18 buổi theo khung Dựng khung B2 → Đủ 4 kỹ năng → Chiến thuật và thi thử → Nước rút; giáo viên chấm 8 bài Viết, 3 lượt Nói.', 'Đường nhanh cho học viên đã có B1 cần chứng chỉ B2 sớm: 15 buổi trong 5 tuần, Định vị và khung Viết → Câu bậc 4 Nghe, Đọc → Lập luận → Thi thử và chữa theo lỗi → Nước rút; giáo viên chấm 8 bài Viết, 3 lượt Nói.'], way: ['Bỏ phần học nền, đi 4 bước vào thẳng dạng đề B2; ngoài giờ học tự học 45 phút mỗi ngày, 6 đề thi thử, giáo viên chấm 8 bài Viết', 'Bỏ phần học nền, đi 5 chặng vào thẳng dạng đề B2; ngoài giờ học tự học khoảng 60 phút mỗi ngày trên OLMS, giáo viên chấm 8 bài Viết, 3 lượt Nói'] } }, isOld = (o, x) => (isA(o) ? o.includes(x) : o === x);
      v.forEach((c) => { const d = c && POL.find((y) => y && y.id === c.id); if (d) Object.keys(d).forEach((r) => { if (c[r] == null || (!mv && OLD[c.id] && OLD[c.id][r] != null && isOld(OLD[c.id][r], c[r]))) c[r] = clone(d[r]); }); });
      POL.forEach((d, i) => { if (d && !ids.has(d.id) && !known.includes(d.id)) v.splice(Math.min(i, v.length), 0, clone(d)); }); return v; }
    if ((k === 'COURSE_INFO' || k === 'SYLLABUS') && isO(v) && isO(POL)) { v = clone(v); Object.keys(POL).forEach((id) => { const x = v[id], stale = !mv && /^vstep-(?:(?:a2|b1|b2)ft|b2ct)$/.test(id) && (k === 'COURSE_INFO' ? !(x && /Chưa đạt/.test(x.next || '') && !/"Buổi 2[89]"|Buổi 25–29/.test(JSON.stringify(x))) : !(isA(x) && x.length === POL[id].length && !/Làm quen bài thi \+ Thông tin bản thân|Chữa Mock 1 \+ bài chữa Viết, Nói|Chữa Mock 2 \+ bài chữa"/.test(JSON.stringify(x)))); if (x == null || stale) v[id] = clone(POL[id]); }); return v; }
    /* Bỏ kênh "Nhắn cho Tutor" (gộp vào Hỏi Mentor): lời bé và bước tour cũ còn trong bản đã lưu thì đổi sang chữ mới */
    if (k === 'MENTOR_ROOM' && isO(v) && isO(v.text) && isO(v.text) && (v.text.how3 === 'Đến lượt, app báo trên mọi trang. Bấm Vào phòng trong {s} giây; gọi {n} lần không vào thì lượt chuyển cho người kế tiếp.' || v.text.wHow === 'Bạn cứ học tiếp ở trang khác. Đến lượt, app hiện thanh báo trên mọi trang và kêu bíp. Bạn có {s} giây để bấm Vào phòng, Mentor gọi tối đa {n} lần.')) { v = clone(v); ['how3', 'wHow'].forEach((r) => { if (/app báo trên mọi trang|thanh báo trên mọi trang và kêu bíp/.test(v.text[r] || '')) delete v.text[r]; }); } /* chữ cũ: lấy chữ mới (hộp báo lớn, chuông) */
    if (k === 'BUDDIES' || k === 'BUBBLES' || k === 'TOUR' || k === 'MENTOR') { const old = { /* 30/12/2026: Luyện tập bỏ thẻ Luyện nhanh ở đầu trang */ 'Luyện nhanh 5 phút mỗi ngày là đủ lên tay rồi.': 'Mỗi ngày một bài nhỏ là đủ lên tay rồi.', 'Ăn trưa xong làm 5 phút Luyện nhanh nè.': 'Ăn trưa xong làm vài câu nè.', /* 22/12/2026: bấm bé là hỏi trợ lý, không còn mở hộp Hỏi Mentor */ 'Chưa hiểu chỗ nào? Bấm Cam để hỏi Mentor nha!': 'Thắc mắc gì cứ bấm Cam hỏi nha!', 'Chưa hiểu chỗ nào? Bấm Đào để hỏi Mentor nha!': 'Thắc mắc gì cứ bấm Đào hỏi nha!', 'Có câu nào chưa hiểu thì bấm vào Cam, gửi câu hỏi cho Mentor.': 'Học phí, lộ trình, cách dùng app: bấm Cam là có câu trả lời.', 'Có gì chưa hiểu cứ bấm vào Đào để hỏi Mentor nha.': 'Chưa rõ gói học hay cách dùng app thì bấm vào Đào nha.', 'Bấm vào Dâu để gửi câu hỏi cho Mentor nè.': 'Bấm vào Dâu mà hỏi nè, Dâu trả lời liền.', 'Không hiểu thì hỏi Mentor đi, đừng đoán bừa!': 'Không rõ thì bấm Dâu hỏi, đừng đoán bừa!', 'Vướng chỗ nào, bấm vào mình ở góc này để hỏi Mentor. Câu hỏi kèm sẵn trang bạn đang xem, câu trả lời hiện ở trang Hỏi Mentor.': 'Muốn hỏi về khóa học, học phí hay cách dùng app thì bấm vào mình nha.', 'Ô đầu trang là gói Mentor của bạn: còn bao nhiêu ngày, hoặc còn mấy buổi. Mỗi ngày Mentor trực theo các khung giờ ở đây, mỗi phòng một Mentor (tên phòng là tên Mentor). Phòng đặc biệt có giờ riêng, mở thêm ngoài các ca chung.': 'Ô đầu trang là gói Mentor của bạn: còn bao nhiêu ngày, hoặc còn mấy buổi. Dòng dưới cho biết đang trong hay ngoài giờ trực và Mentor nào đang trực. Mỗi phòng một Mentor; có Mentor trực là bạn xếp hàng được, kể cả ngoài khung giờ.', 'Mỗi thẻ phòng cho biết có bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần.': 'Mỗi thẻ phòng cho biết Mentor nào đang trực, bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Phòng chỉ mở khi có Mentor trực, kể cả ngoài khung giờ. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần.', 'Mỗi thẻ phòng cho biết có bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần. Phòng ngoài giờ sáng lên khi có Mentor trực, lúc đó ngoài giờ bạn vẫn xếp hàng gặp Zoom được.': 'Mỗi thẻ phòng cho biết Mentor nào đang trực, bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Phòng chỉ mở khi có Mentor trực, kể cả ngoài khung giờ. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần.', 'Chọn kỹ năng, gõ câu hỏi, đính kèm bài làm. Xếp hàng xong bạn cứ học tiếp, đến lượt {be} báo ngay để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.': 'Gõ câu hỏi (không bắt buộc, vào phòng hỏi trực tiếp cũng được), đính kèm bài nếu cần rồi bấm Xếp hàng. Bạn cứ học tiếp, đến lượt app hiện hộp báo lớn ở mọi trang, đổ chuông và nháy tab để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.', 'Chọn kỹ năng, gõ câu hỏi, đính kèm bài làm. Xếp hàng xong bạn cứ học tiếp, đến lượt app hiện hộp báo lớn ở mọi trang, đổ chuông và nháy tab để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.': 'Gõ câu hỏi (không bắt buộc, vào phòng hỏi trực tiếp cũng được), đính kèm bài nếu cần rồi bấm Xếp hàng. Bạn cứ học tiếp, đến lượt app hiện hộp báo lớn ở mọi trang, đổ chuông và nháy tab để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.', 'Bấm Kiểm tra mic, camera rồi chọn Cho phép để tới lượt là vào phòng được ngay. Bị chặn thì làm theo hướng dẫn hiện ngay dưới đó. Bật thông báo để máy vẫn báo khi bạn đang ở trang khác.': 'Bấm Cho phép để app dùng mic, camera và báo khi tới lượt (bấm Xếp hàng app cũng tự hỏi). Đủ quyền thì chỉ còn một dòng tick xanh. Bị chặn thì làm theo hướng dẫn hiện ngay ở dòng đó.', 'Mới: cho phép mic, camera trước': 'Cho phép mic, camera trước', 'Chấm và chữa full đề Viết, Nói cùng giáo viên': 'Mentor chấm và chữa full đề Viết, Nói 1-1 với bạn', 'Cần Tutor? nhắn Cam nha!': 'Chưa hiểu chỗ nào? Bấm Cam để hỏi Mentor nha!', 'Cần Tutor? nhắn Đào nha!': 'Chưa hiểu chỗ nào? Bấm Đào để hỏi Mentor nha!', 'Không hiểu thì hỏi Tutor đi, đừng đoán bừa!': 'Không hiểu thì hỏi Mentor đi, đừng đoán bừa!', 'Có câu nào chưa hiểu thì bấm vào Cam, gửi cho Tutor.': 'Có câu nào chưa hiểu thì bấm vào Cam, gửi câu hỏi cho Mentor.', 'Có gì chưa hiểu cứ bấm vào Đào để hỏi Tutor nha.': 'Có gì chưa hiểu cứ bấm vào Đào để hỏi Mentor nha.', 'Bấm vào Dâu để gửi câu hỏi cho Tutor nè.': 'Bấm vào Dâu để gửi câu hỏi cho Mentor nè.', 'Vướng chỗ nào, bấm vào mình ở góc này để ghi câu hỏi cho Tutor.': 'Vướng chỗ nào, bấm vào mình ở góc này để hỏi Mentor. Câu hỏi kèm sẵn trang bạn đang xem, câu trả lời hiện ở trang Hỏi Mentor.' };
      const fix = (x) => (typeof x === 'string' ? (old[x] || x) : isA(x) ? x.map(fix) : isO(x) ? (Object.keys(x).forEach((r) => { x[r] = fix(x[r]); }), x) : x); v = fix(clone(v)); }
    /* 17/12/2026: dòng phụ gói đã lưu còn số viết tay (bản gốc cũ) thì lấy mẫu tự tính của bản gốc ({moiThang}, {tietKiem}, {goc}...), để đổi giá ở Bảng giá là dòng phụ đổi theo. Chữ anh tự viết khác bản gốc cũ thì giữ */
    if ((k === 'APP_PLANS' || k === 'MENTOR') && isA(v) && isA(def)) { const OLD = ['1 khóa · 81.700đ/tháng', '1 khóa · 65.800đ/tháng · tiết kiệm 190.000đ', '1 khóa · trả một lần, tương đương 81.700đ mỗi tháng học', '1 khóa · trả một lần, tương đương 65.800đ mỗi tháng học · tiết kiệm 190.000đ', 'Cả {n} khóa {kythi}, một hạn chung · tặng 1 buổi Mentor định hướng và 1 module tự chọn', 'Trọn bộ {n} khóa kèm Mentor không giới hạn 3 tháng, bắt đầu khi bạn cần', '120.000đ/buổi · mỗi buổi là một ngày gọi video với Mentor ngay trong app (trong ngày vào phòng mấy lượt cũng được) · dùng trong 6 tháng', 'Giảm 10% · gốc 600.000đ · 5 ngày gọi video với Mentor · dùng trong 6 tháng', '450.000đ/tháng · tiết kiệm 150.000đ · không giới hạn số lượt gặp Mentor', 'Trả một lần, tương đương 450.000đ mỗi tháng · tiết kiệm 150.000đ · không giới hạn số lượt gặp Mentor', 'Trọn bộ {n} khóa kèm Mentor không giới hạn 3 tháng (hỏi bài, chữa bài ngắn khi gọi video), bắt đầu khi bạn cần', 'Trả một lần, tương đương 450.000đ mỗi tháng · tiết kiệm 150.000đ · hỏi bài, chữa bài ngắn khi gọi video, không giới hạn số lượt', 'Trả một lần, tương đương {moiThang} mỗi tháng · tiết kiệm {tietKiem} · hỏi bài, chữa bài ngắn khi gọi video, không giới hạn số lượt'];
      v = v.map((x) => { const d = x && OLD.includes(x.sub) && def.find((y) => y && y.id === x.id); return d ? Object.assign(clone(x), { sub: d.sub }) : x; }); }
    if (k === 'APP_PLANS' && isA(v) && isA(def) && !v.some((p) => p && p.bundle)) { const by = {}; v.forEach((p) => { if (p && p.id) by[p.id] = p; }); return clone(def).map((p) => (by[p.id] && !p.bundle && +by[p.id].price > 0 ? Object.assign(p, { price: +by[p.id].price }) : p)); }
    /* Tour đã lưu trong admin: thêm các bước của tính năng mới (A.TOUR_NEW, A.ADMIN_TOUR_NEW) mà bản đã lưu chưa có, chèn đúng chỗ như bản gốc */
    if ((k === 'TOUR' || k === 'ADMIN_TOUR') && isA(v) && isA(def)) {
      const NEW = (k === 'TOUR' ? A.TOUR_NEW : A.ADMIN_TOUR_NEW) || [], id = (s) => (s && (s.page || '') + ':' + (s.sel || s.at)) || '', out = clone(v).map((x) => (x && x.at === 'mentor-go' ? Object.assign(x, { at: 'home-mentor' }) : x && !mv && k === 'TOUR' && x.page === 'courses' && ['upsell', 'owned', 'ctabs'].includes(x.at) && (/Trọn bộ|Đã sở hữu|Mỗi thẻ là một khóa/.test(x.text || '') || (x.at === 'ctabs' && x.title === 'Hai tab')) /* 23/12/2026: thanh hai tab thành khối Tư vấn đạt mục tiêu mới */ ? clone(def.find((y) => y && y.page === 'courses' && y.at === (x.at === 'upsell' ? 'goal-more' : x.at)) || x) : x)) /* 22/12/2026: bán theo tháng, tab Mục tiêu của tôi thay thẻ nâng lên Trọn bộ */ /* 22/12/2026: nút Hỏi Mentor ở ô Mentor đã bỏ, bước tour cũ chỉ vào dòng Mentor Trang chủ */, has = new Set(out.map(id));
      if (k === 'TOUR') for (let i = out.length - 1; i >= 0; i--) if (id(out[i]) === 'practice:daily') out.splice(i, 1); /* 30/12/2026: Luyện tập bỏ thẻ Luyện nhanh ở đầu trang */
      def.forEach((s, i) => { if (!s || has.has(id(s)) || known.includes(id(s)) || !(NEW.includes(s.page) || NEW.includes(id(s)))) return; const prev = def.slice(0, i).reverse().find((x) => has.has(id(x))), at = prev ? out.findIndex((x) => id(x) === id(prev)) + 1 : out.length; out.splice(at, 0, clone(s)); has.add(id(s)); });
      /* 16/12/2026: bước tour học viên đã lưu còn chữ Zoom, giờ trực… mà bản gốc đã bỏ thì lấy chữ bản gốc */
      /* 16/12/2026: admin không điều hành lượt nữa (gộp mục Mentor): bỏ bước cũ trỏ vào chỗ không còn, lấy lại chữ bản gốc cho bước đã đổi nghĩa */
      if (k === 'ADMIN_TOUR' && !mv) { const GONE = A.ADMIN_TOUR_GONE || [], RESET = A.ADMIN_TOUR_RESET || []; for (let i = out.length - 1; i >= 0; i--) if (GONE.includes(id(out[i]))) out.splice(i, 1); out.forEach((x) => { const d0 = x && RESET.includes(id(x)) && def.find((y) => y && id(y) === id(x)); if (d0) ['title', 'text'].forEach((r) => { x[r] = d0[r]; }); }); }
      if (k === 'TOUR' && !mv) { const OLDW = /Zoom|giờ trực|ca trực|đang trực|Mentor trực/; out.forEach((x) => { const d0 = x && def.find((y) => y && id(y) === id(x)); if (d0) ['title', 'text'].forEach((r) => { if (typeof x[r] === 'string' && OLDW.test(x[r]) && !OLDW.test(d0[r] || '')) x[r] = d0[r]; }); }); }
      return out;
    }
    if (k === 'UI_EDITS' && isO(v)) { v = clone(v); ['text', 'img'].forEach((r) => { if (!isA(v[r])) v[r] = []; }); return v; }
    if (k === 'MENTOR' && isA(v)) v = v.filter((x) => !(isO(x) && (x.id === 'mt1' || x.id === 'mt5' || x.id === 'combo'))); /* combo: gói chấm 10 bài, bỏ 29/12/2026 */
    if (!def || !isO(v)) return v; v = clone(v);
    if (k === 'BUDDIES') Object.keys(def).forEach((id) => { const L = v[id] && v[id].lines, D = def[id] && def[id].lines; if (isO(L) && isO(D)) Object.keys(D).forEach((t) => { if (!isA(L[t])) L[t] = clone(D[t]); }); });
    /* 22/12/2026: bán theo đầu ra, bỏ lời mời "chọn khóa theo kỳ thi": nháp còn đúng câu gốc cũ thì lấy câu mới */
    if ((k === 'RULES' || k === 'UI_TEXT') && isO(v)) { const OT = { acctTitle: 'Tài khoản đang đăng nhập', lockNoneTitle: 'Buổi này dành cho học viên của khóa', lockNoneText: 'Bạn đang học thử {n} buổi đầu của {khoa}. Mua khóa để học tiếp toàn bộ, tiến độ đã làm vẫn giữ nguyên.', heroNone: 'Bạn chưa có khóa học nào. Học thử miễn phí buổi đầu khóa {khoa}, hoặc chọn khóa theo kỳ thi của bạn', heroTrialDone: 'Bạn đã học thử xong. Chọn khóa theo kỳ thi và trình độ mục tiêu để học tiếp', heroNoCourse: 'Bạn chưa có khóa học nào. Chọn khóa theo kỳ thi và trình độ mục tiêu để bắt đầu', heroPickBtn: 'Xem các khóa học', sideDoneB: 'Chọn khóa để học tiếp', fHomeEmpty: 'Bạn chưa có khóa học nào. Chọn khóa theo kỳ thi và trình độ mục tiêu để học tiếp sau buổi học thử.', grpMine: 'Khóa đang học', shopMoNote: 'Gói tháng mở cả lộ trình của kỳ thi. Số tháng mua được cộng vào hạn hiện tại; mua càng nhiều tháng càng rẻ.', gMoSub: 'Một gói mở mọi chặng tới đầu ra. Gói dài thì giá mỗi tháng thấp hơn.', gxFeeS: 'Bạn chọn số tháng học. Mua nhiều tháng thì mỗi tháng rẻ hơn.', gxWeeksS: 'khoảng {thang} tháng, mỗi ngày học {gio}', moTier: 'Giá mỗi tháng thấp hơn một chút khi bạn chọn nhiều tháng hơn.' }; Object.keys(OT).forEach((r) => { if (v[r] === OT[r] && def[r] != null) v[r] = def[r]; }); }
    /* 31/12/2026: cỡ sẵn trên máy tính từ 90 lên 100. Bản lưu trước đó (dấu dưới 2) còn đúng 90 thì theo mức mới; đặt lại 90 sau ngày này thì giữ */
    if (k === 'DISPLAY' && (+mv || 0) < 2 && +v.uiZoom === 90) v.uiZoom = def.uiZoom;
    if (k === 'RULES' || k === 'DISPLAY') Object.keys(def).forEach((r) => { if (v[r] == null) v[r] = clone(def[r]); else if (isO(def[r]) && isO(v[r])) Object.keys(def[r]).forEach((x) => { if (v[r][x] == null) v[r][x] = def[r][x]; }); });
    if (k === 'UPSELL' && ('pct' in v || OLD_TEXT.test(v.text || ''))) { ['label', 'text', 'btn'].forEach((r) => { v[r] = def[r]; }); delete v.pct; delete v.course; v.off = 0; v.hours = 0; }
    if (k === 'EARLY') ['title', 'text', 'btn'].forEach((r) => { if (OLD_TEXT.test(v[r] || '') || v[r] === 'Chọn khóa {gia}') v[r] = def[r]; });
    /* Thông tin trung tâm: ô mới (Zalo, fanpage thứ hai) lấy giá trị đang chạy; số cũ viết kiểu khác hoặc ô bỏ trống trong nháp cũ thì lấy giá trị mới */
    if (k === 'CONTACT') Object.keys(def).forEach((r) => { const x = v[r]; if (x == null || (!mv && x === '') || (!mv && r === 'hotline' && /^0907\s?345\s?178$|^090 7345178$/.test(String(x).trim()))) v[r] = clone(def[r]); });
    /* Hỏi Mentor: tên mentor lấy theo phòng Zoom (15/12/2026), bỏ danh sách mentor nhập tay và mentor gắn với phòng trong bản đã lưu */
    if (k === 'MENTOR_ROOM') { delete v.mentors; if (isA(v.rooms)) { v.rooms.forEach((r) => { if (isO(r)) { delete r.mentor; delete r.live; } }); v.rooms = v.rooms.filter((r) => !(r && ((r.id === 'p3' && r.name === 'Phòng đặc biệt') || (r.id === 'p4' && r.name === 'Phòng ngoài giờ')))); /* chỉ còn Phòng 1, Phòng 2: phòng mở khi có Mentor trực */ } }
    /* 16/12/2026: lời chào ghi cứng 45 phút, nay theo số phút của khóa đang học ({phut}) */
    if (k === 'UI_TEXT' && isO(v) && (v.heroNote === 'Mỗi buổi chừng 45 phút, từng phần ngắn đi lần lượt.' || v.heroNote === 'Mỗi buổi chừng {phut} phút, từng phần ngắn đi lần lượt.')) { v = clone(v); v.heroNote = 'Mỗi bài {thoiluong}.'; }
    const daiCu = k === 'GOAL' && isO(v) && !isO(v.mTable), muCu = k === 'MENTOR_UNITS' && isO(v) && isO(v.day) && !isA(v.day.table) && 'price' in v.day;
    if (k === 'UPSELL' || k === 'EARLY' || k === 'AFI' || k === 'HOMEWORK' || k === 'CONSULT' || k === 'GOAL' || k === 'MENTOR_ROOM' || k === 'DISPLAY' || k === 'UI_TEXT' || k === 'COURSE_MAP' || k === 'PAYMENT') Object.keys(def).forEach((r) => { if (v[r] == null) v[r] = def[r]; });
    /* 24/12/2026: dòng giải thích trong popup nút chữ i của từng module; bản đã lưu trước đó chưa có thì lấy mặc định */
    if (k === 'MODULES' && isO(v) && isO(def)) Object.keys(def).forEach((r) => { if (!isO(v[r])) return; if (v[r].tips == null && isA(def[r].tips)) v[r].tips = clone(def[r].tips);
      /* Bản lưu trước 28/12/2026 (chưa có công tắc Tạm khóa): câu giới thiệu Nghe chép, Bộ sưu tập từ vựng là của nội dung demo cũ, lấy bản mới. Công tắc đó bỏ từ 30/12/2026; bản trước 28/12 thì cả ô menu cũng chưa có */
      if (v[r].tam == null && v[r].menu == null && (r === 'vocab' || r === 'dict')) { v[r].desc = def[r].desc; v[r].tips = clone(def[r].tips); }
      const mauCu = { vocab: '#C2410C', type: '#1D4ED8', dict: '#9333EA', pic: '#0F766E', shadow: '#BE185D', phrase: '#4338CA' }[r]; if (mauCu && String(v[r].color).toUpperCase() === mauCu) { v[r].color = def[r].color; v[r].tint = def[r].tint; } /* 30/12/2026: màu module không trùng màu menu; màu tự chọn trong admin thì giữ */
      if (v[r].menu == null) v[r].menu = !!def[r].menu; /* 29/12/2026: mục con ở menu trái */
      delete v[r].tam; });
    /* 28/12/2026: bộ topic tự soạn cũ (demo) đã bỏ: bản lưu còn giữ nguyên bộ đó thì lấy bộ OLMS */
    if (k === 'VTOPICS' && isA(v) && v.length && !v.some((t) => t && t.src === 'olms') && v.some((t) => t && t.id === 'job')) return clone(A.VTOPICS || []);
    /* Trợ lý bé: câu, chữ, cách hỏi thêm sau thì tự có trong bản đã lưu (câu gốc không muốn dùng thì tắt, không xóa) */
    if (k === 'ASSIST') { ['on', 'block', 'more', 'chipsGuest', 'chipsNew', 'chipsOwn', 'chipsExam'].forEach((r) => { if (v[r] == null) v[r] = clone(def[r]); }); ['text', 'chipsAt', 'btn', 'open', 'pages', 'next'].forEach((r) => { v[r] = Object.assign(clone(def[r] || {}), isO(v[r]) ? v[r] : {}); }); const has = new Set((v.faq || []).map((f) => f && f.id)); v.faq = (v.faq || []).concat(clone((def.faq || []).filter((f) => !has.has(f.id))));
      /* 30/12/2026 bỏ Sổ tay bằng ảnh: cách hỏi về từng trang (ASSIST.guide) nằm luôn trong câu hd-... ở faq; cách hỏi đã tự thêm trong bản lưu cũ thì chép sang */
      { const mo = isO(v.more) ? v.more : {}; v.faq.forEach((f) => { if (!f) return; if (typeof f.go === 'string' && /so-tay/.test(f.go)) f.go = f.go.split(',').map((x) => x.trim()).filter((x) => x && !/^(#\/)?so-tay(\/|$)/.test(x)).join(', '); if (!/^hd-/.test(f.id)) return; const g = [isO(v.guide) && v.guide[f.id.slice(3)], mo[f.id]].filter((x) => typeof x === 'string' && x).join('|'); delete mo[f.id]; if (g) f.k = [...new Set((f.k + '|' + g).split('|').map((x) => x.trim()).filter(Boolean))].join('|'); }); } delete v.guide; if (isO(v.btn)) delete v.btn.huongDan; if (isO(v.pages)) delete v.pages.huongDan; return v; }
    if ((k === 'AFI' || k === 'HOMEWORK') && isO(def.text)) { if (!isO(v.text)) v.text = {}; Object.keys(def.text).forEach((r) => { if (v.text[r] == null) v.text[r] = def.text[r]; }); }
    /* Trang chọn lộ trình: điền cả ô thiếu trong các nhóm con (câu hỏi, chữ, khả năng đạt, bài kiểm tra) khi nháp cũ thiếu ô mới */
    /* Câu giờ học đổi chữ 22/12/2026 (anh): nháp còn chữ cũ thì lấy chữ mới */
    /* Cách bán mới (anh 23/12/2026): Mentor theo ngày, tuần, tháng ở MENTOR_UNITS. Bản nháp cũ: bỏ gói buổi lẻ, combo 5 buổi khỏi MENTOR; giá tháng còn đúng bộ mặc định cũ thì lên bộ mới, giá đã tự sửa thì giữ */
    if (k === 'MENTOR_UNITS' && isO(v)) Object.keys(def).forEach((u) => { v[u] = Object.assign(clone(def[u]), isO(v[u]) ? v[u] : {}); });
    if (k === 'GOAL' && isO(v) && isO(v.mPrice) && isO(def) && +v.mStep === 2 && +v.mMaxOff === 30 && Object.keys(v.mPrice).every((e) => +v.mPrice[e] === (e === 'TOEIC' ? 229000 : 149000))) { v = clone(v); v.mPrice = clone(def.mPrice); v.mStep = def.mStep; v.mMaxOff = def.mMaxOff; }
    /* Bảng giá mới (anh duyệt 28/12/2026). Bản lưu trước đó chưa có bảng giá từng tháng (mTable): giá còn đúng bộ mặc định cũ (199.000đ, 229.000đ, giảm 4%) thì lấy bộ mới; giá đã tự sửa thì bỏ bảng, giữ cách tính cũ.
       Mentor: không bán theo tuần; bỏ nhãn giá tạm */
    if (k === 'GOAL' && isO(v) && isO(def) && isO(v.mPrice) && daiCu) { const cu = +v.mStep === 4 && Object.keys(v.mPrice).every((e) => +v.mPrice[e] === (e === 'TOEIC' ? 229000 : 199000)) || Object.keys(def.mPrice).every((e) => +v.mPrice[e] === +def.mPrice[e]); v = clone(v); v.mTable = cu ? clone(def.mTable) : {}; if (cu) { v.mPrice = clone(def.mPrice); v.mStep = def.mStep; v.mMaxOff = def.mMaxOff; } if (v.mMarks === '1, 3, 6, 12') v.mMarks = def.mMarks;
      if (isA(v.addons)) v.addons.forEach((x) => { if (isO(x) && [0.03, 0.04, 0.08].includes(+x.cut)) x.cut = 0; }); /* Mentor không thay giờ học: phần trừ giờ cũ là số tạm */ }
    if (k === 'MENTOR_UNITS' && isO(v) && muCu) { v = clone(v); const M0 = { day: 120000, week: 240000, month: 590000 }; Object.keys(def).forEach((u) => { if (!isO(v[u])) return; if (+v[u].price === M0[u]) v[u] = Object.assign(clone(def[u]), { name: v[u].name, sub: v[u].sub }); else delete v[u].table; }); }
    /* Mentor và Giáo viên theo buổi (30/12/2026): bản lưu kiểu cũ (chưa có v: 2) lấy trọn bộ mục, chữ mới, giữ công tắc và giá các mốc đã sửa; bản kiểu mới thiếu ô nào thì điền mặc định ô đó */
    if (k === 'TUTOR' && isO(v) && isO(def)) { if (!isA(v.goi) || !(+v.v >= 2)) { const G = isA(v.goi) && isA(v.gia) ? v.gia : [], D = clone(def); D.on = v.on !== false; D.gia = D.gia.map((x) => { const y = G.find((z) => isO(z) && +z.buoi === +x.buoi); if (y) { if (+y.mentor) x.mentor = +y.mentor; if (+(y.gv || y.b1)) x.gv = +(y.gv || y.b1); } return x; }); v = D; } else { Object.keys(def).forEach((r) => { if (v[r] == null) v[r] = clone(def[r]); }); v.text = Object.assign(clone(def.text), isO(v.text) ? v.text : {}); } }
    /* Mentor theo buổi nay gọi là theo ngày (29/12/2026): tên gói còn đúng chữ mặc định cũ thì đổi */
    if (k === 'MENTOR_UNITS' && isO(v) && isO(v.day)) { if (v.day.name === 'Mentor {n} buổi') v.day.name = def.day.name; if (/^Mỗi buổi là một ngày vào phòng/.test(v.day.sub || '')) v.day.sub = def.day.sub; }
    if (k === 'GOAL' && isO(v) && isA(v.addons)) { v.addons = v.addons.filter((x) => !(isO(x) && (x.buy || {}).grade)); if (isO(v.order)) Object.keys(v.order).forEach((f) => { if (isA(v.order[f])) v.order[f] = v.order[f].filter((id) => id !== 'mock'); }); } /* gói chấm 10 bài đã bỏ */
    if (k === 'GOAL' && isO(v) && 'mBest' in v) { v = clone(v); delete v.mBest; } /* 23/12/2026: ô cũ (đặt sẵn 3 tháng khi chưa tư vấn, khách không hiểu số đó ở đâu ra) thay bằng mStart, mặc định 1 */
    if (k === 'GOAL' && isO(v)) { if (isA(v.paceOptions)) v.paceOptions.forEach((o) => { if (isA(o) && (o[2] === '{buoi} buổi, học đủ cả phần nền' || o[2] === '{buoi} buổi, học ít phần nền hơn')) o[2] = '{buoi} bài học, tối thiểu {tong} giờ'; }); if (isO(v.text)) Object.keys(v.text).forEach((x) => { if (typeof v.text[x] === 'string') v.text[x] = v.text[x].replace(/\{(can|co)\} giờ/g, '{$1}'); }); /* 22/12/2026: {can} {co} đã gồm đơn vị (2 giờ 15 phút) */
      if (isO(v.q) && v.q.hpd === 'Mỗi ngày bạn có tối đa bao lâu?') v.q.hpd = def.q.hpd;
      if (isO(v.hint) && /^Chọn khoảng thì/.test(v.hint.when || '')) v.hint.when = def.hint.when; if (isO(v.hint) && /^Thời gian tối đa bạn dành được/.test(v.hint.hpd || '')) v.hint.hpd = def.hint.hpd;
      if (isA(v.hpdOptions) && v.hpdOptions.join() === '0.25,0.5,0.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3,4') v.hpdOptions = clone(def.hpdOptions); if (isA(v.whenWeeks) && v.whenWeeks.join() === '2,3,4,6,8,10,13,17,22,26,35,52') v.whenWeeks = clone(def.whenWeeks); delete v.whenOptions; delete v.on; } /* 23/12/2026: nút mốc thay thanh kéo, nháp còn dãy mốc cũ thì lấy dãy mới */
    /* 22/12/2026 (anh: tên tùy ngữ cảnh, "Tư vấn đạt mục tiêu"): chữ mặc định cũ trong nháp đổi sang tên mới; chữ đã tự sửa thì giữ */
    { const REN = { 'Theo mục tiêu': 'Tư vấn đạt mục tiêu', 'Chọn lộ trình theo mục tiêu': 'Tư vấn đạt mục tiêu', 'Chọn theo mục tiêu': 'Tư vấn đạt mục tiêu', 'Chưa chắc khóa này hợp? Chọn theo mục tiêu, app gợi ý khóa và gói cho bạn': 'Chưa chắc khóa này hợp? Tư vấn đạt mục tiêu: app gợi ý lộ trình và gói cho bạn', 'Mục tiêu của tôi là lộ trình bạn đang học. Theo mục tiêu giúp bạn chọn đầu ra, số tháng học từ ngày thi và thời gian bạn có.': 'Mục tiêu của tôi là lộ trình bạn đang học. Tư vấn đạt mục tiêu giúp bạn chọn đầu ra, số tháng học từ ngày thi và thời gian bạn có.' };
      const ren = (o, ks) => ks.forEach((x) => { if (o && typeof o[x] === 'string' && REN[o[x]]) o[x] = x === 'shopGoalLink' ? 'Tư vấn đạt mục tiêu mới' : x === 'gMoBtn' ? 'Tư vấn lộ trình cho bạn' : REN[o[x]]; });
      if (k === 'GOAL' && isO(v)) ren(v, ['tabName', 'title']);
      /* Cách tăng khả năng đạt làm lại (22/12/2026): Mentor 10 buổi giá lẻ (mặc định cũ) → combo 5 buổi; thêm why / opt / grpName cho mục mặc định; số % mặc định cũ → mới. Mục đã tự sửa thì giữ */
      if (k === 'GOAL' && isO(v) && isA(v.addons) && isO(def) && isA(def.addons)) {
        const D = (id) => def.addons.find((x) => x.id === id) || {};
        /* 23/12/2026: các gói Mentor buổi lẻ, combo, 1 tuần, 2 tuần, 1 tháng, 3 tháng gộp còn ba mục theo ngày, tuần, tháng; bỏ mục Học 1-1 chưa bán (nay là khối riêng A.TUTOR) */
        const CU = { m1: 'mday', m5: 'mday', m10: 'mday', mw1: 'mweek', mw2: 'mweek', mu1: 'mmonth', mu3: 'mmonth', tutor: '' };
        if (v.addons.some((x) => isO(x) && x.id in CU)) { const i0 = v.addons.findIndex((x) => isO(x) && x.id in CU); v.addons = v.addons.filter((x) => !(isO(x) && x.id in CU)); v.addons.splice(i0, 0, ...['mday', 'mweek', 'mmonth'].filter((id) => !v.addons.some((x) => isO(x) && x.id === id)).map((id) => clone(D(id)))); }
        if (isO(v.order)) Object.keys(v.order).forEach((f) => { if (isA(v.order[f])) v.order[f] = [...new Set(v.order[f].map((id) => (id in CU ? CU[id] : id)).filter(Boolean))]; });
        const OLD = {};
        if (isA(v.focusOptions)) v.focusOptions.forEach((o) => { const N = { 'Tự học trên app là chính': ['Tự học trên app', 'Theo lộ trình, chi phí gọn'], 'App + có người kèm': ['Học trên app, có Mentor kèm', 'Được hỏi bài và chữa bài 1-1'] }[isA(o) && o[1]]; if (N) { o[1] = N[0]; o[2] = N[1]; } });
        if (isO(v.hint)) { const H0 = { now: 'Chưa chắc trình độ? Làm bài kiểm tra đầu vào khoảng 10 phút, app tự xếp cho bạn.', when: 'Kéo tới khoảng thời gian còn lại trước ngày thi; chưa chắc thì chọn mốc sớm để không trễ.', hpd: 'Kéo tới mức bạn giữ được đều đặn, tính {ngay} ngày mỗi tuần. App sẽ khuyến nghị con số vừa đủ.' }; Object.keys(H0).forEach((h) => { if (v.hint[h] === H0[h]) v.hint[h] = def.hint[h]; }); }
        v.addons.forEach((x) => { if (!isO(x)) return; const d = D(x.id); ['tips', 'tipT'].forEach((f) => { if (x[f] == null && d[f] != null) x[f] = clone(d[f]); }); if (!mv && OLD[x.id] != null && x.gain === OLD[x.id]) x.gain = d.gain; });
      }
      /* 3 tốc độ (anh duyệt 23/12/2026): bản nháp còn bộ Nhanh / Vừa phải / Chậm mà chắc thì thay bằng bộ mới; "Lớp có giáo viên" nay là tốc độ Cấp tốc nên bỏ khỏi câu cách học */
      if (k === 'GOAL' && isO(v)) { if (isA(v.paceOptions) && (!v.paceOptions.some((o) => isA(o) && o[0] === 'rush') || v.paceOptions.some((o) => isA(o) && o[0] === 'slow'))) { v.paceOptions = clone(def.paceOptions); if (isO(v.q) && v.q.pace === 'Bạn muốn học nhanh hay chậm?') v.q.pace = def.q.pace; }
        if (isA(v.focusOptions)) v.focusOptions = v.focusOptions.filter((o) => !(isA(o) && o[0] === 'class')); ['slowExtra', 'slowMocks'].forEach((x) => { delete v[x]; }); }
      if (k === 'UI_TEXT' && isO(v) && v.stageFast === 'nhịp nhanh') v.stageFast = def.stageFast;
      if (k === 'GOAL' && isO(v) && isO(v.ladders)) Object.values(v.ladders).forEach((L) => isA(L) && L.forEach((l) => { if (isA(l) && l[1] === 'Mất gốc, A1') l[1] = 'Mới bắt đầu (A1)'; })); /* tránh từ "mất gốc" với khách (chuyên gia tuyển sinh 22/12/2026) */
      if (k === 'GOAL' && isO(v) && isO(v.ladders) && isA(v.ladders.TOEIC)) v.ladders.TOEIC.forEach((l) => { if (isA(l) && l[2] == null && (l[0] === '0' || l[0] === '300')) l[2] = l[0] === '0' ? '250' : '300'; }); /* chặng TOEIC bắt đầu từ mức đầu vào (22/12/2026) */
      if (k === 'COURSE_INFO' && !mv && isO(v) && isO(v['toeic-450']) && v['toeic-450'].from === '300') v['toeic-450'].from = '250';
      if (k === 'UI_TEXT' && isO(v)) ren(v, ['gMoBtn', 'shopGoalLink', 'cdGoal']);
      if (k === 'CONSULT' && isO(v) && v.zaloIntro === 'Bấm nút bên dưới để mở Zalo của trung tâm. App chép sẵn bản tóm tắt lựa chọn của bạn, chỉ cần dán vào khung chat rồi gửi.') v.zaloIntro = def && def.zaloIntro; /* Zalo: khung tóm tắt hiện trước (22/12/2026) */
      if (k === 'TOUR' && isA(v)) v.forEach((st) => ren(st, ['title', 'text'])); }
    /* 22/12/2026: bài kiểm tra từ một bộ câu (test.questions) thành nhiều đề (test.sets). Nháp còn bộ câu mẫu cũ thì nhận các đề mới; bộ câu đã sửa thì giữ thành một đề dùng cho mọi kỳ thi */
    if (k === 'GOAL' && isO(v) && isO(v.test) && !isA(v.test.sets) && isA(v.test.questions)) { const Q = v.test.questions, mau = Q.length === 12 && /^She ___ a nurse/.test((Q[0] || {}).q || '') && /put off/.test(JSON.stringify(Q[11] || {})); /* bộ 12 câu mẫu cũ */ if (!mau) v.test.sets = [{ id: 'mau', exam: '', name: 'Đề mẫu', questions: v.test.questions }]; delete v.test.questions; }
    if (k === 'GOAL' && isO(v) && isO(v.test) && typeof v.test.intro === 'string') v.test.intro = v.test.intro.replace('Xong bài, app xếp trình độ và mang kết quả về trang chọn lộ trình.', 'Xong bài, app xếp trình độ và gợi ý lộ trình ngay.');
    if (k === 'GOAL' && isO(v) && isO(def)) ['q', 'hint', 'odds', 'text', 'auto', 'order', 'test', 'ladders', 'goals'].forEach((r) => { if (isO(v[r]) && isO(def[r])) Object.keys(def[r]).forEach((x) => { if (v[r][x] == null) v[r][x] = clone(def[r][x]); }); });
    /* Chữ trên trang Hỏi Mentor: bản đã lưu thiếu dòng mới thì lấy chữ mặc định */
    /* 29/12/2026 (anh: bỏ bấm vào thử ở màn đăng nhập): bản đã lưu còn chữ của dòng này thì bỏ */
    if (k === 'UI_TEXT' && isO(v) && ['loginHint', 'admLoginHint', 'signupDemo', 'signupDemoInfo'].some((r) => r in v)) { v = clone(v); ['loginHint', 'admLoginHint', 'signupDemo', 'signupDemoInfo'].forEach((r) => { delete v[r]; }); }
    if (k === 'MENTOR_ROOM' && !String(v.api || '').trim() && def.api) v.api = def.api;
    if (k === 'MENTOR_ROOM' && isO(v) && (v.offText === 'Ngoài giờ trực, bạn gửi câu hỏi bằng chữ. Mentor trả lời trong ca trực kế tiếp, câu trả lời hiện ngay ở trang này.' || v.offText === 'Chưa có Mentor trực, bạn gửi câu hỏi bằng chữ. Mentor trả lời khi vào ca, câu trả lời hiện ngay ở trang này.')) v.offText = def.offText;
    /* 15/12/2026 anh hạ mỗi lượt từ 15 xuống 5 phút, 30/12/2026 chốt 10 phút và giờ trực 18:00–20:00: bản đã lưu còn số mặc định cũ thì đổi theo */
    if (k === 'MENTOR_ROOM' && !mv && isO(v) && (+v.turnMins === 15 || +v.turnMins === 5)) { v.turnMins = def.turnMins; if (+v.warnMins === 2) v.warnMins = 1; if (+v.lastMins === 5) v.lastMins = def.lastMins; }
    if (k === 'MENTOR_ROOM' && isO(v) && isA(v.slots) && v.slots.map((s) => `${(s || {}).from}-${(s || {}).to}`).join() === '09:00-12:00,15:00-20:00') v.slots = clone(def.slots); /* nội dung đã lưu trước khi có máy chủ: dùng link mặc định */
    if (k === 'MENTOR_ROOM' && isA(v.rooms)) v.rooms.forEach((r) => { if (isO(r) && (r.img == null || /^assets\/mentor\/mentor-\d\.png$/.test(r.img))) r.img = ''; }); /* hình nhân vật Mentor mẫu đã bỏ (anh 30/12/2026): bản đã lưu trước đó còn trỏ tới thì để trống, ảnh thật tự tải lên thì giữ */
    /* 16/12/2026 anh chốt: phía học viên không nhắc Zoom, không dùng từ của nhân sự (giờ trực, ca trực). Chữ đã lưu còn các từ này mà chữ mặc định đã bỏ thì lấy chữ mặc định */
    { const OLDW = /Zoom|giờ trực|ca trực|Ca trực|đang trực|Mentor trực|hết ca|lịch trực/; const fixW = (o, d) => { if (isO(o) && isO(d)) Object.keys(d).forEach((r) => { if (typeof o[r] === 'string' && typeof d[r] === 'string' && OLDW.test(o[r]) && !OLDW.test(d[r])) o[r] = d[r]; }); };
      if (k === 'MENTOR_ROOM' && !mv && isO(def)) { fixW(v, def); fixW(v.text, def.text); } }
    if (k === 'MENTOR_ROOM' && isO(def.text)) { if (!isO(v.text)) v.text = {}; Object.keys(def.text).forEach((r) => { if (v.text[r] == null || (!mv && /bằng chữ|Tutor cũ/.test(v.text[r]))) v.text[r] = def.text[r]; }); } /* chữ cũ "gửi câu hỏi bằng chữ" (16/12/2026 đổi cách nói), "Tutor cũ" (audit 17/12) */
    return v;
  };
  /* 22/12/2026 (anh: câu chữ khó đọc): đổi chữ mặc định thì bản lưu còn ĐÚNG câu mặc định cũ lấy câu mới, câu đã tự sửa giữ nguyên.
     A.CHU_CU (data/chu-cu.js) do scripts/chu-cu.js sinh: mã câu cũ → mã câu mới. Chạy sau cùng, sau các lượt đổi chữ cũ ở trên */
  const maCau = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length.toString(36); };
  const cauMoi = {}, moiTheoMa = (k) => { if (!cauMoi[k]) { const m = cauMoi[k] = {}, need = new Set(Object.values(A.CHU_CU[k])), go = (x) => { if (typeof x === 'string') { const h = maCau(x); if (need.has(h)) m[h] = x; } else if (x && typeof x === 'object') Object.values(x).forEach(go); }; go(GOC[k]); } return cauMoi[k]; };
  const GOC = {}; Object.keys(A.CHU_CU || {}).forEach((k) => { if (A[k] !== undefined) GOC[k] = clone(A[k]); });
  /* Mã của mọi câu mặc định đang dùng trong một khóa */
  const dd = {}, dangDung = (k) => { if (!dd[k]) { const m = dd[k] = {}, go = (x) => { if (typeof x === 'string') m[maCau(x)] = 1; else if (x && typeof x === 'object') Object.values(x).forEach(go); }; go(GOC[k]); } return dd[k]; };
  const fill0 = A.contentFill;
  /* 24/12/2026 (anh: bỏ tim trong bài học): nháp, bản xuất bản cũ còn ô số tim, câu chữ về tim thì bỏ. Câu nào bản gốc có câu cùng chỗ thì lấy câu gốc,
     không thì cắt đúng câu nói về tim; mục chỉ nói về tim thì bỏ cả mục. "Trái tim", "nhịp tim"... không đụng */
  const TIM = /(\d|\{tim\}|hết|hết sạch|mất|mất một|trừ|số|giữ|giữ được|hồi|còn|sắp hết|sạch|thẻ tiến trình và) tim(?![a-zà-ỹ])|^tim (và|còn|cuối|đầy|sẽ|đã)(?![a-zà-ỹ])|(^|[^a-z])xp(?![a-z])|điểm kinh nghiệm/i;
  const TIM_K = ['RULES', 'UI_TEXT', 'BUDDIES', 'BUBBLES', 'TOUR', 'HINTS', 'ADMIN_TOUR', 'ADMIN_GUIDES', 'ASSIST'], TIM_O = ['hearts', 'lsHeart', 'lsHeartT', 'lsHeartFull', 'ptLost', 'lowHeart', 'cry', 'xp', 'dailyGoal', 'goalOptions'], GTIM = {};
  TIM_K.forEach((k) => { if (A[k] !== undefined) GTIM[k] = clone(A[k]); });
  const boTim = (k, v) => {
    if (!TIM_K.includes(k) || !v || typeof v !== 'object') return v;
    const ma = (o) => (isO(o) ? o.id || (o.sel || o.at ? (o.page || '') + ':' + (o.sel || o.at) + ':' + (o.sel ? '' : o.title || '') : o.title || o.t) : undefined), BO = {};
    const trung = (y, d) => { if (!isO(y) || !y.at || y.sel) return undefined; const L = d.filter((z) => z && z.page === y.page && z.at === y.at); return L.length === 1 ? L[0] : undefined; }; /* bước tour đã đổi tiêu đề: nhận theo trang và chỗ chỉ */
    const cat = (s) => (s.match(/[^.!?]+[.!?]*\s*/g) || []).filter((c) => !TIM.test(c)).join('').trim();
    const go = (x, d) => {
      if (typeof x === 'string') return !TIM.test(x) ? x : typeof d === 'string' && !TIM.test(d) ? d : cat(x) || BO;
      if (isA(x)) return x.map((y, i) => { const m = ma(y); return go(y, !isA(d) ? undefined : m !== undefined ? d.find((z) => ma(z) === m) || trung(y, d) : d.length === x.length ? d[i] : undefined); }).filter((y) => y !== BO);
      if (!isO(x)) return x;
      const o = {}; for (const r of Object.keys(x)) { if (TIM_O.includes(r) && (k !== 'ASSIST')) continue; const y = go(x[r], isO(d) ? d[r] : undefined); if (y === BO) { if (!d && ['title', 'text', 't', 'q', 'a'].includes(r)) return BO; o[r] = isO(d) && typeof d[r] === 'string' ? d[r] : ''; } else o[r] = y; } return o;
    };
    if (k === 'ASSIST') { v = clone(v); if (isA(v.faq)) v.faq = v.faq.filter((f) => !(f && f.id === 'het-tim')); const doi = (s) => (typeof s === 'string' ? s.replace(/(^|[,\s])het-tim(?=$|[,\s])/g, '$1hd-so-cau-sai') : isA(s) ? s.map(doi) : isO(s) ? Object.keys(s).reduce((o, r) => { o[r] = doi(s[r]); return o; }, {}) : s); ['pages', 'next', 'chipsAt', 'chipsGuest', 'chipsNew', 'chipsOwn', 'chipsExam'].forEach((r) => { if (v[r] !== undefined) v[r] = doi(v[r]); }); return v; }
    return go(v, GTIM[k]);
  };
  A.contentFill = (k, v, def, mv) => { v = fill0(k, boTim(k, v), def, mv);
    /* 30/12/2026 bỏ Sổ tay bằng ảnh: bản lưu cũ còn tiêu đề trang, link tài liệu gửi trong phòng Mentor trỏ tới đó thì gỡ */
    if (k === 'RULES' && v && v.seo && v.seo['so-tay']) { v = Object.assign({}, v, { seo: Object.assign({}, v.seo) }); delete v.seo['so-tay']; }
    if (k === 'MENTOR_ROOM' && v && Array.isArray(v.docLib) && v.docLib.some((z) => z && /\/huong-dan\/|#?\/so-tay\//.test(z.u || ''))) v = Object.assign({}, v, { docLib: v.docLib.filter((z) => !(z && /\/huong-dan\/|#?\/so-tay\//.test(z.u || ''))) });
    const M = (A.CHU_CU || {})[k]; if (!M || !GOC[k] || !v || typeof v !== 'object') return v;
    /* d: chữ mặc định đang dùng ở đúng ô đó. Chữ trùng mặc định của ô thì giữ (cùng một câu "Học phí" có thể là câu cũ của ô khác); biết ô thì chỉ đổi khi câu mới đúng là mặc định của ô.
       Không có bước này thì bấm Lưu một lần là vài ô nhảy sang chữ của ô khác, thanh "chưa lưu" không bao giờ tắt (audit 22/12/2026) */
    const N = moiTheoMa(k), idOf = (o) => o && typeof o === 'object' && (o.id || o.key), nhan = (d, r, x) => (Array.isArray(d) && idOf(x[r]) ? d.find((y) => idOf(y) === idOf(x[r])) : d && typeof d === 'object' ? d[r] : undefined);
    const go = (x, d) => { if (typeof x === 'string') { if (x === d) return x; const h = M[maCau(x)], m = h ? N[h] : undefined; return m === undefined ? x : typeof d === 'string' ? (m === d ? m : x) : dangDung(k)[maCau(x)] ? x : m; } if (x && typeof x === 'object') Object.keys(x).forEach((r) => { x[r] = go(x[r], nhan(d, r, x)); }); return x; };
    return go(clone(v), GOC[k]); };
  const ap1 = (k, v, mv) => { if (A.contentOK(k, v)) A[k] = A.contentFill(k, v, undefined, mv); };
  const apply = (src0) => { const src = A.draftOpen(src0); Object.keys(src).forEach((k) => { if (!KEYS.includes(k)) return; const mv = isO(src._mv) ? src._mv[k] : 0;
    if (GHI && (SAU.has(k) || DE.has(k))) (GHI[k] = GHI[k] || []).push([GON.includes(k) ? src0[k] : src[k], mv]); /* kho: ghép khi gói tới, lúc này mới có khung */
    if (!SAU.has(k)) ap1(k, src[k], mv); }); };
  /* Nội dung gốc của gói tải sau vừa tới (cuối gói dist/sau, dist/de): D = { khóa: nội dung gốc } */
  A.contentLate = (D) => {
    if (A.qt) A.qt.migrateAll(D);
    Object.keys(D).forEach((k) => {
      A[k] = D[k]; DEF0[k] = kind(A[k]); SAU.delete(k);
      if (A.CONTENT_DEFAULTS) A.CONTENT_DEFAULTS[k] = clone(A[k]);
      if (GON.includes(k)) BGOC[k] = A.CONTENT_DEFAULTS ? A.CONTENT_DEFAULTS[k] : D[k];
      if (k in FILL0) FILL0[k] = clone(A[k]);
      if (TIM_K.includes(k)) GTIM[k] = clone(A[k]);
      if ((A.CHU_CU || {})[k]) { GOC[k] = clone(A[k]); delete cauMoi[k]; delete dd[k]; }
      if (k === 'PRACTICE') MIX0 = A.PRACTICE.filter((t) => t && t.skill === 'mixed').map(clone);
    });
    Object.keys(D).forEach((k) => { const L = (GHI && GHI[k]) || []; if (GHI) delete GHI[k]; L.forEach(([v, mv]) => { try { ap1(k, GON.includes(k) ? moL(v, BGOC[k]) : v, mv); } catch (e) { /* bản lưu hỏng: giữ nội dung gốc */ } }); });
    const M = {}; Object.keys(D).forEach((k) => { DE.delete(k); M[k] = A[k]; }); if (A.qt) A.qt.migrateAll(M); if (D.MOCKS || D.PRACTICE) A.deLuyenDung();
  };
  /* Khóa đã bỏ (IELTS): bản nháp / bản xuất bản cũ còn giữ thì lọc đi */
  const GONE = (id) => /^ielts-|^vstep-ld$/.test(String(id || '')); /* vstep-ld: khóa Luyện đề cấp tốc, sale bỏ 17/12/2026 (thay bằng VSTEP B1 Cấp tốc) */
  const prune = () => { if (Array.isArray(A.COURSES)) A.COURSES = A.COURSES.filter((c) => !(c && (GONE(c.id) || c.exam === 'IELTS'))); ['SYLLABUS', 'COURSE_INFO', 'COURSE_SESSIONS'].forEach((k) => { const o = A[k]; if (o && typeof o === 'object' && !Array.isArray(o)) Object.keys(o).forEach((id) => { if (GONE(id)) delete o[id]; }); }); if (A.EXAMS && A.EXAMS.IELTS) delete A.EXAMS.IELTS; if (A.PATHS && A.PATHS.IELTS) delete A.PATHS.IELTS; if (A.PATHS) Object.keys(A.PATHS).forEach((e) => { if (Array.isArray(A.PATHS[e])) A.PATHS[e] = A.PATHS[e].filter((id) => !GONE(id)); }); };
  const upcoming = () => { const m = A.MAIN_COURSE || 'vstep-b1ft'; if (A.SYLLABUS && A.SYLLABUS[m] && A.VSTEP_SESSIONS) A.VSTEP_UPCOMING = A.SYLLABUS[m].slice(A.VSTEP_SESSIONS.length).map((x) => ({ no: x[0], title: x[1], focus: x[2] })); };
  /* Áp nội dung mới khi app đang chạy (khung xem trước của trình soạn, hoặc sửa trực tiếp bằng quyền admin) */
  A.applyContent = (src) => { try { apply(src || {}); mig(); prune(); upcoming(); A.deLuyenDung(); } catch (e) { /* bỏ qua */ } };
  try {
    apply(window.ITTS_CONTENT || {}); /* bản chưa mở gọn: gói tải sau tới còn ghép lại được với nội dung gốc */
    A.CONTENT_PUBLISHED = pub;
    if (preview && !window.ITTS_ADMIN) { apply(draft); A.draftShown = Object.keys(draft).length; }
    mig();
    prune();
    upcoming();
    A.deLuyenDung();
  } catch (e) { /* dữ liệu chỉnh hỏng thì vẫn chạy bằng nội dung gốc */ }
})(window.App);
