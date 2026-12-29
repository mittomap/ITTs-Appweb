import { Fragment } from 'react';
import { Html } from '../nen/html';
import { A, Chon, chuoi, css, Muc, O } from './nen';
import { Ic, J, PA, St, addon, audioF, exF, grid, list, num, sel, text, ttsBar } from './soan-o';

const gv = (p: any) => St.gv(p);
/* Ô soạn của các dạng câu thêm theo OLMS (dữ liệu, tự tính trường phụ: src/admin/qt-them.js) */

export function picF(p?: any, label?: any) {
  const v = gv(p) || '';
  return (
    <>
      <div className="st-f wide">
        <label>{label}</label>
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(A.art || {}).map((k: any, iK: number) => (
            <button key={iK} type="button" className={chuoi`st-pic w-16 h-12 border-[1.5px] border-line rounded-10 bg-soft p-0.5 cursor-pointer overflow-hidden [&.on]:border-red [&.on]:[box-shadow:0_0_0_2px_color-mix(in_srgb,var(--red)_25%,transparent)]${v === k ? ' on' : ''}`} data-sa="setv" data-sp={PA(p)} data-val={J(k)} title={k}>
              <Html h={A.art[k]()} />
            </button>
          ))}
        </div>
      </div>
      {text(p, 'Hoặc dán đường dẫn ảnh', { wide: true, ph: 'https://…', hint: 'Bấm một tranh ở trên thì ô này tự ghi tên tranh đó.' })}
    </>
  );
}

export function checksF(p?: any) {
  return list(p.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' });
}

export function table(p?: any, pg?: any) {
  const w = Math.max(1, (pg.head || []).length, ...(pg.rows || []).map((r?: any) => r.length));
  if (pg.look !== 'table')
    return grid(
      p.concat('rows'),
      pg.look === 'flow' ? 'Các bước, mỗi dòng một bước' : 'Các ý, mỗi dòng một ý',
      Array.from({ length: Math.max(1, ...(pg.rows || []).map((r?: any) => r.length)) }, () => ({
        label: 'Nội dung, chỗ trống ghi {{1}}',
        ph: 'The bus leaves at {{1}}.',
      })),
      { add: 'Thêm dòng' },
    );
  const cols = Array.from({ length: w }, (_?: any, j?: any) => j);
  return (
    <div className="st-f wide">
      <label>
        {'Bảng '}
        <small>{'· chỗ trống ghi {{1}}, {{2}}… thêm chỗ trống thì ghi số mới, app tự đánh số lại. Hàng tên cột để trống thì không hiện'}</small>
      </label>
      <div className="st-tbl flex flex-col gap-1.5 overflow-x-auto" style={css(chuoi`--cols:${cols.map(() => '1fr').join(' ')}`)}>
        <div className="grid grid-cols-[18px_var(--cols)_32px] gap-1.5 items-center [min-width:max-content] font-semibold">
          <span />
          {cols.map((j: any, iK: number) => (
            <span key={iK} className="flex gap-0.5">
              <O
                className="st-in"
                data-sp={PA(p.concat('head', j))}
                value={(pg.head || [])[j] || ''}
                placeholder="Tên cột"
                aria-label={chuoi`Tên cột ${j + 1}`}
              />
              <button type="button" className="st-ib" data-sa="delcol" data-sp={PA(p)} data-i={j} disabled={!(w > 1)} aria-label={chuoi`Xóa cột ${j + 1}`}>
                <Ic k="x" />
              </button>
            </span>
          ))}
          <button type="button" className="st-ib" data-sa="addcol" data-sp={PA(p)} title="Thêm cột" aria-label="Thêm cột">
            <Ic k="plus" />
          </button>
        </div>
        <div data-dnd={PA(p.concat('rows'))}>
          {(pg.rows || []).map((r: any, i: any) => (
            <div key={i} className="grid grid-cols-[18px_var(--cols)_32px] gap-1.5 items-center [min-width:max-content]" data-di={i}>
              <span className="st-grip" draggable="true">
                <Ic k="grip" />
              </span>
              {cols.map((j: any, iK: number) => (
                <O
                  key={iK}
                  className="st-in"
                  data-sp={PA(p.concat('rows', i, j))}
                  value={r[j] == null ? '' : r[j]}
                  aria-label={chuoi`Dòng ${i + 1}, cột ${j + 1}`}
                />
              ))}
              <button type="button" className="st-ib" data-sa="rm" data-sp={PA(p.concat('rows'))} data-i={i} aria-label={chuoi`Xóa dòng ${i + 1}`}>
                <Ic k="x" />
              </button>
            </div>
          ))}
        </div>
        <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(p.concat('rows'))} data-blank={J(cols.map(() => ''))}>
          <Ic k="plus" />
          {' Thêm dòng'}
        </button>
      </div>
    </div>
  );
}

