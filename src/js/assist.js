/* Khung chat của Trợ lý bé: bấm bé nổi (tutor.js) là mở. Trả lời ngay trên máy từ Thư viện kiến thức (assist-kb.js), hiểu câu hỏi ở assist-core.js, chữ ở A.ASSIST (data/assist.js).
   Chắc thì trả lời kèm nút tới đúng chỗ; gần đúng thì đưa 2 đến 3 câu để chọn; còn lại chuyển người thật (tư vấn viên Zalo, Mentor cho câu về bài học) kèm sẵn câu hỏi.
   Câu chưa trả lời được: A.assistMiss ghi lại (đã che số điện thoại, email, không kèm tên) để admin bổ sung. */
(function (A) {
  const { esc } = A, C = A.assistCore, S = () => A.ASSIST || {}, T = (k) => String((S().text || {})[k] || '').replace(/\{be\}/g, A.bName ? A.bName() : 'Bé Cam');
  const guest = () => !!(A.auth && A.auth.guest), list = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
  let idx = null;
  const I = () => idx || (idx = C.index(A.assistKB()));
  const byId = (id) => { const d = I().D.find((x) => x.e.id === id); return d ? d.e : null; };
  A.assistReset = () => { idx = null; };
  const fromKB = (e) => { const o = { id: e.id, eex: e.ex || '', cid: e.cid || '', goal: e.goal || '' }; if (e.my) return Object.assign({ go: e.go }, A.assistMine(e.my), o); return Object.assign({ text: e.x, go: (e.go || []).concat(e.human && !(e.go || []).includes('zalo') ? ['zalo'] : []), human: e.human }, o); };
  /* Kỳ thi của người hỏi khi chỉ có đúng một (gói đã mua, hoặc kỳ thi khách đang xem) */
  const mine = () => { try { const X = guest() ? [] : [...new Set(A.units().map((u) => (A.findCourse(u.cid) || {}).exam).filter(Boolean))]; return X.length === 1 ? X[0] : ''; } catch (x) { return ''; } };
  const HELLO = /^(hi|hii|hello|helo|hey|chao|xin chao|alo|be oi|hi be|chao be|chao ban|con be oi|be yeu)( (be|cam|dao|dau|ban|ad|shop|a|oi|nha))*$/, BYE = /^(cam on|thank|thanks|thank you|ok|oke|okie|okay|da|u|uh|um|uhm|vang|tks|hieu roi|the a|the ha|vay a|vay ha|ra vay)( (ban|be|nha|nhe|a|nhieu|cam|dao|dau|ad|you|on))*$/;

  /* Kỳ thi nhắc trong câu: tên kỳ thi, hoặc mức điểm chỉ TOEIC mới có ("250 lên 450") */
  const named = (q) => { const P = ' ' + C.plain(q) + ' ', X = A.examList(), L = X.filter((e) => P.includes(' ' + e.toLowerCase() + ' ')); return L.length || !X.includes('TOEIC') || !/ (250|450|550|650|750|990) (?!k |nghin |ngan |dong )/.test(P) ? L : ['TOEIC']; };
  /* Đầu ra nhắc trong câu, đúng thang của kỳ thi đó */
  const goalOf = (q, ex) => { if (!ex || !A.goalState) return ''; const P = ' ' + C.plain(q) + ' ', L = A.goalState.goals(ex).map((x) => String(x[0])).filter((v) => P.includes(' ' + v.toLowerCase() + ' ')); return L.length ? L[L.length - 1] : ''; };
  /* Câu chung (học phí, học thử) khi đang nói về một kỳ thi: lấy câu của riêng kỳ thi đó */
  const SIB = { 'hoc-phi': 'gia', 'hoc-thu': 'hoc-thu', 'hd-luyen-tap': 'kho-de', 'hd-de-luyen': 'kho-de' }, sib = (e, ex) => (e && ex && SIB[e.id] && byId(SIB[e.id] + '-' + ex.toLowerCase())) || e;

  /* Câu hỏi → câu trả lời (không ghi, không vẽ): { text, go, id } | { pick } | { kind: 'bai' | 'nguoi' | 'khong' }, kèm ex, goal, cid để nút mở đúng chỗ.
     cx = { ex, said, goal, last }: kỳ thi, đầu ra, câu vừa nói tới trong đoạn chat; said = 0 khi kỳ thi chỉ lấy theo trang đang mở (không có thì hiểu câu này đứng riêng) */
  A.assistReply = (q, cx) => {
    cx = cx || {}; const N = named(q), P0 = ' ' + C.plain(q) + ' ', off = !N.length && cx.ex === 'TOEIC' && / (a2|b1|b2) /.test(P0), cex = N.length || off || !A.examList().includes(cx.ex) ? '' : cx.ex; /* hỏi B1, B2 thì không còn nói về TOEIC */
    /* Hỏi về kỳ thi app đang ẩn: nói thẳng app đang luyện kỳ thi nào, không lấy giá, lộ trình của kỳ thi khác trả lời thay. Nhắc kèm kỳ thi đang có (vd xin đổi sang VSTEP) thì trả lời như thường */
    const kin = Object.keys(A.EXAMS || {}).find((e) => A.examOff(e) && P0.includes(' ' + e.toLowerCase() + ' ')); if (kin && !N.length) return { text: T('noExam').replace(/\{kythi\}/g, kin).replace('{dsKyThi}', A.examList().join(', ')), go: ['zalo'], id: 'an-' + kin.toLowerCase(), ex: '', said: false, clr: true, goal: '' };
    const r = reply(q, cx, N, cex), ex = N.length === 1 ? N[0] : N.length ? '' : r.eex || cex, said = N.length === 1 || !!(ex && (cx.said || ex !== cx.ex)); delete r.eex;
    return Object.assign(r, { ex, said, clr: N.length > 1 || off, goal: r.goal || goalOf(q, ex) || (ex && ex === cx.ex ? cx.goal || '' : '') });
  };
  const reply = (q, cx, N, cex) => {
    const P = C.norm(q), X = A.examList(), last = String(cx.last || ''); if (HELLO.test(P)) return { text: T('hello'), kind: 'chao' }; if (BYE.test(P)) return { text: T('bye'), kind: 'chao' };
    /* Chỉ nói tên kỳ thi ("còn aptis thì sao"): nối theo câu vừa hỏi */
    const tk = C.toks(q).filter((w) => w !== 'nao' && w !== 'sao'), only = tk.length === 1 && X.find((e) => e.toLowerCase() === tk[0]);
    if (only) { const m = last.match(/^(gia|lo-trinh|de|kho-de|hoc-thu)-/), k = m ? m[1] : /^hoc-/.test(last) ? SIB[last] : '', e = k && byId(k + '-' + tk[0]); if (e) return fromKB(e); return { pick: ['lo-trinh', 'gia', 'de'].map((x) => x + '-' + tk[0]).filter(byId), text: T('maybe') }; }
    if (A.monthsOn()) {
      const mx = A.goalMonthMax(A.GOAL), more = /^(gia-|hoc-phi)/.test(last) && /\d+ thang|\b(mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi) thang/.test(P) && P.split(' ').length <= 7; /* "3 tháng thì sao?" ngay sau câu về học phí */
      const p = C.priceAsk(q, X, mx) || (more ? C.priceAsk(q + ' giá bao nhiêu', X, mx) : null);
      if (p) { const ex = p.exam || cex || N[0] || mine(), id = ex ? 'gia-' + ex.toLowerCase() : 'hoc-phi'; return { text: (p.over ? T('tooLong').replace('{thangMax}', p.n) + ' ' : '') + A.assistPrice(ex, p.n), go: ['gia', 'hoc-thu'], id, eex: ex }; } }
    /* "cái này bao nhiêu", "giá sao": chỉ hỏi giá, không nói gì khác */
    if (cex && /\b(gia|baonhieu|tien)\b/.test(C.plain(q)) && !C.toks(q).some((w) => !/^(gia|baonhieu|tien|nay|kia|do|cai|khoa|goi|vay|the|la|het)$/.test(w)) && byId('gia-' + cex.toLowerCase())) return fromKB(byId('gia-' + cex.toLowerCase()));
    /* "sao nữa", "còn cái kia thì sao": chưa nói hỏi gì thì hỏi lại, không đẩy sang tư vấn viên */
    if (cex && cx.said && P.split(' ').every((w) => /^(con|cai|kia|nay|do|thi|sao|nua|gi|the|nao|roi|a|vay|khac|la|khong)$/.test(w))) return { kind: 'chao', text: T('more').replace('{ky}', cex), pick: ['gia', 'lo-trinh', 'hoc-thu'].map((x) => x + '-' + cex.toLowerCase()).filter((x) => byId(x) && x !== last), soft: 1 };
    let d = C.decide(I(), q, cex || mine(), S().block);
    /* Đang nói về một kỳ thi mà câu này không nhắc tên: bỏ mục của kỳ thi khác, thử hiểu lại kèm tên kỳ thi đó */
    if (cex) { const other = (e) => e.ex && e.ex !== cex, low = cex.toLowerCase();
      if ((d.do === 'tl' && other(d.e)) || d.do === 'chon' || (d.do === 'khong' && d.s >= .42)) { /* câu gốc phải tự có nghĩa; mơ hồ thì không ghép tên kỳ thi để đoán */ const d2 = C.decide(I(), q + ' ' + low, cex, S().block); if (d2.do === 'tl' && d2.e.ex === cex) d = d2; else if (d.do !== 'chon' && d2.do === 'chon') d = d2; }
      if (d.do === 'tl' && other(d.e)) d = { do: 'khong' };
      if (d.do === 'chon') { const L = [...new Set(d.L.filter((e) => !other(e)).map((e) => sib(e, cex)))]; d = L.length ? { do: 'chon', L } : { do: 'khong' }; }
      if (d.do === 'tl') d = { do: 'tl', e: sib(d.e, cex) }; }
    if (guest() && d.do === 'chon') { const L = d.L.filter((e) => !e.my); d = L.length ? { do: 'chon', L } : { do: 'khong' }; } /* câu riêng của học viên: khách không xem được */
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

  let going = 0, el = null, L = [], back = null, key = '', busy = 0;
  const KEY = () => 'itts-as-chat-' + (guest() ? 'khach' : (A.auth && A.auth.who) || '');
  const save = () => { try { sessionStorage.setItem(key, JSON.stringify(L.slice(-40))); } catch (x) { /* bỏ qua */ } };
  const examNow = () => ['exam', 'mockTest'].includes(A.routeArea(A.loc.hash));
  const phone = () => matchMedia('(max-width: 759px)').matches;
  /* Kỳ thi, đầu ra, chặng đang nói tới: đọc lùi trong đoạn chat, "Xóa đoạn chat" là quên. Nhắc nhiều kỳ thi một lúc thì coi như chưa rõ */
  const ctx = () => { const last = (L.filter((m) => m.id0).pop() || {}).id0 || ''; for (let i = L.length - 1; i >= 0; i--) { const m = L[i]; if (m.me) continue; if (m.clr) return { last, clr: 1 }; if (m.said) return { said: 1, ex: m.ex, goal: m.goal, cid: m.cid, last }; } return { last }; };
  const ask = (q, e) => {
    q = String(q || '').replace(/\s+/g, ' ').trim().slice(0, 300); if (!q || busy) return; L.push({ me: 1, t: q });
    const cx = ctx(); let r; if (!cx.ex && !cx.clr) cx.ex = A.assistExamHere(); /* chưa nhắc kỳ thi nào: theo trang đang mở, để chữ và nút cùng một kỳ thi */
    if (e) { e = sib(e, cx.ex); r = fromKB(e); const ex = r.eex || cx.ex || ''; Object.assign(r, { ex, said: !!r.eex || !!cx.said, goal: r.goal || (ex === cx.ex ? cx.goal : '') }); } else r = A.assistReply(q, cx);
    if (r.kind === 'khong' || r.kind === 'nguoi') A.assistMiss(q, r.kind);
    /* Một nhịp chờ ngắn để người đọc thấy bé vừa trả lời câu mới */
    busy = setTimeout(() => { busy = 0; L.push({ t: r.text, go: r.go || [], link: r.link, pick: r.pick, soft: r.soft, id: r.id, id0: r.id, ex: r.ex, said: r.said, clr: r.clr, goal: r.goal, cid: r.cid, q }); save(); paint(); }, 350); paint();
  };

  const goBtn = (b, i) => (b.g[0] === '!' ? `<button class="btn b-o btn-sm" data-as="login">${esc(b.t)}</button>` : /^!/.test((A.assistGo()[b.g] || [])[1] || '') ? `<button class="btn b-o btn-sm" data-as="${A.assistGo()[b.g][1].slice(1)}">${esc(b.t)}</button>` : `<button class="btn b-o btn-sm" data-as="${b.ask ? 'exam' : 'go'}" data-g="${esc(b.g)}" data-i="${i}">${esc(b.t)}</button>`);
  const chip = (id) => { const e = byId(id); return e ? `<button class="as-chip" data-as="chip" data-id="${esc(id)}">${esc(e.t)}</button>` : ''; };
  const msg = (m, i) => {
    if (m.mark) return '';
    if (m.me) return `<div class="as-m as-me self-end [&_p]:bg-acT [&_p]:text-acI [&_p]:[border-radius:16px_16px_4px_16px] [&_p]:font-medium"><p>${esc(m.t)}</p></div>`;
    const B = [m.link ? `<button class="btn b-r btn-sm" data-as="go" data-g="link" data-i="${i}">${esc(m.link[0])}</button>` : ''].concat(A.assistBtns(m.go, m).map((b) => goBtn(b, i))).filter(Boolean).slice(0, 2).join('');
    return `<div class="as-m"><p>${esc(m.t)}</p>${m.pick ? `<div class="as-chips flex flex-wrap gap-2">${m.pick.map(chip).join('')}${m.soft ? '' : `<button class="as-chip [border-style:dashed] font-medium text-ink2" data-as="none" data-i="${i}">${esc(T('maybeNo'))}</button>`}</div>` : ''}${m.exams ? `<div class="as-chips flex flex-wrap gap-2">${m.exams.map((e) => `<button class="as-chip" data-as="go" data-g="${esc(m.for)}" data-ex="${esc(e)}" data-i="${i}">${esc(e)}</button>`).join('')}</div>` : ''}${B ? `<div class="as-go flex flex-wrap gap-2">${B}</div>` : ''}${m.id && i === L.length - 1 ? `<button class="as-bad" data-as="bad" data-i="${i}">${esc(T('bad'))}</button>` : ''}</div>`;
  };
  const chips = () => { const h = A.loc.hash, seg = /\/buoi-/.test(h) ? 'buoi' : (h.match(/^#\/([\w-]+)/) || [])[1], at = (S().chipsAt || {})[seg]; if (examNow()) return list(S().chipsExam); if (at) return list(at).filter((id) => !guest() || !(byId(id) || {}).my); return list(guest() ? S().chipsGuest : A.units().length ? S().chipsOwn : S().chipsNew); };
  const paint = () => {
    if (!el) return; const ex = examNow(), box = el.querySelector('.as-log');
    box.innerHTML = `<div class="as-m"><p>${esc(T(ex ? 'exam' : guest() ? 'hiGuest' : 'hi'))}</p></div>${L.length && !ex ? '' : `<div class="as-chips flex flex-wrap gap-2">${chips().slice(0, 4).map(chip).join('')}</div>`}` + L.map(msg).join('') + (busy ? '<div class="as-m as-wait [&_p]:flex [&_p]:gap-1.25 [&_p]:px-4 [&_p]:py-3.75" aria-hidden="true"><p><i></i><i></i><i></i></p></div>' : '');
    el.classList.toggle('as-ex', ex); el.querySelector('.as-new').hidden = !L.length;
    /* Cuộn sao cho câu vừa hỏi nằm trên cùng, đọc câu trả lời từ đầu */
    const x = L[L.length - 1], me = box.querySelectorAll('.as-me'), m = me[me.length - 1]; box.scrollTop = x && x.end ? box.scrollHeight : m ? Math.max(0, m.offsetTop - 12) : 0;
  };
  const fit = (t) => { t.style.height = 'auto'; t.style.height = Math.min(110, t.scrollHeight + 4) + 'px'; };
  const kbd = () => { if (!el || !window.visualViewport) return; const v = visualViewport, h = Math.max(0, innerHeight - v.height - v.offsetTop); el.style.setProperty('--as-kb', (h > 80 ? Math.round(h) : 0) + 'px'); };
  /* Bấm nút: mở đúng trang, đúng kỳ thi, rồi bé báo. Điện thoại: khung chat che trang nên thu lại, câu báo hiện ở bong bóng cạnh bé (tutor.js), bấm vào bong bóng là mở lại đoạn chat */
  const open = (g, m, ex) => {
    const o = { ex: ex || m.ex || '', cid: ex && ex !== m.ex ? '' : m.cid || '', goal: ex && ex !== m.ex ? '' : m.goal || '', href: m.link && g === 'link' ? m.link[1] : '' }, ph = phone(), k = key; if (ex) { m.exams = null; m.ex = ex; m.said = true; m.clr = 0; L.push({ me: 1, t: ex }); } save(); if (ph) shut();
    going = 1; A.assistGoTo(g, o).then((r) => {
      if (r.old) return; going = 0; if (r.stay || k !== KEY()) return; const t = A.assistSay(r), z = L[L.length - 1]; if (z && z.end && z.t === t) { if (ph) A.tutorSay(t); return; }
      L.push({ t, end: 1, soft: 1, ex: r.o.ex, said: !!r.o.ex, cid: r.o.cid, goal: r.o.goal, pick: r.ok ? A.assistNext(r, byId, L.map((x) => x.id0).filter(Boolean)) : null, link: !r.ok && g === 'link' && (!r.why || r.why === 'load') ? m.link : undefined, go: r.why === 'login' ? ['!login'] : r.ok || r.why === 'khoa' || g === 'link' ? [] : [g] }); save(); paint(); if (ph) A.tutorSay(t);
    });
  };
  let nha = null; const shut = () => { if (nha) { nha(); nha = null; } if (!el) return; clearTimeout(busy); busy = 0; el.remove(); el = null; document.documentElement.classList.remove('as-open'); const b = back; back = null; if (b && b.isConnected) try { b.focus({ preventScroll: true }); } catch (x) { /* bỏ qua */ } };
  const zalo = () => { const cx = ctx(), c = cx.cid && A.findCourse(cx.cid), Q = [...new Set(L.filter((m) => m.me).slice(-3).map((m) => m.t.slice(0, 200)))], ex = guest() ? '' : mine(); if (phone()) shut(); A.zaloGo(A.uiTx('zmTopic'), [cx.ex ? A.uiTx('zmSee', { khoa: c ? A.assistStage(c.id) : cx.ex + (cx.goal ? ' ' + cx.goal : '') }) : '', ex && ex !== cx.ex ? A.uiTx('zmLearn', { ky: ex }) : ''], '', { quote: Q, ask: Q.length ? A.uiTx('zmAsk') : '', end: Q.length ? A.uiTx('zmAnswer') : '' }); };
  /* Người dùng tự bấm tab kỳ thi trên trang: từ đó đoạn chat nói về kỳ thi vừa chọn (cái mới hơn thắng) */
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-gtex],[data-gexam],[data-gq=exam],[data-gf=exam],.pr-kho [data-ex]'); if (!b || b.closest('.as-box')) return; const v = b.dataset.gtex || b.dataset.gexam || b.dataset.ex || b.dataset.gv;
    if (!el) { key = KEY(); try { L = JSON.parse(sessionStorage.getItem(key)) || []; } catch (x) { L = []; } } if (!L.length) return; const ok = A.examList().includes(v); L.push({ mark: 1, ex: ok ? v : '', said: ok, clr: !ok }); save();
  }, true);
  A.assistClose = shut;
  A.assistOpen = (q) => {
    if (S().on === false) return; if (el) { if (q) ask(q); return; }
    back = document.activeElement; A.assistReset(); key = KEY(); try { L = JSON.parse(sessionStorage.getItem(key)) || []; } catch (x) { L = []; }
    el = document.createElement('div'); el.className = 'as-back';
    el.innerHTML = `<section class="as-box" role="dialog" aria-label="${esc(T('title'))}">
      <header class="as-head flex items-center gap-2.5 pr-2.5 pl-3.5 py-3 bg-acT flex-none [&>div]:flex-1 [&>div]:leading-[1.3] [&_b]:block [&_b]:text-16"><span class="w-11.5 h-11.5 rounded-[50%] bg-card grid place-items-center flex-none">${A.cam('hi', 40)}</span><div><b>${esc(T('title'))}</b><small>${esc(T('sub'))}</small></div>
        <button class="as-ic as-new" data-as="new" aria-label="${esc(T('again'))}" title="${esc(T('again'))}">${A.icon.redo(18)}</button><button class="as-ic" data-as="x" aria-label="Đóng">${A.icon.x(20)}</button></header>
      <div class="as-log relative flex-1 overflow-y-auto overscroll-contain px-3.5 py-4 flex flex-col gap-3 [outline-offset:-3px]" role="log" aria-live="polite" tabindex="0"></div>
      <form class="as-form flex items-end gap-2 px-3.5 pt-2.5 pb-1.5 [border-top:1px_solid_var(--line)] flex-none [&_textarea:focus]:[outline:2px_solid_var(--ac)] [&_textarea:focus]:[outline-offset:-1px] [&_textarea:focus]:border-transparent"><textarea rows="1" maxlength="300" enterkeyhint="send" placeholder="${esc(T('ph'))}" aria-label="${esc(T('ph'))}"></textarea><button class="as-send" type="submit" aria-label="${esc(T('send'))}">${A.icon.next(20)}</button></form>
      <footer class="as-foot flex items-center justify-between gap-3 px-3.5 pt-0.5 pb-[calc(8px_+_env(safe-area-inset-bottom))] flex-none [&_small]:text-12 [&_small]:leading-[1.35] [&_small]:text-mute"><small>${esc(T('note'))}</small><button data-as="zalo">${A.icon.zalo(16)}${esc(T('human'))}</button></footer></section>`;
    document.body.appendChild(el); document.documentElement.classList.add('as-open'); kbd(); paint(); if (phone() && A.backLayer) nha = A.backLayer(shut); /* điện thoại: khung chat che cả màn, nút Quay lại đóng khung */
    const t = el.querySelector('textarea');
    el.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const v = t.value; if (busy || !v.trim()) return; t.value = ''; fit(t); ask(v); });
    t.addEventListener('input', () => fit(t)); t.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); el.querySelector('form').requestSubmit(); } });
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); shut(); } });
    el.addEventListener('click', (e) => {
      if (e.target === el) return shut(); const b = e.target.closest('[data-as]'); if (!b) return; const k = b.dataset.as, m = L[+b.dataset.i];
      if (k === 'x') shut(); else if (k === 'new') { L = []; save(); paint(); } else if (k === 'zalo') zalo();
      else if (k === 'chip') { const it = byId(b.dataset.id); if (it) ask(it.t, it); }
      else if (k === 'go' && m) open(b.dataset.g, m, b.dataset.ex);
      else if (k === 'exam' && m) { const g = b.dataset.g, own = !guest() && /^(luyen-tap|thi-thu)$/.test(g) ? A.testExams(g === 'thi-thu' ? A.MOCKS : A.PRACTICE) : A.examList(); if (own.length === 1) return open(g, m, own[0]); L.push({ t: T('askExam'), exams: own, for: g, end: 1 }); save(); paint(); }
      else if (k === 'login') { shut(); A.loginDlg('', 'login'); }
      else if (k === 'shop-mentor' || k === 'shop-gv') { shut(); A.showShop(k.slice(5)); }
      else if (k === 'mentor') { const Q = L.filter((x) => x.me).slice(-1)[0], v = A.curView && A.curView(); shut(); A.mentorAsk({ where: A.mq.tx('fabWhere', { page: (v && v.title) || '' }), title: A.mq.tx('fabTitle'), q: Q ? Q.t : '' }); }
      else if (k === 'none' && m) { A.assistMiss(m.q, 'chon', (m.pick || []).join(',')); m.pick = null; m.t = T('unsure'); m.go = ['zalo']; save(); paint(); }
      else if (k === 'bad' && m) { A.assistMiss(m.q, 'sai', m.id); m.id = ''; L.push({ t: T('badDone'), go: ['zalo'].concat(guest() ? [] : ['mentor']) }); save(); paint(); const x = el.querySelector('.as-log'); x.scrollTop = x.scrollHeight; }
    });
    if (phone()) el.querySelector('.as-log').focus({ preventScroll: true }); else if (!examNow()) t.focus({ preventScroll: true });
    if (q) ask(q);
  };
  if (window.visualViewport) { visualViewport.addEventListener('resize', kbd); visualViewport.addEventListener('scroll', kbd); }
  window.addEventListener('hashchange', () => { if (!el) return; if (phone()) { if (!going) shut(); } else { L.length ? el.classList.toggle('as-ex', examNow()) : paint(); if (examNow()) paint(); } });
})(window.App);
