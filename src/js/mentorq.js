/* Điều hành buổi qua Zoom: phần dữ liệu và luật chạy, dùng chung cho app học viên (trang #/hoi-mentor, src/js/views/mentor.js)
   và trang quản trị (mục Điều hành buổi, src/admin/admin.js).
   Cài đặt (khung giờ, phòng, mentor, thời lượng mỗi lượt, số lần gọi) ở A.MENTOR_ROOM (src/js/data/settings.js), sửa trong admin.

   Luật:
   - Trong khung giờ trực, học viên có gói Mentor (không giới hạn còn hạn, hoặc còn ngày) ghi câu hỏi rồi xếp hàng. Ai xếp trước vào trước.
   - Phòng trống thì mentor bấm Mời người kế tiếp (hoặc bật autoNext để tự mời). Người được mời có callSecs giây để bấm Vào phòng;
     không vào thì gọi lại, quá maxCalls lần thì bỏ qua người đó và mời người kế tiếp.
   - Mỗi lượt tối đa turnMins phút, có đồng hồ đếm. Hết giờ thì lượt tự kết thúc, phòng trống.
   - Mentor theo ngày: lượt vào phòng đầu tiên trong ngày trừ 1 ngày, các lượt sau cùng ngày không trừ. Mỗi lượt tối đa turnMins phút,
     hỏi tiếp thì xếp hàng lại; hết ngày là hết lượt. Mentor không giới hạn thì không trừ.
   - Hết khung giờ mà còn người chờ: câu hỏi của họ chuyển thành tin nhắn hỏi Mentor, mentor trả lời trong ca kế tiếp.
   - Ngoài giờ trực: nhắn câu hỏi cho Mentor.

   - Học viên thấy số người chờ và giờ chờ dự kiến của từng phòng. Mặc định "Phòng nào trống trước" (want = ''), hoặc chọn đích danh
     một phòng (want = mã phòng). Đang chờ thì đổi phòng được một lần (moved), đổi xong xếp lại cuối hàng.
   - Tên phòng và tên mentor lấy theo phòng Zoom (máy chủ đọc tên cuộc họp và tên chủ phòng); chưa nối Zoom thì chỉ hiện "Phòng 1, Phòng 2".
   - Cộng bù: trung tâm ghi nhận sai sót và cộng lại ngày cho học viên ở admin (d.cred: số ngày, lý do, người cộng, giờ); học viên thấy ở trang Hỏi Mentor.

   CHẠY THỬ CÓ MÁY CHỦ (Google Apps Script, scripts/apps-script/mentor.gs): admin điền địa chỉ /exec vào MENTOR_ROOM.api.
   Khi đó hàng chờ, câu hỏi, cộng bù nằm ở máy chủ (Sheet); app hỏi máy chủ 4 giây/lần khi ở trang Hỏi Mentor hoặc đang trong hàng,
   30 giây/lần ở trang khác; mọi thao tác gửi lên máy chủ (remote() bên dưới). Vào phòng dùng Zoom Meeting SDK (vé ký ở máy chủ).

   BẢN DEMO CHƯA CÓ MÁY CHỦ (api trống): hàng chờ nằm trong localStorage 'itts-mentor-q' của trình duyệt này; app và trang quản trị mở cùng trình duyệt
   thấy chung một hàng. Tài khoản mẫu có sẵn vài học viên mẫu đang chờ, mentor mẫu tự mời người kế tiếp để thử được trọn vòng.
   Khi có máy chủ (docs/07-dac-ta-mentor-zoom.md): thay load()/save() bằng bảng Supabase + Realtime, tick() chạy ở máy chủ (cron hoặc Edge Function),
   join() lấy chữ ký Zoom Meeting SDK từ API của máy chủ rồi nhúng phòng Zoom vào app. */
