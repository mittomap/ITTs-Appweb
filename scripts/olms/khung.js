#!/usr/bin/env node
/* Danh mục mọi dạng khối, trường, kiểu chữ mà công cụ đã biết cách đưa từ OLMS vào app (khung.json).
   OLMS thêm dạng mới, trường mới, kiểu trình bày mới thì bài đó được giữ nguyên bản đang có trong app và báo rõ tên, không tự đổi sang dạng gần giống.
   - la(bài): danh sách thứ lạ trong một bài ([] = biết hết). chuyen.js gọi cho từng bài.
   - node scripts/olms/khung.js <thư mục đã tải>          xem thống kê và thứ lạ (kể cả bài thử chưa xếp vào khóa)
   - node scripts/olms/khung.js <thư mục đã tải> --them   sau khi đã làm cho chuyen.js đọc được và app hiện đúng: ghi thứ mới vào khung.json */
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'khung.json'), K = JSON.parse(fs.readFileSync(F, 'utf8'));
const rong = (v) => v == null || v === '' || v === false || (Array.isArray(v) && !v.length);
/* Trường chỉ nhận vài giá trị cố định: giá trị mới là một kiểu trình bày mới */
const KIEU = /(?:^|\.)(?:matchMode|type|mode|kind|layout|style|variant|display|format|template)$/i;
function quet(d, them) { /* gọi them(nhóm, tên) cho mọi thứ có mặt trong bài */
  const chu = (n) => {
    if (!n || typeof n !== 'object') return;
    const biet = (n.uuid && 'answer' in n) ? 'ô điền' : n.type;
    if (biet) them('chu', biet);
    if (n.type === 'text') { for (const [bit, ten] of [[1, 'đậm'], [2, 'nghiêng'], [4, 'gạch ngang'], [8, 'gạch chân'], [16, 'mã'], [32, 'chỉ số dưới'], [64, 'chỉ số trên'], [128, 'tô nền']]) if (n.format & bit) them('chu', 'chữ ' + ten); }
    String(n.style || '').split(';').map((x) => x.split(':')[0].trim()).filter(Boolean).forEach((x) => them('chu', 'kiểu ' + x));
    if (n.type === 'list' || n.type === 'heading') them('chu', n.type + ' ' + (n.listType || n.tag || ''));
    if (n.colSpan > 1 || n.rowSpan > 1) them('chu', 'ô bảng gộp');
    if (n.backgroundColor) them('chu', 'ô bảng tô nền');
    (n.children || []).forEach(chu);
  };
  const di = (o, t, p) => {
    if (rong(o)) return;
    if (Array.isArray(o)) { o.forEach((x) => (x && x.blockType ? khoi(x) : di(x, t, p + '[]'))); return; }
    if (typeof o === 'object') { if (o.root) { chu(o.root); return; } Object.keys(o).forEach((k) => { if (k === 'id' || k === 'blockType') return; di(o[k], t, (p ? p + '.' : '') + (/^[0-9a-f]{8}-[0-9a-f-]{20,}$/.test(k) ? '*' : k)); }); return; }
    if (/(?:^|\.)editor$/.test(p) && typeof o === 'string') { try { const e = JSON.parse(o); them('truong', t + ' › ' + p); chu(e.root || e); return; } catch (e) { them('truong', t + ' › ' + p + ' (không phải dữ liệu trình soạn)'); return; } }
    them('truong', t + ' › ' + p); if (KIEU.test(p)) them('giatri', t + ' › ' + p + ' = ' + String(o).slice(0, 40));
  };
  const khoi = (b) => { them('khoi', b.blockType); di(b, b.blockType, ''); };
  Object.keys(d).forEach((k) => { if (k === 'content') (d.content || []).forEach((b) => khoi(b)); else if (k !== 'id') di(d[k], 'bài', k); });
}
const TEN = { khoi: 'dạng bài', truong: 'trường', giatri: 'kiểu', chu: 'kiểu chữ' };
const coSan = Object.fromEntries(Object.keys(TEN).map((k) => [k, new Set(K[k])]));
function la(d) {
  const o = new Set(); quet(d, (n, x) => { if (n === 'truong' && K.bo[x]) return; if (K.chua[x]) { o.add(`${TEN[n]} “${x}” (${K.chua[x]})`); return; } if (!coSan[n].has(x)) o.add(`${TEN[n]} mới “${x}”`); });
  /* dạng mới thì tên dạng là đủ, không kể lại từng trường của nó */
  const moi = [...o].filter((x) => x.startsWith('dạng bài')).map((x) => /“(.*?)”/.exec(x)[1]); return [...o].filter((x) => !moi.some((m) => x.includes('“' + m + ' › ')));
}
module.exports = { la, quet, K };

if (require.main === module) {
  const DIR = process.argv[2], docs = fs.readdirSync(path.join(DIR, 'ol')).flatMap((f) => JSON.parse(fs.readFileSync(path.join(DIR, 'ol', f), 'utf8')).docs), dem = {}, laL = {};
  docs.forEach((d) => { quet(d, (n, x) => { (dem[n] = dem[n] || {})[x] = (dem[n][x] || 0) + 1; }); la(d).forEach((x) => { (laL[x] = laL[x] || []).push(d.title); }); });
  console.log(`${docs.length} bài. Dạng bài:`); Object.entries(dem.khoi || {}).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log(`  ${k}: ${n}`));
  console.log('Kiểu chữ:', JSON.stringify(dem.chu)); console.log(Object.keys(laL).length ? 'Thứ lạ:' : 'Không có thứ lạ.'); Object.entries(laL).forEach(([x, L]) => console.log(`  ${x}: ${L.length} bài, vd “${L[0]}”`));
  if (process.argv.includes('--them')) { Object.keys(TEN).forEach((n) => { K[n] = [...new Set(K[n].concat(Object.keys(dem[n] || {}).filter((x) => !K.chua[x] && !K.bo[x])))].sort(); }); fs.writeFileSync(F, JSON.stringify(K, null, 1) + '\n'); console.log('Đã ghi khung.json'); }
}
