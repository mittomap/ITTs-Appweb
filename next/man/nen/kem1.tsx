import { useEffect, useRef, useState } from 'react';
import { A } from './app';
import { Html } from './html';

/* Thẻ giá của một người dạy (chi: mentor hay gv) ở trang Học cùng Mentor, Giáo viên 1-1. Dữ liệu A.TUTOR, A.MENTOR_UNITS (data/ban.js), cách chọn, tính giá, khung: A.k1* ở goal-calc.js,
   web giới thiệu và cửa sổ Mua thêm dùng chung. Tên trang đã nói người dạy nên thẻ không ghi lại tiêu đề, không có ô chọn Mentor hay Giáo viên */
export function KhoiNguoiDay({ ex, chi, canApp }: { ex: string; chi: 'mentor' | 'gv'; canApp?: string }) {
  const goc = useRef<HTMLElement>(null),
    [S, datS] = useState(() => ({ cua: ex, S: A.k1Coi(ex) })),
    nay = Object.assign({}, S.cua === ex ? S.S : A.k1Coi(ex), { ai: chi }),
    o = A.k1O({ h: '', chi, canApp, nut: 'btn b-r' }),
    moi = useRef({ S: nay, o, ex });
  useEffect(() => {
    moi.current = { S: nay, o, ex };
  });
  useEffect(
    () => (goc.current ? A.k1Nghe(goc.current, () => moi.current, (m) => datS({ cua: moi.current.ex, S: A.k1Giu(m) })) : undefined),
    [],
  );
  return (
    <section ref={goc} className="k1 k1-the p-5.5 rounded-18 bg-card border border-line max-900:p-4" data-nguoi={chi}>
      <Html h={A.k1Html(A.TUTOR, nay, o)} />
    </section>
  );
}
