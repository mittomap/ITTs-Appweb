/* Module mua thêm: thông tin, giá, dùng thử, khóa. M.tam = tạm khóa cả module (anh 28/12/2026): thẻ còn hiện kèm ổ khóa, không vào học, không bán. Bật tắt ở admin › Module › Thông tin & giá */
(function (A) {
  const { store } = A;
  A.MODULE_PRICE = 300000;
  /* Mở thẳng link một mục đang khóa: thay mục lịch sử bằng trang danh sách rồi mới hiện chỗ mua, để nút Back không quay lại mục khóa và bị đẩy đi lần nữa */
  A.lockedLink = (id) => { const at = A.loc.hash; setTimeout(() => { if (A.loc.hash !== at) return; A.loc.replace((A.MODULES[id] || {}).href || '#/module'); setTimeout(() => A.showModule(id), 80); }, 50); };
  A.modTam = (id) => !!((A.MODULES || {})[id] || {}).tam;
  A.modBan = () => Object.values(A.MODULES || {}).filter((M) => !M.tam); /* module đang mở bán, đang học được */
  A.modTamNote = (id) => A.toast(A.uiTx('modTamToast', { ten: ((A.MODULES || {})[id] || {}).name || '' }));
  /* Địa chỉ thuộc module đang tạm khóa: trả mã module (app.js đưa về trang Module) */
  A.modTamO = (h) => { const p = String(h || '').split('?')[0]; const M = Object.values(A.MODULES || {}).find((x) => x.tam && (p === x.href || p.startsWith(x.href + '/'))); return M ? M.id : ''; };
  /* Giá cả bộ: chỉ có khi rẻ hơn mua lẻ từng module đang bán */
  A.modAllGia = () => { const g = +A.MODULE_ALL || 0, L = A.modBan(); return g > 0 && L.length > 1 && g < L.reduce((t, m) => t + m.price, 0) ? g : 0; };
  A.MODULES = {
    vocab: { id: 'vocab', name: 'Bộ sưu tập từ vựng', unit: 'topic', href: '#/module/tu-vung', price: A.MODULE_PRICE, trial: 3, desc: 'Từ vựng theo topic có hình, phiên âm, nghĩa Anh, Việt và câu ví dụ.', tam: false, menu: true, tips: ['{n} chủ đề xếp theo trình độ từ A1 tới C2', 'Mỗi từ có phiên âm, nghĩa, từ đồng nghĩa và câu ví dụ, hầu hết có hình', 'Bấm dấu cộng để lưu từ vào Sổ tay của bạn'], color: '#C2410C', tint: '#FFF1E4' },
    type: { id: 'type', name: 'Luyện gõ nhanh', href: '#/module/luyen-go', price: A.MODULE_PRICE, trial: 3, tam: true, menu: true, desc: 'Bạn nhìn câu mẫu và chép lại, app tính số từ mỗi phút.', tips: ['Gõ sai chữ nào thì chữ đó hiện màu vàng', 'Câu ngắn, đoạn văn và bài viết theo nội dung VSTEP', 'Hợp khi bạn thi trên máy mà gõ còn chậm'], color: '#1D4ED8', tint: '#E8F0FE' },
    dict: { id: 'dict', name: 'Nghe chép chính tả', href: '#/module/nghe-chep', price: A.MODULE_PRICE, trial: 3, tam: false, menu: true, desc: 'Bạn nghe từng câu rồi gõ lại, app chỉ ra từ nào nghe sai.', tips: ['{n} bài gồm hội thoại giao tiếp và câu chuyện ngắn, đi từ dễ tới khó', 'Mỗi màn một câu, có bản dịch và từ mới sau khi kiểm tra', 'Chỉnh được tốc độ nghe, bí thì bấm Gợi ý từng từ'], color: '#9333EA', tint: '#F3E8FF' },
    pic: { id: 'pic', name: 'Nhìn tranh gõ từ vựng', href: '#/module/nhin-tranh', price: A.MODULE_PRICE, trial: 2, tam: true, menu: false, desc: 'Bạn nhìn hình và gõ đúng từ tiếng Anh.', tips: ['{n} bài, mỗi bài 8 hình cùng chủ đề', 'Bí thì bấm Gợi ý để mở từng chữ cái, bấm Nghe để nghe giọng máy đọc', 'Hợp khi bạn mới bắt đầu, còn ít từ'], color: '#0F766E', tint: '#E0F5F2' }
  };
  const owned = (id) => !!((store.get().modules || {})[id]);
  A.modOwned = owned;
  A.modHetAll = () => A.modBan().every((M) => owned(M.id)); /* đã có đủ module: không nhắc giá, dùng thử, mức giảm nữa */
  /* Số bài thử của một module, một nguồn cho mọi màn: Luyện gõ có 3 mức, mỗi mức thử M.trial bài */
  A.modTryN = (M) => (M.id === 'type' ? 3 : 1) * M.trial;
  /* Tổng số bài của một module cho popup nút chữ i. Luyện gõ không ghi số (trả 0): kho bài lấy từ bài học tải sau và cả từ học viên tự lưu nên số đổi theo máy */
  A.modTotal = (id) => (id === 'vocab' ? A.khoSo('VTOPICS') : id === 'dict' ? A.khoSo('CHEP') : (({ pic: A.PIC_SETS, shadow: A.SHADOW, phrase: A.PHRASES })[id] || []).length);
  A.modLocked = (id, idx) => A.modTam(id) || (idx >= A.MODULES[id].trial && ((A.auth && A.auth.trial) || !owned(id) || (A.appActive && !A.appActive())));
  /* A.showModule (mua module): account.js, theo quy tắc chỉ bán khi có khóa còn hạn hoặc mua kèm khóa */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-buymod]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showModule(b.dataset.buymod); } }, true);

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
