import { A, type CauDe, type DeLuyen, type DongHoLam, type KetQuaCu } from '../nen/app';
import { May, dongHoiNop } from '../nen/may';

/* Máy làm một đề một kỹ năng (Luyện tập). chu: đang làm một phần của đề Tổng hợp (mayTongHop.ts), máy này không tự lưu kết quả đề mà báo lại cho chủ.
   cu: xem lại bài đã nộp (A.lastResult). pm: không bấm giờ */
export type BaiLam = {
  picks: Record<number, unknown>;
  chk?: Record<number, 1>;
  text?: string;
  checks?: Record<number, boolean>;
  fl?: Record<number, 1>;
  stage?: number;
  done?: boolean;
  said?: boolean;
};
export type Chu = { doc(): BaiLam | undefined; luu(d: BaiLam): void; xong(): void; hoiLai(lam: () => void): void };
export type LuotNoi = { phase: 'prep' | 'speak' | 'end'; time: number; cut?: 1; t?: ReturnType<typeof setInterval> };

export class MayDe extends May {
  readonly K: string; /* mã nhớ chỗ đang đọc, câu đang trỏ của A.rl */
  left: number;
  clk: DongHoLam | null = null;
  done = false;
  picks: Record<number, unknown> = {};
  chk: Record<number, 1> = {};
  text = '';
  checks: Record<number, boolean> = {};
  fl: Record<number, 1> = {};
  chiSai = false; /* đã nộp: chỉ xem câu sai, chưa làm */
  dangNghe: number | null = null;
  stage = 0;
  sp: LuotNoi | null = null;
  said = false;
  tmr = A.tm.blank();
  started: boolean;
  nhacNgan = false;
  lan = 0; /* đổi khi làm lại từ đầu: câu của qt.js dựng lại, không giữ chữ đã gõ */
  private run: (() => void) | null = null;
  private DK: string;
  private DS: Storage;

  constructor(
    readonly T: DeLuyen,
    readonly pm: boolean,
    readonly chu: Chu | null = null,
    readonly cu: KetQuaCu | null = null,
  ) {
    super();
    this.left = T.mins * 60;
    this.K = 'p:' + T.id + (pm ? ':l' : '');
    A.rl.reset(this.K);
    /* Giữ bài đang làm khi tải lại trang. Không bấm giờ: nháp ở localStorage, hôm sau vẫn làm tiếp. Có bấm giờ: chỉ giữ trong tab vì đồng hồ vẫn chạy */
    this.DK = 'itts-exam-' + T.id + (pm ? '-l' : '');
    this.DS = pm ? localStorage : sessionStorage;
    if (chu) this.nhan(chu.doc() || null);
    else if (cu) {
      this.nhan(cu);
      this.done = true;
      this.left = cu.left;
      this.clk = cu.clk || null;
      this.tmr = cu.tmr || this.tmr;
    } else
      try {
        const D = JSON.parse(this.DS.getItem(this.DK) || 'null');
        if (D) {
          this.nhan(D);
          this.done = false;
          this.left = D.left;
          this.clk = D.clk || null;
          this.tmr = D.tmr || this.tmr;
        }
      } catch (e) {
        /* nháp hỏng: làm từ đầu */
      }
    /* Bài bấm giờ: chờ học viên bấm Bắt đầu rồi mới hiện đề và chạy giờ */
    this.started = T.skill === 'speaking' || pm || !!this.clk || !!cu || !!chu; /* phần của đề mini có bấm giờ: đồng hồ chung nằm ở mayTongHop.ts */
  }
  private nhan(D: BaiLam | null) {
    if (!D) return;
    this.picks = D.picks || {};
    this.chk = D.chk || {};
    this.text = D.text || '';
    this.checks = D.checks || {};
    this.fl = D.fl || {};
    this.stage = D.stage || 0;
    this.done = !!D.done;
    this.said = !!D.said;
  }
  luu() {
    const { left, clk, picks, chk, text, checks, tmr, fl, stage, done, said } = this;
    if (this.chu) return this.chu.luu({ picks, chk, text, checks, fl, stage, done, said });
    if (done) return;
    try {
      this.DS.setItem(this.DK, JSON.stringify({ left, clk, picks, chk, text, checks, tmr, fl }));
    } catch (e) {
      /* bộ nhớ trình duyệt đầy: thôi */
    }
  }
  protected vao() {
    this.chayGio();
    /* Làm tiếp bài dở: tới câu chưa làm đầu tiên */
    const n = this.pm && !this.chu && !this.done && this.T.qs ? this.T.qs.findIndex((q, i) => !this.daLam(q, i)) : 0;
    if (n > 0) setTimeout(() => this.toiCau(n), 350);
  }
  protected ra() {
    this.dung();
    A.sn.flush();
    this.luu();
  }
  private dung() {
    if (this.run) this.run();
    this.run = null;
    A.tts.stop();
    A.ghi.stop();
    if (this.sp && this.sp.t) clearInterval(this.sp.t);
  }

