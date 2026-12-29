/* Danh mục khóa học theo kỳ thi và mục tiêu đầu ra */
(function (A) {
  /* Mỗi kỳ thi có nhiều khóa theo mục tiêu đầu ra. owned: học viên đã sở hữu (dữ liệu mẫu cho bản demo).
     content: khóa đã có bài học. Hiện chỉ VSTEP B1 có nội dung. */
  A.EXAMS = {
    VSTEP: { color: '#E11D2A', full: 'Chứng chỉ tiếng Anh bậc 3–5 theo khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam' },
    APTIS: { color: '#0F766E', full: 'Bài thi tiếng Anh APTIS của Hội đồng Anh' }
  };
  A.LEVEL_COLORS = { A2: '#0E7490', B1: '#15803D', B2: '#1D4ED8', C1: '#6D28D9', '6': '#B45309' };
  A.COURSES = [
    { id: 'vstep-a2', fit: 'Mới bắt đầu hoặc mới có nền A1', way: 'Học lại phần nền từ đầu, mỗi bài làm quen thêm một dạng câu VSTEP', altOf: '', out: 'A2 vững', title: 'Pre-VSTEP', exam: 'VSTEP', target: 'A2', targetName: 'A2 vững', band: 'Pre-VSTEP · cầu nối sang B1', owned: false, content: false, sessions: 36, mins: 180, hours: 108 /* 36 bài × 3 giờ, gồm luyện đề (Khung 9 chặng VSTEP, 29/12/2026) */, perWeek: 3,
      cover: '', short: 'Bạn học lại ngữ pháp, từ vựng A1–A2 và làm quen dạng đề VSTEP trước khi vào khóa B1.' },
    { id: 'vstep-a2ft', fit: 'Đã học tiếng Anh, muốn ôn nền A2 nhanh hơn', way: 'Học gộp ngữ pháp, từ vựng A2 trong 24 bài, mỗi bài làm quen thêm một dạng câu VSTEP', altOf: 'vstep-a2', out: 'A2 vững', title: 'VSTEP A2 Nhanh', exam: 'VSTEP', target: 'A2', lvlLabel: 'Nhanh', targetName: 'A2 vững', band: '24 bài, học nhanh hơn', owned: false, content: false, sessions: 24, mins: 240, hours: 96 /* 24 bài × 4 giờ (Khung 9 chặng VSTEP; Team academic chốt 30/12/2026) */, perWeek: 3,
      cover: '', short: 'Lộ trình 24 bài lên nền A2 cho bạn muốn học nhanh hơn, có làm quen dạng đề VSTEP.' },
    { id: 'vstep-b1', fit: 'Đã có nền A2, cần chứng chỉ B1', way: 'Học nền tiếng Anh rồi luyện ngay dạng đề VSTEP. Cuối khóa có thi thử trọn đề trên máy', altOf: '', out: 'B1 · VSTEP 4.0–5.5', exam: 'VSTEP', target: 'B1', targetName: 'Đạt B1', band: 'Điểm VSTEP 4.0–5.5', owned: true, content: false, sessions: 36, mins: 180, hours: 108 /* 36 bài × 3 giờ, gồm luyện đề (Khung 9 chặng VSTEP, 29/12/2026) */, perWeek: 3,
      cover: '', short: 'Bạn luyện đủ 4 kỹ năng theo đúng dạng đề VSTEP bậc 3–5 để đạt B1, có thi thử trọn đề trên máy.' },
    { id: 'vstep-b1ft', fit: 'Đã có nền A2, muốn lên B1 trong ít bài hơn', way: 'Học nền tiếng Anh rồi luyện ngay dạng đề VSTEP trong 27 bài. Cuối chặng có thi thử trọn đề trên máy', altOf: 'vstep-b1', out: 'B1 · VSTEP 4.0–5.5', title: 'VSTEP B1 Nhanh', exam: 'VSTEP', target: 'B1', lvlLabel: 'Nhanh', targetName: 'Đạt B1', band: '27 bài, học nhanh hơn', owned: true, content: true, sessions: 27, mins: 240, hours: 108 /* 27 bài × 4 giờ (Khung 9 chặng VSTEP; Team academic chốt 30/12/2026) */, perWeek: 3,
      cover: '', short: 'Chương trình 27 bài lên B1 cho bạn muốn học nhanh hơn, vừa ôn kiến thức vừa luyện đủ 4 kỹ năng theo dạng đề VSTEP.' },
    { id: 'vstep-b2', fit: 'Đã đạt B1, muốn lên B2', way: 'Luyện các dạng bài khó và 4 dạng bài luận, có 3 lần thi thử đủ 4 kỹ năng', altOf: '', out: 'B2 · VSTEP 6.0–8.0', exam: 'VSTEP', target: 'B2', targetName: 'Bứt tốc B2', band: 'Điểm VSTEP 6.0–8.0', owned: true, content: false, sessions: 36, mins: 180, hours: 108 /* 36 bài × 3 giờ, gồm luyện đề (Khung 9 chặng VSTEP, 29/12/2026) */, perWeek: 3,
      cover: '', short: 'Bạn luyện đọc bài học thuật, nghe bài giảng, viết 4 dạng bài luận và nói về các chủ đề xã hội để lên B2.' },
    { id: 'vstep-b2ft', fit: 'Đã đạt B1, muốn lên B2 trong ít bài hơn', way: 'Luyện các dạng bài khó và 4 dạng bài luận trong 30 bài, có 2 lần thi thử đủ 4 kỹ năng', altOf: 'vstep-b2', out: 'B2 · VSTEP 6.0–8.0', title: 'VSTEP B2 Nhanh', exam: 'VSTEP', target: 'B2', lvlLabel: 'Nhanh', targetName: 'Bứt tốc B2', band: '30 bài, học nhanh hơn', owned: true, content: false, sessions: 30, mins: 240, hours: 120 /* 30 bài × 4 giờ (Khung 9 chặng VSTEP; Team academic chốt 30/12/2026) */, perWeek: 3,
      cover: '', short: 'Chương trình 30 bài lên B2 cho bạn muốn học nhanh hơn, vừa ôn kiến thức vừa luyện dạng đề VSTEP mức B2.' },
    { id: 'vstep-b1ct', speed: 'rush', fit: 'Có nền A1+ đến A2, cần B1 gấp', way: 'Bạn tự học trên app, vào thẳng dạng đề, không học lại phần nền. Có 3 đề thi thử đủ 4 kỹ năng và phần chữa lỗi sau mỗi đề', out: 'B1 · trung bình 4 kỹ năng từ 4.0', title: 'VSTEP B1 Cấp tốc', exam: 'VSTEP', altOf: 'vstep-b1', target: 'B1', lvlLabel: 'Cấp tốc', targetName: 'Đạt B1 (bậc 3)', band: 'Trung bình 4 kỹ năng từ 4.0', owned: false, content: false, sessions: 12, mins: 300, perWeek: 3, hours: 60,
      cover: '', short: 'Lộ trình 12 bài, mỗi bài khoảng 5 giờ tự học, học 3 bài mỗi tuần thì xong trong 4 tuần. Bạn học cách làm từng kỹ năng, luyện chiến thuật rồi thi thử và chữa lỗi.' },
    /* Anh 17/12/2026: B2 Cấp tốc dựng như khóa cấp tốc thật, cùng cấu trúc Sheet sale như B1 Cấp tốc (đầu vào → đầu ra, buổi·giờ·tuần, khung 4 bước, học liệu, danh sách buổi ở A.SYLLABUS).
       18/12/2026: số liệu theo tab "B2 cấp tốc" của Sheet sale (15 buổi, 5 tuần; Sheet ghi "đề xuất, chưa chốt").
       29/12/2026 (Team academic chọn): B1, B2 Cấp tốc là tự học trên app, mở theo gói tháng, không còn là lớp có giáo viên bán riêng. Sửa ở admin › Nội dung học › Khóa học */
    { id: 'vstep-b2ct', speed: 'rush', fit: 'Nền B1 khá, cần B2 gấp', way: 'Bạn tự học trên app, vào thẳng dạng đề B2, không học lại phần nền. Có 3 đề thi thử đủ 4 kỹ năng và phần chữa lỗi sau mỗi đề', out: 'B2 · trung bình 4 kỹ năng từ 6.0', title: 'VSTEP B2 Cấp tốc', exam: 'VSTEP', altOf: 'vstep-b2', target: 'B2', lvlLabel: 'Cấp tốc', targetName: 'Đạt B2 (bậc 4)', band: 'Trung bình 4 kỹ năng từ 6.0', owned: false, content: false, sessions: 15, mins: 300, perWeek: 3, hours: 75,
      cover: '', short: 'Lộ trình 15 bài, mỗi bài khoảng 5 giờ tự học, học 3 bài mỗi tuần thì xong trong 5 tuần. Bạn luyện viết luận, làm các câu bậc 4 ở phần Nghe, Đọc, tập lập luận rồi thi thử và chữa lỗi.' },
    /* A2 Cấp tốc: anh 28/12/2026 chốt mỗi tốc độ đủ 3 chặng; 12 bài × 5 giờ, tự học 100% trên app (Sheet 9 chặng, tab "Cấp tốc A1>A2"). Không có lớp nên không nằm trong GOAL.classes */
    { id: 'vstep-a2ct', speed: 'rush', fit: 'Đã học tiếng Anh, còn hổng nền A1 đến A2, cần lên B1 sớm', way: 'Mỗi bài học gộp ngữ pháp, từ vựng rồi làm đề ngay. Có 7 đề luyện và Mini Test cuối chặng', out: 'A2 · nền để lên chặng B1', title: 'VSTEP A2 Cấp tốc', exam: 'VSTEP', altOf: 'vstep-a2', target: 'A2', lvlLabel: 'Cấp tốc', targetName: 'A2 vững', band: 'Pre-VSTEP · 12 bài', owned: false, content: false, sessions: 12, mins: 300, perWeek: 3, hours: 60,
      cover: '', short: 'Lộ trình 12 bài, mỗi bài khoảng 5 giờ tự học, học 3 bài mỗi tuần thì xong trong 4 tuần. Bạn ôn nền A1–A2, làm đề từ bài đầu tiên và chữa lỗi ngay sau mỗi đề.' },
    { id: 'aptis-a2', fit: 'Mới bắt đầu hoặc chưa đủ nền B1', way: 'Học nền ngữ pháp, từ vựng và làm quen 5 phần thi Aptis', altOf: '', out: '', exam: 'APTIS', target: 'A2', targetName: 'Nền tảng A2', band: 'Aptis ESOL General', owned: false, content: false, sessions: 36, mins: 180, hours: 108 /* 36 bài × 3 giờ, gồm luyện đề (Khung 9 chặng Aptis, chốt 28/12/2026) */,
      cover: '', short: 'Bạn học nền A2 và làm quen 5 phần thi Aptis là Core, Đọc, Nghe, Nói, Viết.' },
    { id: 'aptis-a2ft', fit: 'Đã học tiếng Anh, muốn ôn nền A2 nhanh hơn', way: 'Học gộp ngữ pháp, từ vựng A2 trong 24 bài, mỗi bài có phần làm quen dạng đề Aptis', out: 'A2 · nền để lên chặng B1', title: 'APTIS A2 Nhanh', exam: 'APTIS', altOf: 'aptis-a2', target: 'A2', lvlLabel: 'Nhanh', targetName: 'Nền tảng A2', band: '24 bài, học nhanh hơn', owned: false, content: false, sessions: 24, mins: 240, hours: 96 /* 24 bài × 4 giờ, gồm luyện đề (Khung 9 chặng Aptis, chốt 28/12/2026) */,
      cover: '', short: 'Lộ trình 24 bài lên nền A2 cho bạn muốn học nhanh hơn, có làm quen 5 phần thi Aptis.' },
    { id: 'aptis-a2ct', speed: 'rush', fit: 'Đã học tiếng Anh, cần ôn nền A2 thật nhanh', way: 'Gộp ngữ pháp, từ vựng A2 với đủ 5 phần thi Aptis trong 12 bài', out: 'A2 · nền để lên chặng B1', title: 'APTIS A2 Cấp tốc', exam: 'APTIS', altOf: 'aptis-a2', target: 'A2', lvlLabel: 'Cấp tốc', targetName: 'Nền tảng A2', band: '12 bài, dành cho người cần thi sớm', owned: false, content: false, sessions: 12, mins: 300, hours: 60 /* 12 bài × 5 giờ, gồm luyện đề (Khung 9 chặng Aptis) */,
      cover: '', short: 'Lộ trình 12 bài lên nền A2 cho bạn đã học tiếng Anh và cần đi nhanh, có luyện đủ 5 phần thi Aptis.' },
    { id: 'aptis-b1', fit: 'Đã có nền A2, cần B1', way: 'Học nền tiếng Anh, luyện đủ 5 phần thi Aptis, có thi thử giữa và cuối khóa', altOf: '', out: '', exam: 'APTIS', target: 'B1', targetName: 'B1 cả 4 kỹ năng', band: 'Core từ 35/50', owned: false, content: false, sessions: 36, mins: 180, hours: 108 /* 36 bài × 3 giờ, gồm luyện đề */,
      cover: '', short: 'Bạn luyện theo đúng dạng đề Aptis của Hội đồng Anh để đạt B1 ở cả 4 kỹ năng.' },
    { id: 'aptis-b1ft', fit: 'Đã có nền A2, muốn lên B1 trong ít bài hơn', way: 'Học gộp nền tiếng Anh với 5 phần thi Aptis trong 24 bài, có thi thử giữa và cuối chặng', out: 'B1 · cả 4 kỹ năng', title: 'APTIS B1 Nhanh', exam: 'APTIS', altOf: 'aptis-b1', target: 'B1', lvlLabel: 'Nhanh', targetName: 'B1 cả 4 kỹ năng', band: '24 bài, học nhanh hơn', owned: false, content: false, sessions: 24, mins: 240, hours: 96 /* 24 bài × 4 giờ, gồm luyện đề (Khung 9 chặng Aptis, chốt 28/12/2026) */,
      cover: '', short: 'Chương trình 24 bài lên B1 cho bạn muốn học nhanh hơn, vừa ôn kiến thức vừa luyện dạng đề Aptis.' },
    { id: 'aptis-b1ct', speed: 'rush', fit: 'Đã có nền khá, cần B1 sớm', way: 'Vào thẳng dạng đề của 5 phần thi trong 12 bài, có thi thử giữa và cuối chặng', out: 'B1 · cả 4 kỹ năng', title: 'APTIS B1 Cấp tốc', exam: 'APTIS', altOf: 'aptis-b1', target: 'B1', lvlLabel: 'Cấp tốc', targetName: 'B1 cả 4 kỹ năng', band: '12 bài, dành cho người cần thi sớm', owned: false, content: false, sessions: 12, mins: 300, hours: 60 /* 12 bài × 5 giờ, gồm luyện đề (Khung 9 chặng Aptis) */,
      cover: '', short: 'Lộ trình 12 bài lên B1 cho bạn đã có nền khá, vào thẳng dạng đề và thi thử hai lần.' },
    { id: 'aptis-b2', fit: 'Đã đạt B1 cả 4 kỹ năng, muốn lên B2', way: 'Luyện dạng đề B2 đủ 5 phần thi Aptis, có thi thử', altOf: '', out: '', exam: 'APTIS', target: 'B2', targetName: 'B2 cả 4 kỹ năng', band: 'Core từ 40/50', owned: false, content: false, sessions: 36, mins: 180, hours: 108 /* 36 bài × 3 giờ, gồm luyện đề */,
      cover: '', short: 'Bạn học ngữ pháp nâng cao, luyện đọc, nghe bài dài và viết email trang trọng để lên B2.' },
    { id: 'aptis-b2ft', fit: 'Đã đạt B1 cả 4 kỹ năng, muốn lên B2 trong ít bài hơn', way: 'Luyện dạng đề B2 đủ 5 phần thi Aptis trong 24 bài, có thi thử', out: 'B2 · cả 4 kỹ năng', title: 'APTIS B2 Nhanh', exam: 'APTIS', altOf: 'aptis-b2', target: 'B2', lvlLabel: 'Nhanh', targetName: 'B2 cả 4 kỹ năng', band: '24 bài, học nhanh hơn', owned: false, content: false, sessions: 24, mins: 240, hours: 96 /* 24 bài × 4 giờ, gồm luyện đề (Khung 9 chặng Aptis, chốt 28/12/2026) */,
      cover: '', short: 'Chương trình 24 bài lên B2 cho bạn muốn học nhanh hơn, vừa ôn kiến thức vừa luyện dạng đề Aptis.' },
    { id: 'aptis-b2ct', speed: 'rush', fit: 'Đã đạt B1, ít nhất 2 kỹ năng B2, cần B2 sớm', way: 'Luyện thẳng dạng đề B2 đủ 5 phần thi trong 12 bài, có thi thử', out: 'B2 · cả 4 kỹ năng', title: 'APTIS B2 Cấp tốc', exam: 'APTIS', altOf: 'aptis-b2', target: 'B2', lvlLabel: 'Cấp tốc', targetName: 'B2 cả 4 kỹ năng', band: '12 bài, dành cho người cần thi sớm', owned: false, content: false, sessions: 12, mins: 300, hours: 60 /* 12 bài × 5 giờ, gồm luyện đề (Khung 9 chặng Aptis) */,
      cover: '', short: 'Lộ trình 12 bài lên B2 cho bạn đã đạt B1 và sắp thi, luyện từng Part rồi thi thử, chữa đề.' }
  ];
  A.findCourse = (id) => A.COURSES.find((c) => c.id === id && !(A.examOff && A.examOff(c.exam))) || (id === 'vstep' ? A.COURSES[0] : null);
  /* Ảnh bìa khóa: c.cover là link ảnh (tỉ lệ khoảng 3:1). Để trống thì vẽ bìa mặc định: tranh trang trí không có chữ
     (tên kỳ thi và trình độ đã có ở thân thẻ). Màu theo kỳ thi; bậc thang lên đỉnh, cờ (giữa cờ là logo trung tâm) cắm ở bậc ứng với trình độ của khóa. */
  const STEP = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, '5.5': 3, '6': 4, '6.5': 4, 450: 2, 550: 3, 650: 4, 750: 5 };
  const SKILL_ICONS = [
    'M5 13v-1a7 7 0 0 1 14 0v1M5 13h2.5v5H5zM16.5 13H19v5h-2.5z', /* nghe */
    'M12 7c-2-1.6-4.6-2-7-1.6v11c2.4-.4 5 0 7 1.6 2-1.6 4.6-2 7-1.6v-11c-2.4-.4-5 0-7 1.6zM12 7v11', /* đọc */
    'M15.5 5.5l3 3L9 18l-4 1 1-4zM13.5 7.5l3 3', /* viết */
    'M5 6.5h14v9H11l-4 3v-3H5z' /* nói */
  ];
  A.courseCover = (c) => {
    const ex = (A.EXAMS[c.exam] || {}).color || '#E11D2A', lv = A.LEVEL_COLORS[c.target] || '#334155';
    if (c.cover) return `<div class="c-cover has-img" style="--cx:${ex}"><img src="${A.esc(c.cover)}" alt="" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.remove()"></div>`;
    const n = STEP[c.target] || 3;
    const steps = [0, 1, 2, 3, 4].map((i) => {
      const x = 340 + i * 44, h = 26 + i * 22, y = 196 - h, on = i < n, top = i === n - 1;
      return `<rect class="cv-st${on ? ' on' : ''}${top ? ' top' : ''}" x="${x}" y="${y}" width="44" height="${h + 30}" rx="${top ? 6 : 2}"/>`;
    }).join('');
    const fx = 340 + (n - 1) * 44 + 22, fy = 196 - (26 + (n - 1) * 22);
    const spots = [[86, 76, -8], [196, 128, 6], [262, 62, 5], [112, 156, -5]];
    const icons = spots.map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><circle class="cv-ic" r="29"/><path class="cv-ip" transform="scale(1.45) translate(-12 -12)" d="${SKILL_ICONS[i]}"/></g>`).join('');
    /* Nền chấm và vòng tròn vẽ bằng CSS; biểu tượng kỹ năng neo trái, bậc thang + cờ luôn nằm trọn ở góc phải dưới,
       co theo chiều cao bìa, nên cờ và logo không bao giờ bị cắt ở mọi trình độ và mọi cỡ màn hình. */
    return `<div class="c-cover" style="--cx:${ex};--cl:${lv}" aria-hidden="true"><svg class="cv-bg" viewBox="40 20 270 180" preserveAspectRatio="xMinYMid meet">${icons}</svg>
      <svg class="cv-climb" viewBox="250 0 350 200" preserveAspectRatio="xMaxYMax meet">
      <path class="cv-trail" d="M250 196 C 280 186, 300 180, 318 168 S ${fx - 60} ${fy + 4}, ${fx - 30} ${fy - 4}"/>${steps}
      <g class="cv-flag" transform="translate(${fx} ${fy})"><path d="M0 0v-54" class="cv-pole"/><path d="M1 -54h56l-10 20 10 20H1z" class="cv-fl"/><image href="assets/favicon.png" x="6" y="-51" width="34" height="34"/></g></svg></div>`;
  };
  /* Ảnh nhỏ vuông của khóa (trang Khóa học, các kiểu D, E, F; anh 17/12/2026): c.thumb là link ảnh vuông (admin › Khóa học › Ảnh nhỏ), để trống thì vẽ:
     bậc thang trình độ, bậc vào nhạt, bậc ra tô màu trình độ có cờ; khóa đi nhanh (altOf) thêm đường nhảy tắt nét đứt và tia chớp ở góc. Không chữ. */
  const LVN = { A1: 1, 'A1+': 1.4, A2: 2, 'A2+': 2.4, B1: 3, B2: 4, C1: 5, 450: 2, 550: 3, 650: 4, 750: 5 };
  A.courseThumb = (c, size) => {
    const ex = (A.EXAMS[c.exam] || {}).color || '#E11D2A', lv = A.LEVEL_COLORS[c.target] || '#334155', sz = size || 44;
    if (c.thumb) return `<span class="c-thumb has-img" style="--cx:${ex};--tz:${sz}px" aria-hidden="true"><img src="${A.esc(c.thumb)}" alt="" loading="lazy" onerror="this.parentNode.classList.remove('has-img');this.remove()"></span>`;
    const I = (A.COURSE_INFO || {})[c.id] || {}, fr = LVN[String(I.from || '').split('/').pop().trim()] || Math.max(1, (STEP[c.target] || 3) - 1), to = STEP[c.target] || 3, fast = !!c.altOf;
    const st = [1, 2, 3, 4].map((i) => { const h = 4 + i * 6, y = 44 - h, on = i <= to, top = i === Math.round(to > 4 ? 4 : to), from = i === Math.floor(fr);
      return `<rect class="th-st${on ? ' on' : ''}${top ? ' top' : ''}${from && !top ? ' from' : ''}" x="${4 + (i - 1) * 10}" y="${y}" width="10" height="${h + 4}" rx="1.5"/>`; }).join('');
    const tx = 4 + (Math.min(to, 4) - 1) * 10 + 5, ty = 44 - (4 + Math.min(to, 4) * 6), fx = 4 + (Math.floor(fr) - 1) * 10 + 5, fy = 44 - (4 + Math.floor(fr) * 6);
    return `<span class="c-thumb${fast ? ' fast' : ''}" style="--cx:${ex};--cl:${lv};--tz:${sz}px" aria-hidden="true"><svg viewBox="0 0 48 48">${st}
      ${fast ? `<path class="th-jump" d="M${fx} ${fy - 2} Q ${(fx + tx) / 2} ${Math.min(fy, ty) - 10} ${tx} ${ty - 2}"/>` : ''}
      <path class="th-pole" d="M${tx} ${ty} v-11"/><path class="th-fl" d="M${tx + .5} ${ty - 11} h8 l-2 3 2 3 h-8z"/>
      ${fast ? '<g class="th-bolt" transform="translate(30 4)"><circle cx="7" cy="7" r="7"/><path d="M8 2.5 4.5 8h3l-1 4.5L10 7H7z"/></g>' : ''}</svg></span>`;
  };
  /* Tên khóa con hiện cho học viên: gọi theo chặng đầu vào - đầu ra (anh chốt 22/12/2026), vd "VSTEP chặng A2 → B1"; khóa Nhanh, Cấp tốc thêm tên tốc độ (anh duyệt 23/12/2026).
     Mẫu chữ: UI_TEXT.stageName, stageFast, stageRush (admin › Chữ trên app); để trống stageName thì dùng tên khóa như trong admin. Mọi nơi hiện tên khóa đều gọi hàm này */
  A.stageRange = (c) => { const I = (id) => (A.COURSE_INFO || {})[id] || {}, f = I(c.altOf || c.id).from || I(c.id).from, t = I(c.id).to || c.target; return f && t && f !== t ? f + ' → ' + t : ''; };
  /* Tốc độ của một khóa: khóa chính = mid; khóa có altOf = ô speed (fast | rush), để trống thì khóa nằm trong GOAL.classes (lớp có giáo viên) là rush, còn lại fast */
  A.speedOf = (c) => (!c || !c.altOf ? 'mid' : ['fast', 'rush'].includes(c.speed) ? c.speed : ((A.GOAL || {}).classes || []).some((x) => x && x.cid === c.id) ? 'rush' : 'fast');
  /* Khóa đã đủ chương trình để cho học viên thấy: không còn cờ Đang soạn; tốc độ riêng (altOf) phải có danh sách buổi đúng bằng số buổi đã khai, không còn dòng giữ chỗ "Buổi mới" */
  A.curReady = (c) => { const L = c ? ((A.SYLLABUS || {})[c.id] || []).filter((x) => x && x[1]) : []; if (!L.length || c.draft) return false; if (!c.altOf) return true; if (L.length !== +c.sessions || L.some((x) => /^(?:Buổi|Bài) mới$/.test(x[1]))) return false;
    return ((A.GOAL || {}).classes || []).some((x) => x && x.cid === c.id) || A.courseHasLessons(c); /* tốc độ tự học trên app: phải có bài học rồi mới cho chọn, không để mua xong chỉ thấy tên buổi */ };
  A.paceWhy = (c) => (c && c.altOf && c.why) || ((A.GOAL || {}).paceWhy || {})[A.speedOf(c)] || '';
  A.speedTx = (c) => { const T = A.UI_TEXT || {}, s = A.speedOf(c); return s === 'mid' ? '' : (s === 'rush' ? T.stageRush : T.stageFast) || ''; };
  /* Tên chặng kèm tốc độ, vd "A2 → B1, tốc độ nhanh": MỘT cách gọi cho mọi màn (đầu vào lấy ở khóa gốc của chặng) */
  A.changTen = (c) => (A.stageRange(c) || c.target || '') + (A.speedTx(c) ? ', ' + A.speedTx(c) : '');
  A.courseName = (c) => { const T = A.UI_TEXT || {}, r = T.stageName ? A.stageRange(c) : ''; return r ? String(T.stageName).replace('{kythi}', c.exam).replace('{chang}', r) + (A.speedTx(c) ? ', ' + A.speedTx(c) : '') : c.title || c.exam + ' ' + c.target; };
  A.MAIN_COURSE = 'vstep-b1ft';
  A.money = (n) => n.toLocaleString('vi-VN') + 'đ';
  /* Khóa không có giá riêng: mua Khóa lẻ 6 / 12 tháng hoặc Trọn bộ cả lộ trình kỳ thi (A.APP_PLANS, A.coursePlans trong account.js). */

  /* Định dạng đề VSTEP.3-5 (nguồn: vstep.vnu.edu.vn/test-format) */
  A.VSTEP_FORMAT = [
    { skill: 'listening', time: '~40 phút', parts: '3 phần, 35 câu trắc nghiệm', what: 'Thông báo ngắn, hội thoại, bài nói chuyện/bài giảng' },
    { skill: 'reading', time: '60 phút', parts: '4 bài đọc, 40 câu trắc nghiệm', what: 'Tổng độ dài khoảng 1.900–2.050 từ, độ khó tăng dần' },
    { skill: 'writing', time: '60 phút', parts: '2 bài', what: 'Bài 1: thư/email từ 120 từ (1/3 điểm). Bài 2: bài luận từ 250 từ (2/3 điểm)' },
    { skill: 'speaking', time: '12 phút', parts: '3 phần', what: 'Tương tác xã hội, thảo luận giải pháp, phát triển chủ đề' }
  ];
  A.APTIS_FORMAT = [
    { skill: 'core', time: '25 phút', parts: '50 câu', what: '25 câu ngữ pháp chọn 1 trong 3 phương án, 25 câu từ vựng chọn từ trong danh sách (đồng nghĩa, định nghĩa, điền câu, kết hợp từ)' },
    { skill: 'reading', time: '35 phút', parts: '4 phần', what: 'Điền từ vào email, sắp xếp câu, ghép ý kiến, chọn tiêu đề cho đoạn của bài dài' },
    { skill: 'listening', time: '~40 phút', parts: '4 phần, nghe tối đa 2 lần', what: 'Nhận diện thông tin, ghép người nói, ý kiến của Man / Woman / Both, bài nói dài' },
    { skill: 'writing', time: '50 phút', parts: '4 phần', what: 'Điền mẫu đơn, 20–30 từ, trả lời 3 câu trong nhóm chat, email thân mật ~50 từ và trang trọng 120–150 từ' },
    { skill: 'speaking', time: '12 phút', parts: '4 phần', what: 'Trả lời về bản thân, tả ảnh, so sánh 2 ảnh, thảo luận chủ đề trừu tượng (chuẩn bị 1 phút, nói 2 phút)' }
  ];
  /* Đề luyện tập / thi thử thuộc khóa nào và kỳ thi nào: trường course; thiếu thì suy theo kỳ thi + trình độ (giống trang soạn) */
  A.courseOfT = (T) => {
    if (!T) return '';
    if (T.course && A.findCourse(T.course)) return T.course;
    const ex = String(T.exam || 'VSTEP').toLowerCase(), lv = String(T.level || '').split(/[–-]/)[0].trim().toLowerCase();
    return A.findCourse(ex + '-' + lv) ? ex + '-' + lv : ex === 'vstep' ? A.MAIN_COURSE : '';
  };
  /* Đề Đọc/Nghe VSTEP bậc 3-5: dùng cho thống kê và luyện theo dạng câu */
  A.isV35 = (T) => (T.skill === 'reading' || T.skill === 'listening') && A.examOf(T) === 'VSTEP' && A.courseOfT(T) !== 'vstep-a2';
  A.examOf = (T) => { const c = A.findCourse(A.courseOfT(T)); return T.exam || (c && c.exam) || 'VSTEP'; };
  A.VSTEP_LEVELS = [
    { band: 'Dưới 4.0', level: 'Không xét', note: 'Chưa đạt B1' },
    { band: '4.0 – 5.5', level: 'B1', note: 'Giao tiếp các tình huống quen thuộc' },
    { band: '6.0 – 8.0', level: 'B2', note: 'Trình bày, lập luận rõ ràng' },
    { band: '8.5 – 10', level: 'C1', note: 'Sử dụng linh hoạt, hiệu quả' }
  ];
  /* Xếp bậc theo đúng bảng Quy đổi điểm VSTEP (sửa được trong admin): mốc là số nhỏ nhất ở cột Thang điểm của mỗi bậc */
  A.vstepLevel = (s) => {
    const L = (A.VSTEP_LEVELS || []).map((x) => { const m = String((x && x.band) || '').replace(',', '.').match(/\d+(\.\d+)?/); return { min: m ? +m[0] : NaN, lv: String((x && x.level) || '') }; })
      .filter((x) => /^[ABC][12]$/.test(x.lv) && !isNaN(x.min)).sort((a, b) => b.min - a.min);
    if (!L.length) return s >= 8.5 ? 'C1' : s >= 6 ? 'B2' : s >= 4 ? 'B1' : 'Chưa đạt B1';
    const hit = L.find((x) => s >= x.min); return hit ? hit.lv : 'Chưa đạt ' + L[L.length - 1].lv;
  };
  /* Số phút làm bài từ cột Thời gian của Cấu trúc đề (vd. "~40 phút" → 40) */
  A.formatMins = (fmt, skill, d) => { const r = (fmt || []).find((x) => x && x.skill === skill), m = r && String(r.time || '').match(/\d+/); return m && +m[0] > 0 ? +m[0] : d; };
})(window.App);
