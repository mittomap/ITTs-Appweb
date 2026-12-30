import { useEffect, useLayoutEffect, useState, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { A, chu } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, veLai } from '../nen/man';
import { ChonGoi } from './ChonGoi';
import { DongGiam, DongTien, T14, T18, ViSao } from './chung';
import type { Don, Lam, MayDon, OMua } from './kieu';
import { LienHe } from './LienHe';

/* Trang thanh toán (#/thanh-toan[/<mã khóa>]): một màn chọn gói, người mua, mã giới thiệu, cách thanh toán, một nút; rồi màn chuyển khoản; xong thì sang biên nhận.
   Đơn đang chọn, tính tiền, gửi đơn, ghi đơn: src/js/views/checkout.js (A.mua.don) */
export type Bam = (viec: () => Lam, nut?: Element | null) => void;

function NguoiMua({ M, bam }: { M: MayDon; bam: Bam }) {
  const B = M.S.buyer,
    o = (k: OMua, nhan: string, p: InputHTMLAttributes<HTMLInputElement>) => (
      <div className={'field' + (M.errs[k] ? ' er-bad' : '')}>
        <label htmlFor={'co-' + k}>{nhan}</label>
        <input id={'co-' + k} data-buyer={k} defaultValue={B[k] || ''} {...p} onChange={(e) => M.nguoiMua(k, e.currentTarget.value)} />
        {M.errs[k] ? <small className="er-err">{M.errs[k]}</small> : null}
      </div>
    );
  return (
    <section className="stack gap-2.5">
      <div>
        <h2 style={T18}>Người mua</h2>
        {M.S.editBuyer ? (
          <p className="muted" style={T14}>
            Trung tâm dùng thông tin này để nhận ra đơn và liên hệ khi cần.
          </p>
        ) : null}
      </div>
      {M.S.editBuyer ? (
        <>
          <div className="form">
            {o('name', 'Họ và tên', { autoComplete: 'name', maxLength: 60 })}
            {o('phone', 'Số điện thoại', {
              type: 'tel',
              inputMode: 'tel',
              maxLength: 11,
              autoComplete: 'tel',
            })}
            {o('email', 'Email (không bắt buộc)', {
              type: 'email',
              autoComplete: 'email',
              maxLength: 80,
            })}
          </div>
          {A.auth && A.auth.guest ? null : (
            <p className="text-13 text-mute flex gap-1.5 items-start m-0">
              <Icon ve="user" s={13} /> Khi bạn sửa ở đây, thông tin trong Hồ sơ cũng đổi theo.
            </p>
          )}
        </>
      ) : (
        <div className="co-acct flex items-center gap-3.5 px-4 py-3.5 border-[1.5px] border-line rounded-14 bg-soft2 max-600:p-3 max-600:gap-2.5 [&_span]:text-mute [&_span]:[word-break:break-word]">
          <span className="avatar w-18 h-18 rounded-[50%] bg-acT text-acI grid place-items-center text-28 font-bold flex-none" aria-hidden="true">
            {B.name.trim().split(/\s+/).pop()!.charAt(0).toUpperCase()}
          </span>
          <div>
            <small>Mua bằng tài khoản</small>
            <b>{B.name}</b>
            <span>{[B.phone, B.email].filter(Boolean).join(' · ')}</span>
          </div>
          <button className="btn btn-sm b-o" data-editbuyer="" onClick={(e) => bam(() => M.suaNguoiMua(), e.currentTarget)}>
            <Icon ve="pen" s={16} /> Sửa
          </button>
        </div>
      )}
    </section>
  );
}

function OMa({ M, D, bam }: { M: MayDon; D: Don; bam: Bam }) {
  const ve = useDuLieu();
  return (
    <section className="co-code flex flex-col gap-1.5 [&_label]:text-14 [&_label]:font-semibold [&_label]:text-ink2">
      <label htmlFor="co-promo">{chu('coCode', 'Mã giới thiệu hoặc mã kích hoạt')}</label>
      <div className="row" style={{ gap: 8, flexWrap: 'nowrap' }}>
        <input
          id="co-promo"
          data-co="promoIn"
          value={M.promoIn}
          placeholder="Nhập mã nếu có"
          autoComplete="off"
          autoCapitalize="characters"
          maxLength={30}
          onChange={(e) => {
            M.promoIn = e.currentTarget.value;
            ve();
          }}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return;
            e.preventDefault();
            (e.currentTarget.nextElementSibling as HTMLElement).click();
          }}
        />
        <button
          className="btn btn-sm b-o"
          data-promo=""
          onClick={(e) => {
            const nut = e.currentTarget;
            bam(() => M.datMa(nut), nut);
          }}
        >
          {D.promo ? 'Đổi mã' : 'Áp dụng'}
        </button>
      </div>
      {M.promoMsg ? (
        <small className={D.promo && !M.promoBad ? 'text-grnI text-13' : 'er-err'} role={M.promoBad ? 'alert' : undefined}>
          {M.promoMsg}
        </small>
      ) : null}
      {D.promo ? (
        <button className="btn b-link" data-promo-x="" onClick={(e) => bam(() => M.boMa(), e.currentTarget)}>
          Bỏ mã
        </button>
      ) : null}
    </section>
  );
}

