import { A } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { useDuLieu } from '../nen/man';
import type { Don } from './kieu';

/* Thay giỏ hàng (#/gio-hang) và màn thanh toán (#/thanh-toan) khi đang tắt mua trên app (A.muaOn, admin › Bán hàng › Thanh toán):
   gói đang chọn (nếu có) và nút Liên hệ tư vấn viên mở Zalo kèm gói đó. Đơn đã báo chuyển khoản vẫn hiện thẻ đơn ở trên. */
export function LienHe({ gio, D }: { gio?: unknown; D?: Don | null }) {
  useDuLieu();
  const C = A.contact(),
    goi = String(C.hotline || '').replace(/[^\d+]/g, ''),
    dong = (D && D.lines) || [];
  return (
    <>
      <Html h={A.ordCard ? A.ordCard() : ''} />
      <div className="card empty" data-lienhe="">
        <Be mood="hi" s={88} />
        <h2>{A.uiTx('tvT')}</h2>
        <p className="muted">{A.uiTx('tvS')}</p>
        {dong.length ? (
          <div className="w-full max-w-[420px] mx-auto text-left rounded-14 bg-soft2 px-4 py-3 text-15">
            <small className="block text-13 text-mute mb-1">{A.uiTx('tvPick')}</small>
            {dong.map((x, i) => (
              <div key={i} className="flex justify-between gap-3 py-0.5">
                <span>{x.name + (x.course && !x.name.toLowerCase().includes(x.course.toLowerCase()) ? ' · ' + x.course : '')}</span>
                <b className="flex-none">{A.money(x.price)}</b>
              </div>
            ))}
          </div>
        ) : null}
        <div className="row" style={{ justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn b-r" data-tvhoi="" onClick={() => A.muaHoi(dong.length ? gio : undefined)}>
            <Icon ve="chat" s={18} />
            {' ' + A.uiTx('tvBtn')}
          </button>
          {goi ? (
            <a className="btn b-o" href={'tel:' + goi}>
              {A.uiTx('hbCall') + ' ' + C.hotline}
            </a>
          ) : null}
        </div>
        {dong.length ? null : (
          <a className="btn b-link" href={A.auth && A.auth.guest ? A.url.goal() : A.url.courses()}>
            {A.uiTx(A.auth && A.auth.guest ? 'gNavFind' : 'tvCourses')}
          </a>
        )}
      </div>
    </>
  );
}
