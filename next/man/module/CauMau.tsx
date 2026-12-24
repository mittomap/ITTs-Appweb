import { useEffect, useRef, useState } from 'react';
import { A } from '../nen/app';
import { CuoiBai, DauTrang, Icon, KetQuaCau, KhungModule, NhanKhoa } from '../nen/chung';
import { dangKy, di, tinhNgayHoc, useChan, useDuLieu } from '../nen/man';

/* Câu mẫu Writing: danh sách nhóm, xem 6 câu của nhóm, rồi ghép 4 câu bất kỳ. Dữ liệu: A.PHRASES; số câu ghép đúng cao nhất: store.phraseBest */
const GOC = '#/module/cau-mau',
  SO_CAU = 4;
const diem = () => {
  const s = A.store.get();
  return (s.phraseBest = s.phraseBest || {});
};
const xao = <T,>(a: T[]) => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
/* Chia câu thành 4 đến 5 cụm để ghép */
const chia = (s: string) => {
  const w = s.split(' '),
    n = Math.ceil(w.length / (w.length > 12 ? 5 : 4)),
    ra: string[] = [];
  for (let i = 0; i < w.length; i += n) ra.push(w.slice(i, i + n).join(' '));
  return ra;
};
type Cau = { mau: string; nghia: string; cum: string[]; kho: number[] };
const deMoi = (p: [string, string, string][]): Cau[] =>
  xao(p)
    .slice(0, SO_CAU)
    .map(([mau, nghia]) => {
      const cum = chia(mau);
      return { mau, nghia, cum, kho: xao(cum.map((_, i) => i)) };
    });

