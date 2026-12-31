/* Chương trình học theo tốc độ (anh chốt 23/12/2026: mỗi tốc độ một chương trình riêng, khác thời gian, số buổi, bài học, các phần).
   Mỗi tốc độ là một khóa: Bình thường = khóa chính của chặng; Nhanh, Cấp tốc = khóa có altOf trỏ về khóa chính, speed = fast | rush (trống: khóa nằm trong GOAL.classes là rush, còn lại fast; A.speedOf ở data/courses.js).
   Danh sách buổi của từng tốc độ ở A.SYLLABUS[mã khóa]. Khóa còn cờ draft hoặc chưa đủ buổi (A.curReady) thì không chỗ nào của học viên hiện.
   Nhập, sửa: admin › Soạn bài › Khóa học › Chương trình theo tốc độ. Cổng vào: A.curBtn (từng chặng), A.curCmp (so sánh các tốc độ); bấm mở hộp A.curOpen. Kiểm: scripts/toc-do-test.js */
(function (A) {
  const esc = A.esc, U = (k, v) => A.uiTx(k, v), G = () => A.GOAL || {};
  const rowsOf = (id) => ((A.SYLLABUS || {})[id] || []).filter((x) => Array.isArray(x) && x[1]);
  const nameOf = (sp) => ((G().paceOptions || []).find((x) => x[0] === sp) || [sp, sp])[1];
  const clsOf = (id) => (G().classes || []).find((x) => x && x.cid === id);

  /* Chia giai đoạn theo mốc kiểm tra thật: mỗi giai đoạn gồm các buổi học, kết thúc ở bài kiểm tra / Mock (kèm buổi chữa, ôn ngay sau đó). Dùng chung với trang chặng (views/pages.js) */
  A.curStages = (S) => { const out = []; let cur = null, closing = false;
    S.forEach((x) => { if (!cur || (closing && x[3] === 'learn')) { cur = { items: [], test: null }; out.push(cur); closing = false; } cur.items.push(x); if (x[3] === 'test') { closing = true; if (!cur.test) cur.test = x[1]; } });
    return out; };
  /* Các tốc độ đã có chương trình của một chặng: [{ sp, name, c, rows }] theo thứ tự Bình thường, Nhanh, Cấp tốc */
  A.curList = (cid) => { const c0 = A.findCourse(cid); if (!c0) return []; const base = A.findCourse(c0.altOf) || c0, L = [base].concat((A.COURSES || []).filter((c) => c && c.altOf === base.id));
    return ['mid', 'fast', 'rush'].map((sp) => { const c = L.find((x) => A.speedOf(x) === sp && A.curReady(x)); return c ? { sp, name: nameOf(sp), c, rows: rowsOf(c.id) } : null; }).filter(Boolean); };
  /* Lớp có giáo viên: { lop: buổi mỗi tuần, phut: tự học thêm mỗi ngày }; null = tự học trên app. Trang chặng dùng chung để số tuần khớp */
  A.curClass = (c) => { const k = c && clsOf(c.id); return k ? { lop: +G().classPerWeek || 3, phut: k.selfMin } : null; };
  A.sesW = (c) => (A.curClass(c) ? 'buổi' : 'bài'); /* lớp có giáo viên học theo buổi, tự học trên app học theo bài (docs/10 mục 52b) */
  const weeksOf = (x, hpd) => (clsOf(x.c.id) ? Math.ceil(x.rows.length / A.curClass(x.c).lop) : A.goalLegWeeks ? A.goalLegWeeks(x.c.id, hpd) : 0);
  /* c: hộp mở từ trang Khóa học, trang khóa thì cùng số giờ với trang đó (A.hpdCua); mở từ tư vấn thì theo số giờ đang chọn ở tư vấn */
  const hpdOf = (c) => { const S = A.goalState ? A.goalState.get() : {}; return c && /^#\/khoa-hoc/.test(A.loc.hash) ? A.hpdCua(c) : +S.hpd || A.myHpd(); };

  A.curBtn = (cid) => { const n = A.curReady(A.findCourse(cid)) ? rowsOf(cid).length : 0; return n ? `<button type="button" class="btn b-link cur-b" data-curopen="${esc(cid)}">${esc(U('curBtn', { n }))}</button>` : ''; };
  A.curCmp = (cid) => (A.curList(cid).length > 1 ? `<button type="button" class="btn b-link cur-b" data-curopen="${esc(cid)}">${esc(U('curCmp'))}</button>` : '');

  const optSel = (sp) => `[data-gf="pace"][data-gv="${sp}"]:not([disabled]),[data-gq="pace"][data-gv="${sp}"]:not([disabled])`;
  /* Chọn được ngay trong hộp: đang ở Tư vấn và tốc độ này nằm trong các tốc độ của lộ trình đang tính (lộ trình nhiều chặng chỉ có Bình thường) */
  const pickOk = (sp) => !!document.querySelector(optSel(sp));
  const body = (L, sp) => { const x = L.find((y) => y.sp === sp) || L[0], n = (k) => x.rows.filter((r) => r[3] === k).length, w = weeksOf(x, hpdOf(x.c)), cl = clsOf(x.c.id), need = (G().paceNeed || {})[x.c.id], ST = A.curStages(x.rows);
    const gio = ((m) => (m % 60 ? (m > 60 ? Math.floor(m / 60) + ' giờ ' : '') + m % 60 + ' phút' : m / 60 + ' giờ'))(Math.round(hpdOf(x.c) * 60));
    const mix = [['learn', 'curLearn'], ['review', 'curReview'], ['test', 'curTest']].filter(([k]) => n(k)).map(([k, t]) => U(t, { n: n(k) })).join(', ');
    const row = (r) => `<li${r[3] !== 'learn' ? ` class="${esc(r[3])}"` : ''}><span class="n">${esc(r[0])}</span><div><b>${esc(r[1])}</b>${r[2] ? `<small>${esc(r[2])}</small>` : ''}</div></li>`;
    return `${L.length > 1 ? `<div class="sh-seg self-stretch [&_button]:flex-1 [&_button]:min-h-10 [&_button]:whitespace-nowrap" role="radiogroup" aria-label="${esc((G().q || {}).pace || U('curCmp'))}">${L.map((y) => `<button type="button" role="radio" data-curspd="${y.sp}" aria-checked="${y.sp === x.sp}">${esc(y.name)}</button>`).join('')}</div>` : ''}
      <div class="cur-sum flex flex-col gap-0.5 text-14 text-ink2 [&_b]:text-20 [&_b]:text-ink"><p>${esc(A.paceWhy(x.c))}</p><b>${esc(U(w ? 'curSum' : 'curSum0', { buoi: x.rows.length, tuan: A.lauTx(w, 'con') }))}</b><span>${esc(cl ? U('curClass', A.curClass(x.c)) : U('curHpd', { gio }))}</span><span>${esc(mix)}</span>${x.sp !== 'mid' && need ? `<span>${esc(String((G().text || {}).paceNeedLine || 'Cần {dauvao}').replace('{dauvao}', need))}</span>` : ''}</div>
      <div class="cur-st" tabindex="0" role="region" aria-label="${esc(U('curBtn', { n: x.rows.length }))}">${ST.map((g, i) => `<section>${ST.length > 1 ? `<h3>${esc(U('curStage', { so: i + 1, tu: g.items[0][0], den: g.items[g.items.length - 1][0] }))}</h3>` : ''}<ol>${g.items.map(row).join('')}</ol></section>`).join('')}</div>
      ${pickOk(x.sp) ? (sp === A.curOpen.cur ? '' : `<button type="button" class="btn b-r" data-dlg="pick:${x.sp}">${esc(U('curPick', { ten: x.name }))}</button>`) : x.sp !== 'mid' && x.sp !== A.curOpen.cur ? `<p class="m-0 px-3.5 py-2.5 rounded-12 bg-soft2 text-14 flex-none">${esc(U('curOnly', { muc: String(A.stageRange(L[0].c) || '').split(' → ')[0] }))}</p>` : ''}`; };
  /* Hộp chương trình: đổi tốc độ ngay trong hộp. Mở từ Tư vấn lộ trình thì có nút chọn luôn tốc độ đang xem (vẫn đi qua câu hỏi đầu vào của tốc độ đó) */
  A.curOpen = (cid) => { const L = A.curList(cid), c = A.findCourse(cid); if (!L.length || !c) return; const base = L[0].c, on = document.querySelector('[data-gf="pace"][aria-checked="true"],[data-gq="pace"][aria-checked="true"],[data-gq="pace"][aria-pressed="true"]');
    const sp0 = A.speedOf(c); A.curOpen.cur = on ? on.dataset.gv : document.querySelector('[data-gf="pace"],[data-gq="pace"]') ? '' : sp0; /* tốc độ đang chọn */
    const p = A.dialog({ title: esc(U('curT', { kythi: base.exam, chang: A.stageRange(base) || base.target })), cls: 'dlg-hub dlg-cur', html: `<div class="cur-box" data-curl="${esc(cid)}">${body(L, [sp0 === 'mid' && A.curOpen.cur, sp0, L[0].sp].find((k) => L.some((x) => x.sp === k)))}</div>` });
    p.then((v) => { const sp = /^pick:/.test(v) ? String(v).slice(5) : ''; if (!sp) return;
      const go = () => { const b = document.querySelector(optSel(sp)); if (b) b.click(); };
      setTimeout(go, 150); /* hộp đóng thì lùi một mục lịch sử (A.backLayer), xong mới đổi câu trả lời */ }); };
  document.addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('[data-curopen],[data-curspd]'); if (!t) return;
    if (t.dataset.curopen) { e.preventDefault(); e.stopPropagation(); A.curOpen(t.dataset.curopen); return; }
    const box = t.closest('[data-curl]'); box.innerHTML = body(A.curList(box.dataset.curl), t.dataset.curspd); const b = box.querySelector('[aria-checked="true"]'); if (b) b.focus({ preventScroll: true }); }, true);
})(window.App);
