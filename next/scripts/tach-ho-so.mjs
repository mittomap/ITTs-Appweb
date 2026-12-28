/* Tài khoản có từ trước phiên bản 4: chuyển thông tin cá nhân từ app_accounts.data sang cột của app_profiles. Mỗi tài khoản một giao dịch, chạy lại không sao.
   npm run tach-ho-so      (cần URL_DATABASE; Vercel tự gọi khi triển khai bản chính) */
import { urlDb } from './env.mjs';
import { moTs } from './goi-ts.mjs';

if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') { console.log('Bản thử: bỏ qua tách hồ sơ.'); process.exit(0); }
if (!urlDb()) { console.error('✗ Chưa đặt URL_DATABASE'); process.exit(1); }
process.env.URL_DATABASE = urlDb();
const { tachHoSoCu, pool } = await moTs("export { tachHoSoCu } from './may-chu/tai-khoan'; export { pool } from './db';", 'tach-ho-so');
try { const n = await tachHoSoCu(); console.log(n ? `✓ Đã tách hồ sơ của ${n} tài khoản` : 'Hồ sơ: không còn tài khoản nào phải tách'); } catch (e) { console.error('✗ Tách hồ sơ:', e.message); process.exitCode = 1; } finally { await pool().end(); }
