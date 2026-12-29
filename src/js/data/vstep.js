/* =========================================================
   Nội dung khóa VSTEP — soạn theo cấu trúc một buổi học của handout:
   1 Vocabulary · 2 Noticing · 3 Grammar · 4 Practice · 5 VSTEP
   Mỗi trang có đúng MỘT tương tác; học viên bấm "Tiếp" cho đến hết buổi.
   Câu hỏi do trung tâm soạn theo dạng đề VSTEP, không phải đề thi chính thức.

   Các loại trang (kind):
   cards    – thẻ từ: đoán nghĩa từ ví dụ rồi lật xem nghĩa
   theory   – bảng lý thuyết + 1 câu kiểm tra nhanh
   dialogue – lời thoại (có nút nghe) + 1 câu hỏi
   mc       – trắc nghiệm (có thể kèm tranh, câu, đoạn đọc hoặc đoạn nghe)
   type     – gõ đáp án vào chỗ trống
   order    – bấm các ô chữ để ghép thành câu
   speak    – nói theo giờ, ghi âm (nếu trình duyệt cho phép) và tự chấm
   write    – viết bài, đếm từ, tự chấm theo tiêu chí
   ========================================================= */
(function (A) {
  A.VSTEP_SESSIONS = []; /* nội dung cả 27 buổi ở sessions-vstep-b1ft.js (nạp ngay sau) */

  /* Các buổi tiếp theo trong lộ trình (đang cập nhật) */
  A.VSTEP_UPCOMING = [
    { no: 3, title: 'Work & study', focus: 'Thì quá khứ đơn · Listening Part 2' },
    { no: 4, title: 'Health & lifestyle', focus: 'Should / must · Speaking Part 2' },
    { no: 5, title: 'Technology', focus: 'Hiện tại hoàn thành · Reading Part 2' },
    { no: 6, title: 'Environment', focus: 'Câu điều kiện · Writing Task 2' },
    { no: 7, title: 'Travel & culture', focus: 'Mệnh đề quan hệ · Listening Part 3' },
    { no: 8, title: 'Mock test', focus: 'Thi thử 4 kỹ năng · Speaking Part 3' }
  ];

  /* Nội dung buổi của các khóa khác khóa chính: { mã khóa: [buổi, ...] }, buổi gắn với dòng lộ trình qua số buổi (no) */
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  const MAINC = () => A.MAIN_COURSE || 'vstep-b1ft';
  const okS = (s) => s && typeof s === 'object' && Array.isArray(s.parts);
  A.sessionsOf = (cid) => (cid === MAINC() ? A.VSTEP_SESSIONS : (((A.COURSE_SESSIONS || {})[cid]) || []).filter(okS));
  A.courseOfSession = (id) => { if (A.VSTEP_SESSIONS.some((s) => s.id === id)) return MAINC(); const C = A.COURSE_SESSIONS || {}; return Object.keys(C).find((k) => k !== MAINC() && (C[k] || []).some((s) => okS(s) && s.id === id)) || null; };
  A.findSession = (id) => { const c = A.courseOfSession(id); return c ? A.sessionsOf(c).find((s) => s.id === id) : undefined; };
  /* Khóa có bài học để vào học: khóa chính, hoặc khóa đã soạn ít nhất một buổi */
  A.courseHasLessons = (c) => !!c && (c.id === MAINC() ? !!c.content || A.VSTEP_SESSIONS.length > 0 : A.sessionsOf(c.id).length > 0);
  /* Số buổi nói với học viên: đủ bài thì "20 buổi"; mở một phần, chưa có bài thì nói rõ (chữ: UI_TEXT sesFull, sesPart, sesSoon). Đếm từ bài đang có thật, không từ số dự kiến */
  A.sesTx = (c) => { const T = A.UI_TEXT || {}, n = A.sessionsOf(c.id).length, tot = +c.sessions || n, k = !(A.selling && A.selling()) /* chưa mở bán: coi như đủ bài (anh 28/12/2026) */ || n >= tot || (!n && A.courseHasLessons(c)) ? 'sesFull' : n ? 'sesPart' : 'sesSoon';
    return String(T[k] || { sesFull: '{tong} bài', sesPart: 'dự kiến {tong} bài, đang mở dần (hiện có {co} bài)', sesSoon: 'dự kiến {tong} bài, đang soạn bài' }[k]).replace('{tong}', tot).replace('{co}', n); };
  /* Vị trí buổi trong trình soạn (#/soan/khoa-hoc/<khóa>/<vị trí>): khóa chính theo thứ tự buổi, khóa khác theo dòng lộ trình cùng số buổi */
  A.studioSi = (cid, S) => (cid === MAINC() ? A.VSTEP_SESSIONS.indexOf(S) : ((A.SYLLABUS || {})[cid] || []).findIndex((r) => String(r[0]) === String(S.no)));
  /* Các dòng lộ trình chưa có nội dung, hiện "Đang cập nhật" */
  A.upcomingOf = (cid) => { if (cid === MAINC()) return A.VSTEP_UPCOMING || []; const ss = A.sessionsOf(cid); return ((A.SYLLABUS || {})[cid] || []).filter((r) => !ss.some((s) => String(s.no) === String(r[0]))).map((x) => ({ no: x[0], title: x[1], focus: x[2] })); };
  /* Trải phẳng các trang của một buổi: [{pi, gi, page}] */
  A.flatPages = (s) => { const out = []; s.parts.forEach((p, pi) => p.pages.forEach((page, gi) => out.push({ pi, gi, page }))); return out; };
})(window.App);
