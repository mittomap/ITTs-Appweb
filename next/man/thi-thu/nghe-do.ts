/* Thi thử: đoạn nghe đang chạy mà tải lại trang, rời trang, mất mạng thì nhớ đã nghe tới giây nào.
   Lần sau nghe tiếp từ đó: không mất lượt, cũng không được nghe lại từ đầu. Dùng chung cho đề VSTEP và đề nhiều phần. */
import { A } from '../nen/app';

export type NgheDo = Record<string, number>;

/* Gọi ngay sau A.tts.play. tu: giây nghe tiếp (null = nghe từ đầu) */
export function nhoCho(cut: NgheDo, g: string, tu: number | null, dang: () => boolean, luu: () => void) {
  const el = A.tts._a;
  if (!el) return;
  cut[g] = tu || 0;
  if (tu) el.currentTime = tu;
  el.ontimeupdate = () => {
    if (!dang() || !(g in cut) || el.currentTime - cut[g] <= 0.5) return;
    cut[g] = Math.floor(el.currentTime * 10) / 10;
    luu();
  };
}
/* Đoạn vừa dừng (nghe hết hoặc file hỏng). Trả về true khi phải trả lại lượt: hỏng mà chưa nghe được gì */
export function hetDoan(cut: NgheDo, g: string, hong: boolean): boolean {
  if (hong && cut[g] > 0) return false; /* hỏng giữa chừng: giữ chỗ đang nghe */
  delete cut[g];
  return hong;
}
