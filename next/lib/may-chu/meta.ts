/* Conversions API của Meta: máy chủ gửi thẳng sự kiện sang Facebook, cùng mã id với Pixel trong trình duyệt để Meta gộp, không đếm đôi. Cùng cách làm với server/meta.js của repo web.
   Khóa CHỈ nằm ở biến môi trường (META_CAPI_ACCESS_TOKEN): không ghi vào repo, nhật ký, trang quản trị. Biến khác: META_DATASET_ID (mã Pixel), META_API_VERSION, META_TEST_EVENT_CODE (chỉ đặt lúc thử, thử xong thì bỏ).
   Thiếu khóa, hoặc mã Pixel trong admin khác META_DATASET_ID (khóa đi theo mã) thì không gửi. Không ghi gì vào database. */
import { sha } from './chung';

const SK = ['CompleteRegistration', 'Contact'];
const THAM = /^(utm_(source|medium|campaign|content|term)|fbclid)$/;
/* Link gửi đi: chỉ trang của app, bỏ mọi tham số ngoài tham số quảng cáo. Link trang tài trợ có mã thành viên: thay bằng trang chủ */
const TRANG = /^\/(|lo-trinh|khoa-hoc|hoc-thu|tu-van|chon-lo-trinh|kiem-tra-dau-vao|hoc-cung-mentor|giao-vien-1-1|cau-mau|luyen-tap|thi-thu|module|tien-do|ho-so|gio-hang|thanh-toan|bai-giao|hoi-mentor|dang-ky-thi)(\/|$)/;
export const linkSach = (u: unknown, host: string) => {
  const goc = `https://${host}/`;
  try {
    const x = new URL(String(u || '')); if (x.host !== host || !TRANG.test(x.pathname)) return goc;
    const q = new URLSearchParams(); x.searchParams.forEach((v, k) => { if (THAM.test(k)) q.set(k, v.slice(0, 200)); });
    return goc + x.pathname.slice(1, 200) + (q.size ? '?' + q : '');
  } catch { return goc; }
};
const maFb = (v: unknown) => (/^fb\.\d\.\d{6,16}\.[\w.-]{4,500}$/.test(String(v || '')) ? String(v) : '');
/* Facebook băm số có mã nước, không dấu + */
export const bamSo = (p: unknown) => (/^0\d{9}$/.test(String(p || '')) ? sha('84' + String(p).slice(1)) : '');

/* ck: đã đồng ý cookie (mới gửi mã trình duyệt, IP). sdt: số đăng nhập ĐÃ đối chiếu mật khẩu (route.ts), chỉ có khi người học tích ô đồng ý, gửi dạng băm. Không bao giờ lấy số từ thân yêu cầu.
   Chỉ tích ô số điện thoại, không đồng ý cookie: Facebook đòi sự kiện 'website' phải kèm thông tin trình duyệt, nên gửi dạng 'system_generated', không kèm link trang. Không đồng ý gì thì không có sự kiện */
export function suKien(b: Record<string, unknown>, m: { host: string; ip: string; ua: string; sdt?: string }) {
  if (!SK.includes(String(b.ev)) || !/^[\w-]{8,64}$/.test(String(b.id || ''))) return null;
  const u: Record<string, unknown> = {}, ck = b.ck === 1, ph = bamSo(m.sdt);
  if (ck) { if (m.ip) u.client_ip_address = m.ip; if (m.ua) u.client_user_agent = m.ua.slice(0, 500); if (maFb(b.fbp)) u.fbp = b.fbp; if (maFb(b.fbc)) u.fbc = b.fbc; }
  if (ph) u.ph = [ph];
  if (!Object.keys(u).length) return null;
  const ten = /^[a-z_]{3,40}$/.test(String(b.ten || '')) ? String(b.ten) : '';
  return { event_name: String(b.ev), event_time: Math.floor(Date.now() / 1000), event_id: String(b.id), ...(ck ? { action_source: 'website', event_source_url: linkSach(b.url, m.host) } : { action_source: 'system_generated' }), user_data: u, ...(ten ? { custom_data: { content_name: ten } } : {}) };
}
export const bat = (px: unknown) => !!process.env.META_CAPI_ACCESS_TOKEN && /^\d{5,20}$/.test(process.env.META_DATASET_ID || '') && String(px) === process.env.META_DATASET_ID;
export async function gui(e: NonNullable<ReturnType<typeof suKien>>, goi: typeof fetch = fetch) {
  const E = process.env, v = /^v\d+\.\d+$/.test(E.META_API_VERSION || '') ? E.META_API_VERSION : 'v22.0', thu = /^TEST\d+$/.test(E.META_TEST_EVENT_CODE || '') ? E.META_TEST_EVENT_CODE : '';
  try {
    /* Khóa đi trong tiêu đề, không nằm trong đường dẫn: lỗi có in đường dẫn cũng không lộ */
    const r = await goi(`https://graph.facebook.com/${v}/${E.META_DATASET_ID}/events`, { method: 'POST', signal: AbortSignal.timeout(4000), headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + E.META_CAPI_ACCESS_TOKEN }, body: JSON.stringify({ data: [e], ...(thu ? { test_event_code: thu } : {}) }) });
    const j: any = await r.json().catch(() => ({}));
    console.log('[meta]', e.event_name, r.status, r.ok ? 'nhan ' + (j.events_received || 0) : `loi ${j.error?.code || ''}/${j.error?.error_subcode || ''}`, thu ? 'thu' : '');
    return r.ok;
  } catch (x) { console.log('[meta]', e.event_name, 'khong gui duoc', (x as Error)?.name); return false; }
}
/* Chống gọi bừa: mỗi IP tối đa 20 sự kiện mỗi phút, đếm trong bộ nhớ của máy đang chạy */
const dem = new Map<string, number[]>();
export const quaNhieu = (ip: string, nay = Date.now()) => { if (dem.size > 5000) dem.clear(); const a = (dem.get(ip) || []).filter((t) => nay - t < 6e4); a.push(nay); dem.set(ip, a); return a.length > 20; };
