import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';

/* Hai khối biểu đồ đầu trang Tiến độ, theo hình Team academic gửi 30/12/2026 (docs/10 mục 84).
   Số lấy từ A.tienDo.bieuDo(mã chặng), hình dạng ở src/js/data/tien-do-mau.js. Màn không tự đặt số nào.
   Đường, vùng tô vẽ bằng SVG co giãn theo khung; chữ, chấm, nhãn là HTML đặt theo % nên không méo khi khung đổi rộng. */
type Diem = [number, number]; /* x, y theo % của khung, y tính từ trên xuống */
const VE = 176; /* chiều cao vùng vẽ của biểu đồ cột và đường tuần, px */
const M_BAI = ['#12A66A', '#F59E0B', '#DADDE3'];
const M_NGAY = { dat: '#12A66A', chua: '#F59E0B', khong: '#2563EB' }; /* phút học: đạt mục tiêu, chưa đạt, không đặt mục tiêu */
/* Điểm theo tuần: màu nói tuần đó tăng, giảm hay đi ngang so với tuần trước (docs/10 mục 84). Đủ đậm để chữ trắng đọc rõ */
type Huong = 'len' | 'xuong' | 'ngang' | 'dau';
const M_HUONG: Record<Huong, string> = { len: '#0B7A53', xuong: '#D92D20', ngang: '#2563EB', dau: '#475467' };
const t = (k: string, o?: Record<string, string | number>) => A.uiTx(k, o);

