import { A } from '../gio';
import { PORTAL, S, K } from './trang-thai';
import { mqShiftClear } from './ca-truc';
import { mqDkClear } from './ghi-chu';

/* Câu hỏi học viên: có câu hỏi, tệp hay ngữ cảnh thì đóng khung; không ghi gì thì một dòng chữ phụ, không để ô trống chiếm chỗ.
     Kỹ năng mặc định ("Câu hỏi") không nói thêm gì nên không hiện nhãn */
/* mode 'info': hồ sơ học viên (cột phải); mode 'form': ghi chú, giao bài, lời dặn, tài liệu (dưới khung video, anh chọn 16/12/2026) */
/* ================= Cổng Mentor (mentor.html, window.ITTS_PORTAL = 'mentor') và Tài khoản Mentor (admin) =================
     Cổng Mentor: mỗi Mentor đăng nhập bằng mã riêng do quản trị tạo (máy chủ chỉ lưu bản băm) hoặc mã dùng thử, chỉ thấy việc của mình:
     Tổng quan, Điều hành buổi, Học viên đã gặp, Báo sự cố. Không có mật khẩu quản trị, nối Zoom, cài đặt, cộng bù. */
export const WD = ['CN', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
export const vnDay = (t: any) => new Date((t || Date.now()) + 7 * 3600e3).toISOString().slice(0, 10);
export const DEMO_ME = { id: 'demo', name: 'Mentor mẫu', demo: true, rooms: [], shifts: [] };
/* Demo chỉ khi không có địa chỉ máy chủ hoặc máy chủ chưa có mã Hỏi Mentor; đang dò máy chủ thì chờ, không vội vào tài khoản mẫu */
export const MP_T0 = Date.now();
export const mpWait = () => !!(A.mq && A.mq.srv() === 'wait');
export const mpDemo = () => !A.mq || !A.mq.url() || A.mq.srv() === 'no';
export const canRoomP = () => true;
export const mpInit = (n: number) =>
  String(n || 'M')
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
export const mpLoad = (force?: boolean) => {
  if (S.ME && S.ME.demo && !mpDemo() && !mpWait()) {
    S.ME = null;
    S.mpAt = 0;
  } /* máy chủ vừa trả lời: bỏ tài khoản mẫu */
  if (S.mpBusy || (!force && Date.now() - S.mpAt < 60000 && S.ME)) return false;
  if (mpWait() || (!force && Date.now() - S.mpFail < 5000)) return false;
  /* Bản demo (chưa nối máy chủ): cũng qua thẻ nhập token như thật (anh 18/12/2026), nhận token dùng thử đặt ở admin › Tài khoản Mentor trên máy này */
  if (mpDemo()) {
    const k = localStorage.getItem(A.mq.AKEY);
    if (!S.ME && k) {
      if (mpTok() && k === mpTok()) {
        S.ME = DEMO_ME;
        if (!localStorage.getItem(A.mq.BYK)) localStorage.setItem(A.mq.BYK, S.ME!.name);
      } else {
        localStorage.removeItem(A.mq.AKEY);
        S.MEERR = A.mq.tx('mpTokBad');
      }
    }
    return false;
  }
  if (!localStorage.getItem(A.mq.AKEY)) return false;
  S.mpBusy = true;
  A.mq.send('me').then((r: any) => {
    S.mpBusy = false;
    S.mpAt = Date.now();
    if (r && r.ok && r.me) {
      S.ME = r.me;
      S.MESTAT = r.stats || null;
      S.MEISS = r.issues || [];
      S.MEERR = '';
      localStorage.setItem(A.mq.BYK, S.ME!.name);
    } else if (r && r.error === 'key') {
      localStorage.removeItem(A.mq.AKEY);
      mqDkClear();
      S.ME = null;
      S.MEERR = A.mq.tx('mpTokBad');
    } else if (!S.ME) {
      const cu = S.MEERR;
      S.MEERR = 'Chưa kết nối được máy chủ. Kiểm tra mạng rồi thử lại.';
      S.mpFail = Date.now();
      setTimeout(() => mpLoad(), 5100);
      if (cu === S.MEERR && K.root.querySelector<any>('#mp-code')) return;
    }
    const was = document.querySelector<any>('.mp-login, .mp-boot');
    veGiu();
    if (was && S.ME && A.tourCheck) setTimeout(A.tourCheck, 200); /* vừa đăng nhập: chạy tour lần đầu */
  });
};
/* Lượt của Mentor này (cổng) hoặc mọi lượt (bản demo) */
export const mpTurns = () => {
  const d = A.mq.read(false);
  return d.list
    .concat(d.hist)
    .filter((e: any) => ['done', 'skip'].includes(e.status) && (!S.ME || S.ME.demo || e.mt === S.ME.id))
    .sort((a: any, b: any) => (b.endAt || b.at) - (a.endAt || a.at));
};
export const mpStatsNow = () => {
  let tk: any = S.MESTAT;
  if (!tk || (S.ME && S.ME.demo)) {
    tk = { n: 0, m: 0, d: {}, rs: 0, rn: 0 };
    mpTurns()
      .filter((e: any) => e.status === 'done')
      .forEach((e: any) => {
        tk.n++;
        tk.m += Math.round(((e.endAt || 0) - (e.inAt || e.endAt || 0)) / 6e4);
        const k = vnDay(e.endAt || e.at);
        tk.d[k] = (tk.d[k] || 0) + 1;
        if (e.rate) {
          tk.rs += e.rate;
          tk.rn++;
        }
      });
  }
  const sum = (n: number) => {
    let t = 0;
    for (let i = 0; i < n; i++) t += (tk.d || {})[vnDay(Date.now() - i * 864e5)] || 0;
    return t;
  };
  return { today: sum(1), w: sum(7), m30: sum(30), n: tk.n || 0, mins: tk.m || 0, avg: tk.rn ? Math.round((tk.rs / tk.rn) * 10) / 10 : 0, rn: tk.rn || 0 };
};
export const mpRoomName = (id: string) => {
  const r = A.mq
    .rooms()
    .concat(A.mq.roomsAll ? A.mq.roomsAll() : [])
    .find((x: any) => x.id === id);
  return r ? A.mq.roomName(r) : id || 'Phòng nào cũng được';
};
export const mpMyLive = () =>
  A.mq.rooms().find((r: any) => {
    const L = A.mq.liveBy(r.id);
    return L && L.mine;
  });
/* Màn đăng nhập Cổng Mentor (anh 18/12/2026): chỉ nhập token, thẻ đăng nhập riêng cùng kiểu trang quản trị; dòng gợi ý token dùng thử dưới nút
     (token lấy từ máy chủ qua ping, quản trị đặt ở admin › Tài khoản Mentor; chữ ở Cài đặt Mentor › Chữ, mpTok*) */
/* Token dùng thử: máy chủ trả qua ping; bản demo lấy bản đặt trên máy này. Bấm token là tự điền ô (gõ trên điện thoại dễ sai dấu -) */
export const mpTok = () => (mpDemo() ? String(S.TEAMDEMO.tok || '') : String((A.mq.net() || {}).tok || ''));
/* Vẽ lại màn đăng nhập mà giữ chữ đang gõ, ô đang đứng (máy chủ trả lời chậm, giữa lúc đang gõ) */
const veGiu = () => {
  const O = ['mp-sdt', 'mp-code'].map((id) => [id, (K.root.querySelector<any>('#' + id) || {}).value || '']),
    o = document.activeElement && document.activeElement.id;
  K.render();
  O.forEach(([id, v]) => {
    const i = K.root.querySelector<any>('#' + id);
    if (i && v) i.value = v;
    if (i && id === o) i.focus();
  });
};
export const mpTokGo = () => {
  const v = String((K.root.querySelector<any>('#mp-code') || {}).value || '').trim(),
    NV = (A as any).nvQt;
  const u = K.root.querySelector<any>('#mp-sdt'),
    sdt = String((u || {}).value || '').trim();
  /* Có tên đăng nhập: tài khoản nhân viên (nhan-vien.js). Để trống tên thì ô mật khẩu là mã Mentor cũ, còn nhận tới khi mọi Mentor có tài khoản */
  if (sdt) {
    const xong = (loi: string) => {
      S.MEERR = loi;
      if (!loi) mpLoad(true);
      K.render();
      const i = K.root.querySelector<any>('#mp-sdt');
      if (loi && i) i.value = sdt;
    };
    if (!NV.so(sdt)) return xong(A.mq.tx('mpMaCu'));
    return (A as any).busyBtn(
      NV.vao(sdt, v).then(xong, () => xong('Trình duyệt này không đăng nhập được. Bạn dùng Chrome, Safari hoặc Edge bản mới.')),
      K.root.querySelector<any>('.mp-go'),
    );
  }
  if (v.length < 8) {
    S.MEERR = A.mq.tx('mpTokShort');
    K.render();
    const i = K.root.querySelector<any>('#mp-code');
    if (i) {
      i.value = v;
      i.focus();
    }
    return;
  }
  localStorage.setItem(A.mq.AKEY, v);
  S.MEERR = '';
  mpLoad(true);
  K.render();
};
/* Hỏi máy chủ token dùng thử (dòng gợi ý dưới khung đăng nhập); lần đầu xong thì vẽ lại màn đăng nhập (không xóa token đang gõ) */
export const mpPing = () => {
  const NN = A.mq.net(),
    first = typeof NN.tok !== 'string';
  NN.pinging = true;
  NN.pingAt = Date.now();
  A.mq.send('ping').then(() => {
    const N2 = A.mq.net();
    N2.pinging = false;
    if (typeof N2.tok !== 'string') N2.tok = '';
    if (first && !S.ME) {
      if (document.querySelector<any>('.mp-login, .mp-boot')) veGiu();
    }
  });
};

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  /* Tải tài khoản, thống kê, sự cố của Mentor đang đăng nhập (cổng) */
  /* Bị quản trị Mời ra và khóa (hoặc đổi mã) giữa ca: máy chủ trả lỗi key, rời Zoom ngay và về màn đăng nhập kèm lời báo rõ */
  /* Số đỏ trên menu tự cập nhật ở mọi trang của Cổng Mentor (dữ liệu vẫn được hỏi máy chủ mỗi giây), không chỉ khi đang mở Điều hành buổi */
  if (PORTAL && A.mq) {
    let mpNavLast = '';
    const f = () => {
      if (!S.ME) return;
      const x = K.mpNavN(),
        k = x.n + '|' + x.t;
      if (k !== mpNavLast) {
        mpNavLast = k;
        K.navRedraw();
      }
    };
    A.mq.onSync(f);
    setInterval(f, 2000);
  }
  if (PORTAL && A.mq)
    A.mq.onLocked = () => {
      if (!S.ME || S.ME.demo) return;
      try {
        A.mq.zoom.leave();
      } catch (e) {
        /* bỏ qua */
      }
      if (S.mqZ.el) S.mqZ.el.remove();
      S.mqZ = { st: '' };
      S.mqHostRoom = '';
      mqShiftClear();
      localStorage.removeItem(A.mq.AKEY);
      mqDkClear();
      S.ME = null;
      S.MEERR = A.mq.tx('mpTokLocked');
      K.render();
    };
  K.root.addEventListener('submit', (e) => {
    const f = (e.target as HTMLElement).closest && (e.target as HTMLElement).closest<HTMLElement>('[data-mpform]');
    if (!f) return;
    e.preventDefault();
    mpTokGo();
  });
  setInterval(() => {
    if (!PORTAL || !A.mq) return;
    const s = A.mq.srv() + (S.ME ? 1 : 0);
    if (s !== S.mpSrvSeen) {
      S.mpSrvSeen = s;
      if (!(document.activeElement && /^mp-(code|sdt)$/.test(document.activeElement.id))) {
        mpLoad();
        veGiu();
      }
    }
    if (S.ME && K.route === 'mhome' && !document.querySelector<any>('.dlg-back')) {
      A.mq.poll();
    }
    /* Màn đăng nhập: hỏi máy chủ token dùng thử một lần (30 giây/lần nếu chưa được) */
    const lg = !S.ME && document.querySelector<any>('.mp-login, .mp-boot'),
      NN = A.mq.net();
    if (NN.pinging && Date.now() - (NN.pingAt || 0) > 15000) NN.pinging = false; /* lần hỏi treo (mạng) thì cho hỏi lại */
    if (lg && A.mq.api() && typeof NN.tok !== 'string' && Date.now() - (NN.pingAt || 0) > 30000 && !NN.pinging) mpPing();
  }, 1500);
}
