import { Fragment, useState, type ReactNode } from 'react';
import { Html } from '../nen/html';
import { A, chuoi, css, noi } from './nen';
import { mockMain, practiceMain } from './soan-de';
import { courseMain } from './soan-khoa';
import { Ic, Mieng, St, W } from './soan-o';

/* Khung trình soạn bài: thanh trên, cây nội dung, biểu mẫu, khung xem trước, hộp thoại */

function duongDan() {
  const r = St.R,
    c: any = [];
  if (r.area === 'khoa-hoc') {
    c.push(['Khóa học', St.H.k()]);
    const co = W.COURSES.find((x?: any) => x.id === r.cid);
    if (co) c.push([St.courseName(co), St.H.k(r.cid)]);
    if (co && r.si != null) {
      const row = St.syl(r.cid)[r.si],
        S0 = St.sesAt(r.cid, r.si).S0;
      c.push(['Bài ' + (S0 ? S0.no : row ? row[0] : r.si + 1), St.H.k(r.cid, r.si)]);
      if (S0 && r.pi != null && S0.parts[r.pi]) {
        c.push(['Phần ' + (r.pi + 1), St.H.k(r.cid, r.si, r.pi)]);
        c.push(['Hoạt động ' + ((r.gi || 0) + 1), null]);
      }
    }
  } else if (r.area === 'luyen-tap') {
    c.push(['Luyện tập', St.H.l()]);
    if (r.sk) c.push([St.SKN[r.sk], St.H.l(r.sk)]);
    const T = r.ti != null ? W.PRACTICE[r.ti] : null;
    if (T) c.push([T.title || T.id, St.H.l(r.sk, r.ti)]);
    if (T && r.bi != null) c.push(['Phần ' + (r.bi + 1), St.H.l(r.sk, r.ti, r.bi)]);
    if (T && r.qi != null) c.push(['Câu ' + (r.qi + 1), null]);
  } else {
    c.push(['Thi thử', St.H.t()]);
    const T = r.mi != null ? W.MOCKS[r.mi] : null;
    if (T) {
      c.push([T.title || T.id, St.H.t(r.mi)]);
      if (r.sec != null) c.push([T.secs ? St.SKN[(T.secs[r.sec] || {}).k] || '' : (St.VSEC[r.sec] || [])[1], St.H.t(r.mi, r.sec)]);
    }
  }
  return noi(
    c.map((x: any, i: any) =>
      x[1] && i < c.length - 1 ? (
        <a key={i} href={x[1]}>
          {x[0]}
        </a>
      ) : (
        <span key={i}>{x[0]}</span>
      ),
    ),
    <Ic k="chev" />,
  );
}

function ketQuaTim() {
  const q = St.fold1(St.findQ).trim();
  if (q.length < 2) return <p className="st-mute st-findn">Gõ ít nhất 2 chữ.</p>;
  const hits: any = [];
  St.findIndex().some((it?: any) => {
    const f = St.fold1(it.t),
      i = f.indexOf(q);
    if (i >= 0) {
      const raw = it.t.replace(/\s*\n\s*/g, ' · '),
        j = St.fold1(raw).indexOf(q);
      hits.push({ ...it, snip: (j > 30 ? '…' : '') + raw.slice(Math.max(0, j - 30), j + q.length + 50) });
    }
    return hits.length >= 60;
  });
  if (!hits.length) return <p className="st-mute st-findn">{chuoi`Không thấy “${St.findQ}”.`}</p>;
  return (
    <>
      <p className="st-mute st-findn">{chuoi`${hits.length >= 60 ? 'Hơn 60' : hits.length} kết quả · bấm để mở đúng chỗ`}</p>
      {hits.map((h: any, iK: number) => (
        <a key={iK} className="st-hit" href={h.hash} data-find={St.findQ}>
          <b>{h.label}</b>
          <small>{h.snip}</small>
        </a>
      ))}
    </>
  );
}

