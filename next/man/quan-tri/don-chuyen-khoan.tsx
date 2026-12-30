import { Fragment } from 'react';
import { Html } from '../nen/html';
import { pwBox, qtrBusy } from './chung';
import { form } from './form';
import { table } from './o-nhap';
import { A, chuoi, css, O, qua } from './nen';

/* Đơn chuyển khoản. Dữ liệu và nút bấm: src/admin/orders.js */
const Don = qua('donQt');

export function setup() {
  const P = Don.B(),
    miss = [
      !String(P.bankCode || '').trim() && 'Mã ngân hàng cho QR',
      !String(P.accountNo || '').trim() && 'Số tài khoản',
      !Don.api() && 'địa chỉ máy chủ',
    ].filter(Boolean);
  return P.buyOn !== true ? (
    <p className="qtr-help">Đang tắt mua trên app (Bán hàng › Thanh toán): học viên bấm nút Liên hệ tư vấn viên nên không có đơn mới ở đây. Học viên đóng tiền xong thì bạn cấp gói ở trang Học viên.</p>
  ) : P.qrLive === false ? (
    <p className="qtr-help">Đang tắt "Nhận tiền thật" ở Bán hàng › Thanh toán: nút mua của học viên đang mời nhắn tư vấn viên, chưa có đơn mới ở đây.</p>
  ) : miss.length ? (
    <p className="qtr-help">{chuoi`Còn thiếu ${miss.join(', ')} (Bán hàng › Thanh toán) nên nút mua của học viên đang mời nhắn tư vấn viên. Điền đủ thì QR quét được và đơn về đây.`}</p>
  ) : null;
}

