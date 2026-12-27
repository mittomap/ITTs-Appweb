/* Đọc .env.local cho các lệnh chạy ngoài Next (tao-bang, nhap-sheet). Biến đã đặt sẵn thì giữ. */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const GOC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const f of ['.env.local', '.env']) { const p = path.join(GOC, f); if (existsSync(p)) process.loadEnvFile(p); }
/* sslmode=require → verify-full: như lib/db.ts */
export const urlDb = () => (process.env.URL_DATABASE || process.env.DATABASE_URL || process.env.POSTGRES_URL || '').replace(/([?&]sslmode=)(?:prefer|require|verify-ca)(?=&|$)/, '$1verify-full');
export const sslDb = (u) => (/@(localhost|127\.0\.0\.1)(:\d+)?\//.test(u) || /sslmode=disable/.test(u) ? false : { rejectUnauthorized: process.env.DB_SSL_LAX !== '1' });
