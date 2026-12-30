/* Kiểu dữ liệu của giỏ hàng, thanh toán, biên nhận. Tính tiền, ghi đơn, hỏi máy chủ: src/js/views/checkout.js (A.orderCalc, A.mua, A.ordPoll) */
import type { GoiCo, KhoaHoc } from '../nen/app';

export type Goi = {
  id: string;
  name: string;
  sub?: string;
  price: number;
  months: number;
  bundle?: boolean;
  mentorMonths?: number;
  best?: boolean;
  afi?: string;
};
export type MucGio = { cid: string; plan: string };
export type ChienDich = { name: string; to?: string };
/* Một dòng trong đơn */
export type Dong = {
  k: 'app' | 'mentorM' | 'mentorS' | 'grade' | 'mod';
  id: string;
  name: string;
  sub?: string;
  price: number;
  full?: number;
  early?: boolean;
  camp?: ChienDich | null;
  months?: number;
  cid?: string;
  course?: string;
  bundle?: string;
  cids?: string[];
  upgrade?: boolean;
  end?: Date;
  wait?: boolean;
  renew?: boolean;
  ext?: number;
  extD?: number;
  mentorMonths?: number;
  giftMentor?: number;
  giftModule?: number;
};
export type Don = {
  lines: Dong[];
  sub: number;
  modOff: number;
  modOffLabel: string;
  promo: { code: string; name?: string } | null;
  promoOff: number;
  total: number;
  lockAt: number;
};
/* Đơn đã xong, lưu ở store.orders */
export type DonXong = {
  id: string;
  at: number;
  lines: (Dong & { endAt?: number; waitTx?: string })[];
  modOff: number;
  modOffLabel: string;
  promo: string;
  promoOff: number;
  total: number;
  pay: string;
  buyer: { name: string; phone: string; email: string };
  demo?: boolean;
};
export type DonDo = { route: string; items: MucGio[] };
export type OMua = 'name' | 'phone' | 'email';
export type CachTra = {
  id: string;
  ic: string;
  name: string;
  short: string;
  sub: string;
};
/* Đơn chờ trung tâm xác nhận, nhớ trên máy */
export type DonCho = {
  oid?: string;
  got?: number;
  back?: number;
  why?: string;
};
/* Một đơn đang chọn (A.mua.don). Hàm trả true: dữ liệu đã đổi, màn vẽ lại */
export type Lam = boolean | void;
export type MayDon = {
  S: {
    items: MucGio[];
    mentor: string;
    qty: number;
    grade: boolean;
    mods: string[];
    pay: string;
    step: number;
    route: string;
    buyer: Record<OMua, string>;
    editBuyer: boolean;
    fromCart?: boolean;
    gon?: boolean;
    mmode?: string;
    mentorEx?: string;
    mqn?: Record<string, number>;
    oid: string;
    tok?: string;
    said?: number;
    dongY?: number;
  };
  c: KhoaHoc | null;
  acc: { items: GoiCo[] };
  mode: 'renew' | 'buy' | 'cart' | 'extra';
  readonly errs: Partial<Record<OMua | 'cart' | 'agree', string>>;
  readonly busy: boolean;
  readonly promoMsg: string;
  readonly promoBad: boolean;
  promoIn: string;
  hien: string;
  showMods: boolean;
  isOff(): boolean;
  livePay(): boolean;
  got(): number;
  needMore(O: Don): boolean;
  due(O: Don): number;
  askPay(O: Don): boolean;
  lienHe(): boolean;
  daChon: boolean;
  trong(O: Don): boolean;
  don(): DonCho;
  tuXong(): boolean;
  dongY(on: boolean): Lam;
  tien(nut: Element): Lam;
  lui(): Lam;
  datMa(nut: Element): Lam;
  boMa(): Lam;
  boGon(): Lam;
  suaNguoiMua(): Lam;
  nguoiMua(k: OMua, v: string): void;
  boKhoa(khoa: string): Lam;
  goiKhoa(khoa: string, goi: string): Lam;
  goi(goi: string): Lam;
  cachMentor(k: string): Lam;
  soMentor(k: string, n: number): Lam;
  mentor(id: string): Lam;
  module(id: string, on: boolean): Lam;
  cachTra(id: string): Lam;
};
