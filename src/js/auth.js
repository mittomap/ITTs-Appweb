/* Đăng nhập (bản demo, anh chốt 18/12/2026). Chưa có máy chủ: tài khoản, phiên, dữ liệu học viên đều nằm trên máy này.
   - Khách (chưa đăng nhập): app hiện như người lạ (trang chủ khách: Bạn thi gì?, học thử, các gói), không có tài khoản mẫu, không có nút Quản trị.
   - Học thử (anh 31/12/2026: "tài khoản demo chuyển sang link /hoc-thu cho an toàn"): tài khoản mẫu 'thu' chỉ vào từ trang #/hoc-thu, không có tên đăng nhập, mật khẩu.
     Bốn học viên mẫu (A.auth.tryAi: vstep, aptis, ca-hai, moi; dữ liệu ở demo.js). Mọi thứ người thử làm nằm trong sessionStorage của đúng tab đó: hai người, hai tab không thấy nhau,
     không ghi gì vào dữ liệu của tài khoản thật hay bản nháp quản trị trên máy, không gửi gì lên máy chủ; đóng tab hoặc bấm Thoát là hết.
   - Phiên 'demo' cũ: hộp Đăng nhập không nhận nữa; chỉ còn cho máy kiểm tự động (navigator.webdriver).
   - admin: như học viên mẫu, thêm bánh răng Quản trị (trang quản trị, Sửa trực tiếp). Mật khẩu hỏi máy chủ, xem chú thích ở PASS.
   - Tạo tài khoản: họ tên, số điện thoại, mật khẩu; lưu trên máy (localStorage 'itts-accounts'). Tạo xong thì tiến độ học thử của khách chuyển sang tài khoản.
   Phiên theo TỪNG TAB (sessionStorage 'itts-login'), nên mở admin ở tab này, demo ở tab kia được. Tab mới mở lấy phiên đăng nhập gần nhất ('itts-login-last').
   Dữ liệu học viên tách theo người: khóa của học viên (USER bên dưới) được thêm đuôi ~khach / ~u<mã> khi không phải admin,
   nên khách và tài khoản mới không thấy dữ liệu mẫu. admin dùng khóa gốc (dữ liệu cũ trên máy giữ nguyên).
   Khi có máy chủ (docs/04 mục 2, 5): thay cả file này bằng đăng nhập thật (số điện thoại + OTP), dữ liệu lưu theo tài khoản trên máy chủ. */
