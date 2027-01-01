/* Cửa vào trang quản trị (anh 31/12/2026: "bỏ logic đăng nhập máy chủ khi đã ở trong trang admin").
   Một form duy nhất: tên đăng nhập và mật khẩu (anh 01/01/2027: "đăng nhập admin là username và password"). Hỏi một lần, máy nhớ. Bên trong không trang nào, nút nào mời đăng nhập lại. Mỗi lúc có đúng một tình trạng:
   - đủ: máy đang nhớ khóa phiên, mọi mục mở thẳng. Máy chủ vẫn kiểm mật khẩu ở từng lượt gọi.
   - ở cửa (A.cuaQt.dung): chưa có mật khẩu, hoặc máy chủ vừa từ chối mật khẩu đang nhớ. Admin.js vẽ màn đăng nhập thay cho trang, phần đang sửa vẫn còn.
   - chỉ soạn nội dung (A.cuaQt.thieu): vào bằng mật khẩu dùng chung (admin / 12345) là vào thẳng phần này, không hỏi thêm. Các mục có dữ liệu học viên (KHOA) không nằm trên menu; mở bằng link, hoặc bấm Mở đủ mọi mục ở menu (A.cuaQt.moCua) thì về đúng form đó.
   Nhân viên (nhan-vien.js) vào bằng số điện thoại: khóa phiên nv1... nằm ở itts-mq-key nên tính là đủ; menu thì theo chức danh.
   Một cách đăng nhập cho mọi người (anh 01/01/2027: "chỉ cần 1 logic đăng nhập, lưu mật khẩu và phân quyền trong account"): tên đăng nhập là số điện thoại của tài khoản, vai trò gắn theo tài khoản ở máy chủ.
   Lối cũ (admin / 12345, admin với MENTOR_KEY) tự đóng khi máy chủ báo đã có Giám đốc hay Admin vào được bằng tài khoản của mình (hoi, dấu itts-ad-tk). Chưa có ai thì form có nút tạo tài khoản quản trị đầu tiên, cần mã cài đặt.
   Trang mới cần dữ liệu học viên: thêm mã trang vào KHOA là xong. Bỏ hẳn lối mật khẩu dùng chung: LOI_CHUNG = false ở src/js/auth.js. */
