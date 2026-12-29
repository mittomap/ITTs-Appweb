import { Html } from '../nen/html';
import { pwBox, qtrBusy } from './chung';
import { form } from './form';
import { search } from './trang';
import { A, chuoi, css, O, OVan, rong, qua } from './nen';

/* Bài học viên nộp. Dữ liệu và nút bấm: src/admin/homework.js */
const Bai = qua('baiQt');

export function gate() {
  if (!Bai.PORTAL && (!Bai.key() || Bai.X.err === 'key'))
    return (
      <section className="qtr-card" style={css('max-width:560px')}>
        <h2>Nhập mật khẩu máy chủ để xem bài nộp</h2>
        <p className="qtr-mute">
          <Html h={Bai.U().keyHint} />
        </p>
        <form data-hwaform="key" className="qtr-ra">
          <label className="vh" htmlFor="hwa-key">
            Mật khẩu máy chủ
          </label>
          {pwBox(<O id="hwa-key" className="qtr-in" type="password" autoComplete="off" placeholder="Mật khẩu máy chủ" />, 'max-width:280px')}
          <button className="qtr-btn pri">Mở</button>
        </form>
        {Bai.X.err === 'key' ? (
          <p className="mq-err" role="alert">
            Mật khẩu chưa đúng.
          </p>
        ) : null}
      </section>
    );
  if (Bai.X.list) return null;
  Bai.load();
  return Bai.X.err ? (
    <section className="qtr-card">
      <p>
        {Bai.PORTAL && Bai.X.err === 'key'
          ? 'Tài khoản dùng thử không xem được bài của học viên. Đăng nhập bằng mã riêng của bạn.'
          : Bai.errText({ error: Bai.X.err })}
      </p>
      {Bai.PORTAL && Bai.X.err === 'key' ? (
        <button type="button" className="qtr-btn" data-a="mplogout">
          Đăng xuất để vào bằng mã riêng
        </button>
      ) : (
        <button type="button" className="qtr-btn ghost" data-hwa="reload">
          Thử lại
        </button>
      )}
    </section>
  ) : (
    <section className="qtr-card">{qtrBusy('Đang tải bài nộp…')}</section>
  );
}

export function tag(x?: any) {
  const [, c, t] = x.k === 'd' ? ['', 'grn', 'Đã nhận'] : Bai.H.state(x);
  return <span className={chuoi`tag er-t-${c}`}>{t}</span>;
}

