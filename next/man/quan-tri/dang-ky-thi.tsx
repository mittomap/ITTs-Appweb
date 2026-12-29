import { Fragment } from 'react';
import { Html } from '../nen/html';
import { pwBox, qtrBusy } from './chung';
import { form } from './form';
import { table } from './o-nhap';
import { A, Chon, chuoi, css, Muc, O, OVan, qua } from './nen';

/* Đăng ký thi. Dữ liệu và nút bấm: src/admin/examregs.js */
const Thi = qua('thiQt');

export function tag(id?: any) {
  return <span className={chuoi`tag er-t-${Thi.st(id).tone}`}>{Thi.name(Thi.st(id))}</span>;
}

export function okTag(r?: any) {
  return r.status === 'agree' && r.ok ? (
    <>
      {' '}
      <span className="tag er-t-grn">Học viên đã đồng ý</span>
    </>
  ) : null;
}

export function keyCard(at?: string) {
  return (
    <section className="qtr-card" data-tour-at={at} style={css('max-width:560px')}>
      <h2>Nhập mật khẩu máy chủ để xem đăng ký thi</h2>
      <p className="qtr-mute">
        <Html h={Thi.U().keyHint} />
      </p>
      <form data-eraform="key" className="qtr-ra">
        <label className="vh" htmlFor="era-key">
          Mật khẩu máy chủ
        </label>
        {pwBox(<O id="era-key" className="qtr-in" type="password" autoComplete="off" placeholder="Mật khẩu máy chủ" />, 'max-width:280px')}
        <button className="qtr-btn pri">Mở</button>
      </form>
      {Thi.X.err === 'key' ? (
        <p className="mq-err" role="alert">
          {Thi.errText('key')}
        </p>
      ) : null}
    </section>
  );
}

export function page(id?: any) {
  if (id) return one(id);
  Thi.X.ed = null;
  Thi.X.id = Thi.X.no = '';
  const H = Thi.U().secHref,
    need = !Thi.key() || Thi.X.err === 'key',
    L = Thi.list();
  if (!need && !Thi.X.list && !Thi.X.err) Thi.load(true);
  else if (!need) Thi.load();
  const head = (
    <div className="qtr-ph">
      <div>
        <h1>Đăng ký thi</h1>
        <p className="qtr-mute">
          Học viên gửi thông tin và tuần muốn thi. Bạn tìm lịch, gọi hoặc nhắn Zalo cho học viên, chốt xong thì ghi nơi thi, ngày thi vào đây để học viên thấy
          trong app.
        </p>
      </div>
      <div className="qtr-ra" data-tour-at="er-links">
        {need ? null : (
          <button type="button" className="qtr-btn ghost" data-era="reload">
            Tải lại
          </button>
        )}
        <a className="qtr-btn ghost" href={H('EXAM_CENTERS')}>
          Đơn vị tổ chức thi
        </a>
      </div>
    </div>
  );
  const chips: any = [['open', 'Đang xử lý']].concat(
    Thi.ST().map((s?: any) => [s.id, Thi.name(s)]),
    [['all', 'Tất cả']],
  );
  const M = L.filter((r?: any) => Thi.inF(r, Thi.X.f) && Thi.hit(r, Thi.X.q)),
    P = A.pager('examregs', M, { admin: true, key: Thi.X.f + Thi.X.q });
  const row = (r?: any) => {
    const i = r.info || {},
      d = r.date ? Thi.days(r.date) : null,
      fixed = r.date && ['agree', 'registered', 'scored'].includes(r.status);
    return (
      <tr>
        <td data-l="Gửi lúc" className="qtr-nowrap">
          {Thi.U().dtx(r.at)}
        </td>
        <td data-l="Học viên">
          <b>{i.fullName || ''}</b>
          {r.local || r.demo ? (
            <>
              {' '}
              <span className="tag t-gray">Mẫu</span>
            </>
          ) : null}
          <br />
          <small className="qtr-mute">{i.phone || ''}</small>
        </td>
        <td data-l="Kỳ thi">
          {r.exam}
          {r.level ? chuoi` ${r.level}` : ''}
          {r.test ? (
            <>
              <br />
              <small className="qtr-mute">{r.test}</small>
            </>
          ) : null}
        </td>
        <td data-l={fixed ? 'Đã chốt' : 'Muốn thi'}>
          {fixed ? (
            <>
              <b>{A.regDmy(r.date)}</b>
              {d >= 0 ? (
                <>
                  {' '}
                  <span className="qtr-mute">{chuoi`còn ${d} ngày`}</span>
                </>
              ) : null}
              <br />
              <small className="qtr-mute">{r.place}</small>
            </>
          ) : (
            <>
              {A.regWant(r, true)} {A.regSoon(r) && Thi.WAIT.includes(r.status) ? <span className="tag er-t-red">Gấp</span> : null}
              <br />
              <small className="qtr-mute">
                {r.city || ''}
                {r.need ? chuoi` · cần chứng chỉ trước ${A.regDmy(r.need)}` : ''}
              </small>
            </>
          )}
        </td>
        <td data-l="Trạng thái">
          {tag(r.status)}
          {okTag(r)}
          {r.by ? (
            <>
              <br />
              <small className="qtr-mute">{r.by}</small>
            </>
          ) : null}
        </td>
        <td className="act">
          <a className="qtr-btn ghost sm" href={H('examregs', r.id)}>
            Mở
          </a>
        </td>
      </tr>
    );
  };
  const wait = !need && !Thi.X.list && !Thi.X.err;
  return (
    <>
      {head}
      {need ? (
        L.length ? (
          keyCard()
        ) : (
          keyCard('er-filter')
        )
      ) : Thi.X.err ? (
        <section className="qtr-card">
          <p className="mq-err" role="alert">
            {Thi.errText(Thi.X.err)}
          </p>
        </section>
      ) : null}
      {need && !L.length ? null : (
        <>
          <div className="qtr-chips" data-tour-at="er-filter" role="group" aria-label="Lọc theo trạng thái">
            {chips.map(([f, t]: any, iK: number) => (
              <button key={iK} type="button" className="qtr-chip" data-era="f" data-v={f} aria-pressed={Thi.X.f === f}>
                {t} <small>{L.filter((r?: any) => Thi.inF(r, f)).length}</small>
              </button>
            ))}
            <label className="vh" htmlFor="era-q">
              Tìm đăng ký
            </label>
            <O id="era-q" className="qtr-in" data-eraq="" placeholder="Tìm tên, số điện thoại" value={Thi.X.q} style={css('max-width:240px')} />
          </div>
          {wait ? (
            <section className="qtr-card">{qtrBusy('Đang tải đăng ký thi…')}</section>
          ) : M.length ? (
            <section className="qtr-card flush" data-pgl="examregs">
              <table className="qtr-tbl xep">
                <thead>
                  <tr>
                    <th>Gửi lúc</th>
                    <th>Học viên</th>
                    <th>Kỳ thi</th>
                    <th>Lịch thi</th>
                    <th>Trạng thái</th>
                    <th className="act">
                      <span className="vh">Thao tác</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {P.rows.map((x: any, iK: number) => (
                    <Fragment key={iK}>{row(x)}</Fragment>
                  ))}
                </tbody>
              </table>
              <Html h={P.html} />
            </section>
          ) : (
            <section className="qtr-card">
              <p className="qtr-mute">
                {Thi.X.q
                  ? 'Không tìm thấy ai. Bạn thử số điện thoại, hoặc bấm Tất cả.'
                  : need
                    ? 'Bạn nhập mật khẩu ở trên thì thấy đăng ký học viên gửi.'
                    : L.length
                      ? 'Không có đăng ký nào ở mục này.'
                      : 'Chưa có đăng ký nào. Học viên gửi ở trang Đăng ký thi trong app thì hiện ở đây.'}
              </p>
            </section>
          )}
        </>
      )}
    </>
  );
}

