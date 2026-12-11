/* Kịch bản video giới thiệu app. Sửa chữ chú thích, thứ tự cảnh ở đây rồi chạy lại ./make.sh.
   Chú thích dạng 'Nhãn|Nội dung' (nhãn hiện thành thẻ đỏ nhỏ bên trái). Thời gian tính bằng giây.
   D.card: thẻ tiêu đề; D.cap: chú thích; D.zoom/D.zoomOut: phóng to, thu nhỏ; D.click/D.type/D.move: thao tác có con trỏ. */
const S = (s) => new Promise((r) => setTimeout(r, s * 1000));
const L = 'index.html#';
const NEXT = 'button[data-act="next"]:has-text("Tiếp tục")';

/* Thẻ tiêu đề 3 giây, trong lúc đó chuyển sang trang của mục mới */
async function section(D, num, title, sub, go) {
  D.clear(); await D.zoomOut(); D.card({ num, title, sub, dur: 2.7 });
  const t = Date.now(); if (go) await go(); await S(Math.max(0.3, 2.9 - (Date.now() - t) / 1000));
}
const closeToasts = (D) => D.page.evaluate(() => document.querySelectorAll('[data-t="hide"]').forEach((x) => x.offsetParent && x.click()));

module.exports.setup = async (D) => {
  await D.go(L + '/');
  await D.page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await D.go(L + '/');
};

