import { A } from '../nen/app';
import { C, noi, phongCua, Q, sapHet, T, tenPhongChon } from './chung';
import type { CauHoi, DuLieu, Luot, NhapHoi } from './kieu';
import { dongZoom, luotDangNho, vaoZoom, Z } from './phong-zoom';

/* Việc của trang Hỏi Mentor: câu đang viết, xếp hàng, vào phòng, theo dõi lượt mỗi giây. Màn chỉ đọc rồi vẽ.
   Các việc này có hộp hỏi, có chờ máy chủ, nên trạng thái để ở đây, đổi xong thì gọi A.rerenderView() */
const H = () => A.hoiMentor!;
const esc = A.esc;
const p = (chu: string) => `<p class="muted">${esc(chu)}</p>`;
const ve = () => A.rerenderView();
/* Tự vào lại phòng sau F5: chỉ trong 30 giây đầu sau khi trang tải, mỗi lượt một lần (không tự vào khi được gọi lại lúc học viên vắng) */
const LUC_MO = performance.timeOrigin;
let daTuVao = '';
/* Lượt bị đóng lúc học viên mất kết nối: máy chủ ghi cờ lost. Báo một lần mỗi lượt */
const MAT = 'itts-mq-lost';
const daBaoMat = (id: string) => {
  try {
    return localStorage.getItem(MAT) === id;
  } catch (x) {
    return false;
  }
};

export class MayMentor {
  F: NhapHoi = H().nhap();
  mo = false; /* đã mở ô ghi câu hỏi */
  sua = false; /* đang sửa câu hỏi của lượt đang chờ */
  loi = '';
  thieuDongY = false;
  mic = true;
  cam = false;
  private dau = ''; /* trạng thái lần vẽ gần nhất */
  private daNhac = ''; /* lượt đã báo sắp hết giờ */

  vao() {
    /* Câu chưa gửi được: trả về ô nhập */
    H().khiTra = () => {
      Object.assign(this.F, H().nhap());
      this.mo = true;
      ve();
    };
    const thoi = Q.moiGiay((d) => this.moiGiay(d));
    return () => {
      H().khiTra = null;
      thoi();
    };
  }
  luu() {
    H().luuNhap(this.F);
  }
  private xoaNhap() {
    Object.assign(this.F, { skill: '', text: '', files: [] });
    this.mo = false;
    this.luu();
  }
  /* Đang gõ dở, có tệp, đang sửa hay có lỗi thì giữ ô câu hỏi mở */
  get oMo() {
    return this.mo || this.sua || !!this.F.text.trim() || this.F.files.length > 0 || !!this.loi;
  }

