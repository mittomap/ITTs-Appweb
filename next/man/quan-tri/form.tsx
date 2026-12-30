import type { ReactNode } from 'react';
import { Html } from '../nen/html';
import { A, chuoi, css, O, Qt, Song } from './nen';
import { answers, bangGia, field, FPREVIEW, mapView, scalarList, table } from './o-nhap';

/* Biểu mẫu cho một đối tượng hoặc một bộ giá trị. Ô đơn gom vào một thẻ; danh sách, đối tượng con mỗi thứ một thẻ */
type Muc = [k: any, v: any, nhan: any];

const luoi = (key: string, path: any[], L: Muc[], style?: string) => (
  <div className="qtr-grid" style={style ? css(style) : undefined}>
    {L.map(([k, x, l]) => (
      <Boc key={k}>{field(key, path.concat(k), k, x, l)}</Boc>
    ))}
  </div>
);
const Boc = ({ children }: { children: ReactNode }) => <>{children}</>;
/* Giá, số bài thử, dòng giới thiệu lúc mua của module: giữ trong dữ liệu, không còn màn nào dùng (30/12/2026) nên không hiện ô */
const AN: Record<string, string[]> = { MODULES: ['price', 'trial', 'tips'] };
const con = (key: string, path: any[], x: any): Muc[] => Object.keys(x).filter((kk) => !(AN[key] || []).includes(kk)).map((kk) => [kk, x[kk], Qt.fieldLabel(key, path, kk)]);
const donHet = (x: any) => Object.values(x).every(Qt.isScalar);

/* Tên cột của bảng giá: các kỳ thi chung một học phí ghi chung một cột */
const cungGoi = (e: string) => (A.goalPack ? A.goalPack(Qt.W.GOAL, e).join(', ') : e);

export function form(key: string, path: any[], v: any) {
  const tuple = Array.isArray(v),
    lab = tuple ? Qt.tupleLabels(key, path) : null,
    goc = !path.length,
    an = Qt.MOVED[key + (goc ? '' : '.' + path.join('.'))] || [];
  const muc: Muc[] = (
    tuple
      ? v.map((x: any, i: number): Muc => [i, x, (lab && lab[i]) || 'Mục ' + (i + 1)])
      : Object.keys(v).filter((k) => !(AN[key] || []).includes(k)).map((k): Muc => [k, v[k], Qt.fieldLabel(key, path, k)])
  ).filter((e: Muc) => !an.includes(e[0]));
  /* Câu trắc nghiệm: các phương án và ô tròn chọn đáp án đúng nằm chung một thẻ */
  const optE = muc.find((e) => Array.isArray(e[1]) && e[1].every((x: any) => typeof x === 'string') && (e[0] === 'opts' || e[2] === 'Phương án'));
  const ansE = optE && muc.find((e) => typeof e[1] === 'number' && (e[0] === 'a' || e[2] === 'Đáp án đúng'));
  let don: Muc[] = [],
    khoi: Muc[] = [];
  const dau: ReactNode[] = [];
  muc.forEach((e) => {
    if (e === ansE) return;
    if (e === optE)
      if (ansE)
        dau.push(
          <section key="ans" className="qtr-card">
            {answers(key, path.concat(e[0]), e[1], path.concat(ansE[0]), ansE[1])}
          </section>,
        );
      else khoi.unshift(e);
    else (Qt.isScalar(e[1]) ? don : khoi).push(e);
  });

  /* Trang có chia nhóm (FGROUPS): mỗi nhóm một thẻ có tiêu đề, ô còn lại vào thẻ cuối */
  const nhom: ReactNode[] = [];
  if (goc && Qt.FGROUPS[key]) {
    const dung = new Set();
    Qt.FGROUPS[key].forEach(([t, ks, note]: [string, any[], string?]) => {
      const L = ks.map((k) => don.find((e) => e[0] === k)).filter((e): e is Muc => !!e);
      L.forEach((e) => dung.add(e[0]));
      /* bộ giá trị nhỏ (vd Giá 1 tháng từng kỳ thi) ghi trong nhóm thì hiện ngay đầu thẻ, không để rơi xuống cuối trang */
      const nho = ks.map((k) => khoi.find((e) => e[0] === k && e[1] && !Array.isArray(e[1]) && donHet(e[1]))).filter((e): e is Muc => !!e);
      /* bảng giá từng tháng: kỳ thi thành cột, số tháng thành dòng */
      const gia = key === 'GOAL' ? khoi.filter((e) => e[0] === 'mTable' && ks.includes(e[0])) : [];
      khoi = khoi.filter((e) => !nho.includes(e) && !gia.includes(e));
      if (L.length)
        nhom.push(
          <section key={t} className="qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1">
            <h3>{t}</h3>
            {note ? <p className="qtr-help">{note}</p> : null}
            {nho.map(([k, x, l]) => (
              <Boc key={k}>
                <p className="qtr-help" style={css('margin:4px 0 8px')}>
                  <b>{l}</b>
                </p>
                {luoi(key, path.concat(k), con(key, path.concat(k), x), 'margin-bottom:18px')}
              </Boc>
            ))}
            {luoi(key, path, L)}
            {gia.map(([k, x, l]) => (
              <Boc key={k}>
                <p className="qtr-help" style={css('margin:18px 0 8px')}>
                  <b>{l}</b>
                </p>
                {bangGia(
                  key,
                  Object.keys(x).map((e): [any[], string] => [[k, e], cungGoi(e)]),
                  'tháng',
                )}
              </Boc>
            ))}
          </section>,
        );
    });
    don = don.filter((e) => !dung.has(e[0]));
    if (FPREVIEW[key])
      nhom.push(
        <section key="xem" className="qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1">
          <h3>Xem trước</h3>
          <div className="qtr-fpv px-0 py-1" data-fpv={key}>
            <Song ve={FPREVIEW[key]} />
          </div>
        </section>,
      );
  }

  /* Khung giờ & phòng: việc hay sửa (giờ, ngày, phòng) lên đầu; địa chỉ máy chủ, Zoom xuống mục Kỹ thuật gập sẵn */
  let tech: ReactNode = null,
    truoc: Muc[] = [];
  if (key === 'MENTOR_ROOM' && goc) {
    const TK = ['api', 'zoomVer', 'zoomW', 'zoomTrim', 'autoAV', 'autoAdmit'],
      UP = ['slots', 'days', 'rooms'],
      tl = don.filter((e) => TK.includes(e[0]));
    don = don.filter((e) => !TK.includes(e[0]));
    if (tl.length)
      tech = (
        <details className="qtr-card [&>summary]:cursor-pointer [&>summary]:[list-style:none] [&[open]>summary]:mb-3">
          <summary>
            <h3 style={css('display:inline')}>Kỹ thuật: máy chủ và Zoom</h3> <span className="qtr-mute">(người cài đặt mới cần sửa)</span>
          </summary>
          {luoi(key, path, tl)}
        </details>
      );
    truoc = khoi.filter((e) => UP.includes(e[0])).sort((a, b) => UP.indexOf(a[0]) - UP.indexOf(b[0]));
    khoi = khoi.filter((e) => !UP.includes(e[0]));
  }
  const the = (e: Muc) => <Boc key={e[0]}>{theCon(key, path, e)}</Boc>;
  return (
    <>
      {nhom}
      {truoc.map(the)}
      {don.length ? (
        <section className="qtr-card" data-tour-at={key === 'MENTOR_ROOM' && goc ? 'mq-cfg' : undefined}>
          {luoi(key, path, don)}
        </section>
      ) : null}
      {dau}
      {khoi.map(the)}
      {tech}
    </>
  );
}

