/* Tài khoản có từ trước phiên bản 15: chẻ gói dữ liệu học ra từng dòng learning_records, thông tin cá nhân sang cột của profiles. Mỗi tài khoản một giao dịch, chạy lại không sao.
   npm run tach-ho-so      (cần URL_DATABASE; Vercel tự gọi khi triển khai bản chính) */
import { urlDb } from './env.mjs';
import { moTs } from './goi-ts.mjs';

if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') { console.log('Bản thử: bỏ qua tách dữ liệu học.'); process.exit(0); }
if (!urlDb()) { console.error('✗ Chưa đặt URL_DATABASE'); process.exit(1); }
process.env.URL_DATABASE = urlDb();
const { tachHocCu, pool } = await moTs("export { tachHocCu } from './may-chu/tai-khoan'; export { pool } from './db';", 'tach-ho-so');
try { const n = await tachHocCu(); console.log(n ? `✓ Đã tách dữ liệu của ${n} tài khoản` : 'Dữ liệu học: không còn tài khoản nào phải tách'); } catch (e) { console.error('✗ Tách dữ liệu học:', e.message); process.exitCode = process.env.VERCEL_ENV ? 0 : 1; /* dòng raw vẫn đọc được, lần triển khai sau tách tiếp: không vì vậy mà dừng triển khai */ } finally { await pool().end(); }
