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
import type { NguoiTruc, Tep, HangCho, LuotCho, CauNhan, MayChu, TraLoi, CauGui, PhongTruc } from './kieu';
import { A, KEY, FORCE, MIN, cfg, vd, vday, today, hm, at, TX0, tx, dayTxt, when, isDemo } from './gio';
import { say, CHIME, clip } from './chuong';
import { zoom } from './zoom';

/* Máy chủ chạy thử (Apps Script /exec) đã điền trong admin: hàng chờ nằm ở máy chủ, không dùng học viên mẫu */
export const url = () => {
  if (A.auth && A.auth.trial) return '';
  /* dùng thử như học viên: Mentor mẫu tại chỗ, không nối máy chủ thật */ const u = String(cfg().api || '').trim();
  return /^https:\/\/[^\s]+$/.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u + '/') ? u : '';
};
export let RS: MayChu = {}; /* bản hàng chờ mới nhất lấy từ máy chủ */
export const SEQ = {
  n: 0,
  mut: 0,
}; /* thứ tự gửi (ngoài RS vì RS có lúc được làm mới). Không so giờ máy chủ: Apps Script chạy trên nhiều máy, giờ lệch nhau có thể bỏ nhầm trạng thái mới */
/* Chỉ chạy hàng chờ ở máy chủ khi máy chủ đã có mã Hỏi Mentor (mentor.gs): hỏi thử bằng GET action=mentor_ping (không ghi gì),
   trả về JSON có zoom và key (mentor.gs trả lời ping) mới dùng. Chỉ khi máy chủ TRẢ LỜI mà chưa có mentor.gs (Sheet đăng ký bản cũ) thì app mới chạy như bản demo ('no', 5 phút hỏi lại).
   Máy chủ chậm hay mất mạng là 'off', KHÔNG phải bản demo (anh báo 23/12/2026: học viên xếp hàng giữa mấy học viên mẫu, còn 2 lượt trước mình, trong khi Mentor thật thấy hàng chờ 0).
   'off': trang nói rõ chưa nối được, tự hỏi lại thưa dần (5 giây tới 1 phút, ở trang Hỏi Mentor tối đa 15 giây, lệch ngẫu nhiên để các máy không dồn cùng lúc), không bao giờ hiện hàng chờ giả hay nhận lượt chỉ nằm trên máy này. Bài kiểm: scripts/mentor-noi-test.js */
export const PROBE = { u: '', st: '', at: 0, run: 0, off: 0, gap: 5000, n: 0 };
export const nhip = () => {
  const cap = /^#\/hoi-mentor/.test((A.loc && A.loc.hash) || '') || window.ITTS_ADMIN ? 15000 : 60000;
  return Math.min(cap, 5000 * Math.pow(2, Math.max(0, PROBE.off - 1))) * (0.8 + Math.random() * 0.4);
};
export const probe = () => {
  const u = url();
  if (!u) return;
  if (PROBE.u === u && (PROBE.st === 'ok' || PROBE.run || Date.now() - PROBE.at < (PROBE.st === 'off' ? PROBE.gap : 300000))) return;
  if (PROBE.u && PROBE.u !== u) RS = {}; /* đổi địa chỉ máy chủ: bỏ hàng chờ của máy chủ cũ */
  const lan = (PROBE.n = (PROBE.n || 0) + 1),
    mine0 = () => PROBE.u === u && PROBE.n === lan;
  Object.assign(PROBE, {
    u,
    st: PROBE.u === u && PROBE.st === 'off' ? 'off' : 'wait',
    at: Date.now(),
    run: 1,
  }); /* đang 'off' thì hỏi lại ngầm, màn hình không nháy về màn chờ */
  const tell = () =>
    subs.forEach((f) => {
      try {
        f();
      } catch (e) {
        /* bỏ qua */
      }
    });
  /* Quá 12 giây chưa trả lời: báo chưa nối được, nhưng vẫn nghe tiếp lần hỏi này (tối đa 25 giây), trả lời muộn vẫn dùng */
  setTimeout(() => {
    if (mine0() && PROBE.run && PROBE.st === 'wait') {
      PROBE.st = 'off';
      RS.net = false;
      tell();
    }
  }, 12000);
  const ac = window.AbortController ? new AbortController() : null,
    acT = ac ? setTimeout(() => ac.abort(), 25000) : 0;
  let tk: string | null = null; /* Cổng Mentor: token dùng thử máy chủ trả kèm ping (dòng gợi ý dưới khung đăng nhập) */
  /* ok: máy chủ có mentor.gs; no: máy chủ trả lời bình thường mà không có mentor.gs; off: lỗi mạng, quá giờ, Google báo lỗi (trang HTML), máy chủ báo bận */
  fetch(u + (u.includes('?') ? '&' : '?') + 'action=mentor_ping', ac ? { signal: ac.signal } : {})
    .then((r) => r.json())
    .then((j) => {
      if (j && typeof j.tok === 'string') tk = j.tok;
      return j && j.ok && 'zoom' in j && 'key' in j ? 'ok' : j && j.ok ? 'no' : 'off';
    })
    .catch(() => 'off')
    .then((st) => {
      clearTimeout(acT);
      if (!mine0()) return;
      const da = PROBE.st === 'ok';
      if (st === 'off' && !da) {
        PROBE.off++;
        PROBE.gap = nhip();
      } else PROBE.off = 0;
      Object.assign(PROBE, { st: da ? 'ok' : st, at: Date.now(), run: 0 });
      if (st === 'ok') {
        setTimeout(guiBu, 0);
        if (tk != null) RS.tok = tk;
        RS.net = true;
        setTimeout(() => poll(true), 0);
      } else if (st === 'off' && !da) RS.net = false;
      tell();
    });
};
export const thuLai = () => {
  if (PROBE.run || PROBE.st !== 'off') return;
  PROBE.off = 0;
  PROBE.at = 0;
  probe();
};
/* Đã điền địa chỉ máy chủ là chạy theo máy chủ, kể cả lúc còn đang hỏi thử hay mất mạng: câu hỏi, lượt xếp hàng luôn được gửi đi, không lưu nhầm vào hàng chờ mẫu trên máy */
export const api = () => {
  const u = url();
  if (!u) return '';
  if (PROBE.u !== u || PROBE.st !== 'ok') {
    probe();
    return PROBE.st === 'no' ? '' : u;
  }
  return u;
};
/* Trạng thái máy chủ: '' chưa điền, 'wait' đang hỏi, 'off' chưa nối được (chậm, mất mạng), 'no' máy chủ chưa có mã Hỏi Mentor, 'ok' đã nối */
export const srv = () => {
  const u = url();
  if (!u) return '';
  api();
  return PROBE.u === u ? PROBE.st : 'wait';
};

/* ---------- Lưu trữ ---------- */
export const blank = (): HangCho => ({ day: today(), seq: 0, list: [], asks: [], hist: [], cred: [] });
export const load = (): HangCho => {
  let d: any;
  try {
    d = JSON.parse(localStorage.getItem(KEY) || 'null');
  } catch (e) {
    d = null;
  }
  if (!d || typeof d !== 'object' || !Array.isArray(d.list)) d = blank();
  d.asks = Array.isArray(d.asks) ? d.asks : [];
  d.hist = Array.isArray(d.hist) ? d.hist : [];
  d.cred = Array.isArray(d.cred) ? d.cred : [];
  if (d.day !== today()) {
    /* qua ngày mới: hàng chờ làm lại từ đầu, lượt của mình giữ vào lịch sử */
    d.list.filter((x: any) => x.me && ['done', 'skip', 'left'].includes(x.status)).forEach((x: any) => d.hist.push(x));
    d.list.filter((x: any) => ['wait', 'call'].includes(x.status)).forEach((x: any) => toAsk(d, x));
    d.list = [];
    d.day = today();
    d.seeded = false;
    d.hist = d.hist.slice(-50);
    d.fresh = 1;
  }
  return d;
};
export const save = (d: HangCho) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch (e) {
    /* bộ nhớ đầy */
  }
};
export const nid = (d: HangCho, p: any) => p + (++d.seq).toString(36) + Date.now().toString(36).slice(-3);
export const cur = (a: CauNhan) => (a.more && a.more.length ? a.more[a.more.length - 1] : a);
export const toAsk = (d: HangCho, x: any) => {
  if (A.mq.noQ(x.text) && !(x.files || []).length) return;
  d.asks.push({
    id: 'h' + x.id,
    me: x.me,
    name: x.name,
    skill: x.skill,
    text: x.text,
    files: x.files || [],
    ctx: x.ctx || null,
    at: Date.now(),
    from: 'queue',
    status: 'new',
  });
};

/* ---------- Khung giờ ---------- */
export const slots = () => (cfg().slots || []).filter((s) => s && s.on !== false && s.from && s.to);
export const roomsAll = () => (cfg().rooms || []).filter((r) => r && r.on !== false);
/* Có máy chủ: chỉ hiện các phòng máy chủ báo đã có phòng Zoom (ROOM_<mã> trong Script Properties), phòng chưa đặt thì ẩn với học viên. Chưa nối phòng nào thì không còn phòng, không ai vào trực hay xếp hàng được */
export const rooms = () => {
  const A0 = roomsAll(),
    R = api() && Array.isArray(RS.ready) ? RS.ready : null;
  if (!R) return A0;
  return A0.filter((r) => R.includes(r.id));
};
export const roomsOff = () => {
  const on = rooms().map((r) => r.id);
  return roomsAll().filter((r) => !on.includes(r.id));
};
/* Tên mentor = tên phòng Zoom (máy chủ đọc tên cuộc họp: rooms[id].topic, vd. "Cô Lan - Viết, Nói"); chưa nối Zoom thì tên phòng trong admin ("Phòng 1") */
export const zr = (r?: PhongTruc | null | undefined) => (RS.rooms && r && RS.rooms[r.id]) || {};
/* Tên phòng: tên admin đặt (Khung giờ & phòng Mentor), vd. Phòng 1. Tên Mentor đang trực hiện riêng (tên tự nhập khi bắt đầu ca). Chưa đặt tên thì lấy tên cuộc họp Zoom */

export const roomName = (r?: PhongTruc | null | undefined) => (r ? String(r.name || '').trim() || zr(r).topic || 'Phòng' : '');
export const mentorOf = (r?: PhongTruc | null | undefined) => ({ name: ((r && liveBy(r.id)) || {}).by || roomName(r) });
export const roomLabel = roomName;
export const dayOn = (t: number) => {
  const D = cfg().days;
  return !Array.isArray(D) || !D.length || D.map(Number).includes(vd(t).getUTCDay());
};
/* Ca đang mở lúc t, ca kế tiếp (trong 7 ngày tới). Bản demo có nút xem như trong giờ / ngoài giờ (localStorage 'itts-mq-force', app và trang quản trị dùng chung) */
export const forced = () => {
  if (!isDemo() || api()) return '';
  /* có máy chủ: nút xem thử đã ẩn, lựa chọn cũ còn lưu trên máy không được làm phòng hiện mở */ try {
    return localStorage.getItem(FORCE) || '';
  } catch (e) {
    return '';
  }
};
/* Khung giờ của một phòng (rooms[].slots nếu có, không thì các ca chung); chỉ dùng để ghi Trong giờ / Ngoài giờ */
export const own = (r: PhongTruc) => (Array.isArray(r.slots) ? r.slots.filter((x: any) => x && x.on !== false && x.from && x.to) : []);
/* Phòng mở khi có Mentor đang trực ở phòng đó (bấm Bắt đầu ca trực ở admin › Điều hành buổi), trong hay ngoài khung giờ đều được.
   Khung giờ chỉ để ghi "Trong giờ" / "Ngoài giờ". Mỗi phòng một Mentor: phòng đã có người trực thì Mentor khác chỉ vào phòng còn lại.
   Có máy chủ: phòng đang trực và tên người trực do máy chủ trả (res.live, res.liveBy). Bản demo: lưu tại chỗ. Quá 3 phút không có nhịp (khớp MQ_LIVE_MS trong mentor.gs) thì phòng tự tắt */
