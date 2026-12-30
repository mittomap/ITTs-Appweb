import { Fragment } from 'react';
import { table } from './o-nhap';
import { A, Chon, chuoi, css, Muc, O, OVan, rong, qua } from './nen';

/* Thư viện kiến thức trợ lý bé, câu trợ lý chưa trả lời được. Dữ liệu và nút bấm: src/admin/assist.js */
const Tro = qua('troQt');

export function tryOut() {
  if (!Tro.X.test.trim()) return <p className="qtr-help">Gõ như học viên hay gõ, không dấu, viết tắt cũng được. Kết quả tính theo bản bạn đang soạn.</p>;
  return Tro.live(() => {
    const r = A.assistReply(Tro.X.test),
      k = r.id ? 'tl' : r.pick ? 'chon' : r.kind === 'chao' ? 'tl' : r.kind,
      T: any = {};
    A.assistKB().forEach((e?: any) => {
      T[e.id] = e;
    });
    const [c, t] = Tro.KIND[k] || Tro.KIND.khong,
      F = r.id && Tro.W().faq.find((f?: any) => f.id === r.id);
    return (
      <div className="bg-soft2 rounded-12 px-4 py-3.5 mt-3 flex flex-col gap-2 items-start [&_p]:whitespace-pre-line [&_ul]:m-0 [&_ul]:pl-5">
        <span className={chuoi`tag ${c}`}>{t}</span>
        <p>{r.id && T[r.id] && T[r.id].my ? 'Bé tự lấy số của học viên đang hỏi (hạn gói, bài đang học, lượt Mentor).' : r.text || ''}</p>
        {r.pick ? (
          <ul>
            {r.pick.map((id: any, iK: number) => (
              <li key={iK}>{(T[id] || {}).t || id}</li>
            ))}
          </ul>
        ) : null}
        <div className="qtr-ra">
          {F ? (
            <button type="button" className="qtr-btn ghost sm" data-asa="edit" data-id={F.id}>
              Sửa câu này
            </button>
          ) : r.id ? (
            <button type="button" className="qtr-btn ghost sm" data-asa="edit" data-id={r.id}>
              Thêm cách hỏi cho câu này
            </button>
          ) : (
            <button type="button" className="qtr-btn ghost sm" data-asa="newq">
              Thêm câu trả lời cho câu này
            </button>
          )}
        </div>
      </div>
    );
  });
}

