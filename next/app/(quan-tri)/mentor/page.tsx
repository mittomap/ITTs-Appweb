import type { Metadata } from 'next';
import { AppQuanTri } from '../../../thanh-phan/AppQuanTri';

export const metadata: Metadata = { title: 'Cổng Mentor · The Tutors', description: 'Cổng Mentor The Tutors: điều hành buổi Mentor qua Zoom, học viên đã gặp, báo sự cố.', robots: 'noindex, nofollow' };
export default function CongMentor() { return <AppQuanTri mentor />; }
