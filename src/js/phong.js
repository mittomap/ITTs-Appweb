/* Chọn phông chữ (Team academic 31/12/2026: "sẵn cho chọn font chữ luôn, chọn những font nổi bật và hỗ trợ tiếng việt chuẩn làm chung cái này"; docs/10 mục 86).
   Nằm trong hộp Cỡ chữ (co-chu.js). Plus Jakarta Sans vẫn là phông mặc định của app; ai tự chọn thì chỉ người đó thấy phông khác, đi theo tài khoản như cỡ chữ (31/12/2026). Trang quản trị, Cổng Mentor, web, hợp đồng, ảnh danh hiệu luôn dùng phông mặc định.
   Phông chỉ tải khi có người chọn. Bật tắt từng phông: admin › Cỡ hiển thị (DISPLAY.phongTron, phongViet, phongRo); tắt phông nào thì máy đang dùng phông đó tự về mặc định.
   Thêm phông: phải có bộ chữ tiếng Việt trên Google Fonts, thêm mã vào vòng PHONG ở scripts/co-chu-test.js rồi chạy bài đó. */
window.App = window.App || {};
(function (A) {
  const K = 'itts-phong';
  /* [mã, tên phông, nét tải: thường;đậm;rất đậm, công tắc, khóa chữ nhãn] */
  const DS = [['tron', 'Nunito', '600;800', 'phongTron', 'phTron'], ['viet', 'Be Vietnam Pro', '500;700;800', 'phongViet', 'phViet'], ['ro', 'Andika', '400;700', 'phongRo', 'phRo']];
  const co = () => (window.ITTS_ADMIN ? [] : DS.filter((x) => (A.DISPLAY || {})[x[3]] !== false));
  let tam = '';
  const doc = () => { try { return (A.auth ? A.auth.chon(K) : localStorage.getItem(K)) || tam; } catch (e) { return tam; } };
  const dang = () => co().find((x) => x[0] === doc());
  const link = (x) => 'https://fonts.googleapis.com/css2?family=' + x[1].replace(/ /g, '+') + ':wght@' + x[2] + '&display=swap';
  const daTai = {};
  A.apPhong = () => { const x = dang(), h = document.documentElement;
    if (!x) { h.style.removeProperty('--phong'); delete h.dataset.phong; return; }
    if (!daTai[x[0]]) { daTai[x[0]] = 1; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = link(x); l.onload = () => { if (!document.fonts) return;
      Promise.all([document.fonts.load(`400 16px "${x[1]}"`, 'aắ'), document.fonts.load(`700 16px "${x[1]}"`, 'aắ')]).then(() => dispatchEvent(new Event('resize')), () => {}); /* phông mới rộng hẹp khác: các khối tự đo đo lại */ }; document.head.appendChild(l); }
    h.style.setProperty('--phong', `'${x[1]}'`); h.dataset.phong = x[0]; };
  A.phongHtml = () => { const L = co(); if (!L.length) return ''; const m = (dang() || [''])[0], T = (k) => A.esc(A.uiTx(k));
    return `<div class="cc-ph"><b id="cc-ph-t">${T('phT')}</b><div role="group" aria-labelledby="cc-ph-t">${[['', 'Plus Jakarta Sans', '', '', 'phGoc'], ...L].map((x) => `<button type="button" data-phong="${x[0]}" aria-pressed="${x[0] === m}"><span>${x[1].replace(/ /g, '\u00a0')}</span><small>${T(x[4])}</small></button>`).join('')}</div></div>`; };
  const danh = () => { const m = (dang() || [''])[0]; A.apPhong(); document.querySelectorAll('button[data-phong]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.phong === m))); };
  A.phongLai = () => { tam = ''; danh(); }; /* vừa đổi ở thẻ khác, máy khác (dong-bo.js) */
  A.phongDat = (m) => { tam = m; try { localStorage.setItem(K, m || 'goc'); /* chọn lại Mặc định cũng là một lựa chọn, máy khác theo */ } catch (e) { /* máy chặn lưu: giữ tới khi tải lại */ }
    danh(); dispatchEvent(new Event('resize')); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button[data-phong]'); if (b) A.phongDat(b.dataset.phong); }, true);
  addEventListener('storage', (e) => { if (String(e.key).split('~')[0] === K) A.phongLai(); });
  A.apPhong(); addEventListener('load', A.apPhong); /* lần sau: nội dung admin đã xuất bản tới rồi mới biết phông nào đang tắt */
})(window.App);
