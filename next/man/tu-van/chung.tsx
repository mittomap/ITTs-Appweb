import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { A } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';
import type { CauHinh, CauKiemTra, DoiCau, KetQua, LoiKhuyen, LuaChon, S } from './kieu';

/* Mảnh dùng chung của form tư vấn (BoTuVan.tsx) và các màn khách (../khach): nút chọn, thanh trượt, thẻ tốc độ, khả năng đạt */
export const G = () => (A.GOAL || {}) as CauHinh;
export const dien = (t: unknown, V: Record<string, unknown>) => A.dien(t, V);
export const so = (v: number) => String(Math.round(v * 100) / 100).replace('.', ',');
export const muot = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;
export const nutVao = (nut: Element) => nut.closest('button') || nut;

export type Bam = (giaTri: string, nut: Element) => void;

/* Chọn một giá trị (kỳ thi, đầu ra, trình độ, nhịp, cách học): thẻ trong lưới đều, cùng hàng cao bằng nhau (anh 22/12/2026: "UI UX khoa học và thống nhất").
   Số cột = số lựa chọn (tối đa 3); điện thoại: thẻ có dòng phụ xếp một cột */
export function Chon({ q, ds, nay, tat, n, bam }: { q: string; ds: LuaChon[]; nay: string | number; tat?: (v: string | number) => boolean; n?: number; bam: Bam }) {
  const phu = ds.some((x) => x[2]),
    cot = n || (phu ? (ds.length === 4 ? 2 : Math.min(3, ds.length)) : Math.min(5, ds.length));
  return (
    <div
      data-cot={cot}
      className={'gl-opts gl-cards' + (phu ? ' sub' : n ? ' gl-moc' : '')}
      role="radiogroup"
      style={kieu({ '--n': cot })}
    >
      {ds.map(([v, ten, dong, nhan]) => (
        <button
          key={v}
          type="button"
          role="radio"
          data-gq={q}
          data-gv={v}
          aria-checked={String(nay) === String(v)}
          disabled={!!(tat && tat(v))}
          onClick={(e) => bam(String(v), e.currentTarget)}
        >
          {ten}
          {nhan ? (
            <>
              {' '}
              <i className="sh-best not-italic text-12 font-bold px-2 py-0.5 ml-1.5 rounded-full bg-grnT text-grnI [vertical-align:2px] whitespace-nowrap inline-flex items-center gap-1">{nhan}</i>
            </>
          ) : null}
          {dong ? <small>{dong}</small> : null}
        </button>
      ))}
    </div>
  );
}

/* Thanh trượt theo mốc (anh 22/12/2026: kéo đỡ chán hơn bấm chọn); bản chuỗi cho các hộp chưa chuyển: A.glSlider (goal.js), đổi một bên thì đổi cả hai.
   Thanh chạy theo chỉ số mốc (0..n-1), không theo giá trị, để các mốc cách đều. Kéo thì chữ đổi ngay, thả tay mới gọi tha(); keo() (nếu có) gọi ở từng nấc.
   vach: [giá trị, nhãn ngắn] hiện dưới thanh; goiY: mốc app khuyến nghị. Chạm trúng thanh khi vuốt dọc để cuộn: goal.js trả thanh về chỗ cũ và chặn change */
