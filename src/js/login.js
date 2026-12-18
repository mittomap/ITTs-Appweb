/* Hộp Đăng nhập / Tạo tài khoản của app học viên (bản demo, src/js/auth.js). Mở bằng A.loginDlg(lý do) hoặc nút có data-login="<lý do>".
   Lý do (buy, mentor, more, page, '') đổi dòng giải thích đầu hộp. Chữ sửa ở admin › Chữ trên app (khóa login*, signup*). */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const T = (k, d) => { const v = (A.UI_TEXT || {})[k]; return v != null && v !== '' ? String(v) : d || ''; };
  const esc = (s) => A.esc(s);
  /* Dòng gợi ý tài khoản demo (anh 18/12/2026: đang demo nên ghi thẳng tài khoản và mật khẩu) */
  A.loginHint = () => { const h = T('loginHint'); return h ? `<p class="lg-hint">${A.icon.info ? A.icon.info(16) : ''}<span>${esc(h)}</span></p>` : ''; };
  A.loginDlg = (why, tab) => {
    if (!A.auth || !A.auth.guest) return;
    let mode = tab === 'signup' || (tab == null && why === 'buy') ? 'signup' : 'login', err = ''; /* khách bấm thanh toán: phần lớn là người mới, mở sẵn thẻ Tạo tài khoản */
    const prev = document.activeElement;
    const el = document.createElement('div');
    el.className = 'dlg-back';
    const fld = (id, label, type, ac, ph) => `<div class="field${err && err.f === id ? ' er-bad' : ''}"><label for="lg-${id}">${label}</label><input id="lg-${id}" type="${type}" autocomplete="${ac}"${ph ? ` placeholder="${esc(ph)}"` : ''}${type === 'tel' ? ' inputmode="numeric"' : ''}></div>`;
    const paint = (keep) => {
      const vals = {}; if (keep) el.querySelectorAll('input').forEach((i) => { vals[i.id] = i.value; });
      const lead = T('loginWhy_' + (why || ''), '') || T('loginLead', 'Đăng nhập để mua khóa, giữ tiến độ trên tài khoản và hỏi Mentor.');
      el.innerHTML = `<section class="dlg lg-dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-t"><button class="dlg-x" data-lg="x" aria-label="Đóng">×</button>
        <h2 id="dlg-t">${esc(mode === 'login' ? T('loginTitle', 'Đăng nhập') : T('signupTitle', 'Tạo tài khoản'))}</h2><p class="muted lg-lead">${esc(lead)}</p>
        <div class="sh-seg lg-seg" role="tablist" aria-label="Đăng nhập hoặc tạo tài khoản"><button type="button" role="tab" data-lg="login" aria-selected="${mode === 'login'}">${esc(T('loginTab', 'Đăng nhập'))}</button><button type="button" role="tab" data-lg="signup" aria-selected="${mode === 'signup'}">${esc(T('signupTab', 'Tạo tài khoản'))}</button></div>
        <form class="stack lg-form" novalidate>${mode === 'login'
          ? fld('u', esc(T('loginUser', 'Tài khoản hoặc số điện thoại')), 'text', 'username') + fld('p', esc(T('loginPass', 'Mật khẩu')), 'password', 'current-password')
          : fld('n', esc(T('signupName', 'Họ và tên')), 'text', 'name') + fld('ph', esc(T('signupPhone', 'Số điện thoại')), 'tel', 'tel', '0901234567') + fld('pw', esc(T('signupPass', 'Mật khẩu (ít nhất 5 ký tự)')), 'password', 'new-password')}
          ${mode === 'signup' ? `<p class="muted lg-small lg-priv">${esc(T('signupPrivacy', 'Họ tên và số điện thoại dùng để quản lý tài khoản, giữ tiến độ học và hỗ trợ bạn khi mua khóa.'))} <a href="${esc(T('privacyUrl', 'https://thetutors.edu.vn/chinh-sach-bao-mat/'))}" target="_blank" rel="noopener">${esc(T('privacyLink', 'Chính sách bảo mật'))}</a></p>` : ''}${err ? `<p class="er-err" role="alert">${esc(err.m)}</p>` : ''}<button class="btn b-r lg-go" type="submit">${esc(mode === 'login' ? T('loginBtn', 'Đăng nhập') : T('signupBtn', 'Tạo tài khoản'))}</button></form>
        ${mode === 'signup' ? `<p class="muted lg-small">${esc(T('signupNote', 'Tiến độ bạn đã học thử trên máy này được chuyển sang tài khoản mới.'))}</p>` : ''}${A.loginHint()}</section>`;
      if (!keep && mode === 'signup') { /* đang ở trang thanh toán: lấy sẵn họ tên, số điện thoại vừa nhập để khỏi gõ lại */
        const B = Object.assign({}, (A.store && A.store.get().buyer) || {}), q = (k) => document.querySelector('#co-' + k);
        ['name', 'phone'].forEach((k) => { if (q(k) && q(k).value.trim()) B[k] = q(k).value.trim(); });
        if (B.name) vals['lg-n'] = B.name; if (B.phone) vals['lg-ph'] = B.phone;
      }
      Object.keys(vals).forEach((id) => { const i = el.querySelector('#' + id); if (i) i.value = vals[id]; });
      const f = (err && err.f && el.querySelector('#lg-' + err.f)) || [...el.querySelectorAll('input')].find((i) => !i.value) || el.querySelector('input'); if (f) f.focus({ preventScroll: true });
    };
    const end = () => { el.remove(); document.removeEventListener('keydown', key, true); window.removeEventListener('hashchange', end); if (prev && prev.focus) prev.focus({ preventScroll: true }); };
    const key = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); end(); return; }
      if (e.key !== 'Tab') return; /* giữ phím Tab trong hộp như A.dialog (dialog.js) */
      const F = [...el.querySelectorAll('button,input,a[href]')].filter((x) => !x.disabled && x.offsetParent !== null); if (!F.length) return;
      const i = F.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); F[F.length - 1].focus(); } else if (!e.shiftKey && (i === -1 || i === F.length - 1)) { e.preventDefault(); F[0].focus(); }
    };
    el.addEventListener('click', (e) => {
      if (e.target === el) return end();
      const b = e.target.closest('[data-lg]'); if (!b) return;
      const v = b.dataset.lg; if (v === 'x') return end();
      if (v !== mode) { mode = v; err = ''; paint(); }
    });
    el.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = (id) => (el.querySelector('#lg-' + id) || {}).value || '';
      const m = mode === 'login' ? A.auth.login(val('u'), val('p')) : A.auth.signup({ name: val('n'), phone: val('ph'), pass: val('pw') });
      if (!m) return; /* đúng: trang tải lại với tài khoản mới */
      const f = mode === 'login' ? (/Mật khẩu/.test(m) ? 'p' : 'u') : /họ tên/i.test(m) ? 'n' : /điện thoại|Số này/.test(m) ? 'ph' : 'pw';
      err = { m, f }; paint(true);
    });
    document.addEventListener('keydown', key, true);
    window.addEventListener('hashchange', end);
    document.body.appendChild(el); paint();
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-login]'); if (b) { e.preventDefault(); e.stopPropagation(); A.loginDlg(b.dataset.login, b.dataset.loginTab); } }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-logout]'); if (b) { e.preventDefault(); e.stopPropagation(); A.dialog({ title: T('logoutTitle', 'Đăng xuất?'), html: `<p class="muted">${esc(T('logoutText', 'Tiến độ vẫn nằm trong tài khoản trên máy này. Đăng nhập lại là thấy đủ.'))}</p>`, ok: T('logoutBtn', 'Đăng xuất'), cancel: 'Ở lại', cls: 'dlg-sm' }).then((ok) => { if (ok) A.auth.logout(); }); } }, true);

  /* Khách làm thử: guestPractice đề luyện mỗi kỹ năng của mỗi kỳ thi, guestMocks đề thi thử mỗi kỳ thi (admin › Cài đặt › Quy tắc học).
     kind 'p' = đề Luyện tập (A.PRACTICE), 'm' = đề Thi thử (A.MOCKS). Đã đăng nhập: luôn được. */
  A.guestCan = (kind, id) => {
    if (!A.auth || !A.auth.guest) return true;
    const L = (kind === 'm' ? A.MOCKS : A.PRACTICE) || [], n = Math.max(0, A.rule(kind === 'm' ? 'guestMocks' : 'guestPractice'));
    const exOf = (t) => { const c = A.courseOfT && A.findCourse(A.courseOfT(t)); return (c && c.exam) || t.exam || ''; };
    const T0 = L.find((t) => t && t.id === id); if (!T0) return true;
    /* Thi thử: n đề đầu của kỳ thi. Luyện tập: n đề đầu của kỳ thi, mỗi đề một kỹ năng khác nhau (thấy được nhiều dạng mà chỉ mở 1-2 chỗ) */
    const same = L.filter((t) => t && exOf(t) === exOf(T0)), pick = [];
    for (const t of same) { if (pick.length >= n) break; if (kind === 'm' || !pick.some((x) => x.skill === t.skill)) pick.push(t); }
    return pick.some((t) => t.id === id);
  };
  /* Ổ khóa chung cho mọi thẻ, dòng khách chưa mở được (anh 18/12/2026: "chỉ mở 1-2 chỗ, còn lại phải có hình ổ khóa").
     Thẻ giữ nguyên khung (không nhảy bố cục), bỏ mọi nút của thẻ, thay bằng một dòng xám có ổ khóa; bấm cả thẻ mở hộp Tạo tài khoản.
     guestLocked(html, why): bọc thêm thuộc tính bấm cho thẻ. guestTrim(list, can): mục mở + tối đa 2 mục khóa, phần còn lại gộp thành một dòng "+N". */
  A.guestLockLine = (paid) => `<p class="g-lock-l">${A.icon.lock(15)}<span>${esc(paid ? T('guestLockPaid', 'Mở khi mua khóa') : T('guestLockLine', 'Mở khi có tài khoản'))}</span></p>`;
  A.guestLockAttr = (why) => ` data-login="${esc(why || 'more')}" data-login-tab="signup" role="button" tabindex="0"`; /* không đặt aria-label: tên thẻ và dòng ổ khóa nằm sẵn trong thẻ */
  A.guestTrim = (L, can, keep) => {
    if (!A.auth || !A.auth.guest) return { show: L, more: 0 };
    const open = L.filter(can), shut = L.filter((x) => !can(x)), k = keep == null ? 2 : keep;
    const show = open.length ? L.filter((x) => can(x) || shut.indexOf(x) < k) : []; /* nhóm không có mục mở: chỉ một dòng +N */
    if (!open.length) return { show, more: shut.length };
    return { show, more: shut.length - Math.min(k, shut.length) };
  };
  A.guestMore = (n, unit, attr) => n > 0 ? `<button type="button" class="g-more"${attr || ' data-login="more" data-login-tab="signup"'}>${A.icon.lock(15)}<span>${esc(T(attr ? 'guestMorePaid' : 'guestMore', attr ? '+{n} {dv} nữa · mở khi mua khóa' : '+{n} {dv} nữa · mở khi có tài khoản').replace('{n}', n).replace('{dv}', unit || 'đề'))}</span></button>` : '';
  /* Thẻ khóa bấm được bằng bàn phím (Enter, Space) như nút */
  document.addEventListener('keydown', (e) => { const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button' && (t.hasAttribute('data-login') || t.hasAttribute('data-checkout')) && t.tagName !== 'BUTTON') { e.preventDefault(); t.click(); } });
  A.guestLockBtn = () => A.guestLockLine(); /* tên cũ: giờ là dòng ổ khóa chung, không còn nút riêng mỗi thẻ */
  A.guestLockTag = () => ''; /* một điểm nhấn mỗi thẻ: chỉ nút Tạo tài khoản để làm (người duyệt 18/12/2026) */
  /* Dòng đầu danh sách Luyện tập, Thi thử của khách: nói rõ đang dùng thử bao nhiêu đề */
  A.guestTryNote = () => (A.auth && A.auth.guest ? `<p class="muted g-try">${A.icon.info ? A.icon.info(15) : ''}<span>${esc(T('guestTryNote', 'Bạn đang dùng thử {luyen} đề luyện, {thithu} đề thi thử mỗi kỳ thi. Tạo tài khoản miễn phí để làm thêm.').replace('{luyen}', Math.max(0, A.rule('guestPractice'))).replace('{thithu}', Math.max(0, A.rule('guestMocks'))))}</span></p>` : '');

  /* Trang cần đăng nhập (khách mở link Tiến độ, Hồ sơ, Đăng ký thi, Lộ trình, Module...): một thẻ giải thích + nút Đăng nhập, Tạo tài khoản */
  A.loginWall = (title, why, text) => ({
    title,
    html: () => `<section class="card pad empty lg-wall">${A.cam ? A.cam('hi', 96) : ''}<h2>${A.icon.lock(20)} ${esc(T('guestWallTitle', 'Đăng nhập để dùng phần này'))}</h2><p class="muted">${esc(text || T('loginWhy_' + why, '') || T('guestWallText', 'Phần này cần tài khoản để lưu tiến độ của bạn. Tạo tài khoản miễn phí, phần đã học thử được giữ lại.'))}</p>
      <div class="acts"><button class="btn b-r" data-login="${esc(why)}" data-login-tab="signup">${esc(T('signupBtn', 'Tạo tài khoản'))}</button><button class="btn b-o" data-login="${esc(why)}">${esc(T('loginBtn', 'Đăng nhập'))}</button></div></section>`
  });
})(window.App);
