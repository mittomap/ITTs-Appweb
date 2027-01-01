import { Fragment, type ReactNode } from 'react';
import { Html } from '../nen/html';
import { A, Chon, chuoi, css, Muc, O, OVan, qua, rong, Song } from './nen';

/* Bộ ô nhập của trình soạn bài.
   St (window.App.soan): bản đang sửa, địa chỉ, lỗi, nhãn, đều ở src/admin/studio.js; ở đây chỉ vẽ.
   Ô nhập mang data-sp (đường dẫn dữ liệu), nút mang data-sa; studio.js nghe ở gốc trang, ghi vào bản đang sửa rồi gọi vẽ lại. */
export const St: any = qua('soan');
/* Dữ liệu nội dung đang sửa (COURSES, SYLLABUS, PRACTICE, MOCKS...) */
export const W: any = new Proxy({}, { get: (_, k: string) => A.adm.W[k] });
export const J = JSON.stringify,
  PA = (p: any) => J(p);
export const Ic = ({ k }: { k: string }) => <Html h={St.I[k]} />;
/* Mảnh vẽ lại riêng theo từng phím gõ, studio.js gọi A.soan.lai(tên) */
export const Mieng = ({ ten, ve }: { ten: string; ve: () => ReactNode }) => <Song ve={ve} khi={'st:' + ten} />;

export function text(p?: any, label?: any, o: any = {}) {
  const raw = St.S(p),
    arr = Array.isArray(raw),
    v = arr ? raw.join('\n') : raw,
    id = St.fid();
  if (arr) o = Object.assign({}, o, { area: true });
  const inp = o.area ? (
    <OVan
      id={id}
      className="st-in st-ta"
      rows={o.rows || Math.min(10, Math.max(2, Math.ceil(String(v).length / 80) + String(v).split('\n').length - 1))}
      data-sp={PA(p)}
      placeholder={o.ph || (arr ? 'Mỗi dòng một đoạn' : '')}
      data-ty={arr ? 'lines' : undefined}
      value={v}
    />
  ) : (
    <O id={id} className={chuoi`st-in${o.mono ? ' mono' : ''}`} data-sp={PA(p)} value={v} placeholder={o.ph || ''} spellCheck={o.mono ? false : undefined} />
  );
  return (
    <div className={chuoi`st-f${o.wide ? ' wide' : ''}${o.cls ? chuoi` ${o.cls}` : ''}`}>
      <label htmlFor={id}>
        {label}
        {o.opt ? (
          <>
            {' '}
            <small>(không bắt buộc)</small>
          </>
        ) : null}
      </label>
      {inp}
      {o.hint ? <small className="st-hint">{o.hint}</small> : null}
      {o.drop ? (
        <button type="button" className="st-drop absolute -top-1 right-0 w-6 h-6 grid place-items-center [border:0] [background:none] text-faint cursor-pointer rounded-6 hover:text-[color:var(--bad,#d43)] hover:bg-soft2" data-sa="unset" data-sp={PA(p)} title="Bỏ mục này">
          <Ic k="x" />
        </button>
      ) : null}
    </div>
  );
}

export function num(p?: any, label?: any, o: any = {}) {
  const id = St.fid();
  return (
    <div className="st-f sm">
      <label htmlFor={id}>{label}</label>
      <span className="st-num flex items-center gap-1.5 [&_i]:not-italic [&_i]:text-faint [&_i]:text-13">
        <O id={id} type="number" className="st-in" data-sp={PA(p)} data-ty="n" value={St.S(p, 0)} min="0" step={o.step || 1} />
        {o.suf ? <i>{o.suf}</i> : null}
      </span>
      {o.hint ? <small className="st-hint">{o.hint}</small> : null}
    </div>
  );
}

