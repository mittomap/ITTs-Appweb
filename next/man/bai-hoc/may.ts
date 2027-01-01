import type { KeyboardEvent } from 'react';
import { A, chu, type KhoaHoc } from '../nen/app';
import { May } from '../nen/may';
import type { BuoiHoc, Cau, Lam, LamBuoi, LamPhan, LamXem, TrangThaiCau } from './kieu';

/* Máy trạng thái của màn học một buổi: đang ở phần nào, câu nào, chấm, lưu, ôn câu sai, làm lại phần, ghi âm, bấm giờ.
   MỖI MÀN ĐÚNG MỘT CÂU (nguyên tắc cứng, docs/10 mục 57), trừ các câu nghe chung một đoạn: để chung một màn, chấm một lượt (A.gomNghe, gom()). Dữ liệu giữ bài đọc, bài nghe chung một chỗ với các câu của nó (một hoạt động, ps.qi);
   màn học đi từng câu trong đó (ps.si = số thứ tự câu trong hoạt động), bài đọc và nút nghe vẫn ở cạnh từng câu. Kiểm: scripts/mot-cau-test.js */
const { norm, store } = A;
type CauNhom = { i: number; ok: boolean; y: { r: number; n: number }; s: NonNullable<LamXem['sub']>[number] };
export const EPS = 1e-9; /* cộng phân số của câu đúng một phần có thể lệch vài phần tỷ */
/* Điện thoại gộp còn hai hàng trên câu hỏi, cùng mốc với CSS */
export const laDienThoai = () => A.rongMan() <= 640;
export const coQT = (k: string) => A.qt.owns(k);
export const dangThem = (q: Cau) => A.qt.EXT[q.kind] || {};
export const chiDoc = (q: Cau) => q.kind === 'passage' && !(q.qs || []).length; /* trang bài giảng, không có câu hỏi */
export const loaiPhan = (p: { key?: string }) => String(p.key || '').replace(/\d+$/, ''); /* listening2 → listening: phần cùng loại dùng chung màu, mẹo */
/* Dạng tự chấm: xem, nói, viết xong là qua */
const tuCham = (q: Cau) => ['cards', 'speak', 'write'].includes(q.kind);
const thuoc = (k: string, pre: string) =>
  k === pre ||
  k.indexOf(pre + '.') === 0 ||
  (pre.slice(-1) === ':' && k.indexOf(pre) === 0); /* 'phần:' = cả phần, 'phần:hoạt động' = mọi câu của hoạt động đó */
const xoa = (D: Record<string, unknown> | undefined, pre: string) => {
  if (D)
    Object.keys(D).forEach((k) => {
      if (thuoc(k, pre)) delete D[k];
    });
};
const chep = <T>(x: T): T => JSON.parse(JSON.stringify(x));
const maCau = (q: unknown) => JSON.stringify(q, (k, v) => (k === '_stt' ? undefined : v)).length; /* nội dung câu đổi thì bỏ kết quả cũ */
/* Không giữ lại sau khi chấm: tự có chỗ lưu riêng, hoặc không có gì để xem lại */
const khongGiu = (q: Cau) => ['tvideo', 'write', 'mw', 'speak', 'pic', 'rd', 'cards', 'ar'].includes(q.kind) || chiDoc(q);
const moi = (): Lam => ({
  picked: null,
  sel: [],
  typed: '',
  l: null,
  r: null,
  mp: {},
  flipped: [],
  checked: false,
  pop: false,
  playing: false,
  showScript: false,
  spoke: false,
  time: null,
  running: false,
  audioURL: null,
  checks: {},
  text: '',
});
const NHAP = ['picked', 'sel', 'typed', 'mp', 'flipped'] as const;

/* Đồng hồ học viên tự bấm theo lời dặn "Làm trong 8 phút": chỉ nhắc, hết giờ không khóa bài. Sang câu khác, bài khác vẫn chạy */
let gio: { key: string; end: number; t?: ReturnType<typeof setInterval> } | null = null,
  dangMo: MayBaiHoc | null = null;
let henVe: ReturnType<typeof setTimeout> | undefined, henNhap: ReturnType<typeof setTimeout> | undefined;
const luuSau = () => {
  clearTimeout(henVe);
  henVe = setTimeout(() => store.save(), 400);
};
/* Đóng tab, tải lại trang khi vừa chọn xong: ghi ngay; không có gì chờ ghi thì thôi, kẻo đè tab khác */
const ghiNhap = () => {
  if (!henNhap) return;
  clearTimeout(henNhap);
  henNhap = undefined;
  store.save();
};

/* Phần đang mở: kết quả và bài dở trên máy này đè lên bản vừa về; các phần khác theo bản vừa về */
const mangTheo = (cu: LamBuoi, L: LamBuoi) => {
  const pi = cu.part,
    a = (cu.parts || {})[pi];
  if (!L.parts || Array.isArray(L.parts)) L.parts = {};
  L.self = L.self || {};
  L.part = pi;
  L.redoN = cu.redoN;
  if (a) {
    const b = L.parts[pi];
    L.parts[pi] = { ...b, ...a, res: { ...(b && b.res), ...a.res }, done: !!(a.done || (b && b.done)) };
  }
  (['kq', 'dr', 'writing', 'tv'] as const).forEach((k) => {
    const x = cu[k] as Record<string, unknown> | undefined;
    if (!x) return;
    const y = ((L as unknown as Record<string, unknown>)[k] = { ...(L[k] as object) } as Record<string, unknown>);
    Object.keys(x).forEach((m) => {
      if (m.startsWith(pi + ':')) y[m] = x[m];
    });
  });
};
/* dong-bo.js gọi ngay sau khi nhận bản của máy khác: ghi phần đang làm trên máy này xuống, không chờ học viên bấm tiếp. Trả về true nếu có gì phải gửi lên máy chủ */
A.sauDongBo = () => {
  if (!dangMo) return false;
  const vua = JSON.stringify(store.lesson(dangMo.S.id));
  if (JSON.stringify(dangMo.L) === vua) return false;
  store.save();
  return true;
};
export class MayBaiHoc extends May {
  private cu: LamBuoi | null = null;
  /* Tài khoản đồng bộ về giữa lúc học (dong-bo.js: store.reload) thì store thay cả bản dữ liệu: luôn đọc bản đang dùng, mang theo chỗ đang đứng.
     Giữ bản cũ thì câu làm sau đó ghi vào chỗ không ai lưu */
  get L(): LamBuoi {
    const L = store.lesson(this.S.id) as LamBuoi,
      cu = this.cu;
    if (L !== cu) {
      this.cu = L;
      if (cu) mangTheo(cu, L);
    }
    return L;
  }
  readonly NP: number;
  readonly CID: string;
  readonly khoa: KhoaHoc;
  readonly SS: BuoiHoc[];
  readonly PASS = A.pass(); /* phần sau chỉ mở khi phần trước đạt mốc này (admin › Quy tắc học) */
  G: Lam = moi();
  lan = 0; /* đổi câu, làm lại: thân câu hỏi dựng mới */
  dapAn: string | null = null; /* phần:hoạt động đang mở đáp án (video) */
  /* Mục lục */
  moMucLuc = false;
  moSo = false;
  moBai: Set<string>;
  moChang = new Set<string>();
  xemTocDo: Record<string, string> = {}; /* chặng gốc → mã khóa của tốc độ đang xem bài */
  moNay = true; /* chặng đang học: mở sẵn */
  loiBe: { k?: string; h?: string } = {}; /* lời bé của câu đang mở, giữ lại sau khi chấm: bỏ đi thì cả câu hỏi nhảy lên */
  private lenDau = false;
  private y = 0;
  private nhay: number | null = null; /* bấm số một câu của nhóm nghe chung: cuộn tới câu đó; vừa chấm cả nhóm (-1): cuộn về thanh nghe, lời thoại và câu đầu */
  private giuY = false; /* vẽ lại vì một nút trong trang: trang đứng yên chỗ đang cuộn */
  private yCu = 0;
  private thuGon = false;
  private choDung = ''; /* lượt vẽ trước: câu nào, đã chấm chưa. Bấm trong câu thì qt.js tự giữ tiêu điểm */
  private banPhim = false; /* đang dùng bàn phím */
  private khiCham = () => {
    this.banPhim = false;
  };
  private timer: ReturnType<typeof setInterval> | null = null;
  private rec: MediaRecorder | null = null;
  private motCu: { k: string; q: Cau; v: Cau } | null = null;
  private dt = laDienThoai();

  constructor(
    readonly S: BuoiHoc,
    private part0: number | null,
  ) {
    super();
    const sid = S.id;
    this.NP = S.parts.length;
    this.CID = A.courseOfSession(sid) || A.MAIN_COURSE;
    this.khoa = A.findCourse(this.CID)!;
    this.SS = A.sessionsOf(this.CID) as BuoiHoc[];
    this.moBai = new Set([sid]);
    this.tachBaiCu();
    while (this.L.part > 0 && !this.moKhoa(this.L.part)) this.L.part--;
    this.toiChoDangDo();
    if (!this.G.checked) this.G = this.napNhap();
  }

