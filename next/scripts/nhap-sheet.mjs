/* Chuyển dữ liệu từ Google Sheet sang PostgreSQL. Lấy file bằng scripts/xuat-sheet.gs.
   npm run nhap-sheet -- <file.json>                nhập vào database trống, tự đếm lại từng bảng; lệch là không ghi gì
   npm run nhap-sheet -- <file.json> --so-sanh      không ghi, chỉ liệt kê dòng có trong file mà database chưa có
   Cần URL_DATABASE và DATA_KEY giống hệt trên máy chủ (DATA_KEY khác thì máy chủ không đọc được số giấy tờ). */
import { readFileSync } from 'node:fs';
import { urlDb } from './env.mjs';
import { moTs } from './goi-ts.mjs';

const [file, co] = process.argv.slice(2);
if (!file || (co && co !== '--so-sanh')) { console.error('Cách dùng: npm run nhap-sheet -- <file.json> [--so-sanh]'); process.exit(1); }
if (!urlDb() || !/^[0-9a-f]{64}$/i.test(process.env.DATA_KEY || '')) { console.error('Cần đặt URL_DATABASE và DATA_KEY (64 ký tự hex)'); process.exit(1); }
const { nhap, soSanh, db, pool, dauKhoa } = await moTs("export * from './may-chu/nhap'; export { db, pool } from './db'; export { dauKhoa } from './may-chu/chung';", 'nhap');
try {
  const f = JSON.parse(readFileSync(file, 'utf8'));
  if (co) { const r = await soSanh(db, f), L = Object.entries(r); console.log(L.length ? L.map(([t, x]) => `${t}: ${x.length} dòng thiếu hoặc cũ hơn (${x.slice(0, 20).join(', ')})`).join('\n') : '✓ Database có đủ mọi dòng trong file.'); }
  else { for (const x of await nhap(f)) console.log(`✓ ${x.tab}: ${x.pg} dòng`); console.log('Nhập xong, số dòng khớp từng bảng. Dấu của DATA_KEY: ' + dauKhoa() + '. Mở /api/suc-khoe trên máy chủ: docMa phải là true.'); }
} catch (e) { console.error('✗ Chưa nhập gì:', e.message); process.exitCode = 1; } finally { await pool().end(); }
