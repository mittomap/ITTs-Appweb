import type { ReactNode } from 'react';
import { Html } from '../nen/html';
import { qtrBusy, theLai } from './chung';
import { A, chuoi, Qt, qua } from './nen';

/* Nhân sự › Nhân viên, Chờ duyệt. CHỈ GIAO DIỆN: dữ liệu, quyền, nút bấm ở src/admin/nhan-vien.js (nút mang data-nv="tên việc"); mô tả chức danh ở src/js/data/nhan-su.js */
const Nv = qua('nvQt'),
  Hv = qua('hvQt');
const Tag = ({ m, t }: { m: string; t: string }) => <span className={'tag ' + m}>{t}</span>;

function cho(err: string, viec: string) {
  if (!Nv.key() || err === 'key') return theLai(viec, err === 'key');
  return (
    <section className="qtr-card">
      {err ? (
        <>
          <p className="mb-3">{Nv.errText(err)}</p>
          <button type="button" className="qtr-btn ghost" data-nv="tai">
            Thử lại
          </button>
        </>
      ) : (
        qtrBusy('Đang tải…')
      )}
    </section>
  );
}

/* Một người trên cây, người dưới quyền thụt vào ngay bên dưới */
function Nguoi({ n }: { n: any }) {
  const r = n.r,
    sua = Nv.duocSua(r),
    toi = r.id === Nv.X.toi;
  return (
    <li>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-14 bg-bg px-4 py-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <b>{r.ten}</b>
            <span className="qtr-mute">{Nv.ten(Nv.chuc(r)) + (toi ? ', là bạn' : '')}</span>
            {!r.on ? <Tag m="er-t-gray" t="Đã khóa" /> : !r.vao ? <Tag m="er-t-amb" t="Chưa đăng nhập lần nào" /> : null}
          </div>
          <div className="qtr-mute text-[13px]">
            {[r.sdt, r.cuoi ? 'vào gần nhất ' + Hv.when(r.cuoi) : '', r.mtTen ? 'trực phòng với tên ' + r.mtTen : '', r.note].filter(Boolean).join(', ')}
          </div>
        </div>
        {sua ? (
          <div className="flex flex-wrap gap-2">
            {r.on ? (
              <>
                <button type="button" className="qtr-btn ghost sm" data-nv="sua" data-id={r.id} aria-label={chuoi`Sửa ${r.ten}`}>
                  Sửa
                </button>
                <button type="button" className="qtr-btn ghost sm" data-nv="mk" data-id={r.id} aria-label={chuoi`Cấp mật khẩu mới cho ${r.ten}`}>
                  Mật khẩu mới
                </button>
              </>
            ) : null}
            <button type="button" className="qtr-btn ghost sm" data-nv="khoa" data-id={r.id} aria-label={chuoi`${r.on ? 'Khóa' : 'Mở khóa'} ${r.ten}`}>
              {r.on ? 'Khóa' : 'Mở khóa'}
            </button>
          </div>
        ) : null}
      </div>
      {n.con.length ? <Nhanh L={n.con} /> : null}
    </li>
  );
}
const Nhanh = ({ L, goc }: { L: any[]; goc?: boolean }) => (
  <ul className={'m-0 p-0 list-none grid gap-2' + (goc ? ' mt-3' : ' mt-2 ml-5 max-700:ml-3 pl-4 max-700:pl-3 border-l border-line')}>
    {L.map((n: any) => (
      <Nguoi key={n.r.id} n={n} />
    ))}
  </ul>
);

