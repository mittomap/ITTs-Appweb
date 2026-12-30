/* Trang quản trị › Tổng quan › Sẵn sàng mở bán (docs/luong/ban-khoa.md, docs/14). Một công tắc cho cả app: "Đang bán thật" (RULES.selling, đọc bằng A.selling()).
   Bật thì app tự bỏ mọi thứ của bản dùng thử: nút điền thông tin mẫu, tài khoản mẫu, mã giảm 100%. Danh sách bên dưới tự kiểm những việc phải làm tay. */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const U = () => A.adm;
  const has = (v) => !!String(v == null ? '' : v).trim();
  /* { ok, t: việc, s: đang ra sao, go: nơi sửa, must: phải xong trước khi bán } */
  /* Bản đang sửa (nháp), không phải bản học viên đang thấy: tải lại trang mà chưa xuất bản thì công tắc vẫn đúng */
  const sell = () => ((U().W || {}).RULES || {}).selling === true;
  const gg = () => ((U().W || {}).RULES || {}).googleOn === true;
  const ng = () => ((U().W || {}).RULES || {}).nguonOn !== false;
  let hoiLuc = 0;
  const hoiBan = (ban) => { if (ban === 1 || Date.now() - hoiLuc < 30000 || !A.mq || !A.mq.api() || !localStorage.getItem(A.mq.AKEY)) return; hoiLuc = Date.now(); if (ban === 0) localStorage.removeItem('itts-mq-cfgsent');
    setTimeout(() => { U().mqCfgSync(); A.mq.send('admin').then(() => { if (A.mq.net().ban !== ban) U().rerender(); }); }, 0); };
  const checks = () => {
    const W = U().W, P = W.PAYMENT || {}, C = W.CONTACT || {}, L = [], h = (k) => U().secHref(k);
    const api = has((W.AFI || {}).api) || has((W.MENTOR_ROOM || {}).api), bank = [!has(P.bankCode) && 'mã ngân hàng', !/^\d{6,20}$/.test(String(P.accountNo || '').replace(/\s/g, '')) && 'số tài khoản', !has(P.accountName) && 'tên chủ tài khoản'].filter(Boolean);
    L.push({ must: 1, ok: !bank.length && P.qrLive !== false, t: 'Tài khoản nhận tiền', s: bank.length ? 'Còn thiếu ' + bank.join(', ') + '. Khi chưa có, khách bấm mua sẽ được mời nhắn tư vấn viên.' : P.qrLive === false ? 'Đang tắt Nhận tiền thật.' : 'Đủ thông tin, mã QR quét được. Bạn chuyển thử một khoản nhỏ trước khi bán.', go: h('PAYMENT') });
    L.push({ must: 1, ok: api, t: 'Đơn hàng về trang quản trị', s: api ? 'Đã nối. Khách đặt mua là đơn hiện ở mục Đơn chuyển khoản.' : 'Chưa nối nên đơn không về đây. Bạn nhờ người phụ trách kỹ thuật điền địa chỉ máy chủ.', go: h('MENTOR_ROOM') });
    L.push({ must: 1, ok: has(C.hotline) && has(C.zalo), t: 'Hotline và Zalo', s: has(C.hotline) && has(C.zalo) ? C.hotline + ' · Zalo ' + C.zalo : 'Khách cần chỗ hỏi khi đã chuyển tiền mà khóa chưa mở.', go: h('CONTACT') });
    A.examList().forEach((ex) => { const cs = (A.COURSES || []).filter((c) => c && c.exam === ex && (A.pathOf(ex) || []).includes(c.id)), tot = cs.reduce((n, c) => n + A.courseTotalN(c), 0), got = cs.reduce((n, c) => n + A.sessionsOf(c.id).length, 0); if (!tot) return;
      const off = (A.COURSES || []).filter((c) => c && c.exam === ex && !cs.includes(c) && !A.sessionsOf(c.id).length).map((c) => c.title || A.courseName(c)); /* khóa ngoài các chặng đang bán, chưa có bài */
      L.push({ ok: got >= tot, t: 'Bài học ' + ex, s: got >= tot ? `Đủ ${tot} bài ở các chặng đang bán.${off.length ? ' Chưa tính ' + off.join(', ') + ': chưa có bài và không nằm trong chặng nào.' : ''}` : `Mới có ${got}/${tot} bài, còn ${tot - got} bài học chưa có bài. Học viên mua bây giờ chỉ học được các bài đã có. Chưa muốn bán ${ex} thì tắt kỳ thi này ở Thông tin kỳ thi.`, go: got >= tot ? h('courses') : h('examinfo') }); });
    { const T = A.paceTable(W.GOAL, A.goalData()), thieu = T.filter((x) => x.tam || x.co < x.bai), sp = Object.fromEntries(((W.GOAL || {}).paceOptions || []).map((o) => [o[0], o[1]])), dem = {}; thieu.forEach((x) => { const k = x.ex + ' ' + String(sp[x.sp] || x.sp).toLowerCase(); dem[k] = (dem[k] || 0) + 1; });
      L.push({ must: 1, ok: !thieu.length, t: 'Đủ bài cho cả ba tốc độ', s: thieu.length ? `Tư vấn đang khuyên cả ba tốc độ ở mọi chặng, nhưng ${thieu.length} chỗ chưa đủ bài: ${Object.keys(dem).map((k) => k + ' ' + dem[k] + ' chặng').join(', ')}. Mua xong học viên không có bài đúng tốc độ. Xem từng ô ở bảng Chương trình theo tốc độ.` : 'Chặng nào cũng đủ bài ở cả ba tốc độ.', go: '#/soan/khoa-hoc' }); }
    const tam = [...[['day', 'ngày'], ['week', 'tuần'], ['month', 'tháng']].filter((k) => { const X = (W.MENTOR_UNITS || {})[k[0]]; return X && X.on !== false && X.tam; }).map((k) => 'Mentor theo ' + k[1]), (W.TUTOR || {}).on !== false && (W.TUTOR || {}).tam ? 'học 1 kèm 1' : ''].filter(Boolean);
    L.push({ must: 1, ok: !tam.length, t: 'Giá chính thức', s: tam.length ? 'Còn để giá tạm: ' + tam.join(', ') + '. Bạn điền giá chính thức rồi tắt ô Giá tạm.' : 'Không còn giá tạm nào.', go: h(tam.length === 1 && tam[0] === 'học 1 kèm 1' ? 'TUTOR' : 'mentor') });
    const full = (W.PROMOS || []).filter((p) => p && p.active !== false && +p.pct >= 100);
    L.push({ ok: !full.length || sell(), t: 'Mã giảm 100%', s: !full.length ? 'Không có mã nào đang bật.' : (sell() ? 'App không nhận mã ' : 'Đang nhận mã ') + full.map((p) => p.code).join(', ') + (sell() ? ' khi đang bán thật.' : ' để dùng thử. Bật Đang bán thật thì app tự ngừng nhận.'), go: h('PROMOS') });
    L.push({ ok: !ng() || sell(), t: 'Nhãn OLMS và Demo', s: !ng() ? 'Đã tắt.' : sell() ? 'App tự ẩn khi đang bán thật.' : 'Đang hiện cạnh chặng, bài học và đề, ai mở app cũng thấy. Bật Đang bán thật thì app tự ẩn.', go: '' });
    /* Bản đang chạy còn mở cửa thử nghiệm không: chỉ báo điều đọc được từ dữ liệu */
    const seen = ((A.CONTENT_PUBLISHED || {}).RULES || {}).selling === true;
    L.push({ must: 1, ok: seen && sell(), t: 'Tài khoản mẫu', s: seen && sell() ? 'Đã khóa. Trang quản trị vào bằng mật khẩu máy chủ.' : sell() ? 'Bạn đã bật bán thật nhưng chưa xuất bản, nên tài khoản mẫu và mật khẩu mẫu ngoài app thật vẫn dùng được.' : 'Đang mở: ai biết mật khẩu mẫu cũng vào được, kể cả trang quản trị. Bật Đang bán thật rồi xuất bản thì app tự khóa.', go: h(sell() ? 'publish' : 'RULES') });
    /* Bật bán thật rồi thì máy chủ phải tự kiểm gói Mentor (mentor.gs mqQuyen). Trang này tự gửi cài đặt lên, rồi hỏi lại máy chủ */
    if (!seen && localStorage.getItem('itts-mq-tatban') === '1' && api) setTimeout(() => U().mqCfgSync(), 0); /* vừa xuất bản việc tắt bán thật: báo máy chủ thôi kiểm gói */
    if (seen && api) { const ban = A.mq && A.mq.net ? A.mq.net().ban : 0; hoiBan(ban);
      L.push({ must: 1, ok: ban === 1, t: 'Máy chủ kiểm gói Mentor', s: ban === 1 ? 'Đã bật. Chỉ tài khoản có gói mới xếp hàng gặp Mentor được.' : 'Máy chủ chưa kiểm. Bạn nhập mật khẩu máy chủ ở mục Mentor rồi mở lại trang này.', go: h('MENTOR_ROOM') }); }
    L.push({ ok: gg(), t: 'Hiện trên Google', s: gg() ? 'Đã bật. Xuất bản xong thì Google bắt đầu đọc app.' : 'Đang chặn từ lúc chạy thử. Khi chạy chính thức, bạn bật ở thẻ Hiện trên Google ngay trong trang này, rồi xuất bản.' });
    const tok = U().demoTok ? U().demoTok() : null;
    if (tok !== null) L.push({ must: 1, ok: !tok, t: 'Mã dùng thử của Cổng Mentor', s: tok ? 'Đang bật và hiện ngay ở màn đăng nhập, ai cũng vào được phòng thật. Tắt ở thẻ Tài khoản.' : 'Đã tắt.', go: h('mteam') });
    const key = String(localStorage.getItem((A.mq && A.mq.AKEY) || 'itts-mq-key') || '');
    if (key && (/demo|test|thu-?nghiem|123456|password|matkhau/i.test(key) || key.length < 12)) L.push({ must: 1, ok: false, t: 'Mật khẩu xem đơn', s: 'Mật khẩu đang lưu trên máy này ngắn hoặc giống mật khẩu thử nên dễ bị đoán. Bạn nhờ người phụ trách kỹ thuật đổi mật khẩu dài hơn.', go: h('orders') });
    return L;
  };
  /* Việc máy không tự biết được, người phụ trách phải trả lời */
  const ASK = [
    ['Ai xem đơn chuyển khoản mỗi ngày, trong khung giờ nào?', 'App không tự nhắn khi có đơn mới. Người trực cần mở trang này, mục Đơn chuyển khoản, và để sẵn: trang tự tải lại mỗi 30 giây.', 'orders'],
    ['Ai trả lời Zalo ngoài giờ?', 'Khách chuyển tiền buổi tối sẽ chờ tới khi có người xác nhận đã nhận tiền.', 'consults'],
    ['Mã dùng thử của Cổng Mentor đã tắt chưa?', 'Mã này ai cũng biết và vào được phòng thật.', 'mteam', () => !U().demoTok || U().demoTok() === null], /* đọc được từ máy chủ thì đã nằm ở App tự kiểm */
    ['Đã xóa hai trường demo và đổi mã ITTs chưa?', 'Quản trị web › Tài trợ thành viên. Văn Hiến, Văn Lang: xóa ở Cài đặt. ITTs giữ lại, mở Trưởng Phòng Tư vấn, bấm Gửi mã đăng nhập rồi Tạo mã mới.', 'AFI']
  ];
  /* Phần vẽ ở next/man/quan-tri đọc dữ liệu qua đây */
  A.moQt = { ASK, U, checks, gg, ng, sell, seo: () => seo() };
  A.admPages = Object.assign(A.admPages || {}, { moban: A.qtrMan.moBan });
  /* Vừa bật bán thật mà app còn chặn Google: nhắc ngay lúc đó (anh 28/12/2026: "tạo nhắc nhở cho anh khi chính thức để mở lại") */
  const hoiGg = () => A.dialog({ cls: 'dlg-sm', title: 'Cho Google hiện app luôn không?', html: '<p class="muted">App đang chặn Google từ lúc chạy thử. Mở bây giờ thì vài ngày tới vài tuần nữa khách mới tìm thấy. Web giới thiệu có công tắc riêng ở Quản trị web, bạn nhớ mở cả bên đó.</p>', ok: 'Cho Google hiện app', cancel: 'Để sau' }).then((ok) => { if (!ok) return A.toast('Đã bật bán thật. Bạn xuất bản để học viên thấy.', 'ok'); const W = U().W; (W.RULES = W.RULES || {}).googleOn = true; A.RULES.googleOn = true;
    if (U().saveKeys(['RULES']) < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; } U().log('Cho Google hiện app'); A.toast('Đã bật bán thật và cho Google hiện app. Bạn nhớ xuất bản nhé.', 'ok'); U().rerender(); });
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || t.dataset.mb !== 'ng') return; const W = U().W, v = t.checked;
    (W.RULES = W.RULES || {}).nguonOn = v; A.RULES.nguonOn = v; if (U().saveKeys(['RULES']) < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; }
    U().log(v ? 'Hiện nhãn OLMS và Demo' : 'Ẩn nhãn OLMS và Demo'); A.toast((v ? 'Đã bật.' : 'Đã tắt.') + ' Bạn nhớ xuất bản nhé.', 'ok'); U().rerender(); });
  /* Hiện trên Google: bản chính trên Vercel đọc bản vừa xuất bản (next/lib/may-chu/google.ts), xuất bản xong là đổi. Bản GitHub Pages luôn chặn */
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || t.dataset.mb !== 'gg') return; const W = U().W, v = t.checked;
    (W.RULES = W.RULES || {}).googleOn = v; A.RULES.googleOn = v; if (U().saveKeys(['RULES']) < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; }
    U().log(v ? 'Cho Google hiện app' : 'Chặn Google hiện app'); A.toast((v ? 'Đã bật.' : 'Đã tắt.') + ' Bạn nhớ xuất bản nhé.', 'ok'); U().rerender(); });
  /* Tiêu đề, mô tả trên Google của từng trang (RULES.seo). Cụm từ của web giới thiệu thì nhắc, vì hai bên cùng nhắm một từ khóa là giành khách của nhau */
  const CUM = /luyện thi|khóa học|học phí|lộ trình|kiểm tra (trình độ|đầu vào)/i;
  const seo = () => { const W = U().W, D = (A.CONTENT_DEFAULTS.RULES || {}).seo || {}, S = (W.RULES || {}).seo || {}; return Object.keys(D).map((k) => ({ k, v: S[k] || D[k], cum: (String((S[k] || D[k]).join(' ')).match(CUM) || [])[0] || '' })); };
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || !t.dataset.seo) return; const [k, i] = t.dataset.seo.split('|'), R = (U().W.RULES = U().W.RULES || {}), x = seo().find((y) => y.k === k); if (!x) return;
    const v = [x.v[0] || '', x.v[1] || '']; v[+i] = t.value.trim(); R.seo = Object.assign({}, R.seo, { [k]: v }); if (U().saveKeys(['RULES']) < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; }
    U().log('Sửa tiêu đề trên Google: ' + k); U().rerender(); });
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || t.dataset.mb !== 'on') return; const W = U().W, v = t.checked;
    const set = () => { (W.RULES = W.RULES || {}).selling = v; A.RULES.selling = v; const n = U().saveKeys(['RULES']); if (n < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; } if (v) localStorage.removeItem('itts-mq-tatban'); else localStorage.setItem('itts-mq-tatban', '1'); U().log(v ? 'Bật chế độ bán thật' : 'Tắt chế độ bán thật'); U().rerender(); if (v && !gg()) return hoiGg(); A.toast(v ? 'Đã bật. Bạn xuất bản để học viên thấy.' : 'Đã tắt. Bạn xuất bản để học viên thấy.', 'ok'); };
    if (v) { /* từ lúc bật, trang quản trị đăng nhập bằng mật khẩu máy chủ: máy này phải có mật khẩu đúng rồi mới cho bật, để không tự khóa mình ở ngoài */
      const url = A.afi && A.afi.api ? A.afi.api() : '', k = localStorage.getItem((A.mq && A.mq.AKEY) || 'itts-mq-key') || ''; if (!url) return set();
      if (!k) { A.toast('Bạn nhập mật khẩu máy chủ ở mục Đơn chuyển khoản trước đã. Khi bán thật, trang này đăng nhập bằng mật khẩu đó.', { type: 'warn', long: true }); return U().rerender(); }
      t.disabled = true; t.dataset.tat = '1'; fetch(url, { method: 'POST', body: new URLSearchParams({ action: 'mentor_ord_list', key: k }) }).then((r) => r.json()).catch(() => ({ error: 'net' })).then((r) => { if (r.ok) { A.auth.adminOk(); return set(); } A.toast(r.error === 'key' ? 'Mật khẩu máy chủ trên máy này chưa đúng. Bạn nhập lại ở mục Đơn chuyển khoản.' : 'Chưa kết nối được máy chủ nên chưa bật được. Bạn thử lại nhé.', { type: 'warn', long: true }); U().rerender(); }); return; }
    A.dialog({ cls: 'dlg-sm', title: 'Quay lại chế độ dùng thử?', html: '<p class="muted">Sau khi xuất bản, ai bấm mua cũng được mở khóa mà không trả tiền.</p>', ok: 'Tắt bán thật', cancel: 'Giữ nguyên' }).then((ok) => { if (ok) set(); else U().rerender(); }); });
  if (U() && U().route() === 'moban') U().rerender();
})(window.App);
