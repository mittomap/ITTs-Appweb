/* Đề thi thử số 5 – bậc A2 (Đọc 30 câu, Nghe 25 câu, Viết 3 phần). The Tutors tự soạn theo dạng đề A2, không chép từ sách hay đề chính thức. */
(function (A) {
  A.MOCKS = A.MOCKS || [];
  A.MOCKS.push({
    id: 'mock-5', course: 'vstep-a2', no: 5, level: 'A2', title: 'Đề thi thử số 5 · A2', theme: 'Cuộc sống hằng ngày',
    secs: [
      { k: 'reading', mins: 40, parts: [
        { type: 'cloze', title: 'Part 1', note: 'Read the passage. Choose the best word (A, B or C) for each space (1–8).',
          text: 'Cai Rang Floating Market in Can Tho is (1) ___ of the most famous markets in Viet Nam. It is (2) ___ about six kilometres from the city centre, and it opens very early in the morning. Most boats arrive (3) ___ five o’clock, and by nine the market is almost finished. The sellers do not shout; (4) ___, they tie the fruit and vegetables they sell to a long pole at the front of their boat, so buyers can see what is for sale from far away. Tourists usually take a small boat to the market, (5) ___ they can buy fresh pineapples and drink coffee on the water. Life on the river is not always easy. Many families (6) ___ on their boats all year, and children sometimes travel a long way (7) ___ school. However, the market is still an important part of local life, and it (8) ___ thousands of visitors every year.',
          qs: [
            [['one', 'some', 'many'], 0, '“one of the most famous …” – cấu trúc one of + so sánh nhất.'],
            [['located', 'moved', 'built'], 0, '“is located about six kilometres from …” – nằm ở.'],
            [['on', 'at', 'in'], 1, 'Giờ cụ thể dùng “at”: at five o’clock.'],
            [['so', 'because', 'instead'], 2, 'Instead = thay vào đó (không hét, thay vào đó buộc hàng lên cây sào).'],
            [['which', 'where', 'who'], 1, '“where” thay cho nơi chốn (trên sông, ở chợ nổi – nơi du khách mua dứa, uống cà phê); “which/who” không dùng để chỉ nơi chốn ở đây.'],
            [['live', 'lives', 'living'], 0, 'Chủ ngữ số nhiều “Many families” → live.'],
            [['for', 'to', 'at'], 1, 'Travel … to school.'],
            [['attracts', 'arrives', 'allows'], 0, 'Attract visitors = thu hút du khách.']
          ] },
        { type: 'match', title: 'Part 2', note: 'Which notice (A–J) says this (9–16)? Choose the correct letter.',
          notices: [
            ['A', 'CINEMA – Floor 4\nStudent tickets half price before 5 p.m.'],
            ['B', 'Lost something?\nPlease ask at the information desk, ground floor.'],
            ['C', 'KIDS’ CLUB – ages 4–10\nParents must stay in the shopping centre.'],
            ['D', 'CAR PARK FULL\nPlease use the car park on Hill Street.'],
            ['E', 'Café closed for repairs\nOpen again on Monday.'],
            ['F', 'BOOKSHOP\nBuy two books, get the third one free!'],
            ['G', 'Lift not working\nPlease use the stairs.'],
            ['H', 'CAREFUL!\nWet floor.'],
            ['I', 'PHARMACY\nOpen 24 hours a day.'],
            ['J', 'Cooking class every Saturday\nOnly 8 places – book online.']
          ],
          qs: [
            ['You can pay less to see a film in the afternoon.', 'A', '“Student tickets half price before 5 p.m.”'],
            ['Young children can play here while adults go shopping.', 'C', 'Kids’ Club cho trẻ 4–10 tuổi, bố mẹ ở trong trung tâm.'],
            ['You cannot leave your car here today.', 'D', '“Car park full”.'],
            ['You can buy medicine here in the middle of the night.', 'I', '“Open 24 hours a day”.'],
            ['You cannot have a drink here at the moment.', 'E', 'Quán café đang đóng cửa sửa chữa.'],
            ['You can get something without paying for it.', 'F', '“get the third one free”.'],
            ['Only a small number of people can do this.', 'J', '“Only 8 places”.'],
            ['You should walk slowly and carefully here.', 'H', '“Wet floor” – sàn ướt.']
          ] },
        { type: 'fill', title: 'Part 3', note: 'Read the notice and the message. Complete Nam’s notes (17–23). Write NO MORE THAN THREE WORDS or a number.',
          docs: [
            { h: 'Green Hill Cooking School', body: '12 Hoa Binh Street\nVietnamese cooking classes – start at 9.30 a.m.\n\nLevel 1 (beginners): Saturday – teacher: Ms Mai\nLevel 2: Sunday – teacher: Mr Hung\n\nPrice for one person:\nLevel 1 – 300,000 VND\nLevel 2 – 450,000 VND' },
            { h: 'From: Linh · To: Nam', body: 'Good news – I’ve booked the cooking class for us! We did Level 1 last month, so we’ll go to the next level this time. My sister wanted to come too, but she’s busy, so it’s just you and me. Don’t forget to bring an apron – the school only gives us the knives.' }
          ],
          formTitle: 'Nam’s notes – Cooking class',
          form: [
            ['Name of school', ['green hill', 'green hill school', 'green hill cooking school'], 'Tên trường ở đầu thông báo.'],
            ['Level', ['2', 'two', 'level 2', 'level two'], 'Đã học Level 1 → lên Level 2.'],
            ['Day', ['sunday', 'on sunday'], 'Level 2 học Chủ nhật.'],
            ['Class starts at', ['9.30', '9:30', '9.30 am', '9:30 am', '930', '9.30am', '9:30am'], 'Classes start at 9.30 a.m.'],
            ['Teacher’s name', ['mr hung', 'hung', 'mr. hung'], 'Level 2 – teacher: Mr Hung.'],
            ['Price for one person', ['450000', '450,000', '450 000', '450.000'], 'Level 2 – 450,000 VND.', '', 'VND'],
            ['Thing to bring', ['apron', 'an apron'], '“Don’t forget to bring an apron”.']
          ] },
        { type: 'mcq', title: 'Part 4', note: 'Read the passage and choose A, B or C (24–30). Minh talks about his first job.',
          text: [
            'When I finished secondary school, I didn’t want to go to university straight away. I wanted to earn some money and learn about the real world first. My uncle owns a small hotel in Hoi An, and he offered me a job at the reception desk for the summer.',
            'At first, I was very nervous. My English wasn’t good, and many guests came from Australia and Europe. On my first day, a guest asked me to book a taxi to the airport, and I booked one to the bus station by mistake! Luckily, she wasn’t angry. She just laughed and said that everyone makes mistakes.',
            'After that, I decided to study harder. Every evening after work, I watched English videos online and wrote down useful phrases. My uncle’s wife, who was a teacher before, also helped me practise speaking for half an hour every Sunday.',
            'By the end of the summer, I could talk to guests easily and even help them plan their trips. The job was only for three months, but I enjoyed it so much that I stayed for a whole year.',
            'Now I study tourism at university in Da Nang, and I still work at the hotel during the holidays. In the future, I’d like to open my own small guesthouse by the beach, where guests feel like part of a family.'
          ],
          qs: [
            ['How did Minh get his first job?', ['He saw an advert online.', 'His uncle offered it to him.', 'A teacher recommended him.'], 1, '“My uncle … offered me a job”.'],
            ['What mistake did Minh make on his first day?', ['He booked a taxi to the wrong place.', 'He gave a guest the wrong room.', 'He arrived late for work.'], 0, 'Đặt taxi ra bến xe buýt thay vì sân bay.', 2],
            ['How did the guest react?', ['She complained to his uncle.', 'She was very angry.', 'She was kind about it.'], 2, '“She just laughed and said that everyone makes mistakes.”'],
            ['Who helped Minh with his speaking?', ['a guest from Australia', 'his uncle’s wife', 'a university teacher'], 1, '“My uncle’s wife … helped me practise speaking”.'],
            ['How long did Minh work at the hotel the first time?', ['three months', 'six months', 'one year'], 2, '“I stayed for a whole year.”'],
            ['What does Minh want to do in the future?', ['work in a big hotel', 'open a guesthouse', 'teach English'], 1, '“open my own small guesthouse by the beach”.'],
            ['What is the main idea of the passage?', ['Minh explains how a summer job changed his life.', 'Minh says students should not go to university.', 'Minh describes the problems of hotel work.'], 0, 'Cả bài kể công việc hè đã thay đổi Minh.']
          ] }
      ] },
      { k: 'listening', mins: 25, plays: 2, parts: [
        { type: 'mcq', title: 'Part 1', note: 'You will hear five short recordings. Listen twice and choose A, B or C (1–5).',
          items: [
            { audio: 'Woman: How much was your new schoolbag, Tom? Man: It was two hundred and fifty thousand dong. The black one was three hundred thousand, but I chose the blue one because it was cheaper.', q: 'How much did Tom pay for his schoolbag?', opts: ['205,000 dong', '250,000 dong', '300,000 dong'], a: 1, ex: '“It was two hundred and fifty thousand dong.”' },
            { audio: 'Man: What would you like to drink? Woman: I usually have coffee, but it’s late, so I’ll have a cup of green tea, please. No sugar, thanks.', q: 'What does the woman want?', opts: ['coffee with sugar', 'green tea without sugar', 'green tea with sugar'], a: 1, ex: '“a cup of green tea … No sugar”.' },
            { audio: 'Woman: Good morning. I’d like to see the doctor today. Man: Let me see. There’s an appointment at ten fifteen, or one at eleven forty. Woman: Ten fifteen is too early for me. I’ll take the later one.', q: 'When is the woman’s appointment?', opts: ['10.15', '11.14', '11.40'], a: 2, ex: '“I’ll take the later one” = 11.40.' },
            { audio: 'Man: Hi Lan, when is the school trip? Woman: It was on the fifth of May, but the teacher moved it to the fifteenth because of the weather.', q: 'When is the school trip?', opts: ['5 May', '15 May', '25 May'], a: 1, ex: '“moved it to the fifteenth”.' },
            { audio: 'Girl: Mum, can I go to the cinema with Mai on Saturday? Mother: You can go on Saturday afternoon, but you must be home by six for Grandma’s birthday dinner.', q: 'Why must the girl be home by six?', opts: ['She has homework.', 'There is a family dinner.', 'The cinema closes.'], a: 1, ex: '“for Grandma’s birthday dinner”.' }
          ] },
        { type: 'mcq', title: 'Part 2', note: 'You will hear five short conversations. Listen twice and choose A, B or C (6–10).',
          items: [
            { audio: 'Man: Where shall we meet before the concert? Woman: Not at the bus stop, it’s too busy. Let’s meet in front of the bookshop opposite the theatre. Man: OK, see you there.', q: 'Where will they meet?', opts: ['at the bus stop', 'in front of the bookshop', 'inside the theatre'], a: 1, ex: '“in front of the bookshop opposite the theatre”.' },
            { audio: 'Woman: Which T-shirt do you like? Man: The one with stripes is nice, but I prefer the plain white one. It goes with everything.', q: 'Which T-shirt does the man prefer?', opts: ['the striped one', 'the plain white one', 'the one with a picture'], a: 1, ex: '“I prefer the plain white one”.' },
            { audio: 'Man: Are you ready to order? Woman: Yes, a bowl of pho and a lemon juice, please. Man: Sorry, we don’t have any lemons today. Woman: Then an orange juice, please.', q: 'What does the woman order?', opts: ['pho and lemon juice', 'pho and orange juice', 'rice and orange juice'], a: 1, ex: 'Hết chanh → đổi sang nước cam.' },
            { audio: 'Man: Is it still raining outside? Woman: No, it stopped ten minutes ago, but it’s very windy now. Take your jacket.', q: 'What is the weather like now?', opts: ['rainy', 'windy', 'sunny'], a: 1, ex: '“it’s very windy now”.' },
            { audio: 'Woman: I need some eggs for the cake. Man: How many would you like? Woman: Twelve, please. Oh, wait, make it eighteen. I’m making two cakes.', q: 'How many eggs does the woman buy?', opts: ['12', '18', '20'], a: 1, ex: '“make it eighteen”.' }
          ] },
        { type: 'fill', title: 'Part 3', note: 'You will hear a phone conversation. Listen twice and complete the form (11–15). Write NO MORE THAN THREE WORDS and/or a NUMBER.',
          audio: 'Woman: Good morning, Sunshine Language Centre. Man: Hello, I’d like some information about your summer English course for teenagers. Woman: Of course. The course starts on the eighth of July and lasts four weeks. Man: How much does it cost? Woman: It’s two million five hundred thousand dong for the whole course. Man: And how many students are there in each class? Woman: No more than fourteen. Man: Good. What do students need to bring? Woman: Just a notebook. We give them the textbook. Man: And when can my son do the placement test? Woman: He can come any day this week, but Friday is best, because the teachers are free in the afternoon. Man: Great, thank you.',
          formTitle: 'SUMMER ENGLISH COURSE', given: [['Start date', '8 July']],
          form: [
            ['Length of course', ['4', 'four', '4 weeks', 'four weeks'], '“lasts four weeks”.', '', 'weeks'],
            ['Price', ['2500000', '2,500,000', '2.500.000', '2 500 000', '2.5 million', '2,5 million', '2 million 500 thousand', 'two million five hundred thousand'], '“two million five hundred thousand dong”.', '', 'dong'],
            ['Maximum students per class', ['14', 'fourteen'], '“No more than fourteen”.'],
            ['Students must bring', ['notebook', 'a notebook'], '“Just a notebook.”', 'a'],
            ['Best day for placement test', ['friday', 'on friday'], '“Friday is best”.']
          ] },
        { type: 'mcq1', title: 'Part 4', note: 'You will hear a longer conversation between Hoa and Nam. Listen twice and choose A, B or C (16–20).',
          audio: 'Hoa: Hi Nam, are we still going to the picnic at West Lake on Sunday? Nam: Yes, but Minh can’t come. He has to visit his grandparents. Hoa: That’s a pity. Who’s bringing the food? Nam: I’ll bring sandwiches and fruit. Can you bring something to drink? Hoa: Sure, I’ll bring lemonade. I made some yesterday, and it’s better than the drinks in the shop. Nam: Great. How are you getting there? Hoa: I was going to cycle, but my bike is broken, so I’ll take the bus. Nam: OK, let’s meet at the lake gate at half past nine. Hoa: Can we make it ten? The first bus on Sunday is quite late. Nam: No problem. And if it rains, we can go to the museum instead. Hoa: Good idea.',
          qs: [
            ['Why can’t Minh come to the picnic?', ['He is ill.', 'He is visiting his grandparents.', 'He has to work.'], 1, '“He has to visit his grandparents.”'],
            ['What will Hoa bring?', ['sandwiches', 'fruit', 'lemonade'], 2, '“I’ll bring lemonade.”'],
            ['Why will Hoa take the bus?', ['Her bike is broken.', 'It is cheaper.', 'The lake is far away.'], 0, '“my bike is broken”.'],
            ['What time will they meet?', ['9.00', '9.30', '10.00'], 2, '“Can we make it ten?” – “No problem.”'],
            ['What will they do if it rains?', ['stay at home', 'go to the museum', 'go to the cinema'], 1, '“we can go to the museum instead”.']
          ] },
        { type: 'fill', title: 'Part 5', note: 'You will hear a teacher talking about sports day. Listen twice and complete the notes (21–25). Write NO MORE THAN THREE WORDS and/or a NUMBER.',
          audio: 'Good morning, everyone. Here is some information about next week’s sports day. It will be on Thursday, the twelfth of November, at the city stadium, not at school this year. Each class will wear a different colour, and our class will wear green, so please bring your green T-shirt on the day. There will be six events, including running, football and tug of war. Each team has eight students. We will meet at the school gate at seven fifteen, and the bus will leave at seven thirty, so please don’t be late. Lunch is free, but please bring a bottle of water. The winning class will get a trip to the water park. Good luck, everyone!',
          formTitle: 'SCHOOL SPORTS DAY', given: [['Date', 'Thursday 12 November']],
          form: [
            ['Place', ['city stadium', 'the city stadium', 'stadium', 'at the city stadium'], '“at the city stadium”.'],
            ['Class colour', ['green'], '“our class will wear green”.'],
            ['Students in each team', ['8', 'eight'], '“Each team has eight students.”'],
            ['Bus leaves at', ['7.30', '7:30', '730', 'seven thirty', '7.30 am', '7:30 am', '7.30am'], '“the bus will leave at seven thirty”.', '', 'a.m.'],
            ['Prize', ['water park', 'the water park', 'a trip to the water park'], '“a trip to the water park”.', 'a trip to the']
          ] }
      ] },
      { k: 'writing', mins: 35, parts: [
        { type: 'build', title: 'Part 1', note: 'Use the words to make complete sentences. You can change the words, but DO NOT change their order.',
          items: [
            ['My brother/ often/ play/ football/ his friends/ weekend.', 'My brother often plays football with his friends at the weekend.'],
            ['We/ not/ go/ beach/ last summer/ because/ it/ rain/ a lot.', 'We didn’t go to the beach last summer because it rained a lot.'],
            ['She/ be/ interested/ learn/ new languages.', 'She is interested in learning new languages.'],
            ['How long/ it/ take/ you/ get/ school/ every day?', 'How long does it take you to get to school every day?'],
            ['This/ be/ best/ film/ I/ ever/ see.', 'This is the best film I have ever seen.']
          ] },
        { type: 'write', title: 'Part 2', min: 35, prompt: 'Your friend invited you to dinner at their house on Saturday, but you cannot go. Write a note to your friend. In your note, you should: thank your friend for the invitation; explain why you cannot go; suggest another day to meet. Write at least 35 words.',
          checks: ['Cảm ơn lời mời', 'Giải thích lý do không đi được', 'Đề xuất ngày khác', 'Có lời chào và ký tên', 'Đủ 35 từ'],
          sample: 'Hi Lan,\n\nThank you so much for inviting me to dinner on Saturday. I’m really sorry, but I can’t come because I have to visit my grandparents in Nam Dinh this weekend. Are you free next Wednesday evening? We could go out for pizza together.\n\nSee you soon,\nHa' },
        { type: 'write', title: 'Part 3', min: 40, prompt: 'You have just moved to a new house. Write an email to your English friend, Alex. In your email, you should: describe your new house; say what you like most about it; invite Alex to visit. Write at least 40 words.',
          checks: ['Mô tả ngôi nhà mới', 'Nói điều thích nhất', 'Mời bạn đến chơi', 'Mở đầu và kết thư phù hợp', 'Đủ 40 từ'],
          sample: 'Hi Alex,\n\nGuess what? My family has just moved to a new house! It’s bigger than our old flat and has three bedrooms, a small kitchen and a garden. What I like most is my bedroom, because it has a big window and I can see the river.\n\nWould you like to come and visit me next month? We can play badminton in the garden.\n\nBest wishes,\nMinh' }
      ] }
    ]
  });
})(window.App);
