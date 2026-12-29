/* Sửa riêng từng câu, đợt 2 (đêm 22/12/2026: OLMS tách bài nghe Pre-VSTEP thành từng câu, từng lượt; ba người duyệt đọc lại hết).
   Cùng cách dùng với sua-cau.js, thêm:
   LENH [buổi, số phần, loại câu, lệnh]: OLMS tách một bài nhiều câu thành nhiều trang thì chỉ trang đầu còn lệnh; trang nào trong phần không còn chữ tiếng Việt thì gắn lệnh này lên trên.
   NGHE [buổi, số phần, chữ có trong trang]: trang hỏi về bài nghe ở trang trước mà không có file nghe → lấy file nghe của trang trước. */
const a = 'vstep-a2ft/', b1 = 'vstep-b1ft/', b2 = 'vstep-b2ft/', a2 = 'aptis-a2ft/';
const LENH = [
  [a + 3, 10, 'open', 'Nghe 2 lần rồi gõ lại cả câu.'], [a + 6, 3, 'open', 'Nghe và viết giờ bằng số, ví dụ 9.30.'], [a + 6, 4, 'open', 'Nghe và gõ lại cả câu.'],
  [a + 8, 8, 'open', 'Thay phần danh từ bằng him, her, it, us, them hoặc you rồi viết lại cả câu. Nghe để kiểm tra.'],
  [a + 10, 3, 'order', 'Xếp thành câu hỏi và câu trả lời ngắn (✓ = Yes, ✗ = No).'], [a + 10, 8, 'order', 'Xếp thành câu hỏi ở quá khứ.'], [a + 13, 8, 'order', 'Xếp thành câu hỏi ở quá khứ.'],
  [a + 14, 4, 'order', 'Xếp thành câu hỏi với there is, there are và câu trả lời ngắn (✓ = Yes, ✗ = No).'], [a + 15, 8, 'order', 'Xếp thành câu hỏi với How much hoặc How many.'],
  [a + 16, 2, 'open', 'Nghe và viết số bằng chữ số.'], [a + 16, 5, 'open', 'Nghe và gõ lại cả câu.'], [a + 19, 8, 'open', 'Viết quá khứ phân từ, rồi nghe để kiểm tra.'],
  [a + 20, 4, 'open', 'Viết dạng còn thiếu của động từ, rồi nghe để kiểm tra.'], [a2 + 5, 2, 'order', 'Xếp các từ thành câu hỏi đúng.'],
  [b1 + 10, 3, 'open', 'Nghe và viết số.'], [b1 + 11, 5, 'open', 'Nghe và điền phần còn thiếu.'], [b1 + 20, 5, 'open', 'Viết phần còn thiếu, dùng it hoặc them. Nghe để kiểm tra.'],
  [b1 + 23, 2, 'open', 'Nghe và điền phần còn thiếu.'], [b1 + 23, 5, 'open', 'Viết danh từ của động từ này, rồi nghe để kiểm tra.'], [b1 + 24, 4, 'open', 'Điền trợ động từ, rồi nghe để kiểm tra.']
];
const NGHE = [[a + 5, 2, 'Bông is Vân’s dog.']];
const THAY = [
  [a + 10, 'My grandparents {{1}} farmers.', 'My grandparents {{1}} farmers. They had a small farm.'], [a + 10, 'I {{1}} at home last night.', 'I {{1}} at home last night. I watched TV.'],
  [a + 1, 'câu hỏi nhỏ bên cạnh', 'câu hỏi nhỏ ở phần câu hỏi'], [a + 1, 'Gõ 10 số vào ô bên cạnh', 'Sang hoạt động tiếp theo, gõ 10 số vào ô'],
  [a + 1, 'HUNgary → HunGArian, Italy → ITAlian', 'HUNgary → hunGARian, ITaly → iTALian'], [a + 1, 'HunGArian, ITAlian', 'hunGARian, iTALian'], [a + 1, 'EGYPtian', 'eGYPtian'],
  [a + 1, 'Have a good weekend là lời chúc khi chia tay.', '“Goodbye! Have a good weekend.” là lời chúc khi chia tay.'], [a + 1, 'Đọc gợi ý rồi hoàn thành câu hỏi và câu trả lời ngắn. ✓ là đúng, ✗ là không.', 'Hoàn thành câu hỏi và câu trả lời ngắn (✗ là không).'],
  [a + 2, '\nViết lại câu này, dùng từ name.', ''], [a + 2, 'Nghe và viết vị trí. Ví dụ: his keys → on the table.', 'Nghe và viết vị trí, đổi your thành his. Ví dụ: his keys → on the table.'],
  [a + 3, '\nNgười này đang cảm thấy thế nào?', ''], [a + 3, 'Biển có gạch chéo → Don’t', 'Biển có gạch chéo thường là Don’t'], [a + 3, /^Are they a good students\?$/, 'Câu “Are they a good students?” có 1 lỗi. Câu nào đã sửa đúng?'],
  [a + 5, '\nTheo bài, câu này đúng hay sai?', ' Nghe lại nếu cần.'], [a + 5, 'Duy lives near the park.', 'Duy lives in Lê Lợi Street.'], [a + 5, '\nTrong bài tả bà Liên, câu nào thuộc phần này? Phần.', ''],
  [a + 5, 'go /ɡəʊ/ → /went/ · went · đi', 'go /ɡəʊ/ · đi'], [a + 5, 'do /duː/ → /dɪd/ · did · làm', 'do /duː/ · làm'],
  [a + 6, '\nCâu này có 1 lỗi giới từ.', ''], [a + 6, '\nTrạng từ trong câu này đặt đúng chỗ chưa?', ''], [a + 6, 'Sai → They never cook.', 'Sai: never đã mang nghĩa “không”, không dùng cùng don’t → They never cook.'],
  [a + 6, 'Mỗi tối Lan làm gì?', 'Mỗi tối Lan làm gì? (Minh rảnh tối Tuesday, Thursday, Saturday.)'],
  [a + 7, 'people shout', 'a phone rings', 7], [a + 7, 'Minh: Yes, a baby is ____', 'Lan: Is somebody crying? – Minh: Yes, a baby is ____'], [a + 7, 'the guitar,', 'the guitar.', 8], [a + 7, 'Minh: and some students are', 'Minh: Some students are'],
  [a + 8, 'Nói lại câu, rồi nghe kiểm tra.', 'Viết lại câu, rồi nghe để kiểm tra.'], [a + 8, 'Nghe từng câu, nhắc lại', 'Nghe từng câu, từng cụm, nhắc lại', 2], [a + 8, 'Nhắc lại đủ 5 câu, không bỏ sót', 'Nhắc lại đủ 5 mục, không bỏ sót', 2],
  [a + 9, 'Nghe lại đoạn này. Số 23rd nói về điều gì?', 'Bạn ấy đang hỏi ngày của việc gì?'], [a + 9, /Nghe lại đoạn này\. Số (?:\d+\w\w) nói về điều gì\?/, 'Số thứ tự đó nói về điều gì?'], [a + 9, '(như trong “you”)', '(như trong “yes”)'],
  [a + 11, 'Từ nào có âm “u” khác 3 từ còn lại?', 'Từ nào không có âm /j/ trước /uː/?'], [a + 13, '\nĐọc câu này, bạn đoán được điều gì?', ''], [a + 14, 'floor /flɔː/ · tầng', 'floor /flɔː/ · sàn nhà', 2],
  [a + 15, '\nDanh từ này đếm được (C) hay không đếm được (U)? Từ.', ''],
  ...[['quite_easy', 'quite‿easy'], ['start_at_six', 'start‿at six'], ['rains_a_lot', 'rains‿a lot'], ['speak_it', 'speak‿it']].map(([x, y]) => [a + 18, new RegExp('^' + x + '$'), 'Đọc nối: ' + y + '.']), [a + 18, /^(want|decided)( tə .*)$/, 'to đọc nhẹ thành /tə/: $1$2'],
  [a + 19, 'Where did Huy get his phone?', 'How did Huy get his phone?'], [a + 21, '3 từ kia là hiện tại hoặc tương lai', '3 từ kia nói về hôm nay hoặc sắp tới'], [a + 21, '· shuffle', '· deal'], [a + 21, /^shuffle$/, 'deal'], [a + 21, 'shuffle = xáo bài', 'deal = chia bài'],
  [a + 21, '\nTừ nào không cùng nhóm với 3 từ còn lại?', ''], [a + 24, 'asking the way', 'in the street'], [a + 24, 'Here’s your key. Enjoy your stay. → at a hotel', 'Window or aisle seat? → at an airport'], [a + 24, '“Can I have your passport, please?”', '“Here’s your room key.”'], [a + 24, 'passport: khi nhận phòng khách sạn.', 'room key = chìa khoá phòng.'],
  /* VSTEP B2: bài chữa nghe lại từng đoạn, mỗi đoạn là một hoạt động riêng */
  ...[11, 14, 17, 24].flatMap((n) => [[b2 + n, 'Nghe lại audio trong từng khung (được dừng) và đọc transcript của đúng đoạn đó ở cuối khung.', 'Nghe lại audio ở từng hoạt động (được dừng) và đọc transcript ngay bên dưới.'], [b2 + n, 'rồi làm câu bên cạnh', 'rồi trả lời câu hỏi']]),
  ...[17, 24].flatMap((n) => [[b2 + n, /Bạn đã nghe lại và chữa từng câu ở các khung trên\..*$/, 'Bạn đã nghe lại và chữa từng câu. Các hoạt động tiếp theo gom lại lỗi bạn vừa gặp. Cần câu gốc trong audio thì quay lại hoạt động có câu đó.'], [b2 + n, /^Task chính: /, '']]),
  [b2 + 17, 'nghe lại đoạn sai với lời đoạn nghe, ghi cặp paraphrase', 'Nghe lại câu sai, ghi cặp paraphrase'], [b2 + 17, '**Bảng tập trung:** ghi số câu', '**Theo dõi độ tập trung:** ghi ra giấy số câu'], [b2 + 17, 'Câu 5: chọn theo “the salary was too low”, bỏ lỡ “they offered her more”', 'Câu 5: nghe “the salary was too low” rồi thôi nghe, bỏ lỡ “they offered her more”'],
  [b2 + 24, /^phương án sai thuộc/, 'Phương án sai thuộc'], [b2 + 24, '→ A. Trùng từ', '→ Trùng từ'], [b2 + 24, 'B (đính chính)', 'Ý bị đính chính, đổi ý'], [b2 + 24, 'Tôi mắc bẫy B nhiều nhất', 'Tôi mắc bẫy “ý bị đính chính” nhiều nhất'],
  [b2 + 14, 'rồi đưa bằng chứng cho thấy niềm tin này không đúng.', 'rồi đưa bằng chứng cho thấy niềm tin này không đúng → chọn “Người nói không đồng ý”. Chỉ chọn “Chỉ thuật lại” khi người nói không bình luận gì.']
];
const DE = [
  [a + 1, 8, 'Are you ____?”', 'Nghe đoạn 3 rồi điền 1 từ chỉ quốc tịch vào mỗi câu.', 'Linh đoán họ là người nước nào? “Hi. Are you ____?”'],
  [a + 6, 7, 'Where {{1}} have breakfast?', 'Điền 2 từ còn thiếu để có câu hỏi đúng.', 'Bạn muốn hỏi nơi ăn sáng.'],
  [a + 10, 3, 'My grandparents {{1}} farmers.', 'Điền was, wasn’t, were hoặc weren’t. Ví dụ: My grandfather was born in 1945.', ''], [a + 13, 8, 'phone → {{1}}', 'Động từ này có quy tắc (viết R) hay bất quy tắc (viết I)? Viết thêm dạng quá khứ và dạng phủ định.', ''],
  [a + 15, 7, 'a 5-kilo {{1}} of rice', 'Điền từ tiếng Anh chỉ đồ đựng: bag, bottle, box, can, carton, jar, packet, tin. Mỗi từ dùng 1 lần, thêm -s nếu cần.', 'Gợi ý: bao'],
  [a + 15, 4, 'Quân had …', 'Người 1/3: Quân kể về bữa tối hôm qua. Nghe rồi chọn đáp án đúng.'], [a + 15, 4, 'Hạnh had …', 'Người 2/3: Hạnh. Nghe rồi chọn đáp án đúng.'], [a + 15, 4, 'Mr Tâm had …', 'Người 3/3: Mr Tâm. Nghe rồi chọn đáp án đúng.'],
  [a + 17, 5, 'The best months to go', 'Nghe và ghi chú 1–6 từ. Ví dụ: Who is the advice for? → first-time visitors.'], [a + 20, 13, 'Meeting time: {{1}}', 'Tìm trong bài và điền phiếu, không quá 3 từ hoặc một con số.', 'giờ gặp nhau'], [a + 22, 9, 'Room: {{1}}', 'Tìm trong bài và điền ghi chú, không quá 3 từ.', 'phòng học'],
  [a + 24, 3, 'for three nights', 'Hội thoại 1/3: đoán từ còn thiếu, rồi nghe và điền 1–2 từ.'], [a + 24, 3, 'As a ____ ,', 'Hội thoại 2/3: đoán từ còn thiếu, rồi nghe và điền 1–2 từ.'], [a + 24, 3, 'Single or return?', 'Hội thoại 3/3: đoán từ còn thiếu, rồi nghe và điền 1–2 từ.']
];
const CAU = [
  [a + 5, '{{1}} is this?', 'Hỏi “của ai”.'], [a + 12, 'My brother works in a hospital', 'My brother / work / hospital / Đà Nẵng.'],
  [a + 6, 'Viết gọn như bảng ở Phần 16', 'Nghe và viết gọn bằng số. Ví dụ: “The film starts at half past seven.” → 7.30. Giờ tàu chạy: ____']
];
/* trang nghe viết gọn (Buổi 6 Phần 17): mỗi câu hỏi một thứ khác nhau mà OLMS chỉ để "____" */
const O = { '£3.60': 'Giá tiền', Wednesday: 'Ngày đóng cửa', 47: 'Số nhà', Thuy: 'Tên', '60,000 dong': 'Giá vé', '9.15 p.m.': 'Giờ tan lớp', 14: 'Số học viên' };
const O6 = { k: a + 6, phan: 17, o: O };
const THEM = [
  [a + 1, 'you from Mexico? No', ['we aren’t', 'we’re not'], 1], [a + 2, 'his glasses → ____', ['in the bag']], [a + 2, 'his headphones → ____', ['on the desk']], [a + 2, 'his ID card → ____', ['in the wallet']], [a + 2, 'his wallet → ____', ['under his bed']],
  [a + 6, '12.00', ['12', '12 p.m.', '12.00 p.m.']], [a + 6, '60,000 dong', ['60,000đ', '60,000 VND']], [a + 6, '£3.60', ['3.60 pounds']],
  [a + 12, 'Days (cần cả 2 ngày', ['Thursday and Tuesday', 'Tuesdays and Thursdays', 'Tuesday & Thursday']], [a + 12, 'Age: ____', ['twenty-four']], [a + 12, 'My brother works in a hospital', ['My brother works at a hospital in Da Nang.']],
  [a + 15, 'of instant noodles', ['pack']], [a + 15, 'of tuna', ['cans']], [a + 15, 'of beer', ['tins']], [a + 17, 'What to do in the evening', ['take a small boat on the river', 'a boat on the river', 'boat']], [a + 17, 'Where to stay', ['in a homestay', 'a homestay', 'stay in a homestay', 'in a homestay near the old town']],
  [a + 17, 'Something to buy', ['some clothes', 'buy clothes']], [a + 17, 'Bus leaves at', ['half past seven', 'seven thirty']], [a + 17, 'Time: ____', ['half past two', 'two thirty']], [a + 17, 'Back in Hà Nội at about', ['four', '4 o’clock']],
  [a + 22, 'T-shirt', ['T shirt', 'tshirt']], [a + 24, 'For my ____', ['main']]
];
const BOT = [];
module.exports = { LENH, NGHE, THAY, DE, CAU, THEM, BOT, O6 };
