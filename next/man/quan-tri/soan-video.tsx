import { Fragment } from 'react';
import { A, Chon, chuoi, Muc, O, qua, rong } from './nen';
import { qtFields } from './soan-cau';
import { Ic, J, Mieng, PA, St, card, exF, text } from './soan-o';

/* Soạn video tương tác (dạng 'tvideo'). Tv (window.App.soanVideo): đoạn đang mở, đường rẽ, khung lấy mốc ở src/admin/toeic.js */
const Tv: any = qua('soanVideo'),
  tv: any = qua('tv'),
  gv = (p: any) => St.gv(p);

export function goSel(S?: any, i?: any, path?: any, label?: any, blank?: any) {
  const v = gv(path) || '',
    id = St.fid();
  const L: any = [['', blank]].concat(S.map((g?: any, j?: any) => (j === i ? null : [g.id, 'Tới ' + Tv.segName(S, j)])).filter(Boolean), [
    ['@lai', 'Xem lại đoạn này rồi trả lời lại'],
    ['@het', 'Kết thúc video'],
  ]);
  if (v && !L.some((x?: any) => x[0] === v)) L.push([v, 'Đoạn đã bị xóa, chọn lại']);
  return (
    <div className="st-tvgo [flex-basis:100%] grid grid-cols-[minmax(110px,200px)_minmax(0,1fr)] gap-2.5 items-center max-560:grid-cols-[1fr] max-560:gap-1 [&_label]:text-13 [&_label]:font-semibold [&_label]:wrap-anywhere">
      <label htmlFor={id}>{label}</label>
      <Chon id={id} className="st-in" data-tvgo={PA(path)}>
        {L.map(([k, t]: any, iK: number) => (
          <Muc key={iK} value={k} selected={!!(k === v)}>
            {t}
          </Muc>
        ))}
      </Chon>
    </div>
  );
}

export function timeF(path?: any, label?: any, i?: any, w?: any, hint?: any) {
  const id = St.fid(),
    v = gv(path);
  return (
    <div className="st-f sm st-tvt">
      <label htmlFor={id}>{label}</label>
      <O
        id={id}
        className="st-in mono"
        inputMode="decimal"
        data-tvt={PA(path)}
        value={w === 'to' && !(+v > 0) ? '' : Tv.clock(v)}
        placeholder={w === 'to' ? 'hết video' : '0:00'}
      />
      <button type="button" className="st-chip" data-tva="stamp" data-sp={PA(path)}>
        <Ic k="pin" />
        {' Lấy mốc '}
        <span data-tvnow="" />
      </button>
      {hint ? <small className="st-hint">{hint}</small> : null}
    </div>
  );
}

export function linkTx(u?: any, own?: any) {
  const s = String(u || '').trim();
  if (!s)
    return own ? null : (
      <span className="st-mute">
        Dán link video YouTube của bài. Video để “Không công khai” vẫn dùng được, miễn là cho phép nhúng. Muốn ít quảng cáo: đăng trên kênh của trung tâm, không
        bật kiếm tiền, không dùng nhạc hay hình có bản quyền. YouTube vẫn có quyền tự chèn, muốn chắc chắn không có thì dùng link file mp4.
      </span>
    );
  const y = tv.ytId(s);
  return y ? (
    <span className="st-tvok inline-flex items-center gap-1 font-semibold text-grn">
      <Ic k="ok" />
      {chuoi` Đã nhận video YouTube, mã ${y}`}
    </span>
  ) : tv.isFile(s) ? (
    <span className="st-tvok inline-flex items-center gap-1 font-semibold text-grn">
      <Ic k="ok" />
      {' File video trong app'}
    </span>
  ) : (
    <span className="st-tvbad inline-flex items-center gap-1 font-semibold text-[color:var(--bad,#c33)]">
      <Ic k="warn" />
      {' Chưa nhận ra link YouTube. Mở video, bấm Chia sẻ, sao chép link rồi dán lại.'}
    </span>
  );
}

