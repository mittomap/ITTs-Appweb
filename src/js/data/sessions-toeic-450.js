/* TOEIC 450: nội dung các buổi đã soạn (video tương tác, cấu trúc trang 'tvideo': src/js/views/tvideo.js).
   Buổi 1 đến 3 là BÀI MẪU để duyệt cách học: gom đủ mọi tình huống của video và mọi dạng câu hỏi (bảng ở docs/luong/hoc-toeic.md, mục Bài mẫu).
   free: '1' = mở cho mọi người để xem thử (đổi ở trình soạn › Thông tin buổi). Hai video YouTube là video công khai của người khác, mốc dừng lấy theo mục lục trong mô tả video, các mốc ở giữa mục (95, 210, 385, 600 giây) là ước chừng; có video của The Tutors thì thay link và đặt lại mốc trong admin.
   Video chữ tự dựng: scripts/toeic-mau/dung-video.js. Các buổi còn lại lấy tên từ A.SYLLABUS và hiện "Sắp mở". */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  A.COURSE_SESSIONS['toeic-450'] = [
    { id: 't45s1', no: 1, free: '1', title: 'Từ loại theo vị trí', sub: 'Nhận ra chỗ cần danh từ, động từ, tính từ, trạng từ (Part 5)', mins: 32,
      focus: [['Ngữ pháp', 'Danh từ, động từ, tính từ, trạng từ đứng ở đâu trong câu'], ['Dạng đề', 'Part 5: điền từ vào câu'], ['Cách học', 'Video tương tác, rồi bài luyện ngắn']],
      parts: [
        { key: 'video', name: 'Video', title: 'Tính từ và trạng từ', mins: 18,
          tips: ['Mỗi chấm trên thanh hành trình là một câu hỏi. Bấm chấm đã trả lời để xem lại đoạn đó.', 'Nhiều trạng từ có đuôi -ly, nhưng well, fast, always thì không.', 'Video nói tiếng Anh. Nghe chưa kịp thì bấm nút 1x để đổi sang 0.75x, hoặc bấm Lùi 10 giây.'],
          pages: [
            { kind: 'tvideo', p: 'Tính từ và trạng từ, từ dễ tới khó', instr: 'Video tiếng Anh của Oxford Online English trên YouTube, dừng 10 lần để hỏi bạn.', src: 'https://www.youtube.com/watch?v=UlNuPWiyK9Y',
              segs: [
                { id: 'g1', name: 'Mở đầu', note: 'Tính từ (adjective) nói về người, vật: a careful driver. Trạng từ (adverb) nói rõ cách làm: She drives carefully.', from: 0, to: 50,
                  ask: { kind: 'tf', p: 'Trong câu này, carefully là trạng từ.', s: 'She drives carefully.', a: true, ex: 'Carefully nói rõ việc lái xe được làm như thế nào, nên là trạng từ.' } },
                { id: 'g2', name: 'Mức 1: nhận ra tính từ', note: 'Tính từ chỉ làm một việc: nói về danh từ.', from: 50, to: 95,
                  ask: { kind: 'mc', p: 'Từ nào là tính từ? Our new office is really quiet.', opts: ['office', 'really', 'quiet'], a: 2, ex: 'Quiet nói về văn phòng nên là tính từ. Really là trạng từ, office là danh từ.' } },
                { id: 'g3', name: 'Mức 1: nhận ra trạng từ', note: 'Trạng từ hay có đuôi -ly, nhưng well, always thì không.', from: 95, to: 142,
                  ask: { kind: 'hot', p: 'Chạm vào trạng từ trong câu.', s: 'The new manager [[quickly]] answered every difficult question.', ex: 'Quickly cho biết người quản lý trả lời như thế nào. New và difficult là tính từ vì đứng trước danh từ.' }, goNo: '@lai' },
                { id: 'g4', name: 'Mức 2: đặt tính từ vào đâu', note: 'Tính từ đứng trước danh từ, hoặc sau be, look, feel.', from: 142, to: 210,
                  ask: { kind: 'fill', p: 'Chọn từ điền vào chỗ trống', s: 'He gave a {{1}} answer and looked {{2}}.', blanks: [['clear', [], ['clearly']], ['happy', [], ['happily']]], ex: 'Trước danh từ answer cần tính từ clear. Sau looked (trông có vẻ) cũng cần tính từ: happy.' } },
                { id: 'g5', name: 'Mức 2: đặt trạng từ vào đâu', note: 'Trạng từ chỉ tần suất (always, often) đứng trước động từ thường, sau be.', from: 210, to: 285,
                  ask: { kind: 'ms', p: 'Những câu nào đặt từ đúng chỗ? Chọn tất cả câu đúng.', opts: ['She always checks her email.', 'He is a carefully driver.', 'The food was really good.', 'They answered the phone polite.'], a: [0, 2], ex: 'Always đứng trước checks; really đứng trước good. Câu sai sửa lại: a careful driver; answered the phone politely.' } },
                { id: 'g6', name: 'Mức 3, phần đầu', note: 'Good là tính từ, well là trạng từ: a good speaker, speak well.', from: 285, to: 385,
                  ask: { kind: 'dd', p: 'Chọn từ đúng cho mỗi ô', s: 'She is a {{1}} speaker. She speaks very {{2}}.', blanks: [['good', ['well']], ['well', ['good']]], ex: 'Trước danh từ speaker dùng tính từ good. Nói về cách nói thì dùng trạng từ well.' } },
                { id: 'g7', name: 'Mức 3, phần sau', note: 'Fast, hard, late vừa là tính từ vừa là trạng từ, không thêm -ly khi nói về cách làm.', from: 385, to: 494,
                  ask: { kind: 'open', p: 'Viết dạng đúng của fast: The team worked very ___.', a: 'fast', acc: [], ex: 'Trạng từ của fast vẫn là fast. Không có từ fastly.' }, goNo: '@lai' },
                { id: 'g8', name: 'Mức 4, phần đầu', note: 'Hard là chăm chỉ, hardly là hầu như không.', from: 494, to: 600,
                  ask: { kind: 'mc', p: 'Câu nào nghĩa là: Anh ấy hầu như không làm việc?', opts: ['He works hard.', 'He hardly works.', 'He is a hard worker.'], a: 1, ex: 'Hardly nghĩa là hầu như không. Works hard nghĩa là làm việc chăm chỉ.' } },
                { id: 'g9', name: 'Mức 4, phần sau', note: 'Late là trễ, lately là gần đây.', from: 600, to: 705,
                  ask: { kind: 'tf', p: 'Câu này nghĩa là dạo này cô ấy đi làm trễ.', s: 'She has been busy lately.', a: false, ex: 'Lately nghĩa là gần đây: dạo này cô ấy bận. Đi trễ là arrive late.' } },
                { id: 'g10', name: 'Mức 5', note: 'Tính từ ghép có số thì danh từ bên trong không thêm -s: a five-minute break.', from: 705, to: 0,
                  ask: { kind: 'mc', p: 'We had a ___ meeting.', opts: ['two-hours', 'two-hour', 'two hours'], a: 1, ex: 'Tính từ ghép với số không thêm -s: a two-hour meeting.' } }
              ],
              ex: 'Tính từ nói về danh từ, trạng từ nói rõ cách làm, mức độ, tần suất.' }
          ] },
        { key: 'video2', name: 'Video', title: 'Từ loại theo vị trí (rẽ nhánh)', mins: 2,
          tips: ['Nhìn từ ngay trước và ngay sau chỗ trống trước khi đọc cả câu.', 'Có danh từ ngay sau chỗ trống thì thường chọn tính từ. Không có mà phía trước là the, a, an thì chọn danh từ. Cần từ nói rõ cách làm thì chọn trạng từ.', 'Trả lời sai thì video có đoạn giảng lại đúng chỗ bạn nhầm. Câu trong đoạn giảng lại không tính điểm.'],
          pages: [
            { kind: 'tvideo', p: 'Từ loại theo vị trí trong câu Part 5', instr: 'Đây là video mẫu, chưa có tiếng. Xem và trả lời câu hỏi khi video dừng.', src: 'assets/toeic/mau-tu-loai.mp4',
              segs: [
                { id: 'd1', name: 'Mỗi từ loại có một chỗ đứng', note: 'Trong câu cơ bản, danh từ đứng đầu câu và sau động từ, động từ đứng giữa. Ví dụ: The manager signed the contract.', from: 0, to: 14,
                  ask: { kind: 'mc', p: 'The ___ signed the contract yesterday.', opts: ['manage', 'manager', 'managerial', 'managed'], a: 1, ex: 'Sau the và trước động từ signed cần một danh từ chỉ người: manager (người quản lý).' }, goBy: ['d2a', '', 'd2b', 'd2a'], goOk: 'd3' },
                { id: 'd2a', name: 'Vì sao không dùng động từ ở đây?', note: 'Cụm bắt đầu bằng the cần một danh từ, có thể có tính từ đứng trước: the manager, the new manager. Động từ (manage) không đứng ở đây.', from: 14, to: 24, next: 'd3' },
                { id: 'd2b', name: 'Vì sao không dùng tính từ ở đây?', note: 'Tính từ cần một danh từ ngay sau nó: the managerial team. Đứng một mình trước động từ thì phải là danh từ.', from: 24, to: 34, next: 'd3' },
                { id: 'd3', name: 'Tính từ đứng trước danh từ', note: 'a / an / the + tính từ + danh từ. Đuôi hay gặp: -ful, -ive, -al, -able.', from: 34, to: 48,
                  ask: { kind: 'mc', p: 'We had a very ___ meeting with the client.', opts: ['success', 'successfully', 'successful', 'succeed'], a: 2, ex: 'Ngay sau chỗ trống là danh từ meeting, ngay trước là very, nên cần tính từ: successful.' }, goOk: 'd4', goNo: 'd3x' },
                { id: 'd3x', name: 'Xem lại: tìm danh từ đứng sau chỗ trống', note: 'We had a very ___ meeting: có danh từ meeting ngay sau, nên chỗ trống là tính từ.', from: 48, to: 58,
                  ask: { kind: 'mc', p: 'She gave a ___ answer to the customer.', opts: ['clear', 'clearly', 'clarity', 'clearness'], a: 0, ex: 'Ngay sau chỗ trống là danh từ answer nên cần tính từ: clear.' }, next: 'd4' },
                { id: 'd4', name: 'Trạng từ đi với động từ', note: 'Trạng từ nói rõ việc được làm như thế nào: checks the report carefully.', from: 58, to: 72,
                  ask: { kind: 'open', p: 'Viết dạng đúng của careful: He checked the invoice ___.', a: 'carefully', acc: [], ex: 'Từ này nói rõ việc kiểm tra được làm như thế nào, nên là trạng từ: carefully.' }, goNo: '@lai', next: 'd5' },
                { id: 'd5', name: 'Ba câu hỏi trước khi chọn đáp án', note: 'Ngay sau chỗ trống có danh từ không? Không có, phía trước là the, a, an? Từ cần điền nói rõ cách làm?', from: 72, to: 84 }
              ],
              ex: 'Nhìn từ đứng ngay trước và ngay sau chỗ trống để biết cần từ loại nào.' }
          ] },
        { key: 'practice', name: 'Bài luyện', title: 'Part 5: chọn đúng từ loại', mins: 12,
          tips: ['Đọc phần quanh chỗ trống trước, đủ để chọn thì không cần dịch cả câu.', 'Đuôi -tion, -ment, -er thường là danh từ; -ly thường là trạng từ.', 'Chưa chắc thì hỏi: từ này nói về người, vật (tính từ) hay về cách làm (trạng từ)?'],
          pages: [
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'The company will announce its ___ next Monday.', opts: ['decide', 'decision', 'decisive', 'decisively'], a: 1, ex: 'Sau its (tính từ sở hữu) cần danh từ: decision (quyết định).' },
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'Please read the instructions ___ before using the machine.', opts: ['careful', 'care', 'carefully', 'caring'], a: 2, ex: 'Từ cần điền nói rõ việc đọc được làm như thế nào, nên là trạng từ: carefully.' },
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'Our hotel offers ___ rooms at a low price.', opts: ['comfort', 'comfortably', 'comforts', 'comfortable'], a: 3, ex: 'Ngay sau chỗ trống là danh từ rooms nên cần tính từ: comfortable.' },
            { kind: 'cat', instr: 'Bấm thẻ rồi bấm nhóm để xếp.', p: 'Xếp mỗi từ vào đúng nhóm từ loại', groups: [['Danh từ', ['payment', 'employer']], ['Tính từ', ['helpful', 'active']], ['Trạng từ', ['quickly', 'recently']]], ex: 'Đuôi -ment, -er thường là danh từ; -ful, -ive thường là tính từ; -ly thường là trạng từ.' },
            { kind: 'hot', instr: 'Chạm vào từ dùng sai từ loại.', p: 'Từ nào dùng sai từ loại?', s: 'The new [[assist]] answered the phone politely.', ex: 'Sau The new cần danh từ chỉ người: assistant. Assist là động từ.' },
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'Ms. Lee is responsible for the ___ of new staff.', opts: ['train', 'trained', 'training', 'trainable'], a: 2, ex: 'Sau the và trước of cần danh từ: training (việc đào tạo).' }
          ] }
      ],
      self: [['Tôi nói được danh từ, động từ, tính từ, trạng từ đứng ở đâu trong câu.', 'Xem lại video từ đầu, để ý các ô màu.'], ['Tôi chọn được từ loại đúng trong câu Part 5 mà không cần dịch cả câu.', 'Làm lại phần Bài luyện, chỉ nhìn từ trước và sau chỗ trống.']] },

    { id: 't45s2', no: 2, free: '1', title: 'Part 1: tranh một người', sub: 'Nghe động từ chỉ hành động đang diễn ra', mins: 20,
      focus: [['Dạng đề', 'Part 1: nghe 4 câu, chọn câu tả đúng tranh'], ['Từ vựng', 'Động từ hay gặp trong tranh công việc'], ['Cách học', 'Video tương tác, rồi bài nghe ngắn']],
      parts: [
        { key: 'video', name: 'Video', title: 'Cách làm Part 1', mins: 3,
          tips: ['Xem kỹ tranh trước khi nghe: ai, đang làm gì, ở đâu, cầm gì.', 'Part 1 không in câu trả lời trong đề, bạn phải nghe.', 'Câu nhắc tới thứ không có trong tranh là câu sai.'],
          pages: [
            { kind: 'tvideo', p: 'Mẹo làm TOEIC Part 1', instr: 'Video tiếng Anh, công khai trên YouTube. Video dừng 3 lần, lần đầu ở giây 28.', src: 'https://www.youtube.com/watch?v=pc3sNvK122U',
              segs: [
                { id: 'h1', name: 'Giới thiệu Part 1', note: 'Part 1 có 6 tranh. Mỗi tranh bạn nghe 4 câu và chọn câu tả đúng nhất. Bốn câu này không in trong đề.', from: 0, to: 28,
                  ask: { kind: 'mc', p: 'Ở Part 1, bạn tìm câu trả lời bằng cách nào?', opts: ['Đọc 4 câu in trong đề', 'Nghe 4 câu, đề chỉ có tranh', 'Viết một câu tả tranh'], a: 1, ex: 'Đề Part 1 chỉ có tranh. Bốn câu A, B, C, D chỉ được đọc một lần.' } },
                { id: 'h2', name: 'Mẹo 1: xem kỹ tranh trước', note: 'Trước khi nghe, nhìn nhanh: người trong tranh đang làm gì, ở đâu, xung quanh có gì.', from: 28, to: 90,
                  ask: { kind: 'fill', p: 'Chọn từ điền vào chỗ trống', s: 'Before you listen, look at the {{1}} and think about what the person is {{2}}.', blanks: [['photograph', [], ['answer sheet']], ['doing', [], ['did']]], ex: 'Xem tranh (photograph) trước và đoán người trong tranh đang làm gì (doing).' } },
                { id: 'h3', name: 'Các mẹo còn lại', note: 'Câu nhắc tới thứ không có trong tranh là câu sai. Cẩn thận với từ nghe gần giống nhau.', from: 90, to: 0,
                  ask: { kind: 'ms', p: 'Khi nghe 4 câu, bạn nên loại câu nào? Chọn tất cả ý đúng.', opts: ['Câu nhắc tới đồ vật không có trong tranh', 'Câu dùng they khi tranh chỉ có một người', 'Câu tả đúng việc người đó đang làm'], a: [0, 1], ex: 'Câu có đồ vật lạ hoặc sai số người là câu sai. Câu tả đúng việc đang làm là câu cần chọn.' } }
              ],
              ex: 'Xem tranh trước, đoán hành động, rồi nghe động từ.' }
          ] },
        { key: 'practice', name: 'Bài nghe', title: 'Nghe và chọn câu đúng', mins: 14,
          tips: ['Nghe động từ đuôi -ing trước, rồi nghe đồ vật.', 'He, she, they giúp loại nhanh câu sai số người.', 'Nghe lại được nhiều lần, nhưng lần đầu nên thử chọn luôn.'],
          pages: [
            { kind: 'cards', instr: 'Đọc câu ví dụ, đoán nghĩa của từ in đậm rồi bấm vào thẻ để xem nghĩa.', items: [['hold', 'cầm, giữ', 'She is holding a cup of coffee.'], ['point at', 'chỉ vào', 'He is pointing at the screen.'], ['lean', 'dựa, nghiêng người', 'A man is leaning against the wall.'], ['load', 'chất hàng lên', 'The workers are loading boxes onto a truck.']] },
            { kind: 'match', instr: 'Bấm một ô bên trái rồi bấm ô phù hợp bên phải.', p: 'Nối cụm động từ với nghĩa tiếng Việt', pairs: [['hold a cup', 'cầm một cái cốc'], ['point at a screen', 'chỉ vào màn hình'], ['lean against a wall', 'dựa vào tường'], ['load a truck', 'chất hàng lên xe tải']], ro: [2, 0, 3, 1], ex: 'Tranh Part 1 hay hỏi hành động của tay: hold, point at, load.' },
            { kind: 'mc', instr: 'Nhìn tranh, nghe 4 câu rồi chọn câu tả đúng tranh.', p: 'Câu nào tả đúng tranh?', pic: 'office', audio: 'A. She is opening a window. B. She is talking on the phone. C. She is carrying a box. D. They are eating lunch.', opts: ['Câu A', 'Câu B', 'Câu C', 'Câu D'], a: 1, ex: 'She is talking on the phone: chị ấy đang nói chuyện điện thoại. Câu D dùng they nhưng tranh chỉ có một người.' },
            { kind: 'tf', instr: 'Nghe một câu rồi chọn đúng hay sai.', p: 'Người đàn ông đang nói chuyện điện thoại.', audio: 'The man is talking on the phone at his desk.', s: '', a: true, ex: 'Talking on the phone: đang nói chuyện điện thoại.' },
            { kind: 'ar', instr: 'Nghe mẫu, rồi bấm Thu âm và đọc to.', p: 'Đọc to câu sau', s: 'She is pointing at the computer screen.', ex: 'Nhấn vào pointing, computer và screen.' },
            { kind: 'dialogue', instr: 'Nghe hoặc đọc lời thoại ở văn phòng.', lines: [['Anna', 'Who is the man near the window?'], ['Ben', 'That is Mr. Park. He is talking to a customer.'], ['Anna', 'Is he busy this afternoon?'], ['Ben', 'Yes, but he is free after four.']], p: 'Ông Park đang làm gì?', opts: ['Nói chuyện với khách hàng', 'Mở cửa sổ', 'Gọi điện thoại', 'Đi về nhà'], a: 0, ex: 'He is talking to a customer.' },
            { kind: 'passage', instr: 'Nghe thông báo rồi trả lời các câu hỏi.', p: 'Nghe thông báo rồi trả lời các câu hỏi', title: 'Thông báo ở cửa hàng', audio: 'Attention, shoppers. The store will close in fifteen minutes. Please take your items to the cashier near the main entrance. Thank you.', text: [''], qs: [
              { kind: 'mc', p: 'Cửa hàng đóng cửa sau bao lâu?', opts: ['5 phút', '15 phút', '50 phút'], a: 1, ex: 'The store will close in fifteen minutes.' },
              { kind: 'tf', p: 'Quầy thu ngân ở gần cửa chính.', s: '', a: true, ex: 'The cashier near the main entrance: quầy thu ngân gần cửa chính.' }], ex: 'Thông báo ngắn thường nói việc gì, khi nào, ở đâu.' }
          ] }
      ],
      self: [['Tôi xem tranh và nói được người trong tranh đang làm gì bằng một câu tiếng Anh.', 'Xem lại thẻ từ, tập nói câu với is / are + động từ đuôi -ing.'], ['Tôi loại được câu nhắc tới thứ không có trong tranh.', 'Làm lại câu có tranh ở phần Bài nghe.']] },

    { id: 't45s3', no: 3, free: '1', title: 'Danh từ và mạo từ', sub: 'Số ít, số nhiều, a / an / the trong câu công việc', mins: 25,
      focus: [['Ngữ pháp', 'a, an, the và danh từ không đếm được'], ['Dạng đề', 'Part 5: điền từ, Part 7: thông báo ngắn'], ['Cách học', 'Video tương tác, bài luyện, thêm Nói và Viết']],
      parts: [
        { key: 'video', name: 'Video', title: 'a, an, the', mins: 2,
          tips: ['Danh từ đếm được số ít luôn cần một từ đứng trước: a, an, the, my, this.', 'a hay an là theo âm đọc: an hour, a uniform.', 'information, equipment, advice không thêm -s.'],
          pages: [
            { kind: 'tvideo', p: 'Khi nào dùng a, an, the', instr: 'Video mẫu, chưa có tiếng. Trả lời đúng hết thì video kết thúc sớm.', src: 'assets/toeic/mau-mao-tu.mp4',
              segs: [
                { id: 'e1', name: 'Lần đầu dùng a / an, nhắc lại dùng the', note: 'I bought a printer. The printer is very fast.', from: 0, to: 12,
                  ask: { kind: 'dd', p: 'Chọn mạo từ cho mỗi ô', s: 'We hired {{1}} assistant last month. {{2}} assistant speaks Japanese.', blanks: [['an', ['a', 'the']], ['The', ['A', 'An']]], ex: 'Lần đầu nhắc tới: an assistant (âm đầu là nguyên âm). Nhắc lại: The assistant.' }, goOk: 'e3', goNo: 'e2' },
                { id: 'e2', name: 'Xem lại: a hay an?', note: 'an office, an hour; a report, a uniform. Nghe âm đầu, không nhìn chữ cái.', from: 12, to: 22, next: 'e4' },
                { id: 'e4', name: 'Thêm tính từ thì đặt ở đâu?', note: 'a / an / the + tính từ + danh từ: a new printer, an old printer. Đoạn này lấy từ video của Buổi 1.', src: 'assets/toeic/mau-tu-loai.mp4', from: 34, to: 48, next: 'e3' },
                { id: 'e3', name: 'Danh từ không đếm được', note: 'information, equipment, advice: không dùng a / an, không thêm -s.', from: 22, to: 34,
                  ask: { kind: 'fill', p: 'Gõ dạng đúng của từ trong ngoặc', s: 'Please send me more {{1}} (information) about the hotel.', blanks: [['information', []]], ex: 'Information không đếm được nên không thêm -s.' }, goOk: '@het', goNo: 'e5' },
                { id: 'e5', name: 'Tóm tắt', note: 'Đếm được số ít: cần a, an, the. Không đếm được: không dùng a, an, không thêm -s.', from: 34, to: 42 }
              ],
              ex: 'Đếm được số ít cần a, an hoặc the. Không đếm được thì không dùng a, an, không thêm -s.' }
          ] },
        { key: 'practice', name: 'Bài luyện', title: 'Danh từ và mạo từ trong câu công việc', mins: 14,
          tips: ['Tìm danh từ trước, rồi hỏi: đếm được không, số ít hay số nhiều?', 'Sau many, several cần danh từ số nhiều; sau much cần danh từ không đếm được.'],
          pages: [
            { kind: 'theory', instr: 'Đọc bảng, rồi trả lời câu kiểm tra ở dưới.', title: 'a, an, the', head: ['Dùng', 'Khi nào', 'Ví dụ'], rows: [['a / an', 'Một thứ, nhắc lần đầu', 'I need a desk.'], ['the', 'Cả hai đã biết thứ nào', 'The desk is too small.'], ['Không có gì', 'Số nhiều hoặc không đếm được, nói chung', 'Offices need equipment.']], note: 'Danh từ đếm được số ít không đứng một mình.', p: 'Chọn câu đúng.', opts: ['She is manager.', 'She is a manager.', 'She is an manager.'], a: 1, ex: 'Manager đếm được, số ít nên cần a.' },
            { kind: 'fill', instr: 'Bấm chọn từ để điền vào chỗ trống.', p: 'Hoàn thành câu', s: 'Several {{1}} asked for {{2}} about the new schedule.', blanks: [['employees', [], ['employee']], ['information', [], ['informations']]], ex: 'Sau several cần số nhiều: employees. Information không thêm -s.' },
            { kind: 'dd', instr: 'Chọn từ đúng cho mỗi ô.', p: 'Hoàn thành câu', s: 'There is {{1}} email from the client. Please print {{2}} email before the meeting.', blanks: [['an', ['a', 'the']], ['the', ['a', 'an']]], ex: 'Lần đầu: an email. Lần sau cả hai đã biết: the email.' },
            { kind: 'ms', instr: 'Chọn tất cả đáp án đúng.', p: 'Từ nào không đếm được?', opts: ['equipment', 'machine', 'advice', 'report'], a: [0, 2], ex: 'Equipment và advice không đếm được. Machine và report đếm được.' },
            { kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự để tạo câu.', p: 'Sắp xếp thành câu đúng', bank: ['a room', 'The manager', 'for', 'booked', 'the meeting'], a: 'The manager booked a room for the meeting', dist: [], ex: 'Chủ ngữ + động từ + tân ngữ + for + mục đích.' },
            { kind: 'open', instr: 'Gõ câu trả lời.', p: 'Dịch sang tiếng Anh: Tôi cần một cái bàn mới.', a: 'I need a new desk', acc: ['I need a new table'], ex: 'Desk đếm được, số ít nên cần a: a new desk.' },
            { kind: 'passage', instr: 'Đọc thông báo rồi trả lời các câu hỏi.', p: 'Đọc thông báo rồi trả lời các câu hỏi', title: 'Notice to all staff', text: ['The printer on the second floor is broken. A technician will repair it on Thursday morning.', 'Until then, please use the printer in the mail room.'], qs: [
              { kind: 'mc', p: 'When will the printer be repaired?', opts: ['On Tuesday', 'On Thursday', 'On Friday'], a: 1, ex: 'A technician will repair it on Thursday morning.' },
              { kind: 'dd', p: 'Chọn từ đúng theo thông báo', s: 'Staff can use {{1}} printer in the mail room.', blanks: [['the', ['an', 'these']]], ex: 'Đã nói rõ máy in nào (ở mail room) nên dùng the.' }], ex: 'Bài thông báo ngắn: tìm việc gì, khi nào, ở đâu.' }
          ] },
        { key: 'more', name: 'Bài luyện', title: 'Luyện thêm: Nói và Viết', mins: 8,
          tips: ['Phần này để luyện thêm. Đề TOEIC Nghe và Đọc không có Nói và Viết.', 'Nói xong, nghe câu mẫu rồi nói lại lần nữa.'],
          pages: [
            { kind: 'speak', instr: 'Trả lời trong 30 giây.', q: 'What is on your desk at work or at home?', lim: 30, checks: ['Kể ít nhất 3 đồ vật', 'Dùng đúng a / an cho danh từ số ít'], sample: 'There is a laptop and a small lamp on my desk. I also have an old notebook and some pens. The lamp was a gift from my sister.' },
            { kind: 'write', instr: 'Viết email ngắn khoảng 40 từ.', prompt: 'You need a new chair for your office. Write a short email to your manager. Say what you need and why.', min: 40, lim: 600, checks: ['Nói rõ bạn cần gì', 'Có lý do', 'Có lời chào và lời kết'], sample: 'Dear Ms. Lan,\nI am writing to ask for a new chair. The chair in my office is old and one of the legs is broken. I sit at my desk all day, so I need a comfortable chair. Could you please order one this week?\nThank you,\nMinh' }
          ] }
      ],
      self: [['Tôi chọn được a, an hay the và nói được lý do.', 'Xem lại video, để ý lần đầu và lần nhắc lại.'], ['Tôi nhớ được vài danh từ không đếm được hay gặp trong công việc.', 'Làm lại câu chọn nhiều đáp án ở phần Bài luyện.']] }
  ];
})(window.App);
