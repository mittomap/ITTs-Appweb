import { Html } from '../nen/html';
import { crumbHtml, qtrBusy, theLai } from './chung';
import { A, chuoi, css, O, Qt, qua } from './nen';
import { PhuTrach } from './nhan-vien';

/* Trang Học viên (admin › Học viên). CHỈ GIAO DIỆN: dữ liệu, phép tính, nút bấm ở src/admin/hoc-vien.js (nút mang data-hv="tên việc").
   hocVien(): danh sách tài khoản. hocVienXem(): một học viên, từ trên xuống: TomTat, LoTrinh, khóa đã mua và Mentor, Lịch sử, Tài khoản. Sửa xong chạy ./scripts/build.sh */
const Hv = qua('hvQt'),
  xemThoi = () => A.nvQt.han(); /* tư vấn viên: chỉ xem, không cấp, thu hồi, khóa, đặt lại mật khẩu */
const mauTt: any = { co: ['er-t-grn', 'Đang có gói'], het: ['er-t-gray', 'Đã hết hạn'], chua: ['er-t-gray', 'Chưa có gói'], cu: ['er-t-gray', 'Chưa rõ hạn'] };
/* Câu app lưu lên, vd "Gói VSTEP và APTIS đến 30/06/2027; Mentor 3 ngày": tách phần khóa và phần Mentor */
const tach = (what: string, mentor: boolean) =>
  (what || '')
    .split('; ')
    .filter((x) => x && /^Mentor/.test(x) === mentor)
    .map((x) => (mentor ? x.replace(/^Mentor đến/, 'Mentor theo tháng đến') : x));
const Dong = ({ ds, trong }: { ds: string[]; trong: string }) => (ds.length ? <>{ds.map((x) => <div key={x}>{x}</div>)}</> : <span className="qtr-mute">{trong}</span>);
const Tag = ({ m, t }: { m: string; t: string }) => <span className={'tag ' + m}>{t}</span>;

