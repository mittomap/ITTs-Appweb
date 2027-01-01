import type { CSSProperties, ReactNode } from 'react';
import { Ruot, trangDang } from './goc';
import { portalShell } from './mentor-cong';
import { tabHead } from './trang';
import { Fragment } from 'react';
import { Html } from '../nen/html';
import { hoiAi, pwBox } from './chung';
import { search } from './trang';
import { A, chuoi, O, Qt, rong } from './nen';

/* Số nháp chờ xuất bản, đúng bằng số dòng ở trang Xuất bản: mỗi bài, mỗi đề một nháp (bản Next), mục khác mỗi mục một */
const soNhap = () => {
  const K = (window as any).ITTS_KHO,
    d = Qt.draftKeys();
  return K ? d.filter((k: string) => !K.laKho(k)).length + K.nhap().filter((x: any) => !x.u.startsWith('tt:')).length : d.length;
};
/* Màu riêng của biểu tượng từng mục menu (DISPLAY.navMauQt, docs/10 mục 67); admin.css đọc biến --mi */
export const mau = (ic: string) => {
  const m = A.mauMucQt(ic);
  return m ? ({ '--mi': m } as CSSProperties) : undefined;
};
/* Mục con: màu theo thứ tự trong nhóm (con1, con2...), khác nhau và khác màu mọi nhóm */
const SO_MAU_CON = 10;
const mauCon = (g: any, s: any) => mau('con' + ((g.items.filter((x: any) => x && !x.hidden).indexOf(s) % SO_MAU_CON) + 1));
/* Khung trang quản trị (menu, thanh trên, thanh Lưu), màn đăng nhập */
export function nav() {
  const dk = Qt.dirtyKeys(),
    drk = Qt.draftKeys();
  return Qt.SECTIONS.filter((g?: any) => !g.hidden && g.items.some(Qt.shown)).map((g: any, gi: any) => {
    let nrSum: any = 0,
      chSum: any = 0;
    const doc = !gi || g.items.filter(Qt.shown).length === 1; /* mục đứng thẳng ở menu, không nằm trong nhóm */
    const items = rong(
      g.items.filter(Qt.shown).map((s: any, iK: number) => {
        const mn = s.id === 'mentorq' && Qt.PORTAL && A.mq ? Qt.mpNavN() : null,
          nr = Qt.TODO[s.id] ? Qt.TODO[s.id]() + (s.id === 'orders' ? Qt.TODO.refund() : 0) : mn ? mn.w : 0;
        const ch = [
          'orders',
          'hocvien',
          'choduyet',
          'moban',
          'doluong',
          'baitap',
          'dash',
          'publish',
          'history',
          'reports',
          'consults',
          'examregs',
          'pace',
          'mentorq',
          'mteam',
          'mtiss',
          'mhome',
          'mstud',
          'missue',
        ].includes(s.id)
          ? 0
          : Qt.navKeys(s).filter((k?: any) => drk.includes(k) || dk.includes(k)).length;
        const on = Qt.navOn(s) && !(s.id === 'mentorq' && Qt.mqMsg());
        nrSum += nr;
        chSum += ch;
        return (
          <Fragment key={iK}>
            <a href={Qt.secHref(s.id === 'mentorq' && A.cuaQt.an(s.id) ? 'MENTOR_ROOM' : s.id)} data-tour-at={chuoi`m-${s.id}`} className={chuoi`qtr-ni${on ? ' on' : ''}`} style={doc ? mau(s.ic || g.ic) : mauCon(g, s)} aria-current={on ? 'page' : undefined}>
              <Html h={Qt.IC[s.ic || g.ic]} />
              <span>{s.menu || s.name}</span>
              {ch ? <i className="qtr-dot" title="Có thay đổi chưa xuất bản" /> : null}
              {nr ? (
                <b className="min-w-5 h-5 px-1.5 py-0 rounded-full bg-red text-white text-[11.5px] font-bold inline-grid place-items-center flex-none" title={mn ? mn.t : Qt.TODO_N[s.id] || ''}>
                  {nr}
                </b>
              ) : null}
            </a>
            {mn ? (
              <a
                href={Qt.secHref('mentorq', 'tin-nhan')}
                data-tour-at="m-asks"
                className={chuoi`qtr-ni${Qt.mqMsg() ? ' on' : ''}`}
                style={mau('chat')}
                aria-current={Qt.mqMsg() ? 'page' : undefined}
              >
                {A.icon && A.icon.chat ? <Html h={A.icon.chat(18)} /> : null}
                <span>Tin nhắn hỏi</span>
                {mn.a ? (
                  <b className="min-w-5 h-5 px-1.5 py-0 rounded-full bg-red text-white text-[11.5px] font-bold inline-grid place-items-center flex-none" title={mn.t}>
                    {mn.a}
                  </b>
                ) : null}
              </a>
            ) : null}
          </Fragment>
        );
      }),
    );
    if (!g.items.some(Qt.shown)) return null; /* chức danh này không có mục nào trong nhóm */
    if (doc)
      return (
        <div key={gi} className="qtr-g qtr-g0">
          {items}
        </div>
      );
    const open = Qt.navOpenG(g);
    return (
      <div key={gi} className={chuoi`qtr-g${open ? ' open' : ''}`}>
        <button type="button" className="qtr-gh" style={mau(g.ic)} data-a="navg" data-g={g.g} aria-expanded={open} data-tour-at={chuoi`g-${gi}`}>
          <Html h={Qt.IC[g.ic]} />
          <span>{g.g}</span>
          {!open && nrSum ? <b className="min-w-5 h-5 px-1.5 py-0 rounded-full bg-red text-white text-[11.5px] font-bold inline-grid place-items-center flex-none">{nrSum}</b> : null}
          {!open && chSum ? <i className="qtr-dot" title="Có thay đổi chưa xuất bản" /> : null}
          <Html h={Qt.IC.chev} />
        </button>
        <div className="qtr-gi">{items}</div>
      </div>
    );
  });
}

