import { A, type BoCauHoi, type CauPhan, type PhanDe } from '../nen/app';
import { Html } from '../nen/html';
import { ONghe, theCau } from '../nen/lam-bai';
import { useNhip } from '../nen/may';
import { LoiGiai, NgheLai } from './chung';
import { DauCau, khoaDoc, type P1 } from './ThiNhieuPhan';
import type { MayNhieuPhan } from './mayNhieuPhan';

/* Phần thi theo bộ câu (TOEIC): mỗi bộ có thể có tranh, bảng, đoạn nghe, bài đọc và một đến nhiều câu hỏi. Dữ liệu một bộ: đầu file src/js/views/mock-sets.js */
type PB = P1 & { s: BoCauHoi };
const soBo = (s: BoCauHoi) => (s.items.length > 1 ? `${s.items[0].n}–${s.items[s.items.length - 1].n}` : String(s.items[0].n));
const coNghe = (s: BoCauHoi) => !!(s.audio || s.tr);

function NgheBo({ M, s }: { M: MayNhieuPhan; s: BoCauHoi }) {
  const ten = A.uiTx(s.items.length > 1 ? 'tsNghe2' : 'tsNghe', { cau: soBo(s) }),
    dang = M.dangNghe === s.g;
  if (M.daNop)
    return (
      <NgheLai g={s.g} dang={dang} ten={ten} cls="ts-tr" phat={M.phat}>
        <Html h={A.mockSets.lines(s.tr)} />
      </NgheLai>
    );
  /* Đang thi: bài nghe chạy hết, không dừng giữa chừng */
  const { nua, con } = M.conNghe(s.g);
  return (
    <ONghe ma={s.g} dang={dang} hinh={dang ? 'volume' : undefined} khoa={con <= 0 || dang} nhan={ten} ten={ten} bam={() => M.phat(s.g)}>
      {dang ? 'Đang phát…' : nua ? A.uiTx('tsCut') : con > 0 ? A.uiTx('tsPlay', { n: con }) : A.uiTx('tsHeard')}
    </ONghe>
  );
}
/* Part 1, 2: phương án chỉ đọc trong đoạn nghe nên trên đề chỉ có A, B, C; nộp bài rồi mới hiện chữ */
function Chon({ M, si, q }: P1 & { q: CauPhan }) {
  const v = M.tra(si, q),
    done = M.daNop,
    hien = done || !q.heard;
  return (
    <>
      <div className={'opts a2-opts' + (hien ? (q.opts!.length === 4 ? ' ts-4' : '') : ' ts-abc')}>
        {q.opts!.map((o, k) => (
          <button
            key={k}
            className={'opt ' + (done ? (k === q.a ? 'good' : v === k ? 'bad' : '') : v === k ? 'sel' : '')}
            data-a={`${q.n}:${k}`}
            disabled={done}
            aria-pressed={done ? undefined : v === k}
            aria-label={hien ? undefined : `Câu ${q.n}, đáp án ${'ABCD'[k]}`}
            onClick={() => M.chon(q, k)}
          >
            <span className="key">{'ABCD'[k]}</span>
            {hien ? <span>{o}</span> : null}
          </button>
        ))}
      </div>
      {done ? <LoiGiai dung={v === q.a} dap={'ABCD'[q.a as number]} ex={q.ex} trong={v == null} /> : null}
    </>
  );
}
/* Bài đọc của bộ. ((1)) trong bài: chỗ trống của câu thứ nhất trong bộ (Part 6) */
function BaiDoc({ M, si, s }: PB) {
  const doan = (t: string) =>
    t.split(/\(\((\d+)\)\)/).map((x, i) => {
      if (!(i % 2)) return x;
      const q = s.items[+x - 1];
      if (!q) return `((${x}))`;
      const v = M.tra(si, q) as number | undefined,
        o = v != null ? q.opts![v] : M.daNop ? q.opts![q.a as number] : '';
      return (
        <mark key={i} className={'a2-gap' + (v != null ? ' on' : '')}>
          {`(${q.n}) ${o || '______'}`}
        </mark>
      );
    });
  return (
    <div className="ts-docs">
      {s.docs!.map((d, i) => (
        <div key={i} className="card pad ts-doc">
          {d.h ? <b className="ts-doc-h">{d.h}</b> : null}
          {(d.text || []).map((p, j) => (
            <p key={j}>{doan(p)}</p>
          ))}
        </div>
      ))}
    </div>
  );
}
function MotBo({ M, si, s }: PB) {
  const cau = (q: CauPhan) => (
      <>
        <DauCau M={M} si={si} q={q} chu={q.q} />
        <Chon M={M} si={si} q={q} />
      </>
    ),
    ruot = (
      <>
        {coNghe(s) ? <NgheBo M={M} s={s} /> : null}
        <Html h={A.mockSets.hinh(s)} />
        {s.items.map((q) => (
          <div key={q.n} className={'ts-q' + (q.heard && !M.daNop ? ' ts-h' : '')} {...theCau(q.n)}>
            {cau(q)}
          </div>
        ))}
      </>
    );
  if (s.docs)
    return (
      <section className="ts-read" data-set={s.g}>
        <h3 className="sec-h ts-rh">{A.uiTx(s.items.length > 1 ? 'tsCau2' : 'tsCau', { cau: soBo(s) })}</h3>
        <div className="ts-two">
          <BaiDoc M={M} si={si} s={s} />
          <div className="card eq ts-set">{ruot}</div>
        </div>
      </section>
    );
  if (s.items.length > 4)
    return s.items.map((q) => (
      <article key={q.n} className={'card eq a2-q' + A.rl.cur(khoaDoc(M, si), q.n)} {...theCau(q.n)}>
        {cau(q)}
      </article>
    ));
  return (
    <article className="card eq ts-set" data-set={s.g}>
      {ruot}
    </article>
  );
}
/* Tự phát câu kế tiếp như phòng thi: hết một đoạn thì chờ vài giây rồi phát đoạn sau */
function ChoPhat({ M }: { M: MayNhieuPhan }) {
  useNhip(M);
  const { au } = M;
  return (
    <div className="ts-next" id="ts-next">
      {au.t ? (
        <>
          <span role="status">{A.uiTx('tsWait', { cau: au.name!, giay: au.left! })}</span>
          <button className="btn btn-sm b-o" data-tsact="now" onClick={() => au.go && au.go()}>
            {A.uiTx('tsNow')}
          </button>
          <button
            className="btn btn-sm b-o"
            data-tsact="hold"
            onClick={() => {
              A.mockSets.clear(au);
              M.nhip();
            }}
          >
            {A.uiTx('tsHold')}
          </button>
        </>
      ) : null}
    </div>
  );
}
export function BoCau({ M, si, P }: P1 & { P: PhanDe }) {
  const L = P._sets!;
  return (
    <>
      {!M.daNop && L.some(coNghe) ? (
        <div className="card pad ts-auto" id="ts-auto">
          <label className="ts-sw">
            <input type="checkbox" data-tsauto="" checked={!M.au.off} onChange={(e) => M.tuPhat(e.target.checked)} /> <span>{A.uiTx('tsAuto')}</span>
          </label>
          <ChoPhat M={M} />
        </div>
      ) : null}
      {L.map((s) => (
        <MotBo key={s.g} M={M} si={si} s={s} />
      ))}
    </>
  );
}
