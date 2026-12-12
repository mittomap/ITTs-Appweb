/* Nội dung bổ sung: thêm đề luyện, từ vựng theo chủ đề, bài chép chính tả.
   Trung tâm tự soạn theo dạng đề VSTEP, không phải đề thi chính thức. */
(function (A) {
  /* ---------- Thêm đề luyện ---------- */
  A.PRACTICE.push(
    {
      id: 'reading-2', course: 'vstep-b1', skill: 'reading', title: 'Reading mini test 2', mins: 12, level: 'B1',
      desc: '1 bài đọc về làm việc từ xa, 6 câu hỏi: chi tiết, từ vựng, quan điểm tác giả.',
      passage: { title: 'Working from home: a new normal?', text: [
        'A few years ago, working from home was rare in Vietnam. Today, many companies, especially in technology and marketing, allow staff to work remotely for two or three days a week.',
        'For employees, the biggest advantage is saving time. Thanh, a designer in Hanoi, used to spend nearly two hours a day in traffic. “Now I use that time to exercise and cook proper meals,” she says.',
        'However, remote work is not perfect. Some people find it hard to separate work and home life, and they end up answering emails late at night. Others miss chatting with colleagues and feel less motivated.',
        'Most managers now prefer a mixed model. Staff come to the office for meetings and teamwork, and stay at home for tasks that need concentration. In the writer’s view, this balance is likely to last.'
      ] },
      qs: [
        { p: 'Which industries are mentioned as allowing remote work?', opts: ['Technology and marketing', 'Banking and tourism', 'Education and health', 'Food and retail'], a: 0, ex: '“especially in technology and marketing”.' },
        { p: 'What does Thanh do with the time she saves?', opts: ['She works longer hours.', 'She exercises and cooks.', 'She sleeps more.', 'She studies English.'], a: 1, ex: '“I use that time to exercise and cook proper meals”.' },
        { p: 'The word “separate” in paragraph 3 is closest in meaning to…', opts: ['mix', 'enjoy', 'keep apart', 'repeat'], a: 2, ex: 'Separate = tách riêng ≈ keep apart.' },
        { p: 'Which is a problem of remote work mentioned in the text?', opts: ['Higher costs', 'Slow internet', 'Losing the job', 'Feeling less motivated'], a: 3, ex: '“feel less motivated”.' },
        { p: 'What do most managers prefer?', opts: ['A mix of office and home', 'Full-time office work', 'Full-time remote work', 'Working at night'], a: 0, ex: '“Most managers now prefer a mixed model”.' },
        { p: 'What is the writer’s opinion about the mixed model?', opts: ['It will soon end.', 'It will probably continue.', 'It is too expensive.', 'It only suits designers.'], a: 1, ex: '“this balance is likely to last”.' }
      ]
    },
    {
      id: 'reading-3', course: 'vstep-b2', skill: 'reading', title: 'Reading mini test 3', mins: 14, level: 'B2',
      desc: '1 bài đọc về rác thải nhựa, 6 câu hỏi: ý chính, suy luận, mục đích đoạn văn.',
      passage: { title: 'Saying no to single-use plastic', text: [
        'Every day, Vietnamese households throw away thousands of tonnes of plastic bags, cups and straws. Because most of this waste is used only once, environmental groups call it “single-use plastic”.',
        'In recent years, a growing number of coffee shops have replaced plastic straws with ones made from rice, grass or bamboo. Several supermarkets now wrap vegetables in banana leaves instead of plastic film.',
        'These changes are encouraging, but critics argue that they are too small. They believe that real progress requires stricter laws, such as charging customers for every plastic bag, as many European countries already do.',
        'Individuals can still make a difference. Carrying a reusable bottle or shopping bag may seem minor, but when millions of people do it, the effect on the environment can be significant.'
      ] },
      qs: [
        { p: 'Why is it called “single-use plastic”?', opts: ['It is made in one factory.', 'It costs very little.', 'It is used only once.', 'It is only one colour.'], a: 2, ex: '“most of this waste is used only once”.' },
        { p: 'What have some supermarkets started to use?', opts: ['Paper boxes', 'Glass jars', 'Metal cans', 'Banana leaves'], a: 3, ex: '“wrap vegetables in banana leaves”.' },
        { p: 'What do critics want?', opts: ['Stricter laws', 'More coffee shops', 'Cheaper plastic', 'More supermarkets'], a: 0, ex: '“real progress requires stricter laws”.' },
        { p: 'The word “significant” in the last paragraph is closest in meaning to…', opts: ['strange', 'important', 'harmful', 'expensive'], a: 1, ex: 'Significant = đáng kể ≈ important.' },
        { p: 'What is the purpose of the last paragraph?', opts: ['To criticise shoppers', 'To describe European laws', 'To show individuals can help', 'To sell reusable bottles'], a: 2, ex: '“Individuals can still make a difference”.' },
        { p: 'What can be inferred about European countries?', opts: ['They ban all plastic.', 'They use banana leaves.', 'They produce no waste.', 'Customers there pay for plastic bags.'], a: 3, ex: '“charging customers for every plastic bag, as many European countries already do”.' }
      ]
    },
    {
      id: 'listening-2', course: 'vstep-b1', skill: 'listening', title: 'Listening mini test 2', mins: 10, level: 'B1',
      desc: '5 câu: thông báo ở trường, sân bay và hội thoại đặt lịch.',
      qs: [
        { audio: 'Attention students. The library will close early today, at four thirty, because of staff training. It will open as usual tomorrow at seven.', p: 'What time will the library close today?', opts: ['4:00', '4:30', '7:00', '7:30'], a: 1, ex: '“close early today, at four thirty”.' },
        { audio: 'Passengers on flight VN two one five to Ho Chi Minh City, please go to gate twelve. Boarding will begin in ten minutes.', p: 'Which gate should passengers go to?', opts: ['Gate 12', 'Gate 2', 'Gate 10', 'Gate 15'], a: 0, ex: '“please go to gate twelve”.' },
        { audio: 'Woman: I’d like to book a table for Saturday evening. Man: For how many people? Woman: Six, but two of them are children.', p: 'How many people is the table for?', opts: ['2', '4', '6', '8'], a: 2, ex: '“Six, but two of them are children”.' },
        { audio: 'Man: Is the English club still on Thursday? Woman: No, it moved to Wednesday because the room is busy on Thursdays.', p: 'Why did the English club change its day?', opts: ['The teacher is busy.', 'The room is not free.', 'Students asked for it.', 'It is a holiday.'], a: 1, ex: '“the room is busy on Thursdays”.' },
        { audio: 'Man: Shall we take a taxi to the museum? Woman: It’s only ten minutes on foot, and the weather is lovely. Let’s walk.', p: 'How will they get to the museum?', opts: ['By taxi', 'By bus', 'On foot', 'By bike'], a: 2, ex: '“Let’s walk”.' }
      ]
    },
    {
      id: 'listening-3', course: 'vstep-b2', skill: 'listening', title: 'Listening mini test 3', mins: 12, level: 'B2',
      desc: '5 câu dạng Part 3: bài nói ngắn về sức khỏe và thói quen ngủ.',
      qs: [
        { audio: 'Today I want to talk about sleep. Research shows that adults need between seven and nine hours of sleep a night, yet one in three people regularly get less than six.', p: 'How many hours of sleep do adults need?', opts: ['5 to 6', '6 to 7', '7 to 9', '9 to 10'], a: 2, ex: '“between seven and nine hours”.' },
        { audio: 'One of the main reasons is screen time. The blue light from phones tells the brain that it is still daytime, so we find it harder to fall asleep.', p: 'Why does screen time affect sleep?', opts: ['Phones are noisy.', 'People read too much.', 'Phones are expensive.', 'Blue light confuses the brain.'], a: 3, ex: '“blue light ... tells the brain that it is still daytime”.' },
        { audio: 'Lack of sleep does not only make us tired. It also weakens our memory and makes us more likely to catch colds.', p: 'Which effect of poor sleep is mentioned?', opts: ['Weaker memory', 'Weight gain', 'Bad eyesight', 'Back pain'], a: 0, ex: '“weakens our memory”.' },
        { audio: 'So what can we do? My first tip is simple: keep the same bedtime every day, even at weekends.', p: 'What is the speaker’s first tip?', opts: ['Sleep longer at weekends', 'Keep the same bedtime', 'Drink warm milk', 'Exercise at night'], a: 1, ex: '“keep the same bedtime every day”.' },
        { audio: 'And finally, try to leave your phone outside the bedroom. Many of my students say this small change made the biggest difference.', p: 'According to the speaker, what made the biggest difference for students?', opts: ['Buying a new bed', 'Drinking less coffee', 'Leaving the phone outside', 'Going to bed early'], a: 2, ex: '“leave your phone outside the bedroom ... made the biggest difference”.' }
      ]
    },
    {
      id: 'writing-3', course: 'vstep-b1', skill: 'writing', title: 'Writing Task 1 – Email phàn nàn', mins: 20, level: 'B1–B2', min: 120,
      desc: 'Viết email phàn nàn lịch sự khoảng 120 từ, nêu vấn đề và đề xuất cách giải quyết.',
      prompt: 'You bought a pair of headphones online, but they stopped working after one week. Write an email to the shop. In your email, explain what you bought, describe the problem and say what you want the shop to do. You should write at least 120 words.',
      checks: ['Nêu rõ sản phẩm và thời gian mua', 'Mô tả vấn đề cụ thể', 'Nêu yêu cầu (đổi, trả, hoàn tiền)', 'Giọng văn lịch sự, trang trọng', 'Có lời chào và kết thư phù hợp'],
      sample: 'Dear Sir or Madam,\n\nI am writing to complain about a pair of wireless headphones that I bought from your website on 2nd March (order number 4581).\n\nAt first, the headphones worked well. However, after only one week, the left side stopped producing any sound, even when fully charged. I have tried connecting them to two different phones, but the problem is still there. I have also reset them as the user guide explains, but nothing has changed.\n\nAs the headphones are still under warranty, I would like you to replace them with a new pair. If this is not possible, I would prefer a full refund.\n\nI have attached a copy of my receipt. I look forward to hearing from you soon.\n\nYours faithfully,\nMinh Tran'
    },
    {
      id: 'writing-4', course: 'vstep-ld', skill: 'writing', title: 'Writing Task 2 – Essay công nghệ', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Bài luận quan điểm khoảng 250 từ về điện thoại thông minh và trẻ em.',
      prompt: 'Many children now have their own smartphones at a young age. Do the advantages of this outweigh the disadvantages? Give reasons and examples. You should write at least 250 words.',
      checks: ['Trả lời thẳng câu hỏi ở mở bài', 'Cân nhắc cả lợi và hại', 'Ví dụ cụ thể', 'Kết luận nhất quán với mở bài', 'Từ nối và từ vựng chủ đề công nghệ'],
      sample: 'Mở bài: Ngày càng nhiều trẻ có điện thoại riêng; quan điểm: tác hại lớn hơn lợi ích nếu không có giới hạn.\nThân bài 1 (lợi ích): liên lạc với bố mẹ, an toàn; học trực tuyến, tra cứu nhanh. Ví dụ: ứng dụng học từ vựng.\nThân bài 2 (tác hại): nghiện mạng xã hội, giảm vận động, ảnh hưởng giấc ngủ; nguy cơ gặp nội dung xấu. Ví dụ: trẻ thức khuya chơi game.\nKết bài: Tác hại lớn hơn; nên chờ đến tuổi lớn hơn hoặc dùng điện thoại có giới hạn, bố mẹ quản lý thời gian.'
    },
    {
      id: 'speaking-2', course: 'vstep-b1', skill: 'speaking', title: 'Speaking – chủ đề du lịch', mins: 12, level: 'B1–B2',
      desc: 'Bộ câu hỏi 3 phần về du lịch và quê hương, có đồng hồ chuẩn bị và nói.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'Let’s talk about travel. Where did you go on your last holiday?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Do you prefer travelling by plane or by train? Why?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your class is planning a two-day trip. Which is the best choice: a beach in Nha Trang, the mountains in Sa Pa, or a city tour of Hue?', options: ['Beach in Nha Trang', 'Mountains in Sa Pa', 'City tour of Hue'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Tourism brings both benefits and problems to local communities.', mind: ['Jobs and income', 'Pollution and crowds', 'Culture exchange', 'Your own idea'], prep: 60, lim: 180 }
      ]
    }
  );

  /* ---------- Từ vựng theo chủ đề (ngoài các buổi học) ---------- */
  A.VOCAB_TOPICS = [
    ['Công việc', [
      ['apply for a job', 'nộp đơn xin việc', 'She applied for a job at a bank last month.'],
      ['colleague', 'đồng nghiệp', 'My colleagues are friendly and helpful.'],
      ['deadline', 'hạn chót', 'We have to finish the report before the deadline.'],
      ['salary', 'lương', 'The salary is good, but the hours are long.'],
      ['work overtime', 'làm thêm giờ', 'I often work overtime at the end of the month.'],
      ['promotion', 'sự thăng chức', 'He got a promotion after two years.']]],
    ['Du lịch', [
      ['destination', 'điểm đến', 'Da Nang is a popular destination for families.'],
      ['book in advance', 'đặt trước', 'It is cheaper to book flights in advance.'],
      ['sightseeing', 'tham quan', 'We spent the morning sightseeing in the Old Quarter.'],
      ['souvenir', 'quà lưu niệm', 'I bought a small souvenir for my mother.'],
      ['local cuisine', 'ẩm thực địa phương', 'Trying the local cuisine is the best part of travelling.'],
      ['jet lag', 'mệt do lệch múi giờ', 'I had terrible jet lag after the flight to London.']]],
    ['Sức khỏe', [
      ['balanced diet', 'chế độ ăn cân bằng', 'A balanced diet includes fruit and vegetables.'],
      ['work out', 'tập thể dục', 'I work out at the gym three times a week.'],
      ['stay up late', 'thức khuya', 'Try not to stay up late before an exam.'],
      ['stressed', 'căng thẳng', 'Many students feel stressed during exam season.'],
      ['recover', 'hồi phục', 'It took her a week to recover from the flu.'],
      ['symptom', 'triệu chứng', 'A high temperature is a common symptom of flu.']]],
    ['Giáo dục', [
      ['tuition fee', 'học phí', 'Tuition fees at private universities are quite high.'],
      ['take notes', 'ghi chép', 'Remember to take notes during the lecture.'],
      ['revise', 'ôn tập', 'I revise vocabulary for twenty minutes every evening.'],
      ['scholarship', 'học bổng', 'She won a scholarship to study in Australia.'],
      ['graduate', 'tốt nghiệp', 'He graduated from university in 2020.'],
      ['online course', 'khóa học trực tuyến', 'Online courses let you study at your own pace.']]],
    ['Môi trường', [
      ['pollution', 'sự ô nhiễm', 'Air pollution is a serious problem in big cities.'],
      ['recycle', 'tái chế', 'We recycle paper, glass and plastic at home.'],
      ['renewable energy', 'năng lượng tái tạo', 'Solar power is a type of renewable energy.'],
      ['climate change', 'biến đổi khí hậu', 'Climate change causes more floods and storms.'],
      ['reduce waste', 'giảm rác thải', 'Bringing your own bag helps reduce waste.'],
      ['endangered', 'có nguy cơ tuyệt chủng', 'Many endangered animals live in this forest.']]],
    ['Công nghệ', [
      ['device', 'thiết bị', 'Please turn off all electronic devices.'],
      ['download', 'tải xuống', 'You can download the app for free.'],
      ['social media', 'mạng xã hội', 'Teenagers spend hours on social media every day.'],
      ['addicted to', 'nghiện', 'Some children are addicted to video games.'],
      ['go online', 'lên mạng', 'I usually go online to check the news.'],
      ['password', 'mật khẩu', 'Never share your password with anyone.']]]
  ];

  /* ---------- Bài chép chính tả bổ sung ---------- */
  A.COPY_EXTRA = [
    { lv: 'short', title: 'Giới thiệu bản thân', text: 'My name is Lan and I come from a small town near Hanoi.' },
    { lv: 'short', title: 'Thói quen', text: 'I usually have breakfast at home before I go to work.' },
    { lv: 'short', title: 'So sánh', text: 'Living in the city is more convenient than living in the countryside.' },
    { lv: 'short', title: 'Ý kiến', text: 'In my opinion, learning English opens many doors to a better job.' },
    { lv: 'short', title: 'Mở email', text: 'Thank you for your email. It was great to hear from you.' },
    { lv: 'short', title: 'Kết email', text: 'I am looking forward to hearing from you soon.' },
    { lv: 'para', title: 'Kể về cuối tuần', text: 'Last weekend, I visited my grandparents in the countryside. We cooked lunch together, and in the afternoon I helped my grandfather in the garden. It was a peaceful and relaxing day.' },
    { lv: 'para', title: 'Mô tả quê hương', text: 'My hometown is a quiet coastal town in central Vietnam. It is famous for its long sandy beaches and fresh seafood. Although it is not very modern, the people there are friendly and kind.' },
    { lv: 'para', title: 'Đoạn nêu giải pháp', text: 'I think the best solution is a weekly sports day. First, everyone can join, even people who do not like the gym. Second, it helps colleagues get to know each other better.' },
    { lv: 'essay', title: 'Mở bài luận', text: 'Nowadays, more and more students are choosing to study online instead of going to class. While this trend has some clear benefits, I believe that learning in a classroom is still more effective for most people.\n\nFirstly, online learning is flexible. Students can watch lessons at any time and save time on travelling. However, it is easy to lose focus at home, and students miss the chance to discuss ideas with classmates and teachers face to face.' },
    { lv: 'essay', title: 'Thư mời bạn', text: 'Dear Mai,\n\nI hope you are well. I am writing to invite you to my birthday party next Saturday evening. It will be at a small restaurant near my house, and I have invited some of our old classmates too.\n\nThe party starts at seven o’clock. Please let me know if you can come, so that I can book enough seats.\n\nBest wishes,\nHoa' }
  ];
})(window.App);
