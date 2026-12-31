import { createRoot, type Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import { A, chu as U, type Man, type MucMenu } from './app';
import { ChanTrang } from './ChanTrang';
import { Icon, mauMuc } from './chung';
import { Html } from './html';

/* Khung app: menu trái, thanh trên, thanh tab, vùng nội dung #view (màn toàn trang: #full). app.js (bộ định tuyến) gọi A.khung mỗi lần đổi trang và mỗi lần
   số trên khung đổi. Ruột #view là gốc React riêng của từng màn (man.tsx): khung chỉ đặt chỗ, không đụng vào bên trong. Sang trang khác thì #view là phần tử mới
   (key = lan), phần còn lại của khung giữ nguyên nên menu không nháy, logo không tải lại.
   Trước khi gói React tới, app.js vẽ khung chờ (khungCho) cùng các lớp này. */
const TEN_LOGO = 'The Tutors – You deserve better';
const Logo = () => (
  <a className="brand" href="#/" aria-label={TEN_LOGO + ', về trang chủ'}>
    <span className="brand-logo flex items-center justify-center w-full rounded-14 bg-transparent [box-shadow:none] px-1.5 py-1 [&_img]:block [&_img]:w-full [&_img]:max-w-45 [&_img]:h-auto">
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
        style={mauMuc(x.icon)}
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
            <a key={c.href} className="nav-a nav-kho" href={c.href} aria-label={c.ngan} aria-current={c.on ? 'page' : 'false'} style={c.mau ? ({ '--mi': c.mau } as CSSProperties) : undefined}>
              {c.icon ? <Icon ve={c.icon} s={17} /> : null}
              <span>{c.ten}</span>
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
          <a key={x.ten + (x.lop || '')} className={lop + (x.lop ? ' ' + x.lop : '')} href={x.href} data-tour-at={x.tour} aria-label={x.ten} aria-current={x.on ? 'page' : 'false'} style={mauMuc(x.icon)}>
            <Icon ve={x.icon} s={lop === 'nav-a' ? 20 : 22} />
            {lop === 'g-tn' && x.ngan !== x.ten ? (
              <>
                {/* thanh trên của khách: máy tính ghi đủ tên, máy tính bảng ghi tên ngắn */}
                <span className="g-dai">{x.ten}</span>
                <span className="g-ngan">{x.ngan}</span>
              </>
            ) : (
              <span>{lop === 'nav-a' ? x.ten : x.ngan}</span>
            )}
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
      <a className="side-course mt-auto border border-line rounded-14 p-3.5 flex flex-col gap-2 no-underline text-ink bg-card hover:border-line2 max-1023:hidden [&_small]:text-12 [&_small]:text-mute [&_b]:text-15" href={H.href}>
        <small>{U('sideDoneS', 'Đã học thử xong')}</small>
        <b>{U('sideDoneB', 'Chọn khóa để học tiếp')}</b>
        {di(H.btn || '')}
      </a>
    ) : null;
  if (khach && (!A.examList().includes(A.guestExam()) || dau)) return null; /* khách chưa chọn kỳ thi thì chưa gợi ý; ở Trang chủ đã có nút học thử */
  const s = H.s;
  return (
    <a className="side-course mt-auto border border-line rounded-14 p-3.5 flex flex-col gap-2 no-underline text-ink bg-card hover:border-line2 max-1023:hidden [&_small]:text-12 [&_small]:text-mute [&_b]:text-15" href={H.href}>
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
/* Bản học thử: một dải ở đầu mọi màn, kể cả màn làm bài (điện thoại một dòng). Nút hướng dẫn mở tour học thử, đang xem dở thì xem tiếp (tour.js A.thuTour) */
function ThanhHocThu() {
  const [, ve] = useState(0);
  useEffect(() => {
    const f = () => ve((n) => n + 1);
    window.addEventListener('thu-tour', f);
    return () => window.removeEventListener('thu-tour', f);
  }, []);
  const t = A.thuTour ? A.thuTour.tt() : '';
  return (
    <div
      className="try-bar flex items-center gap-2.5 bg-[color-mix(in_srgb,var(--bac,#D0182F)_10%,var(--card))] px-[clamp(12px,2vw,24px)] py-1.5 text-14 max-759:flex-wrap max-759:gap-1.5 max-759:px-3"
      role="region"
      aria-label={U('tryBarT', 'Bản học thử')}
    >
      <p className="m-0 mr-auto min-w-0 leading-[1.35] max-759:grow max-759:basis-[60%]">
        <b className="whitespace-nowrap">{U('tryBarT', 'Bản học thử')}</b>
        <span className="text-ink2 max-899:hidden">{' · ' + U('tryBarS', 'Dữ liệu của một học viên mẫu, bài bạn làm ở đây không được lưu.')}</span>
      </p>
      <button type="button" className="btn btn-sm b-o flex-none whitespace-nowrap max-759:order-3 max-759:basis-[calc(50%-3px)] max-759:shrink max-759:grow max-759:px-1" data-thuchon="">
        {U('tryThem', 'Phần mua thêm')}
      </button>
      {t ? (
        <button type="button" className={'btn btn-sm flex-none whitespace-nowrap max-759:order-3 max-759:basis-[calc(50%-3px)] max-759:shrink max-759:grow max-759:px-1 ' + (t === 'do' ? 'b-r' : 'b-o')} data-thutour="">
          {t === 'do' ? U('tryTourTiep', 'Xem tiếp hướng dẫn') : U('tryTourLai', 'Xem hướng dẫn')}
        </button>
      ) : null}
      <button type="button" className="btn btn-sm b-o flex-none whitespace-nowrap max-759:hidden" data-login="save" data-login-tab="signup">
        {U('trySignup', 'Tạo tài khoản')}
      </button>
      <button type="button" className="btn btn-sm b-link flex-none whitespace-nowrap max-759:px-1.5" data-tryend="">
        <Icon ve="x" s={14} />
        {' ' + U('tryExit', 'Thoát')}
      </button>
    </div>
  );
}
function NutGio() {
  if (!A.muaOn()) return null; /* tạm tắt mua trên app: ẩn giỏ hàng */
  const n = A.cart.count();
  return (
    <a className="chip-stat chip-cart relative no-underline text-ink" data-tour-at="cart" href={A.url.cart()} title="Giỏ hàng" aria-label={'Giỏ hàng' + (n ? `, ${n} khóa` : '')}>
      <Icon ve="cart" s={18} />
      {n ? <i className="not-italic absolute -top-1 -right-1 min-w-5 h-5 px-1.25 py-0 rounded-full bg-red text-white text-12 font-bold grid place-items-center border-2 border-card">{n}</i> : null}
    </a>
  );
}
/* Nút Quản trị đứng ngay trước nút Hồ sơ (khách: trước nút Đăng nhập), anh 28/12/2026 */
const NutQuanTri = () => <Html h={A.adminToggle ? A.adminToggle() : ''} />;
/* Khách: nút theo dõi fanpage cạnh Đăng nhập (anh 31/12/2026). Thanh trên chật nên chỉ có hình Facebook, nhẹ hơn nút Đăng nhập. Link: A.CONTACT; trống cả hai ô thì không có nút */
function NutFanpage() {
  const link = [A.CONTACT.facebook2, A.CONTACT.facebook].find((u) => /^https?:\/\//.test(u || '')),
    ten = U('followFb', 'Theo dõi fanpage');
  return link ? (
    <a className="chip-stat chip-btn chip-fb no-underline" href={link} target="_blank" rel="noopener" title={ten} aria-label={ten}>
      <Icon ve="fb" s={20} />
    </a>
  ) : null;
}
/* Cụm nút bên phải thanh trên. Sự kiện bấm nghe chung ở document (login.js, hub.js, streak.js) */
function CumNut() {
  const chung = (
    <>
      <NutGio />
      <Html h={A.coChuBtn()} />
      {A.tourBtn ? <Html h={A.tourBtn()} /> : null}
      {A.auth?.guest ? <NutFanpage /> : null}
      <NutQuanTri />
    </>
  );
  return A.auth?.guest ? (
    <>
      {chung}
      <button type="button" className="chip-stat chip-btn chip-login cursor-pointer [&_span]:whitespace-nowrap" data-login="">
        <Icon ve="user" s={18} />
        <span>{U('loginTitle', 'Đăng nhập')}</span>
      </button>
    </>
  ) : (
    <>
      <button
        type="button"
        className="chip-stat chip-btn chip-streak text-red"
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
      <a className="chip-stat" href={A.url.profile()} data-tour-at="profile" style={{ textDecoration: 'none', color: 'var(--ink)' }}>
        <Icon ve="user" s={18} />
        <span className="vh">Hồ sơ</span>
      </a>
    </>
  );
}
function ThanhTren({ v, L, gon }: { v: Man; L: MucMenu[] | null; gon: boolean }) {
  return (
    <header className={'topbar [&_h1]:text-20 max-759:[&_h1]:hidden' + (v.crumb ? ' has-crumb' : '') + (L ? ' g-top' : '') + (gon ? ' b-top' : '')}>
      <Logo />
      {L ? (
        <nav className="g-tnav flex gap-1 mr-auto ml-[clamp(8px,2vw,28px)] max-759:hidden" aria-label="Điều hướng khách">
          <Menu L={L} lop="g-tn" />
        </nav>
      ) : null}
      {v.crumb ? (
        <div className="crumb flex items-center gap-3 min-w-0 [&_h1]:whitespace-nowrap [&_h1]:overflow-hidden [&_h1]:text-ellipsis">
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
        <nav className="stack" data-tour-at="nav">
          <Menu L={M.trai} lop="nav-a" />
        </nav>
        <TheHoc />
      </aside>
      <div className="page">
        {A.auth?.trial ? <ThanhHocThu /> : null}
        <ThanhTren v={v} L={khach && !gon ? M.duoi : null} gon={gon} />
        {v.cho ? (
          <main key={lan} className="content" id="view" dangerouslySetInnerHTML={{ __html: v.html!() }} />
        ) : (
          <main key={lan} className="content" id="view" data-re="" />
        )}
        {khach && !v.cho ? <ChanTrang /> : null}
      </div>
      <nav className="tabbar hidden max-759:flex max-759:fixed max-759:left-0 max-759:right-0 max-759:bottom-0 max-759:z-10 max-759:bg-card max-759:[border-top:1px_solid_var(--line)] max-759:px-1.5 max-759:pt-1.5 max-759:pb-[calc(6px_+_env(safe-area-inset-bottom))] [&_a]:relative max-759:[&_a]:min-w-0 max-759:[&_a]:leading-[1.2] max-759:[&_a]:text-center max-759:[&_a]:text-[10.5px]" data-tour-at="nav" aria-label="Điều hướng chính">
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
  flushSync(() => g.render(v.full ? (
    <>
      {A.auth?.trial ? <ThanhHocThu /> : null}
      <div key={lan} id="full" data-re="" />
    </>
  ) : <Khung v={v} hash={hash} lan={lan} />));
  /* Menu trái dài hơn màn: cuộn riêng menu cho mục đang mở nằm trọn trong khung, trang đứng yên */
  const s = moi ? o.querySelector<HTMLElement>('.side') : null,
    d = s && s.scrollHeight > s.clientHeight + 1 ? [...s.querySelectorAll<HTMLElement>('[aria-current=page],[aria-current=true]')].find((x) => x.offsetHeight) : null;
  if (s && d) {
    const r = s.getBoundingClientRect(),
      m = d.getBoundingClientRect(),
      z = r.height / s.clientHeight || 1;
    if (m.bottom > r.bottom - 16 * z) s.scrollTop += (m.bottom - r.bottom) / z + 16;
    else if (m.top < r.top + 16 * z) s.scrollTop -= (r.top - m.top) / z + 16;
  }
};
