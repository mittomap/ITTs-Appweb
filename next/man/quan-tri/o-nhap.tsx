import { Fragment } from 'react';
import { Html } from '../nen/html';
import { crumbHtml, descHtml, varChips } from './chung';
import { nav } from './khung';
import { search } from './trang';
import { form } from './form';
import { A, Chon, chuoi, css, Muc, noi, O, OVan, Qt, rong, Song } from './nen';

/* Trang sửa dữ liệu: ô nhập theo kiểu giá trị, bảng, nhóm ô, trang của một khóa dữ liệu */
const icon = A.icon;

export function accPrev(c?: any) {
  const S = A.accentSet(c);
  return (
    <div className="flex flex-wrap items-center gap-2 mt-2 [&_small]:[flex-basis:100%] [&_small]:text-mute [&_small]:text-12" data-accprev="">
      <span className="text-white font-bold text-13 px-3.5 py-1.5 rounded-10" style={css(chuoi`background:${S.ac};box-shadow:0 3px 0 ${S.acD}`)}>
        Học tiếp
      </span>
      <span className="font-bold text-13 px-3 py-1.25 rounded-full" style={css(chuoi`background:${S.acT};color:${S.acI}`)}>
        Đang chọn
      </span>
      <small>{chuoi`Tương phản ${S.ratio}:1 (đạt AA)${S.adjusted ? chuoi`. Màu gốc quá nhạt, app dùng ${S.ac}` : ''}`}</small>
    </div>
  );
}

export function ebHint(key?: any, k?: any, n?: any) {
  const base = k === 'priceFull' ? (A.bundlePlans().find((p?: any) => !p.mentorMonths) || {}).price : (A.coursePlans()[0] || {}).price;
  const bad = n != null && (n === 0 || (base && n < base * 0.1)),
    t =
      n == null
        ? ''
        : n === 0
          ? '0đ = MIỄN PHÍ cho học viên mua trong giờ này'
          : A.money(n) + (bad ? ', thấp hơn 10% giá thường ' + A.money(base) + ', kiểm tra lại' : base ? ' (giá thường ' + A.money(base) + ')' : '');
  return (
    <small className={chuoi`qtr-hint${bad ? ' qtr-bad' : ''}`} data-money="">
      {t}
    </small>
  );
}

export function input(key?: any, path?: any, v?: any, k?: any, label?: any, ten?: string) {
  const al = ten || String(label || k || 'Giá trị'),
    d: any = { 'data-p': Qt.fid(key, path), 'aria-label': al };
  if (typeof v === 'boolean')
    return (
      <label className="qtr-sw">
        <O type="checkbox" {...d} checked={!!v} />
        <i />
        <span>{label || ''}</span>
      </label>
    );
  if (Qt.OPTNUM[key + '.' + k] && (v === '' || v == null || typeof v === 'number' || typeof v === 'string')) {
    const n = A.ebNum(v);
    return (
      <>
        <O className="qtr-in num" type="text" inputMode="numeric" {...d} value={n == null ? '' : n} placeholder={Qt.OPTNUM[key + '.' + k]} />
        <Song ve={() => ebHint(key, k, A.ebNum(Qt.get(key, path)))} />
      </>
    );
  }
  if (typeof v === 'number') {
    const help = /price|PRICE|Giá/.test(String(k) + (label || '')) ? (
      <small className="qtr-hint" data-money="">
        <Song ve={() => A.money(+Qt.get(key, path) || 0)} />
      </small>
    ) : k === 'rate' || (/OFF|DISCOUNT/.test(key) && !path.length) ? (
      <small className="qtr-hint" data-pct="">
        <Song ve={() => Math.round(Qt.get(key, path) * 100) + '%'} />
      </small>
    ) : null;
    return (
      <>
        <O className="qtr-in num" type="number" step="any" {...d} value={v} />
        {help}
      </>
    );
  }
  const s = v == null ? '' : String(v);
  if (k === 'accent' && A.accentSet && (!s || /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s)))
    return (
      <>
        <span className="qtr-color">
          <O type="color" {...{ ...d, 'aria-label': chuoi`${al} (chọn màu)` }} data-c="" value={A.accentSet(s).ac} />
          <O className="qtr-in" {...d} value={s} spellCheck={false} placeholder="Trống: dùng Màu chính" />
        </span>
        <Song ve={() => accPrev(Qt.get(key, path))} />
      </>
    );
  if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s))
    return (
      <span className="qtr-color">
        <O
          type="color"
          {...{ ...d, 'aria-label': chuoi`${al} (chọn màu)` }}
          data-c=""
          value={s.length === 4 ? '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3] : s}
        />
        <O className="qtr-in" {...d} value={s} spellCheck={false} />
      </span>
    );
  if (k === 'img' && key === 'MENTOR_ROOM')
    return (
      <div className="qtr-cover flex flex-col gap-2 w-full qtr-cv-sq" data-sq="1">
        <div className="qtr-cv-prev h-24 max-w-90 rounded-12 overflow-hidden border border-line bg-soft2 grid place-items-center text-mute text-13 [&_img]:w-full [&_img]:h-full [&_img]:object-cover">{s ? <img src={s} alt="Ảnh phòng hiện tại" /> : <span>Chưa có ảnh: hiện số phòng</span>}</div>
        <div className="qtr-cv-ctl flex gap-2 flex-wrap items-center">
          <O className="qtr-in" {...d} value={s.startsWith('data:') ? '' : s} placeholder="Dán link ảnh (https://…)" spellCheck={false} />
          <label className="qtr-btn ghost sm">
            Tải ảnh lên
            <O type="file" accept="image/*" data-cover="" hidden />
          </label>
          {s ? (
            <button type="button" className="qtr-btn ghost sm" data-a="cvclear">
              Bỏ ảnh
            </button>
          ) : null}
        </div>
        <small className="qtr-hint">Bạn nên dùng ảnh vuông, tốt nhất là ảnh chân dung đã tách nền. App tự thu ảnh còn 320×320.</small>
      </div>
    );
  if (['callSound', 'turnSound', 'lastSound'].includes(k) && key === 'MENTOR_ROOM')
    return (
      <div
        className="qtr-cover flex flex-col gap-2 w-full qtr-snd"
        data-src={s}
        data-def={chuoi`assets/mentor/${({ callSound: 'goi-thay', turnSound: 'toi-luot', lastSound: 'goi-cuoi' } as any)[k]}.mp3`}
      >
        <div className="qtr-cv-ctl flex gap-2 flex-wrap items-center">
          <O
            className="qtr-in"
            {...d}
            value={s.startsWith('data:') ? '' : s}
            placeholder={s.startsWith('data:') ? 'Đang dùng file đã tải lên' : 'Trống: dùng giọng mặc định'}
            spellCheck={false}
          />
          <label className="qtr-btn ghost sm">
            Tải file lên
            <O type="file" accept="audio/*" data-snd="" hidden />
          </label>
          <button type="button" className="qtr-btn ghost sm" data-a="sndtry">
            Nghe thử
          </button>
          {s ? (
            <button type="button" className="qtr-btn ghost sm" data-a="sndclear">
              Dùng giọng mặc định
            </button>
          ) : null}
        </div>
        <small className="qtr-hint">{chuoi`${({ callSound: 'Trang Mentor: phát một lần khi có học viên chờ mà Mentor chưa vào phòng hoặc đang giải lao.', turnSound: 'App học viên: phát một lần khi tới lượt học viên vào phòng.', lastSound: 'App học viên: phát một lần ở lần gọi cuối, khi học viên chưa bấm Vào phòng ở lần trước. Hết lần này, lượt chuyển cho người kế tiếp.' } as any)[k]} Các lần nhắc sau chỉ có tiếng chuông. Bạn nên dùng câu ngắn khoảng 3 đến 5 giây, file mp3 dưới 300 KB.`}</small>
      </div>
    );
  if (k === 'cover')
    return (
      <div className="qtr-cover flex flex-col gap-2 w-full">
        <div className="qtr-cv-prev h-24 max-w-90 rounded-12 overflow-hidden border border-line bg-soft2 grid place-items-center text-mute text-13 [&_img]:w-full [&_img]:h-full [&_img]:object-cover">{s ? <img src={s} alt="Ảnh bìa hiện tại" /> : <span>Đang dùng bìa mặc định theo màu khóa</span>}</div>
        <div className="qtr-cv-ctl flex gap-2 flex-wrap items-center">
          <O className="qtr-in" {...d} value={s.startsWith('data:') ? '' : s} placeholder="Dán link ảnh (https://…)" spellCheck={false} />
          <label className="qtr-btn ghost sm">
            Tải ảnh lên
            <O type="file" accept="image/*" data-cover="" hidden />
          </label>
          {s ? (
            <button type="button" className="qtr-btn ghost sm" data-a="cvclear">
              Dùng bìa mặc định
            </button>
          ) : null}
        </div>
        <small className="qtr-hint">Tỉ lệ khoảng 3:1, ví dụ 1200×400. Ảnh tải lên được thu nhỏ còn 900×300.</small>
      </div>
    );
  {
    const [EL, EN] = Qt.enumOf(key, k);
    if (EL && (EL.includes(s) || (Qt.TOURISH(key) && EN)))
      return (
        <Chon className="qtr-in" {...d}>
          {EL.includes(s) ? null : (
            <Muc value="" selected>
              Chọn…
            </Muc>
          )}
          {EL.map((o: any, iK: number) => (
            <Muc key={iK} value={o} selected={!!(o === s)}>
              {k === 'skill' ? chuoi`${Qt.SKILL[o] + ' (' + o})` : EN && EN[o] ? EN[o] : o}
            </Muc>
          ))}
        </Chon>
      );
  }
  if (k === 'kind' && Qt.KIND[s]) return <span className="inline-flex h-10 items-center px-3 py-0 rounded-10 bg-soft2 font-semibold text-ink2">{Qt.KIND[s]}</span>;
  if (/^\d{4}-\d{2}-\d{2}[ T]\d{1,2}:\d{2}$/.test(s) || (!s && /giờ Việt Nam|năm-tháng-ngày giờ/.test(label || '')))
    return <O type="datetime-local" className="qtr-in qtr-dt" {...d} value={s.replace(' ', 'T').replace(/T(\d):/, 'T0$1:')} />;
  if (/^\d{4}-\d{2}-\d{2}$/.test(s) || (!s && (/năm-tháng-ngày/.test(label || '') || Qt.DATEK.includes(key + '.' + path.join('.')))))
    return <O type="date" className="qtr-in qtr-dt" {...d} value={s} />;
  if (s.length > 70 || s.includes('\n') || Qt.LONG.includes(k))
    return <OVan className="qtr-in qtr-ta" rows={Math.min(12, Math.max(2, Math.ceil(s.length / 90) + (s.split('\n').length - 1)))} {...d} value={s} />;
  return <O className={chuoi`qtr-in${k === 'id' ? ' mono' : ''}`} {...d} value={s} spellCheck={k === 'id' ? false : undefined} />;
}

