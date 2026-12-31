import { A } from '../gio';
import type { KhoiHetCa } from './ca-truc';

/* Trạng thái chung của phần Mentor ở trang quản trị và Cổng Mentor (trước 30/12/2026 là các biến let trong admin.js).
   File nào của thư mục này cũng đọc, ghi qua S; các màn React (next/man/quan-tri) đọc qua A.qtr. */

/* Mentor đang đăng nhập (ME) và từng dòng ở Tài khoản Mentor (TEAM) */
export type TaiKhoan = { id: string; name: string; on?: boolean; demo?: boolean; rooms: any[]; shifts: any[]; [k: string]: any };
/* Khung Zoom của Mentor trên máy này. st: '' chưa mở, joining đang vào, on đang mở */
export type PhongZoom = { st: string; el?: HTMLElement; host?: boolean; ok?: boolean; auto?: boolean; err?: string; why?: string; wr?: string };

/* Phần của admin.js mà Mentor cần. admin.js đưa vào một lần lúc mở (quan-tri.ts), đọc trễ vì route, thanh menu đổi liên tục */
export type BoiCanh = {
  W: any; /* bản nội dung đang sửa ở admin; W.MENTOR_ROOM là cài đặt phòng Mentor */
  readonly route: string;
  root: HTMLElement;
  render(): void;
  rerender(): void;
  navRedraw(): void;
  mpNavN(): { n: number; t: any };
  secHref(id: string, sub?: string): string;
  log(viec: string): void;
  markDirty(): void;
  same(a: any, b: any): boolean;
  readJSON(k: string, macDinh: any): any;
};
export const K = {} as BoiCanh;
export const PORTAL = window.ITTS_PORTAL === 'mentor';
export const esc = (s: any): string => A.esc(s);
/* Đã bíp vắng 30 giây / đã bấm Chờ thêm cho lượt nào: giữ qua F5 (sessionStorage), không bíp lại, khối không bung lại (QA 17/12/2026) */
export const mqSS = (k: string, v?: string) => {
  try {
    if (v === undefined) return sessionStorage.getItem('itts-mq-' + k) || '';
    if (v) sessionStorage.setItem('itts-mq-' + k, v);
    else sessionStorage.removeItem('itts-mq-' + k);
  } catch (e) {
    /* bỏ qua */
  }
  return v || '';
};