function theCon(key: string, path: any[], [k, x, l]: Muc) {
  const p2 = path.concat(k),
    goc = !path.length;
  if (key === 'MENTOR_ROOM' && goc && k === 'days' && Array.isArray(x)) {
    const on = x.map(Number);
    return (
      <section className="qtr-card" data-tour-at="mq-days">
        <h3>Ngày trực trong tuần</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Ngày trực trong tuần">
          {[1, 2, 3, 4, 5, 6, 0].map((n) => (
            <label key={n} className="inline-flex items-center gap-1.5 px-3 py-1.75 border border-line rounded-full cursor-pointer font-semibold [&_input]:[accent-color:#16181D]" style={on.includes(n) ? A.mauNgay(n) : undefined}>
              <O type="checkbox" data-mqday={n} checked={on.includes(n)} />
              <span>{n ? 'Thứ ' + (n + 1) : 'Chủ nhật'}</span>
            </label>
          ))}
        </div>
        <p className="qtr-mute">Bỏ tích hết = trực mọi ngày.</p>
      </section>
    );
  }
  if ((key === 'MENTOR_ROOM' || key === 'AFI') && goc && k === 'text' && x && typeof x === 'object')
    return (
      <details className="qtr-card [&>summary]:cursor-pointer [&>summary]:[list-style:none] [&[open]>summary]:mb-3" data-tour-at="mq-text">
        <summary>
          <h3 style={css('display:inline')}>{key === 'AFI' ? 'Chữ trên trang' : l}</h3>{' '}
          <span className="qtr-mute">
            {chuoi`(${Object.keys(x).length} dòng chữ ${key === 'AFI' ? 'thành viên thấy; {clb}, {thang}, {han}... là chỗ app tự điền' : 'trên trang Hỏi Mentor, hộp hỏi nhanh và thanh báo đến lượt; {n}, {time}, {room}... là chỗ app tự điền'})`}
          </span>
        </summary>
        {luoi(key, p2, con(key, p2, x))}
      </details>
    );
  if (Array.isArray(x) || Qt.isMap(key, p2) || donHet(x))
    return (
      <section className="qtr-card">
        <h3>{l}</h3>
        {Array.isArray(x)
          ? !x.length || x.every(Qt.isScalar)
            ? scalarList(key, p2, x, l)
            : table(key, p2, x)
          : Qt.isMap(key, p2)
            ? mapView(key, p2, x)
            : luoi(key, p2, con(key, p2, x))}
      </section>
    );
  return (
    <a className="qtr-card qtr-link" href={Qt.enc(key, p2)}>
      <div>
        <h3>{l}</h3>
        <p className="qtr-mute">{Qt.summary(x)}</p>
      </div>
      <Html h={Qt.IC.chev} />
    </a>
  );
}
