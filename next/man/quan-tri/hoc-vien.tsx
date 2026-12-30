import { Html } from '../nen/html';
import { crumbHtml, keyForm, qtrBusy } from './chung';
import { A, chuoi, css, O, Qt, qua } from './nen';

/* Học viên: danh sách tài khoản, trang một học viên. Dữ liệu và nút bấm: src/admin/hoc-vien.js */
const Hv = qua('hvQt');
const mauTt: any = { co: ['er-t-grn', 'Đang có gói'], het: ['er-t-gray', 'Đã hết hạn'], chua: ['er-t-gray', 'Chưa có gói'], cu: ['er-t-gray', 'Chưa rõ hạn'] };
const Tag = ({ m, t }: { m: string; t: string }) => <span className={'tag ' + m}>{t}</span>;

/* Chưa nhập mật khẩu, lỗi mạng, đang tải: dùng chung hai màn */
function cho(err: string, xong: boolean) {
  if (!Hv.key() || err === 'key')
    return (
      <section className="qtr-card max-w-[560px]">
        <h2>Nhập mật khẩu máy chủ để xem học viên</h2>
        <p className="qtr-mute mt-1.5 mb-3">
          <Html h={Hv.U().keyHint} />
        </p>
        {keyForm()}
        {err === 'key' ? (
          <p className="mq-err" role="alert">
            {Hv.errText('key')}
          </p>
        ) : null}
      </section>
    );
  if (err)
    return (
      <section className="qtr-card">
        <p className="mb-3">{Hv.errText(err)}</p>
        <button type="button" className="qtr-btn ghost" data-hv="tai">
          Thử lại
        </button>
      </section>
    );
  return xong ? null : <section className="qtr-card">{qtrBusy('Đang tải…')}</section>;
}

