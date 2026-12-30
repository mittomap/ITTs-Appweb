/* Bạn đồng hành nổi góc dưới bên phải. Khách: bé đứng sẵn. Đã đăng nhập: bé ẩn, chỉ hiện khi có lời cần nhắn rồi ẩn lại (anh 30/12/2026, DISPLAY.beAn); muốn hỏi thì mở hộp Liên hệ trung tâm (A.helpSheet).
   Bấm bé là mở Trợ lý bé (assist.js). Tắt trợ lý trong admin thì bé quay về mở Hỏi Mentor như trước */
(function (A) {
  if (window.ITTS_ADMIN) return; /* trang quản trị chỉ dùng dữ liệu, không chạy giao diện học viên */
  const { esc, store } = A;
  const KEY = 'itts-tutor-bubble', DRAFT = 'itts-tutor-draft'; /* nháp câu hỏi: đóng khung hay tải lại trang vẫn còn */
  const el = document.createElement('div');
  el.className = 'tutor-fab';
  document.body.appendChild(el);
  let bub = null, lastShow = 0, tq = null, force = false; /* force: bé phải nói câu này kể cả khi lời bé tự động đang tắt (khách, đã ẩn lời nhắn) */
  const an = () => (A.DISPLAY || {}).beAn !== false && !(A.auth && A.auth.guest); /* đã đăng nhập: bé ẩn khi không có lời nhắn */
  /* Lời nào đáng gọi bé ra: việc vừa xảy ra (sai liền, xong bài...), khóa sắp hết hạn, đã hết hạn, lâu chưa học. Lời chào, lời tán gẫu theo trang, theo giờ thì thôi */
  const can = () => { if (!an()) return true; const c = (bub || {}).ctx; if (c === 'expired') { if (sessionStorage.getItem('itts-bub-exp')) return false; sessionStorage.setItem('itts-bub-exp', '1'); return true; } return !!(bub || {}).ev || c === 'expiry' || c === 'back'; };
  const newLine = () => { force = false; bub = A.bubbleLine ? A.bubbleLine() : { text: A.lineText('tutor', 0) }; lastShow = Date.now(); };
  const bubbleHidden = () => (!an() && sessionStorage.getItem(KEY) === '0') /* đã đăng nhập: bấm × chỉ đóng lời đang hiện, lời sau vẫn nhắn */ || !!(A.auth && A.auth.guest); /* khách: không bật lời bé tự động (che thẻ), vẫn có nút bé */
  const cho = () => A.goiCo && !A.goiCo('sau'); /* trợ lý nằm ở gói tải sau (sessionsload.js): bấm bé lúc gói chưa tới thì chờ rồi mở */
  const asOn = () => (!!A.assistOpen || cho()) && (A.ASSIST || {}).on !== false;
  /* Bấm bé: mở Trợ lý bé; trợ lý tắt thì mở hộp Hỏi Mentor (A.mentorAsk) kèm sẵn trang đang xem. Kênh "Nhắn cho Tutor" cũ chỉ lưu trên máy nên đã gộp vào Hỏi Mentor. */
  const ask = () => {
    if (cho()) return A.goiKhi('sau', ask);
    if (asOn()) return A.assistOpen();
    if (!A.mentorAsk) return;
    const v = A.curView && A.curView(), page = (v && v.title) || document.title.replace(/\s*[·|–-].*$/, '');
    A.mentorAsk({ where: A.mq.tx('fabWhere', { page }), title: A.mq.tx('fabTitle') });
  };
  A.hoiBe = ask; A.hoiBeCo = asOn; /* hộp Liên hệ trung tâm (hub.js) mở cùng một chỗ */
  function draw() {
    el.innerHTML = `${bubbleHidden() && !force ? '' : `<div class="tutor-bubble"><button class="tb-txt" data-t="open">${esc((bub || {}).text || A.lineText('tutor', 0))}</button><button class="tp-x" data-t="hide" aria-label="Ẩn lời nhắn">×</button></div>`}
      <button class="tutor-cam [&_svg]:w-15.5 [&_svg]:h-15.5" data-t="open" data-tour-at="tutor" aria-label="${esc(asOn() && A.assistFill ? A.assistFill(A.ASSIST.text.title) : A.mq ? A.mq.tx('fabTitle') : 'Hỏi Mentor')}">${A.cam('hi', 64)}</button>`;
  }
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    if (b.dataset.t === 'hide') { if (an()) { force = false; quiet(); return; } if (force) { force = false; quiet(); return draw(); } sessionStorage.setItem(KEY, '0'); draw(); return; }
    if (b.dataset.t === 'open') { if (an()) quiet(); ask(); }
  });
  /* Tin nhắn cho Tutor cũ (store.tutorMsgs, nháp itts-tutor-draft): chuyển thành tin nhắn gửi Mentor, không để mất */
  setTimeout(() => {
    try {
      const s = store.get(), L = (s.tutorMsgs || []).filter((m) => m && String(m.text || '').trim());
      if (L.length && A.mq && A.mq.consent && !A.mq.consent()) return; /* chưa tích đồng ý gửi cho Mentor: giữ tin trên máy, lần mở app sau khi đồng ý mới chuyển */
      if (L.length && A.mq) { L.forEach((m) => A.mq.ask({ skill: 'Câu hỏi', text: String(m.text).trim(), ctx: { where: m.when ? 'Nhắn lúc ' + m.when : '' }, from: 'tutor' })); }
      if (s.tutorMsgs) { delete s.tutorMsgs; store.save(); }
      localStorage.removeItem(DRAFT);
    } catch (x) { /* bỏ qua */ }
  }, 0);
  /* Màn làm bài: buổi học, đề, Thi thử, sổ câu sai, mọi màn câu hỏi trong Luyện tập (dưới 1024px bé ẩn hẳn, app.css) */
  const task = (h) => ['lesson', 'exam', 'mockTest', 'mistakes'].includes(A.routeArea(h)) || /^#\/(luyen-tap|thi-thu)\/(?!kho-de-)./.test(h);
  /* Đo chỗ bé đang chiếm ở đáy màn (0 khi bé ẩn, vd. trang thanh toán) để trang chừa đúng chừng đó, không thừa không thiếu */
  const pad = () => { const c = !an() && el.querySelector('.tutor-cam') /* bé chỉ ghé qua thì không chừa chỗ, trang không nhảy */, r = c && c.getClientRects().length ? Math.max(0, innerHeight - c.getBoundingClientRect().top) : 0; document.documentElement.style.setProperty('--fab-h', Math.round(r) + 'px'); };
  const sync = () => { el.classList.toggle('an-be', an()); el.classList.toggle('g-off', !asOn() && !!(A.auth && A.auth.guest)); /* khách hỏi được trợ lý; chỉ khi trợ lý tắt mới ẩn bé (khách không có Hỏi Mentor, docs/10 mục 34) */ el.classList.toggle('in-lesson', task(A.legacyHash(A.loc.hash) || A.loc.hash || '#/')); requestAnimationFrame(() => requestAnimationFrame(pad)); };
  window.addEventListener('itts:sau', () => { draw(); sync(); });
  window.addEventListener('hashchange', sync); window.addEventListener('resize', () => requestAnimationFrame(pad));
  /* Hiện bong bóng vài giây rồi thu lại để không che nội dung; rê chuột vào bé để xem lại.
     Đổi câu khi có sự kiện, hoặc khi đã hơn 90 giây kể từ câu trước. */
  const quiet = () => { clearTimeout(tq); el.classList.add('quiet'); el.classList.remove('ev'); };
  let shownAt = 0;
  /* Trong buổi học, bong bóng đè lên câu hỏi hay nút chính (Kiểm tra, Đã đọc xong, Tiếp tục) thì thôi không nói */
  const deNut = () => { const b = !force && el.classList.contains('in-lesson') && el.querySelector('.tutor-bubble'), r = b && b.getBoundingClientRect(); return !!r && [...document.querySelectorAll('.card.quiz .foot .btn, .card.quiz .fb-bar .btn, .card.quiz .opt, .card.quiz .eq')].some((x) => { const q = x.getBoundingClientRect(); return q.width && q.left < r.right && q.right > r.left && q.top < r.bottom && q.bottom > r.top; }); };
  const show = (ms, ev) => { shownAt = Date.now(); el.classList.remove('quiet'); el.classList.toggle('ev', !!ev); clearTimeout(tq); tq = setTimeout(quiet, ms); if (deNut()) quiet(); };
  window.addEventListener('hashchange', () => { if (force) { force = false; quiet(); draw(); } }); /* sang trang khác thì câu báo cũ không còn đúng */
  /* Trợ lý bé vừa mở trang giúp (assist-open.js): báo một câu ở bong bóng cạnh bé, bấm vào là mở lại khung chat. Trả false khi bé đang ẩn */
  A.tutorSay = (text) => { const q = el.classList.contains('quiet'); el.classList.remove('quiet'); if (!el.querySelector('.tutor-cam').getClientRects().length) { el.classList.toggle('quiet', q); return false; } force = true; bub = { text, ev: true }; lastShow = Date.now(); draw(); show(8000, true); setTimeout(() => { if (force && Date.now() - shownAt > 7900) { force = false; draw(); } }, 8600); return true; };
  /* Người học bắt đầu cuộn hay bấm vào trang thì bong bóng thu lại ngay, không che chỗ đang đọc, đang bấm */
  /* Lời nhắc hạn khóa, lâu chưa học chỉ nói một lần: bấm, cuộn thì nán lại thêm 3 giây cho kịp đọc */
  const thu = () => { if (an() && !force && bub && !bub.ev) { clearTimeout(tq); tq = setTimeout(quiet, 3000); } else quiet(); };
  window.addEventListener('scroll', () => { if (!el.classList.contains('quiet') && Date.now() - shownAt > 1000) thu(); }, { passive: true }); /* bỏ qua cú cuộn về đầu trang khi đổi trang */
  document.addEventListener('pointerdown', (e) => { if (!el.contains(e.target) && !el.classList.contains('quiet')) thu(); }, true);
  /* Điện thoại: mặc định không tự chào khi mở trang hay đổi trang (lời chào hay nằm đè nút chính), bật lại ở admin › Cỡ hiển thị (DISPLAY.greetPhone) */
  const greetOk = () => !(window.matchMedia && matchMedia('(max-width: 600px)').matches) || !!(A.DISPLAY || {}).greetPhone;
  window.addEventListener('hashchange', () => {
    if (!greetOk() && !sessionStorage.getItem('itts-bub-ev')) return;
    const pending = !!sessionStorage.getItem('itts-bub-ev');
    if ((!pending && Date.now() - lastShow < 90000)) return;
    if (an() && el.classList.contains('in-lesson')) return; /* đang làm bài: để dành lời nhắc hạn khóa, lâu chưa học cho trang sau; việc trong bài đi đường buddy:event */
    newLine(); draw(); if (can()) show(an() ? 8000 : 6000, bub && bub.ev);
  });
  const t0 = Date.now();
  window.addEventListener('buddy:event', () => { if (bubbleHidden()) return; if (!greetOk() && Date.now() - t0 < 5000) return; /* điện thoại: nhắc tự phát lúc vừa mở app (hạn khóa...) cũng không tự hiện */ newLine(); draw(); if (can()) show(an() ? 8000 : 5000, true); });
  /* Bé tự ẩn hẳn sau lời nhắn: đang rê chuột, đang đứng ở nút của bé thì chờ đọc xong */
  const giu = () => { if (an()) clearTimeout(tq); }, tha = () => { if (an() && !el.classList.contains('quiet')) { clearTimeout(tq); tq = setTimeout(quiet, 2500); } };
  el.addEventListener('mouseenter', giu); el.addEventListener('focusin', giu); el.addEventListener('mouseleave', tha); el.addEventListener('focusout', tha);
  window.addEventListener('buddy:change', () => { if (an()) quiet(); newLine(); draw(); });
  /* Lúc vừa mở app: chờ trang hiện xong (1,5 giây) rồi bé mới nói, nói 6 giây rồi thu lại */
  el.classList.add('quiet'); sync(); const cho1 = an() && el.classList.contains('in-lesson'); if (!cho1) newLine(); draw(); if (greetOk()) setTimeout(() => { if (an() ? !cho1 && !el.classList.contains('in-lesson') && can() : true) show(an() ? 8000 : 6000); }, 1500);
})(window.App);
