import { A } from '../gio';
import { S, K } from './trang-thai';
import { mqZkSync, mqClock } from './phong';

export function mqPresSig() {
  const d = A.mq.read(false);
  return JSON.stringify([
    S.mqZ.st === 'on' ? A.mq.zoom.people().map((u: any) => u.id + (u.hold ? 'h' : '')) : S.mqZ.st,
    d.list.filter((e: any) => e.status === 'in' || e.status === 'call').map((e: any) => e.id + e.status),
  ]);
}
/* Dấu để biết khi nào vẽ lại: phải có MỌI trường máy chủ mà thanh lượt đọc (run, pz, sGone của lượt đang trong phòng). Thiếu run/pz thì học viên vào lại mà thanh Mentor vẫn kẹt "chưa ở trong phòng, đồng hồ dừng" (bộ kiểm mentor-e2e bắt được 17/12/2026) */
export function mqSigNow() {
  const N = A.mq.net(),
    d = A.mq.read(false);
  return JSON.stringify([
    A.mq
      .liveNow()
      .map((id: string) => {
        const L = A.mq.liveBy(id) || {};
        return id + (L.by || '') + (L.pause || '');
      })
      .join(),
    d.list.map(
      (e: any) =>
        e.id +
        e.status +
        e.calls +
        (e.want || '') +
        (e.zc || '') +
        (e.noteAt || '') +
        (e.status === 'call' ? ':' + e.callAt + (+e.ackAt > 0 ? 'a' : '') : '') +
        (e.status === 'in' ? ':' + (e.run ? 1 : 0) + (e.pz || '') + (+e.sGone ? 'g' : '') : ''),
    ),
    (d.hist || []).map((e: any) => e.noteAt || 0).join(),
    d.asks.map((a: any) => a.status + (a.more || []).length + (a.adds || []).length),
    (d.cred || []).length,
    (d.hist || []).length,
    A.mq.nowSlot() ? 1 : 0,
    A.mq.srv(),
    S.mqZ.st === 'on' ? JSON.stringify(A.mq.zoom.people()) : S.mqZ.st,
    N.net,
    N.err,
    N.zoom,
    JSON.stringify(N.rooms || {}),
  ]);
}

/* Chạy một lần lúc trang quản trị, Cổng Mentor mở (quan-tri.ts gọi): nhịp hẹn giờ, sự kiện của phần này */
export function batDau() {
  setInterval(() => {
    if (!A.mq) return;
    /* Đang trực mà mở trang khác của cổng / admin: vẫn gửi nhịp cho máy chủ, không thì phòng tự tắt sau 3 phút (MQ_LIVE_MS) */
    if (K.route !== 'mentorq') {
      if (A.mq.hb()) {
        A.mq.poll();
        A.mq.liveBeat();
      }
      return;
    }
    if (S.mqHostRoom && S.mqZ.st === 'on')
      mqZkSync(
        S.mqHostRoom,
        A.mq.read(false).list.find((e: any) => e.room === S.mqHostRoom && ['in', 'call'].includes(e.status)),
      );
    A.mq.poll();
    A.mq.liveBeat();
    const sg = mqSigNow();
    const typing = document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName);
    /* Đang gõ ghi chú: vẫn vẽ lại khi người trong Zoom / trạng thái lượt đổi (học viên vào lại, rời phòng). Trước đây chờ gõ xong nên trang kẹt "đã rời phòng" và máy chủ không biết học viên đã vào lại (đồng hồ hai bên lệch; anh báo 17/12/2026). A.morph giữ nguyên ô đang gõ */
    const pres = mqPresSig();
    if (S.mqSig && sg !== S.mqSig && (!typing || pres !== S.mqPres) && !document.querySelector<any>('.dlg-back')) {
      S.mqSig = sg;
      S.mqPres = pres;
      K.rerender();
      return;
    }
    S.mqPres = pres;
    S.mqSig = sg;
    const now = Date.now(),
      cs = +A.mq.cfg().callSecs || 30;
    K.root.querySelectorAll<any>('[data-mqbrk]').forEach((x) => {
      const l = A.mq.breakMs() - (now - +x.dataset.mqbrk);
      if (l <= 0) {
        x.removeAttribute('data-mqbrk');
        setTimeout(K.rerender, 0);
      } else x.textContent = Math.ceil(l / 1000);
    });
    K.root.querySelectorAll<any>('[data-mqshcd]').forEach((x) => {
      x.textContent = Math.max(0, Math.ceil((+x.dataset.mqshcd - now) / 1000));
    });
    K.root.querySelectorAll<any>('[data-mqaway]').forEach((x) => {
      x.textContent = mqClock(now - +x.dataset.mqaway);
    });
    K.root.querySelectorAll<any>('[data-mqcd]').forEach((x) => {
      x.textContent = Math.max(0, Math.ceil((cs * 1000 - (now - +x.dataset.mqcd)) / 1000));
    });
    K.root.querySelectorAll<any>('[data-mqleft]').forEach((x) => {
      const e0 = A.mq.read(false).list.find((z: any) => z.id === x.dataset.mqleft);
      if (!e0 || (S.mqGoneAt && e0.id === S.mqCurId)) return;
      /* đang vắng: đồng hồ đứng, chỉ lần vẽ lại mới đổi */ const lf = A.mq.turnLeft(e0);
      x.textContent = mqClock(lf);
      const w = x.closest('.mqs-clock');
      if (w) {
        w.classList.toggle('over', lf < 0);
        w.classList.toggle('warn', lf >= 0 && lf < (+A.mq.cfg().warnMins || 1) * 6e4);
      }
    });
  }, 1000);
}
