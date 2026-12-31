import { useEffect, useState } from 'react';
import { A, type ChuTu } from '../nen/app';
import { AnhKho, Be, Icon, NghiaThe, TocDoDoc, TenTrangKhach } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';

/* Sổ tay từ vựng: từ trong bài học, topic và từ tự lưu. Từ đã thuộc: store.vocab. Bộ lọc, cách xem, thẻ đang mở nhớ trong tab (sessionStorage) */
type Loc = 'all' | 'learning' | 'known';
const KHOA = 'itts-vocab',
  nguon = (v: ChuTu) => (v.topic ? 'Chủ đề ' + v.topic : 'Bài ' + v.sno);
/* từ tự bấm lưu, không kể hoa thường */
const luuSet = () => new Set(Object.keys(A.store.get().notebook || {}).map((w) => w.toLowerCase()));
const thuoc = () => {
  const s = A.store.get();
  return (s.vocab = s.vocab || {});
};
const nho = (): { filter?: Loc; src?: string; mode?: string; idx?: number } => {
  try {
    return JSON.parse(sessionStorage.getItem(KHOA) || '{}');
  } catch {
    return {};
  }
};

function SoTayTu() {
  const ve = useDuLieu(),
    giu = useGiuCho(),
    [N] = useState(nho);
  const [loc, setLoc] = useState<Loc>(N.filter || 'all'),
    /* có từ tự lưu thì mở đúng các từ đó: nút "Sổ tay của tôi (6)" bấm vào phải thấy 6 từ */
    [tu, setTu] = useState(() => N.src || (A.vocabList().some((v) => luuSet().has(v.w.toLowerCase())) ? 'luu' : 'all')),
    [chon, setChon] = useState(!!N.src) /* người dùng tự chọn nguồn thì mới nhớ */,
    [xem, setXem] = useState(N.mode || 'list'),
    [so, setSo] = useState(N.idx || 0),
    [tim, setTim] = useState(''),
    [lat, setLat] = useState(false);
  useEffect(() => {
    sessionStorage.setItem(KHOA, JSON.stringify({ filter: loc, src: chon ? tu : undefined, mode: xem, idx: so }));
  }, [loc, tu, chon, xem, so]);
  const T = thuoc(),
    het = A.vocabList(),
    LUU = luuSet(),
    tuLuu = (v: ChuTu) => LUU.has(v.w.toLowerCase()),
    nay = het.filter((v) => tu === 'all' || (tu === 'luu' ? tuLuu(v) : nguon(v) === tu)) /* đúng nguồn đang chọn: ba con số ở hàng lọc đếm theo đây */,
    k = nay.filter((v) => T[v.w]).length,
    q = tim.toLowerCase();
  const L = nay.filter(
    (v) =>
      (loc === 'all' || (loc === 'known') === !!T[v.w]) && (!q || (v.w + ' ' + v.m).toLowerCase().includes(q)),
  );
  const veDau = () => {
    setSo(0);
    setLat(false);
  };
  const danhDau = (w: string, nut: Element) => {
    const K = thuoc();
    if (K[w]) delete K[w];
    else K[w] = 1;
    A.store.save();
    giu(nut, () => {
      if (xem === 'cards' && K[w] && loc === 'learning') setLat(false);
      ve();
    });
  };
  return (
    <>
      <TenTrangKhach ten="Sổ tay từ vựng" ve={['#/module/tu-vung', 'Bộ sưu tập từ vựng']} />
      <div className="v-mode flex">
        <div className="sh-seg v-seg" role="tablist" aria-label="Cách xem">
          {[
            ['list', 'Danh sách'],
            ['cards', 'Flashcard'],
          ].map(([m, t]) => (
            <button
              key={m}
              role="tab"
              data-mode={m}
              aria-selected={xem === m}
              onClick={(e) =>
                giu(e.currentTarget, () => {
                  setXem(m);
                  veDau();
                })
              }
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="row v-tools gap-3 items-center">
        <div className="filters" role="group" aria-label="Lọc">
          {(
            [
              ['all', 'Tất cả', nay.length],
              ['learning', 'Đang học', nay.length - k],
              ['known', 'Đã thuộc', k],
            ] as [Loc, string, number][]
          ).map(([f, t, n]) => (
            <button
              key={f}
              data-filter={f}
              aria-pressed={loc === f}
              onClick={(e) =>
                giu(e.currentTarget, () => {
                  setLoc(f);
                  veDau();
                })
              }
            >
              {t + ' '}
              <small>{n}</small>
            </button>
          ))}
        </div>
        <div className="row" style={{ gap: 10 }}>
          <select
            className="v-search min-w-36 pr-2.5"
            data-src=""
            aria-label="Nguồn từ"
            value={tu}
            onChange={(e) => {
              const v = e.target.value;
              giu(e.target, () => {
                setTu(v);
                setChon(true);
                veDau();
              });
            }}
          >
            {['all', ...(tu === 'luu' || het.some(tuLuu) ? ['luu'] : []), ...new Set(het.map(nguon))].map((x) => (
              <option key={x} value={x}>
                {x === 'all' ? 'Tất cả nguồn' : x === 'luu' ? 'Từ bạn đã lưu' : x}
              </option>
            ))}
          </select>
          <input
            className="v-search"
            data-q=""
            placeholder="Tìm từ hoặc nghĩa..."
            value={tim}
            aria-label="Tìm từ"
            onChange={(e) => {
              setTim(e.target.value);
              setSo(0);
            }}
          />
          <TocDoDoc />
        </div>
      </div>
      <div id="v-body">
        {!L.length ? (
          <div className="card pad empty">
            <Be mood="happy" s={64} />
            <p>Không có từ nào khớp. Bạn thử bỏ bớt bộ lọc nhé.</p>
          </div>
        ) : xem === 'cards' ? (
          <TheLat
            L={L}
            so={Math.min(so, L.length - 1)}
            lat={lat}
            setLat={setLat}
            sang={(n, nut) =>
              giu(nut, () => {
                A.tts.stop();
                setSo(n);
                setLat(false);
              })
            }
            danhDau={danhDau}
          />
        ) : (
          <DanhSach L={L} khoa={[loc, tu, tim].join('|')} danhDau={danhDau} />
        )}
      </div>
    </>
  );
}

type DanhDau = (w: string, nut: Element) => void;
function DanhSach({ L, khoa, danhDau }: { L: ChuTu[]; khoa: string; danhDau: DanhDau }) {
  useDuLieu(); /* bấm Xem thêm: app.js mở thêm rồi báo vẽ lại */
  const P = A.pager('vocab', L, { per: A.pagerPer() * 2, key: khoa, don: 'pgkTu' }),
    T = thuoc(); /* dòng từ thấp nên mỗi lần hiện gấp đôi số mục */
  return (
    <>
      <div className="card p-0 overflow-hidden" data-pgl="vocab">
        {P.rows.map((v) => (
          <div key={v.w} className={'v-row flex items-center gap-3.5 px-4.5 py-3 [border-bottom:1px_solid_var(--line)] last:[border-bottom:0] max-640:px-3.5 max-640:py-3 max-640:gap-2.5' + (T[v.w] ? ' known' : '')}>
            <button className="v-say" data-say={v.w} aria-label={'Nghe ' + v.w} onClick={() => A.tts.play(v.w)}>
              <Icon ve="headphones" s={18} />
            </button>
            <div className="v-tx flex-1 flex flex-col min-w-0 [&_span]:text-14 [&_span]:text-ink2">
              <b>{v.w}</b>
              <span>{v.m}</span>
              {v.ex ? <small>{v.ex}</small> : null}
            </div>
            <span className="text-12 font-semibold text-mute bg-soft2 rounded-full px-2.5 py-0.75 flex-none max-640:hidden">{nguon(v)}</span>
            <button className="v-k flex-none text-13 font-semibold border-[1.5px] border-line2 bg-card text-ink2 rounded-10 px-3 py-1.75 cursor-pointer inline-flex gap-1 items-center" data-known={v.w} aria-pressed={!!T[v.w]} onClick={(e) => danhDau(v.w, e.currentTarget)}>
              {T[v.w] ? (
                <>
                  <Icon ve="check" s={15} />
                  {' Đã thuộc'}
                </>
              ) : (
                'Đánh dấu thuộc'
              )}
            </button>
          </div>
        ))}
      </div>
      <Html h={P.html} />
    </>
  );
}

function TheLat({
  L,
  so,
  lat,
  setLat,
  sang,
  danhDau,
}: {
  L: ChuTu[];
  so: number;
  lat: boolean;
  setLat: (x: boolean) => void;
  sang: (n: number, nut: Element) => void;
  danhDau: DanhDau;
}) {
  const v = L[so],
    hinh = A.wordArt(v.w, v.topic || 'Bài ' + v.sno),
    da = !!thuoc()[v.w];
  return (
    <div className="flex flex-col items-center gap-4">
      <button
        className={'vflash relative w-[min(520px,100%)] h-65 [border:0] p-0 [background:none] [perspective:1000px] cursor-pointer [font:inherit] [&_b]:text-30 [&_b]:text-ink [&_small]:text-14 [&_small]:text-mute [&_em]:text-13 [&_em]:text-mute' + (lat ? ' on' : '') + (hinh.own ? '' : ' fc-topic')}
        data-pic={hinh.pic}
        data-flip=""
        aria-label="Lật thẻ"
        onClick={() => setLat(!lat)}
      >
        <span className="f-front">
          {v.img ? null : (
            <i className="vf-wm" aria-hidden="true">
              {hinh.pic}
            </i>
          )}
          {v.img ? (
            <AnhKho u={v.img} w={256} cls="vf-img" />
          ) : (
            <i className="vf-pic max-600:text-44" aria-hidden="true">
              {hinh.pic}
            </i>
          )}
          <small>{v.topic ? nguon(v) : `${nguon(v)} · ${v.stitle}`}</small>
          <b>{v.w}</b>
          <em>Bấm để xem nghĩa</em>
        </span>
        <span className="f-back">
          <small lang="en">{v.w}</small>
          <b>
            <NghiaThe m={v.m} />
          </b>
          {v.ex ? <small>{v.ex}</small> : null}
        </span>
      </button>
      <div className="vflash-ctl flex gap-2.5 items-center flex-wrap justify-center">
        <button className="btn b-o" data-nav="-1" disabled={!so} onClick={(e) => sang(so - 1, e.currentTarget)}>
          <Icon ve="back" />
          {' Trước'}
        </button>
        <span className="muted">{`${so + 1}/${L.length}`}</span>
        <button className="btn b-o" data-say={v.w} onClick={() => A.tts.play(v.w)}>
          <Icon ve="headphones" s={16} />
          {' Nghe'}
        </button>
        <TocDoDoc />
        <button className={'btn ' + (da ? 'b-g' : 'b-o')} data-known={v.w} onClick={(e) => danhDau(v.w, e.currentTarget)}>
          {da ? (
            <>
              <Icon ve="check" s={15} />
              {' Đã thuộc'}
            </>
          ) : (
            'Đã thuộc'
          )}
        </button>
        <button className="btn b-r" data-nav="1" disabled={so >= L.length - 1} onClick={(e) => sang(so + 1, e.currentTarget)}>
          {'Tiếp '}
          <Icon ve="next" s={16} />
        </button>
      </div>
    </div>
  );
}
dangKy('vocabMine', () => ({
  title: 'Sổ tay từ vựng',
  crumb: ['#/module/tu-vung', 'Bộ sưu tập từ vựng'],
  edit: () => '#/tu-theo-chu-de',
  than: <SoTayTu />,
}));