export function one(id?: any) {
  if (Thi.X.id !== id) {
    Thi.X.id = id;
    Thi.X.no = '';
    Thi.X.ed = null;
  }
  const H = Thi.U().secHref,
    back = (
      <p>
        <a href={H('examregs')}>‹ Đăng ký thi</a>
      </p>
    ),
    r = Thi.list().find((x?: any) => x.id === id);
  if (!r) {
    const need = !Thi.key() || Thi.X.err === 'key';
    if (!need && !Thi.X.list && !Thi.X.err) {
      Thi.load(true);
      return (
        <>
          <div className="qtr-ph">
            <div>
              {back}
              <h1>Đăng ký thi</h1>
            </div>
          </div>
          <section className="qtr-card">{qtrBusy('Đang tải đăng ký thi…')}</section>
        </>
      );
    }
    return (
      <>
        <div className="qtr-ph">
          <div>
            {back}
            <h1>{need ? 'Đăng ký thi' : 'Không tìm thấy đăng ký này'}</h1>
            {need ? null : <p className="qtr-mute">{Thi.X.err ? Thi.errText(Thi.X.err) : 'Có thể học viên đã xóa.'}</p>}
          </div>
        </div>
        {need ? keyCard() : null}
      </>
    );
  }
  const v = Thi.val(r),
    i = r.info || {},
    inp = (k?: any, t?: any, ph?: any, type?: any) => (
      <label className="qtr-f">
        <span>{t}</span>
        <O className="qtr-in" data-erf={k} type={type || 'text'} value={v[k] || ''} placeholder={ph || ''} />
      </label>
    );
  const kv = (k?: any, x?: any) => (
    <div>
      <span>{k}</span>
      <b>{x}</b>
    </div>
  );
  return (
    <>
      <div className="qtr-ph">
        <div>
          {back}
          <h1>
            {i.fullName || ''} {tag(r.status)}
            {okTag(r)}
            {A.regSoon(r) && Thi.WAIT.includes(r.status) ? (
              <>
                {' '}
                <span className="tag er-t-red">Gấp</span>
              </>
            ) : null}
          </h1>
          <p className="qtr-mute">{chuoi`${[r.exam, r.level, r.test].filter(Boolean).join(' · ')} · gửi lúc ${Thi.U().dtx(r.at)}${r.local ? ' · chỉ nằm trên máy này' : r.demo ? ' · tài khoản mẫu' : ''}`}</p>
        </div>
        <div className="qtr-ra">
          {/^0\d{9}$/.test(i.phone || '') ? (
            <>
              <a className="qtr-btn ghost" href={chuoi`tel:${i.phone}`}>{chuoi`Gọi ${i.phone}`}</a>
              <button type="button" className="qtr-btn ghost" data-era="zalo">
                Nhắn Zalo
              </button>
            </>
          ) : null}
          <button type="button" className="qtr-ib danger" data-era="rm" aria-label="Xóa đăng ký">
            <Html h={Thi.U().IC.trash} />
          </button>
        </div>
      </div>
      <div className="er-qtr-grid grid grid-cols-[minmax(300px,1fr)_minmax(320px,1.3fr)] gap-4 [align-items:start] max-900:grid-cols-[1fr]">
        <div className="flex flex-col gap-4">
          <section className="qtr-card">
            <h2>Học viên muốn</h2>
            <div className="er-kv">
              <Html h={A.regWantRows(r)} />
            </div>
          </section>
          <section className="qtr-card" data-tour-at="er-update">
            <h2>Cập nhật cho học viên</h2>
            <label className="qtr-f">
              <span>Trạng thái</span>
              <Chon className="qtr-in" data-erf="status">
                {Thi.ST().map((x: any, iK: number) => (
                  <Muc key={iK} value={x.id} selected={!!(v.status === x.id)}>
                    {Thi.name(x)}
                  </Muc>
                ))}
              </Chon>
            </label>
            {inp('place', 'Nơi thi', 'Ví dụ: Trường ĐH Sư phạm TP.HCM, 280 An Dương Vương')}
            <div className="grid grid-cols-[1fr_1fr] gap-2.5">
              {inp('date', 'Ngày thi', '', 'date')}
              {inp('time', 'Giờ, phòng thi', 'Ví dụ: 7:30, phòng 302')}
            </div>
            <div className="grid grid-cols-[1fr_1fr] gap-2.5">
              {inp('fee', 'Lệ phí thi', 'Ví dụ: 1.800.000đ')}
              {inp('sbd', 'Số báo danh')}
            </div>
            {v.status === 'scored' || v.score ? inp('score', 'Điểm thi', r.exam === 'APTIS' ? 'Ví dụ: 152/200, B2' : 'Ví dụ: 6.5, bậc 4 (B2)') : null}
            <label className="qtr-f">
              <span>Lời nhắn (học viên đọc được)</span>
              <OVan
                className="qtr-in"
                data-erf="msg"
                rows={3}
                maxLength={800}
                placeholder="Ví dụ: Trường còn đợt 17/1, lệ phí 1.800.000đ. Bạn thi được ngày này không?"
                value={v.msg || ''}
              />
            </label>
            <label className="qtr-f">
              <span>Tên bạn</span>
              <O className="qtr-in" data-erwho="" maxLength={60} autoComplete="name" placeholder="Ví dụ: Hoa" value={Thi.me()} />
            </label>
            <div className="qtr-ra">
              <button type="button" className="qtr-btn pri" data-era="save">
                Lưu cập nhật
              </button>
            </div>
          </section>
        </div>
        <section className="qtr-card">
          <div className="qtr-ch">
            <h2>Thông tin cá nhân</h2>
            <div className="qtr-ra">
              <button type="button" className="qtr-btn ghost sm" data-era="copy">
                Chép để điền đơn
              </button>
            </div>
          </div>
          <div className="er-kv">
            {kv(
              A.regLabel('idNo'),
              r.loiSo ? (
                <>Chưa đọc được số đã lưu. Bạn báo người phụ trách kỹ thuật.</>
              ) : (
                <>
                  {Thi.X.no || A.regMask(i.idNo)}{' '}
                  <button type="button" className="qtr-btn ghost sm" data-era="no">
                    {Thi.X.no ? 'Ẩn' : 'Hiện'}
                  </button>
                </>
              ),
            )}
            <Html h={A.regInfoRows(Object.assign({}, i, { idNo: '' }), r.exam)} />
          </div>
          {(r.xem || []).length ? (
            <p className="qtr-mute">{chuoi`Đã xem số giấy tờ: ${r.xem
              .slice(-3)
              .reverse()
              .map((x?: any) => (x.by || '?') + ', ' + Thi.U().dtx(x.at))
              .join('; ')}`}</p>
          ) : null}
        </section>
      </div>
      <section className="qtr-card flush">
        <table className="qtr-tbl">
          <thead>
            <tr>
              <th>Thời gian</th>
              <th>Trạng thái</th>
              <th>Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            {(r.hist || [])
              .slice()
              .reverse()
              .map((h: any, iK: number) => (
                <tr key={iK}>
                  <td className="qtr-nowrap">{Thi.U().dtx(h.at)}</td>
                  <td>{tag(h.s)}</td>
                  <td>{h.note || ''}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
