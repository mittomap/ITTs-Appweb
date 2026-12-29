import { Fragment, useEffect, useRef, useState } from 'react';
import { A, chu, mmss, type BaiNghe, type ChepDo } from '../nen/app';
import { AnhKho, Be, DauTrang, Icon, KhungModule, NhanKho, NhanKhoa, TocDoDoc } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, di, tinhNgayHoc, useDuLieu, useGiuCho } from '../nen/man';

/* Nghe chép chính tả: nghe từng câu rồi gõ lại, mỗi màn một câu (kho A.CHEP lấy từ OLMS, scripts/olms/kho.js).
   Lưu: copyBest['dict:bài'] kết quả tốt nhất, copyHist['dict:bài'] 30 lượt gần nhất, chepDo[bài] bài đang làm dở */
const khoaBai = (id: string) => A.modLocked('dict', A.CHEP.findIndex((x) => x.id === id));
const o = <K extends 'copyBest' | 'copyHist' | 'chepDo'>(k: K) => {
  const s = A.store.get();
  return (s[k] = s[k] || {}) as NonNullable<(typeof s)[K]>;
};
const t = (k: string, v: Record<string, string | number> = {}) => A.uiTx(k, v);

/* ---------- So câu gõ với câu nghe: theo từng từ, không tính hoa thường, dấu câu ---------- */
const DEM =
    'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '),
  CHUC: Record<string, string> = { '30': 'thirty', '40': 'forty', '50': 'fifty', '60': 'sixty', '70': 'seventy', '80': 'eighty', '90': 'ninety' };
const gon = (w: string) => {
  const x = w
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^\p{L}\p{N}']/gu, '')
    .replace(/^'+|'+$/g, '');
  return /^\d+$/.test(x) ? DEM[+x] || CHUC[x] || x : x === 'okay' ? 'ok' : x;
};
const tach = (s: string) =>
  s
    .replace(/(\d)[:.](?=\d)/g, '$1 ') /* 7:30 = seven thirty */
    .replace(/\b(wi|e|t|x)-(?=\w)/gi, '$1\u0001') /* Wi-Fi, e-mail, T-shirt: một từ, gõ liền hay có gạch đều được */
    .replace(/[-–—/]/g, ' ')
    .replace(/\u0001/g, '-')
    .split(/\s+/)
    .filter((w) => gon(w));
/* Dạng rút gọn tính như dạng đầy đủ: I'm = I am, don't = do not. 's có thể là is, has; 'd là would, had */
const RUT: Record<string, string[]> = { "can't": ['can', 'not'], cannot: ['can', 'not'], "won't": ['will', 'not'], "shan't": ['shall', 'not'], "let's": ['let', 'us'] };
const DUOI: Record<string, string> = { "'m": 'am', "'re": 'are', "'ve": 'have', "'ll": 'will', "'s": "'s", "'d": "'d", "n't": 'not' };
const manh = (w: string): string[] => {
  const x = gon(w),
    so = /^([2-9])([1-9])$/.exec(x),
    d = /^(.+?)(n't|'(?:m|re|ve|ll|s|d))$/.exec(x);
  if (so) return [CHUC[so[1] + '0'] || DEM[20]!, DEM[+so[2]!]!];
  return RUT[x] || (d ? [d[1]!, DUOI[d[2]!]!] : [x]);
};
const giong = (p: string, q: string) =>
  p === q || [[p, q], [q, p]].some(([u, v]) => (u === "'s" && (v === 'is' || v === 'has')) || (u === "'d" && (v === 'would' || v === 'had')));
