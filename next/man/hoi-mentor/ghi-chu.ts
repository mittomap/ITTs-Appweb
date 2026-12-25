import { Q } from './chung';
import type { Luot } from './kieu';

/* Ghi chú riêng của học viên trong lượt gặp Mentor, và lịch sử mọi lượt đã gặp đọc từ máy chủ.
   Có máy chủ: tự lưu lên máy chủ cùng lượt (act mynote, chỉ học viên thấy, Mentor không thấy), đổi máy vẫn còn trong Lịch sử gặp Mentor.
   Máy này giữ bản tạm (localStorage itts-mq-mynote) lúc đang gõ và khi chưa gửi được; bản đã gửi giữ 3 ngày rồi xóa, chưa gửi thì giữ tới khi gửi được */
const KHOA = 'itts-mq-mynote',
  NGAY = 864e5;
type Ban = { t: string; at: number; sent?: 1 };
const docHet = (): Record<string, Ban> => {
  try {
    const o = JSON.parse(localStorage.getItem(KHOA) || '{}') as Record<string, Ban>,
      now = Date.now();
    Object.keys(o).forEach((k) => {
      const cu = o[k] ? now - (+o[k].at || 0) : Infinity;
      if (cu > 30 * NGAY || (o[k].sent && cu > 3 * NGAY)) delete o[k];
    });
    return o;
  } catch (x) {
    return {};
  }
};
const luuHet = (o: Record<string, Ban>) => {
  try {
    localStorage.setItem(KHOA, JSON.stringify(o));
  } catch (x) {
    /* bỏ qua */
  }
};

let lichSu: Luot[] | null = null,
  docLuc = 0,
  dangDoc = false;
export const luotCu = () => lichSu || [];
/* Đọc lịch sử gặp Mentor từ máy chủ, nhiều nhất hai phút một lần */
export function docLichSu(xong: () => unknown) {
  if (!Q.api() || dangDoc || Date.now() - docLuc < 120000) return;
  dangDoc = true;
  docLuc = Date.now();
  Q.send('myhist', {}).then((r) => {
    dangDoc = false;
    if (r && Array.isArray(r.myhist)) {
      lichSu = r.myhist;
      xong();
    }
  });
}

const luot = (id: string) => {
  const d = Q.read(false);
  return d.list.concat(d.hist, luotCu()).find((x) => x.id === id && x.me) || null;
};
/* Bản trên máy này (đang gõ, chưa gửi, hoặc gửi trong 3 ngày) là mới nhất */
export const ghiChu = (id: string) => {
  const L = docHet()[id];
  return L ? L.t : luot(id)?.myNote || '';
};
const loi = new Set<string>(),
  nghe = new Set<() => void>(),
  hen: Record<string, number> = {};
const bao = () => nghe.forEach((f) => f());
export const ngheGhiChu = (f: () => void) => {
  nghe.add(f);
  return () => {
    nghe.delete(f);
  };
};
/* Khóa chữ của dòng trạng thái dưới ô ghi chú */
export const trangThaiGhiChu = (id: string) => {
  const L = docHet()[id];
  if (!L && !ghiChu(id)) return '';
  if (!Q.api()) return 'tlSavedLocal';
  return loi.has(id) ? 'tlFail' : L && !L.sent ? 'tlSaving' : 'tlSaved';
};
function gui(id: string) {
  const L = docHet()[id];
  if (!L || L.sent || !Q.api()) return;
  Q.send('mynote', { id, t: L.t }).then((r) => {
    if (!r || (r.ok === false && r.error !== 'not_found')) loi.add(id);
    /* lượt không còn trên máy chủ (not_found): thôi gửi lại */ else {
      const o = docHet();
      if (o[id] && o[id].at === L.at) {
        o[id].sent = 1;
        luuHet(o);
      }
      const e = luot(id);
      if (e) Object.assign(e, { myNote: L.t, myNoteAt: Date.now() });
    }
    bao();
  });
}
export function ghi(id: string, t: string) {
  const o = docHet();
  o[id] = { t, at: Date.now() };
  luuHet(o);
  loi.delete(id);
  clearTimeout(hen[id]);
  hen[id] = window.setTimeout(() => gui(id), 1200);
  bao();
}
/* Ghi chú chưa gửi được lần trước (mất mạng, đóng tab giữa chừng): gửi lại mỗi lần mở trang */
export function guiLaiGhiChu() {
  setTimeout(() => {
    const o = docHet();
    Object.keys(o).forEach((id) => {
      if (o[id].sent) return;
      loi.delete(id);
      gui(id);
    });
  }, 1500);
}
