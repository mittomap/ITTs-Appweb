/* TOEIC 450: nội dung các buổi đã soạn (bài giảng video tương tác, cấu trúc trang 'tvideo': src/js/views/tvideo.js).
   Buổi 1 đến 3 là BỘ DEMO để duyệt cách học: tên buổi, tên phần, dòng hướng dẫn ghi rõ đang demo tính năng nào (bảng ở docs/luong/hoc-toeic.md, mục Bài mẫu).
   free: '1' = mở cho mọi người để xem thử (đổi ở trình soạn › Thông tin buổi).
   Video: mau-re-nhanh, mau-mao-tu tự dựng, giọng đọc máy (scripts/toeic-mau/dung-video.js); mau-video-dai ghép từ 3 tập của VOA Learning English, thuộc miền công cộng (scripts/toeic-mau/dai-voa.sh).
   Có bài thật thì thay nội dung ba buổi này. Các buổi còn lại lấy tên từ A.SYLLABUS và hiện "Sắp mở". */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  A.COURSE_SESSIONS['toeic-450'] = [
    { id: 't45s1', no: 1, free: '1', title: 'Demo 1: Bài giảng đi theo câu trả lời', sub: 'Chọn đáp án nào, thầy giải thích đúng đáp án đó', mins: 12,
      focus: [['Demo', 'Mỗi đáp án có đoạn giải thích riêng'], ['Demo', 'Một video dài, 10 điểm tương tác'], ['Demo', 'Thanh hành trình: xem lại từng đoạn']],
      parts: [
        { key: 'video', name: 'Demo rẽ', title: 'Demo: trả lời đúng hay sai, bài giảng đi hướng khác nhau', mins: 5,
          tips: ['Cách thử: câu 1 chọn sai một đáp án, bài giảng chuyển sang đoạn nói vì sao đáp án đó sai.', 'Bấm Làm lại cả phần rồi chọn đáp án khác, bạn sẽ nghe một đoạn giải thích khác.', 'Bảy câu hỏi là bảy dạng dùng được ngay trong bài giảng.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: chọn đáp án nào, thầy giải thích đúng đáp án đó', instr: 'Có {n} điểm tương tác. Thử chọn sai một câu xem bài giảng rẽ đi đâu.', src: 'assets/toeic/mau-re-nhanh.mp4',
              segs: [
                { id: 'm1', name: 'Mỗi từ loại có một chỗ đứng', note: 'Danh từ làm chủ ngữ trước động từ, hoặc tân ngữ sau động từ. Ví dụ: The manager signed the contract.', from: 0, to: 15,
                  ask: { kind: 'mc', p: 'The ___ signed the contract yesterday.', opts: ['manage', 'manager', 'managerial', 'managed'], a: 1, ex: 'Sau the và trước động từ signed cần một danh từ chỉ người: manager (người quản lý).' }, goBy: ['m1a', 'm1b', 'm1c', 'm1d'] },
                { id: 'm1a', name: 'Vì sao không chọn manage', note: 'Manage là động từ (quản lý). Sau the cần một danh từ: the manager.', from: 15, to: 27, next: 'm2' },
                { id: 'm1b', name: 'Vì sao chọn manager', note: 'Manager là danh từ chỉ người, đứng sau the và trước động từ signed.', from: 27, to: 38, next: 'm2' },
                { id: 'm1c', name: 'Vì sao không chọn managerial', note: 'Managerial là tính từ, cần một danh từ ngay sau: the managerial team.', from: 38, to: 52, next: 'm2' },
                { id: 'm1d', name: 'Vì sao không chọn managed', note: 'Câu đã có động từ chính là signed. Chỗ trống cần người ký: manager.', from: 52, to: 65, next: 'm2' },
                { id: 'm2', name: 'Tính từ đứng trước danh từ', note: 'a / an / the + tính từ + danh từ: a successful meeting, a new office.', from: 65, to: 76,
                  ask: { kind: 'tf', p: 'Câu dưới đây viết đúng hay sai?', s: 'She gave a clearly answer.', a: false, ex: 'Trước danh từ answer cần tính từ: a clear answer.' }, goBy: ['m2a', 'm2b'] },
                { id: 'm2a', name: 'Vì sao câu này chưa đúng', note: 'Clearly là trạng từ. Trước danh từ answer cần tính từ: a clear answer.', from: 76, to: 88, next: 'm3' },
                { id: 'm2b', name: 'Chỗ sai là clearly', note: 'Trước danh từ answer phải là tính từ clear.', from: 88, to: 96, next: 'm3' },
                { id: 'm3', name: 'Trạng từ đi với động từ', note: 'Trạng từ nói rõ việc được làm như thế nào: checks the report carefully.', from: 96, to: 107,
                  ask: { kind: 'dd', p: 'Chọn từ đúng cho mỗi ô', s: 'Ms. Lee is a {{1}} driver. She drives {{2}}.', blanks: [['careful', ['carefully']], ['carefully', ['careful']]], ex: 'A careful driver nói về người; drives carefully nói về cách lái.' }, goOk: 'm3b', goNo: 'm3a' },
                { id: 'm3a', name: 'Nói về ai, hay về cách làm?', note: 'A careful driver: nói về người lái xe. Drives carefully: nói về cách lái.', from: 107, to: 121, next: 'm4' },
                { id: 'm3b', name: 'Một câu, hai từ loại', note: 'Careful nói về người, carefully nói về cách lái.', from: 121, to: 131, next: 'm4' },
                { id: 'm4', name: 'Tìm từ đứng sai chỗ', note: 'Sau the và tính từ phải là một danh từ: the new employee.', from: 131, to: 142,
                  ask: { kind: 'hot', p: 'Chạm vào từ dùng sai từ loại.', s: 'The new [[assist]] answered the phone politely.', ex: 'Assist là động từ. Ở đây cần danh từ chỉ người: assistant.' }, goOk: 'm4b', goNo: 'm4a' },
                { id: 'm4a', name: 'Nhìn vào từ ngay sau new', note: 'Assist là động từ (giúp). Ở đây cần danh từ chỉ người: assistant (trợ lý).', from: 142, to: 155, next: 'm5' },
                { id: 'm4b', name: 'Đúng từ cần sửa', note: 'The new assistant answered the phone politely.', from: 155, to: 164, next: 'm5' },
                { id: 'm5', name: 'Nhìn đuôi để đoán từ loại', note: '-ment, -tion, -sion: danh từ. -ful, -ive, -al: tính từ. -ly: thường là trạng từ.', from: 164, to: 177,
                  ask: { kind: 'ms', p: 'Những từ nào là danh từ? Chọn tất cả.', opts: ['payment', 'helpful', 'decision', 'quickly'], a: [0, 2], ex: 'Payment và decision là danh từ. Helpful là tính từ, quickly là trạng từ.' }, goOk: 'm5b', goNo: 'm5a' },
                { id: 'm5a', name: 'Hai danh từ cần tìm', note: 'Danh từ: payment, decision. Helpful là tính từ, quickly là trạng từ.', from: 177, to: 187, next: 'm6' },
                { id: 'm5b', name: 'Payment và decision', note: 'Hai đuôi hay gặp của danh từ: -ment, -sion.', from: 187, to: 194, next: 'm6' },
                { id: 'm6', name: 'Ghép cả ba lại', note: 'Sau the là danh từ. Từ nói rõ cách đọc là trạng từ.', from: 194, to: 204,
                  ask: { kind: 'fill', p: 'Bấm từ để điền vào chỗ trống', s: 'Please read the {{1}} {{2}}.', blanks: [['instructions', [], ['instruct']], ['carefully', [], ['careful']]], ex: 'Sau the cần danh từ: instructions. Nói rõ cách đọc: carefully.' }, goOk: 'm6b', goNo: 'm6a' },
                { id: 'm6a', name: 'Tìm danh từ trước, rồi tới trạng từ', note: 'Sau the cần danh từ instructions. Nói rõ cách đọc thì dùng carefully.', from: 204, to: 213, next: 'm7' },
                { id: 'm6b', name: 'Câu hoàn chỉnh', note: 'Please read the instructions carefully: vui lòng đọc kỹ hướng dẫn.', from: 213, to: 221, next: 'm7' },
                { id: 'm7', name: 'Câu cuối: tự viết', note: 'Decide là động từ. Sau We made a cần danh từ.', from: 221, to: 230,
                  ask: { kind: 'open', p: 'Viết dạng đúng của decide: We made a ___.', a: 'decision', acc: ['a decision', 'We made a decision'], ex: 'Sau a cần danh từ. Danh từ của decide là decision.' }, goOk: 'm7b', goNo: 'm7a' },
                { id: 'm7a', name: 'Sau a cần danh từ', note: 'Danh từ của decide là decision: We made a decision.', from: 230, to: 240, next: 'm8' },
                { id: 'm7b', name: 'Đúng danh từ cần tìm', note: 'We made a decision: chúng tôi đã đưa ra một quyết định.', from: 240, to: 247, next: 'm8' },
                { id: 'm8', name: 'Ba câu hỏi trước khi chọn', note: 'Ngay sau chỗ trống có danh từ? Phía trước là the, a, an? Từ cần điền nói rõ cách làm?', from: 247, to: 263 }
              ],
              ex: 'Nhìn từ đứng ngay trước và ngay sau chỗ trống để biết cần từ loại nào.' }
          ] },
        { key: 'video2', name: 'Demo dài', title: 'Demo: một video dài, dừng hỏi 10 lần', mins: 7,
          tips: ['Cách thử: để video chạy, tới chấm trên thanh hành trình thì video dừng và câu hỏi trượt lên.', 'Bấm chấm đã trả lời để xem lại đoạn đó, xong bài giảng tự về chỗ đang học.', 'Bấm 1x để đổi tốc độ. Chọn sai câu 2, 8 hoặc 10 để đọc lời giải thích riêng cho đáp án đó. Trả lời sai câu 5 để thử kiểu xem lại đoạn rồi làm lại.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: video dài có người thật, 10 điểm tương tác', instr: 'Có {n} điểm tương tác. Phần này giải thích bằng chữ ngay dưới video; bấm chấm trên hành trình để xem lại từng đoạn.', src: 'assets/toeic/mau-video-dai.mp4',
              segs: [
                { id: 'g1', name: 'Trạng từ nói rõ cách làm', note: 'Adverbs (trạng từ) thường đi với động từ và trả lời câu hỏi how: làm như thế nào?', from: 0, to: 60.9,
                  ask: { kind: 'hot', p: 'Thầy vừa nói: He speaks quickly! Chạm vào trạng từ trong câu.', s: 'He speaks [[quickly]].', ex: 'Quickly cho biết người đó nói như thế nào.' } },
                { id: 'g2', name: 'Câu hỏi how', note: 'Quickly nói rõ cho động từ speak. Hỏi how thì trả lời bằng trạng từ.', from: 60.9, to: 87.6,
                  ask: { kind: 'mc', p: 'How does the turtle move? (Con rùa đi như thế nào?)', opts: ['Slow', 'Slowly', 'Slowness'], a: 1, ex: 'Hỏi cách đi thì trả lời bằng trạng từ: slowly.' }, whyBy: ['Slow là tính từ: a slow turtle. Hỏi cách đi thì cần trạng từ slowly.', 'Slowly nói rõ con rùa đi như thế nào.', 'Slowness là danh từ (sự chậm chạp). Hỏi cách đi thì cần trạng từ slowly.'] },
                { id: 'g3', name: 'Hai dấu hiệu của trạng từ', note: 'Trạng từ hay có đuôi -ly và bổ nghĩa cho động từ.', from: 87.6, to: 108.2,
                  ask: { kind: 'ms', p: 'Theo thầy, trạng từ thường có đặc điểm nào? Chọn tất cả ý đúng.', opts: ['Có đuôi -ly', 'Bổ nghĩa cho động từ', 'Luôn đứng đầu câu'], a: [0, 1], ex: 'Thầy tóm tắt hai điểm: có đuôi -ly (ending) và bổ nghĩa cho động từ (modify a verb).' } },
                { id: 'g4', name: 'Really làm tính từ mạnh hơn', note: 'Really là trạng từ hay gặp, đứng trước tính từ để nhấn mạnh.', from: 108.4, to: 142.5,
                  ask: { kind: 'tf', p: 'Really là trạng từ, dùng để làm tính từ mạnh hơn.', s: '', a: true, ex: 'Really giống nút tăng âm lượng: làm tính từ đứng sau mạnh hơn. Really kind là rất tốt bụng.' }, whyBy: ['', 'Câu này đúng. Trên bảng ghi really makes adjectives stronger: làm tính từ mạnh hơn. Really kind là rất tốt bụng.'] },
                { id: 'g5', name: 'Khi cool chưa đủ mạnh', note: 'Cool là tính từ tả người: He is a cool guy.', from: 142.5, to: 157.1,
                  ask: { kind: 'open', p: 'Thêm một trạng từ để cool mạnh hơn: That guy is ___ cool.', a: 'really', acc: ['very', 'so'], ex: 'That guy is really cool. Very cool cũng được.' }, goNo: '@lai' },
                { id: 'g6', name: 'Nói really mạnh hơn để nhấn', note: 'Nói nhấn vào really là để cho thấy cảm xúc mạnh hơn.', from: 157.1, to: 191.8,
                  ask: { kind: 'dd', p: 'Chọn từ đúng cho mỗi ô', s: 'She is a {{1}} talented {{2}}.', blanks: [['really', ['real']], ['actress', ['act']]], ex: 'Really đứng trước tính từ talented; sau tính từ là danh từ actress.' } },
                { id: 'g7', name: 'Tập nghe từ really', note: 'Xem phim, để ý người ta dùng really với tính từ nào.', from: 191.8, to: 211.8,
                  ask: { kind: 'hot', p: 'Chạm vào từ làm good mạnh hơn.', s: 'You will be [[really]] good at English.', ex: 'Really đứng trước tính từ good để nhấn mạnh.' } },
                { id: 'g8', name: 'Câu này đang thiếu gì?', note: 'Cô Jill viết quảng cáo bán đồ: I am selling table.', from: 211.9, to: 236.8,
                  ask: { kind: 'mc', p: 'I am selling table. Câu này thiếu gì?', opts: ['Một động từ', 'Một từ như a, the, this trước table', 'Một trạng từ'], a: 1, ex: 'Table đếm được, số ít nên cần a, the hoặc this đứng trước.' }, whyBy: ['Câu đã có động từ am selling. Chỗ thiếu nằm ngay trước table.', 'Table đếm được, số ít nên cần một từ đứng trước: a table, the table, this table.', 'Trạng từ nói rõ cách làm, câu này chưa cần. Chỗ thiếu nằm ngay trước table.'] },
                { id: 'g9', name: 'Thêm tính từ cho hay hơn', note: 'a / the / this + tính từ + danh từ: this blonde wood table.', from: 236.8, to: 302,
                  ask: { kind: 'fill', p: 'Bấm từ để điền vào chỗ trống', s: 'I am selling {{1}} strong, {{2}} table.', blanks: [['this', [], ['quickly']], ['beautiful', [], ['beautifully']]], ex: 'This đứng đầu cụm; trước danh từ table cần tính từ beautiful.' } },
                { id: 'g10', name: 'Hoàn thành quảng cáo', note: 'I am selling this strong, beautiful blonde wood table and six matching wood chairs.', from: 302, to: 0,
                  ask: { kind: 'mc', p: 'Cô Jill bán thêm gì ngoài cái bàn?', opts: ['Sáu cái ghế', 'Một cái tủ', 'Một cái đèn'], a: 0, ex: 'And six matching wood chairs: và sáu cái ghế gỗ cùng bộ.' }, whyBy: ['', 'Cô không nhắc tới tủ. Cô viết thêm six matching wood chairs: sáu cái ghế gỗ cùng bộ.', 'Cô không nhắc tới đèn. Chairs là ghế: six matching wood chairs.'] }
              ],
              ex: 'Tính từ nói về danh từ, trạng từ nói rõ cách làm hoặc làm tính từ mạnh hơn.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Bảng tóm tắt: từ loại theo vị trí', url: 'assets/toeic/tai-lieu-mau.pdf', note: 'Demo tài liệu thầy gửi: mở ra là được ghi Đã nhận.' }],
      tasks: [{ id: 't1', name: 'Viết 5 câu có trạng từ', text: 'Demo bài thầy giao: viết 5 câu tiếng Anh, mỗi câu có một trạng từ, gạch chân trạng từ đó. Bạn gõ thẳng vào ô, dán link hoặc chụp ảnh bài viết tay.', url: '' }],
      self: [['Tôi đã thử chọn sai và thấy bài giảng chuyển sang đoạn giải thích đáp án đó.', 'Mở lại phần 1, bấm Làm lại cả phần rồi chọn đáp án khác.'], ['Tôi đã bấm chấm trên thanh hành trình để xem lại một đoạn.', 'Mở lại phần 2, bấm một chấm đã trả lời.']] },

    { id: 't45s2', no: 2, free: '1', title: 'Demo 2: Đủ mọi dạng câu hỏi', sub: 'Mỗi dạng một câu mẫu, có audio, lời thoại, tranh', mins: 25,
      focus: [['Demo', 'Chọn và điền, có câu kèm audio và lời thoại'], ['Demo', 'Chạm, xếp nhóm, nối, sắp xếp câu'], ['Demo', 'Bài nghe, bài đọc, flashcard, nói, viết']],
      parts: [
        { key: 'choose', name: 'Chọn, điền', title: 'Demo: các dạng chọn và điền', mins: 8,
          tips: ['Mỗi trang là một dạng câu hỏi, tên dạng ghi ở góc trên.', 'Câu có audio: bấm nút phát để nghe, 1x để đổi tốc độ, Xem lời thoại để đọc.'],
          pages: [
            { kind: 'mc', instr: 'Demo Trắc nghiệm: chọn một đáp án rồi bấm Kiểm tra.', p: 'The company will announce its ___ next Monday.', opts: ['decide', 'decision', 'decisive', 'decisively'], a: 1, ex: 'Sau its (tính từ sở hữu) cần danh từ: decision (quyết định).' },
            { kind: 'mc', instr: 'Demo Trắc nghiệm có audio: bấm nghe, đổi tốc độ, bấm Xem lời thoại, rồi chọn đáp án.', p: 'Cuộc họp dời sang lúc nào?', audio: 'Hello everyone. The marketing meeting on Monday has been moved to Wednesday at two p.m. Please check your calendar.', opts: ['Thứ Hai, 2 giờ chiều', 'Thứ Tư, 2 giờ chiều', 'Thứ Tư, 10 giờ sáng'], a: 1, ex: 'Has been moved to Wednesday at two p.m.: đã dời sang 2 giờ chiều thứ Tư.' },
            { kind: 'mc', instr: 'Demo Trắc nghiệm có tranh và audio (kiểu Part 1): nhìn tranh, nghe 4 câu rồi chọn.', p: 'Câu nào tả đúng tranh?', pic: 'office', audio: 'A. She is opening a window. B. She is talking on the phone. C. She is carrying a box. D. They are eating lunch.', opts: ['Câu A', 'Câu B', 'Câu C', 'Câu D'], a: 1, ex: 'She is talking on the phone: chị ấy đang nói chuyện điện thoại. Câu D dùng they nhưng tranh chỉ có một người.' },
            { kind: 'ms', instr: 'Demo Chọn nhiều đáp án: chọn đủ mọi đáp án đúng.', p: 'Từ nào không đếm được?', opts: ['equipment', 'machine', 'advice', 'report'], a: [0, 2], ex: 'Equipment và advice không đếm được. Machine và report đếm được.' },
            { kind: 'tf', instr: 'Demo Đúng / Sai có audio: nghe một câu rồi chọn.', p: 'Người đàn ông đang nói chuyện điện thoại.', audio: 'The man is talking on the phone at his desk.', s: '', a: true, ex: 'Talking on the phone: đang nói chuyện điện thoại.' },
            { kind: 'fill', instr: 'Demo Điền vào chỗ trống: bấm từ có sẵn để điền.', p: 'Hoàn thành câu', s: 'Several {{1}} asked for {{2}} about the new schedule.', blanks: [['employees', [], ['employee']], ['information', [], ['informations']]], ex: 'Sau several cần số nhiều: employees. Information không thêm -s.' },
            { kind: 'dd', instr: 'Demo Chọn từ thả xuống: mỗi ô mở ra một danh sách từ.', p: 'Hoàn thành câu', s: 'There is {{1}} email from the client. Please print {{2}} email before the meeting.', blanks: [['an', ['a', 'the']], ['the', ['a', 'an']]], ex: 'Lần đầu: an email. Lần sau cả hai đã biết: the email.' },
            { kind: 'open', instr: 'Demo Tự luận ngắn: tự gõ câu trả lời.', p: 'Dịch sang tiếng Anh: Tôi cần một cái bàn mới.', a: 'I need a new desk', acc: ['I need a new table'], ex: 'Desk đếm được, số ít nên cần a: a new desk.' }
          ] },
        { key: 'arrange', name: 'Chạm, xếp', title: 'Demo: các dạng chạm, xếp, nối', mins: 4,
          tips: ['Dùng được bằng chuột, chạm và bàn phím.'],
          pages: [
            { kind: 'hot', instr: 'Demo Chạm chọn từ: chạm thẳng vào từ trong câu.', p: 'Từ nào dùng sai từ loại?', s: 'Our manager gave a very [[help]] talk yesterday.', ex: 'Trước danh từ talk cần tính từ: helpful. Help là động từ.' },
            { kind: 'cat', instr: 'Demo Phân loại: bấm thẻ rồi bấm nhóm để xếp.', p: 'Xếp mỗi từ vào đúng nhóm từ loại', groups: [['Danh từ', ['payment', 'employer']], ['Tính từ', ['helpful', 'active']], ['Trạng từ', ['quickly', 'recently']]], ex: 'Đuôi -ment, -er thường là danh từ; -ful, -ive thường là tính từ; -ly thường là trạng từ.' },
            { kind: 'match', instr: 'Demo Nối cặp: bấm một ô bên trái rồi bấm ô phù hợp bên phải.', p: 'Nối cụm động từ với nghĩa tiếng Việt', pairs: [['hold a cup', 'cầm một cái cốc'], ['point at a screen', 'chỉ vào màn hình'], ['lean against a wall', 'dựa vào tường'], ['load a truck', 'chất hàng lên xe tải']], ro: [2, 0, 3, 1], ex: 'Tranh Part 1 hay hỏi hành động của tay: hold, point at, load.' },
            { kind: 'order', instr: 'Demo Sắp xếp câu: bấm các ô chữ theo đúng thứ tự.', p: 'Sắp xếp thành câu đúng', bank: ['a room', 'The manager', 'for', 'booked', 'the meeting'], a: 'The manager booked a room for the meeting', dist: [], ex: 'Chủ ngữ + động từ + tân ngữ + for + mục đích.' }
          ] },
        { key: 'listen', name: 'Nghe, đọc', title: 'Demo: bài nghe, bài đọc, lời thoại', mins: 5,
          tips: ['Một bài nghe hoặc bài đọc có nhiều câu hỏi, mỗi câu một dạng khác nhau được.'],
          pages: [
            { kind: 'passage', instr: 'Demo Bài nghe nhiều câu hỏi: một đoạn nghe, xem được lời thoại, nhiều câu hỏi đủ dạng.', p: 'Nghe thông báo rồi trả lời các câu hỏi', title: 'Thông báo ở cửa hàng', audio: 'Attention, shoppers. The store will close in fifteen minutes. Please take your items to the cashier near the main entrance. Thank you.', text: [''], qs: [
              { kind: 'mc', p: 'Cửa hàng đóng cửa sau bao lâu?', opts: ['5 phút', '15 phút', '50 phút'], a: 1, ex: 'The store will close in fifteen minutes.' },
              { kind: 'tf', p: 'Quầy thu ngân ở gần cửa chính.', s: '', a: true, ex: 'The cashier near the main entrance: quầy thu ngân gần cửa chính.' }], ex: 'Thông báo ngắn thường nói việc gì, khi nào, ở đâu.' },
            { kind: 'passage', instr: 'Demo Bài đọc nhiều câu hỏi: bài đọc một bên, câu hỏi một bên.', p: 'Đọc thông báo rồi trả lời các câu hỏi', title: 'Notice to all staff', text: ['The printer on the second floor is broken. A technician will repair it on Thursday morning.', 'Until then, please use the printer in the mail room.'], qs: [
              { kind: 'mc', p: 'When will the printer be repaired?', opts: ['On Tuesday', 'On Thursday', 'On Friday'], a: 1, ex: 'A technician will repair it on Thursday morning.' },
              { kind: 'dd', p: 'Chọn từ đúng theo thông báo', s: 'Staff can use {{1}} printer in the mail room.', blanks: [['the', ['an', 'these']]], ex: 'Đã nói rõ máy in nào (ở mail room) nên dùng the.' }], ex: 'Bài thông báo ngắn: tìm việc gì, khi nào, ở đâu.' },
            { kind: 'dialogue', instr: 'Demo Lời thoại: nghe cả đoạn, ẩn hoặc hiện lời, rồi trả lời.', lines: [['Anna', 'Who is the man near the window?'], ['Ben', 'That is Mr. Park. He is talking to a customer.'], ['Anna', 'Is he busy this afternoon?'], ['Ben', 'Yes, but he is free after four.']], p: 'Ông Park đang làm gì?', opts: ['Nói chuyện với khách hàng', 'Mở cửa sổ', 'Gọi điện thoại', 'Đi về nhà'], a: 0, ex: 'He is talking to a customer.' }
          ] },
        { key: 'speak', name: 'Từ, nói, viết', title: 'Demo: flashcard, lý thuyết, nói, viết', mins: 8,
          tips: ['Đề TOEIC Nghe và Đọc không có Nói và Viết. Hai dạng này để luyện thêm.', 'Thu âm cần cho phép dùng micro.'],
          pages: [
            { kind: 'cards', instr: 'Demo Flashcard: đoán nghĩa từ in đậm rồi bấm vào thẻ để lật.', items: [['hold', 'cầm, giữ', 'She is holding a cup of coffee.'], ['point at', 'chỉ vào', 'He is pointing at the screen.'], ['lean', 'dựa, nghiêng người', 'A man is leaning against the wall.'], ['load', 'chất hàng lên', 'The workers are loading boxes onto a truck.']] },
            { kind: 'theory', instr: 'Demo Lý thuyết: đọc bảng rồi trả lời câu kiểm tra ở dưới.', title: 'a, an, the', head: ['Dùng', 'Khi nào', 'Ví dụ'], rows: [['a / an', 'Một thứ, nhắc lần đầu', 'I need a desk.'], ['the', 'Cả hai đã biết thứ nào', 'The desk is too small.'], ['Không có gì', 'Số nhiều hoặc không đếm được, nói chung', 'Offices need equipment.']], note: 'Danh từ đếm được số ít không đứng một mình.', p: 'Chọn câu đúng.', opts: ['She is manager.', 'She is a manager.', 'She is an manager.'], a: 1, ex: 'Manager đếm được, số ít nên cần a.' },
            { kind: 'ar', instr: 'Demo Đọc to: nghe mẫu, bấm Thu âm, app chấm phát âm.', p: 'Đọc to câu sau', s: 'She is pointing at the computer screen.', ex: 'Nhấn vào pointing, computer và screen.' },
            { kind: 'speak', instr: 'Demo Nói: trả lời trong 30 giây, nghe lại bài của mình.', q: 'What is on your desk at work or at home?', lim: 30, checks: ['Kể ít nhất 3 đồ vật', 'Dùng đúng a / an cho danh từ số ít'], sample: 'There is a laptop and a small lamp on my desk. I also have an old notebook and some pens. The lamp was a gift from my sister.' },
            { kind: 'write', instr: 'Demo Viết: viết email ngắn khoảng 40 từ, app đếm từ.', prompt: 'You need a new chair for your office. Write a short email to your manager. Say what you need and why.', min: 40, lim: 600, checks: ['Nói rõ bạn cần gì', 'Có lý do', 'Có lời chào và lời kết'], sample: 'Dear Ms. Lan,\nI am writing to ask for a new chair. The chair in my office is old and one of the legs is broken. I sit at my desk all day, so I need a comfortable chair. Could you please order one this week?\nThank you,\nMinh' }
          ] },
        { key: 'more', name: 'Dạng mới', title: 'Demo: bảng, sơ đồ, ghép, tranh, viết nhiều ô', mins: 12,
          tips: ['Đề TOEIC Nghe Đọc chỉ có trắc nghiệm. Đọc đoạn văn, Tả tranh có trong TOEIC Speaking, các dạng còn lại là bài luyện thêm.', 'Tả tranh và Đọc đoạn văn có ghi âm. Bản ghi chỉ nằm trên máy của bạn.'],
          pages: [
            { kind: 'tn', instr: 'Demo Đúng / Sai / Không có thông tin: đọc đoạn ngắn rồi chọn.', p: 'Câu này đúng, sai hay không có thông tin?', ctx: 'The staff canteen is open from 7 a.m. to 3 p.m. on weekdays. Please bring your staff card.', s: 'Lunch in the canteen is free for all staff.', set: 'tf', a: 2, ex: 'Thông báo nói giờ mở cửa và thẻ nhân viên, không nói tới giá tiền.' },
            { kind: 'lm', instr: 'Demo Ghép với danh sách: chọn phòng ban cho từng việc, có một mục thừa.', p: 'Bạn cần liên hệ phòng nào?', list: ['Human Resources', 'IT Support', 'Accounting', 'Maintenance'], items: [['The heater in the meeting room is broken.', 3], ['You cannot log in to your computer.', 1], ['You want to ask about your holiday days.', 0]], ex: 'Maintenance sửa đồ hỏng, IT Support lo máy tính, Human Resources lo ngày nghỉ. Accounting lo tiền nong, không dùng ở đây.' },
            { kind: 'tb', look: 'table', instr: 'Demo Điền bảng: nghe rồi gõ vào chỗ trống, mỗi chỗ một từ hoặc một giờ.', p: 'Nghe và hoàn thành lịch làm việc', audio: 'Here is the plan for Tuesday. At nine thirty, Ms. Lee will meet the new client in room five. After lunch, at two o\'clock, she will visit the factory.', title: 'Tuesday', head: ['Time', 'Activity', 'Place'], rows: [['{{1}}', 'Meet the new {{2}}', 'Room 5'], ['2:00', 'Visit', 'The {{3}}']], blanks: [['9:30', ['nine thirty', 'nine-thirty', 'half past nine', '9:30 a.m.', '9:30 am', '9h30', '09:30'], []], ['client', [], []], ['factory', [], []]], ex: 'Nghe giờ trước, rồi tới việc và địa điểm: nine thirty, new client, factory.' },
            { kind: 'tb', look: 'flow', instr: 'Demo Sơ đồ các bước: bấm từ có sẵn để điền.', p: 'Hoàn thành các bước đặt hàng', title: 'How to order', head: [], rows: [['Choose the items and fill in the {{1}}.'], ['Send it to your {{2}} to sign.'], ['Wait for the {{3}}, about two days.']], blanks: [['form', [], ['farm']], ['manager', [], ['manage']], ['delivery', [], ['deliver']]], ex: 'Sau the và your cần danh từ, nên loại manage và deliver. Farm là nông trại, không hợp nghĩa; fill in the form là điền vào mẫu đơn.' },
            { kind: 'lb', pic: 'floor', instr: 'Demo Điền nhãn trên hình: nghe chỉ đường, chọn tên cho từng số.', p: 'Số 1, 2, 3 là phòng nào?', audio: 'Welcome to our office. When you come in, walk past the reception desk to the corridor. The meeting room is straight ahead. The copy room is to the left of the meeting room. The staff kitchen is on your right, next to the entrance, across the corridor from the manager\'s office.', pins: [[18.5, 15, 'copy room', []], [50, 15, 'meeting room', []], [81, 70, 'staff kitchen', []]], dist: ["manager's office"], ex: 'Straight ahead: ngay trước mặt. To the left of: bên trái của. Across from: đối diện.' },
            { kind: 'seq', instr: 'Demo Sắp xếp đoạn văn: bấm các câu theo đúng trình tự, dùng mũi tên để đổi chỗ.', p: 'Sắp xếp các câu thành đoạn văn', first: 'Ms. Kim flew to Osaka for a business trip.', items: ['When she landed, she could not find her suitcase.', 'She reported this to the airline desk.', 'The clerk there gave her a form to fill in.', 'Two hours later, the bag arrived at her hotel.'], ex: 'This chỉ việc mất vali, there chỉ quầy hãng bay, two hours later là kết quả.' },
            { kind: 'mw', instr: 'Demo Viết nhiều ô: mỗi ô một câu trả lời, có số từ riêng.', p: 'Trả lời tin nhắn của đồng nghiệp', sit: 'Your company is planning a team lunch. Your coworker is asking you some questions.', boxes: [['Ben', 'Which day is good for you?', 1, 5, 'Friday is good.'], ['Ben', 'What kind of food do you like, and why?', 15, 25, 'I like Vietnamese food because it is fresh and light. There is a good noodle shop near our office, so we can walk there.']], checks: ['Trả lời đúng câu hỏi', 'Câu dài có lý do (because, so)'] },
            { kind: 'pic', pics: ['office'], instr: 'Demo Tả tranh: 45 giây chuẩn bị, 30 giây nói như đề thật. Muốn nói sớm thì bấm Nói luôn.', p: 'Tả bức tranh', q: 'Describe the picture in as much detail as you can.', prep: 45, lim: 30, checks: ['Có câu tổng quan mở đầu', 'Dùng is / are + V-ing', 'Nói về đồ vật xung quanh'], sample: 'This picture was taken in an office. A woman with brown hair is sitting at her desk. She is wearing a red top and talking on the phone. She is smiling, so I think it is good news. On the desk, there is a laptop on the left and a blue cup on the right. Behind her, I can see a window.' },
            { kind: 'rd', instr: 'Demo Đọc đoạn văn: 45 giây đọc thầm, 45 giây đọc to như đề thật.', p: 'Đọc to đoạn thông báo', s: 'Attention, passengers. The nine fifteen train to Busan will leave from platform four, not platform two. Please have your tickets, bags, and passports ready. We are sorry for the change. If you need help, please speak to a member of staff near the ticket office. Thank you for traveling with us.', prep: 45, lim: 45, checks: ['Đọc rõ âm cuối: tickets, bags, passports', 'Lên giọng khi liệt kê, xuống giọng ở cuối câu'], ex: 'Khi liệt kê: lên giọng ở tickets, bags và xuống giọng ở passports ready.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Bảng tóm tắt: từ loại theo vị trí', url: 'assets/toeic/tai-lieu-mau.pdf', note: 'Demo buổi chỉ có tài liệu, không có bài giao.' }],
      self: [['Tôi đã xem đủ các dạng câu hỏi trong buổi này.', 'Mở lại phần còn thiếu, bấm mũi tên để sang từng dạng.'], ['Tôi đã nghe audio và mở lời thoại.', 'Mở lại phần Chọn, điền, câu thứ hai.']] },

    { id: 't45s3', no: 3, free: '1', title: 'Demo 3: Các tình huống khác của bài giảng', sub: 'Thêm 6 dạng hỏi giữa bài giảng, về đích sớm, link YouTube', mins: 10,
      focus: [['Demo', 'Trả lời đúng hết thì về đích sớm'], ['Demo', 'Trả lời sai thì học thêm đoạn lấy từ video khác'], ['Demo', 'Bài giảng chạy từ link YouTube']],
      parts: [
        { key: 'video', name: 'Về đích sớm', title: 'Demo: đúng hết thì về đích sớm, sai thì học thêm', mins: 2,
          tips: ['Cách thử: trả lời đúng cả hai câu, bài giảng kết thúc sớm.', 'Làm lại và trả lời sai câu 1: bài giảng thêm hai đoạn, trong đó một đoạn lấy từ video khác.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: đúng hết về đích sớm, sai thì học thêm', instr: 'Có {n} điểm tương tác. Trả lời đúng hết, bạn về đích sớm hơn.', src: 'assets/toeic/mau-mao-tu.mp4',
              segs: [
                { id: 'e1', name: 'Lần đầu dùng a / an, nhắc lại dùng the', note: 'I bought a printer. The printer is very fast.', from: 0, to: 12,
                  ask: { kind: 'dd', p: 'Chọn mạo từ cho mỗi ô', s: 'We hired {{1}} assistant last month. {{2}} assistant speaks Japanese.', blanks: [['an', ['a', 'the']], ['The', ['A', 'An']]], ex: 'Lần đầu nhắc tới: an assistant (âm đầu là nguyên âm). Nhắc lại: The assistant.' }, goOk: 'e3', goNo: 'e2' },
                { id: 'e2', name: 'Xem lại: a hay an?', note: 'an office, an hour; a report, a uniform. Nghe âm đầu, không nhìn chữ cái.', from: 12, to: 22, next: 'e4' },
                { id: 'e4', name: 'Thêm tính từ thì đặt ở đâu?', note: 'a / an / the + tính từ + danh từ: a new printer, an old printer. Đoạn này lấy từ video của Buổi 1.', src: 'assets/toeic/mau-re-nhanh.mp4', from: 65, to: 72.9, next: 'e3' },
                { id: 'e3', name: 'Danh từ không đếm được', note: 'information, equipment, advice: không dùng a / an, không thêm -s.', from: 22, to: 34,
                  ask: { kind: 'fill', p: 'Gõ dạng đúng của từ trong ngoặc', s: 'Please send me more {{1}} (information) about the hotel.', blanks: [['information', []]], ex: 'Information không đếm được nên không thêm -s.' }, goOk: '@het', goNo: 'e5' },
                { id: 'e5', name: 'Tóm tắt', note: 'Đếm được số ít: cần a, an, the. Không đếm được: không dùng a, an, không thêm -s.', from: 34, to: 42 }
              ],
              ex: 'Đếm được số ít cần a, an hoặc the. Không đếm được thì không dùng a, an, không thêm -s.' }
          ] },
        { key: 'video2', name: 'Thêm dạng hỏi', title: 'Demo: 6 dạng hỏi khác ngay trong bài giảng', mins: 5,
          tips: ['Sáu điểm tương tác là sáu dạng: đúng / sai / không có thông tin, nhãn trên hình, phân loại, xếp đoạn văn, điền bảng, ghép danh sách.', 'Cộng với bảy dạng ở Buổi 1, phần 1, đây là mọi dạng hỏi được ngay khi bài giảng dừng.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: phân loại, điền bảng, ghép danh sách ngay khi bài giảng dừng', instr: 'Có {n} điểm tương tác, mỗi điểm một dạng. Bấm số trên thanh hành trình để tới thẳng dạng muốn xem.', src: 'assets/toeic/mau-re-nhanh.mp4',
              segs: [
                { id: 'k1', name: 'Mỗi từ loại có một chỗ đứng', note: 'Danh từ làm chủ ngữ trước động từ, hoặc tân ngữ sau động từ. Đoạn này không hỏi, bài giảng chạy tiếp.', from: 0, to: 15 },
                { id: 'k2', name: 'Tính từ đứng trước danh từ', note: 'a / an / the + tính từ + danh từ: a successful meeting, a new office.', from: 65, to: 76,
                  ask: { kind: 'tn', p: 'Demo Đúng / Sai / Không có thông tin', ctx: 'We had a successful meeting in the new office.', s: 'The office is old.', set: 'tf', a: 1, ex: 'Câu trên viết the new office, trái với old.' }, whyBy: ['Trong câu có new office (văn phòng mới), nên nói văn phòng cũ là sai.', 'New office là văn phòng mới, trái với old.', 'Câu có nói tới văn phòng: the new office. Có thông tin và trái với old nên chọn False.'] },
                { id: 'k4', name: 'Tìm từ đứng sai chỗ', note: 'Sau the và tính từ phải là một danh từ: the new employee.', from: 131, to: 142,
                  ask: { kind: 'lb', p: 'Demo Nhãn trên hình: chọn danh từ cho từng số', pic: 'office', pins: [[18.7, 66, 'laptop', ['computer']], [75.5, 26, 'window', []], [74.5, 70, 'cup', ['mug']]], dist: ['printer'], ex: 'Laptop: máy tính xách tay. Cup: cái cốc. Window: cửa sổ. Trong tranh không có printer (máy in).' } },
                { id: 'k5', name: 'Nhìn đuôi để đoán từ loại', note: '-ment, -tion, -sion: danh từ. -ful, -ive, -al: tính từ. -ly: thường là trạng từ.', from: 164, to: 177,
                  ask: { kind: 'cat', p: 'Demo Phân loại: xếp từ vào đúng nhóm', groups: [['Danh từ', ['equipment', 'location']], ['Tính từ', ['useful', 'expensive']], ['Trạng từ', ['politely']]], ex: 'Đuôi -ment, -tion là danh từ; -ful, -ive là tính từ; -ly là trạng từ.' } },
                { id: 'k6', name: 'Ghép cả ba lại', note: 'Sau the là danh từ. Từ nói rõ cách đọc là trạng từ.', from: 194, to: 204,
                  ask: { kind: 'seq', p: 'Demo Sắp xếp đoạn văn: bấm câu theo đúng trình tự', items: ['The new printer arrived this morning.', 'Before using it, Ben read the instructions carefully.', 'Then he printed the report without any problems.'], ex: 'Máy in tới trước. It chỉ máy in, then là việc làm sau khi đọc hướng dẫn.' } },
                { id: 'k7', name: 'Từ động từ sang danh từ', note: 'Decide là động từ. Sau We made a cần danh từ.', from: 221, to: 230,
                  ask: { kind: 'tb', look: 'table', p: 'Demo Điền bảng: gõ danh từ của mỗi động từ', head: ['Động từ', 'Danh từ'], rows: [['pay', 'payment'], ['decide', '{{1}}'], ['develop', '{{2}}']], blanks: [['decision', [], []], ['development', [], []]], ex: 'Decide thành decision, develop thành development.' } },
                { id: 'k8', name: 'Ba câu hỏi trước khi chọn', note: 'Ngay sau chỗ trống có danh từ? Phía trước là the, a, an? Từ cần điền nói rõ cách làm?', from: 247, to: 263,
                  ask: { kind: 'lm', p: 'Demo Ghép với danh sách: mỗi chỗ trống cần từ loại nào?', list: ['Danh từ', 'Tính từ', 'Trạng từ'], items: [['She speaks ___.', 2], ['It was a ___ meeting.', 1], ['Please sign the ___.', 0]], ex: 'Sau speaks cần trạng từ, giữa a và danh từ cần tính từ, sau the cần danh từ.' } }
              ],
              ex: 'Sau the, a cần danh từ. Trước danh từ là tính từ. Nói rõ cách làm thì dùng trạng từ.' }
          ] },
        { key: 'youtube', name: 'YouTube', title: 'Demo: bài giảng chạy từ link YouTube', mins: 3,
          tips: ['Cách thử: bài này dán link YouTube, vẫn dừng hỏi và có thanh hành trình như video của app.', 'Video này chạy từ YouTube nên có thể có quảng cáo. Hết quảng cáo thì bài giảng chạy tiếp, không lệch điểm dừng.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: dán link YouTube là thành bài giảng tương tác', src: 'https://www.youtube.com/watch?v=1ufv53leV5E',
              segs: [
                { id: 'y1', name: 'Bao lâu làm một lần?', note: 'Always 100%, usually 90%, often 75%, sometimes 50%, rarely 5%, never 0%.', from: 0, to: 80.4,
                  ask: { kind: 'ms', p: 'Theo bảng trong video, từ nào chỉ việc ít khi xảy ra (10% trở xuống)?', opts: ['usually', 'seldom', 'sometimes', 'rarely'], a: [1, 3], ex: 'Seldom khoảng 10%, rarely khoảng 5%.' } },
                { id: 'y2', name: 'Đặt ở đâu trong câu?', note: 'Trạng từ chỉ tần suất thường đứng giữa chủ ngữ và động từ.', from: 80.4, to: 94,
                  ask: { kind: 'mc', p: 'Câu nào đặt always đúng chỗ?', opts: ['Bob eats always breakfast at 8 a.m.', 'Bob always eats breakfast at 8 a.m.', 'Always Bob eats breakfast at 8 a.m.'], a: 1, ex: 'Always đứng giữa chủ ngữ Bob và động từ eats.' }, whyBy: ['Always đang đứng sau động từ eats. Đưa nó lên trước động từ.', 'Always đứng giữa chủ ngữ Bob và động từ eats.', 'Always đang đứng trước chủ ngữ. Đưa nó vào giữa Bob và eats.'] },
                { id: 'y3', name: 'Ba ví dụ', note: 'Bob always eats breakfast. They often go to the theater. I rarely eat junk food.', from: 94, to: 0 }
              ],
              ex: 'Trạng từ chỉ tần suất thường đứng trước động từ thường.' }
          ] }
      ],
      self: [['Tôi đã thử trả lời đúng hết và về đích sớm.', 'Mở lại phần 1, bấm Làm lại cả phần.'], ['Tôi đã xem bài giảng chạy từ link YouTube.', 'Mở lại phần 2.']] }
  ];
})(window.App);
