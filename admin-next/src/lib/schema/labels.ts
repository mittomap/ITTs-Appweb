/* SINH TỰ ĐỘNG từ admin cũ bằng npm run sync (scripts/sync-schema.mjs). Không sửa tay. */
/* Nhãn tiếng Việt cho trình sửa chung.
   - KEY_NAME: tên khóa dữ liệu; KEY_HELP: lời giải thích dưới tên
   - F: nhãn theo tên trường (dùng chung mọi khóa); KF: nhãn riêng theo khóa (cùng tên trường, nghĩa khác)
   - TUPLES: nhãn cột cho dữ liệu dạng hàng (mảng) theo mẫu đường dẫn; MAPS: chỗ dữ liệu là map (khóa do người dùng đặt) */
import { SECTIONS } from './sections';
type Dict = Record<string, string>;
const QT = ['Câu hỏi', 'Phương án', 'Đáp án đúng', 'Giải thích'];

export const KEY_NAME: Dict = {
    COURSE_SESSIONS: 'Nội dung buổi học các khóa khác', EXAMS: 'Kỳ thi', PATHS: 'Lộ trình khóa theo kỳ thi', VSTEP_FORMAT: 'Cấu trúc đề VSTEP', VSTEP_LEVELS: 'Quy đổi điểm VSTEP', LEVEL_COLORS: 'Màu theo trình độ',
    WORD_PIC: 'Hình riêng theo từ', TOPIC_ART: 'Hình & màu chủ đề', POS: 'Từ loại (viết tắt)',
    MENTOR_PRICE: 'Giá một buổi mentor lẻ', MENTOR: 'Mentor theo buổi', MENTOR_MONTHLY: 'Mentor theo tháng',
    MODULE_PRICE: 'Giá mặc định mỗi module', MODULE_OFF: 'Giảm khi mua từ 2 module',
    MAIN_COURSE: 'Khóa chính của tài khoản mẫu', APTIS_FORMAT: 'Cấu trúc đề APTIS',
    UI_TEXT: 'Trang chủ', DIFFS: 'Nhãn độ khó', REPORT_REASONS: 'Lý do phản ánh', REG_PURPOSES: 'Mục đích thi (đơn đăng ký thi)'
  };

export const KEY_HELP: Dict = {
    MODULE_PRICE: 'Giá gợi ý khi thêm module mới. Giá đang bán của từng module chỉnh ở mục Danh sách module.',
    MODULE_OFF: 'Tỉ lệ, ví dụ 0.1 là giảm 10% tổng tiền khi mua từ 2 module trở lên.',
    MAIN_COURSE: 'Mã khóa, ví dụ vstep-b1.', WORD_PIC: 'Từ (viết thường) → emoji hiện trên flashcard.',
    TOPIC_ART: 'Tên chủ đề hoặc “Buổi n” → hình đại diện và 2 màu nền.', LEVEL_COLORS: 'Trình độ → màu huy hiệu.',
    VSTEP_LEVELS: 'Cột Thang điểm là mốc chấm thật: kết quả thi thử và luyện tập xếp bậc theo số nhỏ nhất ghi ở đây (vd. “6.0 – 8.0” là từ 6.0 trở lên đạt B2).',
    VSTEP_FORMAT: 'Cột Thời gian của Nghe, Đọc, Viết, Nói cũng là giờ làm bài thật của đề thi thử VSTEP (lấy số phút đầu tiên, vd. “~40 phút” là 40 phút).',
    DIFFS: 'Chỉ đổi tên hiển thị. Mã d1, d2, d3 là mã hệ thống, giữ nguyên.'
  };

