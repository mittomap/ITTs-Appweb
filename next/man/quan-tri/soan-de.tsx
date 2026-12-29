import { Fragment } from 'react';
import { Html } from '../nen/html';
import { A, Chon, chuoi, Muc, rong } from './nen';
import { pageForm, qtFields } from './soan-cau';
import { head } from './soan-khoa';
import { Ic, PA, St, W, addon, card, choice, grid, list, num, paraSel, sel, strip, text, ttsBar } from './soan-o';

/* Trình soạn: đề luyện tập, đề thi thử */

export function testBody(T?: any, tp?: any, r?: any, go?: any) {
  const body: any = [];
  if (T.qs) {
    const qi = Math.min(r.qi || 0, Math.max(0, T.qs.length - 1)),
      qp = tp.concat('qs', qi);
    const isT = (q?: any) => q && q.kind && q.kind !== 'mc';
    const items = T.qs.map((q?: any, i?: any) => ({
      n: i + 1,
      sub: isT(q) ? St.KN[q.kind] : 'Câu',
      title: q.p,
      err: (isT(q) ? St.pageErr(q) : St.qErr(q)).length + (T.skill === 'listening' && St.blankS(q.audio) ? 1 : 0),
      href: go(i),
    }));
    if (T.skill === 'reading')
      body.push(
        <Fragment key={body.length}>
          {card(
            'Bài đọc',
            <>
              {text(tp.concat('passage', 'title'), 'Tiêu đề', { wide: true })}
              {list(tp.concat('passage', 'text'), 'Các đoạn', { area: true, add: 'Thêm đoạn' })}
              {grid(tp.concat('passage', 'vocab'), 'Từ vựng trong bài', [{ label: 'Từ' }, { label: 'Nghĩa' }], { add: 'Thêm từ' })}
            </>,
          )}
        </Fragment>,
      );
    body.push(
      <section key={body.length} className="st-card">
        <div className="st-ch">
          <h3>Câu hỏi</h3>
        </div>
        {strip(tp.concat('qs'), items, T.qs.length ? qi : null, {
          go: go('{i}'),
          adds: [['pq', 'Câu hỏi']],
          one: 'câu',
          imp: T.skill === 'listening' ? 'pql' : 'pq',
          label: 'Các câu',
        })}
      </section>,
    );
    const Q = T.qs[qi],
      qk = Q && Q.kind ? Q.kind : 'mc';
    const qsel = (
      <div className="st-kind [&_label]:font-semibold [&_label]:text-[12.5px] [&_label]:text-mute [&_select]:font-semibold">
        <label>Dạng câu</label>
        <Chon className="st-in" data-subkind={PA(qp)}>
          {St.SUBK.map((x: any, iK: number) => (
            <Muc key={iK} value={x} selected={!!(x === qk)}>
              {St.KN[x]}
            </Muc>
          ))}
        </Chon>
        <small className="st-hint">Đề thi thật chỉ có Trắc nghiệm. Dạng khác hợp với đề luyện ôn kiến thức.</small>
      </div>
    );
    if (T.qs.length)
      body.push(
        <Fragment key={body.length}>
          <div className="st-pageh flex items-center gap-3 flex-wrap [&_h2]:text-17 [&_h2]:m-0">
            <h2>{chuoi`Câu ${qi + 1}`}</h2>
          </div>
          {card(
            '',
            <>
              {qsel}
              {T.skill === 'listening' ? (
                <>
                  {text(qp.concat('audio'), 'Lời đọc (đoạn nghe)', { wide: true, area: true })}
                  {ttsBar(qp.concat('audio'))}
                </>
              ) : null}
              {isT(Q) ? (
                qtFields(qp, Q, qk, true)
              ) : (
                <>
                  {text(qp.concat('p'), 'Câu hỏi', { wide: true })}
                  {choice(qp.concat('opts'), qp.concat('a'))}
                  {text(qp.concat('ex'), 'Giải thích', { wide: true, area: true, rows: 2 })}
                </>
              )}
              {T.skill === 'reading' && T.passage ? paraSel(qp.concat('para'), T.passage.text, Q.p, Q.ex) : null}
            </>,
          )}
        </Fragment>,
      );
  } else if (T.skill === 'writing') {
    return card(
      'Đề viết',
      <>
        {text(tp.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 5 })}
        {num(tp.concat('min'), 'Số từ yêu cầu', { suf: 'từ' })}
        {list(tp.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' })}
        {text(tp.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 8 })}
      </>,
    );
  } else if (T.stages) {
    const qi = Math.min(r.qi || 0, Math.max(0, T.stages.length - 1)),
      sp2 = tp.concat('stages', qi);
    return (
      <>
        <section className="st-card">
          <div className="st-ch">
            <h3>Các phần nói</h3>
          </div>
          {strip(
            tp.concat('stages'),
            T.stages.map((s?: any, i?: any) => ({
              n: i + 1,
              sub: (s.part || '').split('–')[0].trim() || 'Phần',
              title: s.q,
              err: St.blankS(s.q) ? 1 : 0,
              href: go(i),
            })),
            T.stages.length ? qi : null,
            { go: go('{i}'), adds: [['stage', 'Phần nói']], one: 'phần' },
          )}
        </section>
        {T.stages.length
          ? card(
              'Phần ' + (qi + 1),
              <>
                {text(sp2.concat('part'), 'Tên phần', { wide: true })}
                {text(sp2.concat('q'), 'Câu hỏi / tình huống', { wide: true, area: true, rows: 3 })}
                {num(sp2.concat('prep'), 'Chuẩn bị', { suf: 'giây' })}
                {num(sp2.concat('lim'), 'Thời gian nói', { suf: 'giây' })}
              </>,
            )
          : null}
      </>
    );
  }
  return body;
}

