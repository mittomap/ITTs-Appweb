/* =========================================================
   Hỏi Mentor qua Zoom: máy chủ CHẠY THỬ bằng Google Apps Script (cùng dự án Apps Script với Sheet nhận đăng ký của web).
   Bản chính thức sẽ chuyển sang Next.js trên Vercel + Supabase (xem docs/07-dac-ta-mentor-zoom.md trong repo app).

   File này là một file .gs riêng (đặt tên mentor.gs) nằm chung dự án với file nhận đăng ký (google-apps-script.gs).
   Cả dự án chỉ có MỘT hàm doGet và MỘT hàm doPost (ở file nhận đăng ký). Hai hàm đó chuyển mọi yêu cầu có
   action bắt đầu bằng "mentor_" sang hàm mentorRoute(e) ở file này. File này KHÔNG khai báo doGet / doPost.

   Việc của file này:
   - Giữ hàng chờ và tin nhắn hỏi Mentor (2 tab mới trong Sheet: "Mentor hang cho", "Mentor cau hoi"; tự tạo khi chạy lần đầu).
   - Chạy luật hàng chờ theo giờ Việt Nam: gọi vào phòng, gọi lại, bỏ lượt, hết giờ lượt, hết ca chuyển tin nhắn hỏi Mentor.
   - Ký vé Zoom Meeting SDK (JWT) khi học viên được vào phòng. Khóa Zoom KHÔNG nằm trong mã:
     đặt ở Cài đặt dự án › Thuộc tính tập lệnh (Script Properties):
       ZOOM_SDK_KEY      Client ID của app Meeting SDK (Zoom Marketplace)
       ZOOM_SDK_SECRET   Client Secret của app đó
       MENTOR_KEY        mật khẩu cho Mentor / quản trị (ít nhất 8 ký tự), nhập một lần ở admin › Điều hành Mentor
       (Từ 30/12/2026: khóa Zoom và phòng đổi ngay ở admin › Mentor › Đang trực › Phòng và tài khoản Zoom, máy chủ tự ghi các thuộc tính này)
       ROOM_p1, ROOM_p2, ROOM_p3  phòng Zoom của từng phòng trong app (mã phòng p1, p2, p3 như trong admin › Khung giờ & phòng Mentor),
                         dạng: số phòng họp|mật mã|link mời (link mời để học viên trên điện thoại mở bằng app Zoom), ví dụ
                         81234567890|abc123|https://us06web.zoom.us/j/81234567890?pwd=xxxx
                         thêm phần thứ 4 là tên phòng hiện trong app (tên Mentor), ví dụ ...?pwd=xxxx|Thầy Luân - Mentor
                         (có khóa API Zoom thì app tự đọc tên cuộc họp, không cần phần này). Phòng chưa có ROOM_ thì app ẩn.
   - Cài đặt (khung giờ, ngày trực, phòng, số giây chờ, số lần gọi, thời lượng lượt...) do trang quản trị app gửi lên (action mentor_cfg)
     và lưu ở Script Properties MENTOR_CFG. Sửa cài đặt trong admin app, mở trang Điều hành Mentor là máy chủ nhận bản mới.
   - Tên phòng và tên mentor lấy theo Zoom (không nhập tay): nếu đặt thêm 3 khóa của app Server-to-Server OAuth
       ZOOM_API_ACCOUNT, ZOOM_API_ID, ZOOM_API_SECRET
     thì máy chủ đọc tên cuộc họp (topic) của từng phòng, lưu đệm 6 giờ; tên mentor hiện trong app chính là tên phòng Zoom
     (đặt tên cuộc họp kiểu "Cô Lan - Viết, Nói"). Không đặt thì app hiện tên phòng trong admin ("Phòng 1, Phòng 2").
   - Mentor theo ngày: lượt vào phòng đầu tiên trong ngày trừ 1 ngày (app tự trừ và gửi session=1), các lượt sau cùng ngày
     không trừ. Mỗi lượt tối đa turnMins phút, hỏi tiếp thì xếp hàng lại. App báo "enter" khi Zoom trong app báo đã vào phòng (máy tính)
     hoặc khi học viên mở app Zoom (điện thoại), báo "end" khi Zoom báo đã rời phòng. Có sai sót thì admin cộng bù (tab "Mentor cong bu": số buổi, lý do, người cộng, giờ).
   - Học viên chọn "Phòng nào trống trước" hoặc đích danh một phòng (want), đang chờ đổi phòng được một lần (move), xếp lại cuối hàng.
   - Phòng có khung giờ riêng (rooms[].slots, vd. Phòng đặc biệt) mở theo giờ riêng; phòng khác theo các ca chung.

   Giới hạn của bản chạy thử (ghi rõ trong docs/07):
   - Chưa có tài khoản đăng nhập: học viên nhận diện bằng mã ngẫu nhiên lưu trong trình duyệt (uid); quyền dùng gói Mentor
     và lượt hỏi thử do app kiểm, máy chủ chưa kiểm.
   - Tệp đính kèm chỉ lưu tên tệp.
   - Hạn mức Apps Script (tài khoản Google thường): khoảng 30 yêu cầu chạy cùng lúc; app hỏi máy chủ 4 giây/lần khi đang ở
     trang Hỏi Mentor hoặc đang trong hàng, 30 giây/lần ở trang khác. Đủ cho chạy thử vài chục học viên.
   ========================================================= */
var MQ_TZ = 'Asia/Ho_Chi_Minh';
var MQ_TAB_Q = 'Mentor hang cho';
var MQ_TAB_A = 'Mentor cau hoi';
var MQ_TAB_C = 'Mentor cong bu';
var MQ_HEAD_C = ['Mã', 'Lúc', 'Học viên', 'Lượt liên quan', 'Số buổi cộng', 'Lý do', 'Người cộng', 'Dữ liệu (app đọc, đừng sửa)'];
var MQ_HEAD_Q = ['Mã', 'Ngày', 'Xếp hàng lúc', 'Học viên', 'Kỹ năng', 'Câu hỏi', 'Ngữ cảnh', 'Trạng thái', 'Phòng', 'Số lần gọi', 'Vào phòng lúc', 'Kết thúc lúc', 'Lý do kết thúc', 'Dữ liệu (app đọc, đừng sửa)'];
var MQ_TAB_I = 'Mentor su co';
var MQ_HEAD_I = ['Mã', 'Lúc', 'Mentor', 'Phòng', 'Loại', 'Nội dung', 'Trạng thái', 'Người xử lý', 'Dữ liệu (app đọc, đừng sửa)'];
var MQ_HEAD_A = ['Mã', 'Gửi lúc', 'Học viên', 'Kỹ năng', 'Câu hỏi', 'Ngữ cảnh', 'Nguồn', 'Trạng thái', 'Trả lời', 'Người trả lời', 'Trả lời lúc', 'Dữ liệu (app đọc, đừng sửa)'];
var MQ_STATUS = { wait: 'Đang chờ', call: 'Đang gọi, mời sẵn sàng', 'in': 'Trong phòng', done: 'Xong lượt', skip: 'Bỏ lượt', left: 'Rời hàng' };
var MQ_ASTATUS = { 'new': 'Chờ trả lời', ans: 'Đã trả lời', off: 'Học viên rút lại' };
var MQ_MIN = 60000;

/* ---------- Cổng vào: doGet / doPost của file nhận đăng ký gọi hàm này ---------- */
var MQ_ADM_ACT = /^mentor_(admin|cfg|pause|next|callto|remove|finish|answer|credit|host|live|roomset|zoomget|zoomset|turnnote|me|issue|team|teamset|issuedone|kick)$/;
/* Nhân viên gọi (khóa phiên nv1....): nv.gs xét vai trò trước, sửa câu trả lời lúc ra */
function mentorRoute(e) {
  var p = (e && e.parameter) || {}, cua;
  /* Chuyển sang máy chủ thử (chuyen.gs); đã chuyển thì mọi yêu cầu sang bên đó */
  if (typeof chuyenTiep === 'function') { try { var ch = p.action === 'mentor_chuyen' ? chuyenRoute(p) : chuyenTiep(p); if (ch) return mqOut(ch); } catch (err) { return mqOut({ ok: false, error: 'net' }); } }
  try { cua = typeof nvCua === 'function' ? nvCua(p) : null; } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); }
  if (!cua) return mentorRe(p); MQ_RA = cua; try { return mentorRe(p); } finally { MQ_RA = null; }
}
var MQ_RA = null;
function mentorRe(p) {
  /* Luồng [afi]: mã sai, mật khẩu sai và các yêu cầu chỉ đọc trả lời luôn, không giữ khóa ghi (khóa này Hỏi Mentor cũng dùng) */
  if (/^mentor_afi_/.test(String(p.action || '')) && !p.nvTT && typeof afiQuick === 'function') { try { var quick = afiQuick(p); if (quick) return mqOut(quick); } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); } }
  /* Tài liệu, bài giao cuối buổi: bai.gs */
  if (/^mentor_bai_/.test(String(p.action || ''))) { if (typeof bnQuick !== 'function') return mqOut({ ok: false, error: 'action' }); try { var bq = bnQuick(p); if (bq) return mqOut(bq); } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); } }
  /* Đăng ký thi: thi.gs */
  if (/^mentor_thi_/.test(String(p.action || ''))) { if (typeof thiQuick !== 'function') return mqOut({ ok: false, error: 'action' }); try { var tq0 = thiQuick(p); if (tq0) return mqOut(tq0); } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); } }
  /* Mật khẩu quản trị, mã Mentor sai: trả lời (và chờ chống dò) trước khi lấy khóa ghi, để một trang nhập sai mật khẩu không làm học viên phải đợi */
  var act0 = String(p.action || '');
  if (MQ_ADM_ACT.test(act0) && !mqWho(p)) return mqOut({ ok: false, error: 'key' });
  if ((/^mentor_ord_(list|paid|off|back|lack|refund)$/.test(act0) || /^mentor_hoi_(list|del|clear|rplist|rpset|rpdel)$/.test(act0)) && !(typeof afiAdminOk === 'function' ? afiAdminOk(p.key) : (mqProp('MENTOR_KEY').length >= 8 && String(p.key || '') === mqProp('MENTOR_KEY')))) { Utilities.sleep(1200); return mqOut({ ok: false, error: 'key' }); }
  /* Mở app: đọc tài khoản học viên không cần giữ khóa ghi (tk.gs); trả null khi phải ghi */
  if (act0 === 'mentor_tk_get' && typeof tkQuick === 'function') { try { var tq = tkQuick(p); if (tq) return mqOut(tq); } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); } }
  if (/^mentor_tk_(ds|xem)$/.test(act0) && typeof tkDoc === 'function') { try { return mqOut(tkDoc(p)); } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); } }
  /* Mã giới thiệu (ma.gs): hỏi trước khi tạo tài khoản, danh sách cho quản trị */
  if (((act0 === 'mentor_tk_ma' && String(p.xem) === '1') || act0 === 'mentor_tk_mads') && typeof maDoc === 'function') { try { return mqOut(maDoc(p)); } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); } }
  /* Nhân viên (nv.gs): ai đang đăng nhập, danh sách */
  if (/^mentor_nv_(cua|toi|ds|sale|cho)$/.test(act0) && typeof nvDoc === 'function') { try { return mqOut(nvDoc(p)); } catch (err) { return mqOut({ ok: false, error: String((err && err.message) || err) }); } }
  /* Hỏi thử máy chủ và xem hàng chờ mà không có gì phải ghi: trả lời ngay, không xếp hàng chờ khóa ghi. Trước đây mọi máy đang mở app đều chờ chung một khóa,
     đông người là quá 12 giây, app học viên tưởng mất máy chủ (anh báo 23/12/2026) */
  if (act0 === 'mentor_ping' || act0 === 'mentor_state') { try { var mq0 = act0 === 'mentor_ping' ? mqHandle(p) : mqStateQuick(p); if (mq0) return mqOut(mq0); } catch (err) { /* lỗi lúc đọc nhanh: đi đường thường bên dưới */ } }
  /* Xem cấu hình Zoom: hỏi Zoom vài lần nên không giữ khóa ghi */
  if (act0 === 'mentor_zoomget') { try { return mqOut(mqWho(p).admin ? { ok: true, zcf: mqZoomXem(mqCfg()) } : { ok: false, error: 'Chỉ quản trị xem được cấu hình Zoom.' }); } catch (err) { return mqOut({ ok: false, error: 'Chưa đọc được cấu hình Zoom, thử lại sau.' }); } }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return mqOut({ ok: false, error: 'busy' });
  try {
    /* Luồng [afi] tài trợ thành viên: action mentor_afi_... xử lý ở afi.gs (cùng khóa ghi) */
    if (/^mentor_afi_/.test(String(p.action || ''))) return mqOut(p.nvTT ? nvAfi(p) : typeof afiHandle === 'function' ? afiHandle(p) : { ok: false, error: 'action' });
    if (/^mentor_bai_/.test(String(p.action || ''))) return mqOut(bnHandle(p));
    if (/^mentor_thi_/.test(String(p.action || ''))) return mqOut(thiHandle(p));
    /* Đơn chuyển khoản QR: action mentor_ord_... xử lý ở order.gs (cùng khóa ghi) */
    if (/^mentor_ord_/.test(String(p.action || ''))) return mqOut(typeof ordRoute === 'function' ? ordRoute(p) : { ok: false, error: 'action' });
    /* Tài khoản học viên (đổi máy, mất máy): action mentor_tk_... xử lý ở tk.gs */
    if (/^mentor_tk_/.test(String(p.action || ''))) return mqOut(typeof tkRoute === 'function' ? tkRoute(p) : { ok: false, error: 'action' });
    /* Nhân viên: action mentor_nv_... xử lý ở nv.gs */
    if (/^mentor_nv_/.test(String(p.action || ''))) return mqOut(typeof nvRoute === 'function' ? nvRoute(p) : { ok: false, error: 'action' });
    /* Câu trợ lý bé chưa trả lời được: action mentor_hoi_... xử lý ở hoi.gs */
    if (/^mentor_hoi_/.test(String(p.action || ''))) return mqOut(typeof hoiRoute === 'function' ? hoiRoute(p) : { ok: false, error: 'action' });
    return mqOut(mqHandle(p));
  } catch (err) {
    return mqOut({ ok: false, error: String((err && err.message) || err) });
  } finally {
    lock.releaseLock();
  }
}