function CachTra({ M, D, bam }: { M: MayDon; D: Don; bam: Bam }) {
  const P = A.mua.cachTra(),
    n = P.length;
  if (M.askPay(D) || !D.lines.length) return null;
  if (D.total <= 0)
    return D.promo ? null : (
      <div className="mup-ok">
        <Icon ve="check" s={16} />
        <span>
          Đơn của bạn là <b>0đ</b>, không cần thanh toán.
        </span>
      </div>
    );
  return (
    <section className="stack gap-2.5">
      <div>
        <h2 style={T18}>Thanh toán bằng</h2>
      </div>
      <div className="co-paygrid grid gap-2 grid-cols-[repeat(var(--n,2),minmax(0,1fr))] max-900:grid-cols-[repeat(2,minmax(0,1fr))]" style={kieu({ '--n': n <= 3 ? n : n === 4 ? 2 : 3 })} role="radiogroup" aria-label="Phương thức thanh toán">
        {P.map((p) => (
          <label key={p.id} className={'sh-opt co-pm p-2.5 gap-2 min-h-13 relative [&:focus-within]:[outline:2px_solid_var(--red)] [&:focus-within]:[outline-offset:2px] [&_input]:absolute [&_input]:opacity-0 [&_input]:pointer-events-none' + (M.S.pay === p.id ? ' on' : '')}>
            <input type="radio" name="co-pay" value={p.id} checked={M.S.pay === p.id} onChange={(e) => bam(() => M.cachTra(p.id), e.currentTarget)} />
            <span className="co-pic w-9 h-9 flex-none rounded-10 grid place-items-center bg-soft text-ink2" aria-hidden="true">
              <Icon ve={p.ic} s={18} />
            </span>
            <span className="sh-tx">
              <b>{p.short}</b>
            </span>
          </label>
        ))}
      </div>
      <p className="sh-note">{(P.find((p) => p.id === M.S.pay) || P[0]).sub}</p>
    </section>
  );
}

const Luu = ({ ic, children, ...p }: { ic: string; children: ReactNode } & HTMLAttributes<HTMLDivElement>) => (
  <div className="exp-note warn" {...p}>
    <span className="exp-ic" aria-hidden="true">
      <Icon ve={ic} s={20} />
    </span>
    <p>{children}</p>
  </div>
);
function DongChep({ ten, chep, children }: { ten: string; chep?: string; children: ReactNode }) {
  return (
    <div className="co-kv-r grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 px-0 py-2 [border-bottom:1px_solid_var(--line)] text-14">
      <span>{ten}</span>
      <b>{children}</b>
      {chep ? (
        <button
          className="btn btn-sm b-o"
          data-copy={chep}
          aria-label={'Chép ' + ten}
          onClick={() =>
            (navigator.clipboard ? navigator.clipboard.writeText(chep) : Promise.reject()).then(
              () => A.toast('Đã chép ' + chep),
              () => A.toast(chep),
            )
          }
        >
          <Icon ve="copy" s={14} /> Chép
        </button>
      ) : null}
    </div>
  );
}

/* Đã báo chuyển khoản: việc đã xong phía học viên, nói ngay đầu trang */
function DaBao({ M }: { M: MayDon }) {
  const d = new Date(+M.S.said! || Date.now()),
    p = (n: number) => String(n).padStart(2, '0');
  return (
    <>
      <div className="mup-ok co-wait items-start font-medium [&>svg]:flex-none [&>svg]:mt-0.25" role="status">
        <Icon ve="check" s={20} />
        <span>
          <b>
            {A.uiTx('ordSaidAt', {
              gio: p(d.getHours()) + ':' + p(d.getMinutes()),
              ngay: p(d.getDate()) + '/' + p(d.getMonth() + 1),
            })}
          </b>{' '}
          {A.uiTx('coSaid') + ' ' + A.ordWhen()}
        </span>
      </div>
      {A.zaloNo() ? (
        <p style={{ margin: 0 }}>
          <button type="button" className="btn btn-sm b-o" data-ordzalo={M.S.oid}>
            <Icon ve="zalo" s={16} /> {chu('ordWaitZalo', 'Nhắn Zalo kèm mã đơn')}
          </button>
        </p>
      ) : null}
    </>
  );
}

