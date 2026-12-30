import { NenTroi } from './tranh';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { A, type KhoaHoc } from '../nen/app';
import { IcMua, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho, veLai } from '../nen/man';
import { cua, doiPlan, KhoaLoTrinh, LichHoc } from '../lo-trinh/LoTrinh';
import { BacChang, baiToi, ChiTiet, con, khach, tenChang, tenDu, tenTocDo, xongHet, type TinhTrang } from './Bac';
import { ChiTietChang, HangBai } from './bai';

/* Trang Khóa học (anh chọn "Gộp thành một trang" 30/12/2026): khóa, chặng và lịch học ở một chỗ. Cùng một thành phần cho ba địa chỉ:
   #/khoa-hoc (đã có khóa, bán theo tháng), #/khoa-hoc/<mã chặng hoặc kỳ thi>, #/lo-trinh (mở sẵn thẻ Lịch học).
   Từ trên xuống: thẻ từng khóa (từ hai kỳ thi) → bậc thang các chặng, chi tiết chặng đang bấm, đổi chặng, tốc độ (Bac.tsx) → thẻ Bài học, Lịch học (../lo-trinh/LoTrinh.tsx), Cấu trúc đề, Thang điểm.
   Bấm bậc chỉ là xem thử, địa chỉ đổi theo, không thêm mục lịch sử; bấm "Chuyển sang..." mới đổi chặng đang học, có Hoàn tác.
   Chưa mua, hết hạn: khối giá hoặc Gia hạn ở trên, bậc thang để xem.
   Phần tính: src/js/views/khoa.js. Chữ: admin › Chữ trên app (bt*, ck*). Kiểm: scripts/khoa-test.js */
const t = A.uiTx,
  L = A.loTrinh,
  muot = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/* Chưa mua, hết hạn: cả khóa, giá theo tháng hoặc Gia hạn */
function DauCaKhoa({ ex, S, c0, bai }: { bai: number; ex: string; S: KhoaHoc[]; c0: KhoaHoc }) {
  const het = S.filter((c) => A.courseAccess(c.id) === 'exp'),
    P = S.filter((c) => !c.altOf),
    tu = (A.COURSE_INFO[(P[0] || c0).id] || {}).from,
    den = (A.COURSE_INFO[(P[P.length - 1] || c0).id] || {}).to;
  return (
    <section className="course-hero cd-hero grid-cols-[minmax(0,1fr)_auto] max-900:grid-cols-[1fr]">
      <div>
        <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
          {het.length ? (
            <span className="tag t-red">
              <Icon ve="clock" s={13} />
              {' ' + t('mapExp')}
            </span>
          ) : khach() ? null : (
            <span className="tag t-gray">Chưa mua</span>
          )}
          <span className="tag t-gray">{t('ckSum', { n: P.length, bai })}</span>
        </div>
        <h2>
          {t('ckTitle', { kythi: ex })}
          <small className="block text-14 font-semibold text-mute mt-1">{tu && den ? t('ckRange', { tu, den }) : (A.EXAMS[ex] || {}).full || ''}</small>
        </h2>
        <p>{t(het.length ? 'hzExpiredS' : 'ckLook')}</p>
      </div>
      {het.length ? (
        <button className="btn b-r" data-renew={(het.filter((c) => !c.altOf).pop() || het[0]).id}>
          {t('expRenewBtn')}
        </button>
      ) : A.monthsOn() && A.url.goal ? (
        <div className="price big">
          <div className="pr-l">
            <span className="text-13 font-semibold text-ink2">{t('cdMonthK').replace('{goi}', A.packName(ex)).replace('{kythi}', ex)}</span>
            <Html h={A.planPrice(c0)} />
          </div>
          <div className="pr-acts flex items-center gap-2 ml-auto">
            <a className="btn b-r" href={A.url.goal(ex)}>
              {t(khach() ? 'gNavFind' : 'cdMonthBtn')}
            </a>
            <Html h={A.buyMoBtn(c0, 'b-o')} />
          </div>
        </div>
      ) : null}
    </section>
  );
}

