/* Sơ đồ URL của app học viên: một nơi duy nhất để tạo link (A.url.*), đọc link (A.parseRoute) và chuyển link cũ sang link mới (A.legacyHash).
   Khóa '#/...' ở đây là tên trang trong code; thanh địa chỉ không có dấu # (src/js/duong-dan.js đổi qua lại). Quy ước: tiếng Việt không dấu, chữ thường, nối bằng gạch ngang; có thứ bậc
   (khoa-hoc › buoi › phan, luyen-tap › ky-nang › de, module › ten-module › bai, dang-ky-thi › ho-so).
   Thêm màn hình mới: thêm hàm tạo link vào A.url, thêm dòng vào ROUTES ở app.js, thêm tiêu đề vào src/dia-chi.json, nếu thay link cũ thì thêm vào LEGACY bên dưới. */
(function (A) {
  const SK = { core: 'core', reading: 'doc', listening: 'nghe', writing: 'viet', speaking: 'noi', mixed: 'tong-hop' };
  const SKR = { core: 'core', doc: 'reading', nghe: 'listening', viet: 'writing', noi: 'speaking', 'tong-hop': 'mixed' };
  const QT = { main: 'y-chinh', detail: 'chi-tiet', vocab: 'tu-trong-ngu-canh', infer: 'suy-luan', purpose: 'muc-dich-quan-diem', ann: 'thong-bao-ngan', conv: 'hoi-thoai', talk: 'bai-noi-dai' };
  const QTR = {}; Object.keys(QT).forEach((k) => { QTR[QT[k]] = k; });
  const WR = { copy: 'luyen-go', dict: 'nghe-chep' };
  /* Mã nội dung dạng "reading-4", "mock-2" hiện thành "de-4", "de-2"; mã khác giữ nguyên */
  const deOf = (id, pre) => (id.indexOf(pre + '-') === 0 && /^\d+$/.test(id.slice(pre.length + 1)) ? 'de-' + id.slice(pre.length + 1) : id);
  const idOf = (slug, pre) => (/^de-\d+$/.test(slug) ? pre + '-' + slug.slice(3) : slug);
  const sess = (sid) => (A.findSession && A.findSession(sid)) || null;
  const sub = (base, id) => base + (id ? '/' + encodeURIComponent(id) : '');

  A.url = {
    home: () => '#/',
    plan: () => '#/lo-trinh',
    courses: () => '#/khoa-hoc',
    course: (cid) => '#/khoa-hoc/' + cid,
    /* Bài theo số thứ tự trong khóa: dùng cho bài chưa mở (chưa có mã bài); đã có mã bài thì dùng lesson() */
    buoi: (cid, no) => A.url.course(cid) + '/buoi-' + no,
    /* Sổ câu sai của khóa: gom câu sai mọi buổi */
    homework: () => '#/bai-giao',
    mistakes: (cid) => '#/khoa-hoc/' + (cid || (A.myCourse && A.myCourse()) || A.MAIN_COURSE || 'vstep-b1ft') + '/so-cau-sai',
    /* part: số thứ tự phần (0..), bằng số phần của buổi là trang cuối buổi (Bài tập và tài liệu, hoặc Tự đánh giá). Địa chỉ giữ chữ tu-danh-gia để link cũ còn mở được */
    lesson: (sid, part) => {
      const s = sess(sid), base = '#/khoa-hoc/' + ((A.courseOfSession && A.courseOfSession(sid)) || A.MAIN_COURSE || 'vstep-b1ft') + '/' + (s ? 'buoi-' + s.no : 'buoi-' + sid);
      if (part == null || !s) return base;
      return base + (part >= s.parts.length ? '/tu-danh-gia' : '/phan-' + (part + 1));
    },
    practice: () => '#/luyen-tap',
    /* Kho đề luyện của một kỳ thi (tab ở trang Luyện tập) */
    kho: (ex) => '#/luyen-tap/kho-de-' + String(ex || 'VSTEP').toLowerCase(),
    /* Sổ câu sai riêng của Luyện tập và của Thi thử */
    practiceWrong: () => '#/luyen-tap/so-cau-sai',
    mockWrong: () => '#/thi-thu/so-cau-sai',
    /* untimed: true không bấm giờ, false có bấm giờ, bỏ trống: chưa chọn, bấm link thì hiện hộp chọn (views/practice.js) */
    exam: (id, untimed) => {
      const T = (A.PRACTICE || []).find((x) => x.id === id), sk = T ? T.skill : String(id).split('-')[0];
      return '#/luyen-tap/' + (SK[sk] || sk) + '/' + deOf(id, sk) + (untimed == null ? '' : untimed ? '/khong-bam-gio' : '/bam-gio');
    },
    /* Xem lại bài luyện đã nộp gần nhất của một đề (A.lastResult) */
    result: (id) => A.url.exam(id) + '/ket-qua',
    /* Bài luyện Mentor giao trong phòng */
    mentorHw: (k) => '#/luyen-tap/bai-mentor/' + encodeURIComponent(k),
    drill: (kind) => (kind === 'daily' ? '#/luyen-tap/luyen-nhanh' : '#/luyen-tap/dang-cau/' + (QT[kind] || kind)),
    mocks: () => '#/thi-thu',
    /* Tab Thi thử của một kỳ thi */
    khoThi: (ex) => '#/thi-thu/kho-de-' + String(ex || 'VSTEP').toLowerCase(),
    mock: (id) => '#/thi-thu/' + deOf(id, 'mock'),
    more: () => '#/module',
    vocab: (tid) => sub('#/module/tu-vung', tid),
    notebook: () => '#/module/tu-vung/so-tay',
    write: (how, id) => sub('#/module/' + (WR[how] || WR.copy), id),
    pic: (id) => sub('#/module/nhin-tranh', id),
    shadow: (id) => sub('#/module/shadowing', id),
    phrases: (id) => sub('#/module/cau-mau', id),
    progress: () => '#/tien-do',
    profile: () => '#/ho-so',
    buddy: () => '#/ho-so/ban-dong-hanh',
    titles: () => '#/ho-so/danh-hieu',
    mentor: () => '#/hoi-mentor',
    examRegs: () => '#/dang-ky-thi',
    examRegNew: () => '#/dang-ky-thi/moi',
    examReg: (id) => '#/dang-ky-thi/' + id,
    examRegEdit: (id) => '#/dang-ky-thi/' + id + '/sua'
  };

  /* Đọc các đoạn có mã nội dung trong link mới */
  A.routeIds = {
    session: (n, cid) => { const s = ((A.sessionsOf && cid ? A.sessionsOf(cid) : A.VSTEP_SESSIONS) || []).find((x) => String(x.no) === n); return s ? s.id : null; },
    exam: (skSlug, slug) => { const sk = SKR[skSlug]; if (!sk) return null; const id = idOf(slug, sk); const L = A.PRACTICE || []; if (L.some((x) => x.id === id)) return id; /* link cũ .../doc/de-4 (đề mẫu đã thay ngày 28/12/2026): mở đề VSTEP thứ 4 của kỹ năng đó */ const c = /^de-(\d+)$/.exec(slug), T = c && L.filter((x) => x.skill === sk && A.examOf(x) === 'VSTEP')[c[1] - 1]; return T ? T.id : A.decURI(slug); },
    drill: (slug) => QTR[slug] || slug,
    mock: (slug) => { const id = idOf(slug, 'mock'); const co = (x) => (A.MOCKS || []).some((m) => m.id === x), moi = 'mock-olms-v' + String(slug).slice(3).padStart(2, '0'); return co(id) ? id : /^de-\d+$/.test(slug) && co(moi) ? moi /* link cũ thi-thu/de-1 */ : A.decURI(slug); },
    write: (slug) => (slug === WR.dict ? 'dict' : 'copy')
  };

  /* Link cũ (trước 12/2026) → link mới. Trả về null nếu không phải link cũ. */
  const U = A.url, dec = (s) => (s == null ? s : A.decURI(s));
  const LEGACY = [
    [/^#\/plan$/, () => U.plan()],
    [/^#\/courses$/, () => U.courses()],
    [/^#\/course\/([\w-]+)$/, (m) => U.course(m[1])],
    [/^#\/learn\/(\w+)$/, (m) => U.lesson(m[1])],
    [/^#\/practice$/, () => U.practice()],
    [/^#\/exam\/([\w-]+)(\/luyen)?$/, (m) => U.exam(m[1], m[2] ? true : undefined)],
    [/^#\/drill\/(\w+)$/, (m) => U.drill(m[1])],
    [/^#\/mock$/, () => U.mocks()],
    [/^#\/mock\/([\w-]+)$/, (m) => U.mock(m[1])],
    [/^#\/more$/, () => U.more()],
    [/^#\/vocab$/, () => U.vocab()],
    [/^#\/vocab\/mine$/, () => U.notebook()],
    [/^#\/vocab\/t\/([^/]+)$/, (m) => U.vocab(dec(m[1]))],
    [/^#\/write(?:\/(copy|dict))?(?:\/([^/]+))?$/, (m) => U.write(m[1], dec(m[2]))],
    [/^#\/pic(?:\/([^/]+))?$/, (m) => U.pic(dec(m[1]))],
    [/^#\/shadow(?:\/([^/]+))?$/, (m) => U.shadow(dec(m[1]))],
    [/^#\/phrases(?:\/([^/]+))?$/, (m) => U.phrases(dec(m[1]))],
    [/^#\/progress$/, () => U.progress()],
    [/^#\/profile$/, () => U.profile()],
    [/^#\/profile\/buddy$/, () => U.buddy()],
    [/^#\/ho-so\/dang-ky-thi$/, () => U.examRegs()],
    [/^#\/ho-so\/dang-ky-thi\/(.+)$/, (m) => '#/dang-ky-thi/' + m[1]],
    [/^#\/(?:so-tay|huong-dan)(?:\/.*)?$/, () => '#/'], /* Sổ tay hướng dẫn bằng ảnh đã bỏ (anh 30/12/2026): link cũ về Trang chủ */
    [/^#\/exam-reg$/, () => U.examRegs()],
    [/^#\/exam-reg\/new$/, () => U.examRegNew()],
    [/^#\/exam-reg\/edit\/([\w-]+)$/, (m) => U.examRegEdit(m[1])],
    [/^#\/exam-reg\/r\/([\w-]+)$/, (m) => U.examReg(m[1])]
  ];
  A.legacyHash = (h) => {
    h = (h || '').replace(/\/+$/, '') || '#/';
    for (const [re, fn] of LEGACY) { const m = h.match(re); if (m) return fn(m); }
    return null;
  };

  /* Tên khu vực của một link (dùng cho bong bóng lời nhắn...) */
  A.routeArea = (h) => {
    h = A.legacyHash(h) || h || '#/';
    if (/^#\/?$/.test(h) || /^#\/lo-trinh/.test(h)) return 'home';
    if (/^#\/khoa-hoc\/[\w-]+\/buoi-/.test(h)) return 'lesson';
    if (/^#\/khoa-hoc\/[\w-]+\/so-cau-sai/.test(h)) return 'mistakes';
    if (/^#\/khoa-hoc/.test(h)) return 'course';
    if (/^#\/(luyen-tap|thi-thu)\/so-cau-sai/.test(h)) return h.indexOf('#/thi-thu') === 0 ? 'mock' : 'practice';
    if (/^#\/luyen-tap\/(core|doc|nghe|viet|noi)\//.test(h)) return 'exam';
    if (/^#\/luyen-tap/.test(h)) return 'practice';
    if (/^#\/thi-thu\/(?!kho-de-)./.test(h)) return 'mockTest';
    if (/^#\/thi-thu/.test(h)) return 'mock';
    if (/^#\/module\/tu-vung\/so-tay/.test(h)) return 'notebook';
    if (/^#\/module/.test(h)) return 'modules';
    if (/^#\/tien-do/.test(h)) return 'progress';
    if (/^#\/hoi-mentor/.test(h)) return 'mentor';
    if (/^#\/ho-so/.test(h)) return 'profile';
    return null;
  };
})(window.App);