export function mixBody(T?: any, tp?: any, r?: any) {
  const L = T.blocks || (T.blocks = []),
    bi = Math.min(r.bi || 0, Math.max(0, L.length - 1)),
    B = L[bi],
    bp = tp.concat('blocks', bi);
  return (
    <>
      <section className="st-card">
        <div className="st-ch">
          <h3>
            {'Các phần của đề '}
            <small>· mỗi phần một dạng bài, học viên làm phần nào trước cũng được</small>
          </h3>
        </div>
        {strip(
          tp.concat('blocks'),
          L.map((b?: any, i?: any) => ({
            n: i + 1,
            sub: St.SKN[b.skill] || 'Phần',
            title: b.title,
            err: St.errAt(St.H.l('mixed', r.ti, i)),
            href: St.H.l('mixed', r.ti, i),
          })),
          L.length ? bi : null,
          { go: St.H.l('mixed', r.ti, '{i}'), adds: St.mixAdds(), one: 'phần', label: 'Các phần' },
        )}
      </section>
      {B ? (
        <>
          <div className="st-pageh flex items-center gap-3 flex-wrap [&_h2]:text-17 [&_h2]:m-0">
            <h2>
              {chuoi`Phần ${bi + 1} `}
              <small className="st-mute">{chuoi`· ${St.SKN[B.skill] || ''}`}</small>
            </h2>
          </div>
          {card(
            '',
            <>
              {text(bp.concat('title'), 'Dạng bài', { wide: true, hint: 'Ví dụ: Thông báo ngắn, Hội thoại, Viết đoạn email.' })}
              {text(bp.concat('note'), 'Gợi ý cách làm', { wide: true, hint: 'Một câu ngắn, hiện dưới tên phần.' })}
            </>,
          )}
          {testBody(B, bp, r, (i: any) => St.H.l('mixed', r.ti, bi, i))}
        </>
      ) : null}
    </>
  );
}

export function practiceMain() {
  const r = St.R;
  const cg = St.curGroup('p'),
    inG = (t?: any) => St.courseOfT(t) === cg;
  /* VSTEP, APTIS: đề Luyện tập do app trích từ đề Thi thử (de-luyen.js), không nằm trong W.PRACTICE nên phải nói rõ vì sao thấy 0 đề */
  const trich = /vstep|aptis/i.test(String(cg)) && (
    <p className="mx-0 mt-0 mb-3.5 px-3.5 py-3 rounded-12 bg-soft2 text-14 leading-[1.5] max-w-[80ch]" data-trich="">
      Đề Luyện tập VSTEP, APTIS app tự trích từ <a href={St.H.t()}>đề Thi thử</a>, nên con số ở đây chỉ đếm đề soạn thêm. Muốn sửa câu thì sửa ở đề Thi thử. Chọn đề nào làm đề mini, đề nào để dành thì vào{' '}
      <a href="#/quy-tac-hoc">Quy tắc học</a>.
    </p>
  );
  if (!r.sk)
    return (
      <>
        {head(
          'Luyện tập · ' + St.cshort(cg),
          'Đề luyện của khóa này theo từng kỹ năng, và đề Tổng hợp trộn nhiều dạng bài. Chọn khóa khác ở cây bên trái; mỗi đề đổi được khóa ở mục Thuộc khóa.',
        )}
        {trich}
        <div className="st-cards grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3">
          {St.skillsOf(cg).map(([k, n]: any, iK: number) => (
            <a key={iK} className="st-ccard flex flex-col gap-1.5 p-4 rounded-14 border border-line bg-card no-underline text-ink hover:border-red" href={St.H.l(k)} data-pc={cg}>
              <span className="st-pill">{n}</span>
              <b>{chuoi`${W.PRACTICE.filter((t?: any) => t.skill === k && inG(t)).length} đề`}</b>
              <small>{chuoi`${W.PRACTICE.filter((t?: any) => t.skill === k).length} đề ở mọi khóa`}</small>
            </a>
          ))}
        </div>
      </>
    );
  const list0 = W.PRACTICE.map((t?: any, i?: any) => [t, i]).filter(([t]: any) => t.skill === r.sk && inG(t));
  const T = r.ti != null ? W.PRACTICE[r.ti] : null;
  if (!T || T.skill !== r.sk) {
    return (
      <>
        {head('Luyện tập · ' + St.cshort(cg) + ' · ' + St.SKN[r.sk], 'Bấm một đề để soạn. Thêm đề mới bằng nút +, đề mới thuộc khóa đang chọn.')}
        {trich}
        {card(
          'Các đề ' + St.SKN[r.sk],
          <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-2">
            {list0.map(([t, i]: any, iK: number) => {
              const e = St.errAt(St.H.l(r.sk, i));
              return (
                <a key={iK} className="st-ses has" href={St.H.l(r.sk, i)}>
                  <b>{t.level || ''}</b>
                  <span>
                    {t.title || t.id}
                    <small>
                      {chuoi`${t.blocks ? chuoi`${t.blocks.length} phần` : t.qs ? chuoi`${t.qs.length} câu` : t.stages ? chuoi`${t.stages.length} phần` : 'Bài viết'} · ${t.blocks ? 'khoảng ' : ''}${t.mins || 0} phút`}
                      {A.nguonDe ? (
                        <>
                          {' '}
                          <Html h={A.nguonDe(t.id)} />
                        </>
                      ) : null}
                    </small>
                  </span>
                  {e ? <i className="st-e">{e}</i> : null}
                </a>
              );
            })}
            <button type="button" className="st-ses st-new" data-sa="addtest" data-sk={r.sk} data-cid={cg}>
              <Ic k="plus" />
              <span>{chuoi`Thêm đề ${St.SKN[r.sk].toLowerCase()}`}</span>
            </button>
          </div>,
        )}
      </>
    );
  }
  const tp: any = ['PRACTICE', r.ti];
  const meta = card(
    'Thông tin đề',
    <>
      {text(tp.concat('title'), 'Tên đề', { wide: true })}
      {text(tp.concat('level'), 'Trình độ', { cls: 'sm' })}
      {sel(tp.concat('exam'), 'Kỳ thi', St.examOpts(T))}
      {sel(tp.concat('course'), 'Thuộc khóa', St.courseOpts())}
      {num(tp.concat('mins'), 'Thời gian', { suf: 'phút' })}
      {sel(tp.concat('free'), 'Ai được làm', [
        ['', 'Theo khóa'],
        ['1', 'Mọi người (làm thử)'],
      ])}
      {text(tp.concat('id'), 'Mã đề', { mono: true, hint: 'Dùng để lưu kết quả học viên, hạn chế đổi.' })}
      {text(tp.concat('desc'), 'Mô tả ngắn', { wide: true, area: true, rows: 2 })}
    </>,
    {
      at: 'st-meta',
      acts: (
        <div className="st-cacts">
          <button type="button" className="st-btn ghost sm" data-sa="duptest" data-i={r.ti}>
            <Ic k="copy" />
            {' Nhân bản đề'}
          </button>
          <button type="button" className="st-btn ghost sm danger" data-sa="deltest" data-i={r.ti}>
            <Ic k="trash" />
            {' Xóa đề'}
          </button>
        </div>
      ),
    },
  );
  if (T.skill === 'mixed')
    return (
      <>
        {head(T.title || 'Đề mới', 'Tổng hợp · ' + (T.blocks || []).length + ' phần', <span className="st-pill">Tổng hợp</span>)}
        {meta}
        {mixBody(T, tp, r)}
      </>
    );
  const body = testBody(T, tp, r, (i: any) => St.H.l(r.sk, r.ti, i));
  return (
    <>
      {head(
        T.title || 'Đề mới',
        St.SKN[T.skill] + ' · ' + (T.qs ? T.qs.length + ' câu' : T.stages ? T.stages.length + ' phần' : 'bài viết'),
        <span className="st-pill">{St.SKN[T.skill]}</span>,
      )}
      {meta}
      {body}
    </>
  );
}

