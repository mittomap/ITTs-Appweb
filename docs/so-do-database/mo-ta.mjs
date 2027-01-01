/* Lời mô tả database của app: mỗi bảng, mỗi cột, mỗi trường nằm trong cột JSON nghĩa là gì. Người viết tay ở đây, next/scripts/so-do.mjs dựng thành trang index.html.
   Thêm bảng, thêm cột, thêm trường trong bài học hay đề thì thêm dòng ở đây; npm run kiem-so-do báo chỗ còn thiếu.
   Dòng trường JSON:  đường dẫn | kiểu | nghĩa      (a.b = trường con, [] = từng phần tử, {mã} = khóa tự do, dòng bắt đầu bằng & = chép một mảnh dùng chung)
   Kiểu có dấu ngoặc vuông là danh sách theo đúng thứ tự, vd [chữ, số]. "ms" = mili giây kể từ 1970, như Date.now(). */

/* ================= Nhóm bảng ================= */
/* Phiên bản cấu trúc đang chạy trên database thật ở Vercel. Lần đồng bộ nào có file next/bang/ mới thì đổi số này rồi chạy npm run so-do: cột của file mới hơn được đánh dấu "Vercel chưa có" */
export const TREN_VERCEL = 21;
/* Lần đồng bộ gần nhất: từ bản nào, ngày nào. Trang sơ đồ kể và tô vàng các cột vừa thêm từ sau bản này; đổi cùng lúc với TREN_VERCEL */
export const LAN_CUOI = { tu: 18, ngay: '31/12/2026', them: ['orders.status có thêm trạng thái revoked (trung tâm thu hồi gói)'] };
/* Bảng còn chờ anh duyệt, chưa lên main: trang sơ đồ tô cam và ghi nhãn. Duyệt xong thì để trống */
export const CHO_DUYET = [];
export const NHOM = [
  { id: 'kho', ten: 'Kho bài học', mo: 'Khóa, bài học, từng câu hỏi trong bài', bang: ['courses', 'lessons', 'lesson_parts', 'questions', 'orphan_lessons'] },
  { id: 'de', ten: 'Kho đề từng kỳ thi', mo: 'Đề Luyện tập, đề Thi thử. Mỗi kỳ thi một bảng đề, một bảng câu hỏi', bang: ['vstep_tests', 'vstep_questions', 'aptis_tests', 'aptis_questions', 'toeic_tests', 'toeic_questions'] },
  { id: 'xb', ten: 'Soạn và xuất bản', mo: 'Nháp chung của đội soạn bài, các bản đã xuất bản, gói học viên tải', bang: ['content_versions', 'content_changes', 'content_drafts', 'content_packs'] },
  { id: 'tk', ten: 'Học viên', mo: 'Tài khoản, thông tin cá nhân, dữ liệu học', bang: ['accounts', 'profiles', 'learning_records'] },
  { id: 'don', ten: 'Đơn hàng và thanh toán', mo: 'Đơn mua, khóa trung tâm cấp, từng món trong đơn, từng lần thanh toán, thông báo của cổng thanh toán', bang: ['orders', 'order_items', 'payments', 'payment_events', 'referral_codes', 'referral_code_uses'] },
  { id: 'nop', ten: 'Đăng ký thi và bài nộp', mo: 'Hồ sơ đăng ký thi, tài liệu thầy gửi, bài học viên nộp', bang: ['exam_registrations', 'homework'] },
  { id: 'mt', ten: 'Hỏi Mentor', mo: 'Mentor, phòng, giờ trực, lượt xếp hàng gọi video, câu hỏi nhắn, buổi cộng bù, sự cố', bang: ['mentors', 'mentor_rooms', 'mentor_sessions', 'mentor_questions', 'mentor_issues'] },
  { id: 'tt', ten: 'Tài trợ thành viên', mo: 'Trường, câu lạc bộ, trưởng nhóm, đợt tài trợ, mã voucher', bang: ['sponsor_records', 'sponsor_codes', 'sponsor_logs'] },
  { id: 'ns', ten: 'Nhân sự, học viên, chính sách chờ duyệt', mo: 'Nhân viên theo cây nhân sự, phần trung tâm ghi về học viên, chính sách leader soạn chờ duyệt', bang: ['employees', 'students', 'policy_requests'] },
  { id: 'nt', ten: 'Nhánh tài trợ: người và nhóm', mo: 'Leader tài trợ, trưởng nhóm, và các nhóm của từng trưởng nhóm', bang: ['sponsor_members', 'sponsor_groups'] },
  { id: 'ht', ten: 'Phản ánh, trợ lý', mo: 'Phản ánh lỗi, câu trợ lý chưa trả lời được', bang: ['content_reports', 'assistant_misses'] }
];

/* ================= Bảng và cột ================= */
export const BANG = {
  courses: { ten: 'Khóa học', mo: 'Mỗi dòng là một chặng, vd VSTEP A2 lên B1.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã khóa, không trùng, vd vstep-b1, toeic-450', sort_order: 'Thứ tự hiện trên app', exam: 'Kỳ thi: VSTEP, APTIS, TOEIC', title: 'Tên khóa', data: 'Thông tin khóa, trang giới thiệu, danh sách buổi',
    last_changed_version: 'Số bản xuất bản gần nhất đã đổi khóa này (content_versions.version_number)', updated_by: 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin', updated_at: 'Lúc sửa gần nhất' } },
  lessons: { ten: 'Bài học', mo: 'Mỗi dòng là một buổi trong khóa.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh. Sửa bài thì id giữ nguyên', course_id: 'Thuộc khóa nào', code: 'Mã bài, không trùng trong một khóa, vd vb2-18', sort_order: 'Thứ tự trong khóa', lesson_number: 'Số buổi hiện cho học viên', title: 'Tên bài', data: 'Phần còn lại của bài: mục tiêu, tự đánh giá, tài liệu, bài thầy giao',
    last_changed_version: 'Số bản xuất bản gần nhất đã đổi bài này (content_versions.version_number)', updated_by: 'Ai sửa gần nhất, tên gõ tay. nguon là nhập từ file, chưa ai sửa trong admin', updated_at: 'Lúc sửa gần nhất' } },
  lesson_parts: { ten: 'Phần trong bài học', mo: 'Một buổi chia nhiều phần: Từ vựng, Nghe, Mini-test...', cot: {
    lesson_id: 'Thuộc bài nào', part_index: 'Phần thứ mấy trong bài, đếm từ 0', name: 'Tên ngắn, vd Mini-test', title: 'Tiêu đề phần', data: 'Loại phần, số phút, mẹo' } },
  questions: { ten: 'Câu hỏi, trang học của bài', mo: 'Mỗi câu thuộc một phần bài học. Câu của đề nằm ở bảng câu của từng kỳ thi.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', lesson_id: 'Câu của bài học nào', part_index: 'Phần thứ mấy của bài, đếm từ 0', sort_order: 'Thứ tự trong phần', question_type: 'Dạng câu: mc, dd, match...', search_text: 'Chữ gom từ câu hỏi, chỉ để tìm kiếm', data: 'Nội dung câu, mỗi dạng có bộ trường riêng' } },
  /* Sáu bảng đề: lời mô tả từng cột lấy thẳng từ comment on trong bang/017_tach_de_theo_ky_thi.sql, không chép lại ở đây */
  vstep_tests: { ten: 'Đề VSTEP', mo: 'Đề Luyện tập, đề Thi thử VSTEP. Đoạn nghe, bài đọc dùng chung nhiều câu nằm ở đây.' },
  vstep_questions: { ten: 'Câu hỏi của đề VSTEP', mo: 'Mỗi câu một dòng, đủ bốn kỹ năng.' },
  aptis_tests: { ten: 'Đề APTIS', mo: 'Đề Luyện tập, đề Thi thử APTIS. Mỗi kỹ năng một cột.' },
  aptis_questions: { ten: 'Câu hỏi của đề APTIS', mo: 'Mỗi câu một dòng, đủ các dạng riêng của APTIS.' },
  toeic_tests: { ten: 'Đề TOEIC', mo: 'Đề Luyện tập, đề Thi thử TOEIC. Hai kỹ năng Nghe, Đọc.' },
  toeic_questions: { ten: 'Câu hỏi của đề TOEIC', mo: 'Mỗi câu một dòng.' },
  orphan_lessons: { ten: 'Bài học không còn khóa', mo: 'Bản cất giữ lúc nâng cấp lên phiên bản 3. Database mới dựng thì trống. App không đọc bảng này.', cot: {
    course_code: 'Mã khóa đã mất', code: 'Mã bài', sort_order: 'Thứ tự', lesson_number: 'Số buổi', title: 'Tên bài', data: 'Giống lessons.data', last_changed_version: 'Bản xuất bản', updated_by: 'Người sửa', updated_at: 'Lúc sửa', moved_at: 'Lúc chuyển sang bảng này' } },

  content_versions: { ten: 'Các bản đã xuất bản', mo: 'Mỗi lần bấm Xuất bản thêm một dòng. Dòng mới nhất là bản học viên đang dùng.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', version_number: 'Số bản, tự tăng, không trùng. Số lớn nhất là bản đang dùng', data: 'Mọi nội dung sửa được trong admin, trừ bài học và đề (nằm ở bảng riêng)', note: 'Ghi chú lúc xuất bản', published_by: 'Người xuất bản, là tên gõ tay', published_at: 'Lúc xuất bản' } },
  content_changes: { ten: 'Mỗi bản đã đổi mục nào', mo: 'Giữ nội dung trước và sau, để lấy lại bản cũ của một bài.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', change_number: 'Số thứ tự lần sửa, tự tăng', version_id: 'Thuộc bản xuất bản nào', item_key: 'Mã mục đã đổi', data_before: 'Nội dung trước khi đổi. Trống là mục mới', data_after: 'Nội dung sau khi đổi. Trống là đã xóa' } },
  content_drafts: { ten: 'Nháp chung', mo: 'Bài đang soạn, chưa xuất bản. Cả đội soạn bài thấy chung.', cot: {
    item_key: 'Mã mục đang soạn, vd khoa:<khóa>, bai:<khóa>:<bài>, de:<đề>, thi:<đề>', data: 'Nội dung nháp. Trống là sẽ xóa mục khi xuất bản', revision: 'Tăng mỗi lần lưu, để biết hai người cùng sửa', updated_by: 'Người lưu gần nhất, là tên gõ tay', updated_at: 'Lúc lưu gần nhất' } },
  content_packs: { ten: 'Gói học viên tải', mo: 'Dựng sẵn một lần khi xuất bản, để app tải nhanh. Mỗi gói giữ 4 bản mới nhất.', cot: {
    name: 'Tên gói: khung, khung:<khóa>, bai:<khóa>, khung:de, de', version_number: 'Số bản xuất bản (content_versions.version_number)', content: 'Cả gói ở dạng chữ JSON', created_at: 'Lúc dựng' } },

  accounts: { ten: 'Tài khoản học viên', mo: 'Mỗi học viên một dòng, chỉ giữ việc đăng nhập. Thông tin cá nhân ở profiles, dữ liệu học ở learning_records.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh, không bao giờ đổi', login_phone: 'Số đăng nhập, không trùng. Bảng khác nối bằng id, không nối bằng số này', is_granted: 'Có khóa hay ngày Mentor do trung tâm cấp. Từng lần cấp nằm ở orders, status granted', password_hash: 'Mật khẩu đã băm (scrypt), không đọc ngược được', temp_password_hash: 'Mật khẩu tạm trung tâm cấp lại, đã băm, chưa ai dùng. Trống là không có',
    device_codes: 'Mã 8 máy gần nhất đăng nhập đúng', owned_courses_text: 'Khóa đang có, ghi bằng chữ cho người đọc', revision: 'Số lần lưu, để hai máy không đè nhau', created_at: 'Lúc tạo', updated_at: 'Lúc lưu gần nhất', locked_at: 'Lúc trung tâm tạm khóa tài khoản. Trống là không khóa', lock_reason: 'Lý do tạm khóa, học viên đọc được khi đăng nhập', locked_by: 'Người bấm tạm khóa, là tên gõ tay' } },
  learning_records: { ten: 'Dữ liệu học của học viên', mo: 'Mỗi bài học, đề đã làm, câu sai, khóa đã mua, cài đặt là một dòng. Máy chủ chẻ gói app gửi lên thành dòng, trả về thì ghép lại đúng như cũ.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', account_id: 'Của tài khoản nào', record_type: 'lesson bài học, test_result lượt làm đề, test_answer bài làm gần nhất của một đề, mixed_test đề Tổng hợp, mock_exam bài Thi thử đang mở, practice_mistake câu sai Luyện tập, mock_mistake câu sai Thi thử, owned_course khóa đã mua, purchase đơn đã xong, setting mục khác của app, store ô lưu riêng trên máy, raw gói chưa chẻ được', record_code: 'Mã bài, mã đề, mã câu, mã khóa hoặc tên mục, không trùng trong cùng tài khoản và loại', sort_order: 'Thứ tự trong gói app gửi lên',
    is_done: 'Bài đã xong, câu sai đã làm lại đúng. Trống khi loại dòng không có ý này', correct_count: 'Số câu đúng, có số lẻ khi đúng một phần', total_count: 'Tổng số câu đã chấm', score: 'Điểm quy về thang 10', last_activity_at: 'Lần học, lần làm gần nhất. Khóa đã mua thì là ngày bắt đầu', state: 'Chi tiết của riêng dòng này: đáp án từng câu, đang ở phần mấy', updated_at: 'Lần dòng này đổi gần nhất' } },
  profiles: { ten: 'Thông tin cá nhân học viên', mo: 'Quan hệ 1 - 1 với accounts: mỗi tài khoản đúng một hồ sơ, xóa tài khoản thì hồ sơ xóa theo.', cot: {
    id: 'Chung với accounts.id', registered_name: 'Họ tên trên tài khoản, app gửi lại mỗi lần lưu', display_name: 'Tên hiển thị, vd Lan', full_name: 'Họ và tên đầy đủ, học viên sửa ở trang Hồ sơ', contact_phone: 'Số điện thoại liên hệ, có thể khác số đăng nhập', email: 'Email học viên điền ở trang Hồ sơ',
    exam_date: 'Ngày thi dự kiến của kỳ thi đang theo', goals: 'Trình độ mục tiêu từng kỳ thi', updated_at: 'Lúc app lưu hồ sơ gần nhất. Trống là thông tin cá nhân chưa tách khỏi dữ liệu học' } },
  orders: { ten: 'Đơn mua, khóa trung tâm cấp', mo: 'Học viên quét QR, nhân viên xác nhận đã nhận tiền. Mỗi lần trung tâm cấp gói là một đơn 0 đồng, status granted, cấp được trước khi số đó có tài khoản. Mỗi lần thu hồi gói cũng là một đơn 0 đồng, status revoked.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', account_id: 'Của tài khoản nào. Đơn mua: tài khoản đang đăng nhập lúc đặt, trống là đơn trước 30/12/2026. Đơn trung tâm cấp: trống là số đó chưa có tài khoản, tạo tài khoản thì tự điền', note: 'Ghi chú của trung tâm. Đơn trung tâm cấp thì là lý do cấp', code: 'Mã đơn, không trùng. Đơn mua: nằm trong nội dung chuyển khoản. Đơn trung tâm cấp: mã lượt cấp do trang quản trị sinh', token_hash: 'Mã riêng của đơn đã băm, để đúng người mua mới xem được. Đơn trung tâm cấp thì trống', status: 'wait chờ tiền, paid đã nhận, off đã hủy, granted trung tâm cấp, revoked trung tâm thu hồi: món course thì đóng gói của kỳ thi đó, món mentor thì đóng mọi gói Mentor', total_amount: 'Số tiền phải chuyển, đồng. Đơn trung tâm cấp là 0', transfer_note: 'Nội dung chuyển khoản', buyer_name: 'Tên người mua', buyer_phone: 'Số điện thoại người mua, hoặc số được cấp', buyer_email: 'Email',
    received_amount: 'Số tiền khách đã chuyển khi còn thiếu hoặc đơn hủy chờ hoàn. Nhận đủ hay hoàn xong thì về 0; tính doanh thu bằng total_amount của đơn paid', cancel_reason: 'Lý do hủy, học viên đọc được', refunded_amount: 'Số tiền đã hoàn', refunded_by: 'Người hoàn tiền, là tên gõ tay', processed_by: 'Người xác nhận, hủy hoặc cấp, là tên gõ tay. Học viên tự bỏ đơn thì ghi Học viên đổi đơn', created_at: 'Lúc đặt, hoặc lúc cấp', payment_reported_at: 'Lúc học viên báo đã chuyển', underpaid_at: 'Lúc báo chuyển thiếu', terms_agreed_at: 'Lúc khách đánh dấu đồng ý điều khoản và chính sách hoàn tiền, theo giờ máy chủ. Đơn trung tâm cấp thì trống', processed_at: 'Lúc xác nhận hoặc hủy. Đơn trung tâm cấp: lúc app của học viên nhận, trống là chưa nhận', refunded_at: 'Lúc hoàn tiền', opened_at: 'Lúc app học viên thấy đơn đã nhận tiền và mở gói. Hạn Mentor tính từ đây, trống thì từ processed_at' } },
  referral_codes: { ten: 'Mã giới thiệu lúc tạo tài khoản', mo: 'Một mã cho nhiều người, vd ITTs cho nhân viên. Nhập mã thì máy chủ tạo một đơn 0 đồng, mỗi số điện thoại một lần. Đã dùng bao nhiêu lượt thì đếm số dòng ở referral_code_uses.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã viết hoa để so, không trùng, vd ITTS', display_code: 'Mã như trung tâm gõ, để hiện, vd ITTs', audience: 'Mã dành cho ai', is_active: 'Đang nhận người mới. Tắt thì người đã nhận vẫn học tiếp', max_uses: 'Tối đa bao nhiêu người', last_day: 'Ngày cuối nhập được mã, trống là không hạn', exam: 'Gói học của kỳ thi nào. VSTEP và APTIS chung một gói', app_months: 'Số tháng học được mở', mentor_months: 'Số tháng Mentor được mở', mentor_days: 'Số ngày Mentor được mở', updated_by: 'Ai sửa gần nhất, tên gõ tay', updated_at: 'Lúc sửa gần nhất' } },
  referral_code_uses: { ten: 'Lượt nhập mã giới thiệu', mo: 'Tài khoản nào đã nhập mã nào, mỗi tài khoản một dòng cho mỗi mã. Tên, số điện thoại đọc ở tài khoản. Trung tâm rút lại gói chưa tới máy thì dòng này xóa, mã có lại lượt.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', referral_code_id: 'Mã được nhập', account_id: 'Tài khoản đã nhập mã. Một tài khoản không nhập một mã hai lần', created_at: 'Lúc nhập mã' } },

  order_items: { ten: 'Món trong đơn', mo: 'Cộng price rồi trừ total_amount của đơn là phần được giảm trên cả đơn.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', order_id: 'Của đơn nào', sort_order: 'Món thứ mấy trong đơn, từ 0', item_type: 'course gói học, module, mentor gói Mentor, grading gói chấm bài, other đơn cũ chỉ có tên', item_code: 'Mã gói trong app, vd mo:6', course_code: 'Mã khóa, như courses.code. Gói cả kỳ thi thì là chặng đầu. Trống là món không gắn khóa', name: 'Tên món lúc mua', exam: 'Kỳ thi. Trống là món không theo kỳ thi', months: 'Số tháng. 0 là món không tính theo tháng', quantity: 'Số lượng. Gói Mentor theo ngày là số ngày', price: 'Tiền của cả món lúc mua, đồng, trước khi trừ phần giảm trên cả đơn' } },
  payments: { ten: 'Lần thanh toán', mo: 'Một đơn có thể có nhiều lần. Chuyển khoản do nhân viên xác nhận cũng ghi ở đây.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', order_id: 'Trả cho đơn nào', provider: 'Trả qua đâu: bank_transfer chuyển khoản nhân viên xác nhận; sau này vnpay, momo...', merchant_ref: 'Mã mình gửi sang cổng. Chuyển khoản thì là mã đơn, lần sau thêm -2, -3', provider_txn_id: 'Mã giao dịch cổng trả về. Chuyển khoản thì trống', amount: 'Số tiền, đồng. Đã nhận hay đã hoàn thì là số tiền thật', status: 'pending chờ tiền, succeeded đã nhận (đơn còn thiếu thì amount là phần đã nhận), failed cổng báo hỏng, expired đơn hủy khi chưa nhận tiền, refunded đã hoàn', paid_at: 'Lúc nhận tiền. Trống là chưa nhận', created_at: 'Lúc tạo' } },
  payment_events: { ten: 'Thông báo của cổng', mo: 'Giữ nguyên bản gốc cổng gửi về. Trống tới khi nối cổng thanh toán.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', payment_id: 'Của lần thanh toán nào. Trống là chưa khớp được', provider: 'Cổng nào gửi', event_key: 'Mã để nhận ra thông báo trùng', payload: 'Nội dung gốc cổng gửi', signature_ok: 'Chữ ký của cổng có đúng không', received_at: 'Lúc nhận', processed_at: 'Lúc xử lý xong. Trống là chưa xử lý xong', error: 'Lỗi khi xử lý. Trống là không lỗi' } },

  exam_registrations: { ten: 'Hồ sơ đăng ký thi', mo: 'Tự xóa sau 12 tháng kể từ lần cập nhật cuối.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã hồ sơ, không trùng', learner_key: 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy', exam: 'Kỳ thi', status: 'received đã nhận, finding đang tìm lịch, agree chờ học viên đồng ý, registered đã đăng ký, scored có điểm, fix cần sửa, cancelled đã hủy', id_number_encrypted: 'Số giấy tờ đã mã hóa AES-256-GCM', data: 'Thông tin thí sinh, tuần muốn thi, lịch, điểm', created_at: 'Lúc gửi', updated_at: 'Lúc cập nhật gần nhất' } },
  homework: { ten: 'Tài liệu đã nhận, bài đã nộp', mo: 'Mỗi tài liệu đã nhận, mỗi bài đã nộp là một dòng. Tự xóa sau 12 tháng.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã bài nộp, không trùng', entry_type: 'd là tài liệu đã nhận, t là bài đã nộp', learner_key: 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy', graded_at: 'Lúc chấm. Trống là chưa chấm', data: 'Bài làm, điểm, lời nhận xét', last_submitted_at: 'Lần nộp gần nhất. Với tài liệu là lúc nhận', images: 'Ảnh bài nộp theo thứ tự, tối đa 3 ảnh. Danh sách bài không đọc cột này' } },

  mentor_sessions: { ten: 'Lượt gặp Mentor và lần cộng bù', mo: 'Mỗi lần xếp hàng gọi video là một dòng. Mỗi lần trung tâm cộng bù cũng là một dòng, status credit.', cot: {
    id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã lượt gặp hoặc mã lượt cộng, không trùng', session_date: 'Ngày của lượt gặp, hoặc ngày cộng bù, tính theo giờ Việt Nam', learner_key: 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy', status: 'wait đang chờ, call đang gọi, in trong phòng, done xong, skip bị bỏ lượt, left đã rời, credit trung tâm cộng bù', room_code: 'Phòng, vd p1. Lần cộng bù thì trống', data: 'Lượt gặp: câu hỏi, đồng hồ lượt, nhận xét của Mentor. Lần cộng bù: số buổi, lý do, ai cộng', created_at: 'Lúc xếp hàng, hoặc lúc cộng bù', credited_session_id: 'Lần cộng bù này bù cho lượt gặp nào. Trống là cộng tay, hoặc dòng này là lượt gặp', account_id: 'Của tài khoản nào, để máy chủ tính gói Mentor. Trống là lượt trước khi bật Đang bán thật' } },
  mentor_questions: { ten: 'Câu hỏi nhắn cho Mentor', mo: 'Nhắn khi không có phòng nào mở.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã câu hỏi, không trùng', learner_key: 'Học viên nào, là mã ẩn danh đi theo tài khoản. Khách chưa đăng nhập thì theo máy', status: 'new chờ trả lời, ans đã trả lời, off học viên rút lại', data: 'Câu hỏi, câu trả lời, câu hỏi thêm', created_at: 'Lúc gửi', account_id: 'Của tài khoản nào, để máy chủ đếm câu hỏi thử. Trống là câu hỏi trước khi bật Đang bán thật' } },
  mentor_issues: { ten: 'Sự cố Mentor báo', mo: 'Mentor báo trung tâm khi phòng Zoom trục trặc.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã sự cố, không trùng', status: 'new mới, done đã xử lý', data: 'Loại sự cố, nội dung, phòng', created_at: 'Lúc báo' } },

  sponsor_records: { ten: 'Hồ sơ tài trợ', mo: 'Đơn vị, câu lạc bộ, trưởng nhóm, phân công, đợt, cài đặt. Mỗi thứ một dòng.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', record_type: 'school đơn vị, club câu lạc bộ hoặc phòng, leader trưởng nhóm, assignment ai phụ trách câu lạc bộ nào, campaign đợt tài trợ, setting cài đặt', code: 'Mã riêng trong app, không trùng trong cùng một loại, vd van-hien', sort_order: 'Thứ tự tạo, tăng dần', name: 'Tên đơn vị, câu lạc bộ, người hoặc đợt. Phân công, cài đặt thì trống', data: 'Nội dung đầy đủ của dòng này. Mã trưởng nhóm chỉ giữ bản băm', updated_at: 'Lúc sửa gần nhất' } },
  sponsor_codes: { ten: 'Mã voucher', mo: 'Mỗi mã một dòng, từ lúc lấy tới lúc kích hoạt, thu hồi.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã 8 ký tự, không trùng. Học viên thấy là TV-XXXX-XXXX', sort_order: 'Thứ tự tạo, tăng dần', campaign_id: 'Thuộc đợt nào (sponsor_records loại campaign)', club_id: 'Mã của câu lạc bộ nào (sponsor_records loại club)', leader_id: 'Trưởng nhóm đang giữ mã, tính vào số suất của người này (sponsor_records loại leader)', recipient_name: 'Tên người nhận. Trống là chưa ai nhận', recipient_phone: 'Số điện thoại người nhận, cũng là số đăng nhập. Trống là chưa ai nhận', duration_months: 'Được học bao nhiêu tháng', created_at: 'Lúc trưởng nhóm lấy mã', expires_at: 'Hạn kích hoạt. Trống là không hạn', activated_at: 'Lúc kích hoạt. Trống là chưa dùng', revoked_at: 'Lúc trung tâm hoặc trưởng nhóm thu hồi. Trống là còn hiệu lực', data: 'Nội dung đầy đủ: mức giảm, khóa được mở, add-on, máy đang học, tiền đã nhận', updated_at: 'Lúc sửa gần nhất' } },
  /* Năm bảng của bản 24: lời mô tả từng cột lấy từ comment on trong bang/024 */
  employees: { ten: 'Nhân viên', mo: 'Giám đốc, Admin, Leader tư vấn, Sale, Leader Mentor, Mentor, giáo viên, Leader Marketing, Marketing. Quan hệ 1 - 1 với accounts.' },
  students: { ten: 'Học viên', mo: 'Phần riêng của học viên mà trung tâm ghi. Quan hệ 1 - 1 với accounts. Họ tên, ngày thi vẫn ở profiles.' },
  policy_requests: { ten: 'Chính sách chờ duyệt', mo: 'Leader soạn giảm giá, tài trợ; Giám đốc hoặc Admin duyệt. Đang chờ thì chính sách cũ vẫn chạy.' },
  sponsor_members: { ten: 'Người ở nhánh tài trợ', mo: 'Leader tài trợ và trưởng nhóm câu lạc bộ. Trưởng nhóm có thể chưa có tài khoản.' },
  sponsor_groups: { ten: 'Nhóm của trưởng nhóm', mo: 'Một trưởng nhóm có nhiều nhóm, mỗi nhóm một dòng.' },
  sponsor_logs: { ten: 'Nhật ký tài trợ', mo: 'Ai làm gì, lúc nào.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', sort_order: 'Thứ tự ghi, tăng dần', action: 'Việc đã làm, vd lay-ma trưởng nhóm lấy mã, thu-hoi thu hồi, sao-luu bản trước lần đổi hàng loạt', actor: 'admin, thanh-vien, may, hoặc nhom: kèm mã trưởng nhóm', voucher_code: 'Mã voucher liên quan. Trống là việc chung', data: 'Chi tiết việc đã làm. Lần đổi hàng loạt thì kèm bản trước khi đổi ở truoc', created_at: 'Lúc làm' } },
  content_reports: { ten: 'Phản ánh lỗi nội dung', mo: 'Học viên bấm báo câu sai. Giữ 500 dòng mới nhất.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã phản ánh, không trùng', status: 'new mới, doing đang sửa, pub đã xuất bản, fixed đã sửa, skip bỏ qua', data: 'Lỗi ở đâu, học viên viết gì', created_at: 'Lúc gửi' } },
  assistant_misses: { ten: 'Câu trợ lý chưa trả lời được', mo: 'Để trung tâm bổ sung Thư viện kiến thức trợ lý. Giữ 500 dòng mới nhất.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã, không trùng', question: 'Câu học viên hỏi', miss_type: 'khong chưa có câu trả lời, nguoi cần người thật, chon chưa chắc nên hỏi lại, sai trả lời chưa đúng ý', answer: 'Trợ lý đã trả lời gì', learner_type: 'Loại học viên', page: 'Đang ở trang nào', ask_count: 'Bị hỏi mấy lần', last_asked_at: 'Lần hỏi gần nhất' } },
  mentors: { ten: 'Mentor', mo: 'Tài khoản Mentor, ca trực, số lượt đã gặp. Thêm một dòng mã admin để đếm lượt do quản trị trực.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã Mentor trong app, không trùng', name: 'Tên', in_team: 'Có trong danh sách ở admin. Mentor đã xóa và dòng admin là false, chỉ còn giữ thống kê', is_active: 'Đang dùng. Tắt thì mã đăng nhập không vào được Cổng Mentor', is_trial: 'Tài khoản dùng thử', pronoun: 'Gọi là thầy hay cô', voice: 'Giọng câu gọi vào phòng: nu, nam', room_codes: 'Được trực phòng nào', shifts: 'Ca trực trong tuần', login_code_hash: 'Mã đăng nhập đã băm. Trống là chưa có mã', locked_at: 'Lúc quản trị mời ra và khóa', sort_order: 'Thứ tự trong danh sách', session_count: 'Số lượt đã gặp', total_minutes: 'Tổng số phút', daily_sessions: 'Số lượt mỗi ngày, 35 ngày gần nhất', rating_total: 'Tổng điểm đánh giá', rating_count: 'Số lần đánh giá' } },
  mentor_rooms: { ten: 'Phòng Mentor và cài đặt chung', mo: 'Mỗi phòng một dòng, thêm một dòng cài đặt chung có code là *. Mật mã phòng Zoom nằm ở đây, ai đọc được bảng là thấy.', cot: { id: 'Khóa chính, uuid máy chủ tự sinh', code: 'Mã phòng trong app, không trùng, vd p1. Dấu * là dòng cài đặt chung cho mọi phòng', zoom_meeting_number: 'Số phòng họp Zoom. Chữ rỗng là đã gỡ, null là chưa nối lần nào', zoom_passcode: 'Mật mã phòng Zoom', zoom_url: 'Link mời vào Zoom', zoom_name: 'Tên phòng, dùng khi không hỏi được Zoom', current_shift: 'Ca đang mở: ai trực, nhịp báo gần nhất. Null là không ai trực',
    zoom_keys: 'Dòng chung: 5 khóa Zoom và bộ cấu hình ngay trước đó, đã mã hóa bằng DATA_KEY. Trống là dùng biến môi trường',
    schedule: 'Dòng chung: khung giờ trực, danh sách phòng, luật hàng chờ', demo_login: 'Dòng chung: mã dùng thử của Cổng Mentor', shift_date: 'Dòng chung: hàng chờ đang là của ngày nào', late_requests: 'Dòng chung: người xin vào lúc sắp hết ca', closed_devices: 'Dòng chung: máy vừa kết thúc ca, không cho tự mở lại', zoom_cache: 'Dòng chung: bản đệm hỏi Zoom gồm tên phòng, vé gọi Zoom, có hạn', failed_logins: 'Dòng chung: mạng nào đang thử sai mật khẩu quản trị, mã Mentor trong 10 phút' } },
};

