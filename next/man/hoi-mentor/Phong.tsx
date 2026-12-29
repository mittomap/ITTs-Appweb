import { A } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { C, chuCai, dangNghi, dienThoai, mmss, phongCua, Q, soPhong, T, tenPhongChon, useMoiGiay } from './chung';
import type { DuLieu, Luot, Phong } from './kieu';
import type { MayMentor } from './may';

/* Khối phòng Mentor: lúc này có phòng nào mở, chờ bao lâu. Học viên chỉ cần biết lúc này có phòng nào mở không: không ghi ca trực, giờ trực, lịch mở lại */
const Nhan = ({ mau, dongHo, chu }: { mau: string; dongHo?: boolean; chu: string }) => (
  <span className={'tag ' + mau}>
    {dongHo ? (
      <>
        <Icon ve="clock" s={14} />{' '}
      </>
    ) : null}
    {T(chu)}
  </span>
);
export function DongTrangThai() {
  const S = Q.nowSlot();
  if (C().on === false)
    return (
      <>
        <Nhan mau="t-gray" chu="stPaused" />
        <span className="muted">{T('stPausedText')}</span>
      </>
    );
  /* Đã xếp hàng hoặc đang gặp Mentor: chỉ giữ nhãn, thẻ bên dưới đã nói rõ trạng thái của mình */
  const e = Q.mine(Q.read(false));
  if (S && e && ['wait', 'call', 'in'].includes(e.status)) {
    if (e.status === 'wait' && Q.fixing(e)) return <Nhan mau="t-amb" dongHo chu="stFix" />;
    return dangNghi(e.status === 'wait' ? e.want : '-') ? <Nhan mau="t-amb" dongHo chu="stBreak" /> : <Nhan mau="t-grn mq-pulse" chu="stOn" />;
  }
  if (S && dangNghi())
    return (
      <>
        <Nhan mau="t-amb" dongHo chu="stBreak" />
        <span className="muted">{T('stBreakS')}</span>
      </>
    );
  const R = Q.right();
  if (S)
    return (
      <>
        <Nhan mau="t-grn mq-pulse" chu="stOn" />
        {Q.late('') || !R.ok ? null : <span className="muted">{T('stLive')}</span>}
      </>
    );
  return (
    <>
      <Nhan mau="t-amb" dongHo chu="stOff" />
      <span className="muted">{R.text || Q.freeLeft() > 0 ? T('stReopen') : R.ok ? T('stNone') : ''}</span>
    </>
  );
}

