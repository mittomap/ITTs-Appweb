import { useLayoutEffect, useRef, useState } from 'react';
import { A, chu, type KhoaHoc as Khoa } from '../nen/app';
import { Icon, kieu, MoDau } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho, useNghe } from '../nen/man';
import { BoTuVan } from '../tu-van/BoTuVan';
import { MayTuVan } from '../tu-van/may';
import { HangKhoa, MoiKyThi, TheKhoaGon, TheMucTieu, TheNangCap } from './the';

/* Trang Khóa học. Đã có khóa: các thẻ mục tiêu, trên cùng một khối mời Tư vấn đạt mục tiêu mới; bấm vào thì trang hiện bộ tư vấn, có nút quay về.
   Chưa có khóa: mở thẳng bộ tư vấn (đó là việc chính của họ). Bộ tư vấn: ../tu-van/BoTuVan.tsx */
const t = A.uiTx,
  KHOA = 'itts-courses-tab';
type LS = { ctab?: string; ctabP?: number } | null;
const ls = () => (history.state as LS) || {};
const ghiLS = (o: LS, them?: boolean) => history[them ? 'pushState' : 'replaceState'](Object.assign({}, history.state, o), '');
const boNho = () => {
  try {
    sessionStorage.removeItem(KHOA);
  } catch (e) {
    /* trình duyệt chặn lưu: thôi */
  }
};

/* Xem thông tin từng chặng: mỗi kỳ thi một biểu đồ cột bậc thang, mỗi chặng một cột, cột cao dần theo trình độ (anh 30/12/2026, gửi mẫu các khóa IELTS).
   Ba tốc độ của một chặng cùng đích nên cùng một cột: thanh chọn tốc độ ở trên đổi thời gian, số bài và nơi cột dẫn tới.
   Thời gian: A.goalLegWeeks theo số giờ mỗi ngày của người xem, khớp dòng Thời lượng ở trang chặng */
