import { Fragment } from 'react';
import { Html } from '../nen/html';
import { pwBox, qtrBusy } from './chung';
import { mqTurns } from './mentor-phong';
import { table } from './o-nhap';
import { A, Chon, chuoi, css, Muc, noi, O, Qt, rong } from './nen';

/* Trang quản trị › Mentor: Đang trực (theo dõi, mời ra), Tài khoản, kết nối máy chủ */
export function mentorTeam() {
  Qt.teamLoad();
  const R = A.mq.rooms().length ? A.mq.rooms() : A.mq.roomsAll ? A.mq.roomsAll() : [],
    L = Qt.TEAM || [],
    open = Qt.TEAMISS.filter((x?: any) => x.st !== 'done');
  const stat = (s?: any) => {
    if (!s) return null;
    let w: any = 0;
    for (let i = 0; i < 30; i++) w += (s.d || {})[Qt.vnDay(Date.now() - i * 864e5)] || 0;
    return (
      <span className="qtr-mute">
        {'30 ngày: '}
        <b>{w}</b>
        {chuoi` lượt · tổng ${s.n || 0} lượt${s.rn ? chuoi` · hiểu bài TB ${Math.round((s.rs / s.rn) * 10) / 10}/5` : ''}`}
      </span>
    );
  };
  const card = (m?: any, i?: any) => (
    <section className={chuoi`qtr-card flex flex-col gap-3 [&.off]:opacity-70${m.on === false ? ' off' : ''}`}>
      <div className="mt-top">
        <span className="mp-av">{Qt.mpInit(m.name)}</span>
        <O className="qtr-in mt-name flex-1 min-w-45 font-semibold" data-mt="name" data-i={i} value={m.name} placeholder="Tên hiển thị, vd. Thầy Danh" aria-label="Tên Mentor" />
        <label className="qtr-sw">
          <O type="checkbox" data-mt="on" data-i={i} checked={!!(m.on !== false)} />
          <i />
          <span>{m.on !== false ? 'Đang dùng' : 'Tạm khóa'}</span>
        </label>
        <button className="qtr-ib danger" data-a="mtdel" data-i={i} aria-label={chuoi`Xóa Mentor ${m.name}`}>
          <Html h={Qt.IC.trash} />
        </button>
      </div>
      <div className="grid grid-cols-[170px_minmax(0,1fr)] gap-2.5 [align-items:start] max-900:grid-cols-[1fr]">
        <span className="text-13 font-semibold text-mute pt-1.5 max-900:pt-0">Mã đăng nhập</span>
        <span>
          {Qt.teamCodes[m.id] ? (
            <span className="tag er-t-amb">mã mới, bấm Lưu để dùng</span>
          ) : m.hasCode ? (
            <span className="tag er-t-grn">Đã có mã</span>
          ) : (
            <span className="tag">Chưa có mã</span>
          )}{' '}
          <button className="qtr-btn ghost sm" data-a="mtcode" data-i={i} data-tour-at={i ? '' : 'mt-code'}>
            {m.hasCode ? 'Tạo mã mới (mã cũ hết dùng)' : 'Tạo mã đăng nhập'}
          </button>
        </span>
      </div>
      <div className="grid grid-cols-[170px_minmax(0,1fr)] gap-2.5 [align-items:start] max-900:grid-cols-[1fr]">
        <span className="text-13 font-semibold text-mute pt-1.5 max-900:pt-0">Câu gọi</span>
        <div className="flex flex-wrap items-center gap-y-2 gap-x-2.5">
          <Chon className="qtr-in w-auto min-w-0 flex-none" data-mt="xung" data-i={i} aria-label="Cách gọi Mentor">
            <Muc value="thầy" selected={!!(m.xung !== 'cô')}>
              Thầy
            </Muc>
            <Muc value="cô" selected={!!(m.xung === 'cô')}>
              Cô
            </Muc>
          </Chon>
          <Chon className="qtr-in w-auto min-w-0 flex-none" data-mt="voice" data-i={i} aria-label="Giọng đọc câu gọi">
            <Muc value="nu" selected={!!(m.voice !== 'nam')}>
              Giọng nữ
            </Muc>
            <Muc value="nam" selected={!!(m.voice === 'nam')}>
              Giọng nam
            </Muc>
          </Chon>
          <button type="button" className="qtr-btn ghost sm" data-a="mtvoice" data-i={i}>
            {A.icon.play ? <Html h={A.icon.play(14)} /> : null}Nghe thử
          </button>
          <span className="qtr-mute">{chuoi`Chuông báo có học viên chờ đọc "Mời ${m.xung === 'cô' ? 'cô' : 'thầy'} chuẩn bị"`}</span>
        </div>
      </div>
      <div className="grid grid-cols-[170px_minmax(0,1fr)] gap-2.5 [align-items:start] max-900:grid-cols-[1fr]">
        <span className="text-13 font-semibold text-mute pt-1.5 max-900:pt-0">Thống kê</span>
        {stat(m.stats) || <span className="qtr-mute">Chưa có lượt nào.</span>}
      </div>
    </section>
  );
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Tài khoản Mentor</h1>
          <p className="qtr-mute">
            Mỗi Mentor đăng nhập Cổng Mentor bằng một mã riêng. Bạn gửi mã kèm link cổng qua Zalo hoặc email, nếu Mentor quên thì tạo mã mới. Kết thúc ca mà
            không còn tin nhắn chờ thì cổng tự đăng xuất. Mentor đang bị tạm khóa sẽ không vào trực được.
          </p>
        </div>
        <div className="qtr-ra">
          <button className="qtr-btn ghost" data-a="mtadd">
            <Html h={Qt.IC.plus} />
            {' Thêm Mentor'}
          </button>
          <button className="qtr-btn pri" data-a="mtsave" disabled={!(Qt.teamDirty || Object.keys(Qt.teamCodes).length)}>
            Lưu thay đổi
          </button>
        </div>
      </div>
      {Qt.teamLive() ? null : (
        <section className="qtr-card">
          <p className="qtr-mute">
            <b>{A.mq.api() && A.mq.srv() === 'ok' ? 'Chưa nhập mật khẩu máy chủ:' : 'Bản demo:'}</b>{' '}
            {A.mq.api() && A.mq.srv() === 'ok' ? (
              <>
                {'nhập mật khẩu máy chủ ở ô máy chủ thẻ '}
                <a href={Qt.secHref('mentorq')}>Đang trực</a>
                {' để lưu danh sách Mentor lên máy chủ.'}
              </>
            ) : (
              <>chưa nối máy chủ nên danh sách chỉ lưu trên máy này để thử. Mã tạo ở bản demo không đăng nhập được Cổng Mentor thật.</>
            )}
          </p>
        </section>
      )}
      {open.length ? (
        <a className="qtr-card qtr-link" href={Qt.secHref('mtiss')}>
          <div>
            <h3>{chuoi`${open.length} sự cố Mentor báo chưa xử lý`}</h3>
            <p className="qtr-mute">Xem và xử lý ở Việc cần xử lý › Sự cố Mentor báo.</p>
          </div>
          <Html h={Qt.IC.chev} />
        </a>
      ) : null}
      <div className="mt-list" data-tour-at="mt-list">
        {rong(L.map((x: any, iK: number) => <Fragment key={iK}>{card(x, iK)}</Fragment>)) || (
          <section className="qtr-card">
            <p className="qtr-mute">{Qt.TEAM ? 'Chưa có Mentor nào. Bấm Thêm Mentor, nhập tên, tạo mã đăng nhập rồi Lưu.' : 'Đang tải danh sách Mentor…'}</p>
          </section>
        )}
      </div>
      <section className="qtr-card mt-link" data-tour-at="mt-link">
        <div>
          <b>Link Cổng Mentor</b>
          <br />
          <span className="qtr-mute mono">{Qt.portalUrl()}</span>
        </div>
        <div className="qtr-ra">
          <button className="qtr-btn ghost sm" data-a="mtcopy" data-v={Qt.portalUrl()}>
            <Html h={Qt.IC.copy} />
            {' Chép link'}
          </button>
          <a className="qtr-btn ghost sm" href={Qt.APP_URL ? Qt.portalUrl() : 'mentor.html'} target="_blank" rel="noopener">
            <Html h={Qt.IC.ext} />
            {' Mở thử cổng'}
          </a>
        </div>
      </section>
      {teamDemoCard(L)}
    </>
  );
}

