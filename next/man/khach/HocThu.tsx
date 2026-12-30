import { useMemo, useState } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, veLai } from '../nen/man';
import { K, LuoiChang, OChang, SanKhau, ThanhKyThi, U, canhKy, chonKy } from './chung';
import { XemAppMau } from './TrangKhach';

/* Học thử (#/hoc-thu): đầu trang là clip app thật của kỳ thi đang xem và lối vào Bài 1 (anh 22/12/2026 chê thẻ làm thử một câu là "nhảm nhí"; docs/10 mục 49),
   rồi Bài 1 từng chặng, đề luyện, thi thử, module */
const HET = 'itts-gx-mall';
/* Ảnh chụp app thật (assets/gioi-thieu/). Đổi ảnh: admin › Chữ trên app, khóa gxImg_<tên> = đường dẫn ảnh */
function O({ anh, ten, phu, href }: { anh: string; ten: string; phu: string; href: string }) {
  return (
    <a className="gx-ti flex flex-col gap-1 text-ink no-underline max-759:grid max-759:grid-cols-[1fr] max-759:px-4 max-759:py-3.5 max-759:rounded-16 max-759:bg-soft2 [&_small]:text-mute [&_small]:text-14" href={href}>
      <div className="gx-thb [--thB:#EFEAE5] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0">
        <div className="gx-dev ph">
          <img src={U('gxImg_' + anh.replace(/-/g, '_'), `assets/gioi-thieu/${anh}.webp`)} alt="" loading="lazy" decoding="async" />
        </div>
      </div>
      <b>{ten}</b>
      <small>{phu}</small>
    </a>
  );
}
function HocThu() {
  useDuLieu();
  useMemo(() => K().traCu(), []);
  const [het, datHet] = useState(() => {
    try {
      return sessionStorage.getItem(HET) === '1';
    } catch (e) {
      return false;
    }
  });
  const tuVan = A.goalState!.on(); /* admin tắt Trang chọn lộ trình thì không mời tư vấn */
  const XS = A.tuVan!.kyThi(),
    ex = chonKy(XS),
    duong = A.pathOf(ex)
      .map((id) => A.findCourse(A.startThay(id) || id)) /* chặng gốc chưa có bài thì thử ở tốc độ đã có bài */
      .filter((c) => !!c && A.courseHasLessons(c))
      .map((c) => c!),
    hop = K().changHop(ex),
    L1 = K().baiDau(hop.length ? hop : duong.map((c) => c.id)),
    TC = A.tryCount(ex),
    lo = ex.toLowerCase(),
    /* đề Tổng hợp làm thử của kỳ thi này */
    mix = A.PRACTICE.find((t) => t && t.skill === 'mixed' && A.guestCan('p', t.id) && A.testExam('p', t.id) === ex),
    MD = A.modBan();
  const module = A.gModsSection(
    het ? MD : MD.slice(0, 3),
    U('gModsTry', 'Thử ngay module luyện thêm'),
    U('gxModsS', 'Bạn làm thử ngay trong thẻ, chưa cần tài khoản.'),
  );
  return (
    <>
      <section className="gx-paper gx-bleed gx-thero">
        <div className="gx-in grid grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] gap-[clamp(24px,4vw,56px)] max-900:grid-cols-[1fr] [align-items:start]">
          <div className="flex flex-col gap-2.5">
            <div className="gx-eb">{U('gxTryEb', 'Học thử miễn phí, chưa cần tài khoản')}</div>
            <h1 className="gx-h1 text-[length:clamp(28px,3.6vw,46px)] leading-[1.1] tracking-[-.022em] mx-0 mt-1 mb-3.5">{U('gxTryH', 'Thử app như một học viên thật')}</h1>
            <p className="text-[length:clamp(15.5px,1.3vw,17.5px)] leading-[1.55] text-ink2 max-w-[600px] m-0">{U('gxTryS', 'Học thử Bài 1 từng chặng, làm đề luyện, thi thử. Chưa cần tài khoản.')}</p>
            {XS.length > 1 ? (
              <div className="gx-fex flex flex-wrap items-center gap-y-2 gap-x-3.5 mb-4 pb-3.5 [border-bottom:1px_solid_var(--line)] gx-fex0">
                <b>{U('gExamQ', 'Bạn thi gì?')}</b>
                <ThanhKyThi
                  XS={XS}
                  ex={ex}
                  bam={(e, nut) => {
                    A.setGuestExam(e);
                    veLai(nut);
                  }}
                />
              </div>
            ) : null}
            <div className="gx-oacts gx-tacts items-start mt-2">
              {L1 ? (
                <a className="btn b-r gx-solid gx-do" href={A.url.lesson(L1.s.id)}>
                  {U('gxTrial', 'Học thử Bài 1 chặng {ten}', { ten: K().chang(L1.c.id) }) + ' '}
                  <Icon ve="next" s={16} />
                </a>
              ) : null}
              {tuVan ? (
                <a className="btn b-link" href="#/tu-van">
                  {U('gxTryFind', 'Tư vấn lộ trình')}
                </a>
              ) : null}
            </div>
          </div>
          <div className="gx-ostage flex flex-col min-w-0 max-900:static gap-2.5">
            <SanKhau c={ex === 'VSTEP' ? 'thi-thu-diem' : canhKy(ex)} co={80} />
          </div>
        </div>
      </section>
      {A.tryCan() ? (
        <section className="gx-sec" aria-labelledby="gt-thu-h">
          <XemAppMau id="gt-thu-h" muiTen />
        </section>
      ) : null}
      {duong.length ? (
        <section className="gx-sec" aria-labelledby="gt-ses-h">
          <div className="gx-sech flex items-end justify-between gap-4 flex-wrap">
            <h2 id="gt-ses-h" className="gx-h2">
              {U('gtSesT', 'Bài 1 của từng chặng')}
            </h2>
          </div>
          {hop.length || !tuVan ? null : (
            <p className="muted">
              {U('gtWhich', 'Chưa biết nên bắt đầu từ chặng nào?') + ' '}
              <a className="inline-block" href="#/tu-van">{U('gtWhichA', 'Trả lời vài câu để biết')}</a>
            </p>
          )}
          <LuoiChang duong={duong}>
            {duong.map((c, i) => {
              const s = A.sessionsOf(c.id)[0],
                xong = A.sessionStats(s).done;
              return (
                <OChang
                  key={c.id}
                  c={c}
                  i={i}
                  hop={hop.includes(c.id)}
                  href={A.url.lesson(s.id)}
                  nho={
                    <>
                      <span className="text-15 leading-[1.45] text-ink2">{U('gtSes1', 'Bài 1: {ten}', { ten: s.title || '' })}</span>
                      <small>{U('gtSesN', 'Cả chặng {n} bài', { n: c.sessions })}</small>
                    </>
                  }
                  chan={
                    <>
                      <span className="btn gx-lnut">
                        <Icon ve="play" s={14} />
                        {' ' + (xong ? U('gtSesAgain', 'Học lại') : U('gtSesGo', 'Học ngay'))}
                      </span>
                      {xong ? (
                        <span className="flex items-center gap-1 text-14 font-semibold text-[color:var(--ld)]">
                          <Icon ve="check" s={14} />
                          {U('gtSesDone', 'Đã học thử Bài 1')}
                        </span>
                      ) : null}
                    </>
                  }
                />
              );
            })}
          </LuoiChang>
        </section>
      ) : null}
      <section className="gx-sec" aria-labelledby="gt-ts-h">
        <h2 id="gt-ts-h" className="gx-h2">
          {U('gtTestT', 'Đề luyện và thi thử')}
        </h2>
        <div className="gx-tis">
          {mix ? (
            <O
              anh={'tong-hop' + (ex === 'VSTEP' ? '' : '-' + lo)}
              ten={U('gxMixT', 'Đề Tổng hợp')}
              phu={U('gxMixV', 'Nhiều dạng bài trong một đề, chấm ngay')}
              href={'#/luyen-tap/tong-hop/' + mix.id}
            />
          ) : null}
          {TC.p ? (
            <O
              anh={'luyen-tap-' + lo}
              ten={U('gtS2', 'Luyện tập')}
              phu={U('gxPracV', '{n} đề luyện {kythi}, chấm ngay từng câu', { n: TC.p, kythi: ex })}
              href={A.url.kho(ex)}
            />
          ) : null}
          {TC.m ? (
            <O
              anh={'thi-thu-' + lo}
              ten={U('gtS3', 'Thi thử')}
              phu={U('gxMockV', '{n} đề thi thử {kythi}, có giờ như thi thật', { n: TC.m, kythi: ex })}
              href={A.url.khoThi(ex)}
            />
          ) : null}
          <O anh="so-cau-sai" ten={U('gxS4', 'Sổ câu sai')} phu={U('gxS4v', 'App lưu lại câu sai để bạn ôn')} href={A.url.kho(ex)} />
        </div>
      </section>
      <div className="gx-mods flex flex-col gap-3 items-start [&>section]:self-stretch">
        <Html h={module} />
        {!het && MD.length > 3 ? (
          <button
            type="button"
            className="btn b-o gx-more"
            data-gxmall=""
            onClick={(e) => {
              try {
                sessionStorage.setItem(HET, '1');
              } catch (x) {
                /* trình duyệt chặn lưu: thôi */
              }
              const nut = e.currentTarget;
              datHet(true);
              veLai(nut);
            }}
          >
            {U('gxModsMore', 'Xem thêm {n} module', { n: MD.length - 3 })}
          </button>
        ) : null}
      </div>
      {tuVan ? (
        <section className="bg-[color:var(--gxP)] text-ink [&_figcaption]:text-ink2 gx-bleed">
          <div className="gx-in flex items-center justify-between gap-5 flex-wrap">
            <div>
              <h2 className="gx-h2">{U('gtHubFindT', 'Muốn biết mình cần học gì?')}</h2>
              <p className="text-[length:clamp(15.5px,1.3vw,17.5px)] leading-[1.55] text-ink2 max-w-[600px] m-0">{U('gtHubFindS', 'Bạn trả lời vài câu, app gợi ý lộ trình và học phí.')}</p>
            </div>
            <a className="btn b-r gx-solid" href="#/tu-van">
              {U('gtHubFind', 'Tư vấn lộ trình') + ' '}
              <Icon ve="next" s={16} />
            </a>
          </div>
        </section>
      ) : null}
    </>
  );
}
dangKy('tryHub', () => ({ title: U('gxTryTitle', 'Học thử'), edit: () => '#/chu-giao-dien', than: <HocThu /> }));
