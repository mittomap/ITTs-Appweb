/* Đề đếm được số thứ phải viết: "2 từ vào mỗi cột (food / technology / places)" là 6, "Viết 10 số" là 10. OLMS hay ghi minWords thấp hơn */
module.exports = (t) => {
  const c = t.match(/(\d+)\s*từ[^.?!(]*mỗi (?:cột|nhóm)[^.?!(]*\(([^)]*)\)/i), so = t.match(/viết (\d+) số(?!\p{L})/iu);
  if (c) { const n = c[2].match(/^(\d+)\s*(?:cột|nhóm)/i), o = c[2].split(/\s+\/\s+/); return c[1] * (n ? +n[1] : o.length); } /* chỉ tách ở dấu / có cách hai bên: /ɪ/, and/or không phải nhiều cột */
  return so ? +so[1] : 0;
};
