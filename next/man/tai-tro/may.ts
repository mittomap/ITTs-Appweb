import { A, type TaiTroCu } from '../nen/app';

/* Một voucher đang mở trên trang Thành viên đặc biệt: hỏi máy chủ, giữ chỗ, kích hoạt. Trạng thái theo mã, còn nguyên khi vẽ lại hay quay lại trang.
   Luật (ai được nhận, còn hạn không) ở máy chủ web: repo itts-app-web-info, server/tai-tro.js */
export const F = A.afi as TaiTroCu; /* trang này chỉ mở qua A.afiRoute, nên src/js/afi.js luôn có */
export const tx = (k: string, v?: Record<string, string | number>) => F.tx(k, v);
export const khach = () => !!A.auth?.guest;
export type Suat = {
  code: string;
  cids: string[];
  pick?: string; /* 'one': người nhận chọn một khóa */
  got?: unknown; /* đã chọn khóa rồi */
  pct: number;
  months: number;
  club?: string;
  prog: string;
  until?: number;
  start?: number;
  tail?: string; /* 3 số cuối của số điện thoại đã nhận mã */
  mine?: boolean;
  held?: boolean;
  acc?: number; /* mã đã nằm trong một tài khoản */
  any?: boolean; /* chương trình có sẵn: tài khoản mẫu cũng nhận được */
  note?: string;
  add?: { k: string; n: number; gia: number }[]; /* add-on kèm gói */
  v?: number; /* số lần trung tâm sửa gói */
  st: string; /* new, act, claim, off, exp */
  ve?: string; /* người vừa kích hoạt bên web */
  ph?: string;
  want?: string;
};
const soDT = (v?: string) => {
  let d = String(v || '').replace(/\D/g, '');
  if (/^84\d{9}$/.test(d)) d = '0' + d.slice(2);
  return /^0\d{9}$/.test(d) ? d : '';
};
export const hoSo = () => (A.store.get().profile || {}) as { fullName?: string; name?: string; phone?: string };
export const soCuaToi = () => soDT(hoSo().phone);
export const cacKhoa = (g: Suat) => F.units(g);
/* VSTEP và APTIS cùng gói: còn một lựa chọn thì không hỏi */
export const nhieuKhoa = (g: Suat) => g.pick === 'one' && F.units({ cids: g.cids, pct: g.pct }).length > 1;
export const phaiChon = (g: Suat) => !g.got && nhieuKhoa(g);
/* Mã đã dùng cho số khác với tài khoản này */
export const soKhac = (g: Suat) => !g.ve && !!g.tail && !g.mine && !!soCuaToi() && soCuaToi().slice(-3) !== g.tail;
export const chuTrongMau = (g: Suat) => ({
  clb: g.club || 'người gửi mã',
  them: F.addTx(g.add),
  ct: g.prog,
  khoa: phaiChon(g)
    ? F.orNames(g)
    : cacKhoa(g)
        .map((u) => u.name)
        .join(', '),
  thang: g.months,
  giam: g.pct,
  han: F.dmy(g.until),
  duoi: g.tail || '',
  ma: F.show(g.code),
  tk: [hoSo().fullName || hoSo().name, hoSo().phone].filter(Boolean).join(' · '),
});
export const maMau = () =>
  F.sampleCode().then((r) => {
    if (r.ok) return F.show(r.c!);
    A.toast(tx(r.error === 'net' ? 'errNet' : r.error === 'old' ? 'errOld' : r.error === 'het' ? 'demoNone' : 'errCode'), { type: 'warn' });
    return '';
  });

export class Voucher {
  g: Suat | null = null;
  err = '';
  sdt = '';
  khoa = '';
  mk = '';
  hoiMK = false;
  /* Lỗi hiện cạnh từng ô */
  loiKhoa = '';
  loiSo = '';
  loiMK = false;
  loiMay = '';
  sangWeb = false;
  dangLam = false;
  tuLam = false; /* đang tự kích hoạt, tự giữ mã: hiện màn chờ thay cho tấm voucher */
  buocWeb = ''; /* việc đã làm trên web: giữ đúng số bước như ở đó */
  private dangHoi = false;
  private daMoi = false;
  constructor(readonly ma: string) {}

