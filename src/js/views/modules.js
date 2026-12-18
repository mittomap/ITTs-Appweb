/* Module mua thêm: Luyện gõ nhanh + Nhìn tranh gõ từ vựng. Dùng thử vài bài, còn lại khóa. */
(function (A) {
  const { esc, icon, cam, store } = A;
  A.MODULE_PRICE = 300000;
  A.MODULES = {
    vocab: { id: 'vocab', name: 'Bộ sưu tập từ vựng', unit: 'topic', href: '#/module/tu-vung', price: A.MODULE_PRICE, trial: 3, desc: 'Từ vựng theo topic có hình, phiên âm, nghĩa Anh và Việt, từ đồng nghĩa, trái nghĩa và câu ví dụ. Lưu từ vào sổ tay để ôn.', color: '#C2410C', tint: '#FFF1E4' },
    type: { id: 'type', name: 'Luyện gõ nhanh', href: '#/module/luyen-go', price: A.MODULE_PRICE, trial: 3, desc: 'Nhìn câu mẫu và chép lại. Tăng tốc độ gõ, nhớ chính tả và mẫu câu VSTEP, có kỷ lục từ/phút.', color: '#1D4ED8', tint: '#E8F0FE' },
    dict: { id: 'dict', name: 'Nghe chép chính tả', href: '#/module/nghe-chep', price: A.MODULE_PRICE, trial: 3, desc: 'Đoạn mẫu bị ẩn, nghe rồi gõ lại. Luyện tai nghe, chính tả và trí nhớ câu.', color: '#9333EA', tint: '#F3E8FF' },
    pic: { id: 'pic', name: 'Nhìn tranh gõ từ vựng', href: '#/module/nhin-tranh', price: A.MODULE_PRICE, trial: 2, desc: 'Nhìn hình, gõ đúng từ tiếng Anh. Học từ theo chủ đề, có gợi ý chữ cái và phát âm.', color: '#0F766E', tint: '#E0F5F2' }
  };
  const owned = (id) => !!((store.get().modules || {})[id]);
  A.modOwned = owned;
  A.modLocked = (id, idx) => idx >= A.MODULES[id].trial && (!owned(id) || (A.appActive && !A.appActive()));
  A.lockTag = () => `<span class="tag t-gray mod-lock">${icon.lock(12)} Mua để mở</span>`;
  A.showModule = (id) => {
    const M = A.MODULES[id];
    return A.dialog({
      cls: 'dlg-combo', title: 'Module ' + M.name,
      art: `<div class="cb-badge">${icon.cart(16)} Module mua thêm</div>`,
      html: `<p class="cb-sub">${esc(M.desc)}</p>
        <div class="cb-price"><b>${A.money(M.price)}</b><span>/ module</span></div><p class="acc-bonus">Mua một lần, sở hữu vĩnh viễn · dùng khi còn ít nhất 1 khóa còn hạn</p>
        <ul class="cb-list"><li>Mở khóa toàn bộ bài trong module</li><li>Lưu kỷ lục và lịch sử luyện tập</li><li>Bài mới cập nhật thường xuyên <em>(chi tiết sẽ cập nhật)</em></li></ul>
        <p class="cb-note">Bạn đang dùng thử ${id === 'vocab' ? M.trial + ' topic đầu' : id !== 'pic' ? M.trial + ' bài đầu mỗi mức' : M.trial + ' bài đầu'} miễn phí. Bấm bên dưới để sang trang thanh toán.</p>`,
      ok: 'Mua module · ' + A.money(M.price), cancel: 'Để sau'
    }).then((ok) => { if (ok) A.checkout({ mods: [id] }); });
  };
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
    if (S && A.modLocked('pic', si)) { setTimeout(() => A.showModule('pic'), 50); return A.views.pic(); }
    let qi = 0, typed = '', res = [], hint = 0, state = null, root;
    const norm = (x) => x.trim().toLowerCase().replace(/\s+/g, ' ');
    function list() {
      return `${A.pageHead({ eyebrow: 'Module · Nhìn tranh gõ từ vựng', title: 'Nhìn hình, gõ đúng từ tiếng Anh', sub: 'Mỗi bài 8 từ theo chủ đề, gõ xong bấm Enter. Bí thì bấm Gợi ý để mở từng chữ cái.' })}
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
      res[qi] = ok && hint === 0; state = ok ? 'ok' : 'no';
      if (ok) store.addXP(hint ? 1 : 3);
      A.tts.play(ans, null); draw();
    }
    return {
      title: 'Nhìn tranh gõ từ vựng', edit: () => '#/nhin-tranh',
      guard: () => (S && qi < S.words.length && (qi > 0 || typed) ? 'Bạn đang làm dở bộ từ này. Thoát ra thì kết quả lượt này sẽ không được lưu.' : null),
      html: () => '<div id="pic-root" class="stack"></div>',
      mount() { root = document.getElementById('pic-root'); draw(); },
      unmount() { A.tts.stop(); },
      onClick(b) {
        const d = b.dataset;
        if (d.set) { location.hash = '#/module/nhin-tranh/' + d.set; return; }
        if (d.act === 'back') { location.hash = '#/module/nhin-tranh'; return; }
        if (d.act === 'check') return check();
        if (d.act === 'hint') { hint = Math.min(hint + 1, S.words[qi][1].length); typed = S.words[qi][1].slice(0, hint); return draw(); }
        if (d.act === 'say') { A.tts.play(S.words[qi][1], null); return; }
        if (d.act === 'next') { qi++; typed = ''; hint = 0; state = null; if (qi >= S.words.length) { const ok = res.filter(Boolean).length, B = picBest(); B[S.id] = Math.max(B[S.id] || 0, ok); store.save(); } return draw(); }
        if (d.act === 'again') { qi = 0; typed = ''; hint = 0; state = null; res = []; return draw(); }
        if (d.act === 'nextset') { const n = A.PIC_SETS[si + 1]; if (A.modLocked('pic', si + 1)) return A.showModule('pic'); location.hash = '#/module/nhin-tranh/' + n.id; }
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
          <p class="mod-n">${n} ${u}${lk && !own ? '' : ' · '}${own ? (act ? 'đã mở toàn bộ' : 'các khóa đã hết hạn, gia hạn 1 khóa để mở lại') : lk ? '' : `${free} ${u} miễn phí, ${n - free} ${u} khóa ${icon.lock(13)}`}</p>
          ${lk ? A.guestLockLine(1) : `<div class="mod-foot">${own ? `<div class="mod-price"><small>${esc(act ? (A.UI_TEXT || {}).modOwned || 'Sở hữu vĩnh viễn' : (A.UI_TEXT || {}).modPaused || 'Tạm khóa: chưa có khóa học còn hạn')}</small></div>` : `<div class="mod-price"><b>${A.money(M.price)}</b><small>/ module</small></div>`}<div class="row" style="gap:8px"><a class="btn b-o" href="${M.href}">${own ? 'Vào học' : 'Dùng thử'}</a>${own ? (act ? '' : '<button class="btn b-r" data-renew>Gia hạn khóa học</button>') : G ? '' : `<button class="btn b-r" data-buymod="${M.id}">${icon.cart(16)} Mua</button>`}</div></div>`}</div></article>`;
      };
      const CT = A.copyTexts ? A.copyTexts() : [], tN = CT.length, tF = ['short', 'para', 'essay'].reduce((a, l) => a + Math.min(A.MODULES.type.trial, CT.filter((x) => x.lv === l).length), 0);
      return `${A.pageHead({ title: 'Module khác', sub: `Học thêm ngoài khóa chính: dùng thử vài bài đầu, mua ${A.money(A.MODULE_PRICE)} một module để mở toàn bộ bài. <b>Từ 2 module giảm 10%.</b>` })}
        ${G ? '' : A.expiryNote() + A.modRuleBox()}
        <div class="mod-grid">${card(A.MODULES.vocab, A.VTOPICS.length, `<span>${icon.cards(48)}</span><small>${A.VTOPICS.length} topic · sổ tay riêng</small>`, A.MODULES.vocab.trial)}${card(A.MODULES.type, tN, `<span>${icon.keyboard(48)}</span><small>60 từ/phút</small>`, tF)}${card(A.MODULES.dict, tN, `<span>${icon.headphones(48)}</span><small>Nghe · gõ · so đáp án</small>`, tF)}${card(A.MODULES.pic, A.PIC_SETS.length, `<span>${icon.image(48)}</span><small>apple · dog · bicycle</small>`, A.MODULES.pic.trial)}${A.MODULES.shadow ? card(A.MODULES.shadow, A.SHADOW.length, `<span>${icon.mic(48)}</span><small>Nghe · nói theo · nghe lại</small>`, A.MODULES.shadow.trial) : ''}${A.MODULES.phrase ? card(A.MODULES.phrase, A.PHRASES.length, `<span>${icon.quote(48)}</span><small>I look forward to…</small>`, A.MODULES.phrase.trial) : ''}</div>`;
    }
  });
})(window.App);
