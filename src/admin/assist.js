/* Admin › Trải nghiệm học viên › Thư viện kiến thức trợ lý (docs/luong/tro-ly-be.md). Người dùng là nhân sự tư vấn, nên chữ và nút nói việc, không nói mã.
   Hai trang: 'assist' (thử hỏi, danh sách câu trả lời, soạn, nhập Excel) và 'assistq' (câu chưa trả lời được). Dữ liệu ở khóa ASSIST (W.ASSIST.faq, .more), lưu vào bản nháp như mọi mục khác. */
(function (A) {
  if (!window.ITTS_ADMIN) return;
  const { esc } = A, U = () => A.adm, W = () => U().W.ASSIST, C = A.assistCore;
  const X = { f: 'all', q: '', edit: null, from: null, test: '', err: '', srv: null, sErr: '', busy: 0, at: 0, imp: null, pick: '' };
  const on = () => U() && /^assistq?$/.test(U().route()), redraw = () => { if (on()) U().rerender(); };
  const AUTO = 'Tự động từ dữ liệu app';
  /* Đọc theo bản đang soạn: gán tạm rồi dựng lại kho */
  const live = (fn) => { const o = A.ASSIST; A.ASSIST = W(); A.assistReset(); try { return fn(); } finally { A.ASSIST = o; A.assistReset(); } };
  const groups = () => [...new Set(W().faq.map((f) => f.g || 'Khác'))];
  const GO = () => Object.entries(A.assistGo()).map(([k, v]) => [k, v[0]]);
  const VARS = [['bangGia1', 'Giá 1 tháng của từng gói'], ['goiGom', 'Mỗi gói học được những kỳ thi nào'], ['giamThang', '% giảm mỗi tháng thêm'], ['thangMax', 'Số tháng tối đa'], ['thuBuoi', 'Số buổi học thử'], ['thuDe', 'Số đề luyện dùng thử'], ['thuThi', 'Số đề thi thử dùng thử'], ['bangMentor', 'Bảng giá Mentor'], ['hoc11', 'Giá và quyền lợi học 1-1'], ['dangUuDai', 'Chiến dịch ưu đãi (đang chạy mới hiện)'], ['gioMentor', 'Giờ gặp Mentor'], ['hoiThu', 'Số câu hỏi Mentor thử'], ['giaModule', 'Giá một module'], ['dsModule', 'Tên các module'], ['dsKyThi', 'Các kỳ thi'], ['doiTra', 'Quy định đổi khóa'], ['khongHoan', 'Quy định hoàn tiền'], ['mocDiem', 'Mốc điểm VSTEP'], ['uuDai', 'Ưu đãi đang chạy'], ['cachTra', 'Cách thanh toán'], ['zalo', 'Số Zalo'], ['hotline', 'Hotline'], ['coSo', 'Địa chỉ cơ sở'], ['be', 'Tên bé']];
  const save = (msg) => { if (U().saveKeys(['ASSIST']) < 0) return; U().log('Thư viện trợ lý: ' + msg); A.toast(msg + '. Bấm Xuất bản để học viên thấy.', 'ok'); redraw(); };
  const lines = (k) => String(k || '').split('|').map((x) => x.trim()).filter(Boolean);
  const vals = () => { try { return A.assistVars(); } catch (e) { return {}; } };
  const cut = (s, n) => (s.length > n ? s.slice(0, n).replace(/\s\S*$/, '') + '…' : s);

  /* ---- Thử hỏi ---- */
  const KIND = { tl: ['er-t-grn', 'Trả lời ngay'], chon: ['er-t-amb', 'Đưa câu để chọn'], bai: ['er-t-blu', 'Chuyển Mentor'], nguoi: ['er-t-blu', 'Chuyển tư vấn viên'], khong: ['', 'Chưa biết, chuyển tư vấn viên'] };
  const tryOut = () => {
    if (!X.test.trim()) return '<p class="qtr-help">Gõ như học viên hay gõ, không dấu, viết tắt cũng được. Kết quả tính theo bản bạn đang soạn.</p>';
    return live(() => { const r = A.assistReply(X.test), k = r.id ? 'tl' : r.pick ? 'chon' : r.kind === 'chao' ? 'tl' : r.kind, T = {}; A.assistKB().forEach((e) => { T[e.id] = e; }); const [c, t] = KIND[k] || KIND.khong, F = r.id && W().faq.find((f) => f.id === r.id);
      return `<div class="as-try"><span class="tag ${c}">${t}</span><p>${esc(r.id && T[r.id] && T[r.id].my ? 'Bé tự lấy số của học viên đang hỏi (hạn gói, buổi đang học, lượt Mentor).' : r.text || '')}</p>${r.pick ? `<ul>${r.pick.map((id) => `<li>${esc((T[id] || {}).t || id)}</li>`).join('')}</ul>` : ''}
        <div class="qtr-ra">${F ? `<button type="button" class="qtr-btn ghost sm" data-asa="edit" data-id="${esc(F.id)}">Sửa câu này</button>` : r.id ? `<button type="button" class="qtr-btn ghost sm" data-asa="edit" data-id="${esc(r.id)}">Thêm cách hỏi cho câu này</button>` : `<button type="button" class="qtr-btn ghost sm" data-asa="newq">Thêm câu trả lời cho câu này</button>`}</div></div>`; });
  };

  /* ---- Danh sách ---- */
  const list = () => {
    const V = vals(), fill = (s) => String(s || '').replace(/\{(\w+)\}/g, (m, k) => (V[k] != null && V[k] !== '' ? V[k] : m)), AU = live(() => A.assistKB().filter((e) => !e.faq)), n = C.norm(X.q), hit = (t, k) => !n || C.norm(t + ' ' + k).includes(n);
    const F = W().faq.filter((f) => (X.f === 'all' || X.f === (f.g || 'Khác')) && hit(f.q, f.k + ' ' + f.a)), R = X.f === 'all' || X.f === AUTO ? AU.filter((e) => hit(e.t, e.k)) : [];
    const row = (id, t, a, k, onv, auto) => `<tr><td data-l="Câu hỏi"><b>${esc(t)}</b><br><span class="qtr-mute">${esc(cut(a, 120))}</span></td><td data-l="Cách hỏi" class="qtr-nowrap">${lines(k).length + 1} cách</td>
      <td data-l="Đang dùng">${auto ? '<span class="tag">Tự động</span>' : `<label class="qtr-sw"><input type="checkbox" data-ason="${esc(id)}" ${onv ? 'checked' : ''}><i></i><span class="vh">Dùng câu này</span></label>`}</td><td class="act"><button type="button" class="qtr-btn ghost sm" data-asa="edit" data-id="${esc(id)}">${auto ? 'Thêm cách hỏi' : 'Sửa'}</button></td></tr>`;
    const chip = (v, t, c) => `<button type="button" class="qtr-chip" data-asa="f" data-v="${esc(v)}" aria-pressed="${X.f === v}">${esc(t)} <small>${c}</small></button>`;
    return `<section class="qtr-card flush"><div class="qtr-ch as-lh"><div class="qtr-chips" role="group" aria-label="Lọc theo chủ đề">${chip('all', 'Tất cả', W().faq.length + AU.length)}${groups().map((g) => chip(g, g, W().faq.filter((f) => (f.g || 'Khác') === g).length)).join('')}${chip(AUTO, AUTO, AU.length)}</div>
      <label class="vh" for="asa-q">Tìm câu</label><input id="asa-q" class="qtr-in" data-asq placeholder="Tìm câu hỏi, câu trả lời" value="${esc(X.q)}"></div>
      ${F.length + R.length ? `<table class="qtr-tbl"><thead><tr><th>Câu hỏi và câu trả lời</th><th>Cách hỏi</th><th>Đang dùng</th><th></th></tr></thead><tbody>${F.map((f) => row(f.id, fill(f.q), f.my ? 'Bé tự lấy số của học viên đang hỏi.' : fill(f.a), f.k, f.on !== false)).join('')}${R.map((e) => row(e.id, e.t, e.x.replace(/\n/g, ' '), e.k, true, 1)).join('')}</tbody></table>` : '<p class="qtr-mute" style="padding:18px 20px">Không có câu nào khớp. Đổi chủ đề hoặc xóa chữ đang tìm.</p>'}</section>
      <p class="qtr-help">Câu “Tự động” lấy thẳng từ Bảng giá, Thông tin khóa, Thông tin kỳ thi, Sổ tay hướng dẫn. Sửa ở các mục đó là câu trả lời đổi theo; ở đây chỉ thêm cách hỏi.</p>`;
  };

  /* ---- Soạn một câu ---- */
  const form = () => {
    const E = X.edit, auto = E.auto, V = vals();
    return `<form class="qtr-card as-form2" data-asform="1"><h2>${E.id && !E.isNew ? (auto ? 'Thêm cách hỏi' : 'Sửa câu trả lời') : 'Thêm câu trả lời'}</h2>
      ${X.err ? `<p class="as-err" role="alert">${esc(X.err)}</p>` : ''}
      <div class="qtr-f wide"><label for="as-q">Câu hỏi</label><input id="as-q" class="qtr-in" maxlength="120" value="${esc(E.q)}" ${auto ? 'disabled' : ''} placeholder="Ví dụ: Có lớp học buổi tối không?"></div>
      <div class="qtr-f wide"><label for="as-k">Các cách hỏi khác <small>· mỗi dòng một cách, càng nhiều cách bé càng hiểu đúng</small></label><textarea id="as-k" class="qtr-in" rows="6" placeholder="lớp tối\nhọc buổi tối được không\ncó ca tối không">${esc(lines(E.k).join('\n'))}</textarea></div>
      ${auto ? `<div class="qtr-f wide"><label>Câu trả lời <small>· tự động, sửa ở mục dữ liệu gốc</small></label><p class="as-pre">${esc(E.a)}</p></div>` : E.my ? '<p class="qtr-help">Câu này bé tự lấy số của từng học viên (hạn gói, buổi đang học, lượt Mentor), nên không có ô trả lời.</p>' : `
      <div class="qtr-f wide"><label for="as-a">Câu trả lời <small>· 2 đến 3 câu ngắn. Giá, số điện thoại thì bấm chèn, đừng gõ tay</small></label><textarea id="as-a" class="qtr-in" rows="4" maxlength="600">${esc(E.a)}</textarea>
        <div class="qtr-chips qtr-vars"><span>Chèn số tự động:</span>${VARS.map(([k, t]) => `<button type="button" class="qtr-chip sm" data-asa="var" data-v="{${k}}" title="Đang là: ${esc(cut(String(V[k] == null ? '' : V[k]), 80))}">${esc(t)}</button>`).join('')}</div>
        <p class="as-pre" id="as-pv">${esc(preview(E.a))}</p></div>
      <div class="qtr-grid"><div class="qtr-f"><label for="as-g">Chủ đề</label><select id="as-g" class="qtr-in">${[...new Set(groups().concat(E.g || []))].map((g) => `<option ${g === E.g ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></div>
        ${[0, 1].map((i) => `<div class="qtr-f"><label for="as-g${i}">Nút ${i + 1} dưới câu trả lời</label><select id="as-g${i}" class="qtr-in"><option value="">Không có</option>${GO().map(([k, t]) => `<option value="${k}" ${lines(String(E.go || '').replace(/,/g, '|'))[i] === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>`).join('')}</div>`}
      <fieldset class="qtr-f wide as-chk"><legend>Hiện làm câu gợi ý khi mở khung chat <small>· mỗi nhóm hiện tối đa 4 câu, câu mới chọn xếp đầu</small></legend>${CHIPS.map(([k, t]) => `<label><input type="checkbox" name="${k}" ${chipOf(k).includes(E.id) ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
      <div class="qtr-ra"><button type="submit" class="qtr-btn pri">Lưu câu này</button><button type="button" class="qtr-btn ghost" data-asa="cancel">Thôi</button>${E.own ? '<button type="button" class="qtr-btn ghost danger" data-asa="del">Xóa câu này</button>' : ''}</div></form>`;
  };
  const preview = (a) => { const V = vals(), t = String(a || '').replace(/\{(\w+)\}/g, (m, k) => (V[k] != null && V[k] !== '' ? V[k] : m)); return t ? 'Học viên thấy: ' + t : 'Học viên thấy câu trả lời ở đây.'; };
  const CHIPS = [['chipsGuest', 'Khách chưa đăng nhập'], ['chipsNew', 'Học viên chưa mua'], ['chipsOwn', 'Học viên đang học']], chipOf = (k) => String(W()[k] || '').split(',').map((x) => x.trim()).filter(Boolean);
  const isOwn = (f) => /^r-/.test(f.id);
  const openEdit = (id) => { const f = W().faq.find((x) => x.id === id); X.err = ''; if (f) X.edit = { id, q: f.q, k: f.k, a: f.a, g: f.g || 'Khác', go: f.go, my: f.my, own: isOwn(f) }; else { const e = live(() => A.assistKB().find((x) => x.id === id)); if (!e) return; X.edit = { id, auto: 1, q: e.t, k: (W().more || {})[id] || '', a: e.x }; } redraw(); window.scrollTo(0, 0); };
  const openNew = (q, from) => { X.err = ''; X.from = from || null; X.edit = { isNew: 1, q: q ? q[0].toUpperCase() + q.slice(1) : '', k: '', a: '', g: 'Liên hệ, khác', go: '' }; };
  const store = (f) => {
    const g = (id) => (f.querySelector('#' + id) || {}).value, E = X.edit, k = String(g('as-k') || '').split(/[\n|]+/).map((x) => x.trim()).filter(Boolean).join('|');
    if (E.auto) { W().more = Object.assign({}, W().more); if (k) W().more[E.id] = k; else delete W().more[E.id]; }
    else {
      const q = String(g('as-q') || '').trim(), a = E.my ? '' : String(g('as-a') || '').trim(); Object.assign(E, { q, a, k, g: g('as-g') || E.g, go: E.my ? E.go : [g('as-g0'), g('as-g1')].filter(Boolean).join(', ') });
      X.err = !q ? 'Bạn chưa điền câu hỏi.' : !E.my && !a ? 'Bạn chưa điền câu trả lời.' : ''; const dup = W().faq.find((x) => x.id !== E.id && C.norm(x.q) === C.norm(q)); if (!X.err && dup) X.err = 'Đã có câu “' + dup.q + '”. Bạn mở câu đó để thêm cách hỏi, tránh hai câu trả lời khác nhau.';
      const un = (a.match(/\{(\w+)\}/g) || []).find((x) => vals()[x.slice(1, -1)] == null); if (!X.err && un) X.err = 'Ô ' + un + ' không có số để điền. Bạn chọn lại ở hàng Chèn số tự động.';
      if (X.err) return redraw();
      if (E.isNew) W().faq.push({ id: (E.nid = 'r-' + Date.now().toString(36)), g: E.g, q, k, a, go: E.go }); else Object.assign(W().faq.find((x) => x.id === E.id), { q, k }, E.my ? {} : { a, g: E.g, go: E.go });
    }
    CHIPS.forEach(([c]) => { const i = f.querySelector('[name=' + c + ']'), id = E.nid || E.id, L = chipOf(c), on = L.includes(id); if (i && i.checked !== on) W()[c] = (on ? L.filter((x) => x !== id) : [id].concat(L)).join(', '); });
    const fr = X.from; X.edit = null; X.from = null; if (fr) drop(fr); save(E.isNew ? 'Đã thêm câu trả lời' : 'Đã lưu câu trả lời');
  };

  /* ---- Nhập Excel ---- */
  const HEAD = ['Câu hỏi', 'Cách hỏi khác (mỗi dòng hoặc dấu | một cách)', 'Câu trả lời', 'Chủ đề'];
  const csv = (rows) => '\ufeff' + rows.map((r) => r.map((x) => '"' + String(x == null ? '' : x).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const down = (name, rows) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv(rows)], { type: 'text/csv' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  const readFile = async (file) => {
    const P = window.ITTS_PARSE, R = /\.xlsx$/i.test(file.name) ? await P.xlsxRows(await file.arrayBuffer()) : P.csvRows((await file.text()).replace(/^\ufeff/, ''));
    const h = (R[0] || []).map((x) => C.norm(x)), col = (re) => h.findIndex((x) => re.test(x)), q = col(/^cau hoi/), k = col(/^cach hoi/), a = col(/^cau tra loi|^tra loi/), g = col(/^chu de|^nhom/); if (q < 0 || a < 0) throw new Error('Dòng đầu cần có cột “Câu hỏi” và “Câu trả lời”. Bạn tải file mẫu để xem.');
    const L = R.slice(1).map((r, i) => ({ row: i + 2, q: String(r[q] || '').trim().slice(0, 120), k: String(k < 0 ? '' : r[k] || '').split(/[\n|]+/).map((x) => x.trim()).filter(Boolean).join('|'), a: String(r[a] || '').trim().slice(0, 600), g: String(g < 0 ? '' : r[g] || '').trim() || 'Liên hệ, khác' })).filter((x) => x.q || x.a);
    L.forEach((x) => { x.old = W().faq.find((f) => C.norm(f.q) === C.norm(x.q)); x.bad = !x.q ? 'thiếu câu hỏi' : !x.a && !(x.old && x.old.my) ? 'thiếu câu trả lời' : ''; }); return L;
  };
  const impBox = () => { const L = X.imp, ok = L.filter((x) => !x.bad); return `<section class="qtr-card"><h2>Xem trước khi nhập</h2><p class="qtr-mute">${ok.filter((x) => !x.old).length} câu mới, ${ok.filter((x) => x.old).length} câu đã có sẽ được thay nội dung${L.length > ok.length ? `, ${L.length - ok.length} dòng bỏ qua (${esc(L.filter((x) => x.bad).slice(0, 4).map((x) => 'dòng ' + x.row + ' ' + x.bad).join('; '))})` : ''}.</p>
    <ul class="as-il">${ok.slice(0, 8).map((x) => `<li><b>${esc(x.q)}</b> ${x.old ? '<span class="tag">Thay câu cũ</span>' : ''}<br><span class="qtr-mute">${esc(cut(x.a, 110))}</span></li>`).join('')}</ul>${ok.length > 8 ? `<p class="qtr-help">và ${ok.length - 8} câu nữa.</p>` : ''}
    <div class="qtr-ra"><button type="button" class="qtr-btn pri" data-asa="impok" ${ok.length ? '' : 'disabled'}>Nhập ${ok.length} câu</button><button type="button" class="qtr-btn ghost" data-asa="impno">Thôi</button></div></section>`; };

  /* ---- Câu chưa trả lời được: trên máy này + máy chủ Hỏi Mentor (hoi.gs) ---- */
  const key = () => localStorage.getItem((A.mq && A.mq.AKEY) || 'itts-mq-key') || '', url = () => (A.mq && A.mq.url ? A.mq.url() : '');
  const send = (act, p) => fetch(url(), { method: 'POST', body: new URLSearchParams(Object.assign({ action: 'mentor_hoi_' + act, key: key() }, p)) }).then((r) => r.json()).catch(() => ({ ok: false, error: 'net' }));
  const load = (force) => { if (!key() || !/^http/.test(url()) || X.busy || (!force && Date.now() - X.at < 30000)) return; X.busy = 1; X.at = Date.now(); send('list').then((r) => { X.busy = 0; if (r.ok) { X.srv = r.list; X.sErr = ''; } else X.sErr = r.error; redraw(); }); };
  const drop = (id) => { A.assistMissSave(A.assistMisses().filter((x) => x.id !== id)); if ((X.srv || []).some((x) => x.id === id)) { X.srv = X.srv.filter((x) => x.id !== id); send('del', { id }); } };
  const misses = () => { const S = X.srv || [], ids = new Set(S.map((x) => x.id)); return S.concat(A.assistMisses().filter((x) => !ids.has(x.id))).sort((a, b) => (b.n || 1) - (a.n || 1) || b.at - a.at); };
  const WHY = { khong: ['er-t-amb', 'Chưa có câu trả lời'], nguoi: ['er-t-blu', 'Cần người xử lý'], chon: ['er-t-amb', 'Gợi ý chưa đúng'], sai: ['er-t-red', 'Học viên báo chưa đúng'] };
  const pageQ = () => {
    load(); const L = misses(), opt = live(() => A.assistKB()).map((e) => `<option value="${esc(e.id)}">${esc(cut(e.t, 70))}</option>`).join('');
    const src = !/^http/.test(url()) || X.sErr === 'action' || X.sErr === 'old' ? 'Đang chỉ thấy câu hỏi trên máy này. Câu của mọi học viên sẽ hiện khi máy chủ Hỏi Mentor được cập nhật bản mới (nhờ người phụ trách kỹ thuật, docs/08 mục cập nhật máy chủ).' : !key() || X.sErr === 'key' ? 'Đang chỉ thấy câu hỏi trên máy này. Nhập mật khẩu quản trị Mentor để xem câu của mọi học viên.' : X.sErr ? 'Chưa tải được danh sách từ máy chủ, đang hiện câu trên máy này.' : '';
    return `<div class="qtr-ph"><div><h1>Câu trợ lý chưa trả lời được</h1><p class="qtr-mute">Câu hỏi nhiều xếp trước. Thêm câu trả lời, hoặc gắn vào câu đã có nếu cùng ý. Câu hỏi không kèm tên hay số điện thoại.</p></div></div>
      ${src ? `<p class="qtr-help" style="margin:0 0 12px">${esc(src)}</p>` : ''}${/^http/.test(url()) && (!key() || X.sErr === 'key') ? `<form class="qtr-card qtr-ra" data-asform="key"><label class="vh" for="as-pw">Mật khẩu quản trị Mentor</label><input id="as-pw" class="qtr-in" type="password" autocomplete="off" placeholder="Mật khẩu quản trị Mentor"><button type="submit" class="qtr-btn">Xem câu của mọi học viên</button></form>` : ''}
      ${X.edit ? form() : L.length ? `<section class="qtr-card flush"><table class="qtr-tbl"><thead><tr><th>Câu hỏi</th><th>Vì sao</th><th></th></tr></thead><tbody>${L.slice(0, 100).map((x) => { const [c, t] = WHY[x.why] || WHY.khong; return `<tr><td data-l="Câu hỏi"><b>${esc(x.q)}</b><br><span class="qtr-mute">${x.n > 1 ? x.n + ' lần · ' : ''}${esc(x.who || '')}${x.page ? ' · đang ở ' + esc(x.page) : ''} · ${A.fmtDate(x.at)}</span></td><td data-l="Vì sao"><span class="tag ${c}">${t}</span></td>
        <td class="act">${X.pick === x.id ? `<label class="vh" for="as-link">Câu có sẵn</label><select id="as-link" class="qtr-in" data-aslink="${esc(x.id)}"><option value="">Chọn câu cùng ý…</option>${opt}</select>` : `<button type="button" class="qtr-btn pri sm" data-asa="miss" data-id="${esc(x.id)}">Thêm câu trả lời</button> <button type="button" class="qtr-btn ghost sm" data-asa="link" data-id="${esc(x.id)}">Gắn vào câu có sẵn</button> <button type="button" class="qtr-btn ghost sm" data-asa="skip" data-id="${esc(x.id)}">Bỏ qua</button>`}</td></tr>`; }).join('')}</tbody></table></section>`
        : '<section class="qtr-card"><p class="qtr-mute">Chưa có câu nào. Khi học viên hỏi điều thư viện chưa có, câu hỏi sẽ nằm ở đây.</p></section>'}`;
  };
  const page = () => `<div class="qtr-ph"><div><h1>Thư viện kiến thức trợ lý</h1><p class="qtr-mute">Những gì bé trả lời khi học viên bấm vào bé. Câu nào thư viện không có, bé chuyển tư vấn viên chứ không đoán.</p></div>
      ${X.edit || X.imp ? '' : `<div class="qtr-ra"><button type="button" class="qtr-btn pri" data-asa="new">Thêm câu trả lời</button><label class="qtr-btn ghost as-file">Nhập từ Excel<input type="file" accept=".xlsx,.csv" data-asfile></label><button type="button" class="qtr-btn ghost" data-asa="tpl">Tải file mẫu</button><button type="button" class="qtr-btn ghost" data-asa="exp">Tải danh sách</button></div>`}</div>
    ${X.imp ? impBox() : X.edit ? form() : `<section class="qtr-card" data-tour-at="as-try"><h2>Thử hỏi bé</h2><form class="qtr-ra" data-asform="try"><label class="vh" for="as-t">Câu hỏi thử</label><input id="as-t" class="qtr-in" maxlength="300" placeholder="Ví dụ: hp vstep 3 thang bn" value="${esc(X.test)}" style="max-width:460px"><button class="qtr-btn pri">Hỏi</button></form>${tryOut()}</section>${list()}`}`;
  A.admPages = Object.assign(A.admPages || {}, { assist: page, assistq: pageQ });

  document.addEventListener('submit', (e) => { const k = e.target.dataset && e.target.dataset.asform; if (!k) return; e.preventDefault(); if (k === 'key') { const v = e.target.querySelector('input').value.trim(); if (!v) return; localStorage.setItem((A.mq && A.mq.AKEY) || 'itts-mq-key', v); X.sErr = ''; load(1); redraw(); return; } if (k === 'try') { X.test = e.target.querySelector('input').value; redraw(); const i = document.getElementById('as-t'); if (i) i.focus(); } else store(e.target); });
  document.addEventListener('input', (e) => { const t = e.target; if (t.id === 'as-a' && X.edit) { document.getElementById('as-pv').textContent = preview(t.value); return; } if (!(t.dataset && 'asq' in t.dataset)) return; X.q = t.value; const p = t.selectionStart; redraw(); const el = document.getElementById('asa-q'); if (el) { el.focus(); el.setSelectionRange(p, p); } });
  document.addEventListener('change', async (e) => {
    const t = e.target, D = t.dataset || {};
    if (D.ason) { const f = W().faq.find((x) => x.id === D.ason); if (f) { if (t.checked) delete f.on; else f.on = false; save(t.checked ? 'Đã bật câu “' + cut(f.q, 40) + '”' : 'Đã tắt câu “' + cut(f.q, 40) + '”'); } }
    else if (D.aslink && t.value) { const m = misses().find((x) => x.id === D.aslink), f = W().faq.find((x) => x.id === t.value), add = (k) => lines(k).concat(m.q.replace(/\|/g, ' ')).join('|'); if (f) f.k = add(f.k); else W().more = Object.assign({}, W().more, { [t.value]: add((W().more || {})[t.value]) }); X.pick = ''; drop(m.id); save('Đã gắn vào câu có sẵn'); }
    else if ('asfile' in D && t.files[0]) { try { X.imp = await readFile(t.files[0]); if (!X.imp.length) { X.imp = null; A.toast('File chưa có câu nào.', { type: 'warn' }); } } catch (x) { X.imp = null; A.toast(/^Dòng đầu/.test(x.message) ? x.message : 'Không đọc được file này. Bạn lưu lại dạng .xlsx hoặc .csv rồi thử lại.', { type: 'warn' }); } redraw(); }
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-asa]'); if (!b) return; const k = b.dataset.asa, id = b.dataset.id;
    if (k === 'f') { X.f = b.dataset.v; redraw(); } else if (k === 'edit') openEdit(id); else if (k === 'new') { openNew(''); redraw(); } else if (k === 'newq') { openNew(X.test.trim()); redraw(); }
    else if (k === 'cancel') { X.edit = null; X.from = null; X.err = ''; redraw(); }
    else if (k === 'var') { const t = document.getElementById('as-a'), p = t.selectionStart == null ? t.value.length : t.selectionStart; t.setRangeText(b.dataset.v, p, t.selectionEnd, 'end'); t.focus(); t.dispatchEvent(new Event('input', { bubbles: true })); }
    else if (k === 'del') A.dialog({ cls: 'dlg-sm', title: 'Xóa câu này?', html: '<p class="muted">Bé sẽ không trả lời câu này nữa. Muốn tạm ngưng thì tắt công tắc ở danh sách.</p>', ok: 'Xóa', cancel: 'Thôi' }).then((ok) => { if (!ok) return; W().faq = W().faq.filter((f) => f.id !== X.edit.id); X.edit = null; save('Đã xóa câu trả lời'); });
    else if (k === 'miss') { const m = misses().find((x) => x.id === id); if (m) { openNew(m.q, id); redraw(); window.scrollTo(0, 0); } } else if (k === 'link') { X.pick = id; redraw(); const s = document.getElementById('as-link'); if (s) s.focus(); } else if (k === 'skip') { drop(id); redraw(); }
    else if (k === 'tpl') down('mau-thu-vien-tro-ly.csv', [HEAD, ['Có lớp học buổi tối không?', 'lớp tối | học buổi tối được không | có ca tối không', 'App học lúc nào cũng được, bạn mở là học. Mentor trực {gioMentor}.', 'Mentor, module']]);
    else if (k === 'exp') down('thu-vien-tro-ly.csv', [HEAD].concat(W().faq.filter((f) => !f.my).map((f) => [f.q, lines(f.k).join(' | '), f.a, f.g || ''])));
    else if (k === 'impno') { X.imp = null; redraw(); }
    else if (k === 'impok') { const L = X.imp.filter((x) => !x.bad); L.forEach((x, i) => { if (x.old) Object.assign(x.old, { k: x.k || x.old.k, g: x.g }, x.old.my ? {} : { a: x.a }); else W().faq.push({ id: 'r-' + Date.now().toString(36) + i, g: x.g, q: x.q, k: x.k, a: x.a, go: '' }); }); X.imp = null; save('Đã nhập ' + L.length + ' câu'); }
  });
  window.addEventListener('hashchange', () => { X.edit = null; X.from = null; X.err = ''; X.imp = null; X.pick = ''; });
  redraw(); /* admin.js vẽ lần đầu trước khi file này chạy */
})(window.App);
