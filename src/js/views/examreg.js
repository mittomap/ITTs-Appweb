/* Đăng ký thi VSTEP, APTIS: học viên chọn kỳ thi, đơn vị, ngày; điền hồ sơ; trung tâm (The Tutors) đăng ký hộ
   và cập nhật trạng thái. Học viên xem, sửa, hủy hồ sơ và theo dõi tiến trình.
   Bản demo chưa có máy chủ: hồ sơ (kể cả số CCCD và ảnh giấy tờ) chỉ lưu trên trình duyệt này (localStorage 'itts-exam-regs'),
   trang quản trị cùng trình duyệt đọc và cập nhật. Khi có backend: thay all()/saveAll() bằng API có đăng nhập,
   mã hóa và phân quyền; ảnh giấy tờ tải lên kho lưu trữ riêng, không để trong trình duyệt. */
(function (A) {
  const KEY = 'itts-exam-regs';
  const esc = A.esc;
  /* Trạng thái theo thứ tự tiến trình. side: trạng thái ngoài luồng chính */
  A.REG_STATUS = [
    { id: 'new', name: 'Chờ bạn gửi', tone: 'amb', side: true, desc: 'Hồ sơ đang lưu trên máy này. Bạn nhắn Zalo để trung tâm đăng ký giúp nhé.' },
    { id: 'received', name: 'Đã nhận hồ sơ', tone: 'blu', desc: 'Trung tâm đã nhận hồ sơ và đang kiểm tra thông tin, giấy tờ.' },
    { id: 'registering', name: 'Đang đăng ký', tone: 'amb', desc: 'Trung tâm đang nộp hồ sơ và lệ phí cho đơn vị tổ chức thi.' },
    { id: 'registered', name: 'Đã đăng ký thành công', tone: 'grn', desc: 'Đơn vị tổ chức thi đã xác nhận. Bạn chờ thêm để nhận số báo danh và phòng thi nhé.' },
    { id: 'remind', name: 'Nhắc ngày thi', tone: 'red', desc: 'Sắp đến ngày thi rồi. Bạn nhớ mang CCCD bản gốc và đến sớm 30 phút nhé.' },
    { id: 'waiting', name: 'Đang chờ điểm', tone: 'amb', desc: 'Bạn đã thi xong và đang chờ đơn vị tổ chức công bố điểm.' },
    { id: 'scored', name: 'Đã có điểm', tone: 'grn', desc: 'Bạn đã có điểm thi. Chứng chỉ sẽ được phát theo lịch của đơn vị tổ chức.' },
    { id: 'cert', name: 'Đã nhận bằng', tone: 'grn', desc: 'Bạn đã nhận chứng chỉ. Chúc mừng bạn!' },
    { id: 'fix', name: 'Cần bổ sung', tone: 'red', side: true, desc: 'Hồ sơ cần sửa hoặc bổ sung. Bạn xem lời nhắn của trung tâm rồi sửa hồ sơ nhé.' },
    { id: 'cancelled', name: 'Đã hủy', tone: 'gray', side: true, desc: 'Hồ sơ đã hủy.' }
  ];
  /* Chưa có máy chủ nhận hồ sơ: không hỏi số CCCD, không bắt tải ảnh giấy tờ (gửi riêng cho trung tâm qua Zalo). Có máy chủ thì bật A.EXAM_DOCS = true (docs/04) */
  const DOCS = () => A.EXAM_DOCS === true;
  const newTag = (r) => (r.status === 'new' && r.zalo ? `<span class="tag er-t-blu">${esc(A.uiTx('erSent'))}</span>` : tag(r.status));
  const descOf = (r) => (r.status === 'new' && r.zalo ? A.uiTx('erSentD') : ST[r.status].desc);
  const ST = {}; A.REG_STATUS.forEach((s) => { ST[s.id] = s; });
  const MAIN = A.REG_STATUS.filter((s) => !s.side).map((s) => s.id);
  A.REG_PURPOSES = ['Chuẩn đầu ra tốt nghiệp', 'Xét tuyển, miễn học tiếng Anh', 'Tuyển dụng, thi công chức, viên chức', 'Học thạc sĩ, tiến sĩ', 'Nâng hạng, bổ nhiệm', 'Du học, làm việc nước ngoài', 'Khác'];

  /* ---------- Lưu trữ ---------- */
  const all = () => A.userBag.all(KEY); /* admin: gộp mọi tài khoản (auth.js) */
  const saveAll = (L) => { try { A.userBag.save(KEY, L); return true; } catch (e) { A.toast('Chưa lưu được vì bộ nhớ trình duyệt đã đầy. Bạn thử dùng ảnh nhỏ hơn nhé.'); return false; } };
  const find = (id) => all().find((r) => r.id === id);
  const put = (r) => { const L = all(), i = L.findIndex((x) => x.id === r.id); if (i < 0) L.push(r); else L[i] = r; return saveAll(L); };
  A.examRegs = { all, saveAll, find, put, KEY };

  /* ---------- Tiện ích ngày ---------- */
  const today = () => A.today();
  const dmy = (d) => d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : '';
  const dm = (d) => d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '';
  const days = (d) => Math.round((new Date(d + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5);
  const WD = ['CN', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  const wd = (d) => WD[new Date(d + 'T00:00:00').getDay()];
  const center = (id) => (A.EXAM_CENTERS || []).find((c) => c.id === id);
  const session = (id) => (A.EXAM_SESSIONS || []).find((s) => s.id === id);
  const sessDate = (s) => s.date2 ? `${dm(s.date)} và ${dmy(s.date2)}` : `${wd(s.date)}, ${dmy(s.date)}`;
  /* open: còn nhận hồ sơ; unknown: đơn vị chưa công bố hạn; soon: chưa mở; closed: hết hạn */
  const sessState = (s) => {
    if (days(s.date) < 0) return 'past';
    if (s.close && days(s.close) < 0) return 'closed';
    if (s.open && days(s.open) > 0) return 'soon';
    return s.close ? 'open' : 'unknown';
  };
  A.regExamDate = (r) => { const s = r.date || (session(r.session) || {}).date; return s || ''; };
  const money = (n) => n ? A.money(n) : 'Theo thông báo của đơn vị';
  const tag = (s) => { const t = ST[s] || ST[Object.keys(ST)[0]]; return `<span class="tag er-t-${t.tone}">${esc(t.name)}</span>`; };
  const mask = (v) => v ? '•'.repeat(Math.max(0, String(v).length - 4)) + String(v).slice(-4) : '';
  const latin = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase().trim().replace(/\s+/g, ' ');
  A.regMask = mask; A.regLatin = latin; A.regSessDate = sessDate; A.regDmy = dmy;

  /* Ảnh: thu nhỏ trước khi lưu để vừa bộ nhớ trình duyệt */
  const shrink = (file, max) => new Promise((ok, no) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const r = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', 0.72)); };
    img.onerror = () => { URL.revokeObjectURL(url); no(new Error('img')); };
    img.src = url;
  });

  /* Nhắc ngày thi trên Trang chủ: hồ sơ đã đăng ký, còn ≤ 14 ngày */
  A.examRegReminder = () => {
    const near = all().filter((r) => ['registered', 'remind'].includes(r.status) && A.regExamDate(r) && days(A.regExamDate(r)) >= 0 && days(A.regExamDate(r)) <= 14)
      .sort((a, b) => A.regExamDate(a).localeCompare(A.regExamDate(b)))[0];
    if (!near) return '';
    const c = center(near.center) || {}, n = days(A.regExamDate(near));
    return `<a class="card pad er-remind" href="#/dang-ky-thi/${esc(near.id)}"><span class="er-rd">${n === 0 ? 'Hôm nay' : n + ' ngày'}</span><div><div class="eyebrow">Nhắc ngày thi ${esc(near.exam)}</div><b>${n === 0 ? 'Hôm nay bạn thi' : 'Còn ' + n + ' ngày đến ngày thi'}, ${esc(dmy(A.regExamDate(near)))}</b><p class="muted">${esc(c.name || '')}${near.sbd ? ' · SBD ' + esc(near.sbd) : ''}${near.room ? ' · ' + esc(near.room) : ''}. Bạn nhớ mang CCCD bản gốc và đến sớm 30 phút nhé.</p></div><span class="er-go">${A.icon.next(18)}</span></a>`;
  };

  /* ---------- Trang danh sách hồ sơ ---------- */
  const progressBar = (r) => {
    if (r.status === 'cancelled') return `<p class="er-side">${tag('cancelled')}</p>`;
    if (r.status === 'new') return `<p class="muted" style="font-size:14px">${esc(descOf(r))}</p>`;
    const cur = r.status === 'fix' ? 0 : MAIN.indexOf(r.status);
    return `<ol class="er-steps" aria-label="Tiến trình hồ sơ" tabindex="0">${MAIN.map((id, i) => `<li class="${i < cur ? 'done' : i === cur ? 'cur' : ''}"${i === cur ? ' aria-current="step"' : ''}><i>${i < cur ? A.icon.check(12) : i + 1}</i><span>${esc(ST[id].name)}</span></li>`).join('')}</ol>${r.status === 'fix' ? `<p class="er-side">${tag('fix')}</p>` : ''}`;
  };
  const regCard = (r) => {
    const c = center(r.center) || {}, d = A.regExamDate(r), s = session(r.session);
    return `<a class="card pad er-card" href="#/dang-ky-thi/${esc(r.id)}"><div class="row"><div><div class="eyebrow">${esc(r.exam)} · ${esc(r.test || '')}</div><h3>${esc(c.name || r.centerName || '')}</h3>
      <p class="muted">${d ? (s ? esc(sessDate(s)) : esc(dmy(d))) : 'Chờ đợt thi tiếp theo'} · ${esc((r.info || {}).fullName || '')}</p></div>${newTag(r)}</div>${progressBar(r)}
      ${r.msg ? `<p class="er-msg"><b>Trung tâm nhắn:</b> ${esc(r.msg)}</p>` : ''}</a>`;
  };
  const infoBox = (open) => `<details class="card pad er-info"${open ? ' open' : ''}><summary><b>Lịch thi VSTEP và APTIS có thống nhất toàn quốc không?</b></summary>
    <div class="er-info-b"><p><b>VSTEP:</b> không có lịch chung. Bộ GD&ĐT cấp phép cho từng trường đại học (khoảng 36 trường); mỗi trường tự quyết định lịch thi, hạn nộp hồ sơ và lệ phí.</p>
    <p><b>APTIS:</b> đề và chứng chỉ của British Council. Các công ty liên kết được Bộ GD&ĐT phê duyệt (VTED, ECOMS, ETE, TEDT, EPIVN, Atlantic Link) tổ chức thi. Thí sinh đăng ký chung qua aptistests.vn, chậm nhất 11 ngày trước ngày thi.</p>
    <p class="muted">Lịch trong app được lấy từ thông báo của đơn vị tổ chức, có ghi nguồn và ngày cập nhật. Lịch có thể thay đổi nên trung tâm sẽ xác nhận lại khi đăng ký giúp bạn.</p></div></details>`;

  /* Chỉ học (hay đang chọn) TOEIC mà mở thẳng địa chỉ này: nói rõ trung tâm nhận kỳ thi nào, không bày hồ sơ */
  const regNo = () => ({ title: 'Đăng ký thi', edit: () => '#/chu-giao-dien', html: () => `<div class="card empty les-lock">${A.cam('think', 88)}<h2>${esc(A.uiTx('erNoT'))}</h2><p class="muted">${esc(A.uiTx('erNoS'))}</p><div class="row" style="justify-content:center;gap:10px"><a class="btn b-r" href="#/">${esc(A.uiTx('nfUp', { trang: 'Trang chủ' }))}</a><a class="btn b-o" href="${A.url.examRegNew()}">${esc(A.uiTx('erNoGo'))}</a></div></div>` });
  A.views.examReg = () => (!A.examRegFor() ? regNo() : {
    title: 'Đăng ký thi', edit: () => '#/don-vi-thi',
    html() {
      const L = all().slice().reverse(), act = L.filter((r) => !['cert', 'cancelled'].includes(r.status)), old = L.filter((r) => ['cert', 'cancelled'].includes(r.status));
      const top = (o) => (L.length ? A.pageHead(o) : A.hz({ mood: 'hi', t: o.title, s: o.sub, cta: o.aside }));
      return `${top({ cls: 'er-hero', title: 'Đăng ký thi VSTEP, APTIS', sub: esc(A.uiTx('erSub')),
        aside: (() => { let d = null; try { d = JSON.parse(localStorage.getItem('itts-exam-reg-draft') || 'null'); } catch (e) { d = null; } return d && d.F && d.F.exam ? `<a class="btn b-r" href="${A.url.examRegNew()}">Điền tiếp hồ sơ ${esc(d.F.exam)} đang dở</a>` : `<a class="btn b-r" href="${A.url.examRegNew()}">Đăng ký kỳ thi mới</a>`; })() })}
        ${A.examRegReminder()}
        ${act.length ? `<section class="stack"><div class="sec-h"><h2>Hồ sơ của bạn</h2></div>${act.map(regCard).join('')}</section>` : ''}
        ${old.length ? `<section class="stack"><div class="sec-h"><h2>Đã xong hoặc đã hủy</h2></div>${old.map(regCard).join('')}</section>` : ''}
        ${L.length ? '' : `<ol class="hz-next er-3">${['erS1', 'erS2', 'erS3'].map((k, i) => `<li class="card hz-n"><span class="er-no">${i + 1}</span><b>${esc(A.uiTx(k))}</b></li>`).join('')}</ol>`}
        ${infoBox(!L.length)}
        <p class="er-priv">${A.icon.lock(13)} ${esc(A.uiTx('erPriv'))}</p>`;
    }
  });

  /* Chưa có máy chủ nhận hồ sơ: học viên tự gửi tóm tắt qua Zalo (không kèm số CCCD, ảnh giấy tờ) */
  const zaloReg = (r) => { const s = session(r.session), i = r.info || {};
    const c = r.centerName || (center(r.center) || {}).name || '', X = A.uiTx;
    A.zaloGo(X('erZaloT', { ky: r.exam }), [r.test ? X('erZaloTest', { bai: r.test }) : '', c ? (r.test ? '+' : 'mình ') + X('erZaloAt', { noi: c }) : '', s ? X('erZaloDay', { ngay: sessDate(s) }) : X('erZaloNext'), r.shift ? '+' + X('erZaloCa', { ca: A.lowF(r.shift) }) : '', i.fullName && i.phone ? X('zoAcc0', { ten: i.fullName, sdt: i.phone }) : i.fullName ? X('zoMeN', { ten: i.fullName }) : i.phone ? X('zoMeP', { sdt: i.phone }) : ''], '', { title: X('erZalo'), ask: X('erZaloIn', { ky: r.exam }), end: X('erZaloDoc'), opened: () => { const x = find(r.id); if (!x) return; x.zalo = Date.now(); x.hist = (x.hist || []).concat({ s: 'new', at: Date.now(), note: 'Học viên mở Zalo để gửi' }); put(x); setTimeout(() => A.rerenderView && A.rerenderView(), 50); } }); };

  /* ---------- Trang chi tiết hồ sơ ---------- */
  A.views.examRegDetail = (id) => ({
    title: 'Hồ sơ đăng ký thi', edit: () => '#/ho-so-thi/' + encodeURIComponent(id), crumb: ['#/dang-ky-thi', 'Đăng ký thi'],
    html() {
      const r = find(id); if (!r) return `<div class="card empty">${A.cam('sad', 80)}<h2>Không tìm thấy hồ sơ</h2><a class="btn b-r" href="#/dang-ky-thi">Về danh sách</a></div>`;
      const c = center(r.center) || {}, s = session(r.session), d = A.regExamDate(r), i = r.info || {}, n = d ? days(d) : null;
      const canEdit = ['new', 'received', 'fix'].includes(r.status), canCancel = ['new', 'received', 'fix', 'registering'].includes(r.status);
      const hist = (r.hist || []).slice().reverse();
      const row = (k, v) => v ? `<div><span>${k}</span><b>${v}</b></div>` : '';
      const p = A.store.get().profile;
      return `<section class="card pad stack"><div class="row"><div><div class="eyebrow">${esc(r.exam)} · ${esc(r.test || '')}</div><h2 style="font-size:22px">${esc(c.name || '')}</h2>
          <p class="muted">${d ? esc(s ? sessDate(s) : dmy(d)) + (n != null && n >= 0 ? ` · còn ${n} ngày` : '') : 'Chờ đợt thi tiếp theo'}${r.shift ? ' · Ca ' + esc(r.shift.toLowerCase()) : ''}</p></div>${newTag(r)}</div>
        ${progressBar(r)}${r.status === 'new' ? '' : `<p class="muted" style="font-size:14px">${esc(ST[r.status].desc)}</p>`}
        ${r.status === 'new' && A.zaloNum() ? `<button class="btn ${r.zalo ? 'b-o' : 'b-r'}" style="align-self:flex-start" data-er="zalo">${A.icon.zalo(18)} ${esc(A.uiTx(r.zalo ? 'erZalo2' : 'erZalo'))}</button>` : ''}
        ${r.msg ? `<p class="er-msg"><b>Trung tâm nhắn:</b> ${esc(r.msg)}</p>` : ''}
        <div class="er-kv">${row('Số báo danh', esc(r.sbd || ''))}${row('Phòng thi', esc(r.room || ''))}${row('Địa điểm', esc(r.venue || c.addr || ''))}${row('Lệ phí', esc(money(c.fee)) + (r.paid ? ' · <span class="tag t-grn">Đã đóng</span>' : ''))}${r.score ? row('Điểm thi', esc(r.score)) : ''}${r.level ? row('Kết quả', esc(r.level)) : ''}</div>
        <div class="row" style="justify-content:flex-start;gap:8px">${canEdit ? `<a class="btn b-o" href="#/dang-ky-thi/${esc(r.id)}/sua">Sửa hồ sơ</a>` : ''}${d && p.examDate !== d && !['cancelled'].includes(r.status) ? `<button class="btn b-o" data-er="setdate">Dùng ngày này cho lộ trình</button>` : d && p.examDate === d ? '<span class="tag t-grn">Lộ trình đang đếm ngược tới ngày thi này</span>' : ''}${canCancel ? '<button class="btn b-o" data-er="cancel">Hủy đăng ký</button>' : ''}${['cancelled', 'cert'].includes(r.status) ? '<button class="btn b-o" data-er="del">Xóa khỏi máy này</button>' : ''}</div></section>
      <section class="card pad stack"><h2 style="font-size:18px">Thông tin đã khai</h2><div class="er-kv">
        ${row('Họ và tên', esc(i.fullName))}${r.exam === 'APTIS' ? row('Tên trên chứng chỉ', esc(latin(i.fullName))) : ''}${row('Ngày sinh', esc(dmy(i.dob)))}${row('Giới tính', esc(i.gender))}${row('Nơi sinh', esc(i.birthPlace))}${row('Quốc tịch', esc(i.nationality))}
        ${row(esc(i.idType || 'CCCD'), esc(mask(i.idNo)))}${row('Ngày cấp', esc(dmy(i.idIssue)))}${row('Nơi cấp', esc(i.idPlace))}${row('Ngày hết hạn', esc(dmy(i.idExpiry)))}
        ${row('Điện thoại', esc(i.phone))}${row('Email', esc(i.email))}${row('Đơn vị học tập, công tác', esc(i.org))}${row('Mục đích thi', esc(i.purpose))}${row('Nhận chứng chỉ', i.pickup === 'center' ? 'Trung tâm nhận hộ (cần giấy ủy quyền)' : 'Tự nhận tại đơn vị tổ chức')}${i.special ? row('Hỗ trợ đặc biệt', esc(i.specialNote || 'Có')) : ''}</div>
        <div class="er-docs"${r.photo || r.idFront || r.idBack ? '' : ' hidden'}>${[['photo', 'Ảnh chân dung'], ['idFront', 'CCCD mặt trước'], ['idBack', 'CCCD mặt sau']].map(([k, t]) => `<figure>${r[k] ? `<img src="${r[k]}" alt="${t}">` : '<span class="er-noimg">Chưa có</span>'}<figcaption>${t}</figcaption></figure>`).join('')}</div></section>
      <section class="card pad stack"><h2 style="font-size:18px">Lịch sử cập nhật</h2><div class="hist">${hist.map((h) => `<div><span>${esc(ST[h.s] ? ST[h.s].name : h.s)}${h.note ? `<br><small class="muted">${esc(h.note)}</small>` : ''}</span><span class="muted">${esc(new Date(h.at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }))}</span></div>`).join('')}</div></section>
      <p class="muted" style="font-size:13px">Nguồn lịch: <a href="${esc(c.src || '#')}" target="_blank" rel="noopener">${esc(c.srcName || c.src || '')}</a>, cập nhật ${esc(dmy(c.updated))}.</p>`;
    },
    onClick(b) {
      const r = find(id); if (!r || !b.dataset.er) return;
      const a = b.dataset.er;
      if (a === 'zalo') { zaloReg(r); return; }
      if (a === 'setdate') { A.store.get().profile.examDate = A.regExamDate(r); A.store.save(); A.toast('Lộ trình đã được tính theo ngày thi này'); return true; }
      if (a === 'cancel') { A.dialog({ title: 'Hủy đăng ký kỳ thi này?', html: '<p class="muted">Trung tâm sẽ dừng nộp hồ sơ. Nếu lệ phí đã được nộp cho đơn vị tổ chức, việc hoàn phí sẽ theo quy định của đơn vị đó.</p>', ok: 'Hủy đăng ký', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; r.status = 'cancelled'; r.hist.push({ s: 'cancelled', at: Date.now(), note: 'Học viên hủy' }); put(r); A.loc.hash = '#/dang-ky-thi/' + r.id; A.rerenderView && A.rerenderView(); }); return; }
      if (a === 'del') { A.dialog({ title: 'Xóa hồ sơ khỏi máy này?', html: '<p class="muted">Thông tin và ảnh giấy tờ sẽ bị xóa khỏi trình duyệt này và không lấy lại được.</p>', ok: 'Xóa', cancel: 'Hủy', cls: 'dlg-sm' }).then((ok) => { if (!ok) return; saveAll(all().filter((x) => x.id !== id)); A.loc.hash = '#/dang-ky-thi'; }); }
    }
  });

  /* ---------- Biểu mẫu đăng ký nhiều bước ---------- */
  const STEPS = ['Kỳ thi', 'Đơn vị và ngày', 'Thông tin', 'Giấy tờ', 'Xem lại'];
  A.views.examRegNew = (editId) => {
    const old = editId ? find(editId) : null;
    const p = A.store.get().profile;
    /* Tự lưu nháp hồ sơ đang điền (mỗi lần gõ, chọn, tải ảnh): rời trang không mất gì, quay lại điền tiếp, nên không cần hỏi khi thoát */
    const DKEY = 'itts-exam-reg-draft' + (old ? '-' + old.id : '');
    let saved = null; try { saved = JSON.parse(localStorage.getItem(DKEY) || 'null'); } catch (e) { saved = null; }
    const own = [...new Set((A.COURSES || []).filter((c) => c.owned).map((c) => c.exam))], own1 = own.length === 1 && ['VSTEP', 'APTIS'].includes(own[0]) ? own[0] : '';
    const fresh = () => old ? JSON.parse(JSON.stringify(old)) : { exam: own1, center: '', session: '', test: '', shift: '', info: { fullName: p.fullName || p.name || '', phone: p.phone || '', email: p.email || '', nationality: 'Việt Nam', idType: 'CCCD', pickup: 'self' }, photo: '', idFront: '', idBack: '', useDate: !p.examDate };
    let F = saved && saved.F ? saved.F : fresh();
    let step = saved && saved.F ? (saved.step === 3 && !DOCS() ? 2 : saved.step) : old ? 2 : 0, city = '', errs = {}, restored = !!(saved && saved.F);
    let I = F.info;
    let tmr = 0, touched = false; /* chưa bấm hay gõ gì thì không tạo nháp */
    const draft = (now) => { clearTimeout(tmr); const w = () => { try { localStorage.setItem(DKEY, JSON.stringify({ F, step, at: Date.now() })); } catch (e) { try { localStorage.setItem(DKEY, JSON.stringify({ F: Object.assign({}, F, { photo: '', idFront: '', idBack: '' }), step, at: Date.now() })); } catch (x) { /* bộ nhớ đầy */ } } }; if (now) w(); else tmr = setTimeout(w, 300); };
    let sent = false;
    const dropDraft = () => { clearTimeout(tmr); localStorage.removeItem(DKEY); };
    const C = () => center(F.center);
    const field = (k, label, attrs, hint) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="er-${k}">${label}</label><input id="er-${k}" data-i="${k}" value="${esc(I[k] || '')}" ${attrs || ''}>${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : hint ? `<small class="muted">${hint}</small>` : ''}</div>`;
    const select = (k, label, opts, hint) => `<div class="field${errs[k] ? ' er-bad' : ''}"><label for="er-${k}">${label}</label><select id="er-${k}" data-i="${k}"><option value="">Chọn…</option>${opts.map((o) => `<option ${I[k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : hint ? `<small class="muted">${hint}</small>` : ''}</div>`;

    const stepExam = () => `<div class="er-pick2">${[['VSTEP', 'Kỳ thi đánh giá năng lực tiếng Anh theo khung 6 bậc của Việt Nam. Mỗi trường được cấp phép tự ra lịch.', 'Lệ phí khoảng 1.500.000đ đến 1.800.000đ'], ['APTIS', 'Bài thi Aptis ESOL của British Council, thi trên máy tính, quy đổi CEFR. Thi gần như mỗi ngày ở Hà Nội, TP.HCM.', 'Lệ phí 2.000.000đ, đăng ký trước 11 ngày']].map(([x, d, f]) => `<button class="card pad er-opt" data-ex="${x}" aria-pressed="${F.exam === x}"><b>${x}</b><span class="muted">${d}</span><small>${f}</small></button>`).join('')}</div>`;

    const stepCenter = () => {
      const cs = (A.EXAM_CENTERS || []).filter((c) => c.exam === F.exam), cities = [...new Set(cs.map((c) => c.city))];
      const list = cs.filter((c) => !city || c.city === city);
      const sessHtml = (c) => {
        const all = (A.EXAM_SESSIONS || []).filter((s) => s.center === c.id && sessState(s) !== 'past' && days(s.date) > 0).sort((a, b) => a.date.localeCompare(b.date));
        const nClosed = all.filter((s) => sessState(s) === 'closed').length, ss = nClosed > 2 ? all.filter((s) => sessState(s) !== 'closed') : all;
        const lab = { open: (s) => `Hạn nộp ${dm(s.close)}`, unknown: () => 'Hạn theo thông báo', soon: (s) => `Mở nhận ${dm(s.open)}`, closed: () => 'Hết hạn nộp' };
        return `<div class="er-sess">${ss.map((s) => { const k = sessState(s), dis = k === 'closed'; return `<button class="er-s er-s-${k}" data-se="${esc(s.id)}" data-c="${esc(c.id)}" aria-pressed="${F.session === s.id}" ${dis ? 'disabled' : ''}><b>${esc(sessDate(s))}</b><small>${lab[k](s)}</small></button>`; }).join('')}
          ${nClosed > 2 ? `<span class="er-s er-s-hid"><b>${nClosed} ngày khác</b><small>Đã hết hạn nộp hồ sơ</small></span>` : ''}<button class="er-s er-s-next" data-se="next" data-c="${esc(c.id)}" aria-pressed="${F.session === 'next' && F.center === c.id}"><b>Đợt tiếp theo</b><small>Trung tâm đăng ký khi có lịch mới</small></button></div>`;
      };
      return `${cities.length > 1 ? `<div class="seg" role="group" aria-label="Lọc theo thành phố">${[['', 'Tất cả']].concat(cities.map((x) => [x, x])).map(([v, t]) => `<button data-city="${esc(v)}" aria-pressed="${city === v}">${esc(t)}</button>`).join('')}</div>` : ''}
        ${errs.session ? `<p class="er-err">${esc(errs.session)}</p>` : ''}
        ${list.map((c) => `<article class="card pad er-center${F.center === c.id ? ' on' : ''}"><div class="row"><div><h3>${esc(c.name)}</h3><p class="muted">${esc(c.city)} · ${esc(c.addr)}</p></div><span class="tag t-gray">${esc(money(c.fee))}</span></div>
          ${sessHtml(c)}
          <details class="er-more"><summary>Yêu cầu hồ sơ, hạn nộp, nguồn lịch</summary><ul>${(c.docs || []).map((d) => `<li>${esc(d)}</li>`).join('')}</ul><p><b>Hạn nộp:</b> ${esc(c.deadline || '')}</p>${c.note ? `<p class="muted">${esc(c.note)}</p>` : ''}<p class="muted">Nguồn: <a href="${esc(c.src)}" target="_blank" rel="noopener">${esc(c.srcName || c.src)}</a> · cập nhật ${esc(dmy(c.updated))}</p></details></article>`).join('')}`;
    };

    const stepInfo = () => {
      const c = C() || { tests: [] };
      return `<div class="form">
        ${field('fullName', 'Họ và tên (có dấu, như trên CCCD)', 'autocomplete="name" maxlength="60"', F.exam === 'APTIS' ? 'Chứng chỉ Aptis in không dấu: ' + esc(latin(I.fullName) || 'NGUYEN VAN A') : '')}
        ${field('dob', 'Ngày sinh', 'type="date" autocomplete="bday"')}
        ${select('gender', 'Giới tính', ['Nam', 'Nữ'])}
        ${field('birthPlace', 'Nơi sinh (tỉnh, thành phố)', 'maxlength="60" placeholder="Ví dụ: Hà Nội"', 'In trên chứng chỉ VSTEP')}
        ${field('nationality', 'Quốc tịch', 'maxlength="40"')}
        ${DOCS() ? `${select('idType', 'Giấy tờ tùy thân', ['CCCD', 'Hộ chiếu'])}
        ${field('idNo', I.idType === 'Hộ chiếu' ? 'Số hộ chiếu' : 'Số CCCD (12 số)', `inputmode="${I.idType === 'Hộ chiếu' ? 'text' : 'numeric'}" maxlength="12" autocomplete="off"`, 'Chỉ lưu trên máy này')}
        ${field('idIssue', 'Ngày cấp', 'type="date"')}
        ${field('idPlace', 'Nơi cấp', 'maxlength="80" placeholder="Ví dụ: Cục CS QLHC về TTXH"')}
        ${field('idExpiry', 'Ngày hết hạn', 'type="date"', 'Giấy tờ phải còn hạn đến ngày thi')}` : ''}
        ${field('phone', 'Số điện thoại', 'type="tel" inputmode="tel" maxlength="11" autocomplete="tel"')}
        ${field('email', 'Email cá nhân của thí sinh', 'type="email" autocomplete="email" maxlength="80"', F.exam === 'APTIS' ? 'Aptis bắt buộc email của chính thí sinh' : 'Nhận thông báo từ đơn vị tổ chức')}
        ${field('org', 'Trường hoặc cơ quan đang học, làm việc', 'maxlength="100"')}
        ${select('purpose', 'Mục đích thi', A.REG_PURPOSES)}
        <div class="field${errs.test ? ' er-bad' : ''}"><label for="er-test">Bài thi</label><select id="er-test" data-f="test"><option value="">Chọn…</option>${c.tests.map((t) => `<option ${F.test === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>${errs.test ? `<small class="er-err">${esc(errs.test)}</small>` : ''}</div>
        ${F.exam === 'APTIS' ? `<div class="field"><label for="er-shift">Ca thi mong muốn</label><select id="er-shift" data-f="shift">${['Sáng', 'Chiều', 'Ca nào cũng được'].map((t) => `<option ${F.shift === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>` : ''}
        <div class="field"><label for="er-pickup">Nhận chứng chỉ</label><select id="er-pickup" data-i="pickup"><option value="self" ${I.pickup !== 'center' ? 'selected' : ''}>Tự nhận tại đơn vị tổ chức</option><option value="center" ${I.pickup === 'center' ? 'selected' : ''}>Trung tâm nhận hộ (cần giấy ủy quyền)</option></select></div>
      </div>
      <label class="er-chk"><input type="checkbox" data-i="special" ${I.special ? 'checked' : ''}><span>Tôi cần hỗ trợ đặc biệt khi thi (khuyết tật, sức khỏe)</span></label>
      ${I.special ? `<div class="field"><label for="er-specialNote">Mô tả nhu cầu hỗ trợ</label><input id="er-specialNote" data-i="specialNote" value="${esc(I.specialNote || '')}" maxlength="200"></div>` : ''}`;
    };

    const up = (k, t, hint, req) => `<div class="er-up${errs[k] ? ' er-bad' : ''}"><div class="er-up-img">${F[k] ? `<img src="${F[k]}" alt="${t}">` : `<span>${A.icon.grid(28)}</span>`}</div><div><b>${t}${req ? '' : ' <small class="muted">(không bắt buộc)</small>'}</b><p class="muted">${hint}</p>
      <label class="btn b-o er-file">${F[k] ? 'Chọn ảnh khác' : 'Chọn ảnh'}<input type="file" accept="image/*" data-up="${k}"></label>${F[k] ? ` <button class="btn b-link" data-rm="${k}">Bỏ ảnh</button>` : ''}${errs[k] ? `<small class="er-err">${esc(errs[k])}</small>` : ''}</div></div>`;
    const stepDocs = () => {
      const needId = F.exam === 'VSTEP';
      return `${up('photo', 'Ảnh chân dung', 'Chụp trong vòng 6 tháng, nhìn thẳng, nền sáng, không đeo kính râm.', F.exam === 'VSTEP')}${up('idFront', 'Ảnh mặt trước ' + (I.idType || 'CCCD'), 'Rõ chữ, đủ 4 góc, không lóa.', needId)}${I.idType === 'Hộ chiếu' ? '' : up('idBack', 'Ảnh mặt sau CCCD', 'Rõ chữ, đủ 4 góc.', needId)}
      <p class="er-priv">${A.icon.lock(13)} Ảnh chỉ lưu trên máy này. Bạn tự gửi cho trung tâm khi tư vấn viên trả lời trên Zalo.</p>`;
    };

    const stepReview = () => {
      const c = C() || {}, s = session(F.session);
      const row = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`;
      return `<div class="er-kv">${row('Kỳ thi', esc(F.exam + ' · ' + F.test))}${row('Đơn vị', esc(c.name))}${row('Ngày thi', s ? esc(sessDate(s)) : 'Đợt tiếp theo khi có lịch')}${s && s.close ? row('Hạn nộp hồ sơ', esc(dmy(s.close))) : ''}${F.shift ? row('Ca thi', esc(F.shift)) : ''}${row('Lệ phí', esc(money(c.fee)))}
        ${row('Họ và tên', esc(I.fullName))}${F.exam === 'APTIS' ? row('Tên trên chứng chỉ', esc(latin(I.fullName))) : ''}${row('Ngày sinh', esc(dmy(I.dob)))}${I.idNo ? row(esc(I.idType), esc(mask(I.idNo))) : ''}${row('Điện thoại', esc(I.phone))}${row('Email', esc(I.email))}${!DOCS() ? '' : row('Ảnh', [F.photo && 'chân dung', F.idFront && 'mặt trước', F.idBack && 'mặt sau'].filter(Boolean).join(', ') || 'chưa có')}</div>
        ${s ? `<label class="er-chk"><input type="checkbox" data-f="useDate" ${F.useDate ? 'checked' : ''}><span>Dùng ngày thi này cho Lộ trình học và đếm ngược${p.examDate && p.examDate !== s.date ? ` (thay cho ${esc(dmy(p.examDate))})` : ''}</span></label>` : ''}
        <label class="er-chk${errs.agree ? ' er-bad' : ''}"><input type="checkbox" data-f="agree" ${F.agree ? 'checked' : ''}><span>Tôi xác nhận thông tin trên đầy đủ, chính xác và khớp với giấy tờ tùy thân. Thông tin này dùng để đăng ký thi và in trên chứng chỉ. Nếu giấy tờ không khớp, tôi có thể không được vào phòng thi và không được hoàn lệ phí.</span></label>
        <label class="er-chk${errs.agree2 ? ' er-bad' : ''}"><input type="checkbox" data-f="agree2" ${F.agree2 ? 'checked' : ''}><span>Tôi đồng ý để The Tutors dùng thông tin này đăng ký thi giúp tôi với đơn vị tổ chức.</span></label>
        ${errs.agree || errs.agree2 ? '<p class="er-err">Bạn đánh dấu cả hai ô xác nhận rồi lưu hồ sơ nhé.</p>' : ''}`;
    };

    const validate = () => {
      errs = {};
      if (step === 0 && !F.exam) errs.exam = 1;
      if (step === 1 && (!F.center || !F.session)) errs.session = 'Bạn chọn một ngày thi hoặc “Đợt tiếp theo” ở một đơn vị nhé.';
      if (step === 2) {
        const need = ['fullName', 'dob', 'gender', 'nationality', 'phone', 'email', 'purpose'].concat(DOCS() ? ['idNo', 'idIssue', 'idPlace'] : [], F.exam === 'VSTEP' ? ['birthPlace'] : DOCS() ? ['idExpiry'] : []);
        need.forEach((k) => { if (!String(I[k] || '').trim()) errs[k] = 'Bạn cần điền mục này'; });
        if (!F.test) errs.test = 'Chọn bài thi';
        if (I.fullName && I.fullName.trim().split(/\s+/).length < 2) errs.fullName = 'Bạn ghi đủ họ và tên nhé';
        if (I.idNo && I.idType !== 'Hộ chiếu' && !/^\d{12}$/.test(I.idNo)) errs.idNo = 'Số CCCD gồm 12 chữ số';
        if (I.idNo && I.idType === 'Hộ chiếu' && !/^[A-Z0-9]{6,12}$/i.test(I.idNo)) errs.idNo = 'Số hộ chiếu chưa đúng';
        if (I.phone && !/^0\d{9}$/.test(I.phone.replace(/\s/g, ''))) errs.phone = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0';
        if (I.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I.email)) errs.email = 'Email chưa đúng';
        if (I.dob) { const age = (new Date(today()) - new Date(I.dob)) / (365.25 * 864e5); if (age < (F.exam === 'APTIS' ? 13 : 15) || age > 90) errs.dob = F.exam === 'APTIS' ? 'Aptis dành cho thí sinh từ 13 tuổi' : 'Ngày sinh chưa hợp lệ'; }
        const s = session(F.session);
        if (I.idExpiry && s && I.idExpiry < (s.date2 || s.date)) errs.idExpiry = 'Giấy tờ hết hạn trước ngày thi';
        if (I.idIssue && I.idIssue > today()) errs.idIssue = 'Ngày cấp chưa hợp lệ';
      }
      if (step === 3 && DOCS() && F.exam === 'VSTEP') { if (!F.photo) errs.photo = 'Cần ảnh chân dung'; if (!F.idFront) errs.idFront = 'Cần ảnh mặt trước'; if (I.idType !== 'Hộ chiếu' && !F.idBack) errs.idBack = 'Cần ảnh mặt sau'; }
      if (step === 4) { if (!F.agree) errs.agree = 1; if (!F.agree2) errs.agree2 = 1; }
      return !Object.keys(errs).length;
    };
    const submit = () => {
      const s = session(F.session), c = C(), now = Date.now();
      const r = old || { id: 'er' + now.toString(36), at: now, status: 'new', hist: [], msg: '', sbd: '', room: '', score: '', level: '', paid: false };
      Object.assign(r, { exam: F.exam, center: F.center, centerName: c.name, session: F.session, date: s ? s.date : '', test: F.test, shift: F.shift || '', info: I, photo: F.photo, idFront: F.idFront, idBack: F.idBack });
      if (old) { if (r.status === 'fix') r.status = 'received'; r.hist.push({ s: r.status, at: now, note: 'Học viên sửa hồ sơ' }); } else r.hist.push({ s: 'new', at: now, note: 'Học viên lưu hồ sơ' });
      if (!put(r)) return;
      dropDraft(); sent = true; touched = false;
      if (s && F.useDate) { A.store.get().profile.examDate = s.date; A.store.save(); }
      if (old || !A.zaloNum()) A.toast(old ? 'Đã cập nhật hồ sơ' : A.uiTx('erSaved'));
      if (r.status === 'new' && !r.zalo && A.zaloNum()) setTimeout(() => zaloReg(r), 350);
      A.loc.hash = A.url.examReg(r.id);
    };
    const BODY = [stepExam, stepCenter, stepInfo, stepDocs, stepReview];
    const TIPS = ['Bạn muốn đăng ký kỳ thi nào?', 'Bạn chọn đơn vị tổ chức và ngày thi còn nhận hồ sơ. Lịch có thể thay đổi nên trung tâm sẽ xác nhận lại với bạn.', 'Bạn điền đúng như trên giấy tờ tùy thân nhé, vì thông tin này được in trên chứng chỉ.', () => F.exam === 'VSTEP' ? 'Đơn vị tổ chức VSTEP yêu cầu ảnh chân dung và ảnh 2 mặt CCCD.' : 'Aptis không bắt buộc ảnh, nhưng có ảnh CCCD giúp trung tâm đối chiếu nhanh hơn.', 'Bạn kiểm tra lại, lưu hồ sơ rồi nhắn Zalo cho trung tâm nhé.'];
    return {
      title: old ? 'Sửa hồ sơ đăng ký thi' : 'Đăng ký kỳ thi mới', edit: () => (step === 1 ? '#/lich-thi' : step === 2 ? '#/chu-giao-dien/reg-purposes' : '#/don-vi-thi'), crumb: [A.url.examRegs(), 'Đăng ký thi'],
      unmount: () => { if (F.exam && touched) draft(true); },
      html() {
        return `<section class="card pad stack er-wiz"><ol class="er-wsteps">${STEPS.map((t, i) => (i === 3 && !DOCS() ? '' : `<li class="${i < step ? 'done' : i === step ? 'cur' : ''}"><i>${i < step ? A.icon.check(12) : i + (i > 3 && !DOCS() ? 0 : 1)}</i><span>${t}</span></li>`)).join('')}</ol>
          ${restored ? `<div class="er-restore"><span>${A.icon.check(14)} Đây là hồ sơ bạn đang điền dở. Hồ sơ được tự lưu trên máy này nên bạn rời trang cũng không mất.</span><button class="btn b-link" data-er-reset>${old ? 'Bỏ thay đổi' : 'Điền lại từ đầu'}</button></div>` : ''}
          <div><h2 style="font-size:20px">${STEPS[step]}${F.exam && step > 0 ? ` · ${F.exam}` : ''}</h2><p class="muted" style="font-size:14px">${typeof TIPS[step] === 'function' ? TIPS[step]() : TIPS[step]}</p></div>
          ${BODY[step]()}
          <div class="row er-nav">${step > (old ? 2 : 0) ? '<button class="btn b-o" data-nav="-1">Quay lại</button>' : '<span></span>'}${step === 0 && !F.exam ? '' : `<button class="btn b-r" data-nav="1">${step === 4 ? 'Lưu hồ sơ' : 'Tiếp tục'}</button>`}</div></section>`;
      },
      onClick(b) {
        touched = true; const r = this._click(b); if (F.exam && !sent) draft(); return r;
      },
      _click(b) {
        if (b.dataset.erReset != null) { dropDraft(); F = fresh(); I = F.info; step = old ? 2 : 0; errs = {}; restored = false; return true; }
        if (b.dataset.ex) { if (F.exam !== b.dataset.ex) { F.exam = b.dataset.ex; F.center = ''; F.session = ''; F.test = ''; city = ''; } step = 1; errs = {}; scrollTo(0, 0); return true; }
        if (b.dataset.city != null) { city = b.dataset.city; return true; }
        if (b.dataset.se) { F.center = b.dataset.c; F.session = b.dataset.se; const c = C(); if (!c.tests.includes(F.test)) F.test = c.tests.length === 1 ? c.tests[0] : ''; errs = {}; return true; }
        if (b.dataset.rm) { F[b.dataset.rm] = ''; draft(true); return true; }
        if (b.dataset.nav) {
          const d = +b.dataset.nav;
          if (d < 0) { step--; if (step === 3 && !DOCS()) step--; errs = {}; scrollTo(0, 0); return true; }
          if (!validate()) { A.toast('Bạn kiểm tra lại các mục đánh dấu đỏ nhé'); setTimeout(() => { const e = document.querySelector('.er-bad,.er-err'); if (!e) return; const y = e.getBoundingClientRect(); scrollBy({ top: y.top - 120 }); const i = e.querySelector('input,select'); if (i && i.type !== 'file') i.focus({ preventScroll: true }); }, 60); return true; }
          if (step === 4) return submit();
          step++; if (step === 3 && !DOCS()) step++; scrollTo(0, 0); return true;
        }
      },
      onInput(e) { const t = e.target; touched = true; if (t.dataset.i || t.dataset.f) draft(); if (t.dataset.i && t.type !== 'checkbox') { I[t.dataset.i] = t.value; if (t.dataset.i === 'fullName' && F.exam === 'APTIS') { const h = t.parentElement.querySelector('small.muted'); if (h) h.textContent = 'Chứng chỉ Aptis in không dấu: ' + (latin(t.value) || 'NGUYEN VAN A'); } } },
      onChange(e) {
        const t = e.target;
        if (t.dataset.up && t.files && t.files[0]) { shrink(t.files[0], t.dataset.up === 'photo' ? 600 : 1000).then((url) => { F[t.dataset.up] = url; delete errs[t.dataset.up]; draft(true); A.rerenderView(); }).catch(() => A.toast('Không đọc được ảnh này')); return; }
        if (t.dataset.f || t.dataset.i) draft();
        if (t.dataset.f) { F[t.dataset.f] = t.type === 'checkbox' ? t.checked : t.value; return t.type === 'checkbox' && false; }
        if (t.dataset.i) { I[t.dataset.i] = t.type === 'checkbox' ? t.checked : t.value; if (['special', 'idType'].includes(t.dataset.i)) return true; }
      }
    };
  };
})(window.App);
/* Thẻ "Đăng ký thi" ở trang Hồ sơ */
(function (A) {
  /* Học viên chỉ học TOEIC thì không hiện Đăng ký thi VSTEP, APTIS (trừ khi đã có hồ sơ); chưa mua gì thì vẫn hiện */
  A.examRegFor = () => { const own = (A.COURSES || []).filter((c) => c && c.owned).map((c) => c.exam); return A.rule('ownExamsOnly') === false || (!own.length && A.hien('dangkythi')) || own.some((e) => e !== 'TOEIC') || A.examRegs.all().length > 0; };
  A.examRegCard = () => {
    if (!A.examRegFor()) return '';
    const L = A.examRegs.all().filter((r) => !['cert', 'cancelled'].includes(r.status)), st = {}; A.REG_STATUS.forEach((s) => { st[s.id] = s.name; });
    return `<section class="card pad row er-pcard"><div><h2 style="font-size:18px">Đăng ký thi VSTEP, APTIS</h2><p class="muted" style="font-size:14px">${L.length ? `${L.length} hồ sơ đang theo dõi · mới nhất: ${A.esc(st[L[L.length - 1].status])}` : A.esc(A.uiTx('erSub'))}</p></div><a class="btn b-r" href="#/dang-ky-thi">${L.length ? 'Xem hồ sơ' : 'Đăng ký thi'}</a></section>`;
  };
})(window.App);