function cay() {
  const r = St.R,
    mc = St.MAIN(),
    li = (href?: any, label?: any, o: any = {}) => (
      <a
        className={chuoi`st-tn${o.on ? ' on' : ''}${o.dim ? ' dim' : ''}`}
        style={css(chuoi`--lv:${o.lv || 0}`)}
        href={href}
        aria-current={o.on ? 'page' : undefined}
        {...(o.fk ? { 'data-fold': o.fk, 'aria-expanded': !!o.tw } : {})}
        data-pc={o.pc != null ? o.pc : undefined}
      >
        {o.tw != null ? <i className="st-tw">{o.tw ? <Ic k="chevd" /> : <Ic k="chev" />}</i> : <i className="st-tw" />}
        <span>{label}</span>
        {o.e ? <i className="st-e">{o.e}</i> : o.n != null ? <small>{o.n}</small> : null}
      </a>
    );
  const h: any = [];
  const gnode = (g?: any, kind?: any, n?: any, open?: any, gk?: any, on?: any) => (
    <a
      className={chuoi`st-tn st-grp${on ? ' on' : ''}`}
      style={css('--lv:0')}
      href={kind === 'p' ? St.H.l() : St.H.t()}
      data-grp={g}
      data-gk={gk}
      data-kind={kind}
      aria-expanded={open}
      aria-current={on ? 'page' : undefined}
    >
      <i className="st-tw">{open ? <Ic k="chevd" /> : <Ic k="chev" />}</i>
      <span>{g ? St.cshort(g) : 'Dùng chung'}</span>
      <small>{n}</small>
    </a>
  );
  if (r.area === 'khoa-hoc') {
    W.COURSES.forEach((c?: any) => {
      const inr = c.id === r.cid,
        open = inr && !St.fold.has(St.H.k(c.id)),
        rows = W.SYLLABUS[c.id] || [],
        ss = St.sessionsOf(c.id);
      h.push(
        <Fragment key={h.length}>
          {li(St.H.k(c.id), St.courseName(c), { tw: open, fk: inr ? St.H.k(c.id) : '', on: inr && r.si == null, n: rows.length || '' })}
        </Fragment>,
      );
      if (!open) return;
      rows.forEach((row?: any, i?: any) => {
        const S0 = ss[i],
          on = r.si === i,
          ex = on && !St.fold.has(St.H.k(c.id, i));
        h.push(
          <Fragment key={h.length}>
            {li(St.H.k(c.id, i), 'Bài ' + (S0 ? S0.no : row[0]) + ' · ' + ((S0 ? S0.title : row[1]) || ''), {
              lv: 1,
              tw: S0 ? ex : null,
              fk: S0 && on ? St.H.k(c.id, i) : '',
              on: on && (r.pi == null || !S0),
              dim: !S0,
              e: S0 ? St.errAt(St.H.k(c.id, i)) : 0,
            })}
          </Fragment>,
        );
        if (S0 && ex)
          S0.parts.forEach((P?: any, pi?: any) => {
            h.push(
              <Fragment key={h.length}>
                {li(St.H.k(c.id, i, pi), pi + 1 + ' ' + (P.name || 'Phần'), { lv: 2, on: r.pi === pi, n: P.pages.length, e: St.errAt(St.H.k(c.id, i, pi)) })}
              </Fragment>,
            );
          });
      });
      h.push(
        <button key={h.length} type="button" className="st-tn st-tadd" style={css('--lv:1')} data-sa="addses" data-cid={c.id}>
          <i className="st-tw">
            <Ic k="plus" />
          </i>
          <span>Thêm bài học</span>
        </button>,
      );
    });
  } else if (r.area === 'luyen-tap') {
    const cg = St.curGroup('p');
    St.groupsOf(W.PRACTICE).forEach((g?: any) => {
      const all = W.PRACTICE.map((t?: any, i?: any) => [t, i]).filter(([t]: any) => St.courseOfT(t) === g),
        gk = 'pg:' + g,
        gopen = g === cg && !St.fold.has(gk);
      h.push(<Fragment key={h.length}>{gnode(g, 'p', all.length, gopen, gk, g === cg && r.sk == null)}</Fragment>);
      if (!gopen) return;
      St.skillsOf(g).forEach(([k, n]: any) => {
        const inr = r.sk === k,
          open = inr && !St.fold.has(St.H.l(k)),
          L = all.filter(([t]: any) => t.skill === k);
        h.push(
          <Fragment key={h.length}>{li(St.H.l(k), n, { lv: 1, tw: open, fk: inr ? St.H.l(k) : '', on: inr && r.ti == null, n: L.length, pc: g })}</Fragment>,
        );
        if (open) {
          L.forEach(([t, i]: any) => {
            h.push(
              <Fragment key={h.length}>
                {li(St.H.l(k, i), t.title || t.id, {
                  lv: 2,
                  on: r.ti === i,
                  e: St.errAt(St.H.l(k, i)),
                  n: t.blocks ? t.blocks.length : t.qs ? t.qs.length : '',
                })}
              </Fragment>,
            );
          });
          h.push(
            <button key={h.length} type="button" className="st-tn st-tadd" style={css('--lv:2')} data-sa="addtest" data-sk={k} data-cid={g}>
              <i className="st-tw">
                <Ic k="plus" />
              </i>
              <span>Thêm đề</span>
            </button>,
          );
        }
      });
    });
  } else {
    const cg = St.curGroup('m');
    St.groupsOf(W.MOCKS).forEach((g?: any) => {
      const all = W.MOCKS.map((t?: any, i?: any) => [t, i]).filter(([t]: any) => St.courseOfT(t) === g),
        gk = 'mg:' + g,
        gopen = g === cg && !St.fold.has(gk);
      h.push(<Fragment key={h.length}>{gnode(g, 'm', all.length, gopen, gk, g === cg && r.mi == null)}</Fragment>);
      if (!gopen) return;
      all.forEach(([T, mi]: any) => {
        const inr = r.mi === mi,
          open = inr && !St.fold.has(St.H.t(mi));
        h.push(
          <Fragment key={h.length}>
            {li(St.H.t(mi), 'Đề ' + (T.no || mi + 1) + (T.theme ? ' · ' + T.theme : T.level ? ' · ' + T.level : ''), {
              lv: 1,
              tw: open,
              fk: inr ? St.H.t(mi) : '',
              on: inr && r.sec == null,
              e: open ? 0 : St.errAt(St.H.t(mi)),
            })}
          </Fragment>,
        );
        if (!open) return;
        const secs = T.secs ? T.secs.map((s?: any) => St.SKN[s.k] || s.k) : St.VSEC.map((x?: any) => x[1]);
        secs.forEach((n?: any, si?: any) => {
          const sub = T.secs || si < 2,
            sex = r.sec === si && !St.fold.has(St.H.t(mi, si));
          h.push(
            <Fragment key={h.length}>
              {li(St.H.t(mi, si), n, {
                lv: 2,
                tw: sub ? sex : null,
                fk: sub && r.sec === si ? St.H.t(mi, si) : '',
                on: r.sec === si && (T.secs || si > 1),
                e: St.errAt(St.H.t(mi, si)),
              })}
            </Fragment>,
          );
          if (!sex) return;
          if (T.secs)
            T.secs[si].parts.forEach((P?: any, pi?: any) => {
              h.push(
                <Fragment key={h.length}>
                  {li(St.H.t(mi, si, pi), P.title || 'Phần ' + (pi + 1), { lv: 3, on: r.part === pi, e: St.errAt(St.H.t(mi, si, pi)) })}
                </Fragment>,
              );
            });
          else if (si === 0)
            ['Phần 1', 'Phần 2', 'Phần 3'].forEach((x?: any, pi?: any) => {
              h.push(<Fragment key={h.length}>{li(St.H.t(mi, 0, pi), x, { lv: 3, on: (r.part || 0) === pi, e: St.errAt(St.H.t(mi, 0, pi)) })}</Fragment>);
            });
          else if (si === 1)
            T.R.forEach((P?: any, pi?: any) => {
              h.push(
                <Fragment key={h.length}>
                  {li(St.H.t(mi, 1, pi), 'Bài ' + (pi + 1) + ' · ' + (P.title || ''), { lv: 3, on: (r.part || 0) === pi, e: St.errAt(St.H.t(mi, 1, pi)) })}
                </Fragment>,
              );
            });
        });
      });
      h.push(
        <button
          key={h.length}
          type="button"
          className="st-tn st-tadd"
          style={css('--lv:1')}
          data-sa="addmock"
          data-k={g === 'vstep-a2' ? 'a2' : 'vstep'}
          data-cid={g}
        >
          <i className="st-tw">
            <Ic k="plus" />
          </i>
          <span>Thêm đề</span>
        </button>,
      );
    });
  }
  return h;
}

