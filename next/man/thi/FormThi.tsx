import { useEffect, useLayoutEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { A, type DangKy, type NhapThi, type ThongTin } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, di, useDuLieu } from '../nen/man';
import { DayBuoc, DongRieng, X } from './chung';

/* Biểu mẫu Đăng ký thi 3 bước: kỳ thi, thời gian; thông tin cá nhân; xem lại và gửi. Mở từ /dang-ky-thi (chưa gửi lần nào), /dang-ky-thi/moi và /dang-ky-thi/<mã>/sua.
   Đang điền thì lưu nháp trên máy sau mỗi lần gõ; gửi hỏng vẫn còn nháp. */
const BUOC = ['Kỳ thi, thời gian', 'Thông tin cá nhân', 'Xem lại và gửi'];
const NAM = 365.25 * 864e5;
/* Tài khoản mẫu: điền nhanh các ô còn trống để thử, không đụng ô đã gõ */
const MAU = (): ThongTin => ({
  fullName: 'Nguyễn Thử Nghiệm',
  dob: '2002-03-04',
  gender: 'Nữ',
  birthPlace: 'Đồng Nai',
  ethnic: 'Kinh',
  nationality: 'Việt Nam',
  idType: 'CCCD',
  idNo: '000000000000',
  idIssue: '2021-05-20',
  idPlace: 'Bộ Công an',
  phone: '0900000000',
  email: 'thu@example.com',
  address: '1 Lê Lợi, TP.HCM',
  org: 'Trường thử nghiệm',
  purpose: A.REG_PURPOSES[0],
});
type Loi = Record<string, string>;
type Mau = {
  F: NhapThi;
  step: number;
  loi: Loi;
  khoiPhuc: boolean /* đang mở lại nháp */;
  dung: boolean /* đã đụng vào form */;
  xong: boolean;
  ban: boolean;
  hong: string /* mã câu báo gửi không được */;
};
const khoaNhap = (cu: DangKy | null) => A.thi.DK0 + (cu ? '-' + cu.id : '');
const tuoi = (dob: string) => (new Date(A.thi.today()).getTime() - new Date(dob).getTime()) / NAM;
const dangGui = () => /^#\/dang-ky-thi(\/moi|\/.*sua)?$/.test(A.loc.hash);

/* Kỳ thi này đang có đăng ký chưa xong thì không mở thêm */
const daCo = (ky: string, cu: DangKy | null) =>
  cu
    ? undefined
    : A.examRegs
        .all()
        .find((r) => r.exam === ky && (A.thi.OPEN.includes(r.status) || (r.status === 'registered' && (!r.date || A.thi.days(r.date) >= 0))));
/* Đổi kỳ thi: giữ mức, bài thi nếu kỳ thi mới cũng có, không thì lấy mục tiêu của học viên */
function hopKyThi(F: NhapThi) {
  const c = A.thi.exCfg(F.exam),
    L = c.levels || [],
    T = c.tests || [],
    p = A.store.get().profile,
    muc = (p.goals || {})[F.exam] || p.target;
  if (!L.includes(F.level)) F.level = L.includes(muc as string) ? (muc as string) : '';
  if (!T.includes(F.test)) F.test = T[0] || '';
}
function formMoi(cu: DangKy | null): NhapThi {
  let F: NhapThi;
  if (cu) {
    const g = JSON.parse(JSON.stringify(cu)) as DangKy;
    F = { ...g, any: !!cu.month && !(cu.weeks || []).length, month: cu.month || 'none', info: { ...g.info, idNo: '' } };
  } else {
    const p = A.store.get().profile,
      L = A.thi.exams().map((x) => x.exam),
      own = [...new Set(A.COURSES.filter((c) => c.owned).map((c) => c.exam))].filter((x) => L.includes(x)),
      mot = L.length === 1 ? L[0] : own.length === 1 ? own[0] : '';
    F = {
      id: 'er' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      exam: mot && !daCo(mot, null) ? mot : '',
      test: '',
      level: '',
      month: '',
      weeks: [],
      any: false,
      city: '',
      need: '',
      note: '',
      info: { fullName: p.fullName || p.name || '', phone: p.phone || '', email: p.email || '', nationality: 'Việt Nam', idType: 'CCCD' },
      status: '',
    };
  }
  if (F.exam) hopKyThi(F);
  return F;
}
function moForm(cu: DangKy | null): Mau {
  const T = A.thi,
    sv = T.draftOf(khoaNhap(cu)),
    F = sv ? sv.F : formMoi(cu);
  F.agree = false;
  const cho = sv ? F.month + (F.weeks || []).join() : '';
  /* nháp cũ: tháng, tuần đã qua thì chọn lại */
  if (F.month && F.month !== 'none') {
    if (!T.months().includes(F.month)) {
      F.month = '';
      F.weeks = [];
    } else F.weeks = (F.weeks || []).filter((w) => T.wOpen(F.month).includes(w));
  }
  if (F.exam) hopKyThi(F);
  const qua = !!sv && cho !== F.month + (F.weeks || []).join(); /* thời gian đã chọn vừa bị bỏ: về bước 1 để chọn lại */
  return { F, step: sv && !qua ? Math.min(2, sv.step || 0) : 0, loi: {}, khoiPhuc: !!sv, dung: false, xong: false, ban: false, hong: '' };
}

