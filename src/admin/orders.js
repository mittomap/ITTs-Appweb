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
    X.busy = true; return send('list').then((r) => { X.busy = false; X.at = Date.now(); if (r.ok) { X.list = r.list; X.err = ''; } else X.err = r.error || 'net'; redraw(); if (r.ok && U() && U().navRedraw) { U().navRedraw(); } if (U() && U().route() === 'dash' && (document.activeElement || {}).id !== 'oda-key') U().rerender(); }); };
  const errText = (e) => (e === 'key' ? 'Mật khẩu máy chủ chưa đúng.' : e === 'noapi' ? 'Chưa có địa chỉ máy chủ (mục Hỏi Mentor › Máy chủ). Đơn chuyển khoản cần máy chủ để nhận đơn.' : e === 'action' ? 'Máy chủ chưa có phần đơn chuyển khoản. Thử lại sau ít phút.' : e === 'bad' ? 'Máy chủ không nhận thao tác này. Bấm Tải lại rồi xem lại đơn.' : e === 'paid' ? 'Đơn đã nhận tiền thì không hủy được. Bấm Bỏ xác nhận trước nếu nhập nhầm.' : 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi bấm Thử lại.');
  const ST = { wait: ['er-t-amb', 'Chưa xác nhận tiền'], paid: ['er-t-grn', 'Đã nhận tiền'], off: ['', 'Đã hủy'] };
  const FIL = [['wait', 'Chưa xác nhận'], ['paid', 'Đã nhận tiền'], ['off', 'Đã hủy'], ['due', 'Cần hoàn tiền'], ['all', 'Tất cả']];
  /* Đơn đã hủy mà khách đã chuyển tiền, chưa bấm Đã hoàn tiền */
  const due = (o) => o.st === 'off' && gotOf(o) > 0, inF = (o, f) => f === 'all' || (f === 'due' ? due(o) : o.st === f);
  const when = (t) => U().dtx(t);
  /* Tìm đơn: bỏ dấu, chữ hoa thường, khoảng trắng, gạch nối. Dán cả dòng nội dung trên sao kê cũng ra đúng đơn */
  const nrm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]/g, '');
  const hit = (o, q) => { const k = nrm(q); return !k || [o.id, o.ref, o.name, o.phone, o.email, o.what].some((x) => nrm(x).includes(k)) || (nrm(o.id).length > 5 && k.includes(nrm(o.id))); };
  /* Ghi chú khách chuyển thiếu: số đã nhận, lưu trên máy chủ (o.got, order.gs act lack). Máy chủ bản cũ chưa có act này thì giữ trên máy này như trước */
  const NK = 'itts-ord-thieu', notes = () => { try { return JSON.parse(localStorage.getItem(NK) || '{}') || {}; } catch (e) { return {}; } };
  const noteSet = (id, v) => { const N = notes(); if (v) N[id] = { got: v, at: Date.now() }; else delete N[id]; try { localStorage.setItem(NK, JSON.stringify(N)); return true; } catch (e) { return false; } };
  const gotOf = (o) => +o.got || (notes()[o.id] || {}).got || 0;
  const lack = (o) => { const g = gotOf(o); return g && o.st === 'wait' && g < o.total ? { got: g, less: o.total - g } : null; };
  /* Tên người bấm: hỏi ngay trong hộp xác nhận, máy này nhớ cho lần sau */
  const WK = 'itts-adm-ten', me = () => String(localStorage.getItem(WK) || '').trim(), whoF = () => `<label class="qtr-f" style="margin-top:12px"><span>Tên bạn (ghi vào đơn)</span><input id="oda-who" class="qtr-in" maxlength="60" autocomplete="name" placeholder="Ví dụ: Hoa" value="${esc(me())}"></label>`;
  const who = (o) => `<b>${esc(o.name)}</b> · đơn <b class="mono">${esc(o.ref || o.id)}</b> · <b>${A.money(o.total)}</b>`;
  const B = () => A.payInfo ? A.payInfo() : (A.PAYMENT || {});
  const setup = () => { const P = B(), miss = [!String(P.bankCode || '').trim() && 'Mã ngân hàng cho QR', !String(P.accountNo || '').trim() && 'Số tài khoản', !api() && 'địa chỉ máy chủ'].filter(Boolean);
    return P.qrLive === false ? `<p class="qtr-help">Đang tắt "Nhận tiền thật" ở Bán hàng › Thanh toán: học viên đang thanh toán mô phỏng, chưa có đơn mới ở đây.</p>`
      : miss.length ? `<p class="qtr-help">Còn thiếu ${miss.join(', ')} (Bán hàng › Thanh toán) nên trang thanh toán của học viên vẫn là mô phỏng. Điền đủ thì QR quét được và đơn về đây.</p>` : ''; };

  const page = () => {
    const head = `<div class="qtr-ph"><div><h1>Đơn chuyển khoản</h1><p class="qtr-mute">Đơn hiện ở đây từ lúc khách đặt, chưa chắc khách đã chuyển. Bạn xem sao kê ngân hàng, đúng số tiền và nội dung thì bấm Xác nhận đã nhận tiền, khóa của học viên tự mở.</p></div>${key() ? '<div class="qtr-ra"><button type="button" class="qtr-btn ghost" data-oda="reload">Tải lại</button></div>' : ''}</div>${setup()}`;
    if (!key() || X.err === 'key') return head + `<section class="qtr-card" style="max-width:560px"><h2>Nhập mật khẩu máy chủ để xem đơn</h2><p class="qtr-mute">${U().keyHint}</p>
      <form data-odaform="key" class="qtr-ra"><label class="vh" for="oda-key">Mật khẩu máy chủ</label>${U().pwBox('<input id="oda-key" class="qtr-in" type="password" autocomplete="off" placeholder="Mật khẩu máy chủ">', 'max-width:280px')}<button class="qtr-btn pri">Mở</button></form>${X.err === 'key' ? `<p class="mq-err" role="alert">${errText('key')}</p>` : ''}</section>`;
    if (!X.list) { if (!X.err) load(true); return head + (X.err ? `<section class="qtr-card"><p>${esc(errText(X.err))}</p><button type="button" class="qtr-btn ghost" data-oda="reload">Thử lại</button></section>` : `<section class="qtr-card">${U().busy('Đang tải đơn…')}</section>`); }
    load();
    const n = (f) => X.list.filter((o) => inF(o, f)).length, nq = X.q.trim();
    const M = X.list.filter((o) => inF(o, X.f) && hit(o, nq));
    const row = (o) => `<tr><td data-l="Đơn"><b class="mono">${esc(o.ref || o.id)}</b><br><span class="qtr-mute">Khách đặt đơn lúc ${esc(when(o.at))}</span></td>
      <td data-l="Người mua"><b>${esc(o.name)}</b><br><span class="qtr-mute">${esc(o.phone)}${o.email ? ' · ' + esc(o.email) : ''}</span></td>
      <td data-l="Nội dung">${esc(o.what)}</td><td data-l="Số tiền"><b class="qtr-nowrap">${A.money(o.total)}</b>${lack(o) ? `<br><span class="tag er-t-red">Thiếu ${A.money(lack(o).less)}</span>` : due(o) ? `<br><span class="tag er-t-red">Cần hoàn ${A.money(gotOf(o))}</span>` : o.st === 'wait' && gotOf(o) >= o.total ? `<br><span class="tag er-t-amb">Đã nhận ${A.money(gotOf(o))}, chưa xác nhận</span>` : ''}${o.refunded ? `<br><span class="tag er-t-grn">Đã hoàn ${A.money(o.refunded)}</span><br><span class="qtr-mute">${esc(when(o.refundAt))}${o.refundBy ? ' · ' + esc(o.refundBy) : ''}</span>` : ''}</td>
      <td data-l="Trạng thái"><span class="tag ${ST[o.st][0]}">${ST[o.st][1]}</span>${o.st === 'wait' ? `<br><span class="qtr-mute">${o.said ? 'Học viên báo đã chuyển ' + (o.more ? 'nốt phần thiếu ' : '') + esc(when(o.said)) : 'Mới mở mã QR, chưa báo đã chuyển'}</span>` : ''}${o.doneAt ? `<br><span class="qtr-mute">${o.st === 'off' ? 'Hủy' : 'Xác nhận'} lúc ${esc(when(o.doneAt))}${o.by ? ' · ' + esc(o.by) : ''}</span>` : ''}${o.st === 'off' && o.why ? `<br><span class="qtr-mute">Lý do: ${esc(o.why)}</span>` : ''}</td>
      <td class="act"><div class="oda-acts">${o.st === 'wait' ? `<button type="button" class="qtr-btn pri sm" data-oda="paid" data-id="${esc(o.id)}">Xác nhận đã nhận tiền</button> <button type="button" class="qtr-btn ghost sm" data-oda="lack" data-id="${esc(o.id)}">Chuyển thiếu</button> <button type="button" class="qtr-btn ghost sm" data-oda="off" data-id="${esc(o.id)}">Hủy đơn</button>` : `${due(o) ? `<button type="button" class="qtr-btn pri sm" data-oda="refund" data-id="${esc(o.id)}">Đã hoàn tiền</button> ` : ''}<button type="button" class="qtr-btn ghost sm" data-oda="back" data-id="${esc(o.id)}">${o.st === 'paid' ? 'Bỏ xác nhận' : 'Mở lại'}</button>`}${o.phone ? ` <button type="button" class="qtr-btn ghost sm" data-oda="zalo" data-id="${esc(o.id)}">${A.icon && A.icon.zalo ? A.icon.zalo(14) + ' ' : ''}Nhắn Zalo</button>` : ''}</div></td></tr>`;
    return head + `<div class="qtr-chips" role="group" aria-label="Lọc đơn">${FIL.filter(([f]) => f !== 'due' || n('due') || X.f === 'due').map(([f, t]) => `<button type="button" class="qtr-chip" data-oda="f" data-v="${f}" aria-pressed="${X.f === f}">${t} <small>${n(f)}</small></button>`).join('')}
      <label class="vh" for="oda-q">Tìm đơn</label><input id="oda-q" class="qtr-in" data-odaq placeholder="Tìm mã đơn, tên, số điện thoại" value="${esc(X.q)}" style="max-width:280px"></div>
      ${M.length ? `<section class="qtr-card flush"><table class="qtr-tbl xep"><thead><tr><th>Đơn</th><th>Người mua</th><th>Nội dung</th><th>Số tiền</th><th>Trạng thái</th><th></th></tr></thead><tbody>${M.map(row).join('')}</tbody></table></section>`
        : `<section class="qtr-card"><p class="qtr-mute">${nq ? 'Không tìm thấy đơn nào. Bạn thử số điện thoại hoặc tên khách.' : X.f === 'wait' ? 'Không có đơn nào chưa xác nhận tiền.' : X.f === 'due' ? 'Không còn đơn nào cần hoàn tiền.' : 'Chưa có đơn nào ở mục này.'}</p></section>`}
      <section class="qtr-card" style="max-width:560px"><h2>Học viên quên mật khẩu</h2><p class="qtr-mute">Hỏi đúng tên và đơn đã mua trước khi đặt lại. App cấp mật khẩu tạm 6 số, dùng được 24 giờ. Chỉ gửi vào đúng số Zalo của tài khoản đó.</p>
      <form data-odaform="reset" class="qtr-ra"><label class="vh" for="oda-ph">Số điện thoại học viên</label><input id="oda-ph" class="qtr-in" type="tel" inputmode="numeric" placeholder="Số điện thoại học viên" style="max-width:240px"><button class="qtr-btn ghost">Đặt lại mật khẩu</button></form></section>${capCard()}`;
  };
  A.admPages = Object.assign(A.admPages || {}, { orders: page });
  /* Số đơn chờ tiền ở menu, Tổng quan; danh sách cho ô tìm trên cùng (admin.js). Máy này đã nhập mật khẩu thì tự tải khi mở trang quản trị */
  A.ordAdmin = { /* need: máy chưa nhập mật khẩu; busy: chưa có số mới; at: lúc cập nhật; fresh: Tổng quan mở ra là tải ngay (bản cũ hơn 10 giây) */
    askMe: (...z) => askMe(...z), state: () => ({ bad: !!key() && X.err === 'key', need: !!api() && (!key() || X.err === 'key'), busy: !!key() && !!api() && (X.busy || (!X.list && !X.err)), err: key() && X.err && X.err !== 'key' ? errText(X.err) : '', at: X.at }), fresh: () => { if (key() && api() && Date.now() - X.at > 10000) load(true); },
    waiting: () => (X.list || []).filter((o) => o.st === 'wait').length, refunds: () => (X.list || []).filter(due), gotOf, list: () => X.list || [], hit };
  document.addEventListener('click', (e) => { const g = e.target.closest && e.target.closest('[data-ordf]'); if (g) { X.f = g.dataset.ordf; X.q = ''; return; } const a = e.target.closest && e.target.closest('[data-ordq]'); if (a) { X.q = a.dataset.ordq; X.f = 'all'; if (U() && U().searchOff) U().searchOff(); } }, true); /* bấm một đơn ở kết quả tìm: mở trang đã lọc đúng đơn */

  const ask = (t, h, ok, no) => A.dialog({ cls: 'dlg-sm', title: esc(t), html: `<div class="muted dlg-who">${h}</div>`, ok, cancel: no || 'Thôi' });
  /* Máy chủ bản cũ trả 'id' hoặc 'action' cho act lack: ghi tạm trên máy này và nói rõ */
  const gotSet = (o, g, msg) => send('lack', { id: o.id, got: g }).then((r) => {
    if (r.ok) { noteSet(o.id, 0); const i = X.list.findIndex((x) => x.id === o.id); if (i >= 0) X.list[i] = r.o; U().log('Đơn chuyển khoản ' + (o.ref || o.id) + ': ' + msg); A.toast(msg, 'ok'); }
    else if (/^(id|action)$/.test(r.error)) { if (noteSet(o.id, g)) { o.got = 0; A.toast(msg + '. Ghi chú chỉ lưu trên máy này.', 'ok'); } else A.toast('Máy hết chỗ lưu nên chưa ghi được.', { type: 'err' }); }
    else A.toast(errText(r.error), { type: 'warn' });
    redraw(); });
  /* Hộp xác nhận có ô tên người bấm; bỏ trống thì hỏi lại */
  const askMe = (t, h, ok, no) => { let v = me(); const f = (e) => { if (e.target.id === 'oda-who') v = e.target.value; }; document.addEventListener('input', f);
    return ask(t, (typeof h === 'function' ? h() : h) + whoF(), ok, no).then((y) => { document.removeEventListener('input', f); if (!y) return false; v = v.trim(); if (!v) { A.toast('Bạn ghi tên mình để biết ai đã xác nhận đơn.', { type: 'warn' }); return askMe(t, h, ok, no); } try { localStorage.setItem(WK, v); } catch (e) { /* bỏ qua */ } return true; }); };
  const lackDlg = (o) => { let v = gotOf(o) ? String(gotOf(o)) : ''; const f = (e) => { if (e.target.id === 'oda-got') v = e.target.value; }; document.addEventListener('input', f);
    A.dialog({ cls: 'dlg-sm', title: 'Khách chuyển thiếu?', html: `<p class="muted dlg-who">${who(o)}</p><label class="qtr-f"><span>Số tiền đã nhận</span><input id="oda-got" class="qtr-in" inputmode="numeric" placeholder="Ví dụ ${esc(A.money(Math.max(1000, Math.round(o.total * 0.6 / 1000) * 1000)).replace(/[^\d.]/g, ''))}" value="${v ? esc(A.money(+v).replace(/[^\d.]/g, '')) : ''}"></label><p class="muted">App ghi giúp bạn còn thiếu bao nhiêu để nhắc khách. Khóa chưa mở. Để trống là xóa ghi chú.</p>`, ok: 'Lưu ghi chú', cancel: 'Thôi' }).then((ok) => { document.removeEventListener('input', f); if (!ok) return;
      const g = +String(v).replace(/\D/g, ''); if (g >= o.total) { A.toast('Số này đã đủ tiền đơn. Bạn bấm Xác nhận đã nhận tiền nhé.', { type: 'warn' }); return; }
      gotSet(o, g, g ? 'Đã ghi còn thiếu ' + A.money(o.total - g) : 'Đã xóa ghi chú'); });
    setTimeout(() => { const i = document.getElementById('oda-got'); if (i) i.focus(); }, 60); };
  const act = (b, a, id, msg, more) => A.busyBtn(send(a, Object.assign({ id, by: me() || 'Quản trị' }, more)).then((r) => {
    if (!r.ok) { A.toast(errText(r.error), { type: 'warn' }); return; }
    const i = X.list.findIndex((o) => o.id === id); if (i >= 0) X.list[i] = r.o; if (a === 'paid') noteSet(id, 0); U().log('Đơn chuyển khoản ' + (r.o.ref || id) + ': ' + msg); A.toast(msg, 'ok'); redraw();
  }), b);
  /* Hoàn tiền: máy chủ giữ số tiền, giờ, tên người hoàn. Máy chủ bản cũ chưa có act refund thì chỉ xóa lời nhắc như trước, và nói rõ */
  const refund = (b, o) => { const g = gotOf(o); return A.busyBtn(send('refund', { id: o.id, got: g, by: me() || 'Quản trị' }).then((r) => {
    if (!r.ok && /^(id|action)$/.test(r.error)) return gotSet(o, 0, 'Đã ghi hoàn tiền').then(() => A.toast('Máy chủ bản cũ chưa giữ được số tiền đã hoàn. Bạn ghi lại số này nhé: ' + A.money(g), { type: 'warn', long: true }));
    if (!r.ok) { A.toast(errText(r.error), { type: 'warn' }); return; }
    noteSet(o.id, 0); const i = X.list.findIndex((x) => x.id === o.id); if (i >= 0) X.list[i] = r.o; U().log('Đơn chuyển khoản ' + (o.ref || o.id) + ': đã hoàn ' + A.money(r.o.refunded)); A.toast('Đã ghi hoàn ' + A.money(g), 'ok'); redraw(); }), b); };
  /* Tin nhắn soạn sẵn theo tình trạng đơn; nhân viên đọc lại, sửa được trước khi gửi từ Zalo của mình */
  const ztext = (o) => { const L = lack(o), g = gotOf(o), hi = `Chào ${o.name || 'bạn'}, The Tutors nhắn bạn về đơn ${o.ref || o.id} (${o.what}, ${A.money(o.total)}). `;
    return hi + (L ? `The Tutors đã nhận ${A.money(L.got)}, còn thiếu ${A.money(L.less)}. Bạn chuyển thêm ${A.money(L.less)} với nội dung ${o.ref || o.id} nhé. Đủ tiền thì khóa học mở ngay trên app.`
      : o.st === 'off' ? `Đơn này đã hủy${o.why ? ` vì ${o.why.charAt(0).toLowerCase() + o.why.slice(1).replace(/[.\s]+$/, '')}` : ''}. ` + (g ? `The Tutors sẽ hoàn lại ${A.money(g)} bạn đã chuyển. Bạn gửi giúp số tài khoản nhận tiền nhé.` : o.refunded ? `The Tutors đã hoàn lại ${A.money(o.refunded)}, bạn kiểm tra tài khoản giúp nhé.` : 'Bạn vẫn muốn học thì đặt lại đơn trên app, hoặc nhắn lại đây nhé.')
      : o.st === 'paid' ? 'The Tutors đã nhận đủ tiền. Bạn mở app là vào học được nhé.'
      : o.said ? 'The Tutors chưa thấy khoản tiền này trong tài khoản. Bạn gửi giúp ảnh chuyển khoản thành công nhé.' : 'Bạn cần hỗ trợ gì khi chuyển khoản thì nhắn lại đây nhé.'); };
  const zalo = (o) => { let v = ztext(o); const f = (e) => { if (e.target.id === 'oda-zt') v = e.target.value; }; document.addEventListener('input', f);
    A.dialog({ cls: 'dlg-sm', title: 'Nhắn Zalo cho khách', html: `<p class="muted dlg-who">${esc(o.name)} · ${esc(o.phone)}</p><label class="qtr-f"><span>Tin nhắn (sửa được)</span><textarea id="oda-zt" class="qtr-in" rows="7">${esc(v)}</textarea></label><p class="muted">App chép sẵn tin rồi mở Zalo của số này. Bạn dán vào khung chat và bấm gửi.</p>`, ok: 'Chép và mở Zalo', cancel: 'Thôi' }).then((ok) => { document.removeEventListener('input', f); if (!ok) return;
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(() => A.toast('Đã chép tin nhắn', 'ok'), () => A.toast('Máy chưa cho chép. Bạn mở lại hộp này và chép tay.', { type: 'warn' }));
      window.open('https://zalo.me/' + String(o.phone).replace(/\D/g, ''), '_blank', 'noopener'); }); };
  /* Hủy đơn: hỏi luôn khách đã chuyển bao nhiêu (kể cả đủ tiền), để khoản phải hoàn không bị quên. Để trống là chưa nhận đồng nào */
  const offDlg = (b, o) => { const ch = (n) => A.money(n).replace(/[^\d.]/g, ''); let y = '', v = gotOf(o) ? ch(gotOf(o)) : '';
    const num = () => +String(v).replace(/\D/g, '') || 0, tell = () => { const el = document.getElementById('oda-due'), g = num(); if (el) el.innerHTML = g ? `Cần hoàn <b>${A.money(g)}</b>. Đơn nằm ở mục Cần hoàn tiền cho tới khi bạn bấm Đã hoàn tiền.` : 'Khách chưa chuyển thì để trống. Bạn xem sao kê trước nhé.'; };
    const f = (e) => { if (e.target.id === 'oda-why') y = e.target.value; if (e.target.id === 'oda-rec') { const g = +e.target.value.replace(/\D/g, ''); v = g ? ch(g) : ''; e.target.value = v; tell(); } };
    const full = (e) => { if (!(e.target.closest && e.target.closest('[data-odafull]'))) return; e.preventDefault(); v = ch(o.total); const i = document.getElementById('oda-rec'); if (i) i.value = v; tell(); };
    document.addEventListener('input', f); document.addEventListener('click', full, true);
    const html = () => { setTimeout(tell, 0); return `${who(o)}<label class="qtr-f" style="margin-top:12px"><span>Khách đã chuyển bao nhiêu?</span><input id="oda-rec" class="qtr-in" inputmode="numeric" placeholder="0" value="${esc(v)}"></label><button type="button" class="qtr-btn ghost sm" data-odafull>Đã chuyển đủ ${A.money(o.total)}</button><p class="qtr-help" id="oda-due" role="status" style="margin-top:8px"></p>
      <label class="qtr-f" style="margin-top:12px"><span>Lý do hủy (học viên đọc được)</span><input id="oda-why" class="qtr-in" maxlength="160" placeholder="Ví dụ: bạn đặt trùng đơn" value="${esc(y)}"></label><p class="qtr-help">Khóa không mở và app báo cho học viên. Hủy nhầm thì vào mục Đã hủy, bấm Mở lại.</p>`; };
    askMe('Hủy đơn này?', html, 'Hủy đơn', 'Giữ đơn').then((ok) => { document.removeEventListener('input', f); document.removeEventListener('click', full, true); if (!ok) return; const g = num();
      if (g > 100000000) { A.toast('Số tiền này lớn quá, bạn xem lại nhé.', { type: 'warn' }); return; }
      act(b, 'off', o.id, g ? 'Đã hủy đơn, cần hoàn ' + A.money(g) : 'Đã hủy đơn', { why: y.trim(), got: g }).then(() => { const x = X.list.find((z) => z.id === o.id); if (x && x.st === 'off' && (+x.got || 0) !== g) return gotSet(x, g, 'Đã ghi cần hoàn ' + A.money(g)); /* máy chủ bản cũ chưa nhận số tiền cùng lúc hủy */ }); }); };
  /* Cấp khóa, ngày Mentor cho học viên trả tiền ngoài app (học 1-1), đền bù, học bổng. Máy chủ: tk.gs act cap; app học viên tự nhận khi mở lại */
  const kyGoi = () => { const S = []; (A.examList ? A.examList() : ['VSTEP', 'APTIS', 'TOEIC']).forEach((x) => { if (!S.some((y) => A.packOf(y).includes(x))) S.push(x); }); return S; };
  const CAP = { phone: '', kt: '', thang: '', ngay: '', ly: '' };
  const capCard = () => { const K = kyGoi(), T = A.TUTOR || {}, f = (k, t, a) => `<label class="qtr-f"><span>${t}</span><input class="qtr-in" data-odacap="${k}" value="${esc(CAP[k])}" ${a}></label>`;
    return `<section class="qtr-card" style="max-width:560px"><h2>Cấp khóa, ngày Mentor cho học viên</h2><p class="qtr-mute">Dùng khi học viên đóng tiền ngoài app (học 1-1), được đền bù hoặc học bổng. App của học viên tự mở khi vào lại. Chưa có tài khoản thì cấp trước, học viên tạo tài khoản bằng đúng số này là nhận.</p>
      ${T.on ? `<p><button type="button" class="qtr-btn ghost sm" data-oda="cap11" style="white-space:normal;text-align:left">Điền theo học 1-1: ${+T.appMonths || 0} tháng app, ${+T.mentorDays || 0} ngày Mentor</button></p>` : ''}
      <form data-odaform="cap" class="oda-cap">${f('phone', 'Số điện thoại tài khoản', 'type="tel" inputmode="numeric" placeholder="09..."')}
        <label class="qtr-f"><span>Khóa học</span><select class="qtr-in" data-odacap="kt">${K.map((x) => `<option value="${esc(x)}"${(CAP.kt || K[0]) === x ? ' selected' : ''}>${esc(A.packName(x))}</option>`).join('')}</select></label>
        <div class="oda-2">${f('thang', 'Số tháng học (0 đến 36)', 'type="number" min="0" max="36" inputmode="numeric" placeholder="0"')}${f('ngay', 'Số ngày Mentor (0 đến 60)', 'type="number" min="0" max="60" inputmode="numeric" placeholder="0"')}</div>
        ${f('ly', 'Lý do (học viên đọc được)', 'maxlength="80" placeholder="Ví dụ: Học 1-1 VSTEP B1"')}<div><button class="qtr-btn pri">Xem tài khoản rồi cấp</button></div></form></section>`; };
  const capGui = (p) => fetch(api(), { method: 'POST', body: new URLSearchParams(Object.assign({ action: 'mentor_tk_cap', key: key() }, p)) }).then((r) => r.json()).catch(() => ({ error: 'net' }));
  const capGoi = (c) => [+c.thang > 0 ? `${c.thang} tháng ${A.packName(c.kt)}` : '', +c.ngay > 0 ? `${c.ngay} ngày Mentor` : ''].filter(Boolean).join(', ');
  const capDi = (f) => { const v = CAP.phone.replace(/\D/g, ''), th = +CAP.thang || 0, ng = +CAP.ngay || 0, kt = CAP.kt || kyGoi()[0], bad = !/^0\d{9}$/.test(v) ? 'Số điện thoại cần đủ 10 số.' : !th && !ng ? 'Bạn nhập số tháng học hoặc số ngày Mentor.' : th < 0 || th > 36 || ng < 0 || ng > 60 || th % 1 || ng % 1 ? 'Số tháng từ 0 đến 36, số ngày từ 0 đến 60.' : '';
    if (bad) { A.toast(bad, { type: 'warn' }); return; } const loi = (r) => A.toast(r.error === 'nhan' ? 'Học viên đã nhận rồi nên không thu lại được.' : /^(action|bad)$/.test(r.error) ? 'Máy chủ chưa cập nhật phần này, bạn thử lại sau ít phút.' : errText(r.error), { type: 'warn' });
    const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), moi = { kt, thang: th, ngay: ng };
    A.busyBtn(capGui({ phone: v, xem: '1' }).then((r) => { if (!r.ok) return loi(r); const C = (r.cap || []).slice(-3).reverse();
      ask('Cấp cho học viên này?', `${r.co ? `Tài khoản <b>${esc(r.name || 'Chưa có tên')}</b>, số <b>${esc(v)}</b>.<br>Đang có: ${esc(r.what || 'chưa có khóa nào')}.` : `<b>Số ${esc(v)} chưa có tài khoản.</b> Bạn xem lại số. Đúng số thì học viên tạo tài khoản bằng số này là nhận.`}${C.length ? `<br><br>Đã cấp trước đó:${C.map((c) => `<br>${esc(capGoi(c) + ', ' + when(c.at) + (c.by ? ', ' + c.by : ''))}: ${c.nhan ? 'đã nhận' : `chưa nhận <button type="button" class="qtr-btn ghost sm" data-odathu="${esc(c.id)}" data-p="${esc(v)}">Thu lại</button>`}`).join('')}` : ''}<br><br>Sẽ cấp <b>${esc(capGoi(moi))}</b>. Khóa đang còn hạn thì cộng thêm tháng.${ng ? ` Ngày Mentor dùng trong ${A.MENTOR_VALID} tháng kể từ hôm nay.` : ''} Học viên nhận rồi thì không thu lại được.`, 'Cấp').then((ok) => { if (!ok) return;
        const di = () => capGui(Object.assign({ phone: v, id, ly: CAP.ly.trim(), by: me() || 'Quản trị' }, moi)).then((q) => { if (!q.ok) { if (q.error !== 'net') return loi(q); return ask('Chưa rõ đã cấp hay chưa', 'Mạng bị ngắt giữa chừng. Bấm Gửi lại thì vẫn chỉ cấp một lần.', 'Gửi lại').then((o2) => o2 && di()); }
          U().log('Cấp cho học viên ' + v + ': ' + capGoi(moi) + (CAP.ly ? ' (' + CAP.ly.trim() + ')' : '')); Object.assign(CAP, { phone: '', thang: '', ngay: '', ly: '' }); A.toast('Đã cấp cho ' + (q.name || v) + '. Học viên mở lại app là thấy.', 'ok'); redraw(); }); di(); }); }), f.querySelector('button.pri')); };
  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-odathu]'); if (!b) return; e.preventDefault(); A.busyBtn(capGui({ phone: b.dataset.p, huy: b.dataset.odathu }).then((r) => { if (!r.ok) { A.toast(r.error === 'nhan' ? 'Học viên đã nhận rồi nên không thu lại được.' : errText(r.error), { type: 'warn' }); return; } U().log('Thu lại lần cấp cho học viên ' + b.dataset.p); b.outerHTML = 'đã thu lại'; }), b); });
  document.addEventListener('input', (e) => { const k = e.target.dataset && e.target.dataset.odacap; if (k) CAP[k] = e.target.value; });
  const resetPw = (f) => { const v = f.querySelector('input').value.replace(/\D/g, ''); if (!/^0\d{9}$/.test(v)) { A.toast('Số điện thoại cần đủ 10 số.', { type: 'warn' }); return; }
    const mua = (X.list || []).filter((o) => String(o.phone || '').replace(/\D/g, '') === v), ai = mua[0]; /* chưa cấp đã thấy đúng người hay chưa */
    ask('Cấp mật khẩu tạm?', `${ai ? `Số này là của <b>${esc(ai.name)}</b>, ${mua.length} đơn, gần nhất: ${esc(ai.what || ai.ref)}.` : '<b>Số này chưa có đơn nào.</b> Bạn hỏi lại số trước khi cấp.'}<br><br>App cấp mật khẩu tạm cho số <b>${esc(v)}</b>. Mật khẩu cũ hết dùng khi học viên đăng nhập bằng mật khẩu tạm.`, 'Cấp mật khẩu').then((ok) => { if (!ok) return;
      A.busyBtn(fetch(api(), { method: 'POST', body: new URLSearchParams({ action: 'mentor_tk_reset', key: key(), phone: v }) }).then((r) => r.json()).catch(() => ({ error: 'net' })).then((r) => { if (r.ok) { U().log('Đặt lại mật khẩu học viên ' + v); f.reset(); } if (r.ok) { const n = A.esc(r.name || 'Học viên'), t = `Mật khẩu tạm của ${r.name || 'bạn'} (${v}): ${r.tam}. Dùng được trong 24 giờ. Đăng nhập xong bạn đổi mật khẩu ở Hồ sơ nhé.`; A.dialog({ cls: 'dlg-sm', title: 'Mật khẩu tạm', html: `<p>${n}: <b style="font-size:22px;letter-spacing:2px">${A.esc(r.tam)}</b></p><p class="muted">Gửi vào Zalo số ${A.esc(v)}. Đóng hộp này là không xem lại được.</p>`, ok: 'Chép tin nhắn', cancel: 'Đóng' }).then((ok) => { if (ok && navigator.clipboard) navigator.clipboard.writeText(t).then(() => A.toast('Đã chép tin nhắn'), () => A.toast(t, { long: true })); }); return; }
        A.toast(r.error === 'none' ? 'Chưa có tài khoản nào với số này.' : errText(r.error), { type: 'warn' }); }), f.querySelector('button')); }); };
  document.addEventListener('submit', (e) => { if (!(e.target.dataset && e.target.dataset.odaform)) return; e.preventDefault(); if (e.target.dataset.odaform === 'reset') return resetPw(e.target); if (e.target.dataset.odaform === 'cap') return capDi(e.target); localStorage.setItem(KEY(), e.target.querySelector('input').value.trim()); X.err = ''; X.list = null; if (document.activeElement) document.activeElement.blur(); if (on()) redraw(); else { load(true).then(() => { if (U()) U().rerender(); }); U().rerender(); } if (U().keyIn) U().keyIn(); });
  document.addEventListener('input', (e) => { if (!(e.target.dataset && 'odaq' in e.target.dataset)) return; X.q = e.target.value; if (X.q.trim() && X.f !== 'all' && X.list && !X.list.some((o) => inF(o, X.f) && hit(o, X.q)) && X.list.some((o) => hit(o, X.q))) X.f = 'all'; /* đơn nằm ở mục khác: chuyển sang Tất cả */ const pos = e.target.selectionStart; redraw(); const el = document.getElementById('oda-q'); if (el) { el.focus(); el.setSelectionRange(pos, pos); } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-oda]'); if (!b) return; const k = b.dataset.oda, id = b.dataset.id, o = X.list && X.list.find((x) => x.id === id);
    if (k === 'reload') { X.err = ''; X.q = ''; /* đơn mới về mà ô tìm còn giữ mã cũ thì không thấy */ A.busyBtn(load(true), b); }
    else if (k === 'cap11') { const T = A.TUTOR || {}; Object.assign(CAP, { thang: String(+T.appMonths || ''), ngay: String(+T.mentorDays || ''), ly: CAP.ly || 'Học 1-1' }); ['thang', 'ngay', 'ly'].forEach((x) => { const i = document.querySelector(`[data-odacap="${x}"]`); if (i) i.value = CAP[x]; }); const p = document.querySelector('[data-odacap="phone"]'); if (p && !CAP.phone) p.focus(); }
    else if (k === 'refund') askMe('Đã hoàn tiền cho khách?', `${who(o)}<br><br>Khách đã chuyển <b>${A.money(gotOf(o))}</b>. Bạn chuyển trả xong hãy bấm. Đơn giữ lại số tiền, giờ và tên người hoàn.`, 'Đã hoàn tiền').then((ok) => ok && refund(b, o));
    else if (k === 'zalo') zalo(o);
    else if (k === 'f') { X.f = b.dataset.v; X.q = ''; /* mở từ Tổng quan thì ô tìm đang giữ mã đơn cũ: bấm lọc là xem đủ */ redraw(); }
    else if (k === 'paid') askMe(lack(o) ? 'Đã nhận nốt ' + A.money(lack(o).less) + '?' : 'Đã nhận đủ tiền?', `${lack(o) ? `Đơn này đã ghi nhận <b>${A.money(lack(o).got)}</b>. Sao kê có thêm khoản còn lại <b>${A.money(lack(o).less)}</b> từ ${esc(o.name)} chưa? Đủ cả hai khoản thì hãy xác nhận.` : `Sao kê có khoản <b>${A.money(o.total)}</b> với nội dung <b>${esc(o.ref)}</b> từ ${esc(o.name)}?`} Bấm xác nhận là tài khoản học viên tự mở khóa.`, 'Xác nhận đã nhận tiền').then((ok) => ok && act(b, 'paid', id, 'Đã ghi là nhận tiền'));
    else if (k === 'lack') lackDlg(o);
    else if (k === 'off') offDlg(b, o);
    else if (k === 'back') ask(o.st === 'paid' ? 'Bỏ xác nhận?' : 'Mở lại đơn?', o.st === 'paid' ? 'Chỉ dùng khi bấm nhầm. Khóa học viên đã được mở không tự đóng; cần thì xử lý ở Học viên.' : 'Đơn về lại mục Chưa xác nhận. Bấm Xác nhận đã nhận tiền sau đó thì tài khoản học viên vẫn tự mở khóa (trong 7 ngày từ lúc hủy).', o.st === 'paid' ? 'Bỏ xác nhận' : 'Mở lại').then((ok) => ok && act(b, 'back', id, o.st === 'paid' ? 'Đã bỏ xác nhận' : 'Đã mở lại đơn'));
  });
  /* Đứng ở trang này thì tự tải lại mỗi 30 giây (đơn mới) */
  setInterval(() => { if (!document.hidden && key() && !window.ITTS_PORTAL && (on() || (U() && U().route() === 'dash') || Date.now() - X.at > 120000)) load(); }, 30000);
  setTimeout(() => { if (key() && api() && !window.ITTS_PORTAL && !/[?&]embed=1/.test(location.search)) load(); }, 0);
  if (U() && on()) redraw();
})(window.App);