/* Dòng "Đã lưu nháp lúc...": vẽ lại riêng mỗi lần lưu */
const TrangThai = ({ tour }: { tour?: boolean }) => (
  <Mieng
    ten="luu"
    ve={() => (
      <span id="st-status" data-tour-at={tour ? 'st-status' : undefined} className={'st-status ' + St.status}>
        {St.stTx()}
      </span>
    )}
  />
);
const hoanTac = () => (
  <>
    <button type="button" className="st-ib" data-sa="undo" disabled={!St.undo.length} title="Hoàn tác (Ctrl+Z)" aria-label="Hoàn tác">
      <Ic k="undo" />
    </button>
    <button type="button" className="st-ib" data-sa="redo" disabled={!St.redo.length} title="Làm lại (Ctrl+Shift+Z)" aria-label="Làm lại">
      <Ic k="redo" />
    </button>
  </>
);
/* Số lỗi còn lại: đếm lại sau mỗi lần ngừng gõ */
function nutLoi() {
  const n = St.errors().length;
  return (
    <button type="button" className={chuoi`st-btn ${n ? 'warn' : 'okb'}`} data-sa="errs" data-tour-at="st-errs" id="st-errb" aria-haspopup="dialog">
      {n ? (
        <>
          <Ic k="warn" /> {n}
          <span className="st-bl">{' lỗi'}</span>
        </>
      ) : (
        <>
          <Ic k="ok" />
          <span className="st-bl">{' Không có lỗi'}</span>
        </>
      )}
    </button>
  );
}

