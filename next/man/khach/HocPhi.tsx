import { useMemo, useState } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho, veLai } from '../nen/man';
import { so } from '../tu-van/chung';
import { DaChon, HocPhiThang, K, OChang, SanKhau, ThanhKyThi, U, chonKy, toiTuVan } from './chung';

/* Học phí của khách (#/khoa-hoc). Anh 23/12/2026: "chưa qua tư vấn lộ trình mà vào luôn chỗ học phí, nhìn như kiểu ko biết giá này là sao, tại sao mua luôn".
   Thẻ có 2 trạng thái theo kỳ thi đang xem:
   - chưa tư vấn: giá 1 tháng → học phí gồm gì → Tư vấn lộ trình (nút chính) → Tự chọn số tháng (mở thanh trượt, nút Mua viền nhẹ) hoặc học thử;
   - đã tư vấn: lộ trình khách đã chọn (bấm sửa được) → thanh trượt đặt ở số tháng gợi ý kèm lý do → Mua (nút chính) → học phí gồm gì. */
const TU = 'itts-gx-self';
const GOM = [
  ['gxGet1', 'Mọi chặng {goi}', '{kythi} có {so} chặng, từ {tu} tới {den}.'],
  ['gxGet2', 'Đề luyện, đề thi thử', 'Đủ các phần, có bấm giờ.'],
  ['gxGet3', 'Sổ câu sai', 'Câu nào sai, app gom lại cho bạn ôn.'],
  ['gxGet4', 'Bé kèm từng câu', 'Bí chỗ nào, bấm bé để hỏi.'],
];
function HocPhiGom({ ex }: { ex: string }) {
  const L = A.pathOf(ex)
      .map((id) => A.findCourse(id))
      .filter((c) => !!c && !c.altOf),
    RG = L.map((c) => A.stageRange(c!).split(' → ')).filter((x) => x.length === 2),
    V = { kythi: ex, so: L.length, tu: RG.length ? RG[0][0] : '', den: RG.length ? RG[RG.length - 1][1] : '' };
  return (
    <div className="gx-gets">
      <b>{U('gxGetH', 'Học phí gồm')}</b>
      <ul>
        {GOM.map(([k, ten, phu], i) => (
          <li key={k}>
            <Icon ve="check" s={16} />
            <span>
              <b>{U(k + 'T', ten, { kythi: ex, goi: A.packName(ex) }) + ':'}</b>
              {' ' + U(k + 'S', phu, V) + (!i && A.termByOpen(ex) ? ' ' + A.openNote(ex) : '')}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
/* Đang có lộ trình của kỳ thi khác mà bấm Tư vấn cho kỳ thi này: cất lộ trình cũ, quay lại khi chưa trả lời câu nào thì trả lại (người duyệt bắt được 23/12/2026) */
function sangTuVan(ex: string) {
  const S = A.goalState!.get(),
    f = (S.gf || {}) as Record<string, unknown>;
  K().datBuoc('');
  K().de.luu(null);
  /* đã bấm chọn kỳ thi ở đây thì form không hỏi lại; chưa bấm thì form hỏi từ câu đầu */
  if (A.guestPicked() === ex && (S.exam !== ex || f.trong)) {
    if (S.exam && S.goal && f.goal) K().catCu({ exam: S.exam, goal: S.goal, now: S.now, tested: S.tested, nowMode: S.nowMode, gf: S.gf });
    A.goalState!.set({ exam: ex, goal: '', now: '', tested: '', nowMode: 'self', gf: Object.assign({}, f, { unsure: 0, goal: 0, now: 0 }) });
  }
  A.loc.hash = '#/tu-van';
}
function hoiZalo(ex: string) {
  const o = document.querySelector<HTMLElement>('.gx-mo'),
    ky = o ? o.dataset.ex! : ex,
    m = o ? K().thang.nay(ky, +o.dataset.gm! || 0, o.dataset.sig || '') : 0,
    P = m ? A.monthPlan(m, ky) : null;
  A.zaloAsk({
    topic: U('zsCat', 'học phí {kythi}', { kythi: ky }),
    lines: [P ? U('zsMo', 'mình đang xem gói {thang} tháng, giá {gia}', { thang: m, gia: A.money(P.price) }) : ''],
  });
}
function HocPhi() {
  useDuLieu();
  useMemo(() => K().traCu(), []);
  const giu = useGiuCho(),
    tuVan = A.goalState!.on() /* admin tắt Trang chọn lộ trình: không mời tư vấn, mở sẵn thanh số tháng */,
    [mo, datTu] = useState(() => {
      try {
        return sessionStorage.getItem(TU) === '1';
      } catch (e) {
        return false;
      }
    }),
    tu = mo || !tuVan;
  const XS = A.tuVan!.kyThi(),
    ex = chonKy(XS),
    duong = A.pathOf(ex)
      .map((id) => A.findCourse(id))
      .filter((c) => !!c)
      .map((c) => c!),
    NE = A.gfPlanNeed(ex),
    gm = A.moSug(NE),
    hpd = +(A.goalState!.get().hpd || 0) || 1.5,
    X = K().nay(),
    hop = K().changHop(ex),
    daTuVan = !!(X.ex === ex && X.goal && X.now) /* đã đủ câu trả lời để có lộ trình của kỳ thi đang xem */,
    P1 = A.monthPlan(1, ex),
    TC = A.tryCount(ex),
    eb = (A.UI_TEXT || {}).gxFeeEb;
  const cuaBan = daTuVan ? (
    <div className="gx-mine">
      <b>{U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: ex, dau: X.goal })}</b>
      <DaChon X={X} bam={toiTuVan} />
    </div>
  ) : null;
  const hocThu = (
    <a className="btn b-link" href="#/hoc-thu">
      {U('gxFeeTry', 'Học thử Bài 1 miễn phí')}
    </a>
  );
  const moTu = (nut: Element) => {
    try {
      sessionStorage.setItem(TU, tu ? '0' : '1');
    } catch (e) {
      /* trình duyệt chặn lưu: thôi */
    }
    giu(nut, () => datTu(!tu));
    if (!tu)
      setTimeout(() => {
        const o = document.querySelector('.gx-selfo');
        if (o && o.getBoundingClientRect().bottom > innerHeight - 70) o.scrollIntoView({ block: 'center' });
      }, 60);
  };
  return (
    <>
      <Html h={A.earlyBanner(!A.early())} />
      <section className="gx-paper gx-bleed gx-fhero">
        <div className="gx-in">
          <div className="gx-sech">
            <div>
              {eb ? <div className="gx-eb">{eb}</div> : null}
              <h1 className="gx-h1">{U('gxFeeH', 'Học phí {kythi}', { kythi: ex })}</h1>
              <p className="gx-lead">{U('gxFeeS', 'Mua theo tháng. Trả một lần, hết hạn không tự trừ tiền.')}</p>
            </div>
          </div>
          <div className="gx-feeg gx-feeg2">
            <div className="gx-card">
              {XS.length > 1 ? (
                <div className="gx-fex">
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
              {daTuVan && gm ? (
                <>
                  {cuaBan}
                  <HocPhiThang key={ex} ex={ex} gm={gm} N={NE} dam />
                  <p className="gx-atry">{hocThu}</p>
                  <div className="gx-sep" />
                  <HocPhiGom ex={ex} />
                </>
              ) : (
                <>
                  {P1 ? (
                    <p className="gx-one">
                      <b>{A.money(P1.price)}</b>
                      {' ' + U('moOne', 'cho 1 tháng')}
                      {A.comboPrice(A.GOAL, ex, 1) > 0 ? <small>{U('gxFeeKem', 'App kèm Mentor: {gia} cho 1 tháng', { gia: A.money(A.comboPrice(A.GOAL, ex, 1)) })}</small> : null}
                    </p>
                  ) : null}
                  <HocPhiGom ex={ex} />
                  {cuaBan}
                  <div className="gx-ask1">
                    {daTuVan || !tuVan ? null : (
                      <p>
                        <b>{U('gxFeeNoT', 'Chưa biết cần mấy tháng?')}</b>
                        {' ' + U('gxFeeNoS', 'Bạn trả lời vài câu, app tính theo trình độ và ngày thi.')}
                      </p>
                    )}
                    {tuVan ? (
                      <>
                        <button type="button" className="btn b-r gx-solid" data-gxask={ex} onClick={() => sangTuVan(ex)}>
                          {daTuVan ? U('gxHomeBuy', 'Xem lại lộ trình') : U('gNavFind', 'Tư vấn lộ trình')}
                        </button>
                        <button
                          type="button"
                          className={`btn ${tu ? 'b-link' : 'b-o'} gx-selfb`}
                          data-gxself=""
                          aria-expanded={tu}
                          onClick={(e) => moTu(e.currentTarget)}
                        >
                          {tu ? U('gxSelfX', 'Ẩn phần chọn số tháng') : U('gxSelf', 'Tự chọn số tháng')}
                        </button>
                      </>
                    ) : null}
                    {tu ? (
                      <div className="gx-selfo">
                        <HocPhiThang key={ex} ex={ex} gm={0} N={null} />
                      </div>
                    ) : null}
                    {hocThu}
                  </div>
                </>
              )}
              {A.zaloNo() ? (
                <p className="gx-fzalo">
                  <button type="button" className="btn b-link" data-gzalo="" onClick={() => hoiZalo(ex)}>
                    <Icon ve="zalo" s={16} />
                    {' ' + U('gAsk', 'Hỏi tư vấn viên qua Zalo')}
                  </button>
                </p>
              ) : null}
            </div>
            <aside className="gx-fside">
              <SanKhau c="so-cau-sai" co={80} />
            </aside>
          </div>
        </div>
      </section>
      <section className="gx-sec" aria-labelledby="gx-legs-h">
        <div className="gx-sech">
          <h2 id="gx-legs-h" className="gx-h2">
            {U('gCcTitleMo', 'Các chặng {kythi}', { kythi: ex })}
          </h2>
          <span className="muted">{U('gCcWkNote', 'Thời gian tính khi học {gio} giờ mỗi ngày', { gio: so(hpd) })}</span>
        </div>
        <div className="gx-legc">
          {duong.map((c, i) => {
            const hopVoi = (A.COURSE_INFO[c.id] || {}).fit,
              thu = A.findCourse(A.startThay(c.id)) || c /* chặng gốc chưa có bài thì thử ở tốc độ đã có bài */,
              s = A.courseHasLessons(thu) ? A.sessionsOf(thu.id)[0] : null,
              dai = U('gCcDurMo', '{buoi} bài · khoảng {tuan}', { buoi: '\u0001', tuan: A.lauTx(A.goalLegWeeks(c.id, hpd), 'con') })
                .replace('\u0001 bài', A.sesTx(c))
                .replace('\u0001', String(c.sessions));
            return (
              <OChang
                key={c.id}
                c={c}
                i={i}
                hop={hop.includes(c.id)}
                nho={
                  <>
                    <small>{dai.charAt(0).toUpperCase() + dai.slice(1)}</small>
                    {hopVoi ? <small>{U('gxFitFor', 'Hợp với: {v}', { v: hopVoi })}</small> : null}
                  </>
                }
                chan={
                  <>
                    {s ? (
                      <a href={A.url.lesson(s.id)}>
                        <Icon ve="play" s={14} />
                        {' ' + U('gxTry1', 'Học thử Bài 1')}
                      </a>
                    ) : null}
                    {(s ? '' : U('gxSoon1', 'Đang soạn bài')) + ' · '}
                    <a href={A.url.course(c.id)}>{U('gCcMoreMo', 'Xem chi tiết chặng')}</a>
                  </>
                }
              />
            );
          })}
        </div>
      </section>
      <Html h={A.tutorCard(ex)} />
      <section className="gx-sec">
        <p className="muted gx-incl">
          {TC.m
            ? U('gxIncl', 'Trước khi mua, bạn học thử miễn phí Bài 1 mỗi chặng, {luyen} đề luyện và {thithu} đề thi thử.', { thithu: TC.m, luyen: TC.p })
            : U('gxInclP', 'Trước khi mua, bạn học thử miễn phí Bài 1 mỗi chặng và {luyen} đề luyện.', { luyen: TC.p })}
        </p>
        <p className="muted">
          {U('gHaveAcc', 'Đã có tài khoản?') + ' '}
          <button type="button" className="btn b-link" data-login="">
            {U('loginBtn', 'Đăng nhập')}
          </button>
        </p>
      </section>
    </>
  );
}
dangKy('guestFee', () => ({ title: U('gfFeeT', 'Học phí'), edit: () => '#/chu-giao-dien', than: <HocPhi /> }));
