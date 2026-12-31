import { useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import { A, type CauSo } from '../nen/app';
import { Be, DauTrang, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho } from '../nen/man';
import { KhungCau } from '../nen/may';

/* Sổ câu sai của Luyện tập ('p') và của Thi thử ('m'). Ghi câu sai, bản chụp câu: src/js/views/wbook.js.
   Làm lại ngay trong sổ: đúng thì câu sang mục Đã xong */
type So = 'p' | 'm';
const SO = {
  p: { ten: 'Luyện tập', ve: A.url.practice(), phu: 'luyện đề và luyện nhanh', cach: 'Làm đề Đọc, Nghe hoặc Luyện nhanh', edit: '#/soan/luyen-tap', url: () => A.url.practiceWrong() },
  m: { ten: 'Thi thử', ve: A.url.mocks(), phu: 'thi thử (Nghe, Đọc)', cach: 'Làm xong một đề thi thử', edit: '#/soan/thi-thu', url: () => A.url.mockWrong() },
};
const CHU = 'ABCDEFGHIJ';
/* Lượt làm lại một câu. v: phương án chọn; s: trạng thái của qt.js; kq: null là đang làm; pt: đúng một phần */
type Lam = { v: number | null; s?: unknown; kq: boolean | null; pt?: [number, number] | null };
type Nho = { lam: Record<string, Lam>; xem: Record<string, 1>; tatCa: boolean };
type Viec = {
  b: So;
  nho: Nho;
  cham(r: CauSo, L: Lam, dung: boolean, nut: Element): void;
  lamLai(r: CauSo, nut: Element): void;
  xemDapAn(r: CauSo, nut: Element): void;
  doi(r: CauSo, st: 'open' | 'got', nut: Element): void;
  hoi(r: CauSo): void;
};

/* ---------- Đoạn văn, bài nghe đi kèm câu ---------- */
const cacDoan = (t?: string | string[]) => (t == null ? [] : Array.isArray(t) ? t : [t]);
function doanVan(r: CauSo): ReactNode {
  const c = r.ctx;
  if (!c) return null;
  if (c.k === 'pp') {
    const T = A.practiceOf(c.id);
    return T && T.passage ? (
      <>
        <b>{T.passage.title}</b>
        {T.passage.text.map((p, i) => (
          <p key={i}>
            <b>{i + 1}</b>
            {' ' + p}
          </p>
        ))}
      </>
    ) : null;
  }
  const T = A.MOCKS.find((x) => x.id === c.id);
  if (c.k === 'mr') {
    const P = T && T.R && T.R[c.pass!];
    return P ? (
      <>
        <b>{P.title}</b>
        {cacDoan(P.text).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </>
    ) : null;
  }
  const P = phanCua(r);
  if (!P || P.audio != null || !(P.text || P.notices || P.docs)) return null;
  return (
    <>
      {cacDoan(P.text).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {(P.notices || []).map((x, i) => (
        <p key={'n' + i}>
          <b>{x[0]}</b>
          {' ' + x[1]}
        </p>
      ))}
      {(P.docs || []).map((d, i) => (
        <p key={'d' + i}>
          <b>{d.h}</b>
          <br />
          {d.body}
        </p>
      ))}
    </>
  );
}
type PhanGoc = { type?: string; sets?: unknown[]; audio?: string; text?: string | string[]; notices?: [string, string][]; docs?: { h: string; body: string }[] };
const phanCua = (r: CauSo): PhanGoc | undefined => {
  const c = r.ctx!,
    T = c.k === 'a2' ? A.MOCKS.find((x) => x.id === c.id) : undefined;
  return T && T.secs && T.secs[c.si!] ? (T.secs[c.si!].parts[c.pi!] as PhanGoc) : undefined;
};
function KemCau({ r, lamLai }: { r: CauSo; lamLai: boolean }) {
  const nghe = r.au ? (
      <button
        className="btn btn-sm b-o"
        data-wbplay={r.k}
        onClick={() => {
          if (!A.tts.play(r.au!)) A.toast('Trình duyệt này chưa hỗ trợ đọc to.');
        }}
      >
        <Icon ve="headphones" s={15} />
        {' Nghe lại'}
      </button>
    ) : null,
    P = r.ctx && r.ctx.k === 'a2' ? phanCua(r) : undefined,
    bo = P && P.type === 'sets' ? (P.sets || [])[r.ctx!.set!] : undefined;
  if (bo)
    return (
      <>
        <Html h={A.mockSets.context(bo)} />
        {nghe}
      </>
    );
  const van = doanVan(r);
  return (
    <>
      {van ? (
        /* đang làm lại câu Đọc thì đoạn văn mở sẵn như Luyện tập (RULES.passageOpen) */
        <details className="ws-ctx flex-[1_1_100%] border border-line rounded-10 bg-soft" open={lamLai && !r.au && A.rule('passageOpen') !== false}>
          <summary>
            <Icon ve="book" s={14} />
            {' Xem đoạn văn'}
          </summary>
          <div className="ws-ctx-b px-3 pt-0 pb-2.5 text-14 leading-[1.6] whitespace-pre-line max-h-[44vh] overflow-auto [&_p]:mx-0 [&_p]:my-1.5">{van}</div>
        </details>
      ) : null}
      {nghe}
    </>
  );
}

/* ---------- Làm lại một câu ---------- */
const ma = (V: Viec, r: CauSo, viec?: string) => (viec ? viec + '|' : '') + V.b + '|' + r.k;
const NutKiemTra = ({ ma, co, bam }: { ma: string; co: boolean; bam: (nut: Element) => void }) => (
  <button className={'btn btn-sm ' + (co ? 'b-g' : 'b-x')} data-wbtry={ma} disabled={!co} onClick={(e) => bam(e.currentTarget)}>
    Kiểm tra
  </button>
);
/* Dạng của qt.js (điền từ, nối, kéo thả...): đang gõ thì chỉ nút Kiểm tra đổi, bấm chọn mới vẽ lại câu */
function LamDang({ r, V }: { r: CauSo; V: Viec }) {
  const qx = A.wbook!.cauGoc(r)!,
    L = (V.nho.lam[r.k] = V.nho.lam[r.k] || { v: null, kq: null }),
    s = (L.s = L.s || A.qt.fresh(qx)),
    [lan, veCau] = useReducer((n: number) => n + 1, 0),
    [, veNut] = useReducer((n: number) => n + 1, 0),
    khung = useRef<HTMLDivElement>(null),
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
    h = useMemo(() => A.qt.body(qx, s, { checked: false, qi: '' }), [qx, s, lan]);
  useEffect(() => () => A.qt.stop(), []); /* rời sổ, đổi bộ lọc giữa lúc ghi âm, đang đọc: dừng micro, dừng tiếng */
  return (
    <div
      className="ws-qx grid gap-3 [justify-items:stretch]"
      data-wbq={ma(V, r)}
      ref={khung}
      onClick={(e) => {
        const b = (e.target as Element).closest<HTMLButtonElement>('button[data-qa]');
        if (!b || b.disabled || b.dataset.qi == null) return;
        const d = { ...b.dataset };
        A.qt.click(qx, s, b.dataset, veCau);
        veCau();
        setTimeout(() => A.qt.refocus(khung.current, d), 0);
      }}
      onInput={(e) => {
        const o = e.target as HTMLElement;
        if (o.dataset.qin == null) return;
        A.qt.input(qx, s, o);
        veNut();
      }}
    >
      <KhungCau lan={0} h={h} style={{ display: 'contents' }} />
      <NutKiemTra
        ma={ma(V, r) + '|'}
        co={A.qt.done(qx, s)}
        bam={(nut) => {
          if (!A.qt.done(qx, s)) return;
          const p = A.qPts(qx, s),
            dung = A.qt.grade(qx, s);
          A.qt.stop();
          V.cham(r, { v: null, s, kq: dung, pt: !dung && p.r > 0 && p.n > 1 ? [p.r, p.n] : null }, dung, nut);
        }}
      />
    </div>
  );
}
function LamChu({ r, V }: { r: CauSo; V: Viec }) {
  const o = useRef<HTMLInputElement>(null),
    nop = (nut: Element) => {
      const go = o.current!.value;
      if (!go.trim()) return A.toast('Gõ đáp án trước nhé.');
      const dung = A.wbook!.dungChu(r, go);
      V.cham(r, { v: null, kq: dung }, dung, nut);
    };
  return (
    <div className="ws-fill flex gap-2 mx-3 mt-2.5 mb-0">
      <input
        className="inp"
        ref={o}
        data-wbin={r.k}
        placeholder="Gõ lại đáp án…"
        autoComplete="off"
        spellCheck={false}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) nop(e.currentTarget);
        }}
      />
      <button className="btn btn-sm b-g" data-wbtry={ma(V, r) + '|'} onClick={(e) => nop(e.currentTarget)}>
        Kiểm tra
      </button>
    </div>
  );
}
function LamLai({ r, V }: { r: CauSo; V: Viec }) {
  if (A.wbook!.cauGoc(r)) return <LamDang r={r} V={V} />;
  if (!r.opts) return <LamChu r={r} V={V} />;
  return (
    <div className="ws-opts flex flex-col gap-1.5 mx-3 mt-2.5 mb-0">
      {r.opts.map((o, i) => (
        <button
          key={i}
          className="opt"
          data-wbtry={ma(V, r) + '|' + i}
          onClick={(e) => {
            const dung = i === r.a;
            V.cham(r, { v: i, kq: dung }, dung, e.currentTarget);
          }}
        >
          {r.letters ? null : <span className="key">{CHU[i]}</span>}
          <span>{o}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Thẻ một câu ---------- */
const BanChon = ({ chu }: { chu: string }) => (
  <span className="ws-u inline-flex items-center gap-1.25 text-[color:var(--bad,#E03131)] [&_s]:whitespace-pre-line">
    <Icon ve="x" s={14} />
    {' Bạn chọn: '}
    <s>{chu}</s>
  </span>
);
function KetQuaLam({ L }: { L: Lam }) {
  return (
    <p className={'ws-fb ' + (L.kq ? 'ok' : L.pt ? 'some' : 'no')}>
      <Icon ve={L.kq ? 'check' : L.pt ? 'info' : 'x'} s={15} />
      {L.kq
        ? ' Đúng rồi! Câu đã chuyển sang mục Đã xong.'
        : L.pt
          ? ` ${A.uiTx('ptNo', { dung: L.pt[0], tong: L.pt[1] })} Bạn xem lại chỗ chưa đúng nhé.`
          : ' Chưa đúng, bạn xem giải thích bên dưới nhé.'}
    </p>
  );
}
function DapAn({ r, L }: { r: CauSo; L?: Lam }) {
  const qx = A.wbook!.cauGoc(r),
    ex = r.ex ? <p className="mx-3 mt-1.5 mb-0 text-[13.5px] text-ink2">{r.ex}</p> : null,
    dung = r.opts ? (r.opts.length > 4 || r.letters ? r.opts[r.a!] : `${CHU[r.a!]}. ${r.opts[r.a!]}`) : (r.ans || [])[0];
  if (qx && L && L.s)
    return (
      <>
        <KetQuaLam L={L} />
        <KhungCau className="ws-qx grid gap-3 [justify-items:stretch]" lan={0} h={A.qt.body(qx, L.s, { checked: true, qi: '' })} />
        {ex}
      </>
    );
  const chon =
    L && L.kq ? null : L && L.v != null && r.opts ? (
      <BanChon chu={r.opts[L.v]} />
    ) : r.u === '' ? (
      <span className="ws-u inline-flex items-center gap-1.25 text-[color:var(--bad,#E03131)] [&_s]:whitespace-pre-line">
        <Icon ve="x" s={14} />
        {' Bạn chưa làm'}
      </span>
    ) : r.u != null ? (
      <BanChon chu={r.u} />
    ) : null;
  if (L)
    return (
      <>
        <KetQuaLam L={L} />
        <div className="ws-ans">
          {chon}
          <span className="ws-a inline-flex items-center gap-1.25 text-grnI [&_b]:whitespace-pre-line">
            <Icon ve="check" s={14} />
            {' Đáp án: '}
            <b>{dung}</b>
          </span>
        </div>
        {ex}
      </>
    );
  return (
    <>
      <div className="ws-ans">{chon}</div>
      <details className="[&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7">
        <summary>{A.uiTx('wsKey')}</summary>
        <span className="ws-a inline-flex items-center gap-1.25 text-grnI [&_b]:whitespace-pre-line">
          <Icon ve="check" s={14} /> <b>{dung}</b>
        </span>
        {ex}
      </details>
    </>
  );
}
function TheCau({ r, V, mo }: { r: CauSo; V: Viec; mo: boolean }) {
  const L = V.nho.lam[r.k],
    con = r.st === 'open',
    lai = (V.nho.tatCa && con) || !!L,
    dangLam = lai && (!L || L.kq == null),
    kin = con && !dangLam && !L && !V.nho.xem[r.k]; /* chưa xem đáp án: chỉ có Làm lại, Xem đáp án */
  return (
    <details className={'ws-card' + (con ? '' : ' done')} open={mo || lai}>
      <summary>
        <span className="ws-meta text-[12.5px] text-mute font-semibold">{[r.src_t || '', r.pt, r.sk, r.qn ? 'Câu ' + r.qn : '', r.ty && (r.src_t || '').startsWith(r.ty) ? '' : r.ty].filter((x, i) => !i || x).join(' · ')}</span>
        {con ? (
          <>
            {r.pr ? <span className="text-12 font-bold text-amb bg-ambT px-2 py-0.5 rounded-full">{A.uiTx('ptBook', { dung: r.pr[0], tong: r.pr[1] })}</span> : null}
            {r.n! > 1 ? <span className="text-12 font-bold text-redI bg-redT px-2 py-0.5 rounded-full">{`Sai ${r.n} lần`}</span> : null}
          </>
        ) : (
          <span className="inline-flex items-center gap-1 text-12 font-bold text-grnI bg-grnT px-2 py-0.5 rounded-full">
            <Icon ve="check" s={13} />
            {r.st === 'got' ? ' Đã hiểu' : ' Đã làm lại đúng'}
          </span>
        )}
        <span className="ws-sq [flex-basis:100%] font-semibold text-[14.5px] overflow-hidden text-ellipsis whitespace-nowrap">{r.q}</span>
      </summary>
      <div className="font-bold text-[15.5px] -mt-0.5">{r.q}</div>
      <div className="flex flex-wrap gap-2 items-start mx-3 mt-1.5 mb-0 [&:empty]:hidden">
        <KemCau r={r} lamLai={lai} />
      </div>
      {dangLam ? (
        <LamLai r={r} V={V} />
      ) : kin ? (
        r.u ? (
          <div className="ws-ans">
            <BanChon chu={r.u} />
          </div>
        ) : null
      ) : (
        <DapAn r={r} L={L} />
      )}
      {kin ? (
        <div className="flex flex-wrap gap-1.5 mx-3 mt-2.5 mb-3">
          <button className="btn btn-sm b-o" data-tour-at="ws-redo" data-wb={ma(V, r, 'redo')} onClick={(e) => V.lamLai(r, e.currentTarget)}>
            <Icon ve="redo" s={15} />
            {' Làm lại'}
          </button>
          <button className="btn btn-sm b-q" data-wb={ma(V, r, 'see')} onClick={(e) => V.xemDapAn(r, e.currentTarget)}>
            {A.uiTx('wbSee')}
          </button>
        </div>
      ) : (
        <div
          className="flex flex-wrap gap-1.5 mx-3 mt-2.5 mb-3"
          onClick={(e) => {
            if ((e.target as Element).closest('[data-wb^="ask"]')) V.hoi(r); /* nút Hỏi Mentor còn là chuỗi HTML */
          }}
        >
          {dangLam ? null : (
            <button className="btn btn-sm b-o" data-tour-at="ws-redo" data-wb={ma(V, r, 'redo')} onClick={(e) => V.lamLai(r, e.currentTarget)}>
              <Icon ve="redo" s={15} />
              {' Làm lại câu này'}
            </button>
          )}
          {con ? (
            <button className="btn btn-sm b-o" data-wb={ma(V, r, 'got')} onClick={(e) => V.doi(r, 'got', e.currentTarget)}>
              <Icon ve="check" s={15} />
              {' Đã hiểu'}
            </button>
          ) : (
            <button className="btn btn-sm b-o" data-wb={ma(V, r, 'reopen')} onClick={(e) => V.doi(r, 'open', e.currentTarget)}>
              Đưa lại vào danh sách
            </button>
          )}
          <Html h={A.askBtn(`data-wb="${A.esc(ma(V, r, 'ask'))}"`)} />
        </div>
      )}
    </details>
  );
}

/* ---------- Trang sổ ---------- */
type Loc = Record<'ex' | 'src' | 'st' | 'sk', string>;
const docLoc = (b: So): Loc => ({ src: 'all', sk: 'all', st: 'open', ex: 'all', ...JSON.parse(sessionStorage.getItem('itts-wb-' + b) || '{}') });

function SoCauSaiDe({ b }: { b: So }) {
  const ve = useDuLieu(),
    giu = useGiuCho(),
    B = SO[b],
    kho = A.wbook!.so(b),
    kyThi = A.wbook!.kyThi,
    [luu, datLuu] = useState(() => docLoc(b)),
    [nho] = useState<Nho>(() => ({ lam: {}, xem: {}, tatCa: false })),
    f = { ...luu };
  const goc = Object.keys(kho).map((k): CauSo => ({ ...kho[k], k })),
    kys = [...new Set(goc.map(kyThi))].sort();
  if (f.ex !== 'all' && (kys.length < 2 || !kys.includes(f.ex))) f.ex = 'all';
  const all = goc.filter((r) => f.ex === 'all' || kyThi(r) === f.ex).sort((x, y) => (x.src_o || 0) - (y.src_o || 0) || (x.o || 0) - (y.o || 0)),
    des = [...new Map(all.map((r) => [r.src, r.src_t || ''])).entries()];
  if (f.src !== 'all' && !des.some((s) => s[0] === f.src)) f.src = 'all';
  const trongDe = all.filter((r) => f.src === 'all' || r.src === f.src),
    con = trongDe.filter((r) => r.st === 'open'),
    pool = f.st === 'done' ? trongDe.filter((r) => r.st !== 'open') : con,
    sks = [...new Set(pool.map((r) => r.sk).filter((x): x is string => !!x))];
  if (f.sk !== 'all' && !sks.includes(f.sk)) f.sk = 'all';
  const hien = pool.filter((r) => f.sk === 'all' || r.sk === f.sk),
    loc = [f.ex, f.src, f.st, f.sk].join('|'),
    PW = A.pager('wb-' + b, hien, { key: loc, don: 'pgkCau' });

  const dat = (o: Partial<Loc>) => {
    const moi = { ...f, ...o };
    sessionStorage.setItem('itts-wb-' + b, JSON.stringify(moi));
    datLuu(moi);
  };
  /* r là bản sao kèm khóa để vẽ, sửa thì sửa trong kho */
  const sua = (r: CauSo, o: Partial<CauSo>) => {
    Object.assign(kho[r.k], o);
    A.store.save();
  };
  const V: Viec = {
    b,
    nho,
    cham(r, L, dung, nut) {
      const dang = !!L.s;
      A.tieng(dung ? 'ok' : L.pt ? 'some' : 'no');
      nho.lam[r.k] = L;
      if (dung) {
        if (dang) delete kho[r.k].pr;
        else A.toast(A.uiTx('wbOk'), 'ok');
        sua(r, { st: 'fixed', t: Date.now() });
      } else {
        if (dang && !L.pt) delete kho[r.k].pr;
        sua(r, {
          n: (r.n || 1) + 1,
          ...(dang ? { u: A.qt.userText(A.wbook!.cauGoc(r)!, L.s) } : r.opts ? { u: r.opts[L.v!] } : {}),
          ...(L.pt ? { pr: L.pt } : {}),
        });
      }
      giu(nut, ve);
    },
    lamLai(r, nut) {
      nho.lam[r.k] = { v: null, kq: null };
      giu(nut, ve);
    },
    xemDapAn(r, nut) {
      nho.xem[r.k] = 1;
      giu(nut, ve);
    },
    doi(r, st, nut) {
      delete nho.lam[r.k];
      sua(r, { st, t: Date.now() });
      if (st === 'got') A.toast('Đã chuyển sang mục Đã xong');
      giu(nut, ve);
    },
    hoi(r) {
      A.mentorAsk({
        where: `${r.src_t || 'Sổ câu sai'}${r.qn ? ' · Câu ' + r.qn : ''}`,
        part: r.src_t,
        q: r.q,
        mine: r.u || '',
        right: (r.opts ? r.opts[r.a!] : (r.ans || [])[0]) || '',
      });
    },
  };
  const Nut = (k: keyof Loc, v: string, ten: string, n?: number) => (
    <button key={v} className="ws-chip" data-wbf={`${k}|${v}`} aria-pressed={f[k] === v} onClick={(e) => giu(e.currentTarget, () => dat(k === 'sk' ? { sk: v } : { [k]: v, sk: 'all' }))}>
      {ten}
      {n != null ? (
        <>
          {' '}
          <i>{n}</i>
        </>
      ) : null}
    </button>
  );
  const conSai = (ky?: string) => goc.filter((r) => r.st === 'open' && (!ky || kyThi(r) === ky)).length;
  return (
    <div className="stack ws-page">
      {/* Thẻ đầu trang có vì nút Làm lại; hết câu cần làm lại thì bỏ thẻ (docs/10 mục 7) */}
      {con.length ? (
        <DauTrang
          tren={B.ten}
          ten="Sổ câu sai"
          phu={`Câu sai khi ${B.phu}, kèm đáp án và giải thích. Làm lại đúng thì câu đó chuyển sang Đã xong.`}
          ben={
            <button
              className="btn b-r"
              data-wb={`fix|${b}|`}
              onClick={(e) =>
                giu(e.currentTarget, () => {
                  nho.tatCa = !nho.tatCa;
                  nho.lam = {};
                  dat({ st: 'open' });
                })
              }
            >
              <Icon ve="redo" s={16} />
              {nho.tatCa ? ' Thôi làm lại ' : ' Làm lại câu sai '}
              <i className="ws-badge">{con.length}</i>
            </button>
          }
        />
      ) : null}
      <Html h={A.wrongTabs(b)} />
      {!goc.length ? (
        <div className="card pad">
          <div className="ws-empty flex flex-col items-center text-center gap-1.5 px-0 py-3 text-mute text-14">
            <Be mood="happy" s={64} />
            <p>{`Chưa có câu sai nào. ${B.cach}, câu sai sẽ tự được lưu vào đây.`}</p>
            <a className="btn b-o" href={B.ve}>
              {'Về ' + B.ten}
            </a>
          </div>
        </div>
      ) : (
        <>
          {kys.length > 1 ? (
            <div className="ws-f">
              {Nut('ex', 'all', 'Mọi kỳ thi', conSai())}
              {kys.map((k) => Nut('ex', k, k, conSai(k)))}
            </div>
          ) : null}
          {des.length > 1 ? (
            <div className="ws-f">
              {Nut('src', 'all', b === 'p' ? 'Mọi bài' : 'Mọi đề')}
              {des.map((s) => Nut('src', s[0], s[1]))}
            </div>
          ) : null}
          <div className="card pad">
            <div className="ws-f">
              {Nut('st', 'open', 'Còn sai', con.length)}
              {Nut('st', 'done', 'Đã xong', trongDe.length - con.length)}
            </div>
            {sks.length > 1 ? (
              <div className="ws-f">
                {Nut('sk', 'all', 'Tất cả', pool.length)}
                {sks.map((s) => Nut('sk', s, s, pool.filter((r) => r.sk === s).length))}
              </div>
            ) : null}
            {hien.length ? (
              <>
                <div key={loc + nho.tatCa} className="ws-list flex flex-col gap-2" data-pgl={'wb-' + b}>
                  {PW.rows.map((r, i) => (
                    <TheCau key={r.k} r={r} V={V} mo={i === 0} />
                  ))}
                </div>
                <Html h={PW.html} />
              </>
            ) : (
              <p className="ws-none text-[12.5px] text-mute m-0">{f.st === 'open' ? 'Không còn câu sai nào ở mục này. Giỏi lắm!' : 'Chưa có câu nào ở mục này.'}</p>
            )}
            {f.st === 'open' && hien.length ? <p className="text-[12.5px] text-mute m-0">Khi bạn bấm “Đã hiểu” hoặc làm lại đúng, câu đó sẽ chuyển sang mục Đã xong.</p> : null}
          </div>
        </>
      )}
    </div>
  );
}
dangKy('wbook', (b0) => {
  const b: So = b0 === 'm' ? 'm' : 'p',
    B = SO[b];
  return { title: 'Sổ câu sai', crumb: [B.ve, B.ten], edit: () => B.edit, path: () => B.url(), than: <SoCauSaiDe b={b} /> };
});
