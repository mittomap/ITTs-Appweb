import type { AppCu } from '../nen/app';
import type { CauHinh, CauHoi, Luot, Mq, NguCanh, Phong, Tep } from '../hoi-mentor/kieu';

/* Kiểu của hàng chờ Hỏi Mentor. Phần trang học viên đọc tới nằm ở ../hoi-mentor/kieu.ts; ở đây thêm những trường chỉ hàng chờ, Cổng Mentor và trang quản trị dùng */
export type { NguCanh, Tep };
export type TaiLieu = { t?: string; u: string };
export type HoSoHoc = Record<string, any>;

/* Một lượt xếp hàng */
export type LuotCho = Omit<Luot, 'text' | 'lost' | 'status'> & {
  status: Luot['status'];
  text: string;
  sid?: string; /* mã học viên do máy chủ băm */
  code?: string;
  kind?: string;
  fake?: boolean; /* học viên mẫu */
  demo?: boolean;
  prof?: HoSoHoc | null;
  lost?: boolean | number;
  run?: number; /* đồng hồ lượt đang chạy */
  tick?: number; /* máy chủ cộng used lần cuối */
  ackAt?: number; /* học viên đang mở Zoom */
  sGone?: number;
  _rx?: number; /* giờ máy này nhận phản hồi */
  _tk?: number;
  _opt?: number;
  note?: string;
  rate?: number;
  tags?: string[] | string;
  backs?: number;
  /* câu hỏi gộp từ hàng chờ sang tin nhắn */
  from?: string;
};
export type BoSung = { text: string; files?: Tep[]; at: number };
export type CauThem = {
  text: string;
  files?: Tep[];
  at: number;
  trial?: boolean;
  answer?: string;
  ansBy?: string;
  ansAt?: number;
  editedAt?: number;
  adds?: BoSung[];
};
export type CauNhan = Omit<CauHoi, 'more' | 'adds'> & {
  sid?: string;
  name?: string;
  demo?: boolean;
  bu?: number;
  rid?: string;
  answer?: string;
  ansBy?: string;
  ansAt?: number;
  editedAt?: number;
  offAt?: number;
  adds?: BoSung[];
  more?: CauThem[];
};
export type CongBu = { id?: string; entry?: string; me?: boolean; name?: string; n?: number; why?: string; by?: string; at: number };
export type NguoiTruc = { at: number; by: string; cid: string; pause?: number };
export type HangCho = {
  day: string;
  seq: number;
  list: LuotCho[];
  asks: CauNhan[];
  hist: LuotCho[];
  cred: CongBu[];
  live?: Record<string, NguoiTruc>;
  seeded?: boolean;
  fresh?: number;
};

export type Ca = { name?: string; from: string; to: string; on?: boolean };
export type PhongTruc = Phong & { name?: string; on?: boolean; slots?: Ca[] };
export type KhungCa = { slot: Ca; start: number; end: number; rooms: string[]; special?: boolean };
/* Cài đặt hàng chờ (MENTOR_ROOM trong admin) */
export type CaiDat = CauHinh & {
  api?: string;
  text?: Record<string, string>;
  slots?: Ca[];
  rooms?: PhongTruc[];
  days?: (number | string)[];
  team?: { name: string; rooms?: (string | number)[] }[];
  lastMins?: number;
  breakSecs?: number;
  maxQueue?: number;
  autoNext?: boolean;
  autoAV?: boolean;
  speak?: boolean;
  freeAsks?: number;
  validMonths?: number;
  zoomVer?: string;
  zoomTrim?: boolean;
  zoomW?: number;
  zoomH?: number;
  turnSound?: string;
  lastSound?: string;
  hvVoice?: string;
  ringSecs?: number;
};

/* Gói tin máy chủ trả về (mentor.gs, next/lib/may-chu/mentor.ts) */
export type TraLoi = {
  ok?: boolean;
  error?: string;
  now?: number;
  state?: Partial<HangCho>;
  rooms?: Record<string, { topic?: string }>;
  ready?: string[];
  live?: string[];
  liveBy?: Record<string, { by?: string; cid?: string; pause?: number; fix?: boolean }>;
  lj?: { ok?: boolean; was?: boolean };
  room?: string;
  open?: boolean;
  ban?: number;
  zoom?: any;
  zoomReady?: boolean;
  key?: boolean;
  tok?: string;
  _t0?: number;
  [k: string]: any;
};
/* Bản hàng chờ mới nhất lấy từ máy chủ */
export type MayChu = {
  state?: HangCho;
  rooms?: TraLoi['rooms'];
  ready?: string[];
  live?: string[];
  liveBy?: TraLoi['liveBy'];
  lj?: TraLoi['lj'];
  open?: boolean;
  ban?: number;
  zoom?: boolean;
  tok?: string;
  net?: boolean;
  err?: string;
  busy?: number;
  want?: boolean;
  at?: number;
  at0?: number;
  lastPoll?: number;
  rtt?: number;
  rttAt?: number;
  skew?: number;
};
/* Câu hỏi gửi đi khi xếp hàng hoặc nhắn */
export type CauGui = {
  skill?: string;
  text: string;
  files?: Tep[];
  ctx?: NguCanh | null;
  want?: string;
  trial?: boolean;
  from?: string;
  rid?: string;
  back?: [string, string];
};
/* Mở hộp Hỏi Mentor câu này từ đâu: chỗ học, câu, đáp án học viên chọn, đáp án đúng, các phương án */
export type HoiTu = {
  title?: string;
  where?: string;
  q?: string;
  mine?: string;
  right?: string;
  opts?: unknown[];
  key?: unknown;
  link?: string;
  skill?: string;
  part?: string;
};
export type VeZoom = { signature?: string; code?: string; sdkKey?: string; meetingNumber?: string; password?: string; zak?: string };
export type NguoiZoom = { id: number; name: string; hold: boolean; muted: boolean; host: boolean };
/* Mic, camera, thông báo: ok đã cho phép, block bị chặn, none không có thiết bị, na không hỗ trợ, trống là chưa kiểm */
export type ThietBi = { mic: string; cam: string; noti: string };

