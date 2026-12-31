import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, di, useDuLieu, type Mo } from '../nen/man';
import { cacKhoa, chuTrongMau, F, khach, maMau, nhieuKhoa, phaiChon, soCuaToi, soKhac, tx, voucher, type Suat, type Voucher } from './may';

/* Luồng [afi], trang học viên: #/thanh-vien-dac-biet[/<mã>]. Nhập mã, xem voucher, tạo tài khoản hoặc đăng nhập rồi mở khóa, đều ở đây (từ 31/12/2026, trước đó nửa đầu nằm ở web).
   Link cũ do web đưa sang có kèm vé (?ve=...): người đó đã kích hoạt ở web, app chỉ còn việc tạo tài khoản rồi mở khóa.
   Mỗi màn một việc: chưa có mã thì chỉ ô nhập; có mã thì tấm voucher với một nút; xong thì nút Vào học. Trạng thái, gọi máy chủ: may.ts. Trang trưởng nhóm: src/js/views/afi-nhom.js */
const giuaDau = (s: string) => s.replace(/(^|, )(Lộ|Gói)/g, (x) => x.toLowerCase()); /* "Lộ trình VSTEP" đứng giữa câu */
const Cho = ({ chu }: { chu: string }) => (
  <div className="card empty afi-wait" aria-busy="true">
    <span className="co-spin" aria-hidden="true" />
    <p className="muted">{chu}</p>
  </div>
);
const Hop = ({ mood, ten, phu, children }: { mood: string; ten: string; phu: string; children?: ReactNode }) => (
  <div className="card empty afi-box">
    <Be mood={mood} s={88} />
    <h2>{ten}</h2>
    <p className="muted">{phu}</p>
    {children}
  </div>
);
const NutMa = () => (
  <a className="btn b-o" href={A.url.afi()}>
    {tx('otherBtn')}
  </a>
);
const Loi = ({ id, children }: { id?: string; children: ReactNode }) => (
  <p className="er-err" id={id} role="alert">
    {children}
  </p>
);
const Zalo = () => {
  const C = A.contact(),
    z = String(C.zalo || C.hotline || '').replace(/\D/g, '');
  return z ? (
    <a className="text-redI font-semibold underline whitespace-nowrap" href={'https://zalo.me/' + z} target="_blank" rel="noopener">
      Nhắn Zalo
    </a>
  ) : null;
};
function LienHe() {
  const C = A.contact(),
    z = String(C.zalo || C.hotline || '').replace(/\D/g, '');
  if (!z) return null;
  return (
    <p className="muted afi-help afi-ct">
      {tx('needHelp') + ' '}
      <a href={'https://zalo.me/' + z} target="_blank" rel="noopener">
        Nhắn Zalo trung tâm
      </a>
      {C.hotline ? (
        <>
          {' hoặc gọi '}
          <a className="afi-tel" href={'tel:' + String(C.hotline).replace(/[^\d+]/g, '')}>
            {C.hotline}
          </a>
        </>
      ) : null}
      .
    </p>
  );
}
/* Tấm voucher: ai tặng, được gì, mã, hạn (cùng ý với ảnh voucher), dưới là một nút */
function Tam({ g, mood = 'happy', xong, children }: { g: Suat; mood?: string; xong?: boolean; children: ReactNode }) {
  const v = chuTrongMau(g);
  return (
    <section className="afi-vc">
      <div className="afi-vt">
        <div>
          <p className="afi-vf">{tx('giftBy', v)}</p>
          <h2>{v.khoa}</h2>
          <p className="afi-vp">{tx(g.pct >= 100 ? 'vcFree' : 'vcOff', v)}</p>
          {v.them ? <p className="mt-2.5 text-[15px] font-medium [overflow-wrap:anywhere]">{tx('vcAdd', v)}</p> : null}
        </div>
        <Be mood={mood} s={84} />
      </div>
      <div className="afi-vb stack">
        <div className="afi-vm">
          <span className="afi-code">{F.show(g.code)}</span>
          {!g.start && g.until && !xong ? <span>{tx('vcHan', v)}</span> : null}
        </div>
        {g.note ? <p className="muted">{g.note}</p> : null}
        {children}
      </div>
    </section>
  );
}
const Xong = ({ ten, children, role }: { ten: string; children?: ReactNode; role?: string }) => (
  <div className="afi-ok" role={role}>
    <span className="afi-tick">
      <Icon ve="check" s={18} />
    </span>
    <div>
      <h3 className="afi-t">{ten}</h3>
      {children}
    </div>
  </div>
);
/* Số tiền còn trả của từng khóa trong suất dưới 100% */
const conTra = (cids: { cid: string }[], g: Suat) =>
  cids.map((u) => {
    const ky = A.findCourse(u.cid)!.exam;
    return { cid: u.cid, full: F.fullPrice(g.months, ky), gia: F.payPrice(g.months, ky, g.pct) };
  });
