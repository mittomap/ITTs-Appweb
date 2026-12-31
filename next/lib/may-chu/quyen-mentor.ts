/* Quyền dùng Mentor, máy chủ tự tính (30/12/2026). Chỉ gọi khi admin bật "Đang bán thật" (cài đặt phòng Mentor, trường ban).
   Nguồn: đơn đã xác nhận tiền và đơn trung tâm cấp có món Mentor (orders, order_items), ngày cộng bù; trừ những ngày máy chủ đã ghi là dùng (mentor_sessions.data.uDay).
   Dữ liệu app gửi lên trong gói đồng bộ (learning_records) không được tính. Hạn gói app không kiểm ở đây: suất tài trợ nằm ở máy chủ web, app vẫn kiểm.
   Cùng phép tính với A.mentor (src/js/account.js) và mqTinh (scripts/apps-script/mentor.gs): đổi một nơi thì đổi cả ba. Kiểm: scripts/quyen-mentor-test.js, scripts/kiem-api.mjs */
import type { Db } from '../db';
import { ngayVN } from './chung';

type Goi = { t: 'd' | 'w' | 'm'; n: number; at: number }; /* ngày, tuần, tháng */
export const ngaySo = (t: number) => Math.floor((t + 252e5) / 864e5); /* số thứ tự của ngày, giờ VN */
const themThang = (n: number, m: number) => { const d = new Date(n * 864e5), y = d.getUTCFullYear(), k = d.getUTCMonth() + m; return Date.UTC(y, k, Math.min(d.getUTCDate(), new Date(Date.UTC(y, k + 1, 0)).getUTCDate())) / 864e5; };

/* dung: số ngày đã dùng, bu: ngày cộng bù, nay: hôm nay (ngaySo), han: ngày Mentor dùng trong mấy tháng. Ngày đã dùng trừ vào lần mua cũ nhất trước, ngày cộng bù không hết hạn và trừ sau cùng */
export function tinhQuyen(L: Goi[], dung: number, bu: number, nay: number, han: number) {
  let u = dung, left = 0, U: { at: number; m: number; d: number } | null = null;
  const het = (x: { at: number; m: number; d: number }) => themThang(x.at, x.m) + x.d;
  for (const x of [...L].sort((a, b) => a.at - b.at)) {
    const at = ngaySo(x.at);
    if (x.t === 'd') { const take = Math.min(x.n, u); u -= take; if (themThang(at, han) >= nay) left += x.n - take; continue; }
    if (!U || het(U) < at) U = { at, m: 0, d: 0 };
    if (x.t === 'm') U.m += x.n; else U.d += x.n * 7;
  }
  return { left: left + Math.max(0, bu - u), unl: !!U && het(U) >= nay };
}

const LOAI: Record<string, Goi['t']> = { md: 'd', mw: 'w', mm: 'm' };
async function goiDaMua(c: Db, acc: string, T: number): Promise<Goi[]> {
  /* Đơn mua trước 30/12/2026 chưa ghi account_id: theo số người mua. thay: nội dung đơn mà nhân viên nhìn thấy khi xác nhận (don.ts MUA), món nằm ngoài phần đó không tính */
  const R = (await c.query(`select i.item_type, i.item_code, i.name, i.quantity, o.status, coalesce(o.opened_at, case when o.status = 'paid' then o.processed_at end, o.created_at) at,
      (select left(string_agg(i.name, ' + ' order by i.sort_order), 400) from order_items i where i.order_id = o.id) thay
    from orders o join order_items i on i.order_id = o.id and i.item_type in ('mentor', 'other')
    where o.status in ('paid', 'granted') and (o.account_id = $1 or (o.account_id is null and o.buyer_phone = (select login_phone from accounts where id = $1)))`, [acc])).rows;
  return R.flatMap((r) => {
    const at = new Date(r.at).getTime(); if (at <= T) return []; if (r.status === 'granted') { const t = /^mm:(\d{1,2})$/.exec(r.item_code); return r.item_type !== 'mentor' ? [] : t ? [{ t: 'm' as const, n: Number(t[1]), at }] : [{ t: 'd' as const, n: r.quantity, at }]; }
    /* Đơn từ app bản cũ, đơn chuyển từ Sheet chưa tách món: đọc từ nội dung đơn */
    if (r.item_type === 'other') return (r.name.match(/Mentor \d+ (ngày|buổi|tuần|tháng)/g) || []).map((s: string) => ({ t: / tháng$/.test(s) ? 'm' as const : / tuần$/.test(s) ? 'w' as const : 'd' as const, n: Number(s.split(' ')[1]), at }));
    const m = /^(md|mw|mm):(\d{1,3})$/.exec(r.item_code); return m && r.thay.includes(r.name) ? [{ t: LOAI[m[1]], n: Number(m[2]), at }] : [];
  });
}

/* vao: được gặp Mentor; ok: có gói trả phí; tru: vào phòng thì trừ một ngày; thu: còn mấy câu hỏi thử */
export async function quyenMentor(c: Db, acc: string, owner: string, han: number, freeAsks: number) {
  /* Trung tâm đã thu hồi Mentor: mọi thứ có trước mốc T thì bỏ, chỉ tính lại từ sau đó. App: src/js/thu-hoi.js */
  const thu = (await c.query("select max(o.created_at) t from orders o join order_items i on i.order_id = o.id and i.item_type = 'mentor' where o.status = 'revoked' and o.account_id = $1", [acc])).rows[0].t, T = thu ? new Date(thu).getTime() : 0;
  const d = (await c.query(`select
      (select coalesce(json_agg(distinct data->>'uDay'), '[]') from mentor_sessions where account_id = $1 and data->>'uDay' is not null and ($3::timestamptz is null or to_timestamp(coalesce((data->>'uAt')::numeric, (data->>'inAt')::numeric, 0) / 1000) > $3)) ngay,
      (select locked_at is not null from accounts where id = $1) khoa,
      (select coalesce(sum((data->>'n')::numeric), 0)::int from mentor_sessions where status = 'credit' and ($3::timestamptz is null or created_at > $3) and (account_id = $1 or (account_id is null and learner_key = $2))) bu,
      (select coalesce(sum((case when (data->>'trial')::boolean then 1 else 0 end) + (select count(*) from jsonb_array_elements(coalesce(data::jsonb->'more', '[]')) m where (m->>'trial')::boolean)), 0)::int from mentor_questions where account_id = $1 and status <> 'off') hoi`, [acc, owner, thu])).rows[0]; if (d.khoa) return { e: 'tk' }; /* tạm khóa: lượt đã xếp từ trước cũng không vào được */
  const now = Date.now(), dung = d.ngay.length, R = tinhQuyen(await goiDaMua(c, acc, T), dung, d.bu, ngaySo(now), han), daTru = d.ngay.includes(ngayVN(now)), ok = R.unl || R.left > 0;
  return { acc, T /* lúc thu hồi Mentor gần nhất: lượt đã vào phòng trước đó không được vào lại */, ok, vao: ok || daTru, tru: !R.unl && !daTru, thu: Math.max(0, freeAsks - d.hoi) };
}
