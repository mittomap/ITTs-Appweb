/* Chèn TRƯỚC src/js/content.js, sau file dữ liệu: ở bản Next.js, bấm Xuất bản là học viên thấy ngay và bài học, đề là nháp chung trên máy chủ.
   Hướng dẫn nhân sự viết cho bản tĩnh (tải file, nháp chỉ ở một máy) nên đổi đúng những câu đó. Câu gốc đổi mà quên đổi ở đây thì scripts/chuan-bi.mjs dừng. */
(function (A) {
  var D = [
    ['nội dung chỉ nằm trên máy này. Muốn học viên thấy, bạn vào đây để xuất bản và tải bản sao lưu.', 'nội dung mới là bản nháp. Muốn học viên thấy, bạn vào đây để xuất bản.'],
    ['Trình soạn tự lưu vào bản nháp trên máy này nên bạn không cần bấm Lưu.', 'Trình soạn tự gửi bản nháp lên máy chủ nên bạn không cần bấm Lưu, sang máy khác vẫn soạn tiếp được.'],
    ['Bản nháp đã lưu trên máy này nhưng học viên chưa thấy.', 'Bản nháp đã lưu nhưng học viên chưa thấy.'],
    ['Bạn tải file content-data.js và đưa lên website, thường là nhờ người phụ trách kỹ thuật. File lên xong, bạn bấm Đánh dấu đã xuất bản. Trước đó học viên vẫn thấy bản cũ.', 'Bạn chọn mục muốn đưa lên rồi bấm Xuất bản. Khoảng một phút sau học viên mở app là thấy. Lỡ sai thì chọn một bản cũ ở danh sách bên dưới để dùng lại.'],
    ['Bản nháp chỉ nằm trong trình duyệt này, nên sẽ mất nếu bạn xóa dữ liệu duyệt web hoặc đổi máy. Bạn nên tải bản sao lưu sau mỗi buổi làm việc. Khi sang máy khác, bạn chọn Nhập từ file sao lưu.', 'Nháp bài học, đề nằm trên máy chủ. Nháp các mục khác (giá, chữ trên app, hướng dẫn) chỉ nằm trong trình duyệt này, nên bạn tải bản sao lưu trước khi đổi máy.'],
    ['Bấm Lưu thay đổi (trình soạn tự lưu): thay đổi vào bản nháp, chỉ máy này thấy.', 'Bấm Lưu thay đổi (trình soạn tự lưu): thay đổi vào bản nháp, học viên chưa thấy.'],
    ['Mở Xuất bản & sao lưu, bấm Tải file xuất bản.', 'Mở Xuất bản & sao lưu, tích các mục muốn đưa lên.'],
    ['Gửi file cho người phụ trách kỹ thuật (tên ghi ngay ở trang đó) để đưa lên website.', 'Bấm Xuất bản. Khoảng một phút sau học viên mở app là thấy.'],
    ['Bấm Đánh dấu đã xuất bản. Học viên thấy nội dung mới khi mở hoặc tải lại app.', 'Lỡ xuất bản sai: chọn bản cũ ở Các lần xuất bản gần đây, bấm Dùng lại.'],
    ['Bước 2: Tải file xuất bản', 'Bước 2: Xuất bản'],
    ['Bạn bấm Tải file xuất bản, gửi file cho người phụ trách kỹ thuật đưa lên website, xong thì bấm Đánh dấu đã xuất bản. Trước đó học viên vẫn thấy bản cũ.', 'Bạn tích các mục muốn đưa lên rồi bấm Xuất bản. Khoảng một phút sau học viên mở app là thấy.'],
    ['Bản nháp chỉ nằm trong trình duyệt này nên bạn nên tải bản sao lưu sau mỗi buổi làm việc. Khi sang máy khác, bạn chọn Nhập từ file sao lưu.', 'Nháp bài học, đề nằm trên máy chủ. Nháp các mục khác chỉ nằm trong trình duyệt này nên bạn tải bản sao lưu trước khi đổi máy.'],
    ['nội dung thành bản nháp và chỉ máy này thấy. Học viên thấy', 'nội dung thành bản nháp. Học viên thấy'],
    ['Bản nháp và hồ sơ thi chỉ nằm trên trình duyệt đang dùng, và bạn xuất bản bằng cách tải file.', 'Những việc app chưa làm được, để bạn khỏi tìm.']
  ];
  var doi = function (v) { if (typeof v === 'string') { D.forEach(function (d) { v = v.split(d[0]).join(d[1]); }); return v; } if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { v[k] = doi(v[k]); }); return v; };
  ['ADMIN_TOUR', 'ADMIN_GUIDES', 'GUIDEBOOK'].forEach(function (k) { if (A[k]) A[k] = doi(A[k]); });
})(window.App);
