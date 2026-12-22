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
  const netBox = (e, act) => `<div class="card empty">${A.cam('think', 80)}<p class="muted">${T(e === 'old' ? 'errOld' : 'errNet')}</p><button class="btn b-o" data-afi="${act}">Thử lại</button></div>`;
  const offPage = () => ({ title: F.tx('title'), edit: () => '#/tai-tro-duong-dan', html: () => `<div class="card empty">${A.cam('think', 88)}<h2>${T('offTitle')}</h2><p class="muted">${T('offSub')}</p><a class="btn b-r" href="#/">Về trang chủ</a></div>` });
  const contact = () => { const C = A.contact(), z = String(C.zalo || C.hotline || '').replace(/\D/g, ''); return z ? `<p class="muted afi-help">Cần hỗ trợ? <a href="https://zalo.me/${esc(z)}" target="_blank" rel="noopener">Nhắn Zalo trung tâm</a>${C.hotline ? ` hoặc gọi <a class="afi-tel" href="tel:${esc(String(C.hotline).replace(/[^\d+]/g, ''))}">${esc(C.hotline)}</a>` : ''}.</p>` : ''; };

  /* Biểu mẫu của luồng: bắt ở document vì khung trang được vẽ lại nhiều lần */
  document.addEventListener('submit', (e) => { const m = e.target.dataset && e.target.dataset.afiform, v = m && A.curView && A.curView(); if (!m) return; e.preventDefault(); if (v && v.afiSubmit) v.afiSubmit(m, e.target); });

  /* ---------- Thành viên ---------- */
  const MEM = {}; /* trạng thái theo mã, giữ khi vẽ lại */
  A.views.afi = (raw) => {
    if (F.cfg().on === false) return offPage();
    const code = F.codeOf(raw), S = MEM[code] = MEM[code] || { g: null, err: '', phone: '', cid: '', busy: false }; let typed = '', typedErr = '';
    const V = (g) => ({ clb: g.club || 'câu lạc bộ', ct: g.prog, khoa: F.names(g.got || g.cids), thang: g.months, giam: g.pct, han: F.dmy(g.until), duoi: g.tail, ma: F.show(g.code), tk: tk() });
    const P0 = () => A.store.get().profile || {}, myPh = () => phoneOk(P0().phone), tk = () => [P0().fullName || P0().name, P0().phone].filter(Boolean).join(' · ');
    /* Mã đã dùng cho số khác với tài khoản này */
    const other = (g) => !!g.tail && !g.mine && myPh() && myPh().slice(-3) !== g.tail, choose = (g) => g.pick === 'one' && !g.got && g.cids.length > 1;
    const load = () => { S.busy = true; S.err = ''; F.send('look', { code, dev: F.dev() }).then((r) => { S.busy = false; if (r.ok) { S.g = r.g; const R = F.mine()[code]; if (R && r.g.mine) F.apply(r.g); /* đã thanh toán ở máy khác: mở luôn ở máy này */
      /* Vừa tạo tài khoản / đăng nhập kèm mã: tự kích hoạt, khỏi bấm thêm lần nữa */
      const go = !G0() && F.takeGo(code); if (go) { if (go.cid) S.cid = go.cid; if (!SM() && /^(new|act|claim)$/.test(r.g.st) && !(R && !R.off) && myPh() && !other(r.g) && (!choose(r.g) || S.cid)) { act(); return; } } } else S.err = r.error; redraw(); }); };
    if (code && !S.busy) load(); /* mỗi lần mở trang hỏi lại: suất có thể vừa bị thu hồi hoặc vừa thanh toán */
    const oth = () => `<a class="btn b-link" href="${A.url.afi()}">${T('otherBtn')}</a>`;
    const mineOn = () => { const R = F.mine()[code]; return R && !R.off ? R : null; };
    const openForm = (err) => `<form class="card pad stack afi-box" data-afiform="code"><div class="field${err ? ' er-bad' : ''}"><label for="afi-code">${T('codeLabel')}</label><input id="afi-code" data-afii="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16" placeholder="${T('codePh')}" value="${esc(typed || (err ? F.show(code) : ''))}"${err ? ' aria-describedby="afi-err"' : ''}>${err ? `<p class="er-err" id="afi-err" role="alert">${esc(err)}</p>` : ''}</div>
      <button type="submit" class="btn b-r">${T('codeBtn')}</button><p class="muted afi-help">${T('codeHelp')}</p></form>`;
    const kv = (k, v) => (v ? `<div><span>${esc(k)}</span><b>${v}</b></div>` : '');
    /* Mọi khóa của suất đều đang còn hạn trong tài khoản: tài trợ cộng thêm tháng, không tính lại từ đầu */
    const ext = (g) => { const L = g.got || (g.pick === 'one' && g.cids.length > 1 ? (S.cid ? [S.cid] : []) : g.cids); return !G0() && L.length > 0 && L.every((cid) => A.account().items.some((i) => i.cid === cid && i.left > 0)); };
    /* Khóa đang mở dần (A.termByOpen) tính hạn từ ngày mở đủ bài, khóa khác từ ngày kích hoạt / thanh toán */
    const when = (g) => { const base = 'tính từ ngày ' + (g.pct >= 100 ? 'kích hoạt' : 'thanh toán'), E = [...new Set((g.got || g.cids).map((cid) => (A.findCourse(cid) || {}).exam))], W = E.filter((x) => A.termByOpen(x)); return !W.length ? base : W.length === E.length ? A.termNote(W[0]) : base + '; khóa ' + W.join(', ') + ': ' + A.termNote(W[0]); };
    const facts = (g) => `<div class="er-kv">${g.pct < 100 ? kv('Giảm học phí', g.pct + '%') : ''}${kv('Thời gian học', ext(g) ? 'Cộng ' + g.months + ' tháng vào thời hạn đang có' : g.months + ' tháng, ' + when(g))}${!g.start && g.until ? kv(g.pct >= 100 ? 'Kích hoạt trước' : 'Thanh toán trước', esc(F.dmy(g.until))) : ''}</div>`;
    const courseRow = (cid, right, sub) => { const c = A.findCourse(cid); return c ? `<div class="afi-c">${A.levelBadge ? A.levelBadge(c) : ''}<div><b>${esc(A.courseName(c))}</b><small>${sub != null ? sub : esc(c.targetName || '') + ' · ' + c.sessions + ' buổi'}</small></div>${right || ''}</div>` : ''; };
    const doneCard = (g) => { const it = (cid) => A.account().items.find((x) => x.cid === cid);
      return `<section class="card pad stack afi-box"><div class="row co-done" style="justify-content:flex-start;gap:16px;flex-wrap:nowrap">${A.cam('win', 80)}<div><h2 class="afi-t">${(() => { const R = mineOn(); return R && R.cids.length && R.cids.every((c) => R.how[c] === 'ext') ? T('doneExt', V(g)) : T('doneTitle'); })()}</h2><p class="muted">${T('doneSub')}</p></div></div>
        <div class="stack afi-list">${(g.got || g.cids).map((cid, i) => { const x = it(cid); return courseRow(cid, `<a class="btn btn-sm ${i ? 'b-o' : 'b-r'}" href="${A.url.course(cid)}">Vào học</a>`, x ? (x.wait ? 'Hạn ' + esc(A.endTx(x)) : 'Dùng đến ' + esc(F.dmy(x.end))) : ''); }).join('')}</div></section>`; };
    const payCard = (g) => { const v = V(g), L = (g.got || g.cids).map((cid) => { const c = A.findCourse(cid), P = c && A.afiPlans(c).find((p) => p.afi === code); return P ? { cid, P } : null; }).filter(Boolean), sum = L.reduce((t, x) => t + x.P.price, 0);
      return `<section class="card pad stack afi-box"><div><div class="eyebrow">${T('giftBy', v)}</div><h2 class="afi-t">${T('claimTitle', v)}</h2><p class="muted">${T('claimSub', v)}</p></div>${facts(g)}
        <div class="stack afi-list">${L.map((x) => courseRow(x.cid, `<span class="afi-pr"><s>${A.money(x.P.full)}</s><b>${A.money(x.P.price)}</b></span>`)).join('')}</div>
        ${L.length ? `<button class="btn b-r" data-afi="pay">${T('payBtn')} · ${A.money(sum)}</button>` : ''}</section>`; };
    const offer = (g) => {
      const v = V(g), one = choose(g), used = g.st !== 'new' && !!g.tail && !g.mine;
      return `<section class="card pad stack afi-box"><div class="row afi-gift">${A.cam('happy', 72)}<div><div class="eyebrow">${T('giftBy', v)}</div><h2 class="afi-t">${one ? T('pickAsk') : esc(v.khoa)}</h2>${one ? `<p class="muted">${T('pickNote')}</p>` : g.note ? `<p class="muted">${esc(g.note)}</p>` : ''}</div></div>
        ${one ? `<div class="stack afi-list" role="radiogroup" aria-label="${T('pickAsk')}">${g.cids.map((cid) => { const c = A.findCourse(cid); return c ? `<label class="sh-opt${S.cid === cid ? ' on' : ''}"><input type="radio" name="afi-cid" value="${esc(cid)}"${S.cid === cid ? ' checked' : ''}><span class="sh-tx"><b>${esc(A.courseName(c))}</b><small>${esc(c.targetName || '')} · ${c.sessions} buổi</small></span></label>` : ''; }).join('')}${S.cidErr ? `<p class="er-err" role="alert">${esc(S.cidErr)}</p>` : ''}</div>` : g.cids.length > 1 ? `<div class="stack afi-list">${g.cids.map((c) => courseRow(c)).join('')}</div>` : ''}
        ${used ? `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>${T('usedNote', v)}</p></div>` : facts(g)}
        ${G0() ? `<button class="btn b-r" data-login="afi" data-login-tab="signup">${T(used ? 'usedBtn' : 'guestBtn')}</button>${used ? '' : `<p class="muted afi-help">${T(g.pct < 100 ? 'guestPay' : 'guestNote')}</p>`}`
          : SM() ? `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>${T('sampleNote')}</p></div><button type="button" class="btn b-r" data-logout>${T('sampleBtn')}</button>` : other(g) ? '' : `<form class="stack" data-afiform="act">${myPh() ? '' : `<div class="field${S.fe ? ' er-bad' : ''}"><label for="afi-ph">${T('phoneLabel')}</label><input id="afi-ph" type="tel" inputmode="tel" autocomplete="tel" data-afii="phone" value="${esc(S.phone)}" aria-describedby="afi-phh"><p class="muted afi-help" id="afi-phh">${T('phoneHint', v)}</p></div>`}${S.fe ? `<p class="er-err" role="alert">${esc(S.fe)}</p>` : ''}
          ${S.devErr ? `<div class="exp-note warn" role="alert"><span class="exp-ic" aria-hidden="true">${icon.alert(20)}</span><p>${T('errDevs')}</p></div>` : ''}<button type="submit" class="btn b-r">${g.pct >= 100 ? T('actBtn', v) : T('claimBtn', v)}</button>${myPh() ? `<p class="muted afi-help">${T('accNote', v)}</p>` : ''}</form>`}
        ${used ? oth() : `<p class="muted afi-help">${T('seeNote', v)}</p>`}</section>`;
    };
    const act = () => {
      const g = S.g, ph = myPh() || phoneOk(S.phone); S.fe = S.cidErr = ''; S.devErr = false;
      if (choose(g) && !S.cid) { S.cidErr = 'Bạn chọn một khóa trước nhé.'; redraw(); return; }
      if (!ph) { S.fe = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0.'; redraw(); return; }
      S.acting = true; const pr = F.activate(code, ph, S.cid).then((r) => {
        S.acting = false; if (r.g) S.g = r.g;
        if (r.ok) { const pf = A.store.get().profile; if (pf && !pf.phone) pf.phone = ph; scrollTo(0, 0); }
        else if (r.error === 'phone') S.fe = F.tx('errPhone', V(S.g)); else if (r.error === 'devs') S.devErr = true; else if (!/^(off|exp)$/.test(r.error)) A.toast(F.tx(r.error === 'old' ? 'errOld' : 'errNet'), { type: 'err' });
        redraw();
      }); const bt = document.querySelector('[data-afiform="act"] button'); if (bt) A.busyBtn(pr, bt);
    };
    const body = () => {
      if (!code) return openForm(typedErr);
      const g = S.g, R = mineOn();
      if (!g) return S.err === 'code' ? openForm(F.tx('errCode')) : S.err ? netBox(S.err, 'reload') : spin('Đang mở mã của bạn…');
      if (S.acting && !document.querySelector('[data-afiform="act"]')) return spin('Đang mở khóa học của bạn…');
      if (R && R.paid && g.st === 'exp') return doneCard(g); /* đã trả tiền, máy chủ chưa nhận được báo */
      if (g.st === 'off' || g.st === 'exp') return `<div class="card empty afi-box">${A.cam('sad', 88)}<h2>${g.st === 'off' ? 'Mã đã thu hồi' : 'Mã đã hết hạn'}</h2><p class="muted">${T(g.st === 'off' ? 'errOff' : 'errExp', V(g))}</p>${oth()}</div>`;
      if (R && !G0()) return R.paid || g.pct >= 100 ? doneCard(g) : payCard(g);
      return offer(g);
    };
    return {
      title: F.tx('title'), edit: () => '#/tai-tro-duong-dan',
      html: () => `<div class="afi-pg stack">${code ? '' : A.pageHead({ title: T('title'), sub: T('sub') })}${body()}${contact()}${code ? '' : `<p class="afi-lead"><a href="${A.url.afiLead()}">${T('leadLink')}</a></p>`}</div>`,
      afiSubmit(m) {
        if (m === 'act') return act();
        const c = F.codeOf((document.getElementById('afi-code') || {}).value); if (c.length !== 8) { typed = (document.getElementById('afi-code') || {}).value; typedErr = 'Mã gồm TV- và 8 ký tự.'; redraw(); return; }
        if (!G0()) F.putGo(c); /* đã đăng nhập mà tự gõ mã: mở luôn, khỏi bấm lần nữa */
        if (c === code) { load(); redraw(); return; } location.hash = A.url.afi(c); },
      onInput(e) { const k = e.target.dataset.afii; if (k === 'code') { typed = e.target.value; } if (k === 'phone') S.phone = e.target.value; },
      onChange(e) { if (e.target.name === 'afi-cid') { S.cid = F.picked[code] = e.target.value; S.cidErr = ''; return true; } },
      onClick(b) { const k = b.dataset.afi; if (k === 'reload') { S.g = null; load(); return true; } if (k === 'pay') { const g = S.g; A.checkout({ items: (g.got || g.cids).filter((id) => { const c = A.findCourse(id); return c && A.afiPlans(c).some((p) => p.afi === code); }).map((cid) => ({ cid, plan: 'afi:' + code })) }); } }
    };
  };

  /* ---------- Trưởng nhóm ---------- */
  const TK = 'itts-afi-tok';
  const L = { d: null, err: '', busy: false, prog: '', num: '1', note: '', vu: '', va: false, ve: '', fe: '', added: null, f: 'all', q: '' };
  const tok = () => localStorage.getItem(TK) || '';
  const ST = { 'new': ['amb', 'Chưa kích hoạt'], claim: ['blu', 'Chờ thanh toán'], act: ['grn', 'Đã kích hoạt'], off: ['gray', 'Đã thu hồi'], exp: ['gray', 'Hết hạn mã'] };
  const FIL = [['all', 'Tất cả'], ['fresh', 'Chưa gửi'], ['wait', 'Chưa kích hoạt'], ['act', 'Đã kích hoạt'], ['end', 'Thu hồi, hết hạn']];
  const inF = (g, f) => f === 'all' || (f === 'fresh' ? g.st === 'new' && !g.sent : f === 'wait' ? g.st === 'new' || g.st === 'claim' : f === 'act' ? g.st === 'act' : g.st === 'off' || g.st === 'exp');
  const lead = (act, p) => { L.busy = true; return F.send(act, Object.assign({ tok: tok() }, p || {})).then((r) => { L.busy = false;
    if (r.ok) { L.d = r; L.err = ''; } else if (/^(tok|locked|ended)$/.test(r.error)) { L.d = null; L.err = r.error; } else if (/^(net|old)$/.test(r.error) && !L.d) L.err = r.error; return r; }); };
  A.views.afiLead = () => {
    if (F.cfg().on === false) return offPage();
    if (tok() && !L.busy) lead('me').then(redraw);
    const errT = { tok: 'errTok', locked: 'errLocked', ended: 'errEnded' };
    const login = () => `${A.pageHead({ title: T('leadTitle'), sub: T('leadSub') })}<form class="card pad stack afi-box" data-afiform="tok"><div class="field${errT[L.err] ? ' er-bad' : ''}"><label for="afi-tok">${T('leadTok')}</label><input id="afi-tok" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="TN-XXXX-XXXX-XXXX" value="${esc(L.try || '')}">${errT[L.err] ? `<p class="er-err" role="alert">${T(errT[L.err])}</p>` : ''}</div><button type="submit" class="btn b-r">${T('leadBtn')}</button><p class="muted afi-help">${T('leadHelp')}</p></form>`;
    const cur = () => { const P = L.d.progs; return P.find((p) => p.id === L.prog) || P.find((p) => !p.shut && p.left > 0) || P[0]; };
    const progCard = (p, on, many) => `<${many ? 'button type="button" role="radio" aria-checked="' + on + '" data-afiprog="' + esc(p.id) + '"' : 'div'} class="card pad afi-prog${on && many ? ' on' : ''}"><span class="afi-ph"><b>${esc(p.name)}</b>${p.shut ? '<span class="tag er-t-gray">Tạm dừng</span>' : ''}</span>
      <span class="muted">${p.pct >= 100 ? 'Miễn phí' : 'Giảm ' + p.pct + '%'} · ${esc(p.pick === 'one' ? 'chọn 1 trong ' + p.cids.length + ' khóa' : F.names(p.cids))} · ${p.months} tháng${p.to ? ' · đến ' + esc(p.to.split('-').reverse().join('/')) : ''}</span>
      <span class="afi-left"><b>${p.left}</b> suất còn lại<small>đã lấy ${p.used}/${p.cap}</small></span><span class="bar" aria-hidden="true"><i style="width:${Math.min(100, Math.round(p.used / Math.max(1, p.cap) * 100))}%"></i></span></${many ? 'button' : 'div'}>`;
    const giveBox = (p) => {
      if (p.shut) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>${esc(p.shut)} Những mã bạn đã lấy vẫn dùng được như bình thường.</p></div>`;
      if (!p.left) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>Bạn đã dùng hết suất của chương trình này. Bạn có thể thu hồi mã chưa dùng để lấy mã khác, hoặc liên hệ trung tâm để xin thêm suất.</p></div>`;
      const max = Math.min(p.left, L.d.batch || 50);
      return `<form class="card pad stack" data-afiform="give" novalidate><h2 class="afi-t">${T('giveTitle')}</h2><div class="afi-two"><div class="field${L.fe ? ' er-bad' : ''}"><label for="afi-num">${T('giveNum')}</label><input id="afi-num" type="number" inputmode="numeric" min="1" max="${max}" data-afii="num" value="${esc(L.num)}"><small class="muted">Còn ${p.left} suất${p.left > max ? ', mỗi lần tối đa ' + max : ''}</small></div><div class="field"><label for="afi-note">${T('giveMemo')}</label><input id="afi-note" data-afii="note" maxlength="60" autocomplete="off" placeholder="Ví dụ: đợt tháng 12" value="${esc(L.note)}"><small class="muted">${T('giveMemoNote')}</small></div></div>
        ${L.fe ? `<p class="er-err" role="alert">${esc(L.fe)}</p>` : ''}<button type="submit" class="btn b-r afi-go">${T('giveBtn')}</button><p class="muted afi-help">${T('giveNote')}</p></form>`;
    };
    const result = () => {
      if (!L.added) return ''; const G = L.d.grants.filter((g) => L.added.includes(g.id));
      if (!G.length) return '';
      return `<section class="card pad stack afi-res" role="status"><div class="row afi-gh"><h2 class="afi-t">${G.length > 1 ? `${G.length} mã mới` : 'Mã mới'}</h2><button type="button" class="ib" data-afi="closeres" aria-label="Đóng">${icon.x(18)}</button></div>
        <ul class="afi-new">${G.map((g) => `<li><b class="afi-code">${F.show(g.c)}</b><span class="row afi-vr"><button type="button" class="btn btn-sm b-r" data-afivc="${esc(g.id)}">Voucher</button><button type="button" class="btn btn-sm b-o" data-aficopy="${esc(g.id)}">${icon.copy(15)} Lời nhắn</button></span></li>`).join('')}</ul>
        <p class="muted afi-help">Voucher là ảnh có mã QR để gửi qua Zalo, Messenger. Lời nhắn là phần chữ có sẵn mã và link.</p>${G.length > 1 ? `<div class="row afi-all"><button type="button" class="btn btn-sm b-o" data-afi="vcall">Tải ${G.length} voucher</button><button type="button" class="btn btn-sm b-link" data-afi="copyall">Chép ${G.length} mã kèm link, mỗi dòng một mã</button></div>` : ''}</section>`;
    };
    const rows = (g) => { const [tone, name] = ST[g.st] || ST.new, pr = L.d.progs.find((p) => p.id === g.p);
      return `<li class="afi-r"><div class="afi-rn"><b class="afi-code">${F.show(g.c)}</b><small>${esc([g.n, g.ph, g.nt].filter(Boolean).join(' · ') || (g.sent ? 'Đã chép để gửi' : 'Chưa gửi'))}</small></div><div class="afi-rs"><span class="tag er-t-${tone}">${name}</span><small>${esc(g.st === 'act' ? 'từ ' + F.dmy(g.paidAt || g.actAt) : g.st === 'off' ? F.dmy(g.offAt) : g.until ? (g.st === 'exp' ? 'hết hạn ' : 'dùng trước ') + F.dmy(g.until) : 'cấp ' + F.dmy(g.at))}${L.d.progs.length > 1 && pr ? ' · ' + esc(pr.name) : ''}</small></div>
        <div class="afi-ra">${g.st === 'new' ? `<button type="button" class="btn btn-sm b-o" data-afivc="${esc(g.id)}">Voucher</button>` : ''}${g.st === 'new' || g.st === 'claim' ? `<button type="button" class="btn btn-sm b-o" data-aficopy="${esc(g.id)}">${icon.copy(15)} Lời nhắn</button>` : ''}${g.st === 'new' ? `<button type="button" class="btn btn-sm b-link" data-afidrop="${esc(g.id)}" aria-label="Thu hồi mã ${F.show(g.c)}">Thu hồi</button>` : ''}</div></li>`; };
    const fresh = () => L.d.grants.filter((g) => inF(g, 'fresh')).slice(0, 50);
    const list = () => {
      const all = L.d.grants, nq = L.q.trim().toLowerCase(), M = all.filter((g) => inF(g, L.f) && (!nq || (g.n + ' ' + g.ph + ' ' + g.nt + ' ' + F.show(g.c)).toLowerCase().includes(nq))), P = A.pager('afi-mem', M, { key: L.f + '|' + nq });
      return `<section class="stack"><div class="sec-h"><h2>Mã đã lấy</h2></div>${all.length ? `<div class="afi-tools"><div class="filters" data-nosnap role="group" aria-label="Lọc theo trạng thái">${FIL.map(([k, t]) => `<button type="button" aria-pressed="${L.f === k}" data-afif="${k}">${t} <small>${all.filter((g) => inF(g, k)).length}</small></button>`).join('')}</div><div class="field afi-q"><label class="vh" for="afi-q">Tìm mã</label><input id="afi-q" type="search" data-afii="q" placeholder="Tìm mã, tên, ghi chú" value="${esc(L.q)}"></div></div>
        <div id="afi-ls">${L.f === 'fresh' && fresh().length > 1 ? `<div class="row afi-fr"><button type="button" class="btn btn-sm b-o" data-afi="vcall" data-fresh="1">Tải ${fresh().length} voucher chưa gửi</button><button type="button" class="btn btn-sm b-o" data-afi="copyall" data-fresh="1">${icon.copy(15)} Chép ${fresh().length} mã chưa gửi, kèm link</button></div>` : ''}<ul class="card afi-rows" data-pgl="afi-mem">${P.rows.map(rows).join('') || '<li class="afi-none muted">Không có mã nào khớp.</li>'}</ul>${P.html}</div>` : `<div class="card empty">${A.cam('hi', 72)}<p class="muted">Bạn chưa lấy mã nào. Bạn chọn số lượng ở trên rồi bấm Lấy mã nhé.</p></div>`}</section>`;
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
      return `${A.pageHead({ title: esc(d.me.club), sub: `Trưởng nhóm ${esc(d.me.name)}${d.me.until ? ' · lấy mã đến ' + esc(d.me.until.split('-').reverse().join('/')) : ''}`, aside: '<button type="button" class="btn btn-sm b-o" data-afi="out">Thoát</button>' })}
        ${p ? `<div class="afi-progs"${d.progs.length > 1 ? ' role="radiogroup" aria-label="Chọn chương trình"' : ''}>${d.progs.map((x) => progCard(x, x.id === p.id, d.progs.length > 1)).join('')}</div>${result()}${giveBox(p)}` : `<div class="card empty">${A.cam('think', 72)}<p class="muted">Bạn chưa có suất ở chương trình nào. Bạn liên hệ trung tâm để nhận suất nhé.</p></div>`}${comBox()}${vidBox()}${list()}`; };
    const give = () => {
      const p = cur(), n = Math.floor(+L.num), max = L.d.batch || 50; L.fe = n >= 1 ? (n > max ? `Mỗi lần lấy tối đa ${max} mã.` : '') : 'Nhập số mã cần lấy, từ 1 trở lên.';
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
      title: F.tx('leadTitle'), edit: () => '#/tai-tro-duong-dan', soft: true,
      html: () => `<div class="afi-pg stack${L.d ? ' wide' : ''}">${!tok() || errT[L.err] ? login() + contact() : L.d ? home() : L.err ? netBox(L.err, 'reload') : spin('Đang mở trang của bạn…')}</div>`,
      afiSubmit(m, form) { if (m === 'give') return give(); if (m === 'vid') return sendVid(form);
        const v = String((document.getElementById('afi-tok') || {}).value || '').trim().toUpperCase(); L.try = v; localStorage.setItem(TK, v); L.err = ''; L.d = null;
        A.busyBtn(lead('me').then(() => { if (/^(tok|locked|ended)$/.test(L.err)) localStorage.removeItem(TK); else L.try = ''; redraw(); }), form.querySelector('button')); },
      onInput(e) { const k = e.target.dataset.afii; if (!k) return; L[k] = e.target.value;
        if (k === 'q') { const el = document.getElementById('afi-ls'), t = document.createElement('div'); t.innerHTML = list(); const n = t.querySelector('#afi-ls'); if (el && n) el.innerHTML = n.innerHTML; } },
      onClick(b) {
        const k = b.dataset.afi, find = (id) => L.d.grants.find((g) => g.id === id);
        if (k === 'reload') { L.err = ''; lead('me').then(redraw); return true; }
        if (k === 'out') { localStorage.removeItem(TK); Object.assign(L, { d: null, err: '', added: null, num: '1', note: '', fe: '', q: '', f: 'all', prog: '' }); return true; }
        if (k === 'closeres') { L.added = null; return true; }
        if (k === 'vcall') { const G = b.dataset.fresh ? fresh() : L.d.grants.filter((g) => L.added.includes(g.id)); A.busyBtn(A.voucher.saveAll(G, L.d.me.club).then(() => { A.toast('Đã tải ' + G.length + ' voucher trong một file .zip', 'ok'); sent(G); }, () => A.toast('Chưa tạo được voucher. Thử lại nhé.', { type: 'err' })), b); return; }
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
