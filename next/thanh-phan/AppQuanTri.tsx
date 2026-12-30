import { V } from '../lib/trang';
import { DauTrang, Font, Goi, Ma } from './goi';

/* Màn chờ: chữ ở chính giữa màn hình. Kiểu viết ngay trong thẻ vì hiện trước khi CSS tới, và phải thoát lưới hai cột của #admin lúc CSS tới. Cổng Mentor bản tĩnh: CHO ở scripts/trang-goi.js, sửa cả hai */
const CHO = 'position:fixed;inset:0;margin:auto;height:fit-content;padding:0 24px;text-align:center;font:600 17px/1.5 Plus Jakarta Sans,system-ui,sans-serif;color:#5B6472';

/* Trang quản trị (mentor: Cổng Mentor). Các trang vẽ bằng ../man/quan-tri vào #admin.
   Quản trị: khach/kho.ts tải bản mới nhất từ database (khóa, bài, đề, nháp chung) rồi mới nạp mã; chưa đăng nhập thì hiện ô đăng nhập trước, gõ vào ô thì bài tải ngầm. Mã app, admin tải song song với bài (preload). Cổng Mentor chỉ cần nội dung đã xuất bản, lấy thẳng không qua bộ đệm (?moi) */
export function AppQuanTri({ mentor }: { mentor?: boolean }) {
  return (
    <>
      <DauTrang />
      <Ma js="document.body.className='qtr'" />
      <div id="admin" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `<p style="${CHO}" role="status">Đang mở ${mentor ? 'Cổng Mentor' : 'trang quản trị'}…</p>` }} />
      <noscript>Cần bật JavaScript để dùng trang quản trị.</noscript>
      <Font />
      {mentor ? null : ['app', 'admin'].map((t) => <link key={t} rel="preload" as="script" href={`/goi/${t}-${V}.js`} />)}
      <Goi ten={mentor ? 'co-mentor' : 'co-qt'} />
      {mentor ? <><script src="/content-data.js?moi=1" />{['hv', 'hoc', 'sau', 'react', 'admin'].map((t) => <Goi key={t} ten={t} />)}</> : <Ma js={`ITTS_KHO.mo(['app','admin'].map(function(n){return '/goi/'+n+'-${V}.js'}))`} />}
    </>
  );
}