export function qTuple(p?: any, o?: any, label?: any) {
  const q = St.gv(p);
  return (
    <>
      {o.q != null ? text(p.concat(o.q), label || 'Câu hỏi', { wide: true }) : null}
      {choice(p.concat(o.opts), p.concat(o.a))}
      {text(p.concat(o.ex), 'Giải thích', { wide: true, area: true, rows: 2 })}
      {q ? '' : ''}
    </>
  );
}

export function mockMain() {
  const r = St.R;
  if (r.mi == null || !W.MOCKS[r.mi]) {
    const cg = St.curGroup('m');
    return (
      <>
        {head(
          'Thi thử · ' + St.cshort(cg),
          'Mỗi đề gồm các kỹ năng, mỗi kỹ năng có các phần, bài và câu. Chọn khóa khác ở cây bên trái; mỗi đề đổi được khóa ở mục Thuộc khóa.',
        )}
        {card(
          'Các đề thi thử',
          <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-2">
            {W.MOCKS.map((T?: any, i?: any) => [T, i])
              .filter(([T]: any) => St.courseOfT(T) === cg)
              .map(([T, i]: any, iK: number) => {
                const e = St.errAt(St.H.t(i));
                return (
                  <a key={iK} className="st-ses has" href={St.H.t(i)}>
                    <b>{T.no || i + 1}</b>
                    <span>
                      {T.title || T.id}
                      <small>
                        {T.secs ? chuoi`${(T.level || 'A2') + ' · ' + T.secs.length} kỹ năng` : chuoi`4 kỹ năng · ${St.mockCount(T)} câu trắc nghiệm`}
                        {A.nguonDe ? (
                          <>
                            {' '}
                            <Html h={A.nguonDe(T.id)} />
                          </>
                        ) : null}
                      </small>
                    </span>
                    {e ? <i className="st-e">{e}</i> : null}
                  </a>
                );
              })}
            <div className="st-add relative st-add-ses">
              <button type="button" className="st-ses st-new" data-menu="" aria-haspopup="true">
                <Ic k="plus" />
                <span>Thêm đề</span>
              </button>
              <div className="st-menu hidden absolute z-20 top-[calc(100%_+_6px)] left-0 w-82.5 max-h-[420px] overflow-auto bg-card border border-line rounded-12 [box-shadow:0_14px_40px_rgba(0,0,0,.16)] p-1.5 [&_button:hover]:bg-soft2 [&_b]:wrap-anywhere [&_small]:wrap-anywhere" role="menu">
                <button type="button" role="menuitem" data-sa="addmock" data-k="vstep" data-cid={cg}>
                  <b>Đề VSTEP 4 kỹ năng</b>
                  <small>Nghe, Đọc, Viết, Nói; bắt đầu với 1 câu mỗi phần</small>
                </button>
                <button type="button" role="menuitem" data-sa="addmock" data-k="a2" data-cid={cg}>
                  <b>Đề A2</b>
                  <small>Đọc, Nghe, Viết; mỗi phần chọn dạng riêng</small>
                </button>
              </div>
            </div>
          </div>,
        )}
      </>
    );
  }
  const T = W.MOCKS[r.mi],
    mp: any = ['MOCKS', r.mi];
  const meta = card(
    'Thông tin đề',
    <>
      {text(mp.concat('title'), 'Tên đề', { wide: true })}
      {num(mp.concat('no'), 'Số thứ tự')}
      {text(mp.concat('theme'), 'Chủ đề')}
      {T.secs ? text(mp.concat('level'), 'Trình độ', { cls: 'sm' }) : null}
      {sel(mp.concat('exam'), 'Kỳ thi', St.examOpts(T, !T.secs))}
      {sel(mp.concat('course'), 'Thuộc khóa', St.courseOpts())}
      {text(mp.concat('id'), 'Mã đề', { mono: true, hint: 'Dùng để lưu kết quả học viên, hạn chế đổi.' })}
    </>,
    {
      at: 'st-meta',
      acts: (
        <div className="st-cacts">
          <button type="button" className="st-btn ghost sm" data-sa="dupmock" data-i={r.mi}>
            <Ic k="copy" />
            {' Nhân bản đề'}
          </button>
          <button type="button" className="st-btn ghost sm danger" data-sa="delmock" data-i={r.mi}>
            <Ic k="trash" />
            {' Xóa đề'}
          </button>
        </div>
      ),
    },
  );
  const skillTabs = rong(
    (T.secs
      ? T.secs.map((Sx?: any, i?: any) => [i, St.SKN[Sx.k] || Sx.k, Sx.parts.length + ' phần'])
      : St.VSEC.map(([k, n]: any, i?: any) => [
          i,
          n,
          k === 'L'
            ? T.L.p1.length + T.L.p2.reduce((t?: any, g?: any) => t + g.qs.length, 0) + T.L.p3.reduce((t?: any, g?: any) => t + g.qs.length, 0) + ' câu'
            : k === 'R'
              ? T.R.reduce((t?: any, p?: any) => t + p.qs.length, 0) + ' câu · ' + T.R.length + ' bài'
              : k === 'W'
                ? T.W.length + ' bài'
                : T.S.length + ' câu',
        ])
    ).map(([i, n, sub]: any, iK: number) => (
      <a key={iK} className={chuoi`st-sk relative flex-[1_1_150px] flex flex-col gap-0.5 px-3.5 py-3 rounded-12 border-[1.5px] border-line bg-card no-underline text-ink [font:inherit] cursor-pointer text-left [&.on]:border-red [&.on]:bg-[color-mix(in_srgb,var(--red)_5%,var(--card))] [&_b]:text-15 [&_small]:text-faint${r.sec === i ? ' on' : ''}`} href={St.H.t(r.mi, i)}>
        <b>{n}</b>
        <small>{sub}</small>
        {St.errAt(St.H.t(r.mi, i)) ? <i className="st-e">{St.errAt(St.H.t(r.mi, i))}</i> : null}
      </a>
    )),
  );
  const top = (
    <>
      {head(
        T.title || 'Đề thi thử',
        T.secs
          ? (A.examOf(T) === 'TOEIC' ? 'Đề TOEIC' : String(T.exam || '').toUpperCase() === 'APTIS' ? 'Đề APTIS ' + (T.level || '') : 'Đề A2') +
              ' · ' +
              T.secs.length +
              ' kỹ năng'
          : 'Đề VSTEP · Nghe, Đọc, Viết, Nói',
        <span className="st-pill">{chuoi`ĐỀ ${T.no || r.mi + 1}`}</span>,
      )}
      <div className="flex gap-2 flex-wrap" data-tour-at="st-skills">
        {skillTabs}
        {T.secs && T.secs.length < (String(T.exam || '').toUpperCase() === 'APTIS' ? 5 : 3) ? (
          <button type="button" className="st-sk relative flex-[1_1_150px] flex flex-col gap-0.5 px-3.5 py-3 rounded-12 border-[1.5px] border-line bg-card no-underline text-ink [font:inherit] cursor-pointer text-left [&.on]:border-red [&.on]:bg-[color-mix(in_srgb,var(--red)_5%,var(--card))] [&_b]:text-15 [&_small]:text-faint st-new" data-sa="adda2sec" data-i={r.mi}>
            <Ic k="plus" />
            <small>Thêm kỹ năng</small>
          </button>
        ) : null}
      </div>
    </>
  );
  if (r.sec == null)
    return (
      <>
        {top}
        {meta}
      </>
    );
  return (
    <>
      {top}
      {T.secs ? a2Sec(T, mp, r) : vstepSec(T, mp, r)}
    </>
  );
}

