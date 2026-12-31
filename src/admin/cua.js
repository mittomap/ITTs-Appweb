/* Cửa vào trang quản trị (anh 31/12/2026: "bỏ logic đăng nhập máy chủ khi đã ở trong trang admin").
   Mật khẩu máy chủ chỉ hỏi ở MỘT nơi là màn đăng nhập, máy nhớ. Bên trong không trang nào, nút nào mời đăng nhập lại. Mỗi lúc có đúng một tình trạng:
   - đủ: máy đang nhớ mật khẩu máy chủ, mọi mục mở thẳng. Máy chủ vẫn kiểm mật khẩu ở từng lượt gọi.
   - ở cửa (A.cuaQt.dung): chưa có mật khẩu, hoặc máy chủ vừa từ chối mật khẩu đang nhớ. Admin.js vẽ màn đăng nhập thay cho trang, phần đang sửa vẫn còn.
   - chỉ soạn nội dung (A.cuaQt.thieu): vào bằng mật khẩu dùng chung rồi chọn "Chỉ soạn nội dung". Các mục có dữ liệu học viên (KHOA) không nằm trên menu; mở bằng link thì về cửa.
   Nhân viên (nhan-vien.js) vào bằng số điện thoại: khóa phiên nv1... nằm đúng chỗ mật khẩu máy chủ nên tính là đủ; menu thì theo chức danh.
   Trang mới cần dữ liệu học viên: thêm mã trang vào KHOA là xong. Bỏ hẳn lối mật khẩu dùng chung: LOI_CHUNG = false ở src/js/auth.js. */
(function (A) {
  const SOAN = 'itts-ad-soan', DOI = 'itts-ad-doi', PORTAL = !!window.ITTS_PORTAL, EMBED = /[?&]embed=1\b/.test(location.search);
  const KHOA = ['hocvien', 'nhanvien', 'choduyet', 'orders', 'baitap', 'examregs', 'mtiss', 'mentorq', 'mteam', 'taitro', 'ttnguoi', 'ttdot', 'ttma', 'magt', 'ttcai'];
  const K = () => (A.mq && A.mq.AKEY) || 'itts-mq-key', key = () => localStorage.getItem(K()) || '', api = () => (A.afi && A.afi.api ? A.afi.api() : '');
  /* Máy chạy bài kiểm, máy chụp ảnh: coi như đã chọn Chỉ soạn nội dung; bài kiểm chính cái cửa thì đặt sessionStorage 'itts-ad-cua' */
  const may = () => !!navigator.webdriver && sessionStorage.getItem('itts-ad-cua') !== '1';
  const f0 = window.fetch ? window.fetch.bind(window) : null;
  const thieu = () => !PORTAL && !EMBED && !!(A.auth && A.auth.isAdmin) && !!api() && !key();
  const chung = () => !A.auth.adminSafe(); /* lối mật khẩu dùng chung còn mở */
  const laKhoa = (id) => KHOA.includes(String(id || '').split('/')[0]);
  A.cuaQt = {
    thieu, chung, laKhoa,
    an: (id) => thieu() && laKhoa(id),
    dung: (id) => thieu() && (laKhoa(id) || (!may() && (!chung() || (localStorage.getItem(SOAN) !== '1' && !window.ITTS_APP_URL /* bản artifact: khung xem chặn gọi máy chủ */)))),
    doi: () => sessionStorage.getItem(DOI) === '1', /* máy chủ vừa từ chối mật khẩu đang nhớ */
    chiSoan() { localStorage.setItem(SOAN, '1'); sessionStorage.removeItem(DOI); },
    moCua() { localStorage.removeItem(SOAN); },
    /* Đăng nhập bằng mật khẩu máy chủ: '' là xong. Mất mạng mà gõ đúng mật khẩu máy đang nhớ thì vẫn vào (để sửa địa chỉ máy chủ gõ sai) */
    vao: (pw) => f0(api(), { method: 'POST', body: new URLSearchParams({ action: 'mentor_ord_list', key: pw }) }).then((r) => r.json()).catch(() => ({ error: 'net' })).then((r) => {
      if (!r.ok && !(r.error === 'net' && pw === key())) return r.error === 'key' ? 'Mật khẩu máy chủ chưa đúng.' : r.error === 'busy' ? 'Máy chủ đang bận. Bạn thử lại sau ít giây.' : 'Chưa kết nối được máy chủ. Bạn thử lại nhé.';
      if (r.ok) { localStorage.setItem(K(), pw); localStorage.removeItem('itts-mq-cfgsent'); }
      localStorage.removeItem(SOAN); sessionStorage.removeItem(DOI); A.auth.enterAdmin(); return ''; })
  };
  if (PORTAL || EMBED || !window.fetch) return;
  /* Máy chủ từ chối đúng mật khẩu máy đang nhớ (trung tâm vừa đổi mật khẩu): quên nó, đưa về cửa. Nghe ở một chỗ này nên mọi mục, kể cả mục thêm sau, đều theo */
  const keyOf = (b) => { try { return b instanceof URLSearchParams ? b.get('key') : typeof b === 'string' && b[0] === '{' ? JSON.parse(b).key : ''; } catch (e) { return ''; } };
  window.fetch = (u, o) => { const p = f0(u, o), k = u === api() && o && o.body && key() ? keyOf(o.body) : '';
    if (k && k === key()) p.then((r) => r.clone().text()).then((t) => { if (t.length > 300) return; const j = JSON.parse(t); if (j && j.ok === false && j.error === 'key' && k === key()) { if (/^nv1\./.test(k) && A.nvQt) { A.nvQt.ra(); A.auth.logout(); return; } /* nhân viên bị khóa, đổi mật khẩu: về màn đăng nhập bằng số điện thoại */ localStorage.removeItem(K()); localStorage.removeItem(SOAN); sessionStorage.setItem(DOI, '1'); setTimeout(() => { if (A.cuaVe) A.cuaVe(); }, 0); } }).catch(() => { /* không phải JSON, mất mạng: chỗ gọi tự báo */ });
    return p; };
})(window.App = window.App || {});
