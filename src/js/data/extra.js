/* Nội dung bổ sung: từ vựng theo chủ đề, bài chép chính tả.
   Trung tâm tự soạn theo dạng đề VSTEP, không phải đề thi chính thức. */
(function (A) {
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
