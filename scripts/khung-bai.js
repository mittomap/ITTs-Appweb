/* Khung buổi học và thẻ đề: phần nhẹ để vẽ danh sách trước khi tải nội dung. Dùng chung cho scripts/chia-goi.js (bản tĩnh) và next/lib/may-chu/kho.ts (bản Next.js, bài lấy từ PostgreSQL). */
const TVM = require('../src/js/views/tvideo.js').main, tvN = (g) => { const M = TVM(g); return (g.segs || []).filter((x) => x && x.ask && M.has(x.id)).length || 1; }; /* số câu trên mạch chính, như A.tvCount */
/* Khung buổi: tên, số buổi, phút, trọng tâm, tên phần, loại từng trang. Đủ để vẽ danh sách buổi, phần trăm, mở khóa, đếm câu sai */
const khung = (ss, isMain) => ss.map((s, si) => {
  const o = {}; Object.keys(s).forEach((x) => { if (!['parts', 'self'].includes(x)) o[x] = s[x]; });
  o.parts = (s.parts || []).map((p) => {
    const q = {}; Object.keys(p).forEach((x) => { if (!['pages', 'tips'].includes(x)) q[x] = p[x]; });
    /* loại trang; thêm dấu ! khi trang có tiếng (tính tiến độ kỹ năng Nghe); Buổi 1 khóa chính giữ thẻ từ (câu gõ thử ở trang Trải nghiệm của khách lấy từ đây) */
    q.pages = (p.pages || []).map((g) => (isMain && !si && g.kind === 'cards' ? { kind: g.kind, items: g.items } : g.kind + (g.kind === 'passage' ? '#' + (g.qs || []).length : g.kind === 'tvideo' ? '#' + tvN(g) + (g.fast ? '~' : '') : '') + (g.audio ? '!' : ''))); /* #n: số câu con, để đếm câu đúng (A.partTally) khớp trước và sau khi tải nội dung */
    if ((p.pages || []).some((g) => g.kind === 'passage' && g.plain)) q.th = 1; /* có bài giảng: nút Sổ ngữ pháp hiện được trước khi tải nội dung */
    return q;
  });
  return o;
});
/* Mở khung ở trình duyệt: loại trang viết gọn thành đối tượng, đánh dấu __stub. Viết bằng chữ để nhúng vào gói mã */
const MO = `(a) => { a.forEach((s) => s.parts.forEach((p) => { p.pages = p.pages.map((k) => { if (typeof k !== 'string') return k; const m = k.match(/^(\\w+)(?:#(\\d+))?(~?)(!?)$/), o = { kind: m[1] }; if (m[2]) o.nq = +m[2]; if (m[3]) o.fast = true; if (m[4]) o.audio = 1; return o; }); })); Object.defineProperty(a, '__stub', { value: true }); return a; }`;
/* Thẻ đề: tên, kỹ năng, khóa, phút, mô tả; không có câu hỏi, bài đọc */
const the = (t) => { const o = {}; Object.keys(t).forEach((k) => { const v = t[k]; if (k === 'prompt' || k === 'sample') return; if (k === 'blocks') o[k] = v.map((b) => ({ skill: b.skill })); else if (Array.isArray(v)) o[k] = []; else if (v === null || typeof v !== 'object') o[k] = v; }); return o; };
module.exports = { khung, the, MO };