function thanhTren() {
  const tabs: any = [
    ['khoa-hoc', 'Khóa học', St.H.k()],
    ['luyen-tap', 'Luyện tập', St.H.l()],
    ['thi-thu', 'Thi thử', St.H.t()],
  ];
  return (
    <>
      <a
        className="st-brand"
        href={
          St.R.area === 'khoa-hoc' && St.R.cid ? chuoi`#/khoa-hoc/${encodeURIComponent(St.R.cid)}` : St.R.area === 'khoa-hoc' ? '#/khoa-hoc' : '#/tong-quan'
        }
        title={St.R.area === 'khoa-hoc' ? 'Về trang Khóa học' : 'Về trang quản trị'}
      >
        <Ic k="back" />
        <img src="assets/logo.png" alt="The Tutors" />
        <span>Soạn nội dung</span>
      </a>
      <nav className="st-tabs" data-tour-at="st-tabs" aria-label="Khu soạn">
        {tabs.map(([k, t, h]: any, iK: number) => (
          <a key={iK} href={h} className={St.R.area === k ? 'on' : ''} aria-current={St.R.area === k ? 'page' : undefined}>
            {t}
          </a>
        ))}
      </nav>
      <nav className="st-crumb" aria-label="Đường dẫn">
        {duongDan()}
      </nav>
      <TrangThai tour />
      <Mieng ten="loi" ve={hoanTac} />
      <Mieng ten="loi" ve={nutLoi} />
      {St.ui.pv === 'off' ? (
        <button type="button" className="st-btn ghost" data-sa="pv" data-v="phone">
          <Ic k="eye" />
          {' Xem trước'}
        </button>
      ) : null}
      <a className="st-btn pri" data-tour-at="st-publish" href="#/xuat-ban">
        Xuất bản
      </a>
      {A.admTourBtn ? <Html h={A.admTourBtn(true)} /> : null}
    </>
  );
}

/* Địa chỉ khung xem trước chỉ đặt lúc mở; sau đó studio.js báo sang khung bằng tin nhắn, không tải lại */
function XemTruoc() {
  const [dau] = useState(() => chuoi`${St.PV_URL}?pv=1${St.goNow().hash}`);
  return (
    <>
      <div className="st-pvh">
        <b>Xem trước như học viên</b>
        <span className="st-seg2">
          <button type="button" data-sa="pv" data-v="phone" className={St.ui.pv === 'phone' ? 'on' : ''} title="Điện thoại" aria-label="Xem trên điện thoại">
            <Ic k="phone" />
          </button>
          <button type="button" data-sa="pv" data-v="desk" className={St.ui.pv === 'desk' ? 'on' : ''} title="Máy tính" aria-label="Xem trên máy tính">
            <Ic k="desk" />
          </button>
        </span>
        <button type="button" className="st-ib" data-sa="pvreload" title="Tải lại xem trước" aria-label="Tải lại xem trước">
          <Ic k="reload" />
        </button>
        <button type="button" className="st-ib" data-sa="pv" data-v="off" title="Ẩn xem trước" aria-label="Ẩn xem trước">
          <Ic k="x" />
        </button>
      </div>
      <div className={chuoi`st-pvbox ${St.ui.pv}`} id="st-pvbox">
        <iframe id="st-pvf" title="Xem trước như học viên" src={dau} />
      </div>
      <p className="st-pvnote">
        Bấm vào ô bên trái thì khung này tô sáng chỗ đó; bấm chữ trong khung thì mở đúng ô để sửa. Làm thử thoải mái, không ảnh hưởng tiến độ thật.
      </p>
    </>
  );
}