export const KF: Record<string, Dict> = {
    RULES: { unlockPct: 'Mốc mở khóa (% hoạt động đúng)', hearts: 'Số tim mỗi phần', dailyGoal: 'Mục tiêu XP mặc định mỗi ngày', goalOptions: 'Lựa chọn mục tiêu XP (Hồ sơ)', planMins: 'Lựa chọn số phút học mỗi ngày (Lộ trình)',
      streakShields: 'Lượt giữ chuỗi tặng học viên mới',
      skipBadge: 'Mở trước: nhãn trên thẻ buổi chưa tới lượt · {prev} = buổi nên học trước', skipBtn: 'Mở trước: chữ trên nút cạnh thẻ buổi · {s} = buổi đó', skipTitle: 'Mở trước: tiêu đề hộp hỏi · {s} = buổi/phần định mở',
      skipAsk: 'Mở trước: lời bé nhắc trong hộp hỏi · {s}, {prev}, {pct} = mốc gợi ý, {be} = tên bé', skipOk: 'Mở trước: nút đồng ý mở · {s}', skipBack: 'Mở trước: nút học theo gợi ý · {prev}', skipAll: 'Mở trước: lựa chọn mở toàn bộ khóa', selfYes: 'Tự đánh giá cuối buổi: chữ nút “đã nắm được”', selfNo: 'Tự đánh giá cuối buổi: chữ nút “chưa nắm được”', selfTip: 'Tự đánh giá cuối buổi: nhãn trước gợi ý ôn lại', titleHint: 'Danh hiệu: khóa đã học từ bao nhiêu % số buổi thì thẻ khóa nhắc “còn n buổi nữa là nhận danh hiệu”', demoAccount: 'Tài khoản mẫu: người dùng có sẵn dữ liệu demo đầy đủ (tiến độ, câu sai, kết quả, đơn mua, hồ sơ thi...), tự làm mới mỗi ngày. Tắt khi chạy thật', xp: 'Điểm XP từng việc',
      right: 'Bài học: mỗi hoạt động đúng', combo: 'Bài học: thưởng combo (từ 3 câu đúng liền)', session: 'Xong buổi học', practiceQ: 'Luyện Đọc, Nghe: mỗi câu đúng', practiceSubmit: 'Luyện Viết, Nói: nộp bài',
      drillWrong: 'Luyện theo dạng câu: câu sai vẫn được', drillBonus: 'Luyện nhanh 5 phút: thưởng khi xong', mockQ: 'Thi thử: mỗi câu đúng', mockDone: 'Thi thử: thưởng khi nộp đủ',
      odds: 'Nhà tiên tri: dự đoán tỷ lệ đậu (Trang chủ)', wScore: 'Trọng số: điểm các bài gần đây so với mốc mục tiêu', wProgress: 'Trọng số: tiến độ khóa', wHabit: 'Trọng số: học đều theo lịch (14 ngày gần nhất)', wTime: 'Trọng số: lộ trình kịp trước ngày thi',
      minTests: 'Số bài có chấm điểm tối thiểu để bé dự đoán', recent: 'Lấy bao nhiêu bài gần nhất để tính điểm', lv1: 'Mốc 1 (%): từ đây đổi sang câu thoại mức trung bình', lv2: 'Mốc 2 (%): câu thoại mức khá', lv3: 'Mốc 3 (%): câu thoại mức cao' },
    EARLY: { on: 'Đang chạy (tắt để dừng ngay, dù chưa hết giờ)', start: 'Bắt đầu lúc: năm-tháng-ngày giờ:phút, giờ Việt Nam (vd. 2026-12-15 20:00)', hours: 'Diễn ra bao nhiêu giờ (48 = hai ngày)', price: 'Giá gói App tự học trong thời gian ưu đãi (đồng, 0 = miễn phí)', label: 'Nhãn ngắn (vd. Early bird)', title: 'Tiêu đề · {gia} = giá ưu đãi, {gio} = số giờ', text: 'Câu giải thích dưới tiêu đề', btn: 'Chữ trên nút' },
    UPSELL: { on: 'Đang mời mua (tắt để ẩn thẻ ưu đãi)', pct: 'Mức giảm (%): 50 là trả một nửa giá', hours: 'Đếm ngược: ưu đãi còn bao nhiêu giờ, tính từ lần đầu học viên thấy thẻ (0 = không đếm ngược)', until: 'Hoặc ngày kết thúc chung (năm-tháng-ngày, vd. 2027-01-31). Có ngày này thì dùng ngày này thay cho số giờ', course: 'Khóa mời mua', label: 'Nhãn trên thẻ', text: 'Lời mời · {khoa} = tên khóa, {pct} = mức giảm', btn: 'Chữ trên nút mua', recoOn: 'Gợi ý khóa ở mục Khóa học khác (xếp lên đầu, có nhãn và lý do)', reco: 'Khóa gợi ý do trung tâm chọn: mã khóa cách nhau dấu phẩy (vd. vstep-b2, vstep-ld). Để trống = tự gợi ý các khóa còn lại trong lộ trình', recoMax: 'Gợi ý tối đa bao nhiêu khóa', recoLabel: 'Nhãn khóa gợi ý', recoWhy: 'Lý do khi tự gợi ý theo lộ trình · {kythi} = VSTEP, APTIS', recoWhyPick: 'Lý do khi trung tâm tự chọn khóa' },
    PAYMENT: { bankName: 'Ngân hàng', accountNo: 'Số tài khoản', accountName: 'Chủ tài khoản', refPrefix: 'Tiền tố nội dung chuyển khoản', holdMins: 'Giữ đơn (phút)', methods: 'Cách thanh toán',
      on: 'Đang dùng', short: 'Tên ngắn (nút chọn)', name: 'Tên đầy đủ', sub: 'Hướng dẫn dưới nút', ic: 'Biểu tượng (bank, wallet, card)', id: 'Mã hệ thống (không đổi)' },
    LESSON_RANKS: { min: 'Từ % đúng', title: 'Danh hiệu', desc: 'Lời nhận xét' },
    COURSE_TITLES: { id: 'Mã', title: 'Tên danh hiệu', desc: 'Lời chúc khi nhận', pic: 'Hình (emoji)', color: 'Màu nền huy hiệu', rule: 'Điều kiện', n: 'Mốc (số buổi, %, số khóa hoặc điểm tùy điều kiện)', course: 'Chỉ tính khóa', exam: 'Chỉ tính kỳ thi', how: 'Cách mở (để trống: app tự viết theo điều kiện)', on: 'Đang dùng' },
    CONSULT: { on: 'Đang dùng (tắt để ẩn lựa chọn tư vấn trong hộp Mua thêm)', title: 'Tên lựa chọn', sub: 'Dòng phụ dưới tên', intro: 'Lời mời phía trên ô họ tên, số điện thoại', notePh: 'Gợi ý trong ô câu hỏi', ok: 'Chữ trên nút gửi', doneTitle: 'Tiêu đề khi gửi xong', doneText: 'Lời báo khi gửi xong' },
    CONTACT: { company: 'Tên công ty', brand: 'Tên thương hiệu', hotline: 'Hotline', email: 'Email', website: 'Website', facebook: 'Fanpage Facebook', branches: 'Các cơ sở' },
    UI_TEXT: { heroTitle: 'Tiêu đề lời chào', heroNote: 'Dòng giới thiệu dưới tiêu đề', bestLabel: 'Nhãn gói nên chọn (trang mua, gia hạn)' },
    GUIDEBOOK: { book: 'Cuốn', chapter: 'Chương', id: 'Mã trang (dùng cho link và ảnh, hạn chế đổi)', title: 'Tên trang', lead: 'Câu mở đầu', items: 'Các số chú thích', tip: 'Mẹo cuối trang', open: 'Link mở màn hình (#/... của app, của trang quản trị với cuốn quản trị)', on: 'Đang dùng' },
    GUIDEBOOK_BOOKS: { id: 'Mã cuốn (không đổi)', name: 'Tên cuốn', who: 'Dành cho ai', intro: 'Lời mở đầu' },
    ADMIN_GUIDES: { group: 'Nhóm', title: 'Tên việc', when: 'Khi nào cần', steps: 'Các bước', open: 'Link mở trang', tour: 'Hướng dẫn chạy khi bấm Chỉ tôi làm', on: 'Đang dùng' },
    ADMIN_TOUR: { page: 'Trang', sel: 'Bộ chọn (chỗ cụ thể, không cần sửa)', at: 'Chỉ vào', title: 'Tiêu đề', text: 'Lời hướng dẫn', mood: 'Biểu cảm của bé', on: 'Đang dùng' },
    TOUR: { page: 'Trang', sel: 'Chỗ chọn trên app (tự điền khi dùng Thêm bước tour, không cần sửa)', at: 'Chỉ vào', title: 'Tiêu đề', text: 'Lời hướng dẫn', mood: 'Biểu cảm của bé', on: 'Đang dùng' },
    HINTS: { id: 'Mã (kind:dạng câu, part:loại phần, de:dạng câu trong đề thi thử)', name: 'Tên dạng', text: 'Lời hướng dẫn', on: 'Đang dùng' }
  };

