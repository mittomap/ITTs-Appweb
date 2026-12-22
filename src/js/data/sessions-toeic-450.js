/* TOEIC 450: nội dung các buổi đã soạn (video tương tác, cấu trúc trang 'tvideo': src/js/views/tvideo.js).
   Buổi 1 là BÀI MẪU: video chữ tự dựng (scripts/toeic-mau/dung-video.js), để thử luồng dừng, hỏi, rẽ nhánh. Có video thật thì dán link YouTube
   và đặt lại mốc trong admin › Nội dung học › Khóa học › TOEIC 450 › Buổi 1. Các buổi còn lại lấy tên từ A.SYLLABUS và hiện "Sắp mở". */
(function (A) {
  A.COURSE_SESSIONS = A.COURSE_SESSIONS || {};
  A.COURSE_SESSIONS['toeic-450'] = [
    { id: 't45s1', no: 1, title: 'Từ loại theo vị trí', sub: 'Nhận ra chỗ cần danh từ, động từ, tính từ, trạng từ (Part 5)', mins: 20,
      focus: [['Ngữ pháp', 'Danh từ, động từ, tính từ, trạng từ đứng ở đâu trong câu'], ['Dạng đề', 'Part 5: điền từ vào câu'], ['Cách học', 'Video tương tác, rồi bài luyện ngắn']],
      parts: [
        { key: 'video', name: 'Video', title: 'Từ loại theo vị trí', mins: 2,
          tips: ['Nhìn từ ngay trước và ngay sau chỗ trống trước khi đọc cả câu.', 'Nhìn từ ngay sau chỗ trống trước: có danh từ thì chọn tính từ. Không có thì sau the, a, an cần danh từ. Nói rõ cách làm: trạng từ.', 'Trả lời sai thì video có đoạn giảng lại đúng chỗ bạn nhầm. Câu trong đoạn giảng lại không tính điểm.'],
          pages: [
            { kind: 'tvideo', p: 'Từ loại theo vị trí trong câu Part 5', instr: 'Đây là video mẫu, chưa có tiếng. Xem và trả lời câu hỏi khi video dừng.', src: 'assets/toeic/mau-tu-loai.mp4',
              segs: [
                { id: 'd1', name: 'Mỗi từ loại có một chỗ đứng', note: 'Trong câu cơ bản, danh từ đứng đầu câu và sau động từ, động từ đứng giữa. Ví dụ: The manager signed the contract.', from: 0, to: 14,
                  ask: { kind: 'mc', p: 'The ___ signed the contract yesterday.', opts: ['manage', 'manager', 'managerial', 'managed'], a: 1, ex: 'Sau the và trước động từ signed cần một danh từ chỉ người: manager (người quản lý).' }, goBy: ['d2a', '', 'd2b', 'd2a'], goOk: 'd3' },
                { id: 'd2a', name: 'Vì sao không dùng động từ ở đây?', note: 'Cụm bắt đầu bằng the cần một danh từ, có thể có tính từ đứng trước: the manager, the new manager. Động từ (manage) không đứng ở đây.', from: 14, to: 24, next: 'd3' },
                { id: 'd2b', name: 'Vì sao không dùng tính từ ở đây?', note: 'Tính từ cần một danh từ ngay sau nó: the managerial team. Đứng một mình trước động từ thì phải là danh từ.', from: 24, to: 34, next: 'd3' },
                { id: 'd3', name: 'Tính từ đứng trước danh từ', note: 'a / an / the + tính từ + danh từ. Đuôi hay gặp: -ful, -ive, -al, -able.', from: 34, to: 48,
                  ask: { kind: 'mc', p: 'We had a very ___ meeting with the client.', opts: ['success', 'successfully', 'successful', 'succeed'], a: 2, ex: 'Ngay sau chỗ trống là danh từ meeting, ngay trước là very, nên cần tính từ: successful.' }, goOk: 'd4', goNo: 'd3x' },
                { id: 'd3x', name: 'Xem lại: tìm danh từ đứng sau chỗ trống', note: 'We had a very ___ meeting: có danh từ meeting ngay sau, nên chỗ trống là tính từ.', from: 48, to: 58,
                  ask: { kind: 'mc', p: 'She gave a ___ answer to the customer.', opts: ['clear', 'clearly', 'clarity', 'clearness'], a: 0, ex: 'Ngay sau chỗ trống là danh từ answer nên cần tính từ: clear.' }, next: 'd4' },
                { id: 'd4', name: 'Trạng từ đi với động từ', note: 'Trạng từ nói rõ việc được làm như thế nào: checks the report carefully.', from: 58, to: 72,
                  ask: { kind: 'open', p: 'Viết dạng đúng của careful: He checked the invoice ___.', a: 'carefully', acc: [], ex: 'Từ này nói rõ việc kiểm tra được làm như thế nào, nên là trạng từ: carefully.' }, goNo: '@lai', next: 'd5' },
                { id: 'd5', name: 'Ba câu hỏi trước khi chọn đáp án', note: 'Ngay sau chỗ trống có danh từ không? Không có, phía trước là the, a, an? Từ cần điền nói rõ cách làm?', from: 72, to: 84 }
              ],
              ex: 'Nhìn từ đứng ngay trước và ngay sau chỗ trống để biết cần từ loại nào.' }
          ] },
        { key: 'practice', name: 'Bài luyện', title: 'Part 5: chọn đúng từ loại', mins: 12,
          tips: ['Đọc phần quanh chỗ trống trước, đủ để chọn thì không cần dịch cả câu.', 'Đuôi -tion, -ment, -er thường là danh từ; -ly thường là trạng từ.', 'Chưa chắc thì hỏi: từ này nói về người, vật (tính từ) hay về cách làm (trạng từ)?'],
          pages: [
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'The company will announce its ___ next Monday.', opts: ['decide', 'decision', 'decisive', 'decisively'], a: 1, ex: 'Sau its (tính từ sở hữu) cần danh từ: decision (quyết định).' },
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'Please read the instructions ___ before using the machine.', opts: ['careful', 'care', 'carefully', 'caring'], a: 2, ex: 'Từ cần điền nói rõ việc đọc được làm như thế nào, nên là trạng từ: carefully.' },
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'Our hotel offers ___ rooms at a low price.', opts: ['comfort', 'comfortably', 'comforts', 'comfortable'], a: 3, ex: 'Ngay sau chỗ trống là danh từ rooms nên cần tính từ: comfortable.' },
            { kind: 'cat', instr: 'Bấm thẻ rồi bấm nhóm để xếp.', p: 'Xếp mỗi từ vào đúng nhóm từ loại', groups: [['Danh từ', ['payment', 'employer']], ['Tính từ', ['helpful', 'active']], ['Trạng từ', ['quickly', 'recently']]], ex: 'Đuôi -ment, -er thường là danh từ; -ful, -ive là tính từ; -ly là trạng từ.' },
            { kind: 'hot', instr: 'Chạm vào từ dùng sai từ loại.', p: 'Từ nào dùng sai từ loại?', s: 'The new [[assist]] answered the phone politely.', ex: 'Sau The new cần danh từ chỉ người: assistant. Assist là động từ.' },
            { kind: 'mc', instr: 'Chọn từ đúng để điền vào chỗ trống.', p: 'Ms. Lee is responsible for the ___ of new staff.', opts: ['train', 'trained', 'training', 'trainable'], a: 2, ex: 'Sau the và trước of cần danh từ: training (việc đào tạo).' }
          ] }
      ],
      self: [['Tôi nói được danh từ, động từ, tính từ, trạng từ đứng ở đâu trong câu.', 'Xem lại video từ đầu, để ý các ô màu.'], ['Tôi chọn được từ loại đúng trong câu Part 5 mà không cần dịch cả câu.', 'Làm lại phần Bài luyện, chỉ nhìn từ trước và sau chỗ trống.']] }
  ];
})(window.App);
