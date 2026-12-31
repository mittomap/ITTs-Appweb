import { A } from '../gio';
import { S, K, PORTAL } from './trang-thai';

export const mqZAttach = () =>
  setTimeout(() => {
    const s = document.getElementById('mq-zslot');
    if (s && S.mqZ.el && S.mqZ.el.parentNode !== s) s.appendChild(S.mqZ.el);
  }, 0);
/* Báo máy chủ: thầy đã vào phòng Mentor (zk: chỉ khi đó máy chủ mới gọi học viên), lượt nào đang thấy trong Zoom (zin), và danh sách có tin được không
     (zr: chủ trì + Zoom đang nối; nối lại / không chủ trì thì máy chủ không tính vắng theo Zoom). Gọi ở mỗi lần vẽ VÀ vòng 1 giây, nên hộp thoại đang mở
     (không vẽ lại) vẫn báo đúng ai còn trong phòng (QA 17/12/2026) */
export const mqZkSync = (roomId: string, cur: any) => {
  const ppl = S.mqZ.st === 'on' && S.mqZ.host ? A.mq.zoom.people() : [];
  const cm = cur ? (cur.zc && A.mq.zoom.byCode(cur.zc, ppl)) || A.mq.zoom.match(cur.name, ppl) || ppl.find((u: any) => S.mqOkU[u.id] === cur.id) || null : null;
  const cn = A.mq.zoom.conn ? A.mq.zoom.conn() : 'Connected',
    trust = S.mqZ.st === 'on' && S.mqZ.ok && S.mqZ.host && (!cn || cn === 'Connected');
  A.mq.zxSet(S.mqZ.err ? roomId : ''); /* phòng mở lỗi: học viên đang chờ thấy Mentor đang sửa phòng */
  A.mq.zkSet(S.mqZ.st === 'on' && S.mqZ.ok ? roomId : '', S.mqZ.host && cm && !cm.hold && cur ? [cur.id] : [], trust);
  return { ppl, cm };
};
export const mqGoneWarn = 30000; /* vắng bao lâu (tính từ lúc đã rời phòng) thì bật thẻ cảnh báo: bằng khoảng app học viên tự vào lại sau F5 */
export const mqNm = (s: any) => String(s || '').replace(/\s*\(\d{3,8}\)\s*$/, ''); /* tên hiển thị trong Zoom kèm mã lượt "(8641)": chữ báo Mentor bỏ mã */
/* Trang Điều hành buổi. Chưa vào ca: một màn gọn với nút Vào trực (app tự vào phòng trống theo thứ tự). Đang trực: Zoom ở đầu, dưới là thanh điều khiển (phòng, đồng hồ lượt, kết nối, nút lượt), dòng báo, Hàng chờ, ghi chú; hồ sơ học viên bên phải */
/* Mở phòng Zoom vai chủ trì ngay trong trang (bấm Mở phòng Zoom, hoặc tự mở sau khi Vào trực) */
export function mqZOpen(auto?: boolean) {
  const room = S.mqHostRoom,
    rr = A.mq.rooms().find((x: any) => x.id === room);
  S.mqZ = { st: 'joining', auto: auto === true };
  K.rerender();
  /* Kiểm mic, camera của Mentor trước (trình duyệt hỏi quyền ngay lúc bấm); mic bị chặn thì dừng và chỉ cách bật lại */
  A.mq
    .devCheck()
    .then((D: any) => (D.mic === 'block' ? null : A.mq.host(room)))
    .then((res: any) => {
      if (res === null && A.mq.dev().mic === 'block') {
        S.mqZ = { st: '', err: 'Mic đang bị chặn nên học viên không nghe được bạn. ' + A.mq.tx(A.mq.devHelp()) };
        return K.rerender();
      }
      if (!res || !res.zoom) {
        S.mqZ = {
          st: '',
          err: res && res.error && res.error !== 'key' ? res.error : res && res.error === 'key' ? (PORTAL ? 'Mã đăng nhập không còn dùng được, bạn đăng xuất rồi nhập lại nhé.' : 'Mật khẩu máy chủ vừa đổi, bạn đăng nhập lại nhé.') : 'Máy chủ chưa phản hồi.',
        };
        return K.rerender();
      }
      const el = document.createElement('div');
      el.className = 'mqh-zhost';
      el.setAttribute('data-keep', '');
      S.mqZ = { st: 'on', el, host: !!res.zoom.zak, why: res.hostWhy || '', wr: res.wr || '', auto: !!S.mqZ.auto };
      K.rerender();
      setTimeout(
        () =>
          A.mq.zoom
            .join(
              el,
              res.zoom,
              A.mq.myName(),
              () => {
                if (S.mqZ.el === el) {
                  S.mqZ = { st: '' };
                  K.rerender();
                }
              },
              { img: (rr && rr.img) || '', mentor: A.mq.myName() },
            )
            .then(() => {
              if (S.mqZ.el === el) {
                S.mqZ.ok = true;
                K.rerender();
                A.mq.poll(true);
              }
            })
            .catch((err: any) => {
              const z = A.mq.zoom.why(err);
              el.remove();
              S.mqZ = {
                st: '',
                err:
                  (z.kind === 'notStarted'
                    ? 'Máy chủ chưa vào được vai chủ trì, báo quản trị kiểm tra khóa Zoom API.'
                    : z.kind === 'load'
                      ? 'Máy này chưa tải được Zoom. Bạn kiểm tra mạng, tắt tiện ích chặn quảng cáo rồi bấm Thử lại.'
                      : z.kind === 'sig'
                        ? 'Zoom không nhận khóa của phòng. Bạn báo quản trị kiểm tra khóa Zoom.'
                        : 'Zoom chưa mở được phòng. Bạn bấm Thử lại, vẫn lỗi thì báo sự cố.') + (z.code && z.kind !== 'load' ? ' (mã ' + z.code + ')' : ''),
              };
              K.rerender();
            }),
        60,
      );
    });
}
/* Cột phải Điều hành buổi đổi thứ tự thẻ (Hàng chờ lên đầu khi có người, Hôm nay xuống cuối; anh 17/12/2026): thẻ trượt về chỗ mới thay vì nhảy (FLIP),
     thẻ mới hiện dần. Đo theo data-tour-at vì A.morph giữ nút theo vị trí. Người dùng chọn giảm chuyển động thì đổi chỗ ngay */
