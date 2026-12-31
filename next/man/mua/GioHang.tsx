import { A, chu } from '../nen/app';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, veLai } from '../nen/man';
import { LienHe } from './LienHe';
import { DongKhoa, DongTien, HoanTien, T14, T18, ViSao } from './chung';

/* Giỏ hàng (#/gio-hang): đơn chọn dở thì mời làm tiếp; bán theo tháng thì giỏ luôn trống (không bỏ giỏ từng khóa) */
function GioHang() {
  useDuLieu();
  const L = A.cart.items(),
    D = L.length ? null : A.mua.donDo(),
    don = <Html h={A.ordCard ? A.ordCard() : ''} />;
  if (D) {
    const O = A.mua.tinhDo(D);
    return (
      <>
        {don}
        <div className="card empty">
          <Html h={A.cam('think', 88)} />
          <h2>{chu('coDraftT', 'Bạn đang chọn dở một đơn')}</h2>
          <p className="muted">{`${O.lines.map((x) => x.name + (x.course && !x.name.includes(x.course) ? ' · ' + x.course : '')).join(' + ')} · ${A.money(O.total)}`}</p>
          <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
            <a className="btn b-r" href={D.route} data-codraft="" onClick={A.mua.moDo}>
              {chu('coDraftGo', 'Thanh toán tiếp')}
            </a>
            <button
              type="button"
              className="btn b-o"
              data-codraftx=""
              onClick={(e) => {
                A.mua.boDo();
                veLai(e.currentTarget);
              }}
            >
              {chu('coDraftX', 'Bỏ đơn này')}
            </button>
          </div>
        </div>
      </>
    );
  }
  if (!L.length)
    return (
      <>
        {don}
        <div className="card empty">
          <Html h={A.cam('think', 88)} />
          <h2>{chu('cartEmptyTitle', 'Giỏ hàng đang trống')}</h2>
          <p className="muted">{chu('cartEmptyText', 'Bạn bấm “Thêm vào giỏ” ở khóa muốn học. Chọn được nhiều khóa rồi thanh toán một lần.')}</p>
          {A.auth && A.auth.guest ? (
            <div className="row" style={{ justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
              <a className="btn b-r" href={A.url.goal()}>
                {chu('gNavFind', 'Tư vấn lộ trình')}
              </a>
              <a className="btn b-o" href={A.url.courses()}>
                {chu('cartFee', 'Xem học phí')}
              </a>
            </div>
          ) : (
            <a className="btn b-r" href={A.url.courses()}>
              Xem khóa học
            </a>
          )}
        </div>
      </>
    );
  const O = A.orderCalc({ items: L });
  return (
    <>
      {don}
      <div className="co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]">
        <section className="card pad stack co-main gap-5">
          <div>
            <h2 style={T18}>{`${L.length} khóa trong giỏ`}</h2>
            <p className="muted" style={T14}>
              Bạn chọn gói cho từng khóa. Mã giới thiệu nhập ở bước thanh toán và dùng cho cả đơn.
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            {L.map((m) => (
              <DongKhoa
                key={m.cid}
                m={m}
                o="cart"
                ds={L}
                doi={(goi, nut) => {
                  A.cart.setPlan(m.cid, goi);
                  veLai(nut);
                }}
                bo={(nut) => {
                  A.cart.remove(m.cid);
                  veLai(nut);
                }}
              />
            ))}
          </div>
          <HoanTien />
          <div className="row er-nav [border-top:1px_solid_var(--line)] pt-4">
            <a className="btn b-o" href={A.url.courses()}>
              Chọn thêm khóa
            </a>
            <button className="btn b-r" data-cartgo="" onClick={() => A.checkout({ items: A.cart.items(), fromCart: true })}>
              {`Thanh toán · ${A.money(O.total)}`}
            </button>
          </div>
        </section>
        <aside className="card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static">
          <h2 style={T18}>Tạm tính</h2>
          <div className="flex flex-col gap-2.5">
            {O.lines.map((x, i) => (
              <DongTien key={i} ten={x.course} phu={x.name === x.course ? x.sub : x.name} x={x} />
            ))}
          </div>
          <div className="co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14">
            <div className="co-sumrow">
              <span>Tổng</span>
              <b>{A.money(O.total)}</b>
            </div>
            <ViSao O={O} />
          </div>
        </aside>
      </div>
    </>
  );
}
const donDo = () => {
  const D = A.mua.donDo();
  return D ? { D, O: A.mua.tinhDo(D) } : null;
};
const lienHe = () => {
  const d = donDo();
  return <LienHe gio={d && d.D} D={d && d.O} />;
};
dangKy('cart', () => ({
  title: A.muaOn() ? 'Giỏ hàng' : A.uiTx('tvBtn'),
  edit: () => '#/goi-app',
  crumb: [A.url.courses(), A.shopName()],
  than: A.muaOn() ? <GioHang /> : lienHe(),
}));
