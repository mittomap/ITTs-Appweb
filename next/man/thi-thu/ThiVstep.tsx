import { A, chu, type CauThi } from "../nen/app";
import { Html } from "../nen/html";
import {
  BaiMau,
  DeNoi,
  NutDanhDau,
  ONghe,
  PhuongAn,
  ThanhNoi,
  cot,
  khungDoc,
  theCau,
} from "../nen/lam-bai";
import { useMay } from "../nen/may";
import { ThanhGhim, type PhanGhim } from "../nen/thanh-ghim";
import {
  HangTab,
  LoiGiai,
  NgheLai,
  ODiem,
  ThanhThi,
  TruocThi,
  VaoSoSai,
} from "./chung";
import type { MayVstep, XemLai } from "./mayVstep";

/* Thi thử VSTEP bậc 3-5: đủ 4 kỹ năng, rồi màn kết quả và xem lại từng phần */
type P = { M: MayVstep };
const t = A.uiTx;
const coSo = (v: number) => v.toFixed(1).replace(".", ",");

/* Tiêu đề, phương án, lời giải của một câu Nghe (L), Đọc (R) */
function MotCau({
  M,
  q,
  i,
  k,
  hl = null,
}: P & { q: CauThi; i: number; k: "L" | "R"; hl?: number[] | null }) {
  const { D, T, daNop } = M,
    v = (k === "L" ? D.pL : D.pR)[i],
    ma = k + i;
  return (
    <>
      <div className="eq-h">
        <h4>{`${i + 1}. ${q.q}`}</h4>
        <div className="rl-acts">
          {daNop ? (
            /* Hỏi Mentor câu này chỉ có ở màn xem lại sau khi nộp (đang thi thì không, như phòng thi thật) */
            <Html
              h={
                A.rl.chip(hl) +
                A.askCtx(
                  {
                    where: `Thi thử · ${T.title} · ${k === "L" ? "Nghe" : "Đọc"} câu ${i + 1}`,
                    part: k === "L" ? "listen" : "reading",
                    q: q.q || "",
                    mine: v == null ? "Chưa làm" : A.optTxt(q.opts, v),
                    right: A.optTxt(q.opts, q.a),
                    opts: q.opts,
                  },
                  "sm",
                )
              }
            />
          ) : (
            <NutDanhDau ma={ma} bat={!!D.fl[ma]} bam={() => M.danhDau(ma)} />
          )}
        </div>
      </div>
      {k === "L" && q.part === 1 ? (
        <DoanNghe M={M} g={q.g!} ten={"Đoạn " + (i + 1)} />
      ) : null}
      <PhuongAn
        opts={q.opts}
        chon={v}
        dung={daNop ? q.a : undefined}
        khoa={(o) => ({ ["data-" + k.toLowerCase()]: `${i}:${o}` })}
        bam={(o) => M.chon(k, i, o)}
      />
      {daNop ? (
        <LoiGiai
          dung={v === q.a}
          dap={"ABCD"[q.a]}
          ex={q.ex}
          trong={v == null}
        />
      ) : null}
    </>
  );
}
function DoanNghe({ M, g, ten }: P & { g: string; ten: string }) {
  const dang = M.dangNghe === g,
    da = !!M.D.played[g],
    phat = (x: string) => M.phat(x);
  if (M.daNop) {
    const loi = M.thoai(g),
      cau = loi ? "" : (M.LI.find((q) => q.g === g) || {}).ev,
      dau = M.LI.map((q, i) =>
        q.g === g ? { n: i, text: A.rl.evText(loi, q.ex, q.ev) } : null,
      ).filter((x) => x && x.text);
    return (
      <NgheLai
        g={g}
        dang={dang}
        ten={ten}
        mo
        phat={phat}
        chuMo={cau ? A.uiTx("mkEv") : undefined}
      >
        {cau ? <p>{cau}</p> : <Html h={A.markIn(loi, dau)} />}
      </NgheLai>
    );
  }
  return (
    <ONghe
      ma={g}
      dang={dang}
      khoa={da && !dang}
      nhan={"Nghe " + ten}
      ten={ten}
      bam={() => phat(g)}
    >
      {dang
        ? "Đang phát…"
        : da
          ? "Bạn đã nghe đoạn này. Khi thi, mỗi đoạn chỉ phát một lần."
          : "Bấm để nghe. Đoạn này chỉ phát một lần."}
    </ONghe>
  );
}
/* Các phần của bài Nghe, Đọc và số câu của từng phần. phan: câu thuộc phần thứ mấy (từ 0) */
function phanGhim(
  M: MayVstep,
  k: "L" | "R",
  ten: string[],
  phan: (q: CauThi) => number,
): PhanGhim[] {
  const { D, daNop } = M,
    p = k === "L" ? D.pL : D.pR,
    L = k === "L" ? M.LI : M.RI;
  return ten.map((t, ma) => ({
    ma,
    ten: t,
    so: L.flatMap((q, i) =>
      phan(q) === ma
        ? {
            n: i + 1,
            q: i,
            bam: { [`data-${k.toLowerCase()}go`]: String(i) },
            lam: p[i] != null ? 1 : 0,
            dung: daNop ? (p[i] === q.a ? 1 : 0) : undefined,
            co: !daNop && !!D.fl[k + i],
          }
        : [],
    ),
  }));
}
function Chan({
  M,
  ten,
  k,
  con,
}: P & { ten: string; k: "L" | "R"; con: boolean }) {
  if (M.daNop) return null;
  return (
    <div className="mk-foot flex gap-2.5 items-center justify-end flex-wrap px-0 py-1.5">
      <span className="muted">{`Đã làm ${Object.keys(k === "L" ? M.D.pL : M.D.pR).length}/${(k === "L" ? M.LI : M.RI).length} câu`}</span>
      <button
        className={"btn " + (con ? "b-q" : "b-r")}
        data-act="submitsec"
        onClick={M.nopPhan}
      >
        {"Nộp bài " + ten}
      </button>
      {con ? (
        <button
          className="btn b-r"
          data-act="nexttab"
          onClick={() => M.moTab((M.D.tab || 0) + 1)}
        >
          Phần tiếp ›
        </button>
      ) : null}
    </div>
  );
}
function Nghe({ M }: P) {
  const { LI, KL, T } = M,
    o = M.D.tab || 0,
    so = o + 1;
  return (
    <div className="exam" style={cot(860)} {...khungDoc(KL)}>
      <div className="stack">
        <ThanhGhim
          M={M}
          khoa={`${KL}:${o}`}
          phan={() =>
            phanGhim(
              M,
              "L",
              [
                "Part 1 · Thông báo ngắn",
                "Part 2 · Hội thoại",
                "Part 3 · Bài nói",
              ],
              (q) => q.part! - 1,
            )
          }
          nay={o}
          mo={(i) => M.moTab(i)}
        />
        {so === 1
          ? LI.map((q, i) =>
              q.part === 1 ? (
                <article
                  key={i}
                  className={"card eq" + A.rl.cur(KL, i)}
                  {...theCau(i)}
                >
                  <MotCau M={M} q={q} i={i} k="L" />
                </article>
              ) : null,
            )
          : (so === 2 ? T.L!.p2 : T.L!.p3).map((c, ci) => {
              const g = `p${so}-${ci}`;
              return (
                <article key={g} className="card eq">
                  <div className="eyebrow">{c.title}</div>
                  <DoanNghe M={M} g={g} ten={c.title} />
                  {LI.map((q, i) =>
                    q.g === g ? (
                      <div
                        key={i}
                        className={"mk-sub" + A.rl.cur(KL, i)}
                        {...theCau(i)}
                      >
                        <MotCau M={M} q={q} i={i} k="L" />
                      </div>
                    ) : null,
                  )}
                </article>
              );
            })}
        <Chan M={M} ten="Nghe" k="L" con={o < 2} />
      </div>
    </div>
  );
}
function Doc({ M }: P) {
  const { RI, T, D, daNop } = M,
    p = D.tab || 0,
    Pg = T.R![p],
    /* Đang thi: không gợi ý đoạn (giống phòng thi). Xem lại sau khi nộp: bấm câu hỏi thì đoạn chứa đáp án sáng lên */
    K = `m:${T.id}:r${p}`;
  return (
    <div className="stack mk-read max-w-[1280px] mx-auto my-0 w-full px-[clamp(16px,calc(3vw_*_var(--vf,1)),32px)] pt-5 pb-24">
      <ThanhGhim
        M={M}
        khoa={K}
        phan={() =>
          phanGhim(
            M,
            "R",
            T.R!.map((x, i) => `Bài ${i + 1}`),
            (q) => q.pass!,
          )
        }
        nay={p}
        mo={(i) => M.moTab(i)}
      />
      <div className="exam" {...khungDoc(K)}>
        <Html
          h={A.rl.tabs(
            K,
            RI.filter((q, i) => q.pass === p && D.pR[i] != null).length,
            RI.filter((q) => q.pass === p).length,
          )}
        />
        <div className="dinh-tren rl-col-p">
          <Html h={A.rl.passage({ key: K, title: Pg.title, paras: Pg.text })} />
        </div>
        <div className="stack rl-col-q">
          {RI.map((q, i) => {
            if (q.pass !== p) return null;
            const hl = daNop
              ? A.rl.paras(Pg.text, {
                  para: q.para,
                  q: q.q,
                  ex: q.ex,
                  ev: q.ev,
                })
              : null;
            return (
              <article
                key={i}
                className={"card eq" + A.rl.cur(K, i)}
                id={"rq" + i}
                {...theCau(i, hl)}
              >
                <MotCau M={M} q={q} i={i} k="R" hl={hl} />
              </article>
            );
          })}
          <Chan M={M} ten="Đọc" k="R" con={p < T.R!.length - 1} />
        </div>
      </div>
    </div>
  );
}
function Viet({ M }: P) {
  const { D, T, daNop } = M,
    o = D.tab || 0,
    W = T.W![o],
    n = A.words(D.texts[o]);
  return (
    <div className="stack">
      <ThanhGhim
        M={M}
        khoa={"viet" + o}
        nay={o}
        mo={(i) => M.moTab(i)}
        phan={() =>
          T.W!.map((w, i) => ({
            ma: i,
            so: [],
            ten: (
              <>
                {`${w.task} · ${w.min}+ từ (`}
                <span data-wn={i}>{A.words(D.texts[i])}</span>
                {" từ)"}
              </>
            ),
          }))
        }
      />
      <div className="exam ex-write">
        <div className="stack">
          <div className="card pad stack">
            <div className="eyebrow">{`${W.task} · gợi ý ${W.mins} phút · chiếm ${o ? "2/3" : "1/3"} điểm Viết`}</div>
            <p
              style={{ fontSize: 17, lineHeight: 1.6, whiteSpace: "pre-line" }}
            >
              {W.prompt}
            </p>
          </div>
          <label htmlFor="essay" className="vh">
            Bài viết
          </label>
          <textarea
            id="essay"
            className="write"
            style={{ minHeight: 340 }}
            placeholder="Bắt đầu viết…"
            disabled={daNop}
            value={D.texts[o]}
            onChange={(e) => M.viet(e.target.value)}
          />
          <div className="row">
            <span className={"wc" + (n >= W.min ? " ok" : "")} id="wc">
              {`${n} / ${W.min} từ`}
            </span>
            {daNop ? null : (
              <span className="row" style={{ gap: 8 }}>
                {o === 0 ? (
                  <button
                    className="btn b-o"
                    data-act="nexttab"
                    onClick={() => M.moTab(1)}
                  >
                    Task 2 ›
                  </button>
                ) : null}
                <button
                  className="btn b-r"
                  data-act="submitsec"
                  onClick={M.nopPhan}
                >
                  Nộp bài Viết
                </button>
              </span>
            )}
          </div>
        </div>
        <div className="stack dinh-tren">
          <div className="card pad stack">
            <b>Tiêu chí chấm</b>
            <ul className="mk-ul">
              {W.checks.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          {daNop ? (
            <BaiMau chu={W.sample} />
          ) : (
            <div className="card pad muted" style={{ fontSize: 14 }}>
              Bài mẫu hiện sau khi nộp toàn bộ bài thi.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function Noi({ M }: P) {
  const { D, T } = M,
    s = T.S![D.st];
  return (
    <div className="exam" style={cot(820)}>
      <div
        className="card px-7 py-6 flex flex-col gap-4 max-600:p-4.5"
        key={D.st}
      >
        <div className="q-head flex justify-between items-center gap-3 flex-wrap">
          <span className="tag t-red">{s.part}</span>
          <span className="muted" style={{ fontSize: 14 }}>
            {`${s.prep ? "Chuẩn bị " + A.fmt(s.prep) : "Nói ngay, không có giờ chuẩn bị"} · Nói ${A.fmt(s.lim)}`}
          </span>
        </div>
        <DeNoi s={s} moRong />
        <ThanhNoi
          M={M}
          sp={() => M.sp}
          chuanBi={() => s.prep || 0}
          lim={s.lim}
        />
        {M.sp && M.sp.phase === "end" ? (
          <Html h={A.ghi.html(M.gk(D.st))} />
        ) : null}
        <div className="q-foot flex justify-between items-center gap-3 flex-wrap">
          <span />
          <span className="mid">{`${D.st + 1}/${T.S!.length}`}</span>
          <button className="btn b-r" data-act="snext" onClick={M.cauNoiSau}>
            {D.st === T.S!.length - 1 ? "Nộp bài thi" : "Tiếp →"}
          </button>
        </div>
      </div>
    </div>
  );
}
/* Nhận xét thời gian làm bài (timing.js) */
function nhanXetGio(M: MayVstep) {
  const { D, LI, RI, S, T } = M,
    han = (k: number) => S[k].mins * 60,
    dung = (k: number) => Math.min(han(k), Math.max(0, M.daDung(k)));
  return A.tm.mock({
    L: { S: A.tm.mcq(D.tm.L, LI, D.pL, han(0), dung(0), true) },
    R: {
      S: A.tm.mcq(D.tm.R, RI, D.pR, han(1), dung(1), false),
      pass: T.R!.map((p, i) => {
        const ids = RI.map((q, j) => j).filter((j) => RI[j].pass === i);
        return {
          t: D.tm.tab.R[i] || 0,
          n: ids.length,
          r: ids.filter((j) => D.pR[j] === RI[j].a).length,
        };
      }),
    },
    W: {
      used: dung(2),
      limit: han(2),
      tasks: T.W!.map((w, i) => ({
        t: D.tm.tab.W[i] || 0,
        w: A.words(D.texts[i]),
        min: w.min,
      })),
    },
  });
}
/* Phần sai nhiều nhất (chỉ tính câu đã làm) */
function saiNhieu(M: MayVstep) {
  const g: Record<string, number> = {},
    dem = (k: string) => (g[k] = (g[k] || 0) + 1);
  M.LI.forEach(
    (q, i) =>
      M.D.pL[i] != null && M.D.pL[i] !== q.a && dem("Nghe Part " + q.part),
  );
  M.RI.forEach(
    (q, i) =>
      M.D.pR[i] != null && M.D.pR[i] !== q.a && dem("Đọc bài " + (q.pass! + 1)),
  );
  const k = Object.keys(g).sort((x, y) => g[y] - g[x])[0];
  return k && g[k] > 1 ? k : "";
}
function TuCham({ M, k }: P & { k: "W" | "S" }) {
  const v = M.D.self[k];
  return (
    <select
      className="mt-1 px-2 py-1.5 rounded-8 border border-line2 text-14 bg-card text-ink"
      data-self={k}
      aria-label={"Tự chấm " + (k === "W" ? "Viết" : "Nói")}
      value={v == null ? "" : v}
      onChange={(e) => M.tuCham(k, e.target.value)}
    >
      <option value="">Tự chấm…</option>
      {Array.from({ length: 21 }, (_, i) => (
        <option key={i} value={i / 2}>
          {coSo(i / 2)}
        </option>
      ))}
    </select>
  );
}
function KetQua({ M }: P) {
  const { D, T, LI, RI } = M,
    all = M.diemTong(),
    muc = all == null ? "" : A.mockBand(all),
    rev = D.rev || "L",
    dL = M.dungL(),
    dR = M.dungR(),
    diem = (v?: number) => (v == null ? "—" : coSo(v));
  return (
    <div className="stack mk-res">
      <section className="card pad score rl-score">
        <div>
          <div className="eyebrow">Kết quả thi thử</div>
          <div className="big">
            {all == null ? "…" : coSo(all)}
            <small style={{ fontSize: 20, color: "var(--mute)" }}>/10</small>
          </div>
          <p className="muted">
            {all == null
              ? "Bạn tự chấm phần Viết và Nói để xem điểm tổng và trình độ ước tính nhé."
              : (/^Chưa/.test(muc) ? muc : "Ước tính " + muc) +
                ". Điểm tổng là trung bình 4 kỹ năng, làm tròn 0,5."}
          </p>
          <Html
            h={A.rl.say({
              right: dL + dR,
              total: LI.length + RI.length,
              skip: LI.length + RI.length - M.soLam(),
              where: saiNhieu(M),
            })}
          />
        </div>
        <div className="chips" style={{ marginLeft: "auto" }}>
          <button className="btn b-o" data-act="again" onClick={M.lamLai}>
            Thi lại
          </button>
          <a className="btn b-o" href={A.url.khoThi("VSTEP")}>
            Đề khác
          </a>
        </div>
      </section>
      <Html h={A.clk.note(A.clk.sum(D.clk))} />
      <div className="mk-scores grid grid-cols-[repeat(auto-fill,minmax(170px,1fr))] gap-3">
        <ODiem k="listening" so={diem(M.diemL())}>
          <small>{`${dL}/${LI.length} câu đúng`}</small>
        </ODiem>
        <ODiem k="reading" so={diem(M.diemR())}>
          <small>{`${dR}/${RI.length} câu đúng`}</small>
        </ODiem>
        <ODiem k="writing" so={diem(D.self.W)}>
          <TuCham M={M} k="W" />
        </ODiem>
        <ODiem k="speaking" so={diem(D.self.S)}>
          <TuCham M={M} k="S" />
        </ODiem>
      </div>
      <div className="mk-note-row flex items-center gap-3 flex-wrap px-3.5 py-3 rounded-14 bg-card border border-line">
        <p className="muted mk-note text-13">
          {chu(
            "mkScoreNote",
            "Điểm Nghe và Đọc được quy đổi từ số câu đúng sang thang 10, nên có thể lệch một chút so với bảng quy đổi chính thức. Với phần Viết và Nói, bạn tự chấm theo tiêu chí và bài mẫu bên dưới, hoặc học 1 kèm 1 để có người chấm và chữa.",
          )}
        </p>
        <Html
          h={
            A.k1ThuO("bai-noi", "VSTEP", A.targetField("VSTEP").val)
              ? ""
              : A.k1Nut("cham-chua", A.uiTx("k1ChamBtn"))
          }
        />
      </div>
      <Html h={A.k1ThuO("bai-noi", "VSTEP", A.targetField("VSTEP").val)} />
      <Html h={nhanXetGio(M)} />
      <VaoSoSai
        id={T.id}
        chu="Bạn xem lại và làm lại những câu Nghe, Đọc đã sai của đề này ngay trong sổ."
      />
      <HangTab
        kieu="rev"
        nay={rev}
        mo={(k: XemLai) => M.xemLai(k)}
        ds={[
          { ma: "L", ten: "Xem lại Nghe" },
          { ma: "R", ten: "Xem lại Đọc" },
          { ma: "W", ten: "Bài Viết + bài mẫu" },
          { ma: "S", ten: "Bài Nói" },
        ]}
      />
      <Ruot key={rev + D.tab} M={M} k={rev} />
    </div>
  );
}
const Ruot = ({ M, k }: P & { k: XemLai }) =>
  k === "L" ? (
    <Nghe M={M} />
  ) : k === "R" ? (
    <Doc M={M} />
  ) : k === "W" ? (
    <Viet M={M} />
  ) : M.daNop ? (
    <Html
      h={A.ghi.list(
        M.T.S!.map((s, i) => ({ t: s.q, k: M.gk(i), s: s.sample || "" })),
      )}
    />
  ) : (
    <Noi M={M} />
  );
const LUU_Y = [
  "Làm lần lượt Nghe → Đọc → Viết → Nói. Khi đã nộp một phần, bạn không quay lại phần đó được.",
  "Mỗi đoạn nghe chỉ phát một lần, nên bạn đeo tai nghe và chuẩn bị sẵn trước khi bấm nghe.",
  "Khi hết giờ của một phần, bài làm phần đó được tự nộp.",
  "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.",
  "Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé.",
];
export function ThiVstep({ M }: P) {
  const { D, T, S } = M,
    s = D.sec;
  return (
    <div className="lesson mock" {...useMay(M)}>
      <ThanhThi
        M={M}
        T={T}
        tren="Thi thử VSTEP"
        ten={S.map((x) => x.name)}
        nay={s}
        cachLam={S[s] && A.examHowOf ? A.examHowOf(S[s].k) : ""}
        con={s < 3 ? () => D.left[s] : undefined}
        giua={
          s === 3 ? (
            <span className="tag t-red">{`Nói ${D.st + 1}/${T.S!.length}`}</span>
          ) : null
        }
      />
      {s === -1 ? (
        <TruocThi
          T={T}
          phu={
            T.theme && !T.src ? `Chủ đề xuyên suốt: ${T.theme}` : t("mkIntro")
          }
          phan={S.map((x) => ({
            k: x.k,
            chu:
              x.k === "speaking"
                ? "khoảng 12 phút · 3 phần"
                : `${x.mins} phút · ${x.k === "writing" ? "2 bài" : x.n + " câu"}`,
          }))}
          luuY={LUU_Y}
          batDau={M.batDau}
        />
      ) : s === 4 ? (
        <KetQua M={M} />
      ) : (
        <Ruot
          key={s + "-" + D.tab}
          M={M}
          k={(["L", "R", "W", "S"] as const)[s]}
        />
      )}
    </div>
  );
}
