/* Hình cho flashcard: emoji cho từ cụ thể, hình và màu chủ đề cho từ trừu tượng.
   Chỉ dùng emoji hệ thống và màu tự chọn, không dùng ảnh có bản quyền. */
(function (A) {
  /* Từ có hình riêng (từ trong buổi học và từ theo chủ đề) */
  A.WORD_PIC = {
    'grow up': '🌱', 'live with': '👨‍👩‍👧', 'get up': '⏰', 'commute': '🚌', 'have lunch': '🍱', 'free time': '🎮',
    'crowded': '👥', 'peaceful': '🕊️', 'polluted': '🏭', 'historic': '🏛️', 'lively': '🎉',
    'apply for a job': '📄', 'colleague': '🧑‍💼', 'deadline': '⏳', 'salary': '💰', 'work overtime': '🌙', 'promotion': '📈',
    'destination': '📍', 'book in advance': '🗓️', 'sightseeing': '📸', 'souvenir': '🎁', 'local cuisine': '🍜', 'jet lag': '🥱',
    'balanced diet': '🥗', 'work out': '🏋️', 'stay up late': '🦉', 'stressed': '😣', 'recover': '🩹', 'symptom': '🤒',
    'tuition fee': '🧾', 'take notes': '✍️', 'revise': '📚', 'scholarship': '🏅', 'graduate': '🎓', 'online course': '💻',
    'pollution': '🏭', 'recycle': '♻️', 'renewable energy': '☀️', 'climate change': '🌡️', 'reduce waste': '🗑️', 'endangered': '🐼',
    'angry': '😠', 'bored': '🥱', 'cold': '🥶', 'frightened': '😱', 'happy': '😄', 'hot': '🥵', 'hungry': '🍽️', 'sad': '😢', 'thirsty': '🥤', 'tired': '😴', 'worried': '😟',
    'device': '📱', 'download': '📥', 'social media': '💬', 'go online': '🌐', 'password': '🔑'
  };
  /* Chủ đề: hình đại diện + 2 màu nền (buổi học, chủ đề từ vựng, Luyện tập) */
  A.TOPIC_ART = {
    'Bài học 1': ['🙋', '#FFE8D6', '#FFF6EE'], 'Bài học 2': ['🏘️', '#DCFCE7', '#F0FDF4'],
    'Công việc': ['💼', '#DBEAFE', '#EFF6FF'], 'Du lịch': ['✈️', '#CCFBF1', '#F0FDFA'], 'Sức khỏe': ['🩺', '#DCFCE7', '#F0FDF4'],
    'Giáo dục': ['🎓', '#FEF3C7', '#FFFBEB'], 'Môi trường': ['🌍', '#D1FAE5', '#ECFDF5'], 'Công nghệ': ['💻', '#EDE9FE', '#F5F3FF'],
    'Luyện tập': ['📖', '#FDECEC', '#FFF7F7']
  };
  const DEF = ['📘', '#EEF2FF', '#F8FAFF'];
  let VT = null;
  const vt = () => { if (VT) return VT; VT = {}; (A.VTOPICS || []).forEach((t) => { A.TOPIC_ART[t.name] = A.TOPIC_ART[t.name] || [t.art[0], t.c1, t.c2]; t.words.forEach((w) => { VT[w[0].toLowerCase()] = w[3]; }); }); return VT; };
  /* topic: tên chủ đề hoặc 'Buổi n' */
  A.wordArt = (word, topic) => {
    const k = String(word || '').toLowerCase(), own = A.WORD_PIC[k] || vt()[k], T = A.TOPIC_ART[topic] || A.TOPIC_ART[String(topic || '').replace('Bài học', 'Buổi')] || DEF; /* bản nháp cũ ghi khóa "Buổi 1" */
    return { pic: own || T[0], own: !!own, c1: T[1], c2: T[2] };
  };
  /* Thuộc tính style + lớp cho mặt thẻ */
  A.cardBg = (a) => `style="--fc1:${a.c1};--fc2:${a.c2}" data-pic="${a.pic}"`;
})(window.App);
