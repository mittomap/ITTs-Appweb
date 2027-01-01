import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { A, type NgayHoc, type TongQuanLoTrinh } from '../nen/app';
import { Icon, kieu, LogoDich } from '../nen/chung';

/* Toàn bộ lộ trình là một con đường, mỗi ngày học đúng một nút (anh gửi mẫu 30/12/2026, docs/10 mục 76).
   Chia khúc theo chặng thật của học viên: A.loTrinh khuc() ở src/js/views/plan.js. Rê chuột, chạm, đi bằng phím mũi tên thì hiện khung chi tiết của ngày: src/js/duong-buoi.js (data-rdh) */
const L = A.loTrinh,
  t = A.uiTx,
  e = A.esc;
const MAU = ['var(--ac)', 'var(--blu)', '#0F766E'],
  MAU_KHAC: Record<string, string> = { de: 'var(--pur)', on: 'var(--pur)', thi: 'var(--orgI)' };

/* Khung chi tiết một ngày. Tên việc đi qua A.esc vì duong-buoi.js gắn thẳng vào trang */
const khung = (n: number, o: NgayHoc, nay: boolean) =>
  `<small>${e(t('ndNgay', { n }) + ' · ' + L.ngan(o.d))}${nay ? `<span class="rd-tt">${e(t('ndNay'))}</span>` : ''}</small>` +
  (o.L.length
    ? `<ul class="nd-v">${o.L.map((v) => `<li class="${L.xong(v) && nay ? 'ok' : ''}">${e(v.title)}</li>`).join('')}</ul>`
    : `<b>${e(t(o.phut ? 'ndNhanh' : 'ndTrong'))}</b>`) +
  (o.phut ? `<p>${A.icon.clock(13)} ${e(L.gio(o.phut))}</p>` : '') +
  (nay && o.L.some((v) => !L.xong(v)) ? `<p class="nd-bam">${e(t('ndBam'))}</p>` : '');

