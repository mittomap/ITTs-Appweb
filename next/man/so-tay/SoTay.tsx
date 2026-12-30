import { A } from '../nen/app';
import { dangKy, useDuLieu } from '../nen/man';

/* Sổ tay hướng dẫn trong app: chỉ cuốn học viên. Bộ dựng A.gbHtml (src/js/guidebook.js) còn dùng chung với trang quản trị nên ở đây đặt nguyên chuỗi vào một khung:
   phần tìm trang, sáng số, phóng to ảnh do guidebook.js tự sửa trong khung đó. */
const CUON = 'hoc-vien';
function SoTay({ trang }: { trang?: string }) {
  useDuLieu();
  A.gbHref = (_, p) => '#/so-tay' + (p ? '/' + encodeURIComponent(p) : '');
  const h = A.gbHtml({
    books: [CUON],
    book: CUON,
    page: trang,
    q: A.gbQ || '',
    href: A.gbHref,
    open: (p) => {
      const o = p.open || '',
        k = /^#\/khoa-hoc\/([\w-]+)/.exec(o); /* bài mẫu của kỳ thi đang ẩn: mở trang Khóa học */
      return k && !A.findCourse(k[1]!) && A.examList().every((e) => e.toLowerCase() !== k[1]) ? '#/khoa-hoc' : o;
    },
    print: (b) => 'huong-dan/index.html#' + b,
  });
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: h }} />;
}
dangKy('guidebook', (trang) => ({
  title: (trang && A.gbTitle(CUON, trang)) || 'Sổ tay hướng dẫn',
  crumb: trang ? ['#/so-tay', 'Sổ tay hướng dẫn'] : undefined,
  edit: () => '#/noi-dung-so-tay' + (trang ? A.gbEdit(trang) : ''),
  than: <SoTay trang={trang} />,
}));
