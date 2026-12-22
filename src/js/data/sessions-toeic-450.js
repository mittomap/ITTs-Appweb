/* TOEIC 450: nội dung các buổi đã soạn (bài giảng video tương tác, cấu trúc trang 'tvideo': src/js/views/tvideo.js).
   Buổi 1 đến 3 là BỘ DEMO để duyệt cách học: tên buổi, tên phần, dòng hướng dẫn ghi rõ đang demo tính năng nào (bảng ở docs/luong/hoc-toeic.md, mục Bài mẫu).
   free: '1' = mở cho mọi người để xem thử (đổi ở trình soạn › Thông tin buổi).
   Buổi 4 đến 6 là bài học mẫu theo lộ trình (A.SYLLABUS). Video do các bé giảng: scripts/be-giang (kịch bản chữ, dựng xong tự ghi from, to vào đây theo mã đoạn).
   Có bài thật thì thay nội dung ba buổi này. Các buổi còn lại lấy tên từ A.SYLLABUS và hiện "Sắp mở". */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  A.COURSE_SESSIONS['toeic-450'] = [
    { id: 't45s1', no: 1, free: '1', title: 'Demo: chọn đáp án nào, nghe giải thích đáp án đó', sub: 'Chọn đáp án nào, Bé Cam giải thích đúng đáp án đó', mins: 12,
      focus: [['Demo', 'Mỗi đáp án có đoạn giải thích riêng'], ['Demo', 'Một video dài dừng 10 lần để hỏi bạn'], ['Demo', 'Thanh hành trình: xem lại từng đoạn']],
      parts: [
        { key: 'video', name: 'Giải thích riêng', title: 'Demo: thử chọn sai câu 1', mins: 5,
          tips: ['Bạn thử chọn sai ở câu 1 nhé. Bé Cam sẽ giải thích vì sao đáp án đó chưa đúng.', 'Sau đó bấm Làm lại cả phần và chọn đáp án khác. Bạn sẽ nghe một lời giải thích khác.', 'Phần này có bảy câu, mỗi câu là một dạng câu hỏi khác nhau.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: chọn đáp án nào, nghe giải thích đáp án đó', instr: 'Mỗi số trên thanh dưới video là một chỗ có câu hỏi.', src: 'assets/toeic/be-tu-loai.mp4',
              segs: [
                { id: 'm1', name: 'Mỗi từ loại có một chỗ đứng', note: 'Danh từ đứng trước động từ để nói ai làm, sau động từ để nói làm cái gì: The director opened the meeting.', from: 0, to: 19.6,
                  ask: { kind: 'mc', p: 'The ___ signed the contract yesterday.', opts: ['manage', 'manager', 'managerial', 'managed'], a: 1, ex: 'Sau the và trước động từ signed cần một danh từ chỉ người: manager (người quản lý).' }, goBy: ['m1a', 'm1b', 'm1c', 'm1d'] },
                { id: 'm1a', name: 'Vì sao không chọn manage', note: 'Manage là động từ (quản lý). Sau the cần một danh từ: the manager.', from: 19.6, to: 31.36, next: 'm2' },
                { id: 'm1b', name: 'Vì sao chọn manager', note: 'Manager là danh từ chỉ người, đứng sau the và trước động từ signed.', from: 31.36, to: 41.56, next: 'm2' },
                { id: 'm1c', name: 'Vì sao không chọn managerial', note: 'Managerial là tính từ, cần một danh từ ngay sau: the managerial team.', from: 41.56, to: 53.68, next: 'm2' },
                { id: 'm1d', name: 'Vì sao không chọn managed', note: 'Câu đã có động từ chính là signed. Chỗ trống cần người ký: manager.', from: 53.68, to: 63.88, next: 'm2' },
                { id: 'm2', name: 'Tính từ đứng trước danh từ', note: 'a / an / the + tính từ + danh từ: a successful meeting, a new office.', from: 63.88, to: 75.04,
                  ask: { kind: 'tf', p: 'Câu dưới đây viết đúng hay sai?', s: 'She gave a clearly answer.', a: false, ex: 'Trước danh từ answer cần tính từ: a clear answer.' }, goBy: ['m2a', 'm2b'] },
                { id: 'm2a', name: 'Vì sao câu này chưa đúng', note: 'Clearly là trạng từ. Trước danh từ answer cần tính từ: a clear answer.', from: 75.04, to: 83.36, next: 'm3' },
                { id: 'm2b', name: 'Chỗ sai là clearly', note: 'Trước danh từ answer phải là tính từ clear.', from: 83.36, to: 89.6, next: 'm3' },
                { id: 'm3', name: 'Trạng từ đi với động từ', note: 'Trạng từ nói rõ việc được làm như thế nào: checks the report carefully.', from: 89.6, to: 102.76,
                  ask: { kind: 'dd', p: 'Chọn từ đúng cho mỗi ô', s: 'Ms. Lee is a {{1}} driver. She drives {{2}}.', blanks: [['careful', ['carefully']], ['carefully', ['careful']]], ex: 'A careful driver nói về người; drives carefully nói về cách lái.' }, goOk: 'm3b', goNo: 'm3a' },
                { id: 'm3a', name: 'Nói về ai, hay về cách làm?', note: 'A careful driver: nói về người lái xe. Drives carefully: nói về cách lái.', from: 102.76, to: 116.8, next: 'm4' },
                { id: 'm3b', name: 'Một câu, hai từ loại', note: 'Careful nói về người, carefully nói về cách lái.', from: 116.8, to: 123.24, next: 'm4' },
                { id: 'm4', name: 'Tìm từ đứng sai chỗ', note: 'Sau the và tính từ phải là một danh từ: the new employee.', from: 123.24, to: 134.16,
                  ask: { kind: 'hot', p: 'Chạm vào từ dùng sai từ loại.', s: 'The new [[assist]] answered the phone politely.', ex: 'Assist là động từ. Ở đây cần danh từ chỉ người: assistant.' }, goOk: 'm4b', goNo: 'm4a' },
                { id: 'm4a', name: 'Nhìn vào từ ngay sau new', note: 'Assist là động từ (giúp). Ở đây cần danh từ chỉ người: assistant (trợ lý).', from: 134.16, to: 146.44, next: 'm5' },
                { id: 'm4b', name: 'Đúng từ cần sửa', note: 'The new assistant answered the phone politely.', from: 146.44, to: 154.92, next: 'm5' },
                { id: 'm5', name: 'Nhìn đuôi để đoán từ loại', note: '-ment, -tion, -sion: danh từ. -ful, -ive, -al: thường là tính từ (riêng proposal, approval là danh từ). -ly: thường là trạng từ (riêng friendly, costly là tính từ).', from: 154.92, to: 169.72,
                  ask: { kind: 'ms', p: 'Những từ nào là danh từ? Chọn tất cả.', opts: ['payment', 'helpful', 'decision', 'quickly'], a: [0, 2], ex: 'Payment và decision là danh từ. Helpful là tính từ, quickly là trạng từ.' }, goOk: 'm5b', goNo: 'm5a' },
                { id: 'm5a', name: 'Hai danh từ cần tìm', note: 'Danh từ: payment, decision. Helpful là tính từ, quickly là trạng từ.', from: 169.72, to: 178.2, next: 'm6' },
                { id: 'm5b', name: 'Payment và decision', note: 'Hai đuôi hay gặp của danh từ: -ment, -sion.', from: 178.2, to: 184.44, next: 'm6' },
                { id: 'm6', name: 'Ghép cả ba lại', note: 'Sau the là danh từ. Từ nói rõ cách đọc là trạng từ.', from: 184.44, to: 192.44,
                  ask: { kind: 'fill', p: 'Bấm từ để điền vào chỗ trống', s: 'Please read the {{1}} {{2}}.', blanks: [['instructions', [], ['instruct']], ['carefully', [], ['careful']]], ex: 'Sau the cần danh từ: instructions. Nói rõ cách đọc: carefully.' }, goOk: 'm6b', goNo: 'm6a' },
                { id: 'm6a', name: 'Tìm danh từ trước, rồi tới trạng từ', note: 'Sau the cần danh từ instructions. Nói rõ cách đọc thì dùng carefully.', from: 192.44, to: 201.04, next: 'm7' },
                { id: 'm6b', name: 'Câu hoàn chỉnh', note: 'Please read the instructions carefully: vui lòng đọc kỹ hướng dẫn.', from: 201.04, to: 207.16, next: 'm7' },
                { id: 'm7', name: 'Câu cuối: tự viết', note: 'Decide là động từ. Sau We made a cần danh từ.', from: 207.16, to: 214.52,
                  ask: { kind: 'open', p: 'Viết dạng đúng của decide: We made a ___.', a: 'decision', acc: ['a decision', 'We made a decision'], ex: 'Sau a cần danh từ. Danh từ của decide là decision.' }, goOk: 'm7b', goNo: 'm7a' },
                { id: 'm7a', name: 'Sau a cần danh từ', note: 'Danh từ của decide là decision: We made a decision.', from: 214.52, to: 221.48, next: 'm8' },
                { id: 'm7b', name: 'Đúng danh từ cần tìm', note: 'We made a decision: chúng tôi đã đưa ra một quyết định.', from: 221.48, to: 226.36, next: 'm8' },
                { id: 'm8', name: 'Ba câu hỏi trước khi chọn', note: 'Ngay sau chỗ trống có danh từ? Phía trước là the, a, an? Từ cần điền nói rõ cách làm?', from: 226.36, to: 0 }
              ],
              ex: 'Nhìn từ đứng ngay trước và ngay sau chỗ trống để biết cần từ loại nào.' }
          ] },
        { key: 'video2', name: 'Video dài', title: 'Demo: một video dài, dừng hỏi 10 lần', mins: 7,
          tips: ['Bạn cứ để video chạy. Khi tới một chấm trên thanh hành trình, video sẽ dừng lại và câu hỏi trượt lên.', 'Muốn xem lại đoạn nào, bạn bấm vào chấm của đoạn đó. Xem xong, video tự quay về chỗ bạn đang học.', 'Bạn bấm 1x để đổi tốc độ video.', 'Bạn thử trả lời sai câu 5 để thấy video cho xem lại rồi hỏi lại câu đó.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: video dài với 10 tình huống ở công ty', instr: 'Video sẽ dừng {n} lần để hỏi bạn. Lời giải thích hiện bằng chữ ngay dưới video.', src: 'assets/toeic/be-muoi-tinh-huong.mp4',
              segs: [
                { id: 'g1', name: 'Ai gửi báo cáo?', note: 'Bong bóng chỉ hiện sóng âm là đoạn bạn cần nghe. Nghe từ đầu tiên: Who, Where hay When?', from: 0, to: 19.24,
                  ask: { kind: 'mc', p: 'Cam hỏi về điều gì?', opts: ['Người gửi báo cáo', 'Nơi để báo cáo', 'Lúc gửi báo cáo'], a: 0, ex: 'Cam hỏi Who sent this report?, tức là hỏi người. Đào trả lời bằng tên người: Ms. Park.' }, whyBy: ['Who hỏi người. Đào trả lời bằng tên người: Ms. Park.', 'Hỏi nơi chốn thì câu bắt đầu bằng Where. Cam dùng Who nên hỏi về người gửi.', 'Hỏi thời gian thì câu bắt đầu bằng When. Đào có nói this morning, nhưng Cam dùng Who nên chỉ hỏi về người.'] },
                { id: 'g2', name: 'Phòng họp ở đâu?', note: 'Where hỏi nơi chốn. Nghe xem phòng ở tầng mấy, cạnh cái gì.', from: 19.24, to: 26.64,
                  ask: { kind: 'mc', p: 'Where is the meeting room?', opts: ['On the first floor', 'Next to the elevator', 'Behind the kitchen'], a: 1, ex: 'Cam nói: on the second floor, next to the elevator (tầng hai, cạnh thang máy).' }, whyBy: ['Cam nói on the second floor: tầng hai, không phải tầng một.', 'Next to the elevator: ngay cạnh thang máy.', 'Cam không nhắc tới bếp. Cam nói next to the elevator: cạnh thang máy.'] },
                { id: 'g3', name: 'Khi nào hàng tới?', note: 'When hỏi thời gian. Nghe tên thứ trong tuần.', from: 26.64, to: 33.36,
                  ask: { kind: 'hot', p: 'Chạm vào từ cho biết ngày ghế tới.', s: 'They will be here on [[Thursday]].', ex: 'When hỏi thời gian. Câu trả lời nằm ở on Thursday.' } },
                { id: 'g4', name: 'Vì sao tàu trễ?', note: 'Why hỏi lý do. Câu trả lời hay mở đầu bằng because hoặc because of.', from: 33.36, to: 39.68,
                  ask: { kind: 'tf', p: 'Tàu trễ vì hỏng máy.', s: '', a: false, ex: 'Cam nói because of the heavy rain: vì mưa lớn.' }, whyBy: ['Cam nói because of the heavy rain: vì mưa lớn, không phải vì hỏng máy.', 'Because of the heavy rain: tàu trễ vì mưa lớn.'] },
                { id: 'g5', name: 'Đi làm bằng gì?', note: 'How do you get to... hỏi đi bằng phương tiện gì.', from: 39.68, to: 46.04,
                  ask: { kind: 'open', p: 'How does Đào get to work? By ___.', a: 'bus', acc: ['the bus', 'by bus', 'take the bus'], ex: 'I usually take the bus: đi làm bằng xe buýt.' }, goNo: '@lai' },
                { id: 'g6', name: 'Bao nhiêu tiền?', note: 'How much hỏi giá. Nghe đủ hai con số.', from: 46.04, to: 53.8,
                  ask: { kind: 'dd', p: 'Chọn số tiền cho mỗi ô', s: 'One notebook: {{1}}. Two notebooks: {{2}}.', blanks: [['$4', ['$2', '$7']], ['$7', ['$4', '$8']]], ex: "It's four dollars: một quyển 4 đô. Two for seven: hai quyển 7 đô." } },
                { id: 'g7', name: 'Nhờ giúp một tay', note: 'Could you... là một lời nhờ. Nghe từ đầu tiên của câu đáp.', from: 53.8, to: 61.28,
                  ask: { kind: 'ms', p: 'Ý nào đúng với đoạn vừa nghe? Chọn tất cả.', opts: ['Đào đồng ý giúp Cam', 'Đào hỏi chỗ để thùng', 'Đào đang bận'], a: [0, 1], ex: 'Sure là đồng ý. Where do you want them? là hỏi để thùng ở đâu.' } },
                { id: 'g8', name: 'Rủ đi ăn trưa', note: 'Why don\'t we... là một lời rủ, không phải hỏi lý do.', from: 61.28, to: 68.64,
                  ask: { kind: 'mc', p: 'Cam trả lời lời rủ như thế nào?', opts: ['Cam nhận lời đi ăn', 'Cam từ chối vì có cuộc họp', 'Cam giải thích vì sao ăn trưa muộn'], a: 1, ex: "Why don't we...? là một lời rủ. Cam nói Sorry, tức là từ chối." }, whyBy: ['Cam mở đầu bằng Sorry và nói I have a meeting at noon, tức là không đi được.', 'Sorry, I have a meeting at noon: từ chối vì mười hai giờ có cuộc họp.', "Why don't we...? là lời rủ, không phải câu hỏi lý do. Cam từ chối vì có cuộc họp."] },
                { id: 'g9', name: 'Đổi giờ họp', note: 'Nghe giờ mới, đừng nhầm với giờ cũ trong câu hỏi.', from: 68.64, to: 75.12,
                  ask: { kind: 'fill', p: 'Bấm từ để điền vào chỗ trống', s: 'The meeting was {{1}} to {{2}}.', blanks: [['moved', [], ['still']], ['3:30', [], ['2:00']]], ex: 'It was moved to three thirty: đã dời sang ba giờ rưỡi. Two là giờ cũ.' } },
                { id: 'g10', name: 'Tình huống cuối', note: 'Câu đáp có hai con số. Nghe số đi ngay sau từ platform.', from: 75.12, to: 0,
                  ask: { kind: 'mc', p: 'Which platform does the Da Nang train leave from?', opts: ['Platform 5', 'Platform 9', 'Platform 10'], a: 0, ex: 'Platform five. Ten minutes là số phút còn lại trước khi tàu chạy.' }, whyBy: ['Platform five: sân ga số 5.', 'Cam nói five, nghe gần giống nine. Sân ga là số 5.', 'Ten là số phút còn lại (it leaves in ten minutes), không phải số sân ga.'] }
              ],
              ex: 'Nghe kỹ từ đầu tiên của câu hỏi: Who hỏi người, Where hỏi nơi chốn, When hỏi thời gian, Why hỏi lý do, How hỏi cách.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Bảng tóm tắt: từ loại theo vị trí', url: 'assets/toeic/tai-lieu-mau.pdf', note: 'Demo tài liệu thầy gửi: mở ra là được ghi Đã nhận.' }],
      tasks: [{ id: 't1', name: 'Viết 5 câu có trạng từ', text: 'Demo bài thầy giao: viết 5 câu tiếng Anh, mỗi câu có một trạng từ, gạch chân trạng từ đó. Bạn gõ thẳng vào ô, dán link hoặc chụp ảnh bài viết tay.', url: '' }],
      self: [['Tôi đã thử chọn sai và thấy bài giảng chuyển sang đoạn giải thích đáp án đó.', 'Mở lại phần 1, bấm Làm lại cả phần rồi chọn đáp án khác.'], ['Tôi đã bấm chấm trên thanh hành trình để xem lại một đoạn.', 'Mở lại phần 2, bấm một chấm đã trả lời.']] },

    { id: 't45s2', no: 2, free: '1', title: 'Demo: mọi dạng câu hỏi trong app', sub: 'Mỗi dạng một câu mẫu, có audio, lời thoại, tranh', mins: 25,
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

    { id: 't45s3', no: 3, free: '1', title: 'Demo: đúng hết thì xong sớm, sai thì học thêm', sub: 'Kèm 6 dạng hỏi khác ngay trong bài giảng', mins: 10,
      focus: [['Demo', 'Trả lời đúng hết thì về đích sớm'], ['Demo', 'Trả lời sai thì học thêm đoạn lấy từ video khác'], ['Demo', 'Sáu dạng hỏi khác giữa bài giảng']],
      parts: [
        { key: 'video', name: 'Về đích sớm', title: 'Demo: đúng hết thì về đích sớm, sai thì học thêm', mins: 2,
          tips: ['Bạn thử trả lời đúng cả hai câu, video sẽ kết thúc sớm.', 'Sau đó bạn làm lại và trả lời sai câu 1. Video sẽ cho bạn học thêm hai đoạn rồi mới đi tiếp.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: đúng hết về đích sớm, sai thì học thêm', instr: 'Video sẽ dừng để hỏi bạn. Nếu trả lời đúng hết, bạn học xong sớm hơn.', src: 'assets/toeic/be-mao-tu.mp4',
              segs: [
                { id: 'e1', name: 'Lần đầu dùng a / an, nhắc lại dùng the', note: 'Lần đầu nhắc tới: a printer. Nhắc lại: the printer. Âm đầu là nguyên âm: an office.', from: 0, to: 29.36,
                  ask: { kind: 'dd', p: 'Chọn mạo từ cho mỗi ô', s: 'We needed help at the front desk, so we hired {{1}} assistant last month. {{2}} assistant speaks Japanese.', blanks: [['an', ['a', 'the']], ['The', ['A', 'An']]], ex: 'Lần đầu nhắc tới: an assistant (âm đầu là nguyên âm). Nhắc lại: The assistant.' }, goOk: 'e3', goNo: 'e2' },
                { id: 'e2', name: 'Xem lại: a hay an?', note: 'Lần đầu: an assistant. Nhắc lại: the assistant. Nghe âm đầu: an hour, a uniform.', from: 29.36, to: 49.44, next: 'e4' },
                { id: 'e4', name: 'Thêm tính từ thì đặt ở đâu?', note: 'Bé Cam nhắc lại một ý ở Buổi 1. Tính từ đứng ngay trước danh từ: a successful meeting, a new office.', src: 'assets/toeic/be-tu-loai.mp4', from: 63.88, to: 73.36, next: 'e3' },
                { id: 'e3', name: 'Danh từ không đếm được', note: 'Danh từ không đếm được không đi với a, an và không thêm s: some equipment.', from: 49.44, to: 63.12,
                  ask: { kind: 'fill', p: 'Gõ dạng đúng của từ trong ngoặc', s: 'Please send me more {{1}} (information) about the hotel.', blanks: [['information', []]], ex: 'Information không đếm được nên không thêm -s.' }, goOk: 'e6', goNo: 'e5' },
                { id: 'e5', name: 'Information không thêm s', note: 'Đếm được số ít: cần a, an, the. Không đếm được: không dùng a, an, không thêm -s.', from: 63.12, to: 86.2 },
                { id: 'e6', name: 'Lời chào cuối bài', note: 'Bạn phân biệt được a, an, the và danh từ không đếm được.', from: 86.2, to: 0 }
              ],
              ex: 'Đếm được số ít cần a, an hoặc the. Không đếm được thì không dùng a, an, không thêm -s.' }
          ] },
        { key: 'video2', name: 'Thêm dạng hỏi', title: 'Demo: 6 dạng hỏi khác ngay trong bài giảng', mins: 5,
          tips: ['Mỗi lần dừng, video hỏi bạn bằng một dạng câu hỏi khác nhau.', 'Bảy dạng còn lại nằm ở phần 1 của Buổi 1.'],
          pages: [
            { kind: 'tvideo', fast: true, p: 'Demo: 6 dạng hỏi làm ngay khi bài giảng dừng', instr: 'Video sẽ dừng {n} lần để hỏi bạn. Bạn bấm vào số bên dưới video để tới thẳng câu muốn thử.', src: 'assets/toeic/be-tu-loai.mp4',
              segs: [
                { id: 'k1', name: 'Demo: đoạn không có câu hỏi', note: 'Đoạn này không có câu hỏi nên video chạy thẳng sang đoạn sau.', from: 0, to: 19.6 },
                { id: 'k2', name: 'Demo: Đúng / Sai / Không có thông tin', note: 'Dạng này hợp để hỏi lại nội dung thầy vừa đọc.', from: 63.88, to: 75.04,
                  ask: { kind: 'tn', p: 'Đọc câu trong khung rồi chọn', ctx: 'We had a successful meeting in the new office.', s: 'The office is old.', set: 'tf', a: 1, ex: 'Câu trên viết the new office, trái với old.' }, whyBy: ['Trong câu có new office (văn phòng mới), nên nói văn phòng cũ là sai.', 'New office là văn phòng mới, trái với old.', 'Câu có nói tới văn phòng: the new office. Có thông tin và trái với old nên chọn False.'] },
                { id: 'k4', name: 'Demo: Nhãn trên hình', note: 'Dạng này hợp với tranh hoặc bản đồ.', from: 123.24, to: 134.16,
                  ask: { kind: 'lb', p: 'Chọn danh từ cho từng số trong tranh', pic: 'office', pins: [[18.7, 66, 'laptop', ['computer']], [93.5, 22, 'window', []], [66, 70, 'cup', ['mug']]], dist: ['printer'], ex: 'Laptop là máy tính xách tay, window là cửa sổ, cup là cái cốc. Trong tranh không có máy in (printer).' } },
                { id: 'k5', name: 'Demo: Phân loại', note: 'Dạng này hợp khi thầy vừa giảng xong vài nhóm từ.', from: 154.92, to: 169.72,
                  ask: { kind: 'cat', p: 'Xếp mỗi từ vào đúng nhóm', groups: [['Danh từ', ['equipment', 'location']], ['Tính từ', ['useful', 'expensive']], ['Trạng từ', ['politely']]], ex: 'Đuôi -ment, -tion là danh từ; -ful, -ive là tính từ; -ly là trạng từ.' } },
                { id: 'k6', name: 'Demo: Sắp xếp đoạn văn', note: 'Dạng này hợp để ôn thứ tự các câu trong bài đọc.', from: 184.44, to: 192.44,
                  ask: { kind: 'seq', p: 'Bấm các câu theo đúng trình tự', items: ['The new printer arrived this morning.', 'Before using it, Ben read the instructions carefully.', 'Then he printed the report without any problems.'], ex: 'Máy in tới trước. It chỉ máy in, then là việc làm sau khi đọc hướng dẫn.' } },
                { id: 'k7', name: 'Demo: Điền bảng', note: 'Dạng này hợp với bảng từ hoặc lịch làm việc.', from: 207.16, to: 214.52,
                  ask: { kind: 'tb', look: 'table', p: 'Gõ danh từ của mỗi động từ', head: ['Động từ', 'Danh từ'], rows: [['pay', 'payment'], ['decide', '{{1}}'], ['develop', '{{2}}']], blanks: [['decision', [], []], ['development', [], []]], ex: 'Decide thành decision, develop thành development.' } },
                { id: 'k8', name: 'Demo: Ghép với danh sách', note: 'Dạng này hợp khi nhiều câu dùng chung một danh sách.', from: 226.36, to: 251.28,
                  ask: { kind: 'lm', p: 'Mỗi chỗ trống cần từ loại nào?', list: ['Danh từ', 'Tính từ', 'Trạng từ'], items: [['She speaks English ___.', 2], ['It was a very ___ meeting.', 1], ['Please sign the ___.', 0]], ex: 'Câu 1 cần trạng từ để nói rõ cô ấy nói tiếng Anh như thế nào. Câu 2 cần tính từ vì đứng sau very và trước danh từ. Câu 3 cần danh từ vì đứng sau the.' } }
              ],
              ex: 'Bạn vừa thử sáu dạng câu hỏi. Dạng nào cũng gắn được vào bất cứ chỗ nào của video.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'A, an, the và danh từ không đếm được', url: 'assets/toeic/tl-450-b3.pdf', note: 'Một trang tóm tắt, có 5 câu tự luyện và đáp án.' }],
      self: [['Tôi đã thử trả lời đúng hết và về đích sớm.', 'Mở lại phần 1, bấm Làm lại cả phần.'], ['Tôi chọn được a, an, the trong câu.', 'Xem lại đoạn A, an hay the trong phần 1.']] },

    { id: 't45s4', no: 4, free: '1', title: 'Part 1: tranh đồ vật, nơi chốn', sub: 'Nghe giới từ chỉ vị trí, nhận ra câu tả sai', mins: 15,
      focus: [['Nghe', 'Giới từ on, under, next to, against'], ['Nghe', 'Mẫu câu There is / There are, have been placed'], ['Mẹo', 'Loại câu nói tới thứ không có trong tranh']],
      parts: [
        { key: 'video', name: 'Bài giảng', title: 'Bé Cam giảng: tranh đồ vật và nơi chốn', mins: 5,
          tips: ['Bạn nhìn tranh trước, rồi mới nghe câu tả.', 'Trả lời xong, Bé Cam giải thích đúng đáp án bạn chọn.'],
          pages: [
            { kind: 'tvideo', p: 'Tranh đồ vật, nơi chốn', src: 'assets/toeic/be-tranh-do-vat.mp4',
              segs: [
                { id: 't1', name: 'Nhìn tranh trước khi nghe', note: 'Hỏi ba câu: có ai, có gì, nằm ở đâu?', from: 0, to: 16.12,
                  ask: { kind: 'tf', p: 'Câu này tả đúng tranh phòng họp trong video?', s: 'Some people are sitting around a table.', a: true, ex: 'Trong tranh có bốn người ngồi quanh bàn.' }, goBy: ['t1b', 't1a'] },
                { id: 't1a', name: 'Có người ngồi quanh bàn', note: 'Có người (people), họ đang ngồi (sitting) quanh một cái bàn (around a table) nên câu này đúng.', from: 16.12, to: 23.76, next: 't2' },
                { id: 't1b', name: 'Đủ người, việc, nơi chốn', note: 'People, sitting, around a table: cả ba đều có trong tranh.', from: 23.76, to: 28.32, next: 't2' },
                { id: 't2', name: 'Đồ vật nằm ở đâu?', note: 'on: trên; under: dưới; next to: bên cạnh; against the wall: dựa vào tường.', from: 28.32, to: 46.24,
                  ask: { kind: 'dd', pic: 'toBikes', p: 'Nhìn tranh rồi chọn từ cho mỗi ô', s: 'The bicycles are leaning {{1}} the wall. There is a plant {{2}} the door.', blanks: [['against', ['under', 'on']], ['next to', ['under', 'on']]], ex: 'Xe đạp dựa vào tường: against the wall. Chậu cây ở cạnh cửa: next to the door.' }, goOk: 't2b', goNo: 't2a' },
                { id: 't2a', name: 'Nhìn lại từng món', note: 'Xe đạp: against the wall. Chậu cây: next to the door.', from: 46.24, to: 56.4, next: 't3' },
                { id: 't2b', name: 'Đúng cả hai vị trí', note: 'Against the wall và next to the door.', from: 56.4, to: 60.88, next: 't3' },
                { id: 't3', name: 'Hai mẫu câu hay gặp', note: 'There are two bicycles by the wall. Two bicycles have been parked by the wall. Hai câu cùng tả một tranh.', from: 60.88, to: 79.56,
                  ask: { kind: 'mc', pic: 'toShelf', p: 'Câu nào tả đúng tranh?', opts: ['The boxes are being moved.', 'Some boxes have been placed on a shelf.', 'The shelf is empty.'], a: 1, ex: 'Hộp đã nằm sẵn trên kệ và không có ai trong tranh.' }, goBy: ['t3a', 't3b', 't3c'] },
                { id: 't3a', name: 'Không ai đang làm việc đó', note: 'Are being moved: đang được chuyển đi, tức là phải có người chuyển. Tranh không có ai.', from: 79.56, to: 88.96, next: 't4' },
                { id: 't3b', name: 'Đồ vật đã nằm sẵn đó', note: 'Have been placed: đã được đặt sẵn. Đúng với tranh.', from: 88.96, to: 97.44, next: 't4' },
                { id: 't3c', name: 'Kệ không trống', note: 'Empty là trống, mà trên kệ đang có hộp.', from: 97.44, to: 102.56, next: 't4' },
                { id: 't4', name: 'Ba bước làm Part 1', note: '1. Nhìn: ai, gì, ở đâu. 2. Nghe động từ và giới từ. 3. Loại câu nói tới thứ không có trong tranh.', from: 102.56, to: 0 }
              ],
              ex: 'Tranh không có người thì cẩn thận với câu có being: đồ vật đang được ai đó làm gì. Ngoại lệ hay gặp: is being displayed (đang được trưng bày) vẫn đúng dù không có ai.' }
          ] },
        { key: 'practice', name: 'Luyện tập', title: 'Luyện tập: nghe và chọn câu tả tranh', mins: 10,
          tips: ['Đề thật chỉ phát một lần. Ở đây bạn nghe lại bao nhiêu lần cũng được.'],
          pages: [
            { kind: 'match', p: 'Nối mỗi cụm với nghĩa', pairs: [['on the shelf', 'trên kệ'], ['under the table', 'dưới bàn'], ['next to the door', 'bên cạnh cửa'], ['against the wall', 'dựa vào tường']], ro: [2, 0, 3, 1], ex: 'Bốn cụm này có mặt ở nhiều câu tả tranh.' },
            { kind: 'mc', p: 'Nghe bốn câu rồi chọn câu tả đúng tranh.', pic: 'toCafe', audio: 'A. The umbrellas are open. B. Some people are eating outside. C. A waiter is cleaning a table. D. The chairs are piled up in a corner.', opts: ['Câu A', 'Câu B', 'Câu C', 'Câu D'], a: 0, ex: 'Hai cái ô đang mở: The umbrellas are open. Tranh không có người nên loại câu B và C. Ghế đặt quanh bàn, không xếp chồng (piled up).' },
            { kind: 'mc', p: 'Nghe bốn câu rồi chọn câu tả đúng tranh.', pic: 'toBikes', audio: 'A. A man is riding a bicycle. B. The door has been left open. C. Some bicycles are parked outside a building. D. A plant is on top of the bench.', opts: ['Câu A', 'Câu B', 'Câu C', 'Câu D'], a: 2, ex: 'Hai chiếc xe đạp đang dựng bên ngoài tòa nhà. Không có người đi xe, cửa đang đóng và không có ghế dài.' },
            { kind: 'mc', p: 'Nghe bốn câu rồi chọn câu tả đúng tranh.', pic: 'toMeeting', audio: 'A. They are leaving the room. B. A laptop is on the table. C. One of the women is standing by the door. D. The table is being moved.', opts: ['Câu A', 'Câu B', 'Câu C', 'Câu D'], a: 1, ex: 'Trên bàn có một máy tính xách tay: A laptop is on the table. Cả bốn người đều đang ngồi.' },
            { kind: 'fill', p: 'Bấm từ để hoàn thành câu tả tranh cái kệ', s: 'There {{1}} many boxes on the shelf. The boxes have been {{2}} in rows.', blanks: [['are', [], ['is']], ['arranged', [], ['arranging']]], ex: 'Many boxes là số nhiều nên dùng are. Have been + V3: have been arranged (đã được xếp).' },
            { kind: 'order', p: 'Sắp xếp thành câu tả tranh', bank: ['against', 'are leaning', 'The bicycles', 'the wall'], a: 'The bicycles are leaning against the wall', dist: [], ex: 'Chủ ngữ + are + V-ing + giới từ + nơi chốn.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Giới từ và mẫu câu tả tranh', url: 'assets/toeic/tl-450-b4.pdf', note: 'Một trang tóm tắt, có 5 câu tự luyện và đáp án.' }],
      tasks: [{ id: 't1', name: 'Tả căn phòng của bạn', text: 'Chụp một góc phòng hoặc bàn làm việc của bạn. Viết 5 câu tiếng Anh tả tấm ảnh đó, mỗi câu dùng một giới từ: on, under, next to, against, by.', url: '' }],
      self: [['Tôi phân biệt được on, under, next to, against khi nghe.', 'Xem lại đoạn Đồ vật nằm ở đâu trong bài giảng.'], ['Tôi biết vì sao The boxes are being moved sai khi tranh không có người.', 'Xem lại đoạn Hai mẫu câu hay gặp.']] },

    { id: 't45s5', no: 5, free: '1', title: 'Đại từ', sub: 'he, him, his, himself trong câu Part 5', mins: 15,
      focus: [['Ngữ pháp', 'Chủ ngữ, tân ngữ: he / him'], ['Ngữ pháp', 'Sở hữu: my desk / mine'], ['Ngữ pháp', 'Tự mình làm: himself, by himself']],
      parts: [
        { key: 'video', name: 'Bài giảng', title: 'Bé Đào giảng: đại từ', mins: 5,
          tips: ['Bạn nhìn hai bên chỗ trống: trước nó là gì, sau nó là gì.'],
          pages: [
            { kind: 'tvideo', p: 'Đại từ: he, him, his, himself', src: 'assets/toeic/be-dai-tu.mp4',
              segs: [
                { id: 'd1', name: 'He, him, his', note: 'Trước động từ: He called the client. Sau động từ: I called him.', from: 0, to: 21.64,
                  ask: { kind: 'mc', p: 'The new interns are here. Please help ___.', opts: ['they', 'them', 'their'], a: 1, ex: 'Chỗ trống đứng sau động từ help nên dùng them.' }, goBy: ['d1a', 'd1b', 'd1c'] },
                { id: 'd1a', name: 'They đứng trước động từ', note: 'They arrived. Sau động từ help phải dùng them.', from: 21.64, to: 31.48, next: 'd2' },
                { id: 'd1b', name: 'Sau động từ dùng them', note: 'Please help them.', from: 31.48, to: 36.76, next: 'd2' },
                { id: 'd1c', name: 'Their cần danh từ theo sau', note: 'Their office: their đi với một danh từ. Ở đây sau chỗ trống không có danh từ.', from: 36.76, to: 45.8, next: 'd2' },
                { id: 'd2', name: 'My hay mine?', note: 'Có danh từ theo sau: my desk, your desk. Không có danh từ theo sau: mine, yours.', from: 45.8, to: 65.12,
                  ask: { kind: 'hot', p: 'Chạm vào từ dùng sai.', s: 'Ms. Lee left [[hers]] laptop in the meeting room.', ex: 'Có danh từ laptop theo sau nên phải là her laptop.' }, goOk: 'd2b', goNo: 'd2a' },
                { id: 'd2a', name: 'Sau đó có danh từ không?', note: 'Trước laptop phải là her: her laptop.', from: 65.12, to: 75, next: 'd3' },
                { id: 'd2b', name: 'Her đi với laptop', note: 'Ms. Lee left her laptop in the meeting room.', from: 75, to: 80.2, next: 'd3' },
                { id: 'd3', name: 'Tự mình làm', note: 'Ms. Lan wrote it herself: cô Lan tự viết. By himself: một mình.', from: 80.2, to: 92.16,
                  ask: { kind: 'open', p: 'Điền một đại từ có đuôi self: Nobody helped with the printer. Mr. Park fixed it ___.', a: 'himself', acc: ['by himself'], ex: 'Mr. Park là đàn ông và tự sửa máy in: himself.' }, goOk: 'd3b', goNo: 'd3a' },
                { id: 'd3a', name: 'Mr. Park đi với himself', note: 'Mr. là đàn ông nên dùng himself. Ms. thì dùng herself.', from: 92.16, to: 100.16, next: 'd4' },
                { id: 'd3b', name: 'Mr. Park tự sửa', note: 'He fixed the printer himself.', from: 100.16, to: 104.84, next: 'd4' },
                { id: 'd4', name: 'Nhìn hai bên chỗ trống', note: 'Trước động từ: he, she, they. Sau động từ: him, her, them. Trước danh từ: his, her, their.', from: 104.84, to: 0 }
              ],
              ex: 'Đại từ trong Part 5: nhìn từ ngay trước và ngay sau chỗ trống là chọn được.' }
          ] },
        { key: 'practice', name: 'Luyện tập', title: 'Luyện tập: đại từ trong câu công việc', mins: 10,
          tips: ['Mỗi câu nên làm trong khoảng 20 giây.'],
          pages: [
            { kind: 'theory', title: 'Bảng đại từ', head: ['Trước động từ', 'Sau động từ', 'Trước danh từ', 'Đứng một mình', 'Tự mình'], rows: [['I', 'me', 'my', 'mine', 'myself'], ['you', 'you', 'your', 'yours', 'yourself'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['they', 'them', 'their', 'theirs', 'themselves']], note: 'Sau giới từ (for, with, to...) cũng dùng me, him, her, us, them.', p: 'Chọn câu đúng.', opts: ['The manager wants to talk to we.', 'The manager wants to talk to us.', 'The manager wants to talk to our.'], a: 1, ex: 'Sau giới từ to dùng us.' },
            { kind: 'mc', p: 'Mr. Tran will send ___ report to the client this afternoon.', opts: ['he', 'him', 'his', 'himself'], a: 2, ex: 'Trước danh từ report cần his: báo cáo của ông ấy.' },
            { kind: 'mc', p: 'If you see Ms. Kim, please give this envelope to ___.', opts: ['she', 'her', 'hers', 'herself'], a: 1, ex: 'Sau giới từ to dùng her.' },
            { kind: 'mc', p: 'Our office is on the third floor, and ___ is on the fifth.', opts: ['they', 'them', 'their', 'theirs'], a: 3, ex: 'Theirs = their office. Sau chỗ trống không có danh từ nên không dùng their.' },
            { kind: 'dd', p: 'Chọn từ cho mỗi ô', s: 'The staff members designed the poster {{1}}. The director liked {{2}} work very much.', blanks: [['themselves', ['them', 'they']], ['their', ['theirs', 'them']]], ex: 'Tự thiết kế: themselves. Trước danh từ work: their.' },
            { kind: 'mc', p: 'Mr. Reed finished the whole report on ___ own.', opts: ['he', 'him', 'his', 'himself'], a: 2, ex: 'On his own nghĩa là một mình. Dùng himself thì phải là by himself.' },
            { kind: 'mc', p: 'The two assistants help each ___ when the office is busy.', opts: ['them', 'other', 'their', 'themselves'], a: 1, ex: 'Each other: giúp lẫn nhau. Hai từ này luôn đi liền.' },
            { kind: 'hot', p: 'Chạm vào từ dùng sai.', s: 'Please tell Anna that [[me]] will call her after lunch.', ex: 'Trước động từ will call phải là I.' },
            { kind: 'fill', p: 'Gõ đại từ đúng', s: 'Mr. Bell travels a lot for work. I met {{1}} at the airport yesterday. {{2}} was on the way to Seoul.', blanks: [['him', []], ['He', []]], ex: 'Sau động từ met: him. Trước động từ was: He.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Bảng đại từ và cách chọn nhanh', url: 'assets/toeic/tl-450-b5.pdf', note: 'Một trang tóm tắt, có 5 câu tự luyện và đáp án.' }],
      tasks: [{ id: 't1', name: 'Viết về một đồng nghiệp', text: 'Viết 5 câu tiếng Anh về một đồng nghiệp hoặc bạn học. Trong bài phải có đủ: he hoặc she, him hoặc her, his hoặc her + danh từ, và himself hoặc herself.', url: '' }],
      self: [['Tôi chọn được he, him, his mà không cần dịch cả câu.', 'Xem lại đoạn He, him, his.'], ['Tôi phân biệt được my và mine.', 'Xem lại đoạn My hay mine.']] },

    { id: 't45s6', no: 6, free: '1', title: 'Part 2: câu hỏi Who, What', sub: 'Bắt hai từ đầu, tránh bẫy nghe giống', mins: 15,
      focus: [['Nghe', 'Who: tên người, chức danh, phòng ban'], ['Nghe', 'What time, What color, What do you think'], ['Mẹo', 'Bẫy nghe giống: copy, coffee']],
      parts: [
        { key: 'video', name: 'Bài giảng', title: 'Bé Dâu giảng: câu hỏi Who, What', mins: 5,
          tips: ['Khi thi, câu hỏi và ba câu trả lời Part 2 không in ra giấy. Bạn chỉ được nghe.'],
          pages: [
            { kind: 'tvideo', p: 'Câu hỏi Who, What', src: 'assets/toeic/be-who-what.mp4',
              segs: [
                { id: 'w1', name: 'Who thì tìm người', note: 'Who hỏi người. Câu trả lời là tên người, chức danh hoặc phòng ban.', from: 0, to: 24.68,
                  ask: { kind: 'mc', p: 'Bạn chọn câu trả lời nào?', opts: ['Câu A', 'Câu B', 'Câu C'], a: 1, ex: 'Who ordered these desks? A. By Friday. B. The office manager. C. In the storage room. Who hỏi người nên chọn B.' }, goBy: ['w1a', 'w1b', 'w1c'] },
                { id: 'w1a', name: 'By Friday trả lời cho When', note: 'By Friday là muộn nhất thứ Sáu, dùng để trả lời When. Who cần một người: The office manager.', from: 24.68, to: 34, next: 'w2' },
                { id: 'w1b', name: 'Who trả lời bằng người', note: 'The office manager: quản lý văn phòng.', from: 34, to: 38.92, next: 'w2' },
                { id: 'w1c', name: 'Câu này trả lời cho Where', note: 'In the storage room là nơi chốn, dùng để trả lời Where. Who cần một người: The office manager.', from: 38.92, to: 47.84, next: 'w2' },
                { id: 'w2', name: 'What: nghe thêm từ thứ hai', note: 'What time hỏi giờ, What color hỏi màu, What do you think hỏi ý kiến.', from: 47.84, to: 62.28,
                  ask: { kind: 'lm', p: 'Chọn câu trả lời cho mỗi câu hỏi. Có một câu thừa.', list: ['At nine thirty.', 'Dark blue.', 'It looks great.', 'By bus.'], items: [['What time does the store open?', 0], ['What color is the new sign?', 1], ['What do you think of the design?', 2]], ex: 'Hỏi giờ thì trả lời bằng giờ, hỏi màu thì trả lời bằng màu, hỏi ý kiến thì nhận xét. By bus trả lời cho How.' }, goOk: 'w2b', goNo: 'w2a' },
                { id: 'w2a', name: 'Hỏi gì, trả lời nấy', note: 'What time: At nine thirty. What color: Dark blue. What do you think: It looks great.', from: 62.28, to: 70.56, next: 'w3' },
                { id: 'w2b', name: 'Đúng cả ba câu', note: 'Bắt được hai từ đầu là gần như biết đáp án.', from: 70.56, to: 76.6, next: 'w3' },
                { id: 'w3', name: 'Bẫy nghe giống nhau', note: 'Coi chừng từ nghe na ná nhau: copy và coffee.', from: 76.6, to: 92.08,
                  ask: { kind: 'mc', p: 'Bạn chọn câu trả lời nào?', opts: ['Câu A', 'Câu B', 'Câu C'], a: 0, ex: 'What did you copy for the meeting? Câu này hỏi thứ được sao: The sales report. Coffee chỉ nghe giống copy, còn In the meeting room là nơi chốn.' }, goBy: ['w3b', 'w3a', 'w3c'] },
                { id: 'w3a', name: 'Coffee là bẫy âm', note: 'Coffee chỉ nghe giống copy, và câu hỏi What không trả lời bằng Yes.', from: 92.08, to: 101.84, next: 'w4' },
                { id: 'w3b', name: 'Không dính bẫy', note: 'The sales report: báo cáo bán hàng.', from: 101.84, to: 106.76, next: 'w4' },
                { id: 'w3c', name: 'In the meeting room trả lời cho Where', note: 'In the meeting room là nơi chốn. What did you copy hỏi thứ được sao: The sales report.', from: 106.76, to: 115.36, next: 'w4' },
                { id: 'w4', name: 'Hai việc cần nhớ', note: 'Nghe hai từ đầu tiên. Hỏi Who, What mà đáp án bắt đầu bằng Yes hoặc No thì loại ngay.', from: 115.36, to: 0 }
              ],
              ex: 'Bắt hai từ đầu của câu hỏi, rồi loại đáp án trả lời cho câu hỏi khác.' }
          ] },
        { key: 'practice', name: 'Luyện tập', title: 'Luyện tập: nghe hỏi, chọn câu đáp', mins: 10,
          tips: ['Bạn nghe trước, làm xong mới mở lời thoại.'],
          pages: [
            { kind: 'mc', p: 'Nghe câu hỏi và ba câu trả lời, rồi chọn.', audio: 'Man: Who is going to train the new staff? Woman: A. In the main hall. B. Ms. Rossi from Human Resources. C. It starts at eight.', opts: ['Câu A', 'Câu B', 'Câu C'], a: 1, ex: 'Who hỏi người: Ms. Rossi from Human Resources. Câu A là nơi chốn, câu C là giờ.' },
            { kind: 'mc', p: 'Nghe câu hỏi và ba câu trả lời, rồi chọn.', audio: 'Woman: What time does the last bus leave? Man: A. At a quarter to eleven. B. From the main station. C. No, I came by taxi.', opts: ['Câu A', 'Câu B', 'Câu C'], a: 0, ex: 'What time hỏi giờ: At a quarter to eleven (10 giờ 45). Câu C bắt đầu bằng No nên loại ngay.' },
            { kind: 'mc', p: 'Nghe câu hỏi và ba câu trả lời, rồi chọn.', audio: 'Man: Who left this umbrella here? Woman: A. It will rain tonight. B. On the left side. C. I think it belongs to Peter.', opts: ['Câu A', 'Câu B', 'Câu C'], a: 2, ex: 'It belongs to Peter: của Peter, nên Peter để lại. Câu A đánh lừa bằng rain, câu B lặp lại từ left với nghĩa khác (bên trái).' },
            { kind: 'mc', p: 'Nghe câu hỏi và ba câu trả lời, rồi chọn.', audio: 'Woman: What is the problem with the copier? Man: A. A cup of coffee, please. B. The paper keeps getting stuck. C. Yes, on the second floor.', opts: ['Câu A', 'Câu B', 'Câu C'], a: 1, ex: 'Hỏi máy photocopy bị gì: The paper keeps getting stuck (giấy cứ bị kẹt). Câu A dùng coffee, nghe gần giống copier.' },
            { kind: 'mc', p: 'Nghe câu hỏi và ba câu trả lời, rồi chọn.', audio: 'Man: Who is in charge of the budget this year? Woman: A. About two thousand dollars. B. It hasn\'t been decided yet. C. In the finance office.', opts: ['Câu A', 'Câu B', 'Câu C'], a: 1, ex: 'Hỏi Who nhưng câu đáp đúng không cần là tên người: It hasn\'t been decided yet (chưa quyết định). Câu A là số tiền, câu C là nơi chốn.' },
            { kind: 'cat', p: 'Câu trả lời này đi với câu hỏi nào?', groups: [['Who', ['My assistant did.', 'The IT team.']], ['What time', ['At noon.', 'Half past six.']], ['Where', ['Next to the lobby.', 'On the top floor.']]], ex: 'Who: người, phòng ban. What time: giờ. Where: nơi chốn.' },
            { kind: 'tb', look: 'table', p: 'Nghe tin nhắn rồi điền bảng, mỗi ô một từ hoặc một giờ', audio: 'Hi, this is Laura from the design team. The client wants to change the color of the logo to green. Can you meet me at two o\'clock to talk about it?', title: 'Phone message', head: ['Question', 'Answer'], rows: [['Who called?', '{{1}}'], ['What color does the client want?', '{{2}}'], ['What time is the meeting?', '{{3}}']], blanks: [['Laura', ['laura'], []], ['green', [], []], ['2:00', ['two', "two o'clock", '2', '2 pm', '2 p.m.', '2:00 p.m.', '14:00', '2h', '2 giờ'], []]], ex: 'This is Laura; change the color to green; meet me at two o\'clock.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Who, What: câu hỏi và câu trả lời hay gặp', url: 'assets/toeic/tl-450-b6.pdf', note: 'Một trang tóm tắt, có 5 câu tự luyện và đáp án.' }],
      tasks: [{ id: 't1', name: 'Đặt câu hỏi Who, What', text: 'Viết 3 câu hỏi bắt đầu bằng Who và 3 câu hỏi bắt đầu bằng What time, What color hoặc What do you think. Viết luôn câu trả lời cho từng câu.', url: '' }],
      self: [['Tôi nghe được hai từ đầu của câu hỏi.', 'Làm lại phần Luyện tập, chỉ nghe một lần mỗi câu.'], ['Tôi loại được đáp án bắt đầu bằng Yes hoặc No khi câu hỏi là Who, What.', 'Xem lại đoạn Hai việc cần nhớ.']] }
  ];
})(window.App);
