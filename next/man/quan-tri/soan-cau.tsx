import { Fragment } from 'react';
import { Html } from '../nen/html';
import { A, Chon, chuoi, css, Muc, O, rong } from './nen';
import { formThem } from './soan-cau-them';
import { Ic, J, Mieng, PA, St, addon, audioF, card, choice, choiceMulti, exF, grid, list, num, paraSel, text, ttsBar } from './soan-o';

/* Ô soạn của từng dạng câu trong bài học, đề luyện, đề thi */

export function qtFields(p?: any, pg?: any, k?: any, sub?: any) {
  if (St.QXS && A.qt.EXT[k]) return formThem(p, pg, k, sub);
  const has = (f?: any) => St.gv(p.concat(f)) !== undefined;
  const ask = text(p.concat('p'), sub ? 'Câu hỏi' : 'Đề bài', { wide: true });
  const media = (
    <>
      {sub ? (
        has('audio') ? (
          <>
            {audioF(p, 'Đoạn nghe riêng của câu này (link mp3 hoặc lời để máy đọc)')}
            {text(p.concat('script'), 'Lời thoại của câu này (khi đoạn nghe là file)', { wide: true, area: true, rows: 2, opt: true })}
          </>
        ) : (
          <div className="st-addons wide">{addon(p, 'audio', 'Đoạn nghe riêng', '')}</div>
        )
      ) : (
        <>
          {has('audio') ? audioF(p, 'Đoạn nghe (link mp3 hoặc lời để máy đọc)', p.concat(k === 'tf' ? 's' : 'p')) : null}
          {has('img') ? text(p.concat('img'), 'Ảnh kèm đề (đường dẫn https://…)', { wide: true, drop: true }) : null}
        </>
      )}
      {sub ? null : (
        <div className="st-addons wide">
          {addon(p, 'audio', 'Đoạn nghe', '')}
          {addon(p, 'img', 'Ảnh', '')}
        </div>
      )}
    </>
  );
  if (k === 'mc')
    return (
      <>
        {ask}
        {has('s') ? text(p.concat('s'), 'Câu cho sẵn', { wide: true, drop: true }) : null}
        {media}
        {sub ? null : (
          <div className="st-addons wide">
            {addon(p, 's', 'Câu cho sẵn', '')}
            {addon(p, 'pic', 'Hình minh họa', Object.keys(A.art || { home: 1 })[0])}
            {addon(p, 'passage', 'Bài đọc', { title: '', text: [''] })}
          </div>
        )}
        {choice(p.concat('opts'), p.concat('a'))}
        {exF(p)}
      </>
    );
  if (k === 'ms')
    return (
      <>
        {ask}
        {has('s') ? text(p.concat('s'), 'Câu cho sẵn', { wide: true, drop: true }) : null}
        {media}
        {choiceMulti(p.concat('opts'), p.concat('a'))}
        {exF(p)}
      </>
    );
  if (k === 'tf')
    return (
      <>
        {text(p.concat('p'), 'Câu hỏi (thường để “Đúng hay sai?”)', { wide: true })}
        {has('ctx') ? text(p.concat('ctx'), 'Ngữ cảnh (đoạn ngắn cho sẵn)', { wide: true, area: true, rows: 2, drop: true }) : null}
        {text(p.concat('s'), 'Mệnh đề cần xét đúng/sai', { wide: true, area: true, rows: 2 })}
        {media}
        {sub ? null : <div className="st-addons wide">{addon(p, 'ctx', 'Ngữ cảnh', '')}</div>}
        <div className="st-f wide">
          <label>Đáp án đúng</label>
          <div className="st-seg">
            {[
              [true, 'True (Đúng)'],
              [false, 'False (Sai)'],
            ].map(([v, t]: any, iK: number) => (
              <label key={iK}>
                <O type="radio" name={chuoi`tf${p.join('')}`} data-sbool={PA(p.concat('a'))} value={v ? 1 : 0} checked={!!(pg.a === v)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
        {exF(p)}
      </>
    );
  if (k === 'fill' || k === 'dd') {
    const B = pg.blanks || [],
      cols =
        k === 'fill'
          ? [
              { label: 'Đáp án chuẩn' },
              { label: 'Cách viết khác vẫn đúng', bar: true, ph: 'Goes | goes' },
              { label: 'Từ gây nhiễu (có thì học viên bấm chọn ô chữ)', bar: true, ph: 'go | going | went' },
            ]
          : [{ label: 'Đáp án đúng' }, { label: 'Lựa chọn sai trong ô thả xuống', bar: true, ph: 'for | in | from' }];
    const prev = A.qt ? (
      <div className="st-f wide">
        <label>Học viên sẽ thấy</label>
        <div className="st-bank block px-3 py-2 border-[1.5px] border-dashed border-line rounded-9 text-14 leading-[1.6]">
          {String(pg.s || '').replace(/\{\{[^}]*\}\}/g, k === 'fill' ? ' ____ ' : ' [▾] ')}
          {k === 'fill' && A.qt.fillChips(pg).length && B.some((b?: any) => (b[2] || []).length) ? chuoi` · Ô chữ: ${A.qt.fillChips(pg).join(', ')}` : ''}
        </div>
      </div>
    ) : null;
    return (
      <>
        {ask}
        {text(p.concat('s'), 'Câu có chỗ trống, đánh dấu bằng {{1}}, {{2}}…', {
          wide: true,
          area: true,
          rows: 2,
          hint: 'Ví dụ: She {{1}} to school every day. Mỗi {{số}} là một chỗ trống; bảng đáp án bên dưới tự thêm dòng theo số chỗ trống.',
        })}
        {B.length ? (
          <div className="st-f wide st-nogrid-add">{grid(p.concat('blanks'), 'Đáp án từng chỗ trống (dòng 1 = {{1}})', cols, { add: 'Thêm chỗ trống' })}</div>
        ) : (
          <p className="st-hint wide">{'Thêm {{1}} vào câu để tạo chỗ trống.'}</p>
        )}
        {prev}
        {media}
        {exF(p)}
      </>
    );
  }
  if (k === 'open')
    return (
      <>
        {ask}
        {has('s') ? text(p.concat('s'), 'Câu cho sẵn', { wide: true, drop: true }) : null}
        {media}
        {sub ? null : <div className="st-addons wide">{addon(p, 's', 'Câu cho sẵn', '')}</div>}
        {text(p.concat('a'), 'Đáp án chuẩn nhất', { wide: true })}
        <div className="st-f wide">
          <label>Cách chấm</label>
          <div className="st-seg">
            {[
              [false, 'Đúng từng chữ'],
              [true, 'Đủ ý là đúng'],
            ].map(([v, t]: any, iK: number) => (
              <label key={iK}>
                <O type="radio" name={chuoi`lo${p.join('')}`} data-sbool={PA(p.concat('loose'))} value={v ? 1 : 0} checked={!!(!!pg.loose === v)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </div>
        {list(p.concat('acc'), 'Đáp án phụ chấp nhận được (accepted_answers)', {
          help: '· mỗi dòng một cách viết khác vẫn tính đúng. Không phân biệt hoa thường, dấu câu cuối.',
          add: 'Thêm cách viết',
        })}
        {exF(p)}
      </>
    );
  if (k === 'hot') {
    const T = A.qt.tokens(pg.s);
    return (
      <>
        {ask}
        {text(p.concat('s'), 'Đoạn chữ, đặt từ/cụm từ đúng trong [[ ]]', {
          wide: true,
          area: true,
          rows: 3,
          hint: 'Ví dụ: They [[was]] very happy yesterday. Học viên chạm đúng các từ trong [[ ]] mới được tính đúng.',
        })}
        <div className="st-f wide">
          <label>
            {'Học viên sẽ thấy '}
            <small>· ô xanh là đáp án</small>
          </label>
          <div className="st-bank">
            {rong(
              T.map((x: any, iK: number) => (
                <span key={iK} className={x.ans ? 'st-tokok' : ''}>
                  {x.t}
                </span>
              )),
            ) || <i className="st-mute">Chưa có</i>}
          </div>
        </div>
        {media}
        {exF(p)}
      </>
    );
  }
  return null;
}

export function pageForm(p?: any) {
  const has = (f?: any) => St.gv(p.concat(f)) !== undefined;
  const pg = St.gv(p),
    k = St.kindOf(pg),
    out: any = [];
  const opt = (x?: any) => (
    <Muc key={x[0]} value={x[0]} selected={!!(x[0] === k)}>
      {x[1]}
    </Muc>
  );
  const kindSel = (
    <div className="st-kind [&_label]:font-semibold [&_label]:text-[12.5px] [&_label]:text-mute [&_select]:font-semibold">
      <label htmlFor="st-kind">Dạng câu</label>
      <Chon id="st-kind" className="st-in" data-kind={PA(p)}>
        {St.KGROUPS.map(([ph, h]: any, iK: number) => (
          <optgroup key={iK} label={h}>
            {St.KINDS.filter((x: any) => x[3] === ph).map(opt)}
          </optgroup>
        ))}
        {St.KN[k] && !St.KINDS.some((x?: any) => x[0] === k) ? opt([k, St.KN[k]]) : null}
      </Chon>
      <small className="st-hint">{(St.KINDS.find((x?: any) => x[0] === k) || [])[2] || ''}</small>
    </div>
  );
  out.push(
    <Fragment key={out.length}>
      {card(
        '',
        <>
          {kindSel}
          {text(p.concat('instr'), 'Hướng dẫn cho học viên', { wide: true, ph: 'Ví dụ: Chọn đáp án đúng.' })}
        </>,
        { cls: 'st-kcard' },
      )}
    </Fragment>,
  );
  const ex = exF(p);
  if (k === 'mc') {
    const extra =
      St.gv(p.concat('passage')) !== undefined ? (
        <>
          <div className="st-sub wide">
            <div className="[flex-basis:100%] flex justify-between items-center">
              <b>Bài đọc</b>
              <button type="button" className="st-btn ghost sm" data-sa="unset" data-sp={PA(p.concat('passage'))}>
                <Ic k="x" />
                {' Bỏ bài đọc'}
              </button>
            </div>
            {text(p.concat('passage', 'title'), 'Tiêu đề bài đọc', { wide: true })}
            {list(p.concat('passage', 'text'), 'Các đoạn', { area: true, add: 'Thêm đoạn' })}
          </div>
          {paraSel(p.concat('para'), pg.passage.text, pg.p, pg.ex)}
        </>
      ) : null;
    const pic =
      St.gv(p.concat('pic')) !== undefined ? (
        <div className="st-f">
          <label>Hình minh họa</label>
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(A.art || {}).map((key: any, iK: number) => (
              <button
                key={iK}
                type="button"
                className={chuoi`st-pic w-16 h-12 border-[1.5px] border-line rounded-10 bg-soft p-0.5 cursor-pointer overflow-hidden [&.on]:border-red [&.on]:[box-shadow:0_0_0_2px_color-mix(in_srgb,var(--red)_25%,transparent)]${St.gv(p.concat('pic')) === key ? ' on' : ''}`}
                data-sa="setv"
                data-sp={PA(p.concat('pic'))}
                data-val={J(key)}
                title={key}
              >
                <Html h={A.art[key]()} />
              </button>
            ))}
          </div>
          <button type="button" className="st-drop absolute -top-1 right-0 w-6 h-6 grid place-items-center [border:0] [background:none] text-faint cursor-pointer rounded-6 hover:text-[color:var(--bad,#d43)] hover:bg-soft2" data-sa="unset" data-sp={PA(p.concat('pic'))} title="Bỏ hình">
            <Ic k="x" />
          </button>
        </div>
      ) : null;
    out.push(
      <Fragment key={out.length}>
        {card(
          'Câu hỏi',
          <>
            {pic}
            {extra}
            {qtFields(p, pg, k)}
          </>,
        )}
      </Fragment>,
    );
  } else if (['ms', 'tf', 'fill', 'dd', 'open', 'hot'].includes(k)) out.push(<Fragment key={out.length}>{card('Câu hỏi', qtFields(p, pg, k))}</Fragment>);
  if (k === 'tvideo' && St.TV) out.push(<Fragment key={out.length}>{St.TV.form(p, pg)}</Fragment>);
  if (St.QXS && A.qt.EXT[k]) out.push(<Fragment key={out.length}>{card(St.KN[k], formThem(p, pg, k))}</Fragment>);
  if (k === 'cat')
    out.push(
      <Fragment key={out.length}>
        {card(
          'Phân loại',
          <>
            {text(p.concat('p'), 'Đề bài', { wide: true })}
            {grid(
              p.concat('groups'),
              'Các nhóm (bucket) và thẻ thuộc từng nhóm',
              [
                { label: 'Tên nhóm', w: '200px' },
                { label: 'Thẻ từ thuộc nhóm (cách nhau bằng |)', bar: true, ph: 'cat | table | book' },
              ],
              { add: 'Thêm nhóm' },
            )}
            <p className="st-hint wide">Học viên thấy mọi thẻ xáo trộn, bấm thẻ rồi bấm nhóm để xếp. Đúng khi mọi thẻ nằm đúng nhóm.</p>
            {ex}
          </>,
        )}
      </Fragment>,
    );
  if (k === 'ar')
    out.push(
      <Fragment key={out.length}>
        {card(
          'Đọc to',
          <>
            {text(p.concat('p'), 'Đề bài', { wide: true })}
            {text(p.concat('s'), 'Câu mẫu hiển thị', { wide: true, area: true, rows: 2 })}
            {has('checks') ? list(p.concat('checks'), 'Tự nghe lại và chấm (hiện dưới câu mẫu)', { add: 'Thêm tiêu chí' }) : null}
            {has('note') ? text(p.concat('note'), 'Lưu ý kèm bài đọc', { wide: true, area: true, rows: 2 }) : null}
            {St.gv(p.concat('audio')) !== undefined ? (
              audioF(p, 'Audio đọc mẫu (để trống = giọng máy đọc câu mẫu)', p.concat('s'))
            ) : (
              <>
                {ttsBar(p.concat('s'))}
                <div className="st-addons wide">{addon(p, 'audio', 'Audio đọc mẫu riêng', '')}</div>
              </>
            )}
            {St.gv(p.concat('ref')) !== undefined ? (
              text(p.concat('ref'), 'Văn bản chuẩn để chấm (nếu khác câu mẫu)', { wide: true, drop: true })
            ) : (
              <div className="st-addons wide">{addon(p, 'ref', 'Văn bản chuẩn để chấm riêng', '')}</div>
            )}
            <p className="st-hint wide">{chuoi`App nhận giọng nói (Chrome, Edge) và tính tỉ lệ từ khớp với câu chuẩn; từ ${Math.round((A.qt ? A.qt.AR_PASS : 0.7) * 100)}% trở lên là đạt. Trình duyệt không nhận được giọng nói thì học viên tự xác nhận đã đọc.`}</p>
            {ex}
          </>,
        )}
      </Fragment>,
    );
  if (k === 'order') {
    const ch = St.orderChunks(pg).join(' / ');
    out.push(
      <Fragment key={out.length}>
        {card(
          'Câu cần sắp xếp',
          <>
            {text(p.concat('p'), 'Đề bài', { wide: true })}
            <div className="st-f wide">
              <label htmlFor="st-ord">Câu đúng, tách các ô chữ bằng dấu /</label>
              <O id="st-ord" className="st-in" data-ord={PA(p)} value={ch} placeholder="Where / does / your sister / work" />
              <small className="st-hint">Ô chữ sẽ tự xáo khi hiện cho học viên. Không có dấu / thì mỗi từ là một ô.</small>
            </div>
            {list(p.concat('dist'), 'Ô chữ gây nhiễu', { help: '· thêm vào cùng các ô chữ, học viên không được dùng', add: 'Thêm ô gây nhiễu' })}
            <div className="st-f wide">
              <label>Ô chữ học viên sẽ thấy</label>
              <div className="st-bank">
                <Mieng
                  ten="oChu"
                  ve={() =>
                    rong(
                      (pg.bank || []).map((b: any, iK: number) => (
                        <span key={iK} className={(pg.dist || []).includes(b) ? 'st-tokno' : ''}>
                          {b}
                        </span>
                      )),
                    ) || <i className="st-mute">Chưa có</i>
                  }
                />
              </div>
            </div>
            {ex}
          </>,
        )}
      </Fragment>,
    );
  }
  if (k === 'passage') {
    const Q = pg.qs || [];
    out.push(
      <Fragment key={out.length}>
        {card(
          'Đoạn văn / đoạn nghe',
          <>
            {text(p.concat('p'), 'Đề bài', { wide: true })}
            {text(p.concat('title'), 'Tiêu đề', { wide: true, opt: true })}
            {has('text') ? (
              <>
                <div className="st-f wide">
                  <label>Kiểu nội dung</label>
                  <div className="st-seg">
                    {[
                      [false, 'Bài đọc (đánh số đoạn)'],
                      [true, 'Bài giảng (bảng, gạch đầu dòng)'],
                    ].map(([v, t]: any, iK: number) => (
                      <label key={iK}>
                        <O type="radio" name={chuoi`pl${p.join('')}`} data-sbool={PA(p.concat('plain'))} value={v ? 1 : 0} checked={!!(!!pg.plain === v)} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {list(
                  p.concat('text'),
                  pg.plain
                    ? 'Nội dung bài giảng (mỗi ô một đoạn: “## ” tiêu đề nhỏ, “- ” gạch đầu dòng, “| cột 1 | cột 2 |” bảng, **chữ** in đậm, {-chữ-} chữ đỏ cho chỗ sai, {+chữ+} chữ xanh cho chỗ đúng)'
                    : 'Đoạn văn (mỗi ô một đoạn, học viên bấm câu hỏi thì đoạn liên quan sáng lên)',
                  { area: true, add: 'Thêm đoạn' },
                )}
              </>
            ) : null}
            {has('img') ? text(p.concat('img'), 'Ảnh (đường dẫn https://…)', { wide: true, drop: true }) : null}
            {has('audio') ? (
              <>
                {audioF(p, 'Đoạn nghe (lời đọc, hoặc đường dẫn file https://…)')}
                {text(p.concat('script'), 'Lời thoại để hiện cho học viên (khi đoạn nghe là file)', { wide: true, area: true, rows: 3, opt: true })}
              </>
            ) : null}
            <div className="st-addons wide">
              {addon(p, 'text', 'Đoạn văn', [''])}
              {addon(p, 'audio', 'Đoạn nghe', '')}
              {addon(p, 'img', 'Ảnh', '')}
            </div>
          </>,
        )}
      </Fragment>,
    );
    out.push(
      <section key={out.length} className="st-card">
        <div className="st-ch">
          <h3>
            {'Câu hỏi con '}
            <small className="st-mute">{chuoi`· ${Q.length} câu${(pg.text || []).length || pg.audio ? ', cùng dùng đoạn gốc ở trên' : ''}${/_SESSIONS$/.test(p[0]) ? '. Học viên làm từng câu, mỗi màn một câu' : ''}`}</small>
          </h3>
        </div>
        <div className="st-fields flex flex-wrap gap-y-3 gap-x-3.5">
          {Q.map((c: any, ci: any) => {
            const cp = p.concat('qs', ci),
              e = St.pageErr(c);
            return (
              <div key={ci} className="st-sub wide st-child bg-soft2">
                <div className="[flex-basis:100%] flex justify-between items-center">
                  <b>{chuoi`Câu nhỏ ${ci + 1}`}</b>
                  <span className="st-row-add">
                    <Chon className="st-in st-sm" data-subkind={PA(cp)} aria-label={chuoi`Dạng câu của câu ${ci + 1}`}>
                      {St.SUBK.map((x: any, iK: number) => (
                        <Muc key={iK} value={x} selected={!!(x === c.kind)}>
                          {St.KN[x]}
                        </Muc>
                      ))}
                    </Chon>
                    <button
                      type="button"
                      className="st-ib"
                      data-sa="mvsub"
                      data-sp={PA(p.concat('qs'))}
                      data-i={ci}
                      data-d="-1"
                      disabled={!ci}
                      aria-label="Đưa lên"
                    >
                      <Ic k="up" />
                    </button>
                    <button
                      type="button"
                      className="st-ib"
                      data-sa="mvsub"
                      data-sp={PA(p.concat('qs'))}
                      data-i={ci}
                      data-d="1"
                      disabled={!(ci < Q.length - 1)}
                      aria-label="Đưa xuống"
                    >
                      <Ic k="down" />
                    </button>
                    <button type="button" className="st-ib" data-sa="rm" data-sp={PA(p.concat('qs'))} data-i={ci} aria-label={chuoi`Xóa câu ${ci + 1}`}>
                      <Ic k="x" />
                    </button>
                  </span>
                </div>
                {e.length ? (
                  <span className="st-errs wide">
                    <Ic k="warn" /> {e.join(' · ')}
                  </span>
                ) : null}
                {qtFields(cp, c, c.kind, true)}
                {Array.isArray(pg.text) && pg.text.length > 1 ? (
                  <>
                    {paraSel(cp.concat('para'), pg.text, c.p, c.ex)}
                    {text(cp.concat('ev'), 'Câu chứa đáp án (chép đúng trong bài, tô sáng sau khi kiểm tra)', { wide: true, area: true, rows: 2 })}
                  </>
                ) : null}
              </div>
            );
          })}
          <div className="st-addons wide">
            {St.SUBK.map((x: any, iK: number) => (
              <button key={iK} type="button" className="st-chip" data-sa="addsub" data-sp={PA(p.concat('qs'))} data-k={x}>
                <Ic k="plus" /> {St.KN[x]}
              </button>
            ))}
          </div>
        </div>
      </section>,
    );
    out.push(
      <Fragment key={out.length}>
        {card('', text(p.concat('ex'), 'Giải thích chung cho cả bài (không bắt buộc)', { wide: true, area: true, rows: 2 }))}
      </Fragment>,
    );
  }
  if (k === 'cards')
    out.push(
      <Fragment key={out.length}>
        {card(
          'Thẻ từ',
          <>
            {grid(
              p.concat('items'),
              'Mỗi dòng một thẻ',
              [
                { label: 'Từ / cụm từ', w: '1fr' },
                { label: 'Nghĩa', w: '1fr' },
                { label: 'Câu ví dụ', w: '1.6fr', area: true },
                { label: 'Ảnh (https://…, không bắt buộc)', w: '1fr' },
                { label: 'Phiên âm (không bắt buộc)', w: '.8fr' },
              ],
              { add: 'Thêm thẻ' },
            )}
            {has('note') ? (
              text(p.concat('note'), 'Lưu ý trên bộ thẻ', { wide: true, area: true, rows: 2 })
            ) : (
              <div className="st-addons wide">{addon(p, 'note', 'Lưu ý trên bộ thẻ', '')}</div>
            )}
          </>,
        )}
      </Fragment>,
    );
  if (k === 'match')
    out.push(
      <Fragment key={out.length}>
        {card(
          'Câu hỏi',
          <>
            {text(p.concat('p'), 'Đề bài', { wide: true })}
            {grid(p.concat('pairs'), 'Các cặp (vế phải sẽ tự xáo khi hiện cho học viên)', [{ label: 'Vế trái' }, { label: 'Vế phải' }], { add: 'Thêm cặp' })}
            {ex}
          </>,
        )}
      </Fragment>,
    );
  if (k === 'dialogue')
    out.push(
      <Fragment key={out.length}>
        {card(
          'Lời thoại',
          grid(
            p.concat('lines'),
            'Các lượt nói',
            [
              { label: 'Người nói', w: '140px' },
              { label: 'Lời', area: true },
            ],
            { add: 'Thêm lượt' },
          ),
        )}
        {card(
          'Câu hỏi sau lời thoại',
          <>
            {text(p.concat('p'), 'Câu hỏi', { wide: true })}
            {choice(p.concat('opts'), p.concat('a'))}
            {ex}
          </>,
        )}
      </Fragment>,
    );
  if (k === 'theory') {
    const head = pg.head || [];
    out.push(
      <Fragment key={out.length}>
        {card(
          'Bảng lý thuyết',
          <>
            {text(p.concat('title'), 'Tiêu đề bảng', { wide: true })}
            <div className="st-f wide">
              <label>
                {'Bảng '}
                <small>{chuoi`· ${head.length} cột, ${(pg.rows || []).length} dòng`}</small>
              </label>
              <div className="st-tbl flex flex-col gap-1.5 overflow-x-auto" style={css(chuoi`--cols:${head.map(() => '1fr').join(' ')}`)}>
                <div className="grid grid-cols-[18px_var(--cols)_32px] gap-1.5 items-center [min-width:max-content] font-semibold">
                  <span />
                  {head.map((h: any, j: any) => (
                    <span key={j} className="flex gap-0.5">
                      <O className="st-in" data-sp={PA(p.concat('head', j))} value={h} placeholder="Tên cột" />
                      <button
                        type="button"
                        className="st-ib"
                        data-sa="delcol"
                        data-sp={PA(p)}
                        data-i={j}
                        disabled={!(head.length > 1)}
                        aria-label={chuoi`Xóa cột ${j + 1}`}
                      >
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
                      {head.map((h: any, j: any) => (
                        <O key={j} className="st-in" data-sp={PA(p.concat('rows', i, j))} value={r[j] == null ? '' : r[j]} />
                      ))}
                      <button type="button" className="st-ib" data-sa="rm" data-sp={PA(p.concat('rows'))} data-i={i} aria-label="Xóa dòng">
                        <Ic k="x" />
                      </button>
                    </div>
                  ))}
                </div>
                <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(p.concat('rows'))} data-blank={J(head.map(() => ''))}>
                  <Ic k="plus" />
                  {' Thêm dòng'}
                </button>
              </div>
            </div>
            {text(p.concat('note'), 'Ghi chú dưới bảng', { wide: true, area: true, rows: 2, opt: true })}
          </>,
        )}
      </Fragment>,
    );
    out.push(
      <Fragment key={out.length}>
        {card(
          'Câu kiểm tra nhanh',
          <>
            {text(p.concat('p'), 'Câu hỏi', { wide: true })}
            {choice(p.concat('opts'), p.concat('a'))}
            {ex}
          </>,
        )}
      </Fragment>,
    );
  }
  if (k === 'speak')
    out.push(
      <Fragment key={out.length}>
        {card(
          'Luyện nói',
          <>
            {text(p.concat('q'), 'Câu hỏi của giám khảo', { wide: true, area: true, rows: 2 })}
            {num(p.concat('lim'), 'Thời gian nói', { suf: 'giây' })}
            {has('audio') ? text(p.concat('audio'), 'File nghe câu hỏi (https://…)', { wide: true, drop: true }) : null}
            {has('img') ? text(p.concat('img'), 'Ảnh kèm đề (https://…)', { wide: true, drop: true }) : null}
            {has('hints') ? list(p.concat('hints'), 'Gợi ý triển khai', { add: 'Thêm ý' }) : null}
            <div className="st-addons wide">
              {addon(p, 'audio', 'File nghe câu hỏi', '')}
              {addon(p, 'img', 'Ảnh', '')}
              {addon(p, 'hints', 'Gợi ý triển khai', [''])}
            </div>
            {list(p.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' })}
            {text(p.concat('sample'), 'Câu trả lời mẫu', { wide: true, area: true, rows: 4 })}
            {has('note') ? (
              text(p.concat('note'), 'Lưu ý kèm bài mẫu', { wide: true, area: true, rows: 2 })
            ) : (
              <div className="st-addons wide">{addon(p, 'note', 'Lưu ý kèm bài mẫu', '')}</div>
            )}
          </>,
        )}
      </Fragment>,
    );
  if (k === 'write')
    out.push(
      <Fragment key={out.length}>
        {card(
          'Luyện viết',
          <>
            {text(p.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 4 })}
            {num(p.concat('min'), 'Số từ yêu cầu', { suf: 'từ' })}
            {num(p.concat('lim'), 'Thời gian', { suf: 'giây', hint: '1200 giây = 20 phút' })}
            {list(p.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' })}
            {text(p.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 6 })}
            {has('note') ? (
              text(p.concat('note'), 'Lưu ý kèm bài mẫu', { wide: true, area: true, rows: 2 })
            ) : (
              <div className="st-addons wide">{addon(p, 'note', 'Lưu ý kèm bài mẫu', '')}</div>
            )}
          </>,
        )}
      </Fragment>,
    );
  return out;
}
