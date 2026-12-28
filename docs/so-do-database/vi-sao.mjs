/* Vì sao có từng bảng, từng cột, và chỗ nào nên xem lại (anh yêu cầu 28/12/2026). Người viết tay theo code đang chạy, next/scripts/so-do.mjs ghép vào du-lieu.js.
   Thêm bảng, thêm cột thì thêm dòng ở đây; npm run kiem-so-do báo chỗ còn thiếu.
   KHOA[bảng]: vì sao chọn khóa chính như vậy.   VI_SAO[bảng][cột]: vì sao cần cột này.
   Repo công khai: không ghi ở đây chỗ máy chủ chưa kiểm hay chưa mã hóa. Những câu đó nằm ở file riêng ngoài repo, chỉ ghép vào ảnh gửi anh.
   CO['bảng.cột']: [loại, câu]. trung = giá trị đã có ở chỗ khác; thua = không chỗ nào trong app đọc tới; ngam = có liên hệ mà database không có khóa ngoại; xem = cách thiết kế nên cân nhắc */

const NGUOI = 'Để biết hỏi ai khi có thắc mắc', LUC_SUA = 'Để hiện lần sửa gần nhất trong admin', NHAN_VIEN = ['xem', 'Là tên gõ tay. Chưa có bảng nhân viên để nối tới'];
const CHU_HV = 'Để tìm đúng dữ liệu của một học viên mà không lộ số điện thoại', NGAM_HV = ['ngam', 'Băm từ mã nằm trong app_accounts.data, không phải app_accounts.id. Từ dòng này không tra ngay ra tài khoản được'];
const TT_TRUNG = 'data.status cũng giữ giá trị này, ghi cùng lúc', REV = 'Để biết có người vừa xuất bản mục này, tránh lưu đè', NGAM_REV = ['ngam', 'Không khai khóa ngoại được vì bản xuất bản cũ bị xóa, chỉ giữ 50 bản'];

export const KHOA = {
  app_courses: 'Dùng mã khóa đặt tay, vì mã này có trong địa chỉ trang và trong dữ liệu học viên.',
  app_lessons: 'Ghép khóa và mã bài: mã bài chỉ cần không trùng trong một khóa.',
  app_lesson_parts: 'Ghép khóa, bài và số thứ tự: phần không có mã riêng.',
  app_questions: 'Số tự tăng, vì câu hỏi không có mã riêng.',
  app_tests: 'Ghép loại và mã đề: đề Luyện tập và đề Thi thử có thể trùng mã.',
  app_lessons_mo_coi: 'Không có khóa chính, vì là bản chép tạm.',
  app_content_versions: 'Số tự tăng: số lớn nhất là bản học viên đang dùng.',
  app_content_log: 'Số tự tăng, vì một lần xuất bản đổi nhiều mục.',
  app_content_drafts: 'Mỗi mục chỉ có một nháp chung nên lấy luôn mã mục.',
  app_content_packs: 'Ghép tên gói và số bản: mỗi gói giữ vài bản cùng lúc.',
  app_content_src: 'Mỗi mục chỉ nhớ lần nhập gần nhất nên lấy luôn mã mục.',
  app_accounts: 'Số tự tăng, không dùng số điện thoại, để sau này đổi số mà dữ liệu vẫn nối đúng. Admin chưa có nút đổi số.',
  app_profiles: 'Dùng chung id với tài khoản, nên mỗi tài khoản chỉ có thể có một hồ sơ.',
  app_account_grants: 'Mã do trang quản trị sinh: bấm Cấp hai lần không thành hai lượt.',
  app_orders: 'Mã do app sinh lúc đặt: gửi lại khi mạng yếu không thành hai đơn.',
  app_exam_regs: 'Mã do app sinh: gửi lại không thành hai hồ sơ.',
  app_homework: 'Mã tính từ học viên, bài học và bài giao: nộp lại thì ghi vào đúng dòng cũ.',
  app_homework_images: 'Ghép bài nộp và số thứ tự ảnh.',
  app_mentor_entries: 'Mã ngẫu nhiên máy chủ sinh cho từng lượt.',
  app_mentor_asks: 'Mã ngẫu nhiên máy chủ sinh cho từng câu hỏi.',
  app_mentor_credits: 'Mã ngẫu nhiên máy chủ sinh cho từng lần cộng.',
  app_mentor_issues: 'Mã ngẫu nhiên máy chủ sinh cho từng sự cố.',
  app_reports: 'Mã do app sinh: gửi lại không thành hai phản ánh.',
  app_assist_misses: 'Mã do app sinh: gửi lại không thành hai dòng.',
  app_settings: 'Mỗi cài đặt một dòng nên lấy luôn tên.',
  app_cache: 'Mỗi bộ đếm một dòng nên lấy luôn tên.',
  app_migrations: 'Mỗi file nâng cấp chạy đúng một lần nên lấy luôn tên file.'
};

