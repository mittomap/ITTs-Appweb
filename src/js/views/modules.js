/* Module mua thêm: Luyện gõ nhanh + Nhìn tranh gõ từ vựng. Dùng thử vài bài, còn lại khóa. */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.MODULE_PRICE = 300000;
  /* Mở thẳng link một mục đang khóa: thay mục lịch sử bằng trang danh sách rồi mới hiện chỗ mua, để nút Back không quay lại mục khóa và bị đẩy đi lần nữa */
  A.lockedLink = (id) => { const at = A.loc.hash; setTimeout(() => { if (A.loc.hash !== at) return; A.loc.replace((A.MODULES[id] || {}).href || '#/module'); setTimeout(() => A.showModule(id), 80); }, 50); };
  A.MODULES = {
    vocab: { id: 'vocab', name: 'Bộ sưu tập từ vựng', unit: 'topic', href: '#/module/tu-vung', price: A.MODULE_PRICE, trial: 3, desc: 'Từ vựng theo topic có hình, phiên âm, nghĩa Anh, Việt và câu ví dụ.', tips: ['{n} chủ đề, mỗi chủ đề 8 đến 10 từ', 'Có xin việc, du lịch, sức khỏe, môi trường và các chủ đề hay gặp khác'], color: '#C2410C', tint: '#FFF1E4' },
    type: { id: 'type', name: 'Luyện gõ nhanh', href: '#/module/luyen-go', price: A.MODULE_PRICE, trial: 3, desc: 'Bạn nhìn câu mẫu và chép lại, app tính số từ mỗi phút.', tips: ['Gõ sai chữ nào thì chữ đó hiện màu vàng', 'Câu ngắn, đoạn văn và bài viết theo nội dung VSTEP', 'Hợp khi bạn thi trên máy mà gõ còn chậm'], color: '#1D4ED8', tint: '#E8F0FE' },
    dict: { id: 'dict', name: 'Nghe chép chính tả', href: '#/module/nghe-chep', price: A.MODULE_PRICE, trial: 3, desc: 'Bạn nghe đoạn mẫu rồi gõ lại.', tips: ['Chỉnh được tốc độ đọc, bí thì bấm Gợi ý hoặc Xem đáp án', 'Câu ngắn, đoạn văn và bài viết theo nội dung VSTEP, chung kho bài với Luyện gõ nhanh', 'Giọng đọc là giọng máy'], color: '#9333EA', tint: '#F3E8FF' },
    pic: { id: 'pic', name: 'Nhìn tranh gõ từ vựng', href: '#/module/nhin-tranh', price: A.MODULE_PRICE, trial: 2, desc: 'Bạn nhìn hình và gõ đúng từ tiếng Anh.', tips: ['{n} bài, mỗi bài 8 hình cùng chủ đề', 'Bí thì bấm Gợi ý để mở từng chữ cái, bấm Nghe để nghe giọng máy đọc', 'Hợp khi bạn mới bắt đầu, còn ít từ'], color: '#0F766E', tint: '#E0F5F2' }
  };
  const owned = (id) => !!((store.get().modules || {})[id]);
  A.modOwned = owned;
  A.modHetAll = () => Object.keys(A.MODULES).every(owned); /* đã có đủ module: không nhắc giá, dùng thử, mức giảm nữa */
  /* Số bài thử của một module, một nguồn cho mọi màn: Luyện gõ, Nghe chép có 3 mức, mỗi mức thử M.trial bài */
  A.modTryN = (M) => (M.id === 'type' || M.id === 'dict' ? 3 : 1) * M.trial;
  /* Tổng số bài của một module cho popup nút chữ i. Luyện gõ, Nghe chép không ghi số (trả 0): kho bài lấy từ bài học tải sau và cả từ học viên tự lưu nên số đổi theo máy */
  A.modTotal = (id) => (({ vocab: A.VTOPICS, pic: A.PIC_SETS, shadow: A.SHADOW, phrase: A.PHRASES })[id] || []).length;
  A.modLocked = (id, idx) => idx >= A.MODULES[id].trial && ((A.auth && A.auth.trial) || !owned(id) || (A.appActive && !A.appActive()));
  A.lockTag = () => `<span class="tag t-gray mod-lock">${icon.lock(12)} Mua để mở</span>`;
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
  const picBest = () => (store.get().picBest = store.get().picBest || {});

  A.views.pic = (sid) => {
    const si = sid ? A.PIC_SETS.findIndex((s) => s.id === sid) : -1, S = A.PIC_SETS[si];
    if (S && A.modLocked('pic', si)) { A.lockedLink('pic'); return A.views.pic(); }
    let qi = 0, typed = '', res = [], hint = 0, state = null, root;
    const norm = (x) => x.trim().toLowerCase().replace(/\s+/g, ' ');
    function list() {
      return `${A.pageHead({ eyebrow: 'Module · Nhìn tranh gõ từ vựng', title: 'Nhìn hình, gõ đúng từ tiếng Anh', sub: 'Mỗi bài có 8 từ cùng chủ đề, bạn gõ xong thì bấm Enter. Nếu chưa nhớ ra, bạn bấm Gợi ý để mở từng chữ cái.' })}
        ${A.modBanner('pic', `<div class="mod-trial">${icon.lock(16)}<span>Bạn đang dùng thử <b>${A.MODULES.pic.trial} bài đầu</b> miễn phí. Mở khóa cả ${A.PIC_SETS.length} bài với giá ${A.money(A.MODULES.pic.price)}.</span><button class="btn btn-sm b-o combo-btn" data-buymod="pic">${icon.cart(16)} Mua module</button></div>`)}
        <div class="grid g-other">${A.PIC_SETS.map((s, i) => { const lk = A.modLocked('pic', i), b = picBest()[s.id]; return `<button class="card pic-set${lk ? ' locked' : ''}" ${lk ? `data-buymod="pic"` : `data-set="${s.id}"`}><span class="pic-row">${s.words.slice(0, 4).map((w) => `<span>${w[0]}</span>`).join('')}</span><span class="row"><b>Bài ${i + 1} · ${esc(s.name)}</b>${lk ? A.lockTag() : b != null ? `<span class="tag t-grn">${icon.check(12)} ${b}/8</span>` : `<span class="tag t-gray">8 từ</span>`}</span></button>`; }).join('')}</div>`;
    }
    function play() {
      if (qi >= S.words.length) {
        const ok = res.filter(Boolean).length;
        return `<section class="card pad pic-end">${cam(ok >= 7 ? 'win' : ok >= 5 ? 'ok' : 'sad', 96)}<h2>Đúng ${ok}/8 từ</h2><p class="bd-tease">${A.buddyName()}: ${A.line(ok >= 7 ? 'win' : ok >= 5 ? 'ok' : 'meh', ok)}</p>
          <div class="pic-sum">${S.words.map((w, i) => `<span class="${res[i] ? 'ok' : 'no'}">${w[0]} <b>${esc(w[1])}</b></span>`).join('')}</div>
          <div class="chips"><button class="btn b-o" data-act="back">Danh sách bài</button><button class="btn b-o" data-act="again">Làm lại</button>${si + 1 < A.PIC_SETS.length ? `<button class="btn b-r" data-act="nextset">Bài tiếp ${icon.next(16)}</button>` : ''}</div></section>`;
      }
      const W = S.words[qi], ans = W[1];
      const boxes = ans.split('').map((c, i) => c === ' ' ? '<i class="sp"></i>' : `<i>${i < hint || state ? esc(c) : ''}</i>`).join('');
      return `<section class="card pad pic-q">
        <div class="row"><button class="btn btn-sm b-o" data-act="back">${icon.back()} Danh sách</button><span class="muted">Bài ${si + 1} · ${esc(S.name)} · ${qi + 1}/8</span></div>
        <div class="bar" style="height:10px"><i style="width:${Math.round(qi / 8 * 100)}%"></i></div>
        <div class="pic-art" role="img" aria-label="Hình minh họa: ${esc(W[2])}">${W[0]}</div>
        <p class="muted pic-vi">Nghĩa: <b>${esc(W[2])}</b> · ${ans.replace(/ /g, '').length} chữ cái</p>
        <div class="pic-boxes" aria-hidden="true">${boxes}</div>
        <input id="pic-in" class="pic-in ${state || ''}" value="${esc(typed)}" ${state ? 'readonly' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ tiếng Anh…" aria-label="Gõ từ tiếng Anh cho hình">
        ${state ? (state === 'ok' ? A.fbSay(true, `Chính xác: <b>${esc(ans)}</b>`, 'ok', qi) : A.fbSay(false, `Đáp án: <b>${esc(ans)}</b>`, 'tease', qi)) : ''}
        <div class="chips">${state ? `<button class="btn b-r" data-act="next">Tiếp tục ${icon.next(16)}</button>` : `<button class="btn b-o" data-act="hint">${icon.bulb(16)} Gợi ý</button><button class="btn b-o" data-act="say">${icon.ear(16)} Nghe</button>${A.tts.ok ? A.tts.speedBtn() : ''}<button class="btn b-r" data-act="check">Kiểm tra</button>`}</div></section>`;
    }
    const draw = () => { if (root) { root.innerHTML = S ? play() : list(); const i = document.getElementById('pic-in'); if (i && !state) i.focus(); else { const n = root.querySelector('[data-act=next]'); if (n) n.focus(); } } };
    function check() {
      const ans = S.words[qi][1], ok = norm(typed) === ans;
      res[qi] = ok && hint === 0; state = ok ? 'ok' : 'no'; A.tieng(state);
      if (ok) store.addXP(hint ? 1 : 3);
      A.tts.play(ans, null); draw();
    }
    return {
      title: 'Nhìn tranh gõ từ vựng', crumb: ['#/module', 'Module khác'], edit: () => '#/nhin-tranh',
      guard: () => (S && qi < S.words.length && (qi > 0 || typed) ? 'Bạn đang làm dở bộ từ này. Nếu thoát ra, kết quả lượt này sẽ không được lưu.' : null),
      html: () => '<div id="pic-root" class="stack"></div>',
      mount() { root = document.getElementById('pic-root'); draw(); },
      unmount() { A.tts.stop(); },
      onClick(b) {
        const d = b.dataset;
        if (d.set) { A.loc.hash = '#/module/nhin-tranh/' + d.set; return; }
        if (d.act === 'back') { A.loc.hash = '#/module/nhin-tranh'; return; }
        if (d.act === 'check') return check();
        if (d.act === 'hint') { hint = Math.min(hint + 1, S.words[qi][1].length); typed = S.words[qi][1].slice(0, hint); return draw(); }
        if (d.act === 'say') { A.tts.play(S.words[qi][1], null); return; }
        if (d.act === 'next') { qi++; typed = ''; hint = 0; state = null; if (qi >= S.words.length) { const ok = res.filter(Boolean).length, B = picBest(); B[S.id] = Math.max(B[S.id] || 0, ok); store.save(); } return draw(); }
        if (d.act === 'again') { qi = 0; typed = ''; hint = 0; state = null; res = []; return draw(); }
        if (d.act === 'nextset') { const n = A.PIC_SETS[si + 1]; if (A.modLocked('pic', si + 1)) return A.showModule('pic'); A.loc.hash = '#/module/nhin-tranh/' + n.id; }
      },
      onInput(e) { if (e.target.id === 'pic-in') typed = e.target.value; },
      onKey(e) { if (e.key === 'Enter' && e.target.id === 'pic-in' && !state && typed.trim()) { e.preventDefault(); check(); } }
    };
  };

  /* ---------- Trang Module khác ---------- */
  A.views.more = () => ({
    title: 'Module khác', edit: () => '#/module',
    html() {
      const G = false; /* khách dùng thử mọi module như tài khoản chưa mua (anh 18/12/2026, cùng một quy tắc: các bài đầu mỗi module, số bài ở A.MODULES[].trial) */
      const card = (M, n, art, free) => {
        const own = owned(M.id), u = M.unit || 'bài', act = A.appActive(), lk = G && M !== A.MODULES.vocab;
        return `<article class="card mod-card${lk ? ' g-locked' : ''}" style="--mc:${M.color};--mt:${M.tint}"${lk ? A.guestLockAttr('module') : ''}><div class="mod-art">${art}</div><div class="mod-body"><div class="row" style="justify-content:flex-start;gap:8px"><h3>${M.name}</h3>${own ? (act ? '<span class="tag t-grn">Đã sở hữu</span>' : `<span class="tag t-amb">${icon.lock(12)} Tạm khóa</span>`) : lk ? '' : `<span class="tag mod-try">Dùng thử ${free} ${u}</span>`}</div><p class="muted">${esc(M.desc)}</p>
          <p class="mod-n">${n} ${u}${lk && !own ? '' : ' · '}${own ? (act ? 'đã mở toàn bộ' : A.account().items.length ? 'các khóa đã hết hạn, gia hạn 1 khóa để mở lại' : esc(A.uiTx('limModNo')).replace(/^D/, 'd')) : lk ? '' : `${free} ${u} miễn phí, ${n - free} ${u} đang khóa ${icon.lock(13)}`}</p>
          ${lk ? A.guestLockLine(1) : `<div class="mod-foot">${own ? `<div class="mod-price"><small>${esc(act ? (A.UI_TEXT || {}).modOwned || 'Đã mua' : (A.UI_TEXT || {}).modPaused || 'Tạm khóa: chưa có khóa học còn hạn')}</small></div>` : `<div class="mod-price"><b>${A.money(M.price)}</b><small>${A.modCanBuy() ? '/ module' : esc((A.UI_TEXT || {}).modPriceWith || '/ module, mua kèm khóa')}</small></div>`}<div class="row" style="gap:8px"><a class="btn b-r" href="${M.href}">${own ? 'Vào học' : 'Dùng thử'}</a>${own ? (act ? '' : A.account().items.length ? '<button class="btn b-r" data-renew>Gia hạn khóa học</button>' : `<a class="btn b-o" href="${A.url.goal ? A.url.goal(A.startExam()) : '#/khoa-hoc'}">${esc(A.uiTx('heroPickBtn'))}</a>`) : G ? '' : `<button class="btn b-o" data-buymod="${M.id}">${icon.cart(16)} Mua</button>`}</div></div>`}</div></article>`;
      };
      const CT = A.copyTexts ? A.copyTexts() : [], tN = CT.length, tF = ['short', 'para', 'essay'].reduce((a, l) => a + Math.min(A.MODULES.type.trial, CT.filter((x) => x.lv === l).length), 0);
      return `${A.hz({ mood: 'hi', k: '<span>Module khác</span>', t: esc(A.uiTx('modPageT')), s: A.modHetAll() ? esc(A.uiTx('modAll', { n: Object.keys(A.MODULES).length })) : esc(String((A.UI_TEXT || {}).modPageSub || 'Các module này giúp bạn luyện thêm ngoài khóa chính. Vài bài đầu dùng thử miễn phí. Mỗi module giá {gia}, học được toàn bộ bài khi bạn có khóa học còn hạn.').replace('{gia}', A.money(A.MODULE_PRICE))) + (Object.keys(A.MODULES).filter((id) => !owned(id)).length > 1 ? ` <b>Từ 2 module giảm ${Math.round((A.MODULE_OFF || 0.1) * 100)}%.</b>` : '') })}
        ${G ? '' : A.expiryNote()}
        <div class="mod-grid">${card(A.MODULES.vocab, A.VTOPICS.length, `<span>${icon.cards(48)}</span><small>${A.VTOPICS.length} topic · sổ tay riêng</small>`, A.MODULES.vocab.trial)}${card(A.MODULES.type, tN, `<span>${icon.keyboard(48)}</span><small>60 từ/phút</small>`, tF)}${card(A.MODULES.dict, tN, `<span>${icon.headphones(48)}</span><small>Nghe · gõ · so đáp án</small>`, tF)}${card(A.MODULES.pic, A.PIC_SETS.length, `<span>${icon.image(48)}</span><small>apple · dog · bicycle</small>`, A.MODULES.pic.trial)}${A.MODULES.shadow ? card(A.MODULES.shadow, A.SHADOW.length, `<span>${icon.mic(48)}</span><small>Nghe · nói theo · nghe lại</small>`, A.MODULES.shadow.trial) : ''}${A.MODULES.phrase ? card(A.MODULES.phrase, A.PHRASES.length, `<span>${icon.quote(48)}</span><small>I look forward to…</small>`, A.MODULES.phrase.trial) : ''}</div>${G ? '' : A.modRuleBox()}`;
    }
  });
})(window.App);
