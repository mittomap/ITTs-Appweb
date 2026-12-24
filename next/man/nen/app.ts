/* Phần tính toán dùng chung (dữ liệu bài, tài khoản, giá, lưu tiến độ, đọc to...) vẫn nằm ở src/js, gắn vào window.App. Màn React chỉ đọc và gọi, không chép công thức sang đây.
   Khai kiểu những gì các màn đã chuyển dùng tới; chuyển thêm màn nào thì khai thêm. */
export type ChuTu = { w: string; m: string; ex: string; sno?: number; stitle?: string; sid?: string; topic?: string };
export type BaiChep = { id: string; lv: 'short' | 'para' | 'essay'; title: string; sub: string; text: string };
export type Topic = { id: string; name: string; vi: string; level: string; c1: string; c2: string; art: string[]; words: string[][] };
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
};
export type LuotChep = { acc: number; secs: number; hints: number; at: number };
export type KhoaHoc = { id: string; exam: string; owned?: boolean; target?: string };
export type Bai = { id: string; no: number; title: string };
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
};
export type HoSo = {
  name?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  examDate?: string;
  bdTheme?: string;
  target?: string;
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
  profile: HoSo;
  tests: BaiThi[];
  lessons?: Record<string, unknown>;
  modules?: Record<string, unknown>;
  picBest?: Record<string, number>;
  shadowBest?: Record<string, number>;
  phraseBest?: Record<string, number>;
  vocab?: Record<string, 1>;
  notebook?: Record<string, string>;
  copyBest?: Record<string, { acc: number; secs: number }>;
  copyHist?: Record<string, LuotChep[]>;
};
export type Man = {
  title: string;
  crumb?: [string, string];
  edit?: () => string;
  path?: () => string;
  guard?: () => string | null;
  html: () => string;
  mount: () => void;
  unmount: () => void;
  re: () => void;
};
export interface AppCu {
  store: { get(): DuLieu; save(): void; markDay(): void; streak(): number; reset(): void };
  loc: { hash: string; replace(k: string): void };
  icon: Record<string, (s?: number) => string>;
  views: Record<string, (...x: (string | undefined)[]) => unknown>;
  tts: { ok: boolean; play(t: string, xong?: (() => void) | null): boolean; stop(): void; speedBtn(cls?: string): string };
  url: {
    goal?: (kyThi: string) => string;
    write: (cach: string, bai?: string) => string;
    mistakes(khoa: string): string;
    lesson(bai: string): string;
    exam(de: string): string;
    examRegs(): string;
    examReg(id: string): string;
    examRegNew(): string;
    examRegEdit(id: string): string;
    titles(): string;
  };
  auth?: { guest?: boolean; trial?: boolean; who?: string; canPass?: boolean; user(): { id: string; phone?: string } | null; removeAccount(): void };
  UI_TEXT?: Record<string, string>;
  uiTx(k: string, v?: Record<string, string | number>): string;
  cam(mood: string, cao?: number): string;
  buddyInfo(): { color: string };
  bName(): string;
  lineText(kieu: string, hat?: number, n?: number): string;
  buddyChips(): string;
  toast(t: string, o?: string | { type: string }): void;
  tieng(k: 'ok' | 'no' | 'some'): boolean;
  words(t: string): number;
  money(n: number): string;
  fmtDate(d: number | Date): string;
  pager<T>(id: string, ds: T[], o?: { per?: number; key?: string }): { rows: T[]; html: string };
  pagerPer(): number;
  DIFFS: [string, string][];
  diff(lv: string): { key: string; name: string };
  diffOk(dangLoc: string, lv: string): boolean;
  /* Vẽ lại mà nút vừa bấm đứng yên trên màn hình, hàng lọc trượt lên sát thanh trên (app.js) */
  giuCho(nut: Element | null, ve: () => void): void;
  veKhung(): void;
  reroute(): void;
  account(): { items: unknown[]; end: number; endWait?: boolean };
  appActive(): boolean;
  startExam(): string;
  MODULES: Record<MaModule, Module>;
  MODULE_PRICE: number;
  MODULE_OFF?: number;
  modOwned(id: string): boolean;
  modHetAll(): boolean;
  modCanBuy(): boolean;
  modLocked(id: string, i: number): boolean;
  showModule(id: string): void;
  lockedLink(id: string): void;
  modRuleBox(): string;
  expiryNote(): string;
  PIC_SETS: { id: string; name: string; words: [string, string, string][] }[];
  SHADOW: { id: string; name: string; lv: string; s: string[] }[];
  PHRASES: { id: string; name: string; use: string; p: [string, string, string][] }[];
  VTOPICS: Topic[];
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
  sessionStats(s: Bai): { done: boolean; started: boolean };
  courseAccess(khoa: string): string;
  courseDoneN(c: KhoaHoc): number;
  courseTotalN(c: KhoaHoc): number;
  courseDoneTx(c: KhoaHoc): string;
  courseProgress(c: KhoaHoc): number;
  examList(): string[];
  xepKy(L: string[]): string[];
  myExams(L: string[]): string[];
  pickExam(ky?: string): string;
  heroCta(): { href: string; btn: string };
  hzSteps(cs: Bai[], tong: number, nx: Bai | null | undefined, da: string, a: number, khoa: boolean): string;
  oddsBlock?: () => string;
  weakCard?: () => string;
  weakTypes(): { n: number }[];
  streakWeek?: () => string;
  pace?: { card(): string };
  num1(n?: number | null): string;
  examOf(T: { id: string }): string;
  PRACTICE: { id: string; skill: string }[];
  MOCKS: { id: string }[];
  skMeta(k: string): { name: string; icon: string; tint: string; color: string };
  skillMeta: Record<string, { name: string; icon: string; tint: string; color: string }>;
  guestCan(loai: string, id: string): boolean;
  clk: { cheated(f: unknown): boolean; text(f: unknown): string };
  /* Phần tính của trang Tiến độ (views/pages.js) */
  tienDo: { ky(): KhoaHoc[]; kyNang(S: Bai[]): Record<string, [number, number]>; link(t: BaiThi): string };
  pagerTop(id: string, dir?: string): void;
  /* Sổ câu sai (views/mistakes.js) */
  mistakes: {
    items(S: Bai): CauSai[];
    sum(L: CauSai[]): number;
    count(S: Bai): number;
    listHTML(L: CauSai[], f: Record<string, string>, noi: string): string;
  };
  wrongTabs(cur: string, khoa: string): string;
  /* Hồ sơ */
  targetField(ky?: string): { set: boolean; exam: string; val: string };
  targetInputs(id: string, attr: string, nhan: string): string;
  setProfile(f: string, v: string): void;
  hien(k: string): boolean;
  titles?: { chip(): string; count?: () => Record<string, number> };
  demoOwnAsk?: unknown;
  demoOwn(): string[];
  demoAdd(): { mods: string[]; mt: string[] };
  demo?: { on(): boolean; seed(): void };
  ordCard?: () => string;
  accountTable(): string;
  orderHistory?: () => string;
  examRegCard?: () => string;
  tkNote?: () => string;
  tk?: { savedAt?: () => number; sync?: () => Promise<unknown> };
  buddyCards(): string;
  buddyName(): string;
  applyBuddyTheme(): void;
  tiengSw(): string;
  contact(): {
    brand?: string;
    hotline?: string;
    zalo?: string;
    email?: string;
    website?: string;
    facebook?: string;
    facebook2?: string;
    branches?: string[];
    company?: string;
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
  mq?: { tx?: (k: string) => string };
  zaloNum(): string;
  lowF(s: string): string;
  dialog(o: Record<string, string>): Promise<unknown>;
  busyBtn<T>(p: Promise<T>, nut: Element): Promise<T>;
  rerenderView(): void;
  wordArt(w: string, topic: string): { c1: string; c2: string; pic: string; own?: boolean };
}
declare global {
  interface Window {
    App: AppCu;
  }
}
export const A = window.App;
/* Chữ sửa được trong admin › Chữ trên app; d: câu dự phòng */
export const chu = (k: string, d: string) => String((A.UI_TEXT || {})[k] || d);
export const mmss = (s: number) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
