import { useLayoutEffect, useState, type CSSProperties, type ReactNode } from "react";
import { A, chu } from "./app";
import { Be, Icon } from "./chung";
import { DongHo, useNhip, type May } from "./may";
import type { PhanGhim, SoCau } from "./thanh-ghim";

/* Khung màn làm đề, dùng chung Thi thử và Luyện tập (anh duyệt 30/12/2026; docs/10 mục 69): cùng khung với màn bài học.
   Máy tính: cột trái là kỹ năng, phần (hoặc danh sách bài); giữa là thanh số câu, thẻ nội dung hai cột, chân thẻ.
   Máy tính bảng, điện thoại: không có cột trái, phần thi nằm ở thanh số câu. Kiểu theo ngữ cảnh (đứng yên, chiều cao) ở app.css, tiền tố kd- */
export function KhungDe({
  ben,
  goc,
  thanh,
  tab,
  trai,
  chan,
  kieu,
  dau,
  ruot,
  tren,
  duoi,
  children,
}: {
  tren?: ReactNode; /* trên thanh số câu: kết quả sau khi nộp */
  duoi?: ReactNode; /* dưới thẻ: phần tiếp theo sau khi nộp */
  dau?: ReactNode; /* dòng hướng dẫn của phần, đầu thẻ */
  ruot?: ReactNode; /* thay cho hai cột: phần có nhiều lượt nói, mỗi lượt một hàng hai cột */
  ben?: ReactNode;
  goc: Record<string, unknown>; /* khungDoc(K) */
  thanh?: ReactNode;
  tab?: ReactNode; /* điện thoại: chuyển Bài đọc / Câu hỏi, Đề bài / Bài viết */
  trai?: ReactNode;
  chan?: ReactNode;
  kieu?: "nghe" | "tu-do"; /* nghe: cột trái hẹp hơn; tu-do: phần phải không gom thành một khung câu hỏi */
  children?: ReactNode;
}) {
  return (
    <div className={"kd" + (ben ? " co-ben" : "")}>
      {ben}
      <div className="kd-chinh" {...goc}>
        {tren}
        {thanh}
        <div className="kd-the card">
          {dau ? <p className="kd-dan">{dau}</p> : null}
          {tab}
          {ruot || (
            <div
              className={
                "kd-hai" + (trai ? "" : " mot") + (kieu === "nghe" ? " nghe" : kieu ? " deu" : "")
              }
            >
              {trai}
              <div className={"kd-phai rl-col-q" + (kieu === "tu-do" ? "" : " kd-cau")}>
                {children}
              </div>
            </div>
          )}
          {chan}
        </div>
        {duoi}
      </div>
    </div>
  );
}

/* ---------- Cột trái ---------- */
const DauBen = ({ ten, phu }: { ten: string; phu: string }) => (
  <div className="px-4 py-3.5 bg-card border-b border-line">
    <b className="block text-17 font-semibold leading-[1.3]">{ten}</b>
    <small className="text-13 text-mute">{phu}</small>
  </div>
);
const cong = (L: SoCau[], f: (s: SoCau) => number) =>
  L.reduce((t, s) => t + f(s), 0);
/* Tiến độ một phần: thanh chia theo câu (nhiều câu quá thì chia 10 đoạn), dòng "Đã làm 3/8 câu" */
function TienDo({ p }: { p: PhanGhim }) {
  const n = p.so.length ? cong(p.so, (s) => s.y || 1) : p.tien ? p.tien.tong : 0,
    lam = p.so.length ? cong(p.so, (s) => s.lam) : p.tien ? p.tien.lam : 0;
  if (!n) return null;
  const doan = Math.min(p.so.length || 8, 12),
    day = Math.min(doan, Math.floor((lam / n) * doan + (lam ? 0.999 : 0)) || 0);
  return (
    <>
      <span className="segs mt-1.5 mb-1" aria-hidden="true">
        {Array.from({ length: doan }, (_, i) => (
          <i key={i} className={i < (lam >= n ? doan : Math.min(day, doan - 1)) ? "ok" : ""} />
        ))}
      </span>
      <small className="block text-12 text-mute">
        {p.tien
          ? p.tien.chu
          : `${chu("mkLam", "Đã làm")} ${lam}/${n} câu`}
      </small>
    </>
  );
}
const du = (p: PhanGhim) => {
  const n = p.so.length ? cong(p.so, (s) => s.y || 1) : p.tien ? p.tien.tong : 0;
  return !!n && (p.so.length ? cong(p.so, (s) => s.lam) : p.tien!.lam) >= n;
};
const O_SO =
  "flex-none w-6.5 h-6.5 rounded-8 grid place-items-center text-13 font-bold border ";
