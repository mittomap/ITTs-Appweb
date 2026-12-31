import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { A } from '../nen/app';

/* Phần giới thiệu trước thẻ giá ở trang Giáo viên 1-1 (anh 31/12/2026, theo mẫu anh gửi): sáu điều học riêng được gì, cạnh một buổi đầu minh họa có nét bút đỏ của giáo viên.
   Chữ: A.TUTOR.gioi (admin › Bảng giá › Mentor 1-1, Giáo viên 1-1). Nhãn Ví dụ minh họa phải luôn có, vì Minh không phải học viên thật */
type Dong = { b: string; s: string; nhan?: boolean };
type Gioi = { on?: boolean; t: string; nut: string; y: { t: string; s: string }[]; vd: { t: string; nhan: string; s: string; doan: string; ghi: string; keT: string; ke: Dong[]; cuoi: string } };
export const gioiGv = () => {
  const g = (A.TUTOR as { gioi?: Gioi }).gioi;
  return g && g.on !== false && g.y && g.vd ? g : null;
};
const TAY = 'chu-tay text-redI',
  NET = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const,
  TICH = ['M2 11.5C4.4 12.4 6.2 14.8 7.6 18C10 11.4 14 5.6 20 2', 'M2 10.5C4.6 11.8 6.4 14.6 7.4 18.2C9.4 11.8 13.4 5 20.4 2.6'],
  KHOANH = ['M30 8C58 -2 97 8 96 31C95 53 56 60 30 55C6 50 -2 32 8 18C16 7 42 2 66 7', 'M24 10C50 -3 98 4 97 29C96 54 52 61 26 55C2 49 0 28 10 17C20 6 48 3 70 9'];

/* Phông chữ viết tay chỉ trang này cần nên chỉ tải khi mở trang */
function usePhongTay() {
  useEffect(() => {
    if (document.getElementById('phong-tay')) return;
    const l = document.createElement('link');
    l.id = 'phong-tay';
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap';
    document.head.appendChild(l);
  }, []);
}

/* "I [go>went] to": chữ sai khoanh tròn, chữ đúng viết tay phía trên */
function DoanChua({ x }: { x: string }) {
  let n = 0;
  return (
    <p lang="en" className="mt-4 max-759:mt-3 text-17 font-medium leading-[46px] max-759:text-16">
      {x.split(/(\[[^\]>]+>[^\]]+\])/).map((m, i) => {
        const k = /^\[([^\]>]+)>([^\]]+)\]$/.exec(m);
        if (!k) return m;
        return (
          <span key={i} className="relative inline-block mx-2.5 leading-[23px] whitespace-nowrap">
            <del className="no-underline">{k[1]}</del>
            <svg aria-hidden="true" viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute -left-2.5 -top-1 w-[calc(100%+20px)] h-[31px] overflow-visible text-redI">
              <path d={KHOANH[n++ % 2]} {...NET} strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
            </svg>
            <ins className={'absolute left-1/2 bottom-[calc(100%+4px)] [transform:translateX(-50%)_rotate(-3deg)] no-underline text-[22px] leading-[18px] font-normal ' + TAY}>{k[2]}</ins>
          </span>
        );
      })}
    </p>
  );
}

