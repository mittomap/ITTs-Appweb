import { after } from 'next/server';
import { db } from '../../../lib/db';
import { bat, gui, quaNhieu, suKien } from '../../../lib/may-chu/meta';
import { soDT, xacMinh } from '../../../lib/may-chu/tai-khoan';

/* App báo một sự kiện quảng cáo (src/js/do-luong.js), máy chủ gửi tiếp cho Facebook. Luôn trả 204, không nói gửi được hay không.
   Chỉ nhận từ chính trang của app (Origin cùng tên miền), chỉ nhận tên sự kiện có trong danh sách (lib/may-chu/meta.ts).
   Số điện thoại: app gửi kèm số đăng nhập và dấu mật khẩu (tk) như khi hỏi Mentor; khớp tài khoản thì mới băm gửi đi, không ai gửi được số của người khác */
const soCua = async (tk: unknown) => {
  if (!tk || typeof tk !== 'object') return '';
  const p = Object.fromEntries(['phone', 'pk', 'dev', 'dv'].map((k) => [k, String((tk as Record<string, unknown>)[k] ?? '').slice(0, 80)]));
  /* Vừa tạo tài khoản: sự kiện có thể tới trước lúc app đưa tài khoản lên, đợi rồi thử thêm một lần */
  for (const cho of [0, 6000]) { if (cho) await new Promise((r) => setTimeout(r, cho)); try { const id = await xacMinh(db, p); if (id) return soDT(p.phone); if (id === null) return ''; } catch { return ''; } }
  return '';
};
export const dynamic = 'force-dynamic';
const xong = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
export async function POST(req: Request) {
  const H = req.headers, host = H.get('host') || '', o = H.get('origin') || '';
  let cung = false; try { cung = new URL(o).host === host; } catch { /* thiếu Origin */ }
  if (!cung || !/^application\/json/.test(H.get('content-type') || '')) return new Response(null, { status: 403 });
  const ip = (H.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 45); if (quaNhieu(ip)) return new Response(null, { status: 429 });
  const t = await req.text(); if (t.length > 3000) return new Response(null, { status: 413 });
  let b: Record<string, unknown> | null = null; try { const j = JSON.parse(t); if (j && typeof j === 'object' && !Array.isArray(j)) b = j; } catch { /* không phải JSON */ }
  if (b && bat(b.px)) { const than = b, ua = H.get('user-agent') || ''; after(async () => { const e = suKien(than, { host, ip, ua, sdt: await soCua(than.tk) }); if (e) await gui(e); }); }
  return xong();
}
