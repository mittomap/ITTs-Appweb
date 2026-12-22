/* Luồng [afi]: trang Thành viên đặc biệt (kích hoạt suất tài trợ) và trang Trưởng nhóm (cấp suất). Đường dẫn #/<A.AFI.slug>[/<mã> | /truong-nhom], xem A.afiRoute ở src/js/afi.js.
   Trần số suất, hạn, trùng số đều do máy chủ kiểm (scripts/apps-script/afi.gs); trang này chỉ hiện và báo sớm. */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon } = A, F = A.afi, T = (k, v) => esc(F.tx(k, v));
  const G0 = () => !!(A.auth && A.auth.guest);
  const SM = () => !!(A.auth && A.auth.sample); /* demo, admin: tài khoản mẫu dùng chung, không cho nuốt mã của người thật */
  const redraw = () => { if (A.rerenderView) A.rerenderView(); };
  const phoneOk = (v) => { let d = String(v || '').replace(/\D/g, ''); if (/^84\d{9}$/.test(d)) d = '0' + d.slice(2); return /^0\d{9}$/.test(d) ? d : ''; };
  const spin = (t) => `<div class="card empty afi-wait" aria-busy="true"><span class="co-spin" aria-hidden="true"></span><p class="muted">${esc(t)}</p></div>`;
  const netBox = (e, act, more) => `<div class="card empty">${A.cam('think', 80)}<p class="muted">${T(e === 'old' ? 'errOld' : 'errNet')}</p><button class="btn b-o" data-afi="${act}">Thử lại</button>${more || ''}</div>`;
  const offPage = () => ({ title: F.tx('title'), bare: true, edit: () => '#/tai-tro-duong-dan', html: () => `<div class="card empty">${A.cam('think', 88)}<h2>${T('offTitle')}</h2><p class="muted">${T('offSub')}</p><a class="btn b-r" href="#/">Về trang chủ</a></div>` });
  const contact = (k) => { const C = A.contact(), z = String(C.zalo || C.hotline || '').replace(/\D/g, ''); return z ? `<p class="muted afi-help afi-ct">${T(k || 'needHelp')} <a href="https://zalo.me/${esc(z)}" target="_blank" rel="noopener">Nhắn Zalo trung tâm</a>${C.hotline ? ` hoặc gọi <a class="afi-tel" href="tel:${esc(String(C.hotline).replace(/[^\d+]/g, ''))}">${esc(C.hotline)}</a>` : ''}.</p>` : ''; };

  /* Biểu mẫu của luồng: bắt ở document vì khung trang được vẽ lại nhiều lần */
  document.addEventListener('submit', (e) => { const m = e.target.dataset && e.target.dataset.afiform, v = m && A.curView && A.curView(); if (!m) return; e.preventDefault(); if (v && v.afiSubmit) v.afiSubmit(m, e.target); });

  /* Nút của khối các bước: đưa tới đúng chỗ cần làm (ô nhập thì đặt con trỏ luôn) */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-afigo]'); if (!b) return; e.preventDefault(); const [sel, fil] = b.dataset.afigo.split('|'); if (fil) { L.f = fil; L.added = null; redraw(); }
    const el = document.querySelector(sel); if (!el) return; el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); if (/^(INPUT|BUTTON|A)$/.test(el.tagName)) el.focus({ preventScroll: true }); });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('afi-sb')) { e.preventDefault(); e.target.click(); } });
  A.demoGet = A.demoGet || {}; A.demoGet.afi = () => F.sampleCode().then((r) => { if (r.ok) return F.show(r.c); A.toast(F.tx(r.error === 'net' ? 'errNet' : r.error === 'old' ? 'errOld' : r.error === 'het' ? 'demoNone' : 'errCode'), { type: 'warn' }); return ''; });
  const demoRow = (k, L) => (F.askVh(), F.demoOn() ? A.demoFill(F.tx(k), L) : '');
  /* Khung một form: một thẻ giữa màn hình, logo về trang chủ, tên trang, một dòng, ô nhập, nút (anh 22/12/2026: "chỉ cần hiện đúng cái form thôi") */
  const one = (form, t, sub, inner) => `<form class="card one-card stack" data-afiform="${form}"><a class="one-logo" href="#/" aria-label="The Tutors, về trang chủ"><span class="brand-logo"><img class="lg-light" src="assets/logo.png" alt="The Tutors" width="160" height="82"></span></a><h1>${t}</h1><p class="muted">${sub}</p>${inner}</form>`;
  const box = (mood, t, sub, btns) => `<div class="card empty afi-box">${A.cam(mood, 88)}<h2>${t}</h2><p class="muted">${sub}</p>${btns || ''}</div>`;

  /* ---------- Thành viên ----------
     Mỗi màn một việc (anh 22/12/2026: "thực sự dễ dùng, đẹp, các bạn sinh viên dùng"): chưa có mã thì chỉ ô nhập; có mã thì tấm voucher với một nút; xong thì nút Vào học */
  const MEM = {}; /* trạng thái theo mã, giữ khi vẽ lại */
  A.views.afi = (raw) => {
    if (F.cfg().on === false) return offPage();
    if (F.isTok(raw)) { L.try = String(raw).toUpperCase(); L.wrong = 1; setTimeout(() => location.replace(A.url.afiLead()), 0); return { title: F.tx('leadTitle'), bare: true, html: () => spin('Đang mở trang trưởng nhóm…') }; }
    const code = F.codeOf(raw), S = MEM[code] = MEM[code] || { g: null, err: '', phone: '', cid: '', busy: false }; let typed = '', typedErr = '';
    /* Link thử đời đầu (TV-DEMO...) chỉ có trên máy đã bấm thử: đưa sang một mã thật của nhóm Sao Mai để link cũ vẫn mở ra được */
    if (F.isOld(code) && F.demoOn() && !S.gone) { if (!S.sw) { S.sw = true; F.sampleCode().then((r) => { S.sw = false; if (r.ok) location.replace(A.url.afi(r.c)); else { S.gone = true; redraw(); } }); } return { title: F.tx('title'), bare: true, html: () => spin('Đang mở mã của bạn…') }; }
    const U = (g) => F.units(g);
    const V = (g) => ({ clb: g.club || 'câu lạc bộ', ct: g.prog, khoa: choose(g) ? F.orNames(g) : U(g).map((u) => u.name).join(', '), thang: g.months, giam: g.pct, han: F.dmy(g.until), duoi: g.tail, ma: F.show(g.code), tk: tk() });
    const P0 = () => A.store.get().profile || {}, myPh = () => phoneOk(P0().phone), tk = () => [P0().fullName || P0().name, P0().phone].filter(Boolean).join(' · ');
    const me = (k) => `<p class="muted afi-help afi-me">${k} <button type="button" class="afi-ln" data-logout>${T('swapAcc')}</button></p>`;
    /* Mã đã dùng cho số khác với tài khoản này */
    const other = (g) => !!g.tail && !g.mine && myPh() && myPh().slice(-3) !== g.tail, choose = (g) => g.pick === 'one' && !g.got && g.cids.length > 1;
    /* Tài khoản mẫu dùng chung: chỉ nhận mã của chương trình có sẵn (máy chủ trả any), không nuốt mã của người thật */
    const barred = () => SM() && !(S.g && S.g.any);
    const load = () => { S.busy = true; S.err = ''; F.send('look', { code, dev: F.dev() }).then((r) => { S.busy = false; if (r.ok) { S.g = r.g; const R = F.mine()[code]; if (R && r.g.mine) F.apply(r.g); /* đã thanh toán ở máy khác: mở luôn ở máy này */
      /* Vừa tạo tài khoản / đăng nhập kèm mã: tự kích hoạt, khỏi bấm thêm lần nữa */
      const go = !G0() && F.takeGo(code); if (go) { if (go.cid) S.cid = go.cid; if (!barred() && /^(new|act|claim)$/.test(r.g.st) && !(R && !R.off) && myPh() && !other(r.g)) { if (choose(r.g)) hold(); else { act(); return; } } } } else { S.err = r.error; if (r.error === 'code') S.g = null; } redraw(); }); };
    /* Voucher tự chọn khóa: tạo tài khoản xong thì giữ mã cho tài khoản này, rồi mời chọn khóa. Chưa mở khóa nào nên chưa báo "đã mở" */
    const hold = () => { S.acting = true; redraw(); F.send('act', { code, phone: myPh(), cid: '', name: P0().fullName || P0().name || '', dev: F.dev() }).then((r) => { S.acting = false; if (r.g) S.g = r.g; if (r.ok && r.g.held) F.wait(r.g); /* máy chủ chưa giữ được (mất mạng) thì chỉ mời chọn, không báo đã nhận */ redraw(); }); };
    if (code && !S.busy) load(); /* mỗi lần mở trang hỏi lại: suất có thể vừa bị thu hồi hoặc vừa thanh toán */
    const oth = () => `<a class="btn b-o" href="${A.url.afi()}">${T('otherBtn')}</a>`;
    const mineOn = () => { const R = F.mine()[code]; return R && !R.off ? R : null; };
    /* Khối các bước, chỉ hiện khi đã có voucher; g: suất đang mở */
    const steps = (g) => { const inn = !G0() && !barred(), W = [{ t: F.tx('stCode'), done: true }, { t: F.tx('stAcc'), done: inn, go: inn ? '' : G0() ? 'data-login="afi" data-login-tab="signup"' : 'data-logout' }];
      if (g.pick === 'one' && (g.cids.length > 1 || g.got)) W.push({ t: F.tx('stPick'), done: !choose(g), go: inn ? 'data-afigo=".afi-list input"' : '' });
      if (g.pct < 100) W.push({ t: F.tx('stPay'), done: false, go: inn ? 'data-afigo=".afi-pg .b-r"' : '' }); W.push({ t: F.tx('stGo'), done: false, go: inn && g.pct >= 100 ? 'data-afigo=".afi-pg .b-r"' : '' }); return F.steps(F.tx('stMem'), W); };
    const used = () => { const M = F.mine(), K = Object.keys(M).filter((c) => !M[c].off && !M[c].paid && M[c].pct < 100).sort((a, b) => M[b].at - M[a].at).slice(0, 2); return G0() || !K.length ? '' : `<p class="muted afi-help">${T('mineTitle')} ${K.map((c) => `<a href="${A.url.afi(c)}">${F.show(c)}</a>`).join(', ')}</p>`; }; /* mã giảm một phần đã nhận mà chưa trả: một dòng để quay lại */
    const openForm = (err) => one('code', T('title'), T('sub'), `<div class="field${err ? ' er-bad' : ''}"><label for="afi-code">${T('codeLabel')}</label><input id="afi-code" data-afii="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="22" placeholder="${T('codePh')}" value="${esc(typed || (err ? F.show(code) : ''))}"${err ? ' aria-describedby="afi-err"' : ''}>${err ? `<p class="er-err" id="afi-err" role="alert">${esc(err)}</p>` : ''}</div>
      <button type="submit" class="btn b-r">${T('codeBtn')}</button>${demoRow('demoMem', [{ t: F.tx('demoMemBtn'), get: 'afi', in: '#afi-code' }])}${used()}${G0() ? '' : `<p class="muted afi-help afi-me">${T('accNote', { tk: tk() })} · <a href="#/">${T('backApp')}</a></p>`}${contact()}`);
    /* Mọi phần của suất đều đang còn hạn trong tài khoản: tài trợ cộng thêm tháng, không tính lại từ đầu */
    const ext = (g) => { const C = [].concat(...U(g).map((u) => u.cids)); return !G0() && !choose(g) && C.length > 0 && C.every((cid) => A.account().items.some((i) => i.cid === cid && i.left > 0)); };
    const endOf = (u) => { const x = A.account().items.find((i) => i.cid === u.cid); return !x ? '' : x.wait ? 'Hạn ' + A.endTx(x) : 'Học đến ' + F.dmy(x.end); };
    /* Tấm voucher trên trang: cùng ý với ảnh voucher (ai tặng, được gì, mã, hạn), dưới là một nút */
    const ticket = (g, foot, o) => { const v = V(g);
      return `<section class="afi-vc"><div class="afi-vt"><div><p class="afi-vf">${T('giftBy', v)}</p><h2>${esc(v.khoa)}</h2><p class="afi-vp">${T(g.pct >= 100 ? 'vcFree' : 'vcOff', v)}</p></div>${A.cam((o || {}).mood || 'happy', 84)}</div>
        <div class="afi-vb stack"><div class="afi-vm"><span class="afi-code">${F.show(g.code)}</span>${!g.start && g.until && !(o || {}).done ? `<span>${T('vcHan', v)}</span>` : ''}</div>${g.note ? `<p class="muted">${esc(g.note)}</p>` : ''}${foot}</div></section>`; };
    const doneCard = (g) => { const R = mineOn(), L1 = U(g), x = R && R.cids.length && R.cids.every((c) => R.how[c] === 'ext');
      return ticket(g, `<div class="afi-ok"><span class="afi-tick">${icon.check(18)}</span><div><h3 class="afi-t">${x ? T('doneExt', V(g)) : T('doneTitle', Object.assign(V(g), { khoa: V(g).khoa.replace(/^Lộ/, 'lộ').replace(/, Lộ/g, ', lộ') }))}</h3>${L1.map((u) => `<p class="muted">${L1.length > 1 ? esc(u.name) + ' · ' : ''}${esc(endOf(u))}</p>`).join('')}</div></div>
        ${((q) => (q ? `</div></section>${q}<section><div class="stack">` : ''))(L1.map((u) => (u.ex ? A.startAsk(u.ex) : '')).join(''))}${L1.map((u, i) => `<a class="btn ${i ? 'b-o' : 'b-r'}" data-gomine href="${u.ex ? A.url.courses() : A.url.course(u.cid)}">${L1.length > 1 ? 'Vào ' + esc(u.name.replace(/^Lộ/, 'lộ')) : 'Vào học'}</a>`).join('')}`, { mood: 'win', done: true }); };
    const payOf = (g) => U(g).map((u) => { const c = A.findCourse(u.cid), full = F.fullPrice(g.months, c.exam); return { u, full, price: F.cutPrice(full, g.pct) }; });
    const prLine = (W) => { const s = W.reduce((t, x) => t + x.price, 0), f = W.reduce((t, x) => t + x.full, 0); return `<div class="afi-pay"><span>${T('payLeft')}</span><span><s>${A.money(f)}</s> <b>${A.money(s)}</b></span></div>`; };
    const payCard = (g) => { const v = V(g), W = payOf(g).filter((x) => A.afiPlans(A.findCourse(x.u.cid)).some((p) => p.afi === code));
      return ticket(g, `<h3 class="afi-t">${T('claimTitle', v)}</h3>${W.length ? prLine(W) + `<button class="btn b-r" data-afi="pay">${T('payBtn')}</button>` : ''}`); };
    const offer = (g) => {
      const v = V(g), one = choose(g), OP = one ? F.units({ cids: g.cids, pct: g.pct }) : [];
      const held = g.held, on = (u) => u.cids.every((cid) => A.account().items.some((i) => i.cid === cid && i.left > 0)), prO = (u) => { const w = payOf({ cids: [u.id], pct: g.pct, months: g.months })[0]; return w ? T('payLeft') + ' ' + A.money(w.price) : ''; }, pick = one && !G0() ? `${held ? `<div class="afi-ok" role="status"><span class="afi-tick">${icon.check(18)}</span><div><h3 class="afi-t">${T('gotTitle')}</h3><p class="muted">${T('gotSub')}</p></div></div>` : `<h3 class="afi-t">${T('pickAsk')}</h3>`}<div class="stack afi-list" role="radiogroup" aria-label="${T('pickAsk')}">${OP.map((u) => `<label class="sh-opt${S.cid === u.id ? ' on' : ''}"><input type="radio" name="afi-cid" value="${esc(u.id)}"${S.cid === u.id ? ' checked' : ''}><span class="sh-tx"><b>${esc(u.name)}</b><small>${esc(on(u) ? F.tx('optExt', v) : u.sub)}${g.pct < 100 ? ' · ' + prO(u) : ''}</small></span></label>`).join('')}</div>${S.cidErr ? `<p class="er-err" role="alert">${esc(S.cidErr)}</p>` : `<p class="muted afi-help">${T('pickNote')}</p>`}` : '';
      const price = g.pct < 100 && !one ? prLine(payOf(g)) : '';
      if (G0()) return ticket(g, `${price}<button class="btn b-r" data-login="afi" data-login-tab="signup">${T('guestBtn')}</button><button type="button" class="btn b-link" data-login="afi" data-login-tab="login">${T('guestHave')}</button><p class="muted afi-help">${T('inclNote')} ${T('seeNote', v)}</p>`);
      if (barred()) return ticket(g, `<p class="muted">${T('sampleNote')}</p><button type="button" class="btn b-r" data-logout>${T('sampleBtn')}</button>`);
      return ticket(g, `${pick}${ext(g) ? `<p class="muted">${T('extNote', v)}</p>` : ''}${price}<form class="stack" data-afiform="act">${myPh() ? '' : `<div class="field${S.fe ? ' er-bad' : ''}"><label for="afi-ph">${T('phoneLabel')}</label><input id="afi-ph" type="tel" inputmode="tel" autocomplete="tel" data-afii="phone" value="${esc(S.phone)}" aria-describedby="afi-phh"><p class="muted afi-help" id="afi-phh">${T('phoneHint', v)}</p></div>`}${S.fe ? `<p class="er-err" role="alert">${esc(S.fe)}</p>` : ''}
          ${S.pwAsk ? `<div class="field${S.pwErr ? ' er-bad' : ''}"><label for="afi-pw">${T('passLabel')}</label><input id="afi-pw" type="password" autocomplete="current-password" data-afii="pw" value="${esc(S.pw || '')}" aria-describedby="afi-pwh"><p class="muted afi-help" id="afi-pwh">${T('passHint')}</p></div>${S.pwErr ? `<p class="er-err" role="alert">${T('passErr')}</p>` : ''}` : ''}${S.devErr ? `<p class="er-err" role="alert">${T(S.devErr)}</p>` : ''}<button type="submit" class="btn b-r">${one && g.pct >= 100 ? T('pickBtn') : g.pct >= 100 ? T('actBtn', v) : T('claimBtn', v)}</button></form>${me(T('accNote', v))}<p class="muted afi-help">${T('inclNote')} ${T('seeNote', v)}</p>`);
    };
    const act = () => {
      const g = S.g, ph = myPh() || phoneOk(S.phone); S.fe = S.cidErr = ''; S.devErr = ''; S.pwErr = false; if (S.pwAsk && !S.pw) { S.pwErr = true; redraw(); return; }
      if (choose(g) && !S.cid) { S.cidErr = F.tx('pickErr'); redraw(); return; }
      if (!ph) { S.fe = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0.'; redraw(); return; }
      S.acting = true; const pr = F.activate(code, ph, S.cid, S.pw).then((r) => {
        S.acting = false; if (r.g) S.g = r.g;
        if (r.ok) { const pf = A.store.get().profile; if (pf && !pf.phone) pf.phone = ph; if (g.pct >= 100 && F.mine()[code]) F.dropOrder(F.mine()[code].cids); scrollTo(0, 0); }
        else if (r.error === 'phone') S.fe = F.tx('errPhone', V(S.g)); else if (r.error === 'devs') S.devErr = 'errDevs'; else if (r.error === 'dup') S.fe = F.tx('errDup', V(S.g)); else if (r.error === 'passlock') S.devErr = 'errPassLock'; else if (r.error === 'pass') { S.pwErr = !!S.pwAsk; S.pwAsk = true; S.pw = ''; } else if (r.error === 'cid') { S.cid = F.picked[code] = ''; S[choose(S.g) ? 'cidErr' : 'fe'] = F.tx('pickGone'); } else if (!/^(off|exp|cid)$/.test(r.error)) A.toast(F.tx(r.error === 'old' ? 'errOld' : 'errNet'), { type: 'err' });
        redraw();
      }); const bt = document.querySelector('[data-afiform="act"] button'); if (bt) A.busyBtn(pr, bt);
    };
    /* Trả về [phần thân, có hiện khối các bước không, có hiện dòng liên hệ không] */
    const body = () => {
      if (!code) return [openForm(typedErr), ''];
      const g = S.g, R = mineOn();
      if (!g) return S.err === 'code' ? [openForm(F.tx('errCode')), ''] : [S.err ? netBox(S.err, 'reload') : spin('Đang mở mã của bạn…'), '', !!S.err];
      if (/^(off|exp)$/.test(g.st)) F.unwait(code);
      if (S.acting && !document.querySelector('[data-afiform="act"]')) return [spin(choose(g) ? 'Đang nhận voucher…' : 'Đang mở khóa học của bạn…'), ''];
      if (R && !G0() && R.paid && g.st === 'exp') return [doneCard(g), '']; /* đã trả tiền, máy chủ chưa nhận được báo */
      if (g.st === 'off' || g.st === 'exp') return [box('sad', g.st === 'off' ? 'Mã đã thu hồi' : 'Mã đã hết hạn', T(g.st === 'off' ? 'errOff' : 'errExp', V(g)), oth()), '', true];
      if (R && !G0()) return R.paid || g.pct >= 100 ? [doneCard(g), ''] : [payCard(g), steps(g)];
      if (g.held && G0()) return [box('hi', T('heldTitle'), T('heldNote', V(g)), `<div class="row afi-btns"><button class="btn b-r" data-login="afi" data-login-tab="login">${T('heldBtn')}</button><button class="btn b-o" data-login="afi" data-login-tab="signup">${T('guestBtn')}</button></div>`), '', true];
      if (g.tail && !g.mine && (G0() || other(g))) return [box('think', T('usedTitle'), T(G0() ? 'usedNote' : 'usedNoteIn', V(g)), `<div class="row afi-btns">${G0() ? `<button class="btn b-r" data-login="afi" data-login-tab="signup">${T('usedBtn')}</button>` : `<button type="button" class="btn b-r" data-logout>${T('swapAcc')}</button>`}${oth()}</div>`), '', true];
      return [offer(g), steps(g)];
    };
    return {
      title: F.tx('title'), bare: true, edit: () => '#/tai-tro-duong-dan',
      html: () => { const [h, st, help] = body(); return `<div class="afi-pg stack">${st || ''}${h}${help ? contact() : ''}</div>`; },
      afiSubmit(m) {
        if (m === 'act') return act();
        const raw = (document.getElementById('afi-code') || {}).value, c = F.codeOf(raw);
        if (F.isTok(raw)) { L.try = raw.trim().toUpperCase(); L.wrong = 1; location.hash = A.url.afiLead(); return; }
        if (c.length !== 8) { typed = raw; typedErr = F.tx('signErrLen'); redraw(); return; }
        if (c === code) { load(); redraw(); return; } location.hash = A.url.afi(c); },
      onInput(e) { const k = e.target.dataset.afii; if (k === 'code') { typed = e.target.value; } if (k === 'phone') S.phone = e.target.value; if (k === 'pw') S.pw = e.target.value; },
      onChange(e) { if (e.target.name === 'afi-cid') { S.cid = F.picked[code] = e.target.value; S.cidErr = ''; return true; } },
      onClick(b) { const k = b.dataset.afi; if (k === 'reload') { S.g = null; load(); return true; }
        if (k === 'pay') { const g = S.g; A.checkout({ items: U(g).map((u) => u.cid).filter((id) => A.afiPlans(A.findCourse(id)).some((p) => p.afi === code)).map((cid) => ({ cid, plan: 'afi:' + code })) }); } }
    };
  };

  /* ---------- Trưởng nhóm ---------- */
  const TK = 'itts-afi-tok';
  const L = { d: null, err: '', busy: false, prog: '', num: '1', note: '', vu: '', va: false, ve: '', fe: '', added: null, f: 'all', q: '' };
  const tok = () => { const t = localStorage.getItem(TK) || ''; return /^TN-DEMO/.test(t) ? F.DEMO_TOK : t; }; /* mã trưởng nhóm thử đời đầu còn lưu trên máy */
  const ST = { 'new': ['amb', 'Chưa kích hoạt'], claim: ['blu', 'Chờ thanh toán'], act: ['grn', 'Đã kích hoạt'], off: ['gray', 'Đã thu hồi'], exp: ['gray', 'Hết hạn mã'] };
  const FIL = [['all', 'Tất cả'], ['fresh', 'Chưa gửi'], ['wait', 'Chưa kích hoạt'], ['act', 'Đã kích hoạt'], ['end', 'Thu hồi, hết hạn']];
  const inF = (g, f) => f === 'all' || (f === 'fresh' ? g.st === 'new' && !g.sent && !g.held : f === 'wait' ? g.st === 'new' || g.st === 'claim' : f === 'act' ? g.st === 'act' : g.st === 'off' || g.st === 'exp');
  const lead = (act, p) => { const t0 = tok(); L.busy = true; return F.send(act, Object.assign({ tok: t0 }, p || {})).then((r) => { if (t0 !== tok()) return { ok: false, error: 'stale' }; /* mã đã đổi trong lúc chờ: bỏ câu trả lời cũ */ L.busy = false;
    if (r.ok) { L.d = r; L.err = ''; } else if (/^(tok|locked|ended)$/.test(r.error)) { L.d = null; L.err = r.error; } else if (/^(net|old)$/.test(r.error) && !L.d) L.err = r.error; return r; }); };
  A.views.afiLead = () => {
    if (F.cfg().on === false) return offPage();
    if (tok() && !L.busy) lead('me').then(redraw);
    const errT = { tok: 'errTok', locked: 'errLocked', ended: 'errEnded' };
    /* Các bước của trưởng nhóm, tiến độ lấy từ mã đã lấy, đã gửi, đã kích hoạt */
    const steps = () => { const G = L.d ? L.d.grants : [], ok = !!L.d; return F.steps(F.tx('stLead'), [{ t: F.tx('stTok'), done: ok }, { t: F.tx('stGet'), done: G.length > 0, go: ok ? 'data-afigo="#afi-num"' : '' }, { t: F.tx('stSend'), done: G.some((g) => g.sent || /^(act|claim)$/.test(g.st)), go: ok && G.length ? `data-afigo="${L.added ? '.afi-res' : '#afi-list|fresh'}"` : '' }, { t: F.tx('stSee'), done: G.some((g) => g.st === 'act'), go: ok && G.length ? 'data-afigo="#afi-list|all"' : '' }]); };
    const login = () => one('tok', T('leadTitle'), T('leadSub'), `${A.xemVideo ? A.xemVideo('tai-tro', 'vdTaiTro') : ''}<div class="field${errT[L.err] ? ' er-bad' : ''}"><label for="afi-tok">${T('leadTok')}</label><input id="afi-tok" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="TN-XXXX-XXXX-XXXX" value="${esc(L.try || '')}">${L.wrong ? `<p class="muted afi-help" role="status">${T('wrongLead')}</p>` : ''}${errT[L.err] ? `<p class="er-err" role="alert">${T(errT[L.err])}</p>` : ''}</div><button type="submit" class="btn b-r">${T('leadBtn')}</button>${demoRow('demoLeadRow', [{ t: F.DEMO_TOK, f: { '#afi-tok': F.DEMO_TOK } }])}${contact('leadAsk')}`);
    const cur = () => { const P = L.d.progs; return P.find((p) => p.id === L.prog) || P.find((p) => !p.shut && p.left > 0) || P[0]; };
    const progCard = (p, on, many) => `<${many ? 'button type="button" role="radio" aria-checked="' + on + '" data-afiprog="' + esc(p.id) + '"' : 'div'} class="card pad afi-prog${on && many ? ' on' : ''}"><span class="afi-ph"><b>${esc(p.name)}</b>${p.shut ? '<span class="tag er-t-gray">Tạm dừng</span>' : ''}</span>
      <span class="muted">${p.pct >= 100 ? 'Đã gồm học phí' : 'Giảm ' + p.pct + '%'} · ${esc(p.pick === 'one' && p.cids.length > 1 ? 'chọn 1 trong: ' + F.names(p.cids, p.pct) : F.names(p.cids, p.pct))} · ${p.months} tháng${p.to ? ' · đến ' + esc(p.to.split('-').reverse().join('/')) : ''}</span>
      <span class="afi-left"><b>${p.left}</b> suất còn lại<small>đã lấy ${p.used}/${p.cap}</small></span><span class="bar" aria-hidden="true"><i style="width:${Math.min(100, Math.round(p.used / Math.max(1, p.cap) * 100))}%"></i></span></${many ? 'button' : 'div'}>`;
    const giveBox = (p) => {
      if (p.shut) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>${esc(p.shut)} Những mã bạn đã lấy vẫn dùng được như bình thường.</p></div>`;
      if (!p.left) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>Bạn đã dùng hết suất của chương trình này. Bạn có thể thu hồi mã chưa dùng để lấy mã khác, hoặc nhắn trung tâm để xin thêm suất.</p></div>${contact()}`;
      const max = Math.min(p.left, L.d.batch || 50);
      return `<form class="card pad stack" data-afiform="give" novalidate><h2 class="afi-t">${T('giveTitle')}</h2>${A.xemVideo && !(L.d.grants || []).length ? A.xemVideo('tai-tro', 'vdTaiTro') : ''}<div class="afi-two"><div class="field${L.fe ? ' er-bad' : ''}"><label for="afi-num">${T('giveNum')}</label><input id="afi-num" type="number" inputmode="numeric" min="1" max="${max}" data-afii="num" value="${esc(L.num)}"><small class="muted">Còn ${p.left} suất${p.left > max ? ', mỗi lần tối đa ' + max : ''}</small></div><div class="field"><label for="afi-note">${T('giveMemo')}</label><input id="afi-note" data-afii="note" maxlength="60" autocomplete="off" placeholder="Ví dụ: đợt tháng 12" value="${esc(L.note)}"><small class="muted">${T('giveMemoNote')}</small></div></div>
        ${L.fe ? `<p class="er-err" role="alert">${esc(L.fe)}</p>` : ''}<button type="submit" class="btn b-r afi-go">${T('giveBtn')}</button><p class="muted afi-help">${T('giveNote')}</p></form>`;
    };
    const result = () => {
      if (!L.added) return ''; const G = L.d.grants.filter((g) => L.added.includes(g.id));
      if (!G.length) return '';
      return `<section class="card pad stack afi-res" role="status"><div class="row afi-gh"><h2 class="afi-t">${G.length > 1 ? `${G.length} mã mới` : 'Mã mới'}</h2><button type="button" class="ib" data-afi="closeres" aria-label="Đóng">${icon.x(18)}</button></div>
        ${G.length > 1 ? `<button type="button" class="btn b-r" data-afi="vcall">${A.voucher.canMany() ? 'Gửi' : 'Tải'} ${G.length} voucher</button>` : ''}
        <ul class="afi-new">${G.map((g) => `<li><b class="afi-code">${F.show(g.c)}</b><span class="row afi-vr"><button type="button" class="btn btn-sm ${G.length > 1 ? 'b-o' : 'b-r'}" data-afivc="${esc(g.id)}">Voucher</button><button type="button" class="btn btn-sm b-o" data-aficopy="${esc(g.id)}">${icon.copy(15)} Lời nhắn</button></span></li>`).join('')}</ul>
        <p class="muted afi-help">${T('resNote')}</p>${G.length > 1 ? `<button type="button" class="btn btn-sm b-link" data-afi="copyall">Chép ${G.length} mã kèm link</button>` : ''}</section>`;
    };
    const rows = (g) => { const [tone, name] = g.held && g.st === 'new' ? ['blu', 'Chưa chọn khóa'] : ST[g.st] || ST.new, pr = L.d.progs.find((p) => p.id === g.p);
      return `<li class="afi-r"><div class="afi-rn"><b class="afi-code">${F.show(g.c)}</b><small>${esc([g.n, g.ph, g.nt].filter(Boolean).join(' · ') || (g.sent ? 'Đã chép để gửi' : 'Chưa gửi'))}</small></div><div class="afi-rs"><span class="tag er-t-${tone}">${name}</span><small>${esc(g.st === 'act' ? 'từ ' + F.dmy(g.paidAt || g.actAt) : g.st === 'off' ? F.dmy(g.offAt) : g.until ? (g.st === 'exp' ? 'hết hạn ' : 'dùng trước ') + F.dmy(g.until) : 'cấp ' + F.dmy(g.at))}${L.d.progs.length > 1 && pr ? ' · ' + esc(pr.name) : ''}</small></div>
        <div class="afi-ra">${g.st === 'new' && !g.held ? `<button type="button" class="btn btn-sm b-o" data-afivc="${esc(g.id)}">Voucher</button>` : ''}${g.st === 'new' || g.st === 'claim' ? `<button type="button" class="btn btn-sm b-o" data-aficopy="${esc(g.id)}">${icon.copy(15)} Lời nhắn</button>` : ''}${(g.st === 'new' && !g.held) || (g.st === 'exp' && g.actAt) ? `<button type="button" class="btn btn-sm b-link" data-afidrop="${esc(g.id)}" aria-label="Thu hồi mã ${F.show(g.c)}">Thu hồi</button>` : ''}</div></li>`; };
    const fresh = () => L.d.grants.filter((g) => inF(g, 'fresh')).slice(0, 50);
    const list = () => {
      const all = L.d.grants; const nq = L.q.trim().toLowerCase(), M = all.filter((g) => inF(g, L.f) && (!nq || (g.n + ' ' + g.ph + ' ' + g.nt + ' ' + F.show(g.c)).toLowerCase().includes(nq))), P = A.pager('afi-mem', M, { key: L.f + '|' + nq });
      return `<section class="stack" id="afi-list"><div class="sec-h"><h2>Mã đã lấy</h2></div>${all.length ? `<div class="afi-tools"><div class="filters" data-nosnap role="group" aria-label="Lọc theo trạng thái">${FIL.map(([k, t]) => `<button type="button" aria-pressed="${L.f === k}" data-afif="${k}">${t} <small>${all.filter((g) => inF(g, k)).length}</small></button>`).join('')}</div><div class="field afi-q"><label class="vh" for="afi-q">Tìm mã</label><input id="afi-q" type="search" data-afii="q" placeholder="Tìm mã, tên, ghi chú" value="${esc(L.q)}"></div></div>
        <div id="afi-ls">${L.f === 'fresh' && fresh().length > 1 ? `<div class="row afi-fr"><button type="button" class="btn btn-sm b-o" data-afi="vcall" data-fresh="1">${A.voucher.canMany() ? 'Gửi' : 'Tải'} ${fresh().length} voucher chưa gửi</button><button type="button" class="btn btn-sm b-o" data-afi="copyall" data-fresh="1">${icon.copy(15)} Chép ${fresh().length} mã chưa gửi, kèm link</button></div>` : ''}<ul class="card afi-rows" data-pgl="afi-mem">${P.rows.map(rows).join('') || '<li class="afi-none muted">Không có mã nào khớp.</li>'}</ul>${P.html}</div>` : `<div class="card empty">${A.cam('hi', 72)}<p class="muted">Bạn chưa lấy mã nào. Bạn nhập số mã ở trên rồi bấm Lấy mã nhé.</p></div>`}</section>`;
    };
    /* Hoa hồng: máy chủ chỉ gửi com khi quản trị bật */
    const comBox = () => { const c = L.d.com; return c ? `<section class="card pad stack"><h2 class="afi-t">${T('comTitle')}</h2><div class="er-kv"><div><span>Tổng hoa hồng</span><b>${A.money(c.got)}</b></div><div><span>Đã chuyển cho bạn</span><b>${A.money(c.paid)}</b></div><div><span>Chờ trung tâm chuyển</span><b>${A.money(Math.max(0, c.left))}</b></div></div><p class="muted afi-help">${T('comNote', { hh: c.pct })}</p></section>` : ''; };
    /* Video review: chỉ hiện khi trung tâm đặt số video, hoặc nhóm đã gửi link. Không chặn việc lấy mã */
    const VST = { 'new': ['amb', 'Chờ xem'], ok: ['grn', 'Đã duyệt'], no: ['gray', 'Cần quay lại'] };
    const vidBox = () => { const M = L.d.me, V = M.vids || [], ok = V.filter((x) => x.st === 'ok').length; if (!M.vn && !V.length) return '';
      return `<section class="card pad stack"><div class="row afi-gh"><h2 class="afi-t">${T('vidTitle')}</h2>${M.vn ? `<span class="muted">Đã duyệt ${ok}/${M.vn}${M.vdue && ok < M.vn ? ' · gửi trước ' + esc(M.vdue.split('-').reverse().join('/')) : ''}</span>` : ''}</div><p class="muted afi-help">${T('vidSub')}</p>
        ${V.length ? `<ul class="afi-new">${V.map((x) => `<li><span><a href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${esc(x.u.replace(/^https:\/\/(www\.)?/i, '').slice(0, 60))}</a><small>${x.why ? 'Trung tâm nhắn: ' + esc(x.why) : 'gửi ' + esc(F.dmy(x.at))}</small></span><span class="row afi-vr"><span class="tag er-t-${VST[x.st][0]}">${VST[x.st][1]}</span>${x.st === 'ok' ? '' : `<button type="button" class="btn btn-sm b-link" data-afividx="${esc(x.id)}">Xóa</button>`}</span></li>`).join('')}</ul>` : ''}
        <form class="stack" data-afiform="vid" novalidate><div class="field${L.ve ? ' er-bad' : ''}"><label for="afi-vu">${T('vidLabel')}</label><input id="afi-vu" type="url" inputmode="url" data-afii="vu" autocomplete="off" placeholder="https://" value="${esc(L.vu)}"></div><label class="afi-ag"><input type="checkbox" id="afi-va"${L.va ? ' checked' : ''}><span>${T('vidAgree')}</span></label>${L.ve ? `<p class="er-err" role="alert">${esc(L.ve)}</p>` : ''}<button type="submit" class="btn b-o afi-go">${T('vidBtn')}</button></form></section>`; };
    const sendVid = (form) => { L.va = form.querySelector('#afi-va').checked; const u = L.vu.trim(); L.ve = !/^https:\/\/\S{4,}$/i.test(u) ? 'Link cần bắt đầu bằng https:// nhé.' : !L.va ? 'Bạn đánh dấu vào ô đồng ý trước khi gửi nhé.' : ''; if (L.ve) { redraw(); return; }
      A.busyBtn(lead('vid', { url: u, agree: '1' }).then((r) => { if (r.ok) { L.vu = ''; L.va = false; A.toast('Đã gửi link, trung tâm sẽ xem', 'ok'); } else if (L.d) L.ve = /\s/.test(r.error) ? r.error : F.tx(r.error === 'old' ? 'errOld' : 'errNet'); redraw(); }), form.querySelector('button[type=submit]')); };
    const home = () => { const d = L.d, p = d.progs.length ? cur() : null;
      return `${A.pageHead({ title: esc(d.me.club), sub: `Trưởng nhóm ${esc(d.me.name)}${d.me.until ? ' · lấy mã đến ' + esc(d.me.until.split('-').reverse().join('/')) : ''}`, aside: '<button type="button" class="btn btn-sm b-o" data-afi="out">Thoát</button>' })}${steps()}
        ${p ? `<div class="afi-progs"${d.progs.length > 1 ? ' role="radiogroup" aria-label="Chọn chương trình"' : ''}>${d.progs.map((x) => progCard(x, x.id === p.id, d.progs.length > 1)).join('')}</div>${result()}${giveBox(p)}` : `<div class="card empty">${A.cam('think', 72)}<p class="muted">Bạn chưa có suất ở chương trình nào. Bạn liên hệ trung tâm để nhận suất nhé.</p></div>`}${comBox()}${vidBox()}${list()}`; };
    const give = () => {
      const p = cur(), n = Math.floor(+L.num), max = L.d.batch || 50; L.fe = n >= 1 ? (n > max ? `Mỗi lần lấy tối đa ${max} mã.` : '') : 'Bạn nhập số mã cần lấy, từ 1 trở lên.';
      if (L.fe) { redraw(); return; }
      A.busyBtn(lead('give', { prog: p.id, n, note: L.note.trim(), rid: L.rid = L.rid || Math.random().toString(36).slice(2, 12) + Date.now().toString(36) }).then((r) => {
        if (!/^(net|old)$/.test(r.error || '')) L.rid = ''; /* mất mạng: giữ mã yêu cầu, bấm lại không bị trừ suất hai lần */
        if (!r.ok) { if (L.d) L.fe = /\s/.test(r.error) ? r.error : F.tx(r.error === 'old' ? 'errOld' : 'errNet'); redraw(); return; }
        L.added = r.added; L.num = '1'; L.note = ''; L.f = 'all'; L.q = ''; redraw();
        const el = document.querySelector('.afi-res'); if (el) el.scrollIntoView({ block: 'center' });
      }), document.querySelector('.afi-go'));
    };
    /* Đã chép là coi như đã gửi: đánh dấu ngay trên màn hình, máy chủ ghi sau (hỏng thì lần tải lại hiện Chưa gửi) */
    const sent = (G) => { const N = G.filter((g) => !g.sent && g.st === 'new'); if (!N.length) return; N.forEach((g) => { g.sent = 1; }); F.send('sent', { tok: tok(), ids: N.map((g) => g.id).join(',') }); redraw(); };
    const msg = (g) => F.message(g, L.d.me.club);
    return {
      title: F.tx('leadTitle'), bare: true, edit: () => '#/tai-tro-duong-dan', soft: true,
      html: () => `<div class="afi-pg stack${L.d ? ' wide' : ''}">${!tok() || errT[L.err] ? login() : L.d ? home() : L.err ? netBox(L.err, 'reload', `<button type="button" class="btn b-link" data-afi="out">${T('otherBtn')}</button>`) + contact('leadAsk') : spin('Đang mở trang của bạn…')}</div>`,
      afiSubmit(m, form) { if (m === 'give') return give(); if (m === 'vid') return sendVid(form);
        const v = String((document.getElementById('afi-tok') || {}).value || '').trim().toUpperCase(); L.wrong = 0; if (F.isCode(v)) { A.toast(F.tx('wrongMem')); location.hash = A.url.afi(F.codeOf(v)); return; } L.try = v; localStorage.setItem(TK, v); L.err = ''; L.d = null;
        A.busyBtn(lead('me').then((r) => { if (r.error === 'stale') return; if (/^(tok|locked|ended)$/.test(L.err)) localStorage.removeItem(TK); else L.try = ''; redraw(); }), form.querySelector('button')); },
      onInput(e) { const k = e.target.dataset.afii; if (!k) return; L[k] = e.target.value;
        if (k === 'q') { const el = document.getElementById('afi-ls'), t = document.createElement('div'); t.innerHTML = list(); const n = t.querySelector('#afi-ls'); if (el && n) el.innerHTML = n.innerHTML; } },
      onClick(b) {
        const k = b.dataset.afi, find = (id) => L.d.grants.find((g) => g.id === id);
        if (k === 'reload') { L.err = ''; lead('me').then(redraw); return true; }
        if (k === 'out') { localStorage.removeItem(TK); Object.assign(L, { d: null, err: '', added: null, num: '1', note: '', fe: '', q: '', f: 'all', prog: '' }); return true; }
        if (k === 'closeres') { L.added = null; return true; }
        if (k === 'vcall') { const G = b.dataset.fresh ? fresh() : L.d.grants.filter((g) => L.added.includes(g.id)); if (A.voucher.canMany()) { A.voucher.openMany(G, L.d.me.club, sent); return; } A.busyBtn(A.voucher.saveAll(G, L.d.me.club).then(() => { A.toast('Đã tải ' + G.length + ' voucher trong một file .zip', 'ok'); sent(G); }, () => A.toast('Chưa tạo được voucher. Thử lại nhé.', { type: 'err' })), b); return; }
        if (k === 'copyall') { const G = b.dataset.fresh ? fresh() : L.d.grants.filter((g) => L.added.includes(g.id)); F.copy(G.map((g) => F.show(g.c) + '  ' + F.link(g.c)).join('\n'), 'Đã chép ' + G.length + ' mã'); sent(G); return; }
        if (b.dataset.afivc) { A.busyBtn(A.voucher.open(find(b.dataset.afivc), L.d.me.club, { sent: (g) => sent([find(g.id) || g]) }), b); return; }
        if (b.dataset.aficopy) { const g = find(b.dataset.aficopy); F.copy(msg(g), 'Đã chép lời nhắn kèm mã ' + F.show(g.c)); sent([g]); return; }
        if (b.dataset.afividx) { A.dialog({ title: 'Xóa link này?', html: '<p class="muted">Trung tâm sẽ không thấy link này nữa. Video bạn đã đăng vẫn còn nguyên.</p>', ok: 'Xóa', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (ok) lead('viddel', { vid: b.dataset.afividx }).then((r) => { A.toast(r.ok ? 'Đã xóa link' : /\s/.test(r.error) ? r.error : F.tx('errNet'), r.ok ? 'ok' : 'err'); redraw(); }); }); return; }
        if (b.dataset.afiprog) { L.prog = b.dataset.afiprog; L.fe = ''; return true; }
        if (b.dataset.afif) { L.f = b.dataset.afif; return true; }
        if (b.dataset.afidrop) { const g = find(b.dataset.afidrop); A.dialog({ title: 'Thu hồi mã này?', html: `<p class="muted">Mã ${F.show(g.c)} sẽ không dùng được nữa và bạn được trả lại 1 suất.${g.sent ? ' Bạn đã chép mã này để gửi, nên nếu có người nhận rồi thì họ cũng không dùng được.' : ''}</p>`, ok: 'Thu hồi', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; lead('drop', { id: g.id }).then((r) => { A.toast(r.ok ? 'Đã thu hồi mã ' + F.show(g.c) : /\s/.test(r.error) ? r.error : F.tx('errNet'), r.ok ? 'ok' : 'err'); redraw(); }); }); }
      }
    };
  };
})(window.App);