(function (A) {
  const MO = 'itts-ad-mo', DOI = 'itts-ad-doi', TK = 'itts-ad-tk', PORTAL = !!window.ITTS_PORTAL, EMBED = /[?&]embed=1\b/.test(location.search);
  const KHOA = ['hocvien', 'nhanvien', 'choduyet', 'orders', 'baitap', 'examregs', 'mtiss', 'mentorq', 'mteam', 'taitro', 'ttnguoi', 'ttdot', 'ttma', 'magt', 'ttcai'];
  const K = () => (A.mq && A.mq.AKEY) || 'itts-mq-key', key = () => localStorage.getItem(K()) || '', api = () => (A.afi && A.afi.api ? A.afi.api() : '');
  /* Máy chạy bài kiểm, máy chụp ảnh: coi như đang ở phần chỉ soạn nội dung; bài kiểm chính cái cửa thì đặt sessionStorage 'itts-ad-cua' */
  const may = () => !!navigator.webdriver && sessionStorage.getItem('itts-ad-cua') !== '1';
  const f0 = window.fetch ? window.fetch.bind(window) : null;
  const thieu = () => !PORTAL && !EMBED && !!(A.auth && A.auth.isAdmin) && !!api() && !key();
  const chung = () => !A.auth.adminSafe(); /* lối mật khẩu dùng chung còn mở */
  const laKhoa = (id) => KHOA.includes(String(id || '').split('/')[0]);
  /* Hỏi máy chủ đã có tài khoản quản trị thật chưa. Có rồi thì máy quên MENTOR_KEY đang nhớ: từ đó chỉ vào bằng tài khoản, phần đang sửa vẫn còn */
  const daCo = () => { localStorage.setItem(TK, '1'); X.tk = 1; if (key() && !/^nv1\./.test(key())) { X.dong = true; localStorage.removeItem(K()); localStorage.removeItem('itts-mq-cfgsent'); } };
  const X = { tk: localStorage.getItem(TK) === '1' ? 1 : -1, dau: false, dong: false, luc: 0 }; /* tk: -1 chưa biết, 0 chưa có ai, 1 đã có; dau: đang mở form tạo tài khoản quản trị; dong: vừa đóng lối cũ ngay trên máy này */
  const hoi = () => { if (!f0 || !api() || PORTAL || EMBED || may() || /^nv1\./.test(key()) || Date.now() - X.luc < 5000) return; X.luc = Date.now(); f0(api(), { method: 'POST', body: new URLSearchParams({ action: 'mentor_nv_cua' }) }).then((r) => r.json()).then((r) => { if (!r || !r.ok || /^nv1\./.test(key())) return; if (r.tk) daCo(); else { X.tk = 0; localStorage.removeItem(TK); }
    const f = document.querySelector('.mp-login'); if (r.tk || f) { const u = ['adm-u', 'adm-p'].map((i) => (document.getElementById(i) || {}).value); if (A.cuaVe) A.cuaVe(); ['adm-u', 'adm-p'].forEach((i, n) => { const o = document.getElementById(i); if (o && u[n]) o.value = u[n]; }); } }).catch(() => { /* mất mạng, máy chủ bản cũ: giữ lối đang có */ }); };
  A.cuaQt = {
    X, hoi, daCo,
    thieu, chung, laKhoa,
    an: (id) => thieu() && laKhoa(id),
    dung: (id) => thieu() && (laKhoa(id) || (!may() && (!chung() || sessionStorage.getItem(MO) === '1' || sessionStorage.getItem(DOI) === '1'))),
    doi: () => sessionStorage.getItem(DOI) === '1', /* máy chủ vừa từ chối mật khẩu đang nhớ */
    chiSoan() { sessionStorage.removeItem(MO); sessionStorage.removeItem(DOI); },
    moCua() { sessionStorage.setItem(MO, '1'); },
    /* Đăng nhập bằng tài khoản quản trị: '' là xong. Mất mạng mà gõ đúng mật khẩu máy đang nhớ thì vẫn vào (để sửa địa chỉ máy chủ gõ sai) */
    vao: (pw) => f0(api(), { method: 'POST', body: new URLSearchParams({ action: 'mentor_ord_list', key: pw }) }).then((r) => r.json()).catch(() => ({ error: 'net' })).then((r) => {
      if (!r.ok && !(r.error === 'net' && pw === key())) return r.error === 'key' ? 'Tên đăng nhập hoặc mật khẩu chưa đúng.' : r.error === 'busy' ? 'Máy chủ đang bận. Bạn thử lại sau ít giây.' : 'Chưa kết nối được máy chủ. Bạn thử lại nhé.';
      if (r.ok) { localStorage.setItem(K(), pw); localStorage.removeItem('itts-mq-cfgsent'); }
      sessionStorage.removeItem(MO); sessionStorage.removeItem(DOI); A.auth.enterAdmin(); return ''; })
  };
  if (PORTAL || EMBED || !window.fetch) return;
  setTimeout(hoi, 0);
  /* Máy chủ từ chối đúng mật khẩu máy đang nhớ (trung tâm vừa đổi mật khẩu): quên nó, đưa về cửa. Nghe ở một chỗ này nên mọi mục, kể cả mục thêm sau, đều theo */
  const keyOf = (b) => { try { return b instanceof URLSearchParams ? b.get('key') : typeof b === 'string' && b[0] === '{' ? JSON.parse(b).key : ''; } catch (e) { return ''; } };
  window.fetch = (u, o) => { const p = f0(u, o), k = u === api() && o && o.body && key() ? keyOf(o.body) : '';
    if (k && k === key()) p.then((r) => r.clone().text()).then((t) => { if (t.length > 300) return; const j = JSON.parse(t); if (j && j.ok === false && j.error === 'key' && k === key()) { if (/^nv1\./.test(k) && A.nvQt) { A.nvQt.ra(); A.auth.logout(); return; } /* nhân viên bị khóa, đổi mật khẩu: về màn đăng nhập bằng số điện thoại */ localStorage.removeItem(K()); sessionStorage.setItem(DOI, '1'); setTimeout(() => { if (A.cuaVe) A.cuaVe(); }, 0); } }).catch(() => { /* không phải JSON, mất mạng: chỗ gọi tự báo */ });
    return p; };
})(window.App = window.App || {});