export const LIVE_MS = 3 * MIN;
export const lsGet = (k: string) => {
  try {
    return localStorage.getItem(k) || '';
  } catch (e) {
    return '';
  }
};
/* Cổng Mentor (mentor.html) dùng khóa lưu riêng để không lẫn với trang quản trị mở trên cùng máy */
export const PORTAL = window.ITTS_PORTAL === 'mentor',
  BYK = PORTAL ? 'itts-mp-by' : 'itts-mq-by',
  CIDK = PORTAL ? 'itts-mp-cid' : 'itts-mq-cid';
export const cid = () => {
  let v = lsGet(CIDK);
  if (!v) {
    v = 'm' + Math.random().toString(36).slice(2, 10);
    try {
      localStorage.setItem(CIDK, v);
    } catch (e) {
      /* bỏ qua */
    }
  }
  return v;
};
export const myName = () => lsGet(BYK) || 'Mentor';
export const localLive = (t = Date.now()) => {
  const L = load().live || {},
    o: Record<string, NguoiTruc> = {};
  Object.keys(L).forEach((id) => {
    const v = L[id];
    if (v && typeof v === 'object' && t - v.at < LIVE_MS) o[id] = v;
  });
  return o;
};
export const liveIds = () => (api() ? (Array.isArray(RS.live) ? RS.live : []) : Object.keys(localLive()));
export const liveOn = (id: string) => liveIds().includes(id);
export const liveNow = () =>
  rooms()
    .filter((r) => liveOn(r.id))
    .map((r) => r.id);
/* Ai đang trực phòng: { by, mine } */
export const liveBy = (id: string) => {
  if (!liveOn(id)) return null;
  const v = api() ? (RS.liveBy || {})[id] || {} : ((localLive()[id] || {}) as Partial<NguoiTruc> & { fix?: boolean });
  return { by: teamName(id, v.by), mine: !!v.cid && v.cid === cid(), pause: +v.pause! || 0, fix: !!v.fix };
};
/* Tên chung chung "Mentor" (quản trị mở ca không ghi tên): hiện tên thầy được phân phòng này (MENTOR_ROOM.team) */
export function teamName(id: string, by?: string | undefined) {
  by = String(by || '').trim();
  if (by && !/^mentor$/i.test(by)) return by;
  const T = ((A.MENTOR_ROOM || {}).team || []).filter((m) => m && m.name && (m.rooms || []).map(String).includes(String(id)));
  return T.length === 1 ? T[0].name : by || 'Mentor';
}
/* Có mặt trong phòng (để đồng hồ lượt chỉ chạy khi cả hai cùng trong phòng): học viên báo here (1 Zoom trong trang, 2 app Zoom);
   trang thầy báo đang mở Zoom vai chủ trì (ZK.room) và những lượt thấy trong Zoom (ZK.ids) */
/* Lượt này học viên đang mở Zoom (ở tab này, tab khác hay máy khác). bao-luot.ts đặt hàm thật khi chạy ở app học viên */
export const VAO: { dang(e: LuotCho): boolean } = { dang: () => false };
export let ZX = ''; /* phòng Mentor đang trực mà Zoom mở lỗi: máy chủ báo cho học viên đang chờ */
export let HERE = '',
  ZK: { room: string; ids: string[]; tr: number | boolean } = { room: '', ids: [], tr: 0 };
/* Thời gian còn lại của lượt: máy chủ tính e.used (chỉ cộng khi cả hai trong phòng), e.run = đang chạy; bản demo tính từ lúc vào phòng */
export const turnLeft = (e: LuotCho | null | undefined) => {
  if (!e) return 0;
  const T = turnMs();
  if (e.used != null && api()) return T - (+e.used || 0) - (e.run ? Math.max(0, Date.now() - (e._tk || e._rx || Date.now())) : 0);
  return e.inAt ? e.inAt + T - Date.now() : T;
};
export const paused = (e: LuotCho | null | undefined) => !!(e && e.status === 'in' && api() && e.used != null && !e.run);
export let HB = ''; /* phòng trang Điều hành buổi đang trực: gửi kèm mỗi lần cập nhật để máy chủ biết Mentor còn trực */
/* room = 'auto': Vào trực, máy chủ chọn phòng trống đầu tiên (Phòng 1 rồi Phòng 2…), trả về phòng đã vào */
export const setLive = (room: string, on: boolean) => {
  if (api()) {
    if (!on && HB === room)
      HB =
        ''; /* Kết thúc ca: thôi gửi nhịp ngay, không chờ máy chủ trả lời (nhịp gửi sau lúc bấm làm máy chủ bật lại phòng, F5 thì tự vào trực lại; anh báo 17/12/2026) */
  }
  if (api())
    return send('live', { room, on: on ? '1' : '', cid: cid(), by: myName() }).then((res) => {
      const ok = !!(res && res.ok),
        r = (res && res.room) || room;
      if (ok) HB = on ? r : HB === r ? '' : HB;
      return ok ? { ok, room: r } : { ok, error: (res && res.error) || '' };
    });
  const d = load();
  d.live = d.live || {};
  if (room === 'auto') {
    const L0 = d.live,
      fr = rooms()
        .map((r) => r.id)
        .find((id) => {
          const v0 = L0[id];
          return !(v0 && typeof v0 === 'object' && Date.now() - v0.at < LIVE_MS && v0.cid !== cid());
        });
    if (!fr) return Promise.resolve({ ok: false, error: 'Các phòng đều đã có Mentor trực. Bạn thử lại sau nhé.' });
    room = fr;
  }
  const v = d.live[room];
  if (on && v && typeof v === 'object' && Date.now() - v.at < LIVE_MS && v.cid !== cid())
    return Promise.resolve({ ok: false, error: 'Phòng này đang có ' + (v.by || 'Mentor khác') + ' trực. Bạn chọn phòng còn lại nhé.' });
  if (on) d.live[room] = { at: Date.now(), by: myName(), cid: cid(), pause: v && v.cid === cid() ? +v.pause! || 0 : 0 };
  else delete d.live[room];
  HB = on ? room : HB === room ? '' : HB;
  save(d);
  subs.forEach((f) => {
    try {
      f();
    } catch (e) {
      /* bỏ qua */
    }
  });
  return Promise.resolve({ ok: true, room });
};
export const liveBeat = () => {
  if (!HB || api()) return;
  const d = load();
  d.live = d.live || {};
  const v0 = d.live[HB];
  d.live[HB] = { at: Date.now(), by: myName(), cid: cid(), pause: v0 && v0.cid === cid() ? +v0.pause! || 0 : 0 };
  save(d);
};
/* Giải lao (trước đây gọi là Ngưng nhận học viên) / Bắt đầu tự động nhận (on = true: ngưng). Bật lại thì mời ngay người kế tiếp */
export const setPause = (room: string, on: boolean) => {
  if (api()) return send('pause', { room, on: on ? '1' : '', cid: cid() }).then((res) => ({ ok: !!(res && res.ok), error: (res && res.error) || '' }));
  const d = load(),
    v = (d.live || {})[room];
  if (!v) return Promise.resolve({ ok: false, error: 'Phòng này không do máy bạn trực.' });
  v.pause = on ? Date.now() : 0;
  if (!on) callNext(d, room);
  save(d);
  subs.forEach((f) => {
    try {
      f();
    } catch (e) {
      /* bỏ qua */
    }
  });
  return Promise.resolve({ ok: true });
};
export const wins = (day: string) =>
  slots()
    .map((x) => ({
      slot: x,
      start: at(day, x.from),
      end: at(day, x.to),
      rooms: rooms()
        .filter((r) => !own(r).length)
        .map((r) => r.id),
    }))
    .concat(
      ...rooms().map((r) =>
        own(r).map((x: any) => ({ slot: Object.assign({ name: r.name }, x), start: at(day, x.from), end: at(day, x.to), rooms: [r.id], special: true })),
      ),
    )
    .filter((w) => w.rooms.length && w.end > w.start);
/* Đang trong khung giờ trực (chỉ để ghi trạng thái) */
export const hoursNow = (t = Date.now()) => {
  const day = vday(t);
  const W = dayOn(t) ? wins(day).filter((w) => t >= w.start && t < w.end) : [];
  return W.length ? { slot: W[0].slot, end: Math.max(...W.map((w) => w.end)) } : null;
};
export const roomOpen = (r?: PhongTruc | null | undefined) => {
  if (!r || cfg().on === false) return false;
  const f = forced();
  if (f === 'closed') return false;
  if (f === 'open') return true;
  return liveOn(r.id);
};
export const nowSlot = (t = Date.now()) => {
  if (cfg().on === false) return null;
  const f = forced();
  if (f === 'closed') return null;
  const day = vday(t),
    Hh = hoursNow(t);
  if (f === 'open') {
    const s0 = (Hh && Hh.slot) || slots()[0] || { name: 'Ca trực', from: '00:00', to: '23:59' };
    return { slot: s0, start: t - 30 * MIN, end: Math.max(t + 2 * 60 * MIN, at(day, '23:59')), forced: true, rooms: rooms().map((r) => r.id), inHours: !!Hh };
  }
  const LV = liveNow();
  return LV.length ? { slot: Hh ? Hh.slot : { name: '' }, start: t, end: Hh ? Hh.end : t + 60 * MIN, rooms: LV, inHours: !!Hh } : null;
};
export const nextSlot = (t = Date.now()) => {
  for (let i = 0; i < 8; i++) {
    const day = vday(t + i * 864e5);
    if (!dayOn(at(day, '12:00'))) continue;
    const s = wins(day)
      .sort((a, b) => a.start - b.start)
      .find((x) => x.start > t);
    if (s) return s;
  }
  return null;
};
/* "09:00–12:00, 15:00–20:00" (+ giờ riêng của phòng nếu có) */
/* "từ 15:00 hôm nay": ca kế tiếp, dùng trong lời "Mentor trả lời ..." */
/* Câu nhắn hỏi được hứa trả lời trong ca đang trực lúc gửi, hoặc ca kế tiếp (chữ aWhen, how5). Ca đó hết 30 phút mà chưa có trả lời là trễ */
export const caHen = (at: number) => {
  const H = hoursNow(at);
  return H && H.end - at >= 30 * MIN ? H : null;
}; /* gửi lúc ca còn dưới 30 phút thì hẹn sang ca sau */
export const askTxt = (at = Date.now()) => {
  const H = cfg().on !== false && forced() !== 'closed' && caHen(at);
  return H && H.end > Date.now() ? tx('nextNow', { time: hm(H.end) }) : nextTxt();
}; /* lời hẹn trả lời câu nhắn hỏi, khớp askLate */
export const askLate = (a: CauNhan | null) => {
  if (!a || a.status !== 'new') return false;
  const at = +(((a.more || []).slice(-1)[0] || {}).at || a.at) || 0,
    S = at && (caHen(at) || nextSlot(at));
  return !!(S && +S.end && Date.now() > +S.end + 18e5);
};
export const nextTxt = () => {
  const N = nextSlot();
  return N ? tx('nextAt', { time: hm(N.start), day: dayTxt(N.start) }) : tx('nextNone');
};
export const todaySlots = () =>
  slots()
    .map((s) => s.from + '–' + s.to)
    .concat(
      rooms()
        .filter((r) => own(r).length)
        .map(
          (r) =>
            (r.name || 'Phòng') +
            ' ' +
            own(r)
              .map((x: any) => x.from + '–' + x.to)
              .join(', '),
        ),
    );