const Keo = ({ w, label }: { w: string; label: string }) => (
  <div
    className={chuoi`st-rz st-rz-${w}`}
    data-rz={w}
    role="separator"
    aria-orientation="vertical"
    tabIndex={0}
    aria-label={label}
    title={chuoi`${label} · bấm đúp để về mặc định`}
  >
    <i />
  </div>
);

function moTa(it?: any) {
  if (it.t === 'card')
    return (
      <>
        <b>Flashcard</b>
        {chuoi` ${it.w} – ${it.m}`}
      </>
    );
  if (it.spec)
    return (
      <>
        <b>{St.tName(it.spec.kind)}</b> {it.spec.p || it.spec.s || it.spec.title || '(chưa có câu hỏi)'}
        {it.spec.kind === 'passage' ? (
          <>
            {' '}
            <small>{chuoi`· ${(it.spec.qs || []).length} câu con`}</small>
          </>
        ) : null}
      </>
    );
  const opts =
    (it.t === 'mc' || it.t === 'ms' || it.t === 'tf') && it.opts ? (
      <span className="st-iopts">
        {it.opts.map((o: any, i: any) => (
          <i key={i} className={i === it.a || (Array.isArray(it.a) && it.a.includes(i)) ? 'ok' : ''}>{chuoi`${'ABCDEFGH'[i]}. ${o}`}</i>
        ))}
      </span>
    ) : (it.acc || []).length ? (
      <span className="st-iopts">
        <i className="ok">{it.acc.join(' / ')}</i>
      </span>
    ) : null;
  return (
    <>
      <b>{St.tName(it.t === 'tf' ? 'tf' : it.t)}</b> {it.p || it.s || '(chưa có câu hỏi)'}
      {it.t === 'passage' ? (
        <>
          {' '}
          <small>{chuoi`· ${(it.qs || []).length} câu con`}</small>
        </>
      ) : null}
      {opts}
    </>
  );
}

/* Cả trình soạn. key theo địa chỉ: sang câu khác thì biểu mẫu dựng mới; cùng một câu thì giữ con trỏ, phần đang mở */
export function soan() {
  const ui = St.ui,
    E = St.EMBED,
    r = St.R,
    xem = !E && ui.pv !== 'off';
  return (
    <div
      className={chuoi`st${St.treeOn() ? '' : ' no-tree'}${xem ? '' : ' no-pv'}`}
      id="st"
      style={css(chuoi`${ui.tw ? '--tw:' + ui.tw + 'px;' : ''}${ui.pw ? '--pw:' + ui.pw + 'px' : ''}`)}
    >
      {E ? null : (
        <header className="st-top" id="st-top">
          {thanhTren()}
        </header>
      )}
      <div className="st-body">
        {E ? null : (
          <>
            <aside className="st-tree" data-tour-at="st-tree" id="st-tree-w" aria-label="Cây nội dung">
              <div className="st-treeh">
                <b>Nội dung</b>
                <button type="button" className="st-ib" data-sa="tree" title="Thu gọn cây" aria-label="Thu gọn cây">
                  <Ic k="side" />
                </button>
              </div>
              <div className="st-find">
                <input
                  id="st-q"
                  className="st-in"
                  type="search"
                  placeholder="Tìm câu, từ, đề… (phím /)"
                  aria-label="Tìm trong nội dung"
                  autoComplete="off"
                  defaultValue={St.findQ}
                />
              </div>
              <nav id="st-tree">
                <Mieng ten="cay" ve={() => (St.findQ ? ketQuaTim() : cay())} />
              </nav>
            </aside>
            <button type="button" className="st-treeopen" data-sa="tree" title="Mở cây nội dung" aria-label="Mở cây nội dung">
              <Ic k="side" />
            </button>
            <Keo w="tree" label="Kéo để đổi độ rộng cây nội dung" />
          </>
        )}
        <main className="st-main" id="st-main">
          <Fragment key={A.loc.hash}>
            {E ? (
              <div className="st-embedh">
                <nav className="st-crumb">{duongDan()}</nav>
                <TrangThai />
                <Mieng
                  ten="loi"
                  ve={() => (
                    <button type="button" className="st-ib" data-sa="undo" disabled={!St.undo.length} title="Hoàn tác" aria-label="Hoàn tác">
                      <Ic k="undo" />
                    </button>
                  )}
                />
              </div>
            ) : null}
            <Mieng ten="ghim" ve={() => (A.rpPin ? <Html h={A.rpPin()} /> : null)} />
            {r.area === 'khoa-hoc' ? courseMain() : r.area === 'luyen-tap' ? practiceMain() : mockMain()}
          </Fragment>
        </main>
        {xem ? (
          <Fragment key={ui.pv}>
            <Keo w="pv" label="Kéo để đổi độ rộng khung xem trước" />
            <aside className="st-pv" data-tour-at="st-pv" id="st-pv">
              <XemTruoc />
            </aside>
          </Fragment>
        ) : null}
      </div>
    </div>
  );
}

