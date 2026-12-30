import { useState, type ReactNode } from 'react';
import { A } from '../nen/app';
import { G } from './chung';
import type { KetQua } from './kieu';

/* Khung kết quả tư vấn, vừa một khung hình (docs/10 mục 68; đo: scripts/mot-khung-test.js). Dùng chung cho form Tư vấn (BoTuVan.tsx) và màn khách (KetQuaKhach.tsx).
   Phần để đọc chia thẻ chuyển, mỗi lúc hiện một phần. gia: số tháng, giá, nút chính (.tv-mua). Máy tính: gia luôn hiện, cột phải (hai) hay chân thẻ.
   Điện thoại: gia thành một thẻ chuyển nữa, riêng .tv-mua (giá và nút chính) dính đáy ở mọi thẻ. Bố cục: .tv-* trong app.css */
export type PhanKhung = { id: string; ten: string; than: ReactNode } | null;
export function KhungKetQua({ phan, gia, hai, tenGia }: { phan: PhanKhung[]; gia: ReactNode; hai?: boolean; tenGia?: string }) {
  const [chon, datChon] = useState(''),
    L = phan.filter((x): x is NonNullable<PhanKhung> => !!x),
    X = G().text || {},
    nay = chon === 'gia' || L.some((x) => x.id === chon) ? chon : L[0].id,
    nut = (id: string, ten: string) => (
      <button key={id} type="button" role="radio" data-tv={id} aria-checked={nay === id} onClick={() => datChon(id)}>
        {ten}
      </button>
    );
  return (
    <div className={'tv-khung' + (hai ? ' tv-hai' : '')} data-the={nay}>
      <div className="tv-doc">
        <div className="sh-seg tv-the" role="radiogroup" aria-label={X.tabNhan}>
          {L.map((x) => nut(x.id, x.ten))}
          {nut('gia', tenGia || X.tabGia || 'Học phí')}
        </div>
        {L.map((x) => (
          <div key={x.id} className={'tv-p' + (x.id === nay ? ' on' : '')} data-p={x.id}>
            {x.than}
          </div>
        ))}
      </div>
      <div className="tv-gia">{gia}</div>
    </div>
  );
}

/* Tư vấn chỉ nói lộ trình và giá app; Mentor, Giáo viên 1-1 xem ở trang Học phí (khách) hay bảng mua (đã đăng nhập). Có lý do riêng (K.nguoi.s) thì nói lý do đó */
export function DanNguoiDay({ R, viSao }: { R: KetQua; viSao?: string }) {
  if (R.cls || !A.k1On(A.TUTOR, R.exam)) return null;
  const X = G().text || {};
  const mo = () => {
    if (!A.auth || !A.auth.guest) return A.showShop('mentor');
    A.loc.hash = '#/khoa-hoc';
    setTimeout(() => {
      const o = document.querySelector('[data-tour-at="mentor-giao-vien"]');
      if (o) scrollTo(0, o.getBoundingClientRect().top + scrollY - 76);
    }, 250);
  };
  return (
    <p className="tv-dan">
      {(viSao || X.danTx) + ' '}
      <button type="button" className="b-link" data-tvday="" onClick={mo}>
        {X.danBtn}
      </button>
    </p>
  );
}
