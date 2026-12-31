import { A, chu } from './app';
import { Be, IcMua, Icon } from './chung';
import { dangKy } from './man';

/* Trang cần tài khoản mà khách mở (link Tiến độ, Hồ sơ, Đăng ký thi, Lộ trình...): một thẻ nói vì sao, nút Tạo tài khoản và Đăng nhập */
export function TheDangNhap({ ly }: { ly: string }) {
  return (
    <section className="card pad empty lg-wall flex flex-col items-center text-center gap-2.5 max-w-[560px] mx-auto my-6 [&_h2]:m-0">
      <Be mood="hi" s={96} />
      <h2>
        <Icon ve="lock" s={20} />
        {' ' + chu('guestWallTitle', 'Đăng nhập để dùng phần này')}
      </h2>
      <p className="muted">
        {chu('loginWhy_' + ly, '') ||
          chu('guestWallText', 'Phần này cần tài khoản để lưu tiến độ của bạn. Bạn tạo tài khoản miễn phí, phần đã học thử vẫn được giữ lại.')}
      </p>
      <div className="acts">
        <button type="button" className="btn b-r" data-login={ly} data-login-tab="signup">
          {chu('signupBtn', 'Tạo tài khoản')}
        </button>
        <button type="button" className="btn b-o" data-login={ly}>
          {chu('loginBtn', 'Đăng nhập')}
        </button>
      </div>
    </section>
  );
}
dangKy('loginWall', (ten, ly) => ({ title: ten!, than: <TheDangNhap ly={ly!} /> }));

/* Mở thẳng một đề đang khóa (link, Kế hoạch...): nói lý do và nút mua, gia hạn đúng kỳ thi. dang: mở từ Luyện theo dạng câu, dạng này chỉ có trong đề đang khóa */
function DeKhoa({ ky, dang, ve }: { ky: string; dang: boolean; ve: string }) {
  const t = (k: string, d: string) => chu(k, d).replace(/\{ky\}/g, ky),
    het = A.examExp(ky),
    thu = A.tryCount(ky);
  if (A.deTam(ky))
    return (
      <div className="card empty les-lock">
        <Be mood="think" s={88} />
        <h2>{A.uiTx('deTamT', { ky })}</h2>
        <p className="muted">{A.uiTx('deTamS', { ky })}</p>
        <a className="btn b-o" href={ve}>
          {t('testLockBack', 'Về danh sách đề')}
        </a>
      </div>
    );
  return (
    <div className="card empty les-lock">
      <Be mood="think" s={88} />
      <h2>
        {A.auth!.trial
          ? t('tryDeT', 'Đề này chưa mở trong bản học thử')
          : het
          ? t('testLockExpT', 'Khóa {ky} của bạn đã hết hạn')
          : dang
            ? t('testLockQ', 'Dạng câu này nằm trong các đề của khóa {ky}')
            : t('testLockT', 'Đề này mở khi bạn có khóa {ky} còn hạn')}
      </h2>
      <p className="muted">
        {A.auth!.trial
          ? t('tryDeX', 'Bạn chọn đề không có ổ khóa nhé.')
          : het
          ? t('testLockExpX', 'Bài đã làm vẫn được giữ. Bạn gia hạn khóa để làm tiếp nhé.')
          : thu.p || thu.m
            ? t('testLockX', 'Bạn đang dùng thử vài đề {ky}. Các đề còn lại nằm trong khóa học.')
            : t('testNoTry', 'Khi có khóa {ky} còn hạn, bạn làm được các đề {ky}.')}
      </p>
      <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
        <button type="button" className="btn b-r" data-testbuy={ky}>
          <IcMua s={18} hoi={false} />
          {' ' + (het ? t('testLockExpB', 'Gia hạn khóa') : t('testLockB', 'Xem khóa {ky}'))}
        </button>
        <a className="btn b-o" href={ve}>
          {t('testLockBack', 'Về danh sách đề')}
        </a>
      </div>
    </div>
  );
}
dangKy('testWall', (ten, loai, id, dang) => {
  const ky = A.testExam(loai as 'm' | 'p', id!),
    ve = loai === 'm' ? A.url.khoThi(ky) : A.url.kho(ky);
  return { title: ten!, crumb: [ve, ten!], than: <DeKhoa ky={ky} dang={!!dang} ve={ve} /> };
});
