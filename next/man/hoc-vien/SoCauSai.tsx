import { useLayoutEffect, useState } from 'react';
import { A } from '../nen/app';
import { DauTrang, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho, useNghe } from '../nen/man';

/* Sổ câu sai của một kỳ thi: lọc theo bài, kỹ năng, trạng thái. Cách ghi câu sai, thẻ một câu, nút Làm lại, Đã hiểu ở src/js/views/mistakes.js
   (ngăn Sổ tay trong màn học dùng chung danh sách này) */
type Loc = Record<'ses' | 'sk' | 'st', string>;
const doc = (): Loc => ({ ses: 'all', sk: 'all', st: 'open', ...JSON.parse(sessionStorage.getItem('itts-mk') || '{}') });

function SoCauSai({ cid }: { cid: string }) {
  useDuLieu();
  const M = A.mistakes,
    giu = useGiuCho(),
    [luu, datLuu] = useState(doc),
    SS = A.sessionsOf(cid).filter((S) => M.items(S).length),
    f = luu.ses !== 'all' && !SS.some((S) => S.id === luu.ses) ? { ...luu, ses: 'all' } : luu,
    list = (f.ses === 'all' ? SS : SS.filter((S) => S.id === f.ses)).flatMap((S) => M.items(S)),
    open = M.sum(list.filter((x) => x.st === 'open')),
    mot = f.ses !== 'all' ? A.findSession(f.ses) : undefined,
    dau = SS.find((S) => M.count(S)),
    ky = (A.findCourse(cid) || { exam: '' }).exam,
    h = M.listHTML(list, f, 'all');
  useNghe('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-mkf]');
    if (!b) return;
    const [, k, v] = b.dataset.mkf!.match(/^(\w+):(.*)$/s)!,
      moi = { ...f, ...(k === 'sk' ? {} : { sk: 'all' }), [k]: v };
    sessionStorage.setItem('itts-mk', JSON.stringify(moi));
    giu(b, () => datLuu(moi));
  });
  /* Danh sách đổi: chỉ câu đầu mở sẵn */
  useLayoutEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>('#view .ws-list details').forEach((d) => (d.open = d.matches('.ws-card:first-child')));
  }, [h]);
  const nut = !open ? null : mot ? (
    <button className="btn b-r" data-mk={`all:${mot.id}`}>
      <Icon ve="redo" s={16} />
      {` Sửa câu sai Bài ${mot.no} `}
      <i className="ws-badge">{open}</i>
    </button>
  ) : dau ? (
    <button className="btn b-r" data-mk={`all:${dau.id}`}>
      <Icon ve="redo" s={16} />
      {' ' + A.uiTx('wsRedo', { n: M.count(dau), b: dau.no })}
    </button>
  ) : null;
  return (
    <div className="stack ws-page">
      {/* Thẻ đầu trang có vì nút Sửa câu sai; hết câu cần sửa thì bỏ thẻ (docs/10 mục 7) */}
      {nut ? (
        <DauTrang
          tour="ws-head"
          tren={A.courseName(A.findCourse(cid))}
          ten="Sổ câu sai"
          phu="Đây là những câu bạn đã làm sai trong các bài học, kèm đáp án và giải thích. Khi bạn làm lại đúng, câu đó sẽ chuyển sang Đã xong."
          ben={nut}
        />
      ) : null}
      <Html h={A.wrongTabs('l', cid)} />
      {SS.length > 1 ? (
        <div className="ws-f">
          {[['all', 'Mọi bài học'], ...SS.map((S) => [S.id, 'Bài ' + S.no])].map(([k, t]) => (
            <button key={k} className="ws-chip" data-mkf={`ses:${k}`} aria-pressed={f.ses === k}>
              {t}
            </button>
          ))}
        </div>
      ) : null}
      <div className="card pad">
        <Html h={h} />
      </div>
      {open >= 3 ? <Html h={A.k1ThuO('cau-sai', ky)} /> : null}
    </div>
  );
}
dangKy('mistakes', (cid0) => {
  const cid = cid0 || A.MAIN_COURSE;
  if (!A.findCourse(cid)) return null; /* mã khóa sai, hoặc kỳ thi đang ẩn */
  return {
    title: 'Sổ câu sai',
    crumb: ['#/khoa-hoc/' + cid, A.courseName(A.findCourse(cid))],
    edit: () => '#/khung-gio-mentor' /* chữ nút Hỏi Mentor câu này và hộp hỏi */,
    path: () => A.url.mistakes(cid),
    than: <SoCauSai cid={cid} />,
  };
});
