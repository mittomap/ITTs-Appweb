import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { A, mmss, type BaiChep, type LuotChep } from '../nen/app';
import { Be, DauTrang, Icon, KhungModule, LoiBe, NhanKhoa, TocDoDoc } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, di, tinhNgayHoc, useChan, useDuLieu, useGiuCho } from '../nen/man';

/* Luyện gõ nhanh (copy) và Nghe chép chính tả (dict): cùng kho bài A.copyTexts(), cùng cách tính.
   Lưu: store.copyBest['cách:bài'] kết quả tốt nhất, store.copyHist['cách:bài'] 30 lượt gần nhất */
type Cach = 'copy' | 'dict';
const MUC = [
    ['short', 'Câu ngắn'],
    ['para', 'Đoạn văn'],
    ['essay', 'Bài viết'],
  ] as const,
  NHO_MUC = 'itts-write-lv';
const maMod = (c: Cach) => (c === 'dict' ? 'dict' : 'type');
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
const biKhoa = (c: Cach, x: BaiChep) =>
  A.modLocked(
    maMod(c),
    cungMuc(x.lv).findIndex((y) => y.id === x.id),
  );
const demDung = (T: string, U: string) => {
  let n = 0;
  for (let i = 0; i < T.length && i < U.length; i++) if (U[i] === T[i]) n++;
  return n;
};

