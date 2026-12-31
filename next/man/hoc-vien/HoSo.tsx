import { useEffect, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { A, chu, type HoSo as TT } from '../nen/app';
import { DongKyThi } from '../nen/DongKyThi';
import { CongTacDoc, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useNghe } from '../nen/man';

/* Hồ sơ. Thẻ đầu trang giữ hai việc hay cần nhất: Cập nhật thông tin và Đăng xuất. Mục ít dùng thu thành một dòng, bấm thì mở tại chỗ */
const nho = { fontSize: 14 },
  tieuDe = { fontSize: 18 };

function Muc({ id, ve, ten, mo, children }: { id: string; ve: string; ten: string; mo?: boolean; children: ReactNode }) {
  return (
    <details className="pf-sec [&>summary]:[list-style:none]" id={id} open={mo}>
      <summary className="hb-row">
        <span className="hw-ic" aria-hidden="true">
          <Icon ve={A.icon[ve] ? ve : 'gear'} s={18} />
        </span>
        <span className="hb-tx">
          <b>{A.uiTx(ten)}</b>
        </span>
        <Icon ve="next" s={16} />
      </summary>
      <div className="stack px-1 pt-3.5 pb-2.5">{children}</div>
    </details>
  );
}
/* Việc không lấy lại được: bấm lần đầu đổi thành câu hỏi, bấm lần hai mới làm */
function NutHaiLan({ act, ten, hoi, lam }: { act: string; ten: string; hoi: string; lam: () => void | Promise<unknown> }) {
  const [cho, datCho] = useState(false),
    [ban, datBan] = useState(false);
  /* bấm một lần rồi để đó: tự thôi sau 6 giây */
  useEffect(() => {
    if (!cho || ban) return;
    const t = setTimeout(() => datCho(false), 6000);
    return () => clearTimeout(t);
  }, [cho, ban]);
  return (
    <button
      className={'btn ' + (cho ? 'b-r' : 'b-o')}
      data-act={act}
      disabled={ban}
      onBlur={() => !ban && datCho(false)}
      onClick={() => {
        if (!cho) return datCho(true);
        const p = lam();
        if (p) datBan(true);
        else datCho(false);
      }}
    >
      {cho ? hoi : ten}
    </button>
  );
}
function O({
  id,
  f,
  nhan,
  gt,
  phu,
  ...o
}: { id: string; f: keyof TT; nhan: string; gt?: string; phu?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="field">
      <label htmlFor={id}>{nhan}</label>
      <input id={id} data-f={f} defaultValue={gt || ''} {...o} />
      {phu}
    </div>
  );
}

function DauHoSo({ sua, doi }: { sua: boolean; doi: () => void }) {
  const p = A.store.get().profile,
    u = A.auth ? A.auth.user() : null,
    t = A.targetField();
  return (
    <section className="card pad pf-head flex items-center gap-4.5 flex-wrap max-759:gap-3.5 [&>div:nth-child(2)]:flex-1 [&>div:nth-child(2)]:min-w-0">
      <span className="avatar w-18 h-18 rounded-[50%] bg-acT text-acI grid place-items-center text-28 font-bold flex-none">{(p.name || 'B').trim().charAt(0).toUpperCase()}</span>
      <div>
        <h2 style={{ fontSize: 22 }}>{p.name || 'Học viên The Tutors'}</h2>
        <p className="muted pf-goal">{t.set ? `Mục tiêu ${t.exam} ${t.val}` : A.uiTx('noGoal')}</p>
        {u ? (
          <p className="muted pf-acct">
            {A.auth!.trial
              ? A.uiTx('tryAcc', {}) || 'Học viên mẫu của bản học thử'
              : `${chu('acctTitle', 'Tài khoản')}: ${u.phone || u.id + (u.id === 'admin' ? ' · quản trị' : ' · học viên mẫu')}`}
          </p>
        ) : null}
        <Html h={A.titles ? A.titles.chip() : ''} />
      </div>
      <div className="pf-acts flex items-center gap-2 max-759:flex-[1_0_100%]">
        {A.auth!.trial ? (
          <button type="button" className="btn b-o btn-sm" data-login="save" data-login-tab="signup">
            {A.uiTx('trySignup', {})}
          </button>
        ) : (
          <button className="btn b-o btn-sm" data-act="pfedit" aria-expanded={sua} onClick={doi}>
            <Icon ve={sua ? 'check' : 'pen'} s={16} />
            {' ' + (sua ? A.uiTx('profEditDone', {}) || 'Xong' : A.uiTx('profEditBtn', {}) || 'Cập nhật thông tin')}
          </button>
        )}
        {u ? (
          <button className="btn b-link btn-sm" data-logout="">
            {A.auth!.trial ? A.uiTx('tryExitL', {}) || 'Thoát học thử' : chu('logoutBtn', 'Đăng xuất')}
          </button>
        ) : null}
      </div>
    </section>
  );
}
/* Bản học thử: học viên mẫu đang có gì, đổi ở màn chọn (hoc-thu-chon.js) */
function DangCo() {
  const k = A.auth!.tryKem!,
    L = [A.uiTx('tryCh_' + A.auth!.tryAi, {})].concat(
      A.mentorModes()
        .filter((m) => k.mt.includes(m[0]))
        .map((m) => A.uiTx('tryChMentor', {}) + ' ' + A.lowF(m[1])),
      A.modDs()
        .filter((M) => k.mod.includes(M.id))
        .map((M) => M.name),
    );
  return (
    <button type="button" className="hb-row" data-thuchon="">
      <span className="hw-ic" aria-hidden="true">
        <Icon ve="book" s={18} />
      </span>
      <span className="hb-tx">
        <b>{A.uiTx('tryCo', {})}</b>
        <small>{L.join(' · ')}</small>
      </span>
      <span className="btn b-o btn-sm ml-auto flex-none">{A.uiTx('tryDoi', {})}</span>
    </button>
  );
}
/* Lưu khi rời ô (useNghe ở HoSo) */
function FormThongTin() {
  const p = A.store.get().profile;
  return (
    <section className="card pad stack" id="pf-info">
      <div>
        <h2 style={tieuDe}>Thông tin học tập</h2>
        <p className="muted" style={nho}>
          {A.uiTx('profEditNote', {})}
        </p>
      </div>
      <div className="form">
        <O id="f-name" f="name" nhan="Tên hiển thị" gt={p.name} placeholder="Ví dụ: Lan" autoComplete="nickname" />
        <O id="f-full" f="fullName" nhan="Họ và tên đầy đủ" gt={p.fullName} placeholder="Ví dụ: Nguyễn Thị Lan" autoComplete="name" maxLength={60} />
        <O id="f-phone" f="phone" nhan="Số điện thoại" gt={p.phone} type="tel" inputMode="tel" maxLength={11} autoComplete="tel" />
        <O
          id="f-email"
          f="email"
          nhan="Email"
          gt={p.email}
          type="email"
          autoComplete="email"
          maxLength={80}
          phu={<small className="muted">Dùng khi mua khóa và nhận biên nhận</small>}
        />
        <DongKyThi
          id="f"
          attr="data-f"
          nhanNgay="Ngày thi dự kiến"
          nhanDich="Trình độ mục tiêu"
          phu={
            A.hien('lotrinh') ? (
              <a className="text-13 font-semibold no-underline mt-0.5" href={A.url.plan()}>
                Xem lộ trình đến ngày thi ›
              </a>
            ) : null
          }
        />
      </div>
    </section>
  );
}
function MauNhan() {
  const p = A.store.get().profile;
  return (
    <div className="stack" style={{ gap: 6 }}>
      <b style={nho}>Màu nhấn</b>
      <div className="seg" role="group" aria-label="Màu nhấn">
        {[
          ['buddy', 'Theo bé đồng hành'],
          ['brand', 'Đỏ The Tutors'],
        ].map(([k, t]) => (
          <button
            key={k}
            data-bdtheme={k}
            aria-pressed={(p.bdTheme || 'buddy') === k}
            onClick={() => {
              p.bdTheme = k;
              A.store.save();
              A.applyBuddyTheme();
              A.rerenderView();
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 13 }}>
        {'Khi chọn Theo bé, nút chính, mục đang chọn và khung chào sẽ có màu của '}
        <Html h={A.buddyName()} />
        {'. Màu báo đúng, sai vẫn giữ nguyên.'}
      </p>
    </div>
  );
}
function LienHe() {
  const C = A.contact(),
    tel = String(C.hotline || '').replace(/[^\d+]/g, ''),
    web = (u?: string) => /^https?:\/\//.test(u || '');
  if (!(C.hotline || C.zalo || C.email || (C.branches || []).length)) return null;
  const ngoai = (href: string, t: string) => (
    <a href={href} target="_blank" rel="noopener">
      {t}
    </a>
  );
  const fb = [C.facebook, C.facebook2].filter(web) as string[];
  const dong: [string, ReactNode][] = [
    ['Hotline', tel ? <a href={'tel:' + tel}>{C.hotline}</a> : null],
    ['Zalo', C.zalo ? ngoai('https://zalo.me/' + String(C.zalo).replace(/[^\d]/g, ''), C.zalo) : null],
    ['Email', C.email ? <a href={'mailto:' + C.email}>{C.email}</a> : null],
    ['Website', web(C.website) ? ngoai(C.website!, C.website!.replace(/^https?:\/\//, '')) : null],
    ...fb.map((u, i): [string, ReactNode] => [fb.length > 1 ? 'Fanpage ' + (i + 1) : 'Fanpage', ngoai(u, u.replace(/^https?:\/\/(www\.)?/, ''))]),
    ...(C.branches || []).filter(Boolean).map((b, i): [string, ReactNode] => ['Cơ sở ' + (i + 1), b]),
  ];
  return (
    <Muc id="lien-he" ve="phone" ten="pfContact">
      <div>
        <p className="muted" style={nho}>
          {`Cần hỗ trợ về khóa học, thanh toán hay đăng ký thi, bạn gọi hoặc nhắn cho ${C.brand || 'trung tâm'}.`}
        </p>
      </div>
      <div className="co-kv flex-1 min-w-60 flex flex-col max-600:min-w-full">
        {dong.map(([k, v]) =>
          v ? (
            <div key={k} className="co-kv-r grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 px-0 py-2 [border-bottom:1px_solid_var(--line)] text-14">
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ) : null,
        )}
      </div>
      {C.company ? <small className="muted">{C.company}</small> : null}
    </Muc>
  );
}
function DuLieuCuaBan({ xong }: { xong: () => void }) {
  const demo = !!(A.demo && A.demo.on()),
    u = A.auth ? A.auth.user() : null;
  const dong = (ten: string, tx: string, nut: ReactNode) => (
    <div className="row pf-dt">
      <div>
        <b>{ten}</b>
        <p className="muted" style={nho}>
          {tx}
        </p>
      </div>
      {nut}
    </div>
  );
  return (
    <Muc id="du-lieu" ve="trash" ten="pfData">
      {demo
        ? dong(
            'Dữ liệu mẫu',
            'Bản demo có sẵn tiến độ, câu sai, kết quả và đơn mua để bạn xem app hoạt động thế nào. Dữ liệu được làm mới mỗi ngày, nên những gì bạn làm hôm nay sẽ được thay bằng bộ mẫu vào ngày mai.',
            <NutHaiLan
              act="reset"
              ten="Làm mới ngay"
              hoi="Bấm lần nữa để làm mới"
              lam={() => {
                A.demo!.seed();
                A.toast('Đã làm mới dữ liệu mẫu');
                xong();
              }}
            />,
          )
        : dong(
            'Xóa tiến độ học',
            'Xóa bài đã học và kết quả làm bài, không lấy lại được. Khóa đã mua, đơn hàng và ngày Mentor vẫn giữ nguyên.',
            <NutHaiLan
              act="reset"
              ten="Xóa tiến độ"
              hoi="Bấm lần nữa để xóa"
              lam={() => {
                A.store.reset();
                A.toast('Đã xóa tiến độ');
                xong();
              }}
            />,
          )}
      {u && u.phone
        ? dong(
            chu('acctDel', 'Gỡ tài khoản khỏi máy này'),
            chu(
              'acctDelNote',
              'Thao tác này xóa họ tên, số điện thoại, mật khẩu và mọi tiến độ của tài khoản khỏi trình duyệt. Sau khi xóa thì không khôi phục được.',
            ),
            <NutHaiLan
              act="delacct"
              ten={chu('acctDelBtn', 'Xóa tài khoản')}
              hoi={chu('acctDelSure', 'Bấm lần nữa để gỡ')}
              lam={() => {
                const xoa = () => A.auth!.removeAccount();
                if (!A.tk || !A.tk.sync) return xoa();
                /* lưu lần cuối lên máy chủ rồi mới gỡ khỏi máy, mạng chậm thì chờ tối đa 6 giây */
                return Promise.race([A.tk.sync(), new Promise((r) => setTimeout(r, 6000))]).then(xoa, xoa);
              }}
            />,
          )
        : null}
    </Muc>
  );
}

function HoSo() {
  useDuLieu();
  const [sua, datSua] = useState(() => /thong-tin$/.test(A.loc.hash)) /* #/ho-so/thong-tin: mở sẵn form */,
    [lan, datLan] = useState(0),
    [moBe] = useState(() => /ban-dong-hanh/.test(A.loc.hash));
  useNghe('change', (e) => {
    const t = e.target as HTMLInputElement,
      f = t.dataset.f;
    if (!f) return;
    if (/^examDate/.test(f) && t.value && t.value < '2020') return; /* đang gõ dở năm (0002, 0020...) */
    A.setProfile(f, t.value);
    A.toast('Đã lưu');
    A.rerenderView();
  });
  const luc = A.tk && A.tk.savedAt ? A.tk.savedAt() : 0,
    d = new Date(luc || 0),
    hai = (n: number) => String(n).padStart(2, '0');
  return (
    <>
      <DauHoSo sua={sua} doi={() => datSua(!sua)} />
      {A.auth?.trial ? <DangCo /> : null}
      <Html h={A.tkNote ? A.tkNote() : ''} />
      <Html h={A.ordCard ? A.ordCard() : ''} />
      {sua ? <FormThongTin key={lan /* vừa xóa dữ liệu: nạp lại các ô */} /> : null}
      <Html h={A.accountTable()} />
      <Html h={A.orderHistory ? A.orderHistory() : ''} />
      <Html h={A.examRegCard && !A.auth?.trial ? A.examRegCard() : ''} />
      <section className="card pad stack">
        <div>
          <h2 style={tieuDe}>{A.uiTx('pfMore')}</h2>
          {luc ? (
            <p className="muted" style={nho}>
              {A.uiTx('tkSaved', { luc: `${hai(d.getHours())}:${hai(d.getMinutes())} ${A.fmtDate(d)}` })}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-1.5 w-full">
          {A.auth && A.auth.canPass ? (
            <button type="button" className="hb-row" data-passdlg="">
              <span className="hw-ic" aria-hidden="true">
                <Icon ve="lock" s={18} />
              </span>
              <span className="hb-tx">
                <b>{A.uiTx('passT')}</b>
              </span>
              <Icon ve="next" s={16} />
            </button>
          ) : null}
          {A.account().items.length && !A.auth?.trial ? (
            <button type="button" className="hb-row" data-doigoi="">
              <span className="hw-ic" aria-hidden="true">
                <Icon ve="redo" s={18} />
              </span>
              <span className="hb-tx">
                <b>{A.uiTx('dsT')}</b>
              </span>
              <Icon ve="next" s={16} />
            </button>
          ) : null}
          {A.doLuong && A.doLuong.co() ? (
            <button type="button" className="hb-row" data-ck-mo="">
              <span className="hw-ic" aria-hidden="true">
                <Icon ve="shield" s={18} />
              </span>
              <span className="hb-tx">
                <b>{A.uiTx('ckOpen')}</b>
              </span>
              <Icon ve="next" s={16} />
            </button>
          ) : null}
          {A.titles && A.titles.count ? (
            <a className="hb-row" href={A.url.titles()}>
              <span className="hw-ic" aria-hidden="true">
                <Icon ve="award" s={18} />
              </span>
              <span className="hb-tx">
                <b>{A.uiTx('pfTitles')}</b>
                <small>{A.uiTx('pfTitlesN', A.titles.count())}</small>
              </span>
              <Icon ve="next" s={16} />
            </a>
          ) : null}
          <Muc id="buddy" ve="user" ten="pfBuddy" mo={moBe}>
            <p className="muted" style={nho}>
              Bạn đồng hành khen, chọc và động viên bạn trong bài học, tập viết và thi thử. Mỗi bé một giọng, đổi lúc nào cũng được. Bạn có thể đặt
              tên riêng cho bé, tên mới hiện ở mọi lời thoại (lưu trên máy này).
            </p>
            <Html h={A.buddyCards()} />
          </Muc>
          <Muc id="giao-dien" ve="gear" ten="pfLook">
            <MauNhan />
            <CongTacDoc />
          </Muc>
          <LienHe />
          {A.auth?.trial ? null : (
            <DuLieuCuaBan
              xong={() => {
                datLan(lan + 1);
                A.rerenderView();
              }}
            />
          )}
        </div>
      </section>
      {A.SHOW_ADMIN_LINK ? (
        <a className="flex items-center justify-center gap-2 p-3 border border-dashed border-line2 rounded-12 text-mute no-underline text-14 font-semibold min-760:hidden" href="admin.html">
          <Icon ve="gear" s={18} />
          {' Trang quản trị'}
        </a>
      ) : null}
    </>
  );
}
dangKy('profile', () => ({
  title: 'Hồ sơ',
  edit: () => (/ban-dong-hanh/.test(A.loc.hash) ? '#/ban-dong-hanh' : '#/thong-tin-trung-tam'),
  than: <HoSo />,
}));
