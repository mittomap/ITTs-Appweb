import { useLayoutEffect, useState, type ReactNode } from 'react';
import { A, type KhoaHoc } from '../nen/app';
import { IcMua, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';
import { ChiTietChang, DanhSachBai, ThongTinNhanh } from './bai';
import { xongChang } from './the';

/* Trang khóa của một kỳ thi, bố cục theo mẫu anh gửi 31/12/2026: khối đầu trang gọn có thẻ bên phải (giá hoặc việc học tiếp), ba tab gạch chân, rồi hai cột:
   trái là hàng chọn chặng, hàng chọn tốc độ, bốn ô thông tin; phải là danh sách bài. Dưới cùng là phần kể kỹ về chặng. Điện thoại xếp dọc: chọn, danh sách bài, phần kể kỹ.
   Địa chỉ: #/khoa-hoc/<mã chặng> mở trang này với đúng chặng, đúng tốc độ đó; #/khoa-hoc/<kỳ thi> (vd /khoa-hoc/aptis) mở chặng đang học.
   Mỗi tốc độ là một khóa riêng (A.tocDoCua). Bấm chặng khác thì giữ tốc độ đang xem; địa chỉ đổi theo, không thêm mục lịch sử.
   Khối đầu trang luôn nói về chặng ĐANG HỌC, không đổi theo chặng đang xem. Chưa mua, hết hạn: nói về cả khóa, kèm giá hoặc nút Gia hạn.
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
/* Trái: nhãn, tên, một câu. Phải: thẻ trắng giữ số liệu và nút chính */
function KhungDau({ nhan, ten, phu, nhac, the }: { nhan: ReactNode; ten: ReactNode; phu: ReactNode; nhac?: ReactNode; the: ReactNode }) {
  return (
    <section className="ck-hero grid grid-cols-[minmax(0,1fr)_minmax(320px,380px)] items-center gap-x-8 gap-y-4 px-7 py-5.5 rounded-20 max-900:grid-cols-[minmax(0,1fr)] max-640:px-4 max-640:py-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">{nhan}</div>
        <h2 className="mt-2.5 text-32 leading-[1.2] max-640:text-24">{ten}</h2>
        <p className="mt-1.5 text-16 text-ink2">{phu}</p>
        {nhac ? <p className="mt-3 text-15 text-ink2 max-640:hidden">{nhac}</p> : null}
      </div>
      {the ? <div className="ck-the flex flex-col gap-2.5 p-4.5 rounded-16 bg-card max-640:p-3.5">{the}</div> : null}
    </section>
  );
}
function DauDangHoc({ c }: { c: KhoaHoc }) {
  const nx = baiToi(c),
    cho = nx ? null : A.hocCho(c) /* hết bài đang mở: học tiếp ở tốc độ khác trong lúc chờ */,
    d = A.courseDoneN(c),
    n = A.courseTotalN(c) || 1;
  return (
    <KhungDau
      nhan={
        <>
          <span className="tag bg-card text-acI">{t('ownOn')}</span>
          <span className="tag bg-card text-ink2">{tenTocDo(c)}</span>
          <span className="tag bg-card text-ink2">{`${c.sessions} ${A.sesW(c)}, mỗi ${A.sesW(c)} ${A.sesLen(c)}`}</span>
        </>
      }
<<<<<<< HEAD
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
          <a className="btn b-r" href={A.url.course(cho.id)}>
            {t('sesSoonAltGo', cho)}
          </a>
        ) : null
=======
      ten={A.courseName(A.gocChang(c))}
      phu={c.altOf ? c.targetName : `${c.targetName} · ${c.band}`}
      the={
        <>
          <div className="flex items-baseline justify-between gap-3">
            <b className="text-17">{A.courseDoneTx(c)}</b>
            <span className="text-15 text-ink2">{Math.round((d / n) * 100)}%</span>
          </div>
          <div className="bar" aria-hidden="true">
            <i style={{ width: Math.round((d / n) * 100) + '%' }} />
          </div>
          {nx ? (
            <>
              <p className="m-0 text-15 text-ink2">
                {t('sesNext')}: <b className="text-ink">{nx.title}</b>
              </p>
              <TiepBai c="course-go" s={nx} cls="b-r gx-solid" co={18} />
            </>
          ) : cho ? (
            <a className="btn b-r gx-solid" href={'#/khoa-hoc/' + cho.id}>
              {t('sesSoonAltGo', cho)}
            </a>
          ) : null}
          <Html h={A.titles ? A.titles.hint(c.id) : ''} />
        </>
>>>>>>> origin/main
      }
    />
  );
}
/* Chưa mua, hết hạn: cả khóa, giá theo tháng hoặc Gia hạn */
function DauCaKhoa({ ex, S, c0, m }: { ex: string; S: KhoaHoc[]; c0: KhoaHoc; m: KhoaHoc }) {
  const het = S.filter((c) => A.courseAccess(c.id) === 'exp'),
    P = S.filter((c) => !c.altOf),
    B = P.flatMap((g) => A.tocDoCua(g).flatMap((o) => (o.c ? [A.courseTotalN(o.c)] : []))),
    it = Math.min(...B),
    nhieu = Math.max(...B),
    tu = (A.COURSE_INFO[(P[0] || c0).id] || {}).from,
    den = (A.COURSE_INFO[(P[P.length - 1] || c0).id] || {}).to;
  return (
    <KhungDau
      nhan={
        <>
          {het.length ? (
            <span className="tag t-red">
              <Icon ve="clock" s={13} />
              {' ' + t('mapExp')}
            </span>
          ) : khach() ? null : (
            <span className="tag t-gray">Chưa mua</span>
          )}
          <span className="tag bg-card text-acI">
            {it < nhieu
              ? t('ckSumR', { n: P.length, tu: it, den: nhieu })
              : t('ckSum', {
                  n: P.length,
                  bai: P.reduce((n, c) => n + A.courseTotalN(c), 0),
                })}
          </span>
          {tu && den ? <span className="tag bg-card text-acI">{`${ex} ${tu} → ${den}`}</span> : null}
        </>
      }
      ten={t('ckHero', { kythi: ex })}
      phu={tu && den ? t('ckHeroS', { tu, den }) : (A.EXAMS[ex] || {}).full || ''}
      nhac={het.length ? null : t('ckLook')}
      the={
        het.length ? (
          <>
            <p className="m-0 text-16 font-semibold">{t('hzExpiredS')}</p>
            <button className="btn b-r gx-solid" data-renew={(het.filter((c) => !c.altOf).pop() || het[0]).id}>
              {t('expRenewBtn')}
            </button>
          </>
        ) : A.monthsOn() && A.url.goal ? (
          <>
            <div className="ck-gia">
              <span className="text-15 font-semibold text-ink2">{t('ckGoi', { goi: A.packName(ex) })}</span>
              <Html h={A.planPrice(c0)} />
              <span className="text-14 text-mute">{t('gxFeeS')}</span>
            </div>
            <div className="flex gap-2.5 [&>.btn]:flex-auto [&>.btn]:justify-center [&>.btn]:px-3 [&_svg]:flex-none [&>.btn]:whitespace-nowrap max-380:flex-col">
              <a className="btn b-r gx-solid" href={A.url.goal(ex)}>
                {t(khach() ? 'gNavFind' : 'cdMonthBtn')}
              </a>
              {A.buyMoBtn(c0, 'b-o') ? (
                <Html h={A.buyMoBtn(c0, 'b-o')} />
              ) : A.muaOn() ? null : (
                <button
                  type="button"
                  className="btn b-o"
                  data-checkout={m.id}
                  data-plan="mo:1" /* gói đúng giá ghi phía trên; có data-plan thì mở khung nhắn tư vấn viên, không thì sang Chọn lộ trình */
                >
                  <Icon ve="chat" s={16} /> {t('tvBtn')}
                </button>
              )}
            </div>
          </>
        ) : null
      }
    />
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
                    <span
                      className="row"
                      style={{
                        justifyContent: 'flex-start',
                        gap: 8,
                        flexWrap: 'nowrap',
                      }}
                    >
                      <span
                        className="ico"
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 9,
                          background: m.tint,
                          color: m.color,
                        }}
                      >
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

