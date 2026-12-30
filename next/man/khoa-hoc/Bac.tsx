import { CayChang, Cham, Doi, nenBac, type Mau } from './tranh';
import type { ReactNode } from 'react';
import { A, type KhoaHoc, type XetChang } from '../nen/app';
import { Be, Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';
import { DuongNho } from '../nen/duong';
import { TinhHinh } from '../lo-trinh/LoTrinh';

/* Bậc thang các chặng của một kỳ thi (anh chọn 30/12/2026): bấm một bậc để xem, đổi chặng; mỗi bậc ghi ngày học xong; bên dưới là tốc độ và bảng so sánh trước khi đổi.
   Trang bao ngoài: MotKhoa.tsx. Phép tính: A.xetChang, A.tocDoGoiY ở src/js/views/khoa.js. Chữ: bt* ở settings.js. Kiểm: scripts/khoa-test.js */
const t = A.uiTx,
  L = A.loTrinh,
  hoa = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const khach = () => !!(A.auth && A.auth.guest);
export const con = (c: KhoaHoc) => A.courseAccess(c.id) === 'on';
export const tenTocDo = (c: KhoaHoc) => A.tenTocDo(A.speedOf(c)).toLowerCase();
export const tenChang = (c: KhoaHoc) => A.stageRange(A.gocChang(c)) || c.target || '';
export const baiToi = (c: KhoaHoc) => {
  const n = A.coBai(c) ? A.nextSession(c.id) : null;
  return n && !A.sessionStats(n).done ? n : null;
};
export const xongHet = (c: KhoaHoc) => A.courseTotalN(c) > 0 && A.courseDoneN(c) >= A.courseTotalN(c);
/* Kỳ thi chỉ có một chương trình mỗi chặng (TOEIC): không nhắc tới tốc độ */
export const nhieuTocDo = (c: KhoaHoc) => A.tocDoCua(A.gocChang(c), c.id).filter((o) => o.c).length > 1;
export const tenDu = (c: KhoaHoc) => tenChang(c) + (nhieuTocDo(c) ? ', ' + ngan(c) : '');
/* tên ngắn: "cấp tốc" */
const ngan = (c: KhoaHoc) => tenTocDo(c).replace(/^tốc độ /, '');
const gio = (m: number) => (m < 58 ? L.gio(Math.max(5, Math.ceil(m / 5) * 5)) : Math.round(m / 60) + ' giờ');
const ngayNgan = (d: Date) => L.dayDu(d).slice(0, 5);
const dai = (n: number) => (n < 14 ? n + ' ngày' : Math.round(n / 7) + ' tuần');
const toiNgay = (d: Date) => Math.round((+d - +L.parse(A.today())) / 864e5) + 1;

export type TinhTrang = {
  ex: string;
  S: KhoaHoc[];
  C: KhoaHoc | null /* chặng đang học; null: khách, chưa mua, hết hạn, chưa chọn chặng */;
  hoi: boolean;
  hoc: boolean;
  mo: string;
  id: string;
};

/* ---------- Các bậc ---------- */
export function BacChang({ T, maCua, bam }: { T: TinhTrang; maCua: (g: KhoaHoc) => string; bam: (g: KhoaHoc, nut: Element) => void }) {
  const { ex, S, C, hoi, hoc, mo, id } = T,
    G = [...new Set(S.map((c) => A.gocChang(c)))],
    M = mo ? A.findCourse(mo)! : null,
    X = M && hoc && con(M) ? A.xetChang(ex, mo) : null,
    GL = A.goalLegs(ex),
    dich = X ? X.dich : GL.goal,
    iDich = G.findIndex((g) => String(g.target) === String(dich)),
    iMo = M ? G.indexOf(A.gocChang(M)) : -1,
    nhieu = G.length > 3;
  return (
    <div className="relative">
      <Doi />
    <ol
      className={
        '[list-style:none] m-0 p-0 grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-2.5 items-end max-640:gap-1.5' + (hoc ? ' -mt-3 max-640:mt-0' : ' mt-0')
      }
      style={kieu({ '--n': G.length })}
      data-tour-at="stages"
      aria-label={t('btList', { kythi: ex })}
    >
      {G.map((g, i) => {
        const P = A.tocDoCua(g, id)
            .map((o) => o.c)
            .filter(Boolean) as KhoaHoc[],
          dang = !!C && A.gocChang(C) === g,
          chon = i === iMo,
          thu = chon && hoc && (!C || C.id !== mo) /* chưa có quyền học thì chỉ là xem: nền nhạt, không nền đen */,
          da = P.some(xongHet),
          c = (dang ? (thu ? M! : C!) : X && X.khoa[g.id]) || (chon && M) || A.findCourse(maCua(g)) || g,
          doDang = P.reduce((n, p) => n + A.courseDoneN(p), 0),
          sau = hoc && iDich >= 0 && i > iDich,
          bo = hoc && !da && !dang && iMo >= 0 && i < iMo,
          ngay = X && !da ? X.moc[g.id] : null,
          bai = `${A.courseTotalN(c)} ${A.sesW(c)}`,
          toc = nhieuTocDo(c) && !nhieu ? hoa(ngan(c)) + ', ' : '';
        const phu =
          hoc && !con(g)
            ? t('btNone')
            : !hoc || hoi
              ? hoi
                ? g.fit || bai
                : doDang
                  ? t('btDid', { n: doDang })
                  : bai
              : da
                ? t('btDone')
                : dang && !thu
                  ? toc + `${A.courseDoneN(c)}/${bai}`
                  : bo
                    ? doDang
                      ? t('btDid', { n: doDang })
                      : t('btSkip')
                    : sau
                      ? t('btAfter')
                      : X && X.khoa[g.id]
                        ? toc + bai
                        : bai;
        const nen = thu
            ? 'bg-ink text-white [border-color:var(--ink)]'
            : dang /* nền cam nhạt chỉ có nghĩa đang học (docs/10 mục 59) */
              ? 'bg-acT text-ink border-transparent'
              : nenBac(i) + ' text-ink border-transparent can-hover:hover:[filter:brightness(.97)]',
          mo2 = thu ? 'text-white' : 'text-mute',
          co = iDich === i && hoc && !hoi;
        return (
          <li key={g.id} data-ckid={g.id} className={'kc-s relative ' + 'pt-13 max-640:pt-12' + (dang ? ' on' : '') + (chon ? ' mo' : '')} style={kieu({ '--i': i })}>
            {dang ? (
              <span className="absolute top-0 left-4 max-640:left-1.5" aria-hidden="true">
                <Be mood="happy" s={nhieu ? 44 : 52} />
              </span>
            ) : null}
            <span className={'absolute top-1 right-3 w-11 h-12 max-640:right-1 max-640:top-4.5 max-640:w-7 max-640:h-7.5' + (dang || co ? ' max-640:hidden' : '')} aria-hidden="true">
              <CayChang i={i} n={G.length} />
            </span>
            {co ? (
              <span className={'absolute top-6 flex items-center gap-1.5 text-14 font-semibold max-640:text-12 max-640:gap-0.5 ' + (dang ? 'left-20 max-640:left-15' : 'left-4 max-640:left-1')}>
                <Icon ve="flag" s={16} />
                <span className={dang ? 'max-640:hidden' : ''}>{t('btGoal')}</span>
              </span>
            ) : null}
            <button
              type="button"
              data-ck={maCua(g)}
              data-chang={g.id}
              aria-pressed={chon}
              onClick={(e) => bam(g, e.currentTarget)}
              className={
                'w-full min-w-0 [font:inherit] text-left cursor-pointer border rounded-14 px-4 py-3.5 flex flex-col items-start gap-0.75 min-h-[calc(128px+var(--i)*24px)] max-640:min-h-[calc(118px+var(--i)*16px)] max-640:px-2 max-640:py-2.5 max-640:rounded-12 ' + (nhieu ? 'max-640:px-1.5 max-359:px-1 ' : '') + nen
              }
            >
              <strong className={'font-bold leading-[1.2] whitespace-nowrap ' + (nhieu ? 'text-20 max-900:text-17 max-640:text-12 max-640:tracking-[-.02em] max-359:text-11 max-359:[word-spacing:-1.5px]' : 'text-22 max-900:text-19 max-640:text-[15.5px] max-359:text-14')}>{tenChang(g)}</strong>
              <span className={'text-14 leading-[1.35] max-640:text-[12.5px] ' + mo2}>{phu}</span>
              {ngay ? (
                <span className="text-15 font-semibold leading-[1.3] max-640:text-13">
                  {t('btBy')} <span className="max-640:hidden">{t('btAbout')} </span>
                  {ngayNgan(ngay)}
                </span>
              ) : null}
              <span className={'mt-auto pt-1.5 text-14 font-semibold max-640:text-[12.5px] ' + (thu ? 'text-white' : dang ? 'text-acI' : 'text-ink2')}>
                {thu ? t('btPicked') : dang ? t('ownOn') : hoi ? t('btPick') : chon ? t('btSeeing') : hoc && con(g) ? (
                  <>
                    <span className="max-900:hidden">{t('btTap')}</span>
                    <span className="hidden max-900:inline">{t('btSee')}</span>
                  </>
                ) : (
                  t('btSee')
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
    </div>
  );
}

/* ---------- Ba tốc độ của chặng đang chọn ---------- */
const HINH_TOC: Record<string, string> = { mid: 'book', fast: 'bolt', rush: 'timer' },
  MAU_TOC: Record<string, Mau> = { mid: 'la', fast: 'troi', rush: 'tim' };
function BaTocDo({ T, M, bam }: { T: TinhTrang; M: KhoaHoc; bam: (cid: string, nut: Element) => void }) {
  const { ex, C, hoi, hoc } = T,
    g = A.gocChang(M),
    O = A.tocDoCua(g, T.id).filter((o) => o.c),
    goiY = hoc && con(M) && (!C || C.id !== M.id || A.xetChang(ex, M.id).tre) ? A.tocDoGoiY(ex, g) : ''; /* đang học mà vẫn kịp thì không gợi ý đổi */
  if (O.length < 2) return null;
  return (
    <div>
      <h4 className="m-0 text-16 font-semibold">{t(!hoc || (C && C.id === M.id) ? 'btSpeed' : 'btSpeedPick')}</h4>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2.5 mt-2 max-640:grid-cols-[minmax(0,1fr)] max-640:gap-1.5" role="group" aria-label={t('spGroup', { chang: tenChang(g) })}>
        {O.map((o) => {
          const c = o.c!,
            chon = c.id === M.id,
            dang = !!C && C.id === c.id,
            x = hoc && con(c) && A.startValid(ex, c.id) ? A.xetChang(ex, c.id) : null,
            it = A.phutItNhat(c),
            da = A.courseDoneN(c),
            xong = xongHet(c),
            den = chon && !dang && hoc,
            mu = den ? 'text-white' : 'text-mute',
            so =
              da && !xong
                ? t('btLeft', { n: A.courseTotalN(c) - da, gio: gio(A.phutCon(c)) })
                : t('btSum', { n: A.courseTotalN(c), gio: Math.round((A.HBM(c) * A.courseTotalN(c)) / 60) });
          return (
            <button
              key={o.sp}
              type="button"
              data-ck={c.id}
              data-tocdo={o.sp}
              aria-pressed={chon}
              onClick={(e) => bam(c.id, e.currentTarget)}
              className={
                'bt-o min-w-0 [font:inherit] text-left cursor-pointer border rounded-14 px-3.5 py-3 flex flex-col items-start gap-0.75 max-640:px-3 max-640:py-2.5 ' +
                (den ? 'bg-ink text-white [border-color:var(--ink)]' : dang ? 'bg-acT text-ink border-transparent' : chon ? 'bg-bluT text-ink border-transparent' : 'bg-card text-ink border-line2 can-hover:hover:bg-soft')
              }
            >
              <span className="flex flex-wrap items-center gap-y-1 gap-x-2 max-640:w-full">
                <Cham ve={HINH_TOC[o.sp] || 'book'} mau={MAU_TOC[o.sp] || 'la'} s={28} />
                <b className="text-16 font-semibold">{o.ten}</b>
                {dang ? <span className="tag bg-card text-acI">{t('ownOn')}</span> : xong ? <span className="tag t-grn">{t('ckDone')}</span> : c.id === goiY ? <span className="tag t-grn">{t('btSug')}</span> : null}
                <span className={'hidden max-640:inline ml-auto text-14 ' + mu}>{so}</span>
              </span>
              {it ? <span className="text-15 font-semibold">{t('btMin', { gio: L.gio(it) })}</span> : null}
              <span className={'text-14 max-640:hidden ' + mu}>{so}</span>
              <span className={'text-14 max-640:hidden ' + mu}>{A.paceWhy(c)}</span>
              {x && !xong ? <span className="text-15 font-semibold mt-0.5 max-640:text-14">{t('btSpan', { gio: L.gio(x.hoc), tuan: dai(toiNgay(x.ngay)), ngay: ngayNgan(x.ngay) })}</span> : null}
            </button>
          );
        })}
      </div>
      {goiY && goiY !== M.id && !hoi && !xongHet(M) ? <p className="m-0 mt-2 text-14 text-mute">{t(!A.ngayThi(ex) ? 'btSugWhy0' : A.xetChang(ex, goiY).tre ? 'btSugLate' : 'btSugWhy')}</p> : null}
    </div>
  );
}

const Dong = ({ ve, children }: { ve: string; children: ReactNode }) => (
  <li className="flex gap-2.25 items-start [&_svg]:flex-none [&_svg]:mt-0.5 [&_svg]:text-mute">
    <Icon ve={ve} s={18} />
    <div className="min-w-0">{children}</div>
  </li>
);

/* Trễ ngày thi, quá hạn gói khi học theo chặng đang xem. Chỉ hiện khi có chuyện phải nói */
function CanhBao({ X, dang, doiPhut }: { X: XetChang; dang: boolean; doiPhut: (m: number, nut: Element) => void }) {
  const kip = X.tre ? L.mucPhut().sort((a, b) => a - b).find((m) => m > X.hoc && X.du(m)) : 0;
  return (
    <>
      {X.tre && !dang ? (
        <Dong ve="bulb">
          {X.treDe ? t('btLateDe') : t('btLate', { n: dai(X.tre) })}{' '}
          {kip ? (
            <button type="button" className="btn btn-sm b-o flex w-max mt-1.5" data-pmins={kip} onClick={(e) => doiPhut(kip, e.currentTarget)}>
              {t('plFixMins', { gio: L.gio(kip) })}
            </button>
          ) : (
            t('btLateNo')
          )}
        </Dong>
      ) : null}
      {X.han ? (
        <Dong ve="clock">
          {t('btTerm', { ngay: A.fmtDate(X.han.ngay), n: dai(X.han.n) })}{' '}
          <button type="button" className="btn btn-sm b-o flex w-max mt-1.5" data-renew={X.han.cid}>
            {t('plExpBtn')}
          </button>
        </Dong>
      ) : null}
    </>
  );
}

/* ---------- Khung chi tiết dưới bậc thang ---------- */
export function ChiTiet({
  T,
  bamTocDo,
  chuyen,
  giuLai,
  doiPhut,
  hoanTac,
  mua,
}: {
  T: TinhTrang;
  bamTocDo: (cid: string, nut: Element) => void;
  chuyen: (c: KhoaHoc) => void;
  giuLai: (nut: Element) => void;
  doiPhut: (m: number, nut: Element) => void;
  hoanTac: (() => void) | null;
  mua: ReactNode;
}) {
  const { ex, S, C, hoi, hoc, mo } = T,
    M = A.findCourse(mo)!,
    G = [...new Set(S.map((c) => A.gocChang(c)))],
    g = A.gocChang(M),
    k = G.indexOf(g),
    dang = !!C && C.id === mo,
    X = hoc && con(M) ? A.xetChang(ex, mo) : null,
    nx = baiToi(M),
    chang = tenChang(g),
    fit = (g.fit || '').replace(/\.$/, ''),
    hocDuoc = !!X && A.coBai(M) && A.startValid(ex, mo) && !xongHet(M),
    muc = nhieuTocDo(M);
  let than: ReactNode = null;
  if (dang) {
    const cho = nx ? null : A.hocCho(M),
      q = X && A.kyLich() === ex && A.hien('lotrinh') && (A.examDays() || 0) > 0 ? L.tongQuan() : null,
      it = A.phutItNhat(M),
      thapHon = !!X && it > X.hoc && !(q && (q.up || q.nhieuNhat)) /* khung trễ ngày thi đã mời mức giờ cao hơn thì thôi */,
      Q = X ? [X.han] : [];
    than = (
      <>
        <div className="flex justify-between items-center gap-y-3.5 gap-x-7 flex-wrap">
          <div className="flex-[1_1_320px] min-w-0">
            <h3 className="m-0 text-18 font-semibold">
              {xongHet(M) ? t('btAllDone', { chang }) : t('btHave', { n: A.courseDoneN(M), tong: A.courseTotalN(M), gio: gio(X!.phut) })}
            </h3>
            {xongHet(M) ? null : <p className="m-0 mt-0.5 text-ink2">{t('btFinish', { chang, ngay: L.dayDu(X!.ngay) })}</p>}
            <div className="mt-2 max-w-115">
              <DuongNho c={M} cur={nx} chu="" anChu />
            </div>
            <Html h={A.titles ? A.titles.hint(M.id) : ''} />
          </div>
          {nx ? (
            <a className="btn b-r max-640:w-full" data-tour-at="course-go" href={A.url.lesson(nx.id)}>
              {t(A.sessionStats(nx).started || A.courseDoneN(M) ? 'btGoOn' : 'btStart', { n: nx.no }) + ' '}
              <Icon ve="next" s={18} />
            </a>
          ) : cho ? (
            <a className="btn b-r max-640:w-full" href={'#/khoa-hoc/' + cho.id}>
              {t('sesSoonAltGo', cho)}
            </a>
          ) : xongHet(M) ? (
            <a className="btn b-r max-640:w-full" href={A.url.khoThi(ex)}>
              {t('heroDoneBtn') + ' '}
              <Icon ve="next" s={18} />
            </a>
          ) : null}
        </div>
        {hoanTac ? (
          <p className="m-0 flex items-center gap-y-1.5 gap-x-3 flex-wrap px-3.5 py-2 rounded-12 bg-grnT text-grnI" role="status">
            <span className="flex-1 min-w-0">{t('btChanged', { chang: tenDu(M) })}</span>
            <button type="button" className="btn btn-sm b-o" data-ckundo="" onClick={hoanTac}>
              {t('btUndo')}
            </button>
          </p>
        ) : null}
        {q ? <TinhHinh q={q} gon /> : null}
        {(thapHon && !xongHet(M)) || Q[0] ? (
          <ul className="[list-style:none] m-0 p-0 grid gap-2 text-15">
            {thapHon ? (
              <Dong ve="info">
                {t('btBelow', { tocdo: hoa(tenTocDo(M)), gio: L.gio(it), dat: L.gio(X!.hoc) })}{' '}
                <button type="button" className="btn btn-sm b-o flex w-max mt-1.5" data-pmins={it} onClick={(e) => doiPhut(it, e.currentTarget)}>
                  {t('plFixMins', { gio: L.gio(it) })}
                </button>
              </Dong>
            ) : null}
            <CanhBao X={X!} dang doiPhut={doiPhut} />
          </ul>
        ) : null}
        <BaTocDo T={T} M={M} bam={bamTocDo} />
      </>
    );
  } else {
    const Y = C && X ? A.xetChang(ex, C.id) : null,
      cu = !!C && A.gocChang(C) === g,
      iC = C ? G.indexOf(A.gocChang(C)) : -1,
      boQua = C && !cu && k > iC ? G.slice(iC, k).filter((x) => con(x) && !A.tocDoCua(x).some((o) => o.c && xongHet(o.c))) : [],
      chay = (x: KhoaHoc) => (A.gocChang(C!) === x ? C! : A.theoTocDo(x, A.speedOf(C!))),
      nut = hocDuoc ? (
        <div className="flex gap-3 flex-wrap max-640:sticky max-640:bottom-17 max-640:z-2 max-640:flex-nowrap max-640:gap-2 max-640:bg-soft2 max-640:py-2 max-640:[&_.btn]:px-3 max-640:[&_.btn]:text-[14.5px] max-640:[&_.btn]:whitespace-normal max-640:[&_.btn]:leading-[1.25]">
          <button type="button" className="btn b-r max-640:flex-1" data-ckpick={mo} onClick={() => chuyen(M)}>
            {t(Y ? 'btSwitch' : 'btBegin', { chang: tenDu(M) })}
          </button>
          {Y ? (
            <button type="button" className="btn b-o" data-ckkeep="" onClick={(e) => giuLai(e.currentTarget)}>
              <span className="max-640:hidden">{t('btKeep')}</span>
              <span className="hidden max-640:inline">{t('btKeepS')}</span>
            </button>
          ) : null}
        </div>
      ) : null;
    const R: [string, string, string][] =
      Y && X
        ? [
            [t('btRHours'), L.gio(Y.hoc), L.gio(X.hoc)],
            [t('btRLeft'), t('btSum', { n: Y.conN, gio: Math.round(Y.phut / 60) }), t('btSum', { n: X.conN, gio: Math.round(X.phut / 60) })],
            [t('btRStage'), L.dayDu(Y.ngay), L.dayDu(X.ngay)],
            [t('btRGoal'), `${Y.dich}, ${L.dayDu(Y.ngayDich)}`, `${X.dich}, ${L.dayDu(X.ngayDich)}`],
            [t('btRFrom'), 'Bài ' + ((baiToi(C!) || { no: 1 }).no || 1), nx ? `Bài ${nx.no}: ${nx.title}` : 'Bài 1'],
          ]
        : [];
    than = (
      <>
        <h3 className="m-0 text-18 font-semibold">
          {Y ? t(cu ? 'btToSpeed' : 'btToStage', { chang }) : hoi && hocDuoc ? t('btBeginT', { chang }) : t('ownStage', { chang })}
        </h3>
        {hocDuoc && boQua.length ? (
          <p className="m-0 flex gap-2 items-start text-15 text-amb bg-ambT px-3 py-2.5 rounded-12" data-btbo="">
            <Icon ve="info" s={18} />
            <span>{t('btSkipS', { chang: boQua.map(tenChang).join(' và '), n: boQua.reduce((n, x) => n + A.courseTotalN(chay(x)) - A.courseDoneN(chay(x)), 0) })}</span>
          </p>
        ) : null}
        <BaTocDo T={T} M={M} bam={bamTocDo} />
        {hocDuoc && Y ? (
          <table className="bt-ss w-full [table-layout:fixed] bg-card rounded-14 overflow-hidden text-15 [border-collapse:collapse] [&_th]:text-left [&_th]:align-top [&_td]:align-top [&_th]:px-4 [&_td]:px-4 [&_th]:py-2.25 [&_td]:py-2.25 [&_tr+tr>*]:[border-top:1px_solid_var(--soft)] max-640:text-14 max-640:[&_th]:px-2.5 max-640:[&_td]:px-2.5 max-359:text-13 max-359:[&_th]:px-1.5 max-359:[&_td]:px-1.5 max-640:[&_th]:py-2 max-640:[&_td]:py-2">
            <tbody>
              <tr>
                <th className="w-[27%] max-640:w-[25%]">
                  <span className="max-640:hidden">{t('btCompare')}</span>
                </th>
                <th className="font-semibold">
                  {t('ownOn')}
                  <small className="block text-14 font-medium text-mute">{tenDu(C!)}</small>
                </th>
                <th className="font-semibold">
                  {t('btIf')}
                  <small className="block text-14 font-medium text-mute">{tenDu(M)}</small>
                </th>
              </tr>
              {R.map((r) => (
                <tr key={r[0]}>
                  <th className="font-normal text-mute">{r[0]}</th>
                  <td>{r[1]}</td>
                  <td className="font-semibold">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
        <ul className="[list-style:none] m-0 p-0 grid gap-2 text-15 empty:hidden">
          {fit && !cu ? <Dong ve="info">{t('btFit', { ai: fit.charAt(0).toLowerCase() + fit.slice(1) })}</Dong> : null}
          {hocDuoc && !Y && nx ? <Dong ve="book">{t('btFrom', { n: nx.no, ten: nx.title })}</Dong> : null}
          {hocDuoc && X!.nangGio ? <Dong ve="clock">{t('btRaise', { tocdo: tenTocDo(M), gio: L.gio(X!.hoc), dat: L.gio(L.phut()) })}</Dong> : null}
          {hocDuoc && Y && A.courseDoneN(C!) ? <Dong ve="check">{t('btKept', { n: A.courseDoneN(C!) })}</Dong> : null}
          {hocDuoc && A.startLift(ex, mo) ? <Dong ve="flag">{t('btLift', { cu: A.goalLegs(ex).goal, daura: A.startLift(ex, mo) })}</Dong> : null}
          {hocDuoc ? <CanhBao X={X!} dang={false} doiPhut={doiPhut} /> : null}
        </ul>
        {xongHet(M) && hoc ? <p className="m-0 text-ink2">{t('btReview')}</p> : null}
        {nut}
        {mua}
      </>
    );
  }
  return (
    <div
      className="bt-ct relative grid gap-4 bg-soft2 rounded-16 px-5 pt-4.5 pb-5 mt-4.5 max-640:px-3 max-640:py-4 max-640:mt-3.5"
      style={kieu({ '--n': G.length, '--k': k })}
      id="bt-ct"
      data-bt={mo}
      data-muc={muc ? 1 : 0}
    >
      <span
        aria-hidden="true"
        className="absolute -top-2 left-[calc((100%+10px)/var(--n)*(var(--k)+.5)-14px)] w-4.5 h-4.5 bg-soft2 rounded-4 [transform:rotate(45deg)]"
      />
      {than}
    </div>
  );
}