/* dung: từ thứ i của câu có gõ đúng không; thua: từ gõ thứ j không khớp chỗ nào */
function soCau(cau: string, go: string) {
  const a = tach(cau),
    b = tach(go),
    A1 = a.flatMap((w, i) => manh(w).map((m) => [m, i] as const)),
    B1 = b.flatMap((w, i) => manh(w).map((m) => [m, i] as const)),
    x = A1.map((v) => v[0]),
    y = B1.map((v) => v[0]),
    L = x.map(() => Array<number>(y.length + 1).fill(0)).concat([Array<number>(y.length + 1).fill(0)]);
  for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) L[i]![j] = giong(x[i]!, y[j]!) ? L[i + 1]![j + 1]! + 1 : Math.max(L[i + 1]![j]!, L[i]![j + 1]!);
  const dung = x.map(() => false),
    khop = y.map(() => false);
  for (let i = 0, j = 0; i < x.length && j < y.length; )
    if (giong(x[i]!, y[j]!)) {
      dung[i++] = true;
      khop[j++] = true;
    } else if (L[i + 1]![j]! >= L[i]![j + 1]!) i++;
    else j++;
  /* một từ có hai mảnh (I'm) thì cả hai mảnh phải đúng */
  const gop = (n: number, M: readonly (readonly [string, number])[], ok: boolean[]) => Array.from({ length: n }, (_, i) => M.every((m, k) => m[1] !== i || ok[k]));
  return { tu: a, dung: gop(a.length, A1, dung), go: b, khop: gop(b.length, B1, khop) };
}
/* Gõ thừa: từ gõ không khớp nhiều hơn từ nghe sót bao nhiêu (gõ "sing" thay cho "morning" là sai một từ, không phải thừa) */
const soThua = (dung: boolean[], khop: boolean[]) => Math.max(0, khop.filter((k) => !k).length - dung.filter((d) => !d).length);
/* [chữ đã gõ, từ đã mở gợi ý, đã kiểm tra chưa, điểm lần kiểm tra đầu]: làm lại sau khi xem đáp án là để luyện, không đổi điểm */
type O = [string, number[], number, (readonly [number, number])?];
/* Một câu đã kiểm tra: số từ tự nghe đúng (từ đã mở xem thì không tính) trên tổng số từ, gõ thừa từ nào thì tổng thêm từ đó */
const diem = (cau: string, x?: O) => {
  const { dung, khop } = soCau(cau, x ? x[0] : '');
  return [dung.filter((d, i) => d && !x![1].includes(i)).length, dung.length + soThua(dung, khop)] as const;
};
const mau = (cau: string, x?: O) => {
  if (!x || !x[2]) return '';
  const [d, n] = diem(cau, x);
  return d === n ? 'ok' : d ? 'some' : 'no';
};
const TEN_MAU: Record<string, string> = { ok: 'đúng cả câu', some: 'đúng một phần', no: 'chưa đúng', '': 'chưa làm' };

/* ---------- Danh sách bài ---------- */
let loc = 'all',
  tim = ''; /* giữ bộ lọc khi vào một bài rồi quay ra */
const LOAI = () =>
  [
    ['all', 'Tất cả'],
    ['talk', chu('ncTalk', 'Giao tiếp')],
    ['story', chu('ncStory', 'Câu chuyện')],
  ] as const;
const tenLoai = (x: BaiNghe) => (x.nhom === 'talk' ? chu('ncTalk', 'Giao tiếp') + (x.canh ? ' · ' + x.canh : '') : chu('ncStory', 'Câu chuyện'));

