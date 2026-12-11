#!/usr/bin/env node
/* Kiểm tra trường "đoạn liên quan" (para) của câu hỏi Đọc: mỗi câu đã có para hoặc app tự nhận được đoạn chưa.
   Chạy: node scripts/para-coverage.js [--list]   (--list: in từng câu chưa nhận được để soạn thêm para)
   Cách tự nhận và quy ước trường para: src/js/rl.js, docs/05-quy-trinh-nhap-tai-lieu.md */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), list = process.argv.includes('--list');
const ctx = { window: { App: { esc: (x) => x, icon: new Proxy({}, { get: () => () => '' }) } }, document: { addEventListener() {}, querySelector() {} }, addEventListener() {}, setTimeout() {}, requestAnimationFrame() {}, console };
ctx.globalThis = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(ROOT, 'dev.html'), 'utf8');
html.match(/src="src\/js\/(data\/[^"?]+|rl\.js)/g).map((x) => x.slice(5)).forEach((f) => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); } catch (e) { console.error('Bỏ qua ' + f + ': ' + e.message); } });
const A = ctx.window.App, rl = A.rl, rows = [];
const add = (where, paras, o) => { const own = rl.parse(o.para, paras.length), g = own != null ? own : rl.guess(paras, o.q, o.ex, o.ev); rows.push({ where, own: own != null, ok: g != null, g, q: o.q }); };
(A.PRACTICE || []).forEach((T) => T.passage && (T.qs || []).forEach((q, i) => add(`Luyện tập ${T.id} câu ${i + 1}`, T.passage.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev })));
(A.MOCKS || []).forEach((T) => {
  (T.R || []).forEach((P, pi) => P.qs.forEach((q, i) => add(`${T.id} Đọc bài ${pi + 1} câu ${i + 1}`, P.text, { para: q[4], q: q[0], ex: q[3] })));
  (T.secs || []).forEach((S) => S.parts.forEach((P, pi) => P.type === 'mcq' && Array.isArray(P.text) && (P.qs || []).forEach((q, i) => add(`${T.id} ${S.k} phần ${pi + 1} câu ${i + 1}`, P.text, { para: q[4], q: q[0], ex: q[3] }))));
});
Object.keys(A).filter((k) => /SESSIONS/.test(k) && Array.isArray(A[k])).forEach((k) => A[k].forEach((S) => (S.parts || []).forEach((P, pi) => (P.pages || []).forEach((q, gi) => q.passage && q.passage.text && q.passage.text.length > 1 && add(`${k} buổi ${S.no} phần ${pi + 1} trang ${gi + 1}`, q.passage.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev })))));
const n = rows.length, own = rows.filter((r) => r.own).length, ok = rows.filter((r) => r.ok).length;
console.log(`Câu Đọc có bài nhiều đoạn: ${n}. Có para trong dữ liệu: ${own}. Nhận được đoạn (para hoặc tự nhận): ${ok} (${Math.round(ok / Math.max(1, n) * 100)}%). Chưa nhận được: ${n - ok}.`);
if (list) rows.filter((r) => !r.ok).forEach((r) => console.log('  - ' + r.where + ': ' + String(r.q).slice(0, 90)));
