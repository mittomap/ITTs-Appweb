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
  /* Số phút ít nhất mỗi ngày của một tốc độ (anh 30/12/2026: các tốc độ khác nhau ở chỗ mỗi ngày phải học tối thiểu bao nhiêu). GOAL.paceMinH, sửa ở admin; TOEIC một chương trình thì không có */
  A.phutItNhat = (c) => (A.tocDoCua(A.gocChang(c)).filter((x) => x.c).length > 1 ? Math.round(A.paceMin(A.GOAL, A.speedOf(c)) * 60) : 0);
  A.oTocDo = (x, o) => { const { sp, ten, c } = x, it = c && !o.hep && !A.curClass(c) ? A.phutItNhat(c) : 0, itn = it ? `<small class="it">${esc(U('spMin', { gio: A.goalHm(it / 60).replace(/(giờ \d+) phút$/, '$1').replace(/ /g, '\u00a0') }))}</small>` : '', why = o.why ? `<small class="w">${esc((c ? A.paceWhy(c) : ((A.GOAL || {}).paceWhy || {})[sp]) || '')}</small>` : '', b = `<b>${o.hep ? esc(ten) : `<span class="d">${esc(A.tenTocDo(sp))}</span><span class="n" aria-hidden="true">${esc(ten)}</span>`}</b>`;
    if (o.trong) return `<div class="sp-o cho"><span class="flex-1 min-w-0 flex flex-col gap-0.5">${b}${why}</span></div>`;
    if (!c || o.tat) return `<div class="sp-o cho"><span class="flex-1 min-w-0 flex flex-col gap-0.5">${b}<small class="so">${esc(U(c && A.curClass(c) ? 'spClass' : 'spSoon'))}</small>${why}</span></div>`;
    return `<button type="button" class="sp-o${o.nay ? ' nay' : ''}${o.mo ? ' mo' : ''}" ${o.at} ${o.chon ? 'aria-pressed' : 'aria-expanded'}="${!!o.mo}"${o.mo && o.id ? ` aria-controls="${o.id}"` : ''}><span class="flex-1 min-w-0 flex flex-col gap-0.5">${b}<small class="so">${o.hep ? esc(soBai(c, 1)) : `<span class="d">${esc(soBai(c))}${A.curClass(c) ? ' · ' + esc(U('spClass')) : ''}</span><span class="n" aria-hidden="true">${esc(soBai(c, 1))}</span>`}</small>${itn}${why}</span>${o.nhan ? `<span class="tag ${o.nhan[0]}">${esc(o.nhan[1])}</span>` : ''}${o.hep || o.chon ? '' : `<span class="kc-c flex-none flex text-mute [transform:rotate(90deg)] [transition:transform_.2s]">${icon.next(18)}</span>`}</button>`; };
  /* Chặng đang học trong một kỳ thi: cùng thứ tự với thẻ mục tiêu (TheMucTieu, next/man/khoa-hoc/the.tsx) */
  A.examCur = (ex) => {
    const my = A.findCourse(A.myCourse()); if (my && my.exam === ex) return my;
    const L = A.goalLegs(ex).L.filter(coBai), du = (c) => A.courseDoneN(c) < A.courseTotalN(c), own = A.examStages(ex).filter((c) => c.owned);
    return L.find((c) => A.courseDoneN(c) && du(c)) || L.find(du) || L[0] || own.find((c) => coBai(c) && du(c)) || own[0] || null;
  };
})(window.App);
