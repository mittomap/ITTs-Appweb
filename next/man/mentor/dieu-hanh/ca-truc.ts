import { A } from '../gio';
import { mqSS, S, PORTAL, K, esc } from './trang-thai';
import { mpTurns } from './cong';
import { mqNm } from './phong';
import { mqAlert, mqUnlock } from './tieng';

export function mqShKeep() {
  mqSS('keep', String(Date.now() + 30 * 60000));
  S.mqShIdle = 0;
  S.mqIdleCd = 0;
} /* Vẫn trực: 30 phút sau mới hỏi lại */
export const mqShut = (t: any) => {
  try {
    if (t && t.close) t.close();
  } catch (e) {
    /* bỏ qua */
  }
  return null;
};
/* Khóa riêng cho Cổng Mentor và trang quản trị (cùng máy không lẫn); lưu tên Mentor để máy chung không báo nhầm người */
export const MQK = (k: string) => 'itts-mq-' + k + (PORTAL ? '-p' : '');
export function mqLS(k: string, v?: object | null) {
  try {
    if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null');
    if (v) localStorage.setItem(k, JSON.stringify(v));
    else localStorage.removeItem(k);
  } catch (e) {
    /* bỏ qua */
  }
  return null;
}
export function mqShiftSeen(room: string) {
  if (mqLS(MQK('autoend'))) mqLS(MQK('autoend'), null);
  const w = mqLS(MQK('was'));
  if (!w || Date.now() - w.at > 15000) mqLS(MQK('was'), { room, at: Date.now(), by: A.mq.myName() });
}
export function mqShiftMark(v: any) {
  mqLS(MQK('was'), null);
  mqLS(MQK('autoend'), v ? Object.assign({ by: A.mq.myName() }, v) : null);
}
export function mqShiftClear() {
  mqLS(MQK('was'), null);
  mqLS(MQK('autoend'), null);
}
/* Dòng báo ca trước tự kết thúc: màn đăng nhập cổng (ghi tên Mentor), Tổng quan và màn Vào trực (chỉ của đúng tài khoản). Khai báo function để gọi được cả lúc vẽ lần đầu */
/* Chưa tới giờ trực chung: vẫn vào trực được, nhưng nói rõ để Mentor không ngồi chờ nhầm giờ */
/* Kết thúc ca xong (anh 31/12/2026, thay cách tự đăng xuất 18/12): giữ đăng nhập, về màn Sẵn sàng vào trực kèm dòng tổng kết ca.
   Ca tự kết thúc vì rảnh thì đã có dòng mAutoIdle ở màn đó, và không kéo Mentor khỏi trang đang mở. Muốn thoát thì bấm Đăng xuất */
