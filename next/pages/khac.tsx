import type { PageConfig } from 'next';
import { TrangApp } from '../lib/trang';

export const config: PageConfig = { unstable_runtimeJS: false };
export default function Khac() { return <TrangApp p="khac" />; }