const MAU_COT = ['bg-[#9BD5FF]', 'bg-[#C9AEFF]', 'bg-[#FFA9CB]', 'bg-[#86DDCB]'];
const nhanMuc = (c: Khoa) => {
  const b = c.exam === 'VSTEP' ? A.VSTEP_LEVELS.find((x) => x.level === c.target) : undefined;
  return b ? b.band : t('cBacDat', { muc: c.target || '' });
};
function CotChang({ goc, c, i, n, gio }: { goc: Khoa; c: Khoa; i: number; n: number; gio: number }) {
  const q = A.courseAccess(c.id),
    nay = c.owned && q !== 'exp' && A.myCourse() === c.id,
    tt = nay ? t('ownOn') : q === 'exp' ? chu('mapExp', 'Đã hết hạn') : c.owned ? chu('tabOwned', 'Đã sở hữu') : '',
    lop = A.curClass(c),
    tuan = lop ? Math.ceil((c.sessions || 0) / lop.lop) : A.goalLegWeeks(c.id, gio);
  return (
    <a
      href={'#/khoa-hoc/' + c.id}
      data-bac={c.id}
      className="group flex-1 min-w-0 flex flex-col text-ink no-underline rounded-14"
    >
      <span className="px-1 pb-1.5 flex flex-col">
        <b className={'text-16 leading-[1.3] can-hover:group-hover:underline ' + (n > 3 ? 'max-480:text-13' : 'max-480:text-15')}>{A.stageRange(goc) || goc.target}</b>
        <small className="text-14 text-ink2 max-480:text-13">{A.lauTx(tuan, 'con')}</small>
      </span>
      <span
        className={'relative h-[var(--c)] max-480:h-[var(--cn)] flex flex-col items-start gap-1 rounded-t-14 rounded-b-4 p-2.5 transition-[filter] can-hover:group-hover:brightness-95 ' + (n > 3 ? 'max-480:p-1.5 ' : 'max-480:p-2 ') + MAU_COT[i % MAU_COT.length]}
        style={kieu({ '--c': 124 + i * Math.min(52, Math.round(130 / Math.max(1, n - 1))) + 'px', '--cn': 120 + i * Math.min(38, Math.round(96 / Math.max(1, n - 1))) + 'px' })}
      >
        <span className="rounded-8 bg-card text-redI font-bold text-14 px-2 py-0.5 whitespace-nowrap max-480:text-13 max-480:px-1">{nhanMuc(goc)}</span>
        <span className="text-14 font-semibold mt-0.5 max-480:text-13">{`${c.sessions} ${A.sesW(c)}`}</span>
        {tt ? (
          <span
            className={
              'text-13 flex items-center gap-1 whitespace-nowrap ' +
              (nay ? 'font-bold rounded-8 bg-card px-2 py-0.5 max-480:px-1.5' : q === 'exp' ? 'text-ink2' + (n > 3 ? ' max-480:whitespace-normal' : '') : 'font-semibold')
            }
          >
            {nay ? <i className="w-2 h-2 rounded-full bg-ac flex-none" aria-hidden="true" /> : q === 'exp' ? null : <span className={n > 3 ? 'flex' : 'flex max-480:hidden'}><Icon ve="check" s={13} /></span>}
            {n > 3 && q !== 'exp' ? <span className="max-480:sr-only">{tt}</span> : tt}
          </span>
        ) : null}
        <span className="absolute right-2 bottom-2 flex" aria-hidden="true">
          <Icon ve="next" s={16} />
        </span>
      </span>
    </a>
  );
}
function DanhSachChang() {
  const TD = ((A.GOAL as { paceOptions?: [string, string][] }).paceOptions || [['mid', 'Bình thường'], ['fast', 'Nhanh'], ['rush', 'Cấp tốc']]) as [string, string][],
    dau = A.findCourse(A.myCourse()),
    [sp, datSp] = useState(() => (dau && dau.owned ? A.speedOf(dau) : 'mid'));
  const X = A.examList()
    .map((e) => {
      const P = A.pathOf(e),
        thu = (c: Khoa) => (P.indexOf(c.id) < 0 ? 99 : P.indexOf(c.id));
      const G = A.COURSES.filter((c) => c.exam === e && !c.draft && !c.altOf).sort((a, b) => thu(a) - thu(b));
      return { e, G, nhieu: G.some((g) => A.tocDoCua(g).filter((x) => x.c).length > 1) };
    })
    .filter((x) => x.G.length);
  if (!X.length) return null;
  const toi = A.myHpd(),
    vi = X.find((x) => x.nhieu),
    cua = (g: Khoa) => (A.tocDoCua(g).find((x) => x.sp === sp) || { c: null }).c || g,
    it = vi ? A.phutItNhat(cua(vi.G[0])) / 60 : 0,
    gio = Math.max(toi, it),
    gon = (h: number) => A.goalHm(h).replace(/(giờ \d+) phút$/, '$1');
  return (
    <details className="card gl-all mt-4.5 p-0 [&[open]_summary]:[border-bottom:1px_solid_var(--line)]" data-tour-at="cindex">
      <summary>
        {chu('cIndexT', 'Xem thông tin từng chặng')}
        <small>{chu('cIndexS', 'Xem nội dung, số bài và mức đạt được của mỗi chặng')}</small>
      </summary>
      <div className="px-5 pt-4 pb-5 flex flex-col gap-5 max-480:px-3.5">
        <div className="flex flex-col gap-2">
          {vi ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="text-14 font-semibold" aria-hidden="true">{t('cBacTd')}</span>
            <div className="sh-seg" role="radiogroup" aria-label={t('cBacTd')}>
              {TD.map(([k, ten]) => (
                <button key={k} type="button" role="radio" data-bacsp={k} aria-checked={k === sp} onClick={() => datSp(k)}>
                  {ten}
                </button>
              ))}
            </div>
            </div>
          ) : null}
          <p className="m-0 text-14 text-ink2" aria-live="polite">
            {t(it > toi + 1e-9 ? 'cBacIt' : 'cBacGio', { gio: gon(gio) })}
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-x-8 gap-y-7">
          {X.map(({ e, G }) => (
            <section key={e} className="min-w-0 max-w-[720px] flex flex-col gap-3" aria-label={e}>
              <h3 className="m-0 text-16 font-bold">
                {e}
                {e === 'VSTEP' ? <small className="ml-2 text-13 font-normal text-ink2">{t('cBacThang')}</small> : null}
              </h3>
              <div className="flex items-end gap-1 mt-auto">
                {G.map((g, i) => (
                  <CotChang key={g.id} goc={g} c={cua(g)} i={i} n={G.length} gio={gio} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </details>
  );
}

/* Đã có khóa: khối trên cùng mời tư vấn mục tiêu mới, đúng một dòng: tên, câu hỏi hợp với chỗ đang học (A.goalAsk) và nút (23/12/2026, anh: hai nút chuyển nhỏ dễ bị bỏ qua) */
function MoiTuVan({ mo }: { mo: (nut: Element, hoi: ReturnType<typeof A.goalAsk>) => void }) {
  const ask = A.goalAsk();
  return (
    <div className="exp-note gn-note min-760:[&_p]:flex-[0_1_auto] min-760:[&_p]:mr-2 max-759:[&_b]:text-[13.5px] max-339:[&_b]:text-13" data-tour-at="ctabs">
      <span className="exp-ic" aria-hidden="true">
        <Icon ve="sparkle" s={20} />
      </span>
      <p>
        <b>{chu('goalNewT', 'Tư vấn đạt mục tiêu mới')}</b>
        {ask ? <span>{ask.q}</span> : null}
      </p>
      <button
        type="button"
        className={'btn btn-sm ' + (ask && ask.sub ? 'b-o' : 'b-r')}
        data-ctab="goal"
        data-gaex={ask ? ask.ex : undefined}
        data-gagoal={ask ? ask.goal : undefined}
        data-gaup={ask && ask.up ? '' : undefined}
        onClick={(e) => mo(e.currentTarget, ask)}
      >
        {ask && ask.up
          ? chu('goalAskBtn', 'Xem lộ trình')
          : ask && ask.sub
            ? chu('ownGoalChg', 'Đổi mục tiêu')
            : chu('goalNewBtn', 'Bắt đầu tư vấn')}
      </button>
    </div>
  );
}
/* Mở sẵn đúng kỳ thi, đầu ra trên thanh; mục tiêu đang học chưa đổi cho tới khi học viên nhận lộ trình mới */
function moSan(ask: NonNullable<ReturnType<typeof A.goalAsk>>) {
  const G = A.goalState!,
    S = G.get(),
    { ex, goal } = ask,
    coLich = !!(S.tk || {}).when,
    k = [ex, goal, ask.up ? 1 : 0].join('|');
  if (S.nhap && S.nhapK === k) return; /* lần trước chọn dở từ chính câu hỏi này: mở lại còn nguyên */
  if (S.exam !== ex || (goal && String(S.goal) !== goal) || !coLich)
    G.set(
      Object.assign(
        S.exam === ex ? {} : { now: '', tested: '', nowMode: 'self', goal: '' },
        { exam: ex },
        goal ? { goal } : {},
        ask.up || !coLich ? { whenMode: 'none' } : {} /* ngày thi đang có là của đích cũ, chưa chọn thì không tự đoán: để Chưa có lịch thì form so thẳng với hạn còn lại */,
      ),
      true,
    );
  G.set({ nhap: 0, nhapK: k }, true);
}

function KhoaHoc({ noi }: { noi: { tab: string } }) {
  useDuLieu();
  const giu = useGiuCho(),
    [tabDat, datTab] = useState(noi.tab),
    [doi, datDoi] = useState(false),
    [gui, datGui] = useState(() => new MayTuVan());
  const mine = A.COURSES.filter((c) => c.owned),
    co = mine.length > 0,
    MO = A.monthsOn(),
    hai = co,
    tab = hai ? (tabDat === 'goal' ? 'goal' : 'own') : 'goal';
  noi.tab = tab;
  /* tour tự chuyển tab (A.tourReveal) thì không thêm, không lùi mục lịch sử */
  const chuyen = (to: string, nut: Element) => {
    if (co && to === 'own' && ls().ctabP && !A._ctabQuiet) return history.back();
    if (co) ghiLS({ ctab: to, ctabP: to === 'goal' && !A._ctabQuiet ? 1 : 0 }, to === 'goal' && !A._ctabQuiet);
    else sessionStorage.setItem(KHOA, to + '|0');
    giu(nut, () => datTab(to));
    A.syncPath();
  };
  const moTuVan = (nut: Element, ask: ReturnType<typeof A.goalAsk>) => {
    if (ask && A.goalState) {
      moSan(ask);
      datGui(new MayTuVan());
      /* điện thoại: cuộn tới phần gợi ý */
      if (ask.up && innerWidth < 900)
        setTimeout(() => {
          const e = document.querySelector('#gl-res, .gl-res');
          if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 76);
        }, 60);
    }
    chuyen('goal', nut);
  };
  /* nhận lộ trình ngay trong trang này: về các thẻ khóa */
  const nhanLoTrinh = () => {
    gui.nhan();
    if (co && ls().ctabP) {
      A._veDau = 1;
      history.back();
      return;
    }
    ghiLS({ ctab: 'own', ctabP: 0 });
    datGui(new MayTuVan());
    datTab('own');
    A.rerenderView();
    scrollTo(0, 0);
  };

  const X = MO
    ? A.examList()
        .concat(Object.keys(A.PATHS))
        .filter((e, i, L) => L.indexOf(e) === i && mine.some((c) => c.exam === e))
        .sort((a, b) => het(a) - het(b)) /* khóa còn hạn đứng trước khóa hết hạn */
    : [];
  function het(e: string) {
    return mine.some((c) => c.exam === e && A.courseAccess(c.id) === 'on') ? 0 : 1;
  }
  const theo = A.focusExam(), /* kỳ thi đang theo (vừa đổi mục tiêu sang) đứng trước */
    theoTruoc = (x: string, y: string) => +(y === theo) - +(x === theo),
    nhan = <Html h={A.afiPickNote ? A.afiPickNote() : ''} />,
    don = <Html h={A.ordCard ? A.ordCard() : ''} />;

  if (tab === 'goal') {
    /* Chưa mua nhưng đã tư vấn, đã đặt đơn hay đang học thử (A.planned): chặng đang học thử và nút Học tiếp nằm trên, bộ câu hỏi thu vào nút Đổi mục tiêu */
    const PL = !co && !(A.auth && A.auth.guest) ? A.planned() : null,
      cPL = PL && PL.cid ? A.findCourse(PL.cid) : undefined,
      H = PL && PL.cid ? A.heroCta() : null,
      s = H && H.s,
      c = H && H.c;
    return (
      <>
        {nhan}
        {hai ? (
          <button type="button" className="btn b-link co-back self-start inline-flex items-center gap-1.5 p-0" data-ctab="own" onClick={(e) => chuyen('own', e.currentTarget)}>
            <Icon ve="back" s={16} />
            {' ' +
              (new Set(mine.map((x) => x.exam)).size > 1
                ? chu('goalBackN', 'Về các khóa đang học')
                : chu('goalBack', 'Về khóa đang học'))}
          </button>
        ) : null}
        {cPL && MO ? <HangKhoa X={[cPL.exam]} /> : null}
        <Html h={A.earlyBanner()} />
        {don}
        {H && s && c ? (
          <MoDau
            tren={A.courseName(c)}
            ten={
              <>
                {t('hzLesson', { n: s.no })}
                <br />
                {s.title}
              </>
            }
            phu={H.note + (/[.!?]$/.test(H.note) ? '' : '.')}
            nut={
              <>
                <a className="btn b-r" href={H.href}>
                  {(H.started ? t('hzGoOn') : H.btn) + ' '}
                  <Icon ve="next" s={18} />
                </a>
                <Html h={A.buyMoBtn(c, 'b-o')} />
                <button type="button" className="btn b-link" data-gdoi="" aria-expanded={doi} onClick={(e) => giu(e.currentTarget, () => datDoi(!doi))}>
                  {chu('ownGoalChg', 'Đổi mục tiêu')}
                </button>
              </>
            }
          />
        ) : null}
        {s && !doi ? null : (
          <div data-tour-at="goalplan">
            <BoTuVan M={gui} nhan={nhanLoTrinh} />
          </div>
        )}
        <DanhSachChang />
      </>
    );
  }
  return (
    <>
      {nhan}
      {hai ? <MoiTuVan mo={moTuVan} /> : null}
      {MO ? <HangKhoa X={A.xepKy(X.slice().sort(theoTruoc))} /> : null}
      <Html h={A.earlyBanner()} />
      {don}
      <Html h={A.startAskAll()} />
      <section className="stack">
        <div className="luoi g-own [&:has(.hz)]:grid-cols-[minmax(0,1fr)]">
          {MO ? (
            <>
              {A.xepKy(
                A.studyExams()
                  .filter((e) => X.includes(e))
                  .sort(theoTruoc),
              ).map((e) => (
                <TheMucTieu key={e} ex={e} />
              ))}
              <MoiKyThi X={X} />
            </>
          ) : (
            <>
              {mine.map((c) => (
                <TheKhoaGon key={c.id} c={c} />
              ))}
              <TheNangCap />
            </>
          )}
        </div>
      </section>
    </>
  );
}

dangKy('courses', () => {
  const co = A.COURSES.some((c) => c.owned) ? 1 : 0;
  /* tab đã chọn lúc chưa có khóa không giữ sang lúc đã có: vừa mua hay vừa được tặng thì mở Mục tiêu của tôi */
  const [nho, luc] = String(sessionStorage.getItem(KHOA) || '').split('|');
  let tab = luc == null || +luc === co ? nho : '';
  /* Đã có khóa: lần nào vào cũng mở Mục tiêu của tôi. Bộ tư vấn chỉ giữ theo mục lịch sử (tải lại, bấm Back) và khi vào bằng link /tu-van/ */
  if (co) {
    boNho();
    if (tab) ghiLS({ ctab: tab });
    else tab = ls().ctab || '';
  }
  const noi = { tab };
  return {
    title: 'Khóa học',
    edit: () => (noi.tab === 'goal' ? '#/chon-lo-trinh' : '#/soan/khoa-hoc'),
    than: <KhoaHoc noi={noi} />,
  };
});