export function GioiThieuGv({ toi }: { toi: RefObject<HTMLElement | null> }) {
  const ke = useRef<HTMLDivElement>(null),
    [cao, datCao] = useState(0);
  usePhongTay();
  /* mũi tên: từ ghi chú viết tay (cao hơn khối kế hoạch 28px) xuống giữa dòng tô đỏ đầu tiên; đo thật vì chữ trong admin dài thì dòng cao thêm */
  useLayoutEffect(() => {
    const o = ke.current;
    if (!o) return;
    const dem = () => {
      const d = o.querySelector<HTMLElement>('[data-to]');
      if (!d) return datCao(0);
      const a = o.getBoundingClientRect(),
        r = d.getBoundingClientRect();
      datCao(o.offsetHeight ? Math.round((28 + (r.top + r.height / 2 - a.top) * (o.offsetHeight / a.height)) * 2) / 2 : 0);
    };
    dem();
    if (typeof ResizeObserver === 'undefined') return;
    const q = new ResizeObserver(dem);
    q.observe(o);
    return () => q.disconnect();
  }, []);
  const G = gioiGv();
  if (!G) return null;
  const V = G.vd,
    phut = String((A.TUTOR as { mins?: number }).mins || 60),
    xuong = () => {
      const e = toi.current;
      if (!e) return;
      e.scrollIntoView({ block: 'start', behavior: A.calm && A.calm() ? 'auto' : 'smooth' });
      e.focus({ preventScroll: true });
    };
  return (
    <section data-gioi="gv" className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-x-12 mt-2 max-900:mt-0 max-900:grid-cols-1 max-900:gap-y-5">
      <div className="flex flex-col gap-4">
        <h2 className="m-0 text-[length:clamp(21px,2vw,26px)] leading-[1.25] tracking-[-.02em]">{G.t}</h2>
        <ul className="list-none m-0 p-0 flex-1 flex flex-col justify-between gap-2.5">
          {G.y.map((y, i) => (
            <li key={i} className="grid grid-cols-[22px_minmax(0,1fr)] gap-3">
              <svg aria-hidden="true" viewBox="0 0 22 20" width="22" height="20" className="mt-0.5 text-redI">
                <path d={TICH[i % 2]} {...NET} strokeWidth="2.7" />
              </svg>
              <div>
                <b className="block text-17 leading-[1.4] max-759:text-16">{y.t}</b>
                <span className="block text-14 leading-[1.5] text-ink2">{A.dien(y.s, { ...A.hanV(A.TUTOR), phut })}</span>
              </div>
            </li>
          ))}
        </ul>
        {/* điện thoại: nút đứng yên ở đáy khi đang đọc phần giới thiệu, tới thẻ giá thì nhường chỗ cho nút của thẻ */}
        <button type="button" data-xuong-gia className="btn b-r self-start max-900:hidden" onClick={xuong}>
          {G.nut}
        </button>
      </div>
      <figure className="m-0 px-7 py-5 rounded-20 bg-card border border-line [box-shadow:0_26px_50px_-22px_rgba(120,40,45,.28)] max-759:px-6 max-759:py-4.5">
        <figcaption className="flex flex-wrap items-center justify-between gap-x-3.5">
          <b className="text-18 leading-[1.4]">{V.t}</b>
          <span className="px-3 py-0.5 rounded-full bg-soft text-13 font-semibold text-ink2">{V.nhan}</span>
          <span className="basis-full text-14 leading-[1.5] text-ink2">{V.s}</span>
        </figcaption>
        <DoanChua x={V.doan} />
        <p className={'mt-1 text-[20px] leading-[1.25] ' + TAY}>{V.ghi}</p>
        <div ref={ke} className="relative mt-3">
          {cao ? (
            <svg aria-hidden="true" viewBox={`0 0 20 ${cao + 8}`} width="20" height={cao + 8} data-ten className="absolute -left-5 -top-7 text-redI">
              <path d={`M13 4C6 12 3 ${cao * 0.3} 3 ${cao * 0.5}C3 ${cao * 0.8} 6 ${cao - 3} 17 ${cao}M9.5 ${cao - 6.5}L17.5 ${cao}L9.5 ${cao + 6}`} {...NET} strokeWidth="2.3" />
            </svg>
          ) : null}
          <h3 className="m-0 h-[30px] text-15 leading-[24px]">{V.keT}</h3>
          <ol className="list-none m-0 p-0 border border-line rounded-12 overflow-hidden text-14 leading-[22px]">
            {V.ke.map((d, i) => (
              <li key={i} data-to={d.nhan ? 1 : undefined} className={'grid grid-cols-[74px_minmax(0,1fr)] gap-3 px-3.5 py-2 ' + (d.nhan ? 'bg-redT text-redI font-semibold' : i && !V.ke[i - 1].nhan ? '[box-shadow:inset_0_1px_0_var(--line)]' : '')}>
                <b className="whitespace-nowrap">{d.b}</b>
                <span>{d.s}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className={'mt-2.5 text-[20px] leading-[1.25] ' + TAY}>{V.cuoi}</p>
      </figure>
      <div className="hidden max-900:block sticky z-[4] bottom-[var(--tabh,0px)] -mx-4 px-4 py-2.5 bg-[var(--gxP)]">
        <button type="button" data-xuong-gia className="btn b-r w-full" onClick={xuong}>
          {G.nut}
        </button>
      </div>
    </section>
  );
}
