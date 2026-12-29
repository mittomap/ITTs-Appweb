import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { A, type Bai, type KhoaHoc } from './app';
import { Be, Icon, kieu } from './chung';
import { useDuLieu } from './man';

/* Đường bài học dùng chung: DuongTo (thẻ mục tiêu ở Khóa học), DuongNho (Trang chủ, trang khóa, Tiến độ), BacThang (bậc thang tới đầu ra).
   Khung thông tin khi rê chuột, chạm, tới bằng phím: src/js/duong-buoi.js, nghe chung cả trang theo data-rds, data-rdt */
type O = { r: number; c: number; d: string };
/* Vị trí ô thứ i khi mỗi hàng w ô, hàng chẵn đi ngược lại nên đường luôn liền; d: hướng đường nối sang ô sau */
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

const MO = new Set<string>(); /* đường đang mở đủ, nhớ khi rời trang rồi quay lại */
/* Đường to: ban đầu một hàng quanh bài đang học, bấm "+N" thì trượt mở đủ mọi bài, bấm Thu gọn thì về một hàng. Dòng dưới đường: tên và trạng thái của bài đang trỏ tới */
export function DuongTo({
  S,
  tong,
  cur,
  dich,
  duoiDich,
  link,
  thu,
  ma,
  nutMo,
  nhan,
}: {
  S: Bai[];
  tong: number;
  cur?: Bai;
  dich: string;
  duoiDich?: string;
  link: (s: Bai) => string;
  thu: number; /* số ô lúc thu gọn */
  ma: string;
  nutMo?: string; /* chữ nút khi link không vào thẳng bài (khóa hết hạn: mở trang chặng) */
  nhan: string;
}) {
  useDuLieu();
  const goc = useRef<HTMLElement>(null),
    [mo, datMo] = useState(MO.has(ma)),
    [tro, datTro] = useState('');
  useEffect(() => {
    const e = goc.current;
    if (!e) return;
    const vao = (x: Event) => datTro((x.target as HTMLElement).dataset.rds || ''),
      ra = () => datTro('');
    e.addEventListener('rd:tro', vao);
    e.addEventListener('rd:thoi', ra);
    return () => {
      e.removeEventListener('rd:tro', vao);
      e.removeEventListener('rd:thoi', ra);
    };
  }, []);
  const N = Math.max(tong || 0, S.length),
    M = 5,
    n = N + 1;
  /* hien: hàng đang thấy (hàng thu gọn và hàng mở đủ cùng có trên trang) */
  const o = (i: number, hien: boolean): [string, ReactNode] => {
    const s = S[i],
      nay = !!(s && cur && s.id === cur.id),
      xong = laXong(s),
      tt = A.rdTen(s, i, nay);
    const ruot = nay ? (
      <>
        <Be mood="hi" s={60} />
        <b>{s.no}</b>
      </>
    ) : xong ? (
      <Icon ve="check" s={20} />
    ) : s ? (
      s.no
    ) : (
      i + 1
    );
    return [
      `rd-n${xong ? ' on' : ''}${nay ? ' cur' : ''}${s ? '' : ' soon'}${hien && s && s.id === tro ? ' sel' : ''}`,
      s ? (
        <a href={link(s)} aria-label={tt} data-rds={s.id} aria-current={nay ? 'step' : undefined}>
          {ruot}
        </a>
      ) : (
        <span data-rdt={tt}>{ruot}</span>
      ),
    ];
  };
  const cuoi: [string, ReactNode] = [
    'rd-n end',
    <span key="d">
      <b>
        <Icon ve="flag" s={20} />
        {' ' + dich}
      </b>
      {duoiDich ? <small>{duoiDich}</small> : null}
    </span>,
  ];
  const day = (L: [string, ReactNode][], W: number, ref?: typeof goc) => (
    <ol className="rd" style={kieu({ '--w': W })} aria-label={nhan} ref={ref as never}>
      {L.map((x, i) => (
        <ODuong key={i} cls={x[0]} a={cho(i, W, L.length)} b={cho(i, M, L.length)}>
          {x[1]}
        </ODuong>
      ))}
    </ol>
  );
  const all = [...Array(N)].map((_, i) => o(i, mo || N <= thu + 1)).concat([cuoi]),
    W = [8, 9, 10, 11].sort((a, b) => ((a - (n % a)) % a) - ((b - (n % b)) % b))[0]; /* số ô một hàng: chọn sao cho hàng cuối ít trống nhất */
  const s0 = S.find((s) => s.id === tro) || cur || S[S.length - 1],
    dong = s0 ? (
      <div className="rd-i col-span-full ml-4 mr-4 mb-4 flex items-center gap-3 justify-between px-3.5 py-2.5 rounded-14 bg-card [&_small]:text-13 [&_small]:text-[color:var(--ink2,var(--mute))] [&_b]:text-15 [&_b]:leading-[1.35]">
        <span>
          <small>{A.uiTx('hzLesson', { n: s0.no }) + ' · ' + A.rdStt(s0, !!cur && s0.id === cur.id)}</small>
          <b>{s0.title}</b>
        </span>
        <a className="btn btn-sm b-o" href={link(s0)}>
          {nutMo || A.uiTx('rdOpen')}
        </a>
      </div>
    ) : null;
  if (N <= thu + 1)
    return (
      <>
        {day(all, W, goc)}
        {dong}
      </>
    );
  /* Một hàng: 2 bài trước bài đang học (hoặc từ bài 1), ô "…" và "+N" cho phần còn lại */
  const ci = cur
      ? Math.max(
          0,
          S.findIndex((s) => s.id === cur.id),
        )
      : S.length,
    dau = ci > 3,
    i0 = dau ? Math.min(ci - 2, N - thu + 1) : 0;
  let w = Math.min(N - i0, thu - (dau ? 1 : 0));
  if (N - i0 - w === 1) w++;
  const con = N - i0 - w;
  const doi = (moi: boolean) => (e: MouseEvent) => {
    const box = goc.current!;
    A.rdNghi(); /* cất khung thông tin, đợi đường trượt xong mới hiện lại */
    if (moi) MO.add(ma);
    else MO.delete(ma);
    flushSync(() => datMo(moi));
    if (!e.detail) {
      /* bấm bằng phím: giữ chỗ đứng */
      const f = box.querySelector<HTMLElement>(moi ? '.rd-du [aria-current], .rd-du a' : '.rd-it [data-rdmo]');
      if (f) f.focus({ preventScroll: true });
    }
    if (!moi && box.getBoundingClientRect().top < 70) box.closest('.hz')!.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  };
  const them = (chu: string, cls: string): [string, ReactNode] => {
    const t = A.uiTx('rdMoreT', { n: N });
    return [
      'rd-n gap' + cls,
      <button key="m" type="button" data-rdmo="" aria-expanded={false} aria-label={t} data-rdt={t} onClick={doi(true)}>
        {chu}
      </button>,
    ];
  };
  const it = (dau ? [them('…', ' on')] : []).concat(
    [...Array(w)].map((_, k) => o(i0 + k, !mo)),
    con > 0 ? [them(A.uiTx('rdMore', { n: con }), '')] : [],
    [cuoi],
  );
  return (
    <>
      <div className={'rd-box col-span-full min-w-0' + (mo ? ' mo' : '')} data-rdk={ma} ref={goc as never}>
        <div className="grid [grid-template-rows:0fr] invisible opacity-0 [transition:grid-template-rows_.38s_cubic-bezier(.3,.8,.3,1),opacity_.25s,visibility_0s_.38s] motion-reduce:[transition:none] [&>div]:min-h-0 [&>div]:min-w-0 [&>div]:overflow-hidden rd-it" inert={mo}>
          <div>{day(it, it.length)}</div>
        </div>
        <div className="grid [grid-template-rows:0fr] invisible opacity-0 [transition:grid-template-rows_.38s_cubic-bezier(.3,.8,.3,1),opacity_.25s,visibility_0s_.38s] motion-reduce:[transition:none] [&>div]:min-h-0 [&>div]:min-w-0 [&>div]:overflow-hidden rd-du" inert={!mo}>
          <div>
            {day(all, W)}
            <button type="button" className="flex items-center gap-1.5 mr-4 ml-auto -mt-1 mb-1.5 min-h-9 px-3 py-1 [border:0] rounded-full [background:none] text-acI text-14 font-bold cursor-pointer can-hover:hover:bg-[color-mix(in_srgb,var(--card)_60%,transparent)] [&_svg]:[transform:rotate(-90deg)]" data-rdgon="" aria-expanded={true} onClick={doi(false)}>
              {A.uiTx('rdFold') + ' '}
              <Icon ve="next" s={14} />
            </button>
          </div>
        </div>
      </div>
      {dong}
    </>
  );
}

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
  /* cột của bài đang học rộng hơn để bé không che bài bên cạnh */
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
          <i style={{ width: Math.round((d / N) * 100) + '%' }} />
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
          const ruot = nay ? (
            <>
              <Be mood="hi" s={28} />
              <b>{s.no}</b>
            </>
          ) : null;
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

