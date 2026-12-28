/* Vì sao có từng bảng, từng cột, và chỗ nào nên xem lại (anh yêu cầu 28/12/2026). Người viết tay theo code đang chạy, next/scripts/so-do.mjs ghép vào du-lieu.js.
   Thêm bảng, thêm cột thì thêm dòng ở đây; npm run kiem-so-do báo chỗ còn thiếu.
   KHOA[bảng]: vì sao chọn khóa chính như vậy.   VI_SAO[bảng][cột]: vì sao cần cột này.
   Repo công khai: không ghi ở đây chỗ máy chủ chưa kiểm hay chưa mã hóa. Những câu đó nằm ở file riêng ngoài repo, chỉ ghép vào ảnh gửi anh.
   CO['bảng.cột']: [loại, câu]. trung = giá trị đã có ở chỗ khác; thua = không chỗ nào trong app đọc tới; ngam = có liên hệ mà database không có khóa ngoại; xem = cách thiết kế nên cân nhắc */

const NGUOI = 'Để biết hỏi ai khi có thắc mắc', LUC_SUA = 'Để hiện lần sửa gần nhất trong admin', NHAN_VIEN = ['xem', 'Là tên gõ tay. Chưa có bảng nhân viên để nối tới'];
const CHU_HV = 'Để tìm đúng dữ liệu của một học viên mà không lộ số điện thoại', NGAM_HV = ['ngam', 'Băm từ mã nằm trong accounts.data, không phải accounts.id. Từ dòng này không tra ngay ra tài khoản được'];
const TT_TRUNG = 'data.status cũng giữ giá trị này, ghi cùng lúc', REV = 'Để biết có người vừa xuất bản mục này, tránh lưu đè', NGAM_REV = ['ngam', 'Không khai khóa ngoại được vì bản xuất bản cũ bị xóa, chỉ giữ 50 bản'];

export const KHOA = {
  courses: 'uuid. Mã khóa đặt tay (code) có trong địa chỉ trang và dữ liệu học viên nên giữ riêng, không trùng.',
  lessons: 'uuid. Mã bài (code) chỉ cần không trùng trong một khóa.',
  lesson_parts: 'Ghép bài và số thứ tự: phần không có mã riêng, chưa có cột id.',
  questions: 'uuid, vì câu hỏi không có mã riêng.',
  tests: 'uuid. Đề Luyện tập và đề Thi thử có thể trùng mã, nên mã không trùng theo từng loại.',
  orphan_lessons: 'Không có khóa chính, vì là bản chép tạm.',
  content_versions: 'uuid. Bản nào mới hơn xem ở cột version_number.',
  content_changes: 'uuid. Lần sửa nào trước xem ở cột change_number.',
  content_drafts: 'Mỗi mục chỉ có một nháp chung nên lấy luôn mã mục.',
  content_packs: 'Ghép tên gói và số bản: mỗi gói giữ vài bản cùng lúc.',
  content_sources: 'Mỗi mục chỉ nhớ lần nhập gần nhất nên lấy luôn mã mục.',
  accounts: 'uuid, không dùng số điện thoại, để sau này đổi số mà dữ liệu vẫn nối đúng. Admin chưa có nút đổi số.',
  profiles: 'Dùng chung id với tài khoản, nên mỗi tài khoản chỉ có thể có một hồ sơ.',
  account_grants: 'uuid. Mã do trang quản trị sinh ở cột code: bấm Cấp hai lần không thành hai lượt.',
  orders: 'uuid. Mã đơn do app sinh ở cột code: gửi lại khi mạng yếu không thành hai đơn.',
  order_items: 'uuid. Một đơn không có hai món cùng số thứ tự.',
  payments: 'uuid. Không có hai lần thanh toán cùng mã trong một cổng.',
  payment_events: 'uuid. Cổng gửi trùng thì chỉ giữ một dòng.',
  exam_registrations: 'uuid. Mã do app sinh ở cột code: gửi lại không thành hai hồ sơ.',
  homework: 'uuid. Cột code tính từ học viên, bài học và bài giao: nộp lại thì ghi vào đúng dòng cũ.',
  mentor_sessions: 'uuid. Mã ngẫu nhiên của từng lượt mà app đang dùng nằm ở cột code.',
  mentor_questions: 'uuid. Mã ngẫu nhiên của từng câu hỏi mà app đang dùng nằm ở cột code.',
  mentor_credits: 'uuid. Mã ngẫu nhiên của từng lần cộng mà app đang dùng nằm ở cột code.',
  mentor_issues: 'uuid. Mã ngẫu nhiên của từng sự cố mà app đang dùng nằm ở cột code.',
  content_reports: 'uuid. Mã do app sinh ở cột code: gửi lại không thành hai phản ánh.',
  assistant_misses: 'uuid. Mã do app sinh ở cột code: gửi lại không thành hai dòng.',
  mentors: 'uuid. Mã Mentor mà app đang dùng nằm ở cột code.',
  mentor_rooms: 'uuid. Mã phòng mà app đang dùng nằm ở cột code.',
  mentor_desk: 'uuid. Bảng chỉ có một dòng.',
};

