import { A } from './gio';

/* Nhiều tab cùng mở trên một máy (anh báo 24/12/2026: vào phòng rồi mà tiếng gọi còn vọng, chuông kêu mấy lần): tab nào cũng tự đổ chuông, và tab khác
   không biết tab này đã bấm Vào phòng. Mỗi việc (k) một dòng itts-mq-tab-<k> trong localStorage: tab đang giữ (t), việc gì (id), nhịp cuối (at); quá 4 giây không nhịp là tab đó đã đóng.
   chuong = tab đang đổ chuông (r: lần kêu cuối, n: số lần đã kêu), vao = tab đang vào phòng, phong = tab Cổng Mentor đang mở phòng Mentor */
export const TAB = Math.random().toString(36).slice(2),
  tabKey = (k: string) => 'itts-mq-tab-' + k;
export const tabGet = (k: string) => {
  try {
    return JSON.parse(localStorage.getItem(tabKey(k)) || 'null') || {};
  } catch (e) {
    return {};
  }
};
export const tabSet = (k: string, id: string, more?: any) => {
  try {
    if (id) localStorage.setItem(tabKey(k), JSON.stringify(Object.assign({ t: TAB, id, at: Date.now() }, more)));
    else if (tabGet(k).t === TAB) localStorage.removeItem(tabKey(k));
  } catch (e) {
    /* bỏ qua */
  }
};
export const tabOther = (k: string, id?: string) => {
  const v = tabGet(k),
    ago = Date.now() - v.at;
  return !!v.t && v.t !== TAB && (!id || v.id === id) && ago > -4000 && ago < 4000;
};
/* Đến giờ kêu chưa: chỉ một tab kêu; tab đó đóng thì tab khác nối tiếp đúng nhịp, không đọc lại câu gọi từ đầu. Trả về số lần đã kêu, chưa tới giờ thì -1 */
export let RUNG: { id?: string; r: number; n?: number } = { r: 0 }; /* bản trong bộ nhớ của tab: trình duyệt không cho lưu localStorage thì vẫn giữ đúng nhịp */
export const tabRing = (id: string, gap: number) => {
  if (tabOther('chuong', id)) return -1;
  let v = tabGet('chuong');
  if (v.id !== id || (RUNG.id === id && RUNG.r > v.r)) v = RUNG;
  const old = v.id === id,
    now = Date.now(),
    due = !old || now - v.r >= gap,
    n = old ? +v.n || 0 : 0;
  RUNG = { id, r: due ? now : v.r, n: due ? n + 1 : n };
  tabSet('chuong', id, { r: RUNG.r, n: RUNG.n });
  return due ? n : -1;
};
addEventListener('pagehide', () =>
  ['chuong', 'vao', 'phong'].forEach((k) => {
    const v = tabGet(k);
    if (v.t !== TAB) return;
    if (k === 'chuong') {
      try {
        localStorage.setItem(tabKey(k), JSON.stringify(Object.assign(v, { at: 0 })));
      } catch (e) {
        /* bỏ qua */
      }
    } else tabSet(k, '');
  }),
);
Object.assign(A.mq, { tabSet, tabOther });
