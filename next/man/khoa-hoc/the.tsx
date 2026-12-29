import { A, chu, type KhoaHoc } from '../nen/app';
import { Icon, kieu, MoDau } from '../nen/chung';
import { bacCua, BacThang, DuongTo } from '../nen/duong';
import { Html } from '../nen/html';
import { useDuLieu } from '../nen/man';

/* Các thẻ khóa: ở Trang chủ (TheKhoa), ở trang Khóa học (HangKhoa, TheMucTieu; bán theo khóa lẻ thì TheKhoaGon, TheNangCap) */
const t = A.uiTx;
const thay = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => (v[k] != null ? String(v[k]) : m));
const hoaDau = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const VongHan = ({ pc, chu: c }: { pc: number; chu: string }) => (
  <>
    <div className="row" style={{ fontSize: 13 }}>
      <span className="muted">{c}</span>
      <b>{pc + '%'}</b>
    </div>
    <div className="bar">
      <i style={{ width: pc + '%' }} />
    </div>
  </>
);
/* Nhãn khóa đã có: đang mở, đang soạn bài (app chưa có bài nào thì không ghi "Đang mở"), hết hạn */
function NhanKhoa({ c, het }: { c: KhoaHoc; het: boolean }) {
  if (het) return <span className="tag t-red">{chu('mapExp', 'Đã hết hạn')}</span>;
  const co = A.courseHasLessons(c);
  return (
    <span className={'tag ' + (co ? 't-grn' : 't-gray')}>
      <Icon ve={co ? 'check' : 'clock'} s={13} />
      {' ' + (co ? chu('stageOpen', 'Đang mở') : chu('stageSoon', 'Đang soạn bài'))}
    </span>
  );
}
/* Chặng đang học ở Trang chủ: bìa, tên, mức điểm, tiến độ */
export function TheKhoa({ c }: { c: KhoaHoc }) {
  const het = A.courseAccess(c.id) === 'exp';
  /* điện thoại hẹp: cụm "tốc độ nhanh" đi liền một dòng */
  const day = A.courseName(c),
    cat = day.lastIndexOf(', ') + 1,
    ten = cat ? day.slice(0, cat) + ' ' : day,
    nhip = cat ? day.slice(cat + 1) : '';
  return (
    <a className="course-card owned" href={'#/khoa-hoc/' + c.id}>
      <Html h={A.courseCover(c)} />
      <div className="c-head">
        <h3>
          {ten}
          {nhip ? <span style={{ whiteSpace: 'nowrap' }}>{nhip}</span> : null}
        </h3>
        <NhanKhoa c={c} het={het} />
      </div>
      <p>{c.short}</p>
      <p className="c-band">{(c.targetName.includes(c.target || '') ? '' : c.targetName + ' · ') + c.band}</p>
      {A.courseHasLessons(c) ? (
        <>
          <div className="stack" style={{ gap: 6 }}>
            <VongHan pc={A.courseProgress(c)} chu={A.courseDoneTx(c)} />
          </div>
          <Html h={A.titles ? A.titles.hint(c.id) : ''} />
          <span className={`btn ${het ? 'b-o' : 'b-r'} c-go`}>
            {t(het ? 'ccSeeExp' : 'ccGo') + ' '}
            <Icon ve="next" />
          </span>
        </>
      ) : (
        <div className="stack" style={{ gap: 10, marginTop: 'auto' }}>
          <span className="muted" style={{ fontSize: 13 }}>
            Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó.
          </span>
          <span className="btn b-o c-go">
            {'Xem chặng '}
            <Icon ve="next" />
          </span>
        </div>
      )}
    </a>
  );
}
/* Khóa đã mua lẻ (không bán theo tháng): bìa thấp, tên, bài học tiếp, tiến độ */
export function TheKhoaGon({ c }: { c: KhoaHoc }) {
  const co = A.courseHasLessons(c),
    it = A.goiCua(c.id),
    het = !!(it && it.left <= 0),
    S = co ? A.sessionsOf(c.id) : [],
    nx = S.find((s) => !A.sessionStats(s).done),
    da = S.some((s) => A.sessionStats(s).started);
  return (
    <a className="course-card mini owned" href={'#/khoa-hoc/' + c.id} data-tour-at="owned">
      <Html h={A.courseCover(c)} />
      <div className="c-head">
        <h3>{A.courseName(c)}</h3>
        <NhanKhoa c={c} het={het} />
      </div>
      <div className="c-info">
        <div>
          <small>Mục tiêu</small>
          <b>{c.targetName}</b>
        </div>
        <div>
          <small>Thang điểm</small>
          <b>
            <Html h={A.escNw(c.band)} />
          </b>
        </div>
        <div>
          <small>{'Số ' + A.sesW(c)}</small>
          <b>{`${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}`}</b>
        </div>
        <div>
          <small>Học tới ngày</small>
          <b className={het ? 'c-exp' : undefined}>{it && it.end ? (it.left > 0 ? hoaDau(A.endTx(it)) : 'Đã hết hạn') : '—'}</b>
        </div>
        {co ? (
          <div className="c-next">
            <small>{nx ? (da ? chu('ownedNext', 'Học tiếp') : chu('ownedStart', 'Bắt đầu từ')) : chu('ownedAllDone', 'Đã học xong chặng này')}</small>
            {nx ? <b>{`Bài ${nx.no} · ${nx.title}`}</b> : null}
          </div>
        ) : null}
      </div>
      {co ? (
        <div className="stack c-prog" style={{ gap: 6 }}>
          <VongHan pc={A.courseProgress(c)} chu={A.courseDoneTx(c)} />
        </div>
      ) : (
        <span className="muted c-prog" style={{ fontSize: 13 }}>
          Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó.
        </span>
      )}
      {het ? (
        <span className="btn b-r c-go" role="button" data-renew={c.id}>
          {chu('mapRenew', 'Gia hạn') + ' '}
          <Icon ve="next" />
        </span>
      ) : (
        <span className={`btn ${co ? 'b-r' : 'b-o'} c-go`}>
          {(co ? 'Vào học' : 'Xem chặng') + ' '}
          <Icon ve="next" />
        </span>
      )}
    </a>
  );
}
/* Mời nâng lên Trọn bộ (A.upsell, sửa trong admin: Bán hàng › Gợi ý học tiếp), cuối hàng khóa đã sở hữu: viền nét đứt màu ưu đãi, giá gạch và số phải trả sau khi trừ phần đã trả */
export function TheNangCap() {
  const U = A.upsell && A.upsell();
  if (!U || !U.c) return null;
  const c = U.c,
    Q = U.quote,
    R = A.recoCourses ? A.recoCourses().find((x) => x.c.id === c.id) : undefined;
  const phu = Q.early
    ? chu('upEarlyCard', '{label}, bạn nâng cấp với giá như người mới mua').replace('{label}', A.early().label)
    : (Q.credit ? `Đã trừ ${A.money(Q.credit)} bạn trả cho ${Q.from.map((x) => x.short).join(', ')}` : '') +
      (U.off ? ' · ưu đãi thêm ' + A.money(U.off) : '');
  return (
    <a className="course-card mini offer" href={'#/khoa-hoc/' + c.id} data-checkout={c.id} data-plan={U.plan.id} data-tour-at="upsell">
      <Html h={A.courseCover(c)} />
      <div className="c-offer-l flex items-center justify-between gap-2 flex-wrap text-12 font-bold text-redI uppercase tracking-[.3px]">
        <span>
          <Icon ve="sparkle" s={14} />
          {' ' + U.label}
        </span>
        {A.adminMode && A.adminMode() ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.75 rounded-8 bg-card border border-line text-ink2 normal-case tracking-[0] cursor-pointer" role="button" tabIndex={0} data-admat="#/uu-dai-khoa-them" title="Sửa thẻ nâng cấp trong trình soạn">
            <Icon ve="pen" s={13} />
            {' Sửa thẻ'}
          </span>
        ) : null}
      </div>
      <div className="c-head">
        <h3>{U.name}</h3>
        <span className="tag t-red">{Q.path.length + ' khóa'}</span>
      </div>
      {R ? (
        <p className="c-offer-why" data-tour-at="reco">
          <b>{((A.UPSELL || {}).recoLabel || 'Gợi ý cho bạn') + ':'}</b>
          {' ' + (R.why || '')}
        </p>
      ) : null}
      <p>{U.text}</p>
      <Html h={A.upCountdown(Q.early ? A.early().end : U.end)} />
      <div className="price">
        <div className="pr-l">
          <b>
            {Q.price < Q.full ? <s>{A.money(Q.full)}</s> : null}
            {A.money(Q.price)}
            <span className="pr-per">{' ' + chu('priceUp', 'trả thêm').replace(/\{thang\}/g, String(U.plan.months))}</span>
          </b>
          <small className="muted">{phu}</small>
        </div>
        <span className="btn b-r btn-sm" role="button" data-checkout={c.id} data-plan={U.plan.id}>
          {U.btn}
        </span>
      </div>
    </a>
  );
}