export function sel(p?: any, label?: any, opts?: any, o: any = {}) {
  const v = St.S(p),
    id = St.fid();
  return (
    <div className={chuoi`st-f${o.sm ? ' sm' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <Chon id={id} className="st-in" data-sp={PA(p)} data-ty={o.ty ? o.ty : undefined}>
        {opts.map(([k, t]: any, iK: number) => (
          <Muc key={iK} value={k} selected={!!(String(k) === String(v))}>
            {t}
          </Muc>
        ))}
      </Chon>
      {o.hint ? <small className="st-hint">{o.hint}</small> : null}
    </div>
  );
}

export function paraSel(p?: any, paras?: any, q?: any, ex?: any) {
  if (!Array.isArray(paras) || paras.length < 2) return null;
  const auto = A.rl ? A.rl.guess(paras, q, ex) : null;
  return sel(
    p,
    'Đoạn liên quan',
    [
      ['', 'Tự nhận: ' + (auto == null ? 'chưa nhận ra, nên chọn' : A.rl.label(auto, paras).replace(/^(Đoạn|Cả)/, (w?: any) => w.toLowerCase()))],
      ['0', 'Cả bài'],
    ].concat(
      paras.map((x?: any, i?: any) => [
        String(i + 1),
        A.rl.label([i], paras) + ' · ' + String(x || '').slice(0, 36) + (String(x || '').length > 36 ? '…' : ''),
      ]),
    ),
    {
      hint: 'Học viên bấm vào câu hỏi (lúc làm không bấm giờ hoặc khi xem lại bài) thì đoạn này sáng lên. Để Tự nhận nếu câu hỏi hay giải thích đã nêu rõ đoạn.',
    },
  );
}

export function list(p?: any, label?: any, o: any = {}) {
  const arr = St.gv(p) || [];
  return (
    <div className="st-f wide">
      <label>
        {label}
        {o.help ? (
          <>
            {' '}
            <small>{o.help}</small>
          </>
        ) : null}
      </label>
      <div className="flex flex-col gap-1.5" data-dnd={PA(p)}>
        {arr.map((v: any, i: any) => (
          <div key={i} className="st-li flex items-center gap-1.5" data-di={i}>
            <span className="st-grip" draggable="true" title="Kéo để đổi thứ tự">
              <Ic k="grip" />
            </span>
            <span className="w-5 flex-none text-center text-faint text-12 font-semibold">{o.letters ? String.fromCharCode(65 + i) : i + 1}</span>
            {o.area ? (
              <OVan
                className="st-in st-ta"
                rows={Math.min(8, Math.max(2, Math.ceil(String(v).length / 90)))}
                data-sp={PA(p.concat(i))}
                placeholder={o.ph || ''}
                value={v}
              />
            ) : (
              <O className="st-in" data-sp={PA(p.concat(i))} value={v} placeholder={o.ph || ''} />
            )}
            <button type="button" className="st-ib" data-sa="rm" data-sp={PA(p)} data-i={i} aria-label={chuoi`Xóa dòng ${i + 1}`}>
              <Ic k="x" />
            </button>
          </div>
        ))}
        <div className="st-row-add">
          <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(p)} data-blank={'""'}>
            <Ic k="plus" /> {o.add || 'Thêm dòng'}
          </button>
          <button type="button" className="st-btn ghost sm" data-sa="pastelines" data-sp={PA(p)}>
            <Ic k="paste" />
            {' Dán nhiều dòng'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function grid(p?: any, label?: any, cols?: any, o: any = {}) {
  const arr = St.gv(p) || [];
  const cell = (r?: any, i?: any, j?: any, c?: any) => {
    const v = r[j],
      pp = PA(p.concat(i, j));
    if (c.bar) return <O className="st-in" data-sp={pp} data-ty="bar" value={(v || []).join(' | ')} placeholder={c.ph || 'cách 1 | cách 2'} />;
    return c.area ? (
      <OVan
        className="st-in st-ta"
        rows={Math.min(6, Math.max(1, Math.ceil(String(v || '').length / 60)))}
        data-sp={pp}
        placeholder={c.ph || ''}
        value={v == null ? '' : v}
      />
    ) : (
      <O className="st-in" data-sp={pp} value={v == null ? '' : v} placeholder={c.ph || ''} />
    );
  };
  const tpl = J(cols.map((c?: any) => (c.bar ? [''] : '')));
  return (
    <div className="st-f wide">
      <label>
        {label} <small>{chuoi`· ${arr.length} dòng`}</small>
      </label>
      <div className="flex flex-col gap-1.5" style={css(chuoi`--cols:${cols.map((c?: any) => c.w || '1fr').join(' ')}`)} data-dnd={PA(p)}>
        <div className="st-gh grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]">
          <span />
          {cols.map((c: any, iK: number) => (
            <span key={iK}>{c.label}</span>
          ))}
          <span />
        </div>
        {rong(
          arr.map((r: any, i: any) => (
            <div key={i} className="st-gr grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]" data-di={i}>
              <span className="st-grip" draggable="true" title="Kéo để đổi thứ tự">
                <Ic k="grip" />
              </span>
              {cols.map((c: any, j: any) => (
                <Fragment key={j}>{cell(r, i, j, c)}</Fragment>
              ))}
              <button type="button" className="st-ib" data-sa="rm" data-sp={PA(p)} data-i={i} aria-label={chuoi`Xóa dòng ${i + 1}`}>
                <Ic k="x" />
              </button>
            </div>
          )),
        ) || <p className="text-faint text-13 mx-0 my-1">Chưa có dòng nào.</p>}
        <div className="st-row-add">
          <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(p)} data-blank={tpl}>
            <Ic k="plus" /> {o.add || 'Thêm dòng'}
          </button>
          <button type="button" className="st-btn ghost sm" data-sa="pastegrid" data-sp={PA(p)} data-cols={J(cols.map((c?: any) => (c.bar ? 'bar' : '')))}>
            <Ic k="paste" />
            {' Dán từ Excel / nhiều dòng'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function choice(op?: any, ap?: any, label: any = 'Phương án') {
  const opts = St.gv(op) || [],
    a = St.gv(ap),
    nm = 'r' + J(ap);
  return (
    <div className="st-f wide">
      <label>
        {label} <small>· bấm chữ cái để chọn đáp án đúng</small>
      </label>
      <div className="flex flex-col gap-1.5" data-dnd={PA(op)} data-sans={PA(ap)}>
        {opts.map((o: any, i: any) => (
          <div key={i} className={chuoi`st-opt flex items-center gap-1.5 p-0.5 rounded-10${a === i ? ' ok' : ''}`} data-di={i}>
            <span className="st-grip" draggable="true" title="Kéo để đổi thứ tự">
              <Ic k="grip" />
            </span>
            <label className="st-rad flex-none cursor-pointer [&_input]:absolute [&_input]:opacity-0 [&_input]:pointer-events-none" title="Đáp án đúng">
              <O type="radio" name={nm} data-sans={PA(ap)} value={i} checked={!!(a === i)} />
              <span>{String.fromCharCode(65 + i)}</span>
            </label>
            <O className="st-in" data-sp={PA(op.concat(i))} value={o} placeholder={chuoi`Phương án ${String.fromCharCode(65 + i)}`} />
            <button
              type="button"
              className="st-ib"
              data-sa="rmopt"
              data-sp={PA(op)}
              data-ap={PA(ap)}
              data-i={i}
              aria-label={chuoi`Xóa phương án ${String.fromCharCode(65 + i)}`}
            >
              <Ic k="x" />
            </button>
          </div>
        ))}
        {opts.length < 6 ? (
          <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(op)} data-blank={'""'}>
            <Ic k="plus" />
            {' Thêm phương án'}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function choiceMulti(op?: any, ap?: any) {
  const opts = St.gv(op) || [],
    a = [St.gv(ap) ?? []].flat();
  return (
    <div className="st-f wide">
      <label>
        {'Phương án '}
        <small>· tích mọi đáp án đúng (ít nhất 2)</small>
      </label>
      <div className="flex flex-col gap-1.5" data-dnd={PA(op)} data-sans={PA(ap)}>
        {opts.map((o: any, i: any) => (
          <div key={i} className={chuoi`st-opt flex items-center gap-1.5 p-0.5 rounded-10${a.includes(i) ? ' ok' : ''}`} data-di={i}>
            <span className="st-grip" draggable="true" title="Kéo để đổi thứ tự">
              <Ic k="grip" />
            </span>
            <label className="st-rad flex-none cursor-pointer [&_input]:absolute [&_input]:opacity-0 [&_input]:pointer-events-none" title="Đáp án đúng">
              <O type="checkbox" data-smulti={PA(ap)} value={i} checked={!!a.includes(i)} />
              <span>{String.fromCharCode(65 + i)}</span>
            </label>
            <O className="st-in" data-sp={PA(op.concat(i))} value={o} placeholder={chuoi`Phương án ${String.fromCharCode(65 + i)}`} />
            <button
              type="button"
              className="st-ib"
              data-sa="rmopt"
              data-sp={PA(op)}
              data-ap={PA(ap)}
              data-i={i}
              aria-label={chuoi`Xóa phương án ${String.fromCharCode(65 + i)}`}
            >
              <Ic k="x" />
            </button>
          </div>
        ))}
        {opts.length < 6 ? (
          <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(op)} data-blank={'""'}>
            <Ic k="plus" />
            {' Thêm phương án'}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function card(title?: any, body?: any, o: any = {}) {
  return (
    <section className={chuoi`st-card${o.cls ? chuoi` ${o.cls}` : ''}`} data-tour-at={o.at ? o.at : undefined}>
      {title ? (
        <div className="st-ch">
          <h3>{title}</h3>
          {o.acts || ''}
        </div>
      ) : null}
      <div className="st-fields flex flex-wrap gap-y-3 gap-x-3.5">{body}</div>
    </section>
  );
}

export function addon(p?: any, field?: any, label?: any, val?: any) {
  return St.gv(p.concat(field)) === undefined ? (
    <button type="button" className="st-chip" data-sa="set" data-sp={PA(p.concat(field))} data-val={J(val)}>
      <Ic k="plus" /> {label}
    </button>
  ) : null;
}

export function strip(p?: any, items?: any, cur?: any, o: any = {}) {
  const many = o.adds && o.adds.length > 1;
  const add = o.noAdd ? null : many ? (
    <div className="st-add relative">
      <button type="button" className="st-tile [&.on_small]:text-[rgba(255,255,255,.85)] st-new" data-menu="" aria-haspopup="true" title="Thêm">
        <Ic k="plus" />
        <small>Thêm</small>
      </button>
      <div className="st-menu hidden absolute z-20 top-[calc(100%_+_6px)] left-0 w-82.5 max-h-[420px] overflow-auto bg-card border border-line rounded-12 [box-shadow:0_14px_40px_rgba(0,0,0,.16)] p-1.5 [&_button:hover]:bg-soft2 [&_b]:wrap-anywhere [&_small]:wrap-anywhere" role="menu">
        {' '}
        {o.adds.map((x: any, iK: number) =>
          x[0] === '' ? (
            <div key={iK} className="px-2.5 pt-2.5 pb-1 text-[11.5px] font-bold tracking-[.04em] uppercase text-faint [&:not(:first-child)]:[border-top:1px_solid_var(--line)] [&:not(:first-child)]:mt-1.5" role="presentation">
              {x[1]}
            </div>
          ) : (
            <button key={iK} type="button" role="menuitem" data-sa="add" data-sp={PA(p)} data-tpl={x[0]} data-go={o.go}>
              <b>{x[1]}</b>
              {x[2] ? <small>{x[2]}</small> : null}
            </button>
          ),
        )}
      </div>
    </div>
  ) : (
    <button
      type="button"
      className="st-tile [&.on_small]:text-[rgba(255,255,255,.85)] st-new"
      data-sa="add"
      data-sp={PA(p)}
      data-tpl={o.adds ? o.adds[0][0] : ''}
      data-go={o.go}
      title={chuoi`Thêm ${o.one || 'mục'}`}
    >
      <Ic k="plus" />
      <small>Thêm</small>
    </button>
  );
  const n = items.length,
    acts =
      cur != null && cur < n ? (
        <div className="st-sacts flex items-center gap-1.5 flex-wrap pt-0.5" data-sp={PA(p)} data-i={cur} data-go={o.go}>
          <button type="button" className="st-ib" data-sa="mv" data-d="-1" disabled={!cur} title="Dời sang trái" aria-label="Dời sang trái">
            <Ic k="left" />
          </button>
          <button type="button" className="st-ib" data-sa="mv" data-d="1" disabled={!(cur < n - 1)} title="Dời sang phải" aria-label="Dời sang phải">
            <Ic k="right" />
          </button>
          <button type="button" className="st-btn ghost sm" data-sa="dup">
            <Ic k="copy" />
            {' Nhân bản'}
          </button>
          {o.moveTo ? (
            <button type="button" className="st-btn ghost sm" data-sa="moveto">
              <Ic k="move" />
              {' Chuyển…'}
            </button>
          ) : null}
          {o.imp ? (
            <button type="button" className="st-btn ghost sm" data-sa="import" data-tour-at="st-import" data-imp={o.imp}>
              <Ic k="file" />
              {' Nhập nhiều câu'}
            </button>
          ) : null}
          <button type="button" className="st-btn ghost sm danger" data-sa="del" data-one={o.one || 'mục'}>
            <Ic k="trash" />
            {' Xóa'}
          </button>
        </div>
      ) : o.imp ? (
        <div className="st-sacts flex items-center gap-1.5 flex-wrap pt-0.5" data-sp={PA(p)} data-go={o.go}>
          <button type="button" className="st-btn ghost sm" data-sa="import" data-tour-at="st-import" data-imp={o.imp}>
            <Ic k="file" />
            {' Nhập nhiều câu'}
          </button>
        </div>
      ) : null;
  return (
    <div className="flex flex-col gap-2.5" data-tour-at="st-strip">
      <div className="st-strip" data-dnd={PA(p)} data-go={o.go} role="list" aria-label={o.label || 'Danh sách'}>
        {items.map((it: any, i: any) => (
          <a
            key={i}
            role="listitem"
            className={chuoi`st-tile [&.on_small]:text-[rgba(255,255,255,.85)]${i === cur ? ' on' : ''}${it.err ? ' err' : ''}`}
            data-di={i}
            draggable="true"
            href={it.href}
            title={chuoi`${(it.title || it.sub || '') + (it.err ? ' · còn ' + it.err + ' lỗi' : '')} · kéo để đổi thứ tự`}
            aria-current={i === cur ? 'true' : undefined}
          >
            <b>{it.n != null ? it.n : i + 1}</b>
            <small>{it.sub || ''}</small>
          </a>
        ))}
        {add}
      </div>
      {acts}
    </div>
  );
}

export function ttsBar(ap?: any, from?: any) {
  return (
    <div className="st-addons wide st-tts items-center">
      <button type="button" className="st-chip" data-sa="ttsplay" data-sp={PA(ap)}>
        <Ic k="eye" />
        {' Nghe thử giọng máy'}
      </button>
      {from ? (
        <button type="button" className="st-chip" data-sa="ttsfill" data-sp={PA(ap)} data-from={PA(from)}>
          <Ic k="copy" />
          {' Tạo lời đọc từ câu'}
        </button>
      ) : null}
      <small className="st-hint">App đọc lời này bằng giọng máy. Dán đường dẫn https://….mp3 nếu có file ghi âm thật.</small>
    </div>
  );
}

export function audioF(p?: any, label?: any, from?: any) {
  return (
    <>
      {text(p.concat('audio'), label || 'Đoạn nghe (lời đọc)', { wide: true, area: true, drop: true })}
      {ttsBar(p.concat('audio'), from)}
    </>
  );
}

export function exF(p?: any) {
  return text(p.concat('ex'), 'Giải thích (explanation, hiện sau khi học viên trả lời)', { wide: true, area: true, rows: 2, ph: 'Vì sao đáp án này đúng.' });
}
