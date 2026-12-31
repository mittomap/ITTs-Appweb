import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { A, chu, type KhoaHoc } from '../nen/app';
import { CongTacDoc, Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';
import { useNhip } from '../nen/may';
import { EPS, type MayBaiHoc } from './may';
import { cauCham, LoaiPhan, MuiXuong, NhanPhan, soCauPhan, tenCuoi } from './ThanhTren';
import type { BuoiHoc } from './kieu';

const t = A.uiTx;
/* Cột trái, dạng cây: khóa (tiêu đề) › chặng (ô trình độ, tên, 3 ô tốc độ) › bài › phần › thanh chia theo hoạt động */
function DongPhan({ M, s, si, pi }: { M: MayBaiHoc; s: BuoiHoc; si: number; pi: number }) {
  const p = s.parts[pi],
    day = s.id === M.S.id,
    lam = (M.baiCua(s).parts || {})[pi],
    mo = M.phanMo(s, si, pi),
    n = p.pages.reduce((x, q) => x + A.soMan(q, p), 0),
    d = A.manXong(p, lam),
    tl = A.partTally(p, lam),
    kc = A.khongCham(p, lam),
    dat = M.diemCua(s, pi) >= M.PASS - EPS /* kết quả ghi nhận, kể cả trước khi làm lại cả phần */,
    res = A.bestRes(lam),
    pt = A.bestPt(lam),
    dung = tl.n
      ? ` · đúng ${tl.ok}/${tl.n}${d < n ? ' câu' : cauCham(kc)}${tl.skip ? ', ' + chu('lsSkipN', '{n} câu chưa làm').replace('{n}', String(tl.skip)) : ''}`
      : '',
    dong = !mo
      ? null
      : lam && lam.top
        ? chu('rsSide', 'Đang làm lại · kết quả cũ {ok}/{n}')
            .replace(/\{ok\}/g, String(tl.n ? tl.ok : d))
            .replace(/\{n\}/g, String(tl.n || n))
        : dat
          ? d < n
            ? `Đã làm ${d}/${n}${dung}`
            : tl.skip || kc.n
              ? dung.replace(' · đúng', 'Đúng')
              : 'Đã xong' + dung
          : d
            ? `Đã làm ${d}/${n}${dung}`
            : `${soCauPhan(p)} · ${p.mins} phút`;
  return (
    <button
      className={'l-item st-' + (!mo ? 'locked' : dat ? 'passed' : d ? 'doing' : 'new')}
      {...(day ? { 'data-part': pi } : { 'data-goto': `${s.id}:${pi}` })}
      aria-current={day && pi === M.L.part ? 'page' : 'false'}
      aria-label={`Bài ${s.no}, phần ${pi + 1}: ${p.name}. ${mo ? d + ' trên ' + n + ' câu đã làm' : 'Chưa tới lượt, bấm để mở trước'}`}
      onClick={() => (day ? M.chonPhan(pi) : M.sangBai(s, pi))}
    >
      <span className="dot">{dat ? <Icon ve="check" s={16} /> : pi + 1}</span>
      <span className="l-tx flex flex-col gap-1 flex-1">
        <span className="text-12 font-bold tracking-[.4px] uppercase text-mute">
          {`Phần ${pi + 1} `}
          <LoaiPhan p={p} />
          <NhanPhan p={p} />
        </span>
        <span className="t">
          <b>{p.title}</b>
        </span>
        <span className="segs" aria-hidden="true">
          {p.pages.map((_, gi) => A.gopGiang(p, gi) ? null : (
            <i key={gi} className={!mo ? '' : res[gi] === true ? 'ok' : A.ptOf(res[gi], pt[gi]) > 0 ? 'some' : res[gi] === false ? 'no' : ''} />
          ))}
        </span>
        <span className="m">{mo ? dong : <ChuaToi truoc={'phần ' + M.soTruoc(s, pi)} />}</span>
      </span>
    </button>
  );
}
const ChuaToi = ({ truoc }: { truoc: string }) => (
  <>
    <Icon ve="bulb" s={12} />
    {' ' + A.skipText('skipBadge', { prev: truoc })}
  </>
);
/* Mục cuối buổi. Còn bài chưa nộp thì chưa có dấu tích, dù đã bấm Hoàn thành buổi học. Kết quả chấm về giữa lúc đang mở trang: homework.js báo, mục này tự vẽ lại */
function MucCuoi({ M }: { M: MayBaiHoc }) {
  useNhip(M, 'go');
  const { S, L, NP } = M,
    H = A.hw ? A.hw.nav(S) : null,
    mo = M.moKhoa(NP),
    con = !!(H && H.left),
    st = !mo ? 'locked' : con ? 'left' : L.done ? 'passed' : 'new';
  return (
    <button
      className={'l-item l-end st-' + st}
      data-part={NP}
      aria-current={M.cuoiBai ? 'page' : 'false'}
      aria-disabled={mo ? undefined : true}
      onClick={() => M.chonPhan(NP)}
    >
      <span className="dot">{st === 'passed' ? <Icon ve="check" s={16} /> : <Icon ve={H ? 'clip' : 'pen'} s={H ? 15 : 14} />}</span>
      <span className="l-tx flex flex-col gap-1 flex-1">
        <span className="text-12 font-bold tracking-[.4px] uppercase text-mute">{chu('lsEndK', 'Cuối bài học')}</span>
        <span className="t">
          <b>{tenCuoi(M)}</b>
        </span>
        <span className="m">
          {!mo ? (
            <ChuaToi truoc={'phần ' + M.soTruoc(S, NP)} />
          ) : H ? (
            <>
              <span className={'tag er-t-' + H.c}>{H.t}</span>
              {!con && !L.done && (S.self || []).length ? chu('lsEndSelf', 'Còn phần tự đánh giá') : null}
            </>
          ) : L.done ? (
            chu('lsEndDone', 'Đã hoàn thành')
          ) : (
            chu('lsEndNew', 'Sẵn sàng')
          )}
        </span>
      </span>
    </button>
  );
}
/* Khóa Cấp tốc: ít thời gian thì học phần nào trước. Tổng phút cộng từ số phút ghi ở từng phần */
function GhiTruoc({ s }: { s: BuoiHoc }) {
  const L = s.parts.filter((p) => p.truoc);
  return L.length ? <p className="ls-truoc m-0 px-4 py-2.5 text-13 leading-[1.45] text-mute">{t('lsTruocX', { n: L.length, gio: gioPhut(L.reduce((x, p) => x + (p.mins || 0), 0)) })}</p> : null;
}
const gioPhut = (m: number) => [m >= 60 ? Math.floor(m / 60) + ' giờ' : '', m % 60 ? (m % 60) + ' phút' : ''].filter(Boolean).join(' ');
function DongBai({ M, s, si }: { M: MayBaiHoc; s: BuoiHoc; si: number }) {
  const day = s.id === M.S.id,
    mo = A.sessionUnlocked(si, M.SS) || day,
    st = A.sessionStats(s),
    xo = M.moBai.has(s.id) && mo,
    tt = !mo ? 'locked' : st.pct >= M.PASS - EPS ? 'passed' : st.started ? 'doing' : 'new',
    H = A.hw && mo && (st.done || st.doneN >= st.total) && !day ? A.hw.nav(s) : null; /* buổi khác đã học xong mà còn bài chưa nộp */
  return (
    <div className={'ses' + (xo ? ' open' : '') + (day ? ' here' : '')}>
      <button className={'ses-h flex items-center gap-3 w-full px-4 py-3.5 [border:0] bg-card text-left text-ink st-' + tt} data-ses={s.id} aria-expanded={xo} aria-disabled={mo ? undefined : true} onClick={() => M.chonBai(s)}>
        <span className={'pring ' + tt} style={kieu({ '--p': mo ? st.prog : 0 })}>
          <span>{tt === 'passed' ? <Icon ve="check" s={16} /> : st.prog + '%'}</span>
        </span>
        <span className="l-tx flex flex-col gap-1 flex-1">
          <span className="k">
            {'Bài ' + s.no}
            {day ? (
              <>
                {' '}
                <em className="now-pill">Đang học</em>
              </>
            ) : null}
          </span>
          <span className="t">{s.title}</span>
          <span className="m">{s.parts.length + ' phần' + (M.khoa.mins ? '' : ` · ${s.mins} phút`)}</span>
          {H && H.left ? (
            <span className="m">
              <span className={'tag er-t-' + H.c}>{H.t}</span>
            </span>
          ) : null}
        </span>
        <span className="chev">{mo ? <MuiXuong s={16} /> : null}</span>
      </button>
      {xo ? (
        <div className="parts">
          <GhiTruoc s={s} />
          {s.parts.map((_, pi) => (
            <DongPhan key={pi} M={M} s={s} si={si} pi={pi} />
          ))}
          {day ? <MucCuoi M={M} /> : null}
        </div>
      ) : null}
    </div>
  );
}
const tenChang = (c: KhoaHoc) => {
  const r = A.stageRange(c),
    x = A.speedTx(c);
  return r ? t('ownStage', { chang: r }) + (x ? ' ' + x : '') : A.courseName(c);
};
/* Một chặng. Dưới tên chặng là 3 ô tốc độ như ở trang khóa, bấm ô nào hiện bài của ô đó; khách chỉ học thử nên không hiện */
function DongChang({ M, c, trong }: { M: MayBaiHoc; c: KhoaHoc; trong: ReactNode }) {
  const { CID } = M,
    nay = c.id === A.gocChang(M.khoa).id,
    mo = nay ? M.moNay : M.moChang.has(c.id),
    khach = !!(A.auth && A.auth.guest),
    O = A.tocDoCua(c, CID),
    hocDuoc = (x: KhoaHoc | null): x is KhoaHoc => !!x && (x.id === CID || (A.courseHasLessons(x) && A.courseAccess(x.id) === 'on')),
    dangHoc = !khach && A.examCur ? A.examCur(c.exam) : null,
    theoId = dangHoc ? dangHoc.id : undefined,
    co = O.map((o) => o.c).filter(hocDuoc),
    theo = (nay ? M.khoa : co.slice().sort((a, b) => A.courseDoneN(b) - A.courseDoneN(a))[0]) || c,
    xem = co.find((x) => x.id === M.xemTocDo[c.id]) || theo,
    day = xem.id === CID,
    phu = [mo || !theo.altOf ? '' : A.tenTocDo(A.speedOf(theo)), nay && !mo ? t('ckAt', { n: M.S.no }) : A.courseDoneTx(mo ? xem : theo)].filter(Boolean).join(' · '),
    bai = mo && !day ? A.sessionsOf(xem.id) : [];
  return (
    <section className={'stg' + (mo ? ' mo' : '') + (nay ? ' on' : '')}>
      <button
        type="button"
        className="stg-h"
        data-stg={c.id}
        aria-expanded={mo}
        aria-controls={mo ? 'stg-' + c.id : undefined}
        onClick={() => M.batChang(c.id, nay)}
      >
        <Html h={A.oChang(theo, nay)} />
        <span className="flex-1 min-w-0">
          <b>
            {tenChang(c)}
          </b>
          <small>{phu}</small>
        </span>
        <span className="chev">
          <MuiXuong s={16} />
        </span>
      </button>
      {mo && !khach ? (
        <div className="sp-g stg-sp" role="group" aria-label={t('spGroup', { chang: A.stageRange(c) || c.target || '' })}>
          {O.map((o) => (
            <Html
              key={o.sp}
              h={A.oTocDo(o, {
                hep: 1,
                chon: 1,
                nay: !!o.c && o.c.id === theoId,
                mo: !!o.c && o.c.id === xem.id,
                tat: !!o.c && !hocDuoc(o.c),
                at: o.c ? `data-stgsp="${A.esc(c.id)}:${A.esc(o.c.id)}"` : '',
              })}
            />
          ))}
        </div>
      ) : null}
      {/* Xem bài của tốc độ, chặng khác chỗ đang theo: có nút đổi hẳn sang đó, để Trang chủ, Lộ trình theo cùng. Làm thử một bài thì chỗ đang theo không đổi */}
      {mo && dangHoc && xem.id !== theoId && A.startValid(xem.exam, xem.id) && A.courseAccess(xem.id) === 'on' && A.courseDoneN(xem) < A.courseTotalN(xem) ? (
        <div className="stg-ch px-2.5 pt-1.5 pb-1">
          <button type="button" className="btn btn-sm b-o" data-stghoc={xem.id} onClick={() => M.hocChang(xem)}>
            {t(A.gocChang(dangHoc) === c ? 'spPick' : 'stPick')}
          </button>
        </div>
      ) : null}
      {!mo ? null : day ? (
        <div className="stg-b pr-2.5 pl-7.5 pt-2 pb-2.5" id={'stg-' + c.id}>
          {trong}
        </div>
      ) : (
        <div className="stg-l flex flex-col pr-0 pl-7.5 pt-1 pb-2" id={'stg-' + c.id}>
          {bai.map((s, i) => {
            const xong = A.sessionStats(s).done;
            return A.sessionUnlocked(i, bai) ? (
              <a key={s.id} className={xong ? 'xong' : ''} href={A.url.lesson(s.id)}>
                <i>{xong ? <Icon ve="check" s={15} /> : s.no}</i>
                <span>
                  {s.title}
                </span>
              </a>
            ) : (
              <button key={s.id} type="button" className="cho" data-stgs={`${xem.id}:${i}`} onClick={() => M.sangChang(xem, i, tenChang(xem))}>
                <i>{s.no}</i>
                <span>{s.title}</span>
                <Icon ve="lock" s={13} />
              </button>
            );
          })}
          <a className="het" href={A.url.course(xem.id)}>
            {t('ckNavAll') + ' '}
            <Icon ve="next" s={14} />
          </a>
        </div>
      )}
    </section>
  );
}
/* Mục lục luôn đứng ở bài, phần đang mở: tên bài nằm ngay dưới tên chặng, các phần xổ sẵn bên dưới. Vào Bài 27 mà cột trái còn ở Bài 1 thì trông như mở nhầm bài (anh báo 31/12/2026).
   Chỉ chạy khi vừa đổi bài, đổi phần, hoặc vừa mở mục lục trên điện thoại, không giật lại lúc học viên tự cuộn; dòng đang mở đã thấy thì đứng yên */
function dungBai(nav: HTMLElement, dau: boolean, chiDo?: boolean) {
  const o = nav.querySelector<HTMLElement>('.l-panel'),
    bai = nav.querySelector<HTMLElement>('.ses.here'),
    ten = bai && bai.querySelector<HTMLElement>('.ses-h'),
    phan = bai && bai.querySelector<HTMLElement>('[aria-current=page]');
  if (!o || !bai || !ten || !o.getClientRects().length) return;
  const trang = getComputedStyle(o).position !== 'sticky' /* điện thoại, máy tính bảng dọc: mục lục dài theo trang, cuộn cả trang */;
  if (trang && !nav.classList.contains('show')) return;
  const z = A.zf ? A.zf() : 1,
    R = (e: Element) => e.getBoundingClientRect(),
    chang = bai.closest('.stg')?.querySelector('.stg-h'),
    thanh = [...document.querySelectorAll('.l-top,.l-toggle')].filter((e) => e.getClientRects().length).reduce((n, e) => n + R(e).height, 0) /* thanh trên và nút mục lục đều dính trên đầu */,
    hChang = !trang && chang ? R(chang).height : 0;
  /* tên bài dính ngay dưới tên chặng (máy tính), dưới thanh trên (điện thoại): app.css */
  o.style.setProperty('--chang', (trang ? thanh : hChang) / z + 'px');
  if (chiDo) return;
  const tren = (trang ? thanh : R(o).top) + hChang,
    duoi = trang ? innerHeight : Math.min(R(o).bottom, innerHeight),
    hTen = R(ten).height,
    P = R(phan || ten);
  if (!dau && P.top >= tren + (phan ? hTen : 0) && P.bottom <= duoi) return;
  /* tên bài lên trên cùng; phần đang mở còn khuất thì cuộn tiếp tới phần đó, tên bài vẫn dính ở trên */
  const len = R(bai).top - 8 - tren,
    lech = P.bottom - len <= duoi ? len : P.top - (tren + hTen) - 8 - (duoi - tren - hTen) / 4;
  if (trang) scrollTo(0, Math.max(0, scrollY + lech));
  else o.scrollTop += lech / z;
}
export function MucLuc({ M }: { M: MayBaiHoc }) {
  const nav = useRef<HTMLElement>(null),
    baiCu = useRef('');
  useLayoutEffect(() => {
    const e = nav.current;
    if (!e) return;
    /* đợi thanh trên đo xong chiều cao (--rl-top) rồi mới cuộn */
    const h = requestAnimationFrame(() => {
      dungBai(e, baiCu.current !== M.S.id || M.moMucLuc);
      baiCu.current = M.S.id;
    });
    return () => cancelAnimationFrame(h);
  }, [M, M.S.id, M.L.part, M.moMucLuc]);
  /* Cột đang thu mà mở ra (nút ở mép cột) thì cũng đứng đúng bài; tên chặng cao thấp khác đi (đổi cỡ chữ, kéo rộng cột) thì chỉ đo lại chỗ dính */
  useLayoutEffect(() => {
    const e = nav.current,
      o = e && e.querySelector<HTMLElement>('.l-panel');
    if (!e || !o || !window.ResizeObserver) return;
    let hien = o.clientWidth > 0;
    const r = new ResizeObserver(() => {
      const nay = o.clientWidth > 0;
      if (nay) dungBai(e, true, hien);
      hien = nay;
    });
    r.observe(o);
    const c = o.querySelector('.stg.on>.stg-h');
    if (c) r.observe(c);
    return () => r.disconnect();
  }, [M]);
  const { SS, CID, khoa, S } = M,
    khach = !!(A.auth && A.auth.guest),
    goc = A.gocChang(khoa),
    /* Các chặng khác của khóa: thu gọn, bấm là xổ danh sách bài. Khách chỉ học thử nên chỉ thấy chặng đang mở */
    CH = !A.examStages
      ? []
      : khach
        ? [goc]
        : A.examStages(khoa.exam, CID).filter((c) => !c.altOf && (c.id === goc.id || A.tocDoCua(c, CID).some((o) => !!o.c && A.courseHasLessons(o.c) && A.courseAccess(o.c.id) === 'on')) /* tính cả tốc độ khác: chặng gốc có thể chưa mở bài */),
    ky = CH.find((c) => c.id === goc.id),
    UP = A.upcomingOf(CID),
    moHet = !!A.store.get().unlockAll;
  const trong = (
    <>
      {SS.map((s, si) => (
        <DongBai key={s.id} M={M} s={s} si={si} />
      ))}
      {UP.slice(0, 3).map((u) => (
        <div className="ses" key={'up' + u.no}>
          <div className="ses-h flex items-center gap-3 w-full px-4 py-3.5 [border:0] bg-card text-left text-ink st-locked" aria-disabled="true">
            <span className="pring locked">
              <span>
                <Icon ve="lock" s={14} />
              </span>
            </span>
            <span className="l-tx flex flex-col gap-1 flex-1">
              <span className="k">{`Bài ${u.no} · Sắp mở`}</span>
              <span className="t">{u.title}</span>
              <span className="m">{u.focus}</span>
            </span>
          </div>
        </div>
      ))}
      {UP.length > 3 ? <a className="l-more" href={'#/khoa-hoc/' + CID}>{`+ ${UP.length - 3} bài nữa sắp mở · xem lộ trình`}</a> : null}
    </>
  );
  return (
    <nav ref={nav} className={'l-nav' + (M.moMucLuc ? ' show' : '')} data-tour-at="lesson-nav" aria-label="Nội dung khóa học">
      <Html
        h={
          '<div class="l-grip" role="separator" aria-orientation="vertical" aria-valuenow="320" aria-valuemin="0" aria-valuemax="560" tabindex="0" aria-label="Bấm để thu gọn hoặc mở mục lục, kéo để đổi độ rộng" title="Bấm để thu gọn/mở · kéo để đổi độ rộng"><i></i></div>'
        }
      />
      <button className={(M.moMucLuc ? 'max-860:sticky max-860:top-[var(--rl-top,65px)] max-860:z-2 ' : '') + 'l-toggle hidden max-860:flex max-860:items-center max-860:justify-between max-860:gap-3 max-860:w-full max-860:px-4 max-860:py-3 max-860:[border:0] max-860:bg-card max-860:text-left max-860:text-ink max-640:px-3.5 max-640:py-2'} data-act="navtoggle" aria-expanded={M.moMucLuc} onClick={M.batMucLuc}>
        <span>
          <span className="k">{`Bài ${S.no} › ${M.cuoiBai ? tenCuoi(M) : `Phần ${M.L.part + 1}: ${M.phan.name}`}`}</span>
          <b>Nội dung khóa học</b>
        </span>
        <span className="chev">
          <MuiXuong />
        </span>
      </button>
      <div className="l-panel sticky top-[var(--rl-top,69px)] max-h-[calc(100vh_*_var(--vf,1)_-_var(--rl-top,69px))] overflow-y-auto max-860:hidden max-860:static max-860:max-h-none max-860:overflow-visible max-860:[border-top:1px_solid_var(--line)]">
        <div className="h">
          <div className="l-hd flex items-center justify-between gap-y-2 gap-x-3 flex-wrap">
            <b>{ky ? t('ckTitle', { kythi: ky.exam }) : 'Khóa ' + (A.courseName(khoa) || 'khóa học')}</b>
          </div>
          <small>
            {khach
              ? t('guestLessonSub') || 'Học thử Bài 1, chưa cần tài khoản'
              : CH.length > 1
                ? t('ckSum', { n: CH.length, bai: CH.reduce((n, c) => n + A.courseTotalN(c), 0) })
                : `${SS.length + UP.length} bài${UP.length ? ` · ${SS.length} bài đang mở` : ''}`}
          </small>
        </div>
        {ky ? CH.map((c) => <DongChang key={c.id} M={M} c={c} trong={trong} />) : trong}
        <div className="flex flex-col gap-3 px-4 py-3.5 [border-top:1px_solid_var(--line)]">
          <CongTacDoc xong={M.veBai} />
          {khach ? null : (
            <button className="switch" role="switch" data-act="unlockall" aria-checked={moHet} title="Mở khóa toàn bộ các bài và phần" onClick={M.batMoHet}>
              <span className="sw-l">Mở khóa toàn bộ</span>
              <span className="sw" aria-hidden="true">
                <i />
              </span>
            </button>
          )}
          <div className="legend">
            <span>
              <i style={{ background: 'var(--red)' }} />
              Đang làm
            </span>
            <span>
              <i style={{ background: 'var(--grn)' }} />
              Đúng
            </span>
            {A.rule('partial') !== false ? (
              <span>
                <i style={{ background: '#F5C26B' }} />
                Đúng một phần
              </span>
            ) : null}
            <span>
              <i style={{ background: '#F4A6AC' }} />
              Sai
            </span>
            <span>
              <i style={{ background: 'var(--soft)', border: '1px solid var(--line2)' }} />
              Chưa làm
            </span>
          </div>
        </div>
        <p className="mx-4.5 mt-3.5 mb-4.5 text-12 text-mute flex gap-1.5 items-center">
          <Icon ve="bulb" s={13} />
          {' ' +
            (moHet
              ? `Các bài và phần đang mở hết. Bạn tắt nút gạt nếu muốn học theo thứ tự (cần đạt ${A.passPct()}%).`
              : `Bạn nên học lần lượt và làm đúng từ ${A.passPct()}% rồi sang phần sau. Nếu muốn học trước phần nào, bạn bấm vào phần đó để mở.`)}
        </p>
      </div>
    </nav>
  );
}
