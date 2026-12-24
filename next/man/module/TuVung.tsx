import { Fragment, useState } from 'react';
import { A, type Topic } from '../nen/app';
import { DauTrang, Icon, KhungModule, LocDoKho, TocDoDoc } from '../nen/chung';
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

/* Ảnh bìa tự vẽ: nền chuyển màu, vài hình khối và 3 hình minh họa */
function AnhBia({ t }: { t: Topic }) {
  return (
    <svg className="vt-cover" viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label={'Ảnh bìa topic ' + t.name}>
      <defs>
        <linearGradient id={'g-' + t.id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={t.c1} />
          <stop offset="1" stopColor={t.c2} />
        </linearGradient>
      </defs>
      <rect width="400" height="190" fill={`url(#g-${t.id})`} />
      <circle cx="340" cy="30" r="70" fill="#fff" opacity=".45" />
      <circle cx="40" cy="180" r="60" fill="#fff" opacity=".4" />
      <rect x="150" y="120" width="120" height="120" rx="30" fill="#fff" opacity=".35" transform="rotate(18 210 180)" />
      <text x="95" y="128" fontSize="74" textAnchor="middle">
        {t.art[0]}
      </text>
      <text x="210" y="112" fontSize="88" textAnchor="middle">
        {t.art[1]}
      </text>
      <text x="315" y="138" fontSize="62" textAnchor="middle">
        {t.art[2]}
      </text>
    </svg>
  );
}

let locNho = 'all'; /* giữ mức đang lọc khi vào một topic rồi quay ra */
function DanhSach() {
  useDuLieu();
  const [loc, setLoc] = useState(locNho),
    giu = useGiuCho(),
    luu = Object.keys(so()).length;
  return (
    <div className="stack vt">
      <DauTrang
        ten={`${A.VTOPICS.length} chủ đề từ vựng`}
        phu="Mỗi chủ đề 8 đến 10 từ, có hình, phiên âm và câu ví dụ."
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
      <LocDoKho ds={A.VTOPICS} muc={(t) => t.level} dang={loc} doi={(k, nut) => giu(nut, () => setLoc((locNho = k)))} />
      <div className="vt-grid">
        {A.VTOPICS.map((t, i) => {
          if (!A.diffOk(loc, t.level)) return null;
          const n = t.words.filter((w) => so()[w[0]]).length,
            N = t.words.length,
            khoa = A.modLocked('vocab', i);
          return (
            <a key={t.id} className={'vt-card' + (khoa ? ' locked' : '')} href={'#/module/tu-vung/' + t.id} data-buymod={khoa ? 'vocab' : undefined}>
              <div className="vt-img">
                <AnhBia t={t} />
                {khoa ? (
                  <span className="vt-lock">
                    <Icon ve="lock" s={14} />
                    {' Mua để mở'}
                  </span>
                ) : null}
              </div>
              <div className="vt-body">
                <h3>{t.name}</h3>
                <small>{t.vi}</small>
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
        dau={<span className="vt-hd">{t.words[0][3]}</span>}
        ten={t.name}
        phu={`${t.vi} · ${t.words.length} từ · Đã lưu ${n}/${t.words.length} vào sổ tay`}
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
            {t.words.map(([w, loai, ipa, hinh, en, vi, muc, trai, dong, vd]) => {
              const co = !!S[w];
              return (
                <tr key={w} className={co ? 'on' : ''}>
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
                          <em>{`(${loai})`}</em>
                        </b>
                        <span className="ipa">{ipa}</span>
                      </div>
                      <button className="vt-say" data-say={w} aria-label={'Nghe ' + w} onClick={() => A.tts.play(w)}>
                        <Loa />
                      </button>
                    </div>
                  </td>
                  <td className="c-img">
                    <span className="vt-pic" role="img" aria-label={'Hình minh họa ' + w}>
                      {hinh}
                    </span>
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
                      ? dong.split(', ').map((x, i) => (
                          <Fragment key={i}>
                            {i ? <br /> : null}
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
    ? { title: 'Topic ' + t.name, crumb: ['#/module/tu-vung', 'Bộ sưu tập từ vựng'], edit: () => '#/bo-tu-vung', than: <MotTopic t={t} /> }
    : { title: 'Bộ sưu tập từ vựng', crumb: ['#/module', 'Module khác'], edit: () => '#/bo-tu-vung', than: <DanhSach /> };
});
