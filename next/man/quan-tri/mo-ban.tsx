import { Fragment } from 'react';
import { A, chuoi, O, qua } from './nen';

/* Sẵn sàng mở bán. Dữ liệu và nút bấm: src/admin/mo-ban.js */
const Mo = qua('moQt');

export function page() {
  const on = Mo.sell(),
    L = Mo.checks(),
    pay = L.slice(0, 2).filter((x?: any) => !x.ok),
    T1 = L.filter((x?: any) => x.must),
    T2 = L.filter((x?: any) => !x.must),
    done = (l?: any) => `${l.filter((x?: any) => x.ok).length}/${l.length} việc xong`;
  const live = !L.slice(0, 2).some((x?: any) => !x.ok),
    pub = (A.CONTENT_PUBLISHED || {}).RULES || {};
  const now = on
    ? pub.selling === true
      ? 'App đang bán thật.'
      : 'Bạn đã bật bán thật nhưng chưa xuất bản, học viên vẫn thấy bản cũ.'
    : live
      ? 'Chưa bật bán thật. Khách mua phải chuyển khoản và chờ duyệt đơn, nhưng tài khoản mẫu và mã giảm 100% vẫn dùng được.'
      : 'App đang ở chế độ dùng thử: khách bấm mua là khóa mở, không thu tiền.';
  const row = (x?: any) => (
    <li>
      <span>
        <b>{x.t}</b>
        <br />
        <span className="qtr-mute">{x.s}</span>
      </span>
      <span className={chuoi`tag ${x.ok ? 'er-t-grn' : x.must ? 'er-t-red' : 'er-t-amb'}`}>{x.ok ? 'Xong' : x.must ? 'Còn thiếu' : 'Nên xem'}</span>
      {x.go ? (
        <a className="qtr-btn ghost sm" href={x.go}>
          Mở
        </a>
      ) : null}
    </li>
  );
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Sẵn sàng mở bán</h1>
          <p className="qtr-mute">{now}</p>
        </div>
      </div>
      <section className="qtr-card">
        <div className="mt-top">
          <b>Đang bán thật</b>
          <label className="qtr-sw">
            <O type="checkbox" data-mb="on" checked={!!on} />
            <i />
            <span>{on ? 'Đang bật' : 'Đang tắt'}</span>
          </label>
        </div>
        <p className="qtr-help">
          Bật thì app bỏ thanh toán mô phỏng, nút điền thông tin mẫu, tài khoản mẫu và mã giảm 100%. Trang quản trị đăng nhập bằng mật khẩu máy chủ. Học viên
          thấy sau khi bạn xuất bản.
        </p>
        {on && pay.length ? (
          <p className="qtr-help">
            <b>Khách chưa tự trả tiền được:</b>
            {chuoi` còn thiếu ${pay.map((x?: any) => x.t.toLowerCase()).join(', ')}. Nút mua đang mời khách nhắn tư vấn viên.`}
          </p>
        ) : null}
      </section>
      <section className="qtr-card">
        <div className="mt-top">
          <b>Hiện trên Google</b>
          <label className="qtr-sw">
            <O type="checkbox" data-mb="gg" checked={!!Mo.gg()} />
            <i />
            <span>{Mo.gg() ? 'Đang bật' : 'Đang tắt'}</span>
          </label>
        </div>
        <p className="qtr-help">
          Tắt thì Google gỡ dần app khỏi kết quả tìm kiếm, ai có link vẫn mở và học bình thường. Bật hay tắt đều mất vài ngày tới vài tuần mới thấy. Web giới
          thiệu có công tắc riêng ở Quản trị web.
        </p>
        {Mo.gg() !== (pub.googleOn === true) ? (
          <p className="qtr-help">
            <b>{chuoi`Bạn đã ${Mo.gg() ? 'bật' : 'tắt'} nhưng chưa xuất bản.`}</b>
            {' Xuất bản xong, nhờ người phụ trách kỹ thuật đưa bản mới lên app thì Google mới thấy.'}
          </p>
        ) : null}
        {on && !Mo.gg() ? (
          <p className="qtr-help">
            <b>App đang bán thật mà khách chưa tìm thấy trên Google.</b>
            {' Bạn bật công tắc này rồi xuất bản.'}
          </p>
        ) : null}
      </section>
      <section className="qtr-card">
        <div className="mt-top">
          <b>Nhãn OLMS và Demo</b>
          <label className="qtr-sw">
            <O type="checkbox" data-mb="ng" checked={!!Mo.ng()} />
            <i />
            <span>{Mo.ng() ? 'Đang bật' : 'Đang tắt'}</span>
          </label>
        </div>
        <p className="qtr-help">
          Để đội mình kiểm nội dung. Nhãn OLMS là bài app đã so và giống OLMS. Nhãn Demo là bài tự soạn, bài chưa giống OLMS, hoặc bài bạn đã sửa tay trong
          trang quản trị. App tự ẩn nhãn khi bạn bật Đang bán thật.
        </p>
      </section>
      <section className="qtr-card flush">
        <div className="qtr-ch">
          <h2>Phải xong trước khi bán</h2>
          <span className="qtr-mute">{done(T1)}</span>
        </div>
        <ul className="qtr-ul in mb-ul">
          {T1.map((x: any, iK: number) => (
            <Fragment key={iK}>{row(x)}</Fragment>
          ))}
        </ul>
      </section>
      <section className="qtr-card flush">
        <div className="qtr-ch">
          <h2>Nên xem</h2>
          <span className="qtr-mute">{done(T2)}</span>
        </div>
        <ul className="qtr-ul in mb-ul">
          {T2.map((x: any, iK: number) => (
            <Fragment key={iK}>{row(x)}</Fragment>
          ))}
        </ul>
      </section>
      <section className="qtr-card flush">
        <div className="qtr-ch">
          <h2>Cần người trả lời</h2>
        </div>
        <ul className="qtr-ul in mb-ul">
          {Mo.ASK.filter((x?: any) => !x[3] || x[3]()).map(([q, why, k]: any, iK: number) => (
            <li key={iK}>
              <span>
                <b>{q}</b>
                <br />
                <span className="qtr-mute">{why}</span>
              </span>
              <a className="qtr-btn ghost sm" href={Mo.U().secHref(k)}>
                Mở
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
