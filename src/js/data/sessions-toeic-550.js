/* TOEIC 550 (chặng 450 → 550): Buổi 1 là bài mẫu trọn vẹn đúng trình độ (video, luyện tập, tài liệu, bài giao). Các buổi khác lấy tên từ A.SYLLABUS và hiện "Sắp mở".
   Video: scripts/be-giang/kich-ban/hoa-hop.txt (dựng xong tự ghi from, to theo mã đoạn). free: '1' = mở cho mọi người xem thử. */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  A.COURSE_SESSIONS['toeic-550'] = [
    { id: 't55s1', no: 1, free: '1', title: 'Part 5: hòa hợp chủ ngữ và động từ', sub: 'Tìm chủ ngữ thật trong câu dài', mins: 20,
      focus: [['Ngữ pháp', 'Bỏ qua cụm of, who, which chen giữa'], ['Ngữ pháp', 'each, every và either ... or'], ['Mẹo', 'Làm một câu trong khoảng 25 giây']],
      parts: [
        { key: 'video', name: 'Bài giảng', title: 'Bé Cam giảng: chủ ngữ nào, động từ đó', mins: 6,
          tips: ['Bạn tìm chủ ngữ trước, rồi mới nhìn đáp án.', 'Trả lời xong, Bé Cam giải thích đúng đáp án bạn chọn.'],
          pages: [
            { kind: 'tvideo', p: 'Hòa hợp chủ ngữ và động từ', src: 'assets/toeic/be-hoa-hop.mp4',
              segs: [
                { id: 'h1', name: 'Tìm chủ ngữ thật', note: 'The list of new products is on the desk. Chủ ngữ là the list, không phải products. Riêng most of, some of, a number of thì nhìn danh từ đứng sau.', from: 0, to: 34.4,
                  ask: { kind: 'mc', p: 'The results of the customer survey ___ surprising.', opts: ['was', 'were', 'is', 'has been'], a: 1, ex: 'Chủ ngữ là the results, số nhiều, nên dùng were.' }, whyBy: ['Was đi với số ít. Chủ ngữ ở đây là the results, không phải survey.', 'The results là số nhiều nên dùng were.', 'Is đi với số ít. Chủ ngữ ở đây là the results, không phải survey.', 'Has been đi với số ít. Chủ ngữ the results là số nhiều.'], goOk: 'h1b', goNo: 'h1a' },
                { id: 'h1a', name: 'Results mới là chủ ngữ', note: 'The results (of the customer survey) were surprising.', from: 34.4, to: 43.8, next: 'h2' },
                { id: 'h1b', name: 'Bạn tìm đúng chủ ngữ', note: 'The results là số nhiều nên dùng were.', from: 43.8, to: 48.48, next: 'h2' },
                { id: 'h2', name: 'Each, every là số ít', note: 'Each of the employees has a locker. Every order is checked twice.', from: 48.48, to: 65.36,
                  ask: { kind: 'hot', p: 'Chạm vào từ dùng sai.', s: 'Every one of the new printers [[need]] a software update.', ex: 'Có every one nên chia số ít: needs. Printers chỉ nằm trong cụm of the new printers.' }, goOk: 'h2b', goNo: 'h2a' },
                { id: 'h2a', name: 'Every one đi với needs', note: 'Every one of the new printers needs a software update.', from: 65.36, to: 74.12, next: 'h3' },
                { id: 'h2b', name: 'Đúng, phải là needs', note: 'Có every one thì chia số ít, dù phía sau là printers.', from: 74.12, to: 78.64, next: 'h3' },
                { id: 'h3', name: 'Either ... or, neither ... nor', note: 'Động từ chia theo chủ ngữ đứng gần nó nhất.', from: 78.64, to: 95.84,
                  ask: { kind: 'dd', p: 'Chọn động từ cho mỗi ô', s: 'Neither the director nor the assistants {{1}} available today. Either the supervisors or Mr. Diaz {{2}} going to lead the tour.', blanks: [['are', ['is', 'has']], ['is', ['are', 'have']]], ex: 'Gần nhất là the assistants: are. Gần nhất là Mr. Diaz: is.' }, goOk: 'h3b', goNo: 'h3a' },
                { id: 'h3a', name: 'Lấy chủ ngữ gần nhất', note: 'nor the assistants are; or Mr. Diaz is.', from: 95.84, to: 105.28, next: 'h4' },
                { id: 'h3b', name: 'Đúng cả hai câu', note: 'Nhìn người đứng gần động từ nhất.', from: 105.28, to: 111.16, next: 'h4' },
                { id: 'h4', name: 'Bỏ qua phần chen giữa', note: 'The clerk who checks the orders is on vacation. Che phần who checks the orders đi.', from: 111.16, to: 125.36,
                  ask: { kind: 'fill', p: 'Gõ dạng đúng của động từ trong ngoặc (hiện tại đơn)', s: 'The engineer who repairs the machines {{1}} (need) a new helmet.', blanks: [['needs', []]], ex: 'Chủ ngữ là the engineer, số ít: needs.' }, goOk: 'h4b', goNo: 'h4a' },
                { id: 'h4a', name: 'Che phần chen giữa đi', note: 'The engineer (who repairs the machines) needs a new helmet.', from: 125.36, to: 133.56, next: 'h5' },
                { id: 'h4b', name: 'Engineer đi với needs', note: 'The engineer needs a new helmet.', from: 133.56, to: 139.44, next: 'h5' },
                { id: 'h5', name: 'Ba bước chọn động từ', note: '1. Che cụm of, who, which (trừ most of, some of, a number of). 2. Có each, every thì số ít. 3. Có or, nor thì lấy chủ ngữ gần nhất.', from: 139.44, to: 0 }
              ],
              ex: 'Chủ ngữ thật thường đứng đầu câu, trước of, who, which.' }
          ] },
        { key: 'practice', name: 'Luyện tập', title: 'Luyện tập: Part 5 và Part 6', mins: 14,
          tips: ['Bạn bấm giờ thử: 8 câu Part 5 trong khoảng 4 phút.'],
          pages: [
            { kind: 'mc', p: 'The cost of the repairs ___ higher than we expected.', opts: ['were', 'was', 'have', 'has'], a: 1, ex: 'Chủ ngữ là the cost, số ít: was higher. Has không đứng ngay trước higher được. Repairs chỉ nằm trong cụm of the repairs.' },
            { kind: 'mc', p: 'Each of the meeting rooms ___ a screen and a whiteboard.', opts: ['have', 'is having', 'has', 'are having'], a: 2, ex: 'Each of + danh từ số nhiều vẫn chia động từ số ít: has. Have nghĩa là có thì không dùng ở dạng is having.' },
            { kind: 'mc', p: 'The documents that Ms. Ito requested ___ in the top drawer.', opts: ['is', 'has', 'have', 'are'], a: 3, ex: 'Che that Ms. Ito requested đi: The documents are in the top drawer. Chỉ vị trí thì dùng be, không dùng have.' },
            { kind: 'mc', p: 'Neither the hotel nor the restaurants ___ open during the holiday.', opts: ['are', 'is', 'has', 'have'], a: 0, ex: 'Neither ... nor chia theo chủ ngữ gần nhất: the restaurants are.' },
            { kind: 'mc', p: 'The number of visitors ___ risen by ten percent this year.', opts: ['have', 'is', 'has', 'are'], a: 2, ex: 'The number of + danh từ số nhiều: số lượng, chia số ít, has risen. A number of (nhiều) thì chia số nhiều.' },
            { kind: 'mc', p: 'Most of the information in the brochures ___ out of date.', opts: ['are', 'has', 'is', 'have'], a: 2, ex: 'Most of + danh từ không đếm được (information) thì chia số ít: is. Brochures chỉ nằm trong cụm in the brochures.' },
            { kind: 'mc', p: 'The boxes of printer paper ___ delivered to the wrong floor yesterday.', opts: ['was', 'were', 'has been', 'have been'], a: 1, ex: 'Chủ ngữ là the boxes, số nhiều. Có yesterday nên dùng quá khứ đơn: were delivered, không dùng have been.' },
            { kind: 'mc', p: 'Everyone in the sales and marketing departments ___ invited to the dinner.', opts: ['are', 'have', 'is', 'has'], a: 2, ex: 'Everyone luôn chia số ít, và được mời là bị động: is invited. Departments chỉ nằm trong cụm in the ... departments.' },
            { kind: 'cat', p: 'Chủ ngữ này đi với is hay are?', groups: [['is', ['every employee', 'the list of names', 'each of the boxes']], ['are', ['the workers in the hall', 'a number of clients', 'Ms. Lee and Mr. Kim']]], ex: 'Every, each là số ít; the list of names có chủ ngữ là the list. A number of nghĩa là nhiều nên chia số nhiều.' },
            { kind: 'passage', p: 'Đọc email rồi chọn từ cho mỗi chỗ trống (Part 6)', title: 'To: All staff · Subject: New parking cards', text: ['Dear colleagues,', 'The new parking cards (1) ___ ready. Every employee who drives to work (2) ___ to pick one up at the front desk by Friday.', 'The old cards will stop working next Monday. (3) ___', 'Please keep your new card in a safe place. Neither the front desk nor the security guards (4) ___ able to make a copy.', 'Thank you,\nBuilding Services'], qs: [
              { kind: 'mc', p: '(1)', opts: ['is', 'are', 'was', 'has'], a: 1, ex: 'The new parking cards là số nhiều: are ready.' },
              { kind: 'mc', p: '(2)', opts: ['needs', 'need', 'needing', 'are needed'], a: 0, ex: 'Every employee là số ít: needs. Who drives to work chỉ là phần chen giữa.' },
              { kind: 'mc', p: '(3) Chọn câu hợp nhất.', opts: ['The front desk is on the ground floor of the hotel.', 'Driving to work takes longer in the rain.', 'Please return yours when you receive the new one.', 'We are looking for a new driver.'], a: 2, ex: 'Câu trước nói thẻ cũ sắp hết dùng được. Yours là thẻ cũ của bạn, the new one là thẻ mới.' },
              { kind: 'mc', p: '(4)', opts: ['is', 'are', 'has', 'have'], a: 1, ex: 'Neither ... nor chia theo chủ ngữ gần nhất: the security guards are able to.' }], ex: 'Part 6: đọc cả câu trước và câu sau chỗ trống.' }
          ] }
      ],
      docs: [{ id: 'd1', name: 'Hòa hợp chủ ngữ và động từ', url: 'assets/toeic/tl-550-b1.pdf', note: 'Một trang tóm tắt, có 5 câu tự luyện và đáp án.' }],
      tasks: [{ id: 't1', name: 'Tìm chủ ngữ thật', text: 'Chọn một email hoặc bài báo tiếng Anh ngắn. Chép ra 5 câu có chủ ngữ dài, gạch chân chủ ngữ thật và khoanh động từ của nó.', url: '' }],
      self: [['Tôi tìm được chủ ngữ thật khi có of, who, which chen giữa.', 'Xem lại đoạn Tìm chủ ngữ thật và Bỏ qua phần chen giữa.'], ['Tôi biết each, every đi với động từ số ít.', 'Xem lại đoạn Each, every là số ít.']] }
  ];
})(window.App);
