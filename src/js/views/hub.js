/* Lối đi chung của học viên (22/12/2026, anh: "UX tệ, kiểm toàn diện"): việc cần làm gom về một chỗ, tìm thấy trong 1-2 lần bấm.
   - A.wrongTabs(cur, cid): thanh chọn ba Sổ câu sai (Buổi học, Luyện tập, Thi thử), dùng ở mistakes.js và wbook.js.
   - A.todoTiles(): ô "việc của bạn" ở Trang chủ (câu sai, bài thầy giao), chỉ hiện khi có việc.
   - #/bai-giao: tài liệu và bài thầy giao của mọi buổi; bấm một dòng là tới đúng chỗ nộp trong buổi (A.hw.go).
   - A.helpSheet(), A.moreSheet(): hộp Trợ giúp (nút ?) và hộp Thêm (thanh dưới điện thoại).
   Chữ: UI_TEXT hb* (admin › Chữ trên app). */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const { esc, icon } = A, T = (k, v) => esc(A.uiTx(k, v)), guest = () => !!(A.auth && A.auth.guest);

  /* ---------- Sổ câu sai ---------- */
  const booksOf = () => (A.COURSES || []).filter((c) => A.sessionsOf(c.id).some((S) => A.mistakes.items(S).length));
  const lessonBook = (cid) => { const L = booksOf(), my = A.myCourse() || A.MAIN_COURSE, c = L.find((x) => x.id === cid) || L.find((x) => x.id === my) || L[0]; return { cid: c ? c.id : cid || my, n: L.reduce((n, x) => n + A.mistakes.total(x.id), 0), all: L }; };
  A.wrongBooks = (cid) => { const B = lessonBook(cid); return [['l', T('hbWrongL'), A.url.mistakes(B.cid), B.n], ['p', T('hbWrongP'), A.url.practiceWrong(), A.wbook.count('p')], ['m', T('hbWrongM'), A.url.mockWrong(), A.wbook.count('m')]]; };
  A.wrongTabs = (cur, cid) => { const C = cur === 'l' ? booksOf() : [];
    return `<nav class="sh-seg ws-books" aria-label="${T('hbWrongAria')}">${A.wrongBooks(cid).map((b) => `<a href="${b[2]}"${b[0] === cur ? ' aria-current="page"' : ''}>${b[1]}${b[3] ? ` <i>${b[3]}</i>` : ''}</a>`).join('')}</nav>${C.length > 1 ? `<div class="ws-f">${C.map((c) => `<a class="ws-chip" href="${A.url.mistakes(c.id)}" aria-pressed="${c.id === cid}">${esc(A.courseName(c))} <i>${A.mistakes.total(c.id)}</i></a>`).join('')}</div>` : ''}`; };
  /* Sổ có nhiều câu còn sai nhất: lối vào từ Trang chủ, hộp Thêm */
  const wrongTop = () => { const B = A.wrongBooks(), n = B.reduce((x, b) => x + b[3], 0); return { n, url: B.slice().sort((a, b) => b[3] - a[3])[0][2] }; };

  /* ---------- Bài thầy giao, tài liệu ---------- */
  const rows = () => { const out = { docs: [], tasks: [] }; if (!A.hw || guest()) return out;
    A.COURSES.forEach((c) => { const co = A.courseAccess(c.id) === 'on'; A.sessionsOf(c.id).forEach((S) => { if (!A.hw.has(S)) return; /* khóa hết hạn hoặc bài học mở cho mọi người: bài đã nộp vẫn phải thấy, để xem điểm */
      const mo = A.sessionOpen(c.id, S.id), on = co && A.sessionStats(S).started; /* buổi chưa học thì bài chưa tới lượt, không giục */
      A.hw.tasks(S).forEach((t) => { const x = A.hw.rec(S.id, t.id); if (x || on) out.tasks.push({ c, S, t, x, st: A.hw.state(x && x.again && !mo ? Object.assign({}, x, { again: 0 }) : x) }); /* đang khóa thì không giục nộp lại */ });
      A.hw.docs(S).forEach((d) => { const x = A.hw.rec(S.id, d.id); if (mo && (x || on)) out.docs.push({ c, S, t: d, x }); }); }); });
    return out; };
  const G = [['again', 'todo'], ['sent'], ['done']], GN = ['hbHwTodo', 'hbHwSent', 'hbHwDone'];
  A.hwSum = () => { const R = rows(), n = (L) => R.tasks.filter((r) => L.includes(r.st[0])).length; return { any: R.tasks.length + R.docs.length > 0, todo: n(G[0]), again: n(['again']), sent: n(G[1]), done: n(G[2]) }; };
  const hwText = (s) => (s.again ? T('hbHwAgain', { n: s.again }) : s.todo ? T('hbHwN', { n: s.todo }) : s.sent ? T('hbHwWait', { n: s.sent }) : s.done ? T('hbHwAll') : T('hbHwDocs'));
  A.views.homework = () => ({
    title: A.uiTx('hbHwT'), edit: () => '#/chu-giao-dien',
    html() {
      if (!A.sessionsFull()) { const nop = A.hw.cids(), own = A.COURSES.find((c) => (c.owned || nop.includes(c.id)) && !A.sessionsFull(c.id)), h = own && A.sessionsWait(own.id); if (h) return h; }
      setTimeout(() => A.hw.pull(true), 0);
      const R = rows(), many = new Set(R.tasks.concat(R.docs).map((r) => r.c.id)).size > 1, where = (r) => `${many ? esc(A.courseName(r.c)) + ' · ' : ''}Bài ${r.S.no} · ${esc(r.S.title)}`;
      const row = (r, right, ic) => `<button type="button" class="hb-row" data-hbhw="${esc(r.S.id)}" data-hbt="${esc(r.t.id)}"><span class="hw-ic" aria-hidden="true">${ic}</span><span class="hb-tx"><b>${esc(r.t.name)}</b><small>${where(r)}</small></span>${right}${icon.next(16)}</button>`;
      const sec = (t, L) => (L.length ? `<section class="stack hb-g"><h3 class="pg-h3">${t} <small class="muted">${L.length}</small></h3><div class="hb-l">${L.join('')}</div></section>` : '');
      const score = (x) => (x && x.gat && x.sc != null ? `<b class="hb-sc">${esc(A.hw.num(x.sc))}/${esc(A.hw.num(x.max))}</b>` : '');
      if (!R.tasks.length && !R.docs.length) return `${A.pageHead({ lead: '', title: T('hbHwT') })}<div class="card empty">${A.cam('happy', 72)}<p class="muted">${T('hbHwNone')}</p><a class="btn b-r" href="${A.heroCta().href}">${esc(A.heroCta().btn)}</a></div>`;
      return `${A.pageHead({ mood: 'happy', title: T('hbHwT'), sub: T('hbHwS') })}<div class="card pad stack">
        ${G.map((g, i) => sec(T(GN[i]), R.tasks.filter((r) => g.includes(r.st[0])).sort((a, b) => g.indexOf(a.st[0]) - g.indexOf(b.st[0])).map((r) => row(r, score(r.x) || A.hw.tag(r.st), icon.pen(18))))).join('')}
        ${sec(esc(A.hw.tx('docs')), R.docs.map((r) => row(r, A.hw.tag(r.x ? ['', 'grn', A.hw.tx('docGot')] : ['', 'amb', A.hw.tx('docTodo')]), icon.book(18))))}</div>`;
    },
    onClick(b) { if (!b.dataset.hbhw) return; const S = A.findSession(b.dataset.hbhw), t = S && A.hw.tasks(S).find((x) => x.id === b.dataset.hbt); if (t && !A.sessionOpen(A.courseOfSession(S.id), S.id)) return A.hw.xem(S, t); A.hw.go(b.dataset.hbhw); }
  });

  /* ---------- Trang chủ: việc của bạn ---------- */
  A.todoTiles = (mentor) => { if (guest()) return ''; /* mentor: ô Hỏi Mentor (A.homeMentor) nằm chung hàng */ const W = wrongTop(), H = A.hwSum(), L = [];
    const F = A.hw && A.hw.fresh ? A.hw.fresh()[0] : null;
    if (F) L.push(['#/bai-giao', 'check', T(F.again ? 'hbHwBack' : 'hbHwNew', { ai: F.by || 'The Tutors' }), esc(F.tt || '') + (F.sc != null ? ' · ' + esc(A.hw.num(F.sc)) + '/' + esc(A.hw.num(F.max)) : ''), F.sid, F.tid]);
    if (H.todo || H.sent) L.push(['#/bai-giao', 'pen', T('hbHwT'), hwText(H)]);
    if (W.n) L.push([W.url, 'redo', T('hbWrongT'), T('hbWrongN', { n: W.n })]);
    return L.length || mentor ? `<div class="f-open-g hb-todo">${L.map((x) => `<a class="card gt-s hm-m" href="${x[0]}"${x[4] ? ` data-hwgo="${esc(x[4])}" data-hwt="${esc(x[5] || '')}"` : ''}><span class="gt-s-ic">${icon[x[1]](20)}</span><span><b>${x[2]}</b><small>${x[3]}</small></span>${icon.next(16)}</a>`).join('')}${mentor || ''}</div>` : ''; };

  /* ---------- Đơn đã báo chuyển khoản, chờ trung tâm xác nhận (Trang chủ, Khóa học, Hồ sơ) ----------
     Quá một ngày thì nói thẳng là lâu hơn thường lệ và đưa đủ hai lối hỏi: Zalo kèm mã đơn, gọi hotline. Giờ xác nhận đơn: admin › Thông tin trung tâm (CONTACT.hours), trống thì không ghi giờ */
  A.ordSaid = () => (A.ordWaits ? A.ordWaits() : []).filter((w) => !w.off && w.said).pop() || null;
  /* Đơn đã báo chuyển khoản có chặng, gói của kỳ thi này (đơn Mentor, đơn kỳ thi khác thì không tính) */
  A.ordFor = (exam) => (guest() || !exam || !A.ordWaits ? null : A.ordWaits().filter((w) => !w.off && w.said && ((w.snap || {}).items || []).some((x) => x.cid && (A.findCourse(x.cid) || {}).exam === exam)).pop() || null);
  A.ordCard = () => { if (guest()) return ''; const w = A.ordSaid(), off = (A.ordOffs ? A.ordOffs() : []).pop(), C = A.contact(), tel = String(C.hotline || '').replace(/[^\d+]/g, ''), p = (n) => String(n).padStart(2, '0');
    const zalo = (o, r) => (A.zaloNo && A.zaloNo() ? `<button type="button" class="btn btn-sm ${r ? 'b-r' : 'b-o'}" data-ordzalo="${esc(o.oid)}">${icon.zalo(16)} ${T('ordWaitZalo')}</button>` : ''), call = tel ? `<a class="btn btn-sm b-o" href="tel:${esc(tel)}">${T('hbCall')} ${esc(C.hotline)}</a>` : '', no = (o) => `<small class="muted">${T('ordNo', { ma: o.oid })}${o.tot ? ' · ' + A.money(o.tot) : ''}</small>`;
    const box = (o, t, s, btn) => `<section class="card pad od-w" role="status"><span class="gt-s-ic" aria-hidden="true">${icon.clock(20)}</span><div class="od-tx"><h2>${t}</h2><p>${s}</p>${no(o)}</div><div class="od-a">${btn}</div></section>`;
    const x = off && !w ? box(off, T('ordOffT'), +off.back > 0 || +off.got > 0 ? esc(A.ordOffMore(off).trim()) : T('ordOffS') + esc(A.ordOffMore(off)), `${zalo(off, 1)}${call}<button type="button" class="btn btn-sm b-link" data-ordhid="${esc(off.oid)}">${T('ordOffX')}</button>`) : '';
    if (!w) return x;
    const d = new Date(w.said), late = Date.now() - w.said > 864e5, see = `<button type="button" class="btn btn-sm b-link" data-ordwait="${esc(w.oid)}">${T('ordSee')}</button>`, thieu = +w.got > 0 && w.tot > w.got ? w.tot - w.got : 0;
    if (thieu && !(w.said > (+w.gotAt || 0))) return box(w, T('ordLackT', { tien: A.money(thieu) }), T('ordLackS', { co: A.money(w.got), tien: A.money(thieu) }), `<button type="button" class="btn btn-sm b-r" data-ordwait="${esc(w.oid)}">${T('ordLackGo')}</button>` + zalo(w));
    return box(w, T(late ? 'ordLateT' : 'ordWaitTitle'), `${T('ordSaidAt', { gio: p(d.getHours()) + ':' + p(d.getMinutes()), ngay: p(d.getDate()) + '/' + p(d.getMonth() + 1) })} ${late ? T('ordLateS') : esc(A.ordWhen())}`, `${zalo(w, late)}${late ? call : ''}${see}`); };

  /* ---------- Hộp Trợ giúp, hộp Thêm ---------- */
  const item = (href, ic, t, s, x) => `<${href ? 'a' : 'button type="button"'} class="hb-row" ${href ? `href="${esc(href)}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}` : ''} data-dlg="${x || 0}"><span class="hw-ic" aria-hidden="true">${ic}</span><span class="hb-tx"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${icon.next(16)}</${href ? 'a' : 'button'}>`;
  const sheet = (title, L) => A.dialog({ title, cls: 'dlg-hub', html: `<div class="hb-l">${L.filter(Boolean).join('')}</div>` });
  const contactRows = () => { const C = A.contact(), tel = String(C.hotline || '').replace(/[^\d+]/g, ''), z = String(C.zalo || '').replace(/\D/g, '');
    return [z ? item('', icon.zalo(18), T('hbZalo'), esc(C.zalo), 'zalo') : '', tel ? item('tel:' + tel, icon.phone ? icon.phone(18) : icon.user(18), T('hbCall'), esc(C.hotline)) : '']; };
  A.helpSheet = () => { const ttl = document.title.split(' – ')[0].split(' · ')[0];
    return sheet(T('hbHelpT'), [item('', icon.play(18), T(A.tourHere() ? 'hbHelpTour' : 'hbHelpTourA'), T('hbHelpTourS'), 'tour'), A.assistOpen && (A.ASSIST || {}).on !== false ? item('', icon.chat(18), T('hbHelpBe', { be: A.bName() }), T('hbHelpBeS'), 'be') : '', item('#/so-tay', icon.guide(18), T('hbHelpBook'), T('hbHelpBookS')), guest() || (A.MENTOR_ROOM && A.MENTOR_ROOM.on === false) ? '' : item('#/hoi-mentor', icon.mentor(18), T('hbHelpMentor'), T('hbHelpMentorS'))].concat(contactRows()))
      .then((v) => { if (v === 'tour') A.tour(); else if (v === 'be') A.assistOpen(); else if (v === 'zalo') A.zaloGo(A.uiTx('hbZaloTopic'), [A.uiTx('hbZaloPage', { trang: ttl })], '', { end: A.uiTx('hbZaloEnd') }); }); };
  A.moreSheet = () => { const W = wrongTop(), H = A.hwSum(), M = !(A.MENTOR_ROOM && A.MENTOR_ROOM.on === false), n = (x) => (x ? `<i class="ws-badge">${x}</i>` : '');
    return sheet(T('hbMore'), [H.any ? item('#/bai-giao', icon.pen(18), T('hbHwT') + n(H.todo), hwText(H)) : '', A.hien('tiendo') ? item(W.url, icon.redo(18), T('hbWrongT') + n(W.n), T('hbWrongS')) : '', A.hien('lotrinh') ? item('#/lo-trinh', icon.flag(18), T('hbPlan'), T('hbPlanS')) : '', A.hien('tiendo') ? item('#/tien-do', icon.chart(18), T('hbProg'), T('hbProgS')) : '', M ? item('#/hoi-mentor', icon.mentor(18), T('hbHelpMentor'), T('hbHelpMentorS')) : '',
      item('#/module', icon.grid(18), T('hbMod'), T('hbModS')), !A.examRegFor || A.examRegFor() ? item('#/dang-ky-thi', icon.reg(18), T('hbReg'), T('hbRegS')) : '', item('#/ho-so', icon.user(18), T('hbProf'), T('hbProfS')), item('', icon.help ? icon.help(18) : icon.guide(18), T('hbHelpT'), T('hbHelpS'), 'help')]).then((v) => { if (v === 'help') A.helpSheet(); }); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-hub]'); if (!b) return; e.preventDefault(); e.stopPropagation(); A[b.dataset.hub === 'more' ? 'moreSheet' : 'helpSheet'](); }, true);
})(window.App);
