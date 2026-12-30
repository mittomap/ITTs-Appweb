/* Phần Mentor của trang quản trị và Cổng Mentor. Đóng gói thành src/admin/mentor-qt.js, nạp ngay trước admin.js (src/thu-tu-ma.json).
   trang-thai.ts  biến chung (S) và phần mượn của admin.js (K)
   cai-dat.ts     gửi cài đặt hàng chờ lên máy chủ
   tieng.ts       chuông, câu gọi Mentor, thẻ báo
   phong.ts       mở phòng Zoom vai chủ trì, báo máy chủ ai đang trong phòng
   khung-noi.ts   khung Zoom nổi khi sang trang khác
   ghi-chu.ts     ghi chú lượt, nháp gõ dở, giao bài luyện
   cong.ts        đăng nhập Cổng Mentor, thống kê
   doi-ngu.ts     Tài khoản Mentor
   zoom-cau-hinh.ts  đổi phòng, đổi tài khoản Zoom
   ca-truc.ts     vào trực, sắp hết giờ, kết thúc ca
   nhip.ts        mỗi giây hỏi máy chủ, vẽ lại khi có đổi
   bam.ts, go.ts  việc của nút bấm, ô gõ */
import { A } from '../gio';
import { bam } from './bam';
import { khiGo, khiDoi } from './go';
import { MQ_WHY, mqCfgSync, mqFiles, mqTHint0, mqTime, batDau as batDauCaiDat } from './cai-dat';
import { MQ_BOOT, MQ_CHIME, mqAlert, mqHush, mqPlay, batDau as batDauTieng } from './tieng';
import { mqFlip, mqZAttach, mqZkSync, mqClock, mqGoneWarn, mqNm, mqZOpen } from './phong';
import { MQT, mqAnsGet, mqDkOk, mqDraft, mqLive, mqStars, mqTestLabel, mqTypeAvail, mqWeakest, batDau as batDauGhiChu } from './ghi-chu';
import { mpLoad, WD, MP_T0, canRoomP, mpInit, mpMyLive, mpRoomName, mpStatsNow, mpTok, mpTurns, vnDay, batDau as batDauCong } from './cong';
import { teamLoad, mtTokErr, portalUrl, teamLive, batDau as batDauDoiNgu } from './doi-ngu';
import { mqDock, mqDoThanh, batDau as batDauKhungNoi } from './khung-noi';
import { zoomTai } from './zoom-cau-hinh';
import { MQK, mqLS, mqShiftSeen, batDau as batDauCaTruc } from './ca-truc';
import { mqSigNow, batDau as batDauNhip } from './nhip';
import { mqSS, K, S, type BoiCanh } from './trang-thai';

const HAM = {
  mpLoad,
  WD,
  MP_T0,
  canRoomP,
  mpInit,
  mpMyLive,
  mpRoomName,
  mpStatsNow,
  mpTok,
  mpTurns,
  vnDay,
  mqFlip,
  mqZAttach,
  mqZkSync,
  mqClock,
  mqGoneWarn,
  mqNm,
  mqZOpen,
  teamLoad,
  mtTokErr,
  portalUrl,
  teamLive,
  MQK,
  mqLS,
  mqShiftSeen,
  MQT,
  mqAnsGet,
  mqDkOk,
  mqDraft,
  mqLive,
  mqStars,
  mqTestLabel,
  mqTypeAvail,
  mqWeakest,
  MQ_BOOT,
  MQ_CHIME,
  mqAlert,
  mqHush,
  mqPlay,
  MQ_WHY,
  mqCfgSync,
  mqFiles,
  mqTHint0,
  mqTime,
  mqDock,
  mqDoThanh,
  zoomTai,
  mqSigNow,
  mqSS,
};

/* admin.js gọi một lần. cau: hàm và biến cho các màn React đọc, ghi qua A.qtr */
A.qtrMentor = (boiCanh: BoiCanh) => {
  Object.defineProperties(K, Object.getOwnPropertyDescriptors(boiCanh));
  batDauCaiDat();
  batDauTieng();
  batDauGhiChu();
  batDauCong();
  batDauDoiNgu();
  batDauKhungNoi();
  batDauCaTruc();
  batDauNhip();
  const cau: PropertyDescriptorMap = Object.getOwnPropertyDescriptors(HAM),
    s: Record<string, any> = S;
  Object.keys(S).forEach((k) => (cau[k] = { get: () => s[k], set: (v) => (s[k] = v), enumerable: true, configurable: true }));
  return { ...HAM, S, bam, khiGo, khiDoi, cau };
};
