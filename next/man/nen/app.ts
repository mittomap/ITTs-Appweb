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
export type DuLieu = {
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
  guard?: () => string | null;
  html: () => string;
  mount: () => void;
  unmount: () => void;
  re: () => void;
};
export interface AppCu {
  store: { get(): DuLieu; save(): void; markDay(): void };
  loc: { hash: string; replace(k: string): void };
  icon: Record<string, (s?: number) => string>;
  views: Record<string, (...x: (string | undefined)[]) => unknown>;
  tts: { ok: boolean; play(t: string, xong?: (() => void) | null): boolean; stop(): void; speedBtn(cls?: string): string };
  url: { goal?: (kyThi: string) => string; write: (cach: string, bai?: string) => string };
  auth?: { guest?: boolean; trial?: boolean };
  UI_TEXT?: Record<string, string>;
  uiTx(k: string, v?: Record<string, string | number>): string;
  cam(mood: string, cao?: number): string;
  buddyInfo(): { color: string };
  bName(): string;
  lineText(kieu: string, hat?: number, n?: number): string;
  buddyChips(): string;
  toast(t: string): void;
  tieng(k: 'ok' | 'no' | 'some'): boolean;
  words(t: string): number;
  money(n: number): string;
  fmtDate(d: number): string;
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
