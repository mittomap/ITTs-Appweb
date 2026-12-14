/* Chép CSS và ảnh dùng chung từ app demo (thư mục cha) sang admin Next.js để giao diện giữ đúng như admin cũ.
   Chạy:  npm run sync-styles   mỗi khi app.css / admin.css / studio.css hoặc logo bên app đổi.
   File chép về nằm ở src/styles/legacy/ và public/, có ghi nguồn ở dòng đầu; KHÔNG sửa tay các file này,
   kiểu riêng của admin Next.js đặt ở src/styles/admin-next.css. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(HERE, '../..');
const ROOT = path.resolve(HERE, '..');
const CSS = [['src/css/app.css', 'app.css'], ['src/admin/admin.css', 'admin.css'], ['src/admin/studio.css', 'studio.css']];
const IMG = [['assets/logo.png', 'logo.png'], ['assets/favicon.png', 'favicon.png']];
for (const [from, to] of CSS) {
  const src = fs.readFileSync(path.join(APP, from), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'src/styles/legacy', to), `/* Chép tự động từ ${from} (npm run sync-styles). Không sửa tay. */\n` + src);
}
for (const [from, to] of IMG) fs.copyFileSync(path.join(APP, from), path.join(ROOT, 'public', to));
console.log('Đã chép ' + CSS.length + ' file CSS và ' + IMG.length + ' ảnh.');
