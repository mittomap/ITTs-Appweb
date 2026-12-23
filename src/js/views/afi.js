/* Luồng [afi] phía app: #/thanh-vien-dac-biet/<mã>[?ve=...]. Người chưa đăng nhập nhận mã ở WEB (nhập mã, chọn khóa, số điện thoại); web đưa sang đây kèm vé (ve),
   app chỉ còn việc tạo tài khoản rồi mở khóa. Người đã đăng nhập thì nhập mã, mở khóa ngay tại đây. Luật kiểm ở máy chủ web (repo itts-app-web-info, server/tai-tro.js). */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon } = A, F = A.afi, T = (k, v) => esc(F.tx(k, v));
  const G0 = () => !!(A.auth && A.auth.guest);
  const SM = () => !!(A.auth && A.auth.sample); /* demo, admin: tài khoản mẫu dùng chung, không cho nuốt mã của người thật */
  const redraw = () => { if (A.rerenderView) A.rerenderView(); };
  const phoneOk = (v) => { let d = String(v || '').replace(/\D/g, ''); if (/^84\d{9}$/.test(d)) d = '0' + d.slice(2); return /^0\d{9}$/.test(d) ? d : ''; };
  const spin = (t) => `<div class="card empty afi-wait" aria-busy="true"><span class="co-spin" aria-hidden="true"></span><p class="muted">${esc(t)}</p></div>`;
  const netBox = (e, act, more) => `<div class="card empty">${A.cam('think', 80)}<p class="muted">${T(e === 'old' ? 'errOld' : 'errNet')}</p><button class="btn b-o" data-afi="${act}">Thử lại</button>${more || ''}</div>`;
  const offPage = () => ({ title: F.tx('title'), bare: true, edit: () => '#/tai-tro', html: () => `<div class="card empty">${A.cam('think', 88)}<h2>${T('offTitle')}</h2><p class="muted">${T('offSub')}</p><a class="btn b-r" href="#/">Về trang chủ</a></div>` });
  const contact = (k) => { const C = A.contact(), z = String(C.zalo || C.hotline || '').replace(/\D/g, ''); return z ? `<p class="muted afi-help afi-ct">${T(k || 'needHelp')} <a href="https://zalo.me/${esc(z)}" target="_blank" rel="noopener">Nhắn Zalo trung tâm</a>${C.hotline ? ` hoặc gọi <a class="afi-tel" href="tel:${esc(String(C.hotline).replace(/[^\d+]/g, ''))}">${esc(C.hotline)}</a>` : ''}.</p>` : ''; };

  /* Biểu mẫu của luồng: bắt ở document vì khung trang được vẽ lại nhiều lần */
  document.addEventListener('submit', (e) => { const m = e.target.dataset && e.target.dataset.afiform, v = m && A.curView && A.curView(); if (!m) return; e.preventDefault(); if (v && v.afiSubmit) v.afiSubmit(m, e.target); });

  /* Nút của khối các bước: đưa tới đúng chỗ cần làm (ô nhập thì đặt con trỏ luôn) */
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-afigo]'); if (!b) return; e.preventDefault(); const sel = b.dataset.afigo;
    const el = document.querySelector(sel); if (!el) return; el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); if (/^(INPUT|BUTTON|A)$/.test(el.tagName)) el.focus({ preventScroll: true }); });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('afi-sb')) { e.preventDefault(); e.target.click(); } });
  A.demoGet = A.demoGet || {}; A.demoGet.afi = () => F.sampleCode().then((r) => { if (r.ok) return F.show(r.c); A.toast(F.tx(r.error === 'net' ? 'errNet' : r.error === 'old' ? 'errOld' : r.error === 'het' ? 'demoNone' : 'errCode'), { type: 'warn' }); return ''; });
  const demoRow = (k, L) => (F.askVh(), F.demoOn() ? A.demoFill(F.tx(k), L) : '');
  /* Khung một form: một thẻ giữa màn hình, logo về trang chủ, tên trang, một dòng, ô nhập, nút (anh 22/12/2026: "chỉ cần hiện đúng cái form thôi") */
  /* Phần việc nằm ở web: chuyển sang ngay, có nút phòng khi trình duyệt chặn chuyển trang */
  A.views.afiWeb = (u, k) => { if (F.cfg().on === false) return offPage(); setTimeout(() => { if (/^#\/[^/]+/.test(A.loc.hash)) location.replace(u); }, 60); return { title: F.tx('title'), bare: true, edit: () => '#/tai-tro', html: () => `<div class="card empty afi-wait"><span class="co-spin" aria-hidden="true"></span><p class="muted">${T(k)}</p><a class="btn b-o" href="${esc(u)}" target="_top">${T('webBtn')}</a></div>` }; };
  const one = (form, t, sub, inner) => `<form class="card one-card stack" data-afiform="${form}"><a class="one-logo" href="#/" aria-label="The Tutors, về trang chủ"><span class="brand-logo"><img class="lg-light" src="assets/logo.png" alt="The Tutors" width="160" height="82"></span></a><h1>${t}</h1><p class="muted">${sub}</p>${inner}</form>`;
  const box = (mood, t, sub, btns) => `<div class="card empty afi-box">${A.cam(mood, 88)}<h2>${t}</h2><p class="muted">${sub}</p>${btns || ''}</div>`;

  /* ---------- Thành viên ----------
     Mỗi màn một việc (anh 22/12/2026: "thực sự dễ dùng, đẹp, các bạn sinh viên dùng"): chưa có mã thì chỉ ô nhập; có mã thì tấm voucher với một nút; xong thì nút Vào học */
  const MEM = {}; /* trạng thái theo mã, giữ khi vẽ lại */
  A.views.afi = (raw, ve) => {
    if (F.cfg().on === false) return offPage();
    if (F.isTok(raw)) return A.views.afiWeb(F.leadLink(), 'leadGo');
    if (G0() && !raw) return A.views.afiWeb(F.link(), 'webGo');
    const code = F.codeOf(raw), S = MEM[code] = MEM[code] || { g: null, err: '', phone: '', cid: '', busy: false }; let typed = '', typedErr = '';
    if (ve) F.ves[code] = ve; else F.go(code);
    const U = (g) => F.units(g);
    const V = (g) => ({ clb: g.club || 'người gửi mã', ct: g.prog, khoa: choose(g) ? F.orNames(g) : U(g).map((u) => u.name).join(', '), thang: g.months, giam: g.pct, han: F.dmy(g.until), duoi: g.tail, ma: F.show(g.code), tk: tk() });
    const P0 = () => A.store.get().profile || {}, myPh = () => phoneOk(P0().phone), tk = () => [P0().fullName || P0().name, P0().phone].filter(Boolean).join(' · ');
    const me = (k) => `<p class="muted afi-help afi-me">${k} <button type="button" class="afi-ln" data-logout>${T('swapAcc')}</button></p>`;
    /* Mã đã dùng cho số khác với tài khoản này */
    const other = (g) => !g.ve && !!g.tail && !g.mine && myPh() && myPh().slice(-3) !== g.tail, nhieu = (g) => g.pick === 'one' && F.units({ cids: g.cids, pct: g.pct }).length > 1, choose = (g) => !g.got && nhieu(g); /* VSTEP và APTIS cùng gói: còn một lựa chọn thì không hỏi */
    /* Tài khoản mẫu dùng chung: chỉ nhận mã của chương trình có sẵn (máy chủ trả any), không nuốt mã của người thật */
    const barred = () => SM() && !(S.g && S.g.any);
    /* Khách mở mã còn mới mà chưa qua web: web lo phần chọn khóa, số điện thoại. Mã đã dùng thì ở lại để đăng nhập */
    const toWeb = (g) => { if (!G0() || g.ve || g.st !== 'new') return false; S.web = true; S.v = A.views.afiWeb(F.link(code), 'webGo'); redraw(); return true; };
    const load = () => { S.busy = true; S.err = ''; F.send('look', { code, dev: F.dev(), ve: F.ves[code] }).then((r) => { S.busy = false; if (r.ok) { if (toWeb(r.g)) return; S.g = r.g; if (r.g.pick === 'one' && !r.g.got && !nhieu(r.g) && !S.cid) S.cid = r.g.cids[0]; /* máy chủ vẫn cần biết một khóa */ if (r.g.ve) { F.phs[code] = r.g.ph; S.web1 = 'stPhone'; if (r.g.want) { S.cid = F.picked[code] = r.g.want; S.web1 = choose(r.g) ? 'stPick' : 'stPhone'; if (choose(r.g)) Object.assign(r.g, { cids: [r.g.want], pick: 'all' }); } } const R = F.mine()[code]; if (R && r.g.mine) F.apply(r.g); /* đã thanh toán ở máy khác: mở luôn ở máy này */
      /* Vừa tạo tài khoản / đăng nhập kèm mã: tự kích hoạt, khỏi bấm thêm lần nữa */
      const go = !G0() && F.takeGo(code); if (go) { if (go.cid) S.cid = go.cid; if (!barred() && /^(new|act|claim)$/.test(r.g.st) && !(R && !R.off) && myPh() && !other(r.g)) { if (choose(r.g) && !S.cid) hold(); else { act(); return; } } } if (G0() && r.g.ve && !S.asked) { S.asked = true; setTimeout(() => { if (F.here()) A.loginDlg('afi', 'signup'); }, 0); } } else { S.err = r.error; if (r.error === 'code') S.g = null; } redraw(); }); };
    /* Voucher tự chọn khóa: tạo tài khoản xong thì giữ mã cho tài khoản này, rồi mời chọn khóa. Chưa mở khóa nào nên chưa báo "đã mở" */
    const hold = () => { S.acting = true; redraw(); F.send('act', { code, phone: myPh(), cid: '', ve: F.ves[code], name: P0().fullName || P0().name || '', dev: F.dev() }).then((r) => { S.acting = false; if (r.g) S.g = r.g; if (r.ok && r.g.held) F.wait(r.g); /* máy chủ chưa giữ được (mất mạng) thì chỉ mời chọn, không báo đã nhận */ redraw(); }); };
    if (code && !S.busy) load(); /* mỗi lần mở trang hỏi lại: suất có thể vừa bị thu hồi hoặc vừa thanh toán */
    const oth = () => `<a class="btn b-o" href="${A.url.afi()}">${T('otherBtn')}</a>`;
    const mineOn = () => { const R = F.mine()[code]; return R && !R.off ? R : null; };
    /* Khối các bước, chỉ hiện khi đã có voucher; g: suất đang mở */
    const steps = (g) => { const inn = !G0() && !barred(), W = [{ t: F.tx('stCode'), done: true }].concat(S.web1 ? { t: F.tx(S.web1), done: true } : [] /* việc đã làm trên web: giữ đúng số bước như ở đó */, { t: F.tx('stAcc'), done: inn, go: inn ? '' : G0() ? 'data-login="afi" data-login-tab="signup"' : 'data-logout' });
      if (g.pick === 'one' && (nhieu(g) || g.got)) W.push({ t: F.tx('stPick'), done: !choose(g), go: inn ? 'data-afigo=".afi-list input"' : '' });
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
      return ticket(g, `<div class="afi-ok"><span class="afi-tick">${icon.check(18)}</span><div><h3 class="afi-t">${x ? T('doneExt', V(g)) : T('doneTitle', Object.assign(V(g), { khoa: V(g).khoa.replace(/(^|, )(Lộ|Gói)/g, (x) => x.toLowerCase()) }))}</h3>${L1.map((u) => `<p class="muted">${L1.length > 1 ? esc(u.name) + ' · ' : ''}${esc(endOf(u))}</p>`).join('')}</div></div>
        ${((q) => (q ? `</div></section>${q}<section><div class="stack">` : ''))(L1.map((u) => (u.ex ? A.packOf(u.ex).map(A.startAsk).join('') : '')).join(''))}${L1.map((u, i) => `<a class="btn ${i ? 'b-o' : 'b-r'}" data-gomine href="${u.ex ? A.url.courses() : A.url.course(u.cid)}">${L1.length > 1 ? 'Vào ' + esc(u.name.replace(/^(Lộ|Gói)/, (x) => x.toLowerCase())) : 'Vào học'}</a>`).join('')}`, { mood: 'win', done: true }); };
    const payOf = (g) => U(g).map((u) => { const c = A.findCourse(u.cid), full = F.fullPrice(g.months, c.exam); return { u, full, price: F.payPrice(g.months, c.exam, g.pct) }; });
    const prLine = (W) => { const s = W.reduce((t, x) => t + x.price, 0), f = W.reduce((t, x) => t + x.full, 0); return `<div class="afi-pay"><span>${T('payLeft')}</span><span><s>${A.money(f)}</s> <b>${A.money(s)}</b></span></div>`; };
    const payCard = (g) => { const v = V(g), W = payOf(g).filter((x) => A.afiPlans(A.findCourse(x.u.cid)).some((p) => p.afi === code));
      return ticket(g, `<h3 class="afi-t">${T('claimTitle', v)}</h3>${W.length ? prLine(W) + `<button class="btn b-r" data-afi="pay">${T('payBtn')}</button>` : ''}`); };
    const offer = (g) => {
      const v = V(g), one = choose(g), OP = one ? F.units({ cids: g.cids, pct: g.pct }) : [];
      const held = g.held, on = (u) => u.cids.every((cid) => A.account().items.some((i) => i.cid === cid && i.left > 0)), prO = (u) => { const w = payOf({ cids: [u.id], pct: g.pct, months: g.months })[0]; return w ? T('payLeft') + ' ' + A.money(w.price) : ''; }, pick = one && !G0() ? `${held ? `<div class="afi-ok" role="status"><span class="afi-tick">${icon.check(18)}</span><div><h3 class="afi-t">${T('gotTitle')}</h3><p class="muted">${T('gotSub')}</p></div></div>` : `<h3 class="afi-t">${T('pickAsk')}</h3>`}<div class="stack afi-list" role="radiogroup" aria-label="${T('pickAsk')}">${OP.map((u) => `<label class="sh-opt${S.cid === u.id ? ' on' : ''}"><input type="radio" name="afi-cid" value="${esc(u.id)}"${S.cid === u.id ? ' checked' : ''}><span class="sh-tx"><b>${esc(u.name)}</b><small>${esc(on(u) ? F.tx('optExt', v) : u.sub)}${g.pct < 100 ? ' · ' + prO(u) : ''}</small></span></label>`).join('')}</div>${S.cidErr ? `<p class="er-err" role="alert">${esc(S.cidErr)}</p>` : `<p class="muted afi-help">${T('pickNote')}</p>`}` : '';
      const price = g.pct < 100 && !one ? prLine(payOf(g)) : '';
      if (G0()) return ticket(g, `${price}${g.ve ? `<p>${T('veNote', { sdt: g.ph })}</p>` : ''}<button class="btn b-r" data-login="afi" data-login-tab="signup">${T(g.ve ? 'stAcc' : 'guestBtn')}</button><button type="button" class="btn b-link" data-login="afi" data-login-tab="login">${T('guestHave')}</button><p class="muted afi-help">${T('inclNote')} ${T('seeNote', v)}</p>`);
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
      if (!code) return [openForm(typedErr), '']; if (S.web) return [S.v.html(), ''];
      const g = S.g, R = mineOn();
      if (!g) return S.err === 'code' ? [openForm(F.tx('errCode')), ''] : [S.err ? netBox(S.err, 'reload') : spin('Đang mở mã của bạn…'), '', !!S.err];
      if (/^(off|exp)$/.test(g.st)) F.unwait(code);
      if (S.acting && !document.querySelector('[data-afiform="act"]')) return [spin(choose(g) ? 'Đang nhận voucher…' : 'Đang mở khóa học của bạn…'), ''];
      if (R && !G0() && R.paid && g.st === 'exp') return [doneCard(g), '']; /* đã trả tiền, máy chủ chưa nhận được báo */
      if (g.st === 'off' || g.st === 'exp') return [box('sad', g.st === 'off' ? 'Mã đã thu hồi' : 'Mã đã hết hạn', T(g.st === 'off' ? 'errOff' : 'errExp', V(g)), oth()), '', true];
      if (R && !G0()) return R.paid || g.pct >= 100 ? [doneCard(g), ''] : [payCard(g), steps(g)];
      if (g.held && !g.ve && G0()) return [box('hi', T('heldTitle'), T('heldNote', V(g)), `<div class="row afi-btns"><button class="btn b-r" data-login="afi" data-login-tab="login">${T('heldBtn')}</button><button class="btn b-o" data-login="afi" data-login-tab="signup">${T('guestBtn')}</button></div>`), '', true];
      if (g.tail && !g.ve && !g.mine && (G0() || other(g))) return [box('think', T('usedTitle'), T(G0() ? 'usedNote' : 'usedNoteIn', V(g)), `<div class="row afi-btns">${G0() ? `<button class="btn b-r" data-login="afi" data-login-tab="signup">${T('usedBtn')}</button>` : `<button type="button" class="btn b-r" data-logout>${T('swapAcc')}</button>`}${oth()}</div>`), '', true];
      return [offer(g), steps(g)];
    };
    return {
      title: F.tx('title'), bare: true, edit: () => '#/tai-tro',
      html: () => { const [h, st, help] = body(); return `<div class="afi-pg stack">${st || ''}${h}${help ? contact() : ''}</div>`; },
      afiSubmit(m) {
        if (m === 'act') return act();
        const raw = (document.getElementById('afi-code') || {}).value, c = F.codeOf(raw);
        if (F.isTok(raw)) { location.href = F.leadLink(); return; }
        if (c.length !== 8) { typed = raw; typedErr = F.tx('signErrLen'); redraw(); return; }
        if (c === code) { load(); redraw(); return; } A.loc.hash = A.url.afi(c); },
      onInput(e) { const k = e.target.dataset.afii; if (k === 'code') { typed = e.target.value; } if (k === 'phone') S.phone = e.target.value; if (k === 'pw') S.pw = e.target.value; },
      onChange(e) { if (e.target.name === 'afi-cid') { S.cid = F.picked[code] = e.target.value; S.cidErr = ''; return true; } },
      onClick(b) { const k = b.dataset.afi; if (k === 'reload') { S.g = null; load(); return true; }
        if (k === 'pay') { const g = S.g; A.checkout({ items: U(g).map((u) => u.cid).filter((id) => A.afiPlans(A.findCourse(id)).some((p) => p.afi === code)).map((cid) => ({ cid, plan: 'afi:' + code })) }); } }
    };
  };
})(window.App);
