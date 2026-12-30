import { A, type CauPhan, type PhanDe } from "../nen/app";
import { Be, Icon } from "../nen/chung";
import { Html } from "../nen/html";
import {
  AnhDe,
  BaiMau,
  CauMau,
  NutDanhDau,
  ONghe,
  PhuongAn,
  khungDoc,
  theCau,
} from "../nen/lam-bai";
import { DongHo, KhungCau, useMay, useNhip } from "../nen/may";
import { ThanhGhim, type PhanGhim } from "../nen/thanh-ghim";
import { BoCau } from "./BoCau";
import {
  HangTab,
  LoiGiai,
  NgheLai,
  ODiem,
  ThanhThi,
  TruocThi,
  VaoSoSai,
} from "./chung";
import { TEN, soCau, soY, type MayNhieuPhan } from "./mayNhieuPhan";

/* Thi thử đề nhiều phần: A2, APTIS, TOEIC. si: kỹ năng đang mở; máy: mayNhieuPhan.ts */
export type P1 = { M: MayNhieuPhan; si: number };
type PQ = P1 & { q: CauPhan };
type PP = P1 & { P: PhanDe };
const dongTab = (M: MayNhieuPhan, si: number) =>
  Math.min(M.D.tab || 0, M.SX[si].parts.length - 1);
/* mã nhớ câu đang làm, thẻ Bài đọc / Câu hỏi đang mở của A.rl */
export const khoaDoc = (M: MayNhieuPhan, si: number) =>
  `a2:${M.T.id}:${si}:${M.D.tab || 0}`;

/* Số câu, nút Đánh dấu (đang thi) hoặc nút Đoạn liên quan, Hỏi Mentor (xem lại sau khi nộp) */
export function DauCau({
  M,
  si,
  q,
  chu,
  hl = null,
}: PQ & { chu?: string; hl?: number[] | null }) {
  const v = M.tra(si, q),
    ma = si + ":" + q.n,
    k = M.SX[si].k;
  return (
    <div className="eq-h">
      <h4>{`${q.n}.${chu ? " " + chu : ""}`}</h4>
      <div className="rl-acts">
        {M.daNop ? (
          <Html
            h={
              A.rl.chip(hl) +
              A.askCtx(
                {
                  where: `Thi thử · ${M.T.title} · ${TEN[k]} câu ${q.n}`,
                  part: k,
                  q: chu || q.q || "",
                  mine:
                    v == null || v === ""
                      ? "Bỏ trống"
                      : q.opts
                        ? A.optTxt(q.opts, v as number)
                        : String(v),
                  right: q.opts ? A.optTxt(q.opts, q.a as number) : "",
                  opts: q.opts,
                },
                "sm",
              )
            }
          />
        ) : (
          <NutDanhDau ma={ma} bat={!!M.D.fl[ma]} bam={() => M.danhDau(ma)} />
        )}
      </div>
    </div>
  );
}
function ChonABCD({ M, si, q }: PQ) {
  const v = M.tra(si, q);
  return (
    <>
      <PhuongAn
        opts={q.opts!}
        cls="a2-opts"
        chon={v as number}
        dung={M.daNop ? (q.a as number) : undefined}
        khoa={(k) => ({ "data-a": `${q.n}:${k}` })}
        bam={(k) => M.chon(q, k)}
      />
      {M.daNop ? (
        <LoiGiai
          dung={v === q.a}
          dap={"ABCD"[q.a as number]}
          ex={q.ex}
          trong={v == null}
        />
      ) : null}
    </>
  );
}
function DoanNghe({
  M,
  g,
  loi,
  ten,
}: {
  M: MayNhieuPhan;
  g: string;
  loi: string;
  ten: string;
}) {
  const dang = M.dangNghe === g;
  if (M.daNop)
    return (
      <NgheLai g={g} dang={dang} ten={ten} phat={M.phat}>
        {loi}
      </NgheLai>
    );
  const { nua, con } = M.conNghe(g);
  return (
    <ONghe
      ma={g}
      dang={dang}
      khoa={con <= 0 && !dang}
      nhan={"Nghe " + ten}
      ten={ten}
      bam={() => M.phat(g)}
    >
      {dang
        ? "Đang phát…"
        : nua
          ? A.uiTx("tsCut")
          : con > 0
            ? `Bấm để nghe. Còn ${con}/${M.luotNghe} lượt nghe.`
            : `Đã nghe đủ ${M.luotNghe} lượt.`}
    </ONghe>
  );
}
const TheNghe = ({ M, P }: { M: MayNhieuPhan; P: PhanDe }) => (
  <div className="card pad">
    <DoanNghe M={M} g={P.g} loi={A.qt.scriptOf(P)} ten={P.title} />
  </div>
);
/* Bài đọc bên trái, câu hỏi bên phải; điện thoại hiện một trong hai */
function HaiCot({ M, si, P, children }: PP & { children: React.ReactNode }) {
  const K = khoaDoc(M, si);
  return (
    <div className="exam p-0" {...khungDoc(K)}>
      <Html
        h={A.rl.tabs(
          K,
          M.soLam(si, P.items),
          P.items.reduce((t, q) => t + soY(q), 0),
        )}
      />
      <div className="dinh-tren rl-col-p">
        <Html
          h={A.rl.passage({ key: K, title: P.head, paras: P.text as string[] })}
        />
      </div>
      <div className="stack rl-col-q">{children}</div>
    </div>
  );
}

