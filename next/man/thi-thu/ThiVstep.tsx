import { A, chu, type CauThi } from "../nen/app";
import { Html } from "../nen/html";
import {
  BaiMau,
  DeNoi,
  NutDanhDau,
  PhuongAn,
  ThanhNoi,
  khungDoc,
  theCau,
} from "../nen/lam-bai";
import { BangNghe, ChanDe, CotThi, KhungDe, OViet, type DoanNgheDe } from "../nen/khung-de";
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
      {k === "L" && q.part === 1 && daNop ? (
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
/* Xem lại sau khi nộp: nghe lại, lời thoại ngay trên câu hỏi. Đang thi thì đoạn nghe nằm ở bảng nghe bên trái (BangNghe) */
function DoanNghe({ M, g, ten }: P & { g: string; ten: string }) {
  const loi = M.thoai(g),
    cau = loi ? "" : (M.LI.find((q) => q.g === g) || {}).ev,
    dau = M.LI.map((q, i) =>
      q.g === g ? { n: i, text: A.rl.evText(loi, q.ex, q.ev) } : null,
    ).filter((x) => x && x.text);
  return (
    <NgheLai
      g={g}
      dang={M.dangNghe === g}
      ten={ten}
      mo
      phat={(x: string) => M.phat(x)}
      chuMo={cau ? A.uiTx("mkEv") : undefined}
    >
      {cau ? <p>{cau}</p> : <Html h={A.markIn(loi, dau)} />}
    </NgheLai>
  );
}
/* Các phần của bài Nghe, Đọc và số câu của từng phần. phan: câu thuộc phần thứ mấy (từ 0) */
function phanGhim(
  M: MayVstep,
  k: "L" | "R",
  ten: [string, string][],
  phan: (q: CauThi) => number,
): PhanGhim[] {
  const { D, daNop } = M,
    p = k === "L" ? D.pL : D.pR,
    L = k === "L" ? M.LI : M.RI;
  return ten.map(([t, dai], ma) => ({
    ma,
    ten: t,
    dai,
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
const PHAN_NGHE = ["Thông báo ngắn", "Hội thoại", "Bài nói"];
const NHO: ("L" | "R" | "W" | "S")[] = ["L", "R", "W", "S"];
/* Các phần của một kỹ năng, cho thanh số câu và cột trái */
/* "Part 1 · Giao tiếp xã hội · Music" và "... · Free time" là một phần, hai chủ đề */
const phanNoi = (p = "") => p.split(" · ")[0];
function phanCua(M: MayVstep, k: XemLai): PhanGhim[] {
  const { D, T } = M;
  if (k === "L")
    return phanGhim(
      M,
      "L",
      PHAN_NGHE.map((x, i) => [`Part ${i + 1} · ${x}`, x]),
      (q) => q.part! - 1,
    );
  if (k === "R")
    return phanGhim(
      M,
      "R",
      T.R!.map((x, i) => [`Bài ${i + 1}`, x.title || `Bài ${i + 1}`]),
      (q) => q.pass!,
    );
  if (k === "W")
    return T.W!.map((w, i) => {
      const n = A.words(D.texts[i]);
      return {
        ma: i,
        so: [],
        ten: (
          <>
            {w.task + " "}
            <small data-wn={i}>{`${n}/${w.min} từ`}</small>
          </>
        ),
        dai: w.task,
        tien: { lam: n, tong: w.min, chu: `${n}/${w.min} từ` },
      };
    });
  const nhom = [...new Set(T.S!.map((s) => phanNoi(s.part)))];
  return nhom.map((p, i) => {
    const L = T.S!.flatMap((s, j) => (phanNoi(s.part) === p ? [j] : [])),
      n = L.filter((j) => (D.noi || {})[j]).length;
    return {
      ma: i,
      so: [],
      ten: p,
      dai: (T.S![L[0]].part || "").split(" · ").slice(0, 2).join(" · "),
      tien: { lam: n, tong: L.length, chu: `Đã nói ${n}/${L.length} câu` },
    };
  });
}
const phutCau = (x: MayVstep["S"][number]) =>
  x.k === "speaking"
    ? "khoảng 12 phút · 3 phần"
    : `${x.mins} phút · ${x.k === "writing" ? "2 bài" : x.n + " câu"}`;
function Ben({ M, k }: P & { k: XemLai }) {
  const { D, T, S } = M;
  return (
    <CotThi
      M={M}
      phu={`${S.length} kỹ năng, ${S.reduce((t, x) => t + (x.mins || 12), 0)} phút`}
      ds={S.map((x) => ({ k: x.k, ten: x.name, phu: phutCau(x) }))}
      nay={NHO.indexOf(k)}
      phan={() => phanCua(M, k)}
      tab={
        k === "S"
          ? [...new Set(T.S!.map((s) => phanNoi(s.part)))].indexOf(phanNoi(T.S![D.st].part))
          : D.tab || 0
      }
      mo={k === "S" ? undefined : (i) => M.moTab(i)}
    />
  );
}
/* Quay lại, Nộp bài, Phần tiếp. Còn phần sau thì Nộp bài nhẹ hơn */
function Chan({ M, ten, so }: P & { ten: string; so: number }) {
  if (M.daNop) return null;
  const o = M.D.tab || 0,
    con = o < so - 1;
  return (
    <ChanDe
      lui={o ? () => M.moTab(o - 1) : null}
      chu={ten === "Viết" ? `Bài ${o + 1}/${so}` : chu("mkTuLuu", "Bài làm tự lưu")}
    >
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
          onClick={() => M.moTab(o + 1)}
        >
          {chu("mkTiep", "Phần tiếp ›")}
        </button>
      ) : null}
    </ChanDe>
  );
}
function Nghe({ M }: P) {
  const { LI, KL, T, D, daNop } = M,
    o = D.tab || 0,
    so = o + 1,
    nhom = so === 2 ? T.L!.p2 : T.L!.p3,
    ds: DoanNgheDe[] =
      so === 1
        ? LI.flatMap((q, i) =>
            q.part === 1
              ? [{ g: q.g!, ten: "Đoạn " + (i + 1), nhan: "Nghe Đoạn " + (i + 1), cau: [i] }]
              : [],
          )
        : nhom.map((c, ci) => {
            const g = `p${so}-${ci}`;
            return {
              g,
              ten: c.title,
              nhan: "Nghe " + c.title,
              cau: LI.flatMap((q, i) => (q.g === g ? [i] : [])),
            };
          });
  return (
    <KhungDe
      ben={M.daNop ? undefined : <Ben M={M} k="L" />}
      goc={khungDoc(KL)}
      kieu="nghe"
      thanh={
        <ThanhGhim
          M={M}
          khoa={`${KL}:${o}`}
          phan={() => phanCua(M, "L")}
          nay={o}
          mo={(i) => M.moTab(i)}
          dau={{ k: "listening", nhan: `Nghe · Phần ${so}`, ten: PHAN_NGHE[o], phu: chu("mkNghe1", "Mỗi đoạn nghe một lần") }}
        />
      }
      trai={
        daNop ? undefined : (
          <BangNghe
            ds={ds}
            dang={M.dangNghe}
            xem={(g) => {
              const da = !!D.played[g],
                dang = M.dangNghe === g,
                nua = M.ngheDo(String(g));
              return {
                khoa: da && !nua /* phòng thi phát một mạch: đang phát thì không dừng được, lỡ tay bấm cũng không mất lượt */,
                xong: da && !nua,
                chu: dang
                  ? chu("mkNgheDang", "Đang phát, bạn nghe kỹ nhé")
                  : nua
                    ? A.uiTx("tsCut")
                    : da
                    ? chu("mkNgheXong", "Bạn đã nghe đoạn này")
                    : chu("mkNgheBam", "Bấm để nghe. Đoạn này chỉ phát một lần."),
              };
            }}
            bam={(g) => M.phat(String(g))}
          />
        )
      }
      chan={<Chan M={M} ten="Nghe" so={3} />}
    >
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
        : nhom.map((c, ci) => {
            const g = `p${so}-${ci}`;
            return (
              <article key={g} className="card eq">
                <b className="text-15 font-semibold">{c.title}</b>
                {daNop ? <DoanNghe M={M} g={g} ten={c.title} /> : null}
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
    </KhungDe>
  );
}
function Doc({ M }: P) {
  const { RI, T, D, daNop } = M,
    p = D.tab || 0,
    Pg = T.R![p],
    /* Đang thi: không gợi ý đoạn (giống phòng thi). Xem lại sau khi nộp: bấm câu hỏi thì đoạn chứa đáp án sáng lên */
    K = `m:${T.id}:r${p}`,
    n = RI.filter((q) => q.pass === p).length;
  return (
    <KhungDe
      ben={M.daNop ? undefined : <Ben M={M} k="R" />}
      goc={khungDoc(K)}
      thanh={
        <ThanhGhim
          M={M}
          khoa={K}
          phan={() => phanCua(M, "R")}
          nay={p}
          mo={(i) => M.moTab(i)}
          dau={{ k: "reading", nhan: `Đọc · Bài ${p + 1}`, ten: Pg.title, phu: `${n} câu về một bài đọc` }}
        />
      }
      tab={
        <Html
          h={A.rl.tabs(
            K,
            RI.filter((q, i) => q.pass === p && D.pR[i] != null).length,
            n,
          )}
        />
      }
      trai={
        <div className="kd-trai kd-bai dinh-tren rl-col-p">
          <Html h={A.rl.passage({ key: K, title: Pg.title, paras: Pg.text })} />
        </div>
      }
      chan={<Chan M={M} ten="Đọc" so={T.R!.length} />}
    >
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
    </KhungDe>
  );
}
function Viet({ M }: P) {
  const { D, T, daNop } = M,
    o = D.tab || 0,
    W = T.W![o],
    n = A.words(D.texts[o]),
    K = `m:${T.id}:w${o}`;
  if (!daNop) A.rl.start(K, D.texts[o] ? "q" : "p"); /* đang viết dở: mở thẳng thẻ Bài viết */
  return (
    <KhungDe
      ben={M.daNop ? undefined : <Ben M={M} k="W" />}
      goc={khungDoc(K)}
      kieu="tu-do"
      thanh={
        <ThanhGhim
          M={M}
          khoa={"viet" + o}
          nay={o}
          mo={(i) => M.moTab(i)}
          phan={() => phanCua(M, "W")}
          dau={{ k: "writing", nhan: `Viết · Bài ${o + 1}`, ten: W.task, phu: `Gợi ý ${W.mins} phút, chiếm ${o ? "2/3" : "1/3"} điểm Viết` }}
        />
      }
      tab={
        <Html
          h={A.rl.tabs(K, 0, 0, chu("mkDeBai", "Đề bài"), chu("mkBaiViet", "Bài viết"))}
        />
      }
      trai={
        <section className="kd-trai kd-de rl-col-p">
          <p className="de">{W.prompt}</p>
          <div className="flex flex-col gap-1.5">
            <b className="text-15 font-semibold">Tiêu chí chấm</b>
            <ul className="mk-ul">
              {W.checks.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
          {daNop ? (
            <BaiMau chu={W.sample} />
          ) : (
            <p className="m-0 text-14 text-mute">
              Bài mẫu hiện sau khi nộp toàn bộ bài thi.
            </p>
          )}
        </section>
      }
      chan={<Chan M={M} ten="Viết" so={T.W!.length} />}
    >
      <OViet n={n} min={W.min} id="wc">
        <label htmlFor="essay" className="vh">
          Bài viết
        </label>
        <textarea
          id="essay"
          className="write"
          placeholder="Bắt đầu viết…"
          disabled={daNop}
          value={D.texts[o]}
          onChange={(e) => M.viet(e.target.value)}
        />
      </OViet>
    </KhungDe>
  );
}
function Noi({ M }: P) {
  const { D, T } = M,
    s = T.S![D.st];
  return (
    <KhungDe
      ben={M.daNop ? undefined : <Ben M={M} k="S" />}
      goc={{}}
      kieu="tu-do"
      trai={
        <DeNoi
          key={"d" + D.st}
          s={s}
          moRong
          nhan={s.part}
          phu={[s.prep ? "Chuẩn bị " + A.fmt(s.prep) : "Nói ngay, không có giờ chuẩn bị", "Nói " + A.fmt(s.lim)]}
        />
      }
      chan={
        <ChanDe chu={`Câu ${D.st + 1}/${T.S!.length}`}>
          <button className="btn b-r" data-act="snext" onClick={M.cauNoiSau}>
            {D.st === T.S!.length - 1 ? "Nộp bài thi" : "Câu tiếp ›"}
          </button>
        </ChanDe>
      }
    >
      <ThanhNoi
        key={"n" + D.st}
        M={M}
        sp={() => M.sp}
        chuanBi={() => s.prep || 0}
        lim={s.lim}
      >
        {M.sp && M.sp.phase === "end" ? (
          <Html h={A.ghi.html(M.gk(D.st))} />
        ) : null}
      </ThanhNoi>
    </KhungDe>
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
      <div className="mk-scores grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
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
            'mkScoreNote',
            'Điểm Nghe và Đọc được quy đổi từ số câu đúng sang thang 10, nên có thể lệch một chút so với bảng quy đổi chính thức. Với phần Viết và Nói, bạn tự chấm theo tiêu chí và bài mẫu bên dưới, hoặc học theo buổi với Mentor, Giáo viên để có người chấm và chữa.',
          )}
        </p>
        <Html h={A.k1ThuO('bai-noi', 'VSTEP') ? '' : A.k1Nut('cham-chua', A.uiTx('k1ChamBtn'))} />
      </div>
      <Html h={A.k1ThuO('bai-noi', 'VSTEP')} />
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
        tong={S[s] ? S[s].mins * 60 : 0}
      />
      {s === -1 ? (
        <TruocThi
          T={T}
          phu={
            T.theme && !T.src ? `Chủ đề xuyên suốt: ${T.theme}` : t("mkIntro")
          }
          phan={S.map((x) => ({ k: x.k, chu: phutCau(x) }))}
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
