/* Gom mã giao diện từ ../src cho bản Next.js. Chạy trước next dev, next build. Mã giao diện chỉ có một bản ở ../src, dùng chung với bản tĩnh; ở đây không sửa gì trong đó.
   Ra: public/goi/<gói>-<V>.js|css (cách chia gói: ../scripts/chia-goi.js), public/assets, public/huong-dan, public/sw.js, public/version.json,
       .goi/trang.json (tiêu đề, mô tả từng trang, màn mở đầu có sẵn), .goi/content-data.js (nội dung khi chưa xuất bản lần nào).
   Không đọc trang html nào: thứ tự nạp mã ở ../src/thu-tu-ma.json, thẻ chia sẻ ở ../scripts/trang-tinh.js, màn mở đầu và đoạn chạy sớm ở ../scripts/trang-goi.js. */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { buildSync, transformSync } from 'esbuild';
import { GOC } from './env.mjs';
import { goiKhung } from './goi-ts.mjs';

const R = path.resolve(GOC, '..'), doc = (f) => readFileSync(path.join(R, f), 'utf8'), P = path.join(GOC, 'public'), G = path.join(GOC, '.goi'), V = String(Math.floor(Date.now() / 1000));
const dung = (m) => { console.error('chuan-bi: ' + m); process.exit(1); };
/* public/ là thư mục sinh ra (có trong .gitignore), dựng lại từ đầu để không sót file của bản trước */
rmSync(P, { recursive: true, force: true }); mkdirSync(path.join(P, 'goi'), { recursive: true }); mkdirSync(G, { recursive: true });

/* Sửa địa chỉ máy chủ quanh content.js */
const DAU = '\n;/* src/js/content.js */\n', truoc = readFileSync(path.join(GOC, 'khach/truoc-noi-dung.js'), 'utf8'), sau = readFileSync(path.join(GOC, 'khach/sau-noi-dung.js'), 'utf8');
const chen = (s, them = '') => { const i = s.indexOf(DAU), j = s.indexOf('\n;/* ', i + DAU.length); if (i < 0 || j < 0 || s.indexOf(DAU, i + 1) > 0) dung('không tìm đúng một chỗ của content.js để chèn'); return s.slice(0, i) + them + '\n;' + truoc + s.slice(i, j) + '\n;' + sau + s.slice(j); };
const nen = (s, loader = 'js', them = {}) => transformSync(s, { loader, minify: true, legalComments: 'none', logLevel: 'error', ...(loader === 'js' ? { target: 'es2019' } : {}), ...them }).code;
const ghi = (ten, s) => writeFileSync(path.join(P, 'goi', ten), s);

/* Phần chung với máy chủ: khung bài, thẻ đề, đổi "Buổi 5" thành "Bài học 5" (scripts/khung-bai.js, scripts/chu-bai.js của bản tĩnh) */
const goiTs = (f) => buildSync({ entryPoints: [path.join(GOC, f)], bundle: true, write: false, platform: 'browser', format: 'iife', target: 'es2019', logLevel: 'error' }).outputFiles[0].text;
goiKhung();

/* Câu hướng dẫn xuất bản của bản tĩnh đổi sang cách của bản này; câu gốc đã sửa mà bảng đổi chưa theo thì dừng */
const chuXb = readFileSync(path.join(GOC, 'khach/chu-xuat-ban.js'), 'utf8'), hdan = doc('src/js/data/admin-tour.js') + doc('src/js/data/guidebook.js');
for (const m of chuXb.matchAll(/^ {4}\['([^']+)', '/gm)) if (!hdan.includes(m[1])) dung('khach/chu-xuat-ban.js còn câu cũ không có trong hướng dẫn: ' + m[1].slice(0, 80));