export function nhanVien() {
  Nv.mo();
  const X = Nv.X;
  const dau = (
    <div className="qtr-ph">
      <div>
        <h1>Nhân viên</h1>
        <p className="qtr-mute">Mỗi người đăng nhập trang quản trị bằng số điện thoại của mình và chỉ thấy phần thuộc chức danh.</p>
      </div>
      {X.ds && !X.err ? (
        <div className="qtr-ra">
          <button type="button" className="qtr-btn ghost" data-nv="tai">
            Tải lại
          </button>
          <button type="button" className="qtr-btn pri" data-nv="them" data-tour-at="nv-them">
            Thêm nhân viên
          </button>
        </div>
      ) : null}
    </div>
  );
  if (!X.ds || X.err)
    return (
      <>
        {dau}
        {cho(X.err, 'nhân viên')}
      </>
    );
  const khoa = X.ds.filter((r: any) => !r.on).length,
    MO: any = { director: 'director', admin: 'admin', sales: 'sales', sponsorship: 'sponsorship+', mentor: 'mentor', marketing: 'marketing' };
  return (
    <>
      {dau}
      <section className="qtr-card" data-tour-at="nv-cay">
        <div className="qtr-ch">
          <h2>Cây nhân sự</h2>
          {khoa ? (
            <button type="button" className="qtr-btn ghost sm" data-nv="hien" aria-pressed={X.khoa}>
              {X.khoa ? 'Ẩn người đã khóa' : chuoi`Hiện ${khoa} người đã khóa`}
            </button>
          ) : null}
        </div>
        <div className="grid gap-6">
          {Nv.cay().map((g: any) => (
            <div key={g.k}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="m-0">{g.t}</h3>
                {X.lon || !/^(director|admin|sponsorship)$/.test(g.k) ? (
                  <button type="button" className="qtr-btn ghost sm" data-nv="them" data-k={MO[g.k]} aria-label={chuoi`Thêm người vào ${g.t}`}>
                    <Html h={Qt.IC.plus} /> Thêm
                  </button>
                ) : null}
              </div>
              {g.L.length ? <Nhanh L={g.L} goc /> : <p className="qtr-mute mt-1">{g.k === 'director' ? 'Chưa có ai. Người giữ mật khẩu máy chủ đang có quyền này.' : 'Chưa có ai.'}</p>}
              {g.k === 'sponsorship' ? (
                <p className="qtr-mute mt-2">
                  {'Trưởng nhóm câu lạc bộ là người ngoài trung tâm, vào trang riêng bằng mã. Xem ở '}
                  <a href={Qt.secHref('ttnguoi')}>danh sách trưởng nhóm</a>.
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const Ds = ({ t, L, ic }: { t: string; L: string[]; ic: string }) =>
  L && L.length ? (
    <div>
      <div className="qtr-mute text-[13px] font-semibold">{t}</div>
      <ul className="m-0 mt-1.5 p-0 list-none grid gap-1.5">
        {L.map((x) => (
          <li key={x} className="flex gap-2 items-start">
            <span className={'flex-none mt-[3px] ' + (ic === 'co' ? 'text-grn' : 'text-mute')}>
              <Html h={ic === 'co' ? A.icon.check(16) : A.icon.x(16)} />
            </span>
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </div>
  ) : null;

export function nhanVienQuyen() {
  const D = Qt.W.NHAN_SU || {};
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Quyền từng chức danh</h1>
          <p className="qtr-mute">Máy chủ kiểm theo đúng bảng này ở mỗi lần bấm. Muốn đổi quyền thì nhờ người phụ trách kỹ thuật, thẻ Sửa mô tả chỉ đổi chữ.</p>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 max-900:grid-cols-1" data-tour-at="nv-quyen">
        {Object.keys(D).map((k) => (
          <section key={k} className="qtr-card !m-0">
            <h2>{D[k].ten}</h2>
            <p className="qtr-mute mt-1 mb-3">{D[k].mo}</p>
            <div className="grid gap-4">
              <Ds t="Làm được" L={D[k].duoc} ic="co" />
              <Ds t="Không làm được" L={D[k].khong} ic="khong" />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

const ST: any = { pending: ['er-t-amb', 'Chờ duyệt'], approved: ['er-t-grn', 'Đã duyệt'], rejected: ['er-t-red', 'Từ chối'], withdrawn: ['er-t-gray', 'Đã rút'] };
function Xin({ r }: { r: any }) {
  const D = r.st === 'pending' ? Nv.xem(r) : [];
  return (
    <section className="qtr-card">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0 flex-1 basis-[320px]">
          <div className="flex flex-wrap items-center gap-2">
            <Tag m={ST[r.st][0]} t={ST[r.st][1]} />
            <span className="qtr-mute">{chuoi`${r.loai === 'sponsorship' ? 'Tài trợ' : 'Giảm giá'}, ${r.ai}${r.vt ? ` (${Nv.ten(r.vt + (r.ld ? '+' : ''))})` : ''} gửi ${Hv.when(r.at)}`}</span>
          </div>
          {D.length ? null : <p className="mt-2 mb-0 font-semibold">{r.t}</p>}
          {r.duyet || r.ly ? <p className="qtr-mute mt-1 mb-0">{[r.duyet ? chuoi`${r.duyet}, ${Hv.when(r.luc)}` : '', r.ly].filter(Boolean).join(': ')}</p> : null}
        </div>
        {r.st !== 'pending' ? null : Nv.duyetDuoc() ? (
          <div className="flex gap-2">
            <button type="button" className="qtr-btn ghost" data-nv="tuchoi" data-id={r.id}>
              Từ chối
            </button>
            <button type="button" className="qtr-btn pri" data-nv="duyet" data-id={r.id}>
              Duyệt
            </button>
          </div>
        ) : (
          <button type="button" className="qtr-btn ghost" data-nv="rut" data-id={r.id}>
            Rút lại
          </button>
        )}
      </div>
      {D.map(([ten, K]: any) => (
        <div key={ten} className="mt-4">
          <b>{ten}</b>
          <table className="qtr-tbl xep mt-2">
            <thead>
              <tr>
                <th>Mục</th>
                <th>Đang chạy</th>
                <th>Xin đổi thành</th>
              </tr>
            </thead>
            <tbody>
              {K.map(([m, a, b]: any, i: number) => (
                <tr key={i}>
                  <td>{m}</td>
                  <td>
                    <span className="hidden max-700:inline qtr-mute">Đang chạy: </span>
                    {a}
                  </td>
                  <td>
                    <span className="hidden max-700:inline qtr-mute">Xin đổi thành: </span>
                    <b>{b}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </section>
  );
}

export function choDuyet() {
  Nv.moCho();
  const C = Nv.C,
    L = C.ds || [],
    W = L.filter((r: any) => r.st === 'pending'),
    R = L.filter((r: any) => r.st !== 'pending').slice(0, 30);
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Chờ duyệt</h1>
          <p className="qtr-mute">{Nv.duyetDuoc() ? 'Chính sách giảm giá, tài trợ do các leader soạn. Bạn duyệt thì mới chạy.' : 'Chính sách bạn đã gửi. Giám đốc hoặc Admin duyệt thì mới chạy.'}</p>
        </div>
        {C.ds && !C.err ? (
          <div className="qtr-ra">
            <button type="button" className="qtr-btn ghost" data-nv="tai">
              Tải lại
            </button>
          </div>
        ) : null}
      </div>
      {!C.ds || C.err ? (
        cho(C.err, 'chính sách chờ duyệt')
      ) : (
        <>
          <div className="grid gap-4" data-tour-at="cd-ds">
            {W.length ? (
              W.map((r: any) => <Xin key={r.id} r={r} />)
            ) : (
              <section className="qtr-card">
                <p className="qtr-mute m-0">{Nv.duyetDuoc() ? 'Không có gì đang chờ. Leader gửi yêu cầu thì mục này có số đỏ ở menu.' : 'Bạn không có yêu cầu nào đang chờ.'}</p>
              </section>
            )}
          </div>
          {R.length ? (
            <>
              <h2 className="mt-2">Đã xử lý</h2>
              <div className="grid gap-3">
                {R.map((r: any) => (
                  <Xin key={r.id} r={r} />
                ))}
              </div>
            </>
          ) : null}
        </>
      )}
    </>
  );
}

/* Mở trang ngoài chức danh (link cũ, link người khác gửi) */
export function khongQuyen() {
  return (
    <section className="qtr-card max-w-[560px]">
      <h2>Trang này ngoài phần việc của bạn</h2>
      <p className="qtr-mute mt-1.5 mb-3">{chuoi`Bạn đang đăng nhập với chức danh ${Nv.ten(Nv.vt())}. Cần xem thì bạn nhờ người quản lý.`}</p>
      {Nv.dau() ? (
        <a className="qtr-btn pri" href={Qt.secHref(Nv.dau())}>
          {chuoi`Về ${Qt.SEC[Nv.dau()].name}`}
        </a>
      ) : null}
    </section>
  );
}

/* Trang Học viên: ai đang phụ trách. Leader tư vấn, Admin, Giám đốc đổi được */
export function PhuTrach({ tv, ten }: { tv: string; ten: string }) {
  Nv.moSale();
  const L = Nv.S.ds || [];
  if (!Nv.chiaDuoc() || !L.length) return ten ? <>{ten}</> : <span className="qtr-mute">Chưa có</span>;
  return (
    <select className="qtr-in" data-nvtv="" aria-label="Tư vấn viên phụ trách" key={tv} defaultValue={tv}>
      <option value="">Chưa có</option>
      {L.map((e: any) => (
        <option key={e.id} value={e.id}>
          {e.ten}
        </option>
      ))}
      {tv && !L.some((e: any) => e.id === tv) ? <option value={tv}>{ten || 'Người đã nghỉ'}</option> : null}
    </select>
  );
}

/* Trang có ô sửa nhưng chức danh này chỉ được xem */
export const chiXem = (ruot: ReactNode) => (
  <fieldset disabled className="contents">
    <p className="qtr-help">Bạn xem được mục này, không sửa được. Cần đổi thì bạn nhờ Admin.</p>
    {ruot}
  </fieldset>
);