export function list() {
  const V = Tro.vals(),
    fill = (s?: any) => String(s || '').replace(/\{(\w+)\}/g, (m?: any, k?: any) => (V[k] != null && V[k] !== '' ? V[k] : m)),
    AU = Tro.live(() => A.assistKB().filter((e?: any) => !e.faq)),
    n = Tro.C.norm(Tro.X.q),
    hit = (t?: any, k?: any) => !n || Tro.C.norm(t + ' ' + k).includes(n);
  const F = Tro.W().faq.filter((f?: any) => (Tro.X.f === 'all' || Tro.X.f === (f.g || 'Khác')) && hit(f.q, f.k + ' ' + f.a)),
    R = Tro.X.f === 'all' || Tro.X.f === Tro.AUTO ? AU.filter((e?: any) => hit(e.t, e.k)) : [];
  const row = (id?: any, t?: any, a?: any, k?: any, onv?: any, auto?: any) => (
    <tr>
      <td data-l="Câu hỏi">
        <b>{t}</b>
        <br />
        <span className="qtr-mute">{Tro.cut(a, 120)}</span>
      </td>
      <td data-l="Cách hỏi" className="qtr-nowrap">{chuoi`${Tro.lines(k).length + 1} cách`}</td>
      <td data-l="Đang dùng">
        {auto ? (
          <span className="tag">Tự động</span>
        ) : (
          <label className="qtr-sw">
            <O type="checkbox" data-ason={id} checked={!!onv} />
            <i />
            <span className="vh">Dùng câu này</span>
          </label>
        )}
      </td>
      <td className="act">
        <button type="button" className="qtr-btn ghost sm" data-asa="edit" data-id={id}>
          {auto ? 'Thêm cách hỏi' : 'Sửa'}
        </button>
      </td>
    </tr>
  );
  const chip = (v?: any, t?: any, c?: any) => (
    <button type="button" className="qtr-chip" data-asa="f" data-v={v} aria-pressed={Tro.X.f === v}>
      {t} <small>{c}</small>
    </button>
  );
  return (
    <>
      <section className="qtr-card flush">
        <div className="qtr-ch as-lh flex flex-wrap gap-y-2.5 gap-x-4 items-center justify-between pb-3!">
          <div className="qtr-chips" role="group" aria-label="Lọc theo chủ đề">
            {chip('all', 'Tất cả', Tro.W().faq.length + AU.length)}
            {Tro.groups().map((g: any, iK: number) => (
              <Fragment key={iK}>{chip(g, g, Tro.W().faq.filter((f?: any) => (f.g || 'Khác') === g).length)}</Fragment>
            ))}
            {chip(Tro.AUTO, Tro.AUTO, AU.length)}
          </div>
          <label className="vh" htmlFor="asa-q">
            Tìm câu
          </label>
          <O id="asa-q" className="qtr-in" data-asq="" placeholder="Tìm câu hỏi, câu trả lời" value={Tro.X.q} />
        </div>
        {F.length + R.length ? (
          <table className="qtr-tbl">
            <thead>
              <tr>
                <th>Câu hỏi và câu trả lời</th>
                <th>Cách hỏi</th>
                <th>Đang dùng</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {F.map((f: any, iK: number) => (
                <Fragment key={iK}>{row(f.id, fill(f.q), f.my ? 'Bé tự lấy số của học viên đang hỏi.' : fill(f.a), f.k, f.on !== false)}</Fragment>
              ))}
              {R.map((e: any, iK: number) => (
                <Fragment key={iK}>{row(e.id, e.t, e.x.replace(/\n/g, ' '), e.k, true, 1)}</Fragment>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="qtr-mute" style={css('padding:18px 20px')}>
            Không có câu nào khớp. Đổi chủ đề hoặc xóa chữ đang tìm.
          </p>
        )}
      </section>
      <p className="qtr-help">
        Câu “Tự động” lấy thẳng từ Bảng giá, Thông tin khóa, Thông tin kỳ thi. Sửa ở các mục đó là câu trả lời đổi theo; ở đây chỉ thêm cách
        hỏi.
      </p>
    </>
  );
}

export function form() {
  const E = Tro.X.edit,
    auto = E.auto,
    V = Tro.vals();
  return (
    <form className="qtr-card as-form2 flex flex-col gap-3.5 max-w-[820px]" data-asform="1">
      <h2>{E.id && !E.isNew ? (auto ? 'Thêm cách hỏi' : 'Sửa câu trả lời') : 'Thêm câu trả lời'}</h2>
      {Tro.X.err ? (
        <p className="bg-badT text-redI rounded-10 px-3.5 py-2.5 font-semibold" role="alert">
          {Tro.X.err}
        </p>
      ) : null}
      <div className="qtr-f wide">
        <label htmlFor="as-q">Câu hỏi</label>
        <O id="as-q" className="qtr-in" maxLength={120} value={E.q} disabled={!!auto} placeholder="Ví dụ: Có lớp học buổi tối không?" />
      </div>
      <div className="qtr-f wide">
        <label htmlFor="as-k">
          {'Các cách hỏi khác '}
          <small>· mỗi dòng một cách, càng nhiều cách bé càng hiểu đúng</small>
        </label>
        <OVan id="as-k" className="qtr-in" rows={6} placeholder={'lớp tối\nhọc buổi tối được không\ncó ca tối không'} value={Tro.lines(E.k).join('\n')} />
      </div>
      {auto ? (
        <div className="qtr-f wide">
          <label>
            {'Câu trả lời '}
            <small>· tự động, sửa ở mục dữ liệu gốc</small>
          </label>
          <p className="whitespace-pre-line bg-soft2 rounded-10 px-3.5 py-2.5 text-14">{E.a}</p>
        </div>
      ) : E.my ? (
        <p className="qtr-help">Câu này bé tự lấy số của từng học viên (hạn gói, bài đang học, lượt Mentor), nên không có ô trả lời.</p>
      ) : (
        <>
          <div className="qtr-f wide">
            <label htmlFor="as-a">
              {'Câu trả lời '}
              <small>· 2 đến 3 câu ngắn. Giá, số điện thoại thì bấm chèn, đừng gõ tay</small>
            </label>
            <OVan id="as-a" className="qtr-in" rows={4} maxLength={600} value={E.a} />
            <div className="qtr-chips qtr-vars">
              <span>Chèn số tự động:</span>
              {Tro.VARS.map(([k, t]: any, iK: number) => (
                <button
                  key={iK}
                  type="button"
                  className="qtr-chip sm"
                  data-asa="var"
                  data-v={chuoi`{${k}}`}
                  title={chuoi`Đang là: ${Tro.cut(String(V[k] == null ? '' : V[k]), 80)}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="whitespace-pre-line bg-soft2 rounded-10 px-3.5 py-2.5 text-14" id="as-pv">
              {Tro.preview(E.a)}
            </p>
          </div>
          <div className="qtr-grid">
            <div className="qtr-f">
              <label htmlFor="as-g">Chủ đề</label>
              <Chon id="as-g" className="qtr-in">
                {[...new Set(Tro.groups().concat(E.g || []))].map((g: any, iK: number) => (
                  <Muc key={iK} selected={!!(g === E.g)}>
                    {g}
                  </Muc>
                ))}
              </Chon>
            </div>
            {[0, 1].map((i: any, iK: number) => (
              <div key={iK} className="qtr-f">
                <label htmlFor={chuoi`as-g${i}`}>{chuoi`Nút ${i + 1} dưới câu trả lời`}</label>
                <Chon id={chuoi`as-g${i}`} className="qtr-in">
                  <Muc value="">Không có</Muc>
                  {Tro.GO().map(([k, t]: any, iK: number) => (
                    <Muc key={iK} value={k} selected={!!(Tro.lines(String(E.go || '').replace(/,/g, '|'))[i] === k)}>
                      {t}
                    </Muc>
                  ))}
                </Chon>
              </div>
            ))}
          </div>
        </>
      )}
      <fieldset className="qtr-f wide as-chk [border:0] m-0 p-0 [&_legend]:p-0 [&_legend]:mb-1.5 [&_legend]:font-semibold">
        <legend>
          {'Hiện làm câu gợi ý khi mở khung chat '}
          <small>· mỗi nhóm hiện tối đa 4 câu, câu mới chọn xếp đầu</small>
        </legend>
        {Tro.CHIPS.map(([k, t]: any, iK: number) => (
          <label key={iK}>
            <O type="checkbox" name={k} checked={!!Tro.chipOf(k).includes(E.id)} /> {t}
          </label>
        ))}
      </fieldset>
      <div className="qtr-ra">
        <button type="submit" className="qtr-btn pri">
          Lưu câu này
        </button>
        <button type="button" className="qtr-btn ghost" data-asa="cancel">
          Thôi
        </button>
        {E.own ? (
          <button type="button" className="qtr-btn ghost danger" data-asa="del">
            Xóa câu này
          </button>
        ) : null}
      </div>
    </form>
  );
}

export function impBox() {
  const L = Tro.X.imp,
    ok = L.filter((x?: any) => !x.bad);
  return (
    <section className="qtr-card">
      <h2>Xem trước khi nhập</h2>
      <p className="qtr-mute">{chuoi`${ok.filter((x?: any) => !x.old).length} câu mới, ${ok.filter((x?: any) => x.old).length} câu đã có sẽ được thay nội dung${
        L.length > ok.length
          ? chuoi`, ${L.length - ok.length} dòng bỏ qua (${L.filter((x?: any) => x.bad)
              .slice(0, 4)
              .map((x?: any) => 'dòng ' + x.row + ' ' + x.bad)
              .join('; ')})`
          : ''
      }.`}</p>
      <ul className="[list-style:none] mx-0 mt-3 mb-0 p-0 flex flex-col gap-2.5">
        {ok.slice(0, 8).map((x: any, iK: number) => (
          <li key={iK}>
            <b>{x.q}</b> {x.old ? <span className="tag">Thay câu cũ</span> : null}
            <br />
            <span className="qtr-mute">{Tro.cut(x.a, 110)}</span>
          </li>
        ))}
      </ul>
      {ok.length > 8 ? <p className="qtr-help">{chuoi`và ${ok.length - 8} câu nữa.`}</p> : null}
      <div className="qtr-ra">
        <button type="button" className="qtr-btn pri" data-asa="impok" disabled={!ok.length}>{chuoi`Nhập ${ok.length} câu`}</button>
        <button type="button" className="qtr-btn ghost" data-asa="impno">
          Thôi
        </button>
      </div>
    </section>
  );
}

export function pageQ() {
  Tro.load();
  const L = Tro.misses(),
    opt = rong(
      Tro.live(() => A.assistKB()).map((e: any, iK: number) => (
        <Muc key={iK} value={e.id}>
          {Tro.cut(e.t, 70)}
        </Muc>
      )),
    );
  const src =
    !/^http/.test(Tro.url()) || Tro.X.sErr === 'action' || Tro.X.sErr === 'old'
      ? 'Đang chỉ thấy câu hỏi trên máy này. Câu của mọi học viên sẽ hiện khi máy chủ Hỏi Mentor được cập nhật bản mới (nhờ người phụ trách kỹ thuật, docs/08 mục cập nhật máy chủ).'
      : !Tro.key() || Tro.X.sErr === 'key'
        ? 'Đang chỉ thấy câu hỏi trên máy này. Nhập mật khẩu quản trị Mentor để xem câu của mọi học viên.'
        : Tro.X.sErr
          ? 'Chưa tải được danh sách từ máy chủ, đang hiện câu trên máy này.'
          : '';
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Câu trợ lý chưa trả lời được</h1>
          <p className="qtr-mute">Câu hỏi nhiều xếp trước. Thêm câu trả lời, hoặc gắn vào câu đã có nếu cùng ý. Câu hỏi không kèm tên hay số điện thoại.</p>
        </div>
      </div>
      {src ? (
        <p className="qtr-help" style={css('margin:0 0 12px')}>
          {src}
        </p>
      ) : null}
      {/^http/.test(Tro.url()) && (!Tro.key() || Tro.X.sErr === 'key') ? (
        <form className="qtr-card qtr-ra" data-asform="key">
          <label className="vh" htmlFor="as-pw">
            Mật khẩu quản trị Mentor
          </label>
          <O id="as-pw" className="qtr-in" type="password" autoComplete="off" placeholder="Mật khẩu quản trị Mentor" />
          <button type="submit" className="qtr-btn">
            Xem câu của mọi học viên
          </button>
        </form>
      ) : null}
      {Tro.X.edit ? (
        form()
      ) : L.length ? (
        <section className="qtr-card flush">
          <table className="qtr-tbl">
            <thead>
              <tr>
                <th>Câu hỏi</th>
                <th>Vì sao</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {L.slice(0, 100).map((x: any, iK: number) => {
                const [c, t] = Tro.WHY[x.why] || Tro.WHY.khong;
                return (
                  <tr key={iK}>
                    <td data-l="Câu hỏi">
                      <b>{x.q}</b>
                      <br />
                      <span className="qtr-mute">{chuoi`${x.n > 1 ? chuoi`${x.n} lần · ` : ''}${x.who || ''}${x.page ? chuoi` · đang ở ${x.page}` : ''} · ${A.fmtDate(x.at)}`}</span>
                    </td>
                    <td data-l="Vì sao">
                      <span className={chuoi`tag ${c}`}>{t}</span>
                    </td>
                    <td className="act">
                      {Tro.X.pick === x.id ? (
                        <>
                          <label className="vh" htmlFor="as-link">
                            Câu có sẵn
                          </label>
                          <Chon id="as-link" className="qtr-in" data-aslink={x.id}>
                            <Muc value="">Chọn câu cùng ý…</Muc>
                            {opt}
                          </Chon>
                        </>
                      ) : (
                        <>
                          <button type="button" className="qtr-btn pri sm" data-asa="miss" data-id={x.id}>
                            Thêm câu trả lời
                          </button>{' '}
                          <button type="button" className="qtr-btn ghost sm" data-asa="link" data-id={x.id}>
                            Gắn vào câu có sẵn
                          </button>{' '}
                          <button type="button" className="qtr-btn ghost sm" data-asa="skip" data-id={x.id}>
                            Bỏ qua
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      ) : (
        <section className="qtr-card">
          <p className="qtr-mute">Chưa có câu nào. Khi học viên hỏi điều thư viện chưa có, câu hỏi sẽ nằm ở đây.</p>
        </section>
      )}
    </>
  );
}

export function page() {
  return (
    <>
      <div className="qtr-ph">
        <div>
          <h1>Thư viện kiến thức trợ lý</h1>
          <p className="qtr-mute">Những gì bé trả lời khi khách bấm vào bé, hoặc học viên mở Trợ giúp rồi chọn Hỏi bé. Câu nào thư viện không có, bé chuyển tư vấn viên chứ không đoán.</p>
        </div>
        {Tro.X.edit || Tro.X.imp ? null : (
          <div className="qtr-ra">
            <button type="button" className="qtr-btn pri" data-asa="new">
              Thêm câu trả lời
            </button>
            <label className="qtr-btn ghost relative cursor-pointer [&_input]:absolute [&_input]:inset-0 [&_input]:opacity-0 [&_input]:cursor-pointer">
              Nhập từ Excel
              <O type="file" accept=".xlsx,.csv" data-asfile="" />
            </label>
            <button type="button" className="qtr-btn ghost" data-asa="tpl">
              Tải file mẫu
            </button>
            <button type="button" className="qtr-btn ghost" data-asa="exp">
              Tải danh sách
            </button>
          </div>
        )}
      </div>
      {Tro.X.imp ? (
        impBox()
      ) : Tro.X.edit ? (
        form()
      ) : (
        <>
          <section className="qtr-card" data-tour-at="as-try">
            <h2>Thử hỏi bé</h2>
            <form className="qtr-ra" data-asform="try">
              <label className="vh" htmlFor="as-t">
                Câu hỏi thử
              </label>
              <O id="as-t" className="qtr-in" maxLength={300} placeholder="Ví dụ: hp vstep 3 thang bn" value={Tro.X.test} style={css('max-width:460px')} />
              <button className="qtr-btn pri">Hỏi</button>
            </form>
            {tryOut()}
          </section>
          {list()}
        </>
      )}
    </>
  );
}