/* Liên hệ có thật nhưng database chưa khai khóa ngoại (code tự khớp): [từ, tới, nghĩa, tới đâu nói bằng chữ khi trỏ tới nhiều bảng] */
export const LIEN = [
  ['courses.last_changed_version', 'content_versions.version_number', 'bản xuất bản đổi gần nhất'], ['lessons.last_changed_version', 'content_versions.version_number', 'bản xuất bản đổi gần nhất'], ['vstep_tests.last_changed_version', 'content_versions.version_number', 'bản xuất bản đổi gần nhất'], ['aptis_tests.last_changed_version', 'content_versions.version_number', 'bản xuất bản đổi gần nhất'], ['toeic_tests.last_changed_version', 'content_versions.version_number', 'bản xuất bản đổi gần nhất'], ['content_packs.version_number', 'content_versions.version_number', 'gói dựng cho bản nào'],
  ['order_items.course_code', 'courses.code', 'mã khóa ghi bằng chữ, để khóa đổi hay xóa thì đơn cũ vẫn còn'],
  ['orders.code', 'learning_records.record_code', 'mã đơn trong dòng purchase của học viên đã mua'],
  ['exam_registrations.learner_key', 'learning_records.state', 'băm từ mã riêng của học viên, dòng store itts-mq-uid'], ['homework.learner_key', 'learning_records.state', 'băm từ mã riêng của học viên, dòng store itts-mq-uid'], ['mentor_sessions.learner_key', 'learning_records.state', 'băm từ mã riêng của học viên, dòng store itts-mq-uid'], ['mentor_questions.learner_key', 'learning_records.state', 'băm từ mã riêng của học viên, dòng store itts-mq-uid'],
  ['mentors.room_codes', 'mentor_rooms.code', 'mã các phòng được trực'], ['mentor_sessions.room_code', 'mentor_rooms.code', 'mã phòng đã gặp'],
  ...['drafts', 'changes'].map((x) => [`content_${x}.item_key`, 'lessons.code', 'mã ghép: khoa:<khóa>, bai:<khóa>:<bài>, de:<đề>, thi:<đề>', 'khóa, bài học hoặc đề']), ['content_packs.name', 'courses.code', 'mã khóa nằm trong tên gói']
];

/* ================= Mảnh dùng chung ================= */
const MANH = {
  /* Trạng thái một câu dạng mới (src/js/qt.js) */
  cau: `
pick | số, đúng/sai hoặc trống | Phương án đang chọn
picks | số[] | Các phương án đang chọn, dạng chọn nhiều
vals | chữ[] | Chữ gõ ở từng ô
at | số | Ô đang chọn
text | chữ | Chữ gõ ở ô trả lời
sel | số[] | Các ô chữ đã xếp
place | {thẻ: nhóm} | Thẻ nào đã đặt vào nhóm nào
cur | số hoặc trống | Thẻ đang cầm
said | chữ hoặc trống | Máy nghe được câu gì
score | số hoặc trống | Điểm đọc to, 0 đến 100
rec | đúng/sai | Đang thu âm
playing | đúng/sai | Đang phát tiếng
nghe | số hoặc trống | Câu nhỏ nào trong bài nghe đang phát tiếng
err | chữ | Lỗi micro
ck | {ý: đúng/sai} | Các ý tự đánh dấu
self | đúng/sai | Tự nhận đã đọc to, khi máy không nghe được
ph | chữ | Câu Nói đang ở đâu: ask xin micro, prep chuẩn bị, go đang nói, end xong
left | số | Giây còn lại của phần chuẩn bị hoặc nói
spoke | số | Đã nói bao nhiêu giây
url | chữ | Bản ghi âm tạm để nghe lại, mất khi tải lại trang`,
  dongho: `
dl | số, ms | Hạn chót
left | số | Giây còn lại
seen | số, ms | Lần cuối app thấy bài
back | số | Số lần lùi giờ máy
edit | số | Số lần dữ liệu đồng hồ bị sửa
awayN | số | Số lần rời trang
away | số | Tổng số giây rời trang
h | chữ | Dấu chống sửa tay`,
  bamgio: `
t | {câu: số} | Số giây ở từng câu
f | {câu: đáp án} | Đáp án chọn lần đầu, để biết có đổi từ đúng sang sai
ch | {câu: số} | Số lần đổi đáp án
p | số | Mốc giây đang tính dở`,
  dongdon: `
k | chữ | Loại dòng: app, mod, mentorM Mentor theo tháng, mentorS Mentor theo ngày, grade gói chấm
id | chữ | Mã gói, vd mo:6
name | chữ | Tên hiện trên đơn
sub | chữ | Dòng phụ
price | số, đồng | Giá
cid | chữ | Mã khóa được mua
course | chữ | Tên gói
months | số | Số tháng
renew | đúng/sai | Là gia hạn
bundle | chữ | Gói kỳ thi
cids | chữ[] | Các khóa được mở
n | số | Số ngày, số buổi Mentor
mentorMonths | số | Số tháng Mentor tặng
giftModule | số | Số module tặng
giftMentor | số | Số buổi Mentor tặng`,
  mua: `
name | chữ | Họ tên
phone | chữ | Số điện thoại
email | chữ | Email`,
  saicau: `
q | chữ | Câu hỏi
opts | chữ[] | Các phương án
a | số | Đáp án đúng
u | chữ | Học viên đã chọn gì
ex | chữ | Giải thích
au | chữ hoặc trống | File nghe hoặc lời thoại
ctx | object hoặc trống | Bài đọc đi kèm
ctx.k | chữ | Loại chỗ: pp đề luyện, mr đề thi thử
ctx.id | chữ | Mã đề
ctx.pass | số | Bài đọc thứ mấy
src | chữ | Mã đề
src_t | chữ | Tên đề
src_o | số | Thứ tự của đề
o | số | Thứ tự của câu
pt | chữ | Nhãn phần
sk | chữ | Kỹ năng
qn | số | Câu số mấy
ty | chữ | Dạng câu
st | chữ | open chưa sửa, got học viên bấm Đã hiểu, fixed đã làm lại đúng
n | số | Số lần sai
t | số, ms | Lần đổi trạng thái gần nhất: sai, bấm Đã hiểu, làm lại đúng
qx | object | Câu hỏi gốc khi không phải trắc nghiệm, để làm lại đúng dạng
pr | [đúng, tổng] | Số ý đúng khi đúng một phần`
};
const chen = (s) => s.trim().split('\n').flatMap((d) => { const m = d.match(/^&(\w+)\s*(.*)$/); return m ? MANH[m[1]].trim().split('\n').map((x) => m[2] + x) : [d]; }).filter(Boolean);
/* Bài đọc: đề và câu dùng chung */
MANH.baidoc = `
title | chữ | Tên bài đọc
text | chữ[] | Từng đoạn
vocab | [từ, nghĩa][] | Từ mới, bấm vào thấy nghĩa`;