const ConTra = ({ L }: { L: { full: number; gia: number }[] }) => (
  <div className="afi-pay">
    <span>{tx('payLeft')}</span>
    <span>
      <s>{A.money(L.reduce((t, x) => t + x.full, 0))}</s> <b>{A.money(L.reduce((t, x) => t + x.gia, 0))}</b>
    </span>
  </div>
);

function DaMo({ M, g }: { M: Voucher; g: Suat }) {
  const r = M.daMo(),
    L = cacKhoa(g),
    v = chuTrongMau(g),
    them = !!r && r.cids.length > 0 && r.cids.every((c) => r.how[c] === 'ext') /* đang có khóa: cộng thêm tháng */,
    hoi = L.map((u) =>
      u.ex
        ? A.packOf(u.ex)
            .map((x) => A.startAsk(x))
            .join('')
        : '',
    ).join('') /* gói nhiều chặng: hỏi học từ chặng nào */,
    han = (u: { cid: string }) => {
      const x = A.account().items.find((i) => i.cid === u.cid);
      return !x ? '' : x.wait ? 'Hạn ' + A.endTx(x) : 'Học đến ' + F.dmy(x.end);
    };
  const nut = L.map((u, i) => (
    <a key={u.id} className={'btn ' + (i ? 'b-o' : 'b-r')} data-gomine="" href={u.ex ? A.url.courses() : A.url.course(u.cid)}>
      {L.length > 1 ? 'Vào ' + giuaDau(u.name) : 'Vào học'}
    </a>
  ));
  return (
    <>
      <Tam g={g} mood="win" xong>
        <Xong ten={them ? tx('doneExt', v) : tx('doneTitle', { ...v, khoa: giuaDau(v.khoa) })}>
          {L.map((u) => (
            <p key={u.id} className="muted">
              {(L.length > 1 ? u.name + ' · ' : '') + han(u)}
            </p>
          ))}
          {F.coBuoi(g.add) ? (
            <p className="muted">
              {tx('addBuoi')} <Zalo />
            </p>
          ) : null}
        </Xong>
        {hoi ? null : nut}
      </Tam>
      {hoi ? (
        <>
          <Html h={hoi} />
          <section>
            <div className="stack">{nut}</div>
          </section>
        </>
      ) : null}
    </>
  );
}
function ConThanhToan({ M, g }: { M: Voucher; g: Suat }) {
  const L = conTra(cacKhoa(g), g).filter((x) => A.afiPlans(A.findCourse(x.cid)!).some((p) => p.afi === M.ma));
  return (
    <Tam g={g}>
      <h3 className="afi-t">{tx('claimTitle', chuTrongMau(g))}</h3>
      {L.length ? (
        <>
          <ConTra L={L} />
          <button className="btn b-r" data-afi="pay" onClick={M.thanhToan}>
            {A.muaOn() ? tx('payBtn') : A.uiTx('tvBtn')}
          </button>
        </>
      ) : null}
    </Tam>
  );
}

