import type { ReactNode } from 'react';
import { A, type Bai, type KhoaHoc } from '../nen/app';
import { Icon, kieu, LogoDich } from '../nen/chung';
import { Html } from '../nen/html';

/* Thẻ chặng ở Trang chủ (anh gửi mẫu 30/12/2026): bên trái là việc học tiếp, bên phải là con đường uốn từ bài đang học tới đích.
   Đường chỉ vẽ một đoạn quanh bài đang học, cờ là mốc kiểm tra có thật trong khóa (tên bài bắt đầu bằng một trong các tên ở UI_TEXT.thcTen) */
const t = A.uiTx;
type P = [number, number];
type Cho = 'tren' | 'duoi' | 'trai' | 'phai';
type O = { p: P; co?: boolean; nhan?: Cho };
type Hinh = { w: number; h: number; goc: number; cur0: P; cur1: P; qua: P[]; sau: O[]; dich: P; uu: number[] };
/* goc: mép trái dùng để co đường; cur0: chỗ bài đang học khi chưa học bài nào, cur1: khi có bài đã học đứng trước (qua). uu: còn ít bài thì dùng chỗ nào trước. co: chỗ dành cho mốc */
const TO: Hinh = {
  w: 800,
  h: 324,
  goc: 78,
  cur0: [100, 166],
  cur1: [128, 166],
  qua: [
    [30, 92],
    [42, 166],
  ],
  sau: [
    { p: [175, 114], nhan: 'tren' },
    { p: [251, 126], nhan: 'tren' },
    { p: [272, 204], nhan: 'phai' },
    { p: [340, 246], co: true, nhan: 'duoi' },
    { p: [408, 198], nhan: 'phai' },
    { p: [416, 122], nhan: 'trai' },
    { p: [484, 80], co: true, nhan: 'tren' },
    { p: [555, 136], nhan: 'phai' },
    { p: [628, 220], co: true, nhan: 'duoi' },
  ],
  dich: [736, 166],
  uu: [6, 3, 8, 1, 5, 7, 2, 4, 0],
};
const NHO: Hinh = {
  w: 350,
  h: 192,
  goc: 50,
  cur0: [60, 84],
  cur1: [70, 84],
  qua: [[20, 124]],
  sau: [
    { p: [110, 119], nhan: 'duoi' },
    { p: [149, 91] },
    { p: [198, 50], co: true, nhan: 'tren' },
    { p: [228, 88] },
    { p: [270, 138], co: true, nhan: 'duoi' },
  ],
  dich: [318, 88],
  uu: [2, 4, 1, 3, 0],
};
/* Còn tối đa hai bài nữa là tới đích: bài đang học đứng gần đích, phía trước là đường đã đi */
const TO_CUOI: Hinh = {
  w: 800,
  h: 324,
  goc: 520,
  cur0: [520, 112],
  cur1: [520, 112],
  qua: [
    [46, 158],
    [116, 108],
    [192, 122],
    [214, 200],
    [282, 240],
    [350, 194],
    [398, 122],
  ],
  sau: [
    { p: [664, 104], nhan: 'tren' },
    { p: [660, 222], nhan: 'duoi' },
  ],
  dich: [740, 196],
  uu: [0, 1],
};
const NHO_CUOI: Hinh = {
  w: 350,
  h: 192,
  goc: 172,
  cur0: [172, 88],
  cur1: [172, 88],
  qua: [
    [22, 88],
    [64, 116],
    [110, 92],
  ],
  sau: [{ p: [226, 122], nhan: 'duoi' }, { p: [272, 96] }],
  dich: [318, 104],
  uu: [0, 1],
};
const xong = (s?: Bai) => !!s && A.sessionStats(s).done;
const laMoc = (s?: Bai) => {
  const T = t('thcTen')
    .split(',')
    .map((x: string) => x.trim().toLowerCase())
    .filter(Boolean);
  return !!s && s.title.split(/·| - /).some((x) => T.some((k: string) => x.trim().toLowerCase().startsWith(k)));
};
/* Đường cong mềm qua các điểm */
const cong = (L: P[]) =>
  L.slice(1).reduce(
    (d, b, i) => {
      const a = L[i],
        a0 = L[i - 1] || a,
        b1 = L[i + 2] || b,
        k = 5.4,
        s = (x: number) => x.toFixed(1);
      return `${d}C${s(a[0] + (b[0] - a0[0]) / k)} ${s(a[1] + (b[1] - a0[1]) / k)} ${s(b[0] - (b1[0] - a[0]) / k)} ${s(b[1] - (b1[1] - a[1]) / k)} ${b[0]} ${b[1]}`;
    },
    `M${L[0][0]} ${L[0][1]}`,
  );
