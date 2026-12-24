/* Chạy bộ kiểm giao diện sẵn có (../scripts/*-test.js) trên bản Next.js. Các bài đó mở cổng 8765 và tự dựng máy chủ giả cho script.google.com, nên ở đây đặt một cổng chuyển tiếp:
   8765 → bản Next.js đang chạy (TOI, mặc định cổng 3100); riêng địa chỉ máy chủ trong gói mã đổi về địa chỉ mà bài kiểm chặn. File của bản tĩnh (dev.html, src/...) lấy thẳng từ repo.
   1) npm run build && npm run start    2) node scripts/kiem-giao-dien.mjs &    3) ../scripts/kiem-nhanh.sh
   Máy chủ thật (Postgres) kiểm ở kiem-api.mjs và kiem-that.mjs. */
import { existsSync, readFileSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { GOC } from './env.mjs';

const TOI = new URL(process.env.TOI || 'http://127.0.0.1:3100'), CONG = +(process.env.CONG || 8765), R = path.resolve(GOC, '..'), GIA = 'https://script.google.com/macros/s/may-chu-gia/exec';
const TINH = /^\/(dev\.html|admin-standalone\.test\.html|src\/|dist\/|docs\/|scripts\/)/, KIEU = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml' };
const M = /location\.origin\s*\+\s*(["'])\/api\/may-chu\1/;
http.createServer((q, s) => {
  const u = new URL(q.url, 'http://x');
  if (TINH.test(u.pathname)) { const f = path.join(R, path.normalize(decodeURIComponent(u.pathname))); if (!f.startsWith(R + path.sep) || !existsSync(f) || !statSync(f).isFile()) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': (KIEU[f.split('.').pop()] || 'application/octet-stream') + '; charset=utf-8', 'Cache-Control': 'no-cache' }); return s.end(readFileSync(f)); }
  const doi = /^\/goi\/(hv|app)-\d+\.js$/.test(u.pathname), h = { ...q.headers }; if (doi) { delete h['accept-encoding']; delete h['if-none-match']; delete h['if-modified-since']; }
  const p = http.request({ host: TOI.hostname, port: TOI.port, path: q.url, method: q.method, headers: h }, (r) => {
    if (!doi || r.statusCode !== 200) { s.writeHead(r.statusCode, r.headers); return r.pipe(s); }
    const b = []; r.on('data', (x) => b.push(x)).on('end', () => { const t = Buffer.concat(b).toString('utf8'); if (!M.test(t)) console.error('không thấy địa chỉ máy chủ trong', u.pathname); const o = Buffer.from(t.replace(M, JSON.stringify(GIA))), k = { ...r.headers, 'content-length': o.length }; delete k['transfer-encoding']; delete k.etag; s.writeHead(200, k); s.end(o); });
  });
  p.on('error', () => { s.writeHead(502); s.end(); }); q.pipe(p);
}).listen(CONG, () => console.log(`cổng ${CONG} → ${TOI.href}`));
