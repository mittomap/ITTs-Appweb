import type { GetStaticPaths, GetStaticProps, PageConfig } from 'next';
import { D, TrangApp } from '../lib/trang';

/* Mọi trang của app học viên: dựng sẵn lúc build. Địa chỉ sâu không có trong danh sách thì next.config.ts chuyển sang pages/khac.tsx */
export const config: PageConfig = { unstable_runtimeJS: false };
export const getStaticPaths: GetStaticPaths = () => ({ paths: Object.keys(D.trang).map((p) => ({ params: { duong: p ? p.split('/') : [] } })), fallback: false });
export const getStaticProps: GetStaticProps<{ p: string }> = ({ params }) => ({ props: { p: ((params?.duong as string[]) || []).join('/') } });
export default TrangApp;
