/* Dữ liệu học (bảng learning_records, 1 - n với accounts). App gửi, nhận cả gói như cũ ({ v, k } hoặc { v, z } nén gzip, src/js/dong-bo.js);
   máy chủ chẻ thành từng dòng lúc lưu, ghép lại lúc trả. Ghép chỉ đọc state và sort_order; các cột is_done, correct_count... tính ra để tra cứu.
   Trước khi ghi, máy chủ ghép thử: lệch với gói app gửi thì giữ nguyên cả gói ở một dòng raw, không mất gì.
   Thêm loại dòng: thêm vào CON, và lời mô tả ở docs/so-do-database/mo-ta.mjs */
import { promisify } from 'node:util';
import { gunzip, gzip } from 'node:zlib';
import type { Db } from '../db';

const nen = promisify(gzip), giai = promisify(gunzip), MO_TOI_DA = 10_000_000; /* gói nén bung ra quá mức này thì để nguyên */
const NEN_KHI = 3_500_000; /* câu trả lời dài hơn số byte này thì trả bản nén (Vercel chỉ cho 4,5 MB). Không nén sớm hơn: iPhone dừng ở iOS 15 không giải nén được */
const MUC_TOI_DA = 3000, DONG_TOI_DA = 6000; /* học viên thật có vài trăm dòng. Mục nhiều phần tử hơn thì để nguyên một dòng setting, cả gói nhiều dòng hơn thì giữ raw */
const APP = 'itts-app-v1';
type O = Record<string, any>;
type Dong = { t: string; c: string; i: number; s: string; xong?: boolean | null; dung?: number | null; tong?: number | null; diem?: number | null; luc?: Date | null };
const laO = (v: unknown): v is O => !!v && typeof v === 'object' && !Array.isArray(v), J = JSON.stringify;
const so = (v: unknown) => (typeof v === 'number' && Math.abs(v) < 1e9 ? v : null), luc = (v: unknown) => { const d = typeof v === 'number' || typeof v === 'string' ? new Date(v) : null, t = d ? d.getTime() : NaN; return t > 0 && t < 4e12 ? d : null; };
const maDuoc = (k: string) => k.length <= 300 && !/[\0\ud800-\udfff]/u.test(k); /* cột chữ của Postgres không giữ được ký tự này */

const cauSai = (x: O) => ({ xong: x.st === 'fixed', luc: luc(x.t) });
const baiHoc = (x: O) => { let dung = 0, tong = 0; if (laO(x.parts)) for (const p of Object.values(x.parts)) if (laO(p) && laO(p.res)) for (const r of Object.values(p.res)) { tong++; if (r === true) dung++; } return { xong: !!x.done, dung, tong, luc: luc(x.did || x.last) }; };
/* Mục nào của itts-app-v1 chẻ thành nhiều dòng: loại dòng, cột tra cứu, mã (chỉ mục là danh sách) */
const CON: Record<string, { t: string; cot?: (x: O) => Partial<Dong>; ma?: (x: O) => unknown }> = { __proto__: null as any,
  lessons: { t: 'lesson', cot: baiHoc }, last: { t: 'test_answer', cot: (x) => ({ tong: so(x.n), luc: luc(x.at) }) }, mix: { t: 'mixed_test', cot: (x) => ({ xong: !!x.fin }) },
  pwrong: { t: 'practice_mistake', cot: cauSai }, mwrong: { t: 'mock_mistake', cot: cauSai },
  tests: { t: 'test_result', cot: (x) => ({ dung: so(x.r), tong: so(x.n), diem: so(x.score10), luc: luc(x.date) }), ma: (x) => `${x.date}|${x.id}` }, orders: { t: 'purchase', cot: (x) => ({ luc: luc(x.at) }), ma: (x) => x.oid || x.id },
  items: { t: 'owned_course', cot: (x) => ({ luc: luc(x.at) }), ma: (x) => x.cid || x.name }
};

/* Các dòng con của một mục; null: mục này để nguyên một dòng */
function cheCon(ten: string, v: unknown): Dong[] | null {
  const K = CON[ten]; if (!K || (K.ma ? !Array.isArray(v) : !laO(v))) return null;
  if (Object.keys(v as O).length > MUC_TOI_DA) return null;
  const da = new Set<string>(), ra: Dong[] = [];
  for (const [k, x] of Object.entries(v as O)) {
    let c = k; if (K.ma) { const g = String((laO(x) && K.ma(x)) || k); c = maDuoc(g) ? g : k; for (let n = 2, c0 = c; da.has(c); n++) c = c0 + '#' + n; da.add(c); }
    if (!maDuoc(c)) return null;
    ra.push({ t: K.t, c, i: ra.length, s: J(x), ...(laO(x) && K.cot ? K.cot(x) : {}) });
  }
  return ra;
}
/* Ô lưu riêng trên máy là một chuỗi. Chuỗi JSON viết chuẩn thì giữ dạng JSON cho dễ đọc, còn lại giữ nguyên chuỗi */
const goiO = (s: string) => { try { const v = JSON.parse(s); if (typeof v !== 'string' && J(v) === s) return s; } catch { /* không phải JSON */ } return J(s); };
const moO = (s: string): string => { const v = JSON.parse(s); return typeof v === 'string' ? v : s; };

