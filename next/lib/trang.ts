import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import du from '../.goi/trang.json';
import { google, TRANG, trangMo } from './may-chu/google';

/* Tiêu đề, mô tả, ảnh chia sẻ từng trang (scripts/chuan-bi.mjs gom vào .goi/trang.json) và việc trang có được lên Google không.
   Mỗi page.tsx trong app/ gọi theDau(<đường dẫn>) để có metadata, đặt <AppHocVien p="..."> để có app. */
type Trang = { t: string; d: string; a: string; c: string };
export const D = du as unknown as { V: string; goc: string; trang: Record<string, Trang>; manDau: string; som: string };
export const V = D.V;

/* Tên con của một nhóm, để dựng sẵn: conCua('thi-thu') → ['kho-de-vstep', 'de-2'...]. sau: phần đuôi, vd conCua('khoa-hoc', 'so-cau-sai') */
export const conCua = (nhom: string, sau = '') =>
  Object.keys(D.trang).filter((p) => p.startsWith(nhom + '/') && p.endsWith(sau && '/' + sau)).map((p) => p.slice(nhom.length + 1, sau ? -sau.length - 1 : undefined)).filter((x) => x && !x.includes('/'));

/* seo: tiêu đề, mô tả của trang được lên Google (RULES.seo); mo: công tắc đang bật; ke: các trang được lên Google khác */
export type Seo = { seo?: [string, string]; mo?: boolean; ke: [string, string][] };
export const xemSeo = cache(async (p: string): Promise<Seo> => {
  if (!TRANG.includes(p)) return { ke: [] };
  /* Lúc build mà chưa đọc được database: để chặn. Lúc đang chạy: ném lỗi, Next giữ bản cũ */
  const g = await google().catch((e) => { if (process.env.NEXT_PHASE === 'phase-production-build') return null; throw e; });
  if (!g) return { ke: [] };
  const L = trangMo(g); if (!L.includes(p)) return { ke: [] };
  return { seo: g.seo[p]!, mo: g.on, ke: g.on ? L.filter((x) => x !== p).map((x): [string, string] => [x, g.seo[x]![0]]) : [] };
});

export async function theDau(p: string): Promise<Metadata> {
  if (!/^[\w/-]{0,80}$/.test(p)) notFound(); /* gọi file không có, địa chỉ rác: không phải một trang */
  const x = D.trang[p], { seo, mo } = await xemSeo(p), robots = mo ? 'index,follow,max-image-preview:large' : 'noindex,follow';
  if (!x) return { title: 'The Tutors', robots }; /* đề, khóa vừa thêm trong trang quản trị, địa chỉ sâu: app tự đặt tiêu đề */
  const title = seo?.[0] || x.t, description = seo?.[1] || x.d, url = D.goc.replace(/\/*$/, '/') + x.c;
  return {
    title, description, robots, alternates: { canonical: url },
    openGraph: { type: 'website', siteName: 'The Tutors', locale: 'vi_VN', title, description, url, images: [{ url: x.a, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' }
  };
}