/* Gói mã */
const tmp = mkdtempSync(path.join(tmpdir(), 'goi-')), ten = execFileSync(process.execPath, ['scripts/chia-goi.js', tmp, '--khong-bai'], { cwd: R, encoding: 'utf8' }).trim().split(/\s+/).filter(Boolean);
const GOI = Object.fromEntries([['hoc', 'hoc'], ['sau', 'sau'], ['react', 'react-n'], ['man', 'man'], ...ten.map((x) => x.split('='))].map(([k, f]) => [k, `/goi/${f}-${V}.js`]));
for (const f of readdirSync(tmp)) { const n = f.replace(/\.src\.js$/, ''), s = readFileSync(path.join(tmp, f), 'utf8'); ghi(`${n}-${V}.js`, nen(n === 'hv' ? `window.ITTS_GOI = ${JSON.stringify(GOI)};\n` + chen(s) : s, 'js', { logOverride: { 'duplicate-object-key': n === 'admin' ? 'silent' : 'error' } })); }
/* Trang học viên: gói màn không kèm React, lấy React của Next (thanh-phan/NoiReact.tsx). Gói react có sẵn React chỉ còn Cổng Mentor dùng */
{ const s = readFileSync(path.join(tmp, 'react.src.js'), 'utf8'), i = s.indexOf('\n;/* src/js/man-react.js */\n'); if (i < 0 || !s.startsWith('\n;/* src/js/react-nen.js */')) dung('gói react khác mong đợi');
  /* Dự phòng: mã của Next không tải được (goi.tsx) thì nạp React riêng để app vẫn chạy */
  ghi(`react-g-${V}.js`, nen(`if (!window.ITTS_REACT) {${s.slice(0, i)}\n; (function () { var c = window.ITTS_CHO_REACT || []; window.ITTS_CHO_REACT = null; c.forEach(function (f) { f(); }); })(); }`));
  ghi(`react-n-${V}.js`, nen(`(function (f) { if (window.ITTS_REACT) f(); else (window.ITTS_CHO_REACT = window.ITTS_CHO_REACT || []).push(f); })(function () {${s.slice(i)}\n});`)); }
rmSync(tmp, { recursive: true, force: true });
/* Bài học, đề nằm trong PostgreSQL: không gói từ mã nguồn, trang quản trị tải thẳng từ /bai/ (khach/kho.ts) */
const LA_BAI = /\/data\/(sessions-|practice|mock)[\w-]*\.js$/;
const TT = JSON.parse(doc('src/thu-tu-ma.json')), dev = TT.app.filter((f) => !LA_BAI.test(f)), qt = TT.quanTri;
if (dev.length < 50 || qt[0] !== 'src/admin/flag.js' || qt[1] !== 'src/admin/guard.js') dung('danh sách trong src/thu-tu-ma.json khác mong đợi');
ghi(`app-${V}.js`, nen(chen(dev.map((f) => `\n;/* ${f} */\n` + doc(f)).join('\n') + '\n;/* hết */', '\n;' + chuXb)));
ghi(`co-qt-${V}.js`, nen(doc('src/admin/flag.js') + '\n;' + doc('src/admin/guard.js') + '\n;' + goiTs('khach/kho.ts'))); ghi(`co-mentor-${V}.js`, nen(doc('src/admin/flag-mentor.js') + '\n;' + doc('src/admin/guard.js')));
/* Lớp Tailwind (goi-css.mjs) đứng sau CSS viết tay */
for (const [n, ...f] of [['app', 'src/css/app.css', 'src/css/tien-ich.css'], ['admin', 'src/admin/admin.css'], ['studio', 'src/admin/studio.css', 'src/admin/tien-ich-qt.css']]) ghi(`${n}-${V}.css`, nen(f.map(doc).join('\n'), 'css'));

/* File tĩnh */
for (const f of ['assets', 'huong-dan', 'sw.js']) if (existsSync(path.join(R, f))) cpSync(path.join(R, f), path.join(P, f), { recursive: true });
writeFileSync(path.join(P, 'huong-dan/index.html'), createRequire(import.meta.url)('../../scripts/guidebook/in.js')());
writeFileSync(path.join(P, 'version.json'), JSON.stringify({ v: V }) + '\n'); writeFileSync(path.join(G, 'content-data.js'), doc('content-data.js'));

/* Trang: tiêu đề, mô tả, ảnh chia sẻ. Trang nào cho Google: lib/may-chu/google.ts */
const yc = createRequire(import.meta.url), { trang, seo } = yc('../../scripts/trang-tinh.js'), { manDau, som } = yc('../../scripts/trang-goi.js'), DC = JSON.parse(doc('src/dia-chi.json'));
for (const [p, x] of Object.entries(trang)) if (!x.t || !x.a) dung(`trang /${p} thiếu tiêu đề hoặc ảnh chia sẻ`);
/* Màn mở đầu có sẵn cho khách và đoạn chạy sớm */
const dau = manDau(V), doanSom = som(GOI).replace(/^<script>|<\/script>$/g, ''); if (!dau) dung('src/man-dau.json trống: chạy ../scripts/build.sh rồi thử lại');
writeFileSync(path.join(G, 'trang.json'), JSON.stringify({ V, goc: DC.chinh, seo, trang, manDau: dau, som: doanSom }));
console.log(`chuẩn bị xong bản ${V}: ${readdirSync(path.join(P, 'goi')).length} gói, ${Object.keys(trang).length} trang`);
