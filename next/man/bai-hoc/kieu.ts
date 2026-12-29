import type { Bai, CauDe, LamQT, Phan } from '../nen/app';

/* Dữ liệu của màn học một buổi (src/js/data: VSTEP_SESSIONS, COURSE_SESSIONS) và bài làm lưu ở store.lessons[mã buổi] */
/* Một hoạt động. Bài đọc, bài nghe (kind passage) giữ các câu của nó ở qs; _o, _n, _stt, _len: câu thứ mấy khi vẽ riêng từng câu (MayBaiHoc.mot) */
export type Cau = CauDe & {
  kind: string;
  type?: string;
  q?: string;
  title?: string;
  note?: string;
  plain?: unknown;
  script?: string;
  sampleAudio?: string; /* câu nói: file đọc bài mẫu, nghe được sau khi nói xong */
  text?: string[];
  qs?: Cau[];
  acc?: string[];
  blanks?: unknown[];
  bank?: string[];
  dist?: string[];
  pairs?: [string, string][];
  ro?: number[];
  items?: string[][];
  hints?: string[];
  checks?: string[];
  pics?: string[];
  prompt?: string;
  min?: number;
  max?: number;
  lim?: number;
  lines?: [string, string][];
  head?: string[];
  rows?: string[][];
  passage?: { title: string; text: string[] };
  _o?: number[];
  _n?: number;
  _stt?: number;
  _len?: boolean;
  _gom?: boolean; /* các câu nghe chung một đoạn, cả nhóm một màn (MayBaiHoc.nhom); _st: số thứ tự từng câu */
  _st?: number[];
};
export type PhanHoc = Phan & { key?: string; tips?: string[]; pages: Cau[] };
export type BuoiHoc = Omit<Bai, 'parts'> & { parts: PhanHoc[]; self: [string, string?][]; mins?: number };
type TheoCau<T> = Record<number, T>;
/* Bài làm một phần. qi: hoạt động đang mở (= số hoạt động: màn hết phần), si: câu trong hoạt động. res: đúng / chưa, pt: đúng mấy ý, qn: [đúng, tổng],
   qw: câu sai, qb: câu chưa làm, sf: tự chấm. redo, rq: đang làm lại câu sai. top...: kết quả cũ trong lúc làm lại cả phần (docs/10 mục 27) */
export type LamPhan = {
  qi: number;
  si?: number;
  res: TheoCau<boolean>;
  pt?: TheoCau<[number, number]>;
  qn?: TheoCau<[number, number]>;
  qw?: TheoCau<number[]>;
  qb?: TheoCau<number[]>;
  sf?: TheoCau<1>;
  rq?: TheoCau<number[]> | null;
  redo?: number[] | null;
  streak: number;
  best: number;
  done: boolean;
  again?: 1;
  wrongRun?: number;
  f1?: TheoCau<[number, number]>; /* bài kiểm tra đầu khóa: điểm lần chấm đầu từng câu */
  first?: [number, number];
  top?: TheoCau<boolean>;
  topPt?: TheoCau<[number, number]>;
  topQn?: TheoCau<[number, number]>;
  topQw?: TheoCau<number[]>;
  topQb?: TheoCau<number[]>;
  topSf?: TheoCau<1>;
  topDone?: boolean;
  topQi?: number;
  topBest?: number;
  rsV?: number;
};
export type LamXem = LamQT & { sub?: LamQT[]; vals?: string[]; sel?: unknown[]; rv?: boolean; playing?: boolean };
/* Trạng thái của câu đang mở */
export type Lam = {
  picked: number | null;
  sel: number[];
  typed: string;
  l: number | null;
  r: number | null;
  mp: Record<number, number>; /* nối cặp: ô trái → ô phải */
  flipped: number[];
  up?: number[]; /* thẻ đã lật, vừa úp lại */
  checked: boolean;
  res?: boolean;
  pt?: [number, number] | null;
  pop: boolean;
  playing: boolean;
  showScript: boolean;
  hideDlg?: boolean;
  spoke: boolean;
  time: number | null;
  running: boolean;
  audioURL: string | null;
  checks: Record<number, boolean>;
  text: string;
  x?: LamXem; /* câu do qt.js vẽ */
  wrote?: boolean; /* câu nói mà chỉ viết */
  lai?: boolean; /* nhóm câu nghe chung: đang làm lại, kết quả cũ vẫn còn */
  cu?: boolean; /* mở lại câu đã chấm */
  rv?: boolean; /* xem lại video để ôn */
};
export type LamBuoi = {
  part: number;
  parts: Record<number, LamPhan>;
  self: Record<number, number | null>;
  done?: boolean;
  dr?: Record<string, Partial<Lam>>; /* đang làm dở */
  kq?: Record<string, Partial<Lam> & { n?: number }>; /* đã chấm: mở lại xem được */
  tv?: Record<string, LamXem>;
  wrong?: Record<string, { u?: string; st?: string; t?: number; n?: number; x?: unknown[] }>;
  writing?: Record<string, string | string[]>;
  redoQ?: [number, number][] | null; /* ôn câu sai từ Sổ câu sai: các câu còn lại */
  redoN?: number;
  redoAt?: number;
  redoT?: number;
  redoI?: number;
  back?: [number, number];
  last?: number;
  did?: number;
};
export type TrangThaiCau = 'ok' | 'some' | 'no' | '';
export type DemPhan = { n: number; ok: number; pt: number; done: number; skip?: number; some?: number };
export type KhongCham = { n: number; k?: number; ds: [string, number][] };