export const F: Dict = {
    code: 'Mã học viên nhập', pct: 'Giảm % tổng đơn', amount: 'Giảm thêm (đồng)', until: 'Hạn dùng (năm-tháng-ngày)', active: 'Đang nhận mã', id: 'Mã', no: 'Số thứ tự', name: 'Tên', title: 'Tiêu đề', sub: 'Dòng phụ', desc: 'Mô tả', short: 'Mô tả ngắn', exam: 'Kỳ thi', target: 'Mục tiêu',
    targetName: 'Tên mục tiêu', band: 'Thang điểm', owned: 'Đã sở hữu (tài khoản mẫu)', content: 'Đã có nội dung bài học', sessions: 'Số buổi', mins: 'Thời lượng (phút)',
    price: 'Giá (đồng)', skill: 'Kỹ năng', level: 'Trình độ', passage: 'Bài đọc', para: 'Đoạn liên quan', ev: 'Câu chứa đáp án', text: 'Nội dung', vocab: 'Từ vựng trong bài', qs: 'Câu hỏi', p: 'Câu hỏi',
    opts: 'Phương án', a: 'Đáp án đúng', ex: 'Giải thích', audio: 'Lời đọc (phần nghe)', min: 'Số từ tối thiểu', prompt: 'Đề bài', checks: 'Tiêu chí tự chấm',
    sample: 'Bài mẫu', stages: 'Các phần thi', part: 'Phần', q: 'Câu hỏi', prep: 'Chuẩn bị (giây)', lim: 'Thời gian nói (giây)', theme: 'Chủ đề', L: 'Nghe', R: 'Đọc',
    W: 'Viết', S: 'Nói', p1: 'Phần 1', p2: 'Phần 2', p3: 'Phần 3', task: 'Nhiệm vụ', focus: 'Trọng tâm', parts: 'Các phần', key: 'Mã phần', tips: 'Mẹo', pages: 'Câu',
    self: 'Tự đánh giá', kind: 'Question template', instr: 'Hướng dẫn', items: 'Thẻ từ', pic: 'Hình', s: 'Câu', pairs: 'Cặp nối', ro: 'Thứ tự hiển thị vế phải',
    acc: 'Cách viết khác vẫn đúng', blanks: 'Chỗ trống', groups: 'Nhóm', dist: 'Từ gây nhiễu', ctx: 'Ngữ cảnh', img: 'Ảnh', ref: 'Câu chuẩn để chấm', lines: 'Lời thoại', head: 'Tiêu đề cột', rows: 'Hàng', note: 'Ghi chú', bank: 'Ô chữ', type: 'Dạng', from: 'Từ trình độ', to: 'Đến trình độ',
    who: 'Dành cho', can: 'Học xong làm được', books: 'Tài liệu', next: 'Bước tiếp theo', style: 'Phong cách', pitch: 'Câu tự giới thiệu (màn chọn bé lần đầu vào app)', color: 'Màu chính', accent: 'Màu nhấn toàn trang',
    tint: 'Màu nền', unit: 'Đơn vị bài', href: 'Đường dẫn trong app', trial: 'Số bài dùng thử', use: 'Dùng cho', lv: 'Mức', words: 'Từ vựng', vi: 'Tên tiếng Việt',
    cover: 'Ảnh bìa', c1: 'Màu nền 1', c2: 'Màu nền 2', art: 'Hình bìa', months: 'Số tháng', rate: 'Tỉ lệ', mentorMonths: 'Tháng mentor tặng kèm', best: 'Đánh dấu nổi bật', hero: 'Gói chính',
    qty: 'Tính theo số buổi', full: 'Tên đầy đủ', time: 'Thời gian', what: 'Nội dung thi', tip: 'Mẹo', secs: 'Các phần thi', k: 'Kỹ năng', formTitle: 'Tiêu đề biểu mẫu',
    form: 'Biểu mẫu', docs: 'Yêu cầu hồ sơ', city: 'Thành phố', addr: 'Địa chỉ', fee: 'Lệ phí (đồng, 0 = theo thông báo)', tests: 'Bài thi', deadline: 'Hạn nộp hồ sơ', src: 'Link nguồn lịch', srcName: 'Tên nguồn', updated: 'Ngày cập nhật', center: 'Mã đơn vị', date: 'Ngày thi', date2: 'Ngày thi thứ hai (nếu thi 2 ngày)', open: 'Mở nhận hồ sơ', close: 'Hạn nộp hồ sơ', notices: 'Thông báo', module: 'Khi mua module', combo: 'Khi mua combo', course: 'Khi mua khóa'
  };