const conHan = (cid: string) => A.account().items.some((i) => i.cid === cid && i.left > 0);
function ChonKhoa({ M, g }: { M: Voucher; g: Suat }) {
  const v = chuTrongMau(g);
  return (
    <>
      {g.held ? (
        <Xong ten={tx('gotTitle')} role="status">
          <p className="muted">{tx('gotSub')}</p>
        </Xong>
      ) : (
        <h3 className="afi-t">{tx('pickAsk')}</h3>
      )}
      <div className="stack afi-list" role="radiogroup" aria-label={tx('pickAsk')}>
        {F.units({ cids: g.cids, pct: g.pct }).map((u) => {
          const gia = g.pct < 100 ? conTra(F.units({ cids: [u.id], pct: g.pct }), g)[0] : null;
          return (
            <label key={u.id} className={'sh-opt' + (M.khoa === u.id ? ' on' : '')}>
              <input type="radio" name="afi-cid" value={u.id} checked={M.khoa === u.id} onChange={() => M.chonKhoa(u.id)} />
              <span className="sh-tx">
                <b>{u.name}</b>
                <small>{(u.cids.every(conHan) ? tx('optExt', v) : u.sub) + (gia ? ' · ' + tx('payLeft') + ' ' + A.money(gia.gia) : '')}</small>
              </span>
            </label>
          );
        })}
      </div>
      {M.loiKhoa ? <Loi>{M.loiKhoa}</Loi> : <p className="muted afi-help">{tx('pickNote')}</p>}
    </>
  );
}
const DoiTaiKhoan = ({ children }: { children: ReactNode }) => (
  <p className="muted afi-help afi-me">
    {children}{' '}
    <button type="button" className="[border:0] [background:none] px-0 py-1.5 text-redI font-semibold underline [text-underline-offset:3px] cursor-pointer" data-logout="">
      {tx('swapAcc')}
    </button>
  </p>
);
const LuuY = ({ g }: { g: Suat }) => <p className="muted afi-help">{[tx(g.add?.length ? 'inclAdd' : 'inclNote', chuTrongMau(g)), g.add?.length && g.pct < 100 ? tx('addPay') : '', F.coBuoi(g.add) ? tx('addBuoi') : '', tx('seeNote', chuTrongMau(g))].filter(Boolean).join(' ')}</p>;
function NhanVoucher({ M, g }: { M: Voucher; g: Suat }) {
  const v = chuTrongMau(g),
    chon = phaiChon(g),
    gia = g.pct < 100 && !chon ? <ConTra L={conTra(cacKhoa(g), g)} /> : null;
  if (khach())
    return (
      <Tam g={g}>
        {gia}
        {g.ve ? <p>{tx('veNote', { sdt: g.ph || '' })}</p> : null}
        <button className="btn b-r" data-login="afi" data-login-tab="signup">
          {tx(g.ve ? 'stAcc' : 'guestBtn')}
        </button>
        <button type="button" className="btn b-link" data-login="afi" data-login-tab="login">
          {tx('guestHave')}
        </button>
        <LuuY g={g} />
      </Tam>
    );
  if (M.biChan())
    return (
      <Tam g={g}>
        <p className="muted">{tx('sampleNote')}</p>
        <button type="button" className="btn b-r" data-logout="">
          {tx('sampleBtn')}
        </button>
      </Tam>
    );
  const cids = cacKhoa(g).flatMap((u) => u.cids),
    gui = (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      M.kichHoat(e.currentTarget.querySelector('[type=submit]'));
    };
  return (
    <Tam g={g}>
      {chon ? <ChonKhoa M={M} g={g} /> : null}
      {!chon && cids.length && cids.every(conHan) ? <p className="muted">{tx('extNote', v)}</p> : null}
      {gia}
      <form className="stack" data-afiform="act" onSubmit={gui}>
        {soCuaToi() ? null : (
          <div className={'field' + (M.loiSo ? ' er-bad' : '')}>
            <label htmlFor="afi-ph">{tx('phoneLabel')}</label>
            <input
              id="afi-ph"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              defaultValue={M.sdt}
              aria-describedby="afi-phh"
              onInput={(e) => {
                M.sdt = e.currentTarget.value;
              }}
            />
            <p className="muted afi-help" id="afi-phh">
              {tx('phoneHint', v)}
            </p>
          </div>
        )}
        {M.loiSo ? <Loi>{M.loiSo}</Loi> : null}
        {M.hoiMK ? (
          <>
            <div className={'field' + (M.loiMK ? ' er-bad' : '')}>
              <label htmlFor="afi-pw">{tx('passLabel')}</label>
              <input
                id="afi-pw"
                type="password"
                autoComplete="current-password"
                defaultValue={M.mk}
                aria-describedby="afi-pwh"
                onInput={(e) => {
                  M.mk = e.currentTarget.value;
                }}
              />
              <p className="muted afi-help" id="afi-pwh">
                {tx('passHint')}
              </p>
            </div>
            {M.loiMK ? <Loi>{tx('passErr')}</Loi> : null}
          </>
        ) : null}
        {M.loiMay ? <Loi>{tx(M.loiMay)}</Loi> : null}
        <button type="submit" className="btn b-r">
          {g.pct >= 100 ? (chon ? tx('pickBtn') : tx('actBtn', v)) : tx('claimBtn', v)}
        </button>
      </form>
      <DoiTaiKhoan>{tx('accNote', v)}</DoiTaiKhoan>
      <LuuY g={g} />
    </Tam>
  );
}

