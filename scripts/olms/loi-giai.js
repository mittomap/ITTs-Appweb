/* Lời giải, bài mẫu, tiêu chí tự chấm và mẹo mà OLMS thiếu hoặc viết chưa ổn: soạn thêm ở loi-giai.json, mỗi lần kéo tự gắn lại (gọi cuối sua.js). OLMS vẫn chỉ đọc.
   Khóa của câu: khóa học | chữ trong câu | đáp án. OLMS đổi câu hay đổi đáp án thì khóa không còn khớp, lời giải cũ tự rơi, không giải nhầm.
   - ex:  lời giải; chỉ gắn khi OLMS bỏ trống hoặc chỉ chép lại đáp án. OLMS viết lời giải thật thì dùng của OLMS
   - mau: bài mẫu (chỉ khi OLMS trống, hoặc bài OLMS còn đúng chữ ở mauCu vì quá ngắn so với đề) và tiêu chí viết lại cho dễ hiểu (chỉ khi còn đúng chữ cũ)
   - meo: mẹo nói luôn đáp án của một câu trong phần; mẹo hiện TRƯỚC khi làm nên thay bằng mẹo không lộ */
const D = require('./loi-giai.json');
const gon = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const dap = (x) => (x.kind === 'mc' ? (x.opts || [])[x.a] : x.kind === 'tf' ? String(x.a) : x.blanks ? x.blanks.map((b) => b[0]).join(' / ') : x.a || '');
const khoa = (c, x) => c + '|' + gon((x.p || '') + ' ' + (x.s || '')) + '|' + gon(dap(x));
const khoaMau = (c, g) => c + '|' + gon(g.q || g.prompt);
/* lời giải chỉ chép lại đáp án hoặc cả câu đã điền */
const chep = (x) => { const e = gon(x.ex), d = gon(dap(x)).replace(x.kind === 'dd' ? /^[a-k] / : /^$/, ''); return !!e && (e === d || e === gon(String(x.s || '').replace(/\{\{\d+\}\}/g, () => dap(x))) || (e.length < d.length + 6 && e.includes(d))); };
const TU_LAM = ['speak', 'write'], KHONG_CAU = ['speak', 'write', 'cards', 'ar', 'mw', 'passage'];
const cau = (g) => (g.qs && g.qs.length ? g.qs : KHONG_CAU.includes(g.kind) ? [] : [g]);
function gan(R, log) {
  const dem = { ex: 0, mau: 0, meo: 0 }, thieu = { ex: {}, mau: {} }, dung = new Set();
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => {
    const M = D.meo[[c, s.no, p.key].join('/')];
    if (M) p.tips = (p.tips || []).map((t) => { if (M[t] == null) return t; dem.meo++; return M[t]; }).filter(Boolean);
    p.pages.forEach((g) => {
      if (TU_LAM.includes(g.kind)) {
        const m = D.mau[khoaMau(c, g)];
        if (m) { if (m.sample && (!g.sample || g.sample === m.mauCu)) { g.sample = m.sample; dem.mau++; } if (m.checks && JSON.stringify(g.checks) === JSON.stringify(m.cu)) g.checks = m.checks; }
        if (!g.sample) thieu.mau[c] = (thieu.mau[c] || 0) + 1;
        return;
      }
      cau(g).forEach((x) => {
        if (x.ex && !chep(x)) return;
        const k = khoa(c, x), e = D.ex[k]; if (e) { x.ex = e; dem.ex++; dung.add(k); } else if (!x.ex) thieu.ex[c] = (thieu.ex[c] || 0) + 1;
      });
    });
  })));
  const chu = (o) => Object.entries(o).map(([c, n]) => c + ' ' + n).join(', ');
  log('lời giải soạn thêm đã gắn ' + dem.ex + ' câu, bài mẫu ' + dem.mau + ', mẹo viết lại ' + dem.meo + '; còn thiếu', 'lời giải: ' + (chu(thieu.ex) || 'không') + '; bài mẫu: ' + (chu(thieu.mau) || 'không'));
  return { dem, thieu, dung };
}
module.exports = { gan, khoa, khoaMau, chep, dap, cau, gon };