  /* ---------- Đang ở đâu ---------- */
  PS(pi = this.L.part): LamPhan {
    const ps = this.L.parts[pi] || { qi: 0, res: {}, streak: 0, best: 0, done: false };
    if (pi < this.NP) this.gopGiang(ps, this.S.parts[pi]);
    return pi < this.NP ? (this.L.parts[pi] = ps) : ps; /* mục cuối bài không phải một phần: không ghi vào bài làm */
  }
  /* Bài giảng gộp vào màn của câu viết, câu nói ngay sau nó (A.gopGiang): không đứng ở đó, và xong câu ấy là xong bài giảng */
  private gopGiang(ps: LamPhan, p: BuoiHoc['parts'][number]) {
    if (A.gopGiang(p, ps.qi)) {
      ps.qi++;
      ps.si = undefined;
    }
    Object.keys(ps.res).forEach((k) => {
      const gi = +k - 1;
      if (ps.res[gi] == null && ps.res[+k] != null && A.gopGiang(p, gi)) {
        ps.res[gi] = true;
        (ps.sf = ps.sf || {})[gi] = 1;
      }
    });
  }
  /* Bài giảng hiện bên cạnh câu viết, câu nói đang mở; không có thì null */
  kem(): { gi: number; q: Cau; moi: boolean } | null {
    const qi = this.PS().qi,
      gi = this.L.part < this.NP ? A.kemGiang(this.phan, qi) : -1;
    return gi < 0 ? null : { gi, q: this.phan.pages[gi], moi: gi === qi - 1 && A.gopGiang(this.phan, gi) };
  }
  /* Câu đang mở đã có bài làm dở: điện thoại mở thẳng thẻ Bài làm, học viên khỏi tưởng mất bài */
  coNhap() {
    return !!this.G.text.trim() || !!(this.L.dr || {})[this.khoaCau()];
  }
  get phan() {
    return this.S.parts[this.L.part];
  }
  get cuoiBai() {
    return this.L.part === this.NP;
  }
  hd(gi = this.PS().qi): Cau {
    return this.phan.pages[gi];
  }
  /* Các câu phải đi qua ở một hoạt động: bình thường là tất cả, đang làm lại câu sai thì chỉ các câu ở ps.rq */
  dsCau(gi: number): number[] {
    const q = this.hd(gi),
      f = (this.PS().rq || {})[gi];
    return !A.nhieuCau(q) ? [0] : f && f.length && f.every((i) => q.qs![i]) ? f : q.qs!.map((_, i) => i);
  }
  si(): number {
    const ps = this.PS(),
      D = this.dsCau(ps.qi);
    if (!D.includes(ps.si!)) {
      const i = D.find((x) => !this.ttCau(this.L.part, ps.qi, x));
      ps.si = i == null ? D[0] : i;
    }
    return ps.si!;
  }
  /* Một câu của hoạt động nhiều câu, vẽ như một trang riêng. Câu có đoạn nghe riêng thì đoạn nghe lên thanh nghe đầu trang.
     _len: hoạt động không có đề chung thì câu hỏi lên làm tiêu đề */
  private mot(q: Cau, i: number): Cau {
    const { audio, script, ...c } = q.qs![i] as Cau,
      goc = q.qs![i],
      rieng = audio && !q.audio,
      khongDe =
        !(q.text || []).length &&
        !q.title &&
        !q.instr &&
        !String(q.p || '')
          .replace(/thời gian gợi ý:?\s*\d+ phút\.?/i, '')
          .trim();
    return {
      ...q,
      ...(rieng ? { audio, script } : {}),
      qs: [rieng ? (c as Cau) : goc],
      _o: [i],
      _n: q.qs!.length,
      _stt: A.sttMan(this.phan, this.phan.pages.indexOf(q), i),
      _len: khongDe && !!goc.p && !/^\s*\(/.test(goc.p),
    };
  }
  /* Hoạt động đang mở là các câu nghe chung một đoạn: cả nhóm một màn. Làm lại mà chỉ còn một câu sai thì vẽ như câu lẻ */
  gom() {
    return this.L.part < this.NP && A.gomNghe(this.hd()) && this.dsCau(this.PS().qi).length > 1;
  }
  /* Cả nhóm câu nghe chung, vẽ thành một màn. _st: số thứ tự từng câu trong phần */
  private nhom(q: Cau, D: number[]): Cau {
    const gi = this.phan.pages.indexOf(q);
    return { ...q, qs: D.map((i) => q.qs![i]), _gom: true, _n: q.qs!.length, _st: D.map((i) => A.sttMan(this.phan, gi, i)) };
  }
  /* Số các câu của màn đang mở trong phần: "4", "1–7"; làm lại câu sai thì có thể "2, 5" */
  soMan(): { dau: number; chu: string } {
    const gi = this.PS().qi,
      D = (this.gom() ? this.dsCau(gi) : [this.si()]).map((i) => A.sttMan(this.phan, gi, i)),
      a = D[0],
      b = D[D.length - 1];
    return { dau: a, chu: D.length < 2 ? String(a) : b - a === D.length - 1 ? `${a}–${b}` : D.join(', ') };
  }
  /* Câu đang mở; ở màn hết phần, cuối bài thì không có */
  cau(): Cau {
    const q = this.hd();
    if (!A.nhieuCau(q)) return q;
    const D = this.gom() ? this.dsCau(this.PS().qi) : null,
      k = this.L.part + ':' + this.PS().qi + ':' + (D ? D.join() : this.si());
    if (!this.motCu || this.motCu.k !== k || this.motCu.q !== q) this.motCu = { k, q, v: D ? this.nhom(q, D) : this.mot(q, this.si()) };
    return this.motCu.v;
  }
  coCau() {
    return this.L.part < this.NP && !!this.cau();
  }
  /* Chỗ giữ bài làm của câu đang mở: "phần:hoạt động" hoặc "phần:hoạt động.câu"; nhóm câu nghe chung: ".g" (làm dở; chấm rồi thì vẫn ghi từng câu) */
  khoaCau() {
    const gi = this.PS().qi;
    if (this.gom()) {
      const D = this.dsCau(gi);
      return this.L.part + ':' + gi + '.g' + (D.length < this.hd(gi).qs!.length ? D.join('-') : '');
    }
    return this.L.part + ':' + gi + (this.L.part < this.NP && A.nhieuCau(this.hd(gi)) ? '.' + this.si() : '');
  }
  /* Bài đọc: thẻ đang mở trên điện thoại giữ qua các câu cùng bài */
  khoaDoc() {
    const k = this.kem(); /* các câu viết, nói dùng chung một bài giảng: chung thẻ đang mở */
    return 'ls:' + this.S.id + ':' + this.L.part + ':' + (k ? k.gi : this.PS().qi);
  }
  /* Kết quả từng câu ('' = chưa làm). Hoạt động làm dở thì ps.res còn trống */
  ttCau(pi: number, gi: number, si: number): TrangThaiCau {
    const ps = this.PS(pi),
      q = this.S.parts[pi].pages[gi],
      v = ps.res[gi];
    if (!A.nhieuCau(q)) return v === true ? 'ok' : A.ptOf(v, (ps.pt || {})[gi]) > 0 ? 'some' : v === false ? 'no' : '';
    const W = (ps.qw || {})[gi],
      B = (ps.qb || {})[gi];
    if (B && B.includes(si)) return '';
    if (W && W.includes(si)) return ((this.L.kq || {})[pi + ':' + gi + '.' + si] || {}).pt ? 'some' : 'no';
    return (ps.qn || {})[gi] || v === true ? 'ok' : v === false ? 'no' : '';
  }
  /* Mọi màn của phần đang học, theo thứ tự: [[hoạt động, câu], ...] */
  cacMan(): [number, number][] {
    return this.phan.pages.flatMap((q, gi) => (A.gopGiang(this.phan, gi) ? [] : A.nhieuCau(q) ? q.qs!.map((_, i): [number, number] => [gi, i]) : [[gi, 0] as [number, number]]));
  }
  conMan() {
    return this.cacMan().filter(([gi, i]) => !this.ttCau(this.L.part, gi, i) && (A.nhieuCau(this.hd(gi)) || this.PS().res[gi] == null)).length;
  }
  /* Mọi câu của hoạt động đang mở đã làm */
  xongHD() {
    const ps = this.PS();
    return !A.nhieuCau(this.hd()) || !((ps.qb || {})[ps.qi] || (ps.res[ps.qi] == null ? [0] : [])).length;
  }
  /* Chỗ của câu đang mở, để người soạn và Mentor tìm thấy: cùng số với dãy ô học viên thấy */
  choCau() {
    return 'Câu ' + this.soMan().chu;
  }
  /* Câu liền sau (1), liền trước (-1) trong hoạt động đang mở; hết thì null */
  private keCau(d: 1 | -1) {
    if (this.gom()) return null; /* cả nhóm nằm trên một màn */
    const ps = this.PS(),
      D = ps.qi < this.phan.pages.length ? this.dsCau(ps.qi) : [],
      k = D[D.indexOf(this.si()) + d];
    return k == null ? null : k;
  }
  /* Video chưa xem hết trong phần, -1 = không còn */
  videoCon(ps = this.PS()) {
    return this.phan.pages.findIndex((x, i) => x.kind === 'tvideo' && ps.res[i] === undefined && !!A.tv && A.tv.has(x));
  }

  /* ---------- Mở khóa ---------- */
  diem(pi: number) {
    return A.resPts(this.PS(pi)) / this.S.parts[pi].pages.length;
  }
  /* Phần cần đạt mốc trước khi tới phần pi. Phần luyện thêm và màn cuối bài chỉ chờ phần chính cuối cùng, không chờ nhau */
  truocPhan(s: BuoiHoc, pi: number) {
    return Math.min(pi, A.soChinh(s)) - 1;
  }
  /* Số thứ tự phần ghi ở dòng "Gợi ý: học xong phần ... trước". Phần Học trước, và màn cuối bài có phần Học trước, chờ phần Học trước đầu tiên chưa đạt mốc (cùng luật A.truocMo) */
  soTruoc(s: BuoiHoc, pi: number) {
    if (pi >= s.parts.length || s.parts[pi].truoc) {
      const i = s.parts.findIndex((p, k) => k < pi && !!p.truoc && this.diemCua(s, k) < this.PASS - EPS);
      if (i >= 0) return i + 1;
    }
    return this.truocPhan(s, pi) + 1;
  }
  /* Phần đã làm rồi thì không bao giờ hiện khóa, dù phần trước chưa đạt mốc */
  moKhoa(pi: number) {
    return (
      A.sesFree(this.S.id) ||
      pi === 0 ||
      A.truocMo(this.S, pi) ||
      this.diem(this.truocPhan(this.S, pi)) >= this.PASS - EPS ||
      (pi < this.NP && A.phanCoBai(this.L.parts[pi])) ||
      (pi === this.NP && !!this.L.done)
    );
  }
  baiCua(s: BuoiHoc): Partial<LamBuoi> {
    return s.id === this.S.id ? this.L : ((store.get().lessons || {})[s.id] as LamBuoi) || {};
  }
  diemCua(s: BuoiHoc, pi: number) {
    return A.resPts((this.baiCua(s).parts || {})[pi]) / s.parts[pi].pages.length;
  }
  /* Đang ở trong buổi này rồi thì phần 1 luôn mở */
  phanMo(s: BuoiHoc, si: number, pi: number) {
    return s.id === this.S.id
      ? this.moKhoa(pi)
      : Object.keys(A.bestRes((this.baiCua(s).parts || {})[pi])).length > 0 ||
          (A.sessionUnlocked(si, this.SS) && (A.sesFree(s.id) || pi === 0 || A.truocMo(s, pi) || this.diemCua(s, this.truocPhan(s, pi)) >= this.PASS - EPS));
  }

  /* ---------- Bài làm: nháp, kết quả đã chấm ---------- */
  /* Bài làm lưu trước 23/12/2026 giữ cả hoạt động trong một ô "phần:hoạt động": tách ra từng câu "phần:hoạt động.câu" */
  private tachBaiCu() {
    for (const ten of ['kq', 'dr'] as const) {
      const D: Record<string, Partial<Lam> & { n?: number }> = this.L[ten] || {};
      Object.keys(D).forEach((k) => {
        const m = /^(\d+):(\d+)$/.exec(k),
          P = m && this.S.parts[+m[1]],
          q = P && P.pages[+m![2]],
          cu = D[k],
          sub = ((cu || {}).x || {}).sub;
        if (!q || !A.nhieuCau(q)) return;
        if (sub && sub.length === q.qs!.length && (ten === 'dr' ? A.qt.khop(q, cu.x!) : cu.n === maCau(q)))
          sub.forEach((x, i) => {
            const v = this.motCua(P!, q, i),
              y = v.qs![0];
            if (!A.qt.done(y, x) && !(A.qt.filled(y, x) > 0)) return;
            const g = { x: Object.assign(A.qt.fresh(v), { sub: [x] }) };
            D[k + '.' + i] = ten === 'dr' ? g : { n: maCau(v), res: A.qt.grade(y, x), pt: null, ...g };
          });
        delete D[k];
      });
    }
  }
  private motCua(P: BuoiHoc['parts'][number], q: Cau, i: number) {
    const nay = this.L.part;
    this.L.part = this.S.parts.indexOf(P);
    const v = this.mot(q, i);
    this.L.part = nay;
    return v;
  }
  /* Trạng thái của câu do qt.js vẽ. Video: chỗ đang xem dở, câu đã trả lời giữ trong tiến độ buổi (L.tv); viết nhiều ô: giữ ở L.writing */
  X(): LamXem {
    const { G, L } = this;
    if (G.x) return G.x;
    const q = this.cau(),
      k = this.khoaCau();
    if (q.kind === 'tvideo') {
      const tv = (L.tv = L.tv || {});
      return (G.x = tv[k] = tv[k] || (A.qt.fresh(q) as LamXem));
    }
    const x = A.qt.fresh(q) as LamXem,
      w = q.kind === 'mw' && (L.writing || {})[k];
    if (Array.isArray(w)) x.vals = w.slice();
    return (G.x = x);
  }
  /* Đang làm dở (đã chọn, chưa bấm Kiểm tra) mà thoát hay tải lại trang: lựa chọn giữ ở L.dr, vào lại thấy nguyên. Kiểm tra xong thì bỏ */
  private luuNhap() {
    const { L, G } = this;
    if (L.part >= this.NP || !this.cau()) return;
    const k = this.khoaCau(),
      q = this.cau();
    if (G.checked) return xoa(L.dr, k);
    if (['tvideo', 'write', 'mw', 'speak'].includes(q.kind)) return;
    const d: Record<string, unknown> = {},
      z = moi();
    NHAP.forEach((x) => {
      if (JSON.stringify(G[x]) !== JSON.stringify(z[x])) d[x] = G[x];
    });
    if (G.x) d.x = { ...G.x, rec: false, err: '' };
    if (G.lai && d.x) d.lai = true;
    if (Object.keys(d).length) (L.dr = L.dr || {})[k] = chep(d);
    else xoa(L.dr, k);
    clearTimeout(henNhap);
    henNhap = setTimeout(() => {
      henNhap = undefined;
      store.save();
    }, 300);
  }
  private napNhap(): Lam {
    const g = moi(),
      q = this.L.part < this.NP ? this.cau() : null,
      d = q && (this.L.dr || {})[this.khoaCau()],
      w = q && q.kind === 'write' && (this.L.writing || {})[this.L.part + ':' + this.PS().qi];
    if (q && q._gom) return this.napNhom(g, q);
    if (typeof w === 'string') g.text = w; /* mở thẳng vào câu viết đang dở: bài cũ phải còn, không thì gõ một chữ là đè mất */
    if (!d) return this.napKetQua(g, q);
    try {
      const c = chep(d);
      if (c.x && (!A.qt.khop(q!, c.x) || (c.x.sub && c.x.sub.length !== (q!.qs || []).length))) {
        xoa(this.L.dr, this.khoaCau()); /* nội dung câu đã sửa trong admin (đổi số câu con, đổi giữa bài đọc, video, câu lẻ): bỏ phần dở cũ */
        return this.napKetQua(g, q);
      }
      return Object.assign(g, c);
    } catch {
      return g;
    }
  }
  /* Nhóm câu nghe chung: đã chấm đủ thì mở lại bài đã chấm; mới có vài câu (học dở theo cách một câu một màn trước 29/12/2026) thì điền sẵn các câu đó, làm nốt rồi chấm cả nhóm */
  private napNhom(g: Lam, q: Cau): Lam {
    const { L } = this,
      ps = this.PS(),
      gi = ps.qi,
      goc = L.part + ':' + gi,
      F = this.hd(),
      D = this.dsCau(gi),
      d = (L.dr || {})[this.khoaCau()];
    const lamLai = !!L.redoN || !!(ps.redo && ps.redo.includes(gi)),
      nhap = () => (d && d.x && d.x.sub && d.x.sub.length === q.qs!.length && A.qt.khop(q, d.x) ? Object.assign(g, chep(d)) : null);
    if (lamLai || (d && d.lai)) return nhap() || g;
    const x = A.qt.fresh(q) as LamXem,
      tt = D.map((i) => this.ttCau(L.part, gi, i));
    let du = true,
      co = false;
    D.forEach((i, k) => {
      const cham = tt[k] ? (L.kq || {})[goc + '.' + i] : undefined,
        dung = cham && cham.n === maCau(this.mot(F, i)),
        cu = (dung ? cham : (L.dr || {})[goc + '.' + i]) as Partial<Lam> | undefined,
        s = cu && cu.x && cu.x.sub && cu.x.sub[0];
      if (!dung) du = false;
      if (!s) return;
      co = true;
      x.sub![k] = chep(s);
    });
    if (!du && nhap()) return g; /* đã chấm đủ thì kết quả thắng nháp cũ còn sót (máy khác gửi về) */
    if (!co) return g;
    g.x = x;
    if (du) {
      const n = tt.filter((t) => t === 'ok').length;
      x.script = !(q.text || []).length;
      Object.assign(g, { checked: true, cu: true, res: n === D.length, pt: n && n < D.length ? [n, D.length] : null });
    }
    return g;
  }
  /* Hoạt động đã chấm: giữ câu trả lời và lời giải, mở lại là xem lại được; muốn làm thêm thì bấm Làm lại */
  private luuKetQua(q: Cau) {
    if (khongGiu(q)) return;
    const { G } = this,
      d: Record<string, unknown> = { n: maCau(q), res: G.res, pt: G.pt || null };
    (['picked', 'sel', 'typed', 'mp'] as const).forEach((x) => {
      const v = G[x];
      if (v != null && v !== '' && v !== 0 && !(Array.isArray(v) && !v.length)) d[x] = v;
    });
    if (G.x) d.x = { ...G.x, rec: false, playing: false, nghe: null, err: '' };
    (this.L.kq = this.L.kq || {})[this.khoaCau()] = chep(d);
  }
  private napKetQua(g: Lam, q: Cau | null): Lam {
    const ps = this.PS(),
      { L } = this,
      d = q && (L.kq || {})[this.khoaCau()];
    if (!d || !this.ttCau(L.part, ps.qi, this.si()) || L.redoN || (ps.redo && ps.redo.includes(ps.qi))) return g;
    if (d.n !== maCau(q)) {
      xoa(L.kq, this.khoaCau());
      return g;
    }
    return Object.assign(g, chep(d), { n: undefined, checked: true, cu: true });
  }

  /* ---------- Soạn bài trước khi nói (soan-noi.js): Luyện nói, Tả tranh ---------- */
  soan(q: Cau) {
    return q.kind === 'speak' || q.kind === 'pic'
      ? {
          key: A.sn.key(this.S.id, q.q!, q.pics),
          lim: q.lim || (q.kind === 'pic' ? 45 : 30),
          hints: q.hints,
          gate: true,
          run: q.kind === 'pic' ? ['go', 'ask'].includes(this.X().ph!) : this.G.running,
          done: this.G.checked,
        }
      : null;
  }
  daNoi(q: Cau) {
    return q.kind === 'pic' ? A.qt.done(q, this.X()) : this.G.spoke;
  }
  chiViet(q: Cau) {
    const o = this.soan(q);
    return !!o && !this.daNoi(q) && A.sn.enough(o);
  }

  /* ---------- Nút Kiểm tra ---------- */
  tuItNhat = (q: Cau) => Math.min(40, q.min || 40); /* số từ tối thiểu để nộp */
  chamDuoc(q: Cau): boolean {
    const { G } = this;
    if (coQT(q.kind)) return A.qt.done(q, this.X()) || this.chiViet(q);
    switch (q.kind) {
      case 'mc':
      case 'theory':
      case 'dialogue':
        return G.picked != null;
      case 'order':
        return G.sel.length > 0;
      case 'match':
        return Object.keys(G.mp).length === q.pairs!.length;
      case 'type':
        return G.typed.trim().length > 0;
      case 'cards':
        return G.flipped.length === q.items!.length;
      case 'speak':
        return G.spoke || this.chiViet(q);
      case 'write':
        return A.words(G.text) >= this.tuItNhat(q);
      default:
        return false;
    }
  }
  /* Vì sao chưa bấm được, hay còn thiếu gì: một dòng cạnh nút, nút chính luôn giữ một tên */
  conThieu(q: Cau): string {
    const { G } = this,
      con = (k: string, d: string, n: number) => chu(k, d).replace('{n}', String(n));
    if (chiDoc(q)) return '';
    if (q.kind === 'match') return con('lsMatchBtn', 'Còn {n} cặp chưa nối', q.pairs!.length - Object.keys(G.mp).length);
    if (q.kind === 'seq' || (q.kind === 'order' && q.bank && !(q.dist || []).length)) {
      const n = q.kind === 'seq' ? q.items!.length - (this.X().sel || []).length : q.bank!.length - G.sel.length;
      return n ? con('lsCanXep', 'Còn {n} mảnh chưa xếp', n) : '';
    }
    if (this.chamDuoc(q)) return '';
    if (q._gom) return con('lsCanCau', 'Còn {n} câu chưa làm', q.qs!.filter((c, i) => !A.qt.done(c, this.X().sub![i])).length);
    const c = q.kind === 'passage' ? q.qs![0] : q,
      x: LamXem = coQT(c.kind) ? (q.kind === 'passage' ? (this.X().sub![0] as LamXem) : this.X()) : {};
    if (['fill', 'dd'].includes(c.kind)) {
      const n = (c.blanks || []).filter((_, i) => String((x.vals || [])[i] == null ? '' : x.vals![i]).trim() === '').length;
      if (n) return con('lsCanDien', 'Còn {n} ô chưa điền', n);
    }
    if (q.kind === 'cards') return con('lsCanLat', 'Còn {n} thẻ chưa lật', q.items!.length - G.flipped.length);
    if (q.kind === 'write') return con('lsCanViet', 'Viết từ {n} từ là nộp được', this.tuItNhat(q));
    if (q.kind === 'speak' || q.kind === 'pic') return chu('lsCanNoi', 'Bấm ghi âm và nói để xem bài mẫu');
    return chu('lsCanLam', 'Làm xong rồi bấm nút này');
  }
  tenNutCham(q: Cau): string {
    if (q.kind === 'cards') return 'Đã xem hết';
    if (this.chiViet(q)) return A.uiTx(q.sample ? 'snDone' : 'snDone0');
    if (q.kind === 'speak')
      return !this.G.spoke
        ? chu(q.sample ? 'lsRecFirst' : 'lsRecFirst0', q.sample ? 'Nói xong mới xem mẫu' : 'Bạn nói thử trước nhé')
        : q.sample
          ? 'Xong, xem bài mẫu'
          : 'Xong';
    if (q.kind === 'write') return 'Nộp bài';
    if (chiDoc(q)) return chu('lsRead', 'Đã đọc xong');
    return dangThem(q).doneLabel || 'Kiểm tra';
  }
  noiDung(q: Cau, i: number) {
    const { mp } = this.G;
    return mp[i] != null && norm(q.pairs![mp[i]][1]) === norm(q.pairs![i][1]);
  }

  /* ---------- Chấm ---------- */
  kiemTra() {
    if (!this.coCau()) return;
    const q = this.cau(),
      { G, L } = this;
    if (G.checked || !this.chamDuoc(q)) return;
    G.wrote = this.chiViet(q);
    this.dung();
    G.running = false;
    G.playing = false;
    if (q._gom) this.xongNhom(q);
    else if (coQT(q.kind)) {
      const x = this.X();
      if (A.qt.soft(q, x)) this.xongCau(true);
      else {
        if (q.kind === 'tvideo' && L.tv) delete L.tv[this.khoaCau()];
        const pp = q.kind === 'passage' ? null : A.qt.partial(q, x),
          het = A.qt.grade(q, x);
        this.xongCau(het, !het || !!(pp && pp.right < pp.total), A.qt.raw(q, x));
      }
    } else if (q.kind === 'mc' || q.kind === 'theory' || q.kind === 'dialogue') this.xongCau(G.picked === q.a);
    else if (q.kind === 'order') this.xongCau(norm(G.sel.map((i) => q.bank![i]).join(' ')) === norm(q.a as never));
    else if (q.kind === 'match') {
      const n = q.pairs!.length,
        k = q.pairs!.filter((_, i) => this.noiDung(q, i)).length;
      this.xongCau(k === n, false, { r: k, n });
    } else if (q.kind === 'type') this.xongCau(q.acc!.some((a) => norm(a) === norm(G.typed)));
    else if (q.kind === 'write') {
      (L.writing = L.writing || {})[L.part + ':' + this.PS().qi] = G.text;
      this.xongCau(true);
    } else this.xongCau(true); /* cards, speak */
  }
  /* dungHet: đúng hết; coDung: có phần đúng; y: số ý đúng (A.qt.points), chưa đúng hết mà có ý đúng thì tính điểm theo phần */
  private xongNhom(q: Cau) {
    const x = this.X(),
      D = this.dsCau(this.PS().qi),
      R = D.map((i, k): CauNhom => ({ i, ok: A.qt.grade(q.qs![k], x.sub![k]), y: A.qt.raw(q.qs![k], x.sub![k]), s: x.sub![k] })),
      n = R.filter((r) => r.ok).length;
    this.xongCau(n === D.length, n > 0, { r: n, n: D.length }, R);
    x.script = !(q.text || []).length; /* chấm xong thì lời thoại mở sẵn, học viên ẩn được; đã có bài đọc trên màn thì để học viên tự mở */
  }
  /* nhom: các câu nghe chung một đoạn, chấm cùng lúc */
  private xongCau(dungHet: boolean, coDung?: boolean, y?: { r: number; n: number }, nhom?: CauNhom[]) {
    const { L, G, S } = this,
      ps = this.PS(),
      q = this.cau(),
      F = this.hd(),
      gi = ps.qi,
      si = this.si(),
      nhieu = A.nhieuCau(F),
      k = L.part + ':' + gi,
      R: { i: number; ok: boolean }[] = nhom || [{ i: si, ok: dungHet }],
      cuR = R.map((r) => this.ttCau(L.part, gi, r.i)),
      lanDau = cuR.some((c) => !c) && !ps.again,
      mem = tuCham(q) || (coQT(q.kind) && A.qt.soft(q, this.X())) || chiDoc(q),
      phan = (r: boolean, p?: { r: number; n: number }): [number, number] | null =>
        !r && !mem && p && p.n > 1 && p.r > 0 && A.rule('partial') !== false ? [p.r, p.n] : null,
      pt = phan(dungHet, y);
    const Pt = (ps.pt = ps.pt || {}),
      Qn = (ps.qn = ps.qn || {}),
      Qw = (ps.qw = ps.qw || {}),
      Qb = (ps.qb = ps.qb || {}),
      Sf = (ps.sf = ps.sf || {});
    G.checked = true;
    G.res = dungHet;
    G.pt = pt;
    xoa(L.dr, this.khoaCau());
    if (nhieu) {
      /* Một câu trong hoạt động nhiều câu: ghi ngay câu này; làm đủ các câu thì cả hoạt động mới có kết quả (đạt mốc setPass là qua) */
      const N = F.qs!.length,
        het = F.qs!.map((_, i) => i),
        nay = (i: number) => R.find((r) => r.i === i),
        tt = het.map((i) => {
          const r = nay(i);
          return r ? (r.ok ? 'ok' : 'no') : this.ttCau(L.part, gi, i);
        }),
        W = het.filter((i) => tt[i] === 'no' || tt[i] === 'some'),
        B = het.filter((i) => !tt[i]),
        so = (L.wrong = L.wrong || {}),
        W0 = so[k];
      if (nhom) this.luuNhom(F, nhom, phan);
      else this.luuKetQua(q);
      const sub = het.map((i) => {
        const x = (L.kq || {})[k + '.' + i],
          a = x && x.x && x.x.sub,
          z = W0 && Array.isArray(W0.x) && W0.x.length === N && W0.x[i];
        return a ? a[0] : z || A.qt.fresh(F.qs![i]);
      });
      Qn[gi] = [N - W.length - B.length, N];
      if (W.length) Qw[gi] = W;
      else delete Qw[gi];
      if (B.length) Qb[gi] = B;
      else delete Qb[gi];
      if (!B.length) {
        const d = het.reduce(
            (t, i) => {
              const r = A.qt.raw(F.qs![i], sub[i]);
              return { r: t.r + (tt[i] === 'ok' ? r.n : r.r), n: t.n + r.n };
            },
            { r: 0, n: 0 },
          ),
          by = A.qt.partOn() ? d : { r: N - W.length, n: N },
          qua = !W.length || (by.r / by.n) * 100 >= ((A.rule('setPass') as number) || 90);
        ps.res[gi] = qua;
        const p = phan(qua, by);
        if (p) Pt[gi] = p;
        else delete Pt[gi];
      }
      /* Sổ câu sai: câu sai vào sổ ngay; làm đúng lại thì sổ bớt câu đó, hết câu sai thì sang Đã xong. "Sai n lần" chỉ tăng khi chính câu này sai lại */
      if (A.mistakes && !mem && (!dungHet || (W0 && W0.st === 'open'))) {
        const n0 = (W0 && W0.n) || 0;
        A.mistakes.record(S.id, L.part, gi, F, !W.length, { ...G, x: { sub } }, W.length > 0, Pt[gi]);
        if (W.length) so[k].n = Math.max(1, R.some((r, j) => !r.ok && (cuR[j] === 'no' || cuR[j] === 'some')) ? n0 + 1 : n0);
      }
    } else {
      const pq = !mem && coQT(q.kind) && q.kind !== 'passage' ? A.qt.partial(q, this.X()) : null;
      ps.res[gi] = dungHet;
      [Pt, Qn, Qw, Qb, Sf].forEach((x) => delete x[gi]); /* theo lần làm mới nhất */
      if (pt) Pt[gi] = pt;
      if (mem) Sf[gi] = 1;
      else Qn[gi] = q.kind === 'tvideo' && pq && pq.total + (pq.skip || 0) ? [pq.right, pq.total] : [dungHet ? 1 : 0, 1];
      if (A.mistakes && !mem) A.mistakes.record(S.id, L.part, gi, F, dungHet, G, coDung, pt);
      this.luuKetQua(q);
    }
    if (!mem)
      R.forEach((r) => {
        ps.streak = r.ok ? ps.streak + 1 : 0;
        ps.best = Math.max(ps.best, ps.streak);
      });
    /* sai hẳn, hoặc đúng dưới mốc (partialKeep) */
    const kem = !dungHet && !A.lessonIsTest(this.phan) && !(pt && (pt[0] / pt[1]) * 100 >= (A.rule('partialKeep') as number) - 1e-6);
    store.markDay();
    L.did = Date.now(); /* lúc làm bài thật, khác L.last (mở xem): Trang chủ chỉ đổi kỳ thi theo mốc này (A.lastWork) */
    /* Bài kiểm tra đầu khóa: chốt điểm lần chấm đầu của từng câu, làm lại câu sai không đẩy mốc "mức bạn đang có" lên */
    if (!mem && lanDau && A.lessonIsEntry(this.phan)) {
      const f1 = (ps.f1 = ps.f1 || {});
      if (nhieu) {
        const z = f1[gi] || [0, 0],
          M = R.filter((_, j) => !cuR[j]);
        f1[gi] = [z[0] + M.filter((r) => r.ok).length, z[1] + M.length];
      } else if (!f1[gi]) f1[gi] = [...Qn[gi]];
    }
    G.pop = dungHet && !mem;
    store.save();
    if (!mem && q.kind !== 'tvideo') A.tieng(dungHet ? 'ok' : pt || coDung ? 'some' : 'no'); /* video đã kêu ở từng câu (tvideo.js) */
    if (!mem) A.docChon.cham(this.doc(), dungHet);
    /* Bé ở góc phải phản ứng với tình huống đặc biệt */
    if (!mem && A.buddyEvent) {
      ps.wrongRun = dungHet ? 0 : (ps.wrongRun || 0) + (kem ? 1 : 0);
      if (kem && ps.wrongRun >= 2) A.buddyEvent('wrongStreak');
      else if (dungHet && ps.streak >= 5 && ps.streak % 5 === 0) A.buddyEvent('combo', { n: ps.streak });
    }
    /* Nhịp học: ghi thời gian thao tác tới lúc trả lời (trang không chấm như Flashcard, Speaking, Writing: null) */
    if (A.pace) A.pace.after(A.pace.answer(this.khoaNhip(), mem ? null : nhom ? nhom.filter((r) => r.ok).length * 2 >= nhom.length : dungHet));
  }
  /* Chấm cả nhóm nhưng kết quả ghi từng câu, cùng chỗ với câu lẻ: Sổ câu sai, tiến độ, dãy số câu đọc như cũ */
  private luuNhom(F: Cau, nhom: CauNhom[], phan: (r: boolean, p?: { r: number; n: number }) => [number, number] | null) {
    const { L } = this,
      goc = L.part + ':' + this.PS().qi,
      K = (L.kq = L.kq || {});
    xoa(L.dr, goc);
    nhom.forEach((r) => {
      const v = this.mot(F, r.i);
      K[goc + '.' + r.i] = chep({ n: maCau(v), res: r.ok, pt: phan(r.ok, r.y), x: { ...A.qt.fresh(v), sub: [r.s] } });
    });
  }
  private khoaNhip() {
    return 'l:' + this.S.id + ':' + this.khoaCau();
  }
  /* Bắt đầu đo khi trang đang hiện và chưa trả lời; đã trả lời thì đồng hồ chạy tiếp để đo thời gian đọc giải thích */
  private doNhip() {
    if (!A.pace) return;
    if (!this.coCau()) return A.pace.leave();
    if (this.G.checked) return;
    const ps = this.PS(),
      q = this.cau();
    A.pace.start(this.khoaNhip(), {
      kd: 'l.' + q.kind,
      sk: this.phan.key,
      e: (A.pace.est.lesson(
        q._o && this.si() !== this.dsCau(ps.qi)[0] ? { ...q, text: [], audio: '' } : q,
      ) as number) + (this.kem()?.moi ? (A.pace.est.lesson(this.kem()!.q) as number) : 0) /* từ câu thứ hai của một bài: không tính lại giờ đọc, nghe cả bài */,
      rd: !!this.ttCau(this.L.part, ps.qi, this.si()) || !!(ps.redo && ps.redo.length) || !!this.L.redoN || !!ps.again,
      busy: () => this.G.running || (!!A.tv && A.tv.busy()),
    });
  }

  /* ---------- Đi lại giữa các câu, các phần ---------- */
  private dung() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    A.docChon.huy();
    A.tts.stop();
    A.sn.flush();
    A.qt.stop();
    if (this.rec && this.rec.state === 'recording') this.rec.stop();
    this.G.running = false;
  }
  private datCau(g: Lam) {
    this.G = g;
    this.lan++;
  }
  private napBaiViet() {
    if (!this.coCau() || this.cau().kind !== 'write') return;
    const w = (this.L.writing || {})[this.L.part + ':' + this.PS().qi];
    this.G.text = typeof w === 'string' ? w : '';
  }
  /* gi: hoạt động, si: câu trong hoạt động (bỏ trống: câu chưa làm đầu tiên) */
  private toi(gi: number, si?: number) {
    this.dung();
    if (A.pace) A.pace.leave();
    const ps = this.PS(),
      T = this.phan.pages.length,
      cu = ps.qi,
      docCu = cu < T ? this.khoaDoc() : '';
    ps.qi = Math.max(0, Math.min(T, gi));
    ps.si = si;
    this.PS(); /* rơi vào bài giảng đã gộp thì sang câu của nó */
    if (ps.qi < T) ps.si = this.si();
    this.lenDau = true;
    /* điện thoại: sang bài khác thì đọc bài trước, câu khác của cùng bài thì ở luôn thẻ câu hỏi */
    if (ps.qi === cu || (ps.qi < T && this.khoaDoc() === docCu)) {
      A.rl.set(this.khoaDoc(), null);
      A.rl.tab(this.khoaDoc(), 'q');
    } else if (ps.qi < T) A.rl.reset(this.khoaDoc());
    this.moSo = false;
    if (ps.qi >= T) ps.rq = null;
    this.datCau(this.napNhap());
    if (ps.qi >= T && this.videoCon(ps) < 0) ps.done = true; /* bài giảng mới bỏ qua, chưa xem hết: chưa tính là xong phần */
    this.napBaiViet();
    store.save();
  }
  private toiPhan(pi: number) {
    if (A._demoSid === this.S.id && pi !== A._demoPi) {
      A.loc.hash = A.url.lesson(this.S.id, Math.min(this.NP, pi)); /* link câu mẫu chỉ mở phần đó (soan-noi.js) */
      return;
    }
    const { L } = this;
    this.dung();
    if (A.pace) A.pace.leave();
    L.part = Math.max(0, Math.min(this.NP, pi));
    this.datCau(moi());
    this.dapAn = null;
    if (L.part < this.NP) {
      const ps = this.PS();
      if (ps.qi >= this.phan.pages.length && !ps.done) {
        ps.qi = 0;
        ps.si = undefined;
      }
      this.G = this.napNhap();
    }
    L.last = Date.now();
    store.get().lastLesson = this.S.id;
    store.save();
    this.lenDau = true;
    this.moSo = false;
  }
  /* Vào buổi từ "Học tiếp": tới đúng hoạt động đang dở. Câu vừa chấm xong thì sang câu chưa làm kế tiếp; phần đã xong thì sang phần chưa xong sau nó
     (part0 = mở thẳng một phần từ link: chỉ đi trong phần đó, phần đã xong thì vẫn xem được tổng kết) */
  private toiChoDangDo() {
    const { L, S, NP, part0 } = this;
    if (L.part >= NP || L.redoN) return;
    const chuaLam = (pi: number, tu: number) => {
      const T = S.parts[pi].pages.length,
        x = this.PS(pi);
      for (let k = 0; k < T; k++) {
        const i = (tu + k) % T;
        if (x.top || part0 != null ? x.res[i] == null : A.pgLeft(x, i)) return i;
      }
      return -1;
    };
    let ps = this.PS();
    if (ps.top || (ps.redo && ps.redo.length)) return;
    const T = this.phan.pages.length;
    if (ps.qi < T) {
      const D = this.dsCau(ps.qi),
        con = D.filter((i) => !this.ttCau(L.part, ps.qi, i));
      if (con.length && (ps.res[ps.qi] == null || con.length * 2 > D.length)) {
        if (!con.includes(this.si())) {
          const sau = con.find((i) => i > this.si());
          ps.si = sau != null ? sau : con[0];
        }
        return;
      }
    }
    let i = chuaLam(L.part, Math.min(ps.qi, T) % T);
    /* phần trước đã làm hết, còn câu sai thì vẫn vào phần chưa học; câu sai nằm ở nút Câu sai trên đầu. Cùng thứ tự với A.sesAt */
    if (i < 0 && part0 == null)
      for (let k = 1; k < NP; k++) {
        const pi = (L.part + k) % NP;
        if (this.PS(pi).top) continue;
        i = chuaLam(pi, Math.min(this.PS(pi).qi, S.parts[pi].pages.length - 1));
        if (i < 0) continue;
        if (!this.moKhoa(pi)) A.openSession(S.id, false);
        L.part = pi;
        ps = this.PS(pi);
        break;
      }
    if (i >= 0) {
      ps.qi = i;
      ps.si = undefined;
      ps.si = this.si();
      this.napBaiViet();
    } else if (part0 == null) ps.qi = this.phan.pages.length;
  }
  /* Bấm trong trang: lưu nháp rồi vẽ */
  private xong() {
    this.luuNhap();
    this.veBai();
  }
  /* Vẽ cả bài, địa chỉ trang đi theo phần đang mở */
  veBai = () => {
    if (!this.goc) return;
    this.y = scrollY;
    this.giuY = true;
    this.ve();
    this.giuY = false;
    A.syncPath();
  };
  private thoiOnSai() {
    const { L } = this;
    /* mọi phần vừa ôn, không chỉ phần cuối: còn sót thì phần đó chỉ hiện câu đã ôn */
    Object.values(L.parts || {}).forEach((x) => {
      if (x && !(x.redo && x.redo.length)) x.rq = null;
    });
    Object.keys(L.dr || {}).forEach((k) => {
      if (/\.g\d/.test(k)) delete L.dr![k]; /* bài làm dở của lượt làm lại một số câu trong nhóm */
    });
    L.redoQ = null;
    L.redoN = L.redoAt = L.redoT = L.redoI = 0;
    store.save();
  }
  /* Phần trong buổi đang học: mở luôn, không hỏi lại; lời gợi ý mốc % đã ở mục lục và màn hết phần. Buổi khác thì vẫn hỏi (moTruoc) */
  chonPhan(pi: number) {
    if (this.L.redoN) this.thoiOnSai();
    if (!this.moKhoa(pi)) A.openSession(this.S.id, false);
    this.toiPhan(pi);
    this.moMucLuc = false;
    this.veBai();
  }
  chonCau(gi: number, si: number) {
    const pi = this.L.part;
    this.nhay = si;
    if (gi === this.PS().qi && this.gom() && !this.L.redoN && !(this.PS().redo || []).length) {
      /* câu nằm ngay trên màn đang mở: chỉ cuộn tới, đoạn nghe vẫn chạy */
      this.PS().si = si;
      this.moSo = false;
      return this.veBai();
    }
    if (this.L.redoN) this.thoiOnSai();
    const ps = this.PS();
    ps.redo = ps.rq = null;
    this.toiPhan(pi);
    this.toi(gi, si);
    this.veBai();
  }
  /* Mở trước buổi, phần chưa tới lượt: hỏi nhẹ (A.askSkip), đồng ý thì mở cả buổi đó (hoặc toàn bộ khóa) rồi đi tới */
  private moTruoc(bai: string, ten: string, truoc: string, di: () => void) {
    A.askSkip({ s: ten, prev: truoc }).then((r) => {
      if (!r) return;
      A.openSession(bai, r === 'all');
      A.toast(r === 'all' ? 'Đã mở toàn bộ bài học và phần' : 'Đã mở ' + ten);
      di();
    });
  }
  chonBai(s: BuoiHoc) {
    const { SS } = this,
      si = SS.indexOf(s);
    if (!A.sessionUnlocked(si, SS))
      return this.moTruoc(s.id, 'Bài ' + s.no, 'Bài ' + si, () => {
        this.moBai.add(s.id);
        this.veBai();
      });
    if (!this.moBai.delete(s.id)) this.moBai.add(s.id);
    this.veBai();
  }
  /* Phần của buổi khác trong cùng khóa */
  sangBai(s: BuoiHoc, pi: number) {
    const si = this.SS.indexOf(s),
      di = () => {
        store.lesson(s.id).part = pi;
        store.save();
        A.loc.hash = A.url.lesson(s.id, pi);
      };
    if (!this.phanMo(s, si, pi)) return this.moTruoc(s.id, 'Bài ' + s.no, A.sessionUnlocked(si, this.SS) ? 'phần ' + this.soTruoc(s, pi) : 'Bài ' + si, di);
    di();
  }
  /* Bài chưa tới lượt của chặng khác */
  sangChang(c: KhoaHoc, i: number, tenChang: string) {
    const s = A.sessionsOf(c.id)[i];
    if (s)
      this.moTruoc(s.id, 'Bài ' + s.no + ' của ' + tenChang.replace(/^Chặng/, 'chặng'), 'Bài ' + i + ' chặng đó', () => {
        A.loc.hash = A.url.lesson(s.id);
      });
  }
  private yMucLuc = 0;
  /* Mở: MucLuc.tsx tự cuộn tới bài đang học. Đóng: về lại đúng chỗ đang xem trước khi mở */
  batMucLuc = () => {
    this.moMucLuc = !this.moMucLuc;
    if (this.moMucLuc) this.yMucLuc = scrollY;
    this.veBai();
    if (!this.moMucLuc) requestAnimationFrame(() => scrollTo(0, this.yMucLuc));
  };
  batDaySo = () => {
    this.moSo = !this.moSo;
    this.veBai();
    if (this.moSo) scrollTo(0, 0);
  };
  batChang(ma: string, nay: boolean) {
    if (nay) this.moNay = !this.moNay;
    else if (!this.moChang.delete(ma)) this.moChang.add(ma);
    this.veBai();
  }
  hocChang(c: KhoaHoc) {
    A.startGo(c.exam, c.id);
    this.veBai();
  }
  batMoHet = () => {
    const st = store.get();
    st.unlockAll = !st.unlockAll;
    store.save();
    A.toast(st.unlockAll ? 'Đã mở khóa toàn bộ bài học và phần' : 'Đã bật lại học lần lượt (gợi ý đúng từ ' + A.passPct() + '%)');
    if (!st.unlockAll) {
      while (this.L.part > 0 && !this.moKhoa(this.L.part)) this.L.part--;
      this.datCau(moi());
    }
    this.veBai();
  };

