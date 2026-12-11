/* =========================================================
   Nội dung khóa VSTEP — soạn theo cấu trúc một buổi học của handout:
   1 Vocabulary · 2 Noticing · 3 Grammar · 4 Practice · 5 VSTEP
   Mỗi trang có đúng MỘT tương tác; học viên bấm "Tiếp" cho đến hết buổi.
   Câu hỏi do trung tâm soạn theo dạng đề VSTEP, không phải đề thi chính thức.

   Các loại trang (kind):
   cards    – thẻ từ: đoán nghĩa từ ví dụ rồi lật xem nghĩa
   theory   – bảng lý thuyết + 1 câu kiểm tra nhanh
   dialogue – lời thoại (có nút nghe) + 1 câu hỏi
   mc       – trắc nghiệm (có thể kèm tranh, câu, đoạn đọc hoặc đoạn nghe)
   type     – gõ đáp án vào chỗ trống
   order    – bấm các ô chữ để ghép thành câu
   speak    – nói theo giờ, ghi âm (nếu trình duyệt cho phép) và tự chấm
   write    – viết bài, đếm từ, tự chấm theo tiêu chí
   ========================================================= */
(function (A) {
  A.VSTEP_SESSIONS = [
    {
      id: 'v1', no: 1, title: 'All about you', sub: 'Where are you from? – I’m from Hue. And you?', mins: 45,
      focus: [['G', 'Thì hiện tại đơn & hiện tại tiếp diễn'], ['V', 'Thói quen hằng ngày'], ['VSTEP', 'Listening Part 1, Speaking Part 1']],
      parts: [
        {
          key: 'vocab', name: 'Vocabulary', title: 'Daily routines', mins: 10,
          tips: ['Đọc câu ví dụ trước, đoán nghĩa rồi mới lật thẻ.', 'Học theo cụm: get up early, have lunch, go to work.', 'Đọc to câu ví dụ để nhớ cả cách phát âm.'],
          pages: [
            { kind: 'cards', instr: 'Đọc câu ví dụ, đoán nghĩa của cụm từ in đậm rồi bấm vào thẻ để xem nghĩa.',
              items: [
                ['grow up', 'lớn lên', 'I grew up in Hue, but now I live in Hanoi.'],
                ['live with', 'sống cùng', 'At the moment I live with my parents and my younger brother.'],
                ['get up', 'thức dậy, ra khỏi giường', 'I wake up at six, but I don’t get up until quarter past.'],
                ['commute', 'đi lại giữa nhà và nơi làm', 'I commute to work by motorbike. It takes 20 minutes.'],
                ['have lunch', 'ăn trưa', 'We normally have lunch at a small rice restaurant near the office.'],
                ['free time', 'thời gian rảnh', 'In my free time, I watch Korean films on my phone.']
              ] },
            { kind: 'match', p: 'Nối cụm từ với nghĩa tiếng Việt', pairs: [['grow up', 'lớn lên'], ['live with', 'sống cùng'], ['get up', 'thức dậy'], ['commute', 'đi lại tới chỗ làm']], ro: [2, 0, 3, 1], ex: 'Bốn cụm từ chính của phần Vocabulary.' },
            { kind: 'mc', instr: 'Chọn đáp án đúng.', pic: 'home', p: '“grow up” nghĩa là gì?', opts: ['Lớn lên', 'Thức dậy', 'Sống cùng', 'Đi lại'], a: 0, ex: 'Grow up = lớn lên. “I grew up in Hue” = Tôi lớn lên ở Huế.' },
            { kind: 'mc', instr: 'Chọn từ còn thiếu.', pic: 'family', s: 'I ____ with my parents and my younger brother.', p: 'Chọn động từ đúng', opts: ['live', 'grow', 'get', 'commute'], a: 0, ex: 'Live with = sống cùng ai đó.' },
            { kind: 'type', instr: 'Gõ từ còn thiếu.', p: 'Hoàn thành câu hỏi', s: 'What time do you usually get ____?', acc: ['up'], a: 'up', ex: 'Get up = thức dậy, ra khỏi giường.' },
            { kind: 'mc', instr: 'Chọn câu trả lời phù hợp nhất.', pic: 'station', p: '“How do you commute to work?”', opts: ['By bus. It takes about 30 minutes.', 'I work in a bank.', 'At 8 a.m.', 'Yes, I do.'], a: 0, ex: 'Commute hỏi về cách đi lại. Trả lời: By + phương tiện + thời gian.' },
            { kind: 'type', instr: 'Gõ cụm từ nghĩa là “thời gian rảnh”.', p: 'In my ____ ____, I play badminton.', acc: ['free time'], a: 'free time', ex: 'Free time = thời gian rảnh.' }
          ]
        },
        {
          key: 'notice', name: 'Noticing', title: 'Find the rule', mins: 5,
          tips: ['Tự tìm quy tắc trước khi đọc lý thuyết sẽ giúp nhớ lâu hơn.', 'Để ý từ đứng ngay trước chủ ngữ trong câu hỏi.', 'Dấu hiệu thời gian: every day, usually → hiện tại đơn; now, at the moment → hiện tại tiếp diễn.'],
          pages: [
            { kind: 'dialogue', instr: 'Nghe hoặc đọc lời thoại. Tom vừa đến câu lạc bộ tiếng Anh và làm quen với Minh.',
              lines: [['Tom', 'Hi, I’m Tom. Where are you from?'], ['Minh', 'I’m from Nam Dinh, but I live in Hanoi now. And you?'], ['Tom', 'I’m from Melbourne. What do you do?'], ['Minh', 'I’m an accountant, but at the moment I’m studying for my VSTEP exam.'], ['Tom', 'Great! What time do you usually get up?'], ['Minh', 'At six. I start work at eight.']],
              p: 'Minh đang làm gì trong thời gian này?', opts: ['Làm kế toán ở Nam Dinh', 'Ôn thi VSTEP', 'Dạy tiếng Anh', 'Chuyển đến Melbourne'], a: 1, ex: '“At the moment I’m studying for my VSTEP exam” – hành động đang diễn ra trong giai đoạn này.' },
            { kind: 'mc', instr: 'Tìm quy tắc.', p: 'Trong câu “What do you do?” và “What time do you usually get up?”, từ nào đứng ngay trước chủ ngữ “you”?', opts: ['do', 'what', 'usually', 'time'], a: 0, ex: 'Câu hỏi với động từ thường cần trợ động từ do/does/did đứng trước chủ ngữ.' },
            { kind: 'mc', instr: 'Tìm quy tắc.', s: '“I live in Hanoi now.” và “At the moment I’m studying for my VSTEP exam.”', p: 'Câu nào nói về việc tạm thời, đang diễn ra?', opts: ['Câu 1: I live in Hanoi', 'Câu 2: I’m studying for my exam', 'Cả hai', 'Không câu nào'], a: 1, ex: 'Be + V-ing (I’m studying) diễn tả việc tạm thời, đang diễn ra quanh thời điểm nói.' }
          ]
        },
        {
          key: 'grammar', name: 'Grammar', title: 'Present simple & continuous', mins: 10,
          tips: ['Hiện tại đơn: thói quen, sự thật, lịch trình.', 'Hiện tại tiếp diễn: việc đang xảy ra, việc tạm thời.', 'Động từ chỉ trạng thái (like, know, want) thường không dùng V-ing.'],
          pages: [
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'A. Hiện tại đơn – thói quen và sự thật',
              head: ['Chủ ngữ', 'Động từ', 'Phần còn lại'],
              rows: [['I / You / We / They', 'work', 'in a bank.'], ['He / She / It', 'works', 'from 8 to 5.'], ['Do you', 'get up', 'early?'], ['Where does she', 'live', '?']],
              note: 'Dấu hiệu: always, usually, often, every day, on Mondays.',
              p: 'Chọn câu đúng.', opts: ['She work in a hospital.', 'She works in a hospital.', 'She working in a hospital.', 'She is work in a hospital.'], a: 1, ex: 'He/She/It + động từ thêm -s/-es: She works.' },
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'B. Hiện tại tiếp diễn – đang xảy ra, tạm thời',
              head: ['Chủ ngữ', 'am / is / are', 'V-ing'],
              rows: [['I', 'am', 'studying for an exam.'], ['My sister', 'is', 'living in Da Nang this year.'], ['Are you', '—', 'working at the moment?']],
              note: 'Dấu hiệu: now, at the moment, this week, these days. Không dùng V-ing với like, know, want, need.',
              p: 'Chọn câu đúng.', opts: ['I am knowing the answer.', 'I know the answer.', 'I knowing the answer.', 'I does know the answer.'], a: 1, ex: 'Know là động từ chỉ trạng thái, không dùng ở dạng tiếp diễn.' },
            { kind: 'theory', instr: 'Đọc lỗi người Việt hay mắc, rồi trả lời câu kiểm tra.', title: 'C. Lỗi thường gặp',
              head: ['Sai', 'Đúng'],
              rows: [['Where you live?', 'Where do you live?'], ['She don’t like coffee.', 'She doesn’t like coffee.'], ['I am go to work by bus.', 'I go to work by bus.'], ['What are you do now?', 'What are you doing now?']],
              note: 'Tự kiểm tra 3 bước: (1) Tìm chủ ngữ. (2) Thói quen hay đang diễn ra? (3) Đúng dạng động từ chưa?',
              p: 'Câu nào SAI?', opts: ['Do you usually cook dinner?', 'He is watching TV now.', 'Where works your sister?', 'They don’t live here.'], a: 2, ex: 'Câu đúng: Where does your sister work?' }
          ]
        },
        {
          key: 'practice', name: 'Practice', title: 'Present simple & continuous', mins: 10,
          tips: ['Xác định dấu hiệu thời gian trước khi chọn thì.', 'Câu hỏi có do/does thì động từ chính ở nguyên mẫu.', 'Sai thì đọc lại phần Grammar rồi làm lại.'],
          pages: [
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'Look! The children ____ in the garden.', p: 'Chọn dạng đúng của động từ', opts: ['play', 'plays', 'are playing', 'is playing'], a: 2, ex: '“Look!” cho thấy hành động đang diễn ra → are playing.' },
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'My father ____ the newspaper every morning.', p: 'Chọn dạng đúng của động từ', opts: ['read', 'reads', 'is reading', 'reading'], a: 1, ex: '“Every morning” là thói quen; chủ ngữ ngôi 3 số ít → reads.' },
            { kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự để tạo câu hỏi.', p: 'Sắp xếp thành câu hỏi đúng', bank: ['does', 'your', 'Where', 'work', 'sister'], a: 'Where does your sister work', ex: 'Từ để hỏi + does + chủ ngữ + động từ nguyên mẫu.' },
            { kind: 'type', instr: 'Gõ dạng đúng của động từ trong ngoặc.', p: 'Hoàn thành câu', s: 'I can’t talk now. I ____ (drive).', acc: ['am driving', "'m driving", '’m driving'], a: 'am driving', ex: '“Now” → hiện tại tiếp diễn: I am driving.' },
            { kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự để tạo câu hỏi.', p: 'Sắp xếp thành câu hỏi đúng', bank: ['you', 'are', 'What', 'reading', 'these days'], a: 'What are you reading these days', ex: '“These days” → việc tạm thời: What are you reading…?' },
            { kind: 'mc', type: 'Đúng hay sai', instr: 'Đúng hay sai?', s: '“She is wanting a new phone.”', p: 'Đúng hay sai?', opts: ['Đúng', 'Sai'], a: 1, ex: 'Want là động từ chỉ trạng thái: She wants a new phone.' }
          ]
        },
        {
          key: 'exam', name: 'VSTEP', title: 'Listening Part 1 & Speaking Part 1', mins: 15,
          tips: ['Listening Part 1: 8 thông báo/hướng dẫn ngắn, mỗi bài 1 câu hỏi. Đọc câu hỏi trước khi nghe.', 'Cẩn thận bẫy “thông tin bị sửa lại”: was… but now, instead.', 'Speaking Part 1 (tương tác xã hội): trả lời thẳng + 1 lý do + 1 ví dụ.'],
          pages: [
            { kind: 'mc', instr: 'Listening Part 1. Bấm nghe thông báo rồi chọn đáp án.', pic: 'station',
              audio: 'Attention please. The train to Hai Phong, which was scheduled to leave at nine fifteen, will now depart at nine fifty from platform four.',
              p: 'When will the train leave?', opts: ['9:15', '9:50', '9:05', '4:00'], a: 1, ex: '“Was scheduled to leave at 9:15” là thông tin cũ. “Will now depart at 9:50” mới là đáp án.' },
            { kind: 'mc', instr: 'Listening Part 1. Bấm nghe thông báo rồi chọn đáp án.', pic: 'library',
              audio: 'Good morning, students. Please remember that the library will be closed this Saturday for maintenance. It will reopen on Monday at eight a.m.',
              p: 'Why is the library closed?', opts: ['For a holiday', 'For maintenance', 'For a staff meeting', 'For an exam'], a: 1, ex: '“Closed this Saturday for maintenance” = đóng cửa để bảo trì.' },
            { kind: 'mc', instr: 'Listening Part 1. Bấm nghe tin nhắn rồi chọn đáp án.', pic: 'phone',
              audio: 'Hi Tom, it’s Lan. I was going to meet you at the café at six, but I have to stay late at work. Can we meet at seven thirty instead?',
              p: 'What time will they probably meet?', opts: ['6:00', '6:30', '7:00', '7:30'], a: 3, ex: '“Instead” báo hiệu thông tin được thay đổi: gặp lúc 7:30.' },
            { kind: 'speak', instr: 'Speaking Part 1 – Social interaction. Trả lời câu hỏi trong 30 giây.', q: 'Let’s talk about your daily routine. What do you usually do in the morning?', lim: 30,
              sample: 'I usually get up at six and do some exercise. Then I have breakfast with my family because it’s the only time we can talk together. For example, this morning we had pho and chatted about the weekend.',
              checks: ['Trả lời thẳng', 'Có lý do', 'Có ví dụ'] },
            { kind: 'speak', instr: 'Speaking Part 1 – Social interaction. Trả lời câu hỏi trong 30 giây.', q: 'What are you doing these days to improve your English?', lim: 30,
              sample: 'These days I’m studying for my VSTEP exam, so I’m practising every evening. I’m also watching English videos on YouTube because they help me with listening.',
              checks: ['Dùng thì tiếp diễn đúng', 'Có lý do', 'Có ví dụ'] }
          ]
        }
      ],
      self: [
        ['Dùng hiện tại đơn cho thói quen (I usually get up at six)', 'Đọc lại Grammar A, làm lại Practice 2'],
        ['Dùng hiện tại tiếp diễn cho việc tạm thời (I’m studying for…)', 'Đọc lại Grammar B, làm lại Practice 4'],
        ['Đặt câu hỏi đúng trật tự với do/does', 'Đọc lại Grammar C'],
        ['Nghe bắt thông tin bị sửa lại trong Listening Part 1', 'Nghe lại VSTEP 1–3'],
        ['Trả lời 1 câu Speaking Part 1 trong 30 giây', 'Học khung trả lời thẳng + lý do + ví dụ']
      ]
    },
    {
      id: 'v2', no: 2, title: 'Places & hometown', sub: 'Hue is quieter than Hanoi, but it’s more beautiful.', mins: 50,
      focus: [['G', 'So sánh hơn & so sánh nhất'], ['V', 'Tính từ miêu tả nơi chốn'], ['VSTEP', 'Reading Part 1, Writing Task 1']],
      parts: [
        {
          key: 'vocab', name: 'Vocabulary', title: 'Describing places', mins: 10,
          tips: ['Học tính từ theo cặp trái nghĩa: crowded – peaceful.', 'Thêm trạng từ cho tự nhiên: really, quite, a bit.', 'Ghi lại 3 tính từ để tả quê bạn.'],
          pages: [
            { kind: 'cards', instr: 'Đọc câu ví dụ, đoán nghĩa của tính từ in đậm rồi bấm vào thẻ để xem nghĩa.',
              items: [
                ['crowded', 'đông đúc', 'The Old Quarter is always crowded at the weekend.'],
                ['peaceful', 'yên bình', 'My village is very peaceful. You can hear the birds.'],
                ['polluted', 'ô nhiễm', 'The air in big cities is often polluted.'],
                ['historic', 'có giá trị lịch sử', 'Hue is a historic city with many old temples.'],
                ['convenient', 'thuận tiện', 'Living near a market is really convenient.'],
                ['lively', 'sôi động, nhộn nhịp', 'Da Nang is a lively city with lots of cafés.']
              ] },
            { kind: 'match', p: 'Nối tính từ với nghĩa tiếng Việt', pairs: [['crowded', 'đông đúc'], ['peaceful', 'yên bình'], ['polluted', 'ô nhiễm'], ['lively', 'sôi động']], ro: [3, 1, 0, 2], ex: 'Học theo cặp: crowded ≠ peaceful.' },
            { kind: 'mc', instr: 'Chọn từ trái nghĩa.', pic: 'home', p: 'Từ trái nghĩa với “crowded” là…', opts: ['lively', 'peaceful', 'polluted', 'modern'], a: 1, ex: 'Crowded (đông đúc) ≠ peaceful/quiet (yên bình).' },
            { kind: 'mc', instr: 'Chọn từ còn thiếu.', pic: 'lantern', s: 'Hoi An is a ____ town with houses that are over 200 years old.', p: 'Chọn tính từ phù hợp', opts: ['polluted', 'historic', 'convenient', 'crowded'], a: 1, ex: 'Nhà hơn 200 năm tuổi → historic (có giá trị lịch sử).' },
            { kind: 'type', instr: 'Gõ tính từ nghĩa là “thuận tiện”.', p: 'Living near a bus stop is very ____.', acc: ['convenient'], a: 'convenient', ex: 'Convenient = thuận tiện.' },
            { kind: 'mc', instr: 'Chọn câu tự nhiên nhất.', p: 'Bạn muốn nói thành phố hơi ồn.', opts: ['The city is a bit noisy.', 'The city is bit noise.', 'The city is a noisy bit.', 'The city noisy a bit.'], a: 0, ex: 'A bit + tính từ = hơi…: a bit noisy.' }
          ]
        },
        {
          key: 'notice', name: 'Noticing', title: 'Find the rule', mins: 5,
          tips: ['Để ý tính từ ngắn và tính từ dài thay đổi thế nào khi so sánh.', 'Sau so sánh hơn luôn có than.', 'Good, bad, far có dạng bất quy tắc.'],
          pages: [
            { kind: 'dialogue', instr: 'Nghe hoặc đọc lời thoại. Lan và Mai đang so sánh quê của mình.',
              lines: [['Lan', 'Hue is quieter than Hanoi, and the food is cheaper.'], ['Mai', 'Yes, but Hanoi is more exciting. There are more things to do.'], ['Lan', 'True. But I think Hue is the most beautiful city in Vietnam!'], ['Mai', 'Well, the weather in Hue is worse. It rains a lot in autumn.']],
              p: 'Theo Lan, thành phố đẹp nhất Việt Nam là…', opts: ['Hanoi', 'Hue', 'Da Nang', 'Hoi An'], a: 1, ex: '“Hue is the most beautiful city in Vietnam.”' },
            { kind: 'mc', instr: 'Tìm quy tắc.', s: 'quiet → quieter · cheap → cheaper · exciting → more exciting', p: 'Tính từ dài (2 âm tiết trở lên) so sánh hơn thế nào?', opts: ['Thêm -er', 'Thêm more phía trước', 'Thêm most phía trước', 'Không thay đổi'], a: 1, ex: 'Tính từ dài: more + adj + than (more exciting than).' },
            { kind: 'mc', instr: 'Tìm quy tắc.', s: 'The weather in Hue is worse.', p: '“worse” là dạng so sánh hơn của…', opts: ['bad', 'good', 'far', 'wet'], a: 0, ex: 'Bad → worse → the worst (bất quy tắc).' }
          ]
        },
        {
          key: 'grammar', name: 'Grammar', title: 'Comparatives & superlatives', mins: 10,
          tips: ['Một âm tiết: -er / the -est.', 'Kết thúc bằng -y: bỏ y thêm -ier / -iest (busy → busier).', 'Hai âm tiết trở lên: more / the most.'],
          pages: [
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'A. So sánh hơn và so sánh nhất',
              head: ['Tính từ', 'So sánh hơn', 'So sánh nhất'],
              rows: [['cheap', 'cheaper than', 'the cheapest'], ['big', 'bigger than', 'the biggest'], ['busy', 'busier than', 'the busiest'], ['modern', 'more modern than', 'the most modern'], ['good / bad', 'better / worse', 'the best / the worst']],
              note: 'Nhấn mạnh: much / a lot / a bit + so sánh hơn (much bigger, a bit cheaper).',
              p: 'Chọn câu đúng.', opts: ['Da Nang is more big than Hue.', 'Da Nang is bigger than Hue.', 'Da Nang is biggest than Hue.', 'Da Nang is the bigger than Hue.'], a: 1, ex: 'Big → bigger (gấp đôi phụ âm) + than.' },
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'B. So sánh bằng',
              head: ['Cấu trúc', 'Ví dụ'],
              rows: [['as + adj + as', 'My town is as quiet as a village.'], ['not as + adj + as', 'Hue is not as crowded as Hanoi.']],
              note: '“Not as … as” là cách nói lịch sự hơn so với “less … than”.',
              p: '“Hue is not as crowded as Hanoi” nghĩa là…', opts: ['Hue đông hơn Hà Nội', 'Hue ít đông hơn Hà Nội', 'Hue đông bằng Hà Nội', 'Hà Nội ít đông hơn Hue'], a: 1, ex: 'Not as crowded as = không đông bằng.' }
          ]
        },
        {
          key: 'practice', name: 'Practice', title: 'Comparing places', mins: 10,
          tips: ['Đếm âm tiết của tính từ trước khi chọn -er hay more.', 'Có “the” và “in/of” → thường là so sánh nhất.', 'Sai thì xem lại Grammar A.'],
          pages: [
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'Ho Chi Minh City is ____ city in Vietnam.', p: 'Chọn dạng đúng', opts: ['the largest', 'larger', 'the most large', 'more large'], a: 0, ex: '“In Vietnam” → so sánh nhất: the largest.' },
            { kind: 'type', instr: 'Gõ dạng so sánh hơn của tính từ trong ngoặc.', p: 'Hoàn thành câu', s: 'Life in the countryside is ____ (peaceful) than life in the city.', acc: ['more peaceful'], a: 'more peaceful', ex: 'Peaceful có 2 âm tiết → more peaceful.' },
            { kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự.', p: 'Sắp xếp thành câu đúng', bank: ['is', 'than', 'Hanoi', 'busier', 'Hue'], a: 'Hanoi is busier than Hue', ex: 'Busy → busier + than.' },
            { kind: 'mc', instr: 'Chọn đáp án đúng.', s: 'The traffic today is ____ than yesterday.', p: 'Chọn dạng đúng', opts: ['badder', 'more bad', 'worse', 'worst'], a: 2, ex: 'Bad → worse (bất quy tắc).' },
            { kind: 'type', instr: 'Gõ từ còn thiếu.', p: 'Hoàn thành câu so sánh bằng', s: 'My hometown is not as big ____ Da Nang.', acc: ['as'], a: 'as', ex: 'Not as + adj + as.' }
          ]
        },
        {
          key: 'exam', name: 'VSTEP', title: 'Reading Part 1 & Writing Task 1', mins: 15,
          tips: ['Reading: đọc lướt (skimming) tìm ý chính, đọc quét (scanning) tìm tên, số, ngày.', 'Câu hỏi thường diễn đạt lại (paraphrase) ý trong bài.', 'Writing Task 1: thư/email khoảng 120 từ, trả lời đủ mọi ý trong đề.'],
          pages: [
            { kind: 'mc', instr: 'Reading. Đọc đoạn văn rồi trả lời câu hỏi.', passage: { title: 'Hoi An Old Town', text: ['Hoi An, a small city in central Vietnam, was an important trading port from the 15th to the 19th century. Today, its well-preserved Old Town attracts millions of visitors every year.', 'In 1999, UNESCO recognised it as a World Heritage Site. Visitors especially enjoy the lantern festival, which takes place on the 14th day of every lunar month, when the streets are lit only by colourful lanterns.'] },
              p: 'What is the passage mainly about?', opts: ['Hoi An’s history and attractions', 'How to make lanterns', 'Vietnam’s economy', 'Trading in the 19th century'], a: 0, ex: 'Đoạn 1 nói về lịch sử, đoạn 2 nói về điểm hấp dẫn → ý chính là lịch sử và điểm thu hút.' },
            { kind: 'mc', instr: 'Reading. Đọc lại đoạn văn rồi trả lời câu hỏi.', passage: { title: 'Hoi An Old Town', text: ['Hoi An, a small city in central Vietnam, was an important trading port from the 15th to the 19th century. Today, its well-preserved Old Town attracts millions of visitors every year.', 'In 1999, UNESCO recognised it as a World Heritage Site. Visitors especially enjoy the lantern festival, which takes place on the 14th day of every lunar month, when the streets are lit only by colourful lanterns.'] },
              p: 'The word “well-preserved” is closest in meaning to…', opts: ['newly built', 'kept in good condition', 'very crowded', 'recently damaged'], a: 1, ex: 'Well-preserved = được giữ gìn tốt (kept in good condition).' },
            { kind: 'mc', instr: 'Reading. Đọc lại đoạn văn rồi trả lời câu hỏi.', passage: { title: 'Hoi An Old Town', text: ['Hoi An, a small city in central Vietnam, was an important trading port from the 15th to the 19th century. Today, its well-preserved Old Town attracts millions of visitors every year.', 'In 1999, UNESCO recognised it as a World Heritage Site. Visitors especially enjoy the lantern festival, which takes place on the 14th day of every lunar month, when the streets are lit only by colourful lanterns.'] },
              p: 'According to the passage, which statement is TRUE?', opts: ['Hoi An is still a major port today.', 'The lantern festival happens once a year.', 'UNESCO recognised Hoi An in 1999.', 'Few tourists visit Hoi An.'], a: 2, ex: '“In 1999, UNESCO recognised it as a World Heritage Site.”' },
            { kind: 'mc', instr: 'Writing Task 1. Chọn câu mở đầu phù hợp.', pic: 'letter', p: 'Bạn của bạn hỏi về quê bạn. Câu mở đầu email nào phù hợp nhất?', opts: ['Dear Sir or Madam, I am writing to complain…', 'Hi Anna, thanks for your email. It was great to hear from you!', 'To whom it may concern,', 'Yours faithfully, Lan'], a: 1, ex: 'Thư cho bạn bè là thư thân mật: Hi + tên, cảm ơn thư của bạn.' },
            { kind: 'write', instr: 'Writing Task 1. Viết email khoảng 120 từ.', min: 120, lim: 1200,
              prompt: 'You received an email from your English friend, Anna: “I’m planning to visit Vietnam next summer. Can you tell me about your hometown? What is it like, what can I do there, and when is the best time to visit?” Write an email to Anna answering her questions.',
              sample: 'Hi Anna,\n\nThanks for your email. It’s great that you’re coming to Vietnam!\n\nI’m from Hue, a historic city in central Vietnam. It’s much quieter than Hanoi, and the people are really friendly. There are lots of things to do. You can visit the Imperial City, take a boat trip on the Perfume River and try bun bo Hue, which is the most famous dish here.\n\nThe best time to visit is from February to April, because the weather is cooler and it doesn’t rain much. Try to avoid October and November, when there are often floods.\n\nLet me know your plans and I’ll show you around!\n\nBest wishes,\nLan',
              checks: ['Trả lời đủ 3 ý', 'Có lời chào & kết thư', 'Dùng so sánh hơn/nhất', 'Đủ khoảng 120 từ'] }
          ]
        }
      ],
      self: [
        ['Dùng 6 tính từ miêu tả nơi chốn', 'Xem lại thẻ từ ở phần Vocabulary'],
        ['So sánh hơn với -er và more', 'Đọc lại Grammar A, làm lại Practice 2'],
        ['So sánh nhất và dạng bất quy tắc (better, worse)', 'Đọc lại Grammar A'],
        ['Tìm ý chính và đoán nghĩa từ trong Reading', 'Làm lại VSTEP 1–3'],
        ['Viết email thân mật khoảng 120 từ', 'So bài với bài mẫu ở phần Đáp án']
      ]
    }
  ];

  /* Các buổi tiếp theo trong lộ trình (đang cập nhật) */
  A.VSTEP_UPCOMING = [
    { no: 3, title: 'Work & study', focus: 'Thì quá khứ đơn · Listening Part 2' },
    { no: 4, title: 'Health & lifestyle', focus: 'Should / must · Speaking Part 2' },
    { no: 5, title: 'Technology', focus: 'Hiện tại hoàn thành · Reading Part 2' },
    { no: 6, title: 'Environment', focus: 'Câu điều kiện · Writing Task 2' },
    { no: 7, title: 'Travel & culture', focus: 'Mệnh đề quan hệ · Listening Part 3' },
    { no: 8, title: 'Mock test', focus: 'Thi thử 4 kỹ năng · Speaking Part 3' }
  ];

  /* Nội dung buổi của các khóa khác khóa chính: { mã khóa: [buổi, ...] }, buổi gắn với dòng lộ trình qua số buổi (no) */
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  const MAINC = () => A.MAIN_COURSE || 'vstep-b1';
  const okS = (s) => s && typeof s === 'object' && Array.isArray(s.parts);
  A.sessionsOf = (cid) => (cid === MAINC() ? A.VSTEP_SESSIONS : (((A.COURSE_SESSIONS || {})[cid]) || []).filter(okS));
  A.courseOfSession = (id) => { if (A.VSTEP_SESSIONS.some((s) => s.id === id)) return MAINC(); const C = A.COURSE_SESSIONS || {}; return Object.keys(C).find((k) => k !== MAINC() && (C[k] || []).some((s) => okS(s) && s.id === id)) || null; };
  A.findSession = (id) => { const c = A.courseOfSession(id); return c ? A.sessionsOf(c).find((s) => s.id === id) : undefined; };
  /* Khóa có bài học để vào học: khóa chính, hoặc khóa đã soạn ít nhất một buổi */
  A.courseHasLessons = (c) => !!c && (c.id === MAINC() ? !!c.content || A.VSTEP_SESSIONS.length > 0 : A.sessionsOf(c.id).length > 0);
  /* Vị trí buổi trong trình soạn (#/soan/khoa-hoc/<khóa>/<vị trí>): khóa chính theo thứ tự buổi, khóa khác theo dòng lộ trình cùng số buổi */
  A.studioSi = (cid, S) => (cid === MAINC() ? A.VSTEP_SESSIONS.indexOf(S) : ((A.SYLLABUS || {})[cid] || []).findIndex((r) => String(r[0]) === String(S.no)));
  /* Các dòng lộ trình chưa có nội dung, hiện "Đang cập nhật" */
  A.upcomingOf = (cid) => { if (cid === MAINC()) return A.VSTEP_UPCOMING || []; const ss = A.sessionsOf(cid); return ((A.SYLLABUS || {})[cid] || []).filter((r) => !ss.some((s) => String(s.no) === String(r[0]))).map((x) => ({ no: x[0], title: x[1], focus: x[2] })); };
  /* Trải phẳng các trang của một buổi: [{pi, gi, page}] */
  A.flatPages = (s) => { const out = []; s.parts.forEach((p, pi) => p.pages.forEach((page, gi) => out.push({ pi, gi, page }))); return out; };
})(window.App);
