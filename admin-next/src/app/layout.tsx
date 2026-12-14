import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/legacy/app.css';
import '@/styles/legacy/admin.css';
import '@/styles/admin-next.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Quản trị · The Tutors',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.png' }
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="ad">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
