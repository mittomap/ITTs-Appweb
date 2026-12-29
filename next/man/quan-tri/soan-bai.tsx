import { chuoi } from './nen';
import { Ic, PA, St, card, text } from './soan-o';

/* Thẻ Tài liệu gửi học viên, Bài thầy giao ở trang buổi học */
const rid = () => Math.random().toString(36).slice(2, 9);

export function taiLieu(sp: any) {
  const one = (f?: any, title?: any, cols?: any, add?: any, blank?: any, note?: any) => {
    const p = sp.concat(f),
      L = St.gv(p),
      v = JSON.stringify(Object.assign({ id: f[0] + rid() }, blank));
    return card(
      title,
      <>
        <p className="st-hint wide">{note}</p>
        {(Array.isArray(L) ? L : []).map((r: any, i: any) => (
          <div key={i} className="st-hw flex-[0_0_100%] [box-sizing:border-box] grid grid-cols-[1fr_1fr] gap-3 p-3.5 rounded-12 bg-soft2 max-640:grid-cols-[1fr] wide">
            {String((r || {}).name || '').trim() ? null : (
              <p className="st-hint wide">
                <b>Chưa có tên, học viên chưa thấy mục này.</b>
              </p>
            )}
            {cols(p.concat(i))}
            <button type="button" className="st-btn ghost sm danger" data-sa="rm" data-sp={PA(p)} data-i={i}>
              <Ic k="trash" />
              {' Xóa'}
            </button>
          </div>
        ))}
        {Array.isArray(L) ? (
          <div className="st-row-add wide">
            <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(p)} data-blank={v}>
              <Ic k="plus" /> {add}
            </button>
          </div>
        ) : (
          <div className="st-row-add wide">
            <button type="button" className="st-btn ghost sm" data-sa="set" data-sp={PA(p)} data-val={chuoi`[${v}]`}>
              <Ic k="plus" /> {add}
            </button>
          </div>
        )}
      </>,
    );
  };
  return (
    <>
      {one(
        'docs',
        'Tài liệu gửi học viên',
        (p: any) => (
          <>
            {text(p.concat('name'), 'Tên tài liệu')}
            {text(p.concat('url'), 'Link tài liệu (Google Drive, PDF...)', { ph: 'https://', hint: 'Đặt quyền xem cho mọi người có link.' })}
            {text(p.concat('note'), 'Ghi chú', { opt: true, wide: true })}
          </>
        ),
        'Thêm tài liệu',
        { name: '', url: '', note: '' },
        'Hiện ở trang cuối bài học. Học viên mở tài liệu là được ghi Đã nhận.',
      )}
      {one(
        'tasks',
        'Bài thầy giao',
        (p: any) => (
          <>
            {text(p.concat('name'), 'Tên bài')}
            {text(p.concat('url'), 'Link đề bài', { opt: true, ph: 'https://' })}
            {text(p.concat('text'), 'Yêu cầu', { area: true, wide: true, rows: 3 })}
          </>
        ),
        'Thêm bài thầy giao',
        { name: '', text: '', url: '' },
        'Học viên viết bài, dán link hoặc chụp ảnh rồi nộp ở trang cuối bài học. Bài nộp nằm ở mục Bài học viên nộp để chấm.',
      )}
    </>
  );
}