/* ---------- Quyền dùng: Mentor không giới hạn còn hạn, hoặc còn ngày Mentor ---------- */
export const right = () => {
  if (!A.mentor) return { ok: false };
  /* ok: được xếp hàng gặp Zoom (Mentor không giới hạn còn hạn, hoặc còn ngày kể cả ngày quà).
     text: nhắn hỏi Mentor không giới hạn (chỉ khi có gói Mentor trả phí còn hạn; ngày quà Trọn bộ chỉ dùng gặp Zoom).
     gift: chỉ còn ngày quà. Chưa có gói: nhắn hỏi theo số câu thử (freeAsks) */
  const M = A.mentor(),
    /* Mentor theo ngày (28/12/2026) và theo tháng (30/12/2026) chỉ dùng khi đang có app; hết hạn app thì gói Mentor còn đó, gia hạn là dùng tiếp (cho). Mentor 1-1, Giáo viên 1-1 không đi qua hàng chờ này */
    app = !A.appActive || A.appActive(),
    thang = !!(M.unl && M.uLeft > 0),
    unl = thang && app,
    cho = !app && (thang || M.left > 0);
  return {
    ok: unl || (app && M.left > 0),
    text: unl || (app && M.paidLeft > 0),
    gift: !thang && M.paidLeft <= 0 && M.gLeft > 0,
    cho,
    thang,
    unl,
    left: cho && thang ? M.uLeft : M.left,
    pend: M.pend,
    M,
  };
};
/* Đồng ý gửi dữ liệu cho Mentor (luật BVDLCN, anh đồng ý 18/12/2026): tích một lần, lưu kèm thời điểm. Chưa đồng ý thì không gửi tên lên máy chủ */
export const CONSENT = 'itts-mq-consent';
export const CONSENT_V = 2; /* đổi câu chữ đồng ý về nội dung thì tăng số này để hỏi lại. 2 (23/12/2026): thêm mục tiêu, ngày thi */
export const consentGet = () => {
  if (A.auth && A.auth.trial) return { at: Date.now(), v: CONSENT_V }; /* bản học thử không gửi gì cho Mentor: không hỏi đồng ý, chỗ ô đồng ý là câu nhắc tryMqNote */
  try {
    const v = JSON.parse(localStorage.getItem(CONSENT) || 'null');
    return v && (v.v || 1) >= CONSENT_V ? v : null;
  } catch (e) {
    return null;
  }
};
export const consent = () => !!consentGet();
export const consentSet = (v: any) => {
  try {
    if (v) localStorage.setItem(CONSENT, JSON.stringify({ at: Date.now(), v: CONSENT_V }));
    else localStorage.removeItem(CONSENT);
  } catch (e) {
    /* bỏ qua */
  }
};
export const meName = () => {
  const p = (A.store && A.store.get().profile) || {};
  return p.fullName || p.name || 'Bạn';
};

/* ---------- Ước tính giờ vào phòng ----------
   Mỗi phòng rảnh lúc nào (người đang trong phòng hết lượt, người đang được gọi vào rồi hết lượt), rồi xếp lần lượt
   những người đứng trước vào phòng rảnh sớm nhất. */
export const turnMs = () => Math.max(1, +cfg().turnMins! || 5) * MIN;
/* Mỗi người chờ chỉ vào được phòng mình chọn (want), hoặc phòng nào rảnh sớm nhất nếu chọn "Phòng nào trống trước".
   want: phòng của người mới định xếp (khi chưa có id), '' = phòng nào trống trước. pos: thứ tự trong những người cùng lối vào. */
/* Người chọn đích danh một phòng mà phòng đó đang đóng (hết giờ riêng, tắt) thì vào phòng nào trống trước */
export const fits = (e: { want?: string }, r: PhongTruc) => !e.want || e.want === r.id || !roomOpen(rooms().find((x) => x.id === e.want));
export const estimate = (d: HangCho, id: string | null, want?: string) => {
  const R0 = rooms(),
    op = R0.filter((r) => roomOpen(r)),
    R = op.length ? op : R0;
  if (!R.length) return null;
  const now = Date.now(),
    T = turnMs();
  const free = R.map((r) => {
    const x = d.list.find((e: LuotCho) => e.room === r.id && ['in', 'call'].includes(e.status));
    return !x ? now : x.status === 'in' ? Math.max(now, now + turnLeft(x)) : now + T;
  });
  const wait = d.list.filter((e: LuotCho) => e.status === 'wait').sort((a, b) => a.at - b.at);
  const pick = (e: { want?: string }) => {
    let k = -1;
    R.forEach((r, i) => {
      if (fits(e, r) && (k < 0 || free[i] < free[k])) k = i;
    });
    return k < 0 ? 0 : k;
  };
  const done: { want?: string }[] = [];
  const out = (k: number) => {
    const n = done.filter((x) => fits(x, R[k])).length;
    return { start: free[k], mins: Math.max(0, Math.ceil((free[k] - now) / MIN)), pos: n + 1, ahead: n, room: R[k].id };
  };
  for (const e of wait) {
    const k = pick(e);
    if (e.id === id) return out(k);
    done.push(e);
    free[k] += T;
  }
  return out(pick({ want: want || '' }));
};
/* Phòng học viên chọn vừa hết ca mà mình còn đang chờ: báo rõ, đổi phòng không mất chỗ */
export const shut = (e: LuotCho | null | undefined) => !!(e && e.status === 'wait' && e.want && !roomOpen(rooms().find((x) => x.id === e.want)));
/* Nhận lượt cuối: giờ hết khung trực hôm nay (đang trong khung, hoặc vừa hết khung mà thầy còn trực nốt) */
export const hoursEnd = (t = Date.now()) => {
  const H = hoursNow(t);
  return H ? H.end : 0;
}; /* ngoài khung giờ mà Mentor còn trực: không giới hạn lượt cuối */
export const cutAt = (t = Date.now()) => {
  const end = hoursEnd(t);
  return end ? end - Math.max(0, cfg().lastMins == null ? +cfg().turnMins! || 5 : +cfg().lastMins!) * MIN : 0;
};
/* Người mới còn vào hàng chờ được không. Có máy chủ thì theo máy chủ (giữ chỗ cho người bị từ chối trước); bản demo thì tự tính.
   Trả về null nếu được, { next } nếu ca sắp hết và hàng đã đủ người kịp gặp */
export const late = (want?: string) => {
  if (forced() === 'open') return null;
  if (api()) {
    const L = RS.lj;
    return L && L.ok === false ? { next: nextTxt() } : null;
  }
  const cut = cutAt();
  if (!cut) return null;
  const E = estimate(load(), null, want);
  return E && E.start > cut ? { next: nextTxt() } : null;
};
/* Người đang trong hàng mà dự kiến tới lượt sau giờ nhận lượt cuối: báo sớm */
export const lateMine = (d: HangCho, e: LuotCho | null | undefined) => {
  const cut = cutAt();
  if (!cut || !e || e.status !== 'wait' || forced() === 'open') return false;
  const E = estimate(d, e.id);
  return !!(E && E.start > cut);
};
/* Số người đang chờ và giờ chờ dự kiến của từng phòng (cho học viên chọn phòng) */
export const roomStats = (d: HangCho) =>
  rooms().map((r) => {
    const E = estimate(d, null, r.id);
    return { r, open: roomOpen(r), wait: d.list.filter((e: LuotCho) => e.status === 'wait' && e.want === r.id).length, mins: E ? E.mins : 0 };
  });

