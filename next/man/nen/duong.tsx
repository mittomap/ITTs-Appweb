import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { A, type Bai, type KhoaHoc } from './app';
import { Icon, kieu } from './chung';
import { useDuLieu } from './man';

/* Đường bài học dùng chung: DuongNho (Trang chủ, trang Khóa học, Tiến độ). Bậc thang các chặng: khoa-hoc/Bac.tsx.
   Khung thông tin khi rê chuột, chạm, tới bằng phím: src/js/duong-buoi.js, nghe chung cả trang theo data-rds, data-rdt */
/* Vị trí ô thứ i khi mỗi hàng w ô, hàng chẵn đi ngược lại nên đường luôn liền; d: hướng đường nối sang ô sau */
type O = { r: number; c: number; d: string };
const cho = (i: number, w: number, n: number): O => {
  const r = Math.floor(i / w),
    k = i % w;
  return { r: r + 1, c: r % 2 ? w - k : k + 1, d: i === n - 1 ? '' : k === w - 1 ? 'd' : r % 2 ? 'l' : 'r' };
};
/* a: chỗ trên máy tính, b: chỗ trên điện thoại */
const ODuong = ({ cls, a, b, children }: { cls: string; a: O; b: O; children: ReactNode }) => (
  <li className={cls} style={kieu({ '--r': a.r, '--c': a.c, '--r2': b.r, '--c2': b.c })} data-d={a.d} data-m={b.d}>
    {children}
  </li>
);
const laXong = (s?: Bai) => !!s && A.sessionStats(s).done;

/* Đường nhỏ: mọi bài trên một hàng (máy tính tối đa 28 ô, điện thoại 14 ô, dài hơn thì xuống hàng). Hơn 40 bài thì dùng thanh ngang.
   chu: dòng chữ bên dưới; anChu: chỉ dùng cho máy đọc màn hình; khoa: chưa vào bài được, chỉ xem thông tin */
export function DuongNho({ c, cur, chu, anChu, khoa }: { c: KhoaHoc; cur?: Bai | null; chu: string; anChu?: boolean; khoa?: boolean }) {
  useDuLieu();
  const S = A.sessionsOf(c.id),
    N = Math.max(A.courseTotalN(c) || 0, S.length),
    d = S.filter(laXong).length,
    n = N + 1,
    cot = (max: number) => Math.ceil(n / Math.ceil(n / max)),
    W = cot(28),
    W2 = cot(14),
    ci = cur ? S.findIndex((x) => x.id === cur.id) : -1;
  /* cột của bài đang học rộng hơn vì chấm to hơn */
  const luoi = (w: number) => {
    const k = ci < 0 ? 0 : cho(ci, w, n).c,
      m = (x: number) => (x > 0 ? `repeat(${x},minmax(0,1fr)) ` : '');
    return k ? m(k - 1) + '42px ' + m(w - k) : m(w);
  };
  const duoi = anChu ? null : <small>{chu}</small>;
  /* mũi tên đổi ô nhận phím (duong-buoi.js sửa thẳng tabindex): vẽ lại thì về đúng bài đang học */
  const ol = useRef<HTMLOListElement>(null);
  useLayoutEffect(() => {
    if (ol.current && !ol.current.contains(document.activeElement))
      ol.current.querySelectorAll('a').forEach((a) => (a.tabIndex = a.dataset.rds === (S[Math.max(0, ci)] || {}).id ? 0 : -1));
  });
  if (N > 40)
    return (
      <div className="hz-st [container-type:inline-size] w-full max-w-[700px] flex flex-col gap-2" role="img" aria-label={chu}>
        <div className="bar">
          <i className="bg-grn" style={{ width: Math.round((d / N) * 100) + '%' }} />
        </div>
        {duoi}
      </div>
    );
  return (
    <div className="hz-st [container-type:inline-size] w-full max-w-[700px] flex flex-col gap-2">
      <ol className="rs" style={kieu({ '--w': luoi(W), '--w2': luoi(W2) })} aria-label={chu} ref={ol}>
        {[...Array(n)].map((_, i) => {
          const s = S[i],
            nay = i === ci,
            tt = i === N ? '' : A.rdTen(s, i, nay);
          const ruot = nay ? <b>{s.no}</b> : null; /* bài đang học: chấm to có số; bài xong: xanh lá (anh 30/12/2026: bỏ hình bé, không che chữ) */
          return (
            <ODuong key={i} cls={`rs-n${laXong(s) ? ' on' : ''}${nay ? ' cur' : ''}${i === N ? ' dich' : ''}`} a={cho(i, W, n)} b={cho(i, W2, n)}>
              {i === N ? (
                <span aria-hidden="true">
                  <Icon ve="flag" s={12} />
                </span>
              ) : s && !khoa ? (
                <a href={A.url.lesson(s.id)} tabIndex={i === Math.max(0, ci) ? 0 : -1} aria-label={tt} data-rds={s.id} aria-current={nay ? 'step' : undefined}>
                  {ruot}
                </a>
              ) : (
                <span data-rds={s ? s.id : undefined} data-rdt={s ? undefined : tt}>
                  {ruot}
                </span>
              )}
            </ODuong>
          );
        })}
      </ol>
      {duoi}
    </div>
  );
}
