import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { A, mmss, type BaiChep, type LuotChep } from '../nen/app';
import { Be, DauTrang, Icon, KhungModule, LoiBe, NhanKhoa, TocDoDoc } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, di, tinhNgayHoc, useChan, useDuLieu, useGiuCho } from '../nen/man';

/* Luyện gõ nhanh: nhìn mẫu, chép lại (kho A.copyTexts()). Nghe chép chính tả là màn riêng: NgheChep.tsx.
   Lưu: store.copyBest['copy:bài'] kết quả tốt nhất, store.copyHist['copy:bài'] 30 lượt gần nhất */
const MUC = [
    ['short', 'Câu ngắn'],
    ['para', 'Đoạn văn'],
    ['essay', 'Bài viết'],
  ] as const,
  NHO_MUC = 'itts-write-lv';
const chuan = (c: string) => c.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\r/g, '');
const tot = () => {
  const s = A.store.get();
  return (s.copyBest = s.copyBest || {});
};
const lichSu = () => {
  const s = A.store.get();
  return (s.copyHist = s.copyHist || {});
};
const tocDo = (text: string, giay: number) => Math.round((A.words(text) / Math.max(giay, 1)) * 60);
const cungMuc = (lv: string) => A.copyTexts().filter((x) => x.lv === lv);
const biKhoa = (x: BaiChep) =>
  A.modLocked(
    'type',
    cungMuc(x.lv).findIndex((y) => y.id === x.id),
  );
const demDung = (T: string, U: string) => {
  let n = 0;
  for (let i = 0; i < T.length && i < U.length; i++) if (U[i] === T[i]) n++;
  return n;
};