export const breakMs = () => Math.max(5, Math.min(600, +cfg().breakSecs! || 30)) * 1000;
/* ---------- Hành động ---------- */
export const callNext = (d: HangCho, roomId: string) => {
  const r = rooms().find((x) => x.id === roomId);
  if (!r || !roomOpen(r)) return null;
  const lv = api() ? null : (d.live || {})[roomId];
  if (lv && +lv.pause!) {
    if (Date.now() - lv.pause! < breakMs()) return null;
    lv.pause = 0;
  } /* bản demo: thầy đang tạm nghỉ, hết breakSecs giây thì tự nhận lại */
  if (d.list.some((e: LuotCho) => e.room === roomId && ['in', 'call'].includes(e.status))) return null;
  const e = d.list.filter((x: LuotCho) => x.status === 'wait' && fits(x, r)).sort((a, b) => a.at - b.at)[0];
  if (!e) return null;
  e.status = 'call';
  e.room = roomId;
  e.calls = (e.calls || 0) + 1;
  e.callAt = Date.now();
  return e;
};
export const finish = (d: HangCho, e: LuotCho, why?: string) => {
  e.status = 'done';
  e.endAt = Date.now();
  e.endWhy = why || '';
};
/* Chạy luật theo thời gian: hết giờ gọi, hết giờ lượt, hết ca. auto: tự mời người kế tiếp khi phòng trống (mentor mẫu ở bản demo, hoặc cài đặt autoNext). */
export const tick = (d: HangCho, auto: boolean) => {
  const now = Date.now(),
    C = cfg(),
    T = turnMs(),
    callMs = Math.max(10, +C.callSecs! || 30) * 1000,
    maxCalls = Math.max(1, +C.maxCalls! || 2);
  let ch = false;
  d.list.forEach((e: LuotCho) => {
    if (e.status === 'call' && now - e.callAt! >= callMs) {
      ch = true;
      if (e.calls! >= maxCalls) {
        e.status = 'skip';
        e.endAt = now;
        e.endWhy = 'nocall';
      } else {
        e.calls! += 1;
        e.callAt = now;
        e.ackAt = 0;
      }
    }
    if (e.status === 'call' && e.fake && now - e.callAt! > 4000) {
      e.status = 'in';
      e.inAt = now;
      ch = true;
    }
    if (e.status === 'in' && now - e.inAt! >= T) {
      finish(d, e, 'time');
      ch = true;
    }
  });
  if (!nowSlot(now)) {
    /* hết ca: người còn chờ chuyển sang tin nhắn hỏi Mentor */
    d.list
      .filter((e: LuotCho) => e.status === 'wait' || e.status === 'call')
      .forEach((e: LuotCho) => {
        e.status = 'left';
        e.endAt = now;
        e.endWhy = 'closed';
        toAsk(d, e);
        ch = true;
      });
  } else if (auto || C.autoNext)
    rooms().forEach((r) => {
      if (callNext(d, r.id)) ch = true;
    });
  return ch;
};
/* Học viên mẫu của bản demo: mỗi ngày (lúc đang trong ca) có 2 người trong phòng và vài người đang chờ */
export const FAKE = [
  ['Trần Bảo Ngọc', 'Viết', 'Task 1 thư phàn nàn: mở thư thế nào cho đúng giọng trang trọng?'],
  ['Lê Quốc Huy', 'Nghe', 'Part 3 em hay sai câu suy luận ý người nói, có mẹo nghe không ạ?'],
  ['Phạm Thu Hà', 'Nói', 'Part 2 em hết ý sau 1 phút, nhờ thầy cô gợi ý cách kéo dài.'],
  ['Võ Minh Khang', 'Ngữ pháp, từ vựng', 'Câu điều kiện loại 2 và 3 khác nhau thế nào khi viết thư?'],
  ['Đỗ Gia Linh', 'Đọc', 'Bài đọc 4 em làm không kịp giờ, nên đọc câu hỏi trước hay đọc bài trước?'],
];
/* Bản Học thử (#/hoc-thu): câu học viên mẫu đã hỏi và Mentor đã trả lời, lúc nào mở cũng có, không chờ giờ trực. Chữ sửa ở admin › Chữ trên app (thuHoi…) */
const seedThu = (d: HangCho) => {
  const thu = d as HangCho & { thu?: number };
  if (!(A.auth && A.auth.trial) || thu.thu) return false;
  thu.thu = 1;
  const ai = A.auth.tryAi || '',
    L = ai === 'moi' ? [] : ai === 'aptis' ? ['A'] : ai === 'ca-hai' ? ['A', 'V'] : ['V'];
  L.forEach((k, i) =>
    d.asks.push({
      id: nid(d, 'a'),
      demo: true,
      me: true,
      name: meName(),
      skill: k === 'V' ? 'Viết' : 'Nói',
      text: A.uiTx('thuHoi' + k),
      files: [],
      at: Date.now() - (51 + i * 24) * 60 * MIN,
      from: 'text',
      status: 'ans',
      seen: true,
      answer: A.uiTx('thuTra' + k),
      ansBy: 'Mentor',
      ansAt: Date.now() - (47 + i * 24) * 60 * MIN,
    }),
  );
  return L.length > 0;
};
export const seed = (d: HangCho) => {
  if (d.seeded || !isDemo() || api() || !nowSlot()) return false;
  d.seeded = true;
  const now = Date.now(),
    R = rooms();
  FAKE.forEach((f, i) => {
    const e: LuotCho = {
      id: nid(d, 'q'),
      fake: true,
      name: f[0],
      skill: f[1],
      text: f[2],
      files: i === 0 ? [{ name: 'task1-bai-viet.jpg', size: 182000 }] : [],
      kind: 'live',
      status: 'wait',
      want: i === 3 && R[0] ? R[0].id : '',
      at: now - (40 - i * 6) * MIN,
      calls: 0,
    };
    if (i < R.length) {
      e.status = 'in';
      e.room = R[i].id;
      e.calls = 1;
      e.callAt = now - Math.max(1, Math.round((+cfg().turnMins! || 5) * (0.3 + 0.25 * i))) * MIN;
      /* đang giữa lượt, theo độ dài lượt trong admin */ e.inAt = e.callAt + 20000;
    }
    /* Hồ sơ học tập mẫu, và một lượt trước có ghi chú để thử bảng hồ sơ học viên ở trang Điều hành */
    e.prof = {
      course: ['VSTEP B1', 'VSTEP B2', 'VSTEP B1', 'Pre-VSTEP', 'VSTEP B2'][i],
      prog: [46, 72, 18, 55, 63][i],
      last: ['Bài 9: Letters of complaint', 'Bài 14: Listening Part 3', 'Bài 4: Speaking Part 2', 'Bài 11: Conditionals', 'Bài 16: Reading speed'][i],
      tests:
        i === 3
          ? []
          : [
              ['Reading mini test 2 (có bấm giờ)', 'reading', 1],
              ['Listening mini test 2 (có bấm giờ)', 'listening', 2],
              ['Thi thử · Đề thi thử số 1 (Nghe + Đọc)', 'mock', 4],
            ]
              .slice(0, i === 2 ? 1 : 3)
              .map((x, j) => ({
                n: x[0],
                k: x[1],
                s: [[7.5, 6.5, 6], [8.5, 8, 7], [5, 5.5, 4.5], [], [7, 6.5, 6]][i][j],
                d: new Date(now - +x[2] * 1440 * MIN).toISOString().slice(0, 10),
              })),
      odds: ['B1 68%', 'B2 54%', 'B1 41%', 'A2 80%', 'B2 61%'][i],
      weak: [['Viết thư 58%'], ['Suy luận ý người nói 52%'], ['Nói Part 2 60%'], [], ['Tìm ý chính 64%']][i],
      streak: [12, 5, 2, 30, 8][i],
    };
    d.list.push(e);
    if (i < 2)
      d.hist.push({
        id: nid(d, 'q'),
        fake: true,
        name: f[0],
        skill: f[1],
        text: i ? 'Part 3 em nghe không kịp, nên ghi chú thế nào ạ?' : 'Thư phàn nàn nên mở bài thế nào?',
        files: [],
        kind: 'live',
        status: 'done',
        room: R[0] ? R[0].id : 'p1',
        at: now - 3 * 1440 * MIN,
        inAt: now - 3 * 1440 * MIN,
        endAt: now - 3 * 1440 * MIN + 5 * MIN,
        rate: i ? 3 : 4,
        tags: i ? ['Cần luyện thêm'] : ['Tiến bộ'],
        note: i ? 'Ghi chú chưa có hệ thống, đã gợi ý ghi từ khóa theo cột.' : 'Đã nắm cấu trúc thư, còn sai giọng trang trọng ở câu kết.',
        tip: i ? 'Luyện 2 bài Part 3 mỗi ngày, ghi từ khóa.' : 'Ôn mẫu câu kết thư trang trọng.',
        docs: [],
        noteBy: 'Mentor mẫu',
      });
  });
  if (!(A.auth && A.auth.trial) && !d.asks.some((a: CauNhan) => a.demo)) {
    d.asks.push({
      id: nid(d, 'a'),
      demo: true,
      name: 'Nguyễn Hoài An',
      skill: 'Viết',
      text: 'Viết thư xin lỗi thì nên dùng "I apologise for" hay "I am sorry for" ạ?',
      files: [],
      at: now - 20 * 60 * MIN,
      from: 'text',
      status: 'new',
    });
    /* Câu hỏi mẫu của chính học viên, gửi từ nút Hỏi Mentor câu này trong bài, đã có Mentor trả lời */
    const S2 = A.sessionsOf && A.MAIN_COURSE ? (A.sessionsOf(A.MAIN_COURSE) || [])[1] : null;
    if (S2 && S2.parts && S2.parts[1])
      d.asks.push({
        id: nid(d, 'a'),
        demo: true,
        me: true,
        name: meName(),
        skill: 'Ngữ pháp, từ vựng',
        text: 'Vì sao đáp án này đúng mà phương án kia sai ạ?',
        files: [],
        ctx: { where: `Bài ${S2.no} · Phần 2 (${S2.parts[1].name}) · Hoạt động 3` },
        at: now - 26 * 60 * MIN,
        from: 'lesson',
        status: 'ans',
        seen: true,
        answer:
          'Câu này hỏi thói quen ở hiện tại nên dùng hiện tại đơn. Phương án kia là hiện tại tiếp diễn, chỉ dùng cho việc đang diễn ra lúc nói. Em để ý các từ chỉ tần suất như usually, often nhé.',
        ansBy: 'Mentor',
        ansAt: now - 22 * 60 * MIN,
      });
  }
  return true;
};
export const mine = (d: HangCho) => d.list.filter((e: LuotCho) => e.me && ['wait', 'call', 'in'].includes(e.status)).sort((a, b) => b.at - a.at)[0] || null;
export const lastMine = (d: HangCho) => d.list.filter((e: LuotCho) => e.me).sort((a, b) => b.at - a.at)[0] || null;

/* Đọc hàng chờ đã chạy luật (mỗi lần vẽ, mỗi giây) */
export const read = (auto?: boolean): HangCho => {
  if (api()) {
    const d = RS.state || (RS.state = rload());
    optTick(d);
    return d;
  }
  const d = load();
  const a = [seedThu(d), seed(d)].some(Boolean),
    b = tick(d, auto == null ? isDemo() : auto);
  if (a || b || d.fresh) {
    delete d.fresh;
    save(d);
  }
  return d;
};
/* Hết giờ bấm Vào phòng (anh báo 17/12/2026: đồng hồ về 0 rồi đứng im, chuông còn kêu thêm một lúc): máy chủ chỉ chuyển lần gọi khi có lượt hỏi kế tiếp,
   Apps Script trả lời mất vài giây. Trang tự chuyển ngay theo đúng luật của máy chủ (lần gọi kế tiếp, hoặc hết lần gọi thì lượt chuyển cho người sau)
   và hỏi máy chủ ngay; bản máy chủ trả về thay vào như thường. Giờ gọi đã quy về đồng hồ máy này (apply, RS.skew) nên hai bên khớp nhau */
export const OPT: Record<string, number> = {},
  PINC: Record<string, number> = {};
export const optTick = (d: HangCho) => {
  const now = Date.now(),
    C = cfg(),
    callMs = Math.max(10, +C.callSecs! || 30) * 1000,
    maxCalls = Math.max(1, +C.maxCalls! || 2);
  (d.list || []).forEach((e: LuotCho) => {
    while (e.status === 'call' && e.callAt && now - e.callAt >= callMs) {
      /* Giờ gọi kế tiếp tính từ giờ gọi trước (không lấy giờ hiện tại): phản hồi cũ của máy chủ đến sau vẫn ra đúng cùng kết quả, đồng hồ không chạy lại từ đầu */
      const k = e.id + ':' + (e.calls || 1);
      if ((e.calls || 1) >= maxCalls) {
        e.status = 'skip';
        e.endAt = e.callAt + callMs;
        e.endWhy = 'nocall';
      } else {
        e.calls = (e.calls || 1) + 1;
        e.callAt += callMs;
        e.ackAt = 0;
        if (PINC[e.id + ':' + e.calls] == null) PINC[e.id + ':' + e.calls] = e.callAt;
      }
      e._opt = 1;
      if (!OPT[k]) {
        OPT[k] = 1;
        RS.want = true;
        setTimeout(() => poll(true), 0);
      }
    }
  });
};
/* Có máy chủ: đổi ngay trên bản đang có (để màn hình phản hồi tức thì), rồi gửi lên máy chủ; máy chủ trả bản chuẩn thay vào */
export const mut = <T>(fn: (d: HangCho) => T): T => {
  const d = read();
  const r = fn(d);
  if (!api()) save(d);
  return r;
};

/* ---------- Máy chủ chạy thử (Apps Script) ---------- */
export const ADM = !!window.ITTS_ADMIN,
  UID = 'itts-mq-uid',
  RKEY = 'itts-mq-remote',
  AKEY = PORTAL ? 'itts-mp-key' : 'itts-mq-key';
