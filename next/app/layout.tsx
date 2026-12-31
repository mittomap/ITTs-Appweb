import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { V } from '../lib/trang';
import { Lai } from '../thanh-phan/goi';

/* Mặc định của mọi trang: không lên Google. Trang nào được lên: lib/trang.ts */
export const metadata: Metadata = { title: 'The Tutors', robots: 'noindex,follow', icons: { icon: { url: '/assets/favicon.png?v=' + V, type: 'image/png' } } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#F2F3F6', colorScheme: 'only light' };
/* suppressHydrationWarning: app đổi cỡ chữ, lớp ở <html>, <body> trước khi React nhận trang */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <Lai />
        <base href="/" />
        <meta name="darkreader-lock" />
        {/* Xác minh app.thetutors.edu.vn trong Business Manager của Meta. Bỏ thẻ là có thể mất xác minh. */}
        <meta name="facebook-domain-verification" content="fx917clsdjbh7lhc3oij7midmdv21c" />
        <meta name="app-version" content={'?v=' + V} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
