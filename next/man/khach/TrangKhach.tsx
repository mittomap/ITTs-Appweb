import { useMemo, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';
import { useDuLieu, veLai } from '../nen/man';
import { muot } from '../tu-van/chung';
import { DienThoai, Hinh, K, SanKhau, U, canhKy, toiTuVan, type Canh } from './chung';

/* Trang chủ khách, màn mở đầu (22/12/2026, anh: "app lúc chưa đăng nhập cần phải tạo được ấn tượng"; rồi chê bản làm thử một câu: "còn gì khác có giá trị cho khách lần đầu vào ko???").
   Giá trị cho người mới vào: biết ngay mình cần học gì, mất bao lâu, tốn bao nhiêu. Chọn kỳ thi, mức cần đạt, mức đang có là ra lộ trình (các chặng, số tuần, học phí),
   cùng nguồn số với Tư vấn. Lựa chọn ghi vào A.goalState như câu trả lời Tư vấn, chỉ khi khách bấm (giá trị gợi sẵn không tính là đã trả lời).
   Bé là nhân vật chính, nói lộ trình bằng giọng của mình; đổi bé thì cả màn đổi màu */
type Muc = [string, string, string?];
/* Câu đang hỏi: thẻ to (chữ lớn là mức, dòng nhỏ là nghĩa của mức). Câu đã trả lời thu thành một hàng ở trên */
function TheTo({ k, ds, ten, bam }: { k: string; ds: Muc[]; ten: string; bam: (v: string, nut: Element) => void }) {
  return (
    <>
      <p className="gx-oq">{ten}</p>
      <div className={'gx-big' + (ds.length > 4 ? ' n5' : ds.length > 3 ? ' n4' : '')} role="radiogroup" aria-label={ten}>
        {ds.map((x) => (
          <button key={x[0]} type="button" role="radio" aria-checked="false" {...{ ['data-' + k]: x[0] }} onClick={(e) => bam(x[0], e.currentTarget)}>
            <b>{x[1]}</b>
            {x[2] ? <span>{x[2]}</span> : null}
          </button>
        ))}
      </div>
    </>
  );
}
/* Câu đã trả lời: vẫn hiện đủ lựa chọn trên một hàng gọn, lựa chọn đang chọn nổi hẳn (nền đậm, dấu chọn), bấm cái khác là đổi ngay và tính lại (docs/10 mục 51) */
function HangDaChon({ k, ds, ten, nay, bam }: { k: string; ds: Muc[]; ten: string; nay: string; bam: (v: string, nut: Element) => void }) {
  return (
    <div className="gx-orow2">
      <span className="gx-oq2">{ten}</span>
      <div className="gx-pills" role="radiogroup" aria-label={ten}>
        {ds.map((x) => (
          <button key={x[0]} type="button" role="radio" aria-checked={x[0] === nay} {...{ ['data-' + k]: x[0] }} onClick={(e) => bam(x[0], e.currentTarget)}>
            {x[0] === nay ? <Icon ve="check" s={14} /> : null}
            {x[1]}
          </button>
        ))}
      </div>
    </div>
  );
}
const gon = (t: string) => {
  const v = t.replace(/^(Mới bắt đầu, |Khoảng |Đã có )/, '');
  return v.charAt(0).toUpperCase() + v.slice(1);
};
const khoangMuc = (e: string) => {
  const L = A.goalState!.goals(e).map((g) => g[0]);
  return L.length > 2 ? U('gxExRange', '{a} đến {b}', { a: L[0], b: L[L.length - 1] }) : L.join(', ');
};
/* Chọn xong câu cuối thì đưa kết quả vào tầm mắt (điện thoại) */
const hienKetQua = () =>
  setTimeout(() => {
    const o = document.querySelector<HTMLElement>('.gx-oroute .gx-oout');
    if (o && o.getBoundingClientRect().bottom > innerHeight - 70)
      o.scrollIntoView({ block: o.offsetHeight > innerHeight - 200 ? 'start' : 'center', behavior: muot() });
  }, 60);
/* Từ thẻ lộ trình ở Trang chủ khách tới thẳng gói gợi ý: câu chưa trả lời lấy đúng số thẻ đang tính (giờ học đang hiện, chưa có lịch thi), khách đổi lại được ở màn kết quả */
const xemGoi = (hpd: number) => {
  const X = K().nay();
  if (!X.hpd) datGf({ hpd }, { hpd: 1 });
  if (X.when === '') datGf({ whenMode: 'none' }, { when: 1 });
  toiTuVan('res');
};
const datGf = (p: Record<string, unknown>, f: Record<string, unknown>) =>
  A.goalState!.set(Object.assign(p, { gf: Object.assign({}, A.goalState!.get().gf || {}, f) }));
/* Mỗi lần chọn = trả lời luôn câu đó của Tư vấn */
function chonKyThi(e: string) {
  A.store.get().gExam = e;
  A.store.save();
  A.setGuestExam(e);
  if (A.goalState!.get().exam !== e) datGf({ exam: e, goal: '', now: '', tested: '', nowMode: 'self' }, { goal: 0, now: 0 });
}
function chonDauRa(v: string) {
  const O = K().moDau(),
    LD = A.goalState!.ladder(O.ex),
    bac = (x: string) => LD.findIndex((l) => l[0] === x),
    hoiLai = O.now && bac(v) > 0 && bac(O.now) >= bac(v); /* đổi đầu ra thấp hơn mức đang có: hỏi lại mức đang có */
  datGf(Object.assign({ exam: O.ex, goal: v }, hoiLai ? { now: '', tested: '', nowMode: 'self' } : {}), Object.assign({ goal: 1 }, hoiLai ? { now: 0 } : {}));
  hienKetQua();
}
function chonDangO(v: string) {
  datGf({ exam: K().moDau().ex, now: v, nowMode: 'self' }, { now: 1 });
  hienKetQua();
}

function MoDauKhach() {
  const X = K().nay(),
    O = K().moDau(),
    { XS, ex, GL, NL, goal, now, hpd, hpdOn } = O,
    du = !!(ex && goal && now),
    f = (O.S.gf || {}) as Record<string, unknown>,
    R = du
      ? A.goalState!.run(
          Object.assign({}, O.S, {
            exam: ex,
            goal,
            now,
            nowMode: O.S.nowMode === 'test' && O.S.tested === now ? 'test' : 'self',
            hpd,
            whenMode: f.when ? O.S.whenMode : 'none',
            picks: null,
            plan: null,
          }),
        )
      : null,
    ok = !!(R && R.ok),
    /* Một nguồn số với Tư vấn: số tuần ở đúng số giờ đang chọn (R.ownW), chặng chia theo số đó, số tháng = số gợi ý chung */
    RW = R && ok ? (R.cls ? R.weeks : R.ownW || R.weeks) : 0,
    ids = R && ok ? [...new Set(R.courses.map((c) => c.id))] : [],
    SP = R && ok ? A.goalSplit(Object.assign({}, R, { weeks: RW })) : [],
    tuan = (id: string) => (SP.find((x) => x.id === id) || { weeks: 0 }).weeks,
    gm = R && ok && !R.cls ? +(R.sugMonths || (R.plan || {}).months || 0) : 0,
    P = gm ? (R!.plan && +(R!.plan.months || 0) === gm ? R!.plan : A.monthPlan(gm, ex)) : null /* giá đúng gói của R (theo đầu ra, có Early bird) như Tư vấn */,
    tuHoc = ok && !!ids.length && !R!.cls,
    raLoTrinh = du && ok && !R!.cls;
  /* chặng đầu bắt đầu từ mức đang có (TOEIC 300 → 450), cùng cách ghi với Tư vấn */
  const tenChang = (id: string, i: number) => {
    const I = A.COURSE_INFO[id];
    return i === 0 && R!.nowFrom && I && I.to ? R!.nowFrom + ' → ' + I.to : K().chang(id);
  };
  const lam = (g: (v: string) => void) => (v: string, nut: Element) => {
    g(v);
    veLai(nut);
  };
  const tenNay = (v: string) => (NL.find((x) => x[0] === v) || [])[2] || v;
  const hoi = !ex ? (
    <TheTo k="gxoex" ds={XS.map((e): Muc => [e, e, khoangMuc(e)])} ten={U('gExamQ', 'Bạn thi gì?')} bam={lam(chonKyThi)} />
  ) : !goal ? (
    <TheTo k="gxog" ds={GL.map((g): Muc => [g[0], g[0], g[1] || ''])} ten={U('gxOpenGoalQ', 'Bạn cần đạt mức nào?')} bam={lam(chonDauRa)} />
  ) : !now ? (
    <TheTo k="gxon" ds={NL.map((x): Muc => [x[0], x[2] || x[0], gon(x[1])])} ten={U('gxOpenNowQ', 'Bây giờ bạn đang ở mức nào?')} bam={lam(chonDangO)} />
  ) : ok && !R!.cls ? (
    <div className="gx-orow">
      <span>{U('gxOpenHpd', 'Mỗi ngày bạn học được')}</span>
      <div className={'sh-seg gx-oseg' + (hpdOn ? '' : ' gx-osug')} role="radiogroup" aria-label={U('gxOpenHpd', 'Mỗi ngày bạn học được')}>
        {K()
          .gio()
          .map((h) => (
            <button
              key={h[0]}
              type="button"
              role="radio"
              data-gxoh={h[0]}
              aria-checked={h[0] === hpd}
              onClick={(e) => lam((v) => datGf({ hpd: +v }, { hpd: 1 }))(String(h[0]), e.currentTarget)}
            >
              {h[1]}
            </button>
          ))}
      </div>
      {hpdOn ? null : <p className="gx-ohint">{U('gxOpenHpdS', 'Đang tính theo mức nhiều bạn chọn, bấm để đổi')}</p>}
    </div>
  ) : null;
  const gioTx = K().tenGio(hpd);
  const lo: ReactNode = !du ? null : !ids.length ? (
    <p className="gx-onote">{U('gxOpenNoRoute', 'Mức này cần tư vấn riêng. Bạn trả lời thêm vài câu để app tính kỹ hơn nhé.')}</p>
  ) : R!.cls ? (
    <p className="gx-onote">{U('gxOpenCls', 'Cấp tốc là lớp có giáo viên. Tư vấn viên sẽ báo lịch học.')}</p>
  ) : (
    <div className="gx-oout" aria-live="polite">
      <div className="gx-owk">
        <b>{U('gxOpenWk', '{tuan}', { tuan: A.lauR(R!) })}</b>
        <span>{U('gxOpenWkS', 'mỗi ngày học {gio}', { gio: gioTx })}</span>
      </div>
      <ol className="gx-olegs">
        {ids.map((id, i) => (
          <li key={id} style={kieu({ '--w': tuan(id) || 1 })}>
            <b>{U('gfLeg', 'Chặng {ten}', { ten: tenChang(id, i) })}</b>
            {tuan(id) ? <span>{U('gfLegW', 'khoảng {tuan}', { tuan: A.lauTx(tuan(id), 'con') })}</span> : null}
          </li>
        ))}
        {tuan('mock') ? (
          <li className="mk" style={kieu({ '--w': tuan('mock') })}>
            <b>{U('gxOpenMock', 'Luyện đề')}</b>
            <span>{U('gfLegW', 'khoảng {tuan}', { tuan: A.lauTx(tuan('mock'), 'con') })}</span>
          </li>
        ) : null}
      </ol>
      {R!.W && RW > R!.W ? (
        <p className="gx-olate">
          {U('gxOpenLate', 'Bạn thi sau {w}. Gói gợi ý có cách học hợp với ngày thi này.', { w: A.goalWhenTx(R!.W!) })}
        </p>
      ) : null}
      {P ? (
        <div className="gx-ofee">
          <span>{U('gxOpenFee', 'Học phí {thang} tháng', { thang: gm })}</span>
          <b>{A.money(P.price || 0)}</b>
        </div>
      ) : null}
    </div>
  );
  const V = { co: tenNay(now), dau: goal, tuan: R ? A.lauR(R) : '' },
    loi = !ex
      ? ''
      : du && tuHoc
        ? U('gxOpenSay2', 'Từ {co} lên {dau} mất khoảng {tuan}. Bạn xem gói gợi ý bên dưới nha!', V)
        : !goal
          ? U('gxOpenAsk2', 'Bạn cần đạt mức nào của {kythi}?', { kythi: ex })
          : !now
            ? U('gxOpenAsk3', 'Còn bây giờ bạn đang ở mức nào?')
            : U('gxOpenAsk4', 'Mức này cần tư vấn kỹ hơn một chút nha.'),
    hang: ReactNode[] = [];
  if (XS.length > 1 && ex) hang.push(<HangDaChon key="ex" k="gxoex" ds={XS.map((e): Muc => [e, e])} ten={U('gxRowEx', 'Kỳ thi')} nay={ex} bam={lam(chonKyThi)} />);
  if (goal && GL.length > 1) hang.push(<HangDaChon key="g" k="gxog" ds={GL.map((g): Muc => [g[0], g[0]])} ten={U('gxRowGoal', 'Cần đạt')} nay={goal} bam={lam(chonDauRa)} />);
  if (now && NL.length > 1) hang.push(<HangDaChon key="n" k="gxon" ds={NL.map((x): Muc => [x[0], x[2] || x[0]])} ten={U('gxRowNow', 'Đang ở')} nay={now} bam={lam(chonDangO)} />);
  return (
    <section className={'gx-open gx-bleed' + (du ? ' is-done' : '')} aria-labelledby="gx-open-h">
      <div className="gx-in gx-og">
        <div className="gx-ohost">
          <div className="gx-eb">{U('gxOpenTop', 'Luyện thi {ds}', { ds: XS.join(' · ') })}</div>
          <h1 id="gx-open-h" className="gx-h1">
            {U('gxOpenH', 'Học từng bài, có bé kèm từng câu')}
          </h1>
          <p className="gx-olead">
            <span className="gx-ol-l">
              {U('gxOpenLead', 'Bài học, đề thi thử, sổ câu sai trong một app. Chọn kỳ thi, mức cần đạt, mức đang có là biết bạn cần học bao lâu, hết bao nhiêu.')}
            </span>
            <span className="gx-ol-s">{U('gxOpenLeadM', 'Bài học, thi thử, sổ câu sai trong một app.')}</span>
          </p>
          <div className="gx-oroute">
            <div className="gx-opts3">
              {hang.length ? <div className="gx-anss">{hang}</div> : null}
              {hoi}
            </div>
            {du ? (
              <div className="gx-ores2 gx-rise">
                {lo}
                <div className="gx-oacts">
                  {/* đang tư vấn thì nút chính dẫn tới gói gợi ý, không có Học thử (anh 28/12/2026) */}
                  {raLoTrinh ? (
                    <button type="button" className="btn b-r gx-solid" data-gxgoi="" onClick={() => xemGoi(hpd)}>
                      {U('gxOpenPack', 'Xem gói gợi ý cho bạn') + ' '}
                      <Icon ve="next" s={16} />
                    </button>
                  ) : null}
                  {X.done && raLoTrinh ? null : (
                    <button
                      type="button"
                      className={'btn ' + (raLoTrinh ? 'b-link' : 'b-r gx-solid')}
                      data-gxroute=""
                      onClick={() => {
                        const X1 = K().nay();
                        K().datBuoc(X1.done ? 'res' : X1.left[0]);
                        A.loc.hash = '#/tu-van';
                      }}
                    >
                      {U('gxOpenMore', 'Tính theo ngày thi của bạn')}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <p className="gx-owait">{U('gxOpenWait', 'Chưa cần tài khoản, khoảng 30 giây.')}</p>
            )}
          </div>
          {/* khách quay lại: Tư vấn đang dở hoặc đã xong. Chỉ khi khách đã trả lời ở Tư vấn câu mà thẻ không hỏi (ngày thi) */}
          {!du && X.ex && (X.done || f.when) ? (
            <div className="gx-ofoot">
              <button type="button" className="btn b-link gx-ocont" data-gxstep={X.done ? 'res' : X.left[0]} onClick={() => toiTuVan(X.done ? 'res' : X.left[0])}>
                {X.done ? U('gxOpenRes', 'Xem lại lộ trình đầy đủ của bạn') : U('gxOpenCont', 'Xem tiếp lộ trình của bạn')}
              </button>
            </div>
          ) : null}
        </div>
        <div className="gx-ostage">
          <SanKhau c={raLoTrinh ? 'lo-trinh' : canhKy(ex)} loi={loi} mat={du && ok ? 'win' : 'ok'} />
          <p className="gx-ocap">
            {raLoTrinh ? U('gxCapLt', 'Lộ trình thật trong app của một bạn đang học') : U('gxCap', 'Quay từ app thật, không phải hình minh họa')}
          </p>
          <div className="gx-opick">
            <Html h={A.buddyChips()} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Mở app ra là thấy gì: 3 ô clip (bấm là sang Học thử) + dải tối "Xem app của một bạn đang học" */
export function XemAppMau({ id, muiTen }: { id?: string; muiTen?: boolean }) {
  return (
    <div className={'gx-demo' + (id ? ' gx-thu' : '')}>
      <Hinh mood="ok" s={64} />
      <div>
        <b id={id}>{id ? U('tryCardT', 'Xem app của một bạn đang học') : U('tryOpenLink', 'Xem app của một bạn đang học')}</b>
        <span>{U('tryOpenS', 'Tiến độ, bài hôm nay, Hỏi Mentor. Không cần tài khoản.')}</span>
      </div>
      {A.tryCan() ? (
        <button type="button" className="btn b-r gx-solid" data-trystart="">
          {U('tryCardBtn', 'Xem thử') + (muiTen ? ' ' : '')}
          {muiTen ? <Icon ve="next" s={16} /> : null}
        </button>
      ) : (
        <a className="btn b-r gx-solid" href="#/hoc-thu">
          {U('gxSkipTry', 'Học thử ngay')}
        </a>
      )}
    </div>
  );
}
function TrongApp({ coToeic }: { coToeic: boolean }) {
  const DS: { c: Canh; k: string; ten: string; phu: string; href: string; ky?: string }[] = [
    coToeic
      ? { c: 'video-hoi', k: 'gxShow1', ten: 'Video tương tác', phu: 'Video dừng lại hỏi, bạn trả lời rồi học tiếp.', href: '#/hoc-thu', ky: 'TOEIC' }
      : { c: 'lo-trinh', k: 'gxShow1b', ten: 'Lộ trình tới ngày thi', phu: 'Mở app là biết hôm nay học gì.', href: '#/tu-van' },
    { c: 'thi-thu-diem', k: 'gxShow2', ten: 'Thi thử có điểm ngay', phu: 'Nghe, Đọc có điểm ngay. Viết, Nói tự chấm.', href: A.guestExam() === '?' ? '#/thi-thu' : A.url.khoThi(A.guestExam()) },
    { c: 'so-cau-sai', k: 'gxShow3', ten: 'Sổ câu sai', phu: 'Câu nào sai, app gom lại cho bạn ôn.', href: '#/hoc-thu' },
  ];
  return (
    <section className="gx-show gx-bleed" aria-labelledby="gx-show-h">
      <div className="gx-in">
        <h2 id="gx-show-h" className="gx-h2">
          {U('gxShowH', 'Mở app ra là thấy gì')}
        </h2>
        <div className="gx-shows">
          {DS.map((x) => (
            /* ô Video tương tác: sang Học thử đúng kỳ thi TOEIC */
            <a key={x.k} className="gx-showt" href={x.href} data-gtex0={x.ky} onClick={x.ky ? () => A.setGuestExam(x.ky!) : undefined}>
              <div className="gx-thb">
                <DienThoai c={x.c} nho />
              </div>
              <div>
                <b>{U(x.k + 'T', x.ten)}</b>
                <span>{U(x.k + 'S', x.phu)}</span>
              </div>
            </a>
          ))}
        </div>
        <XemAppMau />
      </div>
    </section>
  );
}
/* Ai soạn bài: giáo viên thật (ảnh, tên, thành tích lấy từ web giới thiệu, sửa chữ ở admin gxGv*); không đặt số học viên, điểm, lời khen */
const GV = [
  ['nguyen-le-minh-chi', 'Nguyễn Lê Minh Chí', 'CEO & Founder IELTS The Tutors', '8.0 IELTS Overall'],
  ['nguyen-thi-ngoc-huyen', 'Nguyễn Thị Ngọc Huyền', 'Giáo viên tại IELTS The Tutors', '8.0 IELTS Listening'],
  ['le-trong-tin', 'Lê Trọng Tín', 'Giáo viên tại IELTS The Tutors', '8.0 IELTS Overall'],
  ['le-thuy-nguyen', 'Lê Thuỷ Nguyên', 'Cố vấn học tập', '8.5 IELTS Listening'],
];
function AiSoanBai() {
  return (
    <section className="gx-team gx-bleed" aria-labelledby="gx-team-h">
      <div className="gx-in">
        <h2 id="gx-team-h" className="gx-h2">
          {U('gxTeamH', 'Ai soạn bài trong app')}
        </h2>
        <p className="gx-tsub">{U('gxTeamS', 'Bài học, đề luyện do đội ngũ IELTS The Tutors biên soạn.')}</p>
        <div className="gx-tms">
          {GV.map(([anh, ten, vai, diem], i) => (
            <figure key={anh} className="gx-tm">
              <img src={`assets/gioi-thieu/gv/gv-${anh}.webp`} alt="" loading="lazy" width="96" height="96" />
              <figcaption>
                <b>{U(`gxGv${i + 1}N`, ten)}</b>
                <span>{U(`gxGv${i + 1}I`, vai)}</span>
                <span className="tag t-red">{U(`gxGv${i + 1}F`, diem)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
export function TrangKhach() {
  useDuLieu();
  useMemo(() => K().traCu(), []);
  return (
    <>
      <MoDauKhach />
      <TrongApp coToeic={K().moDau().XS.includes('TOEIC')} />
      <AiSoanBai />
      <p className="muted lg-small cs-chan" dangerouslySetInnerHTML={{ __html: A.csTx(A.uiTx('csChan')) }} />
    </>
  );
}
