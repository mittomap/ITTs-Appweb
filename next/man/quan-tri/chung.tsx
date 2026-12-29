import { Html } from '../nen/html';
import { nav } from './khung';
import { input } from './o-nhap';
import { A, chuoi, css, noi, O, Qt } from './nen';

/* Mảnh nhỏ dùng ở nhiều trang quản trị */
export function crumbHtml(items?: any) {
  return (
    <nav className="qtr-crumb" aria-label="Đường dẫn">
      {noi(
        items.map((x: any, i: any) =>
          i === items.length - 1 || !x[1] ? (
            <span key={i} aria-current={i === items.length - 1 ? 'page' : undefined}>
              {x[0]}
            </span>
          ) : (
            <a key={i} href={x[1]}>
              {x[0]}
            </a>
          ),
        ),
        <Html h={Qt.IC.chev} />,
      )}
    </nav>
  );
}

export function descHtml(t?: any) {
  t = String(t || '');
  if (!t) return null;
  const m = t.length > 170 && t.slice(20).match(/\.\s/),
    cut = m ? 20 + m.index + 1 : 0;
  if (!cut || t.length - cut < 40) return <p className="qtr-mute">{t}</p>;
  return (
    <>
      <p className="qtr-mute">{t.slice(0, cut)}</p>
      <details className="qtr-desc">
        <summary>
          {'Xem cách dùng '}
          <Html h={Qt.IC.chev} />
        </summary>
        <p className="qtr-mute">{t.slice(cut).trim()}</p>
      </details>
    </>
  );
}

export function keyForm() {
  return (
    <form data-odaform="key" className="qtr-ra qtr-keyf flex-[1_1_260px] justify-start">
      <label className="vh" htmlFor="oda-key">
        Mật khẩu máy chủ
      </label>
      {pwBox(<O id="oda-key" className="qtr-in" type="password" autoComplete="off" placeholder="Mật khẩu máy chủ" />)}
      <button className="qtr-btn pri">Lưu mật khẩu</button>
    </form>
  );
}

export function keyAsk() {
  const w = Qt.techWho(),
    z = A.zaloNum ? A.zaloNum() : '';
  return w ? (
    <>
      {'Chưa có mật khẩu thì hỏi '}
      <b>{w}</b>.
    </>
  ) : (
    <>
      Chưa có mật khẩu thì hỏi người quản lý trung tâm
      {z ? (
        <>
          {' hoặc '}
          <a href={chuoi`https://zalo.me/${z}`} target="_blank" rel="noopener">
            nhắn Zalo trung tâm
          </a>
        </>
      ) : null}
      {'. Quản lý ghi tên người giữ mật khẩu ở '}
      <a href={Qt.secHref('CONTACT')}>Thông tin trung tâm</a>
      {' để lần sau ai cũng biết.'}
    </>
  );
}

export function varChips(vars?: any) {
  return vars.length ? (
    <div className="qtr-chips qtr-vars">
      <span>Chèn:</span>
      {vars.map(([c, d]: any, iK: number) => (
        <button key={iK} type="button" className="qtr-chip sm qtr-var" data-a="insvar" data-v={chuoi`{${c}}`} title={chuoi`Chèn {${c}}: ${d}`}>
          {d}
        </button>
      ))}
    </div>
  ) : null;
}

export function pwBox(input?: any, st?: any) {
  return (
    <span className="pw-box" style={st ? css(st) : undefined}>
      {input}
      <button type="button" className="pw-eye" aria-label="Hiện mật khẩu" title="Hiện mật khẩu">
        <Html h={Qt.IC.eye} />
      </button>
    </span>
  );
}

export function qtrBusy(t?: any) {
  return (
    <div className="co-busy flex items-center gap-2.5 qtr-busy text-mute text-14 font-semibold" role="status">
      <span className="co-spin" aria-hidden="true" />
      <span>{t}</span>
    </div>
  );
}