/* ---------- Danh sách bài của một chặng ---------- */
/* Dài thì hiện từ bài ngay trước bài đang học tới 3 bài kế, hai đầu còn lại sau nút Xem đủ. Khách: bài học thử + 2 bài khóa + dòng +N (login.js) */
/* thu: đang xem chặng khác chặng đang học, chưa đổi */
function DanhSachBai({ c, du, doiDu, moKhoa, thu }: { thu: boolean; c: KhoaHoc; du: boolean; doiDu: (nut: Element) => void; moKhoa: (i: number) => void }) {
  const S = A.sessionsOf(c.id),
    UP = A.upcomingOf(c.id),
    G = khach(),
    gt = A.guestTrim(S, (s) => A.sessionOpen(c.id, s.id)),
    cuoiMo = S.reduce((n, s, i) => (A.sessionOpen(c.id, s.id) && A.sessionUnlocked(i, S) ? i : n), 0),
    n0 = baiToi(c),
    i0 = n0 ? S.indexOf(n0) : -1,
    gon = !G && !du;
  const a = gon && i0 > 3 ? i0 - 1 : 0,
    moHet = A.store.get().unlockAll || cuoiMo > (i0 < 0 ? S.length : i0) + 3,
    k = (moHet && i0 >= 0 ? i0 : cuoiMo) + 4,
    b = gon && S.length > k + 2 ? k : S.length,
    con = b < S.length || (gon && UP.length > 2 && c.exam === 'TOEIC'); /* TOEIC: bài sắp mở nằm sau nút Xem đủ. Chặng khác hiện luôn cả lộ trình, vd APTIS A1 → A2 bình thường đủ 36 bài (anh 28/12/2026) */
  const nut = (chu: string) => (
    <button type="button" className="btn b-o" data-allses="" style={{ alignSelf: 'center' }} onClick={(e) => doiDu(e.currentTarget)}>
      {chu}
    </button>
  );
  return (
    <div className="path">
      {a ? nut(t('ckPrev', { n: a })) : null}
      {(G ? gt.show : S.slice(a, b)).map((s) => (
        <HangBai key={s.id} s={s} i={S.indexOf(s)} S={S} moKhoa={moKhoa} thu={thu} />
      ))}
      {G ? <Html h={A.guestMore(gt.more + UP.length, 'bài học', ` data-checkout="${A.esc(c.id)}"`)} /> : null}
      {con ? nut(t('sesShowAll', { n: S.length + UP.length })) : null}
      {G || con
        ? null
        : UP.map((u, i) => (
            <div key={i} className="sess locked" aria-disabled="true">
              <span className="pring locked">
                <span>
                  <Icon ve="lock" s={16} />
                </span>
              </span>
              <div className="tx">
                <span className="k">{`Bài ${u.no} · Sắp mở`}</span>
                <b>{u.title}</b>
                <small>{u.focus}</small>
              </div>
            </div>
          ))}
    </div>
  );
}

