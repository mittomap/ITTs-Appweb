import { A } from '../nen/app';
import { G, muot } from './chung';
import type { BaiKiemTra, DoiCau, KetQua, S } from './kieu';

/* Trạng thái của form Tư vấn đạt mục tiêu: câu trả lời (S, lưu trên máy qua A.tuVan.luu) và việc của từng nút. Màn (BoTuVan.tsx) chỉ đọc rồi vẽ.
   Công thức: src/js/goal-calc.js; lưu, ngày thi, Hồ sơ, tin gửi tư vấn viên: src/js/views/goal.js */
const TV = () => A.tuVan!;
const coKhoa = (ky?: string) => A.COURSES.some((c) => c && c.owned && (!ky || c.exam === ky));
export type Buoc = { cho: 'kiem-tra' | 'qua-ngay' | 'chua-du' | ''; biet: { dich: boolean; nay: boolean } };

export class MayTuVan {
  S: S;
  constructor(ky?: string) {
    this.S = A.goalState!.get();
    const e = ky && TV().kyThi().find((x) => x.toLowerCase() === ky.toLowerCase());
    if (e && e !== this.S.exam) {
      Object.assign(this.S, { exam: e, goal: TV().dich(e), now: '' });
      this.boChon();
    }
  }
  /* Đổi câu trả lời thì phần thêm, số tháng tự chọn trước đó không còn đúng */
  private boChon() {
    Object.assign(this.S, { picks: null, mmode: '', plan: null });
  }
  private daTraLoi(k: string) {
    this.S.tk = Object.assign({}, this.S.tk, { [k]: 1 });
  }
  /* gw = đầu ra học viên muốn, gOut = đầu ra công thức vừa trả. Trình độ cao thì công thức đẩy đầu ra lên; trình độ về thấp thì phải về đúng mức học viên muốn (Fable bắt được ở form web 22/12/2026) */
  tinh(): KetQua {
    const S = this.S,
      goal = S.gOut && S.goal === S.gOut ? String(S.gw) : S.goal,
      R = A.goalState!.run(Object.assign({}, S, { goal }));
    if (R.ok) {
      S.exam = R.exam;
      S.gw = goal;
      S.goal = S.gOut = R.goal;
      if (S.nowMode !== 'test') S.now = R.now;
    }
    return R;
  }
  /* Mỗi lần vẽ: tính lại rồi lưu. Bài kiểm tra vừa bị tắt trong admin thì về Tự chọn */
  xem(): KetQua {
    let R = this.tinh();
    if (R.ok && this.S.nowMode === 'test' && !TV().de.co(R.exam)) {
      this.S.nowMode = 'self';
      R = this.tinh();
    }
    if (R.ok) TV().luu(this.S);
    return R;
  }
  /* Chỉ hiện kết quả khi học viên đã nói mức cần đạt và trình độ hiện tại (anh 22/12/2026: "vừa vô lại thấy 7 tuần"; docs/10 mục 50). Khóa đã mua thì biết sẵn mức cần đạt */
  buoc(R: KetQua): Buoc {
    const S = this.S,
      tk = S.tk || {},
      dich = !!(tk.goal || coKhoa(R.exam) || A.goalState!.goals(R.exam).length < 2),
      nay = !!(tk.now || (S.nowMode === 'test' && S.tested) || A.startOf(R.exam));
    return {
      biet: { dich, nay },
      cho: S.nowMode === 'test' && (!S.tested || S.tOpen) ? 'kiem-tra' : TV().tuan(S) < 0 ? 'qua-ngay' : dich && nay ? '' : 'chua-du',
    };
  }

