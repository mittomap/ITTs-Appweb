/* Đề có từ trước phiên bản 17: rã nguyên khối đề ra cột của từng kỳ thi (vstep_tests, aptis_tests, toeic_tests và bảng câu đi kèm). Chung một giao dịch, chạy lại không sao.
   npm run tach-de      (cần URL_DATABASE; Vercel tự gọi khi triển khai bản chính) */
import { urlDb } from './env.mjs';
import { moTs } from './goi-ts.mjs';

if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') { console.log('Bản thử: bỏ qua rã đề.'); process.exit(0); }
if (!urlDb()) { console.error('✗ Chưa đặt URL_DATABASE'); process.exit(1); }
process.env.URL_DATABASE = urlDb();
const { tachDeCu, pool } = await moTs("export { tachDeCu } from './may-chu/kho'; export { pool } from './db';", 'tach-de');
try {
  const r = await tachDeCu(); console.log(r.xong ? `✓ Đã rã ${r.xong} đề ra cột` : 'Đề: không còn đề nào phải rã');
  if (r.nguyen.length) console.log(`${r.nguyen.length} đề không theo mẫu, giữ nguyên khối:`, r.nguyen.join(', '));
  if (r.chuaRo.length) console.log(`${r.chuaRo.length} đề chưa ghi đúng kỳ thi, app vẫn hiện như cũ, vào trình soạn chọn lại ô Kỳ thi:`, r.chuaRo.join(', '));
} catch (e) { console.error('✗ Rã đề:', e.message); process.exitCode = process.env.VERCEL_ENV ? 0 : 1; /* đề chưa rã app vẫn đọc được, không để hỏng lượt triển khai */ } finally { await pool().end(); }