/* noi: chỗ ghi chặng đang mở để địa chỉ trang, nút Sửa của admin đọc theo */
function MotKhoa({ id, c0, noi }: { id: string; c0: KhoaHoc; noi: { mo: string } }) {
  useDuLieu();
  const giu = useGiuCho(),
    ex = c0.exam;
  const [mo, datMo] = useState(c0.id),
    [tab, datTab] = useState('all'),
    [hoiCu, datHoi] = useState(() => A.startNeed(ex));
  const hoi = A.startNeed(ex);
  /* vừa chọn chặng bắt đầu: mở chặng đó */
  if (hoi !== hoiCu) {
    datHoi(hoi);
    if (hoiCu) datMo((A.examCur(ex) || c0).id);
  }
  /* đang hỏi bắt đầu từ chặng nào: một chỗ chọn duy nhất ở khối hỏi, phần dưới xem trước đúng chương trình vừa chọn */
  const dangHoi = hoi ? A.startDang(ex) : '';
  if (dangHoi && dangHoi !== mo) datMo(dangHoi);
  const S = A.examStages(ex, id),
    hoc = S.some(con),
    C = hoc ? A.examCur(ex) : null,
    PL = hoc ? null : A.planned();
  useLayoutEffect(() => {
    noi.mo = mo;
    A.syncPath();
  }, [mo]);

  /* Đổi chặng, đổi tốc độ: hàng nút vừa bấm đứng yên, chỉ phần bên dưới và danh sách bài đổi */
  const xem = (cid: string, nut: Element) => giu(nut, () => datMo(cid));
  /* Về khối đầu trang: chặng mới và nút Bắt đầu Bài 1 */
  const chonHoc = (c: KhoaHoc) => {
    A.startGo(ex, c.id);
    datMo(c.id);
    datHoi(A.startNeed(ex));
    A.rerenderView();
    setTimeout(() => scrollTo({ top: 0, behavior: muot() }), 0);
  };
  const moKhoa = (i: number) => {
    const s = A.sessionsOf(mo)[i];
    if (!s) return;
    A.askSkip({ s: 'Bài ' + s.no, prev: 'Bài ' + i }).then((r) => {
      if (!r) return;
      A.openSession(s.id, r === 'all');
      A.toast(r === 'all' ? 'Đã mở toàn bộ bài học và phần' : 'Đã mở Bài ' + s.no);
      A.loc.hash = A.url.lesson(s.id);
    });
  };

  /* Đang xem chương trình khác chương trình đang học: một lần bấm là đổi chặng, tốc độ đang theo ngay tại đây (anh 24/12/2026: "chọn chặng để học, hiện giờ em để ở đâu???") */
  const chon = (c: KhoaHoc): ReactNode => {
    if (khach() || !C || hoi || C.id === c.id || !con(c) || !A.coBai(c) || !A.startValid(ex, c.id) || A.courseDoneN(c) >= A.courseTotalN(c))
      return null;
    const cung = A.gocChang(C).id === A.gocChang(c).id,
      nang = A.startLift(ex, c.id),
      noiDoi =
        t(cung ? 'spNow' : 'stNow', {
          tocdo: tenTocDo(C).toLowerCase(),
          chang: A.stageRange(A.gocChang(C)) || C.target || '',
        }) + (nang ? ' ' + t('stLift', { daura: nang }) : '');
    return (
      <>
        <button type="button" className="btn b-r gx-solid" data-ckpick={c.id} onClick={() => chonHoc(c)}>
          {cung ? t('spPick') : t('stPick') + (c.altOf ? ', ' + tenTocDo(c).toLowerCase() : '')}
        </button>
        {noiDoi ? <p className="m-0 text-15 text-ink2 flex-1 min-w-55">{noiDoi}</p> : null}
      </>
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
    return null;
  };
  /* Nhãn trên ô tốc độ: đang học, đã xong, đang theo (hết hạn), gợi ý (đã trả lời tư vấn, app có căn cứ khuyên) */
  const nhanO = (c: KhoaHoc): [string, string] | null =>
    C && C.id === c.id && !hoi
      ? ['t-red', t('ownOn')]
      : con(c) && xongChang(c)
        ? ['t-grn', t('ckDone')]
        : !C && !hoi && !khach() && c.owned && A.startOf(ex) === c.id
          ? ['t-gray', t('spFollow')]
          : PL && PL.dau && PL.cid === c.id
            ? ['t-red', t('ckSug')]
            : !A.courseHasLessons(c) && A.startThay(c.id)
              ? ['t-gray', t('stageSoon')]
              : null;
  /* Nhãn trên ô chặng */
  const nhanChang = (g: KhoaHoc, dang: boolean, mo: boolean): [string, string] | null => {
    const ac = A.courseAccess(g.id);
    return dang
      ? ['t-red', t('ownOn')]
      : !A.courseHasLessons(g) && !A.viaAlt(g.id) && !A.startThay(g.id)
        ? ['t-gray', t('stageSoon')]
        : hoc && ac === 'exp'
          ? ['t-gray', t('mapExp')]
          : hoc && ac === 'none'
            ? ['t-gray', 'Chưa mua']
            : con(g) && A.tocDoCua(g, id).some((o) => o.c && xongChang(o.c))
              ? ['t-grn', t('ckDone')]
              : mo
                ? ['t-red', t('ckPicked')]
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
  const DS = [...new Set(S.map((c) => A.gocChang(c)))],
    m = A.findCourse(mo) || c0,
    goc = A.gocChang(m),
    ten = (g: KhoaHoc) => {
      const muc = A.stageRange(g);
      return muc ? t('ckStep', { n: DS.indexOf(g) + 1 }) + ': ' + muc + (A.speedTx(g) ? ' ' + A.speedTx(g) : '') : A.courseName(g);
    };
  /* Bấm chặng khác: chặng đang học thì về đúng tốc độ đang học, không thì giữ tốc độ đang xem */
  const cuaChang = (g: KhoaHoc) => {
    if (C && !hoi && A.gocChang(C) === g) return C.id;
    const o = A.tocDoCua(g, id).find((x) => x.sp === A.speedOf(m));
    return ((o && o.c) || g).id;
  };
  const bang = () => {
    const O = A.tocDoCua(goc, id),
      dang = !!C && C.id === m.id && !hoi,
      nx = con(m) ? baiToi(m) : null,
      co = O.map((o) => o.c).filter(Boolean) as KhoaHoc[],
      /* ô trình độ chạy theo tốc độ đang học, không thì tốc độ học được nhiều nhất */
      vong = C && A.gocChang(C) === goc ? C : co.slice().sort((a, b) => A.courseProgress(b) - A.courseProgress(a))[0] || goc,
      dem = A.coBai(m) && A.mistakes && !khach() ? A.mistakes.total(m.id) : -1,
      sai = dem || hoc ? dem : -1 /* chưa mua, chưa sai câu nào: chưa cần sổ */,
      lop = (A.GOAL.classes || []).find((x) => x && x.cid === m.id),
      phi = lop && lop.fee && !m.owned ? t('spFee', { gia: A.money(lop.fee) }) : '',
      phu = hoc ? ghiChu(goc) : '',
      pick = chon(m),
      mua = nutMua(m),
      vao = nx && !dang && !pick && !hoi ? <TiepBai c="" s={nx} cls="b-o" co={16} /> : null;
    return (
      <section className="kc-s mo ck-chon card flex flex-col gap-4 p-5 max-640:gap-2.5 max-640:p-3.5" data-ckid={goc.id}>
        <div className="kc-h flex items-center gap-3.5 min-h-19 max-640:min-h-0">
          <Html h={A.oChang(vong, !!C && A.gocChang(C) === goc)} />
          <div className="kc-t min-w-0">
            <h3 className="m-0">{ten(goc)}</h3>
            <p className="mt-0.5 text-15 text-ink2">
              {[phu, phi].filter(Boolean).join(' · ')}
              <span className="max-640:hidden">{(phu || phi ? ' · ' : '') + (m.short || '')}</span>
            </p>
          </div>
        </div>
        {hoi ? null : (
          <div
            className={`ck-cs grid gap-2.5 max-640:gap-2 ${DS.length > 3 ? 'grid-cols-4 max-760:grid-cols-2' : 'grid-cols-3'}`}
            role="group"
            aria-label="Chọn chặng"
            data-tour-at="stages"
          >
            {DS.map((g, i) => {
              const nay = !!C && !hoi && A.gocChang(C) === g,
                N = nhanChang(g, nay, g === goc);
              return (
                <button
                  key={g.id}
                  type="button"
                  className="ck-c"
                  data-ckstage={g.id}
                  aria-pressed={g === goc}
                  onClick={(e) => xem(cuaChang(g), e.currentTarget)}
                >
                  <span>
                    <small>{t('ckStep', { n: i + 1 })}</small>
                    {N ? <span className={'tag ' + N[0]}>{N[1]}</span> : null}
                  </span>
                  <b>{A.stageRange(g) || g.target}</b>
                </button>
              );
            })}
          </div>
        )}
        {hoi ? null : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="text-15 font-semibold text-ink2">{t('ckSpeed')}</span>
              <Html h={A.curCmp(m.id)} />
            </div>
            <div
              className="sp-g"
              role="group"
              aria-label={t('spGroup', {
                chang: A.stageRange(goc) || goc.target || '',
              })}
              onClick={(e) => {
                const b = (e.target as Element).closest<HTMLElement>('button[data-ck]');
                if (b) xem(b.dataset.ck!, b);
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
                          chon: 1,
                          nay: !!C && !hoi && C.id === o.c.id,
                          mo: mo === o.c.id,
                          at: `data-ck="${A.esc(o.c.id)}"`,
                          nhan: nhanO(o.c),
                        }
                      : { why: 1 },
                  )}
                />
              ))}
            </div>
          </div>
        )}
        <ThongTinNhanh c={m} />
        {pick || vao || mua || sai >= 0 ? (
          <div className="flex items-center gap-x-3.5 gap-y-2.5 flex-wrap">
            {pick}
            {vao}
            {mua}
            {sai >= 0 ? (
              <a className="btn btn-sm b-o ws-link" data-tour-at="wrongbook" href={A.url.mistakes(m.id)}>
                <Icon ve="redo" s={15} />
                {' Sổ câu sai' + (sai ? ' ' : '')}
                {sai ? <i>{sai}</i> : null}
              </a>
            ) : null}
          </div>
        ) : null}
      </section>
    );
  };

  const FM = ex !== 'APTIS' ? A.examFormat(ex) || [] : [],
    tabs = [['all', t('ckTab'), 'book']].concat(
      FM.length ? [['format', 'Cấu trúc đề', 'test']] : [],
      ex === 'VSTEP' ? [['levels', 'Thang điểm', 'chart']] : [],
    );
  return (
    <>
      {!S.some((c) => c.owned) && A.afiNote ? <Html h={A.afiNote(ex)} /> : null}
      {hoi ? <Html h={A.startAsk(ex, 1)} /> : C ? <DauDangHoc c={C} /> : <DauCaKhoa ex={ex} S={S} c0={c0} m={m} />}
      {tabs.length > 1 ? (
        <div className="ck-tabs flex gap-1 overflow-x-auto" role="group" aria-label="Mục" data-tour-at="course-tabs">
          {tabs.map(([k, chu, ve]) => (
            <button key={k} type="button" data-filter={k} aria-pressed={tab === k} onClick={(e) => giu(e.currentTarget, () => datTab(k))}>
              <Icon ve={ve} s={18} />
              {chu}
            </button>
          ))}
        </div>
      ) : null}
      {tab === 'format' ? (
        <CauTrucDe ex={ex} />
      ) : tab === 'levels' ? (
        <ThangDiem />
      ) : (
        <div className="kc">
          {bang()}
          <DanhSachBai key={mo} c={m} dang={!!C && !hoi && C.id === m.id} moKhoa={moKhoa} />
          <ChiTietChang c={m} />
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
    crumb: [A.url.courses(), khach() ? t('gNavFee') : 'Khóa học'],
    edit: () => '#/soan/khoa-hoc/' + noi.mo,
    path: () => A.url.course(noi.mo),
    than: <MotKhoa id={id} c0={c0} noi={noi} />,
  };
});
