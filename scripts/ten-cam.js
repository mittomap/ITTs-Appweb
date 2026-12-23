/* Google Apps Script giữ riêng hai tên trường "sid" và "c": gửi giá trị không phải số là Google trả trang lỗi 400, mã .gs không chạy (đo trên máy chủ thật 23/12/2026).
   Máy chủ giả nào cũng gọi hàm này trước khi chạy mã .gs, để bài kiểm hỏng y như bản thật. Trả tên bị cấm, hoặc '' nếu ổn. */
module.exports = (p) => ['sid', 'c'].find((k) => p && p[k] != null && p[k] !== '' && !/^\d+$/.test(String(p[k]))) || '';