export async function bung(data: string): Promise<string> {
  try { const D = JSON.parse(data); if (!laO(D) || typeof D.z !== 'string' || Object.keys(D).some((k) => k !== 'v' && k !== 'z')) return data; const s = (await giai(Buffer.from(D.z, 'base64'), { maxOutputLength: MO_TOI_DA })).toString(); return laO(JSON.parse(s)) ? s : data; } catch { return data; }
}

/* data: gói đã bung (bung), đã tách hồ sơ (ho-so.ts) */
export function che(data: string): Dong[] {
  try {
    const D = JSON.parse(data); if (!laO(D) || !laO(D.k) || D.v !== 1 || Object.keys(D).length !== 2) throw 0;
    const L: Dong[] = [], chuan: O = {}; let i = 0;
    for (const [k, s] of Object.entries(D.k)) {
      if (typeof s !== 'string' || !maDuoc(k)) throw 0;
      const S = k === APP ? JSON.parse(s) : null;
      if (!laO(S)) { L.push({ t: k.startsWith('itts-mock-') ? 'mock_exam' : 'store', c: k, i: i++, s: goiO(s) }); chuan[k] = s; continue; }
      L.push({ t: 'store', c: k, i: i++, s: 'null' }); chuan[k] = J(S); let j = 0;
      for (const [ten, v] of Object.entries(S)) {
        if (!maDuoc(ten)) throw 0;
        const con = ten === 'items' ? null : cheCon(ten, v), mua = ten === 'account' && laO(v) ? cheCon('items', v.items) : null;
        L.push({ t: 'setting', c: ten, i: j++, s: con ? (Array.isArray(v) ? '[]' : '{}') : mua ? J({ ...(v as O), items: [] }) : J(v) }); L.push(...(con || mua || []));
      }
    }
    if (L.length > DONG_TOI_DA || ghep(L) !== J({ v: 1, k: chuan })) throw 0;
    return L;
  } catch { return [{ t: 'raw', c: '*', i: 0, s: data }]; }
}
export function ghep(L: Dong[]): string {
  if (L[0]?.t === 'raw') return L[0].s;
  const N: Record<string, Dong[]> = {}; for (const d of [...L].sort((a, b) => a.i - b.i)) (N[d.t] ||= []).push(d);
  const con = (ten: string, s: string) => { const { t, ma } = CON[ten], C = N[t]; return !C ? s : ma ? '[' + C.map((d) => d.s).join() + ']' : '{' + C.map((d) => J(d.c) + ':' + d.s).join() + '}'; };
  const app = () => '{' + (N.setting || []).map((d) => J(d.c) + ':' + (d.c === 'account' && N.owned_course ? '{' + Object.entries(JSON.parse(d.s)).map(([k, v]) => J(k) + ':' + (k === 'items' ? con('items', '[]') : J(v))).join() + '}' : CON[d.c] && d.c !== 'items' && (d.s === '{}' || d.s === '[]') ? con(d.c, d.s) : d.s)).join() + '}';
  return '{"v":1,"k":{' + [...(N.store || []), ...(N.mock_exam || [])].sort((a, b) => a.i - b.i).map((d) => J(d.c) + ':' + J(d.c === APP && d.s === 'null' ? app() : moO(d.s))).join() + '}}';
}

export const docHoc = async (c: Db, id: string): Promise<string> => ghep((await c.query('select record_type t, record_code c, sort_order i, state::text s from learning_records where account_id = $1', [id])).rows);
/* Gói dài thì nén lại trước khi trả. Gói app đã nén mà máy chủ không mở được thì trả nguyên */
export async function goiTra(s: string): Promise<string> { if (s.length * 3 <= NEN_KHI || Buffer.byteLength(J(s)) <= NEN_KHI) return s; const D = JSON.parse(s); return laO(D) && 'z' in D ? s : J({ v: 1, z: (await nen(s)).toString('base64') }); }
/* Chỉ ghi dòng nào đổi, bỏ dòng không còn trong gói. Gọi trong giao dịch đang giữ tài khoản. Trả false khi gói phải giữ nguyên */
export async function ghiHoc(c: Db, id: string, data: string): Promise<boolean> {
  const L = che(data), cot = (f: (d: Dong) => unknown) => L.map((d) => f(d) ?? null);
  await c.query('delete from learning_records r where account_id = $1 and not exists (select 1 from unnest($2::text[], $3::text[]) m(t, c) where m.t = r.record_type and m.c = r.record_code)', [id, cot((d) => d.t), cot((d) => d.c)]);
  await c.query(`insert into learning_records as r (account_id, record_type, record_code, sort_order, state, is_done, correct_count, total_count, score, last_activity_at)
    select $1, t, m, i, s::json, x, d, n, p, l from unnest($2::text[], $3::text[], $4::int[], $5::text[], $6::boolean[], $7::numeric[], $8::numeric[], $9::numeric[], $10::timestamptz[]) u(t, m, i, s, x, d, n, p, l)
    on conflict (account_id, record_type, record_code) do update set sort_order = excluded.sort_order, state = excluded.state, is_done = excluded.is_done, correct_count = excluded.correct_count, total_count = excluded.total_count, score = excluded.score, last_activity_at = excluded.last_activity_at, updated_at = now()
    where r.sort_order <> excluded.sort_order or r.state::text <> excluded.state::text`, [id, cot((d) => d.t), cot((d) => d.c), cot((d) => d.i), cot((d) => d.s), cot((d) => d.xong), cot((d) => d.dung), cot((d) => d.tong), cot((d) => d.diem), cot((d) => d.luc)]);
  return L[0]?.t !== 'raw';
}
