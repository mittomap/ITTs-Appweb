/* Lối đi chung của học viên (22/12/2026, anh: "UX tệ, kiểm toàn diện"): việc cần làm gom về một chỗ, tìm thấy trong 1-2 lần bấm.
   - A.wrongTabs(cur, cid): thanh chọn ba Sổ câu sai (Buổi học, Luyện tập, Thi thử), dùng ở mistakes.js và wbook.js.
   - A.todoTiles(): ô "việc của bạn" ở Trang chủ (câu sai, bài thầy giao), chỉ hiện khi có việc.
   - #/bai-giao: tài liệu và bài thầy giao của mọi buổi; bấm một dòng là tới đúng chỗ nộp trong buổi (A.hw.go).
   - A.helpSheet(), A.guideSheet(), A.moreSheet(): hộp Liên hệ trung tâm, hộp Hướng dẫn (hai nút trên thanh trên cùng) và hộp Thêm (thanh dưới điện thoại).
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
  const G = [['again', 'todo'], ['sent'], ['done']];
  A.hwSum = () => { const R = rows(), n = (L) => R.tasks.filter((r) => L.includes(r.st[0])).length; return { any: R.tasks.length + R.docs.length > 0, todo: n(G[0]), again: n(['again']), sent: n(G[1]), done: n(G[2]) }; };
  const hwText = (s) => (s.again ? T('hbHwAgain', { n: s.again }) : s.todo ? T('hbHwN', { n: s.todo }) : s.sent ? T('hbHwWait', { n: s.sent }) : s.done ? T('hbHwAll') : T('hbHwDocs'));
  A.baiGiao = rows; /* màn #/bai-giao viết bằng React: next/man/hoc-vien/BaiGiao.tsx */

  /* ---------- Trang chủ: việc của bạn ---------- */
  A.todoTiles = (mentor) => { if (guest()) return ''; /* mentor: ô Hỏi Mentor (A.homeMentor) nằm chung hàng */ const W = wrongTop(), H = A.hwSum(), L = [];
    const F = A.hw && A.hw.fresh ? A.hw.fresh()[0] : null;
    if (F) L.push(['#/bai-giao', 'check', T(F.again ? 'hbHwBack' : 'hbHwNew', { ai: F.by || 'The Tutors' }), esc(F.tt || '') + (F.sc != null ? ' · ' + esc(A.hw.num(F.sc)) + '/' + esc(A.hw.num(F.max)) : ''), F.sid, F.tid]);
    if (H.todo || H.sent) L.push(['#/bai-giao', 'pen', T('hbHwT'), hwText(H)]);
    if (W.n) L.push([W.url, 'redo', T('hbWrongT'), T('hbWrongN', { n: W.n })]);
    return L.length || mentor ? `<div class="f-open-g grid [grid-auto-flow:column] [grid-auto-columns:1fr] gap-2.5 max-860:[grid-auto-flow:row] max-860:grid-cols-[1fr_1fr] hb-todo">${L.map((x) => `<a class="card gt-s hm-m [&_b]:inline-flex [&_b]:items-center [&_b]:gap-2" href="${x[0]}"${x[4] ? ` data-hwgo="${esc(x[4])}" data-hwt="${esc(x[5] || '')}"` : ''}><span class="gt-s-ic" style="--mi:${A.mauMuc(x[1]) || 'var(--org)'}">${icon[x[1]](20)}</span><span><b>${x[2]}</b><small>${x[3]}</small></span>${icon.next(16)}</a>`).join('')}${mentor || ''}</div>` : ''; };

  /* ---------- Đơn đã báo chuyển khoản, chờ trung tâm xác nhận (Trang chủ, Khóa học, Hồ sơ) ----------
     Quá một ngày thì nói thẳng là lâu hơn thường lệ và đưa đủ hai lối hỏi: Zalo kèm mã đơn, gọi hotline. Giờ xác nhận đơn: admin › Thông tin trung tâm (CONTACT.hours), trống thì không ghi giờ */
  A.ordSaid = () => (A.ordWaits ? A.ordWaits() : []).filter((w) => !w.off && w.said).pop() || null;
  /* Đơn đã báo chuyển khoản có chặng, gói của kỳ thi này (đơn Mentor, đơn kỳ thi khác thì không tính) */
  A.ordFor = (exam) => (guest() || !exam || !A.ordWaits ? null : A.ordWaits().filter((w) => !w.off && w.said && ((w.snap || {}).items || []).some((x) => x.cid && (A.findCourse(x.cid) || {}).exam === exam)).pop() || null);
  A.ordCard = () => { if (guest()) return ''; const w = A.ordSaid(), off = (A.ordOffs ? A.ordOffs() : []).pop(), C = A.contact(), tel = String(C.hotline || '').replace(/[^\d+]/g, ''), p = (n) => String(n).padStart(2, '0');
    const zalo = (o, r) => (A.zaloNo && A.zaloNo() ? `<button type="button" class="btn btn-sm ${r ? 'b-r' : 'b-o'}" data-ordzalo="${esc(o.oid)}">${icon.zalo(16)} ${T('ordWaitZalo')}</button>` : ''), call = tel ? `<a class="btn btn-sm b-o" href="tel:${esc(tel)}">${T('hbCall')} ${esc(C.hotline)}</a>` : '', no = (o) => `<small class="muted">${T('ordNo', { ma: o.oid })}${o.tot ? ' · ' + A.money(o.tot) : ''}</small>`;
    const box = (o, t, s, btn) => `<section class="card pad od-w grid grid-cols-[auto_1fr_auto] gap-y-1.5 gap-x-3.5 items-center bg-acT max-759:grid-cols-[auto_1fr] [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-0.5" role="status"><span class="gt-s-ic" aria-hidden="true">${icon.clock(20)}</span><div class="od-tx"><h2>${t}</h2><p>${s}</p>${no(o)}</div><div class="od-a">${btn}</div></section>`;
    const x = off && !w ? box(off, T('ordOffT'), +off.back > 0 || +off.got > 0 ? esc(A.ordOffMore(off).trim()) : T('ordOffS') + esc(A.ordOffMore(off)), `${zalo(off, 1)}${call}<button type="button" class="btn btn-sm b-link" data-ordhid="${esc(off.oid)}">${T('ordOffX')}</button>`) : '';
    if (!w) return x;
    const d = new Date(w.said), late = Date.now() - w.said > 864e5, see = `<button type="button" class="btn btn-sm b-link" data-ordwait="${esc(w.oid)}">${T('ordSee')}</button>`, thieu = +w.got > 0 && w.tot > w.got ? w.tot - w.got : 0;
    if (thieu && !(w.said > (+w.gotAt || 0))) return box(w, T('ordLackT', { tien: A.money(thieu) }), T('ordLackS', { co: A.money(w.got), tien: A.money(thieu) }), `<button type="button" class="btn btn-sm b-r" data-ordwait="${esc(w.oid)}">${T('ordLackGo')}</button>` + zalo(w));
    return box(w, T(late ? 'ordLateT' : 'ordWaitTitle'), `${T('ordSaidAt', { gio: p(d.getHours()) + ':' + p(d.getMinutes()), ngay: p(d.getDate()) + '/' + p(d.getMonth() + 1) })} ${late ? T('ordLateS') : esc(A.ordWhen())}`, `${zalo(w, late)}${late ? call : ''}${see}`); };

  /* ---------- Hộp Liên hệ trung tâm, hộp Hướng dẫn, hộp Thêm ---------- */
  /* mau: tên icon để lấy màu riêng của mục, giống menu trái (A.mauMuc) */
  const item = (href, ic, t, s, x, mau) => `<${href ? 'a' : 'button type="button"'} class="hb-row" ${href ? `href="${esc(href)}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}` : ''} data-dlg="${x || 0}"${mau && A.mauMuc(mau) ? ` style="--mi:${A.mauMuc(mau)}"` : ''}><span class="hw-ic" aria-hidden="true">${ic}</span><span class="hb-tx"><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${icon.next(16)}</${href ? 'a' : 'button'}>`;
  const sheet = (title, L) => A.dialog({ title, cls: 'dlg-hub', html: `<div class="flex flex-col gap-1.5 w-full">${L.filter(Boolean).join('')}</div>` });
  const contactRows = () => { const C = A.contact(), tel = String(C.hotline || '').replace(/[^\d+]/g, ''), z = String(C.zalo || '').replace(/\D/g, '');
    return [z ? item('', icon.zalo(18), T('hbZalo'), esc(C.zalo), 'zalo') : '', tel ? item('tel:' + tel, icon.phone ? icon.phone(18) : icon.user(18), T('hbCall'), esc(C.hotline), 0, 'phone') : '']; };
  /* Hai hộp (Team academic 31/12/2026: "có vài mục không phải là liên hệ mà là hướng dẫn, tách ra thành nút hướng dẫn riêng"): Liên hệ là gặp người thật; Hướng dẫn là tự xem, hỏi bé (lối hỏi bé duy nhất của học viên đã đăng nhập).
     Nút nào đang không có chỗ trên thanh trên (điện thoại) thì hộp Hướng dẫn có dòng thay: Cỡ chữ, Liên hệ trung tâm */
  const thay = (q) => [...document.querySelectorAll(q)].some((e) => e.getClientRects().length);
  A.helpSheet = () => { const ttl = document.title.split(' – ')[0].split(' · ')[0];
    return sheet(T('hbHelpT'), contactRows().concat([guest() || (A.MENTOR_ROOM && A.MENTOR_ROOM.on === false) ? '' : item('#/hoi-mentor', icon.mentor(18), T('hbHelpMentor'), T('hbHelpMentorS'), 0, 'mentor')]))
      .then((v) => { if (v === 'zalo') A.zaloGo(A.uiTx('hbZaloTopic'), [A.uiTx('hbZaloPage', { trang: ttl })], '', { end: A.uiTx('hbZaloEnd') }); }); };
  A.guideSheet = () => sheet(T('hbGuideT'), [item('', icon.play(18), T(A.tourHere() ? 'hbHelpTour' : 'hbHelpTourA'), T('hbHelpTourS'), 'tour', 'play'), A.hoiBeCo && A.hoiBeCo() ? item('', icon.smile(18), T('hbHelpBe', { be: A.bName() }), T('hbHelpBeS'), 'be', 'chat') : '', A.coChuCo && A.coChuCo() && !thay('.cc-menu') ? item('', icon.coChu(18), T('ccT'), '', 'cochu', 'grid') : '', !thay('.chip-help') ? item('', icon.chat(18), T('hbHelpT'), T('hbHelpS'), 'help', 'help') : ''])
    .then((v) => { if (v === 'tour') A.tour(); else if (v === 'cochu') A.coChuDlg(); else if (v === 'be') A.hoiBe(); else if (v === 'help') A.helpSheet(); });
  A.moreSheet = () => { const W = wrongTop(), H = A.hwSum(), M = !(A.MENTOR_ROOM && A.MENTOR_ROOM.on === false), n = (x) => (x ? `<i class="ws-badge">${x}</i>` : '');
    return sheet(T('hbMore'), [H.any ? item('#/bai-giao', icon.pen(18), T('hbHwT') + n(H.todo), hwText(H), 0, 'pen') : '', A.hien('tiendo') ? item(W.url, icon.redo(18), T('hbWrongT') + n(W.n), T('hbWrongS'), 0, 'redo') : '', A.hien('lotrinh') ? item('#/lo-trinh', icon.flag(18), T('hbPlan'), T('hbPlanS'), 0, 'flag') : '', A.hien('tiendo') ? item('#/tien-do', icon.chart(18), T('hbProg'), T('hbProgS'), 0, 'chart') : '', M ? item('#/hoi-mentor', icon.mentor(18), T('hbHelpMentor'), T('hbHelpMentorS'), 0, 'mentor') : '',
      item('#/module', icon.grid(18), T('hbMod'), T('hbModS'), 0, 'grid'), !A.examRegFor || A.examRegFor() ? item('#/dang-ky-thi', icon.reg(18), T('hbReg'), T('hbRegS'), 0, 'reg') : '', item('#/ho-so', icon.user(18), T('hbProf'), T('hbProfS'), 0, 'user'), item('', icon.guide(18), T('hbGuideT'), T('hbGuideS'), 'guide', 'play'), item('', icon.chat(18), T('hbHelpT'), T('hbHelpS'), 'help', 'help')]).then((v) => { if (v === 'help') A.helpSheet(); else if (v === 'guide') A.guideSheet(); }); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-hub]'); if (!b) return; e.preventDefault(); e.stopPropagation(); A[{ more: 'moreSheet', guide: 'guideSheet' }[b.dataset.hub] || 'helpSheet'](); }, true);
})(window.App);