function ChuyenTien({ M, D }: { M: MayDon; D: Don }) {
  const S = M.S,
    P = A.mua.cachTra().find((p) => p.id === S.pay) || A.mua.cachTra()[0],
    ma = A.mua.noiDung(S.oid),
    BK = A.payInfo(),
    due = M.due(D),
    thieu = M.needMore(D),
    tel = A.contact().hotline;
  if (M.isOff()) {
    const w = M.don();
    return (
      <Luu ic="clock" role="alert">
        {A.uiTx(+(w.got || 0) > 0 || +(w.back || 0) > 0 ? 'ordOffK' : 'ordOff', { ma: S.oid }) + A.ordOffMore(w)}
      </Luu>
    );
  }
  return (
    <section className="stack">
      <div>
        <h2 style={T18}>{P.name}</h2>
        <p className="muted" style={T14}>
          {S.pay === 'bank' ? (
            <>
              <span className="max-759:hidden">
                Bạn mở app ngân hàng và chọn Quét QR. Số tiền và nội dung chuyển khoản đã được điền sẵn. Bạn giữ nguyên nội dung để trung tâm nhận ra đơn nhé.
              </span>
              <span className="hidden max-759:inline">{A.uiTx('coHowM')}</span>
            </>
          ) : S.pay === 'vnpay' ? (
            'Khi có cổng thật, bạn được chuyển sang trang VNPay để quét QR hoặc nhập thẻ. App không bao giờ hỏi số thẻ.'
          ) : (
            `Mở ứng dụng ${P.name.replace('Ví ', '')}, chọn Quét mã và xác nhận thanh toán.`
          )}
        </p>
      </div>
      {due < D.total && thieu ? (
        <Luu ic="clock" role="status">
          {A.uiTx('ordLackS', { co: A.money(M.got()), tien: A.money(due) })}
        </Luu>
      ) : null}
      {S.said && !thieu ? <DaBao M={M} /> : null}
      <div className="co-pay flex gap-5 items-start flex-wrap max-600:justify-center max-759:flex-col">
        <figure className="co-qr m-0 flex flex-col items-center gap-1.5 p-3 border border-line rounded-14 bg-white [&_figcaption]:text-12 [&_figcaption]:text-[#646B79] [&>img]:max-w-55">
          <img src={A.mua.qr(due, ma)} width={220} height={220} alt={`Mã QR chuyển khoản ${A.money(due)}, nội dung ${ma}`} />
          <figcaption>Quét bằng app ngân hàng bất kỳ</figcaption>
          <button type="button" className="btn btn-sm b-o mt-0.5" data-qrsave={A.mua.qr(due, ma)} data-qrname={`QR-${S.oid}.png`}>
            <Icon ve="image" s={14} /> {chu('coQrSave', 'Lưu ảnh QR')}
          </button>
        </figure>
        <div className="co-kv flex-1 min-w-60 flex flex-col max-600:min-w-full">
          <DongChep ten={due < D.total ? A.uiTx('ordLackK') : 'Số tiền'} chep={String(due)}>
            {A.money(due)}
          </DongChep>
          {S.pay !== 'bank' ? null : String(BK.accountNo || '').trim() ? (
            <>
              <DongChep ten="Ngân hàng">{BK.bankName || ''}</DongChep>
              <DongChep ten="Số tài khoản" chep={String(BK.accountNo).replace(/\s+/g, '')}>
                {BK.accountNo}
              </DongChep>
              <DongChep ten="Chủ tài khoản">{BK.accountName || ''}</DongChep>
            </>
          ) : (
            <p className="sh-note">
              {'Trung tâm đang cập nhật số tài khoản nhận tiền.' + (tel ? ' Gọi hotline ' : '')}
              {tel ? (
                <>
                  <a href={'tel:' + tel.replace(/[^\d+]/g, '')}>{tel}</a> để được hướng dẫn chuyển khoản.
                </>
              ) : null}
            </p>
          )}
          <DongChep ten={S.pay === 'bank' ? 'Nội dung chuyển khoản' : 'Mã đơn'} chep={ma}>
            {ma}
          </DongChep>
        </div>
      </div>
      {!S.said ? (
        <div className="mup-ok co-wait">
          <span className="co-spin" aria-hidden="true" />
          <span>{A.uiTx('coWait') + ' ' + A.ordWhen()}</span>
        </div>
      ) : null}
    </section>
  );
}

