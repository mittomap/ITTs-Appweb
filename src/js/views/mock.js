/* Thi thử VSTEP bậc 3-5: danh sách câu, giờ từng phần, bài đang làm dở. Màn chọn đề, màn thi, kết quả: next/man/thi-thu/ */
(function (A) {
  /* Giờ làm từng phần lấy từ Cấu trúc đề VSTEP (admin › Thông tin kỳ thi); số trong code chỉ là dự phòng */
  const SEC0 = [
    { k: 'listening', name: 'Nghe', mins: 40, n: 35 },
    { k: 'reading', name: 'Đọc', mins: 60, n: 40 },
    { k: 'writing', name: 'Viết', mins: 60, n: 2 },
    { k: 'speaking', name: 'Nói', mins: 12, n: 3 }
  ];
  A.mockSecs = () => SEC0.map((x) => Object.assign({}, x, { mins: A.formatMins(A.VSTEP_FORMAT, x.k, x.mins) }));
  A.mockBand = (s) => A.vstepLevel(s);

  /* Đảo thứ tự phương án cố định theo đề + câu để đáp án phân bố đều A–D. T.fixed (đề OLMS): giữ nguyên thứ tự vì lời giải nhắc tới chữ cái A, B, C, D */
  function seeded(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function mix(item, seed, fixed) {
    if (fixed) return item;
    const r = seeded(seed), idx = [0, 1, 2, 3].slice(0, item.opts.length);
    const num = (o) => parseFloat(String(o).replace(/[^\d.]/g, ''));
    if (item.opts.every((o) => /^\d/.test(o))) idx.sort((x, y) => num(item.opts[x]) - num(item.opts[y]));
    else for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    item.opts = idx.map((k) => item.opts[k]); item.a = idx.indexOf(item.a); return item;
  }
  /* Danh sách câu Nghe theo thứ tự 1–35 */
  function listenItems(T) {
    const out = [];
    T.L.p1.forEach((q, i) => out.push({ part: 1, g: 'p1-' + i, audio: q[0], q: q[1], opts: q[2], a: q[3], ex: q[4], script: q[5], ev: q[6] }));
    T.L.p2.forEach((c, ci) => c.qs.forEach((q) => out.push({ part: 2, g: 'p2-' + ci, q: q[0], opts: q[1], a: q[2], ex: q[3], ev: q[4] })));
    T.L.p3.forEach((c, ci) => c.qs.forEach((q) => out.push({ part: 3, g: 'p3-' + ci, q: q[0], opts: q[1], a: q[2], ex: q[3], ev: q[4] })));
    return out.map((q, i) => mix(q, T.id + 'L' + i, T.fixed));
  }
  function readItems(T) {
    const out = [];
    T.R.forEach((p, pi) => p.qs.forEach((q) => out.push({ pass: pi, q: q[0], opts: q[1], a: q[2], ex: q[3], para: q[4], ev: q[5] })));
    return out.map((q, i) => mix(q, T.id + 'R' + i, T.fixed));
  }
  A.mockItems = { L: listenItems, R: readItems }; /* dùng cho dữ liệu mẫu (src/js/demo.js) */
  /* Bài đang làm dở lưu trên máy; dữ liệu cũ hoặc hỏng thì bỏ qua, làm lại từ đầu. n: số kỹ năng của đề */
  A.mockDraft = (id, n) => { try { const v = JSON.parse(localStorage.getItem('itts-mock-' + id) || 'null'); return v && typeof v === 'object' && !Array.isArray(v) && Number.isInteger(v.sec) && v.sec >= -1 && v.sec <= (n || SEC0.length) && Array.isArray(v.left) ? v : null; } catch (e) { return null; } };
})(window.App);