  /* ---------- Nút dưới câu hỏi ---------- */
  bamKiemTra = () => {
    const q = this.cau();
    this.kiemTra();
    this.dapAn = this.L.part + ':' + this.PS().qi;
    if (this.G.checked && q._gom) this.nhay = -1;
    if (this.G.checked && (q.kind === 'cards' || chiDoc(q))) {
      this.dapAn = null; /* thẻ từ, bài giảng: không có gì để chấm nên một nút là sang câu kế */
      return this.tiep();
    }
    this.xong();
  };
  lamLaiCau = () => {
    A.docChon.dung();
    const nhom = this.gom(); /* cả nhóm: kết quả cũ giữ tới lúc chấm lại, bỏ ngang thì không mất câu đã làm */
    if (!nhom) xoa(this.L.kq, this.khoaCau());
    xoa(this.L.dr, this.khoaCau());
    this.dapAn = null;
    this.datCau(nhom ? { ...moi(), lai: true } : moi());
    if (nhom) this.nhay = -1;
    store.save();
    this.xong();
  };
  truoc = () => {
    if (this.L.redoN) this.thoiOnSai();
    const c = this.keCau(-1);
    if (c != null) this.toi(this.PS().qi, c);
    else {
      let gi = Math.max(0, this.PS().qi - 1);
      if (gi && A.gopGiang(this.phan, gi)) gi--;
      this.toi(gi, A.gomNghe(this.hd(gi)) ? undefined : this.dsCau(gi).slice(-1)[0]);
    }
    this.xong();
  };
  /* Tiếp tục, Bỏ qua, mũi tên phải. bo: đã trả lời hộp hỏi "chấm luôn hay bỏ" */
  tiep = (bo?: boolean) => {
    const { L, G } = this,
      ps = this.PS(),
      T = this.phan.pages.length,
      q = ps.qi < T ? this.cau() : null;
    if (L.redoN) {
      this.tiepOnSai();
      return this.xong();
    }
    if (q && q.kind === 'tvideo' && !G.checked && ps.res[ps.qi] === undefined && A.tv!.has(q)) return this.hoiBoVideo();
    if (
      q &&
      !G.checked &&
      bo !== true &&
      !this.ttCau(L.part, ps.qi, this.si()) &&
      coQT(q.kind) &&
      !chiDoc(q) &&
      !A.qt.soft(q, this.X()) &&
      q.kind !== 'tvideo' &&
      this.chamDuoc(q)
    )
      return this.hoiBoCau();
    if (q && G.checked && !G.cu && !(ps.redo && ps.redo.length)) {
      /* Vừa làm bù một câu mà câu kế đã làm rồi: sang thẳng câu chưa làm tiếp theo, hết thì về màn cuối phần */
      const M = this.cacMan(),
        i = this.gom() ? M.map(([g]) => g).lastIndexOf(ps.qi) : M.findIndex(([g, s]) => g === ps.qi && s === this.si()),
        ke = M[i + 1];
      if (ke && this.ttCau(L.part, ke[0], ke[1])) {
        const k = M.slice(i + 1).find(([g, s]) => !this.ttCau(L.part, g, s));
        if (k) this.toi(k[0], k[1]);
        else this.toi(T);
        return this.xong();
      }
    }
    const c = q ? this.keCau(1) : null;
    if (c != null) this.toi(ps.qi, c);
    else if (ps.redo && ps.redo.length) {
      const n = ps.redo.find((x) => x > ps.qi);
      if (n == null) {
        ps.redo = null;
        this.toi(T);
      } else this.toi(n);
    } else this.toi(ps.qi + 1);
    this.xong();
  };
  /* Đang ôn câu sai từ Sổ câu sai: chạy lần lượt các câu, có thể qua nhiều phần */
  private tiepOnSai() {
    const { L, S, NP } = this,
      c = this.keCau(1),
      nx = c == null && L.redoQ && L.redoQ.shift();
    L.redoI = (L.redoI || 1) + (this.gom() ? this.dsCau(this.PS().qi).length : 1);
    if (c != null) return this.toi(this.PS().qi, c);
    if (nx) {
      L.redoAt!++;
      this.toiPhan(nx[0]);
      return this.toi(nx[1]);
    }
    const n = L.redoT || L.redoN!,
      bk = L.back;
    this.thoiOnSai();
    this.PS().rq = null;
    A.toast(n > 1 ? 'Bạn đã làm lại xong ' + n + ' câu' : 'Bạn đã làm lại xong');
    /* về đúng phần đang học dở trước khi ôn, hết việc mới tới Tự đánh giá */
    if (bk && bk[0] < NP) L.part = bk[0];
    delete L.back;
    const at = A.sesAt(S);
    if (at < 0) return this.toiPhan(NP);
    if (!this.moKhoa(at)) A.openSession(S.id, false);
    const p1 = this.PS(at),
      T1 = S.parts[at].pages.length,
      cung = !!bk && at === bk[0],
      tiep =
        cung && p1.qi < T1 && !A.pgLeft(p1, p1.qi); /* hoạt động vừa làm lại đã chấm rồi thì sang việc kế hay màn tổng kết, không bắt bấm Tiếp tục hai lần */
    if (!cung) p1.qi = 0;
    let qi = Math.min(p1.qi, T1 - 1);
    if (tiep) {
      qi = p1.qi + 1;
      while (qi < T1 && !A.pgLeft(p1, qi)) qi++;
    }
    this.toiPhan(at);
    this.toi(qi);
    this.toiChoDangDo();
  }
  /* Bỏ qua giữa bài giảng: hỏi lại, vì chưa xem hết thì chưa có kết quả. Không vẽ lại, bài giảng giữ nguyên chỗ đang dừng */
  private hoiBoVideo() {
    const chay = A.tv!.hold(),
      e = (k: string, d: string) => A.esc(chu(k, d));
    A.dialog({
      title: e('tvSkipT', 'Bỏ qua bài giảng?'),
      art: A.cam('think', 72),
      cls: 'dlg-sm dlg-skip',
      html: `<p class="muted">${e('tvSkipX', 'Bạn chưa xem hết nên phần này chưa được tính. App nhớ chỗ đang xem để bạn quay lại sau.')}</p><button type="button" class="btn b-link skip-all" data-dlg="skip">${e('tvSkipGo', 'Vẫn bỏ qua')}</button>`,
      ok: e('tvSkipBack', 'Xem tiếp'),
    }).then((r) => {
      if (r === 'skip' && this.goc) {
        this.toi(this.PS().qi + 1);
        this.veBai();
      } else chay();
    });
  }
  /* Đã chọn đáp án mà bấm Bỏ qua: hỏi chấm luôn hay bỏ, câu đã chọn không mất lặng lẽ */
  private hoiBoCau() {
    const e = (k: string) => A.esc(A.uiTx(k));
    A.dialog({ title: e('boQuaT'), html: `<p class="muted">${e('boQuaX')}</p>`, ok: e('boQuaCham'), cancel: e('boQuaBo'), cancelV: 'bo', cls: 'dlg-dam' }).then(
      (v) => {
        if (!v || !this.goc) return;
        if (v === 'bo') return this.tiep(true);
        this.kiemTra();
        this.dapAn = this.L.part + ':' + this.PS().qi;
        this.veBai();
      },
    );
  }
  sangCau = () => {
    const t = this.goc!.querySelector<HTMLElement>('[data-rltab=q]');
    if (t) t.click();
  };
  moNhanXet = () => {
    this.thuGon = false;
    this.gonNhanXet(true);
  };