export function teamDemoCard(L?: any) {
  const act = L.filter((m?: any) => m.on !== false && String(m.name || '').trim()),
    D = Qt.TEAMDEMO,
    sel = D.id ? act.find((m?: any) => m.id === D.id) : act[0],
    lost = D.id && !sel && Qt.TEAM;
  return (
    <section className="qtr-card mt-demo" data-tour-at="mt-demo">
      <div className="mt-top">
        <b className="text-15 flex-1">Mã dùng thử</b>
        <label className="qtr-sw">
          <O type="checkbox" data-mtd="on" checked={!!D.tok} />
          <i />
          <span>{D.tok ? 'Đang bật' : 'Đang tắt'}</span>
        </label>
      </div>
      {D.tok ? (
        <>
          <div className="flex flex-wrap items-center gap-y-2 gap-x-2.5">
            <O className="qtr-in mono mt-tok w-auto flex-[1_1_180px] max-w-65" data-mtd="tok" value={D.tok} aria-label="Mã dùng thử" spellCheck={false} autoComplete="off" />
            <Chon className="qtr-in w-auto min-w-0 flex-none" data-mtd="id" aria-label="Vào cổng với tên">
              <Muc value="">Vào với tên Mentor đầu tiên đang dùng</Muc>
              {act.map((m: any, iK: number) => (
                <Muc key={iK} value={m.id} selected={!!(D.id === m.id)}>{chuoi`Vào với tên ${m.name}`}</Muc>
              ))}
            </Chon>
          </div>
          <p className="mq-err mt-tokerr [&:empty]:hidden" role="alert">
            {Qt.mtTokErr()}
          </p>
          <div className="exp-note warn">
            <span className="exp-ic" aria-hidden="true">
              {A.icon && A.icon.info ? <Html h={A.icon.info(18)} /> : null}
            </span>
            <p>
              {lost ? (
                <>Mentor được chọn đã bị xóa hoặc tạm khóa nên mã này đang không vào được. Chọn lại tên rồi Lưu.</>
              ) : (
                <>
                  {'Mã hiện ở dòng gợi ý dưới khung đăng nhập Cổng Mentor: ai mở link cổng cũng vào được với tên '}
                  <b>{sel ? sel.name : 'Mentor đầu tiên đang dùng'}</b>, thấy học viên trong hàng chờ. Tắt khi chạy thật.
                </>
              )}
            </p>
          </div>
        </>
      ) : (
        <p className="qtr-mute">Cổng không hiện dòng gợi ý, Mentor chỉ vào bằng mã riêng. Bật để có mã cố định cho người xem thử.</p>
      )}
    </section>
  );
}