/* Điểm giữa đoạn thứ i của đường: chỗ đặt dấu ba chấm khi đoạn đó nhảy qua vài bài */
const giua = (L: P[], i: number): P => {
  const a = L[i],
    b = L[i + 1],
    a0 = L[i - 1] || a,
    b1 = L[i + 2] || b,
    f = (k: 0 | 1) => (a[k] + b[k]) / 2 + (3 * (b[k] - a0[k] - b1[k] + a[k])) / (8 * 5.4);
  return [f(0), f(1)];
};
/* Chọn bài cho từng chỗ phía sau: đi lần lượt, tới chỗ của mốc thì nhảy tới mốc kế tiếp nếu còn đủ bài cho các chỗ sau đó */
const chon = (H: Hinh, ci: number, N: number, M: number[]): [number, O][] => {
  const con = N - 1 - ci;
  if (con < H.sau.length) {
    return H.uu
      .slice(0, Math.max(0, con))
      .sort((a, b) => a - b)
      .map((k, i) => [ci + 1 + i, H.sau[k]]);
  }
  let i = ci;
  return H.sau.map((o, k) => {
    const m = k === H.sau.length - 1 ? N - 1 /* chỗ cuối luôn là bài cuối chặng: đường tới đích là tới đích thật */ : o.co ? M.find((x) => x > i && N - 1 - x >= H.sau.length - 1 - k) : undefined;
    i = m === undefined ? i + 1 : m;
    return [i, o];
  });
};
const DAT: Record<Cho, string> = {
  tren: 'left-1/2 bottom-full mb-2 [transform:translateX(-50%)]',
  duoi: 'left-1/2 top-full mt-2 [transform:translateX(-50%)]',
  trai: 'right-full top-1/2 mr-1.5 [transform:translateY(-50%)]',
  phai: 'left-full top-1/2 ml-1.5 [transform:translateY(-50%)]',
};
export type Nay = { i: number; nhan: string; ten: string };
/* nay: bài đang đứng (không có: đã học hết chặng); link: ô bài dẫn tới đâu, không có thì chỉ xem thông tin */
function Duong({ H: H0, c, nay, link, muc, className }: { H: Hinh; c: KhoaHoc; nay: Nay | null; link?: (s: Bai) => string; muc: string; className: string }) {
  const S = A.sessionsOf(c.id),
    N = Math.max(A.courseTotalN(c) || 0, S.length),
    to = H0 === TO,
    H = nay && N - 1 - nay.i <= 2 && nay.i >= 7 ? (to ? TO_CUOI : NHO_CUOI) : H0,
    ci = nay ? nay.i : Math.max(0, N - 1 - H.sau.length),
    M = S.map((s, i) => (laMoc(s) ? i : -1)).filter((i) => i >= 0),
    qua = H.qua.slice(-ci || H.qua.length).slice(ci ? 0 : H.qua.length),
    cur = qua.length ? H.cur1 : H.cur0,
    x0 = H.goc,
    /* có bài đứng trước thì phần đường phía sau co lại một chút */
    dx = ([x, y]: P): P => [Math.round(cur[0] + ((x - x0) * (H.dich[0] - cur[0])) / (H.dich[0] - x0)), y],
    sau = chon(H, ci, N, M),
    het = !nay,
    truoc = qua.concat([cur]),
    diem = [cur].concat((H === TO || H === NHO ? H.sau : sau.map((x) => x[1])).map((o) => dx(o.p)), [H.dich]),
    dSau = cong(diem),
    nhay = sau.length === H.sau.length ? sau.flatMap(([i], k) => (i - (k ? sau[k - 1][0] : ci) > 1 ? [giua(diem, k)] : [])) : [];
  const o = (i: number, p: P, nhan?: Cho) => {
    const s = S[i],
      la = !!nay && i === nay.i,
      ok = xong(s),
      moc = M.indexOf(i),
      tt = A.rdTen(s, i, la);
    const mau = la
      ? 'w-11 h-11 text-19 font-extrabold bg-ac text-white [box-shadow:0_0_0_3px_var(--card),0_0_0_5px_var(--ac),0_0_0_14px_color-mix(in_srgb,var(--ac)_14%,transparent)]'
      : ok
        ? (to ? 'w-8.5 h-8.5 text-15 ' : 'w-7.5 h-7.5 text-14 ') + 'font-bold bg-grn text-white [box-shadow:0_0_0_3px_var(--card)] can-hover:hover:[transform:scale(1.12)]'
        : (to ? 'w-8.5 h-8.5 text-15 ' : 'w-7.5 h-7.5 text-14 ') + 'font-bold bg-card text-acI [box-shadow:0_0_0_2px_color-mix(in_srgb,var(--ac)_42%,var(--card))] can-hover:hover:[transform:scale(1.12)]';
    const lop = 'grid place-items-center rounded-full no-underline leading-none [transition:transform_.12s] ' + mau,
      ruot = la ? i + 1 : moc >= 0 && (nhan || ok) ? <Icon ve="flag" s={16} /> : ok ? <Icon ve="check" s={18} /> : i + 1;
    return (
      <li key={i} className="absolute [transform:translate(-50%,-50%)]" style={kieu({ left: (p[0] / H.w) * 100 + '%', top: (p[1] / H.h) * 100 + '%' })}>
        {s && link ? (
          <a className={lop} href={link(s)} aria-label={tt} data-rds={s.id} aria-current={la ? 'step' : undefined}>
            {ruot}
          </a>
        ) : (
          <span className={lop} data-rds={s ? s.id : undefined} data-rdt={s ? undefined : tt}>
            {ruot}
          </span>
        )}
        {moc >= 0 && !la && nhan && !(ok && nhan !== 'tren' && nhan !== 'duoi') ? (
          <span className={'absolute w-max whitespace-nowrap rounded-8 bg-card px-2 py-0.5 text-12 font-semibold leading-[1.3] text-center text-ink2 pointer-events-none ' + DAT[nhan]}>
            {t('thcMoc', { n: moc + 1 })}
            {nhan === 'trai' || nhan === 'phai' || !to ? <br /> : ' · '}
            {t('hzLesson', { n: i + 1 })}
          </span>
        ) : null}
        {la ? (
          <span className="absolute left-1/2 bottom-full mb-4 [transform:translateX(-50%)] flex items-center gap-1 w-max whitespace-nowrap rounded-8 bg-ac px-2.5 py-1 text-13 font-bold text-white pointer-events-none">
            {nay!.nhan}
            <i className="absolute left-1/2 top-full -ml-1.5 w-3 h-1.5 bg-ac [clip-path:polygon(0_0,100%_0,50%_100%)]" />
          </span>
        ) : null}
        {la && to ? (
          <span className="absolute left-1/2 top-full mt-5 [transform:translateX(-50%)] flex items-center gap-2 w-max max-w-41 rounded-12 bg-card px-2.5 py-2 text-left [box-shadow:0_6px_18px_rgba(20,20,40,.1)] pointer-events-none">
            <span className="flex-none grid place-items-center w-8 h-8 rounded-8 bg-acT text-acI">
              <Icon ve="sachMo" s={18} />
            </span>
            <span className="min-w-0 grid">
              <small className="text-12 leading-[1.3] text-mute">{t('hzLesson', { n: i + 1 })}</small>
              <b className="text-14 leading-[1.25] line-clamp-2">{nay!.ten}</b>
            </span>
          </span>
        ) : null}
      </li>
    );
  };
  return (
    <div className={'relative w-full max-w-200 ' + className} style={{ aspectRatio: `${H.w} / ${H.h}` }}>
      <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${H.w} ${H.h}`} fill="none" strokeLinecap="round" aria-hidden="true">
        <path d={dSau} stroke={`color-mix(in srgb,var(${het ? '--grn' : '--ac'}) 16%,var(--card))`} strokeWidth={to ? 26 : 16} />
        <path d={dSau} stroke={`color-mix(in srgb,var(${het ? '--grn' : '--ac'}) 45%,var(--card))`} strokeWidth="2" strokeDasharray="6 7" />
        {/* đoạn đã đi: xanh lá */}
        {qua.length ? <path d={cong(truoc)} stroke="color-mix(in srgb,var(--grn) 30%,var(--card))" strokeWidth={to ? 26 : 16} /> : null}
      </svg>
      {nhay.map((p, k) => (
        <span key={k} data-nhay="" className="absolute [transform:translate(-50%,-50%)] rounded-full bg-card px-1 text-13 font-extrabold leading-[1] text-acI pointer-events-none" style={kieu({ left: (p[0] / H.w) * 100 + '%', top: (p[1] / H.h) * 100 + '%' })} aria-hidden="true">
          ···
        </span>
      ))}
      <ol className="[list-style:none] m-0 p-0" aria-label={t('thcDuong', { muc })}>
        {qua.map((p, k) => o(ci - qua.length + k, p))}
        {o(ci, cur)}
        {sau.map(([i, x]) => o(i, dx(x.p), x.nhan))}
        <li className="absolute [transform:translate(-50%,-50%)]" style={kieu({ left: (H.dich[0] / H.w) * 100 + '%', top: (H.dich[1] / H.h) * 100 + '%' })}>
          <a
            className={'grid place-items-center rounded-full no-underline ' + (to ? 'w-13 h-13 ' : 'w-10 h-10 ') + (het ? 'bg-card [box-shadow:0_0_0_3px_var(--grn)]' : 'bg-card [box-shadow:0_0_0_2px_color-mix(in_srgb,var(--ac)_42%,var(--card))]')}
            href={A.url.course(c.id)}
            aria-label={`${t(het ? 'thcXong' : 'thcDich')} ${muc}`}
          >
            <LogoDich s={to ? 36 : 28} />
          </a>
          <span className="absolute left-1/2 bottom-full mb-2 [transform:translateX(-50%)] grid justify-items-center w-max whitespace-nowrap text-center leading-[1.3] pointer-events-none" aria-hidden="true">
            <small className="text-13 text-ink2">{t(het ? 'thcXong' : 'thcDich')}</small>
            <b className={to ? 'text-17' : 'text-14'}>{muc}</b>
          </span>
        </li>
      </ol>
    </div>
  );
}

export function TheChang({ c, chao, ten, phu, nut, nay, link, tien }: { c: KhoaHoc; chao: string; ten: ReactNode; phu: string; nut: ReactNode; nay: Nay | null; link?: (s: Bai) => string; tien: boolean }) {
  const muc = A.stageRange(c) || c.target || '',
    pt = A.courseProgress(c);
  return (
    <section className="hz-c relative overflow-hidden rounded-28 max-640:rounded-22 [container-type:inline-size] [background:linear-gradient(120deg,color-mix(in_srgb,var(--ac)_2%,var(--card)),color-mix(in_srgb,var(--ac)_8%,var(--card)))]" data-chang={c.id}>
      <div className="grid items-center gap-x-6 px-9 py-8 [@container_(max-width:600px)]:px-4.5 [@container_(max-width:600px)]:py-5 [@container_(min-width:900px)]:grid-cols-[minmax(0,41fr)_minmax(0,59fr)] [@container_(min-width:900px)]:pr-5">
        <div className="min-w-0 flex flex-col items-start gap-3">
          <div className="hz-k flex flex-wrap items-center gap-y-2 gap-x-2.5 font-bold text-15 text-acI">
            <span>
              {chao} <span aria-hidden="true">👋</span>
            </span>
            <Html h={A.titles ? A.titles.chip() : ''} />
          </div>
          <h2 className="m-0 font-extrabold text-[clamp(26px,3.5cqi,50px)] leading-[1.16] tracking-[-.02em] [overflow-wrap:anywhere]">{ten}</h2>
          <p className="m-0 flex items-start gap-2 text-16 text-ink2 [&_svg]:flex-none [&_svg]:mt-0.5">
            <Icon ve="sachMo" s={20} />
            <span>{phu}</span>
          </p>
          {tien ? (
            <div className="hz-tien w-full max-w-130 grid gap-1.5 mt-1">
              <small className="text-14 font-semibold text-ink2">{`${A.courseDoneTx(c)} • ${t('thcChang', { muc })}`}</small>
              <div className="flex items-center gap-3.5">
                <div className="bar flex-1" role="progressbar" aria-valuenow={pt} aria-valuemin={0} aria-valuemax={100} aria-label={A.courseDoneTx(c)}>
                  <i className="bg-grn" style={{ width: pt + '%' }} />
                </div>
                <span className="text-14 text-ink2">{pt}%</span>
              </div>
            </div>
          ) : null}
          <div className="hz-a flex flex-wrap items-center gap-3 mt-2 max-640:w-full max-640:gap-2">{nut}</div>
        </div>
        <Duong H={TO} c={c} nay={nay} link={link} muc={muc} className="[@container_(max-width:600px)]:hidden [@container_(min-width:900px)_and_(max-width:1077.98px)]:[zoom:.86] [@container_(max-width:899.98px)]:mt-4 [@container_(max-width:899.98px)]:mx-auto" />
        <Duong H={NHO} c={c} nay={nay} link={link} muc={muc} className="mt-7 mx-auto max-w-105 [@container_(min-width:600.02px)]:hidden" />
      </div>
    </section>
  );
}
