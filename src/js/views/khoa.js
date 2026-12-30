/* Phần tính của trang khóa và ba ô tốc độ (docs/luong/hoc-vstep-aptis.md). Giao diện trang khóa: next/man/khoa-hoc/MotKhoa.tsx; hàng Khóa học của bạn: next/man/khoa-hoc/the.tsx.
   Quyền vào bài không đổi: A.sessionOpen, A.sessionUnlocked (pages.js). Chữ: admin › Chữ trên app (ck*). Kiểm: scripts/khoa-test.js. */
(function (A) {
  const { esc, icon } = A, U = (k, v) => A.uiTx(k, v);
  A.dangSoan = () => !!(A.PV || (A.adminMode && A.adminMode())); /* người soạn: xem được cả chặng chưa mở bán */
  /* Chặng có danh sách bài để xem (đã có trong tài khoản, chặng cho xem trước, người soạn); còn lại hiện thông tin chặng và lộ trình bài */
  const coBai = A.coBai = (c) => A.courseHasLessons(c) && !!(c.owned || c.content || A.dangSoan() || A.courseAccess(c.id) !== 'none');
  /* Ô trình độ của chặng: ô vuông bo góc, viền chạy theo phần trăm đã học, học xong thì thành dấu tích (vòng tròn là của bài). Dùng ở trang khóa và cột bài màn học */
  A.oChang = (c, nay) => { const p = A.courseAccess(c.id) !== 'none' ? A.courseProgress(c) : 0, xong = p >= 100; return `<span class="o-ch [&.xong>span]:bg-grn [&.xong>span]:text-white${nay ? ' nay' : ''}${xong ? ' xong' : ''}" style="--p:${p}" aria-hidden="true"><span><small>${esc(c.exam)}</small><b>${xong ? icon.check(12) : ''}${esc(String(c.target || '').replace(/\+$/, ''))}</b></span></span>`; }; /* ghi đủ "VSTEP B1" (anh 24/12/2026) */
  /* Các chặng của khóa, từ thấp tới cao. Bản học nhanh (altOf) đứng sau chặng gốc, chỉ hiện khi đã có hoặc đã đủ chương trình. mo: mã chặng vào từ link, luôn có mặt */
  A.examStages = (ex, mo) => {
    const P = A.pathOf(ex), rk = (c) => { const i = P.indexOf(c.altOf || c.id); return (i < 0 ? 99 : i) + (c.altOf ? 0.5 : 0); };
    return A.COURSES.filter((c) => c && c.exam === ex && (c.id === mo || c.owned || (!c.draft && P.includes(c.id) && (!c.altOf || A.curReady(c))))).sort((a, b) => rk(a) - rk(b));
  };
  /* Mỗi chặng luôn đủ 3 tốc độ (anh chốt 24/12/2026: "mỗi một nhịp là 1 chương trình khác nhau", chặng chính, tốc độ phụ): [{ sp, ten, c }], c = null là tốc độ chưa có chương trình (hiện "Đang soạn", không lấy bài của tốc độ khác thay vào).
     Một chặng là khóa gốc + các khóa altOf. Dùng ở trang khóa và cột bài màn học */
  A.gocChang = (c) => (c && c.altOf && A.findCourse(c.altOf)) || c;
  A.tocDoCua = (goc, mo) => ((A.GOAL || {}).paceOptions || [['mid', 'Bình thường'], ['fast', 'Nhanh'], ['rush', 'Cấp tốc']]).map(([sp, ten]) => ({ sp, ten, c: sp === 'mid' ? goc : A.COURSES.find((c) => c && c.altOf === goc.id && A.speedOf(c) === sp && (c.id === mo || c.owned || A.curReady(c))) || null }));
  /* Học hết bài đã mở mà chặng còn bài sắp mở: tốc độ khác của cùng chặng đã mở đủ bài để học trong lúc chờ. Trả { id, tocdo, n }, không có thì null */
  A.tocDoThay = (c) => { const x = A.tocDoCua(A.gocChang(c), c.id).find((o) => o.c && o.c.id !== c.id && A.courseAccess(o.c.id) === 'on' && A.sessionsOf(o.c.id).length > 0 && !A.upcomingOf(o.c.id).length); return x ? { id: x.c.id, tocdo: x.ten, n: A.sessionsOf(x.c.id).length } : null; };
  A.hocCho = (c) => (A.courseAccess(c.id) === 'on' && A.upcomingOf(c.id).length && A.sessionsOf(c.id).every((s) => A.sessionStats(s).done) ? A.tocDoThay(c) : null);
  A.tenTocDo = (sp) => U('spName', { ten: String((((A.GOAL || {}).paceOptions || []).find((x) => x[0] === sp) || [sp, sp])[1]).toLowerCase() });
  /* Dòng nhỏ trong ô tốc độ: số bài, hoặc đã học tới đâu. ngan: ô hẹp (điện thoại, cột bài) */
  const soBai = (c, ngan) => { const n = A.courseTotalN(c), d = A.courseDoneN(c); return d ? (ngan ? `${d}/${n} ${A.sesW(c)}` : A.courseDoneTx(c)) : n + ' ' + A.sesW(c); };
  A.oTocDo = (x, o) => { const { sp, ten, c } = x, why = o.why ? `<small class="w">${esc((c ? A.paceWhy(c) : ((A.GOAL || {}).paceWhy || {})[sp]) || '')}</small>` : '', b = `<b>${o.hep ? esc(ten) : `<span class="d">${esc(A.tenTocDo(sp))}</span><span class="n" aria-hidden="true">${esc(ten)}</span>`}</b>`;
    if (o.trong) return `<div class="sp-o cho"><span class="flex-1 min-w-0 flex flex-col gap-0.5">${b}${why}</span></div>`;
    if (!c || o.tat) return `<div class="sp-o cho"><span class="flex-1 min-w-0 flex flex-col gap-0.5">${b}<small class="so">${esc(U(c && A.curClass(c) ? 'spClass' : 'spSoon'))}</small>${why}</span></div>`;
    return `<button type="button" class="sp-o${o.nay ? ' nay' : ''}${o.mo ? ' mo' : ''}" ${o.at} ${o.chon ? 'aria-pressed' : 'aria-expanded'}="${!!o.mo}"${o.mo && o.id ? ` aria-controls="${o.id}"` : ''}><span class="flex-1 min-w-0 flex flex-col gap-0.5">${b}<small class="so">${o.hep ? esc(soBai(c, 1)) : `<span class="d">${esc(soBai(c))}${A.curClass(c) ? ' · ' + esc(U('spClass')) : ''}</span><span class="n" aria-hidden="true">${esc(soBai(c, 1))}</span>`}</small>${why}</span>${o.nhan ? `<span class="tag ${o.nhan[0]}">${esc(o.nhan[1])}</span>` : ''}${o.hep || o.chon ? '' : `<span class="kc-c flex-none flex text-mute [transform:rotate(90deg)] [transition:transform_.2s]">${icon.next(18)}</span>`}</button>`; };
  /* Chặng đang học trong một kỳ thi: cùng thứ tự với thẻ mục tiêu (TheMucTieu, next/man/khoa-hoc/the.tsx) */
  A.examCur = (ex) => {
    const my = A.findCourse(A.myCourse()); if (my && my.exam === ex) return my;
    const L = A.goalLegs(ex).L.filter(coBai), du = (c) => A.courseDoneN(c) < A.courseTotalN(c), own = A.examStages(ex).filter((c) => c.owned);
    return L.find((c) => A.courseDoneN(c) && du(c)) || L.find(du) || L[0] || own.find((c) => coBai(c) && du(c)) || own[0] || null;
  };

  /* ---------- Đổi chặng, đổi tốc độ: học theo mã này thì ra sao (bậc thang ở next/man/khoa-hoc/Bac.tsx) ---------- */
  const goc = (c) => A.gocChang(c), tim = (id) => A.findCourse(id), chinh = (ex) => A.pathOf(ex).filter((id) => tim(id) && !tim(id).altOf), /* chỉ chặng gốc: PATHS có cả bản tốc độ khác */ mucCua = (ex, dich) => chinh(ex).findIndex((id) => String(tim(id).target) === String(dich));
  /* Ngày thi của một kỳ thi: ngày đang đặt là của kỳ thi đang theo, kỳ thi khác nằm ở examDates. '' nếu chưa đặt hoặc đã qua */
  const kyLich = A.kyLich = () => (tim(A.myCourse()) || {}).exam || '';
  A.ngayThi = (ex) => { const p = A.store.get().profile || {}, d = (kyLich() === ex ? p.examDate : (p.examDates || {})[ex]) || ''; return d > A.today() ? d : ''; };
  /* Chương trình của một chặng theo một tốc độ, không có thì chương trình gốc */
  A.theoTocDo = (g, sp) => { const x = (g && A.tocDoCua(g).find((o) => o.sp === sp)) || {}; return x.c && A.startValid(g.exam, x.c.id) ? x.c : tim(A.startThay(g.id)) || g; };
  /* Các chặng phải học từ chặng này tới mục tiêu (chặng cao hơn mục tiêu thì mục tiêu lên theo). Chặng chưa có quyền học thì dừng ở đó */
  A.duongTu = (ex, id) => {
    const c = tim(id), GL = A.goalLegs(ex), cur = A.examCur(ex); if (!c) return [];
    if (cur && cur.id === id && GL.L.some((x) => x.id === id)) return GL.L;
    const P = chinh(ex), i = P.indexOf(goc(c).id), den = Math.max(i, mucCua(ex, GL.goal)); if (i < 0) return [c];
    return P.slice(i, den + 1).map((x, k) => (k ? A.theoTocDo(tim(x), A.speedOf(c)) : c)).filter((x, k) => !k || A.courseAccess(x.id) === 'on');
  };
  /* Số phút ít nhất mỗi ngày của một tốc độ (anh 30/12/2026: các tốc độ khác nhau ở chỗ mỗi ngày phải học tối thiểu bao nhiêu). GOAL.paceMinH, sửa ở admin; TOEIC một chương trình thì không có */
  A.phutItNhat = (c) => { const g = goc(c); return A.tocDoCua(g).filter((x) => x.c).length > 1 ? Math.round((+((A.GOAL || {}).paceMinH || {})[A.speedOf(c)] || 0) * 60) : 0; };
  /* { conN, phut: của chặng này; ngay: học xong chặng; tong, ngayDich: học xong cả lộ trình; dich: đầu ra; moc: { mã chặng gốc: ngày xong }; tre: học xong sau ngày thi mấy ngày (0 = kịp); du(mins): mức phút đó có kịp không; han: { ngay, n } hạn dùng hết trước khi học xong */
  A.xetChang = (ex, id) => {
    const c = tim(id), L = A.duongTu(ex, id), moc = {}, gio = {}; let tong = 0, ngay = null;
    const T = A.loTrinh, dat = T.phut(), it = A.phutItNhat(c), dang = !!A.examCur(ex) && A.examCur(ex).id === id && !A.startNeed(ex), hoc = dang || A.speedOf(c) === 'mid' ? dat : Math.max(dat, it); /* hoc: số phút mỗi ngày dùng để tính ngày. Đổi sang Nhanh, Cấp tốc thì ít nhất bằng mức tối thiểu của tốc độ đó; đang học thì tính đúng số phút đã đặt, không vẽ ngày đẹp hơn thật */
    L.forEach((x) => { const m = A.phutCon(x); tong += m; gio[goc(x).id] = x; moc[goc(x).id] = A.ngayXong(tong, hoc); if (x.id === id) ngay = moc[goc(x).id]; });
    const ngayDich = A.ngayXong(tong, hoc), thi = A.ngayThi(ex), wd = T.P().wd;
    const N = thi ? A.goalStudy(Math.round((T.parse(thi) - T.parse(A.today())) / 864e5), wd, T.parse(A.today())).days.length : 0, de = A.phutDe(ex), du = (m) => !thi || tong + de <= N * m + 6; /* kể cả giờ làm đề thi thử, như Lịch học (planState ở plan.js) */
    const cur = L[L.length - 1] || c, GL = A.goalLegs(ex), u = A.units().filter((x) => !x.wait && x.left > 0 && (x.exams || []).includes(ex)).sort((a, b) => b.end - a.end)[0], n = u ? Math.ceil((+ngayDich - +u.end) / 864e5) : 0;
    return { hoc, itNhat: it, nangGio: hoc > dat, conN: Math.max(0, A.courseTotalN(c) - A.courseDoneN(c)), phut: A.phutCon(c), ngay: ngay || A.ngayXong(A.phutCon(c), hoc), tong, ngayDich, dich: mucCua(ex, cur.target) > mucCua(ex, GL.goal) ? String(cur.target) : GL.goal || String(cur.target), moc, khoa: gio, du, tre: du(hoc) ? 0 : Math.max(1, Math.round((+ngayDich - +T.parse(thi)) / 864e5)), treDe: !du(hoc) && +ngayDich < +T.parse(thi) /* đủ giờ học bài, thiếu giờ làm đề */, dat, han: n > 0 ? { ngay: u.end, n, cid: u.cid || 'app' } : null };
  };
  /* Tốc độ gợi ý ở một chặng, theo thứ tự nhiều lý thuyết trước: tốc độ đầu tiên học xong cả lộ trình trước ngày thi; không tốc độ nào kịp thì tốc độ ít giờ nhất. Chưa có ngày thi: Bình thường */
  A.tocDoGoiY = (ex, g) => {
    const L = A.tocDoCua(g).filter((x) => x.c && A.startValid(ex, x.c.id) && !A.curClass(x.c)); if (L.length < 2) return '';
    if (!A.ngayThi(ex)) return (L.find((x) => x.sp === 'mid') || L[0]).c.id;
    const X = L.map((x) => [x.c.id, A.xetChang(ex, x.c.id)]); return (X.find((x) => !x[1].tre) || X.sort((a, b) => a[1].tong - b[1].tong)[0])[0];
  };
  /* Đổi chặng rồi bấm Hoàn tác: trả lại đúng chặng, mục tiêu, ngày thi, kỳ thi đang theo như trước lúc đổi */
  const NHO = ['starts', 'goals', 'focus', 'examDate', 'examDates', 'doiTocDo', 'doiTocDoV'];
  A.chupChang = (ex) => { const st = A.store.get(), p = st.profile || {}, o = {}; NHO.forEach((k) => { o[k] = p[k] === undefined ? undefined : JSON.parse(JSON.stringify(p[k])); }); return { ex, o, mins: (st.plan || {}).mins, last: st.lastLesson, dich: A.targetField(ex) }; };
  A.traChang = (x) => { if (x.dich.set && A.targetField(x.ex).val !== x.dich.val) A.setProfile('target:' + x.ex, x.dich.val); const st = A.store.get(), p = st.profile; NHO.forEach((k) => { if (x.o[k] === undefined) delete p[k]; else p[k] = x.o[k]; }); st.lastLesson = x.last; if (st.plan) { if (x.mins == null) delete st.plan.mins; else st.plan.mins = x.mins; } A.store.save(); if (A.applyOwned) A.applyOwned(); };
})(window.App);
