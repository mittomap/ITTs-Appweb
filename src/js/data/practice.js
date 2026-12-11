/* Đề luyện VSTEP rút gọn theo từng kỹ năng (trung tâm tự soạn theo dạng đề, không phải đề chính thức) */
(function (A) {
  A.PRACTICE = [
    {
      id: 'reading-1', course: 'vstep-b1', skill: 'reading', title: 'Reading mini test 1', mins: 12, level: 'B1–B2',
      desc: '1 bài đọc, 6 câu hỏi: ý chính, chi tiết, từ vựng trong ngữ cảnh, suy luận.',
      passage: { title: 'The rise of urban gardens', text: [
        'In many Vietnamese cities, people are turning rooftops, balconies and small empty spaces into gardens. In Ho Chi Minh City alone, the number of rooftop gardens has grown quickly over the last ten years, as more families worry about the safety of vegetables sold in markets.',
        'Supporters say urban gardens bring several benefits. First, they provide fresh, clean food. Second, plants help to cool buildings during the hot season, which can reduce electricity bills. However, the main benefit, according to many gardeners, is social: neighbours who share a garden talk to each other more and feel less isolated.',
        'Not everyone is enthusiastic, though. Some building managers worry that heavy soil and water tanks may damage old roofs. Others point out that gardening takes time, and many young professionals simply do not have enough of it.',
        'Despite these concerns, local authorities in several cities have started to offer free training courses and seeds. Experts believe that, with proper planning, urban gardens could become a normal part of city life within the next decade.'
      ] },
      qs: [
        { p: 'What is the passage mainly about?', opts: ['How to build a rooftop garden', 'The growth, benefits and problems of urban gardens', 'Food safety in Vietnamese markets', 'Electricity prices in big cities'], a: 1, ex: 'Bài nói về sự phát triển (đoạn 1), lợi ích (đoạn 2), lo ngại (đoạn 3) và triển vọng (đoạn 4).' },
        { p: 'According to paragraph 1, why are more families starting gardens?', opts: ['They want to sell vegetables.', 'They are worried about market vegetables.', 'The government pays them.', 'Their roofs are empty.'], a: 1, ex: '“as more families worry about the safety of vegetables sold in markets”.' },
        { p: 'What do many gardeners consider the MAIN benefit?', opts: ['Cheaper electricity', 'Fresh food', 'Stronger relationships with neighbours', 'Cooler buildings'], a: 2, ex: '“the main benefit, according to many gardeners, is social”.' },
        { p: 'The word “isolated” in paragraph 2 is closest in meaning to…', opts: ['lonely', 'healthy', 'busy', 'excited'], a: 0, ex: 'Isolated = cô lập, cô đơn ≈ lonely.' },
        { p: 'Which problem is NOT mentioned in paragraph 3?', opts: ['Damage to old roofs', 'Lack of time', 'Insects and pests', 'Heavy soil and water'], a: 2, ex: 'Bài không nhắc tới sâu bệnh (insects and pests).' },
        { p: 'What can be inferred from the last paragraph?', opts: ['Urban gardens will soon disappear.', 'Authorities are supporting urban gardening.', 'Experts dislike urban gardens.', 'Training courses are expensive.'], a: 1, ex: 'Chính quyền cung cấp khóa học và hạt giống miễn phí → đang ủng hộ.' }
      ]
    },
    {
      id: 'listening-1', course: 'vstep-b1', skill: 'listening', title: 'Listening mini test 1', mins: 10, level: 'B1',
      desc: '5 câu dạng Part 1 và Part 2: thông báo ngắn và hội thoại. Bấm nghe từng đoạn.',
      qs: [
        { audio: 'Customers are reminded that the shop no longer accepts cheques. You can pay by cash or by card at any till.', p: 'Which payment method is NOT accepted?', opts: ['Cash', 'Card', 'Cheque', 'All are accepted'], a: 2, ex: '“no longer accepts cheques”.' },
        { audio: 'Please call the reception on extension two four seven if you need extra towels.', p: 'What number should guests call?', opts: ['247', '274', '427', '742'], a: 0, ex: 'Two – four – seven = 247.' },
        { audio: 'Welcome aboard. Today’s flight to Da Nang will take approximately one hour and twenty minutes. We expect to land at eleven forty.', p: 'How long is the flight?', opts: ['1 hour', '1 hour 20 minutes', '1 hour 40 minutes', '2 hours'], a: 1, ex: '“approximately one hour and twenty minutes”.' },
        { audio: 'Man: Have you decided where to go this summer? Woman: I wanted to go to Da Lat, but the hotels are fully booked, so I’ll visit my grandparents in Nha Trang instead.', p: 'Why isn’t the woman going to Da Lat?', opts: ['It is too expensive.', 'The hotels are full.', 'The weather is bad.', 'Her grandparents live there.'], a: 1, ex: '“the hotels are fully booked”.' },
        { audio: 'Man: How will you get to Nha Trang? Woman: By train. It’s cheaper than flying and I can enjoy the view along the coast.', p: 'How will the woman travel?', opts: ['By plane', 'By bus', 'By train', 'By car'], a: 2, ex: '“By train. It’s cheaper than flying.”' }
      ]
    },
    {
      id: 'writing-1', course: 'vstep-b1', skill: 'writing', title: 'Writing Task 1 – Email', mins: 20, level: 'B1–B2', min: 120,
      desc: 'Viết thư/email khoảng 120 từ. Có bộ đếm từ, đồng hồ và tiêu chí tự chấm.',
      prompt: 'You have just moved to a new city for work. Your friend, Nam, wrote to you: “How is your new life? What is your new job like, and what do you do in your free time?” Write an email to Nam. You should write at least 120 words.',
      checks: ['Trả lời đủ các ý của đề', 'Đúng định dạng thư (chào, mở, thân, kết)', 'Đa dạng cấu trúc câu', 'Dùng từ nối (however, because, so…)', 'Ít lỗi ngữ pháp, chính tả'],
      sample: 'Hi Nam,\n\nThanks for your email. Sorry I didn’t write sooner, but I’ve been really busy since I moved to Da Nang.\n\nMy new job is great. I work for a travel company, so I spend most of the day answering customers’ emails and planning tours. My colleagues are friendly and always ready to help me. However, I sometimes have to work late in the peak season.\n\nIn my free time, I usually go swimming at My Khe beach, which is only ten minutes from my flat. At the weekend, I often explore the city with my new friends and try local food like mi Quang.\n\nWhy don’t you come and visit me next month? I’d love to show you around.\n\nBest wishes,\nLan'
    },
    {
      id: 'writing-2', course: 'vstep-ld', skill: 'writing', title: 'Writing Task 2 – Essay', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Viết bài luận khoảng 250 từ, nêu quan điểm và lập luận có ví dụ.',
      prompt: 'Some people think that students should study online at home, while others believe that studying in a classroom is better. Discuss both views and give your own opinion. You should write at least 250 words.',
      checks: ['Mở bài nêu rõ quan điểm', 'Mỗi đoạn thân bài có 1 ý chính + ví dụ', 'Có kết luận', 'Từ nối mạch lạc', 'Từ vựng học thuật, ít lỗi'],
      sample: 'Mở bài: Diễn đạt lại đề + nêu quan điểm (ví dụ: học kết hợp là tốt nhất).\nThân bài 1: Lợi ích của học trực tuyến – linh hoạt thời gian, tiết kiệm chi phí đi lại, học lại bài giảng; ví dụ cụ thể.\nThân bài 2: Lợi ích của học trên lớp – tương tác trực tiếp, kỷ luật, kỹ năng xã hội; ví dụ cụ thể.\nKết luận: Tóm tắt hai phía và nhắc lại quan điểm của bạn.'
    },
    {
      id: 'speaking-1', course: 'vstep-ld', skill: 'speaking', title: 'Speaking – 3 phần', mins: 12, level: 'B1–C1',
      desc: 'Tương tác xã hội, thảo luận giải pháp, phát triển chủ đề. Có đồng hồ chuẩn bị và nói.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'Let’s talk about your free time. What do you usually do at the weekend?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Do you prefer spending your free time alone or with friends? Why?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your company wants to help staff stay healthy. Which is the best idea: a free gym membership, a healthy lunch menu, or a weekly sports day?', options: ['Free gym membership', 'Healthy lunch menu', 'Weekly sports day'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Learning a foreign language brings many benefits.', mind: ['Better jobs', 'Travel', 'Understanding cultures', 'Your own idea'], prep: 60, lim: 180 }
      ]
    }
  ];
})(window.App);