/* ---------- Danh sách bài ---------- */
function DanhSach({ cach }: { cach: Cach }) {
  useDuLieu();
  const [muc, setMuc] = useState<string>(() => sessionStorage.getItem(NHO_MUC) || 'short'),
    giu = useGiuCho(),
    id = maMod(cach),
    nghe = cach === 'dict',
    bai = A.copyTexts();
  const L = bai.filter((x) => x.lv === muc),
    khoa = L.filter((_, i) => A.modLocked(id, i)),
    mo = L.filter((_, i) => !A.modLocked(id, i));
  return (
    <>
      <DauTrang
        tren={'Module · ' + (nghe ? 'Nghe chép chính tả' : 'Luyện gõ nhanh')}
        ten={nghe ? 'Nghe và gõ lại thật chuẩn' : 'Chép lại câu mẫu thật nhanh, thật chuẩn'}
        phu={
          <>
            {(nghe ? 'Bấm loa, nghe rồi gõ lại. ' : '') + 'Chữ bạn gõ đúng có màu '}
            <b style={{ color: 'var(--grnI)' }}>xanh</b>
            {', chữ sai có màu '}
            <b className="tx-amb">vàng</b>. Đồng hồ chạy khi bạn bắt đầu gõ.
          </>
        }
      />
      <TongKet cach={cach} bai={bai} />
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
      <div className="grid g-other">
        {mo.map((x) => (
          <TheBai key={x.id} x={x} cach={cach} />
        ))}
      </div>
      {khoa.length ? (
        <details className="card pad cp-lock">
          <summary>
            <b>{A.uiTx('cpLocked', { n: khoa.length })}</b>
          </summary>
          <div className="grid g-other">
            {khoa.slice(0, 30).map((x) => (
              <button key={x.id} className="card cp-item locked" data-buymod={id}>
                <span className="row">
                  <b>{x.title}</b>
                  <NhanKhoa />
                </span>
                <small className="muted">{x.sub}</small>
                {nghe ? null : <p>{x.text.slice(0, 60) + '…'}</p>}
              </button>
            ))}
          </div>
        </details>
      ) : null}
    </>
  );
}
function TheBai({ x, cach }: { x: BaiChep; cach: Cach }) {
  const k = cach + ':' + x.id,
    b = tot()[k],
    n = (lichSu()[k] || []).length;
  return (
    <button className="card cp-item" data-pick={x.id} onClick={() => di(A.url.write(cach, x.id))}>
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
      {cach === 'dict' ? (
        <p className="cp-ear">
          <Icon ve="volume" s={18} />
          {' ' + A.uiTx('cpEar')}
        </p>
      ) : (
        <p>{x.text.slice(0, 110) + (x.text.length > 110 ? '…' : '')}</p>
      )}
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
function TongKet({ cach, bai }: { cach: Cach; bai: BaiChep[] }) {
  const L = Object.entries(lichSu()).filter(([k]) => k.startsWith(cach + ':'));
  if (!L.length) return null;
  let cao = 0,
    ten = '',
    luot = 0,
    tong = 0;
  L.forEach(([k, H]) => {
    const x = bai.find((y) => cach + ':' + y.id === k);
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
    <section className="cp-stats">
      <O ten="Tốc độ cao nhất" so={`${cao} từ/phút`} duoi={ten} />
      <O ten="Bài đã chép" so={L.length} duoi={`${luot} lượt`} />
      <O ten="Chính xác trung bình" so={`${Math.round(tong / Math.max(luot, 1))}%`} duoi={cach === 'dict' ? 'Nghe chép' : 'Chép theo mẫu'} />
    </section>
  );
}

/* ---------- Chép một bài ---------- */
/* Đoạn mẫu tô màu từng chữ. mo: số chữ đầu được mở ở bài nghe chép (nhờ gợi ý) */
const DoanMau = memo(function DoanMau({ T, U, nghe, mo }: { T: string; U: string; nghe: boolean; mo: number }) {
  return (
    <div className="cp-model" id="cp-model" aria-label="Đoạn mẫu">
      {T.split('').map((c, i) => {
        const ch = c === '\n' ? '↵\n' : c;
        if (i < U.length)
          return (
            <span key={i} className={U[i] === c ? 'c-ok' : 'c-no'}>
              {ch}
            </span>
          );
        const an = nghe && i >= mo && /[A-Za-z0-9]/.test(c);
        return (
          <span key={i} className={(i === U.length ? 'c-cur' : '') + (an ? ' c-hid' : i < mo && nghe ? ' c-hint' : '')}>
            {an ? '•' : ch}
          </span>
        );
      })}
    </div>
  );
});
type GoiY = { lech: number; chu: string } | 'dapan' | null;

function ChepBai({ x, cach }: { x: BaiChep; cach: Cach }) {
  const nghe = cach === 'dict',
    T = chuan(x.text),
    [go, setGo] = useState(''),
    [giay, setGiay] = useState(0),
    [mo, setMo] = useState(0),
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
  /* Bắt đầu tính giờ khi bấm Nghe hoặc khi gõ chữ đầu tiên */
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
      k = cach + ':' + x.id,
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
    setMo(Math.max(mo, e));
    setGoiY({ lech: lech ? k + 1 : 0, chu: tu || (lech ? T.slice(k, k + 12) : '') });
    o.current?.focus();
  };
  const dapAn = () => {
    if (goiY === 'dapan') {
      setGoiY(null);
      return;
    }
    setSoGoiY(soGoiY + 1);
    setMo(T.length);
    setGoiY('dapan');
  };
  const lamLai = () => {
    A.tts.stop();
    dungGio();
    t0.current = 0;
    setChay(false);
    setGo('');
    setGiay(0);
    setMo(0);
    setSoGoiY(0);
    setGoiY(null);
    setXong(null);
  };
  const ve = () => {
    sessionStorage.setItem(NHO_MUC, x.lv);
    di(A.url.write(cach));
  };
  const baiSau = () => {
    const L = cungMuc(x.lv),
      y = L[(L.findIndex((z) => z.id === x.id) + 1) % L.length];
    if (biKhoa(cach, y)) A.showModule(maMod(cach));
    else di(A.url.write(cach, y.id));
  };

  return (
    <section className="card pad cp">
      <div className="row">
        <div>
          <button className="btn btn-sm b-o" data-backlist="" onClick={ve}>
            <Icon ve="back" />
            {' Danh sách'}
          </button>
        </div>
        <div className="cp-time" aria-live="off">
          <Icon ve="clock" s={18} /> <span id="cp-time">{mmss(giay)}</span>
        </div>
      </div>
      <Html h={A.buddyChips()} />
      <div className="row" style={{ alignItems: 'flex-end' }}>
        <div>
          <div className="eyebrow">{`${x.sub} · ${nghe ? 'Nghe chép chính tả' : 'Chép theo mẫu'}`}</div>
          <h2 style={{ fontSize: 20 }}>{x.title}</h2>
        </div>
        <div className="row" style={{ gap: 8 }}>
          {nghe ? (
            <>
              <button
                className="btn b-o btn-sm"
                data-listen=""
                onClick={() => {
                  batGio();
                  A.tts.play(T.replace(/\n+/g, ' '), null);
                }}
              >
                <Icon ve="ear" s={16} />
                {' Nghe' + (A.tts.ok ? '' : ' (trình duyệt chưa hỗ trợ)')}
              </button>
              <TocDoDoc cls="sm" />
            </>
          ) : null}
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
      <div id="cp-hint" className="cp-hint" hidden={!goiY}>
        {goiY === 'dapan' ? (
          <>
            <b>Đáp án:</b>
            <div className="cp-ans">{x.text}</div>
          </>
        ) : goiY ? (
          <>
            <Icon ve="bulb" s={16} />
            {goiY.lech ? ` Bạn gõ lệch từ ký tự thứ ${goiY.lech}. Chữ đúng tiếp theo là: ` : ' Từ tiếp theo: '}
            <b>{goiY.chu}</b>
          </>
        ) : null}
      </div>
      <DoanMau T={T} U={U} nghe={nghe} mo={mo} />
      <div className="cp-bar">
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
        {xong ? <KetQua x={x} cach={cach} acc={xong.acc} giay={xong.giay} goiY={soGoiY} lamLai={lamLai} baiSau={baiSau} /> : null}
      </div>
    </section>
  );
}

function KetQua({
  x,
  cach,
  acc,
  giay,
  goiY,
  lamLai,
  baiSau,
}: {
  x: BaiChep;
  cach: Cach;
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
  const L = lichSu()[cach + ':' + x.id] || [],
    g = L.map((h) => h.secs),
    nhanh = Math.min(...g),
    cham = Math.max(...g);
  return (
    <div className={'cp-res ' + (dinh ? 'ok' : kha ? 'mid' : 'no')}>
      <Be mood={dinh ? 'win' : kha ? 'ok' : 'sad'} s={72} />
      <div>
        <strong>{loi}</strong>
        <p className="bd-tease">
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
        <div className="cp-cheer">
          <p>
            <SoVoiTruoc L={L} />
          </p>
          <div className="cp-recs">
            <O ten="Nhanh nhất" so={mmss(nhanh)} duoi={`${tocDo(x.text, nhanh)} từ/phút`} />
            <O ten="Chậm nhất" so={mmss(cham)} duoi={`${tocDo(x.text, cham)} từ/phút`} />
            <O ten="Chính xác nhất" so={Math.max(...L.map((h) => h.acc)) + '%'} duoi={'\u00a0'} />
            <O ten="Số lần chép" so={L.length} duoi="lần" />
          </div>
        </div>
      ) : null}
      <div className="cp-acts">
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

dangKy('write', (c, id) => {
  const cach: Cach = c === 'dict' ? 'dict' : 'copy';
  let x = id ? A.copyTexts().find((y) => y.id === id) : undefined;
  if (x && biKhoa(cach, x)) {
    A.lockedLink(maMod(cach));
    x = undefined;
  }
  return {
    title: cach === 'dict' ? 'Nghe chép chính tả' : 'Luyện gõ nhanh',
    crumb: ['#/module', 'Module khác'],
    edit: () => '#/bai-chep',
    than: x ? <ChepBai x={x} cach={cach} /> : <DanhSach cach={cach} />,
  };
});