export const VI_SAO = {
  app_courses: { id: 'Để bài học, đề và khóa học viên đã mua trỏ tới', pos: 'Để đội soạn bài kéo thả thứ tự khóa', exam: 'Để đếm và nhóm khóa theo kỳ thi trong admin', title: 'Để liệt kê khóa mà không phải mở cả cột data', data: 'Mỗi khóa có trang giới thiệu, danh sách buổi khác nhau nên gom một chỗ',
    rev: REV, by_name: NGUOI, updated_at: 'Để biết khóa sửa lần cuối khi nào' },
  app_lessons: { course_id: 'Để biết bài của khóa nào; xóa khóa thì bài xóa theo', id: 'Để nháp, lịch sử và tiến độ học viên trỏ đúng bài', pos: 'Để đổi thứ tự bài mà không phải đổi mã', no: 'Để hiện số buổi trong kết quả tìm câu hỏi', title: 'Để tìm và liệt kê bài mà không mở cả cột data', data: 'Để thêm trường mới cho bài mà không phải thêm cột',
    rev: REV, by_name: 'Để biết bài nào đã sửa tay, lần kéo OLMS sau không đè', updated_at: LUC_SUA },
  app_lesson_parts: { course_id: 'Cùng lesson_id chỉ đúng một bài học', lesson_id: 'Cùng course_id chỉ đúng một bài học', pos: 'Để xếp thứ tự phần, cũng là thứ câu hỏi trỏ tới', name: 'Định dùng để tìm, liệt kê phần', title: 'Định dùng để tìm, liệt kê phần', data: 'Mỗi loại phần cần thông tin khác nhau' },
  app_questions: { id: 'Để mỗi dòng có một khóa chính', course_id: 'Để ghép câu vào đúng phần của bài học', lesson_id: 'Để ghép câu vào đúng phần của bài học', part: 'Để ghép câu vào đúng phần của bài học', test_loai: 'Để ghép câu vào đúng đề', test_id: 'Để ghép câu vào đúng đề',
    duong: 'Đề có nhiều tầng (phần, bài đọc, nhóm câu), cần nhớ câu ở tầng nào để ghép lại đúng', pos: 'Để giữ đúng thứ tự câu', kind: 'Để biết câu thuộc dạng nào khi tìm trong admin', chu: 'Để tìm câu theo chữ mà không phải đọc hết cột data', data: 'Hơn 30 dạng câu, mỗi dạng một bộ trường, tách cột thì gần như toàn ô trống' },
  app_tests: { loai: 'Hai loại đề có cấu trúc khác nhau mà dùng chung một bảng', id: 'Để câu hỏi và kết quả làm bài trỏ tới', pos: 'Để đội soạn bài kéo thả thứ tự đề', exam: 'Để chia 3 kho đề VSTEP, TOEIC, APTIS', skill: 'Để đếm và lọc đề theo kỹ năng', course_id: 'Định dùng để biết đề đi cùng khóa nào', title: 'Để tìm và liệt kê đề mà không mở cả cột data', data: 'Đề từng kỳ thi có cấu trúc rất khác nhau',
    rev: REV, by_name: NGUOI, updated_at: LUC_SUA },
  app_lessons_mo_coi: { course_id: 'Để biết trước đó bài thuộc khóa nào', id: 'Chép từ app_lessons', pos: 'Chép từ app_lessons', no: 'Chép từ app_lessons', title: 'Chép từ app_lessons', data: 'Để lấy lại được nội dung bài', rev: 'Chép từ app_lessons', by_name: 'Chép từ app_lessons', updated_at: 'Chép từ app_lessons', luc: 'Để biết bài bị tách ra lúc nào' },

  app_content_versions: { id: 'Để khóa, bài, đề ghi lại mình đổi ở bản nào', data: 'Lưu trọn bộ nên quay lại bản cũ chỉ cần chép lại', note: 'Để nhận ra bản cần quay lại', by_name: NGUOI, created_at: 'Để chọn bản cũ theo ngày giờ' },
  app_content_log: { id: 'Để biết lần sửa nào trước, lần nào sau', version_id: 'Để gom các mục đổi trong cùng một lần xuất bản', u: 'Để xem lịch sử của riêng một bài, một đề', truoc: 'Để khôi phục về trước lần sửa đó', sau: 'Để biết mục mới thêm hay đã xóa, và lấy tên mục' },
  app_content_drafts: { u: 'Để cả đội mở cùng một nháp của mục đó', data: 'Để soạn dở vẫn lưu được mà học viên chưa thấy', v: 'Để báo khi hai người cùng sửa một mục', by_name: 'Để biết ai đang sửa mục này', updated_at: 'Để xếp nháp mới sửa lên đầu' },
  app_content_packs: { ten: 'Để app chỉ tải gói của khóa đang học', rev: 'Để trình duyệt giữ gói lâu mà vẫn nhận bản mới', body: 'Để gửi thẳng cho app, không phải ghép lại hàng nghìn câu', created_at: 'Để biết gói dựng lúc nào khi dò lỗi' },
  app_content_src: { u: 'Để so từng mục giữa file nguồn và database', bam: 'Để biết nguồn hay database vừa đổi mà không so cả nội dung', file: 'Để chép bài từ database ngược về đúng file', moi: 'Để nhắc đội soạn bài xem lại mục có bản mới', at: 'Để biết lần nhập gần nhất khi dò lỗi' },

  app_accounts: { id: 'Để bảng khác nối tới một mã không bao giờ đổi', phone: 'Là tên đăng nhập của học viên', pass_hash: 'Để kiểm mật khẩu mà không ai đọc được mật khẩu thật', temp_hash: 'Để cấp lại khi học viên quên, mật khẩu cũ vẫn dùng được tới khi vào bằng mật khẩu tạm', temp_at: 'Để mật khẩu tạm hết hạn sau 24 giờ', temp_used_at: 'Để nhắc đổi mật khẩu; sau 3 ngày chỉ máy đang dùng còn vào được',
    devices: 'Để máy quen không bị khóa khi người lạ dò sai mật khẩu', owned: 'Để nhân viên xem nhanh khi cấp khóa', rev: 'Để máy cũ không ghi đè lên bài vừa học ở máy khác', data: 'Để đổi máy vẫn còn tiến độ học', created_at: 'Để biết học viên vào từ khi nào', updated_at: 'Để biết lần đồng bộ gần nhất' },
  app_profiles: { id: 'Để nối 1 - 1 với tài khoản', name: 'Để nhân viên thấy tên khi cấp khóa, cấp mật khẩu', call_name: 'Để app gọi tên học viên', full_name: 'Để điền sẵn vào đơn và đăng ký thi', contact_phone: 'Để app điền sẵn vào đơn mua, form đăng ký thi', email: 'Để app điền sẵn vào đơn mua, form đăng ký thi. App chưa tự gửi email',
    exam_date: 'Để tính học kịp ngày thi hay không', goals: 'Để dựng lộ trình tới đúng trình độ', updated_at: 'Để biết hồ sơ nào còn phải tách từ dữ liệu cũ' },
  app_account_grants: { id: 'Để thu lại đúng lượt cấp nhầm', account_id: 'Để nối đúng tài khoản dù sau này đổi số', phone: 'Để cấp trước cho người chưa có tài khoản', exam: 'Để mở đúng gói kỳ thi', months: 'Để tính hạn học', mentor_days: 'Để cộng ngày Mentor, có thể cấp riêng không kèm khóa', reason: 'Để sau này biết vì sao cấp miễn phí', by_name: NGUOI, created_at: 'Để xếp lịch sử cấp', received_at: 'Đã nhận thì không thu lại được nữa' },
  app_orders: { id: 'Để app của học viên hỏi đúng đơn mình', token_hash: 'Để người khác biết mã đơn cũng không xem được đơn', status: 'Để app biết lúc nào mở khóa', total: 'Để so với số tiền ngân hàng báo về', ref: 'Để nhân viên dò đơn trong sao kê', name: 'Để đối chiếu với người chuyển tiền', phone: 'Để liên hệ và tìm đơn theo số', email: 'Để trung tâm gửi biên nhận. App chưa tự gửi email', what: 'Để nhân viên biết đơn mua gì',
    got: 'Để báo học viên còn thiếu bao nhiêu, hoặc nhớ số cần hoàn', why: 'Để học viên biết vì sao đơn bị hủy', refunded: 'Để biết đã trả lại đủ chưa', refund_by: 'Để đối soát tiền hoàn', done_by: 'Để đối soát, và phân biệt học viên tự hủy với trung tâm hủy', created_at: 'Để xếp đơn mới lên đầu', said_at: 'Để nhân viên ưu tiên đơn đã báo chuyển', lack_at: 'Để biết học viên đã chuyển nốt sau lúc báo thiếu chưa', done_at: 'Để đối soát theo ngày', refund_at: 'Để đối soát tiền hoàn theo ngày' },

  app_exam_regs: { id: 'Để học viên và trung tâm mở đúng hồ sơ', owner: CHU_HV, exam: 'Để biết đăng ký kỳ thi nào', status: 'Để biết hồ sơ đang ở bước nào', id_no_enc: 'Tách riêng và mã hóa để lộ database cũng không lộ số giấy tờ', data: 'Để thêm ô trong form đăng ký mà không phải thêm cột', created_at: 'Để xếp theo thứ tự gửi', updated_at: 'Để tự xóa sau 12 tháng' },
  app_homework: { id: 'Để ảnh và lượt chấm trỏ đúng bài', kind: 'Để tách bài cần chấm với tài liệu chỉ để biết đã nhận', owner: CHU_HV, graded_at: 'Để lấy riêng bài chưa chấm', data: 'Giữ cả bài làm, điểm và các lần chấm trước', created_at: 'Để xếp bài mới lên đầu, xóa bài quá 12 tháng' },
  app_homework_images: { homework_id: 'Để biết ảnh của bài nào; xóa bài thì ảnh xóa theo', n: 'Để giữ thứ tự ảnh', img: 'Tách khỏi app_homework để danh sách bài tải nhẹ' },

  app_mentor_entries: { id: 'Để máy học viên và máy Mentor nói về cùng một lượt', day: 'Để lấy nhanh hàng chờ hôm nay', owner: CHU_HV, status: 'Để lọc lượt đã xong, đã bỏ', room: 'Định dùng để lọc lượt theo phòng', data: 'Để dữ liệu giống hệt bản chạy trên Google Sheet', at: 'Để ai vào trước gọi trước' },
  app_mentor_asks: { id: 'Để Mentor trả lời đúng câu', owner: CHU_HV, status: 'Để lấy riêng câu chưa trả lời', data: 'Gom cả câu hỏi, trả lời, câu hỏi thêm', at: 'Để trả lời câu cũ trước' },
  app_mentor_credits: { id: 'Để mỗi lần cộng là một dòng riêng', owner: 'Để cộng đúng học viên', entry: 'Định dùng để biết bù cho lượt gặp nào', data: 'Giữ lý do để đối chiếu khi học viên hỏi', at: 'Để lấy lần cộng gần nhất' },
  app_mentor_issues: { id: 'Để đánh dấu đúng sự cố đã xử lý', status: 'Định dùng để lọc sự cố chưa xử lý', data: 'Mỗi loại sự cố kèm thông tin khác nhau', at: 'Để lấy sự cố mới nhất' },

  app_reports: { id: 'Để cập nhật đúng phản ánh', status: 'Định dùng để lọc phản ánh chưa sửa', data: 'Giữ đường dẫn tới đúng câu bị báo sai', at: 'Để giữ 500 dòng mới nhất' },
  app_assist_misses: { id: 'Để xóa đúng dòng đã bổ sung kiến thức', q: 'Là câu cần bổ sung vào Thư viện kiến thức', why: 'Để biết cần viết thêm, sửa lại hay chuyển người thật', answer: 'Để thấy trợ lý trả lời lệch chỗ nào', who: 'Khách và học viên cần câu trả lời khác nhau', page: 'Để hiểu câu hỏi trong ngữ cảnh', n: 'Để bổ sung câu nhiều người hỏi trước', at: 'Để giữ 500 dòng mới nhất' },
  app_settings: { key: 'Để đọc đúng cài đặt cần dùng', value: 'Để đổi cài đặt mà không phải sửa code', updated_at: 'Để biết cài đặt đổi lúc nào khi dò lỗi' },
  app_cache: { key: 'Để mỗi số điện thoại, mỗi máy có bộ đếm riêng', value: 'Để chặn dò mật khẩu, gửi dồn', expires_at: 'Để bộ đếm tự về 0' },
  app_migrations: { name: 'Để file nào chạy rồi thì không chạy lại', sum: 'Để báo khi có người sửa file đã chạy', at: 'Để biết database lên phiên bản này khi nào', so: 'Để chặn hai file trùng số phiên bản', ms: 'Để biết lần nâng cấp nào chậm', app_v: 'Để lần ra bản app đã nâng cấp khi có lỗi' }
};

