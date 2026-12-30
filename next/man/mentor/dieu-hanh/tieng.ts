import { A } from '../gio';
import { S, K, PORTAL } from './trang-thai';

export const mqAudio = () => {
  try {
    if (!S.mqAC) S.mqAC = new (window.AudioContext || window.webkitAudioContext)();
    if (S.mqAC.state === 'suspended') S.mqAC.resume().catch(() => {});
  } catch (e) {
    S.mqAC = null;
  }
  return S.mqAC;
};
export const mqTone = (c: any, f: any, at: number, len: number, vol: number) => {
  const o = c.createOscillator(),
    g = c.createGain();
  o.type = 'sine';
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g);
  g.connect(c.destination);
  o.start(at);
  o.stop(at + len + 0.05);
};
export const mqBeep = (ring?: boolean) => {
  const c = mqAudio();
  if (!c || c.state !== 'running') {
    if (S.mqSnd !== 'block') {
      S.mqSnd = 'block';
      setTimeout(K.rerender, 0);
    }
    return false;
  }
  const t = c.currentTime + 0.02;
  if (ring) [0, 0.45, 1.2, 1.65].forEach((d, i) => mqTone(c, i % 2 ? 660 : 880, t + d, 0.35, 0.18));
  else mqTone(c, 880, t, 0.35, 0.1);
  return true;
};
/* Gọi trong lúc bấm (Vào trực, Bật âm thanh): mở khóa âm thanh và giọng đọc, phát một tiếng ngắn rồi kiểm xem có kêu thật không */
/* Gọi thầy bằng file ghi âm (giọng người đọc tự nhiên, 16/12/2026) thay cho giọng máy đọc chữ: lần đầu có học viên chờ phát câu gọi
     (mặc định assets/mentor/goi-thay.mp3, admin › Mentor › Khung giờ & phòng tải file khác lên được), các lần nhắc sau chỉ phát tiếng chuông */
export const MQ_CHIME = 'assets/mentor/chuong.mp3',
  mqClip: Record<string, Promise<AudioBuffer>> = {};