/* ---------- Dạng câu của qt.js ---------- */
/* Đang thi không hiện gì về đúng sai; xem lại thì đáp án hiện ngay trong câu */
function TheQT({ M, si, q }: PQ) {
  const done = M.daNop,
    Q = q.Q!,
    v = M.tra(si, q) || A.qt.fresh(Q),
    tu = q.kind === "sf" /* dạng tự chấm: không số câu, không điểm */,
    ten = A.qt.name(Q.kind!),
    de = Q.p || Q.instr || "",
    ma = si + ":" + q.n,
    n = soCau(q);
  return (
    <article
      className={"card eq" + A.rl.cur(khoaDoc(M, si), q.n)}
      {...theCau(q.n)}
    >
      {/* Bài Viết APTIS: đề nằm ở đầu phần và trên từng ô, không ghi thêm tên dạng câu */}
      <div className="eq-h" hidden={Q.kind === "mw" && !de}>
        <h4>{tu ? de || ten : `${n}.${de ? " " + de : ""}`}</h4>
        {tu ? null : (
          <div className="rl-acts">
            {done ? (
              <Html
                h={A.askCtx(
                  {
                    where: `Thi thử · ${M.T.title} · ${TEN[M.SX[si].k]} câu ${n}`,
                    part: M.SX[si].k,
                    q: de || ten,
                    mine: M.daLam(si, q) ? A.qt.userText(Q, v) : "Bỏ trống",
                    right: A.qt.answerText(Q),
                  },
                  "sm",
                )}
              />
            ) : (
              <NutDanhDau
                ma={ma}
                bat={!!M.D.fl[ma]}
                bam={() => M.danhDau(ma)}
              />
            )}
          </div>
        )}
      </div>
      {q.audio ? (
        <DoanNghe
          M={M}
          g={q.g!}
          loi={A.qt.scriptOf(q)}
          ten={tu ? ten : "Câu " + n}
        />
      ) : null}
      {Q.ctx ? <div className="sent ctx">{Q.ctx}</div> : null}
      {Q.s && !A.qt.ownsS(Q.kind!) ? <div className="sent">{Q.s}</div> : null}
      {Q.img ? (
        <div className="pic pic-img">
          <img src={A.tep(Q.img)} alt="" loading="lazy" />
        </div>
      ) : null}
      {/* n0: số thứ tự từng ý theo đề */}
      <KhungCau
        data-mq={q.n}
        lan={0}
        h={A.qt.body(Q, v, {
          checked: done,
          exam: !done,
          qi: "",
          n0: tu ? 0 : +q.n - 1,
        })}
      />
      {done && !tu ? <KetQuaQT M={M} si={si} q={q} /> : null}
      {done && tu ? <CauMau chu={Q.sample} /> : null}
    </article>
  );
}
function KetQuaQT({ M, si, q }: PQ) {
  const Q = q.Q!,
    g = M.duoc(si, q),
    w = soY(q),
    du = g === w,
    x = A.qt.EXT[Q.kind!];
  return (
    <div className={`fb ${du ? "ok" : g ? "some" : "no"} qx`}>
      <div className="fbs-res">
        <Icon ve={du ? "check" : g ? "info" : "x"} s={18} />{" "}
        {du ? (
          <span>{"Chính xác" + (w > 1 ? `, đúng cả ${w} ý` : "")}</span>
        ) : M.daLam(si, q) ? (
          <Html h={A.qt.noText(Q, M.tra(si, q))} />
        ) : x && x.partial ? (
          <span>{"Bỏ trống. " + A.uiTx("qxFix")}</span>
        ) : (
          <span>
            {"Bỏ trống. Đáp án đúng: "}
            <b>{A.qt.answerText(Q)}</b>
          </span>
        )}
      </div>
      {Q.ex ? (
        <div className="qx-say">
          <Be mood={du ? "ok" : "think"} s={36} />
          <p>
            <Html h={A.buddyName()} />
            {": " + Q.ex}
          </p>
        </div>
      ) : null}
    </div>
  );
}