export const CO = {
  'app_courses.title': ['trung', 'Chép từ data mỗi lần xuất bản'], 'app_courses.exam': ['xem', 'Chép từ data, là chữ tự do. Chưa có bảng kỳ thi nên database không chặn gõ sai'], 'app_courses.rev': NGAM_REV, 'app_courses.by_name': ['thua', 'App chỉ ghi, không chỗ nào đọc'], 'app_courses.updated_at': ['thua', 'App chỉ ghi, không chỗ nào đọc'],
  'app_lessons.no': ['trung', 'Chép từ data mỗi lần xuất bản'], 'app_lessons.title': ['trung', 'Chép từ data mỗi lần xuất bản'], 'app_lessons.rev': NGAM_REV,
  'app_lessons.by_name': ['xem', 'Vừa là tên người, vừa dùng chữ nguon làm dấu bài chưa sửa tay. Nên tách thành cột riêng'],
  'app_lesson_parts.pos': ['xem', 'Số thứ tự làm khóa chính: chèn một phần vào giữa thì các phần sau đổi khóa'], 'app_lesson_parts.name': ['thua', 'Chép từ data, app chỉ ghi, không chỗ nào đọc'], 'app_lesson_parts.title': ['thua', 'Chép từ data, app chỉ ghi, không chỗ nào đọc'],
  'app_questions.id': ['xem', 'Đổi mỗi lần xuất bản bài, vì câu được xóa rồi ghi lại. Không dùng để trỏ tới câu được'], 'app_questions.kind': ['trung', 'data.kind cũng giữ giá trị này. Câu của đề gần như luôn trống, nên kho đề không lọc được theo dạng câu'], 'app_questions.chu': ['trung', 'Gom từ data, chỉ để tìm nhanh'], 'app_questions.duong': ['xem', 'Cấu trúc đề nằm trong một chuỗi chữ, database không kiểm được'],
  'app_tests.exam': ['xem', 'Là chữ tự do. Đề không ghi kỳ thi, mã khóa cũng không cho biết, thì tự vào kho VSTEP'], 'app_tests.course_id': ['thua', 'Trỏ ngầm tới app_courses.id, trùng data.course. App chỉ ghi, không chỗ nào đọc'], 'app_tests.title': ['trung', 'Chép từ data mỗi lần xuất bản'], 'app_tests.skill': ['trung', 'Chép từ data mỗi lần xuất bản'], 'app_tests.rev': NGAM_REV, 'app_tests.by_name': ['thua', 'App chỉ ghi, không chỗ nào đọc'],
  'app_lessons_mo_coi.course_id': ['thua', 'App không đọc bảng này. Database thật cũng trống thì bỏ được'],

  'app_content_versions.data': ['xem', 'Giá, chữ, tour, cài đặt nằm chung một ô: đổi một giá là chép lại cả bộ'], 'app_content_versions.by_name': NHAN_VIEN,
  'app_content_log.version_id': ['xem', 'Chỉ giữ 50 bản xuất bản, nên lịch sử sửa bài cũ hơn cũng bị xóa theo'], 'app_content_log.u': ['ngam', 'Mã ghép bằng chữ, database không kiểm mục đó có thật không'],
  'app_content_drafts.u': ['ngam', 'Mã ghép bằng chữ, vì nháp có thể là bài chưa có trong kho'], 'app_content_drafts.by_name': NHAN_VIEN,
  'app_content_packs.body': ['trung', 'Dựng từ khóa, bài, đề. Cố ý, để app tải nhanh'], 'app_content_packs.rev': NGAM_REV, 'app_content_packs.ten': ['ngam', 'Mã khóa nằm trong tên gói, database không kiểm khóa đó có thật không'], 'app_content_packs.created_at': ['thua', 'App chỉ ghi, không chỗ nào đọc'], 'app_content_src.u': ['ngam', 'Mã ghép bằng chữ, không khai khóa ngoại được'], 'app_content_src.at': ['thua', 'App chỉ ghi, không chỗ nào đọc'],

  'app_accounts.id': ['xem', 'Khóa ngoại hai chiều với app_profiles, để tài khoản nào cũng phải có hồ sơ'], 'app_accounts.devices': ['xem', 'Danh sách nằm trong một ô, không biết máy nào vào lúc nào'], 'app_accounts.owned': ['trung', 'Ghi lại từ data, chỉ để người đọc'],
  'app_accounts.data': ['xem', 'Khóa đã mua, hạn học, tiến độ nằm chung một ô, có khi nén. Không tra được ai có khóa nào, khi nào hết hạn'],
  'app_profiles.name': ['xem', 'Có ba cột tên: name, call_name, full_name. Có thể gộp còn hai'], 'app_profiles.goals': ['xem', 'Mỗi kỳ thi một mục tiêu nằm chung một ô, khó thống kê'],
  'app_account_grants.phone': ['ngam', 'Khi account_id trống thì tìm tài khoản bằng số này. Có account_id rồi thì số này thừa'], 'app_account_grants.by_name': NHAN_VIEN,
  'app_orders.id': ['ngam', 'Chỉ nối với tài khoản nhờ mã đơn nằm trong app_accounts.data. Bảng chưa có account_id'], 'app_orders.total': ['xem', 'Chưa nối với bảng giá, bảng chi tiết đơn'], 'app_orders.what': ['xem', 'Món mua ghi bằng một câu chữ, chưa có bảng chi tiết đơn nên không thống kê được bán gì'], 'app_orders.phone': ['ngam', 'Có thể trùng số đăng nhập nhưng không nối với app_accounts'], 'app_orders.done_by': NHAN_VIEN, 'app_orders.refund_by': NHAN_VIEN, 'app_orders.got': ['xem', 'Về 0 khi xác nhận đủ tiền hoặc hoàn xong, nên không còn dấu các lần chuyển'],

  'app_exam_regs.owner': NGAM_HV, 'app_exam_regs.exam': ['trung', 'data.exam cũng giữ giá trị này, ghi cùng lúc'], 'app_exam_regs.status': ['trung', TT_TRUNG], 'app_exam_regs.data': ['xem', 'Họ tên, ngày sinh, địa chỉ nằm trong này, chưa có cột riêng'],
  'app_homework.owner': NGAM_HV, 'app_homework.kind': ['trung', 'data.k cũng giữ giá trị này'], 'app_homework.graded_at': ['trung', 'data.gat cũng giữ giá trị này'], 'app_homework.data': ['ngam', 'Mã khóa, mã bài học nằm trong này, không nối với app_lessons'], 'app_homework.created_at': ['xem', 'Tên là lúc tạo nhưng thật ra là lần nộp gần nhất'], 'app_homework_images.img': ['xem', 'Ảnh nằm thẳng trong database, nhiều bài nộp thì database phình nhanh'],

  'app_mentor_entries.owner': NGAM_HV, 'app_mentor_entries.status': ['trung', TT_TRUNG], 'app_mentor_entries.room': ['thua', 'data.room đã giữ. Cột này chỉ ghi, không chỗ nào đọc'], 'app_mentor_entries.day': ['trung', 'data.day cũng giữ giá trị này'], 'app_mentor_entries.data': ['xem', 'Mentor nào phụ trách chỉ có trong này, vì chưa có bảng Mentor'],
  'app_mentor_asks.owner': NGAM_HV, 'app_mentor_asks.status': ['trung', TT_TRUNG], 'app_mentor_credits.owner': NGAM_HV, 'app_mentor_credits.entry': ['thua', 'Trỏ ngầm tới app_mentor_entries.id. App chỉ ghi, khi cần thì đọc data.entry.'],
  'app_mentor_issues.status': ['thua', 'data.st đã giữ. Cột này chỉ ghi, không chỗ nào đọc'],
  'app_reports.data': ['xem', 'Người báo nằm trong này, không nối với tài khoản'], 'app_reports.status': ['thua', 'data.status đã giữ. Cột này chỉ ghi, không chỗ nào đọc'],
  'app_settings.value': ['xem', 'Danh sách Mentor, phòng Zoom nằm trong chuỗi chữ này. Mentor nên có bảng riêng'], 'app_settings.updated_at': ['thua', 'App chỉ ghi, không chỗ nào đọc'],
  'app_migrations.so': ['trung', 'Database tự tính từ name']
};

