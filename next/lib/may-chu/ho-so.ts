/* Hồ sơ học viên (bảng profiles, 1 - 1 với accounts). App gửi, nhận cả gói dữ liệu như cũ ({ v, k } hoặc { v, z } nén gzip, src/js/dong-bo.js);
   máy chủ tách thông tin cá nhân trong k['itts-app-v1'].profile ra cột riêng lúc lưu, ghép lại lúc trả về.
   Ô trống hay giá trị không hợp cột (ngày sai, quá 200 chữ...) thì ở lại trong gói. Đọc thì ô còn trong gói được ưu tiên: đó là bản chưa tách. */
import { promisify } from 'node:util';
import { gunzip, gzip } from 'node:zlib';

const nen = promisify(gzip), giai = promisify(gunzip), MO_TOI_DA = 10_000_000; /* gói nén bung ra quá mức này thì để nguyên, không tách */
export type HoSo = { display_name: string | null; full_name: string | null; contact_phone: string | null; email: string | null; exam_date: string | null; goals: string | null };
export const COT_HO_SO = ['display_name', 'full_name', 'contact_phone', 'email', 'exam_date', 'goals'] as const;
const laO = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);
const chuCo = (v: unknown) => (typeof v === 'string' && v && v.length <= 200 && !v.includes('\0') ? v : null);
const ngay = (v: unknown) => (typeof v === 'string' && /^[12]\d{3}-\d\d-\d\d$/.test(v) && !isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v ? v : null);
/* Tên trường trong app, cột, cách lấy ra cột, cách trả về app */
const TRUONG: [string, keyof HoSo, (v: unknown) => string | null, (s: string) => unknown][] = [
  ['name', 'display_name', chuCo, (s) => s], ['fullName', 'full_name', chuCo, (s) => s], ['phone', 'contact_phone', chuCo, (s) => s], ['email', 'email', chuCo, (s) => s],
  ['examDate', 'exam_date', ngay, (s) => s], ['goals', 'goals', (v) => (laO(v) && Object.keys(v).length ? JSON.stringify(v) : null), (s) => JSON.parse(s)]
];
const trong = (): HoSo => ({ display_name: null, full_name: null, contact_phone: null, email: null, exam_date: null, goals: null });

/* Mở gói tới phần profile. null: gói không có hồ sơ, hoặc không đọc được */
async function mo(data: string): Promise<{ P: Record<string, any>; dong: (P: Record<string, any>) => Promise<string> } | null> {
  try {
    const D = JSON.parse(data), G = laO(D) && typeof D.z === 'string' ? JSON.parse((await giai(Buffer.from(D.z, 'base64'), { maxOutputLength: MO_TOI_DA })).toString()) : D;
    const s = laO(G) && laO(G.k) ? G.k['itts-app-v1'] : ''; if (typeof s !== 'string' || !s) return null;
    const S = JSON.parse(s); if (!laO(S) || !laO(S.profile)) return null;
    return { P: S.profile, dong: async (P) => { S.profile = P; G.k['itts-app-v1'] = JSON.stringify(S); return JSON.stringify(G === D ? D : { ...D, z: (await nen(JSON.stringify(G))).toString('base64') }); } };
  } catch { return null; }
}
export async function tachHoSo(data: string): Promise<{ data: string; hs: HoSo }> {
  const hs = trong(), g = await mo(data); if (!g) return { data, hs };
  const P = { ...g.P }; let co = false;
  for (const [t, cot, ra] of TRUONG) { const v = ra(P[t]); if (v === null) continue; hs[cot] = v; delete P[t]; co = true; }
  return { data: co ? await g.dong(P) : data, hs };
}
export async function ghepHoSo(data: string, hs: HoSo): Promise<string> {
  if (!COT_HO_SO.some((c) => hs[c] !== null)) return data;
  const g = await mo(data); if (!g) return data;
  const Q: Record<string, unknown> = {}; for (const [t, cot, , ve] of TRUONG) if (hs[cot] !== null) Q[t] = ve(hs[cot]);
  return g.dong({ ...Q, ...g.P });
}