export const S = {
  mqAsk: 'new',
  /* Chọn lại học viên đã gặp hôm nay (anh chọn phương án A, 16/12/2026): mqSel = id lượt đã xong đang xem lại ('' = lượt hiện tại);
     mqNTab = thẻ đang mở của ô soạn (note Ghi chú riêng, tip Lời dặn học viên) */
  mqSel: '',
  mqNTab: 'note',
  mqQOpen: false,
  mqCredBy: (A.mq && localStorage.getItem(A.mq.BYK)) || '',
  /* ---------------- Ca trực trong Điều hành buổi: Zoom ngay trong trang (vai chủ trì khi máy chủ có app Server-to-Server OAuth), người đang trong phòng, đồng hồ lượt, mời / xong lượt / cộng bù ---------------- */
  mqHostRoom: '',
  mqZ: { st: '' } as PhongZoom,
  mqSig: '',
  mqAdm: {} as Record<string, any>,
  mqOddSeen: '',
  mqSeenW: null as any,
  /* Bíp ngắn khi có người lạ vào phòng chờ Zoom */
  /* Âm thanh gọi thầy: một AudioContext dùng chung, mở khóa bằng lần bấm Vào trực (trình duyệt chỉ cho phát tiếng sau khi người dùng bấm).
     mqSnd: '' chưa thử, 'ok' kêu được, 'block' trình duyệt đang chặn (hiện nút Bật âm thanh) */
  mqAC: null as AudioContext | null,
  mqSnd: '',
  mqOn: [] as AudioBufferSourceNode[],
  mqTieng: 0,
  mqRing: null as any,
  mqRingAt: 0,
  mqRingN: 0,
  mqRingOff: 0,
  mqAutoZ: 0,
  mqIdleAt: 0,
  /* Khối báo hết ca trong thanh ca trực (khối Ca trực gần mqGoLive tính trạng thái mỗi 5 giây) */
  mqShSt: null as KhoiHetCa | null,
  mqShIdle: 0,
  mqIdleCd: 0,
  /* Báo Mentor chắc chắn (trang có thể đang ở tab khác): chữ, bíp, nháy tiêu đề tab, thông báo trình duyệt */
  mqFlashT: 0,
  mqTitle0: '',
  mqNewT: '',
  mqNewIds: [] as string[],
  mqInSeen: null as any,
  mqOddT: {} as Record<string, number>,
  mqOkU: (() => {
    try {
      return JSON.parse(sessionStorage.getItem('itts-mq-oku') || '{}') || {};
    } catch (e) {
      return {};
    }
  })() as Record<string, any>,
  mqLastIn: null as any,
  mqPrevSt: '',
  mqGoneTm: 0,
  mqGoneWarned: mqSS('gwarn'),
  mqGoneWait: mqSS('gwait'),
  /* Trạng thái lượt hiện tại cho mentor (16/12/2026, anh hỏi): call = đang gọi, conn = học viên đã bấm Vào phòng / đang ở phòng chờ Zoom,
     in = trong phòng, left = học viên đã rời Zoom (bấm Kết thúc hoặc thoát) mà máy chủ chưa báo xong lượt. mqWasIn: lượt nào đã từng thấy trong Zoom; mqCall0: callAt lúc mới gọi */
  mqPzLast: -1,
  mqPzManual: false,
  mqCurSt: '',
  mqCurId: '',
  mqWasIn: {} as Record<string, any>,
  mqCall0: {} as Record<string, any>,
  mqLeftPoll: '',
  mqGoneAt: 0,
  mqFrz: null as any,
  mqAutoT: 0,
  /* Cấu hình Zoom ở Đang trực (zoom-cau-hinh.ts): máy chủ trả tình trạng, không bao giờ có khóa */
  ZCF: null as any,
  zcfBusy: '',
  zcfErr: '',
  zcfAt: 0,
  ME: null as TaiKhoan | null,
  MESTAT: null as any,
  MEISS: [] as any[],
  MEERR: '',
  mpBusy: false,
  mpQ: '',
  mpEdit: '',
  mpKind: '',
  mpAt: 0,
  mpSlowT: 0,
  mpFail: 0 /* mất mạng: 5 giây mới thử lại một lần. Trước đây vẽ xong lại gọi, gọi hỏng lại vẽ, vài trăm lần mỗi giây */,
  TEAMDEMO: {} as any,
  demoDirty: false,
  TEAM: null as TaiKhoan[] | null,
  teamSrc: '',
  TEAMISS: [] as any[],
  teamDirty: false,
  teamCodes: {} as Record<string, string>,
  teamBusy: false,
  teamAt: 0,
  /* Thẻ Token dùng thử: ô token + chọn tên Mentor; token trống = tắt (cổng ẩn dòng gợi ý) */

  /* Khung trang của Cổng Mentor: menu 5 trang, thẻ người dùng (tên, trạng thái, đăng xuất), thanh trên gọn */
  mpSrvSeen: '',
  mpSrvOkAt: 0,
  /* Admin › Mentor › Đang trực (16/12/2026, anh: "đã có trang mentor rồi, trang này chỉ cần 1 quyền là kick giảng viên ra không cho vào lại"):
     chỉ theo dõi các phòng; Mentor điều hành lượt, ghi chú, trả lời tin nhắn hỏi ở Cổng Mentor. Một thao tác: Mời ra và khóa
     (máy chủ act kick: đóng phòng, học viên đang gặp về đầu hàng chờ, tài khoản Mentor chuyển Tạm khóa). Giữ bảng Cộng bù vì chỉ quản trị làm */
  mqKicked: null as any,
  mqDockRaf: 0,
  mqDockH: 0,
  mqDockBar: null as HTMLElement | null,
  /* Điện thoại, bàn di: chụm hoặc mở hai ngón trên khung nổi để đổi cỡ (giữ góc phải dưới) */
  mqPinch: null as any,
  /* Ca trực (anh hỏi 18/12/2026, chuyên gia vận hành góp ý): báo trước khi hết giờ, báo lúc hết giờ, tự kết thúc ca khi hết giờ mà phòng rảnh,
     và lần mở lại sau khi máy chủ tự tắt phòng (đóng tab, máy ngủ, mất mạng quá 3 phút, MQ_LIVE_MS trong mentor.gs) thì nói rõ ca đã kết thúc.
     itts-mq-was: lần cuối thấy mình đang trực; itts-mq-autoend: ca tự kết thúc vì lý do gì. Ngưỡng sửa ở admin › Khung giờ & phòng (endWarnMins, idleEndMins) */
  mqAutoWhy: '',
  /* Bấm Kết thúc ca khi còn người chờ hoặc đang trong lượt: hỏi lại, nêu số người và họ sẽ ra sao (22/12/2026). Không còn ai cũng hỏi một câu: bấm nhầm là phòng đóng với học viên.
     mqBye: tổng kết ca vừa xong, hiện ở màn Sẵn sàng vào trực tới khi vào trực lại */
  mqBye: null as any,
  mqByeN: null as any,
  /* Báo hết ca nằm NGAY TRONG thanh ca trực của trang Điều hành (anh 18/12/2026: "mấy ai liếc lên góc đó để xem thông báo"), cùng kiểu khối vàng học viên vắng (.mqs-gone).
     Đang ở trang Điều hành: chỉ bíp (và thông báo của máy khi tab ẩn), không thẻ góc. Đang ở trang khác của cổng: thẻ góc có nút, để không lỡ */
  mqHbBoot: false,
  mqEndK: '',
  mqShSig: '',
  mqShT: null as any,
  /* Điều hành buổi: chạy luật mỗi giây (gọi lại, hết lượt), đếm giây tại chỗ; vẽ lại khi hàng chờ đổi mà người dùng không đang gõ */
  /* Dấu trạng thái trang Điều hành buổi: đổi thì vẽ lại (tính cả lúc vẽ, để kết quả hỏi máy chủ về trước khi đồng hồ chạy vẫn được vẽ) */
  mqPres: '',
};
