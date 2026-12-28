import { useEffect, useLayoutEffect, useState, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { A, chu } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, veLai } from '../nen/man';
import { ChonGoi } from './ChonGoi';
import { DongGiam, DongTien, T14, T18, ViSao } from './chung';
import type { Don, Lam, MayDon, OMua } from './kieu';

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
    <section className="stack co-sec">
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
            <p className="er-priv">
              <Icon ve="user" s={13} /> Khi bạn sửa ở đây, thông tin trong Hồ sơ cũng đổi theo.
            </p>
          )}
        </>
      ) : (
        <div className="co-acct">
          <span className="avatar" aria-hidden="true">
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
    <section className="co-code">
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
        <small className={D.promo && !M.promoBad ? 'co-ok' : 'er-err'} role={M.promoBad ? 'alert' : undefined}>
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
    <section className="stack co-sec">
      <div>
        <h2 style={T18}>Thanh toán bằng</h2>
      </div>
      <div className="co-paygrid" style={kieu({ '--n': n <= 3 ? n : n === 4 ? 2 : 3 })} role="radiogroup" aria-label="Phương thức thanh toán">
        {P.map((p) => (
          <label key={p.id} className={'sh-opt co-pm' + (M.S.pay === p.id ? ' on' : '')}>
            <input type="radio" name="co-pay" value={p.id} checked={M.S.pay === p.id} onChange={(e) => bam(() => M.cachTra(p.id), e.currentTarget)} />
            <span className="co-pic" aria-hidden="true">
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

/* QR minh họa (không quét được): khung 3 ô định vị và chấm giả theo mã đơn */
function QrGia({ hat }: { hat: string }) {
  let h = 2166136261;
  for (const ch of hat) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  const N = 25,
    ke = () => {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      return (h >>> 0) / 4294967296;
    },
    goc = (x: number, y: number) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9),
    cham: ReactNode[] = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!goc(x, y) && ke() < 0.47) cham.push(<rect key={y * N + x} x={x} y={y} width={1} height={1} />);
  return (
    <svg className="co-qr-svg" viewBox={`-1 -1 ${N + 2} ${N + 2}`} role="img" aria-label="Mã QR minh họa, không quét được">
      <rect x={-1} y={-1} width={N + 2} height={N + 2} fill="#fff" />
      <g fill="currentColor">
        {cham}
        {[
          [0, 0],
          [N - 7, 0],
          [0, N - 7],
        ].map(([x, y]) => [
          <rect key={`v${x}-${y}`} x={x + 0.5} y={y + 0.5} width={6} height={6} fill="none" stroke="currentColor" />,
          <rect key={`o${x}-${y}`} x={x + 2} y={y + 2} width={3} height={3} />,
        ])}
      </g>
    </svg>
  );
}
/* Đếm ngược giờ giữ đơn (chỉ ở thanh toán mô phỏng); hết giờ thì về bước chọn gói, giá tính lại */
function DemGiu({ M }: { M: MayDon }) {
  const [con, dat] = useState(M.holdLeft);
  useEffect(() => {
    const t = setInterval(() => {
      const s = M.holdLeft();
      dat(s);
      if (s > 0 || M.busy) return;
      clearInterval(t);
      const loi = M.hetGiu();
      scrollTo(0, 0);
      A.rerenderView();
      A.toast(loi);
    }, 1000);
    return () => clearInterval(t);
  }, [M]);
  return <b id="co-left">{A.fmt(con)}</b>;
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
    <div className="co-kv-r">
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
      <div className="mup-ok co-wait co-said" role="status">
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
    that = !!S.tok,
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
              <span className="co-how-d">
                Bạn mở app ngân hàng và chọn Quét QR. Số tiền và nội dung chuyển khoản đã được điền sẵn. Bạn giữ nguyên nội dung để trung tâm nhận ra đơn nhé.
              </span>
              <span className="co-how-m">{A.uiTx('coHowM')}</span>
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
      {that && S.said && !thieu ? <DaBao M={M} /> : null}
      <div className="co-pay">
        <figure className="co-qr">
          {that ? (
            <img src={A.mua.qr(due, ma)} width={220} height={220} alt={`Mã QR chuyển khoản ${A.money(due)}, nội dung ${ma}`} />
          ) : (
            <QrGia hat={S.oid + S.pay + D.total} />
          )}
          <figcaption>{that ? 'Quét bằng app ngân hàng bất kỳ' : 'QR minh họa · không quét được'}</figcaption>
          {that ? (
            <button type="button" className="btn btn-sm b-o co-qrsave" data-qrsave={A.mua.qr(due, ma)} data-qrname={`QR-${S.oid}.png`}>
              <Icon ve="image" s={14} /> {chu('coQrSave', 'Lưu ảnh QR')}
            </button>
          ) : null}
        </figure>
        <div className="co-kv">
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
          {that ? null : (
            <p className="co-hold">
              <Icon ve="clock" s={14} /> Đơn được giữ trong <DemGiu M={M} />
            </p>
          )}
        </div>
      </div>
      {that && !S.said ? (
        <div className="mup-ok co-wait">
          <span className="co-spin" aria-hidden="true" />
          <span>{A.uiTx('coWait') + ' ' + A.ordWhen()}</span>
        </div>
      ) : !that && M.busy ? (
        <div className="mup-ok co-busy">
          <span className="co-spin" aria-hidden="true" />
          <span>Đang xác nhận thanh toán…</span>
        </div>
      ) : null}
      {that ? null : (
        <p className="sh-note">
          Ở bản thật, bạn chuyển khoản qua QR và đơn tự hoàn tất khi trung tâm xác nhận đã nhận tiền. Ở bản demo, bạn bấm nút bên dưới để giả lập đã nhận tiền.
        </p>
      )}
    </section>
  );
}

const TomTat = ({ D }: { D: Don }) => (
  <aside className="card pad stack co-sum co-sum-co" aria-label="Tóm tắt đơn hàng">
    <h2 style={T18}>Đơn hàng</h2>
    {D.lines.length ? (
      <div className="co-lines">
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
    <div className="co-tot">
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
  if (!S.tok) return ['Tôi đã thanh toán', ' (mô phỏng)'];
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
      {S.tok || M.livePay() || (A.selling && A.selling()) ? null : (
        <div className="exp-note warn co-demo">
          <span className="exp-ic" aria-hidden="true">
            <Icon ve="shield" s={20} />
          </span>
          <p>
            <b>Thanh toán mô phỏng.</b>{' '}
            <span className="co-demo-l">
              {`Đây là bản demo nên không trừ tiền thật và không cần nhập thẻ. Bạn bấm xác nhận là gói mở ngay ${
                A.auth && A.auth.user() && !A.auth.sample
                  ? 'trong tài khoản này'
                  : A.auth && A.auth.guest
                    ? 'sau khi bạn tạo tài khoản'
                    : 'trong tài khoản demo trên máy này'
              }.`}
            </span>
            <span className="co-demo-s">Bản demo, không trừ tiền thật.</span>
          </p>
        </div>
      )}
      <Html h={A.afiNote ? A.afiPickNote!(KT) + A.afiNote(KT) : ''} />
      {M.errs.hold ? (
        <Luu ic="clock" role="alert">
          {M.errs.hold}
        </Luu>
      ) : null}
      <Html h={A.earlyBanner(true)} />
      <div className="co-grid">
        <section className="card pad stack co-main">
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
              <button className="btn b-link co-back" data-nav="-1" disabled={M.busy} onClick={(e) => bam(() => M.lui(), e.currentTarget)}>
                <Icon ve="back" s={16} /> Đổi phương thức hoặc sửa đơn
              </button>
              <ChuyenTien M={M} D={D} />
            </>
          )}
          <div className="co-bar">
            <div className="co-bar-t">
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
              {nut[1] ? <span className="co-bar-amt">{nut[1]}</span> : null}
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
