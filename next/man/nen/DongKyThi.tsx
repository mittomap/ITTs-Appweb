/* Ô ngày thi, mục tiêu ở Hồ sơ và Cài đặt lộ trình, đặt trong một khối .form. Học từ hai kỳ thi thì mỗi kỳ thi một dòng, ngày thi rồi mục tiêu, thẳng cột giữa các dòng
   (anh 31/12/2026: "mỗi kỳ thi 1 dòng mới đúng"). Một kỳ thi thì hai ô xếp thẳng vào lưới của form. Số liệu: A.examRows (views/pages.js) */
import { Fragment } from 'react';
import { A, type NhapLoTrinh } from './app';

/* id: đầu mã ô (pl, f), kỳ thi đang học giữ mã gốc pl-date, pl-target. nhap: phần đang chọn chưa lưu. tuNay: chỉ nhận ngày từ hôm nay, ngày đã qua thì để trống */
export function DongKyThi({ id, attr, nhanNgay, nhanDich, nhap = {}, tuNay }: { id: string; attr: 'data-f' | 'data-pf'; nhanNgay: string; nhanDich: string; nhap?: NhapLoTrinh; tuNay?: boolean }) {
  const L = A.examRows(),
    nhieu = L.length > 1,
    ten = nhieu || A.studyExams().length > 1,
    nay = A.today();
  return (
    <>
      {L.map((r) => {
        const duoi = r.dang ? '' : '-' + r.ex.toLowerCase(),
          kNgay = `examDate:${r.ex}` as const,
          kDich = `target:${r.ex}` as const,
          ngay = nhap[kNgay] ?? (tuNay && r.ngay <= nay ? '' : r.ngay);
        const o = (
          <>
            <div className="field min-w-0">
              <label htmlFor={`${id}-date${duoi}`}>{ten ? `Ngày thi ${r.ex}` : nhanNgay}</label>
              <input key={r.ngay} id={`${id}-date${duoi}`} type="date" {...{ [attr]: kNgay }} min={tuNay ? nay : undefined} defaultValue={ngay} />
              {nhap.goi && nhap[kNgay] ? <small className="muted">{A.uiTx('plFromAsk')}</small> : null}
            </div>
            <div className="field min-w-0">
              <label htmlFor={`${id}-target${duoi}`}>{ten ? `Mục tiêu ${r.ex}` : nhanDich}</label>
              <select key={r.goal} id={`${id}-target${duoi}`} {...{ [attr]: kDich }} defaultValue={nhap[kDich] || r.goal}>
                {r.goal || nhap[kDich] ? null : <option value="">{A.uiTx('goalNone')}</option>}
                {r.opts.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </div>
          </>
        );
        return nhieu ? (
          <div key={r.ex} data-ky={r.ex} className="col-span-full grid grid-cols-2 gap-4 max-480:grid-cols-[minmax(0,4fr)_minmax(0,3fr)] max-480:gap-2.5">
            {o}
          </div>
        ) : (
          <Fragment key={r.ex}>{o}</Fragment>
        );
      })}
    </>
  );
}
