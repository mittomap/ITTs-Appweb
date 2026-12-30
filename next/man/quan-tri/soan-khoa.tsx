import { Html } from '../nen/html';
import { A, chuoi, O } from './nen';
import { taiLieu } from './soan-bai';
import { pageForm } from './soan-cau';
import { Ic, PA, St, W, card, grid, list, num, sel, strip, text } from './soan-o';

/* Trình soạn: khóa học, buổi, phần */

export function head(title?: any, sub?: any, pre?: any) {
  return (
    <div className="st-head flex items-start justify-between gap-3 [&_h1]:text-22 [&_h1]:inline [&_h1]:m-0 [&_h1]:align-middle">
      <div>
        {pre ? <>{pre} </> : null}
        <h1>{title}</h1>
        {sub ? <p className="st-mute">{sub}</p> : null}
      </div>
    </div>
  );
}

export function curTable() {
  const bases = Object.keys(W.PATHS || {}).flatMap((ex?: any) =>
    (W.PATHS[ex] || []).map((id?: any) => W.COURSES.find((c?: any) => c && c.id === id)).filter((c?: any) => c && !c.altOf),
  );
  /* Ô chưa có chương trình riêng thì Tư vấn đang tính bằng số tạm (GOAL.paceTam): ghi rõ số đó, để biết còn chỗ nào phải điền */
  const bang = A.paceTable(W.GOAL, A.goalData()) as any[],
    tamO = (id: string, s: string) => bang.find((x) => x.goc === id && x.sp === s && x.tam),
    soTam = bang.filter((x) => x.tam).length;
  return card(
    'Chương trình theo tốc độ',
    <>
      <p className="st-hint wide">
        Mỗi tốc độ có số bài và nội dung từng bài học riêng. Học viên chọn được một tốc độ khi đã nhập đủ bài học, đã có bài học trong app (lớp có giáo viên thì
        không cần) và đã bấm Cho học viên chọn.
      </p>
      {soTam ? (
        <p className="st-hint wide">
          {`Còn ${soTam} ô đang dùng số tạm để tư vấn (nhãn Số tạm). Bạn tạo chương trình, nhập đủ bài và tổng số giờ thì app, web tự tính lại.`}
        </p>
      ) : null}
      <div className="st-cur wide">
        <div className="grid grid-cols-[minmax(150px,1.1fr)_repeat(3,minmax(0,1fr))] gap-2 items-stretch text-[12.5px] font-bold text-faint px-0 pt-0 pb-2 max-760:hidden">
          <span>Chặng</span>
          {St.SPS.map((s: any, iK: number) => (
            <span key={iK}>{St.spName(s)}</span>
          ))}
        </div>
        {bases.map((b: any, iK: number) => (
          <div key={iK} className="st-curr grid grid-cols-[minmax(150px,1.1fr)_repeat(3,minmax(0,1fr))] gap-2 items-stretch px-0 py-2 [border-top:1px_solid_var(--line)] max-760:grid-cols-[1fr] [&>b]:self-center [&>b]:text-14">
            <b>{St.courseName(b)}</b>
            {St.SPS.map((s: any, iK: number) => {
              const c = s === 'mid' ? b : W.COURSES.find((x?: any) => x && x.altOf === b.id && St.spOf(x) === s),
                st = c && St.curState(c),
                tam = tamO(b.id, s),
                nhan = tam ? <em className="block mt-0.5 not-italic font-semibold text-[color:var(--ambI,#92400e)]">{`Số tạm: ${tam.bai} bài, ${tam.gio} giờ`}</em> : null;
              return c ? (
                <a key={iK} className={chuoi`st-curc flex items-center gap-2 min-h-11 px-3 py-2 [border:0] rounded-10 bg-soft2 text-ink2 [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-13 leading-[1.35] text-left no-underline cursor-pointer hover:bg-redT [&_svg]:flex-none ${st[0]}`} href={St.H.k(c.id)}>
                  <small className="hidden max-760:block max-760:flex-none max-760:w-19.5 max-760:text-[12.5px] max-760:font-bold">{St.spName(s)}</small>
                  <i className="st-curd flex-none w-2 h-2 rounded-[50%] bg-faint" />
                  <span>
                    {st[1]}
                    {nhan}
                  </span>
                </a>
              ) : (
                <button key={iK} type="button" className="st-curc flex items-center gap-2 min-h-11 px-3 py-2 [border:0] rounded-10 bg-soft2 text-ink2 [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-13 leading-[1.35] text-left no-underline cursor-pointer hover:bg-redT [&_svg]:flex-none new" data-sa="curnew" data-cid={b.id} data-sp1={s}>
                  <small className="hidden max-760:block max-760:flex-none max-760:w-19.5 max-760:text-[12.5px] max-760:font-bold">{St.spName(s)}</small>
                  <Ic k="plus" />
                  <span>
                    Tạo chương trình
                    {nhan}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </>,
    { at: 'st-toc-do' },
  );
}

export function curCard(c?: any, ci?: any) {
  const st = St.curState(c),
    b = W.COURSES.find((x?: any) => x && x.id === c.altOf),
    CL = (W.GOAL || {}).classes || [],
    k = CL.findIndex((x?: any) => x && x.cid === c.id);
  return card(
    'Tốc độ học',
    <>
      <p className="st-hint wide">{chuoi`Khóa này là một tốc độ khác của ${b ? St.courseName(b) : c.altOf}. ${st[1]}.`}</p>
      {sel(['COURSES', ci, 'speed'], 'Tốc độ', [['', 'Tự nhận']].concat(St.SPS.slice(1).map((s?: any) => [s, St.spName(s)])), { sm: true })}
      <div className="st-f">
        <label>Cách học</label>
        <div className="st-cacts justify-start">
          <button type="button" className={chuoi`st-btn sm${k < 0 ? ' pri' : ''}`} aria-pressed={k < 0} data-sa="curcls" data-cid={c.id} data-on="">
            Tự học trên app
          </button>
          <button type="button" className={chuoi`st-btn sm${k < 0 ? '' : ' pri'}`} aria-pressed={k >= 0} data-sa="curcls" data-cid={c.id} data-on="1">
            Lớp có giáo viên
          </button>
        </div>
      </div>
      {k < 0 ? null : (
        <>
          {num(['GOAL', 'classes', k, 'selfMin'], 'Tự học thêm mỗi ngày', { suf: 'phút' })}
          {num(['GOAL', 'classes', k, 'fee'], 'Học phí lớp', { suf: 'đồng', step: 1000 })}
        </>
      )}
      {text(['COURSES', ci, 'why'], 'Hợp với nhu cầu nào', {
        wide: true,
        ph: ((W.GOAL || {}).paceWhy || {})[St.spOf(c)] || '',
        hint: 'Để trống thì dùng câu chung của tốc độ. Chỉ điền khi chương trình khóa này khác câu chung.',
      })}
      {text(['GOAL', 'paceNeed', c.id], 'Đầu vào cần có', {
        wide: true,
        ph: 'Ví dụ: Core từ 35/50, không kỹ năng nào dưới A2',
        hint: 'App hỏi học viên đã đủ mức này chưa trước khi nhận tốc độ. Để trống thì không hỏi.',
      })}
    </>,
    {
      acts: (
        <div className="st-cacts">
          <button type="button" className="st-btn sm" data-sa="curshow" data-cid={c.id}>
            {c.draft ? 'Cho học viên chọn' : 'Ẩn khỏi học viên'}
          </button>
        </div>
      ),
    },
  );
}

export function courseMain() {
  const r = St.R,
    mc = St.MAIN();
  if (!r.cid) {
    return (
      <>
        {head('Khóa học', 'Chọn một khóa ở cây bên trái. Mỗi khóa gồm các bài, mỗi bài có các phần, mỗi phần là một dải câu, mỗi câu theo một dạng câu.')}
        <div className="st-cards grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3">
          {W.COURSES.map((c: any, iK: number) => (
            <a key={iK} className="st-ccard flex flex-col gap-1.5 p-4 rounded-14 border border-line bg-card no-underline text-ink hover:border-red" href={St.H.k(c.id)}>
              <span className="st-pill">{c.exam}</span>
              <b>{St.courseName(c)}</b>
              <small>{chuoi`${(W.SYLLABUS[c.id] || []).length} bài trong lộ trình · ${St.sessionsOf(c.id).filter(Boolean).length} bài có nội dung`}</small>
            </a>
          ))}
        </div>
        {curTable()}
      </>
    );
  }
  const ci = W.COURSES.findIndex((c?: any) => c.id === r.cid),
    c = W.COURSES[ci];
  if (!c)
    return (
      <>
        {head('Không tìm thấy khóa', '')}
        <a className="st-btn" href={St.H.k()}>
          Về danh sách khóa
        </a>
      </>
    );
  const rows = St.syl(r.cid),
    ss = St.sessionsOf(r.cid);
  if (r.si == null) {
    return (
      <>
        {head(
          St.courseName(c),
          'Bấm một bài để soạn các phần và câu hỏi. Bài học có nội dung được học viên học từng trang; bài học chưa có nội dung hiện “Đang cập nhật”.',
          <span className="st-pill">{c.exam}</span>,
        )}
        {card(
          'Thông tin khóa',
          <>
            {text(['COURSES', ci, 'targetName'], 'Tên mục tiêu', { wide: true })}
            {text(['COURSES', ci, 'band'], 'Thang điểm / mô tả ngắn', { wide: true })}
            {c.altOf ? null : num(['COURSES', ci, 'sessions'], 'Số bài (hiện trên thẻ khóa)', { suf: 'bài học' })}
            {num(['COURSES', ci, 'hours'], 'Tổng số giờ thiết kế', {
              suf: 'giờ',
              hint: 'Số giờ học viên cần để học hết khóa này, chưa gồm đề thi thử. Form tư vấn chia số này cho số ngày để ra số giờ cần mỗi ngày. Để trống thì lấy số bài nhân số giờ mỗi bài.',
            })}
            {num(['COURSES', ci, 'perDay'], 'Nhịp chương trình khuyên', {
              suf: 'giờ mỗi ngày',
              step: 0.25,
              hint: 'Hiện trong form tư vấn. Để trống thì không nói số.',
            })}
            {text(['COURSES', ci, 'short'], 'Giới thiệu ngắn', { wide: true, area: true, rows: 2 })}
            <p className="st-hint wide">
              {'Ảnh bìa, kỳ thi và các trường khác của khóa: '}
              <a href={chuoi`#/khoa-hoc/${ci}`}>Thông tin khóa</a>
              {'. Trang giới thiệu (dành cho ai, trọng tâm, mốc kiểm tra): '}
              <a href={chuoi`#/gioi-thieu-khoa/~${encodeURIComponent(c.id)}`}>Giới thiệu khóa</a>.
            </p>
          </>,
          {
            acts: (
              <div className="st-cacts">
                <button type="button" className="st-btn ghost sm danger" data-sa="delcourse" data-cid={r.cid}>
                  <Ic k="trash" />
                  {' Xóa khóa'}
                </button>
              </div>
            ),
          },
        )}
        {c.altOf ? curCard(c, ci) : null}
        {card(
          'Các bài trong lộ trình',
          <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-2" data-dnd={PA(['SYLLABUS', r.cid])}>
            {rows.map((row: any, i: any) => {
              const has = !!ss[i],
                e = has ? St.errAt(St.H.k(r.cid, i)) : 0;
              return (
                <a
                  key={i}
                  className={chuoi`st-ses${has ? ' has' : ''}`}
                  href={St.H.k(r.cid, i)}
                  data-di={i}
                  draggable={has && r.cid === mc ? undefined : 'true'}
                >
                  <b>{has ? ss[i].no : row[0]}</b>
                  <span>
                    {(has ? ss[i].title : row[1]) || 'Bài mới'}
                    <small>
                      {has ? chuoi`${ss[i].parts.reduce((t?: any, p?: any) => t + p.pages.length, 0)} hoạt động` : 'Chưa có nội dung'}
                      {has && A.nguonBai ? (
                        <>
                          {' '}
                          <Html h={A.nguonBai(r.cid, ss[i])} />
                        </>
                      ) : null}
                    </small>
                  </span>
                  {e ? <i className="st-e">{e}</i> : null}
                </a>
              );
            })}
            <button type="button" className="st-ses st-new" data-sa="addses" data-cid={r.cid}>
              <Ic k="plus" />
              <span>Thêm bài học</span>
            </button>
          </div>,
          {
            acts: (
              <div className="st-cacts">
                {r.cid === mc ? null : (
                  <button type="button" className="st-btn ghost sm" data-sa="curpaste" data-cid={r.cid} data-tour-at="st-cur-paste">
                    <Ic k="paste" />
                    {' Dán từ Excel'}
                  </button>
                )}
                {rows.length ? (
                  <button type="button" className="st-btn ghost sm danger" data-sa="clrses" data-cid={r.cid}>
                    <Ic k="trash" />
                    {' Xóa toàn bộ bài học'}
                  </button>
                ) : null}
              </div>
            ),
          },
        )}
      </>
    );
  }
  const row = rows[r.si],
    S0 = ss[r.si],
    sp = S0 ? St.sesAt(r.cid, r.si).sp : null;
  if (!row && !S0)
    return (
      <>
        {head('Không tìm thấy bài này', '')}
        <a className="st-btn" href={St.H.k(r.cid)}>
          Về khóa
        </a>
      </>
    );
  const rp: any = ['SYLLABUS', r.cid, r.si];
  const outline = row
    ? card(
        'Trên trang Lộ trình (đến ngày thi)',
        <>
          {text(rp.concat(1), 'Chủ đề bài học', { wide: true })}
          {text(rp.concat(2), 'Mục tiêu bài học', { wide: true, area: true, rows: 2 })}
          {sel(
            rp.concat(3),
            'Loại bài học',
            [
              ['learn', 'Học bài mới'],
              ['review', 'Ôn tập'],
              ['test', 'Kiểm tra'],
            ],
            { sm: true },
          )}
        </>,
      )
    : null;
  if (!S0) {
    const main = r.cid === mc,
      next = !main || r.si === ss.length;
    return (
      <>
        {head(
          'Bài học ' + (row[0] || r.si + 1) + ' · ' + (row[1] || 'Bài mới'),
          next
            ? 'Bài này chưa có nội dung bài học. Thêm phần để bắt đầu soạn.'
            : 'Soạn các bài theo thứ tự: soạn xong Bài ' + ss.length + ' rồi mới tới bài này.',
        )}
        {next ? (
          <section className="st-card flex items-center justify-between gap-4 [border-style:dashed] flex-wrap [&_h3]:mx-0 [&_h3]:mt-0 [&_h3]:mb-1 [&_h3]:text-16 [&_p]:m-0 [&_p]:max-w-[620px]">
            <div>
              <h3>Thêm phần cho bài này</h3>
              <p className="st-mute">{chuoi`Mỗi bài gồm các phần, mỗi phần là một dải câu theo các dạng câu (trắc nghiệm, điền từ, nối, nghe, nói, viết…). ${St.isVid(c) ? 'Khóa này học bằng video tương tác: tạo khung gồm phần Video (dán link YouTube, đặt chỗ dừng, câu hỏi) và phần Bài luyện.' : chuoi`Bắt đầu với một phần trống, hoặc tạo sẵn khung 5 phần Vocabulary · Noticing · Grammar · Practice · ${c.exam || 'VSTEP'} như khóa B1.`} Thêm, bớt, đổi tên phần tùy ý.`}</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {St.isVid(c) ? (
                <>
                  <button type="button" className="st-btn pri" data-sa="mkses" data-m="5" data-cid={r.cid} data-i={r.si}>
                    <Ic k="plus" />
                    {' Tạo khung Video + Bài luyện'}
                  </button>
                  <button type="button" className="st-btn" data-sa="mkses" data-m="1" data-cid={r.cid} data-i={r.si}>
                    <Ic k="plus" />
                    {' Chỉ phần Video'}
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="st-btn pri" data-sa="mkses" data-m="1" data-cid={r.cid} data-i={r.si}>
                    <Ic k="plus" />
                    {' Thêm phần'}
                  </button>
                  <button type="button" className="st-btn" data-sa="mkses" data-m="5" data-cid={r.cid} data-i={r.si}>
                    <Ic k="plus" />
                    {' Tạo khung 5 phần'}
                  </button>
                </>
              )}
            </div>
          </section>
        ) : null}
        {outline}
        <div className="flex justify-end">
          <button type="button" className="st-btn ghost sm danger" data-sa="delrow" data-cid={r.cid} data-i={r.si}>
            <Ic k="trash" />
            {' Xóa bài học khỏi lộ trình'}
          </button>
        </div>
      </>
    );
  }
  const NP = S0.parts.length;
  const partItems = S0.parts.map((P?: any, pi?: any) => ({
    n: pi + 1,
    sub: P.name || 'Phần',
    title: (P.title || '') + ' · ' + St.soCau(P),
    err: St.errAt(St.H.k(r.cid, r.si, pi)),
    href: St.H.k(r.cid, r.si, pi),
  }));
  if (r.pi == null || r.pi >= NP) {
    return (
      <>
        {head(
          `Bài ${S0.no} · ${S0.title || 'Chưa đặt tên'}`,
          'Bấm một phần để soạn các câu. Kéo để đổi thứ tự phần, nút + để thêm phần.',
          <span className="st-pill">{St.courseName(c)}</span>,
        )}
        {card(
          'Các phần của bài học',
          strip(sp.concat('parts'), partItems, null, { go: St.H.k(r.cid, r.si, '{i}'), adds: [['part', 'Phần mới']], one: 'phần', label: 'Các phần' }),
          {
            acts: NP ? (
              <div className="st-cacts">
                <button type="button" className="st-btn ghost sm danger" data-sa="clrparts" data-p={PA(sp.concat('parts'))} data-go={St.H.k(r.cid, r.si)}>
                  <Ic k="trash" />
                  {' Xóa toàn bộ phần'}
                </button>
              </div>
            ) : (
              ''
            ),
          },
        )}
        {card(
          'Thông tin bài',
          <>
            {text(sp.concat('title'), 'Tên bài', { wide: true })}
            {text(sp.concat('sub'), 'Dòng phụ', { wide: true })}
            {num(sp.concat('mins'), 'Thời lượng', { suf: 'phút' })}
            {sel(sp.concat('free'), 'Ai được học', [
              ['', 'Người đã mua khóa'],
              ['1', 'Mọi người (bài học mẫu)'],
            ])}
            {text(sp.concat('id'), 'Mã bài học', { mono: true, hint: 'Dùng để lưu tiến độ học viên, hạn chế đổi.' })}
          </>,
        )}
        {card(
          'Trọng tâm bài học',
          grid(
            sp.concat('focus'),
            'Hiện ở đầu bài học',
            [
              { label: 'Ký hiệu', w: '110px' },
              { label: 'Nội dung', area: true },
            ],
            { add: 'Thêm trọng tâm' },
          ),
        )}
        {card(
          'Tự đánh giá cuối bài học',
          grid(
            sp.concat('self'),
            'Học viên tự chấm từng tiêu chí',
            [
              { label: 'Tiêu chí', area: true },
              { label: 'Gợi ý ôn lại', area: true },
            ],
            { add: 'Thêm tiêu chí' },
          ),
        )}
        {A.hwAdmin ? taiLieu(sp) : null}
        {outline}
      </>
    );
  }
  const pp = sp.concat('parts', r.pi),
    P = St.gv(pp),
    gi = Math.min(r.gi || 0, Math.max(0, P.pages.length - 1));
  const pageItems = P.pages.map((pg?: any, i?: any) => ({
    n: i + 1,
    sub: St.pageSub(pg),
    title: pg.p || pg.instr || '',
    err: St.pageErr(pg).length,
    href: St.H.k(r.cid, r.si, r.pi, i),
  }));
  const partHead = (
    <section className="st-card flex flex-col gap-2.5">
      <div className="st-phrow flex items-center gap-2 flex-wrap">
        <span className="st-pill">{chuoi`BÀI ${S0.no} · PHẦN ${r.pi + 1}`}</span>
        <O className="st-in w-45 min-h-7.5 px-2.5 py-1 rounded-full bg-bluT border-transparent text-blu font-bold text-13" data-sp={PA(pp.concat('name'))} value={P.name || ''} aria-label="Tên phần" placeholder="Tên phần (Vocabulary...)" />
        <span className="st-mute">{chuoi`${St.soCau(P)} ·`}</span>
        <span className="st-mins inline-flex items-center gap-1 text-faint text-13">
          <O type="number" className="st-in" data-sp={PA(pp.concat('mins'))} data-ty="n" value={P.mins || 0} aria-label="Thời lượng phần (phút)" />
          {' phút'}
        </span>
        <button type="button" className="st-btn ghost sm" data-tog="st-pmore">
          {'Mẹo & việc khác '}
          <Ic k="chevd" />
        </button>
      </div>
      <O
        className="st-in text-20 font-bold border-transparent px-1.5 py-1 min-h-9 bg-transparent hover:border-line"
        data-sp={PA(pp.concat('title'))}
        value={P.title || ''}
        aria-label="Tiêu đề phần"
        placeholder="Tiêu đề phần, ví dụ Daily routines"
      />
      <div id="st-pmore" className="pt-1" hidden>
        {list(pp.concat('tips'), 'Mẹo của phần', { area: true, add: 'Thêm mẹo' })}
        {sel(pp.concat('truoc'), 'Nhãn cho người ít thời gian', [
          ['', 'Không gắn'],
          ['1', 'Học trước'],
        ])}
        {sel(pp.concat('doc'), 'Đọc đáp án khi học viên bấm chọn', [
          ['', 'Tự động theo loại phần'],
          ['co', 'Luôn bật ở phần này'],
          ['khong', 'Luôn tắt ở phần này'],
        ])}
        {P.pages.length ? (
          <div className="mt-3.5 pt-3 [border-top:1px_solid_var(--line)]">
            <button type="button" className="st-btn ghost sm danger" data-sa="clrpages" data-p={PA(pp.concat('pages'))} data-go={St.H.k(r.cid, r.si, r.pi)}>
              <Ic k="trash" />
              {' Xóa toàn bộ hoạt động của phần'}
            </button>
          </div>
        ) : null}
      </div>
      {strip(pp.concat('pages'), pageItems, gi, {
        go: St.H.k(r.cid, r.si, r.pi, '{i}'),
        adds: St.kindAdds(),
        one: St.tenMuc(P).toLowerCase(),
        moveTo: true,
        imp: 'page',
        label: St.tenMuc(P) === 'Câu' ? 'Các câu' : 'Các mục',
      })}
    </section>
  );
  return (
    <>
      <nav className="st-ptabs flex gap-1 flex-wrap [border-bottom:1px_solid_var(--line)] pb-0" aria-label="Các phần của bài học">
        {S0.parts.map((x: any, i: any) => (
          <a key={i} href={St.H.k(r.cid, r.si, i)} className={i === r.pi ? 'on' : ''} aria-current={i === r.pi ? 'page' : undefined}>
            {chuoi`${i + 1}. ${x.name || 'Phần'}`}
            {St.errAt(St.H.k(r.cid, r.si, i)) ? <i className="inline-block w-1.75 h-1.75 rounded-[50%] bg-amb ml-1.25 [vertical-align:2px]" /> : null}
          </a>
        ))}
        <a href={St.H.k(r.cid, r.si)} className="st-ptab-s">
          Thông tin bài
        </a>
      </nav>
      {partHead}
      {P.pages.length ? (
        <>
          <div className="st-pageh flex items-center gap-3 flex-wrap [&_h2]:text-17 [&_h2]:m-0" data-tour-at="st-form">
            <h2>
              {St.tenMuc(P)} {gi + 1} <small className="st-mute">{chuoi`· ${St.KN[P.pages[gi] && P.pages[gi].kind] || ''}${St.thayCau(P, gi)}`}</small>
            </h2>
            {(() => {
              const e = St.pageErr(P.pages[gi]);
              return e.length ? (
                <span className="st-errs">
                  <Ic k="warn" /> {e.join(' · ')}
                </span>
              ) : (
                <span className="st-oks inline-flex items-center gap-1.5 text-[color:var(--grnI,#16794a)] text-13 font-semibold">
                  <Ic k="ok" />
                  {' Đủ thông tin'}
                </span>
              );
            })()}
          </div>
          {pageForm(pp.concat('pages', gi))}
        </>
      ) : (
        <section className="st-card flex items-center justify-between gap-4 [border-style:dashed] flex-wrap [&_h3]:mx-0 [&_h3]:mt-0 [&_h3]:mb-1 [&_h3]:text-16 [&_p]:m-0 [&_p]:max-w-[620px]">
          <div>
            <h3>Phần này chưa có câu nào</h3>
            <p className="st-mute">Bấm ô + ở dải trên để thêm từ mẫu có sẵn, hoặc nhập nhanh từ file.</p>
          </div>
        </section>
      )}
    </>
  );
}
