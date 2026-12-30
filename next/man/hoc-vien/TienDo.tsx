import { useState, type ReactNode } from 'react';
import { A, chu, type BaiThi } from '../nen/app';
import { Be, Icon, MoDau } from '../nen/chung';
import { DuongNho } from '../nen/duong';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';
import { NhaTienTri } from '../lo-trinh/manh';
import { BieuDo } from './BieuDo';

/* Tiến độ: 0) hai khối biểu đồ (BieuDo.tsx, 30/12/2026), 1) khối mở đầu của chặng đang chọn, 2) Tổng quan (tỷ lệ đậu, thi thử, điểm luyện tập), 3) kỹ năng, 4) thói quen học, 5) lịch sử.
   Phần tính (chặng nào hiện, tỷ lệ đúng từng kỹ năng, link mở lại bài cũ): A.tienDo ở src/js/views/pages.js */
const KHOA = 'itts-prog-c';
/* Chặng đang xem: lần trước đã chọn, không thì chặng đang học của kỳ thi đang theo */
function chonChang() {
  const L = A.tienDo.ky(),
    e = sessionStorage.getItem('itts-ex');
  let cid = sessionStorage.getItem(KHOA);
  const k = L.find((c) => c.id === cid);
  if (e && (!k || k.exam !== e)) {
    const C = L.filter((c) => c.exam === e);
    cid = (C.find((c) => c.id === A.myCourse()) || C.find((c) => A.courseAccess(c.id) === 'on') || C[0] || { id: cid }).id;
  }
  if (L.some((c) => c.id === cid)) return cid!;
  return (L.find((c) => c.id === A.myCourse()) || L.find((c) => c.id === A.MAIN_COURSE) || L[0] || { id: '' }).id;
}

function KyNang({ sk }: { sk: Record<string, [number, number]> }) {
  return (
    <div className="skill-rows">
      {Object.entries(sk).map(([k, [dung, tong]]) => {
        const m = A.skillMeta[k],
          du = tong >= 5 /* mới làm vài câu thì chưa đủ để nói bao nhiêu % */,
          v = du ? Math.round((dung / tong) * 100) : 0;
        return (
          <div key={k} className="skill-row grid grid-cols-[150px_minmax(0,1fr)_56px] gap-3.5 items-center text-14 max-480:grid-cols-[110px_minmax(0,1fr)_44px]">
            <span className="nm">
              <span className="ico" style={{ width: 30, height: 30, borderRadius: 8, background: m.tint, color: m.color }}>
                <Icon ve={m.icon} s={15} />
              </span>
              {m.name}
            </span>
            <div className="bar">
              <i style={{ width: v + '%', background: m.color }} />
            </div>
            <span className="v">{du ? v + '%' : '–'}</span>
          </div>
        );
      })}
    </div>
  );
}
/* Chưa có điểm: bày sẵn các kỹ năng, bấm ô nào làm bài đầu tiên của kỹ năng đó */
function KyNangTrong({ ky }: { ky: string }) {
  const L = (ky === 'APTIS' ? ['core'] : []).concat(['listening', 'reading', 'writing', 'speaking']).flatMap((k) => {
    const P = A.PRACTICE.filter((x) => x.skill === k && A.examOf(x) === ky);
    return P.length ? [{ k, m: A.skMeta(k), T: P.find((x) => A.guestCan('p', x.id)) }] : [];
  });
  if (L.length < 2) return null;
  return (
    <section className="stack">
      <h2>{A.uiTx('hzSkill')}</h2>
      <div className="hz-next hz-sk max-640:grid-cols-[repeat(2,minmax(0,1fr))]!">
        {L.map(({ k, m, T }) => {
          const ruot = (
            <>
              <span className="ico" style={{ background: m.tint, color: m.color }}>
                <Icon ve={m.icon} s={20} />
              </span>
              <b>{m.name}</b>
              <i className="bar" />
              <span className="muted">{A.uiTx('hzNoScore')}</span>
              {T ? (
                <small>
                  {A.uiTx('hzTry1') + ' '}
                  <Icon ve="next" s={14} />
                </small>
              ) : null}
            </>
          );
          return T ? (
            <a key={k} href={A.url.exam(T.id)} className="card hz-n flex flex-col gap-1 p-4.5 text-inherit no-underline can-hover:hover:bg-acT max-640:px-4 max-640:py-3.5 [&_small]:font-bold [&_small]:text-acI [&_b]:text-[16.5px] [&_b]:leading-[1.3]">
              {ruot}
            </a>
          ) : (
            <div key={k} className="card hz-n flex flex-col gap-1 p-4.5 text-inherit no-underline can-hover:hover:bg-acT max-640:px-4 max-640:py-3.5 [&_small]:font-bold [&_small]:text-acI [&_b]:text-[16.5px] [&_b]:leading-[1.3]">
              {ruot}
            </div>
          );
        })}
      </div>
    </section>
  );
}
const coKyNang = (ky: string) =>
  new Set(A.PRACTICE.filter((x) => A.examOf(x) === ky && /^(core|listening|reading|writing|speaking)$/.test(x.skill)).map((x) => x.skill)).size > 1;

