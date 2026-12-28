import { Fragment, useState } from 'react';
import { A, chu, type Topic } from '../nen/app';
import { AnhKho, DauTrang, Icon, KhungModule, NhanKho, TocDoDoc } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';

/* Bộ sưu tập từ vựng: lưới topic và bảng từ của một topic. Sổ tay của tôi: store.notebook[từ] = id topic */
const so = () => {
  const s = A.store.get();
  return (s.notebook = s.notebook || {});
};
const Cong = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const Loa = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" />
    <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
  </svg>
);

let locNho = 'all',
  timNho = ''; /* giữ mức đang lọc, chữ đang tìm khi vào một topic rồi quay ra */
const CAP = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
function DanhSach() {
  useDuLieu();
  const [loc, setLoc] = useState(locNho),
    [tim, setTim] = useState(timNho),
    giu = useGiuCho(),
    luu = new Set(A.VTOPICS.flatMap((x) => x.words.map((w) => w[0]!)).filter((w) => so()[w])).size /* từ của bộ cũ không còn trong kho thì Sổ tay cũng không hiện */,
    q = tim.trim().toLowerCase(),
    /* tìm theo tên chủ đề hoặc theo một từ (tiếng Anh, tiếng Việt) có trong chủ đề */
    khop = (t: Topic) => t.name.toLowerCase().includes(q) || t.words.some((w) => w[0]!.toLowerCase().startsWith(q) || (q.length > 1 && w[5]!.toLowerCase().includes(q))),
    ds = A.VTOPICS.map((t, i) => ({ t, i })).filter(({ t }) => (loc === 'all' || t.level === loc) && (!q || khop(t)));
  if (q) ds.sort((a, b) => Number(b.t.name.toLowerCase().includes(q)) - Number(a.t.name.toLowerCase().includes(q))); /* trùng tên chủ đề đứng trước */
  const P = A.pager('vtopics', ds, { per: 12, key: loc + q });
  return (
    <div className="stack vt">
      <DauTrang
        ten={`${A.VTOPICS.length} chủ đề từ vựng`}
        phu={chu('vtS', 'Xếp từ A1 tới C2. Mỗi từ có phiên âm, nghĩa và câu ví dụ.')}
        ben={
          <a className="btn b-o" href="#/module/tu-vung/so-tay">
            <Icon ve="cards" s={16} />
            {' Sổ tay của tôi' + (luu ? ` (${luu})` : '')}
          </a>
        }
      />
      <KhungModule
        id="vocab"
        thu={`${A.MODULES.vocab.trial} topic đầu`}
        moi={`miễn phí. Mở khóa cả ${A.VTOPICS.length} topic với giá ${A.money(A.MODULES.vocab.price)}. Sổ tay của tôi luôn dùng miễn phí.`}
      />
      <div className="row v-tools">
        <div className="filters" role="group" aria-label="Trình độ">
          {['all', ...CAP].map((k) => {
            const n = k === 'all' ? A.VTOPICS.length : A.VTOPICS.filter((t) => t.level === k).length;
            return n ? (
              <button key={k} data-lvl={k} aria-pressed={loc === k} onClick={(e) => giu(e.currentTarget, () => setLoc((locNho = k)))}>
                {(k === 'all' ? 'Tất cả' : k) + ' '}
                <small>{n}</small>
              </button>
            ) : null;
          })}
        </div>
        <input
          className="v-search"
          type="search"
          placeholder={chu('vtFind', 'Tìm chủ đề hoặc từ')}
          aria-label={chu('vtFind', 'Tìm chủ đề hoặc từ')}
          value={tim}
          onChange={(e) => setTim((timNho = e.target.value))}
        />
      </div>
      <div className="vt-grid" data-pgl="vtopics">
        {P.rows.map(({ t, i }) => {
          const n = t.words.filter((w) => so()[w[0]!]).length,
            N = t.words.length,
            khoa = A.modLocked('vocab', i);
          return (
            <a key={t.id} className={'vt-card' + (khoa ? ' locked' : '')} href={'#/module/tu-vung/' + t.id} data-buymod={khoa ? 'vocab' : undefined}>
              <div className="vt-img">
                <AnhKho u={t.img} w={640} cls="vt-cover" />
                {t.level ? <span className="vt-lvl">{t.level}</span> : null}
                {khoa ? (
                  <span className="vt-lock">
                    <Icon ve="lock" s={14} />
                    {' Mua để mở'}
                  </span>
                ) : null}
              </div>
              <div className="vt-body">
                <h3>{t.name}</h3>
                <NhanKho k="VTOPICS" x={t} />
                <div className="vt-prog">
                  <span className="vt-bar">
                    <i style={{ width: Math.round((n / N) * 100) + '%' }} />
                  </span>
                  <span>{`${n}/${N}`}</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
      {ds.length ? null : (
        <section className="card pad empty">
          <p className="muted">{A.uiTx('vtNone', { q: tim.trim() })}</p>
        </section>
      )}
      <Html h={P.html} />
    </div>
  );
}

function MotTopic({ t }: { t: Topic }) {
  const ve = useDuLieu(),
    giu = useGiuCho(),
    S = so(),
    n = t.words.filter((w) => S[w[0]]).length,
    du = n === t.words.length,
    nhanDu = du ? 'Bỏ tất cả khỏi sổ tay' : 'Thêm tất cả vào sổ tay';
  const doi = (w: string, nut: Element) => {
    const K = so();
    if (K[w]) delete K[w];
    else {
      K[w] = t.id;
      A.toast(`Đã thêm "${w}" vào sổ tay`);
    }
    A.store.save();
    giu(nut, ve);
  };
  const doiHet = (nut: Element) => {
    const K = so();
    t.words.forEach((w) => {
      if (du) delete K[w[0]];
      else K[w[0]] = t.id;
    });
    A.store.save();
    A.toast(du ? 'Đã bỏ cả topic khỏi sổ tay' : `Đã thêm ${t.words.length} từ vào sổ tay`);
    giu(nut, ve);
  };
  const trong = <span className="muted">–</span>;
  return (
    <div className="stack vt">
      <DauTrang
        dau={<AnhKho u={t.img} w={256} cls="vt-hd" />}
        ten={
          <>
            {t.name + ' '}
            <NhanKho k="VTOPICS" x={t} />
          </>
        }
        phu={`${t.level ? 'Trình độ ' + t.level + ' · ' : ''}${t.words.length} từ · Đã lưu ${n}/${t.words.length} vào sổ tay`}
        ben={
          <>
            <TocDoDoc />
            <a className="btn b-o" href="#/module/tu-vung/so-tay">
              <Icon ve="cards" s={16} />
              {' Sổ tay của tôi'}
            </a>
          </>
        }
      />
      <div className="vt-table-wrap" tabIndex={0} aria-label="Bảng từ vựng">
        <table className="vt-table">
          <thead>
            <tr>
              <th className="c-add">
                <button
                  className={'vt-plus head' + (du ? ' on' : '')}
                  data-nball=""
                  aria-label={nhanDu}
                  title={nhanDu}
                  onClick={(e) => doiHet(e.currentTarget)}
                >
                  {du ? <Icon ve="check" s={18} /> : <Cong />}
                </button>
              </th>
              {['Từ', 'Hình', 'Nghĩa tiếng Anh', 'Nghĩa tiếng Việt', 'Cấp độ', 'Trái nghĩa', 'Đồng nghĩa', 'Ví dụ'].map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.words.map(([w, loai, ipa, hinh, en, vi, muc, trai, dong, vd], i) => {
              const co = !!S[w];
              return (
                <tr key={i} className={co ? 'on' : ''}>
                  <td className="c-add">
                    <button
                      className={'vt-plus' + (co ? ' on' : '')}
                      data-nb={w}
                      aria-pressed={co}
                      aria-label={`${co ? 'Bỏ khỏi' : 'Thêm vào'} sổ tay: ${w}`}
                      onClick={(e) => doi(w, e.currentTarget)}
                    >
                      {co ? <Icon ve="check" s={18} /> : <Cong />}
                    </button>
                  </td>
                  <td className="c-word">
                    <div className="vt-w">
                      <div>
                        <b>
                          {w + ' '}
                          {loai ? <em>{`(${loai})`}</em> : null}
                        </b>
                        <span className="ipa">{ipa}</span>
                      </div>
                      <button className="vt-say" data-say={w} aria-label={'Nghe ' + w} onClick={() => A.tts.play(w)}>
                        <Loa />
                      </button>
                    </div>
                  </td>
                  <td className="c-img">
                    {hinh ? <AnhKho u={hinh} w={256} cls="vt-pic" alt={'Hình minh họa ' + w} /> : null}
                  </td>
                  <td data-h="Nghĩa (Anh)" className="c-en">
                    {en}
                  </td>
                  <td data-h="Nghĩa (Việt)" className="c-vi">
                    {vi}
                  </td>
                  <td data-h="Cấp độ" className="c-lvl">
                    <b>{muc}</b>
                  </td>
                  <td data-h="Trái nghĩa">{trai || trong}</td>
                  <td data-h="Đồng nghĩa">
                    {dong
                      ? dong.split(', ').map((x, j) => (
                          <Fragment key={j}>
                            {j ? <br /> : null}
                            {x}
                          </Fragment>
                        ))
                      : trong}
                  </td>
                  <td data-h="Ví dụ" className="c-ex">
                    {vd}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

dangKy('vocab', (id) => {
  let t = id ? A.vtopic(id) : undefined;
  if (id && !t) return null;
  if (t && A.modLocked('vocab', A.VTOPICS.indexOf(t))) {
    A.lockedLink('vocab');
    t = undefined;
  }
  return t
    ? { title: t.name, crumb: ['#/module/tu-vung', 'Bộ sưu tập từ vựng'], edit: () => '#/bo-tu-vung', than: <MotTopic t={t} /> }
    : { title: 'Bộ sưu tập từ vựng', crumb: ['#/module', 'Module khác'], edit: () => '#/bo-tu-vung', than: <DanhSach /> };
});
