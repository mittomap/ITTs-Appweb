import { khoXuat } from './kho';
import { Fragment } from 'react';
import { Html } from '../nen/html';
import { crumbHtml, descHtml, keyAsk, keyForm, qtrBusy } from './chung';
import { nav } from './khung';
import { quick, table } from './o-nhap';
import { A, Chon, chuoi, css, Muc, O, Qt, rong } from './nen';

/* Các trang có bố cục riêng: Tổng quan, Khóa học, Module, Xuất bản, Phản ánh, Câu học viên hay vấp, Yêu cầu tư vấn... */
export function tabHead(cx?: any) {
  const items: any = [[Qt.SEC[cx.menu] ? Qt.SEC[cx.menu].g : cx.g, null]].concat(cx.chain);
  if (items[1] && items[0][0] === items[1][0]) items.shift();
  return (
    <>
      {crumbHtml(items)}
      {cx.tabs ? (
        <nav className="st-tabs qtr-tabs [&_a]:[transition:transform_.1s_ease-out,background-color_.12s,box-shadow_.1s,filter_.12s] [&_a:active]:[transform:scale(.95)]" data-tour-at="tabs" aria-label={chuoi`Các phần của ${cx.chain[cx.chain.length - 1][0]}`}>
          {cx.tabs.map(([l, h]: any, i: any) => (
            <a key={i} href={h} className={i === cx.act ? 'on' : ''} aria-current={i === cx.act ? 'page' : undefined}>
              {l}
            </a>
          ))}
        </nav>
      ) : null}
    </>
  );
}

export function modHub() {
  const M = Qt.W.MODULES || {};
  const cnt = (sid?: any) => {
    const s = Qt.SEC[sid];
    if (!s) return '';
    const v = s.keys ? Qt.W[s.keys[0]] : Qt.W[sid];
    const n = Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 0;
    return n ? n + ' ' + (s.one || 'mục') : '';
  };
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Module</h1>
          {descHtml(Qt.SEC.modhub.desc + ' Mức giảm khi mua từ 2 module và giá cả bộ được sửa ở Bán hàng › Bảng giá › Module.')}
        </div>
      </div>
      <div className="qtr-mods" data-tour-at="mod-list">
        {Qt.modIds().map((id: any, iK: number) => {
          const m = M[id] || {},
            t = Qt.MOD_TABS[id] || [];
          return (
            <a key={iK} className="qtr-card qtr-link qtr-mod h-full" href={Qt.modTabs(id)[0][1]}>
              <div>
                <h3>
                  {m.name || id} {m.tam ? <span className="tag t-gray">Tạm khóa</span> : null}
                </h3>
                <p className="qtr-mute">
                  {String(m.desc || '').slice(0, 110)}
                  {String(m.desc || '').length > 110 ? '…' : ''}
                </p>
                <p className="flex flex-wrap gap-y-1 gap-x-3 mx-0 mt-2 mb-0 text-13 text-mute [&_span:empty]:hidden">
                  <span>{m.price != null ? (A.money ? A.money(m.price) : m.price) : ''}</span>
                  <span>{chuoi`Dùng thử ${m.trial != null ? m.trial : 0} ${m.unit || 'bài'}`}</span>
                  {t.map(([l, s]: any, iK: number) => (cnt(s) ? <span key={iK}>{chuoi`${l}: ${cnt(s)}`}</span> : null))}
                </p>
              </div>
              <Html h={Qt.IC.chev} />
            </a>
          );
        })}
      </div>
      <p className="qtr-help">
        Bạn tự sửa được nội dung, giá và số bài dùng thử ở trang của từng module. Khi cần thêm module mới, bạn nhờ người phụ trách kỹ thuật.
      </p>
    </>
  );
}

