/* Nội dung chỉnh từ trang quản trị.
   - window.ITTS_CONTENT (file content-data.js ở thư mục gốc): bản đã xuất bản, áp cho mọi học viên.
   - localStorage 'itts-admin-draft': bản nháp của người quản trị, chỉ áp trên máy đó khi bật xem trước.
   Chạy sau mọi file dữ liệu và trước app.js, nên lần vẽ đầu tiên đã dùng nội dung mới. */
(function (A) {
  const KEYS = ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'EXAMS', 'PATHS', 'COURSE_MAP', 'VSTEP_FORMAT', 'VSTEP_LEVELS', 'LEVEL_COLORS',
    'PRACTICE', 'MOCKS', 'QTYPES', 'VTOPICS', 'VOCAB_TOPICS', 'WORD_PIC', 'TOPIC_ART', 'POS',
    'MODULES', 'PIC_SETS', 'SHADOW', 'PHRASES', 'COPY_EXTRA',
    'APP_PLANS', 'PROMOS', 'UPSELL', 'EARLY', 'AFI', 'HOMEWORK', 'CONSULT', 'MENTOR_ROOM', 'MENTOR', 'MENTOR_MONTHLY', 'MENTOR_PRICE', 'MODULE_PRICE', 'MODULE_OFF', 'MODULE_ALL', 'MAIN_COURSE',
    'BUDDIES', 'BUBBLES', 'EXAM_CENTERS', 'EXAM_SESSIONS',
    'APTIS_FORMAT', 'TOEIC_FORMAT', 'RULES', 'DISPLAY', 'PAYMENT', 'LESSON_RANKS', 'COURSE_TITLES', 'UI_TEXT', 'UI_EDITS', 'TOUR', 'ADMIN_TOUR', 'MENTOR_TOUR', 'ADMIN_GUIDES', 'GUIDEBOOK', 'GUIDEBOOK_BOOKS', 'HINTS', 'DIFFS', 'REPORT_REASONS', 'REG_PURPOSES', 'CONTACT', 'GOAL'];
  const clone = (v) => JSON.parse(JSON.stringify(v));
  A.CONTENT_KEYS = KEYS;
  /* Kiểm tra hình dạng dữ liệu trước khi áp: bản nháp/bản xuất bản hỏng (sửa tay, bản cũ) thì bỏ khóa đó, dùng nội dung gốc, không làm trắng trang */
  const kind = (v) => (Array.isArray(v) ? 'arr' : v === null ? 'null' : typeof v);
  const isO = (v) => kind(v) === 'object', isA = Array.isArray, every = (a, f) => isA(a) && a.every(f);
  const SHAPE = {
    GOAL: (v) => isO(v) && (!v.addons || isA(v.addons)) && (!v.test || isO(v.test)),
    VSTEP_SESSIONS: (v) => every(v, (s) => isO(s) && every(s.parts, (p) => isO(p) && every(p.pages, (g) => isO(g) && typeof g.kind === 'string'))),
    COURSE_SESSIONS: (v) => isO(v) && Object.values(v).every((ss) => every(ss, (s) => isO(s) && typeof s.id === 'string' && every(s.parts, (p) => isO(p) && every(p.pages, (g) => isO(g) && typeof g.kind === 'string')))),
    MOCKS: (v) => every(v, (m) => isO(m) && typeof m.id === 'string' && (m.secs ? every(m.secs, (s) => isO(s) && typeof s.k === 'string' && every(s.parts, (p) => isO(p) && typeof p.type === 'string' && (p.type !== 'qt' || every(p.qs, isO))))
      : isO(m.L) && isA(m.L.p1) && isA(m.L.p2) && isA(m.L.p3) && every(m.R, (r) => isO(r) && isA(r.qs) && isA(r.text)) && every(m.W, isO) && every(m.S, isO))),
    PRACTICE: (v) => every(v, (t) => isO(t) && typeof t.id === 'string' && typeof t.skill === 'string' && (t.skill !== 'mixed' || (every(t.blocks, (b) => isO(b) && typeof b.skill === 'string' && (b.qs ? isA(b.qs) : b.skill === 'writing' ? isA(b.checks) : isA(b.stages)))))),
    COURSES: (v) => every(v, (c) => isO(c) && typeof c.id === 'string'),
    SYLLABUS: (v) => isO(v) && Object.values(v).every((rows) => every(rows, isA)),
    GUIDEBOOK: (v) => every(v, (p) => isO(p) && typeof p.id === 'string' && isA(p.items))
  };
  const DEF0 = {}; KEYS.forEach((k) => { DEF0[k] = kind(A[k]); });
  A.contentOK = (k, v) => { try { return v !== undefined && (DEF0[k] === 'undefined' || kind(v) === DEF0[k]) && (!SHAPE[k] || SHAPE[k](v)); } catch (e) { return false; } };
  /* Question template theo đặc tả: nội dung cũ (kind type, mc Đúng/Sai…) chuyển sang dạng mới trước khi dùng */
  const mig = () => { if (A.qt) A.qt.migrateAll(A); };
  mig();
  if (window.ITTS_ADMIN) { A.CONTENT_DEFAULTS = {}; KEYS.forEach((k) => { if (A[k] !== undefined) A.CONTENT_DEFAULTS[k] = clone(A[k]); }); }
  const pub = window.ITTS_CONTENT || {};
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}') || {}; if (!isO(draft)) draft = {}; } catch (e) { draft = {}; }
  /* Bật "Quyền admin" trên app thì luôn dùng bản nháp để sửa trực tiếp */
  const preview = localStorage.getItem('itts-admin-preview') !== '0' || localStorage.getItem('itts-admin-mode') === '1';
  /* Mục mới thêm vào code sau khi admin đã lưu bản nháp / xuất bản (vd. nhóm câu thoại mới của bé, quy tắc mới) thì lấy từ nội dung gốc,
     để bản đã lưu không làm mất mục mới, và trang quản trị vẫn hiện mục đó để sửa */
  const FILLP = { COURSES: clone(A.COURSES || []), COURSE_INFO: clone(A.COURSE_INFO || {}), SYLLABUS: clone(A.SYLLABUS || {}), EXAMS: clone(A.EXAMS || {}), PATHS: clone(A.PATHS || {}), LEVEL_COLORS: clone(A.LEVEL_COLORS || {}) };
  const MIX0 = (A.PRACTICE || []).filter((t) => t && t.skill === 'mixed').map(clone);
  const FILL0 = { COURSE_MAP: clone(A.COURSE_MAP || {}), BUDDIES: clone(A.BUDDIES || {}), RULES: clone(A.RULES || {}), DISPLAY: clone(A.DISPLAY || {}), UPSELL: clone(A.UPSELL || {}), EARLY: clone(A.EARLY || {}), AFI: clone(A.AFI || {}), HOMEWORK: clone(A.HOMEWORK || {}), CONSULT: clone(A.CONSULT || {}), GOAL: clone(A.GOAL || {}), MENTOR_ROOM: clone(A.MENTOR_ROOM || {}), TOUR: clone(A.TOUR || []), ADMIN_TOUR: clone(A.ADMIN_TOUR || []), APP_PLANS: clone(A.APP_PLANS || []), CONTACT: clone(A.CONTACT || {}), UI_TEXT: clone(A.UI_TEXT || {}) };
  /* Cách bán mới (15/12/2026): bản nháp / bản xuất bản cũ còn Combo Toàn diện, ưu đãi giảm % khóa thêm, chữ Early bird "Gói App Tự học" thì đổi sang bảng mới, giữ giá Khóa lẻ đã sửa */
  const OLD_TEXT = /\{pct\}|Gói App Tự học \{gia\} cho mọi khóa|^Mua app \{gia\}/;
  A.contentFill = (k, v, def) => {
    def = def || FILL0[k];
    /* 22/12/2026: đề Tổng hợp thêm sau: kỳ thi nào trong bản đã lưu chưa có đề Tổng hợp thì thêm bộ mẫu của kỳ thi đó, giữ nguyên mọi đề đã sửa */
    if (k === 'PRACTICE' && isA(v)) { const mx = v.filter((t) => t && t.skill === 'mixed'), exT = (t) => t.exam || (/^(aptis|toeic)-/.exec(t.course || '') || ['', 'vstep'])[1].toUpperCase(), has = new Set(mx.map(exT));
      /* bản lưu trước khi có ô "Ai được làm" (chưa đề nào của kỳ thi có khóa free): mở đề mẫu mặc định cho khách; admin đã chọn thì giữ */
      const open = MIX0.filter((d) => d.free === '1' && has.has(d.exam) && !mx.some((t) => exT(t) === d.exam && 'free' in t)).map((d) => d.id);
      return (open.length ? v.map((t) => (t && open.includes(t.id) ? Object.assign({}, t, { free: '1' }) : t)) : v).concat(clone(MIX0.filter((t) => !has.has(t.exam)))); }
    /* 22/12/2026: kỳ thi, giá theo kỳ thi thêm sau (TOEIC): bản đã lưu thiếu thì lấy bản gốc, giữ mọi giá trị đã sửa */
    if ((k === 'EXAMS' || k === 'PATHS' || k === 'LEVEL_COLORS') && isO(v) && isO(FILLP[k])) { v = Object.assign(clone(FILLP[k]), clone(v)); if (k === 'EXAMS') Object.keys(v).forEach((e) => { if (isO(v[e]) && v[e].on == null) v[e].on = true; }); return v; }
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
    if (k === 'COURSES' && isA(v)) v = v.map((c) => (c && c.openDate == null ? Object.assign({}, c, { openDate: '' }) : c)); /* ô Ngày mở đủ bài cho bản lưu cũ */
    if (k === 'COURSES' && isA(v) && isA(POL)) { v = clone(v); const ids = new Set(v.map((c) => c && c.id)), OLD = { 'vstep-a2': { targetName: 'Nền tảng A2' }, 'vstep-b1': { sessions: [30, 29], short: ['Đạt B1 với đủ 4 kỹ năng theo đúng dạng đề VSTEP B1–C1, có 2 Full Mock trên máy kèm đáp án và tiêu chí tự chấm.', 'Đạt B1 với đủ 4 kỹ năng theo đúng dạng đề VSTEP bậc 3–5, có 2 Full Mock trên máy và chữa 1-1.'] }, 'vstep-b2': { targetName: 'Đạt B2' }, 'vstep-b2ct': { sessions: 18, short: ['Đường nhanh cho học viên đã có B1 cần chứng chỉ B2 sớm: 18 buổi theo khung Dựng khung B2 → Đủ 4 kỹ năng → Chiến thuật và thi thử → Nước rút; giáo viên chấm 8 bài Viết, 3 lượt Nói.', 'Đường nhanh cho học viên đã có B1 cần chứng chỉ B2 sớm: 15 buổi trong 5 tuần, Định vị và khung Viết → Câu bậc 4 Nghe, Đọc → Lập luận → Thi thử và chữa theo lỗi → Nước rút; giáo viên chấm 8 bài Viết, 3 lượt Nói.'], way: ['Bỏ phần học nền, đi 4 bước vào thẳng dạng đề B2; ngoài giờ học tự học 45 phút mỗi ngày, 6 đề thi thử, giáo viên chấm 8 bài Viết', 'Bỏ phần học nền, đi 5 chặng vào thẳng dạng đề B2; ngoài giờ học tự học khoảng 60 phút mỗi ngày trên OLMS, giáo viên chấm 8 bài Viết, 3 lượt Nói'] } }, isOld = (o, x) => (isA(o) ? o.includes(x) : o === x);
      v.forEach((c) => { const d = c && POL.find((y) => y && y.id === c.id); if (d) Object.keys(d).forEach((r) => { if (c[r] == null || (OLD[c.id] && OLD[c.id][r] != null && isOld(OLD[c.id][r], c[r]))) c[r] = clone(d[r]); }); });
      POL.forEach((d, i) => { if (d && !ids.has(d.id)) v.splice(Math.min(i, v.length), 0, clone(d)); }); return v; }
    if ((k === 'COURSE_INFO' || k === 'SYLLABUS') && isO(v) && isO(POL)) { v = clone(v); Object.keys(POL).forEach((id) => { const x = v[id], stale = /^vstep-(a2|b1|b2|b2ct)$/.test(id) && (k === 'COURSE_INFO' ? !(x && /Chưa đạt/.test(x.next || '') && !/"Buổi 2[89]"|Buổi 25–29/.test(JSON.stringify(x))) : !(isA(x) && x.length === POL[id].length && !/Làm quen bài thi \+ Thông tin bản thân|Chữa Mock 1 \+ bài chữa Viết, Nói|Chữa Mock 2 \+ bài chữa"/.test(JSON.stringify(x)))); if (x == null || stale) v[id] = clone(POL[id]); }); return v; }
    /* Bỏ kênh "Nhắn cho Tutor" (gộp vào Hỏi Mentor): lời bé và bước tour cũ còn trong bản đã lưu thì đổi sang chữ mới */
    if (k === 'MENTOR_ROOM' && isO(v) && isO(v.text) && isO(v.text) && (v.text.how3 === 'Đến lượt, app báo trên mọi trang. Bấm Vào phòng trong {s} giây; gọi {n} lần không vào thì lượt chuyển cho người kế tiếp.' || v.text.wHow === 'Bạn cứ học tiếp ở trang khác. Đến lượt, app hiện thanh báo trên mọi trang và kêu bíp. Bạn có {s} giây để bấm Vào phòng, Mentor gọi tối đa {n} lần.')) { v = clone(v); ['how3', 'wHow'].forEach((r) => { if (/app báo trên mọi trang|thanh báo trên mọi trang và kêu bíp/.test(v.text[r] || '')) delete v.text[r]; }); } /* chữ cũ: lấy chữ mới (hộp báo lớn, chuông) */
    if (k === 'BUDDIES' || k === 'BUBBLES' || k === 'TOUR' || k === 'MENTOR') { const old = { 'Ô đầu trang là gói Mentor của bạn: còn bao nhiêu ngày, hoặc còn mấy buổi. Mỗi ngày Mentor trực theo các khung giờ ở đây, mỗi phòng một Mentor (tên phòng là tên Mentor). Phòng đặc biệt có giờ riêng, mở thêm ngoài các ca chung.': 'Ô đầu trang là gói Mentor của bạn: còn bao nhiêu ngày, hoặc còn mấy buổi. Dòng dưới cho biết đang trong hay ngoài giờ trực và Mentor nào đang trực. Mỗi phòng một Mentor; có Mentor trực là bạn xếp hàng được, kể cả ngoài khung giờ.', 'Mỗi thẻ phòng cho biết có bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần.': 'Mỗi thẻ phòng cho biết Mentor nào đang trực, bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Phòng chỉ mở khi có Mentor trực, kể cả ngoài khung giờ. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần.', 'Mỗi thẻ phòng cho biết có bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần. Phòng ngoài giờ sáng lên khi có Mentor trực, lúc đó ngoài giờ bạn vẫn xếp hàng gặp Zoom được.': 'Mỗi thẻ phòng cho biết Mentor nào đang trực, bao nhiêu người chọn phòng đó và phải chờ khoảng bao lâu. Phòng chỉ mở khi có Mentor trực, kể cả ngoài khung giờ. Chọn Phòng nào trống trước để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp. Đang chờ thì đổi phòng được một lần.', 'Chọn kỹ năng, gõ câu hỏi, đính kèm bài làm. Xếp hàng xong bạn cứ học tiếp, đến lượt {be} báo ngay để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.': 'Gõ câu hỏi (không bắt buộc, vào phòng hỏi trực tiếp cũng được), đính kèm bài nếu cần rồi bấm Xếp hàng. Bạn cứ học tiếp, đến lượt app hiện hộp báo lớn ở mọi trang, đổ chuông và nháy tab để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.', 'Chọn kỹ năng, gõ câu hỏi, đính kèm bài làm. Xếp hàng xong bạn cứ học tiếp, đến lượt app hiện hộp báo lớn ở mọi trang, đổ chuông và nháy tab để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.': 'Gõ câu hỏi (không bắt buộc, vào phòng hỏi trực tiếp cũng được), đính kèm bài nếu cần rồi bấm Xếp hàng. Bạn cứ học tiếp, đến lượt app hiện hộp báo lớn ở mọi trang, đổ chuông và nháy tab để bạn vào phòng. Ngoài giờ trực thì gửi câu hỏi bằng chữ.', 'Bấm Kiểm tra mic, camera rồi chọn Cho phép để tới lượt là vào phòng được ngay. Bị chặn thì làm theo hướng dẫn hiện ngay dưới đó. Bật thông báo để máy vẫn báo khi bạn đang ở trang khác.': 'Bấm Cho phép để app dùng mic, camera và báo khi tới lượt (bấm Xếp hàng app cũng tự hỏi). Đủ quyền thì chỉ còn một dòng tick xanh. Bị chặn thì làm theo hướng dẫn hiện ngay ở dòng đó.', 'Mới: cho phép mic, camera trước': 'Cho phép mic, camera trước', 'Chấm và chữa full đề Viết, Nói cùng giáo viên': 'Mentor chấm và chữa full đề Viết, Nói 1-1 với bạn', 'Cần Tutor? nhắn Cam nha!': 'Chưa hiểu chỗ nào? Bấm Cam để hỏi Mentor nha!', 'Cần Tutor? nhắn Đào nha!': 'Chưa hiểu chỗ nào? Bấm Đào để hỏi Mentor nha!', 'Không hiểu thì hỏi Tutor đi, đừng đoán bừa!': 'Không hiểu thì hỏi Mentor đi, đừng đoán bừa!', 'Có câu nào chưa hiểu thì bấm vào Cam, gửi cho Tutor.': 'Có câu nào chưa hiểu thì bấm vào Cam, gửi câu hỏi cho Mentor.', 'Có gì chưa hiểu cứ bấm vào Đào để hỏi Tutor nha.': 'Có gì chưa hiểu cứ bấm vào Đào để hỏi Mentor nha.', 'Bấm vào Dâu để gửi câu hỏi cho Tutor nè.': 'Bấm vào Dâu để gửi câu hỏi cho Mentor nè.', 'Vướng chỗ nào, bấm vào mình ở góc này để ghi câu hỏi cho Tutor.': 'Vướng chỗ nào, bấm vào mình ở góc này để hỏi Mentor. Câu hỏi kèm sẵn trang bạn đang xem, câu trả lời hiện ở trang Hỏi Mentor.' };
      const fix = (x) => (typeof x === 'string' ? (old[x] || x) : isA(x) ? x.map(fix) : isO(x) ? (Object.keys(x).forEach((r) => { x[r] = fix(x[r]); }), x) : x); v = fix(clone(v)); }
    /* 17/12/2026: dòng phụ gói đã lưu còn số viết tay (bản gốc cũ) thì lấy mẫu tự tính của bản gốc ({moiThang}, {tietKiem}, {goc}...), để đổi giá ở Bảng giá là dòng phụ đổi theo. Chữ anh tự viết khác bản gốc cũ thì giữ */
    if ((k === 'APP_PLANS' || k === 'MENTOR' || k === 'MENTOR_MONTHLY') && isA(v) && isA(def)) { const OLD = ['1 khóa · 81.700đ/tháng', '1 khóa · 65.800đ/tháng · tiết kiệm 190.000đ', '1 khóa · trả một lần, tương đương 81.700đ mỗi tháng học', '1 khóa · trả một lần, tương đương 65.800đ mỗi tháng học · tiết kiệm 190.000đ', 'Cả {n} khóa {kythi}, một hạn chung · tặng 1 buổi Mentor định hướng và 1 module tự chọn', 'Trọn bộ {n} khóa kèm Mentor không giới hạn 3 tháng, bắt đầu khi bạn cần', '120.000đ/buổi · mỗi buổi là một ngày gọi video với Mentor ngay trong app (trong ngày vào phòng mấy lượt cũng được) · dùng trong 6 tháng', 'Giảm 10% · gốc 600.000đ · 5 ngày gọi video với Mentor · dùng trong 6 tháng', '450.000đ/tháng · tiết kiệm 150.000đ · không giới hạn số lượt gặp Mentor', 'Trả một lần, tương đương 450.000đ mỗi tháng · tiết kiệm 150.000đ · không giới hạn số lượt gặp Mentor', 'Trọn bộ {n} khóa kèm Mentor không giới hạn 3 tháng (hỏi bài, chữa bài ngắn khi gọi video), bắt đầu khi bạn cần', 'Trả một lần, tương đương 450.000đ mỗi tháng · tiết kiệm 150.000đ · hỏi bài, chữa bài ngắn khi gọi video, không giới hạn số lượt'];
      v = v.map((x) => { const d = x && OLD.includes(x.sub) && def.find((y) => y && y.id === x.id); return d ? Object.assign(clone(x), { sub: d.sub }) : x; }); }
    if (k === 'APP_PLANS' && isA(v) && isA(def) && !v.some((p) => p && p.bundle)) { const by = {}; v.forEach((p) => { if (p && p.id) by[p.id] = p; }); return clone(def).map((p) => (by[p.id] && !p.bundle && +by[p.id].price > 0 ? Object.assign(p, { price: +by[p.id].price }) : p)); }
    /* Tour đã lưu trong admin: thêm các bước của tính năng mới (A.TOUR_NEW, A.ADMIN_TOUR_NEW) mà bản đã lưu chưa có, chèn đúng chỗ như bản gốc */
    if ((k === 'TOUR' || k === 'ADMIN_TOUR') && isA(v) && isA(def)) {
      const NEW = (k === 'TOUR' ? A.TOUR_NEW : A.ADMIN_TOUR_NEW) || [], id = (s) => (s && (s.page || '') + ':' + (s.sel || s.at)) || '', out = clone(v).map((x) => (x && x.at === 'mentor-go' ? Object.assign(x, { at: 'home-mentor' }) : x && k === 'TOUR' && x.page === 'courses' && ['upsell', 'owned', 'ctabs'].includes(x.at) && /Trọn bộ|Đã sở hữu|Mỗi thẻ là một khóa/.test(x.text || '') ? clone(def.find((y) => y && y.page === 'courses' && y.at === (x.at === 'upsell' ? 'goal-more' : x.at)) || x) : x)) /* 22/12/2026: bán theo tháng, tab Mục tiêu của tôi thay thẻ nâng lên Trọn bộ */ /* 22/12/2026: nút Hỏi Mentor ở ô Mentor đã bỏ, bước tour cũ chỉ vào dòng Mentor Trang chủ */, has = new Set(out.map(id));
      def.forEach((s, i) => { if (!s || has.has(id(s)) || !(NEW.includes(s.page) || NEW.includes(id(s)))) return; const prev = def.slice(0, i).reverse().find((x) => has.has(id(x))), at = prev ? out.findIndex((x) => id(x) === id(prev)) + 1 : out.length; out.splice(at, 0, clone(s)); has.add(id(s)); });
      /* 16/12/2026: bước tour học viên đã lưu còn chữ Zoom, giờ trực… mà bản gốc đã bỏ thì lấy chữ bản gốc */
      /* 16/12/2026: admin không điều hành lượt nữa (gộp mục Mentor): bỏ bước cũ trỏ vào chỗ không còn, lấy lại chữ bản gốc cho bước đã đổi nghĩa */
      if (k === 'ADMIN_TOUR') { const GONE = A.ADMIN_TOUR_GONE || [], RESET = A.ADMIN_TOUR_RESET || []; for (let i = out.length - 1; i >= 0; i--) if (GONE.includes(id(out[i]))) out.splice(i, 1); out.forEach((x) => { const d0 = x && RESET.includes(id(x)) && def.find((y) => y && id(y) === id(x)); if (d0) ['title', 'text'].forEach((r) => { x[r] = d0[r]; }); }); }
      if (k === 'TOUR') { const OLDW = /Zoom|giờ trực|ca trực|đang trực|Mentor trực/; out.forEach((x) => { const d0 = x && def.find((y) => y && id(y) === id(x)); if (d0) ['title', 'text'].forEach((r) => { if (typeof x[r] === 'string' && OLDW.test(x[r]) && !OLDW.test(d0[r] || '')) x[r] = d0[r]; }); }); }
      return out;
    }
    if (k === 'UI_EDITS' && isO(v)) { v = clone(v); ['text', 'img'].forEach((r) => { if (!isA(v[r])) v[r] = []; }); return v; }
    if (!def || !isO(v)) return v; v = clone(v);
    if (k === 'BUDDIES') Object.keys(def).forEach((id) => { const L = v[id] && v[id].lines, D = def[id] && def[id].lines; if (isO(L) && isO(D)) Object.keys(D).forEach((t) => { if (!isA(L[t])) L[t] = clone(D[t]); }); });
    /* 22/12/2026: bán theo đầu ra, bỏ lời mời "chọn khóa theo kỳ thi": nháp còn đúng câu gốc cũ thì lấy câu mới */
    if ((k === 'RULES' || k === 'UI_TEXT') && isO(v)) { const OT = { acctTitle: 'Tài khoản đang đăng nhập', lockNoneTitle: 'Buổi này dành cho học viên của khóa', lockNoneText: 'Bạn đang học thử {n} buổi đầu của {khoa}. Mua khóa để học tiếp toàn bộ, tiến độ đã làm vẫn giữ nguyên.', heroNone: 'Bạn chưa có khóa học nào. Học thử miễn phí buổi đầu khóa {khoa}, hoặc chọn khóa theo kỳ thi của bạn', heroTrialDone: 'Bạn đã học thử xong. Chọn khóa theo kỳ thi và trình độ mục tiêu để học tiếp', heroNoCourse: 'Bạn chưa có khóa học nào. Chọn khóa theo kỳ thi và trình độ mục tiêu để bắt đầu', heroPickBtn: 'Xem các khóa học', sideDoneB: 'Chọn khóa để học tiếp', fHomeEmpty: 'Bạn chưa có khóa học nào. Chọn khóa theo kỳ thi và trình độ mục tiêu để học tiếp sau buổi học thử.', grpMine: 'Khóa đang học' }; Object.keys(OT).forEach((r) => { if (v[r] === OT[r] && def[r] != null) v[r] = def[r]; }); }
    if (k === 'RULES') Object.keys(def).forEach((r) => { if (v[r] == null) v[r] = clone(def[r]); else if (isO(def[r]) && isO(v[r])) Object.keys(def[r]).forEach((x) => { if (v[r][x] == null) v[r][x] = def[r][x]; }); });
    if (k === 'UPSELL' && ('pct' in v || OLD_TEXT.test(v.text || ''))) { ['label', 'text', 'btn'].forEach((r) => { v[r] = def[r]; }); delete v.pct; delete v.course; v.off = 0; v.hours = 0; }
    if (k === 'EARLY') ['title', 'text', 'btn'].forEach((r) => { if (OLD_TEXT.test(v[r] || '') || v[r] === 'Chọn khóa {gia}') v[r] = def[r]; });
    /* Thông tin trung tâm: ô mới (Zalo, fanpage thứ hai) lấy giá trị đang chạy; số cũ viết kiểu khác hoặc ô bỏ trống trong nháp cũ thì lấy giá trị mới */
    if (k === 'CONTACT') Object.keys(def).forEach((r) => { const x = v[r]; if (x == null || x === '' || (r === 'hotline' && /^0907\s?345\s?178$|^090 7345178$/.test(String(x).trim()))) v[r] = clone(def[r]); });
    /* Hỏi Mentor: tên mentor lấy theo phòng Zoom (15/12/2026), bỏ danh sách mentor nhập tay và mentor gắn với phòng trong bản đã lưu */
    if (k === 'MENTOR_ROOM') { delete v.mentors; if (isA(v.rooms)) { v.rooms.forEach((r) => { if (isO(r)) { delete r.mentor; delete r.live; } }); v.rooms = v.rooms.filter((r) => !(r && ((r.id === 'p3' && r.name === 'Phòng đặc biệt') || (r.id === 'p4' && r.name === 'Phòng ngoài giờ')))); /* chỉ còn Phòng 1, Phòng 2: phòng mở khi có Mentor trực */ } }
    /* 16/12/2026: lời chào ghi cứng 45 phút, nay theo số phút của khóa đang học ({phut}) */
    if (k === 'UI_TEXT' && isO(v) && (v.heroNote === 'Mỗi buổi chừng 45 phút, từng phần ngắn đi lần lượt.' || v.heroNote === 'Mỗi buổi chừng {phut} phút, từng phần ngắn đi lần lượt.')) { v = clone(v); v.heroNote = 'Mỗi buổi {thoiluong}, từng phần ngắn đi lần lượt.'; }
    if (k === 'UPSELL' || k === 'EARLY' || k === 'AFI' || k === 'HOMEWORK' || k === 'CONSULT' || k === 'GOAL' || k === 'MENTOR_ROOM' || k === 'DISPLAY' || k === 'UI_TEXT' || k === 'COURSE_MAP') Object.keys(def).forEach((r) => { if (v[r] == null) v[r] = def[r]; });
    if ((k === 'AFI' || k === 'HOMEWORK') && isO(def.text)) { if (!isO(v.text)) v.text = {}; Object.keys(def.text).forEach((r) => { if (v.text[r] == null) v.text[r] = def.text[r]; }); }
    /* Trang chọn lộ trình: điền cả ô thiếu trong các nhóm con (câu hỏi, chữ, khả năng đạt, bài kiểm tra) khi nháp cũ thiếu ô mới */
    /* Câu giờ học đổi chữ 22/12/2026 (anh): nháp còn chữ cũ thì lấy chữ mới */
    if (k === 'GOAL' && isO(v)) { if (isO(v.text)) Object.keys(v.text).forEach((x) => { if (typeof v.text[x] === 'string') v.text[x] = v.text[x].replace(/\{(can|co)\} giờ/g, '{$1}'); }); /* 22/12/2026: {can} {co} đã gồm đơn vị (2 giờ 15 phút) */
      if (isO(v.q) && v.q.hpd === 'Mỗi ngày bạn có tối đa bao lâu?') v.q.hpd = def.q.hpd;
      if (isO(v.hint) && /^Chọn khoảng thì/.test(v.hint.when || '')) v.hint.when = def.hint.when; if (isO(v.hint) && /^Thời gian tối đa bạn dành được/.test(v.hint.hpd || '')) v.hint.hpd = def.hint.hpd;
      if (isA(v.hpdOptions) && v.hpdOptions.join() === '0.5,1,1.5,2,3') v.hpdOptions = clone(def.hpdOptions); delete v.whenOptions; delete v.on; } /* thanh trượt thay nút chọn */
    /* 22/12/2026 (anh: tên tùy ngữ cảnh, "Tư vấn đạt mục tiêu"): chữ mặc định cũ trong nháp đổi sang tên mới; chữ đã tự sửa thì giữ */
    { const REN = { 'Theo mục tiêu': 'Tư vấn đạt mục tiêu', 'Chọn lộ trình theo mục tiêu': 'Tư vấn đạt mục tiêu', 'Chọn theo mục tiêu': 'Tư vấn đạt mục tiêu', 'Chưa chắc khóa này hợp? Chọn theo mục tiêu, app gợi ý khóa và gói cho bạn': 'Chưa chắc khóa này hợp? Tư vấn đạt mục tiêu: app gợi ý lộ trình và gói cho bạn', 'Mục tiêu của tôi là lộ trình bạn đang học. Theo mục tiêu giúp bạn chọn đầu ra, số tháng học từ ngày thi và thời gian bạn có.': 'Mục tiêu của tôi là lộ trình bạn đang học. Tư vấn đạt mục tiêu giúp bạn chọn đầu ra, số tháng học từ ngày thi và thời gian bạn có.' };
      const ren = (o, ks) => ks.forEach((x) => { if (o && typeof o[x] === 'string' && REN[o[x]]) o[x] = x === 'shopGoalLink' ? 'Tư vấn đạt mục tiêu mới' : x === 'gMoBtn' ? 'Tư vấn lộ trình cho bạn' : REN[o[x]]; });
      if (k === 'GOAL' && isO(v)) ren(v, ['tabName', 'title']);
      if (k === 'GOAL' && isO(v) && isO(v.text) && v.text.okWhy === 'Bạn có tối đa {co}, chỉ cần {can} là xong trước ngày thi khoảng {du} tuần để ôn.') v.text.okWhy = 'Mỗi ngày bạn có {co} nhưng chỉ cần học {can}. Như vậy bạn vẫn còn khoảng {du} tuần để ôn trước ngày thi.';
      /* Cách tăng khả năng đạt làm lại (22/12/2026): Mentor 10 buổi giá lẻ (mặc định cũ) → combo 5 buổi; thêm why / opt / grpName cho mục mặc định; số % mặc định cũ → mới. Mục đã tự sửa thì giữ */
      if (k === 'GOAL' && isO(v) && isA(v.addons) && isO(def) && isA(def.addons)) {
        const D = (id) => def.addons.find((x) => x.id === id) || {};
        v.addons = v.addons.map((x) => (isO(x) && x.id === 'm10' && x.name === 'Mentor 10 buổi' ? clone(D('m5')) : x));
        if (isO(v.order)) Object.keys(v.order).forEach((f) => { if (isA(v.order[f])) v.order[f] = v.order[f].map((id) => (id === 'm10' && v.addons.some((x) => x.id === 'm5') ? 'm5' : id)); });
        const OLD = { mu3: 7, mock: 6 };
        v.addons.forEach((x) => { if (isO(x) && x.id === 'mock' && x.name === 'Chấm Mock test 1-1 (10 bài)') { x.name = D('mock').name; if (x.desc === 'Mentor chấm, chữa full đề Viết, Nói 1-1 với bạn') x.desc = D('mock').desc; } });
        if (isA(v.focusOptions)) v.focusOptions.forEach((o) => { const N = { 'Tự học trên app là chính': ['Tự học trên app', 'Theo lộ trình, chi phí gọn'], 'App + có người kèm': ['Học trên app, có Mentor kèm', 'Được hỏi bài và chữa bài 1-1'], 'Học lớp có giáo viên': ['Lớp có giáo viên', 'Học trực tuyến theo lịch cố định'] }[isA(o) && o[1]]; if (N) { o[1] = N[0]; o[2] = N[1]; } });
        if (isO(v.hint)) { const H0 = { now: 'Chưa chắc trình độ? Làm bài kiểm tra đầu vào khoảng 10 phút, app tự xếp cho bạn.', when: 'Kéo tới khoảng thời gian còn lại trước ngày thi; chưa chắc thì chọn mốc sớm để không trễ.', hpd: 'Kéo tới mức bạn giữ được đều đặn, tính {ngay} ngày mỗi tuần. App sẽ khuyến nghị con số vừa đủ.' }; Object.keys(H0).forEach((h) => { if (v.hint[h] === H0[h]) v.hint[h] = def.hint[h]; }); }
        v.addons.forEach((x) => { if (!isO(x)) return; const d = D(x.id); ['why', 'opt', 'grpName'].forEach((f) => { if (x[f] == null && d[f] != null) x[f] = d[f]; }); if (OLD[x.id] != null && x.gain === OLD[x.id]) x.gain = d.gain; });
      }
      if (k === 'GOAL' && isO(v) && isA(v.paceOptions)) v.paceOptions.forEach((o) => { if (isA(o) && o[0] === 'mid' && !o[2]) o[2] = 'Đều đặn theo lộ trình chuẩn'; }); /* thẻ cùng hàng đều có dòng phụ */
      if (k === 'GOAL' && isO(v) && isO(v.ladders)) Object.values(v.ladders).forEach((L) => isA(L) && L.forEach((l) => { if (isA(l) && l[1] === 'Mất gốc, A1') l[1] = 'Mới bắt đầu (A1)'; })); /* tránh từ "mất gốc" với khách (chuyên gia tuyển sinh 22/12/2026) */
      if (k === 'GOAL' && isO(v) && isO(v.ladders) && isA(v.ladders.TOEIC)) v.ladders.TOEIC.forEach((l) => { if (isA(l) && l[2] == null && (l[0] === '0' || l[0] === '300')) l[2] = l[0] === '0' ? '250' : '300'; }); /* chặng TOEIC bắt đầu từ mức đầu vào (22/12/2026) */
      if (k === 'COURSE_INFO' && isO(v) && isO(v['toeic-450']) && v['toeic-450'].from === '300') v['toeic-450'].from = '250';
      if (k === 'UI_TEXT' && isO(v)) ren(v, ['gMoBtn', 'shopGoalLink', 'cdGoal']);
      if (k === 'CONSULT' && isO(v) && v.zaloIntro === 'Bấm nút bên dưới để mở Zalo của trung tâm. App chép sẵn bản tóm tắt lựa chọn của bạn, chỉ cần dán vào khung chat rồi gửi.') v.zaloIntro = def && def.zaloIntro; /* Zalo: khung tóm tắt hiện trước (22/12/2026) */
      if (k === 'TOUR' && isA(v)) v.forEach((st) => ren(st, ['title', 'text'])); }
    /* 22/12/2026: bài kiểm tra từ một bộ câu (test.questions) thành nhiều đề (test.sets). Nháp còn bộ câu mẫu cũ thì nhận các đề mới; bộ câu đã sửa thì giữ thành một đề dùng cho mọi kỳ thi */
    if (k === 'GOAL' && isO(v) && isO(v.test) && !isA(v.test.sets) && isA(v.test.questions)) { const Q = v.test.questions, mau = Q.length === 12 && /^She ___ a nurse/.test((Q[0] || {}).q || '') && /put off/.test(JSON.stringify(Q[11] || {})); /* bộ 12 câu mẫu cũ */ if (!mau) v.test.sets = [{ id: 'mau', exam: '', name: 'Đề mẫu', questions: v.test.questions }]; delete v.test.questions; }
    if (k === 'GOAL' && isO(v) && isO(v.test) && typeof v.test.intro === 'string') v.test.intro = v.test.intro.replace('Xong bài, app xếp trình độ và mang kết quả về trang chọn lộ trình.', 'Xong bài, app xếp trình độ và gợi ý lộ trình ngay.');
    if (k === 'GOAL' && isO(v) && isO(def)) ['q', 'hint', 'odds', 'text', 'auto', 'order', 'test', 'ladders', 'goals'].forEach((r) => { if (isO(v[r]) && isO(def[r])) Object.keys(def[r]).forEach((x) => { if (v[r][x] == null) v[r][x] = clone(def[r][x]); }); });
    /* Chữ trên trang Hỏi Mentor: bản đã lưu thiếu dòng mới thì lấy chữ mặc định */
    if (k === 'MENTOR_ROOM' && !String(v.api || '').trim() && def.api) v.api = def.api;
    if (k === 'MENTOR_ROOM' && isO(v) && (v.offText === 'Ngoài giờ trực, bạn gửi câu hỏi bằng chữ. Mentor trả lời trong ca trực kế tiếp, câu trả lời hiện ngay ở trang này.' || v.offText === 'Chưa có Mentor trực, bạn gửi câu hỏi bằng chữ. Mentor trả lời khi vào ca, câu trả lời hiện ngay ở trang này.')) v.offText = def.offText;
    /* 15/12/2026 anh hạ mỗi lượt từ 15 xuống 5 phút: bản đã lưu còn số cũ (15 phút, báo trước 2 phút) thì đổi theo */
    if (k === 'MENTOR_ROOM' && isO(v) && +v.turnMins === 15) { v.turnMins = 5; if (+v.warnMins === 2) v.warnMins = 1; } /* nội dung đã lưu trước khi có máy chủ: dùng link mặc định */
    if (k === 'MENTOR_ROOM' && isA(v.rooms) && isA(def.rooms)) v.rooms.forEach((r) => { if (isO(r) && r.img == null) { const d0 = def.rooms.find((x) => x.id === r.id); if (d0 && d0.img) r.img = d0.img; } }); /* ảnh góc thẻ phòng (16/12/2026): phòng đã lưu trước đó lấy ảnh mặc định */
    /* 16/12/2026 anh chốt: phía học viên không nhắc Zoom, không dùng từ của nhân sự (giờ trực, ca trực). Chữ đã lưu còn các từ này mà chữ mặc định đã bỏ thì lấy chữ mặc định */
    { const OLDW = /Zoom|giờ trực|ca trực|Ca trực|đang trực|Mentor trực|hết ca|lịch trực/; const fixW = (o, d) => { if (isO(o) && isO(d)) Object.keys(d).forEach((r) => { if (typeof o[r] === 'string' && typeof d[r] === 'string' && OLDW.test(o[r]) && !OLDW.test(d[r])) o[r] = d[r]; }); };
      if (k === 'MENTOR_ROOM' && isO(def)) { fixW(v, def); fixW(v.text, def.text); } }
    if (k === 'MENTOR_ROOM' && isO(def.text)) { if (!isO(v.text)) v.text = {}; Object.keys(def.text).forEach((r) => { if (v.text[r] == null || /bằng chữ|Tutor cũ/.test(v.text[r])) v.text[r] = def.text[r]; }); } /* chữ cũ "gửi câu hỏi bằng chữ" (16/12/2026 đổi cách nói), "Tutor cũ" (audit 17/12) */
    return v;
  };
  /* 22/12/2026 (anh: câu chữ khó đọc): đổi chữ mặc định thì bản lưu còn ĐÚNG câu mặc định cũ lấy câu mới, câu đã tự sửa giữ nguyên.
     A.CHU_CU (data/chu-cu.js) do scripts/chu-cu.js sinh: mã câu cũ → mã câu mới. Chạy sau cùng, sau các lượt đổi chữ cũ ở trên */
  const maCau = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length.toString(36); };
  const cauMoi = {}, moiTheoMa = (k) => { if (!cauMoi[k]) { const m = cauMoi[k] = {}, need = new Set(Object.values(A.CHU_CU[k])), go = (x) => { if (typeof x === 'string') { const h = maCau(x); if (need.has(h)) m[h] = x; } else if (x && typeof x === 'object') Object.values(x).forEach(go); }; go(GOC[k]); } return cauMoi[k]; };
  const GOC = {}; Object.keys(A.CHU_CU || {}).forEach((k) => { if (A[k] !== undefined) GOC[k] = clone(A[k]); });
  const fill0 = A.contentFill;
  A.contentFill = (k, v, def) => { v = fill0(k, v, def); const M = (A.CHU_CU || {})[k]; if (!M || !GOC[k] || !v || typeof v !== 'object') return v;
    const N = moiTheoMa(k), go = (x) => { if (typeof x === 'string') { const h = M[maCau(x)]; return h && N[h] !== undefined ? N[h] : x; } if (x && typeof x === 'object') Object.keys(x).forEach((r) => { x[r] = go(x[r]); }); return x; };
    return go(clone(v)); };
  const apply = (src) => Object.keys(src).forEach((k) => { if (KEYS.includes(k) && A.contentOK(k, src[k])) A[k] = A.contentFill(k, src[k]); });
  /* Khóa đã bỏ (IELTS): bản nháp / bản xuất bản cũ còn giữ thì lọc đi */
  const GONE = (id) => /^ielts-|^vstep-ld$/.test(String(id || '')); /* vstep-ld: khóa Luyện đề cấp tốc, sale bỏ 17/12/2026 (thay bằng VSTEP B1 Cấp tốc) */
  const prune = () => { if (Array.isArray(A.COURSES)) A.COURSES = A.COURSES.filter((c) => !(c && (GONE(c.id) || c.exam === 'IELTS'))); ['SYLLABUS', 'COURSE_INFO', 'COURSE_SESSIONS'].forEach((k) => { const o = A[k]; if (o && typeof o === 'object' && !Array.isArray(o)) Object.keys(o).forEach((id) => { if (GONE(id)) delete o[id]; }); }); if (A.EXAMS && A.EXAMS.IELTS) delete A.EXAMS.IELTS; if (A.PATHS && A.PATHS.IELTS) delete A.PATHS.IELTS; if (A.PATHS) Object.keys(A.PATHS).forEach((e) => { if (Array.isArray(A.PATHS[e])) A.PATHS[e] = A.PATHS[e].filter((id) => !GONE(id)); }); };
  const upcoming = () => { const m = A.MAIN_COURSE || 'vstep-b1'; if (A.SYLLABUS && A.SYLLABUS[m] && A.VSTEP_SESSIONS) A.VSTEP_UPCOMING = A.SYLLABUS[m].slice(A.VSTEP_SESSIONS.length).map((x) => ({ no: x[0], title: x[1], focus: x[2] })); };
  /* Áp nội dung mới khi app đang chạy (khung xem trước của trình soạn, hoặc sửa trực tiếp bằng quyền admin) */
  A.applyContent = (src) => { try { apply(src || {}); mig(); prune(); upcoming(); } catch (e) { /* bỏ qua */ } };
  try {
    apply(pub);
    A.CONTENT_PUBLISHED = pub;
    if (preview && !window.ITTS_ADMIN) apply(draft);
    mig();
    prune();
    upcoming();
  } catch (e) { /* dữ liệu chỉnh hỏng thì vẫn chạy bằng nội dung gốc */ }
})(window.App);