/* Phòng mình chọn vừa hết ca, còn phòng khác đang mở: vẫn giữ chỗ; bấm là chuyển hẳn sang phòng đó, hoặc nhắn câu hỏi thay vì chờ */
function PhongDong({ m, e }: { m: MayMentor; e: Luot }) {
  const mo = Q.rooms().filter(Q.roomOpen);
  if (!mo.length) return null;
  return (
    <>
      <div className="mq-warn" role="status">
        <Icon ve="clock" s={16} /> <span>{T('wShut', { room: tenPhongChon(e.want) })}</span>
      </div>
      <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
        {mo.map((r) => (
          <button type="button" className="btn b-r btn-sm" data-mqa="shutgo" data-room={r.id} key={r.id} onClick={() => m.chuyenPhong(e, r.id, 'tShutGo')}>
            {T('bShutGo', { room: Q.roomLabel(r) })}
          </button>
        ))}
        <button type="button" className="btn b-o btn-sm" data-mqa="reask" onClick={() => m.hoiNgay(T('qxBtn'))}>
          {T('qxBtn')}
        </button>
      </div>
    </>
  );
}
/* Đã xếp hàng: số lượt còn trước mình, thời gian dự kiến và lời dặn để nguyên trang, mở tab khác, bật loa */
function DangCho({ m, d, e }: { m: MayMentor; d: DuLieu; e: Luot }) {
  const E = Q.estimate(d, e.id) || { pos: 1, mins: 0 },
    truoc = Math.max(0, (E.pos || 1) - 1),
    suCo = Q.fixing(e);
  return (
    <article className="mq-rc on mq-mywait col-span-full">
      <div className="mq-mw-h flex items-center gap-3">
        <Be mood="hi" s={56} />
        <b>{T('wlTitle')}</b>
      </div>
      {Q.shut(e) ? <PhongDong m={m} e={e} /> : null}
      {suCo ? (
        <div className="mq-warn" role="status">
          <Icon ve="clock" s={16} /> <span>{T('wlFix')}</span>
        </div>
      ) : null}
      <dl className="mq-rc-m grid grid-cols-[1fr_1fr] gap-2 m-0 [&_dt]:text-12 [&_dt]:text-mute [&_dt]:font-semibold">
        <div>
          <dt>{T('wlAhead')}</dt>
          <dd data-mq-ahead="">{truoc ? T('wlAheadV', { n: truoc }) : T('wlAhead0')}</dd>
        </div>
        <div>
          <dt>{T('wlEta')}</dt>
          <dd data-mq-eta="">{suCo ? T('wlEtaFix') : E.mins ? T('wlEtaV', { n: E.mins }) : T(dangNghi(e.want) ? 'rEtaPause' : 'wlEta0')}</dd>
        </div>
      </dl>
      <p className="mq-mw-tip [&_svg]:flex-none [&_svg]:mt-0.5">
        <Icon ve="volume" s={18} />
        <span>{T(dienThoai() ? 'wlTipM' : 'wlTip')}</span>
      </p>
    </article>
  );
}
/* Đang được gọi hoặc đang trong phòng: một dòng gặp ai, phòng nào, còn bao lâu */
function DangGap({ e }: { e: Luot }) {
  const ai = Q.liveBy(e.room)?.by || 'Mentor',
    trong = e.status === 'in';
  return (
    <article className="mq-rc on mq-myin">
      <span className="mq-rc-av relative w-12 h-12 flex-none rounded-[50%] grid place-items-center font-bold text-16 bg-soft text-ink2 live" aria-hidden="true">
        {chuCai(ai)}
      </span>
      <div className="mq-mi-t flex-1 min-w-0 flex flex-col">
        <b>{T(trong ? 'wiTitle' : 'wcTitle')}</b>
        <small>{T('wiWith', { who: ai, room: Q.roomLabel(phongCua(e.room)) })}</small>
      </div>
      {trong ? (
        <div className="mq-mi-left text-right [&_small]:block [&_small]:text-12 [&_small]:text-mute [&_small]:font-semibold">
          <small>{T('wiLeft')}</small>
          <b data-mq-myleft="">{mmss(Q.turnLeft(e))}</b>
        </div>
      ) : (
        <span className="tag t-amb">{T('wcTag')}</span>
      )}
    </article>
  );
}
/* Một phòng: ảnh, chữ cái của Mentor (chấm xanh khi đang trực), trạng thái, chờ dự kiến, số người chọn, nút xếp hàng */
function ThePhong({
  m,
  d,
  r,
  wait,
  mins,
  open,
  nhieu,
  xepDuoc,
}: {
  m: MayMentor;
  d: DuLieu;
  r: Phong;
  wait: number;
  mins: number;
  open: boolean;
  nhieu: boolean;
  xepDuoc: boolean;
}) {
  const x = d.list.find((e) => e.room === r.id && ['in', 'call'].includes(e.status)),
    L = Q.liveBy(r.id),
    nghi = !x && !!L && !!L.pause;
  const [mau, chu] = !open
    ? ['t-gray', T('rLiveTag')]
    : nghi
      ? ['t-amb', T('rPause')]
      : !x
        ? ['t-grn', T('rFree')]
        : x.status === 'call'
          ? ['t-amb', T(x.me ? 'rCallMe' : 'rCall')]
          : ['t-red', x.me ? T('rBusyMe') : T('rBusy', { n: Math.max(1, Math.ceil((x.inAt! + Q.turnMs() - Date.now()) / 6e4)) })];
  return (
    <article className={'mq-rc' + (open ? ' on' : '') + (r.img ? ' has-pic' : '')}>
      {r.img ? <img className={'mq-rc-pic' + (open ? '' : ' off')} src={r.img} alt="" loading="lazy" aria-hidden="true" /> : null}
      <div className="mq-rc-top flex items-center gap-3 min-w-0">
        <span className={'mq-rc-av relative w-12 h-12 flex-none rounded-[50%] grid place-items-center font-bold text-16 bg-soft text-ink2' + (L ? ' live' : '')} aria-hidden="true">
          {L ? chuCai(L.by) : soPhong(r)}
        </span>
        <div className="mq-rc-id flex flex-col min-w-0">
          <b>{L ? L.by : Q.roomLabel(r)}</b>
          {L ? <small>{Q.roomLabel(r)}</small> : open ? <small>{T('rOnline')}</small> : null}
        </div>
      </div>
      <span className={`tag ${mau} mq-rc-st self-start text-12 px-2.5 py-0.75 -mt-1`}>{chu}</span>
      {open ? (
        <>
          <dl className="mq-rc-m grid grid-cols-[1fr_1fr] gap-2 m-0 [&_dt]:text-12 [&_dt]:text-mute [&_dt]:font-semibold">
            <div>
              <dt>{T('rEta')}</dt>
              <dd>{nghi ? T('rEtaPause') : mins ? T('rEtaMin', { n: mins }) : T('rEtaNow')}</dd>
            </div>
            <div>
              <dt>{T('rPickL')}</dt>
              <dd>{wait ? T('rPickV', { n: wait }) : T('rPickV0')}</dd>
            </div>
          </dl>
          {xepDuoc ? (
            <button
              type="button"
              className={`btn btn-sm ${nhieu ? 'b-o' : 'b-r'} mq-rc-go self-stretch justify-center`}
              data-mqwant={nhieu ? r.id : ''}
              data-mqgo="1"
              onClick={() => {
                m.F.want = nhieu ? r.id : '';
                m.xepHang();
                A.rerenderView();
              }}
            >
              <Icon ve="video" s={15} /> {T('rGo')}
            </button>
          ) : null}
        </>
      ) : (
        <p className="muted mq-rc-off text-13 m-0">{T('rClosed')}</p>
      )}
    </article>
  );
}
export function CacPhong({ m }: { m: MayMentor }) {
  useMoiGiay();
  const d = Q.read(false),
    e = Q.mine(d);
  if (e && e.status === 'wait' && !m.sua) return <DangCho m={m} d={d} e={e} />;
  if (e && (e.status === 'in' || e.status === 'call') && e.room) return <DangGap e={e} />;
  const mo = !!Q.nowSlot(),
    cho = d.list.filter((x) => x.status === 'wait'),
    ds = Q.roomStats(d),
    nhieu = ds.length > 1,
    chung = mo ? Q.estimate(d, null, '') : null,
    xepDuoc = mo && !!Q.right().ok && !e && !m.sua && C().on !== false;
  return (
    <>
      {ds.map((x) => (
        <ThePhong key={x.r.id} m={m} d={d} {...x} nhieu={nhieu} xepDuoc={xepDuoc} />
      ))}
      <article className="mq-rc mq-qc justify-center bg-card [border-style:solid]">
        <div className={'flex items-baseline gap-2 [&.off]:items-center [&.off]:gap-2.5 [&_b]:text-36 [&_b]:leading-none [&_span]:text-15 [&_span]:font-semibold [&_span]:text-ink2 max-640:[&_b]:text-30' + (mo ? '' : ' off')}>
          {mo ? (
            <b>{cho.length}</b>
          ) : (
            <i className="grid place-items-center w-10 h-10 rounded-12 bg-soft2 text-mute not-italic flex-none" aria-hidden="true">
              <Icon ve="users" s={22} />
            </i>
          )}
          <span>{T(mo ? 'qLabel' : 'qClosed')}</span>
        </div>
        <p className="text-13 leading-[1.4] m-0 muted">{T('qHint')}</p>
        <ul className="[list-style:none] m-0 p-0 flex flex-col gap-1 text-13 text-mute [&_svg]:[vertical-align:-2px] [&_svg]:mr-1">
          {mo && nhieu ? (
            <li>
              <Icon ve="users" s={15} />{' '}
              {T('qAny', { n: cho.filter((x) => !x.want).length }) + (chung ? ' · ' + (chung.mins ? T('rWait', { n: chung.mins }) : T('wNow')) : '')}
            </li>
          ) : null}
          <li>
            <Icon ve="clock" s={15} /> {T('qTurn', { n: C().turnMins || 5 })}
          </li>
        </ul>
      </article>
    </>
  );
}
