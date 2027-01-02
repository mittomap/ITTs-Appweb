/* Gói icon nét chung: đọc bảng ../src/icon-bang.json (tên icon của app → tên trong nhóm Tabler Icons của react-icons), lấy đúng những hình đó
   ghi ra ../src/js/icon-net.js (A.NET). util.js dựng A.icon từ bảng này; app, trang quản trị, Cổng Mentor, web giới thiệu đều vẽ từ đó.
   Chỉ dùng MỘT nhóm Tabler (tb): hình nét 2, hình đặc là bản ...Filled của cùng nhóm. Đổi hình: sửa tên trong bảng rồi chạy ../scripts/build.sh.
   Chạy: node scripts/goi-icon.mjs (cần npm ci; build.sh tự gọi). Có --kiem: chỉ báo file còn khớp bảng hay không. */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const N = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), RA = path.join(N, '../src/js/icon-net.js');
const chu = readFileSync(path.join(N, '../src/icon-bang.json'), 'utf8'), BANG = JSON.parse(chu);
const ban = JSON.parse(readFileSync(path.join(N, 'package-lock.json'), 'utf8')).packages['node_modules/react-icons'].version;
const dau = createHash('sha256').update([readFileSync(fileURLToPath(import.meta.url), 'utf8'), chu, ban].join('\0')).digest('hex').slice(0, 16);
if (existsSync(RA) && readFileSync(RA, 'utf8').slice(0, 600).includes('dấu ' + dau)) process.exit(0);
if (process.argv.includes('--kiem') || !existsSync(path.join(N, 'node_modules/react-icons'))) {
  console.error('src/js/icon-net.js cũ hơn src/icon-bang.json. Chạy: cd next && npm ci && node scripts/goi-icon.mjs'); process.exit(1);
}
const can = createRequire(import.meta.url), TB = can('react-icons/tb'), { createElement } = can('react'), { renderToStaticMarkup } = can('react-dom/server');
const NET = {};
Object.entries(BANG).forEach(([k, ten]) => {
  if (!/^Tb[A-Z]/.test(ten) || !TB[ten]) throw new Error(`icon-bang.json: ${k} → ${ten} không có trong nhóm Tabler của react-icons`);
  const h = renderToStaticMarkup(createElement(TB[ten])), than = h.replace(/^<svg[^>]*>|<\/svg>$/g, ''), d = [...than.matchAll(/<path d="([^"]+)"><\/path>/g)].map((m) => m[1]);
  if (!d.length || than.replace(/<path d="[^"]+"><\/path>/g, '')) throw new Error(`${ten}: hình có phần không phải nét path, chưa gói được`);
  NET[k] = (/Filled$/.test(ten) ? '*' : '') + d.join('|');
});
const dong = Object.keys(NET).map((k) => `    ${k}: ${JSON.stringify(NET[k])}`);
writeFileSync(RA, `/* FILE SINH RA (next/scripts/goi-icon.mjs từ src/icon-bang.json), không sửa tay. Tabler Icons (Paweł Kuna, MIT) qua react-icons ${ban} (MIT) · dấu ${dau}
   Mỗi icon là các nét vẽ ngăn bằng dấu |; có dấu * ở đầu là hình đặc */
window.App = window.App || {};
(function (A) {
  A.NET = {
${dong.join(',\n')}
  };
})(window.App);
`);
/* goal-calc.js chép nguyên sang web, chạy một mình, không có A.NET: ghi thẳng nét vào dòng KNI của file đó */
const GC = path.join(N, '../src/js/goal-calc.js'), cu = readFileSync(GC, 'utf8'), KN = { lich: 'lich', gio: 'timer', nhip: 'speed', goi: 'layers', gv: 'giaoVien' };
const dongKn = `  const KNI = { ${Object.entries(KN).map(([k, v]) => `${k}: '${NET[v].split('|').map((d) => `<path d="${d}"/>`).join('')}'`).join(', ')} }; /* dòng này do next/scripts/goi-icon.mjs ghi, không sửa tay */`;
if ((cu.match(/^  const KNI = .*$/gm) || []).length !== 1) throw new Error('goal-calc.js: không thấy đúng một dòng KNI');
writeFileSync(GC, cu.replace(/^  const KNI = .*$/m, () => dongKn));
console.log(`gói icon: ${dong.length} hình Tabler`);
