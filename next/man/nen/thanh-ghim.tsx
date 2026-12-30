import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { A, chu } from "./app";
import { Icon } from "./chung";
import { useNhip, type May } from "./may";

/* Thanh phần thi và số câu, đứng yên dưới thanh đầu bài khi cuộn (anh 30/12/2026; docs/10 mục 26, 42). Dùng chung Thi thử, Luyện tập.
   Kiểu gọn của bài học: chỉ hiện số câu của phần đang mở, vừa MỘT dòng (A.sqFit), trượt theo câu đang đọc (rl.js, A.rl.soi). Bảng đủ mọi câu nằm sau nút "Đã làm a/b" để soát trước khi nộp.
   Điện thoại: hàng phần thi gộp vào nút đó, thanh chỉ còn một hàng. */
export type SoCau = {
  n: string | number;
  q: string | number; /* mã câu ở data-rlq, để biết câu nào đang trên màn */
  bam: Record<
    string,
    string
  >; /* thuộc tính data-... mà máy của màn đọc khi bấm */
  id?: string;
  lam: number; /* số ý đã trả lời */
  y?: number; /* số ý của câu, mặc định 1 */
  dung?: number; /* đã nộp: số ý đúng */
  kq?:
    | "good"
    | "some"
    | "bad"
    | "skip"; /* kết quả riêng của câu (Luyện tập không bấm giờ chấm từng câu); trống thì suy từ dung */
  co?: boolean; /* đánh dấu */
};
export type PhanGhim = {
  ma: number;
  ten: ReactNode;
  so: SoCau[];
  dai?: string; /* tên đầy đủ của phần, ghi ở cột trái và đầu thanh trên máy tính */
  tien?: { lam: number; tong: number; chu: string }; /* phần không có số câu (Viết, Nói) */
};

const y = (s: SoCau) => s.y || 1;
const cong = (L: SoCau[], f: (s: SoCau) => number) =>
  L.reduce((t, s) => t + f(s), 0);
const loai = (s: SoCau) =>
  s.kq
    ? s.kq
    : s.dung == null
      ? s.lam >= y(s)
        ? "ok"
        : ""
      : s.dung === y(s)
        ? "good"
        : s.dung
          ? "some"
          : s.lam
            ? "bad"
            : "skip";
const NOI: Record<string, string> = {
  ok: "đã làm",
  "": "chưa làm",
  good: "đúng",
  some: "đúng một phần",
  bad: "sai",
  skip: "chưa làm",
};
const DAI: Record<string, string> = {
  ok: "ok",
  "": "",
  good: "ok",
  some: "some",
  bad: "no",
  skip: "",
};

