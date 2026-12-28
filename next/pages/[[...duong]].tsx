import type { GetStaticPaths, GetStaticProps, PageConfig } from 'next';
import { google, trangMo } from '../lib/may-chu/google';
import { D, TrangApp, type TrangProps } from '../lib/trang';

/* Mọi trang của app học viên: dựng sẵn lúc build, tối đa 5 phút dựng lại một lần để theo công tắc Hiện trên Google và tiêu đề vừa xuất bản.
   Địa chỉ sâu không có trong danh sách thì next.config.ts chuyển sang pages/khac.tsx */
export const config: PageConfig = { unstable_runtimeJS: false };
const LAI = Number(process.env.GOOGLE_GIAY) || 300; /* giây; bài kiểm đặt ngắn lại */
export const getStaticPaths: GetStaticPaths = () => ({ paths: Object.keys(D.trang).map((p) => ({ params: { duong: p ? p.split('/') : [] } })), fallback: false });
export const getStaticProps: GetStaticProps<TrangProps> = async ({ params }) => {
  const p = ((params?.duong as string[]) || []).join('/');
  /* Lúc build mà chưa đọc được database: để chặn. Lúc đang chạy: ném lỗi, Next giữ bản cũ */
  const g = await google().catch((e) => { if (process.env.NEXT_PHASE === 'phase-production-build') return null; throw e; });
  if (!g) return { props: { p }, revalidate: 60 };
  const L = trangMo(g), mo = L.includes(p);
  return { props: { p, ...(mo ? { seo: g.seo[p]!, ...(g.on ? { gg: true, ke: L.filter((x) => x !== p).map((x): [string, string] => [x, g.seo[x]![0]]) } : {}) } : {}) }, revalidate: LAI };
};
export default TrangApp;
