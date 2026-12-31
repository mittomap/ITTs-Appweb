import type { ReactNode } from 'react';
import { A, type DangKy } from '../nen/app';
import { Icon } from '../nen/chung';

/* Mảnh dùng chung của Đăng ký thi. Trạng thái, ngày tuần, máy chủ: A.thi ở src/js/views/examreg.js (admin dùng chung) */
export const X = (k: string, v?: Record<string, string | number>) => A.uiTx(k, v);
export const NhanTT = ({ r }: { r: DangKy }) => <span className={'tag er-t-' + A.thi.ST[r.status].tone}>{A.thi.ST[r.status].name}</span>;
/* Trung tâm dùng thông tin vào việc gì: bước 2 của biểu mẫu, cuối danh sách */
export const DongRieng = () => (
  <p className="text-13 text-mute flex gap-1.5 items-start m-0">
    <Icon ve="lock" s={13} />
    {' ' + X(A.thi.thu() ? 'erPrivTry' : A.thi.mau() ? 'erPrivDemo' : 'erPriv')}
  </p>
);
/* Dãy bước có số, bước đã qua có dấu tích */
export function DayBuoc({ cls, L, cur, ...o }: { cls: string; L: string[]; cur: number; 'aria-label'?: string; tabIndex?: number }) {
  return (
    <ol className={cls} {...o}>
      {L.map((t, i) => (
        <li key={t} className={i < cur ? 'done' : i === cur ? 'cur' : ''} aria-current={i === cur ? 'step' : undefined}>
          <i>{i < cur ? <Icon ve="check" s={12} /> : i + 1}</i>
          <span>{t}</span>
        </li>
      ))}
    </ol>
  );
}
export function TienTrinh({ r }: { r: DangKy }) {
  const { ST, MAIN } = A.thi;
  if (r.status === 'cancelled') return null;
  return (
    <DayBuoc
      cls="er-steps"
      aria-label="Tiến trình đăng ký thi"
      tabIndex={0}
      L={MAIN.map((id) => ST[id].name)}
      cur={r.status === 'fix' ? 0 : MAIN.indexOf(r.status)}
    />
  );
}
export function TenDangKy({ r }: { r: DangKy }) {
  const { dmy, want, testOf } = A.thi,
    co = r.date && ['registered', 'scored', 'agree'].includes(r.status),
    noi = (L: (string | undefined)[]) => L.filter(Boolean).join(' · ');
  return (
    <>
      <div className="eyebrow">{noi([r.exam, testOf(r)])}</div>
      <h3>{co ? noi([dmy(r.date), r.place]) : want(r, true) || r.place || ''}</h3>
      <p className="muted">{noi([co ? r.time : r.city, (r.info || {}).fullName])}</p>
    </>
  );
}
export const LoiNhan = ({ r }: { r: DangKy }) =>
  r.msg ? (
    <p className="er-msg m-0 px-3.5 py-2.5 rounded-10 bg-ambT text-14">
      <b>Trung tâm nhắn:</b>
      {' ' + r.msg}
    </p>
  ) : null;
export const Dong = ({ k, v }: { k: string; v?: ReactNode }) =>
  v ? (
    <div>
      <span>{k}</span>
      <b>{v}</b>
    </div>
  ) : null;