export const VI_SAO = {
  courses: { id: 'Để bảng khác nối tới, không phụ thuộc mã nào', code: 'Có trong địa chỉ trang, khóa học viên đã mua, file bài', sort_order: 'Để đội soạn bài kéo thả thứ tự khóa', exam: 'Để đếm và nhóm khóa theo kỳ thi trong admin', title: 'Để liệt kê khóa mà không phải mở cả cột data', data: 'Mỗi khóa có trang giới thiệu, danh sách buổi khác nhau nên gom một chỗ',
    last_changed_version: REV, updated_by: NGUOI, updated_at: 'Để biết khóa sửa lần cuối khi nào' },
  lessons: { course_id: 'Để biết bài của khóa nào; xóa khóa thì bài xóa theo', id: 'Để bảng khác nối tới, không phụ thuộc mã nào', code: 'Để nháp, lịch sử và tiến độ học viên trỏ đúng bài', sort_order: 'Để đổi thứ tự bài mà không phải đổi mã', lesson_number: 'Để hiện số buổi trong kết quả tìm câu hỏi', title: 'Để tìm và liệt kê bài mà không mở cả cột data', data: 'Để thêm trường mới cho bài mà không phải thêm cột',
    last_changed_version: REV, updated_by: 'Để biết bài nào đã sửa tay, lần kéo OLMS sau không đè', updated_at: LUC_SUA },
  lesson_parts: { lesson_id: 'Để biết phần của bài nào; xóa bài thì phần xóa theo', part_index: 'Để xếp thứ tự phần, cũng là thứ câu hỏi trỏ tới', name: 'Định dùng để tìm, liệt kê phần', title: 'Định dùng để tìm, liệt kê phần', data: 'Mỗi loại phần cần thông tin khác nhau' },
  questions: { id: 'Để mỗi dòng có một khóa chính', lesson_id: 'Để ghép câu vào đúng phần của bài học', part_index: 'Để ghép câu vào đúng phần của bài học', test_id: 'Để ghép câu vào đúng đề',
    block_path: 'Đề có nhiều tầng (phần, bài đọc, nhóm câu), cần nhớ câu ở tầng nào để ghép lại đúng', sort_order: 'Để giữ đúng thứ tự câu', question_type: 'Để biết câu thuộc dạng nào khi tìm trong admin', search_text: 'Để tìm câu theo chữ mà không phải đọc hết cột data', data: 'Hơn 30 dạng câu, mỗi dạng một bộ trường, tách cột thì gần như toàn ô trống' },
  tests: { test_type: 'Hai loại đề có cấu trúc khác nhau mà dùng chung một bảng', id: 'Để bảng khác nối tới, không phụ thuộc mã nào', code: 'Để kết quả làm bài, địa chỉ trang trỏ tới đúng đề', sort_order: 'Để đội soạn bài kéo thả thứ tự đề', exam: 'Để chia 3 kho đề VSTEP, TOEIC, APTIS', skill: 'Để đếm và lọc đề theo kỹ năng', course_id: 'Định dùng để biết đề đi cùng khóa nào', title: 'Để tìm và liệt kê đề mà không mở cả cột data', data: 'Đề từng kỳ thi có cấu trúc rất khác nhau',
    last_changed_version: REV, updated_by: NGUOI, updated_at: LUC_SUA },
  orphan_lessons: { course_code: 'Để biết trước đó bài thuộc khóa nào', code: 'Chép từ lessons', sort_order: 'Chép từ lessons', lesson_number: 'Chép từ lessons', title: 'Chép từ lessons', data: 'Để lấy lại được nội dung bài', last_changed_version: 'Chép từ lessons', updated_by: 'Chép từ lessons', updated_at: 'Chép từ lessons', moved_at: 'Để biết bài bị tách ra lúc nào' },

  content_versions: { id: 'Để bảng khác nối tới, không phụ thuộc mã nào', version_number: 'Để khóa, bài, đề ghi lại mình đổi ở bản nào, và biết bản nào mới hơn', data: 'Lưu trọn bộ nên quay lại bản cũ chỉ cần chép lại', note: 'Để nhận ra bản cần quay lại', published_by: NGUOI, published_at: 'Để chọn bản cũ theo ngày giờ' },
  content_changes: { id: 'Để mỗi dòng có một khóa chính', change_number: 'Để biết lần sửa nào trước, lần nào sau', version_id: 'Để gom các mục đổi trong cùng một lần xuất bản', item_key: 'Để xem lịch sử của riêng một bài, một đề', data_before: 'Để khôi phục về trước lần sửa đó', data_after: 'Để biết mục mới thêm hay đã xóa, và lấy tên mục' },
  content_drafts: { item_key: 'Để cả đội mở cùng một nháp của mục đó', data: 'Để soạn dở vẫn lưu được mà học viên chưa thấy', revision: 'Để báo khi hai người cùng sửa một mục', updated_by: 'Để biết ai đang sửa mục này', updated_at: 'Để xếp nháp mới sửa lên đầu' },
  content_packs: { name: 'Để app chỉ tải gói của khóa đang học', version_number: 'Để trình duyệt giữ gói lâu mà vẫn nhận bản mới', content: 'Để gửi thẳng cho app, không phải ghép lại hàng nghìn câu', created_at: 'Để biết gói dựng lúc nào khi dò lỗi' },
  content_sources: { item_key: 'Để so từng mục giữa file nguồn và database', content_hash: 'Để biết nguồn hay database vừa đổi mà không so cả nội dung', source_file: 'Để chép bài từ database ngược về đúng file', has_newer_source: 'Để nhắc đội soạn bài xem lại mục có bản mới', imported_at: 'Để biết lần nhập gần nhất khi dò lỗi' },

  accounts: { id: 'Để bảng khác nối tới một mã không bao giờ đổi', login_phone: 'Là tên đăng nhập của học viên', password_hash: 'Để kiểm mật khẩu mà không ai đọc được mật khẩu thật', temp_password_hash: 'Để cấp lại khi học viên quên, mật khẩu cũ vẫn dùng được tới khi vào bằng mật khẩu tạm', temp_password_issued_at: 'Để mật khẩu tạm hết hạn sau 24 giờ', temp_password_used_at: 'Để nhắc đổi mật khẩu; sau 3 ngày chỉ máy đang dùng còn vào được',
    device_codes: 'Để máy quen không bị khóa khi người lạ dò sai mật khẩu', failed_logins: 'Để chặn người dò mật khẩu', owned_courses_text: 'Để nhân viên xem nhanh khi cấp khóa', revision: 'Để máy cũ không ghi đè lên bài vừa học ở máy khác', data: 'Để đổi máy vẫn còn tiến độ học', created_at: 'Để biết học viên vào từ khi nào', updated_at: 'Để biết lần đồng bộ gần nhất' },
  profiles: { id: 'Để nối 1 - 1 với tài khoản', registered_name: 'Để nhân viên thấy tên khi cấp khóa, cấp mật khẩu', display_name: 'Để app gọi tên học viên', full_name: 'Để điền sẵn vào đơn và đăng ký thi', contact_phone: 'Để app điền sẵn vào đơn mua, form đăng ký thi', email: 'Để app điền sẵn vào đơn mua, form đăng ký thi. App chưa tự gửi email',
    exam_date: 'Để tính học kịp ngày thi hay không', goals: 'Để dựng lộ trình tới đúng trình độ', updated_at: 'Để biết hồ sơ nào còn phải tách từ dữ liệu cũ' },
  account_grants: { id: 'Để mỗi dòng có một khóa chính', code: 'Để thu lại đúng lượt cấp nhầm', account_id: 'Để nối đúng tài khoản dù sau này đổi số', login_phone: 'Để cấp trước cho người chưa có tài khoản', exam: 'Để mở đúng gói kỳ thi', months: 'Để tính hạn học', mentor_days: 'Để cộng ngày Mentor, có thể cấp riêng không kèm khóa', reason: 'Để sau này biết vì sao cấp miễn phí', granted_by: NGUOI, granted_at: 'Để xếp lịch sử cấp', received_at: 'Đã nhận thì không thu lại được nữa' },
  orders: { id: 'Để bảng khác nối tới, không phụ thuộc mã nào', code: 'Để app của học viên hỏi đúng đơn mình', token_hash: 'Để người khác biết mã đơn cũng không xem được đơn', status: 'Để app biết lúc nào mở khóa', total_amount: 'Để so với số tiền ngân hàng báo về', transfer_note: 'Để nhân viên dò đơn trong sao kê', buyer_name: 'Để đối chiếu với người chuyển tiền', buyer_phone: 'Để liên hệ và tìm đơn theo số', buyer_email: 'Để trung tâm gửi biên nhận. App chưa tự gửi email',
    received_amount: 'Để báo học viên còn thiếu bao nhiêu, hoặc nhớ số cần hoàn', cancel_reason: 'Để học viên biết vì sao đơn bị hủy', refunded_amount: 'Để biết đã trả lại đủ chưa', refunded_by: 'Để đối soát tiền hoàn', processed_by: 'Để đối soát, và phân biệt học viên tự hủy với trung tâm hủy', created_at: 'Để xếp đơn mới lên đầu', payment_reported_at: 'Để nhân viên ưu tiên đơn đã báo chuyển', underpaid_at: 'Để biết học viên đã chuyển nốt sau lúc báo thiếu chưa', processed_at: 'Để đối soát theo ngày', refunded_at: 'Để đối soát tiền hoàn theo ngày' },

  order_items: { id: 'Để mỗi dòng có một khóa chính', order_id: 'Để biết món thuộc đơn nào; xóa đơn thì món xóa theo', sort_order: 'Để hiện món theo đúng thứ tự lúc mua', item_type: 'Để thống kê bán được bao nhiêu gói học, Mentor, module', item_code: 'Để biết đúng gói nào dù tên đổi sau này', course_code: 'Để biết gia hạn khóa nào', name: 'Để đơn cũ vẫn hiện đúng tên lúc mua', exam: 'Để thống kê theo kỳ thi', months: 'Để biết bán gói mấy tháng', quantity: 'Để biết số ngày Mentor đã bán', price: 'Để biết từng món bán giá nào, dù bảng giá đổi sau này' },
  payments: { id: 'Để thông báo của cổng nối tới', order_id: 'Để biết tiền này trả cho đơn nào', provider: 'Để đối soát riêng từng cổng', merchant_ref: 'Để cổng báo về thì tìm ra đúng lần thanh toán', provider_txn_id: 'Để tra với cổng, và một giao dịch không tính hai lần', amount: 'Để tính tiền thật đã vào', status: 'Để biết tiền đã vào chưa', paid_at: 'Để tính doanh thu theo ngày nhận tiền', created_at: 'Để xếp các lần thanh toán' },
  payment_events: { id: 'Để mỗi dòng có một khóa chính', payment_id: 'Để xem lại mọi thông báo của một lần thanh toán', provider: 'Để biết đọc theo mẫu của cổng nào', event_key: 'Để cổng gửi lại nhiều lần vẫn chỉ xử lý một lần', payload: 'Để tra lại khi có tranh chấp', signature_ok: 'Để không tin thông báo giả', received_at: 'Để biết cổng báo lúc nào', processed_at: 'Để tìm thông báo còn sót', error: 'Để biết vì sao chưa xử lý được' },

  exam_registrations: { id: 'Để mỗi dòng có một khóa chính', code: 'Để học viên và trung tâm mở đúng hồ sơ', learner_key: CHU_HV, exam: 'Để biết đăng ký kỳ thi nào', status: 'Để biết hồ sơ đang ở bước nào', id_number_encrypted: 'Tách riêng và mã hóa để lộ database cũng không lộ số giấy tờ', data: 'Để thêm ô trong form đăng ký mà không phải thêm cột', created_at: 'Để xếp theo thứ tự gửi', updated_at: 'Để tự xóa sau 12 tháng' },
  homework: { id: 'Để mỗi dòng có một khóa chính', code: 'Để app và người chấm mở đúng bài', entry_type: 'Để tách bài cần chấm với tài liệu chỉ để biết đã nhận', learner_key: CHU_HV, graded_at: 'Để lấy riêng bài chưa chấm', data: 'Giữ cả bài làm, điểm và các lần chấm trước', last_submitted_at: 'Để xếp bài mới lên đầu, xóa bài quá 12 tháng', images: 'Để người chấm xem ảnh bài làm' },

  mentor_sessions: { id: 'Để buổi cộng bù nối tới', code: 'Để máy học viên và máy Mentor nói về cùng một lượt', session_date: 'Để lấy nhanh hàng chờ hôm nay', learner_key: CHU_HV, status: 'Để lọc lượt đã xong, đã bỏ', room_code: 'Định dùng để lọc lượt theo phòng', data: 'Để dữ liệu giống hệt bản chạy trên Google Sheet', created_at: 'Để ai vào trước gọi trước' },
  mentor_questions: { id: 'Để mỗi dòng có một khóa chính', code: 'Để Mentor trả lời đúng câu', learner_key: CHU_HV, status: 'Để lấy riêng câu chưa trả lời', data: 'Gom cả câu hỏi, trả lời, câu hỏi thêm', created_at: 'Để trả lời câu cũ trước' },
  mentor_credits: { id: 'Để mỗi dòng có một khóa chính', code: 'Để mỗi lần cộng chỉ ghi một dòng', learner_key: 'Để cộng đúng học viên', mentor_session_id: 'Để biết bù cho lượt gặp nào', data: 'Giữ lý do để đối chiếu khi học viên hỏi', created_at: 'Để lấy lần cộng gần nhất' },
  mentor_issues: { id: 'Để mỗi dòng có một khóa chính', code: 'Để đánh dấu đúng sự cố đã xử lý', status: 'Định dùng để lọc sự cố chưa xử lý', data: 'Mỗi loại sự cố kèm thông tin khác nhau', created_at: 'Để lấy sự cố mới nhất' },

  content_reports: { id: 'Để mỗi dòng có một khóa chính', code: 'Để cập nhật đúng phản ánh', status: 'Định dùng để lọc phản ánh chưa sửa', data: 'Giữ đường dẫn tới đúng câu bị báo sai', created_at: 'Để giữ 500 dòng mới nhất' },
  assistant_misses: { id: 'Để mỗi dòng có một khóa chính', code: 'Để xóa đúng dòng đã bổ sung kiến thức', question: 'Là câu cần bổ sung vào Thư viện kiến thức', miss_type: 'Để biết cần viết thêm, sửa lại hay chuyển người thật', answer: 'Để thấy trợ lý trả lời lệch chỗ nào', learner_type: 'Khách và học viên cần câu trả lời khác nhau', page: 'Để hiểu câu hỏi trong ngữ cảnh', ask_count: 'Để bổ sung câu nhiều người hỏi trước', last_asked_at: 'Để giữ 500 dòng mới nhất' },
  mentors: { id: 'Để mỗi dòng có một khóa chính', code: 'Để ca trực, lượt gặp trỏ tới đúng Mentor', name: 'Để học viên biết đang gặp ai', in_team: 'Để xóa Mentor mà vẫn còn thống kê', is_active: 'Để tạm khóa mà không phải xóa', is_trial: 'Để tài khoản dùng thử không mở phòng người khác đang trực', pronoun: 'Để app xưng hô đúng', voice: 'Để câu gọi vào phòng đúng giọng', room_codes: 'Để biết ai hay trực phòng nào', shifts: 'Để xếp lịch trực từng người', login_code_hash: 'Để vào Cổng Mentor mà không ai đọc được mã thật', locked_at: 'Để máy đang mở danh sách cũ không vô tình mở khóa lại', sort_order: 'Để giữ thứ tự ở admin', session_count: 'Để admin thấy ai đã gặp bao nhiêu lượt', total_minutes: 'Để tính thời lượng trung bình', daily_sessions: 'Để vẽ lượt gặp theo ngày', rating_total: 'Để tính điểm trung bình', rating_count: 'Để tính điểm trung bình' },
  mentor_rooms: { id: 'Để mỗi dòng có một khóa chính', code: 'Để ca trực, lượt gặp trỏ tới đúng phòng', zoom_meeting_number: 'Để mở đúng phòng Zoom', zoom_passcode: 'Để học viên vào thẳng, không phải gõ', zoom_url: 'Để có đường vào khi Zoom trong app lỗi', zoom_name: 'Để vẫn có tên phòng khi Zoom không trả lời', current_shift: 'Để biết phòng nào đang có Mentor mà mời học viên vào' },
  mentor_desk: { id: 'Để mỗi dòng có một khóa chính', is_single: 'Để không có hai bộ giờ trực trái nhau', schedule: 'Để biết lúc nào mở hàng chờ, mỗi lượt mấy phút', demo_login: 'Để đội ngũ vào thử Cổng Mentor', shift_date: 'Để sang ngày mới thì dọn hàng chờ hôm trước', late_requests: 'Để giữ chỗ lượt cuối cho đúng người xin trước', closed_devices: 'Để trang cũ còn mở không tự vào trực lại', zoom_cache: 'Để không hỏi Zoom mỗi lần có người mở trang', failed_logins: 'Để chặn người dò mật khẩu quản trị, mã Mentor' },
};

