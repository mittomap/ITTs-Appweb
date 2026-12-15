/* SINH TỰ ĐỘNG từ admin cũ bằng npm run sync (scripts/sync-schema.mjs). Không sửa tay. */
/* Cấu trúc menu và các mục của trang quản trị. Mỗi mục là một trang:
   - id là khóa dữ liệu (COURSES...): trang sửa chung cho khóa đó (bảng / biểu mẫu tự sinh theo dữ liệu)
   - có keys: trang gộp nhiều khóa dữ liệu
   - id khác (dash, publish...): trang riêng, khai báo ở components/pages/Router.tsx */
import type { IconName } from '@/components/ui/icons';

export interface SectionItem {
  id: string;
  name: string;
  ic?: IconName;
  desc?: string;
  /** Cột hiện ở bảng danh sách */
  cols?: string[];
  /** Tên một mục, dùng ở nút “Thêm …” */
  one?: string;
  /** Trường phân loại: nút Thêm tách theo giá trị của trường này */
  disc?: string;
  /** Trang gộp nhiều khóa dữ liệu */
  keys?: string[];
  /** Ẩn khỏi menu (vẫn mở được bằng link) */
  hidden?: boolean;
  /** Link riêng thay cho link mặc định */
  href?: string;
}
export interface SectionGroup { g: string; ic?: IconName; hidden?: boolean; items: SectionItem[] }

