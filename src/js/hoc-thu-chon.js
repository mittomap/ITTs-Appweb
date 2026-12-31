/* Màn chọn của bản học thử, mở từ nút Phần mua thêm trên thanh học thử; lúc vào thì vào thẳng, phần có sẵn là mặc định ở auth.js kemThu (anh 31/12/2026 15:39) (anh 31/12/2026: "màn chọn đó cho người ta biết, là mấy cái đó phải mua").
   Trái: học viên mẫu đang học gì. Phải: phần mua thêm, gồm Mentor và từng module; không chọn thì trong app hiện như chưa mua.
   KHÔNG chép tay thứ bán hay giá (anh 31/12/2026: "chỗ đó phải có liên kết"): gói app đọc A.GOAL, Mentor đọc A.mentorModes, A.mentorPk, theo buổi đọc A.TUTOR, module đọc A.modGia, tất cả sửa ở admin › Bán hàng › Bảng giá. Thứ admin tắt bán thì mất khỏi màn này; chưa có giá thì chỉ ghi là phần mua thêm.
   [data-trystart="<hồ sơ>"] vào thẳng app mẫu. Màn chọn mở bằng [data-thuchon] (thanh học thử, Hồ sơ, module chưa mua trong bản học thử).
   Lựa chọn nằm ở A.auth.tryAi, A.auth.tryKem (auth.js, chỉ trong thẻ trình duyệt). Chữ: admin › Chữ trên app, nhóm Bản học thử */
