/* TOEIC 750 (chặng 650 → 750): Buổi 1 là bài mẫu trọn vẹn đúng trình độ. Các buổi khác lấy tên từ A.SYLLABUS và hiện "Sắp mở".
   Video: scripts/be-giang/kich-ban/y-dinh.txt (dựng xong tự ghi from, to theo mã đoạn). free: '1' = mở cho mọi người xem thử. */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  const HT = "Man: Priya, the caterer just sent the final menu for the anniversary dinner. Do you want to go over it now? Woman: I'm on my way to the airport. Man: Oh, right, the Singapore trip. They need our approval by five, though. Woman: You've organized this event three years in a row. Man: OK, I'll confirm it myself, and I'll send you a copy. Woman: Perfect. And ask them about vegetarian options. We had complaints last year.";
  const TB = "Good morning, everyone. Before we open, a quick update on the new checkout system. We planned to switch over tomorrow. However, half of you haven't had a chance to practice on it yet. Also, tomorrow is a Saturday. So we'll keep using the current system through the weekend. On Monday, a trainer from the software company will be here all day. Please sign up for a thirty-minute session on the sheet by the break room. I know this has dragged on, but I'd rather be a few days late than have long lines at the register.";
  A.COURSE_SESSIONS['toeic-750'] = [
    { id: 't75s1', no: 1, free: '1', title: 'Ý định người nói', sub: 'Hiểu câu "Well, my client is already here"', mins: 25,
      focus: [['Nghe', 'Dựa vào câu đứng ngay trước'], ['Nghe', 'Từ chối, trấn an, không đồng ý một cách khéo'], ['Mẹo', 'Bỏ đáp án chỉ lặp lại từ trong bài']],
      parts: [
        { key: 'video', name: 'Bài giảng', title: 'Bé Đào giảng: nói một đằng, ý một nẻo', mins: 7,
          tips: ['Mỗi đề thường có khoảng 5 câu kiểu này ở phần Nghe, và 2 câu tương tự ở đoạn chat của Part 7.', 'Câu trong ngoặc kép in sẵn trên đề, bạn đọc trước khi nghe.'],
          pages: [
            { kind: 'tvideo', p: 'Câu hỏi về ý định người nói', src: 'assets/toeic/be-y-dinh.mp4',
              segs: [
                { id: 'i1', name: 'Ý định người nói', note: 'Dâu nhờ một việc. Cam không trả lời có hay không, mà nói về khách của mình.', from: 0, to: 16.04,
                  ask: { kind: 'mc', p: 'What does Cam mean when he says, "Well, my client is already here"?', opts: ['He is not able to help.', 'The client should wait at the front desk.', 'He wants to introduce his client.'], a: 0, ex: 'Dâu nhờ trực quầy. Cam nói khách tới rồi, tức là đang bận nên không giúp được.' }, goBy: ['i1a', 'i1b', 'i1c'] },
                { id: 'i1a', name: 'Cam đang bận', note: 'Khách tới rồi nên Cam phải tiếp khách. Đây là lời từ chối khéo.', from: 16.04, to: 24.56, next: 'i2' },
                { id: 'i1b', name: 'Đặt câu nói vào tình huống', note: 'Câu B có khách và quầy nhưng không trả lời lời nhờ của Dâu.', from: 24.56, to: 35.52, next: 'i2' },
                { id: 'i1c', name: 'Không ai nhắc giới thiệu khách', note: 'Không ai nhắc tới chuyện giới thiệu khách. Dâu đang nhờ giúp, Cam đang bận.', from: 35.52, to: 45.92, next: 'i2' },
                { id: 'i2', name: 'Nghe câu đứng ngay trước', note: 'Nghe câu đứng ngay trước: Đào đang lo điều gì?', from: 45.92, to: 63.28,
                  ask: { kind: 'mc', p: 'What does Dâu imply when she says, "The technician just walked in"?', opts: ['The technician needs more time.', 'The projector should be ready in time.', 'The meeting room has been changed.'], a: 1, ex: 'Đào lo máy chiếu không kịp. Dâu nói người sửa đã tới để trấn an.' }, whyBy: ['Người sửa vừa tới, Dâu không nói cần thêm giờ. Dâu nhắc chuyện đó để Đào yên tâm.', 'Người sửa đã tới nên máy chiếu chắc sẽ kịp chạy.', 'Walked in là bước vào phòng, không ai nói đổi phòng. Dâu báo người sửa đã tới để Đào yên tâm.'], goOk: 'i2a', goNo: 'i2b' },
                { id: 'i2a', name: 'Dâu đang trấn an', note: 'The technician just walked in: người sửa đã tới, sẽ kịp giờ họp.', from: 63.28, to: 69.92, next: 'i3' },
                { id: 'i2b', name: 'Câu trước là một lời lo lắng', note: 'Đào lo máy chiếu không kịp giờ họp. Dâu đáp rằng người sửa vừa tới, tức là đừng lo.', from: 69.92, to: 81.84, next: 'i3' },
                { id: 'i3', name: 'Không đồng ý, nhưng nói vòng', note: 'Dâu không nói thẳng là không đồng ý. Để ý even và yet.', from: 81.84, to: 92.8,
                  ask: { kind: 'fill', p: 'Bấm từ để nói lại ý của Dâu', s: 'Dâu thinks this Friday is too {{1}} because some materials are not {{2}}.', blanks: [['soon', [], ['late']], ['ready', [], ['expensive']]], ex: "Aren't even printed yet: còn chưa in xong, nên thứ Sáu này là quá sớm." }, goOk: 'i3b', goNo: 'i3a' },
                { id: 'i3a', name: 'Dâu thấy còn quá sớm', note: 'Even và yet cho thấy mọi thứ chưa sẵn sàng.', from: 92.8, to: 103.92, next: 'i4' },
                { id: 'i3b', name: 'Đúng ý của Dâu', note: 'It is too soon, because the posters are not ready.', from: 103.92, to: 111.08, next: 'i4' },
                { id: 'i4', name: 'Cùng một câu, hai ý', note: 'Cùng một câu, nghĩa đổi theo câu đứng trước nó.', from: 111.08, to: 134.24,
                  ask: { kind: 'tf', p: 'Dâu nói "My afternoon is wide open". Câu dưới có đúng ý của Dâu không?', s: 'Dâu is offering to help.', a: true, ex: 'Cam đang nhờ người dẫn khách. Dâu nói chiều nay rảnh, tức là nhận lời giúp.' }, goBy: ['i4b', 'i4a'] },
                { id: 'i4a', name: 'Dâu nhận lời giúp', note: 'I need someone là một lời nhờ. Dâu nói rảnh, nghĩa là để mình làm cho.', from: 134.24, to: 142.68, next: 'i5' },
                { id: 'i4b', name: 'Bạn đã nghe câu trước', note: 'I need someone..., nên wide open nghĩa là I can do it.', from: 142.68, to: 148.2, next: 'i5' },
                { id: 'i5', name: 'Ba bước làm bài', note: '1. Đọc trước câu trong ngoặc kép. 2. Bắt câu đứng ngay trước nó. 3. Bỏ đáp án chỉ lặp từ.', from: 148.2, to: 0 }
              ],
              ex: 'Ý định của người nói nằm ở quan hệ giữa câu đó và câu ngay trước nó.' }
          ] },
        { key: 'practice', name: 'Luyện tập', title: 'Luyện tập: Part 3, Part 4 và đoạn chat nhóm', mins: 18,
          tips: ['Lần đầu bạn nên nghe một lượt như thi thật, làm xong mới nghe lại.'],
          pages: [
            { kind: 'passage', p: 'Nghe hội thoại rồi trả lời ba câu hỏi (Part 3)', title: 'Conversation', audio: HT, text: [''], qs: [
              { kind: 'mc', p: 'What are the speakers mainly discussing?', opts: ['A business trip', 'A restaurant review', 'A company event', 'A customer complaint'], a: 2, ex: 'The anniversary dinner, the caterer, the final menu: bữa tiệc kỷ niệm của công ty.' },
              { kind: 'mc', p: 'What does the woman imply when she says, "You\'ve organized this event three years in a row"?', opts: ['The man should take a break.', 'The man can make the decision without her.', 'The event should be changed.', 'She would like to help next year.'], a: 1, ex: 'Người đàn ông nói cần duyệt trước 5 giờ. Cô ấy nhắc rằng anh đã làm ba năm liền, tức là anh tự quyết được. Anh đáp: I\'ll confirm it myself.' },
              { kind: 'mc', p: 'What does the woman ask the man to do?', opts: ['Reserve a flight', 'Send an invoice', 'Choose a different venue', 'Check on some food choices'], a: 3, ex: 'Ask them about vegetarian options = check on some food choices.' }], ex: 'Câu hỏi ý định: đọc câu trong ngoặc kép trước khi nghe.' },
            { kind: 'passage', p: 'Nghe bài nói rồi trả lời ba câu hỏi (Part 4)', title: 'Talk', audio: TB, text: [''], qs: [
              { kind: 'mc', p: 'Where do the listeners most likely work?', opts: ['At a store', 'At a software company', 'At a bank', 'At a training center'], a: 0, ex: 'Checkout system, before we open, long lines at the register: cửa hàng.' },
              { kind: 'mc', p: 'Why does the speaker say, "tomorrow is a Saturday"?', opts: ['To announce a day off', 'To correct a schedule', 'To suggest that the store will be busy', 'To thank staff for working overtime'], a: 2, ex: 'Thứ Bảy đông khách nên đổi hệ thống lúc này là rủi ro. Cuối bài có nhắc long lines at the register.' },
              { kind: 'mc', p: 'What are the listeners asked to do?', opts: ['Arrive early on Monday', 'Register for a session', 'Call the software company', 'Clean the break room'], a: 1, ex: 'Sign up for a thirty-minute session = register for a session.' }], ex: 'Lý do thường nằm ngay sau hoặc cuối đoạn.' },
            { kind: 'passage', p: 'Nghe thông báo ngắn rồi trả lời (Part 4)', title: 'Announcement', audio: "Man: One more thing before you go back to your desks. The new copier arrives on Monday. I know some of you liked the old one. Well, it broke down four times last month. The new machine is faster, and it can also scan documents straight to your e-mail. Mina from the technical team will show you how to use it at ten that morning. If you can't be there, just stop by her desk later in the week.", text: [''], qs: [
              { kind: 'mc', p: 'Why does the speaker say, "it broke down four times last month"?', opts: ['To apologize for a delay', 'To ask for a repair', 'To explain why a machine is being replaced', 'To praise a technician'], a: 2, ex: 'Câu trước nói vài người thích máy cũ. Người nói nhắc máy hỏng bốn lần để giải thích vì sao phải thay.' },
              { kind: 'mc', p: 'What will happen on Monday at ten?', opts: ['A demonstration will be given.', 'Some e-mail accounts will be changed.', 'Some desks will be moved.', 'An old machine will be repaired.'], a: 0, ex: 'Mina will show you how to use it at ten = a demonstration will be given.' }], ex: 'Hỏi vì sao người nói nhắc một điều: xem câu ngay trước đó.' },
            { kind: 'passage', p: 'Đọc đoạn chat nhóm rồi trả lời (Part 7)', title: 'Online chat discussion', text: ['Elena Ruiz (9:14 A.M.): Hi, both. The printer says our brochures won\'t be ready until Thursday afternoon.', 'Tom Baker (9:15 A.M.): But the trade fair opens Thursday morning.', 'Elena Ruiz (9:17 A.M.): I know. I asked if they could do a smaller batch first, maybe 200 copies.', 'Tom Baker (9:18 A.M.): That would get us through day one. What did they say?', 'Elena Ruiz (9:21 A.M.): They can do it for a rush fee of $60.', 'Naoko Mori (9:22 A.M.): I wouldn\'t think twice. I\'ll approve the invoice as soon as it arrives.'], qs: [
              { kind: 'mc', p: 'What is the problem?', opts: ['A trade fair has been postponed.', 'Some materials will arrive late.', 'A brochure contains an error.', 'An invoice was not paid.'], a: 1, ex: 'Brochures đến chiều thứ Năm mới xong, trong khi hội chợ mở cửa sáng thứ Năm.' },
              { kind: 'mc', p: 'At 9:22 A.M., what does Ms. Mori most likely mean when she writes, "I wouldn\'t think twice"?', opts: ['She has already paid.', 'She needs more time to decide.', 'She thinks the fee is too high.', 'She agrees to the extra cost.'], a: 3, ex: 'Not think twice là làm ngay, không cần cân nhắc. Ngay sau đó cô nói sẽ duyệt hóa đơn.' }], ex: 'Câu hỏi At 9:22 A.M. luôn cần đọc tin ngay trước đó.' },
            { kind: 'mc', p: 'A: "Should we order more chairs for the workshop?" B: "Only twelve people have signed up." B muốn nói gì?', opts: ['Nên hủy buổi học.', 'Không cần đặt thêm ghế.', 'Nên mời thêm người.', 'Ghế chưa được giao.'], a: 1, ex: 'Mới có 12 người đăng ký, tức là ghế hiện có đã đủ.' },
            { kind: 'mc', p: 'A: "I might leave the report until tomorrow." B: "The client called twice this morning." B muốn nói gì?', opts: ['Báo cáo nên làm ngay.', 'Khách hàng rất hài lòng.', 'B sẽ gọi lại cho khách.', 'Báo cáo đã gửi rồi.'], a: 0, ex: 'Khách gọi hai lần trong một buổi sáng, tức là đang sốt ruột. B nhắc A nên làm ngay.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Câu nói vòng hay gặp và ý thật', url: 'assets/toeic/tl-750-b1.pdf', note: 'Bảng 12 câu nói vòng, có 5 câu tự luyện và đáp án.' }],
      tasks: [{ id: 't1', name: 'Viết ba đoạn hội thoại', text: 'Viết 3 đoạn hội thoại ngắn (2 đến 4 câu) ở công ty. Mỗi đoạn có một câu nói vòng: một câu từ chối, một câu trấn an, một câu không đồng ý. Ghi ý thật của câu đó bằng tiếng Việt.', url: '' }],
      self: [['Tôi tìm được câu đứng ngay trước câu trong ngoặc kép.', 'Xem lại đoạn Nghe câu đứng ngay trước.'], ['Tôi giải thích được vì sao cùng một câu có thể mang hai ý.', 'Xem lại đoạn Cùng một câu, hai ý.']] }
  ];
})(window.App);