function DanhSach() {
  const ve = useDuLieu(),
    giu = useGiuCho(),
    M = A.MODULES.dict,
    q = tim.trim().toLowerCase(),
    L = A.CHEP.filter((x) => (loc === 'all' || x.nhom === loc) && (!q || (x.title + ' ' + x.canh).toLowerCase().includes(q))),
    P = A.pager('chep', L, { per: 12, key: loc + q }),
    H = Object.entries(o('copyHist')).filter(([k]) => A.CHEP.some((x) => 'dict:' + x.id === k)),
    luot = H.flatMap(([, h]) => h);
  return (
    <>
      <DauTrang
        ten={t('ncT', { n: A.CHEP.length })}
        phu={chu('ncS', 'Bạn nghe từng câu rồi gõ lại. App chỉ ra từ nghe sai, kèm bản dịch và từ mới.')}
      />
      <KhungModule id="dict" thu={`${M.trial} bài đầu`} moi={`miễn phí. Mở khóa cả ${A.CHEP.length} bài với giá ${A.money(M.price)}.`} />
      {luot.length ? (
        <section className="cp-stats grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">
          <div>
            <small>Bài đã chép</small>
            <b>{`${H.length}/${A.CHEP.length}`}</b>
          </div>
          <div>
            <small>Từ nghe đúng, trung bình</small>
            <b>{Math.round(luot.reduce((n, h) => n + h.acc, 0) / luot.length) + '%'}</b>
          </div>
        </section>
      ) : null}
      <div className="row v-tools gap-3 items-center">
        <div className="filters" role="group" aria-label="Loại bài">
          {LOAI().map(([k, ten]) => (
            <button
              key={k}
              data-loai={k}
              aria-pressed={loc === k}
              onClick={(e) =>
                giu(e.currentTarget, () => {
                  loc = k;
                  ve();
                })
              }
            >
              {ten + ' '}
              <small>{k === 'all' ? A.CHEP.length : A.CHEP.filter((x) => x.nhom === k).length}</small>
            </button>
          ))}
        </div>
        <input
          className="v-search"
          type="search"
          placeholder={chu('ncFind', 'Tìm tên bài')}
          aria-label={chu('ncFind', 'Tìm tên bài')}
          defaultValue={tim}
          onChange={(e) => {
            tim = e.target.value;
            ve();
          }}
        />
      </div>
      {L.length ? (
        <div className="vt-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5 max-759:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] max-759:gap-3 nc-grid" data-pgl="chep">
          {P.rows.map((x) => (
            <TheBai key={x.id} x={x} />
          ))}
        </div>
      ) : (
        <section className="card pad empty">
          <p className="muted">{t('ncNone', { q: tim.trim() })}</p>
        </section>
      )}
      <Html h={P.html} />
    </>
  );
}
function TheBai({ x }: { x: BaiNghe }) {
  const khoa = khoaBai(x.id),
    b = o('copyBest')['dict:' + x.id],
    D = o('chepDo')[x.id],
    xong = D ? D.a.filter((a) => a && a[2]).length : 0,
    dang = !!D && D.a.some((a) => a && a[0]),
    n = x.s.length;
  return (
    <a className={'vt-card flex flex-col rounded-18 bg-card border border-line overflow-hidden no-underline text-ink [box-shadow:0_6px_18px_rgba(15,23,42,.06)] [transition:transform_.15s,box-shadow_.15s] hover:[transform:translateY(-3px)] hover:[box-shadow:0_12px_26px_rgba(15,23,42,.1)]' + (khoa ? ' locked' : '')} href={A.url.write('dict', x.id)} data-buymod={khoa ? 'dict' : undefined} data-chep={x.id}>
      <div className="relative aspect-[400/190] overflow-hidden bg-soft">
        <AnhKho u={x.img} w={640} cls="vt-cover" />
        {khoa ? (
          <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.25 px-2.5 py-1 rounded-full bg-[rgba(255,255,255,.92)] text-ink text-12 font-bold">
            <Icon ve="lock" s={14} />
            {' Mua để mở'}
          </span>
        ) : null}
      </div>
      <div className="vt-body flex flex-col gap-1 px-4.5 pt-4 pb-4.5 flex-1 max-759:p-3 [&_h3]:text-19 [&_h3]:leading-[1.3] max-759:[&_h3]:text-16">
        <h3>{x.title}</h3>
        <small>{tenLoai(x)}</small>
        <div className="nc-foot">
          {xong ? (
            <span className="tag t-amb">{t('ncDo', { a: xong, b: n })}</span>
          ) : dang ? (
            <span className="tag t-amb">{chu('ncDang', 'Đang làm')}</span>
          ) : b ? (
            <span className="tag t-grn">
              <Icon ve="check" s={12} />
              {t('ncBest', { n: b.acc })}
            </span>
          ) : (
            <span className="tag t-gray">{`${n} câu`}</span>
          )}
          <NhanKho k="CHEP" x={x} />
        </div>
      </div>
    </a>
  );
}

