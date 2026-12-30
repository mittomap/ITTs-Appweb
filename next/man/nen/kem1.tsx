import { useEffect, useRef, useState } from 'react';
import { A } from './app';
import { Html } from './html';

/* Khối Mentor và Giáo viên. Dữ liệu A.TUTOR, A.MENTOR_UNITS (data/ban.js), cách chọn, tính giá, khung: A.k1* ở goal-calc.js, web giới thiệu và cửa sổ Mua thêm dùng chung.
   Học phí: đủ Mentor theo ngày, tháng, buổi và Giáo viên. theoBuoi (Tư vấn): chỉ phần theo buổi, vì Mentor theo ngày, tháng đã có ở câu Bạn muốn thêm gì không.
   daKiemTra: vừa làm bài kiểm tra trình độ (chỗ của gói thử, đang tắt) */
export function KhoiNguoiDay({ ex, dau, daKiemTra, theoBuoi }: { ex: string; dau?: string; daKiemTra?: boolean; theoBuoi?: boolean }) {
  const goc = useRef<HTMLElement>(null),
    [S, datS] = useState(() => ({ cua: ex + '|' + (dau || ''), S: A.k1Coi(ex, dau) })),
    cua = ex + '|' + (dau || '');
  /* Đổi kỳ thi, đổi mục tiêu ở form phía trên: khối này đổi theo, giữ mục đang xem */
  const nay = S.cua === cua ? S.S : A.k1Coi(ex, dau),
    co = A.k1On(A.TUTOR, ex),
    o = A.k1O(Object.assign({ h: 'h2', nut: 'btn b-r', kham: daKiemTra ? A.k1ThuO('kiem-tra', ex, dau) : '' }, theoBuoi ? { cach: ['buoi'] } : {}));
  const moi = useRef({ S: nay, o, cua });
  useEffect(() => {
    moi.current = { S: nay, o, cua };
  });
  useEffect(
    () => (goc.current ? A.k1Nghe(goc.current, () => moi.current, (m) => datS({ cua: moi.current.cua, S: A.k1Giu(m) })) : undefined),
    [co],
  );
  if (!co) return null;
  return (
    <section ref={goc} className="k1 k1-the mt-4.5 p-5.5 rounded-18 bg-card border border-line max-900:p-4" data-tour-at="mentor-giao-vien">
      <Html h={A.k1Html(A.TUTOR, nay, o)} />
    </section>
  );
}
