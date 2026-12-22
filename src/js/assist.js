/* Khung chat của Trợ lý bé: bấm bé nổi (tutor.js) là mở. Trả lời ngay trên máy từ Thư viện kiến thức (assist-kb.js), hiểu câu hỏi ở assist-core.js, chữ ở A.ASSIST (data/assist.js).
   Chắc thì trả lời kèm nút tới đúng chỗ; gần đúng thì đưa 2 đến 3 câu để chọn; còn lại chuyển người thật (tư vấn viên Zalo, Mentor cho câu về bài học) kèm sẵn câu hỏi.
   Câu chưa trả lời được: A.assistMiss ghi lại (đã che số điện thoại, email, không kèm tên) để admin bổ sung. */
(function (A) {
  const { esc } = A, C = A.assistCore, S = () => A.ASSIST || {}, T = (k) => String((S().text || {})[k] || '').replace(/\{be\}/g, A.bName ? A.bName() : 'Bé Cam');
  const guest = () => !!(A.auth && A.auth.guest), list = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
  let idx = null, last = '';
  const I = () => idx || (idx = C.index(A.assistKB()));
  const byId = (id) => { const d = I().D.find((x) => x.e.id === id); return d ? d.e : null; };
  A.assistReset = () => { idx = null; last = ''; };
  const fromKB = (e) => { last = e.id; if (e.my) return Object.assign({ go: e.go }, A.assistMine(e.my), { id: e.id }); return { text: e.x, go: (e.go || []).concat(e.human && !(e.go || []).includes('zalo') ? ['zalo'] : []), id: e.id, human: e.human }; };
  /* Kỳ thi của người hỏi khi chỉ có đúng một (gói đã mua, hoặc kỳ thi khách đang xem) */
  const mine = () => { try { const X = guest() ? [] : [...new Set(A.units().map((u) => (A.findCourse(u.cid) || {}).exam).filter(Boolean))]; return X.length === 1 ? X[0] : ''; } catch (x) { return ''; } };
  const HELLO = /^(hi|hii|hello|helo|hey|chao|xin chao|alo|be oi|hi be|chao be|chao ban|con be oi|be yeu)( (be|cam|dao|dau|ban|ad|shop|a|oi|nha))*$/, BYE = /^(cam on|thank|thanks|thank you|ok|oke|okie|okay|da|uh|vang|tks|hieu roi)( (ban|be|nha|nhe|a|nhieu|cam|dao|dau|ad|you|on))*$/;

  /* Câu hỏi → câu trả lời (không ghi, không vẽ): { text, go, id } | { pick } | { kind: 'bai' | 'nguoi' | 'khong' } */
  A.assistReply = (q) => {
    const P = C.norm(q), X = A.examList(); if (HELLO.test(P)) return { text: T('hello'), kind: 'chao' }; if (BYE.test(P)) return { text: T('bye'), kind: 'chao' };
    /* Chỉ nói tên kỳ thi ("còn aptis thì sao"): nối theo câu vừa hỏi */
    const tk = C.toks(q).filter((w) => w !== 'nao' && w !== 'sao'), only = tk.length === 1 && X.find((e) => e.toLowerCase() === tk[0]);
    if (only) { const m = last.match(/^(gia|lo-trinh|de|kho-de)-/), e = byId((m ? m[1] : last === 'hoc-phi' ? 'gia' : 'lo-trinh') + '-' + tk[0]); if (e && (m || last === 'hoc-phi')) return fromKB(e); return { pick: ['lo-trinh', 'gia', 'de'].map((x) => x + '-' + tk[0]).filter(byId), text: T('maybe') }; }
    if (A.monthsOn()) { const p = C.priceAsk(q, X, A.goalMonthMax(A.GOAL)); if (p) { const ex = p.exam || mine(); last = ex ? 'gia-' + ex.toLowerCase() : 'hoc-phi'; return { text: (p.over ? T('tooLong').replace('{thangMax}', p.n) + ' ' : '') + A.assistPrice(ex, p.n), go: ['gia', 'hoc-thu'], id: last }; } }
    const d = C.decide(I(), q, mine(), S().block);
    if (d.do === 'tl') return fromKB(d.e);
    if (d.do === 'chon') return { pick: d.L.map((e) => e.id), text: T('maybe') };
    if (d.do === 'bai') return { kind: 'bai', text: T(guest() ? 'lessonGuest' : 'lesson'), go: guest() ? ['hoc-thu', 'zalo'] : ['mentor', 'zalo'] };
    if (d.do === 'ngoai') return { kind: 'ngoai', text: T('out'), pick: list(S()[guest() ? 'chipsGuest' : 'chipsOwn']).filter(byId).slice(0, 3), soft: 1 };
    return { kind: d.do, text: T(d.do === 'nguoi' ? 'care' : 'unsure'), go: ['zalo'] };
  };

  /* ---- Câu chưa trả lời được: giữ trên máy (admin cùng máy thấy ngay) và gửi máy chủ Hỏi Mentor nếu máy chủ đã có hoi.gs ---- */
  const MK = 'itts-as-miss';
  A.assistMisses = () => { try { const v = JSON.parse(localStorage.getItem(MK) || '[]'); return Array.isArray(v) ? v.filter((x) => x && x.q) : []; } catch (x) { return []; } };
  A.assistMissSave = (L) => { try { localStorage.setItem(MK, JSON.stringify(L.slice(-200))); } catch (x) { /* đầy bộ nhớ */ } };
  A.assistMiss = (q, why, id) => {
    const t = C.mask(q).slice(0, 300), v = A.curView && A.curView(), o = { id: 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: Date.now(), q: t, why, a: id || '', who: guest() ? 'Khách' : 'Học viên', page: String((v && v.title) || '').slice(0, 80) };
    if (!t) return; const L = A.assistMisses(), same = L.find((x) => C.norm(x.q) === C.norm(t) && x.why === why); if (same) { same.n = (same.n || 1) + 1; same.at = o.at; } else L.push(o); A.assistMissSave(L);
    const u = !(A.auth && A.auth.sample) && A.hw && A.hw.api ? A.hw.api() : ''; if (!u) return; /* tài khoản mẫu: không gửi */
    fetch(u, { method: 'POST', body: new URLSearchParams({ action: 'mentor_hoi_add', o: JSON.stringify(o) }) }).catch(() => {});
  };
  if (window.ITTS_ADMIN) return;

  let el = null, L = [], back = null, key = '', busy = 0;
  const KEY = () => 'itts-as-chat-' + (guest() ? 'khach' : (A.auth && A.auth.who) || '');
  const save = () => { try { sessionStorage.setItem(key, JSON.stringify(L.slice(-40))); } catch (x) { /* bỏ qua */ } };
  const examNow = () => ['exam', 'mockTest'].includes(A.routeArea(location.hash));
  const phone = () => matchMedia('(max-width: 759px)').matches;
  const ask = (q, e) => {
    q = String(q || '').replace(/\s+/g, ' ').trim().slice(0, 300); if (!q || busy) return; L.push({ me: 1, t: q });
    const r = e ? fromKB(e) : A.assistReply(q); if (r.kind === 'khong' || r.kind === 'nguoi') A.assistMiss(q, r.kind);
    /* Một nhịp chờ ngắn để người đọc thấy bé vừa trả lời câu mới */
    busy = setTimeout(() => { busy = 0; L.push({ t: r.text, go: r.go || [], link: r.link, pick: r.pick, soft: r.soft, id: r.id, q }); save(); paint(); }, 350); paint();
  };

  const goBtn = (g) => {
    if (g === '!login') return `<button class="btn b-o btn-sm" data-as="login">Đăng nhập</button>`;
    if (g[0] === '#') return `<a class="btn b-o btn-sm" data-as="nav" href="#/so-tay/${esc(g.slice(1))}">Xem hướng dẫn có hình</a>`;
    if (g[0] === '@') return guest() || g.slice(1) === location.hash ? '' : `<a class="btn b-o btn-sm" data-as="nav" href="${esc(g.slice(1))}">Mở trang này</a>`;
    const G = A.assistGo()[g]; if (!G || (guest() && G[2] === 'login')) return '';
    if (G[1][0] === '!') return `<button class="btn b-o btn-sm" data-as="${G[1].slice(1)}">${esc(G[0])}</button>`;
    const h = guest() && G[2] ? G[2] : G[1]; return h === (location.hash || '#/') ? '' : `<a class="btn b-o btn-sm" data-as="nav" href="${h}">${esc(G[0])}</a>`;
  };
  const chip = (id) => { const e = byId(id); return e ? `<button class="as-chip" data-as="chip" data-id="${esc(id)}">${esc(e.t)}</button>` : ''; };
  const msg = (m, i) => {
    if (m.me) return `<div class="as-m as-me"><p>${esc(m.t)}</p></div>`;
    const B = [m.link ? `<a class="btn b-r btn-sm" data-as="nav" href="${esc(m.link[1])}">${esc(m.link[0])}</a>` : ''].concat((m.go || []).map(goBtn)).filter(Boolean).slice(0, 2).join('');
    return `<div class="as-m"><p>${esc(m.t)}</p>${m.pick ? `<div class="as-chips">${m.pick.map(chip).join('')}${m.soft ? '' : `<button class="as-chip as-no" data-as="none" data-i="${i}">${esc(T('maybeNo'))}</button>`}</div>` : ''}${B ? `<div class="as-go">${B}</div>` : ''}${m.id && i === L.length - 1 ? `<button class="as-bad" data-as="bad" data-i="${i}">${esc(T('bad'))}</button>` : ''}</div>`;
  };
  const chips = () => { const h = location.hash, seg = /\/buoi-/.test(h) ? 'buoi' : (h.match(/^#\/([\w-]+)/) || [])[1], at = (S().chipsAt || {})[seg]; if (examNow()) return list(S().chipsExam); if (at) return list(at).filter((id) => !guest() || !(byId(id) || {}).my); return list(guest() ? S().chipsGuest : A.units().length ? S().chipsOwn : S().chipsNew); };
  const paint = () => {
    if (!el) return; const ex = examNow(), box = el.querySelector('.as-log');
    box.innerHTML = `<div class="as-m"><p>${esc(T(ex ? 'exam' : guest() ? 'hiGuest' : 'hi'))}</p></div>${L.length && !ex ? '' : `<div class="as-chips">${chips().slice(0, 4).map(chip).join('')}</div>`}` + L.map(msg).join('') + (busy ? '<div class="as-m as-wait" aria-hidden="true"><p><i></i><i></i><i></i></p></div>' : '');
    el.classList.toggle('as-ex', ex); el.querySelector('.as-new').hidden = !L.length;
    /* Cuộn sao cho câu vừa hỏi nằm trên cùng, đọc câu trả lời từ đầu */
    const me = box.querySelectorAll('.as-me'), m = me[me.length - 1]; box.scrollTop = m ? Math.max(0, m.offsetTop - 12) : 0;
  };
  const fit = (t) => { t.style.height = 'auto'; t.style.height = Math.min(110, t.scrollHeight + 2) + 'px'; };
  const kbd = () => { if (!el || !window.visualViewport) return; const v = visualViewport, h = Math.max(0, innerHeight - v.height - v.offsetTop); el.style.setProperty('--as-kb', (h > 80 ? Math.round(h) : 0) + 'px'); };
  const shut = () => { if (!el) return; clearTimeout(busy); busy = 0; el.remove(); el = null; document.documentElement.classList.remove('as-open'); const b = back; back = null; if (b && b.isConnected) try { b.focus({ preventScroll: true }); } catch (x) { /* bỏ qua */ } };
  const zalo = () => { const Q = [...new Set(L.filter((m) => m.me).slice(-3).map((m) => m.t.slice(0, 200)))], ex = guest() ? '' : mine(); if (phone()) shut(); A.zaloGo('Hỏi tư vấn', (Q.length ? Q.map((t) => 'Mình muốn hỏi: ' + t) : ['Mình cần tư vấn về khóa học.']).concat(ex ? ['Đang học: ' + ex] : [])); };
  A.assistClose = shut;
  A.assistOpen = (q) => {
    if (S().on === false) return; if (el) { if (q) ask(q); return; }
    back = document.activeElement; A.assistReset(); key = KEY(); try { L = JSON.parse(sessionStorage.getItem(key)) || []; } catch (x) { L = []; }
    el = document.createElement('div'); el.className = 'as-back';
    el.innerHTML = `<section class="as-box" role="dialog" aria-label="${esc(T('title'))}">
      <header class="as-head"><span class="as-av">${A.cam('hi', 40)}</span><div><b>${esc(T('title'))}</b><small>${esc(T('sub'))}</small></div>
        <button class="as-ic as-new" data-as="new" aria-label="${esc(T('again'))}" title="${esc(T('again'))}">${A.icon.redo(18)}</button><button class="as-ic" data-as="x" aria-label="Đóng">${A.icon.x(20)}</button></header>
      <div class="as-log" role="log" aria-live="polite" tabindex="0"></div>
      <form class="as-form"><textarea rows="1" maxlength="300" enterkeyhint="send" placeholder="${esc(T('ph'))}" aria-label="${esc(T('ph'))}"></textarea><button class="as-send" type="submit" aria-label="${esc(T('send'))}">${A.icon.next(20)}</button></form>
      <footer class="as-foot"><small>${esc(T('note'))}</small><button data-as="zalo">${A.icon.chat(16)}${esc(T('human'))}</button></footer></section>`;
    document.body.appendChild(el); document.documentElement.classList.add('as-open'); kbd(); paint();
    const t = el.querySelector('textarea');
    el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const v = t.value; if (busy || !v.trim()) return; t.value = ''; fit(t); ask(v); });
    t.addEventListener('input', () => fit(t)); t.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); el.querySelector('form').requestSubmit(); } });
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } });
    el.addEventListener('click', (e) => {
      if (e.target === el) return shut(); const b = e.target.closest('[data-as]'); if (!b) return; const k = b.dataset.as, m = L[+b.dataset.i];
      if (k === 'x') shut(); else if (k === 'new') { L = []; last = ''; save(); paint(); } else if (k === 'zalo') zalo();
      else if (k === 'chip') { const it = byId(b.dataset.id); if (it) ask(it.t, it); }
      else if (k === 'nav') { if (phone()) shut(); }
      else if (k === 'login') { shut(); A.loginDlg('', 'login'); }
      else if (k === 'shop-mentor') { shut(); A.showShop('mentor'); }
      else if (k === 'mentor') { const Q = L.filter((x) => x.me).slice(-1)[0], v = A.curView && A.curView(); shut(); A.mentorAsk({ where: A.mq.tx('fabWhere', { page: (v && v.title) || '' }), title: A.mq.tx('fabTitle'), q: Q ? Q.t : '' }); }
      else if (k === 'none' && m) { A.assistMiss(m.q, 'chon', (m.pick || []).join(',')); m.pick = null; m.t = T('unsure'); m.go = ['zalo']; save(); paint(); }
      else if (k === 'bad' && m) { A.assistMiss(m.q, 'sai', m.id); m.id = ''; L.push({ t: T('badDone'), go: ['zalo'].concat(guest() ? [] : ['mentor']) }); save(); paint(); const x = el.querySelector('.as-log'); x.scrollTop = x.scrollHeight; }
    });
    if (phone()) el.querySelector('.as-log').focus({ preventScroll: true }); else if (!examNow()) t.focus({ preventScroll: true });
    if (q) ask(q);
  };
  if (window.visualViewport) { visualViewport.addEventListener('resize', kbd); visualViewport.addEventListener('scroll', kbd); }
  window.addEventListener('hashchange', () => { if (!el) return; if (phone()) shut(); else { L.length ? el.classList.toggle('as-ex', examNow()) : paint(); if (examNow()) paint(); } });
})(window.App);
