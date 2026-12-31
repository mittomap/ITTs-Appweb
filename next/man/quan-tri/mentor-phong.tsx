import { Fragment } from 'react';
import { Html } from '../nen/html';
import { form } from './form';
import { mqServer, mqWatch } from './mentor-admin';
import { mpConn, mqByeNote, mqOffNote, mqShiftNote } from './mentor-cong';
import { table } from './o-nhap';
import { A, Chon, chuoi, css, Muc, noi, O, OVan, Qt, rong } from './nen';

/* Điều hành buổi: phòng video, hàng chờ, hồ sơ học viên, ghi chú lượt */
export function mqTurns(d?: any) {
  const T = d.list
      .concat(d.hist)
      .filter((e?: any) => ['done', 'skip'].includes(e.status) || (e.status === 'left' && e.endWhy === 'closed'))
      .sort((a?: any, b?: any) => (b.endAt || b.at) - (a.endAt || a.at)),
    C = d.cred || [],
    P = A.pager('mq-turns', T, { admin: true });
  const credOf = (id?: any) => C.filter((c?: any) => c.entry === id);
  return (
    <>
      <h2 className="qtr-h2 text-18 mx-0 mt-5.5 mb-2.5">{Qt.PORTAL ? 'Lượt đã gặp gần đây' : 'Lượt đã gặp và cộng bù'}</h2>
      <section className="qtr-card flush" data-pgl="mq-turns">
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl" data-tour-at="mq-turns">
            <thead>
              <tr>
                <th>Lúc</th>
                <th>Học viên</th>
                <th>Phòng</th>
                <th>Kết quả</th>
                <th>Cộng bù</th>
                {Qt.PORTAL ? null : (
                  <th className="act">
                    <span className="vh">Thao tác</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {rong(
                P.rows.map((e: any, iK: number) => {
                  const cr = credOf(e.id),
                    r = A.mq.rooms().find((x?: any) => x.id === e.room);
                  return (
                    <tr key={iK}>
                      <td className="qtr-nowrap">{Qt.mqTime(e.inAt || e.endAt || e.at)}</td>
                      <td>
                        <b>{e.name || ''}</b>
                      </td>
                      <td>{r ? A.mq.roomName(r) : ''}</td>
                      <td>
                        {e.status === 'done' ? 'Đã gặp' : e.status === 'left' ? 'Chưa gặp được' : 'Lỡ lượt'}
                        {e.status === 'left' ? (
                          <>
                            {' '}
                            <span className="qtr-mute">{chuoi`(${e.missed || e.calls ? 'đã gọi thì hết ca' : 'chờ tới hết ca'})`}</span>
                          </>
                        ) : e.status === 'skip' ? (
                          <>
                            {' '}
                            <span className="qtr-mute">{chuoi`(${A.mq.skipTx(e).toLowerCase()})`}</span>
                          </>
                        ) : e.endWhy ? (
                          <>
                            {' '}
                            <span className="qtr-mute">{chuoi`(${Qt.MQ_WHY[e.endWhy] || e.endWhy})`}</span>
                          </>
                        ) : null}
                        {e.usedSession ? (
                          <>
                            <br />
                            <span className="tag">trừ 1 buổi (lượt đầu trong ngày)</span>
                          </>
                        ) : null}
                      </td>
                      <td>
                        {rong(
                          noi(
                            cr.map((c: any, iK: number) => (
                              <Fragment key={iK}>
                                <span className="tag er-t-grn">{chuoi`+${+c.n || 1} buổi`}</span> {c.why || ''}
                                <br />
                                <span className="qtr-mute">
                                  {c.by || ''}
                                  {c.by ? ' · ' : ''}
                                  {Qt.mqTime(c.at)}
                                </span>
                              </Fragment>
                            )),
                            <br />,
                          ),
                        ) || <span className="qtr-mute">Chưa</span>}
                      </td>
                      {Qt.PORTAL ? null : (
                        <td className="act">
                          <div className="qtr-ra">
                            <button className="qtr-btn ghost sm" data-a="mqcred" data-id={e.id}>
                              Cộng bù
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                }),
              ) || (
                <tr>
                  <td colSpan={Qt.PORTAL ? 5 : 6} className="qtr-empty">
                    {Qt.PORTAL
                      ? 'Chưa có lượt nào. Lượt học viên đã vào phòng hoặc bị lỡ sẽ hiện ở đây.'
                      : 'Chưa có lượt nào. Lượt học viên đã vào phòng hoặc bị lỡ hiện ở đây để trung tâm ghi nhận sai sót và cộng bù.'}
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

export function mqShiftBox() {
  const st = Qt.mqShSt;
  if (!st) return null;
  const left = st.cd ? Math.max(0, Math.ceil((st.cd - Date.now()) / 1000)) : 0;
  const tx =
    st.k === 'idle'
      ? A.mq
          .tx('mIdleEnd', { s: '\u0001' })
          .split('\u0001')
          .join(<span data-mqshcd={st.cd}>{left}</span>)
      : st.txt;
  const ic = A.icon && A.icon.clock ? <Html h={A.icon.clock(18)} /> : null;
  return (
    <div className={chuoi`mqs-gone order-10 flex-[1_1_100%] flex items-center gap-3 flex-wrap px-3 py-2.5 rounded-12 bg-ambT text-ink mqs-shift${st.tone === 'wait' ? ' wait' : ''}`} role={st.k === 'idle' ? 'alert' : 'status'}>
      <span className="mqs-gone-ic flex-none w-8 h-8 rounded-[50%] grid place-items-center bg-card text-amb" aria-hidden="true">
        {ic}
      </span>
      <span className="flex-[1_1_220px] min-w-0 flex flex-col gap-0.25 [&_b]:text-15 [&_small]:text-13 [&_small]:text-mute">
        <b>{tx}</b>
      </span>
      <span className="mqs-gone-acts flex gap-2 flex-wrap max-600:w-full">
        {st.keep ? (
          <button className="qtr-btn ghost sm" data-a="mqshkeep">
            {A.mq.tx('mIdleKeep')}
          </button>
        ) : null}
        {st.end ? (
          <button className="qtr-btn sm" data-a="mqshend">
            {A.mq.tx('mEndBtn')}
          </button>
        ) : null}
      </span>
    </div>
  );
}

export function mqHostBlock(d?: any) {
  const C = A.mq.cfg(),
    now = Date.now(),
    R = A.mq.rooms();
  const mineR = R.find((x?: any) => {
    const L = A.mq.liveBy(x.id);
    return L && L.mine;
  });
  if (mineR) {
    Qt.mqHostRoom = mineR.id;
    if (!A.mq.hb()) A.mq.hbSet(mineR.id);
  } else Qt.mqHostRoom = '';
  if (mineR) Qt.mqShiftSeen(mineR.id);
  const live = A.mq.srv() === 'ok',
    key = localStorage.getItem(A.mq.AKEY) || '',
    demo = !A.mq.api();
  const myBy = localStorage.getItem(A.mq.BYK) || '',
    nm = Qt.PORTAL ? (Qt.ME ? Qt.ME.name : myBy) : myBy;
  const wait = d.list.filter((e?: any) => e.status === 'wait').sort((a?: any, b?: any) => a.at - b.at);
  const devLine = (
    <div className="mqc-dev mx-0 mt-1 mb-0 flex flex-col items-center gap-2 [&_p]:m-0">
      <Html h={A.mq.devBox({ tour: 'mqh-dev', need: 'dNeedM', act: (k: any) => (k === 'noti' ? 'data-a="mqnoti"' : 'data-a="mqdev"') })} />
    </div>
  );
  const roomRow = (y?: any) => {
    const Ly = A.mq.liveBy(y.id),
      xy = d.list.find((e?: any) => e.room === y.id && ['in', 'call'].includes(e.status));
    return (
      <li className={Ly ? 'on' : ''}>
        <span className="mqc-dot" aria-hidden="true" />
        <span className="mqc-rn flex flex-col min-w-0">
          <b>{A.mq.roomLabel(y)}</b>
          <small>
            {Ly
              ? Ly.by +
                (Ly.mine ? ' (bạn)' : '') +
                (xy ? ' · ' + xy.name + (xy.status === 'in' ? ' trong phòng' : ' đang được gọi') : Ly.pause ? ' · đang giải lao' : ' · chưa có học viên')
              : 'Chưa có Mentor'}
          </small>
        </span>
        {!Qt.PORTAL && Ly && !Ly.mine ? (
          <button className="qtr-btn ghost sm danger" data-a="mqkick" data-room={y.id} data-by={Ly.by}>
            Mời ra và khóa
          </button>
        ) : null}
      </li>
    );
  };
  const roomsList = (
    <ul className="mqc-rooms [list-style:none] mx-0 mt-2 mb-0 p-0 w-full flex flex-col gap-1.5 text-left" data-tour-at="mqh-rooms">
      {R.map((x: any, iK: number) => (
        <Fragment key={iK}>{roomRow(x)}</Fragment>
      ))}
    </ul>
  );
  if (!mineR) {
    A.mq.zkSet('', []);
    A.mq.zxSet('');
    Qt.mqGoneWarned = Qt.mqSS('gwarn', '');
    Qt.mqGoneWait = Qt.mqSS('gwait', '');
    Qt.mqLastIn = null;
    Qt.mqPrevSt = '';
    clearTimeout(Qt.mqGoneTm);
    const free = R.filter((y?: any) => !A.mq.liveBy(y.id)),
      can = !!free.length && (demo || (live && key));
    return (
      <section className="qtr-card max-w-[560px] mx-auto my-6 flex flex-col items-center text-center gap-2.5 px-7 py-8 max-900:px-4.5 max-900:py-6 max-900:mx-auto max-900:my-3 [&_h2]:mx-0 [&_h2]:mt-1 [&_h2]:mb-0 [&_h2]:text-24" data-tour-at="mqh-shift">
        <span className="mp-av w-16 h-16 text-22" aria-hidden="true">
          {Qt.mpInit(nm || 'M')}
        </span>
        <h2>{nm ? chuoi`Sẵn sàng vào trực, ${nm}?` : 'Sẵn sàng vào trực?'}</h2>
        <p className="mqc-sub m-0 text-mute text-15">
          {wait.length ? (
            <>
              <b>{wait.length}</b>
              {' học viên đang chờ'}
            </>
          ) : (
            <>Chưa có học viên chờ</>
          )}
          {chuoi` · ${free.length ? chuoi`còn ${free.length}/${R.length} phòng trống` : R.length ? 'các phòng đều đã có Mentor' : 'chưa có phòng nào nối Zoom'}`}
        </p>
        {Qt.PORTAL ? null : (
          <label className="flex flex-col gap-1 w-[min(320px,100%)] text-left text-13 font-semibold text-mute">
            <span>Tên học viên thấy</span>
            <O id="mq-by" className="qtr-in" maxLength={60} placeholder="Thầy Danh" value={myBy} />
          </label>
        )}
        <button className="qtr-btn pri min-w-60 justify-center text-17 px-7 py-3.5 rounded-14 mt-1.5" data-a="mqgo" disabled={!can}>
          {A.icon && A.icon.video ? <Html h={A.icon.video(20)} /> : null}
          {' Vào trực'}
        </button>
        {mqByeNote()}
        {mqShiftNote()}
        {mqOffNote()}
        <p className="qtr-mute m-0 text-13">
          {!R.length
            ? A.mq.tx(Qt.PORTAL ? 'mpNoZoom' : 'mpNoZoomQt')
            : !free.length
              ? A.mq.tx('mpFullShort')
              : !demo && !live
                ? A.mq.srv() === 'off'
                  ? 'Chưa nối được máy chủ Mentor. Trang tự thử lại.'
                  : 'Đang kết nối máy chủ…'
                : !demo && !key
                  ? 'Máy chủ chưa nhận mật khẩu trên máy này.'
                  : 'App tự vào phòng còn trống và mở phòng Mentor ngay trong trang.'}
        </p>
        {roomsList}
        {devLine}
      </section>
    );
  }
  const r = mineR,
    L = A.mq.liveBy(r.id),
    next = wait.filter((e?: any) => A.mq.fits(e, r));
  const pzLeft = L.pause ? A.mq.breakMs() - (now - L.pause) : 0,
    pz = pzLeft > 0 ? Math.ceil(pzLeft / 1000) : -1,
    bS = Math.round(A.mq.breakMs() / 1000);
  if (Qt.mqPzLast >= 0 && pz < 0 && !Qt.mqPzManual) {
    setTimeout(() => {
      Qt.mqPlay(Qt.MQ_CHIME);
      A.toast(A.mq.tx('tBreakEnd'), { type: 'info', fixed: true });
    }, 0);
  }
  if (pz < 0) Qt.mqPzManual = false;
  Qt.mqPzLast = pz;
  const cur = d.list.find((e?: any) => e.room === r.id && ['in', 'call'].includes(e.status));
  const last = d.list
    .concat(d.hist)
    .filter((e?: any) => e.room === r.id && ['done', 'skip'].includes(e.status))
    .sort((a?: any, b?: any) => (b.endAt || b.at) - (a.endAt || a.at))[0];
  const inNow = d.list.filter((e?: any) => e.room === r.id && e.status === 'in').map((e?: any) => e.id);
  if (Qt.mqInSeen)
    inNow
      .filter((id?: any) => !Qt.mqInSeen.includes(id))
      .forEach((id?: any) => {
        const e = d.list.find((z?: any) => z.id === id);
        if (e) setTimeout(() => Qt.mqAlert(A.mq.tx('sayIn', { name: e.name }), { tag: 'in' }), 0);
      });
  Qt.mqInSeen = inNow;
  const zIni = (n?: any) =>
    String(n || '')
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((w?: any) => w[0])
      .join('')
      .toUpperCase();
  const zBe = (e?: any, t?: any, sub?: any, wait?: any) => (
    <div className={chuoi`mqh-zcall${wait ? ' wait' : ''}`} role={wait ? 'status' : undefined}>
      <div className="relative w-28 h-28 mb-3 grid place-items-center max-640:w-20 max-640:h-20">
        {wait ? (
          <>
            <i className="mqh-zc-ring" />
            <i className="mqh-zc-ring" />
            <i className="mqh-zc-ring" />
          </>
        ) : null}
        <span className={chuoi`mqh-zc-pic relative z-1 w-28 h-28 rounded-[50%] grid place-items-center text-[38px] font-bold tracking-[.5px] overflow-hidden bg-[#3A3E4A] text-[#F3F4F6] [box-shadow:0_0_0_4px_rgba(255,255,255,.06),0_10px_30px_rgba(0,0,0,.4)] max-640:w-20 max-640:h-20 max-640:text-28${e ? '' : ' be'}`}>{e ? zIni(e.name) : A.buddyArt ? <Html h={A.buddyArt('hi', 76)} /> : null}</span>
        {e && A.buddyArt ? (
          <span className="absolute z-2 -right-1 -bottom-0.5 w-9.5 h-9.5 rounded-[50%] bg-[#FFF0E3] grid place-items-center [box-shadow:0_2px_8px_rgba(0,0,0,.3)]" aria-hidden="true">
            <Html h={A.buddyArt('think', 30)} />
          </span>
        ) : null}
      </div>
      <b>{t}</b>
      <small>
        {sub}
        {wait ? (
          <span className="mqh-zc-dots" aria-hidden="true">
            <i>.</i>
            <i>.</i>
            <i>.</i>
          </span>
        ) : null}
      </small>
      <div className="mqh-zc-bar">
        {A.icon && A.icon.video ? <Html h={A.icon.video(15)} /> : null} {A.mq.roomLabel ? A.mq.roomLabel(r) : r.name || 'Phòng Mentor'}
        {demo ? ' · bản demo' : ''}
      </div>
    </div>
  );
  /* Khung phòng (zoom) đứng đầu trang; tình trạng chủ trì, nhắc phòng chờ, mic camera (zoomPhu) nằm dưới thanh điều khiển (anh 30/12/2026) */
  const zoomPhu =
    demo && Qt.mqZ.st !== 'on' ? null : Qt.mqZ.st === 'on' ? (
      <>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          {Qt.mqZ.host ? (
            <span className="tag er-t-grn">Bạn là chủ trì</span>
          ) : (
            <>
              <span className="tag er-t-amb">Bạn đang vào như người tham gia</span>{' '}
              <span className="qtr-mute text-14 mr-auto">
                {Qt.PORTAL
                  ? 'Báo quản trị kiểm tra kết nối phòng Mentor.'
                  : Qt.mqZ.why === 'noapi'
                    ? 'Máy chủ chưa vào được vai chủ trì, kiểm tra khóa Zoom API.'
                    : Qt.mqZ.why || ''}
              </span>
            </>
          )}
          <button className="qtr-btn ghost sm" data-a="mqzleave">
            Rời phòng Mentor
          </button>
        </div>
        {Qt.mqZ.wr && Qt.mqZ.wr !== 'off' ? (
          Qt.PORTAL ? (
            <p className="qtr-mute mx-0 mt-2 mb-0 px-3 py-2.5 rounded-10 bg-soft text-[13.5px] leading-[1.55] text-ink">
              Học viên có thể phải chờ bạn cho vào. Khi thấy tên học viên ở phòng chờ, bạn bấm Người tham gia › Thừa nhận.
            </p>
          ) : (
            <p className="qtr-mute mx-0 mt-2 mb-0 px-3 py-2.5 rounded-10 bg-soft text-[13.5px] leading-[1.55] text-ink">
              {'Phòng chờ Zoom còn bật nên học viên phải chờ Mentor bấm Thừa nhận. '}
              {/scope/i.test(Qt.mqZ.wr) ? (
                <>
                  {'App Zoom API (Server-to-Server OAuth) còn thiếu quyền '}
                  <b>meeting:update:meeting:admin</b>: thêm quyền này trong Zoom Marketplace › app › Scopes rồi bấm vào phòng lại.
                </>
              ) : (
                <>Quản trị bỏ tích Waiting Room của phòng này trên zoom.us để học viên vào thẳng.</>
              )}
              {/^fail ./.test(Qt.mqZ.wr) ? (
                <>
                  <br />
                  <small>{chuoi`Zoom báo: ${Qt.mqZ.wr.replace(/^fail /, '')}`}</small>
                </>
              ) : Qt.mqZ.wr === 'noapi' ? (
                <>
                  <br />
                  <small>Máy chủ chưa có khóa Zoom API nên chưa tự tắt được.</small>
                </>
              ) : null}
            </p>
          )
        ) : null}
      </>
    ) : (
      <div className="mqh-zdev">{devLine}</div>
    );
  const zoom =
    demo && Qt.mqZ.st !== 'on' ? (
      <div className="mqh-zslot mqh-zdemo">
        {cur
          ? cur.status === 'in'
            ? zBe(cur, cur.name, 'Đang trong phòng')
            : zBe(cur, cur.name, 'Đang gọi vào phòng', 1)
          : zBe(null, 'Chưa có học viên trong phòng', pz >= 0 ? A.mq.tx('hBreak', { s: bS }) : 'Có học viên vào hàng, app đổ chuông và mở video ở đây')}
      </div>
    ) : Qt.mqZ.st === 'on' ? (
      <div id="mq-zslot" className={chuoi`mqh-zslot${Qt.mqZ.ok ? ' ok' : ''}`}>
        {Qt.mqZ.ok ? null : zBe(cur || null, cur ? cur.name : 'Phòng Mentor', 'Đang mở video', 1)}
      </div>
    ) : (
      <section className={chuoi`mqh-zslot mqh-zoff relative aspect-[16/9] min-h-90 p-0 max-640:aspect-[auto] max-640:min-h-0${pz >= 0 ? ' pz' : ''}${Qt.mqZ.err ? ' err' : ''}`}>
        <div className={chuoi`mqh-zcall${Qt.mqZ.st === 'joining' ? ' wait' : ''}`} role={Qt.mqZ.err ? 'alert' : Qt.mqZ.st === 'joining' ? 'status' : undefined}>
          {Qt.mqZ.st === 'joining' ? (
            <div className="relative w-28 h-28 mb-3 grid place-items-center max-640:w-20 max-640:h-20" aria-hidden="true">
              <i className="mqh-zc-ring" />
              <i className="mqh-zc-ring" />
              <i className="mqh-zc-ring" />
              <span className="mqh-zc-pic relative z-1 w-28 h-28 rounded-[50%] grid place-items-center text-[38px] font-bold tracking-[.5px] overflow-hidden bg-[#3A3E4A] text-[#F3F4F6] [box-shadow:0_0_0_4px_rgba(255,255,255,.06),0_10px_30px_rgba(0,0,0,.4)] max-640:w-20 max-640:h-20 max-640:text-28">
                {zIni(A.mq.myName())}
              </span>
            </div>
          ) : null}
          <b>{Qt.mqZ.err ? 'Chưa mở được phòng Mentor' : Qt.mqZ.st === 'joining' ? 'Đang mở phòng Mentor' : 'Phòng Mentor'}</b>
          <small>
            {Qt.mqZ.err
              ? (next.length ? chuoi`${next.length} học viên đang chờ, app chưa mời ai. ` : '') + Qt.mqZ.err
              : Qt.mqZ.st === 'joining'
                ? next.length
                  ? chuoi`${next.length} học viên đang chờ`
                  : 'Chờ một chút nhé'
                : pz >= 0
                  ? A.mq.tx('hBreak', { s: bS })
                  : next.length
                    ? 'Có học viên đang chờ, app đang mở phòng cho bạn.'
                    : 'Có học viên vào hàng, app đổ chuông và tự mở phòng.'}
          </small>
          {Qt.mqZ.st !== 'joining' ? (
            <div className="mqh-zrow flex items-center gap-y-2.5 gap-x-4 flex-wrap mt-3.5">
              {Qt.mqZ.err ? (
                <>
                  <button className="qtr-btn pri" data-a="mqzopen">
                    {A.icon && A.icon.video ? <Html h={A.icon.video(18)} /> : null}
                    {' Thử lại'}
                  </button>
                  {Qt.PORTAL ? (
                    <a className="qtr-btn ghost" href={Qt.secHref('missue')}>
                      Báo sự cố
                    </a>
                  ) : null}
                </>
              ) : null}
            </div>
          ) : null}
          <div className="mqh-zc-bar">
            {A.icon && A.icon.video ? <Html h={A.icon.video(15)} /> : null} {A.mq.roomLabel ? A.mq.roomLabel(r) : r.name || 'Phòng Mentor'}
          </div>
        </div>
      </section>
    );
  if (Qt.mqZ.st === 'on') Qt.mqZAttach();
  setTimeout(() => {
    Qt.mqDoThanh();
    Qt.mqDock();
  }, 0);
  const { ppl, cm } = Qt.mqZkSync(r.id, cur);
  if ((cur ? cur.id : '') !== Qt.mqCurId) {
    Qt.mqWasIn = {};
    Qt.mqCall0 = {};
    Qt.mqGoneAt = 0;
    Qt.mqLeftPoll = '';
  }
  if (cur && cm && !cm.hold && cur.status === 'in') Qt.mqWasIn[cur.id] = 1;
  if (cur && cur.status === 'call') {
    const ck = cur.id + ':' + cur.calls;
    if (!Qt.mqCall0[ck]) Qt.mqCall0[ck] = +cur.callAt || 1;
  }
  Qt.mqCurId = cur ? cur.id : '';
  const zCn = !A.mq.zoom.conn || ['', 'Connected'].includes(A.mq.zoom.conn());
  const gone = !!(cur && cur.status === 'in' && Qt.mqZ.host && zCn && Qt.mqWasIn[cur.id] && !cm);
  const zOk = Qt.mqZ.st === 'on' && Qt.mqZ.host && zCn,
    keepLeft = !zOk && cur && cur.status === 'in' && Qt.mqPrevSt === 'left' && Qt.mqLastIn && Qt.mqLastIn.id === cur.id;
  const zSees = !!(zOk && cm && !cm.hold),
    wasIn = !!(cur && (Qt.mqWasIn[cur.id] || +cur.zSeen > 0)),
    srvAway = !!(cur && cur.status === 'in' && cur.pz === 's' && +cur.sGone > 0);
  const away = !!(cur && cur.status === 'in' && !zSees && (gone || keepLeft || (srvAway && wasIn)));
  if (away) {
    const t0 = Math.min(Qt.mqGoneAt || now, srvAway ? +cur.sGone : now);
    if (!Qt.mqGoneAt) setTimeout(Qt.rerender, Math.max(300, 5200 - (now - t0)));
    Qt.mqGoneAt = t0;
  } else Qt.mqGoneAt = 0;
  Qt.mqCurSt = !cur
    ? ''
    : cur.status === 'call'
      ? cm ||
        (+cur.ackAt > 0 && +cur.ackAt >= Qt.mqCall0[cur.id + ':' + cur.calls] - 5000) ||
        (cur.ackAt == null && +cur.callAt > Qt.mqCall0[cur.id + ':' + cur.calls] + 5000)
        ? 'conn'
        : 'call' /* ackAt: máy chủ ghi lúc học viên bấm Vào phòng; chỉ tính của đúng lần gọi này, gọi lại lần hai thì về "Đang gọi". Máy chủ bản cũ chưa có: callAt dời hơn 5 giây mới tính, vì giờ máy này và giờ máy chủ lệch nhau vài trăm mili giây */
      : away && (now - Qt.mqGoneAt >= 5000 || srvAway || keepLeft)
        ? 'left'
        : 'in';
  if (Qt.mqLastIn && (!cur || cur.id !== Qt.mqLastIn.id)) {
    const x = d.list.concat(d.hist).find((z?: any) => z.id === Qt.mqLastIn.id);
    if (Qt.mqGoneWait === Qt.mqLastIn.id) Qt.mqGoneWait = Qt.mqSS('gwait', '');
    if (x && (x.endWhy === 'self' || x.endWhy === 'gone')) {
      const nm = Qt.mqNm(x.name),
        k = x.endWhy === 'gone' ? 'sayGoneEnd' : 'sayEnd';
      setTimeout(() => Qt.mqAlert(A.mq.tx(k, { name: nm }), { tag: 'end' }), 0);
    }
    if (Qt.mqGoneWarned === Qt.mqLastIn.id) Qt.mqGoneWarned = Qt.mqSS('gwarn', '');
    Qt.mqLastIn = null;
  }
  if (cur && cur.status === 'in') Qt.mqLastIn = { id: cur.id, name: cur.name };
  if (cur && Qt.mqCurSt === 'left' && Qt.mqGoneAt && now - Qt.mqGoneAt >= Qt.mqGoneWarn && Qt.mqGoneWarned !== cur.id) {
    Qt.mqGoneWarned = Qt.mqSS('gwarn', cur.id);
    const nm = Qt.mqNm(cur.name);
    setTimeout(() => Qt.mqAlert(A.mq.tx('sayGone', { name: nm }), { noCard: true, tag: 'gone' }), 0);
  }
  clearTimeout(Qt.mqGoneTm);
  if (cur && Qt.mqCurSt === 'left' && Qt.mqGoneAt && (Qt.mqGoneWarned !== cur.id || now - Qt.mqGoneAt < Qt.mqGoneWarn))
    Qt.mqGoneTm = setTimeout(Qt.rerender, Math.max(500, Qt.mqGoneWarn - (now - Qt.mqGoneAt) + 200));
  if (cur && Qt.mqPrevSt === 'left' && Qt.mqCurSt === 'in' && cm && !cm.hold) {
    if (Qt.mqGoneWait === cur.id) Qt.mqGoneWait = Qt.mqSS('gwait', '');
    if (Qt.mqGoneWarned === cur.id) {
      Qt.mqGoneWarned = Qt.mqSS('gwarn', '');
      const nm = Qt.mqNm(cur.name);
      setTimeout(() => Qt.mqAlert(A.mq.tx('sayBack', { name: nm }), { tag: 'back' }), 0);
    }
  }
  Qt.mqPrevSt = cur ? Qt.mqCurSt : '';
  if (Qt.mqCurSt === 'left' && Qt.mqLeftPoll !== cur.id) {
    Qt.mqLeftPoll = cur.id;
    A.mq.poll(true);
  } else if (Qt.mqCurSt === 'in') Qt.mqLeftPoll = '';
  const sure = cur && cur.zc ? A.mq.zoom.byCode(cur.zc, ppl) : null;
  if (sure && sure.hold && A.MENTOR_ROOM.autoAdmit !== false && Qt.mqAdm[sure.id] !== cur.id) {
    Qt.mqAdm[sure.id] = cur.id;
    A.mq.zoom
      .admit(sure.id)
      .then(() => setTimeout(Qt.rerender, 600))
      .catch(() => {
        delete Qt.mqAdm[sure.id];
      });
  }
  const mqJust = A.mq
    .read(false)
    .list.concat(A.mq.read(false).hist || [])
    .filter((x?: any) => x.room === Qt.mqHostRoom && x.status === 'done' && x.endAt && now - x.endAt < 120000);
  const justDone = (u?: any) => mqJust.some((x?: any) => (x.zc ? A.mq.zoom.byCode(x.zc, [u]) : A.mq.zoom.match(x.name, [u])));
  const isCur = (u?: any) => !!(cur && ((cm && cm.id === u.id) || (cur.zc && A.mq.zoom.byCode(cur.zc, [u])) || Qt.mqOkU[u.id] === cur.id));
  const odd = ppl.filter((u?: any) => !u.host && !isCur(u) && !justDone(u));
  Object.keys(Qt.mqOddT).forEach((k?: any) => {
    const id = k.replace(/x$/, '');
    if (!odd.some((u?: any) => String(u.id) === id)) delete Qt.mqOddT[k];
  });
  if (Qt.mqZ.st === 'on' && Qt.mqZ.host && A.MENTOR_ROOM.autoKick !== false) {
    odd.forEach((u?: any) => {
      Qt.mqOddT[u.id] = Qt.mqOddT[u.id] || now;
      if (now - Qt.mqOddT[u.id] > 20000 && !Qt.mqOddT[u.id + 'x']) {
        Qt.mqOddT[u.id + 'x'] = 1;
        A.mq.zoom
          .expel(u.id)
          .then(() => Qt.mqAlert(A.mq.tx('sayKick', { name: Qt.mqNm(u.name) }), { tag: 'odd', type: 'warn' }))
          .catch(() => {
            delete Qt.mqOddT[u.id + 'x'];
          });
      }
    });
  }
  const nwOdd = odd.filter((u?: any) => !Qt.mqOddSeen.split(',').includes(String(u.id)));
  if (nwOdd.length)
    Qt.mqAlert(
      A.mq.tx('sayOdd', {
        name: nwOdd.map((u?: any) => Qt.mqNm(u.name)).join(', '),
        where: A.mq.tx(nwOdd.every((u?: any) => u.hold) ? 'whereHold' : 'whereIn'),
      }),
      { tag: 'odd', type: 'warn', long: true },
    );
  Qt.mqOddSeen = odd.map((u?: any) => u.id).join();
  const pBtns = (u?: any) =>
    u.hold ? (
      <button className="qtr-btn sm" data-a="mqzadmit" data-uid={u.id}>
        Cho vào phòng
      </button>
    ) : (
      <>
        {u.muted ? null : (
          <button className="qtr-btn ghost sm" data-a="mqzmute" data-uid={u.id}>
            Tắt mic
          </button>
        )}
        <button className="qtr-btn ghost sm" data-a="mqzexpel" data-uid={u.id} data-name={u.name}>
          Mời ra
        </button>
      </>
    );
  const ctl =
    Qt.mqZ.st !== 'on' || !Qt.mqZ.host || !(odd.length || ppl.some((u?: any) => u.hold) || (cur && cur.status === 'in' && !cm)) ? null : (
      <section className="qtr-card mqh-ctl" data-tour-at="mqh-ctl">
        <div className="flex items-center justify-between gap-2 flex-wrap [&_h3]:m-0">
          <h3>
            {'Trong Zoom '}
            <span className="tag">{ppl.length}</span>
          </h3>
          <button className="qtr-btn ghost sm" data-a="mqzmuteall">
            Tắt mic tất cả
          </button>
        </div>
        {odd.length ? (
          <p className="mx-0 mt-2 mb-0 px-3 py-2.5 rounded-10 bg-redT text-red text-[13.5px]" role="alert">
            <b>{odd.map((u?: any) => u.name).join(', ')}</b>
            {chuoi` không khớp lượt nào${A.MENTOR_ROOM.autoKick !== false ? ', app sẽ tự mời ra sau 20 giây' : ''}. Nếu là học viên vào bằng tên khác, bấm Đúng học viên.`}
          </p>
        ) : null}
        {cur && !cm ? (
          <p className="qtr-mute">
            {'Chưa thấy '}
            <b>{cur.name}</b>
            {' trong Zoom.'}
          </p>
        ) : null}
        {ppl.length ? (
          <ul className="mqh-ppl [list-style:none] mx-0 mt-2 mb-0 p-0 flex flex-col gap-1.5">
            {ppl.map((u: any, iK: number) => (
              <li key={iK}>
                <b>{u.name}</b>
                {u.hold ? (
                  <>
                    {' '}
                    <span className="tag er-t-amb">phòng chờ</span>
                  </>
                ) : cm && cm.id === u.id ? (
                  <>
                    {' '}
                    <span className="tag er-t-grn">đúng lượt</span>
                  </>
                ) : null}
                {u.muted ? (
                  <>
                    {' '}
                    <span className="tag">tắt mic</span>
                  </>
                ) : null}
                <span className="qtr-ra">
                  {odd.includes(u) && cur ? (
                    <button className="qtr-btn ghost sm" data-a="mqzok" data-uid={u.id}>
                      Đúng học viên
                    </button>
                  ) : null}
                  {pBtns(u)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="qtr-mute">Chưa có ai khác trong cuộc họp.</p>
        )}
      </section>
    );
  const N = A.mq.net(),
    ok = demo || N.net !== false;
  const ps = cur && A.mq.paused(cur);
  let left: any =
    cur && cur.status === 'in'
      ? A.mq.turnLeft(cur) + (Qt.mqGoneAt ? (!A.mq.api() ? now - Qt.mqGoneAt : cur.run ? Math.max(0, now - Math.max(Qt.mqGoneAt, +cur._rx || now)) : 0) : 0)
      : 0;
  if (cur && cur.status === 'in' && Qt.mqGoneAt) {
    if (!Qt.mqFrz || Qt.mqFrz.id !== cur.id || Qt.mqFrz.at !== Qt.mqGoneAt) Qt.mqFrz = { id: cur.id, at: Qt.mqGoneAt, v: left };
    left = Qt.mqFrz.v;
  } else Qt.mqFrz = null;
  const goneLong = !!(cur && Qt.mqCurSt === 'left' && Qt.mqGoneAt && now - Qt.mqGoneAt >= Qt.mqGoneWarn),
    gW = goneLong && Qt.mqGoneWait === cur.id;
  const goneBox = goneLong ? (
    <div className={chuoi`mqs-gone order-10 flex-[1_1_100%] flex items-center gap-3 flex-wrap px-3 py-2.5 rounded-12 bg-ambT text-ink${gW ? ' wait' : ''}`} role={gW ? 'status' : 'alert'}>
      <span className="mqs-gone-ic flex-none w-8 h-8 rounded-[50%] grid place-items-center bg-card text-amb" aria-hidden="true">
        {A.icon && A.icon[gW ? 'timer' : 'alert'] ? <Html h={A.icon[gW ? 'timer' : 'alert'](18)} /> : '!'}
      </span>
      <span className="flex-[1_1_220px] min-w-0 flex flex-col gap-0.25 [&_b]:text-15 [&_small]:text-13 [&_small]:text-mute">
        <b>{A.mq.tx(gW ? 'goneWaitT' : 'goneT', { name: Qt.mqNm(cur.name) })}</b>
        <small>
          {chuoi`${A.mq.tx('goneS')} · ${A.mq.tx('goneAway')} `}
          <span data-mqaway={Qt.mqGoneAt}>{Qt.mqClock(now - Qt.mqGoneAt)}</span>
        </small>
      </span>
      <span className="mqs-gone-acts flex gap-2 flex-wrap max-600:w-full">
        {gW ? null : (
          <button className="qtr-btn ghost sm" data-a="mqgwait" data-id={cur.id}>
            {A.mq.tx('goneWaitBtn')}
          </button>
        )}
        <button className="qtr-btn sm" data-a="mqgend" data-room={r.id} data-id={cur.id}>
          {A.mq.tx('sayGoneBtn')}
        </button>
      </span>
    </div>
  ) : null;
  const timer = !cur ? (
    <div className="mqs-clock idle">
      <small>Lượt hiện tại</small>
      <b>Chưa có ai</b>
    </div>
  ) : Qt.mqCurSt === 'conn' ? (
    <div className="mqs-clock call conn" role="status">
      <small>{A.mq.tx('hConn', { name: cur.name })}</small>
      <b>
        {A.mq.tx('hConnB')}
        <span className="mqh-zc-dots" aria-hidden="true">
          <i>.</i>
          <i>.</i>
          <i>.</i>
        </span>
      </b>
    </div>
  ) : Qt.mqCurSt === 'left' ? (
    <div className="mqs-clock pause" role="status">
      <small>{A.mq.tx(goneLong ? 'hLeftLong' : 'hLeft', { name: Qt.mqNm(cur.name) })}</small>
      <b>{Qt.mqClock(left)}</b>
    </div>
  ) : cur.status === 'call' ? (
    <div className="mqs-clock call">
      <small>{chuoi`Đang gọi ${cur.name}${cur.calls > 1 ? chuoi` (lần ${cur.calls}/${+C.maxCalls || 2})` : ''}, còn`}</small>
      <b>
        <span data-mqcd={cur.callAt}>{Math.max(0, Math.ceil(((+C.callSecs || 30) * 1000 - (now - cur.callAt)) / 1000))}</span>
        {' giây'}
      </b>
    </div>
  ) : ps ? (
    <div className="mqs-clock pause">
      <small>{chuoi`${cur.name} · ${cur.pz === 's' ? 'chưa ở trong phòng, đồng hồ dừng' : 'đang chờ bạn kết nối lại'}`}</small>
      <b>{Qt.mqClock(left)}</b>
    </div>
  ) : (
    <div className={chuoi`mqs-clock${left < 0 ? ' over' : left < (+C.warnMins || 1) * 6e4 ? ' warn' : ''}`}>
      <small>{chuoi`${cur.name} trong phòng`}</small>
      <b data-mqleft={cur.id}>{Qt.mqClock(left)}</b>
    </div>
  );
  const zIn = demo || (Qt.mqZ.st === 'on' && !!Qt.mqZ.ok),
    need = !cur && next.length && !zIn && pz < 0 ? A.mq.tx('sayOpenRoom', { n: next.length }) : '';
  if (need) {
    if (!Qt.mqRing && now - Qt.mqRingOff > 60000) {
      Qt.mqRingN = 0;
      Qt.mqRingAt = 0;
    }
    Qt.mqRing = need;
  } else {
    if (Qt.mqRing) {
      Qt.mqRingOff = now;
      Qt.mqHush();
    }
    Qt.mqRing = null;
  }
  if (
    !demo &&
    ((cur && now - Qt.MQ_BOOT < 30000) || (!cur && next.length && pz < 0)) &&
    !Qt.mqZ.st &&
    !A.mq.tabOther('phong') &&
    now - Qt.mqAutoZ > 60000 &&
    A.mq.dev().mic !== 'block'
  ) {
    Qt.mqAutoZ = now;
    setTimeout(() => Qt.mqZOpen(!cur), 0);
  }
  if (cur && Qt.mqZ.auto) Qt.mqZ.auto = false;
  if (!demo && Qt.mqZ.auto && !cur && !next.length) {
    if (Qt.mqZ.st === 'on' && Qt.mqZ.ok) {
      if (!Qt.mqZ.emptyAt) {
        Qt.mqZ.emptyAt = now;
        setTimeout(() => {
          if (Qt.mqZ.auto && Qt.mqZ.emptyAt) Qt.rerender();
        }, 5300);
      } else if (now - Qt.mqZ.emptyAt > 5000)
        setTimeout(() => {
          if (!Qt.mqZ.auto || Qt.mqZ.st !== 'on') return;
          A.mq.zoom.leave();
          if (Qt.mqZ.el) Qt.mqZ.el.remove();
          Qt.mqZ = { st: '', idle: 1 };
          Qt.mqAutoZ = 0;
          A.toast(A.mq.tx('sayAutoLeave'), { type: 'info', key: 'mq-autoleave' });
          Qt.rerender();
        }, 0);
    }
  } else if (Qt.mqZ.emptyAt) Qt.mqZ.emptyAt = 0;
  if (!demo && zIn && !cur && !next.length) {
    if (!Qt.mqIdleAt) Qt.mqIdleAt = now;
    else if (now - Qt.mqIdleAt > 3 * 6e4) {
      Qt.mqIdleAt = 0;
      setTimeout(() => {
        A.mq.zoom.leave();
        if (Qt.mqZ.el) Qt.mqZ.el.remove();
        Qt.mqZ = { st: '', idle: 1 };
        Qt.rerender();
      }, 0);
    }
  } else Qt.mqIdleAt = 0;
  /* Đang mở phòng hoặc mở lỗi thì khung phòng ngay trên đã nói và có nút Thử lại, không báo lần hai */
  const ring = need && !Qt.mqZ.st && !Qt.mqZ.err ? (
    <div className="mqc-ring" role="alert">
      {A.icon && A.icon.bell ? <Html h={A.icon.bell(20)} /> : null}
      <span>
        <b>{chuoi`${next.length} học viên đang chờ.`}</b> App đang mở phòng Mentor cho bạn.
      </span>
      <button className="qtr-btn pri" data-a="mqzopen">
        Vào phòng Mentor
      </button>
    </div>
  ) : null;
  const snd =
    !demo && Qt.mqSnd === 'block' ? (
      <div className="mqc-ring snd" role="alert">
        {A.icon && A.icon.bell ? <Html h={A.icon.bell(20)} /> : null}
        <span>
          <b>Trình duyệt đang tắt tiếng của trang.</b>
          {' App chưa gọi bạn bằng âm thanh được khi có học viên.'}
        </span>
        <button className="qtr-btn pri" data-a="mqsnd">
          Bật âm thanh
        </button>
      </div>
    ) : null;
  const pauseBtn =
    pz >= 0 ? (
      <button className="qtr-btn ok" data-a="mqpause" data-room={r.id} data-on="">
        {A.icon && A.icon.check ? <Html h={A.icon.check(17)} /> : null} {A.mq.tx('bResume')}
      </button>
    ) : (
      <button className="qtr-btn ghost" data-a="mqpause" data-room={r.id} data-on="1" title={A.mq.tx('hBreak', { s: bS })}>
        {A.icon && A.icon.timer ? <Html h={A.icon.timer(17)} /> : null} {A.mq.tx('bBreak', { s: bS })}
      </button>
    );
  const turnBtns = !cur ? (
    pz >= 0 ? null : (
      <>
        <button
          className={chuoi`qtr-btn ${next.length && zIn ? 'pri' : ''}`}
          data-a="mqnext"
          data-room={r.id}
          disabled={!(next.length && zIn)}
          title={zIn ? undefined : 'Chờ phòng Mentor mở xong rồi mới mời được'}
        >{chuoi`Mời người kế tiếp${next.length ? chuoi` (${next.length})` : ''}`}</button>
        {next.length && !zIn ? <span className="qtr-mute">Phòng mở xong mới mời được</span> : null}
      </>
    )
  ) : cur.status === 'call' ? (
    Qt.mqCurSt === 'conn' ? null : (
      <button className="qtr-btn ghost" data-a="mqskip" data-id={cur.id}>
        Bỏ lượt, mời người kế tiếp
      </button>
    )
  ) : (
    <>
      <button className="qtr-btn pri" data-a="mqdone" data-room={r.id} data-next="1">
        {A.mq.tx('bDoneNext')}
      </button>
      {pz >= 0 ? null : (
        <button className="qtr-btn ghost" data-a="mqdone" data-room={r.id} data-brk="1">
          {A.icon && A.icon.timer ? <Html h={A.icon.timer(17)} /> : null} {A.mq.tx('bDoneBreak', { s: bS })}
        </button>
      )}
    </>
  );
  const bar = (
    <section className={chuoi`mqc-bar sticky top-0 z-20 flex items-center gap-4 flex-wrap m-0 px-4 py-3 border border-line rounded-16 bg-card [box-shadow:0_6px_24px_rgba(18,21,28,.06)] max-900:static${cur && ok ? ' co-luot' : ''}`} data-tour-at="mqh-room">
      <div className="mqc-id flex items-center gap-2.5 min-w-0 flex-[1_1_220px]">
        <span className="mp-av" aria-hidden="true">
          {Qt.mpInit(L.by)}
        </span>
        <span className="mqc-rn flex flex-col min-w-0">
          <b>{A.mq.roomLabel(r)}</b>
          <small>
            <i className={chuoi`mqc-dot${ok ? ' ok' : ' bad'}`} aria-hidden="true" />
            {chuoi`${L.by} · ${ok ? (pz >= 0 ? 'đang tạm nghỉ' : 'đang trực') : 'mất kết nối, đang thử lại'}`}
          </small>
        </span>
      </div>
      {!cur && pz >= 0 ? (
        <div className="mqs-clock pause">
          <small>{A.mq.tx('hBreakC')}</small>
          <b>
            <span data-mqbrk={L.pause}>{pz}</span>
            {' giây'}
          </b>
        </div>
      ) : (
        timer
      )}
      <div className="mqc-acts flex gap-2 flex-wrap justify-end max-900:w-full max-900:[justify-content:stretch] items-center" data-tour-at="mqh-shift">
        {turnBtns}
        {cur && pz < 0 ? null : pauseBtn}
        <span className="w-0.25 h-7 bg-line mx-0.5 my-0 max-900:hidden" aria-hidden="true" />
        <button className="qtr-btn ghost danger" data-a="mqlive" data-on="">
          Kết thúc ca
        </button>
      </div>
      {goneBox}
      {mqShiftBox()}
    </section>
  );
  const dk = A.dayKey(new Date());
  const today = d.list
    .concat(d.hist)
    .filter((e?: any) => e.room === r.id && ['done', 'skip'].includes(e.status) && A.dayKey(new Date(e.endAt || e.at)) === dk)
    .sort((a?: any, b?: any) => (b.endAt || b.at) - (a.endAt || a.at));
  const pick = Qt.mqSel ? today.find((e?: any) => e.id === Qt.mqSel) : null;
  if (!pick) Qt.mqSel = '';
  const sx = pick || cur || (last && last.status === 'done' && now - (last.endAt || 0) < 30 * 6e4 ? last : null);
  const vk = sx ? (cur && sx.id === cur.id ? (Qt.mqCurSt === 'left' ? 'live left' : 'live') : 'past') : '';
  const mqStLabel = (e?: any, callTx?: any) =>
    Qt.mqCurId === e.id && Qt.mqCurSt === 'left'
      ? A.mq.tx('hLeftS')
      : Qt.mqCurId === e.id && Qt.mqCurSt === 'conn'
        ? A.mq.tx('hConnB')
        : e.status === 'in'
          ? 'Đang trong phòng'
          : callTx;
  const vSt = (e?: any) =>
    cur && e.id === cur.id ? mqStLabel(e, 'Đang gọi vào phòng') : (pick ? 'Lượt đã xong lúc ' : 'Lượt vừa xong lúc ') + Qt.mqTime(e.endAt || e.at);
  const idh = (e?: any, withBack?: any) => (
    <div className="mqs-idh flex items-center gap-2.5 flex-wrap">
      <span className={chuoi`mp-av sm${vk === 'live' ? ' live' : vk === 'live left' ? ' off' : ''}`} aria-hidden="true">
        {Qt.mpInit(e.name)}
      </span>
      <span className="mqs-idt flex-[1_1_180px] min-w-0 flex flex-col">
        <b>{e.name}</b>
        <small>
          {vSt(e)}
          {withBack && pick && cur ? (
            <>
              {' · '}
              <b>{cur.name}</b> {Qt.mqCurSt === 'left' ? A.mq.tx('hLeftS').toLowerCase() : 'vẫn đang trong phòng'}
            </>
          ) : null}
        </small>
      </span>
      {withBack && pick ? (
        <button className="qtr-btn ghost sm" data-a="mqsel" data-id="">
          {cur ? chuoi`Về ${cur.name}` : 'Đóng'}
        </button>
      ) : null}
    </div>
  );
  const scol = (
    <section className="qtr-card mqs-st" data-tour-at="mqh-student">
      {sx ? (
        <Fragment key={sx.id}>{mqStudent(sx, '', 'info', <h3 className="text-16 mx-0 mt-0 mb-2.5">Hồ sơ học viên</h3>)}</Fragment>
      ) : (
        <>
          <h3>Học viên</h3>
          <p className="qtr-mute">Chưa có học viên trong phòng.</p>
        </>
      )}
    </section>
  );
  const todayRow = (e?: any, live?: any) => {
    const lf = live && Qt.mqCurId === e.id && Qt.mqCurSt === 'left';
    return (
      <li>
        <button
          className={chuoi`mqs-trow${live ? ' live' : ''}${lf ? ' left' : ''}${sx && sx.id === e.id ? ' on' : ''}`}
          data-a="mqsel"
          data-id={live ? '' : e.id}
          aria-current={sx && sx.id === e.id ? 'true' : undefined}
        >
          <span className={chuoi`mp-av sm${lf ? ' off' : live ? ' live' : ''}`} aria-hidden="true">
            {Qt.mpInit(e.name)}
          </span>
          <span className="mqs-tx flex-1 min-w-0 flex flex-col">
            <b>{e.name}</b>
            <small>
              {live
                ? mqStLabel(e, 'Đang gọi')
                : Qt.mqTime(e.endAt || e.at) +
                  (e.status === 'skip'
                    ? ' · ' + A.mq.skipTx(e).toLowerCase()
                    : (() => {
                        const u = e.used != null ? +e.used : e.inAt && e.endAt ? e.endAt - e.inAt : 0;
                        return u > 0 ? ' · gặp ' + Qt.mqClock(u) : '';
                      })())}
              {live || e.status === 'skip' ? null : e.noteAt ? (
                e.hw ? (
                  <>
                    {' · '}
                    <span className="text-[color:var(--grnI,#166534)]">đã ghi chú, giao bài</span>
                  </>
                ) : (
                  <>
                    {' · '}
                    <span className="text-[color:var(--grnI,#166534)]">đã ghi chú</span>
                  </>
                )
              ) : (
                <>
                  {' · '}
                  <span className="text-amb font-semibold">chưa ghi chú</span>
                </>
              )}
              {e.rate ? (
                <>
                  {' · '}
                  <span className="text-amb tracking-[1px]">{Qt.mqStars(e.rate)}</span>
                </>
              ) : null}
            </small>
            <i className="not-italic text-12 text-mute [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] overflow-hidden mt-0.25">
              <Html h={A.mq.qHTML(e.text, 90)} />
            </i>
          </span>
          <span className="mqs-tgo ml-auto flex-none text-mute opacity-55 [transition:opacity_.15s,transform_.15s]" aria-hidden="true">
            {A.icon && A.icon.next ? <Html h={A.icon.next(16)} /> : null}
          </span>
        </button>
      </li>
    );
  };
  const tHint = today.length && !Qt.mqTHint0;
  const todayList = today.length ? (
    <>
      {tHint ? (
        <p className="flex items-center gap-1.5 mx-0 -mt-1 mb-2 text-13 text-ink2">
          <span className="mqs-thint-i" aria-hidden="true">
            {A.icon && A.icon.next ? <Html h={A.icon.next(16)} /> : null}
          </span>
          Bấm một lượt để xem lại hồ sơ và ghi chú
        </p>
      ) : null}
      <ul className="mqs-today [list-style:none] m-0 p-0 flex flex-col gap-0.5 max-h-[min(calc(46vh_*_var(--vf,1)),380px)] overflow-auto">
        {today.map((e: any, iK: number) => (
          <Fragment key={iK}>{todayRow(e)}</Fragment>
        ))}
      </ul>
    </>
  ) : (
    <p className="qtr-mute">Chưa có lượt nào hôm nay. Học viên bạn gặp sẽ hiện ở đây để mở lại ghi chú, giao bài.</p>
  );
  const oRoom = (y?: any) => {
    const Ly = A.mq.liveBy(y.id),
      xy = d.list.find((e?: any) => e.room === y.id && ['in', 'call'].includes(e.status));
    return (
      <li className={Ly ? 'on' : ''}>
        <span className="mqc-dot" aria-hidden="true" />
        <span>
          <b>{chuoi`${A.mq.roomLabel(y)}:`}</b>{' '}
          {Ly
            ? Ly.by + ' đang trực' + (xy ? ' · ' + xy.name + (xy.status === 'in' ? ' trong phòng' : ' đang được gọi') : Ly.pause ? ' · giải lao' : '')
            : 'chưa có Mentor'}
        </span>
        {!Qt.PORTAL && Ly && !Ly.mine ? (
          <button className="qtr-btn ghost sm danger" data-a="mqkick" data-room={y.id} data-by={Ly.by}>
            Mời ra và khóa
          </button>
        ) : null}
      </li>
    );
  };
  const others = R.filter((y?: any) => y.id !== r.id),
    oRooms = others.length ? (
      <ul className="mqs-orooms [list-style:none] mx-0 mt-0 mb-2.5 px-0 pt-0 pb-2.5 [border-bottom:1px_solid_var(--line)] flex flex-col gap-1 text-13 text-mute [&_li]:flex [&_li]:items-center [&_li]:gap-2" data-tour-at="mqh-rooms">
        {others.map((x: any, iK: number) => (
          <Fragment key={iK}>{oRoom(x)}</Fragment>
        ))}
      </ul>
    ) : null;
  const asksN = (d.asks || []).filter((a?: any) => a.status === 'new').length;
  const nx0 = next[0],
    oShort = others
      .map((y?: any) => {
        const Ly = A.mq.liveBy(y.id),
          n = wait.filter((e?: any) => e.want === y.id).length;
        return `${A.mq.roomLabel(y)}: ${Ly ? Ly.by : 'chưa có Mentor'}${n ? ' · ' + n + ' chờ' : ''}`;
      })
      .join(' · ');
  const qstrip = (
    <section className={chuoi`mqs-qs border border-line rounded-16 bg-card px-4 py-2 [box-shadow:0_6px_18px_rgba(18,21,28,.06)]${Qt.mqQOpen ? ' open' : ''}${next.length ? ' has' : ''}`} data-tour-at="mqh-next">
      <div className="flex items-center gap-3 flex-wrap min-h-9 max-640:gap-2">
        {next.length || cur ? null : (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <b>Hàng chờ</b> <span className="tag">0</span>
          </span>
        )}
        {next.length ? (
          <>
            {Qt.PORTAL ? null : (
              <span className="mqs-qs-av inline-flex" aria-hidden="true">
                {next.slice(0, 4).map((e: any, i: any) => (
                  <span key={i} className={chuoi`mp-av sm${i ? '' : ' first'}`} data-id={e.id}>
                    {String(e.name || '')
                      .trim()
                      .split(/\s+/)
                      .slice(-2)
                      .map((w?: any) => w[0])
                      .join('')
                      .toUpperCase()}
                  </span>
                ))}
                {next.length > 4 ? <span className="mp-av sm bg-[color:var(--bg2,#F1F2F5)] text-[color:var(--ink2,#5b5f6b)]">{chuoi`+${next.length - 4}`}</span> : null}
              </span>
            )}
            <span className="mqs-qs-t text-14 min-w-0 max-640:flex-[1_1_100%] max-640:order-4 max-640:text-[13.5px]">
              {'Tiếp theo: '}
              <b>{nx0.name}</b>
              {chuoi` · chờ ${Math.floor((now - nx0.at) / 6e4)} phút`}
            </span>
          </>
        ) : (
          <span className="mqs-qs-t text-14 min-w-0 max-640:flex-[1_1_100%] max-640:order-4 max-640:text-[13.5px] qtr-mute">Chưa có ai chờ</span>
        )}
        {oShort && !Qt.mqQOpen ? (
          <span className="text-13 max-640:[flex-basis:100%] max-640:order-5 max-640:text-[12.5px] qtr-mute" data-tour-at="mqh-rooms">
            {oShort}
          </span>
        ) : null}
        {asksN ? <button className="[border:0] bg-ambT text-amb text-13 font-semibold px-2.5 py-1 rounded-full cursor-pointer hover:underline" data-a="mqasks">{chuoi`${asksN} tin nhắn hỏi chờ trả lời`}</button> : null}
        {others.length && !Qt.PORTAL ? (
          <button className="qtr-btn ghost sm ml-auto" data-a="mqqopen" aria-expanded={Qt.mqQOpen}>
            {Qt.mqQOpen ? 'Thu gọn' : 'Các phòng'}
          </button>
        ) : null}
      </div>
      {Qt.mqQOpen && others.length && !Qt.PORTAL ? <div className="[border-top:1px_solid_var(--line)] mt-2 pt-2.5 max-h-80 overflow-auto">{oRooms}</div> : null}
    </section>
  );
  const qRow = (e?: any, i?: any) => (
    <li>
      <div className="mqs-trow cursor-default hover:[background:none]">
        <span className="mp-av sm" aria-hidden="true">
          {Qt.mpInit(e.name)}
        </span>
        <span className="mqs-tx flex-1 min-w-0 flex flex-col">
          <b>{e.name}</b>
          <small>
            {chuoi`${i === 0 ? 'Tiếp theo · ' : ''}chờ ${Math.floor((now - e.at) / 6e4)} phút${A.mq.turnsOf(e).length ? chuoi` · đã gặp ${A.mq.turnsOf(e).filter((t?: any) => t.status === 'done').length} lần` : ' · lần đầu'}`}
            {e.back ? (
              <>
                {' · '}
                <span className="text-amb font-semibold">giữ chỗ</span>
              </>
            ) : null}
            {e.skill && e.skill !== 'Chung' ? chuoi` · ${e.skill}` : ''}
          </small>
          <i className="not-italic text-12 text-mute [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] overflow-hidden mt-0.25">
            <Html h={A.mq.qHTML(e.text, 90)} />
          </i>
        </span>
      </div>
    </li>
  );
  const wcol =
    cur || next.length ? (
      <section className="qtr-card mqs-q mqs-wq" data-tour-at="mqh-queue">
        <h3 className="flex items-center gap-1.5 mx-0 mt-0 mb-2.5 text-15">
          Hàng chờ
          {next.length ? (
            <>
              {' '}
              <span className="tag er-t-amb" title="Số người đang chờ">
                {next.length}
              </span>
            </>
          ) : null}
        </h3>
        <ul className="mqs-today [list-style:none] m-0 p-0 flex flex-col gap-0.5 max-h-[min(calc(46vh_*_var(--vf,1)),380px)] overflow-auto">
          {cur ? todayRow(cur, 1) : null}
          {next.slice(0, 20).map((x: any, iK: number) => (
            <Fragment key={x.id}>{qRow(x, iK)}</Fragment>
          ))}
        </ul>
        {next.length > 20 ? <p className="qtr-mute mqs-wq-0">{A.mq.tx('wqMore', { n: next.length - 20 })}</p> : null}
        {!next.length ? <p className="qtr-mute mqs-wq-0">{A.mq.tx('wqEmpty')}</p> : null}
      </section>
    ) : null;
  const qcol = (
    <section className="qtr-card mqs-q" data-tour-at="mqh-today">
      <h3 className="flex items-center gap-1.5 mx-0 mt-0 mb-2.5 text-15">
        {'Hôm nay '}
        <span className="tag">{today.length}</span>
      </h3>
      {todayList}
    </section>
  );
  const grip = (
    <div
      className="l-grip"
      data-grip="mq"
      role="separator"
      aria-orientation="vertical"
      tabIndex={0}
      aria-label="Bấm để thu gọn hoặc mở cột bên phải, kéo để đổi độ rộng"
      title="Bấm để thu gọn/mở · kéo để đổi độ rộng"
    >
      <i />
    </div>
  );
  const idle =
    !demo && !cur && !next.length && !zIn && pz < 0 ? (
      <div className="mqc-ring idle" role="status">
        {A.icon && A.icon.check ? <Html h={A.icon.check(20)} /> : null}
        <span>
          <b>Bạn đang trực.</b> {A.mq.tx('mOnDuty')}
        </span>
      </div>
    ) : null;
  return (
    <>
      <div className="flex gap-5.5 items-start max-900:flex-col">
        {/* Phòng Mentor đứng đầu; thanh điều khiển, dòng báo, Hàng chờ ngay dưới, cùng một cột nên cùng mép, cùng bề rộng (anh 30/12/2026) */}
        <div className="mqs-main flex-[1_1_auto] min-w-0 flex flex-col gap-3 max-900:w-full">
          <div className="mqh-z min-w-0" data-tour-at="mqh-zoom">
            {zoom}
          </div>
          {snd}
          {ring}
          {bar}
          {idle}
          {qstrip}
          {zoomPhu ? <section className="border border-line rounded-16 bg-card px-4 py-2.5">{zoomPhu}</section> : null}
          {ctl}
          {sx ? (
            <section className={chuoi`qtr-card mqs-notec m-0 mqs-v mqs-v-${vk}`} data-tour-at="mqh-note">
              {idh(sx, 1)}
              <Fragment key={sx.id}>{mqStudent(sx, '', 'form')}</Fragment>
            </section>
          ) : null}
        </div>
        <aside className="mqs-side relative flex-[0_0_var(--mqsw,400px)] w-[var(--mqsw,400px)] min-w-0 flex flex-col gap-4 max-900:[flex-basis:auto] max-900:w-full">
          {grip}
          {wcol ? (
            <>
              {wcol}
              {sx ? scol : null}
              {qcol}
            </>
          ) : (
            <>
              {qcol}
              {sx ? scol : null}
            </>
          )}
        </aside>
      </div>
    </>
  );
}

export function mqSaveBtn(e?: any, D?: any) {
  return !Qt.mqLive(e) ? (
    D.dirty || !e.noteAt ? (
      <>
        {D.dirty && Qt.mqDkOk['n:' + e.id] ? <span className="inline-flex items-center gap-1.25 text-[12.5px] qtr-mute">{A.mq.tx('mpDraft')}</span> : null}
        <button className={chuoi`qtr-btn ${D.dirty ? 'pri' : 'ghost'} sm`} data-a="mqnsave" data-id={e.id}>
          Lưu
        </button>
      </>
    ) : (
      <span className="inline-flex items-center gap-1.25 text-[12.5px] qtr-mute">
        {A.icon && A.icon.check ? <Html h={A.icon.check(14)} /> : null}
        {' Đã lưu'}
      </span>
    )
  ) : (
    <span className="inline-flex items-center gap-1.25 text-[12.5px] qtr-mute" role="status">
      {D.bad ? (
        <>Chưa lưu: link tài liệu phải bắt đầu bằng https://</>
      ) : D.fail ? (
        <>Chưa lưu được, đang thử lại…</>
      ) : D.dirty || D.wait ? (
        <>Đang lưu…</>
      ) : e.noteAt ? (
        <>
          {A.icon && A.icon.check ? <Html h={A.icon.check(14)} /> : null}
          {chuoi` Đã lưu lúc ${Qt.mqTime(e.noteAt)}`}
        </>
      ) : (
        <>Tự lưu khi bạn ghi</>
      )}
    </span>
  );
}

export function mqTypesHTML(P?: any) {
  const L = (P && P.wt) || [];
  if (!L.length)
    return P && (P.weak || []).length ? (
      <div className="mqp-weak flex flex-wrap gap-1.5 mb-2">
        {(P.weak || []).map((w: any, iK: number) => (
          <span key={iK} className="tag">
            {w}
          </span>
        ))}
      </div>
    ) : (
      <p className="qtr-mute">Chưa làm câu Đọc, Nghe nào trong Luyện tập nên chưa có số liệu.</p>
    );
  const ok = L.filter((w?: any) => w[3] && w[2]).sort((a?: any, b?: any) => a[1] / a[2] - b[1] / b[2]),
    few = L.length - ok.length,
    tm = (A.typeMin && A.typeMin()) || 5;
  const row = (w?: any) => {
    const M = Qt.MQT()[w[0]] || { name: w[0] },
      p = Math.round((w[1] / w[2]) * 100),
      cls = p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo';
    return (
      <div className="mqw-row grid gap-2 items-center text-13 px-0 py-0.75 grid-cols-[minmax(0,1.2fr)_minmax(48px,1fr)_40px] [&>span:first-child]:min-w-0 [&>span:first-child]:wrap-anywhere">
        <span>
          {M.name}
          <small>{chuoi`${M.skill === 'listening' ? 'Nghe' : 'Đọc'} · đúng ${w[1]}/${w[2]} câu`}</small>
        </span>
        <span className="mqw-bar h-1.75 rounded-full bg-soft2 overflow-hidden [&_i]:block [&_i]:h-full [&_i]:rounded-full">
          <i className={cls} style={css(chuoi`width:${p}%`)} />
        </span>
        <b>{chuoi`${p}%`}</b>
      </div>
    );
  };
  const W = Qt.mqWeakest(P),
    M = W && Qt.MQT()[W[0]],
    hw = (P.hw || [])[0];
  const sug =
    W && M && M.tip ? (
      <p className="mqw-sug mx-0 mt-2.5 mb-0 px-3 py-2.5 rounded-10 bg-soft2 text-13 leading-[1.5]">
        <b>{chuoi`Mẹo nên nhắc (${M.name}):`}</b> {M.tip}
      </p>
    ) : null;
  const hwH = hw ? (
    <p className="mqw-hw mx-0 mt-2 mb-0 text-13">
      <b>Bài giao gần nhất:</b>
      {chuoi` ${(Qt.MQT()[hw.t] || {}).name || hw.t} ${hw.n} câu · `}
      {hw.res ? (
        chuoi`đã làm, đúng ${hw.res.r}/${hw.res.n}${hw.b != null ? chuoi` (trước ${hw.b}%)` : ''}`
      ) : hw.due && hw.due < A.dayKey(new Date()) ? (
        <span className="tag er-t-red">quá hạn</span>
      ) : (
        <span className="tag er-t-amb">chưa làm</span>
      )}
    </p>
  ) : null;
  return (
    <>
      {ok.length ? (
        <div className="flex flex-col gap-0.5">
          {ok.slice(0, 4).map((x: any, iK: number) => (
            <Fragment key={iK}>{row(x)}</Fragment>
          ))}
        </div>
      ) : null}
      {ok.length > 4 ? <p className="qtr-mute mx-0 mt-2 mb-0 text-12">{chuoi`Còn ${ok.length - 4} dạng tốt hơn.`}</p> : null}
      {few ? <p className="qtr-mute mx-0 mt-2 mb-0 text-12">{chuoi`${few} dạng chưa đủ ${tm} câu để đánh giá.`}</p> : null}
      {sug}
      {hwH}
    </>
  );
}

export function mqHwForm(e?: any, D?: any) {
  const T = Object.keys(Qt.MQT()),
    h = D.hw,
    nm = (t?: any) => (Qt.MQT()[t] || {}).name || t,
    dm = (d?: any) => (d ? d.slice(8, 10) + '/' + d.slice(5, 7) : '');
  const lab = <span className="text-13 font-semibold text-mute">Bài luyện</span>;
  if (!h) {
    const W = ((e.prof || {}).wt || [])
      .filter((w?: any) => w[2] && w[3] && w[1] / w[2] < 0.8)
      .sort((a?: any, b?: any) => a[1] / a[2] - b[1] / b[2])
      .slice(0, 1);
    return (
      <div className="qtr-f mqs-hw mqs-hwr flex flex-row items-center gap-2.5 flex-wrap p-0 [border:0] [background:none] text-left">
        {lab}
        <div className="qtr-chips mqs-hwq mx-0 mt-0.5 mb-0 gap-1.5">
          {W.map((w: any, iK: number) => (
            <button
              key={iK}
              className="qtr-chip"
              data-a="mqhwgo"
              data-id={e.id}
              data-t={w[0]}
              title="Dạng yếu nhất. Bấm là giao luôn, hạn 3 ngày; muốn đổi số câu, hạn thì bấm Sửa sau khi giao"
            >
              <Html h={Qt.IC.plus} />
              {chuoi` Giao ${Math.min(10, Qt.mqTypeAvail(w[0]) || 10)} câu ${nm(w[0])} `}
              <small>{chuoi`${Math.round((w[1] / w[2]) * 100)}%`}</small>
            </button>
          ))}
          <button className="qtr-btn ghost sm" data-a="mqhw" data-id={e.id} data-t="">
            {W.length ? (
              <>Dạng khác</>
            ) : (
              <>
                <Html h={Qt.IC.plus} />
                {' Giao bài luyện'}
              </>
            )}
          </button>
        </div>
      </div>
    );
  }
  const sv = e.hw && !D.hwEdit && e.hw.t === h.t && +e.hw.n === +h.n && (e.hw.due || '') === (h.due || '') && (e.hw.msg || '') === (h.msg || '');
  if (sv)
    return (
      <div className="qtr-f mqs-hw mqs-hwr flex flex-row items-center gap-2.5 flex-wrap p-0 [border:0] [background:none] text-left">
        {lab}
        <div className="mqs-hwdone flex items-center gap-2.5 flex-wrap [&>svg]:text-grn [&>svg]:flex-none [&>span]:flex-[1_1_0] [&>span]:min-w-35">
          {A.icon && A.icon.check ? <Html h={A.icon.check(18)} /> : null}
          <span>
            <b>{chuoi`Đã giao ${+h.n} câu ${nm(h.t)}`}</b>
            {h.due ? chuoi` · hạn ${dm(h.due)}` : ''}
            {h.msg ? (
              <>
                <br />
                <small className="qtr-mute">{chuoi`“${h.msg}”`}</small>
              </>
            ) : null}
          </span>
          <button className="qtr-btn ghost sm" data-a="mqhwedit" data-id={e.id}>
            Sửa
          </button>
          <button className="qtr-btn ghost sm danger" data-a="mqhwx" data-id={e.id}>
            Bỏ
          </button>
        </div>
      </div>
    );
  const av = Qt.mqTypeAvail(h.t);
  return (
    <div className="qtr-f mqs-hw">
      {lab}
      <div className="mqs-hw-g grid grid-cols-[1.4fr_.6fr_1fr] gap-2 max-640:grid-cols-[1fr_1fr] [&_label]:flex [&_label]:flex-col [&_label]:gap-0.75 max-640:[&_label:first-child]:col-span-full">
        <label>
          <small>Dạng câu</small>
          <Chon className="qtr-in" data-mqhw="t" data-id={e.id}>
            {T.map((t: any, iK: number) => (
              <Muc key={iK} value={t} selected={!!(t === h.t)}>{chuoi`${Qt.MQT()[t].name} (${Qt.MQT()[t].skill === 'listening' ? 'Nghe' : 'Đọc'})`}</Muc>
            ))}
          </Chon>
        </label>
        <label>
          <small>{chuoi`Số câu${av ? chuoi` (kho có ${av})` : ''}`}</small>
          <O className="qtr-in" type="number" min="1" max="30" data-mqhw="n" data-id={e.id} value={+h.n || 10} />
        </label>
        <label>
          <small>Hạn làm</small>
          <O className="qtr-in" type="date" data-mqhw="due" data-id={e.id} value={h.due || ''} />
        </label>
      </div>
      <O
        className="qtr-in"
        data-mqhw="msg"
        data-id={e.id}
        maxLength={300}
        value={h.msg || ''}
        placeholder="Lời dặn kèm bài (không bắt buộc), vd. Nghe hết lượt nói thứ hai rồi mới chọn"
      />
      {av && +h.n > av ? <p className="qtr-mute">{chuoi`Kho câu dạng này có ${av} câu, học viên sẽ làm đủ ${av} câu (câu chưa làm trước).`}</p> : null}
      <div className="qtr-ra" style={css('justify-content:flex-start')}>
        <button className="qtr-btn pri sm" data-a="mqhwgo" data-id={e.id}>
          {e.hw ? 'Lưu bài đã sửa' : 'Giao bài'}
        </button>
        <button className="qtr-btn ghost sm" data-a="mqhwx" data-id={e.id}>
          {e.hw ? 'Bỏ bài luyện' : 'Thôi'}
        </button>
      </div>
    </div>
  );
}

export function mqQBox(e?: any) {
  const qh = A.mq.qHTML(e.text),
    q = <Html h={qh} />,
    real = qh.indexOf('mq-noq') < 0,
    ch = A.mq.ctxHTML(e.ctx, 'qtr'),
    ctx = ch ? <Html h={ch} /> : null,
    fh = Qt.mqFiles(e.files),
    fl = fh ? <Html h={fh} /> : null;
  const sk =
    e.skill && e.skill !== A.mq.tx('skillAny') && e.skill !== 'Câu hỏi' ? (
      <>
        <span className="tag">{e.skill}</span>{' '}
      </>
    ) : null;
  if (!real && !ctx && !fl)
    return (
      <p className="mqs-noq mx-0 mt-0 mb-3 text-13 text-mute">
        {sk}
        {q}
      </p>
    );
  return (
    <div className="mqs-qbox bg-[color:var(--bg,#f8fafc)] border border-line rounded-12 px-3 py-2.5 leading-[1.5] mb-2.5 text-14">
      {sk}
      {q}
      {fl}
      {ctx}
    </div>
  );
}

export function mqStudent(e?: any, label?: any, mode?: any, head?: any) {
  const C = A.mq.cfg(),
    P = e.prof || null,
    prev = A.mq.turnsOf(e).filter((t?: any) => ['done', 'skip'].includes(t.status)),
    asks = A.mq.asksOf(e),
    D = Qt.mqDraft(e);
  const RL = C.rateLabels || [],
    TG = C.noteTags || [];
  const X = A.mq.tx;
  const prof = P ? (
    (() => {
      const pg = Math.max(0, Math.min(100, +P.prog || 0));
      const m = P.muc,
        muc =
          m && m.ex ? (
            <div className="mqp-goal flex flex-col gap-0.5 mb-3 text-16">
              <b>{m.g ? X('pGoal', { s: m.ex + ' ' + m.g }) : X('pGoal0', { s: m.ex })}</b>
              <small>
                {[
                  m.d
                    ? X('pExam', {
                        d: m.d.slice(8, 10) + '/' + m.d.slice(5, 7),
                        n: Math.max(0, Math.round((Date.parse(m.d) - Date.parse(A.mq.vday())) / 864e5)),
                      })
                    : X('pExam0'),
                  m.sp ? X('pPace', { s: String(m.sp).toLowerCase() }) : '',
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </small>
            </div>
          ) : null;
      const crs = P.course ? (
        <div className="mqp-crs flex flex-col gap-1.25 mb-2.5">
          <div className="flex justify-between items-baseline gap-2 text-14 [&_span]:text-13 [&_span]:text-mute [&_span]:[font-variant-numeric:tabular-nums]">
            <b>{P.course}</b>
            {pg ? <span>{chuoi`${pg}%`}</span> : null}
          </div>
          {pg ? (
            <span className="mqw-bar h-1.75 rounded-full bg-soft2 overflow-hidden [&_i]:block [&_i]:h-full [&_i]:rounded-full" aria-hidden="true">
              <i style={css(chuoi`width:${pg}%`)} />
            </span>
          ) : null}
          <small>{P.last ? X('pLast', { s: P.last }) : X('pNoLesson')}</small>
        </div>
      ) : (
        <p className="qtr-mute mx-0 mt-0 mb-2.5 text-13">{X('pNoCourse')}</p>
      );
      const oddsOn = P.odds || P.vs !== 0;
      const tile = (l?: any, v?: any) => (
        <div>
          <small>{l}</small>
          <b>{v}</b>
        </div>
      );
      const tiles = (
        <div className={chuoi`mqp-tiles grid grid-cols-[1fr_1fr] gap-2 mb-3${oddsOn ? '' : ' one'}`}>
          {oddsOn ? tile(X('pOdds'), P.odds ? P.odds : <span className="qtr-mute">{P.ow ? X('pOddsWait', { n: P.ow }) : X('pOddsNone')}</span>) : null}
          {tile(X('pStreak'), P.streak ? X('pStreakN', { n: +P.streak }) : <span className="qtr-mute">{X('pStreak0')}</span>)}
        </div>
      );
      const T = P.tests || [],
        f1 = (v?: any) => (Number.isFinite(+v) ? (+v).toFixed(1) : String(v));
      const tests = T.length ? (
        <ul className="mqp-tests [list-style:none] mx-0 mt-0 mb-2 p-0 flex flex-col">
          {T.map((t: any, iK: number) => {
            const x = Qt.mqTestLabel(t),
              dd = t.d ? String(t.d).slice(8, 10) + '/' + String(t.d).slice(5, 7) : '';
            return (
              <li key={iK}>
                <span className="font-semibold min-w-13 whitespace-nowrap">{x.k}</span>
                <span className="text-mute text-[12.5px] whitespace-nowrap overflow-hidden text-ellipsis" title={t.n || ''}>
                  {x.n}
                  {dd ? chuoi` · ${dd}` : ''}
                </span>
                <span className="mqp-sc whitespace-nowrap">
                  <b>{f1(t.s)}</b>
                  <small>/10</small>
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="qtr-mute mx-0 mt-0 mb-2.5 text-13">{X('pNoTests')}</p>
      );
      return (
        <>
          {muc}
          {crs}
          {tiles}
          <h4 className="mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5">{X('pTests')}</h4>
          {tests}
        </>
      );
    })()
  ) : (
    <p className="qtr-mute mx-0 mt-0 mb-2.5 text-13">{X('pOld')}</p>
  );
  const prevH = prev.length ? (
    <>
      <ul className="mqs-prev mx-0 mt-1.5 mb-0 pl-4.5 flex flex-col gap-2 text-14 leading-[1.45]">
        {prev.slice(0, 3).map((t: any, iK: number) => {
          const qh = A.mq.qHTML(t.text, 90),
            q = <Html h={qh} />,
            real = qh.indexOf('mq-noq') < 0;
          return (
            <li key={iK}>
              <span className="qtr-mute">{Qt.mqTime(t.endAt || t.at)}</span>
              {t.rate ? (
                <>
                  {' '}
                  <span className="text-amb tracking-[1px]" title={RL[t.rate - 1] || ''}>
                    {Qt.mqStars(t.rate)}
                  </span>
                </>
              ) : null}
              {(t.tags || []).map((g: any, iK: number) => (
                <Fragment key={iK}>
                  {' '}
                  <span className="tag">{g}</span>
                </Fragment>
              ))}
              {real ? (
                <>
                  <br />
                  {q}
                </>
              ) : null}
              {t.note ? (
                <>
                  <br />
                  <b>Ghi chú:</b> {t.note}
                </>
              ) : null}
              {t.tip ? (
                <>
                  <br />
                  <b>Đã dặn:</b> {t.tip}
                </>
              ) : null}
              {!real && !t.note && !t.tip && !t.rate ? (
                <>
                  {' '}
                  <span className="qtr-mute">· chưa ghi chú</span>
                </>
              ) : null}
            </li>
          );
        })}
      </ul>
      {prev.length > 3 ? <p className="qtr-mute mx-0 mt-2 mb-0 text-12">{chuoi`Và ${prev.length - 3} lượt trước nữa.`}</p> : null}
    </>
  ) : (
    <p className="qtr-mute">{A.mq.tx('pFirst')}</p>
  );
  const asksH = asks.length ? (
    <p className="qtr-mute">
      {chuoi`${asks.length} tin nhắn hỏi Mentor, gần nhất: “${String(asks[0].text || '').slice(0, 100)}”`}
      {asks[0].status === 'new' ? (
        <>
          {' '}
          <span className="tag er-t-amb">chờ trả lời</span>
        </>
      ) : null}
    </p>
  ) : null;
  const nt = Qt.mqNTab === 'tip' ? 'tip' : 'note';
  const form = (
    <div className="mqs-note [border-top:1px_solid_var(--line)] pt-1 flex flex-col gap-2.5" data-mqnid={e.id}>
      <div className="mqs-nh flex items-center justify-between gap-2.5">
        <h4>Ghi chú lượt</h4>
        {mqSaveBtn(e, D)}
      </div>
      <div className="mqs-nrow flex items-start gap-3 max-640:flex-col max-640:gap-1.5">
        <span className="mqs-nl flex-none w-24 text-13 font-semibold text-mute pt-1.25 max-640:w-auto max-640:p-0">Mức hiểu bài</span>
        <div className="seg mqs-seg flex-wrap [border:0] max-640:grid max-640:grid-cols-[repeat(5,1fr)] max-640:w-full max-640:gap-1" role="group" aria-label="Mức hiểu bài">
          {[1, 2, 3, 4, 5].map((n: any, iK: number) => (
            <button key={iK} type="button" data-a="mqnrate" data-id={e.id} data-n={n} aria-pressed={D.rate === n} title={RL[n - 1] || ''}>
              {RL[n - 1] || String(n)}
            </button>
          ))}
        </div>
      </div>
      {TG.length ? (
        <div className="mqs-nrow flex items-start gap-3 max-640:flex-col max-640:gap-1.5">
          <span className="mqs-nl flex-none w-24 text-13 font-semibold text-mute pt-1.25 max-640:w-auto max-640:p-0">Nhãn</span>
          <div className="qtr-chips" role="group" aria-label="Nhãn">
            {TG.map((g: any, iK: number) => (
              <button key={iK} className="qtr-chip sm" data-a="mqntag" data-id={e.id} data-tag={g} aria-pressed={D.tags.includes(g)}>
                {g}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <div className="mqs-comp border border-line rounded-12 overflow-hidden">
        <div className="mqs-ctabs flex [border-bottom:1px_solid_var(--line)] bg-soft2" role="tablist">
          {[
            ['note', 'Ghi chú riêng', 'chỉ Mentor thấy'],
            ['tip', 'Lời dặn học viên', 'hiện trong app'],
          ].map((x: any, iK: number) => (
            <button key={iK} role="tab" data-a="mqntab" data-t={x[0]} aria-selected={nt === x[0]}>
              {x[1]}
              {D[x[0]] && nt !== x[0] ? (
                <>
                  {' '}
                  <i className="inline-block w-1.75 h-1.75 rounded-[50%] bg-red align-middle ml-1" aria-label="đã có nội dung" />
                </>
              ) : null}
              <small>{x[2]}</small>
            </button>
          ))}
        </div>
        <OVan
          className="qtr-in"
          rows={3}
          data-mqn={nt}
          data-id={e.id}
          aria-label={nt === 'note' ? 'Ghi chú riêng' : 'Lời dặn gửi học viên'}
          placeholder={nt === 'note' ? 'Bạn ấy hỏi gì, đã hướng dẫn gì, cần theo dõi gì' : 'Ví dụ: luyện 2 bài Part 3 mỗi ngày, ghi từ khóa'}
          value={D[nt]}
        />
        {nt === 'tip' && (C.noteTpl || []).length ? (
          <div className="mqs-cfoot px-2.5 py-1.5 [border-top:1px_solid_var(--line)]">
            <Chon className="qtr-in mqs-pick mt-1.5 max-w-full" data-mqntpl="" data-id={e.id} aria-label="Chèn mẫu lời dặn">
              <Muc value="">Chèn mẫu lời dặn…</Muc>
              {C.noteTpl.map((t: any, i: any) => (
                <Muc key={i} value={i}>
                  {String(t).slice(0, 90)}
                </Muc>
              ))}
            </Chon>
          </div>
        ) : null}
      </div>
      <div className="mqs-send flex [border-top:1px_solid_var(--line)] pt-3 flex-row flex-wrap items-center gap-y-2.5 gap-x-4">
        <span className="mqs-nl flex-none w-24 text-13 font-semibold text-mute pt-1.25 max-640:w-auto max-640:p-0">Gửi kèm cho học viên</span>
        {mqHwForm(e, D)}
        {D.docs.map((z: any, i: any) => (
          <div key={i} className="qtr-ra mqs-doc flex-nowrap mb-1.5">
            <O className="qtr-in" data-mqn="doc-t" data-i={i} data-id={e.id} value={z.t} placeholder="Tên tài liệu" aria-label="Tên tài liệu" />
            <O className="qtr-in" data-mqn="doc-u" data-i={i} data-id={e.id} value={z.u} placeholder="https://…" aria-label="Link tài liệu" />
            <button className="qtr-ib danger" data-a="mqndocrm" data-id={e.id} data-i={i} aria-label="Bỏ tài liệu">
              <Html h={Qt.IC.trash} />
            </button>
          </div>
        ))}
        <div className="qtr-ra mqs-sacts justify-start items-center">
          {(C.docLib || []).length ? (
            <Chon className="qtr-in mqs-pick mt-1.5 max-w-full" data-mqnlib="" data-id={e.id} aria-label="Gửi tài liệu">
              <Muc value="">{chuoi`${Qt.IC.plus ? '+ ' : ''}Gửi tài liệu…`}</Muc>
              {C.docLib.map((z: any, i: any) => (
                <Muc key={i} value={i}>
                  {z.t || z.u}
                </Muc>
              ))}
              <Muc value="link">Dán link khác…</Muc>
            </Chon>
          ) : (
            <button className="qtr-btn ghost sm" data-a="mqndoc" data-id={e.id}>
              <Html h={Qt.IC.plus} />
              {' Gửi tài liệu (link)'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
  if (mode === 'form') return form;
  return (
    <>
      {head || (
        <h3>
          {label ? (
            <>
              <span className="qtr-mute">{chuoi`${label}:`}</span>{' '}
            </>
          ) : null}
          {e.name}
          {e.status === 'in' ? (
            Qt.mqCurId === e.id && Qt.mqCurSt === 'left' ? (
              <>
                {' '}
                <span className="tag">{A.mq.tx('hLeftS')}</span>
              </>
            ) : (
              <>
                {' '}
                <span className="tag er-t-grn">Trong phòng</span>
              </>
            )
          ) : e.status === 'call' ? (
            Qt.mqCurId === e.id && Qt.mqCurSt === 'conn' ? (
              <>
                {' '}
                <span className="tag er-t-amb">{A.mq.tx('hConnB')}</span>
              </>
            ) : (
              <>
                {' '}
                <span className="tag er-t-amb">Đang gọi</span>
              </>
            )
          ) : null}
        </h3>
      )}
      {mqQBox(e)}
      <section className="mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0">{prof}</section>
      <section className="mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0">
        <h4 className="mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5">{A.mq.tx('pTypes')}</h4>
        {mqTypesHTML(P || {})}
      </section>
      {prev.length ? (
        <details className="mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0 mqp-more [&>summary]:cursor-pointer [&>summary]:[list-style:none] [&>summary]:m-0 [&:not([open])>summary]:mb-0" open>
          <summary className="mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5">
            {A.mq.tx('pPrev')} <small>{prev.length}</small>
            <Html h={Qt.IC.chev} />
          </summary>
          {prevH}
          {asksH}
        </details>
      ) : (
        <section className="mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0">
          <h4 className="mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5">{A.mq.tx('pPrev')}</h4>
          {prevH}
          {asksH}
        </section>
      )}
      {mode === 'info' ? null : form}
    </>
  );
}

export function mentorQ() {
  if (!A.mq) return <p>Thiếu src/js/mentorq.js</p>;
  if (!Qt.PORTAL) return mqWatch();
  if (A.mq.api()) {
    A.mq.poll();
    Qt.mqCfgSync();
  }
  const d = A.mq.read(false),
    C = A.mq.cfg(),
    S = A.mq.nowSlot(),
    N = A.mq.nextSlot(),
    T = A.mq.turnMs(),
    now = Date.now();
  const wait = d.list.filter((e?: any) => e.status === 'wait').sort((a?: any, b?: any) => a.at - b.at),
    asks = d.asks.slice().reverse(),
    nNew = asks.filter((a?: any) => a.status === 'new').length;
  const PW = A.pager('mq-wait', wait, { admin: true });
  const PA = A.pager(
    'mq-asks',
    asks.filter((a?: any) => Qt.mqAsk === 'all' || a.status === Qt.mqAsk),
    { admin: true, key: Qt.mqAsk },
  );
  Qt.mqSig = Qt.mqSigNow();
  if (A.mq.hb() && Qt.mqSeenW) {
    const nw = wait.filter((e?: any) => !Qt.mqSeenW.includes(e.id));
    if (nw.length) {
      const t = A.mq.tx('sayNew', { name: nw.map((e?: any) => e.name).join(', ') });
      Qt.mqNewT = t;
      Qt.mqNewIds = nw.map((e?: any) => e.id);
      setTimeout(() => Qt.mqAlert(t, { tag: 'new' }), 0);
    }
  }
  if (A.mq.hb() && Qt.mqSeenW) {
    const gone = d.list.filter((e?: any) => Qt.mqSeenW.includes(e.id) && e.status === 'left' && e.endWhy === 'self');
    if (gone.length) {
      const t = A.mq.tx('sayLeftQ', { name: gone.map((e?: any) => e.name).join(', ') });
      setTimeout(() => {
        if (Qt.mqNewT && Qt.mqNewIds.every((id?: any) => gone.some((g?: any) => g.id === id)) && A.toastClose) {
          A.toastClose('mq-new-' + Qt.mqNewT);
          Qt.mqNewT = '';
        }
        A.toast(t, { type: 'info', key: 'mq-leftq' });
      }, 0);
    }
  }
  Qt.mqSeenW = wait.map((e?: any) => e.id);
  if (!Qt.PORTAL && A.mq.api() && A.mq.srv() === 'ok') Qt.teamLoad();
  const host = mqHostBlock(d);
  if (Qt.PORTAL) Qt.mpLoad();
  const iss = !Qt.PORTAL ? Qt.TEAMISS.filter((x?: any) => x.st !== 'done').length : 0;
  return (
    <div className={chuoi`mq-all${Qt.mqMsg() ? chuoi` msg${A.mq.hb() ? ' duty' : ''}` : ''}`}>
      {/* Đang trực: tên trang đã có ở thanh trên cùng, nhường chỗ cho Phòng Mentor */}
      <div className={chuoi`qtr-ph mb-1${A.mq.hb() && !Qt.mqMsg() ? ' vh' : ''}`}>
        <div>
          <h1>{Qt.mqMsg() ? 'Tin nhắn hỏi' : 'Điều hành buổi'}</h1>
          {Qt.mqMsg() ? <p className="qtr-mute">Câu hỏi học viên nhắn. Bạn trả lời xong, học viên thấy ngay trong app.</p> : null}
        </div>
      </div>
      {/* Đang trực thì Phòng Mentor đứng đầu, báo mất kết nối nằm dưới (thanh điều khiển cũng báo) */}
      {!Qt.PORTAL ? mqServer() : A.mq.hb() ? null : mpConn()}
      {iss ? (
        <section className="qtr-card mqh-held" role="status">
          <p>
            <b>{chuoi`${iss} sự cố Mentor báo chưa xử lý.`}</b> <a href={Qt.secHref('mtiss')}>Xem ở Sự cố Mentor báo</a>
          </p>
        </section>
      ) : null}
      <div className="mqh-wrap">{host}</div>
      {Qt.PORTAL && A.mq.hb() ? mpConn() : null}
      <div className="mq-askg">
        <h2 className="qtr-h2 text-18 mx-0 mt-5.5 mb-2.5 mq-asks-h scroll-mt-6">Tin nhắn hỏi Mentor</h2>
        <div className="qtr-chips" role="group" aria-label="Lọc câu hỏi">
          {[
            ['new', 'Chờ trả lời', nNew],
            ['ans', 'Đã trả lời', asks.filter((a?: any) => a.status === 'ans').length],
            ['all', 'Tất cả', asks.length],
          ].map((x: any, iK: number) => (
            <button key={iK} className="qtr-chip" data-a="mqaf" data-f={x[0]} aria-pressed={Qt.mqAsk === x[0]}>
              {x[1]} <small>{x[2]}</small>
            </button>
          ))}
        </div>
        <section className="qtr-card flush" data-pgl="mq-asks">
          <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
            <table className="qtr-tbl" data-tour-at="mq-asks">
              <thead>
                <tr>
                  <th>Gửi lúc</th>
                  <th>Học viên</th>
                  <th>Câu hỏi</th>
                  <th>Trả lời</th>
                </tr>
              </thead>
              <tbody>
                {rong(
                  PA.rows.map((a: any, iK: number) => (
                    <tr key={a.id}>
                      <td className="qtr-nowrap">
                        {Qt.mqTime(a.at)}
                        {a.from === 'queue' ? (
                          <>
                            <br />
                            <span className="qtr-mute">từ hàng chờ khi hết ca</span>
                          </>
                        ) : a.from === 'lesson' ? (
                          <>
                            <br />
                            <span className="qtr-mute">từ nút Hỏi Mentor trong bài</span>
                          </>
                        ) : a.from === 'note' ? (
                          <>
                            <br />
                            <span className="qtr-mute">từ sổ hỏi giáo viên cũ</span>
                          </>
                        ) : null}
                        {a.trial ? (
                          <>
                            <br />
                            <span className="tag">hỏi thử miễn phí</span>
                          </>
                        ) : null}
                      </td>
                      <td>
                        <b>{a.name}</b>
                      </td>
                      <td>
                        <span className="tag">{a.skill || ''}</span> <Html h={A.mq.qHTML(a.text)} />
                        <Html h={Qt.mqFiles(a.files)} />
                        <Html h={A.mq.ctxHTML(a.ctx, 'qtr')} />
                        <Html h={A.mq.threadHTML(a, true)} />
                        {a.status === 'off' ? (
                          <>
                            <br />
                            <span className="tag">Học viên đã rút lại</span>
                          </>
                        ) : null}
                      </td>
                      <td className="w-[42%] min-w-[min(380px,72vw)] [&_textarea]:min-h-30 [&_textarea]:resize-y [&_textarea]:[field-sizing:content] [&_textarea]:max-h-[420px]">
                        <OVan
                          className="qtr-in"
                          rows={5}
                          data-mqans={a.id}
                          aria-label={chuoi`Câu trả lời cho ${a.name}`}
                          placeholder="Gõ câu trả lời, học viên thấy ngay trong app"
                          disabled={!!(a.status === 'off')}
                          value={Qt.mqAnsGet(a)}
                        />
                        {Qt.mqDkOk['a:' + a.id] ? <small className="qtr-hint">{A.mq.tx('mpDraft')}</small> : null}
                        <div className="qtr-ra" style={css('justify-content:space-between;margin-top:6px')}>
                          <span className="qtr-mute">
                            {A.mq.cur(a).ansAt
                              ? 'Đã trả lời ' + Qt.mqTime(A.mq.cur(a).ansAt) + (A.mq.cur(a).ansBy ? ' · ' + A.mq.cur(a).ansBy : '')
                              : a.more && a.more.length
                                ? 'Trả lời câu hỏi thêm'
                                : ''}
                          </span>
                          {a.status === 'off' ? null : (
                            <button className="qtr-btn pri sm" data-a="mqans" data-id={a.id}>
                              {A.mq.cur(a).answer ? 'Sửa trả lời' : 'Gửi trả lời'}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )),
                ) || (
                  <tr>
                    <td colSpan={4} className="qtr-empty">
                      {Qt.mqAsk === 'new' ? 'Không có câu hỏi nào chờ trả lời.' : 'Chưa có câu hỏi nào.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <Html h={PA.html} />
        </section>
      </div>
      <h2 className="qtr-h2 text-18 mx-0 mt-5.5 mb-2.5">{A.mq.hb() ? 'Mời hoặc bỏ từng người đang chờ' : chuoi`Hàng chờ (${wait.length})`}</h2>
      <section className="qtr-card flush" data-pgl="mq-wait">
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl" data-tour-at="mq-wait">
            <thead>
              <tr>
                <th>Thứ tự</th>
                <th>Học viên</th>
                <th>Câu hỏi</th>
                <th>Phòng chọn</th>
                <th>Đã chờ</th>
                <th className="act">
                  <span className="vh">Thao tác</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rong(
                PW.rows.map((e: any, i: any) => (
                  <tr key={i}>
                    <td>
                      <b>{PW.page * A.pagerPer(true) + i + 1}</b>
                    </td>
                    <td>
                      <b>{e.name}</b>
                      {e.me ? (
                        <>
                          {' '}
                          <span className="tag">trên máy này</span>
                        </>
                      ) : null}
                      <br />
                      <span className="qtr-mute">{chuoi`xếp lúc ${A.mq.hm(e.at)}`}</span>
                    </td>
                    <td>
                      <span className="tag">{e.skill}</span> <Html h={A.mq.qHTML(e.text)} />
                      <Html h={Qt.mqFiles(e.files)} />
                      <Html h={A.mq.ctxHTML(e.ctx, 'qtr')} />
                    </td>
                    <td>
                      {e.want ? A.mq.roomName(A.mq.rooms().find((r?: any) => r.id === e.want)) : <span className="qtr-mute">Mentor nào rảnh trước</span>}
                      {e.moved ? (
                        <>
                          <br />
                          <span className="qtr-mute">đã đổi phòng</span>
                        </>
                      ) : null}
                    </td>
                    <td className="qtr-nowrap">{chuoi`${Math.floor((now - e.at) / 6e4)} phút`}</td>
                    <td className="act">
                      <div className="qtr-ra">
                        {A.mq
                          .rooms()
                          .filter(
                            (r?: any) => A.mq.roomOpen(r) && A.mq.fits(e, r) && !d.list.some((x?: any) => x.room === r.id && ['in', 'call'].includes(x.status)),
                          )
                          .filter((r?: any) => Qt.canRoomP(r.id))
                          .map((r: any, iK: number) => (
                            <button
                              key={iK}
                              className="qtr-btn ghost sm"
                              data-a="mqto"
                              data-id={e.id}
                              data-room={r.id}
                              {...(A.mq.api() && r.id === Qt.mqHostRoom && !(Qt.mqZ.st === 'on' && Qt.mqZ.ok)
                                ? { disabled: true, title: 'Phòng Mentor mở xong rồi mới mời được' }
                                : {})}
                            >{chuoi`Mời vào ${A.mq.roomName(r)}`}</button>
                          ))}
                        <button className="qtr-ib danger" data-a="mqrm" data-id={e.id} aria-label="Bỏ khỏi hàng chờ">
                          <Html h={Qt.IC.trash} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )),
              ) || (
                <tr>
                  <td colSpan={6} className="qtr-empty">
                    {S ? 'Chưa có ai chờ.' : 'Chưa có Mentor trực nên hàng chờ đang đóng. Bấm Vào trực để mở hàng chờ.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Html h={PW.html} />
      </section>
      {mqTurns(d)}
    </div>
  );
}
