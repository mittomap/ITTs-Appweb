import type { PageConfig } from 'next';
import { TrangQuanTri } from '../../lib/trang';

export const config: PageConfig = { unstable_runtimeJS: false };
export default function Mentor() { return <TrangQuanTri mentor />; }
