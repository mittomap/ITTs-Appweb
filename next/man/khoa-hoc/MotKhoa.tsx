import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { A, type KhoaHoc } from '../nen/app';
import { IcMua, Icon, MoDau } from '../nen/chung';
import { bacCua, BacThang, DuongNho } from '../nen/duong';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';
import { ChiTietChang, HangBai } from './bai';
import { xongChang } from './the';

/* Trang khóa của một kỳ thi (anh 23/12/2026: "học APTIS thì vào 1 chỗ là xong"): mọi chặng nằm trên một trang, chặng đang học mở sẵn, chặng khác thu gọn, bấm là mở xem.
   Địa chỉ: #/khoa-hoc/<mã chặng> mở trang này với đúng chặng đó và cuộn tới nơi; #/khoa-hoc/<kỳ thi> (vd /khoa-hoc/aptis) mở chặng đang học.
   Mỗi chặng một thẻ, dưới tên chặng luôn có 3 ô tốc độ (anh chốt 24/12/2026); mỗi tốc độ là một khóa riêng (A.tocDoCua), bấm ô nào thì hiện bài của ô đó, địa chỉ đổi theo, không thêm mục lịch sử.
   Khối đầu trang luôn nói về chặng ĐANG HỌC, không đổi theo chặng đang mở. Chưa mua, hết hạn: nói về cả khóa, kèm giá hoặc nút Gia hạn.
   Phần tính: src/js/views/khoa.js (A.examStages, A.tocDoCua, A.coBai...). Chữ: admin › Chữ trên app (ck*). Kiểm: scripts/khoa-test.js */
const t = A.uiTx,
  khach = () => !!(A.auth && A.auth.guest),
  con = (c: KhoaHoc) => A.courseAccess(c.id) === 'on',
  muot = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
const tenTocDo = (c: KhoaHoc) => A.tenTocDo(A.speedOf(c));
const baiToi = (c: KhoaHoc) => {
  const n = A.coBai(c) ? A.nextSession(c.id) : null;
  return n && !A.sessionStats(n).done ? n : null;
};
const TiepBai = ({ c, s, cls, co }: { c: string; s: { id: string; no: number }; cls: string; co: number }) => (
  <a className={'btn ' + cls} data-tour-at={c || undefined} href={A.url.lesson(s.id)}>
    {`${A.sessionStats(s as never).started ? 'Học tiếp' : 'Bắt đầu'} Bài ${s.no} `}
    <Icon ve="next" s={co} />
  </a>
);

