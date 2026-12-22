/* Luồng [afi]: trang Thành viên đặc biệt (kích hoạt suất tài trợ) và trang Trưởng nhóm (cấp suất). Đường dẫn #/<A.AFI.slug>[/<mã> | /truong-nhom], xem A.afiRoute ở src/js/afi.js.
   Trần số suất, hạn, trùng số đều do máy chủ kiểm (scripts/apps-script/afi.gs); trang này chỉ hiện và báo sớm. */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon } = A, F = A.afi, T = (k, v) => esc(F.tx(k, v));
  const G0 = () => !!(A.auth && A.auth.guest);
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
    const code = F.codeOf(raw), S = MEM[code] = MEM[code] || { g: null, err: '', phone: null, cid: '', busy: false }; let typed = '', typedErr = '';
    const V = (g) => ({ clb: g.club || 'câu lạc bộ', ct: g.prog, khoa: F.names(g.got || g.cids), thang: g.months, giam: g.pct, han: F.dmy(g.until), duoi: g.tail, ma: F.show(g.code) });
    const load = () => { S.busy = true; S.err = ''; F.send('look', { code, dev: F.dev() }).then((r) => { S.busy = false; if (r.ok) { S.g = r.g; const R = F.mine()[code]; if (R && r.g.mine) F.apply(r.g); /* đã thanh toán ở máy khác: mở luôn ở máy này */ } else S.err = r.error; redraw(); }); };
    if (code && !S.busy) load(); /* mỗi lần mở trang hỏi lại: suất có thể vừa bị thu hồi hoặc vừa thanh toán */
    const mineOn = () => { const R = F.mine()[code]; return R && !R.off ? R : null; };
    const openForm = (err) => `<form class="card pad stack afi-box" data-afiform="code"><div class="field${err ? ' er-bad' : ''}"><label for="afi-code">${T('codeLabel')}</label><input id="afi-code" data-afii="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="16" placeholder="${T('codePh')}" value="${esc(typed || (err ? F.show(code) : ''))}"${err ? ' aria-describedby="afi-err"' : ''}>${err ? `<p class="er-err" id="afi-err" role="alert">${esc(err)}</p>` : ''}</div>
      <button type="submit" class="btn b-r">${T('codeBtn')}</button><p class="muted afi-help">${T('codeHelp')}</p></form>`;
    const kv = (k, v) => (v ? `<div><span>${esc(k)}</span><b>${v}</b></div>` : '');
    /* Mọi khóa của suất đều đang còn hạn trong tài khoản: tài trợ cộng thêm tháng, không tính lại từ đầu */
    const ext = (g) => { const L = g.got || (g.pick === 'one' && g.cids.length > 1 ? (S.cid ? [S.cid] : []) : g.cids); return !G0() && L.length > 0 && L.every((cid) => A.account().items.some((i) => i.cid === cid && i.left > 0)); };
    /* Khóa đang mở dần (A.termByOpen) tính hạn từ ngày mở đủ bài, khóa khác từ ngày kích hoạt / thanh toán */
    const when = (g) => { const base = 'tính từ ngày ' + (g.pct >= 100 ? 'kích hoạt' : 'thanh toán'), E = [...new Set((g.got || g.cids).map((cid) => (A.findCourse(cid) || {}).exam))], W = E.filter((x) => A.termByOpen(x)); return !W.length ? base : W.length === E.length ? A.termNote(W[0]) : base + '; khóa ' + W.join(', ') + ': ' + A.termNote(W[0]); };
    const facts = (g) => `<div class="er-kv">${kv('Mức tài trợ', g.pct >= 100 ? 'Toàn bộ học phí' : g.pct + '% học phí')}${kv('Thời gian học', ext(g) ? 'Cộng ' + g.months + ' tháng vào hạn đang có' : g.months + ' tháng, ' + when(g))}${!g.start && g.until ? kv(g.pct >= 100 ? 'Kích hoạt trước' : 'Thanh toán trước', esc(F.dmy(g.until))) : ''}</div>`;
    const courseRow = (cid, right, sub) => { const c = A.findCourse(cid); return c ? `<div class="afi-c">${A.levelBadge ? A.levelBadge(c) : ''}<div><b>${esc(A.courseName(c))}</b><small>${sub != null ? sub : esc(c.targetName || '') + ' · ' + c.sessions + ' buổi'}</small></div>${right || ''}</div>` : ''; };
    const doneCard = (g) => { const it = (cid) => A.account().items.find((x) => x.cid === cid);
      return `<section class="card pad stack afi-box"><div class="row co-done" style="justify-content:flex-start;gap:16px;flex-wrap:nowrap">${A.cam('win', 80)}<div><h2 class="afi-t">${(() => { const R = mineOn(); return R && R.cids.length && R.cids.every((c) => R.how[c] === 'ext') ? T('doneExt', V(g)) : T('doneTitle'); })()}</h2><p class="muted">${T('doneSub')}</p></div></div>
        <div class="stack afi-list">${(g.got || g.cids).map((cid, i) => { const x = it(cid); return courseRow(cid, `<a class="btn btn-sm ${i ? 'b-o' : 'b-r'}" href="${A.url.course(cid)}">Vào học</a>`, x ? (x.wait ? 'Hạn ' + esc(A.endTx(x)) : 'Dùng đến ' + esc(F.dmy(x.end))) : ''); }).join('')}</div></section>`; };
    const payCard = (g) => { const v = V(g), L = (g.got || g.cids).map((cid) => { const c = A.findCourse(cid), P = c && A.afiPlans(c).find((p) => p.afi === code); return P ? { cid, P } : null; }).filter(Boolean), sum = L.reduce((t, x) => t + x.P.price, 0);
      return `<section class="card pad stack afi-box"><div><div class="eyebrow">${T('giftBy', v)}</div><h2 class="afi-t">${T('claimTitle', v)}</h2><p class="muted">${T('claimSub', v)}</p></div>${facts(g)}
        <div class="stack afi-list">${L.map((x) => courseRow(x.cid, `<span class="afi-pr"><s>${A.money(x.P.full)}</s><b>${A.money(x.P.price)}</b></span>`)).join('')}</div>
        ${L.length ? `<button class="btn b-r" data-afi="pay">${T('payBtn')} · ${A.money(sum)}</button>` : ''}</section>`; };
    const offer = (g) => {
      const v = V(g), one = g.pick === 'one' && !g.got && g.cids.length > 1, P = A.store.get().profile || {}; if (S.phone == null) S.phone = phoneOk(P.phone).slice(-3) === g.tail ? P.phone : ''; /* chỉ điền sẵn khi đúng đuôi số đã đăng ký */
      return `<section class="card pad stack afi-box"><div class="row afi-gift">${A.cam('happy', 72)}<div><div class="eyebrow">${T('giftBy', v)}</div><h2 class="afi-t">${one ? T('pickAsk') : esc(v.khoa)}</h2>${one ? `<p class="muted">${T('pickNote')}</p>` : g.note ? `<p class="muted">${esc(g.note)}</p>` : ''}</div></div>
        ${one ? `<div class="stack afi-list" role="radiogroup" aria-label="${T('pickAsk')}">${g.cids.map((cid) => { const c = A.findCourse(cid); return c ? `<label class="sh-opt${S.cid === cid ? ' on' : ''}"><input type="radio" name="afi-cid" value="${esc(cid)}"${S.cid === cid ? ' checked' : ''}><span class="sh-tx"><b>${esc(A.courseName(c))}</b><small>${esc(c.targetName || '')} · ${c.sessions} buổi</small></span></label>` : ''; }).join('')}${S.cidErr ? `<p class="er-err" role="alert">${esc(S.cidErr)}</p>` : ''}</div>` : g.cids.length > 1 ? `<div class="stack afi-list">${g.cids.map((c) => courseRow(c)).join('')}</div>` : ''}
        ${facts(g)}
        ${G0() ? `<button class="btn b-r" data-login="afi" data-login-tab="signup">${T('guestBtn')}</button><p class="muted afi-help">${T('guestNote')}</p>`
          : `<form class="stack" data-afiform="act"><div class="field${S.fe ? ' er-bad' : ''}"><label for="afi-ph">${T('phoneLabel')}</label><input id="afi-ph" type="tel" inputmode="tel" autocomplete="tel" data-afii="phone" value="${esc(S.phone)}" aria-describedby="afi-phh"><p class="${S.fe ? 'er-err' : 'muted afi-help'}" id="afi-phh"${S.fe ? ' role="alert"' : ''}>${S.fe ? esc(S.fe) : T('phoneHint', v)}</p></div>
          ${S.devErr ? `<div class="exp-note warn" role="alert"><span class="exp-ic" aria-hidden="true">${icon.alert(20)}</span><p>${T('errDevs')}</p></div>` : ''}<button type="submit" class="btn b-r">${g.pct >= 100 ? T('actBtn', v) : T('claimBtn', v)}</button></form>`}</section>`;
    };
    const act = () => {
      const g = S.g, ph = phoneOk(S.phone); S.fe = S.cidErr = ''; S.devErr = false;
      if (g.pick === 'one' && !g.got && g.cids.length > 1 && !S.cid) { S.cidErr = 'Bạn chọn một khóa trước nhé.'; redraw(); return; }
      if (!ph) { S.fe = 'Số điện thoại cần 10 số, bắt đầu bằng 0.'; redraw(); return; }
      const pr = F.send('act', { code, phone: ph, cid: S.cid, dev: F.dev() }).then((r) => {
        if (r.g) S.g = r.g;
        if (r.ok) { const pf = A.store.get().profile; if (pf && !pf.phone) pf.phone = ph; F.apply(r.g); scrollTo(0, 0); }
        else if (r.error === 'phone') S.fe = F.tx('errPhone', V(S.g)); else if (r.error === 'devs') S.devErr = true; else if (!/^(off|exp)$/.test(r.error)) A.toast(F.tx(r.error === 'old' ? 'errOld' : 'errNet'), { type: 'err' });
        redraw();
      }); A.busyBtn(pr, document.querySelector('[data-afiform="act"] button'));
    };
    const body = () => {
      if (!code) return openForm(typedErr);
      const g = S.g, R = mineOn();
      if (!g) return S.err === 'code' ? openForm(F.tx('errCode')) : S.err ? netBox(S.err, 'reload') : spin('Đang mở suất của bạn…');
      if (R && R.paid && g.st === 'exp') return doneCard(g); /* đã trả tiền, máy chủ chưa nhận được báo */
      if (g.st === 'off' || g.st === 'exp') return `<div class="card empty afi-box">${A.cam('sad', 88)}<h2>${g.st === 'off' ? 'Suất đã thu hồi' : 'Mã đã hết hạn'}</h2><p class="muted">${T(g.st === 'off' ? 'errOff' : 'errExp', V(g))}</p></div>`;
      if (R && !G0()) return R.paid || g.pct >= 100 ? doneCard(g) : payCard(g);
      return offer(g);
    };
    return {
      title: F.tx('title'), edit: () => '#/tai-tro-duong-dan',
      html: () => `<div class="afi-pg stack">${code ? '' : A.pageHead({ title: T('title'), sub: T('sub') })}${body()}${contact()}${code ? '' : `<p class="afi-lead"><a href="${A.url.afiLead()}">${T('leadLink')}</a></p>`}</div>`,
      afiSubmit(m) {
        if (m === 'act') return act();
        const c = F.codeOf((document.getElementById('afi-code') || {}).value); if (c.length !== 8) { typed = (document.getElementById('afi-code') || {}).value; typedErr = 'Mã gồm TV- và 8 ký tự.'; redraw(); return; }
        if (c === code) { load(); redraw(); return; } location.hash = A.url.afi(c); },
      onInput(e) { const k = e.target.dataset.afii; if (k === 'code') { typed = e.target.value; } if (k === 'phone') S.phone = e.target.value; },
      onChange(e) { if (e.target.name === 'afi-cid') { S.cid = e.target.value; S.cidErr = ''; return true; } },
      onClick(b) { const k = b.dataset.afi; if (k === 'reload') { S.g = null; load(); return true; } if (k === 'pay') { const g = S.g; A.checkout({ items: (g.got || g.cids).filter((id) => { const c = A.findCourse(id); return c && A.afiPlans(c).some((p) => p.afi === code); }).map((cid) => ({ cid, plan: 'afi:' + code })) }); } }
    };
  };

  /* ---------- Trưởng nhóm ---------- */
  const TK = 'itts-afi-tok';
  const L = { d: null, err: '', busy: false, prog: '', how: 'one', n: '', ph: '', bulk: '', fe: '', added: null, bad: [], f: 'all', q: '' };
  const tok = () => localStorage.getItem(TK) || '';
  const ST = { 'new': ['amb', 'Chưa kích hoạt'], claim: ['blu', 'Chờ thanh toán'], act: ['grn', 'Đã kích hoạt'], off: ['gray', 'Đã thu hồi'], exp: ['gray', 'Hết hạn mã'] };
  const FIL = [['all', 'Tất cả'], ['wait', 'Chưa kích hoạt'], ['act', 'Đã kích hoạt'], ['end', 'Thu hồi, hết hạn']];
  const inF = (g, f) => f === 'all' || (f === 'wait' ? g.st === 'new' || g.st === 'claim' : f === 'act' ? g.st === 'act' : g.st === 'off' || g.st === 'exp');
  const lead = (act, p) => { L.busy = true; return F.send(act, Object.assign({ tok: tok() }, p || {})).then((r) => { L.busy = false;
    if (r.ok) { L.d = r; L.err = ''; } else if (/^(tok|locked|ended)$/.test(r.error)) { L.d = null; L.err = r.error; } else if (/^(net|old)$/.test(r.error) && !L.d) L.err = r.error; return r; }); };
  /* Danh sách dán: mỗi dòng một người, tên và số điện thoại theo thứ tự nào cũng được, ngăn bằng phẩy, tab, gạch hay khoảng trắng */
  const parse = (t) => String(t || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean).map((s) => { const m = s.match(/(\+?\d[\d .\-]{7,}\d)/), ph = m ? phoneOk(m[1]) : ''; return { raw: s, ph: ph || (m ? m[1] : ''), good: !!ph, n: (m ? s.replace(m[1], ' ') : s).replace(/^\s*\d{1,3}[.)]\s+/, '').replace(/[\t,;|]+/g, ' ').replace(/^[\s\-–]+|[\s\-–]+$/g, '').replace(/\s{2,}/g, ' ') }; });
  A.afi.parseList = parse;
  A.views.afiLead = () => {
    if (F.cfg().on === false) return offPage();
    if (tok() && !L.busy) lead('me').then(redraw);
    const errT = { tok: 'errTok', locked: 'errLocked', ended: 'errEnded' };
    const login = () => `${A.pageHead({ title: T('leadTitle'), sub: T('leadSub') })}<form class="card pad stack afi-box" data-afiform="tok"><div class="field${errT[L.err] ? ' er-bad' : ''}"><label for="afi-tok">${T('leadTok')}</label><input id="afi-tok" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="TN-XXXX-XXXX-XXXX" value="${esc(L.try || '')}">${errT[L.err] ? `<p class="er-err" role="alert">${T(errT[L.err])}</p>` : ''}</div><button type="submit" class="btn b-r">${T('leadBtn')}</button><p class="muted afi-help">${T('leadHelp')}</p></form>`;
    const cur = () => { const P = L.d.progs; return P.find((p) => p.id === L.prog) || P.find((p) => !p.shut && p.left > 0) || P[0]; };
    const progCard = (p, on, many) => `<${many ? 'button type="button" role="radio" aria-checked="' + on + '" data-afiprog="' + esc(p.id) + '"' : 'div'} class="card pad afi-prog${on && many ? ' on' : ''}"><span class="afi-ph"><b>${esc(p.name)}</b>${p.shut ? '<span class="tag er-t-gray">Tạm dừng</span>' : ''}</span>
      <span class="muted">Tài trợ ${p.pct}% · ${esc(p.pick === 'one' ? 'chọn 1 trong ' + p.cids.length + ' khóa' : F.names(p.cids))} · ${p.months} tháng${p.to ? ' · đến ' + esc(p.to.split('-').reverse().join('/')) : ''}</span>
      <span class="afi-left"><b>${p.left}</b> suất còn lại<small>đã cấp ${p.used}/${p.cap}</small></span><span class="bar" aria-hidden="true"><i style="width:${Math.min(100, Math.round(p.used / Math.max(1, p.cap) * 100))}%"></i></span></${many ? 'button' : 'div'}>`;
    const giveBox = (p) => {
      if (p.shut) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>${esc(p.shut)} Các suất đã cấp vẫn dùng bình thường.</p></div>`;
      if (!p.left) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.info(20)}</span><p>Bạn đã dùng hết suất của chương trình này. Thu hồi suất chưa kích hoạt để cấp cho người khác, hoặc liên hệ trung tâm để xin thêm.</p></div>`;
      const n = parse(L.bulk).length;
      return `<form class="card pad stack" data-afiform="give"><div class="row afi-gh"><h2 class="afi-t">Cấp suất cho thành viên</h2><div class="sh-seg" role="radiogroup" aria-label="Cách nhập">${[['one', 'Một người'], ['many', 'Nhiều người']].map(([k, t]) => `<button type="button" role="radio" aria-checked="${L.how === k}" data-afihow="${k}">${t}</button>`).join('')}</div></div>
        ${L.how === 'one' ? `<div class="afi-two"><div class="field"><label for="afi-n">Họ tên thành viên</label><input id="afi-n" data-afii="n" autocomplete="off" value="${esc(L.n)}"></div><div class="field"><label for="afi-p">Số điện thoại</label><input id="afi-p" type="tel" inputmode="tel" data-afii="ph" autocomplete="off" value="${esc(L.ph)}"></div></div>`
          : `<div class="field"><label for="afi-b">Dán danh sách, mỗi dòng một người: họ tên, số điện thoại</label><textarea id="afi-b" data-afii="bulk" rows="6" placeholder="Nguyễn Văn An, 0901234567&#10;Trần Thị Bình, 0912345678">${esc(L.bulk)}</textarea><p class="muted afi-help" id="afi-cnt">${n ? n + ' người trong danh sách, còn ' + p.left + ' suất' : 'Chép thẳng từ Excel cũng được. Mỗi lần tối đa ' + (L.d.batch || 50) + ' người.'}</p></div>`}
        ${L.fe ? `<p class="er-err" role="alert">${esc(L.fe)}</p>` : ''}<button type="submit" class="btn b-r afi-go">Cấp suất</button><p class="muted afi-help">${T('consent')}</p></form>`;
    };
    const result = () => {
      if (!L.added) return ''; const G = L.d.grants.filter((g) => L.added.includes(g.id));
      return `<section class="card pad stack afi-res" role="status"><div class="row afi-gh"><h2 class="afi-t">${G.length ? `Đã cấp ${G.length} suất` : 'Chưa cấp được suất nào'}</h2><button type="button" class="ib" data-afi="closeres" aria-label="Đóng">${icon.x(18)}</button></div>
        ${G.length ? `<p class="muted">${G.length > 1 ? 'Chép và gửi riêng cho từng người. Mỗi mã chỉ dùng cho đúng người đó.' : 'Chép lời nhắn kèm link và mã rồi gửi cho thành viên.'}</p>${G.length > 1 ? `<ul class="afi-new">${G.map((g) => `<li><span><b>${esc(g.n)}</b><small>${esc(g.ph)}</small></span><button type="button" class="btn btn-sm b-o" data-aficopy="${esc(g.id)}">${icon.copy(15)} Chép lời nhắn</button></li>`).join('')}</ul><div><button type="button" class="btn btn-sm b-link" data-afi="copyall">Chép cả ${G.length} lời nhắn để tự tách ra gửi</button></div>` : `<div><button type="button" class="btn b-r" data-afi="copyall">${icon.copy(16)} Chép lời nhắn</button></div>`}` : ''}
        ${L.bad.length ? `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.alert(20)}</span><p><b>${L.bad.length} dòng chưa cấp:</b> ${L.bad.map((x) => esc((x.n || x.ph || 'dòng trống') + ' (' + x.why.toLowerCase() + ')')).join('; ')}</p></div>` : ''}</section>`;
    };
    const rows = (g) => { const [tone, name] = ST[g.st] || ST.new, pr = L.d.progs.find((p) => p.id === g.p);
      return `<li class="afi-r"><div class="afi-rn"><b>${esc(g.n)}</b><small>${esc(g.ph)} · ${F.show(g.c)}</small></div><div class="afi-rs"><span class="tag er-t-${tone}">${name}</span><small>${esc(g.st === 'act' ? 'từ ' + F.dmy(g.paidAt || g.actAt) : g.st === 'off' ? F.dmy(g.offAt) : g.until ? (g.st === 'exp' ? 'hết hạn ' : 'dùng trước ') + F.dmy(g.until) : 'cấp ' + F.dmy(g.at))}${L.d.progs.length > 1 && pr ? ' · ' + esc(pr.name) : ''}</small></div>
        <div class="afi-ra">${g.st === 'new' || g.st === 'claim' ? `<button type="button" class="btn btn-sm b-o" data-aficopy="${esc(g.id)}">${icon.copy(15)} Lời nhắn</button>` : ''}${g.st === 'new' ? `<button type="button" class="btn btn-sm b-link" data-afidrop="${esc(g.id)}" aria-label="Thu hồi suất của ${esc(g.n)}">Thu hồi</button>` : ''}</div></li>`; };
    const list = () => {
      const all = L.d.grants, nq = L.q.trim().toLowerCase(), M = all.filter((g) => inF(g, L.f) && (!nq || (g.n + ' ' + g.ph + ' ' + F.show(g.c)).toLowerCase().includes(nq))), P = A.pager('afi-mem', M, { key: L.f + '|' + nq });
      return `<section class="stack"><div class="sec-h"><h2>Thành viên đã cấp</h2></div>${all.length ? `<div class="afi-tools"><div class="filters" data-nosnap role="group" aria-label="Lọc theo trạng thái">${FIL.map(([k, t]) => `<button type="button" aria-pressed="${L.f === k}" data-afif="${k}">${t} <small>${all.filter((g) => inF(g, k)).length}</small></button>`).join('')}</div><div class="field afi-q"><label class="vh" for="afi-q">Tìm thành viên</label><input id="afi-q" type="search" data-afii="q" placeholder="Tìm tên, số điện thoại, mã" value="${esc(L.q)}"></div></div>
        <div id="afi-ls"><ul class="card afi-rows" data-pgl="afi-mem">${P.rows.map(rows).join('') || '<li class="afi-none muted">Không có thành viên nào khớp.</li>'}</ul>${P.html}</div>` : `<div class="card empty">${A.cam('hi', 72)}<p class="muted">Chưa cấp suất nào. Nhập họ tên và số điện thoại thành viên ở trên, app tạo mã riêng cho từng người để bạn gửi đi.</p></div>`}</section>`;
    };
    const home = () => { const d = L.d, p = d.progs.length ? cur() : null;
      return `${A.pageHead({ title: esc(d.me.club), sub: `Trưởng nhóm ${esc(d.me.name)}${d.me.until ? ' · quyền cấp suất đến ' + esc(d.me.until.split('-').reverse().join('/')) : ''}`, aside: '<button type="button" class="btn btn-sm b-o" data-afi="out">Thoát</button>' })}
        ${p ? `<div class="afi-progs"${d.progs.length > 1 ? ' role="radiogroup" aria-label="Chọn chương trình"' : ''}>${d.progs.map((x) => progCard(x, x.id === p.id, d.progs.length > 1)).join('')}</div>${result()}${giveBox(p)}` : `<div class="card empty">${A.cam('think', 72)}<p class="muted">Bạn chưa được giao suất ở chương trình nào. Liên hệ trung tâm để nhận suất nhé.</p></div>`}${list()}`; };
    const give = () => {
      const p = cur(), M = L.how === 'one' ? [{ n: L.n.trim(), ph: L.ph, good: !!phoneOk(L.ph) }] : parse(L.bulk); L.fe = '';
      if (!M.length) L.fe = 'Dán danh sách thành viên trước nhé.';
      else if (L.how === 'one' && M[0].n.length < 2) L.fe = 'Nhập họ tên thành viên.';
      else if (L.how === 'one' && !M[0].good) L.fe = 'Số điện thoại cần 10 số, bắt đầu bằng 0.';
      else if (M.length > (L.d.batch || 50)) L.fe = `Danh sách có ${M.length} người, mỗi lần cấp tối đa ${L.d.batch || 50} người. Bạn chia làm nhiều lần nhé.`;
      if (L.fe) { redraw(); return; }
      A.busyBtn(lead('give', { prog: p.id, list: M.map((m) => ({ n: m.n, ph: m.ph })) }).then((r) => {
        if (!r.ok) { if (L.d) L.fe = /\s/.test(r.error) ? r.error : F.tx(r.error === 'old' ? 'errOld' : 'errNet'); redraw(); return; }
        L.added = r.added; L.bad = r.bad || []; L.n = L.ph = ''; L.bulk = L.how === 'many' ? L.bad.map((x) => [x.n, x.ph].filter(Boolean).join(', ')).join('\n') : ''; L.f = 'all'; L.q = ''; redraw();
        const el = document.querySelector('.afi-res'); if (el) el.scrollIntoView({ block: 'center' });
      }), document.querySelector('.afi-go'));
    };
    const msg = (g) => F.message(g, L.d.me.club);
    return {
      title: F.tx('leadTitle'), edit: () => '#/tai-tro-duong-dan', soft: true,
      html: () => `<div class="afi-pg stack${L.d ? ' wide' : ''}">${!tok() || errT[L.err] ? login() + contact() : L.d ? home() : L.err ? netBox(L.err, 'reload') : spin('Đang mở trang của bạn…')}</div>`,
      afiSubmit(m, form) { if (m === 'give') return give();
        const v = String((document.getElementById('afi-tok') || {}).value || '').trim().toUpperCase(); L.try = v; localStorage.setItem(TK, v); L.err = ''; L.d = null;
        A.busyBtn(lead('me').then(() => { if (/^(tok|locked|ended)$/.test(L.err)) localStorage.removeItem(TK); else L.try = ''; redraw(); }), form.querySelector('button')); },
      onInput(e) { const k = e.target.dataset.afii; if (!k) return; L[k] = e.target.value;
        if (k === 'bulk') { const n = parse(L.bulk).length, el = document.getElementById('afi-cnt'); if (el) el.textContent = n ? n + ' người trong danh sách, còn ' + cur().left + ' suất' : 'Chép thẳng từ Excel cũng được.'; }
        if (k === 'q') { const el = document.getElementById('afi-ls'), t = document.createElement('div'); t.innerHTML = list(); const n = t.querySelector('#afi-ls'); if (el && n) el.innerHTML = n.innerHTML; } },
      onClick(b) {
        const k = b.dataset.afi, find = (id) => L.d.grants.find((g) => g.id === id);
        if (k === 'reload') { L.err = ''; lead('me').then(redraw); return true; }
        if (k === 'out') { localStorage.removeItem(TK); Object.assign(L, { d: null, err: '', added: null, bad: [], bulk: '', n: '', ph: '', fe: '', q: '', f: 'all', prog: '' }); return true; }
        if (k === 'closeres') { L.added = null; L.bad = []; return true; }
        if (k === 'copyall') { const G = L.d.grants.filter((g) => L.added.includes(g.id)); F.copy(G.map(msg).join('\n\n----------\n\n'), G.length > 1 ? 'Đã chép ' + G.length + ' lời nhắn' : 'Đã chép lời nhắn, dán vào Zalo để gửi'); return; }
        if (b.dataset.aficopy) { const g = find(b.dataset.aficopy); F.copy(msg(g), 'Đã chép lời nhắn cho ' + g.n); return; }
        if (b.dataset.afiprog) { L.prog = b.dataset.afiprog; L.fe = ''; return true; }
        if (b.dataset.afihow) { L.how = b.dataset.afihow; L.fe = ''; return true; }
        if (b.dataset.afif) { L.f = b.dataset.afif; return true; }
        if (b.dataset.afidrop) { const g = find(b.dataset.afidrop); A.dialog({ title: 'Thu hồi suất này?', html: `<p class="muted">Mã của ${esc(g.n)} sẽ hết dùng, bạn được trả lại 1 suất để cấp cho người khác.</p>`, ok: 'Thu hồi', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; lead('drop', { id: g.id }).then((r) => { A.toast(r.ok ? 'Đã thu hồi suất của ' + g.n : /\s/.test(r.error) ? r.error : F.tx('errNet'), r.ok ? 'ok' : 'err'); redraw(); }); }); }
      }
    };
  };
})(window.App);
