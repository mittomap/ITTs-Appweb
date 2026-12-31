import { useLayoutEffect, useRef } from 'react';
import { A, chu } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { GioLam, cot } from '../nen/lam-bai';
import { useMay, useNhip } from '../nen/may';
import { ChoBatDau, MotDe } from './MotDe';
import { daVao, type MayTongHop } from './mayTongHop';

const t = A.uiTx;
/* Thanh đầu bài: dãy phần của đề, bấm số nào mở phần đó */
function Thanh({ H }: { H: MayTongHop }) {
  useNhip(H, 'go');
  const { P, B, at } = H,
    day = useRef<HTMLElement>(null);
  /* Điện thoại: dãy phần trượt tới phần đang làm */
  useLayoutEffect(() => {
    const n = day.current,
      on = n && n.querySelector<HTMLElement>('.mk-step.on');
    if (on) n.scrollLeft = on.offsetLeft - n.offsetLeft - 40;
  }, [at]);
  return (
    <header className="exam-bar mx-bar max-900:flex-wrap">
      <div className="row" style={{ gap: 12 }}>
        {at < 0 ? (
          <a className="ib" href={A.url.kho(A.examOf(P))} aria-label="Thoát bài luyện" data-guard={H.dongHo && H.started ? t('cgThoat') : undefined}>
            <Icon ve="back" />
          </a>
        ) : (
          <button className="ib" data-mix={-1} aria-label={t('mixBack')} title={t('mixBack')} onClick={() => H.toi(-1)}>
            <Icon ve="back" />
          </button>
        )}
        <div>
          <div className="eyebrow">{[P.kn ? t('ltMini') : A.mixMeta.name, A.examOf(P), A.deGoc(P) ? t('ltTrich', { de: A.deGoc(P)!.title }) : ''].filter(Boolean).join(' · ')}</div>
          <b>{P.title}</b>
        </div>
      </div>
      {H.started && !(at < 0 && !Object.keys(H.bai().p).length) ? (
        <nav className="mk-steps flex items-center gap-1.5 flex-wrap ml-auto mr-3 max-860:order-3 max-860:w-full max-860:m-0 max-480:[&:has(>.mk-step:nth-of-type(5))]:gap-1 max-480:[&:has(>.mk-step:nth-of-type(5))]:flex-nowrap max-480:[&:has(>.mk-step:nth-of-type(5))]:overflow-x-auto max-480:[&:has(>.mk-step:nth-of-type(5))]:[scrollbar-width:none] max-480:[&:has(>.mk-step:nth-of-type(5))]:min-w-0" aria-label="Các phần của đề" ref={day}>
          {B.map((b, i) => {
            const xong = H.xong(i) && !H.boQua(i);
            return (
              <button
                key={i}
                className={'mk-step' + (i === at ? ' on' : xong ? ' done' : '')}
                data-mix={i}
                aria-current={i === at ? 'step' : undefined}
                aria-label={H.nhan(i)}
                onClick={() => H.toi(i)}
              >
                {xong ? <Icon ve="check" s={13} /> : null}
                {`${xong ? ' ' : ''}${i + 1} ${H.tenKyNang(i)}`}
              </button>
            );
          })}
        </nav>
      ) : null}
      {H.dongHo && H.started ? <GioLam M={H} con={() => H.left} thap={60} tong={P.mins * 60} chu={chu('mkConLai1', 'còn lại')} /> : null}
      <Html
        h={A.reportBtn(
          { where: P.title + (at < 0 ? '' : ' · ' + H.nhan(at)), ...A.duongDe(at < 0 ? P : A.mixPart(P, at)) },
          'bar',
        )}
      />
    </header>
  );
}
/* Danh sách phần: làm phần nào trước cũng được; đủ phần thì hiện kết quả cả đề */
function DanhSachPhan({ H }: { H: MayTongHop }) {
  const { P, B } = H,
    EX = A.examOf(P),
    het = H.hetPhan() && !H.gio /* có bấm giờ: xong là sang màn kết quả */,
    ke = H.ke(),
    { r, n } = H.tong(),
    tl = (i: number) => {
      const s = H.diem(i);
      return s && s.n ? s.r / s.n : 1;
    },
    /* Phần đúng thấp nhất (dưới 70%): gợi ý xem lại */
    yeu = B.reduce((w, b, i) => (tl(i) < 0.7 && (w < 0 || tl(i) < tl(w)) ? i : w), -1),
    mua = !A.examOn(EX) /* khách, chưa có khóa còn hạn: xong đề thử thì có lối xem khóa */,
    tuCham = B.some((b) => !b.qs || b.skill === 'writing') /* có phần Viết, Nói tự so bài mẫu (TOEIC Nghe Đọc thì không) */,
    bo = B.filter((b, i) => H.xong(i) && H.boQua(i)).length,
    cu = het ? null : A.store.get().tests.find((x) => x.id === P.id && x.score10 != null); /* đang làm lại: nhắc kết quả đã ghi */
  return (
    <div className="exam" style={cot(760)}>
      <div className="stack">
        {het ? (
          <section className="card pad score rl-score mx-res [&>div:first-child]:flex-none">
            <div>
              <Be mood={!n || r / n >= 0.7 ? 'happy' : r / n >= 0.5 ? 'think' : 'sad'} s={72} />
            </div>
            <div>
              <div className="eyebrow">{t('mixAll')}</div>
              {n ? (
                <>
                  <div className="big">
                    {r}
                    <small style={{ fontSize: 20, color: 'var(--mute)' }}>{'/' + n}</small>
                  </div>
                  {tuCham ? <p className="muted">{t('mixResult', { dung: r, tong: n })}</p> : null}
                  {bo ? <p className="mx-0 mt-2 mb-0">{t('mixSkipped', { n: bo })}</p> : null}
                  {yeu >= 0 ? (
                    <p className="mx-0 mt-2 mb-0">
                      <b>{t('mixWeak', { phan: H.nhan(yeu) })}</b>
                    </p>
                  ) : null}
                </>
              ) : null}
            </div>
          </section>
        ) : null}
        <section className="card pad stack mx-home">
          {het ? null : (
            <>
              <div className="row" style={{ gap: 8 }}>
                {H.dongHo ? null : (
                  <span className="tag t-gray">
                    <Icon ve="clock" s={13} />
                    {' ' + t('mixAbout', { phut: P.mins })}
                  </span>
                )}
                <Html h={A.diffTag(P.level)} />
              </div>
              <h2>{P.title}</h2>
              <p className="muted">{P.desc}</p>
              {cu ? (
                <p className="mx-0 mt-2 mb-0">
                  <b>{t('mixLast', { diem: cu.score10!.toFixed(1) })}</b>
                </p>
              ) : null}
            </>
          )}
          <div className="mx-list flex flex-col gap-2">
            {B.map((b, i) => {
              const m = A.skMeta(b.skill),
                s = H.diem(i);
              /* chưa làm thì không gắn nhãn, như thẻ đề */
              const nhan: [string, string] | null = H.gio && H.xong(i)
                ? ['t-gray', t('mixSelf')]
                : H.xong(i)
                ? s
                  ? [s.r / s.n < 0.7 ? 't-amb' : 't-grn', t('mixOkOf', { dung: s.r, tong: s.n })]
                  : ['t-gray', t(H.boQua(i) ? 'mixSkip' : 'mixSelf')]
                : daVao(H.st(i))
                  ? ['t-amb', t('mixDoing')]
                  : null;
              return (
                <button key={i} className="mx-row" data-mix={i} onClick={() => H.toi(i)}>
                  <span className="ico" style={{ background: m.tint, color: m.color }}>
                    <Icon ve={m.icon} s={18} />
                  </span>
                  <span className="flex-1 min-w-0 flex flex-col gap-0.5 max-480:flex-[1_1_calc(100%_-_48px)] [&_small]:text-13 [&_small]:text-mute">
                    <b>{b.title || m.name}</b>
                    <small>{`${m.name} · ${b.qs ? A.soYDe(b.qs) + ' câu' : b.stages ? b.stages.length + ' câu nói' : 'Từ ' + b.min + ' từ'}`}</small>
                  </span>
                  {nhan ? <span className={'tag ' + nhan[0]}>{nhan[1]}</span> : null}
                </button>
              );
            })}
          </div>
          {het ? null : (
            <p className="muted flex gap-2 text-14 m-0 [&_svg]:flex-none [&_svg]:mt-0.5">
              <Icon ve="info" s={15} />
              <span>{H.gio ? t('mixNoteGio') : t('mixNote') + (tuCham ? ' ' + t(B.every((b) => b.skill === 'writing') ? 'mixNoteViet' : B.every((b) => b.skill === 'speaking') ? 'mixNoteNoi' : 'mixNoteOwn') : '')}</span>
            </p>
          )}
          <div className="row mx-acts gap-2.5 flex-wrap justify-end">
            {het ? (
              <>
                {A.wbook && !(A.auth && A.auth.guest) ? <Html h={A.wbook.link('p', P.id)} /> : null}
                <button className="btn b-o" data-mixall="" onClick={() => H.lamLaiHet()}>
                  {t('mixRedoAll')}
                </button>
                <a className={'btn ' + (mua || (A.wbook && A.wbook.count('p', P.id)) ? 'b-o' : 'b-r')} href={A.url.kho(A.examOf(P))}>
                  {t('mixOther')}
                </a>
                {mua ? (
                  <button className="btn b-r" data-testbuy={EX}>
                    {(t('testLockB') || 'Xem khóa {ky}').replace('{ky}', EX)}
                  </button>
                ) : null}
              </>
            ) : ke < 0 ? null : (
              <button className="btn b-r" data-mix={ke} onClick={() => H.toi(ke)}>
                {t(H.dangDo() ? 'mixGoPart' : 'mixStart', { phan: H.nhan(ke) }) + ' ›'}
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
function ChanPhan({ H }: { H: MayTongHop }) {
  const k = H.ke();
  return (
    <div className="mk-foot flex gap-2.5 items-center justify-end flex-wrap px-0 py-1.5 mx-foot">
      <button className="btn b-o" data-act="again" onClick={H.phan!.lamLai}>
        {t('mixRedoPart')}
      </button>
      <button className="btn b-r" data-mix={k} onClick={() => H.toi(k)}>
        {k < 0 ? t('mixEnd') : t('mixNext', { phan: H.nhan(k) }) + ' ›'}
      </button>
    </div>
  );
}
export function TongHop({ H }: { H: MayTongHop }) {
  const khung = useMay(H),
    { at, phan, B, P } = H,
    b = B[at];
  return (
    <div ref={khung.ref} className={phan ? 'mx-run' : 'lesson'}>
      {phan ? (
        <MotDe
          key={H.luot}
          M={phan}
          phan={{
            tren: (
              <>
                <Thanh H={H} />
                <div className="mx-h">
                  <h2>{`${t('mixPartNo', { n: at + 1, tong: B.length })} · ${b.title || H.tenKyNang(at)}`}</h2>
                  {b.note ? <p className="muted">{b.note}</p> : null}
                </div>
              </>
            ),
            ketQua: (diem, noi) => (
              <section className="card pad score rl-score">
                <div>
                  <div className="eyebrow">{H.tenKyNang(at)}</div>
                  <div className="big">
                    {diem.split('/')[0]}
                    <small style={{ fontSize: 20, color: 'var(--mute)' }}>{'/' + diem.split('/')[1]}</small>
                  </div>
                  <Html h={noi} />
                </div>
              </section>
            ),
            chan: <ChanPhan H={H} />,
          }}
        />
      ) : (
        <>
          <Thanh H={H} />
          {H.started ? <DanhSachPhan H={H} /> : <ChoBatDau T={P} nhan={A.skMeta(P.kn || P.skill)} phu={`${t('mixParts', { n: B.length })} · ${t('tcMins', { phut: P.mins })}`} batDau={H.batDau} />}
        </>
      )}
    </div>
  );
}