export const ls = (k: string, v?: string | null) => {
  try {
    if (v === undefined) return localStorage.getItem(k) || '';
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, v);
  } catch (e) {
    /* bỏ qua */
  }
  return '';
};
/* Mã ngẫu nhiên của trình duyệt này (máy chủ chỉ lưu bản băm): học viên chỉ xem, sửa được câu hỏi và lượt của chính mình */
export const uid = () => {
  let u = ls(UID);
  if (u.length < 16) {
    const b = new Uint8Array(16);
    ((window.crypto || {}) as Partial<Crypto>).getRandomValues
      ? crypto.getRandomValues(b)
      : b.forEach((x, i) => {
          b[i] = Math.random() * 256;
        });
    u = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
    ls(UID, u);
  }
  return u;
};
export const rload = (): HangCho => {
  let v: any = null;
  if (!ADM)
    try {
      v = JSON.parse(ls(RKEY) || 'null');
    } catch (e) {
      v = null;
    }
  const d = blank();
  if (v && v.api === api() && Array.isArray(v.list)) {
    Object.assign(d, v);
    RS.rooms = v.rooms || {};
    if (Array.isArray(v.ready)) RS.ready = v.ready;
  }
  return d;
};
export const adapt = (st: Partial<HangCho>): HangCho => ({
  day: st.day || today(),
  seq: 0,
  list: st.list || [],
  asks: st.asks || [],
  hist: st.hist || [],
  cred: st.cred || [],
});
export const subs: (() => void)[] = [];
export const apply = (res: TraLoi) => {
  /* Giờ máy chủ (res.now) khác giờ máy này: quy giờ gọi về đồng hồ máy này để đồng hồ đếm ngược khớp hạn của máy chủ */
  /* Anh báo 17/12/2026 "giây nhảy loạn xạ, lên xuống": độ lệch tính lại ở mỗi phản hồi dao động theo thời gian Apps Script xử lý, nên giờ gọi xê dịch vài giây mỗi lần.
     Nay chỉ lấy độ lệch từ phản hồi nhanh nhất (sai số nhỏ nhất), và giữ cố định giờ gọi của mỗi lần gọi (PINC): đổi dưới 5 giây là sai số, bỏ qua;
     đổi từ 5 giây trở lên mới là máy chủ thật sự gia hạn (học viên đang vào phòng, phòng chờ Zoom) */
  {
    const rx = Date.now(),
      rtt = res._t0 ? rx - res._t0 : 1e9;
    if (res.now && res._t0 && (RS.rtt == null || rtt <= RS.rtt * 1.2 + 80 || rx - (RS.rttAt || 0) > 6e5)) {
      RS.rtt = RS.rtt == null ? rtt : Math.min(rtt, RS.rtt * 1.2 + 80);
      RS.rttAt = rx;
      RS.skew = res.now - (res._t0 + rx) / 2;
    }
    const sk = RS.skew || 0;
    ((res.state || {}).list || []).forEach((e) => {
      e._rx = rx;
      if (e.tick) e._tk = e.tick - sk;
      /* mốc máy chủ cộng e.used lần cuối, quy về đồng hồ máy này: học viên và Mentor đếm từ cùng một mốc */ if (e.ackAt) e.ackAt -= sk;
      if (e.sGone) e.sGone -= sk;
      /* lúc máy chủ thấy học viên vắng: quy về đồng hồ máy này (Cổng Mentor tính 30 giây vắng, kể cả sau F5) */ if (e.callAt) {
        e.callAt -= sk;
        if (e.status === 'call') {
          const k = e.id + ':' + (e.calls || 1),
            p = PINC[k];
          if (p != null && (Math.abs(e.callAt - p) < 5000 || (!ADM && e.callAt > p && !VAO.dang(e)))) e.callAt = p;
          else PINC[k] = e.callAt; /* học viên: trong một lần gọi đồng hồ chỉ đếm xuống, trừ khi chính máy này đang vào phòng (máy chủ gia hạn) */
        }
      }
    });
  }
  RS.state = adapt(res.state || {});
  if (res.rooms) RS.rooms = res.rooms;
  if ('zoomReady' in res) RS.zoom = res.zoomReady;
  if (Array.isArray(res.ready)) RS.ready = res.ready;
  RS.open = res.open;
  if ('ban' in res) RS.ban = res.ban;
  RS.at = Date.now();
  RS.at0 = RS.at0 || RS.at;
  RS.net = true;
  if (!ADM) ls(RKEY, JSON.stringify(Object.assign({ api: api(), rooms: RS.rooms, ready: RS.ready }, RS.state)));
  entCheck();
  subs.forEach((f) => {
    try {
      f();
    } catch (e) {
      /* bỏ qua */
    }
  });
};
/* Máy chủ tự kiểm quyền dùng Mentor khi đang bán thật: không còn gói, hết câu hỏi thử, chưa nhận ra tài khoản */
export const LOI_GOI: Record<string, string> = { goi: 'srvGoi', thu: 'srvThu', tk: 'srvTk' };
export const send = (act: string, p?: Record<string, any> | null): Promise<TraLoi | null> => {
  const u = act === 'ping' ? url() : api();
  if (!u) return Promise.resolve(null); /* ping dùng để kiểm tra nên gửi cả khi máy chủ chưa sẵn sàng */
  const body = new URLSearchParams(
    Object.assign(
      { action: 'mentor_' + act } as Record<string, any>,
      ADM
        ? Object.assign(
            { key: ls(AKEY) },
            PORTAL ? { cong: '1' } : {} /* nhân viên vào bằng số điện thoại: ở Cổng Mentor thì làm việc như Mentor (nhan-vien.ts) */,
            HB ? Object.assign({ live: HB, cid: cid(), by: myName() }, ZX === HB ? { zx: '1' } : {}) : {},
            HB && ZK.room === HB ? Object.assign({ zk: ZK.room, zin: ZK.ids.join(',') }, ZK.tr ? { zr: '1' } : {}) : {},
          )
        : Object.assign(
            { uid: uid(), name: consent() ? meName() : '' },
            consent() && (act === 'join' || act === 'ask') ? { cAt: consentGet().at, cv: consentGet().v || 1 } : {},
            HERE ? { here: HERE } : {},
            /^(join|ask|followup|ticket|enter)$/.test(act) && A.tk && A.tk.kem ? A.tk.kem() : {},
          ),
    ),
  );
  Object.keys(p || {}).forEach((k) => {
    const v = p![k];
    if (v != null) body.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
  });
  /* Thứ tự trả lời (anh báo 17/12/2026: bấm Xong lượt, tạm nghỉ mà app lại báo học viên vào phòng): lượt hỏi trạng thái gửi TRƯỚC một thao tác
     (xong lượt, mời, bỏ…) có thể về SAU, mang trạng thái cũ đè lên. Ghi số thứ tự từng lần gửi; trạng thái của lần gửi cũ hơn thao tác cuối thì bỏ qua */
  const seq = ++SEQ.n,
    rd = /^(state|admin|ping|ticket|host|me|team|hold|myhist|mynote|zoomget)$/.test(act);
  if (!rd) SEQ.mut = seq;
  RS.busy = (RS.busy || 0) + 1;
  /* Mạng treo: bỏ sau 20 giây (trả null như mất mạng) để nút đang xoay mở khóa và chỗ gọi báo chưa gửi được */
  const ac = window.AbortController ? new AbortController() : null,
    acT = ac ? setTimeout(() => ac.abort(), 20000) : 0;
  const t0 = Date.now();
  const pr = fetch(u, { method: 'POST', body, signal: ac ? ac.signal : undefined })
    .then((r) => r.json())
    .then((res) => {
      if (res && typeof res === 'object') Object.defineProperty(res, '_t0', { value: t0, enumerable: false });
      if (res && res.error === 'quyen') res.error = 'Việc này ngoài phần việc của bạn. Cần thì bạn nhờ Admin.'; /* nhân viên có chức danh giới hạn: các chỗ báo lỗi hiện thẳng câu này */
      /* Phản hồi cũ (gửi trước thao tác cuối): bỏ cả gói, không ghi trạng thái, phòng, tạm nghỉ; hỏi lại ngay */
      if (res && res.state && seq < SEQ.mut) {
        RS.busy = Math.max(0, (RS.busy || 0) - 1);
        RS.lastPoll = Date.now();
        RS.want = true;
        return res;
      }
      RS.busy!--;
      RS.lastPoll = Date.now();
      if (res && 'zoom' in res && !res.state) RS.zoom = !!res.zoom;
      if (res && Array.isArray(res.ready)) RS.ready = res.ready;
      if (res && Array.isArray(res.live)) RS.live = res.live;
      if (res && res.liveBy) RS.liveBy = res.liveBy;
      if (res && res.lj) {
        const was = RS.lj;
        RS.lj = res.lj;
        if (was && was.ok === false && res.lj.ok && res.lj.was && !ADM) {
          const t = tx('lateOk');
          if (A.toast) A.toast(t, { type: 'ok', long: true, key: 'mq-late' });
          clip(CHIME);
        }
      }
      if (act === 'ping' && res && res.ok && 'zoom' in res && 'key' in res && PROBE.st !== 'ok') {
        Object.assign(PROBE, { u, st: 'ok', at: Date.now(), run: 0 });
        Object.assign(RS, { zoom: !!res.zoom, net: true });
        subs.forEach((f) => {
          try {
            f();
          } catch (e) {
            /* bỏ qua */
          }
        });
      } else if (act === 'ping' && PROBE.st !== 'ok') Object.assign(PROBE, { u, st: res && res.ok ? 'no' : 'off', at: Date.now() });
      else if (res && res.state && PROBE.st !== 'ok')
        Object.assign(PROBE, { u, st: 'ok', at: Date.now() }); /* câu hỏi gửi lúc đang dò mà máy chủ đã nhận: coi như đã nối */
      if (act === 'ping' && res && res.ok)
        RS.tok = typeof res.tok === 'string' ? res.tok : ''; /* Cổng Mentor: token dùng thử (máy chủ cũ không trả thì coi như không có) */
      if (res && res.state) apply(res);
      if (res && res.ok === false && res.error === 'key' && PORTAL && A.mq.onLocked) {
        HB = '';
        try {
          A.mq.onLocked();
        } catch (er) {
          /* bỏ qua */
        }
        return res;
      } /* Cổng Mentor: tài khoản bị khóa hoặc đổi mã giữa ca, admin.js rời Zoom và đưa về màn đăng nhập */
      if (res && res.ok === false) {
        RS.err = res.error;
        if (!ADM && LOI_GOI[res.error!] && A.toast) A.toast(tx(LOI_GOI[res.error!]), { type: 'warn', long: true, key: 'mq-goi' });
        else if (/\s/.test(res.error || '') && A.toast && !/^(zoom|roomset)/.test(act)) A.toast(res.error, { type: 'err', long: true });
        else if (res.error === 'late' && A.toast) A.toast(tx('lateNo', { next: nextTxt() }), { type: 'warn', long: true, key: 'mq-late' });
      } else RS.err = '';
      return res;
    })
    .catch(() => {
      RS.busy!--;
      RS.err = '';
      RS.net = false;
      RS.lastPoll = Date.now();
      return null;
    })
    .finally(() => clearTimeout(acT));
  return rd || /^(enter|seen|turnnote)$/.test(act)
    ? pr
    : A.busyBtn
      ? A.busyBtn(pr)
      : pr; /* enter, seen, turnnote: app tự gửi, không phải nút bấm */ /* thao tác của người dùng: nút vừa bấm hiện vòng xoay tới khi máy chủ trả lời */
};
/* Nhịp hỏi máy chủ (16/12/2026, giảm độ trễ giữa các trạng thái): đang có lượt thì 1,5 giây/lần, ở trang Hỏi Mentor hoặc Điều hành 4 giây,
   trang khác 30 giây. Đang có lượt: học viên đang được gọi, đang trong phòng hoặc đứng đầu hàng; Mentor đang trực mà phòng có người được gọi,
   đang trong phòng, hoặc hàng có người chờ. Chỉ vài máy chạy nhịp nhanh cùng lúc nên vẫn trong hạn mức Apps Script */