/* ================= Trường trong cột JSON ================= */
export const JSON_ = {
  'courses.data': { ten: 'Thông tin một khóa', cay: `
c | object | Thông tin khóa
c.id | chữ | Mã khóa
c.exam | chữ | Kỳ thi
c.title | chữ | Tên khóa
c.target | chữ | Đầu ra: B1, B2, 450...
c.targetName | chữ | Tên mục tiêu trên thẻ khóa, vd Đạt B1, Mục tiêu 450+
c.band | chữ | Thang điểm, mô tả ngắn, vd Điểm VSTEP 4.0 đến 5.5
c.fit | chữ | Hợp với ai
c.way | chữ | Học thế nào
c.out | chữ | Đầu ra ghi trên sơ đồ lộ trình. Trống thì lấy mục tiêu và thang điểm
c.draft | đúng/sai | Đang soạn, học viên chưa thấy
c.speed | chữ | Khóa rút gọn: fast Nhanh, rush Cấp tốc. Trống thì app tự nhận
c.hours | số | Tổng số giờ của khóa. Trống thì tính theo số bài
c.perDay | số | Nên học mấy giờ mỗi ngày
c.thumb | chữ, link | Ảnh nhỏ ở trang Khóa học. Trống thì app tự vẽ
c.short | chữ | Mô tả một câu
c.why | chữ | Vì sao chọn tốc độ này
c.lvlLabel | chữ | Nhãn tốc độ: Nhanh, Cấp tốc
c.altOf | chữ | Là tốc độ khác của khóa nào
c.sessions | số | Số buổi
c.mins | số | Số phút mỗi buổi
c.perWeek | số | Số buổi mỗi tuần
c.format | chữ | video là khóa học bằng video
c.cover | chữ | Ảnh bìa
c.openDate | chữ, ngày | Ngày mở đủ bài
c.content | đúng/sai | Đã có bài học
c.owned | đúng/sai | Tài khoản mẫu sở hữu
i | object | Trang giới thiệu khóa
i.name | chữ | Tên đầy đủ
i.from | chữ | Đầu vào
i.to | chữ | Đầu ra
i.who | chữ | Dành cho ai
i.focus | chữ[] | Học những gì
i.can | chữ[] | Học xong làm được gì
i.booksHead | chữ | Tiêu đề phần tài liệu
i.books | chữ | Tài liệu dùng
i.checks | [bài, nội dung kiểm tra][] | Các mốc kiểm tra
i.next | chữ | Học tiếp khóa nào
s | [số buổi, tên, nội dung, loại][] | Danh sách buổi. Loại: learn bài học, test kiểm tra, review ôn tập` },
  'lessons.data': { ten: 'Phần còn lại của một bài học', cay: `
id | chữ | Mã bài
no | số | Số buổi
title | chữ | Tên bài
sub | chữ | Dòng phụ
mins | số | Số phút
focus | [nhãn, nội dung][] | Trọng tâm buổi học
self | [tiêu chí, gợi ý ôn lại][] | Tự đánh giá cuối buổi
parts | số | Luôn là 0. Chỗ của các phần, nội dung nằm ở lesson_parts
src | chữ | olms là bài kéo từ OLMS
r | chữ | Dấu cấu trúc bài từ OLMS. Phần nào đổi thì chỉ xóa tiến độ phần đó
free | chữ | 1 là mở cho mọi người, kể cả chưa mua
docs | object[] | Tài liệu thầy gửi
docs[].id | chữ | Mã tài liệu
docs[].name | chữ | Tên tài liệu
docs[].url | chữ, link | File
docs[].note | chữ | Lời dặn
tasks | object[] | Bài thầy giao
tasks[].id | chữ | Mã bài
tasks[].name | chữ | Tên bài
tasks[].text | chữ | Đề bài
tasks[].url | chữ, link | File đề` },
  'lesson_parts.data': { ten: 'Một phần trong bài học', cay: `
key | chữ | Loại phần: minitest, vocab, listening...
name | chữ | Tên ngắn
title | chữ | Tiêu đề
mins | số | Số phút
tips | chữ[] | Mẹo của phần
truoc | số | 1 là phần nên học trước khi ít thời gian (khóa Cấp tốc)
them | số | 1 là phần luyện thêm, không bắt buộc, không tính vào mốc mở bài sau
doc | chữ | Đọc đáp án khi bấm chọn: co luôn bật, khong luôn tắt, không có là tự động theo tên phần
pages | số | Luôn là 0. Chỗ của các câu, nội dung nằm ở questions` },
};

/* ================= Cột json của sáu bảng đề ================= */
const NHOM_NGHE = `
[].title | chữ | Tên đoạn nghe
[].audio | chữ | File nghe
[].script | chữ | Lời của đoạn nghe
[].qs | số | Đoạn này có mấy câu`, BAI_DOC = `
[].title | chữ | Tên bài đọc
[].text | chữ[] | Từng đoạn
[].qs | số | Bài này có mấy câu`;
const KY_NANG = (p) => `
mins | số | Số phút
thieu | chữ | Part OLMS chưa có dữ liệu nên app ẩn, vd Part 4
plays | số | Được nghe mấy lần
start | số | Câu đầu mang số mấy, vd Đọc TOEIC bắt đầu từ 101
parts | object[] | Các part
parts[].type | chữ | Kiểu part: mcq, mcq1, cloze, match, speak, sets, qt...
parts[].title | chữ | Tên part
parts[].note | chữ | Lời dặn
parts[].head | chữ | Tiêu đề bài đọc
parts[].text | chữ hoặc chữ[] | Bài đọc
parts[].audio | chữ | File nghe chung cả part
parts[].script | chữ | Lời của đoạn nghe chung
parts[].fixed | đúng/sai hoặc chữ hoặc số | Giữ nguyên thứ tự phương án. Ở đề TOEIC: phương án chỉ đọc trong đoạn nghe, không in chữ
parts[].gap | số | Chờ mấy giây ở mỗi câu trước khi phát đoạn kế. 0 là mặc định
parts[].qs | số | Part này có mấy câu
parts[].items | số | Part này có mấy câu, mỗi câu một đoạn nghe hoặc một lượt nói
parts[].notices | [mã, thông báo][] | Các thông báo để ghép
parts[].formTitle | chữ | Tên bảng ghi chú
parts[].form | [nhãn, đáp án[], giải thích, chữ trước ô, chữ sau ô][] | Các dòng cần điền
parts[].given | [nhãn, giá trị][] | Các dòng cho sẵn
parts[].docs | object[] | Văn bản đi kèm
parts[].docs[].h | chữ | Tiêu đề văn bản
parts[].docs[].body | chữ | Nội dung
parts[].prompt | chữ | Đề Viết
parts[].min | số | Số từ ít nhất
parts[].checks | chữ[] | Các ý cần có
parts[].sample | chữ | Bài mẫu
parts[].sets | object[] hoặc số | Các bộ câu TOEIC. Là một con số khi mỗi bộ chỉ có một câu, tranh và đoạn nghe nằm ở dòng của câu
parts[].sets[].audio | chữ | File nghe chung của bộ
parts[].sets[].tr | chữ | Lời của đoạn nghe
parts[].sets[].pic | chữ | Tranh chung của bộ
parts[].sets[].table | object | Bảng hiện cùng đoạn nghe
parts[].sets[].table.title | chữ | Tên bảng
parts[].sets[].table.rows | chữ[][] | Các dòng
parts[].sets[].docs | object[] | Các văn bản đọc
parts[].sets[].docs[].h | chữ | Tiêu đề
parts[].sets[].docs[].text | chữ[] | Từng đoạn
parts[].sets[].qs | số | Bộ này có mấy câu`.replace(/\n(?=[a-z])/g, '\n' + p);
const PHAN_LUYEN = `
[].skill | chữ | Kỹ năng của phần. Đề một kỹ năng thì không có ô này
[].title | chữ | Tên phần
[].note | chữ | Lời dặn
[].passage | object | Bài đọc
&baidoc [].passage.
[].qs | số | Phần này có mấy câu
[].stages | số | Phần Nói có mấy câu`;
const DE_JSON = (t, c, ten, cay, mo = '') => { JSON_[`${t}.${c}`] = { bang: t, cot: c, ten, mo, cay }; }, TUNG = (y) => `\n[] | chữ | ${y}`;
DE_JSON('vstep_tests', 'conversations', 'Nghe Part 2 của đề VSTEP', NHOM_NGHE); DE_JSON('vstep_tests', 'talks', 'Nghe Part 3 của đề VSTEP', NHOM_NGHE); DE_JSON('vstep_tests', 'passages', 'Bài đọc của đề VSTEP', BAI_DOC);
DE_JSON('vstep_tests', 'sections', 'Các kỹ năng của đề VSTEP A2', '\n{kỹ năng} | object | reading, listening, writing' + KY_NANG('{kỹ năng}.'), 'Chỉ đề A2 soạn trong admin.');
for (const [c, ten] of [['grammar_vocabulary', 'Ngữ pháp và Từ vựng'], ['reading', 'Đọc'], ['listening', 'Nghe'], ['writing', 'Viết'], ['speaking', 'Nói']]) DE_JSON('aptis_tests', c, `${ten} của đề APTIS`, KY_NANG(''));
for (const [c, ten] of [['listening', 'Nghe'], ['reading', 'Đọc']]) DE_JSON('toeic_tests', c, `${ten} của đề TOEIC`, KY_NANG(''));
for (const [e, E] of [['vstep', 'VSTEP'], ['aptis', 'APTIS'], ['toeic', 'TOEIC']]) { DE_JSON(e + '_tests', 'practice_parts', `Các phần của đề Luyện tập ${E}`, PHAN_LUYEN); DE_JSON(e + '_questions', 'options', `Phương án của câu ${E}`, TUNG('Một phương án')); }
for (const e of ['vstep', 'aptis']) DE_JSON(e + '_questions', 'checklist', `Ý tự kiểm của câu ${e.toUpperCase()}`, TUNG('Một ý'));
DE_JSON('vstep_questions', 'mind_map', 'Ý gợi ý Nói Part 3 VSTEP', TUNG('Một ý')); DE_JSON('aptis_questions', 'pictures', 'Ảnh của câu APTIS', TUNG('Địa chỉ ảnh'));
DE_JSON('aptis_questions', 'items', 'Các ý của câu sắp xếp, câu ghép APTIS', '\n[] | chữ hoặc [ý, số lựa chọn đúng] | Câu sắp xếp: một câu. Câu ghép: một ý và số của lựa chọn đúng');
DE_JSON('aptis_questions', 'answer_boxes', 'Ô viết của câu Viết APTIS', '\n[] | [tên người hỏi, lời hỏi, số từ ít nhất, số từ nhiều nhất, bài mẫu] | Một ô trả lời');