  /* ---------- Trả lời ---------- */
  traLoi(cau: string, v: string) {
    const S = this.S;
    let q = cau;
    if (q === 'whenPick') {
      if (/^\d/.test(v)) {
        S.whenMode = 'range';
        q = 'when';
      } else q = 'whenMode';
    }
    S.pAsk = '';
    (S as Record<string, unknown>)[q] = /^(hpd|when)$/.test(q) ? +v : v;
    if (q === 'when') S.whenAt = A.today();
    S.undo = null; /* đổi câu hỏi: hoàn tác cũ không còn nghĩa */
    if (q === 'exam' || q === 'goal') S.gOut = '';
    this.daTraLoi(q === 'whenMode' ? 'when' : q);
    if (q === 'exam') {
      delete S.tk!.goal;
      delete S.tk!.now;
    }
    if (/^(exam|goal|now|nowMode|focus)$/.test(q)) this.boChon();
    if (q === 'exam' && coKhoa()) {
      /* ngày thi của kỳ thi nào theo kỳ thi đó */
      const pf = A.store.get().profile || {},
        d = (A.focusExam() === v ? pf.examDate : (pf.examDates || {})[v]) || '',
        sap = d > A.today();
      S.whenMode = sap ? 'date' : 'none';
      S.date = sap ? d : '';
      if (sap) S.tk!.when = 1;
      else delete S.tk!.when;
    }
    if (q === 'exam') Object.assign(S, { goal: TV().dich(v), now: '', tested: '', tOpen: false });
    if (q === 'exam' || q === 'goal' || q === 'hpd') TV().vaoHoSo(S, q);
    if (q === 'now') {
      TV().luu(S);
      if (A.startNeed(S.exam)) A.startAdopt(S.exam);
      else setTimeout(() => A.startOffer(S.exam), 50);
    }
  }
  ngayThi(v: string) {
    this.S.date = v;
    this.daTraLoi('when');
    if (TV().tuan(this.S) > 0) TV().vaoHoSo(this.S, 'date');
  }
  /* Có đầu vào riêng thì hỏi trước, chưa đổi lộ trình */
  /* Lớp Cấp tốc có giáo viên: tích thì học theo lớp, bỏ tích thì về tốc độ app gợi ý */
  lop(co: boolean) {
    if (co) A.goalState!.paceSet(this.S, 'lop');
    else Object.assign(this.S, { pace: '', paceFor: '', picks: null, plan: null });
  }
  tocDo(id: string) {
    TV().chonTocDo(this.S, this.tinh(), id);
  }
  datTocDo(id: string) {
    TV().datTocDo(this.S, id);
  }

  /* ---------- Bài kiểm tra trình độ làm ngay trong form ---------- */
  de(): BaiKiemTra {
    return TV().de.nay(this.S.exam);
  }
  lamLaiKiemTra() {
    this.de();
    this.S.tOpen = true;
  }
  giuKetQuaCu() {
    this.S.tOpen = false;
  }
  dungKetQua(muc: string) {
    Object.assign(this.S, { tested: muc, now: muc, tOpen: false });
    this.daTraLoi('now');
    this.boChon();
    TV().de.daDung(this.S.exam);
    setTimeout(() => {
      if (innerWidth < 1024) this.toiKetQua();
    }, 50);
  }
  toiKetQua() {
    const x = document.getElementById('gl-res');
    if (x) x.scrollIntoView({ behavior: muot(), block: 'start' });
  }