/* Phần trăm làm tròn mà cộng lại vẫn đủ 100 */
function phanTram(L: number[]) {
  const tong = L.reduce((a, n) => a + n, 0);
  if (!tong) return L.map(() => 0);
  const le = L.map((n) => (n / tong) * 100),
    P = le.map(Math.floor);
  let du = 100 - P.reduce((a, n) => a + n, 0);
  le.map((n, i) => [n - P[i]!, i] as Diem)
    .sort((a, b) => b[0] - a[0])
    .forEach(([, i]) => {
      if (du-- > 0) P[i]!++;
    });
  return P;
}
/* Đường cong đi qua đúng các điểm, không vọt quá điểm cao nhất, thấp nhất. Trả từng đoạn nối hai điểm liền nhau, để mỗi đoạn tô được một màu */
function doan(P: Diem[]) {
  const doc = P.slice(1).map((p, i) => (p[1] - P[i]![1]) / (p[0] - P[i]![0])),
    m = P.map((_, i) => {
      const a = doc[i - 1],
        b = doc[i];
      if (a == null || b == null) return a ?? b ?? 0;
      return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    });
  return P.slice(1).map((p, k) => {
    const i = k + 1,
      q = P[k]!,
      h = (p[0] - q[0]) / 3;
    return `C${q[0] + h} ${q[1] + h * m[i - 1]!} ${p[0] - h} ${p[1] - h * m[i]!} ${p[0]} ${p[1]}`;
  });
}
const cong = (P: Diem[]) => (P[0] ? `M${P[0][0]} ${P[0][1]}` + doan(P).join('') : '');
function The({ ten, ben, children, rong }: { ten: string; ben?: ReactNode; children: ReactNode; rong?: boolean }) {
  return (
    <section
      className={
        'card p-5 max-640:p-4 flex flex-col gap-4' + (rong ? ' [@container_(min-width:640px)_and_(max-width:959px)]:col-span-2' : '')
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 min-h-6">
        <h3 className="m-0 text-16 leading-[1.4] font-bold">{ten}</h3>
        {ben}
      </div>
      {children}
    </section>
  );
}
/* Chú thích màu dưới biểu đồ */
const ChuThich = ({ ds }: { ds: [string, ReactNode][] }) => (
  <ul data-chu-thich="" className="list-none m-0 p-0 mt-auto flex flex-wrap justify-center gap-x-4 gap-y-1 text-13 text-ink2">
    {ds.map(([ten, hinh]) => (
      <li key={ten} className="flex items-center gap-1.5">
        {hinh}
        <span>{ten}</span>
      </li>
    ))}
  </ul>
);
const Cham = ({ mau }: { mau: string }) => <i className="w-2.5 h-2.5 rounded-full flex-none" style={{ background: mau }} />;
/* Vạch ngang và số của trục đứng */
function Truc({ moc, cao, chu }: { moc: number[]; cao: (v: number) => number; chu: (v: number) => ReactNode }) {
  return (
    <>
      {moc.map((v) => (
        <div key={v} data-moc={v} className={'absolute inset-x-0 h-0 border-0 border-t border-line ' + (v === moc[0] ? 'border-solid' : 'border-dashed')} style={{ top: cao(v) + '%' }}>
          <span className="absolute right-full mr-2 [transform:translateY(-50%)] text-12 leading-none text-mute whitespace-nowrap">{chu(v)}</span>
        </div>
      ))}
    </>
  );
}

function VongBai({ so }: { so: [number, number, number] }) {
  const pt = phanTram(so),
    tong = so.reduce((a, n) => a + n, 0),
    ten = [t('tdXong'), t('tdDang'), t('tdChua')],
    R = 58,
    N = 26; /* bán kính giữa vành, bề dày vành */
  let di = 0;
  const cung = so.map((n, i) => {
    const dau = di,
      phan = tong ? n / tong : 0;
    di += phan;
    return { i, dau, phan, goc: (dau + phan / 2) * 2 * Math.PI };
  });
  return (
    <The ten={t('tdBai')}>
      <div data-vong="" className="relative" style={{ height: VE + 24 }} role="img" aria-label={ten.map((x, i) => `${x} ${pt[i]}%`).join(', ')}>
        <svg className="absolute left-1/2 top-1/2 -ml-[71px] -mt-[71px]" width="142" height="142" viewBox="-71 -71 142 142" aria-hidden="true">
          <circle r={R} fill="none" stroke={M_BAI[2]} strokeWidth={N} opacity={tong ? 0 : 1} />
          {cung.map(({ i, dau, phan }) =>
            phan ? (
              <circle
                key={i}
                r={R}
                fill="none"
                stroke={M_BAI[i]}
                strokeWidth={N}
                pathLength={100}
                strokeDasharray={`${Math.max(phan * 100 - (phan < 1 ? 0.6 : 0), 0.4)} 100`}
                transform={`rotate(${dau * 360 - 90})`}
              />
            ) : null,
          )}
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center" aria-hidden="true">
          <b className="text-22 leading-[1.2]">{pt[0]}%</b>
          <small className="text-12 leading-[1.3] text-mute">{t('tdGiua')}</small>
        </div>
        {/* Nhãn cạnh vành: phần quá mỏng thì thôi, đã có ở chú thích dưới */}
        {cung.map(({ i, phan, goc }) => {
          if (phan < 0.12 || phan === 1) return null;
          const s = Math.sin(goc),
            c = Math.cos(goc),
            phai = s >= 0,
            giua = Math.abs(s) < 0.3 /* nằm gần đỉnh, đáy vành: canh giữa */,
            x = 79 * s,
            y = -79 * c;
          return (
            <div
              key={i}
              data-phan=""
              className={'absolute w-max max-w-[92px] text-12 leading-[1.35] ' + (giua ? 'text-center' : phai ? 'text-left' : 'text-right')}
              style={{
                maxWidth: giua ? undefined : `min(92px, calc(50% - ${(Math.abs(x) - 10).toFixed(1)}px))` /* màn hẹp: chữ dài xuống hai dòng, không ra khỏi thẻ */,
                left: `calc(50% + ${(x + (phai ? 1 : -1)).toFixed(1)}px)`,
                top: `calc(50% + ${y.toFixed(1)}px)`,
                transform: `translate(${giua ? '-50%' : phai ? '0' : '-100%'},${(-50 - 50 * c * Math.abs(c)).toFixed(0)}%)`,
              }}
              aria-hidden="true"
            >
              <b className="block">{ten[i]}</b>
              <span className="text-mute">{pt[i]}%</span>
            </div>
          );
        })}
      </div>
      <ChuThich ds={ten.map((x, i) => [`${x} (${t('tdN', { n: so[i]! })})`, <Cham mau={M_BAI[i]!} />])} />
    </The>
  );
}

function CotNgay({ ds, muc }: { ds: [string, number][]; muc: number }) {
  const lon = Math.max(muc, 1, ...ds.map((d) => d[1])),
    buoc = [5, 10, 15, 20, 30, 60, 120, 240].find((b) => lon / b <= 4.5) || 360,
    dinh = Math.ceil(lon / buoc) * buoc,
    moc = Array.from({ length: dinh / buoc + 1 }, (_, i) => i * buoc),
    cao = (v: number) => 100 - (v / dinh) * 100;
  return (
    <The
      ten={t('tdPhut')}
      ben={
        muc ? (
          <span className="flex items-center gap-1.5 text-13 text-ink2">
            <i className="w-5 flex-none h-0 border-0 border-t-2 border-dashed border-pur" />
            {t('tdMuc', { n: muc })}
          </span>
        ) : null
      }
    >
      <div className="mt-auto pt-6 pl-7" role="img" aria-label={ds.map((d) => `${d[0]} ${d[1]}` + (muc ? ' ' + t(d[1] >= muc ? 'tdDat' : 'tdKhongDat') : '')).join(', ')}>
        <div data-ve="ngay" className="relative" style={{ height: VE }}>
          <Truc moc={moc} cao={cao} chu={(v) => v} />
          <div className="absolute inset-0 flex">
            {ds.map(([ten, v], i) => {
              /* nhãn đứng trên cột mà chạm vạch mục tiêu thì đưa vào trong cột; cột thấp quá thì nhấc lên trên vạch */
              const h = (v / dinh) * VE,
                cach = ((muc - v) / dinh) * VE,
                sat = cach > 0 && cach < 24,
                trong = sat && h > 28;
              return (
                <div key={ten + i} className="flex-1 flex flex-col justify-end items-center">
                  {trong ? null : <b data-nhan="" className="text-13 leading-none mb-1 px-0.5 py-0.5 bg-card" style={sat ? { marginBottom: cach + 4 } : undefined}>{v}</b>}
                  <div data-tri={v} data-cot="" data-mau={muc ? (v >= muc ? 'dat' : 'chua') : 'khong'} className="flex-none w-[58%] max-w-9 rounded-t-6 text-center text-ink" style={{ height: h, background: M_NGAY[muc ? (v >= muc ? 'dat' : 'chua') : 'khong'] }}>
                    {trong ? <b data-nhan="" className="block text-13 leading-none pt-2">{v}</b> : null}
                  </div>
                </div>
              );
            })}
          </div>
          {muc ? <div data-muc="" className="absolute inset-x-0 h-0 border-0 border-t-2 border-dashed border-pur" style={{ top: `calc(${cao(muc)}% - 1px)` }} /> : null}
        </div>
        <div className="flex pt-2.5">
          {ds.map(([ten], i) => (
            <span key={ten + i} className="flex-1 text-12 leading-[1.3] text-mute text-center">
              {ten}
            </span>
          ))}
        </div>
      </div>
      {muc ? <ChuThich ds={[[t('tdDat'), <Cham mau={M_NGAY.dat} />], [t('tdKhongDat'), <Cham mau={M_NGAY.chua} />]]} /> : null}
    </The>
  );
}

/* Điểm tụt sâu hơn hẳn hai bên: nhãn để dưới chấm, để trên thì che mất đường */
const oDay = (P: Diem[], i: number) => {
  const a = P[i - 1],
    b = P[i + 1],
    y = P[i]![1];
  return !!a && !!b && y - a[1] > 25 && y - b[1] > 25 && y < 80;
};
const Nhan = ({ x, y, tri, duoi, mau, children }: { x: number; y: number; tri: number; duoi: boolean; mau: string; children: ReactNode }) => (
  <>
    <span
      data-nhan=""
      className="absolute px-1.5 py-1 rounded-6 text-12 leading-[1.3] font-bold text-white whitespace-nowrap"
      style={{ left: x + '%', top: `calc(${y}% ${duoi ? '+' : '-'} 14px)`, transform: duoi ? 'translateX(-50%)' : 'translate(-50%,-100%)', background: mau }}
    >
      {children}
    </span>
    <svg className="absolute overflow-visible" width="1" height="1" style={{ left: x + '%', top: y + '%' }} aria-hidden="true">
      <circle data-tri={tri} r="5" fill="#fff" stroke={mau} strokeWidth="2.5" />
    </svg>
  </>
);

/* Phông của máy to hay ô hẹp làm hai nhãn đè nhau thì gắn data-gon để bỏ chữ "điểm", chỉ ghi số: đo thật, không đoán theo bề rộng màn */
function useGon() {
  const khung = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = khung.current;
    if (!el) return;
    const do1 = () => {
      el.removeAttribute('data-gon');
      const R = [...el.querySelectorAll('[data-nhan]')].map((x) => x.getBoundingClientRect());
      const de = R.some((a, i) => R.slice(i + 1).some((b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
      el.toggleAttribute('data-gon', de);
    };
    do1();
    const ro = new ResizeObserver(do1);
    ro.observe(el);
    document.fonts?.ready.then(do1);
    document.fonts?.addEventListener?.('loadingdone', do1);
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', do1);
    };
  });
  return khung;
}
function DiemTuan({ ds }: { ds: [string, number][] }) {
  const V = ds.map((d) => d[1]),
    day = Math.min(80, Math.max(0, Math.floor((Math.min(...V) - 5) / 10) * 10)),
    dinh = Math.min(100, Math.max(day + 20, Math.ceil(Math.max(...V) / 10) * 10)),
    buoc = dinh - day > 50 ? 20 : 10,
    moc = Array.from({ length: Math.floor((dinh - day) / buoc) + 1 }, (_, i) => day + i * buoc),
    cao = (v: number) => 100 - ((v - day) / (dinh - day)) * 100,
    P = ds.map(([, v], i): Diem => [((i + 0.5) / ds.length) * 100, cao(v)]),
    gon = ds.length > 5 || Math.max(...V) >= 100 /* nhãn dài thì chỉ ghi số cho khỏi đè nhau */,
    lech = Math.max(1, +(A.rule('bdNgang') || 2)) /* đổi ít hơn chừng này điểm thì coi là đi ngang */,
    huong = V.map((v, i): Huong => (!i ? 'dau' : Math.abs(v - V[i - 1]!) < lech ? 'ngang' : v > V[i - 1]! ? 'len' : 'xuong')),
    TEN: Record<Huong, string> = { len: t('tdTang'), xuong: t('tdGiam'), ngang: t('tdNgang'), dau: '' },
    D = doan(P),
    khung = useGon();
  return (
    <The ten={t('tdTuan')} rong>
      <div className="mt-auto pt-8 pl-7" role="img" aria-label={ds.map((d, i) => `${d[0]} ${t('tdDiem', { n: d[1] })} ${TEN[huong[i]!]}`.trim()).join(', ')}>
        <div ref={khung} data-ve="tuan" className="group relative" style={{ height: VE }}>
          <Truc moc={moc} cao={cao} chu={(v) => v} />
          <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {(['len', 'xuong', 'ngang'] as const).map((h) => (
              <linearGradient key={h} id={'td-' + h} x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor={M_HUONG[h]} stopOpacity=".32" />
                <stop offset="1" stopColor={M_HUONG[h]} stopOpacity=".04" />
              </linearGradient>
            ))}
            {D.map((d, i) => {
              const q = P[i]!,
                h = huong[i + 1]!,
                dau = `M${q[0]} ${q[1]}${d}`;
              return (
                <g key={i}>
                  <path d={`${dau}L${P[i + 1]![0]} 100L${q[0]} 100Z`} fill={`url(#td-${h})`} />
                  <path data-doan={h} d={dau} fill="none" stroke={M_HUONG[h]} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </g>
              );
            })}
          </svg>
          {ds.map(([ten, v], i) => (
            <Nhan key={ten + i} tri={v} duoi={oDay(P, i)} x={P[i]![0]} y={P[i]![1]} mau={M_HUONG[huong[i]!]}>
              {gon ? v : <span className="group-data-gon:hidden">{t('tdDiem', { n: v })}</span>}
              {gon ? null : <span className="hidden group-data-gon:inline">{v}</span>}
            </Nhan>
          ))}
        </div>
        <div className="flex pt-2.5">
          {ds.map(([ten], i) => (
            <span key={ten + i} className="flex-1 text-12 leading-[1.3] text-mute text-center whitespace-nowrap">
              {/* nhiều tuần thì ghi cách một tuần, luôn có tuần cuối */}
              {ds.length > 6 && (ds.length - 1 - i) % 2 ? '' : ten}
            </span>
          ))}
        </div>
      </div>
      {D.length ? (
        <ChuThich
          ds={(
            [
              ['len', 'M2 10 14 2'],
              ['xuong', 'M2 2 14 10'],
              ['ngang', 'M2 6H14'],
            ] as const
          ).map(([h, d]) => [
            TEN[h],
            <svg className="flex-none" width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
              <path d={d} fill="none" stroke={M_HUONG[h]} strokeWidth="3" strokeLinecap="round" />
            </svg>,
          ])}
        />
      ) : null}
    </The>
  );
}

type KN = [string, number | null];
function DiemKyNang({ ds }: { ds: KN[] }) {
  const het = ds.map(([k, v], i) => ({ k, v, m: A.skMeta(k), x: ((i + 0.5) / ds.length) * 100 })),
    /* kỹ năng chưa có điểm (null) vẫn có tên ở trục, không có chấm */
    L = het.flatMap((o) => (o.v == null ? [] : [{ ...o, v: o.v, y: 100 - o.v }])),
    muc = (v: number) => (v >= +(A.rule('bdTot') || 80) ? t('tdTot') : v >= +(A.rule('bdKha') || 70) ? t('tdKha') : ''),
    duong = cong(L.map((o): Diem => [o.x, o.y])),
    dau = L[0] ? L[0].x : 0,
    cuoi = L[L.length - 1] ? L[L.length - 1]!.x : 0,
    khung = useGon();
  return (
    <section className="card p-5 max-640:p-4" role="img" aria-label={L.map((o) => `${o.m.name} ${o.v}/100`).join(', ')}>
      <div className="pt-7 pl-15 max-640:pl-6">
        <div ref={khung} data-ve="ky-nang" className="group relative h-52">
          <Truc
            moc={[0, 20, 40, 60, 80, 100]}
            cao={(v) => 100 - v}
            chu={(v) => (
              <>
                <span className="max-640:hidden">{t('tdDiem', { n: v })}</span>
                <span className="min-641:hidden">{v}</span>
              </>
            )}
          />
          {L.length > 1 ? (
            <>
              {/* vùng tô nhạt dần xuống đáy */}
              <svg className="absolute inset-0 w-full h-full [mask-image:linear-gradient(#000,transparent)]" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <linearGradient id="td-kn" x1={dau} y1="0" x2={cuoi} y2="0" gradientUnits="userSpaceOnUse">
                  {L.map((o, i) => (
                    <stop key={o.k} offset={(o.x - dau) / (cuoi - dau)} stopColor={o.m.color} />
                  ))}
                </linearGradient>
                <path d={`${duong}L${cuoi} 100L${dau} 100Z`} fill="url(#td-kn)" opacity=".3" />
              </svg>
              <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={duong} fill="none" stroke="url(#td-kn)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
              </svg>
            </>
          ) : null}
          {L.map((o, i) => (
            <span key={o.k}>
              <i className="absolute bottom-0 w-0 border-0 border-l border-dashed opacity-60" style={{ left: o.x + '%', top: o.y + '%', borderColor: o.m.color }} />
              <Nhan tri={o.v} duoi={oDay(L.map((o): Diem => [o.x, o.y]), i)} x={o.x} y={o.y} mau={o.m.color}>
                {o.v}
                <span className="max-1000:hidden group-data-gon:hidden">{t('tdDiem', { n: '/100' })}</span>
                {muc(o.v) ? <span className="max-480:hidden">{' · ' + muc(o.v)}</span> : null}
              </Nhan>
            </span>
          ))}
        </div>
        <div className="flex pt-3">
          {het.map((o) => (
            <span key={o.k} className="flex-1 flex items-center justify-center gap-1.5 max-480:flex-col max-480:gap-0.5 text-14 max-640:text-13 text-ink2">
              <i className="inline-flex" style={{ color: o.m.color }}>
                <Icon ve={o.m.icon} s={17} />
              </i>
              {o.m.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Dau({ ten, phu, mau, ben }: { ten: string; phu: string; mau?: boolean; ben?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
      <div>
        <h2 className="m-0">{ten}</h2>
        {phu || mau ? (
          <p className="m-0 mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-14 text-mute">
            {phu}
            {mau ? <span className="tag t-amb">{t('tdMau')}</span> : null}
          </p>
        ) : null}
      </div>
      {ben}
    </div>
  );
}
export function BieuDo({ cid, ky, ben }: { cid: string; ky: string; ben?: ReactNode }) {
  const D = A.tienDo.bieuDo(cid);
  if (!D) return ben ? <div className="flex">{ben}</div> : null;
  /* Core là phần thi riêng của APTIS; TOEIC chỉ có Nghe, Đọc */
  const kn = D.kyNang.filter(([k]) => (k === 'core' ? ky === 'APTIS' : ky !== 'TOEIC' || k === 'listening' || k === 'reading')),
    B = D.baiHoc,
    tuan = D.diemTuan.slice(-8); /* nhiều hơn 8 tuần thì nhãn chật, chỉ vẽ 8 tuần gần nhất */
  return (
    <>
      <section className="stack pg-sec gap-3 [container-type:inline-size]" data-bdtd="tong">
        <Dau ten={t('tdT')} phu={t('tdS')} mau={D.mau} ben={ben} />
        <div className="grid gap-3.5 grid-cols-[minmax(0,1fr)] [@container_(min-width:640px)]:grid-cols-[repeat(2,minmax(0,1fr))] [@container_(min-width:960px)]:grid-cols-[repeat(3,minmax(0,1fr))]">
          <VongBai so={[B.xong, B.dang, B.chua]} />
          <CotNgay ds={D.phutNgay.ds} muc={D.phutNgay.mucTieu} />
          {tuan.length ? <DiemTuan ds={tuan} /> : null}
        </div>
      </section>
      {kn.length ? (
        <section className="stack pg-sec gap-3" data-bdtd="ky-nang">
          <Dau
            ten={t('tdKn')}
            phu={t('tdKnS')}
            mau={D.mau}
            ben={
              <ul className="list-none m-0 p-0 flex flex-wrap gap-2 max-480:w-full max-480:flex-nowrap max-480:gap-1.5">
                {kn.map(([k, v]) => {
                  const m = A.skMeta(k);
                  return (
                    <li key={k} data-kn={k} className="card flex items-center gap-1.5 px-2.5 py-2 rounded-10 text-14 leading-[1.4] text-mute whitespace-nowrap max-480:flex-1 max-480:flex-col max-480:gap-0 max-480:text-12 max-480:px-1">
                      <i className="inline-flex max-480:hidden" style={{ color: m.color }}>
                        <Icon ve={m.icon} s={17} />
                      </i>
                      <b className="text-ink">{m.name}</b>
                      <span>{v == null ? '–' : v + '/100'}</span>
                    </li>
                  );
                })}
              </ul>
            }
          />
          {kn.some(([, v]) => v != null) ? <DiemKyNang ds={kn} /> : null}
        </section>
      ) : null}
    </>
  );
}