function DanhSach() {
  useDuLieu();
  return (
    <div className="stack">
      <DauTrang
        tren="Module · Câu mẫu Writing"
        ten="Câu mẫu nên biết cho thư và bài luận"
        phu={`${A.PHRASES.length} nhóm, mỗi nhóm có 6 câu mẫu kèm nghĩa và cách dùng. Học xong, bạn làm bài ghép câu để nhớ lâu hơn.`}
      />
      <KhungModule
        id="phrase"
        thu={`${A.MODULES.phrase.trial} nhóm đầu`}
        moi={`miễn phí. Mở khóa cả ${A.PHRASES.length} nhóm với giá ${A.money(A.MODULES.phrase.price)}.`}
      />
      <div className="grid g-other">
        {A.PHRASES.map((x, i) => {
          const khoa = A.modLocked('phrase', i),
            b = diem()[x.id];
          return (
            <button
              key={x.id}
              className={'card ph-set' + (khoa ? ' locked' : '')}
              {...(khoa ? { 'data-buymod': 'phrase' } : { 'data-go': `${GOC}/${x.id}`, onClick: () => di(`${GOC}/${x.id}`) })}
            >
              <span className="row">
                <span className="tag t-gray">{x.use}</span>
                {khoa ? (
                  <NhanKhoa />
                ) : b != null ? (
                  <span className="tag t-grn">
                    <Icon ve="check" s={12} />
                    {` Ghép đúng ${b}/4`}
                  </span>
                ) : (
                  <span className="tag t-gray">6 câu</span>
                )}
              </span>
              <b>{`Nhóm ${i + 1} · ${x.name}`}</b>
              <small className="muted">{x.p[0][0]}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MotNhom({ so }: { so: number }) {
  const nhom = A.PHRASES[so],
    [de, setDe] = useState<Cau[] | null>(null),
    [luot, setLuot] = useState(0);
  useEffect(() => () => A.tts.stop(), []);
  const lam = () => {
    setDe(deMoi(nhom.p));
    setLuot(luot + 1);
  };
  if (de)
    return (
      <div className="stack">
        <GhepCau key={luot} de={de} so={so} xem={() => setDe(null)} lamLai={lam} />
      </div>
    );
  return (
    <div className="stack">
      <section className="card pad stack">
        <div className="row">
          <button className="btn btn-sm b-o" data-act="back" onClick={() => di(GOC)}>
            <Icon ve="back" />
            {' Danh sách'}
          </button>
          <span className="muted">{`Nhóm ${so + 1} · ${nhom.name} · ${nhom.use}`}</span>
        </div>
        <ul className="ph-list">
          {nhom.p.map(([mau, nghia, dung]) => (
            <li key={mau}>
              <div>
                <b>{mau}</b>
                <span>{nghia}</span>
              </div>
              <div className="ph-act">
                <span className="tag t-gray">{dung}</span>
                <button className="nt-ib" data-say={mau} aria-label="Nghe câu" onClick={() => A.tts.play(mau)}>
                  <Icon ve="ear" s={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="chips">
          <button className="btn b-r" data-act="ex" onClick={lam}>
            {'Làm bài ghép câu '}
            <Icon ve="next" s={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

function GhepCau({ de, so, xem, lamLai }: { de: Cau[]; so: number; xem: () => void; lamLai: () => void }) {
  const [i, setI] = useState(0),
    [dung, setDung] = useState(0),
    [ghep, setGhep] = useState<number[]>([]),
    [ra, setRa] = useState<'ok' | 'no' | null>(null),
    hen = useRef(0);
  useChan(i < de.length && (i > 0 || ghep.length) ? 'Bạn đang làm dở bài ghép câu. Nếu thoát ra, lượt này sẽ không được tính.' : null);
  useEffect(() => () => clearTimeout(hen.current), []);
  if (i >= de.length) {
    const sau = so + 1,
      baiSau = () => {
        if (A.modLocked('phrase', sau)) A.showModule('phrase');
        else di(`${GOC}/${A.PHRASES[sau].id}`);
      };
    return (
      <CuoiBai dung={dung} ten={`Ghép đúng ${dung}/4 câu`} moc={dung >= 3 ? ['win', 'win'] : dung >= 2 ? ['ok', 'ok'] : ['meh', 'meh']}>
        <button className="btn b-o" data-act="learn" onClick={xem}>
          Xem lại câu mẫu
        </button>
        <button className="btn b-o" data-act="ex" onClick={lamLai}>
          Làm lại
        </button>
        {sau < A.PHRASES.length ? (
          <button className="btn b-r" data-act="nextset" onClick={baiSau}>
            {'Nhóm tiếp '}
            <Icon ve="next" s={16} />
          </button>
        ) : null}
      </CuoiBai>
    );
  }
  const c = de[i],
    cauGhep = ghep.map((k) => c.cum[k]).join(' ');
  const kiemTra = () => {
    const ok = cauGhep === c.mau;
    setRa(ok ? 'ok' : 'no');
    if (ok) setDung(dung + 1);
    tinhNgayHoc();
    if (A.tieng(ok ? 'ok' : 'no')) hen.current = window.setTimeout(() => A.tts.play(c.mau), 500);
    else A.tts.play(c.mau); /* đọc câu mẫu sau tiếng báo, không đè lên nhau */
  };
  const sangCau = () => {
    clearTimeout(hen.current);
    setI(i + 1);
    setGhep([]);
    setRa(null);
    if (i + 1 >= de.length) {
      const D = diem(),
        id = A.PHRASES[so].id;
      D[id] = Math.max(D[id] || 0, dung);
      A.store.save();
    }
  };
  return (
    <section className="card pad stack ph-ex">
      <div className="row">
        <button className="btn btn-sm b-o" data-act="learn" onClick={xem}>
          <Icon ve="back" />
          {' Câu mẫu'}
        </button>
        <span className="muted">{`Ghép câu ${i + 1}/4`}</span>
      </div>
      <div className="bar" style={{ height: 8 }}>
        <i style={{ width: i * 25 + '%' }} />
      </div>
      <p className="ph-vi">{c.nghia}</p>
      <div className={'ph-built' + (ra ? ' ' + ra : '')} aria-live="polite">
        {ghep.length ? (
          ghep.map((k, j) => (
            <button key={k} className="ph-chip on" data-un={j} disabled={!!ra} onClick={() => setGhep(ghep.filter((x) => x !== k))}>
              {c.cum[k]}
            </button>
          ))
        ) : (
          <span className="muted">Bấm các cụm bên dưới theo đúng thứ tự</span>
        )}
      </div>
      <div className="ph-pool">
        {c.kho
          .filter((k) => !ghep.includes(k))
          .map((k) => (
            <button key={k} className="ph-chip" data-pick={k} disabled={!!ra} onClick={() => setGhep((g) => (g.includes(k) ? g : [...g, k]))}>
              {c.cum[k]}
            </button>
          ))}
      </div>
      {ra ? (
        <>
          <KetQuaCau dung={ra === 'ok'} hat={i}>
            {ra === 'ok' ? 'Chính xác: ' : 'Câu đúng: '}
            <b>{c.mau}</b>
          </KetQuaCau>
          <div className="chips">
            <button className="btn b-r" data-act="exnext" onClick={sangCau}>
              {'Tiếp '}
              <Icon ve="next" s={16} />
            </button>
          </div>
        </>
      ) : (
        <div className="chips">
          <button className="btn b-o" data-act="clear" disabled={!ghep.length} onClick={() => setGhep([])}>
            Xóa
          </button>
          <button className="btn b-r" data-act="check" disabled={ghep.length !== c.cum.length} onClick={kiemTra}>
            Kiểm tra
          </button>
        </div>
      )}
      <span className="vh">{cauGhep}</span>
    </section>
  );
}

dangKy('phrases', (id) => {
  let so = id ? A.PHRASES.findIndex((x) => x.id === id) : -1;
  if (id && so < 0) return null;
  if (id && A.modLocked('phrase', so)) {
    A.lockedLink('phrase');
    so = -1;
  }
  return so < 0
    ? { title: 'Câu mẫu Writing', crumb: ['#/module', 'Module khác'], edit: () => '#/cau-mau', than: <DanhSach /> }
    : { title: 'Câu mẫu · ' + A.PHRASES[so].name, crumb: [GOC, 'Câu mẫu Writing'], edit: () => '#/cau-mau', than: <MotNhom so={so} /> };
});