  /* ---------- Mỗi giây ---------- */
  daVe(d: DuLieu) {
    this.dau = this.trangThai(d);
  }
  private trangThai(d: DuLieu) {
    const e = Q.mine(d),
      L = Q.lastMine(d),
      R = Q.right();
    return JSON.stringify([
      e && [e.id, e.status, e.calls, e.want, e.moved, e.back, e.status === 'wait' && Q.fixing(e), Q.paused(e) && e.pz],
      [Z.trong, Z.loi, Z.dangMo, this.sua],
      (d.cred || []).length,
      Q.net().rooms,
      [!!Q.nowSlot(), R.ok, R.text, R.pend],
      L && [L.id, L.status],
      d.list
        .concat(d.hist)
        .filter((x) => x.me && (x.tip || (x.docs || []).length || (x.hw && x.hw.t)))
        .map((x) => [x.id, x.noteAt, x.hw && x.hw.at]),
      d.asks.filter((a) => a.me).map((a) => [a.status, (a.more || []).length, (a.adds || []).length]) /* câu hỏi gửi từ chỗ khác, máy khác cũng hiện ngay */,
      Q.dev(),
      Q.rooms().map((r) => r.id),
      [Q.loading(), Q.offline(), Q.stale()],
      Q.liveNow().map((id) => [id, Q.liveBy(id)?.pause]),
      Q.shut(e),
    ]);
  }
  private moiGiay(d: DuLieu) {
    const e = Q.mine(d),
      L = Q.lastMine(d);
    /* Có mặt trong phòng: báo máy chủ để đồng hồ lượt chỉ chạy khi cả hai cùng trong phòng */
    Q.hereSet(e && (e.status === 'in' || e.status === 'call') && Z.trong && !Z.choDuyet && !Z.noi && Q.zoom.shown(Z.khung) ? '1' : '');
    if (Z.trong && !Z.dangMo) {
      /* Mentor mất kết nối lâu hoặc kết thúc ca: lượt về lại đầu hàng chờ, giữ thời gian còn lại; rời Zoom và báo học viên */
      if (e && e.status === 'wait' && e.back) {
        this.roiZoom();
        A.dialog({ title: T('backTitle'), html: p(T('backText')), ok: T('backOk'), cls: 'dlg-sm' });
        return;
      }
      /* Mentor bấm Xong lượt: app tự rời Zoom thay học viên (không để Zoom hiện thông báo bị mời ra) rồi hiện hộp kết thúc lượt của app */
      if (L && !['wait', 'call', 'in'].includes(L.status)) {
        this.roiZoom();
        if (L.lost) return this.baoMat(L);
        const xong = L.status === 'done';
        A.dialog({
          title: T(xong ? 'doneTitle' : 'skipTitle'),
          html: p(
            noi(
              [xong && T('nDone', { room: Q.roomLabel(phongCua(L.room)), time: Q.hm(L.endAt || Date.now()) }), L.usedSession && T('nDoneSes'), T('nAgain')],
              ' ',
            ),
          ),
          art: A.cam('happy', 72),
          ok: T('doneOk'),
          cls: 'dlg-sm',
        });
        return;
      }
    }
    /* Mở lại trang (khôi phục tab, F5) sau khi lượt đã bị đóng vì mất kết nối: báo một lần, không tự vào lại */
    if (
      !Z.trong &&
      !Z.dangMo &&
      Q.api() &&
      !e &&
      L &&
      L.lost &&
      L.status === 'done' &&
      !daBaoMat(L.id) &&
      Date.now() - (L.endAt || 0) < 3 * 3600e3 &&
      !document.querySelector('.dlg-back')
    )
      return this.baoMat(L);
    if (this.trangThai(d) !== this.dau) return ve();
    /* Tải lại trang khi đang trong phòng, hoặc khi đã bấm Vào phòng: tự vào lại Zoom, không bắt bấm lại */
    if (
      C().on !== false &&
      Q.api() &&
      e &&
      !Z.trong &&
      !Z.dangMo &&
      !Z.loi &&
      daTuVao !== e.id &&
      Date.now() - Math.max(LUC_MO, Q.coAt()) < 30000 &&
      (e.status === 'in' || (e.status === 'call' && luotDangNho() === e.id))
    ) {
      daTuVao = e.id;
      return this.vaoPhong(e);
    }
    if (!e || e.status !== 'in') A.toastClose('mq-warn');
    else if (!Q.paused(e) && sapHet(e) && this.daNhac !== e.id) {
      this.daNhac = e.id;
      A.toast(T('tWarn', { n: C().warnMins || 1 }), { type: 'warn', long: true, key: 'mq-warn' });
    }
  }
  private roiZoom() {
    dongZoom();
    Q.zoom.leave();
    ve();
  }

