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

/* Người giữ mật khẩu máy chủ: tên ở ô techWho, chưa điền thì người quản lý trung tâm */
export function hoiAi() {
  const w = Qt.techWho();
  return (
    <>
      {'Chưa có mật khẩu máy chủ thì hỏi '}
      {w ? <b>{w}</b> : 'người quản lý trung tâm'}.
    </>
  );
}
/* Trang cần máy chủ mà máy này chưa có mật khẩu: chỉ còn trường hợp chưa điền địa chỉ máy chủ.
   Có máy chủ thì cửa vào (src/admin/cua.js) đã hỏi mật khẩu trước, không trang nào hỏi hay mời đăng nhập lại (anh 31/12/2026) */
export function chuaNoi(at?: string) {
  if (A.afi && A.afi.api && A.afi.api()) return qtrBusy('Đang mở…');
  return (
    <section className="qtr-card max-w-[560px]" data-tour-at={at}>
      <h2>Chưa nối máy chủ</h2>
      <p className="qtr-mute mt-1.5">Bạn điền địa chỉ máy chủ ở mục Mentor › Khung giờ & phòng rồi mở lại trang này.</p>
    </section>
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
