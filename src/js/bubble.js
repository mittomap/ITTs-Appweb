/* Bong bóng lời bé ở góc phải: kho câu riêng cho từng bé, chọn theo ngữ cảnh.
   Ưu tiên: sự kiện vừa xảy ra (sai liên tiếp, combo, sắp hết tim, xong buổi, điểm yếu, làm vội, chậm ở một dạng)
   → tình trạng (khóa sắp hết hạn, lâu chưa học, streak) → trang đang mở → giờ trong ngày → câu chung.
   Không lặp lại các câu vừa hiện. {n} {t} {c} {d} được thay bằng số liệu thật. */
(function (A) {
  const { store } = A;
  const B = {
    cam: {
      rush: ['Ê ê, mấy câu vừa rồi bấm nhanh quá mà trật hoài. Đọc hết đề rồi hẵng chọn nha.', 'Chậm lại xíu nè. Đọc kỹ từng đáp án rồi hẵng chọn nha.'],
      slowWrong: ['Dạng “{t}” đang làm bạn vướng nè. Đọc lại giải thích, chưa hiểu thì bấm Hỏi Mentor câu này nha.', 'Cam thấy dạng “{t}” làm hơi lâu mà chưa chắc. Ôn lại lý thuyết của dạng này rồi làm tiếp nha.'],
      slowOk: ['Dạng “{t}” làm đúng rồi mà hơi lâu. Xem mẹo ở trang Tiến độ là nhanh hơn liền.', 'Đúng ngon lành, chỉ là dạng “{t}” còn hơi chậm. Luyện thêm vài câu là quen tay.'],
      wrongStreak: ['Sai 2 câu liền rồi, chậm lại xíu, đọc kỹ đề là ổn liền.', 'Cam cũng sai hoài nè, mình đọc lại giải thích rồi làm tiếp nha.', 'Hít sâu một cái, câu sau Cam cá là bạn làm được.'],
      lowHeart: ['Còn 1 tim thôi! Câu này làm chắc ăn nha.', 'Tim còn 1, Cam run quá nè. Đọc kỹ từng đáp án nha.', 'Giữ tim cuối giùm Cam với, nhắm kỹ rồi hẵng bấm.'],
      combo: ['Combo x{n}! Tay này là tay vàng rồi.', 'x{n} câu đúng liền! Cam xin chữ ký trước nha.', 'Đúng {n} câu liền, đỉnh thật!'],
      sessionDone: ['Xong bài học rồi! Thưởng một ly trà sữa đi, Cam cho phép.', 'Một bài học nữa xong, bạn đang đi đúng hướng đó.', 'Học xong rồi thì nghỉ xíu, mai mình học tiếp nha.'],
      weak: ['Dạng “{t}” đang hơi đuối nè. Thử Luyện nhanh dạng này 5 phút nha.', 'Cam soi thấy dạng “{t}” hay sai. Luyện riêng vài câu là lên liền.'],
      expiry: ['Hạn học {c} còn {d} ngày thôi đó. Gia hạn sớm cho khỏi đứt mạch nha.', 'Psst, {c} sắp hết hạn ({d} ngày). Cam nhắc trước kẻo quên.'],
      back: ['Lâu quá không gặp! Cam tưởng bạn quên Cam rồi.', 'Bạn về rồi! Làm 5 phút cho nóng máy lại nha.', 'Cam ngồi đợi mấy hôm nay đó. Học lại nhẹ nhàng thôi nè.'],
      streak: ['Chuỗi {n} ngày rồi! Giữ lửa giùm Cam nha.', '{n} ngày liền không nghỉ, bạn là chiến thần đó.', 'Streak {n} ngày, đừng để nó tắt nha.'],
      home: ['Hôm nay học gì đây? Cam đề xuất học tiếp bài đang dở.', 'Mở app là đã thắng một nửa rồi đó.', 'Làm 1 bài thôi cũng được, miễn là đều nha.'],
      practice: ['Không cần bấm giờ đâu, cứ luyện thoải mái trước đã.', 'Đề nào chưa làm thì làm thử, sai đâu Cam giải thích đó.', 'Luyện nhanh 5 phút mỗi ngày là đủ lên tay rồi.'],
      mock: ['Thi thử thì nhớ ngồi chỗ yên tĩnh nha.', 'Làm đủ 4 kỹ năng mới biết mình đang ở đâu đó.', 'Thi thử xong nhớ đọc lại câu sai nha, chỗ đó mới lên điểm.'],
      modules: ['Module này mà luyện đều là nhớ lâu lắm đó.', 'Mỗi ngày một bài nhỏ thôi, đừng ôm hết một lúc.', 'Cam thích module này nhất nè, thử đi!'],
      notebook: ['Sổ tay dày lên rồi đó! Ôn lại vài từ nha.', 'Thử chế độ Flashcard đi, đoán nghĩa trước rồi lật.', 'Từ nào thuộc rồi thì đánh dấu để ôn từ còn lại nha.'],
      progress: ['Nhìn biểu đồ lên đều mà Cam vui ghê.', 'Chỗ nào thấp thì luyện thêm chỗ đó, dễ mà.'],
      course: ['Đi từng bài học một, đừng nhảy cóc nha.', 'Học chắc bài này rồi hẵng sang bài kế nha.'],
      profile: ['Đặt mục tiêu XP mỗi ngày vừa sức thôi nha.', 'Muốn đổi bạn đồng hành hả? Cam buồn xíu thôi.'],
      morning: ['Chào buổi sáng! Học 10 phút trước khi ra khỏi nhà là tuyệt.', 'Sáng sớm đầu óc tỉnh nhất đó, học liền đi.'],
      noon: ['Nghỉ trưa học vài câu cho tỉnh ngủ nha.', 'Ăn trưa xong làm 5 phút Luyện nhanh nè.'],
      afternoon: ['Chiều rồi, làm vài câu cho đỡ buồn ngủ nha.', 'Giờ này làm một bài nghe là hợp nè.'],
      evening: ['Tối rồi, học xíu rồi đi chơi nha.', 'Buổi tối học từ vựng là nhớ lâu nhất đó.'],
      late: ['Khuya rồi đó! Học xong bài này đi ngủ nha.', 'Thức khuya hại da lắm, Cam nói thiệt.'],
      general: ['Thắc mắc gì cứ bấm Cam hỏi nha!', 'Học phí, lộ trình, cách dùng app: bấm Cam là có câu trả lời.', 'Cam ở đây nè, cần gì cứ gọi.']
    },
    dao: {
      rush: ['Mình chậm lại một chút nha, đọc hết đề và các đáp án rồi hẵng chọn.', 'Không cần vội đâu bạn, đọc kỹ rồi hẵng chọn. Đào chờ được mà.'],
      slowWrong: ['Dạng “{t}” có vẻ đang khó với bạn. Mình xem lại giải thích nha, chưa hiểu thì bấm Hỏi Mentor câu này nhé.', 'Dạng “{t}” mình ôn lại phần lý thuyết một chút nhé, rồi làm tiếp sẽ dễ hơn.'],
      slowOk: ['Bạn làm dạng “{t}” đúng lắm, chỉ hơi lâu thôi. Xem mẹo ở trang Tiến độ nha.', 'Dạng “{t}” bạn làm chắc rồi, luyện thêm chút là nhanh hơn ngay.'],
      wrongStreak: ['Không sao đâu, sai để nhớ lâu hơn mà. Đào ở đây nè.', 'Mình chậm lại chút nha, đọc giải thích rồi làm tiếp.', 'Sai liên tiếp là dấu hiệu nên nghỉ 1 phút đó, uống nước đã nha.'],
      lowHeart: ['Còn 1 tim, mình bình tĩnh làm từng câu nha.', 'Đào tin bạn giữ được tim cuối này.', 'Đọc kỹ đề thêm một lần nữa nha, không cần vội.'],
      combo: ['Combo x{n}! Đào tự hào về bạn lắm.', '{n} câu đúng liền, giỏi quá đi!', 'x{n} rồi đó, bạn tiến bộ thấy rõ luôn.'],
      sessionDone: ['Xong một bài rồi, bạn làm tốt lắm.', 'Hôm nay bạn đã cố gắng nhiều rồi, nghỉ ngơi nha.', 'Mỗi bài xong là một bước gần mục tiêu hơn đó.'],
      weak: ['Dạng “{t}” mình luyện thêm chút là ổn ngay, Đào đi cùng bạn.', 'Thử Luyện nhanh dạng “{t}” nha, đọc kỹ mẹo trước khi làm.'],
      expiry: ['Hạn học {c} còn {d} ngày nữa nha.', 'Đào nhắc nhẹ: {c} sắp hết hạn trong {d} ngày.'],
      back: ['Chào mừng bạn quay lại! Mình bắt đầu nhẹ nhàng thôi nha.', 'Đào nhớ bạn lắm đó. Làm vài câu khởi động nha.', 'Không sao đâu, quay lại là quý rồi.'],
      streak: ['{n} ngày liên tiếp rồi, bạn kiên trì quá.', 'Chuỗi {n} ngày, Đào thấy bạn giỏi lắm.', 'Giữ nhịp {n} ngày này nha, đều đặn là thắng.'],
      home: ['Hôm nay mình học tiếp bài đang dở nha.', 'Làm xong việc hôm nay là đủ rồi, không cần học dồn đâu.', 'Bạn đã sẵn sàng chưa? Đào sẵn sàng rồi nè.'],
      practice: ['Luyện không bấm giờ trước, quen rồi mới bấm giờ nha.', 'Sai câu nào thì đọc kỹ giải thích, Đào ghi mẹo sẵn rồi.', 'Mỗi ngày một đề nhỏ là đủ tiến bộ rồi.'],
      mock: ['Làm thi thử như thi thật, sẽ đỡ hồi hộp hơn đó.', 'Thi thử xong mình cùng xem lại điểm từng phần nha.'],
      modules: ['Luyện từng chút mỗi ngày là nhớ lâu lắm.', 'Module này rất hợp để ôn nhẹ nhàng nè.', 'Làm một bài thôi cũng tốt rồi.'],
      notebook: ['Ôn lại sổ tay một chút nha, từ cũ dễ quên lắm.', 'Thử chế độ Flashcard nhé, nhìn hình đoán từ vui lắm.', 'Mỗi ngày ôn 10 từ là đủ rồi đó.'],
      progress: ['Bạn tiến bộ từng ngày đó, nhìn nè.', 'Kỹ năng nào thấp mình luyện thêm từ từ nha.'],
      course: ['Học theo thứ tự từng bài học sẽ dễ hiểu hơn nha.', 'Bài nào chưa chắc thì học lại, không sao đâu.'],
      profile: ['Mục tiêu nhỏ mà đều quan trọng hơn mục tiêu lớn đó.', 'Bạn có thể đặt tên riêng cho Đào nữa đó.'],
      morning: ['Chào buổi sáng! Một ngày học vui nha.', 'Sáng nay học vài từ mới nhé.'],
      noon: ['Nghỉ trưa thư giãn với vài câu nhẹ nhàng nha.', 'Trưa rồi, nhớ ăn uống đầy đủ rồi học tiếp nha.'],
      afternoon: ['Buổi chiều vui vẻ! Học một chút nha.', 'Chiều rồi, mình ôn lại bài sáng nay nhé.'],
      evening: ['Buổi tối yên tĩnh, học vào lắm đó.', 'Tối nay mình học một bài nhỏ nha.'],
      late: ['Khuya rồi, học xong bài này nghỉ sớm nha.', 'Ngủ đủ giấc cũng giúp nhớ từ đó, đi ngủ sớm nha.'],
      general: ['Thắc mắc gì cứ bấm Đào hỏi nha!', 'Chưa rõ gói học hay cách dùng app thì bấm vào Đào nha.', 'Đào luôn ở đây cổ vũ bạn.']
    },
    dau: {
      rush: ['Bấm nhanh vậy rồi sai hoài là sao? Đọc hết đề đi rồi hẵng chọn.', 'Chậm lại! Không ai bấm giờ đâu, đọc kỹ từng đáp án cho Dâu.'],
      slowWrong: ['Dạng “{t}” làm lâu mà vẫn sai đó. Đọc lại giải thích, không hiểu thì bấm Hỏi Mentor câu này liền.', 'Dạng “{t}” đang yếu đó. Ôn lại lý thuyết rồi làm tiếp, đừng đoán bừa.'],
      slowOk: ['Dạng “{t}” đúng đó, nhưng chậm quá. Xem mẹo ở trang Tiến độ đi.', 'Đúng rồi mà dạng “{t}” còn chậm. Luyện thêm cho nhanh tay.'],
      wrongStreak: ['Sai 2 câu liền rồi đó. Chậm lại, đọc kỹ đề giùm Dâu.', 'Đừng bấm vội nữa. Đọc giải thích xong làm lại là được.', 'Bình tĩnh! Bạn làm được, chỉ là đang hơi vội thôi.'],
      lowHeart: ['Còn đúng 1 tim. Câu này mà ẩu là Dâu giận thật đó.', 'Tim cuối rồi, tập trung cho Dâu xem nào.', 'Đọc kỹ từng đáp án đi, đừng đoán.'],
      combo: ['Combo x{n}! Được đó, Dâu công nhận.', 'x{n} câu liền? Ờ, giỏi thật đó.', 'Đúng {n} câu liền. Thấy chưa, chịu khó là làm được.'],
      sessionDone: ['Xong bài học rồi. Làm tốt lắm, mai học tiếp đúng giờ nha.', 'Hoàn thành rồi đó. Dâu khen đó, nhớ giữ phong độ.', 'Một bài học nữa xong. Cứ đều vậy là đạt mục tiêu.'],
      weak: ['Dạng “{t}” đang yếu nhất đó. Luyện riêng nó đi, Dâu theo dõi.', 'Dâu thấy hết rồi nha, dạng “{t}” hay sai. Luyện nhanh 5 phút đi.'],
      expiry: ['Hạn học {c} còn {d} ngày. Gia hạn sớm đi, đừng để sát nút.', 'Nhắc lần này thôi nha: {c} sắp hết hạn, còn {d} ngày.'],
      back: ['Mấy hôm nay đi đâu vậy? Thôi, vô học lại liền nè.', 'Về rồi hả? Làm 5 phút cho Dâu xem nào.', 'Không học mấy hôm là quên đó. Ôn lại liền đi.'],
      streak: ['{n} ngày liền rồi. Được, nhưng đừng để đứt đó.', 'Chuỗi {n} ngày, Dâu ấn tượng đó nha.', 'Giữ {n} ngày này cho Dâu, nghỉ một hôm là tiếc lắm.'],
      home: ['Vô học đi, bài đang dở đang chờ đó.', 'Hôm nay chưa học hả? Làm liền một bài đi.', 'Mục tiêu hôm nay đó, đừng để Dâu nhắc lần hai.'],
      practice: ['Luyện không bấm giờ cho quen tay, rồi bấm giờ cho thật.', 'Sai câu nào đọc giải thích câu đó, đừng lướt.', 'Một đề mỗi ngày thôi, nhưng làm cho đàng hoàng.'],
      mock: ['Thi thử thì làm nghiêm túc như thi thật nha.', 'Làm xong nhớ xem lại phần thấp điểm nhất.'],
      modules: ['Module này luyện đều là lên tay thấy rõ đó.', 'Làm một bài cho đàng hoàng, hơn làm năm bài qua loa.'],
      notebook: ['Sổ tay để ôn chứ không phải để ngắm đâu nha.', 'Mở Flashcard ra ôn đi, đoán nghĩa trước khi lật.', 'Từ nào thuộc thật rồi mới đánh dấu nha.'],
      progress: ['Kỹ năng nào thấp thì luyện kỹ năng đó, đơn giản vậy thôi.', 'Biểu đồ đẹp đó, giữ cho nó đẹp tiếp nha.'],
      course: ['Học theo thứ tự, đừng nhảy cóc.', 'Bài nào dưới 90% thì học lại cho chắc.'],
      profile: ['Mục tiêu XP đặt rồi thì làm cho đủ nha.', 'Đổi bạn đồng hành hả? Dâu không giận đâu… chắc vậy.'],
      morning: ['Dậy rồi thì học 10 phút đi, sáng là tỉnh nhất.', 'Buổi sáng mà học là cả ngày nhẹ đầu.'],
      noon: ['Trưa rồi, làm vài câu rồi nghỉ.', 'Nghỉ trưa mà lướt điện thoại thì học vài câu đi.'],
      afternoon: ['Chiều rồi, làm một bài nghe cho tỉnh nha.', 'Còn sức thì luyện thêm một đề nhỏ.'],
      evening: ['Tối rồi, học xong một bài hẵng xem phim.', 'Buổi tối là giờ vàng để ôn từ đó.'],
      late: ['Khuya rồi! Xong bài này là đi ngủ, nghe chưa.', 'Học khuya quá mai mệt đó, nghỉ sớm đi.'],
      general: ['Không rõ thì bấm Dâu hỏi, đừng đoán bừa!', 'Bấm vào Dâu mà hỏi nè, Dâu trả lời liền.', 'Dâu đang theo dõi tiến độ đó nha.']
    }
  };
  A.BUBBLES = B;

  const RK = 'itts-bub-recent', EK = 'itts-bub-ev';
  const recent = () => { try { return JSON.parse(sessionStorage.getItem(RK) || '[]'); } catch (e) { return []; } };
  const short = (n) => n.replace(/^Bé\s+/i, '');
  const page = (h) => {
    h = h || A.loc.hash || '#/';
    const r = A.routeArea(h); /* khu vực theo sơ đồ URL ở routes.js */
    return { home: 'home', practice: 'practice', exam: 'practice', mock: 'mock', mockTest: 'mock', notebook: 'notebook', mistakes: 'course', modules: 'modules', progress: 'progress', course: 'course', profile: 'profile' }[r] || null;
  };
  const tod = () => { const h = new Date().getHours(); return h >= 23 || h < 5 ? 'late' : h < 11 ? 'morning' : h < 14 ? 'noon' : h < 18 ? 'afternoon' : 'evening'; };
  const daysIdle = () => { const k = Object.keys(store.get().activity || {}).sort().pop(); return k ? Math.floor((Date.now() - new Date(k + 'T00:00:00').getTime()) / 864e5) : null; };

  A.awayDays = () => Math.max(0, (daysIdle() || 0) - 1); /* số ngày trọn không học (học 24, quay lại 27 là nghỉ 25 và 26); hôm nay hoặc hôm qua có học thì 0 */

  /* Báo sự kiện cho bé: kind = wrongStreak | lowHeart | combo | sessionDone | weak | rush | slowWrong | slowOk (nhịp học, pace.js) */
  A.buddyEvent = (kind, data) => {
    A.buddyEventAt = Date.now();
    sessionStorage.setItem(EK, JSON.stringify({ kind, data: data || {}, at: Date.now() }));
    if (kind !== 'sessionDone') window.dispatchEvent(new CustomEvent('buddy:event'));
  };
  const takeEvent = () => {
    let e = null; try { e = JSON.parse(sessionStorage.getItem(EK) || 'null'); } catch (x) { /* bỏ qua */ }
    if (!e) return null;
    /* Xong buổi được giữ tới trang kế tiếp; các sự kiện khác chỉ còn ý nghĩa trong 20 giây */
    if (e.kind === 'sessionDone' && A.routeArea(A.loc.hash) === 'lesson') return null;
    sessionStorage.removeItem(EK);
    return e.kind === 'sessionDone' || Date.now() - e.at < 20000 ? e : null;
  };

  /* Chọn câu: trả về { text, ctx } */
  A.bubbleLine = (h) => {
    const id = A.buddy(), bank = B[id] || B.cam, def = short(A.BUDDIES[id].name), me = short(A.bName(id));
    const ev = takeEvent(), vars = {};
    let ctx = null;
    if (ev && bank[ev.kind]) { ctx = ev.kind; Object.assign(vars, ev.data); }
    const seen = JSON.parse(sessionStorage.getItem('itts-bub-once') || '{}'), pg = page(h);
    /* Trang danh sách Khóa học đã có thẻ nâng cấp và giá ngay đó: không bật lời nhắc hết hạn để khỏi che giá */
    const onList = /^#\/khoa-hoc\/?$/.test(h || A.loc.hash || '');
    if (!ctx && A.account && !(A.auth && A.auth.trial) && ['home', 'profile', 'course', 'modules'].includes(pg) && !onList && !seen.expiry) {
      const a = A.account(), my = A.myCourse ? A.myCourse() : '', S = a.soon || [], s = S.find((x) => x.cid === my) || (my && a.active.some((x) => x.cid === my) ? null : S.slice().sort((x, y) => x.left - y.left)[0]); /* chỉ nhắc chặng đang học; gói khác sắp hết hạn đã có ở thẻ Tài khoản của tôi */
      if (s) { ctx = 'expiry'; vars.c = s.short; vars.d = s.left; seen.expiry = 1; }
    }
    /* Hết hạn hẳn: bé không rủ học vui vẻ như bình thường */
    if (!ev && A.account && !(A.auth && (A.auth.guest || A.auth.trial)) && ['home', 'profile', 'course', 'lesson'].includes(pg)) { const a = A.account(); if (a.items.length && !a.active.length) return { text: A.uiTx('hzExpSay'), ctx: 'expired', ev: false }; }
    if (!ctx && !seen.back) { const d = daysIdle(); if (d != null && d >= 3) { ctx = 'back'; seen.back = 1; } }
    if (!ctx) {
      const n = store.streak ? store.streak() : 0, opts = [];
      if (pg) opts.push(pg, pg, pg, pg);
      opts.push(tod(), tod());
      if (n >= 3) { opts.push('streak', 'streak'); vars.n = n; }
      opts.push('general');
      ctx = opts[Math.floor(Math.random() * opts.length)];
    }
    if (!ev && A.loaiHV && A.loaiHV() === 'moi' && !A.daLam()) ctx = 'general'; /* chưa mua, chưa làm bài nào: chưa có buổi đang dở để nhắc */
    if (A.auth && A.auth.guest && !ev) ctx = 'general'; /* khách: chưa có buổi đang dở, chuỗi ngày hay giờ học riêng, chỉ dùng câu chung */
    sessionStorage.setItem('itts-bub-once', JSON.stringify(seen));
    const rec = recent();
    const fill = (t) => t.replace(/\{(\w)\}/g, (m, k) => (vars[k] != null ? vars[k] : ''));
    const fresh = (c) => (bank[c] || []).filter((t) => !rec.includes(fill(t)));
    /* Hết câu mới trong ngữ cảnh này: chuyển sang trang đang mở, giờ trong ngày, câu chung; cùng lắm lấy câu cũ nhất */
    let cands = fresh(ctx);
    if (!cands.length && !ev) for (const c of A.auth && A.auth.guest ? ['general'] : [pg, tod(), 'general']) { if (c && fresh(c).length) { ctx = c; cands = fresh(c); break; } }
    if (!cands.length) { const pool = bank[ctx] || bank.general; cands = [pool.slice().sort((x, y) => rec.indexOf(fill(x)) - rec.indexOf(fill(y)))[0]]; }
    let text = fill(cands[Math.floor(Math.random() * cands.length)]);
    if (me !== def) text = text.split(def).join(me);
    rec.push(text); sessionStorage.setItem(RK, JSON.stringify(rec.slice(-10)));
    return { text, ctx, ev: !!ev };
  };
  A.bubblePage = page;
})(window.App);
