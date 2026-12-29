/* Lớp Tailwind trong mã giao diện (docs/17-tailwind.md). Chỉ đọc file, không cần cài npm, khoảng 1 giây. Hỏng khi:
   1. src/css/tien-ich.css, src/admin/tien-ich-qt.css cũ hơn mã giao diện (quên chạy build.sh),
   2. một lớp viết kiểu Tailwind (gap-2.5, max-640:flex, [&.on]:text-ink...) không sinh ra luật nào: gõ sai, hoặc mốc màn hình, màu, cỡ chữ chưa khai trong src/css/tailwind.css,
   3. CSS viết tay đặt tên lớp trùng tên lớp Tailwind (.grid, .sticky...): lớp đó sẽ không được sinh và chỗ khác dùng nó mất kiểu,
   4. biến thể nhắc một tên lớp mà không phần tử nào mang nữa ([&_span:not(.ten-cu)]:hidden): điều kiện luôn đúng, ẩn hoặc tô nhầm. */
const fs = require('fs'), path = require('path'), G = path.join(__dirname, '..'), doc = (f) => fs.readFileSync(path.join(G, f), 'utf8'), sai = [];
const r = require('child_process').spawnSync(process.execPath, [path.join(G, 'next/scripts/goi-css.mjs'), '--kiem'], { encoding: 'utf8' }); if (r.status) sai.push((r.stderr || '').trim().slice(0, 300));
const TAY = new Set([...['src/css/app.css', 'src/admin/admin.css', 'src/admin/studio.css'].map(doc).join('\n').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([A-Za-z][\w-]*)/g)].map((m) => m[1]));
const co = new Set([...doc('src/admin/tien-ich-qt.css').matchAll(/\.((?:\\.|[\w-])+)/g)].map((m) => m[1].replace(/\\(.)/g, '$1')));
const cay = (d) => fs.readdirSync(path.join(G, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'data' ? [] : cay(d + '/' + e.name)) : /\.(tsx|js)$/.test(e.name) && !/^(man-react|man-sau|man-qt|react-nen)\.js$/.test(e.name) ? [d + '/' + e.name] : []));
/* Tên đọc là biết của Tailwind: có ngoặc vuông, có tiền tố mốc màn hình hay trạng thái, hoặc họ tên quen thuộc kèm số */
const LA_TW = /^!?-?(\[.+\]|((min|max)-\d+|hover|focus|focus-visible|active|disabled|first|last|before|after|can-hover|motion-(reduce|safe)|\[&[^\s]+\]):.+|[a-z-]+-\[.+\]|(gap|gap-x|gap-y|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|w|h|min-w|min-h|max-w|max-h|text|rounded|z|opacity|top|left|right|bottom|inset)-\d+(\.\d+)?|(text|bg|border)-(ink2?|mute|faint|line2?|soft2?|card|bg|red[DTI]?|grn[DTI]?|amb[T]?|blu[T]?|ac[DTI]?|bad[T]?|white|transparent))!?$/;
/* Thói quen từ Tailwind gốc mà app không khai (mốc sm:, cỡ chữ text-lg, bóng shadow-md, màu bg-gray...): viết vào là mất kiểu */
const LA_GOC = /^((sm|md|lg|xl|2xl|dark|group-hover|peer-[a-z]+|max-(sm|md|lg|xl)):.+|(text|rounded(-[a-z]+)?|shadow|max-w|min-w|blur)-(xs|sm|base|md|lg|xl|\d?xl)|(shadow|leading|tracking|font|items|justify|self|bg|from|to|via|whitespace|overflow|cursor|select|object|flex|grid|space|divide|animate|duration|ease)-[a-z\d-]+)$/;
let dem = 0; const NHAC = [], CO = new Set();
for (const f of ['next/man', 'src/js', 'src/admin'].flatMap(cay)) {
  const s = doc(f); for (const m of s.matchAll(/\[&[^\s"'`]*/g)) for (const n of m[0].split(']:')[0].matchAll(/\.([A-Za-z][A-Za-z\d-]*)/g)) NHAC.push([f, n[1], m[0]]);
  for (const m of s.matchAll(/(?<![\w.#-])[A-Za-z][\w-]*/g)) CO.add(m[0]);
  const L = [...s.matchAll(/class="([^"\n]*)"/g)].map((m) => m[1]);
  for (const m of s.matchAll(/className=(\{|"[^"]*")/g)) { let j = m.index + m[0].length; if (m[1] === '{') for (let d = 1; d && j < s.length; j++) d += s[j] === '{' ? 1 : s[j] === '}' ? -1 : 0; L.push(s.slice(m.index + 10, j)); }
  for (const x of new Set(L.join(' ').split(/\$(?=\{)|[\s"'`{}]+/))) { if (!(LA_TW.test(x) || LA_GOC.test(x)) || TAY.has(x)) continue; dem++; if (/^dark:/.test(x)) sai.push(`${f}: "${x}": app chỉ có giao diện sáng`); else if (!co.has(x)) sai.push(`${f}: "${x}" không ra kiểu nào`); }
}
NHAC.filter((n) => !CO.has(n[1])).forEach((n) => sai.push(`${n[0]}: "${n[2]}" nhắc lớp .${n[1]} không còn phần tử nào mang`));
const TEN_TW = 'flex grid block inline hidden contents table static fixed absolute relative sticky visible invisible collapse isolate container truncate underline italic uppercase lowercase capitalize border outline ring shadow blur filter transition transform resize grow shrink ordinal antialiased'.split(' ');
TEN_TW.filter((x) => TAY.has(x)).forEach((x) => sai.push(`CSS viết tay có lớp .${x}, trùng tên lớp Tailwind: đổi tên`));
if (dem < 1000) sai.push('chỉ thấy ' + dem + ' lớp Tailwind, bài kiểm đọc sai chỗ');
sai.slice(0, 25).forEach((x) => console.log('FAIL', x)); if (sai.length) process.exit(1); console.log(`ok lớp Tailwind (${dem} chỗ)`);
