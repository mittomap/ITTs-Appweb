import { createRoot, type Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import type { MouseEvent } from 'react';
import { A, chu as U, type Man, type MucMenu } from './app';
import { Icon } from './chung';
import { Html } from './html';

/* Khung app: menu trái, thanh trên, thanh tab, vùng nội dung #view (màn toàn trang: #full). app.js (bộ định tuyến) gọi A.khung mỗi lần đổi trang và mỗi lần
   số trên khung đổi. Ruột #view là gốc React riêng của từng màn (man.tsx): khung chỉ đặt chỗ, không đụng vào bên trong. Sang trang khác thì #view là phần tử mới
   (key = lan), phần còn lại của khung giữ nguyên nên menu không nháy, logo không tải lại.
   Trước khi gói React tới, app.js vẽ khung chờ (khungCho) cùng các lớp này. */
const TEN_LOGO = 'The Tutors – You deserve better';
const Logo = () => (
  <a className="brand" href="#/" aria-label={TEN_LOGO + ', về trang chủ'}>
    <span className="brand-logo">
      <img className="lg-light" src={A.LOGO} alt={TEN_LOGO} width="160" height="82" />
    </span>
  </a>
);
const SoBai = ({ n }: { n: number }) =>
  n ? (
    <i className="nav-n" title={A.uiTx('hwBadge', { n })}>
      {n}
    </i>
  ) : null;
/* Nhánh Luyện tập, Module khác ở menu trái: bấm hàng cha để mở, gập (data-navkho: app.js), hàng con mở từng kho, từng module */
function Nhanh({ x }: { x: MucMenu }) {
  return (
    <div className="nav-cay" data-nhanh={x.ma}>
      <button
        type="button"
        className={'nav-a nav-cha' + (x.trong ? ' trong' : '')}
        data-navkho={x.ma}
        data-tour-at={x.tour}
        aria-expanded={x.mo}
        aria-controls={x.mo ? 'nav-con-' + x.ma : undefined}
        aria-current={x.on ? 'true' : 'false'}
      >
        <Icon ve={x.icon} s={20} />
        <span>{x.ten}</span>
        <SoBai n={x.so} />
        <i className="chev">
          <Icon ve="down" s={16} />
        </i>
      </button>
      {x.mo ? (
        <div className="nav-con" id={'nav-con-' + x.ma} role="group" aria-label={x.ten}>
          {x.con!.map((c) => (
            <a key={c.href} className="nav-a nav-kho" href={c.href} aria-label={c.ngan} aria-current={c.on ? 'page' : 'false'} data-navtam={c.tam || undefined}>
              <span>{c.ten}</span>
              {c.tam ? <Icon ve="lock" s={14} /> : null}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
function Menu({ L, lop }: { L: MucMenu[]; lop: 'nav-a' | 'tab' | 'g-tn' }) {
  return (
    <>
      {L.map((x) =>
        x.con ? (
          <Nhanh key={x.ten} x={x} />
        ) : (
          <a key={x.ten + (x.lop || '')} className={lop + (x.lop ? ' ' + x.lop : '')} href={x.href} data-tour-at={x.tour} aria-label={x.ten} aria-current={x.on ? 'page' : 'false'}>
            <Icon ve={x.icon} s={lop === 'nav-a' ? 20 : 22} />
            <span>{lop === 'nav-a' ? x.ten : x.ngan}</span>
            <SoBai n={x.so} />
          </a>
        ),
      )}
    </>
  );
}
/* Thẻ học tiếp dưới menu trái, theo khóa của chính học viên (A.heroCta, views/pages.js) */
function TheHoc() {
  const khach = !!A.auth?.guest,
    h = A.loc.hash,
    dau = /^(#\/?)?$/.test(h);
  if (!khach && /^#\/?(khoa-hoc|tien-do)?\/?$/.test(h)) return null; /* khối đầu trang đã có nút vào đúng buổi này */
  if (!A.myCourse() && /^#\/?(chon-lo-trinh|tu-van|gio-hang|thanh-toan)/.test(h)) return null; /* đang tư vấn, mua thì không mời học thử (anh 28/12/2026) */
  const H = A.heroCta();
  if (!H || H.pick) return null;
  const di = (chu: string) => (
    <span className="sc-go">
      {chu + ' '}
      <Icon ve="next" s={16} />
    </span>
  );
  /* Chưa mua và đã học thử xong: thẻ mời chọn khóa thay vì biến mất (rà 18/12/2026) */
  if (!H.c)
    return H.none && !(khach && dau) ? (
      <a className="side-course" href={H.href}>
        <small>{U('sideDoneS', 'Đã học thử xong')}</small>
        <b>{U('sideDoneB', 'Chọn khóa để học tiếp')}</b>
        {di(H.btn || '')}
      </a>
    ) : null;
  if (khach && (!A.examList().includes(A.guestExam()) || dau)) return null; /* khách chưa chọn kỳ thi thì chưa gợi ý; ở Trang chủ đã có nút học thử */
  const s = H.s;
  return (
    <a className="side-course" href={H.href}>
      <small>{H.small}</small>
      <b>{A.courseName(H.c) + (s ? ` · Bài ${s.no}` : '')}</b>
      <span className="sc-t">{s ? `${U('sideTopic', 'Chủ đề')}: ${s.title}` : H.side || ''}</span>
      {s ? (
        <span className="bar">
          <i style={{ width: H.pct + '%' }} />
        </span>
      ) : null}
      {di(s ? (H.started ? 'Học tiếp' : 'Bắt đầu') : H.btn)}
    </a>
  );
}
/* Đang dùng thử như học viên: thanh ở đầu mọi trang, ba chỗ nên xem và lối thoát (A.tryStops, views/guest.js) */
function ThanhDungThu({ hash }: { hash: string }) {
  const L = A.tryStops(),
    nay = L.find((x) => x.re.test(hash));
  return (
    <div className="try-bar" role="region" aria-label={U('tryBarT', 'Bạn đang dùng thử')}>
      <div className="try-r1">
        <span className="try-dot" aria-hidden="true" />
        <p>
          <b>{U('tryBarT', 'Bạn đang dùng thử')}</b>{' '}
          <span className="try-s">{U('tryBarS', 'với dữ liệu của một học viên mẫu. Phần bạn làm ở đây không được lưu.')}</span>
        </p>
        <button type="button" className="btn btn-sm b-o try-su" data-login="save" data-login-tab="signup">
          {U('trySignup', 'Tạo tài khoản')}
        </button>
        <button type="button" className="btn btn-sm b-link try-x" data-tryend="">
          <Icon ve="x" s={14} />
          {' ' + U('tryExit', 'Thoát dùng thử')}
        </button>
      </div>
      <div className="try-r2">
        <span className="try-l">{U('tryStops', 'Nên xem:')}</span>
        {L.map((x, i) => (
          <a key={x.href} className={'try-c' + (x === nay ? ' on' : '')} href={x.href} aria-current={x === nay ? 'page' : undefined}>
            <i>{i + 1}</i>
            {x.ten}
          </a>
        ))}
        {nay ? <span className="try-h">{nay.loi}</span> : null}
      </div>
    </div>
  );
}
function NutGio() {
  const n = A.cart.count();
  return (
    <a className="chip-stat chip-cart" data-tour-at="cart" href={A.url.cart()} title="Giỏ hàng" aria-label={'Giỏ hàng' + (n ? `, ${n} khóa` : '')}>
      <Icon ve="cart" s={18} />
      {n ? <i className="cart-n">{n}</i> : null}
    </a>
  );
}
/* Nút Quản trị đứng ngay trước nút Hồ sơ (khách: trước nút Đăng nhập), anh 28/12/2026 */
const NutQuanTri = () => <Html h={A.adminToggle ? A.adminToggle() : ''} />;
/* Cụm nút bên phải thanh trên. Sự kiện bấm nghe chung ở document (login.js, hub.js, streak.js) */
function CumNut() {
  const chung = (
    <>
      <NutGio />
      {A.tourBtn ? <Html h={A.tourBtn()} /> : null}
      <NutQuanTri />
    </>
  );
  return A.auth?.guest ? (
    <>
      {chung}
      <button type="button" className="chip-stat chip-btn chip-login" data-login="">
        <Icon ve="user" s={18} />
        <span>{U('loginTitle', 'Đăng nhập')}</span>
      </button>
    </>
  ) : (
    <>
      <button
        type="button"
        className="chip-stat chip-btn chip-streak"
        data-streak=""
        data-tour-at="stats"
        title="Xem lịch chuỗi ngày học"
        aria-haspopup="dialog"
      >
        <Icon ve="flame" />
        <span className="vh">Chuỗi ngày học, xem lịch</span>
        {A.store.streak()}
      </button>
      {chung}
      <a className="chip-stat" href="#/ho-so" data-tour-at="profile" style={{ textDecoration: 'none', color: 'var(--ink)' }}>
        <Icon ve="user" s={18} />
        <span className="vh">Hồ sơ</span>
      </a>
    </>
  );
}
function ThanhTren({ v, L, gon }: { v: Man; L: MucMenu[] | null; gon: boolean }) {
  return (
    <header className={'topbar' + (v.crumb ? ' has-crumb' : '') + (L ? ' g-top' : '') + (gon ? ' b-top' : '')}>
      <Logo />
      {L ? (
        <nav className="g-tnav" aria-label="Điều hướng khách">
          <Menu L={L} lop="g-tn" />
        </nav>
      ) : null}
      {v.crumb ? (
        <div className="crumb">
          <a className="ib" href={v.crumb[0]} aria-label={'Quay lại ' + v.crumb[1]}>
            <Icon ve="back" />
          </a>
          <nav aria-label="Đường dẫn">
            <a href={v.crumb[0]}>{v.crumb[1]}</a>
            <span aria-hidden="true">›</span>
            <h1>{v.title}</h1>
          </nav>
        </div>
      ) : (
        <h1>{v.title}</h1>
      )}
      <div className="stats">{gon ? <NutQuanTri /> : <CumNut />}</div>
    </header>
  );
}
function Khung({ v, hash, lan }: { v: Man; hash: string; lan: number }) {
  const M = A.menuCua(hash),
    khach = !!A.auth?.guest,
    gon = !!v.bare; /* màn một việc (nhập mã, voucher, trang trưởng nhóm): thanh trên chỉ có logo (anh 22/12/2026) */
  return (
    <div className="shell">
      <aside className="side" aria-label="Điều hướng chính">
        <Logo />
        <nav className="stack" style={{ gap: 4 }} data-tour-at="nav">
          <Menu L={M.trai} lop="nav-a" />
        </nav>
        <TheHoc />
      </aside>
      <div className="page">
        {A.auth?.trial ? <ThanhDungThu hash={hash} /> : null}
        <ThanhTren v={v} L={khach && !gon ? M.duoi : null} gon={gon} />
        {v.cho ? (
          <main key={lan} className="content" id="view" dangerouslySetInnerHTML={{ __html: v.html!() }} />
        ) : (
          <main key={lan} className="content" id="view" data-re="" />
        )}
      </div>
      <nav className="tabbar" data-tour-at="nav" aria-label="Điều hướng chính">
        <Menu L={M.duoi} lop="tab" />
        {khach ? null : (
          <button type="button" className="tab" data-hub="more" data-tour-at="more" aria-haspopup="dialog" aria-current={M.them ? 'page' : 'false'}>
            <Icon ve="more" s={22} />
            <span>{A.uiTx('hbMore')}</span>
          </button>
        )}
      </nav>
    </div>
  );
}
let goc: Root | null = null,
  lan = 0;
/* moi: sang màn khác, vùng nội dung là phần tử mới. Không thì chỉ cập nhật khung, màn đang làm giữ nguyên */
A.khung = (o, v, hash, moi) => {
  if (!goc) {
    o.textContent = '';
    goc = createRoot(o);
  }
  if (moi) lan++;
  const g = goc;
  flushSync(() => g.render(v.full ? <div key={lan} id="full" data-re="" /> : <Khung v={v} hash={hash} lan={lan} />));
};
