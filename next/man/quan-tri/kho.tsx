import { keyForm, qtrBusy } from './chung';
import { Html } from '../nen/html';
import { A, chuoi, css, O, Qt, qua } from './nen';

/* Kho bài tập (bản Next.js, bài nằm trong PostgreSQL). Dữ liệu và nút bấm: src/admin/kho.js */
const Kh = qua('khoQt');

const Note = ({ nhac, children }: { nhac?: boolean; children: any }) => (
  <div className={'exp-note' + (nhac ? ' warn' : '')} role="status">
    <span className="exp-ic" aria-hidden="true">
      <Html h={A.icon[nhac ? 'info' : 'check'](18)} />
    </span>
    <p>{children}</p>
  </div>
);
const Bang = ({ cot, children }: { cot: any[]; children: any }) => (
  <div className="qtr-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
    <table className="qtr-tbl">
      <thead>
        <tr>
          {cot.map((x, i) => (
            <th key={i} className={x === 'Phần' ? 'kho-an' : undefined}>
              {x || <span className="vh">Thao tác</span>}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
const Ten = ({ u }: { u: string }) => {
  const h = Kh.K.link(u),
    t = Kh.K.ten(u);
  return h ? <a href={h}>{t}</a> : <>{t}</>;
};

/* Nối được máy chủ chưa: dùng ở trang Kho và trang Xuất bản */
function noi() {
  const K = Kh.K;
  if (K.st === 'khoa')
    return (
      <>
        <Note nhac>Nhập mật khẩu máy chủ để gửi nháp lên máy chủ. Chưa nhập thì phần bạn sửa chỉ nằm trên máy này.</Note>
        {keyForm()}
      </>
    );
  if (K.st === 'trong') return <Note nhac>Máy chủ chưa có bài nào. Người phụ trách kỹ thuật chạy lệnh nạp bài một lần là có.</Note>;
  if (K.st === 'loi')
    return (
      <Note nhac>
        {chuoi`${Kh.loi(K.loi)} Phần bạn sửa vẫn còn trên máy này. `}
        <button type="button" className="qtr-btn sm ghost" data-kh="gui">
          Gửi lại
        </button>
      </Note>
    );
  return null;
}

/* Trang Xuất bản: chọn nháp nào đưa cho học viên */
export function khoXuat() {
  const L = Kh.K.nhap()
    .map((x: any) => ({ x, t: Kh.K.ten(x.u) }))
    .sort((a: any, b: any) => a.t.localeCompare(b.t, 'vi', { numeric: true }))
    .map((y: any) => y.x); /* theo tên: Bài 9 đứng trước Bài 10 */
  return (
    <>
      {noi()}
      {L.length ? (
        <>
          <h3 style={css('margin-top:14px')}>Bài học, đề đang có nháp</h3>
          <Bang cot={['Xuất bản', 'Mục', 'Người sửa', '']}>
            {L.map((x: any) => (
              <tr key={x.u}>
                <td>
                  <label className="qtr-chk">
                    <O type="checkbox" data-khu={x.u} checked={Kh.tich(x)} aria-label={'Xuất bản ' + Kh.K.ten(x.u)} />
                  </label>
                </td>
                <td>
                  <Ten u={x.u} /> {x.xoa ? <span className="tag t-red">Xóa</span> : null}
                </td>
                <td>
                  {x.by || 'Chưa ghi tên'}
                  <br />
                  <span className="qtr-mute">{Kh.luc(x.at)}</span>
                </td>
                <td>
                  <button type="button" className="qtr-btn sm ghost" data-kh="bo" data-u={x.u}>
                    Bỏ nháp
                  </button>
                </td>
              </tr>
            ))}
          </Bang>
          {L.some((x: any) => !Kh.cuaToi(x)) ? <p className="qtr-help">Nháp của người khác chưa được chọn sẵn, vì họ có thể đang sửa dở.</p> : null}
        </>
      ) : null}
    </>
  );
}

const LOAI: Record<string, string> = { de: 'Luyện tập', thi: 'Thi thử' },
  KN: Record<string, string> = { reading: 'Đọc', listening: 'Nghe', writing: 'Viết', speaking: 'Nói', core: 'Core', mixed: 'Tổng hợp' };

const THU = ['listening', 'reading', 'writing', 'speaking', 'core', 'mixed'],
  thuTu = (d: any) => (d.loai === 'thi' ? 100 : 0) + THU.indexOf(d.skill) * 10 + ['VSTEP', 'APTIS', 'TOEIC'].indexOf(d.exam);

function timThay() {
  const R = Kh.X.kq;
  if (!R) return null;
  const den = (x: any) => {
    const h = Kh.K.link(x.bai ? `bai:${x.cid}:${x.bai}` : `${x.loai}:${x.de}`);
    return h && x.bai && /\/\d+$/.test(h) ? `${h}/${x.part}/${x.pos}` : h;
  };
  return (
    <>
      <p style={css('margin-top:12px')}>
        {R.list.length ? chuoi`Có ${R.con ? 'hơn 60' : R.list.length} câu chứa “${Kh.X.q}”.` : chuoi`Không có câu nào chứa “${Kh.X.q}”.`}{' '}
        <button type="button" className="qtr-btn sm ghost" data-kh="xoatim">
          Xóa tìm kiếm
        </button>
      </p>
      {R.list.length ? (
        <Bang cot={['Câu', 'Nằm ở', '']}>
          {R.list.map((x: any, i: number) => (
            <tr key={i}>
              <td>{x.chu}</td>
              <td>
                {x.bai
                  ? chuoi`${Kh.K.ten('khoa:' + x.cid).replace(/^Khóa |: thông tin, lộ trình$/g, '')} · Bài ${x.no} · phần ${x.part + 1}, câu ${x.pos + 1}`
                  : chuoi`${LOAI[x.loai]} · ${x.ten}`}
              </td>
              <td>
                {den(x) ? (
                  <a className="qtr-btn sm ghost" href={den(x)}>
                    Mở để sửa
                  </a>
                ) : null}
              </td>
            </tr>
          ))}
        </Bang>
      ) : null}
    </>
  );
}

export function kho() {
  const { X, K } = Kh,
    D = X.d,
    n = K.nhap().length;
  if (!D && !X.busy && !X.err && K.st !== 'khoa') Kh.tai();
  const so = (v: number) => v.toLocaleString('vi-VN');
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Kho bài tập</h1>
          <p className="qtr-mute">Bài học, đề luyện, đề thi thử lưu trên máy chủ. Bạn thêm, sửa, xóa ở trình soạn, xong thì xuất bản.</p>
        </div>
        <div className="qtr-ra">
          <a className="qtr-btn ghost" href="#/soan/khoa-hoc">
            Soạn bài
          </a>
          {n ? (
            <a className="qtr-btn pri" href={Qt.secHref('publish')}>
              {chuoi`Xuất bản ${n} nháp`}
            </a>
          ) : null}
        </div>
      </div>
      {noi()}
      {X.err ? (
        <Note nhac>
          {Kh.loi(X.err)}{' '}
          <button type="button" className="qtr-btn sm ghost" data-kh="tai">
            Thử lại
          </button>
        </Note>
      ) : null}
      {!D ? (
        X.busy ? (
          qtrBusy('Đang tải kho bài…')
        ) : null
      ) : (
        <>
          <section className="qtr-card">
            <h2>Tìm câu hỏi</h2>
            <form data-khf="tim" className="qtr-ra" style={css('justify-content:flex-start;gap:8px;margin-top:10px')}>
              <label className="vh" htmlFor="kho-q">
                Chữ có trong câu hỏi, bài đọc, lời giải thích
              </label>
              <O
                id="kho-q"
                className="qtr-in"
                style={css('flex:1 1 180px;max-width:420px')}
                maxLength={120}
                value={X.q}
                placeholder="Chữ trong câu hỏi, bài đọc, lời giải"
              />
              <button className="qtr-btn ghost">Tìm</button>
            </form>
            {timThay()}
          </section>
          <section className="qtr-card">
            <h2>{chuoi`Bài học: ${so(D.khoa.reduce((t: number, k: any) => t + k.bai, 0))} bài`}</h2>
            <Bang cot={['Khóa', 'Bài', 'Phần', 'Câu', 'Sửa lần cuối']}>
              {D.khoa.map((k: any) => (
                <tr key={k.id}>
                  <td>
                    <a href={'#/soan/khoa-hoc/' + k.id}>{K.ten('khoa:' + k.id).replace(/^Khóa |: thông tin, lộ trình$/g, '')}</a>
                  </td>
                  <td>{k.bai || 'Chưa có'}</td>
                  <td className="kho-an">{so(k.phan)}</td>
                  <td>{so(k.cau)}</td>
                  <td>{k.at ? Kh.luc(k.at) : ''}</td>
                </tr>
              ))}
            </Bang>
          </section>
          <section className="qtr-card">
            <h2>{chuoi`Đề luyện và đề thi: ${so(D.de.reduce((t: number, k: any) => t + k.n, 0))} đề`}</h2>
            <Bang cot={['Loại', 'Kỳ thi', 'Số đề', 'Sửa lần cuối']}>
              {[...D.de]
                .sort((a: any, b: any) => thuTu(a) - thuTu(b))
                .map((d: any, i: number) => (
                  <tr key={i}>
                    <td>
                      <a href={d.loai === 'de' ? '#/soan/luyen-tap/' + d.skill : '#/soan/thi-thu'}>
                        {d.loai === 'de' ? chuoi`Luyện ${KN[d.skill] === 'Core' ? 'Core' : (KN[d.skill] || '').toLowerCase()}` : 'Thi thử'}
                      </a>
                    </td>
                    <td>{d.exam}</td>
                    <td>{d.n}</td>
                    <td>{Kh.luc(d.at)}</td>
                  </tr>
                ))}
            </Bang>
          </section>
          {D.moi.length ? (
            <section className="qtr-card">
              <h2>{chuoi`OLMS có bản mới, app đang giữ bản bạn sửa: ${D.moi.length}`}</h2>
              <ul className="qtr-ol">
                {D.moi.slice(0, 30).map((u: string) => (
                  <li key={u}>
                    <Ten u={u} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="qtr-card">
            <h2>Các lần sửa gần đây</h2>
            {X.su && X.su.length ? (
              <Bang cot={['Mục', 'Việc', 'Xuất bản lúc', '']}>
                {X.su.slice(0, 30).map((x: any) => (
                  <tr key={x.id}>
                    <td>{x.xoa ? x.ten || K.ten(x.u) : <Ten u={x.u} />}</td>
                    <td>{x.xoa ? 'Xóa' : x.them ? 'Thêm' : 'Sửa'}</td>
                    <td>
                      {Kh.luc(x.at)}
                      {x.by ? (
                        <>
                          <br />
                          <span className="qtr-mute">{x.by}</span>
                        </>
                      ) : null}
                    </td>
                    <td>
                      {x.them ? null : (
                        <button type="button" className="qtr-btn sm ghost" data-kh="lay" data-id={x.id} data-u={x.u} data-at={Kh.luc(x.at)}>
                          {x.xoa ? 'Lấy lại' : 'Lấy bản trước'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </Bang>
            ) : (
              <p className="qtr-mute">Chưa có lần sửa nào.</p>
            )}
          </section>
        </>
      )}
    </>
  );
}