/* Khối các bước, chỉ hiện khi đã có voucher. Bước đang làm bấm được: đưa tới đúng chỗ cần làm */
function CacBuoc({ M, g }: { M: Voucher; g: Suat }) {
  const vao = !khach() && !M.biChan(),
    nut = 'data-afigo=".afi-pg .b-r"',
    L = [{ t: tx('stCode'), done: true, go: '' }];
  if (M.buocWeb) L.push({ t: tx(M.buocWeb), done: true, go: '' });
  L.push({ t: tx('stAcc'), done: vao, go: vao ? '' : khach() ? 'data-login="afi" data-login-tab="signup"' : 'data-logout' });
  if (g.pick === 'one' && (nhieuKhoa(g) || g.got)) L.push({ t: tx('stPick'), done: !phaiChon(g), go: vao ? 'data-afigo=".afi-list input"' : '' });
  if (g.pct < 100) L.push({ t: tx('stPay'), done: false, go: vao ? nut : '' });
  L.push({ t: tx('stGo'), done: false, go: vao && g.pct >= 100 ? nut : '' });
  return <Html h={F.steps(tx('stMem'), L)} />;
}

/* Gõ mã trưởng nhóm vào ô mã thành viên: mở đúng trang, điền sẵn mã đã gõ */
const sangNhom = (ma: string) => {
  if (F.nhom) F.nhom.try = ma;
  di(A.url.afi() + '/truong-nhom');
};
/* Khung một form: một thẻ giữa màn hình, logo về trang chủ, tên trang, một dòng, ô nhập, nút */
function NhapMa({ M }: { M?: Voucher }) {
  const [loi, datLoi] = useState(''),
    o = useRef<HTMLInputElement>(null),
    mau = F.demoDs(),
    sai = loi || (M && M.err === 'code' ? tx('errCode') : '');
  A.demoGet = A.demoGet || {};
  mau.forEach((d) => {
    A.demoGet!['afi:' + d.id] = () => maMau(d.id);
  });
  /* mã giảm một phần đã nhận mà chưa trả: một dòng để quay lại */
  const cu = khach()
    ? []
    : Object.entries(F.mine())
        .filter(([, m]) => !m.off && !m.paid && m.pct < 100)
        .sort((a, b) => b[1].at - a[1].at)
        .slice(0, 2);
  const gui = (e: FormEvent) => {
    e.preventDefault();
    const raw = o.current!.value,
      c = F.codeOf(raw);
    if (F.isTok(raw)) return sangNhom(raw);
    if (c.length !== 8) return datLoi(tx('signErrLen'));
    datLoi('');
    if (M && c === M.ma) return M.thuLai();
    di(A.url.afi(c));
  };
  return (
    <form className="card one-card stack" data-afiform="code" onSubmit={gui}>
      <a className="one-logo" href="#/" aria-label="The Tutors, về trang chủ">
        <span className="brand-logo flex items-center justify-center w-full rounded-14 bg-transparent [box-shadow:none] px-1.5 py-1 [&_img]:block [&_img]:w-full [&_img]:max-w-45 [&_img]:h-auto">
          <img className="lg-light" src="assets/logo.png" alt="The Tutors" width="160" height="82" />
        </span>
      </a>
      <h1>{tx('title')}</h1>
      <p className="muted">{tx('sub')}</p>
      <div className={'field' + (sai ? ' er-bad' : '')}>
        <label htmlFor="afi-code">{tx('codeLabel')}</label>
        <input
          id="afi-code"
          ref={o}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={22}
          placeholder={tx('codePh')}
          defaultValue={M ? F.show(M.ma) : ''}
          aria-describedby={sai ? 'afi-err' : undefined}
        />
        {sai ? <Loi id="afi-err">{sai}</Loi> : null}
      </div>
      <button type="submit" className="btn b-r">
        {tx('codeBtn')}
      </button>
      {A.xemVideo ? <Html h={A.xemVideo('nhan-voucher-app', 'vdNhan')} /> : null}
      {mau.length ? <Html h={A.demoFill(tx('demoMem'), mau.map((d) => ({ t: d.name, get: 'afi:' + d.id, in: '#afi-code' })))} /> : null}
      {cu.length ? (
        <p className="muted afi-help">
          {tx('mineTitle') + ' '}
          {cu.map(([c], i) => (
            <span key={c}>
              {i ? ', ' : ''}
              <a href={A.url.afi(c)}>{F.show(c)}</a>
            </span>
          ))}
        </p>
      ) : null}
      <p className="muted afi-help">
        {tx('isLead') + ' '}
        <a href={A.url.afi() + '/truong-nhom'}>{tx('isLeadBtn')}</a>
      </p>
      {khach() ? null : (
        <p className="muted afi-help afi-me">
          {tx('accNote', { tk: taiKhoan() }) + ' · '}
          <a className="whitespace-nowrap" href="#/">
            {tx('backApp')}
          </a>
        </p>
      )}
      <LienHe />
    </form>
  );
}
const taiKhoan = () => {
  const p = (A.store.get().profile || {}) as { fullName?: string; name?: string; phone?: string };
  return [p.fullName || p.name, p.phone].filter(Boolean).join(' · ');
};

