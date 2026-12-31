import { A, O, qua } from './nen';

/* Cài đặt › Đo lường quảng cáo. Dữ liệu và luật kiểm mã: src/admin/do-luong-qt.js */
const Dl = qua('doLuongQt');
const O_MA = ({ k, ten, vd, nho }: { k: string; ten: string; vd: string; nho: string }) => (
  <label className="qtr-f mt-4">
    <span>{ten}</span>
    <O className="qtr-in" data-dl={k} value={Dl.go[k] ?? Dl.lay()[k] ?? ''} placeholder={vd} maxLength={300} spellCheck={false} autoComplete="off" aria-invalid={Dl.loi[k] ? true : undefined} />
    {Dl.loi[k] ? (
      <p className="er-err" role="alert">
        {Dl.loi[k] + ' Chưa lưu.'}
      </p>
    ) : null}
    <small className="qtr-mute">{nho}</small>
  </label>
);
const Bat = ({ k, on }: { k: string; on: boolean }) => (
  <label className="qtr-sw">
    <O type="checkbox" data-dl={k} checked={on} />
    <i />
    <span>{on ? 'Đang bật' : 'Đang tắt'}</span>
  </label>
);

export function page() {
  const d = Dl.lay(),
    p = Dl.pub(),
    khac = Object.keys(d).some((k) => d[k] !== p[k]);
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Đo lường quảng cáo</h1>
          <p className="qtr-mute">
            {A.nvQt.han() ? 'Các mã Facebook, Google app đang dùng.' : khac ? 'Bạn vừa sửa nhưng chưa xuất bản, app vẫn chạy mã cũ.' : 'Các mã Facebook, Google của app. Sửa xong, bạn xuất bản thì app mới đổi theo.'}
          </p>
        </div>
      </div>
      <section className="qtr-card">
        <div className="mt-top">
          <b>Meta Pixel</b>
          <Bat k="pixelOn" on={d.pixelOn !== false} />
        </div>
        <p className="qtr-help">Đếm lượt xem trang, bấm gọi hoặc Zalo, tạo tài khoản. Chỉ chạy khi người xem đồng ý cookie.</p>
        <O_MA k="pixel" ten="Mã Pixel" vd="1234567890123456" nho="Web giới thiệu lấy theo mã này và công tắc này trong lần cập nhật kế tiếp." />
        <p className="qtr-help">
          Máy chủ cũng gửi các sự kiện này cho Facebook (Conversions API). Khóa của phần đó là bí mật nên nằm trên máy chủ, không có ở đây. Đổi sang Pixel
          khác thì bạn nhờ người phụ trách kỹ thuật đổi khóa theo.
        </p>
        <div className="mt-top mt-4">
          <b>Hỏi gửi số điện thoại</b>
          <Bat k="sdtOn" on={d.sdtOn === true} />
        </div>
        <p className="qtr-help">
          Thêm một ô không bắt buộc ở form tạo tài khoản và form tư vấn trên web, để trống sẵn. Ai tích thì máy chủ mới gửi số đã mã hóa cho Facebook. Web đổi
          theo trong lần cập nhật kế tiếp.
        </p>
      </section>
      <section className="qtr-card">
        <div className="mt-top">
          <b>Google Tag Manager</b>
          <Bat k="gtmOn" on={d.gtmOn !== false} />
        </div>
        <p className="qtr-help">Google Analytics chạy bên trong Tag Manager. App và web dùng chung một mã, trong báo cáo thì phân biệt bằng tên miền.</p>
        <O_MA k="gtm" ten="Mã Tag Manager" vd="GTM-ABC1234" nho="Chỉ chạy ở app.thetutors.edu.vn, bản thử của đội ngũ không tính vào số liệu. Tag Manager của web sửa ở Quản trị web." />
      </section>
      <section className="qtr-card">
        <b>Xác minh tên miền app.thetutors.edu.vn</b>
        <p className="qtr-help">Bạn dán mã hoặc dán cả thẻ meta đều được. Xuất bản xong, đợi khoảng một phút rồi mới bấm Xác minh bên Facebook hoặc Google.</p>
        <O_MA k="fbVerify" ten="Facebook (Trình quản lý kinh doanh)" vd="Mã trong thẻ facebook-domain-verification" nho="Đang dùng để giữ xác minh. Xóa đi thì Facebook có thể bỏ xác minh tên miền." />
        <O_MA k="ggVerify" ten="Google Search Console" vd="Mã trong thẻ google-site-verification" nho="Để trống nếu tên miền đã được xác minh qua thetutors.edu.vn." />
      </section>
    </>
  );
}
