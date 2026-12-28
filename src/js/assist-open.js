/* Trợ lý bé mở trang giúp người hỏi (anh 22/12/2026: "bấm xem học phí toeic mà nhảy vstep"; "ít ra cũng thông báo: mình vừa mở trang học phí toeic, bạn tham khảo nhé").
   Nút dưới câu trả lời luôn mang theo kỳ thi, đầu ra, chặng đang nói. Mở xong KIỂM trang có đúng kỳ thi không rồi bé mới báo; mở không được thì nói thật và để lại nút.
   Trang nào có tab kỳ thi thì thêm vào PAGE: đặt kỳ thi trước khi mở (set), cách nhận ra trang đang ở đúng kỳ thi (ok). Chữ: A.ASSIST.btn, pages, open, next. */
(function (A) {
  const S = () => A.ASSIST || {}, guest = () => !!(A.auth && A.auth.guest), GS = () => (A.goalState && A.goalState.on() ? A.goalState : null), $ = (q) => document.querySelector(q);
  const on = (attr, ex) => !![...document.querySelectorAll(attr)].find((b) => (b.dataset.gtex || b.dataset.ex || b.dataset.gexam || b.dataset.gv) === ex && (b.getAttribute('aria-current') === 'page' || b.getAttribute('aria-checked') === 'true' || b.getAttribute('aria-pressed') === 'true'));
  const count = (L, ex) => (L || []).filter((t) => A.examOf(t) === ex).length;
  const test = (o) => on('.pr-kho [data-ex]', o.ex) || (!$('.pr-kho [data-ex]') && A.pickExam() === o.ex); /* chỉ có một kỳ thi thì trang không có tab */
  const goalSet = (o, quiet) => { /* đổi kỳ thi thì bỏ câu trả lời của kỳ thi cũ; cùng kỳ thi thì giữ những gì người học đã chọn */
    const G = GS(); if (!G || !o.ex) return; const s = G.get(), same = s.exam === o.ex, goal = o.goal && G.goals(o.ex).some((x) => String(x[0]) === String(o.goal)) ? String(o.goal) : '';
    const pg = ((A.store.get().profile || {}).goals || {})[o.ex], p = same ? {} : { exam: o.ex, goal: goal || (pg && pg.v ? G.fit(o.ex, pg.v) : ''), now: '', tested: '', nowMode: 'self', gf: Object.assign({}, s.gf, { goal: 0, now: 0, unsure: 0 }) };
    if (goal && (String(s.goal) !== goal || !(s.gf || {}).goal)) { /* đầu ra nêu rõ trong đoạn chat thì mở theo đầu ra đó */ p.goal = goal; p.gf = Object.assign({}, s.gf, p.gf, { goal: 1 }); } if (Object.keys(p).length) { G.set(p, quiet); try { sessionStorage.removeItem('itts-gf-step'); sessionStorage.removeItem('itts-gf-test'); } catch (x) { /* bỏ qua */ } } };
  const course = (o) => { const own = (A.COURSES || []).find((c) => c && c.owned && c.exam === o.ex); return o.cid && A.findCourse(o.cid) ? o.cid : ((own || A.trialCourse(o.ex)) || {}).id; };
  const goalOk = (o) => { const L = [...document.querySelectorAll('[data-gq=goal]')], b = o.goal && L.find((x) => x.dataset.gv === String(o.goal)); return !b || b.disabled || b.getAttribute('aria-disabled') === 'true' || b.getAttribute('aria-checked') === 'true'; };
  const goalPage = { href: (o) => A.url.goal(o.ex), set: (o) => goalSet(o, true), ok: (o) => (on('[data-gq=exam]', o.ex) || (!$('[data-gq=exam]') && A.goalState.get().exam === o.ex)) && goalOk(o) };
  const PAGE = {
    gia: { ask: 1, g: { href: () => '#/khoa-hoc', set: (o) => A.setGuestExam(o.ex), ok: (o) => on('[data-gtex],[data-gexam]', o.ex) }, s: goalPage },
    'lo-trinh-mt': { g: { href: () => '#/tu-van', set: (o) => { A.setGuestExam(o.ex); goalSet(o); }, ok: (o) => A.goalState.get().exam === o.ex && !!$('.gx-ask,.gx-res,.gx-top,.g-seg') }, s: goalPage },
    'hoc-thu': { ask: 1, g: { href: () => '#/hoc-thu', set: (o) => A.setGuestExam(o.ex), ok: (o) => on('[data-gtex],[data-gexam]', o.ex) }, s: { cid: course, href: (o) => A.url.course(course(o)), ok: (o) => (A.findCourse(course(o)) || {}).exam === o.ex && !!$('h1') } },
    chang: { ask: 1, a: { cid: course, href: (o) => A.url.course(course(o)), ok: (o) => (A.findCourse(course(o)) || {}).exam === o.ex && !!$('h1') } },
    'luyen-tap': { ask: 1, has: (ex) => A.testExams(A.PRACTICE).includes(ex) && count(A.PRACTICE, ex), a: { href: (o) => (o.ex && A.testExams(A.PRACTICE).length > 1 ? A.url.kho(o.ex) : '#/luyen-tap'), set: (o) => A.pickExam(o.ex), ok: test } },
    'thi-thu': { ask: 1, has: (ex) => A.testExams(A.MOCKS).includes(ex) && count(A.MOCKS, ex), a: { href: (o) => (o.ex && A.testExams(A.MOCKS).length > 1 ? A.url.khoThi(o.ex) : '#/thi-thu'), set: (o) => A.pickExam(o.ex), ok: test } }
  };
  const how = (g) => { const P = PAGE[g]; return P && (P.a || P[guest() ? 'g' : 's']); };
  /* Tên chặng đọc thành câu: "chặng TOEIC 250-450" */
  A.assistStage = (cid) => { const c = cid && A.findCourse(cid), r = c && A.stageRange(c); return !c ? '' : r ? 'chặng ' + c.exam + ' ' + r + (A.speedTx(c) ? ' ' + A.speedTx(c) : '') : A.courseName(c); };
  const fill = (s, o) => String(s || '').replace(/\{ky\}/g, o.ex || '').replace(/\{chang\}/g, A.assistStage(o.cid) || o.ex || '').replace(/\{be\}/g, A.bName()).replace(/\s+/g, ' ').trim();

  /* Kỳ thi của trang đang mở, hoặc kỳ thi người dùng đã tự chọn; '' khi chưa rõ (VSTEP do app đặt sẵn không tính là đã chọn) */
  A.assistExamHere = () => { try {
    const X = A.examList(), m = A.loc.hash.match(/^#\/khoa-hoc\/([\w-]+)/), c = m && A.findCourse(m[1]); if (c && X.includes(c.exam)) return c.exam;
    if (guest()) return A.guestPicked(); const own = [...new Set(A.COURSES.filter((x) => x && x.owned).map((x) => x.exam))];
    const tab = X.find((e) => on('[data-gq=exam],[data-gexam],.pr-kho [data-ex]', e)); if (tab && (own.length || tab !== 'VSTEP' || A.guestPicked())) return tab; /* tab đang sáng trên trang đi trước kỳ thi đã mua */
    if (own.length === 1) return own[0];
    const g = A.loc.hash.match(/^#\/chon-lo-trinh\/([\w-]+)/), s = sessionStorage.getItem('itts-ex') || (own.length ? '' : A.guestPicked()); return X.find((e) => g && e.toLowerCase() === g[1]) || (X.includes(s) ? s : ''); } catch (x) { return ''; } };

  /* Nút của một câu trả lời: [{ g, t, ask }]. o = { ex, cid, goal, said } (said: kỳ thi được nhắc trong đoạn chat, không phải đoán theo trang) */
  A.assistBtns = (go, o) => {
    const out = [], G = A.assistGo(), one = A.examList().length === 1 ? A.examList()[0] : '', ex = o.ex || one;
    (go || []).forEach((g0) => {
      let g = g0[0] === '@' ? Object.keys(PAGE).find((k) => G[k] && G[k][1] === g0.slice(1)) || g0 : g0;
      if (g[0] === '!') return out.push({ g, t: (S().btn || {}).login || 'Đăng nhập' });
      if (g[0] === '#') return out.push({ g, t: (S().btn || {}).huongDan || 'Xem hướng dẫn có hình' });
      if (g[0] === '@') return guest() || out.push({ g, t: (S().btn || {}).trang || 'Mở trang này' });
      if (g === 'khoa-hoc' && (o.cid || (o.said && ex) || guest())) g = o.cid ? 'chang' : 'hoc-thu'; /* đang nói về một kỳ thi: vào thẳng chặng của kỳ thi đó; khách không có trang Khóa học riêng */
      const P = PAGE[g]; if (P && P.has && ex && !P.has(ex)) { if (o.said && !out.some((b) => b.g === 'hoc-thu') && !go.includes('hoc-thu')) out.push({ g: 'hoc-thu', t: fill((S().btn || {})['hoc-thu'], { ex }) }); return; } /* kỳ thi chưa có đề, hoặc học viên không mở được đề kỳ thi đó: đưa buổi học thử */
      if (!P && (!G[g] || (guest() && G[g][2] === 'login'))) return;
      if (!guest() && A.hien && ((g === 'lo-trinh' && !A.hien('lotrinh')) || (g === 'tien-do' && !A.hien('tiendo')))) return; /* chưa có khóa còn hạn, chưa làm bài: trang đó chưa có gì để xem (loai-hv.js) */
      if (!out.some((b) => b.g === g)) out.push({ g, t: P ? fill((S().btn || {})[g] || G[g][0], Object.assign({}, o, { ex })) : G[g][0], ask: P && P.ask && !ex ? 1 : 0 });
    });
    return out;
  };

  /* Mở trang rồi kiểm. Trả Promise { ok, here (đang ở sẵn), stay (người dùng chọn ở lại), g, name, o } */
  A.assistGoTo = (g, o) => {
    const one = A.examList().length === 1 ? A.examList()[0] : ''; o = Object.assign({}, o, { ex: o.ex || one }); const H = how(g), G = A.assistGo()[g] || [], from = A.loc.hash || '#/';
    const href = g[0] === '@' ? g.slice(1) : g[0] === '#' ? '#/so-tay/' + g.slice(1) : H ? H.href(o) : guest() && G[2] ? G[2] : G[1] || o.href;
    const at = () => (A.legacyHash && A.legacyHash(A.loc.hash)) || A.loc.hash || '#/', same = () => at().replace(/\/$/, '') === href.replace(/\/$/, '') || A.loc.hash === href || (/^#\/(luyen-tap|thi-thu)$/.test(href) && at().indexOf(href + '/kho-de-') === 0);
    const good = () => same() && (!H || !o.ex || H.ok(o)), name = () => { const t = String(((A.curView && A.curView()) || {}).title || '').trim(); return fill((S().pages || {})[H && H.cid ? 'chang' : g === 'gia' && !guest() ? 'giaHv' : g] || (t ? 'trang ' + t : 'trang này'), H && H.cid ? Object.assign({}, o, { cid: H.cid(o) }) : o); };
    const was = same() && (!H || !o.ex || H.ok(o)); try { if (H && H.set && o.ex) H.set(o); } catch (x) { /* để bước kiểm báo */ }
    if (same()) { if (H && !was) A.reroute(); } else A.loc.hash = href; /* cùng đường dẫn mà khác kỳ thi, đầu ra: dựng lại trang từ đầu, vì trang có thể giữ lựa chọn cũ */ if (was) window.scrollTo(0, 0);
    return new Promise((done) => { let n = 0, dlg = 0; const t = setInterval(() => {
      if ($('.dlg')) { dlg = 1; return; } /* đang hỏi "thoát bài?": chờ người học trả lời */
      if (good()) { clearInterval(t); const fee = g === 'gia' && !guest() && $('.gl-optrow'); if (fee) { (fee.closest('.gl-sec') || fee).scrollIntoView({ block: 'start' }); window.scrollBy(0, -84); } /* trang của học viên: học phí nằm dưới các câu hỏi */ done({ ok: true, here: was, g, name: name(), o }); }
      else if (dlg && (A.loc.hash || '#/') === from) { clearInterval(t); done({ stay: true, g, o }); }
      else if (++n > 24) { clearInterval(t); done({ ok: false, g, name: name(), o }); } }, 100); });
  };
  /* Câu bé báo sau khi mở, theo giọng bé đang chọn, và 1 đến 2 câu nên hỏi tiếp */
  A.assistSay = (r) => { const O = S().open || {}, t = r.ok ? (r.here ? O.here : O[A.buddy()] || O.cam) : O.fail, s = String(t || '').replace(/\{trang\}/g, r.name); return s ? s[0].toUpperCase() + s.slice(1) + (r.ok && r.g === 'gia' && !guest() && O.giaHv ? ' ' + O.giaHv : '') : ''; };
  A.assistNext = (r, has, asked) => { const ex = r.o.ex, F = { VSTEP: A.VSTEP_FORMAT, APTIS: A.APTIS_FORMAT, TOEIC: A.TOEIC_FORMAT }[ex], noWS = F && !F.some((s) => s.skill === 'writing' || s.skill === 'speaking'), /* TOEIC trong app chỉ có Nghe, Đọc */ own = ex && !guest() && A.COURSES.some((c) => c && c.owned && c.exam === ex), L = String((S().next || {})[r.g] || '').split(',').map((x) => x.trim()).filter(Boolean);
    return ex || !/\{ky\}/.test(L.join()) ? L.map((x) => x.replace('{ky}', String(ex || '').toLowerCase())).filter((id) => has(id) && !(noWS && id === 'cham-viet-noi') && !asked.includes(id) && !(own && /^(gia|hoc-thu)-/.test(id))).slice(0, 2) : []; };
})(window.App);
