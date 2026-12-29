import { useLayoutEffect } from 'react';
import { A } from '../nen/app';
import { useMay } from '../nen/may';
import { dangKy } from '../nen/man';
import { baiKhoa } from './ChuaMo';
import { CauHoi, DapAn } from './CauHoi';
import { CuoiBai } from './CuoiBai';
import { HetPhan } from './HetPhan';
import type { BuoiHoc, LamBuoi } from './kieu';
import { MayBaiHoc } from './may';
import { MucLuc } from './MucLuc';
import { DaySo, ThanhTren } from './ThanhTren';

/* Màn học một buổi. Trái: mục lục khóa, trên: tiến trình các câu của phần, giữa: một thẻ câu hỏi.
   Trạng thái (đang ở câu nào, chấm, lưu, ôn câu sai, bấm giờ, ghi âm) ở may.ts */
function BaiHoc({ M }: { M: MayBaiHoc }) {
  const khung = useMay(M);
  useLayoutEffect(() => M.sauVe());
  return (
    <div className="lesson" {...khung}>
      <ThanhTren M={M} />
      <div className="flex flex-wrap flex-1 max-860:[align-content:flex-start] max-640:[align-content:flex-start]">
        <MucLuc M={M} />
        <main className="l-main flex-[999_1_560px] flex flex-col px-[clamp(14px,calc(2.5vw_*_var(--vf,1)),32px)] pt-4 pb-10 gap-3.5 min-1024:pr-18 min-1360:px-18 max-640:px-2.5 max-640:pt-2 max-640:pb-6 max-640:gap-2" id="main">
          <div className="in">
            {M.cuoiBai ? (
              <CuoiBai M={M} />
            ) : (
              <>
                <DaySo M={M} />
                {M.PS().qi >= M.phan.pages.length ? <HetPhan M={M} /> : <CauHoi M={M} />}
                <DapAn M={M} />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
/* Buổi chưa có phần, hoặc phần chưa có hoạt động (đang soạn): trang chờ thay vì lỗi */
function DangSoan({ S, part, CID }: { S: BuoiHoc; part: number; CID: string }) {
  const trong = !S.parts.length;
  return (
    <section className="card pad stack" style={{ maxWidth: 640 }}>
      <div className="eyebrow">{'Bài ' + S.no + (trong ? '' : ' · Phần ' + (part + 1))}</div>
      <h2 style={{ margin: 0 }}>{S.title || ''}</h2>
      <p className="muted">{trong ? 'Bài này chưa có phần nào, nội dung đang được soạn.' : 'Phần này chưa có hoạt động nào, nội dung đang được soạn.'}</p>
      <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
        {S.parts.map((p, i) =>
          (p.pages || []).length && i !== part ? (
            <a key={i} className="btn btn-sm b-o" href={A.url.lesson(S.id, i)}>
              {`Phần ${i + 1}: ${p.name || ''}`}
            </a>
          ) : null,
        )}
        <a className="btn btn-sm b-r" href={'#/khoa-hoc/' + CID}>
          Về khóa học
        </a>
      </div>
    </section>
  );
}
/* part0: mở thẳng một phần từ địa chỉ; phần đang khóa sẽ lùi về phần mở gần nhất */
dangKy('lesson', (sid, part0) => {
  const S = A.findSession(sid!) as BuoiHoc | undefined,
    CID = A.courseOfSession(sid!) || A.MAIN_COURSE,
    khoa = A.findCourse(CID);
  if (!S || !khoa) return null; /* kỳ thi đang tắt trong admin: findCourse không trả khóa */
  if (!A.sessionOpen(CID, S.id)) return baiKhoa(CID, S);
  const L = A.store.lesson(S.id) as LamBuoi,
    NP = S.parts.length,
    tu = part0 == null ? null : +part0;
  if (!L.parts || Array.isArray(L.parts)) L.parts = {};
  if (L.part == null) L.part = 0;
  L.self = L.self || {};
  if (tu != null && tu >= 0) L.part = Math.min(NP, tu);
  const soan = (...them: number[]) => ['#/soan/khoa-hoc', CID, A.studioSi(CID, S), ...them].join('/');
  if (!NP || (L.part < NP && !(S.parts[L.part].pages || []).length))
    return {
      title: `Bài ${S.no} · ${S.title}`,
      crumb: ['#/khoa-hoc/' + CID, A.courseName(khoa) || 'khóa học'],
      edit: () => (NP ? soan(L.part) : soan()),
      than: <DangSoan S={S} part={L.part} CID={CID} />,
    };
  const M = new MayBaiHoc(S, tu);
  return {
    title: `Bài ${S.no} - ${S.title}`,
    /* Quyền admin: màn cuối phần thì mở Danh hiệu cuối phần (admin › Trải nghiệm học viên › Danh hiệu); còn lại mở đúng câu đang xem trong trình soạn */
    edit: () => (M.cuoiBai ? soan() : M.PS().qi >= M.phan.pages.length ? '#/danh-hieu' : soan(L.part, M.PS().qi)),
    path: () => A.url.lesson(S.id, L.part),
    full: true,
    than: <BaiHoc M={M} />,
  };
});
