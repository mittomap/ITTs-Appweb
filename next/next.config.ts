import { readdirSync } from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

const giu = 'public, max-age=31536000, immutable';
const config: NextConfig = {
  trailingSlash: true, skipTrailingSlashRedirect: true, /* địa chỉ chuẩn có dấu / cuối; thiếu thì app tự thêm, không tốn một lượt chuyển hướng */
  poweredByHeader: false,
  env: { SO_BANG: String(readdirSync(path.resolve(__dirname, 'bang')).filter((x) => /^\d{3}_.*\.sql$/.test(x)).length) }, /* mã này cần database ở phiên bản nào, /api/suc-khoe so */
  outputFileTracingRoot: path.resolve(__dirname), turbopack: { root: path.resolve(__dirname) },
  outputFileTracingIncludes: { '/content-data.js': ['./.goi/content-data.js'] },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/index.html', destination: '/' }, { source: '/404.html', destination: '/khac' }, { source: '/huong-dan', destination: '/huong-dan/index.html' }, { source: '/huong-dan/', destination: '/huong-dan/index.html' },
        { source: '/admin.html', destination: '/admin' }, { source: '/mentor.html', destination: '/mentor' }
      ],
      afterFiles: [{ source: '/admin/:x*', destination: '/admin' }, { source: '/mentor/:x*', destination: '/mentor' }],
      /* Địa chỉ sâu của app (buổi học, đơn hàng, voucher). Có đuôi file mà không có file thì vẫn là 404 */
      fallback: [{ source: '/:x((?!api/|_next/)(?:.*/)?[^/.]+)', destination: '/khac' }, { source: '/:x((?!api/|_next/)(?:.*/)?[^/.]+)/', destination: '/khac' }]
    };
  },
  async headers() {
    return [
      { source: '/:x*', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
      { source: '/goi/:x*', headers: [{ key: 'Cache-Control', value: giu }] },
      { source: '/:f(version.json|sw.js)', headers: [{ key: 'Cache-Control', value: 'no-cache' }] }
    ];
  }
};
export default config;