export const mqFlip = (fn: any) => {
  const Q = () => [...document.querySelectorAll<any>('.mqs-side > section[data-tour-at]')],
    R0: Record<string, number> = {},
    K0 = new Map<any, string>();
  Q().forEach((x) => {
    R0[x.dataset.tourAt] = x.getBoundingClientRect().top;
    K0.set(x, x.dataset.tourAt);
  });
  fn();
  /* A.morph giữ nút theo vị trí: thẻ ở chỗ cũ đổi sang thẻ khác thì danh sách bên trong về đầu, không mang vị trí cuộn của thẻ trước */
  Q().forEach((x) => {
    if (K0.has(x) && K0.get(x) !== x.dataset.tourAt)
      x.querySelectorAll('.mqs-today').forEach((u: any) => {
        u.scrollTop = 0;
      });
  });
  if (!Object.keys(R0).length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  Q().forEach((x) => {
    if (!x.animate) return;
    const t0 = R0[x.dataset.tourAt],
      t1 = x.getBoundingClientRect().top;
    try {
      if (t0 == null)
        x.animate(
          [
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 260, easing: 'ease-out' },
        );
      else if (Math.abs(t0 - t1) > 2)
        x.animate([{ transform: `translateY(${t0 - t1}px)` }, { transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,.7,.2,1)' });
    } catch (e) {
      /* bỏ qua */
    }
  });
};
/* Đồng hồ lượt mm:ss (âm = quá giờ) */
export const mqClock = (ms: number) => {
  const s = ms >= 0 ? Math.ceil(ms / 1000) : Math.floor(-ms / 1000);
  /* làm tròn lên như đồng hồ học viên (mmss): hai bên cùng một số */ return (ms < 0 ? '+' : '') + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};