/* ---------- Danh sách bài ---------- */
function DanhSach() {
  useDuLieu();
  const [muc, setMuc] = useState<string>(() => sessionStorage.getItem(NHO_MUC) || 'short'),
    giu = useGiuCho(),
    id = 'type',
    bai = A.copyTexts();
  const L = bai.filter((x) => x.lv === muc),
    khoa = L.filter((_, i) => A.modLocked(id, i)),
    mo = L.filter((_, i) => !A.modLocked(id, i));
  return (
    <>
      <DauTrang
        tren="Module · Luyện gõ nhanh"
        ten="Chép lại câu mẫu thật nhanh, thật chuẩn"
        phu={
          <>
            {'Chữ bạn gõ đúng có màu '}
            <b style={{ color: 'var(--grnI)' }}>xanh</b>
            {', chữ sai có màu '}
            <b className="text-[#8A4B00]">vàng</b>. Đồng hồ chạy khi bạn bắt đầu gõ.
          </>
        }
      />
      <TongKet bai={bai} />
      <div className="filters">
        {MUC.map(([m, t]) => (
          <button
            key={m}
            data-lv={m}
            aria-pressed={muc === m}
            onClick={(e) =>
              giu(e.currentTarget, () => {
                sessionStorage.setItem(NHO_MUC, m);
                setMuc(m);
              })
            }
          >
            {t + ' '}
            <small>{bai.filter((x) => x.lv === m).length}</small>
          </button>
        ))}
      </div>
      <KhungModule
        id={id}
        thu={`${A.MODULES[id].trial} bài đầu`}
        moi={`mỗi mức miễn phí. Mở khóa toàn bộ với giá ${A.money(A.MODULES[id].price)}.`}
      />
      <div className="luoi g-other">
        {mo.map((x) => (
          <TheBai key={x.id} x={x} />
        ))}
      </div>
      {khoa.length ? (
        <details className="card pad cp-lock mt-4 [&>summary]:cursor-pointer [&>summary]:min-h-7">
          <summary>
            <b>{A.uiTx('cpLocked', { n: khoa.length })}</b>
          </summary>
          <div className="luoi g-other">
            {khoa.slice(0, 30).map((x) => (
              <button key={x.id} className="card cp-item locked" data-buymod={id}>
                <span className="row">
                  <b>{x.title}</b>
                  <NhanKhoa />
                </span>
                <small className="muted">{x.sub}</small>
                <p>{x.text.slice(0, 60) + '…'}</p>
              </button>
            ))}
          </div>
        </details>
      ) : null}
    </>
  );
}
function TheBai({ x }: { x: BaiChep }) {
  const k = 'copy:' + x.id,
    b = tot()[k],
    n = (lichSu()[k] || []).length;
  return (
    <button className="card cp-item" data-pick={x.id} onClick={() => di(A.url.write('copy', x.id))}>
      <span className="row">
        <b>{x.title}</b>
        {b ? (
          <span className="tag t-grn">
            <Icon ve="check" s={12} />
            {` ${b.acc}% · ${mmss(b.secs)}` + (n > 1 ? ` · ${n} lần` : '')}
          </span>
        ) : (
          <span className="tag t-gray">{`${A.words(x.text)} từ`}</span>
        )}
      </span>
      <small className="muted">{x.sub}</small>
      <p>{x.text.slice(0, 110) + (x.text.length > 110 ? '…' : '')}</p>
    </button>
  );
}
const O = ({ ten, so, duoi }: { ten: string; so: ReactNode; duoi: ReactNode }) => (
  <div>
    <small>{ten}</small>
    <b>{so}</b>
    <span>{duoi}</span>
  </div>
);
function TongKet({ bai }: { bai: BaiChep[] }) {
  const L = Object.entries(lichSu()).filter(([k]) => k.startsWith('copy:'));
  if (!L.length) return null;
  let cao = 0,
    ten = '',
    luot = 0,
    tong = 0;
  L.forEach(([k, H]) => {
    const x = bai.find((y) => 'copy:' + y.id === k);
    if (x)
      H.forEach((h) => {
        luot++;
        tong += h.acc;
        const v = tocDo(x.text, h.secs);
        if (v > cao) {
          cao = v;
          ten = x.title;
        }
      });
  });
  return (
    <section className="cp-stats grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">
      <O ten="Tốc độ cao nhất" so={`${cao} từ/phút`} duoi={ten} />
      <O ten="Bài đã chép" so={L.length} duoi={`${luot} lượt`} />
      <O ten="Chính xác trung bình" so={`${Math.round(tong / Math.max(luot, 1))}%`} duoi="Chép theo mẫu" />
    </section>
  );
}

/* ---------- Chép một bài ---------- */
/* Đoạn mẫu tô màu từng chữ */
const DoanMau = memo(function DoanMau({ T, U }: { T: string; U: string }) {
  return (
    <div className="cp-model text-19 leading-[1.8] whitespace-pre-wrap px-4.5 py-4 rounded-14 bg-soft2 border border-line text-mute tracking-[.01em]" id="cp-model" aria-label="Đoạn mẫu">
      {T.split('').map((c, i) => {
        const ch = c === '\n' ? '↵\n' : c;
        if (i < U.length)
          return (
            <span key={i} className={U[i] === c ? 'c-ok' : 'c-no'}>
              {ch}
            </span>
          );
        return (
          <span key={i} className={i === U.length ? 'c-cur' : ''}>
            {ch}
          </span>
        );
      })}
    </div>
  );
});
type GoiY = { lech: number; chu: string } | 'dapan' | null;

