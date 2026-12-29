import { useState, type ReactNode } from 'react';
import { A, type DangLuyen, type DeLuyen } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { useGiuCho } from '../nen/man';
import { NutSoSai, TheDe, diemCao } from './the-de';

/* Luyện tập của kỳ thi có đề trích từ Thi thử (src/js/de-luyen.js; anh 28/12/2026: "luyện tập theo dạng, hoặc loại đề mini").
   Hai tab: Theo dạng (mỗi thẻ một dạng bài, 30 tới 120 đề), Đề mini (mỗi thẻ một kỹ năng). Mỗi thẻ một nút: làm đề kế tiếp; muốn đề khác thì bấm Chọn đề */
const t = A.uiTx;
const nho: Record<string, { mini: boolean; loc: string }> = {}; /* tab, bộ lọc của từng kỳ thi: mở một đề rồi quay lại thì còn */
export const quenTheoDang = () => Object.keys(nho).forEach((k) => delete nho[k]);

type Muc = { x: DeLuyen; mo: boolean; dang: boolean; xong: boolean; diem: number };
const xem = (d: DangLuyen): Muc[] =>
  d.ds.map((x) => {
    const mx = d.mini ? A.mixState(x) : null;
    return {
      x,
      mo: A.guestCan('p', x.id) || A.testDone('p', x.id),
      dang: mx ? mx.on : !!A.practiceDraft(x),
      xong: A.testDone('p', x.id) && !(mx && mx.on),
      diem: diemCao(x.id),
    };
  });
/* Đề nên làm kế tiếp: đang làm dở, không thì đề đầu chưa làm (đề có câu vừa gặp ở Thi thử thì để sau), làm hết rồi thì đề điểm thấp nhất */
const keTiep = (L: Muc[]) => {
  const M = L.filter((m) => m.mo);
  return M.find((m) => m.dang) || M.find((m) => !m.xong && !A.daGap(m.x)) || M.find((m) => !m.xong) || [...M].sort((a, b) => a.diem - b.diem)[0];
};
/* Theo dạng là một bài nhỏ, đề mini mới gọi là đề */
const donVi = (d: DangLuyen) => (d.mini ? 'đề' : 'bài');
const soDe = (x: DeLuyen) => String(x.so || 0);

