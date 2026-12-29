import { useLayoutEffect, type ReactNode } from 'react';
import { A, chu } from '../nen/app';
import { Be, CauBe, Icon, TenBe } from '../nen/chung';
import { EPS, type MayBaiHoc } from './may';
import { DongKhongCham, sangCuoi } from './ThanhTren';

/* Màn hết phần: đúng bao nhiêu, còn thiếu gì, đi đâu tiếp. Một nút chính, một nút phụ, còn lại là chữ nhẹ */
const Khung = ({ mood, children }: { mood: string; children: ReactNode }) => (
  <div className="card quiz">
    <div className="end">
      <Be mood={mood} s={96} />
      {children}
    </div>
  </div>
);
const Combo = ({ n }: { n: number }) =>
  n > 1 ? (
    <div className="chips">
      <span style={{ color: '#B03A0A', background: '#FFE8DC' }}>{`Đúng ${n} lần liền`}</span>
    </div>
  ) : null;

export function HetPhan({ M }: { M: MayBaiHoc }) {
  const ps = M.PS(),
    v = M.videoCon(ps),
    cuoi = M.L.part === M.NP - 1;
  if (ps.top) return <HetLuotLai M={M} />;
  /* Bài giảng video mới bỏ qua, chưa xem hết: chưa có danh hiệu, mời quay lại */
  if (v >= 0)
    return (
      <Khung mood="think">
        <h3>{chu('tvLeftT', 'Bạn chưa xem hết bài giảng')}</h3>
        <p className="muted">{chu('tvLeftX', 'App đã nhớ chỗ bạn đang xem. Xem hết rồi phần này mới được tính.')}</p>
        <div className="chips done-acts max-640:flex-col max-640:items-stretch max-640:max-w-90 max-640:ml-auto max-640:mr-auto max-640:grid max-640:w-full max-640:gap-2">
          <button className="btn b-r" data-act="tvback" data-i={v} onClick={() => M.xemTiepVideo(v)}>
            {chu('tvLeftGo', 'Xem tiếp bài giảng')}
          </button>
          <button className="btn b-o" data-act="nextpart" onClick={M.phanKe}>
            {A.skipText('skipBtn', { s: cuoi ? sangCuoi(M) : 'phần tiếp' })}
          </button>
        </div>
      </Khung>
    );
  return <TongKet M={M} />;
}
/* Đang có lượt làm lại (docs/10 mục 27): chưa có danh hiệu, lời khen/chê; làm hết mọi hoạt động thì hỏi ghi nhận lần nào, còn sót thì mời làm tiếp hoặc bỏ lượt */
function HetLuotLai({ M }: { M: MayBaiHoc }) {
  const p = M.phan,
    ps = M.PS(),
    T = p.pages.length,
    con = M.conMan(),
    diem = A.ptSum(ps.res, ps.pt),
    diemCu = A.resPts(ps),
    t = A.partTally(p, ps, true),
    t0 = A.partTally(p, ps),
    N = Math.max(t.n, t0.n),
    theoCau = N > 0,
    cu = theoCau ? t0.ok : t0.done,
    nay = theoCau ? t.ok : t.done,
    tong = theoCau ? (con ? t0.n : N) : T,
    hon = theoCau ? t.ok + t.pt > t0.ok + t0.pt + EPS : diem > diemCu + EPS;
  const v: Record<string, number> = { old: cu, new: nay, n: tong, left: con, need: Math.ceil(M.PASS * tong) },
    f = (k: string, d: string) => chu(k, d).replace(/\{(old|new|n|left|need)\}/g, (_, x) => String(v[x]));
  return (
    <Khung mood="think">
      <h3>{con ? chu('rsLeftHead', 'Bạn đang làm lại phần này') : chu('rsDoneTitle', 'Bạn đã làm lại xong')}</h3>
      <Combo n={ps.best} />
      <div className="rs-pick grid gap-2.5 [justify-items:center] w-[min(100%,560px)] mt-1.5 p-4 rounded-14 bg-soft text-center [&_p]:m-0 [&_p]:text-13">
        <b>{con ? chu('rsLeftTitle', 'Lượt làm lại chưa xong') : chu('rsPick', 'Bạn muốn dùng kết quả của lần nào?')}</b>
        <div className="rs-cmp flex gap-2.5 justify-center [&_small]:text-12 [&_small]:text-mute [&_b]:text-20 [&_b]:[font-variant-numeric:tabular-nums]">
          <span>
            <small>{chu('rsPrev', 'Lần trước')}</small>
            <b>{`${cu}/${tong}`}</b>
          </span>
          <span>
            <small>{chu('rsNow', 'Lần này')}</small>
            <b>{`${nay}/${tong}`}</b>
          </span>
        </div>
        {theoCau && !con ? <DongKhongCham kc={A.khongCham(p, ps, true)} /> : null}
        <p className="muted">
          {con
            ? f('rsLeft', 'Bạn còn {left} câu chưa làm. Kết quả cũ ({old}/{n}) vẫn được giữ.')
            : f('rsPickHint', 'App tính tiến độ theo kết quả bạn chọn.') +
              (diemCu / T >= M.PASS - EPS && diem / T < M.PASS - EPS
                ? ' ' + f('rsPickLock', 'Lần này bạn chưa đạt mốc gợi ý {need}/{n}. Nếu dùng kết quả mới, phần sau sẽ hiện là chưa đạt mốc.')
                : '')}
        </p>
        {con ? (
          <div className="rs-btns grid grid-cols-[1fr_1fr] gap-2.5 w-full max-420:grid-cols-[1fr]">
            <button className="btn b-o" data-act="rsold" onClick={() => M.chonKetQua(false)}>
              {chu('rsQuit', 'Bỏ lượt làm lại, giữ kết quả cũ')}
            </button>
            <button className="btn b-r" data-act="rsgo" onClick={M.lamNot}>
              {chu('rsGo', 'Làm tiếp')}
            </button>
          </div>
        ) : (
          <div className="rs-btns grid grid-cols-[1fr_1fr] gap-2.5 w-full max-420:grid-cols-[1fr]">
            <button className={'btn ' + (hon ? 'b-o' : 'b-r')} data-act="rsold" onClick={() => M.chonKetQua(false)}>
              {f('rsKeepOld', 'Giữ kết quả cũ ({old}/{n})')}
            </button>
            <button className={'btn ' + (hon ? 'b-r' : 'b-o')} data-act="rsnew" onClick={() => M.chonKetQua(true)}>
              {f('rsUseNew', 'Dùng kết quả mới ({new}/{n})')}
            </button>
          </div>
        )}
      </div>
      <div className="chips done-acts max-640:flex-col max-640:items-stretch max-640:max-w-90 max-640:ml-auto max-640:mr-auto max-640:grid max-640:w-full max-640:gap-2">
        <button className="btn b-o" data-act="prev" onClick={M.truoc}>
          ‹ Xem lại câu cuối
        </button>
      </div>
    </Khung>
  );
}
function TongKet({ M }: { M: MayBaiHoc }) {
  const { L, S, CID } = M,
    p = M.phan,
    ps = M.PS(),
    con = M.conMan() /* số câu còn chưa làm */,
    dat = A.ptSum(ps.res, ps.pt) / p.pages.length >= M.PASS - EPS,
    datCu = M.diem(L.part) >= M.PASS - EPS /* kết quả đang ghi nhận đã đạt mốc */,
    cuoi = L.part === M.NP - 1,
    hetChinh = !cuoi && L.part === A.soChinh(S) - 1 /* xong phần chính, còn phần luyện thêm: học tiếp hay để sau đều được */,
    kc = A.khongCham(p, ps, true),
    t = A.partTally(p, ps, true),
    ti = t.n ? (t.ok + t.pt) / t.n : 1,
    chuaDung = t.n - t.ok,
    chuaLam = t.skip || 0,
    sai = Math.max(0, chuaDung - chuaLam),
    st = A.store.get();
  /* Danh hiệu: chỉ khi đạt mốc và chưa từng nhận danh hiệu này (lưu ở store.lsRank kèm phần đã nhận, để vẽ lại màn vẫn còn) */
  const hang = A.lessonRank(ti).title,
    ma = S.id + ':' + L.part,
    daCo = (st.lsRank || {})[hang],
    moi = dat && !con && t.n > 0 && (!daCo || daCo === ma);
  /* Bài kiểm tra đầu khóa đo sức học lúc vào: giữ điểm lần đầu, không khuyên 90%, không trao danh hiệu; dưới một nửa thì gợi ý chặng dưới */
  const dau = A.lessonIsEntry(p);
  let lanDau = dau ? ps.first : undefined;
  if (dau && !lanDau && t.n > chuaLam && !con) {
    const z = Object.values(ps.f1 || {}).reduce<[number, number]>((x, y) => [x[0] + y[0], x[1] + y[1]], [0, 0]);
    lanDau = z[1] ? z : [t.ok, t.n - chuaLam];
  }
  useLayoutEffect(() => {
    if ((!moi || daCo) && (!lanDau || ps.first)) return;
    if (moi && !daCo) (st.lsRank = st.lsRank || {})[hang] = ma;
    if (lanDau && !ps.first) ps.first = lanDau;
    A.store.save();
  });
  const yeu = !!lanDau && lanDau[0] / lanDau[1] < 0.5,
    duoi = yeu ? A.lowerCourse(CID) : null,
    nua = !con && t.n > 0 && chuaLam * 2 >= t.n; /* mới làm chưa tới nửa số câu: mời làm nốt trước, chưa kết luận mức */
  const loi =
    con || nua
      ? chu('lsTodoX', 'Bạn làm nốt để biết mình nắm phần này tới đâu nhé.')
      : dau
        ? yeu
          ? duoi
            ? chu('lsDauYeu', 'Đây là mức bạn đang có. Bạn xem qua khóa {khoa} trước thì học khóa này đỡ hụt hơn.').replace('{khoa}', A.courseName(duoi))
            : chu('lsDauYeu0', 'Đây là mức bạn đang có. Bạn học chậm các bài đầu và xem kỹ lời giải nhé.')
          : chu('lsDau', 'Đây là mức bạn đang có. Học hết khóa, bạn so lại để thấy mình tiến tới đâu.')
        : !t.n
          ? chu('lsSelfDone', 'Phần này bạn tự chấm nên app không tính câu đúng, sai.')
          : !chuaDung
            ? ''
            : !sai
              ? chu('lsBoDung', 'Các câu đã làm đều đúng. Còn {n} câu chưa làm.').replace('{n}', String(chuaLam))
              : dat || datCu
                ? chu('lsSome', 'Bạn đạt mốc rồi. Vẫn còn {n} câu sai, làm lại cho chắc nhé.').replace('{n}', String(sai))
                : chu('lsNeed', 'Bạn nên làm đúng từ {pct}% rồi hãy sang phần sau. Muốn học tiếp ngay cũng được.')
                    .replace('{be}', A.bName())
                    .replace('{pct}', String(A.passPct()));
  const so = (a: number, b: number) => A.uiTx(kc.n && !con ? 'kcSo' : 'lsSo', { dung: a, tong: b });
  const nutKe = (cls: string) => (
    <button className={'btn ' + cls} data-act="nextpart" onClick={M.phanKe}>
      {cuoi ? 'Sang ' + sangCuoi(M) : hetChinh ? A.uiTx('lsThemGo') : 'Sang phần ' + (L.part + 2)}
    </button>
  );
  const nutLai = (cls: string) =>
    chuaDung ? (
      <button className={'btn ' + cls} data-act="redo" onClick={M.lamLaiSai}>
        {!sai && chuaLam ? null : <Icon ve="redo" s={16} />}
        {' ' +
          (!chuaLam
            ? chu('lsRedoN', 'Làm lại {n} câu sai').replace('{n}', String(sai))
            : !sai
              ? chu('lsRedoBo', 'Làm nốt {n} câu').replace('{n}', String(chuaLam))
              : chu('lsRedoCa', 'Làm {n} câu sai và chưa làm').replace('{n}', String(chuaDung)))}
      </button>
    ) : null;
  const chinh = con ? 'todo' : nua ? 'redo' : dat || !chuaDung || dau ? 'next' : 'redo';
  return (
    <Khung mood={con || (dau && yeu) ? 'think' : dat ? (chuaDung ? 'happy' : 'win') : ti >= 0.5 ? 'think' : 'sad'}>
      <h3>
        {con
          ? chu('lsTodo', 'Bạn còn {n} câu chưa làm').replace('{n}', String(con))
          : !t.n
            ? chu('lsPartDone', 'Bạn đã làm xong phần này')
            : t.skip /* câu để trống nói riêng, không nằm trong mẫu số */
              ? A.uiTx('lsSoBo', { dung: t.ok, lam: t.n - t.skip, con: t.skip })
              : so(t.ok, t.n)}
      </h3>
      {con && t.n ? <p>{so(t.ok, t.n - chuaLam) + ' đã làm.'}</p> : null}
      {t.n && !con ? <DongKhongCham kc={kc} /> : null}
      {lanDau && (lanDau[0] !== t.ok || lanDau[1] !== t.n - chuaLam) ? (
        <p className="muted">{chu('lsDau1', 'Lần đầu bạn đúng {a}/{b} câu.').replace('{a}', String(lanDau[0])).replace('{b}', String(lanDau[1]))}</p>
      ) : null}
      {moi && !dau ? (
        <p className="inline-flex items-center gap-1.5 flex-wrap justify-center text-orgI">
          {A.icon.award ? <Icon ve="award" s={16} /> : null}
          {` ${chu('lsRank', 'Xếp loại phần này')}: `}
          <b>{hang}</b>
        </p>
      ) : null}
      <div className="bd-say end-say">
        <p>
          <TenBe />
          {': '}
          {loi || <CauBe kieu="win" hat={t.ok} />}
        </p>
      </div>
      {t.n ? (
        <div className="bar" style={{ width: 'min(100%,480px)', height: 12 }}>
          <i style={{ width: Math.floor(ti * 100) + '%' }} />
        </div>
      ) : null}
      <Combo n={ps.best} />
      {t.some ? (
        <p className="muted">
          {chu('ptEnd', 'Có {n} câu bạn đúng một phần.')
            .replace('{n}', String(t.some))
            .replace('{pct}', String(A.tallyPct(t)))}
        </p>
      ) : null}
      <div className="chips done-acts max-640:flex-col max-640:items-stretch max-640:max-w-90 max-640:ml-auto max-640:mr-auto max-640:grid max-640:w-full max-640:gap-2">
        {chinh === 'todo' ? (
          <button className="btn b-r" data-act="rsgo" onClick={M.lamNot}>
            {chu('lsLamNot', 'Làm nốt {n} câu').replace('{n}', String(con))}
          </button>
        ) : chinh === 'next' ? (
          nutKe('b-r')
        ) : (
          nutLai('b-r')
        )}
        {chinh === 'next' ? nutLai('b-o') : nutKe('b-o')}
        {hetChinh ? (
          <button className="btn b-o" data-act="boqua" onClick={() => M.chonPhan(M.NP)}>
            {A.uiTx('lsThemBo')}
          </button>
        ) : null}
      </div>
      {hetChinh ? (
        <p className="muted" data-them="">
          {A.uiTx('lsThemX', { n: M.NP - L.part - 1, phut: S.parts.slice(L.part + 1).reduce((x, y) => x + (y.mins || 0), 0) })}
        </p>
      ) : null}
      <div className="done-nhe flex flex-wrap justify-center gap-y-0 gap-x-5">
        {duoi ? (
          <a className="link-btn" href={'#/khoa-hoc/' + duoi.id}>
            {chu('lsDauXem', 'Xem khóa {khoa}').replace('{khoa}', A.courseName(duoi))}
          </a>
        ) : null}
        <button type="button" className="link-btn" data-act="restart" onClick={M.lamLaiPhan}>
          Làm lại cả phần
        </button>
        <button type="button" className="link-btn" data-act="prev" onClick={M.truoc}>
          Xem lại câu cuối
        </button>
      </div>
    </Khung>
  );
}
