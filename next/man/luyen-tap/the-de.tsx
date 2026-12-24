import type { ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';

/* Mảnh chung của hai danh sách đề: Luyện tập, Thi thử */
/* Thẻ đề (anh 22/12/2026: "thiết kế thiếu cân đối quá"; docs/10 mục 9). Hàng 1: biểu tượng, loại đề, bên phải chỉ có trạng thái (đang làm, điểm cao nhất);
   tiêu đề; mô tả; một dòng số liệu; một nút. khoa: đề chưa mở với người này, bấm cả thẻ thì tới đường mua khóa của kỳ thi */
export function TheDe({
  id,
  ky,
  khoa,
  cls,
  tour,
  hinh,
  loai,
  dang,
  tt,
  ten,
  ta,
  so,
  xem,
  chan,
}: {
  id: string;
  ky: string;
  khoa: boolean;
  cls?: string;
  tour?: string;
  hinh: ReactNode;
  loai: string;
  dang: boolean;
  tt: string;
  ten: string;
  ta?: string;
  so: (string | false | null | undefined)[];
  xem?: string; /* link xem lại bài đã nộp */
  chan: ReactNode;
}) {
  return (
    <article
      className={['test-card', cls, khoa && 'g-locked'].filter(Boolean).join(' ')}
      data-tour-at={tour}
      {...(khoa ? { 'data-testbuy': ky, role: 'button', tabIndex: 0 } : {})}
    >
      <div className="tc-top">
        {hinh}
        <span className="tc-kind">{loai}</span>
        <Html h={A.nguonDe ? A.nguonDe(id) : ''} />
        {tt ? <span className={'tc-st ' + (dang ? 'on' : 'ok')}>{tt}</span> : null}
      </div>
      <h3 title={ten}>{ten}</h3>
      {ta ? <p title={ta}>{ta}</p> : null}
      <div className="tc-facts">
        {so.filter(Boolean).map((x, i) => (
          <span key={i}>{x}</span>
        ))}
        {xem ? (
          <a className="tc-see" href={xem}>
            {A.uiTx('tcView')}
          </a>
        ) : null}
      </div>
      {khoa ? <Html h={A.guestLockLine(0, ky)} /> : <div className="tc-acts">{chan}</div>}
    </article>
  );
}
/* Một nhóm đề theo đầu ra. Chưa có khóa còn hạn của kỳ thi: đề mở, thêm 2 đề khóa, còn lại gộp thành dòng "+N" (A.guestTrim) */
export function NhomDe<T extends { id: string }>({
  loai,
  ky,
  ten,
  phu,
  ds,
  hien,
  the,
  them,
}: {
  loai: 'p' | 'm';
  ky: string;
  ten: string;
  phu: string;
  ds: T[];
  hien?: number; /* chỉ hiện chừng này đề, còn lại có nút Xem đủ */
  the: (x: T) => ReactNode;
  them?: ReactNode;
}) {
  const g = A.guestTrim(ds, (x) => A.guestCan(loai, x.id) || A.testDone(loai, x.id)),
    khach = g.show !== ds,
    L = khach || hien == null ? g.show : ds.slice(0, hien);
  return (
    <section className="stack" style={{ '--n': Math.max(1, Math.min(ds.length, 3)) } as object}>
      <div className="sec-h">
        <h2>{ten}</h2>
        <span className="muted" style={{ fontSize: 14 }}>
          {phu && ds.length === 1 ? phu.replace(/ · $/, '') : phu + ds.length + ' đề'}
        </span>
      </div>
      {L.length ? <div className="grid g-auto">{L.map(the)}</div> : null}
      {khach ? <Html h={A.guestMore(g.more, '', '', ky, !L.length)} /> : null}
      {khach ? null : them}
    </section>
  );
}
/* Hàng chọn kỳ thi: chỉ hiện khi học viên có từ hai kỳ thi */
export const ChonKyThi = ({
  ds,
  ky,
  de,
  yen,
  chon,
}: {
  ds: string[];
  ky: string;
  de: { id: string }[];
  yen?: boolean; /* trang đứng yên khi bấm (anh dặn 16/12/2026) */
  chon: (e: string, nut: Element) => void;
}) =>
  ds.length > 1 ? (
    <div className="filters" role="group" aria-label="Chọn kỳ thi" data-nosnap={yen ? '' : undefined}>
      {ds.map((e) => (
        <button key={e} data-ex={e} aria-pressed={ky === e} onClick={(x) => chon(e, x.currentTarget)}>
          {e + ' '}
          <small>{de.filter((t) => A.examOf(t) === e).length}</small>
        </button>
      ))}
    </div>
  ) : null;
/* Nút vào Sổ câu sai của Luyện tập (p), Thi thử (m), lọc sẵn theo kỳ thi đang xem */
export function NutSoSai({ loai, ky, tour }: { loai: 'p' | 'm'; ky: string; tour?: string }) {
  if (!A.wbook || (A.auth && A.auth.guest)) return null;
  A.wbook.exam(loai, ky);
  const n = A.wbook.count(loai, '', ky);
  return (
    <a className="btn btn-sm b-o ws-link" data-tour-at={tour} href={loai === 'p' ? A.url.practiceWrong() : A.url.mockWrong()}>
      <Icon ve="redo" s={15} />
      {' ' + A.uiTx(loai === 'p' ? 'wbBtnP' : 'wbBtnM')}
      {n ? (
        <>
          {' '}
          <i>{n}</i>
        </>
      ) : null}
    </a>
  );
}
/* Điểm cao nhất của một đề, chưa làm thì -1 */
export const diemCao = (id: string, thi?: boolean) =>
  A.store
    .get()
    .tests.filter((x) => x.id === id && x.score10 != null && (!thi || x.skill === 'mock'))
    .reduce((m, x) => Math.max(m, x.score10!), -1);