  /* ---------- Màn hết phần ---------- */
  /* Hoạt động còn câu sai (kể cả bài nhiều câu đã đạt mốc). Hoạt động chưa làm không tính là sai */
  private hdSai() {
    const ps = this.PS();
    return this.phan.pages
      .map((_, i) => i)
      .filter((i) => {
        if (ps.res[i] === false || (ps.qw && ps.qw[i])) return true;
        if (!ps.qn || !ps.qn[i] || ps.res[i] == null) return false;
        const z = A.qnOf(this.phan.pages[i], ps.qn[i]);
        return z[0] < z[1];
      });
  }
  lamLaiSai = () => {
    if (this.L.redoN) this.thoiOnSai();
    const ps = this.PS(),
      w = this.hdSai();
    if (!w.length) return;
    const rq: Record<number, number[]> = (ps.rq = {});
    ps.redo = w;
    w.forEach((i) => {
      const s = ps.qw && ps.qw[i],
        b = ps.qb && ps.qb[i];
      if (s) rq[i] = s.concat(b || []).sort((x, y) => x - y);
      else if (b) rq[i] = b.slice();
      xoa(this.L.dr, this.L.part + ':' + i);
    });
    ps.streak = 0;
    this.toi(w[0], this.dsCau(w[0])[0]);
    this.xong();
  };
  /* Làm nốt câu chưa làm đầu tiên */
  lamNot = () => {
    const m = this.cacMan().find(([gi, i]) => !this.ttCau(this.L.part, gi, i));
    if (m) this.toi(m[0], m[1]);
    this.xong();
  };
  phanKe = () => this.chonPhanKe();
  private chonPhanKe() {
    const pi = this.L.part + 1;
    if (!this.moKhoa(pi)) {
      A.openSession(this.S.id, false);
      this.moMucLuc = false;
    }
    this.toiPhan(pi);
    this.xong();
  }
  /* Làm lại cả phần = luyện thêm (docs/10 mục 27): kết quả đang ghi nhận cất vào ps.top và vẫn dùng cho tiến độ, mở khóa (A.bestRes).
     Làm xong lượt mới, màn cuối phần hỏi dùng kết quả mới hay giữ kết quả cũ. Đang làm lại dở mà bấm lại thì ps.top giữ nguyên. */
  lamLaiPhan = () => {
    const { L } = this,
      ps = this.PS(),
      trang = this.phan.pages,
      n = Object.keys(ps.res).length + Object.keys(ps.qn || {}).filter((i) => ps.res[+i] == null).length,
      coCu = !!ps.top;
    const chay = () => {
      if (L.redoN) this.thoiOnSai();
      this.dung();
      if (A.pace) A.pace.leave();
      /* Câu sai chưa có trong Sổ câu sai (dữ liệu cũ) thì ghi vào sổ trước khi bắt đầu lượt mới */
      const W = (L.wrong = L.wrong || {});
      Object.keys(ps.res).forEach((gi) => {
        const k = L.part + ':' + gi,
          q = trang[+gi];
        if (ps.res[+gi] === false && !W[k] && q && !tuCham(q)) W[k] = { u: '', st: 'open', t: Date.now(), n: 1 };
      });
      if (!coCu && n)
        Object.assign(ps, {
          top: { ...ps.res },
          topPt: { ...ps.pt },
          topDone: !!ps.done,
          topQi: ps.qi,
          topBest: ps.best || 0,
          topQn: { ...ps.qn },
          topQw: { ...ps.qw },
          topQb: { ...ps.qb },
          topSf: { ...ps.sf },
          rsV: 2,
        });
      Object.assign(ps, {
        qi: 0,
        si: undefined,
        res: {},
        pt: {},
        streak: 0,
        best: 0,
        done: false,
        redo: null,
        rq: null,
        qn: {},
        qw: {},
        qb: {},
        sf: {},
        again: 1,
      });
      xoa(L.dr, L.part + ':');
      xoa(L.kq, L.part + ':');
      this.datCau(moi());
      store.save();
      this.veBai();
    };
    if (!n && !coCu) return chay();
    const t = A.partTally(this.phan, ps),
      f = (k: string, d: string) =>
        A.esc(chu(k, d))
          .replace(/\{ok\}/g, String(t.n ? t.ok : t.done))
          .replace(/\{n\}/g, String(t.n || trang.length)),
      loi = coCu
        ? f('rsBodyAgain', 'Nếu bắt đầu lại, bạn làm từ hoạt động 1. Kết quả hiện tại ({ok}/{n}) vẫn được giữ.')
        : f('rsBody', 'Kết quả hiện tại ({ok}/{n}) vẫn được giữ. Làm xong, bạn chọn kết quả mới hoặc cũ.');
    A.dialog({
      title: A.esc(chu('rsTitle', 'Làm lại phần này từ đầu?')),
      html: `<p class="muted">${loi}</p>`,
      art: A.cam('think', 72),
      ok: A.esc(chu('rsOk', 'Làm lại từ đầu')),
      cancel: A.esc(chu('rsCancel', 'Thôi, giữ nguyên')),
    }).then((ok) => {
      if (ok) chay();
    });
  };
  /* Màn cuối lượt làm lại: chọn kết quả ghi nhận */
  chonKetQua(moiHon: boolean) {
    const ps = this.PS(),
      T = this.phan.pages.length;
    if (!ps.top) return;
    if (!moiHon) {
      /* Giữ kết quả cũ: trả lại cả combo của lần cũ */
      const xongCu = !!ps.topDone;
      Object.assign(ps, {
        best: ps.topBest || 0,
        res: ps.top,
        pt: ps.topPt || {},
        qn: ps.topQn || {},
        qw: ps.topQw || {},
        qb: ps.topQb || {},
        sf: ps.topSf || {},
        rq: null,
        redo: null,
        done: xongCu,
        qi: xongCu ? T : Math.min(T, ps.topQi != null ? ps.topQi : Object.keys(ps.top).length),
      });
    }
    (['top', 'topPt', 'topQn', 'topQw', 'topQb', 'topSf', 'topDone', 'topQi', 'topBest', 'rsV', 'again'] as const).forEach((k) => delete ps[k]);
    store.save();
    A.toast(moiHon ? chu('rsKeptNew', 'Đã dùng kết quả mới') : chu('rsKeptOld', 'Đã giữ kết quả cũ'));
    this.xong();
  }
  xemTiepVideo(gi: number) {
    this.toi(gi);
    this.xong();
  }

