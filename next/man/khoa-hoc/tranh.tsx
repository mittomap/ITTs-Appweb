import type { ReactNode } from 'react';
import { Icon } from '../nen/chung';

/* Tranh, màu của trang Khóa học (anh 30/12/2026: "decor thêm, trang này nhợt nhạt quá"): cây lớn dần theo chặng, nền trời sau bậc thang, chấm màu có hình.
   Màu nhạt chỉ để phân biệt; nền cam nhạt vẫn chỉ có nghĩa "đang học", nền đen là "đang chọn". Tranh trang trí nên không đọc cho trình đọc màn hình. */
const XANH = 'var(--grn)',
  LA = '#7CCB8F',
  THAN = '#9A6B43',
  DAT = '#CDE9D3';
/* i / n: bậc thứ mấy trên mấy bậc. Mầm, cây con, cây lớn, cây có quả */
export function CayChang({ i, n }: { i: number; n: number }) {
  const k = n < 2 ? 3 : Math.min(3, Math.round((i * 3) / (n - 1)));
  return (
    <svg viewBox="0 0 48 52" width="100%" height="100%" aria-hidden="true">
      <ellipse cx="24" cy="50" rx={12 + k * 3} ry="2.5" fill={DAT} />
      {k === 0 ? (
        <>
          <path d="M24 50V36" stroke={XANH} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M24 39c-1-8-7-10-13-9 1 7 6 10 13 9z" fill={LA} />
          <path d="M24 36c0-8 5-12 13-12 0 8-5 13-13 12z" fill={XANH} />
        </>
      ) : k === 1 ? (
        <>
          <path d="M24 50V30" stroke={THAN} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="23" r="11" fill={XANH} />
          <circle cx="20" cy="19" r="4.5" fill={LA} />
          <path d="M24 42c4 0 7-2 8-6-5 0-8 2-8 6z" fill={LA} />
        </>
      ) : (
        <>
          <path d="M24 50V28M24 38l-6-6M24 36l6-6" stroke={THAN} strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="14" cy="24" r="9.5" fill={XANH} />
          <circle cx="34" cy="24" r="9.5" fill={XANH} />
          <circle cx="24" cy="14" r="12" fill={XANH} />
          <circle cx="19" cy="10" r="5" fill={LA} />
          {k === 3 ? (
            <g fill="#F58A1F">
              <circle cx="13" cy="25" r="3.2" />
              <circle cx="24" cy="21" r="3.2" />
              <circle cx="35" cy="23" r="3.2" />
              <circle cx="29" cy="10" r="3.2" />
            </g>
          ) : null}
        </>
      )}
    </svg>
  );
}
/* Nền trời ở đầu khối chặng: nhạt dần xuống. Mây, mặt trời nằm giữa tên khóa và ngày thi, không nằm sau chữ; điện thoại chỉ còn nền trời */
export function NenTroi() {
  return (
    <span aria-hidden="true" className="absolute inset-0 -z-1 rounded-16 overflow-hidden pointer-events-none">
      <span className="absolute inset-x-0 top-0 h-72 [background:linear-gradient(180deg,#DCEBFF_0%,#EEF6FF_55%,transparent_100%)]" />
      <svg viewBox="0 0 300 80" width="300" height="80" className="absolute top-3 left-[50%] max-900:hidden">
        <circle cx="232" cy="34" r="17" fill="#FFD466" />
        <g fill="#fff">
          <path d="M30 52a11 11 0 0 1 2-22 16 16 0 0 1 30-3 13 13 0 0 1 16 25z" />
          <path d="M214 60a9 9 0 0 1 1-18 13 13 0 0 1 24-3 11 11 0 0 1 14 21z" />
        </g>
      </svg>
    </span>
  );
}
/* Đồi xanh sau bậc thang */
export const Doi = () => (
  <svg viewBox="0 0 800 160" preserveAspectRatio="none" aria-hidden="true" className="absolute -inset-x-6 bottom-0 w-[calc(100%+48px)] h-[70%] -z-1 max-640:-inset-x-3.5 max-640:w-[calc(100%+28px)]">
    <path d="M0 110C120 60 230 70 340 100S600 20 800 40V160H0z" fill="#E4F5E6" />
    <path d="M0 140C160 100 300 130 460 120S700 80 800 90V160H0z" fill="#D3EED8" />
  </svg>
);

const NEN = {
  la: 'bg-grnT text-grnI',
  troi: 'bg-bluT text-blu',
  tim: 'bg-purT text-pur',
  vang: 'bg-ambT text-amb',
  trang: 'bg-card text-ink2',
};
export type Mau = keyof typeof NEN;
/* Nền nhạt của từng bậc, theo thứ tự chặng */
/* Màu bậc chỉ để phân biệt; xanh lá dành riêng cho chặng đã học xong (anh 30/12/2026) */
export const MAU_BAC: Mau[] = ['troi', 'tim', 'vang'];
export const nenBac = (i: number, xong = false) => (xong ? 'bg-grnT' : NEN[MAU_BAC[i % 3]].split(' ')[0]);
/* Hình trong ô tròn màu */
export const Cham = ({ ve, mau, s = 36 }: { ve: string; mau: Mau; s?: number }) => (
  <span aria-hidden="true" className={'flex-none grid place-items-center rounded-full ' + NEN[mau]} style={{ width: s, height: s }}>
    <Icon ve={ve} s={Math.round(s * 0.55)} />
  </span>
);
/* Tiêu đề có hình đứng trước */
export const DauMuc = ({ ve, mau, children }: { ve: string; mau: Mau; children: ReactNode }) => (
  <h3 className="cd-h flex items-center gap-2.5">
    <Cham ve={ve} mau={mau} />
    {children}
  </h3>
);
/* "Tuần 1: thi đầu vào..." tách mốc ra nhãn; dòng không có mốc thì chấm màu */
export function TrongTam({ ds }: { ds: string[] }) {
  return (
    <ul className="cd-ul [list-style:none] m-0 p-0 flex flex-col gap-2 text-15 text-ink2">
      {ds.map((f, i) => {
        const m = /^((?:Tuần|Bài|Tháng) [\d–-]+): (.+)$/.exec(f);
        return (
          <li key={i} className="flex gap-2.5 items-start">
            {m ? <span className={'flex-none rounded-8 px-2 py-0.5 text-13 font-semibold ' + NEN[MAU_BAC[i % 3]]}>{m[1]}</span> : <span className="flex-none w-2 h-2 rounded-full bg-pur mt-2" aria-hidden="true" />}
            <span>{m ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : f}</span>
          </li>
        );
      })}
    </ul>
  );
}
