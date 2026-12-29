/* Thêm 2 module: Shadowing (nghe, ghi âm nói theo, nghe lại) và Câu mẫu Writing (kho cụm câu + ghép câu).
   Nội dung trung tâm tự soạn theo dạng đề VSTEP / APTIS. */
(function (A) {
  Object.assign(A.MODULES, {
    shadow: { id: 'shadow', name: 'Shadowing', href: '#/module/shadowing', price: A.MODULE_PRICE, trial: 2, tam: true, menu: true, desc: 'Bạn nghe câu mẫu, nói theo rồi nghe lại giọng mình để so sánh.', tips: ['{n} bài, mỗi bài 5 câu mẫu cho phần Nói VSTEP, APTIS', 'Câu mẫu là giọng máy đọc', 'Bạn tự nghe và tự so, app không chấm phát âm'], color: '#BE185D', tint: '#FDECF4' },
    phrase: { id: 'phrase', name: 'Câu mẫu Writing', unit: 'nhóm', href: '#/module/cau-mau', price: A.MODULE_PRICE, trial: 2, tam: true, menu: true, desc: 'Các câu mẫu để mở bài, chuyển ý và kết luận khi viết thư, bài luận.', tips: ['{n} nhóm, mỗi nhóm 6 câu mẫu cho thư và bài luận VSTEP, APTIS', 'Mỗi câu có nghĩa tiếng Việt và cách dùng', 'Học xong có bài ghép câu để nhớ lâu hơn'], color: '#4338CA', tint: '#EEF0FF' }
  });
  /* Màn hình: next/man/module/Shadowing.tsx, CauMau.tsx (React). File này giữ thông tin module và nội dung */

  /* ================= Shadowing ================= */
  A.SHADOW = [
    { id: 'me', name: 'Giới thiệu bản thân', lv: 'B1', s: ['My name is Lan, and I come from a small town in the north.', 'I’m currently working as an accountant in Hanoi.', 'In my free time, I usually go jogging in the park near my house.', 'I’ve been learning English for about three years.', 'I want to improve my speaking so that I can travel more confidently.'] },
    { id: 'weekend', name: 'Sở thích và cuối tuần', lv: 'B1', s: ['At the weekend, I like to sleep a bit later than usual.', 'On Saturday mornings, I often have coffee with my old friends.', 'I’m really into cooking, especially traditional Vietnamese dishes.', 'Sometimes we go for a short trip to the countryside.', 'It helps me relax and get ready for the new week.'] },
    { id: 'home', name: 'Quê hương', lv: 'B1', s: ['My hometown is famous for its beautiful beaches and fresh seafood.', 'It’s much quieter than big cities like Ho Chi Minh City.', 'The people there are friendly and always ready to help.', 'However, there aren’t many job opportunities for young people.', 'I hope my hometown will develop without losing its charm.'] },
    { id: 'work', name: 'Công việc và học tập', lv: 'B1–B2', s: ['What I like most about my job is meeting new people every day.', 'The most difficult part is dealing with tight deadlines.', 'I usually make a to-do list at the beginning of each week.', 'Working in a team has taught me to listen to other opinions.', 'In the future, I’d like to take on more responsibility.'] },
    { id: 'opinion', name: 'Nêu ý kiến (Part 3)', lv: 'B2', s: ['In my opinion, learning a foreign language opens many doors.', 'First of all, it gives you a clear advantage when looking for a job.', 'Another benefit is that you can understand other cultures better.', 'For example, I made friends with people from Japan through English.', 'All things considered, I believe it’s an investment worth making.'] },
    { id: 'solution', name: 'Thảo luận giải pháp (Part 2)', lv: 'B2', s: ['I think the best option would be a weekly sports day.', 'The main reason is that it encourages everyone to take part.', 'A free gym membership sounds good, but many people wouldn’t use it.', 'A healthy lunch menu is useful, although it doesn’t involve exercise.', 'That’s why I’d choose the sports day over the other two options.'] }
  ];
  /* ================= Câu mẫu Writing ================= */
  A.PHRASES = [
    { id: 'open-mail', name: 'Mở thư', use: 'Thư / Email', p: [
      ['I am writing to enquire about the English course advertised on your website.', 'Tôi viết thư này để hỏi về khóa học tiếng Anh được quảng cáo trên trang web của quý vị.', 'Trang trọng'],
      ['I am writing with regard to my recent order.', 'Tôi viết thư liên quan đến đơn hàng gần đây của tôi.', 'Trang trọng'],
      ['Thank you for your email. It was great to hear from you.', 'Cảm ơn email của bạn. Rất vui khi nhận được tin bạn.', 'Thân mật'],
      ['Sorry I haven’t written for so long, but I’ve been really busy.', 'Xin lỗi lâu rồi mình không viết thư, dạo này mình bận quá.', 'Thân mật'],
      ['I hope this email finds you well.', 'Mong bạn vẫn khỏe khi nhận được thư này.', 'Thân mật / Trung tính'],
      ['Further to our phone conversation, I would like to confirm the details.', 'Tiếp theo cuộc điện thoại của chúng ta, tôi xin xác nhận lại các chi tiết.', 'Trang trọng']] },
    { id: 'request', name: 'Nêu mục đích và yêu cầu', use: 'Thư / Email', p: [
      ['I would be grateful if you could send me more information.', 'Tôi rất biết ơn nếu quý vị có thể gửi thêm thông tin.', 'Trang trọng'],
      ['Could you please let me know whether there are any places left?', 'Quý vị vui lòng cho tôi biết còn chỗ trống không?', 'Trang trọng'],
      ['I would like to request a full refund.', 'Tôi muốn yêu cầu hoàn tiền toàn bộ.', 'Phàn nàn'],
      ['I am afraid I must complain about the service I received.', 'Tôi e rằng tôi phải phàn nàn về dịch vụ tôi đã nhận.', 'Phàn nàn'],
      ['Would you mind helping me with something?', 'Bạn có phiền giúp mình một việc không?', 'Thân mật'],
      ['I was wondering if you could give me some advice.', 'Mình đang nghĩ không biết bạn có thể cho mình lời khuyên không.', 'Thân mật']] },
    { id: 'close-mail', name: 'Kết thư', use: 'Thư / Email', p: [
      ['I look forward to hearing from you.', 'Tôi mong sớm nhận được hồi âm của quý vị.', 'Trang trọng'],
      ['Please do not hesitate to contact me if you need any further information.', 'Xin đừng ngần ngại liên hệ nếu quý vị cần thêm thông tin.', 'Trang trọng'],
      ['Thank you in advance for your help.', 'Cảm ơn trước vì sự giúp đỡ của quý vị.', 'Trang trọng'],
      ['Write back soon and tell me all your news.', 'Viết thư lại sớm và kể mình nghe mọi chuyện nhé.', 'Thân mật'],
      ['Give my love to your family.', 'Gửi lời thăm gia đình bạn nhé.', 'Thân mật'],
      ['Let me know what you think.', 'Cho mình biết bạn nghĩ sao nhé.', 'Thân mật']] },
    { id: 'intro', name: 'Mở bài luận', use: 'Bài luận', p: [
      ['It is often argued that technology has made our lives easier.', 'Người ta thường cho rằng công nghệ đã làm cuộc sống dễ dàng hơn.', 'Diễn đạt lại đề'],
      ['In recent years, there has been a growing debate about online learning.', 'Những năm gần đây, có nhiều tranh luận về việc học trực tuyến.', 'Đặt vấn đề'],
      ['This essay will discuss both views before giving my own opinion.', 'Bài luận này sẽ bàn về cả hai quan điểm trước khi đưa ra ý kiến riêng.', 'Nêu hướng bài'],
      ['There are several reasons for this trend, as well as some possible solutions.', 'Có vài nguyên nhân cho xu hướng này, cũng như một số giải pháp khả thi.', 'Nêu hướng bài'],
      ['While some people believe that cities are better places to live, others disagree.', 'Trong khi một số người cho rằng thành phố là nơi tốt hơn để sống, những người khác không đồng ý.', 'Hai quan điểm'],
      ['Nowadays, more and more young people are choosing to work from home.', 'Ngày nay, ngày càng nhiều người trẻ chọn làm việc tại nhà.', 'Đặt vấn đề']] },
    { id: 'opinion', name: 'Nêu quan điểm', use: 'Bài luận', p: [
      ['In my opinion, the advantages clearly outweigh the disadvantages.', 'Theo tôi, ưu điểm rõ ràng nhiều hơn nhược điểm.', 'Quan điểm'],
      ['I strongly believe that education should be free for everyone.', 'Tôi tin chắc rằng giáo dục nên miễn phí cho mọi người.', 'Quan điểm mạnh'],
      ['From my point of view, this is a positive development.', 'Theo quan điểm của tôi, đây là một bước phát triển tích cực.', 'Quan điểm'],
      ['I partly agree with this statement.', 'Tôi đồng ý một phần với nhận định này.', 'Đồng ý một phần'],
      ['It seems to me that the government should take more action.', 'Với tôi, có vẻ như chính phủ nên hành động nhiều hơn.', 'Quan điểm nhẹ'],
      ['Personally, I am in favour of a four-day working week.', 'Cá nhân tôi ủng hộ tuần làm việc bốn ngày.', 'Quan điểm']] },
    { id: 'add', name: 'Thêm ý và ví dụ', use: 'Bài luận', p: [
      ['Firstly, online courses allow students to study at their own pace.', 'Thứ nhất, khóa học trực tuyến cho phép học viên học theo tốc độ riêng.', 'Liệt kê'],
      ['In addition, it saves a great deal of time and money.', 'Thêm vào đó, nó tiết kiệm rất nhiều thời gian và tiền bạc.', 'Thêm ý'],
      ['Another important point is that people become more independent.', 'Một điểm quan trọng khác là con người trở nên tự lập hơn.', 'Thêm ý'],
      ['For example, many students in Vietnam now learn English through apps.', 'Ví dụ, nhiều học sinh ở Việt Nam hiện học tiếng Anh qua ứng dụng.', 'Ví dụ'],
      ['A good illustration of this is the rise of electric motorbikes.', 'Một minh họa rõ cho điều này là sự phát triển của xe máy điện.', 'Ví dụ'],
      ['As a result, air quality in big cities has improved.', 'Kết quả là chất lượng không khí ở các thành phố lớn đã cải thiện.', 'Kết quả']] },
    { id: 'contrast', name: 'Đối lập và nhượng bộ', use: 'Bài luận', p: [
      ['However, there are also some serious drawbacks.', 'Tuy nhiên, cũng có một số nhược điểm nghiêm trọng.', 'Đối lập'],
      ['On the other hand, studying alone can be lonely.', 'Mặt khác, học một mình có thể cô đơn.', 'Đối lập'],
      ['Although public transport is cheap, it is often crowded.', 'Mặc dù giao thông công cộng rẻ, nó thường đông đúc.', 'Nhượng bộ'],
      ['Despite these benefits, many people are still unconvinced.', 'Bất chấp những lợi ích này, nhiều người vẫn chưa bị thuyết phục.', 'Nhượng bộ'],
      ['It is true that cities offer more jobs; nevertheless, living costs are high.', 'Đúng là thành phố có nhiều việc làm; tuy vậy, chi phí sống cao.', 'Nhượng bộ'],
      ['In contrast, life in the countryside is slower and more relaxed.', 'Ngược lại, cuộc sống ở nông thôn chậm và thư thái hơn.', 'Đối lập']] },
    { id: 'conclude', name: 'Kết luận', use: 'Bài luận', p: [
      ['In conclusion, I believe that both sides have valid points.', 'Tóm lại, tôi tin rằng cả hai phía đều có lý.', 'Kết luận'],
      ['To sum up, the benefits of this trend are greater than its problems.', 'Tóm lại, lợi ích của xu hướng này lớn hơn vấn đề của nó.', 'Kết luận'],
      ['All things considered, governments and individuals must work together.', 'Xét mọi mặt, chính phủ và cá nhân phải cùng hành động.', 'Kết luận'],
      ['Overall, it is clear that this problem has no simple solution.', 'Nhìn chung, rõ ràng vấn đề này không có giải pháp đơn giản.', 'Kết luận'],
      ['For these reasons, I would recommend investing in public transport.', 'Vì những lý do này, tôi đề xuất đầu tư vào giao thông công cộng.', 'Đề xuất'],
      ['If these steps are taken, the situation will improve in the near future.', 'Nếu thực hiện các bước này, tình hình sẽ cải thiện trong tương lai gần.', 'Dự đoán']] }
  ];
})(window.App);
