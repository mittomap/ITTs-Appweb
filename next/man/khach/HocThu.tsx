import { useMemo, useState } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, veLai } from '../nen/man';
import { K, SanKhau, ThanhKyThi, U, canhKy, chonKy } from './chung';
import { BieuDoChang } from './BieuDoChang';

/* Học thử (#/hoc-thu): đầu trang là clip app thật của kỳ thi đang xem, nút vào app với vai học viên mẫu (thay tài khoản demo, anh 31/12/2026) và lối vào Bài 1 (anh 22/12/2026 chê thẻ làm thử một câu là "nhảm nhí"; docs/10 mục 49),
   rồi Lộ trình học (Bài 1 từng chặng), đề luyện, thi thử, module */
const HET = 'itts-gx-mall';
/* Ảnh chụp app thật (assets/gioi-thieu/). Đổi ảnh: admin › Chữ trên app, khóa gxImg_<tên> = đường dẫn ảnh */
function O({ anh, ten, phu, href }: { anh: string; ten: string; phu: string; href: string }) {
  return (
    <a className="gx-ti flex flex-col gap-1 text-ink no-underline max-759:grid max-759:grid-cols-[1fr] max-759:px-4 max-759:py-3.5 max-759:rounded-16 max-759:bg-soft2 [&_small]:text-mute [&_small]:text-14" href={href}>
      <div className="gx-thb [--thB:#E4E7ED] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0">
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
    vaoApp = A.tryCan(),
    hv = A.tryHv(ex),
    TC = A.tryCount(ex),
    lo = ex.toLowerCase(),
    /* đề Tổng hợp làm thử của kỳ thi này */
    mix = A.PRACTICE.find((t) => t && t.skill === 'mixed' && A.guestCan('p', t.id) && A.testExam('p', t.id) === ex),
    MD = A.modDs();
  const module = A.gModsSection(
    het ? MD : MD.slice(0, 3),
    U('gModsTry', 'Module luyện thêm'),
    U('gxModsS', 'Bạn làm thử ngay trong thẻ, chưa cần tài khoản.'),
  );
  return (
    <>
      <section className="gx-paper gx-bleed gx-thero">
        <div className="gx-in grid grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] gap-[clamp(24px,4vw,56px)] max-900:grid-cols-[1fr] [align-items:start]">
          <div className="flex flex-col gap-2.5">
            <div className="gx-eb">{U('gxTryEb', 'Học thử miễn phí, chưa cần tài khoản')}</div>
            <h1 className="gx-h1 text-[length:clamp(28px,3.6vw,46px)] leading-[1.1] tracking-[-.022em] mx-0 mt-1 mb-3.5">{U('gxTryH', 'Thử app như một học viên thật')}</h1>
            <p className="text-[length:clamp(15.5px,1.3vw,17.5px)] leading-[1.55] text-ink2 max-w-[600px] max-900:max-w-none m-0">{U('gxTryS', 'Vào app của một học viên mẫu để xem đủ các màn, hoặc học ngay Bài 1. Chưa cần tài khoản.')}</p>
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
            <div className="mt-2 flex flex-wrap items-start gap-2.5">
              {vaoApp ? (
                <button type="button" className="btn b-r gx-solid gx-do" data-trystart={hv}>
                  {U('tryGo', 'Vào xem app của học viên mẫu') + ' '}
                  <Icon ve="next" s={16} />
                </button>
              ) : null}
              {L1 ? (
                <a className={'btn gx-do ' + (vaoApp ? 'b-o' : 'b-r gx-solid')} href={A.url.lesson(L1.s.id)}>
                  {U('gxTrial', 'Học thử Bài 1 chặng {ten}', { ten: K().chang(L1.c.id) })}
                </a>
              ) : null}
            </div>
            {tuVan ? (
              <a className="btn b-link self-start p-0" href="#/tu-van">
                {U('gxTryFind', 'Tư vấn lộ trình')}
              </a>
            ) : null}
          </div>
          <div className="gx-ostage flex flex-col min-w-0 max-900:static gap-2.5">
            <SanKhau c={ex === 'VSTEP' ? 'thi-thu-diem' : canhKy(ex)} co={80} />
          </div>
        </div>
      </section>
      {duong.length ? (
        <section className="gx-sec" aria-labelledby="gt-ses-h">
          <div className="gx-sech flex items-end justify-between gap-4 flex-wrap">
            <h2 id="gt-ses-h" className="gx-h2">
              {U('gtSesT', 'Lộ trình học')}
            </h2>
          </div>
          {hop.length || !tuVan ? null : (
            <p className="muted">
              {U('gtWhich', 'Chưa biết nên bắt đầu từ chặng nào?') + ' '}
              <a className="inline-block" href="#/tu-van">{U('gtWhichA', 'Trả lời vài câu để biết')}</a>
            </p>
          )}
          <BieuDoChang
            duong={duong}
            hop={hop}
            the={(c) => {
              const s = A.sessionsOf(c.id)[0],
                xong = A.sessionStats(s).done;
              return {
                href: A.url.lesson(s.id),
                ruot: <span className="text-15 leading-[1.45] text-ink2">{U('gtSes1', 'Bài 1: {ten}', { ten: s.title || '' })}</span>,
                chan: (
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
                ),
              };
            }}
          />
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
              href={A.url.exam(mix.id)}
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
    </>
  );
}
dangKy('tryHub', () => ({ title: U('gxTryTitle', 'Học thử'), edit: () => '#/chu-giao-dien', than: <HocThu /> }));
