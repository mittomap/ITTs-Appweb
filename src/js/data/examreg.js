/* Lịch thi thật và đơn vị tổ chức thi VSTEP, APTIS cho trang Đăng ký thi.
   Lịch đổi thường xuyên: sửa ở trang quản trị (mục Đăng ký thi › Đơn vị tổ chức thi, Lịch thi) rồi xuất bản.
   Mỗi đơn vị ghi nguồn (src) và ngày cập nhật (updated) để học viên biết lịch lấy từ đâu, khi nào.
   Ngày dạng YYYY-MM-DD. close = hạn cuối nộp hồ sơ; để trống nếu đơn vị chưa công bố hạn. */
(function (A) {
  const UPD = '2026-12-11';
  A.EXAM_CENTERS = [
    { id: 'ulis', exam: 'VSTEP', name: 'Trường ĐH Ngoại ngữ, ĐHQG Hà Nội', city: 'Hà Nội', addr: 'Giảng đường B3, số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội', fee: 1800000,
      tests: ['VSTEP.3-5 (bậc 3 đến 5), thi trên máy tính'], deadline: 'Nộp hồ sơ online khoảng 1 tháng, đóng trước ngày thi 10 ngày',
      docs: ['Ảnh chân dung chụp trong vòng 6 tháng', 'Ảnh mặt trước và mặt sau CCCD hoặc hộ chiếu còn hiệu lực', 'Lệ phí 1.800.000đ'],
      note: 'Không tổ chức nếu dưới 100 thí sinh, hồ sơ chuyển sang kỳ sau. Rút hồ sơ trước ngày thi 10 ngày được hoàn 50% lệ phí. Có điểm sau 3 đến 5 ngày, nhận chứng chỉ sau 14 ngày làm việc. Lịch năm 2027 chưa công bố.',
      src: 'https://vstep.vnu.edu.vn/lich-thi-dgnl-tieng-anh-vstep-3-5-tren-may-tinh-nam-2026/', srcName: 'Thông báo 6672/TB-ĐHNN ngày 12/12/2025', updated: UPD },
    { id: 'hanu', exam: 'VSTEP', name: 'Trường Đại học Hà Nội', city: 'Hà Nội', addr: 'Km 9 Nguyễn Trãi, Hà Nội', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Trường thông báo hạn nộp hồ sơ theo từng đợt',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Lịch dự kiến năm 2026. Lệ phí và hạn nộp theo thông báo từng đợt.',
      src: 'https://tec.hanu.vn/a/227937/Ke-hoach-to-chuc-thi-danh-gia-nang-luc-ngoai-ngu-theo-Khung-nang-luc-ngoai-ngu-6-bac-dung-cho-Viet-Nam-nam-2026', srcName: 'Kế hoạch thi năm 2026 của ĐH Hà Nội (tổng hợp qua PREP, cập nhật 17/11/2026)', updated: UPD },
    { id: 'hnue', exam: 'VSTEP', name: 'Trường ĐH Sư phạm Hà Nội', city: 'Hà Nội', addr: '136 Xuân Thủy, Cầu Giấy, Hà Nội', fee: 0,
      tests: ['VSTEP bậc 2 (A2)', 'VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Thu hồ sơ khoảng 1 đến 2 tuần trước ngày thi',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Thi trên máy tính. Lịch năm 2027 chưa công bố.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'hub', exam: 'VSTEP', name: 'Trường ĐH Ngân hàng TP.HCM', city: 'TP.HCM', addr: '36 Tôn Thất Đạm, Sài Gòn, TP.HCM', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Trường thông báo hạn nộp theo từng đợt',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Lịch dự kiến, thi gần như mỗi tuần. Cần xác nhận lại với trường trước khi nộp.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'hcmue', exam: 'VSTEP', name: 'Trường ĐH Sư phạm TP.HCM', city: 'TP.HCM', addr: '280 An Dương Vương, Chợ Quán, TP.HCM', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Hạn đăng ký khoảng 3 tuần trước ngày thi',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Khoảng 2 tháng một kỳ. Kỳ gần nhất 01/11/2026; lịch năm 2027 chưa công bố.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'ufl', exam: 'VSTEP', name: 'Trường ĐH Ngoại ngữ, ĐH Đà Nẵng', city: 'Đà Nẵng', addr: '131 Lương Nhữ Hộc, Đà Nẵng', fee: 0,
      tests: ['VSTEP.3-5 (bậc 3 đến 5)'], deadline: 'Nộp lệ phí và hồ sơ trong khoảng 1 đến 2 tuần, đóng trước ngày thi khoảng 2 tuần',
      docs: ['Ảnh chân dung', 'Ảnh 2 mặt CCCD hoặc hộ chiếu'], note: 'Mỗi tháng 1 đợt. Lịch năm 2027 chưa công bố.',
      src: 'https://prepedu.com/vi/blog/lich-thi-vstep', srcName: 'Tổng hợp lịch thi 36 trường của PREP (cập nhật 17/11/2026)', updated: UPD },
    { id: 'aptis-hn', exam: 'APTIS', name: 'Aptis ESOL tại Hà Nội (VTED, ECOMS)', city: 'Hà Nội', addr: '188 Cầu Giấy; ĐH Công nghiệp Hà Nội (298 Cầu Diễn); Tòa EFL, ĐH Kinh tế Quốc dân (207 Giải Phóng)', fee: 2000000,
      tests: ['Aptis ESOL General (B1 đến C1)', 'Aptis ESOL Advanced (C1 đến C2)', 'Aptis ESOL for Teachers', 'Aptis ESOL for Teens (1.800.000đ)'], deadline: 'Đăng ký trước ngày thi 11 ngày',
      docs: ['Email cá nhân của thí sinh (bắt buộc)', 'Số CCCD hoặc hộ chiếu, ngày hết hạn, nơi cấp', 'Ảnh 2 mặt CCCD (không bắt buộc)', 'Lệ phí 2.000.000đ (for Teens 1.800.000đ)'],
      note: 'Đề và chứng chỉ của British Council; đơn vị liên kết được Bộ GD&ĐT phê duyệt tổ chức thi. Có kết quả và nhận chứng chỉ sau khoảng 10 ngày. Thi ca sáng hoặc chiều.',
      src: 'https://aptistests.vn', srcName: 'aptistests.vn và danh sách địa điểm của British Council', updated: UPD },
    { id: 'aptis-hcm', exam: 'APTIS', name: 'Aptis ESOL tại TP.HCM (ECOMS, VTED, Atlantic Link)', city: 'TP.HCM', addr: '20-22-24 Huỳnh Mẫn Đạt; ĐH Công thương (140 Lê Trọng Tấn); Vincom Plaza, 50 Lê Văn Việt', fee: 2000000,
      tests: ['Aptis ESOL General (B1 đến C1)', 'Aptis ESOL Advanced (C1 đến C2)', 'Aptis ESOL for Teachers', 'Aptis ESOL for Teens (1.800.000đ)'], deadline: 'Đăng ký trước ngày thi 11 ngày',
      docs: ['Email cá nhân của thí sinh (bắt buộc)', 'Số CCCD hoặc hộ chiếu, ngày hết hạn, nơi cấp', 'Ảnh 2 mặt CCCD (không bắt buộc)', 'Lệ phí 2.000.000đ (for Teens 1.800.000đ)'],
      note: 'Đề và chứng chỉ của British Council; đơn vị liên kết được Bộ GD&ĐT phê duyệt tổ chức thi. Có kết quả và nhận chứng chỉ sau khoảng 10 ngày. Thi ca sáng hoặc chiều.',
      src: 'https://aptistests.vn', srcName: 'aptistests.vn và danh sách địa điểm của British Council', updated: UPD }
  ];

  const S = [];
  const add = (center, date, close, note, date2, open) => S.push({ id: center + '-' + date, center, date, date2: date2 || '', open: open || '', close: close || '', note: note || '' });
  add('ulis', '2026-12-12', '2026-12-02', '', '', '2026-11-12');
  add('hanu', '2026-12-08', '', '', '2026-12-09');
  add('hanu', '2026-12-26', '', 'Hạn nộp theo thông báo của trường', '2026-12-27');
  add('hnue', '2026-12-19', '2026-12-06', 'Bài thi bậc 3, 4, 5 trên máy tính', '2026-12-20', '2026-12-01');
  add('ufl', '2026-12-12', '2026-11-27', '', '2026-12-13', '2026-11-23');
  [['11', '13'], ['18', '20'], ['22', '24'], ['29', '31']].forEach(([a, b]) => add('hub', '2026-12-' + a, '', 'Lịch dự kiến, hạn nộp theo thông báo của trường', '2026-12-' + b));
  /* Aptis: hạn đăng ký = ngày thi trừ 11 ngày */
  const minus = (d, n) => { const x = new Date(d + 'T00:00:00'); x.setDate(x.getDate() - n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const DEC = [1, 2, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30];
  ['aptis-hn', 'aptis-hcm'].forEach((c) => DEC.forEach((d) => { const date = '2026-12-' + String(d).padStart(2, '0'); add(c, date, minus(date, 11)); }));
  A.EXAM_SESSIONS = S;
})(window.App);