/* ================= Câu hỏi: questions.data theo từng dạng ================= */
const CHUNG = {
  kind: ['chữ', 'Mã dạng câu'], p: ['chữ', 'Câu hỏi, lời đề'], instr: ['chữ', 'Hướng dẫn làm'], ex: ['chữ', 'Giải thích đáp án'], audio: ['chữ', 'File nghe, hoặc lời để máy đọc'], script: ['chữ', 'Lời thoại, hiện sau khi làm'], img: ['chữ, link', 'Ảnh minh họa'],
  opts: ['chữ[]', 'Các phương án'], a: ['số', 'Đáp án đúng, đếm từ 0'], s: ['chữ', 'Câu có chỗ trống'], note: ['chữ', 'Ghi chú'], checks: ['chữ[]', 'Các ý để học viên tự kiểm'], sample: ['chữ', 'Bài mẫu'], sampleAudio: ['chữ', 'File nghe của bài mẫu'], title: ['chữ', 'Tiêu đề'], lim: ['số', 'Số giây được nói'], prep: ['số', 'Số giây chuẩn bị'],
  blanks: ['[đáp án, cách viết khác[], phương án nhiễu[]][]', 'Đáp án từng chỗ trống {{1}}, {{2}}...'], pic: ['chữ', 'Mã hình vẽ sẵn trong app'], para: ['số', 'Câu hỏi về đoạn mấy'], ev: ['chữ', 'Câu trong bài làm chứng cho đáp án'], t: ['chữ', 'Dạng câu để thống kê: main, detail, vocab, infer...'], near: ['số', '1 là câu nghe âm gần giống nhau'], q: ['chữ', 'Câu hỏi nói'], loose: ['số', '1 là viết đủ ý thì đúng, không bắt đúng từng chữ'],
  items: ['chữ[]', 'Các câu, đúng thứ tự'], list: ['chữ[]', 'Danh sách để chọn'], dist: ['chữ[]', 'Từ gây nhiễu'], pins: ['[ngang %, dọc %, đáp án, cách khác[]][]', 'Các chỗ đánh số trên hình'], set: ['chữ', 'tf là Đúng / Sai, yn là Có / Không'], head: ['chữ[]', 'Tên các cột'], rows: ['chữ[][]', 'Các dòng của bảng'], ctx: ['chữ', 'Đoạn văn đi kèm'],
  options: ['chữ[]', 'Các lựa chọn để nói'], mind: ['chữ[]', 'Ý gợi ý quanh chủ đề'], follow: ['chữ[]', 'Câu hỏi thêm của giám khảo'], part: ['chữ', 'Tên phần thi']
};
const D = (id, ten, mo, truong, rieng = {}) => ({ id, ten, mo, cay: truong.split(' ').map((k) => { const r = rieng[k]; const c = CHUNG[k] || []; const v = Array.isArray(r) ? r : r ? [c[0], r] : c; return `${k} | ${v[0]} | ${v[1]}`; }).concat(...(rieng['+'] ? [chen(rieng['+'])] : [])) });
export const DANG = [
  D('passage', 'Bài đọc, bài nghe nhiều câu', 'Bài ở một bên, từng câu hiện lần lượt ở bên kia.', 'kind instr p title text audio script img ex plain', { p: 'Lời dẫn', text: ['chữ[]', 'Từng đoạn'], plain: ['số', '1 là hiện chữ thường, không chia đoạn'], '+': `
qs | object[] | Các câu hỏi, mỗi câu một màn
qs[].kind | chữ | Dạng của câu nhỏ: mc, fill, open, dd, tf
qs[].p | chữ | Câu hỏi
qs[].opts | chữ[] | Các phương án
qs[].doc | số | 1 là câu hỏi về cách làm bài Nghe, không cần file tiếng
qs[].a | số hoặc chữ hoặc đúng/sai | Đáp án
qs[].acc | chữ[] | Cách viết khác cũng tính đúng
qs[].s | chữ | Câu có chỗ trống
qs[].blanks | [đáp án, cách viết khác[], phương án nhiễu[]][] | Đáp án từng chỗ trống
qs[].ex | chữ | Giải thích
qs[].ev | chữ | Câu trong bài làm chứng
qs[].para | số | Đoạn trong bài có đáp án, đếm từ 0
qs[].audio | chữ | File nghe riêng của câu
qs[].script | chữ | Lời thoại của file nghe riêng, hiện sau khi làm
qs[].list | chữ[] | Danh sách tiêu đề để ghép (dạng lm)
qs[].items | [chữ, số][] | Từng mục cần ghép và số thứ tự đúng trong danh sách, đếm từ 0
qs[].near | số | 1 là câu nghe âm gần giống nhau
qs[].loose | số | 1 là viết đủ ý thì đúng
qs[].chu | chữ | Chữ cái phương án, khi đề gốc không đánh A, B, C` }),
  D('mc', 'Trắc nghiệm', 'Chọn một đáp án.', 'kind p opts a ex audio instr script near s type pic doc', { doc: ['số', '1 là câu hỏi về cách làm bài Nghe, không cần file tiếng'], type: ['chữ', 'Nhãn loại câu, vd Đúng hay sai'], '+': 'passage | object | Bài đọc riêng của câu\n&baidoc passage.' }),
  D('ms', 'Chọn nhiều đáp án', 'Chọn đủ mọi đáp án đúng.', 'kind instr p opts a ex', { a: ['số[]', 'Các đáp án đúng, đếm từ 0'] }),
  D('tf', 'Đúng / Sai', '', 'kind s a ex audio script p instr', { s: 'Câu cần xét', a: ['đúng/sai', 'Đáp án'] }),
  D('tn', 'Đúng / Sai / Không có thông tin', '', 'kind instr p ctx s set a ex', { s: 'Câu cần xét', a: 'Đáp án: 0 đúng, 1 sai, 2 không có thông tin' }),
  D('dd', 'Chọn từ điền chỗ trống', 'Bấm từ trong ngân hàng từ.', 'kind p s blanks ex audio instr script', { blanks: ['[đáp án, phương án nhiễu[]][]', 'Đáp án từng chỗ trống {{1}}, {{2}}...'] }),
  D('fill', 'Gõ chữ vào chỗ trống', 'Nhiều chỗ trống trong một đoạn.', 'kind p s blanks ex instr t audio script'),
  D('type', 'Gõ một đáp án', '', 'kind instr s p acc a ex', { a: ['chữ', 'Đáp án'], acc: ['chữ[]', 'Cách viết khác cũng tính đúng'] }),
  D('open', 'Trả lời ngắn', 'Gõ câu trả lời, app chấm theo chữ.', 'kind p a acc ex audio script loose instr', { a: ['chữ', 'Đáp án'], acc: ['chữ[]', 'Cách viết khác cũng tính đúng'] }),
  D('match', 'Nối cặp', '', 'kind p pairs ro ex audio script instr', { pairs: ['[trái, phải][]', 'Các cặp đúng'], ro: ['số[]', 'Thứ tự hiện của cột phải'] }),
  D('order', 'Xếp từ thành câu', '', 'kind p ex a bank instr dist audio script', { a: ['chữ', 'Câu đúng'], bank: ['chữ[]', 'Các ô chữ, đã trộn'] }),
  D('seq', 'Sắp xếp đoạn văn', '', 'kind instr p first items ex', { first: ['chữ', 'Câu đầu, cho sẵn'] }),
  D('cat', 'Xếp thẻ vào nhóm', '', 'kind p audio groups ex instr', { groups: ['[tên nhóm, thẻ[]][]', 'Các nhóm và thẻ đúng của từng nhóm'] }),
  D('lm', 'Ghép với danh sách', '', 'kind instr p list items ex reuse', { items: ['[câu, đáp án thứ mấy trong list][]', 'Các câu cần ghép'], reuse: ['đúng/sai', 'Một lựa chọn dùng được nhiều lần'] }),
  D('tb', 'Điền bảng, sơ đồ, ghi chú', '', 'kind look instr p audio title head rows blanks ex', { look: ['chữ', 'table bảng, flow các bước, note ghi chú'] }),
  D('lb', 'Điền nhãn trên hình', '', 'kind pic instr p audio pins dist ex'),
  D('hot', 'Chạm vào từ trong câu', '', 'kind instr p s ex', { s: 'Câu, từ cần chạm nằm trong [[ ]]' }),
  D('ar', 'Đọc to, app chấm phát âm', '', 'kind p s audio script checks ex note instr', { s: 'Câu cần đọc' }),
  D('rd', 'Đọc đoạn văn', 'Đọc thầm rồi đọc to.', 'kind instr p s prep lim checks ex', { s: 'Đoạn cần đọc' }),
  D('pic', 'Tả tranh', '', 'kind pics instr p q prep lim checks sample', { pics: ['chữ[]', 'Mã các hình'] }),
  D('speak', 'Nói câu trả lời', 'Soạn ý, thu âm, so với bài mẫu.', 'kind instr q lim hints checks sample sampleAudio note audio img', { hints: ['chữ[]', 'Gợi ý mở đầu'] }),
  D('write', 'Viết câu trả lời', '', 'kind instr prompt min max hints checks sample note lim', { hints: ['chữ[]', 'Gợi ý ý chính, câu mở đầu'], prompt: ['chữ', 'Đề bài'], min: ['số', 'Số từ ít nhất'], max: ['số', 'Số từ nhiều nhất'], lim: 'Số ký tự nhiều nhất' }),
  D('mw', 'Viết nhiều ô', 'Như Writing Part 2, 3 của APTIS.', 'kind instr p sit boxes checks ex', { sit: ['chữ', 'Tình huống'], boxes: ['[tên, câu hỏi, từ ít nhất, từ nhiều nhất, bài mẫu][]', 'Các ô cần viết'] }),
  D('cards', 'Thẻ từ vựng', 'Không chấm.', 'kind instr items p note audio', { items: ['[từ, nghĩa, ví dụ, dịch ví dụ, file nghe][]', 'Các thẻ, mỗi thẻ 3 hoặc 5 phần'] }),
  D('theory', 'Lý thuyết', 'Có thể kèm một câu hỏi nhỏ.', 'kind instr title head rows note p opts a ex s'),
  D('dialogue', 'Hội thoại', 'Đọc hội thoại rồi trả lời.', 'kind instr lines p opts a ex', { lines: ['[người nói, câu][]', 'Lời thoại'] }),
  D('tvideo', 'Video tương tác (TOEIC)', 'Video chia đoạn, hết đoạn thì hỏi. Trả lời đúng hay sai đi tới đoạn khác nhau.', 'kind fast p instr src ex', { fast: ['đúng/sai', 'Cho tua nhanh'], p: 'Tên video', src: ['chữ, link', 'File video'], '+': `
segs | object[] | Các đoạn video
segs[].id | chữ | Mã đoạn
segs[].name | chữ | Tên đoạn
segs[].note | chữ | Tóm tắt đoạn
segs[].src | chữ, link | File riêng của đoạn, khi không nằm trong video chung
segs[].from | số | Từ giây thứ mấy
segs[].to | số | Tới giây thứ mấy
segs[].ask | như một câu hỏi | Câu hỏi cuối đoạn, cùng bộ trường với các dạng câu ở trên
segs[].goBy | chữ[] | Mỗi phương án đi tới đoạn nào
segs[].whyBy | chữ[] | Mỗi phương án giải thích gì
segs[].goOk | chữ | Đúng thì tới đoạn nào
segs[].goNo | chữ | Sai thì tới đoạn nào
segs[].next | chữ | Đoạn kế tiếp` })
];
/* ================= Dữ liệu học viên: learning_records.state ================= */
Object.assign(JSON_, {
  'learning_records.state': { ten: 'Chi tiết của một dòng dữ liệu học', mo: 'Hình dạng tùy record_type. Từng trường xem ở các bảng dưới.', cay: `
lesson | object | Một mục lessons.{bài} của Kho chính
test_result | object | Một phần tử tests[]
test_answer | object | Một mục last.{đề}
mixed_test | object | Một mục mix.{đề}
practice_mistake, mock_mistake | object | Một mục pwrong.{câu}, mwrong.{câu}
owned_course | object | Một phần tử account.items[]
purchase | object | Một phần tử orders[]
setting | chữ, số, danh sách hoặc object | Mục còn lại của Kho chính, record_code là tên mục. Mục đã chẻ ra dòng riêng thì chỉ còn vỏ trống
mock_exam | object | Bài Thi thử itts-mock-{đề}
store | object hoặc chữ | Ô lưu riêng trên máy: itts-goal, itts-tour-state, itts-ord-wait, itts-co-chu (cỡ chữ đã chọn, %), itts-phong (phông đã chọn). itts-mq-uid là mã riêng của học viên ở phòng Mentor, băm ra cột learner_key. itts-app-v1 là trống vì đã chẻ ra
raw | object | Nguyên gói app gửi, khi máy chủ không chẻ được` },
  'profiles.goals': { ten: 'Trình độ mục tiêu', cay: `
{kỳ thi} | object | VSTEP, APTIS hoặc TOEIC
{kỳ thi}.v | chữ | Đầu ra, vd B2
{kỳ thi}.by | chữ | ask từ form tư vấn, self tự chọn` },
  'itts-app-v1': { ten: 'Kho chính của học viên', o: 'learning_records.state', nhom: [
    ['Hồ sơ, mục tiêu', `
profile | object | Cài đặt học tập. Tên, số điện thoại, email, ngày thi, đầu ra nằm ở bảng profiles; ô nào học viên để trống thì chỉ có chuỗi rỗng ở đây
profile.target | chữ | Đầu ra của bản lưu cũ, nay dùng profiles.goals
profile.examOf | chữ | Ngày thi ở profiles.exam_date là của kỳ thi nào
profile.examDates | {kỳ thi: ngày} | Ngày thi của các kỳ thi khác
profile.starts | {kỳ thi: mã khóa} | Bắt đầu từ chặng nào
profile.focus | object hoặc trống | Gói chung VSTEP, APTIS: đang tập trung kỳ thi nào
profile.focus.ex | chữ | Kỳ thi
profile.focus.at | số, ms | Lúc chọn
profile.bdTheme | chữ | brand là giữ màu The Tutors, không theo màu bé
profile.contactSeed | số | 1 là đã điền sẵn liên hệ mẫu
profile.examRes | object | Kết quả thi học viên tự báo
profile.examRes.d | chữ, ngày | Của ngày thi nào
profile.examRes.r | chữ | ok đậu, no chưa đậu
profile.mute | đúng/sai | Không còn dùng (từ 31/12/2026): trước đây là học viên tắt tiếng báo đúng, sai
profile.docOff | đúng/sai | Học viên tắt đọc đáp án khi bấm chọn
profile.targetScore | chữ | Điểm mục tiêu của bản cũ, chỉ còn đọc
course | chữ | Khóa đang học
gExam | chữ | Kỳ thi người chưa mua khóa đã chọn. Dấu ? là chưa chọn
gExPick | số | 1 là học viên tự chọn kỳ thi đó
goals | {kỳ thi: chữ} | Ô của bản app cũ, nay dùng profiles.goals
sets, intro | object, số | Ô của bản app cũ, còn giữ nhưng không dùng
xp, profile.dailyGoal, mig1 | số | Điểm kinh nghiệm của bản cũ, app tự xóa khi mở
tutorMsgs | object[] | Tin nhắn cho Tutor của bản cũ, app chuyển thành tin gửi Mentor rồi xóa
buddy | chữ | Bé đồng hành: cam, dao, dau
buddyNames | {bé: chữ} | Tên học viên đặt cho bé
plan | object | Lộ trình
plan.wd | số[] | Học các thứ nào, 0 là Chủ nhật
plan.mins | số | Số phút mỗi ngày
plan.day | chữ, ngày | Việc của ngày nào
plan.sig | chữ | Dấu lộ trình, đổi thì xếp lại việc
plan.tasks | chữ[] | Việc hôm nay
plan.miss | số | Số việc hôm trước chưa làm xong
plan.tick | {việc: 1} | Việc đã xong`],
    ['Tiến độ từng bài học', `
lessons | {mã bài: object} | Mỗi bài học một mục
lessons.{bài}.part | số | Đang ở phần mấy
lessons.{bài}.done | đúng/sai | Đã xong bài
lessons.{bài}.did | số, ms | Lần gần nhất làm bài
lessons.{bài}.last | số, ms | Lần mở gần nhất
lessons.{bài}.self | {tiêu chí: số hoặc trống} | Tự đánh giá cuối bài: 1 chắc chắn, 0 chưa chắc, trống là bỏ chọn
lessons.{bài}.writing | {câu: chữ hoặc chữ[]} | Bài viết của học viên
lessons.{bài}.notes | chữ[] | Sổ Hỏi giáo viên của bản cũ, nay chuyển thành tin gửi Mentor
lessons.{bài}.parts | {phần: object} | Từng phần của bài
lessons.{bài}.parts.{phần}.qi | số | Đang ở câu mấy
lessons.{bài}.parts.{phần}.si | số | Đang ở câu nhỏ mấy
lessons.{bài}.parts.{phần}.res | {câu: đúng/sai} | Kết quả từng câu
lessons.{bài}.parts.{phần}.pt | {câu: [số ý đúng, tổng số ý]} | Câu chấm từng phần
lessons.{bài}.parts.{phần}.qn | {câu: [số câu nhỏ đúng, tổng số]} | Bài có nhiều câu nhỏ
lessons.{bài}.parts.{phần}.qw | {câu: số[]} | Câu nhỏ nào sai
lessons.{bài}.parts.{phần}.qb | {câu: số[]} | Câu nhỏ nào bỏ trống
lessons.{bài}.parts.{phần}.sf | {câu: 1} | Câu Nói, Viết đã tự đánh giá
lessons.{bài}.parts.{phần}.rq | {câu: số[]} hoặc trống | Câu nhỏ phải làm lại
lessons.{bài}.parts.{phần}.redo | số[] hoặc trống | Câu đang phải làm lại
lessons.{bài}.parts.{phần}.streak | số | Số câu đúng liên tiếp
lessons.{bài}.parts.{phần}.best | số | Chuỗi đúng dài nhất
lessons.{bài}.parts.{phần}.wrongRun | số | Số câu sai liên tiếp
lessons.{bài}.parts.{phần}.done | đúng/sai | Đã xong phần
lessons.{bài}.parts.{phần}.again | số | 1 là đang làm lại cả phần
lessons.{bài}.parts.{phần}.f1 | {câu: [đúng, tổng]} | Kiểm tra đầu khóa: điểm lần đầu từng câu
lessons.{bài}.parts.{phần}.first | [đúng, tổng] | Kiểm tra đầu khóa: điểm lần đầu
lessons.{bài}.parts.{phần}.top, topPt, topQn, topQw, topQb, topSf, topDone, topQi, topBest | như trên | Kết quả lượt tốt nhất trước khi làm lại
lessons.{bài}.parts.{phần}.rsV | số | Đã chuyển sang cách giữ điểm mới
lessons.{bài}.wrong | {phần:câu: object} | Câu sai của bài, hiện ở Sổ câu sai
lessons.{bài}.wrong.{câu}.u | chữ hoặc trống | Học viên đã trả lời gì
lessons.{bài}.wrong.{câu}.st | chữ | open chưa sửa, got học viên bấm Đã hiểu, fixed đã làm lại đúng
lessons.{bài}.wrong.{câu}.t | số, ms | Lần đổi trạng thái gần nhất
lessons.{bài}.wrong.{câu}.n | số | Số lần sai
lessons.{bài}.wrong.{câu}.pt | [đúng, tổng] | Số ý đúng
lessons.{bài}.wrong.{câu}.w | số | Bài nhiều câu nhỏ: sai mấy câu
lessons.{bài}.wrong.{câu}.some | số | 1 là bài nhiều câu đã đạt nhưng còn câu nhỏ sai
lessons.{bài}.wrong.{câu}.x | object[] | Trạng thái câu lúc sai, xem Trạng thái một câu
lessons.{bài}.dr | {câu: object} | Câu đang làm dở, chưa bấm Kiểm tra
lessons.{bài}.dr.{câu}.x | object | Trạng thái câu
lessons.{bài}.dr.{câu}.picked, sel, typed, mp, flipped | như ở kq | Lựa chọn đang làm dở
lessons.{bài}.kq | {câu: object} | Câu đã chấm, để mở lại xem
lessons.{bài}.kq.{câu}.n | số | Độ dài câu hỏi, để biết câu đã bị sửa thì bỏ kết quả cũ
lessons.{bài}.kq.{câu}.res | đúng/sai | Đúng hay sai
lessons.{bài}.kq.{câu}.pt | [đúng, tổng] hoặc trống | Số ý đúng
lessons.{bài}.kq.{câu}.mp | {ô trái: ô phải} | Các cặp đã nối
lessons.{bài}.kq.{câu}.sel | số[] | Các ô đã xếp
lessons.{bài}.kq.{câu}.picked | số hoặc trống | Phương án đã chọn
lessons.{bài}.kq.{câu}.typed | chữ | Chữ đã gõ
lessons.{bài}.kq.{câu}.x | object | Trạng thái câu
lessons.{bài}.tv | {phần:câu: object} | Video tương tác đang xem dở
lessons.{bài}.tv.{câu}.seg | số | Đoạn thứ mấy
lessons.{bài}.tv.{câu}.sid | chữ | Mã đoạn
lessons.{bài}.tv.{câu}.t | số hoặc trống | Giây thứ mấy
lessons.{bài}.tv.{câu}.ph | chữ | Đang xem hay đang hỏi
lessons.{bài}.tv.{câu}.ans | {đoạn: đáp án} | Đã trả lời gì
lessons.{bài}.tv.{câu}.order | chữ[] | Thứ tự các đoạn đã xem
lessons.{bài}.tv.{câu}.qs | {đoạn: object} | Trạng thái câu hỏi từng đoạn
lessons.{bài}.tv.{câu}.wrong | {đoạn: số} | Số lần sai ở từng đoạn
lessons.{bài}.tv.{câu}.steps | số | Số bước đã đi
lessons.{bài}.tv.{câu}.done | đúng/sai | Xem xong
lessons.{bài}.tv.{câu}.len | {nguồn: số} | Độ dài video, giây
lessons.{bài}.tv.{câu}.fb | object hoặc trống | Lời phản hồi đang hiện
lessons.{bài}.tv.{câu}.br | object hoặc trống | Đoạn giảng riêng đang rẽ sang
lessons.{bài}.tv.{câu}.ret | object hoặc trống | Chỗ quay về sau khi xem lại: id đoạn, t giây
lessons.{bài}.tv.{câu}.jmp | đúng/sai | Học viên đã tua
lessons.{bài}.tv.{câu}.nv | đúng/sai | Đang học không cần video, khi video lỗi
lessons.{bài}.back | [phần, câu] | Chỗ đang đứng trước khi ôn câu sai
lessons.{bài}.redoQ | [phần, câu][] hoặc trống | Ôn câu sai: các câu còn lại
lessons.{bài}.redoN | số | Ôn câu sai: tổng số trang
lessons.{bài}.redoAt | số | Ôn câu sai: đang ở trang mấy
lessons.{bài}.redoT | số | Ôn câu sai: tổng số câu
lessons.{bài}.redoI | số | Ôn câu sai: câu thứ mấy
lessons.{bài}.picks, typed, spoken, checks, idx | object, số | Ô của bản app cũ, còn giữ nhưng không dùng
lastLesson | chữ hoặc trống | Bài mở gần nhất
openSes | {mã bài: đúng/sai} | Bài học viên tự mở trước
unlockAll | đúng/sai | Đã mở toàn bộ bài
lsRank | {danh hiệu: bài:phần} | Danh hiệu cuối phần đã nhận
sesR | {mã bài: chữ} | Dấu cấu trúc bài từ OLMS lúc học
spk | {câu: chữ} | Bài soạn trước khi nói`],
    ['Luyện tập, Thi thử, câu sai', `
tests | object[] | Lịch sử làm đề
tests[].id | chữ | Mã đề
tests[].title | chữ | Tên đề
tests[].skill | chữ | Kỹ năng. mock là Thi thử
tests[].score10 | số | Điểm quy về thang 10
tests[].r | số | Số câu đúng
tests[].n | số | Tổng số câu
tests[].words | số | Số từ đã viết
tests[].phan | số | 1 là làm chưa tới nửa đề, không tính vào trung bình
tests[].trang | số | 1 là nộp trắng, không có điểm
tests[].date | chữ, giờ ISO | Lúc nộp
tests[].att | chữ, giờ ISO | Của lượt Thi thử nào
tests[].flags | object hoặc trống | Dấu bất thường lúc làm: lùi giờ, rời trang
last | {mã đề: object} | Bài làm gần nhất của từng đề
last.{đề}.at | số, ms | Lúc nộp
last.{đề}.n | số | Số câu
last.{đề}.pm | số | 1 là làm không bấm giờ
last.{đề}.left | số | Giây còn lại
last.{đề}.picks | {câu: số} | Đáp án đã chọn
last.{đề}.text | chữ | Bài viết
last.{đề}.checks | {ý: đúng/sai} | Các ý tự đánh dấu
last.{đề}.clk | object | Đồng hồ làm bài
&dongho last.{đề}.clk.
last.{đề}.tmr | object | Thời gian ở từng câu
&bamgio last.{đề}.tmr.
mix | {mã đề: object} | Đề Tổng hợp đang làm
mix.{đề}.fin | số | 1 là đã ghi kết quả cả đề
mix.{đề}.p | {phần: object} | Từng phần của đề
mix.{đề}.p.{phần}.picks | {câu: số hoặc object} | Đáp án đã chọn
mix.{đề}.p.{phần}.chk | {câu: 1} | Câu đã chấm
mix.{đề}.p.{phần}.text | chữ | Bài viết
mix.{đề}.p.{phần}.checks | {ý: đúng/sai} | Các ý tự đánh dấu
mix.{đề}.p.{phần}.fl | {câu: 1} | Câu gắn cờ xem lại
mix.{đề}.p.{phần}.stage | số | Câu Nói thứ mấy
mix.{đề}.p.{phần}.done | đúng/sai | Xong phần
mix.{đề}.p.{phần}.said | đúng/sai | Đã nói
pwrong | {câu: object} | Câu sai ở Luyện tập
&saicau pwrong.{câu}.
mwrong | {câu: object} | Câu sai ở Thi thử, cùng bộ trường với pwrong
mwrong.{câu}.ans | chữ | Đáp án của câu điền
mwrong.{câu}.letters | đúng/sai | Phương án đánh chữ cái
mwrong.{câu}.pic | chữ, link | Ảnh của câu
mwrong.{câu}.ctx.si, pi, set | số | Phần, bài, bộ câu trong đề
qstat | {dạng câu: object} | Đúng sai theo dạng câu
qstat.{dạng}.r | số | Số câu đúng. Đúng một phần thì cộng số lẻ
qstat.{dạng}.n | số | Tổng số câu
qlog | {dạng câu: số[]} | 40 câu gần nhất của mỗi dạng: 1 đúng, 0 sai, số lẻ là đúng một phần
qseen | {đề:câu: 0 hoặc 1} | Câu Luyện tập đã làm, 1 là lần gần nhất đúng
daily | {ngày: object} | Luyện nhanh mỗi ngày
daily.{ngày}.r | số | Số câu đúng
daily.{ngày}.n | số | Tổng số câu
mhw | {lượt gặp: object} | Bài luyện Mentor giao
mhw.{lượt}.t | chữ | Dạng câu
mhw.{lượt}.n | số | Số câu
mhw.{lượt}.due | chữ, ngày | Hạn làm
mhw.{lượt}.msg | chữ | Lời dặn
mhw.{lượt}.b | số hoặc trống | % đúng dạng đó trước khi giao
mhw.{lượt}.by | chữ | Mentor giao
mhw.{lượt}.at | số, ms | Lúc giao
mhw.{lượt}.res | object | Kết quả: r đúng, n tổng, at lúc làm`],
    ['Chuỗi ngày, nhịp làm bài, danh hiệu', `
activity | {ngày: số} | Mỗi ngày làm bao nhiêu hoạt động
streakShield | số | Số lượt giữ chuỗi còn lại
shieldDays | {ngày: 1} | Ngày đã dùng lượt giữ chuỗi
shieldAt | chữ, ngày | Lần gần nhất được thưởng lượt giữ chuỗi
pace | object | Đo nhịp làm bài
pace.s | object[] | Mỗi câu đã đo một mục
pace.s[].k | chữ | Mã hoạt động
pace.s[].kd | chữ | Dạng câu
pace.s[].sk | chữ | Phần, kỹ năng
pace.s[].t | số | Giây tới lúc trả lời
pace.s[].e | số | Giây dự kiến
pace.s[].d | số | Tổng số giây ở câu đó, kể cả đọc giải thích
pace.s[].x | số | 1 là có lúc bỏ máy quá lâu, không tính vào thống kê
pace.s[].dx | số | 1 là số đo không tin được
pace.s[].rd | số | 1 là làm lại
pace.s[].rl | số | 1 là tải lại trang giữa chừng
pace.s[].ok | đúng/sai hoặc trống | Đúng hay sai
pace.s[].at | số, ms | Lúc làm
pace.nudge | {lời nhắc: số, ms} | Lần nhắc gần nhất về nhịp làm bài
titles | object | Danh hiệu sưu tầm
titles.got | {danh hiệu: giờ ISO} | Đã nhận lúc nào
titles.wear | chữ | Danh hiệu đang đeo
hs | {mẹo: 1} | Mẹo của bé đã xem`],
    ['Module khác', `
modules | {module: ms hoặc 1} | Module đã mua, lúc mua
giftMods | số | Số module tặng chưa chọn
vocab | {từ: 1} | Từ đã thuộc
notebook | {từ: 1 hoặc chủ đề} | Từ đã lưu vào sổ
pvocab | {từ: [nghĩa, tên đề]} | Từ lưu từ bài đọc
picBest | {bài: số} | Nhìn tranh gõ từ: điểm cao nhất
shadowBest | {bài: số} | Shadowing: điểm cao nhất
phraseBest | {nhóm: số} | Câu mẫu Writing: điểm cao nhất
copyBest | {bài: object} | Luyện gõ, nghe chép: kết quả tốt nhất
copyBest.{bài}.acc | số | Độ chính xác %
copyBest.{bài}.secs | số | Số giây
copyHist | {bài: object[]} | 30 lượt gần nhất
copyHist.{bài}[].acc | số | Độ chính xác %
copyHist.{bài}[].secs | số | Số giây
copyHist.{bài}[].hints | số | Số lần xem gợi ý
copyHist.{bài}[].at | số, ms | Lúc làm
chepDo | {bài: object} | Nghe chép: bài đang làm dở (10 bài gần nhất)
chepDo.{bài}.i | số | Đang ở câu thứ mấy
chepDo.{bài}.g | số | Số giây đã làm
chepDo.{bài}.at | số, ms | Lần làm gần nhất
chepDo.{bài}.a | mảng | Mỗi câu: chữ đã gõ, từ đã mở gợi ý, đã kiểm tra chưa, điểm lần kiểm tra đầu`],
    ['Khóa đã mua, đơn, Mentor', `
account | object | Khóa đã mua
account.items | object[] | Mỗi khóa một mục
account.items[].name | chữ | Tên
account.items[].cid | chữ | Mã khóa
account.items[].kind | chữ | Loại, vd Khóa học
account.items[].at | số, ms | Tính từ ngày nào
account.items[].months | số | Số tháng
account.items[].ext | số | Số tháng gia hạn thêm
account.items[].extD | số | Số ngày cộng thêm
account.items[].bundle | chữ | Mua theo gói kỳ thi nào
account.items[].price | số, đồng | Giá
account.items[].paid | số, đồng | Đã trả
account.items[].afi | chữ | Mã tài trợ
account.items[].b0 | [ngày tính, số tháng] | Hạn gốc của khóa mẫu, để trả lại khi tắt chế độ mẫu
account.items[].demo | số | Khác 0 là dữ liệu mẫu
account.v2, v3 | số | Đã chuyển sang cách lưu mới
ownedCourses | chữ[] | Mã các khóa đang có
orders | object[] | Đơn đã xong
orders[].id | chữ | Mã đơn trên máy
orders[].oid | chữ | Mã đơn trên máy chủ
orders[].at | số, ms | Lúc mua
orders[].status | chữ | Trạng thái, paid
orders[].lines | object[] | Các dòng trong đơn
orders[].lines[].endAt | số, ms | Học tới ngày nào
orders[].lines[].waitTx | chữ | Lời báo khóa đang mở dần
&dongdon orders[].lines[].
orders[].sub | số, đồng | Tạm tính
orders[].modOff | số, đồng | Giảm khi mua nhiều module
orders[].modOffLabel | chữ | Tên khoản giảm đó
orders[].promo | chữ | Mã giảm giá
orders[].promoOff | số, đồng | Giảm nhờ mã
orders[].total | số, đồng | Tổng tiền
orders[].pay | chữ | Cách trả: bank, momo, free
orders[].ref | chữ | Nội dung chuyển khoản
orders[].buyer | object | Người mua
&mua orders[].buyer.
orders[].demo | đúng/sai | Đơn mẫu
buyer | object | Thông tin người mua đã điền lần trước
&mua buyer.
cart | object[] | Giỏ hàng: cid khóa, plan gói
coDraft | object | Đơn đang chọn dở
coDraft.items | object[] | Các món
coDraft.items[].cid | chữ | Mã khóa
coDraft.items[].plan | chữ | Gói
coDraft.route | chữ | Đang ở trang thanh toán nào
coDraft.mentor | chữ | Gói Mentor kèm
coDraft.qty | số | Số lượng
coDraft.grade | đúng/sai | Kèm gói chấm đề
coDraft.mods | chữ[] | Module kèm
coDraft.at | số, ms | Lúc lưu
mentor | object | Buổi Mentor
mentor.buys | object[] | Các lần mua theo ngày
mentor.buys[].name | chữ | Tên gói
mentor.buys[].n | số | Số ngày
mentor.buys[].at | số, ms | Lúc mua
mentor.buys[].price | số, đồng | Giá
mentor.buys[].cap | chữ | Mã lượt trung tâm cấp
mentor.buys[].gift | số | 1 là ngày Mentor tặng kèm gói
mentor.buys[].demo | số | 1 là dữ liệu mẫu
mentor.used | số | Số ngày đã dùng
mentor.usedDemo | số | Trong đó bao nhiêu là dữ liệu mẫu
mentor.day | chữ, ngày | Ngày gần nhất đã trừ
mentor.unl | object hoặc trống | Gói không giới hạn theo tuần, tháng
mentor.unl.name | chữ | Tên gói
mentor.unl.at | số, ms | Tính từ ngày nào
mentor.unl.months | số | Số tháng
mentor.unl.days | số | Số ngày
mentor.unl.price | số, đồng | Giá
mentor.unl.tuan | số, đồng | Phần giá của gói tuần, dữ liệu mẫu
mentor.unl.demo | số | 1 là dữ liệu mẫu
mentor.unlSeeded | số | Đã nạp gói mẫu
mentor.v2 | số | Đã chuyển sang cách lưu mới
mentor.pend | số | Số tháng Mentor mua kèm gói, chưa bấm Bắt đầu
mentorFree | số | Số câu hỏi thử đã dùng
gradePacks | số | Số bài chấm đề còn lại
caps | {lượt cấp: ms} | Lượt trung tâm cấp đã nhận
upsellSeen | {ưu đãi: ms} | Lần đầu thấy ưu đãi, để đếm ngược`],
    ['Bài thầy giao, tài trợ', `
hw | object | Bản sao bài nộp lấy từ máy chủ
hw.at | số, ms | Lần lấy gần nhất
hw.l | {buổi:mã: object} | Cùng bộ trường với homework.data
hwD | {buổi:mã: object} | Bài đang gõ, chưa nộp
hwD.{bài}.text | chữ | Bài làm
hwD.{bài}.link | chữ | Link bài làm
hwD.{bài}.from | số, ms | Sửa từ bản nộp nào
hwD.{bài}.lost | số | 1 là ảnh chọn dở đã mất
hwSeen | {bài: ms} | Lúc chấm của điểm đã xem gần nhất
afi | {mã: object} | Mã tài trợ đã dùng
afi.{mã}.cids | chữ[] | Các khóa được mở
afi.{mã}.lt | chữ[] | Lộ trình được tài trợ
afi.{mã}.pct | số | Tài trợ bao nhiêu %
afi.{mã}.months | số | Số tháng
afi.{mã}.club | chữ | Câu lạc bộ
afi.{mã}.prog | chữ | Đợt tài trợ
afi.{mã}.until | số, ms | Hạn nhận
afi.{mã}.at | số, ms | Lúc nhận
afi.{mã}.how | {khóa: chữ} | new mở mới, ext gia hạn
afi.{mã}.done | chữ[] | Khóa đã mở xong
afi.{mã}.prev | {khóa: object} | Khóa trước khi nhận, để trả lại khi thu hồi
afi.{mã}.ext0 | số | Số tháng cộng lúc mở
afi.{mã}.openAt | số, ms | Mở từ ngày nào
afi.{mã}.amt | số, đồng | Phần học viên tự trả
afi.{mã}.paid | số | 1 là đã trả xong
afi.{mã}.ord | chữ | Mã đơn đi kèm
afi.{mã}.sent | số | 1 là đã báo về web
afi.{mã}.off | số, ms | Lúc bị thu hồi
afiAt | số, ms | Lần kiểm mã gần nhất
afiGo | object | Đang nhận dở: c mã, phone số điện thoại, cid lộ trình, ve vé nhận
afiPick | {mã: object} | Nhiều lộ trình để chọn: cids, until`],
    ['Dấu kỹ thuật', `
mig2 | số | Đã chuyển sang cách lưu mới
contentRev | số | Phiên bản dữ liệu bài đã biết
clearedAt | số, ms | Lúc học viên bấm xóa tiến độ
demo | chữ | Dấu bản dữ liệu mẫu
demo0 | [lượt làm bài, bài test, đơn, ms] | Số liệu lúc nạp mẫu, để biết đã dùng thật`]
  ] },
  'Trạng thái một câu': { ten: 'Trạng thái một câu đang làm', o: 'lessons.{bài}.dr, kq, wrong', mo: 'Dùng chung cho mọi dạng câu mới.', cay: `
&cau
sub | object[] | Bài nhiều câu nhỏ: trạng thái từng câu nhỏ, cùng bộ trường này` },
  'itts-goal': { ten: 'Form Tư vấn đạt mục tiêu', o: 'learning_records.state', cay: `
exam | chữ | Kỳ thi
goal | chữ | Mức cần đạt
nowMode | chữ | self tự chọn trình độ, test làm bài kiểm tra
now | chữ | Trình độ hiện tại
tested | chữ | Kết quả bài kiểm tra
whenMode | chữ | range còn mấy tuần, date chọn ngày, none chưa có lịch
when | số | Số tuần tới ngày thi
whenAt | chữ, ngày | Ngày trả lời câu đó
date | chữ, ngày | Ngày thi
hpd | số | Số giờ học mỗi ngày
pace | chữ | Tốc độ: mid, fast, rush
paceFor | chữ | Tốc độ chọn cho mục tiêu nào
pAsk | chữ | Tốc độ đang hỏi đầu vào
focus | chữ | app tự học, addon có Mentor kèm
picks | chữ[] hoặc trống | Gói thêm đã chọn
plan | chữ hoặc trống | Gói tháng đã chọn
mmode | chữ | Mentor theo ngày, tuần, tháng
tk | {câu: 1} | Câu học viên tự trả lời
gf | {câu: 0 hoặc 1} | Câu đã trả lời ở màn từng bước, 0 là phải hỏi lại
mq | {gói: số} | Số ngày, tuần, tháng Mentor đang kéo
gw | chữ | Mức học viên muốn
gOut | chữ | Mức app đổi theo khóa đang có
pl | chữ | Dấu lộ trình đã nhận
nhap | số | 1 là đang chọn dở
nhapK | chữ | Dở từ câu hỏi nào
tOpen | đúng/sai | Đang mở bài kiểm tra
undo | object hoặc trống | Lựa chọn trước khi bấm Theo gợi ý tối ưu` },
  'itts-mock-{đề}': { ten: 'Bài Thi thử', o: 'learning_records.state', cay: `
ans | object[] | Đáp án từng phần của đề nhiều phần. Câu Nói và câu dạng mới thì xem Trạng thái một câu
wb | chữ[] | Các câu viết lại ở phần Viết câu, đề nhiều phần
wt | chữ[] | Bài viết của từng part, đề nhiều phần
texts | chữ[] | Bài viết Task 1, Task 2
fl | {câu: 1} | Câu gắn cờ
sec | số | Đang ở phần mấy. -1 chưa bắt đầu, bằng tổng số phần là đã nộp
left | số[] | Giây còn lại của từng phần
pL | {câu: số} | Đáp án Nghe
pR | {câu: số} | Đáp án Đọc
played | {đoạn: số} | Đoạn nghe đã phát. Đề nhiều phần: số lần đã nghe
noi | {câu: 1} | Câu Nói đã thu, đề VSTEP
cut | {đoạn: số} | Rời trang giữa lúc nghe thì đã nghe tới giây mấy
tab | số | Đang ở thẻ nào
st | số | Câu Nói thứ mấy
self | {W: số, S: số} | Điểm Viết, Nói tự chấm
at | chữ, giờ ISO, hoặc trống | Lúc nộp
rev | chữ hoặc số | Đang xem lại phần nào: L, R, W, S ở đề VSTEP, số thứ tự ở đề nhiều phần
clk | object[] | Đồng hồ từng phần
&dongho clk[].
tm | object | Thời gian từng câu
tm.L | object | Phần Nghe
&bamgio tm.L.
tm.R | object | Phần Đọc, cùng bộ trường với tm.L
tm.tab | {phần: số[]} | Giây ở từng thẻ
tm.mk | số | Mốc đang tính dở` },
  'itts-ord-wait': { ten: 'Đơn chuyển khoản đang chờ', o: 'learning_records.state', mo: 'Là một danh sách, mỗi đơn một phần tử.', cay: `
[].oid | chữ | Mã đơn, khớp orders.id
[].tok | chữ | Mã riêng của đơn, để hỏi máy chủ
[].at | số, ms | Lúc đặt
[].tot | số, đồng | Tổng tiền
[].cids | chữ[] | Các khóa sẽ mở. Để trống nếu đã có sẵn một khóa trong đơn
[].what | chữ | Mua gì
[].said | số, ms | Lúc báo đã chuyển
[].got | số, đồng | Trung tâm đã nhận được
[].gotAt | số, ms | Lúc biết
[].why | chữ | Lý do hủy
[].back | số, đồng | Đã hoàn lại
[].off | số, ms | Lúc đơn bị hủy
[].hid | số | 1 là học viên đã đóng thẻ đơn hủy
[].snap | object | Trang thanh toán lúc đặt, để mở lại đúng như cũ
[].snap.items | object[] | Các món: cid khóa, plan gói
[].snap.mentor | chữ | Gói Mentor kèm
[].snap.qty | số | Số lượng
[].snap.mmode | chữ | Cách mua Mentor đang xem
[].snap.mqn | {cách: số} | Số lượng Mentor đã kéo ở từng cách
[].snap.fromCart | đúng/sai | Vào từ giỏ hàng
[].snap.gon | số | 1 là chỉ mua Mentor hoặc gói chấm, thu gọn phần khóa
[].snap.grade | đúng/sai | Kèm gói chấm đề
[].snap.mods | chữ[] | Module kèm
[].snap.promo | chữ | Mã giảm giá
[].snap.pay | chữ | Cách trả
[].snap.step | số | Bước thanh toán
[].snap.route | chữ | Địa chỉ trang
[].snap.who | chữ | Tài khoản lúc đặt
[].snap.buyer | object | Người mua
&mua [].snap.buyer.
[].snap.editBuyer | đúng/sai | Đang sửa thông tin
[].snap.oid | chữ | Mã đơn
[].snap.tok | chữ | Mã riêng của đơn
[].snap.lockAt | số, ms | Lúc khóa giá
[].snap.oAt | số, ms | Lúc tạo đơn
[].snap.said | số, ms | Lúc báo đã chuyển
[].snap.fx | object | Giá đã khóa
[].snap.fx.sub | số, đồng | Tạm tính
[].snap.fx.modOff | số, đồng | Giảm khi mua nhiều module
[].snap.fx.modOffLabel | chữ | Tên khoản giảm đó
[].snap.fx.promo | object hoặc trống | Mã giảm giá
[].snap.fx.promoOff | số, đồng | Giảm nhờ mã
[].snap.fx.total | số, đồng | Tổng tiền
[].snap.fx.lockAt | số, ms | Lúc khóa giá
[].snap.fx.lines | object[] | Các dòng
&dongdon [].snap.fx.lines[].
[].snap.fx.lines[].camp | object hoặc trống | Chiến dịch ưu đãi
[].snap.fx.lines[].full | số, đồng | Giá trước ưu đãi
[].snap.fx.lines[].afi | chữ | Mã tài trợ
[].snap.fx.lines[].early | đúng/sai | Giá Early bird
[].snap.fx.lines[].start | số, ms | Tính từ ngày nào
[].snap.fx.lines[].end | chữ, giờ ISO | Học tới ngày nào
[].snap.fx.lines[].exD | số | Số ngày cộng thêm
[].snap.fx.lines[].upgrade | đúng/sai | Nâng cấp từ khóa lẻ đang có
[].snap.fx.lines[].ext | số | Số tháng cộng thêm để không ngắn hơn hạn đang có
[].snap.fx.lines[].extD | số | Số ngày lẻ cộng thêm
[].snap.fx.lines[].known | đúng/sai | Đã biết ngày khóa mở đủ bài
[].snap.fx.lines[].tam | đúng/sai | Giá tạm
[].snap.fx.lines[].days | số | Số ngày Mentor
[].snap.fx.lines[].gift | đúng/sai | Module tặng, giá 0 đồng
[].snap.fx.lines[].wait | đúng/sai | Khóa đang mở dần` },
  'itts-tour-state': { ten: 'Hướng dẫn đã xem', o: 'learning_records.state', cay: `
pages | {trang: object} | Từng trang
pages.{trang}.done | số | 1 là đã xem xong hoặc đã đóng
pages.{trang}.ids | chữ[] | Các bước đã xem
pages.{trang}.all | chữ[] | Mọi bước của trang lúc xem, để biết bước nào thêm sau
pages.{trang}.tries | số | Số lần tự chạy mà bị cắt ngang, đủ 2 lần thì thôi
quiet | số | 1 là học viên đóng hướng dẫn Trang chủ khi chưa xem tới nửa` }
});