export function vstepSec(T?: any, mp?: any, r?: any) {
  const sec = r.sec,
    go = (...a: any) => St.H.t(r.mi, sec, ...a);
  if (sec === 0) {
    const part = Math.min(r.part || 0, 2);
    const tabs = (
      <nav className="st-ptabs flex gap-1 flex-wrap [border-bottom:1px_solid_var(--line)] pb-0">
        {['Phần 1 · Thông báo ngắn', 'Phần 2 · Hội thoại', 'Phần 3 · Bài nói'].map((t: any, i: any) => (
          <a key={i} href={go(i)} className={i === part ? 'on' : ''}>
            {t}
            {St.errAt(go(i)) ? <i className="inline-block w-1.75 h-1.75 rounded-[50%] bg-amb ml-1.25 [vertical-align:2px]" /> : null}
          </a>
        ))}
      </nav>
    );
    if (part === 0) {
      const L1 = T.L.p1,
        qi = Math.min(r.grp || 0, Math.max(0, L1.length - 1)),
        qp = mp.concat('L', 'p1', qi);
      return (
        <>
          {tabs}
          <section className="st-card">
            <div className="st-ch">
              <h3>
                {'Câu trong phần 1 '}
                <small>· mỗi câu một đoạn nghe</small>
              </h3>
            </div>
            {strip(
              mp.concat('L', 'p1'),
              L1.map((q?: any, i?: any) => ({ n: i + 1, sub: 'Câu', title: q[1], err: St.qErr(q, St.TQ1).length + (St.blankS(q[0]) ? 1 : 0), href: go(0, i) })),
              L1.length ? qi : null,
              { go: go(0, '{i}'), adds: [['p1', 'Câu']], one: 'câu', imp: 'p1' },
            )}
          </section>
          {L1.length
            ? card(
                'Câu ' + (qi + 1),
                <>
                  {text(qp.concat(0), 'Lời đọc (đoạn nghe)', { wide: true, area: true })}
                  {qTuple(qp, St.TQ1)}
                </>,
              )
            : null}
        </>
      );
    }
    const pk = 'p' + (part + 1),
      G = T.L[pk],
      gi = Math.min(r.grp || 0, Math.max(0, G.length - 1)),
      gp = mp.concat('L', pk, gi),
      g = G[gi];
    const h = [
      <Fragment key={0}>
        {tabs}
        <section className="st-card">
          <div className="st-ch">
            <h3>
              {'Các bài nghe '}
              <small>· mỗi bài một đoạn nghe, nhiều câu</small>
            </h3>
          </div>
          {strip(
            mp.concat('L', pk),
            G.map((x?: any, i?: any) => ({ n: i + 1, sub: x.qs.length + ' câu', title: x.title, err: St.errAt(go(part, i)), href: go(part, i) })),
            G.length ? gi : null,
            { go: go(part, '{i}'), adds: [['lgrp', 'Bài nghe']], one: 'bài nghe' },
          )}
        </section>
      </Fragment>,
    ];
    if (g) {
      const qi = Math.min(r.q || 0, Math.max(0, g.qs.length - 1)),
        qp = gp.concat('qs', qi);
      h.push(
        <Fragment key={h.length}>
          {card(
            'Bài nghe ' + (gi + 1),
            <>
              {text(gp.concat('title'), 'Tên bài', { wide: true })}
              {text(gp.concat('audio'), 'Lời đọc (đoạn nghe)', { wide: true, area: true, rows: 5 })}
            </>,
          )}
          <section className="st-card">
            <div className="st-ch">
              <h3>{chuoi`Câu hỏi của bài ${gi + 1}`}</h3>
            </div>
            {strip(
              gp.concat('qs'),
              g.qs.map((q?: any, i?: any) => ({ n: i + 1, sub: 'Câu', title: q[0], err: St.qErr(q, St.TQ).length, href: go(part, gi, i) })),
              g.qs.length ? qi : null,
              { go: go(part, gi, '{i}'), adds: [['tq', 'Câu']], one: 'câu', imp: 'tq' },
            )}
          </section>
          {g.qs.length ? card('Câu ' + (qi + 1), qTuple(qp, St.TQ)) : null}
        </Fragment>,
      );
    }
    return h;
  }
  if (sec === 1) {
    const pi = Math.min(r.part || 0, Math.max(0, T.R.length - 1)),
      P = T.R[pi],
      pp = mp.concat('R', pi);
    const h = [
      <section key={0} className="st-card">
        <div className="st-ch">
          <h3>Các bài đọc</h3>
        </div>
        {strip(
          mp.concat('R'),
          T.R.map((x?: any, i?: any) => ({ n: i + 1, sub: x.qs.length + ' câu', title: x.title, err: St.errAt(go(i)), href: go(i) })),
          T.R.length ? pi : null,
          { go: go('{i}'), adds: [['rpass', 'Bài đọc']], one: 'bài đọc' },
        )}
      </section>,
    ];
    if (P) {
      const qi = Math.min(r.grp || 0, Math.max(0, P.qs.length - 1)),
        qp = pp.concat('qs', qi);
      h.push(
        <div key={h.length} className="st-split [&>div]:flex [&>div]:flex-col [&>div]:gap-3.5">
          {card(
            'Bài đọc ' + (pi + 1),
            <>
              {text(pp.concat('title'), 'Tiêu đề', { wide: true })}
              {list(pp.concat('text'), 'Các đoạn', { area: true, add: 'Thêm đoạn' })}
            </>,
          )}
          <div>
            <section className="st-card">
              <div className="st-ch">
                <h3>Câu hỏi</h3>
              </div>
              {strip(
                pp.concat('qs'),
                P.qs.map((q?: any, i?: any) => ({ n: i + 1, sub: 'Câu', title: q[0], err: St.qErr(q, St.TQ).length, href: go(pi, i) })),
                P.qs.length ? qi : null,
                { go: go(pi, '{i}'), adds: [['tq', 'Câu']], one: 'câu', imp: 'tq' },
              )}
            </section>
            {P.qs.length
              ? card(
                  'Câu ' + (qi + 1),
                  <>
                    {qTuple(qp, St.TQ)}
                    {paraSel(qp.concat(4), P.text, P.qs[qi][0], P.qs[qi][3])}
                  </>,
                )
              : null}
          </div>
        </div>,
      );
    }
    return h;
  }
  if (sec === 2) {
    const ti = Math.min(r.part || 0, Math.max(0, T.W.length - 1)),
      tp = mp.concat('W', ti);
    return (
      <>
        <section className="st-card">
          <div className="st-ch">
            <h3>Các bài viết</h3>
          </div>
          {strip(
            mp.concat('W'),
            T.W.map((x?: any, i?: any) => ({ n: i + 1, sub: x.task || 'Task', title: x.prompt, err: St.blankS(x.prompt) ? 1 : 0, href: go(i) })),
            T.W.length ? ti : null,
            { go: go('{i}'), adds: [['wtask', 'Bài viết']], one: 'bài viết' },
          )}
        </section>
        {T.W[ti]
          ? card(
              'Bài viết ' + (ti + 1),
              <>
                {text(tp.concat('task'), 'Tên bài')}
                {num(tp.concat('min'), 'Số từ tối thiểu', { suf: 'từ' })}
                {num(tp.concat('mins'), 'Thời gian gợi ý', { suf: 'phút' })}
                {text(tp.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 6 })}
                {list(tp.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' })}
                {text(tp.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 8 })}
              </>,
            )
          : null}
      </>
    );
  }
  const si = Math.min(r.part || 0, Math.max(0, T.S.length - 1)),
    sp = mp.concat('S', si);
  return (
    <>
      <section className="st-card">
        <div className="st-ch">
          <h3>
            {'Các câu nói '}
            <small>· nhóm theo tên phần</small>
          </h3>
        </div>
        {strip(
          mp.concat('S'),
          T.S.map((x?: any, i?: any) => ({
            n: i + 1,
            sub: ((x.part || '').match(/Part \d/) || ['Câu'])[0],
            title: x.q,
            err: St.blankS(x.q) ? 1 : 0,
            href: go(i),
          })),
          T.S.length ? si : null,
          { go: go('{i}'), adds: [['scard', 'Câu nói']], one: 'câu nói' },
        )}
      </section>
      {T.S[si]
        ? card(
            'Câu ' + (si + 1),
            <>
              {text(sp.concat('part'), 'Phần (câu cùng tên phần sẽ hiện chung)', { wide: true })}
              {text(sp.concat('q'), 'Câu hỏi / tình huống', { wide: true, area: true, rows: 4 })}
              {num(sp.concat('prep'), 'Chuẩn bị', { suf: 'giây' })}
              {num(sp.concat('lim'), 'Thời gian nói', { suf: 'giây' })}
            </>,
          )
        : null}
    </>
  );
}

