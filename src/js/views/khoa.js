/* Trang khóa của một kỳ thi (anh 23/12/2026: "học APTIS thì vào 1 chỗ là xong"): mọi chặng nằm trên một trang, chặng đang học mở sẵn, chặng khác thu gọn, bấm là mở xem.
   Địa chỉ: #/khoa-hoc/<mã chặng> mở trang này với đúng chặng đó, chặng khác thu gọn, trang cuộn tới nơi; #/khoa-hoc/<kỳ thi> (vd /khoa-hoc/aptis) mở chặng đang học.
   Mỗi chặng một thẻ, dưới tên chặng luôn có 3 ô tốc độ (anh chốt 24/12/2026); mỗi tốc độ là một khóa riêng (A.tocDoCua), bấm ô nào thì hiện bài của ô đó.
   Bấm mở ô nào thì địa chỉ đổi theo khóa đó (path), không thêm mục lịch sử.
   Khối đầu trang luôn nói về chặng ĐANG HỌC, không đổi theo chặng đang mở. Chưa mua, hết hạn: nói về cả khóa, kèm giá hoặc nút Gia hạn.
   Quyền vào bài không đổi: A.sessionOpen, A.sessionUnlocked (pages.js). Chữ: admin › Chữ trên app (ck*). Kiểm: scripts/khoa-test.js. */
