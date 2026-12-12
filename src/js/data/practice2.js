/* Thêm đề luyện VSTEP (trung tâm tự soạn theo dạng đề, không phải đề chính thức).
   Mỗi câu Đọc/Nghe có t = dạng câu hỏi để thống kê điểm yếu; phần trích “…” trong ex dùng để tô sáng chỗ chứa đáp án. */
(function (A) {
  A.PRACTICE.push(
    /* ---------- Reading ---------- */
    {
      id: 'reading-4', course: 'vstep-b1', skill: 'reading', title: 'Reading mini test 4', mins: 12, level: 'B1',
      desc: '1 bài đọc về ẩm thực đường phố, 6 câu hỏi: ý chính, chi tiết, từ vựng, suy luận.',
      passage: { title: 'Street food goes online', text: [
        'For decades, street food stalls have been part of daily life in Vietnam. Office workers stop for a bowl of noodles on the way to work, and students gather around small plastic tables after class.',
        'Recently, many stall owners have started selling through delivery apps. Mrs Hoa, who sells broken rice near a hospital in Hanoi, says her income has almost doubled. “I used to serve only people who walked past. Now customers from the other side of the city can order my food,” she explains.',
        'The change has not been easy for everyone. Older sellers often struggle with smartphones, and the apps take a commission of up to twenty-five percent on every order. Some owners have raised their prices to cover this cost.',
        'Food experts believe that online orders will keep growing, but they also warn that something may be lost. Eating on the street, they say, is not just about the food; it is about sharing space and conversation with strangers.'
      ], vocab: [['stall', 'quầy hàng, sạp'], ['delivery', 'giao hàng'], ['income', 'thu nhập'], ['struggle', 'vật lộn, gặp khó khăn'], ['commission', 'tiền hoa hồng, phí'], ['stranger', 'người lạ']] },
      qs: [
        { t: 'main', p: 'What is the passage mainly about?', opts: ['How to cook broken rice', 'Food safety on the street', 'The history of plastic tables', 'Street food sellers moving to delivery apps'], a: 3, ex: 'Cả bài nói về việc người bán hàng rong chuyển sang bán qua ứng dụng giao hàng, cùng lợi ích và khó khăn.' },
        { t: 'detail', p: 'What happened to Mrs Hoa’s income?', opts: ['It almost doubled.', 'It fell slightly.', 'It stayed the same.', 'It tripled.'], a: 0, ex: '“her income has almost doubled”.' },
        { t: 'detail', p: 'How much commission can the apps take?', opts: ['Up to 5%', 'Up to 25%', 'Up to 15%', 'Up to 50%'], a: 1, ex: '“a commission of up to twenty-five percent on every order”.' },
        { t: 'vocab', p: 'The word “struggle” in paragraph 3 is closest in meaning to…', opts: ['refuse', 'enjoy', 'have difficulty', 'repair'], a: 2, ex: 'Struggle with = gặp khó khăn với ≈ have difficulty.' },
        { t: 'infer', p: 'Why have some owners raised their prices?', opts: ['Food costs more now.', 'Customers asked them to.', 'The government made them.', 'To pay for the app commission.'], a: 3, ex: '“Some owners have raised their prices to cover this cost.” – chi phí ở đây là tiền hoa hồng cho ứng dụng.' },
        { t: 'detail', p: 'What do food experts worry about?', opts: ['The social side of street eating may be lost.', 'Apps will close down.', 'Food will become unsafe.', 'Students will stop eating out.'], a: 0, ex: '“something may be lost”: ăn ngoài đường còn là chia sẻ không gian và trò chuyện với người lạ.' }
      ]
    },
    {
      id: 'reading-5', course: 'vstep-b1', skill: 'reading', title: 'Reading mini test 5', mins: 12, level: 'B1–B2',
      desc: '1 bài đọc về hoạt động tình nguyện của giới trẻ, 6 câu hỏi.',
      passage: { title: 'Young volunteers', text: [
        'Every summer, thousands of Vietnamese university students join volunteer programmes. They build classrooms in mountain villages, teach English to children and help farmers bring in the harvest.',
        'For many students, the experience is life-changing. Minh, a second-year engineering student, spent a month in Ha Giang. “I had never lived without hot water or internet before,” he says. “It made me realise how lucky I am.”',
        'Employers have also noticed. A recent survey of human resources managers found that two thirds of them see volunteer work as a sign of responsibility and teamwork. Some even ask about it in job interviews.',
        'Critics, however, say that short programmes sometimes do more for the volunteers than for the communities. They suggest that groups should work with local people to decide what is really needed, rather than arriving with their own plans.'
      ], vocab: [['volunteer', 'tình nguyện viên'], ['harvest', 'mùa gặt, thu hoạch'], ['realise', 'nhận ra'], ['survey', 'cuộc khảo sát'], ['responsibility', 'trách nhiệm'], ['community', 'cộng đồng']] },
      qs: [
        { t: 'detail', p: 'Which activity is NOT mentioned in paragraph 1?', opts: ['Building classrooms', 'Planting trees', 'Teaching English', 'Helping with the harvest'], a: 1, ex: 'Đoạn 1 nhắc xây lớp học, dạy tiếng Anh, giúp thu hoạch, không có trồng cây.' },
        { t: 'detail', p: 'What did Minh realise?', opts: ['He wanted to be a farmer.', 'He disliked the mountains.', 'He was lucky.', 'He needed better internet.'], a: 2, ex: '“It made me realise how lucky I am.”' },
        { t: 'detail', p: 'What fraction of HR managers value volunteer work?', opts: ['One third', 'Half', 'All of them', 'Two thirds'], a: 3, ex: '“two thirds of them see volunteer work as a sign of responsibility and teamwork”.' },
        { t: 'vocab', p: 'The word “communities” in paragraph 4 refers to…', opts: ['the people living in the places they visit', 'the volunteers’ universities', 'the employers', 'the critics'], a: 0, ex: 'Communities = cộng đồng nơi tình nguyện viên tới giúp.' },
        { t: 'infer', p: 'What can be inferred about job interviews?', opts: ['Volunteers cannot get jobs.', 'Volunteer experience can help candidates.', 'Interviews are held in villages.', 'Only engineers are asked.'], a: 1, ex: '“Some even ask about it in job interviews” → kinh nghiệm tình nguyện có thể giúp ứng viên.' },
        { t: 'detail', p: 'What do critics suggest?', opts: ['Stopping all programmes', 'Making programmes shorter', 'Working with local people to decide needs', 'Sending more students'], a: 2, ex: '“work with local people to decide what is really needed”.' }
      ]
    },
    {
      id: 'reading-6', course: 'vstep-b2', skill: 'reading', title: 'Reading mini test 6', mins: 14, level: 'B2',
      desc: '1 bài đọc về xe máy điện, 6 câu hỏi: chi tiết, suy luận, quan điểm.',
      passage: { title: 'The quiet revolution on Vietnam’s roads', text: [
        'With more than seventy million motorbikes, Vietnam has one of the highest rates of motorbike ownership in the world. Most of them run on petrol, and in big cities they are a major source of air pollution.',
        'Electric motorbikes offer an alternative. They produce no exhaust fumes, they are almost silent, and charging one costs far less than filling a tank. Sales have risen steadily, especially among students and delivery drivers.',
        'Yet many riders remain unconvinced. The most common complaint is range: a typical model travels only sixty to eighty kilometres on a full battery. Charging stations are still rare outside city centres, and replacing a battery can be expensive.',
        'The government has announced plans to limit petrol motorbikes in some central districts by the end of the decade. If these plans go ahead, the switch to electric vehicles may happen much faster than many people expect.'
      ], vocab: [['ownership', 'quyền sở hữu, việc sở hữu'], ['pollution', 'ô nhiễm'], ['alternative', 'sự thay thế'], ['exhaust fumes', 'khói thải'], ['unconvinced', 'chưa bị thuyết phục'], ['range', 'quãng đường đi được']] },
      qs: [
        { t: 'main', p: 'Which is the best title for the passage?', opts: ['Petrol prices in Vietnam', 'How to repair a motorbike', 'Traffic laws in big cities', 'The rise of electric motorbikes and its challenges'], a: 3, ex: 'Bài nói về xe máy điện: ưu điểm, trở ngại và chính sách sắp tới.' },
        { t: 'detail', p: 'Among which groups have sales of electric motorbikes risen especially?', opts: ['Students and delivery drivers', 'Retired people', 'Tourists', 'Farmers'], a: 0, ex: '“especially among students and delivery drivers”.' },
        { t: 'detail', p: 'How far can a typical model travel on a full battery?', opts: ['20–40 km', '40–60 km', '60–80 km', '100–120 km'], a: 2, ex: '“only sixty to eighty kilometres on a full battery”.' },
        { t: 'vocab', p: 'The word “unconvinced” in paragraph 3 is closest in meaning to…', opts: ['very excited', 'not sure it is a good idea', 'angry', 'well informed'], a: 1, ex: 'Unconvinced = chưa bị thuyết phục ≈ not sure it is a good idea.' },
        { t: 'infer', p: 'What would most likely speed up the switch to electric?', opts: ['Cheaper petrol', 'More motorbike shops', 'Limits on petrol motorbikes', 'Longer roads'], a: 2, ex: '“If these plans go ahead, the switch to electric vehicles may happen much faster”.' },
        { t: 'purpose', p: 'What is the purpose of paragraph 3?', opts: ['To praise the batteries', 'To compare prices', 'To explain government plans', 'To describe the drawbacks'], a: 3, ex: 'Đoạn 3 mở bằng “Yet many riders remain unconvinced” và liệt kê nhược điểm.' }
      ]
    },
    {
      id: 'reading-7', course: 'vstep-b2', skill: 'reading', title: 'Reading mini test 7', mins: 14, level: 'B2',
      desc: '1 bài đọc về làng nghề truyền thống, 6 câu hỏi.',
      passage: { title: 'Keeping craft villages alive', text: [
        'Not far from Hanoi, there are dozens of villages where families have made the same products for hundreds of years: ceramics, silk, conical hats and wooden furniture. These skills are usually passed from parents to children.',
        'Today, however, fewer young people want to continue the family trade. Factory jobs in nearby industrial zones pay a regular salary, while craft work depends on orders that rise and fall with the seasons.',
        'Some villages have found a solution in tourism. Visitors can now join a two-hour workshop, paint their own bowl or weave a small basket, and take it home. The workshops bring in extra income and, just as importantly, make young villagers proud of their heritage.',
        'Not every village can attract tourists, of course. Experts argue that online shops and partnerships with modern designers may be the key to giving traditional products a new market.'
      ], vocab: [['ceramics', 'đồ gốm'], ['trade', 'nghề, nghề buôn bán'], ['salary', 'lương'], ['workshop', 'buổi học thực hành'], ['heritage', 'di sản'], ['partnership', 'sự hợp tác']] },
      qs: [
        { t: 'detail', p: 'How are craft skills usually learned?', opts: ['From parents', 'At university', 'Online', 'In factories'], a: 0, ex: '“passed from parents to children”.' },
        { t: 'detail', p: 'Why do young people prefer factory jobs?', opts: ['They are closer to home.', 'They offer a regular salary.', 'They are more creative.', 'They need no training.'], a: 1, ex: '“Factory jobs in nearby industrial zones pay a regular salary”.' },
        { t: 'vocab', p: 'The word “heritage” in paragraph 3 is closest in meaning to…', opts: ['new technology', 'money', 'traditions from the past', 'neighbours'], a: 2, ex: 'Heritage = di sản ≈ traditions from the past.' },
        { t: 'infer', p: 'What does “just as importantly” suggest about the workshops?', opts: ['Money is their only benefit.', 'They are not important.', 'They are too expensive.', 'Pride is as valuable as the income.'], a: 3, ex: '“just as importantly, make young villagers proud of their heritage” – niềm tự hào quan trọng ngang thu nhập.' },
        { t: 'main', p: 'What is the main idea of the passage?', opts: ['Craft villages face challenges but have ways to survive.', 'Tourism is ruining craft villages.', 'Factory jobs are better than craft work.', 'Ceramics are the most popular product.'], a: 0, ex: 'Bài nêu khó khăn (đoạn 2) và các hướng giải quyết (đoạn 3–4).' },
        { t: 'detail', p: 'What do experts recommend for villages without tourists?', opts: ['Closing down', 'Online shops and working with designers', 'Building factories', 'Lowering prices'], a: 1, ex: '“online shops and partnerships with modern designers may be the key”.' }
      ]
    },
    {
      id: 'reading-8', course: 'vstep-ld', skill: 'reading', title: 'Reading mini test 8', mins: 15, level: 'B2–C1',
      desc: '1 bài đọc học thuật về tuần làm việc 4 ngày, 6 câu hỏi suy luận và quan điểm.',
      passage: { title: 'Is a four-day week the future?', text: [
        'The idea of working four days instead of five has moved from the edges of business thinking into the mainstream. Several large trials, involving thousands of employees, have tested whether staff can keep the same output while working fewer hours for the same pay.',
        'The results have been largely positive. Most participating companies reported that productivity stayed stable or improved slightly, while sick days and staff turnover fell. Employees described feeling less stressed and having more time for family and exercise.',
        'Sceptics point out that the trials were voluntary, so the companies that joined were probably those most likely to succeed. Moreover, the model is far harder to apply in hospitals, schools or factories, where work cannot simply be compressed into fewer days.',
        'For now, the four-day week seems best suited to office-based jobs. Whether it spreads further will depend less on the evidence than on how willing managers are to measure results rather than hours.'
      ], vocab: [['mainstream', 'xu hướng chính'], ['trial', 'cuộc thử nghiệm'], ['productivity', 'năng suất'], ['turnover', 'tỉ lệ nghỉ việc'], ['sceptic', 'người hoài nghi'], ['compress', 'nén lại, rút gọn']] },
      qs: [
        { t: 'detail', p: 'In the trials, what happened to pay?', opts: ['It was reduced.', 'It increased.', 'It stayed the same.', 'It depended on output.'], a: 2, ex: '“working fewer hours for the same pay”.' },
        { t: 'detail', p: 'Which result is mentioned in paragraph 2?', opts: ['Productivity fell sharply.', 'More staff left.', 'Longer meetings.', 'Fewer sick days.'], a: 3, ex: '“sick days and staff turnover fell”.' },
        { t: 'vocab', p: 'The word “compressed” in paragraph 3 is closest in meaning to…', opts: ['fitted into less time', 'cancelled', 'shared', 'paid'], a: 0, ex: 'Compressed into fewer days = dồn vào ít ngày hơn ≈ fitted into less time.' },
        { t: 'infer', p: 'Why do sceptics doubt the results?', opts: ['The trials were too short.', 'Only successful-type companies chose to join.', 'Employees lied in surveys.', 'Pay was too high.'], a: 1, ex: '“the trials were voluntary, so the companies that joined were probably those most likely to succeed”.' },
        { t: 'infer', p: 'Which job would probably find a four-day week hardest?', opts: ['Graphic designer', 'Online marketer', 'Nurse in a hospital', 'Accountant'], a: 2, ex: '“far harder to apply in hospitals, schools or factories”.' },
        { t: 'detail', p: 'According to the writer, what will decide whether the idea spreads?', opts: ['More scientific evidence', 'New laws', 'Employee surveys', 'Managers’ willingness to measure results, not hours'], a: 3, ex: '“will depend less on the evidence than on how willing managers are to measure results rather than hours”.' }
      ]
    },

    /* ---------- Listening ---------- */
    {
      id: 'listening-4', course: 'vstep-b1', skill: 'listening', title: 'Listening mini test 4', mins: 10, level: 'B1',
      desc: '5 câu Part 1: thông báo ở siêu thị, ga tàu, bảo tàng, phòng gym.',
      qs: [
        { t: 'ann', audio: 'Good afternoon shoppers. For the next thirty minutes, all fresh fruit is twenty percent off. You can find the offer in aisle three.', p: 'Where is the special offer?', opts: ['Aisle 3', 'Aisle 2', 'Aisle 13', 'Aisle 30'], a: 0, ex: '“You can find the offer in aisle three”.' },
        { t: 'ann', audio: 'The eight fifteen train to Hai Phong will leave from platform four instead of platform two. We apologise for the change.', p: 'Which platform will the train leave from?', opts: ['Platform 2', 'Platform 4', 'Platform 8', 'Platform 15'], a: 1, ex: '“will leave from platform four instead of platform two”.' },
        { t: 'ann', audio: 'Visitors are reminded that photography is allowed in the museum, but please do not use a flash in the painting rooms.', p: 'What are visitors NOT allowed to do?', opts: ['Take photos', 'Enter the painting rooms', 'Use a flash in the painting rooms', 'Bring cameras'], a: 2, ex: '“please do not use a flash in the painting rooms”.' },
        { t: 'ann', audio: 'From next Monday, the gym will open at five thirty in the morning, half an hour earlier than now.', p: 'What time does the gym open at the moment, before the change?', opts: ['5:00', '5:30', '6:00', '6:30'], a: 2, ex: '“at five thirty … half an hour earlier than now” → hiện tại mở lúc 6:00.' },
        { t: 'ann', audio: 'Lost property can be collected from the information desk on the ground floor between nine and five, Monday to Saturday.', p: 'When is the information desk closed?', opts: ['Monday', 'Wednesday', 'Saturday', 'Sunday'], a: 3, ex: '“Monday to Saturday” → Chủ nhật không mở.' }
      ]
    },
    {
      id: 'listening-5', course: 'vstep-b1', skill: 'listening', title: 'Listening mini test 5', mins: 10, level: 'B1–B2',
      desc: '5 câu Part 2: hội thoại về công việc, mua sắm và kế hoạch cuối tuần.',
      qs: [
        { t: 'conv', audio: 'Woman: Are you coming to the meeting at two? Man: I can’t, I have to see a client. Could you send me the notes afterwards?', p: 'What does the man ask the woman to do?', opts: ['Send him the notes', 'Cancel the meeting', 'Meet the client', 'Call him at two'], a: 0, ex: '“Could you send me the notes afterwards?”' },
        { t: 'conv', audio: 'Man: This jacket is nice, but it’s a bit big. Do you have it in a smaller size? Woman: Sorry, that’s the last one, but we have the same style in blue.', p: 'What is the problem with the jacket?', opts: ['The colour', 'The size', 'The price', 'The style'], a: 1, ex: '“it’s a bit big”.' },
        { t: 'conv', audio: 'Woman: Shall we go hiking on Saturday? Man: The forecast says heavy rain on Saturday. How about Sunday instead? Woman: Sunday works for me.', p: 'When will they go hiking?', opts: ['Friday', 'Saturday', 'Sunday', 'They won’t go'], a: 2, ex: '“How about Sunday instead?” – “Sunday works for me.”' },
        { t: 'conv', audio: 'Man: How was your English exam? Woman: The reading was fine, but I ran out of time in the writing part, so I didn’t finish the essay.', p: 'What problem did the woman have?', opts: ['The reading was hard.', 'She was late.', 'She forgot her pen.', 'She had no time to finish writing.'], a: 3, ex: '“I ran out of time in the writing part”.' },
        { t: 'conv', audio: 'Woman: I’m thinking of learning to drive. Man: Good idea. My brother teaches at a driving school. He charges less if you book ten lessons together.', p: 'How can the woman get a lower price?', opts: ['Book ten lessons together', 'Learn on weekdays', 'Bring a friend', 'Pay in cash'], a: 0, ex: '“He charges less if you book ten lessons together”.' }
      ]
    },
    {
      id: 'listening-6', course: 'vstep-b2', skill: 'listening', title: 'Listening mini test 6', mins: 12, level: 'B2',
      desc: '5 câu Part 3: bài nói ngắn về lịch sử cà phê Việt Nam.',
      qs: [
        { t: 'talk', audio: 'Coffee was first brought to Vietnam by French missionaries in the eighteen fifties, and the first plantations were set up in the north.', p: 'Who first brought coffee to Vietnam?', opts: ['Dutch traders', 'French missionaries', 'Local farmers', 'Chinese merchants'], a: 1, ex: '“first brought to Vietnam by French missionaries”.' },
        { t: 'talk', audio: 'Later, farmers discovered that the Central Highlands, with their red soil and cool climate, were much better suited to growing coffee.', p: 'Why were the Central Highlands better for coffee?', opts: ['They were near the sea.', 'They had more workers.', 'The soil and climate suited it.', 'Land was free.'], a: 2, ex: '“with their red soil and cool climate, were much better suited”.' },
        { t: 'talk', audio: 'Today Vietnam is the world’s second largest coffee exporter, and most of what it grows is robusta, a stronger and more bitter bean.', p: 'What kind of coffee does Vietnam mainly grow?', opts: ['Arabica', 'Liberica', 'Instant coffee', 'Robusta'], a: 3, ex: '“most of what it grows is robusta”.' },
        { t: 'talk', audio: 'Because fresh milk was hard to find in the past, people began adding sweet condensed milk, and that habit is still popular.', p: 'Why did people start using condensed milk?', opts: ['Fresh milk was hard to get.', 'It was cheaper than sugar.', 'Doctors recommended it.', 'Tourists liked it.'], a: 0, ex: '“Because fresh milk was hard to find in the past”.' },
        { t: 'talk', audio: 'In recent years, young baristas have experimented with egg coffee, coconut coffee and even salt coffee, attracting visitors from around the world.', p: 'What is the speaker’s main point in the last part?', opts: ['Coffee is becoming less popular.', 'New coffee styles are attracting visitors.', 'Baristas earn very little.', 'Salt coffee is unhealthy.'], a: 1, ex: '“experimented with … attracting visitors from around the world”.' }
      ]
    },
    {
      id: 'listening-7', course: 'vstep-b1', skill: 'listening', title: 'Listening mini test 7', mins: 12, level: 'B1–B2',
      desc: '5 câu trộn Part 1–2: thông báo và hội thoại ở trường đại học.',
      qs: [
        { t: 'ann', audio: 'All first-year students must register for their classes online before Friday the twelfth. Late registration will not be accepted.', p: 'What is the deadline for registration?', opts: ['Thursday the 11th', 'Friday the 20th', 'Friday the 12th', 'Monday the 15th'], a: 2, ex: '“before Friday the twelfth”.' },
        { t: 'conv', audio: 'Man: Have you chosen a topic for the group project? Woman: Not yet. I suggested social media and health, but Lan prefers climate change.', p: 'Which topic did the woman suggest?', opts: ['Climate change', 'Online learning', 'Public transport', 'Social media and health'], a: 3, ex: '“I suggested social media and health”.' },
        { t: 'ann', audio: 'The student café on the third floor is closed for repairs this week. Hot drinks are available from the machines near the main entrance.', p: 'Where can students get hot drinks this week?', opts: ['Near the main entrance', 'The third-floor café', 'In the library', 'Nowhere'], a: 0, ex: '“available from the machines near the main entrance”.' },
        { t: 'conv', audio: 'Woman: Can I borrow this book for two weeks? Man: Normally yes, but it’s on the reading list, so you can only keep it for three days.', p: 'How long can the woman keep the book?', opts: ['2 days', '3 days', '1 week', '2 weeks'], a: 1, ex: '“you can only keep it for three days”.' },
        { t: 'conv', audio: 'Man: I’m nervous about my presentation tomorrow. Woman: Practise it in front of a mirror tonight, and time yourself. That always helps me.', p: 'What does the woman advise?', opts: ['Cancel the presentation', 'Practise and time himself', 'Ask the teacher for help', 'Sleep early'], a: 1, ex: '“Practise it in front of a mirror tonight, and time yourself.”' }
      ]
    },
    {
      id: 'listening-8', course: 'vstep-ld', skill: 'listening', title: 'Listening mini test 8', mins: 12, level: 'B2–C1',
      desc: '5 câu Part 3: bài giảng ngắn về thành phố thân thiện với xe đạp.',
      qs: [
        { t: 'talk', audio: 'In many European cities, more than a third of all trips are now made by bicycle. This did not happen by chance; it was the result of careful planning over several decades.', p: 'According to the speaker, why do so many people cycle in these cities?', opts: ['By chance', 'Because cars are banned', 'Because of careful planning', 'Because the weather is good'], a: 2, ex: '“it was the result of careful planning over several decades”.' },
        { t: 'talk', audio: 'The single most important factor is safety. People will only cycle if they have separate lanes, protected from fast-moving traffic.', p: 'What is the most important factor?', opts: ['Cheap bikes', 'Short distances', 'Free parking', 'Safety'], a: 3, ex: '“The single most important factor is safety.”' },
        { t: 'talk', audio: 'Interestingly, shop owners often oppose bike lanes at first, fearing they will lose customers who arrive by car. Studies, however, show that cyclists visit shops more often and spend more per month.', p: 'What do studies show about cyclists?', opts: ['They visit shops more often.', 'They spend less money.', 'They rarely visit shops.', 'They prefer online shopping.'], a: 0, ex: '“cyclists visit shops more often and spend more per month”.' },
        { t: 'talk', audio: 'For cities in hot climates, shade is essential. Planting trees along cycle routes can lower the temperature by several degrees.', p: 'What does the speaker suggest for hot cities?', opts: ['Cycling only at night', 'Planting trees along routes', 'Electric bikes only', 'Covered roads'], a: 1, ex: '“Planting trees along cycle routes can lower the temperature”.' },
        { t: 'talk', audio: 'So, my conclusion is this: if we build for cars, we get cars. If we build for people, people will come.', p: 'What is the speaker’s conclusion?', opts: ['Cars are necessary.', 'Cycling is dangerous.', 'Infrastructure shapes how people travel.', 'Cities should be smaller.'], a: 2, ex: '“if we build for cars, we get cars. If we build for people, people will come.”' }
      ]
    },

    /* ---------- Writing ---------- */
    {
      id: 'writing-5', course: 'vstep-b1', skill: 'writing', title: 'Writing Task 1 – Email hỏi thông tin', mins: 20, level: 'B1', min: 120,
      desc: 'Viết email hỏi thông tin khóa học khoảng 120 từ.',
      prompt: 'You saw an advertisement for a weekend cooking course at a local community centre. Write an email to the centre. In your email, introduce yourself, ask about the time and cost of the course, and ask what you need to bring. You should write at least 120 words.',
      checks: ['Giới thiệu bản thân ngắn gọn', 'Hỏi đủ 3 ý: thời gian, học phí, cần mang gì', 'Câu hỏi lịch sự (Could you…, I would like to know…)', 'Giọng văn trang trọng vừa phải', 'Có lời chào và kết thư phù hợp'],
      sample: 'Dàn ý gợi ý:\nChào: Dear Sir or Madam,\nMở: I am writing to ask for more information about the weekend cooking course I saw advertised…\nGiới thiệu: tên, công việc, lý do muốn học nấu ăn.\nCâu hỏi 1: Could you tell me what time the classes start and how long each lesson lasts?\nCâu hỏi 2: I would also like to know the total cost and whether I can pay in instalments.\nCâu hỏi 3: Finally, do I need to bring my own ingredients or equipment?\nKết: I look forward to hearing from you. Yours faithfully, …'
    },
    {
      id: 'writing-6', course: 'vstep-b1', skill: 'writing', title: 'Writing Task 1 – Email cảm ơn', mins: 20, level: 'B1–B2', min: 120,
      desc: 'Viết email cảm ơn đồng nghiệp đã giúp đỡ, khoảng 120 từ.',
      prompt: 'Last week, a colleague helped you finish an important report while you were ill. Write an email to your colleague. In your email, thank them, explain how their help made a difference, and suggest a way to thank them in person. You should write at least 120 words.',
      checks: ['Cảm ơn rõ ràng ngay đoạn đầu', 'Giải thích sự giúp đỡ đã tạo khác biệt gì', 'Đề xuất cách cảm ơn cụ thể (thời gian, địa điểm)', 'Giọng thân thiện, tự nhiên', 'Dùng từ nối và ít lỗi'],
      sample: 'Dàn ý gợi ý:\nChào: Hi Linh,\nCảm ơn: I just wanted to say a huge thank you for helping me with the sales report last week.\nKhác biệt: Without your help, I would have missed the deadline, and our manager was really pleased with the final version.\nĐề xuất: Let me buy you lunch on Friday at the new Thai restaurant near the office – my treat!\nKết: Thanks again, I really owe you one. Best wishes, …'
    },
    {
      id: 'writing-7', course: 'vstep-ld', skill: 'writing', title: 'Writing Task 2 – Essay thành phố lớn', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Bài luận ưu nhược điểm khoảng 250 từ.',
      prompt: 'More and more young people are moving from the countryside to big cities. What are the advantages and disadvantages of this trend? You should write at least 250 words.',
      checks: ['Mở bài diễn đạt lại đề và nêu hướng bài', 'Một đoạn ưu điểm, một đoạn nhược điểm, mỗi đoạn có ví dụ', 'Câu chủ đề rõ ở đầu mỗi đoạn', 'Kết luận tóm tắt và có nhận xét riêng', 'Từ vựng chủ đề đô thị hóa (urbanisation, job opportunities…)'],
      sample: 'Dàn ý gợi ý:\nMở bài: Ngày càng nhiều người trẻ rời nông thôn lên thành phố; bài viết bàn về lợi và hại.\nThân bài 1 (ưu): cơ hội việc làm và thu nhập cao hơn; giáo dục, y tế tốt hơn; ví dụ người trẻ lên Hà Nội làm công nghệ.\nThân bài 2 (nhược): chi phí sống cao, nhà ở chật; áp lực, ô nhiễm; nông thôn thiếu lao động trẻ.\nKết luận: Xu hướng có lợi cho cá nhân nhưng cần chính sách phát triển nông thôn để cân bằng.'
    },
    {
      id: 'writing-8', course: 'vstep-ld', skill: 'writing', title: 'Writing Task 2 – Essay giải pháp giao thông', mins: 40, level: 'B2–C1', min: 250,
      desc: 'Bài luận nguyên nhân và giải pháp khoảng 250 từ.',
      prompt: 'Traffic congestion is becoming a serious problem in many cities. What are the main causes of this problem, and what solutions can you suggest? You should write at least 250 words.',
      checks: ['Nêu 2–3 nguyên nhân rõ ràng', 'Mỗi giải pháp gắn với một nguyên nhân', 'Ví dụ cụ thể (Hà Nội, TP.HCM, thành phố nước ngoài)', 'Từ nối nguyên nhân – kết quả (due to, as a result…)', 'Kết luận nhấn mạnh giải pháp quan trọng nhất'],
      sample: 'Dàn ý gợi ý:\nMở bài: Ùn tắc giao thông ngày càng nghiêm trọng; bài viết nêu nguyên nhân và giải pháp.\nThân bài 1 (nguyên nhân): số lượng xe cá nhân tăng nhanh; giao thông công cộng chưa đủ tiện; quy hoạch đô thị tập trung ở trung tâm.\nThân bài 2 (giải pháp): đầu tư metro, xe buýt; hạn chế xe cá nhân giờ cao điểm; dời trường học, cơ quan ra ngoại thành.\nKết luận: Giao thông công cộng tốt là chìa khóa, kết hợp chính sách hạn chế xe cá nhân.'
    },

    /* ---------- Speaking ---------- */
    {
      id: 'speaking-3', course: 'vstep-b1', skill: 'speaking', title: 'Speaking – chủ đề công việc & học tập', mins: 12, level: 'B1–B2',
      desc: 'Đủ 3 phần về công việc, học tập và kỹ năng mềm.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'Do you work or are you a student? What do you like most about it?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'How do you usually prepare for an important exam or meeting?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your class wants to improve their English speaking. Which is the best option: joining an English club, watching films without subtitles, or finding an online speaking partner?', options: ['Join an English club', 'Watch films without subtitles', 'Find an online speaking partner'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Soft skills are as important as academic knowledge.', mind: ['Teamwork', 'Communication', 'Time management', 'Your own idea'], prep: 60, lim: 180 }
      ]
    },
    {
      id: 'speaking-4', course: 'vstep-b2', skill: 'speaking', title: 'Speaking – chủ đề môi trường', mins: 12, level: 'B2',
      desc: 'Đủ 3 phần về thói quen xanh và bảo vệ môi trường.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'What do you do to protect the environment in your daily life?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Is there a park or green space near your home? How often do you go there?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'Your neighbourhood produces too much plastic waste. Which is the best solution: a recycling station, a weekly clean-up day, or a ban on plastic bags in local shops?', options: ['A recycling station', 'A weekly clean-up day', 'Ban plastic bags in local shops'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Individuals can do a lot to reduce pollution.', mind: ['Using public transport', 'Saving electricity', 'Reducing plastic', 'Your own idea'], prep: 60, lim: 180 }
      ]
    },
    {
      id: 'speaking-5', course: 'vstep-ld', skill: 'speaking', title: 'Speaking – chủ đề công nghệ', mins: 12, level: 'B2–C1',
      desc: 'Đủ 3 phần về điện thoại, mạng xã hội và học trực tuyến.',
      stages: [
        { part: 'Part 1 – Social interaction', q: 'How many hours a day do you spend on your phone? What do you use it for?', prep: 0, lim: 30 },
        { part: 'Part 1 – Social interaction', q: 'Which app could you not live without? Why?', prep: 0, lim: 30 },
        { part: 'Part 2 – Solution discussion', q: 'A school wants to reduce students’ phone use. Which is the best idea: collecting phones at the gate, a phone-free day each week, or lessons about healthy screen time?', options: ['Collect phones at the gate', 'A phone-free day each week', 'Lessons about healthy screen time'], prep: 60, lim: 120 },
        { part: 'Part 3 – Topic development', q: 'Technology has changed the way we learn.', mind: ['Online courses', 'Learning apps', 'Access to information', 'Your own idea'], prep: 60, lim: 180 }
      ]
    }
  );

  /* Từ vựng đáng nhớ cho các bài đọc có sẵn */
  const V = {
    'reading-1': [['rooftop', 'sân thượng, mái nhà'], ['balcony', 'ban công'], ['benefit', 'lợi ích'], ['isolated', 'cô lập, cô đơn'], ['enthusiastic', 'hào hứng'], ['decade', 'thập kỷ']],
    'reading-2': [['remotely', 'từ xa'], ['traffic', 'giao thông'], ['separate', 'tách riêng'], ['motivated', 'có động lực'], ['concentration', 'sự tập trung'], ['balance', 'sự cân bằng']],
    'reading-3': [['household', 'hộ gia đình'], ['straw', 'ống hút'], ['encouraging', 'đáng khích lệ'], ['critic', 'người chỉ trích'], ['reusable', 'tái sử dụng được'], ['significant', 'đáng kể']]
  };
  /* Chỗ chứa đáp án cho các câu không trích nguyên văn */
  const EV = { 'reading-1': { 5: 'local authorities in several cities have started to offer free training courses and seeds' }, 'listening-1': { 1: 'extension two four seven' } };
  A.PRACTICE.forEach((t) => { if (EV[t.id]) Object.keys(EV[t.id]).forEach((i) => { t.qs[i].ev = EV[t.id][i]; }); });
  A.PRACTICE.forEach((t) => { if (V[t.id] && t.passage && !t.passage.vocab) t.passage.vocab = V[t.id]; });
})(window.App);