export function table() {
  const q = Bai.X.q.trim().toLowerCase(),
    D = Bai.X.f === 'docs',
    M = Bai.X.list.filter((x?: any) => Bai.inF(x, Bai.X.f) && (!q || [x.name, x.tt, x.bt, Bai.cname(x.cid)].join(' ').toLowerCase().includes(q)));
  if (Bai.X.f === 'sent') M.reverse();
  const R = A.pager('hwa', M, { admin: true, key: Bai.X.f + '|' + q });
  return (
    <section className="qtr-card flush" data-pgl="hwa">
      <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng bài nộp, cuộn ngang để xem thêm">
        <table className="qtr-tbl afa-tb max-700:block max-700:w-full max-700:min-w-0 max-700:[&_thead]:hidden max-700:[&_tbody]:block max-700:[&_tbody]:w-full max-700:[&_tbody]:min-w-0 max-700:[&_tr]:block max-700:[&_tr]:w-full max-700:[&_tr]:min-w-0">
          <thead>
            <tr>
              <th>Học viên</th>
              <th>{D ? 'Tài liệu' : 'Bài'}</th>
              <th>Bài học</th>
              <th>Lúc</th>
              <th>Trạng thái</th>
              {D ? null : <th />}
            </tr>
          </thead>
          <tbody>
            {rong(
              R.rows.map((x: any, iK: number) => (
                <tr key={iK}>
                  <td>
                    <b>{x.name}</b>
                    {x.demo ? (
                      <>
                        {' '}
                        <span className="tag">Tài khoản mẫu</span>
                      </>
                    ) : null}
                  </td>
                  <td data-l={D ? 'Tài liệu' : 'Bài'}>
                    <span>
                      {x.tt}
                      {x.n > 1 ? (
                        <>
                          {' '}
                          <span className="qtr-mute">{chuoi`· nộp lần ${x.n}`}</span>
                        </>
                      ) : null}
                    </span>
                  </td>
                  <td data-l="Bài học">
                    <span>{Bai.cname(x.cid)}</span>
                    <br />
                    <span className="qtr-mute">{x.bt}</span>
                  </td>
                  <td data-l="Lúc">
                    <span>{Bai.H.when(x.at)}</span>
                  </td>
                  <td data-l="Trạng thái">
                    <span>
                      {tag(x)}
                      {x.gat && x.sc != null ? (
                        <>
                          {' '}
                          <b>{chuoi`${Bai.H.num(x.sc)}/${Bai.H.num(x.max)}`}</b>
                        </>
                      ) : null}
                    </span>
                  </td>
                  {D ? null : (
                    <td className="act">
                      <button type="button" className={chuoi`qtr-btn ${x.gat ? 'ghost' : 'pri'} sm`} data-hwa="open" data-id={x.id}>
                        {x.gat ? 'Xem, sửa điểm' : 'Chấm bài'}
                      </button>
                    </td>
                  )}
                </tr>
              )),
            ) || (
              <tr>
                <td colSpan={6}>
                  <p className="qtr-mute">
                    {q ? (
                      <>Không có kết quả phù hợp.</>
                    ) : Bai.X.f === 'sent' ? (
                      Bai.PORTAL ? (
                        <>Chưa có bài nào chờ chấm. Bài thầy giao do quản trị soạn ở từng bài học. Muốn giao thêm, bạn gửi đề bài cho quản trị nhé.</>
                      ) : (
                        <>
                          {'Chưa có bài nào chờ chấm. Muốn giao bài thì mở '}
                          <a href={Bai.goTask()} data-hwa="soan">
                            thẻ Bài thầy giao trong trình soạn
                          </a>
                          , chọn đúng khóa và bài học.
                        </>
                      )
                    ) : D ? (
                      <>Chưa có học viên nào nhận tài liệu.</>
                    ) : (
                      <>Chưa có bài nào ở mục này.</>
                    )}
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Html h={R.html} />
    </section>
  );
}

export function panel(x?: any) {
  const t = Bai.task(x),
    D = Bai.X.d,
    i = Bai.X.list.filter((y?: any) => Bai.inF(y, 'sent') && y.id !== x.id).length;
  const same = Bai.X.list.filter((y?: any) => y.who === x.who).length;
  return (
    <>
      <div className="qtr-ph">
        <div>
          <button type="button" className="qtr-btn ghost sm" data-hwa="back" style={css('margin-bottom:10px')}>
            Về danh sách
          </button>
          <h1>{x.tt}</h1>
          <p className="qtr-mute">
            {[x.name, Bai.cname(x.cid), x.bt, 'nộp lúc ' + Bai.H.when(x.at) + (x.n > 1 ? ' (lần ' + x.n + ')' : '')].filter(Boolean).join(' · ')} {tag(x)}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)] gap-4 [align-items:start] max-860:grid-cols-[minmax(0,1fr)] [&_form]:flex [&_form]:flex-col [&_form]:gap-3">
        <section className="qtr-card">
          {x.de || (t && t.text) ? (
            <>
              <h2>Đề bài</h2>
              <p className="hw-text bg-[color:var(--qtr-soft,#F6F7F9)] rounded-12 px-3.5 py-3 mx-0 mt-0 mb-3.5">{x.de || t.text}</p>
            </>
          ) : null}
          {t && t.url && Bai.H.safe(t.url) ? (
            <p>
              <a href={Bai.H.safe(t.url)} target="_blank" rel="noopener noreferrer">
                Mở link đề bài
              </a>
            </p>
          ) : null}
          <h2>Bài làm</h2>
          {x.text ? <p className="hw-text max-w-[70ch] leading-[1.65]">{x.text}</p> : null}
          {x.link ? (
            <p>
              <a href={Bai.H.safe(x.link)} target="_blank" rel="noopener noreferrer">
                {x.link}
              </a>
            </p>
          ) : null}
          {x.img ? <div className="hw-imgs flex flex-wrap gap-2.5 mt-2" id="hwa-imgs" /> : null}
          {(x.old || []).length ? (
            <details>
              <summary>Các lần chấm trước</summary>
              {x.old.map((o: any, iK: number) => (
                <p key={iK} className="hw-text">
                  {o.sc != null ? (
                    <>
                      <b>{chuoi`${Bai.H.num(o.sc)}/${Bai.H.num(o.max)}`}</b>
                      {' · '}
                    </>
                  ) : null}
                  {chuoi`${o.by || ''} · ${Bai.H.when(o.gat)}${
                    o.note
                      ? chuoi`
${o.note}`
                      : ''
                  }${
                    o.text || o.link
                      ? chuoi`
Bài nộp lần đó:
${[o.text, o.link].filter(Boolean).join('\n')}`
                      : ''
                  }`}
                </p>
              ))}
            </details>
          ) : null}
          {Bai.PORTAL ? null : (
            <details className="mt-4 [&_summary]:cursor-pointer [&_summary]:text-14 [&_summary]:text-mute">
              <summary>Xóa theo yêu cầu của học viên</summary>
              <p className="qtr-mute">{chuoi`Xóa hẳn khỏi máy chủ, kể cả ảnh, không lấy lại được. Học viên từng nộp ở máy khác thì tìm theo tên để xóa thêm, vì mỗi máy là một mã riêng (mã này: ${x.who || ''}).`}</p>
              <div className="qtr-ra" style={css('justify-content:flex-start')}>
                <button type="button" className={chuoi`qtr-btn ${Bai.X.xoa === 'mot' ? 'danger' : 'ghost'} sm`} data-hwa="del">
                  {Bai.X.xoa === 'mot' ? 'Bấm lần nữa để xóa hẳn' : 'Xóa bài này'}
                </button>
                <button type="button" className={chuoi`qtr-btn ${Bai.X.xoa === 'het' ? 'danger' : 'ghost'} sm`} data-hwa="del" data-all="1">
                  {Bai.X.xoa === 'het' ? 'Bấm lần nữa để xóa hẳn' : chuoi`Xóa hết ${same} mục của ${x.name}`}
                </button>
              </div>
            </details>
          )}
        </section>
        <form className="qtr-card" data-hwaform="grade">
          <h2>Chấm bài</h2>
          <div className="qtr-f">
            <label htmlFor="hwa-sc">{chuoi`Điểm (thang ${Bai.H.num(D.max)})`}</label>
            <O id="hwa-sc" className="qtr-in" inputMode="decimal" autoComplete="off" data-hwaf="sc" value={D.sc} style={css('max-width:140px')} />
          </div>
          <div className="qtr-f">
            <label htmlFor="hwa-note">Nhận xét cho học viên</label>
            <OVan
              id="hwa-note"
              className="qtr-in"
              rows={7}
              maxLength={3000}
              data-hwaf="note"
              placeholder="Điểm tốt, chỗ cần sửa, việc nên làm tiếp"
              value={D.note}
            />
          </div>
          <label className="qtr-sw">
            <O type="checkbox" data-hwaf="again" checked={!!D.again} />
            <i />
            <span>Cho học viên sửa và nộp lại</span>
          </label>
          {Bai.PORTAL ? null : (
            <div className="qtr-f">
              <label htmlFor="hwa-by">Tên người chấm học viên thấy</label>
              <O id="hwa-by" className="qtr-in" maxLength={60} data-hwaf="by" value={D.by} placeholder="The Tutors" />
            </div>
          )}
          {Bai.X.fe ? (
            <p className="mq-err" role="alert">
              {Bai.X.fe}
            </p>
          ) : null}
          <div className="qtr-ra">
            <button className="qtr-btn pri" type="submit">
              Lưu điểm
            </button>
            {i ? <span className="qtr-mute">{chuoi`Còn ${i} bài chờ chấm`}</span> : null}
          </div>
          <p className="qtr-mute">Đang mở trang thì học viên thấy sau khoảng một phút, không thì thấy khi mở lại app.</p>
        </form>
      </div>
    </>
  );
}

