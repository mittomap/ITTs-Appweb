/* Sinh lớp Tailwind mà mã giao diện đang dùng, chung cho bản GitHub Pages và bản Next.js. Đầu vào: ../src/css/tailwind.css (màu, cỡ, mốc màn hình).
     ../src/css/tien-ich.css       lớp có trong app học viên (src/js, next/man trừ quan-tri)
     ../src/admin/tien-ich-qt.css  lớp có ở mọi nơi, cho trang quản trị, Cổng Mentor (quản trị mở được cả màn học viên để xem trước)
   Chạy: node scripts/goi-css.mjs (cần npm ci); ../scripts/build.sh, npm run chuan-bi tự gọi. Có --kiem: chỉ báo hai file còn khớp mã nguồn hay không.
   Dòng đầu mỗi file ghi dấu của các tên lớp đang dùng: máy không cài npm trong next/ vẫn dựng được app, miễn dấu còn khớp. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const N = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), R = path.join(N, '..'), DOC = (f) => readFileSync(f, 'utf8');
const cay = (d) => readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((e) => (e.isDirectory() ? cay(path.join(d, e.name)) : [path.join(d, e.name)]));
const VAO = path.join(R, 'src/css/tailwind.css'), QT = /next\/man\/(quan-tri|mentor\/dieu-hanh)\/|src\/admin\//;
/* Bỏ file sinh ra và nội dung bài học (không có lớp Tailwind, đọc chỉ tốn giờ) */
const F = [...cay(path.join(N, 'man')), ...cay(path.join(R, 'src/js')), ...cay(path.join(R, 'src/admin'))].map((f) => f.split(path.sep).join('/'))
  .filter((f) => /\.(tsx?|js)$/.test(f) && !/\/(man-react|man-sau|man-qt|mentor-qt|react-nen)\.js$|\/src\/js\/data\//.test(f));
const RA = [[path.join(R, 'src/css/tien-ich.css'), F.filter((f) => !QT.test(f)), 'app học viên'], [path.join(R, 'src/admin/tien-ich-qt.css'), F, 'trang quản trị, Cổng Mentor']];
const khoa = JSON.parse(DOC(path.join(N, 'package-lock.json'))).packages, ban = (x) => khoa['node_modules/' + x].version;
/* Tên lớp viết tay trùng tên lớp Tailwind (.ring, .sticky...): không sinh, kẻo đổi giao diện chỗ đang dùng tên đó */
const CU = new Set([...['src/css/app.css', 'src/admin/admin.css', 'src/admin/studio.css'].map((f) => DOC(path.join(R, f))).join('\n').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.([a-z][\w-]*)/g)].map((m) => m[1]));
/* Tên lớp trong một file. Chữ đơn như flex, block, table cũng là chữ thường trong câu hay trong mã, nên chỉ nhận khi đứng ở chỗ ghi lớp:
   className=..., class="...", hoặc chuỗi toàn tên lớp có ít nhất một tên kiểu gap-2, max-640:flex (hằng số để sẵn rồi mới ghép vào className) */