export const LINE_KIND: Dict = {
    hi: 'Lời chào', think: 'Khi đang làm bài', ok: 'Khi trả lời đúng', combo: 'Khi đạt combo', no: 'Khi trả lời sai', tease: 'Nhắc nhở sau câu sai', cry: 'Khi hết tim',
    win: 'Khi hoàn thành tốt', meh: 'Khi chưa đạt',
    odds0: 'Nhà tiên tri: tỷ lệ đậu thấp (dưới mốc 1) · {n} = tỷ lệ', odds1: 'Nhà tiên tri: tỷ lệ đậu trung bình (mốc 1 đến dưới mốc 2) · {n} = tỷ lệ', odds2: 'Nhà tiên tri: tỷ lệ đậu khá (mốc 2 đến dưới mốc 3) · {n} = tỷ lệ', odds3: 'Nhà tiên tri: tỷ lệ đậu cao (từ mốc 3) · {n} = tỷ lệ', oddsWait: 'Nhà tiên tri: chưa đủ dữ liệu · {n} = số bài cần làm thêm', write: 'Sau bài luyện gõ', tutor: 'Mời hỏi Tutor',
    wrongStreak: 'Vừa sai 2 câu liền', rush: 'Làm vội mà sai nhiều (3/6 câu gần nhất)', slowWrong: 'Chậm và còn sai ở một dạng · {t} = tên dạng', slowOk: 'Đúng nhưng chậm ở một dạng · {t} = tên dạng', lowHeart: 'Còn 1 tim', sessionDone: 'Vừa xong buổi học', weak: 'Dạng câu đang yếu · {t} = tên dạng', expiry: 'Khóa sắp hết hạn · {c} = khóa, {d} = số ngày',
    back: 'Lâu rồi chưa học', streak: 'Đang giữ chuỗi ngày · {n} = số ngày', home: 'Ở Trang chủ', practice: 'Ở Luyện tập', mock: 'Ở Thi thử', modules: 'Ở các module', notebook: 'Ở Sổ tay',
    progress: 'Ở Tiến độ', course: 'Ở trang khóa học', profile: 'Ở Hồ sơ', morning: 'Buổi sáng (5–11 giờ)', noon: 'Buổi trưa (11–14 giờ)', afternoon: 'Buổi chiều (14–18 giờ)',
    evening: 'Buổi tối (18–23 giờ)', late: 'Đêm khuya (23–5 giờ)', general: 'Câu chung (khi không có ngữ cảnh)'
  };

