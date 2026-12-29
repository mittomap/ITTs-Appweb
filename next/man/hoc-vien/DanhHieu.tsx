import { A, type DanhHieuST } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu } from '../nen/man';

/* Bộ sưu tập danh hiệu (#/ho-so/danh-hieu). Điều kiện đạt, màn chúc mừng, ảnh chia sẻ ở src/js/titles.js (A.titles) */
function Huy({ t, s, mo }: { t: DanhHieuST; s: number; mo?: boolean }) {
  return <Html h={A.titles!.medal(t, s, mo)} />;
}
function The({ t, ngay, deo }: { t: DanhHieuST; ngay?: string; deo: boolean }) {
  const T = A.titles!,
    p = ngay ? null : T.prog(t),
    ruot = (
      <>
        <Huy t={t} s={64} mo={!ngay} />
        <span className="flex flex-col gap-1 flex-1 [&_b]:text-16 [&_b]:leading-[1.3] [&_small]:text-13 [&_small]:text-mute [&_small]:leading-[1.45]">
          <b>{t.title}</b>
          <small>{ngay ? t.desc || '' : T.how(t)}</small>
          {ngay ? (
            <span className="tt-meta flex flex-wrap gap-2 items-center text-12 mt-0.5">
              {deo ? (
                <span className="tag t-grn">
                  <Icon ve="check" s={13} /> Đang đeo
                </span>
              ) : null}
              <span className="muted">{`Nhận ngày ${A.fmtDate(new Date(ngay))}`}</span>
            </span>
          ) : (
            <span className="tt-prog flex flex-col gap-1 text-12 mt-0.5">
              <span className="bar">
                <i style={{ width: `${Math.round(p!.p * 100)}%` }} />
              </span>
              <span className="muted">{p!.left}</span>
            </span>
          )}
        </span>
      </>
    );
  return ngay || (A.adminMode && A.adminMode()) ? (
    <button
      type="button"
      className={`tt-card${ngay ? '' : ' off'}${deo ? ' on' : ''}`}
      data-tt={t.id}
      aria-label={t.title + (ngay ? ', xem lại và đeo' : ', xem trước')}
      onClick={() => T.show(t)}
    >
      {ruot}
    </button>
  ) : (
    <div className="tt-card off">{ruot}</div>
  );
}
function DanhHieu() {
  useDuLieu();
  const T = A.titles!,
    { got, wear, ds } = T.boSuuTap(),
    dang = T.worn(),
    co = ds.filter((t) => got[t.id]),
    chua = ds.filter((t) => !got[t.id]),
    gan = chua.map((t) => ({ t, p: T.prog(t).p })).sort((a, b) => b.p - a.p)[0]?.t,
    nhom = (ten: string, L: DanhHieuST[], tour: boolean) =>
      L.length ? (
        <section className="stack" style={{ gap: 10 }} data-tour-at={tour ? 'titles-grid' : undefined}>
          <h3 className="text-16 flex gap-2 items-baseline">
            {ten} <span className="muted">{L.length}</span>
          </h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3 max-640:grid-cols-[1fr]">
            {L.map((t) => (
              <The key={t.id} t={t} ngay={got[t.id]} deo={wear === t.id} />
            ))}
          </div>
        </section>
      ) : null;
  return (
    <>
      <section className="hero tt-hero [&_p]:mt-0 [&_p]:max-w-[100ch] max-640:[&_p]:text-14" data-tour-at="titles-wear">
        <div className="tt-hero-m">{dang ? <Huy t={dang} s={96} /> : gan ? <Huy t={gan} s={96} mo /> : null}</div>
        <div className="stack" style={{ gap: 6 }}>
          <div className="eyebrow">{dang ? 'Danh hiệu đang đeo' : 'Bộ sưu tập danh hiệu'}</div>
          <h2>{dang ? dang.title : co.length ? 'Chọn một danh hiệu để đeo' : 'Danh hiệu đầu tiên đang chờ bạn'}</h2>
          <p>
            {dang ? (
              'Danh hiệu này hiện cạnh tên bạn ở Hồ sơ và Trang chủ. Muốn đổi, bạn bấm vào danh hiệu khác bên dưới.'
            ) : gan ? (
              <>
                {'Gần nhất: '}
                <b>{gan.title}</b>
                {`. ${T.how(gan)}.`}
              </>
            ) : (
              'Khi học xong một bài, xong chặng hay đạt điểm thi thử, bạn sẽ nhận được danh hiệu.'
            )}
          </p>
          <div className="tt-count flex items-center gap-2.5 text-14 text-mute mt-1.5 max-w-[420px] [&_b]:text-ink">
            <span className="bar">
              <i style={{ width: `${ds.length ? Math.round((co.length / ds.length) * 100) : 0}%` }} />
            </span>
            <span>
              <b>{`${co.length}/${ds.length}`}</b> danh hiệu
            </span>
          </div>
        </div>
      </section>
      {ds.length ? null : (
        <div className="card empty">
          <Be mood="think" s={72} />
          <p className="muted">Trung tâm chưa mở danh hiệu nào. Khi có, danh hiệu sẽ hiện ở đây.</p>
        </div>
      )}
      {nhom('Đã đạt', co, !chua.length)}
      {nhom('Chưa đạt', chua, true)}
    </>
  );
}
dangKy('titles', () => ({ title: 'Danh hiệu', crumb: [A.url.profile(), 'Hồ sơ'], edit: () => '#/danh-hieu-suu-tam', than: <DanhHieu /> }));