export function hocVien() {
  Hv.moDs();
  const X = Hv.X,
    c = cho(X.err, !!X.ds),
    sdt = Hv.so(X.q);
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Học viên</h1>
          <p className="qtr-mute">Tìm tài khoản để xem gói, cấp hoặc thu hồi gói, đặt lại mật khẩu. Mã tài trợ quản lý ở Quản trị web.</p>
        </div>
        {Hv.key() && !X.err ? (
          <div className="qtr-ra">
            <button type="button" className="qtr-btn ghost" data-hv="tai">
              Tải lại
            </button>
          </div>
        ) : null}
      </div>
      {c && X.err ? (
        c
      ) : !Hv.key() ? (
        c
      ) : (
        <>
          <label className="vh" htmlFor="hv-q">
            Tìm học viên
          </label>
          <O id="hv-q" type="search" className="qtr-in max-w-[420px]" data-hvq="" placeholder="Tìm số điện thoại hoặc họ tên" autoComplete="off" value={X.q} />
          <div className="qtr-chips" role="group" aria-label="Lọc học viên" data-tour-at="hv-loc">
            {Hv.LOC.filter(([k]: any) => k !== 'cu' || X.dem.cu || X.loc === 'cu').map(([k, t]: any) => (
              <button key={k} type="button" className="qtr-chip" data-hv="loc" data-v={k} aria-pressed={X.loc === k}>
                {t} <small>{X.dem[k] || 0}</small>
              </button>
            ))}
          </div>
          {!X.ds ? (
            c
          ) : X.ds.length ? (
            <section className="qtr-card flush" data-tour-at="hv-ds">
              <table className="qtr-tbl xep">
                <thead>
                  <tr>
                    <th>Học viên</th>
                    <th>Gói</th>
                    <th>Tình trạng</th>
                    <th>App lưu gần nhất</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {X.ds.map((r: any) => (
                    <tr key={r.sdt}>
                      <td>
                        <b>{r.ten || 'Chưa có tên'}</b>
                        <br />
                        <span className="qtr-mute">{r.sdt}</span>
                      </td>
                      <td>{r.what ? r.what.split('; ').map((x: string) => <div key={x}>{x}</div>) : <span className="qtr-mute">Chưa có gói</span>}</td>
                      <td>
                        <span className="flex flex-wrap gap-1.5">
                          {r.khoa ? <Tag m="er-t-red" t="Tạm khóa" /> : <Tag m={mauTt[r.tt][0]} t={mauTt[r.tt][1]} />}
                          {r.cho ? <Tag m="er-t-amb" t="Chờ app nhận" /> : null}
                        </span>
                      </td>
                      <td>
                        <span className="qtr-nowrap">{Hv.when(r.luu)}</span>
                      </td>
                      <td className="act">
                        <button type="button" className="qtr-btn ghost sm" data-hv="mo" data-p={r.sdt} aria-label={chuoi`Mở tài khoản ${r.ten || r.sdt}`}>
                          Mở
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ) : (
            <section className="qtr-card">
              {sdt && !X.busy && !X.dem.tat ? (
                <>
                  <p className="mb-3">
                    Số <b>{sdt}</b> chưa có tài khoản. Bạn có thể cấp gói trước, học viên tạo tài khoản bằng số này là nhận.
                  </p>
                  <button type="button" className="qtr-btn ghost" data-hv="mo" data-p={sdt}>
                    Mở số này
                  </button>
                </>
              ) : (
                <p className="qtr-mute">{X.busy ? 'Đang tìm…' : X.q.trim() ? 'Không tìm thấy học viên nào. Bạn thử số điện thoại, hoặc chỉ gõ tên.' : 'Chưa có học viên nào ở mục này.'}</p>
              )}
            </section>
          )}
          {X.ds && X.ds.length < X.tong ? (
            <button type="button" className="qtr-btn ghost self-start" data-hv="them">
              {chuoi`Xem thêm (đang hiện ${X.ds.length} trên ${X.tong})`}
            </button>
          ) : null}
        </>
      )}
    </>
  );
}

const VIEC: any = { cap: 'Trung tâm cấp', thu: 'Thu hồi', don: 'Mua trên app', afi: 'Mã tài trợ' };
const ST: any = { wait: ['er-t-amb', 'Chờ tiền'], paid: ['er-t-grn', 'Đã nhận tiền'], off: ['er-t-gray', 'Đã hủy'] };

export function hocVienXem() {
  Hv.moHv();
  const X = Hv.X,
    h = X.hv,
    dau = (t: string) => crumbHtml([['Học viên', Qt.secHref('hocvien')], [t]]);
  if (!X.sdt)
    return (
      <>
        {dau('Tài khoản')}
        <section className="qtr-card">
          <p className="mb-3">Bạn chưa chọn học viên nào.</p>
          <a className="qtr-btn ghost" href={Qt.secHref('hocvien')}>
            Tìm học viên
          </a>
        </section>
      </>
    );
  if (!h || X.hvErr)
    return (
      <>
        {dau(X.sdt)}
        <div className="qtr-ph">
          <h1>{X.sdt}</h1>
        </div>
        {cho(X.hvErr, false)}
      </>
    );
  const kv = [
    ['Số đăng nhập', X.sdt],
    ['Tạo tài khoản', Hv.when(h.tao)],
    ['App lưu lên gần nhất', Hv.when(h.luu)],
    ['Bài đã xong', h.hoc ? h.hoc.xong : 0],
    ['Ngày học gần nhất', h.hoc && h.hoc.hoc ? A.fmtDate(h.hoc.hoc + 'T00:00:00') : 'Chưa học'],
    ['Thiết bị đang đăng nhập', chuoi`${h.may} trên 3`],
  ];
  return (
    <>
      {dau(h.co ? h.ten || X.sdt : X.sdt)}
      <div className="qtr-ph">
        <div>
          <h1>
            {h.co ? h.ten || 'Chưa có tên' : X.sdt}
            {h.khoa ? <Tag m="er-t-red" t="Tạm khóa" /> : null}
          </h1>
          <p className="qtr-mute">{h.co ? X.sdt : 'Số này chưa có tài khoản. Cấp gói trước được, học viên tạo tài khoản bằng số này là nhận.'}</p>
        </div>
        <div className="qtr-ra">
          <button type="button" className="qtr-btn ghost" data-hv="tai">
            Tải lại
          </button>
          <a className="qtr-btn ghost" href={chuoi`https://zalo.me/${X.sdt}`} target="_blank" rel="noopener">
            Nhắn Zalo
          </a>
          <button type="button" className="qtr-btn pri" data-hv="cap">
            Cấp gói
          </button>
        </div>
      </div>
      {h.khoa ? (
        <div className="exp-note bad" role="status">
          <p>
            <b>{chuoi`Tạm khóa từ ${Hv.when(h.khoa.at)}${h.khoa.by ? ', ' + h.khoa.by : ''}.`}</b> {chuoi`Lý do: ${h.khoa.ly}`}
          </p>
          <button type="button" className="qtr-btn ghost sm" data-hv="khoa">
            Mở khóa
          </button>
        </div>
      ) : null}
      {h.co ? (
        <section className="qtr-card flush hv-the" data-tour-at="hv-goi">
          <div className="qtr-ch">
            <h2>Gói đang có</h2>
          </div>
          {h.goi.length ? (
            <table className="qtr-tbl xep">
              <thead>
                <tr>
                  <th>Gói</th>
                  <th>Hạn</th>
                  <th>Nguồn</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {h.goi.map((g: any, i: number) => (
                  <tr key={i}>
                    <td>
                      <b>{g.t}</b>
                    </td>
                    <td>
                      {g.dong ? (
                        <Tag m="er-t-gray" t={chuoi`Đã thu hồi ${Hv.when(g.dong)}`} />
                      ) : (
                        <>
                          {g.ngay ? <div>{chuoi`Còn ${g.ngay[0]} trên ${g.ngay[1]} ngày`}</div> : null}
                          {g.han ? <div>{chuoi`${g.ngay ? 'Dùng trước ' : ''}${g.han}${g.het || !g.con || g.ngay ? '' : `, còn ${g.con} ngày`}`}</div> : null}
                          {g.het && !g.ngay ? <Tag m="er-t-gray" t="Đã hết hạn" /> : null}
                        </>
                      )}
                    </td>
                    <td>{g.ng.length ? g.ng.map((x: string) => <div key={x}>{x}</div>) : <span className="qtr-mute">{g.het ? '' : 'Chưa rõ'}</span>}</td>
                    <td className="act">
                      {g.cho ? (
                        <Tag m="er-t-amb" t="Chờ app đóng gói" />
                      ) : g.het ? null : (
                        <button type="button" className="qtr-btn ghost sm" data-hv="thu" data-i={i} aria-label={chuoi`Thu hồi ${g.t}`}>
                          Thu hồi
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {h.buoi.map(([t, m]: any, i: number) => (
                  <tr key={'b' + i}>
                    <td>
                      <b>{t}</b>
                    </td>
                    <td>
                      <span className="qtr-mute">Xem số buổi đã học ở bảng theo dõi</span>
                    </td>
                    <td>{chuoi`Mã tài trợ ${m}`}</td>
                    <td className="act" />
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="qtr-mute hv-trong">{h.hoc && !h.loi ? 'Chưa có gói nào.' : chuoi`Chưa đọc được dữ liệu trong app. Lần lưu gần nhất ghi: ${h.what || 'chưa có gói'}.`}</p>
          )}
        </section>
      ) : null}
      <section className="qtr-card flush hv-the" data-tour-at="hv-ls">
        <div className="qtr-ch">
          <h2>Lịch sử</h2>
        </div>
        {h.ls.length ? (
          <table className="qtr-tbl xep">
            <thead>
              <tr>
                <th>Lúc</th>
                <th>Việc</th>
                <th>Nội dung</th>
                <th>Tình trạng</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {h.ls.map((x: any, i: number) => (
                <tr key={i}>
                  <td>
                    <span className="qtr-nowrap">{Hv.when(x.at)}</span>
                  </td>
                  <td>
                    <b>{VIEC[x.k]}</b>
                    {x.ma ? (
                      <>
                        <br />
                        <span className="mono qtr-nowrap">{x.ma}</span>
                      </>
                    ) : null}
                  </td>
                  <td>
                    {x.t}
                    {x.k === 'don' ? <div className="qtr-mute">{A.money(x.tien)}</div> : null}
                    {x.ly || (x.by && x.k !== 'don') ? <div className="qtr-mute">{[x.ly, x.by && x.k !== 'don' ? x.by : ''].filter(Boolean).join(' · ')}</div> : null}
                  </td>
                  <td>
                    {x.k === 'don' ? (
                      <Tag m={ST[x.st][0]} t={x.st === 'paid' && !x.tien ? 'Miễn phí' : ST[x.st][1]} />
                    ) : x.k === 'afi' ? (
                      <Tag m={x.off ? 'er-t-gray' : 'er-t-grn'} t={x.off ? 'Đã thu hồi suất' : 'Đã dùng mã'} />
                    ) : (
                      <Tag m={x.cho ? 'er-t-amb' : 'er-t-grn'} t={x.cho ? (h.co ? 'Chờ app nhận' : 'Chờ tạo tài khoản') : 'App đã nhận'} />
                    )}
                  </td>
                  <td className="act">
                    {x.cho ? (
                      <button type="button" className="qtr-btn ghost sm" data-hv="rut" data-id={x.id}>
                        Rút lại
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="qtr-mute hv-trong">Chưa có lần mua, cấp hay dùng mã nào.</p>
        )}
      </section>
      {h.co ? (
        <section className="qtr-card" data-tour-at="hv-tk">
          <h2>Tài khoản</h2>
          <dl className="grid gap-x-8 gap-y-3 mt-3 [grid-template-columns:repeat(auto-fill,minmax(190px,1fr))]">
            {kv.map(([t, v]: any) => (
              <div key={t}>
                <dt className="qtr-mute text-[13px]">{t}</dt>
                <dd className="m-0 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2 mt-4">
            <button type="button" className="qtr-btn ghost" data-hv="mk">
              Cấp mật khẩu tạm
            </button>
            {h.khoa ? null : (
              <button type="button" className="qtr-btn ghost" data-hv="khoa">
                Tạm khóa
              </button>
            )}
          </div>
        </section>
      ) : null}
    </>
  );
}
