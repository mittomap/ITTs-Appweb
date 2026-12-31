/* Trang nào của app được lên Google. Công tắc RULES.googleOn và tiêu đề, mô tả RULES.seo lấy từ bản vừa xuất bản (admin › Sẵn sàng mở bán);
   chưa xuất bản lần nào thì theo mã nguồn (dist/seo.json). Xuất bản xong thì máy chủ dựng lại các trang này ngay (app/api/google-lai); robots.txt, sitemap.xml chậm nhất 5 phút. Không cần build lại. */
import du from '../../.goi/trang.json';
import { coDb, db } from '../db';

type Seo = Record<string, [string, string] | null>;
export type Gg = { on: boolean; seo: Seo };
const D = du as unknown as { goc: string; trang: Record<string, unknown>; seo: { googleOn: boolean; seo: Seo; xacMinh?: XacMinh } };
/* Hai thẻ xác minh tên miền (admin › Cài đặt › Đo lường quảng cáo, RULES.doLuong). Chưa xuất bản, database lỗi, chữ sai mẫu: theo mã nguồn, để không mất xác minh đang có */
export type XacMinh = { fbVerify: string; ggVerify: string };
export async function xacMinh(): Promise<XacMinh> {
  const g = { ...(D.seo.xacMinh || { fbVerify: '', ggVerify: '' }) }; if (!coDb()) return g;
  try {
    const v = (await db.query("select data::jsonb->'RULES'->'doLuong' d from content_versions order by version_number desc limit 1")).rows[0]?.d;
    if (v && typeof v === 'object') for (const k of ['fbVerify', 'ggVerify'] as const) if (typeof v[k] === 'string' && /^[\w-]{0,120}$/.test(v[k])) g[k] = v[k];
  } catch { /* giữ theo mã nguồn */ }
  return g;
}
export const GOC = D.goc.replace(/\/*$/, '/');

/* Database lỗi thì ném lỗi ra ngoài: Next giữ trang đang có, không tự đổi giữa chặn và mở */
export async function google(): Promise<Gg> {
  const g: Gg = { on: D.seo.googleOn, seo: { ...D.seo.seo } };
  if (!coDb()) return g;
  const r = (await db.query("select data::jsonb->'RULES'->'googleOn' g, data::jsonb->'RULES'->'seo' s from content_versions order by version_number desc limit 1")).rows[0];
  if (!r) return g;
  if (r.g != null) g.on = r.g === true;
  if (r.s && typeof r.s === 'object') for (const [k, v] of Object.entries(r.s)) { if (k in g.seo && Array.isArray(v)) g.seo[k] = [String(v[0] || '').trim(), String(v[1] || '').trim()]; }
  return g;
}
/* Cụm từ của web giới thiệu: ai lỡ xuất bản tiêu đề, mô tả có cụm này thì trang đó không lên Google, để hai bên không giành khách của nhau. Cùng cụm với src/admin/mo-ban.js */
const CUM = /luyện thi|khóa học|học phí|lộ trình|kiểm tra (trình độ|đầu vào)/i;
export const TRANG = Object.keys(D.seo.seo);
export const trangMo = (g: Gg) => Object.keys(g.seo).filter((p) => p in D.trang && g.seo[p]?.[0] && !CUM.test(g.seo[p]!.join(' ')));

/* Máy quét lấy nội dung cho AI, công cụ dò SEO: không quan tâm noindex nên lúc chưa mở phải cấm ở robots.txt.
   Google, Bing thì KHÔNG cấm ở đây: phải vào đọc được trang mới thấy lệnh noindex. Facebook, Zalo vẫn đọc được để dán link có ảnh. */
const QUET = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider', 'Amazonbot', 'meta-externalagent', 'cohere-ai', 'Diffbot', 'AhrefsBot', 'SemrushBot', 'MJ12bot', 'DotBot', 'DataForSeoBot', 'BLEXBot', 'PetalBot', 'ia_archiver', 'archive.org_bot'];
export const robots = (on: boolean) => (on ? `User-agent: *\nAllow: /\n\nSitemap: ${GOC}sitemap.xml\n` : `# App chưa mở chính thức: mọi trang có noindex\n${QUET.map((x) => 'User-agent: ' + x).join('\n')}\nDisallow: /\n\nUser-agent: *\nAllow: /\n`);
export const sitemap = (g: Gg) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${trangMo(g).map((p) => `  <url><loc>${GOC}${p ? p + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`;