/* uu: nhãn nào nhường nhãn nào khi đứng gần (3 ngày thi, 2 hôm nay, 1 cờ chặng, 0 ngày tháng) */
type Nut = { o: ReactNode; nhan?: string | null; uu?: number; to?: boolean; cls?: string };
/* Các nút nối nhau, W nút một hàng; hàng chẵn đi ngược lại, hai đầu nối bằng khúc cong nên đường luôn liền */
function Duong({ ds, W, rong, mau, ten }: { ds: Nut[]; W: number; rong: number; mau: string; ten: string }) {
  const cach = rong / W < 44 ? 4 : 3, /* nhãn cờ chặng dài khoảng ba ô, ô hẹp thì bốn */
    hien = (i: number) => {
      const x = ds[i];
      if (!x.nhan) return false;
      return !ds.some((y, j) => {
        if (j === i || !y.nhan || Math.floor(j / W) !== Math.floor(i / W) || (y.uu || 0) <= (x.uu || 0)) return false;
        return Math.abs(i - j) < (x.uu === 1 || y.uu === 1 ? cach : 2); /* ngày tháng đứng sát Hôm nay, Ngày thi thì nhường, hai chữ rộng hơn một ô */
      });
    };
  return (
    <ol className="nd [list-style:none] m-0 p-0" style={kieu({ '--w': W, '--nd': mau })} aria-label={ten}>
      {ds.map((x, i) => {
        const h = Math.floor(i / W),
          k = i % W,
          nguoc = h % 2 === 1,
          cot = nguoc ? W - 1 - k : k,
          le = x.uu !== 1 ? '' : cot < 2 ? ' trai' : cot > W - 3 ? ' phai' : ''; /* cờ sát mép thì nhãn dài quay vào trong */
        return (
          <li
            key={i}
            className={'nd-o' + (x.to ? ' to' : '') + (x.cls ? ' ' + x.cls : '')}
            style={{ gridRow: h + 1, gridColumn: cot + 1 }}
            data-d={i === ds.length - 1 ? undefined : k === W - 1 ? (nguoc ? 'cl' : 'cr') : nguoc ? 'l' : 'r'}
          >
            {x.o}
            {hien(i) ? <span className={'nd-nh' + le}>{x.uu ? <b>{x.nhan}</b> : x.nhan}</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

export function DuongNgay({ q }: { q: TongQuanLoTrinh }) {
  const goc = useRef<HTMLElement>(null),
    [rong, datRong] = useState(0),
    [mo, datMo] = useState<Record<string, boolean>>({}),
    { qua, khuc } = q.duong;
  useLayoutEffect(() => {
    const el = goc.current;
    if (!el) return;
    const do_ = () => datRong(el.clientWidth);
    do_();
    const r = new ResizeObserver(do_);
    r.observe(el);
    return () => r.disconnect();
  }, []);
  const con = khuc.reduce((s, k) => s + k.ngay.length, 0);
  if (!con) return null;
  const hep = rong < 600,
    W = hep ? Math.max(6, Math.floor((rong - 28) / 37)) : rong >= 1150 ? 25 : rong >= 900 ? 20 : rong >= 700 ? 15 : 12,
    homNay = L.dayDu(L.parse(A.today())),
    chang = khuc.filter((k) => k.chang).map((k) => k.ma),
    ngayThang = (d: Date) => L.dayDu(d).slice(0, 5);
  let dau = true; /* nút đầu tiên của mỗi đường nhận phím Tab, các nút sau đi bằng mũi tên */
  const nut = (n: number, o: NgayHoc, co: boolean, ten: string): Nut => {
    const nay = L.dayDu(o.d) === homNay,
      viec = o.L.find((v) => !L.xong(v)),
      het = nay && o.L.length > 0 && !viec,
      to = nay || co || n % 5 === 0,
      chung = {
        'data-rdh': khung(n, o, nay),
        tabIndex: dau ? 0 : -1,
        'aria-label': `${t('ndNgay', { n })} · ${L.ngan(o.d)}${nay ? ' · ' + t('ndNay') : ''}`,
        'aria-current': nay ? ('step' as const) : undefined,
      },
      ruot = het ? <Icon ve="check" s={16} /> : co ? <Icon ve="flag" s={16} /> : n;
    dau = false;
    return {
      to,
      cls: (nay ? 'nay' : '') + (het ? ' xong' : '') + (co ? ' co' : ''),
      o:
        nay && viec ? (
          <a href={viec.href} data-rdb={t('ndHoc')} {...chung}>
            {ruot}
          </a>
        ) : (
          <button type="button" {...chung}>
            {ruot}
          </button>
        ),
      nhan: nay ? t('ndNay') : co ? ten : to ? ngayThang(o.d) : null,
      uu: nay ? 2 : co ? 1 : 0,
    };
  };
  const cu = qua.slice(-W),
    n0 = qua.length - cu.length;
  return (
    <section className="card pad stack nd-the" id="lo-trinh-day-du">
      <div>
        <h2 className="text-20">{t('ndT')}</h2>
        <p className="muted mt-1">
          {t('ndS', { n: con }) + ' '}
          <span className="hidden can-hover:inline">{t('ndRe')}</span>
          <span className="can-hover:hidden">{t('ndCham')}</span>
        </p>
      </div>
      <div ref={goc as never} className="flex flex-col gap-5">
        {rong && cu.length ? (
          <div>
            <h3 className="nd-t text-grnI">
              {t('ndQua')}
              <small>{n0 ? t('ndQuaCuoi', { n: qua.length, m: cu.length }) : t('ndQuaN', { n: qua.length })}</small>
            </h3>
            <Duong
              W={W}
              rong={rong}
              mau="var(--grn)"
              ten={t('ndQua')}
              ds={cu.map((d, i) => {
                const n = n0 + i + 1,
                  to = n % 5 === 0;
                return {
                  to,
                  cls: 'xong',
                  nhan: to ? ngayThang(d) : null,
                  o: (
                    <button
                      type="button"
                      tabIndex={i ? -1 : 0}
                      aria-label={`${t('ndNgay', { n })} · ${L.ngan(d)} · ${t('ndDaHoc')}`}
                      data-rdh={`<small>${e(t('ndNgay', { n }) + ' · ' + L.ngan(d))}</small><b>${e(t('ndDaHoc'))}</b>`}
                    >
                      <Icon ve="check" s={14} />
                    </button>
                  ),
                };
              })}
            />
          </div>
        ) : null}
        {rong
          ? khuc.map((k, i) => {
              const N = k.ngay.length,
                cuoi = i === khuc.length - 1,
                ten = k.chang ? t('ndChang', { ten: k.chang }) : t(k.ma === 'thi' ? 'ndThi' : k.ma === 'de' ? 'ndDe' : 'ndOn'),
                mau = MAU_KHAC[k.ma] || MAU[chang.indexOf(k.ma) % MAU.length],
                hien = !hep || (mo[k.ma + i] ?? i === 0),
                a = ngayThang(k.ngay[0].d),
                b = ngayThang(k.ngay[N - 1].d),
                phu = (N > 1 ? t('ndTu', { a: k.tu, b: k.tu + N - 1 }) : t('ndMot', { a: k.tu })) + ' · ' + (N > 1 ? a + ' – ' + b : a);
              dau = true;
              const ds = hien ? k.ngay.map((o, j) => nut(k.tu + j, o, k.xong && j === N - 1, t('ndXong', { ten: k.chang }))) : [];
              if (cuoi && hien)
                ds.push({
                  to: true,
                  cls: 'dich',
                  o: (
                    <span data-rdh={`<small>${e(t('ndDich'))}</small><b>${e(L.dayDu(q.exam))}</b>`} role="img" aria-label={t('ndDich') + ' ' + L.dayDu(q.exam)}>
                      <LogoDich s={24} />
                    </span>
                  ),
                  nhan: t('ndDichN'),
                  uu: 3,
                });
              /* bài chưa kịp xếp phải nói ngay trên đường, không thì tưởng đi hết đường là học đủ */
              const thieu = cuoi && q.sesOver && !q.hoiChang ? (
                <p className="nd-thieu flex gap-2 items-start mt-3 mb-0 px-3 py-2.5 rounded-12 bg-ambT text-amb text-14">
                  <Icon ve="bulb" s={15} />
                  <span>{t('ndThieu', { bai: q.quaTai })}</span>
                </p>
              ) : null;
              return (
                <div key={k.ma + i}>
                  {hep ? (
                    <h3 className="nd-t" style={{ color: mau }}>
                      <button type="button" className="nd-mo" aria-expanded={hien} onClick={() => datMo((m) => ({ ...m, [k.ma + i]: !hien }))}>
                        <span>
                          {ten}
                          <small>{phu}</small>
                        </span>
                        <Icon ve="next" s={18} />
                      </button>
                    </h3>
                  ) : (
                    <h3 className="nd-t" style={{ color: mau }}>
                      {ten}
                      <small>{phu}</small>
                    </h3>
                  )}
                  {hien ? <Duong ds={ds} W={W} rong={rong} mau={mau} ten={ten} /> : null}
                  {cuoi && !hien ? (
                    <p className="nd-cuoi flex items-center gap-2 mt-4 mb-0 text-15 font-bold">
                      <LogoDich s={24} />
                      {t('ndDich') + ' ' + L.dayDu(q.exam)}
                    </p>
                  ) : null}
                  {thieu}
                </div>
              );
            })
          : null}
      </div>
    </section>
  );
}
