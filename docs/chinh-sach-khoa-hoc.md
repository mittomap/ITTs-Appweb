# Chính sách khóa học: nguồn chuẩn, nơi hiện, bản cũ và bản mới

Đọc file này khi sale gửi chính sách mới, hoặc khi đổi bất cứ thông tin nào về khóa (tên khóa, số bài, thời lượng, học liệu, đầu vào, đầu ra, kiểm tra, điều kiện lên khóa, giá, thời hạn, gói Mentor). Bước làm: `docs/checklist-dong-bo.md` mục "Sale gửi chính sách khóa học mới".

## 1. Nguồn chuẩn và các nơi hiện

| Thông tin | Nguồn chuẩn (sửa ở đây, nơi khác tự theo) | Nơi hiện |
|---|---|---|
| Tên khóa, mục tiêu, số bài, mô tả ngắn | `A.COURSES` (`src/js/data/courses.js`); admin app › Khóa học | App: thẻ khóa, trang Khóa học, giỏ hàng, lộ trình; web: thẻ khóa, popup Chi tiết khóa, Học phí, Lập lộ trình (qua `src/app-data.json`) |
| Trang giới thiệu khóa: dành cho ai, trọng tâm, học xong làm được, học liệu, kiểm tra, học xong đi tiếp | `A.COURSE_INFO` (`src/js/data/roadmap.js`); admin app › Khóa học › Trang giới thiệu khóa | App: nút Thông tin chặng ở trang khóa (`ChiTietChang`, `views/pages.js`); web: popup Chi tiết khóa (đọc `courses[].info` trong `app-data.json`, không có học liệu) |
| Tên bài, mục tiêu từng bài học | `A.SYLLABUS` (`roadmap.js`); nội dung bài học `sessions-*.js`; admin app › Khóa học › Bài học | App: trang khóa, lộ trình, bài học |
| Thứ tự lộ trình, các khóa trong Trọn bộ | `A.PATHS` (`roadmap.js`) | App: các chặng ở trang khóa; web: Học phí, Lập lộ trình |
| **Giá bán theo tháng (đang dùng từ 22/12/2026)**: giá 1 tháng, giảm mỗi tháng thêm | `A.GOAL.mPrice`, `mStep`, `mMaxOff` (`data/goal.js`); admin app › Bán hàng › Trang chọn lộ trình | App: Chọn lộ trình, trang khóa, Mua thêm, thanh toán |
| **Một học phí gồm kỳ thi nào** (từ 23/12/2026: VSTEP và APTIS, mọi đầu ra; TOEIC mua riêng) | `A.GOAL.mPacks`; admin app › Trang chọn lộ trình › Kỳ thi chung một học phí | Mọi nơi bán gói tháng, trợ lý bé, web |
| **Mentor theo ngày, tháng; Mentor 1-1, Giáo viên 1-1 theo buổi (30/12/2026); Chiến dịch ưu đãi** (bảng giá 28/12/2026) | `A.MENTOR_UNITS`, `A.TUTOR`, `A.CAMPS` (`data/ban.js`); admin app › Bán hàng | App: Tư vấn, Mua thêm, thanh toán, Học phí khách; web: Học phí, form tư vấn |
| Cách bán cũ (đơn cũ, khi tắt Bán theo tháng) và giá Mentor, module: Khóa lẻ / Trọn bộ, quà, Mentor, module | `A.APP_PLANS`, `A.MENTOR` (`src/js/account.js`), `MODULE_*`; admin app › Bán hàng › Bảng giá | App: Bảng giá, popup mua, giỏ, thanh toán, nâng cấp; web: Học phí, form chọn gói, FAQ, ảnh chia sẻ; fanpage nếu bài nhắc giá |
| Chữ riêng của web về khóa (dòng mục tiêu, mô tả thẻ khóa, FAQ, SEO) | repo web `src/noi-dung.json` (`exams.VSTEP.courses`, `exams.*.faq`, `seo*`); Quản trị web | web |
| Bài fanpage nhắc khóa, bài học, giá | Facebook (bài hẹn giờ) | fanpage; kiểm bằng repo web `node scripts/kiem-tra-fanpage.js` |