(function (A) {
  const SK = 'itts-login', LK = 'itts-login-last', AK = 'itts-accounts';
  const P = Storage.prototype, g0 = P.getItem, s0 = P.setItem, r0 = P.removeItem;
  let L = null, SS = null; try { L = window.localStorage; SS = window.sessionStorage; } catch (e) { /* trình duyệt chặn bộ nhớ */ }
  const lg = (k) => { try { return g0.call(L, k); } catch (e) { return null; } };
  const ls = (k, v) => { try { s0.call(L, k, v); } catch (e) { /* đầy */ } };
  const lr = (k) => { try { r0.call(L, k); } catch (e) { /* bỏ qua */ } };
  const sg = (k) => { try { return g0.call(SS, k); } catch (e) { return null; } };
  const sset = (k, v) => { try { s0.call(SS, k, v); } catch (e) { /* bỏ qua */ } };
  /* Quản trị (anh 03/01/2027): tài khoản thật trên máy chủ, tên đăng nhập admin, mật khẩu ban đầu admin, đổi được trong trang quản trị (scripts/apps-script/nv.gs, next/lib/may-chu/nhan-vien.ts). Máy chủ giữ tên admin bằng số giữ chỗ QT.
     Chỉ hai nơi nhận admin / admin mà không hỏi máy chủ, và cả hai không đọc được dữ liệu học viên: bản xem nhanh trên claude.ai (không gọi được máy chủ) và máy chạy bài kiểm, máy chụp ảnh (bài kiểm chính cái cửa thì đặt sessionStorage 'itts-ad-cua') */
  const PASS = 'admin', QT = '0000000000', OK = 'itts-ad-ok'; /* OK: lần cuối máy này đăng nhập quản trị */
  const xemNhanh = () => !!window.ITTS_PREVIEW_URL || /(^|\.)claude(usercontent)?\.(ai|com)$/.test(location.hostname) || !(A.afi && A.afi.api && A.afi.api());
  const bamNv = async (phone, pw) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`itts-tk|${phone}|${pw}`)))].map((x) => x.toString(16).padStart(2, '0')).join('');
  const may = () => !!navigator.webdriver && sg('itts-ad-cua') !== '1';
  const BUILTIN = { demo: { id: 'demo', name: 'Học viên mẫu', role: 'student' }, admin: { id: 'admin', name: 'Quản trị', role: 'admin' },
    /* Học thử (22/12/2026, 31/12/2026): học viên mẫu, dữ liệu chỉ trong tab, không đăng nhập bằng mật khẩu, không nhớ sang tab mới */
    thu: { id: 'thu', name: 'Bạn học thử', role: 'student', trial: true } };
  const accounts = () => { try { const v = JSON.parse(lg(AK) || '[]'); return Array.isArray(v) ? v.filter((x) => x && x.id) : []; } catch (e) { return []; } };
  const digits = (s) => String(s || '').replace(/\D/g, '');
  /* Không lưu mật khẩu trần (vẫn chỉ là bản demo, không phải bảo mật thật) */
  const hash = (s) => { let h = 5381; for (const ch of String(s)) h = ((h << 5) + h + ch.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
  const find = (id) => BUILTIN[id] || accounts().find((a) => a.id === id) || null;

  /* Trình duyệt tự động (Playwright: smoke test, web giới thiệu chụp ảnh app) chưa chọn phiên thì vào sẵn admin (học viên mẫu + nút Quản trị; web giới thiệu ẩn nút này khi chụp),
     để các kịch bản cũ vẫn thấy học viên mẫu. Muốn thử như khách: đặt sessionStorage 'itts-login' = '' trước khi mở trang. */
  /* Phiên demo cũ (đăng nhập demo / 12345 trước 31/12/2026) trên máy người thật: thành khách */
  if (!navigator.webdriver) { if (lg(LK) === 'demo') lr(LK); if (sg(SK) === 'demo') sset(SK, ''); }
  let who = sg(SK); if (who == null) who = lg(LK); if (who == null && navigator.webdriver && !/\.edu\.vn$/.test(location.hostname)) who = 'admin'; /* chỉ cho máy kiểm; trên tên miền chính thì máy của Google và mọi máy quét đều là khách */ who = who || '';
  if (who && !find(who)) who = '';
  const ghe = who === 'thu' && window.ITTS_ADMIN; /* chỉ ghé qua: giữ phiên học thử của tab, bấm Quay lại vẫn xem tiếp được */ if (ghe) who = sg('itts-thu-truoc') || ''; /* trang quản trị, Cổng Mentor mở trong tab đang học thử: học thử không vào được đây */
  const THU = who === 'thu';
  if (!ghe) sset(SK, who);
  /* Trang quản trị, Cổng Mentor: không tách dữ liệu theo học viên */
  const sample = who === 'demo' || who === 'admin' || who === 'thu';
  const NS = window.ITTS_ADMIN ? '' : who === 'thu' ? '~thu' : sample ? '' : who ? '~u' + who : '~khach';
  /* Dữ liệu riêng của từng học viên (tiến độ, đơn, bài thi dở, đăng ký thi, Hỏi Mentor, tour đã xem...) */
  const USER = /^itts-(app-v1|mock-|exam-|wb-|mq-(uid|key|remote|mynote|lost|draft|cid|by|dock|consent)|mqd|mentor-q|tutor-draft|reports|report-draft|tour-state|tour-seen|hints-seen|consults|vocab|write-lv|mk|courses-goal|goal|pace-cur|demo-who|afi-dev|ord-wait|gtry|gf-used|co-chu$|phong$)/;
  let roi = false;
  const key = (k) => (NS && typeof k === 'string' && USER.test(k) && k.indexOf('~') < 0 ? k + NS : k);
  /* Đơn chờ xác nhận trước 22/12/2026 nằm chung cho cả máy: chuyển về đúng người đặt (số điện thoại trên đơn), để trung tâm nhận tiền là app của người đó vẫn tự mở khóa */
  if (NS && who && lg('itts-ord-wait')) try {
    const cu = JSON.parse(lg('itts-ord-wait')), sdt = digits((find(who) || {}).phone || who), toi = (w) => { const p = digits(w && w.snap && w.snap.buyer && w.snap.buyer.phone); return !p || p === sdt; }, da = JSON.parse(lg('itts-ord-wait' + NS) || '[]'), nhan = cu.filter(toi);
    if (nhan.length) { ls('itts-ord-wait' + NS, JSON.stringify(da.concat(nhan))); const con = cu.filter((w) => !toi(w)); if (con.length) ls('itts-ord-wait', JSON.stringify(con)); else lr('itts-ord-wait'); }
  } catch (e) { /* dữ liệu cũ hỏng: bỏ qua */ }
  /* sessionStorage: chỉ bài Luyện tập đang làm dở (itts-exam-<đề>) tách theo người, để người đăng nhập sau trên cùng tab không thấy đáp án của người trước */
  const mine = (st, k) => st === L || (st === SS && /^itts-exam-/.test(k));
  A.thuGui = () => { if (!THU) return false; if (A.toast) A.toast(A.uiTx('tryKhongGui'), { type: 'info', long: true, key: 'thu-gui' }); return true; }; /* chỗ nào trong app định gửi đi: hỏi hàm này trước, đang học thử thì báo thật là không gửi */
  if (THU && L) {
    /* Học thử: mọi khóa của app đọc, ghi trong bộ nhớ tạm của tab (tiền tố O). Khóa chung của máy (cỡ chữ, bản nháp quản trị...) đọc được bản gốc, sửa thì chỉ sửa bản của tab */
    const O = 'itts-thu|', GO = '\u0000', own = (k) => typeof k === 'string' && /^itts-/.test(k);
    P.getItem = function (k) { if (this !== L || !own(k)) return g0.call(this, mine(this, k) ? key(k) : k); const v = g0.call(SS, O + k); return v === GO ? null : v != null ? v : USER.test(k) || /~/.test(k) ? null : g0.call(L, k); };
    P.setItem = function (k, v) { if (this !== L || !own(k)) return s0.call(this, mine(this, k) ? key(k) : k, v); if (!roi) s0.call(SS, O + k, v); /* đã thoát: không ghi lại dữ liệu vừa xóa trong lúc trang đang tải lại */ };
    P.removeItem = function (k) { if (this !== L || !own(k)) return r0.call(this, mine(this, k) ? key(k) : k); if (!roi) s0.call(SS, O + k, GO); };
    /* Không gửi gì lên máy chủ: chỉ còn tải file tĩnh. Từng tính năng đã tự tắt phần gọi máy chủ; đây là lớp chặn cuối cho mọi lệnh gọi */
    const f0 = window.fetch;
    if (f0) window.fetch = function (u, o) { const url = String((u && u.url) || u || ''), m = String((o && o.method) || (u && u.method) || 'GET').toUpperCase(); return m !== 'GET' || /[?&]action=|\/api\//.test(url) ? Promise.reject(new TypeError('hoc-thu')) : f0.apply(this, arguments); };
    const X = window.XMLHttpRequest && XMLHttpRequest.prototype, x0 = X && X.open; if (x0) X.open = function (m, u) { if (String(m).toUpperCase() !== 'GET' || /[?&]action=|\/api\//.test(String(u))) throw new TypeError('hoc-thu'); return x0.apply(this, arguments); };
    if (navigator.sendBeacon) navigator.sendBeacon = () => false;
  } else if (NS && L) {
    P.getItem = function (k) { return g0.call(this, mine(this, k) ? key(k) : k); };
    P.setItem = function (k, v) { return s0.call(this, mine(this, k) ? key(k) : k, v); };
    P.removeItem = function (k) { return r0.call(this, mine(this, k) ? key(k) : k); };
  }

  /* Cỡ chữ, phông (co-chu.js, phong.js): lựa chọn của người đang đăng nhập; chưa chọn thì theo lựa chọn của khách trên máy. Khóa gốc là của tài khoản mẫu, trang quản trị, không lẫn sang học viên */
  const chon = (k) => [k + NS, window.ITTS_ADMIN ? '' : k + '~khach'].map((x) => (x ? lg(x) : null)).find((v) => v != null) || '';

  /* Chuyển tiến độ học thử của khách sang tài khoản vừa tạo / vừa đăng nhập (không chuyển sang demo, admin) */
  const moveGuest = (id) => {
    if (!L) return;
    const to = '~u' + id, keys = []; for (let i = 0; i < L.length; i++) { const k = L.key(i); if (k && /~khach$/.test(k)) keys.push(k); }
    keys.forEach((k) => {
      const base = k.slice(0, -6), dst = base + to, v = lg(k); if (v == null) return;
      if (/^itts-(co-chu|phong)$/.test(base)) return; /* cỡ chữ, phông: máy vẫn nhớ cho khách. Tài khoản chưa chọn thì dong-bo.js nhận sau khi hỏi máy chủ; chép ở đây là đè lựa chọn đã có trên máy chủ */
      if (base === 'itts-app-v1' && lg(dst)) {
        try { const a = JSON.parse(v), b = JSON.parse(lg(dst)); b.lessons = Object.assign({}, a.lessons || {}, b.lessons || {}); b.tests = (b.tests || []).concat(a.tests || []).slice(0, 50); const pa = a.profile || {}, pb = (b.profile = b.profile || {}); if (a.gExam) b.gExam = a.gExam; if (pa.goals) pb.goals = Object.assign({}, pb.goals, pa.goals); if (a.plan && a.plan.mins) b.plan = Object.assign({}, b.plan, { mins: a.plan.mins }); if (pa.examDate) { const e = pa.examOf; if (e && pb.examOf && pb.examOf !== e) pb.examDates = Object.assign({}, pb.examDates, { [e]: pa.examDate }); else { pb.examDate = pa.examDate; if (e) pb.examOf = e; } } /* ngày của kỳ nào vào kỳ đó */ b.activity = b.activity || {}; Object.keys(a.activity || {}).forEach((d) => { b.activity[d] = (b.activity[d] || 0) + a.activity[d]; }); ls(dst, JSON.stringify(b)); } catch (e) { /* bỏ qua */ }
      } else if (lg(dst) == null || base === 'itts-goal') ls(dst, v); /* câu trả lời chọn lộ trình: lần trả lời lúc là khách mới hơn */
      lr(k);
    });
    /* Bài luyện khách đang làm dở trên tab này đi theo tài khoản mới */
    try { Object.keys(SS).filter((k) => /^itts-exam-.*~khach$/.test(k)).forEach((k) => { const to2 = k.slice(0, -6) + to; if (sg(to2) == null) sset(to2, sg(k)); r0.call(SS, k); }); } catch (e) { /* bỏ qua */ }
  };
  /* Đổi tài khoản là tải lại trang: về đầu trang trước, kẻo trình duyệt giữ chỗ cuộn cũ (bấm Xem thử ở cuối trang khách thì vào giữa trang chủ học viên) */
  try { if (sessionStorage.getItem('itts-top')) { sessionStorage.removeItem('itts-top'); history.scrollRestoration = 'manual'; } } catch (e) { /* bỏ qua */ }
  /* Mất mạng mà máy chưa cất trang (sw.js) thì tải lại chỉ ra trang trắng: giữ nguyên màn, báo một dòng, có mạng thì tự tải lại */
  const taiLai = () => { let sw = false; try { sw = !!(navigator.serviceWorker && navigator.serviceWorker.controller); } catch (e) { /* bỏ qua */ } if (navigator.onLine !== false || sw) return location.reload();
    if (A.toast) A.toast(A.uiTx ? A.uiTx('offWait') : 'Đang mất mạng. Có mạng lại là app tự vào tiếp.', { type: 'warn', sticky: true, key: 'off-wait' }); addEventListener('online', () => location.reload(), { once: true }); };
  /* Bỏ sạch dữ liệu học thử của tab (và bản cũ ghi trong localStorage trước 31/12/2026) */
  const tryClean = () => { try { Object.keys(SS).filter((k) => /^itts-thu\||~thu$/.test(k)).forEach((k) => r0.call(SS, k)); } catch (e) { /* bỏ qua */ } if (!L) return; const ks = []; for (let i = 0; i < L.length; i++) { const k = L.key(i); if (k && /~thu$/.test(k)) ks.push(k); } ks.forEach(lr); };
  const lenDau = () => { scrollTo(0, 0); sset('itts-top', 1); location.reload(); };
  const go = (id) => { if (THU || sg(SK) === 'thu') { tryClean(); ['itts-thu-truoc', 'itts-thu-ai', 'itts-thu-kem', 'itts-thu-cu'].forEach((k) => { try { r0.call(SS, k); } catch (e) { /* bỏ qua */ } }); } /* rời bản học thử: không mang dữ liệu mẫu theo */ sset(SK, id); if (id && !BUILTIN[id]) ls('itts-tk-vao', id); /* vừa đăng nhập tay: máy này được tính vào 3 thiết bị (dong-bo.js) */ if (id) ls(LK, id); else lr(LK); scrollTo(0, 0); try { sessionStorage.setItem('itts-top', 1); } catch (e) { /* bỏ qua */ }
    /* Đăng xuất (anh 23/12/2026: bấm xong "không thấy làm gì tiếp"): về trang chủ khách, báo một dòng; không ở lại trang cần đăng nhập (chỉ còn thẻ mời đăng nhập) */
    if (!id && !window.ITTS_ADMIN && A.loc && A.loc.link) { sset('itts-bye', '1'); const u = A.loc.link('#/'); let n = 0;
      /* Hộp thoại vừa đóng còn đang lùi mục đệm trong lịch sử (dialog.js): đợi xong mới chuyển trang, không thì lệnh lùi hủy lệnh chuyển và học viên kẹt ở trang cũ */
      const di = () => { let ov = false; try { ov = !!(history.state && history.state.ov); } catch (e) { /* bỏ qua */ } if (ov && n++ < 25) return setTimeout(di, 20); if (new URL(u).pathname !== location.pathname) return location.replace(u); A.loc.hash = '#/'; location.reload(); };
      return setTimeout(di, 30); }
    /* Trang quản trị cũng vậy: đăng xuất từ hộp thoại (còn thay đổi chưa lưu) thì đợi mục đệm lùi xong, không thì tải lại bị hủy, bấm xong vẫn thấy trang cũ */
    if (!id && window.ITTS_ADMIN) { let n = 0; const cho = () => { let ov = false; try { ov = !!(history.state && history.state.ov); } catch (e) { /* bỏ qua */ } if (ov && n++ < 25) return setTimeout(cho, 20); taiLai(); }; return setTimeout(cho, 30); }
    taiLai(); };

  /* Danh sách học viên gửi về (phản ánh, tư vấn, đăng ký thi) nằm theo từng tài khoản; trang quản trị đọc gộp mọi tài khoản trên máy, lưu thì trả về đúng chỗ */
  const bagKeys = (k) => { const o = []; for (let i = 0; L && i < L.length; i++) { const x = L.key(i); if (x === k || (x && x.indexOf(k + '~') === 0)) o.push(x); } return o; };
  const bagRead = (k) => { try { const v = JSON.parse(lg(k) || '[]'); return Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []; } catch (e) { return []; } };
  A.userBag = {
    all: (k) => (window.ITTS_ADMIN ? [].concat(...bagKeys(k).map((f) => bagRead(f).map((x) => Object.defineProperty(x, '_bag', { value: f, configurable: true })))).sort((a, b) => (+a.at || +a.date || Date.parse(a.date || a.at) || 0) - (+b.at || +b.date || Date.parse(b.date || b.at) || 0)) : bagRead(key(k))),
    save(k, list, max) { const cut = (v) => JSON.stringify(max ? v.slice(-max) : v); if (!window.ITTS_ADMIN) return s0.call(L, key(k), cut(list)); [...new Set(bagKeys(k).concat(k))].forEach((f) => { const v = list.filter((x) => (x._bag || k) === f); if (v.length || lg(f) != null) s0.call(L, f, cut(v)); }); }
  };
  /* Xóa các bộ nhớ học (từ vựng, bài thi dở...) của người đang đăng nhập; giữ tài khoản, đơn, Hỏi Mentor, hồ sơ thi */
  A.clearStudy = () => { const re = /^itts-(mock-|exam-(?!reg)|vocab|write-lv|pace-cur)/, mineOf = (k) => (NS ? k.slice(-NS.length) === NS : k.indexOf('~') < 0); [L, SS].forEach((st) => { const D = []; for (let i = 0; st && i < st.length; i++) { const k = st.key(i); if (re.test(k) && mineOf(k)) D.push(k); } D.forEach((k) => { try { r0.call(st, k); } catch (e) { /* bỏ qua */ } }); }); };

  /* Học viên mẫu ở trang Học thử: ai đang được xem. vstep, aptis, ca-hai, moi (vừa tạo tài khoản, chưa mua gì) */
  const AI = 'itts-thu-ai', AIS = ['vstep', 'aptis', 'ca-hai', 'moi'], ai = THU ? (AIS.includes(sg(AI)) ? sg(AI) : 'vstep') : '';
  /* Kỳ thi tài khoản mẫu đang sở hữu. Học thử: gói app mở cả VSTEP lẫn APTIS như người mua thật, không có TOEIC; người mới thì chưa có gì.
     Quản trị: đủ mọi kỳ thi (RULES.demoAll), tắt demoAll thì chỉ VSTEP. Máy kiểm (phiên demo) đặt riêng ở itts-demo-own, itts-demo-add */
  const EXS = ['VSTEP', 'APTIS', 'TOEIC'], OWNK = 'itts-demo-own', ADDK = 'itts-demo-add', MTS = ['day', 'week', 'month'];
  const doc = (k) => { try { return JSON.parse(lg(k)); } catch (e) { return null; } };
  A.demoOwn = () => { if (!sample) return []; if (THU) return ai === 'moi' ? [] : ['VSTEP', 'APTIS'].filter((x) => !(A.examOff && A.examOff(x)));
    const all = A.rule && A.rule('demoAll') === false ? ['VSTEP'] : EXS.slice(), d = who === 'demo' ? doc(OWNK) : null, v = Array.isArray(d) ? EXS.filter((x) => d.includes(x)) : null;
    return (v ? (A.goalPack && all.length > 1 ? [...new Set([].concat(...v.map((x) => A.goalPack(A.GOAL, x))))] : v) : all).filter((x) => !(A.examOff && A.examOff(x))); };
  A.demoOwnSet = (l) => ls(OWNK, JSON.stringify(EXS.filter((x) => (l || []).includes(x))));
  /* Mentor của tài khoản mẫu: day = 5 ngày, week = 1 tuần, month = 1 tháng */
  const KEM = 'itts-thu-kem', kemThu = (() => { let v = null; try { v = JSON.parse(sg(KEM)); } catch (e) { /* hỏng thì theo mặc định */ } return v && Array.isArray(v.mod) ? { mt: MTS.filter((x) => (v.mt || []).includes(x)), mod: v.mod.map(String) } : { mt: ['month'], mod: ['vocab', 'dict'] }; })(); /* phần mua thêm chọn ở màn Phần mua thêm (hoc-thu-chon.js); mặc định có hai module để thấy cả module đã mua lẫn chưa mua */
  A.demoAdd = () => { if (!sample) return { mt: [] }; if (THU) return { mt: ai === 'moi' ? [] : kemThu.mt }; const v = who === 'demo' ? doc(ADDK) : null;
    return { mt: v && Array.isArray(v.mt) ? MTS.filter((x) => v.mt.includes(x)) : A.demoOwn().includes('VSTEP') ? ['day', 'month'] : [] }; };
  A.auth = {
    who, key, chon,
    guest: !who && !window.ITTS_ADMIN,
    sample, /* học thử, admin: dữ liệu học viên mẫu */
    isAdmin: who === 'admin',
    nhuHv: sg('itts-nhu-hv') === '1', /* máy chụp ảnh: phiên quản trị nhưng thấy như học viên (data/toeic.js A.xemDu) */
    user: () => find(who),
    /* Đăng nhập: tên đăng nhập (demo, admin) hoặc số điện thoại của tài khoản đã tạo trên máy này */
    login(u, p, opt) {
      const id = String(u || '').trim().toLowerCase(), pw = String(p || '');
      if (!id || !pw) return 'Bạn nhập tài khoản và mật khẩu nhé.';
      /* Tài khoản mẫu dời sang trang Học thử (anh 31/12/2026): hộp đăng nhập không mở nữa, mật khẩu nào cũng vậy */
      if (id === 'demo') return opt && opt.adminOnly ? 'Trang quản trị cần tài khoản quản trị.' : (A.UI_TEXT || {}).demoDoi || 'Tài khoản mẫu nay ở trang Học thử, bạn vào xem không cần đăng nhập.';
      if (id === 'admin') { if (!this.mau(id, pw)) return 'Mật khẩu chưa đúng.'; lr('itts-mq-key'); lr('itts-mq-cfgsent'); lr('itts-nv'); go(id); return ''; }
      if (opt && opt.adminOnly) return 'Trang quản trị cần tài khoản quản trị.';
      const a = accounts().find((x) => x.phone && x.phone === digits(id));
      if (!a) return 'Máy này chưa có tài khoản này. Bạn bấm Tạo tài khoản nhé.';
      if (a.pw !== hash(pw)) return 'Mật khẩu chưa đúng.';
      if (opt && opt.sk && a.sk && a.sk !== opt.sk) { /* tài khoản tạo từ trước ngày có máy chủ: chưa có sk thì chưa gửi gì, thẻ A.tkNote hỏi trước (chính sách bảo mật) */ a.sk = opt.sk; const L2 = accounts(); L2.forEach((x) => { if (x.id === a.id) x.sk = opt.sk; }); ls(AK, JSON.stringify(L2)); }
      if (!who || who === 'thu') moveGuest(a.id);
      go(a.id); return '';
    },
    QT, xemNhanh, may,
    /* admin / admin ở nơi không hỏi máy chủ (chú thích ở đầu file) */
    mau: (u, p) => String(u || '').trim().toLowerCase() === 'admin' && p === PASS && (xemNhanh() || may()),
    /* Hỏi máy chủ tên đăng nhập và mật khẩu của nhân viên. phone: số điện thoại, hoặc QT. Trả câu trả lời của mentor_nv_vao; mất mạng thì { error: 'net' } */
    async hoiNv(phone, pw) { const pk = await bamNv(phone, pw); return fetch(A.afi.api(), { method: 'POST', body: new URLSearchParams({ action: 'mentor_nv_vao', key: '', phone, pk }) }).then((r) => r.json()).then((r) => (r && typeof r === 'object' ? r : { ok: false, error: 'net' })).catch(() => ({ ok: false, error: 'net' })); },
    bamDoi: async (phone, cu, moi) => ({ cu: await bamNv(phone, cu), pk: await bamNv(phone, moi) }),
    /* Giữ phiên của nhân viên vào trang quản trị trên máy này (nhan-vien.js đọc lại) */
    giuNv(r) { ls('itts-nv', JSON.stringify({ ten: r.ten, vt: r.vt, ld: r.ld ? 1 : 0, mt: r.mt || '', md: r.md ? 1 : 0 })); if (r.ten) ls('itts-adm-ten', r.ten); ls('itts-mq-key', r.key); lr('itts-mq-cfgsent'); },
    /* Đăng nhập admin ở hộp Đăng nhập của app. Trả '' là đã vào, không thì mã lỗi */
    async vaoQt(pw) { if (this.mau('admin', pw)) { this.login('admin', pw); return ''; } const r = await this.hoiNv(QT, pw); if (!r.ok) return r.error || 'net'; this.giuNv(r); this.enterAdmin(); return ''; },
    enterAdmin() { ls(OK, String(Date.now())); go('admin'); },
    adminOk() { ls(OK, String(Date.now())); },
    /* Soát ô nhập khi tạo tài khoản, '' là đúng (hộp đăng nhập gọi trước khi hỏi máy chủ số này có tài khoản chưa) */
    signupErr(f) {
      const name = String(f.name || '').trim(), phone = digits(f.phone), pw = String(f.pass || '');
      if (name.length < 2) return 'Bạn nhập họ tên nhé.';
      if (!/^0\d{9}$/.test(phone)) return 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0.';
      if (pw.length < 5) return 'Mật khẩu cần ít nhất 5 ký tự.';
      return accounts().some((x) => x.phone === phone) ? 'Số này đã có tài khoản. Bạn bấm Đăng nhập nhé.' : '';
    },
    /* Dấu của mật khẩu gắn với số điện thoại: máy chủ so khi mở suất tài trợ trên máy khác (js/afi.js). pw: mật khẩu vừa gõ; bỏ trống = mật khẩu của tài khoản đang mở */
    mark(phone, pw) { const a = find(who), h = pw ? hash(String(pw)) : a && a.pw; return h ? hash('afi|' + digits(phone) + '|' + h) : ''; },
    /* Tài khoản lấy từ máy chủ về máy này (js/dong-bo.js): có sẵn thì cập nhật mật khẩu, chưa có thì thêm. Trả về id */
    adopt(f) { const L2 = accounts(), phone = digits(f.phone); let a = L2.find((x) => x.phone === phone); if (!a) L2.push(a = { id: Date.now().toString(36), phone, at: +f.at || Date.now() }); a.name = f.name || a.name || phone; a.pw = hash(String(f.pw)); a.sk = f.sk; delete a.osk; ls(AK, JSON.stringify(L2)); return a.id; },
    samePw(pw) { const a = find(who); return !!a && a.pw === hash(String(pw)); },
    enter(id) { if (!who || who === 'thu') moveGuest(id); go(id); },
    /* sk: dấu mật khẩu gửi máy chủ; osk: dấu cũ, còn giữ khi máy chủ chưa biết mật khẩu mới */
    setSk(sk, osk, id) { const L2 = accounts(), a = L2.find((x) => x.id === (id || who)); if (!a) return; a.sk = sk; if (osk) { if (!a.osk) a.osk = osk; } else delete a.osk; ls(AK, JSON.stringify(L2)); },
    signup(f) {
      const bad = this.signupErr(f); if (bad) return bad;
      const name = String(f.name || '').trim(), phone = digits(f.phone), pw = String(f.pass || ''), L2 = accounts();
      const id = Date.now().toString(36);
      L2.push({ id, name, phone, pw: hash(pw), sk: f.sk || undefined, at: Date.now() }); ls(AK, JSON.stringify(L2));
      if (!who || who === 'thu') moveGuest(id);
      /* Hồ sơ của tài khoản mới: tên, số điện thoại (trang thanh toán điền sẵn người mua) */
      const k = 'itts-app-v1~u' + id; let st = {}; try { st = JSON.parse(lg(k) || '{}') || {}; } catch (e) { st = {}; }
      st.profile = Object.assign({}, st.profile || {}, { name: name.split(/\s+/).pop(), fullName: name, phone });
      ls(k, JSON.stringify(st));
      go(id); return '';
    },
    /* Đổi mật khẩu: chỉ tài khoản tự tạo (tài khoản mẫu dùng chung thì không đổi). '' là xong. Bản thật đổi ở máy chủ (docs/04) */
    canPass: !!who && !BUILTIN[who],
    /* Câu báo khi ô nhập lại mật khẩu trống hoặc không khớp (hộp Tạo tài khoản, Đổi mật khẩu) */
    pass2Err(v) { const U = A.UI_TEXT || {}; return v ? U.pass2Bad || 'Hai lần nhập mật khẩu chưa giống nhau.' : U.pass2None || 'Bạn nhập lại mật khẩu nhé.'; },
    changePass(old, nw, nw2) { /* nw2: ô nhập lại mật khẩu mới */
      const L2 = accounts(), a = L2.find((x) => x.id === who); if (!a) return { f: 'old', m: 'Chưa đăng nhập.' };
      if (a.pw !== hash(String(old || ''))) return { f: 'old', m: 'Mật khẩu hiện tại chưa đúng.' };
      if (String(nw || '').length < 5) return { f: 'new', m: 'Mật khẩu mới cần có ít nhất 5 ký tự.' };
      if (String(nw) === String(old)) return { f: 'new', m: 'Mật khẩu mới trùng với mật khẩu cũ. Bạn chọn mật khẩu khác nhé.' };
      if (nw2 != null && String(nw2) !== String(nw)) return { f: 'new2', m: this.pass2Err(nw2) };
      a.pw = hash(String(nw)); ls(AK, JSON.stringify(L2)); return null;
    },
    /* Xóa tài khoản đang đăng nhập khỏi máy này (chỉ tài khoản tự tạo, không xóa demo, admin): bỏ khỏi itts-accounts và xóa mọi dữ liệu ~u<id>, rồi về khách */
    removeAccount() {
      if (!who || BUILTIN[who] || !L) return;
      ls(AK, JSON.stringify(accounts().filter((a) => a.id !== who)));
      const end = '~u' + who, ks = []; for (let i = 0; i < L.length; i++) { const k = L.key(i); if (k && k.slice(-end.length) === end) ks.push(k); }
      ks.forEach(lr); go('');
    },
    logout() { if (who === 'thu') return this.tryEnd(); if (who === 'admin') lr(OK); go(''); },
    /* Học thử: vào từ trang #/hoc-thu (guest.js data-trystart). Khách và quản trị vào được; quản trị vào trong tab này, thoát thì trở lại phiên quản trị. Không đụng 'itts-login-last' (tài khoản thật của máy) */
    trial: THU, tryAi: ai, tryAis: AIS, tryKem: ai === 'moi' ? { mt: [], mod: [] } : kemThu,
    tryKemSet(k) { sset(KEM, JSON.stringify(k)); location.reload(); },
    tryStart(x, to, kem) { if (who && who !== 'admin' && who !== 'demo' && !THU) return; if (!THU) { sset('itts-thu-truoc', who); sset('itts-thu-cu', JSON.stringify(Object.keys(SS))); } tryClean(); r0.call(SS, 'itts-thu-tour'); roi = true; sset(AI, AIS.includes(x) ? x : 'vstep'); if (kem) sset(KEM, JSON.stringify(kem)); sset(SK, 'thu'); A.loc.hash = to || '#/'; lenDau(); },
    tryEnd(to) { tryClean(); /* bỏ cả ghi nhớ của tab sinh ra trong lúc học thử (bộ lọc, ô đang mở...), giữ những gì có từ trước */ try { const cu = JSON.parse(sg('itts-thu-cu') || '[]'); Object.keys(SS).filter((k) => /^itts-/.test(k) && !cu.includes(k) && !['itts-thu-truoc', 'itts-thu-left', SK].includes(k)).forEach((k) => r0.call(SS, k)); } catch (e) { /* bỏ qua */ } roi = true; const ve = sg('itts-thu-truoc') || ''; ['itts-thu-truoc', AI, KEM, 'itts-thu-cu'].forEach((k) => r0.call(SS, k)); sset(SK, ve); A.loc.hash = to || '#/'; lenDau(); }
  };
  /* Phiên quản trị quá 30 ngày: đăng nhập lại */
  if (who === 'admin' && !navigator.webdriver) document.addEventListener('DOMContentLoaded', () => setTimeout(() => { if (!xemNhanh() && Date.now() - (+lg(OK) || 0) > 30 * 864e5) A.auth.logout(); }, 0));
})(window.App = window.App || {});
