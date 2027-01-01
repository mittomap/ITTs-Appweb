import type { Cau, DemPhan, KhongCham, LamBuoi, LamPhan, PhanHoc } from '../bai-hoc/kieu';
import type { HopHoi, Mq } from '../hoi-mentor/kieu';
import type { CachTra, ChienDich, Don, DonCho, DonDo, Dong, DonXong, Goi, MayDon, MucGio } from '../mua/kieu';
import type { BaiKiemTra, CauHinh, CauKiemTra, DauKetQua, DeKiemTra, HetHan, KetQua, KhaNang, LoiKetQua, LoiKhuyen, LuaChon, NhuCauThang, The } from '../tu-van/kieu';

/* Phần tính toán dùng chung (dữ liệu bài, tài khoản, giá, lưu tiến độ, đọc to...) vẫn nằm ở src/js, gắn vào window.App. Màn React chỉ đọc và gọi, không chép công thức sang đây.
   Khai kiểu những gì các màn đã chuyển dùng tới; chuyển thêm màn nào thì khai thêm. */
export type DanhHieuST = { id: string; title: string; desc?: string; pic?: string; color?: string };
export type ViecGiao = { id: string; name: string };
/* Một dòng ở trang Tài liệu và bài thầy giao: x = bài đã nộp, st = [mã trạng thái, màu, chữ] */
export type DongGiao = { c: KhoaHoc; S: Bai; t: ViecGiao; x?: { gat?: number; sc?: number; max?: number }; st?: string[] };
export type ChuTu = { w: string; m: string; ex: string; sno?: number; stitle?: string; sid?: string; topic?: string; img?: string };
export type BaiChep = { id: string; lv: 'short' | 'para' | 'essay'; title: string; sub: string; text: string };
/* Topic từ vựng, bài nghe chép: kho lấy từ OLMS (scripts/olms/kho.js). img: địa chỉ ảnh, hoặc emoji khi thêm tay trong admin */
export type Topic = { id: string; name: string; level: string; img: string; src?: string; words: string[][] };
export type BaiNghe = { id: string; title: string; nhom: 'talk' | 'story'; canh: string; img: string; src?: string; s: string[][] };
/* Bài nghe chép đang làm dở: i câu đang mở; a[câu] = [chữ đã gõ, các từ đã mở xem, đã kiểm tra chưa] */
export type ChepDo = { i: number; g: number; at: number; a: [string, number[], number, (readonly [number, number])?][] };
export type MaModule = 'vocab' | 'type' | 'dict' | 'pic' | 'shadow' | 'phrase';
export type Module = {
  id: MaModule;
  name: string;
  unit?: string;
  href: string;
  price: number;
  trial: number;
  desc: string;
  color: string;
  tint: string;
  tips?: string[];
  menu?: boolean; /* có mục riêng dưới Module khác ở menu trái (admin) */
};
export type LuotChep = { acc: number; secs: number; hints: number; at: number };
export type KhoaHoc = {
  id: string;
  exam: string;
  owned?: boolean;
  target?: string;
  short?: string;
  fit?: string;
  targetName: string;
  band: string;
  sessions: number;
  hours?: number; /* tổng giờ cả chặng */
  mins?: number;
  altOf?: string; /* bản học nhanh của chặng nào */
  draft?: boolean;
};
/* Trang giới thiệu một chặng (admin): COURSE_INFO; lộ trình bài: SYLLABUS */
export type GioiThieu = {
  from?: string;
  to?: string;
  who?: string;
  fit?: string;
  focus?: string[];
  can?: string[];
  checks?: [string, string][];
  next?: string;
  booksHead?: string;
  books?: string;
};
export type DongLoTrinh = [string | number, string, string, string];
export type GoiCo = { cid?: string; left: number; end?: number; wait?: boolean; bundle?: string };
/* Tài trợ thành viên: tính toán, gọi máy chủ ở src/js/afi.js; kiểu của một suất ở man/tai-tro/may.ts */
export type SuatDaMo = { cids: string[]; pct: number; months: number; how: Record<string, string>; at: number; off?: number; paid?: number };
export type DonViKhoa = { id: string; cid: string; cids: string[]; name: string; sub: string; ex?: string };
export type TaiTroCu = {
  cfg(): { on?: boolean };
  tx(k: string, v?: Record<string, string | number>): string;
  codeOf(ma: string): string;
  show(ma: string): string;
  isTok(ma: string): boolean;
  link(ma?: string): string;
  leadLink(): string;
  addTx(L: unknown): string;
  coBuoi(L: unknown): boolean;
  units(g: { cids: string[]; pct: number }): DonViKhoa[];
  orNames(g: unknown): string;
  dmy(t?: number): string;
  dev(): string;
  fullPrice(thang: number, ky: string): number;
  payPrice(thang: number, ky: string, giam: number): number;
  steps(ten: string, L: { t: string; done: boolean; go?: string }[]): string;
  send(viec: string, x: Record<string, unknown>): Promise<{ ok?: boolean; error?: string; g?: unknown }>;
  activate(ma: string, sdt: string, khoa: string, mk?: string): Promise<{ ok?: boolean; error?: string; g?: unknown }>;
  apply(g: unknown): void;
  mine(): Record<string, SuatDaMo>;
  wait(g: unknown): void;
  unwait(ma: string): void;
  dropOrder(cids: string[]): void;
  go(ma: string): void;
  takeGo(ma: string): { cid?: string } | null;
  here(): string;
  ves: Record<string, string>;
  phs: Record<string, string | undefined>;
  duoi: Record<string, string | undefined>;
  picked: Record<string, string>;
  demoDs(): { id: string; name: string }[];
  nhom?: { try: string }; /* trang trưởng nhóm: src/js/views/afi-nhom.js */
  sampleCode(noi: string): Promise<{ ok?: boolean; c?: string; error?: string }>;
};
export type HocTiep = {
  note: string;
  href: string;
  btn: string;
  c?: KhoaHoc;
  s?: Bai;
  started?: boolean;
  mine?: 1;
  renew?: string;
  small?: string;
  side?: string;
  pct?: number;
  none?: 1;
  pick?: 1;
};
/* Câu trả lời ở Tư vấn (A.goalState). tk: câu học viên đã tự chọn; gf: câu khách đã trả lời ở #/tu-van; undo: lựa chọn trước khi bấm Theo gợi ý tối ưu */
export type TraLoiTuVan = {
  exam: string;
  goal: string;
  now?: string;
  tested?: string;
  nowMode?: string;
  tOpen?: boolean;
  whenMode?: string;
  when?: number;
  whenAt?: string;
  date?: string;
  hpd?: number;
  pace?: string;
  pAsk?: string;
  paceFor?: string;
  hpdUp?: number;
  focus?: string;
  picks?: string[] | null;
  plan?: string | null;
  mq?: Record<string, number>;
  mmode?: string;
  undo?: Partial<TraLoiTuVan> | null;
  gOut?: string;
  gw?: string;
  gf?: Record<string, unknown>;
  tk?: Record<string, number>;
  nhap?: number;
  nhapK?: string;
};
type DiemMuc = [string, string, string?]; /* [mức, mô tả, tên gọi khi nói về mức đang có] */
/* Màn khách (src/js/views/guest.js): đang ở câu nào, còn thiếu câu nào */
export type TrangThaiKhach = {
  S: TraLoiTuVan;
  f: Record<string, unknown>;
  ex: string;
  GL: DiemMuc[];
  LD: DiemMuc[];
  goal: string;
  when: string | number;
  now: string;
  hpd: string | number;
  testing: boolean;
  R: KetQua | null;
  steps: string[];
  left: string[];
  done: boolean;
  step: string;
};
export type BaiKhach = { ex: string; set: number; i: number; ans: Record<number, number>; perm: number[][] };
export type Phan = { title?: string; name: string; mins?: number; them?: 1 /* phần luyện thêm */; truoc?: 1 | '1' /* nên học trước khi ít thời gian (Cấp tốc) */ };
export type Bai = { id: string; no: number; title: string; sub?: string; src?: string; focus?: [string, string][]; parts: Phan[] };
export type BaiThi = {
  id: string;
  title: string;
  skill: string;
  date: number;
  score10?: number | null;
  phan?: unknown;
  flags?: unknown;
  n?: number;
  r?: number;
  trang?: unknown;
  words?: number;
  att?: string;
};
export type HoSo = {
  name?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  examDate?: string;
  examOf?: string; /* examDate là ngày thi của kỳ nào */
  examDates?: Record<string, string>; /* ngày thi của các kỳ thi khác */
  bdTheme?: string;
  target?: string;
  examRes?: { d?: string; r: 'ok' | 'no' };
  goals?: Record<string, { v: string; by: string } | undefined>;
};
export type CauSai = { S: Bai; st: string; k: string; p: { name: string } };
/* Một đăng ký thi (src/js/views/examreg.js, máy chủ thi.gs) */
export type ThongTin = Record<string, string>;
export type DangKy = {
  id: string;
  exam: string;
  test: string;
  level: string;
  month: string;
  weeks: number[];
  city: string;
  need: string;
  note: string;
  info: ThongTin;
  status: string;
  date?: string;
  time?: string;
  place?: string;
  fee?: string;
  sbd?: string;
  score?: string;
  msg?: string;
  ok?: number;
  upd?: number;
  at?: number;
  srv?: number;
  hist?: { s: string; at: number; note?: string }[];
};
export type NhapThi = DangKy & { any: boolean; agree?: boolean };
export type TraLoi = { ok: boolean; error?: string; o?: DangKy };
export type KyThi = { exam: string; desc?: string; levels?: string[]; tests?: string[]; lead?: number };
export interface Thi {
  ST: Record<string, { id: string; name: string; tone: string; desc: string }>;
  MAIN: string[];
  OPEN: string[];
  DK0: string;
  cfg(): { cities?: string[]; idPlaces?: string[] };
  exams(): KyThi[];
  exCfg(ky: string): KyThi;
  days(d: string): number;
  today(): string;
  months(): string[];
  wOpen(m: string): number[];
  wDay(m: string, w: number): string;
  wText(m: string, w: number): string;
  mText(m: string): string;
  want(r: DangKy, short?: boolean): string;
  soon(r: Partial<DangKy>): boolean;
  qua(r: DangKy): boolean;
  testOf(r: DangKy): string;
  mask(v?: string): string;
  latin(v?: string): string;
  dmy(d?: string): string;
  nhan(k: string): string;
  thu(): boolean; /* dùng thử: chỉ nằm trên máy */
  mau(): boolean; /* tài khoản mẫu */
  send(act: string, p: Record<string, unknown>): Promise<TraLoi>;
  keep(o: DangKy): boolean;
  pull(gap: number, lai?: boolean): void;
  draftOf(k: string): { F: NhapThi; step?: number } | null;
  zalo(r: DangKy): void;
}
export type DuLieu = {
  lastLesson?: string; /* bài mở gần nhất */
  lsRank?: Record<string, string>; /* danh hiệu cuối phần đã nhận → phần đã nhận */
  mentor?: { day?: string }; /* ngày đã trừ lượt Mentor gần nhất */
  orders?: DonXong[];
  gExam?: string; /* kỳ thi khách chọn */
  profile: HoSo;
  tests: BaiThi[];
  lessons?: Record<string, unknown>;
  modules?: Record<string, unknown>;
  unlockAll?: unknown;
  picBest?: Record<string, number>;
  shadowBest?: Record<string, number>;
  phraseBest?: Record<string, number>;
  vocab?: Record<string, 1>;
  notebook?: Record<string, string>;
  pvocab?: Record<string, [string, string]>; /* từ đã lưu từ bài đọc */
  mix?: Record<string, unknown>; /* bài làm đề Tổng hợp */
  copyBest?: Record<string, { acc: number; secs: number }>;
  copyHist?: Record<string, LuotChep[]>;
  chepDo?: Record<string, ChepDo>;
};
/* Lộ trình đến ngày thi: phần tính ở src/js/views/plan.js (A.loTrinh) */
export type Viec = { key: string; kind: string; ic: string; title: string; mins: number; href: string; note?: string; manual?: boolean };
export type NhapLoTrinh = { mins?: number; wd?: number[]; goi?: 1; [ngay: `examDate:${string}`]: string; [target: `target:${string}`]: string };
export type DongKy = { ex: string; dang: boolean; ngay: string; goal: string; opts: string[] };
export type NgayHoc = { d: Date; rest: boolean; phut: number; L: Viec[] };
/* ma: mã chặng, hoặc de (luyện đề), thi (thi thử), on (ôn tập). tu: số thứ tự của ngày đầu khúc */
export type KhucLoTrinh = { ma: string; chang: string; tu: number; xong: boolean; ngay: NgayHoc[] };
export type DuongLoTrinh = { qua: Date[]; khuc: KhucLoTrinh[] };
export type TongQuanLoTrinh = {
  T: Viec[];
  exam: Date;
  st: string;
  sesOver: number;
  ex0: string;
  tight: boolean;
  thieuGioDe: boolean;
  conBai: number;
  conDe: number;
  sapMo: number;
  hoiChang: boolean;
  doiChang: boolean;
  up: number;
  upDu: boolean;
  nhieuNhat: number;
  themNgay: boolean;
  quaTai: string;
  thuaDe: boolean;
  hetHan: { ngay: number; n: number; cid: string } | null;
  khoaHet: string;
  nhip: { that: number; du: number } | null;
  gioBuoi: number;
  muc: string;
  ph: { ten: string; dai: number; ngay: string; note: string }[];
  nghiNay: boolean;
  ngay: NgayHoc[];
  duong: DuongLoTrinh;
  truoc: { d: Date; t: Viec | null } | null;
};
export type TienTri = {
  tg: string;
  wait?: number;
  pct: number;
  lv: number;
  tre: string;
  soBo: boolean;
  F: { k: string; name: string; note: string; v: number; share: number }[];
};
export interface LoTrinh {
  P(): { mins?: number; wd: number[] };
  viec(): Viec[];
  xong(t: Viec): boolean;
  lo(): { viec: number; nghi: number } | null;
  chuaKip(): string;
  tienTri(): TienTri | null;
  danhDau(k: string): void;
  tongQuan(): TongQuanLoTrinh;
  luu(D: NhapLoTrinh): void;
  phut(): number;
  mucPhut(): number[];
  hanTuVan(): string;
  tenThi(): string;
  DOW: string[];
  parse(k: string): Date;
  ngan(d: Date): string;
  dayDu(d: Date): string;
  gio(m: number): string;
}
/* ---------- Luyện tập, Thi thử ---------- */
/* Câu hỏi của đề luyện, của qt.js. Trắc nghiệm: opts, a; dạng khác có thêm khóa riêng, chỉ qt.js đọc */
export type CauDe = {
  kind?: string;
  p?: string;
  s?: string;
  ctx?: string;
  opts?: string[];
  a?: number;
  ex?: string;
  ev?: string;
  para?: number;
  audio?: string;
  pic?: string;
  img?: string;
  instr?: string;
  sample?: string;
  t?: string;
  [k: string]: unknown;
};
export type CauQT = CauDe;
export type LamQT = Record<string, unknown> & { ph?: string };
export type BaiDocDe = { title: string; text: string[]; vocab?: [string, string][] };
export type DeLuyen = {
  id: string;
  title: string;
  desc?: string;
  skill: string;
  mins: number;
  level?: string;
  exam?: string;
  course?: string;
  note?: string;
  part?: string;
  passage?: BaiDocDe;
  qs?: CauDe[];
  prompt?: string;
  min?: number;
  sample?: string;
  checks?: string[];
  outline?: string;
  stages?: { q: string; part?: string; prep?: number; lim: number; mind?: string[]; options?: string[]; follow?: string[]; sample?: string; img?: string }[];
  blocks?: DeLuyen[];
  mixOf?: DeLuyen;
  bi?: number;
  src?: string;
  free?: string;
  /* Đề trích từ đề Thi thử (src/js/de-luyen.js): _ol mã dạng, _t đề gốc, so số thứ tự trong dạng, kn kỹ năng của đề mini, _q đường dẫn từng câu trong đề gốc */
  _ol?: string;
  _t?: string;
  _q?: (string | number)[][];
  so?: number;
  kn?: string;
};
export type DongHoLam = { end: number; [k: string]: unknown };
export type DoGio = { mk?: number; [k: string]: unknown };
export type KetQuaCu = {
  pm: number;
  left: number;
  clk?: DongHoLam | null;
  picks: Record<number, unknown>;
  text?: string;
  checks?: Record<number, boolean>;
  tmr?: DoGio;
};
export type DoanNgheThi = { title: string; audio: string; qs: unknown[] };
export type DeThi = {
  id: string;
  title: string;
  theme?: string;
  level?: string;
  exam?: string;
  scale?: unknown;
  src?: string; /* 'olms': lấy từ OLMS */
  fixed?: 1; /* giữ nguyên thứ tự phương án (lời giải nhắc tới chữ A, B, C) */
  no?: number;
  secs?: { k: string; mins: number; thieu?: string; parts: { sets?: { qs?: unknown[] }[] }[] }[];
  L?: { p1: [string, ...unknown[]][]; p2: DoanNgheThi[]; p3: DoanNgheThi[] };
  R?: { title: string; text: string[] }[];
  W?: { task: string; min: number; mins: number; prompt: string; checks: string[]; sample: string }[];
  S?: NonNullable<DeLuyen['stages']>;
};
/* Một câu của đề VSTEP (A.mockItems) */
export type CauThi = {
  q: string;
  opts: string[];
  a: number;
  ex?: string;
  ev?: string;
  para?: number;
  part?: number;
  g?: string;
  audio?: string;
  script?: string;
  pass?: number;
};
/* Đề nhiều phần sau khi đánh số câu (A.mockBuild). kind: ch trắc nghiệm, mt ghép chữ cái, fl điền, qt dạng của qt.js, sf dạng tự chấm không số câu */
export type CauPhan = {
  kind: 'ch' | 'mt' | 'fl' | 'qt' | 'sf';
  n: number | string;
  m?: number;
  w?: number;
  part: number;
  q?: string;
  wq?: string;
  opts?: string[];
  a?: number | string;
  ans?: string[];
  label?: string;
  pre?: string;
  suf?: string;
  ex?: string;
  ev?: string;
  para?: number;
  audio?: string;
  g?: string;
  pic?: string;
  set?: number;
  heard?: boolean;
  script?: string;
  img?: string;
  Q?: CauQT;
};
export type BoCauHoi = { g: string; items: CauPhan[]; audio?: string; tr?: string; pic?: string; img?: string; docs?: { h?: string; text?: string[] }[] };
export type PhanDe = {
  type: string;
  title: string;
  head?: string;
  script?: string;
  note: string;
  g: string;
  audio?: string;
  text?: string | string[];
  notices?: [string, string][];
  given?: [string, string][];
  docs?: { h: string; body: string }[];
  formTitle?: string;
  prompt?: string;
  min?: number;
  checks?: string[];
  sample?: string;
  items: CauPhan[];
  list: CauPhan[];
  raw?: [string, string][];
  _sets?: BoCauHoi[];
};
export type DangLuyen = { k: string; kn: string; mini: boolean; ten: string; ta: string; phut: number; ds: DeLuyen[] };
export type PhanThi = { k: string; mins: number; thieu?: string; plays?: number; parts: PhanDe[]; qs: CauPhan[] };
type TimDoan = { para?: number; q?: string; ex?: string; ev?: string };
type DanhDau = { n: number | null; text?: string; para?: number; on?: boolean } | null;
/* Một câu trong Sổ câu sai của đề (views/wbook.js). k: khóa; st: open còn sai, fixed làm lại đúng, got đã hiểu; u: câu trả lời cũ; pr: đúng mấy ý trên mấy ý; n: số lần sai */
export type CauSo = {
  k: string;
  q: string;
  opts?: string[];
  a?: number;
  ans?: string[];
  letters?: unknown;
  ex?: string;
  u?: string | null;
  pr?: [number, number];
  au?: string | null;
  ctx?: { k: 'pp' | 'mr' | 'a2'; id: string; pass?: number; si?: number; pi?: number; set?: number } | null;
  st: 'open' | 'fixed' | 'got';
  n?: number;
  t?: number;
  src: string;
  src_t?: string;
  src_o?: number;
  o?: number;
  pt?: string;
  sk?: string;
  qn?: number;
  ty?: string;
};
export type CauNhanh = { T: DeLuyen; q: CauDe; i: number; t: string; k: string };
export type BaiMentor = { t: string; n?: number; res?: { r: number; n: number; at: number } };
/* Làm bài đọc, bài nghe (src/js/rl.js) */
export interface Rl {
  on(khoa: string, cau: number): boolean;
  veCau(wrap: Element | null): void;
  reset(K: string): void;
  set(K: string, cau: number | null, doan?: number[] | null): void;
  tab(K: string, the: 'q' | 'p'): void;
  dang(K: string): string | undefined;
  start(K: string, tab: string): void;
  cur(K: string, i: number | string): string;
  chip(list: number[] | null, doan?: string[]): string;
  doan(list: number[] | null, doan?: string[]): string;
  tabs(K: string, lam: number, tong: number, tenBai?: string, tenCau?: string): string;
  passage(o: { key: string; title?: string; paras: string[]; html?: unknown }): string;
  html(doan: string[], dau: DanhDau[]): unknown;
  asked(doan: string[], hoi: string[]): string[];
  nav(o: object[], x: { hint?: string; extra?: string }): string;
  say(o: { right: number; total: number; u?: string; skip: number; weak?: string; where?: string }): string;
  soi(ep?: boolean): void;
  nay?: string; /* câu đang đọc; đổi thì document có sự kiện rl-cau */
  dauPhan(): boolean;
  jump(khung: Element | null, i: number | string): void;
  moBai(khung: Element | null, y: number): void;
  paras(doan: string[], q: TimDoan): number[] | null;
  evText(loi: string, ex?: string, ev?: string): string;
  explain(dung: boolean, dap: string, ex?: string, trong?: boolean): string;
}
/* Nhận xét thời gian làm bài (src/js/timing.js) */
export interface Tm {
  blank(): DoGio;
  pick(t: DoGio, i: number, v: number, cu: number | undefined, giay: number): void;
  mark(t: DoGio, giay: number): void;
  mcq(t: DoGio, I: CauThi[], p: Record<number, number>, han: number, dung: number, nghe: boolean): object;
  mock(o: object): string;
  practice(T: DeLuyen, t: DoGio, picks: Record<number, unknown>, con: number, bai?: string): string;
}
/* Dạng câu thêm (src/js/qt-them.js) */
export type DangThem = { k?: string; name?: string; tone?: string; doneLabel?: string; doneMsg?: string; ownsAudio?: boolean; partial?: unknown };
/* Các dạng câu (src/js/qt.js) */
export interface Qt {
  EXT: Record<string, DangThem | undefined>;
  owns(kind: string): boolean;
  soft(q: CauQT, v: unknown): boolean; /* tự chấm, không có đúng sai */
  partial(q: CauQT, v: unknown): { right: number; total: number; skip?: number } | null;
  partOn(): boolean;
  ngan(opts?: string[]): string;
  haiThe(q: CauQT): boolean;
  exCau(q: CauQT): string;
  exText(q: CauQT): string;
  laDe(q: CauQT): boolean;
  tenGiang(q: CauQT): string;
  boHinhT(t: string): string;
  khoaBtn(a: AppCu): string;
  isUrl(t: string): boolean;
  fresh(q: CauQT): LamQT;
  khop(q: CauQT, s: unknown): boolean;
  done(q: CauQT, v: unknown): boolean;
  filled(q: CauQT, v: unknown): number;
  raw(q: CauQT, v: unknown): { r: number; n: number };
  grade(q: CauQT, v: unknown): boolean;
  body(
    q: CauQT,
    v: unknown,
    o: {
      checked: boolean;
      exam?: boolean;
      qi?: string;
      n0?: number;
      main?: boolean;
      sn?: string;
      again?: boolean;
      khoaSc?: boolean;
      loa?: (dapAn: string) => string;
      gon?: boolean;
      noTitle?: boolean;
      key?: string;
    },
  ): string;
  name(kind: string): string;
  ownsS(kind: string): boolean;
  scriptOf(q: { audio?: string; script?: string }): string;
  userText(q: CauQT, v: unknown): string;
  answerText(q: CauQT): string;
  noText(q: CauQT, v: unknown): string;
  click(q: CauQT, v: unknown, d: DOMStringMap, ve: () => void): boolean | void;
  input(q: CauQT, v: unknown, o: HTMLElement): void;
  refocus(khung: Element | null | undefined, d: DOMStringMap): void;
  stop(): void;
}
/* Tự phát câu kế của đề TOEIC (src/js/views/mock-sets.js) */
export type TuPhat = { off?: boolean; t?: unknown; left?: number; name?: string; go?: (() => void) | null; paint: () => void };
export interface MockSets {
  clear(au: TuPhat): void;
  ended(au: TuPhat, parts: PhanDe[], g: string, played: Record<string, number>, luot: number, fire: (pi: number, s: BoCauHoi) => void): void;
  context(bo: unknown): string;
  score(T: DeThi, lay: (k: string) => [number, number] | null): { l: number; r: number; lo: number; hi: number } | null;
  hinh(s: BoCauHoi): string;
  lines(tr?: string): string;
}
type OSoan = { key: string; lim: number; hints?: string[]; run?: boolean; done?: boolean };
type OHoi = { where: string; part: string; q: string; mine: string; right?: string; key?: string; opts?: string[] };
export type MeoLanDau = { id: string; name: string; text?: string; on?: boolean };
/* Trình phát video tương tác (src/js/views/tvideo.js) */
export interface TrinhVideo {
  has(q: Cau): boolean;
  busy(): boolean;
  hold(): () => void; /* dừng video, trả về hàm cho chạy tiếp */
  desc(q: Cau): string;
  mount(khung: HTMLElement, q: Cau, x: unknown, o: { title: { k: string; t: string }; save(): void; end(): void }): void;
  stop(): void;
}
export type KyNang = { name: string; icon: string; tint: string; color: string; tag?: string };
export type Man = {
  title: string;
  crumb?: [string, string];
  edit?: () => string;
  path?: () => string;
  guard?: () => string | null;
  full?: boolean;
  bare?: boolean;
  none?: boolean /* trang không tìm thấy */;
  cho?: number /* đang chờ gói: ruột là chuỗi html (sessionsload.js) */;
  html?: () => string;
  mount: (o?: HTMLElement) => void;
  unmount: () => void;
  re: () => void;
};
export type MucMenu = { href: string; ten: string; ngan: string; icon: string; mau?: string /* mục con: màu biểu tượng */; on: boolean; tour?: string; so: number; lop?: string; ma?: string /* mã nhánh: practice, modules */; con?: MucMenu[] /* nhánh mở, gập được */; mo?: boolean; trong?: boolean /* trang đang mở nằm trong nhánh */ };
export interface AppCu {
  /* Khung app (src/js/app.js) */
  LOGO: string;
  datTieuDe(t: string): void; /* tiêu đề thẻ trình duyệt; khách vào từ Google thì giữ tiêu đề RULES.seo */
  khung: (o: HTMLElement, v: Man, hash: string, moi: boolean) => void;
  mauMucQt(icon: string): string; /* như mauMuc, cho menu trang quản trị và Cổng Mentor (DISPLAY.navMauQt) */
  mauNgay(d: number): { backgroundColor: string; color: string } | undefined; /* ô ngày trong tuần đang chọn (DISPLAY.ngayMau), 0 là Chủ nhật */
  mauMuc(icon: string): string; /* màu biểu tượng mục menu (DISPLAY.navMau), '' là theo màu chữ */
  menuCua(hash: string): { trai: MucMenu[]; duoi: MucMenu[]; them: boolean };
  tryHv(ky?: string): string;
  thuGui?: () => boolean;
  thuTour?: { tt(): string };
  adminToggle?: () => string;
  store: {
    lesson(bai: string): LamBuoi;
    get(): DuLieu;
    addTest(o: Record<string, unknown>): void;
    save(): void;
    markDay(): void;
    streak(): number;
    reset(): void;
  };
  loc: { hash: string; replace(k: string): void };
  icon: Record<string, (s?: number) => string>;
  /* Màn học một bài (next/man/bai-hoc/). Cách đếm câu, kết quả từng phần: src/js/util.js, store.js */
  norm(s?: string | null): string;
  nhieuCau(q: Cau): boolean;
  gomNghe(q: Cau): boolean;
  rich(doan?: string[]): string;
  richWide(doan?: string[]): boolean;
  soMan(q: Cau, p?: PhanHoc): number;
  kemGiang(p: PhanHoc, gi: number): number;
  gopGiang(p: PhanHoc, gi: number): boolean;
  sttMan(p: PhanHoc, gi: number, si: number): number;
  qnOf(q: Cau, qn: [number, number]): [number, number];
  ptOf(dung?: boolean, pt?: [number, number]): number;
  ptSum(res: LamPhan['res'], pt: LamPhan['pt']): number;
  resPts(ps?: LamPhan): number;
  bestRes(ps?: LamPhan): LamPhan['res'];
  bestPt(ps?: LamPhan): NonNullable<LamPhan['pt']>;
  pgLeft(ps: LamPhan, gi: number): boolean;
  phanCoBai(ps?: LamPhan): boolean;
  partTally(p: PhanHoc, ps?: LamPhan, luotNay?: boolean): DemPhan;
  tallyPct(t: DemPhan): number;
  khongCham(p: PhanHoc, ps?: LamPhan, luotNay?: boolean): KhongCham;
  manXong(p: PhanHoc, ps?: LamPhan): number;
  selfMark(q: Cau): boolean;
  partType(p: PhanHoc): string;
  passPct(): number;
  sesFree(bai: string): boolean;
  lessonRank(ti: number): { title: string };
  lessonIsTest(p: PhanHoc): boolean;
  lessonIsEntry(p: PhanHoc): boolean;
  lessonTips(p: PhanHoc, q: Cau, xong: boolean): string[];
  rlTop?: () => void;
  sauDongBo?: () => boolean;
  meoHopKyNang(h: MeoLanDau | undefined, q: Cau): boolean;
  lowerCourse(khoa: string): KhoaHoc | null;
  studioSi(khoa: string, s: Bai): number;
  notesHas(s: Bai): { vocab?: unknown; grammar?: unknown };
  deBai(t: string): [string, string];
  picBad(url: string): boolean;
  theHinh?(the: string[]): string;
  sqFit(khung: Element | null, d?: number): void;
  zf?: () => number;
  /* Cỡ chữ tự chọn (co-chu.js): bề rộng màn đã trừ phần phóng, hỏi mốc màn hình theo bề rộng đó */
  rongMan(): number;
  khopMan(q: string): boolean;
  coChuBtn(cho?: 'bai' | 'de' | 'qt'): string;
  buddySay(kieu: string, hat?: number, mood?: string): string;
  buddyEvent?: (viec: string, v?: { n: number }) => void;
  HINTS?: MeoLanDau[];
  hintSay?: (ma: string[], khoa: string, phan?: string) => string;
  tourBtn?: () => string;
  tourCheck?: () => void;
  _demoSid?: string; /* link câu mẫu (soan-noi.js) */
  _demoPi?: number;
  tv?: TrinhVideo;
  views: Record<string, (...x: (string | undefined)[]) => unknown>;
  tts: {
    ok: boolean;
    play(t: string, xong?: (() => void) | null, cach?: unknown): boolean;
    stop(): void;
    giu<T extends HTMLMediaElement>(el: T): T; /* tiếng phát ngoài: stop() tắt được */
    speedBtn(cls?: string): string;
    seekHTML(file: string): string;
    failed?: boolean;
    EXAM?: unknown;
    _pos?: Record<string, number>; /* chỗ đang nghe dở của từng file */
    _a?: HTMLAudioElement | null; /* file nghe đang chạy */
  };
  url: {
    goal(ky?: string): string;
    cart(): string;
    courses(): string;
    afi(ma?: string): string;
    profile(): string;
    checkout(khoa?: string): string;
    write: (cach: string, bai?: string) => string;
    mistakes(khoa: string): string;
    lesson(bai: string, phan?: number): string;
    course(ma: string): string;
    exam(de: string, khongBamGio?: boolean): string; /* bỏ trống: bấm link thì hỏi có bấm giờ không */
    kho(ky: string): string;
    khoThi(ky: string): string;
    result(de: string): string;
    mock(de: string): string;
    practiceWrong(): string;
    mockWrong(): string;
    examRegs(): string;
    examReg(id: string): string;
    examRegNew(): string;
    examRegEdit(id: string): string;
    titles(): string;
    home(): string;
    plan(): string;
    practice(): string;
    mocks(): string;
    more(): string;
    progress(): string;
    mentor(): string;
    homework(): string;
    buddy(): string;
    buoi(khoa: string, no: number | string): string; /* bài chưa mở: chỉ có số thứ tự */
    drill(loai: string): string;
    mentorHw(khoa: string): string;
    vocab(ma?: string): string;
    notebook(): string;
    pic(ma?: string): string;
    shadow(ma?: string): string;
    phrases(ma?: string): string;
  };
  auth?: {
    sample?: boolean;
    guest?: boolean;
    trial?: boolean;
    tryAi?: string;
    tryKem?: { mt: string[]; mod: string[] };
    who?: string;
    canPass?: boolean;
    user(): { id: string; phone?: string } | null;
    removeAccount(): void;
  };
  doLuong?: { co(): boolean }; /* đo lường quảng cáo (src/js/do-luong.js): nơi này có dùng cookie không */
  UI_TEXT?: Record<string, string>;
  uiRaw(k: string): string | undefined;
  muaOn(): boolean;
  muaHoi(gio?: unknown, ke?: string[]): void;
  uiTx(k: string, v?: Record<string, string | number>): string;
  csTx(t: string): string; /* câu có link chính sách, trả HTML an toàn */
  hoanTx(): string;
  coHopDong(id: string): boolean;
  cam(mood: string, cao?: number): string;
  buddyInfo(): { color: string };
  bName(): string;
  lineText(kieu: string, hat?: number, n?: number): string;
  buddyChips(mode?: 'stage' | 'tran'): string;
  toast(t: string, o?: string | { type?: string; day?: 1; long?: boolean; key?: string }): void;
  toastClose(key: string): void;
  tieng(k: 'ok' | 'no' | 'some'): boolean;
  words(t: string): number;
  money(n: number): string;
  fmtDate(d: number | Date): string;
  pager<T>(id: string, ds: T[], o?: { per?: number; key?: string; don?: string }): { rows: T[]; html: string };
  pagerPer(): number;
  pagerLuoi(): number;
  DIFFS: [string, string][];
  diff(lv?: string): { key: string; name: string };
  diffOk(dangLoc: string, lv: string): boolean;
  /* Vẽ lại mà nút vừa bấm đứng yên trên màn hình, hàng lọc trượt lên sát thanh trên (app.js) */
  giuCho(nut: Element | null, ve: () => void): void;
  veKhung(): void;
  reroute(): void;
  account(): { items: GoiCo[]; active: unknown[]; end: number; endWait?: boolean; left: number };
  appActive(): boolean;
  startExam(): string;
  MODULES: Record<MaModule, Module>;
  modTotal(id: string): number;
  modGia(id: string): number; /* giá bán ở Bảng giá, 0: chưa có giá */
  modCo(id: string): boolean; /* người đang xem có module này không */
  modDs(): Module[]; /* mọi module, đúng thứ tự */
  modHinh(id: string): string; /* biểu tượng của module, một chỗ cho menu, thẻ, Trang chủ */
  modSo(m: Module): string; /* dòng số bài trên thẻ */
  expiryNote(): string;
  PIC_SETS: { id: string; name: string; words: [string, string, string][] }[];
  SHADOW: { id: string; name: string; lv: string; s: string[] }[];
  PHRASES: { id: string; name: string; use: string; p: [string, string, string][] }[];
  VTOPICS: Topic[];
  CHEP: BaiNghe[];
  khoSo(k: 'VTOPICS' | 'CHEP'): number;
  anhNho(u: string, w: number): string;
  vtopic(id: string): Topic | undefined;
  vocabList(): ChuTu[];
  copyTexts(): BaiChep[];
  /* Khóa, bài, tiến độ */
  COURSES: KhoaHoc[];
  MAIN_COURSE: string;
  findCourse(id?: string): KhoaHoc | undefined;
  courseName(c?: KhoaHoc): string;
  myCourse(): string;
  sessionsOf(khoa: string): Bai[];
  findSession(id: string): Bai | undefined;
  sessionStats(s: Bai): {
    done: boolean;
    started: boolean;
    pct: number;
    prog: number;
    acc: number | null;
    doneN: number;
    total: number;
    pXong: number;
    qN: number;
    qOk: number;
  };
  courseOfSession(bai: string): string;
  sessionOpen(khoa: string, bai: string): boolean;
  truocMo(s: Bai, pi: number): boolean;
  sessionUnlocked(i: number, S: Bai[]): boolean;
  nextSession(khoa: string): Bai | null;
  openSession(bai: string, het: boolean): void;
  askSkip(o: { s: string; prev: string }): Promise<string | false>;
  skipText(k: string, v: Record<string, string>): string;
  sesAt(s: Bai): number;
  soChinh(s: Bai): number;
  didSes(bai: string): boolean;
  sesOwnMins(s: Bai): number;
  sesLen(c: KhoaHoc): string;
  sesW(c: KhoaHoc): string;
  lessonMins(c: KhoaHoc): number;
  HBM(c: KhoaHoc): number;
  pass(): number;
  upcomingOf(khoa: string): { no: number; title: string; focus: string }[];
  guestTrim<T>(L: T[], mo: (s: T) => boolean): { show: T[]; more: number };
  guestMore(n: number, dv: string, attr?: string, ky?: string, trong?: boolean): string;
  guestLockLine(mua: number, ky: string): string;
  notesBtns?: (s: Bai, cls: string) => string;
  hw?: {
    onNav?: () => void; /* kết quả chấm về: mục lục màn học vẽ lại mục cuối bài */
    name(s: Bai): string;
    card(s: Bai): string;
    nav(s: Bai): { left: number; c: string; t: string } | null;
    pull(ngay?: boolean): void;
    cids(): string[];
    tasks(s: Bai): ViecGiao[];
    xem(s: Bai, t: ViecGiao): void;
    go(bai: string): void;
    tag(st: string[]): string;
    tx(k: string, v?: Record<string, string>): string;
    num(n: number): string;
  };
  /* Tài liệu, bài thầy giao của mọi buổi (views/hub.js) */
  baiGiao?(): { tasks: DongGiao[]; docs: DongGiao[] };
  sessionsFull(khoa?: string): boolean;
  sessionsWait(khoa: string): string | null;
  /* Đường bài học (duong-buoi.js) */
  rdStt(s: Bai, nay: boolean): string;
  rdTen(s: Bai | undefined, i: number, nay: boolean): string;
  rdNghi(): void;
  /* Chặng, tốc độ, mục tiêu */
  EXAMS: Record<string, { color?: string; full?: string }>;
  PATHS: Record<string, string[]>;
  COURSE_INFO: Record<string, GioiThieu>;
  SYLLABUS: Record<string, DongLoTrinh[]>;
  VSTEP_LEVELS: { level: string; band: string; note: string }[];
  GOAL: { hoursPerSession?: number; daysPerWeek?: number; classes?: { cid: string; fee?: number }[] };
  examFormat(ky: string): { skill: string; time: string; parts: string; what: string }[];
  pathOf(ky: string): string[];
  goalLegs(ky: string): { L: KhoaHoc[]; goal: string };
  goalLegWeeks(khoa: string, gio: number): number;
  goalMockWeeks?: (khoa: string, gio: number) => number;
  myHpd(): number;
  hpdCua(c: KhoaHoc): number;
  curClass(c: KhoaHoc): { lop: number; phut: number } | null;
  curStages(S: DongLoTrinh[]): { items: DongLoTrinh[]; test?: string }[];
  curCmp(khoa: string): string;
  /** Biểu tượng của một cách ở lời khuyên: lich, gio, nhip, goi, gv (goal-calc.js) */
  knIcon(k: string): string;
  curReady(c: KhoaHoc): boolean;
  stageRange(c: KhoaHoc): string;
  changTen(c: KhoaHoc): string;
  speedOf(c: KhoaHoc): string;
  phutItNhat(c: KhoaHoc): number;
  speedTx(c: KhoaHoc): string;
  tenTocDo(toc: string): string;
  paceWhy(c: KhoaHoc): string;
  gocChang<T extends KhoaHoc | undefined>(c: T): T;
  examStages(ky: string, mo?: string): KhoaHoc[];
  examCur(ky: string): KhoaHoc | null;
  tocDoCua(goc: KhoaHoc, mo?: string): { sp: string; ten: string; c: KhoaHoc | null }[];
  oChang(c: KhoaHoc, nay: boolean): string;
  oTocDo(x: { sp: string; ten: string; c: KhoaHoc | null }, o: Record<string, unknown>): string;
  coBai(c: KhoaHoc): boolean;
  dangSoan(): boolean;
  viaAlt(khoa: string): boolean;
  goiCua(khoa: string, L?: GoiCo[]): GoiCo | undefined;
  startThay(khoa: string): string;
  tocDoThay(c: KhoaHoc): { id: string; tocdo: string; n: number } | null;
  hocCho(c: KhoaHoc): { id: string; tocdo: string; n: number } | null;
  courseHasLessons(c: KhoaHoc): boolean;
  courseCover(c: KhoaHoc): string;
  courseThumb(c: KhoaHoc, co: number): string;
  escNw(s: string): string;
  esc(s: string): string;
  endTx(x: { end?: number | Date; wait?: boolean }): string;
  levelBadge(c: KhoaHoc): string;
  planned(): { cid?: string; ex?: string; dau?: string } | null;
  trialCourse(ky: string): KhoaHoc | undefined;
  focusExam(): string;
  startOf(ky: string): string;
  startWhole(ky: string): boolean;
  startValid(ky: string, khoa: string): boolean;
  startLift(ky: string, khoa: string): string;
  startGo(ky: string, khoa: string): void;
  startAskAll(): string;
  goalAsk(): { q: string; ex: string; goal: string; up?: 1; sub?: 1 } | null;
  goalState?: {
    get(): TraLoiTuVan;
    saved(): TraLoiTuVan;
    set(o: Record<string, unknown>, nguyen?: boolean): void;
    run(o: TraLoiTuVan): KetQua;
    khuyen(o: TraLoiTuVan): LoiKhuyen | null;
    ladder(ky: string): DiemMuc[];
    goals(ky: string): DiemMuc[];
    paceList(R: KetQua): The[];
    paceTx(R: KetQua, id: string): The;
    paceAsk(S: TraLoiTuVan, R: KetQua): { id: string; V: Record<string, string> } | null;
    pacePick(S: TraLoiTuVan, R: KetQua, id: string): boolean;
    paceSet(S: TraLoiTuVan, id: string): void;
    on(): boolean;
    testOn(): boolean;
  };
  tuVan?: {
    luu(S: TraLoiTuVan): void;
    tuan(S: TraLoiTuVan): number;
    dich(ky: string): string;
    kyThi(): string[];
    vaoHoSo(S: TraLoiTuVan, cau: string): void;
    chonTocDo(S: TraLoiTuVan, R: KetQua, id: string): boolean;
    datTocDo(S: TraLoiTuVan, id: string): void;
    chang(khoa: string, tu?: string): string;
    cacChang(L: { id: string }[], tu?: string): string;
    tenMuc(khoa: string): string;
    hoi(R: KetQua, chuDe: string, o?: { ask: string; end?: string }): void;
    giaThang(thang: number, ky: string, dau: string): number;
    de: {
      co(ky: string): boolean;
      bo(ky: string): DeKiemTra[];
      nay(ky: string): BaiKiemTra;
      moi(ky: string, tranh?: string): BaiKiemTra;
      cau(v: BaiKiemTra): CauKiemTra[];
      dung(v: BaiKiemTra): number;
      muc(v: BaiKiemTra): [string, string];
      luu(v: BaiKiemTra): void;
      daDung(ky: string): void;
    };
  };
  khach?: {
    nay(): TrangThaiKhach;
    moDau(): { XS: string[]; ex: string; S: TraLoiTuVan; GL: DiemMuc[]; NL: DiemMuc[]; goal: string; now: string; hpd: number; hpdOn: boolean };
    luu(p: Record<string, unknown>, gf: Record<string, unknown>): void;
    tinh(X: TrangThaiKhach): KetQua;
    tinhCaThem(X: TrangThaiKhach, thang?: number): KetQua;
    buoc(): string;
    datBuoc(k: string): void;
    daChon(X: TrangThaiKhach): [string, string][];
    tomTat(X: TrangThaiKhach): { ask: string; lines?: string[] };
    lamLai(): void;
    catCu(o: Record<string, unknown>): void;
    traCu(): void;
    changHop(ky: string): string[];
    chang(khoa: string): string;
    baiDau(khoa: string[]): { c: KhoaHoc; s: Bai; done: boolean } | null;
    gio(): LuaChon[];
    tenGio(h: string | number): string;
    mocNgay(nay: string | number): LuaChon[];
    mucDich(): [string, string, string][];
    thang: { nay(ky: string, gm: number, sig: string): number; dat(ky: string, m: number, gm: number, sig: string): void };
    de: {
      nay(): BaiKhach | null;
      luu(t: BaiKhach | null): void;
      moi(ky: string): BaiKhach | null;
      cau(ky: string, bo: number): CauKiemTra[];
      soCau(ky: string): number;
      traLoi(t: BaiKhach, j: number, xong: boolean): void;
      vua(): BaiKhach | null;
    };
  };
  goalSay(R: KetQua, g: CauHinh): LoiKetQua;
  goalHead(R: KetQua, g: CauHinh, sapMo?: unknown): DauKetQua;
  goalSoon(R: KetQua): unknown;
  goalOdds(R: KetQua, g: CauHinh, dangBan: boolean): KhaNang | null;
  goalSplit(R: KetQua): { id: string; weeks: number }[];
  goalWhenTx(tuan: number): string;
  lauTx(tuan: number, kieu?: 'du' | 'con'): string;
  lauR(R: { cls?: unknown; weeks?: number; ownW?: number; W?: number; haveD?: number; needMonths?: number }): string;
  lauNgay(ngay: number): string;
  dien(t: unknown, V?: Record<string, unknown>): string;
  /** Thời hạn chung: {hanBuoi}, {doiGio}, {hoanNgay}, {doiNgay}... (goal-calc.js) */
  hanV(T?: unknown, P?: unknown): Record<string, number | string>;
  goalHpdTx(gio: number): string;
  goalHm(gio: number): string;
  goalLeftTx(k: string, V?: Record<string, string | number>): string;
  moNeedOf(R: KetQua): NhuCauThang;
  moFit(thang: number, N: NhuCauThang | null): string;
  moTier(): string;
  moSug(N: NhuCauThang | null): number;
  moMarks(moc: number[], dv?: string): [number, string][];
  moEnd(thang: number, tu?: number): Date;
  moHet(R: unknown, thang: number, mau: string, mauTruoc: string): string;
  endLine(ky: string, thang: number, macDinh: string): string;
  /* Giỏ hàng, thanh toán: src/js/views/checkout.js */
  mua: {
    don(khoa?: string): MayDon | null;
    goi(c: KhoaHoc): Goi[];
    dong(khoa: string, goi: string): Dong | null;
    cachTra(): CachTra[];
    tenCachTra(id: string): string;
    noiDung(ma: string): string;
    qr(tien: number, noiDung: string): string;
    donDo(): DonDo | null;
    tinhDo(D: DonDo): Don;
    moDo(): void;
    boDo(): void;
  };
  orderCalc(S: unknown): Don;
  cart: { count(): number; items(): MucGio[]; setPlan(khoa: string, goi: string): void; remove(khoa: string): void };
  shopName(): string;
  payInfo(): { bankName?: string; accountNo?: string; accountName?: string };
  ordWhen(): string;
  ordOffMore(w: DonCho): string;
  afi?: TaiTroCu;
  afiPlans(c: KhoaHoc): { afi: string }[];
  packOf(ky: string): string[];
  ordFor?(ky: string): { oid: string } | null;
  demoFill(nhan: string, L: { t: string; get: string; in: string }[]): string;
  demoGet: Record<string, () => Promise<string>>;
  planOf(id: string, ky: string): Goi | undefined;
  isBundle(p: Goi | undefined): boolean;
  bundleQuote(p: Goi, ky: string): { from: { short: string }[] };
  bundleInc(ky: string, p: Goi): string;
  units(): (GoiCo & { bundle: string; title: string })[];
  packSame(a: string, b: string): boolean;
  packTitle(ky: string): string;
  priceSub(p: Goi, ky: string): string;
  termNote(ky: string): string;
  canUp(ky: string): boolean;
  goalMonthMax(g: unknown): number;
  moNeed(ky: string): NhuCauThang | null;
  moTierH(ky: string): string;
  mentorId(ma: string, sl?: number): string;
  mentorMode(ma: string): string;
  mentorIdOf(cach: string, n: number): string;
  MENTOR?: { id: string; name: string; sub: string; price: number }[];
  bestMark(): string;
  upLeft(het: number): string;
  campTo(c: ChienDich): string;
  fmt(giay: number): string;
  monthPlan(thang: number, ky: string): { price: number } | undefined;
  campLive(kythi: string): unknown[];
  campLine(thang: number, ky: string, gia: (m: number) => number, thanh: string, dau?: string, khongGach?: boolean, can?: number): string;
  campWas(thang: number, ky: string, gia: number): string;
  packNote(ky: string): string;
  termByOpen(ky: string): boolean;
  APP_PLANS?: Goi[];
  planName(p: { id: string } | undefined, ky: string): string;
  selling?: () => boolean;
  checkout(gio: unknown): void;
  consultOn(): boolean;
  consultZalo(): boolean;
  consultCfg(): { title?: string; zaloBtn?: string };
  zaloNo(): string;
  zaloAsk(o: { topic?: string; ask?: string; lines?: string[] }): void;
  mentorModes(): [string, string, string][];
  mentorPk(ma: string): { id: string; name: string; sub: string; price: number; n: number; tam?: unknown } | undefined;
  /** Mentor mua cùng gói app: cùng số tháng với gói app */
  mentorKem(ky: string, thang: number): { id: string; name: string; sub: string; price: number; n: number; tam?: unknown } | undefined;
  /** Số tháng Mentor mua thêm nhiều nhất theo hạn app: -1 không có gói app còn hạn, 0 còn dưới một tháng */
  mentorCap(ky?: string): number;
  mentorConLai(ky?: string): number;
  mentorThanh(cach: string, tran?: number): { moc: number[]; chu(v: number): string; nhan: string; vach: [number, string][] } | null;
  tamMark(m: unknown): string;
  addonTipBtn?: (ky: string) => string;
  /** Mentor và Giáo viên (goal-calc.js, ban.js): S { ex, lv, ai, cach, goi, n, q } */
  k1On(T: unknown, ky: string): boolean;
  /** Các kỳ thi đang hiện mà Mentor (mentor), Giáo viên (gv) nhận dạy; trống thì ẩn mục trên thanh của khách */
  nguoiKy(ai: string): string[];
  k1Cach(T: unknown, S: Record<string, unknown>): string[];
  k1Unit(S: Record<string, unknown>): { gia: number } | null;
  k1Gia(T: unknown, ai: string, n: number): number;
  k1Coi(ky: string): Record<string, unknown>;
  k1Giu(S: Record<string, unknown>): Record<string, unknown>;
  k1Nghe(goc: Element, lay: () => { S: Record<string, unknown>; o: unknown }, dat: (S: Record<string, unknown>) => void): () => void;
  k1Html(T: unknown, S: Record<string, unknown>, o: unknown): string;
  k1O(o: Record<string, unknown>): unknown;
  k1ThuO(cho: string, ky: string): string;
  k1Nut(goi: string, chu: string): string;
  TUTOR?: unknown;
  curBtn(khoa: string): string;
  setFocus(ky: string): void;
  startAdopt(ky: string): void;
  startOffer(ky: string): void;
  guestExam(): string;
  guestPicked(): string;
  setGuestExam(ky: string): void;
  gfPlanNeed(ky: string): NhuCauThang | null;
  tryCan(): boolean;
  examExp(ky: string): string;
  tryCount(ky: string): { p: number; m: number };
  testExam(loai: 'p' | 'm', id: string): string;
  assistOpen?: () => void;
  sesTx(c: KhoaHoc): string;
  goalLeft(R: KetQua): (HetHan & { conNgay: number; canNgay: number }) | null;
  morph(el: Element, html: string): void;
  syncPath(): void;
  loiRaBai(cid: string, ten?: string): { href: string; ten: string };
  _ctabQuiet?: boolean;
  _veDau?: number;
  /* Giá, gói */
  monthsOn(): boolean;
  packName(ky: string): string;
  packTerm(ky: string): { has: boolean };
  planPrice(c: KhoaHoc): string;
  buyMoBtn(c: KhoaHoc, cls: string): string;
  cartBtn?: (c: KhoaHoc) => string;
  coursePlans(): { price: number }[];
  earlyBanner(khongNut?: boolean): string;
  early(luc?: number): { label: string; end: number; moPct?: number };
  upCountdown(het: number): string;
  UPSELL?: { recoLabel?: string };
  upsell?: () => {
    c?: KhoaHoc;
    label: string;
    name: string;
    text: string;
    btn: string;
    end: number;
    off?: number;
    plan: { id: string; months: number };
    quote: { path: string[]; price: number; full: number; early?: boolean; credit?: number; from: { short: string }[] };
  } | null;
  recoCourses?: () => { c: KhoaHoc; why?: string }[];
  adminMode?: () => boolean;
  /* Trang chủ */
  awayDays?: () => number;
  daLam(): boolean;
  openQs?: unknown;
  testExams(L: { id: string }[]): string[];
  hasAccount(): boolean;
  accountCard(): string;
  todoTiles(mentor: string): string;
  afiPickNote?: (ky?: string[]) => string;
  afiNote?: (ky: string | string[]) => string;
  gModsRow(L: Module[], ten: string): string;
  gModsSection(L: Module[], ten: string, phu: string): string;
  homeMentorState(coKhoa: boolean): object | null;
  homeMentor(S: object | null): string;
  mentor?: () => { pend?: unknown; total?: number; unl?: unknown };
  mentorLimits?(): string;
  showShop(muc?: string): void;
  loginDlg(ly?: string, the?: string): void;
  xemVideo?(id: string, khoa: string): string;
  zaloGo(chu: string, ds: string[], x: string, o: { ask: string; end: string }): void;
  mentorGoi(x: unknown): string;
  MENTOR_VALID: number;
  courseAccess(khoa: string): string;
  courseDoneN(c: KhoaHoc): number;
  courseTotalN(c: KhoaHoc): number;
  courseDoneTx(c: KhoaHoc): string;
  courseProgress(c: KhoaHoc): number;
  examList(): string[];
  studyExams(): string[];
  xepKy(L: string[]): string[];
  myExams(L: string[]): string[];
  pickExam(ky?: string): string;
  heroCta(): HocTiep;
  loTrinh: LoTrinh;
  examDays(): number | null;
  today(): string;
  loaiHV(): string;
  startNeed(ky: string): boolean;
  startAsk(ky: string, mot?: number): string;
  startDang(ky: string): string;
  ordSaid?: () => { oid: string } | null;
  weakCard?: () => string;
  weakTypes(): { n: number }[];
  streakWeek?: () => string;
  pace?: {
    card(): string;
    start(ma: string, o: Record<string, unknown>): void;
    answer(ma: string, dung: boolean | null): unknown;
    after(x: unknown): void;
    leave(): void;
    pause(): void;
    est: { drill(T: DeLuyen, q: CauDe): unknown; lesson(q: Cau): unknown };
  };
  num1(n?: number | null): string;
  examOf(T: { id: string }): string;
  PRACTICE: DeLuyen[];
  MOCKS: DeThi[];
  skMeta(k: string): KyNang;
  skillMeta: Record<string, KyNang>;
  tep<T>(duong: T): T; /* "~/tên file" của đề OLMS → địa chỉ thật */
  dangLuyen(ky: string, mini?: boolean): DangLuyen[];
  duongDe(T: DeLuyen, cau?: number): { key: string; path: (string | number)[] };
  daLuyen(T: DeThi): number;
  deGiu(T: DeThi): boolean;
  deTam(ky: string): boolean;
  deGoc(x: { id: string }): { id: string; title: string } | null; /* đề Thi thử mà đề luyện này trích ra */
  daGap(x: { id: string }): boolean; /* đã nộp đề Thi thử đó */
  guestCan(loai: string, id: string): boolean;
  clk: {
    cheated(f: unknown): boolean;
    text(f: unknown): string;
    make(giay: number): DongHoLam;
    resume(c: DongHoLam): boolean;
    secs(c: DongHoLam): number;
    run(c: DongHoLam, o: { save(): void; end(): void; flag(): void; tick(giay: number): void }): () => void;
    warn(key: string): void;
    sum(L?: (DongHoLam | null | undefined)[]): unknown;
    note(f: unknown): string;
    RULE: string;
  };
  rl: Rl;
  tm: Tm;
  qt: Qt;
  ghi: {
    has(k: string): boolean;
    start(k: string): void;
    stop(xong?: () => void): void;
    html(k: string): string;
    list(L: { t: string; k: string; s: string }[]): string;
  };
  sn: {
    key(de: string, cau: string, hinh?: string[]): string;
    text(k: string): string;
    html(o: OSoan): string;
    click(d: DOMStringMap, o: OSoan): void;
    input(o: HTMLInputElement, s: OSoan): void;
    enough(o: OSoan): boolean;
    after(khung: HTMLElement): void;
    flush(): void;
  };
  fmt(giay: number): string;
  num(n: number): string;
  calm?: () => boolean;
  art: Record<string, () => string>;
  PV?: { mix?: number; mock?: { id: string; sec: number; tab?: number; st?: number } };
  qIsT(q: CauDe): boolean;
  qRight(q: CauDe, v: unknown): boolean;
  qPts(q: CauDe, v: unknown): { r: number; n: number };
  soYDe(Q: CauDe[]): number;
  setPts(Q: CauDe[], picks: Record<number, unknown>): { r: number; n: number; u: string };
  qtype(T: DeLuyen, q: CauDe): string;
  QTYPES: Record<string, { name: string; tip: string; skill: string }>;
  qEvidence(T: DeLuyen, q: CauDe): { text: string } | null;
  qExplain(T: DeLuyen, q: CauDe, v: unknown, them?: string): string;
  typeBreak(T: DeLuyen, picks: Record<number, unknown>): string;
  recordQ(T: DeLuyen, i: number, dung: boolean, v: unknown): void;
  weakNudge(): void;
  isV35(T: DeLuyen): boolean;
  vstepLevel(d: number): string;
  optTxt(opts?: string[], v?: number | null): string;
  askCtx(o: OHoi, cls?: string): string;
  reportBtn(o: Record<string, unknown>, cls?: string): string;
  markIn(loi: string, dau: DanhDau[]): string;
  hoiTrong(trong: number[], nut: string): Promise<boolean>;
  hoiNop(ten: string, thieu: string[]): Promise<boolean>;
  /* tour.js: trang quản trị (xem trước phần đang soạn) không có */
  hintBtn?: (ma: string) => string;
  examHow?: (T: DeThi) => string;
  examHowOf?: (k: string, P?: PhanDe) => string;
  diffTag(lv?: string): string;
  mixMeta: KyNang;
  examOn(ky: string): boolean;
  examOff(ky: string): boolean;
  testDone(loai: string, id: string): boolean;
  testKinds(k: string[]): string;
  testBest(d: number): string;
  practiceDraft(T: DeLuyen): { n: number; tot: number } | null;
  dangGio(T: DeLuyen): boolean;
  chonGio(de: string, o?: { lai?: () => void }): void;
  mixState(T: DeLuyen): { n: number; tot: number; on: boolean };
  mixPart(T: DeLuyen, i: number): DeLuyen;
  lastResult(id: string): KetQuaCu | null;
  saveLast(T: DeLuyen, o: KetQuaCu): void;
  mockItems: { L(T: DeThi): CauThi[]; R(T: DeThi): CauThi[] };
  mockSecs(): { k: string; name: string; mins: number; n: number }[];
  mockDraft(id: string, n?: number): { sec: number } | null;
  mockBand(d: number): string;
  mockBuild(T: DeThi): PhanThi[];
  mockFill(v: string, dap: string[]): boolean;
  mockSets: MockSets;
  testGroups<T extends { id: string }>(L: T[], ky: string): { id: string; title: string; sub: string; list: T[] }[];
  testNote(ky: string): string;
  testEmpty(ky: string, viec: string): string;
  mhwCard(): string;
  wbook?: {
    note(so: 'p' | 'm', ma: string, dung: boolean, cau: () => object): void;
    save(): void;
    count(so: 'p' | 'm', de?: string, ky?: string): number;
    exam(so: 'p' | 'm', ky: string): void;
    link(so: 'p' | 'm', de?: string, ten?: string): string;
    so(so: 'p' | 'm'): Record<string, CauSo>;
    kyThi(r: CauSo): string;
    cauGoc(r: CauSo): CauQT | null;
    dungChu(r: CauSo, go: string): boolean;
  };
  /* Luyện nhanh, luyện theo dạng (views/qbank.js) */
  luyenNhanh: {
    chon(kind: string, bai?: BaiMentor | null): CauNhanh[];
    lai(ma: string): CauNhanh | null;
    coDe(kind: string): string | null;
    bai(ma?: string): BaiMentor | null;
    ghiNgay(r: number, n: number): void;
    daGap(ma: string): boolean;
  };
  practiceOf(id?: string): DeLuyen | null;
  mentorAsk(o: { title?: string; where?: string; part?: string; q?: string; mine?: string; right?: string; opts?: string[]; key?: string }): Promise<unknown>;
  askBtn(attr: string, cls?: string): string;
  buddyArt(mood: string, cao: number): string;
  line(kieu: string, hat?: number, n?: number): string;
  passageHTML(T: DeLuyen, dau: DanhDau[]): string;
  rule(k: string): unknown;
  wbSnap(q: CauQT, v: unknown): object;
  /* Phần tính của trang Tiến độ (views/pages.js) */
  tienDo: { ky(): KhoaHoc[]; kyNang(S: Bai[]): Record<string, [number, number]>; link(t: BaiThi): string; bieuDo(cid?: string): SoBieuDo };
  pagerTop(id: string, dir?: string): void;
  /* Sổ câu sai (views/mistakes.js) */
  mistakes: {
    items(S: Bai): CauSai[];
    record(bai: string, pi: number, gi: number, q: Cau, dung: boolean, lam: object, coDung?: boolean, pt?: [number, number] | null): void;
    sum(L: CauSai[]): number;
    count(S: Bai): number;
    total(khoa: string): number;
    listHTML(L: CauSai[], f: Record<string, string>, noi: string): string;
  };
  wrongTabs(cur: string, khoa?: string): string;
  /* Hồ sơ */
  targetField(ky?: string): { set: boolean; exam: string; val: string };
  examRows(): DongKy[];
  examDateOf(ky: string): string;
  setExamDate(ky: string, ngay: string): void;
  examDateDoi(): void;
  setProfile(f: string, v: string): void;
  hien(k: string): boolean;
  titles?: {
    pending(): unknown;
    check(cho?: number): void;
    chip(): string;
    hint(khoa: string): string;
    count?: () => Record<string, number>;
    boSuuTap(): { got: Record<string, string>; wear: string; ds: DanhHieuST[] };
    medal(t: DanhHieuST, s: number, mo?: boolean): string;
    prog(t: DanhHieuST): { p: number; left: string };
    how(t: DanhHieuST): string;
    worn(): DanhHieuST | null;
    show(t: DanhHieuST): void;
  };
  demoOwn(): string[];
  demoAdd(): { mt: string[] };
  demo?: { on(): boolean; seed(): void };
  ordCard?: () => string;
  accountTable(): string;
  orderHistory?: () => string;
  examRegCard?: () => string;
  tkNote?: (nha?: boolean) => string;
  tk?: { savedAt?: () => number; sync?: () => Promise<unknown> };
  buddyCards(): string;
  buddyName(): string;
  applyBuddyTheme(): void;
  docChon: {
    chung(): boolean;
    bat(): boolean;
    cau(p: unknown, q: unknown): DocCau | null;
    coThe(p: unknown, q: unknown): boolean;
    doi(): void;
    chon(d: DocCau | null, dapAn: unknown, dangNghe?: boolean): boolean;
    cham(d: DocCau | null, dung: boolean): boolean;
    nghe(d: DocCau | null): boolean;
    huy(): void;
    dung(): void;
    loa(d: DocCau | null, dapAn: unknown): string;
  };
  /** Liên hệ sửa ở admin (data/settings.js): facebook, facebook2, zalo... */
  CONTACT: Record<string, string | undefined>;
  contact(): {
    brand?: string;
    hotline?: string;
    zalo?: string;
    email?: string;
    website?: string;
    facebook?: string;
    facebook2?: string;
    hours?: string;
    branches?: string[];
    company?: string;
  };
  /* Chữ chân trang trung tâm, bản dự phòng (src/js/data/chan-trang.js) */
  CHAN_TRANG: {
    about: string;
    legal: string;
    biz: string;
    colCourses: string;
    colContact: string;
    colPolicy: string;
    exams: { ex: string; slug: string; name: string }[];
    policies: { slug: string; name: string }[];
  };
  SHOW_ADMIN_LINK?: boolean;
  /* Đăng ký thi */
  thi: Thi;
  examRegs: { all(): DangKy[]; saveAll(L: DangKy[]): boolean; find(id: string): DangKy | undefined; put(r: DangKy): boolean };
  examRegFor(): boolean;
  examRegReminder(): string;
  regInfoRows(i: ThongTin, ky: string): string;
  regWantRows(r: DangKy): string;
  REG_PURPOSES: string[];
  MENTOR_ROOM?: unknown;
  mq?: Mq; /* luật hàng chờ, dữ liệu Hỏi Mentor (src/js/mentorq.js) */
  hoiMentor?: HopHoi; /* src/js/views/mentor.js */
  zaloNum(): string;
  lowF(s: string): string;
  dialog(o: Record<string, string>): Promise<unknown>;
  busyBtn<T>(p: Promise<T>, nut: Element): Promise<T>;
  rerenderView(): void;
  wordArt(w: string, topic?: string): { c1: string; c2: string; pic: string; own?: boolean };
}
declare global {
  interface Window {
    App: AppCu;
  }
}
export const A = window.App;
/* Chữ sửa được trong admin › Chữ trên app; d: câu dự phòng */
export const chu = (k: string, d: string) => String(A.uiRaw(k) || d);
/* Nút mua: đang bật mua thì chữ mua, tạm tắt thì Liên hệ tư vấn viên (A.muaOn, admin › Bán hàng › Thanh toán) */
/* Số liệu biểu đồ trang Tiến độ: hình dạng ở src/js/data/tien-do-mau.js */
export type SoBieuDo = {
  mau?: boolean;
  baiHoc: { xong: number; dang: number; chua: number };
  phutNgay: { mucTieu: number; ds: [string, number][] };
  diemTuan: [string, number][];
  kyNang: [string, number | null][]; /* null: chưa có điểm */
};
export const chuMua = (mua: string) => (A.muaOn() ? mua : A.uiTx('tvBtn'));
export const mmss = (s: number) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
/* Câu đang mở đọc gì (src/js/doc-chon.js) */
export type DocCau = { kieu: 'chon' | 'sau'; go?: boolean; sau: string; dap(x: unknown): { say: string; nho?: string } | null };