/* ---------- Từng loại phần ---------- */
/* Điền một từ vào đoạn văn: chỗ trống trong bài hiện đáp án đang chọn */
function DienDoan({ M, si, P }: PP) {
  return (
    <>
      <div className="card pad passage a2-pass" tabIndex={0}>
        <p>
          {String(P.text)
            .split(/(\(\d+\) ___)/)
            .map((t, i) => {
              const m = i % 2 ? P.items[parseInt(t.slice(1)) - 1] : null;
              if (!m) return t;
              const v = M.tra(si, m);
              return (
                <mark key={i} className={"a2-gap" + (v != null ? " on" : "")}>
                  {`(${m.n}) ${v != null ? m.opts![v as number] : "______"}`}
                </mark>
              );
            })}
        </p>
      </div>
      {P.items.map((q) => (
        <article
          key={q.n}
          className={
            "card eq a2-q px-4 py-3 [&_h4]:text-15" +
            A.rl.cur(khoaDoc(M, si), q.n)
          }
          {...theCau(q.n)}
        >
          <DauCau M={M} si={si} q={q} />
          <ChonABCD M={M} si={si} q={q} />
        </article>
      ))}
    </>
  );
}
/* Ghép câu với bảng thông báo A, B, C... */
function GhepThongBao({ M, si, P }: PP) {
  const N = P.notices!;
  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2.5">
        {N.map((x) => (
          <div
            key={x[0]}
            className="a2-notice flex gap-2.5 items-start px-3.5 py-3 border-[1.5px] border-line2 rounded-12 bg-card"
          >
            <b>{x[0]}</b>
            <span>{x[1]}</span>
          </div>
        ))}
      </div>
      {P.items.map((q) => {
        const v = M.tra(si, q);
        return (
          <article
            key={q.n}
            className={
              "card eq a2-q px-4 py-3 [&_h4]:text-15" +
              A.rl.cur(khoaDoc(M, si), q.n)
            }
            {...theCau(q.n)}
          >
            <DauCau M={M} si={si} q={q} chu={q.q} />
            <div className="a2-letters flex gap-1.5 flex-wrap">
              {N.map(([l]) => (
                <button
                  key={l}
                  className={
                    M.daNop
                      ? l === q.a
                        ? "good"
                        : v === l
                          ? "bad"
                          : ""
                      : v === l
                        ? "sel"
                        : ""
                  }
                  data-m={`${q.n}:${l}`}
                  disabled={M.daNop}
                  onClick={() => M.chon(q, l)}
                >
                  {l}
                </button>
              ))}
            </div>
            {M.daNop ? (
              <LoiGiai
                dung={v === q.a}
                dap={q.a as string}
                ex={q.ex}
                trong={v == null}
              />
            ) : null}
          </article>
        );
      })}
    </>
  );
}
/* Điền vào ghi chú, mẫu đơn */
function DienMau({ M, si, P }: PP) {
  return (
    <div className="card pad flex flex-col gap-2.5">
      <div className="eyebrow">{P.formTitle || "Notes"}</div>
      {(P.given || []).map((g, i) => (
        <div key={"g" + i} className="a2-fill given">
          <label>{g[0]}</label>
          <span className="a2-in flex items-center gap-2 text-15">
            <i>{g[1]}</i>
          </span>
        </div>
      ))}
      {P.items.map((q) => {
        const v = (M.tra(si, q) || "") as string,
          ok = M.dung1(q, v);
        return (
          <div key={q.n} className="a2-fill" {...theCau(q.n)}>
            <label htmlFor={"f" + q.n}>
              <b>{q.n + "."}</b>
              {" " + q.label}
            </label>
            <span className="a2-in flex items-center gap-2 text-15">
              {q.pre ? <span>{q.pre}</span> : null}
              <input
                id={"f" + q.n}
                data-fill={q.n}
                value={v}
                autoComplete="off"
                spellCheck={false}
                disabled={M.daNop}
                className={M.daNop ? (ok ? "ok" : "no") : undefined}
                onChange={(e) => M.chon(q, e.target.value)}
              />
              {q.suf ? <span>{q.suf}</span> : null}
            </span>
            {M.daNop ? (
              <div className={"fb " + (ok ? "ok" : "no")}>
                {ok ? null : "Đáp án: "}
                {ok ? null : <b>{q.ans![0]}</b>}
                {(ok ? "" : ". ") + (q.ex || "")}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
function VietCau({ M, P }: PP) {
  return (
    <div className="card pad stack">
      {P.raw!.map((it, i) => (
        <div key={i} className="a2-build flex flex-col gap-1.5">
          <div className="cue">{`${i + 1}. ${it[0]}`}</div>
          <input
            data-wb={i}
            value={M.D.wb[i] || ""}
            placeholder="Viết câu hoàn chỉnh…"
            spellCheck={false}
            disabled={M.daNop}
            onChange={(e) => M.vietCau(i, e.target.value)}
          />
          {M.daNop ? <div className="fb ok">{"Câu mẫu: " + it[1]}</div> : null}
        </div>
      ))}
    </div>
  );
}
function VietBai({ M, si, P }: PP) {
  const wi = M.SX[si].parts.indexOf(P),
    t = M.D.wt[wi] || "",
    n = A.words(t);
  return (
    <div className="exam p-0 ex-write">
      <div className="stack">
        <div className="card pad">
          <p style={{ fontSize: 17, lineHeight: 1.6, whiteSpace: "pre-line" }}>
            {P.prompt}
          </p>
        </div>
        <textarea
          className="write"
          data-wt={wi}
          style={{ minHeight: 220 }}
          placeholder="Bắt đầu viết…"
          disabled={M.daNop}
          value={t}
          onChange={(e) => M.vietBai(wi, e.target.value)}
        />
        <span className={"wc" + (n >= P.min! ? " ok" : "")} id={"wc" + wi}>
          {`${n} / ${P.min} từ`}
        </span>
      </div>
      <div className="stack dinh-tren">
        <div className="card pad stack">
          <b>Tiêu chí</b>
          <ul className="mk-ul">
            {P.checks!.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
        {M.daNop ? <BaiMau ten="Bài mẫu" chu={P.sample} /> : null}
      </div>
    </div>
  );
}
function PhanNoi({ M, si, P }: PP) {
  const pi = M.SX[si].parts.indexOf(P);
  return P.raw!.map((x, i) => {
    const it = x as unknown as {
        q: string;
        prep?: number;
        lim: number;
        sample?: string;
        img?: string;
      },
      id = `${si}:${pi}:${i}`,
      on = M.spk && M.spk.id === id ? M.spk : null,
      cb = on && on.phase === "prep";
    return (
      <article
        key={i}
        className="card px-7 py-6 flex flex-col gap-4 max-600:p-4.5"
      >
        <div className="q-head flex justify-between items-center gap-3 flex-wrap">
          <span className="tag t-red">{`${P.title} · ${i + 1}`}</span>
          <span className="muted" style={{ fontSize: 14 }}>
            {`${it.prep ? "Chuẩn bị " + A.fmt(it.prep) : "Nói ngay, không có giờ chuẩn bị"} · Nói ${A.fmt(it.lim)}`}
          </span>
        </div>
        <div className="border border-line rounded-14 bg-soft2 p-7 flex flex-col gap-5 max-600:p-4">
          <div className="ask">
            <span className="bub">
              <Icon ve="chat" />
            </span>
            <span className="who">Giám khảo hỏi</span>
            <div className="say" style={{ whiteSpace: "pre-line" }}>
              {it.q}
            </div>
            <AnhDe src={it.img} />
          </div>
        </div>
        {M.daNop ? null : (
          <div className="rec">
            <button
              className={"btn btn-sm " + (on && !cb ? "b-dark" : "b-r")}
              data-spk={id}
              onClick={() => M.noi(id, it)}
            >
              <Icon ve="mic" />
              {" " + (cb ? "Bỏ qua chuẩn bị" : on ? "Dừng" : "Bắt đầu")}
            </button>
            <span className="hint">
              {cb
                ? "Đang chuẩn bị, ghi nhanh ý chính…"
                : on
                  ? "Đang tính giờ nói…"
                  : "Bấm để bắt đầu, nói to câu trả lời."}
            </span>
            <DongHo
              M={M}
              id={"spk-" + id.replace(/:/g, "-")}
              cls="clock"
              con={() =>
                M.spk && M.spk.id === id ? M.spk.time : it.prep || it.lim
              }
            />
          </div>
        )}
        {on ? null : <Html h={A.ghi.html(M.gk(id))} />}
        {M.daNop ? <CauMau chu={it.sample} /> : null}
      </article>
    );
  });
}
function RuotPhan(x: PP) {
  const { M, si, P } = x;
  if (P.type === "qt") {
    const L = P.list.map((q) => <TheQT key={q.n} M={M} si={si} q={q} />);
    return (
      <>
        {P.audio ? <TheNghe M={M} P={P} /> : null}
        {P.text && P.text.length ? <HaiCot {...x}>{L}</HaiCot> : L}
      </>
    );
  }
  if (P.type === "sets") return <BoCau {...x} />;
  if (P.type === "cloze") return <DienDoan {...x} />;
  if (P.type === "match") return <GhepThongBao {...x} />;
  if (P.type === "fill")
    return (
      <>
        {P.docs ? (
          <div className="a2-docs grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
            {P.docs.map((d, i) => (
              <div key={i} className="card pad">
                <b>{d.h}</b>
                <p>{d.body}</p>
              </div>
            ))}
          </div>
        ) : (
          <TheNghe M={M} P={P} />
        )}
        <DienMau {...x} />
      </>
    );
  if (P.type === "mcq" && P.text) {
    const K = khoaDoc(M, si);
    return (
      <HaiCot {...x}>
        {P.items.map((q) => {
          const hl = M.daNop
            ? A.rl.paras(P.text as string[], {
                para: q.para,
                q: q.q,
                ex: q.ex,
                ev: q.ev,
              })
            : null;
          return (
            <article
              key={q.n}
              className={"card eq" + A.rl.cur(K, q.n)}
              {...theCau(q.n, hl)}
            >
              <DauCau M={M} si={si} q={q} chu={q.q} hl={hl} />
              <ChonABCD M={M} si={si} q={q} />
            </article>
          );
        })}
      </HaiCot>
    );
  }
  if (P.type === "mcq" || P.type === "mcq1")
    return (
      <>
        {P.type === "mcq1" ? <TheNghe M={M} P={P} /> : null}
        {P.items.map((q) => (
          <article
            key={q.n}
            className={"card eq" + A.rl.cur(khoaDoc(M, si), q.n)}
            {...theCau(q.n)}
          >
            <DauCau M={M} si={si} q={q} chu={q.q} />
            {P.type === "mcq" && q.audio ? (
              <DoanNghe
                M={M}
                g={q.g!}
                loi={A.qt.scriptOf(q)}
                ten={"Đoạn " + q.n}
              />
            ) : null}
            <ChonABCD M={M} si={si} q={q} />
          </article>
        ))}
      </>
    );
  if (P.type === "build") return <VietCau {...x} />;
  if (P.type === "write") return <VietBai {...x} />;
  if (P.type === "speak") return <PhanNoi {...x} />;
  return null;
}

/* ---------- Khung một kỹ năng ---------- */
const phanGhim = (M: MayNhieuPhan, si: number): PhanGhim[] =>
  M.SX[si].parts.map((P, i) => ({
    ma: i,
    ten: P.title,
    so: M.SX[si].qs
      .filter((q) => q.part === i)
      .map((q) => ({
        n: soCau(q),
        q: q.n,
        bam: { "data-go": String(i), "data-gon": String(q.n) },
        id: "nq" + q.n,
        lam: M.daLam(si, q),
        y: soY(q),
        dung: M.daNop ? M.duoc(si, q) : undefined,
        co: !M.daNop && !!M.D.fl[si + ":" + q.n],
      })),
  }));
function DaLam({ M, si }: P1) {
  useNhip(M, "go");
  const S = M.SX[si];
  return (
    <span className="muted">
      {S.qs.length
        ? `Đã làm ${M.soLam(si)}/${M.tong(si)} câu`
        : S.k === "speaking"
          ? "Phần Nói tự luyện theo đồng hồ, câu mẫu hiện sau khi nộp"
          : "Phần Viết tự chấm theo tiêu chí và bài mẫu"}
    </span>
  );
}
function MotPhan({ M, si }: P1) {
  const S = M.SX[si],
    t = dongTab(M, si),
    P = S.parts[t],
    sau = S.parts[t + 1];
  return (
    <div
      className="stack a2-sec max-w-[1100px] mx-auto my-0 w-full px-[clamp(16px,calc(3vw_*_var(--vf,1)),32px)] pt-5 pb-24"
      {...khungDoc(khoaDoc(M, si))}
    >
      <ThanhGhim
        M={M}
        khoa={khoaDoc(M, si)}
        phan={() => phanGhim(M, si)}
        nay={t}
        mo={(i) => M.moTab(i)}
      />
      <div className="card pad text-15 leading-[1.5]">
        <b>{P.title}</b>
        {" · " + (P.note || "")}
      </div>
      <RuotPhan M={M} si={si} P={P} />
      {M.daNop ? null : (
        <div className="mk-foot flex gap-2.5 items-center justify-end flex-wrap px-0 py-1.5">
          <DaLam M={M} si={si} />
          <button
            className={"btn " + (sau ? "b-q" : "b-r")}
            data-act="submitsec"
            onClick={M.nopPhan}
          >
            {"Nộp bài " + TEN[S.k]}
          </button>
          {sau ? (
            <button
              className="btn b-r"
              data-act="nexttab"
              onClick={() => M.moTab(t + 1)}
            >
              {sau.title + " ›"}
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
/* Phần sai nhiều nhất (chỉ tính câu đã làm) */
function saiNhieu(M: MayNhieuPhan) {
  const g: Record<string, number> = {};
  M.coCau.forEach((si) =>
    M.SX[si].qs.forEach((q) => {
      const mat = M.daLam(si, q) - M.duoc(si, q),
        k = TEN[M.SX[si].k] + " " + M.SX[si].parts[q.part].title;
      if (mat > 0) g[k] = (g[k] || 0) + mat;
    }),
  );
  const k = Object.keys(g).sort((x, y) => g[y] - g[x])[0];
  return k && g[k] > 1 ? k : "";
}
function KetQua({ M }: { M: MayNhieuPhan }) {
  const { SX, D, T } = M,
    { ok, all, lam } = M.caDe(),
    rv = Math.min(D.rev || 0, SX.length - 1),
    tuCham = SX.filter((x) => !x.qs.length)
      .map((x) => TEN[x.k])
      .join(" và "),
    /* Điểm ước lượng của đề TOEIC */
    est = A.mockSets.score(T, (k) => {
      const i = SX.findIndex((x) => x.k === k);
      return i < 0 ? null : [M.diem(i), M.tong(i)];
    });
  return (
    <div className="stack mk-res">
      <section className="card pad score rl-score">
        <div>
          <div className="eyebrow">{"Kết quả thi thử " + M.nhanDe}</div>
          <div className="big">
            {ok}
            <small style={{ fontSize: 20, color: "var(--mute)" }}>
              {"/" + all}
            </small>
          </div>
          <p className="muted">
            {`Đúng ${all ? Math.round((ok / all) * 100) : 0}% phần ${M.tenCham()}.` +
              (tuCham ? ` Phần ${tuCham} tự đối chiếu với bài mẫu.` : "")}
          </p>
          <Html
            h={A.rl.say({
              right: ok,
              total: all,
              skip: all - lam,
              where: saiNhieu(M),
            })}
          />
        </div>
        <div className="chips" style={{ marginLeft: "auto" }}>
          <button className="btn b-o" data-act="again" onClick={M.lamLai}>
            Thi lại
          </button>
          <a className="btn b-r" href={A.url.khoThi(A.examOf(T))}>
            Đề khác
          </a>
        </div>
      </section>
      {est ? (
        <div className="ts-score flex flex-col gap-0.5 px-4.5 py-4 rounded-16 bg-soft [&_small]:text-14 [&_small]:text-mute [&_b]:text-34 [&_b]:leading-[1.2] [&_p]:text-14 [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-0">
          <small>{A.uiTx("tsEst")}</small>
          <b>{`${est.lo} – ${est.hi}`}</b>
          <span>{A.uiTx("tsEstLR", { nghe: est.l, doc: est.r })}</span>
          <p className="muted">{A.uiTx("tsEstNote")}</p>
        </div>
      ) : null}
      <Html h={A.clk.note(A.clk.sum(D.clk))} />
      <div className="mk-scores grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3">
        {SX.map((x, si) => (
          <ODiem
            key={si}
            k={x.k}
            so={
              x.qs.length
                ? `${M.diem(si)}/${M.tong(si)}`
                : x.parts.length + " phần"
            }
          >
            <small>
              {x.qs.length
                ? "câu đúng"
                : x.k === "speaking"
                  ? "xem câu mẫu bên dưới"
                  : "xem bài mẫu bên dưới"}
            </small>
          </ODiem>
        ))}
      </div>
      {tuCham ? (
        <>
          <div className="mk-note-row flex items-center gap-3 flex-wrap px-3.5 py-3 rounded-14 bg-card border border-line">
            <p className="muted mk-note text-13">
              {`Phần ${tuCham} hãy tự đối chiếu với bài mẫu, hoặc học 1 kèm 1 để có người chấm và chữa.`}
            </p>
            <Html
              h={
                A.k1ThuO("bai-noi", A.examOf(T), A.targetField(A.examOf(T)).val)
                  ? ""
                  : A.k1Nut("cham-chua", A.uiTx("k1ChamBtn"))
              }
            />
          </div>
          <Html
            h={A.k1ThuO("bai-noi", A.examOf(T), A.targetField(A.examOf(T)).val)}
          />
        </>
      ) : null}
      <VaoSoSai
        id={T.id}
        chu="Ôn lại các câu làm sai của đề này, làm lại ngay trong sổ."
      />
      <HangTab
        kieu="rev"
        nay={rv}
        mo={(i) => M.xemLai(i)}
        ds={SX.map((x, i) => ({ ma: i, ten: "Xem lại " + TEN[x.k] }))}
      />
      <MotPhan key={`${rv}-${D.tab}`} M={M} si={rv} />
    </div>
  );
}
export function ThiNhieuPhan({ M }: { M: MayNhieuPhan }) {
  const { D, T, SX } = M,
    s = D.sec,
    S = SX[s];
  return (
    <div className="lesson mock" {...useMay(M)}>
      <ThanhThi
        M={M}
        T={T}
        tren={"Thi thử · " + M.nhanDe}
        ten={SX.map((x) => TEN[x.k])}
        nay={s}
        cachLam={
          S && A.examHowOf ? A.examHowOf(S.k, S.parts[dongTab(M, s)]) : ""
        }
        con={() => D.left[s]}
      />
      {s === -1 ? (
        <TruocThi
          T={T}
          nhan={M.nhanDe}
          phu={
            `Dạng đề ${M.nhanDe}: ${SX.map((x) => TEN[x.k]).join(" → ")}.` +
            (T.theme ? ` Chủ đề: ${T.theme}.` : "")
          }
          phan={SX.map((x, i) => ({
            k: x.k,
            chu: `${x.mins} phút · ${x.qs.length ? M.tong(i) + " câu" : x.parts.length + " phần"}`,
          }))}
          luuY={[
            ...SX.filter((x) => x.thieu).map((x) =>
              A.uiTx("mkThieu", { kynang: TEN[x.k], phan: x.thieu! }),
            ),
            `Mỗi bài nghe được nghe ${M.luotNghe} lần.`,
            ...(SX.some((x) => x.parts.some((P) => P.type === "fill"))
              ? ["Câu điền từ: viết không quá 3 từ và/hoặc một con số."]
              : []),
            ...(SX.some((x) => x.k === "speaking")
              ? [
                  "Phần Nói: đọc câu hỏi, bấm Bắt đầu rồi nói to theo đồng hồ; câu mẫu hiện sau khi nộp.",
                ]
              : []),
            "Phần đã nộp thì không quay lại được. Khi hết giờ, bài được tự nộp.",
            "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.",
            "Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé.",
          ]}
          batDau={M.batDau}
        />
      ) : M.daNop ? (
        <KetQua M={M} />
      ) : (
        <MotPhan key={`${s}-${D.tab}`} M={M} si={s} />
      )}
    </div>
  );
}