/* ---------- Khối đầu trang ---------- */
function DauDangHoc({ ex, c, bam }: { ex: string; c: KhoaHoc; bam: (c: KhoaHoc, e: MouseEvent) => void }) {
  const nx = baiToi(c),
    cho = nx ? null : A.hocCho(c) /* hết bài đang mở: học tiếp ở tốc độ khác trong lúc chờ */,
    G = A.goalLegs(ex).L,
    at = G.findIndex((x) => x.id === c.id),
    bac = at >= 0 && G.length > 1 ? bacCua(G) : null; /* bậc thang các chặng tới mục tiêu, như thẻ ở trang Khóa học: bấm bậc nào thì mở chặng đó */
  return (
    <MoDau
      cls={'hz-c' + (bac ? ' hz-g hz-r hz-rs' : '')}
      hinh={bac ? <BacThang L={bac} dang={at} bam={bam} /> : null}
      tren={`${t('ownOn')} · ${c.sessions} ${A.sesW(c)}, ${A.sesLen(c)}/${A.curClass(c) ? 'buổi' : 'bài học'}`}
      ten={A.courseName(A.gocChang(c))}
      phu={
        <>
          <span className="block font-semibold text-ink mb-0.5">{tenTocDo(c)}</span>
          {`${c.targetName} · ${c.band}`}
        </>
      }
      giua={
        A.coBai(c) ? (
          <>
            <DuongNho c={c} cur={nx} chu={A.courseDoneTx(c)} khoa={!con(c)} />
            <Html h={A.titles ? A.titles.hint(c.id) : ''} />
          </>
        ) : null
      }
      nut={
        nx ? (
          <TiepBai c="course-go" s={nx} cls="b-r" co={18} />
        ) : cho ? (
          <a className="btn b-r" href={'#/khoa-hoc/' + cho.id}>
            {t('sesSoonAltGo', cho)}
          </a>
        ) : null
      }
    />
  );
}
/* Chưa mua, hết hạn: cả khóa, giá theo tháng hoặc Gia hạn */
function DauCaKhoa({ ex, S, c0 }: { ex: string; S: KhoaHoc[]; c0: KhoaHoc }) {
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
          <span className="tag t-gray">{t('ckSum', { n: P.length, bai: P.reduce((n, c) => n + A.courseTotalN(c), 0) })}</span>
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
function DanhSachBai({ c, du, doiDu, moKhoa }: { c: KhoaHoc; du: boolean; doiDu: (nut: Element) => void; moKhoa: (i: number) => void }) {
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
        <HangBai key={s.id} s={s} i={S.indexOf(s)} S={S} moKhoa={moKhoa} />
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

/* ---------- Cuộn tới một chặng ---------- */
const theCua = (cid: string) => {
  const g = A.gocChang(A.findCourse(cid));
  return g ? document.querySelector<HTMLElement>(`[data-ckid="${CSS.escape(g.id)}"]`) : null;
};
/* Đưa hàng tên chặng lên ngay dưới thanh trên cùng */
const toi = (cid: string, em?: boolean) => {
  const e = theCua(cid),
    bar = document.querySelector('.topbar');
  if (e)
    scrollTo({
      top: Math.max(0, scrollY + e.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 8),
      behavior: em ? muot() : 'auto',
    });
};
/* Phông chữ, ảnh tới muộn làm trang dài ngắn khác đi: trong 4 giây đầu canh lại cho đúng chỗ, học viên chạm hay cuộn thì thôi */
const giuCuon = (cid: string, conDung: () => boolean) => {
  if (!window.ResizeObserver) return;
  const EV = ['wheel', 'touchstart', 'pointerdown', 'keydown'],
    o = new ResizeObserver(() => (conDung() ? toi(cid) : thoi())),
    thoi = () => {
      o.disconnect();
      EV.forEach((n) => removeEventListener(n, thoi, true));
    };
  EV.forEach((n) => addEventListener(n, thoi, { capture: true, passive: true }));
  [document.body, document.querySelector('#view'), document.querySelector('.topbar')].forEach((e) => e && o.observe(e));
  setTimeout(thoi, 4000);
};

/* noi: chỗ ghi chặng đang mở để địa chỉ trang, nút Sửa của admin đọc theo */
function MotKhoa({ id, theoKy, c0, noi }: { id: string; theoKy: boolean; c0: KhoaHoc; noi: { mo: string } }) {
  useDuLieu();
  const giu = useGiuCho(),
    ex = c0.exam;
  const [mo, datMo] = useState(c0.id),
    [tab, datTab] = useState('all'),
    [du, datDu] = useState(false),
    [info, datInfo] = useState<Record<string, boolean>>({}),
    [hoiCu, datHoi] = useState(() => A.startNeed(ex));
  const hoi = A.startNeed(ex);
  /* vừa chọn chặng bắt đầu: mở chặng đó */
  if (hoi !== hoiCu) {
    datHoi(hoi);
    if (hoiCu) datMo((A.examCur(ex) || c0).id);
  }
  const S = A.examStages(ex, id),
    hoc = S.some(con),
    C = hoc ? A.examCur(ex) : null;

  const nay = useRef(mo);
  useLayoutEffect(() => {
    nay.current = mo;
    if (mo) noi.mo = mo;
    A.syncPath();
  }, [mo]);
  /* Vào bằng link của chặng khác chặng đang học: cuộn tới chặng đó. Bấm Quay lại thì app đã trả chỗ cuộn cũ, để yên */
  useEffect(() => {
    const dau = C ? C.id : (S[0] || { id: '' }).id;
    if (mo === dau || (C && A.gocChang(C) === A.gocChang(A.findCourse(mo)!) && S[0] === A.gocChang(C)) || (hoi && theoKy)) return;
    const h = setTimeout(() => {
      const e = theCua(mo);
      if (scrollY > 4 || !e || (!C && e.getBoundingClientRect().top < innerHeight * 0.65)) return; /* chưa mua: chặng đã thấy trên màn thì giữ giá ở đầu trang */
      toi(mo);
      giuCuon(mo, () => nay.current === mo && !!document.querySelector('.kc-s.mo'));
      e.classList.add('toi');
      setTimeout(() => e.classList.remove('toi'), 1800);
    }, 0);
    return () => clearTimeout(h);
  }, []);

  /* Bấm ô tốc độ: đổi tốc độ trong cùng chặng thì hàng ô đứng yên, chỉ danh sách bài bên dưới đổi */
  const moO = (cid: string, nut: Element) => {
    const moi = mo !== cid,
      cung = !!mo && A.gocChang(A.findCourse(mo)!) === A.gocChang(A.findCourse(cid)!);
    giu(nut, () => {
      datMo(moi ? cid : '');
      datDu(false);
    });
    if (moi && !cung) setTimeout(() => toi(cid, true), 0);
  };
  /* Bậc thang: mở tại chỗ như bấm tên chặng, không thêm bước Quay lại. Đang ở thẻ khác hoặc mở thẻ trình duyệt mới thì đi như liên kết thường */
  const bamBac = (c: KhoaHoc, e: MouseEvent) => {
    const o = document.querySelector(`button[data-ck="${CSS.escape(c.id)}"]`);
    if (!o || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (mo === c.id) toi(mo, true);
    else moO(c.id, o);
  };
  /* Về khối đầu trang: chặng mới và nút Bắt đầu Bài 1 */
  const chonHoc = (c: KhoaHoc) => {
    A.startGo(ex, c.id);
    datMo(c.id);
    datDu(false);
    datHoi(A.startNeed(ex));
    A.rerenderView();
    setTimeout(() => scrollTo({ top: 0, behavior: muot() }), 0);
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

  /* ---------- Thân một chặng ---------- */
  /* Mở chương trình khác chương trình đang học: một lần bấm là đổi chặng, tốc độ đang theo ngay tại đây (anh 24/12/2026: "chọn chặng để học, hiện giờ em để ở đâu???") */
  const chon = (c: KhoaHoc): ReactNode => {
    if (khach() || !C || (C.id === c.id && !hoi) || !con(c) || !A.coBai(c) || !A.startValid(ex, c.id) || A.courseDoneN(c) >= A.courseTotalN(c))
      return null;
    const cung = !hoi && A.gocChang(C).id === A.gocChang(c).id,
      nang = A.startLift(ex, c.id);
    return (
      <div className="kc-ch flex items-center justify-between gap-y-2.5 gap-x-4 max-760:flex-col max-760:items-stretch [&_p]:m-0 [&_p]:text-ink2">
        <p>
          {(hoi
            ? c.short || ''
            : t(cung ? 'spNow' : 'stNow', { tocdo: tenTocDo(C).toLowerCase(), chang: A.stageRange(A.gocChang(C)) || C.target || '' })) +
            (nang ? ' ' + t('stLift', { daura: nang }) : '')}
        </p>
        <button type="button" className="btn btn-sm b-r" data-ckpick={c.id} onClick={() => chonHoc(c)}>
          {cung ? t('spPick') : t('stPick') + (c.altOf ? ', ' + tenTocDo(c).toLowerCase() : '')}
        </button>
      </div>
    );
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
    if (hoc) {
      const h = A.buyMoBtn(c, 'btn-sm b-o');
      return h ? (
        <Html h={h} />
      ) : A.url.goal ? (
        <a className="btn btn-sm b-o" href={A.url.goal(ex)}>
          {t('cdMonthBtn')}
        </a>
      ) : null;
    }
    /* vào thẳng chặng ở dưới: khối giá đã cuộn khỏi màn nên có một lối chữ sang tư vấn. Hai chặng đầu vẫn thấy khối giá */
    return S.filter((x) => !x.altOf).findIndex((x) => x.id === A.gocChang(c).id) > 1 ? (
      <a className="btn b-link" href={A.url.goal(ex)}>
        {t(khach() ? 'gNavFind' : 'cdMonthBtn')}
      </a>
    ) : null;
  };
  const than = (c: KhoaHoc) => {
    const co = A.coBai(c),
      dang = !!C && C.id === c.id,
      nx = con(c) ? baiToi(c) : null,
      /* bài học thử còn chưa làm của chặng chưa có quyền học */
      thu = con(c) ? null : A.sessionsOf(c.id).find((s) => A.sessionOpen(c.id, s.id) && !A.sessionStats(s).done),
      sai = co && A.mistakes && !khach() ? A.mistakes.total(c.id) : -1,
      pick = chon(c),
      lop = (A.GOAL.classes || []).find((x) => x && x.cid === c.id),
      phi = lop && lop.fee && !c.owned ? t('spFee', { gia: A.money(lop.fee) }) : '';
    const vao =
        nx && !dang && !pick ? (
          <TiepBai c="" s={nx} cls="btn-sm b-o" co={16} />
        ) : thu ? (
          <a className={`btn btn-sm ${hoc ? 'b-o' : 'b-r'}`} data-tour-at="course-go" href={A.url.lesson(thu.id)}>
            {t('ckTry', { n: thu.no }) + ' '}
            <Icon ve="next" s={16} />
          </a>
        ) : null,
      mua = nutMua(c);
    return (
      <div className="kc-b flex flex-col gap-3.5 px-5 pt-3.5 pb-5 [border-top:1px_solid_var(--line)] max-640:px-2.5 max-640:pt-3 max-640:pb-3.5" id={'kc-b-' + c.id}>
        <p className="m-0 text-ink2 hidden max-1100:block">
          {dang && !hoi ? (
            <>
              <span className="tag t-red">{t('ownOn')}</span>{' '}
            </>
          ) : null}
          {A.paceWhy(c)}
        </p>
        {pick}
        {dang || pick ? null : <p className="m-0 text-ink2">{[c.short, phi].filter(Boolean).join(' ')}</p>}
        {!dang && co && con(c) && A.courseDoneN(c) ? (
          <>
            <DuongNho c={c} cur={nx} chu="" anChu />
            <Html h={A.titles ? A.titles.hint(c.id) : ''} />
          </>
        ) : null}
        {vao || mua || co || sai >= 0 ? (
          <div className="flex items-center gap-2.5 flex-wrap">
            {vao}
            {mua}
            <span className="kc-l flex items-center gap-y-1.5 gap-x-3.5 flex-wrap ml-auto first:ml-0 max-640:ml-0">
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
        ) : null}
        {!co || info[c.id] ? <ChiTietChang c={c} du={du} doiDu={doiDu} /> : <DanhSachBai c={c} du={du} doiDu={doiDu} moKhoa={moKhoa} />}
      </div>
    );
  };
  /* Nhãn trong ô tốc độ: đang học, đã xong. Nhãn cả chặng: hết hạn, chưa mua, đang soạn */
  const nhanO = (c: KhoaHoc): [string, string] | null =>
    C && C.id === c.id && !hoi
      ? ['t-red', t('ownOn')]
      : con(c) && xongChang(c)
        ? ['t-grn', t('ckDone')]
        : !C && !hoi && !khach() && c.owned && A.startOf(ex) === c.id
          ? ['t-gray', t('spFollow')]
          : !A.courseHasLessons(c) && A.startThay(c.id)
            ? ['t-gray', t('stageSoon')]
            : null;
  const nhanChang = (g: KhoaHoc): [string, string] | null => {
    const ac = A.courseAccess(g.id);
    return !A.courseHasLessons(g) && !A.viaAlt(g.id) && !A.startThay(g.id)
      ? ['t-gray', t('stageSoon')]
      : hoc && ac === 'exp'
        ? ['t-red', t('mapExp')]
        : hoc && ac === 'none'
          ? ['t-gray', 'Chưa mua']
          : null;
  };
  /* Dòng phụ của một chặng: trước mức bắt đầu, sau mục tiêu */
  const ghiChu = (c: KhoaHoc) => {
    const G = A.goalLegs(ex),
      P = A.pathOf(ex),
      rk = (x: KhoaHoc) => P.indexOf(x.altOf || x.id),
      R = G.L.map(rk),
      v = rk(c);
    if (!R.length || v < 0 || G.L.some((x) => x.id === c.id || x.altOf === c.id)) return '';
    return v > Math.max(...R) ? t('ownPast', { daura: G.goal }) : v < Math.min(...R) ? t('ownPre') : '';
  };
  const chang = (g: KhoaHoc) => {
    const O = A.tocDoCua(g, id),
      co = O.map((o) => o.c).filter(Boolean) as KhoaHoc[],
      m = co.find((c) => c.id === mo),
      dang = !!C && !hoi && co.some((c) => c.id === C.id),
      N = nhanChang(g),
      phu = hoc ? ghiChu(g) : '',
      muc = A.stageRange(g),
      nguon = A.nguonChang ? A.nguonChang(g) : '';
    /* ô trình độ chạy theo tốc độ đang học, không thì tốc độ học được nhiều nhất */
    const vong = dang ? C! : co.slice().sort((a, b) => A.courseProgress(b) - A.courseProgress(a))[0];
    return (
      <section key={g.id} className={`kc-s rounded-18 scroll-mt-18 bg-card [box-shadow:0_1px_0_var(--line2),0_0_0_1px_var(--line)]${m ? ' mo' : ''}${dang ? ' on' : ''}`} data-ckid={g.id}>
        <div className="kc-h">
          <Html h={A.oChang(vong, dang)} />
          <h3 className="kc-t flex-1 min-w-0 flex flex-col gap-0.25 m-0 [font:inherit] max-640:[&_small]:text-13 max-640:[&_b]:text-[16.5px]">
            <b>
              {(muc ? t('ownStage', { chang: muc }) + (A.speedTx(g) ? ' ' + A.speedTx(g) : '') : A.courseName(g)) + (nguon ? ' ' : '')}
              <Html h={nguon} />
            </b>
            {phu ? <small>{phu}</small> : null}
          </h3>
          {N ? <span className={'tag ' + N[0]}>{N[1]}</span> : null}
        </div>
        <div
          className="sp-g"
          role="group"
          aria-label={t('spGroup', { chang: muc || g.target || '' })}
          onClick={(e) => {
            const b = (e.target as Element).closest<HTMLElement>('button[data-ck]');
            if (b) moO(b.dataset.ck!, b);
          }}
        >
          {O.map((o) => (
            <Html
              key={o.sp}
              h={A.oTocDo(
                o,
                o.c
                  ? {
                      why: 1,
                      nay: dang && C!.id === o.c.id,
                      mo: mo === o.c.id,
                      at: `data-ck="${A.esc(o.c.id)}"`,
                      id: 'kc-b-' + A.esc(o.c.id),
                      nhan: nhanO(o.c),
                    }
                  : { why: 1 },
              )}
            />
          ))}
        </div>
        {m ? than(m) : null}
      </section>
    );
  };

  const FM = ex !== 'APTIS' ? A.examFormat(ex) || [] : [],
    tabs = [['all', t('ckTab')]].concat(FM.length ? [['format', 'Cấu trúc đề']] : [], ex === 'VSTEP' ? [['levels', 'Thang điểm']] : []);
  return (
    <>
      {!S.some((c) => c.owned) && A.afiNote ? <Html h={A.afiNote(ex)} /> : null}
      {hoi ? <Html h={A.startAsk(ex, 1)} /> : C ? <DauDangHoc ex={ex} c={C} bam={bamBac} /> : <DauCaKhoa ex={ex} S={S} c0={c0} />}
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
      ) : (
        <div className="kc flex flex-col gap-3" data-tour-at="stages">
          {[...new Set(S.map((c) => A.gocChang(c)))].map(chang)}
        </div>
      )}
    </>
  );
}

dangKy('course', (id = '') => {
  const ky = A.examList().find((e) => e.toLowerCase() === id),
    PL = A.planned(),
    c0 = ky ? A.examCur(ky) || (PL && A.findCourse(PL.cid)) || A.trialCourse(ky) : A.findCourse(id);
  if (!c0 || (c0.altOf && !c0.owned && !A.curReady(c0) && !A.dangSoan())) return null;
  const noi = { mo: c0.id };
  return {
    title: t('ckTitle', { kythi: c0.exam }),
    crumb: ['#/khoa-hoc', khach() ? t('gNavFee') : 'Khóa học'],
    edit: () => '#/soan/khoa-hoc/' + noi.mo,
    path: () => A.url.course(noi.mo),
    than: <MotKhoa id={id} theoKy={!!ky} c0={c0} noi={noi} />,
  };
});
