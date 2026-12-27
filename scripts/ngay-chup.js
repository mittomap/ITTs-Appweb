/* Chụp ảnh, quay clip vào Chủ nhật (ngày nghỉ trong lịch học) thì Trang chủ, Lộ trình thiếu bài học trong ngày: cho trang thấy ngày thứ Hai kế tiếp.
   Dùng: await trang.addInitScript(require('./ngay-chup.js')) (guidebook/build.js, clip-khach.js). Hàm chạy trong trình duyệt nên không dùng biến ngoài. */
'use strict';
module.exports = () => { const D = Date; if (new D().getDay() !== 0) return; const T = 864e5;
  window.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + T); } static now() { return D.now() + T; } }; };