Tour, Sổ tay chỉ giới thiệu cách dùng, không ghi số bài, giá hay điều kiện lên khóa (đã tìm ngày 17/12/2026).

## 2. Các bản chính sách

| Bản | Ngày | Phạm vi | Trạng thái |
|---|---|---|---|
| Bảng "ITTs App - Bảng sản phẩm, giá và chính sách bán" | anh chốt 15/12/2026 | Giá, gói, thời hạn, Mentor, đổi khóa | **Đang dùng** cho giá, gói, thời hạn, Mentor (Sheet 17/12 không nói tới các mục này) |
| Sheet sale "[ITTs] Lộ trình VSTEP" | anh gửi 17/12/2026 | Lộ trình VSTEP 4 khóa: số bài, thời lượng, học liệu, đầu vào, đầu ra, kiểm tra, điều kiện chuyển khóa, từng bài học | **Đang dùng** cho nội dung khóa VSTEP. Còn thiếu tab B2 cấp tốc (anh gửi sau) |
| TOEIC | 22/12/2026, app đề xuất | 4 khóa 450, 550, 650, 750: số bài 20, 20, 24, 24; giá 790.000, 1.190.000, 1.990.000, 2.690.000đ theo giá thị trường ; thời hạn tính từ ngày mở đủ bài (`openDate`, `RULES.termOpenEx`) | **Tạm dùng, chờ trung tâm chốt** (`src/js/data/toeic.js`, `priceBy` trong `account.js`) |
| APTIS | chưa có chính sách mới | | **Đang dùng bản cũ** trong code |

Bản chụp đầy đủ (bản cũ trước khi sửa, bản Sheet chép lại kèm link) lưu ở thư mục dự án `chinh-sach-khoa-hoc/` (ngoài repo, vì repo công khai, không ghi link Sheet vào đây).

## 3. Bảng đối chiếu Sheet 17/12/2026 với app, web, fanpage

Đối chiếu với Sheet đọc lần 2 lúc 15:55 ngày 17/12/2026 (sale sửa Sheet lúc 15:45, đổi Khóa 4). Sheet còn đang sửa: trước lần sửa sau, đọc lại Sheet và cập nhật bảng này.

Lượt 2 (17/12, sau khi anh trả lời 9 câu: **Sheet là nguồn đúng nhất, Sheet ghi thế nào thì app, web, admin, fanpage làm theo**; chỉ điểm Sheet không nói tới mới treo hỏi sau). Cột Trạng thái dưới đây đã cập nhật theo lượt 2.

Trạng thái: **Khớp** (cũ đã đúng Sheet), **Đã sửa 17/12** (cũ → mới), **Chờ anh** (Sheet chưa rõ, mâu thuẫn, hoặc khác cách app tự học), **Chưa có chính sách mới** (đang dùng bản cũ).

