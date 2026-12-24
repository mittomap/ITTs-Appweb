/* Trang quản trị › Tổng quan › Sẵn sàng mở bán (docs/luong/ban-khoa.md, docs/14). Một công tắc cho cả app: "Đang bán thật" (RULES.selling, đọc bằng A.selling()).
   Bật thì app tự bỏ mọi thứ của bản dùng thử: thanh toán mô phỏng, nút điền thông tin mẫu, tài khoản mẫu, mã giảm 100%. Danh sách bên dưới tự kiểm những việc phải làm tay. */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const { esc } = A, U = () => A.adm;
  const has = (v) => !!String(v == null ? '' : v).trim();
  /* { ok, t: việc, s: đang ra sao, go: nơi sửa, must: phải xong trước khi bán } */
  /* Bản đang sửa (nháp), không phải bản học viên đang thấy: tải lại trang mà chưa xuất bản thì công tắc vẫn đúng */
  const sell = () => ((U().W || {}).RULES || {}).selling === true;
  const gg = () => ((U().W || {}).RULES || {}).googleOn === true;
  const ng = () => ((U().W || {}).RULES || {}).nguonOn !== false;
  const checks = () => {
    const W = U().W, P = W.PAYMENT || {}, C = W.CONTACT || {}, L = [], h = (k) => U().secHref(k);
    const api = has((W.AFI || {}).api) || has((W.MENTOR_ROOM || {}).api), bank = [!has(P.bankCode) && 'mã ngân hàng', !/^\d{6,20}$/.test(String(P.accountNo || '').replace(/\s/g, '')) && 'số tài khoản', !has(P.accountName) && 'tên chủ tài khoản'].filter(Boolean);
    L.push({ must: 1, ok: !bank.length && P.qrLive !== false, t: 'Tài khoản nhận tiền', s: bank.length ? 'Còn thiếu ' + bank.join(', ') + '. Khi chưa có, khách bấm mua sẽ được mời nhắn tư vấn viên.' : P.qrLive === false ? 'Đang tắt Nhận tiền thật.' : 'Đủ thông tin, mã QR quét được. Bạn chuyển thử một khoản nhỏ trước khi bán.', go: h('PAYMENT') });
    L.push({ must: 1, ok: api, t: 'Đơn hàng về trang quản trị', s: api ? 'Đã nối. Khách đặt mua là đơn hiện ở mục Đơn chuyển khoản.' : 'Chưa nối nên đơn không về đây. Bạn nhờ người phụ trách kỹ thuật điền địa chỉ máy chủ.', go: h('MENTOR_ROOM') });
    L.push({ must: 1, ok: has(C.hotline) && has(C.zalo), t: 'Hotline và Zalo', s: has(C.hotline) && has(C.zalo) ? C.hotline + ' · Zalo ' + C.zalo : 'Khách cần chỗ hỏi khi đã chuyển tiền mà khóa chưa mở.', go: h('CONTACT') });
    A.examList().forEach((ex) => { const cs = (A.COURSES || []).filter((c) => c && c.exam === ex && (A.pathOf(ex) || []).includes(c.id)), tot = cs.reduce((n, c) => n + A.courseTotalN(c), 0), got = cs.reduce((n, c) => n + A.sessionsOf(c.id).length, 0); if (!tot) return;
      const off = (A.COURSES || []).filter((c) => c && c.exam === ex && !cs.includes(c) && !A.sessionsOf(c.id).length).map((c) => c.title || A.courseName(c)); /* khóa ngoài các chặng đang bán, chưa có bài */
      L.push({ ok: got >= tot, t: 'Bài học ' + ex, s: got >= tot ? `Đủ ${tot} bài ở các chặng đang bán.${off.length ? ' Chưa tính ' + off.join(', ') + ': chưa có bài và không nằm trong chặng nào.' : ''}` : `Mới có ${got}/${tot} bài, còn ${tot - got} bài học chưa có bài. Học viên mua bây giờ chỉ học được các bài đã có. Chưa muốn bán ${ex} thì tắt kỳ thi này ở Thông tin kỳ thi.`, go: got >= tot ? h('courses') : h('examinfo') }); });
    const tam = [...[['day', 'ngày'], ['week', 'tuần'], ['month', 'tháng']].filter((k) => { const X = (W.MENTOR_UNITS || {})[k[0]]; return X && X.on !== false && X.tam; }).map((k) => 'Mentor theo ' + k[1]), (W.TUTOR || {}).on !== false && (W.TUTOR || {}).tam ? 'học 1-1' : ''].filter(Boolean);
    L.push({ must: 1, ok: !tam.length, t: 'Giá chính thức', s: tam.length ? 'Còn để giá tạm: ' + tam.join(', ') + '. Bạn điền giá chính thức rồi tắt ô Giá tạm.' : 'Không còn giá tạm nào.', go: h(tam.length === 1 && tam[0] === 'học 1-1' ? 'TUTOR' : 'mentor') });
    const full = (W.PROMOS || []).filter((p) => p && p.active !== false && +p.pct >= 100);
    L.push({ ok: !full.length || sell(), t: 'Mã giảm 100%', s: !full.length ? 'Không có mã nào đang bật.' : (sell() ? 'App không nhận mã ' : 'Đang nhận mã ') + full.map((p) => p.code).join(', ') + (sell() ? ' khi đang bán thật.' : ' để dùng thử. Bật Đang bán thật thì app tự ngừng nhận.'), go: h('PROMOS') });
    L.push({ ok: !ng() || sell(), t: 'Nhãn OLMS và Demo', s: !ng() ? 'Đã tắt.' : sell() ? 'App tự ẩn khi đang bán thật.' : 'Đang hiện cạnh chặng, bài học và đề, ai mở app cũng thấy. Bật Đang bán thật thì app tự ẩn.', go: '' });
    /* Bản đang chạy còn mở cửa thử nghiệm không: chỉ báo điều đọc được từ dữ liệu */
    const seen = ((A.CONTENT_PUBLISHED || {}).RULES || {}).selling === true;
    L.push({ must: 1, ok: seen && sell(), t: 'Tài khoản mẫu', s: seen && sell() ? 'Đã khóa. Trang quản trị vào bằng mật khẩu máy chủ.' : sell() ? 'Bạn đã bật bán thật nhưng chưa xuất bản, nên tài khoản mẫu và mật khẩu mẫu ngoài app thật vẫn dùng được.' : 'Đang mở: ai biết mật khẩu mẫu cũng vào được, kể cả trang quản trị. Bật Đang bán thật rồi xuất bản thì app tự khóa.', go: h(sell() ? 'publish' : 'RULES') });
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
  const page = () => {
    const on = sell(), L = checks(), pay = L.slice(0, 2).filter((x) => !x.ok), T1 = L.filter((x) => x.must), T2 = L.filter((x) => !x.must), done = (l) => `${l.filter((x) => x.ok).length}/${l.length} việc xong`;
    /* Chưa bật bán thật mà đã đủ tài khoản nhận tiền thì đơn vẫn phải chờ duyệt (A.payLive): nói đúng theo cấu hình */
    const live = !L.slice(0, 2).some((x) => !x.ok), pub = (A.CONTENT_PUBLISHED || {}).RULES || {};
    const now = on ? (pub.selling === true ? 'App đang bán thật.' : 'Bạn đã bật bán thật nhưng chưa xuất bản, học viên vẫn thấy bản cũ.') : live ? 'Chưa bật bán thật. Khách mua phải chuyển khoản và chờ duyệt đơn, nhưng tài khoản mẫu và mã giảm 100% vẫn dùng được.' : 'App đang ở chế độ dùng thử: khách bấm mua là khóa mở, không thu tiền.';
    const row = (x) => `<li><span><b>${esc(x.t)}</b><br><span class="qtr-mute">${esc(x.s)}</span></span><span class="tag ${x.ok ? 'er-t-grn' : x.must ? 'er-t-red' : 'er-t-amb'}">${x.ok ? 'Xong' : x.must ? 'Còn thiếu' : 'Nên xem'}</span>${x.go ? `<a class="qtr-btn ghost sm" href="${x.go}">Mở</a>` : ''}</li>`;
    return `<div class="qtr-ph"><div><h1>Sẵn sàng mở bán</h1><p class="qtr-mute">${esc(now)}</p></div></div>
      <section class="qtr-card"><div class="mt-top"><b>Đang bán thật</b><label class="qtr-sw"><input type="checkbox" data-mb="on" ${on ? 'checked' : ''}><i></i><span>${on ? 'Đang bật' : 'Đang tắt'}</span></label></div>
        <p class="qtr-help">Bật thì app bỏ thanh toán mô phỏng, nút điền thông tin mẫu, tài khoản mẫu và mã giảm 100%. Trang quản trị đăng nhập bằng mật khẩu máy chủ. Học viên thấy sau khi bạn xuất bản.</p>
        ${on && pay.length ? `<p class="qtr-help"><b>Khách chưa tự trả tiền được:</b> còn thiếu ${esc(pay.map((x) => x.t.toLowerCase()).join(', '))}. Nút mua đang mời khách nhắn tư vấn viên.</p>` : ''}</section>
      <section class="qtr-card"><div class="mt-top"><b>Hiện trên Google</b><label class="qtr-sw"><input type="checkbox" data-mb="gg" ${gg() ? 'checked' : ''}><i></i><span>${gg() ? 'Đang bật' : 'Đang tắt'}</span></label></div>
        <p class="qtr-help">Tắt thì Google gỡ dần app khỏi kết quả tìm kiếm, ai có link vẫn mở và học bình thường. Bật hay tắt đều mất vài ngày tới vài tuần mới thấy. Web giới thiệu có công tắc riêng ở Quản trị web.</p>
        ${gg() !== (pub.googleOn === true) ? `<p class="qtr-help"><b>Bạn đã ${gg() ? 'bật' : 'tắt'} nhưng chưa xuất bản.</b> Xuất bản xong, nhờ người phụ trách kỹ thuật đưa bản mới lên app thì Google mới thấy.</p>` : ''}
        ${on && !gg() ? '<p class="qtr-help"><b>App đang bán thật mà khách chưa tìm thấy trên Google.</b> Bạn bật công tắc này rồi xuất bản.</p>' : ''}</section>
      <section class="qtr-card"><div class="mt-top"><b>Nhãn OLMS và Demo</b><label class="qtr-sw"><input type="checkbox" data-mb="ng" ${ng() ? 'checked' : ''}><i></i><span>${ng() ? 'Đang bật' : 'Đang tắt'}</span></label></div>
        <p class="qtr-help">Để đội mình kiểm nội dung. Nhãn OLMS là bài app đã so và giống OLMS. Nhãn Demo là bài tự soạn, bài chưa giống OLMS, hoặc bài bạn đã sửa tay trong trang quản trị. App tự ẩn nhãn khi bạn bật Đang bán thật.</p></section>
      <section class="qtr-card flush"><div class="qtr-ch"><h2>Phải xong trước khi bán</h2><span class="qtr-mute">${done(T1)}</span></div><ul class="qtr-ul in mb-ul">${T1.map(row).join('')}</ul></section>
      <section class="qtr-card flush"><div class="qtr-ch"><h2>Nên xem</h2><span class="qtr-mute">${done(T2)}</span></div><ul class="qtr-ul in mb-ul">${T2.map(row).join('')}</ul></section>
      <section class="qtr-card flush"><div class="qtr-ch"><h2>Cần người trả lời</h2></div><ul class="qtr-ul in mb-ul">${ASK.filter((x) => !x[3] || x[3]()).map(([q, why, k]) => `<li><span><b>${esc(q)}</b><br><span class="qtr-mute">${esc(why)}</span></span><a class="qtr-btn ghost sm" href="${U().secHref(k)}">Mở</a></li>`).join('')}</ul></section>`;
  };
  A.admPages = Object.assign(A.admPages || {}, { moban: page });
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || t.dataset.mb !== 'ng') return; const W = U().W, v = t.checked;
    (W.RULES = W.RULES || {}).nguonOn = v; A.RULES.nguonOn = v; if (U().saveKeys(['RULES']) < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; }
    U().log(v ? 'Hiện nhãn OLMS và Demo' : 'Ẩn nhãn OLMS và Demo'); A.toast((v ? 'Đã bật.' : 'Đã tắt.') + ' Bạn nhớ xuất bản nhé.', 'ok'); U().rerender(); });
  /* Hiện trên Google: scripts/trang-tinh.js đọc lúc build để ghi hay bỏ thẻ noindex */
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || t.dataset.mb !== 'gg') return; const W = U().W, v = t.checked;
    (W.RULES = W.RULES || {}).googleOn = v; A.RULES.googleOn = v; if (U().saveKeys(['RULES']) < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; }
    U().log(v ? 'Cho Google hiện app' : 'Chặn Google hiện app'); A.toast((v ? 'Đã bật.' : 'Đã tắt.') + ' Bạn nhớ xuất bản nhé.', 'ok'); U().rerender(); });
  document.addEventListener('change', (e) => { const t = e.target; if (!t.dataset || t.dataset.mb !== 'on') return; const W = U().W, v = t.checked;
    const set = () => { (W.RULES = W.RULES || {}).selling = v; A.RULES.selling = v; const n = U().saveKeys(['RULES']); if (n < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; } U().log(v ? 'Bật chế độ bán thật' : 'Tắt chế độ bán thật'); A.toast(v ? 'Đã bật. Bạn xuất bản để học viên thấy.' : 'Đã tắt. Bạn xuất bản để học viên thấy.', 'ok'); U().rerender(); };
    if (v) { /* từ lúc bật, trang quản trị đăng nhập bằng mật khẩu máy chủ: máy này phải có mật khẩu đúng rồi mới cho bật, để không tự khóa mình ở ngoài */
      const url = A.afi && A.afi.api ? A.afi.api() : '', k = localStorage.getItem((A.mq && A.mq.AKEY) || 'itts-mq-key') || ''; if (!url) return set();
      if (!k) { A.toast('Bạn nhập mật khẩu máy chủ ở mục Đơn chuyển khoản trước đã. Khi bán thật, trang này đăng nhập bằng mật khẩu đó.', { type: 'warn', long: true }); return U().rerender(); }
      t.disabled = true; fetch(url, { method: 'POST', body: new URLSearchParams({ action: 'mentor_ord_list', key: k }) }).then((r) => r.json()).catch(() => ({ error: 'net' })).then((r) => { if (r.ok) { A.auth.adminOk(); return set(); } A.toast(r.error === 'key' ? 'Mật khẩu máy chủ trên máy này chưa đúng. Bạn nhập lại ở mục Đơn chuyển khoản.' : 'Chưa kết nối được máy chủ nên chưa bật được. Bạn thử lại nhé.', { type: 'warn', long: true }); U().rerender(); }); return; }
    A.dialog({ cls: 'dlg-sm', title: 'Quay lại chế độ dùng thử?', html: '<p class="muted">Sau khi xuất bản, ai bấm mua cũng được mở khóa mà không trả tiền.</p>', ok: 'Tắt bán thật', cancel: 'Giữ nguyên' }).then((ok) => { if (ok) set(); else U().rerender(); }); });
  if (U() && U().route() === 'moban') U().rerender();
})(window.App);
