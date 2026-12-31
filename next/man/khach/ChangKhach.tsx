import { useState } from 'react';
import { A, type KhoaHoc } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';
import { BieuDoChang } from './BieuDoChang';
import { K, U } from './chung';

/* Trang một chặng cho khách chưa đăng nhập (#/khoa-hoc/<mã chặng>). Khách bấm chặng ở Học phí, vào bằng link chặng, hay thoát bài mở bằng link thì tới đây.
   Không có lời mời Học thử: học thử không chen vào luồng tư vấn (docs/10, loai-hv-test.js); việc chính là Tư vấn lộ trình.
   Trước 31/12/2026 khách thấy thân trang khóa của học viên (MotKhoa.tsx) nằm dưới thanh giới thiệu, anh báo là lỗi lẫn khung.
   Luật: khách chỉ thấy trang dựng bằng khuôn của khách (docs/10 mục "Một màn một khung"). Kiểm: scripts/khung-khach-test.js */
const Muc = ({ nhan, chinh, phu }: { nhan: string; chinh: string; phu?: string }) => (
  <div className="flex flex-col gap-0.5 min-w-0">
    <small className="text-14 text-ink2">{nhan}</small>
    <b className="text-17 leading-[1.35]">{chinh}</b>
    {phu ? <small className="text-14 leading-[1.45] text-ink2">{phu}</small> : null}
  </div>
);
/* Tên các bài: lộ trình trong admin (SYLLABUS), bài đã có thì theo tên bài thật */
function tenBai(c: KhoaHoc): { no: string; ten: string }[] {
  const S = A.sessionsOf(c.id),
    L = A.SYLLABUS[c.id] || [];
  if (!L.length) return S.map((s) => ({ no: String(s.no), ten: s.title || '' }));
  return L.map((x) => {
    const s = S.find((y) => String(y.no) === String(x[0]));
    return { no: String(x[0]), ten: (s && s.title) || x[1] };
  });
}
export function ChangKhach({ c0, noi }: { c0: KhoaHoc; noi: { mo: string } }) {
  useDuLieu();
  const giu = useGiuCho(),
    [id, datId] = useState(c0.id),
    [du, datDu] = useState(false),
    c = A.findCourse(id) || c0,
    ex = c.exam,
    I = A.COURSE_INFO[c.id] || {},
    tuVan = A.goalState!.on(),
    TD = A.tocDoCua(A.gocChang(c), c.id).filter((x) => x.c),
    hpd = Math.max(+(A.goalState!.get().hpd || 0) || 1.5, A.phutItNhat(c) / 60),
    B = tenBai(c),
    hien = du || B.length <= 8 ? B : B.slice(0, 6),
    duong = A.pathOf(ex)
      .map((x) => A.findCourse(x)!)
      .filter(Boolean);
  /* thẻ "Bạn đang xem" trên biểu đồ: đúng chặng, đúng tốc độ; tốc độ không có hàng trên biểu đồ (Cấp tốc) thì ở thẻ cùng chặng của hàng đầu */
  const goc = A.gocChang(c).id,
    dau = (duong.find((x) => x.id === c.id) || duong.find((x) => A.gocChang(x).id === goc) || c).id,
    tenTd = (TD.find((x) => x.c!.id === c.id) || { ten: '' }).ten;
  const doi = (moi: string, nut: Element) => {
    noi.mo = moi;
    giu(nut, () => {
      datId(moi);
      datDu(false);
    });
    A.syncPath();
  };
  return (
    <>
      <section className="gx-paper gx-bleed gx-fhero" data-changkhach={c.id}>
        <div className="gx-in">
          <a className="inline-flex items-center gap-1.5 min-h-11 text-15 font-semibold text-ink2 no-underline" href={A.url.courses()} onClick={() => A.setGuestExam(ex)}>
            <Icon ve="back" s={16} />
            {U('ckhVe', 'Học phí {kythi}', { kythi: ex })}
          </a>
          <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] gap-4.5 [align-items:start] max-900:grid-cols-[1fr]">
            <div className="flex flex-col gap-4">
              <h1 className="gx-h1 text-[length:clamp(26px,3vw,38px)] leading-[1.15] tracking-[-.022em] m-0">
                {U('ckhH', '{kythi}, chặng {ten}', { kythi: ex, ten: A.stageRange(c) || K().chang(c.id) })}
              </h1>
              {I.who ? <p className="text-16 leading-[1.55] text-ink2 max-w-[600px] m-0">{I.who}</p> : null}
              {TD.length > 1 ? (
                <div className="flex flex-col gap-2">
                  <b className="text-15">{U('ckhTd', 'Tốc độ học')}</b>
                  <div className="sh-seg self-start max-640:self-stretch" role="radiogroup" aria-label={U('ckhTd', 'Tốc độ học')}>
                    {TD.map((x) => (
                      <button key={x.sp} type="button" role="radio" data-ckhtd={x.sp} aria-checked={x.c!.id === c.id} className="max-640:flex-1" onClick={(e) => doi(x.c!.id, e.currentTarget)}>
                        {x.ten}
                      </button>
                    ))}
                  </div>
                  <div className="flex">
                    <Html h={A.curCmp(c.id)} />
                  </div>
                </div>
              ) : null}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 max-w-[600px]">
                <Muc nhan={U('ckhBai', 'Số bài')} chinh={U('bdBai', '{n} bài', { n: c.sessions })} />
                <Muc
                  nhan={U('ckhLau', 'Thời gian')}
                  chinh={U('ckhLauV', 'Khoảng {lau}', { lau: A.lauTx(A.goalLegWeeks(c.id, hpd), 'con') })}
                  phu={U('bdHoc', 'học {gio} mỗi ngày', { gio: A.goalHm(hpd) })}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {tuVan ? (
                  <a className="btn b-r gx-solid" href="#/tu-van">
                    {U('gNavFind', 'Tư vấn lộ trình')}
                  </a>
                ) : null}
              </div>
            </div>
            {(I.can || []).length ? (
              <div className="gx-card">
                <h2 className="text-17 font-bold m-0 mb-2.5">{U('ckhCan', 'Học xong, bạn có thể')}</h2>
                <ul className="m-0 p-0 list-none flex flex-col gap-2 text-15 leading-[1.5]">
                  {I.can!.map((x) => (
                    <li key={x} className="flex gap-2 items-start [&_svg]:flex-none [&_svg]:mt-1 [&_svg]:text-grn">
                      <Icon ve="check" s={16} />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </section>
      {B.length ? (
        <section className="gx-sec" aria-labelledby="ckh-bai">
          <h2 id="ckh-bai" className="gx-h2">
            {U('ckhBaiT', '{n} bài trong chặng', { n: c.sessions })}
          </h2>
          <ol className="m-0 p-0 list-none grid grid-cols-2 gap-x-8 max-759:grid-cols-[1fr]">
            {hien.map((b) => {
              return (
                <li key={b.no} className="flex items-center gap-3 min-h-13 py-2.5 [border-bottom:1px_solid_var(--line)]">
                  <span className="flex-none w-13 text-14 text-ink2">{U('ckhBaiN', 'Bài {n}', { n: b.no })}</span>
                  <span className="flex-1 min-w-0 text-15 leading-[1.4] font-semibold">{b.ten}</span>
                </li>
              );
            })}
          </ol>
          {B.length > hien.length || du ? (
            <button type="button" className="btn b-o self-start max-640:self-stretch" data-ckhdu="" onClick={(e) => giu(e.currentTarget, () => datDu(!du))}>
              {du ? U('ckhGon', 'Thu gọn') : U('ckhDu', 'Xem đủ {n} bài', { n: B.length })}
            </button>
          ) : null}
        </section>
      ) : null}
      {duong.length > 1 ? (
        <section className="gx-sec" aria-labelledby="ckh-legs">
          <h2 id="ckh-legs" className="gx-h2">
            {U('gCcTitleMo', 'Các chặng {kythi}', { kythi: ex })}
          </h2>
          <BieuDoChang
            duong={duong}
            hop={K().changHop(ex)}
            key={A.speedOf(c)}
            mo={A.speedOf(c)}
            the={(x) => ({
              ruot: (A.COURSE_INFO[x.id] || {}).fit ? <span className="text-15 leading-[1.45] text-ink2">{U('gxFitFor', 'Hợp với: {v}', { v: A.COURSE_INFO[x.id].fit })}</span> : null,
              chan:
                x.id === dau ? (
                  <span className="text-15 font-semibold text-[color:var(--lx)]">{x.id === c.id ? U('ckhDang', 'Bạn đang xem') : U('ckhDangTd', 'Bạn đang xem, tốc độ {ten}', { ten: tenTd })}</span>
                ) : (
                  <a className="btn gx-lnut nhe" href={A.url.course(x.id)}>
                    {U('gCcMoreMo', 'Xem chi tiết chặng')}
                  </a>
                ),
            })}
          />
        </section>
      ) : null}
    </>
  );
}
dangKy('guestChang', (id = '') => {
  const ky = A.examList().find((e) => e.toLowerCase() === id),
    c0 = ky ? A.findCourse(A.pathOf(ky)[0]!) : A.findCourse(id);
  if (!c0 || (c0.altOf && !A.curReady(c0) && !A.dangSoan())) return null;
  const noi = { mo: c0.id };
  return {
    title: U('ckhH', '{kythi}, chặng {ten}', { kythi: c0.exam, ten: A.stageRange(c0) || K().chang(c0.id) }),
    edit: () => '#/soan/khoa-hoc/' + noi.mo,
    path: () => A.url.course(noi.mo),
    than: <ChangKhach key={c0.id} c0={c0} noi={noi} />,
  };
});
