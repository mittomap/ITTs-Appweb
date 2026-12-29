import { useLayoutEffect, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { BaiMau, CauMau, DeNoi, GioLam, ThanhDe, ThanhNoi, XemThem, cot, khungDoc } from '../nen/lam-bai';
import { dangKy } from '../nen/man';
import { useMay } from '../nen/may';
import { CauDe, ThanhSoCau } from './CauDe';
import { MayDe } from './may';
import { MayTongHop } from './mayTongHop';
import { TongHop } from './TongHop';
import { TuDangNho } from './TuDangNho';

/* Làm một đề một kỹ năng (Luyện tập), xem lại đề đã nộp. Đang làm một phần của đề Tổng hợp thì TongHop.tsx đưa vào: thanh đầu bài, kết quả của phần, chân trang */
export type KhungPhan = { tren: ReactNode; ketQua: (diem: string, noi: string) => ReactNode; chan: ReactNode };

/* Đề chỉ có câu tự chấm (Viết nhiều ô): không có điểm, học viên so với bài mẫu */
function DaNopTuCham({ M }: { M: MayDe }) {
  return (
    <section className="card pad score rl-score">
      <div>
        <h3>{A.uiTx('ltVietXong')}</h3>
        <p className="muted">{A.uiTx('ltVietSo')}</p>
      </div>
      <div className="chips" style={{ marginLeft: 'auto' }}>
        <button className="btn b-o" data-act="again" onClick={M.lamLai}>
          Làm lại
        </button>
        <a className="btn b-r" href={A.url.kho(A.examOf(M.T))}>
          Đề khác
        </a>
      </div>
    </section>
  );
}
function Diem({ M }: { M: MayDe }) {
  const { T, picks, pm } = M,
    Q = T.qs!,
    { r, n, u } = M.diem(),
    v35 = A.isV35(T),
    trong = Q.reduce((t, q, i) => t + (u === 'ý' && A.qIsT(q) ? A.qt.raw(q, null).n - A.qt.filled(q, picks[i]) : M.daLam(q, i) ? 0 : 1), 0),
    s10 = Math.round((r / (n || 1)) * 20) / 2,
    g: Record<string, number> = {};
  /* Dạng câu sai nhiều nhất */
  Q.forEach((q, i) => {
    if (M.laDung(q, i) || !M.daLam(q, i)) return;
    const t = A.qtype(T, q);
    g[t] = (g[t] || 0) + 1;
  });
  const wk = Object.keys(g).sort((x, y) => g[y] - g[x])[0],
    muc = A.vstepLevel(s10);
  return (
    <>
      <Html h={A.clk.note(A.clk.sum([M.clk]))} />
      <section className="card pad score rl-score">
        <div>
          <div className="eyebrow">Kết quả</div>
          <div className="big">
            {A.num1(s10)}
            <small style={{ fontSize: 20, color: 'var(--mute)' }}>/10</small>
          </div>
          <p className="muted">
            {`Đúng ${r}/${n} ${u}` +
              (v35 && n >= 10 /* vài câu thì không quy ra bậc được */
                ? ` · ${/^Chưa/.test(muc) ? muc.replace(/^C/, 'c') : 'ước tính ' + muc} (đề rút gọn chỉ mang tính tham khảo)`
                : ' (đề rút gọn, điểm quy về thang 10 chỉ để theo dõi tiến bộ)')}
          </p>
          {v35 ? <Html h={A.typeBreak(T, picks)} /> : null}
          <Html h={A.rl.say({ right: r, total: n, u, skip: trong, weak: v35 && wk && g[wk] > 1 && A.QTYPES[wk] ? A.QTYPES[wk].name : '' })} />
        </div>
        <div className="chips" style={{ marginLeft: 'auto' }}>
          {A.wbook ? <Html h={A.wbook.link('p', T.id)} /> : null}
          <button className="btn b-o" data-act="again" onClick={M.lamLai}>
            Làm lại
          </button>
          <a className="btn b-r" href={A.url.kho(A.examOf(T))}>
            Đề khác
          </a>
        </div>
      </section>
      {pm ? null : <Html h={A.tm.practice(T, M.tmr, picks, M.left)} />}
    </>
  );
}
function KetQua({ M, phan }: { M: MayDe; phan?: KhungPhan }) {
  if (!M.done) return null;
  if (!M.diem().n) return phan ? null : <DaNopTuCham M={M} />;
  if (!phan) return <Diem M={M} />;
  const { r, n, u } = M.diem(),
    trong = M.T.qs!.reduce((t, q, i) => t + (u === 'ý' && A.qIsT(q) ? A.qt.raw(q, null).n - A.qt.filled(q, M.picks[i]) : M.daLam(q, i) ? 0 : 1), 0);
  return phan.ketQua(`${r}/${n}`, A.rl.say({ right: r, total: n, u, skip: trong }));
}
const chuNop = (M: MayDe) => (M.chu ? A.uiTx('mixPartDone') : M.pm ? 'Xem kết quả' : 'Nộp bài');
const NutNop = ({ M }: { M: MayDe }) => (
  <button className="btn b-r" data-act="submit" onClick={() => M.hoiNop()}>
    {chuNop(M)}
  </button>
);
/* Đề có câu hỏi: Đọc (bài đọc cạnh câu hỏi), Nghe, Core */
function DeCauHoi({ M, phan }: { M: MayDe; phan?: KhungPhan }) {
  const { T, pm, done } = M,
    Q = T.qs!,
    P = T.skill === 'reading' ? T.passage : undefined;
  const cot2 = (
    <>
      <KetQua M={M} phan={phan} />
      <ThanhSoCau M={M} />
      {Q.map((q, i) => (
        <CauDe key={i} M={M} q={q} i={i} />
      ))}
      {done ? (
        <>
          {P ? <TuDangNho T={T} /> : null}
          {phan ? phan.chan : null}
        </>
      ) : (
        <NutNop M={M} />
      )}
    </>
  );
  if (!P)
    return (
      <div className="exam" style={cot(820)} {...khungDoc(M.K)}>
        <div className="stack">{cot2}</div>
      </div>
    );
  if (!done) A.rl.start(M.K, 'p');
  const dau = Q.map((q, i) => (done || (pm && M.chk[i]) ? { n: i, on: A.rl.on(M.K, i), para: -1, ...A.qEvidence(T, q) } : null)).filter((x) => x && x.text);
  return (
    <div className="exam rl-exam" {...khungDoc(M.K)}>
      <Html h={A.rl.tabs(M.K, M.soLam(), Q.length)} />
      <div className="dinh-tren rl-col-p">
        <Html
          h={A.rl.passage({
            key: M.K,
            title: P.title,
            paras: P.text,
            html: A.rl.html(
              A.rl.asked(
                P.text,
                Q.map((q) => q.p || ''),
              ),
              dau,
            ),
          })}
        />
      </div>
      <div className="stack rl-col-q">{cot2}</div>
    </div>
  );
}
function DeViet({ M, phan }: { M: MayDe; phan?: KhungPhan }) {
  const { T, pm, done } = M,
    n = A.words(M.text);
  return (
    <>
      {done && !pm ? (
        <div className="max-w-[1100px] mx-auto mt-0 mb-4.5 px-1 py-0">
          <Html h={A.tm.practice(T, M.tmr, M.picks, M.left, M.text)} />
        </div>
      ) : null}
      <div className="exam ex-write">
        <div className="stack">
          <div className="card pad stack">
            <div className="eyebrow">Đề bài</div>
            <p style={{ fontSize: 17, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{T.prompt}</p>
          </div>
          <label htmlFor="essay" className="vh">
            Bài viết
          </label>
          <textarea
            id="essay"
            className="write"
            style={{ minHeight: phan ? 220 : 360 }}
            placeholder="Bắt đầu viết…"
            disabled={done}
            value={M.text}
            onChange={(e) => M.viet(e.target.value)}
          />
          <div className="row">
            <span className={'wc' + (n >= T.min! ? ' ok' : '')} id="wc">
              {`${n} / ${T.min} từ`}
            </span>
            {done ? null : (
              <button className="btn b-r" data-act="submit" onClick={() => M.hoiNop()}>
                {M.nhacNgan && M.ngan() ? A.uiTx('mixShort', { n, min: T.min! }) : phan ? chuNop(M) : 'Nộp bài'}
              </button>
            )}
          </div>
          {done && phan ? phan.chan : null}
        </div>
        <div className="stack dinh-tren">
          <div className="card pad stack">
            <b>Tiêu chí tự chấm</b>
            <div className="checks">
              {T.checks!.map((c, i) => (
                <button key={i} className="ck" data-ck={i} aria-pressed={!!M.checks[i]} onClick={() => M.tuCham(i)}>
                  <Icon ve={M.checks[i] ? 'check' : 'circle'} s={16} />
                  {' ' + c}
                </button>
              ))}
            </div>
          </div>
          {done || (pm && !phan) ? (
            <BaiMau chu={T.sample}>
              {done && !phan ? (
                <button className="btn b-o" data-act="again" onClick={M.lamLai}>
                  Viết lại
                </button>
              ) : null}
            </BaiMau>
          ) : (
            <div className="card pad muted" style={{ fontSize: 14 }}>
              {phan ? A.uiTx('mixSample') : 'Bài mẫu sẽ hiện sau khi bạn nộp bài. Nếu muốn xem trước, bạn bỏ tích ô Bấm giờ nhé.'}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
function DeNoiXong({ M, phan }: { M: MayDe; phan?: KhungPhan }) {
  const S = M.T.stages!,
    bo = !!phan && !M.said,
    co = S.map((s, i) => !!s.sample || M.baiSoan(i) || A.ghi.has(M.gk(i)));
  return (
    <div className="exam" style={cot(720)}>
      <div className="card end">
        <Be mood={bo ? 'think' : 'happy'} s={72} />
        <h3>{bo ? A.uiTx('spkSkip') : 'Hoàn thành phần Nói!'}</h3>
        {S.some((s) => s.sample) ? <p className="muted">{A.uiTx('spkDone')}</p> : null}
        {co.some(Boolean) ? (
          <div className="grid gap-2 w-full text-left">
            {S.map((s, i) =>
              co[i] ? (
                <XemThem key={i} ten={`${i + 1}. ${s.q}`}>
                  <Html h={A.ghi.html(M.gk(i))} />
                  {s.sample ? <div className="transcript">{s.sample}</div> : null}
                  {M.pm ? <Html h={A.sn.html(M.soan(i, { done: true, open: true }))} /> : null}
                </XemThem>
              ) : null,
            )}
          </div>
        ) : null}
        {phan ? (
          phan.chan
        ) : (
          <div className="chips">
            <button className="btn b-o" data-act="again" onClick={M.lamLai}>
              Làm lại
            </button>
            <a className="btn b-r" href={A.url.kho(A.examOf(M.T))}>
              Đề khác
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
function DeNoiLam({ M, phan }: { M: MayDe; phan?: KhungPhan }) {
  const S = M.T.stages!,
    s = S[M.stage],
    o = M.soanNay();
  if (!s) return <DeNoiXong M={M} phan={phan} />;
  return (
    <div className="exam" style={cot(820)}>
      <div className="card px-7 py-6 flex flex-col gap-4 max-600:p-4.5" key={M.stage}>
        <div className="q-head flex justify-between items-center gap-3 flex-wrap">
          <span className="tag t-red">{s.part}</span>
          <span className="muted" style={{ fontSize: 14 }}>
            {`${s.prep ? 'Chuẩn bị ' + A.fmt(s.prep) : 'Trả lời ngay'} · Nói ${A.fmt(s.lim)}`}
          </span>
        </div>
        <DeNoi s={s} />
        {o ? <Html h={A.sn.html(o)} /> : null}
        <ThanhNoi M={M} sp={() => M.sp} chuanBi={() => (M.T.stages![M.stage] ? M.chuanBi() : 0)} lim={s.lim} />
        {M.sp && M.sp.phase === 'end' ? <Html h={A.ghi.html(M.gk(M.stage))} /> : null}
        <CauMau chu={s.sample} />
        <div className="q-foot flex justify-between items-center gap-3 flex-wrap">
          <button className="btn b-o" data-act="sprev" disabled={M.stage === 0} onClick={() => M.sangCau(-1)}>
            ‹ Câu trước
          </button>
          <span className="mid">{`${M.stage + 1}/${S.length}`}</span>
          <button className="btn b-r" data-act="snext" onClick={() => M.sangCau(1)}>
            {M.stage === S.length - 1 ? 'Hoàn thành' : 'Tiếp →'}
          </button>
        </div>
      </div>
    </div>
  );
}
function Thanh({ M }: { M: MayDe }) {
  const { T, pm, done } = M;
  return (
    <ThanhDe
      ve={A.url.kho(A.examOf(T))}
      nhan="Thoát bài luyện"
      chan={!done && !pm ? 'Bài làm dở được giữ trong tab này nhưng đồng hồ vẫn chạy khi bạn thoát. Khi hết giờ, bài tự nộp.' : undefined}
      tren={[A.skMeta(T.skill).name, A.examOf(T), done && A.deGoc(T) ? A.uiTx('ltTrich', { de: A.deGoc(T)!.title }) : ''].filter(Boolean).join(' · ')}
      ten={T.title}
      baoLoi={{ where: T.title, ...A.duongDe(T), ask: !!T.qs }}
    >
      {done ? (
        <span className="tag t-grn">Đã nộp bài</span>
      ) : pm ? (
        <span className="tag mode-l">Không bấm giờ</span>
      ) : T.skill === 'speaking' ? (
        <span className="tag t-red">{`${M.stage + 1}/${T.stages!.length}`}</span>
      ) : (
        <GioLam M={M} con={() => M.left} thap={60} />
      )}
    </ThanhDe>
  );
}
/* Màn chờ trước khi bấm giờ (A.clk.intro) */
function ChoBatDau({ M }: { M: MayDe }) {
  const { T } = M,
    m = A.skMeta(T.skill);
  return (
    <div className="exam" style={cot(760)}>
      <div className="card pad stack mk-intro items-start clk-intro">
        <Be mood="happy" s={88} />
        <span className={'tag ' + m.tag}>{m.name}</span>
        <h2>{T.title}</h2>
        <p className="muted">{`${T.qs ? A.soYDe(T.qs) + ' câu' : 'Viết tối thiểu ' + T.min + ' từ'} · ${T.mins} phút`}</p>
        <ul className="mk-ul">
          <li>Đồng hồ chỉ chạy khi bạn bấm Bắt đầu. Khi hết giờ, bài sẽ tự nộp.</li>
          <li>Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ trong tab này nhưng đồng hồ vẫn chạy.</li>
          <li>Nếu chưa muốn làm, bạn bấm Hủy để quay lại. Bài này sẽ không được tính.</li>
          <Html h={A.clk.RULE} />
        </ul>
        <div className="row clk-acts justify-start gap-2.5 flex-wrap max-760:sticky max-760:bottom-0 max-760:z-2 max-760:w-full max-760:bg-card max-760:-mx-1 max-760:my-0 max-760:px-1 max-760:pt-2.5 max-760:pb-[calc(10px_+_env(safe-area-inset-bottom))]">
          <a className="btn b-o" href={A.url.kho(A.examOf(T))} data-noguard="">
            Hủy
          </a>
          <button className="btn b-r" data-act="begin" onClick={M.batDau}>
            Bắt đầu
          </button>
        </div>
      </div>
    </div>
  );
}
function LamBai({ M, phan }: { M: MayDe; phan?: KhungPhan }) {
  return M.T.qs ? <DeCauHoi M={M} phan={phan} /> : M.T.skill === 'writing' ? <DeViet M={M} phan={phan} /> : <DeNoiLam M={M} phan={phan} />;
}
export function MotDe({ M, phan }: { M: MayDe; phan?: KhungPhan }) {
  const khung = useMay(M);
  useLayoutEffect(() => A.sn.after(khung.ref.current!));
  return (
    <div className="lesson" {...khung}>
      {M.started ? (
        <>
          {phan ? phan.tren : <Thanh M={M} />}
          <LamBai key={M.lan} M={M} phan={phan} />
        </>
      ) : (
        <ChoBatDau M={M} />
      )}
    </div>
  );
}

/* cach: 'luyen' không bấm giờ, 'xem' xem lại bài đã nộp, trống: bấm giờ */
dangKy('exam', (ma, cach) => {
  const id = ma || '',
    T = A.PRACTICE.find((x) => x.id === id);
  if (T && A.examOff(A.examOf(T))) return null; /* kỳ thi đang ẩn */
  if (!A.guestCan('p', id) && !A.testDone('p', id))
    return () => A.views.testWall('Luyện tập', 'p', id); /* chưa có khóa còn hạn của kỳ thi: chỉ bộ đề thử; đề đã nộp vẫn mở để xem lại */
  if (!T) return null;
  const cu = cach === 'xem' ? A.lastResult(id) : null;
  const goc = T._t ? '#/soan/thi-thu/' + A.duongDe(T).path[0] : ''; /* đề trích: sửa ở đề Thi thử gốc */
  if (T.skill === 'mixed') {
    const H = new MayTongHop(T);
    return { title: T.title, full: true, edit: () => goc || '#/soan/luyen-tap/mixed/' + A.PRACTICE.indexOf(T) + (H.at < 0 ? '' : '/' + H.at), than: <TongHop H={H} /> };
  }
  const M = new MayDe(T, cu ? !!cu.pm : !!cach, null, cu);
  return { title: T.title, full: true, edit: () => goc || `#/soan/luyen-tap/${T.skill}/${A.PRACTICE.indexOf(T)}`, than: <MotDe M={M} /> };
});
