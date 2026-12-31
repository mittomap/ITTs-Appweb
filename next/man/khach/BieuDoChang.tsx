import { Fragment, useState, type ReactNode } from 'react';
import { A, type KhoaHoc } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { mauChang } from '../nen/mau-chang';
import { G } from '../tu-van/chung';
import { K, U } from './chung';

/* Biểu đồ chặng ở Học thử (Lộ trình học) và Học phí (Các chặng), theo mẫu anh gửi 30/12/2026.
   Máy tính: mỗi tốc độ một hàng thẻ mũi tên nối nhau, trục mốc trình độ nằm giữa, thời gian của hàng trên ghi trên trục, của hàng dưới ghi dưới trục.
   Từ 1000px trở xuống: chọn tốc độ rồi xem các chặng xếp dọc, mũi tên chỉ xuống, thời gian ghi trong thẻ. */
type Diem = [number, number, number, number]; /* x%, xpx, y%, ypx */
type Goc = { c: Diem; a: [number, number]; b: [number, number] };
/* Dáng thẻ: hình mũi tên góc bo. dau: thẻ đầu (mép vào phẳng); cuoi: thẻ cuối (mép ra phẳng). doc: xoay cho thẻ xếp dọc */
function hinh(dau: boolean, cuoi: boolean, doc: boolean) {
  const D = doc ? 16 : 24,
    R = 16,
    V = 52 /* thẻ xếp dọc: mũi rộng 2 lần V ở giữa mép, thẻ rộng mấy cũng ra hình mũi */,
    r = 7,
    k = doc ? 0 : 0.24 /* độ xiên cạnh mũi, tính theo thẻ cỡ thường */,
    s = doc ? D / V : k,
    /* một mép có mũi: từ góc trên xuống góc dưới. x: vị trí vai, mũi nhô thêm D */
    mui = (x: number, px: number): Goc[] => [
      ...(doc ? [{ c: [x, px, 50, -V], a: [0, -r], b: [s * r, r] } as Goc] : []),
      { c: [x, px + D, 50, 0], a: [-s * r, -r], b: [-s * r, r] },
      ...(doc ? [{ c: [x, px, 50, V], a: [s * r, -r], b: [0, r] } as Goc] : []),
    ],
    nguoc = (L: Goc[]) => L.reverse().map(({ c, a, b }) => ({ c, a: b, b: a })),
    goc: Goc[] = [
      { c: [0, 0, 0, 0], a: [dau ? 0 : k * R, R], b: [R, 0] },
      { c: [100, cuoi ? 0 : -D, 0, 0], a: [-R, 0], b: [cuoi ? 0 : k * R, R] },
      ...(cuoi ? [] : mui(100, -D)),
      { c: [100, cuoi ? 0 : -D, 100, 0], a: [cuoi ? 0 : k * R, -R], b: [-R, 0] },
      { c: [0, 0, 100, 0], a: [R, 0], b: [dau ? 0 : k * R, -R] },
      ...(dau ? [] : nguoc(mui(0, 0))),
    ];
  const so = (n: number) => +n.toFixed(2),
    P = goc.flatMap(({ c, a, b }) =>
      [0, 0.25, 0.5, 0.75, 1].map((t) => {
        const x = `calc(${c[0]}% + ${so(c[1] + (1 - t) * (1 - t) * a[0] + t * t * b[0])}px)`,
          y = `calc(${c[2]}% + ${so(c[3] + (1 - t) * (1 - t) * a[1] + t * t * b[1])}px)`;
        return doc ? y + ' ' + x : x + ' ' + y;
      }),
    );
  return `polygon(${P.join(',')})`;
}
/* Mũi chỉ hướng ở góc thẻ */
const Huong = () => (
  <svg className="ml-auto flex-none max-1099:hidden" width="44" height="18" viewBox="0 0 44 18" fill="none" stroke="var(--ld)" strokeWidth="4" aria-hidden="true">
    {[0.25, 0.5, 0.8].map((o, i) => (
      <path key={o} opacity={o} d={`M${4 + i * 13} 2l7 7-7 7`} />
    ))}
  </svg>
);
const gon = (h: number) => A.goalHm(h).replace(/(giờ \d+) phút$/, '$1');
const nua = (n: number) => String(Math.round(n * 2) / 2).replace('.', ',');