export const SECTIONS: SectionGroup[] = [
    { g: 'Tổng quan', items: [{ id: 'dash', name: 'Bảng điều khiển', ic: 'dash' }, { id: 'guide', name: 'Hướng dẫn sử dụng', ic: 'help' }, { id: 'sotay', name: 'Sổ tay bằng ảnh', ic: 'guide' }, { id: 'reports', name: 'Phản ánh của học viên', ic: 'flag' }, { id: 'consults', name: 'Yêu cầu tư vấn', ic: 'chat' }, { id: 'pace', name: 'Nội dung cần xem lại', ic: 'pace' }] },
    { g: 'Soạn nội dung', ic: 'edit', items: [
      { id: 'soan-kh', name: 'Khóa học & buổi học', ic: 'course', href: '/soan/khoa-hoc' },
      { id: 'soan-lt', name: 'Luyện tập', ic: 'test', href: '/soan/luyen-tap' },
      { id: 'soan-tt', name: 'Thi thử', ic: 'test', href: '/soan/thi-thu' },
      { id: 'QTYPES', name: 'Dạng câu hỏi', ic: 'test', desc: 'Tên dạng câu và mẹo hiện cạnh lời giải thích, dùng để thống kê điểm yếu.', cols: ['name', 'skill', 'tip'], one: 'dạng câu' }
    ] },
    { g: 'Thông tin khóa & kỳ thi', ic: 'course', items: [
      { id: 'COURSES', name: 'Khóa học', desc: 'Các khóa hiển thị ở trang Khóa học: tên, mục tiêu, số buổi. Giá khóa lấy theo Gói App tự học.', cols: ['id', 'exam', 'targetName', 'sessions'], one: 'khóa học' },
      { id: 'COURSE_INFO', name: 'Giới thiệu khóa', desc: 'Trang giới thiệu từng khóa: dành cho ai, trọng tâm, học xong làm được gì, tài liệu, mốc kiểm tra.', cols: ['name', 'from', 'to'], one: 'khóa' },
      /* Lộ trình, nội dung buổi, đề luyện tập, đề thi thử: soạn ở trình soạn trực quan (#/soan). Giữ mục ẩn để link cũ và kết quả tìm kiếm chuyển thẳng sang đúng chỗ trong trình soạn. */
      { id: 'SYLLABUS', hidden: true, href: '/soan/khoa-hoc', name: 'Lộ trình buổi học', desc: 'Danh sách buổi của từng khóa, gồm cả các buổi đang cập nhật nội dung.', one: 'lộ trình' },
      { id: 'VSTEP_SESSIONS', hidden: true, href: '/soan/khoa-hoc', name: 'Nội dung buổi học', desc: 'Nội dung chi tiết từng buổi: 5 phần, từng hoạt động, đáp án và giải thích, phần tự đánh giá.', cols: ['no', 'title', 'sub', 'mins'], one: 'buổi học' },
      { id: 'examinfo', name: 'Thông tin kỳ thi', desc: 'Tên kỳ thi, lộ trình khóa theo kỳ thi, cấu trúc đề VSTEP, bảng quy đổi điểm, màu theo trình độ.', keys: ['EXAMS', 'PATHS', 'VSTEP_FORMAT', 'APTIS_FORMAT', 'VSTEP_LEVELS', 'LEVEL_COLORS'] }
    ] },
    { g: 'Luyện tập & thi thử', ic: 'test', hidden: true, items: [
      { id: 'PRACTICE', hidden: true, href: '/soan/luyen-tap', name: 'Đề luyện tập', desc: 'Đề rút gọn theo kỹ năng ở mục Luyện tập: bài đọc, lời nghe, câu hỏi, đáp án, giải thích, bài mẫu.', cols: ['id', 'skill', 'title', 'level', 'mins'], one: 'đề', disc: 'skill' },
      { id: 'MOCKS', hidden: true, href: '/soan/thi-thu', name: 'Đề thi thử', desc: 'Đề thi thử đủ 4 kỹ năng ở mục Thi thử.', cols: ['id', 'no', 'title', 'theme'], one: 'đề thi thử' }
    ] },
    { g: 'Từ vựng', ic: 'vocab', items: [
      { id: 'VTOPICS', name: 'Bộ sưu tập từ vựng', desc: 'Các topic trong module Bộ sưu tập từ vựng: ảnh bìa, màu, danh sách từ đầy đủ.', cols: ['id', 'name', 'vi', 'level'], one: 'topic' },
      { id: 'VOCAB_TOPICS', name: 'Từ theo chủ đề', desc: 'Từ vựng theo chủ đề trong Sổ tay và bài chép.', one: 'chủ đề' },
      { id: 'flash', name: 'Hình flashcard', desc: 'Hình cho từng từ trên flashcard. Từ không có hình riêng dùng hình và màu của chủ đề.', keys: ['WORD_PIC', 'TOPIC_ART', 'POS'] }
    ] },
    { g: 'Module luyện kỹ năng', ic: 'module', items: [
      { id: 'MODULES', name: 'Danh sách module', desc: 'Tên, mô tả, giá và số bài dùng thử của từng module.', cols: ['price', 'trial', 'unit', 'desc'], one: 'module' },
      { id: 'PIC_SETS', name: 'Nhìn tranh gõ từ', desc: 'Các bộ hình và từ của module Nhìn tranh gõ từ vựng.', cols: ['id', 'name'], one: 'bộ từ' },
      { id: 'SHADOW', name: 'Shadowing', desc: 'Các bài nói theo câu mẫu.', cols: ['id', 'name', 'lv'], one: 'bài' },
      { id: 'PHRASES', name: 'Câu mẫu Writing', desc: 'Nhóm câu mẫu và bài ghép câu.', cols: ['id', 'name', 'use'], one: 'nhóm câu' },
      { id: 'COPY_EXTRA', name: 'Bài chép mẫu', desc: 'Đoạn mẫu bổ sung cho Luyện gõ nhanh và Nghe chép chính tả.', cols: ['lv', 'title'], one: 'bài chép' }
    ] },
    { g: 'Gói & giá', ic: 'price', items: [
      { id: 'APP_PLANS', name: 'Gói App tự học', desc: 'Giá bán khóa học: mua khóa là mua gói App 6 hoặc 12 tháng cho khóa đó. Gói có Mentor là Combo Toàn diện.', cols: ['id', 'name', 'months', 'price'], one: 'gói' },
      { id: 'mentor', name: 'Mentor', desc: 'Gói mentor theo buổi và theo tháng.', keys: ['MENTOR_PRICE', 'MENTOR', 'MENTOR_MONTHLY'] },
      { id: 'PROMOS', name: 'Mã giới thiệu', desc: 'Mã học viên nhập ở trang thanh toán (không phân biệt hoa thường). Giảm % là phần trăm tổng đơn (100 = đơn 0đ, bỏ qua bước thanh toán); Giảm thêm là số tiền trừ thêm. Hạn dùng dạng năm-tháng-ngày, để trống là không hạn. Tắt “Đang nhận mã” để ngừng.', cols: ['code', 'name', 'pct', 'amount', 'until', 'active'], one: 'mã' },
      { id: 'UPSELL', name: 'Gợi ý & ưu đãi khóa thêm', desc: 'Hai việc mời học viên học tiếp. (1) Gợi ý: mục Khóa học khác đưa các khóa gợi ý lên đầu, có nhãn và lý do ngắn (mặc định là các khóa còn lại trong lộ trình). (2) Ưu đãi: học viên đã có ít nhất 1 khóa thấy ở trang Khóa học, cạnh các khóa đã sở hữu, một thẻ mời mua thêm 1 khóa với giá giảm (viền nét đứt đỏ, giá gạch, khác hẳn thẻ đã mua). Bấm mua đi vào trang thanh toán với giá đã giảm. Giảm áp cho gói App tự học khi mua mới, không áp cho Combo có Mentor và khi gia hạn. Thẻ có đồng hồ đếm ngược: hết giờ thì thẻ ẩn và không còn giảm giá. Khóa mời mua để “Tự chọn” thì app lấy khóa tiếp theo trong lộ trình của kỳ thi học viên đang học. {khoa} = tên khóa, {pct} = mức giảm.' },
      { id: 'EARLY', name: 'Early bird', desc: 'Ưu đãi chung cho mọi người trong một khung giờ: gói App tự học mua mới có giá ưu đãi (0 = miễn phí). Không áp cho Combo có Mentor và khi gia hạn. Chọn giờ bắt đầu và số giờ diễn ra rồi bật Đang chạy, xuất bản. Đúng giờ thì Trang chủ, trang Khóa học và trang thanh toán của app, cùng website giới thiệu, tự hiện dải Early bird có đồng hồ đếm ngược; hết giờ tự ẩn và về giá thường. {gia} = giá ưu đãi, {gio} = số giờ.' },
      { id: 'CONSULT', name: 'Được tư vấn trước', desc: 'Lựa chọn đầu tiên trong hộp Mua thêm của app (gia hạn, Mentor, Module) cho học viên chưa muốn chọn gói. Chọn nó thì nút Thanh toán thành nút gửi họ tên, số điện thoại (Zalo) và câu hỏi cho trung tâm. Yêu cầu gửi về mục Yêu cầu tư vấn. Tắt “Đang dùng” để ẩn lựa chọn này.' },
      { id: 'pricing', name: 'Giá module & tài khoản mẫu', desc: 'Giá module mặc định, mức giảm khi mua từ 2 module, khóa chính của tài khoản mẫu.', keys: ['MODULE_PRICE', 'MODULE_OFF', 'MAIN_COURSE'] }
    ] },
    { g: 'Đăng ký thi', ic: 'reg', items: [
      { id: 'examregs', name: 'Hồ sơ đăng ký thi', ic: 'reg' },
      { id: 'EXAM_CENTERS', name: 'Đơn vị tổ chức thi', desc: 'Đơn vị tổ chức thi VSTEP, APTIS: địa chỉ, lệ phí, bài thi, yêu cầu hồ sơ, hạn nộp, nguồn lịch và ngày cập nhật. Lịch đổi thường xuyên: cập nhật ngày ở mục “Ngày cập nhật” mỗi lần đối chiếu nguồn.', cols: ['id', 'exam', 'name', 'city', 'updated'], one: 'đơn vị', disc: 'exam' },
      { id: 'EXAM_SESSIONS', name: 'Lịch thi', desc: 'Các đợt thi học viên chọn khi đăng ký. Ngày dạng năm-tháng-ngày (2027-01-16). “Hạn nộp” để trống nếu đơn vị chưa công bố. Đợt đã qua ngày thi tự ẩn với học viên.', cols: ['center', 'date', 'date2', 'close', 'note'], one: 'đợt thi' }
    ] },
    { g: 'Bạn đồng hành', ic: 'buddy', items: [
      { id: 'BUDDIES', name: 'Tính cách & câu thoại', desc: 'Tên, phong cách, màu và câu thoại của các bé trong bài học (khi đúng, khi sai, combo...) và ở Nhà tiên tri (theo mức tỷ lệ đậu). Màu chính: tên và thẻ của bé. Màu nhấn toàn trang: khi học viên chọn bé này, nút chính, mục đang chọn, liên kết và khung chào Trang chủ đổi sang màu này; app tự chỉnh đậm nhạt để chữ luôn dễ đọc (tương phản AA), ô xem trước cho thấy màu thật sẽ dùng.', cols: ['name', 'style', 'color', 'accent'], one: 'bé' },
      { id: 'BUBBLES', name: 'Lời nhắn theo ngữ cảnh', desc: 'Câu hiện ở bong bóng góc phải, theo tình huống, trang đang mở và giờ trong ngày.', one: 'tình huống' }

    ] },
    { g: 'Hướng dẫn học viên', ic: 'buddy', items: [
      { id: 'TOUR', name: 'Tour hướng dẫn', desc: 'Bấm “Xem thử” để mở app và chạy ngay tour của trang đó (dùng bản nháp trên máy này). Các bước bé dẫn học viên làm quen app. Tour Trang chủ là tour chính (nên giữ khoảng 7–8 bước), tự chạy lần đầu vào app; Danh sách khóa học, Trang một khóa học, Trong buổi học, Luyện tập, Thi thử có tour ngắn 2–3 bước, tự chạy lần đầu vào trang đó. Nút dấu hỏi trên thanh trên cùng mở lại tour của trang đang xem. Mỗi bước chọn trang, chỗ chỉ vào, tiêu đề, lời ngắn (1–2 câu) và biểu cảm của bé; tắt “Đang dùng” để ẩn bước. {be} = tên bé đang chọn, {pct} = mốc mở khóa buổi sau. Chỗ không có trên màn hình của học viên (vd. menu Tiến độ trên điện thoại) thì bước đó tự bỏ qua.', cols: ['title', 'page', 'at', 'on'], one: 'bước' },
      { id: 'HINTS', name: 'Mẹo lần đầu', desc: 'Bấm “Xem thử mẹo” để mở một buổi học như học viên mới. Lần đầu học viên gặp một dạng câu hỏi (mã kind:…) hoặc một loại phần học (mã part:…), bé nói cách làm ngay trên câu đó; nút dấu hỏi cạnh nhãn dạng câu mở lại mẹo. Mã de:… là cách làm từng dạng câu trong đề thi thử: hiện ở màn trước giờ thi và ở nút dấu hỏi trên thanh đề. Lời 1–2 câu, nói cách thao tác. Thêm dạng câu hoặc loại phần mới thì thêm mẹo ở đây với mã tương ứng (bài kiểm tra trước khi đăng bản mới sẽ báo nếu thiếu).', cols: ['name', 'id', 'on'], one: 'mẹo' },
      { id: 'GUIDEBOOK', name: 'Nội dung sổ tay bằng ảnh', desc: 'Chữ của Sổ tay hướng dẫn bằng ảnh (menu Sổ tay hướng dẫn của app, mục Sổ tay bằng ảnh ở trang này): mỗi dòng một trang sổ tay. Các số chú thích là [tiêu đề, lời giải thích, chỗ chỉ trên ảnh]; chỗ chỉ là mã kỹ thuật, không cần sửa. Sửa lời ở đây thì học viên thấy sau khi xuất bản. Thêm trang mới hoặc đổi giao diện thì nhờ người phụ trách kỹ thuật chụp lại ảnh (scripts/guidebook).', cols: ['book', 'chapter', 'title'], one: 'trang' },
      { id: 'GUIDEBOOK_BOOKS', name: 'Tên và lời mở đầu sổ tay', desc: 'Tên, dành cho ai và lời mở đầu của hai cuốn: Sổ tay học viên (hoc-vien) và Sổ tay quản trị (quan-tri).', cols: ['id', 'name', 'who'], one: 'cuốn' },
      { id: 'pitch', name: 'Màn chọn bé lần đầu', href: '/ban-dong-hanh', desc: 'Câu tự giới thiệu của từng bé: sửa ở Bạn đồng hành › Tính cách & câu thoại, ô “Câu tự giới thiệu”.' }
    ] },
    { g: 'Hướng dẫn người quản trị', ic: 'help', items: [
      { id: 'ADMIN_GUIDES', name: 'Sổ tay công việc', desc: 'Các việc hiện ở trang Hướng dẫn sử dụng: nhóm, tên việc, khi nào cần, các bước (mỗi dòng một bước, lời thường), link Mở trang và trang có hướng dẫn để nút “Chỉ tôi làm” chạy. Tắt “Đang dùng” để ẩn một việc.', cols: ['group', 'title', 'tour', 'on'], one: 'việc' },
      { id: 'ADMIN_TOUR', name: 'Hướng dẫn trang quản trị', desc: 'Hướng dẫn cho người quản trị mới (chính trang này). Bảng điều khiển có tour chính, tự chạy lần đầu mở trang quản trị; trình soạn, trang sửa nội dung, Phản ánh, Hồ sơ đăng ký thi, Xuất bản, Nội dung cần xem lại có hướng dẫn ngắn, tự chạy lần đầu mở trang đó. Nút dấu hỏi trên thanh trên cùng mở lại hướng dẫn của trang đang xem. Mỗi bước: Trang, Chỉ vào, Tiêu đề, Lời 1–2 câu, Biểu cảm; tắt “Đang dùng” để ẩn. Chỗ không hiện trên màn hình lúc đó thì bước tự bỏ qua. Bấm “Xem thử” để chạy ngay hướng dẫn của trang đó với nội dung đang sửa (chưa cần lưu).', cols: ['page', 'title', 'at', 'on'], one: 'bước' }
    ] },
    { g: 'Danh hiệu', ic: 'buddy', items: [
      { id: 'COURSE_TITLES', name: 'Bộ sưu tập danh hiệu', desc: 'Danh hiệu học viên sưu tầm khi xong buổi, xong khóa hoặc đạt điểm thi thử. Đủ điều kiện là app hiện màn nhận danh hiệu (pháo giấy, bé chúc mừng, nút đeo và chia sẻ ảnh) ngay sau buổi học hoặc đề thi thử, không bật giữa lúc làm bài. Học viên xem ở Hồ sơ › Danh hiệu, chọn một danh hiệu để đeo cạnh tên. Mỗi danh hiệu: tên, lời chúc, hình (emoji), màu nền huy hiệu, điều kiện và mốc. “Chỉ tính khóa” / “Chỉ tính kỳ thi” để trống là tính mọi khóa. “Cách mở” để trống thì app tự viết theo điều kiện. Mã dùng để lưu danh hiệu đã nhận, hạn chế đổi. Tắt “Đang dùng” để ẩn. Mốc nhắc “còn n buổi nữa là nhận danh hiệu” trên thẻ khóa chỉnh ở Cài đặt app › Quy tắc học.', cols: ['title', 'rule', 'exam', 'on'], one: 'danh hiệu' },
      { id: 'LESSON_RANKS', name: 'Danh hiệu cuối phần', desc: 'Lời nhận xét ở màn cuối mỗi phần học, theo % hoạt động đúng (không sưu tầm, không hiện ở Hồ sơ). Dùng cho mọi phần (từ vựng, ngữ pháp, nói...), nên lời cần hợp với mọi kỹ năng.', cols: ['min', 'title', 'desc'], one: 'danh hiệu' }
    ] },
    { g: 'Cài đặt app', ic: 'sys', items: [
      { id: 'CONTACT', name: 'Thông tin trung tâm', desc: 'Tên công ty, hotline, email, website, các cơ sở. Hiện ở Hồ sơ (mục Liên hệ trung tâm) và ở bước chuyển khoản khi chưa có số tài khoản.' },
      { id: 'RULES', name: 'Quy tắc học & điểm XP', desc: 'Mốc mở khóa phần và buổi, số tim, mục tiêu XP mặc định, lựa chọn số phút học, lượt giữ chuỗi, điểm XP từng việc, trọng số và các mốc của Nhà tiên tri (tỷ lệ đậu ở Trang chủ), bật tắt tài khoản mẫu (dữ liệu demo tự làm mới mỗi ngày).' },
      { id: 'PAYMENT', name: 'Thanh toán', desc: 'Tài khoản nhận chuyển khoản, tiền tố nội dung chuyển khoản, thời gian giữ đơn, các cách thanh toán hiện ở trang thanh toán (tắt “Đang dùng” để ẩn).', cols: ['short', 'name', 'on'], one: 'cách thanh toán' },
      { id: 'uitext', name: 'Chữ trên giao diện', desc: 'Chữ ở trang chủ, nhãn độ khó, lý do phản ánh, mục đích thi trong đơn đăng ký thi.', keys: ['UI_TEXT', 'DIFFS', 'REPORT_REASONS', 'REG_PURPOSES'] }
    ] },
    { g: 'Hệ thống', ic: 'sys', items: [
      { id: 'publish', name: 'Xuất bản & sao lưu', ic: 'sys' },
      { id: 'history', name: 'Lịch sử thay đổi', ic: 'sys' }
    ] }
  ];

export type Section = SectionItem & { g: string };
export const SEC: Record<string, Section> = {};
SECTIONS.forEach((g) => g.items.forEach((s) => { SEC[s.id] = { ...s, g: g.g, ic: s.ic || g.ic }; }));
export const secOfKey = (k: string): Section | undefined => SEC[k] || Object.values(SEC).find((s) => s.keys && s.keys.includes(k));
