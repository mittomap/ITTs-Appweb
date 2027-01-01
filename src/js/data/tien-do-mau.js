/* Số liệu của hai khối biểu đồ đầu trang Tiến độ (next/man/hoc-vien/BieuDo.tsx).
   ĐANG LÀ DỮ LIỆU MẪU (Team academic 30/12/2026: "data mẫu cũng được, tui sẽ chỉ và soạn dữ liệu cấu trúc đề các fill data thật sau").
   Khi có cách tính thật: cho A.tienDo.bieuDo(mã chặng) (src/js/views/pages.js) trả về đúng hình dạng này, bỏ mau hoặc đặt mau: false thì nhãn "Dữ liệu mẫu" tự ẩn. Giải thích từng ô: docs/luong/nen-chung.md, mục Biểu đồ Tiến độ. */
(function (A) {
  A.TIEN_DO_MAU = {
    mau: true,
    baiHoc: { xong: 12, dang: 5, chua: 19 }, /* số bài; phần trăm màn tự tính */
    phutNgay: { mucTieu: 45, ds: [['Thứ 2', 45], ['Thứ 3', 30], ['Thứ 4', 60], ['Thứ 5', 25], ['Thứ 6', 50], ['Thứ 7', 75], ['CN', 40]] }, /* [tên ngày, số phút] */
    diemTuan: [['Tuần 1', 62], ['Tuần 2', 72], ['Tuần 3', 72], ['Tuần 4', 66], ['Tuần 5', 82]], /* [tên tuần, điểm trên 100]; có đủ tuần tăng, giảm, đi ngang để thấy ba màu */
    kyNang: [['core', 82], ['listening', 75], ['reading', 68], ['writing', 60], ['speaking', 70]] /* [mã kỹ năng, điểm trên 100, null nếu chưa có điểm]; Core chỉ hiện khi chặng đang xem là APTIS */
  };
})(window.App);