export const hot = (d: HangCho, e: LuotCho) => {
  if (!ADM) return !!e && (e.status === 'call' || e.status === 'in' || (e.status === 'wait' && !d.list.some((x: any) => x.status === 'wait' && x.at < e.at)));
  if (!HB) return false;
  const busy = d.list.some((x: any) => x.room === HB && (x.status === 'call' || x.status === 'in'));
  return (
    busy || d.list.some((x: any) => x.status === 'wait' && (!x.room || x.room === HB))
  ); /* phòng mình có lượt, hoặc có người chờ mà phòng mình đang trống */
};
export const poll = (force?: boolean) => {
  const nv = (A as any).nvQt;
  if (nv && !nv.duoc('mentorq')) return; /* chức danh không theo dõi phòng Mentor: hỏi là máy chủ từ chối */
  if (api() && PROBE.st !== 'ok') return;
  /* chưa nối được: probe tự hỏi lại, không gửi chồng */ if (force && RS.busy) {
    RS.want = true;
    return;
  }
  if (!api() || RS.busy) return;
  if (RS.want) {
    RS.want = false;
    force = true;
  }
  const d = read(),
    e = mine(d),
    page = ADM || /^#\/hoi-mentor/.test(A.loc.hash) || e;
  if (force || Date.now() - (RS.lastPoll || 0) >= (hot(d, e) ? 1500 : page ? 4000 : 30000)) {
    RS.lastPoll = Date.now();
    send(ADM ? 'admin' : 'state');
  }
};
/* Thay đổi tại chỗ + gửi lên máy chủ (nếu có) */
/* Hồ sơ học tập rút gọn gửi kèm khi xếp hàng: Mentor thấy ngay khi học viên vào phòng (khóa, tiến độ, buổi gần nhất, điểm gần đây, tỷ lệ đậu, dạng câu yếu) */
export const prof = () => {
  try {
    const st = A.store ? A.store.get() : {},
      last = st.lastLesson && A.findSession ? A.findSession(st.lastLesson) : null;
    /* Khóa: khóa học viên đang học thật (A.myCourse: khóa đã mua, ưu tiên khóa của buổi gần nhất); chưa mua khóa nào thì để trống, không đoán VSTEP B1 */
    const cid = A.myCourse ? A.myCourse() : (last && A.courseOfSession(last.id)) || A.MAIN_COURSE,
      c = cid && A.findCourse ? A.findCourse(cid) : null;
    const ownEx = [...new Set((A.COURSES || []).filter((x) => x && x.owned).map((x) => x.exam))];
    const tests = (st.tests || [])
      .filter((t: any) => t.score10 != null)
      .sort((a: any, b: any) => +new Date(b.date) - +new Date(a.date))
      .slice(0, 3)
      .map((t: any) => ({
        n: String(t.title || '').slice(0, 60),
        s: Math.round(t.score10 * 10) / 10,
        d: String(t.date || '').slice(0, 10),
        k: String(t.skill || ''),
      }));
    /* Mục tiêu: kỳ thi, đầu ra, ngày thi, tốc độ (bán theo đầu ra và tốc độ từ 23/12/2026), Mentor cần biết trước khi chữa bài */
    const tf = A.targetField ? A.targetField(c ? c.exam : undefined) : null,
      xd = String((tf && tf.exam ? A.examDateOf(tf.exam) : (st.profile || {}).examDate) || ''),
      sp = c && A.speedOf ? A.speedOf(c) : '',
      muc =
        tf && tf.exam
          ? {
              ex: tf.exam,
              g: tf.set ? String(tf.val) : '',
              d: xd >= today() ? xd : '',
              sp: sp ? (((A.GOAL || {}).paceOptions || []).find((x) => x[0] === sp) || [])[1] || '' : '',
            }
          : null;
    const od = A.passOdds ? A.passOdds() : null;
    const WT = A.weakTypes && A.QTYPES ? A.weakTypes() : [],
      weak = WT.filter((w) => w.ok && w.a < 0.7)
        .slice(0, 3)
        .map((w) => (A.QTYPES![w.t] || {}).name + ' ' + Math.round(w.a * 100) + '%');
    /* wt: [dạng, đúng, số câu gần đây, đủ dữ liệu] để Mentor xem điểm mạnh, yếu; hw: bài Mentor giao gần đây và kết quả */
    const wt = WT.map((w) => [w.t, w.r, w.n, w.ok ? 1 : 0]),
      hw = A.mhwList
        ? A.mhwList()
            .slice(0, 3)
            .map((h) => ({ t: h.t, n: h.n, due: h.due || '', b: h.b == null ? null : h.b, by: h.by || '', res: h.res || null }))
        : [];
    return {
      muc,
      course: c && A.courseName ? A.courseName(c) : '',
      prog: c && A.courseProgress ? A.courseProgress(c) : 0,
      last: last ? 'Bài ' + last.no + ': ' + last.title : '',
      tests,
      odds: od && od.pct ? od.tg + ' ' + od.pct + '%' : '',
      ow: od && od.wait ? +od.wait : 0,
      vs: ownEx.includes('VSTEP') ? 1 : 0,
      weak,
      wt,
      hw,
      streak: A.store && A.store.streak ? +A.store.streak() || 0 : 0,
    };
  } catch (e) {
    return null;
  }
};
/* Gửi cho chắc: rớt mạng hoặc máy chủ đang bận thì tự gửi lại (3 lần). rid: máy chủ nhận ra lần gửi lại, không tạo hai câu hỏi hay hai lượt.
   Chỗ gọi hỏi A.mq.sent() để biết máy chủ đã nhận chưa (Promise true / false) rồi mới báo xong hay trả chữ lại vào ô */
export const SURE = /^(ask|join|followup|askadd|askedit|withdraw|answer|turnnote|enter|end|edit)$/;
export const sure = (act: string, p: any) => {
  const q = Object.assign(
    /^(ask|join|followup|askadd|withdraw|answer)$/.test(act) ? { rid: Math.random().toString(36).slice(2, 12) + Date.now().toString(36) } : {},
    p || {},
  );
  const go = (n: number): Promise<TraLoi | null> =>
    send(act, q).then((res) => ((!res || res.error === 'busy') && n < 3 ? new Promise<void>((ok) => setTimeout(ok, n * 1500)).then(() => go(n + 1)) : res));
  return go(1);
};
export let SENT = Promise.resolve(true);
export const both = <T>(fn: (d: HangCho) => T, act: string, p: Record<string, any> | null | ((r: T) => Record<string, any> | null)): T => {
  const r = mut(fn);
  SENT = Promise.resolve(true);
  if (api()) {
    const v = typeof p === 'function' ? p(r) : p;
    if (typeof p === 'function' && !v) return r;
    SENT = (SURE.test(act) ? sure : send)(act, v).then(
      (res: any) => !!(res && res.ok && (!SURE.test(act) || res.state)),
    ); /* máy chủ thật luôn trả kèm hàng chờ: máy chủ lạ trả ok trơn thì chưa phải là đã nhận */
  }
  return r;
};
/* Câu hỏi từng gửi trong lúc app chạy nhầm bản demo (trước 23/12/2026) chỉ nằm trên máy, Mentor chưa nhận: nối được máy chủ thì gửi bù, tối đa 7 ngày gần đây, mỗi câu một lần */
export let dangBu = false;
export const guiBu = () => {
  if (ADM || dangBu || !consent() || (A.auth && (A.auth.guest || A.auth.trial))) return;
  const L = load().asks.filter((a) => a.me && !a.demo && !a.bu && a.status === 'new' && Date.now() - (+a.at || 0) < 7 * 864e5);
  if (!L.length) return;
  dangBu = true;
  L.reduce(
    (p, a) =>
      p.then(() => {
        A.mq.ask({
          skill: a.skill,
          text: a.text,
          files: a.files,
          ctx: a.ctx,
          trial: a.trial,
          from: a.from,
          rid: ('bu' + a.id + (+a.at || 0).toString(36))
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '') /* mã cố định: đóng trang giữa lúc gửi rồi mở lại thì máy chủ nhận ra, không tạo câu thứ hai */,
        });
        return A.mq.sent().then((ok: boolean) => {
          if (!ok) return;
          const d = load(),
            x = d.asks.find((y) => y.id === a.id);
          if (x) {
            x.bu = Date.now();
            save(d);
          }
        });
      }),
    Promise.resolve(),
  ).then(() => {
    dangBu = false;
  });
};
/* Học viên đã vào phòng nhưng máy chủ chưa ghi nhận (yêu cầu enter bị rớt): gửi lại tới khi được. Lượt vẫn bị bỏ thì trả lại ngày vừa trừ */
export let ENT: { id: string; session?: boolean; ok?: number | boolean } | null = null,
  entAt = 0;
export const entCheck = () => {
  if (ADM || !ENT || ENT.ok) return;
  const e = ((RS.state && RS.state.list) || []).find((x) => x.id === ENT!.id);
  if (e && e.status === 'call' && A.mq.zoom && A.mq.zoom.on()) {
    if (Date.now() - entAt > 2500) entSend();
    return;
  }
  if (e && e.status === 'in') {
    ENT.ok = 1;
    return;
  }
  if (e && e.status !== 'skip' && e.status !== 'left') return;
  entLost();
};
export const entLost = () => {
  if (!ENT) return;
  if (ENT.session && A.store) {
    const st = A.store.get();
    if (st.mentor && st.mentor.day === today()) {
      st.mentor.used = Math.max(0, (st.mentor.used || 0) - 1);
      st.mentor.day = '';
      A.store.save();
    }
  }
  ENT = null;
};
export const entSend = () => {
  const w = ENT;
  if (!w) return;
  entAt = Date.now();
  send('enter', { id: w.id, session: w.session ? '1' : '' }).then((res) => {
    if (res && res.ok) w.ok = 1;
    else if (res && LOI_GOI[res.error!]) entLost(); /* máy chủ không cho vào vì hết gói: thôi gửi lại, trả ngày vừa trừ */
  });
};
/* tu: chỉ tính ngày cộng bù sau mốc này (trung tâm thu hồi Mentor, src/js/thu-hoi.js) */
export const bonus = (tu = 0) => ((api() ? read() : load()).cred || []).filter((c) => c.me && (!tu || +c.at! > tu)).reduce((t, c) => t + (+c.n! || 0), 0);