export function page() {
  const g = gate();
  if (!g && Date.now() - Bai.X.at > 60000) setTimeout(Bai.load, 0);
  const x = Bai.X.list && Bai.X.cur && Bai.X.list.find((y?: any) => y.id === Bai.X.cur);
  if (!g && x && Bai.X.d) {
    setTimeout(() => {
      const b = document.getElementById('hwa-imgs');
      if (b) Bai.H.loadImgs(b, x, { key: Bai.key() });
    }, 0);
    return panel(x);
  }
  return (
    <>
      <div className="qtr-ph" data-tour-at="hw-head">
        <div>
          <h1>Bài học viên nộp</h1>
          <p className="qtr-mute">Bài thầy giao ở cuối mỗi bài học: xem bài, chấm điểm, nhận xét. Điểm và nhận xét hiện ở trang cuối bài học của học viên.</p>
        </div>
        {Bai.X.list && !g ? (
          <div className="qtr-ra">
            <button type="button" className="qtr-btn ghost" data-hwa="reload">
              Tải lại
            </button>
          </div>
        ) : null}
      </div>
      {g || (
        <>
          <div className="qtr-chips" role="group" aria-label="Lọc theo trạng thái">
            {Bai.FIL.map(([k, t]: any, iK: number) => (
              <button key={iK} type="button" className="qtr-chip" aria-pressed={Bai.X.f === k} data-hwa="f" data-v={k}>
                {t} <small>{Bai.X.list.filter((y?: any) => Bai.inF(y, k)).length}</small>
              </button>
            ))}
          </div>
          <div className="qtr-ra" style={css('margin:12px 0;justify-content:flex-start')}>
            <label className="vh" htmlFor="hwa-q">
              Tìm
            </label>
            <O
              id="hwa-q"
              className="qtr-in"
              type="search"
              placeholder="Tìm tên học viên, bài, bài học, khóa"
              value={Bai.X.q}
              data-hwaq=""
              style={css('max-width:360px')}
            />
          </div>
          <div id="hwa-tb">{table()}</div>
        </>
      )}
    </>
  );
}