/* ---------- Hộp thoại ---------- */
/* Khung hộp thoại; studio.js đặt vào cuối trang, nghe nút data-m */
export const soanHop = (title: string, than: ReactNode, ok?: string | null) => (
  <section className="st-modal" role="dialog" aria-modal="true" aria-label={title}>
    <header>
      <h2>{title}</h2>
      <button type="button" className="st-ib" data-m="0" aria-label="Đóng">
        <Ic k="x" />
      </button>
    </header>
    <div className="st-mbody">{than}</div>
    <footer>
      <button type="button" className="st-btn ghost" data-m="0">
        Hủy
      </button>
      {ok ? (
        <button type="button" className="st-btn pri" data-m="1">
          {ok}
        </button>
      ) : null}
    </footer>
  </section>
);

const MAU = `1. My sister ___ in a bank since 2019.
A. works
B. has worked *
C. is working
D. worked
Giải thích: since + mốc thời gian → hiện tại hoàn thành.

2. I usually ___ (take) the bus to work.
Đáp án: take`;
/* ds(): các câu tách được, đổi theo từng phím gõ; page: nhập vào bài học (đủ mọi dạng câu) */
export const soanNhap = (page: boolean, ds: () => any[], loi: (it: any) => string) => (
  <div className="st-imp">
    <div>
      <div className="st-imph">
        <b>Dán nội dung hoặc chọn file</b>
        <span className="st-mute">Word, Excel, CSV, TXT{page ? ', JSON theo đặc tả' : ''}</span>
      </div>
      <div className="st-addons">
        <label className="st-btn ghost sm st-file">
          <Ic k="file" /> Chọn file…
          <input type="file" id="st-impf" accept={'.docx,.xlsx,.csv,.tsv,.txt' + (page ? ',.json' : '')} hidden />
        </label>
        {page ? (
          <button type="button" className="st-btn ghost sm" id="st-impt">
            <Ic k="dl" /> Tải file mẫu (CSV)
          </button>
        ) : null}
      </div>
      <textarea id="st-impx" className="st-in st-ta mono" rows={14} placeholder={MAU} />
      <p className="st-hint">
        Văn bản: mỗi câu bắt đầu bằng số (1. 2. …), phương án A. B. C. D., đánh dấu * sau phương án đúng. Dòng “Đáp án:” cho câu gõ, “Giải thích:”, “Lời đọc:”
        cho câu nghe, “Câu:” cho câu cho sẵn.
        {page
          ? ' Bảng (Excel, Google Sheet): dòng đầu là tên cột như file mẫu, cột Dạng câu ghi tên dạng như Trắc nghiệm, Đúng / Sai, Điền từ. Câu thuộc một bài đọc hay bài nghe thì ghi mã của bài đó ở cột Bài mẹ. File JSON từ hệ thống khác cũng nhập được.'
          : ' Bảng: dòng đầu là tên cột (Câu hỏi, A, B, C, D, Đáp án, Giải thích, Lời đọc).'}
      </p>
    </div>
    <div>
      <div className="st-imph">
        <b id="st-impn">
          <Mieng ten="nhap" ve={() => (ds().length ? 'Tách được ' + ds().length + ' câu · soát lại rồi bấm Thêm vào' : 'Chưa có câu nào')} />
        </b>
      </div>
      <div id="st-impl" className="st-impl">
        <Mieng
          ten="nhap"
          ve={() =>
            ds().map((it, i) => {
              const w = loi(it);
              return (
                <div key={i} className={'st-iit' + (w ? ' w' : '')}>
                  <span className="st-n">{i + 1}</span>
                  <div>
                    {moTa(it)}
                    {w ? (
                      <small>
                        <Ic k="warn" /> {w}
                      </small>
                    ) : null}
                  </div>
                </div>
              );
            })
          }
        />
      </div>
    </div>
  </div>
);