/* ================= Dữ liệu máy chủ ================= */
Object.assign(JSON_, {
  'exam_registrations.data': { ten: 'Hồ sơ đăng ký thi', cay: `
id | chữ | Mã hồ sơ
at | số, ms | Lúc gửi
upd | số, ms | Lúc cập nhật gần nhất
status | chữ | Giống cột status
exam | chữ | Kỳ thi
test | chữ | Bài thi
level | chữ | Bậc cần đạt
month | chữ | Tháng muốn thi, vd 2027-03
weeks | số[] | Tuần muốn thi trong tháng
city | chữ | Muốn thi ở đâu
need | chữ | Cần chứng chỉ trước ngày nào
note | chữ | Học viên dặn thêm
agree | số, ms | Lúc đồng ý cho dùng thông tin
info | object | Thông tin thí sinh
info.fullName | chữ | Họ tên
info.dob | chữ, ngày | Ngày sinh
info.gender | chữ | Giới tính
info.birthPlace | chữ | Nơi sinh
info.ethnic | chữ | Dân tộc
info.nationality | chữ | Quốc tịch
info.idType | chữ | Loại giấy tờ
info.idNo | chữ | Luôn trống ở đây. Số thật đã mã hóa, nằm ở cột id_number_encrypted
info.idIssue | chữ, ngày | Ngày cấp
info.idPlace | chữ | Nơi cấp
info.idExpiry | chữ, ngày | Ngày hết hạn
info.phone | chữ | Số điện thoại
info.email | chữ | Email
info.address | chữ | Địa chỉ
info.org | chữ | Trường, nơi làm việc
info.studentId | chữ | Mã số sinh viên
info.purpose | chữ | Thi để làm gì
info.specialNote | chữ | Cần hỗ trợ gì khi thi
place | chữ | Trung tâm chọn: nơi thi
date | chữ, ngày | Trung tâm chọn: ngày thi
time | chữ | Trung tâm chọn: giờ thi
fee | chữ | Lệ phí
sbd | chữ | Số báo danh
score | chữ | Điểm
msg | chữ | Lời nhắn cho học viên
ok | số, ms | Lúc học viên đồng ý lịch
by | chữ | Người xử lý
hist | object[] | Các lần đổi trạng thái
hist[].s | chữ | Trạng thái
hist[].at | số, ms | Lúc đổi
hist[].note | chữ | Ghi chú
an | số | 1 là học viên đã xóa, chỉ giữ hist để đếm gửi dồn, tự dọn sau 6 giờ
xem | object[] | Ai đã xem số giấy tờ đầy đủ
xem[].at | số, ms | Lúc xem
xem[].by | chữ | Người xem
demo | số | 1 là tài khoản mẫu` },
  'homework.data': { ten: 'Tài liệu đã nhận, bài đã nộp', cay: `
id | chữ | Mã dòng
k | chữ | d tài liệu, t bài nộp
owner | chữ | Học viên nào
name | chữ | Tên học viên
cid | chữ | Mã khóa
sid | chữ | Mã bài học
bt | chữ | Tên bài học
tid | chữ | Mã tài liệu, bài giao
tt | chữ | Tên tài liệu, bài giao
at | số, ms | Lần nộp gần nhất. Với tài liệu là lúc nhận
de | chữ | Đề bài lúc nộp
text | chữ | Bài làm
link | chữ, link | Link bài làm
img | số | Số ảnh
n | số | Nộp lần thứ mấy
luot[] | số, ms | Giờ các lần nộp trong 6 giờ, để chặn gửi dồn
sc | số hoặc trống | Điểm. Trống khi yêu cầu nộp lại mà chưa cho điểm
max | số | Điểm tối đa
note | chữ | Lời nhận xét
by | chữ | Người chấm
gat | số, ms | Lúc chấm
again | số | 1 là yêu cầu nộp lại
old | object[] | Các lần chấm trước
old[].sc | số | Điểm
old[].max | số | Điểm tối đa
old[].note | chữ | Lời nhận xét
old[].by | chữ | Người chấm
old[].gat | số, ms | Lúc chấm
old[].text | chữ | Bài làm lần đó
old[].link | chữ, link | Link lần đó
demo | số | 1 là tài khoản mẫu` },
  'mentor_sessions.data': { ten: 'Một lượt gặp Mentor', cay: `
id | chữ | Mã lượt
rid | chữ | Mã lần bấm, để gửi lại không tạo hai lượt
day | chữ, ngày | Ngày
owner | chữ | Học viên nào
cAt | số, ms | Lúc đồng ý quy định phòng Mentor
cv | số | Đồng ý bản quy định nào
name | chữ | Tên học viên
skill | chữ | Kỹ năng cần hỏi
text | chữ | Câu hỏi
files | object[] | File đính kèm
ctx | object hoặc trống | Hỏi từ câu nào trong bài học
prof | object hoặc trống | Tóm tắt quá trình học cho Mentor xem
want | chữ | Phòng muốn vào. Trống là phòng nào cũng được
kind | chữ | live là gọi video
status | chữ | Giống cột status
at | số, ms | Lúc xếp hàng
room | chữ | Phòng
calls | số | Đã gọi mấy lần
callAt | số, ms | Lần gọi gần nhất
ackAt | số, ms | Lúc học viên thấy lời gọi
moved | đúng/sai | Đã đổi phòng, chỉ được một lần
missed | số | 1 là đã gọi mà chưa gặp được, để trung tâm cộng bù
back | số | 1 là được giữ chỗ đầu hàng
backs | số | Mấy lần bị trả về hàng chờ
inAt | số, ms | Lúc vào phòng
used | số, ms | Đã dùng bao lâu của lượt
tick | số, ms | Nhịp đồng hồ gần nhất
run | đúng/sai | Đồng hồ đang chạy
pz | chữ | Đồng hồ dừng vì ai vắng: m Mentor, s học viên
sSeen | số, ms | Trang học viên báo có mặt
sWin | số, ms | Bao lâu không báo thì tính là vắng
zSeen | số, ms | Lần cuối Mentor thấy học viên trong Zoom
zMiss | số | Mấy lần liền không thấy trong Zoom
sGone | số, ms | Học viên vắng từ lúc nào
zc | chữ | Mã 4 số trong tên Zoom, để nhận đúng người
usedSession | đúng/sai | Đã trừ ngày Mentor cho lượt này
mt | chữ | Mã Mentor
mtn | chữ | Tên Mentor
endAt | số, ms | Lúc kết thúc
endWhy | chữ | Vì sao kết thúc: self, mentor, closed, time, gone, nocall
lost | số | 1 là lượt gặp sự cố
note | chữ | Ghi chú của Mentor, học viên không thấy
tip | chữ | Lời dặn học viên
rate | số | Mentor đánh giá mức hiểu, 1 đến 5
tags | chữ[] | Nhãn Mentor gắn
docs | object[] | Tài liệu Mentor gửi
docs[].t | chữ | Tên
docs[].u | chữ, link | Link
hw | object | Bài luyện Mentor giao
hw.t | chữ | Dạng câu
hw.n | số | Số câu
hw.due | chữ, ngày | Hạn làm
hw.msg | chữ | Lời dặn
hw.b | object hoặc trống | Bài cụ thể được giao
hw.at | số, ms | Lúc giao
noteBy | chữ | Ai ghi chú
noteAt | số, ms | Lúc ghi chú
myNote | chữ | Ghi chú riêng của học viên, Mentor không thấy
myNoteAt | số, ms | Lúc học viên ghi
entry | chữ | Lần cộng bù: bù cho mã lượt nào, trống là cộng tay
n | số | Lần cộng bù: số buổi cộng
why | chữ | Lần cộng bù: lý do
by | chữ | Lần cộng bù: người cộng` },
  'mentor_questions.data': { ten: 'Một câu hỏi nhắn', cay: `
id | chữ | Mã câu hỏi
rid | chữ | Mã lần bấm, để gửi lại không tạo hai câu
owner | chữ | Học viên nào
cAt | số, ms | Lúc đồng ý quy định
cv | số | Đồng ý bản quy định nào
name | chữ | Tên học viên
skill | chữ | Kỹ năng
text | chữ | Câu hỏi
files | object[] | File đính kèm
ctx | object hoặc trống | Hỏi từ câu nào trong bài học
trial | đúng/sai | Dùng câu hỏi thử miễn phí
at | số, ms | Lúc gửi
from | chữ | text nhắn thẳng, queue chuyển từ lượt chưa gặp được
status | chữ | Giống cột status
editedAt | số, ms | Lúc sửa câu hỏi
offAt | số, ms | Lúc rút lại
adds | object[] | Ý viết thêm trước khi có trả lời
adds[].text | chữ | Nội dung
adds[].files | object[] | File
adds[].at | số, ms | Lúc viết
arid | chữ | Mã lần Mentor bấm trả lời
answer | chữ | Câu trả lời
ansBy | chữ | Ai trả lời
ansTid | chữ | Mã Mentor trả lời
ansAt | số, ms | Lúc trả lời
seen | đúng/sai | Học viên đã xem
more | object[] | Các lượt hỏi thêm
more[].text | chữ | Hỏi thêm gì
more[].files | object[] | File
more[].at | số, ms | Lúc hỏi
more[].trial | đúng/sai | Dùng câu hỏi thử
more[].answer, ansBy, ansTid, ansAt | như trên | Câu trả lời cho lượt hỏi thêm` },
  'mentor_issues.data': { ten: 'Một sự cố', cay: `
id | chữ | Mã sự cố
at | số, ms | Lúc báo
by | chữ | Ai báo
tid | chữ | Mã Mentor
room | chữ | Phòng
kind | chữ | Loại sự cố
text | chữ | Nội dung
st | chữ | new mới, done đã xử lý
doneBy | chữ | Ai xử lý
doneAt | số, ms | Lúc xử lý xong` },
  'sponsor_records.data': { ten: 'Một hồ sơ, mỗi loại dùng một phần các trường', cay: `
id | chữ | Mã riêng, giống cột code
at, from, to | số, ms hoặc chữ | Lúc tạo; lúc bắt đầu, kết thúc (0 hoặc trống là không hẹn)
name | chữ | Tên
on | đúng/sai | Đang mở
t | chữ | Câu lạc bộ: thuộc đơn vị nào
l, c | chữ | Phân công: trưởng nhóm nào, câu lạc bộ nào
phone | chữ | Trưởng nhóm: số điện thoại
h | chữ | Trưởng nhóm: bản băm của mã đăng nhập
tok | chữ | Chỉ có ở trưởng nhóm của trường demo: mã đăng nhập công khai
tokAt | số, ms | Lúc tạo mã đăng nhập
caps | {} | Số suất được lấy, theo mã đợt
vn, vdue | số hoặc chữ | Cũ, không dùng nữa
demo | chữ | Thuộc trường demo nào
ts | chữ[] | Đợt: chỉ dành cho các đơn vị này, trống là mọi nơi
pct | số | Đợt: giảm bao nhiêu phần trăm
cids | chữ[] | Đợt: được mở khóa nào
pick | chữ | Đợt: one người nhận chọn một, all mở hết
months | số | Đợt: học bao nhiêu tháng
codeDays | số | Đợt: mã dùng được trong bao nhiêu ngày
devs | số | Đợt: học trên mấy máy
cap | số | Đợt: tổng số suất, 0 là không chặn
note | chữ | Ghi chú
add | {}[] | Đợt: add-on tặng kèm` },
  'sponsor_codes.data': { ten: 'Một mã voucher', cay: `
id | chữ | Mã riêng trong app
c | chữ | 8 ký tự của mã, giống cột code
l, o | chữ | Ai lấy mã; ai đang giữ nếu đã bàn giao
cl, p | chữ | Câu lạc bộ, đợt
n, ph, nt | chữ | Người nhận: tên, số điện thoại; ghi chú của trưởng nhóm
rid | chữ | Mã lượt lấy, để bấm hai lần không ra hai mã
at, sent, held, actAt, offAt, paidAt | số, ms | Lúc lấy, gửi, giữ chỗ, kích hoạt, thu hồi, nhận đủ tiền
offBy | chữ | Ai thu hồi
snap | {} | Gói của mã lúc lấy: mức giảm, khóa, số tháng, số máy, hạn, add-on
pick, want | chữ[] hoặc chữ | Khóa đã mở; khóa định chọn
devs | chữ[] | Máy đang học, là mã đã băm
pk, pf | chữ hoặc số | Dấu mật khẩu của tài khoản; số lần sai
sai | số[] | Lúc các lần gõ sai số điện thoại, trong một giờ
acc | số | 1 là đã tạo tài khoản
demo | số | 1 là mã của trường demo
mau | chữ | Dấu bản mẫu của mã demo` },
  'policy_requests.data': { ten: 'Nội dung xin đổi', cay: `
cu | object | Giảm giá: nội dung đang chạy lúc soạn, theo từng khóa CAMPS, EARLY, PROMOS
moi | object | Giảm giá: nội dung xin đổi thành, cùng các khóa với cu
act | chữ | Tài trợ: lệnh sẽ chạy khi duyệt, vd prog, progdel, exams, goi, tran
id | chữ | Tài trợ: mã của đợt hay của voucher
v | object | Tài trợ: tham số của lệnh, đúng như trang Tài trợ gửi
all | chữ | Tài trợ: 1 là đổi cả mã chưa ai nhận
goc | chữ | Tài trợ: dấu của đợt lúc soạn, để biết đợt đã bị sửa trước khi duyệt` },
  'sponsor_logs.data': { ten: 'Một dòng nhật ký', cay: `
luc | số, ms | Lúc làm
ai | chữ | Ai làm
viec | chữ | Việc gì
dot, clb, nhom, ma | chữ | Đợt, câu lạc bộ, trưởng nhóm, mã liên quan
ct | {} hoặc trống | Chi tiết
truoc | {}[] | Lần đổi hàng loạt: bản trước khi đổi` },
  'content_reports.data': { ten: 'Một phản ánh', cay: `
id | chữ | Mã phản ánh
at | số, ms | Lúc gửi
where | chữ | Ở bài nào
key | chữ hoặc trống | Loại nội dung, vd MOCKS
path | (số hoặc chữ)[] hoặc trống | Đường tới đúng ô bị sai, để admin mở ngay
link | chữ | Địa chỉ trang trong app
ed | chữ hoặc trống | Địa chỉ mở trong trình soạn bài
reason | chữ | Lý do chọn sẵn
q | chữ | Số thứ tự câu bị báo
text | chữ | Học viên viết gì
name | chữ | Tên
phone | chữ | Số điện thoại
status | chữ | Giống cột status
by | chữ | Ai xử lý
doneAt | số, ms | Lúc xử lý xong` },
  'mentors.shifts': { ten: 'Ca trực của một Mentor', cay: `
[].d | số | Thứ, 0 là Chủ nhật
[].from | chữ, giờ | Từ giờ
[].to | chữ, giờ | Tới giờ
[].room | chữ | Phòng` },
  'mentors.daily_sessions': { ten: 'Số lượt mỗi ngày', cay: `
{ngày} | số | Số lượt đã gặp trong ngày` },
  'mentor_rooms.current_shift': { ten: 'Ca đang mở của một phòng', cay: `
at | số, ms | Nhịp báo gần nhất
by | chữ | Tên Mentor
cid | chữ | Mã máy đang trực
tid | chữ | Mã Mentor
op | số | 1 là tài khoản dùng thử
zk | số, ms | Trang Mentor đang mở Zoom
zr | số, ms | Danh sách người trong Zoom tin được
pause | số, ms | Tạm nghỉ tới lúc nào` },
  'mentor_rooms.schedule': { ten: 'Giờ trực và luật hàng chờ', cay: `
on | đúng/sai | Cho gọi video hay không
slots | object[] | Khung giờ trực
slots[].name | chữ | Tên ca
slots[].on | đúng/sai | Ca đang dùng
slots[].from | chữ, giờ | Từ giờ
slots[].to | chữ, giờ | Tới giờ
days | số[] | Các thứ trực, 0 là Chủ nhật
rooms | object[] | Danh sách phòng
rooms[].id | chữ | Mã phòng
rooms[].name | chữ | Tên phòng
rooms[].on | đúng/sai | Phòng đang dùng
turnMins | số | Mỗi lượt mấy phút
lastMins | số | Ngừng nhận trước giờ đóng mấy phút
autoNext | đúng/sai | Phòng trống thì tự mời người kế tiếp
callSecs | số | Mỗi lần gọi chờ mấy giây
maxCalls | số | Gọi mấy lần không vào thì chuyển người kế tiếp
breakSecs | số | Tạm nghỉ giữa hai lượt mấy giây
maxQueue | số | Hàng chờ tối đa mấy người, 0 là không giới hạn` },
  'mentor_rooms.demo_login': { ten: 'Mã dùng thử Cổng Mentor', cay: `
tok | chữ | Mã, trống là tắt
id | chữ | Vào với tên Mentor nào` },
  'mentor_rooms.late_requests': { ten: 'Người xin vào lúc sắp hết ca', cay: `
[].owner | chữ | Học viên
[].day | chữ, ngày | Ngày
[].at | số, ms | Lúc xin
[].okAt | số, ms | Lúc được báo có chỗ, giữ 3 phút` },
  'mentor_rooms.closed_devices': { ten: 'Máy vừa kết thúc ca', cay: `
{máy} | số, ms | Lúc kết thúc` },
  'mentor_rooms.zoom_cache': { ten: 'Bản đệm hỏi Zoom', cay: `
mq_rooms | object | Tên các phòng
mq_ztok | object | Vé gọi Zoom, hết hạn sau khoảng một giờ
mq_nowr2_{phòng Zoom} | object | Đã tắt phòng chờ của phòng Zoom này chưa
{tên}.v | chữ | Giá trị
{tên}.e | số, ms | Hết hạn lúc nào` },
  'mentor_rooms.failed_logins': { ten: 'Đếm sai mật khẩu quản trị, mã Mentor', mo: 'Giữ 500 mạng, ưu tiên mạng đang bị chặn.', cay: `
{mạng}.k | chữ[] | Dấu của các mật khẩu khác nhau đã thử, đủ 20 thì mạng đó chờ 10 phút
{mạng}.e | số, ms | Hết hạn lúc nào` },
  'content_changes.data_before, data_after': { bang: 'content_changes', ten: 'Nội dung của một mục', mo: 'Cột data của content_drafts cũng theo mẫu này. Hình dạng tùy đầu mã ở cột item_key.', cay: `
khoa:{khóa} | object | Giống courses.data
bai:{khóa}:{bài} | object | Cả bài học: lessons.data, các phần và mọi câu ghép lại
de:{đề} | object | Cả đề Luyện tập, đủ câu hỏi
thi:{đề} | object | Cả đề Thi thử, đủ câu hỏi
tt:khoa, tt:bai:{khóa}, tt:de, tt:thi | chữ[] | Thứ tự các mục` }
});

