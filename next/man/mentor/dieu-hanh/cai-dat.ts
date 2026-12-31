import { A } from '../gio';
import { K, esc, PORTAL } from './trang-thai';

export const mqTHint0 = (() => {
  try {
    return !!localStorage.getItem('itts-mq-thint');
  } catch (er) {
    return true;
  }
})();
export const mqTime = (t: any) => A.mq.when(t); /* "15:09" hôm nay, "15:09 14/12" ngày khác, theo giờ VN (giống trang Hỏi Mentor) */
export const mqFiles = (L: any) => (L && L.length ? '<br>' + L.map((f: any) => `<span class="tag">${esc(f.name)}</span>`).join(' ') : '');
/* Máy chủ chạy thử (Apps Script): mật khẩu máy chủ lưu trên máy này; cài đặt hàng chờ gửi lên máy chủ khi đổi */
export const MQ_CFG_KEYS = [
  'on',
  'slots',
  'days',
  'rooms',
  'turnMins',
  'lastMins',
  'callSecs',
  'breakSecs',
  'maxCalls',
  'maxQueue',
  'autoNext',
  'freeAsks',
  'validMonths',
];
export const mqCfgSync = () => {
  if (PORTAL || !A.mq || !A.mq.api() || !localStorage.getItem(A.mq.AKEY)) return; /* Cổng Mentor không gửi cài đặt (việc của quản trị) */
  if ((A as any).nvQt && (A as any).nvQt.han()) return; /* chức danh không có quyền cài đặt: gửi là máy chủ từ chối, hiện báo lỗi vô cớ */
  const C = A.mq.cfg(),
    o: Record<string, any> = {};
  MQ_CFG_KEYS.forEach((k) => {
    if (C[k] != null) o[k] = C[k];
  });
  const ban = ((A.CONTENT_PUBLISHED || {}).RULES || {}).selling === true,
    tat = !ban && localStorage.getItem('itts-mq-tatban') === '1';
  if (ban) o.ban = 1; /* đã xuất bản Đang bán thật: máy chủ tự kiểm gói Mentor của từng tài khoản (mentor.gs mqQuyen) */
  const j = JSON.stringify(o),
    sent = A.mq.api() + j;
  if (!tat && localStorage.getItem('itts-mq-cfgsent') === sent) return;
  A.mq.send('cfg', Object.assign({ cfg: j }, tat ? { tatban: '1' } : {})).then((r: any) => {
    if (r && r.ok) {
      localStorage.setItem('itts-mq-cfgsent', sent);
      if (tat) localStorage.removeItem('itts-mq-tatban');
    }
  }); /* tatban: vừa tắt Đang bán thật ở máy này và đã xuất bản (mo-ban.js) */
};
/* Lượt đã gặp (hôm nay và gần đây) + cộng bù: ghi nhận sai sót (Zoom lỗi, mentor vắng, trừ nhầm), cộng lại buổi cho học viên, ghi lý do, người cộng, giờ */
export const mqAnsD: Record<string, any> = {}; /* Tin nhắn hỏi Mentor: câu trả lời đang gõ dở theo mã câu hỏi */
export const MQ_WHY = {
  time: 'hết giờ lượt',
  self: 'học viên rời phòng',
  mentor: 'mentor kết thúc',
  nocall: 'gọi không vào',
  closed: 'hết ca',
  gone: 'học viên vắng quá lâu',
};

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  /* ---------------- Điều hành buổi (Hỏi Mentor qua Zoom, src/js/mentorq.js) ----------------
     Mentor xem ai đang trong phòng, ai đang chờ, mời người kế tiếp, trả lời tin nhắn hỏi Mentor. Dùng cài đặt đang sửa (W.MENTOR_ROOM). */
  A.mqCfg = () => K.W.MENTOR_ROOM;
}