export function mqServer() {
  const SV = A.mq.srv();
  if (SV === 'wait')
    return (
      <section className="qtr-card" data-tour-at="mq-server">
        {qtrBusy(A.mq.tx('mpSrvWait'))}
      </section>
    );
  if (SV === 'no')
    return (
      <section className="qtr-card" data-tour-at="mq-server">
        <p>
          <span className="tag er-t-amb">Máy chủ chưa có mã Hỏi Mentor</span>
        </p>
        <p className="qtr-mute">
          {'Đã điền địa chỉ máy chủ ở thẻ '}
          <a href={Qt.secHref('MENTOR_ROOM')}>Khung giờ & phòng</a>
          {
            ' nhưng máy chủ chưa trả lời như máy chủ Hỏi Mentor: dự án Apps Script chưa thêm file mentor.gs, chưa thay file nhận đăng ký bản mới, hoặc chưa triển khai Phiên bản mới. Trong lúc đó app vẫn chạy như bản demo và không gửi gì lên máy chủ. Làm xong các bước trong hướng dẫn "Nối Zoom chạy thử" (docs/08) rồi bấm Kiểm tra lại.'
          }
        </p>
        <div className="qtr-ra" style={css('justify-content:flex-start')}>
          <button className="qtr-btn ghost" data-a="mqping">
            Kiểm tra lại
          </button>
        </div>
      </section>
    );
  if (!SV)
    return (
      <section className="qtr-card" data-tour-at="mq-server">
        <p className="qtr-mute">
          <b>Bản demo:</b>
          {
            ' chưa nối máy chủ, hàng chờ chỉ nằm trong trình duyệt này. Để chạy thử với học viên thật và phòng Zoom thật, làm theo hướng dẫn "Nối Zoom chạy thử" (docs/08) rồi điền địa chỉ Apps Script ở thẻ '
          }
          <a href={Qt.secHref('MENTOR_ROOM')}>Khung giờ & phòng</a>.
        </p>
      </section>
    );
  const N = A.mq.net(),
    key = localStorage.getItem(A.mq.AKEY) || '';
  const st =
    N.net === false ? (
      <span className="tag er-t-red">Không kết nối được máy chủ</span>
    ) : N.err === 'key' ? (
      <span className="tag er-t-red">Sai mật khẩu máy chủ</span>
    ) : N.at ? (
      <>
        <span className="tag er-t-grn">Đã nối máy chủ</span> <span className="qtr-mute">{chuoi`cập nhật ${A.mq.hm(N.at)}`}</span>
      </>
    ) : (
      <span className="tag">Đang kết nối…</span>
    );
  const open = !key || N.err === 'key' || N.net === false;
  return (
    <details className="qtr-card mqc-srv px-4 py-2.5 [&[open]_summary]:mb-2.5" data-tour-at="mq-server" open={!!open}>
      <summary>
        {st}
        {N.zoom === false ? (
          <>
            {' '}
            <span className="tag er-t-amb">Máy chủ chưa có khóa Zoom</span>
          </>
        ) : N.zoom ? (
          <>
            {' '}
            <span className="tag er-t-grn">Zoom sẵn sàng</span>
          </>
        ) : null}
        <span className="qtr-mute ml-auto text-[12.5px]">Mật khẩu, kết nối</span>
      </summary>
      {A.mq.roomsOff().length && A.mq.api() ? (
        <p>
          {noi(
            A.mq.roomsOff().map((r: any, iK: number) => <b key={iK}>{r.name || r.id}</b>),
            ', ',
          )}
          {' chưa nối phòng Zoom nên học viên chưa thấy. '}
          <span className="qtr-ra" style={css('display:inline-flex;justify-content:flex-start')}>
            {A.mq.roomsOff().map((r: any, iK: number) => (
              <button key={iK} className="qtr-btn sm" data-a="mqroomset" data-room={r.id}>{chuoi`Nối phòng Zoom cho ${r.name || r.id}`}</button>
            ))}
          </span>
        </p>
      ) : null}
      <div className="qtr-ra" style={css('justify-content:flex-start;flex-wrap:wrap')}>
        <label className="vh" htmlFor="mq-key">
          Mật khẩu máy chủ
        </label>
        {pwBox(<O id="mq-key" className="qtr-in" type="password" autoComplete="off" placeholder="Mật khẩu máy chủ" value={key} />, 'max-width:260px')}
        <button className="qtr-btn ghost" data-a="mqkey">
          {key ? 'Đổi mật khẩu' : 'Lưu mật khẩu'}
        </button>
        <button className="qtr-btn ghost" data-a="mqping">
          Kiểm tra máy chủ
        </button>
      </div>
      <p className="qtr-mute">
        Mật khẩu này do người phụ trách kỹ thuật đặt ở máy chủ, chỉ lưu trên máy này để xem các phòng, mời Mentor ra và khóa, lưu tài khoản Mentor, cộng bù. Cài
        đặt khung giờ, phòng, thời lượng lượt tự gửi lên máy chủ khi mở trang này.
      </p>
    </details>
  );
}