export function linkF(path?: any, label?: any, o?: any) {
  const id = St.fid();
  return (
    <div className="st-f wide">
      <label htmlFor={id}>{label}</label>
      <O
        id={id}
        className="st-in"
        data-sp={PA(path)}
        data-tvlink={o && o.own ? 1 : 0}
        value={gv(path) || ''}
        placeholder="https://www.youtube.com/watch?v=…"
        spellCheck={false}
      />
      <small className="st-hint" data-tvlinkm="">
        <Mieng ten="link" ve={() => linkTx(gv(path), o && o.own)} />
      </small>
      {o && o.own ? (
        <button type="button" className="st-drop absolute -top-1 right-0 w-6 h-6 grid place-items-center [border:0] [background:none] text-faint cursor-pointer rounded-6 hover:text-[color:var(--bad,#d43)] hover:bg-soft2" data-sa="unset" data-sp={PA(path)} title="Dùng lại video chung">
          <Ic k="x" />
        </button>
      ) : null}
    </div>
  );
}

export function segHTML(p?: any, q?: any, S?: any, i?: any) {
  const g = S[i],
    gp = p.concat('segs', i),
    on = Tv.open === g.id,
    k = g.ask,
    byOpt = Tv.nOpt(k) > 0,
    hasBy = byOpt && Array.isArray(g.goBy);
  const bad = tv
    .err(q)
    .filter((m?: any) => m.startsWith(g.name ? '“' + g.name + '”' : 'đoạn ' + (i + 1) + ':') || m.startsWith('đoạn ' + (i + 1) + ',')).length;
  const headH = (
    <div className="flex items-center gap-1.5 px-2 py-1">
      <span className="st-grip" draggable="true" title="Kéo để đổi thứ tự">
        <Ic k="grip" />
      </span>
      <button type="button" className="st-tvtog flex-1 min-w-0 flex items-center gap-2 min-h-11 [border:0] [background:none] text-ink [font:inherit] text-left cursor-pointer rounded-8" data-tva="open" data-id={g.id} aria-expanded={on}>
        <b className="w-5 flex-none text-center text-faint text-12 font-semibold">{i + 1}</b>
        <span className="st-tvn flex-1 min-w-0 flex flex-col gap-0.25 [&_small]:text-12 [&_small]:text-mute [&_small]:leading-[1.4]">
          <b>{g.name || 'Chưa đặt tên'}</b>
          <small>
            <Mieng ten="doan" ve={() => chuoi`${Tv.rangeOf(g)} · ${Tv.flow(q, S, i)}`} />
          </small>
        </span>
        {bad ? (
          <span className="st-tvbad inline-flex items-center gap-1 font-semibold text-[color:var(--bad,#c33)]" title="Đoạn này còn lỗi">
            <Ic k="warn" />
          </span>
        ) : null}
        {on ? <Ic k="chevd" /> : <Ic k="chev" />}
      </button>
      <button type="button" className="st-ib" data-tva="rm" data-sp={PA(p)} data-i={i} aria-label={chuoi`Xóa đoạn ${i + 1}`} title="Xóa đoạn">
        <Ic k="trash" />
      </button>
    </div>
  );
  if (!on)
    return (
      <div className="st-tvs border-[1.5px] border-line rounded-12 bg-card scroll-mt-3 [&.on]:bg-soft" data-di={i} data-tvid={g.id}>
        {headH}
      </div>
    );
  const nx = i + 1 < S.length ? 'Tới đoạn kế tiếp: ' + Tv.segName(S, i + 1) : 'Kết thúc video',
    dflt = g.next ? (g.next === '@het' ? 'Kết thúc video' : g.next === '@lai' ? 'Xem lại đoạn này' : 'Theo dòng “Còn lại”') : nx;
  const letters =
    k && k.kind === 'tf'
      ? ['True (Đúng)', 'False (Sai)']
      : k && k.kind === 'tn'
        ? Tv.tnL(k)
        : k && k.kind === 'mc'
          ? (k.opts || []).map((o?: any, j?: any) => 'ABCDEFGH'[j] + '. ' + (o || '…'))
          : [];
  const okI = k && (k.kind === 'tf' ? (k.a ? 0 : 1) : k.a);
  const ways = !k ? (
    goSel(S, i, gp.concat('next'), 'Xem xong đoạn này', nx)
  ) : (
    <>
      {goSel(S, i, gp.concat('goOk'), 'Trả lời đúng', dflt)}
      {goSel(S, i, gp.concat('goNo'), 'Trả lời sai', dflt)}
      {g.next ? goSel(S, i, gp.concat('next'), 'Còn lại', nx) : null}
      {hasBy ? (
        <>
          <p className="st-hint">Riêng từng phương án (để trống thì theo dòng Trả lời đúng, Trả lời sai ở trên):</p>
          {letters.map((o: any, j: any) => (
            <Fragment key={j}>
              {goSel(
                S,
                i,
                gp.concat('goBy', j),
                <>
                  {o}
                  {j === okI ? (
                    <>
                      {' '}
                      <small>· đáp án</small>
                    </>
                  ) : null}
                </>,
                'Theo Trả lời ' + (j === okI ? 'đúng' : 'sai'),
              )}
            </Fragment>
          ))}
          {Array.isArray(g.whyBy) ? null : (
            <div className="st-addons">
              <button type="button" className="st-chip" data-tva="why" data-sp={PA(gp)}>
                <Ic k="plus" />
                {' Viết lời giải thích riêng từng phương án'}
              </button>
            </div>
          )}
        </>
      ) : byOpt ? (
        <div className="st-addons">
          <button type="button" className="st-chip" data-tva="by" data-sp={PA(gp)}>
            <Ic k="plus" />
            {' Rẽ riêng theo từng phương án'}
          </button>
          {Array.isArray(g.whyBy) ? null : (
            <button type="button" className="st-chip" data-tva="why" data-sp={PA(gp)}>
              <Ic k="plus" />
              {' Viết lời giải thích riêng từng phương án'}
            </button>
          )}
        </div>
      ) : null}
      {byOpt && Array.isArray(g.whyBy) ? (
        <>
          <p className="st-hint">
            Lời giải thích hiện ngay sau khi chọn (để trống thì dùng ô Giải thích của câu hỏi; phương án đã có đoạn video riêng thì để video nói):
          </p>
          {letters.map((o: any, j: any) => (
            <Fragment key={j}>{text(gp.concat('whyBy', j), o + (j === okI ? ' · đáp án' : ''), { wide: true, opt: true })}</Fragment>
          ))}
        </>
      ) : null}
      {tv.outs(g).some((a?: any) => !tv.hasOwn(q, i, a)) ? (
        <>
          <div className="st-addons">
            <button type="button" className="st-chip" data-tva="exps" data-sp={PA(gp)}>
              <Ic k="plus" />
              {' Tạo đoạn video giải thích cho từng câu trả lời'}
            </button>
          </div>
          <p className="st-hint">
            Dùng khi thầy quay riêng phần giảng cho từng đáp án (có thể để cuối video). App tạo sẵn các đoạn và nối đường đi, bạn chỉ cần đặt giờ.
          </p>
        </>
      ) : null}
    </>
  );
  return (
    <div className="st-tvs border-[1.5px] border-line rounded-12 bg-card scroll-mt-3 [&.on]:bg-soft on" data-di={i} data-tvid={g.id}>
      {headH}
      <div className="st-fields flex flex-wrap gap-y-3 gap-x-3.5 px-3 pt-1 pb-3.5">
        {text(gp.concat('name'), 'Tên đoạn (học viên thấy dưới video)', { wide: true, ph: 'Ví dụ: Tính từ đứng trước danh từ' })}
        {timeF(gp.concat('from'), 'Bắt đầu', i, 'from')}
        {timeF(gp.concat('to'), 'Dừng ở', i, 'to')}
        <div className="st-f sm justify-start pt-5.5">
          <button type="button" className="st-btn ghost sm" data-tva="play" data-sp={PA(gp)}>
            <Ic k="eye" />
            {' Xem đoạn này'}
          </button>
        </div>
        {text(gp.concat('note'), 'Ghi chú ngắn của đoạn', {
          wide: true,
          area: true,
          rows: 2,
          opt: true,
          hint: 'Hiện dưới video (trên máy tính tối đa 2 dòng). Học viên không mở được YouTube vẫn đọc được phần này rồi trả lời câu hỏi.',
        })}
        {g.src !== undefined ? (
          linkF(gp.concat('src'), 'Video riêng của đoạn này', { own: true })
        ) : (
          <div className="st-addons wide">
            <button type="button" className="st-chip" data-sa="set" data-sp={PA(gp.concat('src'))} data-val={'""'}>
              <Ic k="plus" />
              {' Dùng video khác cho đoạn này'}
            </button>
          </div>
        )}
        {k ? (
          <div className="st-sub wide">
            <div className="[flex-basis:100%] flex justify-between items-center">
              <b>Câu hỏi khi video dừng</b>
              <span className="st-row-add">
                <Chon className="st-in st-sm" data-subkind={PA(gp.concat('ask'))} aria-label="Dạng câu hỏi">
                  {A.qt.ASK.map((x: any, iK: number) => (
                    <Muc key={iK} value={x} selected={!!(x === k.kind)}>
                      {St.KN[x] || x}
                    </Muc>
                  ))}
                </Chon>
                <button type="button" className="st-btn ghost sm" data-tva="noask" data-sp={PA(gp)}>
                  <Ic k="x" />
                  {' Bỏ câu hỏi'}
                </button>
              </span>
            </div>
            {qtFields(gp.concat('ask'), k, k.kind, true)}
          </div>
        ) : (
          <div className="st-addons wide">
            <button type="button" className="st-chip" data-sa="set" data-sp={PA(gp.concat('ask'))} data-val={J(St.SUBTPL('mc'))}>
              <Ic k="plus" />
              {' Dừng video và hỏi ở cuối đoạn'}
            </button>
          </div>
        )}
        <div className="st-sub wide st-tvways">
          <div className="[flex-basis:100%] flex justify-between items-center">
            <b>Video chạy tiếp tới đâu</b>
          </div>
          {ways}
          {k && i + 1 < S.length && new Set(tv.outs(g).map((a?: any) => tv.target(q, i, a))).size === 1 ? (
            <p className="st-hint">
              <Ic k="warn" />
              {' Đúng và sai đang đi cùng một đường. Muốn người trả lời sai được giảng lại thì chọn đoạn khác ở dòng Trả lời sai.'}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* Cả biểu mẫu của một video. toeic.js gọi, sau khi đã chọn đoạn đang mở */
export function soanVideo(p: any, q: any) {
  const S = q.segs;
  const askN = S.filter((g?: any) => g.ask).length;
  return (
    <>
      {card(
        'Video',
        <>
          {text(p.concat('p'), 'Tên bài', { wide: true, ph: 'Ví dụ: Từ loại theo vị trí trong câu Part 5' })}
          {linkF(p.concat('src'), 'Link YouTube')}
          <div className="st-f wide">
            <label>Cho phép bấm nhanh</label>
            <div className="st-seg">
              {[
                [false, 'Không, xem lần lượt'],
                [true, 'Có, tua được'],
              ].map(([v, t]: any, iK: number) => (
                <label key={iK}>
                  <O type="radio" name={chuoi`tvfast${p.join('')}`} data-sbool={PA(p.concat('fast'))} value={v ? 1 : 0} checked={!!(!!q.fast === v)} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
            <small className="st-hint">
              Bật cho bài demo: người xem có ô tích Cho phép bấm nhanh trên video, kéo thanh để tua và bấm số để tới thẳng câu hỏi. Bài học thật nên để Không,
              để học viên nghe giảng rồi mới trả lời.
            </small>
          </div>
          <div className="st-addons wide">
            <button type="button" className="st-btn pri" data-tva="panel" data-sp={PA(p)}>
              <Ic k="eye" />
              {' Mở video, đặt điểm chạm'}
            </button>
          </div>
        </>,
      )}
      {card(
        <>
          {'Các điểm chạm '}
          <small>{chuoi`· ${askN} câu hỏi, ${S.length} đoạn`}</small>
        </>,
        <>
          <p className="st-hint wide">
            {'Cả bài là một video dài. Mở video, tới chỗ muốn hỏi thì bấm '}
            <b>Thêm điểm chạm ở đây</b>: video sẽ dừng đúng chỗ đó, hỏi, rồi chạy tiếp. Mỗi điểm chạm là một dòng dưới đây; trả lời sai thì mặc định vẫn chạy
            tiếp, muốn xem lại hay sang chỗ khác thì đổi ở từng dòng.
          </p>
          <div className="st-tvl [flex-basis:100%] flex flex-col gap-2" data-dnd={PA(p.concat('segs'))}>
            {rong(S.map((g: any, i: any) => <Fragment key={i}>{segHTML(p, q, S, i)}</Fragment>)) || <p className="text-faint text-13 mx-0 my-1">Chưa có đoạn nào.</p>}
          </div>
          <div className="st-addons wide">
            <button type="button" className="st-chip" data-tva="add" data-sp={PA(p)}>
              <Ic k="plus" />
              {' Thêm đoạn'}
            </button>
            <button type="button" className="st-chip" data-tva="paste" data-sp={PA(p)}>
              <Ic k="paste" />
              {' Dán danh sách đoạn'}
            </button>
          </div>
        </>,
      )}
      {card('Sau khi xem xong', exF(p))}
    </>
  );
}

/* Khung nổi xem video để lấy mốc. Đồng hồ, khung phát, lời báo do toeic.js ghi vào, nên ở đây để trống */
export const soanLayMoc = () => (
  <>
    <header>
      <b>Lấy mốc</b>
      <span className="st-tvc flex-1 text-15 font-bold mono" aria-live="off" />
      <button type="button" className="st-ib" data-tvp="min" aria-label="Thu gọn hoặc mở rộng khung video" title="Thu gọn, mở rộng">
        <Ic k="chevd" />
      </button>
      <button type="button" className="st-ib" data-tvp="close" aria-label="Đóng khung video">
        <Ic k="x" />
      </button>
    </header>
    <div className="st-tvv aspect-[16/9] rounded-10 overflow-hidden bg-[#111]" />
    <p className="st-tvm text-13 text-[color:var(--bad,#c33)] mx-0 mt-2 mb-0" hidden />
    <footer>
      <button type="button" className="st-btn ghost sm" data-tvp="-5">
        −5 giây
      </button>
      <button type="button" className="st-btn ghost sm" data-tvp="-1">
        −1
      </button>
      <button type="button" className="st-btn pri sm" data-tvp="toggle">
        Phát, dừng
      </button>
      <button type="button" className="st-btn ghost sm" data-tvp="1">
        +1
      </button>
      <button type="button" className="st-btn ghost sm" data-tvp="5">
        +5 giây
      </button>
      <button type="button" className="st-btn pri sm st-tvcut" data-tvp="cut">
        <Ic k="plus" />
        {' Thêm điểm chạm ở đây'}
      </button>
    </footer>
  </>
);
export const soanDanDoan = () => (
  <>
    <p className="st-hint">
      Mỗi dòng một đoạn: giờ bắt đầu, giờ dừng, tên đoạn, ghi chú. Các cột cách nhau bằng dấu | hoặc Tab (dán thẳng từ Excel, Google Sheet). Đặt câu hỏi và chỗ
      rẽ sau khi dán.
    </p>
    <textarea
      id="st-tvx"
      className="st-in st-ta mono"
      rows={10}
      placeholder="0:00 | 1:24 | Mỗi từ loại có một chỗ đứng | Danh từ đứng đầu câu và sau động từ"
    />
  </>
);