function OSo({ s, i, soat }: { s: SoCau; i?: number; soat?: boolean }) {
  const l = loai(s),
    nhan = `Câu ${s.n}: ${NOI[l]}${s.co ? ", đã đánh dấu" : ""}`;
  return (
    <button
      type="button"
      className={`mk-q ${l}${s.co ? " fl" : ""}`}
      id={soat ? undefined : s.id}
      data-sqi={soat ? undefined : i}
      data-cq={soat ? undefined : s.q}
      aria-label={nhan}
      title={nhan}
      {...s.bam}
    >
      {s.n}
    </button>
  );
}
function ChuGiai({ L }: { L: SoCau[] }) {
  const nop = L.some((s) => s.dung != null),
    ds: [string, string, number][] = nop
      ? [
          ["good", "Đúng", cong(L, (s) => s.dung || 0)],
          [
            "some",
            "Đúng một phần",
            L.filter((s) => y(s) === 1 && loai(s) === "some").length,
          ],
          [
            "bad",
            "Sai",
            cong(L, (s) =>
              y(s) === 1 && loai(s) === "some" ? 0 : s.lam - (s.dung || 0),
            ),
          ],
          ["skip", "Chưa làm", cong(L, (s) => y(s) - s.lam)],
        ]
      : [
          ["good", "Đúng", L.filter((s) => s.kq === "good").length],
          ["some", "Đúng một phần", L.filter((s) => s.kq === "some").length],
          ["bad", "Sai", L.filter((s) => s.kq === "bad").length],
          ["ok", "Đã làm", cong(L, (s) => (s.kq ? 0 : s.lam))],
          ["", "Chưa làm", cong(L, (s) => y(s) - s.lam)],
          ["fl", "Đánh dấu", L.filter((s) => s.co).length],
        ];
  return (
    <div className="rl-leg flex gap-3 flex-wrap items-center text-13 text-mute [&_span]:inline-flex [&_span]:items-center [&_span]:gap-1.25">
      {ds
        .filter((x) => x[2] > 0)
        .map(([k, t, n]) => (
          <span key={t}>
            <i className={"mk-q " + k} />
            {`${t} ${n}`}
          </span>
        ))}
    </div>
  );
}
export function ThanhGhim({
  M,
  khoa,
  phan,
  nay = 0,
  mo,
  them,
  dau,
}: {
  M: May;
  khoa: string;
  phan: () => PhanGhim[];
  nay?: number;
  mo?: (i: number) => void;
  them?: ReactNode;
  dau?: { k: string; nhan: string; ten: string; phu?: string }; /* máy tính: đang ở phần nào (màn có cột trái thì hàng phần thi ẩn đi) */
}) {
  useNhip(M, "go");
  const goc = useRef<HTMLDivElement>(null),
    [soat, setSoat] = useState(false),
    P = phan(),
    L = (P[nay] || P[0]).so,
    het = P.flatMap((p) => p.so),
    nop = het.some((s) => s.dung != null),
    dem = (ds: SoCau[]) =>
      `${cong(ds, (s) => (nop ? s.dung || 0 : s.lam))}/${cong(ds, y)}`,
    nhieu = P.length > 1,
    lat = (d: 1 | -1, ten: string) => (
      <button
        type="button"
        className="sq sq-more"
        data-sqmv={d}
        aria-label={ten}
        hidden
        onClick={() => A.sqFit(goc.current, d)}
      >
        …
      </button>
    );
  useLayoutEffect(() => {
    if (A.rlTop) A.rlTop();
    A.rl.soi(true);
  });
  useLayoutEffect(() => {
    if (!soat) return;
    const ngoai = (e: Event) => {
        if (!goc.current || !goc.current.contains(e.target as Node))
          setSoat(false);
      },
      phim = (e: KeyboardEvent) => {
        if (e.key !== "Escape") return;
        setSoat(false);
        goc.current!.querySelector<HTMLElement>(".mk-tong")!.focus();
      };
    document.addEventListener("pointerdown", ngoai);
    document.addEventListener("keydown", phim);
    return () => {
      document.removeEventListener("pointerdown", ngoai);
      document.removeEventListener("keydown", phim);
    };
  }, [soat]);
  const the = (p: PhanGhim, i: number) => (
    <button
      key={i}
      type="button"
      data-tab={p.ma}
      aria-pressed={i === nay}
      onClick={() => mo && mo(p.ma)}
    >
      {p.ten}
      {p.so.length ? <small>{dem(p.so)}</small> : null}
      {p.so.some((s) => s.co) ? (
        <i className="mk-co" title="Có câu đã đánh dấu" />
      ) : null}
    </button>
  );
  return (
    <div
      className={
        "mk-ghim" + (nhieu ? " nhieu" : "") + (het.length ? "" : " khong-so")
      }
      ref={goc}
    >
      <div className={"mk-gk card" + (dau ? " co-dau" : "")}>
        {dau ? (
          <div className="mk-dau">
            <span>
              <i style={{ background: A.skMeta(dau.k).tint, color: A.skMeta(dau.k).color }}>{dau.nhan}</i>
              {dau.phu ? <small>{dau.phu}</small> : null}
            </span>
            <b title={dau.ten}>{dau.ten}</b>
          </div>
        ) : null}
        {nhieu ? <div className="mk-tabs">{P.map(the)}</div> : null}
        {het.length ? (
          <button
            type="button"
            className="mk-tong"
            aria-expanded={soat}
            aria-label={`${nop ? "Đúng" : "Đã làm"} ${dem(het)} câu, bấm để xem mọi câu`}
            onClick={() => setSoat(!soat)}
          >
            {nhieu ? <b>{typeof P[nay].ten === 'string' ? (P[nay].ten as string).split(' · ')[0] : P[nay].ten}</b> : null}
            <span className="mk-t1">
              {(nop ? chu("mkDung", "Đúng") : chu("mkLam", "Đã làm")) + " "}
            </span>
            <span className="mk-t2">{dem(het)}</span>
            <Icon ve="down" s={16} />
          </button>
        ) : null}
        {L.length ? (
          <div className="rl-navw mk-day" key={khoa}>
            <div
              className="mk-nav"
              role="group"
              aria-label="Bảng câu hỏi"
              data-sqfit={khoa}
            >
              {lat(-1, chu("sqPrevAria", "Hiện các câu trước"))}
              {L.map((s, i) => (
                <OSo key={i} s={s} i={i} />
              ))}
              {lat(1, chu("sqNextAria", "Hiện các câu sau"))}
            </div>
            <div
              className="sq-strip flex gap-0.5 [&[hidden]]:hidden"
              aria-hidden="true"
              hidden
            >
              {L.map((s, i) => (
                <i key={i} className={DAI[loai(s)]} />
              ))}
            </div>
            <span className="vh sq-sum" aria-live="polite" />
          </div>
        ) : null}
        {them}
      </div>
      {soat ? (
        <div
          className="mk-soat card"
          onClick={(e) => {
            if ((e.target as Element).closest("button")) setSoat(false);
          }}
        >
          {P.map((p, i) => (
            <div key={i} className="flex flex-col gap-2">
              {nhieu ? (
                <button
                  type="button"
                  className="mk-soat-t"
                  aria-current={i === nay}
                  onClick={() => mo && mo(p.ma)}
                >
                  <b>{p.ten}</b>
                  <small>{dem(p.so)}</small>
                </button>
              ) : null}
              <div className="flex flex-wrap gap-1.5">
                {p.so.map((s, k) => (
                  <OSo key={k} s={s} soat />
                ))}
              </div>
            </div>
          ))}
          <ChuGiai L={het} />
        </div>
      ) : null}
    </div>
  );
}