function Than({ M }: { M: Voucher }) {
  const g = M.g,
    r = M.daMo();
  if (!g) {
    if (M.err === 'code') return <NhapMa M={M} />;
    if (!M.err) return <Cho chu="Đang mở mã của bạn…" />;
    return (
      <>
        <div className="card empty">
          <Be mood="think" s={80} />
          <p className="muted">{tx(M.err === 'old' ? 'errOld' : 'errNet')}</p>
          <button className="btn b-o" data-afi="reload" onClick={M.thuLai}>
            Thử lại
          </button>
        </div>
        <LienHe />
      </>
    );
  }
  if (M.dangLam && M.tuLam) return <Cho chu={phaiChon(g) ? 'Đang nhận voucher…' : 'Đang mở khóa học của bạn…'} />;
  if (r && !khach() && r.paid && g.st === 'exp') return <DaMo M={M} g={g} />; /* đã trả tiền, máy chủ chưa nhận được báo */
  if (g.st === 'off' || g.st === 'exp')
    return (
      <>
        <Hop mood="think" ten={g.st === 'off' ? 'Mã đã thu hồi' : 'Mã đã hết hạn'} phu={tx(g.st === 'off' ? 'errOff' : 'errExp', chuTrongMau(g))}>
          <NutMa />
        </Hop>
        <LienHe />
      </>
    );
  if (r && !khach() && (r.paid || g.pct >= 100)) return <DaMo M={M} g={g} />;
  if (!r || khach()) {
    if (g.held && !g.ve && khach())
      return (
        <>
          <Hop mood="hi" ten={tx('heldTitle')} phu={tx('heldNote', chuTrongMau(g))}>
            <div className="row afi-btns">
              <button className="btn b-r" data-login="afi" data-login-tab="login">
                {tx('heldBtn')}
              </button>
              <button className="btn b-o" data-login="afi" data-login-tab="signup">
                {tx('guestBtn')}
              </button>
            </div>
          </Hop>
          <LienHe />
        </>
      );
    if (g.tail && !g.ve && !g.mine && (khach() || soKhac(g)))
      return (
        <>
          <Hop mood="think" ten={tx('usedTitle')} phu={tx(khach() ? 'usedNote' : 'usedNoteIn', chuTrongMau(g))}>
            <div className="row afi-btns">
              {khach() ? (
                <button className="btn b-r" data-login="afi" data-login-tab="signup">
                  {tx('usedBtn')}
                </button>
              ) : (
                <button type="button" className="btn b-r" data-logout="">
                  {tx('swapAcc')}
                </button>
              )}
              <NutMa />
            </div>
          </Hop>
          <LienHe />
        </>
      );
  }
  return (
    <>
      <CacBuoc M={M} g={g} />
      {r && !khach() ? <ConThanhToan M={M} g={g} /> : <NhanVoucher M={M} g={g} />}
    </>
  );
}
/* Nút của khối các bước: đưa tới đúng chỗ cần làm, đặt con trỏ luôn */
const toiViec = (cho: string) => {
  const o = document.querySelector<HTMLElement>(cho);
  if (!o) return;
  o.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  if (/^(INPUT|BUTTON|A)$/.test(o.tagName)) o.focus({ preventScroll: true });
};
function TrangTaiTro({ M }: { M?: Voucher }) {
  useDuLieu();
  return (
    <div
      className="afi-pg stack"
      onClick={(e) => {
        const b = (e.target as Element).closest<HTMLElement>('[data-afigo]');
        if (b) toiViec(b.dataset.afigo!);
      }}
      onKeyDown={(e) => {
        const b = e.target as HTMLElement;
        if ((e.key !== 'Enter' && e.key !== ' ') || !b.classList.contains('afi-sb')) return;
        e.preventDefault();
        b.click();
      }}
    >
      {M ? <Than M={M} /> : <NhapMa />}
    </div>
  );
}

const trang = (than: ReactNode): Mo => ({ title: tx('title'), bare: true, edit: () => '#/tai-tro-chu', than });
const tat = () =>
  trang(
    <div className="card empty">
      <Be mood="think" s={88} />
      <h2>{tx('offTitle')}</h2>
      <p className="muted">{tx('offSub')}</p>
      <a className="btn b-r" href="#/">
        Về trang chủ
      </a>
    </div>,
  );
dangKy('afi', (raw, ve) => {
  if (F.cfg().on === false) return tat();
  if (F.isTok(raw || '')) {
    if (F.nhom) F.nhom.try = raw!;
    setTimeout(() => A.loc.replace(A.url.afi() + '/truong-nhom'), 0);
    return trang(<Cho chu="Đang mở trang trưởng nhóm…" />);
  }
  const ma = F.codeOf(raw || '');
  if (!ma) return trang(<TrangTaiTro />);
  if (ve) F.ves[ma] = ve;
  else F.go(ma);
  const M = voucher(ma);
  M.hoi();
  return trang(<TrangTaiTro key={ma} M={M} />);
});
