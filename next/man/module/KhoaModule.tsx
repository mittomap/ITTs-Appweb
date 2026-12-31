import { A, type MaModule } from "../nen/app";
import { Icon, kieu } from "../nen/chung";
import type { Mo } from "../nen/man";

/* Module là phần mua thêm mà người đang xem chưa có (A.modCo ở src/js/views/modules.js). Hiện chỉ gặp trong bản học thử, khi không chọn module đó ở màn chọn lúc vào */
export function khoaModule(id: MaModule): Mo | null {
  if (A.modCo(id)) return null;
  const M = A.MODULES[id],
    thu = !!A.auth?.trial,
    moi =
      thu &&
      A.auth?.tryAi === "moi"; /* chưa có gói app thì không mua thêm được */
  return {
    title: M.name,
    crumb: ["#/module", "Module khác"],
    than: (
      <section
        className="card pad mx-auto flex max-w-[640px] flex-col items-start gap-3"
        data-khoamod={id}
        style={kieu({ "--mc": M.color, "--mt": M.tint })}
      >
        <span className="grid size-14 place-items-center rounded-16 bg-[color:var(--mt)] text-[color:var(--mc)]">
          <Icon ve={A.modHinh(id)} s={28} />
        </span>
        <span className="tag t-gray self-start">{A.uiTx("modThem", {})}</span>
        <h2 className="m-0 text-24">
          {M.name}
          {A.modGia(id) ? (
            <span className="ml-2.5 text-18 font-semibold text-ink2">
              {A.money(A.modGia(id))}
            </span>
          ) : null}
        </h2>
        <p className="m-0 text-ink2">
          {A.uiTx(moi ? "tryChThemMoi" : thu ? "modThemThu" : "modThemS", {})}
        </p>
        <ul className="m-0 flex flex-col gap-2 p-0 [list-style:none]">
          {[M.desc].concat(M.tips || []).map((x) => (
            <li key={x} className="flex items-start gap-2 leading-[1.45]">
              <span className="flex-none pt-0.5 text-[color:var(--mc)]">
                <Icon ve="check" s={16} />
              </span>
              {x.replace(/\{n\}/g, String(A.modTotal(id)))}
            </li>
          ))}
        </ul>
        <div className="mt-1 flex flex-wrap gap-2.5">
          {thu && moi ? (
            <button type="button" className="btn b-r" data-thuchon="">
              {A.uiTx("tryDoiHv", {})}
            </button>
          ) : thu ? (
            <button type="button" className="btn b-r" data-thumod={id}>
              {A.uiTx("modThemMo", {})}
            </button>
          ) : (
            <button
              type="button"
              className="btn b-r"
              onClick={() => A.zaloAsk({ topic: M.name })}
            >
              <Icon ve="chat" s={16} />
              {" " + A.uiTx("modThemHoi", {})}
            </button>
          )}
          <a className="btn b-o" href="#/module">
            {A.uiTx("modThemVe", {})}
          </a>
        </div>
      </section>
    ),
  };
}