/* Máy chủ chưa xác nhận đăng nhập, lỗi mạng, đang tải: dùng chung hai màn */
function cho(err: string, xong: boolean) {
  if (!Hv.key() || err === 'key') return theLai('học viên', err === 'key');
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
          <p className="qtr-mute">Bấm vào một học viên để xem lộ trình, khóa đã mua, Mentor còn lại.</p>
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
                    <th>Khóa đã mua</th>
                    <th>Mentor</th>
                    <th>Tình trạng</th>
                    <th>App lưu gần nhất</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {X.ds.map((r: any) => (
                    <tr key={r.sdt} data-hvr={r.sdt} className="cursor-pointer hover:bg-bg">
                      <td>
                        <b>{r.ten || 'Chưa có tên'}</b>
                        <br />
                        <span className="qtr-mute">{r.sdt}</span>
                        {r.tvTen ? <div className="qtr-mute text-[13px]">{chuoi`Phụ trách: ${r.tvTen}`}</div> : null}
                      </td>
                      <td>
                        <Dong ds={tach(r.what, false)} trong="Chưa mua khóa" />
                      </td>
                      <td>
                        <Dong ds={tach(r.what, true)} trong="Không có Mentor" />
                      </td>
                      <td>
                        <span className="flex flex-wrap gap-1.5">
                          {r.khoa ? <Tag m="er-t-red" t="Tạm khóa" /> : <Tag m={mauTt[r.tt][0]} t={mauTt[r.tt][1]} />}
                          {r.cho ? <Tag m="er-t-amb" t="Chờ app nhận" /> : null}
                        </span>
                      </td>
                      <td>
                        <span className="qtr-nowrap">
                          <span className="hidden max-700:inline">App lưu </span>
                          {Hv.when(r.luu)}
                        </span>
                      </td>
                      <td className="act">
                        <button type="button" className="qtr-btn ghost sm" data-hv="mo" data-p={r.sdt} aria-label={chuoi`Xem ${r.ten || r.sdt}`}>
                          Xem
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ) : (
            <section className="qtr-card">
              {sdt && !X.busy && !X.dem.tat && !xemThoi() ? (
                <>
                  <p className="mb-3">
                    Số <b>{sdt}</b> chưa có tài khoản. Bạn có thể cấp gói trước, học viên tạo tài khoản bằng số này là nhận.
                  </p>
                  <button type="button" className="qtr-btn ghost" data-hv="mo" data-p={sdt}>
                    Mở số này
                  </button>
                </>
              ) : (
                <p className="qtr-mute">{X.busy ? 'Đang tìm…' : X.q.trim() ? 'Không tìm thấy học viên nào. Bạn thử số điện thoại, hoặc chỉ gõ tên.' : A.nvQt.vt() === 'sales' ? 'Mục này chưa có học viên nào do bạn phụ trách. Leader tư vấn chia học viên cho bạn ở trang này.' : 'Chưa có học viên nào ở mục này.'}</p>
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

/* Bốn ô đầu trang: lộ trình, tiến độ, khóa, Mentor */
function TomTat({ h }: { h: any }) {
  const k = h.lt && h.lt.ky.find((x: any) => x.ex === h.lt.nay),
    nay = k && k.chang.find((c: any) => c.nay),
    app = h.goi.find((g: any) => g.k === 'app' && !g.het),
    m = h.mt || {},
    cong = (f: string) => k.chang.reduce((t: number, c: any) => t + c[f], 0),
    O4 = [
      ['Lộ trình', k ? [k.ex, k.goal].filter(Boolean).join(' ') : !h.lt ? 'Chưa rõ' : h.lt.mua ? 'Chưa chọn' : 'Chưa có', !k ? '' : !k.goal ? 'Chưa đặt mục tiêu' : h.lt.thi ? chuoi`Thi ${h.lt.thi}${h.lt.con > 0 ? '' : ', đã qua'}` : 'Chưa đặt ngày thi'],
      ['Tiến độ', k ? chuoi`${cong('xong')}/${cong('tong')} bài${h.lt.ky.length > 1 ? ' ' + k.ex : ''}` : chuoi`${h.hoc ? h.hoc.xong : 0} bài`, nay && h.lt.on ? (k.hoi ? 'Chưa chọn chặng bắt đầu' : chuoi`Đang ở chặng ${nay.ten}`) : 'Số bài đã xong'],
      ['Khóa đã mua', app ? (app.con ? chuoi`Còn ${app.con} ngày` : 'Chưa tính hạn') : h.goi.some((g: any) => g.k === 'app') ? 'Đã hết hạn' : 'Chưa mua', app ? app.t + (k && app.con && h.lt.con > app.con ? chuoi`, hết trước ngày thi ${h.lt.con - app.con} ngày` : '') : ''],
      [
        'Mentor còn lại',
        m.thang > 0 ? 'Gói tháng' : m.ngay > 0 ? chuoi`${m.ngay} ngày` : m.cho ? chuoi`${m.cho} tháng` : 'Không có',
        m.thang > 0 ? chuoi`Đến ${m.thangHan}, còn ${m.thang} ngày${m.ngay > 0 ? `. Có thêm ${m.ngay} ngày lẻ` : ''}` : m.ngay > 0 ? m.han ? chuoi`Dùng trước ${m.han}` : 'Ngày cộng bù, không có hạn' : m.cho ? 'Chưa bắt đầu tính hạn' : '',
      ],
    ];
  return (
    <div className="grid grid-cols-4 gap-3 max-900:grid-cols-2" data-tour-at="hv-tom">
      {O4.map(([t, v, p]) => (
        <div key={t} className="qtr-card !p-4 !m-0">
          <div className="qtr-mute text-[13px]">{t}</div>
          <b className="block text-[20px]">{v}</b>
          {p ? <div className="qtr-mute text-[13px]">{p}</div> : null}
        </div>
      ))}
    </div>
  );
}

/* Lộ trình: từng chặng của kỳ thi đang theo, ngày thi, giờ học */
function LoTrinh({ h }: { h: any }) {
  const l = h.lt,
    kv = l
      ? [
          ['Bài học tiếp theo', !l.on ? 'Gói đã hết hạn' : l.ky.some((k: any) => k.ex === l.nay && k.hoi) ? 'Chưa chọn chặng bắt đầu' : l.bai || 'Đã học hết bài đang mở'],
          ['Ngày thi', l.thi ? chuoi`${l.thi}${l.con > 0 ? `, còn ${l.con} ngày` : ', đã qua'}` : 'Chưa đặt'],
          ['Giờ học', l.lich + (l.tuChon ? '' : ' (app gợi ý, học viên chưa chọn)')],
          ['Đề đã làm', l.deCuoi ? chuoi`${l.de >= 50 ? 'Từ 50' : l.de} lượt, gần nhất ${l.deCuoi.t}${l.deCuoi.d != null ? ` được ${A.num1(l.deCuoi.d)}/10` : ''}, ${l.deCuoi.at}` : 'Chưa làm đề nào'],
        ]
      : [];
  return (
    <section className="qtr-card" data-tour-at="hv-lt">
      <div className="qtr-ch">
        <h2>Lộ trình</h2>
        {l && l.kip ? <Tag m={l.kip[0]} t={(l.ky.length > 1 ? l.nay + ': ' : '') + l.kip[1]} /> : null}
      </div>
      {!l ? (
        <p className="qtr-mute">{h.hoc && !h.hoc.lo ? 'Máy chủ chưa gửi phần lộ trình. Bạn bấm Tải lại sau ít phút.' : 'Chưa đọc được lộ trình của học viên này.'}</p>
      ) : !l.ky.length ? (
        <p className="qtr-mute">{l.mua ? 'Học viên chưa chọn mục tiêu, chưa học bài nào.' : 'Chưa mua khóa nào nên chưa có lộ trình.'}</p>
      ) : (
        <>
          <div className="grid gap-4">
            {l.ky.map((k: any) => (
              <div key={k.ex}>
                <b>{chuoi`${k.ex}${k.goal ? `, mục tiêu ${k.goal}` : ', chưa đặt mục tiêu'}`}</b>
                {k.hoi ? <div className="qtr-mute">Học viên chưa chọn bắt đầu từ chặng nào.</div> : null}
                <ul className="grid gap-2 mt-2 mb-0 p-0 list-none">
                  {k.chang.map((c: any) => (
                    <li key={c.ten} className="grid items-center gap-x-4 gap-y-1 grid-cols-[minmax(0,180px)_minmax(0,1fr)_auto] max-700:grid-cols-[minmax(0,1fr)_auto]">
                      <span className={c.nay && l.on && !k.hoi ? 'font-semibold' : ''}>{chuoi`${c.ten}${c.nay && l.on && !k.hoi ? ' (đang học)' : ''}`}</span>
                      <span className="h-2 rounded-full bg-line overflow-hidden max-700:order-3 max-700:col-span-2" aria-hidden="true">
                        <span className="block h-full rounded-full bg-grn" style={{ width: (c.tong ? (c.xong / c.tong) * 100 : 0) + '%' }} />
                      </span>
                      <span className="qtr-nowrap">{chuoi`${c.xong}/${c.tong} bài`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Kv ds={kv} />
        </>
      )}
    </section>
  );
}
const Kv = ({ ds }: { ds: any[] }) => (
  <dl className="grid gap-x-8 gap-y-3 mt-4 mb-0 [grid-template-columns:repeat(auto-fill,minmax(190px,1fr))]">
    {ds.map(([t, v]: any) => (
      <div key={t}>
        <dt className="qtr-mute text-[13px]">{t}</dt>
        <dd className="m-0 font-semibold">{v}</dd>
      </div>
    ))}
  </dl>
);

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
    ['Ngày học gần nhất', h.hoc && h.hoc.hoc ? A.fmtDate(h.hoc.hoc + 'T00:00:00') : 'Chưa học'],
    ['Thiết bị đang đăng nhập', chuoi`${h.may} trên 3`],
    ['Tư vấn viên phụ trách', <PhuTrach key="tv" tv={h.tv || ''} ten={h.tvTen || ''} />],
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
            {A.icon?.zalo ? <Html h={A.icon.zalo(14)} /> : null} Nhắn Zalo
          </a>
          {xemThoi() ? null : (
            <button type="button" className="qtr-btn pri" data-hv="cap">
              Cấp gói
            </button>
          )}
        </div>
      </div>
      {h.khoa ? (
        <div className="exp-note bad" role="status">
          <p>
            <b>{chuoi`Tạm khóa từ ${Hv.when(h.khoa.at)}${h.khoa.by ? ', ' + h.khoa.by : ''}.`}</b> {chuoi`Lý do: ${h.khoa.ly}`}
          </p>
          {xemThoi() ? null : (
            <button type="button" className="qtr-btn ghost sm" data-hv="khoa">
              Mở khóa
            </button>
          )}
        </div>
      ) : null}
      {h.co && h.hoc && !h.loi ? <TomTat h={h} /> : null}
      {h.co ? <LoTrinh h={h} /> : null}
      {h.co ? (
        <section className="qtr-card flush hv-the" data-tour-at="hv-goi">
          <div className="qtr-ch">
            <h2>Khóa đã mua và Mentor</h2>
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
                      ) : g.het || xemThoi() ? null : (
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
          {h.goi.length ? <p className="qtr-mute hv-trong pt-3 text-14">App chưa lưu số buổi Mentor 1-1, Giáo viên 1-1 đã học và còn lại. Bạn xem ở bảng theo dõi của trung tâm.</p> : null}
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
                    <div className="first-letter:uppercase">{x.t}</div>
                    {x.k === 'don' && !xemThoi() ? <div className="qtr-mute">{A.money(x.tien)}</div> : null}
                    {x.ly || (x.by && x.k !== 'don') ? <div className="qtr-mute">{[x.ly, x.by && x.k !== 'don' ? x.by : ''].filter(Boolean).join(' · ')}</div> : null}
                  </td>
                  <td>
                    {x.k === 'don' ? (
                      <Tag m={ST[x.st][0]} t={x.st === 'paid' && !x.tien && !xemThoi() ? 'Miễn phí' : ST[x.st][1]} />
                    ) : x.k === 'afi' ? (
                      <Tag m={x.off ? 'er-t-gray' : 'er-t-grn'} t={x.off ? 'Đã thu hồi suất' : 'Đã dùng mã'} />
                    ) : (
                      <Tag m={x.cho ? 'er-t-amb' : 'er-t-grn'} t={x.cho ? (h.co ? 'Chờ app nhận' : 'Chờ tạo tài khoản') : 'App đã nhận'} />
                    )}
                  </td>
                  <td className="act">
                    {x.cho && !xemThoi() ? (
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
          <Kv ds={kv} />
          <div className={'flex flex-wrap gap-2 mt-4' + (xemThoi() ? ' hidden' : '')}>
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
