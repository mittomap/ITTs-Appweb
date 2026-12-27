import { useEffect, useState } from 'react';
import { A, type DeLuyen } from '../nen/app';
import { Be, DauTrang, Icon, MoDau } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';
import { NhomDe, NutSoSai, TheDe, diemCao } from './the-de';

/* Luyện tập: mỗi kỳ thi là một kho đề riêng, có địa chỉ riêng (A.url.kho, anh 27/12/2026). Trong kho: đề theo kỹ năng và đề Tổng hợp */
const t = A.uiTx,
  BG = 'itts-timer-per';
/* Ô Bấm giờ: mặc định không tích, nhớ riêng từng đề */
const docGio = (): Record<string, 1> => {
  try {
    return JSON.parse(localStorage.getItem(BG) || '{}');
  } catch (e) {
    return {};
  }
};
const locCua: Record<string, string> = {}; /* bộ lọc kỹ năng của từng kho: sang kho khác, mở một đề rồi quay lại thì còn; vào bằng menu Luyện tập thì về Tất cả */
let tuDe = false; /* vừa mở một đề: quay lại thì giữ bộ lọc, kể cả khi chỉ có một kho */
/* Hàng tab ba kho đề: chỉ hiện khi học viên mở được từ hai kho (A.testExams) */
function TabKho({ ds, ky }: { ds: string[]; ky: string }) {
  if (ds.length < 2) return null;
  return (
    <nav className="sh-seg pr-kho" data-tour-at="kho" aria-label={t('prKhoAria')}>
      {ds.map((e) => (
        <a key={e} data-ex={e} href={A.url.kho(e)} aria-current={ky === e ? 'page' : undefined}>
          <span>{t('prKho', { kythi: e })}</span> <i>{A.PRACTICE.filter((x) => A.examOf(x) === e).length}</i>
        </a>
      ))}
    </nav>
  );
}
const dau = (s: string) => s.split('**').map((x, i) => (i % 2 ? <b key={i}>{x}</b> : x)); /* **chữ đậm** gõ trong admin */

