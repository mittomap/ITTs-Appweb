import type { ReactNode } from 'react';

/* Chỉ dùng cho trang báo lỗi và các màn viết mới bằng React sau này. Các trang của app nằm ở pages/ (xem lib/trang.tsx) */
export const metadata = { title: 'The Tutors', robots: { index: false } };
export default function Layout({ children }: { children: ReactNode }) { return <html lang="vi"><body style={{ margin: 0 }}>{children}</body></html>; }