function diem(t: BaiThi): ReactNode {
  if (t.score10 == null) return t.trang ? A.uiTx('histTrang') : t.skill === 'speaking' ? 'Đã nói' : t.words + ' từ';
  return (
    <>
      {t.n ? (
        <>
          <small className="muted">{A.uiTx('histRaw', { dung: A.num1(t.r), tong: t.n })}</small>{' '}
        </>
      ) : null}
      {A.num1(t.score10) + '/10'}
      {t.phan ? (
        <>
          {' '}
          <small className="muted">{A.uiTx('histPhan')}</small>
        </>
      ) : null}
    </>
  );
}
function LichSu({ ds }: { ds: BaiThi[] }) {
  const PT = A.pager('tests', ds, { don: 'pgkLuot' });
  return (
    <section className="card pad stack pg-sec gap-3">
      <div className="row">
        <h3 className="pg-h3">{'Lịch sử luyện tập & thi thử'}</h3>
      </div>
      {ds.length ? (
        <>
          <div className="hist flex flex-col [&_a]:text-inherit [&_a]:no-underline can-hover:[&_a:hover]:text-acI" data-pgl="tests">
            {PT.rows.map((t) => {
              const u = A.tienDo.link(t),
                canThiep = !!t.flags && A.clk.cheated(t.flags);
              const ruot = (
                <>
                  <span>
                    {t.title}
                    {t.flags ? (
                      <>
                        {' '}
                        <i className={`tag ${canThiep ? 't-red' : 't-gray'} not-italic text-11 px-1.75 py-0.5 ml-1 [vertical-align:1px]`} title={A.clk.text(t.flags)}>
                          {canThiep ? 'Có can thiệp' : 'Rời trang'}
                        </i>
                      </>
                    ) : null}
                  </span>
                  <span className="muted">{new Date(t.date).toLocaleDateString('vi-VN')}</span>
                  <b>
                    {diem(t)}
                    {u ? <Icon ve="next" s={14} /> : null}
                  </b>
                </>
              );
              const k = ds.indexOf(t);
              return u ? (
                <a key={k} href={u}>
                  {ruot}
                </a>
              ) : (
                <div key={k}>{ruot}</div>
              );
            })}
          </div>
          <Html h={PT.html} />
        </>
      ) : (
        <p className="muted">{A.uiTx('progNoHist')}</p>
      )}
    </section>
  );
}