  /* ---------- Màn cuối bài học ---------- */
  tuDanhGia(i: number, v: number) {
    this.L.self[i] = this.L.self[i] === v ? null : v;
    store.save();
    this.veBai();
  }
  hoanThanh = () => {
    const { L, S } = this;
    L.done = true;
    store.markDay();
    if (A.buddyEvent) A.buddyEvent('sessionDone');
    A.toast('Hoàn thành Bài ' + S.no + '!');
    store.save();
    this.veBai();
    const x = this.goc!.querySelector('.ses-next');
    if (x) x.scrollIntoView({ block: 'center' });
    /* Vừa đủ điều kiện danh hiệu (vd. xong buổi cuối khóa): màn nhận danh hiệu */
    if (A.titles && A.titles.pending()) A.titles.check(450);
  };
  toiBaiNop = () => {
    const x = document.getElementById('hw-box'),
      h = x && (x.querySelector('.hw-task') || x);
    if (h) h.scrollIntoView({ block: 'center' });
  };

  /* ---------- Hỏi Mentor: kèm sẵn chỗ học, đề câu, đáp án đã chọn (và đáp án đúng nếu đã kiểm tra) ---------- */
  hoiMentor = () => {
    const { S, L, G } = this;
    if (this.cuoiBai) {
      A.mentorAsk({ where: `Bài ${S.no} · ${S.title || ''} · Cuối bài học`.replace(' ·  ·', ' ·'), title: A.mq!.tx('selfBtn') });
      return;
    }
    const q = this.cau(),
      qt = coQT(q.kind),
      pa = (i?: number | null) => (q.opts && i != null && q.opts[i] != null ? 'ABCD'[i] + '. ' + q.opts[i] : ''),
      cua = qt
        ? G.checked
          ? A.qt.userText(q, G.x)
          : ''
        : q.opts
          ? pa(G.picked)
          : q.kind === 'type'
            ? G.typed
            : q.kind === 'order' && q.bank
              ? G.sel.map((i) => q.bank![i]).join(' ')
              : '';
    A.mentorAsk({
      where: `Bài ${S.no} · Phần ${L.part + 1} (${this.phan.name}) · ${this.choCau()}`,
      part: q.audio ? 'listen' : this.phan.name,
      q: [q.p || q.instr || '', q.s || q.ctx || ''].filter(Boolean).join(' · '),
      mine: String(cua || '').trim(),
      right: G.checked && q.opts && q.a != null ? pa(q.a) : '',
      opts: q.opts,
      key: q.opts && typeof q.a === 'number' ? pa(q.a) : qt ? A.qt.answerText(q) : '',
    });
  };