  private ve() {
    A.rerenderView();
  }
  /* Tài khoản mẫu dùng chung chỉ nhận mã của chương trình có sẵn, không nuốt mã của người thật */
  biChan() {
    return !!A.auth?.sample && !(this.g && this.g.any);
  }
  daMo() {
    const r = F.mine()[this.ma];
    return r && !r.off ? r : null;
  }
  chonKhoa(id: string) {
    this.khoa = F.picked[this.ma] = id;
    this.loiKhoa = '';
    this.ve();
  }
  thuLai = () => {
    this.g = null;
    this.hoi();
    this.ve();
  };
  /* Mỗi lần mở trang đều hỏi lại: suất có thể vừa bị thu hồi hoặc vừa thanh toán */
  hoi() {
    if (this.dangHoi) return;
    this.dangHoi = true;
    this.err = '';
    F.send('look', { code: this.ma, dev: F.dev(), ve: F.ves[this.ma] }).then((r) => {
      this.dangHoi = false;
      if (r.ok) this.nhan(r.g as Suat);
      else {
        this.err = r.error || 'net';
        if (r.error === 'code') this.g = null;
        this.ve();
      }
    });
  }
  private nhan(g: Suat) {
    /* Khách mở mã còn mới mà chưa qua web: web lo phần chọn khóa, số điện thoại. Mã đã dùng thì ở lại để đăng nhập */
    if (khach() && !g.ve && g.st === 'new') {
      this.sangWeb = true;
      return this.ve();
    }
    this.g = g;
    F.duoi[this.ma] = !g.ve || g.acc ? g.tail : ''; /* hộp Tạo tài khoản soát đúng số đang giữ mã */
    if (g.pick === 'one' && !g.got && !nhieuKhoa(g) && !this.khoa) this.khoa = g.cids[0]; /* máy chủ vẫn cần biết một khóa */
    if (g.ve) {
      F.phs[this.ma] = g.ph;
      this.buocWeb = 'stPhone';
      if (g.want) {
        this.khoa = F.picked[this.ma] = g.want;
        if (phaiChon(g)) {
          this.buocWeb = 'stPick';
          Object.assign(g, { cids: [g.want], pick: 'all' });
        }
      }
    }
    const co = F.mine()[this.ma];
    if (co && g.mine) F.apply(g); /* đã thanh toán ở máy khác: mở luôn ở máy này */
    /* Vừa tạo tài khoản, đăng nhập kèm mã: tự kích hoạt, khỏi bấm thêm lần nữa */
    const cho = !khach() && F.takeGo(this.ma);
    if (cho) {
      if (cho.cid) this.khoa = cho.cid;
      if (!this.biChan() && /^(new|act|claim)$/.test(g.st) && !(co && !co.off) && soCuaToi() && !soKhac(g)) {
        this.tuLam = true;
        if (phaiChon(g) && !this.khoa) this.giuMa();
        else return void this.kichHoat();
      }
    }
    if (khach() && g.ve && !this.daMoi) {
      this.daMoi = true;
      setTimeout(() => {
        if (F.here()) A.loginDlg('afi', 'signup');
      }, 0);
    }
    this.ve();
  }
  /* Voucher tự chọn khóa: tạo tài khoản xong thì giữ mã cho tài khoản này, rồi mời chọn khóa. Chưa mở khóa nào nên chưa báo "đã mở" */
  private giuMa() {
    this.dangLam = true;
    F.send('act', { code: this.ma, phone: soCuaToi(), cid: '', ve: F.ves[this.ma], name: hoSo().fullName || hoSo().name || '', dev: F.dev() }).then((r) => {
      this.dangLam = this.tuLam = false;
      if (r.g) this.g = r.g as Suat;
      if (r.ok && this.g!.held) F.wait(this.g); /* máy chủ chưa giữ được (mất mạng) thì chỉ mời chọn, không báo đã nhận */
      this.ve();
    });
  }
  kichHoat(nut?: Element | null) {
    const g = this.g!,
      sdt = soCuaToi() || soDT(this.sdt);
    this.loiSo = this.loiKhoa = this.loiMay = '';
    this.loiMK = false;
    if (this.hoiMK && !this.mk) this.loiMK = true;
    else if (phaiChon(g) && !this.khoa) this.loiKhoa = tx('pickErr');
    else if (!sdt) this.loiSo = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0.';
    if (this.loiMK || this.loiKhoa || this.loiSo) {
      this.tuLam = false;
      return this.ve();
    }
    this.dangLam = true;
    const p = F.activate(this.ma, sdt, this.khoa, this.mk).then((r) => {
      this.dangLam = this.tuLam = false;
      if (r.g) this.g = r.g as Suat;
      if (r.ok) {
        const hs = A.store.get().profile as { phone?: string } | undefined,
          mo = F.mine()[this.ma];
        if (hs && !hs.phone) hs.phone = sdt;
        if (g.pct >= 100 && mo) F.dropOrder(mo.cids);
        scrollTo(0, 0);
      } else this.loi(r.error || 'net');
      this.ve();
    });
    if (nut) A.busyBtn(p, nut);
    else this.ve();
  }
  private loi(e: string) {
    const g = this.g!;
    if (e === 'phone') this.loiSo = tx('errPhone', chuTrongMau(g));
    else if (e === 'devs') this.loiMay = 'errDevs';
    else if (e === 'dup') this.loiSo = tx('errDup', chuTrongMau(g));
    else if (e === 'passlock') this.loiMay = 'errPassLock';
    else if (e === 'pass') {
      this.loiMK = this.hoiMK;
      this.hoiMK = true;
      this.mk = '';
    } else if (e === 'cid') {
      this.khoa = F.picked[this.ma] = '';
      if (phaiChon(g)) this.loiKhoa = tx('pickGone');
      else this.loiSo = tx('pickGone');
    } else if (!/^(off|exp)$/.test(e)) A.toast(tx(e === 'old' ? 'errOld' : 'errNet'), { type: 'err' });
  }
  thanhToan = () =>
    A.checkout({
      items: cacKhoa(this.g!)
        .map((u) => u.cid)
        .filter((id) => A.afiPlans(A.findCourse(id)!).some((p) => p.afi === this.ma))
        .map((cid) => ({ cid, plan: 'afi:' + this.ma })),
    });
}
const DANG_MO: Record<string, Voucher> = {};
export const voucher = (ma: string) => (DANG_MO[ma] = DANG_MO[ma] || new Voucher(ma));