/* Đồng ý điều khoản trước khi gửi đơn; không đánh dấu sẵn */
const DongY = ({ M, bam }: { M: MayDon; bam: Bam }) => (
  <div className={'co-agree' + (M.errs.agree ? ' er-bad' : '')}>
    <label className="er-chk">
      <input type="checkbox" data-co="agree" checked={!!M.S.dongY} onChange={(e) => bam(() => M.dongY(e.target.checked), null)} />
      <span>
        <Html h={A.csTx(A.uiTx('coAgree'))} />
      </span>
    </label>
    {M.errs.agree ? (
      <p className="er-err" role="alert">
        {M.errs.agree}
      </p>
    ) : null}
  </div>
);

const TomTat = ({ D }: { D: Don }) => (
  <aside className="card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static max-900:hidden" aria-label="Tóm tắt đơn hàng">
    <h2 style={T18}>Đơn hàng</h2>
    {D.lines.length ? (
      <div className="flex flex-col gap-2.5">
        {D.lines.map((x, i) => (
          <DongTien
            key={i}
            ten={x.name}
            phu={(x.sub || '') + (x.end ? ` · ${x.wait ? 'hạn' : x.renew || x.ext || x.extD ? 'hạn mới' : 'học tới'} ${A.endTx(x)}` : '')}
            x={x}
          />
        ))}
      </div>
    ) : (
      <p className="muted" style={T14}>
        Chưa chọn gói nào. <a href="#/chon-lo-trinh">Chọn lộ trình</a>
      </p>
    )}
    <div className="co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14">
      <DongGiam O={D} ma={D.promo && D.promoOff ? D.promo.code + (D.promo.name ? ' · ' + D.promo.name : '') : ''} />
      <div className="co-sumrow">
        <span>Tổng thanh toán</span>
        <b>{A.money(D.total)}</b>
      </div>
      <ViSao O={D} />
    </div>
  </aside>
);

/* Chữ trên nút chính ở thanh đáy; phần số tiền ẩn được khi màn hẹp */
function chuNut(M: MayDon, D: Don): [string, string?] {
  const S = M.S,
    tach = (t: string): [string, string?] => {
      const m = t.match(/^(.*)( [\d.]+đ)$/);
      return m ? [m[1], m[2]] : [t];
    };
  if (S.step === 0)
    return tach(
      A.auth && A.auth.guest
        ? chu('coLoginBtn', 'Tiếp tục thanh toán')
        : M.askPay(D)
          ? chu('coAskBtn', 'Nhắn tư vấn viên để đặt mua')
          : D.total > 0
            ? `Thanh toán ${A.money(D.total)}`
            : D.lines.length
              ? 'Xác nhận đơn 0đ'
              : 'Thanh toán',
    );
  if (M.isOff()) return tach(chu('ordOffBtn', 'Đặt đơn mới'));
  if (!S.said) return tach(chu('coPaidBtn', 'Tôi đã chuyển khoản'));
  return tach(M.needMore(D) ? A.uiTx('ordMoreBtn', { tien: A.money(M.due(D)) }) : chu('coHomeBtn', 'Về Trang chủ'));
}