| # | Mục | Sheet 17/12 ghi | App / web trước 17/12 | Trạng thái |
|---|---|---|---|---|
| 1 | Các khóa, thứ tự | 5 khóa: Pre-VSTEP → VSTEP B1 → VSTEP B2; Khóa 4 **VSTEP B1 Cấp tốc** 12 bài (A1+/A2 → B1, "thay cho VSTEP B1 30 bài", học trực tuyến có giáo viên + tự học trên app OLMS); Khóa 5 VSTEP B2 Cấp tốc đang xây dựng. Không còn khóa Luyện đề cấp tốc 6 full test | `PATHS.VSTEP` = A2, B1, B2, **Luyện đề** (`vstep-ld`, 12 bài, 6 full test, có trong Trọn bộ) | Đã sửa 17/12 lượt 2: bỏ `vstep-ld` (bài, đề luyện chuyển sang B2 / B1 Cấp tốc), thêm `vstep-b1ct` 12 bài (lộ trình, trang khóa theo Sheet, chưa có bài). `PATHS.VSTEP` = Pre-VSTEP → B1 → B2 đúng lộ trình Sheet; B1 Cấp tốc là đường nhanh thay B1, bán khóa lẻ, không nằm trong lộ trình nên Trọn bộ VSTEP còn 3 khóa (**treo hỏi sau**: Trọn bộ có gồm B1 Cấp tốc không, học phí B1 Cấp tốc Sheet ghi chưa chốt, app đang dùng giá Khóa lẻ 15/12) |
| 2 | Số bài Pre-VSTEP, B1, B2 | 24 / 30 / 36 | 24 / 30 / 36 | Đã sửa 17/12 lượt 2: B1 còn **27** bài học, 54 giờ, 9 tuần. Tab VSTEP B1 tô đỏ bài 28, 29, 30 và ghi "BỎ" (ô E34); anh xác nhận 27 bài. Treo: Course Map và ô F3 vẫn ghi 30 bài / 60 giờ |
| 3 | Thời lượng | Lớp 2 giờ/buổi, 3 buổi/tuần; 48 / 60 / 72 giờ; 8 / 10 / 12 tuần | App tự học: mỗi bài khoảng 50 / 55 / 55 phút (số phút app tự tính), tuần theo nhịp học viên chọn; web "mỗi ngày một bài", "{mins} phút/bài học"; bài fanpage "50–60 phút" | Đã sửa 17/12 lượt 2 (anh: "Sheet trên hết"): khóa VSTEP `mins: 120`, `perWeek: 3`; app ghi "2 giờ", khối Thời lượng "N bài · N giờ · N tuần"; web thẻ khóa "120 phút/bài học", bỏ "mỗi ngày một bài" ở landing VSTEP; fanpage sửa |
| 4 | Tên khóa ngắn (thẻ, giỏ, giá, SEO web) | "Pre-VSTEP", "VSTEP B1", "VSTEP B2" | "VSTEP A2" (mục tiêu "Nền tảng A2"; Sheet "A2 vững"), "VSTEP B1", "VSTEP B2" (mục tiêu "Đạt B2"); web SEO "khóa A2, B1, B2 và Luyện đề", "từ A2 đến B2" | Đã sửa 17/12 lượt 2: "Pre-VSTEP" (mục tiêu "A2 vững"), B2 "Bứt tốc B2"; web SEO, H2, FAQ |
| 5 | Tên đầy đủ trang khóa | Pre-VSTEP – Xây nền vững A2; VSTEP B1 – Đạt B1 (bậc 3); VSTEP B2 – Bứt tốc B2 (bậc 4) | Như Sheet nhưng thiếu "(bậc 3)", "(bậc 4)" | Đã sửa 17/12 → thêm "(bậc 3)", "(bậc 4)" |
| 6 | Đầu ra | A1 → A2 (A2 vững); A2 → B1 (4.0–5.5); B1 → B2 (6.0–8.0) | Như Sheet | Khớp |
| 7 | Đầu vào Pre-VSTEP | Test đầu vào dưới ngưỡng khóa B1 (mất gốc hoặc nền A1) | Như Sheet | Khớp |
| 8 | Đầu vào B1; dạng đề | Đạt Pre-VSTEP, hoặc đề VSTEP.2 từ 6.5/10, hoặc đề VSTEP **bậc 3–5** rút gọn từ 3.0/10 | Trang khóa "đề VSTEP B1–C1 rút gọn"; thẻ khóa "dạng đề VSTEP B1–C1" | Đã sửa 17/12 → "bậc 3–5" ở cả hai chỗ |
| 9 | Đầu vào B2 | Tab Chi tiết: "B1 (Mock hoặc điểm thi từ 5.0/10)". Tab VSTEP B2 thêm "học xong khóa VSTEP B1" | "Đã đạt B1 (Mock hoặc điểm thi từ 5.0/10)" | Khớp tab Chi tiết. **Treo hỏi sau**: tab B2 thêm "học xong khóa VSTEP B1", Sheet không nói bắt buộc hay không |
| 10 | Học liệu Pre-VSTEP | English File 5th Elementary (Oxford) + handout VSTEP (tab Chi tiết thêm Student's Book + Workbook, File 1–12, 24 handout) | "English File 5th Edition Elementary (Oxford) + handout VSTEP của trung tâm" | Khớp Course Map. Chờ anh: mức chi tiết học liệu (xem #12) |
| 11 | Học liệu B1 | EF 5th Pre-intermediate (8 File chọn lọc) + Luyện thi B1 VSTEP 4 kỹ năng – Vũ Thị Lê Vy (NXB ĐHQG HN); BTVN Workbook EF + 13 unit Destination B1 chọn lọc | "…Pre-intermediate (Oxford) + Luyện thi B1 VSTEP 4 kỹ năng (NXB ĐHQG HN); bài về nhà Destination B1" | Đã sửa 17/12 → theo Course Map |
| 12 | Học liệu B2 | Luyện thi B2 VSTEP 4 kỹ năng (NXB ĐHQG HN); BTVN Destination B2 (Macmillan) | Như Sheet | Khớp. Ghi chú: web không hiện học liệu, chỉ trang khóa trên app |
| 13 | Kiểm tra Pre-VSTEP | Bài 12 giữa khóa; bài 22–23 Mini Test | Như Sheet | Khớp |
| 14 | Kiểm tra B1 | Mini Mock buổi 15; Full Mock buổi 25, 28 **+ chữa 1-1**; trọng tâm "2 Full Mock trên máy và chữa 1-1" | "+ đáp án, tự chấm" (trang khóa: kiểm tra + trọng tâm; thẻ khóa "kèm đáp án và tiêu chí tự chấm") | Đã sửa 17/12 lượt 2: "+ chữa 1-1" ở trang khóa, thẻ khóa, web (FAQ VSTEP, thẻ B1). Luyện trên app vẫn tự chấm. **Treo hỏi sau**: gói "Chấm Mock test 1-1" vẫn bán riêng |
| 15 | Kiểm tra B2 | Mini Test buổi 12; Mock buổi 18, 30, 35 **+ chữa 1-1**; trọng tâm "3 Mock có chữa 1-1" | "+ đáp án, tự chấm"; "3 Mock có đáp án và tự chấm" | Đã sửa 17/12 lượt 2 (như #14) |
| 16 | Lên B1 | Mini Test VSTEP.2 từ 6.5/10, có đủ 4 kỹ năng. Chưa đạt: học bổ trợ 2 tuần rồi kiểm tra lại | Có ngưỡng, không có câu "chưa đạt" | Đã sửa 17/12 lượt 2: thêm câu "Chưa đạt" cho Pre-VSTEP; B1, B2 ghi "ôn / luyện bổ trợ kỹ năng yếu, thi Mock lại sau 2 tuần" (Sheet ghi "học Luyện đề cấp tốc", khóa này Sheet đã bỏ nên em không ghi; **treo hỏi sau**) |
| 17 | Thi B1 / lên B2 | Thi: Mock cuối khóa từ 4.5, không kỹ năng nào dưới 3.5; lên B2: từ 5.0 | Như Sheet | Khớp |
| 18 | Thi B2 | Mock cuối khóa từ 6.5, không kỹ năng nào dưới 5.5 | Như Sheet | Khớp |
| 19 | Pre-VSTEP "học xong bạn có thể" | "…đọc hiểu biển báo, thông báo, đoạn văn ngắn **và trả lời ngắn**…; đã làm quen Nói P2, Viết Task 1 của VSTEP **bậc 3**" | Thiếu "và trả lời ngắn"; ghi "VSTEP B1" | Đã sửa 17/12 → theo Sheet |
| 20 | Trọng tâm, "học xong" B1, B2 | Cột Trọng tâm, Đầu ra | Như Sheet, trừ chỗ "chữa 1-1" (#14, #15) và chi tiết lớp (Teacher's Guide) | Khớp |
| 21 | Tên, mục tiêu 90 bài Pre-VSTEP, B1, B2 | 3 tab từng khóa | Trùng từng chữ (chuyên gia so bằng script), trừ #22–24 | Khớp |
| 22 | Pre-VSTEP bài 1 | "Làm quen **lớp** + Thông tin bản thân" | "Làm quen **bài thi** + …" | Đã sửa 17/12 lượt 2: "Làm quen lớp + Thông tin bản thân" |
| 23 | B1 bài 25–30 | Bài 26 tên "Full Mock 2" (nội dung chữa đề), 27 "Full Mock 3" (nhóm kỹ năng yếu), 28 lại "Full Mock 2"; bài 29 "Chữa Mock 2 + chữa 1-1" có ghi chú "BỎ"; tab Chi tiết chỉ có Full Mock bài 25, 28 | 26 "Chữa Mock 1 + bài chữa Viết, Nói", 27 "Clinic kỹ năng yếu + chủ đề Nói còn lại", 29 "Chữa Mock 2 + bài chữa" | Đã sửa 17/12 lượt 2: bỏ bài 28, 29, 30 (tô đỏ + "BỎ", anh xác nhận). Lộ trình bài 26 "Full Mock 2", 27 "Full Mock 3" theo tên Sheet; bài trong app bài học 26, 27 là chữa đề, clinic (đúng nội dung Sheet). B1 không còn bài Tổng kết riêng; điều kiện thi / lên B2 ghi ở trang khóa |
| 24 | B2 bài 19, 31 | "chữa 1-1"; bài 31 "2 tuần cuối" | "bài chữa"; "các bài cuối" | Đã sửa 17/12 lượt 2: "chữa 1-1", "2 tuần cuối" |
| 25 | Khóa Luyện đề (`vstep-ld`) trên app: trang khóa, 12 bài, ngưỡng sẵn sàng thi trong bài 12 | Sheet lần 1 có (Khóa 4); Sheet lần 2 đã bỏ | Có trên app, web (thẻ khóa, Trọn bộ "4 khóa", FAQ, SEO) | Đã sửa 17/12 lượt 2: bỏ khỏi app, web (Trọn bộ còn 4 khóa VSTEP gồm B1 Cấp tốc). **Treo hỏi sau**: giá Trọn bộ có gồm B1 Cấp tốc không |
| 26 | Định dạng đề, thang điểm VSTEP | Nghe 3 phần 35 câu ~40'; Đọc 4 bài 40 câu 60'; Viết 60' (Task 1 **từ** 120 từ, Task 2 **từ** 250 từ, nặng gấp đôi); Nói 3 phần ~12'; TB 4 kỹ năng làm tròn 0,5; 4.0–5.5 B1, 6.0–8.0 B2, 8.5–10 C1 | App `VSTEP_FORMAT` (web Cấu trúc đề đọc theo) ghi "khoảng 120 từ", "khoảng 250 từ"; bài fanpage hẹn giờ "~120 từ", "~250 từ"; phần còn lại khớp | Đã sửa 17/12 trên app, web; lượt 2 sửa bài fanpage hẹn giờ |
| 27 | Giá, thời hạn dùng app, gói, Mentor, quà, đổi khóa | Sheet không có (tab B1 Cấp tốc: "học phí đang đề xuất, chưa chốt") | Bảng 15/12 | Từ 22/12/2026 bán theo tháng 1 đến 12 (giá, mức giảm đặt ở admin › Trang chọn lộ trình); từ 28/12/2026 giá theo bảng từng số tháng (docs/02 mục Bảng giá 28/12/2026), một học phí cho cả VSTEP và APTIS, đổi mục tiêu tự do nên bỏ quy định đổi khóa trong 7 ngày; bảng 15/12 chỉ còn dùng cho đơn cũ |
| 28 | VSTEP B2 Cấp tốc | Tab "B2 cấp tốc" (18/12): 15 bài · 120 phút · 3 bài/tuần · 5 tuần; đầu vào Mock Test 49 từ 5.0, không kỹ năng nào dưới 4.0 (hoặc điểm thi từ 5.0); thi thử buổi 10, 15; thi Nói 1-1 buổi 14; chấm 8 bài Viết, 3 lượt Nói; tự học 60 phút/ngày OLMS; sẵn sàng thi: thi thử lần 2 từ 6.0, không kỹ năng nào dưới 5.0. Sheet ghi "đề xuất ngày 17/12/2026, chưa chốt" | Bản tạm 18 bài · 6 tuần (thread chia trang Khóa học) | Đã sửa 18/12 theo tab B2 cấp tốc. Treo: Course Map, Chi tiết 4 khóa còn ghi "đang xây dựng"; học phí, cam kết học lại chưa chốt |
| 29 | APTIS | Sheet không có | Bản cũ | Chưa có chính sách mới, đang dùng bản cũ |
| 30 | Fanpage (8 bài hẹn giờ The Tutors Education, 0 bài trang IELTS) | | Bài định dạng đề VSTEP khớp trừ #26; bài "Mỗi bài khoảng 50–60 phút" phụ thuộc #3; không bài nào nhắc Luyện đề, giá | Lượt 2: sửa 2 bài hẹn giờ (định dạng đề "từ 120 / 250 từ"; "Mỗi bài 2 giờ") |

## 4. Treo hỏi sau (Sheet không nói tới hoặc tự mâu thuẫn, 17/12/2026)

1. B2 có bắt buộc học xong B1 không (tab B2 ghi "học xong khóa VSTEP B1", tab Chi tiết chỉ ghi điểm B1).
2. (Đã chốt 17/12, anh: 27 bài = 54 giờ, 9 tuần. Không còn phải hỏi.) Chỉ ghi chú để sale sửa Course Map: Sheet còn ghi B1 60 giờ · 10 tuần và dòng mô tả, ô F3 tab B1 còn ghi 30 bài.
3. Tab B1, B2 ghi "chưa đạt: học Luyện đề cấp tốc" nhưng khóa này Sheet đã bỏ (app ghi ôn bổ trợ, thi lại sau 2 tuần).
4. Tên bài B1: 26 "Full Mock 2", 27 "Full Mock 3" nhưng nội dung là chữa đề, clinic (sau khi bỏ 28–30, B1 chỉ còn 1 Full Mock trên máy ở bài 25).
5. Giá, học phí, Trọn bộ có gồm B1 Cấp tốc không; gói "Chấm Mock test 1-1" còn bán riêng không khi khóa đã có chữa 1-1.
6. B1 Cấp tốc: Trọn bộ có gồm không (app hiện: không, Trọn bộ VSTEP 3 khóa); học phí riêng (Sheet: đang đề xuất; app dùng giá Khóa lẻ). Bài trong app chưa soạn (chỉ có lộ trình 12 bài, trang khóa); "OLMS" ghi đúng chữ Sheet.
7. VSTEP B2 Cấp tốc (18/12): tab riêng đã có, ghi "đề xuất, chưa chốt"; Course Map, Chi tiết 4 khóa vẫn ghi "đang xây dựng"; học phí đề xuất nội bộ, cam kết học lại chưa chốt. Course Map còn dòng đầu ghi B1 30 bài, ghi chú ghi B1 Full Mock bài 25 và 28, "bài 25–30", tab "Luyện đề cấp tốc": sale cần dọn.

8. B2 Cấp tốc: Mock đầu vào trung bình từ 5.0 nhưng có kỹ năng dưới 4.0 thì nên học khóa nào (Sheet không nói). Sĩ số tối đa của lớp (buổi 14 thi Nói thử 1-1 cho từng người, mỗi lượt khoảng 12 phút).

### Sửa thêm sau khi chuyên gia soát B2 Cấp tốc (18/12)

- Chuyên gia VSTEP đối chiếu tab "B2 cấp tốc" với app: số bài, ngưỡng, bài học thi thử, 8 bài Viết, 3 lượt Nói, 15 bài đều khớp từng chữ.
- Sửa theo góp ý: bỏ dòng "Điểm trung bình 4 kỹ năng từ 6.0" khỏi "Học xong bạn có thể" (nghe như cam kết điểm; mục tiêu, ngưỡng sẵn sàng thi đã nói); "Đã đạt B1" thành "Đã có nền B1 khá … đạt trung bình từ 5.0" (chứng chỉ B1 bắt đầu từ 4.0, tránh người B1 4.0–4.5 tưởng đủ điều kiện), thẻ khóa và web ghi "(đầu vào từ 5.0)"; "Mock Test 49 đầu vào" thành "bài kiểm tra đầu vào Mock Test 49"; thêm "học trực tuyến có giáo viên", "không lấy từ bộ 50 đề", "thi thử trên OLMS" theo Sheet; "Bỏ phần học nền" thành "không học lại nền". Web: câu chia sẻ (`shareDesc`) thêm B2 Cấp tốc.

### Sửa thêm sau khi chuyên gia soát (17/12 lượt 2)

- Bài B1 bài học Tổng kết cũ (bảng "Chọn hướng đi sau khóa B1") đã bỏ cùng bài 28–30. B2 bài 36 (bảng "Từ điểm Mock 3 đến quyết định", 4 câu trắc nghiệm, mục tự đánh giá): bỏ "học Luyện đề cấp tốc"; ngưỡng thi B1 sửa theo Sheet (Mock cuối khóa từ 4,5, không kỹ năng nào dưới 3,5; vào B2 từ 5,0).
- Lộ trình B2 bài 36: "quyết định thi ngay hay luyện bổ trợ kỹ năng yếu, thi Mock lại sau 2 tuần" (Sheet còn ghi Luyện đề cấp tốc, khóa đã bỏ).
- Đầu vào B1: "Đạt Pre-VSTEP (Mini Test VSTEP.2 từ 6.5/10)" theo Sheet.
- B1 Cấp tốc ô Học liệu: tiêu đề "Tài liệu trung tâm + OLMS" (trường mới `booksHead`), bỏ ghi chú nội bộ "đã chốt 17/12/2026", ghi rõ "ngoài giờ học" cho 45 phút tự học/ngày.
- Trang chủ app (`heroNote`) dùng `{thoiluong}` ("2 giờ"); Nhịp học, Lộ trình ghi rõ "mỗi bài học trên app" (số phút ước của bài trên app, khác 2 giờ của buổi lớp).
- Web: thẻ khóa VSTEP "2 giờ/bài học" (chữ `sections.khoa-hoc.hourUnit`), câu "khoảng {mins} phút" thành "2 giờ" khi mọi khóa của trang ghi cố định thời lượng; FAQ chấm Viết, Nói ghi rõ luyện trên app tự chấm, khóa VSTEP có buổi thi thử giáo viên chữa 1-1; thẻ B1 Cấp tốc ghi "Bài học trên app đang được soạn"; dữ liệu có cấu trúc (JSON-LD) không còn lộ `{sessions}`.


(29/12/2026) Các dòng trên nói 24, 27, 36 bài VSTEP là bản cũ. Nay tốc độ Nhanh là 24, 27, 30 bài, Bình thường là khung 36 bài mỗi chặng: docs/06 mục "VSTEP, 3 tốc độ".