  /* ---------- Chấm ---------- */
  /* Dạng khác trắc nghiệm (đúng sai, chọn nhiều, điền từ...): picks[i] là trạng thái làm bài của qt.js. chk[i]: đã bấm Kiểm tra (không bấm giờ) */
  daLam(q: CauDe, i: number) {
    return A.qIsT(q) ? !!this.picks[i] && A.qt.done(q, this.picks[i]) : this.picks[i] != null;
  }
  laDung(q: CauDe, i: number) {
    return A.qRight(q, this.picks[i]);
  }
  soLam() {
    return this.T.qs!.filter((q, i) => this.daLam(q, i)).length;
  }
  hienKq(i: number) {
    return this.done || (this.pm && !!this.chk[i]);
  }
  ketQua(q: CauDe, i: number): 'good' | 'some' | 'bad' | 'skip' | null {
    const co = A.qPts(q, this.picks[i]).r > 0,
      k = this.laDung(q, i) ? 'good' : co ? 'some' : 'bad';
    if (this.done) return !this.daLam(q, i) && !co ? 'skip' : k;
    return this.pm && this.chk[i] && this.daLam(q, i) ? k : null;
  }
  diem() {
    return A.setPts(this.T.qs!, this.picks);
  }
  /* Các câu chung một đoạn nghe (TOEIC Part 3, 4...): lời thoại chỉ hiện khi đã làm hết nhóm để không lộ đáp án câu sau */
  chungNghe(q: CauDe) {
    return this.T.qs!.map((x, k) => (x.audio === q.audio ? k : -1)).filter((k) => k >= 0);
  }
  hienLoi(q: CauDe) {
    return this.done || this.chungNghe(q).every((k) => !!this.chk[k]);
  }
  doanCua(q: CauDe) {
    const P = this.T.passage;
    return P ? A.rl.paras(P.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev }) : null;
  }

  /* ---------- Đồng hồ ---------- */
  private chayGio() {
    if (this.chu || this.T.skill === 'speaking' || this.pm || this.done || !this.started) return;
    if (this.run) this.run();
    this.run = null;
    if (!this.clk) this.clk = A.clk.make(this.left);
    else if (A.clk.resume(this.clk)) A.clk.warn(this.DK);
    this.left = A.clk.secs(this.clk);
    this.luu();
    if (this.left <= 0) return this.nop(true);
    this.nhip();
    this.run = A.clk.run(this.clk, {
      save: () => this.luu(),
      end: () => {
        this.left = 0;
        this.nop(true);
      },
      flag: () => A.clk.warn(this.DK),
      tick: (L) => {
        this.left = L;
        this.nhip();
      },
    });
  }
  batDau = () => {
    this.started = true;
    this.ve();
    scrollTo({ top: 0 });
    this.chayGio();
  };

  /* ---------- Làm bài ---------- */
  chon(i: number, k: number) {
    if (this.done || (this.pm && this.chk[i])) return;
    if (!this.pm) A.tm.pick(this.tmr, i, k, this.picks[i] as number, this.T.mins * 60 - this.left);
    this.picks[i] = k;
    this.luu();
    this.ve();
  }
  danhDau(i: number) {
    if (this.fl[i]) delete this.fl[i];
    else this.fl[i] = 1;
    this.luu();
    this.ve();
  }
  kiemTra(i: number) {
    if (this.done || this.chk[i]) return;
    const q = this.T.qs![i],
      d = this.laDung(q, i),
      z = !d && A.qIsT(q) ? A.qPts(q, this.picks[i]) : null;
    this.chk[i] = 1;
    A.tieng(d ? 'ok' : z && z.r > 0 && z.n > 1 ? 'some' : 'no');
    A.recordQ(this.T, i, d, this.picks[i]);
    if (!A.qIsT(q)) {
      A.tts.stop();
      this.dangNghe = null;
    }
    this.luu();
    this.ve();
    const m = this.choDapAn(i);
    if (m && A.rongMan() > 900) m.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  private choDapAn(i: number) {
    return this.goc && this.goc.querySelector(`mark[data-evn="${i}"]`);
  }
  xemTrongBai(i: number) {
    const y = scrollY;
    this.ve();
    const m = this.choDapAn(i);
    if (!m) return;
    A.rl.moBai(m.closest('[data-rlwrap]'), y);
    m.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  phat(i: number) {
    if (this.dangNghe === i) {
      A.tts.stop();
      this.dangNghe = null;
    } else if (
      A.tts.play(this.T.qs![i].audio!, () => {
        this.dangNghe = null;
        this.ve();
      })
    )
      this.dangNghe = i;
    else A.toast('Trình duyệt này chưa hỗ trợ đọc to.');
    this.ve();
  }
  tuCham(i: number) {
    this.checks[i] = !this.checks[i];
    this.luu();
    this.ve();
  }
  viet(t: string) {
    this.text = t;
    this.luu();
    this.ve();
  }
  toiCau(i: number) {
    A.rl.jump(this.goc && this.goc.querySelector('[data-rlwrap]'), i);
  }

  /* ---------- Nộp, làm lại ---------- */
  /* Phần Viết của đề Tổng hợp mà chưa đủ chữ: nút Nộp đổi thành câu nhắc, bấm lần nữa mới nộp */
  ngan() {
    return !!this.chu && this.T.skill === 'writing' && A.words(this.text) < this.T.min!;
  }
  hoiNop() {
    if (this.ngan() && !this.nhacNgan) {
      this.nhacNgan = true;
      return this.ve();
    }
    const Q = this.T.qs,
      trong = Q ? Q.map((q, i) => (this.daLam(q, i) ? -1 : i)).filter((i) => i >= 0) : [];
    if (!trong.length) return this.nop(false);
    /* cùng hộp hỏi với buổi học (bai-hoc/may.ts, hoiBoCau) */
    A.hoiTrong(
      trong.map((i) => i + 1),
      A.uiTx(this.pm ? 'lsTrongXem' : 'lsTrongNop'),
    ).then((v) => {
      if (!this.goc || this.done) return; /* hết giờ, bài đã tự nộp trong lúc đang hỏi */
      if (v) this.nop(false);
      else this.toiCau(trong[0]);
    });
  }
  /* Đề mini hết giờ: phần này nộp như đang có */
  nopLuon() {
    this.nop(false);
  }
  private nop(hetGio: boolean) {
    if (this.done) return;
    const { T, picks, pm, clk } = this,
      Q = T.qs,
      S = A.store;
    this.dung();
    this.done = true;
    if (this.chu) this.luu();
    else this.DS.removeItem(this.DK);
    if (Q) {
      const { r, n } = this.diem(),
        dong = Q.map((q, i) => this.daLam(q, i) || !!(A.qIsT(q) && picks[i] && A.qt.filled(q, picks[i]))),
        trang = !dong.some(Boolean); /* chưa làm câu nào: không có điểm, không kéo điểm trung bình xuống */
      /* Câu chưa làm không vào Sổ câu sai. Không bấm giờ: câu đã ghi lúc bấm Kiểm tra, quên bấm thì ghi lúc nộp */
      Q.forEach((q, i) => {
        if (dong[i] && (!pm || (!this.chk[i] && this.daLam(q, i)))) A.recordQ(T, i, this.laDung(q, i), picks[i]);
      });
      if (this.chu) this.chu.xong();
      else {
        A.weakNudge();
        S.addTest({
          id: T.id,
          title: T.title + (pm ? '' : ' (có bấm giờ)'),
          skill: T.skill,
          ...(trang ? { trang: 1 } : n ? { score10: Math.round((r / n) * 20) / 2 } : {}) /* n = 0: đề chỉ có câu tự chấm (Viết) */,
          ...(!trang && dong.filter(Boolean).length * 2 < Q.length ? { phan: 1 } : {}) /* chưa làm tới nửa đề: ghi lịch sử, không tính vào điểm trung bình */,
          ...(n ? { r, n } : {}),
          flags: A.clk.sum([clk]),
        });
      }
      if (!trang) S.markDay();
    } else {
      if (this.chu) this.chu.xong();
      else S.addTest({ id: T.id, title: T.title, skill: T.skill, words: A.words(this.text), flags: A.clk.sum([clk]) });
      if (A.words(this.text)) S.markDay();
    }
    if (!this.chu && T.skill !== 'speaking') {
      A.saveLast(T, { pm: pm ? 1 : 0, left: this.left, clk, picks, text: this.text, checks: this.checks, tmr: this.tmr });
      S.save();
    }
    if (hetGio) dongHoiNop();
    if (hetGio) A.toast('Hết giờ, bài đã được nộp.');
    this.ve();
    A.rl.veCau(this.goc && this.goc.querySelector('[data-rlwrap]'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  lamLai = () => {
    if (this.chu) this.chu.hoiLai(() => this.tuDau());
    else this.tuDau();
  };
  private tuDau() {
    if (this.cu) {
      A.loc.hash = A.url.exam(this.T.id, this.pm);
      return;
    }
    this.dung();
    this.DS.removeItem(this.DK);
    this.left = this.T.mins * 60;
    this.clk = null;
    this.tmr = A.tm.blank();
    this.picks = {};
    this.chk = {};
    this.fl = {};
    this.checks = {};
    this.done = this.said = this.chiSai = this.nhacNgan = false;
    this.dangNghe = null;
    this.stage = 0;
    this.sp = null;
    this.lan++;
    if (this.T.skill === 'writing') this.text = '';
    A.rl.reset(this.K);
    if (this.chu) this.luu();
    this.ve();
    this.chayGio();
  }

  /* ---------- Phần Nói ---------- */
  /* Khóa bản ghi âm của từng câu */
  gk(i: number) {
    return 'p|' + this.T.id + '|' + i;
  }
  /* Soạn bài trước khi nói (soan-noi.js): chỉ khi không bấm giờ, đi thi thì không có chỗ soạn */
  soan(i: number, o: Record<string, unknown>) {
    const s = this.T.stages![i];
    return { key: A.sn.key(this.T.mixOf ? this.T.mixOf.id : this.T.id, s.q), lim: s.lim, hints: s.mind, ...o };
  }
  soanNay() {
    const s = this.T.stages && this.pm && this.T.stages[this.stage];
    return s ? this.soan(this.stage, { run: !!this.sp && this.sp.phase === 'speak' }) : null;
  }
  baiSoan(i: number) {
    return this.pm && !!A.sn.html(this.soan(i, { done: true }));
  }
  /* Đã soạn bài thì nói luôn, khỏi chờ giờ chuẩn bị */
  chuanBi() {
    const o = this.soanNay();
    return o && A.sn.text(o.key).trim() ? 0 : this.T.stages![this.stage].prep || 0;
  }
  noi = () => {
    this.said = true;
    if (this.chu) this.luu();
    const s = this.T.stages![this.stage],
      sp = this.sp;
    if (!sp) return this.luot(this.chuanBi() ? 'prep' : 'speak', this.chuanBi() || s.lim);
    if (sp.phase !== 'speak') return this.luot('speak', s.lim);
    clearInterval(sp.t);
    this.het({ phase: 'end', time: sp.time, cut: 1 });
  };
  private luot(phase: 'prep' | 'speak', giay: number) {
    if (this.sp && this.sp.t) clearInterval(this.sp.t);
    if (phase === 'speak') A.ghi.start(this.gk(this.stage));
    else A.ghi.stop();
    const sp: LuotNoi = { phase, time: giay };
    sp.t = setInterval(() => {
      sp.time--;
      if (sp.time > 0) return this.nhip();
      clearInterval(sp.t);
      if (phase === 'prep') this.luot('speak', this.T.stages![this.stage].lim);
      else this.het({ phase: 'end', time: 0 });
    }, 1000);
    this.sp = sp;
    this.ve();
  }
  private het(sp: LuotNoi) {
    this.sp = sp;
    A.ghi.stop(() => this.goc && this.ve());
    this.ve();
  }
  sangCau(buoc: 1 | -1) {
    const T = this.T;
    A.ghi.stop();
    if (this.sp && this.sp.t) clearInterval(this.sp.t);
    this.sp = null;
    this.stage += buoc;
    if (this.stage >= T.stages!.length) {
      this.done = true;
      if (this.chu) {
        this.luu();
        this.chu.xong();
      } else A.store.addTest({ id: T.id, title: T.title, skill: 'speaking', words: 0 });
      A.store.markDay();
    }
    if (this.chu) this.luu();
    this.ve();
  }

  /* ---------- Mảnh dùng chung còn là chuỗi HTML ---------- */
  private cauCua(o: Element) {
    const k = o.closest<HTMLElement>('[data-pq]');
    if (!k || this.done) return null;
    const i = +k.dataset.pq!;
    return this.pm && this.chk[i] ? null : i;
  }
  bam(b: HTMLElement) {
    const d = b.dataset;
    if (d.sn) {
      const o = this.soanNay();
      if (o) A.sn.click(d, o);
      return this.ve();
    }
    if (d.only) {
      this.chiSai = d.only === 'bad';
      return this.ve();
    }
    if (d.ev != null) return this.xemTrongBai(+d.ev);
    if (d.qa == null || d.qi == null) return;
    const i = this.cauCua(b);
    if (i == null) return;
    const q = this.T.qs![i],
      dd = Object.assign({}, d),
      v = (this.picks[i] = this.picks[i] || A.qt.fresh(q));
    A.qt.click(q, v, d, this.ve);
    this.luu();
    this.ve();
    A.qt.refocus(this.goc && this.goc.querySelector(`[data-pq="${i}"]`), dd);
  }
  goChu(o: HTMLInputElement) {
    if (o.id === 'sn-t') {
      const s = this.soanNay();
      if (!s) return;
      A.sn.input(o, s);
      /* chỉ viết cũng tính là đã làm câu này */
      if (!this.said && A.sn.enough(s)) {
        this.said = true;
        if (this.chu) this.luu();
      }
      return this.nhip('go'); /* có bài soạn thì nút đổi thành Bắt đầu nói */
    }
    if (!o.dataset || o.dataset.qin == null) return;
    const i = this.cauCua(o);
    if (i == null) return;
    const q = this.T.qs![i],
      v = (this.picks[i] = this.picks[i] || A.qt.fresh(q));
    A.qt.input(q, v, o);
    this.luu();
    this.nhip('go'); /* nút Kiểm tra và ô trên thanh số câu sáng lên, ô đang gõ không bị vẽ lại */
  }
}
