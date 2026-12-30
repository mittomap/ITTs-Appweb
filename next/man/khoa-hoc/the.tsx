import { A, chu, type KhoaHoc } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';

/* Các thẻ khóa: ở Trang chủ (TheKhoa), ở trang Khóa học (HangKhoa ở tab Tư vấn; bán theo khóa lẻ thì TheKhoaGon, TheNangCap). Bậc thang chặng: Bac.tsx */
const t = A.uiTx;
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
