import { A } from '../nen/app';
import { Q, T, phongCua } from './chung';
import type { LoiZoom, Luot } from './kieu';

/* Phòng Zoom thật nhúng trong trang. Khung Zoom (khung) là một thẻ ngoài React, sống qua mọi lần vẽ lại và cả khi rời trang rồi quay lại: KhungZoom ở TrongPhong.tsx chỉ gắn nó vào chỗ.
   Không bao giờ mở link Zoom hay app Zoom ngoài: học viên không thấy ID, mật mã, link phòng */
export const Z = {
  trong: false /* đang mở khung Zoom */,
  dangMo: false /* đã bấm Vào phòng, đang xin vé */,
  noi: false /* Zoom đang kết nối, chưa thấy hình */,
  choDuyet: false /* đang ở phòng chờ Zoom, Mentor chưa cho vào */,
  loi: '' /* '-' là lỗi không có mã */,
  khung: null as HTMLElement | null,
};
let henDuyet = 0,
  henHinh = 0,
  henGiu = 0;
const ve = () => A.rerenderView();
const nhoLuot = (id: string) => {
  try {
    if (id) sessionStorage.setItem('itts-mq-auto', id);
    else sessionStorage.removeItem('itts-mq-auto');
  } catch (x) {
    /* bỏ qua */
  }
};
export const luotDangNho = () => {
  try {
    return sessionStorage.getItem('itts-mq-auto') || '';
  } catch (x) {
    return '';
  }
};
export function dongZoom() {
  nhoLuot('');
  Q.engage('');
  Object.assign(Z, { trong: false, khung: null, choDuyet: false, noi: false });
  clearInterval(henDuyet);
  clearInterval(henHinh);
  clearInterval(henGiu);
}
const baoLoi = () => A.toast(T('tZoomLink'), { type: 'err', long: true, key: 'mq-zoom' });
const maLoi = (z: LoiZoom) => (z.code ? T('tZoomCode', { code: z.code }) : '-');

/* Vào Zoom xong mà còn ở phòng chờ: chưa tính lượt, chưa đếm giờ; báo máy chủ giữ lượt mời mỗi 8 giây (thưa hơn thì máy chủ tính gọi lại rồi lỡ lượt).
   Zoom báo đã được cho vào thì mới bắt đầu lượt */
function choDuocVao(id: string) {
  clearInterval(henDuyet);
  let n = 0;
  const xem = () => {
    if (!Q.zoom.on()) return clearInterval(henDuyet);
    const u = Q.zoom.me(),
      cho = !u || !!(u.isHold || u.bHold);
    if (!cho || (!u && n > 15)) {
      clearInterval(henDuyet);
      const truoc = Z.choDuyet;
      Z.choDuyet = false;
      Q.enter(id);
      if (truoc || n === 0) ve();
      return;
    }
    if (!Z.choDuyet) {
      Z.choDuyet = true;
      ve();
    }
    if (n % 8 === 0) Q.hold(id);
    n++;
  };
  xem();
  if (Z.choDuyet) henDuyet = window.setInterval(xem, 1000);
}

/* Mọi máy (cả điện thoại) đều vào Zoom nhúng trong trang. Lỗi thì báo trong trang kèm nút Thử lại, lượt vẫn giữ */
export function vaoZoom(e: Luot) {
  Z.dangMo = true;
  Z.loi = '';
  Q.engage(e.id);
  nhoLuot(e.id);
  ve();
  const hong = (z: LoiZoom) => {
    dongZoom();
    Q.zoom.leave();
    Z.loi = maLoi(z);
    baoLoi();
    ve();
  };
  Q.ticket(e.id)
    .then((t) => {
      Z.dangMo = false;
      if (!t || !t.signature) {
        Q.engage('');
        A.toast(T('tNoZoom'), { type: 'err', long: true, key: 'mq-zoom' });
        ve();
        return;
      }
      const khung = document.createElement('div');
      khung.className = 'mq-zhost';
      khung.setAttribute('data-keep', '');
      Object.assign(Z, { trong: true, noi: true, khung });
      ve();
      /* Đang kết nối: chưa báo có mặt (đồng hồ lượt chưa chạy), báo máy chủ giữ lượt mời mỗi 8 giây để lượt không bị tính là lỡ trong lúc Zoom còn đang nối.
         Zoom treo khoảng 90 giây, không vào mà cũng không báo lỗi: báo để bấm lại, không giữ Mentor chờ mãi */
      clearInterval(henGiu);
      let lan = 0;
      henGiu = window.setInterval(() => {
        if (!Z.noi) clearInterval(henGiu);
        else if (++lan > 11) hong({});
        else Q.hold(e.id);
      }, 8000);
      const xong = () => {
          const x = Q.mine(Q.read());
          if (x && x.status === 'in') Q.end(x.id, 'self');
          dongZoom();
          ve();
        },
        L = Q.liveBy(e.room);
      Q.zoom
        .join(khung, t, Q.meName() + (t.code ? ' (' + t.code + ')' : ''), xong, { img: phongCua(e.room).img || '', mentor: (L && L.by) || '' })
        .then(() => {
          /* đã thôi vào mà Zoom nối xong muộn: rời ra, không ở trong phòng mà không ai biết */
          if (Z.khung !== khung) {
            if (!Z.khung) Q.zoom.leave();
            return;
          }
          const vaoRoi = () => {
            clearInterval(henHinh);
            clearInterval(henGiu);
            Z.noi = false;
            ve();
            choDuocVao(e.id);
          };
          /* Zoom báo đã vào nhưng phải thấy khung hình thật trong trang (tối đa 10 giây) mới tính là vào phòng, mới chạy đồng hồ.
             Đang ở phòng chờ Zoom thì chưa có khung hình là đúng, không tính là lỗi */
          let n = 0;
          clearInterval(henHinh);
          const xem = () => {
            if (Z.khung !== khung) return clearInterval(henHinh);
            const u = Q.zoom.me();
            if ((u && (u.isHold || u.bHold)) || Q.zoom.shown(khung)) return vaoRoi();
            if (++n > 20) {
              clearInterval(henHinh);
              const z = { code: T('zNoVid'), reason: 'no video frame', kind: 'video', at: Date.now() };
              try {
                localStorage.setItem('itts-mq-zerr', JSON.stringify(z));
                console.warn('[Hỏi Mentor] Khung gọi video không hiện', z);
              } catch (x) {
                /* bỏ qua */
              }
              hong(z);
            }
          };
          xem();
          if (Z.noi) henHinh = window.setInterval(xem, 500);
        })
        .catch((err: unknown) => {
          const z = Q.zoom.why(err);
          dongZoom();
          Q.zoom.leave();
          /* Phòng Zoom chưa bắt đầu: giữ lượt để bấm Vào phòng lại khi Mentor mở phòng */
          if (z.kind === 'notStarted') A.toast(T('tZoomWait'), { type: 'warn', long: true, key: 'mq-zoom' });
          else {
            Z.loi = z.kind === 'video' ? T('zNoVid') : maLoi(z);
            baoLoi();
          }
          ve();
        });
    })
    .catch(() => {
      Z.dangMo = false;
      Z.loi = '-';
      Q.engage('');
      ve();
    });
}
