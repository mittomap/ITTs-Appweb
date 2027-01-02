/* Hộp Đăng nhập / Tạo tài khoản của app học viên (bản demo, src/js/auth.js). Mở bằng A.loginDlg(lý do) hoặc nút có data-login="<lý do>".
   Lý do (buy, mentor, more, page, '') đổi dòng giải thích đầu hộp. Chữ sửa ở admin › Chữ trên app (khóa login*, signup*). */
(function (A) {
  /* Dòng dữ liệu thử ở form nhập mã tài trợ: L = [{ t: chữ trên nút, get, in }]. Hộp Đăng nhập, Tạo tài khoản và trang quản trị
     không còn dòng này (anh 29/12/2026): không ghi tài khoản, mật khẩu thử lên màn, ai cần thì gõ tay */
  A.demoFill = (label, L) => (A.selling && A.selling() ? '' : `<div class="lg-hint demo-fill"><span>${A.esc(label)}</span>${L.map((x) => `<button type="button" class="demo-b" data-demoget="${x.get}" data-demoin="${x.in}">${A.esc(x.t)}</button>`).join('')}</div>`);
  /* Nút điền phải hỏi máy chủ trước (mã tài trợ): get = tên hàm trong A.demoGet trả Promise<chuỗi>, in = ô cần điền */
  A.demoGet = A.demoGet || {};
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-demoget]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const box = b.closest('.dlg, .card, form') || document;
    A.busyBtn(A.demoGet[b.dataset.demoget]().then((v) => { const i = box.querySelector(b.dataset.demoin); if (!i || !v) return; i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); const go = i.form && i.form.querySelector('button[type=submit], button:not([type])'); if (go) go.focus({ preventScroll: true }); }), b); }, true);
  if (window.ITTS_ADMIN) return;
  const T = (k, d) => { const v = A.uiRaw(k); return v != null && v !== '' ? String(v) : d || ''; };
  const esc = (s) => A.esc(s);
  /* '' là đã vào (trang tự tải lại); khác '' là câu báo lỗi */
  const MA = 'itts-ma-cho', maCho = () => { try { return sessionStorage.getItem(MA) || ''; } catch (e) { return ''; } }, maGiu = (v) => { try { if (v) sessionStorage.setItem(MA, v); else sessionStorage.removeItem(MA); } catch (e) { /* bỏ qua */ } };
  const tkGo = async (mode, phone, pw, N, truoc) => {
    if (mode === 'signup') { if (N.ma) { const e = await A.tk.ma(N.ma); if (e) return { m: A.maErr(e), f: 'ma' }; } maGiu(N.ma); } /* mã sai thì chưa tạo tài khoản */
    const sk = await A.tk.mark(phone, pw);
    if (mode === 'signup') { if (await A.tk.taken(phone, pw)) return T('tkTaken', 'Số này đã có tài khoản. Bạn bấm Đăng nhập nhé.'); if (truoc) truoc(); return A.auth.signup(Object.assign({}, N, { sk })); }
    const m = A.tk.khoa(phone) ? ' ' : A.auth.login(phone, pw, { sk }); if (!m) return ''; /* có trên máy này và đúng mật khẩu */
    const e = await A.tk.login(phone, pw); if (!e) return '';
    return /^(none|net)$/.test(e) && /Mật khẩu/.test(m) ? m : e === 'none' ? T('tkNone', 'Chưa có tài khoản với số này. Bạn bấm Tạo tài khoản nhé.') : A.tkErr(e);
  };
  A.loginDlg = (why, tab) => {
    if (!A.auth) return;
    /* Đang học thử: thoát bản học thử trước rồi mới mở hộp, vì trong đó không gọi được máy chủ và không ghi được tài khoản */
    if (A.auth.trial) { A.auth.tryEnd('#/'); try { sessionStorage.setItem('itts-thu-tk', tab || 'signup'); } catch (e) { /* bỏ qua */ } return; }
    if (!A.auth.guest) return;
    let mode = tab === 'signup' || (tab == null && why === 'buy') ? 'signup' : 'login', err = ''; /* khách bấm thanh toán: phần lớn là người mới, mở sẵn thẻ Tạo tài khoản */
    const F = A.afi, codeOn = !!(F && F.cfg().on !== false); const code = codeOn ? F.here() : ''; let busy = false; /* đang ở trang voucher (luồng [afi]): vào tài khoản xong là tự mở khóa. Hộp này không có ô nhập mã (anh bỏ 27/12/2026) */
    const prev = document.activeElement;
    let oMa = false; /* ô mã giới thiệu: bấm "Có mã giới thiệu?" mới mở (anh, 31/12/2026) */
    const el = document.createElement('div');
    el.className = 'dlg-back';
    const fld = (id, label, type, ac, ph) => `<div class="field${err && err.f === id ? ' er-bad' : ''}"><label for="lg-${id}">${label}</label><input id="lg-${id}" type="${type}" autocomplete="${ac}"${ph ? ` placeholder="${esc(ph)}"` : ''}${type === 'tel' ? ' inputmode="numeric"' : ''}${err && err.f === id ? ' aria-describedby="lg-er" aria-invalid="true"' : ''}>${err && err.f === id ? `<p class="er-err" id="lg-er" role="alert">${esc(err.m)}</p>` : ''}</div>`; /* câu báo nằm ngay dưới ô sai: màn nhỏ khỏi cuộn mới thấy */
    const paint = (keep) => {
      const qcCu = keep && !!(el.querySelector('[data-qc]') || {}).checked, vals = {}; if (keep) el.querySelectorAll('input').forEach((i) => { if (i.id) vals[i.id] = i.value; });
      const lead = mode === 'signup' && why !== 'afi' ? (why === 'ma' ? T('signupMaLead', 'Mã {ma} đã điền sẵn. Tạo tài khoản xong, app mở khóa học cho bạn.').replace('{ma}', maCho()) : '') || T('signupLead', 'Tạo tài khoản miễn phí để lưu tiến độ, mua khóa và hỏi Mentor.') : (maCho() && !code ? T('loginMa', 'Đăng nhập xong, app mở khóa theo mã {ma}.').replace('{ma}', maCho()) : '') || T('loginWhy_' + (why || ''), '') || T('loginLead', 'Bạn đăng nhập để mua khóa, lưu tiến độ và hỏi Mentor.');
      el.innerHTML = `<section class="dlg lg-dlg text-left items-stretch rounded-22 [border:0]" role="dialog" aria-modal="true" aria-labelledby="dlg-t"><button class="dlg-x" data-lg="x" aria-label="Đóng">×</button>
        <div class="lg-head">${A.buddyArt ? `<span class="lg-be" aria-hidden="true">${A.buddyArt(mode === 'login' ? 'hi' : 'win', 60)}</span>` : ''}<div><h2 id="dlg-t">${esc(mode === 'login' ? T('loginTitle', 'Đăng nhập') : T('signupTitle', 'Tạo tài khoản'))}</h2>${mode === 'login' && why === 'afi' ? '' : `<p class="muted m-0 text-[14.5px]">${esc(lead)}</p>`}</div></div>
        <div class="sh-seg lg-seg self-start" role="tablist" aria-label="Đăng nhập hoặc tạo tài khoản"><button type="button" role="tab" data-lg="login" aria-selected="${mode === 'login'}">${esc(T('loginTab', 'Đăng nhập'))}</button><button type="button" role="tab" data-lg="signup" aria-selected="${mode === 'signup'}">${esc(T('signupTab', 'Tạo tài khoản'))}</button></div>
        <form class="stack lg-form gap-3" novalidate>${mode === 'login'
          ? fld('u', esc(T('loginUser', 'Tài khoản hoặc số điện thoại')), 'text', 'username') + fld('p', esc(T('loginPass', 'Mật khẩu')), 'password', 'current-password')
          : fld('n', esc(T('signupName', 'Họ và tên')), 'text', 'name') + fld('ph', esc(T('signupPhone', 'Số điện thoại')), 'tel', 'tel', '0901234567') + fld('pw', esc(T('signupPass', 'Mật khẩu (ít nhất 5 ký tự)')), 'password', 'new-password') + fld('pw2', esc(T('signupPass2', 'Nhập lại mật khẩu')), 'password', 'new-password') + (code ? '' : oMa || maCho() || (err && err.f === 'ma') ? fld('ma', esc(T('signupMa', 'Mã giới thiệu')), 'text', 'off') : (A.AFI || {}).oMa === false ? '' /* admin › Tài trợ thành viên tắt; link kèm mã vẫn hiện ô */ : `<button type="button" class="b-link self-start [border:0] [background:none] px-0 py-2.5 [font-family:inherit] [line-height:inherit] [font-style:inherit] text-14 font-semibold text-[color:var(--accent-ink,var(--orange))] cursor-pointer underline underline-offset-4" data-lg="ma">${esc(T('signupMaMo', 'Có mã giới thiệu?'))}</button>`) + (code && F.ves[F.codeOf(code)] ? `<p class="muted lg-small">${esc(F.tx('signNote2', { ma: F.show(code) }))}</p>` : '')}
          ${mode === 'login' && code && F.codeOf(code).length === 8 ? `<p class="muted lg-small">${esc(F.tx('signNote', { ma: F.show(code) }))}</p>` : ''}
          ${mode === 'signup' ? `<p class="muted lg-small lg-priv">${((t) => A.csTx(t.includes('{baomat}') ? t : t + ' {baomat}'))(A.uiTx('signupPrivacy'))}</p>${A.doLuong ? A.doLuong.o() : ''}` : ''}${err && !err.f ? `<p class="er-err" role="alert">${esc(err.m)}</p>${err.khoa && A.zaloNum && A.zaloNum() ? `<button type="button" class="btn b-o w-full" data-lg="khoa">${A.icon.zalo ? A.icon.zalo(18) + ' ' : ''}${esc(T('thuHoi', 'Nhắn Zalo'))}</button>` : ''}${err.demo ? `<button type="button" class="btn b-o w-full" data-lg="demo">${esc(T('demoDoiB', 'Tới trang Học thử'))}</button>` : ''}` : ''}<button class="btn b-r lg-go w-full" type="submit">${esc(mode === 'login' ? T('loginBtn', 'Đăng nhập') : T('signupBtn', 'Tạo tài khoản'))}</button></form>
        ${mode === 'login' && A.zaloNum && A.zaloNum() ? `<button type="button" class="b-link self-start [border:0] [background:none] px-0 py-2.5 [font-family:inherit] [line-height:inherit] [font-style:inherit] text-14 font-semibold text-[color:var(--accent-ink,var(--orange))] cursor-pointer" data-lg="forgot">${esc(T('forgotBtn', 'Quên mật khẩu?'))}</button>` : ''}
        ${mode === 'signup' ? `<p class="muted lg-small">${esc(why === 'thu' ? T('tryTkNote', 'Bài làm trong bản học thử không chuyển sang tài khoản mới.') : T('signupNote', 'Phần bạn đã học thử trên máy này sẽ được chuyển sang tài khoản mới.'))}</p>` : ''}</section>`;
      if (!keep && mode === 'signup') { /* đang ở trang thanh toán: lấy sẵn họ tên, số điện thoại vừa nhập để khỏi gõ lại */
        const B = Object.assign({}, (A.store && A.store.get().buyer) || {}), q = (k) => document.querySelector('#co-' + k);
        ['name', 'phone'].forEach((k) => { if (q(k) && q(k).value.trim()) B[k] = q(k).value.trim(); });
        if (B.name) vals['lg-n'] = B.name; if (B.phone) vals['lg-ph'] = B.phone;
      }
      if (!keep && mode === 'signup' && !code && maCho()) vals['lg-ma'] = maCho(); /* từ link ?ma= */
      if (mode === 'signup' && F && !vals['lg-ph'] && F.phs[F.codeOf(code)]) vals['lg-ph'] = F.phs[F.codeOf(code)]; /* số đã nhập lúc kích hoạt trên web */
      if (qcCu) { const q = el.querySelector('[data-qc]'); if (q) q.checked = true; }
      Object.keys(vals).forEach((id) => { const i = el.querySelector('#' + id); if (i) i.value = vals[id]; });
      const f = (err && err.f && el.querySelector('#lg-' + err.f)) || [...el.querySelectorAll('input')].find((i) => !i.value) || el.querySelector('input'); if (f) f.focus({ preventScroll: true });
      const er = el.querySelector('.er-err'); if (er) er.scrollIntoView({ block: 'center' }); /* màn thấp: câu báo phải nằm trong khung nhìn */
    };
    /* Nút Quay lại của máy chỉ đóng hộp, không rời trang đang xem */
    const pop = () => end({ type: 'hashchange' });
    const end = (ev) => { window.removeEventListener('popstate', pop); if (!(ev && ev.type === 'hashchange') && history.state && history.state.lg) history.back(); el.remove(); document.removeEventListener('keydown', key, true); window.removeEventListener('hashchange', end); if (prev && prev.focus) prev.focus({ preventScroll: true }); };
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
      /* Quên mật khẩu: nhắn Zalo kèm số điện thoại, nhân viên đặt lại ở admin › Tài khoản học viên rồi gửi mật khẩu tạm */
      if (v === 'ma') { oMa = true; err = ''; paint(true); el.querySelector('#lg-ma').focus(); return; }
      if (v === 'demo') { end(); setTimeout(() => { A.loc.hash = '#/hoc-thu'; }, 60); return; }
      if (v === 'khoa') { end(); setTimeout(() => A.tk.hoiTT().action.fn(), 0); return; }
      if (v === 'forgot') { const u = ((el.querySelector('#lg-u') || {}).value || '').trim(); end(); setTimeout(() => A.zaloGo(T('forgotTopic', 'đặt lại mật khẩu'), [u ? T('forgotLine', 'số điện thoại tài khoản của mình là {sdt}').replace('{sdt}', u) : T('forgotNo', 'mình gửi số điện thoại tài khoản ngay sau tin này')], '', { ask: T('forgotAsk', 'mình quên mật khẩu đăng nhập app'), end: T('forgotEnd', 'Trung tâm đặt lại giúp mình nhé.') }), 60); return; }
      if (v !== mode) { mode = v; err = ''; paint(); }
    });
    el.addEventListener('submit', (e) => {
      e.preventDefault(); if (busy) return;
      const val = (id) => (el.querySelector('#lg-' + id) || {}).value || '';
      const N = { name: val('n'), phone: val('ph'), pass: val('pw'), ma: val('ma').trim() }, h0 = location.href;
      /* Mở từ trang voucher: mã có trong link, không hỏi lại. Mã đã giữ cho một số thì phải đúng số đó */
      const kem = mode === 'signup' && code && !A.auth.signupErr(N), duoi = kem && F.duoi[F.codeOf(code)];
      if (duoi && N.phone.replace(/\D/g, '').slice(-3) !== duoi) { err = { m: F.tx('errPhone', { duoi }), f: 'ph' }; paint(true); return; }
      /* Các ô khác đã đúng thì soát ô nhập lại mật khẩu */
      if (mode === 'signup' && !A.auth.signupErr(N) && val('pw2') !== N.pass) { err = { m: A.auth.pass2Err(val('pw2')), f: 'pw2' }; paint(true); return; }
      if (A.doLuong) { if (mode === 'signup') A.doLuong.truoc(el); else A.doLuong.thoi(); }
      if (mode === 'login' && code) F.setGo(code);
      /* Số điện thoại: hỏi cả máy chủ (js/dong-bo.js), để đăng nhập được trên máy khác và không tạo trùng. demo, admin: chỉ có trên máy */
      const phone = mode === 'login' ? val('u').replace(/\D/g, '') : N.phone.replace(/\D/g, '');
      if (A.tk && /^0\d{9}$/.test(phone) && !/[a-z]/i.test(mode === 'login' ? val('u') : '') && (mode === 'login' ? val('p') : !A.auth.signupErr(N))) {
        busy = true; el.querySelectorAll('.lg-form input').forEach((i) => { i.readOnly = true; });
        A.busyBtn(tkGo(mode, phone, mode === 'login' ? val('p') : N.pass, N, () => { if (kem) F.setGo(code); }).then((m) => { busy = false; if (m && el.isConnected) fail(m); }), el.querySelector('.lg-go')); return;
      }
      if (kem) F.setGo(code);
      if (mode === 'login' && val('u').trim().toLowerCase() === 'admin' && val('p')) { busy = true;
        A.busyBtn(A.auth.vaoQt(val('p')).catch(() => 'net').then((e) => { busy = false; if (e && el.isConnected) fail(e === 'pass' ? T('qtSai', 'Tên đăng nhập hoặc mật khẩu chưa đúng.') : e === 'khoa' ? T('qtKhoa', 'Tài khoản này đang bị khóa. Bạn hỏi người quản lý nhé.') : e === 'busy' ? T('qtBusy', 'Đã nhập sai nhiều lần. Bạn chờ 15 phút rồi thử lại.') : A.tkErr(e)); }), el.querySelector('.lg-go')); return; }
      fail(mode === 'login' ? A.auth.login(val('u'), val('p')) : A.auth.signup(N));
      function fail(m) {
      if (m && A.doLuong) A.doLuong.thoi();
      if (m && codeOn) { F.putGo(''); if (location.href !== h0) history.replaceState(null, '', h0); }
      if (m && m.f) { err = m; paint(true); return; }
      if (!m) return; /* đúng: trang tải lại với tài khoản mới */
      /* Mở từ trang voucher mà số đã có tài khoản (trên máy này hoặc trên máy chủ): sang thẻ Đăng nhập, điền sẵn số */
      if (mode === 'signup' && code && (/^Số này đã có/.test(m) || m === T('tkTaken', 'Số này đã có tài khoản. Bạn bấm Đăng nhập nhé.'))) { mode = 'login'; err = { m: F.tx('hasAcc'), f: 'p' }; paint(); el.querySelector('#lg-u').value = N.phone.trim(); el.querySelector('#lg-p').focus(); return; }
      /* Có mã giới thiệu mà số đã có tài khoản: đăng nhập là mã được dùng luôn */
      if (mode === 'signup' && !code && maCho() && (/^Số này đã có/.test(m) || m === T('tkTaken', 'Số này đã có tài khoản. Bạn bấm Đăng nhập nhé.'))) { mode = 'login'; err = { m: T('maTaken', 'Số này đã có tài khoản. Bạn nhập mật khẩu để đăng nhập nhé.'), f: 'p' }; paint(); el.querySelector('#lg-u').value = N.phone.trim(); el.querySelector('#lg-p').focus(); return; }
      /* Mạng trục trặc, trình duyệt cũ, bị khóa tạm: không phải ô nào sai, câu báo nằm cạnh nút */
      const laDemo = mode === 'login' && m === (A.UI_TEXT || {}).demoDoi; /* gõ tài khoản mẫu cũ: chỉ sang trang Học thử (auth.js) */
      const f = laDemo ? '' : A.tkErr && ['net', 'cu', 'lock', 'khoa'].some((k) => m === A.tkErr(k)) ? '' : mode === 'login' ? (/Mật khẩu/.test(m) ? 'p' : 'u') : /họ tên/i.test(m) ? 'n' : /điện thoại|Số này/.test(m) ? 'ph' : 'pw';
      err = { m, f, khoa: !!(A.tkErr && m === A.tkErr('khoa')), demo: laDemo }; paint(true);
      }
    });
    document.addEventListener('keydown', key, true);
    window.addEventListener('hashchange', end);
    history.pushState({ lg: 1 }, ''); window.addEventListener('popstate', pop);
    document.body.appendChild(el); paint();
  };
  /* Mở app bằng link có mã giới thiệu (?ma=ITTs, duong-dan.js cất mã): khách thấy ngay hộp Tạo tài khoản, mã điền sẵn. Đã đăng nhập thì dong-bo.js tự dùng mã */
  window.addEventListener('load', () => { let k = ''; try { k = sessionStorage.getItem('itts-ma-mo'); sessionStorage.removeItem('itts-ma-mo'); } catch (e) { /* bỏ qua */ } if (k && maCho() && A.auth && A.auth.guest) setTimeout(() => { if (!document.querySelector('.dlg-back')) A.loginDlg('ma', 'signup'); }, 300); });
  /* Hộp Đổi mật khẩu (Hồ sơ): nút có data-passdlg */
  A.passDlg = (tam) => { /* tam: vừa vào bằng mật khẩu tạm trung tâm cấp */
    const f = (id, l, ac) => `<div class="field"><label for="pw-${id}">${esc(l)}</label><input id="pw-${id}" type="password" autocomplete="${ac}"><p class="er-err" role="alert" hidden></p></div>`;
    A.dialog({ title: esc(tam ? T('passTamT', 'Đặt mật khẩu mới của bạn') : T('passT', 'Đổi mật khẩu')), cls: 'dlg-hub', html: `<form class="stack lg-form gap-3" data-passform novalidate>${f('old', tam ? T('passTam', 'Mật khẩu tạm bạn vừa dùng') : T('passOld', 'Mật khẩu hiện tại'), 'current-password')}${f('new', T('passNew', 'Mật khẩu mới (ít nhất 5 ký tự)'), 'new-password')}${f('new2', T('passNew2', 'Nhập lại mật khẩu mới'), 'new-password')}<label class="row" style="justify-content:flex-start;gap:8px"><input type="checkbox" data-passshow><span>${esc(T('passShow', 'Hiện mật khẩu'))}</span></label><button type="submit" class="btn b-r">${esc(T('passBtn', 'Đổi mật khẩu'))}</button></form>` });
    setTimeout(() => { const i = document.getElementById('pw-old'); if (i) i.focus(); }, 0);
  };
  document.addEventListener('change', (e) => { const t = e.target; if (t.dataset && t.dataset.passshow != null) t.form.querySelectorAll('#pw-old,#pw-new,#pw-new2').forEach((i) => { i.type = t.checked ? 'text' : 'password'; }); });
  document.addEventListener('submit', (e) => { const f = e.target; if (!f.matches || !f.matches('[data-passform]')) return; e.preventDefault(); e.stopPropagation();
    const v = (id) => f.querySelector('#pw-' + id), r = A.auth.changePass(v('old').value, v('new').value, v('new2').value); if (!r && A.tk) A.tk.pass(v('old').value, v('new').value);
    f.querySelectorAll('.er-err').forEach((x) => { x.hidden = true; }); if (r) { const p = v(r.f).parentElement.querySelector('.er-err'); p.textContent = r.m; p.hidden = false; v(r.f).focus(); return; }
    const x = document.querySelector('.dlg-back .dlg-x'); if (x) x.click(); A.toast(T('passOk', 'Bạn đã đổi mật khẩu. Lần sau, bạn đăng nhập bằng mật khẩu mới nhé.'), 'ok'); }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-passdlg]'); if (b) { e.preventDefault(); e.stopPropagation(); A.passDlg(b.dataset.passdlg === 'tam'); } }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-login]'); if (b) { e.preventDefault(); e.stopPropagation(); A.loginDlg(b.dataset.login, b.dataset.loginTab); } }, true);
  /* Bài Luyện tập đang làm dở chỉ nằm trong sessionStorage của tab (next/man/luyen-tap/may.ts, DK): nhắc trước khi đăng xuất */
  const draftLeft = () => { try { for (const k of Object.keys(sessionStorage)) { const base = k.split('~')[0]; if (!/^itts-exam-/.test(k) || A.auth.key(base) !== k) continue; /* của tài khoản khác */
    const D = JSON.parse(sessionStorage.getItem(base) || 'null'), id = base.slice(10), lm = /-l$/.test(id), t = (A.PRACTICE || []).find((x) => x.id === (lm ? id.slice(0, -2) : id));
    if (t && D && (Object.keys(D.picks || D.p || {}).length || String(D.text || '').trim())) return { title: t.title, href: A.url.exam(t.id, lm) }; } } catch (e) { /* bỏ qua */ } return null; };
  /* Bấm Tạo tài khoản trong bản học thử (A.loginDlg ở trên): đã về khách thì mở hộp */
  window.addEventListener('load', () => { let k = null; try { k = sessionStorage.getItem('itts-thu-tk'); sessionStorage.removeItem('itts-thu-tk'); } catch (e) { /* bỏ qua */ } if (k && A.auth && A.auth.guest) setTimeout(() => A.loginDlg('thu', k), 60); });
  /* Vừa đăng xuất (auth.js go('')): báo một dòng ở trang chủ khách */
  window.addEventListener('load', () => { let k = null; try { k = sessionStorage.getItem('itts-bye'); sessionStorage.removeItem('itts-bye'); } catch (e) { /* bỏ qua */ } if (k && A.toast) setTimeout(() => (k === 'khoa' ? A.toast(A.uiTx('tkKhoaRa', { ly: sessionStorage.getItem('itts-bye-ly') || '' }), Object.assign({ type: 'warn', sticky: true, key: 'tk-khoa' }, A.tk && A.tk.hoiTT ? A.tk.hoiTT() : {})) : k === 'dev' ? A.toast(A.uiTx('tkDev'), { type: 'warn', sticky: true, key: 'tk-dev' }) : A.toast(T('logoutDone', 'Bạn đã đăng xuất.'))), 200); });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-logout]'); if (b) { e.preventDefault(); e.stopPropagation(); const dr = draftLeft(); A.dialog({ title: T('logoutTitle', 'Đăng xuất?'), html: `<p class="muted">${esc(T('logoutText', 'Tiến độ vẫn được lưu trên máy này.'))}</p>${dr ? `<p>${esc(T('logoutDraft', 'Bạn còn bài luyện tập chưa nộp.'))}</p><p><a href="${esc(dr.href)}">${esc(dr.title)}</a></p>` : ''}`, ok: T('logoutBtn', 'Đăng xuất'), cancel: 'Ở lại', cls: 'dlg-sm' }).then((ok) => { if (ok) A.auth.logout(); }); } }, true);

  /* Đề Luyện tập, Thi thử là một phần của khóa (anh 18/12/2026: "Khoá hết hạn thì đề cũng tịt theo"): đề của kỳ thi nào chỉ mở hết khi có ít nhất
     1 khóa CÒN HẠN của kỳ thi đó (khóa lẻ hoặc Trọn bộ). Khách, tài khoản chưa mua, tài khoản hết hạn: cùng bộ đề thử guestPractice đề luyện
     (mỗi đề một kỹ năng) và guestMocks đề thi thử mỗi kỳ thi (admin › Cài đặt › Quy tắc học). Bài đã nộp và kết quả vẫn giữ, xem lại được.
     kind 'p' = đề Luyện tập (A.PRACTICE), 'm' = đề Thi thử (A.MOCKS). Tên guestCan giữ vì nhiều chỗ gọi; testCan là tên mới. */
  A.examOn = (ex) => {
    if (A.PV || (A.adminMode && A.adminMode())) return true;
    if (!A.auth || A.auth.guest || A.auth.trial || !A.courseAccess) return false; /* dùng thử: đề theo mức của khách */
    return (A.COURSES || []).some((c) => c && c.exam === ex && A.courseAccess(c.id) === 'on');
  };
  /* Kỳ thi này từng có khóa nhưng đã hết hạn hết (để nói "gia hạn" thay vì "mua"); trả về mã khóa hết hạn gần nhất */
  A.examExp = (ex) => {
    if (!A.auth || A.auth.guest || !A.account || A.examOn(ex)) return '';
    const it = A.account().expired.filter((x) => { const c = A.findCourse(x.cid); return c && c.exam === ex; }).sort((a, b) => b.end - a.end)[0];
    return it ? it.cid : '';
  };
  const exOf = (t) => { if (A.examOf) return A.examOf(t); const c = A.courseOfT && A.findCourse(A.courseOfT(t)); return t.exam || (c && c.exam) || 'VSTEP'; }; /* cùng thứ tự với A.examOf (tab kỳ thi) */
  A.testExam = (kind, id) => { const T0 = ((kind === 'm' ? A.MOCKS : A.PRACTICE) || []).find((t) => t && t.id === id); return T0 ? exOf(T0) : ''; };
  const nho = {};
  A.guestCan = (kind, id) => {
    const L = (kind === 'm' ? A.MOCKS : A.PRACTICE) || [], n = Math.max(0, A.rule(kind === 'm' ? 'guestMocks' : 'guestPractice'));
    /* hơn 1.000 đề, mỗi thẻ hỏi một lần: nhớ bảng tra mã đề và bộ đề thử của từng kỳ thi tới khi danh sách đổi */
    let N = nho[kind]; if (!N || N.L !== L || N.len !== L.length || N.n !== n || N.g !== A.rule('deGiu')) { N = nho[kind] = { L, len: L.length, n, g: A.rule('deGiu'), id: new Map(L.filter(Boolean).map((t) => [t.id, t])), pick: {} }; }
    const T0 = N.id.get(id); if (!T0) return true;
    const ex = exOf(T0); if (A.deTam(ex)) return false; /* kỳ thi đang tạm khóa đề */
    if (A.examOn(ex)) return true;
    /* Thi thử: n đề đầu của kỳ thi. Luyện tập: n đề đầu của kỳ thi, mỗi đề một kỹ năng khác nhau (thấy được nhiều dạng mà chỉ mở 1-2 chỗ) */
    if (kind === 'p' && T0.free === '1') return true; /* đề mở cho mọi người (soạn đề › Ai được làm), vd 1 đề Tổng hợp mỗi kỳ thi */
    if (N.pick[ex]) return N.pick[ex].has(id);
    let same = L.filter((t) => t && exOf(t) === ex); const pick = []; if (kind === 'm') same = same.filter(A.deGiu).concat(same.filter((t) => !A.deGiu(t))); /* đề để dành cho Thi thử đứng trước */
    for (const t of same) { if (pick.length >= n) break; if (kind === 'p' && (t.free === '1' || t.skill === 'mixed')) continue; if (kind === 'm' || !pick.some((x) => x.skill === t.skill)) pick.push(t); }
    return (N.pick[ex] = new Set(pick.map((t) => t.id))).has(id);
  };
  A.testCan = A.guestCan;
  /* Số đề khách, người chưa mua làm được của một kỳ thi: { p: luyện tập (kể cả đề Tổng hợp mở sẵn), mix: trong đó đề Tổng hợp, m: thi thử }. Câu mời học thử dùng hàm này, không tự đọc A.rule('guestPractice') */
  A.tryCount = (ex) => { const c = (kind, L) => (L || []).filter((t) => t && exOf(t) === ex && A.guestCan(kind, t.id)); const p = c('p', A.PRACTICE); return { p: p.length, mix: p.filter((t) => t.skill === 'mixed').length, m: c('m', A.MOCKS).length }; };
  /* Đề đã nộp: luôn mở lại được để xem kết quả, đáp án (khóa hết hạn vẫn giữ phần đã học) */
  A.testDone = (kind, id) => !!(A.auth && !A.auth.guest && A.store && ((A.store.get().tests || []).some((x) => x && x.id === id) || (kind === 'p' && !!(A.store.get().mix || {})[id]))); /* đề Tổng hợp đang làm dở cũng mở lại được */
  /* Ổ khóa chung cho mọi thẻ, dòng chưa mở được (anh 18/12/2026: "chỉ mở 1-2 chỗ, còn lại phải có hình ổ khóa").
     Thẻ giữ nguyên khung (không nhảy bố cục), bỏ mọi nút của thẻ, thay bằng một dòng xám có ổ khóa. Bấm cả thẻ: khách mở hộp Tạo tài khoản;
     đã đăng nhập mở đường mua khóa của kỳ thi đó (hết hạn thì Gia hạn). guestTrim(list, can): mục mở + tối đa 2 mục khóa, phần còn lại gộp thành một dòng "+N". */
  const isG = () => !!(A.auth && A.auth.guest);
  A.guestLockLine = (paid, ex) => `<p class="g-lock-l flex items-center gap-1.5 mx-0 mt-auto mb-0 pt-2 text-[13.5px] font-semibold text-mute [&_svg]:flex-none">${A.icon.lock(15)}<span>${esc(!isG() && ex && A.examExp(ex) ? T('lockLineExp', 'Mở khi gia hạn khóa') : paid ? T('guestLockPaid', 'Mở khi mua lộ trình') : A.auth.trial ? T('tryDeL', 'Chưa mở trong bản học thử') : T('guestLockLine', 'Dùng được khi có khóa còn hạn'))}</span></p>`;
  A.guestTrim = (L, can, keep) => {
    if (L.every(can)) return { show: L, more: 0 };
    const open = L.filter(can), shut = L.filter((x) => !can(x)), k = keep == null ? 2 : keep;
    const show = open.length ? L.filter((x) => can(x) || shut.indexOf(x) < k) : []; /* nhóm không có mục mở: chỉ một dòng +N */
    if (!open.length) return { show, more: shut.length };
    return { show, more: shut.length - Math.min(k, shut.length) };
  };
  A.guestMore = (n, unit, attr, ex, none) => n > 0 ? `<button type="button" class="g-more"${attr || (ex ? ` data-testbuy="${esc(ex)}"` : ' data-login="more" data-login-tab="signup"')}>${A.icon.lock(15)}<span>${esc((attr ? T('guestMorePaid', '+{n} {dv} nữa, mở khi bạn mua lộ trình') : ex && A.examExp(ex) ? T('guestMoreExp', '+{n} {dv} nữa · mở khi gia hạn khóa') : T('guestMore', '+{n} {dv} nữa, dùng được khi có khóa còn hạn')).replace(none ? /^\+| nữa/g : /$^/, '').replace('{n}', n).replace('{dv}', unit || 'đề'))}</span></button>` : ''; /* none: chưa hiện đề nào phía trên thì bỏ chữ "nữa" */
  /* Bấm thẻ đề đang khóa (đã đăng nhập): kỳ thi từng có khóa thì mở Gia hạn đúng khóa đó, chưa có thì sang Khóa học của kỳ thi đó */
  A.testBuy = (ex) => { const cid = A.examExp(ex); if (cid) return A.showShop(cid); A.loc.hash = A.url.goal ? A.url.goal(ex) : A.url.courses(); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-testbuy]'); if (b) { e.preventDefault(); e.stopPropagation(); A.testBuy(b.dataset.testbuy); } }, true);
  /* Màn báo đề đang khóa, thẻ mời đăng nhập: next/man/nen/TheChan.tsx */
  /* Thẻ khóa bấm được bằng bàn phím (Enter, Space) như nút */
  document.addEventListener('keydown', (e) => { const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button' && (t.hasAttribute('data-login') || t.hasAttribute('data-checkout') || t.hasAttribute('data-shop') || t.hasAttribute('data-testbuy')) && t.tagName !== 'BUTTON') { e.preventDefault(); t.click(); } });
  A.guestLockBtn = () => A.guestLockLine(); /* tên cũ: giờ là dòng ổ khóa chung, không còn nút riêng mỗi thẻ */
  A.guestLockTag = () => ''; /* một điểm nhấn mỗi thẻ: chỉ nút Tạo tài khoản để làm (người duyệt 18/12/2026) */
  /* Dòng đầu danh sách Luyện tập, Thi thử của khách: nói rõ đang dùng thử bao nhiêu đề */
  A.testNote = (ex) => { if (!ex || A.examOn(ex)) return ''; const exp = A.examExp(ex), C = A.tryCount(ex); if (!C.p && !C.m) return `<p class="muted g-try flex gap-2 items-center m-0 text-14">${A.icon.info ? A.icon.info(15) : ''}<span>${esc(T('testNoTry', 'Khi có khóa {ky} còn hạn, bạn làm được các đề {ky}.').replace(/\{ky\}/g, ex))}</span></p>`;
    return `<p class="muted g-try flex gap-2 items-center m-0 text-14">${A.icon.info ? A.icon.info(15) : ''}<span>${esc((A.auth.trial ? T(C.m ? 'tryTestNote' : 'tryTestNoteP', 'Bản học thử mở sẵn vài đề {ky}.') : exp ? T(C.m ? 'testTryExp' : 'testTryExpP', 'Khóa {ky} của bạn đã hết hạn. Bạn vẫn làm được {luyen} đề luyện, {thithu} đề thi thử miễn phí và mở lại các đề đã làm.') : T(C.m ? 'guestTryNote' : 'guestTryNoteP', 'Bạn đang dùng thử {luyen} đề luyện và {thithu} đề thi thử {ky}. Khi có khóa {ky}, bạn làm được mọi đề.')).replace(/\{ky\}/g, ex).replace('{luyen}', C.p).replace('{thithu}', C.m))}</span></p>`; };
  A.guestTryNote = () => (A.auth && A.auth.guest ? A.testNote('VSTEP') : ''); /* tên cũ */

})(window.App);
