/* Xuất ảnh database có chú thích từng trường (docs/so-do-database/chu-thich.html): npm run so-do-anh -- <thư mục> [ghi-chu-rieng.json]. Mỗi nhóm bảng một hoặc hai ảnh, cùng ảnh khóa chính khóa ngoại và ảnh những điểm nên bàn.
   File thứ hai (không nằm trong repo): câu thay cho nhãn và điểm nên bàn, dạng { co: { 'bảng.cột': [loại, câu] }, ban: { số thứ tự: [...] } }.
   Chạy sau npm run so-do. Cần Playwright (không có trong package.json, cài như ở CI) và mạng để tải phông Plus Jakarta Sans. */
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GOC } from './env.mjs';

const { chromium } = createRequire(import.meta.url)('playwright'), ra = path.resolve(process.argv[2] || 'so-do-anh'); mkdirSync(ra, { recursive: true });
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1720, height: 1200 }, deviceScaleFactor: 2 });
if (process.argv[3]) { const X = JSON.parse(readFileSync(process.argv[3], 'utf8'));
  await p.route('**/du-lieu.js', (r) => r.fulfill({ contentType: 'text/javascript; charset=utf-8', body: readFileSync(path.join(GOC, '../docs/so-do-database/du-lieu.js'), 'utf8') + `\n{ const X = ${JSON.stringify(X)}; for (const k in X.co) { const [t, c] = k.split('.'); SO_DO.bang[t].cot.find((x) => x.c === c).co = X.co[k]; } for (const i in X.ban) SO_DO.ban[i] = X.ban[i]; }` })); }
await p.goto(pathToFileURL(path.join(GOC, '../docs/so-do-database/chu-thich.html')).href); await p.evaluate(() => document.fonts.ready);
const TEN = { de: 'kho-de-ky-thi', tong: 'khoa-chinh-khoa-ngoai', ban: 'diem-nen-ban', kho: 'kho-bai-hoc', xb: 'soan-xuat-ban', tk: 'hoc-vien-mua-khoa', nop: 'dang-ky-thi-bai-nop', mt: 'hoi-mentor', ht: 'phan-anh-he-thong' };
let so = 0;
for (const id of await p.$$eval('.to', (L) => L.map((x) => x.id))) { const g = id.replace(/\d+$/, ''), f = path.join(ra, String(++so).padStart(2, '0') + '-' + (TEN[g] || g) + id.slice(g.length).replace(/^/, id === g ? '' : '-') + '.png'); await p.locator('#' + id).screenshot({ path: f }); console.log('✓', f); }
await b.close();
