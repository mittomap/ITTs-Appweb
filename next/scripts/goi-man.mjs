/* Gói màn React (next/man) thành bốn file nạp bằng <script> như mọi file khác, dùng chung cho bản GitHub Pages và bản Next.js:
   ../src/js/react-nen.js  React, react-dom (nén, chỉ đổi khi nâng phiên bản), gắn vào window.ITTS_REACT
   ../src/js/man-react.js  màn mở ngay sau khi đăng nhập (man/index.ts) và mảnh dùng chung, để nguyên dòng cho dễ đọc khi so git
   ../src/js/man-sau.js    các màn khác (man/sau.ts), lấy mảnh dùng chung của file trên qua window.ITTS_MAN
   ../src/admin/man-qt.js  trang quản trị, Cổng Mentor (man/quan-tri), nạp ở admin.html và gói admin của Cổng Mentor
   ../src/js/mentorq.js, ../src/js/views/mentor.js, ../src/admin/mentor-qt.js  hàng chờ Hỏi Mentor, phần Mentor của trang quản trị (man/mentor, TypeScript, không dùng React)
   Chạy: node scripts/goi-man.mjs (cần npm ci); ../scripts/build.sh tự gọi. Có --kiem: chỉ báo các file còn khớp mã nguồn hay không.
   Dòng đầu mỗi file ghi dấu của mã nguồn: máy không cài npm trong next/ vẫn dựng được app, miễn dấu còn khớp. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const N = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), J = path.join(N, '../src/js'), NEN = path.join(J, 'react-nen.js'), MAN = path.join(J, 'man-react.js'), SAU = path.join(J, 'man-sau.js'), QT = path.join(N, '../src/admin/man-qt.js');
/* Hàng chờ Hỏi Mentor (man/mentor, không dùng React): cửa vào → file nạp ở đúng chỗ cũ trong src/thu-tu-ma.json */
const MENTOR = [['index.ts', '../src/js/mentorq.js', 'Hàng chờ Hỏi Mentor'], ['hop-hoi.ts', '../src/js/views/mentor.js', 'Hộp Hỏi Mentor câu này'], ['dieu-hanh/quan-tri.ts', '../src/admin/mentor-qt.js', 'Phần Mentor của trang quản trị, Cổng Mentor']].map(([v, f, viec]) => [v, path.join(N, f), viec]);
const cay = (d) => readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((e) => (e.isDirectory() ? cay(path.join(d, e.name)) : [path.join(d, e.name)]));
const bam = (L) => { const h = createHash('sha256'); L.forEach((x) => h.update(x + '\0')); return h.digest('hex').slice(0, 16); };
const khoa = JSON.parse(readFileSync(path.join(N, 'package-lock.json'), 'utf8')).packages, ban = (x) => khoa['node_modules/' + x].version;
const dNen = bam(['1', ban('react'), ban('react-dom'), ban('scheduler')]), dMan = bam([readFileSync(fileURLToPath(import.meta.url), 'utf8'), ban('esbuild'), ban('react-icons'), ...cay(path.join(N, 'man')).flatMap((f) => [path.relative(N, f), readFileSync(f, 'utf8')])]);
const dau = (f) => (existsSync(f) ? (readFileSync(f, 'utf8').slice(0, 400).match(/dấu ([0-9a-f]{16})/) || [])[1] : ''), cu = [dau(NEN) !== dNen && 'react-nen.js', (dau(MAN) !== dMan || dau(SAU) !== dMan || dau(QT) !== dMan || MENTOR.some((m) => dau(m[1]) !== dMan)) && 'man-react.js'].filter(Boolean);
if (!cu.length) process.exit(0);
if (process.argv.includes('--kiem') || !existsSync(path.join(N, 'node_modules/esbuild')) || !existsSync(path.join(N, 'node_modules/react-dom')) || !existsSync(path.join(N, 'node_modules/react-icons'))) {
  console.error(`src/js/${cu.join(', src/js/')} cũ hơn mã trong next/man. Chạy: cd next && npm ci && node scripts/goi-man.mjs`); process.exit(1);
}
const { build } = await import('esbuild'), chung = { bundle: true, write: false, format: 'iife', target: 'es2019', charset: 'utf8', legalComments: 'none', logLevel: 'warning', absWorkingDir: N, define: { 'process.env.NODE_ENV': '"production"' } };
const ghi = (f, d, viec, s) => writeFileSync(f, `/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. ${viec} · dấu ${d} */\n${s}`);
const GOI = ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime'];
if (cu.includes('react-nen.js')) {
  const r = await build({ ...chung, minify: true, stdin: { contents: `window.ITTS_REACT = { ${GOI.map((g) => `${JSON.stringify(g)}: require(${JSON.stringify(g)})`).join(', ')} };`, resolveDir: N } });
  ghi(NEN, dNen, `React ${ban('react')}`, r.outputFiles[0].text);
}
if (cu.includes('man-react.js')) {
  const nen = { name: 'react-nen', setup(b) { b.onResolve({ filter: /^react(-dom)?(\/|$)/ }, (a) => ({ path: a.path, namespace: 'nen' })); b.onLoad({ filter: /.*/, namespace: 'nen' }, (a) => { if (!GOI.includes(a.path)) throw new Error('react-nen.js chưa có ' + a.path); return { contents: `module.exports = window.ITTS_REACT[${JSON.stringify(a.path)}];` }; }); } };
  const M = path.join(N, 'man'), ten = (f) => path.relative(M, f).split(path.sep).join('/').replace(/\.tsx?$/, '');
  /* File .ts, .tsx mà một cửa vào kéo theo (chỉ trong man/) */
  const keo = async (vao) => Object.keys((await build({ ...chung, jsx: 'automatic', entryPoints: ['man/' + vao], plugins: [nen], metafile: true })).metafile.inputs).filter((f) => f.startsWith('man/')).map((f) => ten(path.join(N, f)));
  const dau1 = await keo('index.ts'), sau = await keo('sau.ts'), CHUNG = dau1.filter((f) => sau.includes(f));
  const a = await build({ ...chung, jsx: 'automatic', stdin: { contents: `import './index';\n${CHUNG.map((f, i) => `import * as m${i} from './${f}';`).join('\n')}\n(window as any).ITTS_MAN = { ${CHUNG.map((f, i) => `'${f}': m${i}`).join(', ')} };`, resolveDir: M, loader: 'ts' }, plugins: [nen] });
  ghi(MAN, dMan, 'Màn viết bằng React mở ngay sau khi đăng nhập, mã nguồn: next/man/index.ts', a.outputFiles[0].text);
  const muon = { name: 'man-chung', setup(b) { b.onResolve({ filter: /^\.\.?\// }, (x) => { const k = ten(path.resolve(x.resolveDir, x.path)); return CHUNG.includes(k) ? { path: k, namespace: 'chung' } : null; }); b.onLoad({ filter: /.*/, namespace: 'chung' }, (x) => ({ contents: `module.exports = window.ITTS_MAN[${JSON.stringify(x.path)}];` })); } };
  const c = await build({ ...chung, jsx: 'automatic', entryPoints: ['man/sau.ts'], plugins: [nen, muon] });
  ghi(SAU, dMan, 'Các màn viết bằng React còn lại, mã nguồn: next/man/sau.ts · biểu tượng Fc*: Flat Color Icons (icons8, MIT) qua react-icons (MIT)', c.outputFiles[0].text);
  const q = await build({ ...chung, jsx: 'automatic', entryPoints: ['man/quan-tri/index.ts'], plugins: [nen, muon] });
  ghi(QT, dMan, 'Trang quản trị, Cổng Mentor viết bằng React, mã nguồn: next/man/quan-tri', q.outputFiles[0].text);
  for (const [vao, f, viec] of MENTOR) ghi(f, dMan, `${viec}, mã nguồn: next/man/mentor/${vao}`, (await build({ ...chung, entryPoints: ['man/mentor/' + vao] })).outputFiles[0].text);
}
console.log('gói màn React: ' + cu.join(', '));