function ThanhToan({ M }: { M: MayDon }) {
  const ve = useDuLieu(),
    S = M.S;
  if (S.step === 1) S.step = 0;
  const D = A.orderCalc(S),
    due = A.money(M.due(D)),
    trong = M.trong(D),
    nut = chuNut(M, D),
    KT = [...new Set(D.lines.map((l) => (A.findCourse(l.cid) || { exam: '' }).exam).filter(Boolean))],
    bam: Bam = (viec, b) => {
      if (viec() === true) veLai(b || null);
    };
  useEffect(() => {
    document.body.classList.add('co-page');
    /* Khách bấm "Đăng nhập và thanh toán", tạo tài khoản xong trang tải lại đúng đơn: đi tiếp luôn tới bước thanh toán, không bắt bấm lần nữa (hiệu lực 15 phút) */
    let go = 0,
      t = 0;
    const khach = !!(A.auth && A.auth.guest);
    try {
      go = +(sessionStorage.getItem('itts-co-go') || 0);
      if (go && !khach) sessionStorage.removeItem('itts-co-go');
    } catch {
      /* bỏ qua */
    }
    if (go && Date.now() - go < 9e5 && M.S.step === 0 && !khach)
      t = window.setTimeout(() => {
        const n = document.querySelector<HTMLButtonElement>('.co-bar [data-nav="1"]');
        if (n && !n.disabled) n.click();
      }, 350);
    return () => {
      clearTimeout(t);
      document.body.classList.remove('co-page');
    };
  }, [M]);
  useLayoutEffect(() => {
    M.hien = due;
    if (!trong && M.tuXong()) ve();
  });
  if (trong)
    return (
      <div className="card empty">
        <Html h={A.cam('think', 88)} />
        <h2>Chưa có gì để thanh toán</h2>
        <p className="muted">Bạn chọn lộ trình theo mục tiêu, hoặc bấm Mua thêm để chọn Mentor và Module.</p>
        <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
          <a className="btn b-r" href={A.url.courses()}>
            Xem khóa học
          </a>
          <button className="btn b-o" data-renew="">
            Mua thêm
          </button>
        </div>
      </div>
    );
  return (
    <>
      <Html h={A.afiNote ? A.afiPickNote!(KT) + A.afiNote(KT) : ''} />
      <Html h={A.earlyBanner(true)} />
      <div className="co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]">
        <section className="card pad stack co-main gap-5">
          {S.step === 0 ? (
            <>
              {/* đã có đơn đang chờ: nói trước khi trả thêm lần nữa */}
              <Html h={A.ordSaid && A.ordSaid() && A.ordCard ? A.ordCard() : ''} />
              <ChonGoi M={M} D={D} bam={bam} />
              <NguoiMua M={M} bam={bam} />
              <OMa M={M} D={D} bam={bam} />
              <CachTra M={M} D={D} bam={bam} />
            </>
          ) : (
            <>
              {A.muaOn() ? <button className="btn b-link co-back self-start inline-flex items-center gap-1.5 p-0" data-nav="-1" disabled={M.busy} onClick={(e) => bam(() => M.lui(), e.currentTarget)}>
                <Icon ve="back" s={16} /> Đổi phương thức hoặc sửa đơn
              </button> : null}
              <ChuyenTien M={M} D={D} />
            </>
          )}
          {S.step === 0 && D.lines.length && !M.askPay(D) ? <DongY M={M} bam={bam} /> : null}
          <div className="co-bar">
            <div className="co-bar-t flex flex-col min-w-0 flex-[1_1_auto] max-600:flex-none [&_small]:text-12 [&_small]:text-mute [&_b]:text-20 [&_b]:font-extrabold [&_b]:whitespace-nowrap">
              <small>{S.step === 0 ? 'Tổng' : M.due(D) < D.total ? A.uiTx('ordLackK') : 'Số tiền'}</small>
              <b>{due}</b>
              <ViSao O={D} cls="co-why-bar" />
            </div>
            <button
              className="btn b-r"
              data-nav="1"
              disabled={M.busy || !D.lines.length}
              onClick={(e) => {
                const b = e.currentTarget;
                bam(() => M.tien(b), b);
              }}
            >
              {nut[0]}
              {nut[1] ? <span className="max-600:hidden">{nut[1]}</span> : null}
            </button>
          </div>
        </section>
        <TomTat D={D} />
      </div>
    </>
  );
}

dangKy('checkout', (cid) => {
  const M = A.mua.don(cid);
  if (!M) return null;
  const c = M.c;
  if (M.lienHe()) return { title: A.uiTx('tvBtn'), edit: () => '#/thanh-toan', crumb: [A.url.courses(), A.shopName()], path: () => A.url.checkout(cid), than: <LienHe gio={M.S} D={M.daChon ? A.orderCalc(M.S) : null} /> };
  return {
    title: M.mode === 'renew' ? 'Gia hạn khóa học' : 'Thanh toán',
    edit: () => (M.S.step >= 2 ? '#/thanh-toan' : '#/goi-app'),
    crumb: c
      ? A.isBundle(A.planOf((M.S.items[0] || { plan: '' }).plan, c.exam))
        ? [A.url.courses(), A.shopName()]
        : [A.url.course(c.id), A.courseName(c)]
      : M.S.fromCart
        ? [A.url.cart(), 'Giỏ hàng']
        : [A.url.courses(), A.shopName()],
    path: () => A.url.checkout(cid),
    than: <ThanhToan M={M} />,
  };
});