export function coursesHub() {
  const st = (cid?: any) => (A.studio && A.studio.course ? A.studio.course(cid) : null);
  const ex: any = [...new Set(Qt.courseList().map((c?: any) => c.exam || 'Khác'))];
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Khóa học</h1>
          {descHtml(Qt.SEC.courses.desc + ' Học phí theo tháng, sửa ở Bán hàng › Trang chọn lộ trình › Bán theo tháng.')}
        </div>
        <div className="qtr-ra">
          <a className="qtr-btn ghost" href={Qt.enc('COURSES', [])}>
            <Html h={Qt.IC.plus} />
            {' Thêm hoặc xếp lại khóa'}
          </a>
        </div>
      </div>
      {ex.map((x: any, iK: number) => (
        <section key={iK} className="qtr-card flush">
          <div className="qtr-ch">
            <h2>{x}</h2>
          </div>
          <div className="qtr-mods in" data-tour-at={x === ex[0] ? 'course-list' : ''}>
            {Qt.courseList()
              .filter((c?: any) => (c.exam || 'Khác') === x)
              .map((c: any, iK: number) => {
                const s = st(c.id);
                return (
                  <div key={iK} className="qtr-card qtr-mod h-full qtr-mod-c flex flex-col gap-3 hover:border-red">
                    <a className="qtr-link" href={chuoi`#/khoa-hoc/${encodeURIComponent(c.id)}`}>
                      <div>
                        <h3>{Qt.courseName(c)}</h3>
                        <p className="flex flex-wrap gap-y-1 gap-x-3 mx-0 mt-2 mb-0 text-13 text-mute [&_span:empty]:hidden">
                          {s ? (
                            <>
                              <span>{chuoi`${s.done}/${s.total || c.sessions || 0} bài có nội dung`}</span>
                              <span>{chuoi`${s.practice.length} đề luyện`}</span>
                              <span>{chuoi`${s.mocks.length} đề thi thử`}</span>
                            </>
                          ) : (
                            <span>{chuoi`${c.sessions || 0} bài`}</span>
                          )}
                        </p>
                      </div>
                      <Html h={Qt.IC.chev} />
                    </a>
                    <div className="flex gap-2 flex-wrap">
                      <a className="qtr-btn ghost sm" href={s ? s.href : chuoi`#/soan/khoa-hoc/${encodeURIComponent(c.id)}`}>
                        <Html h={Qt.IC.edit} />
                        {' Soạn bài học'}
                      </a>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </>
  );
}

export function coursePage(cid?: any, sub?: any) {
  const c = Qt.courseList().find((x?: any) => x.id === cid);
  if (!c) return coursesHub();
  const s = A.studio && A.studio.course ? A.studio.course(cid) : { total: c.sessions || 0, done: 0, href: '#/soan/khoa-hoc/' + cid, practice: [], mocks: [] };
  if (sub === 'de') {
    const list = (L?: any, one?: any) =>
      L.length ? (
        <ul className="qtr-ul">
          {L.map((t: any, iK: number) => (
            <li key={iK}>
              <a href={t.href}>{t.title}</a>
              <span className="qtr-mute">{t.skill || one}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="qtr-mute">{chuoi`Chưa có ${one} nào gắn với khóa này.`}</p>
      );
    return (
      <>
        <div className="qtr-ph">
          <div>
            <h1>Đề của khóa</h1>
            <p className="qtr-mute">{chuoi`Đề luyện tập và thi thử gắn với ${Qt.courseName(c)}. Bạn bấm tên đề để mở trình soạn. Muốn xem đề “Dùng chung” và đề của khóa khác, bạn vào Luyện tập hoặc Thi thử trên menu.`}</p>
          </div>
        </div>
        <div className="grid grid-cols-[1fr_1fr] gap-4 max-1000:grid-cols-[1fr]">
          <section className="qtr-card">
            <div className="qtr-ch">
              <h2>Đề luyện tập</h2>
              <a className="qtr-btn ghost sm" href="#/soan/luyen-tap">
                {'Mở Luyện tập '}
                <Html h={Qt.IC.chev} />
              </a>
            </div>
            {list(s.practice, 'đề luyện tập')}
          </section>
          <section className="qtr-card">
            <div className="qtr-ch">
              <h2>Đề thi thử</h2>
              <a className="qtr-btn ghost sm" href="#/soan/thi-thu">
                {'Mở Thi thử '}
                <Html h={Qt.IC.chev} />
              </a>
            </div>
            {list(s.mocks, 'đề thi thử')}
          </section>
        </div>
      </>
    );
  }
  const miss = Math.max(0, (s.total || 0) - s.done);
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Bài học</h1>
          <p className="qtr-mute">Bạn soạn lộ trình và nội dung từng bài học trong trình soạn, và xem trước như học viên ngay bên cạnh.</p>
        </div>
      </div>
      <div className="qtr-stats">
        <div className="qtr-stat">
          <small>Bài học trong lộ trình</small>
          <b>{s.total || 0}</b>
        </div>
        <div className="qtr-stat">
          <small>Bài đã có nội dung</small>
          <b>{s.done}</b>
        </div>
        <div className="qtr-stat">
          <small>Bài học chưa có nội dung</small>
          <b>{miss}</b>
        </div>
      </div>
      <a className="qtr-card qtr-link st-promo" data-tour-at="course-soan" href={s.href}>
        <div>
          <h3>
            <Html h={Qt.IC.edit} />
            {' Mở trình soạn bài học'}
          </h3>
          <p className="qtr-mute">Bạn chọn bài, chọn phần rồi sửa từng câu. Nút Nhập nhiều câu giúp bạn dán nhanh từ handout Word hoặc Excel.</p>
        </div>
        <Html h={Qt.IC.chev} />
      </a>
      {(s.list || []).length ? (
        <section className="qtr-card flush">
          <div className="qtr-ch">
            <h2>Chọn bài để soạn</h2>
          </div>
          <ul className="qtr-ul in">
            {s.list.map((x: any, iK: number) => (
              <li key={iK}>
                <a href={x.href}>{chuoi`Bài ${x.no}: ${x.title}`}</a>
                {x.done ? null : <span className="qtr-tag amb">Chưa có nội dung</span>}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}

export function mtIssues() {
  Qt.teamLoad();
  const open = Qt.TEAMISS.filter((x?: any) => x.st !== 'done'),
    done = Qt.TEAMISS.filter((x?: any) => x.st === 'done'),
    PD = A.pager('mt-done', done.slice().reverse(), { admin: true });
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Sự cố Mentor báo</h1>
          <p className="qtr-mute">
            Đây là các sự cố Mentor báo từ Cổng Mentor, như video lỗi, mạng yếu hay học viên vào nhầm phòng. Xử lý xong, bạn bấm Đã xử lý. Số đỏ trên menu là số
            sự cố chưa xử lý, tự cập nhật mỗi phút. Sự cố đã xử lý nằm ở cuối trang.
          </p>
        </div>
      </div>
      {open.length ? (
        <section className="qtr-card mt-iss" data-tour-at="mt-issues">
          <h3>
            {'Chưa xử lý '}
            <span className="tag er-t-red">{open.length}</span>
          </h3>
          <table className="qtr-tbl">
            <tbody>
              {open
                .slice()
                .reverse()
                .map((x: any, iK: number) => (
                  <tr key={iK}>
                    <td className="qtr-nowrap">{Qt.mqTime(x.at)}</td>
                    <td>
                      <b>{x.by}</b>
                      {x.room ? (
                        <>
                          <br />
                          <span className="qtr-mute">{Qt.mpRoomName(x.room)}</span>
                        </>
                      ) : null}
                    </td>
                    <td>
                      <span className="tag">{x.kind}</span> {x.text}
                    </td>
                    <td className="act">
                      <button className="qtr-btn sm" data-a="mtissdone" data-id={x.id}>
                        Đã xử lý
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ) : (
        <section className="qtr-card mt-iss" data-tour-at="mt-issues">
          <p className="qtr-mute">Chưa có sự cố nào cần xử lý. Mentor báo ở Cổng Mentor thì hiện ở đây kèm số đỏ trên menu.</p>
        </section>
      )}
      {done.length ? (
        <details className="qtr-card" data-pgl="mt-done" open={!!(PD.used || !open.length)}>
          <summary>{chuoi`Sự cố đã xử lý (${done.length})`}</summary>
          <table className="qtr-tbl">
            <tbody>
              {PD.rows.map((x: any, iK: number) => (
                <tr key={iK}>
                  <td className="qtr-nowrap">{Qt.mqTime(x.at)}</td>
                  <td>{x.by}</td>
                  <td>
                    <span className="tag">{x.kind}</span> {x.text}
                  </td>
                  <td className="qtr-mute">
                    {x.doneAt ? chuoi`Xử lý xong ${Qt.dtx(x.doneAt)}` : 'Đã xử lý'}
                    {x.doneBy && x.doneBy !== 'Mentor' ? (
                      <>
                        <br />
                        {chuoi`Người xử lý: ${x.doneBy}`}
                      </>
                    ) : null}
                  </td>
                  <td className="act">
                    <button className="qtr-btn ghost sm" data-a="mtissdone" data-undo="1" data-id={x.id}>
                      Mở lại
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Html h={PD.html} />
        </details>
      ) : null}
    </>
  );
}

export function todoRows() {
  const row = (t?: any, sub?: any, href?: any, btn?: any, attr?: any) => (
      <li>
        <span>
          <b>{t}</b>
          <br />
          <span className="qtr-mute">{sub}</span>
        </span>
        <a className="qtr-btn ghost sm" href={href} {...(attr || {})}>
          {btn}
        </a>
      </li>
    ),
    cut = (t?: any) => {
      t = String(t || '').trim();
      return t.length > 90 ? t.slice(0, 88) + '…' : t;
    };
  const od = ((A.ordAdmin && A.ordAdmin.list()) || [])
    .filter((o?: any) => o.st === 'wait')
    .sort((a?: any, b?: any) => (b.said ? 1 : 0) - (a.said ? 1 : 0) || a.at - b.at)
    .slice(0, 3)
    .map((o: any, iK: number) => (
      <Fragment key={iK}>
        {row(
          o.name + ' · ' + A.money(o.total),
          o.said
            ? 'Học viên báo đã chuyển ' + (o.more ? 'nốt phần thiếu ' : '') + 'lúc ' + Qt.dtx(o.said)
            : 'Đặt đơn lúc ' + Qt.dtx(o.at) + ', chưa báo đã chuyển',
          Qt.secHref('orders'),
          'Xem đơn',
          { 'data-ordq': o.ref || o.id },
        )}
      </Fragment>
    ));
  const is = Qt.TEAMISS.filter((x?: any) => x.st !== 'done')
    .slice(-3)
    .reverse()
    .map((x: any, iK: number) => (
      <Fragment key={iK}>{row('Sự cố: ' + x.kind, x.by + ' báo lúc ' + Qt.dtx(x.at) + '. ' + cut(x.text), Qt.secHref('mtiss'), 'Xử lý')}</Fragment>
    ));
  const rp = Qt.rpAll()
    .filter((r?: any) => r.status === 'new')
    .slice(-3)
    .reverse()
    .map((r: any, iK: number) => (
      <Fragment key={iK}>
        {row('Phản ánh: ' + r.reason, Qt.dtx(r.at) + ' · ' + cut(r.where + (r.text ? '. ' + r.text : '')), Qt.secHref('reports'), 'Xử lý')}
      </Fragment>
    ));
  const rf = (A.ordAdmin ? A.ordAdmin.refunds() : [])
    .slice(0, 3)
    .map((o: any, iK: number) => (
      <Fragment key={iK}>
        {row(
          'Hoàn ' + A.money(A.ordAdmin.gotOf(o)) + ' cho ' + o.name,
          'Đơn ' + (o.ref || o.id) + ' đã hủy' + (o.doneAt ? ' lúc ' + Qt.dtx(o.doneAt) : ''),
          Qt.secHref('orders'),
          'Xem đơn',
          { 'data-ordq': o.ref || o.id },
        )}
      </Fragment>
    ));
  const L = is.concat(rf, od, rp);
  return L.length ? <ul className="qtr-ul mb-ul qtr-now">{L}</ul> : null;
}

export function todoCard() {
  const HR: any = { mqWait: 'mentorq', mqAsk: 'mentorq', refund: 'orders' },
    L: any = [['mqWait', Qt.mqN('wait')]]
      .concat(
        ['orders', 'refund', 'mtiss', 'reports'].map((id?: any) => [id, Qt.TODO[id]()]),
        [['mqAsk', Qt.mqN('ask')]],
        ['consults', 'baitap', 'examregs'].map((id?: any) => [id, Qt.TODO[id]()]),
      )
      .filter((x?: any) => x[1]);
  const O = A.ordAdmin ? (A.ordAdmin.fresh(), A.ordAdmin.state()) : {},
    mqW = !!(A.mq && A.mq.api() && localStorage.getItem(A.mq.AKEY) && A.mq.srv() === 'wait'),
    busy = O.busy || mqW;
  const upd =
    O.need || (!O.at && !busy) ? null : (
      <>
        <span className="qtr-mute" role="status">
          {busy ? 'Đang cập nhật…' : chuoi`Cập nhật lúc ${A.mq.when(O.at).slice(0, 5)}`}
        </span>
        <button type="button" className="qtr-btn ghost sm" data-oda="reload" disabled={!!busy}>
          Tải lại
        </button>
      </>
    );
  return (
    <section className="qtr-card" data-tour-at="dash-todo">
      <div className="qtr-ch">
        <h2>Đang chờ xử lý</h2>
        {upd ? <div className="qtr-ra">{upd}</div> : null}
      </div>
      {O.err ? <p className="mq-err" role="alert">{chuoi`Chưa đọc được đơn chuyển khoản. ${O.err}`}</p> : null}
      {L.length ? (
        <>
          <div className="qtr-stats qtr-todo">
            {L.map(([id, n]: any, iK: number) => (
              <a
                key={iK}
                className="qtr-stat"
                href={Qt.secHref(HR[id] || id)}
                {...(id === 'refund' ? { 'data-ordf': 'due' } : id === 'orders' ? { 'data-ordf': 'wait' } : {})}
              >
                <small>{Qt.TODO_N[id]}</small>
                <b>{n}</b>
              </a>
            ))}
          </div>
          {todoRows()}
        </>
      ) : busy ? (
        qtrBusy('Đang tải việc cần làm…')
      ) : O.need ? (
        <p className="qtr-mute">Không có việc nào trong phần máy này đọc được.</p>
      ) : O.err ? null : (
        <p className="qtr-mute">Không có việc nào đang chờ.</p>
      )}
      {!O.need && Qt.RP.err && A.zaloNum && A.zaloNum() ? (
        <p className="qtr-help">Chưa đọc được phản ánh trên máy chủ. Phản ánh gửi qua Zalo thì bạn xem ở Zalo của trung tâm.</p>
      ) : null}
      {O.need ? (
        <div className="exp-note warn qtr-need mt-3.5 flex-wrap max-700:[&_p]:flex-[1_1_calc(100%_-_40px)] [&>p]:flex-[1_1_320px]">
          <span className="exp-ic" aria-hidden="true">
            {A.icon && A.icon.info ? <Html h={A.icon.info(18)} /> : null}
          </span>
          <p>
            {O.bad ? (
              <>
                <b>Mật khẩu máy chủ chưa đúng, bạn nhập lại nhé.</b>{' '}
              </>
            ) : null}
            {'Nhập mật khẩu máy chủ để máy này thấy đơn chuyển khoản, phản ánh, bài nộp và câu hỏi Mentor. '}
            {keyAsk()}
          </p>
          {keyForm()}
        </div>
      ) : null}
    </section>
  );
}

export function dash() {
  const SC = A.studio && A.studio.course ? Qt.courseList().map((c?: any) => A.studio.course(c.id)) : [];
  const S: any = [
    ['Khóa học', Qt.W.COURSES.length, Qt.secHref('courses')],
    [
      'Bài học có nội dung',
      SC.length ? SC.reduce((n?: any, x?: any) => n + x.done, 0) + ' / ' + SC.reduce((n?: any, x?: any) => n + (x.total || 0), 0) : '…',
      Qt.secHref('courses'),
    ],
    [
      'Câu trong bài học',
      Qt.count(() =>
        [Qt.W.VSTEP_SESSIONS]
          .concat(Object.values(Qt.W.COURSE_SESSIONS || {}))
          .reduce(
            (n?: any, L?: any) =>
              n +
              (Array.isArray(L) ? L : [])
                .filter((x?: any) => x && x.parts)
                .reduce((t?: any, x?: any) => t + x.parts.reduce((u?: any, p?: any) => u + (p.pages || []).length, 0), 0),
            0,
          ),
      ),
      Qt.secHref('courses'),
    ],
    ['Đề luyện tập', Qt.W.PRACTICE.length, 'PRACTICE'],
    [
      'Câu hỏi luyện tập',
      Qt.count(() =>
        Qt.W.PRACTICE.reduce((t?: any, x?: any) => t + [x].concat(x.blocks || []).reduce((m?: any, y?: any) => m + (y.qs ? y.qs.length : 0), 0), 0),
      ),
      'PRACTICE',
    ],
    ['Đề thi thử', Qt.W.MOCKS.length, 'MOCKS'],
    ['Từ trong Bộ sưu tập', Qt.count(() => Qt.W.VTOPICS.reduce((t?: any, x?: any) => t + x.words.length, 0)), 'VTOPICS'],
    ['Module', Object.keys(Qt.W.MODULES).length, Qt.secHref('modhub')],
    [
      'Câu thoại của các bé',
      Qt.count(
        () =>
          Object.values<any>(Qt.W.BUDDIES).reduce((t?: any, b?: any) => t + Object.values(b.lines).flat().length, 0) +
          Object.values<any>(Qt.W.BUBBLES).reduce((t?: any, b?: any) => t + Object.values(b).flat().length, 0),
      ),
      'BUDDIES',
    ],
  ];
  const dr = Qt.draftKeys(),
    log = Qt.readJSON(Qt.LK, []).slice(-5).reverse();
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Tổng quan</h1>
        </div>
      </div>
      {todoCard()}
      {/* Đã bán thật mà app còn chặn Google: nhắc ở đây tới khi bật (src/admin/mo-ban.js) */}
      {(Qt.W.RULES || {}).selling === true && (Qt.W.RULES || {}).googleOn !== true ? (
        <section className="qtr-card">
          <div className="qtr-ch">
            <h2>App đang bán thật nhưng còn chặn Google</h2>
            <a className="qtr-btn pri sm" href={Qt.secHref('moban')}>
              Mở lại cho Google
            </a>
          </div>
          <p className="qtr-help">Khách tìm trên Google chưa thấy app. Bật xong, bạn nhớ xuất bản.</p>
        </section>
      ) : null}
      <div className="grid grid-cols-[1fr_1fr] gap-4 max-1000:grid-cols-[1fr]">
        <section className="qtr-card" data-tour-at="dash-draft">
          <div className="qtr-ch">
            <h2>Thay đổi chưa xuất bản</h2>
            {dr.length ? (
              <>
                <span className="qtr-tag amb">Học viên chưa thấy</span>
                <a className="qtr-btn pri sm" href={Qt.secHref('publish')}>
                  Xem các bước xuất bản
                </a>
              </>
            ) : null}
          </div>
          {dr.length ? (
            <>
              <ul className="qtr-ul">
                {dr.map((k: any, iK: number) => (
                  <li key={iK}>
                    <a href={Qt.enc(k, [])}>{Qt.drName(k)}</a>
                    <span className="qtr-mute">{(Qt.secOfKey(k) || {}).g || ''}</span>
                  </li>
                ))}
              </ul>
              <p className="qtr-help">{chuoi`${(window as any).ITTS_KHO ? 'Nháp bài học, đề lưu trên máy chủ, mục khác lưu trên máy này.' : 'Bản nháp chỉ lưu trên máy này.'} ${localStorage.getItem(Qt.PK) !== '0' ? 'App trên máy này đang hiển thị bản nháp.' : 'Bạn bật “Xem trước bản nháp” để xem trong app.'}`}</p>
            </>
          ) : (
            <p className="qtr-mute">Máy này không có bản nháp nào chờ xuất bản. Bản nháp ở máy khác không hiện ở đây.</p>
          )}
        </section>
        <section className="qtr-card">
          <div className="qtr-ch">
            <h2>Hoạt động gần đây</h2>
            <a className="qtr-btn ghost sm" href={Qt.secHref('history')}>
              Xem tất cả
            </a>
          </div>
          {log.length ? (
            <ul className="qtr-ul">
              {log.map((x: any, iK: number) => (
                <li key={iK}>
                  <span>{x.what}</span>
                  <span className="qtr-mute">{Qt.dtx(x.at)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="qtr-mute">Chưa có thay đổi nào.</p>
          )}
        </section>
      </div>
      <div className="qtr-stats" data-tour-at="dash-stats">
        {S.map((s: any, iK: number) => (
          <a key={iK} className="qtr-stat" href={s[2][0] === '#' ? s[2] : Qt.STUDIO_KEYS.includes(s[2]) ? Qt.studioHash(s[2], []) : Qt.enc(s[2], [])}>
            <small>{s[0]}</small>
            <b>{s[1]}</b>
          </a>
        ))}
      </div>
      <section className="qtr-card" data-tour-at="dash-quick">
        <h2>Đi nhanh tới</h2>
        <div className="qtr-quick grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4.5 mt-3 [&_h3]:text-[13.5px] [&_h3]:text-mute">
          <div>
            <h3>
              <Html h={Qt.IC.edit} />
              {' Việc hay gặp'}
            </h3>
            {Qt.VIEC().map((v: any, iK: number) => (
              <a key={iK} href={v[1]}>
                {v[0]}
              </a>
            ))}
          </div>
          {Qt.SECTIONS.slice(1, -1)
            .filter((g?: any) => !g.hidden)
            .map((g: any, iK: number) => (
              <div key={iK}>
                <h3>
                  <Html h={Qt.IC[g.ic]} /> {g.g}
                </h3>
                {g.items.filter(Qt.shown).map((s: any, iK: number) => (
                  <a key={iK} href={Qt.secHref(s.id)}>
                    {s.name}
                  </a>
                ))}
              </div>
            ))}
        </div>
      </section>
    </>
  );
}

export function guides() {
  const L = (Array.isArray(Qt.W.ADMIN_GUIDES) ? Qt.W.ADMIN_GUIDES : []).filter((t?: any) => t && t.on !== false && t.title);
  const P = A.ADMIN_TOUR_PAGES || {},
    st = Qt.readJSON('itts-admtour-state', {}),
    seen = (pg?: any) => !!((st.pages || {})[pg] || {}).done;
  const groups: any = [...new Set(L.map((t?: any) => t.group || 'Khác'))];
  const task = (t?: any) => (
    <details className="qtr-grp">
      <summary>
        <b>{t.title}</b>
        {t.tour && seen(t.tour) ? <span className="qtr-tag grn">Đã xem hướng dẫn</span> : null}
        <span className="text-13 text-faint mr-auto">{chuoi`${(t.steps || []).length} bước`}</span>
      </summary>
      <div className="qtr-gbody">
        {t.when ? <p className="qtr-mute">{t.when}</p> : null}
        <ol className="qtr-ol">
          {(t.steps || []).filter(Boolean).map((x: any, iK: number) => (
            <li key={iK}>{x}</li>
          ))}
        </ol>
        <div className="qtr-row">
          {t.tour && P[t.tour] && A.tour ? (
            <button type="button" className="qtr-btn pri sm" data-a="admtour" data-pg={t.tour}>
              Chỉ tôi làm
            </button>
          ) : null}
          {t.open ? (
            <a className="qtr-btn ghost sm" href={t.open}>
              {'Mở trang '}
              <Html h={Qt.IC.chev} />
            </a>
          ) : null}
        </div>
      </div>
    </details>
  );
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Hướng dẫn sử dụng</h1>
          <p className="qtr-mute">
            Đây là những việc bạn hay làm, mỗi việc có các bước cụ thể. Nút “Chỉ tôi làm” mở đúng trang và hướng dẫn từng bước ngay trên đó. Muốn xem lại hướng
            dẫn của trang đang mở, bạn bấm nút Hướng dẫn trên thanh trên cùng.
          </p>
        </div>
        <div className="qtr-ra" data-tour-at="gd-start">
          {A.tour ? (
            <button type="button" className="qtr-btn ghost" data-a="admtour" data-pg="main">
              Xem lại tour chính
            </button>
          ) : null}
          <button type="button" className="qtr-btn ghost" data-a="admtourreset">
            Hiện lại mọi hướng dẫn
          </button>
        </div>
      </div>
      <section className="qtr-card border-[#F2C46D] bg-[#FFF8EA] text-14" data-tour-at="gd-limits">
        <h2>Giới hạn hiện tại của bản này</h2>
        <ul className="qtr-ol">
          {(window as any).ITTS_KHO ? (
            <li>Nháp bài học, đề nằm trên máy chủ. Nháp các mục khác và lịch sử thay đổi chỉ nằm trong trình duyệt đang dùng.</li>
          ) : (
            <>
              <li>
                {
                  'Trang quản trị chưa có máy chủ riêng nên bản nháp và lịch sử thay đổi nằm trong trình duyệt đang dùng. Dữ liệu này sẽ mất nếu bạn xóa dữ liệu duyệt web hoặc đổi máy, nên '
                }
                <a href={Qt.secHref('publish')}>tải bản sao lưu</a>
                {' sau mỗi buổi làm việc.'}
              </li>
              <li>Bạn chưa tự đưa nội dung lên app bằng một nút. Bạn tải file rồi gửi người phụ trách kỹ thuật.</li>
            </>
          )}
          <li>{chuoi`Ở mục Câu học viên hay vấp, bạn chỉ thấy những gì gửi từ trình duyệt này${Qt.APP_URL ? ' (trang quản trị chạy riêng không thấy dữ liệu của app)' : ''}.`}</li>
          <li>Đoạn nghe dùng giọng đọc của máy nếu chưa dán link file ghi âm.</li>
        </ul>
      </section>
      <div data-tour-at="gd-tasks">
        {rong(
          groups.map((g: any, iK: number) => (
            <section key={iK} className="qtr-card flush">
              <div className="qtr-ch">
                <h2>{g}</h2>
              </div>
              {L.filter((t?: any) => (t.group || 'Khác') === g).map((x: any, iK: number) => (
                <Fragment key={iK}>{task(x)}</Fragment>
              ))}
            </section>
          )),
        ) || (
          <section className="qtr-card">
            <p className="qtr-mute">Chưa có việc nào. Thêm ở thẻ Sửa sổ tay công việc.</p>
          </section>
        )}
      </div>
    </>
  );
}

export function sotay(book?: any, page?: any) {
  const PV = (window as any).ITTS_PREVIEW_URL || 'index.html';
  A.gbHref = (b?: any, p?: any) => '#/so-tay/' + b + (p ? '/' + encodeURIComponent(p) : '');
  const L = Array.isArray(Qt.W.GUIDEBOOK) ? Qt.W.GUIDEBOOK : [],
    i = L.findIndex((x?: any) => x && x.id === page);
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Sổ tay bằng ảnh</h1>
          <p className="qtr-mute">
            Có hai cuốn sổ tay với ảnh chụp từng màn hình. Cuốn học viên hiện ở menu Sổ tay hướng dẫn của app, cuốn quản trị dành cho nhân sự. Bạn sửa chữ ở thẻ
            Sửa nội dung.
          </p>
        </div>
        <div className="qtr-ra">
          <a className="qtr-btn ghost" href={i >= 0 ? Qt.enc('GUIDEBOOK', [i]) : Qt.enc('GUIDEBOOK', [])}>
            <Html h={Qt.IC.edit} />
            {chuoi` Sửa ${i >= 0 ? 'trang này' : 'nội dung'}`}
          </a>
        </div>
      </div>
      {A.gbHtml ? (
        <Html
          h={A.gbHtml({
            books: ['quan-tri', 'hoc-vien'],
            book: book || 'quan-tri',
            page,
            q: A.gbQ || '',
            href: A.gbHref,
            open: (p: any) => (p.book === 'quan-tri' ? p.open : p.open ? PV + p.open : ''),
            print: (b: any) => 'huong-dan/index.html#' + b,
          })}
        />
      ) : null}
    </>
  );
}

export function xbKhoi(n?: any, co?: boolean) {
  return (
    <section className="qtr-card" data-tour-at="pub-file">
      <h2>2. Xuất bản cho học viên</h2>
      {Qt.XB.err ? (
        <div className="exp-note warn" role="alert" style={css('margin:8px 0 12px')}>
          <span className="exp-ic" aria-hidden="true">
            <Html h={A.icon.info(18)} />
          </span>
          <p>{Qt.xbLoi(Qt.XB.err)}</p>
        </div>
      ) : (
        <p>Học viên thấy nội dung mới sau khoảng một phút, khi mở hoặc tải lại app.</p>
      )}
      {Qt.XB.err === 'key' ? keyForm() : null}
      {co ? khoXuat() : null}
      {n || (Qt.XB.err && Qt.XB.err !== 'key') ? (
        <div className="qtr-row">
          {n ? <button className="qtr-btn pri" data-a="xuatban" disabled={!!Qt.XB.err}>{chuoi`Xuất bản ${n} mục đã sửa`}</button> : null}
          {Qt.XB.err && Qt.XB.err !== 'key' ? (
            <button className="qtr-btn ghost" data-a="xbtai">
              Thử lại
            </button>
          ) : null}
        </div>
      ) : null}
      {Qt.XB.list && Qt.XB.list.length ? (
        <>
          <h3 style={css('margin-top:18px')}>Các lần xuất bản gần đây</h3>
          <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
            <table className="qtr-tbl">
              <thead>
                <tr>
                  <th>Lúc</th>
                  <th>Đã sửa</th>
                  <th>
                    <span className="vh">Thao tác</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {Qt.XB.list.slice(0, 10).map((x: any, i: any) => (
                  <tr key={i}>
                    <td>{Qt.xbLuc(x.at)}</td>
                    <td>
                      {x.note || ''}
                      {x.by ? (
                        <>
                          <br />
                          <span className="qtr-mute">{x.by}</span>
                        </>
                      ) : null}
                    </td>
                    <td>
                      {i ? (
                        <button className="qtr-btn sm ghost" data-a="xblai" data-id={x.id}>
                          Dùng lại
                        </button>
                      ) : (
                        <>Đang dùng</>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </section>
  );
}

export function publish() {
  const dr = Qt.draftKeys(),
    m = Qt.merged(),
    MC = !!(window as any).ITTS_MAY_CHU,
    KHO = (window as any).ITTS_KHO,
    may = KHO ? A.khoQt.ngoai() : dr; /* mục chỉ nằm trên máy này: giá, chữ, tour... Bài học, đề là nháp chung trên máy chủ */
  if (MC && !Qt.XB.list && !Qt.XB.busy) Qt.xbTai();
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Xuất bản & sao lưu</h1>
          <p className="qtr-mute">
            {KHO ? 'Nội dung bạn lưu mới là bản nháp. Học viên thấy sau khi ' : 'Nội dung bạn lưu mới là bản nháp trên máy này. Học viên thấy sau khi '}
            {MC ? <>bạn bấm Xuất bản</> : Qt.techWho() ? <b>{Qt.techWho()}</b> : <>người phụ trách kỹ thuật</>}
            {chuoi`${MC ? '' : ' đưa file lên app'}.`}
          </p>
        </div>
      </div>
      {may.length ? (
        <div className="exp-note warn" role="status">
          <span className="exp-ic" aria-hidden="true">
            <Html h={A.icon.info(18)} />
          </span>
          <p>
            <b>{chuoi`Học viên chưa thấy ${may.length} mục bạn đã sửa:`}</b>
            {chuoi` ${may.map(Qt.drName).join(', ')}. Các mục này chỉ có trên máy này, máy khác không thấy.`}
          </p>
        </div>
      ) : KHO && KHO.nhap().length ? null : (
        <div className="exp-note" role="status">
          <span className="exp-ic" aria-hidden="true">
            <Html h={A.icon.check(18)} />
          </span>
          <p>Không còn mục nào chờ xuất bản.</p>
        </div>
      )}
      <section className="qtr-card" data-tour-at="pub-preview">
        <h2>1. Xem trước</h2>
        <p>Bạn bật “Xem trước bản nháp” ở thanh trên rồi bấm “Mở app”. Chỉ app trên máy này dùng bản nháp, học viên khác chưa bị ảnh hưởng.</p>
      </section>
      {MC ? (
        xbKhoi(KHO ? may.length + A.khoQt.chon().length : dr.length, !!KHO)
      ) : (
        <section className="qtr-card" data-tour-at="pub-file">
          <h2>2. Tải file và nhờ đưa lên app</h2>
          <ol className="qtr-ol">
            <li>Tải file nội dung bên dưới. File có mọi thứ bạn đã sửa trên máy này.</li>
            <li>
              {'Gửi file cho '}
              {Qt.techWho() ? (
                <b>{Qt.techWho()}</b>
              ) : (
                <>
                  người quản lý trung tâm
                  {A.zaloNum && A.zaloNum() ? (
                    <>
                      {' ('}
                      <a href={chuoi`https://zalo.me/${A.zaloNum()}`} target="_blank" rel="noopener">
                        nhắn Zalo
                      </a>
                      )
                    </>
                  ) : null}
                </>
              )}
              , kèm lời nhắn “Nhờ đưa file này lên app”.
              {Qt.techWho() ? null : (
                <>
                  {' Quản lý ghi tên người đưa file lên app ở '}
                  <a href={Qt.secHref('CONTACT')}>Thông tin trung tâm</a>
                  {' để lần sau gửi thẳng.'}
                </>
              )}
            </li>
            <li>Khoảng 10 phút sau khi file được đưa lên, học viên mở app là thấy.</li>
          </ol>
          <div className="qtr-row">
            <button className="qtr-btn pri" data-a="dlpub">
              Tải file xuất bản
            </button>
            <button className="qtr-btn ghost" data-a="markpub">
              Đánh dấu đã xuất bản
            </button>
          </div>
          <p className="qtr-help">
            Chỉ khi app đã được đăng lại, bạn mới bấm “Đánh dấu đã xuất bản”. Nút này chỉ tắt lời nhắc ở trang quản trị, không đưa nội dung tới học viên.
          </p>
        </section>
      )}
      <section className="qtr-card" data-tour-at="pub-backup">
        <h2>3. Sao lưu và khôi phục</h2>
        <div className="qtr-row">
          <button className="qtr-btn ghost" data-a="backup">
            Tải bản sao lưu (.json)
          </button>
          <label className="qtr-btn ghost">
            Nhập từ file sao lưu
            <O type="file" accept=".json,application/json" data-a="import" hidden />
          </label>
          <button className="qtr-btn ghost danger" data-a="dropdraft">
            {KHO ? 'Bỏ nháp của tôi' : 'Bỏ toàn bộ bản nháp'}
          </button>
        </div>
        <p className="qtr-help">
          {
            'Bản sao lưu có mọi nội dung bạn đã sửa so với nội dung gốc. Khi bạn nhập file, nội dung được đưa vào bản nháp để xem lại trước khi xuất bản. Chỉ muốn bỏ một lần lưu thì vào '
          }
          <a href={Qt.secHref('history')}>Lịch sử thay đổi</a>.
        </p>
      </section>
    </>
  );
}

export function history() {
  const SN = Qt.snaps().map((x?: any) => x.at),
    log = Qt.readJSON(Qt.LK, []).slice().reverse(),
    P = A.pager('log', log, { admin: true });
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Lịch sử thay đổi</h1>
          <p className="qtr-mute">50 thao tác gần nhất trên máy này. Bấm Quay về bản trước để bỏ một lần lưu và mọi sửa đổi sau đó ở cùng mục.</p>
        </div>
      </div>
      <section className="qtr-card flush" data-pgl="log">
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Thay đổi</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rong(
                P.rows.map((x: any, iK: number) => (
                  <tr key={iK}>
                    <td className="qtr-nowrap">{Qt.dtx(x.at)}</td>
                    <td>
                      {x.what}
                      {x.by ? (
                        <>
                          <br />
                          <span className="qtr-mute">{x.by}</span>
                        </>
                      ) : null}
                    </td>
                    <td className="act">
                      {x.snap && SN.includes(x.snap) ? (
                        <button type="button" className="qtr-btn ghost sm" data-a="backto" data-at={x.snap}>
                          Quay về bản trước
                        </button>
                      ) : null}
                    </td>
                  </tr>
                )),
              ) || (
                <tr>
                  <td colSpan={2} className="qtr-empty">
                    Chưa có lần lưu nào trên trình duyệt này. Mỗi lần bấm Lưu khi sửa nội dung sẽ được ghi lại ở đây.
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

export function rpNote() {
  if (Qt.RP.list && !Qt.RP.err) return null;
  const S = A.ordAdmin ? A.ordAdmin.state() : {};
  if (S.need)
    return (
      <div className="exp-note warn qtr-need mt-3.5 flex-wrap max-700:[&_p]:flex-[1_1_calc(100%_-_40px)] [&>p]:flex-[1_1_320px]">
        <span className="exp-ic" aria-hidden="true">
          <Html h={A.icon.info(18)} />
        </span>
        <p>
          {S.bad ? (
            <>
              <b>Mật khẩu máy chủ chưa đúng, bạn nhập lại nhé.</b>{' '}
            </>
          ) : null}
          {'Danh sách bên dưới mới chỉ có phản ánh trên máy này. Nhập mật khẩu máy chủ để thấy phản ánh học viên gửi từ máy của họ. '}
          {keyAsk()}
        </p>
        {keyForm()}
      </div>
    );
  if (!Qt.rpApi() || !Qt.RP.err) return Qt.RP.busy ? qtrBusy('Đang tải phản ánh…') : null;
  return (
    <div className="exp-note warn">
      <span className="exp-ic" aria-hidden="true">
        <Html h={A.icon.info(18)} />
      </span>
      <p>
        {/^(key|action)$/.test(Qt.RP.err)
          ? 'Máy chủ bản cũ chưa nhận phản ánh. Danh sách và trạng thái bên dưới chỉ có trên máy này, phản ánh khác nằm ở Zalo của trung tâm.'
          : 'Chưa tải được phản ánh từ máy chủ. App tự thử lại sau ít phút.'}
      </p>
    </div>
  );
}

export function reports() {
  Qt.rpLoad();
  const all = Qt.rpAll().reverse(),
    cnt = (k?: any) => all.filter((r?: any) => r.status === k).length;
  const list = Qt.rpFilter === 'all' ? all : all.filter((r?: any) => r.status === Qt.rpFilter),
    P = A.pager('reports', list, { admin: true, key: Qt.rpFilter });
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Phản ánh của học viên</h1>
          <p className="qtr-mute">{chuoi`Đây là phản ánh học viên gửi từ từng câu, hoạt động hoặc bài thi. Bạn bấm Sửa câu này để mở đúng chỗ. ${Qt.RP.list ? chuoi`Danh sách và trạng thái dùng chung cho mọi máy quản trị${all.some((r?: any) => !r._s) ? ', trừ phản ánh ghi “Chỉ trên máy này”.' : '.'}` : ''}`}</p>
        </div>
        {Qt.rpApi() && Qt.rpKey() ? (
          <div className="qtr-ra">
            <span className="qtr-mute" role="status">
              {Qt.RP.busy ? 'Đang cập nhật…' : Qt.RP.at ? chuoi`Cập nhật lúc ${Qt.dtx(Qt.RP.at)}` : ''}
            </span>
            <button type="button" className="qtr-btn ghost" data-a="rpreload" disabled={!!Qt.RP.busy}>
              Tải lại
            </button>
          </div>
        ) : null}
      </div>
      {rpNote()}
      <div className="qtr-chips" data-tour-at="rp-filter" role="group" aria-label="Lọc theo trạng thái">
        {[['all', 'Tất cả', all.length]].concat(Qt.RST.map((x?: any) => [x[0], x[1], cnt(x[0])])).map((x: any, iK: number) => (
          <button key={iK} className="qtr-chip" data-a="rpf" data-f={x[0]} aria-pressed={Qt.rpFilter === x[0]}>
            {x[1]} <small>{x[2]}</small>
          </button>
        ))}
      </div>
      {Qt.rpFilter !== 'all' && all.length > list.length ? (
        <p className="qtr-mute" role="status">
          {'Đang lọc: '}
          <b>{Qt.RST.find((x?: any) => x[0] === Qt.rpFilter)[1]}</b>
          {chuoi` · ${list.length} trong ${all.length} phản ánh. `}
          <button type="button" className="qtr-btn ghost sm" data-a="rpf" data-f="all">
            Xem tất cả
          </button>
        </p>
      ) : null}
      <section className="qtr-card flush" data-pgl="reports">
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl xep qtr-rp [&_td]:align-top" data-tour-at="rp-table">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Vị trí</th>
                <th>Loại</th>
                <th>Mô tả của học viên</th>
                <th>Trạng thái</th>
                <th className="act">
                  <span className="vh">Thao tác</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rong(
                P.rows.map((r: any, iK: number) => (
                  <tr key={iK}>
                    <td className="qtr-nowrap">{Qt.dtx(r.at)}</td>
                    <td>
                      {Qt.rpCourse(r) ? (
                        <>
                          <small className="qtr-mute">{Qt.rpCourse(r)}</small>
                          <br />
                        </>
                      ) : null}
                      <b>{r.where}</b>
                      {r.q ? (
                        <>
                          <br />
                          <small className="qtr-mute">{chuoi`Câu ${r.q}`}</small>
                        </>
                      ) : null}
                    </td>
                    <td>{r.reason}</td>
                    <td>
                      {r.text ? r.text : <span className="qtr-mute">(không có)</span>}
                      {r.name || r.phone ? (
                        <>
                          <br />
                          <small className="qtr-mute">
                            {chuoi`${r.name || 'Học viên'} gửi`}
                            {r.phone ? (
                              <>
                                {' · '}
                                <a href={chuoi`https://zalo.me/${r.phone}`} target="_blank" rel="noopener" title="Nhắn Zalo">
                                  {r.phone}
                                </a>
                              </>
                            ) : null}
                          </small>
                        </>
                      ) : null}
                    </td>
                    <td>
                      <Chon className="qtr-in qtr-st" data-rp={r.id} aria-label="Trạng thái">
                        {Qt.RST.map((x: any, iK: number) => (
                          <Muc key={iK} value={x[0]} selected={!!(r.status === x[0])}>
                            {x[1]}
                          </Muc>
                        ))}
                      </Chon>
                      {r.by && r.status !== 'new' ? (
                        <>
                          <br />
                          <small className="qtr-mute">{r.by}</small>
                        </>
                      ) : null}
                      {Qt.RP.list && !r._s ? (
                        <>
                          <br />
                          <small className="qtr-mute">Chỉ trên máy này</small>
                        </>
                      ) : null}
                    </td>
                    <td className="act">
                      <div className="qtr-ra">
                        {Qt.rpEdit(r) ? (
                          <a className="qtr-btn ghost sm" data-rpgo={r.id} href={Qt.rpEdit(r)}>
                            <Html h={Qt.IC.edit} />
                            {' Sửa câu này'}
                          </a>
                        ) : null}
                        <a className="qtr-btn ghost sm" href={Qt.appHref(r.link || '')} {...Qt.appTarget}>
                          <Html h={Qt.IC.ext} />
                          {' Xem trong app'}
                        </a>
                        <button className="qtr-btn ghost sm danger" data-a="rpdel" data-id={r.id}>
                          <Html h={Qt.IC.trash} />
                          {' Xóa'}
                        </button>
                      </div>
                    </td>
                  </tr>
                )),
              ) || (
                <tr>
                  <td colSpan={6} className="qtr-empty">
                    {all.length
                      ? Qt.rpFilter === 'new'
                        ? 'Không có phản ánh mới. Các phản ánh đã xử lý nằm ở bộ lọc khác.'
                        : 'Không có phản ánh nào ở trạng thái này.'
                      : 'Chưa có phản ánh nào. Khi học viên bấm nút “Phản ánh” ở một câu trong app, phản ánh sẽ hiện ở đây.'}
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

export function paceReport() {
  const P = A.pace,
    real = (A.store.get().pace || {}).s || [],
    realS = P.stats();
  const sample = realS.R == null,
    raw = sample ? Qt.paceSample() : real,
    S = sample ? P.stats(raw) : realS,
    V = P.valid(raw);
  const med = (L?: any) => {
    const a = L.slice().sort((x?: any, y?: any) => x - y),
      m = a.length >> 1;
    return a.length ? (a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2) : 0;
  };
  const x = (v?: any) => (v == null ? '–' : 'gấp ' + v.toFixed(1).replace('.', ','));
  const pct = (v?: any) => (v == null ? <span className="qtr-mute">không chấm</span> : chuoi`${Math.round(v * 100)}%`);
  const sec = (v?: any) => (v >= 60 ? A.fmt(Math.round(v)) : Math.round(v) + ' giây');
  const src = (kd?: any) => (kd[0] === 'l' ? 'Bài học' : 'Luyện tập');
  const look = (o?: any) =>
    o.slow && o.acc != null && o.acc < 0.7
      ? ['amb', 'Lâu và hay sai', 'Đề có thể khó hiểu hoặc đáp án gây tranh cãi. Đọc lại đề, đáp án, thêm giải thích.']
      : o.rushy
        ? ['amb', 'Hay làm vội', 'Học viên chọn nhanh rồi sai. Cân nhắc thêm gợi ý hoặc nhắc đọc kỹ.']
        : o.acc != null && o.acc < 0.6
          ? ['amb', 'Hay sai', 'Kiểm tra đáp án đúng, câu nhiễu có quá giống đáp án không.']
          : o.slow
            ? ['amb', 'Lâu hơn dự kiến', 'Nội dung dài hoặc hướng dẫn chưa rõ. Cân nhắc rút gọn, chia nhỏ.']
            : ['grn', 'Ổn', ''];
  const tag = (o?: any) => {
    const l = look(o);
    return (
      <span className={chuoi`qtr-tag ${l[0]}`} title={l[2] ? l[2] : undefined}>
        {l[1]}
      </span>
    );
  };
  const kinds = S.kinds.filter((k?: any) => k.enough).sort((a?: any, b?: any) => (b.Rk || 0) - (a.Rk || 0));
  const kindRows = rong(
    kinds.map((k: any, iK: number) => {
      const L = V.filter((s?: any) => s.kd === k.kd);
      return (
        <tr key={iK}>
          <td>
            <b>{k.name}</b>
          </td>
          <td>{src(k.kd)}</td>
          <td>{k.n}</td>
          <td>{sec(med(L.map((s?: any) => s.t)))}</td>
          <td>{x(k.Rk)}</td>
          <td>{pct(k.acc)}</td>
          <td className="qtr-nowrap">{tag(k)}</td>
        </tr>
      );
    }),
  );
  const where = (k?: any) => {
    const p = k.split(':');
    if (p[0] === 'l') {
      const si = Qt.W.VSTEP_SESSIONS.findIndex((x?: any) => x.id === p[1]),
        ses = Qt.W.VSTEP_SESSIONS[si];
      return ses
        ? {
            w: `Bài ${ses.no} · Phần ${+p[2] + 1} · ${A.sttMan && ses.parts[p[2]] ? 'Câu ' + A.sttMan(ses.parts[p[2]], parseInt(p[3], 10), +p[3].split('.')[1] || 0) : ''}`,
            ed: `#/soan/khoa-hoc/${A.MAIN_COURSE || 'vstep-b1ft'}/${si}/${p[2]}/${parseInt(p[3], 10)}`,
            app: A.url.lesson(p[1], +p[2]),
          }
        : null;
    }
    if (p[0] === 'q') {
      const mb = /^(.*)~(\d+)$/.exec(p[1]),
        ti = Qt.W.PRACTICE.findIndex((x?: any) => x.id === (mb ? mb[1] : p[1])),
        T = Qt.W.PRACTICE[ti];
      if (T && mb)
        return { w: `${T.title} · Phần ${+mb[2] + 1} · Câu ${+p[2] + 1}`, ed: Qt.enc('PRACTICE', [ti, 'blocks', +mb[2], 'qs', +p[2]]), app: A.url.exam(mb[1]) };
      return T ? { w: `${T.title} · Câu ${+p[2] + 1}`, ed: Qt.enc('PRACTICE', [ti, 'qs', +p[2]]), app: A.url.exam(p[1]) } : null;
    }
    return null;
  };
  const slowAt = Math.max(1.3, 1.6 * (S.R || 1));
  const by: any = {};
  V.forEach((s?: any) => {
    const id = s.k
      .split(':')
      .slice(0, s.k[0] === 'q' ? 3 : 4)
      .join(':');
    (by[id] = by[id] || []).push(s);
  });
  const acts = Object.keys(by)
    .map((id?: any) => {
      const L = by[id],
        g = L.filter((s?: any) => s.ok != null),
        r = med(L.map((s?: any) => s.t / s.e)),
        acc = g.length ? g.filter((s?: any) => s.ok).length / g.length : null,
        rush = L.filter(P.rushed).length;
      const o: any = { id, L, w: where(id), kd: L[0].kd, t: med(L.map((s?: any) => s.t)), r, acc, rush, slow: L.length >= 3 && r >= slowAt, rushy: rush >= 3 };
      o.score = (o.slow ? 2 : 0) + (acc != null && acc < 0.7 ? 2 : 0) + (o.rushy ? 1 : 0) + r / 10;
      return o;
    })
    .filter((a?: any) => a.w)
    .sort((a?: any, b?: any) => b.score - a.score)
    .slice(0, 12);
  const flagged = acts.filter((a?: any) => look(a)[1] !== 'Ổn').length;
  const actRows = rong(
    acts.map((a: any, iK: number) => (
      <tr key={iK}>
        <td style={css('min-width:220px')}>
          <b>{a.w.w}</b>
          <br />
          <small className="qtr-mute">{P.label(a.kd)}</small>
        </td>
        <td>{a.L.length}</td>
        <td>{sec(a.t)}</td>
        <td>{x(a.r)}</td>
        <td>{pct(a.acc)}</td>
        <td style={css('min-width:220px')}>
          {tag(a)}
          {look(a)[2] ? (
            <>
              <br />
              <small className="qtr-mute">{look(a)[2]}</small>
            </>
          ) : null}
        </td>
        <td className="act">
          <div className="qtr-ra">
            <a className="qtr-btn ghost sm" href={a.w.ed}>
              <Html h={Qt.IC.edit} />
              {' Sửa nội dung'}
            </a>
            <a className="qtr-ib" href={Qt.appHref(a.w.app)} {...Qt.appTarget} aria-label="Xem trong app">
              <Html h={Qt.IC.ext} />
            </a>
          </div>
        </td>
      </tr>
    )),
  );
  const tbl = (head?: any, rows?: any, empty?: any) => (
    <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
      <table className="qtr-tbl">
        <thead>
          <tr>
            {head.map((h: any, iK: number) => (
              <th key={iK} className={h === '' ? 'act' : undefined}>
                {h || <span className="vh">Thao tác</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows || (
            <tr>
              <td colSpan={head.length} className="qtr-empty">
                <Html h={empty} />
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
  const tiles: any = [
    ['Lượt làm đã ghi nhận', V.length],
    ['Câu nên xem lại', flagged],
    ['Dạng câu học viên làm lâu', kinds.filter((k?: any) => k.slow).length],
  ];
  const banner = sample ? (
    <section className="qtr-card border-[#F2C46D] bg-[#FFF8EA] text-14">
      <span className="qtr-tag amb">Số liệu mẫu</span>
      {chuoi` Vì chưa đủ lượt làm thật, bảng dưới đang dùng số liệu mẫu để bạn làm quen. Nút Sửa nội dung vẫn mở đúng câu thật. ${realS.need < 15 ? chuoi`Trên máy này đã có ${15 - realS.need}/15 lượt làm thật.` : ''} Khi app có máy chủ, số liệu của mọi học viên sẽ thay vào đây.`}
    </section>
  ) : null;
  const tech = (
    <details className="qtr-card qtr-grp">
      <summary>
        <b>Cách tính số liệu (dành cho kỹ thuật)</b>
      </summary>
      <div className="qtr-help">
        <p>
          App đo thời gian học viên thật sự thao tác trên mỗi trang bài học và mỗi câu Luyện nhanh, Luyện dạng (không tính lúc rời tab, đứng yên quá lâu; tải
          lại trang thì cộng tiếp). “So với dự kiến” = thời gian thật chia thời gian ước theo độ dài nội dung. Học viên không thấy đồng hồ, chỉ nhận gợi ý bằng
          lời.
        </p>
        <p>
          “Lâu hơn dự kiến”: trung vị chậm hơn 1,6 lần nhịp chung (và hơn 1,3 lần dự kiến). Cần ít nhất 15 lượt chung và 5 lượt cùng dạng. “Làm vội”: trả lời
          dưới 1/3 thời gian dự kiến mà sai, từ 3 lần trở lên.
        </p>
        <p>{chuoi`Bản demo chưa có máy chủ nên chỉ đọc được số liệu của trình duyệt này${Qt.APP_URL ? ' (trang quản trị chạy riêng không thấy số liệu của app)' : ''}. Cần backend: gửi lượt đo về máy chủ, gộp nhiều học viên, lấy trung vị của mọi học viên làm mốc cho từng câu. Xem docs/02-ghi-chu-tinh-nang.md, mục Nhịp học.`}</p>
      </div>
    </details>
  );
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Câu học viên hay vấp</h1>
          <p className="qtr-mute">Đây là những câu học viên làm lâu bất thường hoặc hay sai. Bạn dựa vào đó để sửa đề, thêm gợi ý hoặc giải thích rõ hơn.</p>
        </div>
      </div>
      {banner}
      <div className="qtr-stats">
        {tiles.map((t: any, iK: number) => (
          <div key={iK} className="qtr-stat">
            <small>{t[0]}</small>
            <b>{t[1]}</b>
          </div>
        ))}
      </div>
      <section className="qtr-card flush">
        <div className="qtr-ch">
          <h2>Câu nên xem lại trước</h2>
        </div>
        <p className="qtr-help">Xếp từ đáng xem nhất, kèm gợi ý nên sửa gì.</p>
        {tbl(['Vị trí', 'Lượt làm', 'Thời gian thường mất', 'So với dự kiến', 'Tỉ lệ đúng', 'Nhận xét', ''], actRows, 'Chưa có lượt làm nào.')}
      </section>
      <section className="qtr-card flush">
        <div className="qtr-ch">
          <h2>Theo dạng câu</h2>
        </div>
        <p className="qtr-help">Dạng câu nào cả lớp làm lâu hoặc hay sai, để xem lại cách ra đề của cả template.</p>
        {tbl(
          ['Dạng câu', 'Ở đâu', 'Lượt làm', 'Thời gian thường mất', 'So với dự kiến', 'Tỉ lệ đúng', 'Nhận xét'],
          kindRows,
          'Chưa dạng câu nào đủ 5 lượt làm.',
        )}
      </section>
      {tech}
    </>
  );
}

export function consults() {
  const all = A.consults().slice().reverse(),
    cnt = (k?: any) => all.filter((r?: any) => r.status === k).length;
  const list = Qt.csFilter === 'all' ? all : all.filter((r?: any) => r.status === Qt.csFilter),
    P = A.pager('consults', list, { admin: true, key: Qt.csFilter });
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Yêu cầu tư vấn</h1>
          <p className="qtr-mute">{chuoi`Khi học viên chọn “${(Qt.W.CONSULT || {}).title || 'Hỏi tư vấn trước'}” trong app, yêu cầu sẽ hiện ở đây. Dòng ghi "Qua Zalo" là học viên đã mở Zalo của trung tâm để nhắn trực tiếp. Dòng có số điện thoại là học viên chờ trung tâm gọi lại. Liên hệ xong, bạn đổi trạng thái để dễ theo dõi. Bản demo chưa có máy chủ nên bạn chỉ thấy yêu cầu gửi từ trình duyệt này${Qt.APP_URL ? ' (trang quản trị chạy riêng không thấy dữ liệu của app)' : ''}.`}</p>
        </div>
        <div className="qtr-ra">
          <a className="qtr-btn ghost" href={Qt.secHref('CONSULT')}>
            <Html h={Qt.IC.edit} />
            {' Sửa chữ, bật tắt'}
          </a>
        </div>
      </div>
      <div className="qtr-chips" data-tour-at="cs-filter" role="group" aria-label="Lọc theo trạng thái">
        {[['all', 'Tất cả', all.length]].concat(Qt.CST.map((x?: any) => [x[0], x[1], cnt(x[0])])).map((x: any, iK: number) => (
          <button key={iK} className="qtr-chip" data-a="csf" data-f={x[0]} aria-pressed={Qt.csFilter === x[0]}>
            {x[1]} <small>{x[2]}</small>
          </button>
        ))}
      </div>
      <section className="qtr-card flush" data-pgl="consults">
        <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
          <table className="qtr-tbl" data-tour-at="cs-table">
            <thead>
              <tr>
                <th>Gửi lúc</th>
                <th>Học viên</th>
                <th>Đang xem</th>
                <th>Muốn hỏi</th>
                <th>Trạng thái</th>
                <th className="act">
                  <span className="vh">Thao tác</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rong(
                P.rows.map((r: any, iK: number) => (
                  <tr key={iK}>
                    <td className="qtr-nowrap">{Qt.dtx(r.at)}</td>
                    <td>
                      <b>{r.name || ''}</b>
                      {r.via === 'zalo' ? (
                        <>
                          {r.name ? <br /> : null}
                          <span className="qtr-mute">Qua Zalo</span>
                        </>
                      ) : null}
                      {r.phone ? (
                        <>
                          <br />
                          <a className="qtr-mute" href={chuoi`tel:${r.phone}`}>
                            {r.phone}
                          </a>
                        </>
                      ) : null}
                    </td>
                    <td>{r.topic || ''}</td>
                    <td style={css('white-space:pre-line')}>{r.note ? r.note : <span className="qtr-mute">(không ghi)</span>}</td>
                    <td>
                      <Chon className="qtr-in qtr-st" data-cs={r.id} aria-label="Trạng thái">
                        {Qt.CST.map((x: any, iK: number) => (
                          <Muc key={iK} value={x[0]} selected={!!(r.status === x[0])}>
                            {x[1]}
                          </Muc>
                        ))}
                      </Chon>
                    </td>
                    <td className="act">
                      <div className="qtr-ra">
                        <button className="qtr-ib danger" data-a="csdel" data-id={r.id} aria-label="Xóa yêu cầu">
                          <Html h={Qt.IC.trash} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )),
              ) || (
                <tr>
                  <td colSpan={6} className="qtr-empty">
                    {all.length
                      ? Qt.csFilter === 'new'
                        ? 'Không có yêu cầu mới. Các yêu cầu đã liên hệ nằm ở bộ lọc khác.'
                        : 'Không có yêu cầu nào ở trạng thái này.'
                      : chuoi`Chưa có yêu cầu tư vấn nào. Khi học viên chọn “${(Qt.W.CONSULT || {}).title || 'Hỏi tư vấn trước'}” trong app, yêu cầu sẽ hiện ở đây.`}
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

export function search() {
  const nq = Qt.norm(Qt.q.trim()),
    out: any = [],
    dup: any = {};
  const walk = (key?: any, path?: any, v?: any) => {
    if (out.length >= 80) return;
    if (Qt.isScalar(v)) {
      if (v != null && Qt.norm(v).includes(nq)) out.push([key, path, String(v)]);
      return;
    }
    if (Array.isArray(v)) v.forEach((x?: any, i?: any) => walk(key, path.concat(i), x));
    else
      Object.keys(v).forEach((k?: any) => {
        if (Qt.norm(k).includes(nq) && Qt.isScalar(v[k]) === false) out.push([key, path.concat(k), k]);
        walk(key, path.concat(k), v[k]);
      });
  };
  Qt.KEYS.forEach((k?: any) => walk(k, [], Qt.W[k]));
  const target = (key?: any, path?: any) => {
    let p: any = path.slice(0, -1);
    while (p.length) {
      const par = Qt.get(key, p.slice(0, -1)),
        v = Qt.get(key, p);
      if (!Qt.isScalar(v) && !(Array.isArray(v) && v.every(Qt.isScalar)) && !(Array.isArray(v) && Array.isArray(par) && v.every(Qt.isScalar) && v.length <= 4))
        break;
      p = p.slice(0, -1);
    }
    return p;
  };
  const hl = (s?: any) => {
    const n = Qt.norm(s),
      i = n.indexOf(nq);
    if (i < 0) return s.slice(0, 140);
    const a = Math.max(0, i - 50);
    return (
      <>
        {(a ? '…' : '') + s.slice(a, i)}
        <mark>{s.slice(i, i + nq.length)}</mark>
        {s.slice(i + nq.length, i + nq.length + 80)}
        {s.length > i + nq.length + 80 ? '…' : ''}
      </>
    );
  };
  const pages: any = [],
    seen: any = {};
  const addPg = (id?: any, label?: any, old?: any) => {
    const sc = Qt.SEC[id];
    if (!sc || seen[id]) return;
    seen[id] = 1;
    const par = Qt.TAB_OF[id] && Qt.TAB_OF[id].id !== id ? Qt.TAB_OF[id] : null;
    pages.push({ href: Qt.secHref(id), where: [sc.g].concat(par && par.name !== sc.g ? [par.name] : []).join(' › '), name: sc.name, old });
  };
  Object.keys(Qt.SEC).forEach((id?: any) => {
    const sc = Qt.SEC[id];
    if (Qt.norm(sc.name).includes(nq) || Qt.norm(Qt.KEY_NAME[id] || '').includes(nq)) addPg(id, '');
    (sc.tabs || []).forEach(([l, t]: any) => {
      if (Qt.norm(l).includes(nq)) addPg(t, l);
    });
  });
  Object.keys(Qt.OLD_NAMES).forEach((n?: any) => {
    if (Qt.norm(n).includes(nq)) addPg(Qt.OLD_NAMES[n], n, n);
  });
  if (!Qt.PORTAL)
    Qt.VIEC()
      .filter((v?: any) => [v[0]].concat(v[3]).some((n?: any) => Qt.norm(n).includes(nq) || (nq.length > 4 && nq.includes(Qt.norm(n)))))
      .reverse()
      .forEach((v?: any) => pages.unshift({ href: v[1], where: v[2], name: v[0] }));
  Qt.modIds().forEach((mid?: any) => {
    if (Qt.norm(Qt.modName(mid)).includes(nq))
      pages.push({ href: '#/module/' + encodeURIComponent(mid), where: 'Nội dung học › Module', name: Qt.modName(mid) });
  });
  const dg = Qt.q.replace(/\D/g, ''),
    hit = (t?: any) => Qt.norm(t).includes(nq) || (dg.length >= 4 && String(t).replace(/\D/g, '').includes(dg)),
    ppl: any = [];
  if (!Qt.PORTAL) {
    ((A.ordAdmin && A.ordAdmin.list()) || []).forEach((o?: any) => {
      const t = [o.name, o.phone, o.email, o.ref || o.id].filter(Boolean).join(' · ');
      if (hit(t) || (nq.replace(/[^a-z0-9]/g, '').length > 3 && A.ordAdmin.hit(o, nq))) ppl.push(['orders', t, o.what, o.ref || o.id]);
    });
    A.consults().forEach((r?: any) => {
      const t = [r.name, r.phone, r.email].filter(Boolean).join(' · ');
      if (hit(t)) ppl.push(['consults', t, r.topic || r.want || '']);
    });
    (A.erAdmin ? A.erAdmin.list() : []).forEach((r?: any) => {
      const o = r.info || {},
        t = [o.fullName, o.phone, o.email, r.id].filter(Boolean).join(' · ');
      if (hit(t)) ppl.push(['examregs', t, r.exam || '']);
    });
    Qt.rpAll().forEach((r?: any) => {
      const t = [r.name, r.phone, r.email].filter(Boolean).join(' · ');
      if (t && hit(t)) ppl.push(['reports', t, r.note || r.text || '']);
    });
  }
  const pplHtml = ppl.length ? (
    <section className="qtr-card flush">
      <h3 className="qtr-res-h">Học viên, đơn</h3>
      <ul className="qtr-res">
        {ppl.slice(0, 20).map((x: any, iK: number) => (
          <li key={iK}>
            <a href={Qt.secHref(x[0])} data-ordq={x[3] ? x[3] : undefined}>
              <small>{Qt.SEC[x[0]].name}</small>
              <span>
                {hl(x[1])}
                {x[2] ? (
                  <>
                    {' '}
                    <small>{String(x[2]).slice(0, 80)}</small>
                  </>
                ) : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
  const pgHtml =
    pages.length && !Qt.PORTAL ? (
      <section className="qtr-card flush">
        <h3 className="qtr-res-h">Trang</h3>
        <ul className="qtr-res">
          {pages.slice(0, 12).map((x: any, iK: number) => (
            <li key={iK}>
              <a href={x.href}>
                <small>{x.where}</small>
                <span>
                  {hl(x.name)}
                  {x.old ? (
                    <>
                      {' '}
                      <small>
                        {'(tên cũ: '}
                        {hl(x.old)})
                      </small>
                    </>
                  ) : null}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    ) : null;
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>{chuoi`Kết quả tìm “${Qt.q}”`}</h1>
          <p className="qtr-mute">
            {A.ordAdmin && A.ordAdmin.state().need && !Qt.PORTAL ? (
              <>
                {'Chưa tìm trong đơn chuyển khoản vì máy này chưa nhập mật khẩu máy chủ. '}
                <a href={Qt.secHref('orders')}>Nhập mật khẩu</a>
                <br />
              </>
            ) : null}
            {chuoi`${ppl.length ? chuoi`${ppl.length} học viên, đơn; ` : ''}${pages.length ? chuoi`${pages.length} trang, ` : ''}${out.length >= 80 ? 'hơn 80' : out.length} kết quả trong nội dung.`}
          </p>
        </div>
      </div>
      {pplHtml}
      {pgHtml}
      <section className="qtr-card flush">
        <ul className="qtr-res">
          {rong(
            out.map(([k, p, s]: any, iK: number) => {
              const t = target(k, p),
                hs = [Qt.STUDIO_KEYS.includes(k) ? Qt.studioHash(k, p) : Qt.enc(k, t), s].join('|');
              if (dup[hs]) return null;
              dup[hs] = 1;
              return (
                <li key={iK}>
                  <a href={Qt.STUDIO_KEYS.includes(k) ? Qt.studioHash(k, p) : Qt.enc(k, t)} data-hl={Qt.q}>
                    <small>
                      {Qt.KEY_NAME[k] || k}
                      {t.map((x?: any, i?: any) => ' › ' + Qt.crumbLabel(k, t, i)).join('')}
                    </small>
                    <span>{hl(s)}</span>
                  </a>
                </li>
              );
            }),
          ) || <li className="qtr-empty">Không có trong nội dung bài.</li>}
        </ul>
      </section>
    </>
  );
}