function ChepBai({ x }: { x: BaiChep }) {
  const T = chuan(x.text),
    [go, setGo] = useState(''),
    [giay, setGiay] = useState(0),
    [soGoiY, setSoGoiY] = useState(0),
    [goiY, setGoiY] = useState<GoiY>(null),
    [xong, setXong] = useState<{ acc: number; giay: number } | null>(null),
    [chay, setChay] = useState(false);
  const t0 = useRef(0),
    dem = useRef(0),
    o = useRef<HTMLTextAreaElement>(null),
    U = chuan(go),
    dung = demDung(T, U),
    n = Math.min(U.length, T.length);
  const dungGio = () => {
    clearInterval(dem.current);
    dem.current = 0;
  };
  /* Bắt đầu tính giờ khi gõ chữ đầu tiên */
  const batGio = () => {
    if (t0.current || xong) return;
    t0.current = Date.now();
    setChay(true);
    dem.current = window.setInterval(() => setGiay(Math.round((Date.now() - t0.current) / 1000)), 500);
  };
  useChan(chay && !xong ? 'Bạn đang chép dở bài này. Nếu thoát ra, lượt này sẽ không được lưu.' : null);
  useEffect(
    () => () => {
      dungGio();
      A.tts.stop();
    },
    [],
  ); /* rời màn thật mới dừng: bấm Danh sách rồi chọn Ở lại thì đồng hồ vẫn chạy */

  const nhap = (v: string) => {
    if (xong) return;
    setGo(v);
    if (v) batGio();
    const V = chuan(v);
    if (V.length < T.length) return;
    dungGio();
    const s = Math.max(1, Math.round((Date.now() - t0.current) / 1000)),
      acc = Math.round((demDung(T, V) / T.length) * 100),
      k = 'copy:' + x.id,
      B = tot(),
      cu = B[k],
      H = lichSu();
    A.tieng(acc >= 80 ? 'ok' : 'some');
    if (!cu || acc > cu.acc || (acc === cu.acc && s < cu.secs)) B[k] = { acc, secs: s };
    H[k] = (H[k] || []).concat({ acc, secs: s, hints: soGoiY, at: Date.now() }).slice(-30);
    tinhNgayHoc();
    setGiay(s);
    setXong({ acc, giay: s });
  };
  const moGoiY = () => {
    let k = 0;
    while (k < U.length && U[k] === T[k]) k++;
    let e = k;
    while (e < T.length && T[e] === ' ') e++;
    while (e < T.length && !/\s/.test(T[e])) e++;
    const tu = T.slice(k, e).trim(),
      lech = k < U.length;
    setSoGoiY(soGoiY + 1);
    setGoiY({ lech: lech ? k + 1 : 0, chu: tu || (lech ? T.slice(k, k + 12) : '') });
    o.current?.focus();
  };
  const dapAn = () => {
    if (goiY === 'dapan') {
      setGoiY(null);
      return;
    }
    setSoGoiY(soGoiY + 1);
    setGoiY('dapan');
  };
  const lamLai = () => {
    A.tts.stop();
    dungGio();
    t0.current = 0;
    setChay(false);
    setGo('');
    setGiay(0);
    setSoGoiY(0);
    setGoiY(null);
    setXong(null);
  };
  const ve = () => {
    sessionStorage.setItem(NHO_MUC, x.lv);
    di(A.url.write('copy'));
  };
  const baiSau = () => {
    const L = cungMuc(x.lv),
      y = L[(L.findIndex((z) => z.id === x.id) + 1) % L.length];
    if (biKhoa(y)) A.showModule('type');
    else di(A.url.write('copy', y.id));
  };

  return (
    <section className="card pad cp flex flex-col gap-3.5">
      <div className="row">
        <div>
          <button className="btn btn-sm b-o" data-backlist="" onClick={ve}>
            <Icon ve="back" />
            {' Danh sách'}
          </button>
        </div>
        <div className="inline-flex items-center gap-1.5 font-bold [font-variant-numeric:tabular-nums] text-18 px-3.5 py-1.5 rounded-full bg-soft2" aria-live="off">
          <Icon ve="clock" s={18} /> <span id="cp-time">{mmss(giay)}</span>
        </div>
      </div>
      <Html h={A.buddyChips()} />
      <div className="row" style={{ alignItems: 'flex-end' }}>
        <div>
          <div className="eyebrow">{`${x.sub} · Chép theo mẫu`}</div>
          <h2 style={{ fontSize: 20 }}>{x.title}</h2>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button className="btn b-o btn-sm" data-hint="" onClick={moGoiY}>
            <Icon ve="bulb" s={16} />
            {' Gợi ý'}
          </button>
          <button className="btn b-o btn-sm" data-showans="" onClick={dapAn}>
            <Icon ve="check" s={16} />
            {' Xem đáp án'}
          </button>
        </div>
      </div>
      <div id="cp-hint" className="cp-hint flex gap-2 items-start flex-wrap px-3.5 py-2.5 rounded-12 bg-[#FFF4D6] text-[#6B4A00] [&[hidden]]:hidden text-15" hidden={!goiY}>
        {goiY === 'dapan' ? (
          <>
            <b>Đáp án:</b>
            <div className="[flex-basis:100%] whitespace-pre-wrap text-16 leading-[1.6] text-ink">{x.text}</div>
          </>
        ) : goiY ? (
          <>
            <Icon ve="bulb" s={16} />
            {goiY.lech ? ` Bạn gõ lệch từ ký tự thứ ${goiY.lech}. Chữ đúng tiếp theo là: ` : ' Từ tiếp theo: '}
            <b>{goiY.chu}</b>
          </>
        ) : null}
      </div>
      <DoanMau T={T} U={U} />
      <div className="cp-bar flex items-center gap-3">
        <div className="bar">
          <i id="cp-prog" style={{ width: Math.round((n / T.length) * 100) + '%' }} />
        </div>
        <span id="cp-stat" className="muted">
          {`${n}/${T.length} ký tự` + (U || chay ? ` · ${n - dung} chỗ sai` : '')}
        </span>
      </div>
      <textarea
        id="cp-in"
        ref={o}
        className="cp-in"
        rows={x.lv === 'short' ? 2 : x.lv === 'para' ? 5 : 9}
        placeholder="Gõ lại đoạn mẫu ở đây..."
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        value={go}
        readOnly={!!xong}
        onChange={(e) => nhap(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'v') e.preventDefault();
        }}
      />
      <div id="cp-out">
        {xong ? <KetQua x={x} acc={xong.acc} giay={xong.giay} goiY={soGoiY} lamLai={lamLai} baiSau={baiSau} /> : null}
      </div>
    </section>
  );
}

