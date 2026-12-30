import type { CaiDat, AppMentor } from './kieu';

/* Cài đặt, chữ, giờ Việt Nam: phần nhỏ mà mọi file hàng chờ cùng dùng */
export const A = window.App as unknown as AppMentor;
export const KEY = 'itts-mentor-q',
  FORCE = 'itts-mq-force';
export const MIN = 6e4;
export const cfg = (): CaiDat => (A.mqCfg && A.mqCfg()) || A.MENTOR_ROOM || {}; /* trang quản trị đặt A.mqCfg để dùng bản đang sửa */
export const pad = (n: number | string) => String(n).padStart(2, '0');
/* Giờ trực, ngày, giờ hiển thị đều theo giờ Việt Nam (UTC+7), không theo múi giờ của máy học viên */
export const VN = 7 * 36e5,
  vd = (t: number | Date) => new Date(+t + VN);
export const vday = (t = Date.now()) => vd(t).toISOString().slice(0, 10);
export const today = () => vday(Date.now());
export const hm = (t: number) => {
  const d = vd(t);
  return pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes());
};
export const at = (day: string, s?: string) => {
  const [h, m] = String(s || '0:0')
    .split(':')
    .map((x) => +x || 0);
  return Date.parse(day + 'T00:00:00Z') - VN + (h * 60 + m) * MIN;
};
/* "15:09" hôm nay, "15:09 14/12" ngày khác: một kiểu ghi giờ cho app và admin */
export const WD = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
/* Chữ trên trang Hỏi Mentor (A.MENTOR_ROOM.text, sửa trong admin), {n} {s} {time}... điền sẵn. Thiếu dòng thì lấy chữ mặc định */
export const TX0 = Object.fromEntries((A.MQ_TEXT || []).map((x) => [x[0], x[2]]));
export const tx = (k: string, v?: any) => {
  const T = cfg().text || {},
    s = String((T[k] != null ? T[k] : TX0[k]) || '');
  return v ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s;
};
/* "hôm nay" hoặc "Thứ 3, 16/12" theo giờ VN */
export const dayTxt = (t: number) => {
  if (vday(t) === today()) return tx('today');
  const d = vd(t);
  return WD[d.getUTCDay()] + ', ' + pad(d.getUTCDate()) + '/' + pad(d.getUTCMonth() + 1);
};
export const when = (t: number) => {
  if (!t) return '';
  const d = vd(t);
  return hm(t) + (vday(t) === today() ? '' : ' ' + pad(d.getUTCDate()) + '/' + pad(d.getUTCMonth() + 1));
};
export const isDemo = () => (A.rule ? A.rule('demoAccount') !== false : !A.RULES || A.RULES.demoAccount !== false);
