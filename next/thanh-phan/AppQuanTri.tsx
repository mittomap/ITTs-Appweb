import { V } from '../lib/trang';
import { DauTrang, Font, Goi, Ma } from './goi';

/* Trang quản trị (mentor: Cổng Mentor). Các trang vẽ bằng ../man/quan-tri vào #admin.
   Quản trị: khach/kho.ts tải bản mới nhất từ database (khóa, bài, đề, nháp chung) rồi mới nạp mã. Cổng Mentor chỉ cần nội dung đã xuất bản, lấy thẳng không qua bộ đệm (?moi) */
export function AppQuanTri({ mentor }: { mentor?: boolean }) {
  return (
    <>
      <DauTrang />
      <Ma js="document.body.className='qtr'" />
      <div id="admin" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `<p style="margin:40vh 0 0;text-align:center;font:600 17px/1.5 Plus Jakarta Sans,system-ui,sans-serif;color:#5B6472" role="status">Đang mở ${mentor ? 'Cổng Mentor' : 'trang quản trị'}…</p>` }} />
      <noscript>Cần bật JavaScript để dùng trang quản trị.</noscript>
      <Font />
      <Goi ten={mentor ? 'co-mentor' : 'co-qt'} />
      {mentor ? <><script src="/content-data.js?moi=1" />{['hv', 'hoc', 'sau', 'react', 'admin'].map((t) => <Goi key={t} ten={t} />)}</> : <Ma js={`ITTS_KHO.mo(['app','admin'].map(function(n){return '/goi/'+n+'-${V}.js'}))`} />}
    </>
  );
}