export function ThanhKeo({
  q,
  moc,
  nay,
  chu,
  nhan,
  vach,
  goiY = 0,
  tha,
  keo,
  truoc,
  sau,
}: {
  q: string;
  moc: number[];
  nay: number;
  chu: (v: number) => string;
  nhan: string;
  vach: [number, string][];
  goiY?: number;
  tha?: (v: number) => void;
  keo?: (v: number) => void;
  truoc?: ReactNode;
  sau?: ReactNode;
}) {
  const o = useRef<HTMLInputElement>(null),
    [dangKeo, datKeo] = useState<number | null>(null),
    n = moc.length - 1,
    gan = moc.reduce((b, x, i) => (Math.abs(x - nay) < Math.abs(moc[b] - nay) ? i : b), 0),
    i = dangKeo === null ? gan : Math.min(n, dangKeo),
    viec = useRef({ moc, tha, keo });
  useLayoutEffect(() => {
    viec.current = { moc, tha, keo };
  });
  /* Số đổi từ nơi khác (nút Về N tháng, đổi giờ học) thì thanh theo số mới. Kéo đi rồi kéo về đúng chỗ cũ, trình duyệt không báo "đã thả" */
  const daCo = useRef(gan);
  useLayoutEffect(() => {
    if (daCo.current === gan) return;
    daCo.current = gan;
    datKeo(null);
  }, [gan]);
  useLayoutEffect(() => {
    const r = o.current!,
      vao = () =>
        flushSync(() => {
          datKeo(+r.value);
          if (viec.current.keo) viec.current.keo(viec.current.moc[+r.value]);
        }),
      xong = () => {
        const v = viec.current.moc[+r.value];
        flushSync(() => {
          datKeo(null);
          if (viec.current.tha) viec.current.tha(v);
        });
      };
    (r as HTMLInputElement & { _keo?: number })._keo = 1; /* goal.js khỏi tự sửa chữ của thanh này */
    r.addEventListener('input', vao);
    r.addEventListener('change', xong);
    return () => {
      r.removeEventListener('input', vao);
      r.removeEventListener('change', xong);
    };
  }, []);
  const cho = (v: number) => {
    if (!n || v <= moc[0]) return 0;
    if (v >= moc[n]) return 100;
    const k = moc.findIndex((x) => x >= v);
    return ((k - 1 + (v - moc[k - 1]) / (moc[k] - moc[k - 1])) / n) * 100;
  };
  const sao = vach.filter((x) => x[1].includes('★')).map((x) => x[0]); /* mốc giảm sâu */
  const qua = goiY > moc[n]; /* mốc app gợi ý dài hơn cả thanh */
  return (
    <div className="gl-sl flex flex-col gap-1.5 max-w-[520px]">
      <div className="gl-slh flex flex-wrap items-baseline gap-y-1 gap-x-3">
        {truoc}
        <output className="gl-slv text-17 font-semibold text-ink" htmlFor={'gl-r-' + q} id={'gl-o-' + q}>
          {chu(moc[i])}
        </output>
        {goiY ? (
          <small className="inline-flex items-center gap-1.5 text-13 text-grnI [&_i]:w-2.5 [&_i]:h-2.5 [&_i]:rounded-[50%] [&_i]:bg-grn">
            {qua ? null : <i />}
            {qua ? `Cần hơn ${chu(moc[n])}` : `App gợi ý ${chu(Math.round(goiY * 4) / 4).split(' · ')[0]}`}
          </small>
        ) : null}
        {sau}
      </div>
      <div className="relative">
        <input
          ref={o}
          type="range"
          className="gl-range"
          id={'gl-r-' + q}
          min={0}
          max={n}
          step={1}
          value={i}
          onChange={() => {}}
          data-gr={q}
          data-stops={moc.join(',')}
          aria-label={nhan}
          aria-valuetext={chu(moc[i])}
          style={kieu({ '--p': (n ? (i / n) * 100 : 0) + '%' })}
        />
        {goiY && !qua ? <i className="absolute top-[50%] w-3 h-3 mr-0 -ml-1.5 -mt-1.5 mb-0 rounded-[50%] bg-grn [box-shadow:0_0_0_2px_var(--card)] pointer-events-none" style={{ left: `calc(13px + (100% - 26px) * ${cho(goiY) / 100})` }} /> : null}
      </div>
      <div className="gl-ticks relative h-4.5 mx-3.25 my-0 text-12 text-faint [&_span]:absolute [&_span]:[transform:translateX(-50%)] [&_span]:whitespace-nowrap" aria-hidden="true">
        {vach.map(([v, t]) => {
          const x = cho(v);
          return (
            <span key={v} className={x <= 0 ? 'l' : x >= 100 ? 'r' : ''} style={{ left: x + '%' }}>
              {t.replace(' ★', '')}
              {t.includes('★') ? <i> ★</i> : null}
            </span>
          );
        })}
      </div>
      {sao.length ? (
        <p className="gl-sao m-0 text-12 text-[color:var(--muted)]">
          <i aria-hidden="true">★</i> {A.uiTx('moStar')}
          <span className="vh">{': ' + sao.join(', ')}</span>
        </p>
      ) : null}
    </div>
  );
}

