import type { ReactNode } from 'react';
import { A, chu } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dien } from '../tu-van/chung';
import type { Don, Dong, DonXong, MucGio } from './kieu';

export const T18 = { fontSize: 18 };
export const T14 = { fontSize: 14 };
export const gach = (n: number) => <s className="co-was">{A.money(n)}</s>;

/* Câu hoàn học phí kèm link chính sách, ở mọi đường mua */
export function HoanTien() {
  const h = A.hoanTx();
  return h ? (
    <p className="sh-note">
      <Html h={h} />
    </p>
  ) : null;
}

/* Một dòng khóa trong giỏ (o = 'cart') hay trong đơn nhiều khóa (o = 'co'): tên, hạn, chọn gói, bỏ */
export function DongKhoa({
  m,
  o,
  ds,
  doi,
  bo,
}: {
  m: MucGio;
  o: 'cart' | 'co';
  ds: MucGio[];
  doi: (goi: string, nut: Element) => void;
  bo: (nut: Element) => void;
}) {
  const k = A.findCourse(m.cid)!,
    own = A.account().items.find((x) => x.cid === k.id),
    L = A.mua.dong(k.id, m.plan),
    goi = (id: string) => A.planOf(id, k.exam),
    /* Khóa cùng kỳ thi với một Trọn bộ trong cùng đơn: đã nằm trong Trọn bộ, không tính tiền riêng */
    trongBo = !A.isBundle(goi(m.plan)) && ds.some((x) => x !== m && A.isBundle(goi(x.plan)) && (A.findCourse(x.cid) || { exam: '' }).exam === k.exam);
  return (
    <div className="grid gap-3 items-center px-3.5 py-3 border-[1.5px] border-line rounded-14 grid-cols-[minmax(170px,1fr)_230px_auto_44px] max-640:grid-cols-[minmax(0,1fr)_auto]">
      <a className="co-it-n flex items-center gap-3 no-underline text-ink min-w-0 max-640:[grid-column:1] max-640:[grid-row:1] [&_span]:flex [&_span]:flex-col [&_span]:min-w-0 [&_small]:text-13 [&_small]:text-mute [&>svg]:flex-none" href={A.url.course(k.id)}>
        <Html h={A.levelBadge(k)} />
        <span>
          <b>{A.courseName(k)}</b>
          <small>
            {own && own.left > 0
              ? (own.wait ? 'Gia hạn · hạn ' : 'Gia hạn · đang có đến ') + A.endTx(own)
              : own
                ? 'Đã hết hạn ' + A.fmtDate(own.end!) + ' · mua lại'
                : k.targetName + ' · ' + k.sessions + ' bài học'}
          </small>
        </span>
      </a>
      <div className="field max-640:[grid-column:1] max-640:[grid-row:2] [&_select]:h-10.5 [&_select]:text-14 [&_select]:px-2.5 [&_select]:py-0 max-640:[&_select]:w-full">
        <label htmlFor={`${o}-p-${k.id}`} className="vh">{`Gói cho ${A.courseName(k)}`}</label>
        <select id={`${o}-p-${k.id}`} {...{ [`data-${o}plan`]: k.id }} value={m.plan} onChange={(e) => doi(e.currentTarget.value, e.currentTarget)}>
          {A.mua.goi(k).map((p) => (
            <option key={p.id} value={p.id}>
              {`${own && own.bundle ? 'Gia hạn Trọn bộ ' + p.months + ' tháng' : A.planName(p, k.exam)} · ${A.money(p.price)}`}
            </option>
          ))}
        </select>
      </div>
      <b className="co-it-pr whitespace-nowrap max-640:[grid-column:2] max-640:[grid-row:2] max-640:[justify-self:end]">
        {trongBo ? (
          <small className="co-intb">{chu('inBundle', 'Đã gồm trong Trọn bộ')}</small>
        ) : (
          <>
            {L && L.full ? gach(L.full) : null}
            {A.money((L && L.price) || 0)}
          </>
        )}
      </b>
      <button
        className="ib max-640:[grid-column:2] max-640:[grid-row:1] max-640:[justify-self:end]"
        {...{ [`data-${o}rm`]: k.id }}
        aria-label={`Bỏ ${A.courseName(k)}`}
        title={`Bỏ khỏi ${o === 'co' ? 'đơn' : 'giỏ'}`}
        onClick={(e) => bo(e.currentTarget)}
      >
        <Icon ve="x" s={18} />
      </button>
    </div>
  );
}

/* Dòng nhỏ dưới tổng tiền nói vì sao giá giảm (giống popup đăng ký trên website): Early bird đếm ngược theo giây, mã giới thiệu giảm bao nhiêu */
export function ViSao({ O, cls }: { O: Don; cls?: string }) {
  const E = O.lines.some((x) => x.early) ? A.early(O.lockAt) : null,
    CP = O.lines.find((x) => x.camp),
    ra: ReactNode[] = [];
  /* Đơn đã chốt giá mà Early bird vừa hết giờ: không đếm ngược nữa (đồng hồ hết giờ sẽ vẽ lại trang liên tục), ghi giá được giữ */
  if (E && E.end <= Date.now()) ra.push(chu('whyLocked', '{label} · giá đã giữ cho đơn này').replace('{label}', E.label));
  else if (E) {
    const [truoc, sau = ''] = chu('whyEarly', '{label} · còn {con}').replace('{label}', E.label).split('{con}');
    ra.push(
      <span style={{ display: 'contents' }}>
        {truoc}
        <b data-upcd={E.end}>{A.upLeft(E.end)}</b>
        {sau}
      </span>,
    );
  }
  if (CP) ra.push(CP.camp!.name + ' · ' + A.campTo(CP.camp!));
  if (O.promo)
    ra.push(
      !O.promoOff && CP
        ? A.uiTx('whyPromoCamp', { ma: O.promo.code })
        : O.promoOff
          ? dien(chu('whyPromo', 'Mã {ma} · giảm {tien}'), {
              ma: O.promo.code,
              tien: A.money(O.promoOff),
            })
          : dien(chu('whyPromoNone', 'Mã {ma} · mã không giảm thêm'), {
              ma: O.promo.code,
            }),
    );
  if (!ra.length) return null;
  return (
    <small className={'co-why [&_b]:[font-variant-numeric:tabular-nums] [&_b]:[font-size:inherit]! [&_b]:font-extrabold [&_b]:whitespace-normal' + (cls ? ' ' + cls : '')} role="note">
      {ra.map((x, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i ? <br /> : null}
          {x}
        </span>
      ))}
    </small>
  );
}

export function DongTien({ ten, phu, x }: { ten?: string; phu?: string; x: Dong }) {
  return (
    <div className="co-line flex justify-between gap-3 text-14 [&>div]:flex [&>div]:flex-col [&>div]:min-w-0">
      <div>
        <b>{ten}</b>
        <small>{phu}</small>
      </div>
      <span>
        {x.full ? gach(x.full) : null}
        {A.money(x.price)}
      </span>
    </div>
  );
}
/* Các dòng giảm giá: nhiều module, mã giới thiệu */
export function DongGiam({ O, ma }: { O: Don | DonXong; ma: string }) {
  return (
    <>
      {O.modOff ? (
        <div>
          <span>{O.modOffLabel || 'Giảm khi mua nhiều module'}</span>
          <span>{'−' + A.money(O.modOff)}</span>
        </div>
      ) : null}
      {ma ? (
        <div className="text-grnI font-semibold">
          <span>{'Mã ' + ma}</span>
          <span>{'−' + A.money(O.promoOff)}</span>
        </div>
      ) : null}
    </>
  );
}
