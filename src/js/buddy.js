/* Bạn đồng hành: Bé Cam (nhây), Bé Đào (ngọt ngào), Bé Dâu (đanh đá).
   Mỗi bé có bộ biểu cảm SVG theo tình huống và bộ câu thoại riêng. Lựa chọn lưu trong store (giữ khi F5). */
(function (A) {
  const { store } = A;
  const INK = '#1F2430';

  /* ---------- Thân hình từng bé (viewBox 56×56) ---------- */
  const BODY = {
    cam: '<ellipse cx="28" cy="31" rx="24" ry="22" fill="#FF8A3D"/><ellipse cx="20" cy="20" rx="7" ry="4" fill="#FFB27A" opacity=".7"/><path d="M20 10c2-6 8-7 9-2" fill="none" stroke="#2F9E44" stroke-width="3" stroke-linecap="round"/><path d="M29 9c4-5 10-5 12-2-3 4-8 4-12 2z" fill="#43A047"/>',
    dao: '<path d="M28 10C12 10 4 21 4 32c0 13 11 22 24 22s24-9 24-22C52 21 44 10 28 10z" fill="#FFB199"/><path d="M28 10c-3 4-4 7-3 11" fill="none" stroke="#F08A70" stroke-width="2" stroke-linecap="round"/><ellipse cx="17" cy="21" rx="7" ry="4" fill="#FFD3C4" opacity=".8"/><path d="M29 10c3-7 12-8 15-4-4 5-10 6-15 4z" fill="#43A047"/>',
    dau: '<path d="M7 21c0-8 10-10 21-8 11-2 21 0 21 8 0 15-10 28-21 33C17 49 7 36 7 21z" fill="#E5384A"/><g fill="#FFE08A"><ellipse cx="13" cy="21" rx="1.3" ry="2"/><ellipse cx="43" cy="21" rx="1.3" ry="2"/><ellipse cx="11" cy="32" rx="1.3" ry="2"/><ellipse cx="45" cy="32" rx="1.3" ry="2"/><ellipse cx="19" cy="46" rx="1.3" ry="2"/><ellipse cx="37" cy="46" rx="1.3" ry="2"/><ellipse cx="28" cy="50" rx="1.3" ry="2"/></g><path d="M15 14l6-8 4 6 3-8 3 8 4-6 6 8c-7 4-19 4-26 0z" fill="#2F9E44"/>'
  };
  /* ---------- Bộ phận khuôn mặt ---------- */
  const P = {
    eyesOpen: `<circle cx="19" cy="27" r="3.2" fill="${INK}"/><circle cx="37" cy="27" r="3.2" fill="${INK}"/><circle cx="20" cy="26" r="1" fill="#fff"/><circle cx="38" cy="26" r="1" fill="#fff"/>`,
    eyesUp: `<circle cx="19" cy="25.5" r="3.2" fill="${INK}"/><circle cx="37" cy="25.5" r="3.2" fill="${INK}"/><circle cx="20" cy="24" r="1" fill="#fff"/><circle cx="38" cy="24" r="1" fill="#fff"/>`,
    eyesArc: `<path d="M15 27c2-3 6-3 8 0M33 27c2-3 6-3 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    eyesClosedSad: `<path d="M15 26c2 2 6 2 8 0M33 26c2 2 6 2 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    wink: `<path d="M15 27c2-3 6-3 8 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><circle cx="37" cy="27" r="3.2" fill="${INK}"/><circle cx="38" cy="26" r="1" fill="#fff"/>`,
    starEyes: '<path d="M19 22l1.6 3.4 3.7.4-2.8 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z" fill="#FFD43B" stroke="#B26A00" stroke-width=".8"/><path d="M37 22l1.6 3.4 3.7.4-2.8 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z" fill="#FFD43B" stroke="#B26A00" stroke-width=".8"/>',
    heartEyes: '<path d="M19 31c-5-3-6-6-4-8 1.5-1.5 3.3-.8 4 .6.7-1.4 2.5-2.1 4-.6 2 2 1 5-4 8z" fill="#E64980"/><path d="M37 31c-5-3-6-6-4-8 1.5-1.5 3.3-.8 4 .6.7-1.4 2.5-2.1 4-.6 2 2 1 5-4 8z" fill="#E64980"/>',
    shades: `<path d="M12 24h32" stroke="${INK}" stroke-width="2"/><rect x="12.5" y="23.5" width="12" height="7" rx="3" fill="${INK}"/><rect x="31.5" y="23.5" width="12" height="7" rx="3" fill="${INK}"/><path d="M15 25.5l3 0" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`,
    halfEyes: `<path d="M15 27h8M33 27h8" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M16 28a3 2.5 0 0 0 6 0M34 28a3 2.5 0 0 0 6 0" fill="${INK}"/>`,
    browsWorry: `<path d="M14 21l7 2M42 21l-7 2" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
    browsAngry: `<path d="M14 20l8 3.5M42 20l-8 3.5" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    browUp: `<path d="M33 20c2-2 6-2 8 0" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`,
    bigSmile: `<path d="M18 35c4 8 16 8 20 0z" fill="${INK}"/><path d="M23 39c3 2 7 2 10 0" fill="none" stroke="#FF5C5C" stroke-width="3" stroke-linecap="round"/>`,
    smile: `<path d="M21 36c3 3.5 11 3.5 14 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    tongue: `<path d="M20 35c4 4 12 4 16 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M29 37.5c0 4 5 4 5 0" fill="#FF6B81" stroke="${INK}" stroke-width="1.4"/>`,
    smirk: `<path d="M22 38c4 1.5 9 .5 12-3" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    oMouth: `<ellipse cx="28" cy="38" rx="2.6" ry="3" fill="${INK}"/>`,
    flat: `<path d="M23 38h10" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    frown: `<path d="M21 41c3-4 11-4 14 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    wobbly: `<path d="M19 41c3-3 5 1 9-2s6 1 9-1" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
    cheeks: '<circle cx="13" cy="34" r="3" fill="#FF8FA3" opacity=".7"/><circle cx="43" cy="34" r="3" fill="#FF8FA3" opacity=".7"/>',
    sweat: '<path d="M46 13c-3 5-3 8 0 9 3-1 3-4 0-9z" fill="#4DABF7"/>',
    tearDrop: '<path d="M17 31c-2 3-2 5 0 6 2-1 2-3 0-6z" fill="#4DABF7"/>',
    anger: '<path d="M44 6v4M44 14v4M40 12h-4M52 12h-4" stroke="#C92A2A" stroke-width="2.4" stroke-linecap="round"/>',
    dots: `<g fill="${INK}" opacity=".55"><circle cx="45" cy="9" r="1.8"/><circle cx="50" cy="5" r="1.4"/><circle cx="53" cy="1.8" r="1"/></g>`,
    sparkle: '<path d="M48 8l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2zM8 40l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="#FFD43B"/>',
    hearts: '<path d="M47 12c-3-2-4-4-2.6-5.3 1-1 2.2-.5 2.6.4.4-.9 1.6-1.4 2.6-.4C51 8 50 10 47 12z" fill="#E64980"/><path d="M9 16c-2-1.4-2.6-2.7-1.7-3.5.7-.6 1.5-.3 1.7.3.3-.6 1-.9 1.7-.3.9.8.3 2.1-1.7 3.5z" fill="#E64980"/>',
    flame: '<path d="M48 4c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 2 2 2 0-2-1-4 0-6z" fill="#FF6B00"/>',
    medal: '<path d="M39 44l-3 10 4-2 3 3 1-9z" fill="#1D4ED8"/><circle cx="43" cy="44" r="5.5" fill="#FFD43B" stroke="#B26A00" stroke-width="1.2"/><path d="M43 41.5v5" stroke="#B26A00" stroke-width="1.4" stroke-linecap="round"/>'
  };
  /* Biểu cảm theo tình huống: hi (chào), think (đang làm), ok (đúng), combo, sad (sai), win (hoàn thành) */
  const FACE = {
    cam: {
      hi: ['wink', 'bigSmile', 'cheeks'], think: ['eyesUp', 'oMouth', 'dots'], ok: ['eyesArc', 'tongue', 'cheeks'],
      combo: ['starEyes', 'bigSmile', 'flame', 'sparkle'], sad: ['eyesOpen', 'browsWorry', 'wobbly', 'sweat'],
      win: ['shades', 'bigSmile', 'medal', 'sparkle']
    },
    dao: {
      hi: ['eyesArc', 'smile', 'cheeks', 'hearts'], think: ['eyesUp', 'smile', 'cheeks', 'dots'], ok: ['eyesArc', 'bigSmile', 'cheeks', 'hearts'],
      combo: ['heartEyes', 'bigSmile', 'cheeks', 'sparkle'], sad: ['eyesOpen', 'browsWorry', 'frown', 'cheeks', 'tearDrop'],
      win: ['heartEyes', 'bigSmile', 'cheeks', 'medal']
    },
    dau: {
      hi: ['eyesOpen', 'browUp', 'smirk'], think: ['halfEyes', 'browUp', 'flat', 'dots'], ok: ['eyesOpen', 'browUp', 'smirk', 'sparkle'],
      combo: ['starEyes', 'smirk', 'flame'], sad: ['eyesOpen', 'browsAngry', 'frown', 'anger'],
      win: ['eyesArc', 'smirk', 'medal', 'sparkle']
    }
  };
  const ALIAS = { happy: 'ok', neutral: 'think' };

  /* ---------- Thông tin & câu thoại ---------- */
  A.BUDDIES = {
    cam: {
      name: 'Bé Cam', style: 'nhây', color: '#C2410C', tint: '#FFF0E3', accent: '#C2410C',
      desc: 'Lầy lội, hay chọc cười. Sai cũng được an ủi bằng một câu đùa.',
      pitch: 'Chọn Cam đi! Học với Cam không bao giờ buồn ngủ, sai cũng có câu đùa cho đỡ quê.', /* câu tự giới thiệu ở màn chọn bé lần đầu vào app (tour.js) */
      lines: {
        hi: ['Hế lô! Cam đây, học xíu rồi đi ăn vặt nha!', 'Ủa bạn tới rồi hả? Cam chờ nãy giờ mỏi cả cuống!'],
        think: ['Câu này dễ như ăn cam, làm liền!', 'Suy nghĩ kỹ nha, đừng chọn bừa như chọn người yêu.', 'Cam tin bạn, nhưng Cam vẫn hơi run.', 'Đọc kỹ đề, đừng để đề nó lừa nha.', 'Bài này hợp với bạn đó, thử xem.'],
        ok: ['Quá đỉnh luôn!', 'Chuẩn không cần chỉnh!', 'Ghê chưa, ghê chưa!', 'Đúng rồi, thưởng bạn một múi cam!', 'Não hôm nay chạy bằng vitamin C hả?'],
        combo: ['Combo x{n}! Đang cháy, ai cản nổi!', 'Combo x{n}! Cam phải đeo kính râm vì bạn chói quá!'],
        no: ['Ối dồi ôi, trật lất!', 'Toang nhẹ rồi bạn ơi', 'Sai mà vẫn duyên ghê', 'Chưa đúng rồi, đọc giải thích nha', 'Câu này hơi khó, xem lại nhé'],
        tease: ['Học xong bài này thì crush mới thấy bạn tỏa sáng.', 'Không sao, Cam cũng từng sai… hôm qua.', 'Sai một lần cho nhớ, sai hai lần là Cam chọc đó.', 'Bình tĩnh, câu sau gỡ lại liền.', 'Ghi chú cái này vô, thi hay ra lắm đó.'],
        win: ['Bạn làm Cam tự hào muốn lăn tròn luôn!', 'Xuất sắc! Cam đeo kính râm ăn mừng cái đã.'],
        meh: ['Chưa đủ 90% đâu nha, làm lại phát nữa là ngon!'],
        write: ['Tay gõ nhanh hơn Cam lăn nữa!', 'Gõ chuẩn ghê, Cam nể!'],
        tutor: ['Thắc mắc gì cứ bấm Cam hỏi nha!'],
        odds0: ['Quả cầu của Cam thấy… mây mù, mới {n}%. Học thêm cho trời quang nha!', 'Mới {n}% thôi, giờ mà thi là Cam lăn đi trốn luôn.'],
        odds1: ['{n}%! Nửa đường rồi, rán thêm xíu là thành nước cam ép thơm lừng.', 'Quả cầu báo {n}%, kèo chưa chắc đâu, luyện thêm đề nha!'],
        odds2: ['{n}% nè! Quả cầu sáng lấp lánh rồi, giữ nhịp này là ngon.', 'Cam đoán {n}% đó, giữ nhịp học này nha!'],
        odds3: ['{n}%! Quả cầu chói quá, Cam phải đeo kính râm.', 'Cam đoán tới {n}% lận, ngọt như cam sành. Nhớ giữ nhịp học nha!'],
        oddsWait: ['Quả cầu của Cam còn mờ tịt. Làm thêm {n} bài có chấm điểm là Cam phán liền!']
      }
    },
    dao: {
      name: 'Bé Đào', style: 'ngọt ngào', color: '#D6336C', tint: '#FFF0F3', accent: '#BE2366',
      desc: 'Dịu dàng, luôn khen và động viên. Hợp với ai mới học hoặc dễ nản.',
      pitch: 'Chọn Đào nha. Đào sẽ khen từng tiến bộ nhỏ và ở bên bạn những lúc muốn bỏ cuộc.', /* câu tự giới thiệu ở màn chọn bé lần đầu vào app (tour.js) */
      lines: {
        hi: ['Chào bạn yêu! Hôm nay mình học cùng nhau nha.', 'Đào nhớ bạn quá, vào học thôi nè!'],
        think: ['Bình tĩnh nha, Đào tin bạn làm được mà.', 'Từ từ đọc kỹ nhé, không cần vội đâu.', 'Câu này bạn học rồi đó, nhớ lại xíu nha.', 'Cố lên, Đào ở đây cổ vũ bạn nè.', 'Làm sai cũng không sao, cứ thử nhé.'],
        ok: ['Đúng rồi, cho bạn một bông hoa!', 'Giỏi quá đi, Đào thương ghê!', 'Bạn làm Đào vui cả ngày luôn.', 'Chuẩn rồi nè, tuyệt vời!', 'Đúng rồi, bạn tiến bộ quá trời!'],
        combo: ['Combo x{n}! Đào muốn xỉu vì bạn giỏi quá', 'Combo x{n}! Bạn là ngôi sao sáng nhất lớp luôn!'],
        no: ['Không sao đâu, mình cùng xem lại nha', 'Chưa đúng, đừng buồn nhé', 'Chưa đúng rồi, mình xem lý do nhé', 'Không sao, sai mới nhớ lâu nè', 'Làm lại lần nữa là nhớ, Đào tin bạn'],
        tease: ['Sai là để học, bạn đang làm rất tốt rồi.', 'Đọc lại giải thích nha, lần sau là nhớ liền.', 'Mỗi lỗi sai là một bước tiến đó bạn.', 'Hít thở sâu, mình làm câu tiếp nhé.', 'Đào vẫn tin bạn nhiều lắm.'],
        win: ['Bạn giỏi quá, Đào tặng bạn cả vườn hoa luôn!', 'Hoàn thành rồi nè, Đào tự hào về bạn lắm!'],
        meh: ['Mình gần tới rồi, làm lại một lần nữa là đạt nha.'],
        write: ['Chữ bạn gõ đẹp như hoa luôn!', 'Gõ đều tay ghê, giỏi quá!'],
        tutor: ['Thắc mắc gì cứ bấm Đào hỏi nha!'],
        odds0: ['Giờ mới {n}% thôi, nhưng còn thời gian mà, mình học từng chút nha.', 'Đào thấy {n}%. Đừng lo, mỗi ngày tiến một bước là được.'],
        odds1: ['{n}% rồi nè, bạn đang tiến bộ đó, cố thêm chút nữa nha.', 'Đào đoán {n}%, mình chăm luyện đề thêm là lên nhanh lắm.'],
        odds2: ['{n}%! Đào tin bạn sắp chạm đích rồi.', 'Đào thấy {n}% đó, bạn giỏi quá, giữ nhịp học này nha.'],
        odds3: ['{n}%! Bạn học tốt lắm, nhớ giữ sức khỏe tới ngày thi nha.', 'Tận {n}% luôn, Đào tự hào về bạn lắm!'],
        oddsWait: ['Đào chưa đủ dữ liệu để đoán. Bạn làm thêm {n} bài có chấm điểm nha, Đào xem liền.']
      }
    },
    dau: {
      name: 'Bé Dâu', style: 'đanh đá', color: '#C92A2A', tint: '#FFF0F0', accent: '#D0182F',
      desc: 'Khó tính, nói thẳng, chê thì cay. Hợp với ai cần bị "ép" mới chịu học.',
      pitch: 'Muốn lên trình nhanh thì chọn Dâu. Dâu nói thẳng, lười là nhắc liền, không nương tay.', /* câu tự giới thiệu ở màn chọn bé lần đầu vào app (tour.js) */
      lines: {
        hi: ['Tới rồi đó hả? Vô học lẹ, đừng lướt điện thoại nữa.', 'Hôm qua bỏ học đúng không? Dâu biết hết đó.'],
        think: ['Câu này dễ, đừng làm Dâu thất vọng.', 'Đọc kỹ vào, Dâu đang nhìn đó.', 'Chọn bừa là Dâu biết liền nha.', 'Câu này mà sai thì Dâu giận.', 'Tập trung! Điện thoại để xuống.'],
        ok: ['Được đấy, không tệ chút nào!', 'Đúng rồi! Thấy chưa, chịu khó là làm được.', 'Ờ, giỏi đó. Giữ phong độ nha.', 'Chuẩn luôn! Dâu biết bạn làm được mà.', 'Đúng rồi đó, Dâu hơi bất ngờ nha!'],
        combo: ['Combo x{n}! Thôi được, Dâu công nhận bạn giỏi.', 'Combo x{n}! Ờ… cũng ra gì đó.'],
        no: ['Ôi drama, ôi trái tim mong manh', 'Sai nữa hả? Dâu xỉu ngang', 'Câu này mà cũng sai được luôn', 'Đọc đề bằng mắt hay bằng niềm tin vậy?', 'Chưa đúng. Đọc giải thích kỹ vô'],
        tease: ['Muốn crush để ý thì làm 10 điểm đi rồi nói.', 'Lần sau sai nữa là Dâu không thèm nói chuyện đâu.', 'Đọc giải thích cho kỹ vào, đừng lướt.', 'Học bài kiểu này thì thi rớt là cái chắc.', 'Ghi vô sổ đi, đừng để Dâu nhắc lần hai.'],
        win: ['Được lắm. Lần này Dâu công nhận, nhưng đừng có kiêu.', 'Xong rồi à? Cũng nhanh đó. Mai học tiếp.'],
        meh: ['Chưa tới 90% mà đòi qua bài hả? Làm lại!'],
        write: ['Gõ chuẩn ghê! Nhanh thêm chút nữa là Dâu phục luôn.', 'Đúng hết luôn! Giỏi đó, mai giữ phong độ nha.'],
        tutor: ['Không rõ thì bấm Dâu hỏi, đừng đoán bừa!'],
        odds0: ['{n}% thôi đó. Học kiểu này mà đòi đậu hả? Vô luyện đề lẹ.', 'Dâu phán {n}%. Muốn đổi số thì đổi cách học đi.'],
        odds1: ['{n}%. Không tệ, nhưng cũng chưa có gì để khoe.', '{n}%, lưng chừng y như độ chăm của bạn vậy.'],
        odds2: ['{n}%. Được đó, lơ là một cái là tụt liền nha.', 'Dâu phán {n}%. Cũng ra gì đó, đừng có xả hơi.'],
        odds3: ['Dâu phán: {n}%. Lần này Dâu công nhận, nhưng đừng có kiêu.', '{n}% luôn. Cứ giữ vậy tới ngày thi, nghe chưa?'],
        oddsWait: ['Chưa làm đề mà đòi Dâu phán? Làm thêm {n} bài có chấm điểm rồi tính.']
      }
    }
  };

  /* Tên riêng do học viên đặt (bản demo lưu trên máy này, khi có tài khoản sẽ lưu theo tài khoản) */
  A.bName = (id) => { id = id || A.buddy(); const n = ((store.get().buddyNames || {})[id] || '').trim(); return n || A.BUDDIES[id].name; };
  const short = (n) => n.replace(/^Bé\s+/i, '');
  /* Chưa chọn bé: khách (chưa đăng nhập) theo DISPLAY.guestBuddy, mặc định Bé Dâu cho cùng màu đỏ với web giới thiệu (anh 30/12/2026); học viên là Bé Cam */
  A.buddy = () => { const b = store.get().buddy, g = A.auth && A.auth.guest ? (A.DISPLAY || {}).guestBuddy || 'dau' : ''; return A.BUDDIES[b] ? b : A.BUDDIES[g] ? g : 'cam'; };
  /* Màu thẻ (Flashcard…) theo bé đang chọn: CSS đọc html[data-buddy] */
  /* Phong cách bé áp cho toàn trang: html[data-bd] đổi màu nhấn (nút chính, mục đang chọn, liên kết, khung chào).
     Học viên tắt được ở Hồ sơ > Giao diện (profile.bdTheme = 'brand' giữ màu chuẩn The Tutors). */
  /* Bộ màu nhấn tính từ 1 màu (BUDDIES.*.accent, sửa ở admin; trống thì dùng color). Tự chỉnh đậm/nhạt để luôn đạt AA:
     ac: nền nút chính, chữ trắng >= 4.5:1; acI: chữ trên nền nhạt acT >= 4.5:1. */
  const hex = (c) => { c = String(c || '').trim(); if (/^#[0-9a-f]{3}$/i.test(c)) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return /^#[0-9a-f]{6}$/i.test(c) ? [1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16)) : null; };
  const toHex = (r) => '#' + r.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('').toUpperCase();
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const lum = (r) => { const c = r.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const toward = (c, to, bg, min) => { let t = 0, r = c; while (ratio(r, bg) < min && t < 1) { t += 0.04; r = mix(c, to, t); } return r; };
  A.accentSet = (color) => {
    const base = hex(color) || [225, 29, 42], W = [255, 255, 255], K = [0, 0, 0];
    const ac = toward(base, K, W, 4.6), acT = mix(base, W, 0.9), acI = toward(mix(ac, K, 0.12), K, acT, 4.8);
    return { ac: toHex(ac), acD: toHex(mix(ac, K, 0.25)), acT: toHex(acT), acI: toHex(acI), ratio: Math.round(Math.min(ratio(ac, W), ratio(acI, acT)) * 10) / 10, adjusted: toHex(ac) !== toHex(base) };
  };
  A.applyBuddyTheme = () => {
    const h = document.documentElement, B = A.BUDDIES[A.buddy()] || {}, on = ((store.get().profile || {}).bdTheme !== 'brand');
    h.dataset.bd = A.buddy(); h.dataset.bdt = on ? 'on' : 'off';
    const S = A.accentSet(B.accent || B.color), st = h.style;
    [['--bac', S.ac], ['--bacD', S.acD], ['--bacT', S.acT], ['--bacI', S.acI]].forEach(([k, v]) => st.setProperty(k, v));
  };
  try { A.applyBuddyTheme(); } catch (e) { /* chưa có store */ }
  A.buddyInfo = (id) => A.BUDDIES[id || A.buddy()];
  A.buddyArt = (mood = 'hi', sz = 56, fixed) => {
    const id = fixed || A.buddy(); mood = ALIAS[mood] || mood; if (!FACE[id][mood]) mood = 'hi';
    return `<svg class="mascot" data-mood="${mood}"${fixed ? ` data-fixed="${id}"` : ''} width="${sz}" height="${sz}" viewBox="0 0 56 56" aria-hidden="true" style="flex:none">${BODY[id]}${FACE[id][mood].map((k) => P[k]).join('')}</svg>`;
  };
  /* Giữ tên A.cam cho mọi chỗ cũ: tự dùng bé đang chọn */
  A.cam = (mood, sz) => A.buddyArt(mood, sz);
  const pick = (arr, seed) => arr[seed == null ? Math.floor(Math.random() * arr.length) : Math.abs(seed) % arr.length];
  A.lineText = (kind, seed, n, id) => { id = id || A.buddy(); const B = A.BUDDIES[id], me = short(A.bName(id)), def = short(B.name); let t = String(pick(B.lines[kind] || B.lines.ok, seed)).replace('{n}', n == null ? '' : n); if (me !== def) t = t.split(def).join(me); return t; };
  /* Câu thoại có gắn nhãn để đổi bé là đổi chữ ngay, không cần tải lại */
  A.line = (kind, seed = 0, n) => `<span data-line="${kind}" data-seed="${seed}"${n != null ? ` data-n="${n}"` : ''}>${A.esc(A.lineText(kind, seed, n))}</span>`;
  A.buddyName = () => `<b data-bname style="--bc:${A.buddyInfo().color}">${A.esc(A.bName())}</b>`;
  /* Bong bóng thoại của bé trong bài */
  A.buddySay = (kind, seed = 0, mood) => `<div class="bd-say">${A.buddyArt(mood || (kind === 'hi' ? 'hi' : kind === 'think' ? 'think' : kind), 40)}<p>${A.buddyName()}: ${A.line(kind, seed)}</p></div>`;
  /* Phản hồi sau mỗi câu: dòng kết quả trung tính trước, câu của bé (có hình + tên) sau */
  A.fbSay = (ok, result, kind, seed = 0, extra) => `<div class="fb ${ok ? 'ok' : 'no'} fbs"><div class="fbs-res">${ok ? A.icon.check(18) : A.icon.x(18)} ${result}</div><div class="fbs-say flex gap-2.5 items-center [&_p]:m-0 [&_p]:leading-[1.45] [&_p]:font-medium">${A.buddyArt(ok ? 'ok' : 'sad', 32)}<p>${A.buddyName()}: ${extra != null ? extra : A.line(kind || (ok ? 'ok' : 'no'), seed)}</p></div></div>`;
  /* Hàng chip chọn nhanh */
  /* Chọn bé: dùng chung thanh chọn dạng viên (.sh-seg) của app. 'stage' = bản lớn trong khung chào ở Trang chủ */
  A.buddyChips = (mode) => `<div class="bd-row${mode === 'stage' ? ' bd-row-stage w-full' : ''}">${mode === 'stage' ? '' : '<span class="muted">Bạn đồng hành</span>'}<div class="sh-seg bd-seg self-auto" role="radiogroup" aria-label="Chọn bạn đồng hành">${Object.keys(A.BUDDIES).map((id) => { const B = A.BUDDIES[id]; return `<button class="bd-chip" role="radio" data-buddy="${id}" aria-checked="${A.buddy() === id}" title="${A.esc(B.name + ': ' + B.desc)}" style="--bc:${B.color};--bt:${B.tint}">${A.buddyArt('hi', mode === 'stage' ? 34 : 24, id)}<span><b data-bname-of="${id}">${A.esc(A.bName(id))}</b><small>${B.style}</small></span></button>`; }).join('')}</div></div>`;
  /* Thẻ chọn đầy đủ, có câu ví dụ để hiểu phong cách */
  A.buddyCards = () => `<div class="bd-cards grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3.5">${Object.keys(A.BUDDIES).map((id) => { const B = A.BUDDIES[id], on = A.buddy() === id, ex = (k, m, label) => `<div class="bd-ex flex gap-2 items-start [&_span]:text-14 [&_span]:leading-[1.45]">${A.buddyArt(m, 30, id)}<div><small>${label}</small><span>${A.esc(A.lineText(k, 0, 5, id))}</span></div></div>`; return `<article class="bd-card${on ? ' on' : ''}" style="--bc:${B.color};--bt:${B.tint}" data-bcard="${id}"><div class="flex items-center gap-3 [&_h3]:text-19 [&_h3]:text-[color:var(--bc)]">${A.buddyArt('hi', 64, id)}<div><h3>${A.esc(A.bName(id))}</h3><span class="inline-block text-12 font-bold px-2.5 py-0.5 rounded-full bg-[color:var(--bt)] border border-[color-mix(in_srgb,var(--bc)_30%,transparent)] text-[color-mix(in_srgb,var(--bc)_75%,#000)]">${B.style}</span></div></div><label class="bd-rename flex flex-col gap-1 text-12 font-bold text-mute uppercase tracking-[.04em] [&_input:focus]:[outline:none] [&_input:focus]:border-[color:var(--bc)]"><span>Đặt tên riêng</span><input data-brename="${id}" value="${A.esc((store.get().buddyNames || {})[id] || '')}" maxlength="16" placeholder="${B.name}" autocomplete="off"></label><p class="muted">${A.esc(B.desc)}</p>${ex('ok', 'ok', 'Khi bạn làm đúng')}${ex('no', 'sad', 'Khi bạn làm sai')}${ex('think', 'think', 'Khi đang làm bài')}<div class="flex gap-0.5 flex-wrap p-1.5 rounded-12 bg-soft2" aria-label="Bộ biểu cảm">${['hi', 'think', 'ok', 'ok', 'sad', 'win'].map((m) => `<span title="${{ hi: 'Chào', think: 'Đang nghĩ', ok: 'Đúng', combo: 'Combo', sad: 'Sai', win: 'Hoàn thành' }[m]}">${A.buddyArt(m, 34, id)}</span>`).join('')}</div><button class="btn btn-sm ${on ? 'b-g' : 'b-o'}" data-buddy="${id}">${on ? A.icon.check(16) + ' Đang đồng hành' : 'Chọn ' + A.esc(A.bName(id))}</button></article>`; }).join('')}</div>`;

  /* Đổi bé: cập nhật ngay mọi mascot, câu thoại, chip, thẻ trên trang */
  A.buddyRefresh = (cards) => {
    document.querySelectorAll('svg.mascot[data-mood]:not([data-fixed])').forEach((el) => { if (el.closest('[data-re]')) return; /* màn React tự vẽ lại (sự kiện buddy:change) */ el.outerHTML = A.buddyArt(el.dataset.mood, +el.getAttribute('width')); });
    document.querySelectorAll('[data-line]').forEach((el) => { el.textContent = A.lineText(el.dataset.line, +el.dataset.seed, el.dataset.n); });
    document.querySelectorAll('[data-bname]').forEach((el) => { el.textContent = A.bName(); el.style.setProperty('--bc', A.buddyInfo().color); });
    document.querySelectorAll('[data-bname-of]').forEach((el) => { el.textContent = A.bName(el.dataset.bnameOf); });
    document.querySelectorAll('.bd-chip').forEach((el) => el.setAttribute('aria-checked', el.dataset.buddy === A.buddy()));
    const c = document.querySelector('.bd-cards'); if (c && cards && !c.closest('[data-re]')) c.outerHTML = A.buddyCards();
    A.applyBuddyTheme();
    window.dispatchEvent(new CustomEvent('buddy:change'));
  };
  A.setBuddy = (id) => {
    if (!A.BUDDIES[id] || A.buddy() === id) return;
    store.get().buddy = id; store.save();
    A.buddyRefresh(true);
    if (document.querySelector('.gx-open')) { if (A.rerenderView) A.rerenderView(); return; } /* màn mở đầu khách: bé nói trong bong bóng của màn, không bật thêm thông báo */
    A.toast && A.toast(A.bName() + ': ' + A.lineText('hi', 0));
  };
  A.renameBuddy = (id, name) => {
    const N = store.get().buddyNames = store.get().buddyNames || {};
    name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 16);
    if (!name || name === A.BUDDIES[id].name) delete N[id]; else N[id] = name;
    store.save(); A.buddyRefresh(true);
    A.toast && A.toast('Đã đổi tên thành ' + A.bName(id));
  };
  document.addEventListener('change', (e) => { const t = e.target; if (t.dataset && t.dataset.brename) A.renameBuddy(t.dataset.brename, t.value); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.brename) e.target.blur(); }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-buddy]'); if (b) { e.preventDefault(); A.setBuddy(b.dataset.buddy); } }, true);
})(window.App);
