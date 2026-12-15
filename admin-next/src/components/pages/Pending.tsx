'use client';
/* Trang chưa chuyển sang bản Next.js: nói rõ vì sao trống và đang làm ở giai đoạn nào (xem docs/admin-next). */
import Link from 'next/link';
import { SEC } from '@/lib/schema/sections';
import { editHref } from '@/lib/schema/routes';

const WHY: Record<string, { why: string; links?: [string, string][] }> = {
  reports: { why: 'Phản ánh do học viên gửi từ app. Trang này sẽ có khi app học viên gửi phản ánh về máy chủ (giai đoạn 3).' },
  consults: { why: 'Yêu cầu tư vấn do học viên gửi từ hộp Mua thêm của app (lựa chọn Được tư vấn trước). Trang này sẽ có khi app gửi yêu cầu về máy chủ (giai đoạn 3). Chữ và công tắc bật tắt vẫn sửa được ngay.', links: [['Được tư vấn trước', editHref('CONSULT')]] },
  examregs: { why: 'Hồ sơ đăng ký thi do học viên nộp từ app, kèm ảnh giấy tờ. Trang này sẽ có khi app gửi hồ sơ về máy chủ và có kho ảnh riêng (giai đoạn 3).', links: [['Đơn vị tổ chức thi', editHref('EXAM_CENTERS')], ['Lịch thi', editHref('EXAM_SESSIONS')]] },
  pace: { why: 'Báo cáo tốc độ làm bài tính từ dữ liệu học thật của học viên. Trang này sẽ có khi app gửi kết quả học về máy chủ (giai đoạn 3).' },
  guide: { why: 'Sổ tay công việc và nút “Chỉ tôi làm” sẽ chuyển sang ở giai đoạn 3, cùng hướng dẫn từng trang. Nội dung các việc vẫn sửa được ngay.', links: [['Sổ tay công việc', editHref('ADMIN_GUIDES')], ['Hướng dẫn trang quản trị', editHref('ADMIN_TOUR')]] },
  sotay: { why: 'Sổ tay bằng ảnh sẽ chuyển sang ở giai đoạn 3. Chữ của sổ tay vẫn sửa được ngay.', links: [['Nội dung sổ tay bằng ảnh', editHref('GUIDEBOOK')], ['Tên và lời mở đầu sổ tay', editHref('GUIDEBOOK_BOOKS')]] }
};

export function PendingPage({ id }: { id: string }) {
  const s = SEC[id], w = WHY[id] || { why: 'Trang này đang được chuyển sang bản mới.' };
  return (<>
    <nav className="ad-crumb" aria-label="Đường dẫn"><span aria-current="page">{s ? s.g + ' › ' + s.name : 'Trang quản trị'}</span></nav>
    <div className="ad-ph"><div><h1>{s ? s.name : 'Không có trang này'} <span className="ad-tag amb">Đang chuyển sang bản mới</span></h1></div></div>
    <section className="ad-card"><p>{w.why}</p>
      {w.links && <div className="ad-row">{w.links.map(([t, h]) => <Link key={h} className="ad-btn ghost sm" href={h}>{t}</Link>)}</div>}
    </section>
  </>);
}

export function NotFoundPage() {
  return (<section className="ad-card"><h2>Không có trang này</h2><p className="ad-mute">Link có thể đã đổi hoặc mục vừa bị xóa.</p><Link className="ad-btn ghost" href="/">Về Bảng điều khiển</Link></section>);
}