(function (A) {
  const KEY = 'itts-mentor-q', FORCE = 'itts-mq-force';
  const MIN = 6e4;
  const cfg = () => (A.mqCfg && A.mqCfg()) || A.MENTOR_ROOM || {}; /* trang quản trị đặt A.mqCfg để dùng bản đang sửa */
  const pad = (n) => String(n).padStart(2, '0');
  /* Giờ trực, ngày, giờ hiển thị đều theo giờ Việt Nam (UTC+7), không theo múi giờ của máy học viên */
  const VN = 7 * 36e5, vd = (t) => new Date(+t + VN);
  const vday = (t = Date.now()) => vd(t).toISOString().slice(0, 10);
  const today = () => vday(Date.now());
  const hm = (t) => { const d = vd(t); return pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()); };
  const at = (day, s) => { const [h, m] = String(s || '0:0').split(':').map((x) => +x || 0); return Date.parse(day + 'T00:00:00Z') - VN + (h * 60 + m) * MIN; };
  /* "15:09" hôm nay, "15:09 14/12" ngày khác: một kiểu ghi giờ cho app và admin */
  const WD = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  /* Chữ trên trang Hỏi Mentor (A.MENTOR_ROOM.text, sửa trong admin), {n} {s} {time}... điền sẵn. Thiếu dòng thì lấy chữ mặc định */
  const TX0 = Object.fromEntries((A.MQ_TEXT || []).map((x) => [x[0], x[2]]));
  const tx = (k, v) => { const T = cfg().text || {}, s = String((T[k] != null ? T[k] : TX0[k]) || ''); return v ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s; };
  /* "hôm nay" hoặc "Thứ 3, 16/12" theo giờ VN */
  const dayTxt = (t) => { if (vday(t) === today()) return tx('today'); const d = vd(t); return WD[d.getUTCDay()] + ', ' + pad(d.getUTCDate()) + '/' + pad(d.getUTCMonth() + 1); };
  const when = (t) => { if (!t) return ''; const d = vd(t); return hm(t) + (vday(t) === today() ? '' : ' ' + pad(d.getUTCDate()) + '/' + pad(d.getUTCMonth() + 1)); };
  const isDemo = () => (A.rule ? A.rule('demoAccount') !== false : !A.RULES || A.RULES.demoAccount !== false);
  /* Máy chủ chạy thử (Apps Script /exec) đã điền trong admin: hàng chờ nằm ở máy chủ, không dùng học viên mẫu */
  const url = () => { if (A.auth && A.auth.trial) return ''; /* dùng thử như học viên: Mentor mẫu tại chỗ, không nối máy chủ thật */ const u = String(cfg().api || '').trim(); return /^https:\/\/[^\s]+$/.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u + '/') ? u : ''; };
  let RS = {}; /* bản hàng chờ mới nhất lấy từ máy chủ */
  const SEQ = { n: 0, mut: 0 }; /* thứ tự gửi (ngoài RS vì RS có lúc được làm mới). Không so giờ máy chủ: Apps Script chạy trên nhiều máy, giờ lệch nhau có thể bỏ nhầm trạng thái mới */
  /* Chỉ chạy hàng chờ ở máy chủ khi máy chủ đã có mã Hỏi Mentor (mentor.gs): hỏi thử bằng GET action=mentor_ping (không ghi gì),
     trả về JSON có zoom và key (mentor.gs trả lời ping) mới dùng. Chỉ khi máy chủ TRẢ LỜI mà chưa có mentor.gs (Sheet đăng ký bản cũ) thì app mới chạy như bản demo ('no', 5 phút hỏi lại).
     Máy chủ chậm hay mất mạng là 'off', KHÔNG phải bản demo (anh báo 23/12/2026: học viên xếp hàng giữa mấy học viên mẫu, còn 2 lượt trước mình, trong khi Mentor thật thấy hàng chờ 0).
     'off': trang nói rõ chưa nối được, tự hỏi lại thưa dần (5 giây tới 1 phút, ở trang Hỏi Mentor tối đa 15 giây, lệch ngẫu nhiên để các máy không dồn cùng lúc), không bao giờ hiện hàng chờ giả hay nhận lượt chỉ nằm trên máy này. Bài kiểm: scripts/mentor-noi-test.js */
  const PROBE = { u: '', st: '', at: 0, run: 0, off: 0, gap: 5000 };
  const nhip = () => { const cap = /^#\/hoi-mentor/.test((A.loc && A.loc.hash) || '') || window.ITTS_ADMIN ? 15000 : 60000; return Math.min(cap, 5000 * Math.pow(2, Math.max(0, PROBE.off - 1))) * (0.8 + Math.random() * 0.4); };
  const probe = () => {
    const u = url(); if (!u) return;
    if (PROBE.u === u && (PROBE.st === 'ok' || PROBE.run || Date.now() - PROBE.at < (PROBE.st === 'off' ? PROBE.gap : 300000))) return;
    if (PROBE.u && PROBE.u !== u) RS = {}; /* đổi địa chỉ máy chủ: bỏ hàng chờ của máy chủ cũ */
    const lan = PROBE.n = (PROBE.n || 0) + 1, mine0 = () => PROBE.u === u && PROBE.n === lan;
    Object.assign(PROBE, { u, st: PROBE.u === u && PROBE.st === 'off' ? 'off' : 'wait', at: Date.now(), run: 1 }); /* đang 'off' thì hỏi lại ngầm, màn hình không nháy về màn chờ */
    const tell = () => subs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } });
    /* Quá 12 giây chưa trả lời: báo chưa nối được, nhưng vẫn nghe tiếp lần hỏi này (tối đa 25 giây), trả lời muộn vẫn dùng */
    setTimeout(() => { if (mine0() && PROBE.run && PROBE.st === 'wait') { PROBE.st = 'off'; RS.net = false; tell(); } }, 12000);
    const ac = window.AbortController ? new AbortController() : null, acT = ac ? setTimeout(() => ac.abort(), 25000) : 0;
    let tk = null; /* Cổng Mentor: token dùng thử máy chủ trả kèm ping (dòng gợi ý dưới khung đăng nhập) */
    /* ok: máy chủ có mentor.gs; no: máy chủ trả lời bình thường mà không có mentor.gs; off: lỗi mạng, quá giờ, Google báo lỗi (trang HTML), máy chủ báo bận */
    fetch(u + (u.includes('?') ? '&' : '?') + 'action=mentor_ping', ac ? { signal: ac.signal } : {}).then((r) => r.json()).then((j) => { if (j && typeof j.tok === 'string') tk = j.tok; return j && j.ok && 'zoom' in j && 'key' in j ? 'ok' : j && j.ok ? 'no' : 'off'; }).catch(() => 'off')
      .then((st) => { clearTimeout(acT); if (!mine0()) return; const da = PROBE.st === 'ok'; if (st === 'off' && !da) { PROBE.off++; PROBE.gap = nhip(); } else PROBE.off = 0; Object.assign(PROBE, { st: da ? 'ok' : st, at: Date.now(), run: 0 }); if (st === 'ok') { setTimeout(guiBu, 0); if (tk != null) RS.tok = tk; RS.net = true; setTimeout(() => poll(true), 0); } else if (st === 'off' && !da) RS.net = false; tell(); });
  };
  const thuLai = () => { if (PROBE.run || PROBE.st !== 'off') return; PROBE.off = 0; PROBE.at = 0; probe(); };
  /* Đã điền địa chỉ máy chủ là chạy theo máy chủ, kể cả lúc còn đang hỏi thử hay mất mạng: câu hỏi, lượt xếp hàng luôn được gửi đi, không lưu nhầm vào hàng chờ mẫu trên máy */
  const api = () => { const u = url(); if (!u) return ''; if (PROBE.u !== u || PROBE.st !== 'ok') { probe(); return PROBE.st === 'no' ? '' : u; } return u; };
  /* Trạng thái máy chủ: '' chưa điền, 'wait' đang hỏi, 'off' chưa nối được (chậm, mất mạng), 'no' máy chủ chưa có mã Hỏi Mentor, 'ok' đã nối */
  const srv = () => { const u = url(); if (!u) return ''; api(); return PROBE.u === u ? PROBE.st : 'wait'; };

  /* ---------- Lưu trữ ---------- */
  const blank = () => ({ day: today(), seq: 0, list: [], asks: [], hist: [], cred: [] });
  const load = () => {
    let d; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    if (!d || typeof d !== 'object' || !Array.isArray(d.list)) d = blank();
    d.asks = Array.isArray(d.asks) ? d.asks : []; d.hist = Array.isArray(d.hist) ? d.hist : []; d.cred = Array.isArray(d.cred) ? d.cred : [];
    if (d.day !== today()) { /* qua ngày mới: hàng chờ làm lại từ đầu, lượt của mình giữ vào lịch sử */
      d.list.filter((x) => x.me && ['done', 'skip', 'left'].includes(x.status)).forEach((x) => d.hist.push(x));
      d.list.filter((x) => ['wait', 'call'].includes(x.status)).forEach((x) => toAsk(d, x));
      d.list = []; d.day = today(); d.seeded = false; d.hist = d.hist.slice(-50); d.fresh = 1;
    }
    return d;
  };
  const save = (d) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* bộ nhớ đầy */ } };
  const nid = (d, p) => p + (++d.seq).toString(36) + Date.now().toString(36).slice(-3);
  const cur = (a) => (a.more && a.more.length ? a.more[a.more.length - 1] : a);
  const toAsk = (d, x) => { if (A.mq.noQ(x.text) && !(x.files || []).length) return; d.asks.push({ id: 'h' + x.id, me: x.me, name: x.name, skill: x.skill, text: x.text, files: x.files || [], ctx: x.ctx || null, at: Date.now(), from: 'queue', status: 'new' }); };

  /* ---------- Khung giờ ---------- */
  const slots = () => (cfg().slots || []).filter((s) => s && s.on !== false && s.from && s.to);
  const roomsAll = () => (cfg().rooms || []).filter((r) => r && r.on !== false);
  /* Có máy chủ: chỉ hiện các phòng máy chủ báo đã có phòng Zoom (ROOM_<mã> trong Script Properties), phòng chưa đặt thì ẩn với học viên. Chưa nối phòng nào thì không còn phòng, không ai vào trực hay xếp hàng được */
  const rooms = () => { const A0 = roomsAll(), R = api() && Array.isArray(RS.ready) ? RS.ready : null; if (!R) return A0; return A0.filter((r) => R.includes(r.id)); };
  const roomsOff = () => { const on = rooms().map((r) => r.id); return roomsAll().filter((r) => !on.includes(r.id)); };
  /* Tên mentor = tên phòng Zoom (máy chủ đọc tên cuộc họp: rooms[id].topic, vd. "Cô Lan - Viết, Nói"); chưa nối Zoom thì tên phòng trong admin ("Phòng 1") */
  const zr = (r) => (RS.rooms && r && RS.rooms[r.id]) || {};
  /* Tên phòng: tên admin đặt (Khung giờ & phòng Mentor), vd. Phòng 1. Tên Mentor đang trực hiện riêng (tên tự nhập khi bắt đầu ca). Chưa đặt tên thì lấy tên cuộc họp Zoom */

  const roomName = (r) => (r ? String(r.name || '').trim() || zr(r).topic || 'Phòng' : '');
  const mentorOf = (r) => ({ name: (r && liveBy(r.id) || {}).by || roomName(r) });
  const roomLabel = roomName;
  const dayOn = (t) => { const D = cfg().days; return !Array.isArray(D) || !D.length || D.map(Number).includes(vd(t).getUTCDay()); };
  /* Ca đang mở lúc t, ca kế tiếp (trong 7 ngày tới). Bản demo có nút xem như trong giờ / ngoài giờ (localStorage 'itts-mq-force', app và trang quản trị dùng chung) */
  const forced = () => { if (!isDemo() || api()) return ''; /* có máy chủ: nút xem thử đã ẩn, lựa chọn cũ còn lưu trên máy không được làm phòng hiện mở */ try { return localStorage.getItem(FORCE) || ''; } catch (e) { return ''; } };
  /* Khung giờ của một phòng (rooms[].slots nếu có, không thì các ca chung); chỉ dùng để ghi Trong giờ / Ngoài giờ */
  const own = (r) => (Array.isArray(r.slots) ? r.slots.filter((x) => x && x.on !== false && x.from && x.to) : []);
  /* Phòng mở khi có Mentor đang trực ở phòng đó (bấm Bắt đầu ca trực ở admin › Điều hành buổi), trong hay ngoài khung giờ đều được.
     Khung giờ chỉ để ghi "Trong giờ" / "Ngoài giờ". Mỗi phòng một Mentor: phòng đã có người trực thì Mentor khác chỉ vào phòng còn lại.
     Có máy chủ: phòng đang trực và tên người trực do máy chủ trả (res.live, res.liveBy). Bản demo: lưu tại chỗ. Quá 3 phút không có nhịp (khớp MQ_LIVE_MS trong mentor.gs) thì phòng tự tắt */
  const LIVE_MS = 3 * MIN;
  const lsGet = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  /* Cổng Mentor (mentor.html) dùng khóa lưu riêng để không lẫn với trang quản trị mở trên cùng máy */
  const PORTAL = window.ITTS_PORTAL === 'mentor', BYK = PORTAL ? 'itts-mp-by' : 'itts-mq-by', CIDK = PORTAL ? 'itts-mp-cid' : 'itts-mq-cid';
  const cid = () => { let v = lsGet(CIDK); if (!v) { v = 'm' + Math.random().toString(36).slice(2, 10); try { localStorage.setItem(CIDK, v); } catch (e) { /* bỏ qua */ } } return v; };
  const myName = () => lsGet(BYK) || 'Mentor';
  const localLive = (t = Date.now()) => { const L = load().live || {}, o = {}; Object.keys(L).forEach((id) => { const v = L[id]; if (v && typeof v === 'object' && t - v.at < LIVE_MS) o[id] = v; }); return o; };
  const liveIds = () => (api() ? (Array.isArray(RS.live) ? RS.live : []) : Object.keys(localLive()));
  const liveOn = (id) => liveIds().includes(id);
  const liveNow = () => rooms().filter((r) => liveOn(r.id)).map((r) => r.id);
  /* Ai đang trực phòng: { by, mine } */
  const liveBy = (id) => { if (!liveOn(id)) return null; const v = api() ? (RS.liveBy || {})[id] || {} : localLive()[id] || {}; return { by: teamName(id, v.by), mine: !!v.cid && v.cid === cid(), pause: +v.pause || 0, fix: !!v.fix }; };
  /* Tên chung chung "Mentor" (quản trị mở ca không ghi tên): hiện tên thầy được phân phòng này (MENTOR_ROOM.team) */
  function teamName(id, by) { by = String(by || '').trim(); if (by && !/^mentor$/i.test(by)) return by; const T = ((A.MENTOR_ROOM || {}).team || []).filter((m) => m && m.name && (m.rooms || []).map(String).includes(String(id))); return T.length === 1 ? T[0].name : by || 'Mentor'; }
  /* Có mặt trong phòng (để đồng hồ lượt chỉ chạy khi cả hai cùng trong phòng): học viên báo here (1 Zoom trong trang, 2 app Zoom);
     trang thầy báo đang mở Zoom vai chủ trì (ZK.room) và những lượt thấy trong Zoom (ZK.ids) */
  let ZX = ''; /* phòng Mentor đang trực mà Zoom mở lỗi: máy chủ báo cho học viên đang chờ */
  let HERE = '', ZK = { room: '', ids: [], tr: 0 }, ZCONN = '';
  /* Thời gian còn lại của lượt: máy chủ tính e.used (chỉ cộng khi cả hai trong phòng), e.run = đang chạy; bản demo tính từ lúc vào phòng */
  const turnLeft = (e) => { if (!e) return 0; const T = turnMs(); if (e.used != null && api()) return T - (+e.used || 0) - (e.run ? Math.max(0, Date.now() - (e._tk || e._rx || Date.now())) : 0); return e.inAt ? e.inAt + T - Date.now() : T; };
  const paused = (e) => !!(e && e.status === 'in' && api() && e.used != null && !e.run);
  let HB = ''; /* phòng trang Điều hành buổi đang trực: gửi kèm mỗi lần cập nhật để máy chủ biết Mentor còn trực */
  /* room = 'auto': Vào trực, máy chủ chọn phòng trống đầu tiên (Phòng 1 rồi Phòng 2…), trả về phòng đã vào */
  const setLive = (room, on) => {
    if (api()) { if (!on && HB === room) HB = ''; /* Kết thúc ca: thôi gửi nhịp ngay, không chờ máy chủ trả lời (nhịp gửi sau lúc bấm làm máy chủ bật lại phòng, F5 thì tự vào trực lại; anh báo 17/12/2026) */ } if (api()) return send('live', { room, on: on ? '1' : '', cid: cid(), by: myName() }).then((res) => { const ok = !!(res && res.ok), r = (res && res.room) || room; if (ok) HB = on ? r : HB === r ? '' : HB; return ok ? { ok, room: r } : { ok, error: (res && res.error) || '' }; });
    const d = load(); d.live = d.live || {};
    if (room === 'auto') { const L0 = d.live, fr = rooms().map((r) => r.id).find((id) => { const v0 = L0[id]; return !(v0 && typeof v0 === 'object' && Date.now() - v0.at < LIVE_MS && v0.cid !== cid()); }); if (!fr) return Promise.resolve({ ok: false, error: 'Các phòng đều đã có Mentor trực. Bạn thử lại sau nhé.' }); room = fr; }
    const v = d.live[room];
    if (on && v && typeof v === 'object' && Date.now() - v.at < LIVE_MS && v.cid !== cid()) return Promise.resolve({ ok: false, error: 'Phòng này đang có ' + (v.by || 'Mentor khác') + ' trực. Bạn chọn phòng còn lại nhé.' });
    if (on) d.live[room] = { at: Date.now(), by: myName(), cid: cid(), pause: v && v.cid === cid() ? +v.pause || 0 : 0 }; else delete d.live[room];
    HB = on ? room : HB === room ? '' : HB; save(d); subs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }); return Promise.resolve({ ok: true, room });
  };
  const liveBeat = () => { if (!HB || api()) return; const d = load(); d.live = d.live || {}; const v0 = d.live[HB]; d.live[HB] = { at: Date.now(), by: myName(), cid: cid(), pause: v0 && v0.cid === cid() ? +v0.pause || 0 : 0 }; save(d); };
  /* Giải lao (trước đây gọi là Ngưng nhận học viên) / Bắt đầu tự động nhận (on = true: ngưng). Bật lại thì mời ngay người kế tiếp */
  const setPause = (room, on) => {
    if (api()) return send('pause', { room, on: on ? '1' : '', cid: cid() }).then((res) => ({ ok: !!(res && res.ok), error: (res && res.error) || '' }));
    const d = load(), v = (d.live || {})[room]; if (!v) return Promise.resolve({ ok: false, error: 'Phòng này không do máy bạn trực.' });
    v.pause = on ? Date.now() : 0; if (!on) callNext(d, room); save(d); subs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }); return Promise.resolve({ ok: true });
  };
  const wins = (day) => slots().map((x) => ({ slot: x, start: at(day, x.from), end: at(day, x.to), rooms: rooms().filter((r) => !own(r).length).map((r) => r.id) }))
    .concat(...rooms().map((r) => own(r).map((x) => ({ slot: Object.assign({ name: r.name }, x), start: at(day, x.from), end: at(day, x.to), rooms: [r.id], special: true }))))
    .filter((w) => w.rooms.length && w.end > w.start);
  /* Đang trong khung giờ trực (chỉ để ghi trạng thái) */
  const hoursNow = (t = Date.now()) => { const day = vday(t); const W = dayOn(t) ? wins(day).filter((w) => t >= w.start && t < w.end) : []; return W.length ? { slot: W[0].slot, end: Math.max(...W.map((w) => w.end)) } : null; };
  const roomOpen = (r) => { if (!r || cfg().on === false) return false; const f = forced(); if (f === 'closed') return false; if (f === 'open') return true; return liveOn(r.id); };
  const nowSlot = (t = Date.now()) => {
    if (cfg().on === false) return null;
    const f = forced(); if (f === 'closed') return null;
    const day = vday(t), Hh = hoursNow(t);
    if (f === 'open') { const s0 = (Hh && Hh.slot) || slots()[0] || { name: 'Ca trực', from: '00:00', to: '23:59' }; return { slot: s0, start: t - 30 * MIN, end: Math.max(t + 2 * 60 * MIN, at(day, '23:59')), forced: true, rooms: rooms().map((r) => r.id), inHours: !!Hh }; }
    const LV = liveNow();
    return LV.length ? { slot: Hh ? Hh.slot : { name: '' }, start: t, end: Hh ? Hh.end : t + 60 * MIN, rooms: LV, inHours: !!Hh } : null;
  };
  const nextSlot = (t = Date.now()) => {
    for (let i = 0; i < 8; i++) {
      const day = vday(t + i * 864e5);
      if (!dayOn(at(day, '12:00'))) continue;
      const s = wins(day).sort((a, b) => a.start - b.start).find((x) => x.start > t);
      if (s) return s;
    }
    return null;
  };
  /* "09:00–12:00, 15:00–20:00" (+ giờ riêng của phòng nếu có) */
  /* "từ 15:00 hôm nay": ca kế tiếp, dùng trong lời "Mentor trả lời ..." */
  /* Câu nhắn hỏi được hứa trả lời trong ca đang trực lúc gửi, hoặc ca kế tiếp (chữ aWhen, how5). Ca đó hết 30 phút mà chưa có trả lời là trễ */
  const caHen = (at) => { const H = hoursNow(at); return H && H.end - at >= 30 * MIN ? H : null; }; /* gửi lúc ca còn dưới 30 phút thì hẹn sang ca sau */
  const askTxt = (at = Date.now()) => { const H = cfg().on !== false && forced() !== 'closed' && caHen(at); return H && H.end > Date.now() ? tx('nextNow', { time: hm(H.end) }) : nextTxt(); }; /* lời hẹn trả lời câu nhắn hỏi, khớp askLate */
  const askLate = (a) => { if (!a || a.status !== 'new') return false; const at = +(((a.more || []).slice(-1)[0] || {}).at || a.at) || 0, S = at && (caHen(at) || nextSlot(at)); return !!(S && +S.end && Date.now() > +S.end + 18e5); };
  const nextTxt = () => { const N = nextSlot(); return N ? tx('nextAt', { time: hm(N.start), day: dayTxt(N.start) }) : tx('nextNone'); };
  const todaySlots = () => slots().map((s) => s.from + '–' + s.to).concat(rooms().filter((r) => own(r).length).map((r) => (r.name || 'Phòng') + ' ' + own(r).map((x) => x.from + '–' + x.to).join(', ')));

  /* ---------- Quyền dùng: Mentor không giới hạn còn hạn, hoặc còn ngày Mentor ---------- */
  const right = () => {
    if (!A.mentor) return { ok: false };
    /* ok: được xếp hàng gặp Zoom (Mentor không giới hạn còn hạn, hoặc còn ngày kể cả ngày quà).
       text: nhắn hỏi Mentor không giới hạn (chỉ khi có gói Mentor trả phí còn hạn; ngày quà Trọn bộ chỉ dùng gặp Zoom).
       gift: chỉ còn ngày quà. Chưa có gói: nhắn hỏi theo số câu thử (freeAsks) */
    const M = A.mentor(), unl = !!(M.unl && M.uLeft > 0), app = !A.appActive || A.appActive(); /* ngày Mentor chỉ dùng khi gói app còn hạn (anh 28/12/2026); hết hạn app thì ngày còn đó, gia hạn là dùng tiếp (cho) */
    return { ok: unl || (app && M.left > 0), text: unl || (app && M.paidLeft > 0), gift: !unl && M.paidLeft <= 0 && M.gLeft > 0, cho: !unl && !app && M.left > 0, unl, left: M.left, pend: M.pend, M };
  };
  /* Đồng ý gửi dữ liệu cho Mentor (luật BVDLCN, anh đồng ý 18/12/2026): tích một lần, lưu kèm thời điểm. Chưa đồng ý thì không gửi tên lên máy chủ */
  const CONSENT = 'itts-mq-consent';
  const CONSENT_V = 2; /* đổi câu chữ đồng ý về nội dung thì tăng số này để hỏi lại. 2 (23/12/2026): thêm mục tiêu, ngày thi */
  const consentGet = () => { try { const v = JSON.parse(localStorage.getItem(CONSENT) || 'null'); return v && (v.v || 1) >= CONSENT_V ? v : null; } catch (e) { return null; } };
  const consent = () => !!consentGet();
  const consentSet = (v) => { try { if (v) localStorage.setItem(CONSENT, JSON.stringify({ at: Date.now(), v: CONSENT_V })); else localStorage.removeItem(CONSENT); } catch (e) { /* bỏ qua */ } };
  const meName = () => { const p = (A.store && A.store.get().profile) || {}; return p.fullName || p.name || 'Bạn'; };

  /* ---------- Ước tính giờ vào phòng ----------
     Mỗi phòng rảnh lúc nào (người đang trong phòng hết lượt, người đang được gọi vào rồi hết lượt), rồi xếp lần lượt
     những người đứng trước vào phòng rảnh sớm nhất. */
  const turnMs = () => Math.max(1, +cfg().turnMins || 5) * MIN;
  /* Mỗi người chờ chỉ vào được phòng mình chọn (want), hoặc phòng nào rảnh sớm nhất nếu chọn "Phòng nào trống trước".
     want: phòng của người mới định xếp (khi chưa có id), '' = phòng nào trống trước. pos: thứ tự trong những người cùng lối vào. */
  /* Người chọn đích danh một phòng mà phòng đó đang đóng (hết giờ riêng, tắt) thì vào phòng nào trống trước */
  const fits = (e, r) => !e.want || e.want === r.id || !roomOpen(rooms().find((x) => x.id === e.want));
  const estimate = (d, id, want) => {
    const R0 = rooms(), op = R0.filter((r) => roomOpen(r)), R = op.length ? op : R0; if (!R.length) return null;
    const now = Date.now(), T = turnMs();
    const free = R.map((r) => { const x = d.list.find((e) => e.room === r.id && ['in', 'call'].includes(e.status)); return !x ? now : x.status === 'in' ? Math.max(now, now + turnLeft(x)) : now + T; });
    const wait = d.list.filter((e) => e.status === 'wait').sort((a, b) => a.at - b.at);
    const pick = (e) => { let k = -1; R.forEach((r, i) => { if (fits(e, r) && (k < 0 || free[i] < free[k])) k = i; }); return k < 0 ? 0 : k; };
    const done = [];
    const out = (k) => { const n = done.filter((x) => fits(x, R[k])).length; return { start: free[k], mins: Math.max(0, Math.ceil((free[k] - now) / MIN)), pos: n + 1, ahead: n, room: R[k].id }; };
    for (const e of wait) {
      const k = pick(e);
      if (e.id === id) return out(k);
      done.push(e); free[k] += T;
    }
    return out(pick({ want: want || '' }));
  };
  /* Phòng học viên chọn vừa hết ca mà mình còn đang chờ: báo rõ, đổi phòng không mất chỗ */
  const shut = (e) => !!(e && e.status === 'wait' && e.want && !roomOpen(rooms().find((x) => x.id === e.want)));
  /* Nhận lượt cuối: giờ hết khung trực hôm nay (đang trong khung, hoặc vừa hết khung mà thầy còn trực nốt) */
  const hoursEnd = (t = Date.now()) => { const H = hoursNow(t); return H ? H.end : 0; }; /* ngoài khung giờ mà Mentor còn trực: không giới hạn lượt cuối */
  const cutAt = (t = Date.now()) => { const end = hoursEnd(t); return end ? end - Math.max(0, cfg().lastMins == null ? +cfg().turnMins || 5 : +cfg().lastMins) * MIN : 0; };
  /* Người mới còn vào hàng chờ được không. Có máy chủ thì theo máy chủ (giữ chỗ cho người bị từ chối trước); bản demo thì tự tính.
     Trả về null nếu được, { next } nếu ca sắp hết và hàng đã đủ người kịp gặp */
  const late = (want) => {
    if (forced() === 'open') return null;
    if (api()) { const L = RS.lj; return L && L.ok === false ? { next: nextTxt() } : null; }
    const cut = cutAt(); if (!cut) return null;
    const E = estimate(load(), null, want); return E && E.start > cut ? { next: nextTxt() } : null;
  };
  /* Người đang trong hàng mà dự kiến tới lượt sau giờ nhận lượt cuối: báo sớm */
  const lateMine = (d, e) => { const cut = cutAt(); if (!cut || !e || e.status !== 'wait' || forced() === 'open') return false; const E = estimate(d, e.id); return !!(E && E.start > cut); };
  /* Số người đang chờ và giờ chờ dự kiến của từng phòng (cho học viên chọn phòng) */
  const roomStats = (d) => rooms().map((r) => { const E = estimate(d, null, r.id); return { r, open: roomOpen(r), wait: d.list.filter((e) => e.status === 'wait' && e.want === r.id).length, mins: E ? E.mins : 0 }; });

  const breakMs = () => Math.max(5, Math.min(600, +cfg().breakSecs || 30)) * 1000;
  /* ---------- Hành động ---------- */
  const callNext = (d, roomId) => {
    const r = rooms().find((x) => x.id === roomId); if (!r || !roomOpen(r)) return null;
    const lv = api() ? null : (d.live || {})[roomId]; if (lv && +lv.pause) { if (Date.now() - lv.pause < breakMs()) return null; lv.pause = 0; } /* bản demo: thầy đang tạm nghỉ, hết breakSecs giây thì tự nhận lại */
    if (d.list.some((e) => e.room === roomId && ['in', 'call'].includes(e.status))) return null;
    const e = d.list.filter((x) => x.status === 'wait' && fits(x, r)).sort((a, b) => a.at - b.at)[0]; if (!e) return null;
    e.status = 'call'; e.room = roomId; e.calls = (e.calls || 0) + 1; e.callAt = Date.now();
    return e;
  };
  const finish = (d, e, why) => { e.status = 'done'; e.endAt = Date.now(); e.endWhy = why || ''; };
  /* Chạy luật theo thời gian: hết giờ gọi, hết giờ lượt, hết ca. auto: tự mời người kế tiếp khi phòng trống (mentor mẫu ở bản demo, hoặc cài đặt autoNext). */
  const tick = (d, auto) => {
    const now = Date.now(), C = cfg(), T = turnMs(), callMs = Math.max(10, +C.callSecs || 30) * 1000, maxCalls = Math.max(1, +C.maxCalls || 2);
    let ch = false;
    d.list.forEach((e) => {
      if (e.status === 'call' && now - e.callAt >= callMs) {
        ch = true;
        if (e.calls >= maxCalls) { e.status = 'skip'; e.endAt = now; e.endWhy = 'nocall'; }
        else { e.calls += 1; e.callAt = now; e.ackAt = 0; }
      }
      if (e.status === 'call' && e.fake && now - e.callAt > 4000) { e.status = 'in'; e.inAt = now; ch = true; }
      if (e.status === 'in' && now - e.inAt >= T) { finish(d, e, 'time'); ch = true; }
    });
    if (!nowSlot(now)) { /* hết ca: người còn chờ chuyển sang tin nhắn hỏi Mentor */
      d.list.filter((e) => e.status === 'wait' || e.status === 'call').forEach((e) => { e.status = 'left'; e.endAt = now; e.endWhy = 'closed'; toAsk(d, e); ch = true; });
    } else if (auto || C.autoNext) rooms().forEach((r) => { if (callNext(d, r.id)) ch = true; });
    return ch;
  };
  /* Học viên mẫu của bản demo: mỗi ngày (lúc đang trong ca) có 2 người trong phòng và vài người đang chờ */
  const FAKE = [
    ['Trần Bảo Ngọc', 'Viết', 'Task 1 thư phàn nàn: mở thư thế nào cho đúng giọng trang trọng?'],
    ['Lê Quốc Huy', 'Nghe', 'Part 3 em hay sai câu suy luận ý người nói, có mẹo nghe không ạ?'],
    ['Phạm Thu Hà', 'Nói', 'Part 2 em hết ý sau 1 phút, nhờ thầy cô gợi ý cách kéo dài.'],
    ['Võ Minh Khang', 'Ngữ pháp, từ vựng', 'Câu điều kiện loại 2 và 3 khác nhau thế nào khi viết thư?'],
    ['Đỗ Gia Linh', 'Đọc', 'Bài đọc 4 em làm không kịp giờ, nên đọc câu hỏi trước hay đọc bài trước?']
  ];
  const seed = (d) => {
    if (d.seeded || !isDemo() || api() || !nowSlot()) return false;
    d.seeded = true;
    const now = Date.now(), R = rooms();
    FAKE.forEach((f, i) => {
      const e = { id: nid(d, 'q'), fake: true, name: f[0], skill: f[1], text: f[2], files: i === 0 ? [{ name: 'task1-bai-viet.jpg', size: 182000 }] : [], kind: 'live', status: 'wait', want: i === 3 && R[0] ? R[0].id : '', at: now - (40 - i * 6) * MIN, calls: 0 };
      if (i < R.length) { e.status = 'in'; e.room = R[i].id; e.calls = 1; e.callAt = now - Math.max(1, Math.round((+cfg().turnMins || 5) * (0.3 + 0.25 * i))) * MIN; /* đang giữa lượt, theo độ dài lượt trong admin */ e.inAt = e.callAt + 20000; }
      /* Hồ sơ học tập mẫu, và một lượt trước có ghi chú để thử bảng hồ sơ học viên ở trang Điều hành */
      e.prof = { course: ['VSTEP B1', 'VSTEP B2', 'VSTEP B1', 'Pre-VSTEP', 'VSTEP B2'][i], prog: [46, 72, 18, 55, 63][i], last: ['Bài 9: Letters of complaint', 'Bài 14: Listening Part 3', 'Bài 4: Speaking Part 2', 'Bài 11: Conditionals', 'Bài 16: Reading speed'][i], tests: i === 3 ? [] : [['Reading mini test 2 (có bấm giờ)', 'reading', 1], ['Listening mini test 2 (có bấm giờ)', 'listening', 2], ['Thi thử · Đề thi thử số 1 (Nghe + Đọc)', 'mock', 4]].slice(0, i === 2 ? 1 : 3).map((x, j) => ({ n: x[0], k: x[1], s: [[7.5, 6.5, 6], [8.5, 8, 7], [5, 5.5, 4.5], [], [7, 6.5, 6]][i][j], d: new Date(now - x[2] * 1440 * MIN).toISOString().slice(0, 10) })), odds: ['B1 68%', 'B2 54%', 'B1 41%', 'A2 80%', 'B2 61%'][i], weak: [['Viết thư 58%'], ['Suy luận ý người nói 52%'], ['Nói Part 2 60%'], [], ['Tìm ý chính 64%']][i], streak: [12, 5, 2, 30, 8][i] };
      d.list.push(e);
      if (i < 2) d.hist.push({ id: nid(d, 'q'), fake: true, name: f[0], skill: f[1], text: i ? 'Part 3 em nghe không kịp, nên ghi chú thế nào ạ?' : 'Thư phàn nàn nên mở bài thế nào?', files: [], kind: 'live', status: 'done', room: R[0] ? R[0].id : 'p1', at: now - 3 * 1440 * MIN, inAt: now - 3 * 1440 * MIN, endAt: now - 3 * 1440 * MIN + 5 * MIN, rate: i ? 3 : 4, tags: i ? ['Cần luyện thêm'] : ['Tiến bộ'], note: i ? 'Ghi chú chưa có hệ thống, đã gợi ý ghi từ khóa theo cột.' : 'Đã nắm cấu trúc thư, còn sai giọng trang trọng ở câu kết.', tip: i ? 'Luyện 2 bài Part 3 mỗi ngày, ghi từ khóa.' : 'Ôn mẫu câu kết thư trang trọng.', docs: [], noteBy: 'Mentor mẫu' });
    });
    if (!d.asks.some((a) => a.demo)) {
      d.asks.push({ id: nid(d, 'a'), demo: true, name: 'Nguyễn Hoài An', skill: 'Viết', text: 'Viết thư xin lỗi thì nên dùng "I apologise for" hay "I am sorry for" ạ?', files: [], at: now - 20 * 60 * MIN, from: 'text', status: 'new' });
      /* Câu hỏi mẫu của chính học viên, gửi từ nút Hỏi Mentor câu này trong bài, đã có Mentor trả lời */
      const S2 = A.sessionsOf && A.MAIN_COURSE ? (A.sessionsOf(A.MAIN_COURSE) || [])[1] : null;
      if (S2 && S2.parts && S2.parts[1]) d.asks.push({ id: nid(d, 'a'), demo: true, me: true, name: meName(), skill: 'Ngữ pháp, từ vựng', text: 'Vì sao đáp án này đúng mà phương án kia sai ạ?', files: [], ctx: { where: `Bài ${S2.no} · Phần 2 (${S2.parts[1].name}) · Hoạt động 3` }, at: now - 26 * 60 * MIN, from: 'lesson', status: 'ans', seen: true, answer: 'Câu này hỏi thói quen ở hiện tại nên dùng hiện tại đơn. Phương án kia là hiện tại tiếp diễn, chỉ dùng cho việc đang diễn ra lúc nói. Em để ý các từ chỉ tần suất như usually, often nhé.', ansBy: 'Mentor', ansAt: now - 22 * 60 * MIN });
    }
    return true;
  };
  const mine = (d) => d.list.filter((e) => e.me && ['wait', 'call', 'in'].includes(e.status)).sort((a, b) => b.at - a.at)[0] || null;
  const lastMine = (d) => d.list.filter((e) => e.me).sort((a, b) => b.at - a.at)[0] || null;

  /* Đọc hàng chờ đã chạy luật (mỗi lần vẽ, mỗi giây) */
  const read = (auto) => {
    if (api()) { const d = RS.state || (RS.state = rload()); optTick(d); return d; }
    const d = load(); const a = seed(d), b = tick(d, auto == null ? isDemo() : auto); if (a || b || d.fresh) { delete d.fresh; save(d); } return d;
  };
  /* Hết giờ bấm Vào phòng (anh báo 17/12/2026: đồng hồ về 0 rồi đứng im, chuông còn kêu thêm một lúc): máy chủ chỉ chuyển lần gọi khi có lượt hỏi kế tiếp,
     Apps Script trả lời mất vài giây. Trang tự chuyển ngay theo đúng luật của máy chủ (lần gọi kế tiếp, hoặc hết lần gọi thì lượt chuyển cho người sau)
     và hỏi máy chủ ngay; bản máy chủ trả về thay vào như thường. Giờ gọi đã quy về đồng hồ máy này (apply, RS.skew) nên hai bên khớp nhau */
  const OPT = {}, PINC = {};
  const optTick = (d) => {
    const now = Date.now(), C = cfg(), callMs = Math.max(10, +C.callSecs || 30) * 1000, maxCalls = Math.max(1, +C.maxCalls || 2);
    (d.list || []).forEach((e) => {
      while (e.status === 'call' && e.callAt && now - e.callAt >= callMs) {
      /* Giờ gọi kế tiếp tính từ giờ gọi trước (không lấy giờ hiện tại): phản hồi cũ của máy chủ đến sau vẫn ra đúng cùng kết quả, đồng hồ không chạy lại từ đầu */
      const k = e.id + ':' + (e.calls || 1);
      if ((e.calls || 1) >= maxCalls) { e.status = 'skip'; e.endAt = e.callAt + callMs; e.endWhy = 'nocall'; } else { e.calls = (e.calls || 1) + 1; e.callAt += callMs; e.ackAt = 0; if (PINC[e.id + ':' + e.calls] == null) PINC[e.id + ':' + e.calls] = e.callAt; }
      e._opt = 1; if (!OPT[k]) { OPT[k] = 1; RS.want = true; setTimeout(() => poll(true), 0); }
      }
    });
  };
  /* Có máy chủ: đổi ngay trên bản đang có (để màn hình phản hồi tức thì), rồi gửi lên máy chủ; máy chủ trả bản chuẩn thay vào */
  const mut = (fn) => { const d = read(); const r = fn(d); if (!api()) save(d); return r; };

  /* ---------- Máy chủ chạy thử (Apps Script) ---------- */
  const ADM = !!window.ITTS_ADMIN, UID = 'itts-mq-uid', RKEY = 'itts-mq-remote', AKEY = PORTAL ? 'itts-mp-key' : 'itts-mq-key';
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ''; if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } return ''; };
  /* Mã ngẫu nhiên của trình duyệt này (máy chủ chỉ lưu bản băm): học viên chỉ xem, sửa được câu hỏi và lượt của chính mình */
  const uid = () => { let u = ls(UID); if (u.length < 16) { const b = new Uint8Array(16); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(b) : b.forEach((x, i) => { b[i] = Math.random() * 256; }); u = [...b].map((x) => x.toString(16).padStart(2, '0')).join(''); ls(UID, u); } return u; };
  const rload = () => { let v = null; if (!ADM) try { v = JSON.parse(ls(RKEY) || 'null'); } catch (e) { v = null; } const d = blank(); if (v && v.api === api() && Array.isArray(v.list)) { Object.assign(d, v); RS.rooms = v.rooms || {}; if (Array.isArray(v.ready)) RS.ready = v.ready; } return d; };
  const adapt = (st) => ({ day: st.day || today(), seq: 0, list: st.list || [], asks: st.asks || [], hist: st.hist || [], cred: st.cred || [] });
  const subs = [];
  const apply = (res) => {
    /* Giờ máy chủ (res.now) khác giờ máy này: quy giờ gọi về đồng hồ máy này để đồng hồ đếm ngược khớp hạn của máy chủ */
    /* Anh báo 17/12/2026 "giây nhảy loạn xạ, lên xuống": độ lệch tính lại ở mỗi phản hồi dao động theo thời gian Apps Script xử lý, nên giờ gọi xê dịch vài giây mỗi lần.
       Nay chỉ lấy độ lệch từ phản hồi nhanh nhất (sai số nhỏ nhất), và giữ cố định giờ gọi của mỗi lần gọi (PINC): đổi dưới 5 giây là sai số, bỏ qua;
       đổi từ 5 giây trở lên mới là máy chủ thật sự gia hạn (học viên đang vào phòng, phòng chờ Zoom) */
    { const rx = Date.now(), rtt = res._t0 ? rx - res._t0 : 1e9;
      if (res.now && res._t0 && (RS.rtt == null || rtt <= RS.rtt * 1.2 + 80 || rx - (RS.rttAt || 0) > 6e5)) { RS.rtt = RS.rtt == null ? rtt : Math.min(rtt, RS.rtt * 1.2 + 80); RS.rttAt = rx; RS.skew = res.now - (res._t0 + rx) / 2; }
      const sk = RS.skew || 0;
      ((res.state || {}).list || []).forEach((e) => { e._rx = rx; if (e.tick) e._tk = e.tick - sk; /* mốc máy chủ cộng e.used lần cuối, quy về đồng hồ máy này: học viên và Mentor đếm từ cùng một mốc */ if (e.ackAt) e.ackAt -= sk; if (e.sGone) e.sGone -= sk; /* lúc máy chủ thấy học viên vắng: quy về đồng hồ máy này (Cổng Mentor tính 30 giây vắng, kể cả sau F5) */ if (e.callAt) { e.callAt -= sk; if (e.status === 'call') { const k = e.id + ':' + (e.calls || 1), p = PINC[k]; if (p != null && (Math.abs(e.callAt - p) < 5000 || (!ADM && e.callAt > p && !dangVao(e)))) e.callAt = p; else PINC[k] = e.callAt; /* học viên: trong một lần gọi đồng hồ chỉ đếm xuống, trừ khi chính máy này đang vào phòng (máy chủ gia hạn) */ } } }); }
    RS.state = adapt(res.state); if (res.rooms) RS.rooms = res.rooms; if ('zoomReady' in res) RS.zoom = res.zoomReady; if (Array.isArray(res.ready)) RS.ready = res.ready; RS.open = res.open; if ('ban' in res) RS.ban = res.ban; RS.at = Date.now(); RS.at0 = RS.at0 || RS.at; RS.net = true;
    if (!ADM) ls(RKEY, JSON.stringify(Object.assign({ api: api(), rooms: RS.rooms, ready: RS.ready }, RS.state)));
    entCheck();
    subs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } });
  };
  /* Máy chủ tự kiểm quyền dùng Mentor khi đang bán thật: không còn gói, hết câu hỏi thử, chưa nhận ra tài khoản */
  const LOI_GOI = { goi: 'srvGoi', thu: 'srvThu', tk: 'srvTk' };
  const send = (act, p) => {
    const u = act === 'ping' ? url() : api(); if (!u) return Promise.resolve(null); /* ping dùng để kiểm tra nên gửi cả khi máy chủ chưa sẵn sàng */
    const body = new URLSearchParams(Object.assign({ action: 'mentor_' + act }, ADM ? Object.assign({ key: ls(AKEY) }, HB ? Object.assign({ live: HB, cid: cid(), by: myName() }, ZX === HB ? { zx: '1' } : {}) : {}, HB && ZK.room === HB ? Object.assign({ zk: ZK.room, zin: ZK.ids.join(',') }, ZK.tr ? { zr: '1' } : {}) : {}) : Object.assign({ uid: uid(), name: consent() ? meName() : '' }, consent() && (act === 'join' || act === 'ask') ? { cAt: consentGet().at, cv: consentGet().v || 1 } : {}, HERE ? { here: HERE } : {}, /^(join|ask|followup|ticket|enter)$/.test(act) && A.tk && A.tk.kem ? A.tk.kem() : {})));
    Object.keys(p || {}).forEach((k) => { const v = p[k]; if (v != null) body.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v)); });
    /* Thứ tự trả lời (anh báo 17/12/2026: bấm Xong lượt, tạm nghỉ mà app lại báo học viên vào phòng): lượt hỏi trạng thái gửi TRƯỚC một thao tác
       (xong lượt, mời, bỏ…) có thể về SAU, mang trạng thái cũ đè lên. Ghi số thứ tự từng lần gửi; trạng thái của lần gửi cũ hơn thao tác cuối thì bỏ qua */
    const seq = ++SEQ.n, rd = /^(state|admin|ping|ticket|host|me|team|hold|myhist|mynote)$/.test(act);
    if (!rd) SEQ.mut = seq;
    RS.busy = (RS.busy || 0) + 1;
    /* Mạng treo: bỏ sau 20 giây (trả null như mất mạng) để nút đang xoay mở khóa và chỗ gọi báo chưa gửi được */
    const ac = window.AbortController ? new AbortController() : null, acT = ac ? setTimeout(() => ac.abort(), 20000) : 0;
    const t0 = Date.now();
    const pr = fetch(u, { method: 'POST', body, signal: ac ? ac.signal : undefined }).then((r) => r.json()).then((res) => {
      if (res && typeof res === 'object') Object.defineProperty(res, '_t0', { value: t0, enumerable: false });
      /* Phản hồi cũ (gửi trước thao tác cuối): bỏ cả gói, không ghi trạng thái, phòng, tạm nghỉ; hỏi lại ngay */
      if (res && res.state && seq < SEQ.mut) { RS.busy = Math.max(0, (RS.busy || 0) - 1); RS.lastPoll = Date.now(); RS.want = true; return res; }
      RS.busy--; RS.lastPoll = Date.now();
      if (res && 'zoom' in res && !res.state) RS.zoom = !!res.zoom;
      if (res && Array.isArray(res.ready)) RS.ready = res.ready;
      if (res && Array.isArray(res.live)) RS.live = res.live;
      if (res && res.liveBy) RS.liveBy = res.liveBy;
      if (res && res.lj) { const was = RS.lj; RS.lj = res.lj; if (was && was.ok === false && res.lj.ok && res.lj.was && !ADM) { const t = tx('lateOk'); if (A.toast) A.toast(t, { type: 'ok', long: true, key: 'mq-late' }); clip(CHIME); } }
      if (act === 'ping' && res && res.ok && 'zoom' in res && 'key' in res && PROBE.st !== 'ok') { Object.assign(PROBE, { u, st: 'ok', at: Date.now(), run: 0 }); Object.assign(RS, { zoom: !!res.zoom, net: true }); subs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }); }
      else if (act === 'ping' && PROBE.st !== 'ok') Object.assign(PROBE, { u, st: res && res.ok ? 'no' : 'off', at: Date.now() });
      else if (res && res.state && PROBE.st !== 'ok') Object.assign(PROBE, { u, st: 'ok', at: Date.now() }); /* câu hỏi gửi lúc đang dò mà máy chủ đã nhận: coi như đã nối */
      if (act === 'ping' && res && res.ok) RS.tok = typeof res.tok === 'string' ? res.tok : ''; /* Cổng Mentor: token dùng thử (máy chủ cũ không trả thì coi như không có) */
      if (res && res.state) apply(res);
      if (res && res.ok === false && res.error === 'key' && PORTAL && A.mq.onLocked) { HB = ''; try { A.mq.onLocked(); } catch (er) { /* bỏ qua */ } return res; } /* Cổng Mentor: tài khoản bị khóa hoặc đổi mã giữa ca, admin.js rời Zoom và đưa về màn đăng nhập */
      if (res && res.ok === false) { RS.err = res.error; if (!ADM && LOI_GOI[res.error] && A.toast) A.toast(tx(LOI_GOI[res.error]), { type: 'warn', long: true, key: 'mq-goi' }); else if (/\s/.test(res.error || '') && A.toast) A.toast(res.error, { type: 'err', long: true }); else if (res.error === 'late' && A.toast) A.toast(tx('lateNo', { next: nextTxt() }), { type: 'warn', long: true, key: 'mq-late' }); else if (res.error === 'key' && A.toast && act !== 'state' && body.get('key') !== '') A.toast('Mật khẩu máy chủ chưa đúng, bạn nhập lại nhé', { type: 'err', long: true }); } else RS.err = '';
      return res;
    }).catch(() => { RS.busy--; RS.err = ''; RS.net = false; RS.lastPoll = Date.now(); return null; }).finally(() => clearTimeout(acT));
    return rd || /^(enter|seen|turnnote)$/.test(act) ? pr : A.busyBtn ? A.busyBtn(pr) : pr; /* enter, seen, turnnote: app tự gửi, không phải nút bấm */ /* thao tác của người dùng: nút vừa bấm hiện vòng xoay tới khi máy chủ trả lời */
  };
  /* Nhịp hỏi máy chủ (16/12/2026, giảm độ trễ giữa các trạng thái): đang có lượt thì 1,5 giây/lần, ở trang Hỏi Mentor hoặc Điều hành 4 giây,
     trang khác 30 giây. Đang có lượt: học viên đang được gọi, đang trong phòng hoặc đứng đầu hàng; Mentor đang trực mà phòng có người được gọi,
     đang trong phòng, hoặc hàng có người chờ. Chỉ vài máy chạy nhịp nhanh cùng lúc nên vẫn trong hạn mức Apps Script */
  const hot = (d, e) => {
    if (!ADM) return !!e && (e.status === 'call' || e.status === 'in' || (e.status === 'wait' && !d.list.some((x) => x.status === 'wait' && x.at < e.at)));
    if (!HB) return false; const busy = d.list.some((x) => x.room === HB && (x.status === 'call' || x.status === 'in'));
    return busy || d.list.some((x) => x.status === 'wait' && (!x.room || x.room === HB)); /* phòng mình có lượt, hoặc có người chờ mà phòng mình đang trống */
  };
  const poll = (force) => { if (api() && PROBE.st !== 'ok') return; /* chưa nối được: probe tự hỏi lại, không gửi chồng */ if (force && RS.busy) { RS.want = true; return; } if (!api() || RS.busy) return; if (RS.want) { RS.want = false; force = true; } const d = read(), e = mine(d), page = ADM || /^#\/hoi-mentor/.test(A.loc.hash) || e; if (force || Date.now() - (RS.lastPoll || 0) >= (hot(d, e) ? 1500 : page ? 4000 : 30000)) { RS.lastPoll = Date.now(); send(ADM ? 'admin' : 'state'); } };
  /* Thay đổi tại chỗ + gửi lên máy chủ (nếu có) */
  /* Hồ sơ học tập rút gọn gửi kèm khi xếp hàng: Mentor thấy ngay khi học viên vào phòng (khóa, tiến độ, buổi gần nhất, điểm gần đây, tỷ lệ đậu, dạng câu yếu) */
  const prof = () => {
    try {
      const st = A.store ? A.store.get() : {}, last = st.lastLesson && A.findSession ? A.findSession(st.lastLesson) : null;
      /* Khóa: khóa học viên đang học thật (A.myCourse: khóa đã mua, ưu tiên khóa của buổi gần nhất); chưa mua khóa nào thì để trống, không đoán VSTEP B1 */
      const cid = A.myCourse ? A.myCourse() : (last && A.courseOfSession(last.id)) || A.MAIN_COURSE, c = cid && A.findCourse ? A.findCourse(cid) : null;
      const ownEx = [...new Set((A.COURSES || []).filter((x) => x && x.owned).map((x) => x.exam))];
      const tests = (st.tests || []).filter((t) => t.score10 != null).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3).map((t) => ({ n: String(t.title || '').slice(0, 60), s: Math.round(t.score10 * 10) / 10, d: String(t.date || '').slice(0, 10), k: String(t.skill || '') }));
      /* Mục tiêu: kỳ thi, đầu ra, ngày thi, tốc độ (bán theo đầu ra và tốc độ từ 23/12/2026), Mentor cần biết trước khi chữa bài */
      const tf = A.targetField ? A.targetField(c ? c.exam : undefined) : null, xd = String((st.profile || {}).examDate || ''), sp = c && A.speedOf ? A.speedOf(c) : '', muc = tf && tf.exam ? { ex: tf.exam, g: tf.set ? String(tf.val) : '', d: xd >= today() ? xd : '', sp: sp ? ((((A.GOAL || {}).paceOptions || []).find((x) => x[0] === sp) || [])[1] || '') : '' } : null;
      const od = A.passOdds ? A.passOdds() : null;
      const WT = A.weakTypes && A.QTYPES ? A.weakTypes() : [], weak = WT.filter((w) => w.ok && w.a < 0.7).slice(0, 3).map((w) => (A.QTYPES[w.t] || {}).name + ' ' + Math.round(w.a * 100) + '%');
      /* wt: [dạng, đúng, số câu gần đây, đủ dữ liệu] để Mentor xem điểm mạnh, yếu; hw: bài Mentor giao gần đây và kết quả */
      const wt = WT.map((w) => [w.t, w.r, w.n, w.ok ? 1 : 0]), hw = A.mhwList ? A.mhwList().slice(0, 3).map((h) => ({ t: h.t, n: h.n, due: h.due || '', b: h.b == null ? null : h.b, by: h.by || '', res: h.res || null })) : [];
      return { muc, course: c && A.courseName ? A.courseName(c) : '', prog: c && A.courseProgress ? A.courseProgress(c) : 0, last: last ? 'Bài ' + last.no + ': ' + last.title : '', tests, odds: od && od.pct ? od.tg + ' ' + od.pct + '%' : '', ow: od && od.wait ? +od.wait : 0, vs: ownEx.includes('VSTEP') ? 1 : 0, weak, wt, hw, streak: A.store && A.store.streak ? +A.store.streak() || 0 : 0 };
    } catch (e) { return null; }
  };
  /* Gửi cho chắc: rớt mạng hoặc máy chủ đang bận thì tự gửi lại (3 lần). rid: máy chủ nhận ra lần gửi lại, không tạo hai câu hỏi hay hai lượt.
     Chỗ gọi hỏi A.mq.sent() để biết máy chủ đã nhận chưa (Promise true / false) rồi mới báo xong hay trả chữ lại vào ô */
  const SURE = /^(ask|join|followup|askadd|askedit|withdraw|answer|turnnote|enter|end|edit)$/;
  const sure = (act, p) => {
    const q = Object.assign(/^(ask|join|followup|askadd|withdraw|answer)$/.test(act) ? { rid: Math.random().toString(36).slice(2, 12) + Date.now().toString(36) } : {}, p || {});
    const go = (n) => send(act, q).then((res) => ((!res || res.error === 'busy') && n < 3 ? new Promise((ok) => setTimeout(ok, n * 1500)).then(() => go(n + 1)) : res));
    return go(1);
  };
  let SENT = Promise.resolve(true);
  const both = (fn, act, p) => { const r = mut(fn); SENT = Promise.resolve(true); if (api()) { const v = typeof p === 'function' ? p(r) : p; if (typeof p === 'function' && !v) return r; SENT = (SURE.test(act) ? sure : send)(act, v).then((res) => !!(res && res.ok && (!SURE.test(act) || res.state))); /* máy chủ thật luôn trả kèm hàng chờ: máy chủ lạ trả ok trơn thì chưa phải là đã nhận */ } return r; };
  /* Câu hỏi từng gửi trong lúc app chạy nhầm bản demo (trước 23/12/2026) chỉ nằm trên máy, Mentor chưa nhận: nối được máy chủ thì gửi bù, tối đa 7 ngày gần đây, mỗi câu một lần */
  let dangBu = false;
  const guiBu = () => {
    if (ADM || dangBu || !consent() || (A.auth && (A.auth.guest || A.auth.trial))) return;
    const L = load().asks.filter((a) => a.me && !a.demo && !a.bu && a.status === 'new' && Date.now() - (+a.at || 0) < 7 * 864e5); if (!L.length) return;
    dangBu = true;
    L.reduce((p, a) => p.then(() => { A.mq.ask({ skill: a.skill, text: a.text, files: a.files, ctx: a.ctx, trial: a.trial, from: a.from, rid: ('bu' + a.id + (+a.at || 0).toString(36)).toLowerCase().replace(/[^a-z0-9]/g, '') /* mã cố định: đóng trang giữa lúc gửi rồi mở lại thì máy chủ nhận ra, không tạo câu thứ hai */ }); return A.mq.sent().then((ok) => { if (!ok) return; const d = load(), x = d.asks.find((y) => y.id === a.id); if (x) { x.bu = Date.now(); save(d); } }); }), Promise.resolve()).then(() => { dangBu = false; });
  };
  /* Học viên đã vào phòng nhưng máy chủ chưa ghi nhận (yêu cầu enter bị rớt): gửi lại tới khi được. Lượt vẫn bị bỏ thì trả lại ngày vừa trừ */
  let ENT = null, entAt = 0;
  const entCheck = () => {
    if (ADM || !ENT || ENT.ok) return; const e = (RS.state && RS.state.list || []).find((x) => x.id === ENT.id);
    if (e && e.status === 'call' && A.mq.zoom && A.mq.zoom.on()) { if (Date.now() - entAt > 2500) entSend(); return; }
    if (e && e.status === 'in') { ENT.ok = 1; return; }
    if (e && e.status !== 'skip' && e.status !== 'left') return;
    entLost();
  };
  const entLost = () => {
    if (!ENT) return; if (ENT.session && A.store) { const st = A.store.get(); if (st.mentor && st.mentor.day === today()) { st.mentor.used = Math.max(0, (st.mentor.used || 0) - 1); st.mentor.day = ''; A.store.save(); } }
    ENT = null;
  };
  const entSend = () => { const w = ENT; if (!w) return; entAt = Date.now(); send('enter', { id: w.id, session: w.session ? '1' : '' }).then((res) => { if (res && res.ok) w.ok = 1; else if (res && LOI_GOI[res.error]) entLost(); /* máy chủ không cho vào vì hết gói: thôi gửi lại, trả ngày vừa trừ */ }); };
  const bonus = () => ((api() ? read() : load()).cred || []).filter((c) => c.me).reduce((t, c) => t + (+c.n || 0), 0);

  A.mq = {
    turnLeft, paused, hereSet: (v) => { HERE = v || ''; }, zxSet: (r) => { if (ZX === (r || '')) return; ZX = r || ''; if (ADM && api()) setTimeout(() => poll(true), 0); }, fixing: (e) => { const L = rooms().filter((r) => roomOpen(r) && fits(e, r)); return !!L.length && L.every((r) => (liveBy(r.id) || {}).fix); }, zkSet: (room, ids, trust) => { const k0 = ZK.room + '|' + ZK.ids.join(',') + '|' + ZK.tr, n = { room: room || '', ids: ids || [], tr: trust ? 1 : 0 }; ZK = n; if (ADM && api() && k0 !== n.room + '|' + n.ids.join(',') + '|' + n.tr) setTimeout(() => poll(true), 0); }, /* học viên vào / ra Zoom: báo máy chủ ngay, không chờ nhịp 1,5 giây (đồng hồ hai bên dừng / chạy cùng lúc hơn) */
    say: (t) => say(t), KEY, FORCE, cfg, slots, rooms, roomOpen, liveOn, askTxt, liveNow, liveBy, myName, hoursNow, setLive, setPause, liveBeat, liveMs: () => LIVE_MS, hb: () => HB, hbSet: (r) => { HB = r || ''; }, own, mentorOf, roomName, roomLabel, roomStats, nowSlot, nextSlot, askLate, nextTxt, dayTxt, fits, shut, tx, todaySlots, right, estimate, late, lateMine, hm, when, vday, today, isDemo, forced, read, mut, mine, lastMine, turnMs, bonus,
    /* Đang tải: có máy chủ mà chưa biết máy chủ có trả lời không, hoặc chưa nhận bản hàng chờ đầu tiên. Lúc này không hiện phòng mẫu trong cài đặt */
    loading: () => { const s = srv(); if (s === 'wait') return true; if (s !== 'ok' && s !== 'off') return false; return !RS.at; /* chưa có bản hàng chờ thật nào: không vẽ phòng theo bản lưu cũ */ },
    thuLai, coAt: () => +RS.at0 || 0,
    /* Đã nối rồi mà mất mạng quá 15 giây: số lượt chờ trên màn có thể đã cũ */
    stale: () => !!(api() && RS.at && RS.net === false && Date.now() - RS.at > 15000), offline: () => srv() === 'off' || (!!api() && RS.net === false),
    roomsOff, roomsAll, api, url, srv, poll, send, uid, meName, consent, consentGet, consentSet, onSync: (f) => subs.push(f), net: () => RS, AKEY, BYK, PORTAL,
    setForce: (v) => { try { if (v) localStorage.setItem(FORCE, v); else localStorage.removeItem(FORCE); } catch (e) { /* bỏ qua */ } },
    /* Học viên xếp hàng (kind live) hoặc nhắn câu hỏi cho Mentor (kind text) */
    join: (q) => both((d) => {
      if (mine(d)) return { err: tx('eQueued') };
      { const L = late(q.want); if (L) return { err: tx('lateNo', { next: L.next }) }; }
      const max = +cfg().maxQueue || 0, n = d.list.filter((e) => e.status === 'wait').length;
      if (max && n >= max) return { err: tx('eFull', { n: max }) };
      const e = { id: nid(d, 'q'), me: true, name: meName(), skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || null, prof: prof(), want: q.want || '', kind: 'live', status: 'wait', at: Date.now(), calls: 0 };
      d.list.push(e); return { ok: e };
    }, 'join', (r) => (r.ok ? { skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || '', prof: r.ok.prof || '', want: q.want || '' } : null)),
    sent: () => SENT,
    /* Đổi phòng khi đang chờ: một lần, xếp lại cuối hàng của phòng mới (want '' = phòng nào trống trước) */
    moveRoom: (id, want) => both((d) => { const e = d.list.find((x) => x.id === id); if (e && shut(e)) e.want = want || ''; else if (e && e.status === 'wait' && !e.moved) { e.want = want || ''; e.moved = true; e.at = Date.now(); } return e; }, 'move', { id, want: want || '' }),
    ask: (q) => both((d) => { const a = { id: nid(d, 'a'), me: true, name: meName(), skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || null, trial: !!q.trial, at: Date.now(), from: q.from || 'text', status: 'new' }; d.asks.push(a); return a; }, 'ask', { skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || '', trial: q.trial ? '1' : '', from: q.from || 'text', ...(q.rid ? { rid: q.rid } : {}) }),
    /* Câu hỏi dùng thử miễn phí cho học viên chưa có gói Mentor (cfg().freeAsks, mặc định 1) */
    freeLeft: () => { const st = A.store ? A.store.get() : {}; return Math.max(0, (cfg().freeAsks == null ? 1 : +cfg().freeAsks || 0) - (+st.mentorFree || 0)); },
    useFree: () => { if (!A.store) return; const st = A.store.get(); st.mentorFree = (+st.mentorFree || 0) + 1; A.store.save(); },
    /* Rút lại câu hỏi thử (hoặc câu hỏi thêm dùng lượt thử) thì trả lại lượt thử */
    backFree: () => { if (!A.store) return; const st = A.store.get(); st.mentorFree = Math.max(0, (+st.mentorFree || 0) - 1); A.store.save(); },
    /* Ngữ cảnh câu hỏi gửi từ bài học (chỗ học, câu, đáp án học viên chọn): một dòng dùng chung cho app và admin */
    /* Phía mentor: học viên không ghi câu hỏi thì hiện nhãn trung tính (MQ_TEXT noQ), không hiện câu mặc định như thể học viên tự viết */
    /* Học viên không ghi câu hỏi: máy lưu câu mặc định noText (câu cũ trước khi admin đổi chữ vẫn nhận ra) */
    noQ: (t) => { const v = String(t || '').trim(); return !v || v === tx('noText') || v === TX0.noText || v === 'Em hỏi trực tiếp khi vào phòng.'; },
    qHTML: (t, n) => { const v = String(t || '').trim(); if (A.mq.noQ(v)) return `<span class="qtr-mute mq-noq">${A.esc(tx('noQ'))}</span>`; return A.esc(n ? v.slice(0, n) : v); },
    /* Phía Mentor ('qtr'): thêm các phương án, đáp án đúng và nút mở đúng câu trong app */
    ctxMore: (c) => { const L = Array.isArray(c.opts) ? c.opts.filter((o) => String(o || '').trim()) : [], k = String(c.right || c.key || ''), h = /^#\/[^"'<>\s]*$/.test(c.link || '') ? c.link : '', ab = (o, i) => (/^[A-F]\.\s/.test(o) ? o : 'ABCDEF'[i] + '. ' + o);
      return (L.length ? `<span class="flex flex-col gap-0.5 mx-0 my-0.5">${L.map((o, i) => { const t = ab(String(o), i); return `<span>${t === k ? '<b>' + A.esc(t) + '</b>' : A.esc(t)}</span>`; }).join('')}</span>` : '') + (k && !c.right ? `<span>${A.esc(tx('ctxRight'))}: <b>${A.esc(k)}</b></span>` : '') + (h ? `<a class="self-start underline [text-underline-offset:3px] font-semibold text-redI px-0 py-1" href="${A.esc((window.ITTS_APP_URL || 'index.html') + (window.ITTS_APP_URL ? '' : h))}" target="_blank" rel="noopener">${A.esc(tx('ctxOpen'))}</a>` : ''); },
    ctxHTML: (c, cls) => (c && (c.where || c.q) ? `<span class="mq-ctx${cls ? ' ' + cls : ''}"><b>${A.esc(String(c.where || '').replace(/(^|· )Buổi (?=\d)/g, '$1Bài ')) /* câu gửi trước 23/12/2026 còn lưu chữ Buổi */}</b>${c.q ? `<span>“${A.esc(String(c.q).trim().replace(/^["“”'‘’]+|["“”'‘’]+$/g, ''))}”</span>` : ''}${c.mine ? `<span>${cls === 'qtr' ? 'Học viên chọn' : A.esc(tx('ctxMine'))}: <b>${A.esc(c.mine)}</b>${c.right ? ` · ${A.esc(tx('ctxRight'))}: <b>${A.esc(c.right)}</b>` : ''}</span>` : ''}${cls === 'qtr' ? A.mq.ctxMore(c) : ''}</span>` : ''),
    edit: (id, q) => both((d) => { const e = d.list.find((x) => x.id === id); if (e) Object.assign(e, { skill: q.skill, text: q.text, files: q.files || e.files }); return e; }, 'edit', { id, skill: q.skill, text: q.text, files: q.files || [] }),
    leave: (id) => both((d) => { const e = d.list.find((x) => x.id === id); if (e && ['wait', 'call'].includes(e.status)) { e.status = 'left'; e.endAt = Date.now(); e.endWhy = 'self'; } return e; }, 'leave', { id }),
    /* Mentor theo NGÀY: lượt vào phòng đầu tiên trong ngày (Zoom báo đã vào phòng, hoặc học viên mở app Zoom trên điện thoại)
       trừ 1 ngày; các lượt sau cùng ngày không trừ nữa. Mỗi lượt tối đa turnMins phút, hỏi tiếp thì xếp hàng lại. Hết ngày là hết lượt.
       Trung tâm cộng bù ở admin khi có sai sót (credit). st.mentor.day: ngày đã trừ ngày gần nhất. */
    /* Học viên đang ở phòng chờ Zoom: giữ lượt mời (máy chủ không tính là lỡ lượt) */
    /* Lý do bỏ lượt, cùng một chữ ở Hôm nay, lịch sử học viên, Học viên đã gặp (anh 17/12/2026: "bỏ lượt sau 2 lần gọi") */
    skipTx: (e) => (e && e.endWhy === 'nocall' ? tx('skipNoCall', { n: e.calls || +cfg().maxCalls || 2 }) : tx('skipMentor')),
    hold: (id) => (api() ? send('hold', { id }) : Promise.resolve()),
    enter: (id) => {
      let used = false;
      const r = mut((d) => {
        const e = d.list.find((x) => x.id === id); if (!e || e.status !== 'call') return null;
        e.status = 'in'; e.inAt = Date.now();
        const R = right(); if (e.me && !R.unl && A.store) { const st = A.store.get(); if (st.mentor && st.mentor.day !== today()) { st.mentor.used = (st.mentor.used || 0) + 1; st.mentor.day = today(); e.usedSession = used = true; A.store.save(); } }
        return e;
      });
      if (r && api()) { ENT = { id, session: used }; entSend(); }
      return r;
    },
    /* Vé vào phòng Zoom (chỉ cấp cho người đang được mời hoặc đang trong phòng): { sdkKey, signature, meetingNumber, password } (không có link mời) */
    /* Mentor (admin): vé vào phòng với vai chủ trì nếu máy chủ có app Server-to-Server OAuth */
    host: (room) => (api() ? send('host', { room }) : Promise.resolve(null)),
    /* Nối phòng Zoom cho một phòng (máy chủ lưu ROOM_<mã>): f = {num, pw, url} hoặc {clear: '1'} */
    roomSet: (room, f) => (api() ? send('roomset', Object.assign({ room }, f)) : Promise.resolve(null)),
    ready: () => (Array.isArray(RS.ready) ? RS.ready.slice() : null),
    ticket: (id) => (api() ? send('ticket', { id }).then((r) => (r && r.zoom) || null) : Promise.resolve(null)),
    /* Trung tâm cộng bù ngày cho học viên khi có sai sót (lỗi Zoom, mentor vắng, trừ nhầm): ghi lý do, người cộng, giờ. entry: mã lượt liên quan */
    credit: (entry, n, why, by) => both((d) => {
      const e = d.list.concat(d.hist).find((x) => x.id === entry) || {};
      const c = { id: nid(d, 'c'), entry, me: !!e.me, name: e.name || '', n: Math.max(1, Math.min(10, +n || 1)), why: String(why || '').slice(0, 300), by: String(by || '').slice(0, 80), at: Date.now() };
      d.cred = d.cred || []; d.cred.push(c); return c;
    }, 'credit', { id: entry, n: n || 1, why: why || '', by: by || '' }),
    end: (id, why) => both((d) => { const e = d.list.find((x) => x.id === id); if (e && e.status === 'in') finish(d, e, why); return e; }, 'end', { id }),
    /* Mentor (trang quản trị) */
    /* Ghi chú riêng, đánh giá nhanh (1–5), nhãn, lời dặn và tài liệu gửi học viên cho một lượt: f = {note, rate, tags, tip, docs:[{t,u}]} */
    turnNote: (id, f) => both((d) => { const e = d.list.concat(d.hist).find((x) => x.id === id); if (e) { Object.assign(e, f, { noteBy: myName(), noteAt: Date.now() }); if ('tags' in f && !Array.isArray(f.tags)) e.tags = String(f.tags || '').split(',').map((s) => s.trim()).filter(Boolean); } return e; }, 'turnnote', Object.assign({ id, by: myName() }, f, 'tags' in f ? { tags: Array.isArray(f.tags) ? f.tags.join(',') : f.tags } : {})),
    /* Mọi lượt của cùng một học viên (theo sid ở máy chủ, bản demo theo tên), mới nhất trước */
    turnsOf: (e) => { const d = read(false), k = (x) => (x.sid ? 's' + x.sid : 'n' + String(x.name || '').trim().toLowerCase()); return e ? d.list.concat(d.hist).filter((x) => x.id !== e.id && k(x) === k(e)).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at)) : []; },
    asksOf: (e) => { const d = read(false), n = String((e && e.name) || '').trim().toLowerCase(); return e ? d.asks.filter((a) => (e.sid && a.sid ? a.sid === e.sid : String(a.name || '').trim().toLowerCase() === n)).sort((a, b) => b.at - a.at) : []; },
    callNext: (roomId) => both((d) => callNext(d, roomId), 'next', { room: roomId }),
    callTo: (id, roomId) => both((d) => { const e = d.list.find((x) => x.id === id); if (!e || e.status !== 'wait' || d.list.some((x) => x.room === roomId && ['in', 'call'].includes(x.status))) return null; e.status = 'call'; e.room = roomId; e.calls = (e.calls || 0) + 1; e.callAt = Date.now(); return e; }, 'callto', { id, room: roomId }),
    remove: (id) => both((d) => { const e = d.list.find((x) => x.id === id); if (e && ['wait', 'call'].includes(e.status)) { e.status = 'skip'; e.endAt = Date.now(); e.endWhy = 'mentor'; } return e; }, 'remove', { id }),
    /* brk: Xong lượt, tạm nghỉ (một bước: máy chủ bật tạm nghỉ cùng lúc đóng lượt) */
    /* Quản trị: mời Mentor đang trực phòng này ra và khóa tài khoản (bản demo chỉ đóng phòng) */
    kick: (room) => { if (api()) return send('kick', { room }); const d = load(); if (d.live) delete d.live[room]; d.list.forEach((e) => { if (e.room === room && (e.status === 'call' || e.status === 'in')) { if (e.status === 'in') { e.run = false; e.backs = (+e.backs || 0) + 1; } Object.assign(e, { status: 'wait', room: '', want: '', calls: 0, callAt: 0, back: 1 }); } }); save(d); subs.forEach((f) => { try { f(); } catch (er) { /* bỏ qua */ } }); return Promise.resolve({ ok: true, demo: true }); },
    finishRoom: (roomId, next, brk, lost) => both((d) => { const e = d.list.find((x) => x.room === roomId && (x.status === 'in' || (x.status === 'call' && x.fake))); if (e) { finish(d, e, 'mentor'); if (lost) e.lost = 1; } /* lost: Mentor đóng lượt lúc học viên đang vắng (mất mạng, đóng tab) */ if (brk && d.live && d.live[roomId]) d.live[roomId].pause = Date.now(); return next ? callNext(d, roomId) : e; }, 'finish', { room: roomId, next: next ? '1' : '', brk: brk ? '1' : '', lost: lost ? '1' : '' }),
    breakMs,
    /* Mentor trả lời: vào phần đang chờ (câu hỏi thêm mới nhất nếu có, không thì câu gốc) */
    answer: (id, text, by) => both((d) => { const a = d.asks.find((x) => x.id === id); if (a) { Object.assign(cur(a), { answer: text, ansBy: by || '', ansAt: Date.now() }); a.status = 'ans'; a.seen = false; } return a; }, 'answer', { id, text, by: by || '' }),
    /* Học viên sửa, bổ sung, rút lại câu hỏi khi còn Chờ trả lời; đã có trả lời thì Hỏi thêm (nối tiếp chung một chuỗi) */
    editAsk: (id, text) => both((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'new') { const c = cur(a); c.text = text; c.editedAt = Date.now(); } return a; }, 'askedit', { id, text }),
    addTo: (id, text, files) => both((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'new') { const c = cur(a); (c.adds = c.adds || []).push({ text, files: files || [], at: Date.now() }); } return a; }, 'askadd', { id, text, files: files || [] }),
    withdraw: (id) => { const a0 = read().asks.find((x) => x.id === id && x.me), m0 = a0 && a0.more && a0.more.length ? a0.more[a0.more.length - 1] : null;
      const back = a0 && a0.status === 'new' && (m0 && !m0.answer ? m0.trial : a0.trial);
      const r = both((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'new') { if (a.more && a.more.length && !a.more[a.more.length - 1].answer) { a.more.pop(); a.status = 'ans'; } else { a.status = 'off'; a.offAt = Date.now(); } } return a; }, 'withdraw', { id }); if (back) { if (api()) SENT.then((ok) => { if (ok) A.mq.backFree(); }); else A.mq.backFree(); } return r; }, /* Mentor vừa trả lời thì không rút được, lượt thử không trả lại */
    /* Hỏi thêm: chưa có gói Mentor trả phí thì tính vào số câu hỏi thử (trial) */
    followUp: (id, text, files, trial) => both((d) => { const a = d.asks.find((x) => x.id === id && x.me); if (a && a.status === 'ans') { (a.more = a.more || []).push({ text, files: files || [], at: Date.now(), trial: !!trial }); a.status = 'new'; a.seen = true; } return a; }, 'followup', { id, text, files: files || [], trial: trial ? '1' : '' }),
    cur: (a) => cur(a),
    /* Chuỗi của một câu hỏi (dùng chung app và admin): dấu đã sửa, phần bổ sung, trả lời, các câu hỏi thêm.
       ad: trang quản trị (phần đang chờ trả lời không in câu trả lời, vì ô trả lời nằm ở cột bên) */
    threadHTML: (a, ad) => {
      const E = A.esc, t = when;
      const fl = (L) => (L && L.length ? `<span class="mq-files flex flex-wrap gap-1.5">${L.map((f) => `<span class="mq-file">${A.icon.clip(13)} ${E(f.name)}</span>`).join('')}</span>` : '');
      const meta = (c) => (c.editedAt ? `<small class="mq-ed">${E(tx('thEdited', { time: t(c.editedAt) }))}</small>` : '') + (c.adds || []).map((x) => `<div class="mq-add"><small>${E(tx('thAdd', { time: t(x.at) }))}</small>${x.text ? `<p>${E(x.text)}</p>` : ''}${fl(x.files)}</div>`).join('');
      const ans = (c, last) => (c.answer && !(ad && last) ? `<div class="mq-ans self-stretch px-3.5 py-2.5 bg-grnT rounded-10 flex flex-col gap-1"><b>${E(tx('thAns', { who: c.ansBy || 'Mentor' }))}</b><p>${E(c.answer)}</p><small class="muted">${t(c.ansAt)}</small></div>` : '');
      const M = a.more || [];
      return meta(a) + ans(a, !M.length) + M.map((m, i) => `<div class="mq-more"><small>${ad ? 'Học viên hỏi thêm lúc ' + t(m.at) : E(tx('thMore', { time: t(m.at) }))}${m.trial && !ad ? ' · ' + E(tx('hTrial')) : ''}</small><p>${E(m.text)}</p>${fl(m.files)}${meta(m)}</div>${ans(m, i === M.length - 1)}`).join('');
    },
    seenAll: () => both((d) => { d.asks.forEach((a) => { if (a.me && a.status === 'ans') a.seen = true; }); }, 'seen', {}),
    /* Phòng Zoom thật (Zoom Meeting SDK for Web, Component View: khung Zoom nhúng ngay trong trang).
       SDK tải từ CDN jsDelivr (bản npm @zoom/meetingsdk, số phiên bản sửa ở admin: zoomVer). Vé (JWT) do máy chủ ký bằng Client Secret,
       app không bao giờ thấy khóa. Mọi máy (cả điện thoại) đều vào trong trang; không bao giờ mở link mời hay app Zoom ngoài (16/12/2026).
       Zoom báo đã vào phòng thì tính lượt (enter); Zoom báo đã rời phòng thì xong lượt (end). */
    zoom: (() => {
      let zc = null, ZU = {};
      const ver = () => String(cfg().zoomVer || '6.10.5').replace(/[^\d.]/g, '') || '6.10.5';
      const js = (src) => new Promise((ok, no) => { if ([...document.scripts].some((x) => x.src === src)) return ok(); const t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = () => no(new Error('load')); document.head.appendChild(t); });
      /* Tải SDK từ CDN chính của Zoom (source.zoom.us). Không dùng jsDelivr: gói @zoom/meetingsdk hơn 150 MB, vượt giới hạn 50 MB của jsDelivr nên bị chặn */
      /* iPhone, iPad (16/12/2026, anh thử): video tự bung toàn màn hình, vuốt nhỏ lại thì dừng; không nghe thấy tiếng.
         - Thẻ video nào cũng phải có playsinline trước khi phát, không thì Safari iPhone mở toàn màn hình. Một vài thẻ video Zoom tạo không có
           thuộc tính này, nên vá play(): trước khi phát gắn playsinline; lỡ bung toàn màn hình rồi thu lại (webkitendfullscreen) thì phát tiếp.
         - Âm thanh: Safari chỉ cho phát tiếng sau một lần chạm. Ghi lại mọi AudioContext Zoom tạo; khi Zoom còn hiện nút Kết nối âm thanh
           thì app hiện dải "Bật tiếng" trên khung video, chạm một lần là mở lại âm thanh và bấm Kết nối âm thanh của Zoom trong cùng lần chạm */
      const ACS = [];
      const patch = () => {
        if (window.__mqPatched) return; window.__mqPatched = 1;
        try { const P = HTMLMediaElement.prototype, play0 = P.play; P.play = function () { try { if (this.tagName === 'VIDEO' && !this.hasAttribute('playsinline')) { this.setAttribute('playsinline', ''); this.setAttribute('webkit-playsinline', ''); this.playsInline = true; } if (this.tagName === 'VIDEO' && !this.__mqFs) { this.__mqFs = 1; this.addEventListener('webkitendfullscreen', () => { const v = this; setTimeout(() => { try { if (v.isConnected && v.paused) v.play().catch(() => {}); } catch (e) { /* bỏ qua */ } }, 50); }); } } catch (e) { /* bỏ qua */ } return play0.apply(this, arguments); }; } catch (e) { /* bỏ qua */ }
        try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) { const W = function (...a) { const c = new AC(...a); ACS.push(c); return c; }; W.prototype = AC.prototype; Object.setPrototypeOf(W, AC); window.AudioContext = W; if (window.webkitAudioContext) window.webkitAudioContext = W; } } catch (e) { /* bỏ qua */ }
      };
      const joinBtn = (el) => el && el.querySelector('button[aria-label="Kết nối âm thanh"], button[aria-label="Join Audio"], [title="Kết nối âm thanh"], [title="Join Audio"]');
      const unlock = (el) => {
        ACS.forEach((c) => { try { if (c.state !== 'running') c.resume(); } catch (e) { /* bỏ qua */ } });
        document.querySelectorAll('audio').forEach((a) => { try { if (a.paused) a.play().catch(() => {}); } catch (e) { /* bỏ qua */ } });
        const b = joinBtn(el); if (b) { try { b.click(); } catch (e) { /* bỏ qua */ } }
      };
      /* Dải Bật tiếng đặt ngay trên khung Zoom (ngoài phần Zoom tự vẽ): hiện khi Zoom còn nút Kết nối âm thanh hoặc âm thanh trình duyệt đang bị khóa */
      const soundBar = (el, c0) => {
        let bar = null;
        const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
        const need = () => !!joinBtn(el) || (ios && ACS.some((c) => c.state === 'suspended'));
        const tick = () => {
          if (zc !== c0 || !el.isConnected) { if (bar) bar.remove(); clearInterval(T); return; }
          if (need()) {
            if (!bar) { bar = document.createElement('div'); bar.className = 'mq-snd'; bar.setAttribute('role', 'alert'); bar.setAttribute('data-keep', '');
              bar.innerHTML = `<span class="inline-flex flex-none">${A.icon.volume ? A.icon.volume(20) : ''}</span><span class="flex-1 min-w-45">${A.esc(tx('zSound'))}</span><button type="button" class="${ADM ? 'qtr-btn pri' : 'btn b-r'}">${A.esc(tx('zSoundBtn'))}</button>`;
              bar.querySelector('button').addEventListener('click', () => { unlock(el); setTimeout(tick, 600); if (!ADM && cfg().autoAV !== false) setTimeout(() => { if (zc === c0) setAV(c0, el, true); }, 1500); }); }
            if (bar.nextSibling !== el && el.parentNode) el.parentNode.insertBefore(bar, el);
          } else if (bar) { bar.remove(); bar = null; }
        };
        const T = setInterval(tick, 1000); setTimeout(tick, 1500);
      };
      /* Thanh công cụ gọn (16/12/2026, anh báo 2 lần: học viên bấm nhầm chia sẻ, phụ đề, phản ứng... màn hình nhảy, hộp phụ đề đè ra ngoài khung).
         Component View không có tùy chọn ẩn từng nút; Zoom hướng dẫn dùng CSS ẩn nút không cần. App giữ nút mic, camera (và Kết nối âm thanh),
         ẩn các nút còn lại trên thanh công cụ và các nút đổi bố cục ở đầu khung video. Rời phòng dùng nút của app. Tắt ở admin: zoomTrim */
      const KEEP = ['Kết nối âm thanh', 'Tắt tiếng', 'Bật tiếng', 'Bắt đầu video', 'Dừng video', 'Join Audio', 'Mute', 'Unmute', 'Start Video', 'Stop Video'];
      const keepB = (b) => { const l = (b.getAttribute('aria-label') || b.getAttribute('title') || '').trim(); return KEEP.includes(l) || /micrô|microphone|camera/i.test(l) || /(bắt đầu|bật|start|dừng|tắt|stop)\b[^,]*(video|âm thanh|audio)/i.test(l); };
      const trim = (el) => {
        if (cfg().zoomTrim === false) return;
        const B = [...el.querySelectorAll('button')], k = B.find(keepB); if (!k) return;
        let bar = k.parentElement; while (bar && bar !== el && bar.querySelectorAll('button').length < 4) bar = bar.parentElement;
        if (bar && bar !== el) [...bar.children].forEach((c) => { const keep = [...c.querySelectorAll('button')].concat(c.tagName === 'BUTTON' ? [c] : []).some(keepB); const want = keep ? '' : 'none'; if (c.style.display !== want) c.style.display = want; });
        el.querySelectorAll('[aria-label^="thumbnail-"]').forEach((t) => { const p = t.parentElement; if (p && p.style.display !== 'none') p.style.display = 'none'; });
        /* Nút ở đầu khung video (khiên Thông tin cuộc họp / bảo mật, ô vuông đổi chế độ xem): popup của Zoom bật ra bị thanh Hàng chờ che, và bảng thông tin cuộc họp có thể lộ mã phòng.
           Ẩn mọi nút nằm ở dải trên cùng của khung (cao 64px) không phải nút mic, camera; kèm nhận theo nhãn phòng khi Zoom đổi vị trí (anh 17/12/2026: "ẩn luôn cái nút đó đi") */
        const top = el.getBoundingClientRect().top;
        el.querySelectorAll('button, [role="button"]').forEach((b) => { if (keepB(b) || b.style.display === 'none') return; const r = b.getBoundingClientRect(), l = camLbl(b);
          if ((r.height && r.top - top < 64) || HEAD_RX.test(l)) b.style.display = 'none'; });
      };
      const HEAD_RX = /thông tin cuộc họp|meeting info|bảo mật|security|chế độ xem|^view$|bố cục|layout|gallery|speaker view|người nói|xem dạng lưới/i;
      /* Khung hình trong Zoom khi tắt camera (anh 17/12/2026: "ko dùng avatar zoom", rồi "dùng avatar khác đẹp hơn"):
         - Mentor: ảnh minh họa của phòng (admin › Hỏi Mentor › Phòng, cùng ảnh ở thẻ phòng học viên thấy), không có thì vòng chữ viết tắt.
         - Học viên, người khác: vòng chữ viết tắt cùng kiểu avatar trong app (.mp-av: nền đỏ nhạt, chữ đỏ), cỡ vừa phải (22% ô, 44–104px), không to như ảnh Zoom.
         - Ô chưa có ảnh (Zoom chỉ hiện tên giữa ô, bị cắt): thêm vòng chữ phía trên, tên nhỏ bên dưới.
         - Chế độ người nói: Zoom hiện người được ghim 2 lần (khung chính + dải ô nhỏ), mỗi ô có nhãn "Xóa ghim": ẩn ô trùng nhỏ hơn và nhãn bỏ ghim (app tự ghim người kia).
         Dựa vào cấu trúc trang của Zoom Meeting SDK 6.10.5 (aria-label "<tên>'s Avatar", img alt "avatar of user"); đổi bản SDK thì kiểm lại (docs/04) */
      let AV = { img: '', mentor: '' };
      const avIni = (n) => String(n || '').replace(/\s*\(\d{3,6}\)\s*$/, '').trim().split(/\s+/).slice(-2).map((w) => w.charAt(0)).join('').toUpperCase() || '?';
      const avSrc = (n) => {
        const cs = getComputedStyle(document.documentElement), bg = cs.getPropertyValue('--redT').trim() || '#FDE8EA', fg = cs.getPropertyValue('--redI').trim() || '#B3121D';
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="60" fill="${bg}"/><text x="60" y="60" dy=".35em" text-anchor="middle" font-family="Lexend,system-ui,sans-serif" font-size="40" font-weight="600" letter-spacing="1" fill="${fg}">${A.esc(avIni(n))}</text></svg>`) + '#mqav';
      };
      const bare = (n) => String(n || '').replace(/\s*\(\d{3,6}\)\s*$/, '').trim();
      let HOSTS = null, AVS = {}; /* tính một lần mỗi lượt vẽ (Zoom đổi trang liên tục khi có người nói) */
      const isMentor = (n) => { if (AV.mentor && bare(n) === bare(AV.mentor)) return true; if (/\(\d{3,6}\)\s*$/.test(n)) return false; if (!HOSTS) { try { HOSTS = (zc && zc.getAttendeeslist ? zc.getAttendeeslist() || [] : []).filter((x) => x.isHost).map((x) => x.userName || x.displayName); } catch (e) { HOSTS = []; } } return HOSTS.includes(n); };
      const avFor = (n) => (AV.img && isMentor(n) ? AV.img : AVS[n] || (AVS[n] = avSrc(n)));
      const PIN_RX = /^(Xóa ghim|Bỏ ghim|Remove pin|Unpin|Xóa làm nổi bật|Bỏ làm nổi bật|Remove spotlight)$/i;
      const appAv = (el) => {
        const tiles = [...el.querySelectorAll('[aria-label$="\'s Avatar"]')], bgc = getComputedStyle(document.documentElement).getPropertyValue('--redT').trim() || '#FDE8EA';
        HOSTS = null; AVS = {};
        tiles.forEach((t) => t.querySelectorAll('button, [role="button"]').forEach((b) => { if (PIN_RX.test(A.ngat.bo(b.textContent).trim())) { t.dataset.mqpin = '1'; if (b.style.display !== 'none') b.style.display = 'none'; } }));
        /* Chỉ gộp ô trùng của người được ghim (mọi ô trong nhóm đều có nhãn bỏ ghim): hai người khác nhau trùng tên vẫn hiện đủ */
        const by = {}; tiles.forEach((t) => { const k = t.getAttribute('aria-label'); (by[k] = by[k] || []).push(t); });
        Object.keys(by).forEach((k) => {
          const L = by[k], show = (t) => { if (t.dataset.mqdup) { t.style.display = ''; delete t.dataset.mqdup; } };
          if (L.length < 2 || !L.every((t) => t.dataset.mqpin)) { L.forEach(show); return; }
          const A0 = L.map((t) => { const r = t.getBoundingClientRect(); return { t, a: r.width * r.height }; });
          if (A0.every((x) => !x.a) && L.every((t) => !t.dataset.mqdup)) return; /* chưa đo được (khung đang ẩn): để nguyên, lần sau làm */
          L.forEach(show); /* đo lại khi tất cả cùng hiện, tránh ô to bị ẩn mãi */
          const M = L.map((t) => { const r = t.getBoundingClientRect(); return { t, a: r.width * r.height }; }); if (M.every((x) => !x.a)) return;
          const keep = M.reduce((a, b) => (b.a > a.a ? b : a)).t;
          L.forEach((t) => { if (t !== keep) { t.dataset.mqdup = '1'; t.style.display = 'none'; } });
        });
        tiles.forEach((t) => {
          if (t.dataset.mqdup) return;
          const n = t.getAttribute('aria-label').replace(/'s Avatar$/, ''), src = avFor(n), sz = Math.round(Math.max(44, Math.min(104, (t.clientWidth || 300) * 0.22)));
          const im = t.querySelector('img[alt="avatar of user"]');
          if (im) { if (im.getAttribute('src') !== src) { im.setAttribute('src', src); im.onerror = () => { im.onerror = null; im.setAttribute('src', avSrc(n)); }; } if (im.dataset.mqsz !== String(sz)) { im.dataset.mqsz = sz; Object.assign(im.style, { width: sz + 'px', height: sz + 'px', maxWidth: 'none', borderRadius: '50%', objectFit: 'cover', background: bgc }); } return; }
          /* Ô chỉ có tên giữa ô: thêm vòng chữ phía trên tên */
          [...t.children].forEach((c) => {
            if (c.children.length || !(c.textContent || '').trim().startsWith(bare(n)) || c.dataset.mqav === src + sz) return;
            c.dataset.mqav = src + sz;
            Object.assign(c.style, { paddingTop: (sz + 10) + 'px', backgroundImage: `url("${src}")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'center top', backgroundSize: `${sz}px ${sz}px`, fontSize: '13px', fontWeight: '600', maxWidth: '90%', textAlign: 'center', color: 'rgba(255,255,255,.85)' });
          });
        });
      };
      /* Tự bật, tắt mic và camera của chính máy này (autoAV). Mic qua zc.mute(); camera không có hàm riêng nên bấm nút Bắt đầu video / Dừng video
         của Zoom. Chỉ làm khi trạng thái cần đổi (người dùng tự bật, tắt giữa chừng thì app không giành lại cho tới lần đổi sau) */
      /* Nhãn nút camera đổi theo bản Zoom, ngôn ngữ ("Start Video", "start my video", "Bắt đầu video", "Bật video"...): nhận theo mẫu chữ, không so đúng từng chữ (anh 17/12/2026: Mentor cho học viên ra rồi camera vẫn bật) */
      const CAM_ON = /(bắt đầu|bật|start)\b[^,]*video/i, CAM_OFF = /(dừng|tắt|stop)\b[^,]*video/i;
      const camLbl = (b) => (b.getAttribute('aria-label') || b.getAttribute('title') || '').trim();
      const camBtn = (el, on) => [...el.querySelectorAll('button')].find((b) => (on ? CAM_ON : CAM_OFF).test(camLbl(b)));
      /* setAV trả về true khi camera đã đúng trạng thái (vừa bấm, hoặc vốn đã đúng); chưa thấy nút thì vòng kiểm sau thử lại. mic chỉ đổi một lần mỗi lần đổi trạng thái */
      const setAV = (c, el, on, mic) => { if (mic !== false) { try { Promise.resolve(c.mute(!on)).catch(() => {}); } catch (e) { /* bỏ qua */ } } const b = camBtn(el, on); if (b) { try { b.click(); } catch (e) { /* bỏ qua */ } } return !!b || !!camBtn(el, !on); };
      /* Zoom tự bật ô gợi ý "Xem các ứng dụng đang truy cập nội dung cuộc họp của bạn" 10 giây khi vào phòng, đè lên trang (anh nhắc 17/12/2026).
         SDK không có tùy chọn tắt: theo dõi ô gợi ý (role=tooltip) Zoom chèn vào trang, đúng câu đó thì ẩn. Các gợi ý khi rê chuột lên nút vẫn giữ */
      let tipObs = null;
      const TIP_RX = /ứng dụng đang truy cập nội dung|apps that are accessing your meeting content/i;
      const tipCheck = (n) => { if (!n || n.nodeType !== 1) return; const L = n.getAttribute('role') === 'tooltip' ? [n] : n.querySelectorAll ? n.querySelectorAll('[role="tooltip"]') : []; L.forEach((t) => { if (TIP_RX.test(A.ngat.bo(t.textContent))) t.style.setProperty('display', 'none', 'important'); }); };
      /* Chỉ theo dõi 40 giây sau mỗi lần vào phòng (ô gợi ý tự bật lúc đó), quét thêm mỗi nửa giây phòng khi chữ được gắn sau */
      let tipEnd = 0, tipT = 0;
      const tipHide = () => {
        tipEnd = Date.now() + 40000;
        if (!tipObs && window.MutationObserver) { tipObs = new MutationObserver((M) => M.forEach((m) => m.addedNodes.forEach(tipCheck))); tipObs.observe(document.body, { childList: true, subtree: true }); }
        if (!tipT) tipT = setInterval(() => { tipCheck(document.body); if (Date.now() > tipEnd) { clearInterval(tipT); tipT = 0; if (tipObs) { tipObs.disconnect(); tipObs = null; } } }, 500);
      };
      const load = () => { patch(); if (window.ZoomMtgEmbedded) return Promise.resolve(); const v = ver(), b = 'https://source.zoom.us/' + v + '/lib/vendor/'; return ['react', 'react-dom', 'redux', 'redux-thunk', 'lodash', 'react-redux'].reduce((p, n) => p.then(() => js(b + n + '.min.js')), Promise.resolve()).then(() => js('https://source.zoom.us/zoom-meeting-embedded-' + v + '.min.js')); };
      return {
        demo: () => !api(),
        /* Điện thoại, máy tính bảng (kể cả iPad báo là Mac): mở bằng app Zoom. Cửa sổ máy tính hẹp vẫn nhúng trong trang */
        mobile: () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)),
        /* Lỗi nhúng Zoom: { code, why } để báo đúng cho học viên và ghi lại cho admin (A.mq.zoom.last) */
        why: (err) => {
          const code = err && (err.errorCode != null ? err.errorCode : err.code != null ? err.code : err.message === 'load' ? 'load' : '');
          const r = String((err && (err.reason || err.message || err.type)) || err || '').slice(0, 160);
          const k = String(code) === '3008' || /not started|chưa bắt đầu/i.test(r) ? 'notStarted' : String(code) === 'load' ? 'load' : /signature|3712|3705|124/i.test(r + ' ' + code) ? 'sig' : 'other';
          const o = { code: String(code || ''), reason: r, kind: k, at: Date.now() }; try { localStorage.setItem('itts-mq-zerr', JSON.stringify(o)); } catch (e) { /* bỏ qua */ }
          try { console.warn('[Hỏi Mentor] Zoom không nhúng được', o, err); } catch (e) { /* bỏ qua */ }
          return o;
        },
        last: () => { try { return JSON.parse(localStorage.getItem('itts-mq-zerr') || 'null'); } catch (e) { return null; } },
        /* el: khung chứa; t: vé; onEnd: Zoom báo đã rời phòng hoặc phòng đóng */
        /* opt: { img: ảnh minh họa phòng, mentor: tên Mentor } để vẽ ô Mentor bằng ảnh phòng khi tắt camera */
        join: (el, t, name, onEnd, opt) => load().then(async () => {
          AV = { img: (opt && opt.img) || '', mentor: (opt && opt.mentor) || '' };
          /* createClient() của Zoom trả về MỘT client dùng chung cho cả trang: lần vào trước chưa hủy thì lần sau (Thử lại, Vào lại phòng)
             vẫn vẽ vào khung cũ đã gỡ khỏi trang, nên học viên thấy khung đen trong khi thầy thấy học viên đã vào (16/12/2026). Luôn hủy client cũ trước */
          try { if (window.ZoomMtgEmbedded.destroyClient) window.ZoomMtgEmbedded.destroyClient(); } catch (e) { /* bỏ qua */ }
          zc = window.ZoomMtgEmbedded.createClient();
          /* Bố cục 2 người (16/12/2026, anh chốt): mỗi bên thấy người kia là khung chính, hình của mình là ô nhỏ.
             Máy xem được nhiều video (máy tính, phần lớn Android): chế độ người nói (speaker) và ghim người kia làm khung chính, mình nằm ở dải ô nhỏ.
             Máy chỉ xem được 1 luồng video (iPhone, iPad): Zoom chỉ cho chế độ lưới, tối đa 2 ô bằng nhau; khung hẹp thì cho cao gấp đôi
             để 2 ô xếp chồng (người kia trên, mình dưới), không để Zoom đẩy hình mình sang trang 2.
             Khung rộng tối đa zoomW (admin, mặc định 640px), căn giữa, để video không chiếm hết màn hình */
          const cap = () => Math.max(320, Math.min(Number(cfg().zoomW) || 640, el.clientWidth || 640));
          const w = cap();
          /* Các bảng của Zoom (Cài đặt, Người tham gia, Trò chuyện, Thông tin) mặc định kéo thả được và bật ra ở chỗ tùy ý,
             học viên bấm vào là màn hình nhảy lung tung (16/12/2026). Khóa kéo thả các bảng, neo ngay dưới khung video (Zoom tự lật lên trên khi dưới hết chỗ); không cho kéo dãn khung. Không khóa kéo khung video: khóa thì Zoom đặt khung position:absolute, khung không chiếm chỗ nên đè lên phần dưới trang.
             Component View không có tùy chọn ẩn từng nút trên thanh công cụ; nút nào không dùng thì tắt trong cài đặt tài khoản Zoom (docs/08) */
          const pp = { popper: { disableDraggable: true, anchorElement: el, anchorReference: 'anchorEl', placement: 'bottom' } };
          const pop = { setting: pp, participants: pp, chat: pp, meeting: pp, invite: pp, callMe: pp, activeApps: pp };
          const vsz = (x) => ({ width: x, height: x < 480 ? Math.max(280, Math.round(x * 9 / 8)) : Math.round(x * 9 / 16) });
          tipHide();
          await zc.init({ zoomAppRoot: el, language: 'vi-VN', patchJsMedia: true, leaveOnPageUnload: true, customize: { meetingInfo: [], /* ẩn bảng thông tin cuộc họp (số phòng, mật mã, link mời): không ai thấy để vào phòng ngoài app */ video: { isResizable: false, viewSizes: { default: vsz(w) }, defaultViewType: 'speaker' }, ...pop } });
          zc.on('connection-change', (p) => { if (p && p.state === 'Closed' && onEnd) onEnd(); });
          /* Khung đổi cỡ (kéo dãn sidebar, đổi cỡ cửa sổ): video Zoom co giãn theo */
          try { if (window.ResizeObserver && zc.updateVideoOptions) { let rzT = 0, lw = w; new ResizeObserver(() => { clearTimeout(rzT); rzT = setTimeout(() => { const w2 = cap(); if (Math.abs(w2 - lw) < 24) return; lw = w2; try { zc.updateVideoOptions({ viewSizes: { default: vsz(w2) } }); } catch (e) { /* bản SDK cũ */ } }, 200); }).observe(el); } } catch (e) { /* bỏ qua */ }
          /* Người ở phòng chờ Zoom có thể không nằm trong getAttendeeslist(): ghi lại từ sự kiện Zoom gửi (user-added/updated/removed) để Mentor thấy tên và cho vào từ app */
          ZU = {};
          ['user-added', 'user-removed', 'user-updated'].forEach((ev) => { try { zc.on(ev, (p) => { try { (Array.isArray(p) ? p : p ? [p] : []).forEach((u) => { if (!u || u.userId == null) return; if (ev === 'user-removed') delete ZU[u.userId]; else ZU[u.userId] = Object.assign(ZU[u.userId] || {}, u); }); } catch (e) { /* bỏ qua */ } subs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }); }); } catch (e) { /* bản SDK cũ */ } });
          await zc.join(Object.assign({ signature: t.signature, meetingNumber: t.meetingNumber, password: t.password || '', userName: name }, t.zak ? { zak: t.zak } : {}));
          /* Sau khi vào phòng: bật chế độ người nói (máy không hỗ trợ thì Zoom từ chối, giữ lưới) và ghim người kia.
             Người kia: người khác mình, không ở phòng chờ Zoom; ưu tiên người đang bật camera. Người vào, ra, bật camera thì chọn lại */
          const c0 = zc, pinT = { id: null, t: 0 };
          const pin = () => { if (zc !== c0) return; try {
            const me = zc.getCurrentUser(), L = (zc.getAttendeeslist() || []).filter((u) => u && me && u.userId !== me.userId && !u.bHold && !u.isHold);
            const o = L.find((u) => u.bVideoOn) || L[0]; if (!o || !zc.addPin) return;
            /* Hỏi Zoom đang ghim ai (người dùng tự bỏ ghim, chủ trì làm nổi bật người khác thì ghim mất): chưa ghim đúng người thì ghim lại */
            let P = []; try { P = zc.getPinList ? zc.getPinList() || [] : (pinT.id != null ? [pinT.id] : []); } catch (e) { P = []; }
            if (P[0] === o.userId) return;
            Promise.resolve(zc.addPin(o.userId)).then(() => { pinT.id = o.userId; }).catch(() => { /* bị từ chối (đang có người được làm nổi bật), lần đổi sau thử lại */ });
          } catch (e) { /* bỏ qua */ } };
          try { await Promise.resolve(zc.setViewType && zc.setViewType('speaker')); } catch (e) { /* iPhone, iPad: chỉ có lưới */ }
          /* Có người vào, ra phòng Zoom: hỏi máy chủ ngay (không chờ tới nhịp kế tiếp) để trạng thái lượt hai bên đổi sớm */
          let pT = 0; const kick = () => { clearTimeout(pT); pT = setTimeout(() => { if (zc === c0) poll(true); }, 300); };
          soundBar(el, c0);
          { let tT = 0; const go = () => { cancelAnimationFrame(tT); tT = requestAnimationFrame(() => { trim(el); appAv(el); }); }; try { new MutationObserver(go).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] }); } catch (e) { /* bỏ qua */ } try { if (window.ResizeObserver) new ResizeObserver(go).observe(el); } catch (e) { /* bỏ qua */ } trim(el); appAv(el); /* ResizeObserver: thu cột, xoay máy thì avatar đổi cỡ theo ô */ }
          /* Mic, camera tự động: học viên vào là bật; Mentor bật khi phòng mình có người được gọi hoặc đang trong phòng, tắt khi trống */
          { let want = null, busy = 0, tries = 0, avFix = 0; const avT = setInterval(() => {
            if (zc !== c0 || !el.isConnected) { clearInterval(avT); return; }
            if (cfg().autoAV === false || busy) return;
            const d = read(), on = !ADM ? true : !!HB && d.list.some((x) => x.room === HB && (x.status === 'call' || x.status === 'in'));
            if (on !== want) { busy = 1; setTimeout(() => { busy = 0; if (zc !== c0) return; if (setAV(c0, el, on, tries === 0) || ++tries > 20) { want = on; tries = 0; avFix = 4; } }, ADM ? 0 : 1200); } /* chưa đổi được thì thử lại mỗi giây, tối đa 20 lần */
            /* Bấm xong mà 4 giây sau nút vẫn ở trạng thái cũ (bấm trượt) thì bấm lại một lần */
            else if (avFix > 0) { avFix--; if (avFix === 0 && camBtn(el, want)) { const b = camBtn(el, want); try { b.click(); } catch (e) { /* bỏ qua */ } } }
          }, 1000); }
          ZCONN = 'Connected'; try { zc.on('connection-change', (p) => { if (zc !== c0) return; ZCONN = String((p && p.state) || ''); kick(); }); } catch (e) { /* bỏ qua */ } /* Zoom đang nối lại: danh sách người không tin được (không báo máy chủ ai vắng) */
          pin(); ['user-added', 'user-removed', 'user-updated'].forEach((ev) => { try { zc.on(ev, () => { clearTimeout(pinT.t); pinT.t = setTimeout(pin, 400); if (ev !== 'user-updated') kick(); }); } catch (e) { /* bỏ qua */ } });
        }),
        leave: () => { const c = zc; zc = null; ZU = {}; const kill = () => { try { if (!zc && window.ZoomMtgEmbedded && window.ZoomMtgEmbedded.destroyClient) window.ZoomMtgEmbedded.destroyClient(); } catch (e) { /* bỏ qua */ } };
          return c ? Promise.resolve().then(() => c.leaveMeeting()).catch(() => {}).then(kill) : Promise.resolve(kill()); },
        /* Khung Zoom đã thật sự vẽ ra trong trang (có hình, có kích thước) */
        shown: (el) => !!(el && el.isConnected && el.offsetHeight > 60 && el.querySelector('video, canvas, [class*="video"], [class*="Video"]')),
        on: () => !!zc,
        /* Chủ trì điều hành từ nút của app (không bấm trong giao diện Zoom): danh sách người trong cuộc họp và phòng chờ, cho vào, mời ra, tắt mic */
        me: () => { try { return zc ? zc.getCurrentUser() : null; } catch (e) { return null; } },
        conn: () => (zc ? ZCONN || 'Connected' : ''), /* trạng thái nối của Zoom trên máy này: Connected / Reconnecting / Closed */
        people: () => {
          if (!zc) return [];
          let me = null, L = []; try { me = zc.getCurrentUser(); } catch (e) { /* bỏ qua */ } try { L = (zc.getAttendeeslist() || []).slice(); } catch (e) { L = []; }
          const ids = {}; L.forEach((u) => { ids[u.userId] = 1; }); Object.keys(ZU).forEach((k) => { const u = ZU[k]; if (!ids[u.userId]) L.push(u); else { const x = L.find((y) => y.userId === u.userId); if (x && u.bHold != null && x.bHold == null && x.isHold == null) x.bHold = u.bHold; } });
          return L.filter((u) => !me || u.userId !== me.userId).map((u) => ({ id: u.userId, name: u.userName || u.displayName || '', hold: !!(u.isHold || u.bHold), muted: !!u.muted, host: !!u.isHost }));
        },
        admit: (id) => (zc ? Promise.resolve().then(() => zc.admit(id)) : Promise.resolve()),
        expel: (id) => (zc ? Promise.resolve().then(() => zc.expel(id)) : Promise.resolve()),
        mute: (id) => (zc ? Promise.resolve().then(() => zc.mute(true, id)) : Promise.resolve()),
        muteAll: () => (zc ? Promise.resolve().then(() => zc.muteAll(true)) : Promise.resolve()),
        /* Người trong Zoom khớp với học viên trong hàng (theo tên học viên dùng khi vào phòng) */
        /* Khớp chắc chắn theo mã lượt trong tên ('… (4821)'): chỉ dùng kết quả này để tự cho vào */
        byCode: (code, list) => (code ? (list || []).find((u) => String(u.name || '').includes('(' + code + ')')) || null : null),
        match: (name, list) => { const n = (s) => String(s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim(); const k = n(name); return k ? (list || []).find((u) => n(u.name) === k || n(u.name).startsWith(k + ' ')) || null : null; }
      };
    })()
  };

  /* ---------- Báo đến lượt khi học viên đang ở trang khác ----------
     Thanh báo dính trên cùng màn hình (mọi trang), đếm ngược thời gian còn lại để vào phòng, kèm tiếng bíp và rung nhẹ (nếu máy cho phép).
     Bản thật: thêm thông báo đẩy (Web Push) để báo cả khi đã đóng app. */
  /* ---------- Kiểm tra mic, camera, thông báo trước khi vào phòng ----------
     Hỏi quyền ngay lúc xếp hàng (bấm nút là cử chỉ của người dùng nên trình duyệt hiện hộp hỏi), tắt luồng ngay sau khi có quyền.
     Trạng thái: 'ok' đã cho phép · 'block' bị chặn · 'none' không có thiết bị hoặc đang bị app khác dùng · 'na' trình duyệt không hỗ trợ · '' chưa kiểm */
  const DEV = { mic: '', cam: '', noti: '' };
  try { Object.assign(DEV, JSON.parse(sessionStorage.getItem('itts-mq-dev') || '{}')); } catch (e) { /* bỏ qua */ }
  const devSave = () => { try { sessionStorage.setItem('itts-mq-dev', JSON.stringify(DEV)); } catch (e) { /* bỏ qua */ } subs.forEach((f) => { try { f(); } catch (e) { /* bỏ qua */ } }); };
  const notiSt = () => (!('Notification' in window) ? 'na' : Notification.permission === 'granted' ? 'ok' : Notification.permission === 'denied' ? 'block' : '');
  const devPeek = () => {
    DEV.noti = notiSt();
    if (!navigator.permissions || !navigator.permissions.query) return;
    [['microphone', 'mic'], ['camera', 'cam']].forEach(([n, k]) => navigator.permissions.query({ name: n }).then((p) => {
      const v = p.state === 'granted' ? 'ok' : p.state === 'denied' ? 'block' : DEV[k] === 'none' ? 'none' : '';
      if (v !== DEV[k]) { DEV[k] = v; devSave(); }
    }).catch(() => { /* Safari, Firefox cũ không hỏi được trước */ }));
  };
  /* asking: trình duyệt đang hiện ô hỏi quyền (không lưu qua lần tải trang) */
  let ASK = '';
  const devCheck = () => {
    const md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) { DEV.mic = DEV.cam = 'na'; devSave(); return Promise.resolve(DEV); }
    ASK = 'mc'; devSave();
    const stop = (s) => s.getTracks().forEach((t) => t.stop());
    const why = (e) => (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'block' : 'none');
    return md.getUserMedia({ audio: true, video: true }).then((s) => { stop(s); DEV.mic = 'ok'; DEV.cam = 'ok'; })
      .catch((e) => {
        if (why(e) === 'block') { DEV.mic = 'block'; DEV.cam = 'block'; return; }
        /* Không có camera (hoặc camera đang bận): thử riêng mic */
        return md.getUserMedia({ audio: true }).then((s) => { stop(s); DEV.mic = 'ok'; DEV.cam = 'none'; }).catch((e2) => { DEV.mic = why(e2); DEV.cam = 'none'; });
      })
      .then(() => { ASK = ''; devSave(); return DEV; });
  };
  const devNoti = () => (!('Notification' in window) ? Promise.resolve('na') : (ASK = 'noti', devSave(), Promise.resolve(Notification.requestPermission()).catch(() => '').then(() => { ASK = ''; DEV.noti = notiSt(); devSave(); return DEV.noti; })));
  /* Một thành phần chung cho trang học viên (Hỏi Mentor) và Cổng Mentor / Điều hành buổi: cùng kiểu dáng, cùng trạng thái
     (chưa cho phép: 1 dòng + nút Cho phép · đang hỏi · bị chặn: cách bật lại + Kiểm tra lại · không có mic · đã sẵn sàng: 1 dòng tick, không khung).
     act(k) trả thuộc tính nút cho từng trang: k = 'allow' | 'check' | 'noti'. need: khóa chữ dòng "chưa cho phép" (học viên dNeed, Mentor dNeedM) */
  const devBox = (o) => {
    o = o || {}; const D = DEV, I = A.icon || {}, H = (k) => A.esc(tx(k)), act = o.act || (() => ''), tour = o.tour ? ` data-tour-at="${o.tour}"` : '';
    const ic = (n) => (I[n] ? I[n](16) : '');
    const again = `<button type="button" class="mq-dev-a [background:none] [border:0] p-0 text-blu underline cursor-pointer [font:inherit] mq-dev-again" ${act('check')}>${H('dAgain')}</button>`;
    const bad = (icn, title, text) => `<div class="mq-dev bad"${tour} role="status">${ic(icn)}<span><b>${H(title)}</b><br>${H(text)}<br>${again}</span></div>`;
    if (ASK) return `<div class="mq-dev asking"${tour} role="status"><i class="co-spin" aria-hidden="true"></i><span>${H(ASK === 'noti' ? 'dAskNoti' : 'dAsking')}</span></div>`;
    if (D.mic === 'block' || D.cam === 'block') return bad('lock', D.mic === 'block' && D.cam === 'block' ? 'dBlkBoth' : D.mic === 'block' ? 'dBlkMic' : 'dBlkCam', devHelp());
    if (D.mic === 'na') return bad('micOff', 'dUnsupT', 'dUnsup');
    if (D.mic === 'none') return bad('micOff', 'dNoneT', 'dNoneText');
    if (D.mic === 'ok' && (D.cam === 'ok' || D.cam === 'none' || D.cam === 'na')) {
      const noCam = D.cam !== 'ok', notiOk = D.noti === 'ok';
      const key = noCam ? 'dReadyNoCam' : notiOk ? 'dReady' : 'dReadyMc';
      const tail = notiOk || D.noti === 'na' ? '' : D.noti === 'block' ? `<span class="mq-dev-sub text-13 text-mute">${H('dNotiBlk')}</span>` : `<button type="button" class="mq-dev-a [background:none] [border:0] p-0 text-blu underline cursor-pointer [font:inherit]" ${act('noti')}>${H('dNotiBtn')}</button>`;
      return `<div class="mq-dev ok"${tour} role="status">${ic('check')}<span>${H(key)}</span>${tail}</div>`;
    }
    return `<div class="mq-dev"${tour}>${ic('mic')}<span>${H(o.need || 'dNeed')}</span><button type="button" class="btn btn-sm b-o" ${act('allow')}>${H('dAllow')}</button></div>`;
  };
  const devHelp = () => (/iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'dHelpIos' : /Android/i.test(navigator.userAgent) ? 'dHelpAnd' : 'dHelpPc');
  setTimeout(devPeek, 0);
  Object.assign(A.mq, { dev: () => DEV, devCheck, devNoti, devHelp, devPeek, devBox });
  /* Đọc to (tiếng Việt): trang học viên và trang Điều hành buổi đều dùng, nên đặt trước chỗ trang quản trị dừng */
  const say = (t) => { if (cfg().speak === false || !t || !window.speechSynthesis) return; try { const u = new SpeechSynthesisUtterance(String(t)), v = speechSynthesis.getVoices().find((x) => /^vi/i.test(x.lang)); u.lang = 'vi-VN'; if (v) u.voice = v; u.rate = 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* trình duyệt không hỗ trợ */ } };
  /* Nhiều tab cùng mở trên một máy (anh báo 24/12/2026: vào phòng rồi mà tiếng gọi còn vọng, chuông kêu mấy lần): tab nào cũng tự đổ chuông, và tab khác
     không biết tab này đã bấm Vào phòng. Mỗi việc (k) một dòng itts-mq-tab-<k> trong localStorage: tab đang giữ (t), việc gì (id), nhịp cuối (at); quá 4 giây không nhịp là tab đó đã đóng.
     chuong = tab đang đổ chuông (r: lần kêu cuối, n: số lần đã kêu), vao = tab đang vào phòng, phong = tab Cổng Mentor đang mở phòng Mentor */
  const TAB = Math.random().toString(36).slice(2), tabKey = (k) => 'itts-mq-tab-' + k;
  const tabGet = (k) => { try { return JSON.parse(localStorage.getItem(tabKey(k)) || 'null') || {}; } catch (e) { return {}; } };
  const tabSet = (k, id, more) => { try { if (id) localStorage.setItem(tabKey(k), JSON.stringify(Object.assign({ t: TAB, id, at: Date.now() }, more))); else if (tabGet(k).t === TAB) localStorage.removeItem(tabKey(k)); } catch (e) { /* bỏ qua */ } };
  const tabOther = (k, id) => { const v = tabGet(k), ago = Date.now() - v.at; return !!v.t && v.t !== TAB && (!id || v.id === id) && ago > -4000 && ago < 4000; };
  /* Đến giờ kêu chưa: chỉ một tab kêu; tab đó đóng thì tab khác nối tiếp đúng nhịp, không đọc lại câu gọi từ đầu. Trả về số lần đã kêu, chưa tới giờ thì -1 */
  let RUNG = {}; /* bản trong bộ nhớ của tab: trình duyệt không cho lưu localStorage thì vẫn giữ đúng nhịp */
  const tabRing = (id, gap) => { if (tabOther('chuong', id)) return -1; let v = tabGet('chuong'); if (v.id !== id || (RUNG.id === id && RUNG.r > v.r)) v = RUNG; const old = v.id === id, now = Date.now(), due = !old || now - v.r >= gap, n = old ? +v.n || 0 : 0; RUNG = { id, r: due ? now : v.r, n: due ? n + 1 : n }; tabSet('chuong', id, { r: RUNG.r, n: RUNG.n }); return due ? n : -1; };
  addEventListener('pagehide', () => ['chuong', 'vao', 'phong'].forEach((k) => { const v = tabGet(k); if (v.t !== TAB) return; if (k === 'chuong') { try { localStorage.setItem(tabKey(k), JSON.stringify(Object.assign(v, { at: 0 }))); } catch (e) { /* bỏ qua */ } } else tabSet(k, ''); }));
  Object.assign(A.mq, { tabSet, tabOther });
  if (window.ITTS_ADMIN) return;
  /* Bỏ sổ "Hỏi giáo viên" cũ (ghi chú cuối buổi, L.notes): câu đã ghi có nội dung chuyển thành tin nhắn gửi Mentor, không để mất.
     Dòng chỉ có chỗ học mà chưa ghi gì (vd. "Phần 2 (Noticing), hoạt động 3: ") thì bỏ; có chữ thì giữ dù ngắn. Kỹ năng đoán theo tên phần và chữ đã ghi.
     Chạy một lần mỗi khi còn ghi chú cũ. */
  const migrateNotes = () => {
    if (!A.store || !consent()) return; /* chưa đồng ý gửi cho Mentor: ghi chú vẫn ở trên máy, chuyển sau khi đồng ý */
    const st = A.store.get(), Ls = st.lessons || {}, moved = []; let changed = false;
    Object.keys(Ls).forEach((sid) => {
      const L = Ls[sid]; if (!L || !Array.isArray(L.notes) || !L.notes.length) return;
      const S = A.findSession && A.findSession(sid);
      L.notes.forEach((n) => {
        const t = String(n || '').trim(), m = t.match(/^(Phần \d+[^:]*):\s*(.*)$/), body = (m ? m[2] : t).trim();
        if (!body) return;
        const g = ((m ? m[1] : '') + ' ' + body).toLowerCase(), sk = cfg().skills || [];
        const skill = /read|đọc/.test(g) ? 'Đọc' : /listen|nghe/.test(g) ? 'Nghe' : /writ|viết/.test(g) ? 'Viết' : /speak|nói|pronun|phát âm/.test(g) ? 'Nói' : /vocab|grammar|ngữ pháp|từ vựng|noticing/.test(g) ? 'Ngữ pháp, từ vựng' : '';
        moved.push({ skill: sk.includes(skill) ? skill : 'Câu hỏi', text: body, ctx: { where: (S ? 'Bài ' + S.no : '') + (m ? (S ? ' · ' : '') + m[1] : '') }, from: 'note', back: [sid, n] });
      });
      L.notes = []; changed = true;
    });
    if (!changed) return;
    A.store.save();
    moved.forEach((q) => { A.mq.ask(q); A.mq.sent().then((ok) => { if (ok || !q.back) return; const L = A.store.lesson(q.back[0]); (L.notes = L.notes || []).push(q.back[1]); A.store.save(); }); }); /* chưa gửi được thì trả ghi chú về chỗ cũ, lần mở app sau gửi lại */
  };
  setTimeout(() => { try { migrateNotes(); } catch (e) { /* bỏ qua */ } }, 0);

  /* ---------- Báo đến lượt: hộp lớn giữa màn hình ở mọi trang, chuông lặp lại, rung, nháy tiêu đề tab, thông báo hệ thống khi đang ở tab khác ---------- */
  let AC = null;
  const ac = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); /* iPhone khóa máy, có cuộc gọi: 'interrupted' */ } catch (e) { AC = null; } return AC; };
  /* Trình duyệt chỉ cho phát tiếng sau khi người dùng bấm vào trang: mở sẵn bộ âm thanh ở lần bấm đầu tiên */
  addEventListener('pointerdown', ac, { once: true, capture: true });
  /* Đọc thành tiếng bằng giọng tiếng Việt của trình duyệt (bật tắt ở Khung giờ & phòng Mentor: speak; chữ sửa ở mục Chữ) */
  /* File ghi âm (giọng người đọc tự nhiên, 16/12/2026) thay cho giọng máy đọc chữ: tới lượt phát câu báo một lần
     (mặc định assets/mentor/toi-luot.mp3, admin › Cài đặt Mentor đổi được: turnSound), các lần nhắc sau chỉ phát tiếng chuông */
  const CHIME = 'assets/mentor/chuong.mp3', CLIP = {};
  const PLAYING = []; let TIENG = 0; /* tăng mỗi lần tắt tiếng: file tải xong sau đó thì không phát nữa */
  /* Trình duyệt chưa cho phát tiếng thì bỏ qua lần đó: để vào hàng thì tới lúc học viên bấm Vào phòng, mọi tiếng dồn lại kêu cùng một lúc (24/12/2026) */
  const clip = (url) => { const C = ac(), T = TIENG; if (!C || C.state !== 'running') return; if (!CLIP[url]) CLIP[url] = fetch(url).then((r) => { if (!r.ok) throw new Error('http'); return r.arrayBuffer(); }).then((a) => new Promise((ok, no) => C.decodeAudioData(a, ok, no))).catch((e) => { delete CLIP[url]; throw e; });
    CLIP[url].then((b) => { if (T !== TIENG || C.state !== 'running') return; const s = C.createBufferSource(); s.buffer = b; s.connect(C.destination); s.start(); PLAYING.push(s); s.onended = () => { const i = PLAYING.indexOf(s); if (i >= 0) PLAYING.splice(i, 1); }; }).catch(() => { /* không có âm thanh */ }); };
  /* Lần gọi cuối (học viên chưa bấm Vào phòng ở lần trước): câu riêng "Gọi lần cuối…" (lastSound) */
  const turnUrl = (last) => String(cfg()[last ? 'lastSound' : 'turnSound'] || '').trim() || ('assets/mentor/' + (last ? 'goi-cuoi' : 'toi-luot') + (cfg().hvVoice === 'nam' ? '-nam' : '') + '.mp3'); /* hvVoice: giọng gọi học viên (nữ / nam), admin › Cài đặt Mentor */
  /* Tắt ngay tiếng đang phát (lượt vừa chuyển cho người sau, học viên đã bấm Vào phòng) */
  const stopRing = () => { TIENG++; PLAYING.splice(0).forEach((x) => { try { x.stop(); } catch (e) { /* bỏ qua */ } }); };
  const ring = (first, last) => {
    clip(first && cfg().speak !== false ? turnUrl(last) : CHIME);
    try { navigator.vibrate && navigator.vibrate([400, 150, 400, 150, 400]); } catch (e) { /* bỏ qua */ }
  };
  let shutK = '', leftK = '', bar = null, pop = null, lastCall = '', hid = '', base = '', flip = 0, autoGo = false, noti = null, eng = '', loiAt = 0;
  /* Học viên đã bấm Vào phòng (đang mở Zoom) thì thôi mọi lời nhắc đến lượt: hộp báo, chuông, nháy tab, thanh báo, thông báo máy,
     kể cả khi Mentor gọi lại lần sau trong lúc Zoom còn đang nối (anh yêu cầu 17/12/2026). Lỗi vào phòng thì trang Hỏi Mentor gọi engage('') để nhắc lại */
  const engage = (id) => { if (!id && eng) { /* vào phòng lỗi: nhắc lại như chưa bấm (nhịp ackAt gửi trước lúc lỗi có thể về máy chủ trễ vài giây) */ loiAt = Date.now() + 2000; hid = ''; tabSet('vao', ''); try { localStorage.removeItem('itts-mq-an'); } catch (x) { /* bỏ qua */ } } eng = id || ''; if (eng) { tabSet('vao', eng); stopRing(); closePop(); unflash(); if (bar) { bar.remove(); bar = null; } closeNoti(); } };
  const closeNoti = () => { if (noti) { try { noti.close(); } catch (x) { /* bỏ qua */ } noti = null; } };
  const unflash = () => { if (base) { document.title = base; base = ''; } };
  const closePop = () => { if (pop) { pop.remove(); pop = null; } };
  /* Lượt này đang được vào phòng: ở tab này, ở tab khác, hoặc ở máy khác cùng tài khoản (máy chủ ghi ackAt mỗi 8 giây trong lúc Zoom đang nối).
     Tab này vừa vào lỗi (loiAt) thì chỉ tính lần vào mới hơn, để còn nhắc lại */
  function dangVao(e) { return eng === e.id || tabOther('vao', e.id) || (+e.ackAt > loiAt + 1000 && +e.ackAt >= e.callAt - 1000 && Date.now() - e.ackAt < 15000); }
  /* Bấm Vào phòng hay đóng hộp báo: tắt luôn tiếng đang đọc dở, và các tab khác cũng thôi báo lần gọi này */
  const an = () => { hid = lastCall; stopRing(); closePop(); try { localStorage.setItem('itts-mq-an', hid); } catch (x) { /* bỏ qua */ } };
  const daAn = (key) => { if (hid !== key) { try { if (localStorage.getItem('itts-mq-an') === key) { hid = key; stopRing(); } } catch (x) { /* bỏ qua */ } } return hid === key; };
  const go = () => { an(); if (/^#\/hoi-mentor/.test(A.loc.hash)) { const b = document.querySelector('[data-mqa="enter"]'); if (b) b.click(); } else { autoGo = true; A.loc.hash = '#/hoi-mentor'; } };
  document.addEventListener('click', (ev) => { const b = ev.target.closest && ev.target.closest('[data-mqal]'); if (!b) return; ev.preventDefault(); if (b.dataset.mqal === 'go') go(); else { an(); loop(); } });
  document.addEventListener('keydown', (ev) => { if (pop && ev.key === 'Escape') { an(); loop(); } });
  const popHTML = (e, r, left) => `<section class="dlg dlg-mqcall" role="alertdialog" aria-modal="true" aria-labelledby="mqal-t" aria-describedby="mqal-d">
      <button class="dlg-x" data-mqal="hide" aria-label="${A.esc(tx('alHide'))}">×</button>
      <div class="mup-head flex items-center gap-3">${A.cam ? A.cam('combo', 72) : ''}<div class="cb-badge self-center text-13">${A.icon.bell(14)} ${A.esc(tx('cbTitle'))}</div></div>
      <h2 id="mqal-t">${A.esc(tx('cTitle', { room: roomLabel(r) }))}</h2>
      <div class="mqal-cd flex flex-col items-center justify-center w-30 h-30 rounded-[50%] bg-redT text-redI" aria-hidden="true"><b data-mqal-cd>${left}</b><small>${A.esc(tx('alSecs'))}</small></div>
      <p class="muted" id="mqal-d">${A.esc(tx('alText', { s: left, n: e.calls, m: +cfg().maxCalls || 2 }))}</p>
      <div class="dlg-acts"><button class="btn b-r mqal-go text-18 px-6.5 py-3.5 min-h-13.5" data-mqal="go">${A.icon.video(20)} ${A.esc(tx('cEnter'))}</button></div>
      <small class="muted text-13">${A.esc(tx(DEV.mic === 'ok' ? 'alReady' : 'alNoMic'))}</small></section>`;
  const loop = () => {
    poll();
    let d; try { d = read(); } catch (e) { return; }
    const e = mine(d), onPage = /^#\/hoi-mentor/.test(A.loc.hash);
    if (e && e.status === 'call') {
      const key = e.id + ':' + e.calls, r = rooms().find((x) => x.id === e.room) || {};
      const left = Math.max(0, Math.ceil(((+cfg().callSecs || 30) * 1000 - (Date.now() - e.callAt)) / 1000));
      if (key !== lastCall) {
        lastCall = key;
        if (document.hidden && DEV.noti === 'ok' && !dangVao(e)) { try { closeNoti(); const n = noti = new Notification(tx('cbTitle'), { body: tx('cbSub', { room: roomLabel(r), s: left, n: e.calls, m: +cfg().maxCalls || 2 }), tag: 'itts-mq', requireInteraction: true }); n.onclick = () => { window.focus(); n.close(); A.loc.hash = '#/hoi-mentor'; }; } catch (x) { /* bỏ qua */ } }
      }
      if (eng === e.id) tabSet('vao', eng); /* nhịp cho các tab khác biết */
      if (dangVao(e)) { stopRing(); closePop(); unflash(); closeNoti(); if (bar) { bar.remove(); bar = null; } }
      else {
      /* Đọc câu gọi một lần, sau đó nhắc bằng tiếng chuông mỗi ringSecs giây (trước 24/12/2026 là 4 giây: một lần gọi kêu tới 7 tiếng) cho tới khi học viên bấm Vào phòng hoặc ẩn hộp báo.
         Chỉ một tab kêu; tab chưa được phép phát tiếng thì nhường tab khác */
      daAn(key); { const C = hid !== key && ac(), keu = C && C.state === 'running', rung = !!C && !keu && !document.hidden; /* chưa phát được tiếng: trang đang mở trước mắt vẫn rung theo nhịp */ if (keu || rung) { const n = tabRing(key, Math.max(6, +cfg().ringSecs || 10) * 1000), lastC = e.calls > 1 && e.calls >= (+cfg().maxCalls || 2); if (n >= 0) ring(!n && (e.calls <= 1 || lastC), lastC); } }
      if (!base || (document.title !== base && !document.title.startsWith('(!)'))) base = document.title;
      flip++; document.title = flip % 2 ? '(!) ' + tx('alTab') : base;
      const inSdk = onPage && document.querySelector('.mq-zhost');
      if (hid !== key && !inSdk) {
        if (!pop) { pop = document.createElement('div'); pop.className = 'dlg-back mq-alert'; document.body.appendChild(pop); pop.innerHTML = popHTML(e, r, left); const f = pop.querySelector('.mqal-go'); if (f) f.focus(); }
        else { const c = pop.querySelector('[data-mqal-cd]'); if (c) c.textContent = left; const p = pop.querySelector('#mqal-d'); if (p) p.textContent = tx('alText', { s: left, n: e.calls, m: +cfg().maxCalls || 2 }); }
      } else closePop();
      if (!onPage && !pop) {
        if (!bar) { bar = document.createElement('div'); bar.className = 'mq-callbar'; bar.setAttribute('role', 'alert'); document.body.appendChild(bar); }
        bar.innerHTML = `<span class="w-10 h-10 rounded-[50%] grid place-items-center bg-acT text-acI flex-none">${A.icon.bell(20)}</span><span class="mq-cb-tx flex flex-col flex-1 min-w-0"><b>${A.esc(tx('cbTitle'))}</b><small>${A.esc(tx('cbSub', { room: roomLabel(r), s: left, n: e.calls, m: +cfg().maxCalls || 2 }))}</small></span><button class="btn btn-sm b-r" data-mqal="go">${A.esc(tx('cbBtn'))}</button>`;
      } else if (bar) { bar.remove(); bar = null; }
      }
    } else {
      if (lastCall) stopRing(); /* lượt đã vào phòng hay đã chuyển: tắt tiếng gọi còn đang đọc */
      closePop(); unflash(); closeNoti(); if (bar) { bar.remove(); bar = null; } if (!e || e.status !== 'in') { if (eng) tabSet('vao', ''); eng = ''; }
      /* Hết lần gọi mà chưa vào: tắt chuông, đóng hộp báo ngay và báo rõ lượt đã chuyển cho người kế tiếp (một lần cho mỗi lượt) */
      const lm = lastMine(d), lk = lastCall.split(':')[0];
      if (lk && lm && lm.id === lk && lm.status === 'skip' && lm.endWhy === 'nocall') { stopRing(); if (!onPage && A.toast) A.toast(tx('nNoCall', { n: +cfg().maxCalls || 2 }), { type: 'warn', long: true, key: 'mq-nocall' }); /* ở trang Hỏi Mentor đã có dòng báo ngay trong trang */ }
      if (lk && (!lm || lm.id !== lk || lm.status !== 'call')) lastCall = '';
      /* Mentor kết thúc ca khi mình đang chờ: báo một lần, có chuông. Trang Hỏi Mentor có dòng báo kèm nút; ở trang khác thì thẻ có nút mở trang */
      const tellShut = (t) => { clip(CHIME); if ((!onPage || scrollY > 300) && A.toast) A.toast(t, { type: 'warn', long: true, key: 'mq-shut', action: onPage ? undefined : { label: tx('tSee'), fn: () => { A.loc.hash = '#/hoi-mentor'; } } }); };
      if (e && shut(e) && liveNow().length) { if (shutK !== e.id + e.want) { shutK = e.id + e.want; tellShut(tx('wShut', { room: roomLabel(roomsAll().find((x) => x.id === e.want)) })); } }
      if (e) leftK = e.id; else if (leftK) { if (lm && lm.id === leftK && lm.status === 'left' && lm.endWhy === 'closed') tellShut(tx(A.mq.noQ(lm.text) ? 'nClosedNo' : 'nClosed', { next: askTxt() })); leftK = ''; }
    }
    /* Mentor vừa gửi lời dặn hoặc tài liệu: báo một lần (lần đầu chỉ ghi mốc, không báo việc cũ) */
    try {
      /* Đang trong phòng: tài liệu, bài luyện hiện ngay ở cột công cụ cạnh video, không bật thông báo có nút dẫn ra khỏi trang phòng */
      const inRm = (() => { const m0 = mine(d); return !!(m0 && m0.status === 'in' && document.querySelector('.mq-tools')); })(); /* chỉ khi cột công cụ đang hiện; F5, Zoom lỗi thì vẫn báo */
      if (A.mhwSync) A.mhwSync(d.list.concat(d.hist).filter((x) => x.me && x.hw && x.hw.t), (h, x) => inRm ? null : A.toast(tx('hwNew', { who: x.noteBy || 'Mentor', dang: ((A.QTYPES || {})[h.t] || {}).name || '' }), { type: 'info', long: true, action: { label: tx('tSee'), fn: () => { A.loc.hash = A.url.practice(); } } }));
      const got = d.list.concat(d.hist).filter((x) => x.me && x.noteAt && (x.tip || (x.docs || []).length)), top = got.reduce((m, x) => (x.noteAt > m.noteAt ? x : m), { noteAt: 0 });
      const seen = +localStorage.getItem('itts-mq-tipseen') || 0;
      if (top.noteAt > seen) { localStorage.setItem('itts-mq-tipseen', top.noteAt); if (seen && !inRm) A.toast(tx('tipNew', { who: top.noteBy || 'Mentor' }), { type: 'info', long: true, action: { label: tx('tSee'), fn: () => { A.loc.hash = A.url.mentor(); } } }); }
      else if (!seen) localStorage.setItem('itts-mq-tipseen', 1);
    } catch (x) { /* bỏ qua */ }
    if (onPage && autoGo) { const b = document.querySelector('[data-mqa="enter"]'); if (b) { autoGo = false; b.click(); } else if (!e || e.status !== 'call') autoGo = false; }
    ngheGiay.forEach((f) => f(d));
  };
  /* Trang Hỏi Mentor đang mở (next/man/hoi-mentor) nghe nhịp mỗi giây; trả về hàm thôi nghe */
  const ngheGiay = new Set(), moiGiay = (f) => { ngheGiay.add(f); return () => ngheGiay.delete(f); };
  Object.assign(A.mq, { ring, engage, stopRing, moiGiay });
  setInterval(loop, 1000);
  addEventListener('storage', (ev) => { if (ev.key === KEY || ev.key === 'itts-mq-an' || ev.key === tabKey('vao')) loop(); });
  subs.push(loop);
})(window.App);