/* Phần của window.App mà hàng chờ gọi tới. Mọi hàm đều có thể chưa nạp (trang quản trị, Cổng Mentor nạp ít file hơn) nên chỗ gọi phải kiểm trước */
type Bo =
  | 'mq'
  | 'hoiMentor'
  | 'mentorAsk'
  | 'store'
  | 'mentor'
  | 'tk'
  | 'MENTOR_ROOM'
  | 'icon'
  | 'toast'
  | 'busyBtn'
  | 'weakTypes'
  | 'QTYPES'
  | 'url'
  | 'auth'
  | 'dialog'
  | 'rule'
  | 'RULES'
  | 'GOAL'
  | 'courseOfSession'
  | 'cam'
  | 'findSession'
  | 'sessionsOf'
  | 'esc'
  | 'loginDlg'
  | 'startMentor'
  | 'showShop'
  | 'targetField'
  | 'passOdds'
  | 'loc'
  | 'ordAdmin'
  | 'allQs';
export type AppMentor = Omit<AppCu, Bo> & {
  mq: MqDay;
  mqCfg?: () => CaiDat;
  MENTOR_ROOM?: CaiDat;
  MQ_TEXT?: [string, string, string][];
  RULES?: Record<string, unknown>;
  rule?: (k: string) => unknown;
  GOAL?: { paceOptions?: string[][] };
  QTYPES?: Record<string, { name?: string }>;
  auth?: { guest?: boolean; trial?: boolean; tryAi?: string };
  tk?: { kem?: () => Record<string, string | number> | null };
  store?: { streak?: any; get(): any; save(): void; lesson(id: string): any };
  mentor?: () => { unl?: string; uLeft: number; left: number; paidLeft: number; gLeft: number; pend: number; nextExp?: number };
  mentorGoi(k?: string): string;
  icon: Record<string, (n?: number) => string>;
  url: Record<string, (...a: any[]) => string>;
  esc(s: unknown): string;
  cam?: (k: string, n: number) => string;
  ngat: { bo(s: string | null): string };
  toast(t: string, o?: string | { type?: string; long?: boolean; sticky?: boolean; fixed?: boolean; key?: string; action?: { label: string; fn(): void } }): void;
  busyBtn?: <T>(p: Promise<T>) => Promise<T>;
  dialog(o: Record<string, any>): Promise<any>;
  adminMode?: () => boolean;
  loginDlg(k: string): void;
  startMentor(yen?: boolean): Promise<unknown>;
  showShop(k: string): void;
  findSession?: (id: string) => { id: string; no: number; title: string } | null | undefined;
  sessionsOf?: (id?: string) => any[];
  courseOfSession(id: string): string;
  targetField?: (ky?: string) => any;
  passOdds?: () => { pct?: number; tg?: string; wait?: number } | null;
  weakTypes?: () => { t: string; r: number; n: number; a: number; ok?: boolean }[];
  mhwList?: () => any[];
  mhwSync?: (L: LuotCho[], f: (h: { t: string }, x: LuotCho) => void) => void;
  _mqConsentL?: number;
  mentorAsk?: (x?: HoiTu) => Promise<unknown>;
  hoiMentor: any;
  loc: { hash: string; clean?: boolean; root?: string; replace(k: string): void };
  /* Chỉ có ở trang quản trị, Cổng Mentor */
  ordAdmin?: any;
  allQs?: () => any[];
  dayKey(d: Date): string;
  CONTENT_PUBLISHED?: Record<string, any>;
  qtrMentor?: unknown;
};
/* Mọi thứ A.mq có: phần trang học viên dùng (Mq) và phần của Cổng Mentor, trang quản trị, gắn dần khi nạp */
export type MqDay = Record<string, any> & Pick<Mq, 'KEY' | 'tx' | 'noQ' | 'consent'>;

declare global {
  interface Window {
    ITTS_ADMIN?: boolean;
    ITTS_PORTAL?: string;
    ITTS_APP_URL?: string;
    ZoomMtgEmbedded?: any;
    webkitAudioContext?: typeof AudioContext;
    __mqPatched?: number;
  }
}