export const CO = {
  'courses.title': ['trung', 'Chép từ data mỗi lần xuất bản'], 'courses.exam': ['xem', 'Chép từ data, là chữ tự do. Chưa có bảng kỳ thi nên database không chặn gõ sai'], 'courses.last_changed_version': NGAM_REV, 'courses.updated_by': ['thua', 'App chỉ ghi, không chỗ nào đọc'], 'courses.updated_at': ['thua', 'App chỉ ghi, không chỗ nào đọc'],
  'lessons.lesson_number': ['trung', 'Chép từ data mỗi lần xuất bản'], 'lessons.title': ['trung', 'Chép từ data mỗi lần xuất bản'], 'lessons.last_changed_version': NGAM_REV,
  'lessons.updated_by': ['xem', 'Vừa là tên người, vừa dùng chữ nguon làm dấu bài chưa sửa tay. Nên tách thành cột riêng'],
  'lesson_parts.part_index': ['xem', 'Số thứ tự làm khóa chính: chèn một phần vào giữa thì các phần sau đổi khóa'], 'lesson_parts.name': ['thua', 'Chép từ data, app chỉ ghi, không chỗ nào đọc'], 'lesson_parts.title': ['thua', 'Chép từ data, app chỉ ghi, không chỗ nào đọc'],
  'questions.id': ['xem', 'Đổi mỗi lần xuất bản bài, vì câu được xóa rồi ghi lại. Không dùng để trỏ tới câu được'], 'questions.question_type': ['trung', 'data.kind cũng giữ giá trị này. Câu của đề gần như luôn trống, nên kho đề không lọc được theo dạng câu'], 'questions.search_text': ['trung', 'Gom từ data, chỉ để tìm nhanh'], 'questions.block_path': ['xem', 'Cấu trúc đề nằm trong một chuỗi chữ, database không kiểm được'],
  'tests.exam': ['xem', 'Là chữ tự do. Đề không ghi kỳ thi, mã khóa cũng không cho biết, thì tự vào kho VSTEP'], 'tests.course_id': ['trung', 'data.course cũng giữ mã khóa này. App chưa đọc cột này'], 'tests.title': ['trung', 'Chép từ data mỗi lần xuất bản'], 'tests.skill': ['trung', 'Chép từ data mỗi lần xuất bản'], 'tests.last_changed_version': NGAM_REV, 'tests.updated_by': ['thua', 'App chỉ ghi, không chỗ nào đọc'],
  'orphan_lessons.course_code': ['thua', 'App không đọc bảng này. Database thật cũng trống thì bỏ được'],

  'content_versions.data': ['xem', 'Giá, chữ, tour, cài đặt nằm chung một ô: đổi một giá là chép lại cả bộ'], 'content_versions.published_by': NHAN_VIEN,
  'content_changes.version_id': ['xem', 'Chỉ giữ 50 bản xuất bản, nên lịch sử sửa bài cũ hơn cũng bị xóa theo'], 'content_changes.item_key': ['ngam', 'Mã ghép bằng chữ, database không kiểm mục đó có thật không'],
  'content_drafts.item_key': ['ngam', 'Mã ghép bằng chữ, vì nháp có thể là bài chưa có trong kho'], 'content_drafts.updated_by': NHAN_VIEN,
  'content_packs.content': ['trung', 'Dựng từ khóa, bài, đề. Cố ý, để app tải nhanh'], 'content_packs.version_number': NGAM_REV, 'content_packs.name': ['ngam', 'Mã khóa nằm trong tên gói, database không kiểm khóa đó có thật không'], 'content_packs.created_at': ['thua', 'App chỉ ghi, không chỗ nào đọc'], 'content_sources.item_key': ['ngam', 'Mã ghép bằng chữ, không khai khóa ngoại được'], 'content_sources.imported_at': ['thua', 'App chỉ ghi, không chỗ nào đọc'],

  'accounts.id': ['xem', 'Khóa ngoại hai chiều với profiles, để tài khoản nào cũng phải có hồ sơ'], 'accounts.device_codes': ['xem', 'Danh sách nằm trong một ô, không biết máy nào vào lúc nào'], 'accounts.owned_courses_text': ['trung', 'Ghi lại từ data, chỉ để người đọc'],
  'accounts.data': ['xem', 'Khóa đã mua, hạn học, tiến độ nằm chung một ô, có khi nén. Không tra được ai có khóa nào, khi nào hết hạn'],
  'profiles.registered_name': ['xem', 'Có ba cột tên: registered_name, display_name, full_name. Có thể gộp còn hai'], 'profiles.goals': ['xem', 'Mỗi kỳ thi một mục tiêu nằm chung một ô, khó thống kê'],
  'account_grants.login_phone': ['ngam', 'Khi account_id trống thì tìm tài khoản bằng số này. Có account_id rồi thì số này thừa'], 'account_grants.granted_by': NHAN_VIEN,
  'orders.code': ['ngam', 'Chỉ nối với tài khoản nhờ mã đơn nằm trong accounts.data. Bảng chưa có account_id'], 'orders.total_amount': ['xem', 'App gửi số tiền lên, máy chủ chưa tự tính lại theo bảng giá'], 'order_items.price': ['xem', 'App gửi lên, máy chủ chưa đối chiếu bảng giá'], 'order_items.course_code': ['ngam', 'Ghi mã bằng chữ, để khóa bị xóa thì đơn cũ vẫn còn'], 'payments.status': ['trung', 'Với chuyển khoản thì suy từ đơn, máy chủ ghi cùng lúc'], 'orders.buyer_phone': ['ngam', 'Có thể trùng số đăng nhập nhưng không nối với accounts'], 'orders.processed_by': NHAN_VIEN, 'orders.refunded_by': NHAN_VIEN, 'orders.received_amount': ['xem', 'Về 0 khi xác nhận đủ tiền hoặc hoàn xong, nên không còn dấu các lần chuyển'],

  'exam_registrations.learner_key': NGAM_HV, 'exam_registrations.exam': ['trung', 'data.exam cũng giữ giá trị này, ghi cùng lúc'], 'exam_registrations.status': ['trung', TT_TRUNG], 'exam_registrations.data': ['xem', 'Họ tên, ngày sinh, địa chỉ nằm trong này, chưa có cột riêng'],
  'homework.learner_key': NGAM_HV, 'homework.entry_type': ['trung', 'data.k cũng giữ giá trị này'], 'homework.graded_at': ['trung', 'data.gat cũng giữ giá trị này'], 'homework.data': ['ngam', 'Mã khóa, mã bài học nằm trong này, không nối với lessons'], 'homework.images': ['xem', 'Ảnh nằm thẳng trong database, nhiều bài nộp thì database phình nhanh'],

  'mentor_sessions.learner_key': NGAM_HV, 'mentor_sessions.status': ['trung', TT_TRUNG], 'mentor_sessions.room_code': ['thua', 'data.room đã giữ. Cột này chỉ ghi, không chỗ nào đọc'], 'mentor_sessions.session_date': ['trung', 'data.day cũng giữ giá trị này'], 'mentor_sessions.data': ['xem', 'Mentor nào phụ trách chỉ có trong này, chưa nối với bảng mentors'],
  'mentor_questions.learner_key': NGAM_HV, 'mentor_questions.status': ['trung', TT_TRUNG], 'mentor_credits.learner_key': NGAM_HV, 'mentor_credits.mentor_session_id': ['trung', 'data.entry cũng giữ mã lượt này. App chỉ ghi, khi cần thì đọc data.entry'],
  'mentor_issues.status': ['thua', 'data.st đã giữ. Cột này chỉ ghi, không chỗ nào đọc'],
  'content_reports.data': ['xem', 'Người báo nằm trong này, không nối với tài khoản'], 'content_reports.status': ['thua', 'data.status đã giữ. Cột này chỉ ghi, không chỗ nào đọc'],
  'mentors.room_codes': ['ngam', 'Danh sách mã phòng trong một ô, database không kiểm'], 'mentors.is_trial': ['xem', 'App đã bỏ kiểu tài khoản này, luôn là false'], 'mentors.shifts': ['xem', 'Ca trực nằm chung một ô. Muốn lọc theo giờ thì tách bảng riêng'],
  'mentor_desk.schedule': ['xem', 'Danh sách phòng nằm trong này, còn phòng Zoom ở mentor_rooms, nối nhau bằng mã'], 'mentor_rooms.zoom_passcode': ['xem', 'Lưu nguyên chữ, vì phải gửi cho Zoom khi vào phòng']
};