  /* ---------- Lượt gặp sự cố ---------- */
  private baoMat(L: Luot) {
    try {
      localStorage.setItem(MAT, L.id);
    } catch (x) {
      /* bỏ qua */
    }
    A.dialog({
      title: T('lostTitle'),
      html: p(noi([T('lostTurn'), L.usedSession && T('nDoneSes')], ' ')),
      art: A.cam('think', 72),
      ok: T('lostBtn'),
      cancel: T('lostLater'),
      cls: 'dlg-sm',
    }).then((ok) => {
      if (ok) this.xepLai(L);
    });
  }
  /* Điền sẵn câu hỏi cũ; đang trong giờ thì xếp hàng luôn, chưa xếp được thì báo và đưa tới ô câu hỏi */
  xepLai(L: Luot) {
    Object.assign(this.F, { skill: L.skill || '', text: Q.noQ(L.text) ? '' : L.text || '', files: (L.files || []).slice(), want: '' });
    this.luu();
    ve();
    setTimeout(() => {
      const b = document.querySelector<HTMLElement>('[data-mqa="join"]:not([disabled])');
      if (b) return b.click();
      A.toast(T('lostNoJoin'), { type: 'warn', long: true });
      const t = document.getElementById('mq-text');
      if (t) {
        t.scrollIntoView({ block: 'center', behavior: 'smooth' });
        t.focus({ preventScroll: true });
      }
    }, 80);
  }

  /* ---------- Ô câu hỏi ---------- */
  moO() {
    this.mo = true;
    ve();
    setTimeout(() => document.getElementById('mq-text')?.focus(), 60);
  }
  themTep(ds: File[]) {
    const vua = (f: File) => f.size <= 10 * 1048576,
      to = ds.filter((f) => !vua(f));
    ds.filter(vua)
      .slice(0, 3 - this.F.files.length)
      .forEach((f) => this.F.files.push({ name: f.name, size: f.size, type: f.type }));
    if (to.length) A.toast(T('tBig', { s: to.map((f) => f.name).join(', ') }), 'warn');
    this.luu();
  }
  boSua() {
    this.sua = false;
    this.loi = '';
    Object.assign(this.F, { skill: '', text: '', files: [] });
    this.luu();
  }
  batSua(e: Luot) {
    Object.assign(this.F, { skill: e.skill || '', text: Q.noQ(e.text) ? '' : e.text, files: (e.files || []).slice() });
    this.sua = true;
  }
  private cauGui() {
    const F = this.F;
    return { skill: F.skill || T('skillAny'), text: F.text.trim() || T('noText'), files: F.files.slice(), want: F.want || '' };
  }
  luuSua() {
    const e = Q.mine(Q.read());
    if (e) Q.edit(e.id, this.cauGui());
    this.sua = false;
    this.xoaNhap();
    A.toast(T('tSaved'), 'ok');
  }
  /* Chưa tích ô đồng ý: tô chữ ô đó, đưa vào tầm nhìn. Trả về true khi đã đồng ý */
  private dongY() {
    this.thieuDongY = !Q.consent();
    if (!this.thieuDongY) return true;
    ve();
    setTimeout(() => {
      const i = document.querySelector<HTMLElement>('#view .mq-consent input');
      if (!i) return;
      i.closest('label')!.scrollIntoView({ block: 'center', behavior: 'smooth' });
      i.focus({ preventScroll: true });
    }, 60);
    return false;
  }
  /* Nhắn câu hỏi: cần viết câu hỏi. Chưa có gói thì trừ vào số câu hỏi thử */
  nhan() {
    if (A.auth && A.auth.guest) return A.loginDlg('mentor');
    this.loi = this.F.text.trim().length < 10 ? T('eText') : '';
    if (this.loi || !this.dongY()) return;
    const thu = !Q.right().text;
    if (thu && Q.freeLeft() <= 0) {
      this.loi = T('aFreeOut');
      return;
    }
    H().gui(this.cauGui(), thu, T('tAsked', { next: Q.askTxt() }));
    this.xoaNhap();
  }
  /* Xếp hàng gặp Zoom: câu hỏi không bắt buộc (hỏi trực tiếp trong phòng) */
  xepHang() {
    if (A.auth && A.auth.guest) return A.loginDlg('mentor');
    this.loi = '';
    if (!this.dongY()) return;
    const q = this.cauGui();
    this.hoiMic()
      .then((ok) => (ok ? H().batDauTruoc() : false))
      .then((ok) => {
        if (!ok) return ve();
        const r = Q.join(q);
        if (r.err) {
          this.loi = r.err;
          return ve();
        }
        this.xoaNhap();
        Q.sent().then((toi) => (A.auth?.trial ? A.thuGui!() : toi ? A.toast(T('tQueued'), 'ok') : H().chuaGui(q)));
        ve();
        /* Vừa xếp hàng: ô câu hỏi thu lại nên trang ngắn đi. Đưa về khối phòng, nơi ghi còn mấy người và lúc nào tới lượt */
        const b = document.querySelector('.mq-live'),
          t = b ? b.getBoundingClientRect().top : 60;
        if (t < 60) scrollTo({ top: Math.max(0, scrollY + t - 84), behavior: 'auto' });
      });
  }
  /* Chưa kiểm thì hỏi quyền mic, camera ngay lúc bấm Xếp hàng; mic bị chặn thì nhắc cách bật lại, vẫn cho xếp hàng */
  private hoiMic(): Promise<unknown> {
    const D = Q.dev();
    return (D.mic === 'ok' || D.mic === 'na' ? Promise.resolve(D) : Q.devCheck()).then((R) => {
      if (Q.dev().noti === '') Q.devNoti();
      if (R.mic !== 'block' && R.mic !== 'none') return true;
      const chan = R.mic === 'block';
      return A.dialog({
        cls: 'dlg-sm',
        art: A.cam('think', 64),
        title: T(chan ? 'dBlkTitle' : 'dNone'),
        html: p(T(chan ? 'dBlkText' : 'dNoneText')) + (chan ? `<p class="muted mq-dev-help">${esc(T(Q.devHelp()))}</p>` : ''),
        ok: T('dBlkOk'),
        cancel: T('dBlkNo'),
      });
    });
  }