A.mq = {
  turnLeft,
  paused,
  hereSet: (v: string | undefined) => {
    HERE = v || '';
  },
  zxSet: (r: string) => {
    if (ZX === (r || '')) return;
    ZX = r || '';
    if (ADM && api()) setTimeout(() => poll(true), 0);
  },
  fixing: (e: LuotCho) => {
    const L = rooms().filter((r) => roomOpen(r) && fits(e, r));
    return !!L.length && L.every((r) => (liveBy(r.id) || {}).fix);
  },
  zkSet: (room: string, ids: string[], trust?: boolean) => {
    const k0 = ZK.room + '|' + ZK.ids.join(',') + '|' + ZK.tr,
      n = { room: room || '', ids: ids || [], tr: trust ? 1 : 0 };
    ZK = n;
    if (ADM && api() && k0 !== n.room + '|' + n.ids.join(',') + '|' + n.tr) setTimeout(() => poll(true), 0);
  } /* học viên vào / ra Zoom: báo máy chủ ngay, không chờ nhịp 1,5 giây (đồng hồ hai bên dừng / chạy cùng lúc hơn) */,
  say: (t: string) => say(t),
  KEY,
  FORCE,
  cfg,
  slots,
  rooms,
  roomOpen,
  liveOn,
  askTxt,
  liveNow,
  liveBy,
  myName,
  hoursNow,
  setLive,
  setPause,
  liveBeat,
  liveMs: () => LIVE_MS,
  hb: () => HB,
  hbSet: (r: string) => {
    HB = r || '';
  },
  own,
  mentorOf,
  roomName,
  roomLabel,
  roomStats,
  nowSlot,
  nextSlot,
  askLate,
  nextTxt,
  dayTxt,
  fits,
  shut,
  tx,
  todaySlots,
  right,
  estimate,
  late,
  lateMine,
  hm,
  when,
  vday,
  today,
  isDemo,
  forced,
  read,
  mut,
  mine,
  lastMine,
  turnMs,
  bonus,
  /* Đang tải: có máy chủ mà chưa biết máy chủ có trả lời không, hoặc chưa nhận bản hàng chờ đầu tiên. Lúc này không hiện phòng mẫu trong cài đặt */
  loading: () => {
    const s = srv();
    if (s === 'wait') return true;
    if (s !== 'ok' && s !== 'off') return false;
    return !RS.at; /* chưa có bản hàng chờ thật nào: không vẽ phòng theo bản lưu cũ */
  },
  thuLai,
  coAt: () => +RS.at0! || 0,
  /* Đã nối rồi mà mất mạng quá 15 giây: số lượt chờ trên màn có thể đã cũ */
  stale: () => !!(api() && RS.at && RS.net === false && Date.now() - RS.at > 15000),
  offline: () => srv() === 'off' || (!!api() && RS.net === false),
  roomsOff,
  roomsAll,
  api,
  url,
  srv,
  poll,
  send,
  uid,
  meName,
  consent,
  consentGet,
  consentSet,
  onSync: (f: () => void) => subs.push(f),
  net: () => RS,
  AKEY,
  BYK,
  PORTAL,
  setForce: (v: string) => {
    try {
      if (v) localStorage.setItem(FORCE, v);
      else localStorage.removeItem(FORCE);
    } catch (e) {
      /* bỏ qua */
    }
  },
  /* Học viên xếp hàng (kind live) hoặc nhắn câu hỏi cho Mentor (kind text) */
  join: (q: CauGui) =>
    both(
      (d) => {
        if (mine(d)) return { err: tx('eQueued') };
        {
          const L = late(q.want);
          if (L) return { err: tx('lateNo', { next: L.next }) };
        }
        const max = +cfg().maxQueue! || 0,
          n = d.list.filter((e) => e.status === 'wait').length;
        if (max && n >= max) return { err: tx('eFull', { n: max }) };
        const e: LuotCho = {
          id: nid(d, 'q'),
          me: true,
          name: meName(),
          skill: q.skill,
          text: q.text,
          files: q.files || [],
          ctx: q.ctx || null,
          prof: prof(),
          want: q.want || '',
          kind: 'live',
          status: 'wait',
          at: Date.now(),
          calls: 0,
        };
        d.list.push(e);
        return { ok: e };
      },
      'join',
      (r) => (r.ok ? { skill: q.skill, text: q.text, files: q.files || [], ctx: q.ctx || '', prof: r.ok.prof || '', want: q.want || '' } : null),
    ),
  sent: () => SENT,
  /* Đổi phòng khi đang chờ: một lần, xếp lại cuối hàng của phòng mới (want '' = phòng nào trống trước) */
  moveRoom: (id: string, want: string) =>
    both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && shut(e)) e.want = want || '';
        else if (e && e.status === 'wait' && !e.moved) {
          e.want = want || '';
          e.moved = true;
          e.at = Date.now();
        }
        return e;
      },
      'move',
      { id, want: want || '' },
    ),
  ask: (q: CauGui) =>
    both(
      (d) => {
        const a: CauNhan = {
          id: nid(d, 'a'),
          me: true,
          name: meName(),
          skill: q.skill,
          text: q.text,
          files: q.files || [],
          ctx: q.ctx || null,
          trial: !!q.trial,
          at: Date.now(),
          from: q.from || 'text',
          status: 'new',
        };
        d.asks.push(a);
        return a;
      },
      'ask',
      {
        skill: q.skill,
        text: q.text,
        files: q.files || [],
        ctx: q.ctx || '',
        trial: q.trial ? '1' : '',
        from: q.from || 'text',
        ...(q.rid ? { rid: q.rid } : {}),
      },
    ),
  /* Câu hỏi dùng thử miễn phí cho học viên chưa có gói Mentor (cfg().freeAsks, mặc định 1) */
  freeLeft: () => {
    const st = A.store ? A.store.get() : {};
    return Math.max(0, (cfg().freeAsks == null ? 1 : +cfg().freeAsks! || 0) - (+st.mentorFree || 0));
  },
  useFree: () => {
    if (!A.store) return;
    const st = A.store.get();
    st.mentorFree = (+st.mentorFree || 0) + 1;
    A.store.save();
  },
  /* Rút lại câu hỏi thử (hoặc câu hỏi thêm dùng lượt thử) thì trả lại lượt thử */
  backFree: () => {
    if (!A.store) return;
    const st = A.store.get();
    st.mentorFree = Math.max(0, (+st.mentorFree || 0) - 1);
    A.store.save();
  },
  /* Ngữ cảnh câu hỏi gửi từ bài học (chỗ học, câu, đáp án học viên chọn): một dòng dùng chung cho app và admin */
  /* Phía mentor: học viên không ghi câu hỏi thì hiện nhãn trung tính (MQ_TEXT noQ), không hiện câu mặc định như thể học viên tự viết */
  /* Học viên không ghi câu hỏi: máy lưu câu mặc định noText (câu cũ trước khi admin đổi chữ vẫn nhận ra) */
  noQ: (t) => {
    const v = String(t || '').trim();
    return !v || v === tx('noText') || v === TX0.noText || v === 'Em hỏi trực tiếp khi vào phòng.';
  },
  qHTML: (t: string | undefined, n?: number) => {
    const v = String(t || '').trim();
    if (A.mq.noQ(v)) return `<span class="qtr-mute mq-noq">${A.esc(tx('noQ'))}</span>`;
    return A.esc(n ? v.slice(0, n) : v);
  },
  /* Phía Mentor ('qtr'): thêm các phương án, đáp án đúng và nút mở đúng câu trong app */
  ctxMore: (c: any) => {
    const L = Array.isArray(c.opts) ? c.opts.filter((o: any) => String(o || '').trim()) : [],
      k = String(c.right || c.key || ''),
      h = /^#\/[^"'<>\s]*$/.test(c.link || '') ? c.link : '',
      ab = (o: any, i: number) => (/^[A-F]\.\s/.test(o) ? o : 'ABCDEF'[i] + '. ' + o);
    return (
      (L.length
        ? `<span class="flex flex-col gap-0.5 mx-0 my-0.5">${L.map((o: any, i: number) => {
            const t = ab(String(o), i);
            return `<span>${t === k ? '<b>' + A.esc(t) + '</b>' : A.esc(t)}</span>`;
          }).join('')}</span>`
        : '') +
      (k && !c.right ? `<span>${A.esc(tx('ctxRight'))}: <b>${A.esc(k)}</b></span>` : '') +
      (h
        ? `<a class="self-start underline [text-underline-offset:3px] font-semibold text-redI px-0 py-1" href="${A.esc((window.ITTS_APP_URL || 'index.html') + (window.ITTS_APP_URL ? '' : h))}" target="_blank" rel="noopener">${A.esc(tx('ctxOpen'))}</a>`
        : '')
    );
  },
  ctxHTML: (c?: any, cls?: string) =>
    c && (c.where || c.q)
      ? `<span class="mq-ctx${cls ? ' ' + cls : ''}"><b>${A.esc(String(c.where || '').replace(/(^|· )Buổi (?=\d)/g, '$1Bài ')) /* câu gửi trước 23/12/2026 còn lưu chữ Buổi */}</b>${
          c.q
            ? `<span>“${A.esc(
                String(c.q)
                  .trim()
                  .replace(/^["“”'‘’]+|["“”'‘’]+$/g, ''),
              )}”</span>`
            : ''
        }${c.mine ? `<span>${cls === 'qtr' ? 'Học viên chọn' : A.esc(tx('ctxMine'))}: <b>${A.esc(c.mine)}</b>${c.right ? ` · ${A.esc(tx('ctxRight'))}: <b>${A.esc(c.right)}</b>` : ''}</span>` : ''}${cls === 'qtr' ? A.mq.ctxMore(c) : ''}</span>`
      : '',
  edit: (id: string, q: CauGui) =>
    both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e) Object.assign(e, { skill: q.skill, text: q.text, files: q.files || e.files });
        return e;
      },
      'edit',
      { id, skill: q.skill, text: q.text, files: q.files || [] },
    ),
  leave: (id: string) =>
    both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && ['wait', 'call'].includes(e.status)) {
          e.status = 'left';
          e.endAt = Date.now();
          e.endWhy = 'self';
        }
        return e;
      },
      'leave',
      { id },
    ),
  /* Mentor theo NGÀY: lượt vào phòng đầu tiên trong ngày (Zoom báo đã vào phòng, hoặc học viên mở app Zoom trên điện thoại)
     trừ 1 ngày; các lượt sau cùng ngày không trừ nữa. Mỗi lượt tối đa turnMins phút, hỏi tiếp thì xếp hàng lại. Hết ngày là hết lượt.
     Trung tâm cộng bù ở admin khi có sai sót (credit). st.mentor.day: ngày đã trừ ngày gần nhất. */
  /* Học viên đang ở phòng chờ Zoom: giữ lượt mời (máy chủ không tính là lỡ lượt) */
  /* Lý do bỏ lượt, cùng một chữ ở Hôm nay, lịch sử học viên, Học viên đã gặp (anh 17/12/2026: "bỏ lượt sau 2 lần gọi") */
  skipTx: (e: LuotCho | null | undefined) => (e && e.endWhy === 'nocall' ? tx('skipNoCall', { n: e.calls || +cfg().maxCalls! || 2 }) : tx('skipMentor')),
  hold: (id: string) => (api() ? send('hold', { id }) : Promise.resolve()),
  enter: (id: string) => {
    let used = false;
    const r = mut((d) => {
      const e = d.list.find((x) => x.id === id);
      if (!e || e.status !== 'call') return null;
      e.status = 'in';
      e.inAt = Date.now();
      const R = right();
      if (e.me && !R.thang && A.store) {
        const st = A.store.get();
        if (st.mentor && st.mentor.day !== today()) {
          st.mentor.used = (st.mentor.used || 0) + 1;
          st.mentor.day = today();
          e.usedSession = used = true;
          A.store.save();
        }
      }
      return e;
    });
    if (r && api()) {
      ENT = { id, session: used };
      entSend();
    }
    return r;
  },
  /* Vé vào phòng Zoom (chỉ cấp cho người đang được mời hoặc đang trong phòng): { sdkKey, signature, meetingNumber, password } (không có link mời) */
  /* Mentor (admin): vé vào phòng với vai chủ trì nếu máy chủ có app Server-to-Server OAuth */
  host: (room: string) => (api() ? send('host', { room }) : Promise.resolve(null)),
  /* Nối phòng Zoom cho một phòng (máy chủ lưu ROOM_<mã>): f = {num, pw, url} hoặc {clear: '1'} */
  roomSet: (room: string, f: any) => (api() ? send('roomset', Object.assign({ room }, f)) : Promise.resolve(null)),
  /* Cấu hình Zoom ở admin: xem tình trạng (không có khóa nào trong câu trả lời); đổi khóa, phòng một lượt; undo: về bộ trước */
  zoomGet: () => (api() ? send('zoomget') : Promise.resolve(null)),
  zoomSet: (f: any) => (api() ? send('zoomset', f) : Promise.resolve(null)),
  ready: () => (Array.isArray(RS.ready) ? RS.ready.slice() : null),
  ticket: (id: string) => (api() ? send('ticket', { id }).then((r) => (r && r.zoom) || null) : Promise.resolve(null)),
  /* Trung tâm cộng bù ngày cho học viên khi có sai sót (lỗi Zoom, mentor vắng, trừ nhầm): ghi lý do, người cộng, giờ. entry: mã lượt liên quan */
  credit: (entry: string, n?: number, why?: string, by?: string) =>
    both(
      (d) => {
        const e = d.list.concat(d.hist).find((x) => x.id === entry) || ({} as Partial<LuotCho>);
        const c = {
          id: nid(d, 'c'),
          entry,
          me: !!e.me,
          name: e.name || '',
          n: Math.max(1, Math.min(10, +n! || 1)),
          why: String(why || '').slice(0, 300),
          by: String(by || '').slice(0, 80),
          at: Date.now(),
        };
        d.cred = d.cred || [];
        d.cred.push(c);
        return c;
      },
      'credit',
      { id: entry, n: n || 1, why: why || '', by: by || '' },
    ),
  end: (id: string, why?: string) =>
    both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && e.status === 'in') finish(d, e, why);
        return e;
      },
      'end',
      { id },
    ),
  /* Mentor (trang quản trị) */
  /* Ghi chú riêng, đánh giá nhanh (1–5), nhãn, lời dặn và tài liệu gửi học viên cho một lượt: f = {note, rate, tags, tip, docs:[{t,u}]} */
  turnNote: (id: string, f: any) =>
    both(
      (d) => {
        const e = d.list.concat(d.hist).find((x) => x.id === id);
        if (e) {
          Object.assign(e, f, { noteBy: myName(), noteAt: Date.now() });
          if ('tags' in f && !Array.isArray(f.tags))
            e.tags = String(f.tags || '')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean);
        }
        return e;
      },
      'turnnote',
      Object.assign({ id, by: myName() }, f, 'tags' in f ? { tags: Array.isArray(f.tags) ? f.tags.join(',') : f.tags } : {}),
    ),
  /* Mọi lượt của cùng một học viên (theo sid ở máy chủ, bản demo theo tên), mới nhất trước */
  turnsOf: (e: LuotCho | null | undefined) => {
    const d = read(false),
      k = (x: any) =>
        x.sid
          ? 's' + x.sid
          : 'n' +
            String(x.name || '')
              .trim()
              .toLowerCase();
    return e
      ? d.list
          .concat(d.hist)
          .filter((x) => x.id !== e.id && k(x) === k(e))
          .sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at))
      : [];
  },
  asksOf: (e: LuotCho | null | undefined) => {
    const d = read(false),
      n = String((e && e.name) || '')
        .trim()
        .toLowerCase();
    return e
      ? d.asks
          .filter((a) =>
            e.sid && a.sid
              ? a.sid === e.sid
              : String(a.name || '')
                  .trim()
                  .toLowerCase() === n,
          )
          .sort((a, b) => b.at - a.at)
      : [];
  },
  callNext: (roomId: string) => both((d) => callNext(d, roomId), 'next', { room: roomId }),
  callTo: (id: string, roomId: string) =>
    both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (!e || e.status !== 'wait' || d.list.some((x) => x.room === roomId && ['in', 'call'].includes(x.status))) return null;
        e.status = 'call';
        e.room = roomId;
        e.calls = (e.calls || 0) + 1;
        e.callAt = Date.now();
        return e;
      },
      'callto',
      { id, room: roomId },
    ),
  remove: (id: string) =>
    both(
      (d) => {
        const e = d.list.find((x) => x.id === id);
        if (e && ['wait', 'call'].includes(e.status)) {
          e.status = 'skip';
          e.endAt = Date.now();
          e.endWhy = 'mentor';
        }
        return e;
      },
      'remove',
      { id },
    ),
  /* brk: Xong lượt, tạm nghỉ (một bước: máy chủ bật tạm nghỉ cùng lúc đóng lượt) */
  /* Quản trị: mời Mentor đang trực phòng này ra và khóa tài khoản (bản demo chỉ đóng phòng) */
  kick: (room: string) => {
    if (api()) return send('kick', { room });
    const d = load();
    if (d.live) delete d.live[room];
    d.list.forEach((e) => {
      if (e.room === room && (e.status === 'call' || e.status === 'in')) {
        if (e.status === 'in') {
          e.run = 0;
          e.backs = (+e.backs! || 0) + 1;
        }
        Object.assign(e, { status: 'wait', room: '', want: '', calls: 0, callAt: 0, back: 1 });
      }
    });
    save(d);
    subs.forEach((f) => {
      try {
        f();
      } catch (er) {
        /* bỏ qua */
      }
    });
    return Promise.resolve({ ok: true, demo: true });
  },
  finishRoom: (roomId: string, next?: boolean, brk?: boolean, lost?: boolean) =>
    both(
      (d) => {
        const e = d.list.find((x) => x.room === roomId && (x.status === 'in' || (x.status === 'call' && x.fake)));
        if (e) {
          finish(d, e, 'mentor');
          if (lost) e.lost = 1;
        }
        /* lost: Mentor đóng lượt lúc học viên đang vắng (mất mạng, đóng tab) */ if (brk && d.live && d.live[roomId]) d.live[roomId].pause = Date.now();
        return next ? callNext(d, roomId) : e;
      },
      'finish',
      { room: roomId, next: next ? '1' : '', brk: brk ? '1' : '', lost: lost ? '1' : '' },
    ),
  breakMs,
  /* Mentor trả lời: vào phần đang chờ (câu hỏi thêm mới nhất nếu có, không thì câu gốc) */
  answer: (id: string, text: string, by?: string) =>
    both(
      (d) => {
        const a = d.asks.find((x) => x.id === id);
        if (a) {
          Object.assign(cur(a), { answer: text, ansBy: by || '', ansAt: Date.now() });
          a.status = 'ans';
          a.seen = false;
        }
        return a;
      },
      'answer',
      { id, text, by: by || '' },
    ),
  /* Học viên sửa, bổ sung, rút lại câu hỏi khi còn Chờ trả lời; đã có trả lời thì Hỏi thêm (nối tiếp chung một chuỗi) */
  editAsk: (id: string, text: string) =>
    both(
      (d) => {
        const a = d.asks.find((x) => x.id === id && x.me);
        if (a && a.status === 'new') {
          const c = cur(a);
          c.text = text;
          c.editedAt = Date.now();
        }
        return a;
      },
      'askedit',
      { id, text },
    ),
  addTo: (id: string, text: string, files?: Tep[]) =>
    both(
      (d) => {
        const a = d.asks.find((x) => x.id === id && x.me);
        if (a && a.status === 'new') {
          const c = cur(a);
          (c.adds = c.adds || []).push({ text, files: files || [], at: Date.now() });
        }
        return a;
      },
      'askadd',
      { id, text, files: files || [] },
    ),
  withdraw: (id: string) => {
    const a0 = read().asks.find((x) => x.id === id && x.me),
      m0 = a0 && a0.more && a0.more.length ? a0.more[a0.more.length - 1] : null;
    const back = a0 && a0.status === 'new' && (m0 && !m0.answer ? m0.trial : a0.trial);
    const r = both(
      (d) => {
        const a = d.asks.find((x) => x.id === id && x.me);
        if (a && a.status === 'new') {
          if (a.more && a.more.length && !a.more[a.more.length - 1].answer) {
            a.more.pop();
            a.status = 'ans';
          } else {
            a.status = 'off';
            a.offAt = Date.now();
          }
        }
        return a;
      },
      'withdraw',
      { id },
    );
    if (back) {
      if (api())
        SENT.then((ok) => {
          if (ok) A.mq.backFree();
        });
      else A.mq.backFree();
    }
    return r;
  } /* Mentor vừa trả lời thì không rút được, lượt thử không trả lại */,
  /* Hỏi thêm: chưa có gói Mentor trả phí thì tính vào số câu hỏi thử (trial) */
  followUp: (id: string, text: string, files?: Tep[], trial?: boolean) =>
    both(
      (d) => {
        const a = d.asks.find((x) => x.id === id && x.me);
        if (a && a.status === 'ans') {
          (a.more = a.more || []).push({ text, files: files || [], at: Date.now(), trial: !!trial });
          a.status = 'new';
          a.seen = true;
        }
        return a;
      },
      'followup',
      { id, text, files: files || [], trial: trial ? '1' : '' },
    ),
  cur: (a: CauNhan) => cur(a),
  /* Chuỗi của một câu hỏi (dùng chung app và admin): dấu đã sửa, phần bổ sung, trả lời, các câu hỏi thêm.
     ad: trang quản trị (phần đang chờ trả lời không in câu trả lời, vì ô trả lời nằm ở cột bên) */
  threadHTML: (a: CauNhan, ad?: boolean) => {
    const E = A.esc,
      t = when;
    const fl = (L: any[]) =>
      L && L.length
        ? `<span class="mq-files flex flex-wrap gap-1.5">${L.map((f: any) => `<span class="mq-file">${A.icon.clip(13)} ${E(f.name)}</span>`).join('')}</span>`
        : '';
    const meta = (c: any) =>
      (c.editedAt ? `<small class="mq-ed">${E(tx('thEdited', { time: t(c.editedAt) }))}</small>` : '') +
      (c.adds || [])
        .map((x: any) => `<div class="mq-add"><small>${E(tx('thAdd', { time: t(x.at) }))}</small>${x.text ? `<p>${E(x.text)}</p>` : ''}${fl(x.files)}</div>`)
        .join('');
    const ans = (c: any, last: boolean) =>
      c.answer && !(ad && last)
        ? `<div class="mq-ans self-stretch px-3.5 py-2.5 bg-grnT rounded-10 flex flex-col gap-1"><b>${E(tx('thAns', { who: c.ansBy || 'Mentor' }))}</b><p>${E(c.answer)}</p><small class="muted">${t(c.ansAt)}</small></div>`
        : '';
    const M = a.more || [];
    return (
      meta(a) +
      ans(a, !M.length) +
      M.map(
        (m: any, i: number) =>
          `<div class="mq-more"><small>${ad ? 'Học viên hỏi thêm lúc ' + t(m.at) : E(tx('thMore', { time: t(m.at) }))}${m.trial && !ad ? ' · ' + E(tx('hTrial')) : ''}</small><p>${E(m.text)}</p>${fl(m.files)}${meta(m)}</div>${ans(m, i === M.length - 1)}`,
      ).join('')
    );
  },
  seenAll: () =>
    both(
      (d) => {
        d.asks.forEach((a) => {
          if (a.me && a.status === 'ans') a.seen = true;
        });
      },
      'seen',
      {},
    ),
  zoom,
};