  /* ---------- Đọc đáp án khi bấm chọn (src/js/doc-chon.js) ---------- */
  /* i: câu thứ mấy trong nhóm nghe chung; từng câu của nhóm đọc như câu lẻ */
  doc(i?: number) {
    if (!this.coCau()) return null;
    const q = this.cau();
    return A.docChon.cau(this.phan, q._gom && i != null ? { ...q, qs: [q.qs![i]] } : q);
  }
  loa = (dapAn: string, i?: number) => A.docChon.loa(this.doc(i), dapAn);
  private dangNghe() {
    const x = this.G.x as (LamXem & { nghe?: number | null }) | undefined;
    return this.G.playing || !!(x && (x.playing || x.nghe != null));
  }
  private docDapAn(dapAn: unknown, i?: number) {
    A.docChon.chon(this.doc(i), dapAn, this.dangNghe());
  }

  /* ---------- Làm bài ---------- */
  chon(i: number) {
    if (this.G.checked) return this.docDapAn(this.cau().opts![i]); /* chấm rồi: chỉ nghe lại */
    this.G.picked = i;
    this.docDapAn(this.cau().opts![i]);
    this.xong();
  }
  ghep(i: number) {
    const { G } = this;
    if (G.checked || G.sel.includes(i)) return;
    G.sel.push(i);
    this.xong();
  }
  go1(vt: number) {
    if (this.G.checked) return;
    this.G.sel.splice(vt, 1);
    this.xong();
  }
  /* Bấm lại thì úp xuống để tự nhớ lại; vẫn tính là đã lật */
  lat(i: number) {
    const { G } = this,
      up = (G.up = G.up || []);
    if (!G.flipped.includes(i)) G.flipped.push(i);
    else if (up.includes(i)) up.splice(up.indexOf(i), 1);
    else up.push(i);
    this.xong();
  }
  /* Nối cặp: chọn một ô mỗi bên là thành cặp; bấm lại ô đã nối là gỡ ra */
  noi(ben: 'L' | 'R', i: number) {
    const { G } = this;
    if (G.checked) return;
    const cu = ben === 'L' ? (G.mp[i] != null ? i : null) : Object.keys(G.mp).find((k) => G.mp[+k] === i);
    if (cu != null) {
      delete G.mp[+cu];
      G.l = G.r = null;
    } else {
      if (ben === 'L') G.l = G.l === i ? null : i;
      else G.r = G.r === i ? null : i;
      if (G.l != null && G.r != null) {
        G.mp[G.l] = G.r;
        G.l = G.r = null;
      }
    }
    this.xong();
  }
  tich(i: number) {
    this.G.checks[i] = !this.G.checks[i];
    this.xong();
  }
  goDapAn(v: string) {
    this.G.typed = v;
    this.luuNhap();
    this.nhip('go');
  }
  goBaiViet(v: string) {
    this.G.text = v;
    /* Tự lưu nháp bài viết: rời trang hay tải lại vẫn còn */
    (this.L.writing = this.L.writing || {})[this.L.part + ':' + this.PS().qi] = v;
    luuSau();
    this.nhip('go');
  }
  phat(chuDoc: string) {
    const { G } = this;
    if (G.playing) {
      A.tts.stop();
      G.playing = false;
    } else if (
      A.tts.play(chuDoc, () => {
        G.playing = false;
        this.veBai();
      })
    )
      G.playing = true;
    else {
      G.showScript = true;
      G.hideDlg = false;
      A.toast('Trình duyệt này chưa hỗ trợ đọc to nên app đã mở lời thoại cho bạn.');
    }
    this.xong();
  }
  batLoiThoai() {
    const { G } = this;
    if (this.cau().kind === 'dialogue') G.hideDlg = !G.hideDlg;
    else G.showScript = !G.showScript;
    this.xong();
  }
  batDapAn = () => {
    const k = this.L.part + ':' + this.PS().qi;
    this.dapAn = this.dapAn === k ? null : k;
    this.xong();
  };
  /* Tính giờ nói; trình duyệt cho phép micro thì ghi âm luôn, không thì chỉ tính giờ */
  noiGhi = () => {
    const { G } = this,
      lim = this.cau().lim || 30;
    if (G.running) {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      G.running = false;
      if (this.rec && this.rec.state === 'recording') this.rec.stop();
      return this.xong();
    }
    if (G.time == null || G.time <= 0) G.time = lim;
    G.running = true;
    G.spoke = true;
    if (navigator.mediaDevices && window.MediaRecorder && !this.rec)
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((luong) => {
          const tat = () => luong.getTracks().forEach((t) => t.stop());
          if (!G.running || this.G !== G || !this.goc || this.rec) return tat(); /* cho phép micro chậm: đã sang câu khác, đã rời màn, hoặc bấm nói lần nữa */
          const khuc: Blob[] = [],
            rec = (this.rec = new MediaRecorder(luong));
          rec.ondataavailable = (e) => khuc.push(e.data);
          rec.onstop = () => {
            tat();
            G.audioURL = URL.createObjectURL(new Blob(khuc, { type: rec.mimeType || 'audio/webm' }));
            this.rec = null;
            this.veBai();
          };
          rec.start();
        })
        .catch(() => {}); /* không có quyền micro: vẫn tính giờ */
    this.timer = setInterval(() => {
      G.time! -= 1;
      if (G.time! > 0) return this.nhip();
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      G.running = false;
      G.time = 0;
      if (this.rec && this.rec.state === 'recording') this.rec.stop();
      this.veBai();
    }, 1000);
    this.xong();
  };

