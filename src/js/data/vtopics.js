/* Bộ sưu tập từ vựng theo Topic. Nội dung tự biên soạn: định nghĩa và ví dụ viết riêng cho The Tutors.
   Mỗi từ: [từ, loại từ, phiên âm, hình (emoji), nghĩa tiếng Anh, nghĩa tiếng Việt, cấp độ, trái nghĩa, đồng nghĩa, ví dụ] */
(function (A) {
  A.VTOPICS = [
    { id: 'job', name: 'Applying for a job', vi: 'Xin việc', level: 'B2', c1: '#DBEAFE', c2: '#EFF6FF', art: ['💼', '📄', '🤝'], words: [
      ['cover letter', 'n', '/ˈkʌvə ˌletə/', '✉️', 'a short letter you send with your CV to explain why you want the job', 'thư xin việc', 'B2', '', 'application letter', 'Keep your cover letter to one page and mention the job title.'],
      ['shortlist', 'v', '/ˈʃɔːtlɪst/', '📋', 'to choose a small group of candidates from all the applicants', 'đưa vào danh sách rút gọn', 'C1', 'reject', 'select, pick out', 'Only five people were shortlisted for an interview.'],
      ['interview', 'n', '/ˈɪntəvjuː/', '🗣️', 'a formal meeting where an employer asks you questions about yourself', 'buổi phỏng vấn', 'B1', '', 'meeting', 'I prepared answers to common questions before my interview.'],
      ['candidate', 'n', '/ˈkændɪdət/', '🧑‍💼', 'a person who is applying for a job', 'ứng viên', 'B2', 'employer', 'applicant', 'The company is looking for a candidate with good English.'],
      ['qualification', 'n', '/ˌkwɒlɪfɪˈkeɪʃn/', '🎓', 'a certificate or degree that shows you have the right skills', 'bằng cấp', 'B2', '', 'certificate, degree', 'You need a teaching qualification for this position.'],
      ['experience', 'n', '/ɪkˈspɪəriəns/', '🛠️', 'knowledge and skills you get from doing a job over time', 'kinh nghiệm', 'B1', 'inexperience', 'background, practice', 'She has three years of experience in sales.'],
      ['salary', 'n', '/ˈsæləri/', '💰', 'the fixed amount of money you are paid for your work, usually monthly', 'lương', 'B1', '', 'pay, wage', 'The salary is good, but the working hours are long.'],
      ['hire', 'v', '/ˈhaɪə/', '✅', 'to give someone a job', 'tuyển dụng, thuê', 'B2', 'fire, dismiss', 'employ, take on', 'The café plans to hire two more waiters this summer.'],
      ['deadline', 'n', '/ˈdedlaɪn/', '⏰', 'the last day or time when something must be done', 'hạn chót', 'B1', '', 'time limit', 'The deadline for applications is 30 June.'],
      ['reference', 'n', '/ˈrefrəns/', '📝', 'a letter from a former teacher or boss about your character and work', 'thư giới thiệu', 'B2', '', 'recommendation', 'My old manager agreed to write me a reference.']
    ] },
    { id: 'school', name: 'At school and university', vi: 'Trường học', level: 'A2', c1: '#FEF3C7', c2: '#FFFBEB', art: ['🎓', '📚', '✏️'], words: [
      ['subject', 'n', '/ˈsʌbdʒɪkt/', '📘', 'an area of knowledge that you study at school', 'môn học', 'A2', '', 'course', 'My favourite subject is geography.'],
      ['timetable', 'n', '/ˈtaɪmteɪbl/', '🗓️', 'a list that shows when each class happens', 'thời khóa biểu', 'A2', '', 'schedule', 'Check the timetable to see when maths starts.'],
      ['homework', 'n', '/ˈhəʊmwɜːk/', '📓', 'work that a teacher gives you to do at home', 'bài tập về nhà', 'A1', '', 'assignment', 'I always finish my homework before dinner.'],
      ['exam', 'n', '/ɪɡˈzæm/', '📝', 'a formal test of what you know', 'kỳ thi', 'A2', '', 'test', 'We have an English exam next Monday.'],
      ['pass', 'v', '/pɑːs/', '✅', 'to succeed in an exam or test', 'thi đỗ', 'A2', 'fail', 'succeed', 'He studied hard and passed all his exams.'],
      ['graduate', 'v', '/ˈɡrædʒueɪt/', '🎓', 'to finish your studies at a university and get a degree', 'tốt nghiệp', 'B1', 'drop out', 'finish, complete', 'She graduated from Hue University in 2023.'],
      ['lecture', 'n', '/ˈlektʃə/', '👩‍🏫', 'a long talk on a subject given to students at a university', 'bài giảng', 'B1', '', 'talk, lesson', 'The history lecture lasted two hours.'],
      ['scholarship', 'n', '/ˈskɒləʃɪp/', '🏅', 'money given to a good student to help pay for their studies', 'học bổng', 'B2', '', 'grant, award', 'He won a scholarship to study in Australia.'],
      ['classmate', 'n', '/ˈklɑːsmeɪt/', '🧑‍🤝‍🧑', 'a person in the same class as you', 'bạn cùng lớp', 'A2', '', 'schoolmate', 'I still meet my old classmates every year.'],
      ['library', 'n', '/ˈlaɪbrəri/', '🏛️', 'a place where you can read or borrow books', 'thư viện', 'A1', '', '', 'The library is quiet, so I study there.']
    ] },
    { id: 'money', name: 'Money', vi: 'Tiền bạc', level: 'B1', c1: '#DCFCE7', c2: '#F0FDF4', art: ['💵', '🏦', '🪙'], words: [
      ['save', 'v', '/seɪv/', '🐷', 'to keep money so that you can use it later', 'tiết kiệm', 'A2', 'spend, waste', 'put aside', 'I save a little money every month for a trip.'],
      ['afford', 'v', '/əˈfɔːd/', '🛒', 'to have enough money to pay for something', 'có đủ tiền mua', 'B1', '', 'manage to pay', 'We can\'t afford a new car this year.'],
      ['budget', 'n', '/ˈbʌdʒɪt/', '📊', 'a plan of how much money you will spend', 'ngân sách', 'B1', '', 'spending plan', 'Our budget for the party is two million dong.'],
      ['loan', 'n', '/ləʊn/', '🏦', 'money that you borrow and must pay back', 'khoản vay', 'B1', '', 'borrowed money', 'He took out a loan to open a small shop.'],
      ['cash', 'n', '/kæʃ/', '💵', 'money in coins or notes, not a card', 'tiền mặt', 'A2', '', 'notes and coins', 'Some street sellers only accept cash.'],
      ['discount', 'n', '/ˈdɪskaʊnt/', '🏷️', 'an amount taken off the normal price', 'giảm giá', 'B1', 'surcharge', 'reduction', 'Students get a ten per cent discount here.'],
      ['earn', 'v', '/ɜːn/', '💼', 'to get money for the work you do', 'kiếm (tiền)', 'B1', 'spend', 'make, receive', 'She earns extra money by teaching online.'],
      ['receipt', 'n', '/rɪˈsiːt/', '🧾', 'a piece of paper that shows you have paid', 'biên lai (giấy xác nhận đã trả tiền)', 'B1', '', 'proof of purchase', 'Keep the receipt in case you need to return it.'],
      ['wealthy', 'adj', '/ˈwelθi/', '💎', 'having a lot of money', 'giàu có', 'B2', 'poor', 'rich, well-off', 'Only wealthy families could buy a house there.']
    ] },
    { id: 'tech', name: 'Computers', vi: 'Máy tính', level: 'B2', c1: '#E0E7FF', c2: '#EEF2FF', art: ['💻', '🖱️', '⌨️'], words: [
      ['download', 'v', '/ˌdaʊnˈləʊd/', '⬇️', 'to copy a file from the internet to your device', 'tải xuống', 'A2', 'upload', 'save', 'Download the app to watch the lessons offline.'],
      ['password', 'n', '/ˈpɑːswɜːd/', '🔑', 'a secret word you type to use an account', 'mật khẩu', 'A2', '', 'passcode', 'Never share your password with anyone.'],
      ['device', 'n', '/dɪˈvaɪs/', '📱', 'a machine or tool made for a special purpose, like a phone', 'thiết bị', 'B1', '', 'gadget', 'You can study on any device: phone, tablet or laptop.'],
      ['software', 'n', '/ˈsɒftweə/', '🧩', 'programs that tell a computer what to do', 'phần mềm', 'B1', 'hardware', 'program, application', 'The school bought new software for the language lab.'],
      ['update', 'v', '/ʌpˈdeɪt/', '🔄', 'to add the newest changes or information to something', 'cập nhật', 'B1', '', 'upgrade, refresh', 'Update your phone to fix the problem.'],
      ['crash', 'v', '/kræʃ/', '💥', '(of a computer) to stop working suddenly', 'bị treo, sập', 'B2', 'run smoothly', 'break down, freeze', 'My laptop crashed and I lost my essay.'],
      ['back up', 'phr v', '/ˌbæk ˈʌp/', '💾', 'to make a copy of files so you do not lose them', 'sao lưu', 'B2', 'delete', 'copy, save', 'Back up your photos before you reset the phone.'],
      ['secure', 'adj', '/sɪˈkjʊə/', '🔒', 'safe from attack or danger', 'an toàn, bảo mật', 'B2', 'vulnerable', 'safe, protected', 'Use a secure network when you pay online.'],
      ['user-friendly', 'adj', '/ˌjuːzə ˈfrendli/', '👍', 'easy for people to use or understand', 'dễ sử dụng', 'B2', 'complicated', 'easy to use', 'The new website is much more user-friendly.']
    ] },
    { id: 'travel', name: 'Travelling', vi: 'Du lịch', level: 'A2', c1: '#FFE4E6', c2: '#FFF1F2', art: ['✈️', '🧳', '🗺️'], words: [
      ['luggage', 'n', '/ˈlʌɡɪdʒ/', '🧳', 'the bags you take with you when you travel', 'hành lý', 'A2', '', 'baggage', 'You can take one piece of luggage on the plane.'],
      ['passport', 'n', '/ˈpɑːspɔːt/', '🛂', 'an official document you need to travel to other countries', 'hộ chiếu', 'A2', '', '', 'Don\'t forget your passport at the hotel!'],
      ['book', 'v', '/bʊk/', '📅', 'to arrange to have a seat, room or ticket in advance', 'đặt (vé, phòng)', 'A2', 'cancel', 'reserve', 'We booked a room near the beach.'],
      ['delay', 'n', '/dɪˈleɪ/', '⏳', 'a time when something is late', 'sự chậm trễ', 'B1', '', 'hold-up', 'There was a two-hour delay because of the storm.'],
      ['destination', 'n', '/ˌdestɪˈneɪʃn/', '📍', 'the place where you are going', 'điểm đến', 'B1', 'starting point', 'end point', 'Da Lat is a popular destination for couples.'],
      ['sightseeing', 'n', '/ˈsaɪtsiːɪŋ/', '📸', 'visiting interesting places as a tourist', 'tham quan', 'A2', '', 'touring', 'We spent the morning sightseeing in the old town.'],
      ['souvenir', 'n', '/ˌsuːvəˈnɪə/', '🎁', 'something you buy to remember a place you visited', 'quà lưu niệm', 'B1', '', 'memento', 'I bought a small lantern as a souvenir.'],
      ['crowded', 'adj', '/ˈkraʊdɪd/', '👥', 'full of people', 'đông đúc', 'A2', 'empty, quiet', 'busy, packed', 'The beach is very crowded at weekends.'],
      ['journey', 'n', '/ˈdʒɜːni/', '🛤️', 'the act of travelling from one place to another', 'chuyến đi, hành trình', 'A2', '', 'trip', 'The train journey from Hanoi to Hue takes about 13 hours.'],
      ['abroad', 'adv', '/əˈbrɔːd/', '🌏', 'in or to a foreign country', 'ở nước ngoài', 'B1', 'at home', 'overseas', 'She wants to study abroad after university.']
    ] },
    { id: 'animals', name: 'Animals', vi: 'Động vật', level: 'A2', c1: '#FFEDD5', c2: '#FFF7ED', art: ['🦊', '🐘', '🐦'], words: [
      ['pet', 'n', '/pet/', '🐶', 'an animal you keep at home for company', 'thú cưng', 'A1', 'wild animal', '', 'Do you have any pets?'],
      ['wild', 'adj', '/waɪld/', '🐅', 'living in nature, not looked after by people', 'hoang dã', 'A2', 'tame, domestic', 'untamed', 'Tigers are wild animals.'],
      ['feed', 'v', '/fiːd/', '🥣', 'to give food to a person or animal', 'cho ăn', 'A2', 'starve', 'nourish', 'I feed the cat twice a day.'],
      ['endangered', 'adj', '/ɪnˈdeɪndʒəd/', '🐼', 'at risk of disappearing from the world', 'có nguy cơ tuyệt chủng', 'B2', 'common', 'threatened', 'The saola is an endangered animal in Vietnam.'],
      ['habitat', 'n', '/ˈhæbɪtæt/', '🌳', 'the natural home of an animal or plant', 'môi trường sống', 'B2', '', 'home, environment', 'Cutting down forests destroys many habitats.'],
      ['farm', 'n', '/fɑːm/', '🐄', 'land used for growing crops or keeping animals', 'trang trại', 'A1', '', 'ranch', 'My grandparents keep ducks on their farm.'],
      ['hunt', 'v', '/hʌnt/', '🏹', 'to chase and kill animals for food or sport', 'săn bắt', 'B1', 'protect', 'chase', 'Owls hunt at night.'],
      ['protect', 'v', '/prəˈtekt/', '🛡️', 'to keep someone or something safe', 'bảo vệ', 'B1', 'harm, endanger', 'defend, guard', 'Laws should protect rare birds.']
    ] },
    { id: 'health', name: 'Health and fitness', vi: 'Sức khỏe', level: 'B1', c1: '#CCFBF1', c2: '#F0FDFA', art: ['🏃', '🥗', '❤️'], words: [
      ['healthy', 'adj', '/ˈhelθi/', '🥗', 'good for your body; not ill', 'khỏe mạnh, lành mạnh', 'A2', 'unhealthy', 'fit, well', 'Eating fruit every day is a healthy habit.'],
      ['exercise', 'n', '/ˈeksəsaɪz/', '🏋️', 'physical activity to keep your body strong', 'việc tập thể dục', 'A2', '', 'workout, training', 'Thirty minutes of exercise a day is enough.'],
      ['symptom', 'n', '/ˈsɪmptəm/', '🤒', 'a sign that you have an illness', 'triệu chứng', 'B2', '', 'sign', 'A high temperature is a common symptom of flu.'],
      ['recover', 'v', '/rɪˈkʌvə/', '🩹', 'to become well again after being ill or hurt', 'hồi phục', 'B1', 'worsen', 'get better, heal', 'It took him two weeks to recover from the cold.'],
      ['diet', 'n', '/ˈdaɪət/', '🍎', 'the food you usually eat', 'chế độ ăn', 'B1', '', 'eating habits', 'A balanced diet includes vegetables and protein.'],
      ['stress', 'n', '/stres/', '😣', 'a feeling of worry caused by problems', 'căng thẳng', 'B1', 'relaxation', 'pressure, tension', 'Exams can cause a lot of stress.'],
      ['prescription', 'n', '/prɪˈskrɪpʃn/', '💊', 'a note from a doctor saying what medicine you need', 'đơn thuốc', 'B2', '', '', 'The doctor gave me a prescription for my cough.'],
      ['injury', 'n', '/ˈɪndʒəri/', '🦵', 'damage to the body, for example in an accident', 'chấn thương', 'B1', '', 'wound', 'He missed the match because of a knee injury.']
    ] },
    { id: 'env', name: 'The environment', vi: 'Môi trường', level: 'B2', c1: '#D9F99D', c2: '#F7FEE7', art: ['🌍', '♻️', '🌱'], words: [
      ['pollution', 'n', '/pəˈluːʃn/', '🏭', 'damage to air, water or land by harmful substances', 'ô nhiễm', 'B1', '', 'contamination', 'Air pollution is serious in big cities.'],
      ['recycle', 'v', '/ˌriːˈsaɪkl/', '♻️', 'to treat used things so they can be used again', 'tái chế', 'B1', 'throw away', 'reuse', 'We recycle paper, cans and plastic bottles.'],
      ['climate change', 'n', '/ˈklaɪmət tʃeɪndʒ/', '🌡️', 'long-term changes in the Earth\'s weather and temperature', 'biến đổi khí hậu', 'B2', '', 'global warming', 'Climate change is causing more floods in the Mekong Delta.'],
      ['renewable', 'adj', '/rɪˈnjuːəbl/', '☀️', '(of energy) coming from sources that never run out, like sun or wind', 'tái tạo', 'B2', 'non-renewable', 'sustainable, green', 'Vietnam is investing in renewable energy.'],
      ['waste', 'n', '/weɪst/', '🗑️', 'things that are thrown away because they are no longer useful', 'rác thải', 'B1', '', 'rubbish, garbage', 'Restaurants produce a lot of food waste.'],
      ['reduce', 'v', '/rɪˈdjuːs/', '📉', 'to make something smaller in amount', 'giảm', 'B1', 'increase', 'cut, lower', 'Bring your own bag to reduce plastic use.'],
      ['flood', 'n', '/flʌd/', '🌊', 'a large amount of water covering land that is usually dry', 'lũ lụt', 'B1', 'drought', 'deluge', 'The flood damaged hundreds of homes.'],
      ['eco-friendly', 'adj', '/ˌiːkəʊ ˈfrendli/', '🌱', 'not harmful to the environment', 'thân thiện với môi trường', 'B2', 'harmful', 'green', 'Bamboo straws are an eco-friendly choice.']
    ] },
    { id: 'food', name: 'Food and cooking', vi: 'Ẩm thực', level: 'A2', c1: '#FEE2E2', c2: '#FEF2F2', art: ['🍜', '🥢', '🍳'], words: [
      ['recipe', 'n', '/ˈresəpi/', '📖', 'instructions for cooking a dish', 'công thức nấu ăn', 'B1', '', 'instructions', 'My mother\'s recipe for spring rolls is a secret.'],
      ['ingredient', 'n', '/ɪnˈɡriːdiənt/', '🧄', 'one of the foods you use to make a dish', 'nguyên liệu', 'B1', '', 'component', 'Fish sauce is a key ingredient in Vietnamese food.'],
      ['spicy', 'adj', '/ˈspaɪsi/', '🌶️', 'having a strong hot taste', 'cay', 'A2', 'mild', 'hot', 'Hue beef noodle soup is quite spicy.'],
      ['boil', 'v', '/bɔɪl/', '♨️', 'to cook something in very hot water', 'luộc, đun sôi', 'A2', 'freeze', '', 'Boil the eggs for eight minutes.'],
      ['fry', 'v', '/fraɪ/', '🍳', 'to cook food in hot oil', 'chiên, rán', 'A2', '', 'sauté', 'She fried some fish for lunch.'],
      ['delicious', 'adj', '/dɪˈlɪʃəs/', '😋', 'tasting very good', 'ngon', 'A2', 'tasteless', 'tasty', 'The street food in Saigon is delicious.'],
      ['vegetarian', 'n', '/ˌvedʒəˈteəriən/', '🥦', 'a person who does not eat meat or fish', 'người ăn chay', 'B1', 'meat eater', '', 'Many restaurants now have dishes for vegetarians.'],
      ['portion', 'n', '/ˈpɔːʃn/', '🍽️', 'the amount of food for one person', 'khẩu phần', 'B2', '', 'serving', 'The portions in this restaurant are huge.']
    ] },
    { id: 'net', name: 'Communication and the Internet', vi: 'Giao tiếp & Internet', level: 'B2', c1: '#F3E8FF', c2: '#FAF5FF', art: ['💬', '🌐', '📶'], words: [
      ['social media', 'n', '/ˌsəʊʃl ˈmiːdiə/', '📱', 'websites and apps that let people share content and talk online', 'mạng xã hội', 'B1', '', 'social networks', 'Teenagers spend hours on social media every day.'],
      ['post', 'v', '/pəʊst/', '📤', 'to put a message or picture online', 'đăng (bài)', 'B1', 'delete', 'share, upload', 'He posted photos of his trip.'],
      ['follower', 'n', '/ˈfɒləʊə/', '👥', 'someone who chooses to see your posts online', 'người theo dõi', 'B1', '', 'fan, subscriber', 'Her cooking channel has 50,000 followers.'],
      ['reliable', 'adj', '/rɪˈlaɪəbl/', '✔️', 'that you can trust', 'đáng tin cậy', 'B2', 'unreliable', 'trustworthy, dependable', 'Wikipedia is not always a reliable source.'],
      ['fake news', 'n', '/ˌfeɪk ˈnjuːz/', '🚫', 'false stories that look like real news', 'tin giả', 'B2', 'facts', 'misinformation', 'Check the source so that you don’t share fake news.'],
      ['privacy', 'n', '/ˈprɪvəsi/', '🙈', 'the right to keep your personal life secret', 'quyền riêng tư', 'B2', 'publicity', 'confidentiality', 'Change your settings to protect your privacy.'],
      ['connect', 'v', '/kəˈnekt/', '🔗', 'to join or link people or things together', 'kết nối', 'B1', 'disconnect', 'link, join', 'Video calls help families connect across countries.'],
      ['addicted', 'adj', '/əˈdɪktɪd/', '🔁', 'unable to stop doing something', 'nghiện', 'B2', '', 'hooked', 'Some children are addicted to online games.'],
      ['face-to-face', 'adj', '/ˌfeɪs tə ˈfeɪs/', '🧑‍🤝‍🧑', 'in person, not by phone or online', 'trực tiếp, gặp mặt', 'B2', 'online, remote', 'in person', 'I prefer face-to-face conversations to texting.']
    ] }
  ];
  A.vtopic = (id) => A.VTOPICS.find((t) => t.id === id);
  A.POS = { n: 'n', v: 'v', adj: 'adj', adv: 'adv', 'phr v': 'phr v' };
})(window.App);