/* Khối Khả năng đạt (anh 23/12/2026): chỉ học app được bao nhiêu, chọn thêm gói thì lên bao nhiêu. Số, chữ: A.goalOdds (goal-calc.js), GOAL.odds */
export const khaNang = (R: KetQua) => A.goalOdds(R, G(), !!(A.selling && A.selling()));
function DongKhaNang({ ten, n, on }: { ten: string; n: number; on?: boolean }) {
  return (
    <div className={'gl-or grid grid-cols-[1fr_auto] gap-y-1 gap-x-3 items-baseline mt-2.5 text-14 [&>b]:text-17 [&.on>b]:text-22 [&.on>b]:text-grnI' + (on ? ' on' : '')}>
      <span>{ten}</span>
      <b>{n + '%'}</b>
      <i className="gl-meter block h-2.5 [border-radius:99px] bg-soft overflow-hidden mx-0 mt-1 mb-2">
        <b style={{ width: n + '%' }} />
      </i>
    </div>
  );
}
export function KhaNangDat({ R }: { R: KetQua }) {
  const O = khaNang(R);
  if (!O) return null;
  const T = O.tx;
  return (
    <div className="gl-odds grid-cols-[auto_minmax(0,1fr)] gap-4 items-center max-559:grid-cols-[minmax(0,1fr)] block mx-0 mt-4 mb-0 px-4 py-3.5 rounded-14 bg-soft2 [&_li]:flex [&_li]:gap-2" aria-live="polite">
      <h3>
        {T.t}
        {O.mode === 'pct' && O.tam ? (
          <>
            {' '}
            <i className="tag t-amb">{T.tam}</i>
          </>
        ) : null}
      </h3>
      {T.late ? <p className="gl-hint">{T.late}</p> : null}
      {O.mode === 'help' ? (
        O.helps.length ? (
          <ul>
            {O.helps.map((h) => (
              <li key={h}>
                <Icon ve="check" s={16} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        ) : null
      ) : (
        <>
          <DongKhaNang ten={T.app} n={O.app} />
          {O.names.length ? (
            O.plus > 0 ? (
              <DongKhaNang ten={T.add} n={O.all} on />
            ) : (
              O.helps.map((h) => (
                <p key={h} className="gl-hint">
                  {h}
                </p>
              ))
            )
          ) : T.hint ? (
            <p className="gl-hint">{T.hint}</p>
          ) : null}
          <p className="gl-hint">{T.note}</p>
        </>
      )}
    </div>
  );
}

/* Lời khuyên (anh 28/12/2026): nên học tốc độ nào, đăng ký mấy tháng, thêm gì; giờ học không đủ thì nêu các cách để chọn, buổi Khám trình độ là một cách. Số, chữ: A.goalAdvise (goal-calc.js), GOAL.text.kn*. Web dùng cùng hàm, cùng lớp gl-kn */
export function KhuyenChonGoi({ K, doi, hoanTac }: { K: LoiKhuyen; doi: (d: DoiCau, nut: Element) => void; hoanTac?: ((nut: Element) => void) | null }) {
  const X = G().text || {},
    N = K.nguoi,
    mot = N && N.kind === 'tutor' ? N : null;
  const than = (o: { t?: string; s: string; dk?: string }) => (
    <>
      <span>
        <b>{o.t}</b>
        <small>{o.s}</small>
      </span>
      {o.dk ? <i>{o.dk}</i> : null}
      <Icon ve="next" s={16} />
    </>
  );
  return (
    <div className={'gl-kn p-4 rounded-16 bg-soft2 max-480:p-3.5 ' + K.tone} data-kn={K.st}>
      <div className="gl-verdict flex gap-2.5 items-start justify-between flex-wrap">
        <h2>{K.t}</h2>
      </div>
      {K.s ? <p className="mx-0 mt-2 mb-0 text-15 leading-[1.5]">{K.s}</p> : null}
      {hoanTac ? (
        <p className="gl-kn-u flex items-center gap-1.5 mx-0 mt-2.5 mb-0 text-14">
          <Icon ve="check" s={14} />
          {' ' + X.knDone + ' '}
          <button type="button" className="b-link" data-gundo="" onClick={(e) => hoanTac(e.currentTarget)}>
            {X.knUndo}
          </button>
        </p>
      ) : null}
      {K.opts.length || mot ? (
        <>
          <h3>{K.optT || X.knOptT}</h3>
          <div className="gl-kn-o flex flex-col gap-2 [&_button:active]:[transform:scale(.99)] [&_svg]:flex-none [&_svg]:text-mute">
            {K.opts.map((o) => (
              <button key={o.t} type="button" data-kno="" onClick={(e) => doi(o.set, e.currentTarget)}>
                {than(o)}
              </button>
            ))}
            {mot ? (
              <button type="button" data-knn="tutor" data-k1thu={mot.key}>
                {than(mot)}
              </button>
            ) : null}
          </div>
        </>
      ) : null}
      {N && !mot ? (
        <div className="gl-kn-n mt-3.5 pt-3 [border-top:1px_solid_var(--line)] text-[14.5px] leading-[1.5] [&_p]:m-0">
          <p>{N.s}</p>
          {N.btn ? (
            <button type="button" className="btn btn-sm b-o" data-knn={N.kind} onClick={(e) => doi(N.set!, e.currentTarget)}>
              {N.btn}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/* So ba tốc độ (anh 28/12/2026): mỗi dòng một tốc độ, hai cột số để so: giờ thật cần mỗi ngày để kịp ngày thi, và học đúng số giờ đang chọn thì mất bao lâu. Tốc độ app khuyên có nhãn và được chọn sẵn.
   gan: thuộc tính của nút, data-gq ở form tư vấn, data-gf ở màn khách (toc-do.js, assist.js đọc) */
export const coTheTocDo = (R: KetQua) => A.goalState!.paceList(R).length > 0;
export function TheTocDo({ S: tl, R, gan, chon, dat }: { S: S; R: KetQua; gan: 'data-gq' | 'data-gf'; chon: Bam; dat: Bam }) {
  const [mo, datMo] = useState(false),
    GS = A.goalState!,
    L = GS.paceList(R);
  if (!L.length) return null;
  const g = G(),
    X = g.text || {},
    HE = A.goalHead(R, g, A.goalSoon(R)),
    SAY = A.goalSay(R, g),
    hoi = GS.paceAsk(tl, R),
    on = hoi ? hoi.id : R.pace;
  /* Sắp học xong: tốc độ nào khác cũng phải học lại nhiều giờ hơn phần còn lại thì chỉ hiện tốc độ đang học, bấm mới xem hết */
  const toi = R.speeds.find((s) => s.id === R.dangSp),
    gon = !mo && !hoi && !!toi && R.pace === R.dangSp && R.speeds.every((s) => s.cls || s.id === toi.id || s.gio > toi.gio * 1.5);
  return (
    <div className="gl-paces mt-5">
      <h3 id="gl-pt">{gon ? X.paceT1 : X.paceT}</h3>
      <div role="radiogroup" aria-labelledby="gl-pt" className={HE.cot.can ? '' : 'mot'}>
        <p className="gl-pcot grid grid-cols-[20px_minmax(0,1fr)_84px_92px] gap-x-3 items-center m-0 px-4 py-0 text-13 leading-[1.35] text-mute max-480:grid-cols-[20px_minmax(0,1fr)_70px_76px] max-480:gap-x-2 max-480:pl-3 max-480:pr-3 max-389:grid-cols-[18px_minmax(0,1fr)_64px_70px] max-389:gap-x-1.5 [&_span]:text-right [&_span:first-child]:[grid-column:1/3]" aria-hidden="true">
          <span />
          {HE.cot.can ? <span>{HE.cot.can}</span> : null}
          <span>{HE.cot.lau}</span>
        </p>
        {(g.paceOptions || []).filter((o) => !gon || o[0] === on).map((o) => {
          const p = L.find((x) => x.id === o[0]),
            n = HE.so(o[0]);
          return (
            <button
              key={o[0]}
              type="button"
              role="radio"
              {...{ [gan]: 'pace' }}
              data-gv={o[0]}
              aria-checked={on === o[0]}
              disabled={!p}
              onClick={(e) => chon(o[0], e.currentTarget)}
            >
              <span className="gl-ph flex flex-wrap items-center gap-y-1.5 gap-x-2 [&_b]:whitespace-nowrap">
                <b>{o[1]}</b>
                {SAY.rec === o[0] ? <em className="text-13 font-semibold not-italic text-grnI whitespace-nowrap">{X.advTag || 'App gợi ý'}</em> : null}
              </span>
              {n && HE.cot.can ? (
                <span className={'gl-pso text-[15.5px] font-semibold text-right [font-variant-numeric:tabular-nums] max-480:text-[14.5px] max-389:text-[13.5px] max-389:tracking-[-.01em]' + (n.nang ? ' nang' : '')}>
                  <span className="vh">{HE.cot.can + ' '}</span>
                  {n.can}
                </span>
              ) : null}
              {n ? (
                <span className="gl-pso text-[15.5px] font-semibold text-right [font-variant-numeric:tabular-nums] max-480:text-[14.5px] max-389:text-[13.5px] max-389:tracking-[-.01em]">
                  <span className="vh">{HE.cot.lau + ' '}</span>
                  {n.lau}
                </span>
              ) : null}
              <small>{p ? p.sub : (g.paceWhy || {})[o[0]] || ''}</small>
              {p && p.needLine ? <small className="gl-need">{p.needLine}</small> : null}
            </button>
          );
        })}
      </div>
      {gon ? (
        <button type="button" className="b-link [border:0] px-0 py-2.5 min-h-11 [font-family:inherit] cursor-pointer underline [text-underline-offset:3px]" data-gpmore="" onClick={() => datMo(true)}>
          {X.paceMore}
        </button>
      ) : R.dangSp ? (
        <p className="gl-hint">{X.doiNhip}</p>
      ) : null}
      {!hoi && tl.hpdUp && tl.hpdUp === +R.hpd && tl.pace === R.pace ? (
        <p className="gl-hint" role="status">
          {dien(X.paceUp, { toithieu: A.goalHm(tl.hpdUp) })}
        </p>
      ) : null}
      {hoi ? (
        <div className="gl-alt flex flex-wrap gap-3 items-center mt-4.5 px-3.5 py-3 rounded-14 bg-soft2 text-14 gl-pask" role="group" aria-label={X.paceAskT || ''}>
          <p>
            <b>{X.paceAskT || 'Bạn đã có điểm đủ mức này chưa?'}</b>
            {' ' + dien(X.paceAsk, hoi.V)}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-sm b-r" data-gpok={hoi.id} onClick={(e) => dat(hoi.id, e.currentTarget)}>
              {X.paceYes || 'Mình đủ điểm'}
            </button>
            <button type="button" className="btn btn-sm b-o" data-gpok="mid" onClick={(e) => dat('mid', e.currentTarget)}>
              {dien(X.paceNo || 'Chưa có điểm, học {thuong}', hoi.V)}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/* Câu sai của bài kiểm tra trình độ: xem lại câu đã chọn và đáp án đúng */
export function CauSaiKiemTra({ ds, ans }: { ds: CauKiemTra[]; ans: Record<number, number> }) {
  const W = ds.map((q, i) => ({ q, i, a: ans[i] })).filter((x) => x.a != null && +x.a !== +x.q.a);
  if (!W.length) return null;
  return (
    <details className="gt-wrong mx-0 my-2.5 text-left [&_summary]:cursor-pointer [&_summary]:font-semibold [&_summary]:px-0 [&_summary]:py-2">
      <summary>{A.uiTx('gtWrong', { n: W.length })}</summary>
      <ol>
        {W.map((x) => (
          <li key={x.i} value={x.i + 1}>
            <p>{x.q.q}</p>
            <p className="muted">
              {A.uiTx('gtPicked') + ' '}
              <s>{x.q.o[x.a]}</s>
            </p>
            <p>
              {A.uiTx('gtRight') + ' '}
              <b>{x.q.o[x.q.a]}</b>
            </p>
          </li>
        ))}
      </ol>
    </details>
  );
}

/* Bạn muốn thêm gì không (anh 23/12/2026): cùng thành phần, tên, dòng lợi ích và giá với popup Gia hạn, tab Mentor (A.showShop). Tích vào mới tính tiền, bỏ tích được;
   các gói Mentor chỉ chọn một. Đổi thanh Theo buổi / Theo tháng chỉ là xem, không tự đổi gói: gói đang chọn ở thẻ bên kia thì ghi ngay trên thanh.
   Thứ tự cố định theo admin (GOAL.addons) */
export type ViecThem = { lop?(co: boolean, nut: Element): void; che(mode: string, nut: Element): void; tich(id: string, co: boolean, nut: Element): void; keo(a: { id: string; grp: string; mode: string }, n: number): void };
export const coMucThem = (R: KetQua) => R.addons.some((a) => !a.soon) || !!R.lop;
export function MucThemNua({ S: tl, R, viec }: { S: S; R: KetQua; viec: ViecThem }) {
  const thuTu = (G().addons || []).map((x) => x.id),
    AD = R.addons.filter((a) => !a.soon).sort((x, y) => thuTu.indexOf(x.id) - thuTu.indexOf(y.id));
  if (!AD.length && !R.lop) return null;
  const TX = G().text || {},
    LP = viec.lop ? R.lop : null; /* lớp Cấp tốc có giáo viên của chặng này: học theo lịch lớp, thay cho tự học trên app */
  const MT = AD.filter((a) => a.mode),
    dangOn = MT.find((a) => a.on),
    cach = A.mentorModes().filter((m) => MT.some((a) => a.mode === m[0])) /* app còn dưới một tháng: không có Mentor theo tháng */,
    md = cach.some((m) => m[0] === tl.mmode) ? tl.mmode : dangOn ? dangOn.mode : (cach[0] || [''])[0],
    chon = (G().text || {}).addOn || 'đang chọn',
    dang = AD.find((a) => a.mode === md);
  return (
    <>
      {cach.length > 1 ? (
        <div className="sh-seg gl-add-seg mx-0 mt-0 mb-2.5" role="radiogroup" aria-label={A.uiTx('mtHow')}>
          {cach.map((m) => (
            <button key={m[0]} type="button" role="radio" data-gmode={m[0]} aria-checked={m[0] === md} onClick={(e) => viec.che(m[0], e.currentTarget)}>
              {dangOn && dangOn.mode === m[0] && m[0] !== md ? (
                <i role="img" title={chon} aria-label={chon}>
                  <Icon ve="check" s={14} />
                </i>
              ) : null}
              {m[1]}
            </button>
          ))}
        </div>
      ) : null}
      <div className="sh-list gl-adds" data-ga={(dang && dang.id) || ''}>
        {AD.filter((a) => !a.mode || a.mode === md).map((a) => {
          /* Mua cùng gói app: Mentor theo tháng bằng đúng số tháng của gói app nên không có thanh chọn; đã đủ hạn app thì chọn tới hết hạn */
          const kem = a.mode === 'month' && R.plan && R.plan.months ? A.mentorKem(R.exam, R.plan.months) : undefined,
            m = kem || (a.mid ? A.mentorPk(a.mid) : null),
            T = m && !kem ? A.mentorThanh(a.mode, a.mode === 'month' ? R.mentorMax : 0) : null;
          return [
            <label key={a.id} className={'sh-opt gl-add max-560:flex-wrap' + (a.on ? ' on' : '')}>
              <input type="checkbox" data-gadd={a.id} checked={a.on} onChange={(e) => viec.tich(a.id, e.currentTarget.checked, e.currentTarget)} />
              <span className="sh-tx">
                <b>
                  {m ? m.name : a.name}
                  <Html h={A.tamMark(m)} />
                </b>
                <small>{m ? m.sub + (kem && kem.doi ? ' ' + A.uiTx('mtKemDoi', { thang: kem.doi }) : '') : a.desc}</small>
              </span>
              <span className="sh-price">
                {kem && kem.was ? <s className="co-was">{A.money(kem.was)}</s> : null}
                {a.consult && !a.up ? 'Được tư vấn' : A.money(a.price)}
                {a.up ? <small>{'lên ' + A.planName((A.APP_PLANS || []).find((p) => p.id === a.up), R.exam)}</small> : null}
              </span>
            </label>,
            T ? (
              <div key={a.id + ':n'} className="sh-mo px-3.5 pt-0.5 pb-2.5">
                <ThanhKeo q="gmq" moc={T.moc} nay={Math.min(a.qty, T.moc.length)} chu={T.chu} nhan={T.nhan} vach={T.vach} tha={(v) => viec.keo(a, v)} />
              </div>
            ) : null,
          ];
        })}
        {LP ? (
          <label className={'sh-opt gl-add max-560:flex-wrap' + (R.pace === 'lop' ? ' on' : '')}>
            <input type="checkbox" data-glop="" checked={R.pace === 'lop'} onChange={(e) => viec.lop!(e.currentTarget.checked, e.currentTarget)} />
            <span className="sh-tx">
              <b>{TX.lopT}</b>
              <small>
                {[dien(TX.lopS, { buoi: LP.sessions, tuan: A.lauTx(LP.weeks), phut: LP.selfMin }), ((G().paceNeed || {})[LP.cid] && dien(TX.paceNeedLine, { dauvao: G().paceNeed![LP.cid] }) + '.') || '']
                  .filter(Boolean)
                  .join(' ')}
              </small>
            </span>
            <span className="sh-price">{LP.fee ? A.money(LP.fee) : 'Được tư vấn'}</span>
          </label>
        ) : null}
      </div>
    </>
  );
}
