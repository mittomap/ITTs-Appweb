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
      <p className="gx-oq font-bold text-[length:clamp(18px,1.6vw,20px)] mx-0 mt-1 mb-0">{ten}</p>
      <div className={'gx-big text-[length:clamp(40px,5vw,56px)] font-bold tracking-[-.03em] leading-none grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 max-759:gap-2 [&>button:focus-visible]:[outline:2px_solid_var(--ac)] [&>button:focus-visible]:[outline-offset:2px]' + (ds.length > 4 ? ' n5' : ds.length > 3 ? ' n4' : ds.length < 3 ? ' n2' : '')} role="radiogroup" aria-label={ten}>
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
    <div className="gx-orow2 flex items-center gap-3 flex-wrap max-600:gap-y-1.5 max-600:gap-x-2 max-600:flex-nowrap">
      <span className="min-w-16 text-14 font-semibold text-mute max-600:min-w-14.5 max-600:text-13">{ten}</span>
      <div className="gx-pills flex flex-wrap gap-2 max-600:[&_button]:px-3.25 max-600:[&_button]:py-1.75 max-600:[&_button]:text-14" role="radiogroup" aria-label={ten}>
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
  const v = t.replace(/^(Mới bắt đầu, |Khoảng )/, '');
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
    <div className="gx-orow flex flex-col gap-1.5">
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-14">
        <span className="font-semibold text-mute">{U('gxOpenHpd', 'Mỗi ngày bạn học được')}</span>
        {hpdOn ? null : <span className="gx-ohint text-13 text-ink2">{U('gxOpenHpdS', 'Đang tính theo mức nhiều bạn chọn, bấm để đổi')}</span>}
      </div>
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
    </div>
  ) : null;
  const gioTx = K().tenGio(hpd);
  const lo: ReactNode = !du ? null : !ids.length ? (
    <p className="m-0 text-15 text-ink2">{U('gxOpenNoRoute', 'Mức này cần tư vấn riêng. Bạn trả lời thêm vài câu để app tính kỹ hơn nhé.')}</p>
  ) : R!.cls ? (
    <p className="m-0 text-15 text-ink2">{U('gxOpenCls', 'Cấp tốc là lớp có giáo viên. Tư vấn viên sẽ báo lịch học.')}</p>
  ) : (
    <div className="gx-oout flex flex-col gap-2.5" aria-live="polite">
      <div className="flex items-center justify-between gap-3">
        <span className="text-14 text-ink2 whitespace-nowrap">{U('gxOpenPlanT', 'Lộ trình dự kiến')}</span>
        <div className="gx-owk flex flex-col items-end gap-0.5 text-right">
          <b>{U('gxOpenWk', '{tuan}', { tuan: A.lauR(R!) })}</b>
          <span>{U('gxOpenWkS', 'mỗi ngày học {gio}', { gio: gioTx })}</span>
        </div>
      </div>
      <ol className="gx-olegs [list-style:none] m-0 p-0 flex flex-row gap-1.5 max-759:flex-col min-760:[&:has(>li:nth-child(4))]:grid min-760:[&:has(>li:nth-child(4))]:grid-cols-[repeat(2,minmax(0,1fr))]">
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
        <p className="m-0 text-[13.5px] leading-[1.4] text-ink2">
          {U('gxOpenLate', 'Bạn thi sau {w}, học {gio} mỗi ngày thì chưa kịp.', { w: A.goalWhenTx(R!.W!), gio: gioTx })}{' '}
          <button type="button" className="b-link gx-odoi" onClick={() => toiTuVan('when')}>
            {U('gxOpenLateB', 'Đổi ngày thi')}
          </button>
        </p>
      ) : R!.W && gm * 4.4 > RW + 4 ? (
        /* có ngày thi thì gói gợi ý dư hơn lộ trình (A.goalCalc chừa thời gian ôn): nói lý do, không để 3 tháng đứng cạnh Học phí 4 tháng mà khách không hiểu (30/12/2026) */
        <p className="m-0 text-[13.5px] leading-[1.4] text-ink2">
          {U('gxOpenDu', 'Bạn thi sau {w}. Gói {thang} tháng chừa thêm thời gian ôn.', { w: A.goalWhenTx(R!.W), thang: gm })}{' '}
          <button type="button" className="b-link gx-odoi" onClick={() => toiTuVan('when')}>
            {U('gxOpenLateB', 'Đổi ngày thi')}
          </button>
        </p>
      ) : null}
    </div>
  );
  const sangTuVan = () => {
    const X1 = K().nay();
    K().datBuoc(X1.done ? 'res' : X1.left[0]);
    A.loc.hash = '#/tu-van';
  };
  const V = { co: tenNay(now), dau: goal, tuan: R ? A.lauR(R) : '' },
    loi = !ex
      ? ''
      : du && tuHoc && R!.W && RW > R!.W
        ? U('gxOpenSay3', 'Bạn thi sau {w} mà lộ trình này cần {tuan}. Bấm Xem gói gợi ý để coi cách học hợp hơn nha!', { ...V, w: A.goalWhenTx(R!.W) })
        : du && tuHoc
        ? U('gxOpenSay2', 'Từ {co} lên {dau} mất khoảng {tuan}. Bấm Xem gói gợi ý để coi kỹ hơn nha!', V)
        : !goal
          ? U('gxOpenAsk2', 'Bạn cần đạt mức nào của {kythi}?', { kythi: ex })
          : !now
            ? U('gxOpenAsk3', 'Còn bây giờ bạn đang ở mức nào?')
            : U('gxOpenAsk4', 'Mức này cần tư vấn kỹ hơn một chút nha.'),
    hang: ReactNode[] = [];
  if (XS.length > 1 && ex) hang.push(<HangDaChon key="ex" k="gxoex" ds={XS.map((e): Muc => [e, e])} ten={U('gxRowEx', 'Kỳ thi')} nay={ex} bam={lam(chonKyThi)} />);
  if (goal && GL.length > 1) hang.push(<HangDaChon key="g" k="gxog" ds={GL.map((g): Muc => [g[0], g[0]])} ten={U('gxRowGoal', 'Mức cần đạt')} nay={goal} bam={lam(chonDauRa)} />);
  if (now && NL.length > 1) hang.push(<HangDaChon key="n" k="gxon" ds={NL.map((x): Muc => [x[0], x[2] || x[0]])} ten={U('gxRowNow', 'Đang ở')} nay={now} bam={lam(chonDangO)} />);
  return (
    <section className={'gx-open gx-bleed' + (du ? ' is-done' : '')} aria-labelledby="gx-open-h">
      <div className="gx-in gx-onen grid w-full">
        <div className="gx-ohost flex flex-col min-w-0">
          <h1 id="gx-open-h" className="gx-h1">
            {U('gxOpenH', 'Học từng bài, có\u00a0bé kèm từng câu')}
          </h1>
          <p className="gx-olead text-ink2 leading-[1.5]">
            <span className="max-600:hidden">
              {U('gxOpenLead', 'Bài học, đề thi thử, sổ câu sai trong một app. Chọn kỳ thi, mức cần đạt, mức đang có là biết bạn cần học bao lâu, hết bao nhiêu.')}
            </span>
            <span className="hidden max-600:inline">{U('gxOpenLeadM', 'Bài học, thi thử, sổ câu sai trong một app.')}</span>
          </p>
          <div className="gx-oroute flex flex-col">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h2 className="m-0 text-17 font-bold leading-[1.3]">{U('gxOpenCardT', 'Tính toán lộ trình')}</h2>
              {raLoTrinh && !X.done ? (
                <button type="button" className="btn b-link gx-ongay" data-gxroute="" onClick={sangTuVan}>
                  {U('gxOpenMore', 'Tính theo ngày thi')}
                </button>
              ) : null}
            </div>
            <div className="gx-opts3 flex flex-col">
              {hang.length ? <div className="gx-ohang flex flex-col">{hang}</div> : null}
              {hoi}
            </div>
            {du ? (
              <div className="gx-ores2 bg-card flex flex-col gx-rise">
                {lo}
                {/* điện thoại: giá và nút chính bám đáy màn khi thẻ còn trong tầm mắt (docs/10 mục 71) */}
                <div className={'gx-otra' + (P ? ' co-gia' : '')}>
                  {P ? (
                    <div className="gx-ofee flex justify-between items-baseline gap-x-3">
                      <span>
                        {/* gói dài nhất 12 tháng: lộ trình dài hơn thì nói rõ đây là học phí mấy tháng đầu */}
                        {RW > gm * 4.4 + 1 && !R!.W ? U('gxOpenFeeMax', 'Học phí {thang} tháng đầu', { thang: gm }) : U('gxOpenFee', 'Học phí {thang} tháng', { thang: gm })}
                      </span>
                      <b>{A.money(P.price || 0)}</b>
                    </div>
                  ) : null}
                  <div className="gx-oacts">
                    {/* đang tư vấn thì nút chính dẫn tới gói gợi ý, không có Học thử (anh 28/12/2026) */}
                    {raLoTrinh ? (
                      <button type="button" className="btn b-r gx-solid" data-gxgoi="" onClick={() => xemGoi(hpd)}>
                        {U('gxOpenPack', 'Xem gói gợi ý cho bạn') + ' '}
                        <Icon ve="next" s={16} />
                      </button>
                    ) : (
                      <button type="button" className="btn b-r gx-solid" data-gxroute="" onClick={sangTuVan}>
                        {U('gxOpenMore', 'Tính theo ngày thi')}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <p className="gx-owait m-0 text-14 text-mute">{U('gxOpenWait', 'Chọn xong là thấy số tháng và học phí. Chưa cần tài khoản.')}</p>
            )}
          </div>
          {/* khách quay lại: Tư vấn đang dở hoặc đã xong. Chỉ khi khách đã trả lời ở Tư vấn câu mà thẻ không hỏi (ngày thi) */}
          {!du && X.ex && (X.done || f.when) ? (
            <div className="gx-ofoot mt-3 text-[14.5px]">
              <button type="button" className="btn b-link gx-ocont" data-gxstep={X.done ? 'res' : X.left[0]} onClick={() => toiTuVan(X.done ? 'res' : X.left[0])}>
                {X.done ? U('gxOpenRes', 'Xem lại lộ trình đầy đủ của bạn') : U('gxOpenCont', 'Xem tiếp lộ trình của bạn')}
              </button>
            </div>
          ) : null}
        </div>
        <div className="gx-ostage min-w-0">
          <SanKhau
            c={raLoTrinh ? 'lo-trinh' : canhKy(ex)}
            loi={loi}
            mat={du && ok ? 'win' : 'ok'}
            co={150}
            tren={
              <div className="gx-opick">
                <b>{U('gxOpenPick', 'Bạn đồng hành học tập')}</b>
                <Html h={A.buddyChips('tran')} />
              </div>
            }
            chan={
              <p className="gx-ocap text-13 text-mute">
                {raLoTrinh ? U('gxCapLt', 'Lộ trình thật trong app của một bạn đang học') : U('gxCap', 'Quay từ app thật, không phải hình minh họa')}
              </p>
            }
          />
        </div>
      </div>
    </section>
  );
}

/* Dải "Xem app của một bạn đang học": chỉ đặt ở trang Học thử (31/12/2026: lời mời học thử chỉ ở menu, không chen vào luồng tư vấn) */
export function XemAppMau({ id, muiTen }: { id?: string; muiTen?: boolean }) {
  return (
    <div className={'gx-demo flex items-center gap-4.5 bg-[color-mix(in_srgb,var(--ac)_9%,var(--card))] text-ink rounded-22 px-6 py-4.5 mt-4.5 max-759:flex-col max-759:items-start max-759:p-4.5 [&_span]:text-ink2 [&_span]:text-[14.5px] [&_svg]:flex-none' + (id ? ' gx-thu' : '')}>
      <Hinh mood="ok" s={64} />
      <div>
        <b id={id}>{id ? U('tryCardT', 'Xem app của một bạn đang học') : U('tryOpenLink', 'Xem app của một bạn đang học')}</b>
        <span>{U('tryOpenS', 'Tiến độ, bài hôm nay, Hỏi Mentor. Không cần tài khoản.')}</span>
      </div>
      {A.tryCan() ? (
        <button type="button" className="btn b-r gx-solid gx-do" data-trystart="">
          {U('tryCardBtn', 'Xem thử') + (muiTen ? ' ' : '')}
          {muiTen ? <Icon ve="next" s={16} /> : null}
        </button>
      ) : (
        <a className="btn b-r gx-solid gx-do" href="#/hoc-thu">
          {U('gxSkipTry', 'Học thử ngay')}
        </a>
      )}
    </div>
  );
}
/* Mở app ra là thấy gì: 3 ô clip. Ô Sổ câu sai chỉ để xem, không dẫn đi đâu (khách chưa có câu sai nào) */
function TrongApp({ coToeic }: { coToeic: boolean }) {
  const DS: { c: Canh; k: string; ten: string; phu: string; href?: string; ky?: string }[] = [
    coToeic
      ? { c: 'video-hoi', k: 'gxShow1', ten: 'Video tương tác', phu: 'Video dừng lại hỏi, bạn trả lời rồi học tiếp.', href: '#/tu-van', ky: 'TOEIC' }
      : { c: 'lo-trinh', k: 'gxShow1b', ten: 'Lộ trình tới ngày thi', phu: 'Mở app là biết hôm nay học gì.', href: '#/tu-van' },
    { c: 'thi-thu-diem', k: 'gxShow2', ten: 'Thi thử có điểm ngay', phu: 'Nghe, Đọc có điểm ngay. Viết, Nói tự chấm.', href: A.guestExam() === '?' ? A.url.mocks() : A.url.khoThi(A.guestExam()) },
    { c: 'so-cau-sai', k: 'gxShow3', ten: 'Sổ câu sai', phu: 'Câu nào sai, app gom lại cho bạn ôn.' },
  ];
  return (
    <section className="gx-show gx-bleed" aria-labelledby="gx-show-h">
      <div className="gx-in">
        <h2 id="gx-show-h" className="gx-h2">
          {U('gxShowH', 'Mở app ra là thấy gì')}
        </h2>
        <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4.5 mt-4 max-900:grid-cols-[1fr]">
          {DS.map((x) => {
            const The = x.href ? 'a' : 'div';
            /* ô Video tương tác: sang Tư vấn lộ trình đúng kỳ thi TOEIC */
            return (
            <The key={x.k} className="gx-showt flex flex-col bg-card rounded-20 overflow-hidden no-underline text-ink [box-shadow:0_12px_30px_-20px_rgba(60,30,12,.4)] [&>div:last-child]:px-4 [&>div:last-child]:pt-3.5 [&>div:last-child]:pb-4" href={x.href} data-gtex0={x.ky} onClick={x.ky ? () => A.setGuestExam(x.ky!) : undefined}>
              <div className="gx-thb [--thB:#E4E7ED] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0">
                <DienThoai c={x.c} nho />
              </div>
              <div>
                <b>{U(x.k + 'T', x.ten)}</b>
                <span>{U(x.k + 'S', x.phu)}</span>
              </div>
            </The>
          );
          })}
        </div>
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
        <h2 id="gx-team-h" className="gx-h2 mb-4.5">
          {U('gxTeamS', 'Bài học, đề luyện do đội ngũ IELTS The Tutors biên soạn')}
        </h2>
        <div className="grid grid-cols-[repeat(4,minmax(0,1fr))] gap-4 max-1100:grid-cols-[repeat(2,minmax(0,1fr))] max-600:grid-cols-[1fr] max-600:gap-2.5">
          {GV.map(([anh, ten, vai, diem], i) => (
            <figure key={anh} className="gx-tm m-0 flex gap-3.5 items-center bg-card rounded-20 p-3.5 [box-shadow:0_12px_30px_-20px_rgba(60,30,12,.4)] [&_figcaption]:flex [&_figcaption]:flex-col [&_figcaption]:gap-0.75 [&_figcaption]:min-w-0 [&_b]:text-15 [&_b]:leading-[1.3] max-600:[&_img]:w-15 max-600:[&_img]:h-15">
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
    </>
  );
}