export const soanDan = (cot: boolean) => (
  <>
    <p className="st-hint">
      {cot ? (
        <>
          Mỗi dòng một mục. Các cột cách nhau bằng phím Tab (dán thẳng từ Excel/Google Sheet) hoặc dấu |. Ví dụ: <code>get up | thức dậy | I get up at 6.</code>
        </>
      ) : (
        'Mỗi dòng một mục.'
      )}
    </p>
    <textarea id="st-pastex" className="st-in st-ta mono" rows={12} />
  </>
);

/* Chọn phần đích khi chuyển một câu */
export const soanChuyen = (ten: string[]) => (
  <>
    <div className="st-mvl">
      {ten.map((t, k) => (
        <label key={k} className="st-mvo">
          <input type="radio" name="st-mv" value={k} defaultChecked={k === 0} />
          <span>{t}</span>
        </label>
      ))}
    </div>
    <p className="st-hint">Câu được thêm vào cuối phần đích.</p>
  </>
);

export const soanLoi = (L: { href: string; where: string; m: string }[]) =>
  L.length ? (
    <>
      <p className="st-hint">Nháp vẫn được lưu bình thường. Hết lỗi mới xuất bản được cho học viên.</p>
      <ul className="st-errl">
        {L.slice(0, 200).map((e, i) => (
          <li key={i}>
            <a href={e.href} data-m="0">
              <b>{e.where}</b>
              <span>{e.m}</span>
              <Ic k="chev" />
            </a>
          </li>
        ))}
      </ul>
    </>
  ) : (
    <p className="st-hint">
      <Ic k="ok" /> Mọi hoạt động, câu hỏi đều đủ thông tin. Có thể xuất bản.
    </p>
  );

/* Bảng chương trình vừa dán: các dòng cần sửa, số bài nhận được. cu: khóa đã có bài học; mat: số bài không còn chỗ trong bảng mới */
const LOAI: Record<string, string> = { learn: 'học mới', review: 'ôn', test: 'kiểm tra' };
export const soanBang = (L: any[], canSua: string[], cu: boolean, mat: number) => (
  <>
    {canSua.length ? (
      <div className="st-curw2">
        <b>Bạn sửa {canSua.length} chỗ này rồi dán lại nhé</b>
        <ul>
          {canSua.slice(0, 6).map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </div>
    ) : null}
    {L.length ? (
      <>
        <b>
          Nhận được {L.length} bài:{' '}
          {Object.keys(LOAI)
            .map((k) => L.filter((x) => x[3] === k).length + ' ' + LOAI[k])
            .join(', ')}
        </b>
        {cu ? (
          <p>
            Khóa đã có bài học theo số bài học. Nội dung các bài cùng số vẫn giữ
            {mat ? `, ${mat} bài không còn bài học tương ứng sẽ không hiện trong danh sách` : ''}.
          </p>
        ) : null}
        <ol>
          {L.map((x, i) => (
            <li key={i} value={x[0]}>
              {x[1]}
              {x[3] !== 'learn' ? (
                <>
                  {' '}
                  <small>({LOAI[x[3]]})</small>
                </>
              ) : null}
            </li>
          ))}
        </ol>
      </>
    ) : (
      'Chưa có bài nào'
    )}
  </>
);