function CauTrucDe({ ex }: { ex: string }) {
  return (
    <div className="card">
      <div className="table-wrap">
        <table className="format">
          <thead>
            <tr>
              <th>Kỹ năng</th>
              <th>Thời gian</th>
              <th>Số phần / câu</th>
              <th>Nội dung</th>
            </tr>
          </thead>
          <tbody>
            {A.examFormat(ex).map((f, i) => {
              const m = A.skMeta(f.skill);
              return (
                <tr key={i}>
                  <td>
                    <span className="row" style={{ justifyContent: 'flex-start', gap: 8, flexWrap: 'nowrap' }}>
                      <span className="ico" style={{ width: 32, height: 32, borderRadius: 9, background: m.tint, color: m.color }}>
                        <Icon ve={m.icon} s={16} />
                      </span>
                      <b>{m.name}</b>
                    </span>
                  </td>
                  <td data-l="Thời gian">{f.time}</td>
                  <td data-l="Số phần / câu">{f.parts}</td>
                  <td data-l="Nội dung">{f.what}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="muted" style={{ fontSize: 13, padding: '12px 16px' }}>
        {t(ex === 'VSTEP' ? 'fmtNote' : 'fmtNoteToeic')}
      </p>
    </div>
  );
}
const ThangDiem = () => (
  <div className="card pad stack">
    <p className="muted">Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5).</p>
    <div className="levels">
      {A.VSTEP_LEVELS.map((l, i) => (
        <div key={i} className="level">
          <small>{l.band}</small>
          <b>{l.level}</b>
          <small>{l.note}</small>
        </div>
      ))}
    </div>
  </div>
);

/* ---------- Thẻ từng khóa đang có: chia đều bề ngang, lề chữ thẳng với khối bên dưới (anh 30/12/2026: bố trí dạng tab giấy chưa hợp lý) ---------- */
/* Kỳ thi trong tài khoản: còn hạn trước, kỳ thi đang theo trước */
export const kyDaCo = () => {
  const m = A.COURSES.filter((c) => c.owned),
    het = (e: string) => (m.some((c) => c.exam === e && con(c)) ? 0 : 1),
    theo = A.focusExam() || A.kyLich(),
    X = A.examList()
      .concat(Object.keys(A.PATHS))
      .filter((e, i, a) => a.indexOf(e) === i && m.some((c) => c.exam === e));
  return X.sort((a, b) => het(a) - het(b) || +(b === theo) - +(a === theo));
};
/* Chưa chọn chặng nào, chưa học bài nào của kỳ thi trong gói tháng: hỏi ngay trên bậc thang */
const chuaChon = (ex: string) =>
  !khach() && A.startWhole(ex) && !A.startOf(ex) && !A.examStages(ex).some((c) => A.sessionsOf(c.id).some((s) => A.sessionStats(s).started || A.sessionStats(s).done));

function TabKhoa({ X, ex, doi }: { X: string[]; ex: string; doi: (e: string, nut: Element) => void }) {
  return (
    <div
      className="kh-tab grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-3 max-640:gap-2"
      style={{ '--n': X.length } as object}
      role="tablist"
      aria-label={t('btTabs')}
      data-tour-at="kh-list"
      onKeyDown={(e) => {
        const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!k) return;
        e.preventDefault();
        const n = X[(X.indexOf(ex) + k + X.length) % X.length],
          o = e.currentTarget.querySelector<HTMLElement>(`[data-kh="${n}"]`);
        if (o) {
          doi(n, o);
          o.focus();
        }
      }}
    >
      {X.map((e) => {
        const chon = e === ex,
          own = A.COURSES.some((c) => c.exam === e && c.owned),
          C = own && !chuaChon(e) ? A.examCur(e) : null,
          het = own && !A.COURSES.some((c) => c.exam === e && c.owned && con(c));
        return (
          <a
            key={e}
            role="tab"
            data-kh={e}
            aria-selected={chon}
            tabIndex={chon ? 0 : -1}
            href={A.url.course(e.toLowerCase())}
            onClick={(ev) => {
              if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
              ev.preventDefault();
              if (!chon) doi(e, ev.currentTarget);
            }}
            className={
              'kt-c min-w-0 no-underline text-ink flex flex-col gap-1 rounded-16 border px-6 py-3.5 max-640:px-3.5 max-640:py-3 ' +
              (chon ? 'bg-[#DCEBFF] border-transparent' : 'bg-card border-line can-hover:hover:bg-soft2')
            }
          >
            <span className="flex items-center justify-between gap-2">
              <b className="text-18 font-bold max-640:text-16">{e}</b>
              {chon ? <span className="tag bg-card text-ink2 max-900:hidden">{t('btSeeing')}</span> : null}
            </span>
            {C && !het ? (
              <>
                <small className="flex justify-between gap-x-3 flex-wrap text-14 text-ink2 max-640:text-13">
                  <span>{tenDu(C)}</span>
                  <span className="max-640:text-mute">
                    <span className="max-900:hidden">{t('btTabDone', { n: A.courseDoneN(C), tong: A.courseTotalN(C) })}</span>
                    <span className="hidden max-900:inline">{`${A.courseDoneN(C)}/${A.courseTotalN(C)} bài`}</span>
                  </span>
                </small>
                <span aria-hidden="true" className={'block h-1.5 rounded-full overflow-hidden mt-auto ' + (chon ? 'bg-card' : 'bg-soft')}>
                  <span className="block h-full rounded-full bg-grn" style={{ width: (100 * A.courseDoneN(C)) / Math.max(1, A.courseTotalN(C)) + '%' }} />
                </span>
              </>
            ) : (
              <small className="text-14 text-mute max-640:text-13">{t(!own ? 'btTabNone' : het ? 'mapExp' : 'btTabNew')}</small>
            )}
          </a>
        );
      })}
    </div>
  );
}

/* noi: chỗ ghi khóa, chặng, thẻ đang mở để địa chỉ trang, nút Sửa của admin đọc theo */
export type Noi = { ex: string; mo: string; tab: string };
export function TrangKhoa({ ex0, mo0, tab0, xem, noi, duoi }: { ex0: string; mo0: string; tab0?: string; xem?: string /* mã trong địa chỉ, luôn có mặt trong danh sách chặng */; noi: Noi; duoi?: ReactNode }) {
  useDuLieu();
  const giu = useGiuCho(),
    [ex, datEx] = useState(ex0),
    [moDat, datMo] = useState(mo0) /* '' = theo chặng đang học */,
    [tabDat, datTab] = useState(tab0 || 'all'),
    [du, datDu] = useState(false),
    [info, datInfo] = useState<Record<string, boolean>>({}),
    [hoan, datHoan] = useState<{ x: ReturnType<typeof A.chupChang>; id: string } | null>(null),
    khung = useRef<HTMLElement>(null);
  const S = A.examStages(ex, xem),
    hoc = S.some(con),
    hoi = hoc && chuaChon(ex),
    C = hoc && !hoi ? A.examCur(ex) : null,
    G = [...new Set(S.map((c) => A.gocChang(c)))],
    coMo = S.some((c) => c.id === moDat),
    het = S.some((c) => c.owned) && !hoc,
    mo = coMo ? moDat : C ? C.id : hoi ? '' : ((het && A.examCur(ex)) || (A.startThay(G[0].id) && A.findCourse(A.startThay(G[0].id))) || G[0]).id,
    M = mo ? A.findCourse(mo)! : null,
    dang = !!C && C.id === mo,
    X = hoc && M && con(M) ? A.xetChang(ex, mo) : null,
    kyLich = A.kyLich(),
    coLich = hoc && !hoi && A.hien('lotrinh'),
    FM = ex !== 'APTIS' ? A.examFormat(ex) || [] : [],
    tabs = ([['all', t('ckTab')]] as [string, string][]).concat(
      coLich ? [['lich', t('btTabLich')]] : [],
      FM.length ? [['format', 'Cấu trúc đề']] : [],
      ex === 'VSTEP' ? [['levels', 'Thang điểm']] : [],
    ),
    tab = tabs.some((x) => x[0] === tabDat) ? tabDat : 'all',
    T: TinhTrang = { ex, S, C, hoi, hoc, mo, id: xem || '' };

  useLayoutEffect(() => {
    Object.assign(noi, { ex, mo: dang ? '' : mo, tab });
    A.syncPath();
  }, [ex, mo, tab, dang]);
  /* Vào bằng link Lộ trình (Trang chủ, thông báo): đưa hàng thẻ lên sát thanh trên để thấy lịch ngay; bấm Quay lại thì app trả về chỗ cũ nên không cuộn */
  useLayoutEffect(() => {
    if (tab0 !== 'lich') return;
    const h = setTimeout(() => {
      const o = document.querySelector('.c-tabs'),
        bar = document.querySelector('.topbar');
      if (o && bar && scrollY < 5) scrollTo(0, Math.max(0, o.getBoundingClientRect().top - bar.getBoundingClientRect().height - 10));
    }, 60);
    return () => clearTimeout(h);
  }, []);
  /* Khối khác (nút Đổi ngày thi, link Đặt ngày thi) mở thẻ Lịch học */
  useLayoutEffect(() => {
    cua.lich = (ngay) => {
      datTab('lich');
      setTimeout(() => {
        const o = document.getElementById('pl-set'),
          i = document.getElementById('pl-date');
        if (o) o.scrollIntoView({ block: o.offsetHeight > innerHeight - 160 ? 'start' : 'center', behavior: muot() });
        if (ngay && i) i.focus({ preventScroll: true });
      }, 60);
    };
    return () => {
      cua.lich = null;
    };
  }, []);

  /* Mã mở ra khi bấm một bậc: chặng đang học thì đúng khóa đang học; chặng khác thì cùng tốc độ đang theo; chưa chọn gì thì theo câu trả lời tư vấn, rồi tốc độ gợi ý */
  const maCua = (g: KhoaHoc) => {
    if (C && A.gocChang(C) === g) return C.id;
    if (M && A.gocChang(M) === g) return mo;
    if (!hoc || !con(g)) return A.startThay(g.id) || g.id;
    if (C) return A.theoTocDo(g, A.speedOf(C)).id;
    const f = A.startFrom(ex);
    return (f && A.gocChang(A.findCourse(f)) === g && f) || A.tocDoGoiY(ex, g) || A.startThay(g.id) || g.id;
  };
  /* Điện thoại: khung chi tiết nằm dưới bậc thang, đưa bậc thang lên đầu màn để thấy ngay phần vừa đổi */
  const lenDau = () => {
    const o = document.querySelector('.kc-s'),
      bar = document.querySelector('.topbar');
    if (!o || !bar || innerWidth > 760) return;
    const y = o.getBoundingClientRect().top - bar.getBoundingClientRect().bottom - 4;
    if (y > 40) scrollTo({ top: scrollY + y, behavior: muot() });
  };
  const xemMa = (cid: string, nut: Element) => {
    giu(nut, () => {
      datMo(C && C.id === cid ? '' : cid);
      datDu(false);
    });
  };
  const doiKhoa = (e: string, nut: Element) =>
    giu(nut, () => {
      datEx(e);
      datMo('');
      datDu(false);
      datHoan(null);
    });
  const dauKhung = () =>
    setTimeout(() => {
      const o = khung.current,
        bar = document.querySelector('.topbar');
      if (o && bar && o.getBoundingClientRect().top < bar.getBoundingClientRect().bottom)
        scrollTo({ top: Math.max(0, scrollY + o.getBoundingClientRect().top - bar.getBoundingClientRect().bottom - 12), behavior: muot() });
    }, 0);
  const chuyen = (c: KhoaHoc) => {
    const x = A.chupChang(ex);
    if (X && X.nangGio) L.P().mins = X.hoc;
    A.startGo(ex, c.id);
    datMo('');
    datDu(false);
    datHoan(C ? { x, id: c.id } : null);
    A.rerenderView();
    dauKhung();
  };
  const hoanTac = () => {
    A.traChang(hoan!.x);
    datHoan(null);
    datMo('');
    A.rerenderView();
    A.toast(t('btUndone'), 'ok');
  };
  const doiPhut = (m: number, nut: Element) => doiPlan({ mins: m }, nut);
  const xepTheo = (nut: Element) => {
    A.doiLich(ex);
    veLai(nut);
  };
  const doiDu = (nut: Element) => giu(nut, () => datDu(!du));
  const moKhoa = (i: number) => {
    const s = A.sessionsOf(mo)[i];
    if (!s) return;
    /* Chưa mua / hết hạn: lời nhắc "đã mua khóa nên vẫn mở được" sai với người này, đưa thẳng tới trang mở khóa của bài */
    if (!A.sessionOpen(mo, s.id)) {
      A.loc.hash = A.url.lesson(s.id);
      return;
    }
    A.askSkip({ s: 'Bài ' + s.no, prev: 'Bài ' + i }).then((r) => {
      if (!r) return;
      A.openSession(s.id, r === 'all');
      A.toast(r === 'all' ? 'Đã mở toàn bộ bài học và phần' : 'Đã mở Bài ' + s.no);
      A.loc.hash = A.url.lesson(s.id);
    });
  };

  /* Mua, gia hạn riêng một chặng: chỉ khi khối đầu trang không nói việc này (đang học chặng khác, hoặc bán theo khóa lẻ) */
  const nutMua = (c: KhoaHoc): ReactNode => {
    const ac = A.courseAccess(c.id);
    if (ac === 'exp' && hoc)
      return (
        <button type="button" className="btn btn-sm b-o" data-renew={c.id}>
          {t('expRenewBtn')}
        </button>
      );
    if (ac !== 'none' || A.viaAlt(c.id)) return null;
    if (!A.monthsOn())
      return (
        <>
          <Html h={A.cartBtn ? A.cartBtn(c) : ''} />
          <button className="btn btn-sm b-r" data-checkout={c.id}>
            <IcMua s={16} />
            {A.muaOn() ? ' Mua khóa · ' + A.money((A.coursePlans()[0] || {}).price || 0) : ' ' + A.uiTx('tvBtn')}
          </button>
        </>
      );
    if (!hoc) return null; /* khối giá ở ngay trên */
    const h = A.buyMoBtn(c, 'btn-sm b-o');
    return h ? (
      <Html h={h} />
    ) : A.url.goal ? (
      <a className="btn btn-sm b-o" href={A.url.goal(ex)}>
        {t('cdMonthBtn')}
      </a>
    ) : null;
  };

  /* ---------- Khối bản đồ chặng ---------- */
  const GL = A.goalLegs(ex),
    thi = hoc ? A.ngayThi(ex) : '',
    conNgay = thi ? Math.round((+L.parse(thi) - +L.parse(A.today())) / 864e5) : 0,
    dichXong = hoc && !!C && GL.L.length > 0 && GL.L.every(xongHet),
    goi = A.account().items.filter((x) => S.some((c) => c.id === x.cid) && (x.left || 0) > 0).sort((a, b) => (b.left || 0) - (a.left || 0))[0],
    mua = M ? nutMua(M) : null,
    test = hoi && A.url.placement && A.goalState && A.goalState.testOn() ? A.url.placement(ex) : '';
  const KX = khach() ? [] : kyDaCo(),
    TX = KX.length && !KX.includes(ex) ? KX.concat(ex) : KX;
  const banDo = (
    <section ref={khung} className="bt relative z-1 card px-6 pt-5 pb-5.5 max-640:px-3.5 max-640:py-4" data-tour-at="owned" data-ex={ex}>
      <NenTroi />
      {hoc ? (
        <div className="flex justify-between items-start gap-y-1.5 gap-x-6 flex-wrap mb-1 max-640:mb-3">
          <div className="min-w-0">
            <h2 className="m-0 text-22 font-bold flex items-baseline gap-y-0 gap-x-3 flex-wrap max-640:text-19">
              {hoi ? t('stAskT', { kythi: ex }) : t(TX.length > 1 ? 'btTitleN' : 'btTitle', { kythi: ex, daura: (X && X.dich) || GL.goal })}
              {hoi ? null : (
                <a className="b-link text-14 font-semibold text-redI underline" href={A.url.goal ? A.url.goal(ex) : '#/khoa-hoc'} data-tour-at="goal-more">
                  {t('ownGoalChg')}
                </a>
              )}
            </h2>
            {hoi ? (
              <p className="m-0 text-ink2">{t('btAskS')}</p>
            ) : dichXong && dang ? (
              <p className="m-0 text-ink2">{t('btGoalDone')}</p>
            ) : X && !xongHet(M!) ? (
              <p className="m-0 text-ink2">
                {(coLich && kyLich !== ex ? t('btEndDon', { gio: L.gio(X.hoc), kythi: ex }) : t(dang ? 'btEnd' : 'btEndIf')) + ' '}
                <b className="text-ink whitespace-nowrap">{L.dayDu(X.ngayDich)}</b>
              </p>
            ) : null}
          </div>
          {!C ? null : thi ? (
            <p className="m-0 text-right max-640:text-left">
              <b>{t('btExam', { ngay: L.dayDu(L.parse(thi)) })}</b> <span className="block text-14 text-mute max-640:inline">{t('btExamIn', { n: conNgay })}</span>
            </p>
          ) : coLich && kyLich === ex ? (
            <button type="button" className="btn btn-sm b-o" data-btthi="" onClick={() => cua.lich!(true)}>
              {t('btExamSet')}
            </button>
          ) : null}
        </div>
      ) : null}
      <BacChang
        T={T}
        maCua={maCua}
        bam={(g, nut) => {
          xemMa(maCua(g), nut);
          setTimeout(lenDau, 0);
        }}
      />
      {M ? (
        <ChiTiet T={T} bamTocDo={xemMa} chuyen={chuyen} giuLai={(nut) => xemMa(C!.id, nut)} doiPhut={doiPhut} hoanTac={hoan && dang && hoan.id === mo ? hoanTac : null} mua={mua} />
      ) : test ? (
        <p className="m-0 mt-4 flex items-center gap-y-2 gap-x-3 flex-wrap text-ink2">
          <span>{t('btTestQ')}</span>
          <a className="btn btn-sm b-o" href={test}>
            {t('btTest')}
          </a>
        </p>
      ) : null}
      {hoc && !hoi && C ? (
        <div className="bt-nh flex items-center gap-y-1.5 gap-x-5 flex-wrap mt-3.5 text-14 text-ink2 [&>span]:flex [&>span]:items-center [&>span]:gap-x-2.5 [&>span]:flex-wrap [&_button]:text-14">
          {coLich ? (
            kyLich === ex ? (
              <span>
                {t('btPace', { gio: L.gio(L.phut()), n: L.P().wd.length })}
                <button type="button" className="b-link font-semibold [background:none] [border:0] p-0 text-redI underline cursor-pointer min-h-8" data-btnhip="" onClick={() => cua.lich!()}>
                  {t('btPaceChg')}
                </button>
              </span>
            ) : (
              <span>
                {t('btLichKhac', { kythi: kyLich })}
                <button type="button" className="b-link font-semibold [background:none] [border:0] p-0 text-redI underline cursor-pointer min-h-8" data-btlich={ex} onClick={(e) => xepTheo(e.currentTarget)}>
                  {t('btLichTheo', { kythi: ex })}
                </button>
              </span>
            )
          ) : null}
          {goi && goi.end && !(X && X.han) /* cảnh báo hạn ở trên đã có nút Gia hạn */ ? (
            <span>
              {t('btTill', { ngay: A.fmtDate(goi.end) }) + ((goi.left || 0) <= 14 ? ' · ' + t('ownLeft', { n: goi.left || 0 }) : '')}
              <button type="button" className="b-link font-semibold [background:none] [border:0] p-0 text-redI underline cursor-pointer min-h-8" data-renew={goi.cid}>
                {t('ownMore')}
              </button>
            </span>
          ) : null}
        </div>
      ) : null}
    </section>
  );

  /* ---------- Danh sách bài của chặng đang xem ---------- */
  const than = (c: KhoaHoc) => {
    const co = A.coBai(c),
      nx = con(c) ? baiToi(c) : null,
      /* bài học thử còn chưa làm của chặng chưa có quyền học */
      thu = con(c) ? null : A.sessionsOf(c.id).find((s) => A.sessionOpen(c.id, s.id) && !A.sessionStats(s).done),
      sai = co && A.mistakes && !khach() ? A.mistakes.total(c.id) : -1,
      muc = A.stageRange(A.gocChang(c)),
      doDang = !dang && nx && A.courseDoneN(c) > 0;
    return (
      <section className="kc-b card flex flex-col gap-3.5 px-5 pt-4 pb-5 max-640:px-2.5 max-640:pt-3 max-640:pb-3.5" id={'kc-b-' + c.id} data-kcb={c.id}>
        <div className="flex items-center gap-y-2 gap-x-3 flex-wrap">
          <h3 className="m-0 text-18 font-semibold flex-[1_1_260px] min-w-0">
            {t('btList2', { chang: muc || c.target || '' }) + (G.length && A.tocDoCua(A.gocChang(c), c.id).filter((o) => o.c).length > 1 ? ', ' + tenTocDo(c) : '')}
          </h3>
          {C && !dang ? <span className="tag t-gray">{t('btPreview')}</span> : null}
          <span className="kc-l flex items-center gap-y-1.5 gap-x-3.5 flex-wrap">
            {thu ? (
              <a className={`btn btn-sm ${hoc ? 'b-o' : 'b-r'}`} data-tour-at="course-go" href={A.url.lesson(thu.id)}>
                {t('ckTry', { n: thu.no }) + ' '}
                <Icon ve="next" s={16} />
              </a>
            ) : doDang ? (
              <a className="btn btn-sm b-o" href={A.url.lesson(nx.id)}>
                {t('btGoOn', { n: nx.no }) + ' '}
                <Icon ve="next" s={16} />
              </a>
            ) : null}
            {co ? (
              <button
                type="button"
                className="btn b-link"
                data-ckinfo={c.id}
                aria-expanded={!!info[c.id]}
                onClick={(e) =>
                  giu(e.currentTarget, () => {
                    datInfo({ ...info, [c.id]: !info[c.id] });
                    datDu(false);
                  })
                }
              >
                {t(info[c.id] ? 'ckBack' : 'ckInfo')}
              </button>
            ) : null}
            {sai >= 0 ? (
              <a className="btn btn-sm b-o ws-link" data-tour-at="wrongbook" href={A.url.mistakes(c.id)}>
                <Icon ve="redo" s={15} />
                {' Sổ câu sai' + (sai ? ' ' : '')}
                {sai ? <i>{sai}</i> : null}
              </a>
            ) : null}
          </span>
        </div>
        {!co || info[c.id] ? <ChiTietChang c={c} du={du} doiDu={doiDu} /> : <DanhSachBai c={c} du={du} doiDu={doiDu} moKhoa={moKhoa} thu={!!C && !dang} />}
      </section>
    );
  };
  return (
    <>
      {!S.some((c) => c.owned) && A.afiNote ? <Html h={A.afiNote(ex)} /> : null}
      {TX.length > 1 ? <TabKhoa X={TX} ex={ex} doi={doiKhoa} /> : null}
      {hoc ? null : <DauCaKhoa ex={ex} S={S} c0={M || S[0]} bai={G.reduce((n, g) => n + A.courseTotalN(A.findCourse(maCua(g)) || g), 0)} />}
      {banDo}
      {tabs.length > 1 ? (
        <div className="row c-tabs gap-2.5 flex-wrap">
          <div className="filters" role="group" aria-label="Mục" data-tour-at="course-tabs">
            {tabs.map(([k, ten]) => (
              <button key={k} data-filter={k} aria-pressed={tab === k} onClick={(e) => giu(e.currentTarget, () => datTab(k))}>
                {ten}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {tab === 'format' ? (
        <CauTrucDe ex={ex} />
      ) : tab === 'levels' ? (
        <ThangDiem />
      ) : tab === 'lich' ? (
        kyLich === ex ? (
          <LichHoc trung={dang} />
        ) : (
          <section className="card pad flex items-center justify-between gap-y-3 gap-x-5 flex-wrap">
            <p className="m-0">{t('btLichKhacS', { kythi: kyLich, moi: ex })}</p>
            <span className="flex gap-2.5 flex-wrap">
              <button type="button" className="btn b-r" data-btlich={ex} onClick={(e) => xepTheo(e.currentTarget)}>
                {t('btLichTheo', { kythi: ex })}
              </button>
              {KX.includes(kyLich) ? (
                <button type="button" className="btn b-o" onClick={(e) => doiKhoa(kyLich, e.currentTarget)}>
                  {t('btLichXem', { kythi: kyLich })}
                </button>
              ) : null}
            </span>
          </section>
        )
      ) : M ? (
        than(M)
      ) : null}
      {duoi}
    </>
  );
}
/* Địa chỉ theo chỗ đang xem. goc: địa chỉ của trang lúc xem chặng đang học */
export const duongKhoa = (noi: Noi, goc: string) =>
  noi.tab === 'lich' && noi.ex === A.kyLich()
    ? '#/lo-trinh'
    : noi.mo && noi.ex
      ? A.url.course(noi.mo)
      : noi.ex === (kyDaCo()[0] || noi.ex)
        ? goc
        : A.url.course(noi.ex.toLowerCase());

dangKy('course', (id = '') => {
  const ky = A.examList().find((e) => e.toLowerCase() === id),
    PL = A.planned(),
    c0 = ky ? A.examCur(ky) || (PL && A.findCourse(PL.cid)) || A.trialCourse(ky) : A.findCourse(id);
  if (!c0 || (c0.altOf && !c0.owned && !A.curReady(c0) && !A.dangSoan())) return null;
  const noi: Noi = { ex: c0.exam, mo: ky ? '' : id, tab: 'all' },
    co = A.COURSES.some((c) => c.owned) && A.monthsOn();
  return {
    title: co ? 'Khóa học' : t('ckTitle', { kythi: c0.exam }),
    crumb: co ? undefined : ['#/khoa-hoc', khach() ? t('gNavFee') : 'Khóa học'],
    edit: () => '#/soan/khoa-hoc/' + (noi.mo || (A.examCur(noi.ex) || c0).id),
    path: () => (noi.ex !== c0.exam || noi.tab === 'lich' ? duongKhoa(noi, '#/khoa-hoc') : ky && !noi.mo ? A.url.course(id) : A.url.course(noi.mo || (A.examCur(noi.ex) || c0).id)),
    than: <TrangKhoa ex0={c0.exam} mo0={ky ? '' : c0.id} xem={ky ? undefined : id} noi={noi} />,
  };
});
/* Link Lộ trình cũ, thẻ Lộ trình ở Trang chủ, thông báo: mở thẻ Lịch học */
dangKy('plan', () => {
  if (!A.hien('lotrinh')) return { title: t('btTabLich'), crumb: ['#/', 'Trang chủ'], edit: () => '#/chu-giao-dien', than: <KhoaLoTrinh /> };
  const ex = A.kyLich(),
    noi: Noi = { ex, mo: '', tab: 'lich' };
  return { title: 'Khóa học', edit: () => '#/quy-tac-hoc', path: () => duongKhoa(noi, '#/khoa-hoc'), than: <TrangKhoa ex0={ex} mo0="" tab0="lich" noi={noi} /> };
});