export type TheChang = { ruot: ReactNode; chan: ReactNode; href?: string };
/* mo: tốc độ mở sẵn trên điện thoại */
export function BieuDoChang({ duong, hop, the, mo = '' }: { duong: KhoaHoc[]; hop: string[]; the: (c: KhoaHoc) => TheChang; mo?: string }) {
  const goc = (c: KhoaHoc) => c.altOf || c.id,
    hpd = +(A.goalState!.get().hpd || 0) || 1.5,
    chang = duong.map(goc).filter((id, i, L) => L.indexOf(id) === i),
    ten = (sp: string) => ((G().paceOptions || []).find((x) => x[0] === sp) || [sp, sp])[1] as string,
    /* chặng chỉ có một chương trình (TOEIC) thì không nói tới tốc độ */
    nhieu = duong.some((c) => A.COURSES.some((x) => x.altOf === goc(c))),
    hang = (nhieu ? duong.map((c) => A.speedOf(c)).filter((s, i, L) => L.indexOf(s) === i) : ['']).map((sp) => {
      const L = nhieu ? duong.filter((c) => A.speedOf(c) === sp) : duong,
        bai = L.reduce((t, c) => t + (+c.sessions || 0), 0),
        gioHoc = L.reduce((t, c) => t + (+(c.hours || 0) || 0), 0);
      return { sp, ten: sp ? ten(sp) : '', L, bai, moi: gioHoc && bai ? gioHoc / bai : 0, gio: Math.max(hpd, L[0] ? A.phutItNhat(L[0]) / 60 : 0) };
    }),
    trong = hang.find((h) => h.L.some((c) => hop.includes(c.id))),
    [chon, datChon] = useState(mo),
    dang = hang.some((h) => h.sp === chon) ? chon : (trong || hang[0]!).sp,
    lau = (h: (typeof hang)[number], c: KhoaHoc) => A.lauTx(A.goalLegWeeks(c.id, h.gio), 'con'),
    cot = kieu({ gridTemplateColumns: `repeat(${chang.length},minmax(0,1fr))` }),
    moc = chang.map((id) => {
      const c = A.findCourse(id) || duong.find((x) => goc(x) === id)!;
      return (A.stageRange(c) || K().chang(c.id)).split('→').map((s) => s.trim());
    }),
    cungGio = hang.every((h) => h.gio === hang[0]!.gio),
    /* tổng thời gian cộng theo tuần rồi mới đổi ra tháng, không cộng các số đã làm tròn */
    tong = (h: (typeof hang)[number]) =>
      [
        U('bdTong', 'cả {n} chặng khoảng {lau}', { n: h.L.length, lau: A.lauTx(h.L.reduce((t, c) => t + A.goalLegWeeks(c.id, h.gio), 0), 'con') }),
        h.moi ? U('bdMoi', 'mỗi bài khoảng {n} giờ', { n: nua(h.moi) }) : '',
        cungGio ? '' : U('bdHoc', 'học {gio} mỗi ngày', { gio: gon(h.gio) }),
      ].filter(Boolean).join(', ');
  if (!hang[0] || !chang.length) return null;
  const Moc = ({ i, chu }: { i: number; chu: string }) => (
    <span
      className="flex-none min-w-11 h-9 px-2 grid place-items-center rounded-10 text-16 font-bold bg-[color:var(--ln)] text-[color:var(--lx)]"
      style={kieu({ '--ln': mauChang(i).nhan, '--lx': mauChang(i).chu })}
    >
      {chu}
    </span>
  );
  const truc = (
    <div className="grid gap-x-2.5 py-3 max-1000:hidden" style={cot} data-bdc-truc="">
      {chang.map((id, i) => {
        const L = hang.map((h) => ({ h, c: h.L.find((c) => goc(c) === id) })).filter((x) => x.c),
          dong = (X: typeof L) => X.map(({ h, c }) => (h.ten ? U('bdLau', '{ten}: {lau}', { ten: h.ten, lau: lau(h, c!) }) : lau(h, c!))).join(' · ');
        return (
          <div key={id} className="flex items-center gap-2.5 min-w-0">
            <Moc i={i} chu={moc[i]![0] || ''} />
            <span className="flex-1 min-w-0 flex flex-col items-center gap-1 text-14 leading-[1.4] text-ink2 text-center" style={kieu({ '--ld': mauChang(i).nut[0] })}>
              {hang.length > 1 ? <span>{dong(L.slice(0, 1))}&#8203;</span> : null}
              <span className="relative self-stretch h-0.5 rounded-full bg-[color:var(--ld)] opacity-45" aria-hidden="true">
                <i className="absolute right-0 top-1/2 w-2 h-2 -mt-1 [border-top:2px_solid_var(--ld)] [border-right:2px_solid_var(--ld)] rotate-45" />
              </span>
              {hang.length > 1 ? <span>{dong(L.slice(1))}&#8203;</span> : <span className="order-first">{dong(L)}</span>}
            </span>
            {i === chang.length - 1 ? <Moc i={i} chu={moc[i]![1] || ''} /> : null}
          </div>
        );
      })}
    </div>
  );
  return (
    <div className="flex flex-col gap-4 min-1001:gap-0" data-bdc="">
      {hang.length > 1 ? (
        <div className="sh-seg self-stretch min-1001:hidden" role="radiogroup" aria-label={U('bdChon', 'Chọn tốc độ học')}>
          {hang.map((h) => (
            <button key={h.sp} type="button" role="radio" data-bdsp={h.sp} aria-checked={h.sp === dang} className="flex-1" onClick={() => datChon(h.sp)}>
              {h.ten}
            </button>
          ))}
        </div>
      ) : null}
      {hang.map((h, hi) => (
        <Fragment key={h.sp}>
          <div className={h.sp === dang ? '' : 'max-1000:hidden'} data-bdhang={h.sp}>
            {h.ten ? (
              <div className="flex items-baseline justify-between gap-x-4 gap-y-0.5 flex-wrap mb-2.5">
                <h3 className="m-0 text-18 font-bold max-1000:sr-only">{U('gfLegSp', 'Tốc độ {ten}', { ten: h.ten })}</h3>
                <span className="text-15 text-ink2">
                  <b className="text-18 text-ink">{U('bdBai', '{n} bài', { n: h.bai })}</b>
                  {', ' + tong(h)}
                </span>
              </div>
            ) : null}
            <div className="grid gap-x-2.5 gap-y-2 max-1000:grid-cols-[minmax(0,1fr)]! gx-bd" style={cot}>
              {h.L.map((c, vt) => {
                const i = chang.indexOf(goc(c)),
                  M = mauChang(i),
                  { ruot, chan, href } = the(c),
                  dau = vt === 0,
                  cuoi = vt === h.L.length - 1,
                  lop =
                    'relative isolate flex flex-col gap-1.5 p-5 text-ink no-underline before:absolute before:-z-1 before:inset-0 before:bg-[color:var(--lv)] before:[clip-path:var(--hd)] min-1001:before:[clip-path:var(--hn)] ' +
                    /* lớp nền thụt vào 1px, chừa lớp dưới thành viền mảnh */
                    'after:absolute after:-z-1 after:inset-px after:bg-[color:var(--lt)] after:[clip-path:var(--hd)] min-1001:after:[clip-path:var(--hn)] ' +
                    (dau ? '' : 'max-1000:pt-8 min-1001:pl-11 ') +
                    (cuoi ? '' : 'max-1000:before:-bottom-4 max-1000:after:bottom-[-15px] min-1001:before:-right-6 min-1001:after:right-[-23px] '),
                  mau = kieu({ '--lt': M.nen[hi ? 1 : 0], '--ld': M.nut[hi ? 1 : 0], '--ln': M.nhan, '--lv': M.vien, '--lx': M.chu, '--hd': hinh(dau, cuoi, true), '--hn': hinh(dau, cuoi, false) }),
                  trongThe = (
                    <>
                      <span className={'flex flex-wrap items-center gap-1.5' + (hop.includes(c.id) ? '' : ' max-1000:hidden') + (h.ten || hop.includes(c.id) ? '' : ' hidden')}>
                        {h.ten ? <span className="gx-lnh max-1000:hidden">{U('gfLegSp', 'Tốc độ {ten}', { ten: h.ten })}</span> : null}
                        {hop.includes(c.id) ? (
                          <span className="gx-lnh dam">
                            <Icon ve="check" s={13} />
                            {U('gtFit', 'Trong lộ trình')}
                          </span>
                        ) : null}
                      </span>
                      <span className="flex items-center gap-2">
                        <b className="text-22 leading-[1.25] font-bold text-[color:var(--lx)]">{U('gfLeg', 'Chặng {ten}', { ten: A.stageRange(c) || K().chang(c.id) })}</b>
                        {chang.length < 4 ? <Huong /> : null}
                      </span>
                      <small className="text-14 leading-[1.45] text-ink2">
                        {U('gtSesN', 'Cả chặng {n} bài', { n: c.sessions })}
                        <span className="min-1001:hidden">{U('bdKhoang', ', khoảng {lau}', { lau: lau(h, c) })}</span>
                      </small>
                      {ruot}
                      <span className="mt-auto pt-2.5 flex items-center gap-x-3 gap-y-2 flex-wrap">{chan}</span>
                    </>
                  );
                return href ? (
                  <a key={c.id} className={'gx-lc ' + lop} style={mau} href={href}>
                    {trongThe}
                  </a>
                ) : (
                  <div key={c.id} className={'gx-lc ' + lop} style={mau}>
                    {trongThe}
                  </div>
                );
              })}
            </div>
          </div>
          {hi === 0 ? truc : null}
        </Fragment>
      ))}
      <p className="m-0 min-1001:mt-3 text-14 text-ink2">
        {[cungGio ? U('bdGio', 'Thời gian tính khi bạn học {gio} mỗi ngày.', { gio: gon(hang[0]!.gio) }) : '', hang.some((h) => h.moi) ? U('bdGom', 'Số giờ mỗi bài gồm cả phần luyện tập.') : ''].filter(Boolean).join(' ')}
      </p>
    </div>
  );
}
