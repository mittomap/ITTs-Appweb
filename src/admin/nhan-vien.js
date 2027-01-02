/* Nhân viên theo chức danh (31/12/2026, docs/luong/quan-tri.md mục Nhân viên): đăng nhập bằng số điện thoại, menu theo chức danh, trang Nhân viên, trang Chờ duyệt, chia học viên.
   Máy chủ: nv.gs, next/lib/may-chu/nhan-vien.ts. Quyền thật ở máy chủ; TRANG dưới đây chỉ để người ta không thấy trang mình không dùng được. Vẽ: next/man/quan-tri/nhan-vien.tsx. Mô tả chức danh: src/js/data/nhan-su.js.
   Nạp TRƯỚC admin.js (admin.js hỏi A.nvQt khi dựng menu), nên chỉ gọi A.adm, A.hvQt bên trong hàm */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const PORTAL = window.ITTS_PORTAL === 'mentor', { esc } = A, NK = 'itts-nv', KEY = 'itts-mq-key', MPKEY = 'itts-mp-key';
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ''; if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } return ''; };
  /* Chức danh nào mở trang nào. menu: mục hiện ở menu; them: thẻ con, mở được mà không đứng riêng. Không có tên ở đây là mở mọi trang (Giám đốc, Admin, mật khẩu admin) */
  const TRANG = {
    'sales+': { menu: ['hocvien', 'examregs', 'CAMPS', 'EARLY', 'PROMOS', 'ttnguoi', 'choduyet'], them: ['taitro', 'ttdot'] }, sales: { menu: ['hocvien', 'examregs'] } /* consults: mới đọc được yêu cầu trên máy đang mở, chờ có máy chủ rồi thêm lại */,
    'sponsorship+': { menu: ['ttnguoi', 'choduyet'], them: ['taitro', 'ttdot', 'ttma', 'ttcai'] },
    'mentor+': { menu: ['mentorq', 'baitap', 'mtiss'], them: ['mteam'] }, teacher: { menu: ['baitap'] }, mentor: { menu: [] },
    'marketing+': { menu: ['magt', 'CAMPS', 'doluong', 'choduyet'] }, marketing: { menu: ['magt'] }
  };
  /* Khóa nội dung leader soạn được, bấm Gửi duyệt thay cho Lưu (cùng bảng GIAM ở máy chủ) */
  const GIAM = { 'sales+': ['CAMPS', 'EARLY', 'PROMOS'], 'marketing+': ['CAMPS'] };
  const nho = () => { if (!/^nv1\./.test(ls(PORTAL ? MPKEY : KEY))) return null; try { return JSON.parse(ls(NK) || 'null') || { ten: '', vt: 'mentor', ld: 0 }; } catch (e) { return { ten: '', vt: 'mentor', ld: 0 }; } };
  let T = nho();
  const vt = () => (T ? T.vt + (T.ld ? '+' : '') : ''), Q = () => (PORTAL ? null : TRANG[vt()] || null);
  const han = () => !!Q(), menu = (id) => !Q() || Q().menu.includes(id), duoc = (id) => !Q() || Q().menu.includes(id) || (Q().them || []).includes(id);
  const dau = () => (Q() ? Q().menu[0] || '' : 'dash'), soan = () => (han() ? GIAM[vt()] || [] : null);
  const ten = (k) => ((A.NHAN_SU || {})[k] || {}).ten || k;
  const U = () => A.adm, H = () => A.hvQt, api = () => (A.afi && A.afi.api ? A.afi.api() : ''), so = (v) => { const s = String(v || '').replace(/\D/g, '').replace(/^84(?=\d{9}$)/, '0'); return /^0\d{9}$/.test(s) ? s : ''; };
  const send = (act, p) => { const u = api(); if (!u) return Promise.resolve({ ok: false, error: 'noapi' }); return fetch(u, { method: 'POST', body: new URLSearchParams(Object.assign({ action: 'mentor_nv_' + act, key: ls(PORTAL ? MPKEY : KEY) }, p)) }).then((r) => r.json()).then((r) => (r && typeof r === 'object' ? r : { ok: false, error: 'net' })).catch(() => ({ ok: false, error: 'net' })); };
  const LOI = { pass: 'Tên đăng nhập hoặc mật khẩu chưa đúng.', khoa: 'Tài khoản nhân viên này đang bị khóa. Bạn hỏi người quản lý nhé.', busy: 'Đã nhập sai nhiều lần. Bạn chờ 15 phút rồi thử lại.', net: 'Chưa kết nối được máy chủ. Bạn kiểm tra mạng rồi thử lại.', noapi: 'Chưa có địa chỉ máy chủ (mục Hỏi Mentor › Máy chủ).', action: 'Máy chủ chưa cập nhật phần này, bạn thử lại sau ít phút.',
    nhu: 'Mật khẩu mới đang giống mật khẩu cũ. Bạn chọn mật khẩu khác nhé.', quyen: 'Chức danh của bạn không làm được việc này.', key: 'Phiên đăng nhập đã hết. Bạn đăng xuất rồi đăng nhập lại.', bad: 'Máy chủ không nhận. Bạn xem lại các ô vừa nhập.', chu: 'Chỉ Giám đốc tạo, sửa, khóa được Giám đốc, Admin và Leader.', minh: 'Bạn không tự khóa hay đổi chức danh của chính mình được.', none: 'Không tìm thấy người này. Bạn tải lại danh sách nhé.', trung: 'Số này đã là nhân viên. Bạn tìm trong danh sách rồi sửa hoặc mở khóa.',
    ql: 'Người quản lý phải ở cấp trên và đúng nhóm. Bạn chọn lại nhé.', mt: 'Không tìm thấy Mentor này. Bạn tải lại trang rồi chọn lại.', canmt: 'Mentor cần chọn tên ở ô Mentor trong lịch trực. Chưa có tên thì thêm ở mục Mentor, thẻ Tài khoản trước.', mttrung: 'Mentor này đã nối với một nhân viên khác.', nhanh: 'Leader tài trợ là nhánh riêng, không đổi qua lại được. Bạn khóa chức danh cũ rồi thêm người này với chức danh mới.', big: 'Nội dung quá dài nên máy chủ không nhận. Bạn chia làm hai lần gửi.', xong: 'Yêu cầu này đã được xử lý rồi.', doi: 'Mục này đã đổi sau lúc soạn. Bạn từ chối, nhờ người soạn làm lại trên bản mới.', tv: 'Tư vấn viên này không còn trong nhóm. Bạn tải lại trang rồi chọn lại.' };
  const errText = (e) => LOI[e] || LOI.net;

  /* ---------- Đăng nhập ---------- */
  const cat = (r) => { T = { ten: r.ten, vt: r.vt, ld: r.ld ? 1 : 0, mt: r.mt || '', md: r.md === undefined ? (T || {}).md || 0 : r.md ? 1 : 0 }; ls(NK, JSON.stringify(T)); if (r.ten) ls('itts-adm-ten', r.ten); };
  /* Tên đăng nhập: số điện thoại, hoặc admin (máy chủ giữ bằng số giữ chỗ A.auth.QT) */
  const soDn = (v) => (/^\s*admin\s*$/i.test(v) ? A.auth.QT : so(v)), tenDn = (sdt) => (sdt === A.auth.QT ? 'admin' : sdt);
  /* Trả '' là vào được, không thì câu lỗi. Mentor thì giữ khóa cho Cổng Mentor, không cho trang quản trị */
  const vao = async (sdt, mk) => { const phone = soDn(sdt); if (!phone || !mk) return LOI.pass; if (!api()) return LOI.noapi; const r = await A.auth.hoiNv(phone, mk); if (!r.ok) return errText(r.error);
    if (PORTAL && !r.mt) return 'Tài khoản này chưa nối với Mentor nào. Bạn nhờ người quản lý chọn ở trang Nhân viên.';
    cat(Object.assign({ md: 0 }, r)); const cong = PORTAL || vt() === 'mentor'; /* Leader Mentor thì có trang ở đây */ ls(cong ? MPKEY : KEY, r.key); if (!cong) ls('itts-mq-cfgsent', null); return ''; };
  /* Tự đổi mật khẩu. Máy này nhận khóa mới, máy khác đang mở tài khoản này tự thoát */
  const doiMk = (b, loi0) => { const f = { cu: '', moi: '', moi2: '', by: (T && T.ten) || ls('itts-adm-ten') || 'Quản trị' }, o = H().o; return H().hop('Đổi mật khẩu', () => `${o(f, 'cu', 'Mật khẩu đang dùng', 'type="password" autocomplete="current-password"')}${o(f, 'moi', 'Mật khẩu mới', 'type="password" autocomplete="new-password" maxlength="60"', 'Ít nhất 8 ký tự')}${o(f, 'moi2', 'Nhập lại mật khẩu mới', 'type="password" autocomplete="new-password" maxlength="60"')}<p class="qtr-hint">Các máy khác đang mở tài khoản này phải đăng nhập lại.</p>`, 'Đổi mật khẩu', f,
    (v) => (!v.cu ? 'Bạn nhập mật khẩu đang dùng.' : v.moi.length < 8 ? 'Mật khẩu mới cần ít nhất 8 ký tự.' : v.moi !== v.moi2 ? 'Hai lần nhập mật khẩu mới chưa giống nhau.' : v.moi === v.cu ? LOI.nhu : ''), loi0)
    .then((v) => v && A.busyBtn(doiGui(v), b).then((l) => { if (l) setTimeout(() => doiMk(document.querySelector('#qtr-content [data-nv=doimk]') || b, l), 300); /* sai thì mở lại hộp, ghi rõ vì sao */ })); };
  const doiGui = async (v) => { const t = await send('toi'); if (!t.ok) return errText(t.error); const r = await send('doimk', await A.auth.bamDoi(t.dn, v.cu, v.moi)); if (!r.ok) return r.error === 'pass' ? 'Mật khẩu đang dùng chưa đúng.' : errText(r.error);
    ls(PORTAL ? MPKEY : KEY, r.key); T = Object.assign({}, T, { md: 0 }); ls(NK, JSON.stringify(T)); A.toast('Đã đổi mật khẩu.', 'ok'); if (U()) U().rerender(); return ''; };
  const ra = () => { if (/^nv1\./.test(ls(KEY))) ls(KEY, null); if (!/^nv1\./.test(ls(MPKEY))) ls(NK, null); T = null; };
  /* Mở trang bằng khóa đang nhớ: hỏi lại chức danh, đổi thì vẽ lại; bị khóa hay đổi mật khẩu thì về màn đăng nhập */
  if (T && !PORTAL) setTimeout(() => { if (!A.auth || !A.auth.isAdmin) return; send('toi').then((r) => { if (r.ok) { const cu = vt(); cat(r); if (vt() !== cu && U()) U().rerender(); } else if (r.error === 'key' || r.error === 'quyen') { ra(); try { sessionStorage.setItem('itts-ad-doi', '1'); } catch (e) { /* bỏ qua */ } A.auth.logout(); } }); }, 0);

  /* ---------- Trang Nhân viên ---------- */
  const X = { ds: null, doi: [], lon: 0, toi: '', err: '', busy: false, at: 0, khoa: false }, on = (id) => (U() ? U().route() : '') === id, ve = (id) => { if (on(id)) U().rerender(); };
  const tai = () => { if (!ls(KEY)) return Promise.resolve(); X.busy = true; X.err = ''; return send('ds').then((r) => { X.busy = false; X.at = Date.now(); if (r.ok) Object.assign(X, { ds: (r.ds || []).map((x) => Object.assign({}, x, { sdt: tenDn(x.sdt) })), doi: r.doi, lon: r.lon, toi: r.toi }); else X.err = r.error || 'net'; ve('nhanvien'); }); };
  const mo = () => { if (ls(KEY) && !X.busy && X.err !== 'key' && (!X.ds ? !X.err : Date.now() - X.at > 60000)) tai(); };
  const chuc = (r) => r.vt + (r.ld ? '+' : ''), CAP = (k) => (k === 'director' ? 3 : k === 'admin' ? 2 : /\+$/.test(k) ? 1 : 0), nhom = (k) => { const g = k.replace('+', ''); return g === 'teacher' ? 'mentor' : g; };
  const duocSua = (r) => (X.lon || !CAP(chuc(r))) && r.id !== X.toi;
  /* Quản lý được người chức danh k: cấp trên, là leader thì cùng nhóm (cùng luật với quanDuoc ở máy chủ) */
  const quanLy = (k, tru) => (k === 'sponsorship+' ? [] : (X.ds || []).filter((q) => q.on && q.id !== tru && q.vt !== 'sponsorship' && CAP(chuc(q)) > CAP(k) && (CAP(chuc(q)) > 1 || nhom(chuc(q)) === nhom(k))));
  const NHOM = [['sales', 'Nhóm tư vấn'], ['sponsorship', 'Nhóm tài trợ'], ['mentor', 'Nhóm Mentor, giáo viên'], ['marketing', 'Nhóm Marketing']];
  /* Cây: ban giám đốc, Admin, rồi từng nhóm; trong nhóm ai có người quản lý cùng nhóm thì nằm dưới người đó */
  const cay = () => { const D = (X.ds || []).filter((r) => X.khoa || r.on), con = (L, id) => L.filter((r) => (L.some((q) => q.id === r.ql) ? r.ql : '') === id).sort((a, b) => CAP(chuc(b)) - CAP(chuc(a))).map((r) => ({ r, con: con(L, r.id) }));
    return [['director', 'Ban giám đốc'], ['admin', 'Admin']].concat(NHOM).map(([k, t]) => ({ k, t, L: con(D.filter((r) => nhom(chuc(r)) === k), '') })); };
  const chon = (n, L, v, a) => `<select class="qtr-in" data-hvi="${n}" ${a || ''}>${L.map(([k, t]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  /* Phần đổi theo chức danh đang chọn */
  const theo = (f) => { const d = (A.NHAN_SU || {})[f.k] || {}, Q2 = quanLy(f.k, f.id), M = X.doi.filter((m) => m.id === f.mt || !(X.ds || []).some((r) => r.mt === m.id)); if (!Q2.some((q) => q.id === f.ql)) f.ql = ''; if (!/^(mentor|teacher)/.test(f.k)) f.mt = '';
    return `<p class="qtr-hint">${esc(d.mo || '')} ${esc((d.duoc || []).join('. '))}.</p>${f.k === 'director' || f.k === 'sponsorship+' ? '' : `<label class="qtr-f"><span>Người quản lý</span>${chon('ql', [['', 'Chưa chọn']].concat(Q2.map((q) => [q.id, `${q.ten} (${ten(chuc(q))})`])), f.ql)}</label>`}
      ${/^(mentor|teacher)/.test(f.k) ? `<label class="qtr-f"><span>Mentor trong lịch trực</span>${chon('mt', [['', f.k === 'mentor' ? 'Chọn tên' : 'Không trực phòng Mentor']].concat(M.map((m) => [m.id, m.ten])), f.mt)}<small class="qtr-hint">${f.k === 'mentor' ? 'Người này vào Cổng Mentor bằng số điện thoại và mật khẩu của mình. Chưa có tên trong danh sách thì thêm ở mục Mentor, thẻ Tài khoản trước.' : 'Chọn thì người này vào Cổng Mentor bằng số điện thoại và mật khẩu của mình.'}</small></label>` : ''}`; };
  const linkVao = (k) => String(A.loc.root || U().appUrl || location.href.split(/admin(\.html)?([/#?]|$)/)[0]).replace(/index\.html$/, '') + (k === 'mentor' ? 'mentor' : 'admin') + (A.loc.root ? '' : '.html');
  const hopMk = (r0, k) => { const r = Object.assign({}, r0, { sdt: tenDn(r0.sdt) }), t = `Chào ${r.ten}, đây là tài khoản nhân viên The Tutors của bạn. Trang đăng nhập: ${linkVao(k)} . Tên đăng nhập: ${r.sdt}. Mật khẩu: ${r.mk} . Bạn giữ mật khẩu này cho riêng mình nhé.`;
    return A.dialog({ cls: 'dlg-sm', title: 'Mật khẩu đăng nhập', html: `<p>${esc(r.ten)}, ${esc(ten(k))}</p><p>Tên đăng nhập <b class="qtr-nowrap">${esc(r.sdt)}</b><br>Mật khẩu <b class="mono" style="font-size:20px">${esc(r.mk)}</b></p><p class="muted">Đóng hộp này là không xem lại được. Bạn gửi riêng cho đúng người.</p>`, ok: 'Chép tin nhắn', cancel: 'Đóng' }).then((y) => { if (y) (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => A.toast('Đã chép tin nhắn'), () => A.toast(t, { long: true })); }); };
  const guiLuu = (f, co) => send('luu', { id: f.id || '', ten: f.ten, phone: f.phone, vt: f.k.replace('+', ''), ld: /\+$/.test(f.k) ? 1 : 0, ql: f.ql, mt: f.mt, ngay: f.ngay, note: f.note, by: f.by, co: co ? 1 : 0 });
  const sua = (b, r, k0) => { const DS = Object.keys(A.NHAN_SU || {}).filter((k) => X.lon || !CAP(k)).filter((k) => !r || (r.vt === 'sponsorship') === (k === 'sponsorship+')), f = { id: r ? r.id : '', ten: r ? r.ten : '', phone: r ? r.sdt : '', k: r ? chuc(r) : k0 && DS.includes(k0) ? k0 : 'sales', ql: r ? r.ql : '', mt: r ? r.mt : '', ngay: r ? r.ngay : '', note: r ? r.note : '', by: String(ls('itts-adm-ten')).trim() }, o = H().o;
    const doi = (e) => { if (e.target.dataset && e.target.dataset.hvi === 'k') setTimeout(() => { const x = document.getElementById('nv-theo'); if (x) x.innerHTML = theo(f); }, 0); };
    document.addEventListener('change', doi);
    return H().hop(r ? 'Sửa ' + r.ten : 'Thêm nhân viên', () => `${o(f, 'ten', 'Họ và tên', 'maxlength="80" autocomplete="off"')}${r ? '' : o(f, 'phone', 'Số điện thoại', 'type="tel" inputmode="numeric" maxlength="15" autocomplete="off"', 'Dùng để đăng nhập')}
      <label class="qtr-f"><span>Chức danh</span>${chon('k', DS.map((k) => [k, ten(k)]), f.k)}</label><div id="nv-theo" class="grid gap-3">${theo(f)}</div>
      <div class="hv-hai">${o(f, 'ngay', 'Ngày vào làm', 'type="date"')}${o(f, 'note', 'Ghi chú', 'maxlength="300"')}</div>${H().ten(f)}`, r ? 'Lưu' : 'Thêm', f, (v) => (!v.ten ? 'Bạn nhập họ và tên.' : !r && !so(v.phone) ? 'Số điện thoại cần đủ 10 số, bắt đầu bằng 0.' : v.k === 'mentor' && !v.mt ? LOI.canmt : ''))
      .then((v) => { document.removeEventListener('change', doi); if (!v) return; v.phone = so(v.phone) || v.phone;
        const di = (co) => guiLuu(v, co).then((x) => { if (x.error === 'co') return A.dialog({ cls: 'dlg-sm', title: 'Số này đã có tài khoản học viên', html: `<p>Tài khoản của <b>${esc(x.ten || 'người chưa ghi tên')}</b>. Nếu đúng là người này, app nối chức danh vào tài khoản đó. Khóa học và tiến độ của họ giữ nguyên. Họ sẽ dùng một mật khẩu cho cả hai nơi.</p>`, ok: 'Đúng người, thêm', cancel: 'Thôi' }).then((y) => (y ? di(true) : 0));
          if (!x.ok) { A.toast(errText(x.error), { type: 'warn', long: true }); return 0; } U().log((r ? 'Sửa' : 'Thêm') + ' nhân viên ' + v.ten + ', ' + ten(v.k)); A.toast(r ? 'Đã lưu.' : 'Đã thêm nhân viên.', 'ok'); return tai().then(() => (x.mk ? hopMk(x, v.k) : 0)); });
        return A.busyBtn(di(false), b); }); };
  const khoa = (b, r) => A.dialog({ cls: 'dlg-sm', title: r.on ? `Khóa ${esc(r.ten)}?` : `Mở khóa ${esc(r.ten)}?`, html: `<p class="muted">${r.on ? 'Người này bị thoát khỏi trang quản trị và Cổng Mentor ngay. Việc đã làm vẫn còn trong lịch sử. Tài khoản học viên của họ, nếu có, không đổi.' : 'Người này đăng nhập lại được bằng mật khẩu cũ.'}</p>`, ok: r.on ? 'Khóa' : 'Mở khóa', cancel: 'Thôi' })
    .then((y) => y && A.busyBtn(send('khoa', { id: r.id, mo: r.on ? 0 : 1, by: ls('itts-adm-ten') }).then((x) => { if (!x.ok) return A.toast(errText(x.error), { type: 'warn' }); U().log((r.on ? 'Khóa' : 'Mở khóa') + ' nhân viên ' + r.ten); A.toast(r.on ? 'Đã khóa.' : 'Đã mở khóa.', 'ok'); return tai(); }), b));
  const matKhau = (b, r) => A.dialog({ cls: 'dlg-sm', title: 'Cấp mật khẩu mới?', html: `<p class="muted">${esc(r.ten)} bị thoát khỏi các máy đang mở và phải đăng nhập lại bằng mật khẩu mới. Đăng nhập xong thì mật khẩu cũ hết dùng, kể cả ở app học viên nếu họ có học.</p>`, ok: 'Cấp mật khẩu', cancel: 'Thôi' })
    .then((y) => y && A.busyBtn(send('mk', { id: r.id, by: ls('itts-adm-ten') }).then((x) => { if (!x.ok) return A.toast(errText(x.error), { type: 'warn' }); U().log('Cấp mật khẩu mới cho nhân viên ' + r.ten); return hopMk(x, chuc(r)); }), b));

  /* ---------- Chính sách chờ duyệt ---------- */
  const C = { ds: null, err: '', busy: false, at: 0 };
  const taiCho = () => { if (!ls(KEY)) return Promise.resolve(); C.busy = true; C.err = ''; return send('cho').then((r) => { C.busy = false; C.at = Date.now(); if (r.ok) C.ds = r.ds; else C.err = r.error || 'net'; ve('choduyet'); if (U() && U().navRedraw && !on('choduyet')) U().navRedraw(); }); };
  const moCho = () => { if (ls(KEY) && !C.busy && C.err !== 'key' && (!C.ds ? !C.err : Date.now() - C.at > 60000)) taiCho(); };
  const duyetDuoc = () => !han(), choN = () => (duyetDuoc() ? (C.ds || []).filter((r) => r.st === 'pending').length : 0);
  /* Chỗ khác nhau giữa bản đang chạy và bản xin duyệt: [đường tới ô, trước, sau] */
  const laO = (v) => v === null || typeof v !== 'object', chuO = (v) => (v === true ? 'Bật' : v === false ? 'Tắt' : v == null || v === '' ? 'Để trống' : typeof v === 'number' ? A.num1 && v % 1 ? A.num1(v) : v.toLocaleString('vi-VN') : String(v));
  const goiTen = (v, i) => (v && typeof v === 'object' && (v.name || v.title || v.label || v.code || v.id)) || 'Dòng ' + (+i + 1);
  const khac = (k, cu, moi) => { const R = [], di = (p, dg, a, b) => { if (JSON.stringify(a) === JSON.stringify(b)) return; if ((laO(a) || a === undefined) && (laO(b) || b === undefined)) return R.push([dg, chuO(a), chuO(b)]);
      if (a === undefined || b === undefined || laO(a) || laO(b) || (Array.isArray(b) && b.every(laO))) return R.push([dg, a === undefined ? 'Chưa có' : gon(k, p, a), b === undefined ? 'Bỏ' : gon(k, p, b)]);
      [...new Set(Object.keys(a).concat(Object.keys(b)))].forEach((i) => di(p.concat(Array.isArray(b) ? +i : i), dg.concat(Array.isArray(b) ? String(goiTen(b[i] || a[i], i)) : A.qtr.fieldLabel(k, p, i)), a[i], b[i])); };
    di([], [], cu, moi); return R.map(([d, a, b]) => [d.map((x) => A.qtr.splitLabel(x).name).join(' › '), a, b]); };
  const gon = (k, p, v) => (laO(v) ? chuO(v) : Array.isArray(v) ? v.map((x) => (laO(x) ? chuO(x) : Array.isArray(x) ? x.map(chuO).join(': ') : goiTen(x, 0))).join(', ') || 'Trống' : Object.keys(v).filter((i) => laO(v[i]) && v[i] !== '').map((i) => `${A.qtr.splitLabel(A.qtr.fieldLabel(k, p, i)).name}: ${chuO(v[i])}`).join(', '));
  /* Bản xuất bản cũ thiếu ô mới: tự điền như trang sửa đang hiện, kẻo bảng so sánh liệt kê cả ô không ai đổi. Gửi lên máy chủ vẫn là bản thô, máy chủ so với bản đang chạy */
  const dayDu = (k, v) => { const mv = (A.CONTENT_PUBLISHED || {})._mv; return A.contentFill && v && typeof v === 'object' ? A.contentFill(k, JSON.parse(JSON.stringify(v)), A.qtr.DEF[k], mv && mv[k]) : v; };
  const xem = (r) => (r.data ? Object.keys(r.data.moi).map((k) => [A.qtr.KEY_NAME[k] || (A.qtr.SEC[k] || {}).name || k, khac(k, dayDu(k, r.data.cu[k]), r.data.moi[k])]) : []);
  const pubTho = (k) => { const P = A.CONTENT_PUBLISHED || {}; return k in P ? P[k] : A.CONTENT_DEFAULTS[k]; };
  /* Leader bấm Gửi duyệt ở trang ưu đãi (admin.js save()): gửi phần vừa sửa rồi trả ô về như đang chạy */
  const guiDuyet = (dk, hoanTac) => { const F = soan() || [], K = dk.filter((k) => F.includes(k)); if (!K.length) { A.toast(LOI.quyen, { type: 'warn' }); return Promise.resolve(); }
    const cu = {}, moi = {}, doi = []; K.forEach((k) => { cu[k] = pubTho(k); moi[k] = U().W[k]; const D = khac(k, dayDu(k, cu[k]), moi[k]); doi.push(`${(A.qtr.SEC[k] || {}).name || k}: ${D.slice(0, 3).map(([d, , b]) => `${d} ${b}`).join('; ')}${D.length > 3 ? ` và ${D.length - 3} chỗ khác` : ''}`); });
    return A.dialog({ cls: 'dlg-sm', title: 'Gửi duyệt?', html: `<p>${doi.map(esc).join('<br>')}</p><p class="muted">Giám đốc hoặc Admin duyệt thì học viên mới thấy. Bản đang chạy giữ nguyên tới lúc đó. Bạn còn bản nào của mục này đang chờ thì bản mới thay bản cũ.</p>`, ok: 'Gửi duyệt', cancel: 'Sửa tiếp' }).then((y) => { if (!y) return;
      return send('gui', { ten: doi.join('. ').slice(0, 390), cu: JSON.stringify(cu), moi: JSON.stringify(moi) }).then((r) => { if (!r.ok) return A.toast(errText(r.error), { type: 'warn', long: true }); hoanTac(K); C.at = 0; C.ds = null; A.toast('Đã gửi duyệt.', 'ok'); setTimeout(() => { A.loc.hash = U().secHref('choduyet'); }, 200); /* đợi hộp vừa đóng gỡ xong mục đệm lịch sử, sớm hơn thì bị lùi lại trang cũ */ }); }); };
  const duyet = (b, r, ok) => { const f = { ly: '', by: String(ls('itts-adm-ten')).trim() }, lech = ok && r.data ? Object.keys(r.data.moi).filter((k) => JSON.stringify(pubTho(k)) !== JSON.stringify(r.data.cu[k])) : [];
    const nhap = ok && r.data ? Object.keys(r.data.moi).filter((k) => U().isDraft(k) || JSON.stringify(U().W[k]) !== JSON.stringify(A.qtr.base(k))) : [];
    if (nhap.length && !window.ITTS_MAY_CHU) return A.dialog({ cls: 'dlg-sm', title: 'Máy này còn bản nháp chưa xuất bản', html: `<p class="muted">Bạn đang sửa dở ${nhap.map((k) => esc((A.qtr.SEC[k] || {}).name || k)).join(', ')}. Bạn xuất bản hoặc hoàn tác bản nháp đó trước, rồi duyệt yêu cầu này.</p>`, ok: 'Mở trang Xuất bản', cancel: 'Đóng' }).then((y) => { if (y) A.loc.hash = U().secHref('publish'); });
    if (lech.length && window.ITTS_MAY_CHU) return A.dialog({ cls: 'dlg-sm', title: 'Chưa duyệt được', html: `<p class="muted">${esc(LOI.doi)}</p>`, ok: 'Từ chối', cancel: 'Đóng' }).then((y) => { if (y) duyet(b, r, false); });
    return H().hop(ok ? 'Duyệt chính sách?' : 'Từ chối?', () => `<p>${esc(r.t)}</p>${ok ? `<p class="qtr-hint">${r.loai === 'sponsorship' ? 'Chính sách chạy ngay sau khi duyệt.' : window.ITTS_MAY_CHU ? 'Học viên thấy ưu đãi này ngay sau khi duyệt.' : 'Duyệt xong bạn bấm Xuất bản thì học viên mới thấy.'}</p>${lech.length ? '<p class="mq-err">Mục này đã đổi sau lúc soạn. Duyệt sẽ thay bản đang chạy bằng bản này.</p>' : ''}` : H().o(f, 'ly', 'Lý do (người soạn đọc được)', 'maxlength="300"')}${H().ten(f)}`, ok ? 'Duyệt' : 'Từ chối', f, (v) => (ok || v.ly ? '' : 'Bạn ghi lý do để người soạn biết sửa gì.'))
      .then((v) => v && A.busyBtn(send('duyet', { id: r.id, ok: ok ? 1 : 0, ly: v.ly, by: v.by }).then((x) => { if (!x.ok) { A.toast(errText(x.error), { type: 'warn', long: true }); return taiCho(); } U().log((ok ? 'Duyệt: ' : 'Từ chối: ') + r.t);
        if (ok && r.data) { if (x.xb) { A.toast('Đã duyệt, học viên thấy ngay.', 'ok'); return setTimeout(() => location.reload(), 1200); }
          Object.keys(r.data.moi).forEach((k) => { U().W[k] = JSON.parse(JSON.stringify(r.data.moi[k])); }); if (U().saveKeys(Object.keys(r.data.moi)) < 0) return taiCho(); C.ds = null; C.at = 0;
          return A.dialog({ cls: 'dlg-sm', title: 'Đã duyệt, còn một bước', html: '<p class="muted">Bản được duyệt đang nằm ở bản nháp. Bạn bấm Xuất bản thì học viên mới thấy.</p>', ok: 'Mở trang Xuất bản', cancel: 'Để sau' }).then((y) => { if (y) A.loc.hash = U().secHref('publish'); else taiCho(); }); }
        A.toast(ok ? 'Đã duyệt.' : 'Đã từ chối.', 'ok'); return taiCho(); }), b)); };
  const rut = (b, r) => A.dialog({ cls: 'dlg-sm', title: 'Rút lại yêu cầu?', html: `<p class="muted">${esc(r.t)}</p>`, ok: 'Rút lại', cancel: 'Thôi' }).then((y) => y && A.busyBtn(send('rut', { id: r.id }).then((x) => { A.toast(x.ok ? 'Đã rút lại.' : errText(x.error), x.ok ? 'ok' : { type: 'warn' }); return taiCho(); }), b));

  /* ---------- Chia học viên cho tư vấn viên (trang Học viên) ---------- */
  const S = { ds: null, busy: false }, chiaDuoc = () => !han() || vt() === 'sales+';
  const moSale = () => { if (S.ds || S.busy || !ls(KEY) || !chiaDuoc()) return; S.busy = true; send('sale').then((r) => { S.busy = false; S.ds = r.ok ? r.ds : []; if (r.ok && r.ds.length && /^hocvien/.test(U().route())) U().rerender(); }); };
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || !('nvtv' in t.dataset)) return; const h = H().X, sdt = h.sdt, cu = (h.hv || {}).tv || '', moi = t.value; t.disabled = true;
    send('chia', { phone: sdt, tv: moi }).then((r) => { t.disabled = false; if (!r.ok) { t.value = cu; return A.toast(errText(r.error), { type: 'warn' }); } if (h.hv && h.sdt === sdt) h.hv.tv = moi; h.at = 0; const n = (S.ds || []).find((x) => x.id === moi); U().log(`Học viên ${sdt}: ${n ? 'giao cho ' + n.ten : 'bỏ người phụ trách'}`); A.toast(n ? `Đã giao cho ${n.ten}.` : 'Đã bỏ người phụ trách.', 'ok'); }); });

  A.nvQt = { TRANG, GIAM, X, C, S, NHOM, get toi() { return T; }, vt, ten, han, menu, duoc, dau, soan, so, soDn, tenDn, vao, doiMk, coTk: () => !!T, macDinh: () => !!(T && T.md), ra, send, errText, key: () => ls(KEY), mo, cay, chuc, duocSua, moCho, choN, duyetDuoc, xem, guiDuyet, moSale, chiaDuoc, linkVao, taiCho };
  if (PORTAL) return;
  A.admPages = Object.assign(A.admPages || {}, { nhanvien: () => A.qtrMan.nhanVien(), nvquyen: () => A.qtrMan.nhanVienQuyen(), choduyet: () => A.qtrMan.choDuyet() });
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-nv]'); if (!b) return; e.preventDefault(); const k = b.dataset.nv, r = (X.ds || []).find((x) => x.id === b.dataset.id), q = (C.ds || []).find((x) => x.id === b.dataset.id);
    if (k === 'doimk') doiMk(b); else if (k === 'tai') A.busyBtn(on('choduyet') ? taiCho() : tai(), b); else if (k === 'them') sua(b, null, b.dataset.k); else if (k === 'sua' && r) sua(b, r); else if (k === 'khoa' && r) khoa(b, r); else if (k === 'mk' && r) matKhau(b, r);
    else if (k === 'hien') { X.khoa = !X.khoa; ve('nhanvien'); } else if (k === 'duyet' && q) duyet(b, q, true); else if (k === 'tuchoi' && q) duyet(b, q, false); else if (k === 'rut' && q) rut(b, q); });
  if (ls(KEY)) setTimeout(() => { if (A.auth && A.auth.isAdmin && duyetDuoc()) moCho(); }, 2000); /* số đỏ ở menu */
})(window.App);
