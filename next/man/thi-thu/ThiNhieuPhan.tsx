import { A, chu, type CauPhan, type PhanDe } from "../nen/app";
import { Be, Icon } from "../nen/chung";
import { Html } from "../nen/html";
import {
  AnhDe,
  BaiMau,
  CacVe,
  CauMau,
  NutDanhDau,
  PhuongAn,
  khungDoc,
  theCau,
} from "../nen/lam-bai";
import {
  BangNghe,
  BangNoi,
  ChanDe,
  CotThi,
  KhungDe,
  OViet,
  type DoanNgheDe,
} from "../nen/khung-de";
import { KhungCau, useMay, useNhip } from "../nen/may";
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
/* Lời thoại, nghe lại: chỉ có sau khi nộp. Đang thi thì đoạn nghe nằm ở bảng nghe bên trái (BangNghe) */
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
  if (!M.daNop) return null;
  return (
    <NgheLai g={g} dang={M.dangNghe === g} ten={ten} phat={M.phat}>
      {loi}
    </NgheLai>
  );
}
const TheNghe = ({ M, P }: { M: MayNhieuPhan; P: PhanDe }) =>
  M.daNop ? (
    <article className="card eq">
      <DoanNghe M={M} g={P.g} loi={A.qt.scriptOf(P)} ten={P.title} />
    </article>
  ) : null;
