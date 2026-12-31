import { A } from './app';
import { Be } from './chung';
import { dangKy } from './man';

/* Link sai, đề đã gỡ, hay link riêng của tài khoản khác (đơn hàng, bài Mentor giao): nói vì sao và đưa về đúng khu vừa mở */
const KHU = [
  [A.url.practice(), 'Luyện tập'],
  [A.url.mocks(), 'Thi thử'],
  [A.url.courses(), 'Khóa học'],
  [A.url.more(), 'Module'],
];
function KhongThay({ rieng, khu }: { rieng: boolean; khu?: string[] }) {
  const moiVao = rieng && !!A.auth?.guest;
  return (
    <div className="card empty">
      <Be mood="sad" s={96} />
      <h2>{A.uiTx('nfT')}</h2>
      <p className="muted">{A.uiTx(rieng ? 'nfOwn' : 'nfS')}</p>
      <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
        {moiVao ? (
          <button type="button" className="btn b-r" data-login="page">
            {A.uiTx('loginBtn')}
          </button>
        ) : null}
        {khu ? (
          <a className={'btn ' + (moiVao ? 'b-o' : 'b-r')} href={khu[0]}>
            {A.uiTx('nfUp', { trang: khu[1] })}
          </a>
        ) : null}
        <a className={'btn ' + (khu || moiVao ? 'b-o' : 'b-r')} href="#/">
          Về trang chủ
        </a>
      </div>
    </div>
  );
}
dangKy('notFound', () => {
  const h = A.loc.hash;
  return {
    title: 'Không tìm thấy',
    none: true, /* trợ lý bé biết trang này không có (assist-open.js) */
    than: <KhongThay rieng={/^#\/(thanh-toan\/don-hang|luyen-tap\/bai-mentor|dang-ky-thi)\//.test(h)} khu={KHU.find((x) => h.indexOf(x[0] + '/') === 0)} />,
  };
});
