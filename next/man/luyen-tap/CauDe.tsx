import { A, type CauDe as Cau } from "../nen/app";
import { Icon } from "../nen/chung";
import { Html } from "../nen/html";
import { NutDanhDau, ONghe, PhuongAn, theCau } from "../nen/lam-bai";
import { KhungCau, useNhip } from "../nen/may";
import { ThanhGhim } from "../nen/thanh-ghim";
import type { MayDe } from "./may";

/* Một câu Đọc, Nghe, Core của đề luyện. Không bấm giờ: chọn xong bấm Kiểm tra mới chấm, cùng một cách với buổi học. Có bấm giờ: nộp bài mới chấm */
function NutKiemTra({ M, q, i }: { M: MayDe; q: Cau; i: number }) {
  useNhip(M, "go");
  const co = M.daLam(q, i);
  return (
    <button
      className={"btn btn-sm " + (co ? "b-g" : "b-x")}
      data-pchk={i}
      disabled={!co}
      onClick={() => M.kiemTra(i)}
    >
      Kiểm tra
    </button>
  );
}
export function CauDe({ M, q, i }: { M: MayDe; q: Cau; i: number }) {
  const { T, pm, done } = M,
    x = A.qIsT(q),
    v = M.picks[i],
    c = M.hienKq(i),
    doan = (T.passage || {}).text,
    /* Đoạn liên quan: chỉ gợi ý khi không bấm giờ hoặc đã nộp bài */
    hl = (pm || done) && T.passage ? M.doanCua(q) : null,
    ev = c && !x ? A.qEvidence(T, q) : null,
    noi = `${T.title} · Câu ${i + 1}`;
  if (done && M.chiSai && M.laDung(q, i)) return null;
  const hoi = {
    where: "Luyện tập · " + noi,
    part: T.skill === "listening" ? "listen" : T.skill,
    q: q.p || "",
    ...(x
      ? {
          mine: c ? A.qt.userText(q, v || A.qt.fresh(q)) : "",
          opts: q.opts,
          key: A.qt.answerText(q),
        }
      : {
          mine: A.optTxt(q.opts, v as number),
          right: c ? A.optTxt(q.opts, q.a) : "",
          opts: q.opts,
          key: A.optTxt(q.opts, q.a),
        }),
  };
  return (
    <article className={"card eq" + A.rl.cur(M.K, i)} {...theCau(i, hl)}>
      <div className="eq-h">
        <h4>{q.p ? `${i + 1}. ${q.p}` : `Câu ${i + 1}`}</h4>
        <div className="rl-acts">
          {x ? <span className="tag t-gray">{A.qt.name(q.kind!)}</span> : null}
          <Html h={A.rl.chip(hl, doan)} />
          {done ? null : (
            <NutDanhDau ma={i} bat={!!M.fl[i]} bam={() => M.danhDau(i)} />
          )}
          <Html
            h={
              A.askCtx(hoi, "sm") +
              A.reportBtn({ where: noi, ...A.duongDe(T, i) }, "sm")
            }
          />
        </div>
      </div>
      {q.audio ? <Nghe M={M} q={q} i={i} c={c} ev={ev} x={x} /> : null}
      {x && q.s && !A.qt.ownsS(q.kind!) ? (
        <div className="sent">{q.s}</div>
      ) : null}
      {x && q.ctx ? <div className="sent ctx">{q.ctx}</div> : null}
      {!x && q.pic && A.art[q.pic] ? (
        <div className="pic">
          <div>
            <Html h={A.art[q.pic]()} />
          </div>
        </div>
      ) : null}
      <Html h={A.rl.doan(hl, doan)} />
      {x ? (
        <KhungCau
          data-pq={i}
          lan={M.lan}
          h={A.qt.body(q, v || A.qt.fresh(q), { checked: c, qi: "" })}
        />
      ) : (
        <PhuongAn
          opts={q.opts!}
          chon={v as number}
          dung={c ? q.a : undefined}
          khoa={(k) => ({ "data-q": `${i}:${k}` })}
          bam={(k) => M.chon(i, k)}
        />
      )}
      {c ? (
        <GiaiThich M={M} q={q} i={i} trongBai={!!T.passage && !!ev} />
      ) : pm ? (
        <NutKiemTra M={M} q={q} i={i} />
      ) : null}
    </article>
  );
}
function Nghe({
  M,
  q,
  i,
  c,
  ev,
  x,
}: {
  M: MayDe;
  q: Cau;
  i: number;
  c: boolean;
  ev: { text: string } | null;
  x: boolean;
}) {
  const g = M.chungNghe(q),
    dang = M.dangNghe === i,
    mo = c && M.hienLoi(q),
    loi = mo ? A.qt.scriptOf(q) : "";
  return (
    <>
      <ONghe
        ma={i}
        dang={dang}
        nhan={`Nghe đoạn ${i + 1}`}
        ten={
          g.length > 1
            ? A.uiTx("auShared", { tu: g[0] + 1, den: g[g.length - 1] + 1 })
            : `Đoạn ${i + 1}`
        }
        ben={A.tts.ok ? <Html h={A.tts.speedBtn()} /> : null}
        bam={() => M.phat(i)}
      >
        {`Bấm để nghe${x || c || M.pm ? "" : A.examOf(M.T) === "APTIS" ? ", đi thi được nghe hai lần" : ", đi thi chỉ được nghe một lần"}.`}
      </ONghe>
      {loi ? (
        <div className="transcript">
          <small>Lời thoại</small>
          {x ? (
            loi
          ) : (
            <Html h={A.markIn(loi, ev ? [{ n: null, on: true, ...ev }] : [])} />
          )}
        </div>
      ) : mo && !x && q.ev ? (
        <div className="transcript">
          <small>{A.uiTx("mkEv")}</small>{" "}
          {/* đề OLMS chưa có lời thoại đầy đủ: hiện câu chứa đáp án */}
          {q.ev}
        </div>
      ) : null}
    </>
  );
}
/* Lời giải: khung của A.qExplain (chung với Luyện nhanh), thêm nút Xem trong bài ở cuối */
function GiaiThich({
  M,
  q,
  i,
  trongBai,
}: {
  M: MayDe;
  q: Cau;
  i: number;
  trongBai: boolean;
}) {
  const h = A.qExplain(
    M.T,
    q,
    M.picks[i],
    trongBai
      ? `<button class="btn btn-sm b-o ev-btn" data-ev="${i}">${A.icon.book(15)} Xem trong bài</button>`
      : "",
  );
  return <Html h={h} />;
}
/* Thanh số câu: đã làm, chưa làm, đánh dấu; sau khi chấm: đúng, sai, bỏ trống */
export function ThanhSoCau({ M }: { M: MayDe }) {
  const Q = M.T.qs!,
    { done } = M,
    sai = done ? Q.filter((q, i) => !M.laDung(q, i)).length : 0,
    so = () => [
      {
        ma: 0,
        ten: "",
        so: Q.map((q, i) => ({
          n: i + 1,
          q: i,
          bam: { "data-rlnav": String(i) },
          lam: M.daLam(q, i) ? 1 : 0,
          dung: done ? (M.laDung(q, i) ? 1 : 0) : undefined,
          kq: M.ketQua(q, i) || undefined,
          co: !done && !!M.fl[i],
        })),
      },
    ];
  return (
    <ThanhGhim
      M={M}
      khoa={M.K}
      phan={so}
      them={
        sai ? (
          <div className="filters rl-only" role="group" aria-label="Lọc câu">
            <button type="button" data-only="all" aria-pressed={!M.chiSai}>
              Tất cả <small>{Q.length}</small>
            </button>
            <button type="button" data-only="bad" aria-pressed={M.chiSai}>
              Câu sai, chưa làm <small>{sai}</small>
            </button>
          </div>
        ) : null
      }
    />
  );
}
