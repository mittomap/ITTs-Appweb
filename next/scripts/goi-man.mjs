/* Gói màn React (next/man) thành hai file nạp bằng <script> như mọi file khác, dùng chung cho bản GitHub Pages và bản Next.js:
   ../src/js/react-nen.js  React, react-dom (nén, chỉ đổi khi nâng phiên bản), gắn vào window.ITTS_REACT
   ../src/js/man-react.js  các màn, để nguyên dòng cho dễ đọc khi so git
   Chạy: node scripts/goi-man.mjs (cần npm ci); ../scripts/build.sh tự gọi. Có --kiem: chỉ báo hai file còn khớp mã nguồn hay không.
   Dòng đầu mỗi file ghi dấu của mã nguồn: máy không cài npm trong next/ vẫn dựng được app, miễn dấu còn khớp. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const N = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), J = path.join(N, '../src/js'), NEN = path.join(J, 'react-nen.js'), MAN = path.join(J, 'man-react.js');
const cay = (d) => readdirSync(d, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((e) => (e.isDirectory() ? cay(path.join(d, e.name)) : [path.join(d, e.name)]));
const bam = (L) => { const h = createHash('sha256'); L.forEach((x) => h.update(x + '\0')); return h.digest('hex').slice(0, 16); };
const khoa = JSON.parse(readFileSync(path.join(N, 'package-lock.json'), 'utf8')).packages, ban = (x) => khoa['node_modules/' + x].version;
const dNen = bam(['1', ban('react'), ban('react-dom'), ban('scheduler')]), dMan = bam([readFileSync(fileURLToPath(import.meta.url), 'utf8'), ban('esbuild'), ...cay(path.join(N, 'man')).flatMap((f) => [path.relative(N, f), readFileSync(f, 'utf8')])]);
const dau = (f) => (existsSync(f) ? (readFileSync(f, 'utf8').slice(0, 400).match(/dấu ([0-9a-f]{16})/) || [])[1] : ''), cu = [dau(NEN) !== dNen && 'react-nen.js', dau(MAN) !== dMan && 'man-react.js'].filter(Boolean);
if (!cu.length) process.exit(0);
if (process.argv.includes('--kiem') || !existsSync(path.join(N, 'node_modules/esbuild')) || !existsSync(path.join(N, 'node_modules/react-dom'))) {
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
  const r = await build({ ...chung, jsx: 'automatic', entryPoints: ['man/index.ts'], plugins: [nen] });
  ghi(MAN, dMan, 'Màn viết bằng React, mã nguồn: next/man', r.outputFiles[0].text);
}
console.log('gói màn React: ' + cu.join(', '));