/* ================= Nội dung admin: content_versions.data ================= */
/* Khóa → [nhóm, nghĩa, {trường: nghĩa}]. Kiểu và giá trị mặc định lấy thẳng từ mã nguồn */
export const ND = {
  EXAMS: ['Khóa, kỳ thi', 'Ba kỳ thi', { color: 'Màu', full: 'Tên đầy đủ', on: 'Đang hiện trên app', dot: 'Số lần đổi mặc định ẩn, hiện; bản lưu ghi số khác thì theo mặc định mới', scored: 'Điểm là số, không phải bậc' }],
  PATHS: ['Khóa, kỳ thi', 'Thứ tự các khóa trong lộ trình của từng kỳ thi'], COURSE_MAP: ['Khóa, kỳ thi', 'Thứ tự các kỳ thi', { examOrder: 'Thứ tự, cách nhau dấu phẩy' }], MAIN_COURSE: ['Khóa, kỳ thi', 'Mã khóa mặc định khi học viên chưa có khóa nào'], LEVEL_COLORS: ['Khóa, kỳ thi', 'Màu huy hiệu của từng bậc, mức điểm'],
  VSTEP_FORMAT: ['Khóa, kỳ thi', 'Cấu trúc bài thi VSTEP', { skill: 'Kỹ năng', time: 'Thời gian. Số phút đầu tiên cũng là giờ làm bài của đề thi thử', parts: 'Số phần, số câu', what: 'Gồm những gì' }], APTIS_FORMAT: ['Khóa, kỳ thi', 'Cấu trúc bài thi APTIS', { skill: 'Kỹ năng', time: 'Thời gian', parts: 'Số phần, số câu', what: 'Gồm những gì' }], TOEIC_FORMAT: ['Khóa, kỳ thi', 'Cấu trúc bài thi TOEIC', { skill: 'Kỹ năng', time: 'Thời gian', parts: 'Số phần, số câu', what: 'Gồm những gì' }],
  VSTEP_LEVELS: ['Khóa, kỳ thi', 'Quy điểm VSTEP ra bậc', { band: 'Khoảng điểm. Số nhỏ nhất là mốc xếp bậc cho thi thử, luyện tập', level: 'Bậc', note: 'Ghi chú' }],
  QTYPES: ['Khóa, kỳ thi', 'Các dạng câu để thống kê điểm mạnh, yếu', { name: 'Tên dạng', skill: 'Kỹ năng', tip: 'Cách làm' }],
  RULES: ['Quy tắc học', 'Các quy tắc, bật tắt, thời gian', { doLuong: 'Đo lường quảng cáo', pixelOn: 'Bật Meta Pixel', pixel: 'Mã Meta Pixel, web giới thiệu lấy theo', gtmOn: 'Bật Tag Manager', gtm: 'Mã Tag Manager, chỉ chạy ở app.thetutors.edu.vn', fbVerify: 'Thẻ xác minh tên miền của Facebook', ggVerify: 'Thẻ xác minh tên miền của Google', sdtOn: 'Hiện ô hỏi học viên có cho gửi số điện thoại đã băm cho Facebook không', deGiu: 'Đề Thi thử số mấy để dành riêng, không đưa câu sang Luyện tập', deMini: 'Đề Thi thử số mấy tách thành đề mini', deTam: 'Kỳ thi tạm khóa đề', seo: 'Tiêu đề, mô tả từng trang khi cho Google hiện app', unlockPct: '% câu đúng để gợi ý học phần sau', typeMin: 'Cần ít nhất mấy câu mới đánh giá một dạng', typeRecent: 'Chỉ tính mấy câu gần nhất của mỗi dạng', planMins: 'Các lựa chọn số phút học mỗi ngày', streakShields: 'Lượt giữ chuỗi tặng sẵn', offline: 'Mất mạng vẫn học tiếp phần đã tải', passageOpen: 'Mở sẵn bài đọc ở Luyện nhanh, Luyện dạng câu, bài Mentor giao, Sổ câu sai', ownExamsOnly: 'Luyện tập, Thi thử chỉ hiện kỳ thi đã mua', demoNames: 'Tên học viên mẫu', selling: 'Đang bán thật', googleOn: 'Cho Google hiện app', demoAll: 'Tài khoản admin, Dùng thử có đủ mọi khóa', demoAccount: 'Nạp dữ liệu mẫu cho tài khoản demo và admin. Tự tắt khi đang bán thật', trialSes: 'Số bài học thử khi chưa mua hoặc khóa đã hết hạn', termOpenEx: 'Kỳ thi có khóa đang mở dần', demoQ: 'Câu mẫu để gửi người khác xem', spkDraft: 'Cho soạn bài trước khi nói', spkWpm: 'Tốc độ nói, từ mỗi phút', docChon: 'Đọc đáp án khi bấm chọn', docPron: 'Đọc đáp án ở phần Phát âm', docVocab: 'Đọc đáp án ở phần Từ vựng', docGrammar: 'Đọc đáp án ở phần Ngữ pháp', docLuyen: 'Đọc đáp án ở phần luyện tập, ôn tập, bài về nhà', docMax: 'Đọc đáp án dài nhất mấy từ', docAm: 'Từ mẫu cho từng ký hiệu âm', docAmDuoi: 'Từ mẫu cho đuôi -ed, -s', ansSound: 'Tiếng báo đúng, sai', ansVol: 'Âm lượng tiếng báo', bdTot: 'Biểu đồ Tiến độ: từ bao nhiêu % thì tính là tốt', bdKha: 'Biểu đồ Tiến độ: từ bao nhiêu % thì tính là khá', bdNgang: 'Biểu đồ điểm theo tuần: đổi ít hơn bao nhiêu điểm thì coi là đi ngang', partial: 'Chấm từng phần câu nhiều ý', kemGiang: 'Câu viết, nói hiện kèm bài giảng bên cạnh', partialKeep: 'Câu nhiều ý: đúng từ bao nhiêu % thì bé không tính là sai liên tiếp', tvPass: '% câu đúng để đạt một video', setPass: 'Bài nhiều câu trên một trang: đúng từ bao nhiêu % thì được trọn điểm', tvOkSecs: 'Video: đúng thì chạy tiếp sau mấy giây', tvBrSecs: 'Video: mấy giây thì sang đoạn giảng riêng', tvNoSecs: 'Video: sai thì chờ mấy giây', tvCueSecs: 'Video: báo trước câu hỏi mấy giây', tvBeat: 'Video: dừng xong nghỉ mấy giây', tvBackSecs: 'Video: trả lời xong lùi mấy giây', tvLoop: 'Video: xem lại một đoạn tối đa mấy lần', guestPractice: 'Khách làm thử mấy đề Luyện tập', guestMocks: 'Khách làm thử mấy đề Thi thử', titleHint: 'Học tới bao nhiêu % thì nhắc danh hiệu', odds: 'Nhà tiên tri: cách tính tỷ lệ đậu', wScore: 'Trọng số điểm', wProgress: 'Trọng số tiến độ', wHabit: 'Trọng số đều đặn', wTime: 'Trọng số thời gian còn lại', minTests: 'Cần ít nhất mấy bài có điểm', recent: 'Tính mấy bài gần nhất', lv1: 'Mốc đổi lời 1', lv2: 'Mốc đổi lời 2', lv3: 'Mốc đổi lời 3' }],
  DISPLAY: ['Quy tắc học', 'Cỡ chữ, số dòng mỗi trang, thời gian thông báo', { mentorTour: 'Cổng Mentor có hiện hướng dẫn từng bước không (đang tạm tắt)', coMax: 'Thanh kéo cỡ chữ: kéo to nhất tới bao nhiêu phần trăm', phongTron: 'Cho người học chọn phông tròn', phongViet: 'Cho người học chọn phông Be Vietnam Pro', phongRo: 'Cho người học chọn phông rõ chữ', defBuddy: 'Bé và màu cho người chưa tự chọn bé: dau, cam, dao', tvMau: 'Ba màu ô đang chọn ở form tư vấn: mục tiêu, trình độ, thời gian; loTrinh là màu thẻ lộ trình', ngayMau: 'Màu ô ngày trong tuần đang chọn ở Lộ trình, t2 tới t7 và cn', mucTieu: 'Màu ô mục tiêu ở form tư vấn', trinhDo: 'Màu ô trình độ', thoiGian: 'Màu ô ngày thi, giờ học', loTrinh: 'Màu thẻ lộ trình cạnh câu hỏi', t2: 'Màu Thứ 2', t3: 'Màu Thứ 3', t4: 'Màu Thứ 4', t5: 'Màu Thứ 5', t6: 'Màu Thứ 6', t7: 'Màu Thứ 7', cn: 'Màu Chủ nhật', navMau: 'Màu biểu tượng từng mục menu, theo tên icon; vstep, aptis, toeic là mục con của Luyện tập', navMauQt: 'Màu biểu tượng từng mục menu trang quản trị và Cổng Mentor, theo tên icon; con1 đến con10 là màu mục con theo thứ tự trong nhóm', coChu: 'Hiện nút Cỡ chữ trên thanh trên', coLon: 'Nút Cỡ chữ: mức Lớn bằng bao nhiêu % mức thường', coRatLon: 'Nút Cỡ chữ: mức Rất lớn bằng bao nhiêu % mức thường', uiZoom: 'Cỡ chữ, khoảng cách trên máy tính, 70 đến 110 %', uiFill: 'Màn hình rộng thì phóng app, trang quản trị theo cho đầy', beAn: 'Đã đăng nhập thì ẩn nút bé ở góc, bé chỉ hiện khi có lời cần nhắn', greetPhone: 'Hiện lời chào trên điện thoại', perPage: 'Số mục hiện thêm mỗi lần bấm Xem thêm ở danh sách của app', perGrid: 'Số thẻ hiện thêm mỗi lần bấm Xem thêm ở lưới thẻ (Nghe chép, Bộ sưu tập từ vựng)', perPageAdmin: 'Số dòng mỗi trang ở admin', toastSecs: 'Thông báo ngắn hiện mấy giây', toastLongSecs: 'Thông báo dài hiện mấy giây', toastNearSecs: 'Thông báo cạnh nút hiện mấy giây' }],
  LESSON_RANKS: ['Quy tắc học', 'Danh hiệu cuối mỗi phần', { min: 'Từ bao nhiêu % đúng', title: 'Tên danh hiệu', desc: 'Lời kèm' }], COURSE_TITLES: ['Quy tắc học', 'Danh hiệu sưu tầm', { id: 'Mã', title: 'Tên danh hiệu', desc: 'Lời kèm', pic: 'Hình', color: 'Màu', rule: 'Loại điều kiện', n: 'Mốc cần đạt', course: 'Tính ở khóa nào', exam: 'Tính ở kỳ thi nào', how: 'Lời giải thích cách đạt', on: 'Đang dùng' }],
  APP_PLANS: ['Giá, ưu đãi', 'Gói theo khóa, cách bán cũ', { id: 'Mã gói', name: 'Tên gói', sub: 'Dòng phụ', price: 'Giá, đồng', priceBy: 'Giá riêng theo kỳ thi', months: 'Số tháng', bundle: 'Là gói trọn bộ', giftMentor: 'Tặng mấy ngày Mentor', giftModule: 'Tặng mấy module', best: 'Gắn nhãn nên chọn', mentorMonths: 'Tặng mấy tháng Mentor' }],
  PROMOS: ['Giá, ưu đãi', 'Mã giảm giá', { code: 'Mã', name: 'Tên', pct: 'Giảm %', amount: 'Giảm số tiền', camp: 'Dùng chung được với chiến dịch', until: 'Hạn dùng', active: 'Đang dùng', note: 'Ghi chú' }],
  UPSELL: ['Giá, ưu đãi', 'Mời nâng gói', { on: 'Bật', off: 'Giảm thêm bao nhiêu đồng khi nâng gói. 0 là không giảm', hours: 'Đếm ngược mấy giờ', until: 'Ngày kết thúc. Có thì dùng thay số giờ đếm ngược', label: 'Nhãn', text: 'Lời mời', textEarly: 'Lời mời khi có Early bird', btn: 'Chữ trên nút', recoOn: 'Bật gợi ý khóa', reco: 'Khóa trung tâm chọn sẵn', recoMax: 'Gợi ý tối đa mấy khóa', recoLabel: 'Nhãn trên khóa được gợi ý', recoWhy: 'Lý do gợi ý', recoWhyPick: 'Lý do khi trung tâm chọn' }],
  EARLY: ['Giá, ưu đãi', 'Early bird', { on: 'Bật', start: 'Bắt đầu', hours: 'Kéo dài mấy giờ', price: 'Giá khóa lẻ. Trống là giữ giá thường, 0 là miễn phí', priceFull: 'Giá trọn bộ. Trống là giữ giá thường', label: 'Nhãn', title: 'Tiêu đề', text: 'Nội dung', btn: 'Chữ trên nút', moPct: 'Giảm % gói tháng, tối đa 50. Trống là không giảm', textMo: 'Nội dung cho gói tháng', btnMo: 'Chữ nút gói tháng' }],
  CAMPS: ['Giá, ưu đãi', 'Chiến dịch ưu đãi', { id: 'Mã', on: 'Bật', name: 'Tên', from: 'Từ ngày', to: 'Tới ngày', marks: 'Áp cho các mốc tháng', pct: 'Giảm %', exams: 'Kỳ thi áp dụng', renew: 'Áp cho gia hạn', promo: 'Dùng chung với mã giảm giá', text: 'Lời giới thiệu' }],
  NHAN_SU: ['Nhân sự', 'Tên, mô tả, quyền từng chức danh', { ten: 'Tên chức danh', mo: 'Mô tả ngắn', duoc: 'Những việc làm được', khong: 'Những việc không làm được' }],
  MENTOR: ['Giá, ưu đãi', 'Gói chấm, chữa đề', { id: 'Mã', name: 'Tên', price: 'Giá, đồng', months: 'Số tháng', sub: 'Dòng phụ' }], MENTOR_UNITS: ['Giá, ưu đãi', 'Mentor theo ngày, tuần, tháng', { on: 'Bật', tam: 'Giá tạm', price: 'Giá ngày, tuần, tháng đầu tiên, đồng', step: 'Mỗi ngày, tuần, tháng mua thêm thì giảm thêm mấy %', maxOff: 'Giảm tối đa %', max: 'Mua tối đa mấy đơn vị', table: 'Bảng giá từng số lượng, đồng', name: 'Tên', stars: 'Mốc có dấu ★, giảm sâu, dưới thanh chọn', co: 'Bao gồm', khong: 'Không bao gồm', sub: 'Dòng phụ' }],
  TUTOR: ['Giá, ưu đãi', 'Mentor 1-1, Giáo viên 1-1 theo buổi', { on: 'Bật', tam: 'Giá tạm', gioi: 'Phần giới thiệu ở trang Giáo viên 1-1', t: 'Tiêu đề', s: 'Câu giải thích', y: 'Các ý chính', nut: 'Chữ trên nút xuống giá', vd: 'Buổi đầu minh họa', nhan: 'Nhãn, hoặc tô đỏ dòng này', doan: 'Đoạn viết có chỗ sửa', ghi: 'Ghi chú viết tay', keT: 'Tiêu đề kế hoạch', ke: 'Các dòng kế hoạch', b: 'Buổi nào', cuoi: 'Ghi chú cuối', askS: 'Tin gửi tư vấn viên, phần số buổi và giá', mins: 'Số phút mỗi buổi', exams: 'Bán cho kỳ thi nào, trống là mọi kỳ thi', title: 'Tiêu đề', sub: 'Dòng phụ', btn: 'Chữ trên nút', ask: 'Tin gửi tư vấn viên', v: 'Đời dữ liệu, để đổi bản nháp cũ', max: 'Kéo tối đa mấy buổi', han: 'Dùng hết số buổi trong mấy tháng', doi: 'Dời lịch báo trước mấy giờ', gia: 'Bảng giá theo mốc số buổi, đồng', goi: 'Buổi học dùng được cho việc gì', co: 'Bao gồm', khong: 'Không bao gồm', gap: 'Cách gặp Mentor', titleB: 'Tiêu đề khi chỉ bán theo buổi', subB: 'Dòng phụ khi chỉ bán theo buổi', askS0: 'Tin gửi tư vấn viên khi chưa chọn mục', askU: 'Tin hỏi Mentor theo ngày, theo tháng', askUS: 'Tin hỏi: phần giá', askThu: 'Tin hỏi gói thử', thu: 'Gói thử, gói dài', text: 'Các câu chữ của khối', mau: 'Màu nền của mục khi đang chọn', ai: 'Người dạy: mentor hoặc gv', id: 'Mã', name: 'Tên', short: 'Tên ngắn', icon: 'Biểu tượng của mục', need: 'Bạn cần gì', mentor: 'Mentor có dạy mục này, hoặc giá Mentor', gv: 'Giáo viên có dạy mục này, hoặc giá Giáo viên', buoi: 'Số buổi', tips: 'Các dòng mô tả', at: 'Hiện ở chỗ nào', motLan: 'Mỗi người mua một lần' }],
  MODULE_PRICE: ['Giá, ưu đãi', 'Giá chung của một module, đồng, để hiện và gợi ý. Giá tính tiền nằm ở MODULES'], MODULE_OFF: ['Giá, ưu đãi', 'Giảm khi mua nhiều module, 0.1 là 10%'], MODULE_ALL: ['Giá, ưu đãi', 'Giá mua cùng lúc cả bộ module, đồng. 0 là không bán cả bộ'],
  PAYMENT: ['Giá, ưu đãi', 'Tài khoản nhận tiền, cách trả', { buyOn: 'Cho học viên tự mua trên app', bankName: 'Tên ngân hàng', bankCode: 'Mã ngân hàng', accountNo: 'Số tài khoản', accountName: 'Chủ tài khoản', refPrefix: 'Đầu nội dung chuyển khoản', holdMins: 'Giữ đơn chờ chuyển khoản mấy phút', hoanThang: 'Gói từ mấy tháng thì được hoàn tiền, bảo lưu', hoanNgay: 'Xin hoàn tiền trong mấy ngày sau khi mở gói', doiNgay: 'Đổi gói trong mấy ngày sau khi mở gói', doiBai: 'Học quá mấy bài thì hết được đổi gói', luuNgay: 'Bảo lưu tối đa mấy ngày', qrLive: 'Dùng QR thật', methods: 'Các cách trả', id: 'Mã cách trả', on: 'Bật', short: 'Tên ngắn', name: 'Tên', sub: 'Dòng phụ', ic: 'Hình' }],
  GOAL: ['Tư vấn', 'Form Tư vấn đạt mục tiêu, giá theo tháng, cách tính lộ trình', { tabName: 'Tên thẻ. Hiện app chưa dùng', title: 'Tiêu đề', intro: 'Lời dẫn', q: 'Các câu hỏi', hint: 'Gợi ý dưới câu hỏi', whenWeeks: 'Lựa chọn số tuần tới ngày thi', hpdOptions: 'Lựa chọn số giờ mỗi ngày', whenDate: 'Chữ nút Chọn ngày', whenNone: 'Chữ nút Chưa có lịch', mOn: 'Bán theo tháng', mStars: 'Mốc có dấu ★, giảm sâu, dưới thanh số tháng', dkNhieu: 'Đã học từ mấy % trở lên thì app khuyên giữ tốc độ đang học', paceTam: 'Số bài tạm của Nhanh, Cấp tốc, tính theo % bản Bình thường', fast: 'Tốc độ Nhanh, %', rush: 'Tốc độ Cấp tốc, %', mHpdMax: 'Cần học quá mấy giờ mỗi ngày thì app thôi nêu cách học thêm giờ', mPrice: 'Giá tháng đầu của từng kỳ thi', mTable: 'Giá gói app theo từng số tháng, đồng', advReview: 'Học xong còn không quá mấy tuần tới ngày thi thì gói phải dùng được tới ngày thi', advLongWeeks: 'Lộ trình dài hơn mấy tuần thì gợi ý rút ngắn', mStep: 'Mỗi tháng thêm giảm mấy %', mMaxOff: 'Giảm tối đa %', mMax: 'Mua tối đa mấy tháng', mMarks: 'Các mốc tháng', mStart: 'Mốc chọn sẵn', mPacks: 'Kỳ thi chung một gói', mName: 'Tên gói', mSub: 'Dòng phụ của gói', paceOptions: 'Ba tốc độ học: mã, tên, mô tả', paceWhy: 'Tốc độ nào hợp với ai', paceNeed: 'Đầu vào của khóa Nhanh, Cấp tốc', focusOptions: 'Các cách học: mã, tên, mô tả', ladders: 'Thang trình độ hiện tại', goals: 'Các đầu ra chọn được', hoursPerSession: 'Số giờ mỗi bài học', hoursPerMock: 'Số giờ mỗi đề thi thử', mocksB1: 'Số đề thi thử cho B1', mocksB2: 'Số đề thi thử cho B2', mocksOther: 'Số đề thi thử cho đầu ra khác', daysPerWeek: 'Học mấy ngày mỗi tuần', bufferWeeks: 'Chừa mấy tuần ôn', classes: 'Lớp có giáo viên', cid: 'Mã khóa', selfMin: 'Tự học thêm mấy phút mỗi ngày', fee: 'Học phí lớp, đồng', classPerWeek: 'Lớp học mấy buổi mỗi tuần', classWaitWeeks: 'Chờ khai giảng mấy tuần', askUpPct: 'Học tới bao nhiêu % thì hỏi học tiếp', advMaxH: 'Quá mấy giờ mỗi ngày thì báo là nặng', advMinWeeks: 'Còn dưới mấy tuần thì khuyên dời ngày thi', advRushWeeks: 'Còn dưới mấy tuần thì gợi ý Cấp tốc', moRestCut: 'Bớt được mấy ngày nghỉ khi tính số tháng', mHpdCap: 'Số giờ mỗi ngày tối đa khi tính số tháng', noMock: 'Kỳ thi chưa có đề Thi thử', odds: 'Cách tính khả năng đạt', tam: 'Là số tạm', base: 'Mức gốc %', min: 'Thấp nhất %', max: 'Cao nhất %', jump: 'Trừ mỗi bậc phải nhảy thêm', shortK: 'Trừ khi thiếu giờ', extraK: 'Cộng khi dư giờ', extraMax: 'Cộng tối đa khi dư giờ', classBonus: 'Cộng khi học lớp', noDate: 'Hệ số khi chưa có ngày thi', addons: 'Các gói chọn thêm', id: 'Mã', on: 'Bật', name: 'Tên', buy: 'Cách thêm vào đơn', unit: 'Đơn vị: day, week, month', qty: 'Số lượng đặt sẵn', grade: 'Là gói chấm đề', per: 'Đủ mấy đơn vị thì tính trọn', gain: 'Cộng mấy điểm %', cut: 'Bớt phần giờ tự học', grp: 'Cùng nhóm chỉ chọn một', tipT: 'Tên trong hộp giải thích', tips: 'Các dòng giải thích', desc: 'Mô tả', notFor: 'Không áp cho kỳ thi nào', order: 'Thứ tự gợi ý gói theo cách học', auto: 'Tích sẵn mấy gói theo cách học', autoTo: 'Dừng tích khi đạt mấy %', text: 'Các câu chữ của form', test: 'Bài kiểm tra trình độ', minutes: 'Số phút', cardT: 'Tiêu đề thẻ', cardS: 'Dòng phụ thẻ', sets: 'Các đề', exam: 'Dành cho kỳ thi nào', questions: 'Các câu hỏi', o: 'Các phương án', a: 'Đáp án đúng', sideNote: 'Lời dặn trên máy tính', phoneNote: 'Lời dặn trên điện thoại' }],
  CONSULT: ['Tư vấn', 'Nút và khung Hỏi tư vấn', { on: 'Bật', mode: 'zalo nhắn Zalo, form để lại số', zalo: 'Số Zalo tư vấn' }],
  ASSIST: ['Tư vấn', 'Trợ lý bé và Thư viện kiến thức trợ lý', { on: 'Bật', text: 'Các câu chữ của trợ lý', btn: 'Chữ trên nút theo từng đích', open: 'Lời khi mở trang giúp', pages: 'Cách gọi tên từng trang', next: 'Gợi ý hỏi tiếp', more: 'Cách hỏi thêm cho các câu app tự dựng: giá, chặng, cấu trúc đề', block: 'Gặp cụm từ này trong câu hỏi thì chuyển tư vấn viên', chipsGuest: 'Câu gợi ý cho khách', chipsNew: 'Câu gợi ý cho người chưa mua', chipsOwn: 'Câu gợi ý cho người đã mua', chipsAt: 'Câu gợi ý theo trang', chipsExam: 'Câu gợi ý khi đang làm đề', faq: 'Câu hỏi và trả lời', id: 'Mã', g: 'Nhóm', q: 'Câu hỏi', k: 'Các cách hỏi khác', a: 'Câu trả lời', go: 'Nút dẫn tới đâu', human: '1 là mời gặp người thật', exam: 'Hiện app chưa dùng', my: 'Lấy số liệu riêng của học viên' }],
  CONTACT: ['Tư vấn', 'Thông tin liên hệ', { techWho: 'Người hỗ trợ kỹ thuật', company: 'Tên công ty', brand: 'Tên thương hiệu', hotline: 'Hotline', zalo: 'Zalo', hours: 'Giờ nhân viên xác nhận đơn, hiện ở đơn đang chờ', email: 'Email', website: 'Website', facebook: 'Fanpage IELTS The Tutors', facebook2: 'Fanpage The Tutors Education', branches: 'Các cơ sở' }],
  AFI: ['Tư vấn', 'Tài trợ thành viên câu lạc bộ', { on: 'Bật', demo: 'Cho dùng mã thử', oMa: 'Hiện dòng Có mã giới thiệu ở hộp Tạo tài khoản', goc: 'Địa chỉ in trên voucher, QR; trống thì dùng địa chỉ app', text: 'Các câu chữ' }],
  HOMEWORK: ['Mentor, bài giao, đăng ký thi', 'Tài liệu, bài thầy giao', { on: 'Bật', max: 'Điểm tối đa', text: 'Các câu chữ' }],
  MENTOR_ROOM: ['Mentor, bài giao, đăng ký thi', 'Phòng Hỏi Mentor', { on: 'Bật', slots: 'Khung giờ trực', name: 'Tên', from: 'Từ giờ', to: 'Tới giờ', days: 'Các thứ trực, 0 là Chủ nhật. Trống là trực mọi ngày', rooms: 'Các phòng', id: 'Mã phòng', img: 'Ảnh Mentor khi tắt camera', api: 'Địa chỉ máy chủ, dùng chung cho Hỏi Mentor, đơn, tài khoản. Gõ demo là chạy thử', zoomVer: 'Phiên bản Zoom', zoomW: 'Khung video rộng tối đa', zoomTrim: 'Ẩn bớt nút của Zoom', hvVoice: 'Giọng câu gọi học viên: nu, nam', autoAV: 'Tự bật tắt mic, camera', turnMins: 'Mỗi lượt mấy phút', lastMins: 'Ngừng nhận trước giờ đóng mấy phút', warnMins: 'Báo sắp hết lượt trước mấy phút', callSecs: 'Mỗi lần gọi chờ mấy giây', ringSecs: 'Chuông nhắc mỗi mấy giây', endWarnMins: 'Báo sắp hết giờ trực trước mấy phút', idleEndMins: 'Rảnh mấy phút thì tự kết thúc ca', breakSecs: 'Tạm nghỉ giữa lượt mấy giây', maxCalls: 'Gọi tối đa mấy lần', maxQueue: 'Hàng chờ tối đa mấy người', turnSound: 'File tiếng tới lượt. Trống thì dùng file có sẵn', lastSound: 'File tiếng lần gọi cuối', callSound: 'File tiếng gọi Mentor', histPer: 'Lịch sử mỗi trang mấy dòng', freeAsks: 'Mấy câu hỏi thử miễn phí', validMonths: 'Ngày Mentor dùng trong mấy tháng', autoNext: 'Tự mời người kế tiếp', rateLabels: 'Tên 5 mức đánh giá', noteTags: 'Nhãn ghi chú nhanh', noteTpl: 'Mẫu lời dặn', docLib: 'Thư viện tài liệu', t: 'Tên tài liệu', u: 'Link', issueKinds: 'Loại sự cố', portalUrl: 'Địa chỉ Cổng Mentor', team: 'Danh sách Mentor gợi ý', speak: 'Phát câu báo ghi âm', autoKick: 'Tự mời người lạ ra khỏi Zoom', autoAdmit: 'Tự cho học viên tới lượt vào', askSkill: 'Hỏi kỹ năng khi xếp hàng', skills: 'Các kỹ năng', intro: 'Lời giới thiệu', offText: 'Lời khi chưa có phòng', text: 'Các câu chữ' }],
  EXAM_CENTERS: ['Mentor, bài giao, đăng ký thi', 'Các nơi tổ chức thi, chỉ nhân viên tra ở admin, học viên không thấy', { id: 'Mã', exam: 'Kỳ thi', name: 'Tên', city: 'Thành phố', addr: 'Địa chỉ', fee: 'Lệ phí, đồng. 0 là theo thông báo của nơi thi', tests: 'Các bài thi', deadline: 'Hạn nộp hồ sơ', docs: 'Giấy tờ cần', note: 'Ghi chú', src: 'Link nguồn', srcName: 'Tên nguồn', updated: 'Ngày cập nhật' }],
  EXAM_REG: ['Mentor, bài giao, đăng ký thi', 'Form Đăng ký thi', { months: 'Chọn trước mấy tháng', exams: 'Các kỳ thi', exam: 'Kỳ thi', on: 'Bật', desc: 'Mô tả', lead: 'Tuần muốn thi gần hơn số ngày này thì app nhắc, admin gắn nhãn Gấp', levels: 'Các bậc', tests: 'Các bài thi', cities: 'Các thành phố', idPlaces: 'Các nơi cấp giấy tờ', labels: 'Tên từng ô' }],
  REG_PURPOSES: ['Mentor, bài giao, đăng ký thi', 'Các lý do đi thi'],
  VTOPICS: ['Từ vựng, module', 'Bộ từ vựng theo chủ đề', { id: 'Mã', name: 'Tên', level: 'Trình độ A1 tới C2', img: 'Ảnh bìa', src: 'olms nếu lấy từ OLMS', words: 'Mỗi từ: từ, loại từ, phiên âm, hình, nghĩa Anh, nghĩa Việt, cấp độ, trái nghĩa, đồng nghĩa, ví dụ' }], VOCAB_TOPICS: ['Từ vựng, module', 'Từ vựng theo chủ đề ngoài bài học: tên chủ đề, rồi từng từ, nghĩa, câu ví dụ'], WORD_PIC: ['Từ vựng, module', 'Hình của từng từ'], TOPIC_ART: ['Từ vựng, module', 'Hình và hai màu nền của từng chủ đề'], POS: ['Từ vựng, module', 'Tên loại từ. Hiện app chưa dùng'],
  MODULES: ['Từ vựng, module', 'Sáu module học thêm, mở hết cho mọi người', { id: 'Mã', name: 'Tên', unit: 'Gọi một bài là gì, vd topic. Trống là bài', href: 'Địa chỉ', price: 'Giá cũ, đồng. Từ 30/12/2026 không bán riêng, app không đọc', trial: 'Số bài học thử cũ, app không đọc', menu: 'Có mục riêng dưới Module khác ở menu trái', desc: 'Mô tả', tips: 'Các ý giới thiệu cũ, app không đọc', color: 'Màu', tint: 'Màu nền' }],
  PIC_SETS: ['Từ vựng, module', 'Bài Nhìn tranh gõ từ', { id: 'Mã', name: 'Tên', words: 'Mỗi từ: hình, từ tiếng Anh, nghĩa Việt' }], SHADOW: ['Từ vựng, module', 'Bài Shadowing', { id: 'Mã', name: 'Tên', lv: 'Mức', s: 'Các câu' }], PHRASES: ['Từ vựng, module', 'Câu mẫu Writing', { id: 'Mã', name: 'Nhóm', use: 'Dùng ở đâu', p: 'Mỗi câu: câu tiếng Anh, nghĩa Việt, sắc thái' }], CHEP: ['Từ vựng, module', 'Bài nghe chép chính tả', { id: 'Mã', title: 'Tên', nhom: 'talk giao tiếp, story câu chuyện', canh: 'Tình huống', img: 'Ảnh bìa', src: 'olms nếu lấy từ OLMS', s: 'Mỗi câu: câu tiếng Anh, file nghe, bản dịch, từ mới' }], COPY_EXTRA: ['Từ vựng, module', 'Đoạn thêm cho Luyện gõ', { lv: 'Độ dài', title: 'Tên', text: 'Đoạn văn' }],
  BUDDIES: ['Bé, hướng dẫn, chữ', 'Ba bé đồng hành', { name: 'Tên', style: 'Tính cách', color: 'Màu', tint: 'Màu nền', accent: 'Màu nhấn', desc: 'Mô tả', pitch: 'Lời mời chọn', lines: 'Lời nói theo tình huống' }], BUBBLES: ['Bé, hướng dẫn, chữ', 'Lời bé nói theo ngữ cảnh'],
  TOUR: ['Bé, hướng dẫn, chữ', 'Hướng dẫn trên app', { page: 'Trang', at: 'Chỉ vào đâu', title: 'Tiêu đề', text: 'Lời', mood: 'Nét mặt bé', on: 'Bật' }], ADMIN_TOUR: ['Bé, hướng dẫn, chữ', 'Hướng dẫn trong admin', { page: 'Trang', at: 'Chỉ vào đâu', sel: 'Phần tử trên trang', title: 'Tiêu đề', text: 'Lời', mood: 'Nét mặt bé', srv: 'Chỗ chỉ chỉ có khi đăng nhập máy chủ', on: 'Bật' }], MENTOR_TOUR: ['Bé, hướng dẫn, chữ', 'Hướng dẫn trong Cổng Mentor', { page: 'Trang', at: 'Chỉ vào đâu', title: 'Tiêu đề', text: 'Lời', mood: 'Nét mặt bé', on: 'Bật' }],
  ADMIN_GUIDES: ['Bé, hướng dẫn, chữ', 'Bài hướng dẫn trong admin', { group: 'Nhóm', title: 'Tiêu đề', when: 'Khi nào dùng', steps: 'Các bước', open: 'Mở trang nào', tour: 'Hướng dẫn kèm', on: 'Bật' }],
  HINTS: ['Bé, hướng dẫn, chữ', 'Mẹo cách làm từng dạng câu', { id: 'Mã', name: 'Tên', text: 'Lời', on: 'Bật' }], DIFFS: ['Bé, hướng dẫn, chữ', 'Tên 3 mức độ khó: mã, tên'], REPORT_REASONS: ['Bé, hướng dẫn, chữ', 'Lý do phản ánh lỗi. Mục cuối là Khác, cho gõ lời riêng'],
  UI_TEXT: ['Bé, hướng dẫn, chữ', 'Mọi câu chữ khác trên giao diện'], UI_EDITS: ['Bé, hướng dẫn, chữ', 'Chỗ sửa trực tiếp trên app', { text: 'Chữ đã sửa', img: 'Ảnh đã thay' }]
};