/* Thi thử: kỹ năng đang thi mở ra các phần của nó; kỹ năng đã nộp có dấu tích, chưa tới có ổ khóa (không quay lại, không nhảy trước, như phòng thi) */
export function CotThi({
  M,
  phu,
  ds,
  nay,
  phan,
  tab,
  mo,
}: {
  M: May;
  phu: string;
  ds: { k: string; ten: string; phu: string }[];
  nay: number;
  phan: () => PhanGhim[];
  tab: number;
  mo?: (i: number) => void;
}) {
  useNhip(M, "go");
  return (
    <aside className="kd-ben" aria-label={chu("mkBenT", "Các phần thi")}>
      <DauBen ten={chu("mkBenT", "Các phần thi")} phu={phu} />
      {ds.map((x, i) => {
        const m = A.skMeta(x.k),
          on = i === nay;
        return (
          <div key={i} className="border-b border-line">
            <div
              className={
                "flex items-center gap-3 px-3.5 py-3 " +
                (on ? "bg-acT" : "bg-card")
              }
              aria-current={on ? "step" : undefined}
            >
              <span
                className="flex-none w-11 h-10 rounded-12 grid place-items-center"
                style={{ background: m.tint, color: m.color }}
              >
                <Icon ve={m.icon} s={20} />
              </span>
              <span className="flex-1 min-w-0">
                <b className="block text-15 font-semibold leading-[1.3]">{x.ten}</b>
                <small className="text-13 text-mute">
                  {i < nay ? chu("mkBenXong", "Đã nộp bài") : x.phu}
                </small>
              </span>
              {on ? null : (
                <span className={i < nay ? "text-grnI" : "text-mute"}>
                  <Icon ve={i < nay ? "check" : "lock"} s={17} />
                </span>
              )}
            </div>
            {on ? (
              <div className="flex flex-col gap-2 p-3">
                {phan().map((p, j) => (
                  <button
                    key={j}
                    type="button"
                    data-ben={p.ma}
                    aria-current={j === tab ? "true" : undefined}
                    onClick={() => mo && mo(p.ma)}
                    className={
                      "flex gap-2.5 w-full text-left rounded-12 px-3 py-2.5 text-ink border " +
                      (j === tab
                        ? "bg-acT border-transparent"
                        : "bg-card border-line hover:bg-soft2") +
                      (mo ? "" : " cursor-default")
                    }
                  >
                    <span
                      className={
                        O_SO +
                        (j === tab
                          ? "bg-ac text-white border-transparent"
                          : du(p)
                            ? "bg-grn text-white border-transparent"
                            : "bg-card border-line2")
                      }
                    >
                      {j + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <b className="block text-14 font-semibold leading-[1.35]">
                        {p.dai || p.ten}
                        {p.so.some((s) => s.co) ? (
                          <i className="mk-co ml-1.5" title="Có câu đã đánh dấu" />
                        ) : null}
                      </b>
                      <TienDo p={p} />
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </aside>
  );
}
/* Luyện tập: bốn kỹ năng của kỳ thi, dưới là các bài của kỹ năng đang mở */
export type DongBaiLuyen = {
  id: string;
  ten: string;
  phu: string;
  href: string;
  xong: boolean;
  khoa: boolean;
};
export function CotLuyen({
  ky,
  k,
  kn,
  ds,
  nay,
  chan,
}: {
  chan?: string; /* đang bấm giờ: hỏi lại trước khi sang bài khác */
  ky: string;
  k: string;
  kn: { k: string; href: string }[];
  ds: DongBaiLuyen[];
  nay: string;
}) {
  const cot = (e: HTMLElement | null) => {
    const b = e && e.querySelector<HTMLElement>("[aria-current=page].bai");
    if (b && e && !e.dataset.toi) {
      e.dataset.toi = "1";
      e.scrollTop = b.offsetTop - e.offsetHeight / 2;
    }
  };
  return (
    <aside
      className="kd-ben"
      ref={cot}
      aria-label={chu("ltBenAria", "Danh sách bài luyện")}
    >
      <DauBen
        ten={chu("ltBenT", "Luyện tập {kythi}").replace("{kythi}", ky)}
        phu={chu("ltBenS", "Chọn kỹ năng, chọn bài")}
      />
      {kn.length > 1 ? (
        <nav
          className="flex gap-1.5 px-3 pt-3"
          aria-label={chu("ltBenKn", "Chọn kỹ năng")}
        >
          {kn.map((x) => {
            const m = A.skMeta(x.k);
            return (
              <a
                key={x.k}
                href={x.href}
                data-guard={chan}
                aria-current={x.k === k ? "page" : undefined}
                className={
                  "flex-1 min-w-0 flex flex-col items-center gap-0.5 py-2 rounded-10 border text-13 font-semibold no-underline " +
                  (x.k === k
                    ? "bg-acT border-transparent text-acI"
                    : "bg-card border-line text-ink hover:bg-soft2")
                }
              >
                <Icon ve={m.icon} s={18} />
                {m.name}
              </a>
            );
          })}
        </nav>
      ) : null}
      <div className="flex flex-col gap-2 p-3">
        {ds.map((x, i) => {
          const on = x.id === nay;
          return (
            <a
              key={x.id}
              href={x.href}
              data-guard={chan}
              aria-current={on ? "page" : undefined}
              className={
                "bai flex gap-2.5 rounded-12 px-3 py-2.5 border text-ink no-underline " +
                (on
                  ? "bg-acT border-transparent"
                  : "bg-card border-line hover:bg-soft2")
              }
            >
              <span
                className={
                  O_SO +
                  (on
                    ? "bg-ac text-white border-transparent"
                    : x.xong
                      ? "bg-grn text-white border-transparent"
                      : "bg-card border-line2")
                }
              >
                {x.khoa ? <Icon ve="lock" s={13} /> : i + 1}
              </span>
              <span className="flex-1 min-w-0">
                <b className="block text-14 font-semibold leading-[1.35]">
                  {x.ten}
                </b>
                <small className="block text-12 text-mute mt-0.5">{x.phu}</small>
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}

/* ---------- Chân thẻ ---------- */
export function ChanDe({
  lui,
  chu: c,
  children,
}: {
  lui?: (() => void) | null; /* undefined: không có nút Quay lại; null: có mà chưa bấm được */
  chu?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="kd-chan mk-foot">
      {lui !== undefined ? (
        <button
          type="button"
          className="btn b-q kd-lui"
          data-act="prevtab"
          disabled={!lui}
          onClick={lui || undefined}
        >
          <Icon ve="back" s={17} />
          <span>{chu("mkLui", "Quay lại")}</span>
        </button>
      ) : null}
      <span className="muted">{c}</span>
      {children}
    </div>
  );
}

/* ---------- Bảng nghe ---------- */
/* Câu đang đọc (rl.js, A.rl.soi báo mỗi khi đổi) */
export function useCauNay() {
  const [q, dat] = useState<string | null>(A.rl.nay || null);
  useLayoutEffect(() => {
    const f = () => dat(A.rl.nay || null);
    f();
    document.addEventListener("rl-cau", f);
    return () => document.removeEventListener("rl-cau", f);
  }, []);
  return q;
}
const CAO = [30, 45, 60, 40, 85, 55, 95, 70, 40, 60, 78, 50, 88, 62, 42, 72, 58, 100, 66, 46, 80, 54, 92, 48, 68, 56, 84, 38, 62, 44];
export const SongAm = ({ chay }: { chay: boolean }) => (
  <div className={"kd-song" + (chay ? " chay" : "")} aria-hidden="true">
    {CAO.map((h, i) => (
      <i key={i} style={{ height: h + "%" }} />
    ))}
  </div>
);
/* Bé đeo tai nghe: tai nghe vẽ đè lên bé đang chọn, bé nào cũng nằm trong ô 56 */
const BeNghe = () => (
  <span className="kd-be">
    <Be mood="happy" s={104} />
    <svg viewBox="0 0 56 56" aria-hidden="true">
      <path d="M4 31C4 15 14 9 28 9s24 6 24 22" fill="none" stroke="#262B35" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="0" y="27" width="9" height="15" rx="4.5" fill="#262B35" />
      <rect x="47" y="27" width="9" height="15" rx="4.5" fill="#262B35" />
    </svg>
  </span>
);
export type DoanNgheDe = {
  g: string | number;
  ten: string;
  nhan: string; /* chữ cho máy đọc màn hình */
  cau: (string | number)[]; /* câu hỏi dùng đoạn này */
};
/* Một bảng nghe cho cả phần: hiện đoạn đang phát, không phát gì thì đoạn của câu đang đọc. Thi thật cũng vậy: đề nằm một chỗ, tiếng ở một chỗ */
export function BangNghe({
  ds,
  dang,
  xem,
  bam,
  them,
}: {
  ds: DoanNgheDe[];
  dang: string | number | null;
  xem: (g: string | number) => { khoa: boolean; xong?: boolean; chu: string };
  bam: (g: string | number) => void;
  them?: ReactNode;
}) {
  const q = useCauNay(),
    d =
      ds.find((x) => x.g === dang) ||
      ds.find((x) => x.cau.some((c) => String(c) === q)) ||
      ds[0],
    on = d.g === dang,
    khac = dang != null && !on /* đang phát đoạn của phần khác (vừa chuyển phần) */,
    { khoa, xong, chu: c } = xem(d.g);
  return (
    <section className="kd-trai kd-nghe audio" aria-label={d.nhan}>
      <BeNghe />
      <div className="kd-nghe-c" aria-live="polite">
        <b>{d.ten}</b>
        <span>{khac ? chu("mkNgheKhac", "Đoạn ở phần trước đang phát, bạn đợi hết đoạn nhé") : c}</span>
      </div>
      <button
        type="button"
        className={"play" + (on ? " on" : "") + (xong && !on ? " xong" : "")}
        data-play={d.g}
        disabled={khoa || khac}
        aria-label={d.nhan}
        onClick={() => bam(d.g)}
      >
        <Icon ve={on ? (khoa ? "volume" : "stop") : xong ? "check" : "play"} s={28} />
      </button>
      <SongAm chay={on || khac} />
      {them}
    </section>
  );
}

/* ---------- Phần Nói ---------- */
/* Vòng đếm giờ, sóng âm, nút thu to: dùng chung Thi thử và Luyện tập */
export function BangNoi({
  M,
  id,
  con,
  tong,
  pha,
  nut,
  nhac,
  bam,
  ma,
  children,
}: {
  M: May;
  id: string;
  con: () => number;
  tong: number; /* số giây của lượt đang chạy */
  pha: "cho" | "chuan-bi" | "noi" | "xong";
  nut: string;
  nhac: string;
  bam: () => void;
  ma: Record<string, string>;
  children?: ReactNode;
}) {
  useNhip(M);
  const v = Math.max(0, Math.min(1, tong ? con() / tong : 0));
  return (
    <div className={"kd-noi " + pha}>
      <div className="kd-vong" style={{ "--p": v } as CSSProperties}>
        <svg viewBox="0 0 132 132" aria-hidden="true">
          <circle cx="66" cy="66" r="59" pathLength="1" />
          <circle cx="66" cy="66" r="59" pathLength="1" />
        </svg>
        <span>
          <DongHo M={M} id={id} cls="clock" con={con} thap={(n) => pha === "noi" && n <= 5} />
          <small>
            {pha === "chuan-bi"
              ? chu("mkNoiCb", "chuẩn bị")
              : pha === "noi"
                ? chu("mkNoiCon", "còn lại")
                : chu("mkNoiDe", "để nói")}
          </small>
        </span>
      </div>
      <SongAm chay={pha === "noi"} />
      <button type="button" className="kd-mic" {...ma} aria-label={nut} onClick={bam}>
        <Icon ve={pha === "noi" ? "stop" : "mic"} s={28} />
      </button>
      <b className="text-15 font-semibold">{nut}</b>
      <span className="hint text-14 text-mute text-center">{nhac}</span>
      {children}
    </div>
  );
}
/* ---------- Phần Viết ---------- */
export function OViet({
  n,
  min,
  id,
  children,
}: {
  n: number;
  min: number;
  id: string;
  children: ReactNode; /* textarea */
}) {
  return (
    <div className="kd-viet">
      {children}
      <div className="kd-viet-c">
        <b className={"wc" + (n >= min ? " ok" : "")} id={id}>
          {`${n} / ${min} từ`}
        </b>
        <span className="kd-tien" aria-hidden="true">
          <i style={{ width: Math.min(100, (n / Math.max(1, min)) * 100) + "%" }} />
        </span>
        <small>{chu("mkTuLuu", "Bài làm tự lưu")}</small>
      </div>
    </div>
  );
}