/* Hộp chọn đề: mỗi ô một số, ô đã làm ghi điểm, ô chưa mở có ổ khóa */
function chonDe(d: DangLuyen, L: Muc[], ky: string, gio: boolean) {
  const e = A.esc,
    o = (m: Muc) => {
      const chu = m.dang ? t('tcGoing') : m.xong ? (m.diem >= 0 ? A.testBest(m.diem) : t('mixSelf')) : m.mo && A.daGap(m.x) ? t('ltDaGap') : '',
        nhan = `${d.ten} ${soDe(m.x)}${chu ? ', ' + chu : ''}`;
      return m.mo
        ? `<a class="ltd-o${m.dang ? ' dang' : m.xong ? ' xong' : ''}" href="${e(A.url.exam(m.x.id, !gio))}" aria-label="${e(nhan)}"><b>${soDe(m.x)}</b>${m.xong ? `<small>${m.diem >= 0 ? A.num1(m.diem) : A.icon.check(13)}</small>` : ''}</a>`
        : `<button type="button" class="ltd-o khoa" data-testbuy="${e(ky)}" aria-label="${e(nhan + ', ' + t('ltKhoa'))}"><b>${soDe(m.x)}</b>${A.icon.lock(13)}</button>`;
    };
  A.dialog({
    title: e(d.ten),
    html: `<p class="muted">${e(L.some((m) => !m.mo) ? t('ltChonKhoa', { ky, don: donVi(d) }) : t('ltChonS', { don: donVi(d) }))}</p><div class="ltd-luoi">${L.map(o).join('')}</div>`,
    cls: 'ltd-hop',
  });
}
export function TheoDang({
  ky,
  batGio,
  datGio,
}: {
  ky: string;
  batGio: (ma: string) => boolean;
  datGio: (ma: string, bat: boolean) => void; /* ô Bấm giờ nhớ theo dạng */
}) {
  const giu = useGiuCho(),
    khach = !!(A.auth && A.auth.guest),
    [N, datN] = useState(nho[ky] || { mini: false, loc: 'all' });
  const dat = (x: Partial<typeof N>) => datN((nho[ky] = { ...N, ...x }));
  const D = A.dangLuyen(ky, N.mini),
    KN = (ky === 'APTIS' ? ['core'] : []).concat(Object.keys(A.skillMeta)).filter((k) => D.some((d) => d.kn === k)),
    loc = N.loc !== 'all' && KN.includes(N.loc) ? N.loc : 'all',
    ds = D.filter((d) => loc === 'all' || d.kn === loc);
  const the = (d: DangLuyen): ReactNode => {
    const L = xem(d),
      k = keTiep(L),
      m = A.skMeta(d.kn),
      n = L.filter((x) => x.xong).length,
      mo = L.filter((x) => x.mo).length;
    return (
      <TheDe
        key={d.k}
        id={(k || L[0]).x.id}
        ky={ky}
        khoa={!k}
        hinh={
          <span className="ico" style={{ background: m.tint, color: m.color }}>
            <Icon ve={m.icon} s={18} />
          </span>
        }
        loai={m.name}
        dang={!!k && k.dang}
        tt={k && k.dang ? t('tcGoing') : ''}
        ten={d.ten}
        ta={d.ta}
        so={[t(d.mini ? 'tcAbout' : 'tcMins', { phut: d.phut }), mo < L.length ? k && t('ltThu', { n: mo, tong: L.length, don: donVi(d) }) : t('ltXong', { n, tong: L.length, don: donVi(d) })]}
        chan={
          k ? (
            <>
              <a className={'btn btn-sm ' + (k.dang ? 'b-r' : 'b-o')} data-start={k.x.id} href={A.url.exam(k.x.id, d.mini || !batGio(d.k))}>
                {t(k.dang ? 'ltTiep' : k.xong ? 'ltLai' : 'ltLam', { n: soDe(k.x), don: donVi(d) })}
              </a>
              <button type="button" className="flex-none px-1 py-2 [border:0] [background:none] text-14 font-semibold text-ink underline [text-underline-offset:3px] cursor-pointer" data-chon={d.k} onClick={() => chonDe(d, L, ky, !d.mini && batGio(d.k))}>
                {t('ltChon', { don: donVi(d) })}
              </button>
            </>
          ) : null
        }
      />
    );
  };
  const nut = (k: string, ten: string) => (
    <button key={k} data-filter={k} aria-pressed={loc === k} onClick={(e) => giu(e.currentTarget, () => dat({ loc: k }))}>
      {k !== 'all' ? <Icon ve={A.skMeta(k).icon} s={15} /> : null}
      {ten}
    </button>
  );
  const nutTab = (mini: boolean) => (
    <button type="button" role="tab" data-ltab={mini ? 'mini' : 'dang'} aria-selected={N.mini === mini} onClick={(e) => giu(e.currentTarget, () => dat({ mini }))}>
      {t(mini ? 'ltMini' : 'ltDang')}
    </button>
  );
  return (
    <section className="stack ltd">
      <div className="pr-filters flex flex-col gap-2.5">
        <div className="row ltd-dau gap-y-2.5 gap-x-4.5 justify-start flex-wrap">
          <div className="sh-seg" role="tablist" aria-label={t('ltTab')} data-tour-at="mix">
            {nutTab(false)}
            {nutTab(true)}
          </div>
          {/* Bấm giờ: một ô cho cả trang, chỉ đề theo dạng mới có giờ */}
          {khach || N.mini ? null : (
            <label className="inline-flex items-center gap-1.5 text-13 font-semibold text-ink2 cursor-pointer select-none whitespace-nowrap flex-none [&_input]:w-4 [&_input]:h-4 [&_input]:[accent-color:var(--ac)] [&_input]:m-0" data-tour-at="timer" title={t('ltGioS')}>
              <input type="checkbox" data-timer="dang" checked={D.every((d) => batGio(d.k))} onChange={(e) => D.forEach((d) => datGio(d.k, e.target.checked))} />
              <span>{t('ltGio')}</span>
            </label>
          )}
        </div>
        <p className="muted pr-how mx-0 -mt-1 mb-0 text-[14.5px]">{t(N.mini ? 'ltMiniS' : 'ltDangS')}</p>
        <div className="row c-tabs gap-2.5 flex-wrap" id="pr-filter" data-nosnap="">
          <div className="filters max-900:contents max-900:[&_button]:h-9.5 max-900:[&_button]:px-3 max-900:[&_button]:py-0 max-900:[&_button]:gap-1.5" role="group" aria-label="Lọc theo kỹ năng">
            {[nut('all', 'Tất cả'), ...KN.map((k) => nut(k, A.skMeta(k).name))]}
          </div>
          <NutSoSai loai="p" ky={ky} />
        </div>
      </div>
      {ds.length ? (
        <div className="luoi g-auto grid-cols-[repeat(auto-fill,minmax(260px,1fr))]">{ds.map(the)}</div>
      ) : (
        <div className="card empty">
          <Be mood="think" s={72} />
          <p>{t('ltTrong', { ky })}</p>
        </div>
      )}
    </section>
  );
}
