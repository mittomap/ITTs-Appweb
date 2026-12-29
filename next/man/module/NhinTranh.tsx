import { useEffect, useRef, useState } from 'react';
import { A } from '../nen/app';
import { CuoiBai, DauTrang, Icon, KetQuaCau, KhungModule, kieu, NhanKhoa, TocDoDoc } from '../nen/chung';
import { dangKy, di, tinhNgayHoc, useChan, useDuLieu } from '../nen/man';

/* Nhìn tranh gõ từ vựng: danh sách bài, rồi 8 hình mỗi bài. Bài: A.PIC_SETS; điểm cao nhất: store.picBest */
const GOC = '#/module/nhin-tranh',
  chuan = (x: string) => x.trim().toLowerCase().replace(/\s+/g, ' ');
const diem = () => {
  const s = A.store.get();
  return (s.picBest = s.picBest || {});
};

function DanhSach() {
  useDuLieu();
  return (
    <div className="stack">
      <DauTrang
        tren="Module · Nhìn tranh gõ từ vựng"
        ten="Nhìn hình, gõ đúng từ tiếng Anh"
        phu="Mỗi bài có 8 từ cùng chủ đề, bạn gõ xong thì bấm Enter. Nếu chưa nhớ ra, bạn bấm Gợi ý để mở từng chữ cái."
      />
      <KhungModule
        id="pic"
        thu={`${A.MODULES.pic.trial} bài đầu`}
        moi={`miễn phí. Mở khóa cả ${A.PIC_SETS.length} bài với giá ${A.money(A.MODULES.pic.price)}.`}
      />
      <div className="luoi g-other">
        {A.PIC_SETS.map((s, i) => {
          const khoa = A.modLocked('pic', i),
            b = diem()[s.id];
          return (
            <button
              key={s.id}
              className={'card pic-set' + (khoa ? ' locked' : '')}
              {...(khoa ? { 'data-buymod': 'pic' } : { 'data-set': s.id, onClick: () => di(`${GOC}/${s.id}`) })}
            >
              <span className="pic-row flex gap-2">
                {s.words.slice(0, 4).map((w) => (
                  <span key={w[1]}>{w[0]}</span>
                ))}
              </span>
              <span className="row">
                <b>{`Bài ${i + 1} · ${s.name}`}</b>
                {khoa ? (
                  <NhanKhoa />
                ) : b != null ? (
                  <span className="tag t-grn">
                    <Icon ve="check" s={12} />
                    {` ${b}/8`}
                  </span>
                ) : (
                  <span className="tag t-gray">8 từ</span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function LamBai({ so }: { so: number }) {
  const bai = A.PIC_SETS[so],
    [cau, setCau] = useState(0),
    [go, setGo] = useState(''),
    [mo, setMo] = useState(0),
    [kq, setKq] = useState<boolean[]>([]),
    [ra, setRa] = useState<'ok' | 'no' | null>(null);
  const o = useRef<HTMLInputElement>(null),
    tiep = useRef<HTMLButtonElement>(null),
    het = cau >= bai.words.length,
    dap = het ? '' : bai.words[cau][1];
  useChan(!het && (cau > 0 || go) ? 'Bạn đang làm dở bộ từ này. Nếu thoát ra, kết quả lượt này sẽ không được lưu.' : null);
  useEffect(() => {
    (ra ? tiep : o).current?.focus();
  }, [cau, ra, mo]);
  useEffect(() => () => A.tts.stop(), []);

  const kiemTra = () => {
    const dung = chuan(go) === dap;
    setKq((k) => [...k, dung && mo === 0]);
    setRa(dung ? 'ok' : 'no');
    A.tieng(dung ? 'ok' : 'no');
    tinhNgayHoc();
    A.tts.play(dap, null);
  };
  const goiY = () => {
    const n = Math.min(mo + 1, dap.length);
    setMo(n);
    setGo(dap.slice(0, n));
  };
  const sangCau = () => {
    setCau(cau + 1);
    setGo('');
    setMo(0);
    setRa(null);
    if (cau + 1 >= bai.words.length) {
      const D = diem();
      D[bai.id] = Math.max(D[bai.id] || 0, kq.filter(Boolean).length);
      A.store.save();
    }
  };
  const lamLai = () => {
    setCau(0);
    setGo('');
    setMo(0);
    setRa(null);
    setKq([]);
  };
  const baiSau = () => {
    if (A.modLocked('pic', so + 1)) A.showModule('pic');
    else di(`${GOC}/${A.PIC_SETS[so + 1].id}`);
  };

  if (het) {
    const n = kq.filter(Boolean).length;
    return (
      <div className="stack">
        <CuoiBai
          dung={n}
          ten={`Đúng ${n}/8 từ`}
          moc={n >= 7 ? ['win', 'win'] : n >= 5 ? ['ok', 'ok'] : ['sad', 'meh']}
          giua={
            <div className="pic-sum flex flex-wrap gap-2 justify-center">
              {bai.words.map((w, i) => (
                <span key={w[1]} className={kq[i] ? 'ok' : 'no'}>
                  {w[0] + ' '}
                  <b>{w[1]}</b>
                </span>
              ))}
            </div>
          }
        >
          <button className="btn b-o" data-act="back" onClick={() => di(GOC)}>
            Danh sách bài
          </button>
          <button className="btn b-o" data-act="again" onClick={lamLai}>
            Làm lại
          </button>
          {so + 1 < A.PIC_SETS.length ? (
            <button className="btn b-r" data-act="nextset" onClick={baiSau}>
              {'Bài tiếp '}
              <Icon ve="next" s={16} />
            </button>
          ) : null}
        </CuoiBai>
      </div>
    );
  }
  const [hinh, , nghia] = bai.words[cau];
  return (
    <div className="stack">
      <section className="card pad pic-q flex flex-col gap-3.5 items-center text-center max-w-[620px] w-full mx-auto my-0">
        <div className="row">
          <button className="btn btn-sm b-o" data-act="back" onClick={() => di(GOC)}>
            <Icon ve="back" />
            {' Danh sách'}
          </button>
          <span className="muted">{`Bài ${so + 1} · ${bai.name} · ${cau + 1}/8`}</span>
        </div>
        <div className="bar" style={{ height: 10 }}>
          <i style={{ width: Math.round((cau / 8) * 100) + '%' }} />
        </div>
        <div className="pic-art" role="img" aria-label={'Hình minh họa: ' + nghia}>
          {hinh}
        </div>
        <p className="muted m-0">
          {'Nghĩa: '}
          <b>{nghia}</b>
          {` · ${dap.replace(/ /g, '').length} chữ cái`}
        </p>
        <div className="pic-boxes flex gap-1.5 flex-wrap justify-center max-520:[&_i]:w-6 max-520:[&_i]:h-8 max-520:[&_i]:text-17" aria-hidden="true">
          {dap.split('').map((c, i) => (c === ' ' ? <i key={i} className="sp" /> : <i key={i}>{i < mo || ra ? c : ''}</i>))}
        </div>
        <input
          id="pic-in"
          ref={o}
          className={'pic-in ' + (ra || '')}
          value={go}
          readOnly={!!ra}
          onChange={(e) => setGo(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !ra && go.trim()) {
              e.preventDefault();
              kiemTra();
            }
          }}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Gõ từ tiếng Anh…"
          aria-label="Gõ từ tiếng Anh cho hình"
        />
        {ra ? (
          <KetQuaCau dung={ra === 'ok'} hat={cau}>
            {ra === 'ok' ? 'Chính xác: ' : 'Đáp án: '}
            <b>{dap}</b>
          </KetQuaCau>
        ) : null}
        <div className="chips">
          {ra ? (
            <button ref={tiep} className="btn b-r" data-act="next" onClick={sangCau}>
              {'Tiếp tục '}
              <Icon ve="next" s={16} />
            </button>
          ) : (
            <>
              <button className="btn b-o" data-act="hint" onClick={goiY}>
                <Icon ve="bulb" s={16} />
                {' Gợi ý'}
              </button>
              <button className="btn b-o" data-act="say" onClick={() => A.tts.play(dap, null)}>
                <Icon ve="ear" s={16} />
                {' Nghe'}
              </button>
              <TocDoDoc />
              <button className="btn b-r" data-act="check" onClick={kiemTra}>
                Kiểm tra
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

dangKy('pic', (id) => {
  let so = id ? A.PIC_SETS.findIndex((s) => s.id === id) : -1;
  if (so >= 0 && A.modLocked('pic', so)) {
    A.lockedLink('pic');
    so = -1;
  }
  return {
    title: 'Nhìn tranh gõ từ vựng',
    crumb: ['#/module', 'Module khác'],
    edit: () => '#/nhin-tranh',
    than: so < 0 ? <DanhSach /> : <LamBai so={so} />,
  };
});
