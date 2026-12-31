import { Ruot, trangDang } from './goc';
import { Fragment } from 'react';
import { Html } from '../nen/html';
import { pwBox, qtrBusy } from './chung';
import { form } from './form';
import { nav } from './khung';
import { mqStudent } from './mentor-phong';
import { table } from './o-nhap';
import { A, Chon, chuoi, css, Muc, noi, O, OVan, Qt, rong } from './nen';

/* Cổng Mentor: khung, đăng nhập, Tổng quan, Học viên đã gặp, Báo sự cố */
export function portalShell(main?: any, boot?: any) {
  const lv = !boot && A.mq && Qt.mpMyLive(),
    st = lv ? 'Đang trực ' + A.mq.roomLabel(lv) : boot ? '' : 'Chưa vào trực';
  return (
    <>
      <aside className="qtr-side flex flex-col [&_nav]:flex-1" id="qtr-side" data-tour-at="nav">
        <a className="qtr-brand" href={Qt.secHref('mhome')}>
          <img src="assets/logo.png" alt="The Tutors" width={320} height={164} />
          <span>Cổng Mentor</span>
        </a>
        <nav aria-label="Cổng Mentor">{nav()}</nav>
        {Qt.ME ? (
          <div className="mp-user" data-tour-at="mp-user">
            <span className={chuoi`mp-av${lv ? ' live' : ''}`}>{Qt.mpInit(Qt.ME.name)}</span>
            <div>
              <b title={Qt.ME.name}>{Qt.ME.name}</b>
              <small title={st}>{st}</small>
            </div>
            <button className="qtr-ib" data-a="mplogout" aria-label="Đăng xuất" title="Đăng xuất">
              <Html h={Qt.IC.logout} />
            </button>
          </div>
        ) : null}
      </aside>
      <div className="qtr-scrim" data-a="menu" />
      <div className="qtr-main">
        <header className="qtr-top gap-3">
          <button className="qtr-ib qtr-menu" data-a="menu" aria-label="Mở menu">
            <Html h={Qt.IC.menu} />
          </button>
          <span className="font-bold text-16 flex-1">{Qt.mqMsg() ? 'Tin nhắn hỏi' : (Qt.SEC[Qt.route] || {}).name || ''}</span>
          {st ? (
            <span className={chuoi`mp-state inline-flex items-center gap-1.75 text-13 font-semibold px-3 py-1.5 rounded-full bg-soft text-mute [&.on]:bg-grnT [&.on]:text-grnI max-640:hidden ${lv ? 'on' : ''}`}>
              {lv ? <i /> : null}
              {st}
            </span>
          ) : null}
          <Html h={A.coChuBtn('qt')} />
          {A.admTourBtn ? <Html h={A.admTourBtn()} /> : null}
        </header>
        <Ruot trang={trangDang()}>{main}</Ruot>
      </div>
    </>
  );
}