(function (A) {
  const { esc, icon, store } = A, U = (k, v) => A.uiTx(k, v);
  const soan = () => !!(A.PV || (A.adminMode && A.adminMode())), khach = () => !!(A.auth && A.auth.guest), on = (c) => A.courseAccess(c.id) === 'on';
  /* Chặng có danh sách bài để xem (đã có trong tài khoản, chặng cho xem trước, người soạn); còn lại hiện thông tin chặng và lộ trình bài */
  const coBai = (c) => A.courseHasLessons(c) && !!(c.owned || A.viaAlt(c.id) || c.content || soan());
  const stage = (c) => { const r = A.stageRange(c), s = A.speedTx(c); return r ? U('ownStage', { chang: r }) + (s ? ' ' + s : '') : A.courseName(c); };
  /* Ô trình độ của chặng: ô vuông bo góc, viền chạy theo phần trăm đã học, học xong thì thành dấu tích (vòng tròn là của bài). Dùng ở trang khóa và cột bài màn học */
  A.oChang = (c, nay) => { const p = A.courseAccess(c.id) !== 'none' ? A.courseProgress(c) : 0, xong = p >= 100; return `<span class="o-ch${nay ? ' nay' : ''}${xong ? ' xong' : ''}" style="--p:${p}" aria-hidden="true"><span><small>${esc(c.exam)}</small><b>${xong ? icon.check(12) : ''}${esc(String(c.target || '').replace(/\+$/, ''))}</b></span></span>`; }; /* ghi đủ "VSTEP B1" (anh 24/12/2026) */
  /* Các chặng của khóa, từ thấp tới cao. Bản học nhanh (altOf) đứng sau chặng gốc, chỉ hiện khi đã có hoặc đã đủ chương trình. mo: mã chặng vào từ link, luôn có mặt */
  A.examStages = (ex, mo) => {
    const P = A.pathOf(ex), rk = (c) => { const i = P.indexOf(c.altOf || c.id); return (i < 0 ? 99 : i) + (c.altOf ? 0.5 : 0); };
    return A.COURSES.filter((c) => c && c.exam === ex && (c.id === mo || c.owned || (!c.draft && P.includes(c.id) && (!c.altOf || A.curReady(c))))).sort((a, b) => rk(a) - rk(b));
  };
  /* Mỗi chặng luôn đủ 3 tốc độ (anh chốt 24/12/2026: "mỗi một nhịp là 1 chương trình khác nhau", chặng chính, tốc độ phụ): [{ sp, ten, c }], c = null là tốc độ chưa có chương trình (hiện "Đang soạn", không lấy bài của tốc độ khác thay vào).
     Một chặng là khóa gốc + các khóa altOf. Dùng ở trang khóa và cột bài màn học */
  A.gocChang = (c) => (c && c.altOf && A.findCourse(c.altOf)) || c;
  A.tocDoCua = (goc, mo) => ((A.GOAL || {}).paceOptions || [['mid', 'Bình thường'], ['fast', 'Nhanh'], ['rush', 'Cấp tốc']]).map(([sp, ten]) => ({ sp, ten, c: sp === 'mid' ? goc : A.COURSES.find((c) => c && c.altOf === goc.id && A.speedOf(c) === sp && (c.id === mo || c.owned || A.curReady(c))) || null }));
  A.tenTocDo = (sp) => U('spName', { ten: String((((A.GOAL || {}).paceOptions || []).find((x) => x[0] === sp) || [sp, sp])[1]).toLowerCase() });
  /* Dòng nhỏ trong ô tốc độ: số bài, hoặc đã học tới đâu. ngan: ô hẹp (điện thoại, cột bài) */
  const soBai = (c, ngan) => { const n = A.courseTotalN(c), d = A.courseDoneN(c); return d ? (ngan ? `${d}/${n} ${A.sesW(c)}` : A.courseDoneTx(c)) : n + ' ' + A.sesW(c); };
  A.oTocDo = (x, o) => { const { sp, ten, c } = x, why = o.why ? `<small class="w">${esc((c ? A.paceWhy(c) : ((A.GOAL || {}).paceWhy || {})[sp]) || '')}</small>` : '', b = `<b>${o.hep ? esc(ten) : `<span class="d">${esc(A.tenTocDo(sp))}</span><span class="n" aria-hidden="true">${esc(ten)}</span>`}</b>`;
    if (o.trong) return `<div class="sp-o cho"><span class="sp-t">${b}${why}</span></div>`;
    if (!c || o.tat) return `<div class="sp-o cho"><span class="sp-t">${b}<small class="so">${esc(U(c && A.curClass(c) ? 'spClass' : 'spSoon'))}</small>${why}</span></div>`;
    return `<button type="button" class="sp-o${o.nay ? ' nay' : ''}${o.mo ? ' mo' : ''}" ${o.at} ${o.chon ? 'aria-pressed' : 'aria-expanded'}="${!!o.mo}"${o.mo && o.id ? ` aria-controls="${o.id}"` : ''}><span class="sp-t">${b}<small class="so">${o.hep ? esc(soBai(c, 1)) : `<span class="d">${esc(soBai(c))}${A.curClass(c) ? ' · ' + esc(U('spClass')) : ''}</span><span class="n" aria-hidden="true">${esc(soBai(c, 1))}</span>`}</small>${why}</span>${o.nhan ? `<span class="tag ${o.nhan[0]}">${esc(o.nhan[1])}</span>` : ''}${o.hep || o.chon ? '' : `<span class="kc-c">${icon.next(18)}</span>`}</button>`; };
  /* Hàng "Khóa học của bạn" ở trang Khóa học (anh 24/12/2026: "liệt kê các khoá học đã chọn hoặc đã học, bấm vào thì nó vào trang khoá học, để người ta xem theo cách thông thường", "vẫn đủ nổi bật nhé").
     Mỗi kỳ thi một thẻ, bấm cả thẻ là vào trang khóa, mở đúng chặng đang học. Không ghi số bài đã học: thẻ mục tiêu bên dưới đã ghi theo chặng, hai số khác mẫu số dễ rối */
  A.khoaList = (X) => {
    const L = X.map((ex) => { const S = A.examStages(ex); return { ex, S, cs: S.filter((c) => !c.altOf) }; }).filter((x) => x.cs.length); if (!L.length) return '';
    const the = ({ ex, S, cs }) => {
      const own = S.filter((c) => c.owned), het = own.length && !own.some(on), hocRoi = S.some((c) => A.sessionsOf(c.id).some((s) => A.sessionStats(s).started || A.sessionStats(s).done)), L0 = own.length ? A.goalLegs(ex).L : [], xong = L0.length && L0.every((c) => A.courseTotalN(c) && A.courseDoneN(c) >= A.courseTotalN(c)); /* xong = xong các chặng tới mục tiêu, như thẻ mục tiêu bên dưới */
      const [mau, chu] = !own.length ? (hocRoi ? ['t-gray', U('khTry')] : []) : het ? ['t-red', U('mapExp')] : xong ? ['t-grn', U('ckDone')] : hocRoi ? ['kh-on', U('ownOn')] : ['t-gray', U('khNew')];
      return `<a class="kh-c" data-kh="${esc(ex)}" href="${A.url.course(ex.toLowerCase())}" style="--ex:${esc(((A.EXAMS || {})[ex] || {}).color || 'var(--ac)')}"><span class="kh-i" aria-hidden="true">${icon.book(22)}</span><span class="kh-t"><b>${esc(U('ckTitle', { kythi: ex }))}</b><small>${esc(U('ckSum', { n: cs.length, bai: cs.reduce((n, c) => n + A.courseTotalN(c), 0) }))}</small></span>${chu ? `<span class="tag ${mau}">${esc(chu)}</span>` : ''}<span class="kh-v"><span>${esc(U('khGo'))}</span>${icon.next(18)}</span></a>`; };
    return `<section class="kh" data-tour-at="kh-list" aria-labelledby="khH"><h2 id="khH">${esc(U(L.some((x) => x.S.some((c) => c.owned)) ? 'khTitle' : 'khTitle0'))}</h2><div class="kh-l n${Math.min(3, L.length)}">${L.map(the).join('')}</div></section>`;
  };
  /* Chặng đang học trong một kỳ thi: cùng thứ tự với thẻ mục tiêu (A.goalOwnCard) */
  A.examCur = (ex) => {
    const my = A.findCourse(A.myCourse()); if (my && my.exam === ex) return my;
    const L = A.goalLegs(ex).L.filter(coBai), du = (c) => A.courseDoneN(c) < A.courseTotalN(c), own = A.examStages(ex).filter((c) => c.owned);
    return L.find((c) => A.courseDoneN(c) && du(c)) || L.find(du) || L[0] || own.find((c) => coBai(c) && du(c)) || own[0] || null;
  };
  /* Dòng phụ của một chặng: trước mức bắt đầu, sau mục tiêu */
  const note = (c) => { const G = A.goalLegs(c.exam), P = A.pathOf(c.exam), rk = (x) => P.indexOf(x.altOf || x.id), R = G.L.map(rk); if (!R.length || G.L.some((x) => x.id === c.id || x.altOf === c.id) || rk(c) < 0) return ''; return rk(c) > Math.max(...R) ? U('ownPast', { daura: G.goal }) : rk(c) < Math.min(...R) ? U('ownPre') : ''; };
  const nextOf = (c) => { const n = coBai(c) && A.nextSession(c.id); return n && !A.sessionStats(n).done ? n : null; };
  /* Bài học thử còn chưa làm của chặng chưa có quyền học */
  const thu = (c) => (on(c) ? null : A.sessionsOf(c.id).find((s) => A.sessionOpen(c.id, s.id) && !A.sessionStats(s).done));

  let bacGo = null; /* của trang khóa đang mở; nghe ở document vì khung trang có thể được vẽ lại khi gói tải sau về tới */
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[data-ckgo]'), h = a && document.querySelector(`button[data-ck="${CSS.escape(a.dataset.ckgo)}"]`); if (h && bacGo && !e.ctrlKey && !e.metaKey && !e.shiftKey) bacGo(e, a, h); });

  A.views.course = (id) => {
    const exId = A.examList().find((e) => e.toLowerCase() === id), c0 = exId ? A.examCur(exId) || (A.planned && A.findCourse(A.planned().cid)) || A.trialCourse(exId) : A.findCourse(id);
    if (!c0 || (c0.altOf && !c0.owned && !A.curReady(c0) && !soan())) return A.views.notFound();
    const ex = c0.exam, FM = ex !== 'APTIS' ? A.examFormat(ex) || [] : [];
    let mo = c0.id, last = c0.id, tab = 'all', du = false, info = {}, hoi = A.startNeed && A.startNeed(ex);
    const L = () => A.examStages(ex, id), hoc = () => L().some(on), cur = () => (hoc() ? A.examCur(ex) : null), ten = U('ckTitle', { kythi: ex });

    /* ---------- Khối đầu trang ---------- */
    /* Bậc thang các chặng tới mục tiêu, như thẻ ở trang Khóa học: bấm bậc nào thì mở chặng đó */
    const stair = (c) => { const G = A.goalLegs(ex).L, I = (x) => { const y = (A.COURSE_INFO || {})[x.id] || {}, g = (A.COURSE_INFO || {})[A.gocChang(x).id] || y; return { from: g.from || y.from, to: y.to }; }, at = G.findIndex((x) => x.id === c.id); if (at < 0 || G.length < 2 || !G.every((x) => I(x).from && I(x).to)) return '';
      return A.hzStair([{ t: I(G[0]).from, p: 100 }].concat(G.map((x) => ({ t: I(x).to, k: I(x).from + ' → ' + I(x).to, p: Math.round(A.courseDoneN(x) / Math.max(1, A.courseTotalN(x)) * 100), href: A.url.course(x.id), at: ` data-ckgo="${esc(x.id)}"`, tip: A.courseDoneTx(x) }))), at, 'happy'); };
    const heroHoc = (c) => { const nx = nextOf(c), st = stair(c);
      return A.hz({ mood: 'happy', cls: 'hz-c' + (st ? ' hz-g hz-r hz-rs' : ''), art: st, k: `<span>${esc(U('ownOn'))} · ${c.sessions} ${A.sesW(c)}, ${A.sesLen(c)}/${A.curClass(c) ? 'buổi' : 'bài học'}</span>`, t: esc(A.courseName(A.gocChang(c))), s: `<span class="kc-sp">${esc(A.tenTocDo(A.speedOf(c)))}</span>${esc(`${c.targetName} · ${c.band}`)}`,
        mid: coBai(c) ? A.hzSteps(A.sessionsOf(c.id), A.courseTotalN(c), nx, A.courseDoneTx(c), 0, !on(c)) + (A.titles ? A.titles.hint(c.id) : '') : '',
        cta: nx ? `<a class="btn b-r" data-tour-at="course-go" href="${A.url.lesson(nx.id)}">${A.sessionStats(nx).started ? 'Học tiếp' : 'Bắt đầu'} Bài ${nx.no} ${icon.next(18)}</a>` : '' }); };
    /* Chưa mua, hết hạn: cả khóa, giá theo tháng hoặc Gia hạn */
    const heroKhoa = () => { const S = L(), het = S.filter((c) => A.courseAccess(c.id) === 'exp'), P = S.filter((c) => !c.altOf), I = (c) => (A.COURSE_INFO || {})[c.id] || {}, a = P[0] || c0, z = P[P.length - 1] || c0, thang = A.monthsOn && A.monthsOn() && A.url.goal;
      return `<section class="course-hero cd-hero"><div>
        <div class="row" style="justify-content:flex-start;gap:8px">${het.length ? `<span class="tag t-red">${icon.clock(13)} ${esc(U('mapExp'))}</span>` : khach() ? '' : '<span class="tag t-gray">Chưa mua</span>'}<span class="tag t-gray">${esc(U('ckSum', { n: P.length, bai: P.reduce((n, c) => n + A.courseTotalN(c), 0) }))}</span></div>
        <h2>${esc(ten)}<small class="h-sub">${esc(I(a).from && I(z).to ? U('ckRange', { tu: I(a).from, den: I(z).to }) : (A.EXAMS[ex] || {}).full || '')}</small></h2>
        <p>${esc(U(het.length ? 'hzExpiredS' : 'ckLook'))}</p></div>
        ${het.length ? `<button class="btn b-r" data-renew="${esc((het.filter((c) => !c.altOf).pop() || het[0]).id)}">${esc(U('expRenewBtn'))}</button>` : thang ? `<div class="price big"><div class="pr-l"><span class="pr-k">${esc(U('cdMonthK').replace('{goi}', A.packName(ex)).replace('{kythi}', ex))}</span>${A.planPrice(c0)}</div><div class="pr-acts"><a class="btn b-r" href="${A.url.goal(ex)}">${esc(U(khach() ? 'gNavFind' : 'cdMonthBtn'))}</a>${A.buyMoBtn(c0, 'b-o')}</div></div>` : ''}</section>`; };

    /* ---------- Thân một chặng ---------- */
    const baiHoc = (c) => { const S = A.sessionsOf(c.id), UP = A.upcomingOf(c.id), G = khach(), gt = A.guestTrim(S, (s) => A.sessionOpen(c.id, s.id)); /* khách: bài học thử + 2 bài khóa + dòng +N (login.js) */
      /* Danh sách dài: hiện từ bài ngay trước bài đang học tới 3 bài kế, hai đầu còn lại sau nút Xem đủ */
      const lastOn = S.reduce((n, s, i) => (A.sessionOpen(c.id, s.id) && A.sessionUnlocked(i, S) ? i : n), 0), n0 = nextOf(c), i0 = n0 ? S.indexOf(n0) : -1, dai = !G && !du;
      const a = dai && i0 > 3 ? i0 - 1 : 0, moHet = store.get().unlockAll || lastOn > (i0 < 0 ? S.length : i0) + 3, k = (moHet && i0 >= 0 ? i0 : lastOn) + 4, b = dai && S.length > k + 2 ? k : S.length, cut = b < S.length || (!G && !du && UP.length > 2); /* bài sắp mở (TOEIC) cũng nằm sau nút Xem đủ */
      const nut = (t) => `<button type="button" class="btn b-o" data-allses style="align-self:center">${esc(t)}</button>`;
      return `<div class="path">${a ? nut(U('ckPrev', { n: a })) : ''}${(G ? gt.show : S.slice(a, b)).map((s) => A.sessionRow(s, S.indexOf(s), S)).join('')}${G ? A.guestMore(gt.more + UP.length, 'bài học', ` data-checkout="${esc(c.id)}"`) : ''}${cut ? nut(U('sesShowAll', { n: S.length + UP.length })) : ''}${(G || cut ? [] : UP).map((u) => `
        <div class="sess locked" aria-disabled="true"><span class="pring locked"><span>${icon.lock(16)}</span></span><div class="tx"><span class="k">Bài ${u.no} · Sắp mở</span><b>${esc(u.title)}</b><small>${esc(u.focus)}</small></div></div>`).join('')}</div>`; };
    const chiTiet = (c) => ((A.COURSE_INFO || {})[c.id] ? A.courseDetail(c, du) : '<div class="card pad"><p class="muted">Thông tin chi tiết của chặng này đang được cập nhật.</p></div>');
    /* Chưa mua, vào thẳng chặng ở dưới: khối giá đã cuộn khỏi màn nên có một lối chữ sang tư vấn. Hai chặng đầu vẫn thấy khối giá */
    const xaGia = (c) => A.url.goal && A.courseAccess(c.id) === 'none' && L().filter((x) => !x.altOf).findIndex((x) => x.id === A.gocChang(c).id) > 1;
    /* Mở chương trình khác chương trình đang học: một lần bấm là đổi chặng, tốc độ đang theo ngay tại đây (anh 24/12/2026: "chọn chặng để học, hiện giờ em để ở đâu???") */
    const chon = (c, C) => { if (khach() || !C || (C.id === c.id && !hoi) || !on(c) || !coBai(c) || !A.startValid(ex, c.id) || A.courseDoneN(c) >= A.courseTotalN(c)) return '';
      const cung = !hoi && A.gocChang(C).id === A.gocChang(c).id, len = A.startLift(ex, c.id);
      return `<div class="kc-ch"><p>${hoi ? esc(c.short || '') : esc(U(cung ? 'spNow' : 'stNow', { tocdo: A.tenTocDo(A.speedOf(C)).toLowerCase(), chang: A.stageRange(A.gocChang(C)) || C.target }))}${len ? ' ' + esc(U('stLift', { daura: len })) : ''}</p><button type="button" class="btn btn-sm b-r" data-ckpick="${esc(c.id)}">${esc(cung ? U('spPick') : U('stPick') + (c.altOf ? ', ' + A.tenTocDo(A.speedOf(c)).toLowerCase() : ''))}</button></div>`; };
    const phi = (c) => { const k = ((A.GOAL || {}).classes || []).find((x) => x && x.cid === c.id); return k && k.fee && !c.owned ? U('spFee', { gia: A.money(k.fee) }) : ''; };
    const than = (c, C) => { const B = coBai(c), dang = C && C.id === c.id, nx = on(c) ? nextOf(c) : null, t = thu(c), ac = A.courseAccess(c.id), w = B && A.mistakes && !khach() ? A.mistakes.total(c.id) : -1, xem = !B || info[c.id];
      const pick = chon(c, C), vao = nx && !dang && !pick ? `<a class="btn btn-sm b-o" href="${A.url.lesson(nx.id)}">${A.sessionStats(nx).started ? 'Học tiếp' : 'Bắt đầu'} Bài ${nx.no} ${icon.next(16)}</a>` : t ? `<a class="btn btn-sm ${hoc() ? 'b-o' : 'b-r'}" data-tour-at="course-go" href="${A.url.lesson(t.id)}">${esc(U('ckTry', { n: t.no }))} ${icon.next(16)}</a>` : '';
      /* Mua, gia hạn riêng một chặng: chỉ khi khối đầu trang không nói việc này (đang học chặng khác, hoặc bán theo khóa lẻ) */
      const mua = ac === 'exp' && hoc() ? `<button type="button" class="btn btn-sm b-o" data-renew="${esc(c.id)}">${esc(U('expRenewBtn'))}</button>` : ac === 'none' && !A.viaAlt(c.id) ? (A.monthsOn && A.monthsOn() ? (hoc() ? `${A.buyMoBtn(c, 'btn-sm b-o') || (A.url.goal ? `<a class="btn btn-sm b-o" href="${A.url.goal(ex)}">${esc(U('cdMonthBtn'))}</a>` : '')}` : xaGia(c) ? `<a class="btn b-link" href="${A.url.goal(ex)}">${esc(U(khach() ? 'gNavFind' : 'cdMonthBtn'))}</a>` : '') : `${A.cartBtn ? A.cartBtn(c) : ''}<button class="btn btn-sm b-r" data-checkout="${esc(c.id)}">${icon.cart(16)} Mua khóa · ${A.money((A.coursePlans()[0] || {}).price || 0)}</button>`) : '';
      const lien = `${B ? `<button type="button" class="btn b-link" data-ckinfo="${esc(c.id)}" aria-expanded="${!!info[c.id]}">${esc(U(info[c.id] ? 'ckBack' : 'ckInfo'))}</button>` : ''}${w >= 0 ? `<a class="btn btn-sm b-o ws-link" data-tour-at="wrongbook" href="${A.url.mistakes(c.id)}">${icon.redo(15)} Sổ câu sai${w ? ` <i>${w}</i>` : ''}</a>` : ''}`; /* so sánh tốc độ nằm trong Thông tin chặng */
      return `<div class="kc-b" id="kc-b-${esc(c.id)}"><p class="kc-w">${dang && !hoi ? `<span class="tag t-red">${esc(U('ownOn'))}</span> ` : ''}${esc(A.paceWhy(c))}</p>${pick}${dang || pick ? '' : `<p class="kc-p">${esc([c.short, phi(c)].filter(Boolean).join(' '))}</p>`}${!dang && B && on(c) && A.courseDoneN(c) ? A.hzSteps(A.sessionsOf(c.id), A.courseTotalN(c), nx, '', 1) + (A.titles ? A.titles.hint(c.id) : '') : ''}
        ${vao || mua || lien ? `<div class="kc-r">${vao}${mua}<span class="kc-l">${lien}</span></div>` : ''}${xem ? chiTiet(c) : baiHoc(c)}</div>`; };
    /* Nhãn trong ô tốc độ: đang học, đã xong. Nhãn cả chặng: hết hạn, chưa mua, đang soạn */
    const nhanO = (c, C) => (C && C.id === c.id && !hoi ? ['t-red', U('ownOn')] : on(c) && A.courseTotalN(c) && A.courseDoneN(c) >= A.courseTotalN(c) ? ['t-grn', U('ckDone')] : !C && !hoi && !khach() && c.owned && A.startOf && A.startOf(ex) === c.id ? ['t-gray', U('spFollow')] : null);
    const nhan = (g) => { const ac = A.courseAccess(g.id), h = hoc(); return !A.courseHasLessons(g) && !A.viaAlt(g.id) ? ['t-gray', U('stageSoon')] : h && ac === 'exp' ? ['t-red', U('mapExp')] : h && ac === 'none' ? ['t-gray', 'Chưa mua'] : null; };
    const hang = (g, C) => { const O = A.tocDoCua(g, id), co = O.map((o) => o.c).filter(Boolean), m = co.find((c) => c.id === mo), nay = !!C && !hoi && co.some((c) => c.id === C.id), N = nhan(g), nt = hoc() ? note(g) : '';
      const vong = nay ? C : co.slice().sort((a, b) => A.courseProgress(b) - A.courseProgress(a))[0]; /* ô trình độ chạy theo tốc độ đang học, không thì tốc độ học được nhiều nhất */
      return `<section class="kc-s${m ? ' mo' : ''}${nay ? ' on' : ''}" data-ckid="${esc(g.id)}"><div class="kc-h">${A.oChang(vong, nay)}
        <h3 class="kc-t"><b>${esc(stage(g))}${A.nguonChang ? ' ' + A.nguonChang(g) : ''}</b>${nt ? `<small>${esc(nt)}</small>` : ''}</h3>${N ? `<span class="tag ${N[0]}">${esc(N[1])}</span>` : ''}</div>
        <div class="sp-g" role="group" aria-label="${esc(U('spGroup', { chang: A.stageRange(g) || g.target }))}">${O.map((o) => A.oTocDo(o, o.c ? { why: 1, nay: !!C && !hoi && C.id === o.c.id, mo: mo === o.c.id, at: `data-ck="${esc(o.c.id)}"`, id: 'kc-b-' + esc(o.c.id), nhan: nhanO(o.c, C) } : { why: 1 })).join('')}</div>${m ? than(m, C) : ''}</section>`; };

    const cauTruc = () => `<div class="card"><div class="table-wrap"><table class="format"><thead><tr><th>Kỹ năng</th><th>Thời gian</th><th>Số phần / câu</th><th>Nội dung</th></tr></thead><tbody>${FM.map((f) => { const m = A.skMeta(f.skill); return `<tr><td><span class="row" style="justify-content:flex-start;gap:8px;flex-wrap:nowrap"><span class="ico" style="width:32px;height:32px;border-radius:9px;background:${m.tint};color:${m.color}">${icon[m.icon](16)}</span><b>${m.name}</b></span></td><td data-l="Thời gian">${f.time}</td><td data-l="Số phần / câu">${f.parts}</td><td data-l="Nội dung">${esc(f.what)}</td></tr>`; }).join('')}</tbody></table></div>
        <p class="muted" style="font-size:13px;padding:12px 16px">${esc(U(ex === 'VSTEP' ? 'fmtNote' : 'fmtNoteToeic'))}</p></div>`;
    const thang = () => `<div class="card pad stack"><p class="muted">Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5).</p><div class="levels">${A.VSTEP_LEVELS.map((l) => `<div class="level"><small>${l.band}</small><b>${l.level}</b><small>${l.note}</small></div>`).join('')}</div></div>`;

    /* Bậc thang ở đầu trang: mở tại chỗ như bấm tên chặng, không thêm bước Quay lại. Đang ở thẻ khác hoặc mở thẻ trình duyệt mới thì đi như liên kết thường */
    bacGo = (e, a, h) => { e.preventDefault(); if (mo === a.dataset.ckgo) toi(mo, true); else h.click(); };

    const theCua = (cid) => { const g = A.gocChang(A.findCourse(cid)); return g && document.querySelector(`[data-ckid="${CSS.escape(g.id)}"]`); };
    /* Đưa hàng tên chặng lên ngay dưới thanh trên cùng */
    const toi = (cid, em) => { const e = theCua(cid), bar = document.querySelector('.topbar'); if (!e) return; const y = Math.max(0, scrollY + e.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 8);
      scrollTo({ top: y, behavior: em && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' }); };
    /* Phông chữ, ảnh tới muộn làm trang dài ngắn khác đi: trong 4 giây đầu canh lại cho đúng chỗ, học viên chạm hay cuộn thì thôi */
    const giuCho = (cid) => { if (!window.ResizeObserver) return; const EV = ['wheel', 'touchstart', 'pointerdown', 'keydown'], o = new ResizeObserver(() => { if (mo === cid && document.querySelector('.kc-s.mo')) toi(cid); else thoi(); });
      const thoi = () => { o.disconnect(); EV.forEach((n) => removeEventListener(n, thoi, true)); }; EV.forEach((n) => addEventListener(n, thoi, { capture: true, passive: true })); [document.body, document.querySelector('#view'), document.querySelector('.topbar')].forEach((e) => e && o.observe(e)); setTimeout(thoi, 4000); };
    return {
      title: ten, crumb: ['#/khoa-hoc', khach() ? esc(U('gNavFee')) : 'Khóa học'], edit: () => '#/soan/khoa-hoc/' + (mo || last), path: () => A.url.course(mo || last),
      /* Vào bằng link của chặng khác chặng đang học: cuộn tới chặng đó. Bấm Quay lại thì app đã trả chỗ cuộn cũ, để yên */
      mount() { const C = cur(), dau = C ? C.id : (L()[0] || {}).id; if (mo === dau || (C && A.gocChang(C) === A.gocChang(A.findCourse(mo)) && L()[0] === A.gocChang(C)) || (hoi && exId)) return; setTimeout(() => { const e = mo && theCua(mo); if (scrollY > 4 || !e || (!C && e.getBoundingClientRect().top < innerHeight * 0.65)) return; /* chưa mua: chặng đã thấy trên màn thì giữ giá ở đầu trang */ toi(mo); giuCho(mo); if (e) { e.classList.add('toi'); setTimeout(() => e.classList.remove('toi'), 1800); } }, 0); },
      html() {
        const need = A.startNeed && A.startNeed(ex); if (hoi && !need) mo = last = (A.examCur(ex) || c0).id; hoi = need; /* vừa chọn chặng bắt đầu: mở chặng đó */
        const C = cur(), S = L(), tabs = [['all', U('ckTab')]].concat(FM.length ? [['format', 'Cấu trúc đề']] : [], ex === 'VSTEP' ? [['levels', 'Thang điểm']] : []);
        return `${!S.some((c) => c.owned) && A.afiNote ? A.afiNote(ex) : ''}${hoi ? A.startAsk(ex, 1) : C ? heroHoc(C) : heroKhoa()}
        ${tabs.length > 1 ? `<div class="row c-tabs"><div class="filters" role="group" aria-label="Mục" data-tour-at="course-tabs">${tabs.map((t) => `<button data-filter="${t[0]}" aria-pressed="${tab === t[0]}">${esc(t[1])}</button>`).join('')}</div></div>` : ''}
        ${tab === 'format' ? cauTruc() : tab === 'levels' ? thang() : `<div class="kc" data-tour-at="stages">${[...new Set(S.map(A.gocChang))].map((g) => hang(g, C)).join('')}</div>`}`;
      },
      onClick(b) {
        const d = b.dataset;
        if (d.filter) { tab = d.filter; return true; }
        if (d.ck) { const m = mo !== d.ck, cung = mo && A.gocChang(A.findCourse(mo)) === A.gocChang(A.findCourse(d.ck)); mo = m ? d.ck : ''; if (m) { last = d.ck; if (!cung) setTimeout(() => toi(d.ck, true), 0); } du = false; return true; } /* đổi tốc độ trong cùng chặng: hàng ô đứng yên, chỉ danh sách bài bên dưới đổi */
        if (d.ckpick) { A.startGo(ex, d.ckpick); mo = last = d.ckpick; hoi = A.startNeed && A.startNeed(ex); du = false; setTimeout(() => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 0); return true; } /* về khối đầu trang: chặng mới và nút Bắt đầu Bài 1 */
        if (d.ckinfo) { info[d.ckinfo] = !info[d.ckinfo]; du = false; return true; }
        if (b.hasAttribute('data-allses')) { du = !du; return true; }
        if (d.locked) {
          const si = +d.locked, ses = A.sessionsOf(mo)[si]; if (!ses) return;
          /* Chưa mua / hết hạn: lời nhắc "đã mua khóa nên vẫn mở được" sai với người này, đưa thẳng tới trang mở khóa của bài */
          if (A.sessionOpen && !A.sessionOpen(mo, ses.id)) { A.loc.hash = A.url.lesson(ses.id); return; }
          A.askSkip({ s: 'Bài ' + ses.no, prev: 'Bài ' + si }).then((r) => { if (!r) return; A.openSession(ses.id, r === 'all'); A.toast(r === 'all' ? 'Đã mở toàn bộ bài học và phần' : 'Đã mở Bài ' + ses.no); A.loc.hash = A.url.lesson(ses.id); });
        }
      }
    };
  };
})(window.App);