function KetQua({
  x,
  acc,
  giay,
  goiY,
  lamLai,
  baiSau,
}: {
  x: BaiChep;
  acc: number;
  giay: number;
  goiY: number;
  lamLai: () => void;
  baiSau: () => void;
}) {
  const dinh = acc >= 95 && goiY === 0,
    kha = acc >= 80,
    loi = dinh
      ? giay < A.words(x.text) * 2
        ? 'Vừa nhanh vừa chuẩn, quá đỉnh luôn!'
        : 'Chép chuẩn từng chữ, giỏi lắm!'
      : acc >= 95
        ? 'Chuẩn rồi! Lần sau thử không dùng gợi ý nhé.'
        : kha
          ? 'Khá lắm rồi! Soát lại mấy chỗ tô vàng là chuẩn.'
          : 'Không sao đâu, chậm mà chắc. Thử lại lần nữa nhé, mình tin bạn làm được!';
  const L = lichSu()['copy:' + x.id] || [],
    g = L.map((h) => h.secs),
    nhanh = Math.min(...g),
    cham = Math.max(...g);
  return (
    <div className={'cp-res ' + (dinh ? 'ok' : kha ? 'mid' : 'no')}>
      <Be mood={dinh ? 'win' : kha ? 'ok' : 'sad'} s={72} />
      <div>
        <strong>{loi}</strong>
        <p className="bd-tease italic text-14 opacity-85 mt-1">
          <LoiBe kieu={dinh ? 'write' : kha ? 'ok' : 'tease'} hat={giay} />
        </p>
        <div className="chips" style={{ justifyContent: 'flex-start', marginTop: 8 }}>
          <span>{`Độ chính xác ${acc}%`}</span>
          <span>{`Thời gian ${mmss(giay)}`}</span>
          <span>{`${tocDo(x.text, giay)} từ/phút`}</span>
          {goiY ? <span>{`Dùng ${goiY} gợi ý`}</span> : null}
        </div>
      </div>
      {L.length ? (
        <div className="cp-cheer [flex-basis:100%] flex flex-col gap-2.5 pt-3 [border-top:1px_solid_color-mix(in_srgb,var(--ink)_10%,transparent)] [&_svg]:text-org [&_svg]:flex-none">
          <p>
            <SoVoiTruoc L={L} />
          </p>
          <div className="cp-recs grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">
            <O ten="Nhanh nhất" so={mmss(nhanh)} duoi={`${tocDo(x.text, nhanh)} từ/phút`} />
            <O ten="Chậm nhất" so={mmss(cham)} duoi={`${tocDo(x.text, cham)} từ/phút`} />
            <O ten="Chính xác nhất" so={Math.max(...L.map((h) => h.acc)) + '%'} duoi={'\u00a0'} />
            <O ten="Số lần chép" so={L.length} duoi="lần" />
          </div>
        </div>
      ) : null}
      <div className="cp-acts flex gap-2.5">
        <button className="btn b-o" data-again="" onClick={lamLai}>
          Làm lại
        </button>
        <button className="btn b-r" data-nextt="" onClick={baiSau}>
          {'Bài tiếp '}
          <Icon ve="next" s={16} />
        </button>
      </div>
    </div>
  );
}
/* So lượt vừa xong với các lượt trước của chính bài này */
function SoVoiTruoc({ L }: { L: LuotChep[] }) {
  const nay = L[L.length - 1],
    cu = L.slice(0, -1);
  if (!cu.length)
    return (
      <>
        <Icon ve="flame" s={16} />
        {` Đây là lần đầu bạn chép bài này. Bạn thử làm lại để phá kỷ lục ${mmss(nay.secs)} của chính mình nhé!`}
      </>
    );
  const truoc = cu[cu.length - 1],
    hon = truoc.secs - nay.secs,
    kyLuc = Math.min(...cu.map((h) => h.secs)),
    them = nay.acc > Math.max(...cu.map((h) => h.acc)) ? ` Độ chính xác cao nhất từ trước đến giờ (${nay.acc}%)!` : '';
  if (nay.secs < kyLuc)
    return (
      <>
        <Icon ve="flame" s={16} /> <b>Kỷ lục mới!</b>
        {` Nhanh hơn kỷ lục cũ ${kyLuc - nay.secs} giây.${them}`}
      </>
    );
  if (hon > 0)
    return (
      <>
        <Icon ve="bolt" s={16} />
        {' Nhanh hơn lần trước '}
        <b>{`${hon} giây`}</b>
        {`. Bạn tiến bộ rõ rồi!${them}`}
      </>
    );
  if (hon === 0)
    return (
      <>
        <Icon ve="bolt" s={16} />
        {` Bằng đúng lần trước. Giữ phong độ tốt lắm!${them}`}
      </>
    );
  return (
    <>
      <Icon ve="bulb" s={16} />
      {` Chậm hơn lần trước ${-hon} giây, nhưng ${nay.acc >= truoc.acc ? 'chính xác không kém' : 'không sao'}. Chậm mà chắc vẫn hơn!${them}`}
    </>
  );
}

dangKy('write', (id) => {
  let x = id ? A.copyTexts().find((y) => y.id === id) : undefined;
  if (x && biKhoa(x)) {
    A.lockedLink('type');
    x = undefined;
  }
  return {
    title: 'Luyện gõ nhanh',
    crumb: ['#/module', 'Module khác'],
    edit: () => '#/bai-chep',
    than: x ? <ChepBai x={x} /> : <DanhSach />,
  };
});
