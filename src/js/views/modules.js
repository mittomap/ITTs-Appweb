/* Module khác: thông tin từng module. Học viên thật và khách mở hết bài (anh 30/12/2026). Module là phần mua thêm (anh 31/12/2026): hiện mới thể hiện ở bản học thử, chờ anh chốt danh sách và giá để bán thật (A.modCo).
   price, trial là số của lần bán trước, giữ lại để còn dùng nếu bán lại; không màn nào đọc */
(function (A) {
  A.MODULE_PRICE = 300000;
  /* Thứ tự module, dùng chung cho menu trái, trang Module, Trang chủ, Học thử, web */
  const THU_TU = ['vocab', 'dict', 'type', 'shadow', 'phrase', 'pic'];
  /* Biểu tượng từng module, dùng chung cho menu trái, trang Module, Trang chủ, Học thử; màu đi theo A.MODULES[].color */
  const HINH = { vocab: 'cards', dict: 'headphones', type: 'keyboard', shadow: 'mic', phrase: 'quote', pic: 'image' };
  A.modHinh = (id) => HINH[id] || 'grid';
  A.modDs = () => { const M = A.MODULES || {}; return THU_TU.concat(Object.keys(M).filter((k) => !THU_TU.includes(k))).map((k) => M[k]).filter(Boolean); };
  /* Người đang xem có module này không. Cửa DUY NHẤT: trang module, thẻ module, khối Trang chủ đều hỏi ở đây (màn chưa mua: next/man/module/KhoaModule.tsx).
     Bản học thử: theo những gì chọn ở màn chọn lúc vào (hoc-thu-chon.js). Bán thật thì thêm dòng đọc quyền của học viên ở đây, thay cho câu trả lời luôn có */
  A.modCo = (id) => (A.auth && A.auth.trial ? A.auth.tryKem.mod.includes(id) : true);
  /* Giá bán một module: admin › Bán hàng › Bảng giá (A.MODULES[].gia), để trống hoặc 0 là chưa có giá. Màn chọn của bản học thử, màn module chưa mua cùng đọc */
  A.modGia = (id) => Math.max(0, +((A.MODULES || {})[id] || {}).gia || 0);
  /* color, tint: mỗi module một màu, khác nhau và khác màu Luyện tập, Thi thử, Hỏi Mentor, Khóa học ở menu (DISPLAY.navMau) vì cùng đứng ở Trang chủ (docs/10 mục 67) */
  A.MODULES = {
    vocab: { id: 'vocab', name: 'Bộ sưu tập từ vựng', unit: 'topic', href: '#/module/tu-vung', price: A.MODULE_PRICE, trial: 3, desc: 'Từ vựng theo topic có hình, phiên âm, nghĩa Anh, Việt và câu ví dụ.', menu: true, tips: ['{n} chủ đề xếp theo trình độ từ A1 tới C2', 'Mỗi từ có phiên âm, nghĩa, từ đồng nghĩa và câu ví dụ, hầu hết có hình', 'Bấm dấu cộng để lưu từ vào Sổ tay của bạn'], color: '#0E7490', tint: '#E0F2F7' },
    type: { id: 'type', name: 'Luyện gõ nhanh', href: '#/module/luyen-go', price: A.MODULE_PRICE, trial: 3, menu: true, desc: 'Bạn nhìn câu mẫu và chép lại, app tính số từ mỗi phút.', tips: ['Gõ sai chữ nào thì chữ đó hiện màu vàng', 'Câu ngắn, đoạn văn và bài viết theo nội dung VSTEP', 'Hợp khi bạn thi trên máy mà gõ còn chậm'], color: '#166534', tint: '#E3F4E8' },
    dict: { id: 'dict', name: 'Nghe chép chính tả', href: '#/module/nghe-chep', price: A.MODULE_PRICE, trial: 3, menu: true, desc: 'Bạn nghe từng câu rồi gõ lại, app chỉ ra từ nào nghe sai.', tips: ['{n} bài gồm hội thoại giao tiếp và câu chuyện ngắn, đi từ dễ tới khó', 'Mỗi màn một câu, có bản dịch và từ mới sau khi kiểm tra', 'Chỉnh được tốc độ nghe, bí thì bấm Gợi ý từng từ'], color: '#BE185D', tint: '#FDECF4' },
    pic: { id: 'pic', name: 'Nhìn tranh gõ từ vựng', href: '#/module/nhin-tranh', price: A.MODULE_PRICE, trial: 2, menu: false, desc: 'Bạn nhìn hình và gõ đúng từ tiếng Anh.', tips: ['{n} bài, mỗi bài 8 hình cùng chủ đề', 'Bí thì bấm Gợi ý để mở từng chữ cái, bấm Nghe để nghe giọng máy đọc', 'Hợp khi bạn mới bắt đầu, còn ít từ'], color: '#8A6A00', tint: '#FBF3D6' }
  };
  /* Tổng số bài của một module. Luyện gõ trả 0: kho bài lấy từ bài học tải sau và cả từ học viên tự lưu nên số đổi theo máy */
  A.modTotal = (id) => (id === 'vocab' ? A.khoSo('VTOPICS') : id === 'dict' ? A.khoSo('CHEP') : (({ pic: A.PIC_SETS, shadow: A.SHADOW, phrase: A.PHRASES })[id] || []).length);
  /* Dòng số bài trên thẻ module (trang Module, Trang chủ, Học thử) */
  A.modSo = (M) => (M.id === 'type' ? A.uiTx('modSoGo') : A.uiTx('modSo', { n: A.modTotal(M.id), don: M.unit || 'bài' }));

  /* ---------- Dữ liệu Nhìn tranh gõ từ ---------- */
  A.PIC_SETS = [
    { id: 'food', name: 'Đồ ăn & thức uống', words: [['🍎', 'apple', 'quả táo'], ['🍞', 'bread', 'bánh mì'], ['🥚', 'egg', 'quả trứng'], ['🍚', 'rice', 'cơm'], ['🥛', 'milk', 'sữa'], ['🍌', 'banana', 'quả chuối'], ['🧀', 'cheese', 'phô mai'], ['🍵', 'tea', 'trà']] },
    { id: 'animals', name: 'Động vật', words: [['🐶', 'dog', 'con chó'], ['🐱', 'cat', 'con mèo'], ['🐟', 'fish', 'con cá'], ['🐦', 'bird', 'con chim'], ['🐄', 'cow', 'con bò'], ['🐘', 'elephant', 'con voi'], ['🐒', 'monkey', 'con khỉ'], ['🐍', 'snake', 'con rắn']] },
    { id: 'school', name: 'Đồ dùng học tập', words: [['📚', 'books', 'những quyển sách'], ['✏️', 'pencil', 'bút chì'], ['🎒', 'backpack', 'ba lô'], ['📏', 'ruler', 'thước kẻ'], ['✂️', 'scissors', 'cái kéo'], ['💻', 'laptop', 'máy tính xách tay'], ['🗓️', 'calendar', 'lịch'], ['📎', 'paperclip', 'kẹp giấy']] },
    { id: 'transport', name: 'Phương tiện', words: [['🚗', 'car', 'xe ô tô'], ['🚌', 'bus', 'xe buýt'], ['🚲', 'bicycle', 'xe đạp'], ['✈️', 'plane', 'máy bay'], ['🚆', 'train', 'tàu hỏa'], ['🚢', 'ship', 'tàu thủy'], ['🏍️', 'motorbike', 'xe máy'], ['🚕', 'taxi', 'xe taxi']] },
    { id: 'weather', name: 'Thời tiết & thiên nhiên', words: [['☀️', 'sun', 'mặt trời'], ['🌧️', 'rain', 'mưa'], ['❄️', 'snow', 'tuyết'], ['🌈', 'rainbow', 'cầu vồng'], ['⛰️', 'mountain', 'ngọn núi'], ['🌊', 'wave', 'con sóng'], ['🌳', 'tree', 'cái cây'], ['🌙', 'moon', 'mặt trăng']] },
    { id: 'jobs', name: 'Nghề nghiệp', words: [['👩‍⚕️', 'doctor', 'bác sĩ'], ['👨‍🍳', 'chef', 'đầu bếp'], ['👩‍🏫', 'teacher', 'giáo viên'], ['👨‍🚒', 'firefighter', 'lính cứu hỏa'], ['👩‍🌾', 'farmer', 'nông dân'], ['👮', 'police officer', 'cảnh sát'], ['👨‍✈️', 'pilot', 'phi công'], ['👩‍🔬', 'scientist', 'nhà khoa học']] },
    { id: 'home', name: 'Nhà cửa', words: [['🛏️', 'bed', 'cái giường'], ['🪑', 'chair', 'cái ghế'], ['🚪', 'door', 'cửa ra vào'], ['🪟', 'window', 'cửa sổ'], ['🛁', 'bathtub', 'bồn tắm'], ['🔑', 'key', 'chìa khóa'], ['💡', 'lamp', 'đèn'], ['🧺', 'basket', 'cái giỏ']] },
    { id: 'body', name: 'Cơ thể & sức khỏe', words: [['👁️', 'eye', 'mắt'], ['👂', 'ear', 'tai'], ['👃', 'nose', 'mũi'], ['🦷', 'tooth', 'răng'], ['✋', 'hand', 'bàn tay'], ['🦶', 'foot', 'bàn chân'], ['💊', 'medicine', 'thuốc'], ['🤒', 'fever', 'sốt']] }
  ];
  /* Màn Module khác, Nhìn tranh: viết bằng React ở next/man/module/ */
})(window.App);