function TienDo() {
  useDuLieu();
  const giu = useGiuCho(),
    [cid, datCid] = useState(chonChang),
    owned = A.tienDo.ky(),
    st = A.store.get(),
    c = owned.find((x) => x.id === cid),
    tests = st.tests || [];
  const doi = (id: string, nut: Element) => {
    sessionStorage.setItem(KHOA, id);
    A.pickExam((A.findCourse(id) || { exam: '' }).exam);
    giu(nut, () => datCid(id));
  };
  /* Điểm luyện tập trung bình chỉ tính đề của kỳ thi đang xem. Kỳ thi chưa có đề (TOEIC học bằng video) thì không hiện ô điểm, lối sang Luyện tập */
  const ky = c ? c.exam : A.startExam(),
    kyCua = (t: BaiThi) => {
      const T = A.PRACTICE.find((x) => x.id === t.id);
      return T ? A.examOf(T) : 'VSTEP';
    },
    coDe = A.PRACTICE.some((x) => A.examOf(x) === ky),
    coThi = A.MOCKS.some((x) => A.examOf(x) === ky),
    de = tests.filter((t) => t.skill !== 'mock' && !t.phan && kyCua(t) === ky),
    coDiem = de.filter((t) => t.score10 != null),
    tb = coDiem.length ? coDiem.reduce((a, t) => a + t.score10!, 0) / coDiem.length : null,
    moi = !tests.length && !Object.keys(st.lessons || {}).length;

  if (!c && moi) {
    const H = A.heroCta();
    return (
      <>
        <MoDau
          mood="hi"
          ten={A.uiTx('hzFirst')}
          phu={A.uiTx(coDe ? 'progFresh' : 'progFreshLes')}
          nut={
            <>
              <a className="btn b-r" href={H.href}>
                {H.btn}
              </a>
              {coDe ? (
                <a className="btn b-o" href={A.url.kho(ky)}>
                  {A.uiTx('hzPrac')}
                </a>
              ) : null}
            </>
          }
        />
        <KyNangTrong ky={ky} />
      </>
    );
  }

  let hero: ReactNode = null,
    oThi: ReactNode = null,
    kyNang: ReactNode = null;
  if (c) {
    const cs = A.sessionsOf(c.id),
      quyen = A.courseAccess(c.id),
      nx = quyen === 'on' ? cs.find((x) => !A.sessionStats(x).done) : undefined,
      chuoi = A.store.streak(),
      ten = A.courseName(c);
    const chon =
      owned.length > 3 ? (
        <label className="pg-csel">
          <span className="vh">Chọn chặng</span>
          <select className="mt-1 px-2 py-1.5 rounded-8 border border-line2 text-14 bg-card text-ink" data-pcs="" value={cid} onChange={(e) => doi(e.target.value, e.target)}>
            {owned.map((x) => (
              <option key={x.id} value={x.id}>
                {A.courseName(x)}
              </option>
            ))}
          </select>
        </label>
      ) : owned.length > 1 ? (
        <div className="pg-ctabs flex gap-2 flex-wrap max-640:[&_button]:min-h-11" role="tablist" aria-label="Chọn chặng">
          {owned.map((x) => (
            <button key={x.id} role="tab" data-pc={x.id} aria-selected={x.id === cid} onClick={(e) => doi(x.id, e.currentTarget)}>
              {A.courseName(x)}
            </button>
          ))}
        </div>
      ) : (
        ten
      );
    hero = (
      <MoDau
        mood="happy"
        tren={chon}
        ten={
          <>
            {A.courseDoneN(c)}
            <small>{'/' + A.courseTotalN(c)}</small>
            {' ' + A.uiTx('hzSes')}
          </>
        }
        phu={nx ? A.uiTx('hzNextIs', { n: nx.no, ten: nx.title }) : null}
        giua={<DuongNho c={c} cur={nx} chu={A.courseDoneTx(c)} anChu khoa={quyen !== 'on'} />}
        nut={
          nx || quyen === 'exp' || chuoi > 0 ? (
            <>
              {nx ? (
                <a className="btn b-r" href={A.url.lesson(nx.id)}>
                  {A.uiTx(A.sessionStats(nx).started ? 'hzGoOn' : 'hzStart') + ' '}
                  <Icon ve="next" s={18} />
                </a>
              ) : quyen === 'exp' ? (
                <button type="button" className="btn b-r" data-renew={c.id}>
                  {chu('mapRenew', 'Gia hạn')}
                </button>
              ) : null}
              {chuoi > 0 ? (
                <button type="button" className="hz-tip" data-streak="">
                  <Icon ve="flame" s={16} />
                  {' ' + A.uiTx('hzStreak', { n: chuoi })}
                </button>
              ) : null}
            </>
          ) : null
        }
      />
    );
    /* Chưa có bài chấm điểm thì không bày biểu đồ trống, chỉ nói một câu là sẽ có gì */
    if (!tests.some((t) => t.score10 != null) && !cs.some((x) => A.sessionStats(x).started))
      return (
        <>
          {hero}
          {coKyNang(ky) ? (
            <KyNangTrong ky={ky} />
          ) : (
            <section className="card pad hz-wait flex items-center gap-4 text-ink max-640:flex-wrap [&>div]:flex-1 [&>div]:min-w-0 [&>svg]:text-acI [&>svg]:flex-none [&_p]:mx-0 [&_p]:mt-0.5 [&_p]:mb-0">
              <Icon ve="chart" s={28} />
              <div>
                <b>{A.uiTx('hzNoData')}</b>
                <p className="muted">{A.uiTx(coDe ? 'hzNoDataS' : 'progFreshLes')}</p>
              </div>
              {coDe ? (
                <a className="btn b-o" href={A.url.kho(ky)}>
                  {A.uiTx('hzPrac')}
                </a>
              ) : null}
            </section>
          )}
        </>
      );
    const thi = tests.filter((t) => {
      if (t.skill !== 'mock' || t.score10 == null || t.phan) return false;
      const M = A.MOCKS.find((x) => x.id === t.id);
      return M ? A.examOf(M) === c.exam : c.exam === 'VSTEP';
    });
    /* mới thi rút gọn (từng phần) thì chưa có điểm cả bài */
    const rutGon = tests.some((t) => {
      const M = t.skill === 'mock' && t.phan ? A.MOCKS.find((x) => x.id === t.id) : undefined;
      return !!M && A.examOf(M) === c.exam;
    });
    if (coThi && tests.some((t) => t.skill === 'mock' && (t.score10 != null || t.phan)))
      oThi = (
        <div className="card kpi">
          <small>{`Thi thử ${c.exam} gần nhất`}</small>
          <b>{thi.length ? A.num1(thi[0].score10) : '—'}</b>
          <small>{thi.length ? thi.length + ' lần thi' : A.uiTx(rutGon ? 'kpMkPhan' : 'kpMk0')}</small>
        </div>
      );
    kyNang = (
      <section className="card pad stack pg-sk">
        <h3 className="pg-h3">{'Kỹ năng trong bài học ' + ten}</h3>
        <p className="muted text-13 m-0">Tỷ lệ đúng trong những câu bạn đã làm.</p>
        {cs.length ? <KyNang sk={A.tienDo.kyNang(cs)} /> : <p className="muted">Chặng này chưa mở bài nào. Số liệu sẽ hiện khi bạn bắt đầu học.</p>}
      </section>
    );
  }
  /* Tỷ lệ đậu chỉ tính cho VSTEP (A.passOdds) */
  const dau = ky === 'VSTEP' && !!A.loTrinh.tienTri(),
    s1 = A.sessionsOf(cid || A.myCourse() || A.MAIN_COURSE)[0];
  return (
    <>
      <BieuDo cid={cid} ky={ky} />
      {hero}
      <section className="stack pg-sec gap-3">
        <div className="sec-h">
          <h2>Tổng quan</h2>
        </div>
        <div className={'pg-top grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3.5 items-stretch max-1100:grid-cols-[1fr] [&:has(.po-wait)]:grid-cols-[1fr]' + (dau ? '' : ' no-odds')}>
          {dau ? (
            <div className="card pad pg-odds flex items-center max-640:p-3.5">
              <NhaTienTri />
            </div>
          ) : null}
          <div className="kpis pg-kpis grid-cols-[repeat(2,minmax(0,1fr))] gap-3 max-640:gap-2.5 [&:not(:has(*))]:hidden">
            {oThi}
            {!coDe || (c && tb == null) ? null : (
              <div className="card kpi">
                <small>{`Điểm luyện tập ${ky} trung bình`}</small>
                <b>{tb == null ? '—' : A.num1(tb)}</b>
                <small>{tb == null ? 'Chưa làm đề nào' : de.length + ' đề'}</small>
              </div>
            )}
            {hero ? null : (
              <button className="card kpi kpi-btn" data-streak="">
                <small>
                  {'Chuỗi ngày học '}
                  <span className="inline-flex [vertical-align:-2px]" style={{ color: 'var(--red)' }}>
                    <Icon ve="flame" s={14} />
                  </span>
                </small>
                <b>{A.store.streak() + ' ngày'}</b>
                <small>Bấm để xem lịch</small>
              </button>
            )}
          </div>
        </div>
      </section>
      <section className="stack pg-sec gap-3">
        <div className="sec-h">
          <h2>{A.uiTx('tdSk2')}</h2>
          {coDe ? (
            <a className="muted" style={{ fontSize: 14 }} href={A.url.kho(ky)}>
              Mở Luyện tập
            </a>
          ) : null}
        </div>
        {moi ? (
          <div className="card empty">
            <Be mood="think" s={64} />
            <p className="muted">{A.uiTx(coDe ? 'progFresh' : 'progFreshLes')}</p>
            <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
              {s1 ? (
                <a className="btn b-r" href={A.url.lesson(s1.id)}>
                  Học Bài 1
                </a>
              ) : null}
              {coDe ? (
                <a className={'btn ' + (s1 ? 'b-o' : 'b-r')} href={A.url.kho(ky)}>
                  Làm đề luyện
                </a>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="pg-two grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3.5 max-900:grid-cols-[1fr] items-stretch [&:not(:has(>:nth-child(2)))]:grid-cols-[1fr]">
            {A.weakCard && A.myExams(A.examList()).includes('VSTEP') && A.weakTypes().some((x) => x.n) ? <Html h={A.weakCard()} /> : null}
            {kyNang}
          </div>
        )}
      </section>
      <section className="stack pg-sec gap-3">
        <div className="sec-h">
          <h2>Thói quen học</h2>
          <span className="muted" style={{ fontSize: 13 }}>
            Chung cho mọi chặng
          </span>
        </div>
        <div className="pg-two grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3.5 max-900:grid-cols-[1fr] items-stretch [&:not(:has(>:nth-child(2)))]:grid-cols-[1fr]">
          <Html h={A.streakWeek ? A.streakWeek() : ''} />
          <Html h={A.pace ? A.pace.card() : ''} />
        </div>
      </section>
      {coDe || coThi || tests.length ? <LichSu ds={tests} /> : null}
    </>
  );
}
dangKy('progress', () => ({ title: 'Tiến độ học tập', edit: () => '#/quy-tac-hoc', than: <TienDo /> }));