/* Những điểm đụng tới cấu trúc, xếp theo mức ảnh hưởng: [tiêu đề, đang ra sao, có thể đổi thế nào] */
export const BAN = [
  ['Khóa đã mua chưa có bảng riêng', 'Khóa đã mua, hạn học nằm chung ô app_accounts.data với tiến độ. Không tra được ai đang có khóa nào, khi nào hết hạn.', 'Tách bảng khóa đã mua: mỗi khóa của một học viên một dòng, có ngày hết hạn, máy chủ ghi khi đơn được xác nhận hoặc khi trung tâm cấp.'],
  ['Đơn hàng không nối với tài khoản', 'app_orders chỉ có số điện thoại người mua, có thể khác số đăng nhập. Món mua là một câu chữ.', 'Thêm account_id và bảng chi tiết đơn.'],
  ['Mentor, bài nộp, đăng ký thi không nối với tài khoản', 'Năm bảng dùng cột owner, là mã ẩn danh app tự sinh cho từng học viên.', 'Thêm account_id cho năm bảng. Khách chưa đăng nhập thì để trống.'],
  ['Chưa có bảng Mentor và bảng nhân viên', 'Danh sách Mentor nằm trong một chuỗi chữ ở app_settings. Người xác nhận tiền, người cấp khóa là tên gõ tay.', 'Thêm bảng Mentor, bảng nhân viên, rồi nối các cột người làm vào đó.'],
  ['Câu hỏi không có mã cố định', 'Mỗi lần xuất bản một bài, các câu của bài được xóa rồi ghi lại nên app_questions.id đổi.', 'Cho mỗi câu một mã cố định. Cần khi muốn thống kê câu nào học viên hay sai.'],
  ['Kỳ thi chỉ là chữ', 'VSTEP, APTIS, TOEIC ghi bằng chữ ở app_courses, app_tests, app_exam_regs, app_account_grants. Gõ sai database vẫn nhận.', 'Thêm bảng kỳ thi và khai khóa ngoại.'],
  ['Nhiều cột chép lại giá trị đã có trong data', 'Ở các bảng Mentor, bài nộp, đăng ký thi, hầu hết cột là bản chép từ data để lọc và xếp. Có cột ghi mà không chỗ nào đọc.', 'Bỏ các cột có nhãn Không dùng. Bỏ bảng app_lessons_mo_coi sau khi kiểm database thật cũng trống.'],
  ['Tên cột lẫn tiếng Anh và tiếng Việt', 'Có title, created_at, và có loai, duong, chu, bam, truoc, sau. Thời điểm chỗ ghi at, chỗ ghi created_at.', 'Làm cuối cùng hoặc không làm: phải sửa nhiều code mà học viên không thấy gì khác.']
];