  /* ---------- Lượt của mình ---------- */
  vaoPhong(e: Luot) {
    if (Q.api()) return vaoZoom(e);
    /* bản mẫu: khung gọi mô phỏng */
    Q.enter(e.id);
    this.mic = true;
    this.cam = false;
    ve();
  }
  roiHang(e: Luot) {
    A.dialog({ title: T('lvTitle'), html: p(T('lvText')), ok: T('lvOk'), cancel: T('stay'), cls: 'dlg-sm' }).then((ok) => {
      if (!ok) return;
      Q.leave(e.id);
      ve();
    });
  }
  ketThuc(e: Luot) {
    A.dialog({ title: T('endTitle'), html: p(T('endText')), ok: T('endOk'), cancel: T('stay'), cls: 'dlg-sm' }).then((ok) => {
      if (!ok) return;
      Q.end(e.id, 'self');
      this.roiZoom();
    });
  }
  chuyenPhong(e: Luot, phong: string, khoa: string) {
    Q.moveRoom(e.id, phong);
    A.toast(T(khoa, { room: tenPhongChon(phong) }), 'ok');
    ve();
  }
  hoiChuyenPhong(e: Luot) {
    const nut = this.phongChon(Q.read())
      .filter((o) => o.id !== (e.want || ''))
      .map(
        (o) => `<button class="btn b-o" data-dlg="w:${esc(o.id)}">${esc(noi([o.ten, o.E && (o.E.mins ? T('rWait', { n: o.E.mins }) : T('wNow'))]))}</button>`,
      );
    A.dialog({
      title: T('mvTitle'),
      cls: 'dlg-sm',
      cancel: T('mvKeep'),
      html: `${p(T('mvText'))}<div class="stack mq-moveopts">${nut.join('')}</div>`,
    }).then((v) => {
      if (typeof v === 'string' && v.indexOf('w:') === 0) this.chuyenPhong(e, v.slice(2), 'tMoved');
    });
  }
  /* Chọn phòng khi xếp hàng: mặc định phòng nào trống trước (hàng chung), hoặc chọn đích danh một phòng */
  phongChon(d: DuLieu) {
    return [
      { id: '', ten: T('wAny') },
      ...Q.rooms()
        .filter(Q.roomOpen)
        .map((r) => ({ id: r.id, ten: Q.roomLabel(r) })),
    ].map((o) => ({
      ...o,
      E: Q.estimate(d, null, o.id),
    }));
  }