export function mpLogin() {
  const srvSt = A.mq ? A.mq.srv() : '',
    tokKnown = srvSt !== 'ok' || typeof (A.mq.net() || {}).tok === 'string';
  if (srvSt === 'ok' && !Qt.mpSrvOkAt) Qt.mpSrvOkAt = Date.now();
  const slow = Date.now() - Qt.MP_T0 > 6000 && (srvSt !== 'ok' || Date.now() - Qt.mpSrvOkAt > 4000),
    loading = !slow && (srvSt === 'wait' || !tokKnown || (Qt.mpBusy && !Qt.MEERR));
  if (loading && !Qt.mpSlowT)
    Qt.mpSlowT = setTimeout(() => {
      Qt.mpSlowT = 0;
      if (document.querySelector('.mp-login, .mp-boot')) Qt.render();
    }, 1000);
  if (loading && localStorage.getItem(A.mq.AKEY)) return portalShell(<div className="mp-boot min-h-[calc(50vh_*_var(--vf,1))] grid place-items-center">{qtrBusy(A.mq.tx('mpLoading'))}</div>, true);
  if (Qt.mqBye)
    return (
      <div className="mp-login">
        <section className="mp-login-card mp-bye" role="status">
          <img src="assets/logo.png" alt="The Tutors" className="mp-logo" width={320} height={164} />
          <h1>{A.mq.tx('mByeT', { time: A.mq.hm(Qt.mqBye.at) })}</h1>
          <ul className="[list-style:none] mx-0 my-4 p-0 grid gap-2.5 text-left [&_li]:flex [&_li]:gap-2.5 [&_li]:items-start [&_svg]:text-grn [&_svg]:flex-none [&_svg]:mt-0.5">
            {Qt.mqBye.L.map((t: any, iK: number) => (
              <li key={iK}>
                <Html h={A.icon.check(18)} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="qtr-mute">{A.mq.tx('mByeOut')}</p>
          <button type="button" className="qtr-btn pri mp-go" data-a="mpbye">
            {A.mq.tx('mByeBtn')}
          </button>
        </section>
      </div>
    );
  const hint = mpHintHTML(),
    sdt = !!A.nvQt.mpSdt; /* nhân viên vào bằng số điện thoại (nhan-vien.js) */
  return (
    <div className="mp-login">
      <form className="mp-login-card" data-mpform="" noValidate data-tour-at="mp-login">
        <img src="assets/logo.png" alt="The Tutors" className="mp-logo" width={320} height={164} />
        <div className="eyebrow">Dành cho Mentor</div>
        <h1>Cổng Mentor</h1>
        <p className="qtr-mute">Gọi video, trả lời câu hỏi và chấm bài cho học viên.</p>
        {loading ? null : mqShiftNote()}
        {loading ? (
          <div className="mp-wait flex flex-col gap-2" aria-busy="true">
            {qtrBusy(A.mq.tx('mpLoading'))}
            <span className="mp-sk ln" />
            <span className="mp-sk" />
            <span className="mp-sk" />
          </div>
        ) : (
          <>
            {sdt ? (
              <label className="qtr-f">
                <span>Số điện thoại</span>
                <O id="mp-sdt" className="qtr-in" type="tel" inputMode="numeric" autoComplete="username" />
              </label>
            ) : null}
            <label className="qtr-f">
              <span>{sdt ? 'Mật khẩu' : A.mq.tx('mpTokLabel')}</span>
              {pwBox(
                <O
                  key={sdt ? 'mk' : 'ma'}
                  id="mp-code"
                  name="mp-tok"
                  className="qtr-in"
                  type="password"
                  autoComplete={sdt ? 'current-password' : 'off'}
                  data-lpignore={sdt ? undefined : 'true'}
                  spellCheck={false}
                  placeholder={sdt ? undefined : A.mq.tx('mpTokPh')}
                />,
              )}
            </label>
            {Qt.MEERR ? (
              <p className="mq-err" role="alert">
                {Qt.MEERR}
              </p>
            ) : null}
            <button className="qtr-btn pri mp-go" type="submit">
              {A.mq.tx('mpTokBtn')}
            </button>
            <button type="button" className="qtr-btn ghost" data-a="mpsdt">
              {sdt ? 'Vào bằng mã đăng nhập' : 'Vào bằng số điện thoại'}
            </button>
            {sdt ? <p className="qtr-mute text-12">Dành cho nhân viên đã có tài khoản. Quên mật khẩu thì bạn nhờ người quản lý cấp lại.</p> : <p className="qtr-mute text-12">{A.mq.tx('mpTokNote')}</p>}
            {sdt ? null : <div className="mp-hint">{hint}</div>}
          </>
        )}
      </form>
    </div>
  );
}

export function mpHintHTML() {
  const tok = Qt.mpTok(),
    t = tok ? A.mq.tx('mpTokHint', { token: '\u0000' }) : '';
  if (!t) return null;
  const [a, b2] = t.split('\u0000');
  return (
    <p className="qtr-mute text-12">
      {a}
      {b2 != null ? (
        <>
          <button type="button" className="mp-tokfill mono" data-a="mptokfill" title="Bấm để điền vào ô">
            {tok}
          </button>
          {b2}
        </>
      ) : null}
    </p>
  );
}

export function mqShiftNote() {
  const a = Qt.mqLS(Qt.MQK('autoend')),
    w = Qt.mqLS(Qt.MQK('was')),
    now = Date.now(),
    L = A.mq.liveMs ? A.mq.liveMs() : 3 * 60000;
  const v =
    a && now - a.at < 12 * 36e5
      ? { k: a.why === 'idle' ? 'mAutoIdle' : 'mAutoConn', at: a.at, by: a.by }
      : w && now - w.at > L && now - w.at < 12 * 36e5
        ? { k: 'mAutoConn', at: w.at + L, by: w.by }
        : null;
  if (!v) return null;
  const me = Qt.PORTAL ? Qt.ME && Qt.ME.name : A.mq.myName();
  if (me && v.by && v.by !== me) return null;
  const who = me || !v.by ? A.mq.tx('mAutoYou') : v.by;
  return (
    <div className="exp-note warn mqc-autoend [border:0]! mx-0 mt-0 mb-3 text-left" role="status">
      <span className="exp-ic" aria-hidden="true">
        {A.icon && A.icon.clock ? <Html h={A.icon.clock(18)} /> : null}
      </span>
      <p>{A.mq.tx(v.k, { time: A.mq.hm(v.at), who })}</p>
    </div>
  );
}

export function mqOffNote() {
  if (!A.mq || A.mq.hoursNow() || !A.mq.rooms().length) return null;
  const t = A.mq.tx('mOffHrs', { next: A.mq.nextTxt() });
  if (!t) return null;
  return (
    <div className="exp-note mqc-autoend [border:0]! mx-0 mt-0 mb-3 text-left" role="note">
      <span className="exp-ic" aria-hidden="true">
        {A.icon && A.icon.clock ? <Html h={A.icon.clock(18)} /> : null}
      </span>
      <p>{t}</p>
    </div>
  );
}

export function mpDemoNote() {
  return Qt.ME && Qt.ME.demo ? (
    <details className="qtr-card [border-style:dashed]">
      <summary>
        <b>Bản demo:</b>
        {' tài khoản và hàng chờ mẫu'}
      </summary>
      <p className="qtr-mute">
        Chưa nối máy chủ nên cổng dùng dữ liệu của trình duyệt này. Khi trung tâm nối máy chủ, mỗi Mentor đăng nhập bằng mã riêng do quản trị tạo ở admin › Tài
        khoản Mentor.
      </p>
    </details>
  ) : null;
}

export function mpHome() {
  const st = Qt.mpStatsNow(),
    lv = Qt.mpMyLive(),
    d = A.mq.read(false),
    wait = d.list.filter((e?: any) => e.status === 'wait');
  const T = Qt.mpTurns(),
    recent = T.filter((e?: any) => e.status === 'done').slice(0, 5),
    unnoted = T.filter((e?: any) => e.status === 'done' && !e.noteAt && Date.now() - (e.endAt || 0) < 7 * 864e5);
  const asksNew = d.asks.filter((a?: any) => a.status === 'new').length,
    myIss = (Qt.ME && Qt.ME.demo ? Qt.readJSON('itts-mp-issues', []) : Qt.MEISS).filter((x?: any) => x.st !== 'done').length;
  const hr = new Date(Date.now() + 7 * 3600e3).getUTCHours(),
    hi = hr < 11 ? 'Chào buổi sáng' : hr < 14 ? 'Chào buổi trưa' : hr < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const live = rong(
    A.mq.rooms().map((r: any, iK: number) => {
      const L = A.mq.liveBy(r.id);
      return (
        <li key={iK}>
          <span className={chuoi`w-2.25 h-2.25 rounded-[50%] bg-line2 flex-none [&.on]:bg-grn${L ? ' on' : ''}`} />
          <b>{A.mq.roomLabel(r)}</b> <span className="qtr-mute">{L ? chuoi`${L.by + (L.mine ? ' (bạn)' : '')} đang trực` : 'chưa có Mentor trực'}</span>
        </li>
      );
    }),
  );
  const free = A.mq.rooms().filter((r?: any) => !A.mq.liveBy(r.id)).length;
  const hero = lv ? (
    <>
      <div className="mp-hero-tx [&_h2]:mx-0 [&_h2]:mt-2 [&_h2]:mb-1 [&_h2]:text-22 max-640:[&_h2]:text-19 [&_h2:first-child]:mt-0">
        <span className="tag er-t-grn">Đang trực</span>
        <h2>{chuoi`Bạn đang trực ${A.mq.roomLabel(lv)}`}</h2>
        <p className="qtr-mute">{chuoi`${wait.length} học viên đang chờ.`}</p>
      </div>
      <a className="qtr-btn pri" href={Qt.secHref('mentorq')}>
        Mở Điều hành buổi
      </a>
    </>
  ) : (
    <>
      <div className="mp-hero-tx [&_h2]:mx-0 [&_h2]:mt-2 [&_h2]:mb-1 [&_h2]:text-22 max-640:[&_h2]:text-19 [&_h2:first-child]:mt-0">
        <h2>{free ? 'Sẵn sàng vào trực?' : A.mq.rooms().length ? 'Các phòng đều đã có Mentor trực' : 'Chưa có phòng nào nối Zoom'}</h2>
        <p className="qtr-mute">
          {free
            ? chuoi`Còn ${free} phòng trống · ${wait.length} học viên đang chờ.`
            : !A.mq.rooms().length
              ? A.mq.tx('mpNoZoom')
              : 'Bạn thử lại sau khi có phòng trống nhé.'}
        </p>
      </div>
      <a className={chuoi`qtr-btn ${free ? 'pri' : 'ghost'}`} href={Qt.secHref('mentorq')} data-a={free ? 'mpgo' : undefined}>
        {free ? 'Vào trực' : 'Mở Điều hành buổi'}
      </a>
    </>
  );
  const todo = rong(
    [
      asksNew ? (
        <li key={0}>
          <a href={Qt.secHref('mentorq', 'tin-nhan')}>{chuoi`${asksNew} tin nhắn hỏi chờ trả lời`}</a>
        </li>
      ) : null,
      unnoted.length ? (
        <li key={1}>
          <a href={Qt.secHref('mstud')}>{chuoi`${unnoted.length} lượt trong 7 ngày qua chưa ghi chú`}</a>
        </li>
      ) : null,
      myIss ? (
        <li key={2}>
          <a href={Qt.secHref('missue')}>{chuoi`${myIss} sự cố bạn báo đang chờ quản trị xử lý`}</a>
        </li>
      ) : null,
    ].filter(Boolean),
  );
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>{chuoi`${hi}, ${Qt.ME.name}`}</h1>
          <p className="qtr-mute">{chuoi`${Qt.WD[new Date(Date.now() + 7 * 3600e3).getUTCDay()]}, ${new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })} · Giờ trực chung hôm nay: ${A.mq.todaySlots().join(', ') || 'chưa có'}`}</p>
        </div>
      </div>
      {mpDemoNote()}
      {lv ? null : (
        <>
          {mqShiftNote()}
          {mqOffNote()}
        </>
      )}
      <div className="mp-grid grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4 max-900:grid-cols-[1fr] items-stretch">
        <section className="qtr-card mp-hero" data-tour-at="mp-now">
          {hero}
        </section>
        <section className="qtr-card" data-tour-at="mp-todo">
          <h3>Việc cần làm</h3>
          {todo ? <ul className="mp-todo">{todo}</ul> : <p className="qtr-mute">Không có việc tồn. Tốt lắm!</p>}
        </section>
      </div>
      <div className="mp-grid grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4 max-900:grid-cols-[1fr] items-stretch">
        <section className="qtr-card" data-tour-at="mp-recent">
          <div className="flex items-center justify-between gap-2 flex-wrap [&_h3]:m-0">
            <h3>Học viên gặp gần đây</h3>
            <a href={Qt.secHref('mstud')}>Xem tất cả</a>
          </div>
          {recent.length ? (
            <ul className="mp-list [list-style:none] mx-0 mt-2.5 mb-0 p-0 flex flex-col">
              {recent.map((e: any, iK: number) => (
                <li key={iK}>
                  <span className="mp-av sm">{Qt.mpInit(e.name)}</span>
                  <div>
                    <b>{e.name}</b> {mpStars(e.rate)}
                    <br />
                    <span className="qtr-mute">
                      {chuoi`${Qt.mqTime(e.endAt || e.at)} · `}
                      <Html h={A.mq.qHTML(e.text, 70)} />
                    </span>
                  </div>
                  {e.noteAt ? null : <span className="tag er-t-amb">chưa ghi chú</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="qtr-mute">Chưa có lượt nào. Học viên bạn gặp trong phòng Mentor sẽ hiện ở đây kèm ghi chú và đánh giá.</p>
          )}
        </section>
        <div className="mp-col flex flex-col gap-4">
          <section className="qtr-card">
            <h3>Phòng lúc này</h3>
            <ul className="mp-live [list-style:none] mx-0 mt-2.5 mb-0 p-0 flex flex-col">{live || <li className="qtr-mute">Chưa có phòng nào.</li>}</ul>
          </section>
        </div>
      </div>
      <div className="qtr-stats mp-stats" data-tour-at="mp-stats">
        <div className="qtr-stat">
          <small>Lượt hôm nay</small>
          <b>{st.today}</b>
        </div>
        <div className="qtr-stat">
          <small>7 ngày qua</small>
          <b>{st.w}</b>
        </div>
        <div className="qtr-stat">
          <small>30 ngày qua</small>
          <b>{st.m30}</b>
        </div>
        <div className="qtr-stat">
          <small>Tổng lượt · phút</small>
          <b>
            {st.n} <span className="text-14 font-semibold text-faint">{chuoi`· ${st.mins} phút`}</span>
          </b>
        </div>
        <div className="qtr-stat">
          <small>Mức hiểu bài trung bình</small>
          <b>
            {st.avg ? (
              <>
                {st.avg}
                <span className="text-14 font-semibold text-faint">/5</span>
              </>
            ) : (
              <>–</>
            )}
          </b>
          <span className="qtr-mute text-12">{st.rn ? chuoi`theo ${st.rn} lượt bạn đã chấm` : 'chấm nhanh sau mỗi lượt để có số này'}</span>
        </div>
      </div>
    </>
  );
}

export function mpStud() {
  const T = Qt.mpTurns(),
    key = (x?: any) =>
      x.sid
        ? 's' + x.sid
        : 'n' +
          String(x.name || '')
            .trim()
            .toLowerCase(),
    G: any = {};
  T.forEach((e?: any) => {
    const k = key(e);
    (G[k] = G[k] || []).push(e);
  });
  const q = Qt.mpQ.trim().toLowerCase(),
    list = Object.values(G).filter(
      (L?: any) => !q || L.some((e?: any) => [e.name, e.text, e.note, e.tip, (e.tags || []).join(' ')].join(' ').toLowerCase().includes(q)),
    );
  const P = A.pager('mp-stud', list, { admin: true, out: true, key: q, prev: A.mq.tx('hPrev'), next: A.mq.tx('hNext') });
  const card = (L?: any) => {
    const e0 = L[0],
      rated = L.filter((e?: any) => e.rate),
      avg = rated.length ? Math.round(rated.reduce((t?: any, e?: any) => t + e.rate, 0) / rated.length) : 0,
      tags: any = [...new Set(L.flatMap((e?: any) => e.tags || []))];
    return (
      <details className="qtr-card mp-st p-0 max-640:[&>summary]:flex-wrap" open={!!(Qt.mpEdit && L.some((e?: any) => e.id === Qt.mpEdit))}>
        <summary>
          <span className="mp-av">{Qt.mpInit(e0.name)}</span>
          <div className="flex flex-col min-w-0 flex-1">
            <b>{e0.name}</b>
            <span className="qtr-mute">{chuoi`${L.length} lượt · gần nhất ${Qt.mqTime(e0.endAt || e0.at)}`}</span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap justify-end max-640:justify-start max-640:w-full">
            {mpStars(avg)}
            {tags.slice(0, 3).map((g: any, iK: number) => (
              <span key={iK} className="tag">
                {g}
              </span>
            ))}
            {L.some((e?: any) => e.status === 'done' && !e.noteAt) ? <span className="tag er-t-amb">có lượt chưa ghi chú</span> : null}
          </div>
        </summary>
        <ol className="mp-turns m-0 px-4 pt-0 pb-3.5 [list-style:none] flex flex-col gap-2.5 [&>li]:[border-top:1px_solid_var(--line)] [&>li]:pt-2.5">
          {L.map((e: any, iK: number) => (
            <li key={iK}>
              <div className="flex items-center justify-between gap-2 flex-wrap [&_h3]:m-0">
                <span>
                  <b>{Qt.mqTime(e.endAt || e.at)}</b> {e.status === 'done' ? null : <span className="tag">{A.mq.skipTx(e)}</span>} {mpStars(e.rate)}{' '}
                  {(e.tags || []).map((g: any, iK: number) => (
                    <span key={iK} className="tag">
                      {g}
                    </span>
                  ))}
                </span>
                {e.status === 'done' ? (
                  <button className="qtr-btn ghost sm" data-a="mpedit" data-id={e.id}>
                    {Qt.mpEdit === e.id ? 'Đóng' : e.noteAt ? 'Sửa ghi chú' : 'Ghi chú lượt này'}
                  </button>
                ) : null}
              </div>
              <p>
                {e.skill ? (
                  <>
                    <span className="tag">{e.skill}</span>{' '}
                  </>
                ) : null}
                <Html h={A.mq.qHTML(e.text)} />
              </p>
              {e.note ? (
                <p>
                  <b>Ghi chú:</b> {e.note}
                </p>
              ) : null}
              {e.tip ? (
                <p>
                  <b>Đã dặn:</b> {e.tip}
                </p>
              ) : null}
              {(e.docs || []).length ? (
                <p>
                  <b>Tài liệu:</b>{' '}
                  {noi(
                    e.docs.map((z: any, iK: number) => (
                      <a key={iK} href={z.u} target="_blank" rel="noopener">
                        {z.t || z.u}
                      </a>
                    )),
                    ', ',
                  )}
                </p>
              ) : null}
              {Qt.mpEdit === e.id ? <div className="mt-2.5 p-3 border border-line rounded-12 bg-soft2">{mqStudent(e, 'Ghi chú lượt')}</div> : null}
            </li>
          ))}
        </ol>
      </details>
    );
  };
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Học viên đã gặp</h1>
          <p className="qtr-mute">
            Mỗi học viên có một thẻ, ghi các lượt bạn đã gặp, mức hiểu bài, ghi chú riêng và lời dặn đã gửi. Muốn bổ sung sau buổi, bạn bấm Ghi chú lượt này.
          </p>
        </div>
      </div>
      {mpDemoNote()}
      <div className="qtr-tbar">
        <label className="qtr-tsearch">
          <Html h={Qt.IC.search} />
          <O data-mpq="" placeholder="Tìm tên, câu hỏi, nhãn, ghi chú…" value={Qt.mpQ} aria-label="Tìm học viên" />
        </label>
        <span className="text-13 text-faint mr-auto">{chuoi`${list.length} học viên · ${T.length} lượt`}</span>
      </div>
      <div className="flex flex-col gap-2.5" data-tour-at="mp-stud" data-pgl="mp-stud">
        {rong(P.rows.map((x: any, iK: number) => <Fragment key={iK}>{card(x)}</Fragment>)) || (
          <section className="qtr-card">
            <p className="qtr-mute">
              {q ? 'Không có học viên nào khớp.' : 'Chưa có lượt nào. Sau mỗi lượt, học viên hiện ở đây cùng ghi chú và đánh giá của bạn.'}
            </p>
          </section>
        )}
      </div>
      <Html h={P.html} />
    </>
  );
}

export function mpIssue() {
  const K = A.mq.cfg().issueKinds || ['Khác'],
    L = (Qt.ME && Qt.ME.demo ? Qt.readJSON('itts-mp-issues', []) : Qt.MEISS).slice().reverse(),
    R = A.mq.rooms().filter((r?: any) => Qt.canRoomP(r.id)),
    P = A.pager('mp-iss', L, { admin: true });
  if (!Qt.mpKind || !K.includes(Qt.mpKind)) Qt.mpKind = K[0] || 'Khác';
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Báo sự cố</h1>
          <p className="qtr-mute">
            Khi Zoom lỗi, mạng yếu hay học viên vào nhầm phòng, bạn báo ở đây. Quản trị thấy sau khoảng 1 phút, xử lý xong sẽ báo lại bạn.
          </p>
        </div>
      </div>
      {mpDemoNote()}
      <section className="qtr-card flex flex-col gap-3" data-tour-at="mp-issue">
        <h3>Báo sự cố mới</h3>
        <div className="qtr-chips" role="group" aria-label="Loại sự cố">
          {K.map((k: any, iK: number) => (
            <button key={iK} className="qtr-chip" data-a="mpkind" data-k={k} aria-pressed={k === Qt.mpKind}>
              {k}
            </button>
          ))}
        </div>
        <label className="qtr-f">
          <span>Phòng</span>
          <Chon id="mp-iroom" className="qtr-in">
            <Muc value="">Không gắn phòng</Muc>
            {R.map((r: any, iK: number) => (
              <Muc key={iK} value={r.id} selected={!!(Qt.mpMyLive() && Qt.mpMyLive().id === r.id)}>
                {A.mq.roomLabel(r)}
              </Muc>
            ))}
          </Chon>
        </label>
        <label className="qtr-f">
          <span>Chuyện gì xảy ra?</span>
          <OVan
            id="mp-itext"
            className="qtr-in"
            rows={4}
            maxLength={800}
            placeholder="Ví dụ: 15:20 Zoom báo lỗi 3113 khi mở phòng, đã thử tải lại trang 2 lần"
            value={''}
          />
        </label>
        <div className="qtr-ra" style={css('justify-content:flex-start')}>
          <button className="qtr-btn pri" data-a="mpissue">
            Gửi cho quản trị
          </button>
        </div>
      </section>
      <h2 className="qtr-h2 text-18 mx-0 mt-5.5 mb-2.5">Sự cố bạn đã báo</h2>
      <section className="qtr-card flush" data-pgl="mp-iss">
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl xep">
            <thead>
              <tr>
                <th>Lúc</th>
                <th>Loại</th>
                <th>Phòng</th>
                <th>Nội dung</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {rong(
                P.rows.map((x: any, iK: number) => (
                  <tr key={iK}>
                    <td className="qtr-nowrap">{Qt.mqTime(x.at)}</td>
                    <td>{x.kind}</td>
                    <td>{x.room ? Qt.mpRoomName(x.room) : ''}</td>
                    <td>{x.text}</td>
                    <td>
                      {x.st === 'done' ? (
                        <>
                          <span className="tag er-t-grn">Đã xử lý</span>
                          {x.doneBy ? (
                            <>
                              <br />
                              <span className="qtr-mute">{x.doneBy}</span>
                            </>
                          ) : null}
                        </>
                      ) : (
                        <span className="tag er-t-amb">Chờ xử lý</span>
                      )}
                    </td>
                  </tr>
                )),
              ) || (
                <tr>
                  <td colSpan={5} className="qtr-empty">
                    Chưa báo sự cố nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Html h={P.html} />
      </section>
    </>
  );
}

export function mpConn() {
  if (Qt.ME && Qt.ME.demo) return mpDemoNote();
  const N = A.mq.net();
  if (N.net !== false) return null;
  return (
    <section className="qtr-card [&_p]:m-0" data-tour-at="mq-server">
      <p>
        {N.net === false ? (
          <span className="tag er-t-red">Mất kết nối máy chủ, đang thử lại</span>
        ) : N.at ? (
          <>
            <span className="tag er-t-grn">Đã kết nối</span> <span className="qtr-mute">{chuoi`cập nhật ${A.mq.hm(N.at)}`}</span>
          </>
        ) : (
          <span className="tag">Đang kết nối…</span>
        )}
        {N.zoom === false ? (
          <>
            {' '}
            <span className="tag er-t-amb">Phòng Mentor chưa sẵn sàng, báo quản trị</span>
          </>
        ) : null}{' '}
        <span className="qtr-mute">
          {'· Bạn trực với tên '}
          <b>{Qt.ME.name}</b>
        </span>
      </p>
    </section>
  );
}

export function mpStars(n?: any) {
  return n ? (
    <span className="text-amb tracking-[1px]" aria-label={chuoi`${n}/5`}>
      {'★'.repeat(n)}
      {'☆'.repeat(5 - n)}
    </span>
  ) : null;
}