  /* ---------- Số tháng, phần chọn thêm ---------- */
  /* Nút "Theo gợi ý tối ưu" (anh 22/12/2026): một lần bấm chọn phần thêm theo cách học (GOAL.auto, autoTo) và số tháng nên mua (needMonths); có Hoàn tác. Chỉnh tay thì nút hiện lại */
  theoGoiY() {
    const S = this.S,
      a = this.tinh().adv;
    S.undo = this.nho();
    if (a && a.pace && a.kind !== 'free' && a.pace !== 'rush' && a.pace !== this.tinh().pace) S.paceFor = ''; /* về tốc độ app gợi ý */
    this.boChon();
  }
  private nho(): Partial<S> {
    const { picks = null, plan = null, mq, mmode, hpd, pace, paceFor, whenMode, when, whenAt, date } = this.S;
    return { picks, plan, mq, mmode, hpd, pace, paceFor, whenMode, when, whenAt, date };
  }
  /* Bấm một phương án ở lời khuyên (A.goalAdvise): đổi đúng các câu trong set, có Hoàn tác. Trả false khi tốc độ mới còn phải hỏi điểm đầu vào */
  doiTheo(d: DoiCau): boolean {
    const S = this.S,
      cu = this.nho();
    if (d.pace) {
      const giu = { picks: S.picks, mmode: S.mmode };
      if (d.pace === this.tinh().pace) TV().datTocDo(S, d.pace); /* giữ tốc độ đang chọn sẵn */
      else if (!TV().chonTocDo(S, this.tinh(), d.pace)) return false;
      Object.assign(S, giu);
    }
    if (d.weeks) {
      Object.assign(S, { whenMode: 'range', when: d.weeks, whenAt: A.today() });
      this.daTraLoi('when');
    }
    if (d.hpd) {
      S.hpd = d.hpd;
      this.daTraLoi('hpd');
      TV().vaoHoSo(S, 'hpd');
    }
    if ('plan' in d) S.plan = d.plan;
    if (d.picks) {
      S.picks = d.picks;
      S.mq = Object.assign({}, S.mq, d.qty);
      S.mmode = '';
    }
    S.undo = cu;
    return true;
  }
  hoanTac() {
    if (this.S.undo) Object.assign(this.S, this.S.undo);
    this.S.undo = null;
  }
  goi(ma: string) {
    this.S.plan = ma;
    this.S.undo = null;
  }
  xemCach(mode: string) {
    this.S.mmode = mode;
  }
  themBot(id: string, co: boolean) {
    const R = this.tinh(),
      cung = (x: string) => ((G().addons || []).find((y) => y.id === x) || { grp: '' }).grp,
      nhom = cung(id);
    let L = R.picks.slice();
    if (co) L = L.filter((x) => !nhom || cung(x) !== nhom).concat(id);
    else L = L.filter((x) => x !== id);
    this.S.picks = R.addons.map((x) => x.id).filter((x) => L.includes(x));
    this.S.undo = null;
  }
  /* kéo số ngày, tuần, tháng Mentor là chọn luôn gói đó */
  soLuong(a: { id: string; grp: string; mode: string }, n: number) {
    const R = this.tinh();
    this.S.mq = Object.assign({}, this.S.mq, { [a.id]: n });
    this.S.mmode = a.mode;
    this.S.undo = null;
    this.S.picks = R.picks.filter((id) => (R.addons.find((x) => x.id === id) || { grp: undefined }).grp !== a.grp).concat(a.id);
  }

  /* ---------- Nhận lộ trình, mua, hỏi tư vấn viên ---------- */
  nhan() {
    const R = this.tinh(),
      S = this.S,
      pf = A.store.get().profile,
      cu = A.focusExam();
    S.nhap = 0;
    TV().luu(S);
    if (cu && cu !== R.exam) {
      /* cất ngày thi của kỳ thi cũ, đổi lại thì lấy ra */
      pf.examDates = Object.assign({}, pf.examDates, { [cu]: pf.examDate || '' });
      pf.examDate = S.whenMode === 'date' ? S.date : '';
    }
    TV().vaoHoSo(S, 'buy');
    A.setFocus(R.exam);
    A.startAdopt(R.exam); /* vừa trả lời trình độ ở câu 3 thì không hỏi lại bắt đầu từ chặng nào */
    A.toast(A.goalLeftTx('done', { kythi: R.exam, muc: R.goal }), { day: 1 });
    A.loc.hash = '#/khoa-hoc';
  }
  mua() {
    const R = this.tinh();
    if (R.cls) {
      const lop = TV().tenMuc(R.cls.cid);
      TV().hoi(R, 'Đăng ký lớp cấp tốc ' + lop, { ask: A.uiTx('zmClsAsk', { lop }) });
    } else if (!A.muaOn()) {
      const lo = `lộ trình ${R.exam} ${R.goal}`;
      TV().hoi(R, lo, { ask: A.uiTx('tvAsk', { goi: lo }), end: A.uiTx('tvEnd') });
    } else {
      TV().vaoHoSo(this.S, 'buy');
      A.checkout(R.cart);
    }
  }
  hoiTuVan() {
    const R = this.tinh();
    TV().hoi(R, A.consultZalo() ? `lộ trình ${R.exam} ${R.goal}` : A.consultCfg().title || 'Hỏi tư vấn trước');
  }
}
