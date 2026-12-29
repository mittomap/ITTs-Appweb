/* Lời giải, câu chữ sửa trong đợt audit 18 chặng (30/12/2026), áp lại mỗi lần dựng bài từ OLMS. sua.js gọi ở cuối.
   sua-audit.json: { "khóa/bài/băm của phần, trang hay câu TRƯỚC khi sửa": { trường mới, "-": [trường bỏ] } }.
   OLMS đổi câu nào thì băm khác đi, sửa của câu đó tự rơi, app lấy đúng câu mới của OLMS. Sửa thêm vài chữ thì dùng bảng SUA_CHU ở sua.js, không sửa tay file json này. */
const crypto = require('crypto'), { xuong } = require('./tep.js');
const bam = (o) => crypto.createHash('sha1').update(xuong(JSON.stringify(o, (k, v) => (k[0] === '_' ? undefined : v)))).digest('hex').slice(0, 12);
const phan = ({ pages, ...p }) => p, trang = ({ qs, ...g }) => (qs ? { ...g, qs: qs.length } : g); // eslint-disable-line no-unused-vars
module.exports = (R, S) => { S = S || require('./sua-audit.json'); const dung = new Set();
  const ap = (k, x, dang) => { const key = k + '/' + bam(dang ? dang(x) : x), s = S[key]; if (!s) return; dung.add(key); Object.keys(s).forEach((f) => { if (f !== '-') x[f] = JSON.parse(JSON.stringify(s[f])); }); (s['-'] || []).forEach((f) => { delete x[f]; }); };
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => { if (p.them) return; const k = c + '/' + s.no; ap(k, p, phan); p.pages.forEach((g) => { ap(k, g, trang); (g.qs || []).forEach((q) => ap(k, q)); }); })));
  return dung.size; };
module.exports.bam = bam;