/* Các đoạn nghe của phần, cho bảng nghe bên trái: một đoạn chung cả phần, không thì mỗi câu một đoạn */
function doanCua(P: PhanDe): DoanNgheDe[] {
  if (P.type === "sets") return []; /* TOEIC: đoạn nghe nằm trong từng bộ câu */
  if (P.audio || P.type === "mcq1" || (P.type === "fill" && !P.docs))
    return [
      {
        g: P.g,
        ten: P.title,
        nhan: "Nghe " + P.title,
        cau: P.items.map((q) => q.n),
      },
    ];
  return (P.type === "qt" ? P.list : P.items).flatMap((q) => {
    if (!q.audio || !q.g) return [];
    const ten = q.kind === "sf" ? A.qt.name(q.Q!.kind!) : "Câu " + soCau(q);
    return [{ g: q.g, ten, nhan: "Nghe " + ten, cau: [q.n] }];
  });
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
function DoanTrong({ M, si, P }: PP) {
  return (
    <div className="kd-trai kd-bai rl-col-p">
      <div className="passage a2-pass" tabIndex={0}>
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
    </div>
  );
}
function DienDoan({ M, si, P }: PP) {
  return (
    <>
      {P.items.map((q) => (
        <article
          key={q.n}
          className={
            "card eq a2-q a2-1h px-4 py-3 [&_h4]:text-15" +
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
function DeViet({ M, P }: PP) {
  return (
    <section className="kd-trai kd-de rl-col-p">
      <p className="de">{P.prompt}</p>
      <div className="flex flex-col gap-1.5">
        <b className="text-15 font-semibold">Tiêu chí</b>
        <ul className="mk-ul">
          {P.checks!.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
      {M.daNop ? <BaiMau ten="Bài mẫu" chu={P.sample} /> : null}
    </section>
  );
}
function VietBai({ M, si, P }: PP) {
  const wi = M.SX[si].parts.indexOf(P),
    t = M.D.wt[wi] || "";
  return (
    <OViet n={A.words(t)} min={P.min!} id={"wc" + wi}>
      <textarea
        className="write"
        data-wt={wi}
        aria-label="Bài viết"
        placeholder="Bắt đầu viết…"
        disabled={M.daNop}
        value={t}
        onChange={(e) => M.vietBai(wi, e.target.value)}
      />
    </OViet>
  );
}
/* Mỗi lượt nói một hàng: đề bên trái, đồng hồ và nút thu bên phải */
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
      cb = on && on.phase === "prep",
      ghi = on ? "" : A.ghi.html(M.gk(id)),
      phai = !M.daNop || !!ghi;
    return (
      <div key={i} className={"kd-hai kd-luot" + (phai ? "" : " mot")}>
        <section className="kd-trai kd-de noi">
          <div className="flex items-center gap-3">
            <Be mood="happy" s={60} />
            <div className="min-w-0">
              <b className="block text-15 font-semibold leading-[1.3]">
                {P.raw!.length > 1 ? `Câu ${i + 1}` : "Giám khảo hỏi"}
              </b>
              <CacVe ve={[it.prep ? "Chuẩn bị " + A.fmt(it.prep) : "Nói ngay, không có giờ chuẩn bị", "Nói " + A.fmt(it.lim)]} />
            </div>
          </div>
          <h2 className="say m-0 text-19 font-semibold leading-[1.45] whitespace-pre-line">
            {it.q}
          </h2>
          <AnhDe src={it.img} />
          {M.daNop ? <CauMau chu={it.sample} /> : null}
        </section>
        {phai ? (
          <div className="kd-phai">
            {M.daNop ? null : (
              <BangNoi
                M={M}
                id={"spk-" + id.replace(/:/g, "-")}
                con={() =>
                  M.spk && M.spk.id === id ? M.spk.time : it.prep || it.lim
                }
                tong={on ? (cb ? it.prep! : it.lim) : it.prep || it.lim}
                pha={on ? (cb ? "chuan-bi" : "noi") : "cho"}
                nut={cb ? "Bỏ qua chuẩn bị" : on ? "Dừng" : it.prep ? "Bắt đầu chuẩn bị" : "Bắt đầu nói"}
                nhac={
                  cb
                    ? "Đang chuẩn bị, ghi nhanh ý chính…"
                    : on
                      ? "Đang tính giờ nói…"
                      : "Bấm để bắt đầu, nói to câu trả lời."
                }
                bam={() => M.noi(id, it)}
                ma={{ "data-spk": id }}
              >
                <Html h={ghi} />
              </BangNoi>
            )}
            {M.daNop ? <Html h={ghi} /> : null}
          </div>
        ) : null}
      </div>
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
        {L}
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
      <>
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
      </>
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
  return null;
}

/* ---------- Khung một kỹ năng ---------- */
const tienViet = (M: MayNhieuPhan, i: number, P: PhanDe) => {
  const n = A.words(M.D.wt[i] || "");
  return { lam: n, tong: P.min!, chu: `${n}/${P.min} từ` };
};
const phanGhim = (M: MayNhieuPhan, si: number): PhanGhim[] =>
  M.SX[si].parts.map((P, i) => ({
    ma: i,
    ten: P.title,
    dai: P.title,
    tien: P.type === "write" ? tienViet(M, i, P) : undefined,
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
    <span>
      {S.qs.length
        ? `Đã làm ${M.soLam(si)}/${M.tong(si)} câu`
        : S.k === "speaking"
          ? "Phần Nói tự luyện theo đồng hồ, câu mẫu hiện sau khi nộp"
          : "Phần Viết tự chấm theo tiêu chí và bài mẫu"}
    </span>
  );
}
const phutCau = (M: MayNhieuPhan, x: MayNhieuPhan["SX"][number], i: number) =>
  `${x.mins} phút · ${x.qs.length ? M.tong(i) + " câu" : x.parts.length + " phần"}`;
function MotPhan({ M, si }: P1) {
  const S = M.SX[si],
    t = dongTab(M, si),
    P = S.parts[t],
    sau = S.parts[t + 1],
    K = khoaDoc(M, si),
    doc =
      (P.type === "qt" || P.type === "mcq") &&
      Array.isArray(P.text) &&
      P.text.length
        ? P.text
        : null,
    trong = P.type === "cloze",
    viet = P.type === "write",
    nghe = M.daNop || doc ? [] : doanCua(P),
    haiMat = !!doc || trong || viet,
    n = P.items.reduce((x, q) => x + soY(q), 0);
  if (viet && !M.daNop) A.rl.start(K, M.D.wt[t] ? "q" : "p");
  return (
    <KhungDe
      goc={khungDoc(K)}
      kieu={nghe.length ? "nghe" : P.type === "sets" || viet ? "tu-do" : undefined}
      dau={P.note || undefined}
      ben={
        M.daNop ? undefined : (
          <CotThi
            M={M}
            phu={`${M.SX.length} kỹ năng, ${M.SX.reduce((x, y) => x + y.mins, 0)} phút`}
            ds={M.SX.map((x, i) => ({
              k: x.k,
              ten: TEN[x.k],
              phu: phutCau(M, x, i),
            }))}
            nay={si}
            phan={() => phanGhim(M, si)}
            tab={t}
            mo={(i) => M.moTab(i)}
          />
        )
      }
      thanh={
        <ThanhGhim
          M={M}
          khoa={K}
          phan={() => phanGhim(M, si)}
          nay={t}
          mo={(i) => M.moTab(i)}
          dau={{ k: S.k, nhan: TEN[S.k], ten: P.title, phu: n ? n + " câu" : undefined }}
        />
      }
      tab={
        haiMat ? (
          <Html
            h={
              viet
                ? A.rl.tabs(K, 0, 0, chu("mkDeBai", "Đề bài"), chu("mkBaiViet", "Bài viết"))
                : A.rl.tabs(K, M.soLam(si, P.items), n)
            }
          />
        ) : undefined
      }
      trai={
        doc ? (
          <div className="kd-trai kd-bai dinh-tren rl-col-p">
            <Html h={A.rl.passage({ key: K, title: P.head, paras: doc })} />
          </div>
        ) : trong ? (
          <DoanTrong M={M} si={si} P={P} />
        ) : viet ? (
          <DeViet M={M} si={si} P={P} />
        ) : nghe.length ? (
          <BangNghe
            ds={nghe}
            dang={M.dangNghe}
            xem={(g0) => {
              const g = String(g0),
                dang = M.dangNghe === g,
                { nua, con } = M.conNghe(g);
              return {
                khoa: con <= 0 && !dang,
                xong: con <= 0,
                chu: dang
                  ? chu("mkNgheDang", "Đang phát, bạn nghe kỹ nhé")
                  : nua
                    ? A.uiTx("tsCut")
                    : con > 0
                      ? `Bấm để nghe. Còn ${con}/${M.luotNghe} lượt nghe.`
                      : `Đã nghe đủ ${M.luotNghe} lượt.`,
              };
            }}
            bam={(g) => M.phat(String(g))}
          />
        ) : undefined
      }
      ruot={P.type === "speak" ? <PhanNoi M={M} si={si} P={P} /> : undefined}
      chan={
        M.daNop ? undefined : (
          <ChanDe
            lui={t ? () => M.moTab(t - 1) : null}
            chu={<DaLam M={M} si={si} />}
          >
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
                {chu("mkTiep", "Phần tiếp ›")}
              </button>
            ) : null}
          </ChanDe>
        )
      }
    >
      <RuotPhan M={M} si={si} P={P} />
    </KhungDe>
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
      <div className="mk-scores grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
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
            {`Phần ${tuCham} hãy tự đối chiếu với bài mẫu, hoặc học theo buổi với Mentor, Giáo viên để có người chấm và chữa.`}
          </p>
          <Html h={A.k1ThuO('bai-noi', A.examOf(T)) ? '' : A.k1Nut('cham-chua', A.uiTx('k1ChamBtn'))} />
        </div>
        <Html h={A.k1ThuO('bai-noi', A.examOf(T))} />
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
        tong={S ? S.mins * 60 : 0}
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
            chu: phutCau(M, x, i),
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
