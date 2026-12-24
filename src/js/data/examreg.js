/* Đơn đăng ký thi (A.EXAM_REG) và danh sách đơn vị tổ chức thi (A.EXAM_CENTERS).
   Từ 24/12/2026 học viên không chọn trường, ngày trong app nữa: gửi thông tin và tuần, tháng muốn thi, trung tâm tìm lịch rồi liên hệ lại.
   EXAM_CENTERS chỉ để nhân viên tra khi tìm lịch (admin › Kỳ thi › Đơn vị tổ chức thi), học viên không thấy. Lịch thi thật xem ở link nguồn (src). */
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

  /* Phần học viên điền ở trang Đăng ký thi. Sửa ở admin › Kỳ thi › Đơn đăng ký thi.
     lead: gửi trước ngày thi ít hơn số ngày này thì app nhắc có thể đã hết hạn nhận hồ sơ, admin gắn nhãn Gấp (vẫn gửi được).
     labels: tên ô. Ô nào kỳ thi nào cần thì theo đơn của đơn vị tổ chức: aptistests.vn (APTIS); phiếu của Học viện Chính trị quốc gia, ĐH Quốc tế Hồng Bàng (VSTEP) */
  A.EXAM_REG = {
    months: 6,
    exams: [
      { exam: 'VSTEP', on: true, desc: 'Thi theo lịch riêng của từng trường được Bộ GD&ĐT cấp phép', lead: 21, levels: ['A2', 'B1', 'B2', 'C1'], tests: [] },
      { exam: 'APTIS', on: true, desc: 'Aptis ESOL của British Council, thi trên máy tính', lead: 14, levels: ['B1', 'B2', 'C1'], tests: ['Aptis ESOL General', 'Aptis ESOL Advanced', 'Aptis ESOL for Teachers', 'Aptis ESOL for Teens'] }
    ],
    cities: ['TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Huế', 'Nơi nào cũng được'],
    idPlaces: ['Bộ Công an', 'Cục Cảnh sát QLHC về TTXH', 'Cục Quản lý xuất nhập cảnh'],
    labels: { level: 'Bậc bạn cần', test: 'Bài thi', city: 'Bạn muốn thi ở đâu', need: 'Cần có chứng chỉ trước ngày', note: 'Dặn thêm trung tâm',
      fullName: 'Họ và tên (có dấu, như trên giấy tờ)', dob: 'Ngày sinh', gender: 'Giới tính', birthPlace: 'Nơi sinh (tỉnh, thành phố)', ethnic: 'Dân tộc', nationality: 'Quốc tịch',
      idType: 'Loại giấy tờ', idNo: 'Số giấy tờ', idIssue: 'Ngày cấp', idPlace: 'Nơi cấp', idExpiry: 'Ngày hết hạn',
      phone: 'Số điện thoại (có Zalo)', email: 'Email của bạn', address: 'Địa chỉ liên hệ', org: 'Trường hoặc nơi làm việc', studentId: 'Mã số sinh viên', purpose: 'Thi để làm gì', specialNote: 'Cần hỗ trợ gì khi thi' }
  };
})(window.App);