export function a2Sec(T?: any, mp?: any, r?: any) {
  const Sx = T.secs[r.sec];
  if (!Sx) return null;
  const sp = mp.concat('secs', r.sec),
    go = (...a: any) => St.H.t(r.mi, r.sec, ...a);
  const pi = Math.min(r.part || 0, Math.max(0, Sx.parts.length - 1)),
    P = Sx.parts[pi],
    pp = sp.concat('parts', pi);
  const ptName = (x?: any) => (St.A2PT.find((t?: any) => t[0] === (x.type === 'mcq' && x.items ? 'mcqa' : x.type)) || [])[1] || x.type;
  const h = [
    <Fragment key={0}>
      {card(
        'Kỹ năng ' + (St.SKN[Sx.k] || Sx.k),
        <>
          {sel(
            sp.concat('k'),
            'Kỹ năng',
            String(T.exam || '').toUpperCase() === 'APTIS' ? St.SKILLS : St.SKILLS.filter(([k]: any) => ['reading', 'listening', 'writing'].includes(k)),
            { sm: true },
          )}
          {num(sp.concat('mins'), 'Thời gian', { suf: 'phút' })}
          {Sx.k === 'listening' ? num(sp.concat('plays'), 'Số lần nghe', { suf: 'lần' }) : null}
        </>,
        {
          acts: (
            <button type="button" className="st-btn ghost sm danger" data-sa="dela2sec" data-i={r.sec}>
              <Ic k="trash" />
              {' Xóa kỹ năng'}
            </button>
          ),
        },
      )}
      <section className="st-card">
        <div className="st-ch">
          <h3>Các phần</h3>
        </div>
        {strip(
          sp.concat('parts'),
          Sx.parts.map((x?: any, i?: any) => ({
            n: i + 1,
            sub: ptName(x).split(' ')[0] === 'Trắc' ? 'Trắc nghiệm' : ptName(x).split('(')[0].trim().slice(0, 14),
            title: (x.title || '') + ' · ' + ptName(x),
            err: St.errAt(go(i)),
            href: go(i),
          })),
          Sx.parts.length ? pi : null,
          { go: go('{i}'), adds: St.A2PT.map((t?: any) => [t[0], t[1]]), one: 'phần' },
        )}
      </section>
    </Fragment>,
  ];
  if (!P) return h;
  const f = [
    <Fragment key={0}>
      {text(pp.concat('title'), 'Tên phần')}
      <div className="st-f">
        <label>Dạng</label>
        <div className="min-h-9.5 flex items-center px-2.5 py-0 rounded-9 bg-soft2 font-semibold">{ptName(P)}</div>
      </div>
      {text(pp.concat('note'), 'Hướng dẫn', { wide: true, area: true, rows: 2 })}
    </Fragment>,
  ];
  if (P.type === 'qt')
    f.push(
      <Fragment key={f.length}>
        {P.text !== undefined ? list(pp.concat('text'), 'Bài đọc dùng chung (mỗi ô một đoạn)', { area: true, add: 'Thêm đoạn' }) : null}
        <div className="st-addons wide">
          {addon(pp, 'text', 'Bài đọc dùng chung', [''])}
          {addon(pp, 'audio', 'Đoạn nghe dùng chung', '')}
        </div>
      </Fragment>,
    );
  else if (P.text !== undefined)
    f.push(
      <Fragment key={f.length}>
        {text(pp.concat('text'), P.type === 'cloze' ? 'Đoạn văn (đánh số chỗ trống, ví dụ (1) ...)' : 'Bài đọc', { wide: true, area: true, rows: 6 })}
      </Fragment>,
    );
  if (P.audio !== undefined) f.push(<Fragment key={f.length}>{text(pp.concat('audio'), 'Lời đọc (đoạn nghe)', { wide: true, area: true, rows: 5 })}</Fragment>);
  if (P.min !== undefined) f.push(<Fragment key={f.length}>{num(pp.concat('min'), 'Số từ tối thiểu', { suf: 'từ' })}</Fragment>);
  if (P.prompt !== undefined)
    f.push(
      <Fragment key={f.length}>
        {text(pp.concat('prompt'), 'Đề bài', { wide: true, area: true, rows: 4 })}
        {list(pp.concat('checks'), 'Tiêu chí tự chấm', { add: 'Thêm tiêu chí' })}
        {text(pp.concat('sample'), 'Bài mẫu', { wide: true, area: true, rows: 6 })}
      </Fragment>,
    );
  if (P.notices)
    f.push(
      <Fragment key={f.length}>
        {grid(
          pp.concat('notices'),
          'Các thông báo',
          [
            { label: 'Mã', w: '70px' },
            { label: 'Nội dung', area: true },
          ],
          { add: 'Thêm thông báo' },
        )}
      </Fragment>,
    );
  if (P.docs)
    f.push(
      <div key={f.length} className="st-f wide">
        <label>Tài liệu đọc</label>
        {P.docs.map((d: any, i: any) => (
          <div key={i} className="st-sub">
            {text(pp.concat('docs', i, 'h'), 'Tiêu đề', { wide: true })}
            {text(pp.concat('docs', i, 'body'), 'Nội dung', { wide: true, area: true, rows: 4 })}
            <button type="button" className="st-btn ghost sm danger" data-sa="rm" data-sp={PA(pp.concat('docs'))} data-i={i}>
              <Ic k="trash" />
              {' Bỏ tài liệu'}
            </button>
          </div>
        ))}
        <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(pp.concat('docs'))} data-blank={'{"h":"","body":""}'}>
          <Ic k="plus" />
          {' Thêm tài liệu'}
        </button>
      </div>,
    );
  if (P.formTitle !== undefined) f.push(<Fragment key={f.length}>{text(pp.concat('formTitle'), 'Tên form', { wide: true })}</Fragment>);
  if (P.given) f.push(<Fragment key={f.length}>{grid(pp.concat('given'), 'Dòng cho sẵn', [{ label: 'Nhãn' }, { label: 'Giá trị' }])}</Fragment>);
  if (P.form)
    f.push(
      <Fragment key={f.length}>
        {grid(
          pp.concat('form'),
          'Các ô cần điền',
          [
            { label: 'Nhãn' },
            { label: 'Đáp án chấp nhận', bar: true, w: '1.4fr' },
            { label: 'Giải thích' },
            { label: 'Chữ trước', w: '90px' },
            { label: 'Chữ sau', w: '90px' },
          ],
          { add: 'Thêm ô' },
        )}
      </Fragment>,
    );
  if (P.type === 'speak')
    f.push(
      <div key={f.length} className="st-f wide">
        <label>Các câu hỏi nói</label>
        {(P.items || []).map((it: any, i: any) => (
          <div key={i} className="st-sub">
            {text(pp.concat('items', i, 'q'), 'Câu ' + (i + 1), { wide: true, area: true, rows: 2 })}
            {num(pp.concat('items', i, 'prep'), 'Chuẩn bị', { suf: 'giây' })}
            {num(pp.concat('items', i, 'lim'), 'Thời gian nói', { suf: 'giây' })}
            {text(pp.concat('items', i, 'sample'), 'Câu mẫu', { wide: true, area: true, rows: 3 })}
          </div>
        ))}
      </div>,
    );
  if (P.type === 'sets')
    f.push(
      <Fragment key={f.length}>
        {sel(
          pp.concat('fixed'),
          'Phương án',
          [
            ['', 'In trên đề'],
            ['1', 'Chỉ đọc trong đoạn nghe (Part 1, Part 2)'],
          ],
          { sm: true },
        )}
        {num(pp.concat('gap'), 'Chờ mỗi câu (0 = mặc định)', { suf: 'giây' })}
      </Fragment>,
    );
  if (P.type === 'build')
    f.push(
      <Fragment key={f.length}>
        {grid(
          pp.concat('items'),
          'Các câu',
          [
            { label: 'Gợi ý (từ/ từ/ ...)', area: true },
            { label: 'Câu đúng', area: true },
          ],
          { add: 'Thêm câu' },
        )}
      </Fragment>,
    );
  h.push(<Fragment key={h.length}>{card('Phần ' + (pi + 1), f)}</Fragment>);
  if (P.type === 'sets') {
    h.push(<Fragment key={h.length}>{setsForm(P, pp, pi, r, go)}</Fragment>);
    return h;
  }
  if (P.type === 'qt') {
    const L = P.qs || [],
      qi = Math.min(r.grp || 0, Math.max(0, L.length - 1)),
      OK = A.qt.mockKinds(),
      adds = St.kindAdds()
        .filter((x?: any) => x[0] === '' || OK.includes(x[0]))
        .filter((x?: any, i?: any, a?: any) => x[0] !== '' || (a[i + 1] && a[i + 1][0] !== ''));
    const note = L[qi] ? St.fitNote(T, L[qi].kind) : '';
    h.push(
      <section key={h.length} className="st-card">
        <div className="st-ch">
          <h3>
            {'Câu hỏi '}
            <small>· câu nhiều ý chiếm nhiều số thứ tự, mỗi ý một điểm</small>
          </h3>
        </div>
        {strip(
          pp.concat('qs'),
          L.map((q?: any, i?: any) => ({ n: i + 1, sub: St.pageSub(q), title: q.p || q.q || '', err: St.pageErr(q).length, href: go(pi, i) })),
          L.length ? qi : null,
          { go: go(pi, '{i}'), adds, one: 'câu', label: 'Các câu' },
        )}
      </section>,
    );
    if (L[qi])
      h.push(
        <Fragment key={h.length}>
          {note ? (
            <p className="st-hint st-fit">
              <Ic k="warn" /> {note}
            </p>
          ) : null}
          {pageForm(pp.concat('qs', qi))}
        </Fragment>,
      );
    return h;
  }
  const qsArr = P.type === 'mcq' && P.items ? P.items : ['mcq', 'mcq1', 'cloze', 'match'].includes(P.type) ? P.qs : null;
  if (qsArr) {
    const key = P.items ? 'items' : 'qs',
      qi = Math.min(r.grp || 0, Math.max(0, qsArr.length - 1)),
      qp = pp.concat(key, qi);
    const tplK = P.type === 'cloze' ? 'czq' : P.type === 'match' ? 'mtq' : P.items ? 'a2item' : 'a2q';
    h.push(
      <section key={h.length} className="st-card">
        <div className="st-ch">
          <h3>Câu hỏi</h3>
        </div>
        {strip(
          pp.concat(key),
          qsArr.map((q?: any, i?: any) => ({
            n: i + 1,
            sub: 'Câu',
            err:
              P.type === 'cloze'
                ? St.qErr(q, St.CZ).length
                : P.type === 'match'
                  ? St.blankS(q[0])
                    ? 1
                    : 0
                  : P.items
                    ? St.qErr(q).length
                    : St.qErr(q, St.TQ).length,
            href: go(pi, i),
          })),
          qsArr.length ? qi : null,
          { go: go(pi, '{i}'), adds: [[tplK, 'Câu']], one: 'câu', imp: P.type === 'mcq' || P.type === 'mcq1' ? (P.items ? 'a2item' : 'tq') : '' },
        )}
      </section>,
    );
    if (qsArr.length) {
      if (P.type === 'cloze') h.push(<Fragment key={h.length}>{card('Chỗ trống ' + (qi + 1), qTuple(qp, St.CZ))}</Fragment>);
      else if (P.type === 'match')
        h.push(
          <Fragment key={h.length}>
            {card(
              'Câu ' + (qi + 1),
              <>
                {text(qp.concat(0), 'Câu mô tả', { wide: true })}
                {sel(
                  qp.concat(1),
                  'Thông báo đúng',
                  (P.notices || []).map((n?: any) => [n[0], n[0] + ' · ' + String(n[1]).split('\n')[0].slice(0, 40)]),
                  { sm: false },
                )}
                {text(qp.concat(2), 'Giải thích', { wide: true, area: true, rows: 2 })}
              </>,
            )}
          </Fragment>,
        );
      else if (P.items)
        h.push(
          <Fragment key={h.length}>
            {card(
              'Câu ' + (qi + 1),
              <>
                {text(qp.concat('audio'), 'Lời đọc', { wide: true, area: true })}
                {text(qp.concat('q'), 'Câu hỏi', { wide: true })}
                {choice(qp.concat('opts'), qp.concat('a'))}
                {text(qp.concat('ex'), 'Giải thích', { wide: true, area: true, rows: 2 })}
              </>,
            )}
          </Fragment>,
        );
      else
        h.push(
          <Fragment key={h.length}>
            {card(
              'Câu ' + (qi + 1),
              <>
                {qTuple(qp, St.TQ)}
                {P.type === 'mcq' && Array.isArray(P.text) ? paraSel(qp.concat(4), P.text, qsArr[qi][0], qsArr[qi][3]) : null}
              </>,
            )}
          </Fragment>,
        );
    }
  }
  return h;
}

