/* TOEIC 650 (chặng 550 → 650): Buổi 1 là bài mẫu trọn vẹn đúng trình độ. Các buổi khác lấy tên từ A.SYLLABUS và hiện "Sắp mở".
   Video: scripts/be-giang/kich-ban/dien-dat-lai.txt (dựng xong tự ghi from, to theo mã đoạn). free: '1' = mở cho mọi người xem thử. */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  const HT = 'Woman: Marco, have you finished the sales figures for the Lisbon branch? Man: Almost. I\'m still waiting for the last two weeks of data. The branch manager is on vacation. Woman: The directors want to see everything by Thursday. Can someone else there help? Man: I\'ll call her deputy right after lunch.';
  A.COURSE_SESSIONS['toeic-650'] = [
    { id: 't65s1', no: 1, free: '1', title: 'Diễn đạt lại (paraphrase)', sub: 'Nối từ trong bài với từ trong đáp án', mins: 22,
      focus: [['Nghe, Đọc', 'Gọi bằng tên chung: laptops, equipment'], ['Nghe, Đọc', 'Từ cùng nghĩa: postpone, put off'], ['Mẹo', 'Nghi ngờ đáp án lặp lại y nguyên từ trong bài']],
      parts: [
        { key: 'video', name: 'Bài giảng', title: 'Bé Dâu giảng: cùng ý, khác chữ', mins: 7,
          tips: ['Bạn nghe lấy ý, đừng cố nhớ từng từ.', 'Chọn sai cũng nên xem hết phần giải thích, vì mỗi đáp án sai là một kiểu bẫy.'],
          pages: [
            { kind: 'tvideo', p: 'Diễn đạt lại trong phần Nghe và phần Đọc', src: 'assets/toeic/be-dien-dat-lai.mp4',
              segs: [
                { id: 'p1', name: 'Nói một ý bằng cách khác', note: 'Nghe xem Cam đang thiếu thứ gì, rồi nói lại ý đó bằng từ khác.', from: 0, to: 16.68,
                  ask: { kind: 'mc', p: 'What is the problem?', opts: ['A. A printer is broken.', 'B. Some supplies have run out.', 'C. Some paper was delivered.'], a: 1, ex: 'Out of printer paper = some supplies have run out.' }, goBy: ['p1a', 'p1b', 'p1c'] },
                { id: 'p1a', name: 'Printer không hỏng', note: 'Câu A lặp lại từ printer, nhưng không ai nói máy hỏng.', from: 16.68, to: 25.92, next: 'p2' },
                { id: 'p1b', name: 'Paper thành supplies', note: 'printer paper = supplies; out of = run out.', from: 25.92, to: 34.2, next: 'p2' },
                { id: 'p1c', name: 'Chưa ai giao giấy cả', note: 'Đào mới định đặt thêm giấy, giấy chưa được giao.', from: 34.2, to: 43.28, next: 'p2' },
                { id: 'p2', name: 'Ba cách đổi hay gặp', note: '1. Tên chung: laptops, equipment. 2. Từ cùng nghĩa: postpone, put off. 3. Đổi cách nói: free, at no cost.', from: 43.28, to: 60.16,
                  ask: { kind: 'lm', p: 'Chọn cách nói khác cho mỗi cụm. Có một mục thừa.', list: ['furniture', 'a discount', 'recruit employees', 'a refund'], items: [['10% off all items', 1], ['chairs and desks', 0], ['hire more staff', 2]], ex: '10% off là giảm giá (a discount). Chairs and desks gọi chung là furniture. Hire more staff là recruit employees. Refund là hoàn tiền, không dùng ở đây.' }, goOk: 'p2b', goNo: 'p2a' },
                { id: 'p2a', name: 'Ghép lại từng cụm', note: '10% off: a discount. Chairs and desks: furniture. Hire more staff: recruit employees.', from: 60.16, to: 71, next: 'p3' },
                { id: 'p2b', name: 'Ghép đúng cả ba', note: 'Ghi các cặp này vào sổ từ vì đề dùng lại nhiều.', from: 71, to: 77.88, next: 'p3' },
                { id: 'p3', name: 'Bẫy lặp lại từ', note: 'Từ giống hệt trong bài chưa chắc là đáp án. Nghe xem thứ Hai Cam làm gì.', from: 77.88, to: 90.04,
                  ask: { kind: 'mc', p: "Why can't Cam attend the session?", opts: ['A. He will visit a client.', 'B. He is training new staff.', 'C. His office is closed on Monday.'], a: 0, ex: "I'll be at a client's office = he will visit a client." }, goBy: ['p3a', 'p3b', 'p3c'] },
                { id: 'p3a', name: 'Visit a client là đáp án', note: "Be at a client's office = visit a client.", from: 90.04, to: 95.04, next: 'p4' },
                { id: 'p3b', name: 'Training chỉ là từ nhắc lại', note: 'Cam được mời đi tập huấn, không phải người dạy.', from: 95.04, to: 105.4, next: 'p4' },
                { id: 'p3c', name: 'Không ai nói đóng cửa', note: 'Office và Monday có trong bài, nhưng không ai nói văn phòng đóng cửa.', from: 105.4, to: 113.76, next: 'p4' },
                { id: 'p4', name: 'Phần Đọc cũng vậy', note: 'Refunds are issued within five business days.', from: 113.76, to: 123.68,
                  ask: { kind: 'tf', p: 'Hai câu này cùng ý?', ctx: 'Refunds are issued within five business days.', s: 'Customers get their money back within about a week.', a: true, ex: 'Refund = get their money back. Five business days là khoảng một tuần.' }, goBy: ['p4b', 'p4a'] },
                { id: 'p4a', name: 'Hai câu cùng một ý', note: 'Refund là hoàn tiền. Năm ngày làm việc cộng cuối tuần là khoảng một tuần.', from: 123.68, to: 130.64, next: 'p5' },
                { id: 'p4b', name: 'Bạn nhận ra cách nói khác', note: 'Refund = get their money back.', from: 130.64, to: 133.68, next: 'p5' },
                { id: 'p5', name: 'Cách làm khi đi thi', note: '1. Tóm ý câu vừa nghe. 2. Tìm câu cùng ý. 3. Từ giống hệt thì đọc kỹ lại.', from: 133.68, to: 0 }
              ],
              ex: 'Đáp án đúng thường đổi từ. Đáp án sai hay lặp lại từ.' }
          ] },
        { key: 'practice', name: 'Luyện tập', title: 'Luyện tập: Part 3 và Part 7', mins: 15,
          tips: ['Đọc câu hỏi trước, nghe hoặc đọc sau.'],
          pages: [
            { kind: 'match', p: 'Nối mỗi cụm với cách nói khác', pairs: [['put off a meeting', 'postpone a meeting'], ['complimentary breakfast', 'a free meal'], ['be short of staff', 'not have enough workers'], ['be located near', 'be close to']], ro: [1, 3, 0, 2], ex: 'Complimentary là miễn phí. Be short of là thiếu.' },
            { kind: 'passage', p: 'Nghe hội thoại rồi trả lời ba câu hỏi (Part 3)', title: 'Conversation', audio: HT, text: [''], qs: [
              { kind: 'mc', p: 'What is the man working on?', opts: ['A travel plan', 'Some sales data', 'A job advertisement', 'A training course'], a: 1, ex: 'Sales figures (số liệu bán hàng) được gọi lại là some sales data.' },
              { kind: 'mc', p: 'What is causing the delay?', opts: ['A computer has stopped working.', 'A flight was canceled.', 'Some information is missing.', 'The directors changed their minds.'], a: 2, ex: "I'm still waiting for the last two weeks of data = some information is missing." },
              { kind: 'mc', p: 'What does the man say he will do?', opts: ['Contact a colleague', 'Go on vacation', 'Have lunch with a client', 'Visit the Lisbon branch'], a: 0, ex: "I'll call her deputy = contact a colleague. Lunch, vacation và Lisbon chỉ là từ nhắc lại." }], ex: 'Cả ba đáp án đúng đều đổi từ so với lời thoại.' },
            { kind: 'passage', p: 'Đọc thông báo rồi trả lời (Part 7)', title: 'Riverside Fitness Center: Notice to members', text: ['The swimming pool will be closed from March 3 to March 9 so that the heating system can be replaced. All other facilities will remain open during regular hours.', 'Members with a pool-only plan may use the gym at no extra charge during this week. Swimming lessons scheduled for these dates will be moved to the following week. Instructors will contact their students directly.'], qs: [
              { kind: 'mc', p: 'Why will the pool be closed?', opts: ['A competition will be held.', 'Some equipment will be changed.', 'The center is moving.', 'There are not enough instructors.'], a: 1, ex: 'The heating system can be replaced = some equipment will be changed.' },
              { kind: 'mc', p: 'What are pool-only members offered?', opts: ['A partial refund', 'An extra swimming lesson', 'A longer membership', 'Free access to another area'], a: 3, ex: 'May use the gym at no extra charge = free access to another area.' },
              { kind: 'mc', p: 'What is indicated about the swimming lessons?', opts: ['They will be rescheduled.', 'They have been canceled.', 'They will cost more.', 'They will take place in the gym.'], a: 0, ex: 'Will be moved to the following week = will be rescheduled.' }], ex: 'Gạch chân ý trong bài rồi tìm đáp án nói lại ý đó.' },
            { kind: 'mc', p: 'Câu nào cùng ý với: Attendance at the workshop is mandatory.', opts: ['Everyone must go to the workshop.', 'The workshop is popular.', 'You may join the workshop if you like.', 'The workshop is full.'], a: 0, ex: 'Mandatory là bắt buộc.' },
            { kind: 'open', p: 'Viết lại bằng một từ khác: The meeting was postponed. = The meeting was ___.', a: 'delayed', acc: ['put off', 'rescheduled', 'deferred', 'moved'], ex: 'Postponed, delayed, put off, deferred đều là hoãn lại.' }
          ] }
      ],
      docs: [{ id: 'd1', name: '30 cặp diễn đạt lại hay gặp', url: 'assets/toeic/tl-650-b1.pdf', note: 'Bảng 30 cặp từ, có 5 câu tự luyện và đáp án.' }],
      tasks: [{ id: 't1', name: 'Viết lại 6 câu', text: 'Lấy 6 câu bất kỳ trong phần Luyện tập. Viết lại mỗi câu bằng từ khác mà giữ nguyên ý. Ghi bên cạnh bạn đã dùng cách nào: gọi tên chung, từ cùng nghĩa, hay đổi cách nói.', url: '' }],
      self: [['Tôi nhận ra được ba cách diễn đạt lại.', 'Xem lại đoạn Ba cách đổi hay gặp.'], ['Tôi không chọn vội đáp án có từ giống hệt trong bài.', 'Xem lại đoạn Bẫy lặp lại từ.']] }
  ];
})(window.App);