  /* ---------- Câu hỏi đã gửi ---------- */
  hoiNgay(ten: string) {
    A.mentorAsk({ title: ten }).then(ve);
  }
  suaCau(q: CauHoi) {
    H()
      .hop(T('kEdit'), Q.cur(q).text, false, T('kEditOk'))
      .then((r) => {
        if (!r) return;
        if (r.text.length < 5) return A.toast(T('tShort'), 'warn');
        Q.editAsk(q.id, r.text);
        A.toast(T('tEdited'), 'ok');
        ve();
      });
  }
  /* Chưa gửi được thì mở lại hộp với đúng chữ vừa gõ */
  private chuaToi(moLai: () => void) {
    A.toast(T('tNotSent2'), { type: 'warn', key: 'mq-notsent' });
    moLai();
  }
  boSung(q: CauHoi, chu = '') {
    H()
      .hop(T('kAdd'), chu, true, T('kAddOk'))
      .then((r) => {
        if (!r || (!r.text && !r.files.length)) return;
        Q.addTo(q.id, r.text, r.files);
        Q.sent().then((ok) => (ok ? A.toast(T('tAdded'), 'ok') : this.chuaToi(() => this.boSung(q, r.text))));
        ve();
      });
  }
  /* Chưa có gói Mentor trả phí: Hỏi thêm tính vào số câu hỏi thử */
  hoiThem(q: CauHoi, chu = '') {
    const thu = !Q.right().text,
      con = Q.freeLeft();
    if (thu && con <= 0) {
      A.dialog({ title: T('kMore'), cls: 'dlg-sm', html: p(T('kMoreOut')), ok: T('bShop'), cancel: T('fCancel') }).then((ok) => {
        if (ok) A.showShop('mentor');
      });
      return;
    }
    H()
      .hop(T('kMore'), chu, true, T('kMoreOk'), thu ? T('kMoreTrial', { n: con }) : '')
      .then((r) => {
        if (!r) return;
        if (r.text.length < 5) return A.toast(T('tShort'), 'warn');
        Q.followUp(q.id, r.text, r.files, thu);
        if (thu && !A.auth?.trial) Q.useFree();
        Q.sent().then((ok) => {
          if (A.auth?.trial) return A.thuGui!();
          if (ok) return A.toast(T('tMore'), 'ok');
          if (thu) Q.backFree();
          this.chuaToi(() => this.hoiThem(q, r.text));
        });
        ve();
      });
  }
  rutCau(q: CauHoi) {
    const m = (q.more || []).slice(-1)[0],
      them = !!m && !m.answer,
      thu = them ? m.trial : q.trial;
    A.dialog({
      title: T('offTitle'),
      html: p(noi([T(them ? 'offMore' : 'offText'), thu && T('offTrial')], ' ')),
      ok: T('offOk'),
      cancel: T('offKeep'),
      cls: 'dlg-sm',
    }).then((ok) => {
      if (!ok) return;
      Q.withdraw(q.id);
      Q.sent().then((toi) => A.toast(T(toi ? 'tOff' : 'tNotOff'), toi ? 'ok' : { type: 'warn' }));
      ve();
    });
  }

  /* ---------- Bản mẫu ---------- */
  mauNguoiSau() {
    const d = Q.read(),
      ban = d.list.filter((x) => ['in', 'call'].includes(x.status) && !x.me).sort((x, y) => (x.inAt || x.callAt || 0) - (y.inAt || y.callAt || 0))[0],
      trong = Q.rooms().find((r) => !d.list.some((x) => x.room === r.id && ['in', 'call'].includes(x.status))),
      r = trong ? trong.id : ban && ban.room;
    if (r) Q.finishRoom(r, true);
    else A.toast(T('demoBusy'), 'info');
  }
  mauLamLai() {
    try {
      localStorage.removeItem(Q.KEY);
    } catch (x) {
      /* bỏ qua */
    }
    Q.read();
  }
}