const tach = (s) => s.split(/\$(?=\{)|[\s"'`{}]+/), TEN = /^[\w\-:[\]().,%#&>+~*!/]+$/, RO = /-\d|[\w\]]:[\w[]|-\[|^(text|bg|border|items|justify|self|font|flex|grid|whitespace|overflow|cursor)-[a-z]/;
function lop(s, ung) {
  for (const m of s.matchAll(/class="([^"\n]*)"/g)) tach(m[1]).forEach((x) => ung.add(x));
  for (const m of s.matchAll(/className=(\{|"[^"]*")/g)) { let j = m.index + m[0].length; if (m[1] === '{') for (let d = 1; d && j < s.length; j++) d += s[j] === '{' ? 1 : s[j] === '}' ? -1 : 0; tach(s.slice(m.index + 10, j)).forEach((x) => ung.add(x)); }
  for (const m of s.matchAll(/'([^'\n]*)'|"([^"\n]*)"|`([^`$\n]*)`/g)) { const L = (m[1] ?? m[2] ?? m[3]).trim().split(/\s+/); if (L.every((x) => TEN.test(x)) && L.some((x) => RO.test(x))) L.forEach((x) => ung.add(x)); }
}
const quet = (L) => { const ung = new Set(); L.forEach((f) => lop(DOC(f), ung)); return [...ung].filter((x) => x && !CU.has(x)).sort(); };
/* Dấu lấy từ tập tên lớp, không lấy cả chữ trong file: sửa mã không đụng tới lớp thì CSS vẫn mới, máy chưa cài npm vẫn dựng được */
const goc = [DOC(fileURLToPath(import.meta.url)), DOC(VAO), ban('tailwindcss'), ban('esbuild')];
const dauCua = (ung) => createHash('sha256').update([...goc, ...ung].join('\0')).digest('hex').slice(0, 16);
const viec = RA.map(([ra, L, ten]) => { const ung = quet(L); return { ra, ung, ten, dau: dauCua(ung) }; }).filter((v) => !existsSync(v.ra) || (DOC(v.ra).slice(0, 400).match(/dấu ([0-9a-f]{16})/) || [])[1] !== v.dau);
if (!viec.length) process.exit(0);
if (process.argv.includes('--kiem') || !existsSync(path.join(N, 'node_modules/tailwindcss')) || !existsSync(path.join(N, 'node_modules/esbuild'))) {
  console.error(viec.map((v) => path.relative(R, v.ra)).join(', ') + ' cũ hơn mã giao diện. Chạy: cd next && npm ci && node scripts/goi-css.mjs'); process.exit(1);
}
const { compile } = await import('tailwindcss'), { transformSync } = await import('esbuild');
for (const v of viec) {
  let s = (await compile(DOC(VAO), { base: R })).build(v.ung);
  /* Trình duyệt cũ không hiểu @layer, @property thì mất viền: đổi phần đặt sẵn biến --tw- thành luật thường */
  s = s.replace(/@layer properties;\n?/, '').replace(/@property [^{]+\{[^}]*\}\n?/g, '').replace(/@layer properties \{\s*@supports [^{]+\{(\s*\*[^{]*\{[^}]*\})\s*\}\s*\}/, '');
  const bien = { '--tw-border-style': 'solid', '--tw-content': '""', '--tw-outline-style': 'solid' }, dat = Object.entries(bien).filter(([k]) => s.includes(k)).map(([k, x]) => `${k}: ${x};`).join(' ');
  const la = [...new Set([...s.matchAll(/var\((--tw-[\w-]+)\)/g)].map((m) => m[1]))].filter((k) => !bien[k]); /* lớp cần biến chưa có ở trên (shadow-*, translate-*...) */
  if (la.length) { console.error('goi-css: lớp Tailwind dùng biến chưa đặt sẵn: ' + la.join(', ') + '. Viết dạng [box-shadow:...], [transform:...] hoặc thêm vào bảng bien.'); process.exit(1); }
  s = `${dat ? `*, ::before, ::after { ${dat} }\n` : ''}${s.replace(/^\/\*![^*]*\*\/\n/, '')}`;
  s = transformSync(s, { loader: 'css', target: ['chrome87', 'safari14'], charset: 'utf8', logLevel: 'warning' }).code; /* gỡ luật lồng nhau cho máy cũ */
  /* color-mix: Tailwind kèm màu đặc cho trình duyệt cũ (nền nhạt 10% thành đậm 100%, chữ trên nền không đọc được). Bỏ màu đó, máy cũ không có nền như CSS viết tay từ trước tới nay */
  s = s.replace(/([^{}\n][^{}]*)\{([^{}]*)\}\s*@supports \(color: color-mix\(in lab, red, red\)\) \{\s*([^{}]+)\{([^{}]*)\}\s*\}/g, (m, a, goc, b, moi) => { if (a.trim() !== b.trim()) return m;
    const ten = [...moi.matchAll(/^\s*([\w-]+):/gm)].map((x) => x[1]); return `${a}{${goc.split('\n').filter((d) => !ten.includes(d.trim().split(':')[0])).join('\n').trimEnd()}${moi.trimEnd()}\n}`; });
  if (s.includes('@supports')) { console.error('goi-css: còn khối @supports chưa gỡ được'); process.exit(1); }
  writeFileSync(v.ra, `/* FILE SINH RA (next/scripts/goi-css.mjs), không sửa tay. Lớp Tailwind ${ban('tailwindcss')} cho ${v.ten} · dấu ${v.dau} */\n${s}`);
}
console.log('lớp Tailwind: ' + viec.map((v) => path.relative(R, v.ra)).join(', '));