/* ---------- Làm một bài ---------- */
const moiBai = (): ChepDo => ({ i: 0, g: 0, at: Date.now(), a: [] });
function LamBai({ x }: { x: BaiNghe }) {
  const n = x.s.length,
    [D, setD] = useState<ChepDo>(() => {
      const d = o('chepDo')[x.id];
      return d && d.i < n ? d : moiBai();
    }),
    [go, setGo] = useState(() => (D.a[D.i] ? D.a[D.i]![0] : '')),
    [xemTu, setXemTu] = useState(false),
    [dang, setDang] = useState(false),
    [kq, setKq] = useState<{ acc: number; giay: number; cau: number[][] } | null>(null),
    vao = useRef(Date.now()),
    nhap = useRef<HTMLTextAreaElement>(null),
    sau = useRef<HTMLButtonElement>(null);
  const [cau, file, dich, tuMoi] = x.s[D.i] as [string, string, string, string],
    a: O = D.a[D.i] || ['', [], 0],
    xong = !!a[2],
    S = soCau(cau, go),
    daXong = x.s.filter((_, i) => D.a[i] && D.a[i]![2]).length;

  const dungNghe = () => {
    A.tts.stop();
    setDang(false);
  };
  const nghe = (f = file || cau) => {
    if (A.tts._pos) delete A.tts._pos[f]; /* câu ngắn: luôn nghe lại từ đầu */
    setDang(A.tts.play(f, () => setDang(false)));
  };
  useEffect(() => () => A.tts.stop(), []);
  /* Ghi bài dở: chỉ giữ 10 bài gần nhất */
  const ghi = (d: ChepDo) => {
    const K = o('chepDo');
    K[x.id] = { ...d, at: Date.now() };
    Object.keys(K)
      .sort((p, q) => K[q]!.at - K[p]!.at)
      .slice(10)
      .forEach((k) => delete K[k]);
    A.store.save();
  };
  const luu = (d: ChepDo) => {
    ghi(d);
    setD(d);
  };
  const dat = (v: O, them = 0): ChepDo => {
    const L = x.s.map((_, i) => D.a[i] || (['', [], 0] as O));
    L[D.i] = v;
    return { ...D, a: L, g: D.g + them };
  };
  /* Chữ đang gõ: ghi sau 0,6 giây, và ngay khi rời màn, nên về danh sách hay tải lại trang vẫn còn */
  const nhapDo = useRef(() => {});
  nhapDo.current = () => {
    if (!kq && !xong && go !== a[0]) ghi(dat([go, a[1], 0, a[3]]));
  };
  useEffect(() => {
    const h = setTimeout(() => nhapDo.current(), 600);
    return () => clearTimeout(h);
  }, [go]);
  useEffect(() => {
    const f = () => nhapDo.current();
    addEventListener('pagehide', f);
    return () => {
      removeEventListener('pagehide', f);
      f();
    };
  }, []);
  const kiem = () => {
    if (xong || !go.trim()) return;
    dungNghe();
    const giay = Math.min(180, Math.max(1, Math.round((Date.now() - vao.current) / 1000))),
      v: O = [go.trim(), a[1], 1],
      [d, m] = diem(cau, v);
    v[3] = a[3] || [d, m];
    A.tieng(d === m ? 'ok' : d ? 'some' : 'no');
    luu(dat(v, giay));
    tinhNgayHoc();
    setTimeout(() => sau.current?.focus(), 0);
  };
  const toi = (i: number, d = D, phat = true) => {
    dungNghe();
    /* chữ đang gõ dở ở câu này vẫn còn khi quay lại */
    const cu = d.a[d.i],
      L = x.s.map((_, k) => d.a[k] || (['', [], 0] as O));
    if (!cu || !cu[2]) L[d.i] = [go, (cu || a)[1], 0, (cu || a)[3]];
    luu({ ...d, i, a: L });
    setGo(L[i]![0]);
    setXemTu(false);
    vao.current = Date.now();
    if (phat && !L[i]![2]) {
      nghe(x.s[i]![1] || x.s[i]![0]);
      setTimeout(() => nhap.current?.focus({ preventScroll: true }), 0);
    }
  };
  const chuaLam = () => {
    for (let k = 1; k <= n; k++) {
      const i = (D.i + k) % n;
      if (!(D.a[i] && D.a[i]![2])) return i;
    }
    return -1;
  };
  const tiep = () => {
    const i = chuaLam();
    if (i >= 0) return toi(i);
    dungNghe();
    let d = 0,
      m = 0;
    const L = x.s.map((s, k) => {
      const v = D.a[k] as O,
        [p, q] = v[3] || diem(s[0]!, v);
      d += p;
      m += q;
      return [p, q];
    });
    const acc = Math.round((d / Math.max(m, 1)) * 100),
      k = 'dict:' + x.id,
      B = o('copyBest'),
      cu = B[k],
      H = o('copyHist'),
      mo = D.a.reduce((s, v) => s + v[1].length, 0);
    if (!cu || acc > cu.acc) B[k] = { acc, secs: D.g };
    H[k] = (H[k] || []).concat({ acc, secs: D.g, hints: mo, at: Date.now() }).slice(-30);
    delete o('chepDo')[x.id];
    A.store.save();
    A.tieng(acc >= 80 ? 'ok' : 'some');
    setKq({ acc, giay: D.g, cau: L });
    window.scrollTo(0, 0);
  };
  const lamLaiCau = () => {
    luu(dat(['', [], 0, a[3]]));
    setGo('');
    setXemTu(false);
    vao.current = Date.now();
    nghe();
    setTimeout(() => nhap.current?.focus({ preventScroll: true }), 0);
  };
  const lamLai = () => {
    setKq(null);
    setD(moiBai());
    setGo('');
    setXemTu(false);
    vao.current = Date.now();
  };
  const moTu = (i: number) => {
    luu(dat([go, a[1].concat(i), 0, a[3]]));
    nhap.current?.focus({ preventScroll: true });
  };

  if (kq) return <KetQua x={x} D={D} kq={kq} lamLai={lamLai} />;
  const thua = soThua(S.dung, S.khop),
    dungHet = xong && S.dung.every(Boolean) && !thua,
    tuDung = xong ? S.dung.filter(Boolean).length : 0,
    con = chuaLam() >= 0;
  return (
    <div className="nc">
      <section className="card pad nc-main">
        <div className="row nc-top">
          <div>
            <div className="eyebrow">
              {tenLoai(x) + ' '}
              <NhanKho k="CHEP" x={x} />
            </div>
            <h2 className="nc-t">{x.title}</h2>
          </div>
          <Html
            h={A.reportBtn(
              { where: `Nghe chép · ${x.title} · câu ${D.i + 1}`, key: 'CHEP', path: [A.CHEP.indexOf(x), 's', D.i] as never[] },
              'bar',
            )}
          />
        </div>
        <div className="audio" key={D.i}>
          <button
            className={'play' + (dang ? ' on' : '')}
            data-act="play"
            aria-label={dang ? 'Dừng' : `Nghe câu ${D.i + 1}`}
            onClick={() => (dang ? dungNghe() : nghe())}
          >
            <Icon ve={dang ? 'stop' : 'play'} />
          </button>
          <Html h={A.tts.speedBtn()} />
          <div className="meta">
            <b>{t('ncCau', { a: D.i + 1, b: n })}</b>
            {t('ncTu', { n: S.tu.length })}
          </div>
        </div>
        {xong ? (
          <div className={'cp-res nc-res ' + (dungHet ? 'ok' : tuDung ? 'mid' : 'no')} role="status">
            <div>
              <strong>{dungHet ? chu('ncOk', 'Đúng cả câu!') : t('ncSai', { a: tuDung, b: S.tu.length }) + (thua ? t('ncThua', { n: thua }) : '')}</strong>
              <p className="nc-cau" lang="en">
                {S.tu.map((w, i) => (
                  <Fragment key={i}>
                    <span className={S.dung[i] ? '' : 'nc-x'}>{w}</span>{' '}
                  </Fragment>
                ))}
              </p>
              {dungHet ? null : (
                <p className="nc-go" lang="en">
                  <small lang="vi">Bạn gõ: </small>
                  {S.go.map((w, i) => (
                    <Fragment key={i}>
                      <span className={S.khop[i] ? '' : 'nc-gx'}>{w}</span>{' '}
                    </Fragment>
                  ))}
                </p>
              )}
              {dich ? <p className="nc-dich">{dich}</p> : null}
              {tuMoi ? (
                <ul className="nc-tu">
                  {tuMoi.split(/; (?=[^:;]+: )/).map((w, i) => {
                    const c = w.indexOf(': ');
                    return (
                      <li key={i}>
                        <b lang="en">{w.slice(0, c)}</b>
                        {w.slice(c)}
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          </div>
        ) : (
          <>
            <textarea
              id="nc-in"
              ref={nhap}
              className="cp-in"
              rows={2}
              lang="en"
              placeholder={chu('ncPh', 'Bạn nghe được gì? Gõ lại ở đây')}
              aria-label={chu('ncPh', 'Bạn nghe được gì? Gõ lại ở đây')}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              value={go}
              onChange={(e) => setGo(e.target.value.replace(/\n/g, ' '))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  if (e.ctrlKey || e.metaKey) nghe();
                  else kiem();
                }
              }}
            />
            <p className="muted nc-phim">{chu('ncPhim', 'Enter: kiểm tra. Ctrl + Enter: nghe lại.')}</p>
            {xemTu ? (
              <div className="nc-goi" role="group" aria-label={chu('ncGoi', 'Gợi ý từng từ')}>
                {S.tu.map((w, i) =>
                  a[1].includes(i) ? (
                    <span key={i} className="nc-w on" lang="en">
                      {w}
                    </span>
                  ) : (
                    <button key={i} type="button" className="nc-w" data-mo={i} aria-label={`Xem từ thứ ${i + 1}`} onClick={() => moTu(i)}>
                      {'•'.repeat(Math.min(gon(w).length, 12))}
                    </button>
                  ),
                )}
              </div>
            ) : null}
          </>
        )}
        <div className="cp-acts flex gap-2.5 nc-acts">
          {xong ? (
            <button className="btn b-o" data-again="" onClick={lamLaiCau}>
              {chu('ncRedo', 'Làm lại câu này')}
            </button>
          ) : (
            <button className="btn b-o" data-hint="" aria-expanded={xemTu} onClick={() => setXemTu(!xemTu)}>
              <Icon ve="bulb" s={16} />
              {' ' + (xemTu ? chu('ncGoiAn', 'Ẩn gợi ý') : chu('ncGoi', 'Gợi ý từng từ'))}
            </button>
          )}
          {xong ? (
            <button ref={sau} className="btn b-r" data-next="" onClick={tiep}>
              {con ? chu('ncNext', 'Câu tiếp') + ' ' : chu('ncEnd', 'Xem kết quả') + ' '}
              <Icon ve="next" s={16} />
            </button>
          ) : (
            <button className="btn b-r" data-check="" disabled={!go.trim()} onClick={kiem}>
              {chu('ncCheck', 'Kiểm tra')}
            </button>
          )}
        </div>
      </section>
      <aside className="card pad nc-ben" aria-label="Các câu trong bài">
        <AnhKho u={x.img} w={640} cls="nc-anh" />
        <div className="row">
          <b>{chu('ncList', 'Các câu')}</b>
          <span className="muted">{t('ncXong', { a: daXong, b: n })}</span>
        </div>
        <div className="nc-so">
          {x.s.map((s, i) => {
            const k = mau(s[0]!, D.a[i] as O);
            return (
              <button
                key={i}
                type="button"
                className={'sq ' + (i === D.i ? 'cur' : k)}
                data-cau={i}
                aria-label={`Câu ${i + 1}, ${TEN_MAU[k]}`}
                aria-current={i === D.i ? 'step' : undefined}
                onClick={() => i !== D.i && toi(i)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

function KetQua({ x, D, kq, lamLai }: { x: BaiNghe; D: ChepDo; kq: { acc: number; giay: number; cau: number[][] }; lamLai: () => void }) {
  const H = o('copyHist')['dict:' + x.id] || [],
    cu = H.slice(0, -1),
    truoc = cu.length ? Math.max(...cu.map((h) => h.acc)) : -1,
    mo = D.a.reduce((s, v) => s + v[1].length, 0),
    sai = x.s.map((s, i) => [s, i] as const).filter(([, i]) => kq.cau[i]![0]! < kq.cau[i]![1]!),
    iNay = A.CHEP.indexOf(x),
    ke = A.CHEP.slice(iNay + 1).concat(A.CHEP.slice(0, iNay)).find((y) => y.nhom === x.nhom && !o('copyBest')['dict:' + y.id]),
    tot = kq.acc >= 80;
  return (
    <section className="card pad stack">
      <div className="eyebrow">{tenLoai(x)}</div>
      <h2 className="nc-t">{x.title}</h2>
      <div className={'cp-res ' + (kq.acc >= 95 ? 'ok' : tot ? 'mid' : 'no')}>
        <Be mood={kq.acc >= 95 ? 'win' : tot ? 'ok' : 'sad'} s={72} />
        <div>
          <strong>{t('ncKq', { n: kq.acc })}</strong>
          <p style={{ margin: '4px 0 0' }}>
            {truoc < 0
              ? chu('ncLan1', 'Lần đầu bạn chép bài này.')
              : kq.acc > truoc
                ? t('ncHon', { n: truoc })
                : t('ncKem', { n: truoc })}
          </p>
          <div className="chips" style={{ justifyContent: 'flex-start', marginTop: 8 }}>
            <span>{`${x.s.length - sai.length}/${x.s.length} câu đúng hết`}</span>
            <span>{`Thời gian ${mmss(kq.giay)}`}</span>
            {mo ? <span>{`Đã mở ${mo} từ gợi ý`}</span> : null}
          </div>
        </div>
        <div className="cp-acts flex gap-2.5">
          <button className="btn b-o" data-again="" onClick={lamLai}>
            Làm lại
          </button>
          {ke ? (
            <button
              className="btn b-r"
              data-nextt=""
              onClick={() => (khoaBai(ke.id) ? A.showModule('dict') : di(A.url.write('dict', ke.id)))}
            >
              {'Bài tiếp '}
              <Icon ve="next" s={16} />
            </button>
          ) : (
            <a className="btn b-r" href={A.url.write('dict')}>
              Danh sách bài
            </a>
          )}
        </div>
      </div>
      {sai.length ? (
        <>
          <h3 style={{ fontSize: 17 }}>{chu('ncOn', 'Câu nên nghe lại')}</h3>
          {mo ? <p className="muted" style={{ margin: 0 }}>{chu('ncChuGiai', 'Nền vàng là từ nghe sai, gạch chân là từ đã mở gợi ý.')}</p> : null}
          <ul className="nc-on">
            {sai.map(([s, i]) => {
              const S = soCau(s[0]!, D.a[i]![0]);
              return (
                <li key={i}>
                  <button type="button" className="vt-say" aria-label={`Nghe câu ${i + 1}`} onClick={() => A.tts.play(s[1] || s[0]!)}>
                    <Icon ve="volume" s={18} />
                  </button>
                  <div>
                    <span lang="en">
                      {S.tu.map((w, k) => (
                        <Fragment key={k}>
                          <span className={!S.dung[k] ? 'nc-x' : D.a[i]![1].includes(k) ? 'nc-h' : ''}>{w}</span>{' '}
                        </Fragment>
                      ))}
                    </span>
                    <small className="muted">{s[2]}</small>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}
    </section>
  );
}

dangKy('chep', (id) => {
  let x = id ? A.CHEP.find((y) => y.id === id) : undefined;
  if (x && khoaBai(x.id)) {
    A.lockedLink('dict');
    x = undefined;
  }
  return {
    title: x ? x.title : 'Nghe chép chính tả',
    crumb: (x ? [A.url.write('dict'), 'Nghe chép chính tả'] : ['#/module', 'Module khác']),
    edit: () => '#/bai-nghe-chep',
    than: x ? <LamBai key={x.id} x={x} /> : <DanhSach />,
  };
});
