/* Trang Hỏi Mentor (#/hoi-mentor): xếp hàng gặp Mentor qua Zoom trong giờ trực, gửi câu hỏi bằng chữ ngoài giờ.
   Luật hàng chờ và dữ liệu: src/js/mentorq.js (A.mq). Cài đặt: A.MENTOR_ROOM (admin › Mentor trực tuyến › Khung giờ & phòng Mentor).
   Các trạng thái của học viên: chưa có gói Mentor › ghi câu hỏi › đang chờ (vị trí, giờ dự kiến) › đến lượt (đếm ngược để vào) › trong phòng (đồng hồ lượt) › xong. */
(function (A) {
  const { esc, icon } = A;
  const DK = 'itts-mq-draft';
  const draft = () => { try { const v = JSON.parse(sessionStorage.getItem(DK) || 'null'); if (v && typeof v === 'object') return { skill: v.skill || '', text: v.text || '', files: Array.isArray(v.files) ? v.files : [], want: v.want || '' }; } catch (e) { /* bỏ qua */ } return { skill: '', text: '', files: [], want: '' }; };
  const keep = (F) => { try { sessionStorage.setItem(DK, JSON.stringify(F)); } catch (e) { /* bỏ qua */ } };
  const kb = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');
  const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const when = (t) => A.mq.hm(t) + (A.dayKey(new Date(t)) === A.today() ? '' : ', ' + new Date(t).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }));
  const files = (L) => (L && L.length ? `<span class="mq-files">${L.map((f) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)}</span>`).join('')}</span>` : '');

  const C0 = () => A.mq.cfg();
  /* Phòng Zoom thật: sdk = khung Zoom nhúng trong trang (máy tính), link = mở trong app Zoom (điện thoại, hoặc khi không nhúng được).
     zhost giữ nguyên giữa các lần vẽ lại trang (khung Zoom không bị tắt khi danh sách câu hỏi đổi) */
  let zmode = '', zlink = '', zhost = null;
  const zattach = () => { const slot = document.getElementById('mq-zslot'); if (slot && zhost && zhost.parentNode !== slot) slot.appendChild(zhost); };
  const zreset = () => { zmode = ''; zlink = ''; zhost = null; };
  /* Kỹ năng gợi ý theo tên phần học (học viên không phải chọn lại) */
  const skillOf = (n) => { const t = String(n || '').toLowerCase(), sk = C0().skills || []; const g = /read|đọc/.test(t) ? 'Đọc' : /listen|nghe/.test(t) ? 'Nghe' : /writ|viết/.test(t) ? 'Viết' : /speak|nói|pronun|phát âm/.test(t) ? 'Nói' : 'Ngữ pháp, từ vựng'; return sk.includes(g) ? g : sk[0] || g; };

  /* Hộp "Hỏi Mentor câu này" (nút trong bài học, Sổ câu sai, Tự đánh giá): kèm sẵn chỗ đang học, câu, đáp án học viên chọn.
     Có gói: Gửi câu hỏi (bằng chữ) hoặc Xếp hàng gặp Zoom khi đang trong giờ trực.
     Chưa có gói: lời mời mua gói ngay trong hộp, kèm số câu hỏi thử miễn phí (A.MENTOR_ROOM.freeAsks, sửa trong admin). */
  A.mentorAsk = (x) => {
    x = x || {};
    const C = C0(), ctx = { where: x.where || '', q: String(x.q || '').replace(/\s+/g, ' ').trim().slice(0, 300), mine: x.mine || '', right: x.right || '' };
    const skill = x.skill || skillOf(x.part), R = A.mq.right(), free = A.mq.freeLeft(), d = A.mq.read(), queued = !!A.mq.mine(d);
    const zoom = R.ok && C.on !== false && !!A.mq.nowSlot() && !queued, canSend = R.ok || free > 0;
    let text = '';
    const box = `<div class="mqa-ctx">${A.mq.ctxHTML(ctx)}</div>`;
    const inp = canSend ? `<label class="vh" for="mqa-text">Câu hỏi của bạn</label><textarea id="mqa-text" class="write" rows="3" maxlength="800" placeholder="${esc(C.qPh || '')}"></textarea><p class="mq-err" id="mqa-err" role="alert" hidden></p>` : '';
    const buy = R.ok ? '' : `<div class="mqa-buy">${icon.chat(16)}<span>${R.pend ? 'Bạn có Mentor không giới hạn chưa bắt đầu. Mở trang Hỏi Mentor và bấm Bắt đầu Mentor để dùng.' : esc(C.qBuy || '') + (free > 0 ? ` Bạn được gửi thử miễn phí <b>${free} câu hỏi bằng chữ</b>.` : ' Bạn đã dùng hết câu hỏi thử miễn phí.')}</span></div>`;
    const use = R.ok ? `<p class="muted mqa-use">${R.unl ? `Mentor không giới hạn, còn ${R.M.uLeft} ngày.` : `Bạn còn ${R.left} buổi Mentor. Gửi bằng chữ không trừ buổi; lượt vào phòng Zoom đầu tiên trong ngày trừ 1 buổi, các lượt sau cùng ngày không trừ.`}${queued ? ' Bạn đang trong hàng chờ Zoom, câu này gửi bằng chữ.' : !zoom && C.on !== false ? ' Ngoài giờ trực, Mentor trả lời bằng chữ trong ca kế tiếp.' : ''}</p>` : '';
    const btns = R.ok ? `<button class="btn ${zoom ? 'b-o' : 'b-r'}" data-dlg="send">${icon.chat(16)} Gửi câu hỏi</button>${zoom ? `<button class="btn b-r" data-dlg="zoom">${icon.video(16)} Xếp hàng gặp Zoom</button>` : ''}`
      : R.pend ? '<button class="btn b-r" data-dlg="page">Mở Hỏi Mentor</button>'
        : `${free > 0 ? `<button class="btn b-o" data-dlg="send">${icon.chat(16)} Gửi thử miễn phí</button>` : ''}<button class="btn b-r" data-dlg="shop">Chọn gói Mentor</button>`;
    const onIn = (e) => { if (e.target.id === 'mqa-text') text = e.target.value; };
    const guard = (e) => { const b = e.target.closest && e.target.closest('.dlg-mqa [data-dlg="send"],.dlg-mqa [data-dlg="zoom"]'); if (!b || text.trim().length >= 5) return; e.stopPropagation(); e.preventDefault(); const m = document.getElementById('mqa-err'); if (m) { m.hidden = false; m.textContent = 'Ghi thêm chỗ bạn chưa hiểu (ít nhất vài chữ) để Mentor trả lời đúng ý.'; } const t = document.getElementById('mqa-text'); if (t) t.focus(); };
    document.addEventListener('input', onIn); document.addEventListener('click', guard, true);
    setTimeout(() => { const t = document.getElementById('mqa-text'); if (t) t.focus(); }, 60);
    return A.dialog({ cls: 'dlg-mqa', art: `<div class="mup-head">${A.cam ? A.cam(R.ok ? 'hi' : 'think', 56) : ''}<div class="cb-badge">${icon.chat(14)} Hỏi Mentor</div></div>`, title: x.title || 'Hỏi Mentor câu này',
      html: `${box}${inp}${buy}${use}<div class="dlg-acts mqa-acts">${btns}</div>` }).then((v) => {
      document.removeEventListener('input', onIn); document.removeEventListener('click', guard, true);
      const q = { skill, text: text.trim(), files: [], ctx, from: 'lesson' };
      if (v === 'send') { A.mq.ask(Object.assign(q, { trial: !R.ok })); if (!R.ok) A.mq.useFree(); A.toast('Đã gửi câu hỏi cho Mentor. Câu trả lời hiện ở trang Hỏi Mentor'); }
      else if (v === 'zoom') { const r = A.mq.join(q); if (r.err) A.toast(r.err); else { A.toast('Đã xếp hàng. Đến lượt app sẽ báo'); location.hash = '#/hoi-mentor'; } }
      else if (v === 'shop') { try { sessionStorage.setItem(DK, JSON.stringify({ skill, text: (ctx.where ? ctx.where + (ctx.q ? ': ' + ctx.q : '') + '\n' : '') + text.trim(), files: [] })); } catch (e) { /* bỏ qua */ } A.showShop('mentor'); }
      else if (v === 'page') location.hash = '#/hoi-mentor';
      return v;
    });
  };

  /* Hộp sửa, bổ sung, hỏi thêm một câu hỏi đã gửi (cùng kiểu hộp Hỏi Mentor câu này) */
  const textDlg = (title, val, withFile, ok) => {
    let text = val || ''; const fl = [];
    const onIn = (e) => { if (e.target.id === 'mqk-text') text = e.target.value; };
    const onCh = (e) => { if (!e.target.matches || !e.target.matches('[data-mqkfile]')) return; [...(e.target.files || [])].filter((f) => f.size <= 10 * 1048576).slice(0, 3 - fl.length).forEach((f) => fl.push({ name: f.name, size: f.size, type: f.type })); const o = document.getElementById('mqk-files'); if (o) o.innerHTML = fl.map((f) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)}</span>`).join(''); };
    document.addEventListener('input', onIn); document.addEventListener('change', onCh);
    setTimeout(() => { const t = document.getElementById('mqk-text'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } }, 60);
    return A.dialog({ cls: 'dlg-mqa', title, html: `<label class="vh" for="mqk-text">${esc(title)}</label><textarea id="mqk-text" class="write" rows="4" maxlength="800">${esc(val || '')}</textarea>${withFile ? `<div class="mq-att"><span id="mqk-files" class="mq-files"></span><label class="btn btn-sm b-o mq-pick">${icon.clip(16)} Đính kèm<input type="file" class="vh" data-mqkfile multiple accept="image/*,.pdf,.doc,.docx"></label></div>` : ''}`, ok, cancel: 'Hủy' })
      .then((v) => { document.removeEventListener('input', onIn); document.removeEventListener('change', onCh); return v ? { text: text.trim(), files: fl } : null; });
  };

  A.views.mentor = () => {
    const F = draft();
    let editing = false, mic = true, cam = false, warned = '', sig = '', err = '', joining = false;
    const C = () => A.mq.cfg();
    const state = (d) => { const e = A.mq.mine(d), L = A.mq.lastMine(d), R = A.mq.right(); return [e ? e.id + e.status + e.calls + (e.want || '') + (e.moved ? 1 : 0) : '', zmode, joining, (d.cred || []).length, JSON.stringify(A.mq.net().rooms || {}), A.mq.nowSlot() ? 1 : 0, R.ok ? 1 : 0, L ? L.id + L.status : '', d.asks.filter((a) => a.me && a.status === 'ans').length, editing].join('|'); };

    /* ---------- Giờ trực và các phòng ---------- */
    const statusLine = () => {
      const S = A.mq.nowSlot(), N = A.mq.nextSlot(), sl = A.mq.todaySlots();
      if (C().on === false) return `<span class="tag t-gray">Tạm dừng</span><span class="muted">Trung tâm đang tạm dừng Hỏi Mentor qua Zoom.</span>`;
      return S ? `<span class="tag t-grn">${icon.video(14)} Đang trong giờ trực</span><span class="muted">${esc(S.slot.name || 'Ca trực')} đến ${S.forced ? 'hết ngày (bản demo)' : A.mq.hm(S.end)}${sl.length ? ' · Giờ trực mỗi ngày: ' + esc(sl.join(', ')) : ''}</span>`
        : `<span class="tag t-amb">${icon.clock(14)} Ngoài giờ trực</span><span class="muted">${N ? 'Mở lại lúc ' + A.mq.hm(N.start) + (A.dayKey(new Date(N.start)) === A.today() ? ' hôm nay' : ', ' + new Date(N.start).toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit' })) : 'Chưa có lịch trực'}${sl.length ? ' · Giờ trực mỗi ngày: ' + esc(sl.join(', ')) : ''}</span>`;
    };
    /* Mỗi phòng: tên theo phòng Zoom (kèm tên chủ phòng nếu máy chủ đọc được), đang trống hay đang hỗ trợ, số người chọn phòng này và giờ chờ dự kiến */
    const av = (r) => { const n = String(A.mq.roomName(r)), d = n.match(/\d+/); return esc(d ? d[0] : n.replace(/^(Phòng|Phong)\s*/i, '').charAt(0).toUpperCase() || 'P'); };
    const roomsHTML = (d) => {
      const open = !!A.mq.nowSlot(), T = A.mq.turnMs(), waiting = d.list.filter((e) => e.status === 'wait'), RS = A.mq.roomStats(d), any = waiting.filter((e) => !e.want).length, multi = RS.length > 1;
      const anyE = open ? A.mq.estimate(d, null, '') : null;
      return RS.map(({ r, wait, mins, open: ro }) => {
        const x = d.list.find((e) => e.room === r.id && ['in', 'call'].includes(e.status));
        const hrs = (A.mq.own(r).length ? A.mq.own(r) : A.mq.slots()).map((x) => x.from + '–' + x.to).join(', '), sp = A.mq.own(r).length;
        const st = !ro ? ['t-gray', 'Ngoài giờ'] : !x ? ['t-grn', 'Đang trống'] : x.status === 'call' ? ['t-amb', 'Đang mời người kế tiếp'] : ['t-red', 'Đang hỗ trợ · còn ' + Math.max(1, Math.ceil((x.inAt + T - Date.now()) / 6e4)) + ' phút'];
        return `<div class="mq-room"><span class="mq-av" aria-hidden="true">${av(r)}</span><div class="mq-room-tx"><b>${esc(A.mq.roomLabel(r))}</b><small>${ro ? (multi ? wait + ' người chọn phòng này · ' : '') + (mins ? 'chờ khoảng ' + mins + ' phút' : 'vào được ngay') : hrs ? (sp ? 'Phòng giờ riêng, mở ' : 'Mở ') + esc(hrs) + ' mỗi ngày' : 'Chưa có giờ trực'}</small><span class="tag ${st[0]}">${esc(st[1])}</span></div></div>`;
      }).join('') + `<div class="mq-room mq-wait-n"><span class="mq-av" aria-hidden="true">${icon.users(18)}</span><div class="mq-room-tx"><b>${open ? waiting.length + ' người đang chờ' : 'Hàng chờ mở trong giờ trực'}</b><small>${open && multi ? any + ' người chọn phòng nào trống trước' + (anyE ? ' · chờ khoảng ' + anyE.mins + ' phút' : '') : 'Mỗi lượt tối đa ' + (+C().turnMins || 15) + ' phút'}</small></div></div>`;
    };
    /* Chọn phòng khi xếp hàng: mặc định "Phòng nào trống trước" (hàng chung), hoặc chọn đích danh một phòng */
    const wantOpts = (d) => [{ id: '', l: 'Phòng nào trống trước', E: A.mq.estimate(d, null, '') }].concat(A.mq.rooms().filter((r) => A.mq.roomOpen(r)).map((r) => ({ id: r.id, l: A.mq.roomLabel(r), E: A.mq.estimate(d, null, r.id) })));
    const wantLabel = (id) => (id ? A.mq.roomLabel(A.mq.rooms().find((r) => r.id === id)) || 'Phòng đã chọn' : 'Phòng nào trống trước');
    const roomPick = (d) => (A.mq.rooms().filter((r) => A.mq.roomOpen(r)).length > 1 ? `<div class="field"><span class="mq-lb" id="mq-rm-l">Chọn phòng <small class="muted">(muốn gặp đúng Mentor nào thì chọn phòng đó)</small></span><div class="filters mq-sk" role="group" aria-labelledby="mq-rm-l" data-tour-at="mq-room">${wantOpts(d).map((o) => `<button type="button" data-mqwant="${esc(o.id)}" aria-pressed="${(F.want || '') === o.id}">${esc(o.l)}${o.E ? ` <small>· ${o.E.mins ? 'khoảng ' + o.E.mins + ' phút' : 'vào ngay'}</small>` : ''}</button>`).join('')}</div></div>` : '');

    /* ---------- Ô ghi câu hỏi ---------- */
    const form = (live, d) => {
      const R = A.mq.right(), sk = C().skills || [], est = live ? A.mq.estimate(d, null, F.want || '') : null;
      const use = !live ? '' : R.unl ? `Lượt này dùng Mentor không giới hạn của bạn (còn ${R.M.uLeft} ngày).` : (A.store && (A.store.get().mentor || {}).day === A.today() ? `Hôm nay bạn đã dùng 1 buổi Mentor, các lượt tiếp theo trong ngày không trừ thêm. Bạn còn ${R.left} buổi.` : `Lượt vào phòng đầu tiên hôm nay trừ 1 buổi Mentor, các lượt sau trong ngày không trừ thêm. Bạn còn ${R.left} buổi.`);
      return `<div class="stack mq-form">
        <div class="field"><span class="mq-lb" id="mq-sk-l">Bạn cần hỏi về</span><div class="filters mq-sk" role="group" aria-labelledby="mq-sk-l">${sk.map((s) => `<button type="button" data-mqsk="${esc(s)}" aria-pressed="${F.skill === s}">${esc(s)}</button>`).join('')}</div></div>
        ${live && !editing ? roomPick(d) : ''}
        <div class="field"><label for="mq-text">Câu hỏi của bạn</label><textarea id="mq-text" data-mq="text" rows="4" maxlength="800" placeholder="${esc(C().askPh || '')}">${esc(F.text)}</textarea></div>
        <div class="field"><span class="mq-lb">Đính kèm bài làm <small class="muted">(ảnh, PDF hoặc Word, tối đa 3 tệp, mỗi tệp dưới 10 MB)</small></span>
          <div class="mq-att">${F.files.map((f, i) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)} <small class="muted">${kb(f.size)}</small><button type="button" class="ib mq-fx" data-mqrm="${i}" aria-label="Bỏ tệp ${esc(f.name)}">${icon.x(14)}</button></span>`).join('')}
          ${F.files.length < 3 ? `<label class="btn btn-sm b-o mq-pick">${icon.clip(16)} Chọn tệp<input type="file" class="vh" data-mqfile multiple accept="image/*,.pdf,.doc,.docx"></label>` : ''}</div></div>
        ${err ? `<p class="mq-err" role="alert">${esc(err)}</p>` : ''}
        <div class="row mq-go">${use ? `<span class="muted mq-use">${use}</span>` : '<span></span>'}${editing ? `<span class="row" style="gap:8px"><button class="btn b-o" data-mqa="cancelEdit">Hủy</button><button class="btn b-r" data-mqa="saveEdit">Lưu câu hỏi</button></span>`
          : live ? `<button class="btn b-r" data-mqa="join">${icon.users(18)} Xếp hàng<span data-mq-jest>${est ? ` · ${est.mins ? 'chờ khoảng ' + est.mins + ' phút' : 'vào ngay'}` : ''}</span></button>` : `<button class="btn b-r" data-mqa="ask">${icon.chat(18)} Gửi câu hỏi</button>`}</div></div>`;
    };
    const check = () => {
      if (!F.skill) return 'Chọn bạn cần hỏi về kỹ năng nào.';
      if (F.text.trim().length < 10) return 'Viết câu hỏi rõ hơn một chút (ít nhất 10 ký tự) để Mentor chuẩn bị trước.';
      return '';
    };

    /* ---------- Thẻ chính theo trạng thái ---------- */
    const notice = (d) => {
      const L = A.mq.lastMine(d); if (!L || ['wait', 'call', 'in'].includes(L.status) || Date.now() - (L.endAt || 0) > 2 * 36e5) return '';
      const r = A.mq.rooms().find((x) => x.id === L.room) || {};
      if (L.status === 'done') return `<div class="mup-ok mq-note-ok">${icon.check(16)} <span>Xong lượt ở ${esc(A.mq.roomLabel(r))} lúc ${A.mq.hm(L.endAt)}${L.usedSession ? ', đã dùng buổi Mentor của hôm nay (các lượt sau trong ngày không trừ thêm)' : ''}${L.endWhy === 'time' ? ' (hết thời gian lượt)' : ''}. Còn thắc mắc thì xếp hàng lại hoặc gửi câu hỏi bằng chữ.</span></div>`;
      if (L.status === 'skip') return `<div class="mq-warn" role="status">${icon.bell(16)} <span>${L.endWhy === 'nocall' ? `Mentor đã gọi ${+C().maxCalls || 2} lần mà bạn chưa vào phòng, nên lượt đã chuyển cho người kế tiếp.` : 'Mentor đã bỏ lượt này khỏi hàng chờ.'} Khi sẵn sàng, bạn xếp hàng lại nhé.</span></div>`;
      if (L.status === 'left' && L.endWhy === 'closed') return `<div class="mq-warn" role="status">${icon.clock(16)} <span>Hết ca trực trước khi tới lượt bạn. Câu hỏi đã chuyển thành câu hỏi bằng chữ, Mentor trả lời trong ca kế tiếp (xem bên dưới).</span></div>`;
      return '';
    };
    const waitCard = (d, e) => {
      const E = A.mq.estimate(d, e.id) || { pos: 1, mins: 0, start: Date.now() }, S = A.mq.nowSlot(), late = S && E.start > S.end;
      if (editing) return `<section class="card pad stack" data-tour-at="mq-main"><div class="sec-h"><h2>Sửa câu hỏi</h2></div>${form(true, d)}</section>`;
      return `<section class="card pad stack mq-wait" data-tour-at="mq-main">
        <div class="mq-pos"><div class="mq-big"><small>Bạn đứng thứ</small><b data-mq-pos>${E.pos}</b></div><div class="mq-pos-tx"><b data-mq-est>${E.mins ? 'Dự kiến vào phòng khoảng ' + A.mq.hm(E.start) + ', còn chừng ' + E.mins + ' phút' : 'Sắp tới lượt bạn'}</b>
          <p class="muted">Bạn cứ học tiếp ở trang khác. Đến lượt, app hiện thanh báo trên mọi trang và kêu bíp. Bạn có ${+C().callSecs || 60} giây để bấm Vào phòng, Mentor gọi tối đa ${+C().maxCalls || 2} lần.</p></div></div>
        ${late ? `<div class="mq-warn">${icon.clock(16)} <span>Có thể hết ca (${A.mq.hm(S.end)}) trước khi tới lượt bạn. Khi đó câu hỏi tự chuyển thành câu hỏi bằng chữ, Mentor trả lời trong ca kế tiếp.</span></div>` : ''}
        ${A.mq.rooms().length > 1 ? `<p class="mq-wantnow">${icon.video(16)} <span>Phòng: <b>${esc(wantLabel(e.want))}</b>${e.moved ? ' · đã đổi phòng một lần' : ''}</span></p>` : ''}
        <div class="mq-q"><span class="tag t-blu">${esc(e.skill)}</span>${A.mq.ctxHTML(e.ctx)}<p>${esc(e.text)}</p>${files(e.files)}</div>
        <div class="row" style="justify-content:flex-start;gap:8px"><button class="btn b-o btn-sm" data-mqa="edit">${icon.pen(16)} Sửa câu hỏi</button>${A.mq.rooms().length > 1 && !e.moved ? `<button class="btn b-o btn-sm" data-mqa="move" data-tour-at="mq-move">Đổi phòng</button>` : ''}<button class="btn b-o btn-sm" data-mqa="leave">Rời hàng chờ</button></div></section>`;
    };
    const callCard = (e) => {
      const r = A.mq.rooms().find((x) => x.id === e.room) || {}, left = (+C().callSecs || 60) * 1000 - (Date.now() - e.callAt);
      return `<section class="card pad stack mq-call" data-tour-at="mq-main"><div class="v-head">${A.cam('combo', 72)}<div><div class="eyebrow">Đến lượt bạn · lần gọi ${e.calls}/${+C().maxCalls || 2}</div><h2>Mentor đang chờ bạn ở ${esc(A.mq.roomLabel(r))}</h2>
        <p class="muted">Bấm Vào phòng trong <b data-mq-cd>${Math.max(0, Math.ceil(left / 1000))}</b> giây. Quá giờ thì Mentor gọi lại, gọi ${+C().maxCalls || 2} lần không vào thì lượt chuyển cho người kế tiếp.</p></div></div>
        <div class="row" style="justify-content:flex-start;gap:8px"><button class="btn b-r" data-mqa="enter"${joining ? ' disabled' : ''}>${icon.video(18)} ${joining ? 'Đang mở phòng Zoom…' : 'Vào phòng Zoom'}</button><button class="btn b-o" data-mqa="leave">Rời hàng chờ</button></div></section>`;
    };
    const qCard = (e) => `<section class="card pad mq-q"><div class="eyebrow">Câu hỏi bạn đã gửi</div><span class="tag t-blu">${esc(e.skill)}</span>${A.mq.ctxHTML(e.ctx)}<p>${esc(e.text)}</p>${files(e.files)}</section>`;
    const turnTag = (e) => { if (!e.inAt) return `<span class="mq-z-t">${icon.timer(15)} <span>Đang vào phòng…</span></span>`; const left = e.inAt + A.mq.turnMs() - Date.now(), warn = left <= (+C().warnMins || 2) * 6e4; return `<span class="mq-z-t${warn ? ' warn' : ''}" data-mq-turn>${icon.timer(15)} <span>Còn ${mmss(left)}</span></span>`; };
    const roomCard = (e) => {
      const r = A.mq.rooms().find((x) => x.id === e.room) || {}, lb = A.mq.roomLabel(r);
      /* Có máy chủ: phòng Zoom thật. Máy tính: khung Zoom nhúng (giữ nguyên khi trang vẽ lại). Điện thoại: đang mở trong app Zoom */
      if (zmode === 'sdk') return `<section class="mq-zoom mq-zreal" data-tour-at="mq-main" aria-label="Phòng Zoom ${esc(lb)}"><div class="mq-z-top"><span><b>${esc(lb)}</b></span>${turnTag(e)}</div><div id="mq-zslot" class="mq-zslot"></div>
        <div class="mq-z-bar"><button class="mq-z-b end" data-mqa="end">${icon.phoneOff(20)}<small>Rời phòng, xong lượt</small></button></div></section>${qCard(e)}`;
      if (A.mq.api()) return `<section class="card pad stack mq-call" data-tour-at="mq-main"><div class="v-head">${A.cam('combo', 72)}<div><div class="eyebrow">Đang trong lượt · ${esc(lb)}</div><h2>Bạn đang gặp Mentor qua app Zoom</h2>
        <p class="muted">Phòng Zoom mở trong app Zoom${zlink ? '' : ' (nếu chưa mở, bấm Mở lại Zoom)'}. Hỏi xong thì quay lại đây bấm Xong lượt. Rời Zoom rồi vào lại trong lượt này không trừ thêm buổi.</p>${turnTag(e)}</div></div>
        <div class="row" style="justify-content:flex-start;gap:8px">${zlink ? `<a class="btn b-o" href="${esc(zlink)}" target="_blank" rel="noopener">${icon.video(18)} Mở lại Zoom</a>` : `<button class="btn b-o" data-mqa="enter">${icon.video(18)} Mở lại Zoom</button>`}<button class="btn b-r" data-mqa="end">Xong lượt</button></div></section>${qCard(e)}`;
      const m = { name: A.mq.mentorOf(r).name || 'Mentor' }, left = e.inAt + A.mq.turnMs() - Date.now(), warn = left <= (+C().warnMins || 2) * 6e4;
      return `<section class="mq-zoom" data-tour-at="mq-main" aria-label="Phòng Zoom ${esc(lb)}">
        <div class="mq-z-top"><span><b>${esc(lb)}</b></span><span class="mq-z-t${warn ? ' warn' : ''}" data-mq-turn>${icon.timer(15)} <span>Còn ${mmss(left)}</span></span></div>
        <div class="mq-z-stage"><div class="mq-z-tile big"><span class="mq-z-av">${av(r)}</span><small>${esc(m.name)}</small></div>
          <div class="mq-z-tile me">${cam ? `<span class="mq-z-av me">${esc(String(e.name || 'B').split(' ').pop().charAt(0))}</span>` : `<span class="mq-z-off">${icon.videoOff(22)}</span>`}<small>Bạn${mic ? '' : ' · tắt mic'}</small></div></div>
        <div class="mq-z-bar"><button class="mq-z-b${mic ? '' : ' off'}" data-mqa="mic" aria-pressed="${mic}">${mic ? icon.mic(20) : icon.micOff(20)}<small>${mic ? 'Tắt mic' : 'Bật mic'}</small></button>
          <button class="mq-z-b${cam ? '' : ' off'}" data-mqa="cam" aria-pressed="${cam}">${cam ? icon.video(20) : icon.videoOff(20)}<small>${cam ? 'Tắt camera' : 'Bật camera'}</small></button>
          <button class="mq-z-b end" data-mqa="end">${icon.phoneOff(20)}<small>Rời phòng</small></button></div>
        <p class="mq-z-note">Bản demo: khung gọi Zoom mô phỏng. Khi trung tâm nối máy chủ và Zoom (admin › Khung giờ & phòng Mentor), phòng Zoom thật hiện đúng chỗ này.</p></section>${qCard(e)}`;
    };
    const noRight = (R) => `<section class="card empty mq-buy" data-tour-at="mq-main">${A.cam('think', 80)}<h2>Hỏi Mentor dành cho học viên có gói Mentor</h2>
      <p class="muted">${R.pend ? 'Bạn đang có Mentor không giới hạn chưa bắt đầu. Bấm Bắt đầu Mentor để dùng ngay.' : 'Bạn chưa có gói Mentor còn hạn hoặc đã dùng hết buổi Mentor. Chọn gói theo buổi hoặc theo tháng để xếp hàng gặp Mentor qua Zoom và gửi câu hỏi bằng chữ.'}</p>
      ${R.pend ? '<button class="btn b-r" data-mentorstart>Bắt đầu Mentor</button>' : '<button class="btn b-r" data-shop="mentor">Chọn gói Mentor</button>'}</section>`;
    const main = (d) => {
      const R = A.mq.right(), e = A.mq.mine(d), S = A.mq.nowSlot();
      if (C().on === false) return `<section class="card empty" data-tour-at="mq-main">${A.cam('sad', 72)}<p class="muted">Hỏi Mentor qua Zoom đang tạm dừng. Bạn vẫn gửi câu hỏi bằng chữ được: bấm Hỏi Mentor câu này ngay trong bài học.</p></section>`;
      if (e && (e.status === 'in' || (e.status === 'call' && zmode === 'sdk'))) return roomCard(e);
      if (e && e.status === 'call') return callCard(e);
      if (e) return waitCard(d, e);
      if (!R.ok) return noRight(R);
      return `${notice(d)}<section class="card pad stack" data-tour-at="mq-main"><div class="sec-h"><h2>${S ? 'Ghi câu hỏi rồi xếp hàng' : 'Gửi câu hỏi bằng chữ'}</h2></div>${S ? '' : `<p class="muted">${esc(C().offText || '')}</p>`}${form(!!S, d)}</section>`;
    };

    /* ---------- Câu hỏi bằng chữ và các lượt đã gặp ---------- */
    const history = (d) => {
      const asks = d.asks.filter((a) => a.me).map((a) => ({ t: a.at, h: `<li class="mq-h"><div class="row"><span class="tag t-blu">${esc(a.skill || 'Câu hỏi')}</span>${a.status === 'ans' ? '<span class="tag t-grn">Đã trả lời</span>' : a.status === 'off' ? '<span class="tag t-gray">Đã rút lại</span>' : '<span class="tag t-amb">Chờ trả lời</span>'}</div>
        ${A.mq.ctxHTML(a.ctx)}<p>${esc(a.text)}</p>${files(a.files)}${A.mq.threadHTML(a)}<small class="muted">Gửi ${when(a.at)}${a.from === 'queue' ? ' · chuyển từ hàng chờ khi hết ca' : a.from === 'note' ? ' · chuyển từ sổ hỏi giáo viên cũ' : a.trial ? ' · câu hỏi thử miễn phí' : ''}</small>
        ${a.status === 'new' ? `<div class="row mq-hacts"><button class="btn btn-sm b-o" data-mqk="edit|${esc(a.id)}">${icon.pen(15)} Sửa</button><button class="btn btn-sm b-o" data-mqk="add|${esc(a.id)}">${icon.plus ? icon.plus(15) : ''} Bổ sung</button><button class="btn btn-sm b-o" data-mqk="off|${esc(a.id)}">Rút lại</button></div>`
          : a.status === 'ans' ? `<div class="row mq-hacts"><button class="btn btn-sm b-o" data-mqk="more|${esc(a.id)}">${icon.chat(15)} Hỏi thêm</button></div>` : ''}</li>` }));
      const turns = d.list.concat(d.hist).filter((e) => e.me && ['done', 'skip'].includes(e.status)).map((e) => { const r = A.mq.rooms().find((x) => x.id === e.room) || {}; return { t: e.endAt || e.at, h: `<li class="mq-h"><div class="row"><span class="tag t-blu">${esc(e.skill || '')}</span>${e.status === 'done' ? `<span class="tag t-grn">${icon.video(13)} Đã gặp Mentor</span>` : '<span class="tag t-gray">Lỡ lượt</span>'}${e.usedSession ? '<span class="tag t-gray">Trừ 1 buổi</span>' : ''}</div><p>${esc(e.text)}</p><small class="muted">${esc(A.mq.roomLabel(r))} · ${when(e.inAt || e.at)}</small></li>` }; });
      /* Trung tâm cộng bù buổi (ghi nhận sai sót): số buổi, lý do, người cộng, giờ */
      const creds = (d.cred || []).filter((c) => c.me).map((c) => ({ t: c.at, h: `<li class="mq-h mq-cred"><div class="row"><span class="tag t-grn">${icon.plus ? icon.plus(13) : ''} Cộng bù ${+c.n || 1} buổi Mentor</span></div>${c.why ? `<p>${esc(c.why)}</p>` : ''}<small class="muted">${c.by ? esc(c.by) + ' · ' : ''}${when(c.at)}</small></li>` }));
      const all = asks.concat(turns, creds).sort((a, b) => b.t - a.t);
      return `<section class="stack" data-tour-at="mq-asks"><div class="sec-h"><h2>Câu hỏi và các lượt của bạn</h2></div>${all.length ? `<ul class="card pad mq-hist">${all.map((x) => x.h).join('')}</ul>` : `<div class="card empty"><p class="muted">Chưa có câu hỏi nào. Câu hỏi bằng chữ, câu trả lời của Mentor và các lượt bạn đã gặp Mentor sẽ hiện ở đây.</p></div>`}</section>`;
    };
    const howto = () => `<details class="card pad mq-how"><summary><b>Hỏi Mentor hoạt động thế nào?</b></summary><ol>
      <li>Mỗi ngày Mentor trực qua Zoom theo khung giờ ${esc(A.mq.todaySlots().join(' và ') || 'của trung tâm')}, mỗi phòng một Mentor.</li>
      <li>Bạn chọn kỹ năng, ghi câu hỏi, đính kèm bài rồi bấm Xếp hàng. Ai xếp trước vào trước.${A.mq.rooms().length > 1 ? ' Chọn "Phòng nào trống trước" để vào sớm nhất, hoặc chọn đúng phòng của Mentor bạn muốn gặp (xem số người chờ và giờ chờ của từng phòng). Đang chờ thì đổi phòng được một lần, đổi xong xếp lại cuối hàng phòng mới.' : ''}</li>
      <li>Đến lượt, app báo trên mọi trang. Bấm Vào phòng trong ${+C().callSecs || 60} giây; gọi ${+C().maxCalls || 2} lần không vào thì lượt chuyển cho người kế tiếp.</li>
      <li>Mỗi lượt tối đa ${+C().turnMins || 15} phút, có đồng hồ đếm. Hết lượt muốn hỏi tiếp thì xếp hàng lại. Mentor theo buổi tính theo ngày: lượt vào phòng đầu tiên trong ngày trừ 1 buổi, các lượt sau cùng ngày không trừ, hết ngày là hết buổi. Có sự cố (Zoom lỗi, trừ nhầm), trung tâm cộng bù và bạn thấy ở danh sách bên trên.</li>
      <li>Ngoài giờ trực, hoặc hết ca khi chưa tới lượt: câu hỏi thành câu hỏi bằng chữ, Mentor trả lời trong ca kế tiếp.</li></ol></details>`;
    const demoBar = () => {
      if (!A.mq.isDemo() || A.mq.api()) return '';
      const f = A.mq.forced();
      return `<section class="card pad mq-demo"><div class="eyebrow">Bản demo: thử các tình huống</div><div class="row" style="gap:10px;justify-content:flex-start;flex-wrap:wrap">
        <div class="seg" role="group" aria-label="Giờ trực">${[['', 'Theo giờ thật'], ['open', 'Trong giờ trực'], ['closed', 'Ngoài giờ']].map((x) => `<button type="button" data-mqforce="${x[0]}" aria-pressed="${f === x[0]}">${x[1]}</button>`).join('')}</div>
        <button class="btn btn-sm b-o" data-mqa="demoNext">Mentor xong lượt, mời người kế tiếp</button><button class="btn btn-sm b-o" data-mqa="demoReset">Làm lại hàng chờ</button></div></section>`;
    };

    return {
      title: 'Hỏi Mentor', edit: () => '#/khung-gio-mentor',
      html() {
        const d = A.mq.read(); sig = state(d); if (zhost) setTimeout(zattach, 0);
        if (d.asks.some((a) => a.me && a.status === 'ans' && !a.seen)) setTimeout(() => A.mq.seenAll(), 0);
        return `<section class="card pad stack mq-head" data-tour-at="mq-status"><div class="v-head">${A.cam('hi', 72)}<div><div class="eyebrow">Mentor trực tuyến qua Zoom</div><h2 style="font-size:24px">Hỏi Mentor</h2><p class="muted">${esc(C().intro || '')}</p></div></div>
          ${A.mentorLimits ? A.mentorLimits() : ''}<div class="mq-now">${statusLine()}</div><div class="mq-rooms" id="mq-rooms" data-tour-at="mq-rooms">${roomsHTML(d)}</div></section>
          ${main(d)}${history(d)}${howto()}${demoBar()}`;
      },
      guard() { const e = A.mq.mine(A.mq.read()); return e && e.status === 'in' ? 'Bạn đang trong phòng với Mentor. Rời trang này thì khung gọi đóng lại, lượt vẫn tiếp tục tính giờ.' : null; },
      /* Mỗi giây (src/js/mentorq.js): trạng thái đổi thì vẽ lại, không thì chỉ cập nhật số đếm */
      tickMq(d) {
        const s = state(d); if (s !== sig) { A.rerenderView(); return; }
        const box = document.getElementById('mq-rooms'); if (box) box.innerHTML = roomsHTML(d);
        const je = document.querySelector('[data-mq-jest]'); if (je) { const E = A.mq.estimate(d, null, F.want || ''); je.textContent = E ? ' · ' + (E.mins ? 'chờ khoảng ' + E.mins + ' phút' : 'vào ngay') : ''; }
        document.querySelectorAll('[data-mqwant]').forEach((x) => { const E = A.mq.estimate(d, null, x.dataset.mqwant), s = x.querySelector('small'); if (E && s) s.textContent = '· ' + (E.mins ? 'khoảng ' + E.mins + ' phút' : 'vào ngay'); });
        const e = A.mq.mine(d); if (!e) return;
        if (e.status === 'call') { const c = document.querySelector('[data-mq-cd]'); if (c) c.textContent = Math.max(0, Math.ceil(((+C().callSecs || 60) * 1000 - (Date.now() - e.callAt)) / 1000)); }
        if (e.status === 'in') {
          const left = e.inAt + A.mq.turnMs() - Date.now(), w = left <= (+C().warnMins || 2) * 6e4, t = document.querySelector('[data-mq-turn]');
          if (t) { t.classList.toggle('warn', w); t.lastElementChild.textContent = 'Còn ' + mmss(left); }
          if (w && warned !== e.id) { warned = e.id; A.toast('Còn ' + (+C().warnMins || 2) + ' phút nữa là hết lượt, bạn hỏi nốt ý chính nhé'); }
        }
        if (e.status === 'wait') { const E = A.mq.estimate(d, e.id), p = document.querySelector('[data-mq-pos]'), t = document.querySelector('[data-mq-est]'); if (E && p) { p.textContent = E.pos; t.textContent = E.mins ? 'Dự kiến vào phòng khoảng ' + A.mq.hm(E.start) + ', còn chừng ' + E.mins + ' phút' : 'Sắp tới lượt bạn'; } }
      },
      onInput(ev) { if (ev.target.dataset.mq === 'text') { F.text = ev.target.value; keep(F); } },
      onChange(ev) {
        const t = ev.target; if (!t.matches('[data-mqfile]')) return;
        const add = [...(t.files || [])], big = add.filter((f) => f.size > 10 * 1048576);
        add.filter((f) => f.size <= 10 * 1048576).slice(0, 3 - F.files.length).forEach((f) => F.files.push({ name: f.name, size: f.size, type: f.type }));
        if (big.length) A.toast('Tệp trên 10 MB chưa đính kèm được: ' + big.map((f) => f.name).join(', '));
        keep(F); return true;
      },
      onClick(b) {
        if (b.dataset.mqsk != null) { F.skill = b.dataset.mqsk; err = ''; keep(F); return true; }
        if (b.dataset.mqwant != null) { F.want = b.dataset.mqwant; keep(F); return true; }
        if (b.dataset.mqrm != null) { F.files.splice(+b.dataset.mqrm, 1); keep(F); return true; }
        if (b.dataset.mqk) {
          const [k, id] = b.dataset.mqk.split('|'), q = A.mq.read().asks.find((x) => x.id === id); if (!q) return;
          const c = A.mq.cur(q), done = () => A.rerenderView();
          if (k === 'edit') textDlg('Sửa câu hỏi', c.text, false, 'Lưu').then((r) => { if (r && r.text.length >= 5) { A.mq.editAsk(id, r.text); A.toast('Đã sửa. Mentor thấy dấu Đã sửa'); done(); } else if (r) A.toast('Câu hỏi cần ít nhất vài chữ'); });
          if (k === 'add') textDlg('Bổ sung câu hỏi', '', true, 'Gửi bổ sung').then((r) => { if (r && (r.text || r.files.length)) { A.mq.addTo(id, r.text, r.files); A.toast('Đã gửi phần bổ sung'); done(); } });
          if (k === 'more') textDlg('Hỏi thêm Mentor', '', true, 'Gửi câu hỏi thêm').then((r) => { if (r && r.text.length >= 5) { A.mq.followUp(id, r.text, r.files); A.toast('Đã gửi. Câu hỏi thêm nằm chung chuỗi với câu trả lời'); done(); } else if (r) A.toast('Câu hỏi cần ít nhất vài chữ'); });
          if (k === 'off') A.dialog({ title: 'Rút lại câu hỏi?', html: `<p class="muted">${q.more && q.more.length ? 'Câu hỏi thêm này sẽ bị bỏ, phần đã trả lời vẫn giữ.' : 'Mentor sẽ không thấy câu hỏi này nữa.'}</p>`, ok: 'Rút lại', cancel: 'Giữ lại', cls: 'dlg-sm' }).then((ok) => { if (ok) { A.mq.withdraw(id); A.toast('Đã rút lại câu hỏi'); done(); } });
          return;
        }
        if (b.dataset.mqforce != null) { A.mq.setForce(b.dataset.mqforce); A.mq.read(); return true; }
        const a = b.dataset.mqa; if (!a) return;
        const d = A.mq.read(), e = A.mq.mine(d);
        if (a === 'join' || a === 'ask' || a === 'saveEdit') {
          err = check(); if (err) return true;
          const q = { skill: F.skill, text: F.text.trim(), files: F.files.slice(), want: F.want || '' };
          if (a === 'saveEdit') { if (e) A.mq.edit(e.id, q); editing = false; A.toast('Đã lưu câu hỏi, vị trí trong hàng giữ nguyên'); }
          else if (a === 'ask') { A.mq.ask(q); A.toast('Đã gửi câu hỏi. Mentor trả lời trong ca trực kế tiếp'); }
          else { const r = A.mq.join(q); if (r.err) { err = r.err; return true; } A.toast('Đã xếp hàng. Bạn cứ học tiếp, đến lượt app sẽ báo'); }
          F.skill = ''; F.text = ''; F.files = []; keep(F); return true;
        }
        if (a === 'edit' && e) { F.skill = e.skill; F.text = e.text; F.files = (e.files || []).slice(); editing = true; return true; }
        if (a === 'cancelEdit') { editing = false; F.skill = ''; F.text = ''; F.files = []; keep(F); err = ''; return true; }
        if (a === 'leave' && e) { A.dialog({ title: 'Rời hàng chờ?', html: '<p class="muted">Bạn sẽ mất vị trí hiện tại. Muốn hỏi lại thì xếp hàng từ cuối.</p>', ok: 'Rời hàng', cancel: 'Ở lại', cls: 'dlg-sm' }).then((ok) => { if (ok) { A.mq.leave(e.id); A.rerenderView(); } }); return; }
        if (a === 'enter' && e) {
          if (!A.mq.api()) { A.mq.enter(e.id); mic = true; cam = false; return true; } /* bản demo: khung gọi mô phỏng */
          /* Điện thoại: mở sẵn một cửa sổ ngay lúc bấm (trình duyệt điện thoại chặn cửa sổ mở sau khi chờ mạng), có vé thì chuyển sang link Zoom */
          const mob = A.mq.zoom.mobile(), w = mob ? window.open('', '_blank') : null;
          joining = true;
          A.mq.ticket(e.id).then((t) => {
            joining = false;
            if (!t || (!t.signature && !t.joinUrl)) { if (w) w.close(); A.toast('Chưa mở được phòng Zoom: trung tâm chưa nối Zoom cho phòng này. Bạn báo Mentor giúp nhé'); A.rerenderView(); return; }
            const link = () => { zmode = 'link'; zlink = t.joinUrl || ''; if (zlink) { if (w) w.location.href = zlink; else window.open(zlink, '_blank', 'noopener'); } else if (w) w.close(); A.mq.enter(e.id); A.rerenderView(); };
            if (mob || !t.signature) return link();
            zmode = 'sdk'; zhost = document.createElement('div'); zhost.className = 'mq-zhost'; A.rerenderView(); zattach();
            const onEnd = () => { const x = A.mq.mine(A.mq.read()); if (x && x.status === 'in') A.mq.end(x.id, 'self'); zreset(); A.rerenderView(); };
            A.mq.zoom.join(zhost, t, A.mq.meName(), onEnd).then(() => { A.mq.enter(e.id); A.rerenderView(); })
              .catch(() => { zreset(); A.toast('Không mở được Zoom ngay trong trang, app chuyển sang mở bằng Zoom'); link(); });
          });
          return true;
        }
        if (a === 'move' && e && !e.moved) {
          const opts = wantOpts(d).filter((o) => o.id !== (e.want || ''));
          A.dialog({ title: 'Đổi phòng?', cls: 'dlg-sm', cancel: 'Giữ phòng cũ', html: `<p class="muted">Bạn chỉ đổi phòng được một lần. Đổi xong bạn xếp lại cuối hàng của phòng mới.</p><div class="stack mq-moveopts">${opts.map((o) => `<button class="btn b-o" data-dlg="w:${esc(o.id)}">${esc(o.l)}${o.E ? ' · ' + (o.E.mins ? 'chờ khoảng ' + o.E.mins + ' phút' : 'vào ngay') : ''}</button>`).join('')}</div>` })
            .then((v) => { if (typeof v === 'string' && v.indexOf('w:') === 0) { A.mq.moveRoom(e.id, v.slice(2)); A.toast('Đã đổi sang ' + wantLabel(v.slice(2)) + ', bạn xếp cuối hàng phòng này'); A.rerenderView(); } });
          return;
        }

        if (a === 'mic') { mic = !mic; return true; }
        if (a === 'cam') { cam = !cam; return true; }
        if (a === 'end' && e) { A.dialog({ title: 'Rời phòng và kết thúc lượt?', html: '<p class="muted">Lượt này sẽ kết thúc, Mentor mời người kế tiếp. Còn thắc mắc thì bạn xếp hàng lại.</p>', ok: 'Kết thúc lượt', cancel: 'Ở lại', cls: 'dlg-sm' }).then((ok) => { if (ok) { A.mq.end(e.id, 'self'); A.mq.zoom.leave(); zreset(); A.rerenderView(); } }); return; }
        if (a === 'demoNext') {
          const busy = d.list.filter((x) => ['in', 'call'].includes(x.status) && !x.me).sort((x, y) => (x.inAt || x.callAt) - (y.inAt || y.callAt))[0], free = A.mq.rooms().find((r) => !d.list.some((x) => x.room === r.id && ['in', 'call'].includes(x.status)));
          const r = free ? free.id : busy ? busy.room : null; if (r) A.mq.finishRoom(r, true); else A.toast('Phòng nào cũng đang có bạn ở trong, bấm Rời phòng trước');
          return true;
        }
        if (a === 'demoReset') { try { localStorage.removeItem(A.mq.KEY); } catch (x) { /* bỏ qua */ } A.mq.read(); return true; }
      }
    };
  };
})(window.App);
