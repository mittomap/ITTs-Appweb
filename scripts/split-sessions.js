/* Tách nội dung buổi của các khóa phụ cho bản đóng gói index.html (gọi từ scripts/build.sh).
   node scripts/split-sessions.js <file khung> <file nội dung> <sessions-x.js> ...
   - file khung: A.COURSE_SESSIONS[mã] chỉ còn khung buổi (tên, số buổi, phút, trọng tâm, tên phần, loại từng trang), có cờ __stub.
     Đủ để vẽ danh sách buổi, phần trăm, mở khóa, đếm câu sai. Nằm trong gói chính, đúng chỗ các file sessions-*.js trong dev.html.
   - file nội dung: chạy nguyên các file sessions-*.js vào một bảng riêng rồi trao cho A.sessionsArrive (src/js/sessionsload.js). */
const fs = require('fs'), vm = require('vm');
const [stubOut, fullOut, ...files] = process.argv.slice(2);
const D = {};
files.forEach((f) => {
  const w = { App: { COURSE_SESSIONS: {} } };
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), { window: w });
  Object.entries(w.App.COURSE_SESSIONS).forEach(([k, ss]) => {
    D[k] = ss.map((s) => {
      const o = {}; Object.keys(s).forEach((x) => { if (!['parts', 'self'].includes(x)) o[x] = s[x]; });
      o.parts = (s.parts || []).map((p) => { const q = {}; Object.keys(p).forEach((x) => { if (!['pages', 'tips'].includes(x)) q[x] = p[x]; }); q.pages = (p.pages || []).map((g) => g.kind); if ((p.pages || []).some((g) => g.kind === 'passage' && g.plain)) q.th = 1; /* có bài giảng: nút Sổ ngữ pháp hiện được trước khi tải nội dung */ return q; });
      return o;
    });
  });
});
fs.writeFileSync(stubOut, `/* khung buổi các khóa phụ (scripts/split-sessions.js) */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  const D = JSON.parse(${JSON.stringify(JSON.stringify(D))});
  Object.keys(D).forEach((k) => { const a = D[k]; a.forEach((s) => s.parts.forEach((p) => { p.pages = p.pages.map((kind) => ({ kind })); })); Object.defineProperty(a, '__stub', { value: true }); A.COURSE_SESSIONS[k] = a; });
})(window.App);
`);
let full = '(function () { const A = window.App, keep = A.COURSE_SESSIONS; A.COURSE_SESSIONS = {}; let got = {};\ntry {\n';
files.forEach((f) => { full += `\n;/* ${f} */\n` + fs.readFileSync(f, 'utf8'); });
full += '\n;got = A.COURSE_SESSIONS; } finally { A.COURSE_SESSIONS = keep; }\nA.sessionsArrive(got); })();\n';
fs.writeFileSync(fullOut, full);
