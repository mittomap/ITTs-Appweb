import { useRef, useState } from 'react';
import { A } from './app';
import { Html } from './html';

/* Khối Học 1 kèm 1 (Tư vấn, Học phí). Dữ liệu A.TUTOR (data/ban.js), cách chọn gói, tính giá, khung: A.k1* ở goal-calc.js, web giới thiệu và cửa sổ Mua thêm dùng chung.
   daKiemTra: vừa làm bài kiểm tra trình độ thì có thêm dòng Khám trình độ dưới lời giới thiệu */
export function KhoiKem1({ ex, dau, daKiemTra }: { ex: string; dau?: string; daKiemTra?: boolean }) {
  const goc = useRef<HTMLElement>(null),
    [S, datS] = useState(() => ({ cua: ex + '|' + (dau || ''), S: A.k1Coi(ex, dau) })),
    cua = ex + '|' + (dau || '');
  /* Đổi kỳ thi, đổi mục tiêu ở form phía trên: khối này đổi theo, giữ gói đang xem */
  const nay = S.cua === cua ? S.S : A.k1Coi(ex, dau);
  if (!A.k1On(A.TUTOR, ex)) return null;
  return (
    <>
      <section
        ref={goc}
        className="k1 k1-the mt-4.5 p-5.5 rounded-18 bg-card border border-line max-900:p-4"
        data-tour-at="hoc-1-1"
        onClick={(e) => {
          const b = (e.target as Element).closest<HTMLElement>('[data-k1],[data-k1hoi]');
          if (!b) return;
          const v = b.dataset.k1;
          if (!v) return A.k1Hoi(nay);
          const m = A.k1Bam(nay, v);
          A.k1Nho = { goi: m.goi, ai: m.ai, n: m.n };
          datS({ cua, S: m });
          requestAnimationFrame(() => A.k1Cuon(goc.current, v));
        }}
      >
        <Html h={A.k1Html(A.TUTOR, nay, A.k1O({ h: 'h2', nut: 'btn b-r', kham: daKiemTra ? A.k1ThuO('kiem-tra', ex, dau) : '' }))} />
      </section>
    </>
  );
}
