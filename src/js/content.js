/* Nội dung chỉnh từ trang quản trị.
   - window.ITTS_CONTENT (file content-data.js ở thư mục gốc): bản đã xuất bản, áp cho mọi học viên.
   - localStorage 'itts-admin-draft': bản nháp của người quản trị, chỉ áp trên máy đó khi bật xem trước.
   Chạy sau mọi file dữ liệu và trước app.js, nên lần vẽ đầu tiên đã dùng nội dung mới. */
(function (A) {
  const KEYS = ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'EXAMS', 'PATHS', 'VSTEP_FORMAT', 'VSTEP_LEVELS', 'LEVEL_COLORS',
    'PRACTICE', 'MOCKS', 'QTYPES', 'VTOPICS', 'VOCAB_TOPICS', 'WORD_PIC', 'TOPIC_ART', 'POS',
    'MODULES', 'PIC_SETS', 'SHADOW', 'PHRASES', 'COPY_EXTRA',
    'APP_PLANS', 'MENTOR', 'MENTOR_MONTHLY', 'MENTOR_PRICE', 'MODULE_PRICE', 'MODULE_OFF', 'DISCOUNT', 'COMBO', 'RENEW', 'EXTRA_MONTHS', 'COURSE_PAID', 'MAIN_COURSE',
    'BUDDIES', 'BUBBLES', 'EXAM_CENTERS', 'EXAM_SESSIONS'];
  const clone = (v) => JSON.parse(JSON.stringify(v));
  A.CONTENT_KEYS = KEYS;
  if (window.ITTS_ADMIN) { A.CONTENT_DEFAULTS = {}; KEYS.forEach((k) => { if (A[k] !== undefined) A.CONTENT_DEFAULTS[k] = clone(A[k]); }); }
  const pub = window.ITTS_CONTENT || {};
  let draft = {};
  try { draft = JSON.parse(localStorage.getItem('itts-admin-draft') || '{}') || {}; } catch (e) { draft = {}; }
  /* Bật "Quyền admin" trên app thì luôn dùng bản nháp để sửa trực tiếp */
  const preview = localStorage.getItem('itts-admin-preview') !== '0' || localStorage.getItem('itts-admin-mode') === '1';
  const apply = (src) => Object.keys(src).forEach((k) => { if (KEYS.includes(k) && src[k] !== undefined) A[k] = clone(src[k]); });
  const upcoming = () => { const m = A.MAIN_COURSE || 'vstep-b1'; if (A.SYLLABUS && A.SYLLABUS[m] && A.VSTEP_SESSIONS) A.VSTEP_UPCOMING = A.SYLLABUS[m].slice(A.VSTEP_SESSIONS.length).map((x) => ({ no: x[0], title: x[1], focus: x[2] })); };
  /* Áp nội dung mới khi app đang chạy (khung xem trước của trình soạn, hoặc sửa trực tiếp bằng quyền admin) */
  A.applyContent = (src) => { try { apply(src || {}); upcoming(); } catch (e) { /* bỏ qua */ } };
  try {
    apply(pub);
    A.CONTENT_PUBLISHED = pub;
    if (preview && !window.ITTS_ADMIN) apply(draft);
    upcoming();
  } catch (e) { /* dữ liệu chỉnh hỏng thì vẫn chạy bằng nội dung gốc */ }
})(window.App);