function Nhom({ ten, children }: { ten: string; children: ReactNode }) {
  return (
    <div className="er-q flex flex-col gap-2.5 [&_h3]:text-16 [&_h3]:m-0">
      <h3>{ten}</h3>
      <div className="form">{children}</div>
    </div>
  );
}
function Hoi({ ten, loi, children }: { ten: string; loi?: string; children: ReactNode }) {
  return (
    <div className={'er-q flex flex-col gap-2.5 [&_h3]:text-16 [&_h3]:m-0' + (loi ? ' er-bad' : '')} role="group" aria-label={ten}>
      <h3>{ten}</h3>
      {children}
      {loi ? <p className="er-err">{loi}</p> : null}
    </div>
  );
}
const Chon = ({ on, t, s, ...o }: { on: boolean; t: string; s?: string; onClick: () => void }) => (
  <button type="button" className="er-s" aria-pressed={on} {...o}>
    <b>{t}</b>
    {s ? <small>{s}</small> : null}
  </button>
);
const TuyY = () => (
  <>
    {' '}
    <small className="muted">(không bắt buộc)</small>
  </>
);

export function FormThi({ cu, onDung }: { cu: DangKy | null; onDung?: () => void }) {
  const ve = useDuLieu(),
    T = A.thi,
    ref = useRef<Mau>(null),
    M = (ref.current ??= moForm(cu)),
    hen = useRef(0);
  const { F, step, loi } = M,
    I = F.info,
    KHOA = khoaNhap(cu),
    hoChieu = I.idType === 'Hộ chiếu',
    /* sửa đăng ký cũ: để trống ô số giấy tờ là giữ số đã gửi */
    coSo = !!cu && !!cu.info.idNo && I.idType === cu.info.idType,
    thang = F.month && F.month !== 'none' ? F.month : '';

  /* ---------- Nháp ---------- */
  const ghi = () => {
    try {
      localStorage.setItem(KHOA, JSON.stringify({ v: 2, F: M.F, step: M.step, at: Date.now() }));
    } catch {
      /* bộ nhớ đầy: bỏ qua */
    }
  };
  const luuNhap = () => {
    clearTimeout(hen.current);
    if (M.F.exam && !M.xong) hen.current = window.setTimeout(ghi, 300);
  };
  const boNhap = () => {
    clearTimeout(hen.current);
    localStorage.removeItem(KHOA);
  };
  useEffect(
    () => () => {
      clearTimeout(hen.current);
      if (M.F.exam && M.dung && !M.xong) ghi();
    },
    [],
  );
  /* Mọi thay đổi trên form đi qua đây */
  const doi = (lam: () => void) => {
    M.dung = true;
    onDung?.();
    lam();
    luuNhap();
    ve();
  };
  const go = (o: ThongTin | NhapThi, k: string, v: string | boolean) =>
    doi(() => {
      (o as Record<string, unknown>)[k] = v;
      delete M.loi[k];
      if (k === 'idType') M.loi = {};
    });

  /* ---------- Ô nhập ---------- */
  const oNhap = (k: string, ruot: (id: string, mo: object) => ReactNode, phu?: string, tuyY?: boolean) => (
    <div className={'field' + (loi[k] ? ' er-bad' : '')} key={k}>
      <label htmlFor={'er-' + k}>
        {T.nhan(k)}
        {tuyY ? <TuyY /> : null}
      </label>
      {ruot('er-' + k, loi[k] ? { 'aria-invalid': true, 'aria-describedby': 'er-e-' + k } : {})}
      {loi[k] ? (
        <small className="er-err" id={'er-e-' + k}>
          {loi[k]}
        </small>
      ) : phu ? (
        <small className="muted" data-hint={k}>
          {phu}
        </small>
      ) : null}
    </div>
  );
  const danhDau = (o: object, k: string) => (o === F ? { 'data-f': k } : { 'data-i': k });
  const gt = (o: object, k: string) => String((o as Record<string, unknown>)[k] || '');
  const chu = (o: ThongTin | NhapThi, k: string, thuoc: InputHTMLAttributes<HTMLInputElement>, phu?: string, tuyY?: boolean) =>
    oNhap(
      k,
      (id, mo) => <input id={id} {...danhDau(o, k)} value={gt(o, k)} onChange={(e) => go(o, k, e.target.value)} {...thuoc} {...mo} />,
      phu,
      tuyY,
    );
  const chonMot = (o: ThongTin | NhapThi, k: string, L: string[]) =>
    oNhap(k, (id, mo) => (
      <select id={id} {...danhDau(o, k)} value={gt(o, k)} onChange={(e) => go(o, k, e.target.value)} {...mo}>
        <option value="">Chọn…</option>
        {L.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    ));
  const goiY = (id: string, L?: string[]) => (
    <datalist id={id}>
      {(L || []).map((x) => (
        <option key={x} value={x} />
      ))}
    </datalist>
  );

  /* ---------- Bước 1 ---------- */
  const doiKy = (ky: string) =>
    doi(() => {
      if (F.exam !== ky) {
        F.exam = ky;
        F.level = '';
        F.test = '';
        hopKyThi(F);
      }
      M.loi = {};
    });
  const doiThang = (m: string) =>
    doi(() => {
      if (F.month !== m) {
        F.month = m;
        F.weeks = [];
        F.any = false;
      }
      delete loi.month;
      delete loi.weeks;
    });
  const doiTuan = (w: number | 'any') =>
    doi(() => {
      if (w === 'any') {
        F.any = !F.any;
        F.weeks = [];
      } else {
        F.any = false;
        F.weeks = F.weeks.includes(w) ? F.weeks.filter((x) => x !== w) : F.weeks.concat(w).sort();
      }
      delete loi.weeks;
    });
  const buocThoiGian = () => {
    const c = T.exCfg(F.exam);
    return (
      <>
        <Hoi ten={X('erQExam')} loi={loi.exam}>
          <div className="er-pick2">
            {T.exams().map((e) => {
              const t = daCo(e.exam, cu);
              return t ? (
                <a key={e.exam} className="card pad er-opt" href={A.url.examReg(t.id)}>
                  <b>{e.exam}</b>
                  <span className="muted">{X('erTaken')}</span>
                </a>
              ) : (
                <button
                  key={e.exam}
                  type="button"
                  className="card pad er-opt"
                  data-ex={e.exam}
                  aria-pressed={F.exam === e.exam}
                  hidden={!!cu && cu.exam !== e.exam}
                  onClick={() => doiKy(e.exam)}
                >
                  <b>{e.exam}</b>
                  <span className="muted">{e.desc || ''}</span>
                </button>
              );
            })}
          </div>
        </Hoi>
        {F.exam ? (
          <>
            <Hoi ten={X('erQMonth')} loi={loi.month}>
              <div className="flex flex-wrap gap-2">
                {T.months().map((x) => (
                  <Chon key={x} data-mo={x} on={F.month === x} t={T.mText(x)} onClick={() => doiThang(x)} />
                ))}
                <Chon data-mo="none" on={F.month === 'none'} t={X('erMonthNo')} onClick={() => doiThang('none')} />
              </div>
            </Hoi>
            {thang ? (
              <Hoi ten={X('erQWeek', { thang: A.lowF(T.mText(thang)) })} loi={loi.weeks}>
                <div className="flex flex-wrap gap-2">
                  {T.wOpen(thang).map((w) => (
                    <Chon key={w} data-we={w} on={!F.any && F.weeks.includes(w)} t={'Tuần ' + w} s={T.wText(thang, w)} onClick={() => doiTuan(w)} />
                  ))}
                  <Chon data-we="any" on={F.any} t={X('erWeekAny')} onClick={() => doiTuan('any')} />
                </div>
                {(F.any || F.weeks.length) && T.soon({ exam: F.exam, month: thang, weeks: F.any ? [] : F.weeks }) ? (
                  <p className="er-soon m-0 px-3.5 py-2.5 rounded-10 bg-ambT text-[#8A4B00] text-14">{X('erSoon', { ky: F.exam })}</p>
                ) : null}
              </Hoi>
            ) : null}
            <div className="form">
              {chonMot(F, 'level', c.levels || [])}
              {(c.tests || []).length ? chonMot(F, 'test', c.tests!) : null}
              {chu(F, 'city', { list: 'er-cities', maxLength: 80, autoComplete: 'off', placeholder: 'Ví dụ: TP.HCM' })}
              {chu(F, 'need', { type: 'date', min: T.today() }, X('erNeedS'), true)}
            </div>
            {goiY('er-cities', T.cfg().cities)}
            <div className="field">
              <label htmlFor="er-note">
                {T.nhan('note')}
                <TuyY />
              </label>
              <textarea
                id="er-note"
                data-f="note"
                rows={2}
                maxLength={400}
                placeholder={X('erNotePh')}
                value={F.note || ''}
                onChange={(e) => go(F, 'note', e.target.value)}
              />
            </div>
          </>
        ) : null}
      </>
    );
  };

  /* ---------- Bước 2 ---------- */
  const vstep = F.exam === 'VSTEP';
  const buocCaNhan = () => (
    <>
      {T.mau() ? (
        <button
          type="button"
          className="btn btn-sm b-o er-mau"
          data-er-mau=""
          onClick={() =>
            doi(() => {
              for (const [k, v] of Object.entries(MAU())) if (!String(I[k] || '').trim() && !(k === 'idNo' && coSo)) I[k] = v;
              M.loi = {};
            })
          }
        >
          {X('erMau')}
        </button>
      ) : null}
      <Nhom ten={X('erG1')}>
        {chu(
          I,
          'fullName',
          { autoComplete: 'name', maxLength: 60 },
          F.exam === 'APTIS' ? X('erLatin', { ten: T.latin(I.fullName) || 'NGUYEN VAN A' }) : '',
        )}
        {chu(I, 'dob', { type: 'date', autoComplete: 'bday', max: T.today() })}
        {chonMot(I, 'gender', ['Nam', 'Nữ'])}
        {vstep ? chu(I, 'birthPlace', { maxLength: 60, placeholder: 'Ví dụ: Đồng Nai' }) : null}
        {vstep ? chu(I, 'ethnic', { maxLength: 30, placeholder: 'Ví dụ: Kinh' }) : null}
        {chu(I, 'nationality', { maxLength: 40 })}
      </Nhom>
      <Nhom ten={X('erG2')}>
        {chonMot(I, 'idType', ['CCCD', 'Hộ chiếu'])}
        {chu(
          I,
          'idNo',
          { inputMode: hoChieu ? 'text' : 'numeric', maxLength: 14, autoComplete: 'off', placeholder: coSo ? T.mask(cu!.info.idNo) : undefined },
          coSo ? X('erIdKeep') : hoChieu ? '' : X('erId12'),
        )}
        {chu(I, 'idIssue', { type: 'date', max: T.today() })}
        {chu(I, 'idPlace', { list: 'er-places', maxLength: 80, autoComplete: 'off', placeholder: 'Ví dụ: Bộ Công an' })}
        {chu(I, 'idExpiry', { type: 'date' }, hoChieu ? '' : X('erExpS'), !hoChieu)}
        {goiY('er-places', T.cfg().idPlaces)}
      </Nhom>
      <Nhom ten={X('erG3')}>
        {chu(I, 'phone', { type: 'tel', inputMode: 'tel', maxLength: 14, autoComplete: 'tel' }, X('erPhoneS'))}
        {chu(I, 'email', { type: 'email', autoComplete: 'email', maxLength: 80 })}
        {chu(I, 'address', { maxLength: 160, autoComplete: 'street-address' })}
      </Nhom>
      <Nhom ten={X('erG4')}>
        {chu(I, 'org', { maxLength: 100 })}
        {chu(I, 'studentId', { maxLength: 30, autoComplete: 'off' }, '', true)}
        {chonMot(I, 'purpose', A.REG_PURPOSES)}
        {chu(I, 'specialNote', { maxLength: 200, placeholder: X('erSpecPh') }, '', true)}
      </Nhom>
    </>
  );

  /* ---------- Bước 3 ---------- */
  /* Đăng ký như sẽ gửi đi, theo những gì đang điền */
  const nay = (): DangKy => {
    const { any, agree, ...r } = F;
    return { ...r, month: thang, weeks: any ? [] : F.weeks, info: { ...I, ...(coSo && !I.idNo ? { idNo: cu!.info.idNo } : {}) } };
  };
  const buocXem = () => {
    const r = nay(),
      tx = A.MENTOR_ROOM ? A.mq?.tx : undefined,
      link = tx ? { u: tx('cPolicyUrl'), t: tx('cPolicy') } : { u: 'https://thetutors.edu.vn/chinh-sach-bao-mat/', t: 'Xem chính sách' };
    return (
      <>
        <div className="er-kv">
          <Html h={A.regWantRows(r)} />
        </div>
        <div className="er-kv">
          <Html h={A.regInfoRows(r.info, r.exam)} />
        </div>
        <label className={'er-chk' + (loi.agree ? ' er-bad' : '')}>
          <input type="checkbox" data-f="agree" checked={!!F.agree} onChange={(e) => go(F, 'agree', e.target.checked)} />
          <span>
            {X('erAgree') + ' '}
            <a href={link.u} target="_blank" rel="noopener">
              {link.t}
            </a>
          </span>
        </label>
        {loi.agree ? <p className="er-err">{loi.agree}</p> : null}
        {I.dob && tuoi(I.dob) < 16 ? <p className="er-soon m-0 px-3.5 py-2.5 rounded-10 bg-ambT text-[#8A4B00] text-14">{X('erTeen')}</p> : null}
        <p className="text-13 text-mute flex gap-1.5 items-start m-0">
          <Icon ve="info" s={14} />
          {' ' + X(T.thu() ? 'erPrivTry' : T.mau() ? 'erPrivDemo' : 'erFree')}
        </p>
        {M.hong ? (
          <div className="exp-note warn" role="alert">
            <span className="exp-ic" aria-hidden="true">
              <Icon ve="info" s={18} />
            </span>
            <p>{X(M.hong)}</p>
            {M.hong === 'erOpen' && daCo(F.exam, cu) ? (
              <a className="btn btn-sm b-o" href={A.url.examReg(daCo(F.exam, cu)!.id)}>
                {X('erSeeOld')}
              </a>
            ) : A.zaloNum() && M.hong !== 'erLateEdit' ? (
              <button type="button" className="btn btn-sm b-o" data-er="zalo" onClick={() => T.zalo(nay())}>
                <Icon ve="zalo" s={16} /> {X('erZalo')}
              </button>
            ) : null}
          </div>
        ) : null}
      </>
    );
  };

  /* ---------- Kiểm và gửi ---------- */
  const kiem = (): Loi => {
    const E: Loi = {},
      can = (o: object, L: string[]) => L.forEach((k) => !gt(o, k).trim() && (E[k] = X('erNeedF'))),
      homNay = T.today();
    if (step === 0) {
      if (!F.exam || daCo(F.exam, cu)) return { exam: X(F.exam ? 'erOpen' : 'erNeedExam') }; /* đơn cũ của kỳ này vừa về từ máy chủ */
      if (!F.month) E.month = X('erNeedMonth');
      else if (thang && !F.any && !F.weeks.length) E.weeks = X('erNeedWeek');
      can(F, ['level', 'city', ...((T.exCfg(F.exam).tests || []).length ? ['test'] : [])]);
      if (F.need && F.need < homNay) E.need = X('erBadDate');
    }
    if (step === 1) {
      can(I, ['fullName', 'dob', 'gender', 'nationality', 'idType', 'idIssue', 'idPlace', 'phone', 'email', 'address', 'org', 'purpose']);
      can(I, [...(coSo ? [] : ['idNo']), ...(vstep ? ['birthPlace', 'ethnic'] : []), ...(hoChieu ? ['idExpiry'] : [])]);
      const so = String(I.idNo || '').replace(/[\s.-]/g, '');
      if (I.fullName && I.fullName.trim().split(/\s+/).length < 2) E.fullName = 'Bạn ghi đủ họ và tên nhé';
      if (so && !(hoChieu ? /^[A-Z0-9]{6,12}$/i : /^\d{12}$/).test(so)) E.idNo = hoChieu ? 'Số hộ chiếu chưa đúng' : 'Số CCCD gồm 12 chữ số';
      if (I.phone && !/^0\d{9}$/.test(I.phone.replace(/[\s.-]/g, ''))) E.phone = 'Số điện thoại cần đủ 10 số và bắt đầu bằng 0';
      if (I.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I.email.trim())) E.email = 'Email chưa đúng';
      if (I.dob && !(tuoi(I.dob) >= 13 && tuoi(I.dob) <= 90)) E.dob = 'Ngày sinh chưa đúng';
      if (I.idIssue && (I.idIssue > homNay || (I.dob && I.idIssue < I.dob))) E.idIssue = 'Ngày cấp chưa đúng';
      if (I.idExpiry && I.idExpiry < (thang ? T.wDay(thang, F.any ? 4 : Math.max(...F.weeks)) : homNay)) E.idExpiry = X('erExpBad');
    }
    if (step === 2 && !F.agree) E.agree = X('erAgreeNo');
    return E;
  };
  const guiXong = (r: DangKy, bao: string) => {
    boNhap();
    M.xong = true;
    A.toast(X(bao), 'ok');
    if (dangGui()) di(A.url.examReg(r.id)); /* đã bấm sang trang khác trong lúc chờ thì không kéo về */
  };
  const gui = (nut: Element) => {
    if (M.ban) return;
    const luc = Date.now(),
      { srv: _srv, hist: _hist, ...r } = nay();
    r.info = {
      ...r.info,
      phone: String(I.phone).replace(/\D/g, ''),
      idNo: String(I.idNo || (cu && !cu.srv && coSo ? cu.info.idNo : ''))
        .replace(/[\s.-]/g, '')
        .toUpperCase(),
      email: I.email.trim(),
      fullName: I.fullName.trim().replace(/\s+/g, ' '),
    };
    if (!vstep) {
      delete r.info.birthPlace;
      delete r.info.ethnic;
    }
    if (T.thu()) {
      /* Dùng thử: chỉ lưu trên máy này. Đang chờ chốt lịch mà đổi nhu cầu thì tìm lại từ đầu */
      const doiY = !!cu && T.want(cu) + cu.city + cu.note !== T.want(r) + r.city + r.note,
        status = !cu || cu.status === 'fix' || (cu.status === 'agree' && doiY) ? 'received' : cu.status;
      const o: DangKy = {
        ...(cu || { at: luc, msg: '', place: '', date: '', time: '', fee: '', sbd: '', score: '' }),
        ...r,
        status,
        upd: luc,
        hist: ((cu && cu.hist) || []).concat({ s: status, at: luc, note: cu ? 'Học viên sửa thông tin' : 'Học viên gửi thông tin' }),
      };
      if (status === 'received') o.ok = 0;
      if (!o.info.idNo && cu) o.info.idNo = cu.info.idNo;
      if (A.examRegs.put(o)) guiXong(o, cu ? 'erEdited' : 'erSavedDemo');
      return;
    }
    M.ban = true;
    M.hong = '';
    clearTimeout(hen.current);
    ghi();
    const { exam, test, level, month, weeks, city, need, note, info } = r;
    A.busyBtn(
      T.send('send', {
        id: r.id,
        demo: T.mau() ? '1' : '',
        edit: cu && cu.srv ? '1' : '',
        o: JSON.stringify({ exam, test, level, month, weeks, city, need, note, info }),
      }).then((z) => {
        M.ban = false;
        if (z.o) T.keep(z.o);
        if (z.ok) return guiXong(z.o || r, cu && dangGui() ? 'erEdited' : 'erSentOk');
        if (z.error === 'open') T.pull(0, true);
        ghi();
        M.hong = { st: 'erLateEdit', open: 'erOpen', many: 'erMany', data: 'erData' }[z.error || ''] || 'erNet';
        ve();
      }),
      nut,
    );
  };
  const toi = useRef(0); /* 1: vừa đổi bước, 2: vừa báo lỗi */
  useLayoutEffect(() => {
    const viec = toi.current;
    toi.current = 0;
    if (viec === 1) {
      scrollTo(0, 0);
      document.querySelector<HTMLElement>('.er-wsteps')?.focus({ preventScroll: true }); /* trình đọc màn hình đọc tên bước mới */
    }
    if (viec === 2) {
      const e = document.querySelector('.er-wiz .er-bad');
      if (!e) return;
      scrollBy({ top: e.getBoundingClientRect().top - 120 });
      const i = e.querySelector<HTMLElement>('input,select');
      if (i) i.focus({ preventScroll: true });
    }
  });
  const lui = () => {
    if (M.ban) return; /* đang gửi */
    toi.current = 1;
    doi(() => {
      M.step--;
      M.loi = {};
      M.hong = '';
    });
  };
  const tiep = (nut: Element) => {
    const E = kiem(),
      sai = Object.keys(E).length > 0;
    if (!sai && step === 2) {
      M.dung = true;
      return gui(nut);
    }
    toi.current = sai ? 2 : 1;
    doi(() => {
      M.loi = E;
      if (!sai) M.step++;
    });
  };
  const lamLai = () => {
    boNhap();
    Object.assign(M, { F: formMoi(cu), step: 0, loi: {}, khoiPhuc: false, dung: false, xong: false, ban: false, hong: '' });
    ve();
  };
  return (
    <section className="card pad stack er-wiz">
      <DayBuoc cls="er-wsteps" L={BUOC} cur={step} tabIndex={-1} aria-label={`Bước ${step + 1}/3: ${BUOC[step]}`} />
      {M.khoiPhuc ? (
        <div className="er-restore flex items-center justify-between gap-2.5 flex-wrap px-3.5 py-2 rounded-10 bg-grnT text-grnI text-13 font-semibold [&_span]:flex [&_span]:gap-1.5 [&_span]:items-center">
          <span>
            <Icon ve="check" s={14} />
            {' ' + X('erDraft')}
          </span>
          <button type="button" className="btn b-link" data-er-reset="" onClick={lamLai}>
            {cu ? 'Bỏ thay đổi' : 'Điền lại từ đầu'}
          </button>
        </div>
      ) : null}
      {step ? <p className="muted m-0 text-15">{X(step === 1 ? 'erTip2' : 'erTip3')}</p> : null}
      {step === 1 ? <DongRieng /> : null}
      {[buocThoiGian, buocCaNhan, buocXem][step]()}
      {step === 0 && !F.exam ? null : (
        <div className="row er-nav [border-top:1px_solid_var(--line)] pt-4">
          {step ? (
            <button type="button" className="btn b-o" data-nav="-1" onClick={lui}>
              Quay lại
            </button>
          ) : (
            <span />
          )}
          <button type="button" className="btn b-r" data-nav="1" onClick={(e) => tiep(e.currentTarget)}>
            {step === 2 ? X(cu ? 'erSendEdit' : 'erSend') : 'Tiếp tục'}
          </button>
        </div>
      )}
    </section>
  );
}
dangKy('examRegNew', (id) => {
  const cu = id ? A.examRegs.find(id) || null : null;
  if (id && (!cu || !A.thi.OPEN.includes(cu.status))) return () => A.views.examRegDetail(id); /* trung tâm đã đăng ký xong: chỉ xem */
  const co = A.examRegs.all().length > 0; /* chưa gửi lần nào: đây cũng là trang Đăng ký thi, không có gì để quay về */
  return {
    title: cu ? 'Sửa đăng ký thi' : co ? 'Đăng ký mới' : 'Đăng ký thi',
    edit: () => (document.querySelector('.er-wsteps li:nth-child(2).cur') ? '#/chu-giao-dien/reg-purposes' : '#/don-dang-ky-thi'),
    crumb: co ? [A.url.examRegs(), 'Đăng ký thi'] : undefined,
    than: <FormThi cu={cu} />,
  };
});