/* Ghi riêng cho một đường dẫn: [đường dẫn, kiểu, nghĩa]. Kiểu trống là trường có trong mặc định, chỉ sửa nghĩa; có kiểu là trường tùy chọn, mặc định chưa có (hoặc danh sách đang trống) */
export const ND_THEM = {
  POS: [
    ['n', null, 'Tên hiện của loại từ danh từ'],
    ['v', null, 'Tên hiện của loại từ động từ'],
    ['adj', null, 'Tên hiện của loại từ tính từ'],
    ['adv', null, 'Tên hiện của loại từ trạng từ'],
    ['phr v', null, 'Tên hiện của loại từ cụm động từ']
  ],
  PATHS: [
    ['{tên}', null, 'Kỳ thi, rồi mã các khóa theo thứ tự lộ trình']
  ],
  LEVEL_COLORS: [
    ['{tên}', null, 'Bậc hoặc mức điểm, rồi mã màu']
  ],
  TOPIC_ART: [
    ['{tên}', null, 'Chủ đề, rồi hình; hai màu nền của bản cũ không còn dùng']
  ],
  EXAM_REG: [
    ['exams[].tests', 'chữ[]', 'Các bài thi chọn được. Trống thì đơn không hỏi']
  ],
  APP_PLANS: [
    ['[].priceBy.TOEIC', null, 'Giá khi mua cho TOEIC, đồng']
  ],
  ASSIST: [
    ['next.gia', null, 'Mã câu gợi ý hỏi tiếp sau trang học phí'],
    ['next.lo-trinh-mt', null, 'Mã câu gợi ý hỏi tiếp sau trang tư vấn lộ trình'],
    ['next.hoc-thu', null, 'Mã câu gợi ý hỏi tiếp sau trang học thử'],
    ['next.chang', null, 'Mã câu gợi ý hỏi tiếp sau trang một chặng'],
    ['next.luyen-tap', null, 'Mã câu gợi ý hỏi tiếp sau trang Luyện tập'],
    ['next.thi-thu', null, 'Mã câu gợi ý hỏi tiếp sau trang Thi thử'],
    ['faq[].on', 'đúng/sai', 'Tắt thì bé không dùng câu này'],
  ],
  AFI: [
    ['api', 'chữ, link', 'Máy chủ riêng cho tài trợ. Trống thì dùng địa chỉ ở MENTOR_ROOM']
  ],
  CONSULT: [
    ['title', null, 'Tên lựa chọn trong hộp Mua thêm'],
    ['sub', null, 'Dòng phụ'],
    ['intro', null, 'Lời mời phía trên ô họ tên, số điện thoại'],
    ['notePh', null, 'Chữ gợi ý trong ô câu hỏi'],
    ['ok', null, 'Chữ nút gửi'],
    ['doneTitle', null, 'Tiêu đề khi gửi xong'],
    ['doneText', null, 'Lời báo khi gửi xong'],
    ['zaloHi', null, 'Tin Zalo viết sẵn: lời chào'],
    ['zaloAsk', null, 'Tin Zalo viết sẵn: câu hỏi chính'],
    ['zaloEnd', null, 'Tin Zalo viết sẵn: câu cuối'],
    ['zaloIntro', null, 'Lời mời nhắn Zalo'],
    ['zaloBtn', null, 'Chữ nút nhắn Zalo'],
    ['zaloToast', null, 'Thông báo khi đã chép tin'],
    ['zaloTitle', null, 'Tiêu đề khung tóm tắt trước khi mở Zalo'],
    ['zaloHowPc', null, 'Cách dán trên máy tính'],
    ['zaloHowMb', null, 'Cách dán trên điện thoại'],
    ['zaloOpen', null, 'Chữ nút Mở Zalo'],
    ['zaloCopy', null, 'Chữ nút Chép lại']
  ],
  MENTOR_ROOM: [
    ['askPh', null, 'Chữ gợi ý trong ô câu hỏi'],
    ['qBtn', null, 'Chữ nút hỏi Mentor trong bài học'],
    ['qPh', null, 'Chữ gợi ý trong ô hỏi nhanh'],
    ['qBuy', null, 'Lời mời mua gói trong ô hỏi nhanh']
  ],
  GOAL: [
    ['q.goal', null, 'Câu hỏi về đầu ra'],
    ['q.now', null, 'Câu hỏi về trình độ hiện tại'],
    ['q.when', null, 'Câu hỏi về ngày thi'],
    ['q.hpd', null, 'Câu hỏi về số giờ học mỗi ngày'],
    ['q.pace', null, 'Câu hỏi về tốc độ học'],
    ['q.focus', null, 'Câu hỏi về cách học'],
    ['hint.when', null, 'Dòng gợi ý dưới câu hỏi ngày thi'],
    ['hint.hpd', null, 'Dòng gợi ý dưới câu hỏi số giờ học'],
    ['mPrice.VSTEP', null, 'Giá tháng đầu của VSTEP, đồng'],
    ['mPrice.APTIS', null, 'Giá tháng đầu của APTIS, đồng'],
    ['mPrice.TOEIC', null, 'Giá tháng đầu của TOEIC, đồng'],
    ['paceMinH', null, 'Mỗi ngày phải học ít nhất mấy giờ ở từng tốc độ'],
    ['paceMinH.mid', null, 'Giờ ít nhất mỗi ngày của tốc độ Bình thường'],
    ['paceMinH.fast', null, 'Giờ ít nhất mỗi ngày của tốc độ Nhanh'],
    ['paceMinH.rush', null, 'Giờ ít nhất mỗi ngày của tốc độ Cấp tốc'],
    ['paceWhy.mid', null, 'Tốc độ Bình thường hợp với ai'],
    ['paceWhy.fast', null, 'Tốc độ Nhanh hợp với ai'],
    ['paceWhy.rush', null, 'Tốc độ Cấp tốc hợp với ai'],
    ['paceNeed.vstep-b2ct', null, 'Đầu vào cần có của khóa VSTEP B2 cấp tốc'],
    ['test.resTitle', null, 'Màn kết quả: tiêu đề'],
    ['test.resNote', null, 'Màn kết quả: lời ghi chú'],
    ['test.doneBtn', null, 'Chữ nút xem kết quả'],
    ['test.useBtn', null, 'Chữ nút dùng kết quả'],
    ['test.redoBtn', null, 'Chữ nút làm đề khác'],
    ['test.redoOne', null, 'Chữ nút làm lại khi chỉ có một đề'],
    ['test.againBtn', null, 'Chữ nút làm lại bài kiểm tra'],
    ['test.keepBtn', null, 'Chữ nút giữ kết quả cũ'],
    ['test.setTag', null, 'Nhãn đề thứ mấy'],
    ['on', 'đúng/sai', 'Bật trang Tư vấn lộ trình. Không ghi là bật'],
    ['q.exam', null, 'Câu hỏi chọn kỳ thi'],
    ['hint.now', null, 'Dòng gợi ý dưới câu hỏi trình độ. Trống thì không hiện'],
    ['mHpdCap', null, 'Số giờ học mỗi ngày cao nhất được chọn'],
    ['test.minutes', null, 'Số phút ghi trong lời mời, không đếm giờ'],
    ['test.cut', null, 'Mốc % xếp bậc của bài kiểm tra trình độ'],
    ['test.sets[].cut', 'số[]', 'Mốc riêng của đề này. Không có thì dùng mốc chung'],
    ['test.sets[].questions[].q', null, 'Đề bài của một câu'],
    ['test.sets[].questions[].a', null, 'Đáp án đúng, đếm từ 0'],
    ['test.questions', 'object[]', 'Cách lưu cũ, chỉ một đề'],
    ['auto.app', null, 'Số gói tự chọn sẵn khi tự học'],
    ['auto.addon', null, 'Số gói tự chọn sẵn khi có Mentor kèm'],
    ['auto.class', null, 'Số gói tự chọn sẵn khi học lớp'],
    ['addons[].buy.grade', 'đúng/sai', 'Là gói chấm, chữa đề thi thử'],
    ['addons[].price', 'số', 'Giá, đồng, khi gói không có phần buy. 0 là Được tư vấn'],
    ['addons[].soon', 'đúng/sai', 'Chưa có trên app, không mua được'],
    ['addons[].bundlePlan', 'chữ', 'Đang chọn Trọn bộ thì nâng lên gói này']
  ],
  UI_EDITS: [
    ['text', 'object[]', 'Danh sách chữ đã sửa trực tiếp trên app'],
    ['text[].from', 'chữ', 'Chữ gốc'],
    ['text[].to', 'chữ', 'Chữ thay vào'],
    ['text[].at', 'chữ', 'Trang đã sửa'],
    ['text[].attr', 'chữ', 'placeholder nếu là chữ gợi ý trong ô nhập'],
    ['text[].on', 'đúng/sai', 'Đang dùng'],
    ['img', 'object[]', 'Danh sách ảnh đã thay'],
    ['img[].from', 'chữ, link', 'Ảnh gốc'],
    ['img[].to', 'chữ, link', 'Ảnh mới'],
    ['img[].at', 'chữ', 'Trang đã sửa'],
    ['img[].on', 'đúng/sai', 'Đang dùng']
  ],
  TOUR: [
    ['[].sel', 'chữ', 'Phần tử trên trang, tự điền khi thêm bước ngay trên app']
  ],
  MENTOR_TOUR: [
    ['[].sel', 'chữ', 'Phần tử trên trang']
  ],
  RULES: [
    ['lockPartTitle', null, 'Màn chặn khi chặng chưa mua: tiêu đề'],
    ['lockPartText', null, 'Màn chặn khi chặng chưa mua: lời'],
    ['lockNoneTitle', null, 'Màn chặn khi hết bài học thử: tiêu đề'],
    ['lockNoneText', null, 'Màn chặn khi hết bài học thử: lời'],
    ['lockNoneBtn', null, 'Màn chặn khi hết bài học thử: chữ nút'],
    ['lockExpTitle', null, 'Màn chặn khi khóa hết hạn: tiêu đề'],
    ['lockExpText', null, 'Màn chặn khi khóa hết hạn: lời'],
    ['lockExpBtn', null, 'Màn chặn khi khóa hết hạn: chữ nút'],
    ['skipBadge', null, 'Bài chưa tới lượt: nhãn trên thẻ'],
    ['skipBtn', null, 'Bài chưa tới lượt: chữ nút cạnh thẻ'],
    ['skipTitle', null, 'Bài chưa tới lượt: tiêu đề hộp hỏi'],
    ['skipAsk', null, 'Bài chưa tới lượt: lời bé'],
    ['skipOk', null, 'Bài chưa tới lượt: chữ nút vẫn học'],
    ['skipBack', null, 'Bài chưa tới lượt: chữ nút học theo gợi ý'],
    ['skipAll', null, 'Bài chưa tới lượt: lựa chọn mở cả chặng'],
    ['selfYes', null, 'Tự đánh giá cuối bài: chữ nút đã nắm'],
    ['selfNo', null, 'Tự đánh giá cuối bài: chữ nút chưa nắm'],
    ['selfTip', null, 'Tự đánh giá cuối bài: lời trước phần nên ôn']
  ]
};

/* Chỉ nằm trong trình duyệt, không lên database */
export const TREN_MAY = [
  ['itts-consults', 'Yêu cầu tư vấn gửi từ form trên app. Chưa có bảng nào lưu'],
  ['itts-exam-{đề}', 'Đề Luyện tập đang làm dở: đáp án, đồng hồ, bài viết'],
  ['itts-admin-draft', 'Nháp của admin ở bản GitHub Pages. Bản Next.js dùng content_drafts'],
  ['itts-login, itts-accounts, itts-tk', 'Phiên đăng nhập và mã máy'],
  ['itts-reports, itts-exam-regs, itts-mq-remote, itts-mentor-q', 'Bản sao để xem khi mất mạng'],
  ['itts-exam-reg-draft, itts-mq-draft', 'Chữ đang gõ dở'],
  ['itts-tour-off, itts-hints-seen, itts-mq-tab-...', 'Lựa chọn hiển thị trên máy này']
];
for (const k in JSON_) { const j = JSON_[k]; j.cay = j.nhom ? j.nhom.flatMap(([ten, s]) => [`# ${ten}`, ...chen(s)]) : chen(j.cay); delete j.nhom; }
