/* Luồng bán: admin › Việc cần xử lý › Đơn chuyển khoản (docs/luong/ban-khoa.md). Đơn học viên chuyển khoản qua QR nằm ở máy chủ (scripts/apps-script/order.gs).
   Nhân viên đối chiếu sao kê ngân hàng (số tiền + nội dung chuyển khoản), bấm "Đã nhận tiền": app của học viên tự mở khóa trong vòng vài giây khi đang mở,
   hoặc lần mở app sau. Đăng nhập máy chủ bằng mật khẩu máy chủ (như Tài trợ thành viên). admin.js gọi A.admPages.orders() để vẽ; nút dùng data-oda. */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const { esc } = A, U = () => A.adm;
  const X = { list: null, err: '', busy: false, at: 0, f: 'wait', q: '' };
  const KEY = () => (A.mq && A.mq.AKEY) || 'itts-mq-key', key = () => localStorage.getItem(KEY()) || '';
  const api = () => (A.afi && A.afi.api ? A.afi.api() : String((A.MENTOR_ROOM || {}).api || '').trim());
  const on = () => U() && U().route() === 'orders';
  const redraw = () => { if (on()) U().rerender(); };
  const send = (act, p) => {
    const u = api(); if (!u) return Promise.resolve({ ok: false, error: 'noapi' });
    const body = new URLSearchParams({ action: 'mentor_ord_' + act, key: key() }); Object.keys(p || {}).forEach((k) => body.set(k, String(p[k])));
    return fetch(u, { method: 'POST', body }).then((r) => r.json()).catch(() => ({ ok: false, error: 'net' }));
  };
  const load = (force) => { if (!key() || X.busy || (!force && Date.now() - X.at < 20000)) return Promise.resolve();
    X.busy = true; return send('list').then((r) => { X.busy = false; X.at = Date.now(); if (r.ok) { X.list = r.list; X.err = ''; } else X.err = r.error || 'net'; redraw(); if (r.ok && U() && U().navRedraw) { U().navRedraw(); if (U().route() === 'dash') U().rerender(); } }); };
  const errText = (e) => (e === 'key' ? 'Mật khẩu máy chủ chưa đúng.' : e === 'noapi' ? 'Chưa có địa chỉ máy chủ (mục Hỏi Mentor › Máy chủ). Đơn chuyển khoản cần máy chủ để nhận đơn.' : e === 'action' ? 'Máy chủ chưa có phần đơn chuyển khoản. Thử lại sau ít phút.' : e === 'paid' ? 'Đơn đã nhận tiền thì không hủy được. Bấm Bỏ xác nhận trước nếu nhập nhầm.' : 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi bấm Thử lại.');
  const ST = { wait: ['er-t-amb', 'Chờ tiền'], paid: ['er-t-grn', 'Đã nhận tiền'], off: ['', 'Đã hủy'] };
  const FIL = [['wait', 'Chờ tiền'], ['paid', 'Đã nhận tiền'], ['off', 'Đã hủy'], ['all', 'Tất cả']];
  const when = (t) => (t ? A.fmtDate(t) + ' ' + new Date(t).toTimeString().slice(0, 5) : '');
  const B = () => A.payInfo ? A.payInfo() : (A.PAYMENT || {});
  const setup = () => { const P = B(), miss = [!String(P.bankCode || '').trim() && 'Mã ngân hàng cho QR', !String(P.accountNo || '').trim() && 'Số tài khoản', !api() && 'địa chỉ máy chủ'].filter(Boolean);
    return P.qrLive === false ? `<p class="qtr-help">Đang tắt "Nhận tiền thật" ở Bán hàng › Thanh toán: học viên đang thanh toán mô phỏng, chưa có đơn mới ở đây.</p>`
      : miss.length ? `<p class="qtr-help">Còn thiếu ${miss.join(', ')} (Bán hàng › Thanh toán) nên trang thanh toán của học viên vẫn là mô phỏng. Điền đủ thì QR quét được và đơn về đây.</p>` : ''; };

  const page = () => {
    const head = `<div class="qtr-ph"><div><h1>Đơn chuyển khoản</h1><p class="qtr-mute">Đối chiếu sao kê ngân hàng (đúng số tiền và nội dung chuyển khoản), rồi bấm Đã nhận tiền. Tài khoản học viên tự mở khóa, không cần gửi mã.</p></div>${key() ? '<div class="qtr-ra"><button type="button" class="qtr-btn ghost" data-oda="reload">Tải lại</button></div>' : ''}</div>${setup()}`;
    if (!key() || X.err === 'key') return head + `<section class="qtr-card" style="max-width:560px"><h2>Nhập mật khẩu máy chủ để xem đơn</h2><p class="qtr-mute">${U().keyHint}</p>
      <form data-odaform="key" class="qtr-ra"><label class="vh" for="oda-key">Mật khẩu máy chủ</label>${U().pwBox('<input id="oda-key" class="qtr-in" type="password" autocomplete="off" placeholder="Mật khẩu máy chủ">', 'max-width:280px')}<button class="qtr-btn pri">Mở</button></form>${X.err === 'key' ? `<p class="mq-err" role="alert">${errText('key')}</p>` : ''}</section>`;
    if (!X.list) { if (!X.err) load(true); return head + (X.err ? `<section class="qtr-card"><p>${esc(errText(X.err))}</p><button type="button" class="qtr-btn ghost" data-oda="reload">Thử lại</button></section>` : `<section class="qtr-card">${U().busy('Đang tải đơn…')}</section>`); }
    load();
    const n = (f) => X.list.filter((o) => f === 'all' || o.st === f).length, nq = X.q.trim().toLowerCase();
    const M = X.list.filter((o) => (X.f === 'all' || o.st === X.f) && (!nq || [o.id, o.ref, o.name, o.phone, o.email].join(' ').toLowerCase().includes(nq)));
    const row = (o) => `<tr><td data-l="Đơn"><b class="mono">${esc(o.ref || o.id)}</b><br><span class="qtr-mute">${esc(when(o.at))}</span></td>
      <td data-l="Người mua"><b>${esc(o.name)}</b><br><span class="qtr-mute">${esc(o.phone)}${o.email ? ' · ' + esc(o.email) : ''}</span></td>
      <td data-l="Nội dung">${esc(o.what)}</td><td data-l="Số tiền" class="qtr-nowrap"><b>${A.money(o.total)}</b></td>
      <td data-l="Trạng thái"><span class="tag ${ST[o.st][0]}">${ST[o.st][1]}</span>${o.st === 'wait' ? `<br><span class="qtr-mute">${o.said ? 'Học viên báo đã chuyển ' + esc(when(o.said)) : 'Mới mở mã QR, chưa báo đã chuyển'}</span>` : ''}${o.doneAt ? `<br><span class="qtr-mute">${esc(when(o.doneAt))}${o.by ? ' · ' + esc(o.by) : ''}</span>` : ''}</td>
      <td class="act">${o.st === 'wait' ? `<button type="button" class="qtr-btn pri sm" data-oda="paid" data-id="${esc(o.id)}">Đã nhận tiền</button> <button type="button" class="qtr-btn ghost sm" data-oda="off" data-id="${esc(o.id)}">Hủy đơn</button>` : `<button type="button" class="qtr-btn ghost sm" data-oda="back" data-id="${esc(o.id)}">${o.st === 'paid' ? 'Bỏ xác nhận' : 'Mở lại'}</button>`}</td></tr>`;
    return head + `<div class="qtr-ra" role="group" aria-label="Lọc đơn" style="margin:0 0 12px">${FIL.map(([f, t]) => `<button type="button" class="qtr-btn ${X.f === f ? 'pri' : 'ghost'} sm" data-oda="f" data-v="${f}" aria-pressed="${X.f === f}">${t} <small>${n(f)}</small></button>`).join('')}
      <label class="vh" for="oda-q">Tìm đơn</label><input id="oda-q" class="qtr-in" data-odaq placeholder="Tìm mã đơn, tên, số điện thoại" value="${esc(X.q)}" style="max-width:280px"></div>
      ${M.length ? `<section class="qtr-card flush"><table class="qtr-tbl"><thead><tr><th>Đơn</th><th>Người mua</th><th>Nội dung</th><th>Số tiền</th><th>Trạng thái</th><th></th></tr></thead><tbody>${M.map(row).join('')}</tbody></table></section>`
        : `<section class="qtr-card"><p class="qtr-mute">${X.f === 'wait' ? 'Không có đơn nào đang chờ tiền.' : 'Chưa có đơn nào ở mục này.'}</p></section>`}
      <section class="qtr-card" style="max-width:560px"><h2>Học viên quên mật khẩu</h2><p class="qtr-mute">Hỏi đúng tên và đơn đã mua trước khi đặt lại. App cấp mật khẩu tạm 6 số, dùng được 24 giờ. Chỉ gửi vào đúng số Zalo của tài khoản đó.</p>
      <form data-odaform="reset" class="qtr-ra"><label class="vh" for="oda-ph">Số điện thoại học viên</label><input id="oda-ph" class="qtr-in" type="tel" inputmode="numeric" placeholder="Số điện thoại học viên" style="max-width:240px"><button class="qtr-btn ghost">Đặt lại mật khẩu</button></form></section>`;
  };
  A.admPages = Object.assign(A.admPages || {}, { orders: page });
  /* Số đơn chờ tiền ở menu, Tổng quan; danh sách cho ô tìm trên cùng (admin.js). Máy này đã nhập mật khẩu thì tự tải khi mở trang quản trị */
  A.ordAdmin = { waiting: () => (X.list || []).filter((o) => o.st === 'wait').length, list: () => X.list || [] };
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-ordq]'); if (a) { X.q = a.dataset.ordq; X.f = 'all'; } }, true); /* bấm một đơn ở kết quả tìm: mở trang đã lọc đúng đơn */

  const ask = (t, h, ok) => A.dialog({ cls: 'dlg-sm', title: esc(t), html: `<p class="muted">${h}</p>`, ok, cancel: 'Thôi' });
  const act = (b, a, id, msg) => A.busyBtn(send(a, { id, by: (A.adm && A.adm.who && A.adm.who()) || 'Quản trị' }).then((r) => {
    if (!r.ok) { A.toast(errText(r.error), { type: 'warn' }); return; }
    const i = X.list.findIndex((o) => o.id === id); if (i >= 0) X.list[i] = r.o; U().log('Đơn chuyển khoản ' + (r.o.ref || id) + ': ' + msg); A.toast(msg, 'ok'); redraw();
  }), b);
  const resetPw = (f) => { const v = f.querySelector('input').value.replace(/\D/g, ''); if (!/^0\d{9}$/.test(v)) { A.toast('Số điện thoại cần đủ 10 số.', { type: 'warn' }); return; }
    ask('Cấp mật khẩu tạm?', `App cấp mật khẩu tạm cho số <b>${esc(v)}</b>. Mật khẩu cũ hết dùng khi học viên đăng nhập bằng mật khẩu tạm.`, 'Cấp mật khẩu').then((ok) => { if (!ok) return;
      A.busyBtn(fetch(api(), { method: 'POST', body: new URLSearchParams({ action: 'mentor_tk_reset', key: key(), phone: v }) }).then((r) => r.json()).catch(() => ({ error: 'net' })).then((r) => { if (r.ok) { U().log('Đặt lại mật khẩu học viên ' + v); f.reset(); } if (r.ok) { const n = A.esc(r.name || 'Học viên'), t = `Mật khẩu tạm của ${r.name || 'bạn'} (${v}): ${r.tam}. Dùng được trong 24 giờ. Đăng nhập xong bạn đổi mật khẩu ở Hồ sơ nhé.`; A.dialog({ cls: 'dlg-sm', title: 'Mật khẩu tạm', html: `<p>${n}: <b style="font-size:22px;letter-spacing:2px">${A.esc(r.tam)}</b></p><p class="muted">Gửi vào Zalo số ${A.esc(v)}. Đóng hộp này là không xem lại được.</p>`, ok: 'Chép tin nhắn', cancel: 'Đóng' }).then((ok) => { if (ok && navigator.clipboard) navigator.clipboard.writeText(t).then(() => A.toast('Đã chép tin nhắn'), () => A.toast(t, { long: true })); }); return; }
        A.toast(r.error === 'none' ? 'Chưa có tài khoản nào với số này.' : errText(r.error), { type: 'warn' }); }), f.querySelector('button')); }); };
  document.addEventListener('submit', (e) => { if (!(e.target.dataset && e.target.dataset.odaform)) return; e.preventDefault(); if (e.target.dataset.odaform === 'reset') return resetPw(e.target); localStorage.setItem(KEY(), e.target.querySelector('input').value.trim()); X.err = ''; X.list = null; redraw(); });
  document.addEventListener('input', (e) => { if (!(e.target.dataset && 'odaq' in e.target.dataset)) return; X.q = e.target.value; const pos = e.target.selectionStart; redraw(); const el = document.getElementById('oda-q'); if (el) { el.focus(); el.setSelectionRange(pos, pos); } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-oda]'); if (!b) return; const k = b.dataset.oda, id = b.dataset.id, o = X.list && X.list.find((x) => x.id === id);
    if (k === 'reload') { X.err = ''; A.busyBtn(load(true), b); }
    else if (k === 'f') { X.f = b.dataset.v; redraw(); }
    else if (k === 'paid') ask('Đã nhận đủ tiền?', `Sao kê có khoản <b>${A.money(o.total)}</b> với nội dung <b>${esc(o.ref)}</b> từ ${esc(o.name)}? Bấm xác nhận là tài khoản học viên tự mở khóa.`, 'Đã nhận tiền').then((ok) => ok && act(b, 'paid', id, 'Đã xác nhận nhận tiền'));
    else if (k === 'off') ask('Hủy đơn này?', 'Dùng khi học viên không chuyển hoặc đặt nhầm. Học viên thấy báo đơn đã hủy.', 'Hủy đơn').then((ok) => ok && act(b, 'off', id, 'Đã hủy đơn'));
    else if (k === 'back') ask(o.st === 'paid' ? 'Bỏ xác nhận?' : 'Mở lại đơn?', o.st === 'paid' ? 'Chỉ dùng khi bấm nhầm. Khóa học viên đã được mở không tự đóng; cần thì xử lý ở Học viên.' : 'Đơn về lại Chờ tiền. Bấm Đã nhận tiền sau đó thì tài khoản học viên vẫn tự mở khóa (trong 7 ngày từ lúc hủy).', o.st === 'paid' ? 'Bỏ xác nhận' : 'Mở lại').then((ok) => ok && act(b, 'back', id, o.st === 'paid' ? 'Đã bỏ xác nhận' : 'Đã mở lại đơn'));
  });
  /* Đứng ở trang này thì tự tải lại mỗi 30 giây (đơn mới) */
  setInterval(() => { if (!document.hidden && key() && !window.ITTS_PORTAL && (on() || Date.now() - X.at > 120000)) load(); }, 30000);
  setTimeout(() => { if (key() && api() && !window.ITTS_PORTAL && !/[?&]embed=1/.test(location.search)) load(); }, 1500);
  if (U() && on()) redraw();
})(window.App);