export function formThem(p?: any, pg?: any, k?: any, sub?: any) {
  const has = (f?: any) => gv(p.concat(f)) !== undefined;
  const ask = text(p.concat('p'), sub ? 'Câu hỏi' : 'Đề bài ', { wide: true });
  const media = sub ? null : has('audio') ? (
    audioF(p, 'Đoạn nghe (link mp3 hoặc lời để máy đọc)')
  ) : (
    <div className="st-addons wide">{addon(p, 'audio', 'Đoạn nghe', '')}</div>
  );
  const secs = (
    <>
      {num(p.concat('prep'), 'Chuẩn bị', { suf: 'giây', hint: '0 = nói ngay' })}
      {num(p.concat('lim'), k === 'rd' ? 'Thời gian đọc' : 'Thời gian nói', { suf: 'giây' })}
    </>
  );
  if (k === 'tn')
    return (
      <>
        {ask}
        {has('ctx') ? (
          text(p.concat('ctx'), 'Đoạn ngắn cho sẵn', { wide: true, area: true, rows: 3, drop: true })
        ) : sub ? null : (
          <div className="st-addons wide">{addon(p, 'ctx', 'Đoạn ngắn cho sẵn', '')}</div>
        )}
        {text(p.concat('s'), 'Mệnh đề cần xét', { wide: true, area: true, rows: 2 })}
        {sel(
          p.concat('set'),
          'Bộ lựa chọn',
          [
            ['tf', 'True / False / Not Given'],
            ['yn', 'Yes / No / Not Given'],
          ],
          { hint: 'Yes / No dùng khi hỏi ý kiến của tác giả.' },
        )}
        {sel(
          p.concat('a'),
          'Đáp án đúng',
          pg.set === 'yn'
            ? [
                [-1, 'Chọn…'],
                [0, 'Yes (Có)'],
                [1, 'No (Không)'],
                [2, 'Not Given (Không có thông tin)'],
              ]
            : [
                [-1, 'Chọn…'],
                [0, 'True (Đúng)'],
                [1, 'False (Sai)'],
                [2, 'Not Given (Không có thông tin)'],
              ],
          { ty: 'n' },
        )}
        {exF(p)}
      </>
    );
  if (k === 'lm') {
    const L = pg.list || [];
    return (
      <>
        {ask}
        {list(p.concat('list'), 'Danh sách dùng chung', { letters: true, add: 'Thêm mục', help: '· có thể để thừa mục làm phương án gây nhiễu' })}
        <div className="st-f wide">
          <label>
            {'Các câu cần ghép '}
            <small>· chọn mục đúng cho từng câu</small>
          </label>
          <div className="flex flex-col gap-1.5" style={css('--cols:1.6fr 1fr')} data-dnd={PA(p.concat('items'))}>
            <div className="st-gh grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]">
              <span />
              <span>Câu</span>
              <span>Mục đúng</span>
              <span />
            </div>
            {(pg.items || []).map((x: any, i: any) => (
              <div key={i} className="st-gr grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]" data-di={i}>
                <span className="st-grip" draggable="true" title="Kéo để đổi thứ tự">
                  <Ic k="grip" />
                </span>
                <O className="st-in" data-sp={PA(p.concat('items', i, 0))} value={x[0]} placeholder="Đoạn 1, Người nói 1, hoặc nửa đầu của câu" />
                <Chon className="st-in" data-sp={PA(p.concat('items', i, 1))} data-ty="n" aria-label={chuoi`Mục đúng của câu ${i + 1}`}>
                  <Muc value="-1">Chọn…</Muc>
                  {L.map((l: any, j: any) => (
                    <Muc key={j} value={j} selected={!!(+x[1] === j)}>{chuoi`${'ABCDEFGHIJKL'[j]}. ${l}`}</Muc>
                  ))}
                </Chon>
                <button type="button" className="st-ib" data-sa="rm" data-sp={PA(p.concat('items'))} data-i={i} aria-label={chuoi`Xóa câu ${i + 1}`}>
                  <Ic k="x" />
                </button>
              </div>
            ))}
            <div className="st-row-add">
              <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(p.concat('items'))} data-blank={'["",-1]'}>
                <Ic k="plus" />
                {' Thêm câu'}
              </button>
            </div>
          </div>
        </div>
        <div className="st-f wide">
          <label>Một mục dùng được nhiều lần</label>
          <div className="st-seg">
            {[
              [1, 'Có'],
              [0, 'Không'],
            ].map(([v, t]: any, iK: number) => (
              <label key={iK}>
                <O type="radio" name={chuoi`reuse${p.join('')}`} data-sbool={PA(p.concat('reuse'))} value={v} checked={!!(!!pg.reuse === !!v)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
        {media}
        {exF(p)}
      </>
    );
  }
  if (k === 'tb')
    return (
      <>
        {ask}
        {sel(p.concat('look'), 'Cách trình bày', [
          ['table', 'Bảng'],
          ['flow', 'Sơ đồ các bước (flow chart)'],
          ['note', 'Ghi chú, tóm tắt'],
        ])}
        {text(p.concat('title'), 'Tiêu đề', { wide: true, opt: true })}
        {table(p, pg)}
        {(pg.blanks || []).length ? (
          <div className="st-f wide st-nogrid-add">
            {grid(p.concat('blanks'), 'Đáp án từng chỗ trống (tính từ trái sang phải, trên xuống dưới)', [
              { label: 'Đáp án chuẩn' },
              { label: 'Cách viết khác vẫn đúng', bar: true, ph: '8.30 | half past eight' },
              { label: 'Từ gây nhiễu (có thì học viên bấm chọn ô chữ)', bar: true, ph: 'train | taxi' },
            ])}
          </div>
        ) : (
          <p className="st-hint wide">{'Ghi {{1}} vào ô nội dung để tạo chỗ trống.'}</p>
        )}
        {media}
        {exF(p)}
      </>
    );
  if (k === 'lb')
    return (
      <>
        {ask}
        {picF(p.concat('pic'), 'Hình')}
        {pg.pic ? (
          <div className="st-f wide">
            <label>
              {'Đánh số trên hình '}
              <small>· bấm vào hình để thêm số, kéo số để dời chỗ</small>
            </label>
            <div className="qx-map max-w-[520px] [cursor:crosshair]" data-qxmap={PA(p)}>
              <Html h={A.qt.picHTML(pg.pic)} />
              {(pg.pins || []).map((x: any, i: any) => (
                <span key={i} className="qx-pin" style={css(chuoi`left:${+x[0] || 0}%;top:${+x[1] || 0}%`)}>
                  {i + 1}
                </span>
              ))}
            </div>
          </div>
        ) : null}
        {grid(
          p.concat('pins'),
          'Tên đúng của từng số',
          [{ label: 'Ngang %', w: '80px' }, { label: 'Dọc %', w: '80px' }, { label: 'Đáp án' }, { label: 'Cách viết khác', bar: true }],
          { add: 'Thêm điểm' },
        )}
        {list(p.concat('dist'), 'Tên gây nhiễu', { help: '· có thì học viên chọn trong danh sách, để trống thì học viên tự gõ', add: 'Thêm tên' })}
        {media}
        {exF(p)}
      </>
    );
  if (k === 'seq')
    return (
      <>
        {ask}
        {text(p.concat('first'), 'Câu đầu cho sẵn', { wide: true, opt: true })}
        {list(p.concat('items'), 'Các câu theo đúng thứ tự', { help: '· app tự xáo khi hiện cho học viên', add: 'Thêm câu' })}
        {media}
        {exF(p)}
      </>
    );
  if (k === 'mw')
    return (
      <>
        {ask}
        {text(p.concat('sit'), 'Tình huống chung', { wide: true, area: true, rows: 4, opt: true })}
        {grid(
          p.concat('boxes'),
          'Các ô viết',
          [
            { label: 'Tên người hỏi, tên ô', w: '110px', ph: 'Anna' },
            { label: 'Câu hỏi', area: true },
            { label: 'Từ ít nhất', w: '64px' },
            { label: 'Nhiều nhất', w: '64px' },
            { label: 'Bài mẫu', area: true },
          ],
          { add: 'Thêm ô viết' },
        )}
        <p className="st-hint wide">Từ nhiều nhất ghi 0 nếu không giới hạn. Ô từ 8 từ trở xuống hiện thành một dòng.</p>
        {checksF(p)}
      </>
    );
  if (k === 'pic')
    return (
      <>
        {ask}
        {((pg.pics || []).length ? pg.pics : ['']).map((x: any, i: any) => (
          <Fragment key={i}>{picF(p.concat('pics', i), pg.pics.length > 1 ? 'Tranh ' + (i + 1) : 'Tranh')}</Fragment>
        ))}
        <div className="st-addons wide">
          {(pg.pics || []).length < 2 ? (
            <button type="button" className="st-chip" data-sa="addrow" data-sp={PA(p.concat('pics'))} data-blank={'""'}>
              <Ic k="plus" />
              {' Tranh thứ hai (so sánh)'}
            </button>
          ) : (
            <button type="button" className="st-chip" data-sa="rm" data-sp={PA(p.concat('pics'))} data-i="1">
              <Ic k="x" />
              {' Bỏ tranh thứ hai'}
            </button>
          )}
        </div>
        {text(p.concat('q'), 'Yêu cầu', { wide: true, area: true, rows: 2 })}
        {secs}
        {checksF(p)}
        {text(p.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 5 })}
      </>
    );
  if (k === 'rd')
    return (
      <>
        {ask}
        {text(p.concat('s'), 'Đoạn văn', { wide: true, area: true, rows: 5 })}
        {secs}
        {has('audio') ? (
          audioF(p, 'Audio đọc mẫu (để trống = giọng máy đọc đoạn văn)', p.concat('s'))
        ) : (
          <>
            {ttsBar(p.concat('s'))}
            <div className="st-addons wide">{addon(p, 'audio', 'Audio đọc mẫu riêng', '')}</div>
          </>
        )}
        {checksF(p)}
        {text(p.concat('ex'), 'Ghi chú sau khi đọc', { wide: true, area: true, rows: 2, opt: true })}
      </>
    );
  return null;
}