  /* ---------- Bấm giờ theo lời dặn ---------- */
  private khoaGio() {
    return this.S.id + ':' + this.L.part + ':' + this.PS().qi;
  }
  dangBamGio() {
    return !!gio && gio.key === this.khoaGio();
  }
  gioCon() {
    return gio ? Math.max(0, Math.ceil((gio.end - Date.now()) / 1000)) : 0;
  }
  bamGio(phut: number) {
    if (gio) clearInterval(gio.t);
    const me = (gio = { key: this.khoaGio(), end: Date.now() + phut * 60000 } as NonNullable<typeof gio>);
    me.t = setInterval(() => {
      const M = dangMo,
        dung = !!M && M.dangBamGio();
      if (dung) M!.nhip();
      if (me.end > Date.now()) return;
      clearInterval(me.t);
      if (dung) A.toast(chu('lsClockSay', 'Hết giờ rồi. Bạn làm nốt các câu còn lại rồi xem mình đúng bao nhiêu nhé.'));
    }, 500);
    this.veBai();
  }
  thoiGio = () => {
    if (gio) clearInterval(gio.t);
    gio = null;
    this.veBai();
  };

  /* ---------- Video tương tác (views/tvideo.js) ---------- */
  gan1Video(o: HTMLElement) {
    const { S, L } = this;
    A.tv!.mount(o, this.cau(), this.X(), {
      title: {
        k: chu('tvTitle', 'Bài {buoi} · Phần {phan}')
          .replace('{buoi}', String(S.no))
          .replace('{phan}', String(L.part + 1)),
        t: this.phan.title || this.phan.name,
      },
      save: () => store.save(),
      end: () => {
        if (this.X().rv) {
          this.G.checked = true;
          this.G.rv = true;
          delete L.tv![this.khoaCau()];
        } else this.kiemTra();
        this.dapAn = this.khoaCau();
        this.veBai();
      },
    });
  }
  /* Xem lại để ôn: không ghi điểm */
  private xemLaiVideo() {
    const tv = (this.L.tv = this.L.tv || {});
    this.toi(this.PS().qi);
    this.G.checked = false;
    this.G.x = tv[this.khoaCau()] = Object.assign(A.qt.fresh(this.cau()), { rv: true });
    this.veBai();
  }

