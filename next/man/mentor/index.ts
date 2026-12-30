/* Hàng chờ Hỏi Mentor (A.mq), dùng chung app học viên, trang quản trị, Cổng Mentor. next/scripts/goi-man.mjs gói thành src/js/mentorq.js.
   Thứ tự dưới đây có nghĩa: hang-cho.ts tạo A.mq, các file sau gắn thêm vào. */
import './hang-cho';
import './thiet-bi';
import './tab';
import { batBaoLuot } from './bao-luot';
import { migrateNotes } from './ghi-chu-cu';

if (!window.ITTS_ADMIN) {
  setTimeout(() => {
    try {
      migrateNotes();
    } catch (e) {
      /* bỏ qua */
    }
  }, 0);
  batBaoLuot();
}