export function setsForm(P?: any, pp?: any, pi?: any, r?: any, go?: any) {
  const L = P.sets || [],
    i = Math.min(r.grp || 0, Math.max(0, L.length - 1)),
    s = L[i],
    sp = pp.concat('sets', i),
    arts: any = [['', 'Không có']].concat(
      Object.keys(A.art || {})
        .filter((k?: any) => /^to[A-Z]/.test(k))
        .map((k?: any) => [k, k.slice(2)]),
    );
  let n: any = 0;
  const no = L.map((x?: any) => {
      const a = n + 1;
      n += (x.qs || []).length;
      return n > a ? a + '–' + n : String(a);
    }),
    err = (x?: any) =>
      (x.qs || []).reduce(
        (t?: any, q?: any) => t + (P.fixed ? (St.blankS(q[3]) ? 1 : 0) : St.qErr(P.docs || x.docs ? ['?'].concat(q.slice(1)) : q, St.TQ).length),
        0,
      );
  const h = [
    <section key={0} className="st-card">
      <div className="st-ch">
        <h3>
          {'Các bộ câu '}
          <small>· số ghi là số câu trong phần</small>
        </h3>
      </div>
      {strip(
        pp.concat('sets'),
        L.map((x?: any, k?: any) => ({
          n: k + 1,
          sub: 'Câu ' + no[k],
          title: (x.docs && x.docs[0] && x.docs[0].h) || String(x.tr || '').slice(0, 60),
          err: err(x),
          href: go(pi, k),
        })),
        L.length ? i : null,
        { go: go(pi, '{i}'), adds: [['a2set', 'Bộ câu']], one: 'bộ', label: 'Các bộ câu' },
      )}
    </section>,
  ];
  if (!s) return h;
  const f = [
    <Fragment key={0}>
      {text(sp.concat('audio'), 'File nghe (link mp3; để trống thì máy đọc lời thoại)', { wide: true })}
      {text(sp.concat('tr'), 'Lời thoại (mỗi lượt bắt đầu bằng Man: hoặc Woman:, hiện sau khi nộp bài)', { wide: true, area: true, rows: 4 })}
      {sel(sp.concat('pic'), 'Tranh có sẵn', arts, { sm: true })}
      {text(sp.concat('img'), 'Hoặc link ảnh', { wide: true })}
    </Fragment>,
  ];
  if (s.table)
    f.push(
      <Fragment key={f.length}>
        {text(sp.concat('table', 'title'), 'Tên bảng (Look at the graphic)', { wide: true })}
        {grid(
          sp.concat('table', 'rows'),
          'Bảng, dòng đầu là tên cột',
          (s.table.rows[0] || ['', '']).map((x?: any, k?: any) => ({ label: 'Cột ' + (k + 1) })),
          { add: 'Thêm dòng' },
        )}
      </Fragment>,
    );
  if (s.docs)
    f.push(
      <div key={f.length} className="st-f wide">
        <label>Bài đọc</label>
        {s.docs.map((d: any, k: any) => (
          <div key={k} className="st-sub">
            {text(sp.concat('docs', k, 'h'), 'Tiêu đề', { wide: true })}
            {list(sp.concat('docs', k, 'text'), 'Các đoạn (Part 6: viết ((1)), ((2)) ở chỗ trống)', { area: true, add: 'Thêm đoạn' })}
            <button type="button" className="st-btn ghost sm danger" data-sa="rm" data-sp={PA(sp.concat('docs'))} data-i={k}>
              <Ic k="trash" />
              {' Bỏ bài đọc'}
            </button>
          </div>
        ))}
        <button type="button" className="st-btn ghost sm" data-sa="addrow" data-sp={PA(sp.concat('docs'))} data-blank={'{"h":"","text":[""]}'}>
          <Ic k="plus" />
          {' Thêm bài đọc'}
        </button>
      </div>,
    );
  f.push(
    <div key={f.length} className="st-addons wide">
      {addon(sp, 'table', 'Bảng', {
        title: '',
        rows: [
          ['', ''],
          ['', ''],
        ],
      })}
      {addon(sp, 'docs', 'Bài đọc', [{ h: '', text: [''] }])}
    </div>,
  );
  h.push(<Fragment key={h.length}>{card('Bộ ' + (i + 1), f)}</Fragment>);
  h.push(
    (s.qs || []).map((q: any, k: any) => (
      <Fragment key={k}>
        {card('Câu ' + (+no[i].split('–')[0] + k), qTuple(sp.concat('qs', k), St.TQ), {
          acts: (
            <button type="button" className="st-btn ghost sm danger" data-sa="rm" data-sp={PA(sp.concat('qs'))} data-i={k}>
              <Ic k="trash" />
              {' Xóa câu'}
            </button>
          ),
        })}
      </Fragment>
    )),
  );
  {
    h.push(
      <p key={h.length}>
        <button type="button" className="st-btn" data-sa="addrow" data-sp={PA(sp.concat('qs'))} data-blank={'["",["","","",""],0,""]'}>
          <Ic k="plus" />
          {' Thêm câu vào bộ này'}
        </button>
      </p>,
    );
    return h;
  }
}