  /* ---------- Mảnh còn là chuỗi HTML: câu hỏi của qt.js, chỗ soạn bài nói, ô tốc độ ở mục lục, nút Hỏi Mentor ---------- */
  bam(b: HTMLElement) {
    const d = { ...b.dataset },
      { G } = this;
    if (d.stgsp) {
      const [g, c] = d.stgsp.split(':');
      this.xemTocDo[g] = c;
      this.veBai();
      const x = this.goc!.querySelector<HTMLElement>(`[data-stgsp="${CSS.escape(d.stgsp)}"]`);
      if (x) x.focus({ preventScroll: true });
      return;
    }
    if (d.act === 'askmentor') return this.hoiMentor();
    if (!this.coCau()) return;
    const q = this.cau();
    if (d.act === 'tvagain') return this.xemLaiVideo();
    if (d.sn) {
      const o = this.soan(q);
      if (o) A.sn.click(b.dataset, o);
      return this.veBai();
    }
    if (!d.qa || !coQT(q.kind)) return;
    if (G.checked && ['pick', 'tog'].includes(d.qa)) return this.docDapAn(((q.kind === 'passage' ? q.qs![+d.qi!] : q).opts || [])[+d.qv!], +d.qi!); /* chấm rồi: chỉ nghe lại */
    if (G.checked && !['pplay', 'pscript', 'arplay', 'ck'].includes(d.qa) && !(G.wrote && d.qa === 'rrec')) return;
    if (!A.qt.click(q, this.X(), b.dataset, this.veBai)) return;
    if (['pick', 'tog', 'chip'].includes(d.qa)) {
      const con = q.kind === 'passage' ? q.qs![+d.qi!] : q,
        x = (q.kind === 'passage' ? this.X().sub![+d.qi!] : this.X()) as LamXem & { picks?: number[] };
      if (d.qa === 'chip') this.docDapAn(d.qv, +d.qi!);
      else if (d.qa === 'pick' || (x.picks || []).includes(+d.qv!)) this.docDapAn((con.opts || [])[+d.qv!], +d.qi!);
    }
    if (d.qa === 'pplay' || d.qa === 'arplay') G.playing = false;
    this.xong();
    if (this.coCau() && this.cau() === q) A.qt.refocus(this.goc, d);
  }
  phim(e: KeyboardEvent) {
    this.banPhim = true;
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229 /* Safari: Enter để chốt chữ tiếng Việt */) return;
    const o = e.target as HTMLElement;
    if (e.repeat && o.closest('button')) return e.preventDefault(); /* giữ phím Enter: không chấm rồi sang luôn câu sau */
    if (o.dataset.qin && o.tagName === 'INPUT' && this.coCau() && this.gom() && !this.G.checked) {
      /* nhóm câu nghe chung có nhiều ô gõ: Enter sang ô kế, ô cuối thì chấm nếu đã đủ */
      e.preventDefault();
      const ds = [...this.goc!.querySelectorAll<HTMLInputElement>('.qt-pass input[data-qin]')],
        ke = ds[ds.indexOf(o as HTMLInputElement) + 1];
      if (ke) ke.focus();
      else if (this.chamDuoc(this.cau())) this.bamKiemTra();
      return;
    }
    if (o.id !== 'ans' || !this.coCau() || this.G.checked) return;
    e.preventDefault();
    if (e.repeat) return;
    this.kiemTra();
    this.veBai();
  }
  goChu(o: HTMLInputElement) {
    if (!this.coCau()) return;
    const q = this.cau(),
      s = this.soan(q);
    if (o.id === 'sn-t' && s) {
      A.sn.input(o, s);
      return this.nhip('go');
    }
    if (!o.dataset || o.dataset.qin == null) return;
    if (this.G.checked || !coQT(q.kind)) return;
    const x = this.X();
    A.qt.input(q, x, o);
    if (o.dataset.qin === 'dd' && o.value) this.docDapAn(o.value, +o.dataset.qi!);
    if (q.kind === 'mw') {
      (this.L.writing = this.L.writing || {})[this.khoaCau()] = x.vals!.slice();
      luuSau();
    }
    this.luuNhap();
    this.nhip('go');
  }

  /* ---------- Sau mỗi lần vẽ ---------- */
  sauVe() {
    const goc = this.goc;
    if (!goc) return;
    A.sqFit(goc);
    if (A.rlTop) A.rlTop();
    if (this.lenDau) {
      this.lenDau = false;
      this.cuonToiCau(goc);
      this.yCu = scrollY;
    } else if (this.giuY) scrollTo(0, this.y);
    if (this.nhay != null) {
      const k = this.gom() ? this.dsCau(this.PS().qi).indexOf(this.nhay) : -1,
        dau = this.nhay < 0,
        o = dau ? goc.querySelector<HTMLElement>('.qt-pass') : k >= 0 ? goc.querySelectorAll<HTMLElement>('.qt-pass .eq')[k] : null;
      this.nhay = null;
      if (o && (k > 0 || o.getBoundingClientRect().top < 0)) {
        const nut = dau ? null : goc.querySelector('.qt-pass :is(.au-top,.gom-au>.audio)'),
          h = goc.querySelector('.l-top'),
          cao = (h ? h.getBoundingClientRect().height : 0) + (nut && getComputedStyle(nut).position === 'sticky' ? nut.getBoundingClientRect().height : 0);
        scrollTo(0, Math.max(0, Math.round(scrollY + o.getBoundingClientRect().top - cao - 20)));
        this.yCu = scrollY;
      }
    }
    this.gonNhanXet(true);
    A.sn.after(goc);
    this.doNhip();
    /* Nút Hỏi Mentor câu này vừa hiện (vd. từ màn tổng kết phần sang câu hỏi): cho tour chạy bước mới chưa xem */
    if (A.tourCheck && goc.querySelector('[data-tour-at="ask-mentor"]')) A.tourCheck();
    const a = document.getElementById('ans') as HTMLInputElement | null;
    if (a && !this.G.checked && document.activeElement !== a) {
      a.focus({ preventScroll: true });
      a.setSelectionRange(a.value.length, a.value.length);
    }
    /* Dùng bàn phím, nút vừa bấm đã mất khỏi trang: chấm xong thì đứng ở Tiếp tục, sang câu mới thì đứng ở đề bài */
    const cho = this.lan + (this.G.checked ? '.x' : ''),
      doi = cho !== this.choDung;
    this.choDung = cho;
    if (doi && this.banPhim && document.activeElement === document.body) {
      const o = goc.querySelector<HTMLElement>(this.G.checked ? '.fb-bar [data-act=next]' : '.q-de h3');
      if (o) o.focus({ preventScroll: true });
    }
  }
  /* Sang hoạt động khác: đầu thẻ câu hỏi nằm ngay dưới thanh trên cùng. Đang ở đầu trang mà thẻ nằm trong nửa trên màn thì đứng yên, để mũi tên không chạy khỏi con trỏ */
  private cuonToiCau(goc: HTMLElement) {
    const c = goc.querySelector('.card.quiz'),
      z = A.zf ? A.zf() : 1,
      h = goc.querySelector('.l-top'),
      chua = (h ? h.getBoundingClientRect().height : 0) + 8;
    if (!c) return scrollTo(0, 0);
    const at = scrollY + c.getBoundingClientRect().top;
    scrollTo(0, at < innerHeight * (this.y < 2 ? 0.45 : 0.3) * z ? 0 : Math.max(0, Math.round(at - chua)));
  }
  /* Điện thoại: người học cuộn lên xem lại câu thì thanh phản hồi thu còn một dòng; cuộn xuống tới cuối thẻ hoặc chạm vào thì mở lại */
  private gonNhanXet(giu: boolean) {
    const f = this.goc && this.goc.querySelector('.card.quiz>.fb-bar');
    if (!f) {
      this.thuGon = false;
      return;
    }
    if (!giu) {
      const d = scrollY - this.yCu;
      this.yCu = scrollY;
      if (d < -6) this.thuGon = true;
    }
    if ((f.parentNode as Element).getBoundingClientRect().bottom <= innerHeight + 4) this.thuGon = false;
    f.classList.toggle('mini', this.thuGon && laDienThoai());
  }
  private khiCuon = () => this.gonNhanXet(false);
  private khiDoiCo = () => {
    if (laDienThoai() === this.dt) return;
    this.dt = laDienThoai();
    this.veBai();
  };
  protected vao() {
    dangMo = this;
    this.y = scrollY;
    if (A.hw) A.hw.onNav = () => this.nhip('go'); /* mục cuối buổi ở mục lục */
    addEventListener('pagehide', ghiNhap);
    addEventListener('scroll', this.khiCuon, { passive: true });
    addEventListener('resize', this.khiDoiCo);
    addEventListener('pointerdown', this.khiCham, true);
    if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', this.veBai); /* Chrome tải giọng xong sau lần vẽ đầu: hiện hình loa */
    store.get().lastLesson = this.S.id;
    store.save();
  }
  protected ra() {
    removeEventListener('pagehide', ghiNhap);
    removeEventListener('scroll', this.khiCuon);
    removeEventListener('resize', this.khiDoiCo);
    removeEventListener('pointerdown', this.khiCham, true);
    if (window.speechSynthesis && speechSynthesis.removeEventListener) speechSynthesis.removeEventListener('voiceschanged', this.veBai);
    if (dangMo === this) dangMo = null;
    this.luuNhap();
    ghiNhap();
    this.dung();
    if (A.pace) A.pace.pause();
  }
}
