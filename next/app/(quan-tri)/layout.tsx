import type { ReactNode } from 'react';
import { Kieu } from '../../thanh-phan/goi';

export default function Layout({ children }: { children: ReactNode }) { return <><Kieu ten={['app', 'admin', 'studio']} />{children}</>; }
