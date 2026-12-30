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

/* Máy chủ chưa xác nhận lần đăng nhập này (vào bằng mật khẩu dùng chung, hoặc mật khẩu máy chủ đã đổi). Không trang nào hỏi mật khẩu:
   mọi chỗ cần dữ liệu học viên chỉ có nút về màn đăng nhập, đăng nhập đúng một lần thì mọi mục mở thẳng (admin.js: data-admform, data-a="admlai") */
export const lyDoLai = (sai?: any) =>
  sai
    ? 'Máy chủ không nhận mật khẩu đang lưu trên máy này.'
    : 'Bạn đang vào bằng mật khẩu dùng chung nên máy chủ chưa mở phần có tên, số điện thoại, tiền của học viên.';
export function nutLai() {
  return (
    <button type="button" className="qtr-btn pri" data-a="admlai">
      Đăng nhập lại
    </button>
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
export function theLai(viec: string, sai?: any, at?: string) {
  if (!(A.afi && A.afi.api && A.afi.api()))
    return (
      <section className="qtr-card max-w-[560px]" data-tour-at={at}>
        <h2>Chưa nối máy chủ</h2>
        <p className="qtr-mute mt-1.5">Bạn điền địa chỉ máy chủ ở mục Hỏi Mentor › Phòng hỏi Mentor rồi mở lại trang này.</p>
      </section>
    );
  return (
    <section className="qtr-card max-w-[560px]" data-tour-at={at} data-can-lai="">
      <h2>Đăng nhập lại để xem {viec}</h2>
      <p className="qtr-mute mt-1.5 mb-3">{lyDoLai(sai)} Đăng nhập lại một lần bằng mật khẩu máy chủ, sau đó mọi mục mở thẳng. {hoiAi()}</p>
      {nutLai()}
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