export const SKILL: Dict = { reading: 'Đọc', listening: 'Nghe', writing: 'Viết', speaking: 'Nói' };

export const KIND: Dict = { cards: 'Flashcard', match: 'Nối cặp', mc: 'Trắc nghiệm', type: 'Gõ đáp án', dialogue: 'Hội thoại', theory: 'Lý thuyết', order: 'Sắp xếp câu', speak: 'Luyện nói', write: 'Luyện viết' };

export const LONG: string[] = ['text', 'sample', 'desc', 'prompt', 'ex', 'note', 'who', 'short', 'full', 'tip', 'audio', 'q', 'what', 'books', 'next', 'instr', 'focus'];

export const WIDE: string[] = ['p', 'q', 's', 'title', 'name', 'sub', 'band', 'targetName'];

export const KEEP: string[] = ['kind', 'skill', 'type', 'key', 'exam', 'unit', 'k'];

export const TUPLES: [string, string[]][] = [
    ['SYLLABUS.*.*', ['Buổi', 'Chủ đề', 'Mục tiêu', 'Loại buổi']],
    ['MOCKS.*.L.p1.*', ['Lời đọc', 'Câu hỏi', 'Phương án', 'Đáp án đúng', 'Giải thích']],
    ['MOCKS.*.L.*.*.qs.*', QT], ['MOCKS.*.R.*.qs.*', QT.concat('Đoạn liên quan')],
    ['VSTEP_SESSIONS.*.focus.*', ['Ký hiệu', 'Nội dung']], ['VSTEP_SESSIONS.*.self.*', ['Tiêu chí', 'Gợi ý ôn lại']],
    ['VSTEP_SESSIONS.*.parts.*.pages.*.items.*', ['Từ', 'Nghĩa', 'Câu ví dụ']], ['VSTEP_SESSIONS.*.parts.*.pages.*.pairs.*', ['Vế trái', 'Vế phải']],
    ['VSTEP_SESSIONS.*.parts.*.pages.*.lines.*', ['Người nói', 'Lời']],
    ['COURSE_INFO.*.checks.*', ['Mốc', 'Nội dung']],
    ['GUIDEBOOK.*.items.*', ['Tiêu đề', 'Lời giải thích', 'Chỗ chỉ trên ảnh (mã kỹ thuật, không cần sửa)']],
    ['VTOPICS.*.words.*', ['Từ', 'Từ loại', 'Phiên âm', 'Hình', 'Nghĩa tiếng Anh', 'Nghĩa tiếng Việt', 'Cấp độ', 'Trái nghĩa', 'Đồng nghĩa', 'Ví dụ']],
    ['VTOPICS.*.art', ['Hình 1', 'Hình 2', 'Hình 3']],
    ['PIC_SETS.*.words.*', ['Hình', 'Từ', 'Nghĩa']],
    ['VOCAB_TOPICS.*', ['Chủ đề', 'Danh sách từ']], ['VOCAB_TOPICS.*.1.*', ['Từ', 'Nghĩa', 'Câu ví dụ']],
    ['TOPIC_ART.*', ['Hình', 'Màu nền 1', 'Màu nền 2']],
    ['PRACTICE.*.passage.vocab.*', ['Từ', 'Nghĩa']],
    ['PHRASES.*.p.*', ['Câu mẫu', 'Nghĩa', 'Sắc thái']],
    ['DIFFS.*', ['Mã hệ thống', 'Tên hiển thị']]
  ];

export const MAPS: string[] = ['COURSE_INFO', 'SYLLABUS', 'EXAMS', 'PATHS', 'LEVEL_COLORS', 'QTYPES', 'WORD_PIC', 'TOPIC_ART', 'POS', 'MODULES', 'BUDDIES', 'BUBBLES', 'BUBBLES.*', 'BUDDIES.*.lines'];

export const FIXED_KEYS: string[] = ['MODULES', 'BUDDIES', 'BUBBLES', 'BUBBLES.*', 'BUDDIES.*.lines', 'QTYPES'];

/* Khóa dữ liệu có mục riêng trên menu thì lấy tên mục làm tên khóa (giống admin cũ) */
SECTIONS.forEach((g) => g.items.forEach((s) => { if (!KEY_NAME[s.id] && /^[A-Z_]+$/.test(s.id)) KEY_NAME[s.id] = s.name; }));