export function shell(main: ReactNode, trang = trangDang()) {
  if (Qt.PORTAL) return portalShell(main);
  if (Qt.EMBED)
    return (
      <div className="qtr-main">
        <Ruot
          trang={trang}
          dau={
            <div className="flex justify-end sticky top-0 z-4 bg-bg px-0 py-1.5 -mb-2">
              <span id="qtr-emb-st" role="status" className={Qt.embCls()}>
                {Qt.embTx()}
              </span>
            </div>
          }
        >
          {main}
        </Ruot>
      </div>
    );
  const dk = Qt.dirtyKeys(),
    cx = trang === 'tim' ? null : Qt.dauThe,
    note = cx && cx.tabs && cx.tabs[cx.act] && Qt.MOD_NOTE[cx.tabs[cx.act][2]],
    dau = (
      <>
        {/^e\//.test(Qt.route) ? <Html h={A.rpPin()} /> : null}
        {cx ? tabHead(cx) : null}
      </>
    );
  return (
    <>
      <aside className="qtr-side" id="qtr-side" data-tour-at="nav">
        <a className="qtr-brand" href={Qt.secHref(A.nvQt.dau() || 'dash')}>
          <img src="assets/logo.png" alt="The Tutors, về Tổng quan" width={320} height={164} />
        </a>
        <nav aria-label="Mục quản trị">{nav()}</nav>
        {A.cuaQt.thieu() ? (
          <button type="button" className="qtr-ni" data-a="admmocua" title="Học viên, đơn, bài nộp, Mentor, tài trợ. Cần mật khẩu máy chủ">
            <Html h={Qt.IC.shield} />
            <span>Mở đủ mọi mục</span>
          </button>
        ) : null}
        {A.auth && A.auth.isAdmin ? (
          <button className="qtr-ni hidden max-640:flex" data-a="admlogout">
            <Html h={Qt.IC.logout} />
            <span>Đăng xuất</span>
          </button>
        ) : null}
      </aside>
      <div className="qtr-scrim" data-a="menu" />
      <div className="qtr-main">
        <header className="qtr-top">
          <button className="qtr-ib qtr-menu" data-a="menu" data-tour-at="nav" aria-label="Mở menu">
            <Html h={Qt.IC.menu} />
          </button>
          <label className="qtr-search" data-tour-at="search">
            <Html h={Qt.IC.search} />
            <O
              id="qtr-q"
              type="search"
              placeholder="Tìm học viên, đơn, trang, nội dung…"
              value={Qt.q}
              autoComplete="off"
              aria-label="Tìm học viên, đơn, trang, nội dung"
            />
          </label>
          {Qt.APP_URL || A.nvQt.han() ? null : (
            <label className="flex items-center gap-2 text-[13.5px] font-semibold text-ink2 ml-auto cursor-pointer whitespace-nowrap [&_input]:w-4 [&_input]:h-4 [&_input]:[accent-color:var(--red)]" data-tour-at="preview" title="Bật để app trên máy này dùng bản nháp">
              <O type="checkbox" data-a="preview" checked={!!(localStorage.getItem(Qt.PK) !== '0')} />
              <span className="max-640:hidden">Xem trước bản nháp</span>
              <span className="hidden max-640:inline">Bản nháp</span>
            </label>
          )}
          {Qt.draftKeys().length ? (
            <a className="qtr-btn pri" href={Qt.secHref('publish')} title="Nội dung đã lưu nháp, học viên chưa thấy. Bấm để xem các bước đưa lên app">
              <span>Bản nháp</span> <small>{soNhap()}</small>
            </a>
          ) : null}
          <a className="qtr-btn ghost" data-tour-at="openapp" href={Qt.appHref('')} {...Qt.appTarget}>
            <Html h={Qt.IC.ext} />
            {' Mở app'}
          </a>
          <Html h={A.coChuBtn('qt')} />
          {A.admTourBtn ? <Html h={A.admTourBtn()} /> : null}
          {A.auth && A.auth.isAdmin ? (
            <button className="qtr-btn ghost qtr-out" data-a="admlogout" title="Đăng xuất tài khoản quản trị trên tab này" aria-label="Đăng xuất">
              <Html h={Qt.IC.logout} />
              {' Đăng xuất'}
            </button>
          ) : null}
        </header>
        <Ruot trang={trang} dau={dau} cuoi={note ? <p className="qtr-help">{note}</p> : null}>
          {main}
        </Ruot>
        {dk.length ? (
          <div className="qtr-save" data-tour-at="savebar" role="region" aria-label="Thay đổi chưa lưu">
            <span>
              <b>{dk.length}</b>
              {chuoi` mục có thay đổi chưa ${A.nvQt.han() ? 'gửi duyệt' : 'lưu'}: ${dk.map((k?: any) => Qt.KEY_NAME[k] || k).join(', ')}`}
            </span>
            <div>
              <button className="qtr-btn ghost" data-a="revert">
                <Html h={Qt.IC.undo} />
                {' Hoàn tác'}
              </button>
              <button className="qtr-btn pri" data-a="save">
                {A.nvQt.han() ? 'Gửi duyệt' : 'Lưu thay đổi'}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}

/* Cửa vào trang quản trị: nơi duy nhất hỏi mật khẩu (luật ở src/admin/cua.js). Chưa đăng nhập: tài khoản và mật khẩu.
   Đã vào bằng mật khẩu dùng chung, hoặc mật khẩu máy chủ vừa đổi: chỉ còn ô mật khẩu máy chủ, kèm lối Chỉ soạn nội dung */
export function admLogin() {
  const C = A.cuaQt,
    b2 = !!A.auth.isAdmin,
    chung = C.chung();
  return (
    <div className="mp-login">
      <form className="mp-login-card" data-admform="" noValidate>
        <img src="assets/logo.png" alt="The Tutors" className="mp-logo" width={320} height={164} />
        <div className="eyebrow">Dành cho nhân sự trung tâm</div>
        <h1>{b2 ? 'Mật khẩu máy chủ' : 'Trang quản trị'}</h1>
        <p className="qtr-mute">
          {b2 && C.doi()
            ? 'Mật khẩu máy chủ vừa đổi. Bạn nhập mật khẩu mới, nội dung đang soạn vẫn còn.'
            : b2
              ? 'Nhập một lần, máy này nhớ. Vào trong mọi mục mở thẳng.'
              : 'Nhân viên dùng số điện thoại và mật khẩu của mình. Quản lý dùng tài khoản admin và mật khẩu máy chủ.'}
        </p>
        <label className="qtr-f" hidden={b2}>
          <span>Tài khoản hoặc số điện thoại</span>
          <O id="adm-u" className="qtr-in" autoComplete="username" spellCheck={false} value={b2 ? 'admin' : ''} />
        </label>
        <label className="qtr-f">
          <span>{b2 ? 'Mật khẩu máy chủ' : 'Mật khẩu'}</span>
          {pwBox(<O id="adm-p" className="qtr-in" type="password" autoComplete="current-password" />)}
        </label>
        {Qt.ADMERR ? (
          <p className="mq-err" role="alert">
            {Qt.ADMERR}
          </p>
        ) : null}
        <button className="qtr-btn pri mp-go" type="submit">
          {b2 ? 'Mở trang quản trị' : 'Đăng nhập'}
        </button>
        {b2 && chung ? (
          <button className="qtr-btn ghost w-full justify-center mt-2" type="button" data-a="admsoan">
            Chỉ soạn nội dung
          </button>
        ) : null}
        {b2 || Qt.ADMERR ? <p className="qtr-mute mt-3">{hoiAi()}</p> : null}
      </form>
    </div>
  );
}