/* Hàng "Khóa học của bạn" (anh 24/12/2026: "liệt kê các khoá học đã chọn hoặc đã học, bấm vào thì nó vào trang khoá học"): mỗi kỳ thi một thẻ, bấm cả thẻ là vào trang khóa.
   Không ghi số bài đã học: thẻ mục tiêu bên dưới đã ghi theo chặng, hai số khác mẫu số dễ rối */
export function HangKhoa({ X }: { X: string[] }) {
  const L = X.map((ex) => {
    const S = A.examStages(ex);
    return { ex, S, cs: S.filter((c) => !c.altOf) };
  }).filter((x) => x.cs.length);
  if (!L.length) return null;
  return (
    <section className="kh" data-tour-at="kh-list" aria-labelledby="khH">
      <h2 id="khH">{t(L.some((x) => x.S.some((c) => c.owned)) ? 'khTitle' : 'khTitle0')}</h2>
      <div className={'kh-l grid gap-3 grid-cols-[repeat(3,minmax(0,1fr))] max-640:gap-2 max-640:grid-cols-[minmax(0,1fr)] n' + Math.min(3, L.length)}>
        {L.map(({ ex, S, cs }) => {
          const own = S.filter((c) => c.owned),
            het = own.length > 0 && !own.some((c) => A.courseAccess(c.id) === 'on'),
            hoc = S.some((c) =>
              A.sessionsOf(c.id).some((s) => {
                const x = A.sessionStats(s);
                return x.started || x.done;
              }),
            ),
            G = own.length ? A.goalLegs(ex).L : [],
            xong = G.length > 0 && G.every(xongChang); /* xong các chặng tới mục tiêu, như thẻ mục tiêu bên dưới */
          const [mau, nhan] = !own.length
            ? hoc
              ? ['t-gray', t('khTry')]
              : []
            : het
              ? ['t-red', t('mapExp')]
              : xong
                ? ['t-grn', t('ckDone')]
                : hoc
                  ? ['kh-on', t('ownOn')]
                  : ['t-gray', t('khNew')];
          return (
            <a
              key={ex}
              className="kh-c"
              data-kh={ex}
              href={A.url.course(ex.toLowerCase())}
              style={kieu({ '--ex': (A.EXAMS[ex] || {}).color || 'var(--ac)' })}
            >
              <span className="kh-i flex-none w-11.5 h-11.5 rounded-13 grid place-items-center text-[color:var(--ex)] bg-[color-mix(in_srgb,var(--ex)_14%,var(--card))]" aria-hidden="true">
                <Icon ve="book" s={22} />
              </span>
              <span className="kh-t flex-1 min-w-0 flex flex-col [&_small]:text-13 [&_small]:text-ink2 [&_b]:whitespace-nowrap [&_b]:overflow-hidden [&_b]:text-ellipsis">
                <b>{t('ckTitle', { kythi: ex })}</b>
                <small>{t('ckSum', { n: cs.length, bai: cs.reduce((n, c) => n + A.courseTotalN(c), 0) })}</small>
              </span>
              {nhan ? <span className={'tag ' + mau}>{nhan}</span> : null}
              <span className="kh-v flex-none flex items-center justify-center gap-1 min-h-9.5 pr-2.5 pl-3.5 py-0 rounded-12 text-[14.5px] font-bold text-[color:var(--ex)] bg-[color-mix(in_srgb,var(--ex)_10%,var(--card))]">
                <span>{t('khGo')}</span>
                <Icon ve="next" s={18} />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
export const xongChang = (c: KhoaHoc) => A.courseTotalN(c) > 0 && A.courseDoneN(c) >= A.courseTotalN(c);

/* Gói chung VSTEP và APTIS: kỳ thi có trong gói mà học viên chưa theo thì một dòng mời xem lộ trình, không bày cả thẻ 0% */
export function MoiKyThi({ X }: { X: string[] }) {
  const S = A.studyExams();
  return X.filter((e) => !S.includes(e) && A.packTerm(e).has).map((e) => (
    <div key={e} className="card pad row justify-between gap-y-2.5 gap-x-4 px-4.5 py-3.5 flex-wrap">
      <span>{t('packMore', { kythi: e })}</span>
      <a className="btn btn-sm b-o" href={A.url.goal ? A.url.goal(e) : '#/khoa-hoc'}>
        {t('packMoreBtn', { kythi: e })}
      </a>
    </div>
  ));
}

/* Thẻ "Mục tiêu VSTEP B2" (bán theo tháng, anh 22/12/2026: học theo mục tiêu đầu ra): gom các khóa đã có của một kỳ thi, đường bài học của chặng đang học, bậc thang tới đích,
   hạn, tiến độ cả lộ trình, các chặng đã có. Chữ: admin › Chữ trên app (own*) */
export function TheMucTieu({ ex }: { ex: string }) {
  useDuLieu();
  const P = A.pathOf(ex),
    rk = (c: KhoaHoc) => {
      const i = P.indexOf(c.id);
      return i < 0 ? 99 : i;
    },
    cs = A.COURSES.filter((c) => c.owned && c.exam === ex).sort((a, b) => rk(a) - rk(b));
  if (!cs.length) return null;
  const IT = A.account().items.filter((x) => cs.some((c) => c.id === x.cid)),
    best = IT.slice().sort((a, b) => (b.left || 0) - (a.left || 0))[0],
    top = cs.filter((c) => rk(c) < 99).pop() || cs[cs.length - 1],
    het = !!(best && best.left <= 0),
    GL = A.goalLegs(ex),
    tong = GL.L.reduce((n, c) => n + A.courseTotalN(c), 0),
    da = GL.L.reduce((n, c) => n + A.courseDoneN(c), 0),
    my = A.myCourse();
  const SS = cs.map((c) => {
      const S = A.courseHasLessons(c) ? A.sessionsOf(c.id) : [];
      return { c, S, done: S.filter((x) => A.sessionStats(x).done).length };
    }),
    con = (x: (typeof SS)[0]) => x.S.length > 0 && x.done < x.S.length;
  /* đang học kỳ thi khác: thẻ này vẫn ở đúng chặng đang dở, rồi tới chặng đầu trong lộ trình, không nhảy về chặng trước mức bắt đầu */
  const trong = SS.filter((x) => GL.L.some((c) => c.id === x.c.id)),
    cur = SS.find((x) => x.c.id === my) || trong.find((x) => con(x) && x.done) || trong.find(con) || SS.find(con) || SS[0],
    nx = cur.S.find((x) => !A.sessionStats(x).done),
    stg = (c: KhoaHoc) => A.stageRange(c) || c.target || '';
  /* Mục tiêu là đích học viên chọn (A.targetField: đổi ở Lộ trình, Hồ sơ, trang mục tiêu), không lấy đầu ra của khóa đã mua */
  const dich = GL.goal || top.target || '',
    hetHan = chu('mapExp', 'Đã hết hạn'),
    soHan = new Set(IT.map((x) => (x.end ? A.fmtDate(x.end) : ''))).size,
    toi = best && best.end ? (best.left > 0 ? hoaDau(A.endTx(best)) : hetHan) : '—';
  /* Mỗi chặng một dòng (anh 24/12/2026: chặng chính, tốc độ phụ): ghi tốc độ đang theo, không để bản nhanh thành một dòng lẻ */
  const SG = [...new Set(SS.map((x) => A.gocChang(x.c)))].map((g) => {
      const N = SS.filter((x) => A.gocChang(x.c) === g);
      return N.find((x) => GL.L.some((c) => c.id === x.c.id)) || N.find((x) => x.done) || N.find((x) => x.c === g) || N[0];
    }),
    RL = GL.L.map((c) => rk(A.gocChang(c)));
  const phuChang = (x: (typeof SS)[0]) => {
    const it = A.goiCua(x.c.id, IT),
      v = rk(A.gocChang(x.c)),
      truoc = RL.length > 0 && v < Math.min(...RL),
      sau = RL.length > 0 && v < 99 && v > Math.max(...RL);
    return [
      truoc || (sau && !x.done) /* chặng chưa theo thì chưa cần ghi tốc độ */ ? '' : x.c.altOf || SS.some((y) => y.c.altOf === x.c.id) ? A.tenTocDo(A.speedOf(x.c)) : '',
      thay(chu('ownedDone', 'Đã học {n}/{tong} bài'), { n: x.done, tong: x.c.sessions }),
      sau
        ? thay(chu('ownPast', 'Sau mục tiêu {daura}'), { daura: dich })
        : truoc
          ? chu('ownPre', 'Trước mức bắt đầu')
          : '',
      soHan > 1 && it && it.end ? (it.left > 0 ? (it.wait ? A.endTx(it) : t('ownTill', { ngay: A.endTx(it) })) : hetHan) : '',
    ]
      .filter(Boolean)
      .join(' · ');
  };
  const hoi = A.startNeed(ex); /* chưa hỏi học từ chặng nào: thẻ hỏi nằm ngay trên, không ghi sẵn chặng đang học */
  const LG = GL.L.length ? GL.L : [cur.c],
    iC = Math.max(
      0,
      LG.findIndex((c) => c.id === cur.c.id),
    ),
    xong = !het && !nx && cur.S.length > 0 && LG.every(xongChang),
    cho = het || hoi || nx ? null : A.hocCho(cur.c),
    keTiep = LG[iC + 1],
    bac = hoi ? null : bacCua(LG);
  const sap = !het && !!best && !best.wait && best.left <= 14; /* sắp hết hạn mới nhắc gia hạn bằng nút; còn xa thì chỉ là một dòng link */
  const tenDich = thay(chu('ownGoal', 'Mục tiêu {kythi} {daura}'), { kythi: ex, daura: dich }),
    thi = A.store.get().profile.examDate;
  /* Có từ 2 kỳ thi (anh 23/12/2026: "background giống nhau nên nhìn ko phân biệt được"): mỗi kỳ thi một nền nhạt, họa tiết riêng theo màu kỳ thi, tên kỳ thi to ở đầu thẻ */
  const mau = (A.EXAMS[ex] || {}).color || '',
    nhieu = !!mau && new Set(A.COURSES.filter((c) => c && c.owned).map((c) => c.exam)).size > 1;
  /* Đã nhận lộ trình mà hạn không đủ (bấm Học luôn, chưa gia hạn): nhắc đúng con số của form tư vấn, chỉ ở kỳ thi đang theo */
  const FS = !het && !hoi && A.goalState && A.focusExam() === ex ? A.goalState.saved() : null,
    FR =
      FS && FS.exam === ex && String(FS.goal) === String(dich) && (FS.now || FS.tested)
        ? A.goalLeft(A.goalState!.run(Object.assign(A.goalState!.get(), { whenMode: 'none' })))
        : null;
  return (
    <section
      className={'g-own1 stack' + (nhieu ? ' ex-on' : '')}
      data-tour-at="owned"
      data-ex={ex}
      style={nhieu ? kieu({ '--ex': mau }) : undefined}
    >
      <MoDau
        mood={het ? 'think' : 'happy'}
        cls={
          'hz-g' + (hoi ? '' : ' hz-r' + (het || LG.length > 3 ? '' : ' hz-ngan')) + (bac ? ' hz-rs' : '')
        } /* hz-g: thu nhỏ cỡ (app.css); hz-ngan: dòng chặng ngắn, máy tính đặt cạnh nhãn mục tiêu */
        tren={
          nhieu ? (
            <>
              <span className="ex-chip inline-flex items-center px-3 py-0.75 rounded-full bg-[color-mix(in_srgb,var(--ex)_16%,#fff)] text-[color-mix(in_srgb,var(--ex)_70%,#000)] text-17 font-extrabold tracking-[.03em] leading-[1.5]">{ex}</span>
              {hoi ? null : <span>{thay(chu('ownGoalX', 'Mục tiêu {daura}'), { daura: dich })}</span>}
            </>
          ) : hoi ? null : (
            tenDich
          )
        }
        ten={
          het
            ? t('hzExpired')
            : nx && !hoi
              ? `${t('hzLesson', { n: nx.no })} · ${nx.title}`
              : xong
                ? t('hzGoalDone', { muc: dich })
                : cur.S.length && !hoi
                  ? t(A.upcomingOf(cur.c.id).length ? 'hzOpenDone' : 'hzAllDone')
                  : tenDich
        }
        phu={
          het
            ? `${A.courseDoneTx(cur.c)}. ${t('hzExpiredS')}`
            : hoi
              ? null
              : `${thay(chu('ownStage', 'Chặng {chang}'), { chang: A.changTen(cur.c) })} · ${A.courseDoneTx(cur.c)}`
        }
        hinh={bac ? <BacThang L={bac} dang={xong ? LG.length : iC} mood={het ? 'think' : xong ? 'cheer' : 'happy'} /> : null}
        rong={
          hoi ? null : (
            <DuongTo
              key={cur.c.id}
              S={cur.S}
              tong={A.courseTotalN(cur.c)}
              cur={nx}
              thu={8}
              ma={cur.c.id}
              dich={stg(cur.c).split(' ').pop() || ''}
              duoiDich={
                thi && cur.c.id === (GL.L[GL.L.length - 1] || {}).id
                  ? t('hzExam', { ngay: A.fmtDate(new Date(thi)) })
                  : keTiep && keTiep.owned
                    ? t('ownNextLeg', { muc: ((A.COURSE_INFO || {})[keTiep.id] || {}).to || keTiep.target || '' })
                    : ''
              }
              nhan={A.courseDoneTx(cur.c)}
              nutMo={het ? t('hzAllSes') : ''}
              link={(x) => (het ? '#/khoa-hoc/' + cur.c.id : A.url.lesson(x.id))}
            />
          )
        }
        nut={
          <>
            {het ? (
              <button type="button" className="btn b-r" data-renew={top.id}>
                {chu('mapRenew', 'Gia hạn')}
              </button>
            ) : nx && !hoi ? (
              <a className="btn b-r" href={A.url.lesson(nx.id)}>
                {t(A.sessionStats(nx).started ? 'hzGoOn' : 'hzStart') + ' '}
                <Icon ve="next" s={18} />
              </a>
            ) : cho ? (
              <a className="btn b-r" href={'#/khoa-hoc/' + cho.id}>
                {t('sesSoonAltGo', cho)}
              </a>
            ) : xong ? (
              <a className="btn b-r" href={A.url.khoThi(cur.c.exam)}>
                {chu('heroDoneBtn', 'Vào thi thử') + ' '}
                <Icon ve="next" s={18} />
              </a>
            ) : null}
            <a className="btn b-o" href={'#/khoa-hoc/' + cur.c.id}>
              {t('hzAllSes')}
            </a>
          </>
        }
      />
      <div className="card pad g-own-info flex flex-col gap-3.5">
        {SG.length > 1 ? (
          <div className="g-own-st flex-col grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-2.5 max-759:grid-cols-[repeat(2,minmax(0,1fr))] max-759:gap-2">
            {SG.map((x) => (
              <a key={x.c.id} className="gl-ci" href={'#/khoa-hoc/' + x.c.id}>
                <span className="gl-cit">
                  <b>{thay(chu('ownStage', 'Chặng {chang}'), { chang: stg(x.c) })}</b>
                  <small>{phuChang(x)}</small>
                </span>
                <Icon ve="next" s={16} />
              </a>
            ))}
          </div>
        ) : null}
        <div className="g-own-l2 flex flex-wrap items-center gap-y-3 gap-x-8 [&>span:not(.g-own-l)]:flex [&>span:not(.g-own-l)]:flex-col">
          <span>
            <small>{chu('ownTerm', 'Học tới ngày')}</small>
            <b className={het || sap ? 'c-exp' : undefined}>{sap ? `${toi} · ${t('ownLeft', { n: best.left })}` : toi}</b>
          </span>
          {SG.length > 1 ? (
            <span>
              <small>{chu('ownAll', 'Cả lộ trình')}</small>
              <b>{`${da}/${tong} bài`}</b>
            </span>
          ) : null}
          <span className="g-own-l flex flex-wrap gap-y-0.5 gap-x-3.5 mt-1">
            {het ? null : (
              <button type="button" className={sap ? 'btn btn-sm b-o' : 'b-link g-own-chg text-13 font-semibold ml-1.5 align-middle [background:none] [border:0] p-0 text-redI underline cursor-pointer'} data-renew={top.id} data-tour-at="goal-more">
                {chu('ownMore', 'Gia hạn')}
              </button>
            )}
            <a className="b-link g-own-chg text-13 font-semibold ml-1.5 align-middle [background:none] [border:0] p-0 text-redI underline cursor-pointer" href={A.url.goal ? A.url.goal(ex) : '#/khoa-hoc'}>
              {chu('ownGoalChg', 'Đổi mục tiêu')}
            </a>
            {A.startWhole(ex) && !hoi ? (
              <button type="button" className="b-link g-own-chg text-13 font-semibold ml-1.5 align-middle [background:none] [border:0] p-0 text-redI underline cursor-pointer" data-stpick={ex}>
                {t('stChange')}
              </button>
            ) : null}
          </span>
        </div>
        {FR && FR.st === 'thieu' ? (
          <p className="g-own-sh flex gap-2 items-center mx-0 mt-3 mb-0 px-3 py-2.25 rounded-12 bg-card text-14 text-ink2 [&_svg]:flex-none">
            <Icon ve="clock" s={16} />
            <span>{t('ownShort', { con: FR.conNgay, can: FR.canNgay })}</span>
          </p>
        ) : null}
      </div>
    </section>
  );
}