/* Bậc thang tới đầu ra: mỗi mức một bậc, đầy dần theo số bài đã học (p), bé đứng ở bậc dang, cờ ở đích. Bậc đầu là mức lúc bắt đầu */
export type Bac = { t: string; k?: string; p: number; c?: KhoaHoc };
/* Các chặng có nối liền nhau để vẽ bậc thang không: thiếu mức vào, mức ra thì thôi */
export function bacCua(G: KhoaHoc[]): Bac[] | null {
  const muc = (c: KhoaHoc) => {
    const I = A.COURSE_INFO || {},
      y = I[c.id] || {},
      g = (c.altOf && I[c.altOf]) || y;
    return { tu: g.from || '', den: y.to || '' };
  };
  if (!G.length || !G.every((c) => muc(c).tu && muc(c).den)) return null;
  return [{ t: muc(G[0]).tu, p: 100 } as Bac].concat(
    G.map((c) => ({
      t: muc(c).den,
      k: muc(c).tu + ' → ' + muc(c).den,
      p: Math.round((A.courseDoneN(c) / Math.max(1, A.courseTotalN(c))) * 100),
      c,
    })),
  );
}
export function BacThang({ L, dang, mood = 'happy', bam }: { L: Bac[]; dang: number; mood?: string; bam?: (c: KhoaHoc, e: MouseEvent) => void }) {
  return (
    <ol className={'hz-stair [list-style:none] m-0 p-0 grid grid-cols-[repeat(var(--n),minmax(0,104px))] [align-items:end] gap-2.5 min-w-[calc(var(--n)*96px)] max-759:w-full max-759:min-w-0 max-759:grid-cols-[repeat(var(--n),minmax(0,1fr))] max-759:gap-1.5 [&_li]:flex [&_li]:flex-col [&_li]:items-center max-759:[&_li]:items-stretch' + (L.length < 3 ? ' mot' : '')} style={kieu({ '--n': L.length })}>
      {L.map((x, i) => {
        const cuoi = i === L.length - 1,
          ten = x.k || x.t,
          k = ten.lastIndexOf(' → ') + 3,
          tip = x.c ? A.courseDoneTx(x.c) : '';
        const ruot = (
          <>
            <i style={kieu({ '--p': x.p + '%' })} />
            <b>
              {k > 2 ? <span className="hz-tu">{ten.slice(0, k)}</span> : null}
              {ten.slice(k > 2 ? k : 0)}
            </b>
          </>
        );
        return (
          <li key={i} style={{ '--i': i } as CSSProperties} className={(i === dang ? 'cur' : '') + (cuoi ? ' dich' : '') + (x.p >= 100 ? ' on' : '')}>
            <span className="hz-sb">
              {cuoi ? <Icon ve="flag" s={26} /> : null}
              {i === dang ? <Be mood={mood} s={120} /> : null}
            </span>
            {x.c ? (
              <a
                href={A.url.course(x.c.id)}
                data-ckgo={bam ? x.c.id : undefined}
                title={tip}
                aria-label={ten + ' · ' + tip}
                onClick={bam ? (e) => bam(x.c!, e) : undefined}
              >
                {ruot}
              </a>
            ) : (
              <span className="hz-sq">{ruot}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
