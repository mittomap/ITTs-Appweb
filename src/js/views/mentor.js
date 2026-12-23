/* Trang Hỏi Mentor (#/hoi-mentor): xếp hàng gặp Mentor qua Zoom trong giờ trực, nhắn câu hỏi cho Mentor ngoài giờ.
   Luật hàng chờ và dữ liệu: src/js/mentorq.js (A.mq). Cài đặt: A.MENTOR_ROOM (admin › Mentor › Khung giờ & phòng Mentor).
   Các trạng thái của học viên: chưa có gói Mentor › ghi câu hỏi › đang chờ (vị trí, giờ dự kiến) › đến lượt (đếm ngược để vào) › trong phòng (đồng hồ lượt) › xong. */
(function (A) {
  const { esc, icon } = A;
  const DK = 'itts-mq-draft';
  /* Lời dặn chờ lượt (để nguyên trang, bật loa) nháy viền đỏ vài lần cho học viên để ý (anh 17/12/2026, ngoại lệ có chủ ý của nguyên tắc không viền màu, docs/10 mục 28).
     Quay lại tab thì nháy lại một lượt; bật giảm chuyển động thì không nháy (CSS) */
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; document.querySelectorAll('.mq-mw-tip').forEach((x) => { x.style.animation = 'none'; void x.offsetWidth; x.style.animation = ''; }); });
  const draft = () => { try { const v = JSON.parse(sessionStorage.getItem(DK) || 'null'); if (v && typeof v === 'object') return { skill: v.skill || '', text: v.text || '', files: Array.isArray(v.files) ? v.files : [], want: v.want || '' }; } catch (e) { /* bỏ qua */ } return { skill: '', text: '', files: [], want: '' }; };
  const keep = (F) => { try { sessionStorage.setItem(DK, JSON.stringify(F)); } catch (e) { /* bỏ qua */ } };
  const kb = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');
  const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const when = (t) => A.mq.when(t);
  const files = (L) => (L && L.length ? `<span class="mq-files">${L.map((f) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)}</span>`).join('')}</span>` : '');

  const C0 = () => A.mq.cfg();
  /* Ô đồng ý gửi dữ liệu cho Mentor (luật BVDLCN 2025, anh đồng ý 18/12/2026, "gọn gàng thôi"): chỉ hiện khi chưa tích, ngay trên nút gửi / xếp hàng.
     Tích là lưu luôn (A.mq.consentSet, kèm thời điểm), lần sau không hỏi lại. Dùng lại ô tích .er-chk của trang Đăng ký thi */
  const consentLine = (bad) => (A.mq.consent() ? '' : `<label class="er-chk mq-consent${bad ? ' er-bad' : ''}"><input type="checkbox" data-mqconsent${bad ? ' aria-invalid="true" aria-describedby="mq-cneed"' : ''}><span>${H('cAgree')} <a href="${esc(T('cPolicyUrl'))}" target="_blank" rel="noopener">${H('cPolicy')}</a></span></label>${bad ? `<p class="mq-err mq-cneed" id="mq-cneed" role="alert">${H('cNeed')}</p>` : ''}`);
  /* Chưa tích mà bấm gửi: tô chữ ô đồng ý, đưa ô vào tầm nhìn */
  const consentNudge = () => { const l = document.querySelector('.dlg .mq-consent') || document.querySelector('.mq-consent'); if (!l) { A.toast(T('cNeed'), { type: 'warn', long: true }); return; } l.classList.add('er-bad'); l.scrollIntoView({ block: 'center', behavior: 'smooth' }); const i = l.querySelector('input'); if (i) i.focus({ preventScroll: true }); };
  if (!A._mqConsentL) { A._mqConsentL = 1; document.addEventListener('change', (e) => { if (!e.target.matches || !e.target.matches('[data-mqconsent]')) return; A.mq.consentSet(e.target.checked); const l = e.target.closest('.mq-consent'); if (l && e.target.checked) { l.classList.remove('er-bad'); e.target.removeAttribute('aria-invalid'); const m = l.parentNode.querySelector('.mq-cneed'); if (m) m.remove(); const d = document.getElementById('mqa-err'); if (d && d.textContent === T('cNeed')) d.hidden = true; } }); }
  /* Chữ trên trang lấy từ admin (A.MENTOR_ROOM.text, xem A.MQ_TEXT): T = chữ thường, H = chữ đã thoát HTML */
  const T = (k, v) => A.mq.tx(k, v), H = (k, v) => esc(A.mq.tx(k, v));
  /* Mentor mua kèm gói cũ (Trọn bộ + Mentor, nay không bán) chưa bấm Bắt đầu: mời bắt đầu Mentor trước khi xếp hàng Zoom để không trừ buổi quà.
     Trả về Promise true = xếp hàng tiếp, false = thôi */
  const pendFirst = () => {
    const R = A.mq.right(); if (!R.pend || R.unl) return Promise.resolve(true);
    return A.dialog({ cls: 'dlg-sm', art: A.cam ? A.cam('hi', 64) : '', title: T('pTitle'), html: `<p class="muted">${H('pText', { n: R.pend })}</p>`, ok: T('pOk'), cancel: T('pGift') })
      .then((ok) => (ok ? A.startMentor(true).then(() => true) : true));
  };
  /* Phòng Zoom thật: sdk = khung Zoom nhúng trong trang (máy tính), link = mở trong app Zoom (điện thoại, hoặc khi không nhúng được).
     zhost giữ nguyên giữa các lần vẽ lại trang (khung Zoom không bị tắt khi danh sách câu hỏi đổi) */
  let zmode = '', zerr = '', zhost = null, zheld = false, zhTimer = 0, zconn = false, zcTimer = 0, zcHold = 0;
  /* Vào Zoom xong mà còn ở phòng chờ (Mentor chưa cho vào): chưa tính lượt, chưa đếm giờ; báo máy chủ giữ lượt mời mỗi 30 giây.
     Zoom báo đã được cho vào (isHold hết) thì mới bắt đầu lượt */
  const admitted = (id) => {
    clearInterval(zhTimer); let n = 0;
    const tick = () => {
      if (!A.mq.zoom.on()) { clearInterval(zhTimer); return; }
      const u = A.mq.zoom.me(), held = !u || !!(u.isHold || u.bHold);
      if (!held || (!u && n > 15)) { clearInterval(zhTimer); const was = zheld; zheld = false; A.mq.enter(id); if (was || n === 0) A.rerenderView(); return; }
      if (!zheld) { zheld = true; A.rerenderView(); }
      /* Giữ lượt mời mỗi 8 giây (như lúc đang nối): thời gian chờ bấm Vào phòng giờ là 30 giây, giữ thưa hơn thì máy chủ tính gọi lại rồi lỡ lượt, app rời Zoom (17/12/2026) */
      if (n % 8 === 0) A.mq.hold(id); n++;
    };
    tick(); if (zheld) zhTimer = setInterval(tick, 1000);
  };
  const zattach = () => { const slot = document.getElementById('mq-zslot'); if (slot && zhost && zhost.parentNode !== slot) slot.appendChild(zhost); };
  /* Tự vào lại sau F5: chỉ trong 30 giây đầu sau khi trang tải, mỗi lượt một lần (người duyệt 17/12/2026: không tự vào khi được gọi lại lúc học viên vắng) */
  const MQ_BOOT = Date.now(); let autoTried = '';
  /* Lượt bị đóng lúc học viên đang mất kết nối (anh 17/12/2026: tắt tab, Mentor bấm Xong lượt hoặc tạm nghỉ thì học viên vào lại thấy "lượt của bạn đã gặp sự cố, vui lòng xếp hàng lại").
     Máy chủ ghi cờ lost (mentor.gs: finish khi học viên đang vắng, hoặc vắng quá lâu). Báo một lần mỗi lượt (localStorage itts-mq-lost), không tự vào lại Zoom;
     nút Xếp hàng lại điền sẵn câu hỏi cũ và xếp hàng ngay nếu đang trong giờ (dùng lại nút Xếp hàng của trang) */
  const zreset = () => { try { sessionStorage.removeItem('itts-mq-auto'); } catch (x) { /* bỏ qua */ } if (A.mq.engage) A.mq.engage(''); zmode = ''; zhost = null; zheld = false; zconn = false; clearInterval(zhTimer); clearInterval(zcTimer); clearInterval(zcHold); };
  /* Kỹ năng gợi ý theo tên phần học (học viên không phải chọn lại) */
  const skillOf = (n) => { const t = String(n || '').toLowerCase(), sk = C0().skills || []; const g = /read|đọc/.test(t) ? 'Đọc' : /listen|nghe/.test(t) ? 'Nghe' : /writ|viết/.test(t) ? 'Viết' : /speak|nói|pronun|phát âm/.test(t) ? 'Nói' : 'Ngữ pháp, từ vựng'; return sk.includes(g) ? g : sk[0] || g; };

  /* Hộp "Hỏi Mentor câu này" (nút trong bài học, Sổ câu sai, Tự đánh giá): kèm sẵn chỗ đang học, câu, đáp án học viên chọn.
     Có gói: Gửi câu hỏi (nhắn) hoặc Xếp hàng gặp Zoom khi đang trong giờ trực.
     Chưa có gói: lời mời mua gói ngay trong hộp, kèm số câu hỏi thử miễn phí (A.MENTOR_ROOM.freeAsks, sửa trong admin). */
  A.mentorAsk = (x) => {
    if (A.auth && A.auth.guest) { A.loginDlg('mentor'); return Promise.resolve(false); } /* khách: hỏi Mentor (kể cả câu thử) phải đăng nhập, lượt thử tính theo tài khoản */
    x = x || {};
    const C = C0(), ctx = { where: x.where || '', q: String(x.q || '').replace(/\s+/g, ' ').trim().slice(0, 300), mine: x.mine || '', right: x.right || '', opts: (Array.isArray(x.opts) ? x.opts : []).slice(0, 6).map((o) => String(o == null ? '' : o).slice(0, 160)), key: x.key == null ? '' : String(x.key).slice(0, 200), link: x.where && A.loc ? String(A.loc.hash || '').slice(0, 200) : '' }; /* opts, key, link: cho Mentor thấy đủ phương án, đáp án và mở đúng câu (ctxHTML 'qtr'); phía học viên không hiện key */
    let skill = x.skill || skillOf(x.part); const R = A.mq.right(), free = A.mq.freeLeft(), d = A.mq.read(), queued = !!A.mq.mine(d);
    const zoom = R.ok && C.on !== false && !!A.mq.nowSlot() && !queued && !A.mq.late(''), trial = !R.text, canSend = R.text || free > 0;
    let text = '';
    const box = `<div class="mqa-ctx">${A.mq.ctxHTML(ctx)}</div>`;
    const inp = canSend ? `<label class="vh" for="mqa-text">${H('fText')}</label><textarea id="mqa-text" class="write" rows="3" maxlength="800" placeholder="${esc(C.qPh || '')}"></textarea><p class="mq-err" id="mqa-err" role="alert" hidden></p>` : '';
    /* Chưa có gói trả phí: nhắn hỏi theo số câu thử; có Mentor chưa bắt đầu thì mời bắt đầu; chỉ còn buổi quà thì buổi quà dùng gặp Zoom */
    const buy = R.text ? '' : `<div class="mqa-buy">${icon.chat(16)}<span>${R.pend ? H('aPend', { n: R.pend }) : (R.gift ? H('aGift') : esc(C.qBuy || '')) + ' ' + (free > 0 ? H('aFree', { n: free }).replace(String(free), '<b>' + free + '</b>') : H('aFreeOut'))}</span></div>`;
    const use = R.ok || R.text ? `<p class="muted mqa-use">${R.unl ? H('aUnl', { goi: A.mentorGoi(R.M.unl), n: R.M.uLeft }) : R.text ? H('aSes', { n: R.left }) : H('aGiftUse', { n: R.left })}${queued ? ' ' + H('aQueued') : !zoom && C.on !== false && canSend ? ' ' + H('aOff', { next: A.mq.nextTxt() }) : ''}</p>` : '';
    const btns = `${canSend ? `<button class="btn ${zoom || !R.text ? 'b-o' : 'b-r'}" data-dlg="send">${icon.chat(16)} ${H(trial ? 'bTrial' : 'bSend')}</button>` : ''}${zoom ? `<button class="btn b-r" data-dlg="zoom">${icon.video(16)} ${H('bZoom')}</button>` : ''}`
      + (R.pend && !R.unl ? `<button class="btn b-r" data-dlg="start">${H('bStart')}</button>` : !R.text ? `<button class="btn ${zoom ? 'b-o' : 'b-r'}" data-dlg="shop">${H('bShop')}</button>` : '');
    const onIn = (e) => { if (e.target.id === 'mqa-text') text = e.target.value; };
    const guard = (e) => { const b = e.target.closest && e.target.closest('.dlg-mqa [data-dlg="send"],.dlg-mqa [data-dlg="zoom"]'); if (!b) return; const noC = !A.mq.consent(); if (!noC && text.trim().length >= 5) return; e.stopPropagation(); e.preventDefault(); const m = document.getElementById('mqa-err'); if (m) { m.hidden = false; m.textContent = T(text.trim().length < 5 ? 'eShort' : 'cNeed'); } if (noC && text.trim().length >= 5) { consentNudge(); return; } const t = document.getElementById('mqa-text'); if (t) t.focus(); };
    document.addEventListener('input', onIn); document.addEventListener('click', guard, true);
    setTimeout(() => { const t = document.getElementById('mqa-text'); if (t) t.focus(); }, 60);
    return A.dialog({ cls: 'dlg-mqa', art: `<div class="mup-head">${A.cam ? A.cam(R.ok || R.text ? 'hi' : 'think', 56) : ''}<div class="cb-badge">${icon.chat(14)} ${H('aBadge')}</div>${A.adminMode && A.adminMode() ? `<span class="c-offer-ed" role="button" tabindex="0" data-dlg="adm" data-admat="#/khung-gio-mentor" title="Sửa chữ của hộp hỏi trong trình soạn">${icon.pen(13)} Sửa</span>` : ''}</div>`, title: x.title || C.qBtn || T('aBadge'),
      html: `${box}${inp}${buy}${use}${canSend || zoom ? consentLine() : ''}<div class="dlg-acts mqa-acts">${btns}</div>` }).then((v) => {
      document.removeEventListener('input', onIn); document.removeEventListener('click', guard, true);
      if (!x.skill && !x.part) skill = skillOf(text); /* mở từ trang Hỏi Mentor: đoán kỹ năng theo câu hỏi, không gắn đại */
      const q = { skill, text: text.trim(), files: [], ctx, from: ctx.where || ctx.q ? 'lesson' : 'text' };
      if (v === 'send') sendAsk(q, trial, T('tAsked', { next: A.mq.askTxt() }));
      else if (v === 'zoom') pendFirst().then((go) => { if (!go) return; const r = A.mq.join(q); if (r.err) A.toast(r.err, 'err'); else { A.loc.hash = '#/hoi-mentor'; A.mq.sent().then((ok) => (ok ? A.toast(T('tQueued'), 'ok') : notSent(q))); } });
      else if (v === 'start') A.startMentor();
      else if (v === 'shop') { try { sessionStorage.setItem(DK, JSON.stringify({ skill, text: (ctx.where ? ctx.where + (ctx.q ? ': ' + ctx.q : '') + '\n' : '') + text.trim(), files: [] })); } catch (e) { /* bỏ qua */ } A.showShop('mentor'); }
      return v;
    });
  };

  /* Máy chủ chưa nhận (đã tự gửi lại 3 lần): trả câu hỏi về ô nhập ở trang Hỏi Mentor, báo rõ là chưa gửi */
  const notSent = (q) => {
    const F = draft(); if (!String(F.text || '').trim()) { F.text = A.mq.noQ(q.text) ? '' : q.text; F.skill = q.skill || ''; F.files = (q.files || []).slice(); F.want = q.want || ''; keep(F); }
    A.toast(T('tNotSent'), { type: 'warn', long: true, key: 'mq-notsent' }); if (backIn && /^#\/hoi-mentor/.test(A.loc.hash)) backIn();
  };
  let backIn = null;
  const sendAsk = (q, trial, done) => { A.mq.ask(Object.assign(q, { trial })); if (trial) A.mq.useFree(); return A.mq.sent().then((ok) => { if (ok) { A.toast(done, 'ok'); return true; } if (trial) A.mq.backFree(); notSent(q); return false; }); };

  /* Hộp sửa, bổ sung, hỏi thêm một câu hỏi đã gửi (cùng kiểu hộp Hỏi Mentor câu này) */
  const textDlg = (title, val, withFile, ok, note) => {
    let text = val || ''; const fl = [];
    const onIn = (e) => { if (e.target.id === 'mqk-text') text = e.target.value; };
    const onCh = (e) => { if (!e.target.matches || !e.target.matches('[data-mqkfile]')) return; [...(e.target.files || [])].filter((f) => f.size <= 10 * 1048576).slice(0, 3 - fl.length).forEach((f) => fl.push({ name: f.name, size: f.size, type: f.type })); const o = document.getElementById('mqk-files'); if (o) o.innerHTML = fl.map((f) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)}</span>`).join(''); };
    document.addEventListener('input', onIn); document.addEventListener('change', onCh);
    setTimeout(() => { const t = document.getElementById('mqk-text'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } }, 60);
    return A.dialog({ cls: 'dlg-mqa', title, html: `<label class="vh" for="mqk-text">${esc(title)}</label>${note ? `<div class="mqa-buy">${icon.chat(16)}<span>${esc(note)}</span></div>` : ''}<textarea id="mqk-text" class="write" rows="4" maxlength="800">${esc(val || '')}</textarea>${withFile ? `<div class="mq-att"><span id="mqk-files" class="mq-files"></span><label class="btn btn-sm b-o mq-pick">${icon.clip(16)} ${H('kAttach')}<input type="file" class="vh" data-mqkfile multiple accept="image/*,.pdf,.doc,.docx"></label></div>` : ''}`, ok, cancel: T('fCancel') })
      .then((v) => { document.removeEventListener('input', onIn); document.removeEventListener('change', onCh); return v ? { text: text.trim(), files: fl } : null; });
  };

  A.views.mentor = () => {
    const F = draft(); backIn = () => { Object.assign(F, draft()); askOpen = true; A.rerenderView(); };
    let askOpen = false, editing = false, mic = true, cam = false, warned = '', sig = '', err = '', joining = false, cErr = false;
    let hTab = 'all', note = ''; let tlTab = 'q'; const tlSeen = {}, tlAuto = {}, tlInit = {}; /* cột công cụ trong phòng: thẻ đang mở, số tài liệu đã xem, đã tự chuyển thẻ chưa (theo lượt) */
    const LOSTK = 'itts-mq-lost';
    const lostSeen = (id) => { try { return localStorage.getItem(LOSTK) === id; } catch (x) { return false; } };
    /* Xếp hàng lại sau lượt gặp sự cố: điền sẵn câu hỏi cũ; đang trong giờ thì bấm Xếp hàng luôn, chưa xếp được thì báo và đưa tới ô câu hỏi */
    const requeue = (L) => {
      F.skill = L.skill || ''; F.text = A.mq.noQ(L.text) ? '' : L.text || ''; F.files = (L.files || []).slice(); F.want = ''; keep(F); A.rerenderView();
      setTimeout(() => { const b = document.querySelector('[data-mqa="join"]:not([disabled])'); if (b) b.click(); else { A.toast(T('lostNoJoin'), { type: 'warn', long: true }); const t = document.getElementById('mq-text'); if (t) { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); t.focus({ preventScroll: true }); } } }, 80);
    };
    const lostDlg = (L) => {
      try { localStorage.setItem(LOSTK, L.id); } catch (x) { /* bỏ qua */ }
      return A.dialog({ title: T('lostTitle'), html: `<p class="muted">${[H('lostTurn'), L.usedSession ? H('nDoneSes') : ''].filter(Boolean).join(' ')}</p>`, art: A.cam ? A.cam('think', 72) : '', ok: T('lostBtn'), cancel: T('lostLater'), cls: 'dlg-sm' }).then((ok) => { if (ok) requeue(L); });
    };
    const C = () => A.mq.cfg();
    /* Ô thời hạn gói (Còn n buổi...) chỉ hiện khi học viên đã có hoặc từng có gói Mentor */
    const hasPkg = () => { const M = A.mentor ? A.mentor() : null; return !!(M && (M.total || M.unl || M.pend)); };
    const state = (d) => { const e = A.mq.mine(d), L = A.mq.lastMine(d), R = A.mq.right(); return [e ? e.id + e.status + e.calls + (e.want || '') + (e.moved ? 1 : 0) + (e.back ? 'b' : '') + (e.status === 'wait' && A.mq.fixing(e) ? 'x' : '') + (A.mq.paused(e) ? 'p' + e.pz : '') : '', zmode, zerr, joining, (d.cred || []).length, JSON.stringify(A.mq.net().rooms || {}), A.mq.nowSlot() ? 1 : 0, R.ok ? 1 : 0, R.text ? 1 : 0, R.pend, L ? L.id + L.status : '', d.list.concat(d.hist).filter((x) => x.me && (x.tip || (x.docs || []).length || (x.hw && x.hw.t))).map((x) => x.id + (x.noteAt || '') + (x.hw && x.hw.at || '')).join(), d.asks.filter((a) => a.me).map((a) => a.status + (a.more || []).length + (a.adds || []).length).join('') /* câu hỏi mới gửi từ chỗ khác, máy khác cũng phải hiện ngay */, editing, JSON.stringify(A.mq.dev()), A.mq.rooms().map((r) => r.id).join(','), A.mq.loading() ? 1 : 0, A.mq.offline() ? 1 : 0, A.mq.stale() ? 1 : 0, A.mq.liveNow().map((id) => id + ((A.mq.liveBy(id) || {}).pause ? 'n' : '')).join(), A.mq.shut(e) ? 1 : 0].join('|'); };

    /* ---------- Giờ trực và các phòng ---------- */
    /* Mọi Mentor đang trực (want: chỉ phòng đó) đều đang tạm nghỉ: không nói "đang sẵn sàng", "sắp tới lượt" (thấy khi thử trên app thật 23/12/2026) */
    const nghi = (want) => { const L = A.mq.liveNow().filter((id) => !want || id === want); return L.length > 0 && L.every((id) => (A.mq.liveBy(id) || {}).pause); };
    const statusLine = () => {
      const S = A.mq.nowSlot(), N = A.mq.nextSlot(), sl = A.mq.todaySlots();
      if (C().on === false) return `<span class="tag t-gray">${H('stPaused')}</span><span class="muted">${H('stPausedText')}</span>`;
      const daily = '', Hh = A.mq.hoursNow(); /* khung giờ mỗi ngày hiện ở chân thẻ, tên Mentor ở từng thẻ phòng */
      /* Ai đang trực: "Thầy Luân (Phòng 1), Cô Lan (Phòng 2)". Phòng chỉ mở khi có Mentor trực; khung giờ chỉ để ghi trong giờ / ngoài giờ */
      const who = S && !S.forced ? A.mq.rooms().filter((r) => S.rooms.includes(r.id)).map((r) => { const L = A.mq.liveBy(r.id); return (L ? L.by : 'Mentor') + ' (' + A.mq.roomLabel(r) + ')'; }).join(', ') : '';
      /* Đã xếp hàng hoặc đang gặp Mentor: chỉ giữ nhãn, bỏ câu "bạn xếp hàng gặp Mentor được" (thẻ bên dưới đã nói rõ trạng thái của mình) */
      { const me = A.mq.mine(A.mq.read(false)); if (S && me && ['wait', 'call', 'in'].includes(me.status)) return me.status === 'wait' && A.mq.fixing(me) ? `<span class="tag t-amb">${icon.clock(14)} ${H('stFix')}</span>` : nghi(me.status === 'wait' ? me.want : '-') ? `<span class="tag t-amb">${icon.clock(14)} ${H('stBreak')}</span>` : `<span class="tag t-grn mq-pulse">${H('stOn')}</span>`; }
      if (S && nghi()) return `<span class="tag t-amb">${icon.clock(14)} ${H('stBreak')}</span><span class="muted">${H('stBreakS')}</span>`;
      if (S && (Hh || S.forced)) return `<span class="tag t-grn mq-pulse">${H('stOn')}</span><span class="muted">${H('stUntil', { slot: S.slot.name || '', time: S.forced ? T('demoDay') : A.mq.hm(S.end) })}${daily}</span>`;
      /* Ngoài khung giờ mà vẫn có Mentor trực: nhãn xanh Mentor đang sẵn sàng (không ghi Ngoài giờ cạnh câu đang sẵn sàng) */
      if (S) return `<span class="tag t-grn mq-pulse">${H('stOn')}</span><span class="muted">${H('stLive', { who })}${daily}</span>`;
      if (Hh) return `<span class="tag t-amb">${icon.clock(14)} ${H('stNoMentor')}</span><span class="muted">${H('stNoMentorText')}${daily}</span>`;
      return `<span class="tag t-amb">${icon.clock(14)} ${H('stOff')}</span><span class="muted">${N ? H('stReopen', { time: A.mq.hm(N.start), day: A.mq.dayTxt(N.start) }) : H('stNone')}${daily}</span>`;
    };
    /* Mỗi phòng: tên theo phòng Zoom (kèm tên chủ phòng nếu máy chủ đọc được), đang trống hay đang hỗ trợ, số người chọn phòng này và giờ chờ dự kiến */
    const av = (r) => { const n = String(A.mq.roomName(r)), d = n.match(/\d+/); return esc(d ? d[0] : n.replace(/^(Phòng|Phong)\s*/i, '').charAt(0).toUpperCase() || 'P'); };
    /* Đã xếp hàng (anh 17/12/2026): thẻ Phòng Mentor lúc này đổi thành số lượt còn trước mình, thời gian dự kiến và lời dặn để nguyên trang, mở tab khác, bật loa */
    /* Phòng mình chọn vừa hết ca, còn phòng khác đang mở: vẫn giữ chỗ; bấm là chuyển hẳn sang phòng đó, hoặc nhắn câu hỏi thay vì chờ */
    const shutBox = (e) => { const op = A.mq.rooms().filter((r) => A.mq.roomOpen(r)); if (!op.length) return '';
      return `<div class="mq-warn" role="status">${icon.clock(16)} <span>${H('wShut', { room: wantLabel(e.want) })}</span></div><div class="row" style="justify-content:flex-start;gap:8px">${op.map((r) => `<button type="button" class="btn b-r btn-sm" data-mqa="shutgo" data-room="${esc(r.id)}">${H('bShutGo', { room: A.mq.roomLabel(r) })}</button>`).join('')}<button type="button" class="btn b-o btn-sm" data-mqa="reask">${H('qxBtn')}</button></div>`; };
    const myWaitHTML = (d, e) => {
      const E = A.mq.estimate(d, e.id) || { pos: 1, mins: 0 }, ahead = Math.max(0, (E.pos || 1) - 1), fx = A.mq.fixing(e);
      return `<article class="mq-rc on mq-mywait"><div class="mq-mw-h">${A.cam ? A.cam('hi', 56) : ''}<b>${H('wlTitle')}</b></div>${A.mq.shut(e) ? shutBox(e) : ''}${fx ? `<div class="mq-warn" role="status">${icon.clock(16)} <span>${H('wlFix')}</span></div>` : ''}
        <dl class="mq-rc-m"><div><dt>${H('wlAhead')}</dt><dd data-mq-ahead>${ahead ? H('wlAheadV', { n: ahead }) : H('wlAhead0')}</dd></div><div><dt>${H('wlEta')}</dt><dd data-mq-eta>${fx ? H('wlEtaFix') : E.mins ? H('wlEtaV', { n: E.mins }) : nghi(e.want) ? H('rEtaPause') : H('wlEta0')}</dd></div></dl>
        <p class="mq-mw-tip">${icon.volume ? icon.volume(18) : icon.bell(18)}<span>${H(phoneNow() ? 'wlTipM' : 'wlTip')}</span></p></article>`;
    };
    const phoneNow = () => !!(window.matchMedia && matchMedia('(max-width: 760px), (pointer: coarse)').matches);
    /* Đang được gọi hoặc đang trong phòng (anh 17/12/2026): thẻ phòng thu gọn thành một dòng: gặp ai, phòng nào, còn bao lâu */
    const myInHTML = (d, e) => {
      const r = A.mq.rooms().find((x) => x.id === e.room) || {}, L = A.mq.liveBy(e.room), who = L ? L.by : 'Mentor', ini = esc(String(who).trim().split(/\s+/).slice(-2).map((w) => w.charAt(0)).join('').toUpperCase() || 'M');
      const left = e.status === 'in' ? Math.max(0, A.mq.turnLeft(e)) : 0; /* cùng cách làm tròn (mmss) và cùng nhịp cập nhật với đồng hồ trong phòng: hai đồng hồ trên trang không lệch nhau 1 giây */
      return `<article class="mq-rc on mq-myin"><span class="mq-rc-av live" aria-hidden="true">${ini}</span><div class="mq-mi-t"><b>${H(e.status === 'in' ? 'wiTitle' : 'wcTitle')}</b><small>${H('wiWith', { who: esc(who), room: esc(A.mq.roomLabel(r)) })}</small></div>${e.status === 'in' ? `<div class="mq-mi-left"><small>${H('wiLeft')}</small><b data-mq-myleft>${mmss(left)}</b></div>` : `<span class="tag t-amb">${H('wcTag')}</span>`}</article>`;
    };
    const roomsHTML = (d) => {
      { const me = A.mq.mine(d); if (me && me.status === 'wait' && !editing) return myWaitHTML(d, me); if (me && (me.status === 'in' || me.status === 'call') && me.room) return myInHTML(d, me); }
      const open = !!A.mq.nowSlot(), TM = A.mq.turnMs(), waiting = d.list.filter((e) => e.status === 'wait'), RS = A.mq.roomStats(d), any = waiting.filter((e) => !e.want).length, multi = RS.length > 1;
      const anyE = open ? A.mq.estimate(d, null, '') : null;
      /* Thẻ Mentor kiểu nền tảng dạy kèm: ảnh chữ cái của Mentor (chấm xanh khi đang trực), tên Mentor, phòng, trạng thái, 2 số liệu (chờ dự kiến, số người chọn), nút xếp hàng */
      const R0 = A.mq.right(), canGo = open && R0.ok && !A.mq.mine(d) && !editing && C().on !== false;
      const ini = (n) => esc(String(n || '').trim().split(/\s+/).slice(-2).map((w) => w.charAt(0)).join('').toUpperCase() || 'M');
      return RS.map(({ r, wait, mins, open: ro }) => {
        const x = d.list.find((e) => e.room === r.id && ['in', 'call'].includes(e.status));
        const L = A.mq.liveBy(r.id), st = !ro ? ['t-gray', T('rLiveTag')] : !x && L && L.pause ? ['t-amb', T('rPause')] : !x ? ['t-grn', T('rFree')] : x.status === 'call' ? ['t-amb', T(x.me ? 'rCallMe' : 'rCall')] : x.me ? ['t-red', T('rBusyMe')] : ['t-red', T('rBusy', { n: Math.max(1, Math.ceil((x.inAt + TM - Date.now()) / 6e4)) })];
        return `<article class="mq-rc${ro ? ' on' : ''}${r.img ? ' has-pic' : ''}">${r.img ? `<img class="mq-rc-pic${ro ? '' : ' off'}" src="${esc(r.img)}" alt="" loading="lazy" aria-hidden="true">` : ''}<div class="mq-rc-top"><span class="mq-rc-av${L ? ' live' : ''}" aria-hidden="true">${L ? ini(L.by) : av(r)}</span><div class="mq-rc-id"><b>${L ? esc(L.by) : esc(A.mq.roomLabel(r))}</b>${L ? `<small>${esc(A.mq.roomLabel(r))}</small>` : ro ? `<small>${H('rOnline')}</small>` : ''}</div></div><span class="tag ${st[0]} mq-rc-st">${esc(st[1])}</span>
          ${ro ? `<dl class="mq-rc-m"><div><dt>${H('rEta')}</dt><dd>${!x && L && L.pause ? H('rEtaPause') : mins ? H('rEtaMin', { n: mins }) : H('rEtaNow')}</dd></div><div><dt>${H('rPickL')}</dt><dd>${(wait ? H('rPickV', { n: wait }) : H('rPickV0'))}</dd></div></dl>${canGo ? `<button type="button" class="btn btn-sm ${multi ? 'b-o' : 'b-r'} mq-rc-go" data-mqwant="${multi ? esc(r.id) : ''}" data-mqgo="1">${icon.video(15)} ${H('rGo')}</button>` : ''}` : `<p class="muted mq-rc-off">${H('rClosed')}</p>`}</article>`;
      }).join('') + `<article class="mq-rc mq-qc"><div class="mq-qc-n${open ? '' : ' off'}">${open ? `<b>${waiting.length}</b>` : `<i class="mq-qc-ic" aria-hidden="true">${icon.users(22)}</i>`}<span>${open ? H('qLabel') : H('qClosed')}</span></div><p class="mq-qc-h muted">${H('qHint')}</p><ul class="mq-qc-l">${open && multi ? `<li>${icon.users(15)} ${H('qAny', { n: any })}${anyE ? ' · ' + (anyE.mins ? H('rWait', { n: anyE.mins }) : H('wNow')) : ''}</li>` : ''}<li>${icon.clock(15)} ${H('qTurn', { n: +C().turnMins || 5 })}</li></ul></article>`;
    };
    /* Chọn phòng khi xếp hàng: mặc định "Phòng nào trống trước" (hàng chung), hoặc chọn đích danh một phòng */
    const wantOpts = (d) => [{ id: '', l: T('wAny'), E: A.mq.estimate(d, null, '') }].concat(A.mq.rooms().filter((r) => A.mq.roomOpen(r)).map((r) => ({ id: r.id, l: A.mq.roomLabel(r), E: A.mq.estimate(d, null, r.id) })));
    const wantLabel = (id) => (id ? A.mq.roomLabel(A.mq.roomsAll().find((r) => r.id === id)) || T('wLabel') : T('wAny'));
    const roomPick = (d) => (A.mq.rooms().filter((r) => A.mq.roomOpen(r)).length > 1 ? `<div class="field"><span class="mq-lb" id="mq-rm-l">${H('wLabel')} <small class="muted">${H('wHint')}</small></span><div class="filters mq-sk" role="group" aria-labelledby="mq-rm-l" data-tour-at="mq-room">${wantOpts(d).map((o) => `<button type="button" data-mqwant="${esc(o.id)}" aria-pressed="${(F.want || '') === o.id}">${esc(o.l)}${o.E ? ` <small>· ${o.E.mins ? H('wAbout', { n: o.E.mins }) : H('wNow')}</small>` : ''}</button>`).join('')}</div></div>` : '');

    /* ---------- Ô ghi câu hỏi ---------- */
    const qIsOpen = () => askOpen || editing || !!F.text.trim() || F.files.length > 0 || !!err;
    const form = (live, d) => {
      const R = A.mq.right(), sk = C().skills || [], est = live ? A.mq.estimate(d, null, F.want || '') : null;
      /* Gọn trang: ô câu hỏi thu lại, hỏi học viên có muốn nhắn không rồi mới mở (anh yêu cầu 16/12/2026). Đang gõ dở, có tệp, đang sửa hay có lỗi thì giữ mở */
      const openQ = qIsOpen();
      const use = !live ? (R.text ? '' : H('fTrial', { n: A.mq.freeLeft() })) : R.unl ? H('fUnl', { goi: A.mentorGoi(R.M.unl), n: R.M.uLeft }) + (R.left > 0 && R.M.nextExp ? ' ' + H('fUnlDay', { n: R.left, ngay: A.fmtDate(R.M.nextExp) }) : '') : H(A.store && (A.store.get().mentor || {}).day === A.mq.today() ? 'fUsed' : 'fFirst', { n: R.left });
      /* Gọn: chỉ ô câu hỏi (xếp hàng gặp Zoom thì không bắt buộc), nút đính kèm nhỏ; chọn kỹ năng chỉ hiện khi admin bật (askSkill) */
      return `<div class="stack mq-form">
        ${C().askSkill && sk.length ? `<div class="field"><span class="mq-lb" id="mq-sk-l">${H('fSkill')}</span><div class="filters mq-sk" role="group" aria-labelledby="mq-sk-l">${sk.map((s) => `<button type="button" data-mqsk="${esc(s)}" aria-pressed="${F.skill === s}">${esc(s)}</button>`).join('')}</div></div>` : ''}
        ${live && !editing ? roomPick(d) : ''}
        ${openQ ? `<div class="field"><label for="mq-text">${H(live ? 'fTextLive' : 'fText')}</label><textarea id="mq-text" data-mq="text" rows="3" maxlength="800" placeholder="${esc(C().askPh || '')}">${esc(F.text)}</textarea>
          <div class="mq-att">${F.files.map((f, i) => `<span class="mq-file">${icon.clip(13)} ${esc(f.name)} <small class="muted">${kb(f.size)}</small><button type="button" class="ib mq-fx" data-mqrm="${i}" aria-label="Bỏ tệp ${esc(f.name)}">${icon.x(14)}</button></span>`).join('')}
          ${F.files.length < 3 ? `<label class="btn btn-sm b-o mq-pick" title="${esc(T('fFilesHint'))}">${icon.clip(16)} ${H('fPick')}<input type="file" class="vh" data-mqfile multiple accept="image/*,.pdf,.doc,.docx"></label>` : ''}</div></div>` : live ? `<div class="mq-qx-l"><button type="button" class="btn btn-sm b-o" data-mqa="qOpen">${icon.plus ? icon.plus(15) : icon.chat(15)} ${H('qxLive')}</button></div>` : `<div class="mq-qx" data-tour-at="mq-qx"><span class="mq-qx-i" aria-hidden="true">${icon.chat(20)}</span><div><b>${H('qxAsk')}</b><small class="muted">${H('qxHint')}</small></div><button type="button" class="btn b-r" data-mqa="qOpen">${H('qxBtn')}</button></div>`}
        ${live && !editing ? devCard() : ''}
        ${err ? `<p class="mq-err" role="alert">${esc(err)}</p>` : ''}
        ${!live && !openQ ? (use ? `<p class="muted mq-use">${use}</p>` : '') : `${editing ? '' : consentLine(cErr)}<div class="row mq-go">${use ? `<span class="muted mq-use">${use}</span>` : '<span></span>'}${editing ? `<span class="row" style="gap:8px"><button class="btn b-o" data-mqa="cancelEdit">${H('fCancel')}</button><button class="btn b-r" data-mqa="saveEdit">${H('fSave')}</button></span>`
          : live ? `<button class="btn b-r" data-mqa="join">${icon.users(18)} ${H('fJoin')}<span data-mq-jest>${F.want ? ' · ' + esc(wantLabel(F.want)) : A.mq.rooms().filter((r) => A.mq.roomOpen(r)).length > 1 ? ' · ' + H('fJoinAny') : ''}</span></button>` : `<button class="btn b-r" data-mqa="ask">${icon.chat(18)} ${H(R.text ? 'fAsk' : 'bTrial')}</button>`}</div>`}</div>`;
    };
    /* Xếp hàng gặp Zoom: câu hỏi không bắt buộc (hỏi trực tiếp trong phòng). Nhắn hỏi: cần viết câu hỏi */
    const check = (live) => (!live && F.text.trim().length < 10 ? T('eText') : '');

    /* ---------- Thẻ chính theo trạng thái ---------- */
    const notice = (d) => {
      const L = A.mq.lastMine(d); if (!L || ['wait', 'call', 'in'].includes(L.status) || Date.now() - (L.endAt || 0) > 2 * 36e5) return '';
      const r = A.mq.rooms().find((x) => x.id === L.room) || {};
      /* Lượt bị đóng vì mất kết nối: không hiện như lượt xong bình thường, giữ nút Xếp hàng lại */
      if (L.status === 'done' && L.lost) return `<div class="mq-warn" role="status">${icon.bell(16)} <span>${[H('lostTitle') + '.', L.usedSession ? H('nDoneSes') : ''].filter(Boolean).join(' ')}</span><button type="button" class="btn b-sm" data-mqa="requeue">${H('lostBtn')}</button></div>`;
      if (L.status === 'done') return `<div class="mup-ok mq-note-ok">${icon.check(16)} <span>${[H('nDone', { room: A.mq.roomLabel(r), time: A.mq.hm(L.endAt) }), L.usedSession ? H('nDoneSes') : '', L.endWhy === 'time' ? H('nTime') : '', H('nAgain')].filter(Boolean).join(' ')}</span></div>`;
      if (L.status === 'skip') return `<div class="mq-warn" role="status">${icon.bell(16)} <span>${L.endWhy === 'nocall' ? H('nNoCall', { n: +C().maxCalls || 2 }) : H('nSkip')}</span></div>`;
      if (L.status === 'left' && L.endWhy === 'closed') { const S = A.mq.nowSlot(), no = A.mq.noQ(L.text); /* ca khác vừa mở lại: xếp hàng lại ngay được; chưa ghi câu hỏi thì mời viết để Mentor trả lời */
        const canZ = S && A.mq.right().ok && !A.mq.late('');
        return `<div class="mq-warn" role="status">${icon.clock(16)} <span>${H(no ? 'nClosedNo' : 'nClosed', { next: A.mq.nextTxt() })}</span>${canZ ? `<button type="button" class="btn b-sm" data-mqa="requeue">${H('lostBtn')}</button>` : no && (A.mq.right().text || A.mq.freeLeft() > 0) ? `<button type="button" class="btn b-sm" data-mqa="reask">${H('qxBtn')}</button>` : ''}</div>`; }
      return '';
    };
    const estTx = (E) => (E.mins ? T('wEst', { time: A.mq.hm(E.start), n: E.mins }) : nghi((A.mq.mine(A.mq.read(false)) || {}).want) ? T('rEtaPause') : T('wSoon'));
    const waitCard = (d, e) => {
      const E = A.mq.estimate(d, e.id) || { pos: 1, mins: 0, start: Date.now() }, S = A.mq.nowSlot(), late = S && (A.mq.lateMine(d, e) || E.start > S.end);
      if (editing) return `<section class="card pad stack" data-tour-at="mq-main"><div class="sec-h"><h2>${H('hEdit')}</h2></div>${form(true, d)}</section>`;
      return `<section class="card pad stack mq-wait" data-tour-at="mq-main">
        <p class="muted">${H('wHow', { s: +C().callSecs || 30, n: +C().maxCalls || 2 })}</p>
        ${e.back ? `<div class="mq-warn ok">${icon.check ? icon.check(16) : icon.clock(16)} <span>${H('wBack')}</span></div>` : ''}
        ${late ? `<div class="mq-warn">${icon.clock(16)} <span>${H('wLate', { time: A.mq.hm(S.end), next: A.mq.nextTxt() })}</span></div>` : ''}
        ${A.mq.rooms().length > 1 && !A.mq.shut(e) ? `<p class="mq-wantnow">${icon.video(16)} <span>${H('wRoom', { room: '\u0000' }).replace('\u0000', '<b>' + esc(wantLabel(e.want)) + '</b>')}${e.moved ? ' · ' + H('wMoved') : ''}</span></p>` : ''}
        <div class="mq-q">${e.skill && e.skill !== T('skillAny') ? `<span class="tag t-blu">${esc(e.skill)}</span>` : ''}${A.mq.ctxHTML(e.ctx)}${qText(e)}${files(e.files)}</div>
        ${devCard()}
        <div class="row" style="justify-content:flex-start;gap:8px"><button class="btn b-o btn-sm" data-mqa="edit">${icon.pen(16)} ${H('bEditQ')}</button>${A.mq.rooms().length > 1 && !e.moved && !A.mq.shut(e) ? `<button class="btn b-o btn-sm" data-mqa="move" data-tour-at="mq-move">${H('bMove')}</button>` : ''}<button class="btn b-o btn-sm" data-mqa="leave">${H('bLeave')}</button></div></section>`;
    };
    /* Mic, camera, thông báo: gọn 1 dòng. Đủ quyền thì chỉ 1 dòng tick; thiếu thì 1 dòng + nút Cho phép; bị chặn thì cách bật lại + link nhỏ Kiểm tra lại */
    const devCard = () => A.mq.devBox({ tour: 'mq-dev', act: (k) => `data-mqa="${{ allow: 'devAllow', check: 'devCheck', noti: 'devNoti' }[k]}"` });
    /* Xếp hàng: chưa kiểm thì hỏi quyền mic, camera ngay lúc bấm; mic bị chặn thì nhắc cách bật lại, vẫn cho xếp hàng */
    const devFirst = () => {
      const D = A.mq.dev();
      const p = (D.mic === 'ok' || D.mic === 'na' ? Promise.resolve(D) : A.mq.devCheck()).then((R) => { if (A.mq.dev().noti === '') A.mq.devNoti(); return R; });
      return p.then((R) => (R.mic !== 'block' && R.mic !== 'none' ? true : A.dialog({ cls: 'dlg-sm', art: A.cam('think', 64), title: T(R.mic === 'block' ? 'dBlkTitle' : 'dNone'), html: `<p class="muted">${H(R.mic === 'block' ? 'dBlkText' : 'dNoneText')}</p>${R.mic === 'block' ? `<p class="muted mq-dev-help">${H(A.mq.devHelp())}</p>` : ''}`, ok: T('dBlkOk'), cancel: T('dBlkNo') })));
    };
    /* Lỗi mở Zoom: chỉ báo ngay trong trang + nút Thử lại. Không bao giờ mở Zoom ngoài (link, app Zoom) để không lộ phòng */
    const zerrBox = () => (zerr ? `<div class="mq-dev bad" role="alert">${icon.videoOff(16)} <span>${H('zErr')}${zerr !== '-' ? ` <small class="muted">(${esc(zerr)})</small>` : ''}<br><small>${H('zErrTip')}</small></span></div>` : '');
    const callCard = (e) => {
      const r = A.mq.rooms().find((x) => x.id === e.room) || {}, left = (+C().callSecs || 30) * 1000 - (Date.now() - e.callAt);
      return `<section class="card pad stack mq-call" data-tour-at="mq-main"><div class="v-head">${A.cam('combo', 72)}<div><div class="eyebrow">${H('cEyebrow', { n: e.calls, m: +C().maxCalls || 2 })}</div><h2>${H('cTitle', { room: A.mq.roomLabel(r) })}</h2>
        <p class="muted">${H('cText', { s: '\u0000', n: +C().maxCalls || 2 }).replace('\u0000', `<b data-mq-cd>${Math.max(0, Math.ceil(left / 1000))}</b>`)}</p></div></div>
        ${zerrBox()}<div class="row" style="justify-content:flex-start;gap:8px"><button class="btn b-r" data-mqa="enter"${joining ? ' disabled' : ''}>${icon.video(18)} ${H(joining ? 'cOpening' : zerr ? 'zRetry' : 'cEnter')}</button><button class="btn b-o" data-mqa="leave">${H('bLeave')}</button></div></section>`;
    };
    /* Học viên xếp hàng không ghi câu hỏi: máy lưu câu mặc định (noText). Không hiện câu đó như thể học viên đã viết (anh báo 17/12/2026), hiện lời giải thích nhẹ */
    const noQ = (t) => A.mq.noQ(t);
    const qText = (e, k) => (noQ(e.text) ? `<p class="muted mq-noq">${H(k || 'qNone')}</p>` : `<p>${esc(e.text)}</p>`);
    const qCard = (e) => (noQ(e.text) && !(e.files || []).length && !(e.ctx && (e.ctx.where || e.ctx.q)) && (!e.skill || e.skill === T('skillAny'))) ? '' : `<section class="card pad mq-q"><div class="eyebrow">${H('qSent')}</div>${e.skill && e.skill !== T('skillAny') ? `<span class="tag t-blu">${esc(e.skill)}</span>` : ''}${A.mq.ctxHTML(e.ctx)}${qText(e, 'qNoneH')}${files(e.files)}</section>`;
    const turnTag = (e) => { if (zheld && e.status !== 'in') return `<span class="mq-z-t">${icon.timer(15)} <span>${H('tHeld')}</span></span>`; if (e.status !== 'in') return `<span class="mq-z-t">${icon.timer(15)} <span>${H('tEntering')}</span></span>`; if (A.mq.paused(e)) return `<span class="mq-z-t pause" data-mq-turn>${icon.timer(15)} <span>${H(e.pz === 'm' ? 'tPauseM' : 'tPauseS', { s: mmss(A.mq.turnLeft(e)) })}</span></span>`; const left = A.mq.turnLeft(e), warn = left <= (+C().warnMins || 1) * 6e4; return `<span class="mq-z-t${warn ? ' warn' : ''}" data-mq-turn>${icon.timer(15)} <span>${H('tLeft', { s: mmss(left) })}</span></span>`; };
    /* Tài liệu, bài luyện Mentor gửi trong lượt (dùng chung cho cột công cụ trong phòng và lịch sử). Chỉ đọc tip/docs/hw, không bao giờ ghi chú riêng của Mentor */
    const fromMentor = (e) => `${e.hw && e.hw.t && A.QTYPES && A.QTYPES[e.hw.t] ? `<p class="mq-hw"><b>${H('hwLabel')}:</b> ${esc(A.uiTx('hwItem', { dang: A.QTYPES[e.hw.t].name, n: e.hw.n }))}${e.hw.due ? ' · ' + esc(A.uiTx('hwDue', { ngay: e.hw.due.slice(8, 10) + '/' + e.hw.due.slice(5, 7) })) : ''}${e.hw.msg ? '<br>' + esc(e.hw.msg) : ''} <a class="btn btn-sm b-o" href="#/luyen-tap/bai-mentor/${encodeURIComponent(e.id + '-' + (e.hw.at || 0))}"${e.status === 'in' ? ' target="_blank" rel="noopener"' : ''}>${esc(A.uiTx('hwGo'))}</a></p>` : ''}${(e.docs || []).length ? `<ul class="mq-docs">${e.docs.map((z) => `<li><a href="${esc(z.u)}" target="_blank" rel="noopener">${icon.clip ? icon.clip(13) : ''} ${esc(z.t || z.u)}</a></li>`).join('')}</ul>` : ''}`;
    /* Ghi chú riêng của học viên trong lượt (anh duyệt phác thảo 17/12/2026; cùng ngày anh duyệt lưu vào tài khoản: "phải làm vậy chứ em, kiểu lịch sử gặp mentor").
       Có máy chủ: tự lưu lên máy chủ cùng lượt (act mynote, chỉ học viên thấy, Mentor không thấy), đổi máy, xóa dữ liệu trình duyệt vẫn còn trong Lịch sử gặp Mentor.
       Máy này giữ bản tạm (localStorage itts-mq-mynote) trong lúc gõ và khi chưa gửi được (mất mạng, bản demo); bản đã gửi giữ 3 ngày rồi xóa, chưa gửi thì giữ tới khi gửi được */
    const MYN = 'itts-mq-mynote';
    const myNotes = () => { try { const o = JSON.parse(localStorage.getItem(MYN) || '{}'); const now = Date.now(); Object.keys(o).forEach((k) => { if (!o[k] || (o[k].sent && now - (+o[k].at || 0) > 3 * 864e5) || now - (+o[k].at || 0) > 30 * 864e5) delete o[k]; }); return o; } catch (x) { return {}; } };
    const myNotesPut = (o) => { try { localStorage.setItem(MYN, JSON.stringify(o)); } catch (x) { /* bỏ qua */ } };
    let myH = null, myHAt = 0, myHBusy = false; /* lịch sử gặp Mentor đọc từ máy chủ (mọi lượt đã xong, không chỉ các lượt gần đây trong bộ nhớ đệm) */
    const turnOf = (id) => { const d = A.mq.read(false); return d.list.concat(d.hist, myH || []).find((x) => x.id === id && x.me) || null; };
    const myNoteGet = (id) => { const L = myNotes()[id]; if (L) return L.t; /* bản trên máy này (đang gõ, chưa gửi, hoặc gửi trong 3 ngày) là mới nhất */ const e = turnOf(id); return (e && e.myNote) || ''; };
    const myNoteT = {};
    const noteSt = (k) => { const sv = document.querySelector('.mq-tl-saved'); if (sv) sv.textContent = T(k); };
    const myNoteSend = (id) => { const L = myNotes()[id]; if (!L || L.sent || !A.mq.api()) return; A.mq.send('mynote', { id, t: L.t }).then((r) => { const gone = r && r.ok === false && r.error === 'not_found'; /* lượt không còn trên máy chủ: thôi gửi lại */ if (!r || (r.ok === false && !gone)) { noteSt('tlFail'); return; } const o = myNotes(); if (o[id] && o[id].at === L.at) { o[id].sent = 1; myNotesPut(o); noteSt('tlSaved'); } const e = turnOf(id); if (e) { e.myNote = L.t; e.myNoteAt = Date.now(); } }); };
    const myNoteSet = (id, t) => { const o = myNotes(); o[id] = { t, at: Date.now() }; myNotesPut(o); clearTimeout(myNoteT[id]); myNoteT[id] = setTimeout(() => myNoteSend(id), 1200); };
    /* Ghi chú chưa gửi được lần trước (mất mạng, đóng tab giữa chừng): gửi lại khi mở trang */
    const myNoteRetry = () => { const o = myNotes(); Object.keys(o).forEach((id) => { if (!o[id].sent) myNoteSend(id); }); };
    const myHLoad = () => { if (!A.mq.api() || myHBusy || Date.now() - myHAt < 120000) return; myHBusy = true; myHAt = Date.now(); A.mq.send('myhist', {}).then((r) => { myHBusy = false; if (r && Array.isArray(r.myhist)) { myH = r.myhist; if (document.querySelector('[data-tour-at="mq-asks"]')) A.rerenderView(); } }); };
    /* Cột công cụ cạnh video: Câu hỏi của bạn, Từ Mentor, Ghi chú. Máy tính: cột phải; điện thoại: dưới video. Thẻ mặc định Câu hỏi;
       Mentor gửi gì trong lượt thì chấm đỏ trên thẻ Từ Mentor, máy tính tự chuyển sang thẻ đó lần đầu */
    const mHas = (e) => (e.docs || []).length + (e.hw && e.hw.t ? 1 : 0);
    const tools = (e) => {
      const n = mHas(e);
      /* Lần đầu vào lượt mà không ghi câu hỏi, không kèm file: mở sẵn thẻ Ghi chú (thẻ Câu hỏi gần như trống) */
      if (!tlInit[e.id]) { tlInit[e.id] = 1; if (A.mq.noQ(e.text) && !(e.files || []).length && !e.ctx) tlTab = 'n'; }
      if (n && tlSeen[e.id] == null) tlSeen[e.id] = 0;
      const typing = tlTab === 'n' || (document.activeElement && document.activeElement.matches && document.activeElement.matches('[data-mqmynote]'));
      if (n > (tlSeen[e.id] || 0) && tlTab !== 'm' && !typing && !phoneNow() && !tlAuto[e.id]) { tlAuto[e.id] = 1; tlTab = 'm'; }
      if (tlTab === 'm') tlSeen[e.id] = n;
      const dot = n > (tlSeen[e.id] || 0);
      const tab = (k, lb) => `<button type="button" role="tab" data-mqtab="${k}" aria-selected="${tlTab === k}">${H(lb)}${k === 'm' && dot ? `<span class="mq-tl-dot" aria-hidden="true"></span><span class="vh">${H('tlNew')}</span>` : ''}</button>`;
      const qBody = `${e.skill && e.skill !== T('skillAny') ? `<span class="tag t-blu">${esc(e.skill)}</span>` : ''}${A.mq.ctxHTML(e.ctx)}${qText(e, 'qNone')}${files(e.files)}`;
      const mBody = n ? fromMentor(e) : `<p class="muted">${H('tlMEmpty')}</p>`;
      const nBody = `<label class="vh" for="mq-mynote">${H('tlNote')}</label><textarea id="mq-mynote" class="mq-tl-note" data-mqmynote="${esc(e.id)}" rows="6" placeholder="${H('tlNotePh')}">${esc(myNoteGet(e.id))}</textarea><small class="muted mq-tl-saved">${myNoteGet(e.id) ? H((myNotes()[e.id] || { sent: 1 }).sent || !A.mq.api() ? (A.mq.api() ? 'tlSaved' : 'tlSavedLocal') : 'tlSaving') : ''}</small>`;
      return `<aside class="mq-tools" aria-label="${H('tlAria')}"><div class="sh-seg mq-tl-seg" role="tablist">${tab('q', 'tlQ')}${tab('m', 'tlM')}${tab('n', 'tlNote')}</div><div class="mq-tl-body" role="tabpanel">${tlTab === 'q' ? qBody : tlTab === 'm' ? mBody : nBody}</div></aside>`;
    };
    const roomCard = (e) => {
      const r = A.mq.rooms().find((x) => x.id === e.room) || {}, lb = A.mq.roomLabel(r);
      /* Có máy chủ: phòng Zoom thật. Máy tính: khung Zoom nhúng (giữ nguyên khi trang vẽ lại). Điện thoại: đang mở trong app Zoom */
      if (zmode === 'sdk') return `<section class="mq-zoom mq-zreal" data-tour-at="mq-main" aria-label="Phòng Zoom ${esc(lb)}"><div class="mq-z-top"><span><b>${esc(lb)}</b></span>${turnTag(e)}</div><div class="mq-zgrid"><div class="mq-zmain"><div id="mq-zslot" class="mq-zslot">${zconn ? `<div class="mq-zheld" role="status"><span class="mq-zring" aria-hidden="true"><i></i><i></i><i></i><span class="mq-z-av">${av(r)}</span></span><p>${H('zConn')}</p></div>` : zheld ? `<div class="mq-zheld" role="status"><span class="mq-zring" aria-hidden="true"><i></i><i></i><i></i><span class="mq-z-av">${av(r)}</span></span><p>${H('zHeld')}</p></div>` : ''}</div>
        <div class="mq-z-bar"><button class="mq-z-b end" data-mqa="end">${icon.phoneOff(20)}<small>${H('zEnd')}</small></button></div></div>${tools(e)}</div></section>`;
      if (A.mq.api()) return `<section class="card pad stack mq-call" data-tour-at="mq-main"><div class="v-head">${A.cam('combo', 72)}<div><div class="eyebrow">${H('zLinkEyebrow', { room: lb })}</div><h2>${H('zLinkTitle')}</h2>
        <p class="muted">${H('zLinkText')}</p><span class="mq-z-t lite" data-mq-turn>${icon.timer(15)} <span>${H('tLeft', { s: mmss(A.mq.turnLeft(e)) })}</span></span></div></div>
        ${zerrBox()}<div class="row" style="justify-content:flex-start;gap:8px"><button class="btn b-r" data-mqa="enter"${joining ? ' disabled' : ''}>${icon.video(18)} ${H(joining ? 'cOpening' : zerr ? 'zRetry' : 'zReopen')}</button><button class="btn b-o" data-mqa="end">${H('zDone')}</button></div></section>${qCard(e)}`;
      const m = { name: A.mq.mentorOf(r).name || 'Mentor' }, left = A.mq.turnLeft(e), warn = left <= (+C().warnMins || 1) * 6e4;
      return `<section class="mq-zoom" data-tour-at="mq-main" aria-label="Phòng Zoom ${esc(lb)}">
        <div class="mq-z-top"><span><b>${esc(lb)}</b></span><span class="mq-z-t${warn ? ' warn' : ''}" data-mq-turn>${icon.timer(15)} <span>${H('tLeft', { s: mmss(left) })}</span></span></div>
        <div class="mq-zgrid"><div class="mq-zmain"><div class="mq-z-stage"><div class="mq-z-tile big"><span class="mq-z-av">${av(r)}</span><small>${esc(m.name)}</small></div>
          <div class="mq-z-tile me">${cam ? `<span class="mq-z-av me">${esc(String(e.name || 'B').split(' ').pop().charAt(0))}</span>` : `<span class="mq-z-off">${icon.videoOff(22)}</span>`}<small>${H('zYou')}${mic ? '' : ' · ' + H('zMicOff')}</small></div></div>
        <div class="mq-z-bar"><button class="mq-z-b${mic ? '' : ' off'}" data-mqa="mic" aria-pressed="${mic}">${mic ? icon.mic(20) : icon.micOff(20)}<small>${H(mic ? 'zMic' : 'zMicOn')}</small></button>
          <button class="mq-z-b${cam ? '' : ' off'}" data-mqa="cam" aria-pressed="${cam}">${cam ? icon.video(20) : icon.videoOff(20)}<small>${H(cam ? 'zCam' : 'zCamOn')}</small></button>
          <button class="mq-z-b end" data-mqa="end">${icon.phoneOff(20)}<small>${H('zLeave')}</small></button></div>
        <p class="mq-z-note">${H('zDemo')}</p></div>${tools(e)}</div></section>`;
    };
    /* Chưa có gói (hoặc chỉ còn buổi quà mà đang ngoài giờ): nói rõ vì sao, cách có gói, còn bao nhiêu câu thử và gửi thử ngay trên trang */
    const noRight = (R) => {
      const free = A.mq.freeLeft(), gift = R.gift && R.ok;
      /* Còn câu hỏi thử: đó là việc làm được ngay, đứng đầu trang; mua gói là lối phụ */
      if (!R.pend && !gift) return A.hz({ tour: 'mq-main', mood: free > 0 ? 'happy' : 'think', k: free > 0 ? '' : `<span>${H('eyebrow')}</span>`, t: free > 0 ? H('hzTry', { n: free }) : H('nrTitle'), s: free > 0 ? H(A.mq.nowSlot() ? 'hzTryS' : A.mq.hoursNow() ? 'hzTryIn' : 'hzTryOff', { next: A.mq.nextTxt() }) : H('nrHow', { han: A.MENTOR_VALID }),
        cta: free > 0 ? `<button class="btn b-r" data-mqa="try">${icon.chat(18)} ${H('bTry')}</button>` : `<button class="btn b-r" data-shop="mentor">${H('bShop')}</button>`, more: free > 0 ? `<button class="btn b-o" data-shop="mentor">${H('bShop')}</button>` : '' });
      return `<section class="card empty mq-buy" data-tour-at="mq-main">${A.cam('think', 80)}<h2>${H(gift ? 'grTitle' : 'nrTitle')}</h2>
      <p class="muted">${R.pend ? H('nrPend', { n: R.pend }) : gift ? H('grText', { n: R.left }) : H('nrNone') + ' ' + H('nrHow', { han: A.MENTOR_VALID })}</p>
      ${R.pend ? '' : `<p class="muted">${free > 0 ? H('nrFree', { n: free }) : H('nrFreeOut')}</p>`}
      <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">${!R.pend && free > 0 ? `<button class="btn b-o" data-mqa="try">${icon.chat(16)} ${H('bTry')}</button>` : ''}${R.pend ? `<button class="btn b-r" data-mentorstart>${H('bStart')}</button>` : `<button class="btn b-r" data-shop="mentor">${H('bShop')}</button>`}</div></section>`;
    };
    const main = (d) => {
      const R = A.mq.right(), e = A.mq.mine(d), S = A.mq.nowSlot();
      if (C().on === false) return `<section class="card empty" data-tour-at="mq-main">${A.cam('sad', 72)}<p class="muted">${H('pausedMain', { btn: C().qBtn || '' })}</p></section>`;
      if (e && (e.status === 'in' || (e.status === 'call' && zmode === 'sdk'))) return roomCard(e);
      if (e && e.status === 'call') return callCard(e);
      if (e) return waitCard(d, e);
      /* Không còn quyền gặp Zoom, hoặc chỉ còn buổi quà mà đang ngoài giờ (buổi quà không mở nhắn hỏi không giới hạn) */
      if (!R.ok || (!S && !R.text)) return notice(d) + noRight(R);
      /* Nhận lượt cuối: ca sắp hết và hàng đã đủ người kịp gặp thì không cho xếp hàng, mời nhắn câu hỏi (máy chủ tính lại liên tục, có chỗ trống là mở lại) */
      const LT = S ? A.mq.late(F.want || '') : null, live = !!S && !LT;
      if (LT && !R.text) return `${notice(d)}<section class="card pad stack" data-tour-at="mq-main"><div class="mq-warn" role="status">${icon.clock(16)} <span>${H('lateNo', { next: LT.next })}</span></div>${form(false, d)}</section>`;
      return `${notice(d)}<section class="card pad stack" data-tour-at="mq-main"><div class="sec-h"><h2>${H(live ? 'hJoin' : 'hAsk')}</h2></div>${LT ? `<div class="mq-warn" role="status">${icon.clock(16)} <span>${H('lateNo', { next: LT.next })}</span></div>` : ''}${live || !qIsOpen() || LT ? '' : `<p class="muted">${esc(C().offText || '')}</p>`}${form(live, d)}</section>`;
    };

    /* ---------- Tin nhắn hỏi Mentor và các lượt đã gặp ---------- */
    const history = (d) => {
      const asks = d.asks.filter((a) => a.me).map((a) => ({ t: a.at, h: `<li class="mq-h"><div class="row"><span class="tag t-blu">${esc(a.skill || 'Câu hỏi')}</span>${a.status === 'ans' ? `<span class="tag t-grn">${H('sAns')}</span>` : a.status === 'off' ? `<span class="tag t-gray">${H('sOff')}</span>` : `<span class="tag t-amb">${H('sNew')}</span>${A.mq.askLate(a) ? '' : `<small class="muted mq-hm">${H('aWhen', { next: A.mq.askTxt(a.at) })}</small>`}`}<small class="muted mq-hm">${[H('hSent', { time: when(a.at) }), a.from === 'queue' ? H('hFromQ') : a.from === 'note' ? H('hFromNote') : a.from === 'tutor' ? H('hFromTutor') : a.trial ? H('hTrial') : ''].filter(Boolean).join(' · ')}</small></div>
        ${A.mq.ctxHTML(a.ctx)}<p>${esc(a.text)}</p>${files(a.files)}${A.mq.threadHTML(a)}
        ${A.mq.askLate(a) ? `<div class="mq-tre"><p>${esc(A.uiTx('mqLate'))}</p>${A.zaloNo && A.zaloNo() ? `<button type="button" class="btn btn-sm b-o" data-mqtre>${icon.zalo(16)} ${esc(A.uiTx('hbZalo'))}</button>` : ''}</div>` : ''}${a.status === 'new' ? `<div class="row mq-hacts"><button class="btn btn-sm b-o" data-mqk="edit|${esc(a.id)}">${icon.pen(15)} ${H('bEdit')}</button><button class="btn btn-sm b-o" data-mqk="add|${esc(a.id)}">${icon.plus ? icon.plus(15) : ''} ${H('bAdd')}</button><button class="btn btn-sm b-o" data-mqk="off|${esc(a.id)}">${icon.x(15)} ${H('bOff')}</button></div>`
          : a.status === 'ans' ? `<div class="row mq-hacts"><button class="btn btn-sm b-o" data-mqk="more|${esc(a.id)}">${icon.chat(15)} ${H('bMore')}</button></div>` : ''}</li>` }));
      myHLoad(); const seenT = {}; const tsrc = d.list.concat(d.hist, myH || []).filter((e) => { if (!e.me || !['done', 'skip'].includes(e.status) || seenT[e.id]) return false; seenT[e.id] = 1; return true; });
      const turns = tsrc.map((e) => { const r = A.mq.rooms().find((x) => x.id === e.room) || {}; return { t: e.endAt || e.at, h: `<li class="mq-h"><div class="row">${e.skill && e.skill !== T('skillAny') ? `<span class="tag t-blu">${esc(e.skill)}</span>` : ''}${e.status === 'done' && e.lost ? `<span class="tag t-amb">${H('hLost')}</span>` : e.status === 'done' ? `<span class="tag t-grn">${icon.video(13)} ${H('hMet')}</span>` : `<span class="tag t-gray">${esc(A.mq.skipTx(e))}</span>`}${e.usedSession ? `<span class="tag t-gray">${H('hUsed')}</span>` : ''}<small class="muted mq-hm">${[e.mtn ? H('hWith', { who: esc(e.mtn) }) : esc(A.mq.roomLabel(r)), when(e.inAt || e.at), e.status === 'done' && +e.used > 0 ? H('hDur', { t: mmss(+e.used) }) : ''].filter(Boolean).join(' · ')}</small></div>${noQ(e.text) ? '' : qText(e)}${e.tip || (e.docs || []).length || (e.hw && e.hw.t) ? `<div class="mq-ans"><b>${esc(T('hTip', { who: e.noteBy || 'Mentor' }))}</b>${e.tip ? `<p>${esc(e.tip)}</p>` : ''}${fromMentor(e)}</div>` : ''}${myNoteGet(e.id) ? `<div class="mq-ans mq-mynote"><b>${H('tlNoteH')}</b><p>${esc(myNoteGet(e.id))}</p></div>` : ''}</li>` }; });
      /* Trung tâm cộng bù buổi (ghi nhận sai sót): số buổi, lý do, người cộng, giờ */
      const creds = (d.cred || []).filter((c) => c.me).map((c) => ({ t: c.at, h: `<li class="mq-h mq-cred"><div class="row"><span class="tag t-grn">${icon.plus ? icon.plus(13) : ''} ${H('hCred', { n: +c.n || 1 })}</span><small class="muted mq-hm">${c.by ? esc(c.by) + ' · ' : ''}${when(c.at)}</small></div>${c.why ? `<p>${esc(c.why)}</p>` : ''}</li>` }));
      /* Lọc: Tất cả / Lượt gặp Mentor (lịch sử gặp: ngày, Mentor, số phút, bài giao, ghi chú) / Hỏi qua tin nhắn (anh 17/12/2026) */
      const all = (hTab === 'turn' ? turns.concat(creds) : hTab === 'ask' ? asks : asks.concat(turns, creds)).sort((a, b) => b.t - a.t);
      const usedT = tsrc.filter((e) => e.status === 'done').reduce((t, e) => t + (+e.used || 0), 0), mins = usedT < 6e4 ? T('hUnder1') : Math.round(usedT / 6e4), nMet = tsrc.filter((e) => e.status === 'done').length;
      const seg = asks.length || turns.length ? `<div class="sh-seg mq-h-seg" role="tablist" aria-label="${H('hTitle')}">${[['all', 'hTabAll'], ['turn', 'hTabTurn'], ['ask', 'hTabAsk']].map(([k, lb]) => `<button type="button" role="tab" data-mqhtab="${k}" aria-selected="${hTab === k}">${H(lb)}</button>`).join('')}</div>` : '';
      const sum = hTab === 'turn' && nMet ? `<li class="mq-h-sum muted">${H('hSum', { n: nMet, m: mins })}</li>` : ''; /* dòng tổng nằm trong khung danh sách: đổi lọc không đẩy khung xuống */
      /* Nhóm theo ngày (Hôm nay, Hôm qua, 7 ngày qua, 30 ngày qua, Cũ hơn), chia trang: mỗi trang histPer mục (mặc định 5, sửa ở admin) */
      const dayN = (t) => Math.round((Date.parse(A.mq.vday()) - Date.parse(A.mq.vday(t))) / 864e5);
      const grp = (t) => { const n = dayN(t); return n <= 0 ? 'gToday' : n === 1 ? 'gYest' : n < 7 ? 'gWeek' : n < 30 ? 'gMonth' : 'gOld'; };
      const per = Math.max(3, +C().histPer || 5), P = A.pager('mq-hist', all, { per, key: hTab, prev: T('hPrev'), next: T('hNext'), pageT: A.mq.tx('hPage') }), shown = P.rows; let last = '';
      const body = shown.map((x) => { const g = grp(x.t), h = g !== last ? `<li class="mq-hg eyebrow">${H(g)}</li>` : ''; last = g; return h + x.h; }).join('');
      if (!all.length && !seg && !A.mq.right().ok) return ''; /* chưa hỏi lần nào, chưa có gói: không bày khung trống */
      return `<section class="stack" data-tour-at="mq-asks"><div class="sec-h"><h2>${H('hTitle')}</h2>${seg}</div>${all.length ? `<ul class="card pad mq-hist" data-pgl="mq-hist">${sum}${body}</ul>${P.html}` : `<div class="card empty"><p class="muted">${H(hTab === 'turn' ? 'hTurnEmpty' : hTab === 'ask' ? 'hAskEmpty' : 'hEmpty')}</p></div>`}</section>`;
    };
    /* Vừa xếp hàng: ô câu hỏi thu lại nên trang ngắn đi, màn hình rơi xuống khối "Bạn chưa có câu hỏi nào". Đưa về khối phòng, nơi ghi còn mấy người và lúc nào tới lượt */
    const veDau = () => { const b = document.querySelector('.mq-live'); if (b && b.getBoundingClientRect().top < 60) scrollTo({ top: Math.max(0, scrollY + b.getBoundingClientRect().top - 84), behavior: 'auto' }); };
    const noteBar = () => (note ? `<div class="card mq-nb" role="status"><span class="mq-nb-i" aria-hidden="true">${icon.chat(18)}</span><b>${H('note' + note)}</b><button type="button" class="btn btn-sm b-o" data-mqa="toAsks">${H('note' + note + 'Go')}</button></div>` : '');
    const howto = () => `<details class="card pad mq-how"><summary><b>${H('howTitle')}</b></summary><ol>
      <li>${H('how1', { s: A.mq.todaySlots().join(', ') })}</li>
      <li>${H('how2')}${A.mq.rooms().length > 1 ? ' ' + H('how2b') : ''}</li>
      <li>${H('how3', { s: +C().callSecs || 30, n: +C().maxCalls || 2 })}</li>
      <li>${H('how4', { n: +C().turnMins || 5 })}</li>
      <li>${H('how5')}</li></ol>${A.mq.consent() ? `<p class="muted mq-cwhen">${H('cWhen', { d: A.fmtDate(A.mq.consentGet().at) })} <button type="button" class="btn btn-sm b-o" data-mqa="cOff">${H('cOff')}</button></p>` : ''}</details>`;
    const demoBar = () => {
      if (!A.mq.isDemo() || A.mq.api()) return '';
      const f = A.mq.forced();
      return `<section class="card pad mq-demo"><div class="eyebrow">${H('demoTitle')}</div><div class="row" style="gap:10px;justify-content:flex-start;flex-wrap:wrap">
        <div class="seg" role="group" aria-label="Giờ trực">${[['', T('demoReal')], ['open', T('demoOpen')], ['closed', T('demoClosed')]].map((x) => `<button type="button" data-mqforce="${x[0]}" aria-pressed="${f === x[0]}">${esc(x[1])}</button>`).join('')}</div>
        <button class="btn btn-sm b-o" data-mqa="demoNext">${H('demoNext')}</button><button class="btn btn-sm b-o" data-mqa="demoReset">${H('demoReset')}</button></div></section>`;
    };

    return {
      title: T('title'), edit: () => '#/khung-gio-mentor',
      html() {
        const d = A.mq.read(); sig = state(d); if (zhost) setTimeout(zattach, 0);
        if (!myNoteRetry.done) { myNoteRetry.done = 1; setTimeout(myNoteRetry, 1500); }
        /* Đang tải từ máy chủ: chỉ hiện màn chờ, không hiện phòng mẫu (Phòng 1, Phòng 2…) rồi mới đổi sang phòng thật */
        if (A.mq.loading()) return `<section class="card empty mq-load" data-tour-at="mq-status" aria-busy="true">${A.cam('think', 72)}${A.mq.offline() ? `<h2>${H('offT')}</h2><p class="muted" role="status">${H('offS')}</p><button type="button" class="btn b-o" data-mqa="offTry">${H('zRetry')}</button>` : `<p class="muted">${H('loading')}</p>`}</section>`;
        /* Phòng Mentor luôn ở trên, câu hỏi cũ luôn ở dưới, trạng thái nào cũng vậy (anh 23/12/2026: "gặp mentor phải ở trên chứ sao bị đẩy xuống").
           Có câu trả lời mới hoặc câu trễ hẹn thì chỉ thêm một dòng báo kèm nút đưa xuống đúng chỗ; giữ dòng đó tới khi rời trang */
        if (d.asks.some((a) => a.me && a.status === 'ans' && !a.seen)) note = 'Ans'; else if (note !== 'Ans') note = d.asks.some((a) => a.me && A.mq.askLate(a)) ? 'Late' : '';
        if (d.asks.some((a) => a.me && a.status === 'ans' && !a.seen)) setTimeout(() => A.mq.seenAll(), 0);
        /* Phần gói (quyền lợi của học viên) nằm trong khối đầu trang, kiểu số liệu không viền; khu phòng và hàng chờ là thẻ riêng có tiêu đề */
        /* Ngoài giờ hoặc chưa có gói: chưa vào phòng được, nên việc làm được ngay (nhắn hỏi, chọn gói) lên trước; các phòng thu vào một dòng bấm mở */
        const off = !A.mq.nowSlot(), low = !A.mq.mine(d) && (off || !A.mq.right().ok), rooms = `<div class="mq-rooms" id="mq-rooms" data-tour-at="mq-rooms">${roomsHTML(d)}</div>`;
        const live = () => `<section class="card pad stack mq-live"><div class="mq-live-h"><h2>${H('liveTitle')}</h2><div class="mq-now">${statusLine()}</div></div>${A.mq.stale() ? `<div class="mq-warn" role="status">${icon.clock(16)} <span>${H('netOld')}</span></div>` : ''}${low && off ? `<details class="mq-off"><summary>${H('roomsShow')}</summary>${rooms}</details>` : rooms}${A.mq.todaySlots().length ? `<p class="muted mq-live-f">${icon.clock(14)} ${H('stDaily', { s: A.mq.todaySlots().join(', ') })}</p>` : ''}</section>`;
        const noPk = low && !(A.auth && A.auth.guest) && C().on !== false && !A.mq.right().ok && !A.mq.right().pend; /* chưa có gói: khối mở đầu (noRight) đã nói đủ, không lặp đầu trang */
        return `${noPk ? '' : `<section class="card pad stack mq-head" data-tour-at="mq-status"><div class="v-head">${A.cam('hi', 72)}<div><div class="eyebrow">${H('eyebrow')}</div><h2 style="font-size:24px">${H('title')}</h2><p class="muted${off ? '' : ' mq-gon'}">${esc(C().intro || '')}</p>${A.xemVideo ? A.xemVideo('hoi-mentor', 'vdMentor') : ''}</div></div>
          ${A.mentorLimits && hasPkg() ? `<div class="mq-pk" data-tour-at="mq-pk"><span class="mq-pk-l">${H('pkTitle')}</span>${A.mentorLimits()}<button class="mq-pk-buy" data-shop="mentor">${H('pkBuy')}</button></div>` : ''}</section>`}
          ${A.auth && A.auth.guest ? `${A.mq.todaySlots().length ? `<p class="muted mq-live-f">${icon.clock(14)} ${H('stDaily', { s: A.mq.todaySlots().join(', ') })}</p>` : ''}${A.loginWall('Hỏi Mentor', 'mentor').html()}${howto()}` : `${noteBar()}${low ? main(d) + live() : live() + main(d)}${history(d)}${howto()}${demoBar()}`}`;
      },
      soft: true, /* vẽ lại bằng A.morph: chỉ sửa chỗ đổi, khung Zoom (data-keep) không bị gỡ ra gắn lại nên không nháy */
      guard() { const e = A.mq.mine(A.mq.read()); return e && e.status === 'in' ? T('guardIn') : null; },
      /* Mỗi giây (src/js/mentorq.js): trạng thái đổi thì vẽ lại, không thì chỉ cập nhật số đếm */
      tickMq(d) {
        /* Mentor bấm Xong lượt: app tự rời Zoom thay học viên (không để Zoom hiện thông báo bị mời ra) rồi hiện popup kết thúc lượt của app */
        /* Có mặt trong phòng: báo máy chủ để đồng hồ lượt chỉ chạy khi cả hai cùng trong phòng */
        { const e0 = A.mq.mine(d); A.mq.hereSet(e0 && (e0.status === 'in' || e0.status === 'call') ? (zmode === 'sdk' && !zheld && !zconn && A.mq.zoom.shown(zhost) ? '1' : '') : ''); }
        /* Thầy mất kết nối lâu hoặc kết thúc ca: lượt về lại đầu hàng chờ, giữ thời gian còn lại; rời Zoom và báo học viên */
        if (zmode && !joining) { const e1 = A.mq.mine(d); if (e1 && e1.status === 'wait' && e1.back) { const wasZ = zmode === 'sdk'; zreset(); if (wasZ) A.mq.zoom.leave(); A.rerenderView(); A.dialog({ title: T('backTitle'), html: `<p class="muted">${H('backText')}</p>`, ok: T('backOk'), cls: 'dlg-sm' }); return; } }
        if (zmode === 'sdk' && !joining) { const L = A.mq.lastMine(d); if (L && !['wait', 'call', 'in'].includes(L.status)) {
          zreset(); A.mq.zoom.leave(); A.rerenderView();
          if (L.lost) { lostDlg(L); return; }
          const r = A.mq.rooms().find((x) => x.id === L.room) || {};
          A.dialog({ title: T(L.status === 'done' ? 'doneTitle' : 'skipTitle'), html: `<p class="muted">${[L.status === 'done' ? H('nDone', { room: A.mq.roomLabel(r), time: A.mq.hm(L.endAt || Date.now()) }) : '', L.usedSession ? H('nDoneSes') : '', H('nAgain')].filter(Boolean).join(' ')}</p>`, art: A.cam ? A.cam('happy', 72) : '', ok: T('doneOk'), cls: 'dlg-sm' });
          return;
        } }
        /* Mở lại trang (khôi phục tab, F5) sau khi lượt đã bị đóng vì mất kết nối: báo một lần, không tự vào lại */
        if (!zmode && !joining && A.mq.api() && !A.mq.mine(d)) { const L = A.mq.lastMine(d); if (L && L.lost && L.status === 'done' && !lostSeen(L.id) && Date.now() - (L.endAt || 0) < 3 * 3600e3 && !document.querySelector('.dlg-back')) { lostDlg(L); return; } }
        const s = state(d); if (s !== sig) { A.rerenderView(); return; }
        /* Tải lại trang (F5) khi đang trong phòng, hoặc khi đã bấm Vào phòng: tự vào lại Zoom, không bắt bấm lại (anh yêu cầu 17/12/2026).
           Lượt không bị tính là rời phòng: đồng hồ chỉ tạm dừng vài giây lúc trang tải lại. Trình duyệt chưa cho phát tiếng thì thanh Bật âm thanh sẵn có trong khung phòng nhắc học viên */
        { const e2 = A.mq.mine(d); let was = ''; try { was = sessionStorage.getItem('itts-mq-auto') || ''; } catch (x) { /* bỏ qua */ }
          if (A.mq.api() && e2 && !zmode && !joining && !zerr && autoTried !== e2.id && Date.now() - Math.max(MQ_BOOT, A.mq.coAt()) < 30000 && (e2.status === 'in' || (e2.status === 'call' && was === e2.id))) {
            const b = document.querySelector('[data-mqa="enter"]:not([disabled])');
            if (b) { autoTried = e2.id; b.click(); return; }
          } }
        const box = document.getElementById('mq-rooms'); if (box) { const h = roomsHTML(d); if (box._h !== h) { box._h = h; if (A.morph) A.morph(box, h); else box.innerHTML = h; } } /* chỉ sửa chỗ đổi: trước đây thay cả khối mỗi giây nên nút mất trạng thái rê chuột, viền nháy lời dặn chạy lại liên tục */
        /* Nút Xếp hàng ghi phòng sẽ vào (anh 17/12/2026: "Xếp hàng · phòng ngẫu nhiên"), giờ chờ dự kiến đã có ở ô chọn phòng và thẻ phòng */
        document.querySelectorAll('[data-mqwant]').forEach((x) => { const E = A.mq.estimate(d, null, x.dataset.mqwant), s = x.querySelector('small'); if (E && s) s.textContent = '· ' + (E.mins ? T('wAbout', { n: E.mins }) : T('wNow')); });
        const e = A.mq.mine(d); if (!e || e.status !== 'in') A.toastClose('mq-warn'); /* hết lượt: đóng cảnh báo sắp hết lượt */
        if (!e) return;
        if (e.status === 'call') { const c = document.querySelector('[data-mq-cd]'); if (c) c.textContent = Math.max(0, Math.ceil(((+C().callSecs || 30) * 1000 - (Date.now() - e.callAt)) / 1000)); }
        if (e.status === 'in') {
          const left = A.mq.turnLeft(e), w = !A.mq.paused(e) && left <= (+C().warnMins || 1) * 6e4, t = document.querySelector('[data-mq-turn]');
          if (t && !A.mq.paused(e)) { t.classList.toggle('warn', w); t.lastElementChild.textContent = T('tLeft', { s: mmss(left) }); }
          document.querySelectorAll('[data-mq-myleft]').forEach((x) => { x.textContent = mmss(Math.max(0, left)); });
          if (w && warned !== e.id) { warned = e.id; A.toast(T('tWarn', { n: +C().warnMins || 1 }), { type: 'warn', long: true, key: 'mq-warn' }); }
        }
        if (e.status === 'wait') { const E = A.mq.estimate(d, e.id), p = document.querySelector('[data-mq-pos]'), t = document.querySelector('[data-mq-est]'); if (E && p) { p.textContent = E.pos; t.textContent = estTx(E); } }
      },
      onInput(ev) { if (ev.target.dataset.mq === 'text') { F.text = ev.target.value; keep(F); } if (ev.target.dataset.mqmynote) { myNoteSet(ev.target.dataset.mqmynote, ev.target.value); noteSt(A.mq.api() ? 'tlSaving' : 'tlSavedLocal'); } },
      onChange(ev) {
        const t = ev.target; if (!t.matches('[data-mqfile]')) return;
        const add = [...(t.files || [])], big = add.filter((f) => f.size > 10 * 1048576);
        add.filter((f) => f.size <= 10 * 1048576).slice(0, 3 - F.files.length).forEach((f) => F.files.push({ name: f.name, size: f.size, type: f.type }));
        if (big.length) A.toast(T('tBig', { s: big.map((f) => f.name).join(', ') }), 'warn');
        keep(F); return true;
      },
      onClick(b) {
        if (b.dataset.mqsk != null) { F.skill = b.dataset.mqsk; err = ''; keep(F); return true; }
        if (b.dataset.mqwant != null && !b.dataset.mqgo) { F.want = b.dataset.mqwant; keep(F); if (b.dataset.mqgo) setTimeout(() => { const t = document.getElementById('mq-text'); if (t) { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); t.focus({ preventScroll: true }); } }, 80); return true; }
        if (b.dataset.mqrm != null) { F.files.splice(+b.dataset.mqrm, 1); keep(F); return true; }
        if (b.dataset.mqk) {
          const [k, id] = b.dataset.mqk.split('|'), q = A.mq.read().asks.find((x) => x.id === id); if (!q) return;
          const c = A.mq.cur(q), done = () => A.rerenderView();
          if (k === 'edit') textDlg(T('kEdit'), c.text, false, T('kEditOk')).then((r) => { if (r && r.text.length >= 5) { A.mq.editAsk(id, r.text); A.toast(T('tEdited'), 'ok'); done(); } else if (r) A.toast(T('tShort'), 'warn'); });
          /* Chưa gửi được thì mở lại hộp với đúng chữ vừa gõ */
          const more = (v) => textDlg(T('kAdd'), v || '', true, T('kAddOk')).then((r) => { if (r && (r.text || r.files.length)) { A.mq.addTo(id, r.text, r.files); A.mq.sent().then((ok) => { if (ok) A.toast(T('tAdded'), 'ok'); else { A.toast(T('tNotSent2'), { type: 'warn', key: 'mq-notsent' }); more(r.text); } }); done(); } });
          if (k === 'add') more();
          if (k === 'more') {
            /* Chưa có gói Mentor trả phí: Hỏi thêm tính vào số câu hỏi thử */
            const trial = !A.mq.right().text, free = A.mq.freeLeft();
            if (trial && free <= 0) { A.dialog({ title: T('kMore'), cls: 'dlg-sm', html: `<p class="muted">${H('kMoreOut')}</p>`, ok: T('bShop'), cancel: T('fCancel') }).then((ok) => { if (ok) A.showShop('mentor'); }); return; }
            const ask2 = (v) => textDlg(T('kMore'), v || '', true, T('kMoreOk'), trial ? T('kMoreTrial', { n: free }) : '').then((r) => { if (r && r.text.length >= 5) { A.mq.followUp(id, r.text, r.files, trial); if (trial) A.mq.useFree(); A.mq.sent().then((ok) => { if (ok) A.toast(T('tMore'), 'ok'); else { if (trial) A.mq.backFree(); A.toast(T('tNotSent2'), { type: 'warn', key: 'mq-notsent' }); ask2(r.text); } }); done(); } else if (r) A.toast(T('tShort'), 'warn'); });
            ask2();
          }
          if (k === 'off') { const m = q.more && q.more.length ? q.more[q.more.length - 1] : null, tr = m && !m.answer ? m.trial : q.trial; A.dialog({ title: T('offTitle'), html: `<p class="muted">${H(m && !m.answer ? 'offMore' : 'offText')}${tr ? ' ' + H('offTrial') : ''}</p>`, ok: T('offOk'), cancel: T('offKeep'), cls: 'dlg-sm' }).then((ok) => { if (ok) { A.mq.withdraw(id); A.mq.sent().then((ok2) => A.toast(ok2 ? T('tOff') : T('tNotOff'), ok2 ? 'ok' : { type: 'warn' })); done(); } }); }
          return;
        }
        if (b.dataset.mqtab) { tlTab = b.dataset.mqtab; return true; }
        if (b.hasAttribute('data-mqtre')) { A.zaloGo(A.uiTx('mqLateZ'), [], '', { ask: A.uiTx('mqLateAsk'), end: A.uiTx('zmCheck') }); return; }
        if (b.dataset.mqhtab) { hTab = b.dataset.mqhtab; return true; }
        if (b.dataset.mqforce != null) { A.mq.setForce(b.dataset.mqforce); A.mq.read(); return true; }
        /* Nút Xếp hàng phòng này trên thẻ phòng: xếp hàng luôn vào phòng đó (câu hỏi không bắt buộc khi gặp Zoom) */
        if (b.dataset.mqgo) F.want = b.dataset.mqwant || '';
        const a = b.dataset.mqgo ? 'join' : b.dataset.mqa; if (!a) return;
        const d = A.mq.read(), e = A.mq.mine(d);
        if (a === 'offTry') { b.disabled = true; A.mq.thuLai(); setTimeout(() => { if (b.isConnected) b.disabled = false; }, 3000); return; }
        if (a === 'toAsks') { if (hTab === 'turn') { hTab = 'ask'; A.rerenderView(); } const s = document.querySelector('[data-tour-at="mq-asks"]'); if (s) scrollTo({ top: Math.max(0, scrollY + s.getBoundingClientRect().top - 84), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
        if (a === 'requeue') { const L = A.mq.lastMine(d); if (L) requeue(L); return; }
        if (a === 'shutgo' && e) { const r = b.dataset.room; A.mq.moveRoom(e.id, r); A.toast(T('tShutGo', { room: wantLabel(r) }), 'ok'); A.rerenderView(); return; }
        if (a === 'reask') { A.mentorAsk({ title: T('qxBtn') }).then(() => A.rerenderView()); return; }
        if (a === 'devCheck') { A.mq.devCheck().then(() => A.rerenderView()); return; }
        if (a === 'devAllow') { A.mq.devCheck().then(() => A.mq.devNoti()).then(() => A.rerenderView()); return; }
        if (a === 'devNoti') { A.mq.devNoti().then(() => A.rerenderView()); return; }
        if (A.auth && A.auth.guest && /^(qOpen|try|join|ask)$/.test(a)) { A.loginDlg('mentor'); return; }
        if (a === 'qOpen') { askOpen = true; A.rerenderView(); setTimeout(() => { const t = document.getElementById('mq-text'); if (t) t.focus(); }, 60); return; }
        if (a === 'cOff') { A.mq.consentSet(false); A.toast(T('cOffDone'), 'ok'); return true; }
        if (a === 'try') { A.mentorAsk({ title: T('bTry') }).then(() => A.rerenderView()); return; }
        if (a === 'join' || a === 'ask' || a === 'saveEdit') {
          err = check(a !== 'ask'); if (err) return true;
          if (a !== 'saveEdit' && !A.mq.consent()) { cErr = true; A.rerenderView(); setTimeout(consentNudge, 60); return; }
          cErr = false;
          const q = { skill: F.skill || T('skillAny'), text: F.text.trim() || T('noText'), files: F.files.slice(), want: F.want || '' };
          const clear = () => { F.skill = ''; F.text = ''; F.files = []; askOpen = false; keep(F); };
          if (a === 'saveEdit') { if (e) A.mq.edit(e.id, q); editing = false; A.toast(T('tSaved'), 'ok'); }
          else if (a === 'ask') { const trial = !A.mq.right().text; if (trial && A.mq.freeLeft() <= 0) { err = T('aFreeOut'); return true; } sendAsk(q, trial, T('tAsked', { next: A.mq.askTxt() })); }
          else { devFirst().then((ok) => (ok ? pendFirst() : false)).then((go) => { if (!go) { A.rerenderView(); return; } const r = A.mq.join(q); if (r.err) err = r.err; else { clear(); A.mq.sent().then((ok) => (ok ? A.toast(T('tQueued'), 'ok') : notSent(q))); } A.rerenderView(); if (!r.err) veDau(); }); return; }
          clear(); return true;
        }
        if (a === 'edit' && e) { F.skill = e.skill; F.text = noQ(e.text) ? '' : e.text; F.files = (e.files || []).slice(); editing = true; return true; }
        if (a === 'cancelEdit') { editing = false; F.skill = ''; F.text = ''; F.files = []; keep(F); err = ''; return true; }
        if (a === 'leave' && e) { A.dialog({ title: T('lvTitle'), html: `<p class="muted">${H('lvText')}</p>`, ok: T('lvOk'), cancel: T('stay'), cls: 'dlg-sm' }).then((ok) => { if (ok) { A.mq.leave(e.id); A.rerenderView(); } }); return; }
        if (a === 'enter' && e) {
          if (!A.mq.api()) { A.mq.enter(e.id); mic = true; cam = false; return true; } /* bản demo: khung gọi mô phỏng */
          /* Mọi máy (cả điện thoại) đều vào Zoom nhúng trong trang. Lỗi thì báo trong trang + Thử lại, lượt vẫn giữ.
             Không bao giờ mở link Zoom hay app Zoom ngoài: học viên không thấy ID, mật mã, link phòng */
          joining = true; zerr = ''; if (A.mq.engage) A.mq.engage(e.id); try { sessionStorage.setItem('itts-mq-auto', e.id); } catch (x) { /* bỏ qua */ } A.rerenderView();
          A.mq.ticket(e.id).then((t) => {
            joining = false;
            if (!t || !t.signature) { A.mq.engage(''); A.toast(T('tNoZoom'), { type: 'err', long: true, key: 'mq-zoom' }); A.rerenderView(); return; }
            /* Đang kết nối: chưa báo có mặt (đồng hồ lượt chưa chạy), báo máy chủ giữ lượt mời mỗi 8 giây để lượt không bị tính là lỡ
               trong lúc Zoom còn đang nối (trước đây lượt mời hết 20 giây giữa chừng, app rời Zoom, Zoom báo mã lỗi 3 = hủy vào phòng) */
            zmode = 'sdk'; zconn = true; zhost = document.createElement('div'); zhost.className = 'mq-zhost'; zhost.setAttribute('data-keep', ''); A.rerenderView(); zattach();
            clearInterval(zcHold); zcHold = setInterval(() => { if (zconn) A.mq.hold(e.id); else clearInterval(zcHold); }, 8000);
            const fail = (z) => { zreset(); A.mq.zoom.leave(); zerr = z.code ? T('tZoomCode', { code: z.code }) : '-'; A.toast(T('tZoomLink'), { type: 'err', long: true, key: 'mq-zoom' }); A.rerenderView(); };
            const onEnd = () => { const x = A.mq.mine(A.mq.read()); if (x && x.status === 'in') A.mq.end(x.id, 'self'); zreset(); A.rerenderView(); };
            const host0 = zhost;
            A.mq.zoom.join(zhost, t, A.mq.meName() + (t.code ? ' (' + t.code + ')' : ''), onEnd, (() => { const r = A.mq.rooms().find((x) => x.id === e.room) || {}, L = A.mq.liveBy(e.room); return { img: r.img || '', mentor: (L && L.by) || '' }; })()).then(() => {
              if (zhost !== host0) return;
              /* Zoom báo đã vào nhưng phải thấy khung hình thật trong trang (tối đa 10 giây) mới tính là vào phòng, mới chạy đồng hồ */
              let n = 0; clearInterval(zcTimer);
              const chk = () => {
                if (zhost !== host0) { clearInterval(zcTimer); return; }
                zattach();
                /* Đang ở phòng chờ Zoom (Mentor chưa cho vào): chưa có khung hình là đúng, không tính là lỗi; chờ được cho vào rồi mới tính vào phòng */
                { const u = A.mq.zoom.me(); if (u && (u.isHold || u.bHold)) { clearInterval(zcTimer); clearInterval(zcHold); zconn = false; A.rerenderView(); zattach(); admitted(e.id); return; } }
                if (A.mq.zoom.shown(zhost)) { clearInterval(zcTimer); clearInterval(zcHold); zconn = false; A.rerenderView(); zattach(); admitted(e.id); return; }
                if (++n > 20) { clearInterval(zcTimer); const z = { code: T('zNoVid'), reason: 'no video frame', kind: 'video', at: Date.now() }; try { localStorage.setItem('itts-mq-zerr', JSON.stringify(z)); console.warn('[Hỏi Mentor] Khung gọi video không hiện', z); } catch (x) { /* bỏ qua */ } fail(z); }
              };
              chk(); if (zconn) zcTimer = setInterval(chk, 500);
            })
              .catch((err) => {
                const z = A.mq.zoom.why(err); zreset(); A.mq.zoom.leave();
                /* Phòng Zoom chưa bắt đầu: giữ lượt để bấm Vào phòng lại khi Mentor mở phòng */
                if (z.kind === 'notStarted') { A.toast(T('tZoomWait'), { type: 'warn', long: true, key: 'mq-zoom' }); A.rerenderView(); return; }
                zerr = z.kind === 'video' ? T('zNoVid') : z.code ? T('tZoomCode', { code: z.code }) : '-'; A.toast(T('tZoomLink'), { type: 'err', long: true, key: 'mq-zoom' }); A.rerenderView();
              });
          }).catch(() => { joining = false; zerr = '-'; A.mq.engage(''); A.rerenderView(); });
          return true;
        }
        if (a === 'move' && e && !e.moved) {
          const opts = wantOpts(d).filter((o) => o.id !== (e.want || ''));
          A.dialog({ title: T('mvTitle'), cls: 'dlg-sm', cancel: T('mvKeep'), html: `<p class="muted">${H('mvText')}</p><div class="stack mq-moveopts">${opts.map((o) => `<button class="btn b-o" data-dlg="w:${esc(o.id)}">${esc(o.l)}${o.E ? ' · ' + (o.E.mins ? H('rWait', { n: o.E.mins }) : H('wNow')) : ''}</button>`).join('')}</div>` })
            .then((v) => { if (typeof v === 'string' && v.indexOf('w:') === 0) { A.mq.moveRoom(e.id, v.slice(2)); A.toast(T('tMoved', { room: wantLabel(v.slice(2)) }), 'ok'); A.rerenderView(); } });
          return;
        }

        if (a === 'mic') { mic = !mic; return true; }
        if (a === 'cam') { cam = !cam; return true; }
        if (a === 'end' && e) { A.dialog({ title: T('endTitle'), html: `<p class="muted">${H('endText')}</p>`, ok: T('endOk'), cancel: T('stay'), cls: 'dlg-sm' }).then((ok) => { if (ok) { A.mq.end(e.id, 'self'); A.mq.zoom.leave(); zreset(); A.rerenderView(); } }); return; }
        if (a === 'demoNext') {
          const busy = d.list.filter((x) => ['in', 'call'].includes(x.status) && !x.me).sort((x, y) => (x.inAt || x.callAt) - (y.inAt || y.callAt))[0], free = A.mq.rooms().find((r) => !d.list.some((x) => x.room === r.id && ['in', 'call'].includes(x.status)));
          const r = free ? free.id : busy ? busy.room : null; if (r) A.mq.finishRoom(r, true); else A.toast(T('demoBusy'), 'info');
          return true;
        }
        if (a === 'demoReset') { try { localStorage.removeItem(A.mq.KEY); } catch (x) { /* bỏ qua */ } A.mq.read(); return true; }
      }
    };
  };
})(window.App);