function mqOut(o) {
  if (MQ_RA) o = MQ_RA(o);
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function mqProp(k) { return PropertiesService.getScriptProperties().getProperty(k) || ''; }

/* ---------- Cài đặt (admin app gửi lên) ---------- */
function mqCfg() {
  var c = {};
  try { c = JSON.parse(mqProp('MENTOR_CFG') || '{}') || {}; } catch (e) { c = {}; }
  if (!Array.isArray(c.slots)) c.slots = [{ name: 'Ca tối', from: '18:00', to: '20:00' }];
  if (!Array.isArray(c.rooms)) c.rooms = [{ id: 'p1', name: 'Phòng 1' }, { id: 'p2', name: 'Phòng 2' }];
  return c;
}
/* Phòng dùng được: bật trong admin, đã có ROOM_<mã> và khóa Zoom trong Script Properties. Phòng chưa nối Zoom thì Mentor không vào trực, học viên không xếp hàng được
   (22/12/2026: trước đây chưa nối phòng nào thì nhận hết, học viên chờ tới lượt mới biết không vào được) */
function mqRooms(C) {
  var all = (C.rooms || []).filter(function (r) { return r && r.on !== false && r.id; });
  return mqZoomReady() ? all.filter(function (r) { return !!mqProp('ROOM_' + r.id); }) : [];
}
function mqSlots(C) { return (C.slots || []).filter(function (s) { return s && s.on !== false && s.from && s.to; }); }

/* ---------- Giờ Việt Nam ---------- */
function mqDay(t) { return Utilities.formatDate(new Date(t), MQ_TZ, 'yyyy-MM-dd'); }
function mqAt(day, hm) { return Date.parse(day + 'T' + (String(hm).length === 4 ? '0' + hm : hm) + ':00+07:00'); }
function mqWeekday(t) { var u = +Utilities.formatDate(new Date(t), MQ_TZ, 'u'); return u === 7 ? 0 : u; } // 0 = Chủ nhật
/* Khung giờ của từng phòng: phòng có slots riêng theo giờ riêng, phòng khác theo các ca chung (giống src/js/mentorq.js) */
function mqOwn(r) { return Array.isArray(r.slots) ? r.slots.filter(function (s) { return s && s.on !== false && s.from && s.to; }) : []; }
/* Phòng mở khi có Mentor đang trực ở phòng đó (bấm Bắt đầu ca trực ở admin › Điều hành Mentor), trong hay ngoài khung giờ đều được.
   Khung giờ chỉ để ghi "Trong giờ" / "Ngoài giờ". Mỗi phòng một Mentor: S.live[phòng] = { at: nhịp cuối, by: tên, cid: mã máy }.
   Trang Điều hành gửi nhịp (live=p1, cid=…) mỗi lần cập nhật; quá MQ_LIVE_MS không có nhịp (đóng trang, mất mạng) thì phòng tự tắt */
var MQ_LIVE = {}, MQ_LIVE_MS = 3 * 60 * 1000; /* 18/12/2026 (anh hỏi Mentor tắt tab): 10 phút còn 3 phút; không tắt ngay vì F5, rớt mạng ngắn, tab nền bị trình duyệt làm chậm (~1 nhịp/phút) */
function mqLiveAt(id) { var v = MQ_LIVE[id]; return v && typeof v === 'object' ? +v.at || 0 : +v || 0; }
function mqLiveOn(id, t) { return (t || Date.now()) - mqLiveAt(id) < MQ_LIVE_MS; }
function mqLiveNow(C, t) { return mqRooms(C).filter(function (r) { return mqLiveOn(r.id, t); }).map(function (r) { return r.id; }); }
function mqLiveWho(C, t) { var o = {}; mqLiveNow(C, t).forEach(function (id) { var v = MQ_LIVE[id] || {}; o[id] = { by: String(v.by || 'Mentor'), cid: String(v.cid || ''), pause: +v.pause || 0, fix: Date.now() - (+v.zx || 0) < MQ_SEEN_MS && !mqZkOn(id) ? 1 : 0 }; }); return o; }
function mqWins(C, day) {
  var R = mqRooms(C), plain = R.filter(function (r) { return !mqOwn(r).length; }).map(function (r) { return r.id; }), W = [];
  mqSlots(C).forEach(function (s) { if (plain.length) W.push({ start: mqAt(day, s.from), end: mqAt(day, s.to), rooms: plain }); });
  R.forEach(function (r) { mqOwn(r).forEach(function (s) { W.push({ start: mqAt(day, s.from), end: mqAt(day, s.to), rooms: [r.id] }); }); });
  return W;
}
function mqDayOn(C, t) { var D = C.days; return !(Array.isArray(D) && D.length && D.map(Number).indexOf(mqWeekday(t)) < 0); }
function mqRoomOpen(C, id, t) { return C.on !== false && mqLiveOn(id, t); }
function mqNowSlot(C, t) {
  if (C.on === false) return null;
  return mqLiveNow(C, t).length ? { start: t, end: t + 60 * MQ_MIN } : null;
}
/* Người chọn đích danh một phòng đang đóng thì vào phòng nào trống trước */
function mqFits(C, e, roomId, t) { return !e.want || e.want === roomId || !mqRoomOpen(C, e.want, t); }

/* ---------- Dữ liệu: bộ nhớ đệm (nhanh) + Sheet (lưu lâu) ---------- */
function mqLoad() {
  var c = CacheService.getScriptCache().get('mq_state');
  if (c) { try { return JSON.parse(c); } catch (e) { /* đọc lại từ Sheet */ } }
  return mqFromSheet();
}
function mqTab(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); sh.hideColumns(head.length); }
  return sh;
}
function mqRows(sh, n) {
  var last = sh.getLastRow(); if (last < 2) return [];
  return sh.getRange(2, n, last - 1, 1).getValues().map(function (r) { try { return JSON.parse(r[0]); } catch (e) { return null; } }).filter(Boolean);
}
function mqFromSheet() {
  var today = mqDay(Date.now());
  var Q = mqRows(mqTab(MQ_TAB_Q, MQ_HEAD_Q), MQ_HEAD_Q.length), Aa = mqRows(mqTab(MQ_TAB_A, MQ_HEAD_A), MQ_HEAD_A.length), Cc = mqRows(mqTab(MQ_TAB_C, MQ_HEAD_C), MQ_HEAD_C.length);
  /* Câu đang chờ trả lời luôn được giữ, dù cũ; câu đã xong thì lấy 150 câu gần nhất. fresh: vừa đọc lại từ Sheet, chưa biết phòng nào đang trực (xem mqTick) */
  var cut = Aa.length - 150; Aa = Aa.filter(function (a, i) { return i >= cut || a.status === 'new'; });
  return {
    day: today, fresh: Date.now(),
    list: Q.filter(function (e) { return e.day === today; }),
    hist: Q.filter(function (e) { return e.day !== today && (e.status === 'done' || e.status === 'skip' || (e.status === 'left' && e.endWhy === 'closed')); }).slice(-150),
    asks: Aa,
    cred: Cc.slice(-300)
  };
}
/* Ghi: bộ nhớ đệm giữ toàn bộ trạng thái (tối đa ~90 KB), Sheet ghi từng dòng đã đổi (tìm theo mã ở cột A) */
function mqSave(S, changed) {
  S.cred = S.cred || [];
  /* Giới hạn của Google là 100 KB mỗi khóa, chữ có dấu tính 2 đến 3 byte. Bỏ bớt theo thứ tự: lịch sử cũ, câu đã trả lời hoặc đã rút, ghi nhận cộng bù cũ; câu đang chờ trả lời bỏ sau cùng (vẫn còn trong Sheet) */
  var size = mqBytes(JSON.stringify(S)), drop = function (L, keep, ok) { if (L.length <= keep) return false; for (var i = 0; i < L.length; i++) if (!ok || ok(L[i])) { size -= mqBytes(JSON.stringify(L[i])) + 1; L.splice(i, 1); return true; } return false; };
  while (size > 95000 && (drop(S.hist, 0) || drop(S.asks, 20, function (a) { return a.status !== 'new'; }) || drop(S.cred, 100) || drop(S.asks, 20))) { /* bớt dần */ }
  CacheService.getScriptCache().put('mq_state', JSON.stringify(S), 21600);
  var shQ = null, shA = null, shC = null;
  Object.keys(changed).forEach(function (id) {
    var x = changed[id], k = id.charAt(0), isAsk = k === 'a' || k === 'h', isCred = k === 'c';
    var sh = isCred ? (shC = shC || mqTab(MQ_TAB_C, MQ_HEAD_C)) : isAsk ? (shA = shA || mqTab(MQ_TAB_A, MQ_HEAD_A)) : (shQ = shQ || mqTab(MQ_TAB_Q, MQ_HEAD_Q));
    var row = isCred ? mqCredRow(x) : isAsk ? mqAskRow(x) : mqEntryRow(x);
    var f = sh.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext();
    if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row);
  });
}
function mqBytes(s) { return unescape(encodeURIComponent(s)).length; }
function mqTxt(v) { v = String(v == null ? '' : v).slice(0, 2000); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function mqTime(t) { return t ? Utilities.formatDate(new Date(t), MQ_TZ, 'dd/MM/yyyy HH:mm') : ''; }
function mqCtxTxt(c) { return c ? [c.where, c.q ? '"' + c.q + '"' : '', c.mine ? 'Chọn: ' + c.mine : ''].filter(String).join(' · ') : ''; }
function mqEntryRow(e) {
  return [e.id, e.day, mqTime(e.at), mqTxt(e.name), mqTxt(e.skill), mqTxt(e.text), mqTxt(mqCtxTxt(e.ctx)), MQ_STATUS[e.status] || e.status, (e.room || '') + (e.want ? ' (chọn ' + e.want + ')' : ''), e.calls || 0, mqTime(e.inAt), mqTime(e.endAt), e.endWhy || '', JSON.stringify(e)];
}
function mqCredRow(c) { return [c.id, mqTime(c.at), mqTxt(c.name), c.entry || '', c.n || 1, mqTxt(c.why), mqTxt(c.by), JSON.stringify(c)]; }
function mqAskRow(a) {
  var cur = a.more && a.more.length ? a.more[a.more.length - 1] : a;
  var q = a.text + (a.adds || []).map(function (x) { return '\n[Bổ sung] ' + x.text; }).join('') + (a.more || []).map(function (m) { return '\n[Hỏi thêm] ' + m.text; }).join('');
  return [a.id, mqTime(a.at), mqTxt(a.name), mqTxt(a.skill), mqTxt(q), mqTxt(mqCtxTxt(a.ctx)), a.from || '', MQ_ASTATUS[a.status] || a.status, mqTxt(cur.answer || ''), mqTxt(cur.ansBy || ''), mqTime(cur.ansAt), JSON.stringify(a)];
}
/* Mã ngẫu nhiên. Trước 22/12/2026 mã đếm tiếp từ mã lớn nhất trong Sheet, sau vài lần đọc lại thì tràn số và hai học viên có thể trùng mã */
function mqId(S, p) { return p + Utilities.getUuid().replace(/-/g, '').slice(0, 12); }

/* ---------- Luật theo thời gian (chạy mỗi lần có yêu cầu) ---------- */
function mqTick(S, C, ch) {
  var now = Date.now(), today = mqDay(now), T = Math.max(1, +C.turnMins || 10) * MQ_MIN;
  var callMs = Math.max(10, +C.callSecs || 30) * 1000, maxCalls = Math.max(1, +C.maxCalls || 2);
  /* Vừa đọc lại từ Sheet (bộ nhớ đệm bị Google xóa giữa ca): chờ nhịp của trang Mentor trong 1 phút rồi mới kết luận là hết Mentor trực, không giải tán hàng chờ */
  var grace = S.fresh && now - S.fresh < 60000 && !mqLiveNow(C, now).length; if (S.fresh && !grace) delete S.fresh;
  if (S.day !== today) { /* qua ngày mới: phòng còn Mentor trực thì hàng chờ và lượt đang diễn ra giữ nguyên; không thì người còn chờ chuyển thành tin nhắn hỏi Mentor, lượt xong vào lịch sử */
    var goOn = grace || !!mqNowSlot(C, now), keepL = [];
    S.list.forEach(function (e) {
      if (goOn && /^(wait|call|in)$/.test(e.status)) { e.day = today; ch[e.id] = e; keepL.push(e); return; }
      if (e.status === 'in') { e.status = 'done'; e.endAt = now; e.endWhy = 'closed'; e.run = false; ch[e.id] = e; }
      if (e.status === 'wait' || e.status === 'call') { e.status = 'left'; e.endAt = now; e.endWhy = 'closed'; ch[e.id] = e; mqToAsk(S, e, ch); }
      if (e.status === 'done' || e.status === 'skip' || (e.status === 'left' && e.endWhy === 'closed')) S.hist.push(e);
    });
    S.list = keepL; S.day = today;
  }
  if (grace) return;
  S.list.forEach(function (e) {
    if (e.status === 'call' && now - (+e.zSeen || 0) < 10000) e.callAt = now; /* Mentor đang thấy học viên trong Zoom (yêu cầu vào phòng còn trên đường): không tính là lỡ gọi */
    if (e.status === 'call' && now - e.callAt >= callMs) {
      if (e.calls >= maxCalls) { e.status = 'skip'; e.endAt = now; e.endWhy = 'nocall'; } else { e.calls += 1; e.callAt = now; e.ackAt = 0; }
      ch[e.id] = e;
    }
    /* Thầy rời phòng quá MQ_BACK_MS (mất mạng lâu, kết thúc ca, quản trị kết thúc phòng): học viên đang được mời hoặc đang trong phòng
       về lại hàng chờ, giữ nguyên chỗ cũ (đầu hàng) và thời gian đã dùng, được mời lại vào phòng trống kế tiếp */
    if ((e.status === 'call' || e.status === 'in') && e.room && now - mqLiveAt(e.room) > (mqLiveOn(e.room, now) ? MQ_BACK_MS : 0)) mqBack(e, ch);
    if (e.status === 'in') mqClock(e, now, T, ch);
  });
  if (!mqNowSlot(C, now)) {
    S.list.forEach(function (e) { if (e.status === 'wait' || e.status === 'call') { e.status = 'left'; e.endAt = now; e.endWhy = 'closed'; ch[e.id] = e; mqToAsk(S, e, ch); } });
  } else if (C.autoNext) mqRooms(C).forEach(function (r) { mqCallNext(S, C, r.id, ch); });
}
/* Đồng hồ lượt chỉ chạy khi cả thầy và học viên cùng trong phòng (e.used = số ms đã dùng). Ai rớt thì dừng, e.pz cho biết ai đang vắng
   ('m' thầy, 's' học viên). Học viên vắng quá MQ_GONE_MS thì lượt tự kết thúc, phần chưa dùng không bị tính là đã học */
var MQ_SEEN_MS = 40000, MQ_ZOUT_MS = 6000, MQ_SBEAT_MS = 8000, MQ_BACK_MS = 3 * 60000, MQ_GONE_MS = 5 * 60000;
/* Trang thầy báo đã vào phòng Mentor (Zoom trong trang đã mở xong) trong 40 giây gần nhất */
function mqZkOn(id, t) { var L = MQ_LIVE[id]; return !!(L && typeof L === 'object' && (t || Date.now()) - (+L.zk || 0) < MQ_SEEN_MS); }
/* Nhận lượt cuối: ca trực có giờ kết thúc (khung giờ trực của hôm nay). Chỉ nhận thêm người còn kịp bắt đầu lượt trước giờ hết ca trừ lastMins phút.
   Tính lại ở mỗi yêu cầu: có người rời hàng, lượt xong sớm thì chỗ trống mở lại. Người bị từ chối trước được giữ chỗ trước (S.late, theo thứ tự),
   được báo có chỗ và giữ chỗ MQ_LATE_HOLD; quá hạn không vào thì nhường người kế tiếp */
var MQ_LATE_HOLD = 3 * 60000;
function mqHoursEnd(C, t) {
  if (!mqDayOn(C, t)) return 0;
  var end = 0; mqWins(C, mqDay(t)).forEach(function (w) { if (t >= w.start && t < w.end && w.end > end) end = w.end; });
  return end; /* Ngoài khung giờ mà còn Mentor trực thì không giới hạn lượt cuối: thầy còn trực là còn nhận (16/12/2026) */
}
/* Số người còn nhận thêm được trước giờ hết ca (-1 = không giới hạn: ngoài khung giờ hoặc chưa đặt khung giờ) */
function mqLateRoom(S, C, now) {
  var end = mqHoursEnd(C, now); if (!end) return -1;
  var T = Math.max(1, +C.turnMins || 10) * MQ_MIN, cut = end - Math.max(0, C.lastMins == null ? +C.turnMins || 10 : +C.lastMins) * MQ_MIN;
  var R = mqLiveNow(C, now); if (!R.length) return -1;
  var free = R.map(function (id) { var x = S.list.filter(function (e) { return e.room === id && (e.status === 'in' || e.status === 'call'); })[0]; return !x ? now : x.status === 'in' ? Math.max(now, now + T - (+x.used || 0)) : now + T; });
  var add = function () { var k = 0; free.forEach(function (f, i) { if (f < free[k]) k = i; }); var st = free[k]; free[k] += T; return st; };
  S.list.filter(function (e) { return e.status === 'wait'; }).forEach(function () { add(); });
  var n = 0; while (n < 50 && add() <= cut) n++;
  return n;
}
/* Người bị từ chối vì sắp hết ca: { owner, at, okAt }. Trả về chỗ người này được nhận (true/false) và đánh dấu người được báo có chỗ */
function mqLateTidy(S, now, room) {
  S.late = (S.late || []).filter(function (x) { return x && x.day === S.day && !(x.okAt && now - x.okAt > MQ_LATE_HOLD) && !S.list.some(function (e) { return e.owner === x.owner && (e.status === 'wait' || e.status === 'call' || e.status === 'in'); }); });
  if (room >= 0) S.late.forEach(function (x, i) { if (i < room && !x.okAt) x.okAt = now; });
}
function mqLateCan(S, owner, room) {
  if (room < 0) return true;
  var i = -1; (S.late || []).forEach(function (x, k) { if (x.owner === owner && i < 0) i = k; });
  return i >= 0 ? i < room : (S.late || []).length < room;
}

function mqClock(e, now, T, ch) {
  var L = MQ_LIVE[e.room] || {}, mOk = now - mqLiveAt(e.room) < MQ_SEEN_MS;
  var zKnown = L && now - (+L.zk || 0) < MQ_SEEN_MS; /* trang thầy đang mở Zoom nhúng: thấy được ai trong phòng */
  var zTrust = L && now - (+L.zr || 0) < MQ_SEEN_MS; /* ... và danh sách người tin được (chủ trì, Zoom đang nối) */
  /* Đã từng thấy học viên trong Zoom (zSeen) và trang thầy vẫn đang báo: học viên vắng ngay khi các lần báo gần nhất của thầy không còn tên học viên quá MQ_ZOUT_MS
     (không chờ hết 40 giây, không phụ thuộc nhịp hỏi của trang thầy). Chưa từng thấy (tên Zoom không khớp mã lượt): dựa vào nhịp của trang học viên như cũ. Bộ kiểm: scripts/mentor-e2e.js */
  /* Vắng nhanh (6 giây) chỉ khi: đã từng thấy trong Zoom, danh sách tin được, ít nhất 2 lần báo liên tiếp không có tên (Zoom chập chờn một nhịp không tính), và
     trang học viên cũng không còn báo đang ở phòng (sSeen: Zoom trong trang 8 giây, app Zoom sWin) — học viên dùng app Zoom điện thoại hay tên không khớp vẫn được tính có mặt */
  var zOut = zTrust && +e.zSeen > 0 && (+e.zMiss || 0) >= 2 && (+L.zr || 0) - (+e.zSeen || 0) >= MQ_ZOUT_MS;
  var sBeat = now - (+e.sSeen || 0) < (+e.sWin > MQ_SEEN_MS ? +e.sWin : MQ_SBEAT_MS);
  var sOk = zKnown && +e.zSeen ? !zOut || sBeat : zKnown ? now - (+e.sSeen || 0) < 15000 : now - (+e.sSeen || +e.inAt || 0) < (+e.sWin || MQ_SEEN_MS);
  var run = mOk && sOk, pz = !mOk ? 'm' : !sOk ? 's' : '';
  /* Chỉ cộng tới lần cuối còn thấy cả hai (cộng thêm một nhịp 15 giây), để thời gian lúc rớt mạng không bị tính oan */
  /* Trang Mentor đang báo ai trong Zoom (zKnown) thì biết gần đúng lúc học viên rời, chỉ cộng thêm một nhịp hỏi (4 giây): hai bên đồng hồ khớp nhau (anh 17/12/2026: Mentor dừng 4:06, học viên 4:21) */
  var sLast = Math.max(+e.zSeen || 0, +e.sSeen || 0, +e.inAt || 0), mLast = mqLiveAt(e.room), upto = Math.min(now, sLast + (zKnown ? 4000 : 15000), mLast + 15000);
  /* Vẫn đang chạy thì cộng đủ tới lúc này (máy học viên và Mentor cũng đếm liên tục từ mốc máy chủ); chỉ khi vừa dừng mới cắt về lần cuối còn thấy.
     Trước đây luôn cắt về lần cuối thấy + 4 giây nên khi nhịp hỏi của học viên thưa hơn 4 giây, máy chủ cộng thiếu và đồng hồ hai bên nhảy lùi (anh 17/12/2026: "đếm hơi sớm, sau đó lại reset lại") */
  if (e.run && e.tick) e.used = (+e.used || 0) + Math.max(0, Math.min((run ? now : upto) - e.tick, MQ_SEEN_MS));
  if (!!e.run !== run || (e.pz || '') !== pz) ch[e.id] = e;
  e.run = run; e.pz = pz; e.tick = now;
  if (sOk) e.sGone = 0; else if (!e.sGone) e.sGone = now;
  if ((+e.used || 0) >= T) { e.status = 'done'; e.endAt = now; e.endWhy = 'time'; e.run = false; ch[e.id] = e; }
  else if (e.sGone && now - e.sGone > MQ_GONE_MS) { e.status = 'done'; e.endAt = now; e.endWhy = 'gone'; e.lost = 1; e.run = false; ch[e.id] = e; }
}
function mqBack(e, ch) {
  if (e.status === 'in') { e.run = false; e.pz = ''; e.backs = (+e.backs || 0) + 1; }
  e.zSeen = 0; e.zMiss = 0; e.sGone = 0; /* vào lại phòng khác: chưa từng thấy trong Zoom phòng mới (QA 17/12/2026) */
  if (e.status === 'call' || e.callAt) e.missed = 1; /* đã được gọi mà chưa gặp được: hết ca thì trung tâm biết để cộng bù */
  e.status = 'wait'; e.room = ''; e.want = ''; e.calls = 0; e.callAt = 0; e.ackAt = 0; e.back = 1; ch[e.id] = e;
}
function mqToAsk(S, e, ch) {
  /* Học viên không ghi câu hỏi thì không có gì để trả lời: không tạo tin nhắn trống (app gửi kèm câu mặc định) */
  var tx = String(e.text || '').trim(); if (!(e.files || []).length && (!tx || tx === 'Em hỏi trực tiếp khi vào phòng.')) return;
  var a = { id: 'h' + e.id, owner: e.owner, name: e.name, skill: e.skill, text: e.text, files: e.files || [], ctx: e.ctx || null, at: Date.now(), from: 'queue', status: 'new' }; if (e.acc) a.acc = e.acc;
  S.asks.push(a); ch[a.id] = a;
}
function mqBreakMs(C) { return Math.max(5, Math.min(600, +C.breakSecs || 30)) * 1000; }
function mqCallNext(S, C, roomId, ch) {
  var now = Date.now();
  if (!mqRooms(C).some(function (r) { return r.id === roomId; }) || !mqRoomOpen(C, roomId, now)) return null;
  /* Tạm nghỉ (16/12/2026, anh chốt): chỉ breakSecs giây (mặc định 30), hết giờ thì tự nhận lại */
  if (MQ_LIVE[roomId] && +MQ_LIVE[roomId].pause) { if (now - MQ_LIVE[roomId].pause < mqBreakMs(C)) return null; MQ_LIVE[roomId].pause = 0; }
  if (!mqZkOn(roomId, now)) return null; /* thầy chưa vào phòng Mentor (Zoom trong trang chưa mở xong): không gọi học viên, tránh để học viên vào phòng trống */
  if (S.list.some(function (e) { return e.room === roomId && (e.status === 'in' || e.status === 'call'); })) return null;
  var w = S.list.filter(function (e) { return e.status === 'wait' && mqFits(C, e, roomId, now); }).sort(function (a, b) { return a.at - b.at; })[0];
  if (!w) return null;
  w.status = 'call'; w.room = roomId; w.calls = (w.calls || 0) + 1; w.callAt = Date.now(); w.ackAt = 0; ch[w.id] = w;
  return w;
}

/* ---------- Vé Zoom Meeting SDK (JWT HS256, ký bằng Client Secret) ---------- */
function mqB64(s) { return Utilities.base64EncodeWebSafe(s, Utilities.Charset.UTF_8).replace(/=+$/, ''); }
function mqZoom(roomId, role) {
  var key = mqProp('ZOOM_SDK_KEY'), sec = mqProp('ZOOM_SDK_SECRET'), R = mqProp('ROOM_' + roomId).split('|');
  var mn = String(R[0] || '').replace(/\D/g, '');
  if (!key || !sec || !mn) return null;
  var iat = Math.floor(Date.now() / 1000) - 30, exp = iat + (role ? 2 * 3600 : 1800); /* vé học viên hết hạn sau 30 phút */
  var head = mqB64(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  var body = mqB64(JSON.stringify({ appKey: key, sdkKey: key, mn: mn, role: role || 0, iat: iat, exp: exp, tokenExp: exp, video_webrtc_mode: 1 }));
  var sig = Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(head + '.' + body, sec)).replace(/=+$/, '');
  return { sdkKey: key, signature: head + '.' + body + '.' + sig, meetingNumber: mn, password: R[1] || '' }; /* không gửi link mời: học viên, thầy chỉ vào phòng trong app */
}

/* ---------- Ai đang gọi ---------- */
function mqOwner(uid) {
  uid = String(uid || '');
  if (uid.length < 16) return '';
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, uid, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
/* ---------- Tài khoản Mentor (Cổng Mentor) ----------
   MENTOR_KEY: quản trị (trang admin). Mỗi Mentor có mã đăng nhập riêng do admin tạo ở admin › Mentor & phân ca;
   máy chủ chỉ lưu bản băm (Script Properties MENTOR_TEAM), không lưu mã. Mentor chỉ điều hành phòng được phân, không sửa cài đặt, không nối Zoom. */
function mqHash(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'itts-mt|' + s, Utilities.Charset.UTF_8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join(''); }
function mqTeam() { try { var t = JSON.parse(mqProp('MENTOR_TEAM') || '[]'); return Array.isArray(t) ? t : []; } catch (e) { return []; } }
/* Token dùng thử của Cổng Mentor (anh 18/12/2026: cổng chỉ nhập token, có dòng gợi ý token dưới khung đăng nhập).
   Lưu rõ chữ (không băm) vì cổng hiện công khai; quản trị đổi hoặc xóa ở admin › Tài khoản Mentor (Lưu thay đổi gửi kèm teamset).
   Chưa đặt lần nào thì dùng mặc định mentor-12345, vào cổng với tên Mentor đầu tiên đang dùng. tok rỗng = tắt. */
var MQ_DEMO_TOK = 'mentor-12345';
function mqDemo() { var d = null; try { d = JSON.parse(mqProp('MENTOR_DEMO') || 'null'); } catch (e) { d = null; } if (!d || typeof d !== 'object') d = { tok: MQ_DEMO_TOK, id: '' }; return { tok: String(d.tok || ''), id: String(d.id || '') }; }
/* Đã chọn tên mà Mentor đó bị xóa hoặc Tạm khóa (cả Mời ra và khóa) thì token dùng thử hết dùng, không lùi sang tên khác */
function mqDemoWho() { var D = mqDemo(), T = mqTeam().filter(function (m) { return m.on !== false; }); if (!D.tok) return null; return D.id ? T.filter(function (m) { return m.id === D.id; })[0] || null : T[0] || null; }
function mqWho(p, S) {
  if (p.nvMt) { var nt = mqTeam().filter(function (m) { return m.id === p.nvMt && m.on !== false; })[0]; return nt ? { admin: false, t: nt } : null; } /* nhân viên vai trò Mentor, Giáo viên: nv.gs đặt, không nhận từ người gửi */
  var k = String(p.key || ''), ak = mqProp('MENTOR_KEY');
  if (k && ak && ak.length >= 8 && k === ak) return { admin: true };
  var D0 = mqDemo(); if (D0.tok && k === D0.tok) { var dt = mqDemoWho(); if (dt) return { admin: false, t: dt, demo: true }; }
  if (k.length >= 8) { var h = mqHash(k), t = mqTeam().filter(function (m) { return m.on !== false && m.h && m.h === h; })[0]; if (t) return { admin: false, t: t }; }
  Utilities.sleep(1200); return null;
}
function mqIsMentor(p) { return !!mqWho(p); }
/* Thống kê từng Mentor: số lượt, phút, lượt theo ngày (35 ngày gần nhất), tổng điểm đánh giá nhanh */
function mqStatGet(id) { try { return JSON.parse(mqProp('MT_STAT_' + id) || 'null') || { n: 0, m: 0, d: {}, rs: 0, rn: 0 }; } catch (e) { return { n: 0, m: 0, d: {}, rs: 0, rn: 0 }; } }
function mqStatPut(id, s) { var keys = Object.keys(s.d || {}).sort(); while (keys.length > 35) delete s.d[keys.shift()]; PropertiesService.getScriptProperties().setProperty('MT_STAT_' + id, JSON.stringify(s)); }
function mqStatTurn(id, mins, day) { if (!/^\w{1,24}$/.test(id || '')) return; var s = mqStatGet(id); s.n++; s.m += Math.max(0, Math.round(mins)); s.d = s.d || {}; s.d[day] = (s.d[day] || 0) + 1; mqStatPut(id, s); }
function mqStatRate(id, oldR, newR) { if (!/^\w{1,24}$/.test(id || '') || oldR === newR) return; var s = mqStatGet(id); s.rs += (newR || 0) - (oldR || 0); s.rn += (newR ? 1 : 0) - (oldR ? 1 : 0); mqStatPut(id, s); }
/* Sự cố Mentor báo (tab "Mentor su co") */
function mqIssues() { return mqRows(mqTab(MQ_TAB_I, MQ_HEAD_I), MQ_HEAD_I.length).slice(-60); }
function mqIssueSave(x) {
  var sh = mqTab(MQ_TAB_I, MQ_HEAD_I), row = [x.id, mqTime(x.at), mqTxt(x.by), x.room || '', mqTxt(x.kind), mqTxt(x.text), x.st === 'done' ? 'Đã xử lý' : 'Mới', mqTxt(x.doneBy || ''), JSON.stringify(x)];
  var f = sh.getRange('A:A').createTextFinder(x.id).matchEntireCell(true).findNext();
  if (f) sh.getRange(f.getRow(), 1, 1, row.length).setValues([row]); else sh.appendRow(row);
}
function mqTeamView(m) { return { id: m.id, name: m.name, rooms: m.rooms || [], shifts: m.shifts || [], on: m.on !== false, hasCode: !!m.h, k: +m.k || 0, xung: m.xung === 'cô' ? 'cô' : 'thầy', voice: m.voice === 'nam' ? 'nam' : 'nu', open: m.open === true }; }
/* Học viên chỉ thấy đầy đủ dòng của mình; người khác chỉ còn trạng thái, phòng, giờ (để đếm người chờ, ước tính giờ vào) */
/* ---------- Quyền dùng Mentor, máy chủ tự tính (30/12/2026) ----------
   Chỉ kiểm khi admin bật "Đang bán thật" (cfg.ban): trước đó đội ngũ thử bằng tài khoản mẫu và mã giảm 100%, máy chủ không có đơn để đối chiếu.
   Nguồn: đơn đã xác nhận tiền có món Mentor (order.gs ordMentor), ngày trung tâm cấp (tk.gs o.cap), ngày cộng bù; trừ những ngày máy chủ đã ghi là dùng (tk.gs o.mt).
   Dữ liệu app gửi lên trong gói đồng bộ không được tính. Không kiểm hạn gói app ở đây (suất tài trợ nằm ở máy chủ khác, chặn nhầm người đã trả tiền thì tệ hơn): app vẫn kiểm.
   Cùng phép tính với A.mentor (src/js/account.js) và next/lib/may-chu/quyen-mentor.ts: đổi một nơi thì đổi cả ba. Kiểm: scripts/quyen-mentor-test.js, next/scripts/kiem-api.mjs */
function mqNgaySo(t) { return Math.floor((+t + 252e5) / 864e5); } /* số thứ tự của ngày, giờ VN */
function mqThemThang(n, m) { var d = new Date(n * 864e5), y = d.getUTCFullYear(), k = d.getUTCMonth() + m; return Date.UTC(y, k, Math.min(d.getUTCDate(), new Date(Date.UTC(y, k + 1, 0)).getUTCDate())) / 864e5; }
/* L: [{ t: 'd' ngày | 'w' tuần | 'm' tháng, n, at }], dung: số ngày đã dùng, bu: ngày cộng bù, nay: hôm nay (mqNgaySo), han: ngày Mentor dùng trong mấy tháng */
function mqTinh(L, dung, bu, nay, han) {
  L = L.slice().sort(function (a, b) { return a.at - b.at; });
  var u = dung, left = 0, U = null, het = function (x) { return mqThemThang(x.at, x.m) + x.d; };
  L.forEach(function (x) {
    var at = mqNgaySo(x.at);
    if (x.t === 'd') { var take = Math.min(x.n, u); u -= take; if (mqThemThang(at, han) >= nay) left += x.n - take; return; }
    if (!U || het(U) < at) U = { at: at, m: 0, d: 0 };
    if (x.t === 'm') U.m += x.n; else U.d += x.n * 7;
  });
  return { left: left + Math.max(0, bu - u), unl: !!U && het(U) >= nay };
}
/* Tài khoản gửi kèm (số đăng nhập + dấu mật khẩu, như tk.gs). e: câu lỗi cho app; vao: được gặp Mentor; ok: có gói trả phí; tru: vào phòng thì trừ một ngày; thu: còn mấy câu hỏi thử */
function mqQuyen(p, S, C, owner) {
  var phone = tkPhone(p.phone); if (!phone || !tkMark(p.pk)) return { e: 'Bạn tải lại trang rồi thử lại nhé.' }; /* app bản cũ chưa gửi tài khoản */
  var o = tkFind(phone); if (!o || tkOpen(o, p)) return { e: 'tk' };
  return mqQuyenTk(phone, S, C, owner, o);
}
function mqQuyenTk(phone, S, C, owner, o) {
  o = o || tkFind(phone); if (!o) return null; if (o.khoa) return { e: 'tk' }; /* tạm khóa: lượt đã xếp từ trước cũng không vào được */
  var L = ordMentor(phone), M = o.mt || { d: [], f: 0 }, nay = mqDay(Date.now()), T = 0;
  /* Trung tâm đã thu hồi Mentor (tk.gs act cap, thu): mọi thứ có trước mốc T thì bỏ, chỉ tính lại từ sau đó. App: src/js/thu-hoi.js */
  (o.cap || []).forEach(function (c) { if (c.thu && c.thu.loai === 'mentor') T = Math.max(T, +c.at); });
  (o.cap || []).forEach(function (c) { if (+c.ngay > 0) L.push({ t: 'd', n: +c.ngay, at: +c.at }); if (+c.mm > 0) L.push({ t: 'm', n: +c.mm, at: +c.at }); });
  /* Ngày dùng trước mốc T thì bỏ; giờ dùng nằm ở M.g, lượt cũ chưa ghi giờ thì so theo ngày */
  var D = M.d.filter(function (d) { var g = (M.g || {})[d]; return !T || (g ? g > T : d > mqDay(T)); }), dung = D.length; L = L.filter(function (x) { return +x.at > T; });
  var bu = mqRows(mqTab(MQ_TAB_C, MQ_HEAD_C), MQ_HEAD_C.length).filter(function (c) { return +c.at > T && (c.acc ? c.acc === phone : c.owner === owner); }).reduce(function (t, c) { return t + (+c.n || 0); }, 0);
  var R = mqTinh(L, dung, bu, mqNgaySo(Date.now()), Math.max(1, +C.validMonths || 6)), daTru = D.indexOf(nay) >= 0, ok = R.unl || R.left > 0;
  return { o: o, acc: phone, T: T /* lúc thu hồi Mentor gần nhất: lượt đã vào phòng trước đó không được vào lại */, ok: ok, vao: ok || daTru, tru: !R.unl && !daTru, thu: Math.max(0, (C.freeAsks == null ? 1 : +C.freeAsks || 0) - (+M.f || 0)) };
}
/* Ghi ngày đã dùng (day) hoặc cộng, trả lượt hỏi thử (f) vào dòng tài khoản */
function mqDung(o, day, f) {
  if (!o) return; var M = o.mt = o.mt || { d: [], f: 0 };
  if (day) { if (M.d.indexOf(day) < 0) M.d.push(day); (M.g = M.g || {})[day] = Date.now(); } if (f) M.f = Math.max(0, (+M.f || 0) + f);
  tkSave(o, o._data);
}

function mqView(S, owner, all) {
  /* Admin thấy sid (mã học viên rút gọn, để gộp các lượt của cùng một người); học viên không thấy ghi chú, đánh giá, nhãn riêng của Mentor */
  var strip = function (x) { var o = JSON.parse(JSON.stringify(x)); var me = !!owner && o.owner === owner; if (all && o.owner) o.sid = String(o.owner).slice(0, 12); delete o.owner; delete o.acc; if (!all) { delete o.note; delete o.rate; delete o.tags; delete o.zc; delete o.prof; } else { delete o.myNote; } /* ghi chú riêng của học viên: chỉ học viên thấy */ o.me = me; return o; };
  var mine = function (x) { return all || (owner && x.owner === owner); };
  return {
    day: S.day,
    list: S.list.map(function (e) { return mine(e) ? strip(e) : { id: e.id, status: e.status, room: e.room, want: e.want || '', at: e.at, callAt: e.callAt, inAt: e.inAt, used: e.used, run: e.run, tick: e.tick, pz: e.pz, back: e.back, calls: e.calls, endAt: e.endAt }; }),
    asks: S.asks.filter(mine).map(strip),
    hist: S.hist.filter(mine).map(strip),
    cred: (S.cred || []).filter(mine).map(strip)
  };
}
function mqJson(s, max) { try { var v = JSON.parse(s || 'null'); return JSON.stringify(v).length <= (max || 3000) ? v : null; } catch (e) { return null; } }
function mqFiles(s) { var v = mqJson(s, 2000); return Array.isArray(v) ? v.slice(0, 3).map(function (f) { return { name: String(f.name || '').slice(0, 120), size: +f.size || 0 }; }) : []; }
function mqCur(a) { return a.more && a.more.length ? a.more[a.more.length - 1] : a; }

/* ---------- Xử lý từng yêu cầu ---------- */
function mqHandle(p) {
  var act = String(p.action || '').replace(/^mentor_/, '');
  var S = mqLoad(), C = mqCfg(), ch = {}, res = { ok: true }, Q = null; /* Q: quyền dùng Mentor của tài khoản đang gọi (mqQuyen), chỉ có khi đang bán thật */
  S.live = S.live || {}; MQ_LIVE = S.live;
  var LN0 = act === 'ping' ? mqLiveNow(C, Date.now()) : [];
  if (act === 'ping') return { ok: true, tok: mqDemoWho() ? mqDemo().tok : '', zoom: mqZoomReady(), key: mqProp('MENTOR_KEY').length >= 8, rooms: mqRoomInfo(C), ready: mqRooms(C).map(function (r) { return r.id; }), live: LN0, now: Date.now() };
  if (act === 'openin') return { ok: false, error: 'Cổng Mentor đăng nhập bằng mã riêng. Bạn nhập mã quản trị gửi nhé.' }; /* bỏ vào không cần mã 18/12/2026 */
  var admin = MQ_ADM_ACT.test('mentor_' + act);
  var who = admin ? mqWho(p, S) : null;
  if (admin && !who) return { ok: false, error: 'key' };
  /* Mentor (mã riêng): tên luôn là tên trong tài khoản, chỉ điều hành phòng được phân, không làm việc của quản trị */
  if (who && !who.admin) {
    if (/^(cfg|roomset|zoomget|zoomset|credit|team|teamset|issuedone|kick)$/.test(act)) return { ok: false, error: 'Máy này đang lưu mã Mentor thay cho mật khẩu máy chủ nên chưa lưu được cài đặt. Nhập lại mật khẩu máy chủ ở mục Mentor.' };
    p.by = who.t.name;
  }
  /* Không phân ca, không phân phòng: Mentor nào có mã cũng vào trực được phòng còn trống (mỗi phòng một Mentor) */
  var canRoom = function () { return true; };
  var tid = who ? (who.admin ? 'admin' : who.t.id) : '';
  /* Phòng do người đang gọi trực (quản trị: phòng nào cũng được). Mở Zoom vai chủ trì, mời người, cho phòng tạm nghỉ đều phải qua đây */
  var phongToi = function (id) { return !!who && (who.admin || (mqLiveOn(id, Date.now()) && (S.live[id] || {}).tid === tid)); };
  var owner = admin ? '' : mqOwner(p.uid);
  if (!admin && !owner) return { ok: false, error: 'uid' };
  /* Ca trực: mỗi phòng một Mentor. Nhịp của trang Điều hành chỉ gia hạn phòng do chính máy đó đang trực */
  var cid = String(p.cid || '').slice(0, 40), by = String(p.by || '').slice(0, 60).trim() || 'Mentor';
  var mine = function (id) { var v = S.live[id]; return !!who && v && typeof v === 'object' && v.cid === cid && (who.admin || v.tid === tid); }; /* đúng máy và đúng người: mã máy một mình không đủ */
  /* Máy vừa Kết thúc ca (S.off[cid]): nhịp "live" của lần hỏi gửi trước lệnh tắt tới sau không được bật lại phòng trong 2 phút (anh 17/12/2026: kết thúc ca rồi F5 lại vào trực); chỉ lệnh Vào trực (live on=1) mới bật lại */
  S.off = S.off || {}; Object.keys(S.off).forEach(function (k) { if (Date.now() - S.off[k] > 120000) delete S.off[k]; });
  if (admin && p.live && cid && !S.off[cid]) String(p.live).split(',').forEach(function (id) { if (/^\w{1,20}$/.test(id) && canRoom(id) && (mine(id) || !mqLiveOn(id, Date.now()))) S.live[id] = { at: Date.now(), by: mine(id) ? S.live[id].by : by, cid: cid, tid: mine(id) && mqLiveOn(id, Date.now()) ? S.live[id].tid : tid, op: mine(id) && mqLiveOn(id, Date.now()) ? S.live[id].op : who && who.open ? 1 : 0, zk: mine(id) ? S.live[id].zk || 0 : 0, zr: mine(id) ? S.live[id].zr || 0 : 0, pause: mine(id) ? +S.live[id].pause || 0 : 0 }; });
  /* Có mặt trong phòng: trang thầy báo đang mở Zoom nhúng (zk = phòng) và những lượt thấy trong Zoom (zin); trang học viên báo đang ở phòng (here: 1 Zoom trong trang, 2 app Zoom) */
  /* zr: trang thầy là chủ trì và Zoom đang nối (danh sách người tin được). Chỉ khi đó lượt vắng trong zin mới bị đếm là lỡ một lần báo (zMiss);
     Zoom của thầy đang nối lại / vào không có quyền chủ trì thì không báo zr, máy chủ dựa vào nhịp của trang học viên (QA 17/12/2026) */
  if (admin && cid && /^\w{1,20}$/.test(String(p.zk || '')) && mine(String(p.zk))) { var zNow = Date.now(), zIds = String(p.zin || '').split(','); S.live[p.zk].zk = zNow; if (p.zr === '1') S.live[p.zk].zr = zNow;
    S.list.forEach(function (z) { if (z.room !== p.zk || (z.status !== 'in' && z.status !== 'call')) return; if (zIds.indexOf(z.id) >= 0) { z.zSeen = zNow; z.zMiss = 0; } else if (p.zr === '1' && z.status === 'in') z.zMiss = (+z.zMiss || 0) + 1; }); }
  /* zx: Mentor đang trực mà phòng Zoom mở lỗi. Học viên đang chờ thấy Mentor đang sửa phòng thay vì Sắp tới lượt; thôi báo là nhịp sau tự hết */
  if (admin && cid && p.zx === '1' && mine(String(p.live || ''))) S.live[String(p.live)].zx = Date.now();
  if (!admin && owner && p.here) S.list.forEach(function (e) { if (e.owner === owner && (e.status === 'in' || e.status === 'call')) { e.sSeen = Date.now(); e.sWin = p.here === '2' ? 120000 : MQ_SEEN_MS; } });
  if (act === 'live') {
    var lid = String(p.room || '');
    /* Vào ca trực: tự chọn phòng trống theo thứ tự Phòng 1, Phòng 2… (máy này đang trực phòng nào thì giữ phòng đó). Các phòng đều có Mentor thì không cho vào */
    if (lid === 'auto' && p.on === '1') {
      var RL = mqRooms(C).map(function (r) { return r.id; }), myR = RL.filter(function (id) { return mqLiveOn(id, Date.now()) && mine(id); })[0];
      /* Một Mentor chỉ trực một phòng: đang trực ở máy khác (cùng mã Mentor) thì không cho vào thêm phòng thứ hai (16/12/2026, kiểm 2 máy cùng mã) */
      var other = !myR && tid && tid !== 'admin' ? RL.filter(function (id) { return mqLiveOn(id, Date.now()) && !mine(id) && S.live[id].tid === tid; })[0] : '';
      lid = other ? '' : myR || RL.filter(function (id) { return !mqLiveOn(id, Date.now()); })[0] || '';
      if (other) { res = { ok: false, error: 'Bạn đang trực ' + ((mqRooms(C).filter(function (r) { return r.id === other; })[0] || {}).name || other) + ' ở máy khác. Bấm Kết thúc ca ở máy đó (hoặc đóng trang đó và đợi khoảng 1 phút) rồi vào trực ở máy này.' }; lid = '-'; }
      else if (!lid) { res = { ok: false, error: RL.length ? 'Các phòng đều đã có Mentor trực. Bạn thử lại sau nhé.' : 'Chưa nối phòng Zoom nào. Báo quản trị nối phòng ở Cài đặt Mentor.' }; lid = '-'; }
      else res.room = lid;
    }
    if (lid === '-') { /* đã báo các phòng đều có Mentor */ }
    else if (!/^\w{1,20}$/.test(lid) || !cid) res = { ok: false, error: 'room' };
    else if (p.on === '1' && !mqRooms(C).some(function (r) { return r.id === lid; })) res = { ok: false, error: 'Phòng này chưa nối với Zoom. Bạn báo quản trị nối phòng giúp nhé.' };
    else if (p.on === '1') { if (cid) delete S.off[cid]; if (mqLiveOn(lid, Date.now()) && !mine(lid)) res = { ok: false, error: 'Phòng này đang có ' + (S.live[lid].by || 'Mentor khác') + ' trực. Bạn chọn phòng còn lại nhé.' }; else {
      /* Quản trị mở ca mà không ghi tên riêng: lấy tên Mentor được phân phòng này để học viên thấy đúng thầy đang trực */
      var lby = by; if (who && who.admin && /^mentor$/i.test(lby)) { var tm = mqTeam().filter(function (m) { return m.on !== false && (m.rooms || []).indexOf(lid) >= 0; }); if (tm.length === 1) lby = tm[0].name; }
      S.live[lid] = { at: Date.now(), by: lby, cid: cid, tid: tid, op: who && who.open ? 1 : 0, zk: mine(lid) ? S.live[lid].zk || 0 : 0, zr: mine(lid) ? S.live[lid].zr || 0 : 0, pause: mine(lid) ? +S.live[lid].pause || 0 : 0 };
    } }
    /* Kết thúc ca (thầy) hoặc Kết thúc phòng (quản trị): học viên trong phòng về lại đầu hàng chờ, giữ thời gian đã dùng */
    else if (mine(lid) || (p.force === '1' && who.admin)) { if (mine(lid) && cid) S.off[cid] = Date.now(); delete S.live[lid]; S.list.forEach(function (e) { if (e.room === lid && (e.status === 'call' || e.status === 'in')) mqBack(e, ch); }); }
    else res = { ok: false, error: 'Phòng này không do máy bạn trực.' };
  }
  /* Tạm nghỉ (trước đây Ngưng nhận học viên): phòng không mời người mới trong breakSecs giây, lượt đang diễn ra vẫn tiếp tục. Hết giờ hoặc bấm Nhận lại ngay thì tự mời người kế tiếp */
  /* Quản trị mời Mentor ra và khóa (16/12/2026, anh: admin chỉ cần quyền đá Mentor phá ra, không cho vào lại):
     đóng phòng (học viên trong phòng về đầu hàng chờ) và tắt tài khoản Mentor đó (on = false: mã không vào được Cổng Mentor nữa).
     Mở lại ở admin › Mentor › Tài khoản (bật Đang dùng) hoặc tạo mã mới */
  if (act === 'kick') {
    var kid = String(p.room || ''), kv = S.live[kid];
    if (!kv || typeof kv !== 'object') res = { ok: false, error: 'Phòng này không có Mentor trực.' };
    else {
      var T2 = mqTeam(), km = T2.filter(function (m) { return m.id === kv.tid; })[0];
      /* Anh 18/12/2026: quản trị kết thúc ca của Mentor = chặn luôn. Người bị chặn là tên của token dùng thử thì tắt cả token dùng thử, không để token đó lùi sang tên khác */
      var dwk = mqDemoWho(); if (km && dwk && dwk.id === km.id) PropertiesService.getScriptProperties().setProperty('MENTOR_DEMO', JSON.stringify({ tok: '', id: mqDemo().id }));
      if (km) { km.on = false; km.k = Date.now(); PropertiesService.getScriptProperties().setProperty('MENTOR_TEAM', JSON.stringify(T2)); }
      delete S.live[kid]; S.list.forEach(function (e) { if (e.room === kid && (e.status === 'call' || e.status === 'in')) mqBack(e, ch); });
      res.kicked = km ? km.name : String(kv.by || ''); res.locked = !!km; res.byKey = kv.tid === 'admin';
    }
  }
  if (act === 'pause') {
    var pid = String(p.room || ''), pv = S.live[pid];
    if (!pv || typeof pv !== 'object' || !(mine(pid) || (who && who.admin))) res = { ok: false, error: 'Phòng này không do máy bạn trực.' };
    else pv.pause = p.on === '1' ? Date.now() : 0;
  }
  if (act === 'cfg') { var c = mqJson(p.cfg, 8500); if (!c) return { ok: false, error: 'cfg' }; if (C.ban && p.tatban !== '1') c.ban = 1; /* đã bật thì chỉ tắt được bằng công tắc Đang bán thật: nhiều bản admin cùng gửi cài đặt về đây, bản cũ không được tự mở cửa lại */ PropertiesService.getScriptProperties().setProperty('MENTOR_CFG', JSON.stringify(c)); C = mqCfg(); }
  mqTick(S, C, ch);
  if (act === 'pause' && res.ok && p.on !== '1') mqCallNext(S, C, String(p.room || ''), ch); /* Bắt đầu tự động nhận: mời ngay người kế tiếp */
  var now = Date.now(), find = function (L, id) { return L.filter(function (x) { return x.id === id; })[0]; };
  var myEntry = function () { return S.list.filter(function (e) { return e.owner === owner && (e.status === 'wait' || e.status === 'call' || e.status === 'in'); })[0]; };
  var txt = function (k, n) { return String(p[k] || '').slice(0, n || 800).trim(); };

  var lateN = mqLateRoom(S, C, now); mqLateTidy(S, now, lateN);
  /* rid: app gửi lại vì chưa nhận được trả lời. Lần trước đã vào rồi thì trả lời là xong, không tạo thêm */
  var rid = String(p.rid || '').replace(/[^a-z0-9]/g, '').slice(0, 30), again = rid && owner && S.list.concat(S.asks).some(function (x) { return x.owner === owner && x.rid === rid; });
  if (again) { /* đã nhận */ }
  else if (act === 'join') {
    if (!mqNowSlot(C, now)) res = { ok: false, error: 'Chưa có Mentor trực, bạn nhắn câu hỏi cho Mentor nhé.' };
    else if (myEntry()) res = { ok: false, error: 'Bạn đang trong hàng chờ rồi.' };
    else if (!mqLateCan(S, owner, lateN)) { res = { ok: false, error: 'late' }; if (!S.late.some(function (x) { return x.owner === owner; })) S.late.push({ owner: owner, day: S.day, at: now, okAt: 0 }); }
    else {
      var max = +C.maxQueue || 0, n = S.list.filter(function (e) { return e.status === 'wait'; }).length;
      if (max && n >= max) res = { ok: false, error: 'Hàng chờ đã đủ ' + max + ' người. Bạn nhắn câu hỏi cho Mentor, hoặc thử lại sau ít phút nhé.' };
      else if (txt('text').length < 5) res = { ok: false, error: 'Câu hỏi quá ngắn.' };
      else if (C.ban && (Q = mqQuyen(p, S, C, owner)).e) res = { ok: false, error: Q.e };
      else if (Q && !Q.vao) res = { ok: false, error: 'goi' };
      else if (Q && S.list.some(function (z) { return z.acc === Q.acc && /^(wait|call|in)$/.test(z.status); })) res = { ok: false, error: 'Bạn đang trong hàng chờ rồi.' }; /* cùng tài khoản, máy khác */
      else { var want = mqRooms(C).some(function (r) { return r.id === p.want; }) ? String(p.want) : ''; var e = { id: mqId(S, 'q'), rid: rid, day: S.day, owner: owner, cAt: +p.cAt || 0, cv: +p.cv || 0, name: txt('name', 80) || 'Học viên', skill: txt('skill', 60), text: txt('text'), files: mqFiles(p.files), ctx: mqJson(p.ctx), prof: mqJson(p.prof, 2500), want: want, kind: 'live', status: 'wait', at: now, calls: 0 }; if (Q) e.acc = Q.acc; S.list.push(e); ch[e.id] = e; res.id = e.id; }
    }
  } else if (act === 'mynote') { /* Ghi chú riêng của học viên trong lượt (anh 17/12/2026): lưu cùng lượt trên máy chủ, đổi máy hay xóa dữ liệu trình duyệt vẫn còn */
    var xn = find(S.list, p.id) || find(S.hist, p.id);
    if (!xn || !owner || xn.owner !== owner) res = { ok: false, error: 'not_found' };
    else { xn.myNote = txt('t', 1500); xn.myNoteAt = now; ch[xn.id] = xn; }
  } else if (act === 'myhist') { /* Lịch sử gặp Mentor: đọc mọi lượt đã xong của học viên này trong Sheet (bộ nhớ đệm chỉ giữ 150 lượt gần nhất của cả trung tâm) */
    var rows = owner ? mqRows(mqTab(MQ_TAB_Q, MQ_HEAD_Q), MQ_HEAD_Q.length).filter(function (e) { return e.owner === owner && (e.status === 'done' || e.status === 'skip'); }).slice(-100) : [];
    res.myhist = mqView({ day: S.day, list: [], asks: [], hist: rows, cred: [] }, owner, false).hist;
  } else if (act === 'ask') {
    if (txt('text').length < 5) res = { ok: false, error: 'Câu hỏi quá ngắn.' };
    else if (S.asks.filter(function (x) { return x.owner === owner && x.status === 'new'; }).length >= 10) res = { ok: false, error: 'Bạn đang có 10 câu chờ Mentor trả lời. Mentor trả lời bớt rồi bạn hỏi tiếp nhé.' };
    else if (C.ban && (Q = mqQuyen(p, S, C, owner)).e) res = { ok: false, error: Q.e };
    else if (Q && !Q.ok && Q.thu <= 0) res = { ok: false, error: 'thu' };
    else { var a = { id: mqId(S, 'a'), rid: rid, owner: owner, cAt: +p.cAt || 0, cv: +p.cv || 0, name: txt('name', 80) || 'Học viên', skill: txt('skill', 60), text: txt('text'), files: mqFiles(p.files), ctx: mqJson(p.ctx), trial: Q ? !Q.ok : p.trial === '1', at: now, from: /^(text|lesson)$/.test(p.from) ? p.from : 'text', status: 'new' }; if (Q) { a.acc = Q.acc; if (a.trial) mqDung(Q.o, '', 1); } S.asks.push(a); ch[a.id] = a; res.id = a.id; }
  } else if (act === 'edit' || act === 'leave' || act === 'enter' || act === 'end' || act === 'move' || act === 'ticket' || act === 'hold') {
    var x = find(S.list, p.id);
    if (!x || x.owner !== owner) res = { ok: false, error: 'not_found' };
    /* Đang bán thật: vé và lúc vào phòng phải là lượt của tài khoản có gói. Xem lại quyền mỗi lần vì đơn có thể vừa bị hủy sau lúc xếp hàng. Đã từng vào phòng trong lượt này (inAt), sau lần thu hồi gần nhất, thì cho vào lại */
    else if (C.ban && x.status === 'call' && /^(ticket|enter)$/.test(act) && ((Q = x.acc ? mqQuyenTk(x.acc, S, C, owner) : mqQuyen(p, S, C, owner)) || { e: 'tk' }) && (!Q || Q.e || !(Q.vao || (x.acc && +x.inAt > Q.T)))) res = { ok: false, error: Q ? Q.e || 'goi' : 'tk' };
    else if (act === 'edit' && (x.status === 'wait' || x.status === 'call')) { x.skill = txt('skill', 60); x.text = txt('text'); x.files = mqFiles(p.files); ch[x.id] = x; }
    else if (act === 'leave' && (x.status === 'wait' || x.status === 'call')) { x.status = 'left'; x.endAt = now; x.endWhy = 'self'; ch[x.id] = x; }
    else if (act === 'move') { /* đổi phòng một lần, xếp lại cuối hàng */
      var nw = mqRooms(C).some(function (r) { return r.id === p.want; }) ? String(p.want) : '';
      if (x.status === 'wait' && x.want && !mqRoomOpen(C, x.want, now)) { x.want = nw; ch[x.id] = x; } /* phòng đã chọn hết ca: đổi mà giữ nguyên chỗ, không tính là lần đổi */
      else if (x.status !== 'wait' || x.moved) res = { ok: false, error: 'Bạn đã đổi phòng một lần rồi.' };
      else { x.want = nw; x.moved = true; x.at = now; ch[x.id] = x; }
    }
    /* Vé vào phòng: chỉ cho người đang được mời hoặc đang trong phòng (vào lại trong cùng lượt) */
    else if (act === 'ticket') {
      res.zoom = x.status === 'call' || x.status === 'in' ? mqZoom(x.room, 0) : null;
      if (res.zoom && x.status === 'call') { x.callAt = now; x.ackAt = now; ch[x.id] = x; } /* bấm Vào phòng: giữ lượt mời trong lúc Zoom đang nối */ if (!res.zoom) res.ok = x.status === 'call' || x.status === 'in';
      /* Mã lượt 4 số gắn vào tên trong Zoom ("Minh Anh (4821)"): trang Điều hành chỉ tự cho vào đúng người có mã của lượt đang tới, người khác đổi tên giống cũng không qua */
      if (res.zoom) { if (!x.zc) { x.zc = String(1000 + Math.floor(Math.random() * 9000)); ch[x.id] = x; } res.zoom.code = x.zc; }
    }
    /* Vào phòng rồi ra = 1 lượt: lần đầu vào mới tính, vào lại trong cùng lượt không tính thêm */
    /* Đang ở phòng chờ Zoom, Mentor chưa cho vào: giữ lượt mời, không cộng lần gọi */
    else if (act === 'hold') { if (x.status === 'call') { x.callAt = now; x.ackAt = now; ch[x.id] = x; } }
    else if (act === 'enter') {
      if (x.status !== 'call' && x.status !== 'in') res = { ok: false, error: 'Chưa tới lượt bạn hoặc lượt đã hết.' };
      else if (x.status === 'call') { x.status = 'in'; x.inAt = x.inAt || now; x.used = +x.used || 0; x.tick = now; x.run = false; x.sSeen = now; x.sGone = 0; x.zMiss = 0; x.back = 0; if (C.ban) { if (Q) x.acc = Q.acc; if (!x.usedSession || (Q && Q.T > (+x.uAt || +x.inAt)) /* đã thu hồi rồi cấp lại */) { Q = Q || mqQuyenTk(x.acc, S, C, owner); if (Q && Q.tru) { x.usedSession = true; x.uDay = mqDay(now); x.uAt = now; mqDung(Q.o, x.uDay, 0); } } } else x.usedSession = x.usedSession || p.session === '1'; ch[x.id] = x; }
      else if (!C.ban && p.session === '1' && !x.usedSession) { x.usedSession = true; ch[x.id] = x; }
    } else if (act === 'end' && x.status === 'in') { x.status = 'done'; x.endAt = now; x.endWhy = 'self'; ch[x.id] = x; }
  } else if (/^(askedit|askadd|withdraw|followup)$/.test(act)) {
    var q = find(S.asks, p.id);
    if (!q || q.owner !== owner) res = { ok: false, error: 'not_found' };
    else if (act === 'askedit' && q.status === 'new') { var c1 = mqCur(q); c1.text = txt('text'); c1.editedAt = now; ch[q.id] = q; }
    else if (act === 'askadd' && q.status === 'new' && (mqCur(q).adds || []).length >= 10) res = { ok: false, error: 'Câu này đã bổ sung 10 lần. Bạn chờ Mentor trả lời rồi hỏi thêm nhé.' };
    else if (act === 'askadd' && q.status === 'new') { var c2 = mqCur(q); q.rid = rid; (c2.adds = c2.adds || []).push({ text: txt('text'), files: mqFiles(p.files), at: now }); ch[q.id] = q; }
    else if (act === 'withdraw' && q.status === 'new') { q.rid = rid; var qThu = q.more && q.more.length ? q.more[q.more.length - 1] : q; if (qThu.trial && q.acc) mqDung(tkFind(q.acc), '', -1); if (q.more && q.more.length && !q.more[q.more.length - 1].answer) { q.more.pop(); q.status = 'ans'; } else { q.status = 'off'; q.offAt = now; } ch[q.id] = q; }
    else if (act === 'followup' && q.status === 'ans' && (q.more || []).length >= 20) res = { ok: false, error: 'Câu này đã hỏi thêm nhiều lần. Bạn gửi thành câu hỏi mới nhé.' };
    else if (act === 'followup' && q.status === 'ans' && C.ban && (Q = mqQuyen(p, S, C, owner)).e) res = { ok: false, error: Q.e };
    else if (act === 'followup' && q.status === 'ans' && Q && !Q.ok && Q.thu <= 0) res = { ok: false, error: 'thu' };
    else if (act === 'followup' && q.status === 'ans') { q.rid = rid; (q.more = q.more || []).push({ text: txt('text'), files: mqFiles(p.files), at: now, trial: Q ? !Q.ok : p.trial === '1' }); if (Q) { q.acc = q.acc || Q.acc; if (!Q.ok) mqDung(Q.o, '', 1); } q.status = 'new'; q.seen = true; ch[q.id] = q; }
    else res = { ok: false, error: 'state' };
  } else if (act === 'seen') {
    S.asks.forEach(function (a) { if (a.owner === owner && a.status === 'ans' && !a.seen) { a.seen = true; ch[a.id] = a; } });
  } else if (act === 'turnnote') { /* Mentor ghi chú (riêng), đánh giá nhanh, nhãn, lời dặn và tài liệu gửi học viên cho một lượt */
    var tx0 = find(S.list, p.id) || find(S.hist, p.id);
    if (!tx0) res = { ok: false, error: 'not_found' };
    else {
      if ('note' in p) tx0.note = txt('note', 2000);
      if ('tip' in p) tx0.tip = txt('tip', 1000);
      if ('rate' in p) { var r0 = tx0.rate || 0; tx0.rate = /^[1-5]$/.test(String(p.rate)) ? +p.rate : 0; mqStatRate(tx0.mt || tid, r0, tx0.rate); }
      if ('tags' in p) tx0.tags = String(p.tags || '').split(',').map(function (s) { return s.trim().slice(0, 40); }).filter(String).slice(0, 8);
      if ('docs' in p) { var dv = mqJson(p.docs, 3000); tx0.docs = Array.isArray(dv) ? dv.filter(function (d) { return d && /^https:\/\//.test(String(d.u || '')); }).slice(0, 8).map(function (d) { return { t: String(d.t || d.u).slice(0, 120), u: String(d.u).slice(0, 500) }; }) : []; }
      if ('hw' in p) { /* Bài luyện Mentor giao: dạng câu, số câu, hạn, lời dặn; học viên thấy và làm trong app */
        var hv = mqJson(p.hw, 1500);
        tx0.hw = hv && /^[a-z]{2,12}$/.test(String(hv.t || '')) ? { t: String(hv.t), n: Math.max(1, Math.min(30, +hv.n || 10)), due: /^\d{4}-\d{2}-\d{2}$/.test(String(hv.due || '')) ? String(hv.due) : '', msg: String(hv.msg || '').slice(0, 300), b: hv.b == null || hv.b === '' ? null : Math.max(0, Math.min(100, +hv.b || 0)), at: tx0.hw && tx0.hw.t === String(hv.t) ? tx0.hw.at : now } : null;
        if (!tx0.hw) delete tx0.hw;
      }
      tx0.noteBy = txt('by', 60) || tx0.noteBy || ''; tx0.noteAt = now; ch[tx0.id] = tx0;
    }
  } else if (act === 'roomset') { /* Nối, đổi, gỡ phòng Zoom từ admin (lưu ROOM_<mã>: số phòng|mật mã|link) */
    var rid = String(p.room || ''), rr = p.clear === '1' ? mqZoomGo(rid, S, C) : mqZoomSet({ rooms: JSON.stringify([{ id: rid, num: p.num, pw: p.pw, url: p.url }]) }, S, C);
    if (!rr.ok) res = rr; else { res.room = rr.rooms[0]; if (rr.rooms[0].topic) res.topic = rr.rooms[0].topic; }
  } else if (act === 'zoomset') { /* Đổi tài khoản Zoom (khóa và phòng, ghi một lượt) hoặc quay về bộ trước (undo=1) */
    var zs = p.undo === '1' ? mqZoomLui(S, C, +p.at || 0) : mqZoomSet(p, S, C);
    if (!zs.ok) res = zs; else res.zset = zs; /* tình trạng mới: admin hỏi lại bằng zoomget, không gọi Zoom thêm trong lúc giữ khóa */
  } else if (act === 'host') { /* Mentor mở phòng Zoom vai chủ trì ngay trong trang Điều hành Mentor: vé role 1 + ZAK của chủ phòng */
    var h0 = phongToi(p.room) && mqRooms(C).some(function (r) { return r.id === p.room; }) ? mqZoom(p.room, 0) : null;
    if (!phongToi(p.room)) res = { ok: false, error: 'Bạn chỉ mở được phòng mình đang trực.' };
    else if (!h0) res = { ok: false, error: 'Phòng này chưa nối với Zoom. Bạn báo quản trị nối phòng giúp nhé.' };
    else { /* có ZAK: vào với vai chủ trì (bắt đầu được cuộc họp); chưa có: vào như người tham gia, chủ phòng phải mở cuộc họp bằng app Zoom */
      var zk = mqZak(h0.meetingNumber), hz = zk.zak ? mqZoom(p.room, 1) : h0; hz.zak = zk.zak || ''; res.zoom = hz; if (!hz.zak) res.hostWhy = zk.why;
      res.wr = mqNoWaitRoom(h0.meetingNumber); }
  } else if (act === 'next') { if (!phongToi(p.room)) res = { ok: false, error: 'Phòng này không do bạn trực.' }; else res.called = !!mqCallNext(S, C, p.room, ch); }
  else if (act === 'callto') {
    var w = find(S.list, p.id);
    if (!mqRoomOpen(C, String(p.room || ''), now) || !phongToi(p.room)) res = { ok: false, error: 'Phòng này không do bạn trực.' };
    else if (!mqZkOn(String(p.room || ''), now)) res = { ok: false, error: 'Phòng chưa mở xong nên chưa mời được. Bạn mở phòng rồi mời lại nhé.' };
    else if (w && w.status === 'wait' && !S.list.some(function (e) { return e.room === p.room && (e.status === 'in' || e.status === 'call'); })) { w.status = 'call'; w.room = p.room; w.calls = (w.calls || 0) + 1; w.callAt = now; w.ackAt = 0; ch[w.id] = w; }
  } else if (act === 'remove') {
    var r0 = find(S.list, p.id); if (r0 && r0.status === 'call' && !phongToi(r0.room)) res = { ok: false, error: 'Phòng này không do bạn trực.' }; else if (r0 && (r0.status === 'wait' || r0.status === 'call')) { r0.status = 'skip'; r0.endAt = now; r0.endWhy = 'mentor'; ch[r0.id] = r0; }
  } else if (act === 'finish') {
    if (!phongToi(p.room)) res = { ok: false, error: 'Phòng này không do bạn trực.' };
    var f0 = !phongToi(p.room) ? null : S.list.filter(function (e) { return e.room === p.room && (e.status === 'in' || e.status === 'call'); })[0];
    if (f0) { if (f0.status === 'call') { f0.status = 'skip'; f0.endWhy = 'mentor'; } else { f0.status = 'done'; f0.endWhy = 'mentor'; if (p.lost === '1' || f0.sGone) f0.lost = 1; /* Mentor đóng lượt lúc học viên đang vắng: học viên mở lại trang thấy báo lượt gặp sự cố, không tự vào lại */ f0.mt = tid; f0.mtn = by; mqStatTurn(tid, (f0.used != null ? +f0.used : now - (f0.inAt || now)) / 60000, S.day); } f0.endAt = now; ch[f0.id] = f0; }
    if (p.brk === '1' && phongToi(p.room) && S.live[p.room] && typeof S.live[p.room] === 'object') S.live[p.room].pause = now; /* Xong lượt, tạm nghỉ: một bước, không ai bị mời chen giữa */
    if (p.next === '1' && phongToi(p.room)) mqCallNext(S, C, p.room, ch);
  } else if (act === 'credit') { /* cộng bù: ghi nhận sai sót của một lượt, cộng lại buổi cho đúng học viên đó */
    var en = find(S.list, p.id) || find(S.hist, p.id);
    if (!en || !txt('why', 300) || !txt('by', 80)) res = { ok: false, error: 'Ghi lý do và người cộng.' };
    else { var cr = { id: mqId(S, 'c'), owner: en.owner, entry: en.id, name: en.name, n: Math.max(1, Math.min(10, parseInt(p.n, 10) || 1)), why: txt('why', 300), by: txt('by', 80), at: now }; if (en.acc) cr.acc = en.acc; S.cred = S.cred || []; S.cred.push(cr); ch[cr.id] = cr; }
  } else if (act === 'answer') {
    var aa = find(S.asks, p.id);
    if (!aa || aa.status === 'off' || !txt('text', 3000)) res = { ok: false, error: 'not_found' };
    else if (rid && aa.arid === rid) { /* gửi lại vì rớt mạng: câu này đã ghi rồi, không ghi đè lên câu hỏi thêm mới */ }
    else if (aa.status === 'ans' && mqCur(aa).ansTid && mqCur(aa).ansTid !== (tid || 'admin')) res = { ok: false, error: 'answered', by: mqCur(aa).ansBy }; /* Mentor khác vừa trả lời: giữ câu đã tới tay học viên */
    else { var cu = mqCur(aa); aa.arid = rid; cu.answer = txt('text', 3000); cu.ansBy = txt('by', 80) || 'Mentor'; cu.ansAt = now; cu.ansTid = tid || 'admin'; aa.status = 'ans'; aa.seen = false; ch[aa.id] = aa; }
  } else if (act === 'me') { /* Cổng Mentor: tài khoản, ca được phân, thống kê, sự cố mình đã báo */
    res.me = who.admin ? { id: 'admin', name: by, admin: true, rooms: [], shifts: [] } : mqTeamView(who.t);
    res.stats = mqStatGet(tid);
    res.issues = mqIssues().filter(function (x) { return who.admin || x.tid === tid; }).slice(-20);
  } else if (act === 'issue') {
    var it = { id: 'i' + Date.now().toString(36), at: now, by: by, tid: tid, room: /^\w{1,20}$/.test(String(p.room || '')) ? String(p.room) : '', kind: txt('kind', 40) || 'Khác', text: txt('text', 800), st: 'new' };
    if (it.text.length < 5) res = { ok: false, error: 'Ghi rõ sự cố giúp quản trị nhé.' }; else { mqIssueSave(it); res.issue = it; }
  } else if (act === 'issuedone') {
    var iss = mqIssues().filter(function (x) { return x.id === p.id; })[0];
    if (!iss) res = { ok: false, error: 'not_found' }; else { iss.st = p.undo === '1' ? 'new' : 'done'; iss.doneBy = by; iss.doneAt = now; mqIssueSave(iss); }
  } else if (act === 'team' || act === 'teamset') { /* admin › Mentor & phân ca: danh sách Mentor, phòng, ca; tạo mã đăng nhập (chỉ lưu bản băm) */
    if (act === 'teamset') {
      var old = mqTeam(), oh = {}, ok0 = {}, T = mqJson(p.team, 8000), codes = mqJson(p.codes, 3000) || {}, okT = true;
      old.forEach(function (m) { oh[m.id] = m.h; ok0[m.id] = +m.k || 0; });
      if (!Array.isArray(T)) okT = false;
      else {
        var hm = /^\d{2}:\d{2}$/;
        T = T.slice(0, 30).map(function (m, i) {
          var id = /^\w{1,24}$/.test(String(m.id || '')) ? String(m.id) : 'm' + Date.now().toString(36) + i;
          return { id: id, name: String(m.name || '').trim().slice(0, 60) || 'Mentor', on: m.on !== false, xung: m.xung === 'cô' ? 'cô' : 'thầy', voice: m.voice === 'nam' ? 'nam' : 'nu', open: m.open === true,
            rooms: (Array.isArray(m.rooms) ? m.rooms : []).map(String).filter(function (r) { return /^\w{1,20}$/.test(r); }).slice(0, 10),
            shifts: (Array.isArray(m.shifts) ? m.shifts : []).slice(0, 21).map(function (s) { return { d: Math.max(0, Math.min(6, parseInt(s.d, 10) || 0)), from: String(s.from || ''), to: String(s.to || ''), room: /^\w{1,20}$/.test(String(s.room || '')) ? String(s.room) : '' }; }).filter(function (s) { return hm.test(s.from) && hm.test(s.to) && s.from < s.to; }),
            h: oh[id] || '', k: ok0[id] || 0, sk: +m.k || 0 };
        });
        /* Bị Mời ra và khóa sau lúc máy này tải danh sách (k khác): giữ khóa, không để bản cũ mở lại */
        T.forEach(function (m) { if (m.k && m.sk !== m.k) m.on = false; delete m.sk; });
        T.forEach(function (m) { m.open = false; }); /* bỏ vào không cần mã (18/12/2026) */
        Object.keys(codes).forEach(function (id) { var c = String(codes[id] || ''), m = T.filter(function (x) { return x.id === id; })[0]; if (m && c.length >= 8 && c !== mqProp('MENTOR_KEY')) m.h = mqHash(c); else if (m && c === '-') m.h = ''; });
        var hs = T.map(function (m) { return m.h; }).filter(String);
        if (hs.length !== hs.filter(function (h, i) { return hs.indexOf(h) === i; }).length) okT = false;
      }
      var dm = p.demo != null ? mqJson(p.demo, 400) : null;
      if (okT && dm) { dm = { tok: String(dm.tok || '').trim().slice(0, 60), id: String(dm.id || '') };
        if (dm.tok && (dm.tok.length < 8 || dm.tok === mqProp('MENTOR_KEY') || T.some(function (m) { return m.h && m.h === mqHash(dm.tok); }))) { okT = false; res = { ok: false, error: 'Mã dùng thử cần ít nhất 8 ký tự và không trùng mã riêng của Mentor nào.' }; } }
      if (!okT) { if (res.ok !== false) res = { ok: false, error: 'Danh sách Mentor chưa đúng (hoặc trùng mã đăng nhập). Tải lại trang rồi thử lại.' }; }
      else {
        PropertiesService.getScriptProperties().setProperty('MENTOR_TEAM', JSON.stringify(T));
        if (dm) PropertiesService.getScriptProperties().setProperty('MENTOR_DEMO', JSON.stringify(dm));
        /* Tạm khóa người đang trực: đóng phòng ngay (không để phòng ma), học viên về đầu hàng */
        Object.keys(S.live).forEach(function (id) { var v = S.live[id]; if (!v || typeof v !== 'object' || !v.tid || v.tid === 'admin') return; var nm = T.filter(function (m) { return m.id === v.tid; })[0];
          if (!nm || nm.on === false) { delete S.live[id]; S.list.forEach(function (e) { if (e.room === id && (e.status === 'call' || e.status === 'in')) mqBack(e, ch); }); } });
      }
    }
    res.team = mqTeam().map(function (m) { var v = mqTeamView(m); v.stats = mqStatGet(m.id); return v; });
    res.demo = mqDemo();
    res.adminStats = mqStatGet('admin');
    res.issues = mqIssues();
  } else if (act !== 'state' && act !== 'admin' && act !== 'cfg' && act !== 'live' && act !== 'pause' && act !== 'kick') res = { ok: false, error: 'action' };

  /* Nhận lượt cuối: lj.ok = người này còn vào hàng chờ được; lj.was = đã bị từ chối trước đó (để báo khi có chỗ) */
  if (!admin && owner) { var lN = mqLateRoom(S, C, now); mqLateTidy(S, now, lN); res.lj = { ok: mqLateCan(S, owner, lN), was: (S.late || []).some(function (x) { return x.owner === owner; }), end: mqHoursEnd(C, now) }; }
  mqSave(S, ch);
  return mqRes(res, S, C, now, owner, admin);
}
/* Học viên xem hàng chờ (mentor_state): chỉ đọc bộ nhớ đệm. Có việc phải ghi (qua ngày, tới giờ gọi, hết lượt, học viên đang trong phòng báo có mặt, danh sách bị từ chối cuối ca)
   hoặc bộ nhớ đệm trống thì trả null để đi đường có khóa */
function mqStateQuick(p) {
  var owner = mqOwner(p.uid), c = CacheService.getScriptCache().get('mq_state'); if (!owner || p.here || !c) return null;
  var S = JSON.parse(c), C = mqCfg(), now = Date.now(), ch = {}; S.live = S.live || {}; MQ_LIVE = S.live;
  if (S.fresh || S.day !== mqDay(now) || (S.late || []).length) return null;
  mqTick(S, C, ch); if (Object.keys(ch).length) return null;
  return mqRes({ ok: true, lj: { ok: mqLateCan(S, owner, mqLateRoom(S, C, now)), was: false, end: mqHoursEnd(C, now) } }, S, C, now, owner, false);
}
function mqRes(res, S, C, now, owner, admin) {
  res.state = mqView(S, owner, admin);
  res.now = now;
  res.open = !!mqNowSlot(C, now);
  res.live = mqLiveNow(C, now);
  res.liveBy = mqLiveWho(C, now);
  res.rooms = mqRoomInfo(C);
  res.ready = mqRooms(C).map(function (r) { return r.id; });
  res.zoomReady = mqZoomReady();
  if (admin) res.ban = C.ban ? 1 : 0; /* trang Sẵn sàng mở bán đọc: máy chủ đã kiểm gói chưa */
  return res;
}

/* ---------- Tên phòng (= tên mentor) theo Zoom (tùy chọn: app Server-to-Server OAuth, quyền đọc cuộc họp meeting:read) ---------- */
/* ZAK của chủ phòng (để Mentor bắt đầu cuộc họp với vai chủ trì từ trang Điều hành Mentor). Cần app Server-to-Server OAuth:
   ZOOM_API_ACCOUNT, ZOOM_API_ID, ZOOM_API_SECRET; quyền meeting:read:meeting:admin và user:read:token:admin (hoặc user:read:zak:admin) */
function mqZak(mn) {
  var tok = ''; try { tok = mqApiToken(); } catch (e) { tok = ''; }
  if (!tok) return { why: 'noapi' };
  var h = { headers: { Authorization: 'Bearer ' + tok }, muteHttpExceptions: true }, host = 'me';
  try { var m = UrlFetchApp.fetch('https://api.zoom.us/v2/meetings/' + mn, h); if (m.getResponseCode() === 200) host = JSON.parse(m.getContentText()).host_id || 'me'; } catch (e) { /* dùng me */ }
  try {
    var z = UrlFetchApp.fetch('https://api.zoom.us/v2/users/' + encodeURIComponent(host) + '/token?type=zak', h);
    if (z.getResponseCode() !== 200) return { why: 'zak ' + z.getResponseCode() + ': ' + z.getContentText().slice(0, 160) };
    return { zak: JSON.parse(z.getContentText()).token || '' };
  } catch (e) { return { why: String(e).slice(0, 160) }; }
}
/* Tắt phòng chờ của cuộc họp để đúng học viên vào thẳng (app tự canh người lạ). Cần quyền meeting:update:meeting:admin (PATCH /meetings/{id}).
   Trả 'off' (đã tắt), 'noapi' (chưa có app API) hoặc 'fail <mã>' để trang Mentor nhắc bỏ tích Waiting Room trên zoom.us. Nhớ 6 giờ. */
function mqNoWaitRoom(mn) {
  var c = CacheService.getScriptCache(), k = 'mq_nowr2_' + mn, v = c.get(k); if (v) return v;
  var tok = ''; try { tok = mqApiToken(); } catch (e) { tok = ''; }
  if (!tok) return 'noapi';
  var call = function (t, m, url, body) { var o = { method: m, headers: { Authorization: 'Bearer ' + t }, muteHttpExceptions: true }; if (body) { o.contentType = 'application/json'; o.payload = JSON.stringify(body); } return UrlFetchApp.fetch('https://api.zoom.us/v2' + url, o); };
  var why = function (r) { var j = {}; try { j = JSON.parse(r.getContentText() || '{}'); } catch (e) { j = {}; } return r.getResponseCode() + (j.code ? ' / ' + j.code : '') + (j.message ? ': ' + String(j.message).slice(0, 140) : ''); };
  var ok = function (r) { return r.getResponseCode() === 204 || r.getResponseCode() === 200; };
  var out = 'fail';
  try {
    var r = call(tok, 'patch', '/meetings/' + mn, { settings: { waiting_room: false } });
    /* Token lưu đệm có thể lấy trước khi quản trị thêm quyền meeting:write: bỏ token cũ, lấy token mới rồi thử lại một lần */
    if (!ok(r)) { c.remove('mq_ztok'); var t2 = mqApiToken(); if (t2) { tok = t2; r = call(tok, 'patch', '/meetings/' + mn, { settings: { waiting_room: false } }); } }
    if (ok(r)) {
      /* Zoom trả 204 nhưng tài khoản có thể khóa cài đặt phòng chờ: đọc lại để chắc */
      var g = call(tok, 'get', '/meetings/' + mn), gs = {}; try { gs = JSON.parse(g.getContentText() || '{}').settings || {}; } catch (e) { gs = {}; }
      out = gs.waiting_room === true ? 'fail locked: tài khoản Zoom đang khóa Phòng chờ (Waiting Room) ở cấp tài khoản' : 'off';
    } else out = 'fail ' + why(r);
  } catch (e) { out = 'fail ' + String(e).slice(0, 140); }
  c.put(k, out, out === 'off' ? 21600 : 60);
  return out;
}
/* ---------- Cấu hình Zoom trong admin (30/12/2026, anh: "đổi phương án cấu hình lên admin") ----------
   Khóa nằm ở Script Properties. Trả về admin: có hay chưa, 4 ký tự cuối của mã ứng dụng, Zoom có nhận không. KHÔNG BAO GIỜ trả Secret, mật mã phòng, không ghi khóa vào nhật ký.
   Mọi lần đổi kiểm xong hết mới ghi, ghi một lượt, bộ cũ cất ở ZOOM_OLD để quay về. Bản Next.js: next/lib/may-chu/mentor.ts, sửa một bên thì sửa bên kia; kiểm: scripts/zoom-cau-hinh-test.js */
var MQ_ZK = ['ZOOM_SDK_KEY', 'ZOOM_SDK_SECRET', 'ZOOM_API_ACCOUNT', 'ZOOM_API_ID', 'ZOOM_API_SECRET'];
var MQ_ZBAN = 'Đang có Mentor trực hoặc học viên đang gặp Mentor. Đợi kết thúc ca rồi đổi, để không ai bị rớt khỏi phòng.';
function mqZGoi(url, o) { try { var r = UrlFetchApp.fetch(url, Object.assign({ muteHttpExceptions: true }, o)), j = {}; try { j = JSON.parse(r.getContentText() || '{}') || {}; } catch (e) { j = {}; } return { code: r.getResponseCode(), j: j }; } catch (e) { return { code: 0, j: {} }; } }
function mqZBasic(id, sec) { return { method: 'post', headers: { Authorization: 'Basic ' + Utilities.base64Encode(id + ':' + sec) } }; }
/* Thử ba mã Server-to-Server: { tok, sc: các quyền } hoặc { why } (net: chưa gọi được Zoom, không phải mã sai) */
function mqZToken(acc, id, sec) {
  var r = mqZGoi('https://zoom.us/oauth/token?grant_type=account_credentials&account_id=' + encodeURIComponent(acc), mqZBasic(id, sec));
  if (r.code === 200 && r.j.access_token) return { tok: r.j.access_token, sc: String(r.j.scope || '') };
  if (!r.code || r.code >= 500 || r.code === 429) return { net: 1, why: 'Chưa gọi được Zoom để kiểm tra. Thử lại sau ít phút.' };
  return { why: 'Zoom không nhận Account ID, Client ID, Client Secret này. Chép lại cả ba ở app Server-to-Server OAuth và xem app đã bấm Kích hoạt chưa.' };
}
/* Thử Client ID, Client Secret của Meeting SDK bằng một mã đăng nhập giả: Zoom chê mã giả là cặp khóa đúng, chê khóa là khóa sai, trả lời khác là chưa rõ */
function mqZSdk(key, sec) {
  var r = mqZGoi('https://zoom.us/oauth/token?grant_type=authorization_code&code=kiemtra&redirect_uri=' + encodeURIComponent('https://zoom.us'), mqZBasic(key, sec)), e = String(r.j.error || '');
  return e === 'invalid_grant' ? 'ok' : e === 'invalid_client' ? 'bad' : '';
}
/* Quyền còn thiếu của app Server-to-Server (nhận cả tên quyền kiểu cũ). Zoom không trả danh sách quyền thì coi như không biết */
function mqZThieu(sc) {
  var L = String(sc || '').split(/[\s,]+/).filter(String), co = function (re) { return L.some(function (x) { return re.test(x); }); };
  if (!L.length) return [];
  return [['meeting:read:meeting:admin', /^meeting:(read:meeting|read|write|master)(:admin|:master)?$/], ['user:read:zak:admin', /^user:(read:zak|read:token|read|write|master)(:admin|:master)?$/], ['meeting:update:meeting:admin', /^meeting:(update:meeting|write|master)(:admin|:master)?$/]]
    .filter(function (x) { return !co(x[1]); }).map(function (x) { return x[0]; });
}
/* Cuộc họp có thuộc tài khoản trung tâm không: ok, other (Zoom nói không có), '' (chưa hỏi được) */
function mqZHop(tok, num) {
  if (!tok) return { acct: '' };
  var r = mqZGoi('https://api.zoom.us/v2/meetings/' + num, { headers: { Authorization: 'Bearer ' + tok } });
  if (r.code !== 200) return { acct: r.code === 404 ? 'other' : '' };
  return { acct: 'ok', topic: String(r.j.topic || '').slice(0, 60), host: String(r.j.host_email || '').slice(0, 120), pw: String(r.j.password || ''), url: String(r.j.join_url || '') };
}
function mqZDuoi(s) { return s ? '…' + String(s).slice(-4) : ''; }
function mqZCu() { try { return JSON.parse(mqProp('ZOOM_OLD') || 'null'); } catch (e) { return null; } }
function mqZoomXem(C) {
  var sk = mqProp('ZOOM_SDK_KEY'), ss = mqProp('ZOOM_SDK_SECRET'), acc = mqProp('ZOOM_API_ACCOUNT'), id = mqProp('ZOOM_API_ID'), sec = mqProp('ZOOM_API_SECRET'), t = acc && id && sec ? mqZToken(acc, id, sec) : {}, cu = mqZCu();
  return {
    old: cu ? cu.at : 0, oldKey: !!cu && Object.keys(cu.v || {}).some(function (k) { return /^ZOOM_/.test(k); }),
    sdk: { set: !!(sk && ss), id: mqZDuoi(sk), st: sk && ss ? mqZSdk(sk, ss) : '' },
    api: { set: !!(acc && id && sec), id: mqZDuoi(id), acc: mqZDuoi(acc), st: t.tok ? 'ok' : t.why && !t.net ? 'bad' : '', miss: t.tok ? mqZThieu(t.sc) : [] },
    rooms: (C.rooms || []).filter(function (r) { return r && r.id; }).map(function (r) {
      var R = mqProp('ROOM_' + r.id).split('|'), num = String(R[0] || '').replace(/\D/g, ''), h = num ? mqZHop(t.tok, num) : {};
      return { id: r.id, name: r.name || r.id, on: r.on !== false, set: !!num, num: num, pw: !!R[1], pwOk: h.acct === 'ok' && h.pw ? h.pw === (R[1] || '') : null, acct: h.acct || '', topic: h.topic || '', host: h.host || '' };
    })
  };
}
/* Phòng đang dùng: có Mentor trực, học viên đang gọi / đang gặp. rid trống: mọi phòng */
function mqZBan(S, C, rid) {
  var R = rid ? [rid] : (C.rooms || []).map(function (r) { return r && r.id; });
  return R.some(function (id) { return mqLiveOn(id, Date.now()); }) || S.list.some(function (e) { return (e.status === 'in' || e.status === 'call') && (!rid || e.room === rid); });
}
/* Ghi một lượt và cất bộ cũ. moi: { tên thuộc tính: giá trị } */
function mqZGhi(moi, ghiCu) {
  var c = CacheService.getScriptCache(), v = {}, bo = ['mq_ztok', 'mq_rooms'];
  Object.keys(moi).forEach(function (k) { v[k] = mqProp(k); [v[k], moi[k]].forEach(function (x) { if (/^ROOM_/.test(k) && x) bo.push('mq_nowr2_' + String(x).split('|')[0].replace(/\D/g, '')); }); });
  var dat = Object.assign({}, moi); if (ghiCu && Object.keys(moi).some(function (k) { return String(moi[k] || '') !== String(v[k] || ''); })) dat.ZOOM_OLD = JSON.stringify({ at: Date.now(), v: v });
  PropertiesService.getScriptProperties().setProperties(dat);
  bo.forEach(function (k) { c.remove(k); });
}
function mqZoomGo(rid, S, C) {
  if (!(C.rooms || []).some(function (r) { return r && r.id === rid; })) return { ok: false, error: 'Không có phòng này trong Khung giờ & phòng Mentor.' };
  if (mqZBan(S, C, rid)) return { ok: false, error: MQ_ZBAN };
  if (S.list.some(function (e) { return e.status === 'wait' && e.want === rid; })) return { ok: false, error: 'Đang có học viên chờ đúng phòng này. Đợi hết người chờ rồi gỡ.' };
  var m = {}; m['ROOM_' + rid] = ''; mqZGhi(m, true); return { ok: true, rooms: [{ id: rid, set: false }] };
}
function mqZoomLui(S, C, at) {
  var cu = mqZCu(); if (!cu || !cu.v) return { ok: false, error: 'Chưa có bộ cấu hình trước để quay về.' };
  if (at && at !== cu.at) return { ok: false, error: 'Cấu hình Zoom vừa được đổi. Đóng hộp này, xem lại rồi hãy quay lại.' };
  if (mqZBan(S, C, '')) return { ok: false, error: MQ_ZBAN };
  if (S.list.some(function (e) { return e.status === 'wait' && e.want && ('ROOM_' + e.want) in cu.v && !cu.v['ROOM_' + e.want]; })) return { ok: false, error: 'Đang có học viên chờ đúng phòng sắp gỡ. Đợi hết người chờ rồi quay lại.' };
  mqZGhi(cu.v, true); return { ok: true, rooms: [] };
}
/* p: sdkId + sdkSec (cả hai), apiAcc + apiId + apiSec (cả ba), rooms = [{ id, num, pw, url }]. Phần nào trống thì giữ nguyên */
function mqZoomSet(p, S, C) {
  var L = function (m) { return { ok: false, error: m }; }, g = function (k) { return String(p[k] || '').trim(); }, moi = {}, ra = [], du = function (a) { return a.every(String); }, co = function (a) { return a.some(String); };
  var sdk = [g('sdkId'), g('sdkSec')], api = [g('apiAcc'), g('apiId'), g('apiSec')], RM = mqJson(p.rooms, 4000), KH = /^[\w.-]{8,120}$/;
  RM = Array.isArray(RM) ? RM.filter(function (r) { return r && r.id; }) : [];
  if (co(sdk) && !du(sdk)) return L('App Meeting SDK cần đủ Client ID và Client Secret.');
  if (co(api) && !du(api)) return L('App Server-to-Server OAuth cần đủ Account ID, Client ID và Client Secret.');
  if (!co(sdk) && !co(api) && !RM.length) return L('Chưa nhập gì để đổi.');
  if (sdk.concat(api).some(function (x) { return x && !KH.test(x); })) return L('Khóa Zoom chỉ gồm chữ, số, không có dấu cách. Chép lại từ Zoom Marketplace.');
  if (sdk[0] && sdk[0] === (api[1] || mqProp('ZOOM_API_ID')) || api[1] && api[1] === (sdk[0] || mqProp('ZOOM_SDK_KEY'))) return L('Hai app Zoom khác nhau nên Client ID phải khác nhau. Kiểm lại xem có chép nhầm app không.');
  if (co(sdk) || co(api) ? mqZBan(S, C, '') : RM.some(function (r) { return mqZBan(S, C, String(r.id)); })) return L(MQ_ZBAN);
  var accCu = mqProp('ZOOM_API_ACCOUNT'), doiTk = !!api[0] && !!accCu && api[0] !== accCu;
  if (doiTk && !co(sdk)) return L('Account ID này là tài khoản Zoom khác, nên cần nhập cả khóa app Meeting SDK của tài khoản đó.');
  var t = {};
  if (co(api)) { t = mqZToken(api[0], api[1], api[2]); if (!t.tok) return L(t.why); MQ_ZK.slice(2).forEach(function (k, i) { moi[k] = api[i]; }); }
  else if (accCu && mqProp('ZOOM_API_ID') && mqProp('ZOOM_API_SECRET')) t = mqZToken(accCu, mqProp('ZOOM_API_ID'), mqProp('ZOOM_API_SECRET'));
  var sst = ''; if (co(sdk)) { sst = mqZSdk(sdk[0], sdk[1]); /* Chỉ chặn khi khóa đang chạy qua được phép thử này; không thì phép thử chưa chắc đúng với loại app của trung tâm: vẫn lưu, báo chưa kiểm được */
    if (sst === 'bad' && mqZSdk(mqProp('ZOOM_SDK_KEY'), mqProp('ZOOM_SDK_SECRET')) === 'ok') return L('Zoom không nhận Client ID, Client Secret của app Meeting SDK. Chép lại ở mục App Credentials.'); moi.ZOOM_SDK_KEY = sdk[0]; moi.ZOOM_SDK_SECRET = sdk[1]; }
  for (var i = 0; i < RM.length; i++) {
    var f = RM[i], id = String(f.id), cho = (C.rooms || []).filter(function (r) { return r && r.id === id; })[0], ten = cho ? (cho.name || id) + ': ' : '';
    if (!cho || !/^\w{1,20}$/.test(id)) return L('Không có phòng này trong Khung giờ & phòng Mentor.');
    var cu = mqProp('ROOM_' + id).split('|'), num = String(f.num || '').replace(/\D/g, ''), pw = String(f.pw || '').trim(), url = String(f.url || '').trim();
    if (num.length < 9 || num.length > 12) return L(ten + 'số phòng họp (Meeting ID) phải có 9 đến 12 chữ số.');
    if (pw.length > 40 || /[|\s]/.test(pw)) return L(ten + 'mật mã không đúng dạng của Zoom.');
    if (url && !/^https:\/\/([\w-]+\.)*zoom\.us\/[^\s|]*$/.test(url)) return L(ten + 'link mời phải là link zoom.us.');
    var h = mqZHop(t.tok, num), giu = String(cu[0] || '').replace(/\D/g, '') === num;
    if (h.acct === 'other') return L(ten + 'Zoom không thấy cuộc họp này trong tài khoản của trung tâm. Kiểm lại số phòng, hoặc tạo phòng bằng tài khoản Zoom của trung tâm.');
    if (pw && h.pw && pw !== h.pw) return L(ten + 'mật mã khác với mật mã đang đặt trên Zoom. Chép lại, hoặc để trống để máy chủ tự lấy.');
    if (!pw) pw = h.pw || (giu ? cu[1] || '' : ''); /* để trống: lấy từ Zoom, không được thì giữ mật mã cũ của đúng phòng đó */
    if (!pw && h.acct !== 'ok') return L(ten + 'nhập mật mã phòng (Passcode).');
    if (/\|/.test(pw)) return L(ten + 'mật mã trên Zoom có dấu |, đổi mật mã khác rồi thử lại.');
    if (!url) url = giu && cu[2] ? cu[2] : String(h.url || '').replace(/[|\s]/g, '');
    moi['ROOM_' + id] = [num, pw, url].concat(giu && cu[3] ? [cu[3]] : []).join('|');
    ra.push({ id: id, set: true, acct: h.acct, topic: h.topic || '' });
  }
  /* Hai phòng trùng một cuộc họp thì hai Mentor vào chung một phòng */
  var so = {}, trung = ''; (C.rooms || []).forEach(function (r) { if (!r || !r.id) return; var k = 'ROOM_' + r.id, n = String(k in moi ? moi[k] : mqProp(k)).split('|')[0].replace(/\D/g, ''); if (n && so[n]) trung = so[n] + ' và ' + (r.name || r.id); if (n) so[n] = r.name || r.id; });
  if (trung && RM.length) return L(trung + ' đang dùng chung một số phòng họp. Mỗi phòng cần một cuộc họp riêng.');
  /* Đổi khóa: phòng giữ nguyên mà không thuộc tài khoản mới thì chưa ghi gì, để không có lúc khóa mới đi với phòng cũ */
  if (co(api)) { var le = (C.rooms || []).filter(function (r) { if (!r || !r.id || ('ROOM_' + r.id) in moi) return false; var n = mqProp('ROOM_' + r.id).split('|')[0].replace(/\D/g, ''), k = n ? mqZHop(t.tok, n).acct : 'ok'; return k === 'other' || (doiTk && k !== 'ok'); });
    if (le.length) return L(le.map(function (r) { return r.name || r.id; }).join(', ') + ' chưa thuộc tài khoản Zoom này. Nhập phòng mới cho ' + (le.length > 1 ? 'các phòng đó' : 'phòng đó') + ' ở phần Phòng rồi lưu cùng lúc.'); }
  mqZGhi(moi, true);
  return { ok: true, rooms: ra, sdk: sst, miss: co(api) ? mqZThieu(t.sc) : [] };
}
function mqZoomReady() { return !!(mqProp('ZOOM_SDK_KEY') && mqProp('ZOOM_SDK_SECRET')); }
function mqApiToken() {
  var acc = mqProp('ZOOM_API_ACCOUNT'), id = mqProp('ZOOM_API_ID'), sec = mqProp('ZOOM_API_SECRET');
  if (!acc || !id || !sec) return '';
  var c = CacheService.getScriptCache(), t = c.get('mq_ztok'); if (t) return t;
  var r = UrlFetchApp.fetch('https://zoom.us/oauth/token?grant_type=account_credentials&account_id=' + encodeURIComponent(acc), { method: 'post', headers: { Authorization: 'Basic ' + Utilities.base64Encode(id + ':' + sec) }, muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return '';
  var j = JSON.parse(r.getContentText()); c.put('mq_ztok', j.access_token, Math.max(60, (j.expires_in || 3600) - 120));
  return j.access_token;
}
/* { p1: { topic }, ... }: đọc từ Zoom, lưu đệm 6 giờ. Không có khóa API thì trả {} (app hiện tên phòng trong admin) */
function mqRoomInfo(C) {
  var c = CacheService.getScriptCache(), v = c.get('mq_rooms'); if (v) { try { return JSON.parse(v); } catch (e) { /* đọc lại */ } }
  var out = {}, tok = '';
  try { tok = mqApiToken(); } catch (e) { tok = ''; }
  if (tok) mqRooms(C).forEach(function (r) {
    var mn = String(mqProp('ROOM_' + r.id).split('|')[0] || '').replace(/\D/g, ''); if (!mn) return;
    try {
      var h = { headers: { Authorization: 'Bearer ' + tok }, muteHttpExceptions: true };
      var m = UrlFetchApp.fetch('https://api.zoom.us/v2/meetings/' + mn, h); if (m.getResponseCode() !== 200) return;
      var mj = JSON.parse(m.getContentText());
      if (mj.topic) out[r.id] = { topic: String(mj.topic).slice(0, 60) };
    } catch (e) { /* bỏ qua phòng này */ }
  });
  /* Không có khóa API Zoom (hoặc đọc lỗi): lấy tên ở phần thứ 4 của ROOM_<mã>, vd. "8123456789|123456|https://zoom.us/j/...|Thầy Luân - Mentor" */
  mqRooms(C).forEach(function (r) { if (out[r.id]) return; var nm = String(mqProp('ROOM_' + r.id).split('|')[3] || '').trim(); if (nm) out[r.id] = { topic: nm.slice(0, 60) }; });
  c.put('mq_rooms', JSON.stringify(out), tok ? 21600 : 120);
  return out;
}

/* Thử nhanh trong trình soạn Apps Script: chọn hàm mqTest › Chạy, xem Nhật ký thực thi.
   Thấy "zoom: true" là đã đọc được khóa Zoom; "key: true" là đã đặt MENTOR_KEY. */
function mqTest() {
  Logger.log(JSON.stringify(mqHandle({ action: 'mentor_ping' })));
  var z = mqZoom('p1', 0);
  Logger.log(z ? 'Đã ký được vé Zoom cho phòng p1 (số phòng ' + z.meetingNumber + ')' : 'Chưa ký được vé: kiểm ZOOM_SDK_KEY, ZOOM_SDK_SECRET, ROOM_p1');
  CacheService.getScriptCache().remove('mq_rooms');
  Logger.log('Tên phòng đọc từ Zoom: ' + JSON.stringify(mqRoomInfo(mqCfg())) + ' (trống nếu chưa đặt ZOOM_API_ACCOUNT, ZOOM_API_ID, ZOOM_API_SECRET)');
}