/* Câu gọi Mentor theo thẻ tài khoản (16/12/2026): Thầy/Cô, giọng nữ/nam. File: goi-thay, goi-co (+ -nam). callSound ở Cài đặt Mentor (nếu có) dùng chung cho mọi Mentor */
export const mqVoiceFile = (m: any) => 'assets/mentor/goi-' + (m && m.xung === 'cô' ? 'co' : 'thay') + (m && m.voice === 'nam' ? '-nam' : '') + '.mp3';
export const mqCallUrl = () => String(A.mq.cfg().callSound || '').trim() || mqVoiceFile(PORTAL ? S.ME : null);
export const mqLoad = (url: string): Promise<AudioBuffer> => {
  const c = mqAudio();
  if (!c) return Promise.reject(new Error('audio'));
  if (!mqClip[url])
    mqClip[url] = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error('http');
        return r.arrayBuffer();
      })
      .then((a) => new Promise<AudioBuffer>((ok, no) => c.decodeAudioData(a, ok, no)))
      .catch((e) => {
        delete mqClip[url];
        throw e;
      });
  return mqClip[url];
};
export const mqPlay = (url: string) => {
  const c = mqAudio();
  if (!c || c.state !== 'running') {
    if (S.mqSnd !== 'block') {
      S.mqSnd = 'block';
      setTimeout(K.rerender, 0);
    }
    return false;
  }
  const T = S.mqTieng;
  mqLoad(url)
    .then((b: any) => {
      if (T !== S.mqTieng) return;
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start();
      S.mqOn.push(s);
      s.onended = () => {
        S.mqOn = S.mqOn.filter((x) => x !== s);
      };
    })
    .catch(() => mqBeep(true));
  return true;
};
/* Phòng Mentor đã mở, hoặc Mentor bấm Vào phòng: tắt câu gọi đang đọc dở, không để lọt vào mic của phòng (24/12/2026) */
export const mqHush = () => {
  S.mqTieng++;
  S.mqOn.splice(0).forEach((x) => {
    try {
      x.stop();
    } catch (e) {
      /* bỏ qua */
    }
  });
};
export const mqUnlock = () => {
  const c = mqAudio();
  mqLoad(mqCallUrl()).catch(() => {});
  mqLoad(MQ_CHIME).catch(() => {});
  if (c) {
    try {
      mqTone(c, 880, c.currentTime + 0.02, 0.2, 0.08);
    } catch (e) {
      /* bỏ qua */
    }
  }
  setTimeout(() => {
    const v = S.mqAC && S.mqAC.state === 'running' ? 'ok' : 'block';
    if (v !== S.mqSnd) {
      S.mqSnd = v;
      K.rerender();
    }
  }, 400);
};
/* Chuông lặp lại gọi thầy: có học viên chờ mà thầy chưa vào phòng Mentor hoặc đang giải lao. Kêu ngay rồi mỗi 20 giây tới khi thầy thao tác */
export const MQ_BOOT = Date.now();
export const mqAlert = (t: any, opt: any) => {
  let r = null;
  if (!(opt && opt.noCard))
    r = A.toast(t, {
      type: (opt && opt.type) || 'info',
      long: !!(opt && opt.long),
      sticky: !!(opt && opt.sticky),
      action: (opt && opt.action) || undefined,
      fixed: true,
      key: opt && opt.key ? opt.key : opt && opt.tag ? 'mq-' + opt.tag + '-' + t : undefined,
    });
  mqBeep(); /* không đọc tên bằng giọng máy: chỉ tiếng bíp và chữ */
  if (document.hidden) {
    try {
      if (window.Notification && Notification.permission === 'granted')
        new Notification('Điều hành buổi', { body: t, tag: (opt && opt.tag) || 'mq', renotify: true } as NotificationOptions);
    } catch (e) {
      /* bỏ qua */
    }
    if (!S.mqFlashT) {
      S.mqTitle0 = document.title;
      let k = 0;
      S.mqFlashT = window.setInterval(() => {
        document.title = k++ % 2 ? S.mqTitle0 : '(!) ' + t;
        if (!document.hidden) {
          clearInterval(S.mqFlashT);
          S.mqFlashT = 0;
          document.title = S.mqTitle0;
        }
      }, 1000);
    }
  }
  return r;
};

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  /* Không còn hỏi "Tải lại trang?" khi đang trực (anh 17/12/2026): tải lại thì app tự vào lại phòng Mentor, ghi chú và câu trả lời gõ dở tự lưu nháp trên máy */
  /* Mentor đã bấm Vào phòng (Zoom đang mở) thì thôi đổ chuông nhắc, mở lỗi thì chuông nhắc lại (anh yêu cầu 17/12/2026) */
  /* Mở Cổng Mentor ở hai tab: tab đang mở phòng báo nhịp, tab kia không đổ chuông và không tự mở thêm phòng thứ hai (hai Zoom một máy thì vọng tiếng) */
  setInterval(() => {
    A.mq.tabSet('phong', S.mqZ.st ? 'm' : '');
  }, 1000);
  setInterval(() => {
    if (!S.mqRing || !document.querySelector<any>('.mqc-ring')) {
      if (S.mqRing) S.mqRingOff = Date.now();
      S.mqRing = null;
      return;
    }
    if (A.mq.tabOther('phong')) {
      mqHush();
      return;
    }
    if (S.mqZ.st) {
      S.mqRingAt = Date.now() - 15000;
      return;
    }
    if (Date.now() - S.mqRingAt >= 20000) {
      S.mqRingAt = Date.now();
      mqPlay(S.mqRingN++ || A.mq.cfg().speak === false ? MQ_CHIME : mqCallUrl());
      if (document.hidden) {
        try {
          if (window.Notification && Notification.permission === 'granted')
            new Notification('Điều hành buổi', { body: S.mqRing, tag: 'ring', renotify: true } as NotificationOptions);
        } catch (e) {
          /* bỏ qua */
        }
      }
    }
  }, 1000);
}