export const mqEndDone = (ok: boolean, why: string) => {
  const tk = S.mqByeN;
  S.mqByeN = null;
  if (ok && PORTAL && !why) {
    S.mqBye = tk && Object.assign({ at: Date.now() }, tk);
    if (K.route !== 'mentorq') {
      /* Hộp hỏi lại vừa đóng còn đang gỡ mục đệm lịch sử (dialog.js): đợi gỡ xong mới chuyển trang, không thì bị kéo về trang cũ */
      const di = (n: number) => {
        if (n && history.state && history.state.ov) setTimeout(di, 50, n - 1);
        else A.loc.hash = K.secHref('mentorq');
      };
      di(10);
      return;
    }
  }
  K.rerender();
};
/* Tổng kết ca: đếm ngay trước khi tắt phòng (tắt xong hàng chờ đã đổi) */
export const mqByeSum = () => {
  if (!PORTAL || !S.ME) return;
  const d = A.mq.read(false),
    id = S.mqHostRoom || A.mq.hb(),
    r = A.mq.rooms().find((x: any) => x.id === id),
    dk = A.dayKey(new Date());
  const met =
      mpTurns().filter((e: any) => e.status === 'done' && A.dayKey(new Date(e.endAt || e.at)) === dk).length +
      (d.list.some((e: any) => e.room === id && e.status === 'in') ? 1 : 0),
    W0 = r
      ? d.list.filter((e: any) => (e.status === 'wait' && A.mq.fits(e, r)) || (e.room === id && ['in', 'call'].includes(e.status)))
      : [] /* người đang trong lượt về lại hàng chờ */,
    no = W0.filter((e: any) => A.mq.noQ(e.text)).length,
    other = A.mq.liveNow().some((x: any) => x !== id);
  S.mqByeN = {
    L: [met ? A.mq.tx('mByeMet', { n: met }) : A.mq.tx('mByeMet0')]
      .concat(
        other
          ? W0.length
            ? [A.mq.tx('mByeKeep', { n: W0.length })]
            : []
          : [W0.length - no ? A.mq.tx('mByeAsk', { n: W0.length - no }) : '', no ? A.mq.tx('mByeInv', { n: no }) : ''],
      )
      .filter(Boolean),
  };
};
export const mqEndAsk = () => {
  const d = A.mq.read(false),
    id = S.mqHostRoom || A.mq.hb(),
    r = A.mq.rooms().find((x: any) => x.id === id);
  if (!r) return '';
  const W0 = d.list.filter((e: any) => e.status === 'wait' && A.mq.fits(e, r)),
    n = W0.length,
    no = W0.filter((e: any) => A.mq.noQ(e.text)).length,
    cur = d.list.find((e: any) => e.room === id && ['in', 'call'].includes(e.status)),
    other = A.mq.liveNow().filter((x: any) => x !== id).length;
  if (!n && !cur) return `<p>${esc(A.mq.tx('mEndAsk0'))}</p>`;
  return [
    cur ? A.mq.tx('mEndAskIn', { name: mqNm(cur.name) }) : '',
    n ? A.mq.tx('mEndAskN', { n }) : '',
    n || other ? A.mq.tx(other ? 'mEndAskOther' : !no ? 'mEndAskMsg' : no === n ? 'mEndAskNo' : 'mEndAskMix') : '',
  ]
    .filter(Boolean)
    .map((t) => `<p>${esc(t)}</p>`)
    .join('');
};
export const mqEndTry = () => {
  const h = mqEndAsk();
  if (!h) return mqEndGo();
  A.dialog({ title: A.mq.tx('mEndAskT'), html: h, ok: esc(A.mq.tx('mEndBtn')), cancel: esc(A.mq.tx('mEndStay')), cls: 'dlg-sm' }).then((ok) => {
    if (ok) mqEndGo();
  });
};
export const mqEndGo = () => {
  const b = K.root.querySelector<any>('[data-a="mqlive"]:not([data-on="1"])');
  if (b) {
    b.dataset.sure = '1';
    b.click();
  } else mqEndShift('');
};
export const mqEndShift = (why: string) => {
  const lk = +(localStorage.getItem('itts-mq-ending') || 0);
  if (Date.now() - lk < 10000) return;
  localStorage.setItem('itts-mq-ending', String(Date.now())); /* hai tab cùng máy: chỉ một tab kết thúc */
  const b = K.root.querySelector<any>('[data-a="mqlive"]:not([data-on="1"])');
  S.mqAutoWhy = why || '';
  if (b) return b.click();
  /* đang ở trang khác của cổng: tắt phòng thẳng, không cần nút */
  const w0 = S.mqAutoWhy;
  mqShiftMark(w0 ? { why: w0, at: Date.now() } : null);
  S.mqAutoWhy = '';
  if (S.mqZ.st === 'on') {
    A.mq.zoom.leave();
    if (S.mqZ.el) S.mqZ.el.remove();
    S.mqZ = { st: '' };
  }
  mqByeSum();
  A.mq.setLive(S.mqHostRoom || A.mq.hb(), false).then((res: any) => {
    if (res.ok && w0) mqAlert(A.mq.tx('mAutoIdle', { time: A.mq.hm(Date.now()), who: A.mq.tx('mAutoYou') }), { long: true, key: 'mq-autoend' });
    else if (!res.ok || !PORTAL) /* Cổng Mentor đã có dòng tổng kết ca */
      A.toast(
        res.ok ? 'Đã kết thúc ca: phòng tắt với học viên' : res.error || 'Chưa gửi được lên máy chủ, thử lại',
        res.ok ? 'ok' : { type: 'err', long: true },
      );
    mqEndDone(!!res.ok, w0);
  });
};
/* Giờ hết ca: nối các khung giờ liền nhau hoặc cách nhau tối đa 15 phút thành một ca (ca 9-12 nối 12-15 không báo hết giờ lúc 12:00) */
export const mqShiftEnd = (end: number) => {
  for (let i = 0; i < 12; i++) {
    let nx = 0;
    for (const g of [0, 5, 10, 15]) {
      const h2 = A.mq.hoursNow(end + g * 60000);
      if (h2 && h2.end > end) {
        nx = h2.end;
        break;
      }
    }
    if (!nx) break;
    end = nx;
  }
  return end;
};
export const mqMin = (v: any, d: any) => (v == null || v === '' || isNaN(+v) ? d : Math.max(0, +v)); /* 0 = tắt */
export const mqShSay = (t: string, act?: { label: string; fn(): void }) => {
  S.mqShT = mqShut(S.mqShT);
  if (K.route === 'mentorq') mqAlert(t, { noCard: true });
  else S.mqShT = mqAlert(t, { sticky: true, key: 'mq-shift', action: act });
};
/* Khối báo hết ca: k loại báo, tone màu nền, cd lúc tự kết thúc (đếm ngược), keep và end là hai nút */
export type KhoiHetCa = { k: string; txt?: string; tone: string; cd?: number; keep?: boolean; end?: boolean };
export const mqShSet = (st: KhoiHetCa | null) => {
  const sg = JSON.stringify(st);
  S.mqShSt = st;
  if (sg === S.mqShSig || K.route !== 'mentorq') {
    if (K.route !== 'mentorq') S.mqShSig = '';
    return;
  }
  /* đang mở hộp thoại hoặc đang gõ: chưa vẽ lại (giữ con trỏ), lần sau thử tiếp */
  if (document.querySelector<any>('.dlg-back') || (document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName))) return;
  S.mqShSig = sg;
  K.rerender();
};
export function mqGoLive(b: any) {
  if (!A.mq.hoursNow()) mqSS('hend', ''); /* chủ động trực ngoài giờ: không tự kết thúc vì rảnh */
  const nm = PORTAL ? S.ME && S.ME.name : ((document.getElementById('mq-by') as any) || {}).value,
    v = String(nm || '').trim();
  if (!v) {
    A.toast('Nhập tên học viên thấy trước, vd. Thầy Danh', 'warn');
    const f = document.getElementById('mq-by');
    if (f) f.focus();
    return;
  }
  localStorage.setItem(A.mq.BYK, v.slice(0, 60));
  try {
    if (window.Notification && Notification.permission === 'default') Notification.requestPermission();
  } catch (e) {
    /* bỏ qua */
  }
  mqUnlock(); /* mở khóa âm thanh, giọng đọc bằng lần bấm này và kiểm có kêu thật không */
  if (b) {
    b.disabled = true;
    b.dataset.tat = '1';
  } /* từ Tổng quan của Mentor thì không có nút */
  A.mq.setLive('auto', true).then((res: any) => {
    if (!res.ok) {
      A.toast(/đều đã có Mentor/.test(res.error || '') ? A.mq.tx('mpFullShort') : res.error || 'Chưa gửi được lên máy chủ, thử lại', {
        type: /đều đã có Mentor/.test(res.error || '') ? 'warn' : 'err',
        long: true,
      });
      return K.rerender();
    }
    mqShiftMark(null); /* vào trực được rồi: bỏ dòng báo ca trước tự kết thúc */
    S.mqBye = null;
    S.mqHostRoom = res.room;
    S.mqInSeen = null;
    const rr = A.mq.rooms().find((x: any) => x.id === res.room);
    A.toast('Bạn đang trực ' + (rr ? A.mq.roomLabel(rr) : res.room) + '. Học viên vào hàng được rồi', 'ok');
    K.rerender();
    /* Không mở phòng Mentor ngay: chỉ cần để trang mở. Có học viên vào hàng thì app đổ chuông và tự vào phòng Mentor. Hỏi quyền mic, camera ngay bây giờ cho lần mở sau nhanh */
    if (A.mq.api()) A.mq.devCheck().then(() => K.rerender());
  });
}

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  setInterval(() => {
    if (!A.mq) return;
    /* F5 hoặc mở cổng ở trang khác khi đang trực: nhận lại phòng của máy này một lần lúc máy chủ trả lời đầu tiên, để vẫn gửi nhịp (không thì phòng tự tắt sau 3 phút) */
    if (!S.mqHbBoot && (!A.mq.api() || A.mq.srv() === 'ok') && (!PORTAL || S.ME)) {
      S.mqHbBoot = true;
      if (!A.mq.hb()) {
        const r0 = A.mq.rooms().find((x: any) => {
          const L = A.mq.liveBy(x.id);
          return L && L.mine;
        });
        if (r0) A.mq.hbSet(r0.id);
      }
    }
    if (K.route === 'mentorq') S.mqShT = mqShut(S.mqShT); /* đã ở trang Điều hành: khối trong thanh thay cho thẻ góc */
    if (!A.mq.hb()) {
      S.mqShT = mqShut(S.mqShT);
      S.mqShIdle = 0;
      S.mqIdleCd = 0;
      S.mqEndK = '';
      mqShSet(null);
      return;
    }
    const C = A.mq.cfg(),
      now = Date.now(),
      H = A.mq.hoursNow(now),
      d = A.mq.read(false),
      room = A.mq.hb();
    mqShiftSeen(room);
    const waitN = d.list.filter((e: any) => e.status === 'wait' && (!e.want || e.want === room || !A.mq.liveOn(e.want))).length;
    const inTurn = d.list.some((e: any) => e.room === room && ['call', 'in'].includes(e.status)),
      busy = inTurn || waitN > 0;
    const W = (n: number) => (n ? A.mq.tx('mEndWait', { n }) : '');
    const endAct = { label: A.mq.tx('mEndBtn'), fn: () => mqEndTry() };
    if (H) {
      const end = mqShiftEnd(H.end),
        wm = mqMin(C.endWarnMins, 10),
        cut = end - Math.max(0, C.lastMins == null ? +C.turnMins || 5 : +C.lastMins) * 60000;
      mqSS('hend', String(end));
      S.mqShIdle = 0;
      S.mqEndK = '';
      if (!(wm && end - now <= wm * 60000 && end > now)) return mqShSet(null);
      const o = { n: Math.max(1, Math.ceil((end - now) / 60000)), time: A.mq.hm(end), cut: A.mq.hm(cut), wait: W(waitN) },
        txt = A.mq.tx(cut > now ? 'mEndSoon' : 'mEndSoonX', o);
      if (mqSS('end10') !== String(end)) {
        mqSS('end10', String(end));
        mqShSay(txt);
      }
      return mqShSet({ k: 'soon', txt, tone: 'wait' });
    }
    const hend = +mqSS('hend');
    if (!hend || now < hend || now - hend > 6 * 36e5) return mqShSet(null); /* chỉ sau khi vừa hết một khung giờ trực hôm nay */
    const im = mqMin(C.idleEndMins, 5),
      CD = 60;
    /* Hết giờ: khối đổi theo tình hình (đang trong lượt: không có nút; còn người chờ; rảnh) */
    const kind = inTurn ? 'mEndInTurn' : waitN ? 'mEndNow' : im ? 'mEndEmpty' : 'mEndEmpty0',
      txt = A.mq.tx(kind, { time: A.mq.hm(hend), n: waitN, m: im });
    if (S.mqEndK !== kind) {
      S.mqEndK = kind;
      mqShSay(txt, inTurn ? undefined : endAct);
    }
    if (busy || !im || now < (+mqSS('keep') || 0)) {
      S.mqShIdle = 0;
      S.mqIdleCd = 0;
      return mqShSet({ k: kind, txt, tone: 'amb' });
    } /* nút Kết thúc ca đã có ngay trên thanh: khối không lặp nút */
    if (!S.mqShIdle) S.mqShIdle = now;
    if (!S.mqIdleCd && now - S.mqShIdle >= im * 60000) {
      S.mqIdleCd = now + CD * 1000;
      mqShSay(A.mq.tx('mIdleEnd', { s: CD }), { label: A.mq.tx('mIdleKeep'), fn: mqShKeep });
    }
    if (S.mqIdleCd && now >= S.mqIdleCd) {
      S.mqIdleCd = 0;
      S.mqShIdle = 0;
      S.mqShT = mqShut(S.mqShT);
      mqShSet(null);
      return mqEndShift('idle');
    }
    mqShSet(S.mqIdleCd ? { k: 'idle', cd: S.mqIdleCd, keep: true, end: true, tone: 'amb' } : { k: kind, txt, tone: 'amb' });
  }, 1000); /* mỗi giây: đếm ngược tới 0 là kết thúc ngay */
}
