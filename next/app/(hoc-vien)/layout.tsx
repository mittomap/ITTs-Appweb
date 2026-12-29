import type { Viewport } from 'next';
import type { ReactNode } from 'react';
import { Kieu } from '../../thanh-phan/goi';

/* Mọi trang học viên: dựng sẵn lúc build, tối đa 5 phút dựng lại một lần để theo công tắc Hiện trên Google và tiêu đề vừa xuất bản */
export const revalidate = 300;
export const viewport: Viewport = { viewportFit: 'cover' };
export default function Layout({ children }: { children: ReactNode }) { return <><Kieu ten={['app']} />{children}</>; }