export function mqWatch() {
  if (A.mq.api()) {
    A.mq.poll();
    Qt.mqCfgSync();
  }
  Qt.teamLoad();
  const d = A.mq.read(false),
    now = Date.now(),
    R = A.mq.rooms();
  Qt.mqSig = Qt.mqSigNow();
  const nW = d.list.filter((e?: any) => e.status === 'wait').length,
    nA = d.asks.filter((a?: any) => a.status === 'new').length,
    iss = Qt.TEAMISS.filter((x?: any) => x.st !== 'done').length;
  const row = (r?: any) => {
    const L = A.mq.liveBy(r.id),
      e = d.list.find((x?: any) => x.room === r.id && ['in', 'call'].includes(x.status)),
      brk = L && L.pause && now - L.pause < A.mq.breakMs();
    const st = !L ? (
      <span className="tag">Chưa có Mentor trực</span>
    ) : e && e.status === 'in' ? (
      <>
        <span className="tag er-t-grn">Đang gặp học viên</span> <span className="qtr-mute">{e.name}</span>
      </>
    ) : e ? (
      <>
        <span className="tag er-t-amb">Đang mời học viên</span> <span className="qtr-mute">{e.name}</span>
      </>
    ) : brk ? (
      <>
        <span className="tag">Tạm nghỉ</span>{' '}
        <span className="qtr-mute">
          {'còn '}
          <span data-mqbrk={L.pause}>{Math.ceil((A.mq.breakMs() - (now - L.pause)) / 1000)}</span>
          {' giây'}
        </span>
      </>
    ) : (
      <span className="tag">Đang trực, chưa có học viên</span>
    );
    return (
      <tr>
        <td>
          <b>{A.mq.roomLabel(r)}</b>
        </td>
        <td>{L ? L.by : <span className="qtr-mute">Không có</span>}</td>
        <td>{st}</td>
        <td className="act">
          {L ? (
            <button className="qtr-btn ghost sm danger" data-a="mqkick" data-room={r.id} data-by={L.by}>
              Mời ra và khóa
            </button>
          ) : null}
        </td>
      </tr>
    );
  };
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Mentor đang trực</h1>
          <p className="qtr-mute">Mentor gặp học viên ở Cổng Mentor, còn trang này để bạn theo dõi. Nếu Mentor làm sai quy định, bạn bấm Mời ra và khóa.</p>
        </div>
      </div>
      {mqServer()}
      {iss ? (
        <section className="qtr-card mqh-held" role="status">
          <p>
            <b>{chuoi`${iss} sự cố Mentor báo chưa xử lý.`}</b> <a href={Qt.secHref('mtiss')}>Xem ở Sự cố Mentor báo</a>
          </p>
        </section>
      ) : null}
      <p className="qtr-mute" data-tour-at="mq-sum">
        {'Hàng chờ (mọi phòng): '}
        <b>{nW}</b>
        {' học viên · Tin nhắn hỏi chờ Mentor trả lời: '}
        <b>{nA}</b>
        {Qt.mqKicked && now - Qt.mqKicked.at < 6e5 ? (
          <>
            <br />
            {chuoi`Vừa khóa ${Qt.mqKicked.by} lúc ${A.mq.hm(Qt.mqKicked.at)}. Mở lại ở thẻ `}
            <a href={Qt.secHref('mteam')}>Tài khoản</a>.
          </>
        ) : null}
      </p>
      <section className="qtr-card flush">
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl" data-tour-at="mq-rooms">
            <colgroup>
              <col style={css('width:16%')} />
              <col style={css('width:22%')} />
              <col />
              <col style={css('width:170px')} />
            </colgroup>
            <thead>
              <tr>
                <th>Phòng</th>
                <th>Mentor trực</th>
                <th>Tình trạng</th>
                <th className="act">
                  <span className="vh">Thao tác</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rong(R.map((x: any, iK: number) => <Fragment key={iK}>{row(x)}</Fragment>)) || (
                <tr>
                  <td colSpan={4} className="qtr-empty">
                    {'Chưa có phòng nào. Thêm phòng ở thẻ '}
                    <a href={Qt.secHref('MENTOR_ROOM')}>Khung giờ & phòng</a>.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      {mqTurns(d)}
    </>
  );
}
