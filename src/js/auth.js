/* Đăng nhập (bản demo, anh chốt 18/12/2026). Chưa có máy chủ: tài khoản, phiên, dữ liệu học viên đều nằm trên máy này.
   - Khách (chưa đăng nhập): app hiện như người lạ (trang chủ khách: Bạn thi gì?, học thử, các gói), không có tài khoản mẫu, không có nút Quản trị.
   - demo / 12345: tài khoản học viên mẫu (dữ liệu mẫu tự làm mới mỗi ngày, src/js/demo.js), đúng như app trước ngày có đăng nhập.
   - admin / 12345: như học viên mẫu, thêm bánh răng Quản trị (trang quản trị, Sửa trực tiếp). admin.html bắt đăng nhập admin.
   - Tạo tài khoản: họ tên, số điện thoại, mật khẩu; lưu trên máy (localStorage 'itts-accounts'). Tạo xong thì tiến độ học thử của khách chuyển sang tài khoản.
   Phiên theo TỪNG TAB (sessionStorage 'itts-login'), nên mở admin ở tab này, demo ở tab kia được. Tab mới mở lấy phiên đăng nhập gần nhất ('itts-login-last').
   Riêng demo không nhớ đăng nhập (anh 23/12/2026): đóng tab là hết phiên, mở lại phải đăng nhập, lần nào cũng hỏi khóa (demo.js A.demoOwnAsk). Tải lại trang trong cùng tab thì giữ.
   Dữ liệu học viên tách theo người: khóa của học viên (USER bên dưới) được thêm đuôi ~khach / ~u<mã> khi không phải demo/admin,
   nên khách và tài khoản mới không thấy dữ liệu mẫu. demo, admin dùng khóa gốc (dữ liệu cũ trên máy giữ nguyên).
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
  const PASS = '12345', OK = 'itts-ad-ok'; /* OK: lần cuối máy này đăng nhập quản trị bằng mật khẩu máy chủ */
  const BUILTIN = { demo: { id: 'demo', name: 'Học viên mẫu', role: 'student' }, admin: { id: 'admin', name: 'Quản trị', role: 'admin' },
    /* Dùng thử như học viên (khách bấm một nút, 22/12/2026): học viên mẫu riêng, dữ liệu đuôi ~thu, không đăng nhập bằng mật khẩu, không nhớ sang tab mới */
    thu: { id: 'thu', name: 'Bạn dùng thử', role: 'student', trial: true } };
  const accounts = () => { try { const v = JSON.parse(lg(AK) || '[]'); return Array.isArray(v) ? v.filter((x) => x && x.id) : []; } catch (e) { return []; } };
  const digits = (s) => String(s || '').replace(/\D/g, '');
  /* Không lưu mật khẩu trần (vẫn chỉ là bản demo, không phải bảo mật thật) */
  const hash = (s) => { let h = 5381; for (const ch of String(s)) h = ((h << 5) + h + ch.charCodeAt(0)) | 0; return (h >>> 0).toString(36); };
  const find = (id) => BUILTIN[id] || accounts().find((a) => a.id === id) || null;

  /* Trình duyệt tự động (Playwright: smoke test, web giới thiệu chụp ảnh app) chưa chọn phiên thì vào sẵn admin (học viên mẫu + nút Quản trị; web giới thiệu ẩn nút này khi chụp),
     để các kịch bản cũ vẫn thấy học viên mẫu. Muốn thử như khách: đặt sessionStorage 'itts-login' = '' trước khi mở trang. */
  /* Phiên demo chỉ sống trong một tab. 'itts-demo-tab' = 'hoi' (vừa đăng nhập, chưa chọn khóa) | 'xong'; không có = phiên cũ từ trước ngày đổi luật, phải đăng nhập lại.
     Trình duyệt mở lại tab vừa đóng thì trả lại cả sessionStorage, nên còn so giờ: tải lại trang thì trang mới bắt đầu tải TRƯỚC khi trang cũ rời đi, mở lại tab thì sau đó một lúc */
  const DT = 'itts-demo-tab', DO = 'itts-demo-out';
  if (lg(LK) === 'demo') lr(LK);
  if (sg(SK) === 'demo') { const ra = +sg(DO) || 0, mo = Date.now() - performance.now(); if ((!sg(DT) && !navigator.webdriver) || (ra && mo - ra > 3000)) { sset(SK, ''); sset(DT, ''); } }
  sset(DO, '');
  let who = sg(SK); if (who == null) who = lg(LK); if (who == null && navigator.webdriver && !/\.edu\.vn$/.test(location.hostname)) who = 'admin'; /* chỉ cho máy kiểm; trên tên miền chính thì máy của Google và mọi máy quét đều là khách */ who = who || '';
  if (who && !find(who)) who = '';
  sset(SK, who);
  if (who === 'demo') { addEventListener('pagehide', () => sset(DO, String(Date.now()))); addEventListener('pageshow', () => sset(DO, '')); }
  /* Chưa chọn khóa thì che cả trang (app.css html.do-wait): không để lộ dữ liệu của lần chọn trước sau khung */
  if (who === 'demo' && sg(DT) === 'hoi' && !window.ITTS_ADMIN) document.documentElement.classList.add('do-wait');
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
  if (NS && L) {
    P.getItem = function (k) { return g0.call(this, mine(this, k) ? key(k) : k); };
    P.setItem = function (k, v) { if (roi && this === L && USER.test(k)) return undefined; /* đã thoát dùng thử: không ghi lại dữ liệu vừa xóa trong lúc trang đang tải lại */ return s0.call(this, mine(this, k) ? key(k) : k, v); };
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
  const go = (id) => { if (who === 'thu' && L) { const ks = []; for (let i = 0; i < L.length; i++) { const k = L.key(i); if (k && /~thu$/.test(k)) ks.push(k); } ks.forEach(lr); } /* rời bản dùng thử: không mang dữ liệu mẫu theo */ sset(SK, id); if (id && !BUILTIN[id]) ls('itts-tk-vao', id); /* vừa đăng nhập tay: máy này được tính vào 3 thiết bị (dong-bo.js) */ sset(DT, id === 'demo' ? 'hoi' : ''); /* vừa đăng nhập demo: hỏi khóa đang sở hữu (demo.js) */ if (id && id !== 'demo') ls(LK, id); else if (who !== 'demo' && !id) lr(LK); /* demo vào, ra không đụng tài khoản thật máy đang nhớ */ scrollTo(0, 0); try { sessionStorage.setItem('itts-top', 1); } catch (e) { /* bỏ qua */ }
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

  /* Tài khoản demo tự chọn khóa đang sở hữu (anh 23/12/2026): popup bắt buộc sau mỗi lần đăng nhập demo, đổi lại trong Hồ sơ. Mảng rỗng = học viên chưa mua khóa nào.
     Lưu trên máy (itts-demo-own); admin, dùng thử giữ như cũ: đủ mọi kỳ thi (RULES.demoAll), tắt demoAll thì chỉ VSTEP */
  const EXS = ['VSTEP', 'APTIS', 'TOEIC'], OWNK = 'itts-demo-own';
  A.demoOwnSaved = () => { try { const v = JSON.parse(lg(OWNK)); return Array.isArray(v) ? EXS.filter((x) => v.includes(x)) : null; } catch (e) { return null; } };
  A.demoOwn = () => { if (!sample) return []; const all = A.rule && A.rule('demoAll') === false ? ['VSTEP'] : EXS.slice(), v = who === 'demo' ? A.demoOwnSaved() : null; return (v ? (A.goalPack && all.length > 1 ? [...new Set([].concat(...v.map((x) => A.goalPack(A.GOAL, x))))] : v) : all).filter((x) => !(A.examOff && A.examOff(x))); };
  A.demoWait = () => who === 'demo' && sg(DT) === 'hoi' && !window.ITTS_ADMIN; /* đăng nhập demo rồi mà chưa chọn khóa */
  A.demoWaitEnd = () => sset(DT, 'xong');
  A.demoOwnSet = (L) => ls(OWNK, JSON.stringify(EXS.filter((x) => (L || []).includes(x))));
  /* Thứ mua kèm của tài khoản demo (anh 24/12/2026), cột hai của khung chọn: mt = cách mua Mentor (day, week, month). Lưu ở itts-demo-add, tách khỏi khóa.
     Admin, dùng thử, demo chưa chọn lần nào: bộ mẫu cũ đi cùng VSTEP (Mentor 5 ngày + 1 tháng) */
  const ADDK = 'itts-demo-add', MTS = ['day', 'week', 'month'];
  A.demoAdd = () => { if (!sample) return { mt: [] }; const own = A.demoOwn(); let v = null; if (who === 'demo') try { v = JSON.parse(lg(ADDK)); } catch (e) { v = null; }
    if (!v || !Array.isArray(v.mt) ) v = { mt: own.includes('VSTEP') ? ['day', 'month'] : [] };
    return { mt: MTS.filter((x) => v.mt.includes(x)) }; };
  A.demoAddSet = (o) => ls(ADDK, JSON.stringify({ mt: MTS.filter((x) => ((o || {}).mt || []).includes(x)) }));
  A.auth = {
    who, key, chon,
    guest: !who && !window.ITTS_ADMIN,
    sample, /* demo, admin: dữ liệu học viên mẫu */
    isAdmin: who === 'admin',
    nhuHv: sg('itts-nhu-hv') === '1', /* máy chụp ảnh: phiên quản trị nhưng thấy như học viên (data/toeic.js A.xemDu) */
    user: () => find(who),
    /* Đăng nhập: tên đăng nhập (demo, admin) hoặc số điện thoại của tài khoản đã tạo trên máy này */
    login(u, p, opt) {
      const id = String(u || '').trim().toLowerCase(), pw = String(p || '');
      if (!id || !pw) return 'Bạn nhập tài khoản và mật khẩu nhé.';
      if (id === 'demo' && A.selling && A.selling()) return 'Tài khoản mẫu đã tắt. Bạn bấm Tạo tài khoản nhé.';
      /* Đang bán thật: mật khẩu quản trị là mật khẩu máy chủ (admin.js hỏi máy chủ rồi gọi enterAdmin), mật khẩu mẫu ai cũng biết nên không mở được gì */
      if (id === 'admin' && this.adminSafe()) return opt && opt.adminOnly ? 'Mật khẩu chưa đúng.' : 'Tài khoản này chỉ dùng ở trang quản trị.';
      if (BUILTIN[id] && !BUILTIN[id].trial) { if (pw !== PASS) return 'Mật khẩu chưa đúng.'; if (opt && opt.adminOnly && id !== 'admin') return 'Trang quản trị cần tài khoản quản trị.';
        /* mật khẩu dùng chung ai cũng biết: vào từ cửa nào cũng gỡ mật khẩu máy chủ người trước để lại trên máy, không thì mở được dữ liệu học viên */
        if (id === 'admin') { lr('itts-mq-key'); lr('itts-mq-cfgsent'); } go(id); return ''; }
      if (opt && opt.adminOnly) return 'Trang quản trị cần tài khoản quản trị.';
      const a = accounts().find((x) => x.phone && x.phone === digits(id));
      if (!a) return 'Máy này chưa có tài khoản này. Bạn bấm Tạo tài khoản nhé.';
      if (a.pw !== hash(pw)) return 'Mật khẩu chưa đúng.';
      if (opt && opt.sk && a.sk && a.sk !== opt.sk) { /* tài khoản tạo từ trước ngày có máy chủ: chưa có sk thì chưa gửi gì, thẻ A.tkNote hỏi trước (chính sách bảo mật) */ a.sk = opt.sk; const L2 = accounts(); L2.forEach((x) => { if (x.id === a.id) x.sk = opt.sk; }); ls(AK, JSON.stringify(L2)); }
      if (!who || who === 'thu') moveGuest(a.id);
      go(a.id); return '';
    },
    adminSafe: () => !!(A.selling && A.selling() && A.afi && A.afi.api && A.afi.api()),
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
    /* Dùng thử như học viên: vào thì dựng mới dữ liệu mẫu (xóa ~thu cũ), thoát thì xóa ~thu và về khách. Không đụng 'itts-login-last' (tài khoản thật của máy) */
    trial: who === 'thu',
    tryClean() { if (!L) return; const ks = []; for (let i = 0; i < L.length; i++) { const k = L.key(i); if (k && /~thu$/.test(k)) ks.push(k); } ks.forEach(lr); },
    tryStart(to) { if (who && who !== 'thu') return; sset(SK, 'thu'); /* tab khác đang dùng thử thì vào chung, không dựng lại; dữ liệu chỉ xóa khi Thoát */ location.hash = to || '#/'; (scrollTo(0, 0), (() => { try { sessionStorage.setItem('itts-top', 1); } catch (e) { /* bỏ qua */ } })(), location.reload()); },
    tryEnd(to) { this.tryClean(); roi = true; sset(SK, ''); location.hash = to || '#/hoc-thu'; (scrollTo(0, 0), (() => { try { sessionStorage.setItem('itts-top', 1); } catch (e) { /* bỏ qua */ } })(), location.reload()); }
  };
  /* Đang bán thật mà phiên quản trị trên máy này vào bằng mật khẩu mẫu, hoặc quá 30 ngày: đăng nhập lại */
  if (who === 'admin' && !navigator.webdriver) document.addEventListener('DOMContentLoaded', () => setTimeout(() => { if (A.auth.adminSafe() && Date.now() - (+lg(OK) || 0) > 30 * 864e5) A.auth.logout(); }, 0));
})(window.App = window.App || {});
