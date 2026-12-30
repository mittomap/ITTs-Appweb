import { cfg } from './gio';

/* Tiếng chuông, câu gọi, đọc to */
/* Đọc to (tiếng Việt): trang học viên và trang Điều hành buổi đều dùng, nên đặt trước chỗ trang quản trị dừng */
export const say = (t: string) => {
  if (cfg().speak === false || !t || !window.speechSynthesis) return;
  try {
    const u = new SpeechSynthesisUtterance(String(t)),
      v = speechSynthesis.getVoices().find((x) => /^vi/i.test(x.lang));
    u.lang = 'vi-VN';
    if (v) u.voice = v;
    u.rate = 1;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (e) {
    /* trình duyệt không hỗ trợ */
  }
};
export let AC: AudioContext | null = null;
export const ac = () => {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state !== 'running') AC.resume(); /* iPhone khóa máy, có cuộc gọi: 'interrupted' */
  } catch (e) {
    AC = null;
  }
  return AC;
};
/* Đọc thành tiếng bằng giọng tiếng Việt của trình duyệt (bật tắt ở Khung giờ & phòng Mentor: speak; chữ sửa ở mục Chữ) */
/* File ghi âm (giọng người đọc tự nhiên, 16/12/2026) thay cho giọng máy đọc chữ: tới lượt phát câu báo một lần
   (mặc định assets/mentor/toi-luot.mp3, admin › Cài đặt Mentor đổi được: turnSound), các lần nhắc sau chỉ phát tiếng chuông */
export const CHIME = 'assets/mentor/chuong.mp3',
  CLIP: Record<string, Promise<AudioBuffer>> = {};
export const PLAYING: AudioBufferSourceNode[] = [];
let TIENG = 0; /* tăng mỗi lần tắt tiếng: file tải xong sau đó thì không phát nữa */
/* Trình duyệt chưa cho phát tiếng thì bỏ qua lần đó: để vào hàng thì tới lúc học viên bấm Vào phòng, mọi tiếng dồn lại kêu cùng một lúc (24/12/2026) */
export const clip = (url: string) => {
  const C = ac(),
    T = TIENG;
  if (!C || C.state !== 'running') return;
  if (!CLIP[url])
    CLIP[url] = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error('http');
        return r.arrayBuffer();
      })
      .then((a) => new Promise<AudioBuffer>((ok, no) => C.decodeAudioData(a, ok, no)))
      .catch((e) => {
        delete CLIP[url];
        throw e;
      });
  CLIP[url]
    .then((b) => {
      if (T !== TIENG || C.state !== 'running') return;
      const s = C.createBufferSource();
      s.buffer = b;
      s.connect(C.destination);
      s.start();
      PLAYING.push(s);
      s.onended = () => {
        const i = PLAYING.indexOf(s);
        if (i >= 0) PLAYING.splice(i, 1);
      };
    })
    .catch(() => {
      /* không có âm thanh */
    });
};
/* Lần gọi cuối (học viên chưa bấm Vào phòng ở lần trước): câu riêng "Gọi lần cuối…" (lastSound) */
export const turnUrl = (last?: boolean) =>
  String(cfg()[last ? 'lastSound' : 'turnSound'] || '').trim() ||
  'assets/mentor/' +
    (last ? 'goi-cuoi' : 'toi-luot') +
    (cfg().hvVoice === 'nam' ? '-nam' : '') +
    '.mp3'; /* hvVoice: giọng gọi học viên (nữ / nam), admin › Cài đặt Mentor */
/* Tắt ngay tiếng đang phát (lượt vừa chuyển cho người sau, học viên đã bấm Vào phòng) */
export const stopRing = () => {
  TIENG++;
  PLAYING.splice(0).forEach((x) => {
    try {
      x.stop();
    } catch (e) {
      /* bỏ qua */
    }
  });
};
export const ring = (first?: boolean, last?: boolean) => {
  clip(first && cfg().speak !== false ? turnUrl(last) : CHIME);
  try {
    navigator.vibrate && navigator.vibrate([400, 150, 400, 150, 400]);
  } catch (e) {
    /* bỏ qua */
  }
};