export function pvNote(t?: any) {
  return (
    <p className="qtr-help flex gap-2 items-start px-3 py-2.5 rounded-12 bg-[#FFF7E6] mx-0 my-2 [&_svg]:flex-none [&_svg]:mt-0.5">
      <Html h={icon.bell(16)} /> <span>{t}</span>
    </p>
  );
}

export function campPv(c?: any, i?: any) {
  const G = Qt.W.GOAL || {},
    C0 = A.CAMPS,
    mx = A.goalMonthMax(G),
    out: any = [],
    hn = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10),
    okD = Qt.laNgay(c.from) && Qt.laNgay(c.to) && c.from.trim() <= c.to.trim();
  if (!okD)
    out.push(
      <Fragment key={out.length}>
        {pvNote(
          'Ngày bắt đầu hoặc kết thúc chưa đúng nên chiến dịch này không chạy. Bạn viết theo dạng năm-tháng-ngày, ví dụ 2027-01-01, ngày kết thúc không sớm hơn ngày bắt đầu.',
        )}
      </Fragment>,
    );
  const mk = A.campMarks(c);
  if (!mk.length) out.push(<Fragment key={out.length}>{pvNote('Chưa có mốc số tháng nào.')}</Fragment>);
  if (mk.some((m?: any) => m > mx))
    out.push(<Fragment key={out.length}>{pvNote(`Khách chỉ chọn được tới ${mx} tháng nên mốc dài hơn không dùng tới.`)}</Fragment>);
  if (+c.pct > 90) out.push(<Fragment key={out.length}>{pvNote('App chỉ giảm tới 90%.')}</Fragment>);
  const EX = A.examList().filter(
    (e?: any) =>
      (G.mPrice || {})[e] &&
      (!String(c.exams || '').trim() ||
        String(c.exams)
          .toUpperCase()
          .split(/[\s,;]+/)
          .includes(e.toUpperCase())),
  );
  let tb: any = '';
  if (!EX.length) out.push(<Fragment key={out.length}>{pvNote('Không có kỳ thi nào khớp ô kỳ thi.')}</Fragment>);
  try {
    A.CAMPS = [Object.assign({}, c, { on: true, from: '2000-01-01', to: '2099-12-31' })];
    const R = Array.from({ length: mx }, (_?: any, k?: any) => k + 1),
      q = (n?: any, e?: any) => A.goalMonthPrice(G, n, e),
      kho = EX.map((e?: any) => [e, mk.filter((m?: any) => m <= mx && !q(m, e).camp)]).filter((x?: any) => x[1].length && +c.pct > 0);
    if (!(+c.pct > 0)) out.push(<Fragment key={out.length}>{pvNote('Ô giảm % còn trống nên chưa có ưu đãi.')}</Fragment>);
    kho.forEach((x?: any) => out.push(pvNote(`${x[0]}: mốc ${x[1].join(', ')} tháng tính ra không thấp hơn giá thường nên app giữ giá thường.`)));
    const nang = EX.filter((e?: any) => mk.some((m?: any) => m <= mx && q(m, e).camp && q(m, e).price < q(m, e).was * 0.5));
    if (nang.length)
      out.push(
        <Fragment key={out.length}>
          {pvNote(`${nang.join(', ')}: có mốc giảm quá 50% so với giá đang bán. Quy định khuyến mại giới hạn ở 50%, bạn kiểm lại trước khi bật.`)}
        </Fragment>,
      );
    if (EX.length)
      tb = (
        <div className="qtr-tbl-wrap">
          <table className="qtr-tbl">
            <thead>
              <tr>
                <th>Số tháng</th>
                {EX.map((e: any, iK: number) => (
                  <th key={iK}>{e}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {R.map((n: any, iK: number) => (
                <tr key={iK}>
                  <td>{chuoi`${n} tháng`}</td>
                  {EX.map((e: any, iK: number) => {
                    const p = q(n, e);
                    return (
                      <td key={iK}>
                        {p.camp ? (
                          <>
                            <s className="qtr-mute">{A.money(p.was)}</s> <b>{A.money(p.price)}</b> <span className="tag er-t-red">Ưu đãi</span>
                          </>
                        ) : (
                          A.money(p.price)
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  } finally {
    A.CAMPS = C0;
  }
  const st = !okD
    ? ''
    : c.on === false
      ? 'Đang tắt'
      : hn < c.from.trim()
        ? 'Sẽ tự chạy từ ' + Qt.ngay(c.from)
        : hn > c.to.trim()
          ? 'Đã hết hạn'
          : 'Đang trong thời gian chạy';
  return (
    <div className="qtr-camp [&_h4]:mx-0 [&_h4]:mt-0 [&_h4]:mb-1 [&_h4]:text-15">
      <h4>
        {c.name || 'Chiến dịch ' + (i + 1)}
        {st ? (
          <>
            {' '}
            <span className={chuoi`tag ${st[0] === 'Đ' && /chạy/.test(st) ? 'er-t-grn' : 't-gray'}`}>{st}</span>
          </>
        ) : null}
      </h4>
      {okD ? <p className="qtr-mute">{chuoi`Từ 0:00 ngày ${Qt.ngay(c.from)} tới hết ngày ${Qt.ngay(c.to)}, giờ Việt Nam.`}</p> : null}
      {out}
      {tb}
    </div>
  );
}

export const FPREVIEW: any = {
  CAMPS: () => {
    const L = (Qt.W.CAMPS || []).filter(Boolean);
    return L.length ? (
      L.map((x: any, iK: number) => <Fragment key={iK}>{campPv(x, iK)}</Fragment>)
    ) : (
      <p className="qtr-mute">Chưa có chiến dịch nào. Bấm Thêm chiến dịch để bắt đầu.</p>
    );
  },
  MENTOR_UNITS: () => {
    const U0 = Qt.W.MENTOR_UNITS || {},
      K = [
        ['day', 'buổi'],
        ['week', 'tuần'],
        ['month', 'tháng'],
      ].filter((k?: any) => U0[k[0]] && U0[k[0]].on !== false && +U0[k[0]].price > 0);
    return K.length ? (
      <div className="qtr-stats">
        {K.map(([k, t]: any, iK: number) => {
          const X = U0[k],
            mx = A.unitMax(X),
            N = [...new Set([1, 2, 3, 5, mx])].filter((n?: any) => n <= mx);
          return (
            <div key={iK} className="qtr-stat">
              <small>{chuoi`Theo ${t}${X.tam ? ', giá tạm' : ''}`}</small>
              {noi(
                N.map((n: any, iK: number) => (
                  <span key={iK}>
                    {chuoi`${n} ${t}: `}
                    <b>{A.money(A.unitPrice(X, n))}</b>
                  </span>
                )),
                <br />,
              )}
            </div>
          );
        })}
      </div>
    ) : (
      <p className="qtr-mute">Chưa bật cách mua nào nên học viên không thấy Mentor để mua.</p>
    );
  },
  EARLY: () => {
    if (!A.earlyBanner || !A.earlyStart) return null;
    const E0 = A.EARLY,
      P0 = A.priceAt,
      t0 = A.earlyStart((Qt.W.EARLY || {}).start);
    try {
      A.EARLY = Object.assign({}, Qt.W.EARLY, { on: true });
      A.priceAt = isNaN(t0) ? Date.now() : t0 + 1000;
      if (isNaN(t0)) A.EARLY.start = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16).replace('T', ' ');
      const h = A.earlyBanner(),
        W0 = Qt.W.EARLY || {},
        pr = A.ebNum(W0.price),
        pf = A.ebNum(W0.priceFull),
        zero: any = [
          [pr, 'Khóa lẻ'],
          [pf, 'Trọn bộ'],
        ]
          .filter((x?: any) => x[0] === 0)
          .map((x?: any) => x[1]);
      const note = (t?: any) => (
        <div className="exp-note bad" role="alert">
          <span className="exp-ic" aria-hidden="true">
            <Html h={icon.bell(20)} />
          </span>
          <p>{t}</p>
        </div>
      );
      const warn = zero.length
        ? note(`Đang để giá ${zero.join(' và ')} là 0đ nên học viên sẽ nhận khóa miễn phí trong khung giờ này. Nếu không muốn giảm, bạn bấm Giữ giá thường.`)
        : null;
      if (A.monthsOn()) {
        if (!(+W0.moPct > 0))
          return (
            <>
              {W0.on ? note('Early bird đang bật nhưng ô Giảm % còn trống nên gói tháng chưa có ưu đãi và dải Early bird chưa hiện.') : null}
              <p className="qtr-mute">Điền giờ bắt đầu, số giờ và ô Giảm % để xem trước.</p>
            </>
          );
        return h ? h.replace(/data-admat="[^"]*"/g, '') : <p className="qtr-mute">Điền giờ bắt đầu và số giờ để xem trước.</p>;
      }
      if (pr == null && pf == null)
        return (
          <>
            {W0.on ? note('Đang bật nhưng chưa điền giá nào: không có ưu đãi, dải Early bird không hiện.') : null}
            <p className="qtr-mute">Điền giờ bắt đầu, số giờ và ít nhất một ô giá để xem trước.</p>
          </>
        );
      return h ? (
        <>
          {warn}
          {h.replace(/data-admat="[^"]*"/g, '')}
        </>
      ) : (
        <p className="qtr-mute">Điền giờ bắt đầu và số giờ để xem trước.</p>
      );
    } finally {
      A.EARLY = E0;
      A.priceAt = P0;
    }
  },
};

export function codePick(key?: any, path?: any, v?: any) {
  const f = Qt.CODES[key + '.' + path.join('.')];
  if (!f) return null;
  const on = String(v || '')
    .split(',')
    .map((x?: any) => x.trim())
    .filter(Boolean);
  return (
    <div className="qtr-chips qtr-vars">
      {f().map(([c, n]: any, iK: number) => (
        <button key={iK} type="button" className="qtr-chip sm qtr-var" data-a="togcode" data-c={c} aria-pressed={on.includes(c)}>
          {n}
        </button>
      ))}
    </div>
  );
}

export function quick(key?: any, path?: any, v?: any) {
  const Q = Qt.QUICK[key + '.' + path.join('.')];
  return Q ? (
    <div className="qtr-chips qtr-vars">
      {Q.map(([n, t]: any, iK: number) => (
        <button key={iK} type="button" className="qtr-chip sm qtr-var" data-a="setnum" data-n={n} aria-pressed={String(v == null ? '' : v) === String(n)}>
          {t}
        </button>
      ))}
    </div>
  ) : null;
}

export function field(key?: any, path?: any, k?: any, v?: any, label?: any) {
  const L = typeof v === 'boolean' ? { name: label, hint: '', vars: [] } : Qt.splitLabel(label);
  return (
    <div
      className={chuoi`qtr-f${typeof v === 'boolean' ? ' sw' : ''}${typeof v === 'string' && ((Qt.WIDE.includes(k) && v.length > 36) || L.vars.length || Qt.CODES[key + '.' + path.join('.')]) ? ' wide' : ''}`}
    >
      <label>{typeof v === 'boolean' ? '' : L.name}</label>
      {input(key, path, v, k, label)}
      {quick(key, path, v)}
      {codePick(key, path, v)}
      {L.hint ? <small className="qtr-hint">{L.hint}</small> : null}
      {varChips(L.vars)}
      {k === 'id' ? (
        <small className="qtr-hint">
          {/^GUIDEBOOK/.test(key)
            ? 'App dùng mã này cho link và tên ảnh chụp nên bạn không nên đổi.'
            : 'App dùng mã này để lưu tiến độ của học viên nên bạn không nên đổi.'}
        </small>
      ) : null}
    </div>
  );
}

/* Bảng giá: mỗi dòng một số tháng (buổi), mỗi cột một kỳ thi; ô 0 nghĩa là theo ghi chú của bảng. cot: [đường dẫn tới mảng giá, tên cột] */
export function bangGia(key: string, cot: [any[], string][], dv: string) {
  const n = Math.max(0, ...cot.map(([p]) => (Qt.get(key, p) || []).length));
  return (
    <div className="qtr-scroll qtr-gia" tabIndex={0} role="region" aria-label="Bảng giá, cuộn ngang để xem thêm">
      <table className="qtr-tbl">
        <thead>
          <tr>
            <th>{chuoi`Số ${dv}`}</th>
            {cot.map(([p, t]) => (
              <th key={p.join('.')}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: n }, (_, i) => (
            <tr key={i}>
              <td>{chuoi`${i + 1} ${dv}`}</td>
              {cot.map(([p, t]) => (
                <td key={p.join('.')}>
                  {i < (Qt.get(key, p) || []).length ? input(key, p.concat(i), +Qt.get(key, p)[i] || 0, 'price', '', chuoi`${t}, ${i + 1} ${dv}`) : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function scalarList(key?: any, path?: any, arr?: any, label?: any) {
  const ap = JSON.stringify(path),
    ty = typeof (arr[0] == null ? '' : arr[0]);
  return (
    <div className="qtr-list flex flex-col gap-2 items-stretch" data-key={key} data-path={ap}>
      {arr.map((v: any, i: any) => (
        <div key={i} className="qtr-li flex items-start gap-2 [&[hidden]]:hidden max-640:flex-wrap [&>textarea]:flex-1">
          <span className="qtr-n">{i + 1}</span>
          {input(key, path.concat(i), v, '', label)}
          <span className="qtr-acts flex gap-0 flex-none pt-1">{rowActs(i, arr.length)}</span>
        </div>
      ))}
      <button className="qtr-btn ghost sm" data-a="add" data-t={ty}>
        <Html h={Qt.IC.plus} />
        {' Thêm dòng'}
      </button>
    </div>
  );
}

export function rowActs(i?: any, n?: any) {
  return (
    <>
      <button className="qtr-ib" data-a="up" data-i={i} disabled={!i} aria-label="Lên">
        <Html h={Qt.IC.up} />
      </button>
      <button className="qtr-ib" data-a="down" data-i={i} disabled={!(i < n - 1)} aria-label="Xuống">
        <Html h={Qt.IC.down} />
      </button>
      <button className="qtr-ib" data-a="dup" data-i={i} aria-label="Nhân bản">
        <Html h={Qt.IC.copy} />
      </button>
      <button className="qtr-ib danger" data-a="del" data-i={i} aria-label="Xóa">
        <Html h={Qt.IC.trash} />
      </button>
    </>
  );
}

export function answers(key?: any, path?: any, opts?: any, aPath?: any, a?: any) {
  return (
    <div className="qtr-f wide">
      <label>
        {'Phương án '}
        <small>· chọn ô tròn ở phương án đúng</small>
      </label>
      <div className="qtr-list flex flex-col gap-2 items-stretch qtr-opts" data-key={key} data-path={JSON.stringify(path)}>
        {opts.map((o: any, i: any) => (
          <div key={i} className="qtr-li flex items-start gap-2 [&[hidden]]:hidden max-640:flex-wrap [&>textarea]:flex-1">
            <label className="qtr-rad flex items-center gap-1 pt-1.5 cursor-pointer flex-none [&_input]:w-4.5 [&_input]:h-4.5 [&_input]:[accent-color:var(--grn)]" title="Đáp án đúng">
              <O type="radio" name={chuoi`r${JSON.stringify(aPath)}`} data-ans={Qt.fid(key, aPath)} value={i} checked={!!(a === i)} />
              <span>{'ABCDEFGH'[i]}</span>
            </label>
            {input(key, path.concat(i), o, '', '')}
            <span className="qtr-acts flex gap-0 flex-none pt-1">{rowActs(i, opts.length)}</span>
          </div>
        ))}
        <button className="qtr-btn ghost sm" data-a="add" data-t="string">
          <Html h={Qt.IC.plus} />
          {' Thêm phương án'}
        </button>
      </div>
    </div>
  );
}

export function table(key?: any, path?: any, arr?: any, opt: any = {}) {
  const lab = arr.length && Array.isArray(arr[0]) ? Qt.tupleLabels(key, path.concat(0)) : null;
  const inlineTuple = arr.length && Array.isArray(arr[0]) && arr.every((r?: any) => Array.isArray(r) && r.every(Qt.isScalar)) && arr[0].length <= 4;
  const sec = !path.length ? Qt.SEC[key] : null;
  let cols: any = opt.cols || (sec && sec.cols);
  const objs = arr.length && !Array.isArray(arr[0]) && typeof arr[0] === 'object';
  if (!cols && objs)
    cols = Object.keys(arr[0])
      .filter((k?: any) => Qt.isScalar(arr[0][k]))
      .slice(0, 4);
  if (cols && objs && /^(id|key|code|k)$/.test(cols[0])) {
    const nm = cols.find((c?: any) => /^(name|title|short)$/.test(c));
    if (nm)
      cols = [nm].concat(
        cols.filter((c?: any) => c !== nm && c !== cols[0]),
        cols[0],
      );
  }
  const ap = JSON.stringify(path),
    fq = (Qt.filt[Qt.fid(key, path)] || '').toLowerCase();
  const rows = arr.map((r?: any, i?: any) => [r, i]).filter(([r]: any) => !fq || JSON.stringify(r).toLowerCase().includes(fq)),
    P = A.pager(Qt.fid(key, path), rows, { admin: true, key: fq });
  const discs = sec && sec.disc ? [...new Set(arr.map((r?: any) => r[sec.disc]))] : objs && arr[0].kind ? [...new Set(arr.map((r?: any) => r.kind))] : null;
  const head = inlineTuple
    ? (lab || arr[0].map((x?: any, i?: any) => 'Cột ' + (i + 1))).slice(0, arr[0].length)
    : objs
      ? cols.map((c?: any) => Qt.fieldLabel(key, path.concat(0), c))
      : [lab ? lab[0] : 'Nội dung'];
  const addBtn =
    discs && discs.length > 1 ? (
      <div className="qtr-add flex items-center gap-1.5 flex-wrap">
        <span>Thêm:</span>
        {discs.map((d: any, iK: number) => (
          <button key={iK} className="qtr-btn ghost sm" data-a="add" data-from={d == null ? '' : d}>
            <Html h={Qt.IC.plus} /> {(sec && sec.disc === 'skill' ? Qt.SKILL[d] : Qt.KIND[d]) || d}
          </button>
        ))}
      </div>
    ) : (
      <button className="qtr-btn ghost sm" data-a="add">
        <Html h={Qt.IC.plus} />
        {chuoi` Thêm ${opt.one || (sec && sec.one) || 'mục'}`}
      </button>
    );
  const searchBox =
    arr.length > 8 ? (
      <label className="qtr-tsearch">
        <Html h={Qt.IC.search} />
        <O data-filt={Qt.fid(key, path)} placeholder={chuoi`Lọc ${arr.length} mục…`} value={Qt.filt[Qt.fid(key, path)] || ''} />
      </label>
    ) : null;
  const cell = (r?: any, c?: any) => {
    const v = r[c];
    if (c === 'skill') return Qt.SKILL[v] || v;
    if (c === 'kind') return Qt.KIND[v] || v;
    if ((Qt.TOURISH(key) || key === 'CHEP') && Qt.enumOf(key, c)[1]) return Qt.enumOf(key, c)[1][v] || v;
    if (typeof v === 'boolean') return v ? <Html h={Qt.SVG('<path d="M5 12l5 5L20 7"/>', 16)} /> : <>–</>;
    if (typeof v === 'number' && /price/i.test(c))
      return (
        A.money(v) +
        (key === 'APP_PLANS' && r.priceBy
          ? Object.keys(r.priceBy)
              .filter((e?: any) => r.priceBy[e] !== '' && r.priceBy[e] != null)
              .map((e?: any) => ' · ' + e + ' ' + A.money(+r.priceBy[e]))
              .join('')
          : '')
      );
    if (c === 'a' && typeof v === 'number') return 'ABCDEFGH'[v] || v;
    return v == null ? null : String(v).slice(0, 80);
  };
  return (
    <div className="qtr-tbl-wrap" data-key={key} data-path={ap} data-pgl={Qt.fid(key, path)}>
      <div className="qtr-tbar" data-tour-at={path.length ? undefined : 'ed-add'}>
        {searchBox}
        <span className="text-13 text-faint mr-auto">{chuoi`${rows.length}${fq ? chuoi`/${arr.length}` : ''} mục`}</span>
        {addBtn}
      </div>
      <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
        <table className="qtr-tbl">
          <thead>
            <tr>
              <th className="n">#</th>
              {head.map((h: any, iK: number) => (
                <th key={iK}>{h}</th>
              ))}
              <th className="act">
                <span className="vh">Thao tác</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rong(
              P.rows.map(([r, i]: any, ri: any) => {
                const link = Qt.enc(key, path.concat(i));
                const cells = inlineTuple ? (
                  r.map((v: any, j: any) => <td key={j}>{input(key, path.concat(i, j), v, '', head[j])}</td>)
                ) : objs ? (
                  cols.map((c: any, j: any) => (
                    <td key={j}>
                      {j === 0 ? <a href={link}>{cell(r, c) || <i className="qtr-mute">(trống)</i>}</a> : typeof r[c] === 'boolean' ? cell(r, c) : cell(r, c)}
                    </td>
                  ))
                ) : (
                  <td>
                    <a href={link}>{Qt.titleOf(r, i)}</a>
                  </td>
                );
                return (
                  <tr key={ri} data-tour-at={!ri && !path.length ? 'ed-row' : undefined}>
                    <td className="n">{i + 1}</td>
                    {cells}
                    <td className="act">
                      {inlineTuple ? null : (
                        <a className="qtr-ib" href={link} aria-label="Sửa">
                          <Html h={Qt.IC.edit} />
                        </a>
                      )}
                      {rowActs(i, arr.length)}
                    </td>
                  </tr>
                );
              }),
            ) || (
              <tr>
                <td colSpan={head.length + 2} className="qtr-empty">
                  {fq ? 'Không có mục nào khớp chữ lọc.' : 'Chưa có mục nào.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Html h={P.html} />
    </div>
  );
}

export function mapView(key?: any, path?: any, obj?: any) {
  /* dot: số máy dùng để bản lưu cũ không tự mở lại kỳ thi đang ẩn, không phải ô để nhập */
  const ks = Object.keys(obj).filter((k) => !(key === 'EXAMS' && k === 'dot')),
    vals = Object.values(obj),
    fixed = Qt.fixedKeys(key, path),
    ap = JSON.stringify(path);
  const scal = vals.every(Qt.isScalar),
    strList = vals.every((v?: any) => Array.isArray(v) && v.every((x?: any) => typeof x === 'string'));
  const addK = fixed ? null : (
    <div className="qtr-addkey flex gap-2 px-4 py-3 [border-top:1px_solid_var(--line)]">
      <O className="qtr-in" placeholder="Khóa mới" data-newkey="" aria-label="Khóa mới" />
      <button className="qtr-btn ghost sm" data-a="addkey">
        <Html h={Qt.IC.plus} />
        {' Thêm'}
      </button>
    </div>
  );
  if (scal)
    return (
      <div className="qtr-tbl-wrap" data-key={key} data-path={ap}>
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl">
            <thead>
              <tr>
                <th>Khóa</th>
                <th>Giá trị</th>
                <th className="act" />
              </tr>
            </thead>
            <tbody>
              {ks.map((k: any, iK: number) => (
                <tr key={iK}>
                  <td>
                    <b>{Qt.keyLabel(key, path, k)}</b>
                  </td>
                  <td>{input(key, path.concat(k), obj[k], k, k)}</td>
                  <td className="act">
                    {fixed ? null : (
                      <button className="qtr-ib danger" data-a="delkey" data-k={k} aria-label="Xóa">
                        <Html h={Qt.IC.trash} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {addK}
      </div>
    );
  if (strList && (Qt.match('BUDDIES.*.lines', Qt.pat(key, path)) || Qt.match('BUBBLES.*', Qt.pat(key, path))))
    return (
      <div className="qtr-groups flex flex-col">
        {ks.map((k: any, iK: number) => (
          <details key={iK} className="qtr-grp" open={!!(ks.length < 4)}>
            <summary>
              <b>{Qt.keyLabel(key, path, k)}</b>
              <span className="text-13 text-faint mr-auto">{chuoi`${obj[k].length} câu`}</span>
            </summary>
            {scalarList(key, path.concat(k), obj[k], '')}
          </details>
        ))}
      </div>
    );
  const cols =
    vals[0] && typeof vals[0] === 'object' && !Array.isArray(vals[0])
      ? Object.keys(vals[0])
          .filter((c?: any) => Qt.isScalar(vals[0][c]))
          .slice(0, 3)
      : [];
  const sec = !path.length ? Qt.SEC[key] : null;
  const C = (sec && sec.cols) || cols;
  return (
    <div className="qtr-tbl-wrap" data-key={key} data-path={ap}>
      <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
        <table className="qtr-tbl">
          <thead>
            <tr>
              <th>Mục</th>
              {C.map((c: any, iK: number) => (
                <th key={iK}>{key === 'EXAMS' && c === 'on' ? 'Hiện trên app, trang bán' : Qt.F[c] || c}</th>
              ))}
              {C.length ? null : <th>Tóm tắt</th>}
              <th className="act" />
            </tr>
          </thead>
          <tbody>
            {ks.map((k: any, iK: number) => {
              const v = obj[k],
                link = Qt.enc(key, path.concat(k));
              return (
                <tr key={iK}>
                  <td>
                    <a href={link}>
                      <b>{Qt.keyLabel(key, path, k)}</b>
                    </a>
                  </td>
                  {C.length ? (
                    C.map((c: any, iK: number) => (
                      <td key={iK}>
                        {typeof v[c] === 'boolean' ? (
                          input(
                            key,
                            path.concat(k, c),
                            v[c],
                            c,
                            '',
                            Qt.keyLabel(key, path, k) + ': ' + (key === 'EXAMS' ? 'đang hiện trên app và trang bán' : Qt.F[c] || c),
                          )
                        ) : /^#[0-9a-f]{6}$/i.test(v[c]) ? (
                          <span className="inline-block w-10 h-5.5 rounded-[7px] bg-[color:var(--c)] align-middle" style={css(chuoi`--c:${v[c]}`)} title={v[c]} />
                        ) : c === 'price' ? (
                          A.money(v[c])
                        ) : v[c] == null ? (
                          ''
                        ) : (
                          String(v[c]).slice(0, 80)
                        )}
                      </td>
                    ))
                  ) : (
                    <td className="qtr-mute">{Array.isArray(v) ? chuoi`${v.length} mục` : Qt.titleOf(v, 0)}</td>
                  )}
                  <td className="act">
                    <a className="qtr-ib" href={link} aria-label="Sửa">
                      <Html h={Qt.IC.edit} />
                    </a>
                    {fixed ? null : (
                      <button className="qtr-ib danger" data-a="delkey" data-k={k} aria-label="Xóa">
                        <Html h={Qt.IC.trash} />
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {addK}
    </div>
  );
}

export function node(key?: any, path?: any) {
  const v = Qt.get(key, path);
  if (v === undefined)
    return (
      <section className="qtr-card">
        <p>Không tìm thấy mục này. Có thể nó vừa bị xóa.</p>
        <a className="qtr-btn ghost" href={Qt.enc(key, [])}>
          Về danh sách
        </a>
      </section>
    );
  if (Qt.isScalar(v))
    return (
      <section className="qtr-card">
        <div className="qtr-grid one">
          {field(
            key,
            path,
            path.length ? path[path.length - 1] : key,
            v,
            path.length ? Qt.fieldLabel(key, path.slice(0, -1), path[path.length - 1]) : Qt.KEY_NAME[key] || key,
          )}
        </div>
        {Qt.KEY_HELP[key] ? <p className="qtr-help">{Qt.KEY_HELP[key]}</p> : null}
      </section>
    );
  /* Danh sách nhiều cột mà đang trống (vd Chiến dịch ưu đãi): vẫn ra bảng với nút Thêm, không ra ô chữ trơn */
  if (Array.isArray(v) && !v.length && !path.length && Qt.SEC[key] && Qt.SEC[key].cols) return <section className="qtr-card flush">{table(key, path, v)}</section>;
  if (Array.isArray(v) && (!v.length || v.every(Qt.isScalar))) return <section className="qtr-card">{scalarList(key, path, v, '')}</section>;
  if (Array.isArray(v) && !(path.length && typeof path[path.length - 1] === 'number' && Qt.tupleLabels(key, path)))
    return <section className="qtr-card flush">{table(key, path, v)}</section>;
  if (Qt.isMap(key, path)) return <section className="qtr-card flush">{mapView(key, path, v)}</section>;
  return form(key, path, v);
}

export function crumbs(key?: any, path?: any) {
  const sec = Qt.secOfKey(key),
    cx = Qt.ctxOf();
  let items: any,
    from: any = 0;
  if (cx) {
    items = [[Qt.SEC[cx.menu] ? Qt.SEC[cx.menu].g : cx.g, null]].concat(cx.chain);
    if (cx.tabs && cx.act >= 0) items.push([cx.tabs[cx.act][0], cx.tabs[cx.act][1]]);
    if (key === 'COURSE_INFO' || key === 'COURSES' || key === 'MODULES') from = 1;
    if (sec && sec.keys && !(cx.tabs && cx.tabs[cx.act] && cx.tabs[cx.act][2] === key)) items.push([Qt.KEY_NAME[key] || key, Qt.enc(key, [])]);
  } else {
    items = [
      [sec ? sec.g : '', null],
      [sec && sec.keys ? sec.name : Qt.KEY_NAME[key] || key, sec && sec.keys ? Qt.secHref(sec.id) : Qt.enc(key, [])],
    ];
    if (sec && sec.keys) items.push([Qt.KEY_NAME[key] || key, Qt.enc(key, [])]);
  }
  path.forEach((s?: any, i?: any) => {
    if (i >= from) items.push([Qt.crumbLabel(key, path, i), Qt.enc(key, path.slice(0, i + 1))]);
  });
  return crumbHtml(items);
}

export function editPage(key?: any, path?: any) {
  const sec = Qt.secOfKey(key),
    v = Qt.get(key, path),
    last = path[path.length - 1],
    par = path.length ? Qt.get(key, path.slice(0, -1)) : null;
  const isItem = typeof last === 'number' && Array.isArray(par);
  const title = path.length ? Qt.crumbLabel(key, path, path.length - 1) : Qt.KEY_NAME[key] || key;
  const st = Qt.draftKeys().includes(key) ? (
    <span className="qtr-tag amb">Bản nháp</span>
  ) : key in Qt.PUB ? (
    <span className="qtr-tag grn">Đã xuất bản</span>
  ) : (
    <span className="qtr-tag">Nội dung gốc</span>
  );
  const sib = isItem ? (
    <div className="flex items-center gap-2">
      {last > 0 ? (
        <a className="qtr-btn ghost sm" href={Qt.enc(key, path.slice(0, -1).concat(last - 1))}>
          ‹ Trước
        </a>
      ) : null}
      <span className="qtr-mute">{chuoi`${last + 1}/${par.length}`}</span>
      {last < par.length - 1 ? (
        <a className="qtr-btn ghost sm" href={Qt.enc(key, path.slice(0, -1).concat(last + 1))}>
          Sau ›
        </a>
      ) : null}
    </div>
  ) : null;
  const acts = isItem ? (
    <div className="qtr-acts2" data-key={key} data-path={JSON.stringify(path.slice(0, -1))}>
      <button className="qtr-btn ghost sm" data-a="dup" data-i={last} data-go="1">
        <Html h={Qt.IC.copy} />
        {' Nhân bản'}
      </button>
      <button className="qtr-btn ghost sm danger" data-a="del" data-i={last} data-go="1">
        <Html h={Qt.IC.trash} />
        {' Xóa'}
      </button>
    </div>
  ) : !path.length && !Qt.isScalar(v) && (key in Qt.DRAFT || key in Qt.PUB || !Qt.same(Qt.W[key], Qt.DEF[key])) ? (
    <div className="qtr-acts2">
      <button className="qtr-btn ghost sm" data-a="reset" data-k={key}>
        <Html h={Qt.IC.undo} />
        {' Về nội dung gốc'}
      </button>
    </div>
  ) : null;
  const PV = (window as any).ITTS_PREVIEW_URL || 'index.html';
  const tourPv =
    !path.length && key === 'TOUR' ? (
      <details className="qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer">
        <summary className="qtr-btn ghost sm">
          <Html h={Qt.IC.ext} />
          {' Xem thử tour ở trang…'}
        </summary>
        <div className="qtr-acts2">
          {Object.entries(A.TOUR_PAGES || {}).map(([pg, P]: any, iK: number) => (
            <a key={iK} className="qtr-btn ghost sm" target="_blank" rel="noopener" href={PV + '?tour=' + pg + P.go()}>
              {P.name.replace(/ \(.*\)/, '')}
            </a>
          ))}
        </div>
      </details>
    ) : !path.length && key === 'MENTOR_TOUR' ? (
      <details className="qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer">
        <summary className="qtr-btn ghost sm">
          <Html h={Qt.IC.ext} />
          {' Xem thử tour ở trang…'}
        </summary>
        <div className="qtr-acts2">
          {Object.entries(A.MENTOR_TOUR_PAGES || {}).map(([pg, P]: any, iK: number) => (
            <a key={iK} className="qtr-btn ghost sm" href={chuoi`mentor.html${P.go()}`} target="_blank" rel="noopener">
              {P.name.replace(/ \(.*\)/, '')}
            </a>
          ))}
        </div>
        <p className="qtr-mute">Cổng Mentor mở ở thẻ mới. Nếu máy này đã xem tour rồi, bạn bấm nút dấu hỏi trong cổng để chạy lại.</p>
      </details>
    ) : !path.length && key === 'ADMIN_TOUR' ? (
      <details className="qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer">
        <summary className="qtr-btn ghost sm">
          <Html h={Qt.IC.ext} />
          {' Xem thử tour ở trang…'}
        </summary>
        <div className="qtr-acts2">
          {Object.entries(A.ADMIN_TOUR_PAGES || {}).map(([pg, P]: any, iK: number) => (
            <button key={iK} type="button" className="qtr-btn ghost sm" data-a="admtour" data-pg={pg}>
              {P.name.replace(/ \(.*\)/, '')}
            </button>
          ))}
        </div>
      </details>
    ) : !path.length && key === 'HINTS' ? (
      <div className="qtr-acts2">
        <a
          className="qtr-btn ghost sm"
          target="_blank"
          rel="noopener"
          href={chuoi`${PV + '?hints=lai&tour=0#/khoa-hoc/' + (A.MAIN_COURSE || 'vstep-b1ft')}/buoi-1/phan-1`}
        >
          <Html h={Qt.IC.ext} />
          {' Xem thử mẹo'}
        </a>
      </div>
    ) : null;
  const stu = ({ VSTEP_SESSIONS: '#/soan/khoa-hoc', SYLLABUS: '#/soan/khoa-hoc', PRACTICE: '#/soan/luyen-tap', MOCKS: '#/soan/thi-thu' } as any)[key];
  const stuBar = stu ? (
    <a className="qtr-card qtr-link st-promo" href={stu}>
      <div>
        <h3>
          <Html h={Qt.IC.edit} />
          {' Mở trình soạn trực quan'}
        </h3>
        <p className="qtr-mute">Bạn thêm nội dung bằng nút +, kéo thả để đổi thứ tự và xem trước như học viên ngay bên cạnh.</p>
      </div>
      <Html h={Qt.IC.chev} />
    </a>
  ) : null;
  return (
    <>
      {Qt.dauThe ? null : crumbs(key, path)}
      {stuBar}
      <div className="qtr-ph">
        <div>
          <h1>
            {title} {!path.length ? <span data-tour-at="ed-status">{st}</span> : null}
          </h1>
          {!path.length && sec && !sec.keys && sec.desc ? descHtml(sec.desc) : null}
          {!path.length && Qt.KEY_HELP[key] ? <p className="qtr-mute">{Qt.KEY_HELP[key]}</p> : null}
          {tourPv}
        </div>
        {sib}
        {acts}
      </div>
      {key === 'APP_PLANS' && !path.length ? moPrice() : null}
      <div data-tour-at="ed-form">
        {key === 'APP_PLANS' && !path.length && moPrice() ? (
          <details className="qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer qtr-old">
            <summary>Các gói theo cách bán cũ (đang tắt)</summary>
            {node(key, path)}
          </details>
        ) : (
          node(key, path)
        )}
      </div>
      {key === 'CAMPS' ? (
        <section className="qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1">
          <h3>Xem trước giá</h3>
          <div className="qtr-fpv px-0 py-1" data-fpv="CAMPS">
            <Song ve={FPREVIEW.CAMPS} />
          </div>
        </section>
      ) : null}
    </>
  );
}

export function moPrice() {
  const G = Qt.W.GOAL || {},
    P = G.mPrice || {};
  if (G.mOn === false || !Object.keys(P).length) return null;
  const giaCu = (e: string) => A.goalMonthPrice(Qt.base('GOAL') || G, 1, e, null, 0).price;
  return (
    <section className="qtr-card">
      <div className="qtr-ch">
        <h2>{Qt.same([P, G.mTable, G.mCombo], [(Qt.base('GOAL') || {}).mPrice, (Qt.base('GOAL') || {}).mTable, (Qt.base('GOAL') || {}).mCombo]) ? 'Giá đang bán: theo tháng' : 'Giá theo tháng'}</h2>
        <a className="qtr-btn pri" href={Qt.enc('GOAL', [])}>
          Sửa giá theo tháng
        </a>
      </div>
      <div className="qtr-stats">
        {Object.keys(P).map((e: any, iK: number) => (
          <div key={iK} className="qtr-stat">
            <small>{chuoi`${e}, 1 tháng`}</small>
            <b>{A.money(A.goalMonthPrice(G, 1, e, null, 0).price)}</b>
            {A.goalPack(G, e)[0] !== e ? <small>{chuoi`Chung gói ${A.goalPack(G, e)[0]}`}</small> : null}
            {giaCu(e) !== A.goalMonthPrice(G, 1, e, null, 0).price ? <small>{chuoi`Bản nháp. Học viên đang thấy ${A.money(giaCu(e))}`}</small> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

export function multiPage(sec?: any) {
  const extra =
    sec.id === 'demo' ? (
      <section className="qtr-card">
        <div className="qtr-ch">
          <h2>Bật tài khoản mẫu</h2>
        </div>
        <div className="qtr-grid one">
          {field('RULES', ['demoAccount'], 'demoAccount', (Qt.W.RULES || {}).demoAccount, Qt.fieldLabel('RULES', [], 'demoAccount'))}
          {field('RULES', ['demoAll'], 'demoAll', (Qt.W.RULES || {}).demoAll, Qt.fieldLabel('RULES', [], 'demoAll'))}
          {field('RULES', ['demoNames'], 'demoNames', (Qt.W.RULES || {}).demoNames, Qt.fieldLabel('RULES', [], 'demoNames'))}
        </div>
      </section>
    ) : sec.id === 'pricing' ? (
      <section className="qtr-card flush">
        <div className="qtr-ch">
          <h2>Giá bán từng module</h2>
        </div>
        <p className="qtr-help">
          Đây là giá đang bán của từng module. Module nào để trống thì dùng giá mặc định bên dưới. Bạn bấm Sửa để đổi giá và số bài dùng thử.
        </p>
        <ul className="qtr-ul in">
          {Qt.modIds().map((mid: any, iK: number) => {
            const m = (Qt.W.MODULES || {})[mid] || {};
            return (
              <li key={iK}>
                <span>{Qt.modName(mid)}</span>
                <span className="qtr-mute">{m.price ? A.money(m.price) : 'Giá mặc định'}</span>
                <a className="qtr-btn ghost sm" href={Qt.enc('MODULES', [mid])}>
                  <Html h={Qt.IC.edit} />
                  {' Sửa'}
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    ) : null;
  return (
    <>
      {Qt.dauThe ? null : (
        <nav className="qtr-crumb">
          <span>{sec.g}</span>
          <Html h={Qt.IC.chev} />
          <span aria-current="page">{sec.name}</span>
        </nav>
      )}
      <div className="qtr-ph">
        <div>
          <h1>{sec.name}</h1>
          {descHtml(sec.desc)}
        </div>
      </div>
      {sec.id === 'uitext' ? (
        <>
          <label className="qtr-search qtr-loc">
            <Html h={Qt.IC.search} />
            <O type="search" id="qtr-loc" placeholder="Tìm chữ trong trang này" aria-label="Tìm chữ trong trang này" autoComplete="off" />
          </label>
          <p className="qtr-mute" id="qtr-loc-0" hidden>
            Không có chữ nào khớp. Bạn thử một từ ngắn hơn nhé.
          </p>
        </>
      ) : null}
      {extra}
      {sec.keys.map((k: any, iK: number) => {
        const v = Qt.W[k],
          sc = Qt.isScalar(v),
          flat = !sc && !Array.isArray(v) && !Qt.isMap(k, []) && Object.values(v).every(Qt.isScalar);
        if (k === 'MENTOR_UNITS')
          return (
            <Fragment key={iK}>
              {['day', 'week', 'month']
                .filter((u?: any) => v[u])
                .map((u: any, iK: number) => (
                  <section key={iK} className="qtr-card">
                    <div className="qtr-ch">
                      <h2>{chuoi`Mentor ${Qt.fieldLabel(k, [], u).toLowerCase()}`}</h2>
                      {Qt.draftKeys().includes(k) ? <span className="qtr-tag amb">Bản nháp</span> : null}
                    </div>
                    <div className="qtr-grid">
                      {Object.keys(v[u])
                        .filter((kk) => kk !== 'table' && !(['price', 'step', 'maxOff'].includes(kk) && (v[u].table || []).length >= (+v[u].max || 1)))
                        .map((kk: any, iK: number) => (
                          <Fragment key={iK}>{field(k, [u, kk], kk, v[u][kk], Qt.fieldLabel(k, [u], kk))}</Fragment>
                        ))}
                    </div>
                    {(v[u].table || []).length ? bangGia(k, [[[u, 'table'], 'Giá (đồng)']], u === 'day' ? 'buổi' : u === 'week' ? 'tuần' : 'tháng') : null}
                  </section>
                ))}
              <section className="qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1">
                <h3>Xem trước giá</h3>
                <div className="qtr-fpv px-0 py-1" data-fpv="MENTOR_UNITS">
                  <Song ve={FPREVIEW.MENTOR_UNITS} />
                </div>
              </section>
            </Fragment>
          );
        return (
          <section key={iK} className={chuoi`qtr-card${sc || flat ? '' : ' flush'}`}>
            <div className="qtr-ch">
              <h2>{Qt.KEY_NAME[k] || k}</h2>
              {Qt.draftKeys().includes(k) ? <span className="qtr-tag amb">Bản nháp</span> : null}
              {sc || flat ? null : (
                <a className="qtr-btn ghost sm" href={Qt.enc(k, [])}>
                  {'Mở riêng '}
                  <Html h={Qt.IC.chev} />
                </a>
              )}
            </div>
            {Qt.KEY_HELP[k] ? <p className="qtr-help">{Qt.KEY_HELP[k]}</p> : null}
            {sc ? (
              <div className="qtr-grid one">{field(k, [], k, v, '')}</div>
            ) : Array.isArray(v) && v.every(Qt.isScalar) ? (
              scalarList(k, [], v, '')
            ) : Array.isArray(v) ? (
              table(k, [], v)
            ) : Qt.isMap(k, []) ? (
              mapView(k, [], v)
            ) : (
              <div className="qtr-grid">
                {Object.keys(v).map((kk: any, iK: number) =>
                  Qt.isScalar(v[kk]) ? <Fragment key={iK}>{field(k, [kk], kk, v[kk], Qt.fieldLabel(k, [], kk))}</Fragment> : null,
                )}
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
