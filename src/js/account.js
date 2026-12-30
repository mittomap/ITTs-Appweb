/* Thời hạn từng khóa (Khóa lẻ 6 hoặc 12 tháng, Trọn bộ cả lộ trình), Mentor, Module và danh sách đã mua. Dữ liệu mẫu cho bản demo.
   Quy tắc: khóa lẻ có hạn riêng; Trọn bộ một hạn chung cho mọi khóa trong bộ; gia hạn cộng đúng số tháng vào khóa lẻ / Trọn bộ được chọn. Mentor và Module không cộng tháng. */
(function (A) {
  const { esc, icon, store } = A;
  const DAY = 864e5;
  const d0 = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  /* Số ngày còn dùng được. Ngày hết hạn vẫn học được tới hết ngày (app ghi "dùng đến 22/12"), nên đúng ngày đó còn 1 ngày */
  const leftOf = (end, from) => { const n = Math.round((d0(end) - d0(from)) / DAY); return n === 0 ? 1 : Math.max(0, n); };
  const addM = (d, m) => { const x = new Date(d), day = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + m); x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };
  A.fmtDate = (d) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

  /* Cách bán (anh chốt 15/12/2026, bảng "ITTs App - Bảng sản phẩm, giá và chính sách bán"): người mua trả lời 3 câu
     1. Thi gì (VSTEP / APTIS / TOEIC)?  2. Một khóa hay cả lộ trình?  3. Có thêm Mentor không?
     - Khóa lẻ 6 / 12 tháng: mua cho 1 khóa, mỗi khóa một hạn riêng tính từ ngày mua. Gia hạn (khóa lẻ hoặc cả Trọn bộ) dùng đúng 2 gói này.
     - Trọn bộ (bundle): mở cả các khóa trong lộ trình của kỳ thi (A.PATHS), dùng chung một thời hạn, tặng ngày Mentor định hướng (giftMentor) và module tự chọn (giftModule).
     - Trọn bộ + Mentor: như Trọn bộ, kèm mentorMonths tháng Mentor không giới hạn, bắt đầu tính khi học viên bấm Bắt đầu Mentor.
     Đã có khóa lẻ còn hạn mà mua Trọn bộ cùng kỳ thi = nâng cấp: trả giá Trọn bộ trừ số đã trả cho các khóa đó (A.bundleQuote).
     Tên, mô tả có thể dùng {kythi} (VSTEP / APTIS) và {n} (số khóa trong lộ trình). Sửa trong admin: Bán hàng › Bảng giá › thẻ Gói khóa học. */
  A.APP_PLANS = [
    { id: 'pkg01', name: 'Khóa lẻ 6 tháng', sub: '1 khóa · trả một lần, tương đương {moiThang} mỗi tháng học', price: 490000, priceBy: { TOEIC: 790000 }, months: 6 },
    { id: 'pkg02', name: 'Khóa lẻ 12 tháng', sub: '1 khóa · trả một lần, tương đương {moiThang} mỗi tháng học · tiết kiệm {tietKiem}', price: 790000, priceBy: { TOEIC: 1190000 }, months: 12 },
    { id: 'full', name: 'Trọn bộ {kythi}', sub: 'Cả {n} khóa {kythi}, dùng chung một thời hạn · tặng {tangMentor} ngày Mentor định hướng và {tangModule} module tự chọn', price: 1290000, priceBy: { TOEIC: 1990000 }, months: 12, bundle: true, giftMentor: 1, giftModule: 1, best: true },
    { id: 'fullm', name: 'Trọn bộ {kythi} + Mentor 3 tháng', sub: 'Trọn bộ {n} khóa kèm Mentor {thangMentor} tháng (hỏi bài, chữa bài ngắn khi gọi video), bắt đầu khi bạn cần', price: 1990000, priceBy: { TOEIC: 2690000 }, months: 12, bundle: true, mentorMonths: 3, giftMentor: 1, giftModule: 1 }
  ];
  /* Gói của bản cũ (trước 15/12): Combo Toàn diện pkg05, tên "App Tự học". Bản nháp / bản xuất bản cũ thì giữ giá Khóa lẻ, thay phần còn lại bằng bảng mới */
  A.APP_PLANS_DEF = JSON.parse(JSON.stringify(A.APP_PLANS));
  A.isBundle = (P) => !!(P && P.bundle);
  /* Giá riêng theo kỳ thi: gói có priceBy: { TOEIC: 790000 } thì kỳ thi đó bán theo giá này, kỳ thi không ghi thì theo price. Mọi nơi hiện giá, tính tiền
     lấy gói qua 3 hàm dưới (truyền exam), không đọc thẳng A.APP_PLANS[i].price. Gói trả về là bản sao nên so sánh gói bằng id, không bằng === */
  A.planFor = (P, exam) => { const v = P && exam && P.priceBy ? P.priceBy[exam] : null; return v == null || v === '' || !(+v >= 0) ? P : Object.assign({}, P, { price: +v, _ex: exam }); };
  /* Bán theo tháng (anh chốt 22/12/2026): gói ảo 'mo:N' = N tháng mọi đầu ra của gói chung (GOAL.mPacks: VSTEP và APTIS; bundle, như Trọn bộ), giá từ A.GOAL (mPrice, mStep, mMaxOff; goal-calc.js tính).
     Bật thì trang chọn lộ trình, hộp Mua thêm, trang khóa chỉ bán gói tháng; Khóa lẻ / Trọn bộ chỉ còn để đọc đơn cũ, gia hạn cũ */
  A.bundleWord = () => (A.monthsOn() ? 'Lộ trình' : 'Trọn bộ'); /* tên gói cả kỳ thi: bán theo tháng gọi Lộ trình */
  A.monthsOn = () => !!(A.goalMonthsOn && A.goalMonthsOn(A.GOAL));
  A.monthPlan = (n, exam) => { if (!A.goalMonthPrice) return undefined; const q = A.goalMonthPrice(A.GOAL, n, exam), T = String((A.GOAL || {}).mName || 'Gói {goi} {thang} tháng').replace(/\{goi\}/g, A.packName(exam));
    return { id: 'mo:' + q.months, mo: q.months, months: q.months, bundle: true, price: q.price, was: q.was, camp: q.camp, full: q.full, off: q.off, name: T.replace(/\{thang\}/g, q.months), sub: ((A.GOAL || {}).mSub || 'Học được mọi đầu ra trong {thang} tháng').replace(/\{goi\}/g, A.packName(exam)).replace(/\{thang\}/g, q.months), _ex: exam }; };
  /* Số tháng so với lộ trình của học viên (anh 22/12/2026: "ko có cần khuyến khích mua nhiều làm gì, vì mình tư vấn cá nhân hoá").
     Không nói tiết kiệm, không gạch giá do mua dài; chỉ nói số tháng đang chọn vừa, thiếu hay dư so với lộ trình. Chữ: UI_TEXT.moFit*, moTier */
  /* Vạch dưới thanh trượt số tháng: MỘT bộ cho mọi nơi (vòng chấm 1: mỗi nơi một kiểu 1 3 6 9 12 / 1 3 4 6 12 / 1 3 6 12). Mốc ở admin › Chọn lộ trình (GOAL.mMarks, mốc ★: GOAL.mStars), thêm 1 và số tháng lớn nhất */
  A.moMarks = (ST, unit) => A.vachMoc(ST, unit || 'tháng', A.starList(A.GOAL || {}), A.campMarks({ marks: (A.GOAL || {}).mMarks || '1, 3, 6, 12' }));
  A.moNeedOf = (R) => ({ gm: R.needMonths || (R.plan && R.plan.months) || 0, sg: R.sugMonths || 0, nw: R.needW || 0, nd: R.needD || 0, nm: R.needMin || 0, nc: R.needDay || 0, wd: R.wd, have: R.haveD || 0, buy: !!R.byMonth, W: R.W || 0, hpd: R.hpd || 0, sig: [R.exam, R.goal, R.now, R.W, R.hpd].join('|'), late: !!R.W && (R.cls ? R.weeks : R.ownW || R.weeks) > R.W, les: R.lesD || 0, xa: !!R.xa });
  A.moNeed = (exam) => (A.goalNeed && A.goalNeed(exam)) || (A.gfPlanNeed && A.gfPlanNeed(exam)) || null;
  A.moFit = (m, N) => { const U = A.UI_TEXT || {}, f = (k, d, V) => A.dien(U[k] || d, V); if (!N || !(+N.nw > 0)) return ''; /* chưa có số tuần thì không nói vừa hay thiếu */
    /* N (A.moNeedOf): gm = số tháng gợi ý, nw = số tuần lộ trình (đúng số tuần hiện trên màn), have = số ngày còn hạn, buy = còn chặng phải mua, late = không kịp ngày thi, W = số tuần tới ngày thi.
       Tính bằng ngày thật của tháng lịch (A.moDays, goal-calc.js), cùng quy tắc với số tháng gợi ý: số gợi ý luôn là số nhỏ nhất "vừa" */
    const nw = +N.nw || 0, need = +N.nm || Math.max(nw * 7, +N.nd || 0) /* số ngày ít nhất gói phải phủ, cùng số với R.needMonths */, full = Math.max(nw * 7, +N.nd || 0), have = +N.have || 0, days = (A.moDays ? A.moDays(m) : m * 30) + have, end = A.moEnd ? A.moEnd(m) : null;
    const V = { toi: N.W && days < N.W * 7 ? 'sát ngày thi' : 'ngày thi', gio: N.hpd ? ((h) => { const g = Math.floor(h), p = Math.round((h - g) * 60); return [g ? g + ' giờ' : '', p ? p + ' phút' : ''].filter(Boolean).join(' '); })(+N.hpd) /* cùng cách ghi với nút chọn giờ học: 1 giờ 30 phút */ : '', thang: m, tuan: A.lauR({ ownW: nw, needMonths: +N.gm || 0, W: +N.W || 0, haveD: +N.have || 0 }), ngay: have, du: Math.max(1, Math.round((days - full) / 30)), duT: A.lauNgay(days - full), goi: +N.gm || 0, het: end ? A.fmtDate(end) : '', truoc: N.W ? A.lauNgay(N.W * 7 - days) : '' };
    if (need && have >= need && !N.buy && A.moTight && A.moTight(have, N).bot) return f('moFitEnoughRest', 'Hạn bạn đang có ({ngay} ngày) vừa đủ để học hết lộ trình nếu bạn bớt {bot} ngày nghỉ. Bạn chưa cần mua thêm.', Object.assign(V, { bot: A.moTight(have, N).bot }));
    if (need && have >= need && !N.buy) return f('moFitEnough', 'Hạn bạn đang có ({ngay} ngày) đã đủ cho lộ trình khoảng {tuan}. Bạn chưa cần mua thêm; {thang} tháng này là thời gian dư để ôn lại.', V);
    /* Có ngày thi (28/12/2026): gói tính tới ngày thi. les = số ngày ít nhất để học hết, late = học hết thì đã qua ngày thi, xa = thi rất xa sau khi học xong */
    const thiT = A.lauNgay; V.truocT = N.W ? thiT(need - days) : '';
    if (N.W && !N.xa && need && days < need && days >= (+N.les || 0)) return f('moFitShortExam', '{thang} tháng đủ để học hết bài, nhưng hết hạn trước ngày thi khoảng {truocT}.', V);
    if (N.W && !N.xa && need && days < need) return f('moFitShortDay', 'Gói này hết hạn trước ngày thi khoảng {truocT}, lúc đó bạn chưa học hết bài. Hết hạn bạn vẫn gia hạn được.', V);
    if (need && days < need && have > 0) return f('moFitShortHave', '{thang} tháng cộng với {ngay} ngày bạn còn hạn vẫn chưa đủ cho lộ trình khoảng {tuan} của bạn. Bạn có thể học trước rồi gia hạn thêm khi cần.', V);
    if (need && days < need) return f('moFitShort', '{thang} tháng chưa đủ cho lộ trình khoảng {tuan} của bạn (học {gio} mỗi ngày). Bạn có thể học trước rồi gia hạn thêm khi cần.', V);
    if (N.late && m > Math.max(+N.gm || 0, +N.sg || 0)) return f('moFitLateLong', '{thang} tháng dài hơn thời gian tới ngày thi. Bạn chỉ cần khi định dời ngày thi.', V);
    if (N.late) return f('moFitLate', '{thang} tháng dùng được tới ngày thi, nhưng chưa đủ thời gian để học hết lộ trình khoảng {tuan}.', V);
    if (N.W && !N.xa && m > Math.max(+N.gm || 0, +N.sg || 0)) return f('moFitLongExam', '{thang} tháng dài hơn thời gian tới ngày thi khoảng {duT}.', V);
    if (N.W && !N.xa && have > 0) return f('moFitExamHave', '{thang} tháng cộng với {ngay} ngày gói còn hạn là đủ để học hết lộ trình khoảng {tuan} và ôn tới {toi}.', V);
    if (N.W && !N.xa) return f('moFitExamOk', '{thang} tháng đủ để học hết lộ trình khoảng {tuan} và ôn tới {toi}.', V);
    if (m > +N.gm && N.gm && have > 0) return f('moFitLongHave', '{thang} tháng, cộng với {ngay} ngày bạn còn hạn, dài hơn lộ trình của bạn khoảng {duT}. Bạn có thêm thời gian để ôn lại hoặc học chậm hơn.', V);
    if (m > +N.gm && N.gm) return f('moFitLong', '{thang} tháng dài hơn lộ trình của bạn khoảng {duT}. Bạn có thêm thời gian để ôn lại hoặc học chậm hơn.', V);
    const ok = have > 0 && N.buy ? f('moFitUnlock', '{thang} tháng cộng với {ngay} ngày gói còn hạn là đủ cho lộ trình khoảng {tuan}, học được mọi đầu ra.', V) : have > 0 ? f('moFitOkHave', '{thang} tháng, cộng với {ngay} ngày bạn còn hạn, vừa với lộ trình khoảng {tuan} của bạn (học {gio} mỗi ngày).', V) : N.W && m * 4.35 - nw >= 2 ? f('moFitOkOn', '{thang} tháng đủ để học hết lộ trình khoảng {tuan}, còn lại để ôn.', V) : f('moFitOk', '{thang} tháng vừa với lộ trình khoảng {tuan} của bạn (học {gio} mỗi ngày).', V);
    const sat = A.moTight ? A.moTight(days, N) : { k: '' }; V.bot = sat.bot; if (sat.k) { const x = sat.k === 'early' ? f('moFitEarly', '{thang} tháng là vừa đủ để bạn học hết lộ trình.', V) : f('moFitRest', '{thang} tháng là vừa đủ để học hết lộ trình, nếu bạn bớt {bot} ngày nghỉ.', V); if (!have) return x; if (sat.k === 'rest') return f('moFitRestHave', '{thang} tháng, cộng với {ngay} ngày bạn còn hạn, vừa đủ để học hết lộ trình nếu bạn bớt {bot} ngày nghỉ.', V); }
    return ok; };
  A.moTier = () => String((A.UI_TEXT || {}).moTier || 'Chưa biết cần mấy tháng? Trả lời vài câu tư vấn, app gợi ý số tháng theo lộ trình của bạn.');
  /* Câu trên kèm lối sang tư vấn: dùng ở Thanh toán, Mua thêm khi chưa có lộ trình của kỳ thi đó */
  A.moTierH = (exam) => esc(A.moTier()) + (A.url.goal ? ` <a href="${A.url.goal(exam)}">${esc(A.auth && A.auth.guest ? (A.UI_TEXT || {}).gNavFind || 'Tư vấn lộ trình' : (A.UI_TEXT || {}).shopGoalLink || 'Tư vấn đạt mục tiêu')}</a>` : '');
  A.planOf = (id, exam) => /^mo:\d+$/.test(id) ? A.monthPlan(+id.slice(3), exam) : /^afi:/.test(id) ? (A.afiPlan ? A.afiPlan(id, exam) : undefined) /* mức tài trợ thành viên, src/js/afi.js */ : A.planFor((A.APP_PLANS || []).find((p) => p.id === id), exam);
  A.coursePlans = (exam) => (A.APP_PLANS || []).filter((p) => !p.bundle && !p.mentorMonths).map((p) => A.planFor(p, exam));
  A.bundlePlans = (exam) => (A.APP_PLANS || []).filter((p) => p.bundle).map((p) => A.planFor(p, exam));
  /* Còn chặng cao hơn chưa có thì mới hỏi "muốn học lên mức cao hơn" */
  A.canUp = (exam) => { const L = A.pathOf(exam), c = L.length && A.findCourse(L[L.length - 1]); return !c || !c.owned; };
  /* Gói chung (GOAL.mPacks, A.goalPack ở goal-calc.js): VSTEP và APTIS một học phí, một thời hạn. Mọi nơi hỏi "gói này gồm gì", "hai kỳ thi có chung gói không" gọi các hàm dưới, không so tên kỳ thi.
     packOf: các kỳ thi đang mở trong gói; packKey: mã gói (kỳ thi đứng đầu); packName "VSTEP và APTIS"; packTitle "Gói VSTEP và APTIS"; packPath: mọi chặng của gói; packNote: câu gói gồm gì, kỳ thi nào mua riêng */
  A.packKey = (exam) => A.goalPack(A.GOAL, exam)[0];
  A.packSame = (a, b) => !!a && !!b && A.packKey(a) === A.packKey(b);
  A.packOf = (exam) => A.goalPack(A.GOAL, exam).filter((e) => e === exam || (!A.examOff(e) && A.pathOf(e).length));
  const vaTen = (L) => (L.length > 1 ? L.slice(0, -1).join(', ') + ' và ' + L[L.length - 1] : L[0] || '');
  A.packName = (exam) => vaTen(A.packOf(exam));
  A.packTitle = (exam) => (A.monthsOn() ? A.uiTx('packT', { goi: A.packName(exam) }) : 'Trọn bộ ' + exam);
  A.packPath = (exam) => [].concat(...A.packOf(exam).map((e) => A.pathOf(e)));
  A.packNote = (exam) => { const N = (A.examList ? A.examList() : []).filter((e) => !A.packSame(e, exam)); return A.uiTx(A.packOf(exam).length > 1 ? 'packNote' : 'packNote1', { goi: A.packName(exam) }) + (N.length ? ' ' + A.uiTx('packOther', { kythi: vaTen(N) }) : ''); };
  /* Thời hạn của gói chứa kỳ thi exam: { has: còn hạn, left: số ngày còn, end, wait }. Đổi mục tiêu sang kỳ thi cùng gói thì vẫn là hạn này (tính đủ hay thiếu: A.goalRun trả haveD, needD) */
  A.packTerm = (exam) => { const u = A.units().filter((x) => (x.exams || []).includes(exam)).sort((a, b) => b.left - a.left)[0]; return u ? { has: u.left > 0, left: u.left, end: u.end, wait: !!u.wait } : { has: false, left: 0, end: null, wait: false }; };
  A.pathOf = (exam) => ((A.PATHS || {})[exam] || []).filter((id) => A.findCourse(id));
  /* Các khóa trong Trọn bộ một kỳ thi (theo PATHS), dạng chip ngắn: Pre-VSTEP · B1 · B2 · B1 Cấp tốc, kèm dòng thời hạn. Chữ sửa ở UI_TEXT.bundleInc / bundleTerm */
  A.bundleInc = (exam, P, noTerm) => { /* noTerm: không in dòng hạn (Trang chủ khách đã có ô Hạn dùng riêng) */
    const T = A.UI_TEXT || {}, ids = A.pathOf(exam); if (!ids.length) return '';
    const nm = (id) => A.courseName(A.findCourse(id)).replace(new RegExp('^' + exam + '\\s+', 'i'), '');
    const term = String(T.bundleTerm == null ? '{thang} tháng, dùng chung một thời hạn' : T.bundleTerm).replace('{thang}', (P && P.months) || 12);
    return `<div class="co-inc flex flex-wrap items-center gap-1.5 text-13 mx-0 -mt-0.5 mb-0.5"><span class="text-mute font-semibold">${A.esc(T.bundleInc || 'Gồm các khóa:')}</span>${ids.map((id) => `<span class="inline-flex items-center h-6 px-2.25 py-0 rounded-full bg-card border border-line font-bold text-[12.5px]">${A.esc(nm(id))}</span>`).join('')}${term && !noTerm ? `<small>${A.esc(term)}</small>` : ''}</div>`;
  };
  A.planText = (t, exam) => String(t || '').replace(/\{goi\}/g, exam ? A.packName(exam) : '').replace(/\{kythi\}/g, exam || '').replace(/\{n\}/g, A.pathOf(exam).length);
  /* Dòng phụ của gói (Bảng giá, Mentor): số quy đổi TỰ TÍNH từ giá, không viết tay (17/12/2026, anh: đổi giá ở MỘT chỗ là mọi nơi theo).
     {gia} giá gói, {thang} số tháng, {moiThang} giá quy ra mỗi tháng, {tietKiem} tiết kiệm so với mua lẻ gói nhỏ nhất cùng loại,
     {goc} giá gốc, {giam} % giảm so với giá gốc, {hanMentor} hạn dùng ngày Mentor (tháng),
     {tangMentor} {tangModule} quà tặng, {thangMentor} số tháng Mentor kèm Trọn bộ; cùng {kythi} {n} như planText */
  A.priceSub = (p, exam) => { if (!p) return ''; const t = exam === false ? String(p.sub || '') : A.planText(p.sub, exam); /* exam false: giữ {kythi} {n} cho web tự điền */ if (t.indexOf('{') < 0) return t;
    const CP = A.coursePlans(p._ex || exam);
    const fam = CP.some((x) => x.id === p.id) ? 'course' : p.bundle ? 'bundle' : '';
    const thang = p.months || 0, r100 = (x) => Math.round(x / 100) * 100, price = +p.price || 0;
    let goc = 0;
    if (fam === 'course') { const b = CP.slice().sort((a, c) => a.price / a.months - c.price / c.months).pop(); goc = b && b.id !== p.id ? r100(b.price / b.months * thang) : 0; }
    const V = { gia: A.money(price), thang, moiThang: thang ? A.money(r100(price / thang)) : '', tietKiem: goc > price ? A.money(goc - price) : '', goc: goc ? A.money(goc) : '', giam: goc > price ? Math.round((1 - price / goc) * 100) + '%' : '', hanMentor: A.MENTOR_VALID, tangMentor: p.giftMentor || 0, tangModule: p.giftModule || 0, thangMentor: p.mentorMonths || 0 };
    return t.replace(/\{(\w+)\}/g, (m, k) => (k in V ? V[k] : m)).replace(/\s*·\s*tiết kiệm\s*(?=·|$)/g, '').replace(/(^|·)\s*Giảm\s*(?=·|$)/g, '$1').replace(/(^|·)\s*gốc\s*(?=·|$)/g, '$1').replace(/·\s*·/g, '·').replace(/,?\s*(?:và|,)\s*0 (?:module tự chọn|(?:buổi|ngày) Mentor định hướng)/g, '').replace(/([Tt]ặng) 0 (?:(?:buổi|ngày) Mentor định hướng|module tự chọn) và /g, '$1 ').replace(/\s*·\s*tặng 0 (?:(?:buổi|ngày) Mentor định hướng|module tự chọn)\s*(?=·|$)/g, '').replace(/^\s*·\s*|\s*·\s*$/g, ''); };
  A.planName = (P, exam) => A.planText(P && P.name, exam);
  /* Mua thêm module: cả bộ module một giá */
  A.MODULE_ALL = 790000;
  A.MODULE_OFF = 0.1; /* mua từ 2 module giảm 10% tổng */
  /* Mã giới thiệu nhập ở trang thanh toán (không phân biệt hoa thường). pct: giảm % tổng đơn, amount: giảm thêm số tiền (đồng),
     until: hạn dùng năm-tháng-ngày (để trống = không hạn), active: tắt để ngừng nhận. Sửa trong admin: Bán hàng › Mã giới thiệu.
     ITTs: anh chốt 11/12, đưa đơn về 0đ để mua thử các khóa đã soạn nội dung. */
  A.PROMOS = [
    { code: 'ITTs', name: 'Giới thiệu nội bộ ITTs', pct: 100, amount: 0, camp: true /* dùng chung được với chiến dịch ưu đãi (A.CAMPS) */, until: '', active: true, note: 'Đơn về 0đ, bỏ qua bước thanh toán' }
  ];

  /* Nâng lên Trọn bộ (thay ưu đãi giảm 50% khóa thêm từ 15/12/2026): học viên đã có khóa lẻ thấy ở trang Khóa học, cạnh các khóa đã sở hữu,
     một thẻ mời nâng lên Trọn bộ của kỳ thi đó, chỉ trả phần chênh lệch (giá Trọn bộ trừ số đã trả cho các khóa cùng kỳ thi còn hạn).
     off: giảm thêm (đồng) nếu nâng cấp trong thời hạn ưu đãi; hours: số giờ ưu đãi tính từ lần đầu thấy thẻ, until: ngày kết thúc chung.
     Không giảm thêm (off 0) thì không có đồng hồ, thẻ luôn hiện. {khoa} = các khóa đã có, {tronbo} = tên Trọn bộ, {n} = số khóa, {thang} = số tháng,
     {gia} = giá phải trả. Sửa trong admin: Bán hàng › Gợi ý & nâng lên Trọn bộ. */
  A.UPSELL = { on: true, off: 0, hours: 0, until: '', label: 'Ưu đãi riêng cho bạn', text: 'Bạn đã có {khoa}. Nếu lên {tronbo}, bạn học được cả {n} khóa trong {thang} tháng và số tiền đã trả được trừ vào giá.', textEarly: 'Bạn đã có {khoa}. Trong giờ Early bird, bạn lên {tronbo} với giá {gia} như người mới và học được cả {n} khóa trong {thang} tháng.', btn: 'Nâng lên Trọn bộ',
    recoOn: true, reco: '', recoMax: 3, recoLabel: 'Gợi ý cho bạn', recoWhy: 'Bước tiếp theo trong lộ trình {kythi} của bạn', recoWhyPick: 'Trung tâm gợi ý cho bạn' };
  /* Early bird: trong một khung giờ chung cho mọi người (start + hours), mua mới Khóa lẻ có giá price, mua mới Trọn bộ có giá priceFull
     (đồng; 0 = miễn phí; để trống = giữ giá thường. Mặc định để trống: bật Early bird mà quên điền giá thì không thành tặng miễn phí; cả hai ô trống = không có ưu đãi, dải không hiện). Không áp cho gói có Mentor, gia hạn, nâng cấp.
     Trước giờ bắt đầu và sau khi hết giờ thì không hiện, không giảm. Website giới thiệu đọc đúng cấu hình này.
     start: năm-tháng-ngày giờ:phút theo giờ Việt Nam (vd. 2026-12-15 20:00). {gia} = giá Khóa lẻ, {giatb} = giá Trọn bộ, {gio} = số giờ. Sửa trong admin: Bán hàng › Early bird. */
  A.EARLY = { on: false, start: '', hours: 48, price: '', priceFull: '', label: 'Early bird', title: 'Giá ưu đãi trong {gio} giờ', text: 'Khóa lẻ còn {gia}, cả lộ trình còn {giatb}. Sau thời gian này, giá trở lại như bình thường.', moPct: '', textMo: 'Các gói tháng được giảm thêm {pt}%. Sau thời gian này, giá trở lại như bình thường.', btnMo: 'Chọn lộ trình', btn: 'Chọn khóa ngay' };
  A.earlyStart = (s) => { const m = String(s || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?$/); return m ? Date.parse(`${m[1]}-${m[2]}-${m[3]}T${String(m[4] || 0).padStart(2, '0')}:${m[5] || '00'}:00+07:00`) : NaN; };
  /* Đọc ô giá Early bird: trống (kể cả chỉ có dấu cách) = null = giữ giá thường; chữ có dấu chấm, phẩy, "đ" (1.990.000đ) lấy phần số */
  A.ebNum = (x) => { if (x == null) return null; if (typeof x === 'number') return isNaN(x) ? null : Math.max(0, Math.round(x)); const d = String(x).replace(/[^\d]/g, ''); return d === '' ? null : +d; };
  /* Bỏ các vế câu (ngăn bởi , . ;) có chứa tok; vế đứng trước đổi dấu phẩy thành dấu chấm cho câu còn lại tròn nghĩa. Website dùng bản giống hệt (site.js ebDrop) */
  A.ebDrop = (x, tok) => {
    if (!tok || x.indexOf(tok) < 0) return x;
    const P = x.replace(/([,.;])\s+/g, '$1\u0001').split('\u0001'), has = (p) => p != null && p.indexOf(tok) >= 0;
    /* Chỉ đổi dấu phẩy thành dấu chấm khi vế ngay sau bị bỏ; câu khác giữ nguyên dấu phẩy */
    const K = P.map((p, i) => (has(p) ? null : has(P[i + 1]) ? p.replace(/[,;]$/, '.') : p)).filter((p) => p != null);
    if (!K.length) return '';
    const r = K.join(' ').replace(/[,;]$/, '.').replace(/([.] )(\p{Ll})/gu, (_, d, c) => d + c.toUpperCase());
    return r.charAt(0).toUpperCase() + r.slice(1);
  };
  A.early = (at) => {
    const E = A.EARLY || {}, t0 = A.earlyStart(E.start), h = +E.hours, now = at || A.priceAt || Date.now(); /* A.priceAt: giờ chốt giá của đơn đang thanh toán (checkout.js) */
    if (E.on === false || isNaN(t0) || !(h > 0)) return null;
    const end = t0 + h * 36e5; if (now < t0 || now >= end) return null;
    const price = A.ebNum(E.price), pf = A.ebNum(E.priceFull), mp = Math.min(50, Math.max(0, parseFloat((String(E.moPct == null ? '' : E.moPct).match(/\d+(?:[.,]\d+)?/) || ['0'])[0].replace(',', '.')) || 0)) /* % có thể lẻ: 7,5 */, MO = A.monthsOn && A.monthsOn();
    /* Bán theo tháng (22/12/2026): Early bird chỉ là % giảm cho gói tháng (EARLY.moPct); trống hoặc 0 thì không có Early bird. Số tiền Khóa lẻ / Trọn bộ không áp cho gói tháng (thread web phát hiện: trừ thẳng làm gói 1 tháng về 0đ) */
    if (MO ? !(mp > 0) : price == null && pf == null) return null; /* chưa điền giá nào: không có gì để giảm, không hiện dải */
    const gia = price != null ? (price ? A.money(price) : '0đ') : '', giatb = pf != null ? (pf ? A.money(pf) : '0đ') : '';
    /* Ô giá nào để trống (giữ giá thường) thì bỏ vế câu nói về giá đó, không ghi "Khóa lẻ còn <giá thường>" như thể đang giảm */
    const fill = (x) => (MO ? A.ebDrop(A.ebDrop(String(x || ''), '{gia}'), '{giatb}') : A.ebDrop(A.ebDrop(String(x || ''), price == null && '{gia}'), pf == null && '{giatb}').replace(/\{gia\}/g, gia).replace(/\{giatb\}/g, giatb).replace(/\{gio\}/g, h)).replace(/\{pt\}/g, String(mp).replace(".", ",")).replace(/\{gio\}/g, h);
    return { start: t0, end, price: MO ? null : price, priceFull: MO ? null : pf, moPct: MO ? mp : 0, label: fill(E.label) || 'Early bird', title: fill(E.title), text: fill(MO ? E.textMo || 'Các gói tháng được giảm thêm {pt}%. Sau thời gian này, giá trở lại như bình thường.' : E.text), btn: fill(E.btn) || 'Chọn khóa', other: MO ? '' : (() => { const X = A.examList().filter((e) => (A.APP_PLANS || []).some((p) => A.planFor(p, e) !== p)); return X.length ? String((A.UI_TEXT || {}).earlyOther || 'Khóa {kythi} được giảm cùng số tiền này.').replace(/\{kythi\}/g, X.join(', ')) : ''; })() };
  };
  /* Giá Early bird của một gói khi mua mới (null = không áp). owned: đã có khóa này (Khóa lẻ) hoặc đã có khóa cùng kỳ thi (Trọn bộ) */
  /* Trọn bộ trong Early bird: mọi người (mua mới, nâng cấp từ khóa lẻ, có khóa đã hết hạn) cùng giá Early bird của Trọn bộ.
     Trọn bộ + Mentor giảm đúng phần giảm của Trọn bộ (giá gói − (giá Trọn bộ − giá Early bird)), để không rẻ hơn Trọn bộ Early bird + Mentor mua riêng */
  A.earlyBundle = (P) => {
    if (P && P.mo) { const E = !P.camp /* đúng mốc của chiến dịch thì không cộng dồn Early bird */ && A.early(); if (!E || !(E.moPct > 0)) return null; const v = Math.round(P.price * (1 - E.moPct / 100) / 1000) * 1000; return v < P.price ? v : null; } /* gói tháng: giảm theo % (EARLY.moPct) */
    const E = P && P.bundle && A.early(); if (!E || E.priceFull == null) return null;
    const B = A.bundlePlans().find((p) => !p.mentorMonths); if (!B) return null;
    /* Gói + Mentor và kỳ thi có giá riêng (priceBy): giảm cùng số tiền với Trọn bộ giá chung */
    const v = P.mentorMonths || P._ex ? Math.max(0, P.price - Math.max(0, B.price - E.priceFull)) : E.priceFull;
    return v < P.price ? v : null;
  };
  /* Giá Early bird của một gói (null = không áp). Khóa lẻ: owned = đang có khóa này còn hạn hoặc khóa thuộc Trọn bộ (gia hạn giữ giá thường); khóa lẻ đã hết hạn truyền false (mua lại như người mới). Trọn bộ: xem A.earlyBundle, owned bỏ qua */
  A.earlyPrice = (P, owned) => { if (P && P.bundle) return A.earlyBundle(P); const E = !owned && P && A.early(); if (!E) return null; const B0 = A.coursePlans()[0], B1 = P._ex && A.coursePlans(P._ex)[0], v = E.price == null ? null : E.price + (B0 && B1 ? Math.max(0, B1.price - B0.price) : 0); return v != null && v < P.price ? v : null; };
  /* Dải Early bird (Trang chủ, Khóa học): cùng kiểu thông báo .exp-note của app, đồng hồ đếm ngược .up-cd */
  A.earlyBanner = (noBtn) => {
    const E = A.early();
    /* Đã có Trọn bộ còn hạn của mọi kỳ thi thì không còn gì để mua giá Early bird: ẩn dải (rà 18/12/2026) */
    if (!(A.auth && A.auth.guest) && A.examList().every((e) => A.units().some((x) => x.bundle && x.exams.includes(e) && x.left > 0))) return '';
    if (!E) return A.campBanner ? A.campBanner(noBtn) : ''; /* không có Early bird thì tới chiến dịch ưu đãi (ban.js) */
    return `<div class="exp-note bad eb-note" data-tour-at="early"><span class="exp-ic" aria-hidden="true">${icon.sparkle(20)}</span><p><b class="eb-l">${esc(E.label)}</b> <b>${esc(E.title)}</b><br><span class="muted">${esc(E.text)}${E.other ? ' ' + esc(E.other) : ''}</span></p>${A.upCountdown(E.end)}${noBtn ? '' : `<a class="btn btn-sm b-r" href="${E.moPct && A.url.goal ? A.url.goal() : '#/khoa-hoc'}">${esc(E.moPct ? (A.EARLY || {}).btnMo || 'Chọn lộ trình' : E.btn)}</a>`}${A.adminMode && A.adminMode() ? `<span class="inline-flex items-center gap-1 px-2 py-0.75 rounded-8 bg-card border border-line text-ink2 normal-case tracking-[0] cursor-pointer" role="button" tabindex="0" data-admat="#/early-bird" title="Sửa Early bird trong trình soạn">${icon.pen(13)} Sửa</span>` : ''}</div>`;
  };

  /* Khóa gợi ý ở mục Khóa học khác (trang Khóa học): xếp lên đầu, có nhãn và lý do ngắn. reco = mã khóa cách nhau dấu phẩy (trung tâm tự chọn),
     để trống = các khóa chưa mua nằm sau khóa cao nhất đã có trong lộ trình mỗi kỳ thi (đi cho hết lộ trình). recoMax = tối đa bao nhiêu khóa. */
  A.bestLabel = () => (A.UI_TEXT || {}).bestLabel || 'Nên chọn';
  /* Dấu gợi ý trên dòng chọn gói (chọn liên quan đến tiền): nhãn viên nhỏ có ngôi sao NẰM TRONG nhãn, cạnh tên gói, đi cùng dòng. Không huy hiệu tròn đè góc dòng (bỏ 17/12/2026, lơ lửng khi rê chuột). Chọn nội dung (tab, bộ lọc) không dùng ngôi sao. docs/10 mục 11 */
  A.bestMark = () => `<i class="sh-best not-italic text-12 font-bold px-2 py-0.5 ml-1.5 rounded-full bg-grnT text-grnI [vertical-align:2px] whitespace-nowrap inline-flex items-center gap-1"><svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>${A.esc(A.bestLabel())}</i>`;
  A.recoCourses = () => {
    const U = A.UPSELL || {}, C = A.COURSES || [], P = A.PATHS || {}, max = Math.max(0, +U.recoMax || 0);
    if (U.recoOn === false || !max) return [];
    /* khóa đi nhanh (altOf) thay một khóa đã có thì không gợi ý (vd đã có APTIS B1 thì không mời B1 Fast Track) */
    const free = (c) => c && !c.owned && !c.draft && !(c.altOf && (A.findCourse(c.altOf) || {}).owned), out = [];
    const add = (c, why) => { if (free(c) && !out.some((x) => x.c.id === c.id)) out.push({ c, why }); };
    String(U.reco || '').split(/[\s,;]+/).filter(Boolean).forEach((id) => add(A.findCourse(id), U.recoWhyPick || ''));
    if (!out.length) Object.keys(P).forEach((ex) => { const path = P[ex] || [], top = Math.max(-1, ...path.map((id, i) => ((A.findCourse(id) || {}).owned || C.some((c) => c.owned && c.altOf === id) ? i : -1))); if (top >= 0) path.slice(top + 1).forEach((id) => add(A.findCourse(id), String(U.recoWhy || '').replace(/\{kythi\}/g, ex))); });
    return out.slice(0, max);
  };
  /* Báo giá Trọn bộ P của kỳ thi exam cho tài khoản hiện tại: mua mới, nâng cấp (trừ số đã trả cho khóa lẻ cùng kỳ thi còn hạn), hay đã có Trọn bộ */
  A.bundleQuote = (P, exam) => {
    P = A.planFor(P, exam);
    const acc = A.account(), path = P.mo ? A.packPath(exam) : A.pathOf(exam);
    /* gói tháng: tính cả khóa nhịp nhanh cũ của kỳ thi (altOf, không nằm trong PATHS) để số tháng mua cộng sau đúng hạn đang có */
    const mine = acc.items.filter((x) => path.includes(x.cid) || (P.mo && path.includes((A.findCourse(x.cid) || {}).altOf)));
    const has = mine.find((x) => (P.mo ? A.packSame(x.bundle, exam) : x.bundle === exam) && x.left > 0);
    const from = mine.filter((x) => !x.bundle && x.left > 0), credit = from.reduce((t, x) => t + (+(x.paid != null ? x.paid : x.price) || 0), 0);
    const U = from.length ? A.upsellFor(exam) : null, extra = U && U.off ? U.off : 0;
    const normal = Math.max(0, P.price - credit - extra), ep = A.earlyBundle(P), early = ep != null && ep < normal;
    return { exam, path, has: !!has, owned: mine.length > 0, from, credit: early ? 0 : Math.min(credit, P.price), paid: Math.min(credit, P.price), extra: early ? 0 : extra, normal, early, price: early ? ep : normal, full: P.price };
  };
  /* Thẻ mời nâng lên Trọn bộ cho một kỳ thi: chỉ khi học viên có khóa lẻ còn hạn của kỳ thi đó và chưa có Trọn bộ */
  A.upsellFor = (exam) => {
    const U = A.UPSELL || {}; if (U.on === false || A.monthsOn()) return null; /* bán theo tháng: không còn Trọn bộ để nâng lên, gia hạn theo tháng ở Mua thêm */
    const acc = A.account(), path = A.pathOf(exam), mine = acc.items.filter((x) => path.includes(x.cid));
    if (!mine.some((x) => !x.bundle && x.left > 0) || mine.some((x) => x.bundle === exam && x.left > 0) || !path.some((id) => !mine.some((x) => x.cid === id && x.left > 0))) return null;
    const off = Math.max(0, Math.round(+U.off || 0));
    let end = 0;
    if (off) {
      if (U.until && /^\d{4}-\d{2}-\d{2}$/.test(String(U.until).trim())) end = new Date(String(U.until).trim() + 'T23:59:59').getTime();
      else if (+U.hours > 0) { const st = store.get(), seen = st.upsellSeen = st.upsellSeen || {}, k = 'full-' + exam; if (!seen[k]) { seen[k] = Date.now(); store.save(); } end = seen[k] + U.hours * 36e5; }
    }
    return { exam, off: end && end <= Date.now() ? 0 : off, end: end && end > Date.now() ? end : 0 };
  };
  /* Thẻ nâng cấp ở trang Khóa học: kỳ thi có khóa đã mua gần nhất. c = khóa chưa có tiếp theo trong lộ trình (làm bìa thẻ) */
  A.upsell = () => {
    const U = A.UPSELL || {}, P = A.bundlePlans().find((p) => !p.mentorMonths); if (U.on === false || !P) return null;
    const acc = A.account(), exams = [...new Set(acc.items.slice().sort((a, b) => b.at - a.at).map((x) => (A.findCourse(x.cid) || {}).exam).filter(Boolean))];
    for (const exam of exams) {
      const W = A.upsellFor(exam); if (!W) continue;
      const Q = A.bundleQuote(P, exam), path = Q.path, own = (id) => acc.items.some((x) => x.cid === id && x.left > 0);
      const top = Math.max(-1, ...path.map((id, i) => (own(id) ? i : -1))), c = A.findCourse(path.slice(top + 1).find((id) => !own(id)) || path.find((id) => !own(id)));
      const names = Q.from.map((x) => x.short).join(', '), tb = A.planName(P, exam);
      const fill = (t) => String(t || '').replace(/\{khoa\}/g, names).replace(/\{tronbo\}/g, tb).replace(/\{n\}/g, path.length).replace(/\{thang\}/g, P.months).replace(/\{gia\}/g, A.money(Q.price)).replace(/\{kythi\}/g, exam).replace(/\{pct\}/g, '');
      return { exam, c, plan: A.planFor(P, exam), quote: Q, end: W.end, off: W.off, name: tb, label: fill(U.label), text: fill(Q.early && U.textEarly ? U.textEarly : U.text), btn: fill(U.btn) || 'Nâng lên Trọn bộ' };
    }
    return null;
  };

  /* Đồng hồ đếm ngược ưu đãi: phần tử [data-upcd="<mốc ms>"] tự chạy từng giây; hết giờ thì vẽ lại trang (thẻ ưu đãi ẩn đi) */
  A.upCountdown = (end, cls) => { if (!end) return ''; const t = A.upLeft(end); return `<span class="up-cd${cls ? ' ' + cls : ''}" role="timer" aria-label="Ưu đãi còn ${t}">${icon.clock(14)}<span>Còn</span><b data-upcd="${end}">${t}</b></span>`; };
  A.upLeft = (end) => { const s = Math.max(0, Math.floor((end - Date.now()) / 1000)), d = Math.floor(s / 86400), p = (n) => String(n).padStart(2, '0'), hms = `${p(Math.floor(s % 86400 / 3600))}:${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; return d ? `${d} ngày ${hms}` : hms; };
  if (!window.ITTS_ADMIN) setInterval(() => { const L = document.querySelectorAll('[data-upcd]'); let gone = false; L.forEach((el) => { const e = +el.dataset.upcd; el.textContent = A.upLeft(e); if (e <= Date.now()) gone = true; }); if (gone && A.rerenderView) A.rerenderView(); }, 1000);

  /* Khóa đang mở dần (22/12/2026, TOEIC): thời hạn tính từ ngày khóa mở đủ bài, không trừ thời gian chờ. Kỳ thi áp dụng: A.RULES.termOpenEx (tên kỳ thi, cách nhau dấu phẩy);
     ngày mở đủ bài của từng khóa: COURSES[].openDate (năm-tháng-ngày, trống = chưa mở đủ). Trọn bộ tính từ ngày khóa cuối cùng của lộ trình mở đủ. Mua sau ngày đó thì tính từ ngày mua.
     Trả { start, wait, known }: wait = chưa bắt đầu tính, known = đã có ngày mở */
  A.termByOpen = (exam) => !!(A.selling && A.selling()) && String(A.rule('termOpenEx') || '').split(',').map((x) => x.trim().toUpperCase()).includes(String(exam || '').toUpperCase());
  A.termInfo = (cid, bundle, at, ids) => { /* ids: các khóa của Trọn bộ đã mua; bỏ trống (chưa mua) thì lấy lộ trình đang bán */
    const c = A.findCourse(cid), ex = bundle || (c && c.exam), now = +d0(Date.now());
    if (!ex || !A.termByOpen(ex)) return { start: +at, wait: false };
    const D = (bundle ? ids || A.pathOf(bundle) : [cid]).map((id) => { const s = String((A.findCourse(id) || {}).openDate || '').trim(); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? +d0(s + 'T00:00:00') : 0; });
    if (!D.length || D.some((x) => !x)) return { start: now, wait: true, known: false };
    const start = Math.max(+at, ...D); return { start, wait: start > now, known: true };
  };
  /* Câu "học tới ngày nào" trước khi mua (Tư vấn lộ trình, Học phí, trang chọn lộ trình): kỳ thi đang mở bài dần thì nói số tháng và lúc bắt đầu tính, đúng như trang thanh toán và biên nhận; còn lại dùng câu có ngày d */
  A.endLine = (exam, m, d) => { const T = A.UI_TEXT || {}, w = A.termByOpen(exam) ? A.termInfo(A.pathOf(exam)[0], exam, Date.now()) : null; if (!w || !w.wait) return d; return String(w.known ? T.endOpen || 'Học {thang} tháng, tính từ {ngay} khi các chặng {kythi} mở đủ bài.' : T.endWait || 'Học đủ {thang} tháng, chỉ bắt đầu tính khi các chặng {kythi} mở đủ bài.').replace('{thang}', m).replace('{kythi}', exam).replace('{ngay}', A.fmtDate(w.start)); };
  /* Chữ hạn dùng: đang chờ mở bài thì nói rõ, còn lại là ngày hết hạn */
  A.endTx = (x) => { const T = A.UI_TEXT || {}; return !x.wait ? A.fmtDate(x.end) : x.known ? String(T.termFrom || 'tính từ {ngay}').replace('{ngay}', A.fmtDate(x.start)) : T.termWait || 'bắt đầu tính khi khóa mở đủ bài'; };
  A.leftTx = (x) => String((A.UI_TEXT || {}).termFull || 'Có {n} ngày').replace('{n}', x.left);
  A.termNote = (exam) => { const T = A.UI_TEXT || {}; return A.termByOpen(exam) ? T.termNoteOpen || 'thời hạn tính từ ngày khóa mở đủ bài' : T.termNote || 'thời hạn tính từ ngày mua'; };
  /* Mỗi khóa có hạn riêng, tính từ ngày mua (6 hoặc 12 tháng), gia hạn theo từng khóa.
     Module dùng được khi còn ít nhất 1 khóa còn hạn. Dữ liệu mẫu: B1 sắp hết hạn, B2 còn dài. */
  const CID = { 'Khóa VSTEP B1': 'vstep-b1', 'Khóa VSTEP B2': 'vstep-b2' };
  A.account = () => {
    const st = store.get();
    /* Tài khoản mẫu (2 khóa đã mua) chỉ tạo khi bật "Tài khoản mẫu" trong admin › Cài đặt › Quy tắc học. Tắt thì gỡ 2 khóa mẫu, giữ khóa học viên tự mua */
    const demo = A.rule('demoAccount') !== false;
    if (!st.account || !st.account.v2) {
      st.account = { v2: 1, v3: 1, items: [] }; /* khóa mẫu thêm ngay dưới theo A.demoOwn */
      store.save();
    }
    if (!st.account.v3) { st.account.v3 = 1; st.account.items.forEach((x, i) => { if (i < 2 && /^Khóa VSTEP B[12]$/.test(x.name) && !x.ext) x.demo = 1; }); store.save(); }
    /* Khóa của tài khoản mẫu theo kỳ thi đang sở hữu (A.demoOwn, auth.js; anh 23/12/2026): tài khoản demo tự chọn trong popup / Hồ sơ, admin đủ mọi kỳ thi (RULES.demoAll).
       VSTEP giữ 2 khóa mẫu B1 (sắp hết hạn), B2 (còn dài) = demo: 1; mỗi chặng khác của lộ trình = demo: 2, mua cách đây vài tuần. Kỳ thi không sở hữu hoặc admin đang tắt thì gỡ */
    const own = demo && A.demoOwn ? A.demoOwn() : [], all = A.rule('demoAll') !== false, exOf = (x) => (A.findCourse(x.cid || CID[x.name]) || {}).exam;
    const has = (id) => st.account.items.some((x) => x.cid === id || CID[x.name] === id);
    let ch = 0;
    const drop = st.account.items.filter((x) => x.demo && !own.includes(exOf(x)));
    if (drop.length) { st.account.items = st.account.items.filter((x) => !drop.includes(x)); ch = 1; }
    if (own.includes('VSTEP')) { const now1 = d0(Date.now()); [['vstep-b1', 157], ['vstep-b2', 40]].forEach(([id, n], i) => { if (has(id)) return; st.account.items.splice(i, 0, { name: 'Khóa VSTEP ' + (i ? 'B2' : 'B1'), cid: id, kind: 'Khóa học', at: +now1 - n * DAY, months: 6, price: 490000, demo: 1 }); ch = 1; }); }
    if (all || A.auth.who === 'demo') { const now0 = d0(Date.now()); let k = 0; own.forEach((ex) => (A.PATHS[ex] || []).forEach((id) => { const c = A.findCourse(id); k++; if (!c || has(id)) return; ch = 1;
      st.account.items.push({ name: 'Khóa ' + (c.title || id), cid: id, kind: 'Khóa học', at: +now0 - (18 + (k % 5) * 6) * DAY, months: 6, price: 0, demo: 2 }); })); }
    /* Mỗi kỳ thi của tài khoản mẫu là một lộ trình, một hạn chung như người mua thật; không bày 12 thẻ mỗi thẻ một hạn (vòng chấm 6). Tắt demoAll thì trả hai khóa mẫu đầu về như cũ (x.b0) */
    if (all) { const now1 = d0(Date.now()); let ch = 0; Object.keys(A.PATHS || {}).forEach((ex, i) => { const L = st.account.items.filter((x) => (x.demo === 1 || x.demo === 2) && !x.ext && (A.PATHS[ex] || []).includes(x.cid || CID[x.name])); if (L.length < 2 || L.every((x) => x.bundle)) return;
      L.forEach((x) => { if (x.demo === 1) x.b0 = [x.at, x.months]; Object.assign(x, { bundle: ex, at: +now1 - (42 - i * 9) * DAY, months: 6 }); if (!x.cid) x.cid = CID[x.name]; }); ch = 1; }); if (ch) store.save(); }
    else if (st.account.items.some((x) => x.b0)) { st.account.items.forEach((x) => { if (x.b0) { x.at = x.b0[0]; x.months = x.b0[1]; delete x.bundle; delete x.b0; } }); store.save(); }
    if (all) { /* đã thêm ở trên */ } else if (st.account.items.some((x) => x.demo === 2)) { st.account.items = st.account.items.filter((x) => x.demo !== 2); ch = 1; }
    if (ch) store.save();
    if (!demo && st.account.items.some((x) => x.demo)) { st.account.items = st.account.items.filter((x) => !x.demo); store.save(); }
    const now = d0(Date.now());
    const see = (x) => {
      const mo = x.months + (x.ext || 0), TI = mo ? A.termInfo(x.cid || CID[x.name], x.bundle, x.at, x.bundle && st.account.items.filter((i) => i.bundle === x.bundle).map((i) => i.cid)) : { start: x.at, wait: false }, end = new Date(+(A.moAdd || addM)(TI.start, mo) + (+x.extD || 0) * DAY), left = mo || +x.extD > 0 ? leftOf(end, TI.wait ? TI.start : now) : 0 /* 0 tháng: suất đã thu hồi */, total = Math.round((end - TI.start) / DAY);
      return Object.assign({}, x, { start: TI.start, wait: TI.wait, known: TI.known, cid: x.cid || CID[x.name], short: ((c) => c && A.stageRange(c) ? A.courseName(c) : x.name.replace(/^Khóa /, ''))(A.findCourse(x.cid || CID[x.name])), end, left, total, pct: Math.round(left / Math.max(total, 1) * 100) });
    };
    const an = (x) => A.examOff(((A.COURSES || []).find((c) => c && c.id === (x.cid || CID[x.name])) || {}).exam), items = st.account.items.filter((x) => !an(x)) /* kỳ thi đang ẩn: không hiện, dữ liệu giữ nguyên */.sort((a, b) => a.at - b.at).map(see);
    /* Gói chung: ai có gói của một kỳ thi trong nhóm thì có mọi chặng của cả nhóm, một hạn (lấy hạn dài nhất). Tài khoản mua một kỳ thi từ trước cũng vậy. Phần thêm chỉ tính lúc đọc, không ghi vào dữ liệu,
       nên thu hồi suất tài trợ hay đổi GOAL.mPacks thì tự đúng theo. Chặng mua lẻ ngày trước chưa có gói thì giữ nguyên, mua gói tháng là mở hết */
    [...new Set(items.filter((x) => x.bundle).map((x) => A.packKey(x.bundle)))].forEach((K) => { const EX = A.packOf(K); if (EX.length < 2) return;
      const best = items.filter((x) => x.bundle && EX.includes(x.bundle)).sort((a, b) => b.left - a.left || b.end - a.end)[0]; if (!best) return; const T = { at: best.at, months: best.months, ext: best.ext || 0, extD: best.extD || 0 }, S = (st.profile || {}).starts || {};
      EX.forEach((ex) => { const F = A.findCourse(S[ex]), P = A.pathOf(ex), ids = P.concat((A.COURSES || []).filter((c) => c && c.altOf && P.includes(c.altOf) && (c === F || (A.curReady(c) && A.courseHasLessons(c) && !(A.curClass && A.curClass(c))))).map((c) => c.id)); /* mọi tốc độ tự học trên app của chặng (24/12/2026: đổi tốc độ qua lại, bài đã học vẫn mở được); lớp có giáo viên học phí riêng nên không kèm */
        ids.forEach((cid) => { const i = items.findIndex((x) => x.cid === cid), it = items[i]; if (it && (it.left > best.left || (it.bundle && it.left === best.left))) return;
          const c = A.findCourse(cid), v = see(Object.assign({}, it || { name: 'Khóa ' + A.courseName(c), cid, kind: 'Khóa học', price: 0, paid: 0, own: 0, demo: best.demo }, T, { bundle: ex })); if (it) items[i] = v; else items.push(v); }); }); });
    const active = items.filter((x) => x.left > 0), last = items.reduce((m, x) => (!m || x.end > m.end ? x : m), null);
    /* end / left: ngày khóa còn hạn lâu nhất, cũng là hạn dùng module */
    return { items, active, end: last ? last.end : now, endWait: !!(last && last.wait), left: last ? last.left : 0, soon: items.filter((x) => !x.wait && x.left > 0 && x.left <= 30), expired: items.filter((x) => x.left <= 0) };
  };
  /* Đơn vị thời hạn: mỗi khóa lẻ là một đơn vị; các khóa của một Trọn bộ (item.bundle = kỳ thi) gộp thành một đơn vị, dùng chung một thời hạn */
  A.units = () => {
    const out = [], by = {};
    A.account().items.forEach((x) => {
      if (!x.bundle) return out.push(Object.assign({}, x, { key: x.cid, title: A.stageRange && A.stageRange(A.findCourse(x.cid) || {}) ? x.short : 'Khóa ' + x.short, cids: [x.cid] }));
      const k = A.packKey(x.bundle), u = by[k]; if (u) { u.cids.push(x.cid); if (!u.exams.includes(x.bundle)) u.exams.push(x.bundle); return; }
      const nm = A.packTitle(x.bundle); by[k] = Object.assign({}, x, { key: 'b:' + k, bundle: k, exams: [x.bundle], title: nm, short: nm, cids: [x.cid] }); out.push(by[k]);
    });
    out.forEach((u) => { if (!u.bundle) u.exams = [(A.findCourse(u.cid) || {}).exam].filter(Boolean); else u.sub = u.exams.length > 1 ? A.uiTx('packSub', { goi: vaTen(u.exams) }) : u.cids.length + (A.monthsOn() ? ' chặng: ' : ' khóa: ') + u.cids.map((id) => { const c = A.findCourse(id); return c ? (c.lvlLabel ? A.courseName(c).replace(/^\S+\s/, '') : c.target) : id; }).join(', '); });
    return out;
  };

  const plusSvg = (s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const state = (left) => left <= 0 ? ['t-red', 'Đã hết hạn'] : left <= 30 ? ['t-amb', 'Sắp hết hạn'] : ['t-grn', 'Đang hoạt động'];

  /* Mentor theo ngày, tháng: A.MENTOR_UNITS (data/ban.js), A.mentorPk (ban.js). Gói lẻ khác của Mentor: đang không bán gói nào (gói chấm 10 bài 2.000.000đ bỏ ngày 29/12/2026, chấm chữa bài nay là một mục của buổi học, A.TUTOR) */
  A.MENTOR = [];
  /* Hạn dùng ngày Mentor (tháng, sửa trong admin › Khung giờ & phòng Mentor: validMonths) */
  A.mentorEnd = addM; /* hạn Mentor tính tháng lịch, như thẻ Mentor ở Hồ sơ */
  Object.defineProperty(A, 'MENTOR_VALID', { get: () => Math.max(1, +(A.MENTOR_ROOM || {}).validMonths || 6), configurable: true });
  /* Giờ Mentor nhận gọi video, viết thành câu (trợ lý bé, popup giải thích gói); đang tắt thì trống */
  A.mentorHours = () => { const R = A.MENTOR_ROOM || {}, L = (R.slots || []).filter((s) => s.on !== false).map((s) => s.from + ' đến ' + s.to), D = R.days || []; return R.on === false || !L.length ? '' : L.join(' và ') + (D.length >= 7 ? ' mỗi ngày' : ', ' + D.map((d) => (d ? 'Thứ ' + (d + 1) : 'Chủ nhật')).join(', ')); };
  /* Buổi quà tặng kèm Trọn bộ (bản cũ chưa có cờ gift: giá 0đ, tên "Buổi Mentor định hướng...") */
  A.mentorGift = (x) => !!(x && (x.gift || (!x.price && /^(Buổi|Ngày) Mentor định hướng/.test(x.name || ''))));
  A.mentor = () => {
    const st = store.get();
    /* Mentor mẫu theo cột Mua thêm của khung chọn demo (A.demoAdd, auth.js): day = 5 ngày chưa dùng, week = 1 tuần, month = 1 tháng. Tắt Tài khoản mẫu, bỏ chọn thì gỡ phần mẫu, giữ phần học viên tự mua */
    const mt = A.rule('demoAccount') !== false && A.demoAdd ? A.demoAdd().mt : [], mNgay = mt.includes('day'), mTuan = mt.includes('week'), mThang = mt.includes('month'), mHan = mTuan || mThang, gia = (id) => (A.mentorPk(id) || {}).price || 0;
    if (!st.mentor) { st.mentor = mNgay ? { buys: [{ name: 'Mentor 5 ngày', n: 5, at: +d0(Date.now() - 40 * DAY), price: gia('md:5'), demo: 1 }], used: 0 } : { buys: [], used: 0 }; store.save(); }
    (st.mentor.buys || []).forEach((x) => { if (/^Mentor \d+ buổi$/.test(x.name || '')) x.name = x.name.replace('buổi', 'ngày'); }); /* tên gói mua trước 29/12/2026 */
    if (!st.mentor.v2) { st.mentor.v2 = 1; (st.mentor.buys || []).forEach((x) => { if (x.name === 'Combo Mentor 5 buổi' && x.price === 540000 && st.mentor.usedDemo == null) { x.demo = 1; st.mentor.usedDemo = Math.min(3, st.mentor.used || 0); } }); if (st.mentor.unl && st.mentor.unl.name === 'Mentor không giới hạn 1 tháng' && st.mentor.unl.price === 500000) st.mentor.unl.demo = 1; store.save(); }
    if (mHan && !st.mentor.unl && !st.mentor.unlSeeded) { st.mentor.unl = { name: mThang && mTuan ? A.mentorGoi({ days: 7, months: 1 }) : (A.mentorPk(mThang ? 'mm:1' : 'mw:1') || {}).name || 'Mentor', at: +d0(Date.now() - (mThang ? 14 : 2) * DAY), months: mThang ? 1 : 0, days: mTuan ? 7 : 0, price: (mThang ? gia('mm:1') : 0) + (mTuan ? gia('mw:1') : 0), tuan: mThang && mTuan ? gia('mw:1') : 0, demo: 1 }; st.mentor.unlSeeded = 1; store.save(); }
    if (!mNgay && (st.mentor.buys || []).some((x) => x.demo)) { st.mentor.buys = st.mentor.buys.filter((x) => !x.demo); st.mentor.used = Math.max(0, (st.mentor.used || 0) - (st.mentor.usedDemo || 0)); st.mentor.usedDemo = 0; store.save(); }
    if (!mHan && st.mentor.unl && st.mentor.unl.demo) { st.mentor.unl = null; store.save(); }
    /* bonus: số ngày trung tâm cộng bù (ghi nhận sai sót ở admin › Điều hành buổi, src/js/mentorq.js) */
    const M = st.mentor, bonus = A.mq && A.mq.bonus ? A.mq.bonus() : 0, total = M.buys.reduce((t, x) => t + x.n, 0) + bonus, U = M.unl;
    /* Ngày Mentor dùng trong A.MENTOR_VALID tháng kể từ ngày mua (ngày quà Trọn bộ cũng vậy). Ngày đã học trừ vào lần mua cũ nhất trước,
       ngày cộng bù không hết hạn và được trừ sau cùng. gLeft: số ngày còn lại là ngày quà (chỉ dùng để gặp Zoom, không mở nhắn hỏi không giới hạn) */
    const now0 = +d0(Date.now()); let u = +M.used || 0, left = 0, gLeft = 0, expired = 0, nextExp = 0;
    M.buys.slice().sort((a, b) => a.at - b.at).forEach((x) => {
      const take = Math.min(x.n, u), rem = x.n - take, end = +addM(x.at, A.MENTOR_VALID); u -= take;
      if (end < now0) { expired += rem; return; }
      left += rem; if (A.mentorGift(x)) gLeft += rem; if (rem && (!nextExp || end < nextExp)) nextExp = end;
    });
    left += Math.max(0, bonus - u);
    /* pend: số tháng Mentor không giới hạn đã mua kèm Trọn bộ, chưa bắt đầu (học viên bấm Bắt đầu Mentor khi cần) */
    const uEnd = U ? new Date(+addM(U.at, +U.months || 0) + (+U.days || 0) * DAY) : null, uLeft = uEnd ? leftOf(uEnd, d0(Date.now())) : 0, uTotal = uEnd ? Math.round((uEnd - U.at) / DAY) : 1;
    return { buys: M.buys, used: M.used, total, bonus, left, gLeft, paidLeft: left - gLeft, expired, nextExp, unl: U, uEnd, uLeft, uPct: Math.round(uLeft / uTotal * 100), pend: +M.pend || 0 };
  };
  /* Bắt đầu Mentor đã mua kèm Trọn bộ: tính từ hôm nay (đang có Mentor còn hạn thì cộng nối tiếp) */
  A.startMentor = (quiet) => {
    const M = A.mentor(); if (!M.pend) return Promise.resolve(false);
    const end = A.fmtDate(addM(M.unl && M.uLeft > 0 ? M.uEnd : d0(Date.now()), M.pend));
    const go = () => {
      const st = store.get(), m = st.mentor, U = m.unl, on = U && A.mentor().uLeft > 0;
      if (on) U.months += m.pend; else m.unl = { name: 'Mentor ' + m.pend + ' tháng', at: +d0(Date.now()), months: m.pend, price: 0 };
      m.pend = 0; store.save(); A.toast('Đã bắt đầu Mentor, dùng đến ' + end); if (A.rerenderView) A.rerenderView(); return true;
    };
    /* quiet: học viên đã đồng ý ở hộp khác (vd. trước khi xếp hàng Zoom) thì bắt đầu luôn, không hỏi lại */
    if (quiet) return Promise.resolve(go());
    return A.dialog({ cls: 'dlg-sm', art: A.cam ? A.cam('hi', 72) : '', title: 'Bắt đầu Mentor ' + M.pend + ' tháng?', html: `<p class="muted">${M.unl && M.uLeft > 0 ? 'Gói Mentor hiện tại dùng đến ' + A.fmtDate(M.uEnd) + ', gói mới sẽ nối tiếp sau ngày đó' : 'Tính từ hôm nay'}, dùng đến <b>${end}</b>. Trong thời gian này, ngày nào bạn cũng gọi video và nhắn hỏi Mentor được.</p>`, ok: 'Bắt đầu Mentor', cancel: 'Để sau' }).then((ok) => (ok ? go() : false));
  };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-mentorstart]'); if (b) { e.preventDefault(); e.stopPropagation(); A.startMentor(); } }, true);
  /* Module quà tặng của Trọn bộ chưa chọn */
  A.giftMods = () => Math.max(0, +store.get().giftMods || 0);

  /* Bạn dùng module được trong bao lâu?, hiện ở cửa hàng và trong module */
  A.modRuleBox = () => `<div class="mod-rule border border-[#D6E8FB] bg-[#F3F8FF] rounded-14 px-3.5 py-2.5 text-[13.5px] leading-[1.5] text-left [&_ul]:mx-0 [&_ul]:mt-1 [&_ul]:mb-0 [&_ul]:pl-4.5"><b>Bạn dùng module được trong bao lâu?</b><ul><li>Bạn mua một lần, không phải mua lại.</li><li>Mở được khi bạn có <b>ít nhất 1 khóa học còn hạn</b>${A.appActive() ? A.account().endWait ? '' : ` (hiện tới <b>${A.fmtDate(A.account().end)}</b>)` : ', nên bạn mua module cùng lúc với khóa học'}.</li><li>Module tạm khóa khi mọi khóa đã hết hạn. Bạn gia hạn một khóa là dùng lại được.</li></ul></div>`;
  /* Nhắc sắp hết hạn / đã hết hạn */
  A.expiryNote = () => {
    if (A.auth && A.auth.trial) return ''; /* dùng thử: không giục gia hạn khóa của học viên mẫu */
    const a = A.account(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k]).length;
    if (!a.items.length && A.afiPickNote && A.afiPickNote()) return A.afiPickNote();
    if (!a.items.length && A.ordSaid && A.ordSaid()) return ''; /* đơn đang chờ xác nhận: đã có thẻ đơn, không nói "chưa mua" */
    if (!a.items.length && (store.get().account.items || []).length) return `<div class="exp-note"><span class="exp-ic" aria-hidden="true">${icon.book(20)}</span><p>${UT('expAn', '')}</p></div>`; /* chỉ có khóa của kỳ thi đang ẩn: đừng nói chưa mua */
    if (!a.items.length) return `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.book(20)}</span><p>${UT('expNone', 'Bạn chưa mua khóa nào.')}</p><a class="btn btn-sm b-r" href="${A.url.goal ? A.url.goal(A.startExam()) : '#/khoa-hoc'}">${UT('heroPickBtn', 'Chọn lộ trình')}</a></div>`;
    if (!a.active.length) return `<div class="exp-note bad"><span class="exp-ic" aria-hidden="true">${icon.lock(20)}</span><p>Tất cả khóa học của bạn đã hết hạn.${mods ? ' Các module đã mua đang tạm khóa. Bạn gia hạn một khóa bất kỳ là dùng lại được, không cần mua lại module.' : ''}</p><button class="btn btn-sm b-r" data-renew="${a.items[a.items.length - 1].cid}">Gia hạn</button></div>`;
    return A.units().filter((u) => !u.wait && u.left > 0 && u.left <= 14).map((c) => `<div class="exp-note warn"><span class="exp-ic" aria-hidden="true">${icon.clock(20)}</span><p><b>${esc(c.short)}</b>: thời hạn học còn <b>${c.left} ngày</b> (hết hạn ${A.fmtDate(c.end)}). ${mods && !a.active.some((x) => !c.cids.includes(x.cid)) ? ' Đây là khóa cuối cùng còn hạn, nên khi khóa hết hạn thì module cũng tạm khóa.' : ''}</p><button class="btn btn-sm b-r" data-renew="${c.cid}">Gia hạn</button></div>`).join('');
  };
  /* Nút Hỏi Mentor trên ô Mentor đã bỏ (22/12/2026, người duyệt): Trang chủ có dòng Mentor (pages.js A.homeMentor) báo đang trực hay giờ mở lại */
  /* Từng loại thời hạn: App · Mentor theo tuần, tháng · Mentor theo ngày · Module */
  const UT = (k, d) => esc(String(A.uiRaw(k) || d));
  const limits = () => {
    const a = A.account(), M = A.mentor(), mods = Object.keys(store.get().modules || {}).filter((k) => store.get().modules[k] && A.MODULES[k]);
    return [
      ...A.units().map((c) => ({ cids: c.cids, d: c.wait ? 1e5 : c.left, ic: icon.book(20), name: c.title, val: c.wait ? A.leftTx(c) : c.left > 0 ? 'Còn ' + c.left + ' ngày' : 'Đã hết hạn', sub: (c.bundle && c.exams.length < 2 ? c.cids.length + ' chặng · ' : '') + (c.wait ? 'Hạn ' + A.endTx(c) : (c.left > 0 ? A.uiTx('ownTerm') + ' ' : 'Hết hạn từ ') + A.fmtDate(c.end)), pct: c.pct, tab: 'app', warn: !c.wait && c.left <= 30, act: !c.wait && c.left <= 0 && A.hien('muaThem') ? `<button class="btn btn-sm b-o lim-act mt-2 self-start" data-renew="${c.cid}">Gia hạn</button>` : '' /* gói này hết nhưng còn gói khác: gia hạn ngay tại ô */ })),
      M.unl ? { ic: icon.chat(20), kind: 'mtu', name: A.mentorGoi(M.unl), val: M.uLeft > 0 ? 'Còn ' + M.uLeft + ' ngày' : 'Đã hết hạn', sub: (M.uLeft > 0 ? 'Dùng đến ' : 'Hết hạn từ ') + A.fmtDate(M.uEnd) + (M.pend ? ' · còn ' + M.pend + ' tháng chưa dùng' : ''), pct: M.uPct, tab: 'mentor', warn: M.uLeft <= 7 && !M.pend, act: M.pend ? `<button class="btn btn-sm b-r lim-act mt-2 self-start" data-mentorstart>Bắt đầu Mentor</button>` : '' }
        : M.pend ? { ic: icon.chat(20), name: A.mentorGoi({ months: M.pend }), val: M.pend + ' tháng · chưa bắt đầu', sub: 'Bạn bấm khi muốn bắt đầu học với Mentor', act: `<button class="btn btn-sm b-r lim-act mt-2 self-start" data-mentorstart>Bắt đầu Mentor</button>`, tab: 'mentor' } : null,
      /* Chưa từng mua ngày Mentor: ghi Chưa mua, chữ nhạt như ô Module (audit 17/12: trước hiện "Còn 0 ngày · 0/0" màu cam); đang có Mentor theo tuần, tháng thì ẩn ô này */
      !M.total && !M.left ? ((M.unl && M.uLeft > 0) || M.pend ? null : { ic: icon.mentor(20), kind: 'mtb', name: UT('limMtName', 'Mentor theo ngày'), val: UT('limMtNone', 'Chưa mua'), sub: UT('limMtNoneSub', 'Gọi video với Mentor, mua theo ngày'), tab: 'mentor', muted: true }) :
      { ic: icon.mentor(20), kind: 'mtb', name: UT('limMtName', 'Mentor theo ngày'), val: 'Còn ' + M.left + ' ngày', sub: UT('limMtUsed', 'Đã dùng {n}/{tong} ngày').replace('{n}', M.used).replace('{tong}', M.total) + (M.bonus ? ' · có ' + M.bonus + ' ngày cộng bù' : '') + (M.unl && M.uLeft > 0 && M.left ? ' · đang để dành' : '') + (M.left && M.nextExp ? ' · dùng trước ' + A.fmtDate(M.nextExp) : '') + (M.expired ? ' · ' + M.expired + ' ngày đã quá hạn' : ''), pct: Math.round(M.left / Math.max(M.total, 1) * 100), tab: 'mentor', warn: M.left <= 1 && !(M.unl && M.uLeft > 0) },
      { ic: icon.grid(20), name: 'Module', val: mods.length ? 'Đã sở hữu ' + mods.length : A.giftMods() ? 'Có ' + A.giftMods() + ' module quà tặng' : 'Chưa mua', sub: A.giftMods() ? 'Chọn module bạn thích, giá 0đ' : mods.length ? (a.left > 0 ? 'Dùng được khi có 1 khóa còn hạn' : a.items.length ? 'Tạm khóa · gia hạn 1 khóa để mở' : UT('limModNo', 'Dùng được khi có 1 khóa còn hạn')) : 'Dùng thử miễn phí vài bài', tab: 'module', muted: !mods.length && !A.giftMods(), warn: mods.length && a.left <= 0, act: A.giftMods() && a.left > 0 ? `<button class="btn btn-sm b-r lim-act mt-2 self-start" data-shop="module">Chọn module</button>` : '' }
    ].filter(Boolean);
  };
  A.hasAccount = () => !!(A.account().items.length || A.mentor().total || A.mentor().unl || A.mentor().pend || Object.values(store.get().modules || {}).some(Boolean));
  const limitRow = (x) => `<div class="lim${x.warn ? ' warn' : ''}${x.muted ? ' mute' : ''}"><span class="lim-ic" aria-hidden="true">${x.ic}</span><div class="lim-tx"><small>${x.name}</small><b>${x.val}</b><span>${x.sub}</span>${x.pct != null ? `<i class="lim-bar block h-1.5 rounded-full bg-line overflow-hidden mt-1.5 [&_i]:block [&_i]:h-full [&_i]:rounded-full [&_i]:bg-grn"><i style="width:${x.pct}%"></i></i>` : ''}${x.act || ''}</div></div>`;

  /* Ô gói Mentor (theo tuần, tháng: còn bao nhiêu ngày, dùng đến ngày nào; theo ngày: còn mấy ngày) cho đầu trang Hỏi Mentor: cùng kiểu ô thời hạn ở Hồ sơ, bỏ nút Hỏi Mentor vì đang ở đúng trang */
  A.mentorLimits = () => {
    const L = limits().filter((x) => x.tab === 'mentor').map((x) => Object.assign({}, x, { act: /data-mentorstart/.test(x.act || '') ? x.act : '' }));
    /* Dải chip gọn: "Theo tháng · còn 17 ngày, đến 09/01", "Theo ngày · còn 2/5 ngày"; chi tiết (hạn, ngày cộng bù) nằm ở chú thích khi trỏ chuột */
    const M = A.mentor(), val = (x) => (x.kind === 'mtb' ? (M.total ? 'còn ' + M.left + '/' + M.total + ' ngày' : 'chưa có ngày nào') : String(x.val).replace(/^(Còn|Đã)/, (c) => c.toLowerCase()) + (x.kind === 'mtu' && M.uLeft > 0 ? ', đến ' + A.fmtDate(M.uEnd).slice(0, 5) : ''));
    return `<div class="flex flex-wrap gap-1.5">${L.map((x) => `<span class="mq-chip${x.warn ? ' warn' : ''}" title="${String(x.sub).replace(/"/g, '&quot;')}"><b>${x.name.replace(/^Mentor /, '').replace(/^k/, 'K').replace(/^t/, 'T')}</b> · ${val(x)}${x.act || ''}</span>`).join('')}</div>`;
  };
  /* Lưới ô thời hạn: số cột theo số ô và bề ngang khung (5 ô: 5 cột khi rộng, 3 + 2 khi vừa) để không còn một ô nằm lẻ ở hàng cuối */
  /* Trang chủ chỉ hiện gói của chặng đang học, gói sắp hết hạn và gói Mentor; đủ mọi gói ở Hồ sơ */
  const het = (x) => (x.tab === 'app' && x.d <= 0 ? 1 : 0);
  const homeL = (all) => { const my = A.myCourse(), g = A.goiCua(my), k = g ? g.cid : my; return all.filter((x) => x.tab !== 'app' || x.warn || (x.cids || []).includes(k)).sort((a, b) => (het(a) - het(b)) || (b.warn ? 1 : 0) - (a.warn ? 1 : 0)).slice(0, 4); };
  const limsGrid = (own, H) => { const L = H || limits().filter((x) => !x.muted).sort((a, b) => (het(a) - het(b)) || (a.d == null ? 1e6 : a.d) - (b.d == null ? 1e6 : b.d)) /* gói nào hết hạn trước đứng trước, gói đã hết hạn đứng sau cùng */, /* chỉ hiện thứ đang có, không bày ô "Chưa mua" */ n = L.length, w = n <= 5 ? n : n % 4 === 0 || n % 4 === 3 ? 4 : 3, m = n <= 3 ? n : n === 4 ? 2 : n <= 6 ? 3 : 4; return !n ? '' : `<div class="[container-type:inline-size]"><div class="lims" style="--cols:${w};--cols-m:${m}">${L.map(limitRow).join('')}</div></div>`; };
  /* Thẻ trên Trang chủ */
  /* Trang chủ. Chưa mua gì thì không có thời hạn nào để xem, nút "Mua thêm" mở ra hộp trống: chỉ giữ dòng mời kèm nút Chọn lộ trình */
  A.accountCard = () => { if (!A.hasAccount()) return A.expiryNote(); const own = A.account().items.length > 0, all = own ? limits().filter((x) => !x.muted) : null, H = all && homeL(all); return `<section class="card pad acc-card flex flex-col items-stretch gap-3"><div class="row acc-top items-center"><h2 style="font-size:18px">${UT('accT', 'Tài khoản của bạn')}</h2>${A.hien('muaThem') ? `<button class="btn btn-sm b-o" data-renew>${plusSvg(16)} ${UT('limBuy', 'Mua thêm')}</button>` : ''}</div>
      ${limsGrid(own, H)}${H && all.length > H.length ? `<a class="b-link self-start text-14" href="#/ho-so">${UT('accAll', 'Xem tất cả gói đã mua')}</a>` : ''}</section>`; };

  /* Hồ sơ: cùng các ô thời hạn + danh sách đã sở hữu, mua ở một nút duy nhất */
  A.accountTable = () => {
    if (!A.hasAccount() && !A.expiryNote()) return ''; /* chưa mua gì, đơn đang chờ: thẻ đơn phía trên đã nói */
    const a = A.account(), M = A.mentor(), mods = store.get().modules || {};
    const own = A.units().map((x) => [x.title, 'Mua ' + A.fmtDate(x.at) + ' · ' + x.months + (x.ext ? '+' + x.ext : '') + ' tháng' + (x.bundle ? ' · ' + x.sub : ''), x.wait ? 'Hạn ' + A.endTx(x) : (x.left > 0 ? A.uiTx('ownTerm') + ' ' : 'Đã hết hạn ') + A.fmtDate(x.end), icon.book(20), x.cid])
      .concat(M.unl ? [[A.mentorGoi(M.unl), 'Bắt đầu ' + A.fmtDate(M.unl.at), 'Dùng đến ' + A.fmtDate(M.uEnd), icon.chat(20)]] : [])
      .concat(M.pend ? [['Mentor ' + M.pend + ' tháng', 'Chưa bắt đầu', 'Bạn bấm Bắt đầu Mentor khi cần', icon.chat(20)]] : [])
      .concat(M.buys.map((x) => [x.name, 'Mua ' + A.fmtDate(x.at), 'Còn ' + M.left + '/' + M.total + ' ngày', icon.mentor(20)]))
      .concat(Object.keys(mods).filter((k) => mods[k] && A.MODULES[k]).map((k) => ['Module ' + A.MODULES[k].name, 'Mua ' + A.fmtDate(mods[k]), a.left > 0 ? 'Đã sở hữu · dùng được khi có 1 khóa còn hạn' : a.items.length ? 'Tạm khóa · gia hạn 1 khóa để mở' : UT('limModNo', 'Dùng được khi có 1 khóa còn hạn'), icon.grid(20)]));
    return `<section class="card pad stack" id="account"><div class="row"><h2 style="font-size:18px">${UT('accT', 'Tài khoản của bạn')}</h2>${a.active.length ? `<button class="btn btn-sm b-r" data-renew>${plusSvg(16)} ${UT('limBuy', 'Mua thêm')}</button>` : ''}</div>
      ${A.expiryNote()}${limsGrid(own.length > 0)}${own.length ? `<details class="pf-sec [&>summary]:[list-style:none]"><summary class="hb-row"><span class="hb-tx"><b>${UT('accMore', 'Chi tiết từng gói đã mua')}</b></span>${icon.next(16)}</summary><div class="stack px-1 pt-3.5 pb-2.5">` : ''}${Object.keys(mods).length ? `<p class="m-0 text-[13.5px] text-ink2 bg-soft rounded-10 px-3 py-2 leading-[1.5]">${A.monthsOn() ? `Mỗi gói có thời hạn riêng, tính từ ngày mua${UT('termRuleOpen', ' (khóa đang mở dần thì tính từ ngày mở đủ bài)')}. Khi bạn mua thêm, số tháng mới được cộng tiếp vào thời hạn đang có.` : `Mỗi khóa lẻ có thời hạn riêng, tính từ ngày mua khóa đó${UT('termRuleOpen', ' (khóa đang mở dần thì tính từ ngày mở đủ bài)')}. Các khóa trong Trọn bộ dùng chung một thời hạn.`} Module đã mua là của bạn vĩnh viễn và dùng được khi bạn còn ít nhất 1 khóa còn hạn.</p>` : ''}
      <div class="flex flex-col gap-2">${own.map((x) => `<div class="acc-item flex items-center gap-3 px-3 py-2.5 rounded-12 border border-line max-520:flex-wrap"><span class="acc-ic" aria-hidden="true">${x[3]}</span><div><b>${esc(x[0])}</b><small>${x[1]}</small></div><span class="text-13 font-semibold text-ink2 whitespace-nowrap max-520:w-full max-520:pl-12.5 flex items-center gap-2 flex-wrap justify-end">${x[2]}${x[4] ? `<button class="btn btn-sm b-o acc-renew" data-renew="${x[4]}">Gia hạn</button>` : ''}</span></div>`).join('')}</div>${own.length ? '</div></details>' : ''}</section>`;
  };

  /* Yêu cầu tư vấn (lựa chọn "Hỏi tư vấn trước" trong hộp Mua thêm). Bản demo lưu trên trình duyệt (localStorage 'itts-consults'),
     trang quản trị đọc ở mục Yêu cầu tư vấn. Khi có máy chủ: gửi lên API thay cho localStorage. */
  const CK = 'itts-consults';
  A.consults = () => A.userBag.all(CK); /* admin: gộp mọi tài khoản (auth.js) */
  A.saveConsults = (L) => { try { A.userBag.save(CK, L, 300); } catch (e) { /* bộ nhớ đầy */ } };
  A.consultCfg = () => Object.assign({}, A.CONSULT || {});
  A.consultOn = () => A.consultCfg().on !== false;
  /* Tư vấn qua Zalo: mở Zalo trung tâm + chép sẵn bản tóm tắt (Zalo không cho điền sẵn tin nhắn qua đường dẫn, nên chép vào bộ nhớ tạm).
     Gọi ngay trong lúc bấm (không sau await) để trình duyệt cho mở thẻ mới. Vẫn ghi vào Yêu cầu tư vấn của admin (via: 'zalo') */
  A.zaloNum = () => { const C = A.contact ? A.contact() : A.CONTACT || {}; return String(A.consultCfg().zalo || C.zalo || '').replace(/\D/g, ''); };
  A.consultZalo = () => A.consultCfg().mode !== 'form' && !!A.zaloNum();
  /* Tin viết như người thật nhắn (anh 23/12/2026: "không ai nhắn vậy cho tư vấn viên đâu"): lời chào + câu hỏi chính, các câu sau thành một đoạn, câu nhờ ở cuối. Không nhãn, không gạch đầu dòng.
     lines: mỗi phần tử một mệnh đề; bắt đầu bằng "+" là vế nối vào câu trước (thành câu riêng thì tự thêm "mình"). o.ask: câu hỏi chính thay cho "mình muốn hỏi về {chude}"; o.quote: lời học viên tự gõ, để nguyên, mỗi câu một dòng; o.end: câu nhờ */
  A.lowF = (x) => String(x || '').trim().replace(/^(?!Mentor)\p{Lu}(?=\p{Ll})/u, (c) => c.toLowerCase());
  A.zmNow = (t) => A.uiTx('zsNow', { v: A.lowF(t).replace(/(\d{3})$/, '$1 ' + A.uiTx('zmToeic')) }); /* trình độ hiện tại; mức điểm TOEIC thêm đơn vị */
  A.zaloMsg = (topic, lines, o = {}) => {
    const CS = A.consultCfg(), S = [o.ask || String(CS.zaloAsk || 'mình muốn hỏi về {chude}').replace(/\{chude\}/g, () => A.lowF(topic))], dot = (x) => (/[.?!…:]$/.test(x) ? x : x + '.'), up = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    (lines || []).filter(Boolean).forEach((x) => { if (x[0] === '+') S[S.length - 1] += ', ' + x.slice(1); else S.push(x); });
    const T = S.map((x) => dot(x.trim().replace(/\s*→\s*/g, ' lên ')));
    return [(CS.zaloHi || 'Chào trung tâm,') + ' ' + T[0], ...(o.quote || []).filter(Boolean).map(up), T.slice(1).map(up).join(' '), o.end || CS.zaloEnd || 'Trung tâm tư vấn giúp mình nhé.'].filter(Boolean).join('\n');
  };
  A.copyText = (t) => { const old = () => { try { const x = document.createElement('textarea'); x.value = t; x.setAttribute('readonly', ''); x.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(x); x.select(); document.execCommand('copy'); x.remove(); } catch (e) { /* bỏ qua */ } };
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(old); else old(); } catch (e) { old(); } };
  /* Tư vấn qua Zalo (anh 22/12/2026: "chưa hiện form mà bấm đã nhảy qua Zalo"): hiện khung tóm tắt trước, chỉ mở Zalo khi học viên bấm "Mở Zalo".
     Link thật (a target=_blank) để trình duyệt không chặn; bấm thì chép lại tóm tắt, ghi vào Yêu cầu tư vấn rồi đóng khung. Hướng dẫn dán theo máy (chạm hay chuột). */
  let zaloCur = null;
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('[data-zopen],[data-zcopy]'); if (!t || !zaloCur) return;
    const Z = zaloCur, CS = A.consultCfg();
    A.copyText(Z.msg);
    if (t.hasAttribute('data-zcopy')) { e.preventDefault(); A.toast(CS.zaloToast || 'Đã chép tin nhắn cho bạn.'); return; }
    if (!Z.saved) { Z.saved = true; const pf = (A.store.get().profile || {}), L = A.consults(); L.push({ id: 'tv' + Date.now().toString(36), at: Date.now(), name: pf.fullName || pf.name || '', phone: pf.phone || '', note: Z.msg, topic: Z.topic || '', tab: Z.tab || '', via: 'zalo', status: 'new' }); A.saveConsults(L); if (Z.opened) Z.opened(); }
    setTimeout(() => { const x = document.querySelector('.dlg-zalo [data-dlg="0"]'); if (x) x.click(); }, 0);
  }, true);
  /* o: { title, ask, quote, end (xem A.zaloMsg), opened: gọi khi bấm Mở Zalo, closed: đóng mà chưa mở } */
  A.zaloGo = (topic, lines, tab, o = {}) => {
    const CS = A.consultCfg(), msg = A.zaloMsg(topic, lines, o), num = A.zaloNum(), esc = A.esc;
    const touch = window.matchMedia && matchMedia('(pointer: coarse)').matches, mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
    const how = touch ? (CS.zaloHowMb || 'Bạn bấm "Mở Zalo". Trong khung chat, bạn nhấn giữ ô nhập tin, chọn Dán rồi gửi.') : String(CS.zaloHowPc || 'Bạn bấm "Mở Zalo". Trong khung chat, bạn bấm vào ô nhập tin, nhấn {phim} để dán rồi gửi.').replace(/\{phim\}/g, mac ? '⌘ + V' : 'Ctrl + V');
    const Z0 = zaloCur = { msg, topic, tab, saved: false, opened: o.opened };
    A.copyText(msg); /* chép sẵn nếu trình duyệt cho; bấm Mở Zalo sẽ chép lại */
    A.dialog({ cls: 'dlg-sm dlg-zalo', title: esc(o.title || CS.zaloTitle || 'Nhắn tư vấn viên qua Zalo'),
      html: `<p class="muted">${esc(how)}</p><pre class="z-sum">${esc(msg)}</pre><div class="dlg-acts z-acts"><button type="button" class="btn b-o" data-zcopy>${esc(CS.zaloCopy || 'Chép lại')}</button><a class="btn b-r" href="https://zalo.me/${esc(num)}" target="_blank" rel="noopener" data-zopen>${A.icon.zalo ? A.icon.zalo(18) + ' ' : ''}${esc(CS.zaloOpen || 'Mở Zalo')}</a></div>` }).then(() => { if (!Z0.saved && o.closed) o.closed(); });
    return msg;
  };

  /* Bán theo tháng: Mua thêm gom các khóa đang có theo gói (A.packKey: VSTEP và APTIS chung một gói), lấy hạn xa nhất */
  const examUnits = () => { const by = {}, out = [];
    A.units().forEach((u) => { const ex = (A.findCourse(u.cid) || {}).exam || u.short, k = A.packKey(ex);
      const g = by[k] || (by[k] = out[out.push({ key: 'ex:' + k, cid: u.cid, cids: [], short: A.packName(ex), title: A.packTitle(ex).replace(/^Gói/, 'gói'), bundle: k, left: -1e9, wait: true }) - 1]);
      g.cids.push(...u.cids); { const f = g.cids.find((c) => (A.findCourse(c) || {}).exam === A.focusExam()); if (f) g.cid = f; } /* số tháng gợi ý theo kỳ thi đang học */ g.left = Math.max(g.left, u.left); g.wait = g.wait && !!u.wait; });
    return out; };
  /* Bảng mua: ba nhóm App, Mentor (ngày, tháng, buổi), Giáo viên (buổi) và Module, mỗi nhóm một tab, gói khuyên dùng chọn sẵn, tổng tiền và 1 nút xác nhận */
  const TABS = [['app', 'Gói app'], ['mentor', 'Mentor'], ['gv', 'Giáo viên'], ['module', 'Module']];
  const k1Ex = () => A.myExams(A.examList()).filter((e) => A.k1On(A.TUTOR, e));
  A.showShop = (tab, sel) => {
    const a = A.account();
    /* Phần theo buổi (A.TUTOR): kỳ thi đang học trước; người học nhiều kỳ thi thì đổi được. sel = 'buoi:mã mục' thì mở sẵn mục đó, ở người dạy nhận mục đó */
    const kT = A.TUTOR || {}, kEx = k1Ex(), kF = A.targetField(), k0 = kEx.includes(kF.exam) ? kF.exam : kEx[0], kO = A.k1O({ exs: kEx, nut: '', gon: 1, cach: ['buoi'] }); let k1S = k0 ? A.k1Coi(k0) : null;
    const coDay = (ai, goi) => !!k1S && A.k1Goi(kT, k1S.ex, ai).some((g) => !goi || g.id === goi), mB = String(sel || '').match(/^buoi(?::(.+))?$/); if (mB) { if (mB[1] && k1S) k1S.goi = mB[1]; tab = coDay('mentor', mB[1]) ? 'mentor' : 'gv'; sel = ''; }
    const TB = TABS.filter((t) => t[0] !== 'gv' || coDay('gv')).map((t) => (t[0] === 'gv' ? ['gv', (kT.text || {}).gv || t[1]] : t));
    let cur = TB.some((t) => t[0] === tab) ? tab : 'app', mEx = k1S ? k1S.ex : A.mentorKy(), mCap = 0 /* Mentor không bán riêng: -1 chưa có gói app còn hạn, 0 còn dưới một tháng */, MODES = [], mmode = '', consult = false, errs = {};
    /* Mentor theo ngày, tháng thuộc cấp nào (mEx): người có cả gói VSTEP, APTIS lẫn gói TOEIC thì chọn được, số tháng nhiều nhất theo đúng hạn gói app của cấp đó. Cùng lựa chọn với phần theo buổi */
    const mKys = A.examList().filter((e) => A.packOf(e)[0] === e && A.mentorCap(e) >= 0), datKy = (e) => { mEx = e; mCap = A.mentorCap(e); MODES = A.mentorModes().filter((m) => m[0] !== 'month' || mCap !== 0).concat(coDay('mentor') ? [['buoi', kT.text.cach_buoi, kT.text.dv]] : []); if (mmode && !MODES.some((m) => m[0] === mmode)) mmode = 'day'; };
    if (k1S && !mB && mKys.length && A.mentorCap(k1S.ex) < 0) k1S.ex = kEx.includes(mKys[0]) ? mKys[0] : k1S.ex;
    datKy(k1S ? k1S.ex : mEx); mmode = mCap < 0 && !sel && coDay('mentor') || mB ? 'buoi' : (MODES[0] || ['day'])[0];
    const mua = A.muaOn(), cvOn = mua && A.consultOn(); /* tạm tắt mua trên app: nút cuối hộp là Liên hệ tư vấn viên, không cần lựa chọn Hỏi tư vấn trước */
    const CS = A.consultCfg(), pf = store.get().profile || {}, who = { name: pf.fullName || pf.name || '', phone: pf.phone || '', note: '' };
    const pickOf = { app: (A.coursePlans()[0] || {}).id, mentor: 'unit' /* theo ngày, tháng */ }, mqty = { day: 1, week: 1, month: 1 }, mPk = () => A.mentorPk(A.mentorIdOf(mmode, mmode === 'month' ? Math.min(mqty.month, Math.max(1, mCap)) : mqty[mmode]));
    /* Gói app: chọn một đơn vị (khóa lẻ hoặc cả Trọn bộ) để gia hạn, khóa lẻ còn có lựa chọn Nâng lên Trọn bộ */
    const UN = A.monthsOn() ? examUnits() : A.units(), unitOf = (cid) => UN.find((u) => u.cids.includes(cid));
    let ccid = (unitOf(tab) || UN.find((u) => !u.wait && u.left > 0 && u.left <= 30) || unitOf(A.MAIN_COURSE) || UN[0] || {}).key;
    if (unitOf(tab)) cur = 'app';
    const course = () => UN.find((u) => u.key === ccid);
    /* Đã đặt ngày thi: đặt sẵn số tháng vừa đủ để học tới hết ngày thi, không lấy số tháng của cả lộ trình (còn 5 ngày tới thi mà mời 3 tháng) */
    const renewM = () => { const u = course(), d = pf.examDate && pf.examDate > A.today() && (A.findCourse(u.cid) || {}).exam === A.targetField().exam ? new Date(pf.examDate + 'T00:00:00') : null; if (!d || u.wait) return 0; let m = 1; while (m < 12 && +addM(Math.max(Date.now(), +u.end || 0), m) < +d) m++; return m; };
    /* Đang còn hạn: chỉ tính phần lộ trình CHƯA học. Hạn đang có đủ rồi thì để 1 tháng, không đặt sẵn nhiều tháng */
    const conLai = (N) => { const u = course(); if (!N || !u || !(u.left > 0)) return N; const nd = Math.max((+N.nw || 0) * 7, +N.nd || 0); /* số tuần đã trừ phần học xong từ goal-calc.js (doneN) */
      return Object.assign({}, N, { have: Math.max(+N.have || 0, u.left), nd, nm: +N.nm || nd, nw: Math.ceil(nd / 7), buy: 0 }); };
    const moSan = () => { const u = course() || {}, ex = (A.findCourse(u.cid) || {}).exam, m = moCan(), b = m > 1 && A.monthsOn() && A.campBetter ? A.campBetter(m, ex, (x) => moGia(u.cid, x, ex), A.goalMonthMax(A.GOAL)) : null; return b ? b.m : m; }; /* chiến dịch: mốc dài hơn mà rẻ hơn thì đặt sẵn mốc đó */
    const moGia = (cid, m, ex) => (((A.orderCalc && A.orderCalc({ items: [{ cid, plan: 'mo:' + m }] }).lines) || [])[0] || A.monthPlan(m, ex)).price;
    const moCan = () => { const u = course() || {}, N = conLai(A.moNeed((A.findCourse(u.cid) || {}).exam)); if (N && u.left > 0) { let m = 1; while (m < (+N.gm || 1) && A.moDays && A.moDays(m) + N.have < N.nm) m++; return m; } if (!N) return 1; const need = +N.nm || Math.max((+N.nw || 0) * 7, +N.nd || 0); return need && +N.have >= need ? 1 : +N.gm || 1; };
    const appLine = () => { const u = course(); return u && pickOf.app ? (A.orderCalc({ items: [{ cid: u.cid, plan: pickOf.app }] }).lines[0] || null) : null; };
    const appPlans = () => { const u = course(); if (!u) return []; const ex = (A.findCourse(u.cid) || {}).exam;
      /* Bán theo tháng: các mốc tháng (A.GOAL.mMarks), số tháng khác chọn ở trang chọn lộ trình */
      if (A.monthsOn() && ex) return Array.from({ length: A.goalMonthMax ? A.goalMonthMax(A.GOAL) : 12 }, (x, i) => i + 1).map((m) => { const P = A.monthPlan(m, ex); return { id: P.id, name: (u.left > 0 ? 'Gia hạn ' : 'Học ') + m + ' tháng', sub: A.packTitle(ex), price: P.price }; });
      return A.coursePlans(ex).map((p) => ({ id: p.id, name: 'Gia hạn ' + p.months + ' tháng', sub: u.bundle ? 'Cộng cho cả ' + u.title : 'Cộng cho khóa ' + u.short, price: p.price, best: p.best }))
        .concat(u.bundle || !ex ? [] : A.bundlePlans(ex).map((p) => { const Q = A.bundleQuote(p, ex); return Q.has ? null : { id: p.id, name: 'Nâng lên ' + A.planName(p, ex), sub: `Cả ${Q.path.length} khóa, dùng chung một thời hạn` + (p.mentorMonths ? ', kèm Mentor ' + p.mentorMonths + ' tháng' : '') + (Q.early ? ' · ' + A.early().label + ', giá như người mới' : Q.credit ? ' · đã trừ ' + A.money(Q.credit) + ' bạn đã trả' : ''), price: Q.price, was: Q.early || Q.credit || Q.extra ? p.price : 0, best: p.best }; }).filter(Boolean)); };
    const theoBuoi = () => cur === 'gv' || (cur === 'mentor' && mmode === 'buoi'), kS = () => Object.assign({}, k1S, { ai: cur === 'gv' ? 'gv' : 'mentor', cach: 'buoi' });
    const modSel = new Set(cur === 'module' && sel ? [sel] : []);
    if (sel && cur !== 'module' && cur !== 'gv') { const m = cur === 'mentor' && A.mentorPk(sel); if (m) { if (m.unit === 'month' && mCap < 1) mmode = 'day'; else mmode = m.unit; mqty[mmode] = m.n; } else pickOf[cur] = sel; }
    const opt = (o, on, type) => (on = on && !consult, `<label class="sh-opt${on ? ' on' : ''}${o.owned ? ' owned' : ''}${o.hero ? ' hero' : ''}"><input type="${type}" name="sh-${cur}" value="${o.id}" ${on ? 'checked' : ''} ${o.owned ? 'disabled' : ''}>
      <span class="sh-tx"><b>${esc(o.name)}${o.hero || o.best ? A.bestMark() : ''}${A.tamMark(o)}</b><small>${A.priceSub(o)}</small></span>
      <span class="sh-price">${o.owned ? 'Đã có' : (o.was ? `<s class="co-was">${A.money(o.was)}</s>` : '') + A.money(o.price)}</span></label>`);
    /* Lựa chọn đầu danh sách ở mọi tab: chưa chọn gói, để lại số điện thoại cho trung tâm tư vấn */
    const cOpt = () => (cvOn ? `<label class="sh-opt sh-consult${consult ? ' on' : ''}"><input type="radio" name="sh-consult" value="1" ${consult ? 'checked' : ''}>
      <span class="sh-tx"><b>${esc(CS.title || 'Hỏi tư vấn trước')}</b><small>${esc(CS.sub || '')}</small></span><span class="sh-ic" aria-hidden="true">${icon.chat(20)}</span></label>` : '');
    const topic = () => (cur === 'app' ? 'Gia hạn ' + ((course() || {}).title || '') : cur === 'mentor' ? 'Gói Mentor' : 'Module');
    const cField = (k, label, attrs) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="cs-${k}">${label}</label><input id="cs-${k}" data-cs="${k}" value="${esc(who[k])}" ${attrs}>${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : ''}</div>`;
    const ZL = A.consultZalo(); let zArgs = null;
    const cForm = () => `<div class="sh-cs flex flex-col gap-3 mt-1 p-3.5 rounded-14 bg-soft2 border border-line"><p class="sh-note">${esc(ZL ? CS.zaloIntro || '' : CS.intro || '')}</p>${ZL ? '' : `<div class="form sh-cs-f">${cField('name', 'Họ và tên', 'autocomplete="name" maxlength="60"')}${cField('phone', 'Số điện thoại (Zalo)', 'type="tel" inputmode="tel" maxlength="11" autocomplete="tel" placeholder="09xx xxx xxx"')}</div>`}
      <div class="field"><label for="cs-note">Bạn muốn hỏi gì <span class="muted">(không bắt buộc)</span></label><textarea id="cs-note" data-cs="note" rows="2" maxlength="300" placeholder="${esc(CS.notePh || '')}">${esc(who.note)}</textarea></div>
      ${A.adminMode && A.adminMode() ? `<button type="button" class="btn btn-sm b-o skip-edit" data-dlg="edit">${icon.pen(14)} Sửa lựa chọn tư vấn</button>` : ''}</div>`;
    const cCheck = () => { errs = {}; if (who.name.trim().split(/\s+/).filter(Boolean).length < 2) errs.name = 'Bạn điền đủ họ và tên nhé'; if (!/^0\d{9}$/.test(who.phone.replace(/\s/g, ''))) errs.phone = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0'; return !Object.keys(errs).length; };
    function cart() {
      if (cur === 'app') { const L = appLine(); return L && { name: A.monthsOn() && L.bundle ? L.name : L.upgrade ? 'Nâng lên ' + L.name : L.name + ' · ' + (L.bundle ? A.packTitle(L.bundle) : L.course), price: L.price, end: L.end, wait: L.wait, known: L.known, start: L.start, course: L.bundle ? A.packTitle(L.bundle) : L.course }; }
      if (theoBuoi()) return null;
      if (cur === 'mentor') { if (mCap < 0) return null; const m = mPk(); return m && { name: m.name, price: m.price, months: 0 }; }
      const ids = [...modSel].filter((id) => A.MODULES[id] && !A.modTam(id) && !A.modOwned(id)); if (!ids.length) return null;
      const O = A.orderCalc({ mods: ids });
      return { name: ids.length === A.modBan().length && ids.length > 1 ? 'Cả ' + ids.length + ' module' : ids.map((id) => 'Module ' + A.MODULES[id].name).join(' + '), price: O.total, off: O.modOff + O.lines.reduce((t, x) => t + (x.full || 0) - (x.full ? x.price : 0), 0), months: 0, modRule: true };
    }
    /* Bán theo tháng: chọn số tháng bằng thanh trượt 1..mMax dùng chung với trang chọn lộ trình (A.glSlider, anh 22/12/2026: "bán theo tháng thì cứ thanh trượt từ 1-12, hiện thông tin bên dưới") */
    const moPick = (PL) => { const n = +String(pickOf.app).replace('mo:', '') || 1, cid = course().cid, ex = (A.findCourse(cid) || {}).exam;
      /* Giá lấy từ A.orderCalc như trang thanh toán (đã gồm Early bird), để thanh trượt và nút thanh toán cùng một số */
      const pr = (m) => moGia(cid, m, ex);
      A.glFmt.shm = (m) => m + ' tháng · ' + A.money(pr(m));
      const marks = A.moMarks(PL.map((p, i) => i + 1));
      return `<div class="sh-mo">${A.glSlider('shm', PL.map((p, i) => i + 1), n, A.glFmt.shm, 'Số tháng', marks, null)}${(() => { const N = conLai(A.moNeed(ex)), t = A.moFit(n, N); return `<p class="mx-0 mt-1 mb-0 text-13 text-mute">${esc(t) || A.moTierH(ex)}</p>`; })()}${A.campLine(n, ex, pr, 'shm', '', false, A.moNeed(ex) ? moCan() : 0)}</div>`; };
    function body() {
      let list;
      const seg = cur === 'mentor' ? A.mentorSeg(mmode, 'data-mmode', '', '', '', MODES) + (!theoBuoi() && mKys.length > 1 ? `<div class="k1-r mt-2.5"><b>${esc((kT.text || {}).ky || 'Kỳ thi')}</b><div class="sh-seg" role="radiogroup" aria-label="${esc((kT.text || {}).ky || 'Kỳ thi')}">${mKys.map((e) => `<button type="button" role="radio" data-mky="${esc(e)}" aria-checked="${A.packSame(e, mEx)}">${esc(A.mentorCapTen(e))}</button>`).join('')}</div></div>` : '') : '';
      if (theoBuoi()) return `${seg}<div class="k1 k1-hop">${A.k1Html(kT, kS(), kO)}</div>`;
      if (cur === 'app') { const PL = appPlans(); if (!PL.some((p) => p.id === pickOf.app)) pickOf.app = ((A.monthsOn() && PL.find((p) => p.id === 'mo:' + (renewM() || moSan()))) || PL[0] || {}).id; /* đặt sẵn số tháng theo lộ trình đã tư vấn; không biết cần bao nhiêu, hoặc hạn đang có đã đủ, thì để 1 tháng */
        list = UN.length ? (UN.length === 1 && A.monthsOn() && !(UN[0].left > 0 && !UN[0].wait) ? `<p class="sh-for1">${esc(A.packTitle(UN[0].bundle))} · <span class="muted">${UN[0].wait ? 'chưa tính hạn' : UN[0].left > 0 ? 'còn ' + UN[0].left + ' ngày' : 'hết hạn'}</span></p>` : '') + (UN.length === 1 && A.monthsOn() ? '' : `<div class="sh-for flex items-center gap-2.5 flex-wrap mb-1 text-[13.5px] text-ink2 max-520:flex-col max-520:items-stretch max-520:gap-1.5"><span>Gia hạn cho:</span><div class="sh-seg" role="radiogroup" aria-label="Chọn khóa gia hạn">${UN.map((x) => `<button type="button" role="radio" data-ccid="${esc(x.key)}" aria-checked="${x.key === ccid}">${esc(x.short)}<small>${x.wait ? 'chưa tính hạn' : x.left > 0 ? 'còn ' + x.left + ' ngày' : 'hết hạn'}</small></button>`).join('')}</div></div>`) + (A.monthsOn() && A.glSlider && PL.length ? moPick(PL) : PL.map((p) => opt(p, pickOf.app === p.id, 'radio')).join('')) + `<p class="sh-note">${A.monthsOn() ? (course() || {}).left > 0 || (course() || {}).wait ? UT('shopMoNote', 'Số tháng bạn mua được cộng vào thời hạn đang có.') : UT('shopMoNoteX', 'Thời hạn mới tính từ ngày trung tâm xác nhận đơn.') : (course() || {}).bundle ? 'Các khóa trong Trọn bộ dùng chung một thời hạn. Khi bạn gia hạn, cả bộ cùng được cộng thêm.' : 'Mỗi khóa lẻ có thời hạn riêng. Nếu nâng lên Trọn bộ, số tiền đã trả cho khóa lẻ cùng kỳ thi được trừ vào giá.'}</p>`
          : `<p class="sh-note">${UT('shopNoCourse', 'Bạn chưa có khóa nào. Bạn chọn mục tiêu để xem lộ trình nhé.')}</p><a class="btn btn-sm b-r" href="${A.url.goal ? A.url.goal() : '#/khoa-hoc'}">${UT('shopGoalBtn', 'Chọn lộ trình')}</a>`; }
      else if (cur === 'mentor' && mCap < 0) { const cu = UN.length > 0; /* chưa có gói app còn hạn: Mentor đi cùng gói app */
        list = `<div class="sh-mt0 p-4 rounded-14 bg-soft2 [&_p]:mx-0 [&_p]:mt-0 [&_p]:mb-2 [&_p]:leading-[1.5]"><p><b>${esc(A.uiTx(cu ? 'mtNoApp1' : 'mtNoApp0'))}</b></p><p class="muted">${esc(A.uiTx(cu ? 'mtNoApp1S' : 'mtNoApp0S'))}</p></div>`; }
      else if (cur === 'mentor') { const m = mPk(), M = A.mentor(); list = (m ? opt(Object.assign({}, m, { id: 'unit' }), pickOf.mentor === 'unit', 'radio') + A.mentorSlider(mmode, m.n, 'shq', mmode === 'month' ? mCap : 0) : '') + (mmode === 'day' ? (M.left ? `<p class="sh-note">${esc(A.uiTx('mtLeft', { n: M.left }))}</p>` : '') + (mCap === 0 ? `<p class="sh-note">${esc(A.uiTx('mtCap0', { n: A.mentorConLai(mEx) }))}</p>` : '') : `<p class="sh-note">${A.mentor().uLeft > 0 ? `Gói Mentor đang có dùng đến ${A.fmtDate(A.mentor().uEnd)}, gói mới cộng tiếp sau ngày đó.` : 'Thời gian học với Mentor tính từ ngày mua.'} ${esc(A.uiTx('mtCap', { n: mCap }))}${A.monthsOn() ? '' : ' Nếu mua <b>Trọn bộ + Mentor</b> ở tab Gói app, bạn trả ít hơn và tự chọn ngày bắt đầu.'}</p>`); }
      else { const ML = A.modBan(), none = !ML.some((m) => A.modOwned(m.id)), all = ML.every((m) => modSel.has(m.id)), gm = A.giftMods();
        list = (A.appActive() ? '' : `<p class="sh-note">${UT('modShopNoCourse', 'Module chỉ dùng được khi bạn có khóa học còn hạn.')}</p>`) + (none && A.modAllGia() ? A.modTipRow('__all', opt({ id: '__all', name: 'Cả ' + ML.length + ' module', sub: A.uiTx('modKeep'), price: A.modAllGia(), was: ML.reduce((t, m) => t + m.price, 0) }, all, 'checkbox')) : '')
          + ML.map((m) => A.modTipRow(m.id, opt({ id: m.id, name: m.name, sub: A.modSub(m), price: m.price, owned: A.modOwned(m.id) }, modSel.has(m.id), 'checkbox'))).join('')
          + `${ML.filter((m) => !A.modOwned(m.id)).length < 2 && !gm ? (A.modHetAll() ? `<p class="sh-note">${esc(A.uiTx('modAll', { n: ML.length }))}</p>` : '') : `<p class="sh-note">${gm ? `Bạn có <b>${gm} module quà tặng</b> của Trọn bộ nên module đầu tiên bạn chọn có giá 0đ. ` : ''}Khi mua từ 2 module, bạn được giảm ${Math.round((A.MODULE_OFF || 0) * 100)}% tổng${none && A.modAllGia() ? `, cả ${ML.length} module ${A.money(A.modAllGia())}` : ''}.</p>`}${A.modRuleBox()}`; }
      /* Đang ở chặng cao nhất của kỳ thi thì không mời học lên nữa */
      const top = ((u) => { const ex = u && (A.findCourse(u.cid) || {}).exam, P = ex && A.pathOf ? A.pathOf(ex) : []; return !!P.length && (u.cids && u.cids.length ? u.cids : [u.cid]).includes(P[P.length - 1]); })(course());
      if (cur === 'app' && UN.length && A.url.goal && !top && A.canUp(((A.COURSES.find((c) => c.id === ((UN.find((u) => u.key === ccid) || UN[0]).cids || [])[0]) || {}).exam))) list += `<p class="sh-note">${UT('shopGoalUp', 'Bạn muốn học lên mức cao hơn?')} <a href="${A.url.goal(((A.COURSES.find((c) => c.id === ((UN.find((u) => u.key === ccid) || UN[0]).cids || [])[0]) || {}).exam))}">${UT('shopGoalLink', 'Tư vấn đạt mục tiêu')}</a></p>`; /* mua khóa mới đi qua trang chọn lộ trình (anh 22/12/2026) */
      const c = cart();
      list = cOpt() + list;
      if (consult) return `<div class="sh-list">${list}</div>${cForm()}`;
      if (cur === 'mentor') list += A.k1CkU(kT, (A.MENTOR_UNITS || {})[mmode] || {}, { phong: A.MENTOR_ROOM }, mEx);
      if (cur === 'mentor' && mCap < 0) return `${seg}<div class="sh-list">${list}</div>`;
      return `${seg}<div class="sh-list">${list}</div><div class="sh-cart flex items-center justify-between gap-3 mt-1 px-3.5 py-3 rounded-14 bg-soft2 border border-line [&>b]:flex-none [&>b]:whitespace-nowrap [&>div]:min-w-0">${c ? `<div><span>${esc(c.name)}</span>${c.off ? `<small class="sh-off">Đã giảm ${A.money(c.off)}</small>` : ''}${c.end ? `<small>Hạn mới của ${esc(c.course || '')}: <b>${A.endTx(c)}</b></small>` : c.modRule ? `<small>Sở hữu vĩnh viễn · dùng được khi có 1 khóa còn hạn</small>` : ''}</div><b>${A.money(c.price)}</b>` : `<div><span class="muted">${A.muaOn() ? 'Chọn một mục để tiếp tục' : UT('tvNone')}</span></div>`}</div>`;
    }
    /* Bố cục cố định: đo chiều cao lớn nhất của mọi tab / mọi lựa chọn (khóa gia hạn, Mentor theo ngày / tháng, tư vấn) một lần,
       giữ khung nội dung ở chiều cao đó, ô tổng tiền luôn nằm đáy khung, nên đổi tab hay đổi lựa chọn không làm hộp co giãn, nhảy */
    let fixed = false;
    const measure = (el) => {
      const keep = { cur, mmode, consult, ccid }, H = [];
      const st = [['app', mmode, false], ...MODES.filter((m) => m[0] !== 'buoi').map((m) => ['mentor', m[0], false]), ['module', mmode, false], ['app', mmode, true]];
      st.forEach(([t, m, c]) => (t === 'app' && !c ? (UN.length ? UN : [{}]).map((u) => u.key) : [ccid]).forEach((k) => { cur = t; mmode = m; consult = c && cvOn; ccid = k; el.innerHTML = body(); H.push(el.scrollHeight); }));
      ({ cur, mmode, consult, ccid } = keep);
      el.style.minHeight = Math.min(Math.max(...H), Math.round(innerHeight / (A.zf ? A.zf() : 1) * 0.7)) + 'px'; fixed = true;
    };
    const paint = () => {
      const el = document.getElementById('shop-body'); if (!el) return;
      if (!fixed) measure(el);
      el.innerHTML = body();
      document.querySelectorAll('[data-shoptab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.shoptab === cur));
      const ok = document.querySelector('.dlg [data-dlg="1"]'), c = cart();
      if (ok && theoBuoi()) { ok.disabled = false; ok.innerHTML = A.icon.chat(18) + ' ' + esc(kT.btn || ''); return; }
      if (ok && cur === 'mentor' && mCap < 0 && !consult) { ok.disabled = false; ok.textContent = UN.length ? A.uiTx('mtNoApp1B') : UT('shopGoalBtn', 'Chọn lộ trình'); return; }
      if (ok && !mua) { ok.disabled = false; ok.innerHTML = A.icon.chat(18) + ' ' + esc(A.uiTx('tvBtn')); return; }
      if (ok) { ok.disabled = !consult && !c; const okT = consult ? (ZL ? CS.zaloBtn || 'Nhắn Zalo tư vấn' : CS.ok || 'Gửi yêu cầu tư vấn') : c ? 'Tiếp tục · ' + A.money(c.price) : 'Tiếp tục' /* màn sau còn xem lại đơn rồi mới trả tiền */; ok.innerHTML = (consult && ZL ? A.icon.zalo(18) + ' ' : '') + A.esc(okT); }
    };
    const onChange = (e) => {
      if (e.target.dataset && e.target.dataset.gr === 'shm') { const st = e.target.dataset.stops.split(',').map(Number); pickOf.app = 'mo:' + st[+e.target.value]; consult = false; return paint(); }
      if (e.target.dataset && e.target.dataset.gr === 'shq') { mqty[mmode] = +e.target.value + 1; pickOf.mentor = 'unit'; consult = false; paint(); const r = document.getElementById('gl-r-shq'); if (r) r.focus({ preventScroll: true }); return; }
      const n = e.target.name; if (!n || n.indexOf('sh-') !== 0) return;
      if (n === 'sh-consult') { consult = true; errs = {}; return paint(); }
      consult = false;
      if (cur === 'module') { const v = e.target.value, L = v === '__all' ? A.modBan().map((m) => m.id).filter((id) => !A.modOwned(id)) : [v]; L.forEach((id) => (e.target.checked ? modSel.add(id) : modSel.delete(id))); } else pickOf[cur] = e.target.value;
      paint();
    };
    const onInput = (e) => { const k = e.target.dataset && e.target.dataset.cs; if (!k) return; who[k] = e.target.value; if (errs[k]) { delete errs[k]; const f = e.target.closest('.field'); f.classList.remove('er-bad'); const m = f.querySelector('.er-err'); if (m) m.remove(); } };
    const onClick = (e) => {
      const go = consult && e.target.closest && e.target.closest('.dlg [data-dlg="1"]');
      if (go && ZL) { const u = course(), ex = cur === 'app' && u ? (A.findCourse(u.cid) || {}).exam : ''; zArgs = [cur === 'module' ? A.uiTx('zmMod') : topic(), [cur !== 'app' || !u || u.wait ? '' : u.left > 0 ? A.uiTx('zmLeft', { ngay: u.left }) : A.uiTx('zmEnded'), ex && !topic().includes(ex) ? A.uiTx('zmLearn', { ky: ex }) : ''], cur, { quote: [who.note.trim()] }]; }
      else if (go && !cCheck()) { e.preventDefault(); e.stopPropagation(); paint(); const f = document.querySelector('.sh-cs .er-bad input'); if (f) f.focus(); return; }
      if (!consult && cur === 'mentor' && mCap < 0 && !theoBuoi() && UN.length && e.target.closest && e.target.closest('.dlg [data-dlg="1"]')) { e.preventDefault(); e.stopPropagation(); cur = 'app'; return paint(); }
      const ky = e.target.closest && e.target.closest('[data-mky]'); if (ky) { e.preventDefault(); e.stopPropagation(); datKy(ky.dataset.mky); if (k1S && kEx.includes(mEx)) k1S.ex = mEx; consult = false; return paint(); }
      const cc = e.target.closest && e.target.closest('[data-ccid]');
      if (cc) { e.preventDefault(); e.stopPropagation(); ccid = cc.dataset.ccid; return paint(); }
      const mm = e.target.closest && e.target.closest('[data-mmode]');
      if (mm) { e.preventDefault(); e.stopPropagation(); mmode = mm.dataset.mmode; pickOf.mentor = 'unit'; consult = false; return paint(); }
      const b = e.target.closest && e.target.closest('[data-shoptab]');
      if (b) { e.stopPropagation(); cur = b.dataset.shoptab; paint(); }
    };
    document.addEventListener('change', onChange); document.addEventListener('click', onClick, true); document.addEventListener('input', onInput);
    const html = `<div class="shop-tabs grid [grid-auto-flow:column] [grid-auto-columns:1fr] gap-1 p-1 rounded-12 bg-soft border border-line max-560:[&_button]:px-1 max-560:[&_button]:py-2.25" role="tablist" aria-label="Loại sản phẩm">${TB.map((t) => `<button role="tab" data-shoptab="${t[0]}" aria-selected="${t[0] === cur}">${t[1]}</button>`).join('')}</div><div id="shop-body" role="tabpanel">${body()}</div>`;
    function sendConsult() {
      const ph = who.phone.replace(/\s/g, ''), nm = who.name.trim();
      const L = A.consults(); L.push({ id: 'tv' + Date.now().toString(36), at: Date.now(), name: nm, phone: ph, note: who.note.trim(), topic: topic(), tab: cur, status: 'new' }); A.saveConsults(L);
      const P = store.get().profile; if (!P.fullName) P.fullName = nm; if (!P.phone) P.phone = ph; store.save();
      return A.dialog({ cls: 'dlg-sm', art: A.cam ? A.cam('win', 72) : '', title: esc(CS.doneTitle || 'Đã gửi yêu cầu tư vấn'), html: `<p class="muted">${esc(CS.doneText || '')}</p>`, ok: 'Đã hiểu' });
    }
    const p = A.dialog({ cls: 'dlg-shop', title: cur === 'app' && UN.length ? 'Gia hạn' : mua ? 'Mua thêm' : esc(A.uiTx('tvShopT')), art: `<div class="cb-badge">${((u) => (u ? esc((u.bundle ? A.packTitle(u.bundle) : u.title) + ' · ' + (u.wait ? A.leftTx(u) : A.uiTx('hanCon', { n: u.left }))) : a.items.length ? 'Đã hết hạn' : 'Chưa có khóa'))(UN.filter((x) => x.left > 0 || x.wait).sort((x, y) => (y.key === ccid) - (x.key === ccid) || (x.wait ? 1 : 0) - (y.wait ? 1 : 0) || y.left - x.left)[0])}</div>`, html, ok: mua ? 'Thanh toán' : esc(A.uiTx('tvBtn')) });
    /* Phần theo buổi: bấm mục, kéo số buổi. Đổi kỳ thi thì mục tiêu lấy theo kỳ thi đó */
    let kGo = null; setTimeout(() => { paint(); const g = document.getElementById('shop-body'); if (g && k1S) kGo = A.k1Nghe(g, () => ({ S: kS(), o: kO }), (m) => { k1S = A.k1Giu(m); if (m.ex !== mEx) datKy(m.ex); paint(); }); }, 0);
    return p.then((ok) => {
      if (kGo) kGo(); document.removeEventListener('change', onChange); document.removeEventListener('click', onClick, true); document.removeEventListener('input', onInput);
      if (ok === 'edit') { if (A.adminEdit) A.adminEdit('#/tu-van-truoc'); return; }
      if (ok && theoBuoi()) return A.k1Hoi(kS(), kO);
      if (ok && consult) return ZL ? (zArgs && A.zaloGo(...zArgs)) : sendConsult(); /* Zalo: khung tóm tắt + nút Mở Zalo (A.zaloGo) */
      if (ok && cur === 'mentor' && mCap < 0) { A.loc.hash = A.url.goal(); return; }
      const c = cart();
      if (ok && !c && !mua) return A.muaHoi();
      if (ok && c) A.checkout(cur === 'app' ? { cid: course().cid, plan: pickOf.app }
        : cur === 'mentor' ? { gon: 1, mentor: mPk().id, mentorEx: mEx }
          : Object.assign(A.appActive() ? {} : { cid: A.modHostCourse() }, { mods: [...modSel].filter((id) => !A.modOwned(id)) })); /* chưa có khóa còn hạn: module đi cùng khóa trong một đơn */
    });
  };
  A.showRenew = () => A.showShop('app');
  A.appActive = () => A.account().left > 0;
  /* Module chỉ dùng được khi có ít nhất 1 khóa còn hạn (anh 18/12/2026: "cho người ta mua xong rồi người ta ko dùng được????"), nên chỉ bán lẻ
     cho người đang có khóa còn hạn. Khách, tài khoản chưa mua, tài khoản hết hạn: module đi kèm khóa trong CÙNG một đơn (trang thanh toán có sẵn
     khóa của kỳ thi đang chọn, hoặc gia hạn khóa vừa hết hạn, và module đã tích). Đã sở hữu mà hết hạn: mở Gia hạn. */
  A.modCanBuy = () => !(A.auth && A.auth.guest) && A.appActive();
  A.modHostCourse = () => { const a = A.account(), last = a.items.slice().sort((x, y) => y.end - x.end)[0]; if (last && !(A.auth && A.auth.guest)) return last.cid; const ex = A.startExam ? A.startExam() : 'VSTEP'; return ((A.trialCourse && A.trialCourse(ex)) || A.findCourse(A.MAIN_COURSE) || {}).id; };
  A.showModule = (id) => (A.modTam(id) ? A.modTamNote(id) : A.modOwned(id) && !A.appActive() ? A.showShop('app') : A.modCanBuy() ? A.showShop('module', id) : A.muaOn() ? A.checkout({ cid: A.modHostCourse(), mods: [id] }) : A.muaHoi({ mods: [id] }));
  /* Mở thẳng cửa sổ Mua thêm, phần theo buổi, ở một mục (nút cạnh kết quả bài Viết, Nói) */
  A.k1Nut = (goi, chu) => `<button type="button" class="btn btn-sm b-o" data-k1mo="${A.esc(goi)}">${A.esc(chu)}</button>`;
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-k1mo]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showShop('mentor', 'buoi:' + b.dataset.k1mo); } }, true);
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-renew],[data-shop]'); if (b) { e.preventDefault(); e.stopPropagation(); A.showShop(b.dataset.shop || b.dataset.renew || 'app'); } }, true);
})(window.App);
