/* Khóa nền A1–A2, Buổi 1 "Hello, I'm Hana. Are you Ben?": BẢN THỬ, chuyển từ handout khoa1-buoi-01 (31/12/2026). Chưa nối vào app.
   Câu hỏi, đáp án, lời audio lấy nguyên từ handout. `ma` = số bài trong handout. TT, KHEN, HET, NOI, câu hỏi trước khi nói và câu dừng hỏi ghi "viết thêm" trong kịch bản video là người soạn viết, chờ Academic duyệt.
   goiY = gợi ý theo tầng, ẩn mặc định. mau = file nghe bài mẫu, chỉ hiện sau khi học viên làm xong. thi = không có chỗ soạn bài. */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  const F = 'assets/toeic/nen-b1/', K = F + 'k1b1-', CB = 'Chưa biết';
  const BA = { title: 'Ba người mới học tiếng Anh', text: ['Hana Ito, chủ quán cà phê: “Hello. I’m Hana.” Tôi nghe được số, nhưng hay nhầm five (5) với nine (9).', 'Marco Silva, nhân viên khách sạn: “Hi! I’m Marco.” Tôi muốn chào khách và hỏi tên khách bằng tiếng Anh.', 'Karim Nasser, sinh viên: “Hi, I’m Karim.” Tôi biết một ít từ, nhưng ngại nói vì sợ sai.'] };
  const BA2 = { title: 'Ba người khác', text: ['Nina Kim, y tá: “Hi. I’m Nina.” Tôi hay nhầm thứ Ba với thứ Năm.', 'Leo Costa, tài xế: “Hello! I’m Leo.” Tôi muốn hỏi tên khách đi xe bằng tiếng Anh.', 'Yuki Mori, người bán bánh: “Hi, I’m Yuki.” Tôi ngại nói vì sợ sai.'] };
  const L2 = 'Laura: Hello. I’m Laura. What’s your name? Daniel: Hi, Laura. My name is Daniel. Laura: Nice to meet you, Daniel. Daniel: Nice to meet you. Laura: You’re in Room 3. Daniel: Thank you. Laura: Bye, Daniel! See you on Monday. Daniel: Goodbye.';
  const L3 = 'Clerk: Hello. Are you Emma Brown? Guest: No, I’m not. I’m Emma Clark. Clerk: Sorry, Ms. Clark! Guest: Am I in Room 5? Clerk: No, you aren’t. You’re in Room 9. Guest: Room 9. Thank you.';
  const L17 = 'Barista: Hello! Omar: Hi. A coffee, please. Barista: OK. What’s your name? Omar: I’m Omar. Barista: Thank you, Omar. You’re number 7. Barista: Number 7! Are you Omar? Omar: Yes, I am. Barista: Your coffee. Omar: Thank you. Goodbye. Barista: Bye! See you tomorrow.';
  const N2 = { audio: K + '02.mp3', script: L2 }, N3 = { audio: K + '03.mp3', script: L3 }, N17 = { audio: K + '17.mp3', script: L17 };
  const TIN = { title: 'Tin nhắn của Laura Bell', text: ['Hello, Karim! I’m Laura Bell, your English teacher. Welcome! You’re in my class.', 'You’re in Room 8. It is a small room, next to Room 7.', 'Class days: Monday and Thursday. My number: 555-0173.', 'See you on Monday!'] };
  const mc = (ma, p, opts, a, ex, them) => Object.assign({ kind: 'mc', ma, p, opts, a, ex }, them);
  const dien = (ma, p, s, a, acc, ex, them) => Object.assign({ kind: 'fill', ma, p, s, blanks: [[a, acc, []]], ex }, them);
  const vai = (ma, nguoi, script, so, q, nghia, them) => Object.assign({ kind: 'pic', type: 'Đóng vai', nho: 1, ma, thi: 1, p: 'Nghe ' + nguoi + ' nói, rồi bấm Bắt đầu và trả lời', instr: 'Bạn nói: ' + nghia, pics: [], audio: K + so + '.mp3', script, q, prep: 0, lim: 12, mau: K + so + '-mau.mp3', checks: ['Nói đủ câu, không bỏ I’m', 'Người nghe hiểu được tên và số'] }, them);
  A.COURSE_SESSIONS['toeic-nen'] = [
    { id: 'nens1', no: 1, free: '1', title: 'Hello, I’m Hana. Are you Ben?', sub: 'Chào, nói tên, hỏi tên và hẹn gặp lại', mins: 120,
      focus: [['Chào hỏi', 'Nói tên mình và hỏi tên người khác'], ['I am, you are', 'Nói phải, nói không phải và hỏi'], ['Số và thứ', 'Nghe số phòng, hẹn ngày gặp lại']],
      parts: [
        { key: 'minitest', name: 'Mini-test', title: 'Bạn đã biết gì?', mins: 3, doan: 'Câu nào bạn chưa làm đúng thì lát nữa mình học kỹ.', tips: [],
          pages: [
            mc('Bài 0-1, câu 1', 'Lần đầu gặp một người, bạn nói gì?', ['See you tomorrow.', 'Nice to meet you.', CB], 1, 'Nice to meet you nghĩa là rất vui được gặp bạn. Bạn sẽ học câu này ở phần Từ chào hỏi.', { instr: 'Sai không sao. Cuối bài bạn sẽ gặp lại các ý này. Nếu chưa biết, bạn chọn “Chưa biết” nhé.' }),
            mc('Bài 0-1, câu 2', 'Tôi là Daniel.', ['I’m', 'I', CB], 0, 'Tiếng Anh cần am. Nói đủ là I am, nói ngắn là I’m. Bạn sẽ học trong video I am, you are.', { s: '___ Daniel.' }),
            mc('Bài 0-1, câu 3', 'Từ nào hợp với chỗ trống?', ['Am', 'Are', CB], 1, 'You đi với are. Bạn sẽ học trong video I am, you are.', { s: '___ you Rosa?' }),
            mc('Bài 0-1, câu 4', 'Số 8 là từ nào?', ['eight', 'five', CB], 0, 'Eight là 8, còn five là 5. Bạn sẽ học trong video Số và thứ.'),
            mc('Bài 0-1, câu 5', 'Thứ Năm là từ nào?', ['Tuesday', 'Thursday', CB], 1, 'Thursday là thứ Năm, còn Tuesday là thứ Ba. Bạn sẽ học trong video Số và thứ.'),
            mc('Bài 0-1, câu 6', 'Trả lời thế nào cho đúng?', ['I’m', 'I am', CB], 1, 'Sau yes, bạn phải nói đủ: I am. Bạn sẽ học trong video I am, you are.', { s: '“Are you Anna?” “Yes, ___.”' })
          ] },
        { key: 'reading', name: 'Khởi động', title: 'Ba người mới học, giống bạn', mins: 5, tips: [],
          pages: [
            mc('Bài 1-1, câu 1', 'Ai nói đầu tiên trong đoạn ghi âm?', ['Karim', 'Hana', 'Marco'], 1, 'Câu đầu là “Hello. I’m Hana.” Sau I’m là tên người nói.', { passage: BA, audio: K + '01.mp3', script: 'Hello. I’m Hana. Hi! I’m Marco. Hi, I’m Karim.' }),
            mc('Bài 1-1, câu 2', 'Ai hay nhầm số 5 với số 9?', ['Hana', 'Marco', 'Karim'], 0, 'Hana hay nhầm five với nine. Lát nữa bạn sẽ tập phân biệt hai số này.', { passage: BA, para: 0 }),
            mc('Bài 1-1, câu 3', 'Ai muốn hỏi tên khách?', ['Karim', 'Hana', 'Marco'], 2, 'Marco làm ở khách sạn, nên cần chào và hỏi tên khách.', { passage: BA, para: 1 }),
            { kind: 'mw', ma: 'Bài 1-2', mau: K + '01b.mp3', p: 'Bạn giống ai nhất? Vì sao?', sit: 'Bạn viết 3 câu theo mẫu, chỉ cần thay tên rồi chọn một lý do. Ví dụ: I’m Emma. I’m like Marco. I meet guests at work. (Tôi là Emma. Tôi giống Marco. Tôi gặp khách ở chỗ làm.)', goiY: ['Câu 3 giống Hana: I mix up five and nine. (Tôi hay nhầm five với nine.) Giống Marco: I meet guests at work. (Tôi gặp khách ở chỗ làm.) Giống Karim: I’m shy. (Tôi ngại nói.)', 'like Marco: giống Marco · guest: khách · work: chỗ làm · shy: ngại, nhút nhát'],
              boxes: [['Câu 1', 'I’m … (Tôi là …)', 2, 6, 'I’m Sofia.'], ['Câu 2', 'I’m like … (Tôi giống …)', 3, 8, 'I’m like Karim.'], ['Câu 3', 'Chọn một lý do: I mix up five and nine. / I meet guests at work. / I’m shy.', 2, 12, 'I’m shy.']], checks: ['Có đủ 3 câu, cuối câu có dấu chấm', 'Tên người viết hoa chữ đầu', 'Đọc to được cả 3 câu'] }
          ] },
        { key: 'vocab', name: 'Từ chào hỏi', title: 'Tám cách nói để chào hỏi', mins: 12, tips: ['Nhìn ảnh, đọc hai câu tiếng Anh. Câu sau giúp bạn hiểu câu trước.'],
          pages: [
            { kind: 'cards', ma: 'Phần 2', instr: 'Nhìn ảnh, nghe và đọc theo 2 lần, đoán nghĩa rồi bấm vào thẻ để xem', audio: K + 'tu-1-4.mp3', items: [
              ['hello', 'xin chào. Chào Anna! Chào Ben! Hello và hi đều là xin chào.', 'Hello, Anna! Hi, Ben!', F + 'hello.jpg', '/heˈloʊ/'],
              ['name', 'tên. Tên tôi là Anna. Tôi là Anna.', 'My name is Anna. I’m Anna.', F + 'name.jpg', '/neɪm/'],
              ['nice to meet you', 'rất vui được gặp bạn. Chào, tôi là Ben. Rất vui được gặp bạn. Câu này nói khi gặp lần đầu.', 'Hi, I’m Ben. Nice to meet you.', F + 'nice-to-meet-you.jpg', '/ˌnaɪs tə ˈmiːt ju/'],
              ['thank you', 'cảm ơn. Cảm ơn bạn! Cảm ơn vì ly cà phê.', 'Thank you! Thanks for the coffee.', F + 'thank-you.jpg', '/ˈθæŋk ju/']] },
            { kind: 'cards', ma: 'Phần 2', instr: 'Bốn cách nói còn lại: nghe, đọc theo, đoán nghĩa rồi bấm vào thẻ để xem', audio: K + 'tu-5-8.mp3', items: [
              ['please', 'làm ơn (khi xin, khi gọi món). Cho tôi một cà phê ạ. Một cà phê.', 'A coffee, please. One coffee.', F + 'please.jpg', '/pliːz/'],
              ['sorry', 'xin lỗi. Xin lỗi! Tôi đến muộn.', 'Sorry! I’m late.', F + 'sorry.jpg', '/ˈsɑːri/'],
              ['goodbye', 'tạm biệt. Tạm biệt Anna! Tạm biệt Ben! Bye là cách nói ngắn.', 'Goodbye, Anna! Bye, Ben!', F + 'goodbye.jpg', '/ˌɡʊdˈbaɪ/'],
              ['see you tomorrow', 'hẹn gặp bạn ngày mai. Hôm nay là thứ Hai. Hẹn gặp bạn ngày mai, thứ Ba.', 'Today is Monday. See you tomorrow, on Tuesday.', F + 'see-you-tomorrow.jpg', '/ˌsiː ju təˈmɑːroʊ/']] },
            { kind: 'match', ma: 'Bài 2-1, câu 1 đến 4', p: 'Mỗi câu dùng khi nào?', pairs: [['Hello.', 'khi gặp ai đó'], ['My name is Ben.', 'khi nói tên mình'], ['Nice to meet you.', 'khi gặp ai đó lần đầu'], ['Thank you.', 'khi người khác giúp mình']], ro: [1, 3, 0, 2], ex: 'Hello và hi dùng khi gặp. Name là tên. Nice to meet you chỉ nói ở lần gặp đầu tiên. Thank you là cảm ơn.' },
            { kind: 'match', ma: 'Bài 2-1, câu 5 đến 8', p: 'Mỗi câu dùng khi nào?', pairs: [['A coffee, please.', 'khi gọi món'], ['Sorry.', 'khi mình làm sai'], ['Goodbye.', 'khi ra về'], ['See you tomorrow.', 'khi hẹn ngày mai gặp lại']], ro: [2, 0, 3, 1], ex: 'Please làm câu xin lịch sự hơn. Sorry là xin lỗi. Goodbye, bye là tạm biệt. Tomorrow là ngày mai.' },
            mc('Bài 2-2, câu 1', 'Người kia nói câu này, bạn đáp thế nào?', ['Hi, Rosa. I’m Ben.', 'Goodbye, Rosa.', 'Thank you, Rosa.'], 0, 'Người ta chào và nói tên, nên bạn chào lại và nói tên mình.', { s: '“Hello! I’m Rosa.”' }),
            mc('Bài 2-2, câu 2', 'Người kia nói câu này, bạn đáp thế nào?', ['See you tomorrow.', 'A tea, please.', 'Nice to meet you.'], 2, 'Hai người mới gặp nhau nói cùng một câu này với nhau.', { s: '“Nice to meet you.”' }),
            mc('Bài 2-2, câu 3', 'Người ta đưa cà phê cho bạn. Bạn nói gì?', ['Hello.', 'Thank you.', 'Sorry.'], 1, 'Người ta đưa cà phê cho bạn, nên bạn nói cảm ơn.', { s: '“Your coffee.”' }),
            mc('Bài 2-2, câu 4', 'Người kia nói câu này, bạn đáp thế nào?', ['My name is Ben.', 'Please.', 'Goodbye.'], 2, 'Bye là tạm biệt, nên bạn đáp goodbye hoặc bye.', { s: '“Bye! See you on Friday.”' })
          ] },
        { key: 'listening', name: 'Nghe hai cuộc', title: 'Ở lớp học và ở khách sạn', mins: 12, tips: ['Đọc câu hỏi trước khi nghe. Nghe 2 lần, chưa cần hiểu hết.'],
          pages: [
            mc('Bài 3-1, câu 1', 'Người phụ nữ tên là gì?', ['Anna', 'Laura', 'Rosa'], 1, 'Cô ấy nói “I’m Laura”.', { ...N2, instr: 'Cuộc 1: ngày đầu ở lớp. Bạn đọc câu hỏi trước, rồi nghe 2 lần.', goiY: ['Bạn nghe câu đầu tiên. Tên đứng ngay sau I’m.'] }),
            mc('Bài 3-1, câu 2', 'Daniel ở phòng số mấy?', ['3', '10', '6'], 0, 'Laura nói “You’re in Room 3”. Three là 3.', { ...N2, goiY: ['Bạn chờ nghe từ Room. Số phòng đứng ngay sau đó.'] }),
            mc('Bài 3-1, câu 3', 'Họ gặp lại nhau hôm nào?', ['Friday', 'Sunday', 'Monday'], 2, 'Laura nói “See you on Monday”. Monday là thứ Hai.', { ...N2, goiY: ['Bạn nghe câu gần cuối, sau See you on.'] }),
            mc('Bài 3-2, câu 1', 'Tên của khách là gì?', ['Emma Brown', 'Emma Clark', 'Emma Black'], 1, 'Khách nói “No, I’m not. I’m Emma Clark”. Emma Brown là tên nhân viên hỏi nhầm.', { ...N3, instr: 'Cuộc 2: ở quầy khách sạn. Bạn đọc câu hỏi trước, rồi nghe 2 lần.', goiY: ['Nhân viên hỏi một tên trước. Bạn nghe xem khách nói yes hay no.'] }),
            mc('Bài 3-2, câu 2', 'Khách ở phòng số mấy?', ['9', '5', '1'], 0, 'Nhân viên nói “You’re in Room 9”. Room 5 là phòng khách hỏi.', { ...N3, goiY: ['Bạn sẽ nghe hai số phòng. Bạn chọn số mà nhân viên nói.'] }),
            { kind: 'fill', ma: 'Bài 3-3', p: 'Nghe lại và điền từ. Có 5 từ, bạn dùng 4 từ', ...N3, s: '1. {{1}} you Emma Brown?\n2. No, I’m {{2}}.\n3. {{3}} in Room 9.\n4. Room 9. {{4}} you.', blanks: [['Are', [], ['Sorry']], ['not', [], []], ['You’re', ['You are'], []], ['Thank', [], []]], goiY: ['Câu 1 là câu hỏi. Câu 4 là lời cảm ơn.'], ex: 'Câu hỏi với you bắt đầu bằng are. Not là không. You’re là cách nói ngắn của you are. Thank you là cảm ơn.' },
            { kind: 'passage', ma: 'Phần 3, đọc theo 1', plain: 1, title: 'Đọc theo cuộc 1: ngày đầu ở lớp', p: 'Bạn nghe lại và đọc to theo từng câu.', audio: K + '02.mp3', script: L2, text: ['| Người nói | Câu |\n| Laura | Hello. I’m Laura. What’s your name? |\n| Daniel | Hi, Laura. My name is Daniel. |\n| Laura | Nice to meet you, Daniel. |\n| Daniel | Nice to meet you. |\n| Laura | You’re in Room 3. |\n| Daniel | Thank you. |\n| Laura | Bye, Daniel! See you on Monday. |\n| Daniel | Goodbye. |'] },
            { kind: 'passage', ma: 'Phần 3, đọc theo 2', plain: 1, title: 'Đọc theo cuộc 2: ở quầy khách sạn', p: 'Bạn nghe lại và đọc to theo từng câu. Clerk là nhân viên quầy, guest là khách. Ms. đứng trước họ của phụ nữ.', audio: K + '03.mp3', script: L3, text: ['| Người nói | Câu |\n| Clerk | Hello. Are you Emma Brown? |\n| Guest | No, I’m not. I’m Emma Clark. |\n| Clerk | Sorry, Ms. Clark! |\n| Guest | Am I in Room 5? |\n| Clerk | No, you aren’t. You’re in Room 9. |\n| Guest | Room 9. Thank you. |'] },
            mc('Bài 3-4, hỏi trước khi nói', 'Bạn sẽ đóng vai khách, tên là Emma Clark. Nhân viên nói trước. Bạn làm gì?', ['Đọc to cả hai vai', 'Nghe nhân viên nói xong, rồi nói câu của khách', 'Chỉ nghe, không cần nói'], 1, 'Bạn nghe một câu của nhân viên, rồi nói câu của khách hiện trên màn hình.', { type: 'Trước khi nói' }),
            vai('Bài 3-4, câu 1', 'nhân viên', 'Hello. Are you Emma Brown?', '04a', 'No, I’m not. I’m Emma Clark.', 'Không phải. Tôi là Emma Clark.', { sample: 'No, I’m not. I’m Emma Clark.', pics: [F + 'khach-san.jpg'], alt: ['Nhân viên khách sạn đưa thẻ phòng cho khách ở quầy'], checks: ['Có đủ I’m not và I’m', 'Nghe rõ tên Emma Clark'] }),
            vai('Bài 3-4, câu 2', 'nhân viên', 'Sorry, Ms. Clark!', '04b', 'Am I in Room 5?', 'Tôi ở phòng 5 phải không?', { sample: 'Am I in Room 5?', checks: ['Câu bắt đầu bằng Am I', 'Nghe rõ số phòng'] }),
            vai('Bài 3-4, câu 3', 'nhân viên', 'No, you aren’t. You’re in Room 9.', '04c', 'Room 9. Thank you.', 'Phòng 9. Cảm ơn.', { sample: 'Room 9. Thank you.', checks: ['Nghe rõ số 9', 'Có nói cảm ơn'] })
          ] },
        { key: 'video', name: 'I am, you are', title: 'Nói tên mình và hỏi người khác', mins: 7, tips: [],
          pages: [
            { kind: 'tvideo', fast: true, ma: 'Phần 4', p: 'I am và you are', instr: 'Bé Cam giảng từng bước và dừng lại hỏi bạn. Trả lời sai thì bạn nghe giải thích, rồi làm một câu tương tự.', src: 'assets/toeic/be-nen-b1-am.mp4',
              segs: [
                { id: 'a1', name: 'Hai người gặp nhau lần đầu', note: 'I am Ben. I am Laura. You are Rosa. You are in Room 3.', from: 0, to: 25.8,
                  ask: { kind: 'mc', p: 'You đi với từ nào?', opts: ['am', 'are', 'in'], a: 1, ex: 'I đi với am, you đi với are.' }, goOk: 'a1a', goNo: 'a1b' },
                { id: 'a1a', name: 'I đi với am, you đi với are', note: 'I am, you are.', from: 25.8, to: 33.24, next: 'a2' },
                { id: 'a1b', name: 'Xem lại từ đứng sau You', note: 'You are Rosa. Am chỉ đi với I.', from: 33.24, to: 41.96, next: 'a2' },
                { id: 'a2', name: 'Nói tên mình', note: 'I am Ben. Nói ngắn: I’m Ben.', from: 41.96, to: 61.76,
                  ask: { kind: 'mc', p: 'Bạn muốn nói: Tôi là Daniel.', s: '___ Daniel.', opts: ['I', 'I’m', 'You'], a: 1, ex: 'Phải có am: I am Daniel, nói ngắn là I’m Daniel.' }, goOk: 'a2a', goNo: 'a2b' },
                { id: 'a2a', name: 'I’m Daniel', note: 'I am Daniel. I’m Daniel.', from: 61.76, to: 68.28, next: 'a3' },
                { id: 'a2b', name: 'Câu này cần có am', note: 'Sau I phải có am: I’m Daniel.', from: 68.28, to: 75.76, next: 'a3' },
                { id: 'a3', name: 'Nói với người kia: You are', note: 'You are in Room 3. Nói ngắn: You’re in Room 3.', from: 75.76, to: 97.88,
                  ask: { kind: 'mc', p: 'Bạn muốn nói với người kia: Bạn ở phòng 6.', s: '___ in Room 6.', opts: ['You’re', 'You', 'I'], a: 0, ex: 'Phải có are: You are in Room 6, nói ngắn là You’re.' }, goOk: 'a3a', goNo: 'a3b' },
                { id: 'a3a', name: 'You’re in Room 6', note: 'You đi với are: You’re in Room 6.', from: 97.88, to: 103, next: 'a4' },
                { id: 'a3b', name: 'Sau You phải có are', note: 'Nói về người kia thì dùng You, và sau You có are: You’re in Room 6.', from: 103, to: 114.8, next: 'a4' },
                { id: 'a4', name: 'Nói không phải: thêm not', note: 'I’m Ellen. → I’m not Ellen.', from: 114.8, to: 138.56,
                  ask: { kind: 'mc', p: 'Bạn muốn nói: Tôi không phải là Diana.', opts: ['I not Diana.', 'I aren’t Diana.', 'I’m not Diana.'], a: 2, ex: 'I đi với am: I am not, nói ngắn là I’m not.' }, goOk: 'a4a', goNo: 'a4b' },
                { id: 'a4a', name: 'I’m not Diana', note: 'Giữ I’m, rồi thêm not.', from: 138.56, to: 143.24, next: 'a4m' },
                { id: 'a4b', name: 'Giữ I’m, rồi thêm not', note: 'I not Diana thiếu am. Are chỉ đi với You. Câu đúng: I’m not Diana.', from: 143.24, to: 154.84, next: 'a4m' },
                { id: 'a4m', name: 'Với you: You aren’t', note: 'You are not in Room 2. Nói ngắn: You aren’t in Room 2.', from: 154.84, to: 168.24,
                  ask: { kind: 'mc', p: 'Bạn muốn nói với người kia: Bạn không ở phòng 7.', opts: ['You aren’t in Room 7.', 'You not in Room 7.', 'You’m not in Room 7.'], a: 0, ex: 'You đi với are: You are not, nói ngắn là You aren’t.' }, goOk: 'a4c', goNo: 'a4d' },
                { id: 'a4c', name: 'You aren’t in Room 7', note: 'Có đủ are và not: You aren’t in Room 7.', from: 168.24, to: 173.6, next: 'a5' },
                { id: 'a4d', name: 'You đi với are, rồi thêm not', note: 'Am chỉ đi với I. Câu đúng: You aren’t in Room 7.', from: 173.6, to: 182.28, next: 'a5' },
                { id: 'a5', name: 'Hỏi: đưa are lên đầu', note: 'You are Ben. → Are you Ben?', from: 182.28, to: 205.8,
                  ask: { kind: 'mc', p: 'Bạn muốn hỏi: Bạn là Rosa phải không?', opts: ['You Rosa?', 'Are you Rosa?', 'Am you Rosa?'], a: 1, ex: 'Đưa are lên trước you: Are you Rosa?' }, goOk: 'a5a', goNo: 'a5b' },
                { id: 'a5a', name: 'Are you Rosa?', note: 'Are đứng đầu câu hỏi.', from: 205.8, to: 210, next: 'a6' },
                { id: 'a5b', name: 'Câu hỏi bắt đầu bằng Are', note: 'You đi với are, và câu hỏi thì are đứng đầu: Are you Rosa?', from: 210, to: 218.52, next: 'a6' },
                { id: 'a6', name: 'Trả lời khi người ta hỏi bạn', note: 'Are you in Room 5? No, I’m not.', from: 218.52, to: 242.8,
                  ask: { kind: 'mc', p: 'Bạn đang ở phòng 4. Bạn trả lời thế nào?', s: '“Are you in Room 4?”', opts: ['Yes, I am.', 'Yes, I’m.', 'Yes, you are.'], a: 0, ex: 'Hỏi you thì đáp I. Sau yes nói đủ: I am.' }, goBy: ['a6a', 'a6b', 'a6c'] },
                { id: 'a6a', name: 'Yes, I am', note: 'Hỏi you, đáp I. Sau Yes nói đủ I am.', from: 242.8, to: 249.68, next: 'a6m' },
                { id: 'a6b', name: 'Sau Yes nói đủ I am', note: 'I’m chỉ dùng khi phía sau còn chữ. Câu dừng ở đó thì nói đủ: Yes, I am.', from: 249.68, to: 259.8, next: 'a6m' },
                { id: 'a6c', name: 'Người ta hỏi bạn, bạn đáp bằng I', note: 'Nói về mình thì dùng I: Yes, I am.', from: 259.8, to: 266.92, next: 'a6m' },
                { id: 'a6m', name: 'Hỏi về chính mình: Am I …?', note: 'Am I in Room 5? Yes, you are. / No, you aren’t.', from: 266.92, to: 294.48,
                  ask: { kind: 'mc', p: 'Bạn muốn hỏi: Tôi ở phòng 2 phải không?', opts: ['Are I in Room 2?', 'I am in Room 2?', 'Am I in Room 2?'], a: 2, ex: 'I đi với am, và câu hỏi thì am đứng đầu: Am I in Room 2?' }, goOk: 'a6d', goNo: 'a6e' },
                { id: 'a6d', name: 'Am I in Room 2?', note: 'Hỏi về mình thì bắt đầu bằng Am I.', from: 294.48, to: 300.64, next: 'a7' },
                { id: 'a6e', name: 'Hỏi về mình thì dùng Am I', note: 'I đi với am, câu hỏi thì am đứng đầu: Am I in Room 2?', from: 300.64, to: 308.44, next: 'a7' },
                { id: 'a7', name: 'Ba lỗi người Việt hay mắc', note: 'I’m Laura (đừng quên am). You’re in Room 3 (đừng quên are). I’m not Ben (dùng not, không dùng no).', from: 308.44, to: 337.24,
                  ask: { kind: 'mc', p: 'Câu nào đúng?', opts: ['I Rosa.', 'I’m no Rosa.', 'You aren’t in Room 9.'], a: 2, ex: 'I Rosa thiếu am. I’m no Rosa thì phải đổi no thành not.' }, goOk: 'a7a', goNo: 'a7b' },
                { id: 'a7a', name: 'Câu đúng có đủ are và not', note: 'You aren’t in Room 9.', from: 337.24, to: 341.72, next: 'a8' },
                { id: 'a7b', name: 'Soi lại ba câu', note: 'I’m Rosa. I’m not Rosa. You aren’t in Room 9.', from: 341.72, to: 350.12, next: 'a8' },
                { id: 'a8', name: 'Bốn điều cần nhớ', note: 'I am, you are. Nói không phải thì thêm not. Hỏi thì đưa are, am lên đầu. Trả lời: Yes, I am. / No, I’m not.', from: 350.12, to: 0 }
              ] }
          ] },
        { key: 'practice', name: 'Luyện I am, you are', title: 'Điền, sửa lỗi và viết câu của bạn', mins: 18, tips: [],
          pages: [
            { kind: 'passage', ma: 'Phần 4, đọc theo', plain: 1, title: 'Ba mẫu câu của bài', p: 'Bạn nghe và đọc theo từng câu. Khi nói, dùng câu ở cột Nói ngắn.', audio: K + '05.mp3', script: 'I am Laura. I’m Laura. You are in Room 3. You’re in Room 3. I am not Ellen. I’m not Ellen. You are not in Room 2. You aren’t in Room 2. Are you Ben? Yes, I am. Are you Ben? No, I’m not. Am I in Room 5? Yes, you are. Am I in Room 5? No, you aren’t.', text: ['| Kiểu câu | Viết đủ | Nói ngắn |\n| Nói tên | I am Laura. | I’m Laura. |\n| Nói với người kia | You are in Room 3. | You’re in Room 3. |\n| Không phải | I am not Ellen. | I’m not Ellen. |\n| Không ở | You are not in Room 2. | You aren’t in Room 2. |', '| Câu hỏi | Trả lời có | Trả lời không |\n| Are you Ben? | Yes, I am. | No, I’m not. |\n| Am I in Room 5? | Yes, you are. | No, you aren’t. |'] },
            dien('Bài 4-4, câu 1', 'Điền một hoặc hai từ. Dùng am, are, not', 'Hello. {{1}} Rosa. What’s your name?', 'I\'m', ['I am'], 'Nói tên mình: I’m + tên.', { instr: 'Ví dụ: ___ Hana. → I’m Hana.', goiY: ['Bạn đang nói tên mình. I đi với am.'] }),
            dien('Bài 4-4, câu 2', 'Điền một hoặc hai từ. Dùng am, are, not', 'Hi, Ben. {{1}} in my class.\n(Chào Ben. Bạn ở lớp tôi.)', 'You\'re', ['You are'], 'Nói với Ben nên dùng you: You’re in my class.', { goiY: ['Bạn đang nói với Ben. You đi với are.'] }),
            dien('Bài 4-4, câu 3', 'Điền một từ. Dùng am, are, not', '{{1}} you Ms. Lee?', 'Are', [], 'Câu hỏi với you: Are you …?', { goiY: ['Đây là câu hỏi, nên am hoặc are đứng đầu câu, viết hoa.'] }),
            dien('Bài 4-4, câu 4', 'Điền một từ. Dùng am, are, not', 'No, I’m {{1}}. I’m Ms. Sato.', 'not', [], 'Trả lời không: No, I’m not.', { goiY: ['Câu này cần từ có nghĩa là không.'] }),
            dien('Bài 4-4, câu 5', 'Điền một từ. Dùng am, are, not', '{{1}} I in Room 8?', 'Am', [], 'Câu hỏi với I: Am I …?', { goiY: ['Đây là câu hỏi, nên am hoặc are đứng đầu câu, viết hoa.'] }),
            dien('Bài 4-4, câu 6', 'Điền một hoặc hai từ. Dùng am, are, not', 'No, you {{1}}. You’re in Room 10.', 'aren\'t', ['are not'], 'Trả lời không với you: No, you aren’t.', { goiY: ['Câu này có No ở đầu, nên cần thêm not.'] }),
            dien('Bài 4-4, câu 7', 'Điền một từ. Dùng am, are, not', 'Are you Karim? Yes, I {{1}}.', 'am', [], 'Sau yes nói đủ: Yes, I am.', { goiY: ['I đi với từ nào? Sau yes, bạn viết đủ, không viết tắt.'] }),
            { kind: 'open', ma: 'Bài 4-5, câu 1', p: 'Câu này có một lỗi. Bạn viết lại cả câu nhé.', instr: 'Ví dụ: You Ben. → You’re Ben. (thiếu are)', s: 'I Sofia.', a: 'I\'m Sofia.', acc: ['I am Sofia.'], goiY: ['Sau I còn thiếu một từ.'], ex: 'Câu này thiếu am: I’m Sofia.' },
            { kind: 'open', ma: 'Bài 4-5, câu 2', p: 'Câu này có một lỗi. Bạn viết lại cả câu nhé.', s: 'You not in Room 1.', a: 'You aren\'t in Room 1.', acc: ['You are not in Room 1.', 'You\'re not in Room 1.'], goiY: ['Sau You còn thiếu một từ.'], ex: 'Câu này thiếu are: You aren’t in Room 1. Viết You’re not in Room 1 cũng đúng.' },
            { kind: 'open', ma: 'Bài 4-5, câu 3', p: 'Câu này có một lỗi. Bạn viết lại cả câu nhé.', s: 'You are Ms. Brown?', a: 'Are you Ms. Brown?', acc: [], goiY: ['Đây là câu hỏi. Bạn xem từ nào đứng đầu.'], ex: 'Câu hỏi thì đưa are lên đầu: Are you Ms. Brown? Cuối câu hỏi có dấu ?.' },
            { kind: 'open', ma: 'Bài 4-5, câu 4', p: 'Câu này có một lỗi. Bạn viết lại cả câu nhé.', s: 'Yes, I’m.', a: 'Yes, I am.', acc: [], goiY: ['Trong câu có một chỗ viết tắt. Câu trả lời dừng ở đó thì phải viết đủ.'], ex: 'Sau yes, bạn nói đủ: Yes, I am.' },
            { kind: 'mw', ma: 'Bài 4-6', p: 'Viết 3 câu của bạn', sit: 'Bạn viết theo mẫu, chỉ cần thay tên: nói tên bạn, nói bạn không phải là Ben, rồi hỏi một người có phải là Rosa không. Ví dụ: I’m Emma. I’m not Anna. Are you Marco? (Tôi là Emma. Tôi không phải là Anna. Bạn là Marco phải không?)', boxes: [['Câu 1', 'I’m … (Tôi là …)', 2, 6, 'I’m Sofia.'], ['Câu 2', 'I’m not … (Tôi không phải là …)', 3, 7, 'I’m not Ben.'], ['Câu 3', 'Are you …? (Bạn là … phải không?)', 3, 7, 'Are you Rosa?']], checks: ['Có I’m, có dấu ’', 'Có not', 'Câu hỏi bắt đầu bằng Are và có dấu ?', 'Tên viết hoa chữ đầu'] }
          ] },
        { key: 'video', name: 'Số và thứ', title: 'Số 0 đến 10, thứ trong tuần', mins: 6, tips: [],
          pages: [
            { kind: 'tvideo', fast: true, ma: 'Phần 5 và 6', p: 'Số 0 đến 10 và thứ trong tuần', instr: 'Bé Đào đọc, bạn đọc to theo. Video dừng lại hỏi bạn. Trả lời sai thì bạn nghe giải thích, rồi làm một câu tương tự.', src: 'assets/toeic/be-nen-b1-so.mp4',
              segs: [
                { id: 's1', name: 'Số từ 0 đến 10', note: 'zero, one, two, three, four, five, six, seven, eight, nine, ten.', from: 0, to: 38.44,
                  ask: { kind: 'mc', p: 'Bạn vừa nghe số mấy?', opts: ['6', '10', '7'], a: 2, ex: 'Seven là 7. Six là 6, ten là 10.' }, goOk: 's1a', goNo: 's1b' },
                { id: 's1a', name: 'Seven là 7', note: 'Seven có hai tiếng.', from: 38.44, to: 45.12, next: 's2' },
                { id: 's1b', name: 'Nghe lại ba số', note: '6 six, 7 seven, 10 ten.', from: 45.12, to: 56.56, next: 's2' },
                { id: 's2', name: 'Phân biệt five và nine', note: 'Five: răng trên chạm môi dưới. Nine: lưỡi chạm lợi trên. Đọc rõ cả âm cuối.', from: 56.56, to: 100.76,
                  ask: { kind: 'mc', p: 'Bạn vừa nghe phòng số mấy?', opts: ['Phòng 5', 'Phòng 9'], a: 1, ex: 'Room nine là phòng 9.' }, goOk: 's2a', goNo: 's2b' },
                { id: 's2a', name: 'Nine là 9', note: 'Room nine là phòng 9.', from: 100.76, to: 106.52, next: 's3' },
                { id: 's2b', name: 'Nghe lại hai số', note: 'Five là 5, nine là 9.', from: 106.52, to: 115.44, next: 's3' },
                { id: 's3', name: 'Oh trong số phòng', note: 'Room 416: four one six. Room 405: four oh five.', from: 115.44, to: 134.44,
                  ask: { kind: 'mc', p: 'Phòng 405 đọc là four oh five. Oh là số mấy?', opts: ['0', '1', '8'], a: 0, ex: 'Trong số phòng và số điện thoại, số 0 thường đọc là oh.' }, goOk: 's3a', goNo: 's3b' },
                { id: 's3a', name: 'Oh là số 0', note: 'Trong số phòng và số điện thoại, số 0 thường đọc là oh.', from: 134.44, to: 144.24, next: 's4' },
                { id: 's3b', name: 'So chữ với số', note: '4 four, 0 oh, 5 five.', from: 144.24, to: 157.96, next: 's4' },
                { id: 's4', name: 'Bảy thứ trong tuần', note: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Chữ d thứ nhất trong Wednesday không đọc.', from: 157.96, to: 203.68,
                  ask: { kind: 'mc', p: 'Thứ Ba là ngày nào?', opts: ['Thursday', 'Tuesday', 'Wednesday'], a: 1, ex: 'Tuesday là thứ Ba, Thursday là thứ Năm.' }, goOk: 's4a', goNo: 's4b' },
                { id: 's4a', name: 'Thứ Ba là Tuesday', note: 'Tuesday có âm đầu giống two, Thursday có âm đầu giống three.', from: 203.68, to: 213.28, next: 's5' },
                { id: 's4b', name: 'Tuesday và Thursday dễ nhầm', note: 'Monday thứ Hai, Tuesday thứ Ba, Wednesday thứ Tư, Thursday thứ Năm.', from: 213.28, to: 231.24, next: 's5' },
                { id: 's5', name: 'Cách viết tên thứ', note: 'See you on Monday. Today is Sunday.', from: 231.24, to: 246.36,
                  ask: { kind: 'mc', p: 'Thứ Sáu, cách viết nào đúng?', opts: ['Friday', 'friday', 'FriDay'], a: 0, ex: 'Chỉ viết hoa chữ đầu của thứ.' }, goOk: 's5a', goNo: 's5b' },
                { id: 's5a', name: 'Viết hoa chữ đầu', note: 'Tên thứ luôn viết hoa chữ đầu.', from: 246.36, to: 252.68, next: 's6' },
                { id: 's5b', name: 'Chỉ viết hoa chữ đầu', note: 'Friday: viết hoa chữ F, các chữ sau viết thường.', from: 252.68, to: 262.8, next: 's6' },
                { id: 's6', name: 'Hôm nay, ngày mai, cuối tuần', note: 'Today là hôm nay, tomorrow là ngày mai, the weekend là cuối tuần.', from: 262.8, to: 289.12,
                  ask: { kind: 'mc', p: 'Ngày mai là thứ mấy?', s: 'Today is Tuesday. Tomorrow is ___.', opts: ['Monday', 'Wednesday', 'Thursday'], a: 1, ex: 'Sau Tuesday là Wednesday.' }, goOk: 's6a', goNo: 's6b' },
                { id: 's6a', name: 'Sau Tuesday là Wednesday', note: 'Today is Tuesday. Tomorrow is Wednesday.', from: 289.12, to: 295.04, next: 's7' },
                { id: 's6b', name: 'Đếm thêm một ngày', note: 'Sau Tuesday (thứ Ba) là Wednesday (thứ Tư).', from: 295.04, to: 303.04, next: 's7' },
                { id: 's7', name: 'Nhắc lại về số và thứ', note: 'Oh là số 0. Đọc rõ âm cuối của five, nine. Tên thứ viết hoa chữ đầu.', from: 303.04, to: 0 }
              ] }
          ] },
        { key: 'practice', name: 'Luyện số và thứ', title: 'Nghe số phòng, nghe ngày hẹn', mins: 16, tips: [],
          pages: [
            { kind: 'passage', ma: 'Phần 5, đọc theo', plain: 1, title: 'Số 0 đến 10', p: 'Mỗi số đọc 2 lần, bạn đọc theo.', audio: K + '06.mp3', script: 'zero, one, two, three, four, five, six, seven, eight, nine, ten. Mỗi số 2 lần.', text: ['| Số | Chữ | Đọc |\n| 0 | zero | /ˈzɪroʊ/ |\n| 1 | one | /wʌn/ |\n| 2 | two | /tuː/ |\n| 3 | three | /θriː/ |\n| 4 | four | /fɔːr/ |\n| 5 | five | /faɪv/ |\n| 6 | six | /sɪks/ |\n| 7 | seven | /ˈsevən/ |\n| 8 | eight | /eɪt/ |\n| 9 | nine | /naɪn/ |\n| 10 | ten | /ten/ |'] },
            mc('Bài 5-1, câu 1', 'Bạn nghe số mấy?', ['9', '5', '4'], 1, 'Five mở đầu bằng /f/ và kết thúc bằng /v/. Nine mở đầu và kết thúc bằng /n/.', { audio: K + '07-1.mp3', script: 'five' }),
            mc('Bài 5-1, câu 2', 'Bạn nghe số mấy?', ['3', '2', '10'], 0, 'Three có âm /iː/ dài. Two đọc là /tuː/.', { audio: K + '07-2.mp3', script: 'three' }),
            mc('Bài 5-1, câu 3', 'Bạn nghe số mấy?', ['6', '8', '1'], 1, 'Eight đọc /eɪt/: có âm /t/ ở cuối, chữ gh không đọc.', { audio: K + '07-3.mp3', script: 'eight' }),
            mc('Bài 5-1, câu 4', 'Bạn nghe số mấy?', ['5', '7', '9'], 2, 'Nine có âm /n/ ở cuối.', { audio: K + '07-4.mp3', script: 'nine' }),
            mc('Bài 5-1, câu 5', 'Bạn nghe số mấy?', ['6', '10', '7'], 2, 'Seven có hai phần: se-ven.', { audio: K + '07-5.mp3', script: 'seven' }),
            dien('Bài 5-2, câu 1', 'Nghe và viết số bằng chữ số', 'Room {{1}}', '416', ['4 1 6'], '“Room four one six.” Số phòng đọc từng số.', { instr: 'Ví dụ: nghe “Room two, oh, one” thì viết 201', audio: K + '08-1.mp3', script: 'Room four one six.', goiY: ['Bạn viết từng số một, theo thứ tự nghe được.'] }),
            dien('Bài 5-2, câu 2', 'Nghe và viết số bằng chữ số', 'Room {{1}}', '903', ['9 0 3'], '“Room nine oh three.” Oh là số 0.', { audio: K + '08-2.mp3', script: 'Room nine oh three.', goiY: ['Nghe oh thì viết 0.'] }),
            dien('Bài 5-2, câu 3', 'Nghe và viết số điện thoại', 'My number is {{1}}.', '555-0128', ['5550128', '555 0128', '5 5 5 0 1 2 8'], '“Five five five, oh one two eight.”', { audio: K + '08-3.mp3', script: 'My number is five five five, oh one two eight.', goiY: ['Có 7 chữ số, ba số đầu giống nhau.'] }),
            dien('Bài 5-3, câu 1', 'Viết số tiếp theo bằng chữ', 'two, three, {{1}}', 'four', [], '2, 3, 4. Four có chữ u.', { instr: 'Ví dụ: zero, one, two.' }),
            dien('Bài 5-3, câu 2', 'Viết số tiếp theo bằng chữ', 'four, five, {{1}}', 'six', [], '4, 5, 6.'),
            dien('Bài 5-3, câu 3', 'Viết số tiếp theo bằng chữ', 'ten, nine, {{1}}', 'eight', [], 'Đếm lùi: 10, 9, 8. Eight có gh.'),
            dien('Bài 5-3, câu 4', 'Viết số tiếp theo bằng chữ', 'two, four, six, eight, {{1}}', 'ten', [], 'Đếm cách 2 số: 2, 4, 6, 8, 10.'),
            { kind: 'passage', ma: 'Phần 6, đọc theo', plain: 1, title: 'Bảy thứ trong tuần', p: 'Mỗi thứ đọc 2 lần, bạn đọc theo. Phần đầu của từ đọc mạnh hơn.', audio: K + '09.mp3', script: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Mỗi thứ 2 lần.', text: ['| Tiếng Anh | Đọc | Nghĩa |\n| Monday | /ˈmʌndeɪ/ | Thứ Hai |\n| Tuesday | /ˈtuːzdeɪ/ | Thứ Ba |\n| Wednesday | /ˈwenzdeɪ/ | Thứ Tư |\n| Thursday | /ˈθɜːrzdeɪ/ | Thứ Năm |\n| Friday | /ˈfraɪdeɪ/ | Thứ Sáu |\n| Saturday | /ˈsætərdeɪ/ | Thứ Bảy |\n| Sunday | /ˈsʌndeɪ/ | Chủ Nhật |'] },
            mc('Bài 6-2, câu 1', 'Nghe và chọn ngày', ['Tuesday', 'Thursday', 'Saturday'], 1, '“See you on Thursday.” Thursday bắt đầu bằng âm /θ/, đặt lưỡi giữa hai răng.', { audio: K + '10-1.mp3', script: 'See you on Thursday.' }),
            mc('Bài 6-2, câu 2', 'Nghe và chọn ngày', ['Saturday', 'Sunday', 'Monday'], 0, '“Today is Saturday.” Saturday là thứ Bảy.', { audio: K + '10-2.mp3', script: 'Today is Saturday.' }),
            mc('Bài 6-2, câu 3', 'Nghe và chọn ngày', ['Friday', 'Wednesday', 'Tuesday'], 2, '“Are you free on Tuesday?” Free là rảnh.', { audio: K + '10-3.mp3', script: 'Are you free on Tuesday?' }),
            dien('Bài 6-3, câu 1', 'Điền thứ còn thiếu', 'Monday, Tuesday, {{1}}', 'Wednesday', [], 'Sau thứ Ba là thứ Tư. Nhớ chữ d đầu khi viết.', { instr: 'Ví dụ: Sunday, Monday, Tuesday', goiY: ['Từ này có chữ d không đọc nhưng phải viết.'] }),
            dien('Bài 6-3, câu 2', 'Điền thứ còn thiếu', 'Today is Thursday. Tomorrow is {{1}}.', 'Friday', [], 'Sau thứ Năm là thứ Sáu.', { goiY: ['Tomorrow là ngày mai, nên đếm thêm một ngày.'] }),
            dien('Bài 6-3, câu 3', 'Điền thứ còn thiếu', 'Today is Friday. Tomorrow is {{1}}.', 'Saturday', [], 'Sau thứ Sáu là thứ Bảy.', { goiY: ['Tomorrow là ngày mai, nên đếm thêm một ngày.'] }),
            dien('Bài 6-3, câu 4', 'Điền thứ còn thiếu', 'The weekend: Saturday and {{1}}', 'Sunday', [], 'Cuối tuần là thứ Bảy và Chủ Nhật.')
          ] },
        { key: 'speaking', name: 'Phát âm', title: 'Ba âm: /h/, /aɪ/, /iː/', mins: 10, tips: ['Đọc cả âm cuối: fi-v, ni-n, mee-t, plea-z.'],
          pages: [
            { kind: 'passage', ma: 'Phần 7', plain: 1, title: 'Ba âm của buổi này', p: 'Bạn nghe và đọc theo từng từ.', audio: K + '11.mp3', script: 'hello, house, hotel. five, nine, my. three, meet, tea.', text: ['| Âm | Cách đọc | Từ |\n| /h/ | Thở nhẹ ra, giống h tiếng Việt | hello, house, hotel |\n| /aɪ/ | Từ a trượt sang i, gần giống “ai” | five, nine, my |\n| /iː/ | i kéo dài, môi hơi cười | three, meet, tea |', 'Bạn nhớ đọc cả âm cuối. Người Việt hay bỏ âm cuối, nên five và nine nghe giống nhau. Hãy đọc: fi-v, ni-n, mee-t, plea-z.'] },
            mc('Bài 7-1, câu 1', 'Bạn nghe từ nào?', ['nine', 'five'], 0, 'Nine kết thúc bằng /n/, lưỡi chạm lợi trên.', { audio: K + '12-1.mp3', script: 'nine' }),
            mc('Bài 7-1, câu 2', 'Bạn nghe từ nào?', ['me', 'meet'], 1, 'Meet có âm /t/ ở cuối, bật nhẹ.', { audio: K + '12-2.mp3', script: 'meet' }),
            mc('Bài 7-1, câu 3', 'Bạn nghe từ nào?', ['nine', 'five'], 1, 'Five kết thúc bằng /v/, răng trên chạm môi dưới.', { audio: K + '12-3.mp3', script: 'five' }),
            { kind: 'cat', ma: 'Bài 7-2', p: 'Từ này có âm nào?', groups: [['/h/', ['hello', 'hotel']], ['/aɪ/', ['five', 'my']], ['/iː/', ['three', 'tea', 'please']]], goiY: ['Bạn đọc to từng từ, rồi so với ba từ mẫu: house, nine, meet.'], ex: 'Hello, hotel: h đọc rõ hơi. Five, my: chữ i, y đọc là /aɪ/. Three, tea, please: ee và ea đọc là /iː/.' },
            mc('Bài 7-3, hỏi trước khi nói', 'Bạn sắp đọc to 3 câu. Bạn làm thế nào?', ['Đọc thầm trong đầu', 'Bấm ghi âm, đọc to, rồi mới nghe bài mẫu', 'Nghe bài mẫu trước rồi mới đọc'], 1, 'Bạn bấm ghi âm và đọc to cả 3 câu. Xong rồi bạn mới nghe bài mẫu để so.', { type: 'Trước khi nói' }),
            { kind: 'speak', type: 'Đọc to', who: 'Đọc to', ma: 'Bài 7-3', instr: 'Bạn bấm ghi âm rồi đọc to 3 câu. Đọc rõ h trong Hana và âm cuối của nine, five.', q: '1. Hi, Hana. Nice to meet you. 2. I’m in Room nine. 3. Five teas, please.', lim: 40, thi: 1, mau: K + '13.mp3', checks: ['Nghe rõ h trong hi, Hana', 'Nghe rõ âm cuối của nine và five', 'Không thêm “ờ” sau please'], sample: 'Hi, Hana. Nice to meet you. I’m in Room nine. Five teas, please.' }
          ] },
        { key: 'speaking', name: 'Nói với bạn mới', title: 'Bạn gặp Laura ở lớp tiếng Anh', mins: 13, tips: ['Nghe người kia nói xong rồi mới đáp. Quên từ thì nói sorry và nói lại.'],
          pages: [
            mc('Bài 8-1, câu 1', 'Bạn muốn biết tên Laura. Bạn nói gì?', ['What’s your name?', 'I’m Laura.', 'Nice to meet you.'], 0, 'What’s your name? là Bạn tên gì?', { instr: 'Laura là người mới trong lớp tiếng Anh của bạn.' }),
            mc('Bài 8-1, câu 2', 'Laura hỏi câu này. Bạn ở phòng 2, bạn trả lời thế nào?', ['Yes, I am. Room 2.', 'No, I’m not. I’m in Room 2.', 'No, you aren’t. Room 2.'], 1, 'Không phải phòng 5 nên bạn trả lời No, I’m not, rồi nói phòng đúng.', { s: '“Are you in Room 5?”' }),
            mc('Bước 2, hỏi trước khi nói', 'Bạn sắp nói 4 câu. Chỗ có dấu … thì bạn làm gì?', ['Bỏ qua, không nói', 'Chờ xem câu mẫu rồi đọc', 'Tự nói nốt cho đủ câu'], 2, 'Bạn tự nói đủ cả câu trước. Xong rồi bạn mới xem câu mẫu.', { type: 'Trước khi nói' }),
            { kind: 'pic', type: 'Nói từng câu', nho: 1, ma: 'Bước 2', thi: 1, p: 'Nói từng câu của bạn, rồi mới xem câu mẫu', instr: 'Chào và nói tên, hỏi tên người kia, nói rất vui được gặp, rồi hẹn gặp lại.', pics: [F + 'lop-hoc.jpg'], alt: ['Hai người bắt tay nhau trong phòng'], q: '1. Hello. I’m …\n2. What’s …?\n3. Nice …\n4. See you …', prep: 0, lim: 40, mau: K + '14.mp3', checks: ['Có nói tên của mình', 'Có hỏi tên người kia', 'Có câu hẹn gặp lại'], sample: 'Hello. I’m Sofia. What’s your name? Nice to meet you. See you tomorrow. Bye!' },
            mc('Bài 8-2, hỏi trước khi nói', 'Bạn sắp nói chuyện với Laura. Chỗ có dấu … thì bạn nói gì?', ['Tên của Laura', 'Tên của bạn', 'Không nói gì'], 1, 'Laura nói một câu, bạn trả lời một câu. Chỗ có dấu … là tên của bạn.', { type: 'Trước khi nói' }),
            vai('Bài 8-2, câu 1', 'Laura', 'Hello. I’m Laura. What’s your name?', '15a', 'Hi, Laura. I’m …', 'Chào Laura. Tôi là … (tên của bạn)', { sample: 'Hi, Laura. I’m Sofia.', checks: ['Có chào Laura', 'Có I’m trước tên của mình'] }),
            vai('Bài 8-2, câu 2', 'Laura', 'Nice to meet you.', '15b', 'Nice to meet you.', 'Rất vui được gặp bạn.', { sample: 'Nice to meet you.', checks: ['Nghe rõ âm t trong meet'] }),
            vai('Bài 8-2, câu 3', 'Laura', 'Are you in Room 5?', '15c', 'No, I’m not. I’m in Room 2.', 'Không. Tôi ở phòng 2.', { sample: 'No, I’m not. I’m in Room 2.', checks: ['Có đủ I’m not', 'Có nói phòng 2'] }),
            vai('Bài 8-2, câu 4', 'Laura', 'OK. See you tomorrow!', '15d', 'See you tomorrow. Bye!', 'Hẹn gặp bạn ngày mai. Tạm biệt!', { sample: 'See you tomorrow. Bye!', checks: ['Có hẹn gặp lại', 'Có chào tạm biệt'] }),
            { kind: 'passage', ma: 'Bài 8-2, nghe cả cuộc', plain: 1, title: 'Nghe cả cuộc để so', p: 'Bạn nghe cả cuộc, rồi so với các câu mình vừa nói.', audio: K + '16.mp3', script: 'Laura: Hello. I’m Laura. What’s your name? You: Hi, Laura. I’m Sofia. Laura: Nice to meet you. You: Nice to meet you. Laura: Are you in Room 5? You: No, I’m not. I’m in Room 2. Laura: OK. See you tomorrow! You: See you tomorrow. Bye!', text: ['| Người nói | Câu |\n| Laura | Hello. I’m Laura. What’s your name? |\n| Bạn | Hi, Laura. I’m Sofia. |\n| Laura | Nice to meet you. |\n| Bạn | Nice to meet you. |\n| Laura | Are you in Room 5? |\n| Bạn | No, I’m not. I’m in Room 2. |\n| Laura | OK. See you tomorrow! |\n| Bạn | See you tomorrow. Bye! |'] }
          ] },
        { key: 'practice', name: 'Dùng cả buổi', title: 'Quán cà phê và tin nhắn', mins: 11, tips: [],
          pages: [
            mc('Bài 9-1, câu 1', 'Omar gọi gì?', ['một trà', 'một cà phê', 'hai cà phê'], 1, 'Omar nói “A coffee, please”. A là một.', { ...N17, instr: 'Barista là người pha cà phê. Bạn đọc câu hỏi trước, rồi nghe 2 lần.' }),
            mc('Bài 9-1, câu 2', 'Omar là số mấy?', ['5', '9', '7'], 2, 'Nhân viên nói “You’re number 7”. Number là số.', { ...N17, goiY: ['Bạn chờ nghe từ number.'] }),
            mc('Bài 9-1, câu 3', 'Hai người hẹn gặp lại khi nào?', ['ngày mai', 'cuối tuần', 'thứ Hai'], 0, 'Nhân viên nói “See you tomorrow”. Tomorrow là ngày mai.', { ...N17, goiY: ['Bạn nghe câu cuối cùng, sau See you.'] }),
            { kind: 'fill', ma: 'Bài 9-2', p: 'Nghe lại và điền từ. Có 6 từ, bạn dùng 5 từ', ...N17, s: '1. A coffee, {{1}}.\n2. What’s your {{2}}?\n3. {{3}} number 7.\n4. {{4}} you Omar?\n5. Yes, I {{5}}.', blanks: [['please', [], ['not']], ['name', [], []], ['You’re', ['You are'], []], ['Are', [], []], ['am', [], []]], goiY: ['Câu 1 là gọi món. Câu 4 là câu hỏi.'], ex: 'Gọi món thì thêm please. Hỏi tên: What’s your name? Nói với Omar nên dùng you: You’re. Câu hỏi: are đứng trước you. Sau yes nói đủ I am.' },
            { kind: 'passage', ma: 'Phần 9, đọc theo', plain: 1, title: 'Đọc theo cuộc nói chuyện ở quán', p: 'Bạn nghe lại và đọc to theo từng câu.', audio: K + '17.mp3', script: L17, text: ['| Người nói | Câu |\n| Barista | Hello! |\n| Omar | Hi. A coffee, please. |\n| Barista | OK. What’s your name? |\n| Omar | I’m Omar. |\n| Barista | Thank you, Omar. You’re number 7. |\n| Barista | Number 7! Are you Omar? |\n| Omar | Yes, I am. |\n| Barista | Your coffee. |\n| Omar | Thank you. Goodbye. |\n| Barista | Bye! See you tomorrow. |'] },
            mc('Bài 9-3, câu 1', 'Laura Bell là ai?', ['giáo viên', 'học viên', 'nhân viên khách sạn'], 0, '“Your English teacher” là giáo viên tiếng Anh của bạn.', { passage: TIN, para: 0, instr: 'Bạn đọc câu hỏi, rồi tìm đúng chỗ có tên, số, thứ. Không cần hiểu từng từ. your: của bạn · my: của tôi · class: lớp học · next to: bên cạnh' }),
            mc('Bài 9-3, câu 2', 'Lớp của Karim ở phòng nào?', ['Room 7', 'Room 5', 'Room 8'], 2, '“You’re in Room 8.” Room 7 là phòng bên cạnh.', { passage: TIN, para: 1 }),
            mc('Bài 9-3, câu 3', 'Lớp học vào những thứ nào?', ['Monday, Tuesday', 'Monday, Thursday', 'Tuesday, Thursday'], 1, '“Class days: Monday and Thursday” là thứ Hai và thứ Năm.', { passage: TIN, para: 2 }),
            { kind: 'fill', ma: 'Bài 9-4', p: 'Có 6 từ, bạn dùng 5 từ. Đọc cả câu rồi mới chọn', s: '1. “A tea, {{1}}.” “OK. One tea.”\n2. “What’s your {{2}}?” “I’m Rosa.”\n3. “Your coffee, Ben.” “Oh, {{3}}!”\n4. “Are you Anna?” “No, I’m not. I’m Laura.” “Oh, {{4}}, Laura.”\n5. Today is Monday. See you {{5}}, on Tuesday.', blanks: [['please', [], ['goodbye']], ['name', [], []], ['thank you', [], []], ['sorry', [], []], ['tomorrow', [], []]], goiY: ['Câu 3: người ta đưa cà phê cho bạn. Câu 4: bạn vừa hỏi nhầm tên.'], ex: 'Gọi món thì thêm please cho lịch sự. Câu trả lời là tên nên hỏi name. Người ta đưa cà phê, bạn nói thank you. Hỏi nhầm tên thì nói sorry. Hôm nay thứ Hai, nên thứ Ba là tomorrow.' },
            { kind: 'mw', ma: 'Bài 9-5', p: 'Trả lời tin nhắn của Laura', sit: 'Bạn là học viên mới trong lớp của Laura. Bạn viết 4 câu: chào Laura, nói tên bạn, hỏi có phải bạn ở phòng 8 không, rồi hẹn gặp vào thứ Hai. Ví dụ: Hello, Anna. I’m Emma. Am I in Room 6? See you on Friday! (Chào Anna. Tôi là Emma. Tôi ở phòng 6 phải không? Hẹn gặp bạn thứ Sáu!)', goiY: ['Room 8: phòng 8 · Monday: thứ Hai · Câu hỏi thì có dấu ? ở cuối.', 'Tôi ở phòng 8 là I’m in Room 8. Muốn hỏi thì đưa am lên đầu.'],
              boxes: [['Câu 1', 'Hello, … (Chào …)', 2, 6, 'Hello, Laura.'], ['Câu 2', 'I’m … (Tôi là …)', 2, 6, 'I’m Karim.'], ['Câu 3', 'Am I in Room …? (Tôi ở phòng … phải không?)', 4, 8, 'Am I in Room 8?'], ['Câu 4', 'See you on …! (Hẹn gặp bạn vào thứ …)', 3, 8, 'See you on Monday!']], checks: ['Có đủ 4 câu', 'Câu hỏi có dấu ?', 'Tên người và thứ viết hoa chữ đầu'] }
          ] },
        { key: 'exam', name: 'Vé ra về', title: 'Tám câu cuối buổi', mins: 5, tips: [],
          pages: [
            mc('Bài 10-1, câu 1', 'Khách ở phòng nào?', ['205', '250', '509'], 0, '“You’re in Room two oh five.” Oh là 0. Nếu sai, bạn xem lại video Số và thứ.', { audio: K + '18-1.mp3', script: 'You’re in Room two oh five.', instr: 'Đúng từ 6 trên 8 câu là bạn học tiếp buổi 2 được. Chưa đủ thì bạn đọc giải thích, xem lại phần được nhắc tới, rồi làm lại câu sai.' }),
            mc('Bài 10-1, câu 2', 'Họ gặp lại hôm nào?', ['Monday', 'Sunday', 'Wednesday'], 2, '“See you on Wednesday.” Nếu sai, bạn xem lại video Số và thứ.', { audio: K + '18-2.mp3', script: 'See you on Wednesday.' }),
            mc('Bài 10-1, câu 3', 'Từ nào hợp với chỗ trống?', ['Am', 'Are', 'Is'], 1, 'Hỏi với you: Are you …? Nếu sai, bạn xem lại video I am, you are.', { s: '___ you Mr. Lopez?' }),
            mc('Bài 10-1, câu 4', 'Trả lời thế nào cho đúng?', ['you aren’t', 'I not', 'I’m not'], 2, 'Hỏi you thì đáp I: No, I’m not. Nếu sai, bạn xem lại video I am, you are.', { s: '“Are you in Room 1?” “No, ___.”' }),
            mc('Bài 10-1, câu 5', 'Bạn muốn nói với người kia: Bạn ở phòng 4.', ['You’re', 'You', 'I’m'], 0, 'You are, nói ngắn là You’re. Nếu sai, bạn xem lại video I am, you are.', { s: '___ in Room 4.' }),
            mc('Bài 10-1, câu 6', 'Số tiếp theo là gì?', ['five', 'eight', 'nine'], 1, '6, 7, 8. Nếu sai, bạn xem lại video Số và thứ.', { s: 'six, seven, ___' }),
            mc('Bài 10-1, câu 7', 'Ngày mai là thứ mấy?', ['Tuesday', 'Friday', 'Thursday'], 2, 'Sau thứ Tư là thứ Năm: Thursday. Nếu sai, bạn xem lại video Số và thứ.', { s: 'Today is Wednesday. Tomorrow is ___.' }),
            mc('Bài 10-1, câu 8', 'Bạn đáp thế nào?', ['Nice to meet you.', 'See you tomorrow.', 'A coffee, please.'], 0, 'Hai người mới gặp nói cùng một câu này. Nếu sai, bạn xem lại phần Từ chào hỏi.', { s: '“Nice to meet you.”' })
          ] },
        { key: 'homework', name: 'Luyện ở nhà', title: 'Viết câu và bảng chữ cái', mins: 12, tips: [],
          pages: [
            { kind: 'open', ma: 'Bài BT-1, câu 1', p: 'Viết câu bình thường (+) từ gợi ý', instr: 'Ví dụ: I / Hana (+) → I’m Hana.', s: 'you / in Room 7 (+)', a: 'You\'re in Room 7.', acc: ['You are in Room 7.'], ex: 'Dấu (+) là câu bình thường: You + are.' },
            { kind: 'open', ma: 'Bài BT-1, câu 2', p: 'Viết câu phủ định (−) từ gợi ý', s: 'I / Mr. Lopez (−)', a: 'I\'m not Mr. Lopez.', acc: ['I am not Mr. Lopez.'], ex: 'Dấu (−) là câu phủ định: thêm not sau am.' },
            { kind: 'open', ma: 'Bài BT-1, câu 3', p: 'Viết câu hỏi (?) từ gợi ý', s: 'you / Diana (?)', a: 'Are you Diana?', acc: [], ex: 'Dấu (?) là câu hỏi: are đứng đầu.' },
            { kind: 'open', ma: 'Bài BT-1, câu 4', p: 'Viết câu phủ định (−) từ gợi ý', s: 'you / in Room 10 (−)', a: 'You aren\'t in Room 10.', acc: ['You are not in Room 10.', 'You\'re not in Room 10.'], ex: 'You + are + not. Viết You’re not cũng đúng.' },
            { kind: 'open', ma: 'Bài BT-1, câu 5', p: 'Viết câu hỏi (?) từ gợi ý', s: 'I / in Room 2 (?)', a: 'Am I in Room 2?', acc: [], ex: 'Câu hỏi với I: Am I …?' },
            { kind: 'open', ma: 'Bài BT-1, câu 6', p: 'Viết câu bình thường (+) từ gợi ý', s: 'I / in your class (+)', a: 'I\'m in your class.', acc: ['I am in your class.'], ex: 'I + am. In your class là ở lớp của bạn.' },
            { kind: 'passage', ma: 'Bảng chữ cái', plain: 1, title: '26 chữ cái, xếp theo âm giống nhau', p: 'Bạn nghe và đọc theo từng nhóm.', audio: K + '19.mp3', script: 'B C D E G P T V Z. F L M N S X. A H J K. I Y. Q U W. O R.', text: ['| Có âm | Chữ cái |\n| /iː/ như three | B C D E G P T V Z |\n| /e/ như ten | F L M N S X |\n| /eɪ/ như eight | A H J K |\n| /aɪ/ như five | I Y |\n| /uː/ như two | Q U W |\n| riêng | O (oh) · R (/ɑːr/) |', 'Hay nhầm: chữ E đọc là /iː/, chữ I đọc là /aɪ/, chữ A đọc là /eɪ/. Chữ G đọc là /dʒiː/, chữ J đọc là /dʒeɪ/. Chữ Z người Mỹ đọc là /ziː/, người Anh đọc là /zed/.'] },
            mc('Bài BT-2, câu 1', 'Bạn nghe chữ nào?', ['A', 'E', 'I'], 1, 'E đọc là /iː/.', { audio: K + '20-1.mp3', script: 'E' }),
            mc('Bài BT-2, câu 2', 'Bạn nghe chữ nào?', ['J', 'G', 'K'], 0, 'J đọc là /dʒeɪ/, có âm /eɪ/ như eight.', { audio: K + '20-2.mp3', script: 'J' }),
            mc('Bài BT-2, câu 3', 'Bạn nghe chữ nào?', ['E', 'A', 'I'], 2, 'I đọc là /aɪ/, như five.', { audio: K + '20-3.mp3', script: 'I' }),
            mc('Bài BT-2, câu 4', 'Bạn nghe chữ nào?', ['J', 'G', 'D'], 1, 'G đọc là /dʒiː/, có âm /iː/ như three.', { audio: K + '20-4.mp3', script: 'G' }),
            mc('Bài BT-2, câu 5', 'Bạn nghe chữ nào?', ['A', 'E', 'H'], 0, 'A đọc là /eɪ/. H đọc là /eɪtʃ/, có thêm âm cuối.', { audio: K + '20-5.mp3', script: 'A' })
          ] }
      ],
      docs: [],
      tasks: [
        { id: 't1', name: 'Ngày mai: 8 cách chào hỏi', text: 'Xem ảnh 8 thẻ từ ở phần Từ chào hỏi, tự nói tiếng Anh. Làm Bài BT-1 ở phần Luyện ở nhà.', url: '' },
        { id: 't2', name: '3 ngày sau: số, thứ và chữ cái', text: 'Đếm 0–10 rồi 10–0, đọc 7 thứ, không nhìn bảng. Học bảng chữ cái, làm Bài BT-2.', url: '' },
        { id: 't3', name: '7 ngày sau: nói lại với Laura', text: 'Làm lại Bài 8-2 ở phần Nói với bạn mới, cố gắng không nhìn chữ. Muốn làm thêm thì làm bài 1A, trang 4, 5 trong American English File Starter Workbook, nếu bạn có sách.', url: '' }
      ],
      self: [
        ['Tôi chào, nói tên và hỏi tên một người được.', 'Nghe lại câu mẫu ở phần Nói với bạn mới, rồi làm lại Bài 8-2.'],
        ['Tôi nói đúng I’m, you’re, có am và are.', 'Xem lại video I am, you are, rồi làm lại Bài 4-4.'],
        ['Tôi hỏi Are you …? và đáp Yes, I am được.', 'Xem lại đoạn Trả lời khi người ta hỏi bạn trong video, rồi làm lại Bài 4-5.'],
        ['Tôi nghe và viết được số 0–10.', 'Nghe lại bảng số và viết lại, rồi làm lại Bài 5-2.'],
        ['Tôi nhớ 7 thứ trong tuần.', 'Nghe lại bảng 7 thứ, đọc theo, rồi làm lại Bài 6-3.'],
        ['Tôi đọc rõ âm cuối của five, nine, meet.', 'Nghe lại Bài 7-1, rồi ghi âm lại Bài 7-3.']
      ] }
  ];

  /* CÂU TƯƠNG TỰ (người soạn viết, không có trong handout): làm sai thì đọc giải thích rồi làm câu cùng kiểu tới khi đúng. Khóa là mã đoạn video (a1, s1...) hoặc `ma` của câu.
     Mini-test không có câu tương tự: đó là phần xem bạn đã biết gì, sai thì học ở các phần sau. */
  const M = (p, s, opts, a, ex, them) => Object.assign({ kind: 'mc', p, opts, a, ex }, s ? { s } : {}, them), B = (p, s, a, acc, ex, them) => Object.assign({ kind: 'fill', p, s, blanks: [[a, acc, []]], ex }, them),
    O = (p, s, a, acc, ex) => ({ kind: 'open', p, s, a, acc, ex }), N = (so, script) => ({ audio: F + 'tt-' + so + '.mp3', script });
  const X1 = N('x1', 'Nora: Hello. I’m Nora. What’s your name? Tom: Hi, Nora. I’m Tom. Nora: You’re in Room 6. Tom: Thank you. Nora: Bye, Tom! See you on Friday. Tom: Goodbye.'), X2 = N('x2', 'Diana: Hi. I’m Diana. Nice to meet you. Leo: Nice to meet you. My name is Leo. Diana: You’re in Room 10. Leo: Thank you. Diana: Goodbye, Leo! See you on Sunday.'),
    Y1 = N('y1', 'Clerk: Hi. Are you David Lee? Guest: No, I’m not. I’m David Long. Clerk: Sorry, Mr. Long! Guest: Am I in Room 3? Clerk: No, you aren’t. You’re in Room 8. Guest: Room 8. Thank you.'), Y2 = N('y2', 'Clerk: Hello. Are you Sofia King? Guest: No, I’m not. I’m Sofia Hall. Clerk: Sorry, Ms. Hall! Guest: Am I in Room 4? Clerk: No, you aren’t. You’re in Room 7. Guest: Room 7. Thank you.'),
    Z1 = N('z1', 'Barista: Hello! Rosa: Hi. A tea, please. Barista: OK. What’s your name? Rosa: I’m Rosa. Barista: Thank you, Rosa. You’re number 4. Rosa: Thank you. Barista: Your tea, Rosa. Bye! See you on Monday.'), Z2 = N('z2', 'Barista: Hi! Ben: Hello. Two coffees, please. Barista: OK. What’s your name? Ben: I’m Ben. Barista: Thank you, Ben. You’re number 6. Barista: Number 6! Your coffees. Ben: Thank you. Barista: Goodbye! See you on Saturday.'),
    W = Object.assign({ passage: BA2 }, N('w', 'Hi. I’m Nina. Hello! I’m Leo. Hi, I’m Yuki.')), W0 = { passage: BA2 };
  const TIN2 = { passage: { title: 'Tin nhắn của Tom Reed', text: ['Hello, Anna! I’m Tom Reed, your English teacher. Welcome! You’re in my class.', 'You’re in Room 4. It is next to Room 3.', 'Class days: Tuesday and Friday. My number: 555-0146.', 'See you on Tuesday!'] } }, TIN3 = { passage: { title: 'Tin nhắn của Mai Clark', text: ['Hello, Ben! I’m Mai Clark. I work at the Green Hotel.', 'You’re in Room 10. It is next to Room 9.', 'Your days: Saturday and Sunday. My number: 555-0182.', 'See you on Saturday!'] } };
  const NOIDAP = 'Người kia nói câu này, bạn đáp thế nào?', SO = 'Bạn nghe số mấy?', TU = 'Từ nào hợp với chỗ trống?', LOI = 'Câu này có một lỗi. Bạn viết lại cả câu nhé.', D1 = 'Điền một hoặc hai từ. Dùng am, are, not', D2 = 'Điền một từ. Dùng am, are, not', VS = 'Nghe và viết số bằng chữ số', TIEP = 'Viết số tiếp theo bằng chữ', THU = 'Điền thứ còn thiếu', NGAY = 'Nghe và chọn ngày', CHU = 'Bạn nghe chữ nào?', TN = 'Bạn nghe từ nào?', VC = 'Viết câu bình thường (+) từ gợi ý', VP = 'Viết câu phủ định (−) từ gợi ý', VH = 'Viết câu hỏi (?) từ gợi ý';
  const TT = {
    a1: [M('Từ nào hợp với chỗ trống?', 'You ___ Laura.', ['am', 'in', 'are'], 2, 'You đi với are: You are Laura.'), M('Từ nào hợp với chỗ trống?', 'I ___ in Room 3.', ['am', 'are', 'you'], 0, 'I đi với am: I am in Room 3.')],
    a2: [M('Bạn muốn nói: Tôi là Rosa.', '___ Rosa.', ['I’m', 'I', 'You'], 0, 'Phải có am: I am Rosa, nói ngắn là I’m Rosa.'), M('Bạn muốn nói: Tôi là Tom.', '___ Tom.', ['You', 'I', 'I’m'], 2, 'Nói về mình thì dùng I, và phải có am: I’m Tom.')],
    a3: [M('Bạn muốn nói với người kia: Bạn ở phòng 8.', '___ in Room 8.', ['You', 'You’re', 'I’m'], 1, 'Nói với người kia thì dùng You are, nói ngắn là You’re.'), M('Bạn muốn nói với người kia: Bạn ở phòng 1.', '___ in Room 1.', ['I’m', 'You', 'You’re'], 2, 'You are in Room 1, nói ngắn là You’re in Room 1.')],
    a4: [M('Bạn muốn nói: Tôi không phải là Ben.', '', ['I’m not Ben.', 'I not Ben.', 'I aren’t Ben.'], 0, 'I đi với am, rồi thêm not: I’m not Ben.'), M('Bạn muốn nói: Tôi không ở phòng 5.', '', ['I aren’t in Room 5.', 'I’m not in Room 5.', 'I not in Room 5.'], 1, 'Giữ I’m, rồi thêm not: I’m not in Room 5.')],
    a4m: [M('Bạn muốn nói với người kia: Bạn không ở phòng 1.', '', ['You not in Room 1.', 'You’m not in Room 1.', 'You aren’t in Room 1.'], 2, 'You đi với are, rồi thêm not: You aren’t in Room 1.'), M('Bạn muốn nói với người kia: Bạn không ở phòng 10.', '', ['You aren’t in Room 10.', 'You am not in Room 10.', 'You not in Room 10.'], 0, 'You đi với are, không đi với am: You aren’t in Room 10.')],
    a5: [M('Bạn muốn hỏi: Bạn là Hana phải không?', '', ['Am you Hana?', 'You Hana?', 'Are you Hana?'], 2, 'Đưa are lên trước you: Are you Hana?'), M('Bạn muốn hỏi: Bạn ở phòng 3 phải không?', '', ['Are you in Room 3?', 'You in Room 3?', 'Am you in Room 3?'], 0, 'Đưa are lên trước you: Are you in Room 3?')],
    a6: [M('Bạn tên là Daniel. Bạn trả lời thế nào?', '“Are you Daniel?”', ['Yes, you are.', 'Yes, I am.', 'Yes, I’m.'], 1, 'Hỏi you thì đáp I. Sau yes nói đủ: I am.'), M('Bạn không ở phòng 6. Bạn trả lời thế nào?', '“Are you in Room 6?”', ['No, you aren’t.', 'No, I not.', 'No, I’m not.'], 2, 'Hỏi you thì đáp I: No, I’m not.')],
    a6m: [M('Bạn muốn hỏi: Tôi ở phòng 9 phải không?', '', ['Am I in Room 9?', 'Are I in Room 9?', 'I am in Room 9?'], 0, 'Hỏi về mình thì am đứng đầu: Am I in Room 9?'), M('Bạn muốn hỏi: Tôi là số 7 phải không?', '', ['I am number 7?', 'Am I number 7?', 'Are I number 7?'], 1, 'I đi với am, và câu hỏi thì am đứng đầu: Am I number 7?')],
    a7: [M('Câu nào đúng?', '', ['I’m no Karim.', 'You are in Room 2.', 'You in Room 2.'], 1, 'Câu A phải đổi no thành not. Câu C thiếu are.'), M('Câu nào đúng?', '', ['I’m not Anna.', 'I Anna.', 'I’m no Anna.'], 0, 'Câu B thiếu am. Câu C phải đổi no thành not.')],
    s1: [M(SO, '', ['4', '8', '6'], 2, 'Six là 6.', N('so6', 'six')), M(SO, '', ['10', '7', '2'], 0, 'Ten là 10.', N('so10', 'ten'))],
    s2: [M('Bạn nghe phòng số mấy?', '', ['Phòng 5', 'Phòng 9'], 0, 'Room five là phòng 5. Five mở đầu bằng âm f.', N('p5', 'Room five.')), M('Bạn nghe số mấy?', '', ['5', '9'], 1, 'Number nine là số 9. Nine mở đầu bằng âm n.', N('n9', 'Number nine.'))],
    s3: [M('Phòng này đọc thế nào?', 'Room 602', ['six oh two', 'six two', 'six one two'], 0, 'Số 0 đọc là oh, nên 602 đọc là six oh two.'), M('Seven oh one là phòng nào?', '', ['Room 711', 'Room 71', 'Room 701'], 2, 'Oh là số 0, nên seven oh one là 701.')],
    s4: [M('Thứ Năm là ngày nào?', '', ['Tuesday', 'Friday', 'Thursday'], 2, 'Thursday là thứ Năm, Tuesday là thứ Ba.'), M('Thứ Tư là ngày nào?', '', ['Wednesday', 'Monday', 'Saturday'], 0, 'Wednesday là thứ Tư, đứng giữa Tuesday và Thursday.')],
    s5: [M('Thứ Hai, cách viết nào đúng?', '', ['monday', 'Monday', 'MonDay'], 1, 'Tên thứ chỉ viết hoa chữ đầu: Monday.'), M('Câu nào viết đúng?', '', ['See you on Sunday.', 'See you on sunday.', 'See you on SunDay.'], 0, 'Tên thứ đứng giữa câu vẫn viết hoa chữ đầu: Sunday.')],
    s6: [M('Ngày mai là thứ mấy?', 'Today is Saturday. Tomorrow is ___.', ['Friday', 'Monday', 'Sunday'], 2, 'Sau Saturday là Sunday.'), M('Hôm nay là thứ mấy?', 'Tomorrow is Monday. Today is ___.', ['Sunday', 'Tuesday', 'Monday'], 0, 'Ngày mai là Monday, nên hôm nay là Sunday, tức là trước đó một ngày.')],
    'Bài 1-1, câu 1': [M('Ai nói đầu tiên trong đoạn ghi âm?', '', ['Leo', 'Nina', 'Yuki'], 1, 'Câu đầu là “Hi. I’m Nina.” Sau I’m là tên người nói.', W), M('Ai nói sau cùng trong đoạn ghi âm?', '', ['Yuki', 'Leo', 'Nina'], 0, 'Câu cuối là “Hi, I’m Yuki.”', W)],
    'Bài 1-1, câu 2': [M('Ai hay nhầm thứ Ba với thứ Năm?', '', ['Yuki', 'Leo', 'Nina'], 2, 'Nina nói mình hay nhầm thứ Ba với thứ Năm.', W0), M('Ai ngại nói vì sợ sai?', '', ['Leo', 'Yuki', 'Nina'], 1, 'Yuki ngại nói vì sợ sai.', W0)],
    'Bài 1-1, câu 3': [M('Ai muốn hỏi tên khách đi xe?', '', ['Leo', 'Nina', 'Yuki'], 0, 'Leo là tài xế, nên muốn hỏi tên khách đi xe.', W0), M('Ai bán bánh?', '', ['Nina', 'Leo', 'Yuki'], 2, 'Yuki Mori là người bán bánh.', W0)],
    'Bài 2-1, câu 1 đến 4': [M('Bạn gặp một người lần đầu. Bạn nói gì?', '', ['Nice to meet you.', 'See you tomorrow.', 'Sorry.'], 0, 'Nice to meet you là câu nói khi gặp ai đó lần đầu.'), M('Có người mở cửa giúp bạn. Bạn nói gì?', '', ['Hello.', 'My name is Ben.', 'Thank you.'], 2, 'Người khác giúp mình thì mình nói thank you.')],
    'Bài 2-1, câu 5 đến 8': [M('Bạn muốn gọi một ly trà. Bạn nói gì?', '', ['Goodbye.', 'A tea, please.', 'Sorry.'], 1, 'Khi gọi món, bạn thêm please.'), M('Bạn đến muộn. Bạn nói gì?', '', ['Sorry.', 'Nice to meet you.', 'See you tomorrow.'], 0, 'Mình làm sai thì mình nói sorry.')],
    'Bài 2-2, câu 1': [M(NOIDAP, '“Hi! I’m Tom.”', ['Thank you, Tom.', 'Hello, Tom. I’m Anna.', 'Bye, Tom.'], 1, 'Người ta chào và nói tên, nên bạn chào lại và nói tên mình.'), M(NOIDAP, '“Hello. My name is Hana.”', ['Hi, Hana. I’m Karim.', 'Sorry, Hana.', 'Goodbye, Hana.'], 0, 'Người ta nói tên, nên bạn chào lại và nói tên mình.')],
    'Bài 2-2, câu 2': [M(NOIDAP, '“I’m Rosa. Nice to meet you.”', ['Goodbye.', 'Nice to meet you, Rosa.', 'A coffee, please.'], 1, 'Người ta nói nice to meet you thì bạn nói lại đúng câu đó.'), M('Đây là lần đầu bạn gặp Marco. Bạn nói gì?', '“Hi! I’m Marco.”', ['Thank you, Marco.', 'See you tomorrow, Marco.', 'Hi, Marco. Nice to meet you.'], 2, 'Lần đầu gặp ai đó, bạn nói nice to meet you.')],
    'Bài 2-2, câu 3': [M('Người ta đưa ly trà cho bạn. Bạn nói gì?', '“Your tea.”', ['Thank you.', 'Goodbye.', 'Hello.'], 0, 'Người ta đưa đồ cho bạn, nên bạn nói cảm ơn.'), M('Nhân viên cho bạn biết số phòng. Bạn nói gì?', '“You’re in Room 9.”', ['Sorry.', 'Room 9. Thank you.', 'Nice to meet you.'], 1, 'Người ta giúp mình, nên mình nói thank you.')],
    'Bài 2-2, câu 4': [M(NOIDAP, '“Goodbye, Ben!”', ['Hello.', 'Bye!', 'Please.'], 1, 'Người ta chào tạm biệt, nên bạn đáp bye hoặc goodbye.'), M(NOIDAP, '“See you tomorrow!”', ['Nice to meet you.', 'Thank you for the coffee.', 'See you tomorrow. Bye!'], 2, 'Người ta hẹn mai gặp lại, nên bạn nói lại see you tomorrow.')],
    'Bài 3-1, câu 1': [M('Người phụ nữ tên là gì?', '', ['Rosa', 'Anna', 'Nora'], 2, 'Cô ấy nói “I’m Nora”.', X1), M('Người phụ nữ tên là gì?', '', ['Diana', 'Laura', 'Hana'], 0, 'Cô ấy nói “I’m Diana”.', X2)],
    'Bài 3-1, câu 2': [M('Tom ở phòng số mấy?', '', ['3', '6', '10'], 1, 'Nora nói “You’re in Room 6”. Six là 6.', X1), M('Leo ở phòng số mấy?', '', ['10', '2', '7'], 0, 'Diana nói “You’re in Room 10”. Ten là 10.', X2)],
    'Bài 3-1, câu 3': [M('Họ gặp lại nhau hôm nào?', '', ['Monday', 'Friday', 'Sunday'], 1, 'Nora nói “See you on Friday”. Friday là thứ Sáu.', X1), M('Họ gặp lại nhau hôm nào?', '', ['Saturday', 'Monday', 'Sunday'], 2, 'Diana nói “See you on Sunday”. Sunday là Chủ Nhật.', X2)],
    'Bài 3-2, câu 1': [M('Tên của khách là gì?', '', ['David Long', 'David Lee', 'David Lane'], 0, 'Khách nói “I’m David Long”. David Lee là tên nhân viên hỏi nhầm.', Y1), M('Tên của khách là gì?', '', ['Sofia King', 'Sofia Hill', 'Sofia Hall'], 2, 'Khách nói “I’m Sofia Hall”. Sofia King là tên nhân viên hỏi nhầm.', Y2)],
    'Bài 3-2, câu 2': [M('Khách ở phòng số mấy?', '', ['3', '8', '6'], 1, 'Nhân viên nói “You’re in Room 8”. Room 3 là phòng khách hỏi.', Y1), M('Khách ở phòng số mấy?', '', ['4', '1', '7'], 2, 'Nhân viên nói “You’re in Room 7”. Room 4 là phòng khách hỏi.', Y2)],
    'Bài 3-3': [Object.assign({ kind: 'fill', p: 'Nghe và điền từ. Có 4 từ, bạn dùng 3 từ', s: '1. {{1}} you David Lee?\n2. {{2}} I in Room 3?\n3. {{3}} in Room 8.', blanks: [['Are', [], ['Thank']], ['Am', [], []], ['You’re', ['You are'], []]], ex: 'Câu hỏi với you bắt đầu bằng are, với I bắt đầu bằng am. You’re là cách nói ngắn của you are.' }, Y1), Object.assign({ kind: 'fill', p: 'Nghe và điền từ. Có 4 từ, bạn dùng 3 từ', s: '1. No, I’m {{1}}.\n2. {{2}}, Ms. Hall!\n3. Room 7. {{3}} you.', blanks: [['not', [], ['Are']], ['Sorry', [], []], ['Thank', [], []]], ex: 'Not là không. Hỏi nhầm tên thì nói sorry. Thank you là cảm ơn.' }, Y2)],
    'Bài 3-4, hỏi trước khi nói': [M('Khi đóng vai, bạn nói câu của ai?', '', ['Câu của khách', 'Câu của nhân viên', 'Cả hai'], 0, 'Bạn là khách Emma Clark, nên bạn chỉ nói câu của khách.'), M('Khi nào thì bạn nói?', '', ['Cùng lúc với nhân viên', 'Trước nhân viên', 'Sau khi nhân viên nói xong'], 2, 'Bạn nghe nhân viên nói xong rồi mới trả lời.')],
    'Bài 4-4, câu 1': [B(D1, 'Hi! {{1}} Tom. Nice to meet you.', 'I\'m', ['I am'], 'Nói tên mình: I’m + tên.'), B(D1, 'Hello, Laura. {{1}} Ben.\n(Chào Laura. Tôi là Ben.)', 'I\'m', ['I am'], 'Tôi là Ben: I’m Ben.')],
    'Bài 4-4, câu 2': [B(D1, 'Hello, Anna. {{1}} in Room 4.\n(Chào Anna. Bạn ở phòng 4.)', 'You\'re', ['You are'], 'Nói với Anna nên dùng you: You’re in Room 4.'), B(D1, 'OK, Omar. {{1}} number 5.\n(Omar, bạn là số 5.)', 'You\'re', ['You are'], 'Nói với Omar nên dùng you: You’re number 5.')],
    'Bài 4-4, câu 3': [B(D2, '{{1}} you Karim?', 'Are', [], 'Câu hỏi với you: Are you …?'), B(D2, '{{1}} you in Room 6?', 'Are', [], 'You đi với are, và câu hỏi thì are đứng đầu.')],
    'Bài 4-4, câu 4': [B(D2, 'Are you Hana? No, I’m {{1}}.', 'not', [], 'Trả lời không: No, I’m not.'), B(D2, 'I’m {{1}} in Room 3. I’m in Room 5.', 'not', [], 'Tôi không ở phòng 3: I’m not in Room 3.')],
    'Bài 4-4, câu 5': [B(D2, '{{1}} I in your class?', 'Am', [], 'Câu hỏi với I: Am I …?'), B(D2, '{{1}} I number 9?', 'Am', [], 'I đi với am, và câu hỏi thì am đứng đầu.')],
    'Bài 4-4, câu 6': [B(D1, 'Am I in Room 2? No, you {{1}}.', 'aren\'t', ['are not'], 'Trả lời không với you: No, you aren’t.'), B(D1, 'You {{1}} in Room 7. You’re in Room 8.', 'aren\'t', ['are not'], 'Bạn không ở phòng 7: You aren’t in Room 7.')],
    'Bài 4-4, câu 7': [B(D2, 'Are you Rosa? Yes, I {{1}}.', 'am', [], 'Sau yes nói đủ: Yes, I am.'), B(D2, 'Am I in Room 5? Yes, you {{1}}.', 'are', [], 'You đi với are: Yes, you are.')],
    'Bài 4-5, câu 1': [O(LOI, 'I Marco.', 'I\'m Marco.', ['I am Marco.'], 'Câu này thiếu am: I’m Marco.'), O(LOI, 'I in Room 3.', 'I\'m in Room 3.', ['I am in Room 3.'], 'Câu này thiếu am: I’m in Room 3.')],
    'Bài 4-5, câu 2': [O(LOI, 'You not in Room 6.', 'You aren\'t in Room 6.', ['You are not in Room 6.', 'You\'re not in Room 6.'], 'Câu này thiếu are: You aren’t in Room 6.'), O(LOI, 'You not Ms. Lee.', 'You aren\'t Ms. Lee.', ['You are not Ms. Lee.', 'You\'re not Ms. Lee.'], 'Câu này thiếu are: You aren’t Ms. Lee.')],
    'Bài 4-5, câu 3': [O(LOI, 'You are Karim?', 'Are you Karim?', [], 'Câu hỏi thì đưa are lên đầu: Are you Karim?'), O(LOI, 'You are in Room 9?', 'Are you in Room 9?', [], 'Câu hỏi thì đưa are lên đầu: Are you in Room 9?')],
    'Bài 4-5, câu 4': [O(LOI, 'Yes, you’re.', 'Yes, you are.', [], 'Sau yes, bạn nói đủ: Yes, you are.'), O(LOI, 'Yes, I’m. I’m in Room 4.', 'Yes, I am. I\'m in Room 4.', ['Yes, I am. I am in Room 4.'], 'Sau yes, bạn nói đủ: Yes, I am. Câu sau còn chữ phía sau, nên vẫn viết I’m.')],
    'Bài 5-1, câu 1': [M(SO, '', ['5', '9', '4'], 1, 'Nine là 9. Nine mở đầu và kết thúc bằng /n/.', N('so9', 'nine')), M(SO, '', ['9', '4', '5'], 2, 'Five là 5. Five mở đầu bằng /f/, kết thúc bằng /v/.', N('so5', 'five'))],
    'Bài 5-1, câu 2': [M(SO, '', ['3', '10', '2'], 2, 'Two là 2, đọc /tuː/.', N('so2', 'two')), M(SO, '', ['8', '3', '6'], 1, 'Three là 3, có âm /iː/ dài.', N('so3', 'three'))],
    'Bài 5-1, câu 3': [M(SO, '', ['1', '8', '7'], 0, 'One là 1, đọc /wʌn/.', N('so1', 'one')), M(SO, '', ['3', '6', '8'], 2, 'Eight là 8, đọc /eɪt/.', N('so8', 'eight'))],
    'Bài 5-1, câu 4': [M(SO, '', ['4', '5', '9'], 1, 'Five là 5. Five mở đầu bằng /f/, kết thúc bằng /v/.', N('so5', 'five')), M(SO, '', ['9', '5', '1'], 0, 'Nine là 9, có âm /n/ ở cuối.', N('so9', 'nine'))],
    'Bài 5-1, câu 5': [M(SO, '', ['7', '6', '10'], 1, 'Six là 6.', N('so6', 'six')), M(SO, '', ['7', '9', '10'], 0, 'Seven là 7, có hai phần: se-ven.', N('so7', 'seven'))],
    'Bài 5-2, câu 1': [B(VS, 'Room {{1}}', '253', ['2 5 3'], '“Room two five three.”', N('p253', 'Room two five three.')), B(VS, 'Room {{1}}', '718', ['7 1 8'], '“Room seven one eight.”', N('p718', 'Room seven one eight.'))],
    'Bài 5-2, câu 2': [B(VS, 'Room {{1}}', '605', ['6 0 5'], '“Room six oh five.” Oh là số 0.', N('p605', 'Room six oh five.')), B(VS, 'Room {{1}}', '801', ['8 0 1'], '“Room eight oh one.” Oh là số 0.', N('p801', 'Room eight oh one.'))],
    'Bài 5-2, câu 3': [B('Nghe và viết số điện thoại', 'My number is {{1}}.', '555-0164', ['5550164', '555 0164', '5 5 5 0 1 6 4'], '“Five five five, oh one six four.”', N('dt1', 'My number is five five five, oh one six four.')), B('Nghe và viết số điện thoại', 'My number is {{1}}.', '555-0139', ['5550139', '555 0139', '5 5 5 0 1 3 9'], '“Five five five, oh one three nine.”', N('dt2', 'My number is five five five, oh one three nine.'))],
    'Bài 5-3, câu 1': [B(TIEP, 'zero, one, {{1}}', 'two', [], '0, 1, 2.'), B(TIEP, 'one, two, {{1}}', 'three', [], '1, 2, 3.')],
    'Bài 5-3, câu 2': [B(TIEP, 'three, four, {{1}}', 'five', [], '3, 4, 5.'), B(TIEP, 'five, six, {{1}}', 'seven', [], '5, 6, 7.')],
    'Bài 5-3, câu 3': [B(TIEP, 'nine, eight, {{1}}', 'seven', [], 'Đếm lùi: 9, 8, 7.'), B(TIEP, 'six, five, {{1}}', 'four', [], 'Đếm lùi: 6, 5, 4.')],
    'Bài 5-3, câu 4': [B(TIEP, 'one, three, five, {{1}}', 'seven', [], 'Đếm cách 2 số: 1, 3, 5, 7.'), B(TIEP, 'zero, two, four, {{1}}', 'six', [], 'Đếm cách 2 số: 0, 2, 4, 6.')],
    'Bài 6-2, câu 1': [M(NGAY, '', ['Thursday', 'Tuesday', 'Sunday'], 1, '“See you on Tuesday.” Tuesday có âm đầu giống two.', N('t3', 'See you on Tuesday.')), M(NGAY, '', ['Tuesday', 'Friday', 'Thursday'], 2, '“Today is Thursday.” Thursday có âm đầu giống three.', N('t5', 'Today is Thursday.'))],
    'Bài 6-2, câu 2': [M(NGAY, '', ['Monday', 'Sunday', 'Saturday'], 1, '“Today is Sunday.” Sunday là Chủ Nhật.', N('t8', 'Today is Sunday.')), M(NGAY, '', ['Saturday', 'Friday', 'Sunday'], 0, '“See you on Saturday.” Saturday là thứ Bảy.', N('t7', 'See you on Saturday.'))],
    'Bài 6-2, câu 3': [M(NGAY, '', ['Monday', 'Friday', 'Wednesday'], 2, '“Are you free on Wednesday?” Wednesday là thứ Tư.', N('t4', 'Are you free on Wednesday?')), M(NGAY, '', ['Friday', 'Thursday', 'Monday'], 0, '“Are you free on Friday?” Friday là thứ Sáu.', N('t6', 'Are you free on Friday?'))],
    'Bài 6-3, câu 1': [B(THU, 'Tuesday, {{1}}, Thursday', 'Wednesday', [], 'Giữa thứ Ba và thứ Năm là thứ Tư. Nhớ chữ d đầu khi viết.'), B(THU, 'Wednesday, {{1}}, Friday', 'Thursday', [], 'Giữa thứ Tư và thứ Sáu là thứ Năm.')],
    'Bài 6-3, câu 2': [B(THU, 'Today is Monday. Tomorrow is {{1}}.', 'Tuesday', [], 'Sau thứ Hai là thứ Ba.'), B(THU, 'Today is Wednesday. Tomorrow is {{1}}.', 'Thursday', [], 'Sau thứ Tư là thứ Năm.')],
    'Bài 6-3, câu 3': [B(THU, 'Today is Saturday. Tomorrow is {{1}}.', 'Sunday', [], 'Sau thứ Bảy là Chủ Nhật.'), B(THU, 'Today is Sunday. Tomorrow is {{1}}.', 'Monday', [], 'Sau Chủ Nhật là thứ Hai.')],
    'Bài 6-3, câu 4': [B(THU, 'The weekend: {{1}} and Sunday', 'Saturday', [], 'Cuối tuần là thứ Bảy và Chủ Nhật.'), B(THU, 'Friday, Saturday, {{1}}', 'Sunday', [], 'Sau thứ Bảy là Chủ Nhật.')],
    'Bài 7-1, câu 1': [M(TN, '', ['five', 'nine'], 0, 'Five mở đầu bằng /f/, kết thúc bằng /v/.', N('so5', 'five')), M(TN, '', ['five', 'nine'], 1, 'Nine mở đầu và kết thúc bằng /n/.', N('so9', 'nine'))],
    'Bài 7-1, câu 2': [M(TN, '', ['me', 'meet'], 0, 'Me không có âm nào ở cuối, còn meet có âm /t/.', N('me', 'me')), M(TN, '', ['tea', 'teas'], 1, 'Teas có âm /z/ ở cuối.', N('teas', 'teas'))],
    'Bài 7-1, câu 3': [M(TN, '', ['nine', 'five'], 0, 'Nine kết thúc bằng /n/, lưỡi chạm lợi trên.', N('so9', 'nine')), M(TN, '', ['nine', 'five'], 1, 'Five kết thúc bằng /v/, răng trên chạm môi dưới.', N('so5', 'five'))],
    'Bài 7-2': [M('Từ nào có âm /iː/ như three?', '', ['nine', 'meet', 'my'], 1, 'Meet có ee, đọc là /iː/. Nine và my có âm /aɪ/.'), M('Từ nào có âm /aɪ/ như five?', '', ['tea', 'please', 'nine'], 2, 'Nine có âm /aɪ/. Tea và please có âm /iː/.')],
    'Bài 7-3, hỏi trước khi nói': [M('Khi nào thì bạn nghe bài mẫu?', '', ['Trước khi ghi âm', 'Trong lúc ghi âm', 'Sau khi đọc xong'], 2, 'Bạn tự đọc trước, rồi nghe bài mẫu để so.'), M('Bạn đọc 3 câu thế nào?', '', ['Đọc to thành tiếng', 'Đọc thầm', 'Chỉ đọc câu đầu'], 0, 'Bạn đọc to cả 3 câu để nghe lại được giọng mình.')],
    'Bước 2, hỏi trước khi nói': [M('Bạn tên là Minh. “Hello. I’m …” thì bạn nói thế nào?', '', ['Hello. I’m.', 'Hello. I’m Minh.', 'Hello.'], 1, 'Bạn nói nốt tên của mình cho đủ câu.'), M('Khi nào thì bạn xem câu mẫu?', '', ['Sau khi tự nói xong', 'Trước khi nói', 'Không cần xem'], 0, 'Bạn tự nói trước, rồi mới xem câu mẫu để so.')],
    'Bài 8-1, câu 1': [M('Bạn muốn nói tên mình. Bạn nói gì?', '', ['What’s your name?', 'I’m Anna.', 'You’re Anna.'], 1, 'Nói tên mình: I’m + tên.'), M('Bạn muốn hỏi: Bạn tên gì?', '', ['My name is Tom.', 'Are you OK?', 'What’s your name?'], 2, 'What’s your name? là Bạn tên gì?')],
    'Bài 8-1, câu 2': [M('Bạn ở phòng 4. Bạn trả lời thế nào?', '“Are you in Room 8?”', ['No, I’m not. I’m in Room 4.', 'Yes, I am. Room 4.', 'No, you aren’t. Room 4.'], 0, 'Không phải phòng 8 nên trả lời No, I’m not, rồi nói phòng đúng.'), M('Bạn ở phòng 7. Bạn trả lời thế nào?', '“Are you in Room 7?”', ['No, I’m not.', 'Yes, you are.', 'Yes, I am.'], 2, 'Đúng phòng 7, nên trả lời Yes, I am.')],
    'Bài 8-2, hỏi trước khi nói': [M('Bạn tên là Minh. “Hi, Laura. I’m …” thì bạn nói thế nào?', '', ['Hi, Laura. I’m Laura.', 'Hi, Laura. I’m Minh.', 'Hi, Minh. I’m Laura.'], 1, 'Chỗ có dấu … là tên của bạn.'), M('Laura nói xong thì bạn làm gì?', '', ['Nói câu trả lời của mình', 'Nói lại câu của Laura', 'Chỉ nghe tiếp'], 0, 'Laura nói một câu, bạn trả lời một câu.')],
    'Bài 9-1, câu 1': [M('Rosa gọi gì?', '', ['một trà', 'một cà phê', 'hai trà'], 0, 'Rosa nói “A tea, please”. A là một, tea là trà.', Z1), M('Ben gọi gì?', '', ['một cà phê', 'hai trà', 'hai cà phê'], 2, 'Ben nói “Two coffees, please”. Two là hai.', Z2)],
    'Bài 9-1, câu 2': [M('Rosa là số mấy?', '', ['5', '4', '10'], 1, 'Nhân viên nói “You’re number 4”.', Z1), M('Ben là số mấy?', '', ['6', '7', '2'], 0, 'Nhân viên nói “You’re number 6”. Two là số ly cà phê.', Z2)],
    'Bài 9-1, câu 3': [M('Hai người hẹn gặp lại khi nào?', '', ['Chủ Nhật', 'ngày mai', 'thứ Hai'], 2, 'Nhân viên nói “See you on Monday”. Monday là thứ Hai.', Z1), M('Hai người hẹn gặp lại khi nào?', '', ['thứ Bảy', 'thứ Ba', 'ngày mai'], 0, 'Nhân viên nói “See you on Saturday”. Saturday là thứ Bảy.', Z2)],
    'Bài 9-2': [Object.assign({ kind: 'fill', p: 'Nghe và điền từ. Có 4 từ, bạn dùng 3 từ', s: '1. A tea, {{1}}.\n2. {{2}} Rosa.\n3. {{3}} number 4.', blanks: [['please', [], ['Are']], ['I’m', ['I am'], []], ['You’re', ['You are'], []]], ex: 'Gọi món thì thêm please. Nói tên mình: I’m Rosa. Nhân viên nói với Rosa nên dùng You’re.' }, Z1), Object.assign({ kind: 'fill', p: 'Nghe và điền từ. Có 4 từ, bạn dùng 3 từ', s: '1. Two coffees, {{1}}.\n2. What’s your {{2}}?\n3. {{3}} number 6.', blanks: [['please', [], ['I’m']], ['name', [], []], ['You’re', ['You are'], []]], ex: 'Gọi món thì thêm please. Hỏi tên: What’s your name? Nói với Ben nên dùng You’re.' }, Z2)],
    'Bài 9-3, câu 1': [M('Tom Reed là ai?', '', ['học viên', 'nhân viên khách sạn', 'giáo viên'], 2, '“Your English teacher” là giáo viên tiếng Anh của bạn.', TIN2), M('Mai Clark làm ở đâu?', '', ['khách sạn', 'lớp tiếng Anh', 'quán cà phê'], 0, '“I work at the Green Hotel.” Hotel là khách sạn.', TIN3)],
    'Bài 9-3, câu 2': [M('Lớp của Anna ở phòng nào?', '', ['Room 3', 'Room 4', 'Room 6'], 1, '“You’re in Room 4.” Room 3 là phòng bên cạnh.', TIN2), M('Ben ở phòng nào?', '', ['Room 10', 'Room 9', 'Room 8'], 0, '“You’re in Room 10.” Room 9 là phòng bên cạnh.', TIN3)],
    'Bài 9-3, câu 3': [M('Lớp học vào những thứ nào?', '', ['Tuesday, Thursday', 'Monday, Friday', 'Tuesday, Friday'], 2, '“Class days: Tuesday and Friday” là thứ Ba và thứ Sáu.', TIN2), M('Ben ở khách sạn vào những ngày nào?', '', ['Saturday, Sunday', 'Friday, Saturday', 'Sunday, Monday'], 0, '“Your days: Saturday and Sunday” là thứ Bảy và Chủ Nhật.', TIN3)],
    'Bài 9-4': [M(TU, '“A coffee, ___.” “OK. One coffee.”', ['sorry', 'please', 'tomorrow'], 1, 'Gọi món thì thêm please cho lịch sự.'), M(TU, '“Are you Tom?” “No, I’m not. I’m Ben.” “Oh, ___, Ben.”', ['thank you', 'goodbye', 'sorry'], 2, 'Hỏi nhầm tên thì nói sorry.')],
    'Bài 10-1, câu 1': [M('Khách ở phòng nào?', '', ['370', '307', '317'], 1, '“You’re in Room three oh seven.” Oh là 0.', N('p307', 'You’re in Room three oh seven.')), M('Khách ở phòng nào?', '', ['904', '940', '504'], 0, '“You’re in Room nine oh four.” Nine là 9, oh là 0.', N('p904', 'You’re in Room nine oh four.'))],
    'Bài 10-1, câu 2': [M('Họ gặp lại hôm nào?', '', ['Friday', 'Saturday', 'Monday'], 0, '“See you on Friday.” Friday là thứ Sáu.', N('hen6', 'See you on Friday.')), M('Họ gặp lại hôm nào?', '', ['Tuesday', 'Wednesday', 'Thursday'], 2, '“See you on Thursday.” Thursday có âm đầu giống three.', N('hen5', 'See you on Thursday.'))],
    'Bài 10-1, câu 3': [M(TU, '___ you Ms. Hall?', ['Are', 'Is', 'Am'], 0, 'Hỏi với you: Are you …?'), M(TU, '___ I in Room 3?', ['Are', 'Am', 'Is'], 1, 'Hỏi với I: Am I …?')],
    'Bài 10-1, câu 4': [M('Trả lời thế nào cho đúng?', '“Are you Rosa?” “No, ___.”', ['I’m not', 'I not', 'you aren’t'], 0, 'Hỏi you thì đáp I: No, I’m not.'), M('Trả lời thế nào cho đúng?', '“Are you in Room 10?” “Yes, ___.”', ['I’m', 'you are', 'I am'], 2, 'Hỏi you thì đáp I, và sau yes nói đủ: I am.')],
    'Bài 10-1, câu 5': [M('Bạn muốn nói với người kia: Bạn là số 8.', '___ number 8.', ['I’m', 'You’re', 'You'], 1, 'Nói với người kia: You are, nói ngắn là You’re.'), M('Bạn muốn nói về mình: Tôi ở phòng 2.', '___ in Room 2.', ['I', 'You’re', 'I’m'], 2, 'Nói về mình: I am, nói ngắn là I’m.')],
    'Bài 10-1, câu 6': [M('Số tiếp theo là gì?', 'three, four, ___', ['nine', 'five', 'two'], 1, '3, 4, 5.'), M('Số tiếp theo là gì?', 'seven, eight, ___', ['nine', 'ten', 'six'], 0, '7, 8, 9.')],
    'Bài 10-1, câu 7': [M('Ngày mai là thứ mấy?', 'Today is Monday. Tomorrow is ___.', ['Thursday', 'Sunday', 'Tuesday'], 2, 'Sau thứ Hai là thứ Ba: Tuesday.'), M('Ngày mai là thứ mấy?', 'Today is Friday. Tomorrow is ___.', ['Saturday', 'Sunday', 'Thursday'], 0, 'Sau thứ Sáu là thứ Bảy: Saturday.')],
    'Bài 10-1, câu 8': [M('Bạn đáp thế nào?', '“Goodbye! See you on Monday.”', ['Nice to meet you.', 'Bye! See you on Monday.', 'Hello.'], 1, 'Người ta chào tạm biệt, nên bạn đáp bye.'), M('Bạn đáp thế nào?', '“Hello! I’m Ben. Nice to meet you.”', ['See you tomorrow.', 'Sorry, Ben.', 'Hi, Ben. Nice to meet you.'], 2, 'Hai người mới gặp cùng nói nice to meet you.')],
    'Bài BT-1, câu 1': [O(VC, 'you / in Room 1 (+)', 'You\'re in Room 1.', ['You are in Room 1.'], 'Câu bình thường: You + are.'), O(VC, 'you / number 3 (+)', 'You\'re number 3.', ['You are number 3.'], 'Câu bình thường: You + are.')],
    'Bài BT-1, câu 2': [O(VP, 'I / Ms. Lee (−)', 'I\'m not Ms. Lee.', ['I am not Ms. Lee.'], 'Câu phủ định: thêm not sau am.'), O(VP, 'I / in Room 9 (−)', 'I\'m not in Room 9.', ['I am not in Room 9.'], 'Câu phủ định: thêm not sau am.')],
    'Bài BT-1, câu 3': [O(VH, 'you / Omar (?)', 'Are you Omar?', [], 'Câu hỏi: are đứng đầu.'), O(VH, 'you / in Room 4 (?)', 'Are you in Room 4?', [], 'Câu hỏi: are đứng đầu.')],
    'Bài BT-1, câu 4': [O(VP, 'you / in Room 5 (−)', 'You aren\'t in Room 5.', ['You are not in Room 5.', 'You\'re not in Room 5.'], 'You + are + not.'), O(VP, 'you / number 6 (−)', 'You aren\'t number 6.', ['You are not number 6.', 'You\'re not number 6.'], 'You + are + not.')],
    'Bài BT-1, câu 5': [O(VH, 'I / in Room 8 (?)', 'Am I in Room 8?', [], 'Câu hỏi với I: Am I …?'), O(VH, 'I / number 10 (?)', 'Am I number 10?', [], 'Câu hỏi với I: Am I …?')],
    'Bài BT-1, câu 6': [O(VC, 'I / in Room 6 (+)', 'I\'m in Room 6.', ['I am in Room 6.'], 'Câu bình thường: I + am.'), O(VC, 'I / Daniel (+)', 'I\'m Daniel.', ['I am Daniel.'], 'Câu bình thường: I + am.')],
    'Bài BT-2, câu 1': [M(CHU, '', ['A', 'B', 'K'], 1, 'B đọc là /biː/, có âm /iː/ như three.', N('cb', 'B')), M(CHU, '', ['E', 'I', 'A'], 0, 'E đọc là /iː/.', N('ce', 'E'))],
    'Bài BT-2, câu 2': [M(CHU, '', ['G', 'Q', 'K'], 2, 'K đọc là /keɪ/, có âm /eɪ/ như eight.', N('ck', 'K')), M(CHU, '', ['G', 'J', 'D'], 1, 'J đọc là /dʒeɪ/, có âm /eɪ/ như eight.', N('cj', 'J'))],
    'Bài BT-2, câu 3': [M(CHU, '', ['Y', 'E', 'U'], 0, 'Y đọc là /waɪ/, có âm /aɪ/ như five.', N('cy', 'Y')), M(CHU, '', ['A', 'I', 'E'], 1, 'I đọc là /aɪ/, như five.', N('ci', 'I'))],
    'Bài BT-2, câu 4': [M(CHU, '', ['J', 'P', 'K'], 1, 'P đọc là /piː/, có âm /iː/ như three.', N('cp', 'P')), M(CHU, '', ['A', 'J', 'G'], 2, 'G đọc là /dʒiː/, có âm /iː/ như three.', N('cg', 'G'))],
    'Bài BT-2, câu 5': [M(CHU, '', ['H', 'E', 'I'], 0, 'H đọc là /eɪtʃ/, có âm cuối.', N('ch', 'H')), M(CHU, '', ['E', 'I', 'A'], 2, 'A đọc là /eɪ/, như eight.', N('ca', 'A'))]
  };

  /* KHEN VÀ SỬA SAI theo bảng Teacher language (docs/luong/hoc-toeic.md): [mã bắt đầu bằng, lời khen, khen đúng điều vừa làm, lời khi sai, điều cần nhìn lại]. Dòng khớp đầu tiên được dùng. */
  const LAI = 'Good try! Let’s look at it again.', NGHE = 'Bạn bấm nghe lại một lần, rồi làm câu tương tự.';
  const KHEN = [
    ['Bài 1-1', 'You’ve got it!', 'Bạn tìm đúng người.', LAI, 'Bạn đọc lại xem mỗi người nói gì.'],
    ['Bài 1-2', 'Good effort!', 'Giờ bạn so ba câu của mình với câu mẫu.'],
    ['Bài 2-1', 'Exactly right!', 'Bạn biết câu nào dùng lúc nào.', LAI, 'Bạn xem lại nghĩa của từng câu.'],
    ['Bài 2-2', 'Exactly right!', 'Bạn đáp đúng với câu người kia nói.', LAI, 'Bạn xem người kia đang chào, đưa đồ hay tạm biệt.'],
    ['Bài 3-1', 'Well done!', 'Bạn nghe ra đúng thông tin cần tìm.', LAI, NGHE],
    ['Bài 3-2', 'Well done!', 'Bạn không bị nhầm với tên và số nghe trước đó.', 'That’s a common mistake.', 'Trong đoạn này có hai tên và hai số phòng, nên dễ nhầm.'],
    ['Bài 3-3', 'You’ve got it!', 'Bạn nghe và điền đúng cả bốn chỗ.', LAI, 'Bạn đọc cả câu rồi nghe lại nhé.'],
    ['Bài 3-4, hỏi', 'Exactly right!', 'Bạn hiểu cách làm rồi, giờ mình nói nhé.', LAI, 'Bạn xem lại cách làm ở dưới nhé.'],
    ['Bài 3-4', 'Good effort!', 'Giờ bạn nghe câu mẫu và so với bản ghi của mình.'],
    ['Bài 4-4', 'Well done!', 'Bạn chọn đúng am, are hoặc not cho câu này.', LAI, 'Bạn xem câu này nói về I hay you, và đầu câu có No không.'],
    ['Bài 4-5', 'You’ve got it!', 'Bạn tự tìm ra lỗi và sửa được cả câu.', LAI, 'Bạn so câu của mình với câu đã sửa.'],
    ['Bài 4-6', 'Good effort!', 'Giờ bạn so ba câu của mình với câu mẫu.'],
    ['Bài 5-1', 'Exactly right!', 'Bạn nghe đúng số.', LAI, NGHE],
    ['Bài 5-2', 'Well done!', 'Bạn nghe và viết đủ từng số.', LAI, 'Bạn nghe lại và viết từng số một.'],
    ['Bài 5-3', 'You’ve got it!', 'Bạn đếm đúng và viết đúng chữ.', LAI, 'Bạn đếm lại, rồi xem kỹ cách viết của từ.'],
    ['Bài 6-2', 'Exactly right!', 'Bạn nghe đúng ngày.', LAI, 'Bạn nghe lại, để ý phần đứng trước day trong tên thứ.'],
    ['Bài 6-3', 'You’ve got it!', 'Bạn nhớ đúng thứ tự các thứ. Bạn xem mình đã viết hoa chữ đầu chưa nhé.', LAI, 'Bạn đọc lại các thứ từ Monday, rồi xem kỹ cách viết.'],
    ['Bài 7-1', 'Well done!', 'Bạn nghe được âm cuối của từ.', 'That’s a common mistake.', 'Hai từ này nghe rất gần nhau. Bạn nghe lại, để ý âm cuối.'],
    ['Bài 7-2', 'You’ve got it!', 'Bạn xếp đúng cả bảy từ.', LAI, 'Bạn đọc to từng từ, rồi so với từ mẫu.'],
    ['Bài 7-3, hỏi', 'Exactly right!', 'Bạn hiểu cách làm rồi, giờ mình nói nhé.', LAI, 'Bạn xem lại cách làm ở dưới nhé.'],
    ['Bài 7-3', 'Good effort!', 'Giờ bạn nghe bài mẫu, để ý âm cuối của nine và five.'],
    ['Bài 8-1', 'Exactly right!', 'Bạn chọn đúng câu cho việc cần nói.', LAI, 'Bạn xem lại mình cần hỏi hay cần trả lời.'],
    ['Bước 2, hỏi', 'Exactly right!', 'Bạn hiểu cách làm rồi, giờ mình nói nhé.', LAI, 'Bạn xem lại cách làm ở dưới nhé.'],
    ['Bước 2', 'Good effort!', 'Giờ bạn so câu mẫu với câu của mình nhé.'],
    ['Bài 8-2, hỏi', 'Exactly right!', 'Bạn hiểu cách làm rồi, giờ mình nói nhé.', LAI, 'Bạn xem lại cách làm ở dưới nhé.'],
    ['Bài 8-2', 'Good effort!', 'Giờ bạn nghe câu mẫu và so với bản ghi của mình.'],
    ['Bài 9-1', 'Well done!', 'Bạn nghe ra đúng thông tin cần tìm.', LAI, NGHE],
    ['Bài 9-2', 'You’ve got it!', 'Bạn nghe và điền đúng cả năm chỗ.', LAI, 'Bạn đọc cả câu rồi nghe lại nhé.'],
    ['Bài 9-3', 'Well done!', 'Bạn tìm đúng chỗ trong tin nhắn.', LAI, 'Bạn tìm lại dòng có thông tin này trong tin nhắn.'],
    ['Bài 9-4', 'Exactly right!', 'Bạn chọn đúng từ cho cả năm câu.', LAI, 'Bạn đọc cả câu trước khi chọn từ.'],
    ['Bài 9-5', 'Good effort!', 'Giờ bạn so tin nhắn của mình với bài mẫu.'],
    ['Bài 10-1', 'Exactly right!', 'Bạn nhớ được ý này của bài.', LAI, 'Bạn đọc giải thích, rồi thử một câu khác.'],
    ['Bài BT-1', 'Well done!', 'Bạn viết đúng cả câu.', LAI, 'Bạn xem dấu (+), (−) hay (?) rồi so với câu mẫu.'],
    ['Bài BT-2', 'Exactly right!', 'Bạn nghe đúng chữ cái.', 'That’s a common mistake.', 'Tên các chữ này nghe rất giống nhau. Bạn nghe lại nhé.']
  ];
  /* CHUYỂN Ý: HET = [vừa học xong gì, tiếp theo là gì] ở màn hết phần, theo thứ tự phần; NOI = lời dẫn ở câu đầu của một mảng mới trong cùng phần. */
  const HET = [
    ['Bạn vừa làm xong phần xem mình đã biết gì.', 'Tiếp theo, bạn sẽ gặp ba người mới học tiếng Anh, giống bạn.'],
    ['Bạn vừa gặp ba người mới học và viết ba câu về mình.', 'Tiếp theo, chúng ta sẽ học tám cách nói để chào hỏi.'],
    ['Bạn vừa học xong tám cách nói để chào hỏi.', 'Tiếp theo, bạn sẽ nghe người ta dùng các câu đó ở lớp học và ở khách sạn.'],
    ['Bạn vừa nghe hai cuộc nói chuyện và đóng vai khách.', 'Trong hai cuộc đó có nhiều câu với I’m và you’re. Tiếp theo, chúng ta sẽ học cách tạo những câu này.'],
    ['Bạn vừa học xong I am và you are.', 'Tiếp theo, bạn sẽ tự điền, tự sửa lỗi và viết câu của mình.'],
    ['Bạn vừa luyện xong I am và you are.', 'Tiếp theo là số và thứ, để bạn nói số phòng và hẹn ngày gặp. Nếu mệt, bạn nghỉ một lát rồi học tiếp nhé.'],
    ['Bạn vừa học xong số 0 đến 10 và bảy thứ trong tuần.', 'Tiếp theo, bạn sẽ nghe số phòng và ngày hẹn.'],
    ['Bạn vừa luyện xong số và thứ.', 'Tiếp theo, chúng ta sẽ tập đọc ba âm, để người khác nghe rõ bạn nói.'],
    ['Bạn vừa tập xong ba âm và âm cuối.', 'Tiếp theo, bạn sẽ nói chuyện với một người mới gặp.'],
    ['Bạn vừa nói chuyện xong với Laura.', 'Tiếp theo, bạn sẽ dùng mọi thứ đã học, ở quán cà phê và trong tin nhắn.'],
    ['Bạn vừa nghe, đọc và viết với những gì đã học trong buổi này.', 'Tiếp theo là tám câu ngắn, để xem bạn nhớ được gì.'],
    ['Bạn vừa làm xong tám câu cuối buổi.', 'Nếu đúng dưới 6 câu, bạn xem lại phần được nhắc trong lời giải thích trước khi học buổi 2. Còn phần luyện ở nhà thì bạn viết câu vào ngày mai, và học bảng chữ cái sau 3 ngày.'],
    ['Bạn vừa luyện viết câu và học bảng chữ cái. Vậy là bạn đã học hết Buổi 1.', '']
  ];
  const NOI = {
    'Bài 1-2': 'Bạn vừa đọc về ba người. Giờ bạn viết ba câu ngắn về mình.',
    'Bài 2-1, câu 1 đến 4': 'Bạn vừa xem nghĩa của tám cách nói. Giờ chúng ta xem mỗi câu dùng khi nào.',
    'Bài 2-2, câu 1': 'Bạn vừa ghép câu với lúc cần dùng. Giờ có người nói với bạn, bạn chọn câu đáp lại.',
    'Bài 3-2, câu 1': 'Bạn vừa nghe xong cuộc nói chuyện ở lớp. Giờ chúng ta sang quầy khách sạn.',
    'Phần 3, đọc theo 1': 'Bạn vừa nghe để tìm thông tin. Giờ bạn nhìn lời và đọc to theo.',
    'Bài 3-4, hỏi trước khi nói': 'Bạn vừa đọc theo hai cuộc nói chuyện. Giờ bạn sẽ đóng vai khách ở khách sạn.',
    'Bài 4-4, câu 1': 'Bạn vừa nghe lại các mẫu câu. Giờ bạn tự điền từ vào câu.',
    'Bài 4-5, câu 1': 'Bạn vừa tập điền am, are và not. Giờ bạn tìm lỗi rồi sửa lại cả câu.',
    'Bài 4-6': 'Bạn vừa tập sửa lỗi. Giờ bạn viết ba câu của mình.',
    'Bài 5-1, câu 1': 'Bạn vừa đọc theo các số. Giờ bạn nghe và chọn số.',
    'Bài 5-2, câu 1': 'Bạn vừa nghe từng số một. Giờ bạn nghe số phòng và số điện thoại.',
    'Bài 5-3, câu 1': 'Bạn vừa viết số bằng chữ số. Giờ bạn viết số bằng chữ tiếng Anh.',
    'Phần 6, đọc theo': 'Bạn vừa luyện xong phần số. Giờ chúng ta sang bảy thứ trong tuần.',
    'Bài 6-3, câu 1': 'Bạn vừa nghe tên các thứ. Giờ bạn tự viết tên thứ.',
    'Bài 7-2': 'Bạn vừa tập nghe âm cuối. Giờ bạn xếp các từ theo âm.',
    'Bài 7-3, hỏi trước khi nói': 'Bạn vừa nghe và phân biệt ba âm. Giờ bạn đọc to cả câu.',
    'Bước 2, hỏi trước khi nói': 'Bạn vừa chọn câu cho từng việc. Giờ bạn tự nói từng câu.',
    'Bài 8-2, hỏi trước khi nói': 'Bạn vừa nói từng câu một. Giờ bạn sẽ nói trọn một cuộc với Laura.',
    'Bài 9-3, câu 1': 'Bạn vừa nghe xong ở quán cà phê. Giờ bạn đọc một tin nhắn gửi cho Karim.',
    'Bài 9-4': 'Bạn vừa đọc tin nhắn. Giờ bạn dùng lại các từ chào hỏi đã học.',
    'Bài 9-5': 'Bạn vừa ôn lại các từ chào hỏi. Giờ bạn trả lời tin nhắn của Laura.',
    'Bảng chữ cái': 'Bạn vừa tập viết câu. Giờ chúng ta học bảng chữ cái, để sau này bạn đánh vần tên mình.'
  };
  const CHAM = ['mc', 'fill', 'open', 'match', 'cat'];
  A.COURSE_SESSIONS['toeic-nen'].forEach((b) => {
    b.loi = { combo: 'You’re making good progress! Bạn trả lời đúng {n} câu liên tiếp.', win: 'Well done! Bạn làm được phần này rồi. Mình học tiếp nhé.', nua: 'Good start!', gan: 'You’re close!', moi: ['Take your time. Bạn cứ từ từ làm nhé.', 'Give it a try! Bạn cứ thử nhé.', 'Don’t worry! Sai cũng không sao.'] };
    b.parts.forEach((p, i) => {
      p.het = HET[i];
      p.pages.forEach((q) => {
        const r = KHEN.find((x) => String(q.ma || '').startsWith(x[0]));
        if (r && q.kind !== 'passage') q.loi = { ok: r.slice(1, 3), no: r[3] ? r.slice(3, 5) : null }; else if (q.kind === 'tvideo') q.loi = { ok: ['Well done!', 'Bạn theo sát bài giảng tới cuối.'], no: ['Let’s look at it again.', 'Bạn xem lại các câu chưa đúng ở trên rồi qua phần luyện tập nhé.'] };
        if (NOI[q.ma]) q.noi = NOI[q.ma];
        const tt = (L, no) => L.map((t, k) => Object.assign({}, t, { loi: { ok: [k ? 'You didn’t give up. Well done!' : 'That’s much better than before!', 'Lần này bạn trả lời đúng rồi.'], no: ['Good try! Take your time.', no] } }));
        if (TT[q.ma] && CHAM.includes(q.kind)) q.tt = tt(TT[q.ma], (q.loi && q.loi.no && q.loi.no[1]) || 'Bạn xem lại phần giải thích nhé.');
        (q.segs || []).forEach((g) => { if (g.ask && TT[g.id]) g.tt = tt(TT[g.id], 'Bạn xem lại phần giải thích nhé.'); });
      });
    });
  });
})(window.App);