module.exports.list = [
  { name: 'intro', run: async (D) => {
    D.card({ kind: 'intro', title: 'Hướng dẫn sử dụng app học tiếng Anh The Tutors', sub: 'Dành cho học viên và đội ngũ nhân sự: app hoạt động thế nào, học ở đâu, quản trị nội dung ra sao', dur: 5 });
    await S(5.3);
  } },

  { name: 'home', run: async (D) => {
    await section(D, '01', 'Trang chủ', 'Mở app là biết hôm nay học gì', () => D.go(L + '/'));
    await closeToasts(D);
    await D.cap('Trang chủ|Mỗi ngày app gợi ý buổi học tiếp theo của khóa đang học');
    await D.zoom('.hero, main .card', 1.45, 0.4);
    await D.move('text=Bắt đầu Buổi 1'); await S(1);
    await D.zoomOut(0.4);
    await D.cap('Trang chủ|Đặt ngày thi để app chia sẵn việc từng ngày đến hôm thi');
    await D.zoom('text=Đặt ngày thi để có lộ trình học riêng', 1.6, 2.2);
    await D.zoomOut(0.3);
    await D.cap('Trang chủ|Thời hạn từng khóa và gói Mentor luôn hiện ở đây, sắp hết hạn thì app nhắc');
    await D.scrollTo('text=Thời hạn của bạn', 80);
    await D.zoom({ x: 280, y: 60, width: 970, height: 300 }, 1.3, 2.8);
    await D.zoomOut(0.3);
  } },

  { name: 'courses', run: async (D) => {
    await section(D, '02', 'Khóa học', 'Khóa đã sở hữu, khóa khác và nội dung từng buổi');
    await D.scroll(0, 300);
    await D.click('nav >> text=Khóa học', 1);
    await closeToasts(D);
    await D.cap('Khóa học|Khóa đã sở hữu nằm trên cùng: số buổi, mục tiêu đầu ra, tiến độ');
    await D.zoom('.cc, .course-card, [class*="card"]:has-text("VSTEP B1")', 1.5, 2.6);
    await D.zoomOut(0.3);
    await D.click('text=Vào khóa học', 1.1);
    await D.cap('Khóa học|Trang khóa: mục tiêu, cấu trúc đề, thang điểm và danh sách buổi, mỗi buổi khoảng 45 phút');
    await D.zoom({ x: 280, y: 60, width: 990, height: 320 }, 1.3, 3);
    await D.zoomOut(0.3);
  } },

  { name: 'buy', run: async (D) => {
    await section(D, '03', 'Mua khóa học', 'Thêm vào giỏ, thanh toán một lần cho nhiều khóa', () => D.go(L + '/khoa-hoc'));
    await closeToasts(D);
    await D.scrollTo('text=Khóa học khác', 80);
    await D.cap('Mua khóa|Khóa chưa mua có nút Thêm vào giỏ; giỏ hàng ở thanh trên cùng');
    await D.click('[data-addcart="vstep-a2"]', 0.9);
    await D.click('[data-addcart="vstep-ld"]', 0.9);
    await D.zoom('.chip-cart', 1.8, 0.4);
    await D.click('.chip-cart', 1);
    await D.zoomOut();
    await closeToasts(D);
    await D.cap('Giỏ hàng|Chọn gói thời hạn cho từng khóa, xem tạm tính rồi bấm Thanh toán');
    await D.zoom({ x: 280, y: 60, width: 990, height: 300 }, 1.25, 2.4);
    await D.zoomOut();
    await D.click('[data-cartgo]', 1);
    await D.cap('Thanh toán|Người mua lấy từ Hồ sơ; nhập mã giới thiệu, ví dụ mã nội bộ ITTs giảm 100%');
    await D.type('#co-promo', 'ITTs', 0.3);
    await D.click('[data-promo]', 0.8);
    await D.zoom({ x: 1090, y: 60, width: 190, height: 400 }, 1.5, 2.6);
    await D.zoomOut();
    await D.click('[data-nav="1"]', 1.2);
    await closeToasts(D);
    await D.cap('Biên nhận|Xác nhận xong là khóa mở ngay, đơn lưu ở Hồ sơ › Lịch sử mua');
    await D.zoom({ x: 280, y: 60, width: 720, height: 340 }, 1.35, 2.8);
    await D.zoomOut();
  } },

  { name: 'lesson', run: async (D) => {
    await section(D, '04', 'Học một buổi', 'Mỗi trang một hoạt động ngắn, làm đúng mới mở phần sau', () => D.go(L + '/khoa-hoc/vstep-b1/buoi-1'));
    await closeToasts(D);
    await D.cap('Buổi học|Mỗi buổi có 5 phần: Vocabulary, Noticing, Grammar, Practice, VSTEP. Đúng từ 90% mới mở phần sau');
    await D.zoom({ x: 0, y: 200, width: 340, height: 520 }, 1.5, 3.2);
    await D.zoomOut(0.1);
    await D.cap('Thẻ từ|Flashcard: đọc câu ví dụ, đoán nghĩa rồi bấm để lật thẻ');
    await D.zoom('.flash', 1.25);
    for (const i of [0, 1, 2]) await D.click(`[data-flip="${i}"]`, 0.35);
    await D.zoomOut();
    for (const i of [3, 4, 5]) await D.page.click(`[data-flip="${i}"]`);
    await D.click('[data-act="check"]', 0.8);
    await D.click(NEXT, 0.7);
    await D.cap('Nối cặp|Nối cụm từ với nghĩa: chọn ô bên trái, rồi ô đúng bên phải');
    for (let i = 0; i < 4; i++) { await D.click(`[data-m="L${i}"]`, 0.15); await D.click(`[data-m="R${i}"]`, 0.2); }
    await S(0.4);
    await D.click(NEXT, 0.7);
    await D.cap('Trắc nghiệm|Chọn đáp án, bấm Kiểm tra: app chấm ngay, giải thích vì sao và cộng XP');
    await D.click('[data-pick="0"]', 0.3);
    await D.click('[data-act="check"]', 0.4);
    await D.zoom('.fb-bar', 1.35, 2.2);
    await D.zoomOut();
    await D.click(NEXT, 0.7);
    await D.cap('Câu sai|Làm sai thì mất một tim; câu sai tự vào Sổ câu sai để ôn lại');
    await D.click('[data-pick="2"]', 0.3);
    await D.click('[data-act="check"]', 0.4);
    await D.zoom('.fb-bar', 1.35, 2.2);
    await D.zoomOut();
    await D.cap('Các dạng khác|Còn nhiều dạng khác: nghe lời thoại, ngữ pháp, ghép câu, nói, viết');
    await D.click('[data-act="unlockall"]', 0.6);
    await D.click('.l-item:has-text("Noticing")', 0.8);
    await D.zoom('.audio', 1.6);
    await D.click('[data-act="script"]', 1.6);
    await D.zoomOut();
    await D.click('.l-item:has-text("VSTEP")', 0.6);
    await D.click('.sq:has-text("4")', 0.6);
    await D.cap('Nói|Speaking: có đồng hồ, ghi âm giọng mình, so với bài mẫu và tự chấm theo tiêu chí');
    await D.zoom('.q-body', 1.3, 2.8);
    await D.zoomOut();
  } },

  { name: 'ask', run: async (D) => {
    await section(D, '05', 'Hỏi giáo viên và Phản ánh', 'Chưa hiểu thì hỏi, thấy nội dung sai thì báo, ngay tại câu đang làm');
    await D.cap('Hỏi giáo viên|Bấm Hỏi giáo viên: câu đang làm được ghi sẵn vào sổ hỏi giáo viên của buổi');
    await D.zoom('[data-act="askteacher"]', 1.8, 0.6);
    await D.click('[data-act="askteacher"]', 2);
    await D.zoomOut(0.3);
    await D.page.keyboard.press('Escape').catch(() => {}); await S(0.4);
    await D.cap('Phản ánh|Phản ánh: chọn loại lỗi, mô tả ngắn, gửi kèm đúng vị trí bài cho đội nội dung');
    await D.click('.rp-btn:not(.ask-btn)', 1);
    await D.click('.rp-r:nth-child(3)', 0.5);
    await D.type('#rp-t', 'Đề bài phần Speaking nên có thêm gợi ý ý tưởng.', 0.6);
    await D.zoom('.dlg-rp', 1.25, 1.2);
    await D.zoomOut(0.2);
    await D.click('.dlg-rp button:has-text("Gửi phản ánh")', 1.6);
  } },

  { name: 'mistakes', run: async (D) => {
    await section(D, '06', 'Sổ câu sai', 'Mọi câu làm sai được gom lại để ôn đến khi hiểu', () => D.go(L + '/khoa-hoc/vstep-b1/so-cau-sai'));
    await closeToasts(D);
    await D.cap('Sổ câu sai|Mỗi câu sai có đáp án đúng, giải thích, lọc theo buổi và kỹ năng');
    await D.zoom({ x: 280, y: 60, width: 990, height: 560 }, 1.2, 2.8);
    await D.cap('Sổ câu sai|Làm lại cho tới khi đúng thì câu chuyển sang mục Đã xong');
    await D.zoomOut(2.2);
  } },

  { name: 'drill', run: async (D) => {
    await section(D, '07', 'Luyện tập', 'Luyện nhanh 5 phút, đề theo kỹ năng, luyện theo dạng câu', () => D.go(L + '/luyen-tap'));
    await closeToasts(D);
    await D.cap('Luyện nhanh|Luyện nhanh 5 phút: 5 câu chọn theo dạng bạn còn yếu; bên cạnh là điểm mạnh, yếu từng dạng câu');
    await D.zoom({ x: 280, y: 320, width: 970, height: 280 }, 1.3, 2.4);
    await D.zoomOut();
    await D.click('.card:has-text("Luyện nhanh 5 phút") >> text=Bắt đầu', 1);
    await D.cap('Màn chờ|Trước khi làm có màn chờ: đọc luật, bấm Bắt đầu thì đồng hồ mới chạy');
    await D.zoom('.clk-intro', 1.4, 2.2);
    await D.zoomOut();
    await D.click('[data-act="begin"]', 0.8);
    await D.cap('Luyện nhanh|Chọn đáp án là chấm ngay, có giải thích, chấm tròn trên cùng là tiến độ');
    for (let i = 0; i < 1; i++) {
      const k = await D.page.evaluate(() => { const p = document.querySelector('.dr .eq-h h4').innerText.trim(); for (const T of App.PRACTICE) for (const q of T.qs || []) if (q.p.trim() === p) return q.a; return 0; });
      await D.click(`.dr [data-pk="${k}"]`, 1.4); await D.click('.dr [data-act="next"]', 0.5);
    }
  } },

  { name: 'tests', run: async (D) => {
    await D.go(L + '/luyen-tap/doc/de-4'); await closeToasts(D);
    await D.cap('Đề luyện|Đề theo kỹ năng có bấm giờ như đi thi: đồng hồ chạy khi bấm Bắt đầu, hết giờ tự nộp');
    await D.zoom('.clk-intro', 1.4, 2.6);
    await D.zoomOut();
    await D.go(L + '/luyen-tap/doc/de-4/khong-bam-gio'); await closeToasts(D);
    const ans = await D.page.evaluate(() => { const T = App.PRACTICE.find((t) => t.title === 'Reading mini test 4'); return T ? T.qs.map((q) => q.a) : [0, 0, 0]; });
    await D.cap('Bài đọc|Thanh số câu luôn hiện trên cột câu hỏi: câu đã làm, chưa làm, đánh dấu');
    await D.zoom('.mk-q', 1.6, 0.3);
    await D.click(`[data-q="0:${ans[0]}"]`, 0.8);
    await D.zoomOut();
    await D.cap('Bài đọc|Bấm nút Đoạn ở mỗi câu: đoạn văn chứa đáp án sáng lên để đối chiếu');
    await D.click('[data-rlgo]:has-text("Đoạn 2")', 1.4);
    await D.click(`[data-q="1:${ans[1]}"]`, 0.6);
    await D.cap('Bài đọc|Câu còn phân vân thì bấm Đánh dấu để quay lại sau');
    await D.click('[data-flag="2"]', 0.6);
    await D.click(`[data-q="2:${(ans[2] + 1) % 4}"]`, 0.6);
    for (const i of [3, 4, 5]) await D.click(`[data-q="${i}:${ans[i]}"]`, 0.3);
    await D.click('[data-act="submit"]', 0.9);
    if (await D.exists('[data-act="submit"]')) await D.click('[data-act="submit"]', 1.2); /* còn câu chưa làm: bấm lần nữa để nộp */
    await D.cap('Kết quả|Màn kết quả: điểm quy đổi, bé đồng hành nhận xét, lọc riêng câu sai và bỏ trống');
    await D.scroll(0, 500);
    await D.zoom({ x: 660, y: 60, width: 600, height: 400 }, 1.6, 3.4);
    await D.zoomOut(0.4);
    await section(D, '08', 'Thi thử', 'Đề đủ 4 kỹ năng Nghe, Đọc, Viết, Nói như phòng thi', () => D.go(L + '/thi-thu/de-2'));
    await closeToasts(D);
    await D.cap('Thi thử|Làm lần lượt Nghe, Đọc, Viết, Nói. Nộp phần nào thì không quay lại phần đó');
    await D.zoom('.card:has(button:has-text("Bắt đầu thi"))', 1.25, 3.4);
    await D.zoomOut(0.3);
  } },

  { name: 'plan', run: async (D) => {
    await section(D, '09', 'Lộ trình đến ngày thi', 'Đặt ngày thi, app chia việc từng ngày', () => D.go(L + '/lo-trinh'));
    await closeToasts(D);
    await D.cap('Lộ trình|Chọn ngày thi, mục tiêu, thời gian học mỗi ngày và các ngày học trong tuần');
    await D.move('#pl-date'); await D.page.fill('#pl-date', '2027-04-18'); await S(0.8);
    await D.click('[data-pmins="60"]', 0.5);
    await D.click('[data-pwd="6"]', 0.6);
    await D.zoom('#pl-date', 1.1, 0.2);
    await D.scroll(520, 1200);
    await D.cap('Lộ trình|App chia sẵn buổi học, đề luyện và thi thử; bỏ lỡ hôm nào thì tự dồn sang hôm sau');
    await D.zoomOut(3.6);
  } },

  { name: 'examreg', run: async (D) => {
    await section(D, '10', 'Đăng ký thi', 'Đăng ký kỳ thi thật ngay trong app', () => D.go(L + '/ho-so/dang-ky-thi/moi'));
    await closeToasts(D);
    await D.cap('Đăng ký thi|5 bước: kỳ thi, đơn vị và ngày thi, thông tin cá nhân, giấy tờ, xem lại');
    await D.zoom({ x: 280, y: 60, width: 990, height: 150 }, 1.5, 2.4);
    await D.zoomOut(0.2);
    await D.click('[data-ex="VSTEP"]', 0.6);
    await D.click('[data-nav="1"]', 1.2);
    await D.cap('Đăng ký thi|Chọn đơn vị tổ chức và ngày thi, lệ phí hiện rõ; hồ sơ lưu lại để xem và sửa');
    await S(3.4);
  } },

  { name: 'admin', run: async (D) => {
    await section(D, '11', 'Dành cho đội ngũ: quản trị nội dung', 'Soạn bài, sửa ngay trên giao diện, xem phản ánh của học viên', () => D.go('admin.html#/tong-quan'));
    await D.cap('Quản trị|Bảng điều khiển: số khóa, buổi, đề, câu hỏi và thay đổi chưa xuất bản');
    await D.zoom({ x: 280, y: 170, width: 980, height: 200 }, 1.3, 2.4);
    await D.zoomOut(0.2);
    await D.click('a:has-text("Phản ánh của học viên")', 1);
    await D.cap('Phản ánh|Phản ánh học viên vừa gửi hiện ở đây, bấm Sửa nội dung để mở đúng chỗ cần sửa');
    await D.zoom('table, .ad-tbl', 1.35, 3.2);
    await D.zoomOut(0.2);
    await D.click('a:has-text("Nội dung cần xem lại")', 1);
    await D.cap('Xem lại|Nội dung cần xem lại: hoạt động học viên làm lâu bất thường hoặc hay sai, để sửa đề, thêm gợi ý');
    await D.zoom({ x: 280, y: 180, width: 980, height: 420 }, 1.3, 3.6);
    await D.zoomOut(0.2);
  } },

  { name: 'studio', run: async (D) => {
    await D.go('admin.html#/soan/khoa-hoc/vstep-b1/0/0/2', 1.2);
    await D.cap('Soạn nội dung|Trình soạn: cây khóa, buổi, phần bên trái; từng hoạt động ở giữa; xem trước như học viên bên phải');
    await D.zoom({ x: 0, y: 60, width: 270, height: 500 }, 1.4, 2.4);
    await D.zoom({ x: 290, y: 170, width: 590, height: 330 }, 1.45, 2.4);
    await D.zoomOut(0.2);
    await D.cap('Soạn nội dung|Sửa chữ, đáp án, giải thích; khung xem trước cập nhật ngay, lưu nháp tự động');
    await D.scrollTo('text=Hướng dẫn cho học viên', 220);
    const f = 'label:has-text("Hướng dẫn cho học viên") >> xpath=following::*[self::input or self::textarea][1]';
    await D.click(f, 0.2); await D.page.keyboard.press('End');
    await D.page.keyboard.type(' Nhìn tranh để đoán.', { delay: 55 }); await S(1);
    await D.zoom({ x: 900, y: 60, width: 380, height: 660 }, 1.25, 2.6);
    await D.zoomOut(0.2);
  } },

  { name: 'live', run: async (D) => {
    await D.go(L + '/khoa-hoc/vstep-b1'); await closeToasts(D);
    await D.cap('Sửa trực tiếp|Bật Sửa trực tiếp tại giao diện ngay trên app học viên');
    await D.zoom('[data-admtog]', 1.8, 0.3);
    await D.click('[data-admtog]', 1.4);
    await D.zoomOut();
    await D.go(L + '/khoa-hoc/vstep-b1/buoi-1', 0.6); await closeToasts(D);
    await D.cap('Sửa trực tiếp|Bấm Sửa trang này: trình soạn mở bên phải, sửa đến đâu trang cập nhật đến đó');
    await D.click('[data-admedit]', 2.2);
    await D.zoom('#adm-drawer', 1.2, 3);
    await D.zoomOut(0.2);
    await D.cap('Xuất bản|Mọi thay đổi nằm trong bản nháp, chỉ tới học viên khi bấm Xuất bản');
    await S(2.6);
    await D.click('[data-admclose]', 0.4);
  } },

  { name: 'outro', run: async (D) => {
    D.clear(); await D.zoomOut();
    D.card({ kind: 'outro', title: 'Học đều mỗi ngày, app lo phần còn lại', sub: 'The Tutors · You deserve better', dur: 5 });
    await S(5.3);
  } }
];