(function (A) {
  if (window.ITTS_ADMIN) return;
  const esc = A.esc, T = (k, v) => A.uiTx(k, v || {});
  const ck = (to) => `<span class="do-ck absolute top-[50%] right-3.5 [transform:translateY(-50%)] w-6.5 h-6.5 rounded-[50%] grid place-items-center bg-white [box-shadow:inset_0_0_0_2px_var(--line2)] text-transparent" aria-hidden="true">${A.icon.check(to)}</span>`;
  const mau = (x) => { const c = String(((A.EXAMS || {})[x] || {}).color || ''); return /^#[0-9a-f]{3,8}$/i.test(c) ? c : 'var(--ink2)'; };
  A.thuChon = (hv) => {
    if (!A.dialog || !A.tryCan || !A.tryCan()) return;
    const dang = A.auth.trial, cu = { ai: A.auth.tryAi, kem: A.auth.tryKem };
    const MT = A.mentorModes(), DS = MT.map((m) => m[0]), co = (L, x) => L.includes(x), doi = (L, x) => (co(L, x) ? L.filter((y) => y !== x) : L.concat(x)), khac = (a, b) => a.slice().sort().join() !== b.slice().sort().join();
    let ai = dang ? cu.ai : hv || A.tryHv(), mt = cu.kem.mt.filter((x) => co(DS, x)), mod = cu.kem.mod.slice();
    const bat = (x) => !(A.examOff && A.examOff(x)), KH = [['vstep', 'VSTEP'], ['aptis', 'APTIS'], ['ca-hai', 'VSTEP'], ['moi', '']].filter(([k, x]) => (k === 'ca-hai' ? bat('VSTEP') && bat('APTIS') : !x || bat(x)));
    const the = ([k, x]) => `<button type="button" class="card er-opt do-opt" role="radio" data-chai="${k}" style="--ex:${k === 'ca-hai' || !x ? 'var(--ink2)' : mau(x)}">${ck(16)}<b>${esc(T('tryCh_' + k))}</b><span class="muted">${esc(T('tryCh_' + k + 'S'))}</span></button>`;
    const them = (k, id, hinh, m, ten, phu) => `<button type="button" class="card do-kem" data-ch${k}="${id}"><span class="do-ic" style="background:${m.tint};color:${m.color}">${(A.icon[hinh] || A.icon.grid)(18)}</span><span class="min-w-0 flex-1"><b class="block">${esc(ten)}</b>${phu ? `<small class="block font-normal text-ink2 text-13">${esc(phu)}</small>` : ''}</span>${ck(12)}</button>`;
    /* Giá đọc từ Bảng giá */
    const tu = (g, dv) => (g ? T('tryChTu', { gia: A.money(g), dv }) : ''), giaMt = (k) => (A.mentorPk(A.mentorIdOf(k, 1)) || {}).price || 0;
    const goi = [...new Set(KH.map(([, x]) => x).filter(Boolean).map((x) => A.packOf(x)[0]))].map((x) => { const P = A.goalMonthPrice(A.GOAL, 1, x); return A.packName(x) + (P && P.price ? ', ' + tu(P.price, T('tryChThang')) : ''); }).join('; ');
    const TU = A.TUTOR || {}, buoi = TU.on === false ? '' : ['mentor', 'gv'].map((k) => [((TU.text || {})[k]) || '', A.k1Gia ? A.k1Gia(TU, k, 1) : 0]).filter((x) => x[0] && x[1]).map(([ten, g]) => `<span class="whitespace-nowrap">${esc(ten + ' ' + tu(g, (TU.text || {}).dv || ''))}</span>`).join('');
    const html = `<div class="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-6 text-left max-759:grid-cols-[minmax(0,1fr)] max-759:gap-5">
      <section class="min-w-0"><h3 class="do-h" id="ch-h1">${esc(T('tryChKhoa'))}</h3><p class="do-sub">${esc(goi)}</p><div class="grid gap-2" role="radiogroup" aria-labelledby="ch-h1">${KH.map(the).join('')}</div></section>
      <section class="min-w-0" aria-labelledby="ch-h2"><h3 class="do-h" id="ch-h2">${esc(T('tryChThem'))}</h3><p class="do-sub" data-chphu></p>
        ${MT.length ? `<p class="do-gt">${esc(T('tryChMentor'))}</p><div class="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2" role="group" aria-label="${esc(T('tryChMentor'))}">${MT.map((m) => them('mt', m[0], 'mentor', { tint: 'var(--acT)', color: 'var(--acI)' }, m[1], tu(giaMt(m[0]), m[2]))).join('')}</div>` : ''}
        <p class="do-gt">${esc(T('tryChMod'))}</p><div class="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2" role="group" aria-label="${esc(T('tryChMod'))}">${A.modDs().map((M) => them('mod', M.id, A.modHinh(M.id), M, M.name, A.modGia(M.id) ? A.money(A.modGia(M.id)) : '')).join('')}</div>${buoi ? `<p class="do-gt">${esc(T('tryChBuoi'))}</p><div class="m-0 flex flex-wrap gap-x-4 gap-y-1 text-14 text-ink2">${buoi}</div>` : ''}</section></div>`;
    const hoi = A.dialog({ title: esc(T('tryChT')), html, ok: esc(T(dang ? 'tryChDoi' : 'tryChGo')), cancel: '', cls: 'dlg-do' });
    const D = document.querySelector('.dlg-do'); if (!D) return;
    const ve = () => { const moi = ai === 'moi';
      D.querySelectorAll('[data-chai]').forEach((b) => { const c = b.dataset.chai === ai; b.setAttribute('aria-checked', c); b.setAttribute('aria-pressed', c); });
      D.querySelectorAll('[data-chmt],[data-chmod]').forEach((b) => { b.disabled = moi; b.setAttribute('aria-pressed', !moi && (b.dataset.chmt ? co(mt, b.dataset.chmt) : co(mod, b.dataset.chmod))); });
      D.querySelector('[data-chphu]').textContent = T(moi ? 'tryChThemMoi' : 'tryChThemS'); };
    D.addEventListener('click', (e) => { const b = e.target.closest('[data-chai],[data-chmt],[data-chmod]'); if (!b || b.disabled) return; const d = b.dataset;
      if (d.chai) ai = d.chai; else if (d.chmt) mt = doi(mt, d.chmt); else mod = doi(mod, d.chmod);
      ve(); });
    ve();
    hoi.then((r) => { if (r !== true) return;
      /* hộp thoại đóng còn lùi một mục lịch sử (dialog.js): tải lại ngay thì hai việc giẫm nhau */
      setTimeout(() => { const kem = { mt, mod };
        if (dang && ai === cu.ai && !khac(mt, cu.kem.mt)) { if (khac(mod, cu.kem.mod)) A.auth.tryKemSet(kem); return; } /* chỉ đổi module: giữ phần vừa làm thử */
        A.auth.tryStart(ai, '#/', kem); }, 120); });
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-trystart],[data-thuchon],[data-thumod]'); if (!b) return; e.preventDefault(); e.stopPropagation();
    if (b.dataset.thumod) { const k = A.auth.tryKem; return A.auth.tryKemSet({ mt: k.mt, mod: k.mod.concat(b.dataset.thumod) }); } /* module chưa mua: mở luôn để xem thử */
    if ('trystart' in b.dataset && !A.auth.trial) { if (A.tryCan && A.tryCan()) A.auth.tryStart(b.dataset.trystart || A.tryHv(), '#/'); return; }
    A.thuChon();
  }, true);
})(window.App);
