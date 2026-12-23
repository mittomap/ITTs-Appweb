/* Hộp Đăng nhập / Tạo tài khoản của app học viên (bản demo, src/js/auth.js). Mở bằng A.loginDlg(lý do) hoặc nút có data-login="<lý do>".
   Lý do (buy, mentor, more, page, '') đổi dòng giải thích đầu hộp. Chữ sửa ở admin › Chữ trên app (khóa login*, signup*). */
(function (A) {
  /* Dòng "bản demo, bấm là điền" dùng chung cho mọi form (đăng nhập app, quản trị, Cổng Mentor, mã tài trợ): L = [{ t: chữ trên nút, f: { '#ô': giá trị } }].
     Bấm là điền vào các ô rồi đưa con trỏ tới nút chính của form (anh 22/12/2026) */
  A.demoFill = (label, L, go) => (A.selling && A.selling() ? '' : `<div class="lg-hint demo-fill"><span>${A.esc(label)}</span>${L.map((x) => `<button type="button" class="demo-b" ${go ? ' data-demogo' : ''} ${x.get ? `data-demoget="${x.get}" data-demoin="${x.in}"` : `data-demofill="${A.esc(JSON.stringify(x.f))}"`}>${A.esc(x.t)}</button>`).join('')}</div>`);
  /* Câu gợi ý viết trong admin dạng "Bản demo: tài khoản demo / 12345": phần cuối là giá trị cần điền, chữ trước là nhãn. Không đúng dạng thì hiện chữ thường */
  A.demoHint = (h, ids) => { const m = String(h || '').trim().match(ids.length > 1 ? /^(.*?)\s*(\S+)\s*\/\s*(\S+)$/ : /^(.*?)\s*(\S+)$/); if (!m || !m[1]) return ''; const f = {}; ids.forEach((id, i) => { f[id] = m[2 + i]; }); return A.demoFill(m[1], [{ t: m.slice(2).join(' / '), f }], ids.length > 1); }; /* có đủ tài khoản + mật khẩu: bấm là đăng nhập luôn. Tắt khi bán thật: xóa trống câu gợi ý trong admin */
  /* Nút điền phải hỏi máy chủ trước (mã tài trợ): get = tên hàm trong A.demoGet trả Promise<chuỗi>, in = ô cần điền */
  A.demoGet = A.demoGet || {};
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-demoget]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const box = b.closest('.dlg, .card, form') || document;
    A.busyBtn(A.demoGet[b.dataset.demoget]().then((v) => { const i = box.querySelector(b.dataset.demoin); if (!i || !v) return; i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); const go = i.form && i.form.querySelector('button[type=submit], button:not([type])'); if (go) go.focus({ preventScroll: true }); }), b); }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-demofill]'); if (!b) return; e.preventDefault(); e.stopPropagation(); let f = {}, last = null; try { f = JSON.parse(b.dataset.demofill); } catch (er) { return; }
    const box = b.closest('.dlg, .card, form') || document; Object.keys(f).forEach((k) => { const i = box.querySelector(k) || document.querySelector(k); if (!i) return; i.value = f[k]; i.dispatchEvent(new Event('input', { bubbles: true })); last = i; });
    const go = last && last.form && last.form.querySelector('button[type=submit], button:not([type])'); if (go && b.dataset.demogo != null) go.click(); else if (go) go.focus({ preventScroll: true }); }, true);
  if (window.ITTS_ADMIN) return;
  const T = (k, d) => { const v = (A.UI_TEXT || {})[k]; return v != null && v !== '' ? String(v) : d || ''; };
  const esc = (s) => A.esc(s);
  /* Dòng gợi ý tài khoản demo (anh 18/12/2026: đang demo nên ghi thẳng tài khoản và mật khẩu) */
  A.loginHint = (mode, code) => { const h = T('loginHint'); if (h && mode === 'signup') { const F = A.afi, f = { '#lg-n': 'Nguyễn Minh Anh', '#lg-ph': '09' + String(Math.random()).slice(2, 10).padEnd(8, '7'), '#lg-pw': '12345' };
    return A.demoFill(T('signupDemo', 'Bấm để điền:'), [{ t: T('signupDemoInfo', 'Thông tin'), f }].concat(F && F.cfg().on !== false && F.demoOn() && !code ? [{ t: T('signupDemoCode', 'Mã kích hoạt'), get: 'afi', in: '#lg-code' }] : [])); }
    const d = A.demoHint(h, ['#lg-u', '#lg-p']); if (d) return d; return h ? `<p class="lg-hint">${A.icon.info ? A.icon.info(16) : ''}<span>${esc(h)}</span></p>` : ''; };
  /* '' là đã vào (trang tự tải lại); khác '' là câu báo lỗi */
  const tkGo = async (mode, phone, pw, N, truoc) => {
    const sk = await A.tk.mark(phone, pw);
    if (mode === 'signup') { if (await A.tk.taken(phone, pw)) return T('tkTaken', 'Số này đã có tài khoản. Bạn bấm Đăng nhập nhé.'); if (truoc) truoc(); return A.auth.signup(Object.assign({}, N, { sk })); }
    const m = A.auth.login(phone, pw, { sk }); if (!m) return ''; /* có trên máy này và đúng mật khẩu */
    const e = await A.tk.login(phone, pw); if (!e) return '';
    return /^(none|net)$/.test(e) && /Mật khẩu/.test(m) ? m : e === 'none' ? T('tkNone', 'Chưa có tài khoản với số này. Bạn bấm Tạo tài khoản nhé.') : A.tkErr(e);
  };
  A.loginDlg = (why, tab) => {
    if (!A.auth || !A.auth.guest) return;
    let mode = tab === 'signup' || (tab == null && why === 'buy') ? 'signup' : 'login', err = ''; /* khách bấm thanh toán: phần lớn là người mới, mở sẵn thẻ Tạo tài khoản */
    const F = A.afi, codeOn = !!(F && F.cfg().on !== false); let code = codeOn ? F.here() : '', busy = false; /* mã kích hoạt, luồng [afi]: tạo tài khoản xong là tự mở khóa */
    const prev = document.activeElement;
    const el = document.createElement('div');
    el.className = 'dlg-back';
    const fld = (id, label, type, ac, ph) => `<div class="field${err && err.f === id ? ' er-bad' : ''}"><label for="lg-${id}">${label}</label><input id="lg-${id}" type="${type}" autocomplete="${ac}"${ph ? ` placeholder="${esc(ph)}"` : ''}${type === 'tel' ? ' inputmode="numeric"' : ''}>${id === 'code' && err && err.f === id ? `<p class="er-err" role="alert">${esc(err.m)}</p>` : ''}</div>`;
    const paint = (keep) => {
      const vals = {}; if (keep) el.querySelectorAll('input').forEach((i) => { vals[i.id] = i.value; });
      const lead = mode === 'signup' && why !== 'afi' ? T('signupLead', 'Tạo tài khoản miễn phí để lưu tiến độ, mua khóa và hỏi Mentor.') : T('loginWhy_' + (why || ''), '') || T('loginLead', 'Bạn đăng nhập để mua khóa, lưu tiến độ và hỏi Mentor.');
      el.innerHTML = `<section class="dlg lg-dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-t"><button class="dlg-x" data-lg="x" aria-label="Đóng">×</button>
        <div class="lg-head">${A.buddyArt ? `<span class="lg-be" aria-hidden="true">${A.buddyArt(mode === 'login' ? 'hi' : 'win', 60)}</span>` : ''}<div><h2 id="dlg-t">${esc(mode === 'login' ? T('loginTitle', 'Đăng nhập') : T('signupTitle', 'Tạo tài khoản'))}</h2>${mode === 'login' && why === 'afi' ? '' : `<p class="muted lg-lead">${esc(lead)}</p>`}</div></div>
        <div class="sh-seg lg-seg" role="tablist" aria-label="Đăng nhập hoặc tạo tài khoản"><button type="button" role="tab" data-lg="login" aria-selected="${mode === 'login'}">${esc(T('loginTab', 'Đăng nhập'))}</button><button type="button" role="tab" data-lg="signup" aria-selected="${mode === 'signup'}">${esc(T('signupTab', 'Tạo tài khoản'))}</button></div>
        <form class="stack lg-form" novalidate>${mode === 'login'
          ? fld('u', esc(T('loginUser', 'Tài khoản hoặc số điện thoại')), 'text', 'username') + fld('p', esc(T('loginPass', 'Mật khẩu')), 'password', 'current-password')
          : fld('n', esc(T('signupName', 'Họ và tên')), 'text', 'name') + fld('ph', esc(T('signupPhone', 'Số điện thoại')), 'tel', 'tel', '0901234567') + fld('pw', esc(T('signupPass', 'Mật khẩu (ít nhất 5 ký tự)')), 'password', 'new-password') + (codeOn && code && F.ves[F.codeOf(code)] ? `<input type="hidden" id="lg-code"><p class="muted lg-small">${esc(F.tx('signNote2', { ma: F.show(code) }))}</p>` /* từ web sang: mã đã nhận rồi, không hỏi lại */ : codeOn ? fld('code', esc(F.tx('signLabel')), 'text', 'off', F.tx('codePh')) : '')}
          ${mode === 'login' && code && F.codeOf(code).length === 8 ? `<p class="muted lg-small">${esc(F.tx('signNote', { ma: F.show(code) }))}</p>` : ''}
          ${mode === 'signup' ? `<p class="muted lg-small lg-priv">${esc(T('signupPrivacy', 'The Tutors dùng họ tên và số điện thoại để quản lý tài khoản, lưu tiến độ học và hỗ trợ bạn khi mua khóa.'))} <a href="${esc(T('privacyUrl', 'https://thetutors.edu.vn/chinh-sach-bao-mat/'))}" target="_blank" rel="noopener">${esc(T('privacyLink', 'Chính sách bảo mật'))}</a></p>` : ''}${err && err.f !== 'code' ? `<p class="er-err" role="alert">${esc(err.m)}</p>` : ''}<button class="btn b-r lg-go" type="submit">${esc(mode === 'login' ? T('loginBtn', 'Đăng nhập') : T('signupBtn', 'Tạo tài khoản'))}</button></form>
        ${mode === 'login' && A.zaloNum && A.zaloNum() ? `<button type="button" class="b-link lg-forgot" data-lg="forgot">${esc(T('forgotBtn', 'Quên mật khẩu?'))}</button>` : ''}
        ${mode === 'signup' ? `<p class="muted lg-small">${esc(T('signupNote', 'Phần bạn đã học thử trên máy này sẽ được chuyển sang tài khoản mới.'))}</p>` : ''}${A.loginHint(mode, code)}</section>`;
      if (!keep && mode === 'signup') { /* đang ở trang thanh toán: lấy sẵn họ tên, số điện thoại vừa nhập để khỏi gõ lại */
        const B = Object.assign({}, (A.store && A.store.get().buyer) || {}), q = (k) => document.querySelector('#co-' + k);
        ['name', 'phone'].forEach((k) => { if (q(k) && q(k).value.trim()) B[k] = q(k).value.trim(); });
        if (B.name) vals['lg-n'] = B.name; if (B.phone) vals['lg-ph'] = B.phone;
      }
      if (mode === 'signup' && code && !vals['lg-code']) vals['lg-code'] = code;
      if (mode === 'signup' && F && !vals['lg-ph'] && F.phs[F.codeOf(code)]) vals['lg-ph'] = F.phs[F.codeOf(code)]; /* số đã nhập lúc kích hoạt trên web */
      Object.keys(vals).forEach((id) => { const i = el.querySelector('#' + id); if (i) i.value = vals[id]; });
      const f = (err && err.f && el.querySelector('#lg-' + err.f)) || [...el.querySelectorAll('input')].find((i) => !i.value && i.id !== 'lg-code') || el.querySelector('input'); if (f) f.focus({ preventScroll: true });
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
      if (v === 'forgot') { const u = ((el.querySelector('#lg-u') || {}).value || '').trim(); end(); setTimeout(() => A.zaloGo(T('forgotTopic', 'đặt lại mật khẩu'), [u ? T('forgotLine', 'số điện thoại tài khoản của mình là {sdt}').replace('{sdt}', u) : T('forgotNo', 'mình gửi số điện thoại tài khoản ngay sau tin này')], '', { ask: T('forgotAsk', 'mình quên mật khẩu đăng nhập app'), end: T('forgotEnd', 'Trung tâm đặt lại giúp mình nhé.') }), 60); return; }
      if (v !== mode) { mode = v; err = ''; paint(); }
    });
    el.addEventListener('submit', (e) => {
      e.preventDefault(); if (busy) return;
      const val = (id) => (el.querySelector('#lg-' + id) || {}).value || '';
      const N = { name: val('n'), phone: val('ph'), pass: val('pw') }, cv = mode === 'signup' ? val('code').trim() : code, h0 = location.href;
      if (mode === 'signup' && cv && !A.auth.signupErr(N)) { /* có mã: hỏi máy chủ trước, mã sai thì báo ngay tại ô */
        if (F.isTok(cv)) { err = { m: F.tx('signErrTok'), f: 'code' }; paint(true); return; }
        const c = F.codeOf(cv), bad = (m) => { err = { m, f: 'code' }; paint(true); };
        if (c.length !== 8) { const p = A.findPromo && A.findPromo(cv); return bad(p && !p.err ? F.tx('signErrRef') : F.tx('signErrLen')); }
        busy = true; el.querySelectorAll('.lg-form input').forEach((i) => { i.readOnly = true; });
        A.busyBtn(F.send('look', { code: c, ve: F.ves[c] }).then((r) => {
          busy = false; if (!el.isConnected) return; const g = r.g || {}, v = { clb: g.club || 'người gửi mã', duoi: g.tail };
          if (!r.ok && r.error === 'code') return bad(F.tx('errCode'));
          if (g.st === 'off' || g.st === 'exp') return bad(F.tx(g.st === 'off' ? 'errOff' : 'errExp', v));
          if (g.tail && !(g.ve && !g.acc) && N.phone.replace(/\D/g, '').slice(-3) !== g.tail) return bad(F.tx('errPhone', v));
          if (A.tk) { busy = true; return tkGo('signup', N.phone.replace(/\D/g, ''), N.pass, N, () => F.setGo(c)).then((m) => { busy = false; if (!m) return; if (m === T('tkTaken', 'Số này đã có tài khoản. Bạn bấm Đăng nhập nhé.')) { mode = 'login'; err = { m: F.tx('hasAcc'), f: 'p' }; paint(); el.querySelector('#lg-u').value = N.phone.trim(); el.querySelector('#lg-p').focus(); return; } /* có tài khoản rồi: sang thẻ Đăng nhập, điền sẵn số */ err = { m, f: 'ph' }; paint(true); }); }
          F.setGo(c); A.auth.signup(N); /* mất mạng: vẫn tạo tài khoản, trang mã có nút Thử lại */
        }), el.querySelector('.lg-go')); return;
      }
      if (mode === 'login' && cv && codeOn && F.codeOf(cv).length === 8) F.setGo(cv);
      /* Số điện thoại: hỏi cả máy chủ (js/dong-bo.js), để đăng nhập được trên máy khác và không tạo trùng. demo, admin: chỉ có trên máy */
      const phone = mode === 'login' ? val('u').replace(/\D/g, '') : N.phone.replace(/\D/g, '');
      if (A.tk && /^0\d{9}$/.test(phone) && !/[a-z]/i.test(mode === 'login' ? val('u') : '') && (mode === 'login' ? val('p') : !A.auth.signupErr(N))) {
        busy = true; el.querySelectorAll('.lg-form input').forEach((i) => { i.readOnly = true; });
        A.busyBtn(tkGo(mode, phone, mode === 'login' ? val('p') : N.pass, N).then((m) => { busy = false; if (m && el.isConnected) fail(m); }), el.querySelector('.lg-go')); return;
      }
      fail(mode === 'login' ? A.auth.login(val('u'), val('p')) : A.auth.signup(N));
      function fail(m) {
      if (m && codeOn) { F.putGo(''); if (location.href !== h0) history.replaceState(null, '', h0); }
      if (!m) return; /* đúng: trang tải lại với tài khoản mới */
      const f = mode === 'login' ? (/Mật khẩu/.test(m) ? 'p' : 'u') : /họ tên/i.test(m) ? 'n' : /điện thoại|Số này/.test(m) ? 'ph' : 'pw';
      err = { m, f }; paint(true);
      }
    });
    el.addEventListener('input', (e) => { if (e.target.id === 'lg-code') code = e.target.value.trim(); });
    document.addEventListener('keydown', key, true);
    window.addEventListener('hashchange', end);
    history.pushState({ lg: 1 }, ''); window.addEventListener('popstate', pop);
    document.body.appendChild(el); paint();
  };
  /* Hộp Đổi mật khẩu (Hồ sơ): nút có data-passdlg */
  A.passDlg = (tam) => { /* tam: vừa vào bằng mật khẩu tạm trung tâm cấp */
    const f = (id, l, ac) => `<div class="field"><label for="pw-${id}">${esc(l)}</label><input id="pw-${id}" type="password" autocomplete="${ac}"><p class="er-err" role="alert" hidden></p></div>`;
    A.dialog({ title: esc(tam ? T('passTamT', 'Đặt mật khẩu mới của bạn') : T('passT', 'Đổi mật khẩu')), cls: 'dlg-hub', html: `<form class="stack lg-form" data-passform novalidate>${f('old', tam ? T('passTam', 'Mật khẩu tạm bạn vừa dùng') : T('passOld', 'Mật khẩu hiện tại'), 'current-password')}${f('new', T('passNew', 'Mật khẩu mới (ít nhất 5 ký tự)'), 'new-password')}<label class="row" style="justify-content:flex-start;gap:8px"><input type="checkbox" data-passshow><span>${esc(T('passShow', 'Hiện mật khẩu'))}</span></label><button type="submit" class="btn b-r">${esc(T('passBtn', 'Đổi mật khẩu'))}</button></form>` });
    setTimeout(() => { const i = document.getElementById('pw-old'); if (i) i.focus(); }, 0);
  };
  document.addEventListener('change', (e) => { const t = e.target; if (t.dataset && t.dataset.passshow != null) t.form.querySelectorAll('#pw-old,#pw-new').forEach((i) => { i.type = t.checked ? 'text' : 'password'; }); });
  document.addEventListener('submit', (e) => { const f = e.target; if (!f.matches || !f.matches('[data-passform]')) return; e.preventDefault(); e.stopPropagation();
    const v = (id) => f.querySelector('#pw-' + id), r = A.auth.changePass(v('old').value, v('new').value); if (!r && A.tk) A.tk.pass(v('old').value, v('new').value);
    f.querySelectorAll('.er-err').forEach((x) => { x.hidden = true; }); if (r) { const p = v(r.f).parentElement.querySelector('.er-err'); p.textContent = r.m; p.hidden = false; v(r.f).focus(); return; }
    const x = document.querySelector('.dlg-back .dlg-x'); if (x) x.click(); A.toast(T('passOk', 'Bạn đã đổi mật khẩu. Lần sau, bạn đăng nhập bằng mật khẩu mới nhé.'), 'ok'); }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-passdlg]'); if (b) { e.preventDefault(); e.stopPropagation(); A.passDlg(b.dataset.passdlg === 'tam'); } }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-login]'); if (b) { e.preventDefault(); e.stopPropagation(); A.loginDlg(b.dataset.login, b.dataset.loginTab); } }, true);
  /* Bài Luyện tập đang làm dở chỉ nằm trong sessionStorage của tab (views/practice.js, DK): nhắc trước khi đăng xuất */
  const draftLeft = () => { try { for (const k of Object.keys(sessionStorage)) { const base = k.split('~')[0]; if (!/^itts-exam-/.test(k) || A.auth.key(base) !== k) continue; /* của tài khoản khác */
    const D = JSON.parse(sessionStorage.getItem(base) || 'null'), id = base.slice(10), lm = /-l$/.test(id), t = (A.PRACTICE || []).find((x) => x.id === (lm ? id.slice(0, -2) : id));
    if (t && D && (Object.keys(D.picks || {}).length || String(D.text || '').trim())) return { title: t.title, href: A.url.exam(t.id, lm) }; } } catch (e) { /* bỏ qua */ } return null; };
  /* Vừa đăng xuất (auth.js go('')): báo một dòng ở trang chủ khách */
  window.addEventListener('load', () => { let k = null; try { k = sessionStorage.getItem('itts-bye'); sessionStorage.removeItem('itts-bye'); } catch (e) { /* bỏ qua */ } if (k && A.toast) setTimeout(() => A.toast(T('logoutDone', 'Bạn đã đăng xuất.')), 200); });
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
  A.guestCan = (kind, id) => {
    const L = (kind === 'm' ? A.MOCKS : A.PRACTICE) || [], n = Math.max(0, A.rule(kind === 'm' ? 'guestMocks' : 'guestPractice'));
    const T0 = L.find((t) => t && t.id === id); if (!T0) return true;
    if (A.examOn(exOf(T0))) return true;
    /* Thi thử: n đề đầu của kỳ thi. Luyện tập: n đề đầu của kỳ thi, mỗi đề một kỹ năng khác nhau (thấy được nhiều dạng mà chỉ mở 1-2 chỗ) */
    const same = L.filter((t) => t && exOf(t) === exOf(T0)), pick = [];
    if (kind === 'p' && T0.free === '1') return true; /* đề mở cho mọi người (soạn đề › Ai được làm), vd 1 đề Tổng hợp mỗi kỳ thi */
    for (const t of same) { if (pick.length >= n) break; if (kind === 'p' && (t.free === '1' || t.skill === 'mixed')) continue; if (kind === 'm' || !pick.some((x) => x.skill === t.skill)) pick.push(t); }
    return pick.some((t) => t.id === id);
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
  A.guestLockLine = (paid, ex) => `<p class="g-lock-l">${A.icon.lock(15)}<span>${esc(!isG() && ex && A.examExp(ex) ? T('lockLineExp', 'Mở khi gia hạn khóa') : paid ? T('guestLockPaid', 'Mở khi mua lộ trình') : T('guestLockLine', 'Dùng được khi có khóa còn hạn'))}</span></p>`;
  A.guestLockAttr = (why, ex) => (!ex ? ` data-login="${esc(why || 'more')}" data-login-tab="signup" role="button" tabindex="0"` : ` data-testbuy="${esc(ex)}" role="button" tabindex="0"`); /* không đặt aria-label: tên thẻ và dòng ổ khóa nằm sẵn trong thẻ */
  A.guestTrim = (L, can, keep) => {
    if (L.every(can)) return { show: L, more: 0 };
    const open = L.filter(can), shut = L.filter((x) => !can(x)), k = keep == null ? 2 : keep;
    const show = open.length ? L.filter((x) => can(x) || shut.indexOf(x) < k) : []; /* nhóm không có mục mở: chỉ một dòng +N */
    if (!open.length) return { show, more: shut.length };
    return { show, more: shut.length - Math.min(k, shut.length) };
  };
  A.guestMore = (n, unit, attr, ex, none) => n > 0 ? `<button type="button" class="g-more"${attr || (ex ? ` data-testbuy="${esc(ex)}"` : ' data-login="more" data-login-tab="signup"')}>${A.icon.lock(15)}<span>${esc((attr ? T('guestMorePaid', '+{n} {dv} nữa, mở khi bạn mua lộ trình') : ex && A.examExp(ex) ? T('guestMoreExp', '+{n} {dv} nữa · mở khi gia hạn khóa') : T('guestMore', '+{n} {dv} nữa, dùng được khi có khóa còn hạn')).replace(none ? /^\+| nữa/g : /$^/, '').replace('{n}', n).replace('{dv}', unit || 'đề'))}</span></button>` : ''; /* none: chưa hiện đề nào phía trên thì bỏ chữ "nữa" */
  /* Bấm thẻ đề đang khóa (đã đăng nhập): kỳ thi từng có khóa thì mở Gia hạn đúng khóa đó, chưa có thì sang Khóa học của kỳ thi đó */
  A.testBuy = (ex) => { const cid = A.examExp(ex); if (cid) return A.showShop(cid); A.loc.hash = A.url.goal ? A.url.goal(ex) : '#/khoa-hoc'; };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-testbuy]'); if (b) { e.preventDefault(); e.stopPropagation(); A.testBuy(b.dataset.testbuy); } }, true);
  /* Mở thẳng một đề đang khóa (link, Kế hoạch...): khách thấy hộp Tạo tài khoản, người đã đăng nhập thấy lý do và nút mua / gia hạn đúng kỳ thi */
  A.testWall = (title, kind, id, q) => { /* q: mở từ Luyện theo dạng câu (dạng này chỉ có trong đề đang khóa) */
    const ex = A.testExam(kind, id), exp = A.examExp(ex), back = kind === 'm' ? '#/thi-thu' : '#/luyen-tap';
    const R = (k, d) => T(k, d).replace(/\{ky\}/g, ex);
    return { title, crumb: [back, title], html: () => `<div class="card empty les-lock">${A.cam ? A.cam('think', 88) : ''}<h2>${esc(exp ? R('testLockExpT', 'Khóa {ky} của bạn đã hết hạn') : q ? R('testLockQ', 'Dạng câu này nằm trong các đề của khóa {ky}') : R('testLockT', 'Đề này mở khi bạn có khóa {ky} còn hạn'))}</h2><p class="muted">${esc(exp ? R('testLockExpX', 'Bài đã làm vẫn được giữ. Bạn gia hạn khóa để làm tiếp nhé.') : (((C) => C.p || C.m)(A.tryCount(ex)) ? R('testLockX', 'Bạn đang dùng thử vài đề {ky}. Các đề còn lại nằm trong khóa học.') : R('testNoTry', 'Khi có khóa {ky} còn hạn, bạn làm được các đề {ky}.')))}</p><div class="row" style="justify-content:center;gap:10px"><button class="btn b-r" data-testbuy="${esc(ex)}">${A.icon.cart(18)} ${esc(exp ? T('testLockExpB', 'Gia hạn khóa') : R('testLockB', 'Xem khóa {ky}'))}</button><a class="btn b-o" href="${back}">${esc(T('testLockBack', 'Về danh sách đề'))}</a></div></div>` };
  };
  /* Thẻ khóa bấm được bằng bàn phím (Enter, Space) như nút */
  document.addEventListener('keydown', (e) => { const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button' && (t.hasAttribute('data-login') || t.hasAttribute('data-checkout') || t.hasAttribute('data-shop') || t.hasAttribute('data-testbuy')) && t.tagName !== 'BUTTON') { e.preventDefault(); t.click(); } });
  A.guestLockBtn = () => A.guestLockLine(); /* tên cũ: giờ là dòng ổ khóa chung, không còn nút riêng mỗi thẻ */
  A.guestLockTag = () => ''; /* một điểm nhấn mỗi thẻ: chỉ nút Tạo tài khoản để làm (người duyệt 18/12/2026) */
  /* Dòng đầu danh sách Luyện tập, Thi thử của khách: nói rõ đang dùng thử bao nhiêu đề */
  A.testNote = (ex) => { if (!ex || A.examOn(ex)) return ''; const exp = A.examExp(ex), C = A.tryCount(ex); if (!C.p && !C.m) return `<p class="muted g-try">${A.icon.info ? A.icon.info(15) : ''}<span>${esc(T('testNoTry', 'Khi có khóa {ky} còn hạn, bạn làm được các đề {ky}.').replace(/\{ky\}/g, ex))}</span></p>`;
    return `<p class="muted g-try">${A.icon.info ? A.icon.info(15) : ''}<span>${esc((exp ? T(C.m ? 'testTryExp' : 'testTryExpP', 'Khóa {ky} của bạn đã hết hạn. Bạn vẫn làm được {luyen} đề luyện, {thithu} đề thi thử miễn phí và mở lại các đề đã làm.') : T(C.m ? 'guestTryNote' : 'guestTryNoteP', 'Bạn đang dùng thử {luyen} đề luyện và {thithu} đề thi thử {ky}. Khi có khóa {ky}, bạn làm được mọi đề.')).replace(/\{ky\}/g, ex).replace('{luyen}', C.p).replace('{thithu}', C.m))}</span></p>`; };
  A.guestTryNote = () => (A.auth && A.auth.guest ? A.testNote('VSTEP') : ''); /* tên cũ */

  /* Trang cần đăng nhập (khách mở link Tiến độ, Hồ sơ, Đăng ký thi, Lộ trình, Module...): một thẻ giải thích + nút Đăng nhập, Tạo tài khoản */
  A.loginWall = (title, why, text) => ({
    title,
    html: () => `<section class="card pad empty lg-wall">${A.cam ? A.cam('hi', 96) : ''}<h2>${A.icon.lock(20)} ${esc(T('guestWallTitle', 'Đăng nhập để dùng phần này'))}</h2><p class="muted">${esc(text || T('loginWhy_' + why, '') || T('guestWallText', 'Phần này cần tài khoản để lưu tiến độ của bạn. Bạn tạo tài khoản miễn phí, phần đã học thử vẫn được giữ lại.'))}</p>
      <div class="acts"><button class="btn b-r" data-login="${esc(why)}" data-login-tab="signup">${esc(T('signupBtn', 'Tạo tài khoản'))}</button><button class="btn b-o" data-login="${esc(why)}">${esc(T('loginBtn', 'Đăng nhập'))}</button></div></section>`
  });
})(window.App);