/* Những điểm đụng tới cấu trúc, xếp theo mức ảnh hưởng: [tiêu đề, đang ra sao, có thể đổi thế nào] */
export const BAN = [
  ['Khóa đã mua chưa có bảng riêng', 'Khóa đã mua, hạn học nằm chung ô accounts.data với tiến độ. Không tra được ai đang có khóa nào, khi nào hết hạn.', 'Tách bảng khóa đã mua: mỗi khóa của một học viên một dòng, có ngày hết hạn, máy chủ ghi khi đơn được xác nhận hoặc khi trung tâm cấp.'],
  ['Đơn hàng không nối với tài khoản', 'orders chỉ có số điện thoại người mua, có thể khác số đăng nhập.', 'Thêm account_id cho orders.'],
  ['Mentor, bài nộp, đăng ký thi không nối với tài khoản', 'Năm bảng dùng cột learner_key, là mã ẩn danh app tự sinh cho từng học viên.', 'Thêm account_id cho năm bảng. Khách chưa đăng nhập thì để trống.'],
  ['Chưa có bảng nhân viên', 'Người xác nhận tiền, người cấp khóa là tên gõ tay. Lượt gặp chưa nối với bảng mentors bằng khóa ngoại.', 'Thêm bảng nhân viên, rồi nối các cột người làm vào đó. Thêm mentor_id cho mentor_sessions.'],
  ['Câu hỏi không có mã cố định', 'Mỗi lần xuất bản một bài, các câu của bài được xóa rồi ghi lại nên questions.id đổi.', 'Cho mỗi câu một mã cố định. Cần khi muốn thống kê câu nào học viên hay sai.'],
  ['Năm bảng chưa có cột id', 'lesson_parts, content_packs dùng khóa ghép. content_drafts, content_sources lấy luôn tên làm khóa. orphan_lessons không có khóa chính.', 'Thêm id uuid cho lesson_parts. Giữ nguyên các bảng lấy tên làm khóa, vì mỗi tên chỉ có một dòng. Bỏ orphan_lessons.'],
  ['Kỳ thi chỉ là chữ', 'VSTEP, APTIS, TOEIC ghi bằng chữ ở courses, tests, exam_registrations, account_grants. Gõ sai database vẫn nhận.', 'Thêm bảng kỳ thi và khai khóa ngoại.'],
  ['Nhiều cột chép lại giá trị đã có trong data', 'Ở các bảng Mentor, bài nộp, đăng ký thi, hầu hết cột là bản chép từ data để lọc và xếp. Có cột ghi mà không chỗ nào đọc.', 'Bỏ các cột có nhãn Không dùng. Bỏ bảng orphan_lessons sau khi kiểm database thật cũng trống.']
];
