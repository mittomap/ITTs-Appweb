import type { ThietBi } from './kieu';
import { A, tx } from './gio';
import { subs } from './hang-cho';

/* ---------- Kiểm tra mic, camera, thông báo trước khi vào phòng ----------
   Hỏi quyền ngay lúc xếp hàng (bấm nút là cử chỉ của người dùng nên trình duyệt hiện hộp hỏi), tắt luồng ngay sau khi có quyền.
   Trạng thái: 'ok' đã cho phép · 'block' bị chặn · 'none' không có thiết bị hoặc đang bị app khác dùng · 'na' trình duyệt không hỗ trợ · '' chưa kiểm */
export const DEV: ThietBi & Record<string, string> = { mic: '', cam: '', noti: '' };
try {
  Object.assign(DEV, JSON.parse(sessionStorage.getItem('itts-mq-dev') || '{}'));
} catch (e) {
  /* bỏ qua */
}
export const devSave = () => {
  try {
    sessionStorage.setItem('itts-mq-dev', JSON.stringify(DEV));
  } catch (e) {
    /* bỏ qua */
  }
  subs.forEach((f) => {
    try {
      f();
    } catch (e) {
      /* bỏ qua */
    }
  });
};
export const notiSt = () =>
  !('Notification' in window) ? 'na' : Notification.permission === 'granted' ? 'ok' : Notification.permission === 'denied' ? 'block' : '';
export const devPeek = () => {
  DEV.noti = notiSt();
  if (!navigator.permissions || !navigator.permissions.query) return;
  [
    ['microphone', 'mic'],
    ['camera', 'cam'],
  ].forEach(([n, k]) =>
    navigator.permissions
      .query({ name: n as PermissionName })
      .then((p) => {
        const v = p.state === 'granted' ? 'ok' : p.state === 'denied' ? 'block' : DEV[k] === 'none' ? 'none' : '';
        if (v !== DEV[k]) {
          DEV[k] = v;
          devSave();
        }
      })
      .catch(() => {
        /* Safari, Firefox cũ không hỏi được trước */
      }),
  );
};
/* asking: trình duyệt đang hiện ô hỏi quyền (không lưu qua lần tải trang) */
export let ASK = '';
export const devCheck = () => {
  const md = navigator.mediaDevices;
  if (!md || !md.getUserMedia) {
    DEV.mic = DEV.cam = 'na';
    devSave();
    return Promise.resolve(DEV);
  }
  ASK = 'mc';
  devSave();
  const stop = (s: MediaStream) => s.getTracks().forEach((t: any) => t.stop());
  const why = (e: any) => (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'block' : 'none');
  return md
    .getUserMedia({ audio: true, video: true })
    .then((s) => {
      stop(s);
      DEV.mic = 'ok';
      DEV.cam = 'ok';
    })
    .catch((e) => {
      if (why(e) === 'block') {
        DEV.mic = 'block';
        DEV.cam = 'block';
        return;
      }
      /* Không có camera (hoặc camera đang bận): thử riêng mic */
      return md
        .getUserMedia({ audio: true })
        .then((s) => {
          stop(s);
          DEV.mic = 'ok';
          DEV.cam = 'none';
        })
        .catch((e2) => {
          DEV.mic = why(e2);
          DEV.cam = 'none';
        });
    })
    .then(() => {
      ASK = '';
      devSave();
      return DEV;
    });
};
export const devNoti = () =>
  !('Notification' in window)
    ? Promise.resolve('na')
    : ((ASK = 'noti'),
      devSave(),
      Promise.resolve(Notification.requestPermission())
        .catch(() => '')
        .then(() => {
          ASK = '';
          DEV.noti = notiSt();
          devSave();
          return DEV.noti;
        }));
/* Một thành phần chung cho trang học viên (Hỏi Mentor) và Cổng Mentor / Điều hành buổi: cùng kiểu dáng, cùng trạng thái
   (chưa cho phép: 1 dòng + nút Cho phép · đang hỏi · bị chặn: cách bật lại + Kiểm tra lại · không có mic · đã sẵn sàng: 1 dòng tick, không khung).
   act(k) trả thuộc tính nút cho từng trang: k = 'allow' | 'check' | 'noti'. need: khóa chữ dòng "chưa cho phép" (học viên dNeed, Mentor dNeedM) */
export const devBox = (o: any) => {
  o = o || {};
  const D = DEV,
    I = A.icon || {},
    H = (k: string) => A.esc(tx(k)),
    act = o.act || (() => ''),
    tour = o.tour ? ` data-tour-at="${o.tour}"` : '';
  const ic = (n: string) => (I[n] ? I[n](16) : '');
  const again = `<button type="button" class="mq-dev-a [background:none] [border:0] p-0 text-blu underline cursor-pointer [font:inherit] mq-dev-again" ${act('check')}>${H('dAgain')}</button>`;
  const bad = (icn: string, title: string, text: string) =>
    `<div class="mq-dev bad"${tour} role="status">${ic(icn)}<span><b>${H(title)}</b><br>${H(text)}<br>${again}</span></div>`;
  if (ASK)
    return `<div class="mq-dev asking"${tour} role="status"><i class="co-spin" aria-hidden="true"></i><span>${H(ASK === 'noti' ? 'dAskNoti' : 'dAsking')}</span></div>`;
  if (D.mic === 'block' || D.cam === 'block')
    return bad('lock', D.mic === 'block' && D.cam === 'block' ? 'dBlkBoth' : D.mic === 'block' ? 'dBlkMic' : 'dBlkCam', devHelp());
  if (D.mic === 'na') return bad('micOff', 'dUnsupT', 'dUnsup');
  if (D.mic === 'none') return bad('micOff', 'dNoneT', 'dNoneText');
  if (D.mic === 'ok' && (D.cam === 'ok' || D.cam === 'none' || D.cam === 'na')) {
    const noCam = D.cam !== 'ok',
      notiOk = D.noti === 'ok';
    const key = noCam ? 'dReadyNoCam' : notiOk ? 'dReady' : 'dReadyMc';
    const tail =
      notiOk || D.noti === 'na'
        ? ''
        : D.noti === 'block'
          ? `<span class="mq-dev-sub text-13 text-mute">${H('dNotiBlk')}</span>`
          : `<button type="button" class="mq-dev-a [background:none] [border:0] p-0 text-blu underline cursor-pointer [font:inherit]" ${act('noti')}>${H('dNotiBtn')}</button>`;
    return `<div class="mq-dev ok"${tour} role="status">${ic('check')}<span>${H(key)}</span>${tail}</div>`;
  }
  return `<div class="mq-dev"${tour}>${ic('mic')}<span>${H(o.need || 'dNeed')}</span><button type="button" class="btn btn-sm b-o" ${act('allow')}>${H('dAllow')}</button></div>`;
};
export const devHelp = () => (/iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'dHelpIos' : /Android/i.test(navigator.userAgent) ? 'dHelpAnd' : 'dHelpPc');
setTimeout(devPeek, 0);
Object.assign(A.mq, { dev: () => DEV, devCheck, devNoti, devHelp, devPeek, devBox });