export function page() {
  const head = (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Đơn chuyển khoản</h1>
          <p className="qtr-mute">
            Đơn hiện ở đây từ lúc khách đặt, chưa chắc khách đã chuyển. Bạn xem sao kê ngân hàng, đúng số tiền và nội dung thì bấm Xác nhận đã nhận tiền, khóa
            của học viên tự mở.
          </p>
        </div>
        {Don.key() ? (
          <div className="qtr-ra">
            <button type="button" className="qtr-btn ghost" data-oda="reload">
              Tải lại
            </button>
          </div>
        ) : null}
      </div>
      {setup()}
    </>
  );
  if (!Don.key() || Don.X.err === 'key')
    return (
      <>
        {head}
        <section className="qtr-card" style={css('max-width:560px')}>
          <h2>Nhập mật khẩu máy chủ để xem đơn</h2>
          <p className="qtr-mute">
            <Html h={Don.U().keyHint} />
          </p>
          <form data-odaform="key" className="qtr-ra">
            <label className="vh" htmlFor="oda-key">
              Mật khẩu máy chủ
            </label>
            {pwBox(<O id="oda-key" className="qtr-in" type="password" autoComplete="off" placeholder="Mật khẩu máy chủ" />, 'max-width:280px')}
            <button className="qtr-btn pri">Mở</button>
          </form>
          {Don.X.err === 'key' ? (
            <p className="mq-err" role="alert">
              {Don.errText('key')}
            </p>
          ) : null}
        </section>
      </>
    );
  if (!Don.X.list) {
    if (!Don.X.err) Don.load(true);
    return (
      <>
        {head}
        {Don.X.err ? (
          <section className="qtr-card">
            <p>{Don.errText(Don.X.err)}</p>
            <button type="button" className="qtr-btn ghost" data-oda="reload">
              Thử lại
            </button>
          </section>
        ) : (
          <section className="qtr-card">{qtrBusy('Đang tải đơn…')}</section>
        )}
      </>
    );
  }
  Don.load();
  const n = (f?: any) => Don.X.list.filter((o?: any) => Don.inF(o, f)).length,
    nq = Don.X.q.trim();
  const M = Don.X.list.filter((o?: any) => Don.inF(o, Don.X.f) && Don.hit(o, nq));
  const row = (o?: any) => (
    <tr>
      <td data-l="Đơn">
        <b className="mono">{o.ref || o.id}</b>
        <br />
        <span className="qtr-mute">{chuoi`Khách đặt đơn lúc ${Don.when(o.at)}`}</span>
      </td>
      <td data-l="Người mua">
        <b>{o.name}</b>
        <br />
        <span className="qtr-mute">
          {o.phone}
          {o.email ? chuoi` · ${o.email}` : ''}
        </span>
      </td>
      <td data-l="Nội dung">{o.what}</td>
      <td data-l="Số tiền">
        <b className="qtr-nowrap">{A.money(o.total)}</b>
        {Don.lack(o) ? (
          <>
            <br />
            <span className="tag er-t-red">{chuoi`Thiếu ${A.money(Don.lack(o).less)}`}</span>
          </>
        ) : Don.due(o) ? (
          <>
            <br />
            <span className="tag er-t-red">{chuoi`Cần hoàn ${A.money(Don.gotOf(o))}`}</span>
          </>
        ) : o.st === 'wait' && Don.gotOf(o) >= o.total ? (
          <>
            <br />
            <span className="tag er-t-amb">{chuoi`Đã nhận ${A.money(Don.gotOf(o))}, chưa xác nhận`}</span>
          </>
        ) : null}
        {o.refunded ? (
          <>
            <br />
            <span className="tag er-t-grn">{chuoi`Đã hoàn ${A.money(o.refunded)}`}</span>
            <br />
            <span className="qtr-mute">
              {Don.when(o.refundAt)}
              {o.refundBy ? chuoi` · ${o.refundBy}` : ''}
            </span>
          </>
        ) : null}
      </td>
      <td data-l="Trạng thái">
        <span className={chuoi`tag ${Don.ST[o.st][0]}`}>{Don.ST[o.st][1]}</span>
        {o.st === 'wait' ? (
          <>
            <br />
            <span className="qtr-mute">
              {o.said ? 'Học viên báo đã chuyển ' + (o.more ? 'nốt phần thiếu ' : '') + Don.when(o.said) : 'Mới mở mã QR, chưa báo đã chuyển'}
            </span>
          </>
        ) : null}
        {o.dongY ? (
          <>
            <br />
            <span className="qtr-mute">{'Khách đồng ý điều khoản ' + Don.when(o.dongY)}</span>
          </>
        ) : null}
        {o.doneAt ? (
          <>
            <br />
            <span className="qtr-mute">{chuoi`${o.st === 'off' ? 'Hủy' : 'Xác nhận'} lúc ${Don.when(o.doneAt)}${o.by ? chuoi` · ${o.by}` : ''}`}</span>
          </>
        ) : null}
        {o.st === 'off' && o.why ? (
          <>
            <br />
            <span className="qtr-mute">{chuoi`Lý do: ${o.why}`}</span>
          </>
        ) : null}
      </td>
      <td className="act">
        <div className="flex flex-wrap gap-1.5 justify-end w-67.5 max-w-full ml-auto max-700:w-auto max-700:justify-start">
          {o.st === 'wait' ? (
            <>
              <button type="button" className="qtr-btn pri sm" data-oda="paid" data-id={o.id}>
                Xác nhận đã nhận tiền
              </button>{' '}
              <button type="button" className="qtr-btn ghost sm" data-oda="lack" data-id={o.id}>
                Chuyển thiếu
              </button>{' '}
              <button type="button" className="qtr-btn ghost sm" data-oda="off" data-id={o.id}>
                Hủy đơn
              </button>
            </>
          ) : (
            <>
              {Don.due(o) ? (
                <>
                  <button type="button" className="qtr-btn pri sm" data-oda="refund" data-id={o.id}>
                    Đã hoàn tiền
                  </button>{' '}
                </>
              ) : null}
              <button type="button" className="qtr-btn ghost sm" data-oda="back" data-id={o.id}>
                {o.st === 'paid' ? 'Bỏ xác nhận' : 'Mở lại'}
              </button>
            </>
          )}
          {o.phone ? (
            <>
              {' '}
              <button type="button" className="qtr-btn ghost sm" data-hv="mo" data-p={o.acc || o.phone}>
                Mở tài khoản
              </button>{' '}
              <button type="button" className="qtr-btn ghost sm" data-oda="zalo" data-id={o.id}>
                {A.icon && A.icon.zalo ? (
                  <>
                    <Html h={A.icon.zalo(14)} />{' '}
                  </>
                ) : null}
                Nhắn Zalo
              </button>
            </>
          ) : null}
        </div>
      </td>
    </tr>
  );
  return (
    <>
      {head}
      <div className="qtr-chips" role="group" aria-label="Lọc đơn">
        {Don.FIL.filter(([f]: any) => f !== 'due' || n('due') || Don.X.f === 'due').map(([f, t]: any, iK: number) => (
          <button key={iK} type="button" className="qtr-chip" data-oda="f" data-v={f} aria-pressed={Don.X.f === f}>
            {t} <small>{n(f)}</small>
          </button>
        ))}
        <label className="vh" htmlFor="oda-q">
          Tìm đơn
        </label>
        <O id="oda-q" className="qtr-in" data-odaq="" placeholder="Tìm mã đơn, tên, số điện thoại" value={Don.X.q} style={css('max-width:280px')} />
      </div>
      {M.length ? (
        <section className="qtr-card flush">
          <table className="qtr-tbl xep">
            <thead>
              <tr>
                <th>Đơn</th>
                <th>Người mua</th>
                <th>Nội dung</th>
                <th>Số tiền</th>
                <th>Trạng thái</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {M.map((x: any, iK: number) => (
                <Fragment key={iK}>{row(x)}</Fragment>
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <section className="qtr-card">
          <p className="qtr-mute">
            {nq
              ? 'Không tìm thấy đơn nào. Bạn thử số điện thoại hoặc tên khách.'
              : Don.X.f === 'wait'
                ? 'Không có đơn nào chưa xác nhận tiền.'
                : Don.X.f === 'due'
                  ? 'Không còn đơn nào cần hoàn tiền.'
                  : 'Chưa có đơn nào ở mục này.'}
          </p>
        </section>
      )}
      <p className="qtr-help">
        {'Học viên quên mật khẩu, hoặc đóng tiền ngoài app: bạn làm ở '}
        <a href={Don.U().secHref('hocvien')}>trang Học viên</a>.
      </p>
    </>
  );
}