/* thieu: kỳ thi ghi trên link mà người này không mở được kho */
function LuyenTap({ ky, thieu }: { ky: string; thieu?: string }) {
  useDuLieu();
  const giu = useGiuCho(),
    [loc0, datLoc0] = useState(locCua[ky] || 'all'),
    [mo, datMo] = useState<string[]>([]) /* nhóm đang mở hết đề */,
    [gio, datGio] = useState(docGio);
  const datLoc = (k: string) => datLoc0((locCua[ky] = k));
  useEffect(() => {
    if (A.testExams(A.PRACTICE).length > 1) document.title = t('prKho', { kythi: ky }) + ' · The Tutors'; /* lịch sử trình duyệt phân biệt được ba kho */
  }, []);
  const trong = A.PRACTICE.filter((x) => A.examOf(x) === ky),
    khach = !!(A.auth && A.auth.guest);
  /* Khối trên cùng (Bài Mentor giao, Luyện nhanh) lấy câu VSTEP nên chỉ hiện ở VSTEP; kỳ thi khác thì mời đúng đề của kỳ thi đó (23/12/2026).
     Hàng tab kho đề đứng trên cùng, không nhảy khi sang kho khác */
  const tren = ky === 'VSTEP',
    baiGiao = <Html h={A.mhwCard()} />,
    chonKy = (
      <>
        <TabKho ds={A.testExams(A.PRACTICE)} ky={ky} />
        {thieu ? (
          <p className="muted g-try pr-khono" role="status">
            <Icon ve="info" s={15} />
            <span>
              {t('prKhoNo', { can: thieu, kythi: ky }) + ' '}
              <a href="#/khoa-hoc">{t('prKhoNoB', { can: thieu })}</a>
            </span>
          </p>
        ) : null}
      </>
    );
  if (!trong.length)
    return (
      <>
        <DauTrang dau={null} ten={`Luyện tập ${ky}`} />
        {chonKy}
        {tren ? <Html h={A.practiceTop(ky)} /> : baiGiao}
        <Html h={A.testEmpty(ky, 'luyện tập')} />
      </>
    );
  const chiTongHop = trong.every((x) => x.skill === 'mixed') /* kỳ thi mới có đề Tổng hợp (TOEIC): không hiện hàng lọc kỹ năng, không nói tới bấm giờ */,
    KN = (ky === 'APTIS' ? ['core'] : []).concat(Object.keys(A.skillMeta), 'mixed').filter((k) => trong.some((x) => x.skill === k)),
    loc = loc0 !== 'all' && !KN.includes(loc0) ? 'all' : loc0;
  const batGio = (x: DeLuyen) => gio[x.id] === 1,
    nhap = (x: DeLuyen) => (x.skill === 'mixed' || batGio(x) ? null : A.practiceDraft(x)),
    dang = (x: DeLuyen) => (x.skill === 'mixed' ? A.mixState(x).on : !!nhap(x));
  const ds = trong.filter((x) => loc === 'all' || x.skill === loc).sort((a, b) => (dang(a) ? 0 : 1) - (dang(b) ? 0 : 1)) /* đề đang làm dở lên đầu nhóm */,
    G = A.testGroups(ds, ky) /* theo đầu ra, mục tiêu của học viên lên đầu */;
  const vao = (x: DeLuyen) => {
    tuDe = true;
    A.loc.hash = A.url.exam(x.id, !batGio(x));
  };
  const the = (x: DeLuyen) => {
    const m = A.skMeta(x.skill),
      b = diemCao(x.id),
      khoa = !A.guestCan('p', x.id) && !A.testDone('p', x.id),
      mx = x.skill === 'mixed' ? A.mixState(x) : null,
      n = khoa ? null : nhap(x),
      on = !!(mx ? mx.on : n),
      xong = !!(mx && mx.tot && mx.n >= mx.tot);
    return (
      <TheDe
        key={x.id}
        id={x.id}
        ky={ky}
        khoa={khoa}
        hinh={
          <span className="ico" style={{ background: m.tint, color: m.color }}>
            <Icon ve={m.icon} s={18} />
          </span>
        }
        loai={mx ? A.testKinds([...new Set(x.blocks!.map((y) => y.skill))]) : m.name}
        dang={on}
        tt={
          on
            ? n && !n.tot
              ? t('tcGoing')
              : t('mixGoing', n ? { n: n.n, tong: n.tot } : { n: mx!.n, tong: mx!.tot })
            : A.testBest(b) || (xong ? t('mixSelf') : '')
        }
        ten={x.title}
        ta={x.desc}
        so={[
          t(mx ? 'tcAbout' : 'tcMins', { phut: x.mins }),
          mx && t('mixParts', { n: mx.tot }),
          on && b >= 0 ? A.testBest(b) : A.diff(x.level).name,
        ]}
        xem={!mx && !khoa && A.lastResult(x.id) ? A.url.result(x.id) : undefined}
        chan={
          <>
            <button className={'btn btn-sm ' + (on ? 'b-r' : 'b-o')} data-start={x.id} onClick={() => vao(x)}>
              {t(on ? 'mixGo' : xong ? 'tcSee' : b >= 0 ? 'tcAgain' : 'tcStart')}
            </button>
            {mx || khach ? null : (
              <label className="tc-timer" data-tour-at="timer" title={`Tích để tính giờ ${x.mins} phút, nộp bài mới xem đáp án`}>
                <input
                  type="checkbox"
                  data-timer={x.id}
                  checked={batGio(x)}
                  onChange={(e) => {
                    const M = docGio();
                    if (e.target.checked) M[x.id] = 1;
                    else delete M[x.id];
                    localStorage.setItem(BG, JSON.stringify(M));
                    datGio(M);
                  }}
                />
                <span>Bấm giờ</span>
              </label>
            )}
          </>
        }
      />
    );
  };
  /* Xem Tất cả: mỗi đầu ra hiện vài đề đầu (điện thoại 3, máy tính 6), bấm Xem đủ để mở hết */
  const it = matchMedia('(max-width: 700px)').matches ? 3 : 6;
  const nhom = (g: (typeof G)[number]) => {
    const dai = loc === 'all' && g.list.length > it + 1,
      het = mo.includes(g.id);
    return (
      <NhomDe
        key={g.id}
        loai="p"
        ky={ky}
        ten={g.title}
        phu={g.sub}
        ds={g.list}
        hien={dai && !het ? it : undefined}
        the={the}
        them={
          dai ? (
            <button
              className="btn b-o btn-sm"
              data-allg={g.id}
              style={{ alignSelf: 'center' }}
              onClick={(e) => giu(e.currentTarget, () => datMo(het ? mo.filter((x) => x !== g.id) : mo.concat(g.id)))}
            >
              {het ? t('practiceLess') || 'Thu gọn' : (t('practiceMore') || 'Xem đủ {n} đề').replace('{n}', String(g.list.length))}
            </button>
          ) : null
        }
      />
    );
  };
  /* Kỳ thi khác VSTEP: mời đúng một đề nên làm trước (đang làm dở, không thì đề đầu chưa làm của mục tiêu) */
  const lam = G.flatMap((g) => g.list).filter((x) => A.guestCan('p', x.id)),
    moi = lam.find(dang) || lam.find((x) => !A.testDone('p', x.id)) || lam[0];
  const nut = (k: string, ten: string) => (
    <button
      key={k}
      data-filter={k}
      data-tour-at={k === 'mixed' ? 'mix' : undefined}
      aria-pressed={loc === k}
      onClick={(e) => giu(e.currentTarget, () => datLoc(k))}
    >
      {k !== 'all' ? <Icon ve={A.skMeta(k).icon} s={15} /> : null}
      {ten + ' '}
      <small>{trong.filter((x) => k === 'all' || x.skill === k).length}</small>
    </button>
  );
  return (
    <>
      {chonKy}
      {tren ? (
        <Html h={A.practiceTop(ky)} />
      ) : (
        <>
          {baiGiao}
          {moi ? (
            <MoDau
              mood="hi"
              tren={t(dang(moi) ? 'hzTestGo' : 'hzTestK')}
              ten={moi.title}
              phu={[A.skMeta(moi.skill).name, t(moi.skill === 'mixed' ? 'tcAbout' : 'tcMins', { phut: moi.mins })].join(' · ')}
              nut={
                <button className="btn b-r" data-start={moi.id} onClick={() => vao(moi)}>
                  {t(dang(moi) ? 'mixGo' : 'hzStart') + ' '}
                  <Icon ve="next" s={18} />
                </button>
              }
            />
          ) : null}
        </>
      )}
      <Html h={A.testNote(ky)} />
      <div className="pr-filters">
        <div className="row c-tabs" id="pr-filter" data-nosnap="">
          <div className="filters pr-sk" role="group" aria-label="Lọc theo kỹ năng">
            {chiTongHop ? null : [nut('all', 'Tất cả'), ...KN.map((k) => nut(k, A.skMeta(k).name))]}
          </div>
          <NutSoSai loai="p" ky={ky} />
        </div>
        <p className="muted pr-how">
          {chiTongHop
            ? t('mixLead' + (A.MOCKS.some((x) => A.examOf(x) === ky) ? '' : 'NoMock'))
            : loc === 'mixed'
              ? t('mixLead')
              : dau(t('prNote'))}
        </p>
      </div>
      <div className={'grp-flow' + (G.every((g) => g.list.length < 2) ? ' g1' : '')}>{G.map(nhom)}</div>
      {ds.length ? null : (
        <div className="card empty">
          <Be mood="think" s={72} />
          <p>{`Chưa có đề ${ky} cho kỹ năng này.`}</p>
        </div>
      )}
    </>
  );
}
/* maKho: kho ghi trên địa chỉ (#/luyen-tap/kho-de-aptis). #/luyen-tap mở kho của kỳ thi đang theo; có từ hai kho thì địa chỉ đổi theo kho đang xem */
dangKy('practice', (maKho) => {
  const can = maKho && maKho.toUpperCase();
  if (can && !(can in A.EXAMS)) return null;
  const KY = A.testExams(A.PRACTICE),
    muon = can || A.pickExam(),
    ky = KY.includes(muon) ? muon : KY[0] || 'VSTEP',
    tat = !!can && !A.examList().includes(can) /* admin đang ẩn kỳ thi này: không nhắc tên nó */,
    thieu = can && can !== ky && !tat ? can : undefined;
  if (!can && !tuDe) Object.keys(locCua).forEach((k) => delete locCua[k]);
  tuDe = false;
  if (can === ky) A.pickExam(ky); /* Thi thử, trợ lý bé theo kỳ thi vừa chọn */
  return {
    title: 'Luyện tập',
    edit: () => '#/soan/luyen-tap',
    path: () => (A.testExams(A.PRACTICE).length > 1 ? A.url.kho(ky) : '#/luyen-tap'),
    than: <LuyenTap ky={ky} thieu={thieu} />,
  };
});
