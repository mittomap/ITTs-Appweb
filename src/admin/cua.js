/* Cửa vào trang quản trị (anh 31/12/2026: "bỏ logic đăng nhập máy chủ khi đã ở trong trang admin").
   Một form duy nhất cho mọi người: tên đăng nhập và mật khẩu, vai trò gắn theo tài khoản ở máy chủ (anh 01/01/2027). Tên đăng nhập là số điện thoại, hoặc admin cho tài khoản quản trị có sẵn, thấy đủ mọi mục (anh 03/01/2027).
   Hỏi một lần, máy nhớ. Bên trong không trang nào, nút nào mời đăng nhập lại. Có hai tình trạng:
   - đủ: máy đang nhớ khóa phiên (itts-mq-key), mục nào chức danh được xem thì mở thẳng. Máy chủ vẫn kiểm khóa ở từng lượt gọi.
   - ở cửa (A.cuaQt.dung): chưa có khóa, hoặc máy chủ vừa từ chối khóa đang nhớ. Admin.js vẽ màn đăng nhập thay cho trang, phần đang sửa vẫn còn.
   Bản xem nhanh trên claude.ai và máy chạy bài kiểm không hỏi máy chủ (A.auth.mau): chỉ soạn được nội dung, các mục có dữ liệu học viên (KHOA) không nằm trên menu.
   Trang mới cần dữ liệu học viên: thêm mã trang vào KHOA là xong. */
(function (A) {
  const DOI = 'itts-ad-doi', PORTAL = !!window.ITTS_PORTAL, EMBED = /[?&]embed=1\b/.test(location.search);
  const KHOA = ['hocvien', 'nhanvien', 'choduyet', 'orders', 'baitap', 'examregs', 'mtiss', 'mentorq', 'mteam', 'taitro', 'ttnguoi', 'ttdot', 'ttma', 'magt', 'ttcai'];
  const K = () => (A.mq && A.mq.AKEY) || 'itts-mq-key', key = () => localStorage.getItem(K()) || '', api = () => (A.afi && A.afi.api ? A.afi.api() : '');
  const f0 = window.fetch ? window.fetch.bind(window) : null;
  const thieu = () => !PORTAL && !EMBED && !!(A.auth && A.auth.isAdmin) && !!api() && !key();
  const laKhoa = (id) => KHOA.includes(String(id || '').split('/')[0]);
  localStorage.removeItem('itts-ad-tk'); sessionStorage.removeItem('itts-ad-mo'); /* ghi nhớ của lối tài khoản dùng chung cũ */
  /* Máy còn nhớ mã cài đặt (MENTOR_KEY) gõ tay từ trước 03/01/2027: quên nó, ai cũng vào bằng tài khoản của mình. Máy kiểm thì giữ */
  if (!PORTAL && !EMBED && A.auth && !A.auth.may() && key() && !/^nv1\./.test(key())) { localStorage.removeItem(K()); localStorage.removeItem('itts-mq-cfgsent'); sessionStorage.setItem(DOI, '1'); }
  A.cuaQt = {
    thieu, laKhoa,
    an: (id) => thieu() && laKhoa(id),
    dung: (id) => thieu() && (laKhoa(id) || !(A.auth.may() || A.auth.xemNhanh())),
    doi: () => sessionStorage.getItem(DOI) === '1', /* máy chủ vừa từ chối khóa đang nhớ */
    vaoRoi() { sessionStorage.removeItem(DOI); }
  };
  if (PORTAL || EMBED || !window.fetch) return;
  /* Máy chủ từ chối đúng mật khẩu máy đang nhớ (trung tâm vừa đổi mật khẩu): quên nó, đưa về cửa. Nghe ở một chỗ này nên mọi mục, kể cả mục thêm sau, đều theo */
  const keyOf = (b) => { try { return b instanceof URLSearchParams ? b.get('key') : typeof b === 'string' && b[0] === '{' ? JSON.parse(b).key : ''; } catch (e) { return ''; } };
  window.fetch = (u, o) => { const p = f0(u, o), k = u === api() && o && o.body && key() ? keyOf(o.body) : '';
    if (k && k === key()) p.then((r) => r.clone().text()).then((t) => { if (t.length > 300) return; const j = JSON.parse(t); if (j && j.ok === false && j.error === 'key' && k === key()) { if (/^nv1\./.test(k) && A.nvQt) { A.nvQt.ra(); sessionStorage.setItem(DOI, '1'); A.auth.logout(); return; } /* nhân viên bị khóa, đổi mật khẩu: về màn đăng nhập bằng số điện thoại */ localStorage.removeItem(K()); sessionStorage.setItem(DOI, '1'); setTimeout(() => { if (A.cuaVe) A.cuaVe(); }, 0); } }).catch(() => { /* không phải JSON, mất mạng: chỗ gọi tự báo */ });
    return p; };
})(window.App = window.App || {});
