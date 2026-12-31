import { qtrBusy, theLai } from './chung';
import { A, chuoi, qua } from './nen';

/* Khối Mã giới thiệu ở trang Tài trợ thành viên. CHỈ GIAO DIỆN: dữ liệu, nút bấm ở src/admin/ma-gioi-thieu.js (nút mang data-magt="tên việc") */
const Ma = qua('maQt'),
  Hv = qua('hvQt');
const TT: any = { co: ['er-t-grn', 'Đang có gói'], het: ['er-t-gray', 'Đã hết hạn'], chua: ['er-t-gray', 'Chưa có gói'], cu: ['er-t-gray', 'Chưa rõ hạn'] };

function AiDung({ r }: { r: any }) {
  if (!r.ai.length) return <p className="qtr-mute mt-3">Chưa ai nhập mã này.</p>;
  return (
    <table className="qtr-tbl xep mt-3">
      <thead>
        <tr>
          <th>Người dùng</th>
          <th>Nhập mã lúc</th>
          <th>Đang có</th>
          <th>Tình trạng</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {r.ai.map((u: any) => {
          const t = u.khoa ? ['er-t-red', 'Tạm khóa'] : u.cho ? ['er-t-amb', 'Chờ app nhận'] : TT[u.tt];
          return (
            <tr key={u.sdt}>
              <td>
                <b>{u.ten || 'Chưa có tên'}</b>
                <br />
                <span className="qtr-mute">{u.sdt}</span>
              </td>
              <td>
                <span className="qtr-nowrap">{Hv.when(u.at)}</span>
              </td>
              <td>{u.what ? u.what.split('; ').map((x: string) => <div key={x}>{x}</div>) : <span className="qtr-mute">Chưa có</span>}</td>
              <td>
                <span className={'tag ' + t[0]}>{t[1]}</span>
              </td>
              <td className="act">
                <button type="button" className="qtr-btn ghost sm" data-hv="mo" data-p={u.sdt} aria-label={chuoi`Xem ${u.ten || u.sdt}`}>
                  Xem, thu hồi
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function MaGioiThieu() {
  if (!A.maQt) return null; /* file dữ liệu nạp sau, nạp xong tự vẽ lại */
  Ma.mo();
  const X = Ma.X,
    xem = A.nvQt.han(); /* chức danh Marketing chỉ xem mã, số lượt */
  if (!Hv.key() || X.err === 'key') return theLai('mã giới thiệu', X.err === 'key');
  return (
    <section className="qtr-card" data-tour-at="ma-gt">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2>Mã giới thiệu lúc tạo tài khoản</h2>
          <p className="qtr-mute mt-1">Một mã cho nhiều người. Ai tạo tài khoản và nhập mã thì app tự mở gói. Người đã có tài khoản mở link rồi đăng nhập cũng được. Mỗi số điện thoại một lần.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="qtr-btn ghost" data-magt="tai">
            Tải lại
          </button>
          {X.ds && !xem ? (
            <button type="button" className="qtr-btn pri" data-magt="them">
              Thêm mã
            </button>
          ) : null}
        </div>
      </div>
      {X.err ? (
        <p className="mt-3">{Ma.errText(X.err)}</p>
      ) : !X.ds ? (
        <div className="mt-3">{qtrBusy('Đang tải…')}</div>
      ) : (
        X.ds.map((r: any) => {
          const t = Ma.tt(r),
            mo = X.mo === r.ma;
          return (
            <div key={r.ma} className="mt-4 rounded-14 bg-bg p-4">
              <div className="flex flex-wrap items-center gap-2">
                <b className="text-18">{r.hien}</b>
                <span className={'tag ' + t[0]}>{t[1]}</span>
                <span className="qtr-mute">{r.ten}</span>
              </div>
              <p className="mt-1.5">
                {chuoi`Mở ${Ma.goi(r)}. Đã dùng ${r.dung} trên ${r.max} lượt${r.het ? `, nhập được tới hết ${Ma.dmy(r.het)}` : ''}.`}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {xem ? null : (
                  <button type="button" className="qtr-btn ghost sm" data-magt="ai" data-m={r.ma} aria-expanded={mo}>
                    {mo ? 'Ẩn danh sách' : `Ai đã dùng (${r.dung})`}
                  </button>
                )}
                <button type="button" className="qtr-btn ghost sm" data-magt="link" data-m={r.ma}>
                  Chép link
                </button>
                {xem ? null : (
                  <>
                    <button type="button" className="qtr-btn ghost sm" data-magt="sua" data-m={r.ma}>
                      Sửa
                    </button>
                    <button type="button" className="qtr-btn ghost sm" data-magt="tat" data-m={r.ma}>
                      {r.on ? 'Tắt mã' : 'Bật mã'}
                    </button>
                  </>
                )}
              </div>
              {mo ? <AiDung r={r} /> : null}
            </div>
          );
        })
      )}
    </section>
  );
}
export const maGioiThieu = () => <MaGioiThieu />;
