import type { Metadata } from 'next';
import { AppQuanTri } from '../../../thanh-phan/AppQuanTri';

export const metadata: Metadata = { title: 'Quản trị · The Tutors', robots: 'noindex, nofollow' };
export default function QuanTri() { return <AppQuanTri />; }
