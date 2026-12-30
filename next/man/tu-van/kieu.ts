import type { TraLoiTuVan } from '../nen/app';

/* Kiểu dữ liệu của phần tư vấn. Công thức nằm ở src/js/goal-calc.js, trạng thái câu trả lời ở src/js/views/goal.js (A.goalState, A.tuVan) */
export type CauKiemTra = { q: string; o: string[]; a: number };
export type DeKiemTra = { id: string; exam?: string; name?: string; questions?: CauKiemTra[] };
/* Bài kiểm tra đang làm ở form tư vấn: ans theo số thứ tự câu */
export type BaiKiemTra = { ex: string; set: string; ans: Record<number, number>; done?: boolean; used?: boolean };
export type MucThem = {
  id: string;
  name: string;
  desc: string;
  grp: string;
  mode: string;
  mid: string;
  qty: number;
  on: boolean;
  soon: boolean;
  gain: number;
  price: number;
  up: string;
  consult: boolean;
};
export type GoiThang = { id: string; n: number; bundle?: boolean; months: number; price: number; pre?: number; early?: boolean };
export type TocDo = { id: string; tam?: boolean; cls?: boolean; gio: number; cid: string; sessions: number; weeks: number; total: number };
/* Kết quả A.goalRun */
export type KetQua = {
  ok: boolean;
  exam: string;
  goal: string;
  now: string;
  nowFrom?: string;
  courses: { id: string; sessions: number; doneN?: number; owned?: boolean; content?: boolean; cls?: boolean; left?: number; tam?: string }[];
  speeds: TocDo[];
  lop?: { cid: string; fee: number; sessions: number; weeks: number; selfMin: number } | null;
  pace: string;
  hpd: number;
  focus: string;
  days: number;
  perWeek: number;
  cls?: { cid: string; fee?: number; selfMin: number } | null;
  weeks: number;
  ownW?: number;
  W: number;
  appH: number;
  mockH: number;
  mocks: number;
  hb: number;
  hbs: number[]; /* số giờ mỗi bài của các chặng trong lộ trình */
  hd: number;
  pct: number;
  addons: MucThem[];
  picks: string[];
  plan?: Partial<GoiThang> & { mo?: number };
  plans: GoiThang[];
  suggestedPlan?: string;
  byMonth?: boolean;
  own?: boolean;
  adv?: { pace: string; kind: string };
  needMonths: number;
  sugMonths: number;
  haveD?: number;
  kemMarks?: number[] | null;
  mentorMax?: number;
  planShort?: number;
  renew?: { id: string; left: number }[] | null;
  soonOn: unknown[];
  cart: { items: unknown[]; mentor?: unknown; grade?: unknown };
  totalPrice: number;
  planPrice: number;
  done?: boolean;
  doneN?: number;
  dangSp?: string;
  nhieu?: boolean;
};
export type HetHan = { st: 'khac' | 'du' | 'thieu' | 'het'; cau: string; nhanh?: string; gio?: number; thang: number; tre?: boolean; thieuNgay: number };
/* Cách nói kết quả (A.goalHead, A.goalSay), khả năng đạt (A.goalOdds) */
export type DauKetQua = {
  big: string;
  sub: string;
  say: string;
  line: string;
  fit: string;
  tag: string;
  tone: string;
  open: string;
  cot: { can: string; lau: string };
  so(id: string): { can: string; nang: boolean; lau: string } | null;
};
export type LoiKetQua = { rec: string; recWhy: string; recBelow: string; note: string; minH?: number; minBtn: string; hours: string };
/* A.goalAdvise: với lựa chọn đang có thì ra sao, nên đổi gì. set = phần câu trả lời phải đổi */
export type DoiCau = { hpd?: number; pace?: string; weeks?: number; examDays?: number; plan?: string | null; picks?: string[]; qty?: Record<string, number> };
export type LoiKhuyen = {
  st: string;
  tone: 'grn' | 'amb' | 'red' | 'gray';
  theo: boolean;
  t: string;
  s: string;
  k: number;
  optT: string;
  opts: { set: DoiCau; t: string; s: string; dk: string; nang: boolean; d: number; ic: string }[];
  nguoi: { kind: 'buoi' | 'kem' | 'note' | 'tutor'; s: string; t?: string; dk?: string; tag?: string; ic?: string; btn?: string; set?: DoiCau; key?: string } | null;
};
export type KhaNang = {
  mode: 'pct' | 'help';
  tam: boolean;
  app: number;
  all: number;
  plus: number;
  names: string[];
  helps: string[];
  tx: Record<string, string>;
};
export type NhuCauThang = { gm: number; sg?: number; sig?: string; [k: string]: unknown };
/* GOAL ở admin › Bán hàng › Trang chọn lộ trình */
export type CauHinh = {
  on?: boolean;
  title?: string;
  intro?: string;
  text?: Record<string, string>;
  q?: Record<string, string>;
  hint?: Record<string, string>;
  test?: Record<string, string> & { on?: boolean; minutes?: number };
  whenWeeks?: number[];
  whenDate?: string;
  whenNone?: string;
  hpdOptions?: number[];
  mHpdCap?: number;
  mMarks?: string;
  mMax?: number;
  mStart?: number;
  paceOptions?: [string, string, string][];
  paceWhy?: Record<string, string>;
  paceNeed?: Record<string, string>;
  focusOptions?: LuaChon[];
  addons?: { id: string; grp?: string }[];
};
/* [giá trị, tên, dòng phụ, nhãn] */
export type LuaChon = [string | number, string, string?, string?];
export type The = { id: string; name: string; need: string; sub: string; needLine: string; V: Record<string, string> };
export type S = TraLoiTuVan;
