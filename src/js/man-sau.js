/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Các màn viết bằng React còn lại, mã nguồn: next/man/sau.ts · biểu tượng Fc*: Flat Color Icons (icons8, MIT) qua react-icons (MIT) · dấu 7676aaa7382a286f */
"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // chung:nen/app
  var require_app = __commonJS({
    "chung:nen/app"(exports, module) {
      module.exports = window.ITTS_MAN["nen/app"];
    }
  });

  // chung:nen/chung
  var require_chung = __commonJS({
    "chung:nen/chung"(exports, module) {
      module.exports = window.ITTS_MAN["nen/chung"];
    }
  });

  // chung:nen/man
  var require_man = __commonJS({
    "chung:nen/man"(exports, module) {
      module.exports = window.ITTS_MAN["nen/man"];
    }
  });

  // nen:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "nen:react/jsx-runtime"(exports, module) {
      module.exports = window.ITTS_REACT["react/jsx-runtime"];
    }
  });

  // nen:react
  var require_react = __commonJS({
    "nen:react"(exports, module) {
      module.exports = window.ITTS_REACT["react"];
    }
  });

  // chung:nen/html
  var require_html = __commonJS({
    "chung:nen/html"(exports, module) {
      module.exports = window.ITTS_MAN["nen/html"];
    }
  });

  // chung:lo-trinh/manh
  var require_manh = __commonJS({
    "chung:lo-trinh/manh"(exports, module) {
      module.exports = window.ITTS_MAN["lo-trinh/manh"];
    }
  });

  // chung:nen/DongKyThi
  var require_DongKyThi = __commonJS({
    "chung:nen/DongKyThi"(exports, module) {
      module.exports = window.ITTS_MAN["nen/DongKyThi"];
    }
  });

  // nen:react-dom
  var require_react_dom = __commonJS({
    "nen:react-dom"(exports, module) {
      module.exports = window.ITTS_REACT["react-dom"];
    }
  });

  // chung:nen/TheChan
  var require_TheChan = __commonJS({
    "chung:nen/TheChan"(exports, module) {
      module.exports = window.ITTS_MAN["nen/TheChan"];
    }
  });

  // man/module/ModuleKhac.tsx
  var import_app = __toESM(require_app());
  var import_chung = __toESM(require_chung());
  var import_man = __toESM(require_man());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function The({ id, hinh, nhan, dau: dau2 }) {
    const M = import_app.A.MODULES[id], co = import_app.A.modCo(id);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "article",
      {
        className: "card mod-card flex flex-col overflow-hidden p-0",
        "data-mod": id,
        "data-tour-at": dau2 ? "mod-mua" : void 0,
        style: (0, import_chung.kieu)({ "--mc": M.color }),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mod-art [&_span]:text-44 [&_span]:font-extrabold [&_span]:leading-none [&_span]:grid [&_span]:place-items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_chung.Icon, { ve: hinh, s: 48 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: nhan })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mod-body flex flex-col gap-2.5 px-5 py-4.5 flex-1 [&_h3]:text-20 [&_p]:m-0 [&_p]:text-14", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: M.name }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "muted", children: M.desc }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-3 flex-wrap mt-auto pt-3 [border-top:1px_dashed_var(--line2)]", children: [
              co ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-14 font-semibold text-ink2", children: import_app.A.modSo(M) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tag t-gray", children: import_app.A.uiTx("modThem", {}) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "btn " + (co ? "b-r" : "b-o"), href: M.href, children: co ? (0, import_app.chu)("modGo", "Vào học") : import_app.A.uiTx("modThemXem", {}) })
            ] })
          ] })
        ]
      }
    );
  }
  var NHAN = {
    vocab: "Hình · nghĩa · câu ví dụ",
    dict: "Nghe · gõ · so đáp án",
    type: "60 từ/phút",
    shadow: "Nghe · nói theo · nghe lại",
    phrase: "I look forward to…",
    pic: "apple · dog · bicycle"
  };
  function ModuleKhac() {
    (0, import_man.useDuLieu)();
    const DS = import_app.A.modDs(), d = DS.find((M) => !import_app.A.modCo(M.id)) || DS[0];
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mod-grid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4", children: DS.map((M) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(The, { dau: M === d, id: M.id, hinh: import_app.A.modHinh(M.id), nhan: NHAN[M.id] || "" }, M.id)) });
  }
  (0, import_man.dangKy)("more", () => ({ title: "Module khác", edit: () => import_app.A.url.more(), than: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModuleKhac, {}) }));

  // man/module/TuVung.tsx
  var import_react = __toESM(require_react());
  var import_app3 = __toESM(require_app());
  var import_chung3 = __toESM(require_chung());
  var import_html = __toESM(require_html());
  var import_man2 = __toESM(require_man());

  // man/module/KhoaModule.tsx
  var import_app2 = __toESM(require_app());
  var import_chung2 = __toESM(require_chung());
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  function khoaModule(id) {
    var _a, _b;
    if (import_app2.A.modCo(id)) return null;
    const M = import_app2.A.MODULES[id], thu = !!((_a = import_app2.A.auth) == null ? void 0 : _a.trial), moi2 = thu && ((_b = import_app2.A.auth) == null ? void 0 : _b.tryAi) === "moi";
    return {
      title: M.name,
      crumb: ["#/module", "Module khác"],
      than: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "section",
        {
          className: "card pad mx-auto flex max-w-[640px] flex-col items-start gap-3",
          "data-khoamod": id,
          style: (0, import_chung2.kieu)({ "--mc": M.color }),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "grid size-14 place-items-center rounded-16 bg-[color:var(--soft)] text-[color:var(--mc)]", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: import_app2.A.modHinh(id), s: 28 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "tag t-gray self-start", children: import_app2.A.uiTx("modThem", {}) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h2", { className: "m-0 text-24", children: [
              M.name,
              import_app2.A.modGia(id) ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "ml-2.5 text-18 font-semibold text-ink2", children: import_app2.A.money(import_app2.A.modGia(id)) }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "m-0 text-ink2", children: import_app2.A.uiTx(moi2 ? "tryChThemMoi" : thu ? "modThemThu" : "modThemS", {}) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("ul", { className: "m-0 flex flex-col gap-2 p-0 [list-style:none]", children: [M.desc].concat(M.tips || []).map((x) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("li", { className: "flex items-start gap-2 leading-[1.45]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "flex-none pt-0.5 text-[color:var(--mc)]", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "check", s: 16 }) }),
              x.replace(/\{n\}/g, String(import_app2.A.modTotal(id)))
            ] }, x)) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "mt-1 flex flex-wrap gap-2.5", children: [
              thu && moi2 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "btn b-r", "data-thuchon": "", children: import_app2.A.uiTx("tryDoiHv", {}) }) : thu ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "btn b-r", "data-thumod": id, children: import_app2.A.uiTx("modThemMo", {}) }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
                "button",
                {
                  type: "button",
                  className: "btn b-r",
                  onClick: () => import_app2.A.zaloAsk({ topic: M.name }),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_chung2.Icon, { ve: "chat", s: 16 }),
                    " " + import_app2.A.uiTx("modThemHoi", {})
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: "btn b-o", href: import_app2.A.url.more(), children: import_app2.A.uiTx("modThemVe", {}) })
            ] })
          ]
        }
      )
    };
  }

  // man/module/TuVung.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var so = () => {
    const s = import_app3.A.store.get();
    return s.notebook = s.notebook || {};
  };
  var Cong = () => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 5v14M5 12h14" }) });
  var Loa = () => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M4 9h4l5-4v14l-5-4H4z" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" })
  ] });
  var locNho = "all";
  var timNho = "";
  var CAP = ["A1", "A2", "B1", "B2", "C1", "C2"];
  function DanhSach() {
    (0, import_man2.useDuLieu)();
    const [loc2, setLoc] = (0, import_react.useState)(locNho), [tim2, setTim] = (0, import_react.useState)(timNho), giu = (0, import_man2.useGiuCho)(), luu = new Set(import_app3.A.VTOPICS.flatMap((x) => x.words.map((w) => w[0])).filter((w) => so()[w])).size, q = tim2.trim().toLowerCase(), khop = (t9) => t9.name.toLowerCase().includes(q) || t9.words.some((w) => w[0].toLowerCase().startsWith(q) || q.length > 1 && w[5].toLowerCase().includes(q)), ds = import_app3.A.VTOPICS.map((t9, i) => ({ t: t9, i })).filter(({ t: t9 }) => (loc2 === "all" || t9.level === loc2) && (!q || khop(t9)));
    if (q) ds.sort((a, b) => Number(b.t.name.toLowerCase().includes(q)) - Number(a.t.name.toLowerCase().includes(q)));
    const luoi = (0, import_man2.useLuoi)(), P = import_app3.A.pager("vtopics", ds, { per: luoi.per, key: loc2 + q, don: "pgkChuDe" });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "stack vt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.TenTrangKhach, { ten: import_app3.A.MODULES.vocab.name }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row v-tools gap-3 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "filters", role: "group", "aria-label": "Trình độ", children: ["all", ...CAP].map((k) => {
          const n = k === "all" ? import_app3.A.VTOPICS.length : import_app3.A.VTOPICS.filter((t9) => t9.level === k).length;
          return n ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { "data-lvl": k, "aria-pressed": loc2 === k, onClick: (e) => giu(e.currentTarget, () => setLoc(locNho = k)), children: [
            (k === "all" ? "Tất cả" : k) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: n })
          ] }, k) : null;
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "input",
            {
              className: "v-search",
              type: "search",
              placeholder: (0, import_app3.chu)("vtFind", "Tìm chủ đề hoặc từ"),
              "aria-label": (0, import_app3.chu)("vtFind", "Tìm chủ đề hoặc từ"),
              value: tim2,
              onChange: (e) => setTim(timNho = e.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { className: "btn b-o btn-sm", href: import_app3.A.url.notebook(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "cards", s: 16 }),
            " Sổ tay của tôi" + (luu ? ` (${luu})` : "")
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "vt-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5 max-759:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] max-759:gap-3", "data-pgl": "vtopics", ref: luoi.ref, children: P.rows.map(({ t: t9 }) => {
        const n = t9.words.filter((w) => so()[w[0]]).length, N = t9.words.length;
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { className: "vt-card flex flex-col rounded-18 bg-card border border-line overflow-hidden no-underline text-ink [box-shadow:0_6px_18px_rgba(15,23,42,.06)] [transition:transform_.15s,box-shadow_.15s] hover:[transform:translateY(-3px)] hover:[box-shadow:0_12px_26px_rgba(15,23,42,.1)]", href: import_app3.A.url.vocab(t9.id), children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative aspect-[400/190] overflow-hidden bg-soft", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.AnhKho, { u: t9.img, w: 640, cls: "vt-cover" }),
            t9.level ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "vt-lvl absolute top-2.5 right-2.5 w-11 h-11 rounded-[50%] grid place-items-center font-extrabold text-15 text-redI max-759:w-9 max-759:h-9 max-759:text-13 max-759:top-2 max-759:right-2 bg-[color-mix(in_srgb,var(--card)_94%,transparent)] [border:0] [box-shadow:0_1px_4px_rgba(15,23,42,.18)]", children: t9.level }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "vt-body flex flex-col gap-1 px-4.5 pt-4 pb-4.5 flex-1 max-759:p-3 [&_h3]:text-19 [&_h3]:leading-[1.3] max-759:[&_h3]:text-16", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: t9.name }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-3 mt-auto pt-3.5 text-14 text-mute font-semibold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "flex-1 h-1.5 rounded-full bg-redT overflow-hidden [&_i]:block [&_i]:h-full [&_i]:bg-red [&_i]:rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { style: { width: Math.round(n / N * 100) + "%" } }) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: `${n}/${N}` })
            ] })
          ] })
        ] }, t9.id);
      }) }),
      ds.length ? null : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("section", { className: "card pad empty", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "muted", children: import_app3.A.uiTx("vtNone", { q: tim2.trim() }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_html.Html, { h: P.html })
    ] });
  }
  function MotTopic({ t: t9 }) {
    const ve3 = (0, import_man2.useDuLieu)(), giu = (0, import_man2.useGiuCho)(), S = so(), n = t9.words.filter((w) => S[w[0]]).length, du2 = n === t9.words.length, nhanDu = du2 ? "Bỏ tất cả khỏi sổ tay" : "Thêm tất cả vào sổ tay";
    const doi = (w, nut) => {
      const K = so();
      if (K[w]) delete K[w];
      else {
        K[w] = t9.id;
        import_app3.A.toast(`Đã thêm "${w}" vào sổ tay`);
      }
      import_app3.A.store.save();
      giu(nut, ve3);
    };
    const doiHet = (nut) => {
      const K = so();
      t9.words.forEach((w) => {
        if (du2) delete K[w[0]];
        else K[w[0]] = t9.id;
      });
      import_app3.A.store.save();
      import_app3.A.toast(du2 ? "Đã bỏ cả topic khỏi sổ tay" : `Đã thêm ${t9.words.length} từ vào sổ tay`);
      giu(nut, ve3);
    };
    const trong = /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "muted", children: "–" });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "stack vt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.TenTrangKhach, { ten: t9.name, ve: [import_app3.A.url.vocab(), "Bộ sưu tập từ vựng"] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row v-tools gap-3 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-14 font-semibold text-ink2", children: `${t9.level ? "Trình độ " + t9.level + " · " : ""}Đã lưu ${n}/${t9.words.length} từ vào sổ tay` }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "row gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.TocDoDoc, {}),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { className: "btn b-o btn-sm", href: import_app3.A.url.notebook(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "cards", s: 16 }),
            " Sổ tay của tôi"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "vt-table-wrap", tabIndex: 0, "aria-label": "Bảng từ vựng", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("table", { className: "vt-table w-full [border-collapse:collapse] leading-[1.5] max-759:block min-w-[1180px] text-14 max-759:min-w-0 [&_td:last-child]:[border-right:0] max-759:[&_thead]:block max-759:[&_tbody]:flex max-759:[&_tbody]:flex-col max-759:[&_tbody]:gap-3 max-759:[&_td]:[border:0] max-759:[&_td]:p-0 max-759:[&_td]:text-left", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { className: "c-add", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              className: "vt-plus head" + (du2 ? " on" : ""),
              "data-nball": "",
              "aria-label": nhanDu,
              title: nhanDu,
              onClick: (e) => doiHet(e.currentTarget),
              children: du2 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "check", s: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Cong, {})
            }
          ) }),
          ["Từ", "Hình", "Nghĩa tiếng Anh", "Nghĩa tiếng Việt", "Cấp độ", "Trái nghĩa", "Đồng nghĩa", "Ví dụ"].map((x) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("th", { children: x }, x))
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("tbody", { children: t9.words.map(([w, loai2, ipa, hinh, en, vi, muc, trai, dong, vd], i) => {
          const co = !!S[w];
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("tr", { className: co ? "on" : "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "c-add", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                className: "vt-plus" + (co ? " on" : ""),
                "data-nb": w,
                "aria-pressed": co,
                "aria-label": `${co ? "Bỏ khỏi" : "Thêm vào"} sổ tay: ${w}`,
                onClick: (e) => doi(w, e.currentTarget),
                children: co ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.Icon, { ve: "check", s: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Cong, {})
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "c-word", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "vt-w flex items-center justify-between gap-2.5 [&_b]:block [&_b]:text-18 [&_b]:text-ink [&_em]:not-italic [&_em]:font-semibold [&_em]:text-mute [&_em]:text-15 max-759:[&_b]:text-17", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("b", { children: [
                  w + " ",
                  loai2 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("em", { children: `(${loai2})` }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "ipa", children: ipa })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "vt-say", "data-say": w, "aria-label": "Nghe " + w, onClick: () => import_app3.A.tts.play(w), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Loa, {}) })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { className: "c-img", children: hinh ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_chung3.AnhKho, { u: hinh, w: 256, cls: "vt-pic", alt: "Hình minh họa " + w }) : null }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { "data-h": "Nghĩa (Anh)", className: "c-en", children: en }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { "data-h": "Nghĩa (Việt)", className: "c-vi", children: vi }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { "data-h": "Cấp độ", className: "c-lvl", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: muc }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { "data-h": "Trái nghĩa", children: trai || trong }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { "data-h": "Đồng nghĩa", children: dong ? dong.split(", ").map((x, j) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react.Fragment, { children: [
              j ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}) : null,
              x
            ] }, j)) : trong }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("td", { "data-h": "Ví dụ", className: "c-ex", children: vd })
          ] }, i);
        }) })
      ] }) })
    ] });
  }
  (0, import_man2.dangKy)("vocab", (id) => {
    const khoa = khoaModule("vocab");
    if (khoa) return khoa;
    const t9 = id ? import_app3.A.vtopic(id) : void 0;
    if (id && !t9) return null;
    return t9 ? { title: t9.name, crumb: [import_app3.A.url.vocab(), "Bộ sưu tập từ vựng"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(MotTopic, { t: t9 }) } : { title: "Bộ sưu tập từ vựng", crumb: [import_app3.A.url.more(), "Module khác"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DanhSach, {}) };
  });

  // man/module/SoTayTu.tsx
  var import_react2 = __toESM(require_react());
  var import_app4 = __toESM(require_app());
  var import_chung4 = __toESM(require_chung());
  var import_html2 = __toESM(require_html());
  var import_man3 = __toESM(require_man());
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var KHOA = "itts-vocab";
  var nguon = (v) => v.topic ? "Chủ đề " + v.topic : "Bài " + v.sno;
  var luuSet = () => new Set(Object.keys(import_app4.A.store.get().notebook || {}).map((w) => w.toLowerCase()));
  var thuoc = () => {
    const s = import_app4.A.store.get();
    return s.vocab = s.vocab || {};
  };
  var nho = () => {
    try {
      return JSON.parse(sessionStorage.getItem(KHOA) || "{}");
    } catch {
      return {};
    }
  };
  function SoTayTu() {
    const ve3 = (0, import_man3.useDuLieu)(), giu = (0, import_man3.useGiuCho)(), [N] = (0, import_react2.useState)(nho);
    const [loc2, setLoc] = (0, import_react2.useState)(N.filter || "all"), [tu, setTu] = (0, import_react2.useState)(() => N.src || (import_app4.A.vocabList().some((v) => luuSet().has(v.w.toLowerCase())) ? "luu" : "all")), [chon, setChon] = (0, import_react2.useState)(!!N.src), [xem2, setXem] = (0, import_react2.useState)(N.mode || "list"), [so2, setSo] = (0, import_react2.useState)(N.idx || 0), [tim2, setTim] = (0, import_react2.useState)(""), [lat, setLat] = (0, import_react2.useState)(false);
    (0, import_react2.useEffect)(() => {
      sessionStorage.setItem(KHOA, JSON.stringify({ filter: loc2, src: chon ? tu : void 0, mode: xem2, idx: so2 }));
    }, [loc2, tu, chon, xem2, so2]);
    const T2 = thuoc(), het = import_app4.A.vocabList(), LUU = luuSet(), tuLuu = (v) => LUU.has(v.w.toLowerCase()), nay = het.filter((v) => tu === "all" || (tu === "luu" ? tuLuu(v) : nguon(v) === tu)), k = nay.filter((v) => T2[v.w]).length, q = tim2.toLowerCase();
    const L = nay.filter(
      (v) => (loc2 === "all" || loc2 === "known" === !!T2[v.w]) && (!q || (v.w + " " + v.m).toLowerCase().includes(q))
    );
    const veDau = () => {
      setSo(0);
      setLat(false);
    };
    const danhDau = (w, nut) => {
      const K = thuoc();
      if (K[w]) delete K[w];
      else K[w] = 1;
      import_app4.A.store.save();
      giu(nut, () => {
        if (xem2 === "cards" && K[w] && loc2 === "learning") setLat(false);
        ve3();
      });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.TenTrangKhach, { ten: "Sổ tay từ vựng", ve: [import_app4.A.url.vocab(), "Bộ sưu tập từ vựng"] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "v-mode flex", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sh-seg v-seg", role: "tablist", "aria-label": "Cách xem", children: [
        ["list", "Danh sách"],
        ["cards", "Flashcard"]
      ].map(([m, t9]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "button",
        {
          role: "tab",
          "data-mode": m,
          "aria-selected": xem2 === m,
          onClick: (e) => giu(e.currentTarget, () => {
            setXem(m);
            veDau();
          }),
          children: t9
        },
        m
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row v-tools gap-3 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "filters", role: "group", "aria-label": "Lọc", children: [
          ["all", "Tất cả", nay.length],
          ["learning", "Đang học", nay.length - k],
          ["known", "Đã thuộc", k]
        ].map(([f, t9, n]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            "data-filter": f,
            "aria-pressed": loc2 === f,
            onClick: (e) => giu(e.currentTarget, () => {
              setLoc(f);
              veDau();
            }),
            children: [
              t9 + " ",
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: n })
            ]
          },
          f
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", style: { gap: 10 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "select",
            {
              className: "v-search min-w-36 pr-2.5",
              "data-src": "",
              "aria-label": "Nguồn từ",
              value: tu,
              onChange: (e) => {
                const v = e.target.value;
                giu(e.target, () => {
                  setTu(v);
                  setChon(true);
                  veDau();
                });
              },
              children: ["all", ...tu === "luu" || het.some(tuLuu) ? ["luu"] : [], ...new Set(het.map(nguon))].map((x) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: x, children: x === "all" ? "Tất cả nguồn" : x === "luu" ? "Từ bạn đã lưu" : x }, x))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              className: "v-search",
              "data-q": "",
              placeholder: "Tìm từ hoặc nghĩa...",
              value: tim2,
              "aria-label": "Tìm từ",
              onChange: (e) => {
                setTim(e.target.value);
                setSo(0);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.TocDoDoc, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { id: "v-body", children: !L.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "card pad empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Be, { mood: "happy", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: "Không có từ nào khớp. Bạn thử bỏ bớt bộ lọc nhé." })
      ] }) : xem2 === "cards" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        TheLat,
        {
          L,
          so: Math.min(so2, L.length - 1),
          lat,
          setLat,
          sang: (n, nut) => giu(nut, () => {
            import_app4.A.tts.stop();
            setSo(n);
            setLat(false);
          }),
          danhDau
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DanhSach2, { L, khoa: [loc2, tu, tim2].join("|"), danhDau }) })
    ] });
  }
  function DanhSach2({ L, khoa, danhDau }) {
    (0, import_man3.useDuLieu)();
    const P = import_app4.A.pager("vocab", L, { per: import_app4.A.pagerPer() * 2, key: khoa, don: "pgkTu" }), T2 = thuoc();
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "card p-0 overflow-hidden", "data-pgl": "vocab", children: P.rows.map((v) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "v-row flex items-center gap-3.5 px-4.5 py-3 [border-bottom:1px_solid_var(--line)] last:[border-bottom:0] max-640:px-3.5 max-640:py-3 max-640:gap-2.5" + (T2[v.w] ? " known" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "v-say", "data-say": v.w, "aria-label": "Nghe " + v.w, onClick: () => import_app4.A.tts.play(v.w), children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "headphones", s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "v-tx flex-1 flex flex-col min-w-0 [&_span]:text-14 [&_span]:text-ink2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: v.w }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: v.m }),
          v.ex ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: v.ex }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-12 font-semibold text-mute bg-soft2 rounded-full px-2.5 py-0.75 flex-none max-640:hidden", children: nguon(v) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "v-k flex-none text-13 font-semibold border-[1.5px] border-line2 bg-card text-ink2 rounded-10 px-3 py-1.75 cursor-pointer inline-flex gap-1 items-center", "data-known": v.w, "aria-pressed": !!T2[v.w], onClick: (e) => danhDau(v.w, e.currentTarget), children: T2[v.w] ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "check", s: 15 }),
          " Đã thuộc"
        ] }) : "Đánh dấu thuộc" })
      ] }, v.w)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html2.Html, { h: P.html })
    ] });
  }
  function TheLat({
    L,
    so: so2,
    lat,
    setLat,
    sang,
    danhDau
  }) {
    const v = L[so2], hinh = import_app4.A.wordArt(v.w, v.topic || "Bài " + v.sno), da = !!thuoc()[v.w];
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-col items-center gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          className: "vflash relative w-[min(520px,100%)] h-65 [border:0] p-0 [background:none] [perspective:1000px] cursor-pointer [font:inherit] [&_b]:text-30 [&_b]:text-ink [&_small]:text-14 [&_small]:text-mute [&_em]:text-13 [&_em]:text-mute" + (lat ? " on" : "") + (hinh.own ? "" : " fc-topic"),
          "data-pic": hinh.pic,
          "data-flip": "",
          "aria-label": "Lật thẻ",
          onClick: () => setLat(!lat),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "f-front", children: [
              v.img ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { className: "vf-wm", "aria-hidden": "true", children: hinh.pic }),
              v.img ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.AnhKho, { u: v.img, w: 256, cls: "vf-img" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { className: "vf-pic max-600:text-44", "aria-hidden": "true", children: hinh.pic }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: v.topic ? nguon(v) : `${nguon(v)} · ${v.stitle}` }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: v.w }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("em", { children: "Bấm để xem nghĩa" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "f-back", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { lang: "en", children: v.w }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.NghiaThe, { m: v.m }) }),
              v.ex ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: v.ex }) : null
            ] })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "vflash-ctl flex gap-2.5 items-center flex-wrap justify-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn b-o", "data-nav": "-1", disabled: !so2, onClick: (e) => sang(so2 - 1, e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "back" }),
          " Trước"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "muted", children: `${so2 + 1}/${L.length}` }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn b-o", "data-say": v.w, onClick: () => import_app4.A.tts.play(v.w), children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "headphones", s: 16 }),
          " Nghe"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.TocDoDoc, {}),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "btn " + (da ? "b-g" : "b-o"), "data-known": v.w, onClick: (e) => danhDau(v.w, e.currentTarget), children: da ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "check", s: 15 }),
          " Đã thuộc"
        ] }) : "Đã thuộc" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn b-r", "data-nav": "1", disabled: so2 >= L.length - 1, onClick: (e) => sang(so2 + 1, e.currentTarget), children: [
          "Tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_chung4.Icon, { ve: "next", s: 16 })
        ] })
      ] })
    ] });
  }
  (0, import_man3.dangKy)("vocabMine", () => ({
    title: "Sổ tay từ vựng",
    crumb: [import_app4.A.url.vocab(), "Bộ sưu tập từ vựng"],
    edit: () => "#/tu-theo-chu-de",
    than: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SoTayTu, {})
  }));

  // man/module/LuyenGo.tsx
  var import_react3 = __toESM(require_react());
  var import_app5 = __toESM(require_app());
  var import_chung5 = __toESM(require_chung());
  var import_html3 = __toESM(require_html());
  var import_man4 = __toESM(require_man());
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var MUC = [
    ["short", "Câu ngắn"],
    ["para", "Đoạn văn"],
    ["essay", "Bài viết"]
  ];
  var NHO_MUC = "itts-write-lv";
  var chuan = (c) => c.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/\r/g, "");
  var tot = () => {
    const s = import_app5.A.store.get();
    return s.copyBest = s.copyBest || {};
  };
  var lichSu = () => {
    const s = import_app5.A.store.get();
    return s.copyHist = s.copyHist || {};
  };
  var tocDo = (text, giay) => Math.round(import_app5.A.words(text) / Math.max(giay, 1) * 60);
  var cungMuc = (lv) => import_app5.A.copyTexts().filter((x) => x.lv === lv);
  var demDung = (T2, U) => {
    let n = 0;
    for (let i = 0; i < T2.length && i < U.length; i++) if (U[i] === T2[i]) n++;
    return n;
  };
  function DanhSach3() {
    (0, import_man4.useDuLieu)();
    const [muc, setMuc] = (0, import_react3.useState)(() => sessionStorage.getItem(NHO_MUC) || "short"), giu = (0, import_man4.useGiuCho)(), bai = import_app5.A.copyTexts(), L = bai.filter((x) => x.lv === muc);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.TenTrangKhach, { ten: import_app5.A.MODULES.type.name }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TongKet, { bai }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "filters", children: MUC.map(([m, t9]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          "data-lv": m,
          "aria-pressed": muc === m,
          onClick: (e) => giu(e.currentTarget, () => {
            sessionStorage.setItem(NHO_MUC, m);
            setMuc(m);
          }),
          children: [
            t9 + " ",
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: bai.filter((x) => x.lv === m).length })
          ]
        },
        m
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "luoi g-other", children: L.map((x) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TheBai, { x }, x.id)) })
    ] });
  }
  function TheBai({ x }) {
    const k = "copy:" + x.id, b = tot()[k], n = (lichSu()[k] || []).length;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "card cp-item", "data-pick": x.id, onClick: () => (0, import_man4.di)(import_app5.A.url.write("copy", x.id)), children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: x.title }),
        b ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "check", s: 12 }),
          ` ${b.acc}% · ${(0, import_app5.mmss)(b.secs)}` + (n > 1 ? ` · ${n} lần` : "")
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "tag t-gray", children: `${import_app5.A.words(x.text)} từ` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { className: "muted", children: x.sub }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { children: x.text.slice(0, 110) + (x.text.length > 110 ? "…" : "") })
    ] });
  }
  var O = ({ ten, so: so2, duoi }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: so2 }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: duoi })
  ] });
  function TongKet({ bai }) {
    const L = Object.entries(lichSu()).filter(([k]) => k.startsWith("copy:"));
    if (!L.length) return null;
    let cao = 0, ten = "", luot2 = 0, tong = 0;
    L.forEach(([k, H2]) => {
      const x = bai.find((y2) => "copy:" + y2.id === k);
      if (x)
        H2.forEach((h) => {
          luot2++;
          tong += h.acc;
          const v = tocDo(x.text, h.secs);
          if (v > cao) {
            cao = v;
            ten = x.title;
          }
        });
    });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "cp-stats grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(O, { ten: "Tốc độ cao nhất", so: `${cao} từ/phút`, duoi: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(O, { ten: "Bài đã chép", so: L.length, duoi: `${luot2} lượt` }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(O, { ten: "Chính xác trung bình", so: `${Math.round(tong / Math.max(luot2, 1))}%`, duoi: "Chép theo mẫu" })
    ] });
  }
  var DoanMau = (0, import_react3.memo)(function DoanMau2({ T: T2, U }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "cp-model text-19 leading-[1.8] whitespace-pre-wrap px-4.5 py-4 rounded-14 bg-soft2 border border-line text-mute tracking-[.01em]", id: "cp-model", "aria-label": "Đoạn mẫu", children: T2.split("").map((c, i) => {
      const ch = c === "\n" ? "↵\n" : c;
      if (i < U.length)
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: U[i] === c ? "c-ok" : "c-no", children: ch }, i);
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: i === U.length ? "c-cur" : "", children: ch }, i);
    }) });
  });
  function ChepBai({ x }) {
    const T2 = chuan(x.text), [go, setGo] = (0, import_react3.useState)(""), [giay, setGiay] = (0, import_react3.useState)(0), [soGoiY, setSoGoiY] = (0, import_react3.useState)(0), [goiY, setGoiY] = (0, import_react3.useState)(null), [xong, setXong] = (0, import_react3.useState)(null), [chay, setChay] = (0, import_react3.useState)(false);
    const t0 = (0, import_react3.useRef)(0), dem = (0, import_react3.useRef)(0), o2 = (0, import_react3.useRef)(null), U = chuan(go), dung = demDung(T2, U), n = Math.min(U.length, T2.length);
    const dungGio = () => {
      clearInterval(dem.current);
      dem.current = 0;
    };
    const batGio = () => {
      if (t0.current || xong) return;
      t0.current = Date.now();
      setChay(true);
      dem.current = window.setInterval(() => setGiay(Math.round((Date.now() - t0.current) / 1e3)), 500);
    };
    (0, import_man4.useChan)(chay && !xong ? "Bạn đang chép dở bài này. Nếu thoát ra, lượt này sẽ không được lưu." : null);
    (0, import_react3.useEffect)(
      () => () => {
        dungGio();
        import_app5.A.tts.stop();
      },
      []
    );
    const nhap = (v) => {
      if (xong) return;
      setGo(v);
      if (v) batGio();
      const V = chuan(v);
      if (V.length < T2.length) return;
      dungGio();
      const s = Math.max(1, Math.round((Date.now() - t0.current) / 1e3)), acc = Math.round(demDung(T2, V) / T2.length * 100), k = "copy:" + x.id, B = tot(), cu = B[k], H2 = lichSu();
      import_app5.A.tieng(acc >= 80 ? "ok" : "some");
      if (!cu || acc > cu.acc || acc === cu.acc && s < cu.secs) B[k] = { acc, secs: s };
      H2[k] = (H2[k] || []).concat({ acc, secs: s, hints: soGoiY, at: Date.now() }).slice(-30);
      (0, import_man4.tinhNgayHoc)();
      setGiay(s);
      setXong({ acc, giay: s });
    };
    const moGoiY = () => {
      var _a;
      let k = 0;
      while (k < U.length && U[k] === T2[k]) k++;
      let e = k;
      while (e < T2.length && T2[e] === " ") e++;
      while (e < T2.length && !/\s/.test(T2[e])) e++;
      const tu = T2.slice(k, e).trim(), lech = k < U.length;
      setSoGoiY(soGoiY + 1);
      setGoiY({ lech: lech ? k + 1 : 0, chu: tu || (lech ? T2.slice(k, k + 12) : "") });
      (_a = o2.current) == null ? void 0 : _a.focus();
    };
    const dapAn2 = () => {
      if (goiY === "dapan") {
        setGoiY(null);
        return;
      }
      setSoGoiY(soGoiY + 1);
      setGoiY("dapan");
    };
    const lamLai = () => {
      import_app5.A.tts.stop();
      dungGio();
      t0.current = 0;
      setChay(false);
      setGo("");
      setGiay(0);
      setSoGoiY(0);
      setGoiY(null);
      setXong(null);
    };
    const ve3 = () => {
      sessionStorage.setItem(NHO_MUC, x.lv);
      (0, import_man4.di)(import_app5.A.url.write("copy"));
    };
    const baiSau = () => {
      const L = cungMuc(x.lv), y2 = L[(L.findIndex((z) => z.id === x.id) + 1) % L.length];
      (0, import_man4.di)(import_app5.A.url.write("copy", y2.id));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "card pad cp flex flex-col gap-3.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn btn-sm b-o", "data-backlist": "", onClick: ve3, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "back" }),
          " Danh sách"
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "inline-flex items-center gap-1.5 font-bold [font-variant-numeric:tabular-nums] text-18 px-3.5 py-1.5 rounded-full bg-soft2", "aria-live": "off", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "clock", s: 18 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { id: "cp-time", children: (0, import_app5.mmss)(giay) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_html3.Html, { h: import_app5.A.buddyChips() }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "row", style: { alignItems: "flex-end" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "eyebrow", children: `${x.sub} · Chép theo mẫu` }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { style: { fontSize: 20 }, children: x.title })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn b-o btn-sm", "data-hint": "", onClick: moGoiY, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "bulb", s: 16 }),
            " Gợi ý"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn b-o btn-sm", "data-showans": "", onClick: dapAn2, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "check", s: 16 }),
            " Xem đáp án"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { id: "cp-hint", className: "cp-hint flex gap-2 items-start flex-wrap px-3.5 py-2.5 rounded-12 bg-[#FFF4D6] text-[#6B4A00] [&[hidden]]:hidden text-15", hidden: !goiY, children: goiY === "dapan" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Đáp án:" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "[flex-basis:100%] whitespace-pre-wrap text-16 leading-[1.6] text-ink", children: x.text })
      ] }) : goiY ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "bulb", s: 16 }),
        goiY.lech ? ` Bạn gõ lệch từ ký tự thứ ${goiY.lech}. Chữ đúng tiếp theo là: ` : " Từ tiếp theo: ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: goiY.chu })
      ] }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DoanMau, { T: T2, U }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "cp-bar flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { id: "cp-prog", style: { width: Math.round(n / T2.length * 100) + "%" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { id: "cp-stat", className: "muted", children: `${n}/${T2.length} ký tự` + (U || chay ? ` · ${n - dung} chỗ sai` : "") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        "textarea",
        {
          id: "cp-in",
          ref: o2,
          className: "cp-in",
          rows: x.lv === "short" ? 2 : x.lv === "para" ? 5 : 9,
          placeholder: "Gõ lại đoạn mẫu ở đây, đồng hồ chạy khi bạn bắt đầu gõ",
          spellCheck: false,
          autoComplete: "off",
          autoCapitalize: "off",
          value: go,
          readOnly: !!xong,
          onChange: (e) => nhap(e.target.value),
          onKeyDown: (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "v") e.preventDefault();
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "muted m-0 text-14", children: [
        "Trong đoạn mẫu, chữ bạn gõ đúng có màu ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { className: "text-grnI", children: "xanh" }),
        ", chữ sai có màu ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { className: "text-[#8A4B00]", children: "vàng" }),
        "."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { id: "cp-out", children: xong ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(KetQua, { x, acc: xong.acc, giay: xong.giay, goiY: soGoiY, lamLai, baiSau }) : null })
    ] });
  }
  function KetQua({
    x,
    acc,
    giay,
    goiY,
    lamLai,
    baiSau
  }) {
    const dinh = acc >= 95 && goiY === 0, kha = acc >= 80, loi2 = dinh ? giay < import_app5.A.words(x.text) * 2 ? "Vừa nhanh vừa chuẩn, quá đỉnh luôn!" : "Chép chuẩn từng chữ, giỏi lắm!" : acc >= 95 ? "Chuẩn rồi! Lần sau thử không dùng gợi ý nhé." : kha ? "Khá lắm rồi! Soát lại mấy chỗ tô vàng là chuẩn." : "Không sao đâu, chậm mà chắc. Thử lại lần nữa nhé, mình tin bạn làm được!";
    const L = lichSu()["copy:" + x.id] || [], g = L.map((h) => h.secs), nhanh = Math.min(...g), cham = Math.max(...g);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "cp-res " + (dinh ? "ok" : kha ? "mid" : "no"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Be, { mood: dinh ? "win" : kha ? "ok" : "sad", s: 72 }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: loi2 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "bd-tease italic text-14 opacity-85 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.LoiBe, { kieu: dinh ? "write" : kha ? "ok" : "tease", hat: giay }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "chips", style: { justifyContent: "flex-start", marginTop: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: `Độ chính xác ${acc}%` }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: `Thời gian ${(0, import_app5.mmss)(giay)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: `${tocDo(x.text, giay)} từ/phút` }),
          goiY ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: `Dùng ${goiY} gợi ý` }) : null
        ] })
      ] }),
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "cp-cheer [flex-basis:100%] flex flex-col gap-2.5 pt-3 [border-top:1px_solid_color-mix(in_srgb,var(--ink)_10%,transparent)] [&_svg]:text-org [&_svg]:flex-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SoVoiTruoc, { L }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "cp-recs grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(O, { ten: "Nhanh nhất", so: (0, import_app5.mmss)(nhanh), duoi: `${tocDo(x.text, nhanh)} từ/phút` }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(O, { ten: "Chậm nhất", so: (0, import_app5.mmss)(cham), duoi: `${tocDo(x.text, cham)} từ/phút` }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(O, { ten: "Chính xác nhất", so: Math.max(...L.map((h) => h.acc)) + "%", duoi: " " }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(O, { ten: "Số lần chép", so: L.length, duoi: "lần" })
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "cp-acts flex gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "btn b-o", "data-again": "", onClick: lamLai, children: "Làm lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { className: "btn b-r", "data-nextt": "", onClick: baiSau, children: [
          "Bài tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "next", s: 16 })
        ] })
      ] })
    ] });
  }
  function SoVoiTruoc({ L }) {
    const nay = L[L.length - 1], cu = L.slice(0, -1);
    if (!cu.length)
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "flame", s: 16 }),
        ` Đây là lần đầu bạn chép bài này. Bạn thử làm lại để phá kỷ lục ${(0, import_app5.mmss)(nay.secs)} của chính mình nhé!`
      ] });
    const truoc = cu[cu.length - 1], hon = truoc.secs - nay.secs, kyLuc = Math.min(...cu.map((h) => h.secs)), them = nay.acc > Math.max(...cu.map((h) => h.acc)) ? ` Độ chính xác cao nhất từ trước đến giờ (${nay.acc}%)!` : "";
    if (nay.secs < kyLuc)
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "flame", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: "Kỷ lục mới!" }),
        ` Nhanh hơn kỷ lục cũ ${kyLuc - nay.secs} giây.${them}`
      ] });
    if (hon > 0)
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "bolt", s: 16 }),
        " Nhanh hơn lần trước ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: `${hon} giây` }),
        `. Bạn tiến bộ rõ rồi!${them}`
      ] });
    if (hon === 0)
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "bolt", s: 16 }),
        ` Bằng đúng lần trước. Giữ phong độ tốt lắm!${them}`
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_chung5.Icon, { ve: "bulb", s: 16 }),
      ` Chậm hơn lần trước ${-hon} giây, nhưng ${nay.acc >= truoc.acc ? "chính xác không kém" : "không sao"}. Chậm mà chắc vẫn hơn!${them}`
    ] });
  }
  (0, import_man4.dangKy)("write", (id) => {
    const khoa = khoaModule("type");
    if (khoa) return khoa;
    const x = id ? import_app5.A.copyTexts().find((y2) => y2.id === id) : void 0;
    return {
      title: "Luyện gõ nhanh",
      crumb: [import_app5.A.url.more(), "Module khác"],
      edit: () => "#/bai-chep",
      than: x ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChepBai, { x }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DanhSach3, {})
    };
  });

  // man/module/NgheChep.tsx
  var import_react4 = __toESM(require_react());
  var import_app6 = __toESM(require_app());
  var import_chung6 = __toESM(require_chung());
  var import_html4 = __toESM(require_html());
  var import_man5 = __toESM(require_man());
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  var o = (k) => {
    const s = import_app6.A.store.get();
    return s[k] = s[k] || {};
  };
  var t = (k, v = {}) => import_app6.A.uiTx(k, v);
  var DEM = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ");
  var CHUC = { "30": "thirty", "40": "forty", "50": "fifty", "60": "sixty", "70": "seventy", "80": "eighty", "90": "ninety" };
  var gon = (w) => {
    const x = w.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^\p{L}\p{N}']/gu, "").replace(/^'+|'+$/g, "");
    return /^\d+$/.test(x) ? DEM[+x] || CHUC[x] || x : x === "okay" ? "ok" : x;
  };
  var tach = (s) => s.replace(/(\d)[:.](?=\d)/g, "$1 ").replace(/\b(wi|e|t|x)-(?=\w)/gi, "$1").replace(/[-–—/]/g, " ").replace(/\u0001/g, "-").split(/\s+/).filter((w) => gon(w));
  var RUT = { "can't": ["can", "not"], cannot: ["can", "not"], "won't": ["will", "not"], "shan't": ["shall", "not"], "let's": ["let", "us"] };
  var DUOI = { "'m": "am", "'re": "are", "'ve": "have", "'ll": "will", "'s": "'s", "'d": "'d", "n't": "not" };
  var manh = (w) => {
    const x = gon(w), so2 = /^([2-9])([1-9])$/.exec(x), d = /^(.+?)(n't|'(?:m|re|ve|ll|s|d))$/.exec(x);
    if (so2) return [CHUC[so2[1] + "0"] || DEM[20], DEM[+so2[2]]];
    return RUT[x] || (d ? [d[1], DUOI[d[2]]] : [x]);
  };
  var giong = (p2, q) => p2 === q || [[p2, q], [q, p2]].some(([u, v]) => u === "'s" && (v === "is" || v === "has") || u === "'d" && (v === "would" || v === "had"));
  function soCau(cau, go) {
    const a = tach(cau), b = tach(go), A1 = a.flatMap((w, i) => manh(w).map((m) => [m, i])), B1 = b.flatMap((w, i) => manh(w).map((m) => [m, i])), x = A1.map((v) => v[0]), y2 = B1.map((v) => v[0]), L = x.map(() => Array(y2.length + 1).fill(0)).concat([Array(y2.length + 1).fill(0)]);
    for (let i = x.length - 1; i >= 0; i--) for (let j = y2.length - 1; j >= 0; j--) L[i][j] = giong(x[i], y2[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const dung = x.map(() => false), khop = y2.map(() => false);
    for (let i = 0, j = 0; i < x.length && j < y2.length; )
      if (giong(x[i], y2[j])) {
        dung[i++] = true;
        khop[j++] = true;
      } else if (L[i + 1][j] >= L[i][j + 1]) i++;
      else j++;
    const gop = (n, M, ok) => Array.from({ length: n }, (_, i) => M.every((m, k) => m[1] !== i || ok[k]));
    return { tu: a, dung: gop(a.length, A1, dung), go: b, khop: gop(b.length, B1, khop) };
  }
  var soThua = (dung, khop) => Math.max(0, khop.filter((k) => !k).length - dung.filter((d) => !d).length);
  var diem = (cau, x) => {
    const { dung, khop } = soCau(cau, x ? x[0] : "");
    return [dung.filter((d, i) => d && !x[1].includes(i)).length, dung.length + soThua(dung, khop)];
  };
  var mau = (cau, x) => {
    if (!x || !x[2]) return "";
    const [d, n] = diem(cau, x);
    return d === n ? "ok" : d ? "some" : "no";
  };
  var TEN_MAU = { ok: "đúng cả câu", some: "đúng một phần", no: "chưa đúng", "": "chưa làm" };
  var loc = "all";
  var tim = "";
  var LOAI = () => [
    ["all", "Tất cả"],
    ["talk", (0, import_app6.chu)("ncTalk", "Giao tiếp")],
    ["story", (0, import_app6.chu)("ncStory", "Câu chuyện")]
  ];
  var tenLoai = (x) => x.nhom === "talk" ? (0, import_app6.chu)("ncTalk", "Giao tiếp") + (x.canh ? " · " + x.canh : "") : (0, import_app6.chu)("ncStory", "Câu chuyện");
  function DanhSach4() {
    const ve3 = (0, import_man5.useDuLieu)(), giu = (0, import_man5.useGiuCho)(), q = tim.trim().toLowerCase(), L = import_app6.A.CHEP.filter((x) => (loc === "all" || x.nhom === loc) && (!q || (x.title + " " + x.canh).toLowerCase().includes(q))), luoi = (0, import_man5.useLuoi)(), P = import_app6.A.pager("chep", L, { per: luoi.per, key: loc + q, don: "pgkBai" }), H2 = Object.entries(o("copyHist")).filter(([k]) => import_app6.A.CHEP.some((x) => "dict:" + x.id === k)), luot2 = H2.flatMap(([, h]) => h);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.TenTrangKhach, { ten: import_app6.A.MODULES.dict.name }),
      luot2.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "cp-stats grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: "Bài đã chép" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: `${H2.length}/${import_app6.A.CHEP.length}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: "Từ nghe đúng, trung bình" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: Math.round(luot2.reduce((n, h) => n + h.acc, 0) / luot2.length) + "%" })
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row v-tools gap-3 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "filters", role: "group", "aria-label": "Loại bài", children: LOAI().map(([k, ten]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            "data-loai": k,
            "aria-pressed": loc === k,
            onClick: (e) => giu(e.currentTarget, () => {
              loc = k;
              ve3();
            }),
            children: [
              ten + " ",
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: k === "all" ? import_app6.A.CHEP.length : import_app6.A.CHEP.filter((x) => x.nhom === k).length })
            ]
          },
          k
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "input",
          {
            className: "v-search",
            type: "search",
            placeholder: (0, import_app6.chu)("ncFind", "Tìm tên bài"),
            "aria-label": (0, import_app6.chu)("ncFind", "Tìm tên bài"),
            defaultValue: tim,
            onChange: (e) => {
              tim = e.target.value;
              ve3();
            }
          }
        )
      ] }),
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "vt-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5 max-759:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] max-759:gap-3 nc-grid", "data-pgl": "chep", ref: luoi.ref, children: P.rows.map((x) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(TheBai2, { x }, x.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "card pad empty", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", children: t("ncNone", { q: tim.trim() }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: P.html })
    ] });
  }
  function TheBai2({ x }) {
    const b = o("copyBest")["dict:" + x.id], D = o("chepDo")[x.id], xong = D ? D.a.filter((a) => a && a[2]).length : 0, dang = !!D && D.a.some((a) => a && a[0]), n = x.s.length;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("a", { className: "vt-card flex flex-col rounded-18 bg-card border border-line overflow-hidden no-underline text-ink [box-shadow:0_6px_18px_rgba(15,23,42,.06)] [transition:transform_.15s,box-shadow_.15s] hover:[transform:translateY(-3px)] hover:[box-shadow:0_12px_26px_rgba(15,23,42,.1)]", href: import_app6.A.url.write("dict", x.id), "data-chep": x.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "relative aspect-[400/190] overflow-hidden bg-soft", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.AnhKho, { u: x.img, w: 640, cls: "vt-cover" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "vt-body flex flex-col gap-1 px-4.5 pt-4 pb-4.5 flex-1 max-759:p-3 [&_h3]:text-19 [&_h3]:leading-[1.3] max-759:[&_h3]:text-16 max-400:[&_h3]:text-15", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { children: x.title.replace(/ (\S{1,5})$/, " $1") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: tenLoai(x) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "nc-foot", children: xong ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag t-amb", children: t("ncDo", { a: xong, b: n }) }) : dang ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag t-amb", children: (0, import_app6.chu)("ncDang", "Đang làm") }) : b ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "check", s: 12 }),
          t("ncBest", { n: b.acc })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag t-gray", children: `${n} câu` }) })
      ] })
    ] });
  }
  var moiBai = () => ({ i: 0, g: 0, at: Date.now(), a: [] });
  function LamBai({ x }) {
    const n = x.s.length, [D, setD] = (0, import_react4.useState)(() => {
      const d = o("chepDo")[x.id];
      return d && d.i < n ? d : moiBai();
    }), [go, setGo] = (0, import_react4.useState)(() => D.a[D.i] ? D.a[D.i][0] : ""), [xemTu, setXemTu] = (0, import_react4.useState)(false), [dang, setDang] = (0, import_react4.useState)(false), [kq, setKq] = (0, import_react4.useState)(null), vao = (0, import_react4.useRef)(Date.now()), nhap = (0, import_react4.useRef)(null), sau = (0, import_react4.useRef)(null);
    const [cau, file, dich, tuMoi] = x.s[D.i], a = D.a[D.i] || ["", [], 0], xong = !!a[2], S = soCau(cau, go), daXong = x.s.filter((_, i) => D.a[i] && D.a[i][2]).length;
    const dungNghe = () => {
      import_app6.A.tts.stop();
      setDang(false);
    };
    const nghe2 = (f = file || cau) => {
      if (import_app6.A.tts._pos) delete import_app6.A.tts._pos[f];
      setDang(import_app6.A.tts.play(f, () => setDang(false)));
    };
    (0, import_react4.useEffect)(() => () => import_app6.A.tts.stop(), []);
    const ghi2 = (d) => {
      const K = o("chepDo");
      K[x.id] = { ...d, at: Date.now() };
      Object.keys(K).sort((p2, q) => K[q].at - K[p2].at).slice(10).forEach((k) => delete K[k]);
      import_app6.A.store.save();
    };
    const luu = (d) => {
      ghi2(d);
      setD(d);
    };
    const dat = (v, them = 0) => {
      const L = x.s.map((_, i) => D.a[i] || ["", [], 0]);
      L[D.i] = v;
      return { ...D, a: L, g: D.g + them };
    };
    const nhapDo = (0, import_react4.useRef)(() => {
    });
    nhapDo.current = () => {
      if (!kq && !xong && go !== a[0]) ghi2(dat([go, a[1], 0, a[3]]));
    };
    (0, import_react4.useEffect)(() => {
      const h = setTimeout(() => nhapDo.current(), 600);
      return () => clearTimeout(h);
    }, [go]);
    (0, import_react4.useEffect)(() => {
      const f = () => nhapDo.current();
      addEventListener("pagehide", f);
      return () => {
        removeEventListener("pagehide", f);
        f();
      };
    }, []);
    const kiem = () => {
      if (xong || !go.trim()) return;
      dungNghe();
      const giay = Math.min(180, Math.max(1, Math.round((Date.now() - vao.current) / 1e3))), v = [go.trim(), a[1], 1], [d, m] = diem(cau, v);
      v[3] = a[3] || [d, m];
      import_app6.A.tieng(d === m ? "ok" : d ? "some" : "no");
      luu(dat(v, giay));
      (0, import_man5.tinhNgayHoc)();
      setTimeout(() => {
        var _a;
        return (_a = sau.current) == null ? void 0 : _a.focus();
      }, 0);
    };
    const toi = (i, d = D, phat = true) => {
      dungNghe();
      const cu = d.a[d.i], L = x.s.map((_, k) => d.a[k] || ["", [], 0]);
      if (!cu || !cu[2]) L[d.i] = [go, (cu || a)[1], 0, (cu || a)[3]];
      luu({ ...d, i, a: L });
      setGo(L[i][0]);
      setXemTu(false);
      vao.current = Date.now();
      if (phat && !L[i][2]) {
        nghe2(x.s[i][1] || x.s[i][0]);
        setTimeout(() => {
          var _a;
          return (_a = nhap.current) == null ? void 0 : _a.focus({ preventScroll: true });
        }, 0);
      }
    };
    const chuaLam = () => {
      for (let k = 1; k <= n; k++) {
        const i = (D.i + k) % n;
        if (!(D.a[i] && D.a[i][2])) return i;
      }
      return -1;
    };
    const tiep = () => {
      const i = chuaLam();
      if (i >= 0) return toi(i);
      dungNghe();
      let d = 0, m = 0;
      const L = x.s.map((s, k2) => {
        const v = D.a[k2], [p2, q] = v[3] || diem(s[0], v);
        d += p2;
        m += q;
        return [p2, q];
      });
      const acc = Math.round(d / Math.max(m, 1) * 100), k = "dict:" + x.id, B = o("copyBest"), cu = B[k], H2 = o("copyHist"), mo2 = D.a.reduce((s, v) => s + v[1].length, 0);
      if (!cu || acc > cu.acc) B[k] = { acc, secs: D.g };
      H2[k] = (H2[k] || []).concat({ acc, secs: D.g, hints: mo2, at: Date.now() }).slice(-30);
      delete o("chepDo")[x.id];
      import_app6.A.store.save();
      import_app6.A.tieng(acc >= 80 ? "ok" : "some");
      setKq({ acc, giay: D.g, cau: L });
      window.scrollTo(0, 0);
    };
    const lamLaiCau = () => {
      luu(dat(["", [], 0, a[3]]));
      setGo("");
      setXemTu(false);
      vao.current = Date.now();
      nghe2();
      setTimeout(() => {
        var _a;
        return (_a = nhap.current) == null ? void 0 : _a.focus({ preventScroll: true });
      }, 0);
    };
    const lamLai = () => {
      setKq(null);
      setD(moiBai());
      setGo("");
      setXemTu(false);
      vao.current = Date.now();
    };
    const moTu = (i) => {
      var _a;
      luu(dat([go, a[1].concat(i), 0, a[3]]));
      (_a = nhap.current) == null ? void 0 : _a.focus({ preventScroll: true });
    };
    if (kq) return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(KetQua2, { x, D, kq, lamLai });
    const thua = soThua(S.dung, S.khop), dungHet = xong && S.dung.every(Boolean) && !thua, tuDung = xong ? S.dung.filter(Boolean).length : 0, con = chuaLam() >= 0;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "nc", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad nc-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row nc-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "eyebrow", children: tenLoai(x) + " " }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "nc-t", children: x.title })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            import_html4.Html,
            {
              h: import_app6.A.reportBtn(
                { where: `Nghe chép · ${x.title} · câu ${D.i + 1}`, key: "CHEP", path: [import_app6.A.CHEP.indexOf(x), "s", D.i] },
                "bar"
              )
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "audio", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "button",
            {
              className: "play" + (dang ? " on" : ""),
              "data-act": "play",
              "aria-label": dang ? "Dừng" : `Nghe câu ${D.i + 1}`,
              onClick: () => dang ? dungNghe() : nghe2(),
              children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: dang ? "stop" : "play" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: import_app6.A.tts.speedBtn() }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "meta", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: t("ncCau", { a: D.i + 1, b: n }) }),
            t("ncTu", { n: S.tu.length })
          ] })
        ] }, D.i),
        xong ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "cp-res nc-res " + (dungHet ? "ok" : tuDung ? "mid" : "no"), role: "status", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: dungHet ? (0, import_app6.chu)("ncOk", "Đúng cả câu!") : t("ncSai", { a: tuDung, b: S.tu.length }) + (thua ? t("ncThua", { n: thua }) : "") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "nc-cau", lang: "en", children: S.tu.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_react4.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: S.dung[i] ? "" : "nc-x", children: w }),
            " "
          ] }, i)) }),
          dungHet ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "nc-go", lang: "en", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { lang: "vi", children: "Bạn gõ: " }),
            S.go.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_react4.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: S.khop[i] ? "" : "nc-gx", children: w }),
              " "
            ] }, i))
          ] }),
          dich ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "nc-dich", children: dich }) : null,
          tuMoi ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "nc-tu", children: tuMoi.split(/; (?=[^:;]+: )/).map((w, i) => {
            const c = w.indexOf(": ");
            return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { lang: "en", children: w.slice(0, c) }),
              w.slice(c)
            ] }, i);
          }) }) : null
        ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "textarea",
            {
              id: "nc-in",
              ref: nhap,
              className: "cp-in",
              rows: 2,
              lang: "en",
              placeholder: (0, import_app6.chu)("ncPh", "Bạn nghe được gì? Gõ lại ở đây"),
              "aria-label": (0, import_app6.chu)("ncPh", "Bạn nghe được gì? Gõ lại ở đây"),
              spellCheck: false,
              autoComplete: "off",
              autoCorrect: "off",
              autoCapitalize: "off",
              value: go,
              onChange: (e) => setGo(e.target.value.replace(/\n/g, " ")),
              onKeyDown: (e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  if (e.ctrlKey || e.metaKey) nghe2();
                  else kiem();
                }
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted nc-phim", children: (0, import_app6.chu)("ncPhim", "Enter: kiểm tra. Ctrl + Enter: nghe lại.") }),
          xemTu ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "nc-goi", role: "group", "aria-label": (0, import_app6.chu)("ncGoi", "Gợi ý từng từ"), children: S.tu.map(
            (w, i) => a[1].includes(i) ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "nc-w on", lang: "en", children: w }, i) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "nc-w", "data-mo": i, "aria-label": `Xem từ thứ ${i + 1}`, onClick: () => moTu(i), children: "•".repeat(Math.min(gon(w).length, 12)) }, i)
          ) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cp-acts flex gap-2.5 nc-acts", children: [
          xong ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "btn b-o", "data-again": "", onClick: lamLaiCau, children: (0, import_app6.chu)("ncRedo", "Làm lại câu này") }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn b-o", "data-hint": "", "aria-expanded": xemTu, onClick: () => setXemTu(!xemTu), children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "bulb", s: 16 }),
            " " + (xemTu ? (0, import_app6.chu)("ncGoiAn", "Ẩn gợi ý") : (0, import_app6.chu)("ncGoi", "Gợi ý từng từ"))
          ] }),
          xong ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { ref: sau, className: "btn b-r", "data-next": "", onClick: tiep, children: [
            con ? (0, import_app6.chu)("ncNext", "Câu tiếp") + " " : (0, import_app6.chu)("ncEnd", "Xem kết quả") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "next", s: 16 })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "btn b-r", "data-check": "", disabled: !go.trim(), onClick: kiem, children: (0, import_app6.chu)("ncCheck", "Kiểm tra") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("aside", { className: "card pad nc-ben", "aria-label": "Các câu trong bài", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.AnhKho, { u: x.img, w: 640, cls: "nc-anh" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: (0, import_app6.chu)("ncList", "Các câu") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "muted", children: t("ncXong", { a: daXong, b: n }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "nc-so", children: x.s.map((s, i) => {
          const k = mau(s[0], D.a[i]);
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "button",
            {
              type: "button",
              className: "sq " + (i === D.i ? "cur" : k),
              "data-cau": i,
              "aria-label": `Câu ${i + 1}, ${TEN_MAU[k]}`,
              "aria-current": i === D.i ? "step" : void 0,
              onClick: () => i !== D.i && toi(i),
              children: i + 1
            },
            i
          );
        }) })
      ] })
    ] });
  }
  function KetQua2({ x, D, kq, lamLai }) {
    const H2 = o("copyHist")["dict:" + x.id] || [], cu = H2.slice(0, -1), truoc = cu.length ? Math.max(...cu.map((h) => h.acc)) : -1, mo2 = D.a.reduce((s, v) => s + v[1].length, 0), sai = x.s.map((s, i) => [s, i]).filter(([, i]) => kq.cau[i][0] < kq.cau[i][1]), iNay = import_app6.A.CHEP.indexOf(x), ke = import_app6.A.CHEP.slice(iNay + 1).concat(import_app6.A.CHEP.slice(0, iNay)).find((y2) => y2.nhom === x.nhom && !o("copyBest")["dict:" + y2.id]), tot2 = kq.acc >= 80;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "eyebrow", children: tenLoai(x) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "nc-t", children: x.title }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cp-res " + (kq.acc >= 95 ? "ok" : tot2 ? "mid" : "no"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Be, { mood: kq.acc >= 95 ? "win" : tot2 ? "ok" : "sad", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: t("ncKq", { n: kq.acc }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { style: { margin: "4px 0 0" }, children: truoc < 0 ? (0, import_app6.chu)("ncLan1", "Lần đầu bạn chép bài này.") : kq.acc > truoc ? t("ncHon", { n: truoc }) : t("ncKem", { n: truoc }) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "chips", style: { justifyContent: "flex-start", marginTop: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: `${x.s.length - sai.length}/${x.s.length} câu đúng hết` }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: `Thời gian ${(0, import_app6.mmss)(kq.giay)}` }),
            mo2 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: `Đã mở ${mo2} từ gợi ý` }) : null
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "cp-acts flex gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "btn b-o", "data-again": "", onClick: lamLai, children: "Làm lại" }),
          ke ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "button",
            {
              className: "btn b-r",
              "data-nextt": "",
              onClick: () => (0, import_man5.di)(import_app6.A.url.write("dict", ke.id)),
              children: [
                "Bài tiếp ",
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "next", s: 16 })
              ]
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn b-r", href: import_app6.A.url.write("dict"), children: "Danh sách bài" })
        ] })
      ] }),
      sai.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { style: { fontSize: 17 }, children: (0, import_app6.chu)("ncOn", "Câu nên nghe lại") }),
        mo2 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", style: { margin: 0 }, children: (0, import_app6.chu)("ncChuGiai", "Nền vàng là từ nghe sai, gạch chân là từ đã mở gợi ý.") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "nc-on", children: sai.map(([s, i]) => {
          const S = soCau(s[0], D.a[i][0]);
          return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "vt-say", "aria-label": `Nghe câu ${i + 1}`, onClick: () => import_app6.A.tts.play(s[1] || s[0]), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_chung6.Icon, { ve: "volume", s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { lang: "en", children: S.tu.map((w, k) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_react4.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: !S.dung[k] ? "nc-x" : D.a[i][1].includes(k) ? "nc-h" : "", children: w }),
                " "
              ] }, k)) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { className: "muted", children: s[2] })
            ] })
          ] }, i);
        }) })
      ] }) : null
    ] });
  }
  (0, import_man5.dangKy)("chep", (id) => {
    const khoa = khoaModule("dict");
    if (khoa) return khoa;
    const x = id ? import_app6.A.CHEP.find((y2) => y2.id === id) : void 0;
    return {
      title: x ? x.title : "Nghe chép chính tả",
      crumb: x ? [import_app6.A.url.write("dict"), "Nghe chép chính tả"] : [import_app6.A.url.more(), "Module khác"],
      edit: () => "#/bai-nghe-chep",
      than: x ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(LamBai, { x }, x.id) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(DanhSach4, {})
    };
  });

  // man/module/NhinTranh.tsx
  var import_react5 = __toESM(require_react());
  var import_app7 = __toESM(require_app());
  var import_chung7 = __toESM(require_chung());
  var import_man6 = __toESM(require_man());
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  var GOC = import_app7.A.url.pic();
  var chuan2 = (x) => x.trim().toLowerCase().replace(/\s+/g, " ");
  var diem2 = () => {
    const s = import_app7.A.store.get();
    return s.picBest = s.picBest || {};
  };
  function DanhSach5() {
    (0, import_man6.useDuLieu)();
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.TenTrangKhach, { ten: import_app7.A.MODULES.pic.name }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "luoi g-other", children: import_app7.A.PIC_SETS.map((s, i) => {
        const b = diem2()[s.id];
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          "button",
          {
            className: "card pic-set",
            "data-set": s.id,
            onClick: () => (0, import_man6.di)(`${GOC}/${s.id}`),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "pic-row flex gap-2", children: s.words.slice(0, 4).map((w) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: w[0] }, w[1])) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: `Bài ${i + 1} · ${s.name}` }),
                b != null ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "check", s: 12 }),
                  ` ${b}/8`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag t-gray", children: "8 từ" })
              ] })
            ]
          },
          s.id
        );
      }) })
    ] });
  }
  function LamBai2({ so: so2 }) {
    const bai = import_app7.A.PIC_SETS[so2], [cau, setCau] = (0, import_react5.useState)(0), [go, setGo] = (0, import_react5.useState)(""), [mo2, setMo] = (0, import_react5.useState)(0), [kq, setKq] = (0, import_react5.useState)([]), [ra, setRa] = (0, import_react5.useState)(null);
    const o2 = (0, import_react5.useRef)(null), tiep = (0, import_react5.useRef)(null), het = cau >= bai.words.length, dap = het ? "" : bai.words[cau][1];
    (0, import_man6.useChan)(!het && (cau > 0 || go) ? "Bạn đang làm dở bộ từ này. Nếu thoát ra, kết quả lượt này sẽ không được lưu." : null);
    (0, import_react5.useEffect)(() => {
      var _a;
      (_a = (ra ? tiep : o2).current) == null ? void 0 : _a.focus();
    }, [cau, ra, mo2]);
    (0, import_react5.useEffect)(() => () => import_app7.A.tts.stop(), []);
    const kiemTra = () => {
      const dung = chuan2(go) === dap;
      setKq((k) => [...k, dung && mo2 === 0]);
      setRa(dung ? "ok" : "no");
      import_app7.A.tieng(dung ? "ok" : "no");
      (0, import_man6.tinhNgayHoc)();
      import_app7.A.tts.play(dap, null);
    };
    const goiY = () => {
      const n = Math.min(mo2 + 1, dap.length);
      setMo(n);
      setGo(dap.slice(0, n));
    };
    const sangCau = () => {
      import_app7.A.tts.stop();
      setCau(cau + 1);
      setGo("");
      setMo(0);
      setRa(null);
      if (cau + 1 >= bai.words.length) {
        const D = diem2();
        D[bai.id] = Math.max(D[bai.id] || 0, kq.filter(Boolean).length);
        import_app7.A.store.save();
      }
    };
    const lamLai = () => {
      import_app7.A.tts.stop();
      setCau(0);
      setGo("");
      setMo(0);
      setRa(null);
      setKq([]);
    };
    const baiSau = () => {
      (0, import_man6.di)(`${GOC}/${import_app7.A.PIC_SETS[so2 + 1].id}`);
    };
    if (het) {
      const n = kq.filter(Boolean).length;
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        import_chung7.CuoiBai,
        {
          dung: n,
          ten: `Đúng ${n}/8 từ`,
          moc: n >= 7 ? ["win", "win"] : n >= 5 ? ["ok", "ok"] : ["sad", "meh"],
          giua: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "pic-sum flex flex-wrap gap-2 justify-center", children: bai.words.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: kq[i] ? "ok" : "no", children: [
            w[0] + " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: w[1] })
          ] }, w[1])) }),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn b-o", "data-act": "back", onClick: () => (0, import_man6.di)(GOC), children: "Danh sách bài" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn " + (n < 5 ? "b-r" : "b-o"), "data-act": "again", onClick: lamLai, children: "Làm lại" }),
            so2 + 1 < import_app7.A.PIC_SETS.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn " + (n < 5 ? "b-o" : "b-r"), "data-act": "nextset", onClick: baiSau, children: [
              "Bài tiếp ",
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "next", s: 16 })
            ] }) : null
          ]
        }
      ) });
    }
    const [hinh, , nghia] = bai.words[cau];
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "card pad pic-q flex flex-col gap-3.5 items-center text-center max-w-[620px] w-full mx-auto my-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: () => (0, import_man6.di)(GOC), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted", children: `Bài ${so2 + 1} · ${bai.name} · ${cau + 1}/8` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "bar", style: { height: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { style: { width: Math.round(cau / 8 * 100) + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "pic-art", role: "img", "aria-label": "Hình minh họa: " + nghia, children: hinh }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "muted m-0", children: [
        "Nghĩa: ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: nghia }),
        ` · ${dap.replace(/ /g, "").length} chữ cái`
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "pic-boxes flex gap-1.5 flex-wrap justify-center max-520:[&_i]:w-6 max-520:[&_i]:h-8 max-520:[&_i]:text-17", "aria-hidden": "true", children: dap.split("").map((c, i) => c === " " ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "sp" }, i) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { children: i < mo2 || ra ? c : "" }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "input",
        {
          id: "pic-in",
          ref: o2,
          className: "pic-in " + (ra || ""),
          value: go,
          readOnly: !!ra,
          onChange: (e) => setGo(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter" && !ra && go.trim()) {
              e.preventDefault();
              kiemTra();
            }
          },
          autoComplete: "off",
          autoCapitalize: "off",
          spellCheck: false,
          placeholder: "Gõ từ tiếng Anh…",
          "aria-label": "Gõ từ tiếng Anh cho hình"
        }
      ),
      ra ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_chung7.KetQuaCau, { dung: ra === "ok", hat: cau, children: [
        ra === "ok" ? "Chính xác: " : "Đáp án: ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: dap })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "chips", children: ra ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { ref: tiep, className: "btn b-r", "data-act": "next", onClick: sangCau, children: [
        "Tiếp tục ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "next", s: 16 })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-o", "data-act": "hint", onClick: goiY, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "bulb", s: 16 }),
          " Gợi ý"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-o", "data-act": "say", onClick: () => import_app7.A.tts.play(dap, null), children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.Icon, { ve: "headphones", s: 16 }),
          " Nghe"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_chung7.TocDoDoc, {}),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn b-r", "data-act": "check", onClick: kiemTra, children: "Kiểm tra" })
      ] }) })
    ] }) });
  }
  (0, import_man6.dangKy)("pic", (id) => {
    const khoa = khoaModule("pic");
    if (khoa) return khoa;
    const so2 = id ? import_app7.A.PIC_SETS.findIndex((s) => s.id === id) : -1;
    return {
      title: "Nhìn tranh gõ từ vựng",
      crumb: [import_app7.A.url.more(), "Module khác"],
      edit: () => "#/nhin-tranh",
      than: so2 < 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(DanhSach5, {}) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(LamBai2, { so: so2 })
    };
  });

  // man/module/Shadowing.tsx
  var import_react6 = __toESM(require_react());
  var import_app8 = __toESM(require_app());
  var import_chung8 = __toESM(require_chung());
  var import_man7 = __toESM(require_man());
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var GOC2 = import_app8.A.url.shadow();
  var diem3 = () => {
    const s = import_app8.A.store.get();
    return s.shadowBest = s.shadowBest || {};
  };
  var doc = (t9, xong) => {
    const ok = import_app8.A.tts.play(t9, xong);
    if (!ok) import_app8.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
    return ok;
  };
  function DanhSach6() {
    (0, import_man7.useDuLieu)();
    const [loc2, setLoc] = (0, import_react6.useState)("all");
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.TenTrangKhach, { ten: import_app8.A.MODULES.shadow.name }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.LocDoKho, { ds: import_app8.A.SHADOW, muc: (x) => x.lv, dang: loc2, doi: setLoc }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "luoi g-other", children: import_app8.A.SHADOW.map((x, i) => {
        if (!import_app8.A.diffOk(loc2, x.lv)) return null;
        const b = diem3()[x.id];
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            className: "card sh-set",
            "data-go": `${GOC2}/${x.id}`,
            onClick: () => (0, import_man7.di)(`${GOC2}/${x.id}`),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag t-gray", children: import_app8.A.diff(x.lv).name }),
                b != null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.Icon, { ve: "check", s: 12 }),
                  ` ${b}/5 giống mẫu`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag t-gray", children: "5 câu" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: `Bài ${i + 1} · ${x.name}` }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { className: "muted", children: `“${x.s[0]}”` })
            ]
          },
          x.id
        );
      }) })
    ] });
  }
  function LamBai3({ so: so2 }) {
    const bai = import_app8.A.SHADOW[so2], [cau, setCau] = (0, import_react6.useState)(0), [an, setAn] = (0, import_react6.useState)(false), [tt, setTt] = (0, import_react6.useState)("nghi"), [ban, setBan] = (0, import_react6.useState)(null), [cham, setCham] = (0, import_react6.useState)([]);
    const may = (0, import_react6.useRef)(null), tieng = (0, import_react6.useRef)(null), banRef = (0, import_react6.useRef)(null), con = (0, import_react6.useRef)(true), dangXin = (0, import_react6.useRef)(false), cauNay = (0, import_react6.useRef)(0);
    cauNay.current = cau;
    (0, import_man7.useChan)(tt === "ghi" ? "Bạn đang ghi âm. Nếu thoát ra, bản ghi này sẽ bị xóa." : null);
    const xoaBan = () => {
      if (banRef.current) URL.revokeObjectURL(banRef.current);
      banRef.current = null;
    };
    const dung = () => {
      var _a, _b;
      import_app8.A.tts.stop();
      setTt((t9) => t9 === "mau" ? "nghi" : t9);
      (_a = tieng.current) == null ? void 0 : _a.pause();
      tieng.current = null;
      if (((_b = may.current) == null ? void 0 : _b.state) === "recording") may.current.stop();
    };
    (0, import_react6.useEffect)(() => {
      con.current = true;
      return () => {
        con.current = false;
        dung();
        xoaBan();
      };
    }, []);
    const ghi2 = async () => {
      var _a;
      if (tt === "ghi") {
        (_a = may.current) == null ? void 0 : _a.stop();
        return;
      }
      if (dangXin.current) return;
      dung();
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        import_app8.A.toast("Trình duyệt chưa cho ghi âm. Bạn vẫn có thể nói theo mẫu.");
        return;
      }
      dangXin.current = true;
      try {
        const luong = await navigator.mediaDevices.getUserMedia({ audio: true }), tat2 = () => luong.getTracks().forEach((t9) => t9.stop());
        if (!con.current || cauNay.current !== cau) {
          tat2();
          return;
        }
        const manh2 = [], m = new MediaRecorder(luong);
        may.current = m;
        m.ondataavailable = (e) => manh2.push(e.data);
        m.onstop = () => {
          tat2();
          if (!con.current || may.current !== m) return;
          xoaBan();
          banRef.current = URL.createObjectURL(new Blob(manh2, { type: m.mimeType || "audio/webm" }));
          setBan(banRef.current);
          setTt("nghi");
        };
        m.start();
        setTt("ghi");
      } catch {
        import_app8.A.toast("Chưa có quyền dùng micro. Bạn cho phép micro trong trình duyệt nhé.");
      } finally {
        dangXin.current = false;
      }
    };
    const nghe2 = () => {
      dung();
      setTt("mau");
      if (!doc(bai.s[cau], () => {
        if (con.current) setTt("nghi");
      }))
        setTt("nghi");
    };
    const soSanh = () => {
      dung();
      doc(bai.s[cau], () => {
        if (!con.current || !banRef.current) return;
        tieng.current = import_app8.A.tts.giu(new Audio(banRef.current));
        tieng.current.play().catch(() => {
        });
      });
    };
    const sangCau = () => {
      dung();
      may.current = null;
      if (cham[cau] != null) (0, import_man7.tinhNgayHoc)();
      xoaBan();
      setBan(null);
      setCau(cau + 1);
      setTt("nghi");
      if (cau + 1 >= bai.s.length) {
        const D = diem3();
        D[bai.id] = Math.max(D[bai.id] || 0, cham.filter((r) => r === 2).length);
        import_app8.A.store.save();
      }
    };
    const ve3 = () => (0, import_man7.di)(GOC2);
    const baiSau = () => {
      (0, import_man7.di)(`${GOC2}/${import_app8.A.SHADOW[so2 + 1].id}`);
    };
    if (cau >= bai.s.length) {
      const n = cham.filter((r) => r === 2).length;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_chung8.CuoiBai, { dung: n, ten: `${n}/5 câu giống mẫu`, moc: n >= 4 ? ["win", "win"] : n >= 2 ? ["ok", "ok"] : ["meh", "meh"], children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "btn b-o", "data-act": "back", onClick: ve3, children: "Danh sách bài" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "button",
          {
            className: "btn " + (n < 2 ? "b-r" : "b-o"),
            "data-act": "again",
            onClick: () => {
              setCau(0);
              setCham([]);
            },
            children: "Luyện lại"
          }
        ),
        so2 + 1 < import_app8.A.SHADOW.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn " + (n < 2 ? "b-o" : "b-r"), "data-act": "nextset", onClick: baiSau, children: [
          "Bài tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.Icon, { ve: "next", s: 16 })
        ] }) : null
      ] }) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "card pad flex flex-col gap-3.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: ve3, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "muted", children: `Bài ${so2 + 1} · ${bai.name} · ${cau + 1}/5` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "bar", style: { height: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", { style: { width: cau * 20 + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "shd-line rounded-16 bg-[#FDF2F8] border border-[#FBCFE8] px-5 py-4.5 [&_p]:m-0 [&_p]:text-20 [&_p]:leading-[1.5] [&_p]:font-semibold" + (an ? " an-chu" : ""), "aria-live": "polite", children: [
        an ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "vh", children: "Câu đang ẩn" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { "aria-hidden": an || void 0, children: bai.s[cau] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex gap-2 flex-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "sh-tog", "data-act": "hide", "aria-pressed": an, onClick: () => setAn(!an), children: an ? "Hiện câu" : "Ẩn câu (nghe không nhìn)" }),
        import_app8.A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "inline-flex items-center gap-2 text-[13.5px] text-mute font-semibold", children: [
          "Tốc độ đọc ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.TocDoDoc, {})
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "grid grid-cols-[repeat(3,1fr)] gap-2.5 max-640:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "shd-step grid grid-cols-[32px_1fr] [grid-template-rows:auto_auto] gap-x-2.5 items-center text-left p-3 rounded-14 border border-line bg-card [font:inherit] cursor-pointer text-ink disabled:opacity-45 disabled:cursor-default [&_small]:text-[12.5px] [&_small]:text-ink2", "data-act": "listen", onClick: nghe2, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: tt === "mau" ? "Đang phát…" : "Nghe mẫu" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "Nghe kỹ nhịp và trọng âm" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "shd-step grid grid-cols-[32px_1fr] [grid-template-rows:auto_auto] gap-x-2.5 items-center text-left p-3 rounded-14 border border-line bg-card [font:inherit] cursor-pointer text-ink disabled:opacity-45 disabled:cursor-default [&_small]:text-[12.5px] [&_small]:text-ink2" + (tt === "ghi" ? " rec" : ""), "data-act": "rec", onClick: ghi2, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: tt === "ghi" ? "■ Dừng ghi âm" : ban ? "Ghi âm lại" : "Ghi âm nói theo" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: tt === "ghi" ? "Đang ghi, nói xong bấm dừng" : "Bấm và nói theo câu mẫu" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "shd-step grid grid-cols-[32px_1fr] [grid-template-rows:auto_auto] gap-x-2.5 items-center text-left p-3 rounded-14 border border-line bg-card [font:inherit] cursor-pointer text-ink disabled:opacity-45 disabled:cursor-default [&_small]:text-[12.5px] [&_small]:text-ink2", "data-act": "compare", disabled: !ban, onClick: soSanh, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "3" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: "So sánh" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "Phát mẫu rồi phát giọng bạn" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "muted m-0 text-14", children: "Bản ghi âm chỉ ở trên máy của bạn." }),
      ban ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "shd-rate [&_b]:text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: "Bạn thấy giống mẫu chưa?" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "chips", children: ["Chưa giống", "Gần giống", "Giống rồi"].map((x, k) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "button",
          {
            className: "btn btn-sm " + (cham[cau] === k ? "b-r" : "b-o"),
            "data-rate": k,
            onClick: () => setCham((c) => {
              const m = [...c];
              m[cau] = k;
              return m;
            }),
            children: x
          },
          k
        )) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "muted", style: { fontSize: 13.5 }, children: "Mẹo: nói cùng lúc hoặc ngay sau mẫu, bắt chước cả chỗ ngắt và lên xuống giọng." }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn b-r", "data-act": "next", onClick: sangCau, children: [
        (cau < 4 ? "Câu tiếp" : "Xong bài") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_chung8.Icon, { ve: "next", s: 16 })
      ] }) })
    ] }) });
  }
  (0, import_man7.dangKy)("shadow", (id) => {
    const khoa = khoaModule("shadow");
    if (khoa) return khoa;
    const so2 = id ? import_app8.A.SHADOW.findIndex((x) => x.id === id) : -1;
    if (id && so2 < 0) return null;
    return { title: "Shadowing", crumb: [import_app8.A.url.more(), "Module khác"], edit: () => "#/shadowing", than: so2 < 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DanhSach6, {}) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(LamBai3, { so: so2 }) };
  });

  // man/module/CauMau.tsx
  var import_react7 = __toESM(require_react());
  var import_app9 = __toESM(require_app());
  var import_chung9 = __toESM(require_chung());
  var import_man8 = __toESM(require_man());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var GOC3 = import_app9.A.url.phrases();
  var SO_CAU = 4;
  var diem4 = () => {
    const s = import_app9.A.store.get();
    return s.phraseBest = s.phraseBest || {};
  };
  var xao = (a) => {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  var chia = (s) => {
    const w = s.split(" "), n = Math.ceil(w.length / (w.length > 12 ? 5 : 4)), ra = [];
    for (let i = 0; i < w.length; i += n) ra.push(w.slice(i, i + n).join(" "));
    return ra;
  };
  var tran = (s) => {
    const x = s.replace(/[.!?]$/, "");
    return /^(I|I’\w+|I'\w+)\b/.test(x) ? x : x.charAt(0).toLowerCase() + x.slice(1);
  };
  var deMoi = (p2) => xao(p2).slice(0, SO_CAU).map(([mau2, nghia]) => {
    const cum = chia(tran(mau2));
    return { mau: mau2, nghia, cum, kho: xao(cum.map((_, i) => i)) };
  });
  function DanhSach7() {
    (0, import_man8.useDuLieu)();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.TenTrangKhach, { ten: import_app9.A.MODULES.phrase.name }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "luoi g-other", children: import_app9.A.PHRASES.map((x, i) => {
        const b = diem4()[x.id];
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "button",
          {
            className: "card ph-set",
            "data-go": `${GOC3}/${x.id}`,
            onClick: () => (0, import_man8.di)(`${GOC3}/${x.id}`),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-gray", children: x.use }),
                b != null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "check", s: 12 }),
                  ` Ghép đúng ${b}/4`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-gray", children: "6 câu" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: `Nhóm ${i + 1} · ${x.name}` }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "muted", children: x.p[0][0] })
            ]
          },
          x.id
        );
      }) })
    ] });
  }
  function MotNhom({ so: so2 }) {
    const nhom2 = import_app9.A.PHRASES[so2], [de, setDe] = (0, import_react7.useState)(null), [luot2, setLuot] = (0, import_react7.useState)(0);
    (0, import_react7.useEffect)(() => () => import_app9.A.tts.stop(), []);
    const lam = () => {
      setDe(deMoi(nhom2.p));
      setLuot(luot2 + 1);
    };
    if (de)
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(GhepCau, { de, so: so2, xem: () => setDe(null), lamLai: lam }, luot2) });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: () => (0, import_man8.di)(GOC3), children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: `Nhóm ${so2 + 1} · ${nhom2.name} · ${nhom2.use}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "ph-list", children: nhom2.p.map(([mau2, nghia, dung]) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: mau2 }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: nghia })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "ph-act", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-gray", children: dung }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "nt-ib", "data-say": mau2, "aria-label": "Nghe câu", onClick: () => import_app9.A.tts.play(mau2), children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "headphones", s: 16 }) })
        ] })
      ] }, mau2)) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn b-r", "data-act": "ex", onClick: lam, children: [
        "Làm bài ghép câu ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 16 })
      ] }) })
    ] }) });
  }
  function GhepCau({ de, so: so2, xem: xem2, lamLai }) {
    const [i, setI] = (0, import_react7.useState)(0), [dung, setDung] = (0, import_react7.useState)(0), [ghep, setGhep] = (0, import_react7.useState)([]), [ra, setRa] = (0, import_react7.useState)(null), hen2 = (0, import_react7.useRef)(0);
    (0, import_man8.useChan)(i < de.length && (i > 0 || ghep.length) ? "Bạn đang làm dở bài ghép câu. Nếu thoát ra, lượt này sẽ không được tính." : null);
    (0, import_react7.useEffect)(() => {
      import_app9.A.tts.stop();
      return () => {
        clearTimeout(hen2.current);
        import_app9.A.tts.stop();
      };
    }, []);
    if (i >= de.length) {
      const sau = so2 + 1, baiSau = () => {
        (0, import_man8.di)(`${GOC3}/${import_app9.A.PHRASES[sau].id}`);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_chung9.CuoiBai, { dung, ten: `Ghép đúng ${dung}/4 câu`, moc: dung >= 3 ? ["win", "win"] : dung >= 2 ? ["ok", "ok"] : ["meh", "meh"], children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "btn b-o", "data-act": "learn", onClick: xem2, children: "Xem lại câu mẫu" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "btn " + (dung < 2 ? "b-r" : "b-o"), "data-act": "ex", onClick: lamLai, children: "Làm lại" }),
        sau < import_app9.A.PHRASES.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn " + (dung < 2 ? "b-o" : "b-r"), "data-act": "nextset", onClick: baiSau, children: [
          "Nhóm tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 16 })
        ] }) : null
      ] });
    }
    const c = de[i], cauGhep = ghep.map((k) => c.cum[k]).join(" ");
    const kiemTra = () => {
      const ok = cauGhep === tran(c.mau);
      setRa(ok ? "ok" : "no");
      if (ok) setDung(dung + 1);
      (0, import_man8.tinhNgayHoc)();
      if (import_app9.A.tieng(ok ? "ok" : "no")) hen2.current = window.setTimeout(() => import_app9.A.tts.play(c.mau), 500);
      else import_app9.A.tts.play(c.mau);
    };
    const sangCau = () => {
      clearTimeout(hen2.current);
      import_app9.A.tts.stop();
      setI(i + 1);
      setGhep([]);
      setRa(null);
      if (i + 1 >= de.length) {
        const D = diem4(), id = import_app9.A.PHRASES[so2].id;
        D[id] = Math.max(D[id] || 0, dung);
        import_app9.A.store.save();
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad stack ph-ex", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "learn", onClick: xem2, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "back" }),
          " Câu mẫu"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: `Ghép câu ${i + 1}/4` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "bar", style: { height: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { style: { width: i * 25 + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "ph-vi", children: c.nghia }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "ph-built" + (ra ? " " + ra : ""), "aria-live": "polite", children: ghep.length ? ghep.map((k, j) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "ph-chip on", "data-un": j, disabled: !!ra, onClick: () => setGhep(ghep.filter((x) => x !== k)), children: c.cum[k] }, k)) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: "Bấm các cụm bên dưới theo đúng thứ tự" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "ph-pool", children: c.kho.filter((k) => !ghep.includes(k)).map((k) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "ph-chip", "data-pick": k, disabled: !!ra, onClick: () => setGhep((g) => g.includes(k) ? g : [...g, k]), children: c.cum[k] }, k)) }),
      ra ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_chung9.KetQuaCau, { dung: ra === "ok", hat: i, children: [
          ra === "ok" ? "Chính xác: " : "Câu đúng: ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: c.mau })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn b-r", "data-act": "exnext", onClick: sangCau, children: [
          "Tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_chung9.Icon, { ve: "next", s: 16 })
        ] }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "chips", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "btn b-o", "data-act": "clear", disabled: !ghep.length, onClick: () => setGhep([]), children: "Xóa" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "btn b-r", "data-act": "check", disabled: ghep.length !== c.cum.length, onClick: kiemTra, children: "Kiểm tra" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: cauGhep })
    ] });
  }
  (0, import_man8.dangKy)("phrases", (id) => {
    const khoa = khoaModule("phrase");
    if (khoa) return khoa;
    const so2 = id ? import_app9.A.PHRASES.findIndex((x) => x.id === id) : -1;
    if (id && so2 < 0) return null;
    return so2 < 0 ? { title: "Câu mẫu Writing", crumb: [import_app9.A.url.more(), "Module khác"], edit: () => "#/cau-mau", than: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(DanhSach7, {}) } : { title: "Câu mẫu · " + import_app9.A.PHRASES[so2].name, crumb: [GOC3, "Câu mẫu Writing"], edit: () => "#/cau-mau", than: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(MotNhom, { so: so2 }) };
  });

  // man/hoc-vien/SoCauSai.tsx
  var import_react8 = __toESM(require_react());
  var import_app10 = __toESM(require_app());
  var import_chung10 = __toESM(require_chung());
  var import_html5 = __toESM(require_html());
  var import_man9 = __toESM(require_man());
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  var doc2 = () => ({ ses: "all", sk: "all", st: "open", ...JSON.parse(sessionStorage.getItem("itts-mk") || "{}") });
  function SoCauSai({ cid }) {
    (0, import_man9.useDuLieu)();
    const M = import_app10.A.mistakes, giu = (0, import_man9.useGiuCho)(), [luu, datLuu] = (0, import_react8.useState)(doc2), SS = import_app10.A.sessionsOf(cid).filter((S) => M.items(S).length), f = luu.ses !== "all" && !SS.some((S) => S.id === luu.ses) ? { ...luu, ses: "all" } : luu, list = (f.ses === "all" ? SS : SS.filter((S) => S.id === f.ses)).flatMap((S) => M.items(S)), open = M.sum(list.filter((x) => x.st === "open")), mot = f.ses !== "all" ? import_app10.A.findSession(f.ses) : void 0, dau2 = SS.find((S) => M.count(S)), ky = (import_app10.A.findCourse(cid) || { exam: "" }).exam, h = M.listHTML(list, f, "all");
    (0, import_man9.useNghe)("click", (e) => {
      const b = e.target.closest("[data-mkf]");
      if (!b) return;
      const [, k, v] = b.dataset.mkf.match(/^(\w+):(.*)$/s), moi2 = { ...f, ...k === "sk" ? {} : { sk: "all" }, [k]: v };
      sessionStorage.setItem("itts-mk", JSON.stringify(moi2));
      giu(b, () => datLuu(moi2));
    });
    (0, import_react8.useLayoutEffect)(() => {
      document.querySelectorAll("#view .ws-list details").forEach((d) => d.open = d.matches(".ws-card:first-child"));
    }, [h]);
    const nut = !open ? null : mot ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn b-r", "data-mk": `all:${mot.id}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "redo", s: 16 }),
      ` Sửa câu sai Bài ${mot.no} `,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", { className: "ws-badge", children: open })
    ] }) : dau2 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn b-r", "data-mk": `all:${dau2.id}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_chung10.Icon, { ve: "redo", s: 16 }),
      " " + import_app10.A.uiTx("wsRedo", { n: M.count(dau2), b: dau2.no })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "stack ws-page", children: [
      nut ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        import_chung10.DauTrang,
        {
          tour: "ws-head",
          tren: import_app10.A.courseName(import_app10.A.findCourse(cid)),
          ten: "Sổ câu sai",
          phu: "Đây là những câu bạn đã làm sai trong các bài học, kèm đáp án và giải thích. Khi bạn làm lại đúng, câu đó sẽ chuyển sang Đã xong.",
          ben: nut
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html5.Html, { h: import_app10.A.wrongTabs("l", cid) }),
      SS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ws-f", children: [["all", "Mọi bài học"], ...SS.map((S) => [S.id, "Bài " + S.no])].map(([k, t9]) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "ws-chip", "data-mkf": `ses:${k}`, "aria-pressed": f.ses === k, children: t9 }, k)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html5.Html, { h }) }),
      open >= 3 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html5.Html, { h: import_app10.A.k1ThuO("cau-sai", ky) }) : null
    ] });
  }
  (0, import_man9.dangKy)("mistakes", (cid0) => {
    const cid = cid0 || import_app10.A.MAIN_COURSE;
    if (!import_app10.A.findCourse(cid)) return null;
    return {
      title: "Sổ câu sai",
      crumb: [import_app10.A.url.course(cid), import_app10.A.courseName(import_app10.A.findCourse(cid))],
      edit: () => "#/khung-gio-mentor",
      path: () => import_app10.A.url.mistakes(cid),
      than: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SoCauSai, { cid })
    };
  });

  // man/hoc-vien/TienDo.tsx
  var import_react10 = __toESM(require_react());
  var import_app12 = __toESM(require_app());
  var import_chung12 = __toESM(require_chung());
  var import_html6 = __toESM(require_html());
  var import_man10 = __toESM(require_man());
  var import_manh = __toESM(require_manh());

  // man/hoc-vien/BieuDo.tsx
  var import_react9 = __toESM(require_react());
  var import_app11 = __toESM(require_app());
  var import_chung11 = __toESM(require_chung());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  var VE = 176;
  var M_BAI = ["#12A66A", "#F59E0B", "#DADDE3"];
  var M_NGAY = { dat: "#12A66A", chua: "#F59E0B", khong: "#2563EB" };
  var M_HUONG = { len: "#0B7A53", xuong: "#D92D20", ngang: "#2563EB", dau: "#475467" };
  var t2 = (k, o2) => import_app11.A.uiTx(k, o2);
  function phanTram(L) {
    const tong = L.reduce((a, n) => a + n, 0);
    if (!tong) return L.map(() => 0);
    const le = L.map((n) => n / tong * 100), P = le.map(Math.floor);
    let du2 = 100 - P.reduce((a, n) => a + n, 0);
    le.map((n, i) => [n - P[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => {
      if (du2-- > 0) P[i]++;
    });
    return P;
  }
  function doan(P) {
    const doc3 = P.slice(1).map((p2, i) => (p2[1] - P[i][1]) / (p2[0] - P[i][0])), m = P.map((_, i) => {
      var _a;
      const a = doc3[i - 1], b = doc3[i];
      if (a == null || b == null) return (_a = a != null ? a : b) != null ? _a : 0;
      return a * b <= 0 ? 0 : 2 * a * b / (a + b);
    });
    return P.slice(1).map((p2, k) => {
      const i = k + 1, q = P[k], h = (p2[0] - q[0]) / 3;
      return `C${q[0] + h} ${q[1] + h * m[i - 1]} ${p2[0] - h} ${p2[1] - h * m[i]} ${p2[0]} ${p2[1]}`;
    });
  }
  var cong = (P) => P[0] ? `M${P[0][0]} ${P[0][1]}` + doan(P).join("") : "";
  function The2({ ten, ben, children, rong }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "section",
      {
        className: "card p-5 max-640:p-4 flex flex-col gap-4" + (rong ? " [@container_(min-width:640px)_and_(max-width:959px)]:col-span-2" : ""),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-x-3 gap-y-1 min-h-6", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { className: "m-0 text-16 leading-[1.4] font-bold", children: ten }),
            ben
          ] }),
          children
        ]
      }
    );
  }
  var ChuThich = ({ ds }) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { "data-chu-thich": "", className: "list-none m-0 p-0 mt-auto flex flex-wrap justify-center gap-x-4 gap-y-1 text-13 text-ink2", children: ds.map(([ten, hinh]) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("li", { className: "flex items-center gap-1.5", children: [
    hinh,
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: ten })
  ] }, ten)) });
  var Cham = ({ mau: mau2 }) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "w-2.5 h-2.5 rounded-full flex-none", style: { background: mau2 } });
  function Truc({ moc, cao, chu: chu23 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: moc.map((v) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { "data-moc": v, className: "absolute inset-x-0 h-0 border-0 border-t border-line " + (v === moc[0] ? "border-solid" : "border-dashed"), style: { top: cao(v) + "%" }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "absolute right-full mr-2 [transform:translateY(-50%)] text-12 leading-none text-mute whitespace-nowrap", children: chu23(v) }) }, v)) });
  }
  function VongBai({ so: so2 }) {
    const pt = phanTram(so2), tong = so2.reduce((a, n) => a + n, 0), ten = [t2("tdXong"), t2("tdDang"), t2("tdChua")], R = 58, N = 26;
    let di9 = 0;
    const cung = so2.map((n, i) => {
      const dau2 = di9, phan2 = tong ? n / tong : 0;
      di9 += phan2;
      return { i, dau: dau2, phan: phan2, goc: (dau2 + phan2 / 2) * 2 * Math.PI };
    });
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(The2, { ten: t2("tdBai"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { "data-vong": "", className: "relative", style: { height: VE + 24 }, role: "img", "aria-label": ten.map((x, i) => `${x} ${pt[i]}%`).join(", "), children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("svg", { className: "absolute left-1/2 top-1/2 -ml-[71px] -mt-[71px]", width: "142", height: "142", viewBox: "-71 -71 142 142", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("circle", { r: R, fill: "none", stroke: M_BAI[2], strokeWidth: N, opacity: tong ? 0 : 1 }),
          cung.map(
            ({ i, dau: dau2, phan: phan2 }) => phan2 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              "circle",
              {
                r: R,
                fill: "none",
                stroke: M_BAI[i],
                strokeWidth: N,
                pathLength: 100,
                strokeDasharray: `${Math.max(phan2 * 100 - (phan2 < 1 ? 0.6 : 0), 0.4)} 100`,
                transform: `rotate(${dau2 * 360 - 90})`
              },
              i
            ) : null
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "absolute inset-0 grid place-content-center text-center", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("b", { className: "text-22 leading-[1.2]", children: [
            pt[0],
            "%"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { className: "text-12 leading-[1.3] text-mute", children: t2("tdGiua") })
        ] }),
        cung.map(({ i, phan: phan2, goc }) => {
          if (phan2 < 0.12 || phan2 === 1) return null;
          const s = Math.sin(goc), c = Math.cos(goc), phai = s >= 0, giua = Math.abs(s) < 0.3, x = 79 * s, y2 = -79 * c;
          return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
            "div",
            {
              "data-phan": "",
              className: "absolute w-max max-w-[92px] text-12 leading-[1.35] " + (giua ? "text-center" : phai ? "text-left" : "text-right"),
              style: {
                maxWidth: giua ? void 0 : `min(92px, calc(50% - ${(Math.abs(x) - 10).toFixed(1)}px))`,
                left: `calc(50% + ${(x + (phai ? 1 : -1)).toFixed(1)}px)`,
                top: `calc(50% + ${y2.toFixed(1)}px)`,
                transform: `translate(${giua ? "-50%" : phai ? "0" : "-100%"},${(-50 - 50 * c * Math.abs(c)).toFixed(0)}%)`
              },
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { className: "block", children: ten[i] }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "text-mute", children: [
                  pt[i],
                  "%"
                ] })
              ]
            },
            i
          );
        })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ChuThich, { ds: ten.map((x, i) => [`${x} (${t2("tdN", { n: so2[i] })})`, /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Cham, { mau: M_BAI[i] })]) })
    ] });
  }
  function CotNgay({ ds, muc }) {
    const lon = Math.max(muc, 1, ...ds.map((d) => d[1])), buoc = [5, 10, 15, 20, 30, 60, 120, 240].find((b) => lon / b <= 4.5) || 360, dinh = Math.ceil(lon / buoc) * buoc, moc = Array.from({ length: dinh / buoc + 1 }, (_, i) => i * buoc), cao = (v) => 100 - v / dinh * 100;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      The2,
      {
        ten: t2("tdPhut"),
        ben: muc ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "flex items-center gap-1.5 text-13 text-ink2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "w-5 flex-none h-0 border-0 border-t-2 border-dashed border-pur" }),
          t2("tdMuc", { n: muc })
        ] }) : null,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "mt-auto pt-6 pl-7", role: "img", "aria-label": ds.map((d) => `${d[0]} ${d[1]}` + (muc ? " " + t2(d[1] >= muc ? "tdDat" : "tdKhongDat") : "")).join(", "), children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { "data-ve": "ngay", className: "relative", style: { height: VE }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Truc, { moc, cao, chu: (v) => v }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "absolute inset-0 flex", children: ds.map(([ten, v], i) => {
                const h = v / dinh * VE, cach = (muc - v) / dinh * VE, sat = cach > 0 && cach < 24, trong = sat && h > 28;
                return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex-1 flex flex-col justify-end items-center", children: [
                  trong ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { "data-nhan": "", className: "text-13 leading-none mb-1 px-0.5 py-0.5 bg-card", style: sat ? { marginBottom: cach + 4 } : void 0, children: v }),
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { "data-tri": v, "data-cot": "", "data-mau": muc ? v >= muc ? "dat" : "chua" : "khong", className: "flex-none w-[58%] max-w-9 rounded-t-6 text-center text-ink", style: { height: h, background: M_NGAY[muc ? v >= muc ? "dat" : "chua" : "khong"] }, children: trong ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { "data-nhan": "", className: "block text-13 leading-none pt-2", children: v }) : null })
                ] }, ten + i);
              }) }),
              muc ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { "data-muc": "", className: "absolute inset-x-0 h-0 border-0 border-t-2 border-dashed border-pur", style: { top: `calc(${cao(muc)}% - 1px)` } }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex pt-2.5", children: ds.map(([ten], i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "flex-1 text-12 leading-[1.3] text-mute text-center", children: ten }, ten + i)) })
          ] }),
          muc ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ChuThich, { ds: [[t2("tdDat"), /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Cham, { mau: M_NGAY.dat })], [t2("tdKhongDat"), /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Cham, { mau: M_NGAY.chua })]] }) : null
        ]
      }
    );
  }
  var oDay = (P, i) => {
    const a = P[i - 1], b = P[i + 1], y2 = P[i][1];
    return !!a && !!b && y2 - a[1] > 25 && y2 - b[1] > 25 && y2 < 80;
  };
  var Nhan = ({ x, y: y2, tri, duoi, mau: mau2, children }) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "span",
      {
        "data-nhan": "",
        className: "absolute px-1.5 py-1 rounded-6 text-12 leading-[1.3] font-bold text-white whitespace-nowrap",
        style: { left: x + "%", top: `calc(${y2}% ${duoi ? "+" : "-"} 14px)`, transform: duoi ? "translateX(-50%)" : "translate(-50%,-100%)", background: mau2 },
        children
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("svg", { className: "absolute overflow-visible", width: "1", height: "1", style: { left: x + "%", top: y2 + "%" }, "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("circle", { "data-tri": tri, r: "5", fill: "#fff", stroke: mau2, strokeWidth: "2.5" }) })
  ] });
  function useGon() {
    const khung = (0, import_react9.useRef)(null);
    (0, import_react9.useLayoutEffect)(() => {
      var _a, _b, _c;
      const el = khung.current;
      if (!el) return;
      const do1 = () => {
        el.removeAttribute("data-gon");
        const R = [...el.querySelectorAll("[data-nhan]")].map((x) => x.getBoundingClientRect());
        const de = R.some((a, i) => R.slice(i + 1).some((b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
        el.toggleAttribute("data-gon", de);
      };
      do1();
      const ro = new ResizeObserver(do1);
      ro.observe(el);
      (_a = document.fonts) == null ? void 0 : _a.ready.then(do1);
      (_c = (_b = document.fonts) == null ? void 0 : _b.addEventListener) == null ? void 0 : _c.call(_b, "loadingdone", do1);
      return () => {
        var _a2, _b2;
        ro.disconnect();
        (_b2 = (_a2 = document.fonts) == null ? void 0 : _a2.removeEventListener) == null ? void 0 : _b2.call(_a2, "loadingdone", do1);
      };
    });
    return khung;
  }
  function DiemTuan({ ds }) {
    const V = ds.map((d) => d[1]), day = Math.min(80, Math.max(0, Math.floor((Math.min(...V) - 5) / 10) * 10)), dinh = Math.min(100, Math.max(day + 20, Math.ceil(Math.max(...V) / 10) * 10)), buoc = dinh - day > 50 ? 20 : 10, moc = Array.from({ length: Math.floor((dinh - day) / buoc) + 1 }, (_, i) => day + i * buoc), cao = (v) => 100 - (v - day) / (dinh - day) * 100, P = ds.map(([, v], i) => [(i + 0.5) / ds.length * 100, cao(v)]), gon2 = ds.length > 5 || Math.max(...V) >= 100, lech = Math.max(1, +(import_app11.A.rule("bdNgang") || 2)), huong = V.map((v, i) => !i ? "dau" : Math.abs(v - V[i - 1]) < lech ? "ngang" : v > V[i - 1] ? "len" : "xuong"), TEN3 = { len: t2("tdTang"), xuong: t2("tdGiam"), ngang: t2("tdNgang"), dau: "" }, D = doan(P), khung = useGon();
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(The2, { ten: t2("tdTuan"), rong: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "mt-auto pt-8 pl-7", role: "img", "aria-label": ds.map((d, i) => `${d[0]} ${t2("tdDiem", { n: d[1] })} ${TEN3[huong[i]]}`.trim()).join(", "), children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { ref: khung, "data-ve": "tuan", className: "group relative", style: { height: VE }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Truc, { moc, cao, chu: (v) => v }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("svg", { className: "absolute inset-0 w-full h-full overflow-visible", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: [
            ["len", "xuong", "ngang"].map((h) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("linearGradient", { id: "td-" + h, x1: "0", y1: "0", x2: "0", y2: "100", gradientUnits: "userSpaceOnUse", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("stop", { offset: "0", stopColor: M_HUONG[h], stopOpacity: ".32" }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("stop", { offset: "1", stopColor: M_HUONG[h], stopOpacity: ".04" })
            ] }, h)),
            D.map((d, i) => {
              const q = P[i], h = huong[i + 1], dau2 = `M${q[0]} ${q[1]}${d}`;
              return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("g", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: `${dau2}L${P[i + 1][0]} 100L${q[0]} 100Z`, fill: `url(#td-${h})` }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { "data-doan": h, d: dau2, fill: "none", stroke: M_HUONG[h], strokeWidth: "3", strokeLinecap: "round", vectorEffect: "non-scaling-stroke" })
              ] }, i);
            })
          ] }),
          ds.map(([ten, v], i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(Nhan, { tri: v, duoi: oDay(P, i), x: P[i][0], y: P[i][1], mau: M_HUONG[huong[i]], children: [
            gon2 ? v : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "group-data-gon:hidden", children: t2("tdDiem", { n: v }) }),
            gon2 ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "hidden group-data-gon:inline", children: v })
          ] }, ten + i))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex pt-2.5", children: ds.map(([ten], i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "flex-1 text-12 leading-[1.3] text-mute text-center whitespace-nowrap", children: ds.length > 6 && (ds.length - 1 - i) % 2 ? "" : ten }, ten + i)) })
      ] }),
      D.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        ChuThich,
        {
          ds: [
            ["len", "M2 10 14 2"],
            ["xuong", "M2 2 14 10"],
            ["ngang", "M2 6H14"]
          ].map(([h, d]) => [
            TEN3[h],
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("svg", { className: "flex-none", width: "16", height: "12", viewBox: "0 0 16 12", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d, fill: "none", stroke: M_HUONG[h], strokeWidth: "3", strokeLinecap: "round" }) })
          ])
        }
      ) : null
    ] });
  }
  function DiemKyNang({ ds }) {
    const het = ds.map(([k, v], i) => ({ k, v, m: import_app11.A.skMeta(k), x: (i + 0.5) / ds.length * 100 })), L = het.flatMap((o2) => o2.v == null ? [] : [{ ...o2, v: o2.v, y: 100 - o2.v }]), muc = (v) => v >= +(import_app11.A.rule("bdTot") || 80) ? t2("tdTot") : v >= +(import_app11.A.rule("bdKha") || 70) ? t2("tdKha") : "", duong = cong(L.map((o2) => [o2.x, o2.y])), dau2 = L[0] ? L[0].x : 0, cuoi = L[L.length - 1] ? L[L.length - 1].x : 0, khung = useGon();
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("section", { className: "card p-5 max-640:p-4", role: "img", "aria-label": L.map((o2) => `${o2.m.name} ${o2.v}/100`).join(", "), children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "pt-7 pl-15 max-640:pl-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { ref: khung, "data-ve": "ky-nang", className: "group relative h-52", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          Truc,
          {
            moc: [0, 20, 40, 60, 80, 100],
            cao: (v) => 100 - v,
            chu: (v) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "max-640:hidden", children: t2("tdDiem", { n: v }) }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "min-641:hidden", children: v })
            ] })
          }
        ),
        L.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("svg", { className: "absolute inset-0 w-full h-full [mask-image:linear-gradient(#000,transparent)]", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("linearGradient", { id: "td-kn", x1: dau2, y1: "0", x2: cuoi, y2: "0", gradientUnits: "userSpaceOnUse", children: L.map((o2, i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("stop", { offset: (o2.x - dau2) / (cuoi - dau2), stopColor: o2.m.color }, o2.k)) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: `${duong}L${cuoi} 100L${dau2} 100Z`, fill: "url(#td-kn)", opacity: ".3" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("svg", { className: "absolute inset-0 w-full h-full overflow-visible", viewBox: "0 0 100 100", preserveAspectRatio: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("path", { d: duong, fill: "none", stroke: "url(#td-kn)", strokeWidth: "3", vectorEffect: "non-scaling-stroke" }) })
        ] }) : null,
        L.map((o2, i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "absolute bottom-0 w-0 border-0 border-l border-dashed opacity-60", style: { left: o2.x + "%", top: o2.y + "%", borderColor: o2.m.color } }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(Nhan, { tri: o2.v, duoi: oDay(L.map((o3) => [o3.x, o3.y]), i), x: o2.x, y: o2.y, mau: o2.m.color, children: [
            o2.v,
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "max-1000:hidden group-data-gon:hidden", children: t2("tdDiem", { n: "/100" }) }),
            muc(o2.v) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "max-480:hidden", children: " · " + muc(o2.v) }) : null
          ] })
        ] }, o2.k))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex pt-3", children: het.map((o2) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "flex-1 flex items-center justify-center gap-1.5 max-480:flex-col max-480:gap-0.5 text-14 max-640:text-13 text-ink2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "inline-flex", style: { color: o2.m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_chung11.Icon, { ve: o2.m.icon, s: 17 }) }),
        o2.m.name
      ] }, o2.k)) })
    ] }) });
  }
  function Dau({ ten, phu, mau: mau2, ben }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "flex flex-wrap items-end justify-between gap-x-4 gap-y-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "m-0", children: ten }),
        phu || mau2 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "m-0 mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-14 text-mute", children: [
          phu,
          mau2 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tag t-amb", children: t2("tdMau") }) : null
        ] }) : null
      ] }),
      ben
    ] });
  }
  function BieuDo({ cid, ky, ben }) {
    const D = import_app11.A.tienDo.bieuDo(cid);
    if (!D) return ben ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex", children: ben }) : null;
    const kn = D.kyNang.filter(([k]) => k === "core" ? ky === "APTIS" : ky !== "TOEIC" || k === "listening" || k === "reading"), B = D.baiHoc, tuan = D.diemTuan.slice(-8);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "stack pg-sec gap-3 [container-type:inline-size]", "data-bdtd": "tong", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Dau, { ten: t2("tdT"), phu: t2("tdS"), mau: D.mau, ben }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "grid gap-3.5 grid-cols-[minmax(0,1fr)] [@container_(min-width:640px)]:grid-cols-[repeat(2,minmax(0,1fr))] [@container_(min-width:960px)]:grid-cols-[repeat(3,minmax(0,1fr))]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(VongBai, { so: [B.xong, B.dang, B.chua] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CotNgay, { ds: D.phutNgay.ds, muc: D.phutNgay.mucTieu }),
          tuan.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DiemTuan, { ds: tuan }) : null
        ] })
      ] }),
      kn.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "stack pg-sec gap-3", "data-bdtd": "ky-nang", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          Dau,
          {
            ten: t2("tdKn"),
            phu: t2("tdKnS"),
            mau: D.mau,
            ben: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { className: "list-none m-0 p-0 flex flex-wrap gap-2 max-480:w-full max-480:flex-nowrap max-480:gap-1.5", children: kn.map(([k, v]) => {
              const m = import_app11.A.skMeta(k);
              return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("li", { "data-kn": k, className: "card flex items-center gap-1.5 px-2.5 py-2 rounded-10 text-14 leading-[1.4] text-mute whitespace-nowrap max-480:flex-1 max-480:flex-col max-480:gap-0 max-480:text-12 max-480:px-1", children: [
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "inline-flex max-480:hidden", style: { color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_chung11.Icon, { ve: m.icon, s: 17 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { className: "text-ink", children: m.name }),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: v == null ? "–" : v + "/100" })
              ] }, k);
            }) })
          }
        ),
        kn.some(([, v]) => v != null) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DiemKyNang, { ds: kn }) : null
      ] }) : null
    ] });
  }

  // man/hoc-vien/TienDo.tsx
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  var KHOA2 = "itts-prog-c";
  function chonChang() {
    const L = import_app12.A.tienDo.ky(), e = sessionStorage.getItem("itts-ex");
    let cid = sessionStorage.getItem(KHOA2);
    const k = L.find((c) => c.id === cid);
    if (e && (!k || k.exam !== e)) {
      const C2 = L.filter((c) => c.exam === e);
      cid = (C2.find((c) => c.id === import_app12.A.myCourse()) || C2.find((c) => import_app12.A.courseAccess(c.id) === "on") || C2[0] || { id: cid }).id;
    }
    if (L.some((c) => c.id === cid)) return cid;
    return (L.find((c) => c.id === import_app12.A.myCourse()) || L.find((c) => c.id === import_app12.A.MAIN_COURSE) || L[0] || { id: "" }).id;
  }
  function KyNang({ sk }) {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "skill-rows", children: Object.entries(sk).map(([k, [dung, tong]]) => {
      const m = import_app12.A.skillMeta[k], du2 = tong >= 5, v = du2 ? Math.round(dung / tong * 100) : 0;
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "skill-row grid grid-cols-[150px_minmax(0,1fr)_56px] gap-3.5 items-center text-14 max-480:grid-cols-[110px_minmax(0,1fr)_44px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "nm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "ico", style: { width: 30, height: 30, borderRadius: 8, background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: m.icon, s: 15 }) }),
          m.name
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { style: { width: v + "%", background: m.color } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "v", children: du2 ? v + "%" : "–" })
      ] }, k);
    }) });
  }
  function KyNangTrong({ ky }) {
    const L = (ky === "APTIS" ? ["core"] : []).concat(["listening", "reading", "writing", "speaking"]).flatMap((k) => {
      const P = import_app12.A.PRACTICE.filter((x) => x.skill === k && import_app12.A.examOf(x) === ky);
      return P.length ? [{ k, m: import_app12.A.skMeta(k), T: P.find((x) => import_app12.A.guestCan("p", x.id)) }] : [];
    });
    if (L.length < 2) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: import_app12.A.uiTx("hzSkill") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "hz-next hz-sk max-640:grid-cols-[repeat(2,minmax(0,1fr))]!", children: L.map(({ k, m, T: T2 }) => {
        const ruot = /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: m.icon, s: 20 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: m.name }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: "bar" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "muted", children: import_app12.A.uiTx("hzNoScore") }),
          T2 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("small", { children: [
            import_app12.A.uiTx("hzTry1") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: "next", s: 14 })
          ] }) : null
        ] });
        return T2 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: import_app12.A.url.exam(T2.id), className: "card hz-n flex flex-col gap-1 p-4.5 text-inherit no-underline can-hover:hover:bg-acT max-640:px-4 max-640:py-3.5 [&_small]:font-bold [&_small]:text-acI [&_b]:text-[16.5px] [&_b]:leading-[1.3]", children: ruot }, k) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "card hz-n flex flex-col gap-1 p-4.5 text-inherit no-underline can-hover:hover:bg-acT max-640:px-4 max-640:py-3.5 [&_small]:font-bold [&_small]:text-acI [&_b]:text-[16.5px] [&_b]:leading-[1.3]", children: ruot }, k);
      }) })
    ] });
  }
  var coKyNang = (ky) => new Set(import_app12.A.PRACTICE.filter((x) => import_app12.A.examOf(x) === ky && /^(core|listening|reading|writing|speaking)$/.test(x.skill)).map((x) => x.skill)).size > 1;
  function diem5(t9) {
    if (t9.score10 == null) return t9.trang ? import_app12.A.uiTx("histTrang") : t9.skill === "speaking" ? "Đã nói" : t9.words + " từ";
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      t9.n ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "muted", children: import_app12.A.uiTx("histRaw", { dung: import_app12.A.num1(t9.r), tong: t9.n }) }),
        " "
      ] }) : null,
      import_app12.A.num1(t9.score10) + "/10",
      t9.phan ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "muted", children: import_app12.A.uiTx("histPhan") })
      ] }) : null
    ] });
  }
  function LichSu({ ds }) {
    const PT = import_app12.A.pager("tests", ds, { don: "pgkLuot" });
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "card pad stack pg-sec gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "row", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { className: "pg-h3", children: "Lịch sử luyện tập & thi thử" }) }),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "hist flex flex-col [&_a]:text-inherit [&_a]:no-underline can-hover:[&_a:hover]:text-acI", "data-pgl": "tests", children: PT.rows.map((t9) => {
          const u = import_app12.A.tienDo.link(t9), canThiep = !!t9.flags && import_app12.A.clk.cheated(t9.flags);
          const ruot = /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
              t9.title,
              t9.flags ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: `tag ${canThiep ? "t-red" : "t-gray"} not-italic text-11 px-1.75 py-0.5 ml-1 [vertical-align:1px]`, title: import_app12.A.clk.text(t9.flags), children: canThiep ? "Có can thiệp" : "Rời trang" })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "muted", children: new Date(t9.date).toLocaleDateString("vi-VN") }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("b", { children: [
              diem5(t9),
              u ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: "next", s: 14 }) : null
            ] })
          ] });
          const k = ds.indexOf(t9);
          return u ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: u, children: ruot }, k) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { children: ruot }, k);
        }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html6.Html, { h: PT.html })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "muted", children: import_app12.A.uiTx("progNoHist") })
    ] });
  }
  function TienDo() {
    (0, import_man10.useDuLieu)();
    const giu = (0, import_man10.useGiuCho)(), [cid, datCid] = (0, import_react10.useState)(chonChang), owned = import_app12.A.tienDo.ky(), st = import_app12.A.store.get(), c = owned.find((x) => x.id === cid), tests = st.tests || [];
    const doi = (id, nut) => {
      sessionStorage.setItem(KHOA2, id);
      import_app12.A.pickExam((import_app12.A.findCourse(id) || { exam: "" }).exam);
      giu(nut, () => datCid(id));
    };
    const ky = c ? c.exam : import_app12.A.startExam(), kyCua = (t9) => {
      const T2 = import_app12.A.PRACTICE.find((x) => x.id === t9.id);
      return T2 ? import_app12.A.examOf(T2) : "VSTEP";
    }, coDe = import_app12.A.PRACTICE.some((x) => import_app12.A.examOf(x) === ky), coThi = import_app12.A.MOCKS.some((x) => import_app12.A.examOf(x) === ky), de = tests.filter((t9) => t9.skill !== "mock" && !t9.phan && kyCua(t9) === ky), coDiem = de.filter((t9) => t9.score10 != null), tb = coDiem.length ? coDiem.reduce((a, t9) => a + t9.score10, 0) / coDiem.length : null, moi2 = !tests.length && !Object.keys(st.lessons || {}).length;
    if (!c && moi2) {
      const H2 = import_app12.A.heroCta();
      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          import_chung12.MoDau,
          {
            mood: "hi",
            ten: import_app12.A.uiTx("hzFirst"),
            phu: import_app12.A.uiTx(coDe ? "progFresh" : "progFreshLes"),
            nut: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-r", href: H2.href, children: H2.btn }),
              coDe ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-o", href: import_app12.A.url.kho(ky), children: import_app12.A.uiTx("hzPrac") }) : null
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(KyNangTrong, { ky })
      ] });
    }
    const chon = c && owned.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "pg-csel max-640:w-full", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "vh", children: "Chọn chặng" }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("select", { className: "px-2 py-1.5 rounded-8 border border-line2 text-14 bg-card text-ink", "data-pcs": "", value: cid, onChange: (e) => doi(e.target.value, e.target), children: owned.map((x) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: x.id, children: import_app12.A.courseName(x) }, x.id)) })
    ] }) : null;
    let oThi = null, kyNang = null;
    if (c) {
      const cs = import_app12.A.sessionsOf(c.id), ke = import_app12.A.courseAccess(c.id) === "on" ? cs.find((x) => !import_app12.A.sessionStats(x).done) : void 0, ten = import_app12.A.courseName(c);
      if (!tests.some((t9) => t9.score10 != null) && !cs.some((x) => import_app12.A.sessionStats(x).started))
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          chon ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex", children: chon }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "card pad hz-wait flex items-center gap-4 text-ink max-640:flex-wrap [&>div]:flex-1 [&>div]:min-w-0 [&>svg]:text-acI [&>svg]:flex-none [&_p]:mx-0 [&_p]:mt-0.5 [&_p]:mb-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: "chart", s: 28 }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: import_app12.A.uiTx("hzNoData") }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "muted", children: import_app12.A.uiTx(coDe ? "hzNoDataS" : "progFreshLes") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "flex flex-wrap gap-2", children: [
              ke ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-r", href: import_app12.A.url.lesson(ke.id), children: "Học Bài " + ke.no }) : null,
              coDe ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-o", href: import_app12.A.url.kho(ky), children: import_app12.A.uiTx("hzPrac") }) : null
            ] })
          ] }),
          coKyNang(ky) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(KyNangTrong, { ky }) : null
        ] });
      const thi = tests.filter((t9) => {
        if (t9.skill !== "mock" || t9.score10 == null || t9.phan) return false;
        const M = import_app12.A.MOCKS.find((x) => x.id === t9.id);
        return M ? import_app12.A.examOf(M) === c.exam : c.exam === "VSTEP";
      });
      const rutGon = tests.some((t9) => {
        const M = t9.skill === "mock" && t9.phan ? import_app12.A.MOCKS.find((x) => x.id === t9.id) : void 0;
        return !!M && import_app12.A.examOf(M) === c.exam;
      });
      if (coThi && tests.some((t9) => t9.skill === "mock" && (t9.score10 != null || t9.phan)))
        oThi = /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card kpi", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: `Thi thử ${c.exam} gần nhất` }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: thi.length ? import_app12.A.num1(thi[0].score10) : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: thi.length ? thi.length + " lần thi" : import_app12.A.uiTx(rutGon ? "kpMkPhan" : "kpMk0") })
        ] });
      kyNang = /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "card pad stack pg-sk", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { className: "pg-h3", children: "Kỹ năng trong bài học " + ten }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "muted text-13 m-0", children: "Tỷ lệ đúng trong những câu bạn đã làm." }),
        cs.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(KyNang, { sk: import_app12.A.tienDo.kyNang(cs) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "muted", children: "Chặng này chưa mở bài nào. Số liệu sẽ hiện khi bạn bắt đầu học." })
      ] });
    }
    const dau2 = ky === "VSTEP" && !!import_app12.A.loTrinh.tienTri(), s1 = import_app12.A.sessionsOf(cid || import_app12.A.myCourse() || import_app12.A.MAIN_COURSE)[0];
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(BieuDo, { cid, ky, ben: chon }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "stack pg-sec gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Tổng quan" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "pg-top grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3.5 items-stretch max-1100:grid-cols-[1fr] [&:has(.po-wait)]:grid-cols-[1fr]" + (dau2 ? "" : " no-odds"), children: [
          dau2 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "card pad pg-odds flex items-center max-640:p-3.5", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_manh.NhaTienTri, {}) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "kpis pg-kpis grid-cols-[repeat(2,minmax(0,1fr))] gap-3 max-640:gap-2.5 [&:not(:has(*))]:hidden", children: [
            oThi,
            !coDe || c && tb == null ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card kpi", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: `Điểm luyện tập ${ky} trung bình` }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: tb == null ? "—" : import_app12.A.num1(tb) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: tb == null ? "Chưa làm đề nào" : de.length + " đề" })
            ] }),
            c ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { className: "card kpi kpi-btn", "data-streak": "", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("small", { children: [
                "Chuỗi ngày học ",
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "inline-flex [vertical-align:-2px]", style: { color: "var(--red)" }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Icon, { ve: "flame", s: 14 }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: import_app12.A.store.streak() + " ngày" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: "Bấm để xem lịch" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "stack pg-sec gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "sec-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: import_app12.A.uiTx("tdSk2") }),
          coDe ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "muted", style: { fontSize: 14 }, href: import_app12.A.url.kho(ky), children: "Mở Luyện tập" }) : null
        ] }),
        moi2 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_chung12.Be, { mood: "think", s: 64 }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "muted", children: import_app12.A.uiTx(coDe ? "progFresh" : "progFreshLes") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8 }, children: [
            s1 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-r", href: import_app12.A.url.lesson(s1.id), children: "Học Bài 1" }) : null,
            coDe ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn " + (s1 ? "b-o" : "b-r"), href: import_app12.A.url.kho(ky), children: "Làm đề luyện" }) : null
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "pg-two grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3.5 max-900:grid-cols-[1fr] items-stretch [&:not(:has(>:nth-child(2)))]:grid-cols-[1fr]", children: [
          import_app12.A.weakCard && import_app12.A.myExams(import_app12.A.examList()).includes("VSTEP") && import_app12.A.weakTypes().some((x) => x.n) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html6.Html, { h: import_app12.A.weakCard() }) : null,
          kyNang
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "stack pg-sec gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "sec-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Thói quen học" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "muted", style: { fontSize: 13 }, children: "Chung cho mọi chặng" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "pg-two grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3.5 max-900:grid-cols-[1fr] items-stretch [&:not(:has(>:nth-child(2)))]:grid-cols-[1fr]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html6.Html, { h: import_app12.A.streakWeek ? import_app12.A.streakWeek() : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html6.Html, { h: import_app12.A.pace ? import_app12.A.pace.card() : "" })
        ] })
      ] }),
      coDe || coThi || tests.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LichSu, { ds: tests }) : null
    ] });
  }
  (0, import_man10.dangKy)("progress", () => ({ title: "Tiến độ học tập", edit: () => "#/quy-tac-hoc", than: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TienDo, {}) }));

  // man/hoc-vien/HoSo.tsx
  var import_react11 = __toESM(require_react());
  var import_app13 = __toESM(require_app());
  var import_DongKyThi = __toESM(require_DongKyThi());
  var import_chung13 = __toESM(require_chung());
  var import_html7 = __toESM(require_html());
  var import_man11 = __toESM(require_man());
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var nho2 = { fontSize: 14 };
  var tieuDe = { fontSize: 18 };
  function Muc({ id, ve: ve3, ten, mo: mo2, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("details", { className: "pf-sec [&>summary]:[list-style:none]", id, open: mo2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("summary", { className: "hb-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: import_app13.A.icon[ve3] ? ve3 : "gear", s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hb-tx", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: import_app13.A.uiTx(ten) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "next", s: 16 })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "stack px-1 pt-3.5 pb-2.5", children })
    ] });
  }
  function NutHaiLan({ act, ten, hoi: hoi2, lam }) {
    const [cho, datCho] = (0, import_react11.useState)(false), [ban, datBan] = (0, import_react11.useState)(false);
    (0, import_react11.useEffect)(() => {
      if (!cho || ban) return;
      const t9 = setTimeout(() => datCho(false), 6e3);
      return () => clearTimeout(t9);
    }, [cho, ban]);
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      "button",
      {
        className: "btn " + (cho ? "b-r" : "b-o"),
        "data-act": act,
        disabled: ban,
        onBlur: () => !ban && datCho(false),
        onClick: () => {
          if (!cho) return datCho(true);
          const p2 = lam();
          if (p2) datBan(true);
          else datCho(false);
        },
        children: cho ? hoi2 : ten
      }
    );
  }
  function O2({
    id,
    f,
    nhan,
    gt,
    phu,
    ...o2
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("label", { htmlFor: id, children: nhan }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("input", { id, "data-f": f, defaultValue: gt || "", ...o2 }),
      phu
    ] });
  }
  function DauHoSo({ sua, doi }) {
    const p2 = import_app13.A.store.get().profile, u = import_app13.A.auth ? import_app13.A.auth.user() : null, t9 = import_app13.A.targetField();
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "card pad pf-head flex items-center gap-4.5 flex-wrap max-759:gap-3.5 [&>div:nth-child(2)]:flex-1 [&>div:nth-child(2)]:min-w-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "avatar w-18 h-18 rounded-[50%] bg-acT text-acI grid place-items-center text-28 font-bold flex-none", children: (p2.name || "B").trim().charAt(0).toUpperCase() }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { style: { fontSize: 22 }, children: p2.name || "Học viên The Tutors" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted pf-goal", children: t9.set ? `Mục tiêu ${t9.exam} ${t9.val}` : import_app13.A.uiTx("noGoal") }),
        u ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted pf-acct", children: import_app13.A.auth.trial ? import_app13.A.uiTx("tryAcc", {}) || "Học viên mẫu của bản học thử" : `${(0, import_app13.chu)("acctTitle", "Tài khoản")}: ${u.phone || u.id + (u.id === "admin" ? " · quản trị" : " · học viên mẫu")}` }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.titles ? import_app13.A.titles.chip() : "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "pf-acts flex items-center gap-2 max-759:flex-[1_0_100%]", children: [
        import_app13.A.auth.trial ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn b-o btn-sm", "data-login": "save", "data-login-tab": "signup", children: import_app13.A.uiTx("trySignup", {}) }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { className: "btn b-o btn-sm", "data-act": "pfedit", "aria-expanded": sua, onClick: doi, children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: sua ? "check" : "pen", s: 16 }),
          " " + (sua ? import_app13.A.uiTx("profEditDone", {}) || "Xong" : import_app13.A.uiTx("profEditBtn", {}) || "Cập nhật thông tin")
        ] }),
        u ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { className: "btn b-link btn-sm", "data-logout": "", children: import_app13.A.auth.trial ? import_app13.A.uiTx("tryExitL", {}) || "Thoát học thử" : (0, import_app13.chu)("logoutBtn", "Đăng xuất") }) : null
      ] })
    ] });
  }
  function DangCo() {
    const k = import_app13.A.auth.tryKem, L = [import_app13.A.uiTx("tryCh_" + import_app13.A.auth.tryAi, {})].concat(
      import_app13.A.mentorModes().filter((m) => k.mt.includes(m[0])).map((m) => import_app13.A.uiTx("tryChMentor", {}) + " " + import_app13.A.lowF(m[1])),
      import_app13.A.modDs().filter((M) => k.mod.includes(M.id)).map((M) => M.name)
    );
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "hb-row", "data-thuchon": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "book", s: 18 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "hb-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: import_app13.A.uiTx("tryCo", {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: L.join(" · ") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "btn b-o btn-sm ml-auto flex-none", children: import_app13.A.uiTx("tryDoi", {}) })
    ] });
  }
  function FormThongTin() {
    const p2 = import_app13.A.store.get().profile;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "card pad stack", id: "pf-info", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { style: tieuDe, children: "Thông tin học tập" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted", style: nho2, children: import_app13.A.uiTx("profEditNote", {}) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "form", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O2, { id: "f-name", f: "name", nhan: "Tên hiển thị", gt: p2.name, placeholder: "Ví dụ: Lan", autoComplete: "nickname" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O2, { id: "f-full", f: "fullName", nhan: "Họ và tên đầy đủ", gt: p2.fullName, placeholder: "Ví dụ: Nguyễn Thị Lan", autoComplete: "name", maxLength: 60 }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O2, { id: "f-phone", f: "phone", nhan: "Số điện thoại", gt: p2.phone, type: "tel", inputMode: "tel", maxLength: 11, autoComplete: "tel" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          O2,
          {
            id: "f-email",
            f: "email",
            nhan: "Email",
            gt: p2.email,
            type: "email",
            autoComplete: "email",
            maxLength: 80,
            phu: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "muted", children: "Dùng khi mua khóa và nhận biên nhận" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          import_DongKyThi.DongKyThi,
          {
            id: "f",
            attr: "data-f",
            nhanNgay: "Ngày thi dự kiến",
            nhanDich: "Trình độ mục tiêu",
            phu: import_app13.A.hien("lotrinh") ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "text-13 font-semibold no-underline mt-0.5", href: import_app13.A.url.plan(), children: "Xem lộ trình đến ngày thi ›" }) : null
          }
        )
      ] })
    ] });
  }
  function MauNhan() {
    const p2 = import_app13.A.store.get().profile;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "stack", style: { gap: 6 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { style: nho2, children: "Màu nhấn" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "seg", role: "group", "aria-label": "Màu nhấn", children: [
        ["buddy", "Theo bé đồng hành"],
        ["brand", "Đỏ The Tutors"]
      ].map(([k, t9]) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        "button",
        {
          "data-bdtheme": k,
          "aria-pressed": (p2.bdTheme || "buddy") === k,
          onClick: () => {
            p2.bdTheme = k;
            import_app13.A.store.save();
            import_app13.A.applyBuddyTheme();
            import_app13.A.rerenderView();
          },
          children: t9
        },
        k
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "muted", style: { fontSize: 13 }, children: [
        "Khi chọn Theo bé, nút chính, mục đang chọn và khung chào sẽ có màu của ",
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.buddyName() }),
        ". Màu báo đúng, sai vẫn giữ nguyên."
      ] })
    ] });
  }
  function LienHe() {
    const C2 = import_app13.A.contact(), tel = String(C2.hotline || "").replace(/[^\d+]/g, ""), web = (u) => /^https?:\/\//.test(u || "");
    if (!(C2.hotline || C2.zalo || C2.email || (C2.branches || []).length)) return null;
    const ngoai = (href, t9) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { href, target: "_blank", rel: "noopener", children: t9 });
    const fb = [C2.facebook, C2.facebook2].filter(web);
    const dong = [
      ["Hotline", tel ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { href: "tel:" + tel, children: C2.hotline }) : null],
      ["Zalo", C2.zalo ? ngoai("https://zalo.me/" + String(C2.zalo).replace(/[^\d]/g, ""), C2.zalo) : null],
      ["Email", C2.email ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { href: "mailto:" + C2.email, children: C2.email }) : null],
      ["Website", web(C2.website) ? ngoai(C2.website, C2.website.replace(/^https?:\/\//, "")) : null],
      ...fb.map((u, i) => [fb.length > 1 ? "Fanpage " + (i + 1) : "Fanpage", ngoai(u, u.replace(/^https?:\/\/(www\.)?/, ""))]),
      ...(C2.branches || []).filter(Boolean).map((b, i) => ["Cơ sở " + (i + 1), b])
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Muc, { id: "lien-he", ve: "phone", ten: "pfContact", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted", style: nho2, children: `Cần hỗ trợ về khóa học, thanh toán hay đăng ký thi, bạn gọi hoặc nhắn cho ${C2.brand || "trung tâm"}.` }) }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "co-kv flex-1 min-w-60 flex flex-col max-600:min-w-full", children: dong.map(
        ([k, v]) => v ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "co-kv-r grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 px-0 py-2 [border-bottom:1px_solid_var(--line)] text-14", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: k }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: v })
        ] }, k) : null
      ) }),
      C2.company ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "muted", children: C2.company }) : null
    ] });
  }
  function DuLieuCuaBan({ xong }) {
    const demo = !!(import_app13.A.demo && import_app13.A.demo.on()), u = import_app13.A.auth ? import_app13.A.auth.user() : null;
    const dong = (ten, tx2, nut) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "row pf-dt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted", style: nho2, children: tx2 })
      ] }),
      nut
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Muc, { id: "du-lieu", ve: "trash", ten: "pfData", children: [
      demo ? dong(
        "Dữ liệu mẫu",
        "Bản demo có sẵn tiến độ, câu sai, kết quả và đơn mua để bạn xem app hoạt động thế nào. Dữ liệu được làm mới mỗi ngày, nên những gì bạn làm hôm nay sẽ được thay bằng bộ mẫu vào ngày mai.",
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          NutHaiLan,
          {
            act: "reset",
            ten: "Làm mới ngay",
            hoi: "Bấm lần nữa để làm mới",
            lam: () => {
              import_app13.A.demo.seed();
              import_app13.A.toast("Đã làm mới dữ liệu mẫu");
              xong();
            }
          }
        )
      ) : dong(
        "Xóa tiến độ học",
        "Xóa bài đã học và kết quả làm bài, không lấy lại được. Khóa đã mua, đơn hàng và ngày Mentor vẫn giữ nguyên.",
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          NutHaiLan,
          {
            act: "reset",
            ten: "Xóa tiến độ",
            hoi: "Bấm lần nữa để xóa",
            lam: () => {
              import_app13.A.store.reset();
              import_app13.A.toast("Đã xóa tiến độ");
              xong();
            }
          }
        )
      ),
      u && u.phone ? dong(
        (0, import_app13.chu)("acctDel", "Gỡ tài khoản khỏi máy này"),
        (0, import_app13.chu)(
          "acctDelNote",
          "Thao tác này xóa họ tên, số điện thoại, mật khẩu và mọi tiến độ của tài khoản khỏi trình duyệt. Sau khi xóa thì không khôi phục được."
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          NutHaiLan,
          {
            act: "delacct",
            ten: (0, import_app13.chu)("acctDelBtn", "Xóa tài khoản"),
            hoi: (0, import_app13.chu)("acctDelSure", "Bấm lần nữa để gỡ"),
            lam: () => {
              const xoa2 = () => import_app13.A.auth.removeAccount();
              if (!import_app13.A.tk || !import_app13.A.tk.sync) return xoa2();
              return Promise.race([import_app13.A.tk.sync(), new Promise((r) => setTimeout(r, 6e3))]).then(xoa2, xoa2);
            }
          }
        )
      ) : null
    ] });
  }
  function HoSo() {
    var _a, _b, _c, _d;
    (0, import_man11.useDuLieu)();
    const [sua, datSua] = (0, import_react11.useState)(() => /thong-tin$/.test(import_app13.A.loc.hash)), [lan, datLan] = (0, import_react11.useState)(0), [moBe] = (0, import_react11.useState)(() => /ban-dong-hanh/.test(import_app13.A.loc.hash));
    (0, import_man11.useNghe)("change", (e) => {
      const t9 = e.target, f = t9.dataset.f;
      if (!f) return;
      if (/^examDate/.test(f) && t9.value && t9.value < "2020") return;
      import_app13.A.setProfile(f, t9.value);
      import_app13.A.toast("Đã lưu");
      import_app13.A.rerenderView();
    });
    const luc = import_app13.A.tk && import_app13.A.tk.savedAt ? import_app13.A.tk.savedAt() : 0, d = new Date(luc || 0), hai = (n) => String(n).padStart(2, "0");
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DauHoSo, { sua, doi: () => datSua(!sua) }),
      ((_a = import_app13.A.auth) == null ? void 0 : _a.trial) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DangCo, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.tkNote ? import_app13.A.tkNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.ordCard ? import_app13.A.ordCard() : "" }),
      sua ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(FormThongTin, {}, lan) : null,
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.accountTable() }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.orderHistory ? import_app13.A.orderHistory() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.examRegCard && !((_b = import_app13.A.auth) == null ? void 0 : _b.trial) ? import_app13.A.examRegCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { style: tieuDe, children: import_app13.A.uiTx("pfMore") }),
          luc ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted", style: nho2, children: import_app13.A.uiTx("tkSaved", { luc: `${hai(d.getHours())}:${hai(d.getMinutes())} ${import_app13.A.fmtDate(d)}` }) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-col gap-1.5 w-full", children: [
          import_app13.A.auth && import_app13.A.auth.canPass ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "hb-row", "data-passdlg": "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "lock", s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hb-tx", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: import_app13.A.uiTx("passT") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "next", s: 16 })
          ] }) : null,
          import_app13.A.account().items.length && !((_c = import_app13.A.auth) == null ? void 0 : _c.trial) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "hb-row", "data-doigoi": "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "redo", s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hb-tx", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: import_app13.A.uiTx("dsT") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "next", s: 16 })
          ] }) : null,
          import_app13.A.doLuong && import_app13.A.doLuong.co() ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "hb-row", "data-ck-mo": "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "shield", s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hb-tx", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: import_app13.A.uiTx("ckOpen") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "next", s: 16 })
          ] }) : null,
          import_app13.A.titles && import_app13.A.titles.count ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("a", { className: "hb-row", href: import_app13.A.url.titles(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "award", s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "hb-tx", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: import_app13.A.uiTx("pfTitles") }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: import_app13.A.uiTx("pfTitlesN", import_app13.A.titles.count()) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "next", s: 16 })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Muc, { id: "buddy", ve: "user", ten: "pfBuddy", mo: moBe, children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted", style: nho2, children: "Bạn đồng hành khen, chọc và động viên bạn trong bài học, tập viết và thi thử. Mỗi bé một giọng, đổi lúc nào cũng được. Bạn có thể đặt tên riêng cho bé, tên mới hiện ở mọi lời thoại (lưu trên máy này)." }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html7.Html, { h: import_app13.A.buddyCards() })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Muc, { id: "giao-dien", ve: "gear", ten: "pfLook", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(MauNhan, {}),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.CongTacDoc, {})
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(LienHe, {}),
          ((_d = import_app13.A.auth) == null ? void 0 : _d.trial) ? null : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            DuLieuCuaBan,
            {
              xong: () => {
                datLan(lan + 1);
                import_app13.A.rerenderView();
              }
            }
          )
        ] })
      ] }),
      import_app13.A.SHOW_ADMIN_LINK ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("a", { className: "flex items-center justify-center gap-2 p-3 border border-dashed border-line2 rounded-12 text-mute no-underline text-14 font-semibold min-760:hidden", href: "admin.html", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_chung13.Icon, { ve: "gear", s: 18 }),
        " Trang quản trị"
      ] }) : null
    ] });
  }
  (0, import_man11.dangKy)("profile", () => ({
    title: "Hồ sơ",
    edit: () => /ban-dong-hanh/.test(import_app13.A.loc.hash) ? "#/ban-dong-hanh" : "#/thong-tin-trung-tam",
    than: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(HoSo, {})
  }));

  // man/hoc-vien/DanhHieu.tsx
  var import_app14 = __toESM(require_app());
  var import_chung14 = __toESM(require_chung());
  var import_html8 = __toESM(require_html());
  var import_man12 = __toESM(require_man());
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
  function Huy({ t: t9, s, mo: mo2 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_html8.Html, { h: import_app14.A.titles.medal(t9, s, mo2) });
  }
  function The3({ t: t9, ngay, deo }) {
    const T2 = import_app14.A.titles, p2 = ngay ? null : T2.prog(t9), ruot = /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Huy, { t: t9, s: 64, mo: !ngay }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "flex flex-col gap-1 flex-1 [&_b]:text-16 [&_b]:leading-[1.3] [&_small]:text-13 [&_small]:text-mute [&_small]:leading-[1.45]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: t9.title }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { children: ngay ? t9.desc || "" : T2.how(t9) }),
        ngay ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tt-meta flex flex-wrap gap-2 items-center text-12 mt-0.5", children: [
          deo ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tag t-grn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung14.Icon, { ve: "check", s: 13 }),
            " Đang đeo"
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "muted", children: `Nhận ngày ${import_app14.A.fmtDate(new Date(ngay))}` })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "tt-prog flex flex-col gap-1 text-12 mt-0.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("i", { style: { width: `${Math.round(p2.p * 100)}%` } }) }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "muted", children: p2.left })
        ] })
      ] })
    ] });
    return ngay || import_app14.A.adminMode && import_app14.A.adminMode() ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
      "button",
      {
        type: "button",
        className: `tt-card${ngay ? "" : " off"}${deo ? " on" : ""}`,
        "data-tt": t9.id,
        "aria-label": t9.title + (ngay ? ", xem lại và đeo" : ", xem trước"),
        onClick: () => T2.show(t9),
        children: ruot
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "tt-card off", children: ruot });
  }
  function DanhHieu() {
    var _a;
    (0, import_man12.useDuLieu)();
    const T2 = import_app14.A.titles, { got, wear, ds } = T2.boSuuTap(), dang = T2.worn(), co = ds.filter((t9) => got[t9.id]), chua = ds.filter((t9) => !got[t9.id]), gan = (_a = chua.map((t9) => ({ t: t9, p: T2.prog(t9).p })).sort((a, b) => b.p - a.p)[0]) == null ? void 0 : _a.t, nhom2 = (ten, L, tour) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "stack", style: { gap: 10 }, "data-tour-at": tour ? "titles-grid" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("h3", { className: "text-16 flex gap-2 items-baseline", children: [
        ten,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "muted", children: L.length })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3 max-640:grid-cols-[1fr]", children: L.map((t9) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(The3, { t: t9, ngay: got[t9.id], deo: wear === t9.id }, t9.id)) })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "hero tt-hero [&_p]:mt-0 [&_p]:max-w-[100ch] max-640:[&_p]:text-14", "data-tour-at": "titles-wear", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "tt-hero-m", children: dang ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Huy, { t: dang, s: 96 }) : gan ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Huy, { t: gan, s: 96, mo: true }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "stack", style: { gap: 6 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "eyebrow", children: dang ? "Danh hiệu đang đeo" : "Bộ sưu tập danh hiệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: dang ? dang.title : co.length ? "Chọn một danh hiệu để đeo" : "Danh hiệu đầu tiên đang chờ bạn" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { children: dang ? "Danh hiệu này hiện cạnh tên bạn ở Hồ sơ và Trang chủ. Muốn đổi, bạn bấm vào danh hiệu khác bên dưới." : gan ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
            "Gần nhất: ",
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: gan.title }),
            `. ${T2.how(gan)}.`
          ] }) : "Khi học xong một bài, xong chặng hay đạt điểm thi thử, bạn sẽ nhận được danh hiệu." }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "tt-count flex items-center gap-2.5 text-14 text-mute mt-1.5 max-w-[420px] [&_b]:text-ink", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("i", { style: { width: `${ds.length ? Math.round(co.length / ds.length * 100) : 0}%` } }) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: `${co.length}/${ds.length}` }),
              " danh hiệu"
            ] })
          ] })
        ] })
      ] }),
      ds.length ? null : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_chung14.Be, { mood: "think", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "muted", children: "Trung tâm chưa mở danh hiệu nào. Khi có, danh hiệu sẽ hiện ở đây." })
      ] }),
      nhom2("Đã đạt", co, !chua.length),
      nhom2("Chưa đạt", chua, true)
    ] });
  }
  (0, import_man12.dangKy)("titles", () => ({ title: "Danh hiệu", crumb: [import_app14.A.url.profile(), "Hồ sơ"], edit: () => "#/danh-hieu-suu-tam", than: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DanhHieu, {}) }));

  // man/hoc-vien/BaiGiao.tsx
  var import_react12 = __toESM(require_react());
  var import_app15 = __toESM(require_app());
  var import_chung15 = __toESM(require_chung());
  var import_html9 = __toESM(require_html());
  var import_man13 = __toESM(require_man());
  var import_jsx_runtime15 = __toESM(require_jsx_runtime());
  var NHOM = [
    [["again", "todo"], "hbHwTodo"],
    [["sent"], "hbHwSent"],
    [["done"], "hbHwDone"]
  ];
  function mo(r) {
    const S = r.S, t9 = import_app15.A.hw.tasks(S).find((x) => x.id === r.t.id);
    if (t9 && !import_app15.A.sessionOpen(r.c.id, S.id)) return void import_app15.A.hw.xem(S, t9);
    import_app15.A.hw.go(S.id);
  }
  function BaiGiao() {
    (0, import_man13.useDuLieu)();
    const H2 = import_app15.A.hw;
    (0, import_react12.useEffect)(() => {
      const h = setTimeout(() => H2.pull(true), 0);
      return () => clearTimeout(h);
    }, []);
    if (!import_app15.A.sessionsFull()) {
      const nop = H2.cids(), own = import_app15.A.COURSES.find((c) => (c.owned || nop.includes(c.id)) && !import_app15.A.sessionsFull(c.id)), cho = own && import_app15.A.sessionsWait(own.id);
      if (cho) return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_html9.Html, { h: cho });
    }
    const { tasks, docs } = import_app15.A.baiGiao(), nhieu = new Set([...tasks, ...docs].map((r) => r.c.id)).size > 1;
    if (!tasks.length && !docs.length) {
      const cta = import_app15.A.heroCta();
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_chung15.Be, { mood: "happy", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "muted", children: import_app15.A.uiTx("hbHwNone") }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("a", { className: "btn b-r", href: cta.href, children: cta.btn })
      ] });
    }
    const dong = (r, ve3, ben) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("button", { type: "button", className: "hb-row", "data-hbhw": r.S.id, "data-hbt": r.t.id, onClick: () => mo(r), children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "hw-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_chung15.Icon, { ve: ve3, s: 18 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "hb-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: r.t.name }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: `${nhieu ? import_app15.A.courseName(r.c) + " · " : ""}Bài ${r.S.no} · ${r.S.title}` })
      ] }),
      ben,
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_chung15.Icon, { ve: "next", s: 16 })
    ] }, r.S.id + r.t.id), khoi = (ten, L) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "stack hb-g gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("h3", { className: "pg-h3", children: [
        ten,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { className: "muted", children: L.length })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "flex flex-col gap-1.5 w-full", children: L })
    ] }, ten) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "card pad stack", children: [
      NHOM.map(
        ([g, ten]) => khoi(
          import_app15.A.uiTx(ten),
          tasks.filter((r) => g.includes(r.st[0])).sort((a, b) => g.indexOf(a.st[0]) - g.indexOf(b.st[0])).map(
            (r) => dong(r, "pen", r.x && r.x.gat && r.x.sc != null ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { className: "text-16 text-acI", children: `${H2.num(r.x.sc)}/${H2.num(r.x.max)}` }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_html9.Html, { h: H2.tag(r.st) }))
          )
        )
      ),
      khoi(
        H2.tx("docs"),
        docs.map((r) => dong(r, "book", /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_html9.Html, { h: H2.tag(r.x ? ["", "grn", H2.tx("docGot")] : ["", "amb", H2.tx("docTodo")]) })))
      )
    ] });
  }
  (0, import_man13.dangKy)("homework", () => ({ title: import_app15.A.uiTx("hbHwT"), edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(BaiGiao, {}) }));

  // man/thi/DangKyThi.tsx
  var import_react14 = __toESM(require_react());
  var import_app18 = __toESM(require_app());
  var import_chung19 = __toESM(require_chung());
  var import_html11 = __toESM(require_html());
  var import_man15 = __toESM(require_man());

  // man/thi/FormThi.tsx
  var import_react13 = __toESM(require_react());
  var import_app17 = __toESM(require_app());
  var import_chung17 = __toESM(require_chung());
  var import_html10 = __toESM(require_html());
  var import_man14 = __toESM(require_man());

  // man/thi/chung.tsx
  var import_app16 = __toESM(require_app());
  var import_chung16 = __toESM(require_chung());
  var import_jsx_runtime16 = __toESM(require_jsx_runtime());
  var X = (k, v) => import_app16.A.uiTx(k, v);
  var NhanTT = ({ r }) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tag er-t-" + import_app16.A.thi.ST[r.status].tone, children: import_app16.A.thi.ST[r.status].name });
  var DongRieng = () => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "text-13 text-mute flex gap-1.5 items-start m-0", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_chung16.Icon, { ve: "lock", s: 13 }),
    " " + X(import_app16.A.thi.thu() ? "erPrivTry" : import_app16.A.thi.mau() ? "erPrivDemo" : "erPriv")
  ] });
  function DayBuoc({ cls, L, cur, ...o2 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("ol", { className: cls, ...o2, children: L.map((t9, i) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("li", { className: i < cur ? "done" : i === cur ? "cur" : "", "aria-current": i === cur ? "step" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("i", { children: i < cur ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_chung16.Icon, { ve: "check", s: 12 }) : i + 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: t9 })
    ] }, t9)) });
  }
  function TienTrinh({ r }) {
    const { ST, MAIN } = import_app16.A.thi;
    if (r.status === "cancelled") return null;
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      DayBuoc,
      {
        cls: "er-steps",
        "aria-label": "Tiến trình đăng ký thi",
        tabIndex: 0,
        L: MAIN.map((id) => ST[id].name),
        cur: r.status === "fix" ? 0 : MAIN.indexOf(r.status)
      }
    );
  }
  function TenDangKy({ r }) {
    const { dmy, want, testOf } = import_app16.A.thi, co = r.date && ["registered", "scored", "agree"].includes(r.status), noi2 = (L) => L.filter(Boolean).join(" · ");
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "eyebrow", children: noi2([r.exam, testOf(r)]) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h3", { children: co ? noi2([dmy(r.date), r.place]) : want(r, true) || r.place || "" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "muted", children: noi2([co ? r.time : r.city, (r.info || {}).fullName]) })
    ] });
  }
  var LoiNhan = ({ r }) => r.msg ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "er-msg m-0 px-3.5 py-2.5 rounded-10 bg-ambT text-14", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: "Trung tâm nhắn:" }),
    " " + r.msg
  ] }) : null;
  var Dong = ({ k, v }) => v ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: k }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: v })
  ] }) : null;

  // man/thi/FormThi.tsx
  var import_jsx_runtime17 = __toESM(require_jsx_runtime());
  var BUOC = ["Kỳ thi, thời gian", "Thông tin cá nhân", "Xem lại và gửi"];
  var NAM = 365.25 * 864e5;
  var MAU = () => ({
    fullName: "Nguyễn Thử Nghiệm",
    dob: "2002-03-04",
    gender: "Nữ",
    birthPlace: "Đồng Nai",
    ethnic: "Kinh",
    nationality: "Việt Nam",
    idType: "CCCD",
    idNo: "000000000000",
    idIssue: "2021-05-20",
    idPlace: "Bộ Công an",
    phone: "0900000000",
    email: "thu@example.com",
    address: "1 Lê Lợi, TP.HCM",
    org: "Trường thử nghiệm",
    purpose: import_app17.A.REG_PURPOSES[0]
  });
  var khoaNhap = (cu) => import_app17.A.thi.DK0 + (cu ? "-" + cu.id : "");
  var tuoi = (dob) => (new Date(import_app17.A.thi.today()).getTime() - new Date(dob).getTime()) / NAM;
  var dangGui = () => /^#\/dang-ky-thi(\/moi|\/.*sua)?$/.test(import_app17.A.loc.hash);
  var daCo = (ky, cu) => cu ? void 0 : import_app17.A.examRegs.all().find((r) => r.exam === ky && (import_app17.A.thi.OPEN.includes(r.status) || r.status === "registered" && (!r.date || import_app17.A.thi.days(r.date) >= 0)));
  function hopKyThi(F2) {
    const c = import_app17.A.thi.exCfg(F2.exam), L = c.levels || [], T2 = c.tests || [], p2 = import_app17.A.store.get().profile, muc = (p2.goals || {})[F2.exam] || p2.target;
    if (!L.includes(F2.level)) F2.level = L.includes(muc) ? muc : "";
    if (!T2.includes(F2.test)) F2.test = T2[0] || "";
  }
  function formMoi(cu) {
    let F2;
    if (cu) {
      const g = JSON.parse(JSON.stringify(cu));
      F2 = { ...g, any: !!cu.month && !(cu.weeks || []).length, month: cu.month || "none", info: { ...g.info, idNo: "" } };
    } else {
      const p2 = import_app17.A.store.get().profile, L = import_app17.A.thi.exams().map((x) => x.exam), own = [...new Set(import_app17.A.COURSES.filter((c) => c.owned).map((c) => c.exam))].filter((x) => L.includes(x)), mot = L.length === 1 ? L[0] : own.length === 1 ? own[0] : "";
      F2 = {
        id: "er" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        exam: mot && !daCo(mot, null) ? mot : "",
        test: "",
        level: "",
        month: "",
        weeks: [],
        any: false,
        city: "",
        need: "",
        note: "",
        info: { fullName: p2.fullName || p2.name || "", phone: p2.phone || "", email: p2.email || "", nationality: "Việt Nam", idType: "CCCD" },
        status: ""
      };
    }
    if (F2.exam) hopKyThi(F2);
    return F2;
  }
  function moForm(cu) {
    const T2 = import_app17.A.thi, sv = T2.draftOf(khoaNhap(cu)), F2 = sv ? sv.F : formMoi(cu);
    F2.agree = false;
    const cho = sv ? F2.month + (F2.weeks || []).join() : "";
    if (F2.month && F2.month !== "none") {
      if (!T2.months().includes(F2.month)) {
        F2.month = "";
        F2.weeks = [];
      } else F2.weeks = (F2.weeks || []).filter((w) => T2.wOpen(F2.month).includes(w));
    }
    if (F2.exam) hopKyThi(F2);
    const qua = !!sv && cho !== F2.month + (F2.weeks || []).join();
    return { F: F2, step: sv && !qua ? Math.min(2, sv.step || 0) : 0, loi: {}, khoiPhuc: !!sv, dung: false, xong: false, ban: false, hong: "" };
  }
  function Nhom({ ten, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "er-q flex flex-col gap-2.5 [&_h3]:text-16 [&_h3]:m-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "form", children })
    ] });
  }
  function Hoi({ ten, loi: loi2, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "er-q flex flex-col gap-2.5 [&_h3]:text-16 [&_h3]:m-0" + (loi2 ? " er-bad" : ""), role: "group", "aria-label": ten, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { children: ten }),
      children,
      loi2 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "er-err", children: loi2 }) : null
    ] });
  }
  var Chon = ({ on, t: t9, s, ...o2 }) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "er-s", "aria-pressed": on, ...o2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: t9 }),
    s ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: s }) : null
  ] });
  var TuyY = () => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "muted", children: "(không bắt buộc)" })
  ] });
  function FormThi({ cu, onDung }) {
    var _a;
    const ve3 = (0, import_man14.useDuLieu)(), T2 = import_app17.A.thi, ref = (0, import_react13.useRef)(null), M = (_a = ref.current) != null ? _a : ref.current = moForm(cu), hen2 = (0, import_react13.useRef)(0);
    const { F: F2, step, loi: loi2 } = M, I = F2.info, KHOA4 = khoaNhap(cu), hoChieu = I.idType === "Hộ chiếu", coSo2 = !!cu && !!cu.info.idNo && I.idType === cu.info.idType, thang = F2.month && F2.month !== "none" ? F2.month : "";
    const ghi2 = () => {
      try {
        localStorage.setItem(KHOA4, JSON.stringify({ v: 2, F: M.F, step: M.step, at: Date.now() }));
      } catch {
      }
    };
    const luuNhap = () => {
      clearTimeout(hen2.current);
      if (M.F.exam && !M.xong) hen2.current = window.setTimeout(ghi2, 300);
    };
    const boNhap = () => {
      clearTimeout(hen2.current);
      localStorage.removeItem(KHOA4);
    };
    (0, import_react13.useEffect)(
      () => () => {
        clearTimeout(hen2.current);
        if (M.F.exam && M.dung && !M.xong) ghi2();
      },
      []
    );
    const doi = (lam) => {
      M.dung = true;
      onDung == null ? void 0 : onDung();
      lam();
      luuNhap();
      ve3();
    };
    const go = (o2, k, v) => doi(() => {
      o2[k] = v;
      delete M.loi[k];
      if (k === "idType") M.loi = {};
    });
    const oNhap = (k, ruot, phu, tuyY) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "field" + (loi2[k] ? " er-bad" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("label", { htmlFor: "er-" + k, children: [
        T2.nhan(k),
        tuyY ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TuyY, {}) : null
      ] }),
      ruot("er-" + k, loi2[k] ? { "aria-invalid": true, "aria-describedby": "er-e-" + k } : {}),
      loi2[k] ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "er-err", id: "er-e-" + k, children: loi2[k] }) : phu ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "muted", "data-hint": k, children: phu }) : null
    ] }, k);
    const danhDau = (o2, k) => o2 === F2 ? { "data-f": k } : { "data-i": k };
    const gt = (o2, k) => String(o2[k] || "");
    const chu23 = (o2, k, thuoc3, phu, tuyY) => oNhap(
      k,
      (id, mo2) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("input", { id, ...danhDau(o2, k), value: gt(o2, k), onChange: (e) => go(o2, k, e.target.value), ...thuoc3, ...mo2 }),
      phu,
      tuyY
    );
    const chonMot = (o2, k, L) => oNhap(k, (id, mo2) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("select", { id, ...danhDau(o2, k), value: gt(o2, k), onChange: (e) => go(o2, k, e.target.value), ...mo2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: "", children: "Chọn…" }),
      L.map((x) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { children: x }, x))
    ] }));
    const goiY = (id, L) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("datalist", { id, children: (L || []).map((x) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("option", { value: x }, x)) });
    const doiKy = (ky) => doi(() => {
      if (F2.exam !== ky) {
        F2.exam = ky;
        F2.level = "";
        F2.test = "";
        hopKyThi(F2);
      }
      M.loi = {};
    });
    const doiThang = (m) => doi(() => {
      if (F2.month !== m) {
        F2.month = m;
        F2.weeks = [];
        F2.any = false;
      }
      delete loi2.month;
      delete loi2.weeks;
    });
    const doiTuan = (w) => doi(() => {
      if (w === "any") {
        F2.any = !F2.any;
        F2.weeks = [];
      } else {
        F2.any = false;
        F2.weeks = F2.weeks.includes(w) ? F2.weeks.filter((x) => x !== w) : F2.weeks.concat(w).sort();
      }
      delete loi2.weeks;
    });
    const buocThoiGian = () => {
      const c = T2.exCfg(F2.exam);
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Hoi, { ten: X("erQExam"), loi: loi2.exam, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "er-pick2", children: T2.exams().map((e) => {
          const t9 = daCo(e.exam, cu);
          return t9 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("a", { className: "card pad er-opt", href: import_app17.A.url.examReg(t9.id), children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: e.exam }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "muted", children: X("erTaken") })
          ] }, e.exam) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "button",
            {
              type: "button",
              className: "card pad er-opt",
              "data-ex": e.exam,
              "aria-pressed": F2.exam === e.exam,
              hidden: !!cu && cu.exam !== e.exam,
              onClick: () => doiKy(e.exam),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: e.exam }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "muted", children: e.desc || "" })
              ]
            },
            e.exam
          );
        }) }) }),
        F2.exam ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Hoi, { ten: X("erQMonth"), loi: loi2.month, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
            T2.months().map((x) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Chon, { "data-mo": x, on: F2.month === x, t: T2.mText(x), onClick: () => doiThang(x) }, x)),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Chon, { "data-mo": "none", on: F2.month === "none", t: X("erMonthNo"), onClick: () => doiThang("none") })
          ] }) }),
          thang ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Hoi, { ten: X("erQWeek", { thang: import_app17.A.lowF(T2.mText(thang)) }), loi: loi2.weeks, children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
              T2.wOpen(thang).map((w) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Chon, { "data-we": w, on: !F2.any && F2.weeks.includes(w), t: "Tuần " + w, s: T2.wText(thang, w), onClick: () => doiTuan(w) }, w)),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Chon, { "data-we": "any", on: F2.any, t: X("erWeekAny"), onClick: () => doiTuan("any") })
            ] }),
            (F2.any || F2.weeks.length) && T2.soon({ exam: F2.exam, month: thang, weeks: F2.any ? [] : F2.weeks }) ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "er-soon m-0 px-3.5 py-2.5 rounded-10 bg-ambT text-[#8A4B00] text-14", children: X("erSoon", { ky: F2.exam }) }) : null
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "form", children: [
            chonMot(F2, "level", c.levels || []),
            (c.tests || []).length ? chonMot(F2, "test", c.tests) : null,
            chu23(F2, "city", { list: "er-cities", maxLength: 80, autoComplete: "off", placeholder: "Ví dụ: TP.HCM" }),
            chu23(F2, "need", { type: "date", min: T2.today() }, X("erNeedS"), true)
          ] }),
          goiY("er-cities", T2.cfg().cities),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "field", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("label", { htmlFor: "er-note", children: [
              T2.nhan("note"),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TuyY, {})
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "textarea",
              {
                id: "er-note",
                "data-f": "note",
                rows: 2,
                maxLength: 400,
                placeholder: X("erNotePh"),
                value: F2.note || "",
                onChange: (e) => go(F2, "note", e.target.value)
              }
            )
          ] })
        ] }) : null
      ] });
    };
    const vstep = F2.exam === "VSTEP";
    const buocCaNhan = () => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      T2.mau() ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        "button",
        {
          type: "button",
          className: "btn btn-sm b-o er-mau",
          "data-er-mau": "",
          onClick: () => doi(() => {
            for (const [k, v] of Object.entries(MAU())) if (!String(I[k] || "").trim() && !(k === "idNo" && coSo2)) I[k] = v;
            M.loi = {};
          }),
          children: X("erMau")
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Nhom, { ten: X("erG1"), children: [
        chu23(
          I,
          "fullName",
          { autoComplete: "name", maxLength: 60 },
          F2.exam === "APTIS" ? X("erLatin", { ten: T2.latin(I.fullName) || "NGUYEN VAN A" }) : ""
        ),
        chu23(I, "dob", { type: "date", autoComplete: "bday", max: T2.today() }),
        chonMot(I, "gender", ["Nam", "Nữ"]),
        vstep ? chu23(I, "birthPlace", { maxLength: 60, placeholder: "Ví dụ: Đồng Nai" }) : null,
        vstep ? chu23(I, "ethnic", { maxLength: 30, placeholder: "Ví dụ: Kinh" }) : null,
        chu23(I, "nationality", { maxLength: 40 })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Nhom, { ten: X("erG2"), children: [
        chonMot(I, "idType", ["CCCD", "Hộ chiếu"]),
        chu23(
          I,
          "idNo",
          { inputMode: hoChieu ? "text" : "numeric", maxLength: 14, autoComplete: "off", placeholder: coSo2 ? T2.mask(cu.info.idNo) : void 0 },
          coSo2 ? X("erIdKeep") : hoChieu ? "" : X("erId12")
        ),
        chu23(I, "idIssue", { type: "date", max: T2.today() }),
        chu23(I, "idPlace", { list: "er-places", maxLength: 80, autoComplete: "off", placeholder: "Ví dụ: Bộ Công an" }),
        chu23(I, "idExpiry", { type: "date" }, hoChieu ? "" : X("erExpS"), !hoChieu),
        goiY("er-places", T2.cfg().idPlaces)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Nhom, { ten: X("erG3"), children: [
        chu23(I, "phone", { type: "tel", inputMode: "tel", maxLength: 14, autoComplete: "tel" }, X("erPhoneS")),
        chu23(I, "email", { type: "email", autoComplete: "email", maxLength: 80 }),
        chu23(I, "address", { maxLength: 160, autoComplete: "street-address" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Nhom, { ten: X("erG4"), children: [
        chu23(I, "org", { maxLength: 100 }),
        chu23(I, "studentId", { maxLength: 30, autoComplete: "off" }, "", true),
        chonMot(I, "purpose", import_app17.A.REG_PURPOSES),
        chu23(I, "specialNote", { maxLength: 200, placeholder: X("erSpecPh") }, "", true)
      ] })
    ] });
    const nay = () => {
      const { any, agree, ...r } = F2;
      return { ...r, month: thang, weeks: any ? [] : F2.weeks, info: { ...I, ...coSo2 && !I.idNo ? { idNo: cu.info.idNo } : {} } };
    };
    const buocXem = () => {
      var _a2;
      const r = nay(), tx2 = import_app17.A.MENTOR_ROOM ? (_a2 = import_app17.A.mq) == null ? void 0 : _a2.tx : void 0, link = tx2 ? { u: tx2("cPolicyUrl"), t: tx2("cPolicy") } : { u: "https://thetutors.edu.vn/chinh-sach-bao-mat/", t: "Xem chính sách" };
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_html10.Html, { h: import_app17.A.regWantRows(r) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_html10.Html, { h: import_app17.A.regInfoRows(r.info, r.exam) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("label", { className: "er-chk" + (loi2.agree ? " er-bad" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("input", { type: "checkbox", "data-f": "agree", checked: !!F2.agree, onChange: (e) => go(F2, "agree", e.target.checked) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
            X("erAgree") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { href: link.u, target: "_blank", rel: "noopener", children: link.t })
          ] })
        ] }),
        loi2.agree ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "er-err", children: loi2.agree }) : null,
        I.dob && tuoi(I.dob) < 16 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "er-soon m-0 px-3.5 py-2.5 rounded-10 bg-ambT text-[#8A4B00] text-14", children: X("erTeen") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "text-13 text-mute flex gap-1.5 items-start m-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_chung17.Icon, { ve: "info", s: 14 }),
          " " + X(T2.thu() ? "erPrivTry" : T2.mau() ? "erPrivDemo" : "erFree")
        ] }),
        M.hong ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "exp-note warn", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_chung17.Icon, { ve: "info", s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { children: X(M.hong) }),
          M.hong === "erOpen" && daCo(F2.exam, cu) ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "btn btn-sm b-o", href: import_app17.A.url.examReg(daCo(F2.exam, cu).id), children: X("erSeeOld") }) : import_app17.A.zaloNum() && M.hong !== "erLateEdit" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-er": "zalo", onClick: () => T2.zalo(nay()), children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_chung17.Icon, { ve: "zalo", s: 16 }),
            " ",
            X("erZalo")
          ] }) : null
        ] }) : null
      ] });
    };
    const kiem = () => {
      const E = {}, can = (o2, L) => L.forEach((k) => !gt(o2, k).trim() && (E[k] = X("erNeedF"))), homNay = T2.today();
      if (step === 0) {
        if (!F2.exam || daCo(F2.exam, cu)) return { exam: X(F2.exam ? "erOpen" : "erNeedExam") };
        if (!F2.month) E.month = X("erNeedMonth");
        else if (thang && !F2.any && !F2.weeks.length) E.weeks = X("erNeedWeek");
        can(F2, ["level", "city", ...(T2.exCfg(F2.exam).tests || []).length ? ["test"] : []]);
        if (F2.need && F2.need < homNay) E.need = X("erBadDate");
      }
      if (step === 1) {
        can(I, ["fullName", "dob", "gender", "nationality", "idType", "idIssue", "idPlace", "phone", "email", "address", "org", "purpose"]);
        can(I, [...coSo2 ? [] : ["idNo"], ...vstep ? ["birthPlace", "ethnic"] : [], ...hoChieu ? ["idExpiry"] : []]);
        const so2 = String(I.idNo || "").replace(/[\s.-]/g, "");
        if (I.fullName && I.fullName.trim().split(/\s+/).length < 2) E.fullName = "Bạn ghi đủ họ và tên nhé";
        if (so2 && !(hoChieu ? /^[A-Z0-9]{6,12}$/i : /^\d{12}$/).test(so2)) E.idNo = hoChieu ? "Số hộ chiếu chưa đúng" : "Số CCCD gồm 12 chữ số";
        if (I.phone && !/^0\d{9}$/.test(I.phone.replace(/[\s.-]/g, ""))) E.phone = "Số điện thoại cần đủ 10 số và bắt đầu bằng 0";
        if (I.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(I.email.trim())) E.email = "Email chưa đúng";
        if (I.dob && !(tuoi(I.dob) >= 13 && tuoi(I.dob) <= 90)) E.dob = "Ngày sinh chưa đúng";
        if (I.idIssue && (I.idIssue > homNay || I.dob && I.idIssue < I.dob)) E.idIssue = "Ngày cấp chưa đúng";
        if (I.idExpiry && I.idExpiry < (thang ? T2.wDay(thang, F2.any ? 4 : Math.max(...F2.weeks)) : homNay)) E.idExpiry = X("erExpBad");
      }
      if (step === 2 && !F2.agree) E.agree = X("erAgreeNo");
      return E;
    };
    const guiXong = (r, bao2) => {
      boNhap();
      M.xong = true;
      import_app17.A.toast(X(bao2), "ok");
      if (dangGui()) (0, import_man14.di)(import_app17.A.url.examReg(r.id));
    };
    const gui2 = (nut) => {
      if (M.ban) return;
      const luc = Date.now(), { srv: _srv, hist: _hist, ...r } = nay();
      r.info = {
        ...r.info,
        phone: String(I.phone).replace(/\D/g, ""),
        idNo: String(I.idNo || (cu && !cu.srv && coSo2 ? cu.info.idNo : "")).replace(/[\s.-]/g, "").toUpperCase(),
        email: I.email.trim(),
        fullName: I.fullName.trim().replace(/\s+/g, " ")
      };
      if (!vstep) {
        delete r.info.birthPlace;
        delete r.info.ethnic;
      }
      if (T2.thu()) {
        const doiY2 = !!cu && T2.want(cu) + cu.city + cu.note !== T2.want(r) + r.city + r.note, status = !cu || cu.status === "fix" || cu.status === "agree" && doiY2 ? "received" : cu.status;
        const o2 = {
          ...cu || { at: luc, msg: "", place: "", date: "", time: "", fee: "", sbd: "", score: "" },
          ...r,
          status,
          upd: luc,
          hist: (cu && cu.hist || []).concat({ s: status, at: luc, note: cu ? "Học viên sửa thông tin" : "Học viên gửi thông tin" })
        };
        if (status === "received") o2.ok = 0;
        if (!o2.info.idNo && cu) o2.info.idNo = cu.info.idNo;
        if (import_app17.A.examRegs.put(o2)) guiXong(o2, cu ? "erEdited" : "erSavedDemo");
        return;
      }
      M.ban = true;
      M.hong = "";
      clearTimeout(hen2.current);
      ghi2();
      const { exam, test, level, month, weeks, city, need, note, info } = r;
      import_app17.A.busyBtn(
        T2.send("send", {
          id: r.id,
          demo: T2.mau() ? "1" : "",
          edit: cu && cu.srv ? "1" : "",
          o: JSON.stringify({ exam, test, level, month, weeks, city, need, note, info })
        }).then((z) => {
          M.ban = false;
          if (z.o) T2.keep(z.o);
          if (z.ok) return guiXong(z.o || r, cu && dangGui() ? "erEdited" : "erSentOk");
          if (z.error === "open") T2.pull(0, true);
          ghi2();
          M.hong = { st: "erLateEdit", open: "erOpen", many: "erMany", data: "erData" }[z.error || ""] || "erNet";
          ve3();
        }),
        nut
      );
    };
    const toi = (0, import_react13.useRef)(0);
    (0, import_react13.useLayoutEffect)(() => {
      var _a2;
      const viec = toi.current;
      toi.current = 0;
      if (viec === 1) {
        scrollTo(0, 0);
        (_a2 = document.querySelector(".er-wsteps")) == null ? void 0 : _a2.focus({ preventScroll: true });
      }
      if (viec === 2) {
        const e = document.querySelector(".er-wiz .er-bad");
        if (!e) return;
        scrollBy({ top: e.getBoundingClientRect().top - 120 });
        const i = e.querySelector("input,select");
        if (i) i.focus({ preventScroll: true });
      }
    });
    const lui = () => {
      if (M.ban) return;
      toi.current = 1;
      doi(() => {
        M.step--;
        M.loi = {};
        M.hong = "";
      });
    };
    const tiep = (nut) => {
      const E = kiem(), sai = Object.keys(E).length > 0;
      if (!sai && step === 2) {
        M.dung = true;
        return gui2(nut);
      }
      toi.current = sai ? 2 : 1;
      doi(() => {
        M.loi = E;
        if (!sai) M.step++;
      });
    };
    const lamLai = () => {
      boNhap();
      Object.assign(M, { F: formMoi(cu), step: 0, loi: {}, khoiPhuc: false, dung: false, xong: false, ban: false, hong: "" });
      ve3();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "card pad stack er-wiz", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DayBuoc, { cls: "er-wsteps", L: BUOC, cur: step, tabIndex: -1, "aria-label": `Bước ${step + 1}/3: ${BUOC[step]}` }),
      M.khoiPhuc ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "er-restore flex items-center justify-between gap-2.5 flex-wrap px-3.5 py-2 rounded-10 bg-grnT text-grnI text-13 font-semibold [&_span]:flex [&_span]:gap-1.5 [&_span]:items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_chung17.Icon, { ve: "check", s: 14 }),
          " " + X("erDraft")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-link", "data-er-reset": "", onClick: lamLai, children: cu ? "Bỏ thay đổi" : "Điền lại từ đầu" })
      ] }) : null,
      step ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "muted m-0 text-15", children: X(step === 1 ? "erTip2" : "erTip3") }) : null,
      step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DongRieng, {}) : null,
      [buocThoiGian, buocCaNhan, buocXem][step](),
      step === 0 && !F2.exam ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "row er-nav [border-top:1px_solid_var(--line)] pt-4", children: [
        step ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-o", "data-nav": "-1", onClick: lui, children: "Quay lại" }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-r", "data-nav": "1", onClick: (e) => tiep(e.currentTarget), children: step === 2 ? X(cu ? "erSendEdit" : "erSend") : "Tiếp tục" })
      ] })
    ] });
  }
  (0, import_man14.dangKy)("examRegNew", (id) => {
    const cu = id ? import_app17.A.examRegs.find(id) || null : null;
    if (id && (!cu || !import_app17.A.thi.OPEN.includes(cu.status))) return () => import_app17.A.views.examRegDetail(id);
    const co = import_app17.A.examRegs.all().length > 0;
    return {
      title: cu ? "Sửa đăng ký thi" : co ? "Đăng ký mới" : "Đăng ký thi",
      edit: () => document.querySelector(".er-wsteps li:nth-child(2).cur") ? "#/chu-giao-dien/reg-purposes" : "#/don-dang-ky-thi",
      crumb: co ? [import_app17.A.url.examRegs(), "Đăng ký thi"] : void 0,
      than: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(FormThi, { cu })
    };
  });

  // man/thi/DangKyThi.tsx
  var import_jsx_runtime18 = __toESM(require_jsx_runtime());
  var The4 = ({ r }) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("a", { className: "card pad er-card", href: import_app18.A.url.examReg(r.id), children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TenDangKy, { r }) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(NhanTT, { r })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TienTrinh, { r }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(LoiNhan, { r })
  ] });
  var Nhom2 = ({ ten, L }) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { className: "stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h2", { children: ten }) }),
    L.map((r) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(The4, { r }, r.id))
  ] }) : null;
  function DangKyThi() {
    (0, import_man15.useDuLieu)();
    (0, import_react14.useEffect)(() => import_app18.A.thi.pull(15e3), []);
    const dangDien = (0, import_react14.useRef)(false);
    const T2 = import_app18.A.thi, L = import_app18.A.examRegs.all().slice().reverse(), xong = L.filter((r) => ["scored", "cancelled"].includes(r.status)), dang = L.filter((r) => !xong.includes(r)), nhap = T2.draftOf(T2.DK0), ten = "Đăng ký thi " + T2.exams().map((x) => x.exam).join(", "), nut = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { className: "btn b-r", href: import_app18.A.url.examRegNew(), children: nhap && nhap.F.exam ? X("erGoOn", { ky: nhap.F.exam }) : X("erNew") });
    if (!L.length || dangDien.current) return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(FormThi, { cu: null, onDung: () => dangDien.current = true });
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_chung19.DauTrang, { cls: "er-hero", ten, phu: X("erSub"), ben: nut }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_html11.Html, { h: import_app18.A.examRegReminder() }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Nhom2, { ten: "Đăng ký của bạn", L: dang }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Nhom2, { ten: "Đã xong hoặc đã hủy", L: xong }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(DongRieng, {})
    ] });
  }
  var KhongNhan = () => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "card empty les-lock", children: [
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_chung19.Be, { mood: "think", s: 88 }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h2", { children: X("erNoT") }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "muted", children: X("erNoS") }),
    /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { className: "btn b-r", href: "#/", children: X("nfUp", { trang: "Trang chủ" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { className: "btn b-o", href: import_app18.A.url.examRegNew(), children: X("erNoGo") })
    ] })
  ] });
  (0, import_man15.dangKy)(
    "examReg",
    () => import_app18.A.examRegFor() ? { title: "Đăng ký thi", edit: () => "#/don-dang-ky-thi", than: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(DangKyThi, {}) } : { title: "Đăng ký thi", edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(KhongNhan, {}) }
  );

  // man/thi/MotDangKy.tsx
  var import_react15 = __toESM(require_react());
  var import_app19 = __toESM(require_app());
  var import_chung21 = __toESM(require_chung());
  var import_html12 = __toESM(require_html());
  var import_man16 = __toESM(require_man());
  var import_jsx_runtime19 = __toESM(require_jsx_runtime());
  var hoi = (title, tx2, ok) => import_app19.A.dialog({ title, html: `<p class="muted">${tx2}</p>`, ok, cancel: "Giữ lại", cls: "dlg-sm" });
  function MotDangKy({ id }) {
    (0, import_man16.useDuLieu)();
    const ve3 = () => import_app19.A.rerenderView(), T2 = import_app19.A.thi, r = import_app19.A.examRegs.find(id);
    (0, import_react15.useEffect)(() => T2.pull(15e3), [T2]);
    if (!r)
      return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_chung21.Be, { mood: "sad", s: 80 }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h2", { children: "Không tìm thấy đăng ký này" }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", { className: "btn b-r", href: import_app19.A.url.examRegs(), children: "Về danh sách" })
      ] });
    const n = r.date ? T2.days(r.date) : null, mo2 = T2.OPEN.includes(r.status), choChot = r.status === "agree" && !r.ok, dong = ["cancelled", "scored"].includes(r.status), ho = import_app19.A.store.get().profile;
    const nay = !r.srv && !T2.thu() && mo2 ? X("erDLocal") : r.status === "registered" && n != null && n < 0 ? X("erDPast") : T2.qua(r) ? X("erDLate") : r.status === "agree" && r.ok ? X("erDOk") : X(T2.ST[r.status].desc, { sdt: (r.info || {}).phone || "" });
    const loi2 = (z) => {
      if (z.o) T2.keep(z.o);
      import_app19.A.toast(X(z.error === "st" ? "erLateEdit" : z.error === "new" ? "erOkNew" : "erNet"), { type: "warn" });
      ve3();
    };
    const gui2 = (act, p2, nut) => import_app19.A.busyBtn(
      T2.send(act, { id, ...p2 }).then((z) => {
        if (!z.ok || !z.o) return loi2(z);
        T2.keep(z.o);
        ve3();
      }),
      nut
    );
    const tren = (doi, s, at, note) => {
      import_app19.A.examRegs.put({ ...r, ...doi, hist: (r.hist || []).concat({ s, at, note }) });
      ve3();
    };
    const chot = (nut) => {
      const at = Date.now();
      if (r.srv) gui2("ok", { upd: r.upd }, nut);
      else tren({ ok: at, upd: at }, "agree", at, "Học viên đồng ý lịch thi");
    };
    const huy = async (nut) => {
      if (!await hoi("Hủy đăng ký thi này?", "Trung tâm sẽ ngừng tìm lịch cho bạn.", "Hủy đăng ký")) return;
      if (r.srv) gui2("cancel", {}, nut);
      else tren({ status: "cancelled" }, "cancelled", Date.now(), "Học viên hủy");
    };
    const xoa2 = async (nut) => {
      if (!await hoi("Xóa hẳn đăng ký này?", "Mọi thông tin bạn đã gửi trong đăng ký này sẽ bị xóa ở trung tâm và không lấy lại được.", "Xóa hẳn"))
        return;
      const ve0 = () => {
        import_app19.A.toast(X("erDelOk"), "ok");
        import_app19.A.examRegs.saveAll(import_app19.A.examRegs.all().filter((x) => x.id !== id));
        if (import_app19.A.loc.hash === import_app19.A.url.examReg(id)) (0, import_man16.di)(import_app19.A.url.examRegs());
        else ve3();
      };
      if (!r.srv) return ve0();
      import_app19.A.busyBtn(
        T2.send("del", { id }).then((z) => z.ok || z.error === "id" ? ve0() : loi2(z)),
        nut
      );
    };
    const theoNgay = () => {
      import_app19.A.setExamDate(r.exam, r.date || "");
      const dang = import_app19.A.targetField().exam;
      import_app19.A.toast(r.exam === dang ? "Lộ trình đã được tính theo ngày thi này" : import_app19.A.uiTx("erNgayKhac", { kythi: r.exam, dang }));
      ve3();
    };
    const hist = (r.hist || []).slice().reverse();
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(TenDangKy, { r }) }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(NhanTT, { r })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(TienTrinh, { r }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "m-0 text-15", children: nay }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(LoiNhan, { r }),
        ["agree", "registered", "scored"].includes(r.status) && (r.date || r.place) ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "er-kv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Dong, { k: "Ngày thi", v: r.date ? T2.dmy(r.date) + (n >= 0 ? ` · còn ${n} ngày` : "") : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Dong, { k: "Giờ, phòng thi", v: r.time }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Dong, { k: "Nơi thi", v: r.place }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Dong, { k: "Lệ phí thi", v: r.fee }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Dong, { k: "Số báo danh", v: r.sbd }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Dong, { k: "Điểm thi", v: r.score })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          choChot ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { className: "btn b-r", "data-er": "ok", onClick: (e) => chot(e.currentTarget), children: X("erOkBtn") }) : null,
          mo2 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", { className: "btn " + (r.status === "fix" ? "b-r" : "b-o"), href: import_app19.A.url.examRegEdit(r.id), children: choChot ? X("erOkNo") : "Sửa thông tin" }) : null,
          import_app19.A.zaloNum() && !dong ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { className: "btn b-o", "data-er": "zalo", onClick: () => T2.zalo(r), children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_chung21.Icon, { ve: "zalo", s: 18 }),
            " " + X("erZalo")
          ] }) : null,
          r.status === "registered" && r.date && n >= 0 && import_app19.A.examDateOf(r.exam) !== r.date ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { className: "btn b-o", "data-er": "setdate", onClick: theoNgay, children: "Dùng ngày này cho lộ trình" + (r.exam === import_app19.A.targetField().exam ? "" : " " + r.exam) }) : null,
          mo2 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { className: "btn b-link", "data-er": "cancel", onClick: (e) => huy(e.currentTarget), children: "Hủy đăng ký" }) : null,
          dong ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { className: "btn b-o", "data-er": "del", onClick: (e) => xoa2(e.currentTarget), children: "Xóa hẳn" }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h2", { style: { fontSize: 18 }, children: "Thông tin bạn đã gửi" }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_html12.Html, { h: import_app19.A.regWantRows(r) + import_app19.A.regInfoRows(r.info || {}, r.exam) }) })
      ] }),
      hist.length ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h2", { style: { fontSize: 18 }, children: "Lịch sử cập nhật" }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "hist flex flex-col [&_a]:text-inherit [&_a]:no-underline can-hover:[&_a:hover]:text-acI", children: hist.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { children: [
            T2.ST[h.s] ? T2.ST[h.s].name : h.s,
            h.note ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { className: "muted", children: h.note })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "muted", children: new Date(h.at).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" }) })
        ] }, hist.length - i)) })
      ] }) : null
    ] });
  }
  (0, import_man16.dangKy)("examRegDetail", (id = "") => ({
    title: "Đăng ký thi",
    edit: () => "#/ho-so-thi/" + encodeURIComponent(id),
    crumb: [import_app19.A.url.examRegs(), "Đăng ký thi"],
    than: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(MotDangKy, { id })
  }));

  // man/luyen-tap/LuyenTap.tsx
  var import_react18 = __toESM(require_react());
  var import_app22 = __toESM(require_app());
  var import_chung25 = __toESM(require_chung());
  var import_html14 = __toESM(require_html());
  var import_man18 = __toESM(require_man());

  // man/luyen-tap/TheoDang.tsx
  var import_react17 = __toESM(require_react());
  var import_app21 = __toESM(require_app());
  var import_chung24 = __toESM(require_chung());
  var import_man17 = __toESM(require_man());

  // man/luyen-tap/the-de.tsx
  var import_react16 = __toESM(require_react());
  var import_app20 = __toESM(require_app());
  var import_chung23 = __toESM(require_chung());
  var import_html13 = __toESM(require_html());
  var import_jsx_runtime20 = __toESM(require_jsx_runtime());
  function TheDe({
    id,
    ky,
    khoa,
    tam,
    cls,
    tour,
    hinh,
    loai: loai2,
    gon: gon2,
    dang,
    goi,
    tt,
    ten,
    ta,
    so: so2,
    xem: xem2,
    chan
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
      "article",
      {
        className: ["test-card", cls, khoa && "g-locked"].filter(Boolean).join(" "),
        "data-tour-at": tour,
        ...khoa && !tam ? { "data-testbuy": ky, role: "button", tabIndex: 0 } : {},
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "tc-top flex items-center min-h-8 " + (gon2 ? "gon flex-wrap gap-x-2.5 gap-y-2" : "gap-2"), children: [
            gon2 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { role: "img", "aria-label": loai2, title: loai2, children: hinh }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h3", { title: ten, children: ten })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
              hinh,
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "text-13 font-semibold text-ink2 [min-width:min-content]", children: loai2 })
            ] }),
            tt ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tc-st " + (dang ? "on" : "ok"), children: tt }) : goi ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tc-st goi", children: import_app20.A.uiTx("hzTestK") }) : null
          ] }),
          gon2 ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h3", { title: ten, children: ten }),
          ta ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { title: ta, children: ta }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "tc-facts flex flex-wrap mt-auto pt-2.5 text-13 font-semibold text-ink2 [&_span:has(+.tag)]:mr-2", children: [
            so2.filter(Boolean).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: x }, i)),
            xem2 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { className: "ml-auto text-ink underline [text-underline-offset:3px]", href: xem2, children: import_app20.A.uiTx("tcView") }) : null
          ] }),
          khoa && tam ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "g-lock-l flex items-center gap-1.5 mx-0 mt-auto mb-0 pt-2 text-[13.5px] font-semibold text-mute [&_svg]:flex-none", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung23.Icon, { ve: "lock", s: 15 }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: import_app20.A.uiTx("modTam") })
          ] }) : khoa ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_html13.Html, { h: import_app20.A.guestLockLine(0, ky) }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "tc-acts flex items-center gap-3", children: chan })
        ]
      }
    );
  }
  function TamKhoa({ ky }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "muted g-try flex gap-2 items-center m-0 text-14", role: "status", "data-tam": ky, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung23.Icon, { ve: "lock", s: 15 }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: import_app20.A.uiTx("deTamS", { ky }) })
    ] });
  }
  function NhomDe({
    loai: loai2,
    ky,
    ten,
    phu,
    moTa,
    ds,
    hien,
    the,
    them
  }) {
    const g = import_app20.A.guestTrim(ds, (x) => import_app20.A.deTam(ky) || import_app20.A.guestCan(loai2, x.id) || import_app20.A.testDone(loai2, x.id)), khach2 = g.show !== ds, L = khach2 || hien == null ? g.show : ds.slice(0, hien);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("section", { className: "stack", style: { "--n": Math.max(1, Math.min(ds.length, 3)) }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "sec-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h2", { children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "muted", style: { fontSize: 14 }, children: phu && ds.length === 1 ? phu.replace(/ · $/, "") : phu + ds.length + " đề" })
      ] }),
      moTa ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "muted", style: { margin: 0 }, children: moTa }) : null,
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "luoi g-auto grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]", children: L.map(the) }) : null,
      khach2 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_html13.Html, { h: import_app20.A.guestMore(g.more, "", "", ky, !L.length) }) : null,
      khach2 ? null : them
    ] });
  }
  var TAB = {
    p: { de: () => import_app20.A.PRACTICE, ve: (e) => import_app20.A.url.kho(e), goc: import_app20.A.url.practice(), ten: "prKho", nhom: "prKhoAria", khong: "prKhoNo" },
    m: { de: () => import_app20.A.MOCKS, ve: (e) => import_app20.A.url.khoThi(e), goc: import_app20.A.url.mocks(), ten: "mkKho", nhom: "mkKhoAria", khong: "mkKhoNo" }
  };
  var vuaBam = false;
  function TabKho({ loai: loai2, ky, thieu }) {
    var _a;
    const L = TAB[loai2], ds = import_app20.A.testExams(L.de()), ten = import_app20.A.uiTx(L.ten, { kythi: ky });
    (0, import_react16.useEffect)(() => {
      if (ds.length > 1) import_app20.A.datTieuDe(ten);
    }, [ten]);
    const hang = (0, import_react16.useRef)(null);
    (0, import_react16.useEffect)(() => {
      var _a2, _b;
      if (!vuaBam) return;
      vuaBam = false;
      (_b = (_a2 = hang.current) == null ? void 0 : _a2.querySelector("[aria-current=page]")) == null ? void 0 : _b.focus({ preventScroll: true });
    }, [ky]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      ((_a = import_app20.A.auth) == null ? void 0 : _a.guest) ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex flex-col items-start", "data-kdkhach": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { className: "inline-flex items-center gap-1.5 min-h-11 text-15 font-semibold text-ink2 no-underline", href: "#/hoc-thu", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung23.Icon, { ve: "back", s: 16 }),
          import_app20.A.uiTx("kdKhachVe")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h2", { className: "gx-h2 m-0", children: import_app20.A.uiTx(loai2 === "p" ? "kdKhachP" : "kdKhachM") })
      ] }) : null,
      ds.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "pr-khod", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("nav", { ref: hang, className: "sh-seg pr-kho max-w-full max-560:flex max-560:flex-1 max-560:min-w-0 max-560:rounded-18", "data-tour-at": "kho", "aria-label": import_app20.A.uiTx(L.nhom), children: ds.map((e) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { "data-ex": e, href: L.ve(e), "aria-current": ky === e ? "page" : void 0, onClick: () => vuaBam = ky !== e, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: import_app20.A.uiTx(L.ten, { kythi: e }).split(e).flatMap((x, i) => i ? [e, x ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "kho-chu", children: x }, i) : ""] : [x ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "kho-chu", children: x }, i) : ""]) }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("i", { children: L.de().filter((x) => import_app20.A.examOf(x) === e).length })
      ] }, e)) }) }) : null,
      thieu ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "muted g-try flex gap-2 items-center m-0 text-14 pr-khono", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung23.Icon, { ve: "info", s: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
          import_app20.A.uiTx(L.khong, { can: thieu, kythi: ky }) + " ",
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { href: import_app20.A.url.courses(), children: import_app20.A.uiTx("prKhoNoB", { can: thieu }) })
        ] })
      ] }) : null
    ] });
  }
  function moKho(loai2, ma2) {
    const L = TAB[loai2], can = ma2 && ma2.toUpperCase();
    if (can && !(can in import_app20.A.EXAMS)) return null;
    const KY = import_app20.A.testExams(L.de()), muon = can || import_app20.A.pickExam(), ky = KY.includes(muon) ? muon : KY[0] || "VSTEP", tat2 = !!can && !import_app20.A.examList().includes(can);
    if (can === ky) import_app20.A.pickExam(ky);
    return { ky, thieu: can && can !== ky && !tat2 ? can : void 0, path: () => import_app20.A.testExams(L.de()).length > 1 ? L.ve(ky) : L.goc };
  }
  function NutSoSai({ loai: loai2, ky, tour }) {
    if (!import_app20.A.wbook || import_app20.A.auth && import_app20.A.auth.guest) return null;
    import_app20.A.wbook.exam(loai2, ky);
    const n = import_app20.A.wbook.count(loai2, "", ky);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { className: "btn btn-sm b-o ws-link", "data-tour-at": tour, href: loai2 === "p" ? import_app20.A.url.practiceWrong() : import_app20.A.url.mockWrong(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_chung23.Icon, { ve: "redo", s: 15 }),
      " " + import_app20.A.uiTx(loai2 === "p" ? "wbBtnP" : "wbBtnM"),
      n ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("i", { children: n })
      ] }) : null
    ] });
  }
  var diemCao = (id, thi) => import_app20.A.store.get().tests.filter((x) => x.id === id && x.score10 != null && (!thi || x.skill === "mock")).reduce((m, x) => Math.max(m, x.score10), -1);

  // man/luyen-tap/TheoDang.tsx
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  var t3 = import_app21.A.uiTx;
  var nho3 = {};
  var quenTheoDang = () => Object.keys(nho3).forEach((k) => delete nho3[k]);
  var xem = (d) => d.ds.map((x) => {
    const mx = d.mini ? import_app21.A.mixState(x) : null;
    return {
      x,
      mo: import_app21.A.guestCan("p", x.id) || import_app21.A.testDone("p", x.id),
      dang: (mx ? mx.on : !!import_app21.A.practiceDraft(x)) || import_app21.A.dangGio(x),
      xong: import_app21.A.testDone("p", x.id) && !(mx && mx.on),
      diem: diemCao(x.id)
    };
  });
  var keTiep = (L) => {
    const M = L.filter((m) => m.mo);
    return M.find((m) => m.dang) || M.find((m) => !m.xong && !import_app21.A.daGap(m.x)) || M.find((m) => !m.xong) || [...M].sort((a, b) => a.diem - b.diem)[0];
  };
  var donVi = (d) => d.mini ? "đề" : "bài";
  var soDe = (x) => String(x.so || 0);
  function chonDe(d, L, ky) {
    const e = import_app21.A.esc, o2 = (m) => {
      const chu23 = m.dang ? t3("tcGoing") : m.xong ? m.diem >= 0 ? import_app21.A.testBest(m.diem) : t3("mixSelf") : m.mo && import_app21.A.daGap(m.x) ? t3("ltDaGap") : "", nhan = `${d.ten} ${soDe(m.x)}${chu23 ? ", " + chu23 : ""}`;
      return m.mo ? `<a class="ltd-o${m.dang ? " dang" : m.xong ? " xong" : ""}" href="${e(import_app21.A.url.exam(m.x.id))}" aria-label="${e(nhan)}"><b>${soDe(m.x)}</b>${m.xong ? `<small>${m.diem >= 0 ? import_app21.A.num1(m.diem) : import_app21.A.icon.check(13)}</small>` : ""}</a>` : `<button type="button" class="ltd-o khoa" data-testbuy="${e(ky)}" aria-label="${e(nhan + ", " + t3("ltKhoa"))}"><b>${soDe(m.x)}</b>${import_app21.A.icon.lock(13)}</button>`;
    };
    import_app21.A.dialog({
      title: e(d.ten),
      html: `<p class="muted">${e(L.some((m) => !m.mo) ? t3("ltChonKhoa", { ky, don: donVi(d) }) : t3("ltChonS", { don: donVi(d) }))}</p><div class="ltd-luoi">${L.map(o2).join("")}</div>`,
      cls: "ltd-hop"
    });
  }
  function TheoDang({ ky }) {
    const giu = (0, import_man17.useGiuCho)(), [N, datN] = (0, import_react17.useState)(nho3[ky] || { mini: false, loc: "all" });
    const dat = (x) => datN(nho3[ky] = { ...N, ...x });
    const D = import_app21.A.dangLuyen(ky, N.mini), KN = (ky === "APTIS" ? ["core"] : []).concat(Object.keys(import_app21.A.skillMeta)).filter((k) => D.some((d) => d.kn === k)), loc2 = N.loc !== "all" && KN.includes(N.loc) ? N.loc : "all", ds = D.filter((d) => loc2 === "all" || d.kn === loc2);
    const the = (d, i) => {
      const L = xem(d), k = keTiep(L), m = import_app21.A.skMeta(d.kn), n = L.filter((x) => x.xong).length, mo2 = L.filter((x) => x.mo).length;
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        TheDe,
        {
          id: (k || L[0]).x.id,
          ky,
          khoa: !k,
          hinh: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_chung24.Icon, { ve: m.icon, s: 18 }) }),
          loai: m.name,
          gon: true,
          dang: !!k && k.dang,
          tt: k && k.dang ? t3("tcGoing") : "",
          ten: d.ten,
          ta: d.ta,
          so: [t3(d.mini ? "tcAbout" : "tcMins", { phut: d.phut }), mo2 < L.length ? k && t3("ltThu", { n: mo2, tong: L.length, don: donVi(d) }) : t3("ltXong", { n, tong: L.length, don: donVi(d) })],
          chan: k ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("a", { className: "btn btn-sm " + (k.dang ? "b-r" : "b-o"), "data-start": k.x.id, href: import_app21.A.url.exam(k.x.id), "data-tour-at": i ? void 0 : "timer", children: t3(k.dang ? "ltTiep" : k.xong ? "ltLai" : "ltLam", { n: soDe(k.x), don: donVi(d) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "flex-none px-1 py-2 [border:0] [background:none] text-14 font-semibold text-ink underline [text-underline-offset:3px] cursor-pointer", "data-chon": d.k, onClick: () => chonDe(d, L, ky), children: t3("ltChon", { don: donVi(d) }) })
          ] }) : null
        },
        d.k
      );
    };
    const nut = (k, ten) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("button", { "data-filter": k, "aria-pressed": loc2 === k, onClick: (e) => giu(e.currentTarget, () => dat({ loc: k })), children: [
      k !== "all" ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_chung24.Icon, { ve: import_app21.A.skMeta(k).icon, s: 15 }) : null,
      ten
    ] }, k);
    const nutTab = (mini) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", role: "tab", "data-ltab": mini ? "mini" : "dang", "aria-selected": N.mini === mini, onClick: (e) => giu(e.currentTarget, () => dat({ mini })), children: t3(mini ? "ltMini" : "ltDang") });
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("section", { className: "stack ltd", children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "pr-filters flex flex-col gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "row ltd-dau gap-y-2.5 gap-x-4.5 justify-start flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "sh-seg", role: "tablist", "aria-label": t3("ltTab"), "data-tour-at": "mix", children: [
          nutTab(false),
          nutTab(true)
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "muted pr-how mx-0 -mt-1 mb-0 text-[14.5px]", children: t3(N.mini ? "ltMiniS" : "ltDangS") }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "row c-tabs gap-2.5 flex-wrap", id: "pr-filter", "data-nosnap": "", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "filters max-900:contents max-900:[&_button]:h-9.5 max-900:[&_button]:px-3 max-900:[&_button]:py-0 max-900:[&_button]:gap-1.5", role: "group", "aria-label": "Lọc theo kỹ năng", children: [nut("all", "Tất cả"), ...KN.map((k) => nut(k, import_app21.A.skMeta(k).name))] }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(NutSoSai, { loai: "p", ky })
        ] })
      ] }),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "luoi g-auto grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]", children: ds.map(the) }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_chung24.Be, { mood: "think", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: t3("ltTrong", { ky }) })
      ] })
    ] });
  }

  // man/luyen-tap/LuyenTap.tsx
  var import_jsx_runtime22 = __toESM(require_jsx_runtime());
  var t4 = import_app22.A.uiTx;
  var locCua = {};
  var tuDe = false;
  var dau = (s) => s.split("**").map((x, i) => i % 2 ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: x }, i) : x);
  function LuyenTap({ ky, thieu }) {
    (0, import_man18.useDuLieu)();
    const giu = (0, import_man18.useGiuCho)(), [loc0, datLoc0] = (0, import_react18.useState)(locCua[ky] || "all"), [mo2, datMo] = (0, import_react18.useState)([]);
    const datLoc = (k) => datLoc0(locCua[ky] = k);
    const caKy = import_app22.A.PRACTICE.filter((x) => import_app22.A.examOf(x) === ky), trich = caKy.some((x) => x._ol), trong = trich ? caKy.filter((x) => !x._ol) : caKy, tam = import_app22.A.deTam(ky);
    const baiGiao = /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_html14.Html, { h: import_app22.A.mhwCard() }), chonKy = /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TabKho, { loai: "p", ky, thieu });
    if (!caKy.length)
      return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
        chonKy,
        baiGiao,
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_html14.Html, { h: import_app22.A.testEmpty(ky, "luyện tập") })
      ] });
    const chiTongHop = trong.every((x) => x.skill === "mixed"), KN = (ky === "APTIS" ? ["core"] : []).concat(Object.keys(import_app22.A.skillMeta), "mixed").filter((k) => trong.some((x) => x.skill === k)), loc2 = loc0 !== "all" && !KN.includes(loc0) ? "all" : loc0;
    const nhap = (x) => x.skill === "mixed" || import_app22.A.dangGio(x) ? null : import_app22.A.practiceDraft(x), dang = (x) => import_app22.A.dangGio(x) || (x.skill === "mixed" ? import_app22.A.mixState(x).on : !!nhap(x));
    const ds = trong.filter((x) => loc2 === "all" || x.skill === loc2).sort((a, b) => (dang(a) ? 0 : 1) - (dang(b) ? 0 : 1)), G = import_app22.A.testGroups(ds, ky);
    const vao = (x) => {
      tuDe = true;
      import_app22.A.chonGio(x.id);
    };
    const lam = trich ? [] : G.flatMap((g) => g.list).filter((x) => import_app22.A.guestCan("p", x.id)), nen = lam.length < 2 || lam.some(dang) ? void 0 : lam.find((x) => !import_app22.A.testDone("p", x.id));
    const the = (x) => {
      const m = import_app22.A.skMeta(x.skill), b = diemCao(x.id), khoa = !import_app22.A.guestCan("p", x.id) && !import_app22.A.testDone("p", x.id), mx = x.skill === "mixed" ? import_app22.A.mixState(x) : null, n = khoa ? null : nhap(x), gio2 = import_app22.A.dangGio(x), on = dang(x), xong = !!(mx && mx.tot && mx.n >= mx.tot);
      return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        TheDe,
        {
          id: x.id,
          ky,
          khoa,
          tam,
          hinh: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung25.Icon, { ve: m.icon, s: 18 }) }),
          loai: mx ? import_app22.A.testKinds([...new Set(x.blocks.map((y2) => y2.skill))]) : m.name,
          gon: true,
          dang: on,
          goi: x === nen,
          tt: on ? gio2 || n && !n.tot ? t4("tcGoing") : t4("mixGoing", n ? { n: n.n, tong: n.tot } : { n: mx.n, tong: mx.tot }) : import_app22.A.testBest(b) || (xong ? t4("mixSelf") : ""),
          ten: x.title,
          ta: x.desc,
          so: [
            t4(mx ? "tcAbout" : "tcMins", { phut: x.mins }),
            mx && t4("mixParts", { n: mx.tot }),
            on && b >= 0 ? import_app22.A.testBest(b) : import_app22.A.diff(x.level).name
          ],
          xem: !mx && !khoa && import_app22.A.lastResult(x.id) ? import_app22.A.url.result(x.id) : void 0,
          chan: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_jsx_runtime22.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { className: "btn btn-sm " + (on ? "b-r" : "b-o"), "data-start": x.id, "data-tour-at": x === ds[0] ? "timer" : void 0, onClick: () => vao(x), children: t4(on ? "mixGo" : xong ? "tcSee" : b >= 0 ? "tcAgain" : "tcStart") }) })
        },
        x.id
      );
    };
    const it = import_app22.A.khopMan("(max-width: 700px)") ? 3 : 6;
    const nhom2 = (g) => {
      const dai = loc2 === "all" && g.list.length > it + 1, het = mo2.includes(g.id);
      return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        NhomDe,
        {
          loai: "p",
          ky,
          ten: g.title,
          phu: g.sub,
          ds: g.list,
          hien: dai && !het ? it : void 0,
          the,
          them: dai ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
            "button",
            {
              className: "btn b-o btn-sm",
              "data-allg": g.id,
              style: { alignSelf: "center" },
              onClick: (e) => giu(e.currentTarget, () => datMo(het ? mo2.filter((x) => x !== g.id) : mo2.concat(g.id))),
              children: het ? t4("practiceLess") || "Thu gọn" : (t4("practiceMore") || "Xem đủ {n} đề").replace("{n}", String(g.list.length))
            }
          ) : null
        },
        g.id
      );
    };
    const nut = (k, ten) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
      "button",
      {
        "data-filter": k,
        "data-tour-at": k === "mixed" ? "mix" : void 0,
        "aria-pressed": loc2 === k,
        onClick: (e) => giu(e.currentTarget, () => datLoc(k)),
        children: [
          k !== "all" ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung25.Icon, { ve: import_app22.A.skMeta(k).icon, s: 15 }) : null,
          ten + " ",
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("small", { children: trong.filter((x) => k === "all" || x.skill === k).length })
        ]
      },
      k
    );
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
      chonKy,
      baiGiao,
      tam ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TamKhoa, { ky }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_html14.Html, { h: import_app22.A.testNote(ky) }),
      trich ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TheoDang, { ky }, ky) : null,
      trich && trong.length ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h2", { className: "sec-h", children: t4("ltKhac") }) : null,
      trich || tam ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "pr-filters flex flex-col gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "row c-tabs gap-2.5 flex-wrap", id: "pr-filter", "data-nosnap": "", children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "filters max-900:contents max-900:[&_button]:h-9.5 max-900:[&_button]:px-3 max-900:[&_button]:py-0 max-900:[&_button]:gap-1.5", role: "group", "aria-label": "Lọc theo kỹ năng", children: chiTongHop ? null : [nut("all", "Tất cả"), ...KN.map((k) => nut(k, import_app22.A.skMeta(k).name))] }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(NutSoSai, { loai: "p", ky })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "muted pr-how mx-0 -mt-1 mb-0 text-[14.5px]", children: chiTongHop ? t4("mixLead" + (import_app22.A.MOCKS.some((x) => import_app22.A.examOf(x) === ky) ? "" : "NoMock")) : loc2 === "mixed" ? t4("mixLead") : dau(t4("prNote")) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "grp-flow flex flex-wrap gap-y-6 gap-x-4 items-stretch" + (G.every((g) => g.list.length < 2) ? " g1" : ""), children: G.map(nhom2) }),
      ds.length || trich ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_chung25.Be, { mood: "think", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { children: `Chưa có đề ${ky} cho kỹ năng này.` })
      ] })
    ] });
  }
  (0, import_man18.dangKy)("practice", (maKho) => {
    const M = moKho("p", maKho);
    if (!M) return null;
    if (!maKho && !tuDe) {
      Object.keys(locCua).forEach((k) => delete locCua[k]);
      quenTheoDang();
    }
    tuDe = false;
    return { title: "Luyện tập", edit: () => "#/soan/luyen-tap", path: M.path, than: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(LuyenTap, { ky: M.ky, thieu: M.thieu }) };
  });

  // man/luyen-tap/MotDe.tsx
  var import_react23 = __toESM(require_react());
  var import_app32 = __toESM(require_app());
  var import_chung31 = __toESM(require_chung());
  var import_html18 = __toESM(require_html());

  // man/nen/lam-bai.tsx
  var import_app25 = __toESM(require_app());
  var import_chung27 = __toESM(require_chung());
  var import_html15 = __toESM(require_html());
  var import_man20 = __toESM(require_man());

  // man/nen/khung-de.tsx
  var import_react20 = __toESM(require_react());
  var import_app24 = __toESM(require_app());
  var import_chung26 = __toESM(require_chung());

  // man/nen/may.tsx
  var import_react19 = __toESM(require_react());
  var import_react_dom = __toESM(require_react_dom());
  var import_app23 = __toESM(require_app());
  var import_man19 = __toESM(require_man());
  var import_jsx_runtime23 = __toESM(require_jsx_runtime());
  var dongHoiNop = () => {
    const n = document.querySelector('.dlg [data-dlg="cham"],.dlg [data-dlg="nop"]'), x = n && n.closest(".dlg").querySelector(".dlg-x");
    if (x) x.click();
  };
  var May = class {
    constructor() {
      __publicField(this, "goc", null);
      /* null: chưa lên màn, hoặc đã rời màn */
      __publicField(this, "veLai", null);
      __publicField(this, "kenh", { giay: /* @__PURE__ */ new Set(), go: /* @__PURE__ */ new Set() });
      __publicField(this, "ve", () => {
        const f = this.veLai;
        if (f) (0, import_react_dom.flushSync)(f);
      });
      __publicField(this, "nhip", (k = "giay") => this.kenh[k].forEach((f) => f()));
    }
    nghe(k, f) {
      this.kenh[k].add(f);
      return () => {
        this.kenh[k].delete(f);
      };
    }
    gan(goc, ve3) {
      this.goc = goc;
      this.veLai = ve3;
      this.vao();
    }
    go() {
      if (!this.goc) return;
      this.ra();
      this.goc = null;
      this.veLai = null;
    }
    /* Nút, ô nhập nằm trong mảnh dùng chung còn là chuỗi HTML (thanh số câu, câu hỏi của qt.js, chỗ soạn bài nói) */
    bam(b) {
      void b;
    }
    goChu(o2) {
      void o2;
    }
    phim(e) {
      void e;
    }
  };
  function useMay(M) {
    const goc = (0, import_react19.useRef)(null), ve3 = (0, import_man19.useDuLieu)();
    (0, import_react19.useLayoutEffect)(() => {
      M.gan(goc.current, ve3);
      return () => M.go();
    }, [M, ve3]);
    return {
      ref: goc,
      onClick(e) {
        const b = e.target.closest("button");
        if (b && !b.disabled && b.getAttribute("aria-disabled") !== "true" && e.currentTarget.contains(b)) M.bam(b);
      },
      onInput(e) {
        M.goChu(e.target);
      },
      onKeyDown(e) {
        M.phim(e);
      }
    };
  }
  function useNhip(M, k = "giay") {
    const f = (0, import_react19.useReducer)((n) => n + 1, 0)[1];
    (0, import_react19.useLayoutEffect)(() => M.nghe(k, f), [M, k, f]);
  }
  function DongHo({
    M,
    id,
    con,
    thap,
    cls,
    role
  }) {
    useNhip(M);
    const n = con();
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: [cls, thap && thap(n) ? "low" : ""].filter(Boolean).join(" ") || void 0, id, role, children: import_app23.A.fmt(n) });
  }
  function KhungCau({ h, lan, ...x }) {
    const ruot = (0, import_react19.useMemo)(() => ({ __html: h }), [h]);
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { ...x, dangerouslySetInnerHTML: ruot }, lan);
  }

  // man/nen/khung-de.tsx
  var import_jsx_runtime24 = __toESM(require_jsx_runtime());
  function KhungDe({
    ben,
    goc,
    thanh,
    tab,
    trai,
    chan,
    kieu: kieu6,
    dau: dau2,
    ruot,
    tren,
    duoi,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd" + (ben ? " co-ben" : ""), children: [
      ben,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-chinh", ...goc, children: [
        tren,
        thanh,
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-the card", children: [
          dau2 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "kd-dan", children: dau2 }) : null,
          tab,
          ruot || /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
            "div",
            {
              className: "kd-hai" + (trai ? "" : " mot") + (kieu6 === "nghe" ? " nghe" : kieu6 ? " deu" : ""),
              children: [
                trai,
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "kd-phai rl-col-q" + (kieu6 === "tu-do" ? "" : " kd-cau"), children })
              ]
            }
          ),
          chan
        ] }),
        duoi
      ] })
    ] });
  }
  var DauBen = ({ ten, phu }) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "px-4 py-3.5 bg-card border-b border-line", children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { className: "block text-17 font-semibold leading-[1.3]", children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { className: "text-13 text-mute", children: phu })
  ] });
  var cong2 = (L, f) => L.reduce((t9, s) => t9 + f(s), 0);
  function TienDo2({ p: p2 }) {
    const n = p2.so.length ? cong2(p2.so, (s) => s.y || 1) : p2.tien ? p2.tien.tong : 0, lam = p2.so.length ? cong2(p2.so, (s) => s.lam) : p2.tien ? p2.tien.lam : 0;
    if (!n) return null;
    const doan2 = Math.min(p2.so.length || 8, 12), day = Math.min(doan2, Math.floor(lam / n * doan2 + (lam ? 0.999 : 0)) || 0);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "segs mt-1.5 mb-1", "aria-hidden": "true", children: Array.from({ length: doan2 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { className: i < (lam >= n ? doan2 : Math.min(day, doan2 - 1)) ? "ok" : "" }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { className: "block text-12 text-mute", children: p2.tien ? p2.tien.chu : `${(0, import_app24.chu)("mkLam", "Đã làm")} ${lam}/${n} câu` })
    ] });
  }
  var du = (p2) => {
    const n = p2.so.length ? cong2(p2.so, (s) => s.y || 1) : p2.tien ? p2.tien.tong : 0;
    return !!n && (p2.so.length ? cong2(p2.so, (s) => s.lam) : p2.tien.lam) >= n;
  };
  var O_SO = "flex-none w-6.5 h-6.5 rounded-8 grid place-items-center text-13 font-bold border ";
  function CotThi({
    M,
    phu,
    ds,
    nay,
    phan: phan2,
    tab,
    mo: mo2
  }) {
    useNhip(M, "go");
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("aside", { className: "kd-ben", "aria-label": (0, import_app24.chu)("mkBenT", "Các phần thi"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DauBen, { ten: (0, import_app24.chu)("mkBenT", "Các phần thi"), phu }),
      ds.map((x, i) => {
        const m = import_app24.A.skMeta(x.k), on = i === nay;
        return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "border-b border-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
            "div",
            {
              className: "flex items-center gap-3 px-3.5 py-3 " + (on ? "bg-acT" : "bg-card"),
              "aria-current": on ? "step" : void 0,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                  "span",
                  {
                    className: "flex-none w-11 h-10 rounded-12 grid place-items-center",
                    style: { background: m.tint, color: m.color },
                    children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Icon, { ve: m.icon, s: 20 })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { className: "block text-15 font-semibold leading-[1.3]", children: x.ten }),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { className: "text-13 text-mute", children: i < nay ? (0, import_app24.chu)("mkBenXong", "Đã nộp bài") : x.phu })
                ] }),
                on ? null : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: i < nay ? "text-grnI" : "text-mute", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Icon, { ve: i < nay ? "check" : "lock", s: 17 }) })
              ]
            }
          ),
          on ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "flex flex-col gap-2 p-3", children: phan2().map((p2, j) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
            "button",
            {
              type: "button",
              "data-ben": p2.ma,
              "aria-current": j === tab ? "true" : void 0,
              onClick: () => mo2 && mo2(p2.ma),
              className: "flex gap-2.5 w-full text-left rounded-12 px-3 py-2.5 text-ink border " + (j === tab ? "bg-acT border-transparent" : "bg-card border-line hover:bg-soft2") + (mo2 ? "" : " cursor-default"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                  "span",
                  {
                    className: O_SO + (j === tab ? "bg-ac text-white border-transparent" : du(p2) ? "bg-grn text-white border-transparent" : "bg-card border-line2"),
                    children: j + 1
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("b", { className: "block text-14 font-semibold leading-[1.35]", children: [
                    p2.dai || p2.ten,
                    p2.so.some((s) => s.co) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { className: "mk-co ml-1.5", title: "Có câu đã đánh dấu" }) : null
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TienDo2, { p: p2 })
                ] })
              ]
            },
            j
          )) }) : null
        ] }, i);
      })
    ] });
  }
  function CotLuyen({
    ky,
    k,
    kn,
    ds,
    nay,
    chan
  }) {
    const cot2 = (e) => {
      const b = e && e.querySelector("[aria-current=page].bai");
      if (b && e && !e.dataset.toi) {
        e.dataset.toi = "1";
        e.scrollTop = b.offsetTop - e.offsetHeight / 2;
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
      "aside",
      {
        className: "kd-ben",
        ref: cot2,
        "aria-label": (0, import_app24.chu)("ltBenAria", "Danh sách bài luyện"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            DauBen,
            {
              ten: (0, import_app24.chu)("ltBenT", "Luyện tập {kythi}").replace("{kythi}", ky),
              phu: (0, import_app24.chu)("ltBenS", "Chọn kỹ năng, chọn bài")
            }
          ),
          kn.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            "nav",
            {
              className: "flex gap-1.5 px-3 pt-3",
              "aria-label": (0, import_app24.chu)("ltBenKn", "Chọn kỹ năng"),
              children: kn.map((x) => {
                const m = import_app24.A.skMeta(x.k);
                return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
                  "a",
                  {
                    href: x.href,
                    "data-guard": chan,
                    "aria-current": x.k === k ? "page" : void 0,
                    className: "flex-1 min-w-0 flex flex-col items-center gap-0.5 py-2 rounded-10 border text-13 font-semibold no-underline " + (x.k === k ? "bg-acT border-transparent text-acI" : "bg-card border-line text-ink hover:bg-soft2"),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Icon, { ve: m.icon, s: 18 }),
                      m.name
                    ]
                  },
                  x.k
                );
              })
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "flex flex-col gap-2 p-3", children: ds.map((x, i) => {
            const on = x.id === nay;
            return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
              "a",
              {
                href: x.href,
                "data-guard": chan,
                "aria-current": on ? "page" : void 0,
                className: "bai flex gap-2.5 rounded-12 px-3 py-2.5 border text-ink no-underline " + (on ? "bg-acT border-transparent" : "bg-card border-line hover:bg-soft2"),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                    "span",
                    {
                      className: O_SO + (on ? "bg-ac text-white border-transparent" : x.xong ? "bg-grn text-white border-transparent" : "bg-card border-line2"),
                      children: x.khoa ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Icon, { ve: "lock", s: 13 }) : i + 1
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { className: "block text-14 font-semibold leading-[1.35]", children: x.ten }),
                    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { className: "block text-12 text-mute mt-0.5", children: x.phu })
                  ] })
                ]
              },
              x.id
            );
          }) })
        ]
      }
    );
  }
  function ChanDe({
    lui,
    chu: c,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-chan mk-foot", children: [
      lui !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
        "button",
        {
          type: "button",
          className: "btn b-q kd-lui",
          "data-act": "prevtab",
          disabled: !lui,
          onClick: lui || void 0,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Icon, { ve: "back", s: 17 }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: (0, import_app24.chu)("mkLui", "Quay lại") })
          ]
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "muted", children: c }),
      children
    ] });
  }
  function useCauNay() {
    const [q, dat] = (0, import_react20.useState)(import_app24.A.rl.nay || null);
    (0, import_react20.useLayoutEffect)(() => {
      const f = () => dat(import_app24.A.rl.nay || null);
      f();
      document.addEventListener("rl-cau", f);
      return () => document.removeEventListener("rl-cau", f);
    }, []);
    return q;
  }
  var CAO = [30, 45, 60, 40, 85, 55, 95, 70, 40, 60, 78, 50, 88, 62, 42, 72, 58, 100, 66, 46, 80, 54, 92, 48, 68, 56, 84, 38, 62, 44];
  var SongAm = ({ chay }) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "kd-song" + (chay ? " chay" : ""), "aria-hidden": "true", children: CAO.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { style: { height: h + "%" } }, i)) });
  var BeNghe = () => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { className: "kd-be", children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Be, { mood: "happy", s: 104 }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("path", { d: "M4 31C4 15 14 9 28 9s24 6 24 22", fill: "none", stroke: "#262B35", strokeWidth: "3.4", strokeLinecap: "round" }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("rect", { x: "0", y: "27", width: "9", height: "15", rx: "4.5", fill: "#262B35" }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("rect", { x: "47", y: "27", width: "9", height: "15", rx: "4.5", fill: "#262B35" })
    ] })
  ] });
  function BangNghe({
    ds,
    dang,
    xem: xem2,
    bam,
    them
  }) {
    const q = useCauNay(), d = ds.find((x) => x.g === dang) || ds.find((x) => x.cau.some((c2) => String(c2) === q)) || ds[0], on = d.g === dang, khac = dang != null && !on, { khoa, xong, chu: c } = xem2(d.g);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "kd-trai kd-nghe audio", "aria-label": d.nhan, children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(BeNghe, {}),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-nghe-c", "aria-live": "polite", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: d.ten }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: khac ? (0, import_app24.chu)("mkNgheKhac", "Đoạn ở phần trước đang phát, bạn đợi hết đoạn nhé") : c })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "button",
        {
          type: "button",
          className: "play" + (on ? " on" : "") + (xong && !on ? " xong" : ""),
          "data-play": d.g,
          disabled: khoa || khac,
          "aria-label": d.nhan,
          onClick: () => bam(d.g),
          children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Icon, { ve: on ? khoa ? "volume" : "stop" : xong ? "check" : "play", s: 28 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(SongAm, { chay: on || khac }),
      them
    ] });
  }
  function BangNoi({
    M,
    id,
    con,
    tong,
    pha,
    nut,
    nhac,
    bam,
    ma: ma2,
    children
  }) {
    useNhip(M);
    const v = Math.max(0, Math.min(1, tong ? con() / tong : 0));
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-noi " + pha, children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-vong", style: { "--p": v }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("svg", { viewBox: "0 0 132 132", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("circle", { cx: "66", cy: "66", r: "59", pathLength: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("circle", { cx: "66", cy: "66", r: "59", pathLength: "1" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DongHo, { M, id, cls: "clock", con, thap: (n) => pha === "noi" && n <= 5 }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: pha === "chuan-bi" ? (0, import_app24.chu)("mkNoiCb", "chuẩn bị") : pha === "noi" ? (0, import_app24.chu)("mkNoiCon", "còn lại") : (0, import_app24.chu)("mkNoiDe", "để nói") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(SongAm, { chay: pha === "noi" }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", className: "kd-mic", ...ma2, "aria-label": nut, onClick: bam, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_chung26.Icon, { ve: pha === "noi" ? "stop" : "mic", s: 28 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { className: "text-15 font-semibold", children: nut }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "hint text-14 text-mute text-center", children: nhac }),
      children
    ] });
  }
  function OViet({
    n,
    min,
    id,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-viet", children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "kd-viet-c", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { className: "wc" + (n >= min ? " ok" : ""), id, children: `${n} / ${min} từ` }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "kd-tien", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { style: { width: Math.min(100, n / Math.max(1, min) * 100) + "%" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: (0, import_app24.chu)("mkTuLuu", "Bài làm tự lưu") })
      ] })
    ] });
  }

  // man/nen/lam-bai.tsx
  var import_jsx_runtime25 = __toESM(require_jsx_runtime());
  var theCau = (i, list) => ({ "data-rlq": i, "data-rlp": list ? list.join(",") : void 0, tabIndex: -1 });
  var khungDoc = (K) => ({ "data-rlwrap": K, "data-rlt": import_app25.A.rl.dang(K) });
  var cot = (px) => ({ gridTemplateColumns: `minmax(0,${px}px)`, justifyContent: "center" });
  var NutDanhDau = ({ ma: ma2, bat, bam }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "rp-btn rl-flag", "data-flag": ma2, "aria-pressed": bat, title: "Đánh dấu để xem lại trước khi nộp", onClick: bam, children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung27.Icon, { ve: "mark", s: 14 }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: bat ? "Đã đánh dấu" : "Đánh dấu" })
  ] });
  function PhuongAn({
    opts,
    chon,
    dung,
    cls,
    khoa,
    bam,
    loa
  }) {
    const cham = dung != null;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "opts" + (cls ? " " + cls : ""), children: opts.map((o2, k) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
      "button",
      {
        className: "opt " + (cham ? k === dung ? "good" : chon === k ? "bad" : "" : chon === k ? "sel" : ""),
        ...khoa(k),
        disabled: cham && !(loa && loa(o2)),
        onClick: () => bam(k),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "key", children: "ABCD"[k] }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: o2 }),
          loa ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html15.Html, { h: loa(o2) }) : null
        ]
      },
      k
    )) });
  }
  function ONghe({
    ma: ma2,
    dang,
    nhan,
    ten,
    khoa,
    hinh,
    ben,
    bam,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "audio", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { className: "play" + (dang ? " on" : ""), "data-play": ma2, disabled: khoa, "aria-label": nhan, onClick: bam, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung27.Icon, { ve: hinh || (dang ? "stop" : "play") }) }),
      ben,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "meta", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: ten }),
        children
      ] })
    ] });
  }
  function ThanhDe({
    ve: ve3,
    nhan,
    chan,
    chanTen,
    tren,
    ten,
    baoLoi: baoLoi2,
    children
  }) {
    (0, import_man20.useChan)(chan || null);
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("header", { className: "exam-bar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "row", style: { gap: 12 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("a", { className: "ib", href: ve3, "aria-label": nhan, "data-guard": chan, "data-guard-title": chan && chanTen, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung27.Icon, { ve: "back" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "eyebrow", children: tren }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: ten })
        ] })
      ] }),
      children,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html15.Html, { h: import_app25.A.coChuBtn("de") }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html15.Html, { h: import_app25.A.reportBtn(baoLoi2, "bar") })
    ] });
  }
  function GioLam({ M, con, thap, tong, chu: c }) {
    useNhip(M);
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "timer" + (con() <= thap ? " low" : ""), role: "timer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung27.Icon, { ve: "clock", s: 20 }),
      " ",
      tong ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("svg", { className: "vong", viewBox: "0 0 36 36", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("circle", { cx: "18", cy: "18", r: "15", pathLength: "1" }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("circle", { cx: "18", cy: "18", r: "15", pathLength: "1", strokeDasharray: `${Math.min(1, con() / tong)} 1` })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { id: "tleft", children: import_app25.A.fmt(con()) }),
        c ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: c }) : null
      ] })
    ] });
  }
  function BuocThi({ ten, nay }) {
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "mk-steps flex items-center gap-1.5 flex-wrap ml-auto mr-3 max-860:order-3 max-860:w-full max-860:m-0 max-480:[&:has(>.mk-step:nth-of-type(5))]:gap-1 max-480:[&:has(>.mk-step:nth-of-type(5))]:flex-nowrap max-480:[&:has(>.mk-step:nth-of-type(5))]:overflow-x-auto max-480:[&:has(>.mk-step:nth-of-type(5))]:[scrollbar-width:none] max-480:[&:has(>.mk-step:nth-of-type(5))]:min-w-0", children: ten.map((t9, i) => [
      i ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "w-2.5 h-0.25 bg-line2 max-860:hidden" }, "s" + i) : null,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "mk-step" + (i === nay ? " on" : i < nay ? " done" : ""), children: [
        i < nay ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung27.Icon, { ve: "check", s: 13 }) : null,
        (i < nay ? "" : i + 1) + " " + t9
      ] }, i)
    ]) });
  }
  var XemThem = ({ ten, mo: mo2, children }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("details", { className: "mk-tr", open: mo2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("summary", { children: ten }),
    children
  ] });
  var CauMau = ({ chu: chu23 }) => chu23 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(XemThem, { ten: "Xem câu trả lời mẫu", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "transcript", children: chu23 }) }) : null;
  var BaiMau = ({ ten = "Bài mẫu / dàn ý", chu: chu23, children }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "card pad stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { style: { whiteSpace: "pre-line", fontSize: 15, lineHeight: 1.7 }, children: chu23 }),
    children
  ] });
  var AnhDe = ({ src }) => src ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "pic pic-img", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("img", { src: import_app25.A.anhNho(import_app25.A.tep(src), 1080), alt: "", loading: "lazy" }) }) : null;
  var CacVe = ({ ve: ve3 }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { className: "flex flex-wrap gap-x-3 text-14 text-mute", children: ve3.filter(Boolean).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: x }, i)) });
  function DeNoi({ s, nhan, phu, moRong, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("section", { className: "kd-trai kd-de noi", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_chung27.Be, { mood: "happy", s: 60 }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { className: "block text-15 font-semibold leading-[1.3]", children: (nhan || "").split(" · ").slice(0, 2).join(" · ") || (s.mind ? "Chủ đề" : s.options ? "Tình huống" : "Giám khảo hỏi") }),
          phu ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(CacVe, { ve: [...(nhan || "").split(" · ").slice(2), ...phu] }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h2", { className: "say m-0 text-21 font-semibold leading-[1.4] whitespace-pre-line", children: s.q }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(AnhDe, { src: s.img }),
      s.options ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ol", { className: "m-0 p-0 list-none flex flex-col gap-2", children: s.options.map((o2, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("li", { className: "flex gap-2.5 px-3.5 py-2.5 rounded-12 bg-card text-15", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: i + 1 + "." }),
          o2
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "m-0 text-14 text-ink2", children: "Bạn chọn giải pháp tốt nhất, giải thích lý do chọn và lý do không chọn hai giải pháp còn lại." })
      ] }) : null,
      s.mind ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { className: "text-14 font-semibold", children: "Gợi ý triển khai" }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ol", { className: "m-0 p-0 list-none flex flex-col gap-2", children: s.mind.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("li", { className: "px-3.5 py-2.5 rounded-12 bg-card text-15", children: x }, i)) })
      ] }) : null,
      s.mind && s.follow && moRong ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: "Câu hỏi mở rộng (giám khảo có thể hỏi thêm)" }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ul", { className: "mk-ul", children: s.follow.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("li", { children: f }, i)) })
      ] }) : null,
      children
    ] });
  }
  function ThanhNoi({
    M,
    sp,
    chuanBi,
    lim,
    children
  }) {
    useNhip(M, "go");
    const x = sp(), cb = chuanBi(), ph = x ? x.phase : cb ? "prep" : "ready", giay = () => {
      const y2 = sp();
      return y2 ? y2.time : chuanBi() || lim;
    };
    const nut = ph === "prep" ? x ? "Bỏ qua chuẩn bị" : "Bắt đầu chuẩn bị" : ph === "speak" ? "Dừng" : ph === "end" ? "Nói lại" : "Bắt đầu nói";
    const nhac = ph === "prep" && x ? "Đang chuẩn bị, ghi nhanh ý chính…" : ph === "speak" ? "Đang tính giờ nói…" : ph === "end" ? x.cut ? "Đã dừng. Bạn bấm nút bên dưới để sang câu sau." : "Hết giờ rồi! Bạn bấm nút bên dưới để sang câu sau." : "Bấm để bắt đầu.";
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      BangNoi,
      {
        M,
        id: "sclock",
        con: giay,
        tong: ph === "prep" ? cb || (x ? x.time : 0) : lim,
        pha: ph === "prep" ? x ? "chuan-bi" : "cho" : ph === "speak" ? "noi" : ph === "end" ? "xong" : "cho",
        nut,
        nhac,
        bam: M.noi,
        ma: { "data-act": "spk" },
        children
      }
    );
  }

  // man/luyen-tap/MotDe.tsx
  var import_man22 = __toESM(require_man());

  // man/luyen-tap/CauDe.tsx
  var import_app27 = __toESM(require_app());
  var import_html16 = __toESM(require_html());

  // man/nen/thanh-ghim.tsx
  var import_react21 = __toESM(require_react());
  var import_app26 = __toESM(require_app());
  var import_chung28 = __toESM(require_chung());
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  var y = (s) => s.y || 1;
  var cong3 = (L, f) => L.reduce((t9, s) => t9 + f(s), 0);
  var loai = (s) => s.kq ? s.kq : s.dung == null ? s.lam >= y(s) ? "ok" : "" : s.dung === y(s) ? "good" : s.dung ? "some" : s.lam ? "bad" : "skip";
  var NOI = {
    ok: "đã làm",
    "": "chưa làm",
    good: "đúng",
    some: "đúng một phần",
    bad: "sai",
    skip: "chưa làm"
  };
  var DAI = {
    ok: "ok",
    "": "",
    good: "ok",
    some: "some",
    bad: "no",
    skip: ""
  };
  function OSo({ s, i, soat }) {
    const l = loai(s), nhan = `Câu ${s.n}: ${NOI[l]}${s.co ? ", đã đánh dấu" : ""}`;
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      "button",
      {
        type: "button",
        className: `mk-q ${l}${s.co ? " fl" : ""}`,
        id: soat ? void 0 : s.id,
        "data-sqi": soat ? void 0 : i,
        "data-cq": soat ? void 0 : s.q,
        "aria-label": nhan,
        title: nhan,
        ...s.bam,
        children: s.n
      }
    );
  }
  function ChuGiai({ L }) {
    const nop = L.some((s) => s.dung != null), ds = nop ? [
      ["good", "Đúng", cong3(L, (s) => s.dung || 0)],
      [
        "some",
        "Đúng một phần",
        L.filter((s) => y(s) === 1 && loai(s) === "some").length
      ],
      [
        "bad",
        "Sai",
        cong3(
          L,
          (s) => y(s) === 1 && loai(s) === "some" ? 0 : s.lam - (s.dung || 0)
        )
      ],
      ["skip", "Chưa làm", cong3(L, (s) => y(s) - s.lam)]
    ] : [
      ["good", "Đúng", L.filter((s) => s.kq === "good").length],
      ["some", "Đúng một phần", L.filter((s) => s.kq === "some").length],
      ["bad", "Sai", L.filter((s) => s.kq === "bad").length],
      ["ok", "Đã làm", cong3(L, (s) => s.kq ? 0 : s.lam)],
      ["", "Chưa làm", cong3(L, (s) => y(s) - s.lam)],
      ["fl", "Đánh dấu", L.filter((s) => s.co).length]
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "rl-leg flex gap-3 flex-wrap items-center text-13 text-mute [&_span]:inline-flex [&_span]:items-center [&_span]:gap-1.25", children: ds.filter((x) => x[2] > 0).map(([k, t9, n]) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("i", { className: "mk-q " + k }),
      `${t9} ${n}`
    ] }, t9)) });
  }
  function ThanhGhim({
    M,
    khoa,
    phan: phan2,
    nay = 0,
    mo: mo2,
    them,
    dau: dau2
  }) {
    useNhip(M, "go");
    const goc = (0, import_react21.useRef)(null), [soat, setSoat] = (0, import_react21.useState)(false), P = phan2(), L = (P[nay] || P[0]).so, het = P.flatMap((p2) => p2.so), nop = het.some((s) => s.dung != null), dem = (ds) => `${cong3(ds, (s) => nop ? s.dung || 0 : s.lam)}/${cong3(ds, y)}`, nhieu = P.length > 1, lat = (d, ten) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      "button",
      {
        type: "button",
        className: "sq sq-more",
        "data-sqmv": d,
        "aria-label": ten,
        hidden: true,
        onClick: () => import_app26.A.sqFit(goc.current, d),
        children: "…"
      }
    );
    (0, import_react21.useLayoutEffect)(() => {
      if (import_app26.A.rlTop) import_app26.A.rlTop();
      import_app26.A.rl.soi(true);
    });
    (0, import_react21.useLayoutEffect)(() => {
      if (!soat) return;
      const ngoai = (e) => {
        if (!goc.current || !goc.current.contains(e.target))
          setSoat(false);
      }, phim = (e) => {
        if (e.key !== "Escape") return;
        setSoat(false);
        goc.current.querySelector(".mk-tong").focus();
      };
      document.addEventListener("pointerdown", ngoai);
      document.addEventListener("keydown", phim);
      return () => {
        document.removeEventListener("pointerdown", ngoai);
        document.removeEventListener("keydown", phim);
      };
    }, [soat]);
    const the = (p2, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      "button",
      {
        type: "button",
        "data-tab": p2.ma,
        "aria-pressed": i === nay,
        onClick: () => mo2 && mo2(p2.ma),
        children: [
          p2.ten,
          p2.so.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { children: dem(p2.so) }) : null,
          p2.so.some((s) => s.co) ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("i", { className: "mk-co", title: "Có câu đã đánh dấu" }) : null
        ]
      },
      i
    );
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
      "div",
      {
        className: "mk-ghim" + (nhieu ? " nhieu" : "") + (het.length ? "" : " khong-so"),
        ref: goc,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "mk-gk card" + (dau2 ? " co-dau" : ""), children: [
            dau2 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "mk-dau", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("i", { style: { background: import_app26.A.skMeta(dau2.k).tint, color: import_app26.A.skMeta(dau2.k).color }, children: dau2.nhan }),
                dau2.phu ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { children: dau2.phu }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { title: dau2.ten, children: dau2.ten })
            ] }) : null,
            nhieu ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "mk-tabs", children: P.map(the) }) : null,
            het.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
              "button",
              {
                type: "button",
                className: "mk-tong",
                "aria-expanded": soat,
                "aria-label": `${nop ? "Đúng" : "Đã làm"} ${dem(het)} câu, bấm để xem mọi câu`,
                onClick: () => setSoat(!soat),
                children: [
                  nhieu ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: typeof P[nay].ten === "string" ? P[nay].ten.split(" · ")[0] : P[nay].ten }) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "mk-t1", children: (nop ? (0, import_app26.chu)("mkDung", "Đúng") : (0, import_app26.chu)("mkLam", "Đã làm")) + " " }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "mk-t2", children: dem(het) }),
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_chung28.Icon, { ve: "down", s: 16 })
                ]
              }
            ) : null,
            L.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "rl-navw mk-day", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                "div",
                {
                  className: "mk-nav",
                  role: "group",
                  "aria-label": "Bảng câu hỏi",
                  "data-sqfit": khoa,
                  children: [
                    lat(-1, (0, import_app26.chu)("sqPrevAria", "Hiện các câu trước")),
                    L.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(OSo, { s, i }, i)),
                    lat(1, (0, import_app26.chu)("sqNextAria", "Hiện các câu sau"))
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                "div",
                {
                  className: "sq-strip flex gap-0.5 [&[hidden]]:hidden",
                  "aria-hidden": "true",
                  hidden: true,
                  children: L.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("i", { className: DAI[loai(s)] }, i))
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "vh sq-sum", "aria-live": "polite" })
            ] }, khoa) : null,
            them
          ] }),
          soat ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
            "div",
            {
              className: "mk-soat card",
              onClick: (e) => {
                if (e.target.closest("button")) setSoat(false);
              },
              children: [
                P.map((p2, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "flex flex-col gap-2", children: [
                  nhieu ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "mk-soat-t",
                      "aria-current": i === nay,
                      onClick: () => mo2 && mo2(p2.ma),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: p2.ten }),
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { children: dem(p2.so) })
                      ]
                    }
                  ) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "flex flex-wrap gap-1.5", children: p2.so.map((s, k) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(OSo, { s, soat: true }, k)) })
                ] }, i)),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ChuGiai, { L: het })
              ]
            }
          ) : null
        ]
      }
    );
  }

  // man/luyen-tap/CauDe.tsx
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  function NutKiemTra({ M, q, i }) {
    useNhip(M, "go");
    const co = M.daLam(q, i);
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      "button",
      {
        className: "btn btn-sm " + (co ? "b-g" : "b-x"),
        "data-pchk": i,
        disabled: !co,
        onClick: () => M.kiemTra(i),
        children: "Kiểm tra"
      }
    );
  }
  function CauDe({ M, q, i }) {
    const { T: T2, pm, done } = M, x = import_app27.A.qIsT(q), v = M.picks[i], c = M.hienKq(i), doan2 = (T2.passage || {}).text, hl = (pm || done) && T2.passage ? M.doanCua(q) : null, ev = c && !x ? import_app27.A.qEvidence(T2, q) : null, noi2 = `${T2.title} · Câu ${i + 1}`;
    if (done && M.chiSai && M.laDung(q, i)) return null;
    const hoi2 = {
      where: "Luyện tập · " + noi2,
      part: T2.skill === "listening" ? "listen" : T2.skill,
      q: q.p || "",
      ...x ? {
        mine: c ? import_app27.A.qt.userText(q, v || import_app27.A.qt.fresh(q)) : "",
        opts: q.opts,
        key: import_app27.A.qt.answerText(q)
      } : {
        mine: import_app27.A.optTxt(q.opts, v),
        right: c ? import_app27.A.optTxt(q.opts, q.a) : "",
        opts: q.opts,
        key: import_app27.A.optTxt(q.opts, q.a)
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("article", { className: "card eq" + import_app27.A.rl.cur(M.K, i), ...theCau(i, hl), children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "eq-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h4", { children: q.p ? `${i + 1}. ${q.p}` : `Câu ${i + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "rl-acts", children: [
          x ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "tag t-gray", children: import_app27.A.qt.name(q.kind) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html16.Html, { h: import_app27.A.rl.chip(hl, doan2) }),
          done ? null : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(NutDanhDau, { ma: i, bat: !!M.fl[i], bam: () => M.danhDau(i) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            import_html16.Html,
            {
              h: import_app27.A.askCtx(hoi2, "sm") + import_app27.A.reportBtn({ where: noi2, ...import_app27.A.duongDe(T2, i) }, "sm")
            }
          )
        ] })
      ] }),
      q.audio ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Nghe, { M, q, i, c, ev, x }) : null,
      x && q.s && !import_app27.A.qt.ownsS(q.kind) ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "sent", children: q.s }) : null,
      x && q.ctx ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "sent ctx", children: q.ctx }) : null,
      !x && q.pic && import_app27.A.art[q.pic] ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "pic", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html16.Html, { h: import_app27.A.art[q.pic]() }) }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html16.Html, { h: import_app27.A.rl.doan(hl, doan2) }),
      x ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        KhungCau,
        {
          "data-pq": i,
          lan: M.lan,
          h: import_app27.A.qt.body(q, v || import_app27.A.qt.fresh(q), { checked: c, qi: "" })
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        PhuongAn,
        {
          opts: q.opts,
          chon: v,
          dung: c ? q.a : void 0,
          khoa: (k) => ({ "data-q": `${i}:${k}` }),
          bam: (k) => M.chon(i, k)
        }
      ),
      c ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(GiaiThich, { M, q, i, trongBai: !!T2.passage && !!ev }) : pm ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(NutKiemTra, { M, q, i }) : null
    ] });
  }
  function Nghe({
    M,
    q,
    i,
    c,
    ev,
    x
  }) {
    const rieng = M.T.skill !== "listening", mo2 = c && M.hienLoi(q), loi2 = mo2 ? import_app27.A.qt.scriptOf(q) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
      rieng ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        ONghe,
        {
          ma: i,
          dang: M.dangNghe === i,
          nhan: `Nghe đoạn ${i + 1}`,
          ten: `Đoạn ${i + 1}`,
          ben: import_app27.A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html16.Html, { h: import_app27.A.tts.speedBtn() }) : null,
          bam: () => M.phat(i),
          children: "Bấm để nghe."
        }
      ) : null,
      loi2 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "transcript", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: "Lời thoại" }),
        x ? loi2 : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html16.Html, { h: import_app27.A.markIn(loi2, ev ? [{ n: null, on: true, ...ev }] : []) })
      ] }) : mo2 && !x && q.ev ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "transcript", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: import_app27.A.uiTx("mkEv") }),
        " ",
        q.ev
      ] }) : null
    ] });
  }
  function GiaiThich({
    M,
    q,
    i,
    trongBai
  }) {
    const h = import_app27.A.qExplain(
      M.T,
      q,
      M.picks[i],
      trongBai ? `<button class="btn btn-sm b-o ev-btn" data-ev="${i}">${import_app27.A.icon.book(15)} Xem trong bài</button>` : ""
    );
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_html16.Html, { h });
  }
  function ThanhSoCau({
    M,
    dau: dau2
  }) {
    const Q2 = M.T.qs, { done } = M, sai = done ? Q2.filter((q, i) => !M.laDung(q, i)).length : 0, so2 = () => [
      {
        ma: 0,
        ten: "",
        so: Q2.map((q, i) => ({
          n: i + 1,
          q: i,
          bam: { "data-rlnav": String(i) },
          lam: M.daLam(q, i) ? 1 : 0,
          dung: done ? M.laDung(q, i) ? 1 : 0 : void 0,
          kq: M.ketQua(q, i) || void 0,
          co: !done && !!M.fl[i]
        }))
      }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      ThanhGhim,
      {
        M,
        khoa: M.K,
        phan: so2,
        dau: dau2,
        them: sai ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "filters rl-only", role: "group", "aria-label": "Lọc câu", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", "data-only": "all", "aria-pressed": !M.chiSai, children: [
            "Tất cả ",
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: Q2.length })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", "data-only": "bad", "aria-pressed": M.chiSai, children: [
            "Câu sai, chưa làm ",
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: sai })
          ] })
        ] }) : null
      }
    );
  }

  // man/luyen-tap/may.ts
  var import_app28 = __toESM(require_app());
  var MayDe = class extends May {
    constructor(T2, pm, chu23 = null, cu = null) {
      super();
      __publicField(this, "T", T2);
      __publicField(this, "pm", pm);
      __publicField(this, "chu", chu23);
      __publicField(this, "cu", cu);
      __publicField(this, "K");
      /* mã nhớ chỗ đang đọc, câu đang trỏ của A.rl */
      __publicField(this, "left");
      __publicField(this, "clk", null);
      __publicField(this, "done", false);
      __publicField(this, "picks", {});
      __publicField(this, "chk", {});
      __publicField(this, "text", "");
      __publicField(this, "checks", {});
      __publicField(this, "fl", {});
      __publicField(this, "chiSai", false);
      /* đã nộp: chỉ xem câu sai, chưa làm */
      __publicField(this, "dangNghe", null);
      __publicField(this, "stage", 0);
      __publicField(this, "sp", null);
      __publicField(this, "said", false);
      __publicField(this, "tmr", import_app28.A.tm.blank());
      __publicField(this, "started");
      __publicField(this, "nhacNgan", false);
      __publicField(this, "lan", 0);
      /* đổi khi làm lại từ đầu: câu của qt.js dựng lại, không giữ chữ đã gõ */
      __publicField(this, "run", null);
      __publicField(this, "DK");
      __publicField(this, "DS");
      __publicField(this, "batDau", () => {
        this.started = true;
        this.ve();
        scrollTo({ top: 0 });
        this.chayGio();
      });
      __publicField(this, "lamLai", () => {
        if (this.chu) this.chu.hoiLai(() => this.tuDau());
        else this.tuDau();
      });
      __publicField(this, "noi", () => {
        this.said = true;
        if (this.chu) this.luu();
        const s = this.T.stages[this.stage], sp = this.sp;
        if (!sp) return this.luot(this.chuanBi() ? "prep" : "speak", this.chuanBi() || s.lim);
        if (sp.phase !== "speak") return this.luot("speak", s.lim);
        clearInterval(sp.t);
        this.het({ phase: "end", time: sp.time, cut: 1 });
      });
      this.left = T2.mins * 60;
      this.K = "p:" + T2.id + (pm ? ":l" : "");
      import_app28.A.rl.reset(this.K);
      this.DK = "itts-exam-" + T2.id + (pm ? "-l" : "");
      this.DS = pm ? localStorage : sessionStorage;
      if (chu23) this.nhan(chu23.doc() || null);
      else if (cu) {
        this.nhan(cu);
        this.done = true;
        this.left = cu.left;
        this.clk = cu.clk || null;
        this.tmr = cu.tmr || this.tmr;
      } else
        try {
          const D = JSON.parse(this.DS.getItem(this.DK) || "null");
          if (D) {
            this.nhan(D);
            this.done = false;
            this.left = D.left;
            this.clk = D.clk || null;
            this.tmr = D.tmr || this.tmr;
          }
        } catch (e) {
        }
      this.started = T2.skill === "speaking" || pm || !!this.clk || !!cu || !!chu23;
    }
    nhan(D) {
      if (!D) return;
      this.picks = D.picks || {};
      this.chk = D.chk || {};
      this.text = D.text || "";
      this.checks = D.checks || {};
      this.fl = D.fl || {};
      this.stage = D.stage || 0;
      this.done = !!D.done;
      this.said = !!D.said;
    }
    luu() {
      const { left, clk, picks, chk, text, checks, tmr, fl, stage, done, said } = this;
      if (this.chu) return this.chu.luu({ picks, chk, text, checks, fl, stage, done, said });
      if (done) return;
      try {
        this.DS.setItem(this.DK, JSON.stringify({ left, clk, picks, chk, text, checks, tmr, fl }));
      } catch (e) {
      }
    }
    vao() {
      this.chayGio();
      const n = this.pm && !this.chu && !this.done && this.T.qs ? this.T.qs.findIndex((q, i) => !this.daLam(q, i)) : 0;
      if (n > 0) setTimeout(() => this.toiCau(n), 350);
    }
    ra() {
      this.dung();
      import_app28.A.sn.flush();
      this.luu();
    }
    dung() {
      if (this.run) this.run();
      this.run = null;
      import_app28.A.tts.stop();
      import_app28.A.ghi.stop();
      if (this.sp && this.sp.t) clearInterval(this.sp.t);
    }
    /* ---------- Chấm ---------- */
    /* Dạng khác trắc nghiệm (đúng sai, chọn nhiều, điền từ...): picks[i] là trạng thái làm bài của qt.js. chk[i]: đã bấm Kiểm tra (không bấm giờ) */
    daLam(q, i) {
      return import_app28.A.qIsT(q) ? !!this.picks[i] && import_app28.A.qt.done(q, this.picks[i]) : this.picks[i] != null;
    }
    laDung(q, i) {
      return import_app28.A.qRight(q, this.picks[i]);
    }
    soLam() {
      return this.T.qs.filter((q, i) => this.daLam(q, i)).length;
    }
    hienKq(i) {
      return this.done || this.pm && !!this.chk[i];
    }
    ketQua(q, i) {
      const co = import_app28.A.qPts(q, this.picks[i]).r > 0, k = this.laDung(q, i) ? "good" : co ? "some" : "bad";
      if (this.done) return !this.daLam(q, i) && !co ? "skip" : k;
      return this.pm && this.chk[i] && this.daLam(q, i) ? k : null;
    }
    diem() {
      return import_app28.A.setPts(this.T.qs, this.picks);
    }
    /* Các câu chung một đoạn nghe (TOEIC Part 3, 4...): lời thoại chỉ hiện khi đã làm hết nhóm để không lộ đáp án câu sau */
    chungNghe(q) {
      return this.T.qs.map((x, k) => x.audio === q.audio ? k : -1).filter((k) => k >= 0);
    }
    hienLoi(q) {
      return this.done || this.chungNghe(q).every((k) => !!this.chk[k]);
    }
    doanCua(q) {
      const P = this.T.passage;
      return P ? import_app28.A.rl.paras(P.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev }) : null;
    }
    /* ---------- Đồng hồ ---------- */
    chayGio() {
      if (this.chu || this.T.skill === "speaking" || this.pm || this.done || !this.started) return;
      if (this.run) this.run();
      this.run = null;
      if (!this.clk) this.clk = import_app28.A.clk.make(this.left);
      else if (import_app28.A.clk.resume(this.clk)) import_app28.A.clk.warn(this.DK);
      this.left = import_app28.A.clk.secs(this.clk);
      this.luu();
      if (this.left <= 0) return this.nop(true);
      this.nhip();
      this.run = import_app28.A.clk.run(this.clk, {
        save: () => this.luu(),
        end: () => {
          this.left = 0;
          this.nop(true);
        },
        flag: () => import_app28.A.clk.warn(this.DK),
        tick: (L) => {
          this.left = L;
          this.nhip();
        }
      });
    }
    /* ---------- Làm bài ---------- */
    chon(i, k) {
      if (this.done || this.pm && this.chk[i]) return;
      if (!this.pm) import_app28.A.tm.pick(this.tmr, i, k, this.picks[i], this.T.mins * 60 - this.left);
      this.picks[i] = k;
      this.luu();
      this.ve();
    }
    danhDau(i) {
      if (this.fl[i]) delete this.fl[i];
      else this.fl[i] = 1;
      this.luu();
      this.ve();
    }
    kiemTra(i) {
      if (this.done || this.chk[i]) return;
      const q = this.T.qs[i], d = this.laDung(q, i), z = !d && import_app28.A.qIsT(q) ? import_app28.A.qPts(q, this.picks[i]) : null;
      this.chk[i] = 1;
      import_app28.A.tieng(d ? "ok" : z && z.r > 0 && z.n > 1 ? "some" : "no");
      import_app28.A.recordQ(this.T, i, d, this.picks[i]);
      if (!import_app28.A.qIsT(q)) {
        import_app28.A.tts.stop();
        this.dangNghe = null;
      }
      this.luu();
      this.ve();
      const m = this.choDapAn(i);
      if (m && import_app28.A.rongMan() > 900) m.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    choDapAn(i) {
      return this.goc && this.goc.querySelector(`mark[data-evn="${i}"]`);
    }
    xemTrongBai(i) {
      const y2 = scrollY;
      this.ve();
      const m = this.choDapAn(i);
      if (!m) return;
      import_app28.A.rl.moBai(m.closest("[data-rlwrap]"), y2);
      m.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    phat(i) {
      if (this.dangNghe === i) {
        import_app28.A.tts.stop();
        this.dangNghe = null;
      } else if (import_app28.A.tts.play(this.T.qs[i].audio, () => {
        this.dangNghe = null;
        this.ve();
      }))
        this.dangNghe = i;
      else import_app28.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
      this.ve();
    }
    tuCham(i) {
      this.checks[i] = !this.checks[i];
      this.luu();
      this.ve();
    }
    viet(t9) {
      this.text = t9;
      this.luu();
      this.ve();
    }
    toiCau(i) {
      import_app28.A.rl.jump(this.goc && this.goc.querySelector("[data-rlwrap]"), i);
    }
    /* ---------- Nộp, làm lại ---------- */
    /* Phần Viết của đề Tổng hợp mà chưa đủ chữ: nút Nộp đổi thành câu nhắc, bấm lần nữa mới nộp */
    ngan() {
      return !!this.chu && this.T.skill === "writing" && import_app28.A.words(this.text) < this.T.min;
    }
    hoiNop() {
      if (this.ngan() && !this.nhacNgan) {
        this.nhacNgan = true;
        return this.ve();
      }
      const Q2 = this.T.qs, trong = Q2 ? Q2.map((q, i) => this.daLam(q, i) ? -1 : i).filter((i) => i >= 0) : [];
      if (!trong.length) return this.nop(false);
      import_app28.A.hoiTrong(
        trong.map((i) => i + 1),
        import_app28.A.uiTx(this.pm ? "lsTrongXem" : "lsTrongNop")
      ).then((v) => {
        if (!this.goc || this.done) return;
        if (v) this.nop(false);
        else this.toiCau(trong[0]);
      });
    }
    /* Đề mini hết giờ: phần này nộp như đang có */
    nopLuon() {
      this.nop(false);
    }
    nop(hetGio) {
      if (this.done) return;
      const { T: T2, picks, pm, clk } = this, Q2 = T2.qs, S = import_app28.A.store;
      this.dung();
      this.done = true;
      if (this.chu) this.luu();
      else this.DS.removeItem(this.DK);
      if (Q2) {
        const { r, n } = this.diem(), dong = Q2.map((q, i) => this.daLam(q, i) || !!(import_app28.A.qIsT(q) && picks[i] && import_app28.A.qt.filled(q, picks[i]))), trang2 = !dong.some(Boolean);
        Q2.forEach((q, i) => {
          if (dong[i] && (!pm || !this.chk[i] && this.daLam(q, i))) import_app28.A.recordQ(T2, i, this.laDung(q, i), picks[i]);
        });
        if (this.chu) this.chu.xong();
        else {
          import_app28.A.weakNudge();
          S.addTest({
            id: T2.id,
            title: T2.title + (pm ? "" : " (có bấm giờ)"),
            skill: T2.skill,
            ...trang2 ? { trang: 1 } : n ? { score10: Math.round(r / n * 20) / 2 } : {},
            ...!trang2 && dong.filter(Boolean).length * 2 < Q2.length ? { phan: 1 } : {},
            ...n ? { r, n } : {},
            flags: import_app28.A.clk.sum([clk])
          });
        }
        if (!trang2) S.markDay();
      } else {
        if (this.chu) this.chu.xong();
        else S.addTest({ id: T2.id, title: T2.title, skill: T2.skill, words: import_app28.A.words(this.text), flags: import_app28.A.clk.sum([clk]) });
        if (import_app28.A.words(this.text)) S.markDay();
      }
      if (!this.chu && T2.skill !== "speaking") {
        import_app28.A.saveLast(T2, { pm: pm ? 1 : 0, left: this.left, clk, picks, text: this.text, checks: this.checks, tmr: this.tmr });
        S.save();
      }
      if (hetGio) dongHoiNop();
      if (hetGio) import_app28.A.toast("Hết giờ, bài đã được nộp.");
      this.ve();
      import_app28.A.rl.veCau(this.goc && this.goc.querySelector("[data-rlwrap]"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    tuDau() {
      if (this.cu) {
        import_app28.A.loc.hash = import_app28.A.url.exam(this.T.id, this.pm);
        return;
      }
      this.dung();
      this.DS.removeItem(this.DK);
      this.left = this.T.mins * 60;
      this.clk = null;
      this.tmr = import_app28.A.tm.blank();
      this.picks = {};
      this.chk = {};
      this.fl = {};
      this.checks = {};
      this.done = this.said = this.chiSai = this.nhacNgan = false;
      this.dangNghe = null;
      this.stage = 0;
      this.sp = null;
      this.lan++;
      if (this.T.skill === "writing") this.text = "";
      import_app28.A.rl.reset(this.K);
      if (this.chu) this.luu();
      this.ve();
      this.chayGio();
    }
    /* ---------- Phần Nói ---------- */
    /* Khóa bản ghi âm của từng câu */
    gk(i) {
      return "p|" + this.T.id + "|" + i;
    }
    /* Soạn bài trước khi nói (soan-noi.js): chỉ khi không bấm giờ, đi thi thì không có chỗ soạn */
    soan(i, o2) {
      const s = this.T.stages[i];
      return { key: import_app28.A.sn.key(this.T.mixOf ? this.T.mixOf.id : this.T.id, s.q), lim: s.lim, hints: s.mind, ...o2 };
    }
    soanNay() {
      const s = this.T.stages && this.pm && this.T.stages[this.stage];
      return s ? this.soan(this.stage, { run: !!this.sp && this.sp.phase === "speak" }) : null;
    }
    baiSoan(i) {
      return this.pm && !!import_app28.A.sn.html(this.soan(i, { done: true }));
    }
    /* Đã soạn bài thì nói luôn, khỏi chờ giờ chuẩn bị */
    chuanBi() {
      const o2 = this.soanNay();
      return o2 && import_app28.A.sn.text(o2.key).trim() ? 0 : this.T.stages[this.stage].prep || 0;
    }
    luot(phase, giay) {
      if (this.sp && this.sp.t) clearInterval(this.sp.t);
      if (phase === "speak") import_app28.A.ghi.start(this.gk(this.stage));
      else import_app28.A.ghi.stop();
      const sp = { phase, time: giay };
      sp.t = setInterval(() => {
        sp.time--;
        if (sp.time > 0) return this.nhip();
        clearInterval(sp.t);
        if (phase === "prep") this.luot("speak", this.T.stages[this.stage].lim);
        else this.het({ phase: "end", time: 0 });
      }, 1e3);
      this.sp = sp;
      this.ve();
    }
    het(sp) {
      this.sp = sp;
      import_app28.A.ghi.stop(() => this.goc && this.ve());
      this.ve();
    }
    sangCau(buoc) {
      const T2 = this.T;
      import_app28.A.ghi.stop();
      if (this.sp && this.sp.t) clearInterval(this.sp.t);
      this.sp = null;
      this.stage += buoc;
      if (this.stage >= T2.stages.length) {
        this.done = true;
        if (this.chu) {
          this.luu();
          this.chu.xong();
        } else import_app28.A.store.addTest({ id: T2.id, title: T2.title, skill: "speaking", words: 0 });
        import_app28.A.store.markDay();
      }
      if (this.chu) this.luu();
      this.ve();
    }
    /* ---------- Mảnh dùng chung còn là chuỗi HTML ---------- */
    cauCua(o2) {
      const k = o2.closest("[data-pq]");
      if (!k || this.done) return null;
      const i = +k.dataset.pq;
      return this.pm && this.chk[i] ? null : i;
    }
    bam(b) {
      const d = b.dataset;
      if (d.sn) {
        const o2 = this.soanNay();
        if (o2) import_app28.A.sn.click(d, o2);
        return this.ve();
      }
      if (d.only) {
        this.chiSai = d.only === "bad";
        return this.ve();
      }
      if (d.ev != null) return this.xemTrongBai(+d.ev);
      if (d.qa == null || d.qi == null) return;
      const i = this.cauCua(b);
      if (i == null) return;
      const q = this.T.qs[i], dd = Object.assign({}, d), v = this.picks[i] = this.picks[i] || import_app28.A.qt.fresh(q);
      import_app28.A.qt.click(q, v, d, this.ve);
      this.luu();
      this.ve();
      import_app28.A.qt.refocus(this.goc && this.goc.querySelector(`[data-pq="${i}"]`), dd);
    }
    goChu(o2) {
      if (o2.id === "sn-t") {
        const s = this.soanNay();
        if (!s) return;
        import_app28.A.sn.input(o2, s);
        if (!this.said && import_app28.A.sn.enough(s)) {
          this.said = true;
          if (this.chu) this.luu();
        }
        return this.nhip("go");
      }
      if (!o2.dataset || o2.dataset.qin == null) return;
      const i = this.cauCua(o2);
      if (i == null) return;
      const q = this.T.qs[i], v = this.picks[i] = this.picks[i] || import_app28.A.qt.fresh(q);
      import_app28.A.qt.input(q, v, o2);
      this.luu();
      this.nhip("go");
    }
  };

  // man/luyen-tap/mayTongHop.ts
  var import_app29 = __toESM(require_app());
  var daVao = (d) => !!(d && (d.done || Object.keys(d.picks || {}).length || (d.text || "").trim() || (d.stage || 0) > 0));
  var MayTongHop = class extends May {
    constructor(P, gio2 = false) {
      super();
      __publicField(this, "P", P);
      __publicField(this, "gio", gio2);
      __publicField(this, "at");
      /* -1: danh sách phần */
      __publicField(this, "phan", null);
      __publicField(this, "luot", 0);
      /* mỗi lần mở một phần là một lượt mới */
      __publicField(this, "B");
      __publicField(this, "dongHo");
      /* phần Nói đã có đồng hồ từng câu: không thêm đồng hồ cả đề */
      __publicField(this, "started");
      __publicField(this, "left");
      __publicField(this, "clk", null);
      __publicField(this, "tam", { p: {} });
      __publicField(this, "DK");
      __publicField(this, "run", null);
      __publicField(this, "dangNop", false);
      __publicField(this, "noi", import_app29.A.loc.hash);
      __publicField(this, "hen");
      __publicField(this, "ghi", () => {
        clearTimeout(this.hen);
        if (!this.gio) return import_app29.A.store.save();
        if (this.tam.fin || !this.clk && !Object.keys(this.tam.p).length) return;
        try {
          sessionStorage.setItem(this.DK, JSON.stringify({ p: this.tam.p, clk: this.clk }));
        } catch (e) {
        }
      });
      __publicField(this, "batDau", () => {
        this.started = true;
        this.ve();
        scrollTo({ top: 0 });
        this.chayGio();
      });
      __publicField(this, "quayLai", () => {
        if (import_app29.A.loc.hash !== this.noi) return;
        const h = history.state;
        this.mo(h && h.mx === this.P.id && this.B[h.i] ? h.i : -1);
      });
      this.B = P.blocks;
      this.DK = "itts-exam-" + P.id;
      this.left = P.mins * 60;
      this.dongHo = gio2 && !this.B.every((b) => b.skill === "speaking");
      if (gio2)
        try {
          const D = JSON.parse(sessionStorage.getItem(this.DK) || "null");
          if (D && D.p) {
            this.tam = { p: D.p };
            this.clk = D.clk || null;
          }
        } catch (e) {
        }
      this.started = !this.dongHo || !!this.clk;
      const h = this.started ? history.state : null;
      this.at = import_app29.A.PV ? import_app29.A.PV.mix != null && this.B[import_app29.A.PV.mix] ? import_app29.A.PV.mix : -1 : h && h.mx === P.id && this.B[h.i] ? h.i : -1;
      this.moPhan();
    }
    tui() {
      const s = import_app29.A.store.get();
      return s.mix = s.mix || {};
    }
    bai() {
      return this.gio ? this.tam : this.tui()[this.P.id] || { p: {} };
    }
    st(i) {
      return this.bai().p[i];
    }
    xong(i) {
      return !!(this.st(i) || {}).done;
    }
    hetPhan() {
      return this.B.every((b, i) => this.xong(i));
    }
    tenKyNang(i) {
      return import_app29.A.skMeta(this.B[i].skill).name;
    }
    /* "phần 2: Đọc email", bỏ "(Part 3)" cho nút gọn */
    nhan(i) {
      const so2 = import_app29.A.uiTx("mixPartNo", { n: i + 1, tong: this.B.length }).split("/")[0];
      return `${so2.charAt(0).toLowerCase() + so2.slice(1)}: ${(this.B[i].title || this.tenKyNang(i)).replace(/\s*\([^)]*\)$/, "")}`;
    }
    /* Phần Viết để trống, phần Nói chưa bấm nói câu nào: xong nhưng ghi Bỏ qua */
    boQua(i) {
      const B = this.B[i], d = this.st(i) || {};
      if (B.qs) return !this.diem(i) && !Object.keys(d.picks || {}).length;
      return !(B.stages ? d.said : (d.text || "").trim());
    }
    /* Đúng / tổng số ý máy chấm được của một phần (null: phần tự chấm) */
    diem(i) {
      const B = this.B[i];
      const s = B.qs ? import_app29.A.setPts(B.qs, (this.st(i) || {}).picks) : null;
      return s && s.n ? s : null;
    }
    tong() {
      return this.B.reduce(
        (t9, b, i) => {
          const s = this.diem(i);
          return s ? { r: t9.r + s.r, n: t9.n + s.n } : t9;
        },
        { r: 0, n: 0 }
      );
    }
    /* Phần chưa xong kế tiếp, hết thì -1 */
    ke() {
      const N = this.B.length;
      for (let k = 1; k <= N; k++) {
        const i = (Math.max(this.at, -1) + k + N) % N;
        if (!this.xong(i)) return i;
      }
      return -1;
    }
    /* Đang làm dở (có bấm giờ thì chỉ tính bài trong tab) */
    dangDo() {
      return this.gio ? Object.values(this.tam.p).some(daVao) : import_app29.A.mixState(this.P).on;
    }
    /* ---------- Đồng hồ cả đề ---------- */
    chayGio() {
      if (!this.dongHo || !this.started || this.tam.fin) return;
      if (this.run) this.run();
      this.run = null;
      if (!this.clk) this.clk = import_app29.A.clk.make(this.left);
      else if (import_app29.A.clk.resume(this.clk)) import_app29.A.clk.warn(this.DK);
      this.left = import_app29.A.clk.secs(this.clk);
      this.ghi();
      if (this.left <= 0) return this.hetGio();
      this.nhip();
      this.run = import_app29.A.clk.run(this.clk, {
        save: () => this.ghi(),
        end: () => {
          this.left = 0;
          this.hetGio();
        },
        flag: () => import_app29.A.clk.warn(this.DK),
        tick: (L) => {
          this.left = L;
          this.nhip();
        }
      });
    }
    /* Hết giờ: phần nào chưa xong thì nộp như đang có */
    hetGio() {
      this.dangNop = true;
      this.B.forEach((b, i) => {
        if (this.xong(i)) return;
        (i === this.at && this.phan ? this.phan : new MayDe(import_app29.A.mixPart(this.P, i), false, this.chuCua(i))).nopLuon();
      });
      this.dangNop = false;
      dongHoiNop();
      import_app29.A.toast("Hết giờ, bài đã được nộp.");
      this.ketThuc();
    }
    /* Hộp thoại vừa đóng còn một mục đệm trên lịch sử (dialog.js): đợi gỡ xong mới đổi trang */
    sauHop(lam, lan = 0) {
      setTimeout(() => {
        if (lan < 25 && history.state && history.state.ov) this.sauHop(lam, lan + 1);
        else lam();
      }, 40);
    }
    /* Xong đề có bấm giờ: chép bài vào hồ sơ, mở màn kết quả. Đang ở một phần thì lùi về mục đầu của đề trước, để nút Quay lại không rơi vào phần cũ */
    chepVaoHoSo() {
      if (this.run) this.run();
      this.run = null;
      this.tui()[this.P.id] = { p: this.tam.p, fin: 1 };
      sessionStorage.removeItem(this.DK);
      import_app29.A.store.save();
      const den = import_app29.A.url.exam(this.P.id, true), thay2 = () => {
        history.replaceState(null, "");
        import_app29.A.loc.replace(den);
      };
      this.sauHop(() => {
        if (!this.goc) return;
        const h = history.state;
        if (!(h && h.mx === this.P.id)) return thay2();
        removeEventListener("popstate", this.quayLai);
        addEventListener("popstate", () => setTimeout(thay2, 0), { once: true });
        history.back();
      });
    }
    ketThuc() {
      const D = this.bai(), P = this.P;
      if (D.fin || !this.hetPhan()) return;
      D.fin = 1;
      const { r, n } = this.tong(), soCau4 = this.B.reduce((t9, b) => t9 + (b.qs || []).length, 0), soLam = this.B.reduce((t9, b, i) => t9 + Object.keys((this.st(i) || {}).picks || {}).length, 0), trang2 = this.gio && !soLam && !this.B.some((b, i) => !b.qs && !this.boQua(i));
      import_app29.A.store.addTest({
        id: P.id,
        title: P.title + (this.gio ? " (có bấm giờ)" : ""),
        skill: "mixed",
        ...trang2 ? { trang: 1 } : n ? { score10: Math.round(r / n * 20) / 2, r, n } : {},
        ...this.gio && !trang2 && soLam * 2 < soCau4 ? { phan: 1 } : {},
        ...this.gio ? { flags: import_app29.A.clk.sum([this.clk]) } : {}
      });
      if (this.gio) this.chepVaoHoSo();
    }
    chuCua(i) {
      return {
        doc: () => this.st(i),
        luu: (d) => {
          if (!daVao(d) && !this.st(i)) return;
          const T2 = this.gio ? { [this.P.id]: this.tam } : this.tui(), D = T2[this.P.id] = T2[this.P.id] || { p: {} };
          const doi = !!(D.p[i] || {}).done !== !!d.done;
          D.p[i] = d;
          if (doi) this.nhip("go");
          if (!d.done) D.fin = 0;
          clearTimeout(this.hen);
          this.hen = setTimeout(this.ghi, 400);
        },
        xong: () => {
          this.ghi();
          if (this.dangNop) return;
          if (this.gio && !this.hetPhan()) return this.sauHop(() => this.goc && this.at === i && this.toi(this.ke()));
          this.ketThuc();
        },
        hoiLai: (lam) => {
          this.hoi("mixRedoPartAsk", "mixRedoPartText", "mixRedoPart").then((y2) => {
            if (y2 && this.goc && this.at === i) lam();
          });
        }
      };
    }
    hoi(ten, chu23, nut) {
      const t9 = (k) => import_app29.A.esc(import_app29.A.uiTx(k));
      return import_app29.A.dialog({ title: t9(ten), html: `<p class="muted">${t9(chu23)}</p>`, ok: t9(nut), cancel: "Hủy", cls: "dlg-sm" });
    }
    moPhan() {
      this.phan = this.at < 0 ? null : new MayDe(import_app29.A.mixPart(this.P, this.at), !this.gio, this.chuCua(this.at));
      this.luot++;
    }
    mo(i) {
      if (this.phan) {
        this.phan.go();
        this.ghi();
      }
      this.at = i;
      this.moPhan();
      this.ve();
      if (this.goc) scrollTo({ top: 0 });
    }
    toi(i) {
      if (this.gio && i >= 0 && this.xong(i)) return void import_app29.A.toast(import_app29.A.uiTx("mixGioPhan"));
      if (import_app29.A.PV) return this.mo(i);
      const h = history.state, trong = !!(h && h.mx === this.P.id);
      if (i < 0) {
        if (trong) history.back();
        else this.mo(-1);
        return;
      }
      history[trong ? "replaceState" : "pushState"]({ mx: this.P.id, i }, "");
      this.mo(i);
    }
    lamLaiHet() {
      import_app29.A.chonGio(this.P.id, {
        lai: () => {
          delete this.tui()[this.P.id];
          this.ghi();
          this.mo(-1);
        }
      });
    }
    vao() {
      addEventListener("popstate", this.quayLai);
      addEventListener("pagehide", this.ghi);
      this.chayGio();
    }
    ra() {
      removeEventListener("popstate", this.quayLai);
      removeEventListener("pagehide", this.ghi);
      if (this.run) this.run();
      this.run = null;
      if (this.phan) this.phan.go();
      this.ghi();
    }
  };

  // man/luyen-tap/TongHop.tsx
  var import_react22 = __toESM(require_react());
  var import_app30 = __toESM(require_app());
  var import_chung29 = __toESM(require_chung());
  var import_html17 = __toESM(require_html());
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  var t5 = import_app30.A.uiTx;
  function Thanh({ H: H2 }) {
    useNhip(H2, "go");
    const { P, B, at } = H2, day = (0, import_react22.useRef)(null);
    (0, import_react22.useLayoutEffect)(() => {
      const n = day.current, on = n && n.querySelector(".mk-step.on");
      if (on) n.scrollLeft = on.offsetLeft - n.offsetLeft - 40;
    }, [at]);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("header", { className: "exam-bar mx-bar max-900:flex-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "row", style: { gap: 12 }, children: [
        at < 0 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "ib", href: import_app30.A.url.kho(import_app30.A.examOf(P)), "aria-label": "Thoát bài luyện", "data-guard": H2.dongHo && H2.started ? t5("cgThoat") : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: "back" }) }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "ib", "data-mix": -1, "aria-label": t5("mixBack"), title: t5("mixBack"), onClick: () => H2.toi(-1), children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: "back" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "eyebrow", children: [P.kn ? t5("ltMini") : import_app30.A.mixMeta.name, import_app30.A.examOf(P), import_app30.A.deGoc(P) ? t5("ltTrich", { de: import_app30.A.deGoc(P).title }) : ""].filter(Boolean).join(" · ") }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: P.title })
        ] })
      ] }),
      H2.started && !(at < 0 && !Object.keys(H2.bai().p).length) ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("nav", { className: "mk-steps flex items-center gap-1.5 flex-wrap ml-auto mr-3 max-860:order-3 max-860:w-full max-860:m-0 max-480:[&:has(>.mk-step:nth-of-type(5))]:gap-1 max-480:[&:has(>.mk-step:nth-of-type(5))]:flex-nowrap max-480:[&:has(>.mk-step:nth-of-type(5))]:overflow-x-auto max-480:[&:has(>.mk-step:nth-of-type(5))]:[scrollbar-width:none] max-480:[&:has(>.mk-step:nth-of-type(5))]:min-w-0", "aria-label": "Các phần của đề", ref: day, children: B.map((b, i) => {
        const xong = H2.xong(i) && !H2.boQua(i);
        return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
          "button",
          {
            className: "mk-step" + (i === at ? " on" : xong ? " done" : ""),
            "data-mix": i,
            "aria-current": i === at ? "step" : void 0,
            "aria-label": H2.nhan(i),
            onClick: () => H2.toi(i),
            children: [
              xong ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: "check", s: 13 }) : null,
              `${xong ? " " : ""}${i + 1} ${H2.tenKyNang(i)}`
            ]
          },
          i
        );
      }) }) : null,
      H2.dongHo && H2.started ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(GioLam, { M: H2, con: () => H2.left, thap: 60, tong: P.mins * 60, chu: (0, import_app30.chu)("mkConLai1", "còn lại") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
        import_html17.Html,
        {
          h: import_app30.A.reportBtn(
            { where: P.title + (at < 0 ? "" : " · " + H2.nhan(at)), ...import_app30.A.duongDe(at < 0 ? P : import_app30.A.mixPart(P, at)) },
            "bar"
          )
        }
      )
    ] });
  }
  function DanhSachPhan({ H: H2 }) {
    const { P, B } = H2, EX = import_app30.A.examOf(P), het = H2.hetPhan() && !H2.gio, ke = H2.ke(), { r, n } = H2.tong(), tl = (i) => {
      const s = H2.diem(i);
      return s && s.n ? s.r / s.n : 1;
    }, yeu = B.reduce((w, b, i) => tl(i) < 0.7 && (w < 0 || tl(i) < tl(w)) ? i : w, -1), mua = !import_app30.A.examOn(EX), tuCham2 = B.some((b) => !b.qs || b.skill === "writing"), bo = B.filter((b, i) => H2.xong(i) && H2.boQua(i)).length, cu = het ? null : import_app30.A.store.get().tests.find((x) => x.id === P.id && x.score10 != null);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "exam", style: cot(760), children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "stack", children: [
      het ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "card pad score rl-score mx-res [&>div:first-child]:flex-none", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Be, { mood: !n || r / n >= 0.7 ? "happy" : r / n >= 0.5 ? "think" : "sad", s: 72 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "eyebrow", children: t5("mixAll") }),
          n ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "big", children: [
              r,
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/" + n })
            ] }),
            tuCham2 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "muted", children: t5("mixResult", { dung: r, tong: n }) }) : null,
            bo ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "mx-0 mt-2 mb-0", children: t5("mixSkipped", { n: bo }) }) : null,
            yeu >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "mx-0 mt-2 mb-0", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: t5("mixWeak", { phan: H2.nhan(yeu) }) }) }) : null
          ] }) : null
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "card pad stack mx-home", children: [
        het ? null : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
            H2.dongHo ? null : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("span", { className: "tag t-gray", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: "clock", s: 13 }),
              " " + t5("mixAbout", { phut: P.mins })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_html17.Html, { h: import_app30.A.diffTag(P.level) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { children: P.title }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "muted", children: P.desc }),
          cu ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "mx-0 mt-2 mb-0", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: t5("mixLast", { diem: cu.score10.toFixed(1) }) }) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "mx-list flex flex-col gap-2", children: B.map((b, i) => {
          const m = import_app30.A.skMeta(b.skill), s = H2.diem(i);
          const nhan = H2.gio && H2.xong(i) ? ["t-gray", t5("mixSelf")] : H2.xong(i) ? s ? [s.r / s.n < 0.7 ? "t-amb" : "t-grn", t5("mixOkOf", { dung: s.r, tong: s.n })] : ["t-gray", t5(H2.boQua(i) ? "mixSkip" : "mixSelf")] : daVao(H2.st(i)) ? ["t-amb", t5("mixDoing")] : null;
          return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("button", { className: "mx-row", "data-mix": i, onClick: () => H2.toi(i), children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: m.icon, s: 18 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("span", { className: "flex-1 min-w-0 flex flex-col gap-0.5 max-480:flex-[1_1_calc(100%_-_48px)] [&_small]:text-13 [&_small]:text-mute", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: b.title || m.name }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("small", { children: `${m.name} · ${b.qs ? import_app30.A.soYDe(b.qs) + " câu" : b.stages ? b.stages.length + " câu nói" : "Từ " + b.min + " từ"}` })
            ] }),
            nhan ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "tag " + nhan[0], children: nhan[1] }) : null
          ] }, i);
        }) }),
        het ? null : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { className: "muted flex gap-2 text-14 m-0 [&_svg]:flex-none [&_svg]:mt-0.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_chung29.Icon, { ve: "info", s: 15 }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: H2.gio ? t5("mixNoteGio") : t5("mixNote") + (tuCham2 ? " " + t5(B.every((b) => b.skill === "writing") ? "mixNoteViet" : B.every((b) => b.skill === "speaking") ? "mixNoteNoi" : "mixNoteOwn") : "") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "row mx-acts gap-2.5 flex-wrap justify-end", children: het ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
          import_app30.A.wbook && !(import_app30.A.auth && import_app30.A.auth.guest) ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_html17.Html, { h: import_app30.A.wbook.link("p", P.id) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "btn b-o", "data-mixall": "", onClick: () => H2.lamLaiHet(), children: t5("mixRedoAll") }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "btn " + (mua || import_app30.A.wbook && import_app30.A.wbook.count("p", P.id) ? "b-o" : "b-r"), href: import_app30.A.url.kho(import_app30.A.examOf(P)), children: t5("mixOther") }),
          mua ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "btn b-r", "data-testbuy": EX, children: (t5("testLockB") || "Xem khóa {ky}").replace("{ky}", EX) }) : null
        ] }) : ke < 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "btn b-r", "data-mix": ke, onClick: () => H2.toi(ke), children: t5(H2.dangDo() ? "mixGoPart" : "mixStart", { phan: H2.nhan(ke) }) + " ›" }) })
      ] })
    ] }) });
  }
  function ChanPhan({ H: H2 }) {
    const k = H2.ke();
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "mk-foot flex gap-2.5 items-center justify-end flex-wrap px-0 py-1.5 mx-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: H2.phan.lamLai, children: t5("mixRedoPart") }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "btn b-r", "data-mix": k, onClick: () => H2.toi(k), children: k < 0 ? t5("mixEnd") : t5("mixNext", { phan: H2.nhan(k) }) + " ›" })
    ] });
  }
  function TongHop({ H: H2 }) {
    const khung = useMay(H2), { at, phan: phan2, B, P } = H2, b = B[at];
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { ref: khung.ref, className: phan2 ? "mx-run" : "lesson", children: phan2 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
      MotDe,
      {
        M: phan2,
        phan: {
          tren: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Thanh, { H: H2 }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "mx-h", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { children: `${t5("mixPartNo", { n: at + 1, tong: B.length })} · ${b.title || H2.tenKyNang(at)}` }),
              b.note ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "muted", children: b.note }) : null
            ] })
          ] }),
          ketQua: (diem6, noi2) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "card pad score rl-score", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "eyebrow", children: H2.tenKyNang(at) }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "big", children: [
              diem6.split("/")[0],
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/" + diem6.split("/")[1] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_html17.Html, { h: noi2 })
          ] }) }),
          chan: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ChanPhan, { H: H2 })
        }
      },
      H2.luot
    ) : /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Thanh, { H: H2 }),
      H2.started ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(DanhSachPhan, { H: H2 }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ChoBatDau, { T: P, nhan: import_app30.A.skMeta(P.kn || P.skill), phu: `${t5("mixParts", { n: B.length })} · ${t5("tcMins", { phut: P.mins })}`, batDau: H2.batDau })
    ] }) });
  }

  // man/luyen-tap/TuDangNho.tsx
  var import_app31 = __toESM(require_app());
  var import_chung30 = __toESM(require_chung());
  var import_man21 = __toESM(require_man());
  var import_jsx_runtime29 = __toESM(require_jsx_runtime());
  function TuDangNho({ T: T2 }) {
    const ve3 = (0, import_man21.useDuLieu)(), V = T2.passage && T2.passage.vocab;
    if (!V) return null;
    const S = import_app31.A.store.get(), so2 = S.pvocab = S.pvocab || {};
    const doi = (w, nghia) => {
      if (so2[w]) delete so2[w];
      else {
        so2[w] = [nghia, T2.title];
        import_app31.A.toast('Đã lưu "' + w + '" vào sổ tay');
      }
      import_app31.A.store.save();
      ve3();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "card pad stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { children: "Từ vựng đáng nhớ trong bài" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "flex flex-wrap gap-2", children: V.map(([w, nghia]) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: "pv" + (so2[w] ? " on" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { className: "pv-say", "data-pvsay": w, "aria-label": "Nghe " + w, onClick: () => import_app31.A.tts.play(w), children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_chung30.Icon, { ve: "headphones", s: 14 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { children: w }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: nghia }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
          "button",
          {
            className: "pv-add",
            "data-pvadd": w,
            "aria-pressed": !!so2[w],
            "aria-label": `${so2[w] ? "Đã lưu" : "Lưu vào sổ tay"}: ${w}`,
            onClick: () => doi(w, nghia),
            children: so2[w] ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_chung30.Icon, { ve: "check", s: 14 }, "1") : "＋"
          }
        )
      ] }, w)) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { className: "muted", children: "Từ đã lưu nằm trong Sổ tay của tôi." })
    ] });
  }

  // man/luyen-tap/MotDe.tsx
  var import_jsx_runtime30 = __toESM(require_jsx_runtime());
  function DaNopTuCham({ M }) {
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "card pad score rl-score", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h3", { children: import_app32.A.uiTx("ltVietXong") }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", children: import_app32.A.uiTx("ltVietSo") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "chips", style: { marginLeft: "auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Làm lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "btn b-r", href: import_app32.A.url.kho(import_app32.A.examOf(M.T)), children: "Đề khác" })
      ] })
    ] });
  }
  function Diem({ M }) {
    const { T: T2, picks, pm } = M, Q2 = T2.qs, { r, n, u } = M.diem(), v35 = import_app32.A.isV35(T2), trong = Q2.reduce((t9, q, i) => t9 + (u === "ý" && import_app32.A.qIsT(q) ? import_app32.A.qt.raw(q, null).n - import_app32.A.qt.filled(q, picks[i]) : M.daLam(q, i) ? 0 : 1), 0), s10 = Math.round(r / (n || 1) * 20) / 2, g = {};
    Q2.forEach((q, i) => {
      if (M.laDung(q, i) || !M.daLam(q, i)) return;
      const t9 = import_app32.A.qtype(T2, q);
      g[t9] = (g[t9] || 0) + 1;
    });
    const wk = Object.keys(g).sort((x, y2) => g[y2] - g[x])[0], muc = import_app32.A.vstepLevel(s10);
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.clk.note(import_app32.A.clk.sum([M.clk])) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "card pad score rl-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "eyebrow", children: "Kết quả" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "big", children: [
            import_app32.A.num1(s10),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/10" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", children: `Đúng ${r}/${n} ${u}` + (v35 && n >= 10 ? ` · ${/^Chưa/.test(muc) ? muc.replace(/^C/, "c") : "ước tính " + muc} (đề rút gọn chỉ mang tính tham khảo)` : " (đề rút gọn, điểm quy về thang 10 chỉ để theo dõi tiến bộ)") }),
          v35 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.typeBreak(T2, picks) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.rl.say({ right: r, total: n, u, skip: trong, weak: v35 && wk && g[wk] > 1 && import_app32.A.QTYPES[wk] ? import_app32.A.QTYPES[wk].name : "" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "chips", style: { marginLeft: "auto" }, children: [
          import_app32.A.wbook ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.wbook.link("p", T2.id) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Làm lại" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "btn b-r", href: import_app32.A.url.kho(import_app32.A.examOf(T2)), children: "Đề khác" })
        ] })
      ] }),
      pm ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.tm.practice(T2, M.tmr, picks, M.left) })
    ] });
  }
  function KetQua3({ M, phan: phan2 }) {
    if (!M.done) return null;
    if (!M.diem().n) return phan2 ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DaNopTuCham, { M });
    if (!phan2) return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Diem, { M });
    const { r, n, u } = M.diem(), trong = M.T.qs.reduce((t9, q, i) => t9 + (u === "ý" && import_app32.A.qIsT(q) ? import_app32.A.qt.raw(q, null).n - import_app32.A.qt.filled(q, M.picks[i]) : M.daLam(q, i) ? 0 : 1), 0);
    return phan2.ketQua(`${r}/${n}`, import_app32.A.rl.say({ right: r, total: n, u, skip: trong }));
  }
  var chuNop = (M) => M.chu ? import_app32.A.uiTx("mixPartDone") : M.pm ? "Xem kết quả" : "Nộp bài";
  var NutNop = ({ M }) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-r", "data-act": "submit", onClick: () => M.hoiNop(), children: chuNop(M) });
  function DeCauHoi({ M, phan: phan2 }) {
    const { T: T2, pm, done } = M, Q2 = T2.qs, P = T2.skill === "reading" ? T2.passage : void 0;
    const nghe2 = T2.skill === "listening" && Q2.some((q) => q.audio);
    if (P && !done) import_app32.A.rl.start(M.K, "p");
    const dau2 = P ? Q2.map((q, i) => done || pm && M.chk[i] ? { n: i, on: import_app32.A.rl.on(M.K, i), para: -1, ...import_app32.A.qEvidence(T2, q) } : null).filter((x) => x && x.text) : [];
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      KhungDe,
      {
        ben: phan2 ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Ben, { M }),
        goc: khungDoc(M.K),
        kieu: nghe2 ? "nghe" : void 0,
        tren: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(KetQua3, { M, phan: phan2 }),
        thanh: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ThanhSoCau, { M, dau: dauBai(M) }),
        tab: P ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.rl.tabs(M.K, M.soLam(), Q2.length) }) : void 0,
        trai: P ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "kd-trai kd-bai dinh-tren rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          import_html18.Html,
          {
            h: import_app32.A.rl.passage({
              key: M.K,
              title: P.title,
              paras: P.text,
              html: import_app32.A.rl.html(
                import_app32.A.rl.asked(
                  P.text,
                  Q2.map((q) => q.p || "")
                ),
                dau2
              )
            })
          }
        ) }) : nghe2 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(BangNgheLuyen, { M }) : void 0,
        duoi: done ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
          P ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(TuDangNho, { T: T2 }) : null,
          phan2 ? phan2.chan : null
        ] }) : null,
        chan: done ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChanDe, { chu: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DaLam, { M }), children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(NutNop, { M }) }),
        children: Q2.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(CauDe, { M, q, i }, i))
      }
    );
  }
  function Ben({ M }) {
    const { T: T2, pm, done } = M, ky = import_app32.A.examOf(T2), mo2 = (x) => import_app32.A.guestCan("p", x.id) || import_app32.A.testDone("p", x.id), ca = import_app32.A.PRACTICE.filter((x) => import_app32.A.examOf(x) === ky && x.skill !== "mixed" && !x._ol === !T2._ol), ds = ca.filter((x) => x.skill === T2.skill), toi = (x) => import_app32.A.url.exam(x.id, pm), kn = (ky === "APTIS" ? ["core"] : []).concat(Object.keys(import_app32.A.skillMeta)).flatMap((k) => {
      const L = ca.filter((x2) => x2.skill === k), x = L.find((y2) => mo2(y2) && !import_app32.A.testDone("p", y2.id)) || L.find(mo2) || L[0];
      return x ? [{ k, href: k === T2.skill ? toi(T2) : toi(x) }] : [];
    });
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      CotLuyen,
      {
        ky,
        k: T2.skill,
        kn,
        nay: T2.id,
        chan: !done && !pm ? import_app32.A.uiTx("cgThoat") : void 0,
        ds: import_app32.A.guestTrim(ds, mo2).show.map((x) => {
          const b = diemCao(x.id);
          return {
            id: x.id,
            ten: x.title,
            phu: import_app32.A.testBest(b) || `${x.qs ? import_app32.A.soYDe(x.qs) + " câu · " : ""}${x.mins} phút`,
            href: toi(x),
            xong: import_app32.A.testDone("p", x.id),
            khoa: !mo2(x)
          };
        })
      }
    );
  }
  var dauBai = (M) => ({ k: M.T.skill, nhan: import_app32.A.skMeta(M.T.skill).name, ten: M.T.title, phu: M.T.qs ? import_app32.A.soYDe(M.T.qs) + " câu" : void 0 });
  function DaLam({ M }) {
    useNhip(M, "go");
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_jsx_runtime30.Fragment, { children: `${(0, import_app32.chu)("mkLam", "Đã làm")} ${M.soLam()}/${M.T.qs.length} câu` });
  }
  function BangNgheLuyen({ M }) {
    const Q2 = M.T.qs, ds = Q2.flatMap((q, i) => {
      if (!q.audio) return [];
      const g = M.chungNghe(q);
      if (g[0] !== i) return [];
      return [
        {
          g: i,
          ten: g.length > 1 ? import_app32.A.uiTx("auShared", { tu: i + 1, den: g[g.length - 1] + 1 }) : `Đoạn ${i + 1}`,
          nhan: `Nghe đoạn ${i + 1}`,
          cau: g
        }
      ];
    }), d = M.dangNghe == null ? null : M.chungNghe(Q2[M.dangNghe])[0];
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      BangNghe,
      {
        ds,
        dang: d,
        xem: (g) => ({
          khoa: false,
          chu: `Bấm để nghe${import_app32.A.qIsT(Q2[+g]) || M.pm || M.done ? "" : import_app32.A.examOf(M.T) === "APTIS" ? ", đi thi được nghe hai lần" : ", đi thi chỉ được nghe một lần"}.`
        }),
        bam: (g) => M.phat(M.dangNghe != null && d === +g ? M.dangNghe : +g),
        them: import_app32.A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.tts.speedBtn() }) : null
      }
    );
  }
  function DeViet({ M, phan: phan2 }) {
    const { T: T2, pm, done } = M, n = import_app32.A.words(M.text), K = M.K;
    if (!done) import_app32.A.rl.start(K, M.text ? "q" : "p");
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      KhungDe,
      {
        ben: phan2 ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Ben, { M }),
        goc: khungDoc(K),
        kieu: "tu-do",
        tren: done && !pm && !phan2 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.tm.practice(T2, M.tmr, M.picks, M.left, M.text) }) : void 0,
        tab: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.rl.tabs(K, 0, 0, (0, import_app32.chu)("mkDeBai", "Đề bài"), (0, import_app32.chu)("mkBaiViet", "Bài viết")) }),
        trai: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "kd-trai kd-de rl-col-p", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "de", children: T2.prompt }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { className: "text-15 font-semibold", children: "Tiêu chí tự chấm" }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "checks", children: T2.checks.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("button", { className: "ck", "data-ck": i, "aria-pressed": !!M.checks[i], onClick: () => M.tuCham(i), children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Icon, { ve: M.checks[i] ? "check" : "circle", s: 16 }),
              " " + c
            ] }, i)) })
          ] }),
          done || pm && !phan2 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(BaiMau, { chu: T2.sample, children: done && !phan2 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Viết lại" }) : null }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "m-0 text-14 text-mute", children: phan2 ? import_app32.A.uiTx("mixSample") : import_app32.A.uiTx("cgMau") })
        ] }),
        duoi: done && phan2 ? phan2.chan : null,
        chan: done ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChanDe, { children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-r", "data-act": "submit", onClick: () => M.hoiNop(), children: M.nhacNgan && M.ngan() ? import_app32.A.uiTx("mixShort", { n, min: T2.min }) : phan2 ? chuNop(M) : "Nộp bài" }) }),
        children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(OViet, { n, min: T2.min, id: "wc", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("label", { htmlFor: "essay", className: "vh", children: "Bài viết" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("textarea", { id: "essay", className: "write", placeholder: "Bắt đầu viết…", disabled: done, value: M.text, onChange: (e) => M.viet(e.target.value) })
        ] })
      }
    );
  }
  function DeNoiXong({ M, phan: phan2 }) {
    const S = M.T.stages, bo = !!phan2 && !M.said, co = S.map((s, i) => !!s.sample || M.baiSoan(i) || import_app32.A.ghi.has(M.gk(i)));
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "exam", style: cot(720), children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "card end", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Be, { mood: bo ? "think" : "happy", s: 72 }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h3", { children: bo ? import_app32.A.uiTx("spkSkip") : "Hoàn thành phần Nói!" }),
      S.some((s) => s.sample) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", children: import_app32.A.uiTx("spkDone") }) : null,
      co.some(Boolean) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "grid gap-2 w-full text-left", children: S.map(
        (s, i) => co[i] ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(XemThem, { ten: `${i + 1}. ${s.q}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.ghi.html(M.gk(i)) }),
          s.sample ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "transcript", children: s.sample }) : null,
          M.pm ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.sn.html(M.soan(i, { done: true, open: true })) }) : null
        ] }, i) : null
      ) }) : null,
      phan2 ? phan2.chan : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "chips", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Làm lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "btn b-r", href: import_app32.A.url.kho(import_app32.A.examOf(M.T)), children: "Đề khác" })
      ] })
    ] }) });
  }
  function DeNoiLam({ M, phan: phan2 }) {
    const S = M.T.stages, s = S[M.stage], o2 = M.soanNay();
    if (!s) return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DeNoiXong, { M, phan: phan2 });
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      KhungDe,
      {
        ben: phan2 ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Ben, { M }),
        goc: {},
        kieu: "tu-do",
        trai: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(DeNoi, { s, nhan: s.part, phu: [s.prep ? "Chuẩn bị " + import_app32.A.fmt(s.prep) : "Trả lời ngay", "Nói " + import_app32.A.fmt(s.lim)], children: [
          o2 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.sn.html(o2) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(CauMau, { chu: s.sample })
        ] }, "d" + M.stage),
        chan: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "kd-chan mk-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("button", { className: "btn b-q kd-lui", "data-act": "sprev", disabled: M.stage === 0, onClick: () => M.sangCau(-1), children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Icon, { ve: "back", s: 17 }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "Câu trước" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "muted mid", children: `Câu ${M.stage + 1}/${S.length}` }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-r", "data-act": "snext", onClick: () => M.sangCau(1), children: M.stage === S.length - 1 ? "Hoàn thành" : "Câu tiếp ›" })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ThanhNoi, { M, sp: () => M.sp, chuanBi: () => M.T.stages[M.stage] ? M.chuanBi() : 0, lim: s.lim, children: M.sp && M.sp.phase === "end" ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.ghi.html(M.gk(M.stage)) }) : null }, "n" + M.stage)
      }
    );
  }
  function Thanh2({ M }) {
    const { T: T2, pm, done } = M;
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      ThanhDe,
      {
        ve: import_app32.A.url.kho(import_app32.A.examOf(T2)),
        nhan: "Thoát bài luyện",
        chan: !done && !pm ? import_app32.A.uiTx("cgThoat") : void 0,
        tren: [import_app32.A.skMeta(T2.skill).name, import_app32.A.examOf(T2), done && import_app32.A.deGoc(T2) ? import_app32.A.uiTx("ltTrich", { de: import_app32.A.deGoc(T2).title }) : ""].filter(Boolean).join(" · "),
        ten: T2.title,
        baoLoi: { where: T2.title, ...import_app32.A.duongDe(T2), ask: !!T2.qs },
        children: done ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "tag t-grn", children: "Đã nộp bài" }) : pm ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "tag mode-l", children: "Không bấm giờ" }) : T2.skill === "speaking" ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "tag t-red", children: `${M.stage + 1}/${T2.stages.length}` }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(GioLam, { M, con: () => M.left, thap: 60, tong: T2.mins * 60, chu: (0, import_app32.chu)("mkConLai1", "còn lại") })
      }
    );
  }
  function ChoBatDau({ T: T2, nhan: m, phu, batDau }) {
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "exam", style: cot(760), children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "card pad stack mk-intro items-start clk-intro", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_chung31.Be, { mood: "happy", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "tag " + m.tag, children: m.name }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { children: T2.title }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", children: phu }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("ul", { className: "mk-ul", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("li", { children: "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu. Khi hết giờ, bài sẽ tự nộp." }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("li", { children: "Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ trong tab này nhưng đồng hồ vẫn chạy." }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("li", { children: "Nếu chưa muốn làm, bạn bấm Hủy để quay lại. Bài này sẽ không được tính." }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(import_html18.Html, { h: import_app32.A.clk.RULE })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "row clk-acts justify-start gap-2.5 flex-wrap max-760:sticky max-760:bottom-0 max-760:z-2 max-760:w-full max-760:bg-card max-760:-mx-1 max-760:my-0 max-760:px-1 max-760:pt-2.5 max-760:pb-[calc(10px_+_env(safe-area-inset-bottom))]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "btn b-o", href: import_app32.A.url.kho(import_app32.A.examOf(T2)), "data-noguard": "", children: "Hủy" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-r", "data-act": "begin", onClick: batDau, children: "Bắt đầu" })
      ] })
    ] }) });
  }
  function LamBai4({ M, phan: phan2 }) {
    return M.T.qs ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DeCauHoi, { M, phan: phan2 }) : M.T.skill === "writing" ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DeViet, { M, phan: phan2 }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DeNoiLam, { M, phan: phan2 });
  }
  function MotDe({ M, phan: phan2 }) {
    const khung = useMay(M);
    (0, import_react23.useLayoutEffect)(() => import_app32.A.sn.after(khung.ref.current));
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "lesson", ...khung, children: M.started ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      phan2 ? phan2.tren : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Thanh2, { M }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(LamBai4, { M, phan: phan2 }, M.lan)
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChoBatDau, { T: M.T, nhan: import_app32.A.skMeta(M.T.skill), phu: `${M.T.qs ? import_app32.A.soYDe(M.T.qs) + " câu" : "Viết tối thiểu " + M.T.min + " từ"} · ${M.T.mins} phút`, batDau: M.batDau }) });
  }
  (0, import_man22.dangKy)("exam", (ma2, cach) => {
    const id = ma2 || "", T2 = import_app32.A.PRACTICE.find((x) => x.id === id);
    if (T2 && import_app32.A.examOff(import_app32.A.examOf(T2))) return null;
    if (!import_app32.A.guestCan("p", id) && !import_app32.A.testDone("p", id))
      return () => import_app32.A.views.testWall("Luyện tập", "p", id);
    if (!T2) return null;
    const cu = cach === "xem" ? import_app32.A.lastResult(id) : null;
    const goc = T2._t ? "#/soan/thi-thu/" + import_app32.A.duongDe(T2).path[0] : "";
    if (T2.skill === "mixed") {
      const H2 = new MayTongHop(T2, cach === "gio" && !!T2._ol && !import_app32.A.PV && (import_app32.A.dangGio(T2) || !import_app32.A.mixState(T2).on));
      return { title: T2.title, full: true, edit: () => goc || "#/soan/luyen-tap/mixed/" + import_app32.A.PRACTICE.indexOf(T2) + (H2.at < 0 ? "" : "/" + H2.at), than: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(TongHop, { H: H2 }) };
    }
    const M = new MayDe(T2, cu ? !!cu.pm : !!cach && cach !== "gio", null, cu);
    return { title: T2.title, full: true, edit: () => goc || `#/soan/luyen-tap/${T2.skill}/${import_app32.A.PRACTICE.indexOf(T2)}`, than: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(MotDe, { M }) };
  });

  // man/luyen-tap/LuyenNhanh.tsx
  var import_app33 = __toESM(require_app());
  var import_chung32 = __toESM(require_chung());
  var import_html19 = __toESM(require_html());
  var import_man23 = __toESM(require_man());
  var import_jsx_runtime31 = __toESM(require_jsx_runtime());
  var GIAY = 300;
  var MayNhanh = class extends May {
    constructor(kind, bai, maBai, Q2) {
      super();
      __publicField(this, "kind", kind);
      __publicField(this, "bai", bai);
      __publicField(this, "maBai", maBai);
      __publicField(this, "Q");
      __publicField(this, "qi", 0);
      __publicField(this, "pick", null);
      /* đáp án đã chấm */
      __publicField(this, "sel", null);
      /* đang chọn, chưa chấm: chạm nhầm không mất câu */
      __publicField(this, "res", []);
      __publicField(this, "combo", 0);
      __publicField(this, "best", 0);
      __publicField(this, "fx", false);
      /* vừa chấm xong: bé, chấm tiến độ nảy nhẹ một lần */
      __publicField(this, "dangNghe", false);
      __publicField(this, "truot", false);
      /* bài đọc vừa mở ra: chạy hiệu ứng trượt */
      __publicField(this, "t0", performance.now());
      __publicField(this, "tEnd", 0);
      /* Bài đọc mở sẵn theo RULES.passageOpen. muon: học viên bấm Thu gọn, Xem bài đọc thì giữ cho các câu sau của lượt.
         Chấm xong thì luôn mở để thấy chỗ tô bằng chứng, Thu gọn lúc này chỉ áp cho câu đang xem (muonCau) */
      __publicField(this, "muon", null);
      __publicField(this, "muonCau", null);
      __publicField(this, "daMo", null);
      __publicField(this, "bamMo", false);
      __publicField(this, "ma", Date.now().toString(36));
      __publicField(this, "SK");
      __publicField(this, "nhipGio", null);
      __publicField(this, "tiep", false);
      __publicField(this, "con", () => Math.max(0, GIAY - Math.floor((performance.now() - this.t0) / 1e3)));
      __publicField(this, "dung", () => this.res.filter(Boolean).length);
      __publicField(this, "chon", (k) => {
        if (this.pick != null) return;
        this.sel = k;
        this.veCau();
      });
      __publicField(this, "kiemTra", () => {
        if (this.pick != null || this.sel == null || !this.goc) return;
        const c = this.cau, goc = this.goc, nut = () => goc.querySelector(`[data-pk="${this.pick}"]`), ok = this.sel === c.q.a;
        this.pick = this.sel;
        this.sel = null;
        import_app33.A.tts.stop();
        this.dangNghe = false;
        this.res[this.qi] = ok;
        import_app33.A.tieng(ok ? "ok" : "no");
        import_app33.A.recordQ(c.T, c.i, ok, this.pick);
        import_app33.A.store.markDay();
        if (import_app33.A.pace) import_app33.A.pace.after(import_app33.A.pace.answer(this.maNhip(), ok));
        const y0 = nut().getBoundingClientRect().top;
        this.combo = ok ? this.combo + 1 : 0;
        this.best = Math.max(this.best, this.combo);
        this.fx = true;
        this.luu();
        this.veCau();
        const n = nut();
        if (n) window.scrollBy(0, n.getBoundingClientRect().top - y0);
        if (this.qi + 1 >= this.Q.length) import_app33.A.weakNudge();
        const m = goc.querySelector("mark.ev"), pv = m && m.closest(".passage");
        if (pv) pv.scrollTo({ top: Math.max(0, m.offsetTop - pv.offsetTop - 40), behavior: "smooth" });
      });
      __publicField(this, "moBai", () => {
        const nay = !this.mo;
        if (this.pick != null) this.muonCau = nay;
        else this.muon = nay;
        this.bamMo = nay;
        this.veCau(true);
      });
      __publicField(this, "phat", () => {
        if (this.dangNghe) {
          import_app33.A.tts.stop();
          this.dangNghe = false;
        } else if (import_app33.A.tts.play(this.cau.q.audio, () => {
          this.dangNghe = false;
          this.ve();
        }))
          this.dangNghe = true;
        else import_app33.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
        this.veCau();
      });
      __publicField(this, "sau", () => {
        if (this.pick == null) return;
        this.im();
        this.qi++;
        this.pick = this.sel = this.muonCau = null;
        this.luu();
        if (this.xong) {
          const r = this.dung(), n = this.Q.length;
          this.tEnd = performance.now();
          if (this.daily) import_app33.A.luyenNhanh.ghiNgay(r, n);
          if (this.bai) {
            this.bai.res = { r, n, at: Date.now() };
            import_app33.A.store.save();
          }
        }
        this.veCau(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      __publicField(this, "lai", () => {
        this.im();
        this.ma = Date.now().toString(36);
        this.Q = import_app33.A.luyenNhanh.chon(this.kind, this.bai);
        this.qi = this.tEnd = this.combo = this.best = 0;
        this.pick = this.sel = this.muon = this.muonCau = null;
        this.daMo = null;
        this.res = [];
        this.t0 = performance.now();
        this.veCau(true);
        window.scrollTo({ top: 0 });
      });
      this.Q = Q2;
      this.SK = "itts-exam-nhanh-" + (maBai ? "hw" : kind);
      try {
        const v = JSON.parse(localStorage.getItem(this.SK) || "null");
        if (v && v.d === import_app33.A.today() && v.h === maBai && Array.isArray(v.ks) && Array.isArray(v.res) && v.qi < v.ks.length) {
          const L = v.ks.map((k) => import_app33.A.luyenNhanh.lai(k));
          if (L.every(Boolean)) {
            this.Q = L;
            this.qi = v.qi;
            this.pick = v.pick;
            this.res = v.res;
            this.combo = v.combo || 0;
            this.best = v.best || 0;
            this.ma = v.run || this.ma;
            this.t0 = performance.now() - (v.s || 0) * 1e3;
            this.tiep = true;
          }
        }
      } catch (e) {
      }
      this.tinhMo();
    }
    get daily() {
      return this.kind === "daily";
    }
    get xong() {
      return this.qi >= this.Q.length;
    }
    get cau() {
      return this.Q[this.qi];
    }
    get mo() {
      return this.pick != null ? this.muonCau !== false : this.muon != null ? this.muon : import_app33.A.rule("passageOpen") !== false;
    }
    luu() {
      try {
        if (this.xong || !this.res.length) localStorage.removeItem(this.SK);
        else {
          const { qi, pick, res, combo, best } = this;
          localStorage.setItem(
            this.SK,
            JSON.stringify({ d: import_app33.A.today(), h: this.maBai, ks: this.Q.map((x) => x.k), qi, pick, res, combo, best, run: this.ma, s: Math.round((performance.now() - this.t0) / 1e3) })
          );
        }
      } catch (e) {
      }
    }
    /* Nhịp học: đo từ lúc câu hiện tới lúc chấm */
    maNhip() {
      return "q:" + this.cau.k + ":" + this.ma + this.qi;
    }
    doNhip() {
      if (!import_app33.A.pace) return;
      if (this.xong) return import_app33.A.pace.leave();
      const c = this.cau;
      if (this.pick == null) import_app33.A.pace.start(this.maNhip(), { kd: "q." + c.t, sk: c.T.skill, e: import_app33.A.pace.est.drill(c.T, c.q), rd: import_app33.A.luyenNhanh.daGap(c.k) });
    }
    /* Câu hỏi nói thẳng tới một đoạn ("What does notice 5 mean?"): khung bài đọc cuộn sẵn tới đoạn đó */
    toiDoan() {
      if (this.pick != null || this.xong || !this.goc) return;
      const pv = this.goc.querySelector(".dr .passage"), m = /\b(?:notice|text|paragraph|email|message|sign|advert|person|đoạn)\s*(\d+)\b/i.exec(this.cau.q.p || ""), e = pv && m && pv.querySelectorAll("p")[+m[1] - 1];
      if (e) pv.scrollTop = Math.max(0, e.offsetTop - pv.offsetTop - 8);
    }
    /* Chỉ trượt khi bài đọc vừa mở ra (đổi bài, bấm mở), không chạy lại khi chọn đáp án */
    tinhMo() {
      const T2 = this.xong ? null : this.cau.T, co = !!T2 && T2.skill === "reading" && this.mo;
      this.truot = co && this.daMo !== T2 && (this.pick == null || this.bamMo);
      this.daMo = co ? T2 : null;
      this.bamMo = false;
    }
    veCau(doiCau = false) {
      this.tinhMo();
      this.ve();
      this.fx = false;
      if (doiCau) this.toiDoan();
      this.doNhip();
    }
    vao() {
      this.toiDoan();
      this.doNhip();
      if (this.tiep) import_app33.A.toast(import_app33.A.uiTx("drGo"));
      this.tiep = false;
      if (this.daily) this.nhipGio = setInterval(() => this.nhip(), 1e3);
    }
    ra() {
      if (this.nhipGio) clearInterval(this.nhipGio);
      this.nhipGio = null;
      import_app33.A.tts.stop();
      if (import_app33.A.pace) import_app33.A.pace.pause();
    }
    /* Sang câu khác: đoạn nghe của câu cũ dừng theo */
    im() {
      import_app33.A.tts.stop();
      this.dangNghe = false;
    }
  };
  function HangCham({ M }) {
    const { Q: Q2, qi, res, fx } = M;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ol", { className: "dr-dots [list-style:none] m-0 px-1 py-0 flex items-center [&_li]:flex-1 [&_li]:flex [&_li]:items-center [&_li:first-child]:flex-none max-600:[&_span]:w-6.5 max-600:[&_span]:h-6.5 max-600:[&_span]:text-12", "aria-label": `Tiến độ ${Math.min(qi + 1, Q2.length)}/${Q2.length}`, children: Q2.map((x, i) => {
      const st = res[i] === true ? "ok" : res[i] === false ? "no" : i === qi ? "cur" : "";
      return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("li", { className: st + (fx && i === qi ? " pop" : ""), title: `Câu ${i + 1}: ${import_app33.A.QTYPES[x.t].name}`, children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: st === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: "check", s: 14 }) : st === "no" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: "x", s: 14 }) : i + 1 }) }, i);
    }) });
  }
  function GioNhanh({ M }) {
    useNhip(M);
    const L = M.con();
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { className: "dr-pill tm" + (L < 60 ? " low" : ""), id: "dr-t", "aria-label": "Thời gian còn lại", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: "clock", s: 15 }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: import_app33.A.fmt(L) })
    ] });
  }
  function DauCau({ M }) {
    const { pick, combo, qi, fx, cau } = M, ok = pick != null && pick === cau.q.a, D = import_app33.A.QTYPES[cau.t], mood = pick == null ? "think" : ok ? combo >= 3 ? "combo" : "ok" : "sad", noi2 = pick == null ? import_app33.A.line("think", qi) : ok ? combo >= 3 ? import_app33.A.line("combo", combo, combo) : import_app33.A.line("ok", qi + M.res.length) : import_app33.A.line("no", qi);
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-hero" + (fx ? " fx" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "dr-bd flex-none w-18 h-18 grid place-items-center rounded-[50%] bg-[color:var(--bfw)] max-600:w-14 max-600:h-14 max-600:[&_svg]:w-12 max-600:[&_svg]:h-12", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: import_app33.A.buddyArt(mood, 64) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-say flex-1 min-w-0 flex flex-col gap-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("small", { children: [
          `Câu ${qi + 1}/${M.Q.length} · `,
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: D.name }),
          ` · ${D.skill === "reading" ? "Đọc" : "Nghe"}`
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: noi2 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-pills flex items-center gap-1.5 flex-none self-start max-600:flex-row max-600:w-full max-600:justify-start max-600:flex-wrap", children: [
        M.daily ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(GioNhanh, { M }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { className: "dr-pill cb" + (combo >= 2 ? " on" : "") + (fx && combo >= 2 ? " pop" : ""), title: "Số câu đúng liên tiếp", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: "flame", s: 15 }),
          ` x${combo}`
        ] })
      ] })
    ] });
  }
  function BaiDoc({ M, dau: dau2 }) {
    const { T: T2 } = M.cau, P = T2.passage, mo2 = M.mo;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-src flex items-center gap-3 px-3 py-2.5 rounded-12 bg-soft2 border border-line max-600:flex-wrap max-600:gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "flex-none text-12 font-bold uppercase tracking-[.05em] px-0 py-1 text-mute max-600:hidden", children: "Bài đọc" }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-src-t flex-1 min-w-0 flex flex-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: P.title }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("small", { children: `${P.text.length} đoạn · ${T2.title}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn btn-sm " + (mo2 || M.pick != null ? "b-o" : "b-r"), "data-act": "ptoggle", "aria-expanded": mo2, "aria-controls": "dr-pass", onClick: M.moBai, children: mo2 ? "Thu gọn" : "Xem bài đọc" })
      ] }),
      mo2 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "passage" + (M.truot ? " p-in" : ""), id: "dr-pass", tabIndex: 0, children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: import_app33.A.passageHTML(T2, dau2 ? [{ n: null, on: true, ...dau2 }] : []) }) }) : null
    ] });
  }
  function BaiNghe({ M, dau: dau2 }) {
    const { q } = M.cau, loi2 = M.pick != null ? import_app33.A.qt.scriptOf(q) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "audio", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "play" + (M.dangNghe ? " on" : ""), "data-act": "play", "aria-label": "Nghe đoạn", onClick: M.phat, children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: M.dangNghe ? "stop" : "play" }) }),
        import_app33.A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: import_app33.A.tts.speedBtn() }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: "Bấm để nghe" }),
          M.pick == null ? "Khi luyện, bạn nghe lại được." : ""
        ] })
      ] }),
      loi2 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "transcript", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: import_app33.A.markIn(loi2, dau2 ? [{ n: null, on: true, ...dau2 }] : []) }) }) : null
    ] });
  }
  function MotCau({ M }) {
    const { pick, sel, cau, qi } = M, { T: T2, q, i } = cau, doc3 = T2.skill === "reading", dau2 = pick != null ? import_app33.A.qEvidence(T2, q) : null, noi2 = `${T2.title} · Câu ${i + 1}`, key = import_app33.A.optTxt(q.opts, q.a);
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DauCau, { M }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(HangCham, { M }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("section", { className: "card pad dr", children: [
        doc3 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(BaiDoc, { M, dau: dau2 }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(BaiNghe, { M, dau: dau2 }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "eq-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h4", { children: q.p }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "rl-acts", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            import_html19.Html,
            {
              h: import_app33.A.askCtx(
                { where: "Luyện nhanh · " + noi2, part: doc3 ? "reading" : "listen", q: q.p || "", mine: import_app33.A.optTxt(q.opts, pick), right: pick != null ? key : "", opts: q.opts, key },
                "sm"
              ) + import_app33.A.reportBtn({ where: noi2, ...import_app33.A.duongDe(T2, i) }, "sm")
            }
          ) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(PhuongAn, { opts: q.opts, chon: pick != null ? pick : sel, dung: pick != null ? q.a : void 0, khoa: (k) => ({ "data-pk": String(k) }), bam: M.chon }),
        pick != null ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: import_app33.A.qExplain(T2, q, pick) }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "chips justify-end sticky bottom-0 z-5 -mx-2 my-0 px-2 py-2.5 bg-card rounded-12 max-759:bottom-[calc(66px_+_env(safe-area-inset-bottom))]", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("button", { className: "btn b-r", "data-act": "next", onClick: M.sau, children: [
            (qi + 1 < M.Q.length ? "Câu tiếp" : "Xem kết quả") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: "next", s: 16 })
          ] }) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "dr-chk flex justify-end max-759:[&:has(.b-g)]:sticky max-759:[&:has(.b-g)]:bottom-[calc(66px_+_env(safe-area-inset-bottom))] max-759:[&:has(.b-g)]:z-6 max-759:[&:has(.b-g)]:-mx-1 max-759:[&:has(.b-g)]:my-0 max-759:[&:has(.b-g)]:px-1 max-759:[&:has(.b-g)]:py-2 max-759:[&:has(.b-g)]:bg-card", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn " + (sel == null ? "b-x" : "b-g"), "data-act": "check", disabled: sel == null, onClick: M.kiemTra, children: "Kiểm tra" }) })
      ] }, qi)
    ] });
  }
  var PhaoGiay = () => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "confetti absolute inset-0 pointer-events-none overflow-hidden", "aria-hidden": "true", children: Array.from({ length: 14 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("i", { style: { "--x": `${i * 37 % 100}%`, "--d": `${i % 5 * 0.12}s`, "--r": `${i * 53 % 360}deg` } }, i)) });
  var O3 = ({ so: so2, chu: chu23, cls }) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-tile flex flex-col items-center gap-0.5 px-1.5 py-3 rounded-12 border-[1.5px] border-line bg-soft2 [&_b]:text-22 [&_b]:[font-variant-numeric:tabular-nums] [&_small]:text-[12.5px] [&_small]:text-mute " + cls, children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: so2 }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("small", { children: chu23 })
  ] });
  function KetQua4({ M }) {
    const { Q: Q2, res, daily } = M, r = M.dung(), n = Q2.length, k = r >= n - 1 ? "win" : r >= n * 0.7 ? "ok" : r >= n / 2 ? "mid" : "meh";
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("section", { className: "card dr-end overflow-hidden p-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-end-hero", children: [
        k === "win" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(PhaoGiay, {}) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: import_app33.A.buddyArt(k === "win" ? "win" : k === "ok" ? "ok" : k === "mid" ? "think" : "sad", 104) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "eyebrow", children: daily ? "Luyện nhanh 5 phút" : "Luyện dạng " + import_app33.A.QTYPES[M.kind].name }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h2", { children: k === "win" ? "Xuất sắc!" : k === "ok" ? "Làm tốt lắm!" : k === "mid" ? import_app33.A.uiTx("drMidT", { r, n }) : "Cố thêm chút nữa nhé!" }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: "m-0 max-w-[520px] bg-[color:var(--bfw)] px-3.5 py-2 rounded-12 text-[14.5px] text-[#2A1A10]", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: `${import_app33.A.buddyName()}: ${k === "mid" ? import_app33.A.esc(import_app33.A.uiTx("drMidS")) : import_app33.A.line(k, r)}` }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "dr-end-body flex flex-col gap-3.5 px-5.5 pt-1.5 pb-5.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(HangCham, { M }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "grid grid-cols-[repeat(3,1fr)] gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(O3, { so: `${r}/${n}`, chu: "Câu đúng", cls: "g" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(O3, { so: "x" + M.best, chu: "Combo", cls: "c" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(O3, { so: import_app33.A.fmt(Math.round((M.tEnd - M.t0) / 1e3)), chu: "Thời gian", cls: "t" })
        ] }),
        daily ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("p", { className: "m-0 text-center text-14 text-ink2 [&_svg]:[vertical-align:-3px] [&_svg]:text-org", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: "flame", s: 16 }),
          " Đã giữ chuỗi ngày học hôm nay. Chuỗi hiện tại: ",
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: `${import_app33.A.store.streak()} ngày` }),
          "."
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "tb", children: Q2.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { className: res[i] ? "ok" : "no", children: [
          `${i + 1}. ${import_app33.A.QTYPES[x.t].name} `,
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_chung32.Icon, { ve: res[i] ? "check" : "x", s: 14 })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "chips", children: [
          import_app33.A.wbook && res.some((x) => x === false) ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(import_html19.Html, { h: import_app33.A.wbook.link("p", "") }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { className: "btn b-o", href: import_app33.A.url.practice(), children: "Về Luyện tập" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn b-r", "data-act": "again", onClick: M.lai, children: daily ? "Thêm 5 câu" : "Luyện tiếp dạng này" })
        ] })
      ] })
    ] });
  }
  function LuyenNhanh({ M }) {
    const khung = useMay(M);
    (0, import_man23.useChan)(!M.xong && (M.qi > 0 || M.pick != null) ? "Bạn đang làm dở lượt luyện này. Nếu thoát ra, hôm nay vào lại là làm tiếp từ câu này." : null);
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { id: "dr-root", className: "stack dr-wrap", ...khung, children: M.xong ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(KetQua4, { M }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(MotCau, { M }) });
  }
  (0, import_man23.dangKy)("drill", (kind0, maBai) => {
    const bai = import_app33.A.luyenNhanh.bai(maBai);
    if (maBai && !bai) return null;
    const kind = bai ? bai.t : kind0 || "", daily = kind === "daily";
    if (!daily && !import_app33.A.QTYPES[kind]) return null;
    const Q2 = import_app33.A.luyenNhanh.chon(kind, bai);
    if (!Q2.length && !bai) {
      const de = import_app33.A.luyenNhanh.coDe(kind);
      if (de) return () => import_app33.A.views.testWall("Luyện tập", "p", de, daily ? "" : "1");
    }
    if (!Q2.length) return null;
    const M = new MayNhanh(kind, bai, maBai || "", Q2);
    return {
      title: daily ? "Luyện nhanh 5 phút" : bai ? import_app33.A.uiTx("hwTitle") + ": " + import_app33.A.QTYPES[kind].name : "Luyện dạng " + import_app33.A.QTYPES[kind].name,
      edit: () => daily ? "#/soan/luyen-tap" : "#/dang-cau-hoi",
      crumb: [import_app33.A.url.practice(), "Luyện tập"],
      than: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(LuyenNhanh, { M })
    };
  });

  // man/luyen-tap/SoCauSaiDe.tsx
  var import_react24 = __toESM(require_react());
  var import_app34 = __toESM(require_app());
  var import_chung33 = __toESM(require_chung());
  var import_html20 = __toESM(require_html());
  var import_man24 = __toESM(require_man());
  var import_jsx_runtime32 = __toESM(require_jsx_runtime());
  var SO = {
    p: { ten: "Luyện tập", ve: import_app34.A.url.practice(), phu: "luyện đề và luyện nhanh", cach: "Làm đề Đọc, Nghe hoặc Luyện nhanh", edit: "#/soan/luyen-tap", url: () => import_app34.A.url.practiceWrong() },
    m: { ten: "Thi thử", ve: import_app34.A.url.mocks(), phu: "thi thử (Nghe, Đọc)", cach: "Làm xong một đề thi thử", edit: "#/soan/thi-thu", url: () => import_app34.A.url.mockWrong() }
  };
  var CHU = "ABCDEFGHIJ";
  var cacDoan = (t9) => t9 == null ? [] : Array.isArray(t9) ? t9 : [t9];
  function doanVan(r) {
    const c = r.ctx;
    if (!c) return null;
    if (c.k === "pp") {
      const T3 = import_app34.A.practiceOf(c.id);
      return T3 && T3.passage ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { children: T3.passage.title }),
        T3.passage.text.map((p2, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { children: i + 1 }),
          " " + p2
        ] }, i))
      ] }) : null;
    }
    const T2 = import_app34.A.MOCKS.find((x) => x.id === c.id);
    if (c.k === "mr") {
      const P2 = T2 && T2.R && T2.R[c.pass];
      return P2 ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { children: P2.title }),
        cacDoan(P2.text).map((p2, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { children: p2 }, i))
      ] }) : null;
    }
    const P = phanCua(r);
    if (!P || P.audio != null || !(P.text || P.notices || P.docs)) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
      cacDoan(P.text).map((p2, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { children: p2 }, i)),
      (P.notices || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { children: x[0] }),
        " " + x[1]
      ] }, "n" + i)),
      (P.docs || []).map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { children: d.h }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("br", {}),
        d.body
      ] }, "d" + i))
    ] });
  }
  var phanCua = (r) => {
    const c = r.ctx, T2 = c.k === "a2" ? import_app34.A.MOCKS.find((x) => x.id === c.id) : void 0;
    return T2 && T2.secs && T2.secs[c.si] ? T2.secs[c.si].parts[c.pi] : void 0;
  };
  function KemCau({ r, lamLai }) {
    const nghe2 = r.au ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
      "button",
      {
        className: "btn btn-sm b-o",
        "data-wbplay": r.k,
        onClick: () => {
          if (!import_app34.A.tts.play(r.au)) import_app34.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "headphones", s: 15 }),
          " Nghe lại"
        ]
      }
    ) : null, P = r.ctx && r.ctx.k === "a2" ? phanCua(r) : void 0, bo = P && P.type === "sets" ? (P.sets || [])[r.ctx.set] : void 0;
    if (bo)
      return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_html20.Html, { h: import_app34.A.mockSets.context(bo) }),
        nghe2
      ] });
    const van = doanVan(r);
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
      van ? (
        /* đang làm lại câu Đọc thì đoạn văn mở sẵn như Luyện tập (RULES.passageOpen) */
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("details", { className: "ws-ctx flex-[1_1_100%] border border-line rounded-10 bg-soft", open: lamLai && !r.au && import_app34.A.rule("passageOpen") !== false, children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("summary", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "book", s: 14 }),
            " Xem đoạn văn"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "ws-ctx-b px-3 pt-0 pb-2.5 text-14 leading-[1.6] whitespace-pre-line max-h-[44vh] overflow-auto [&_p]:mx-0 [&_p]:my-1.5", children: van })
        ] })
      ) : null,
      nghe2
    ] });
  }
  var ma = (V, r, viec) => (viec ? viec + "|" : "") + V.b + "|" + r.k;
  var NutKiemTra2 = ({ ma: ma2, co, bam }) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { className: "btn btn-sm " + (co ? "b-g" : "b-x"), "data-wbtry": ma2, disabled: !co, onClick: (e) => bam(e.currentTarget), children: "Kiểm tra" });
  function LamDang({ r, V }) {
    const qx = import_app34.A.wbook.cauGoc(r), L = V.nho.lam[r.k] = V.nho.lam[r.k] || { v: null, kq: null }, s = L.s = L.s || import_app34.A.qt.fresh(qx), [lan, veCau] = (0, import_react24.useReducer)((n) => n + 1, 0), [, veNut] = (0, import_react24.useReducer)((n) => n + 1, 0), khung = (0, import_react24.useRef)(null), h = (0, import_react24.useMemo)(() => import_app34.A.qt.body(qx, s, { checked: false, qi: "" }), [qx, s, lan]);
    (0, import_react24.useEffect)(() => () => import_app34.A.qt.stop(), []);
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
      "div",
      {
        className: "ws-qx grid gap-3 [justify-items:stretch]",
        "data-wbq": ma(V, r),
        ref: khung,
        onClick: (e) => {
          const b = e.target.closest("button[data-qa]");
          if (!b || b.disabled || b.dataset.qi == null) return;
          const d = { ...b.dataset };
          import_app34.A.qt.click(qx, s, b.dataset, veCau);
          veCau();
          setTimeout(() => import_app34.A.qt.refocus(khung.current, d), 0);
        },
        onInput: (e) => {
          const o2 = e.target;
          if (o2.dataset.qin == null) return;
          import_app34.A.qt.input(qx, s, o2);
          veNut();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(KhungCau, { lan: 0, h, style: { display: "contents" } }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            NutKiemTra2,
            {
              ma: ma(V, r) + "|",
              co: import_app34.A.qt.done(qx, s),
              bam: (nut) => {
                if (!import_app34.A.qt.done(qx, s)) return;
                const p2 = import_app34.A.qPts(qx, s), dung = import_app34.A.qt.grade(qx, s);
                import_app34.A.qt.stop();
                V.cham(r, { v: null, s, kq: dung, pt: !dung && p2.r > 0 && p2.n > 1 ? [p2.r, p2.n] : null }, dung, nut);
              }
            }
          )
        ]
      }
    );
  }
  function LamChu({ r, V }) {
    const o2 = (0, import_react24.useRef)(null), nop = (nut) => {
      const go = o2.current.value;
      if (!go.trim()) return import_app34.A.toast("Gõ đáp án trước nhé.");
      const dung = import_app34.A.wbook.dungChu(r, go);
      V.cham(r, { v: null, kq: dung }, dung, nut);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "ws-fill flex gap-2 mx-3 mt-2.5 mb-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        "input",
        {
          className: "inp",
          ref: o2,
          "data-wbin": r.k,
          placeholder: "Gõ lại đáp án…",
          autoComplete: "off",
          spellCheck: false,
          onKeyDown: (e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing) nop(e.currentTarget);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { className: "btn btn-sm b-g", "data-wbtry": ma(V, r) + "|", onClick: (e) => nop(e.currentTarget), children: "Kiểm tra" })
    ] });
  }
  function LamLai({ r, V }) {
    if (import_app34.A.wbook.cauGoc(r)) return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(LamDang, { r, V });
    if (!r.opts) return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(LamChu, { r, V });
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "ws-opts flex flex-col gap-1.5 mx-3 mt-2.5 mb-0", children: r.opts.map((o2, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
      "button",
      {
        className: "opt",
        "data-wbtry": ma(V, r) + "|" + i,
        onClick: (e) => {
          const dung = i === r.a;
          V.cham(r, { v: i, kq: dung }, dung, e.currentTarget);
        },
        children: [
          r.letters ? null : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "key", children: CHU[i] }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { children: o2 })
        ]
      },
      i
    )) });
  }
  var BanChon = ({ chu: chu23 }) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("span", { className: "ws-u inline-flex items-center gap-1.25 text-[color:var(--bad,#E03131)] [&_s]:whitespace-pre-line", children: [
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "x", s: 14 }),
    " Bạn chọn: ",
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("s", { children: chu23 })
  ] });
  function KetQuaLam({ L }) {
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("p", { className: "ws-fb " + (L.kq ? "ok" : L.pt ? "some" : "no"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: L.kq ? "check" : L.pt ? "info" : "x", s: 15 }),
      L.kq ? " Đúng rồi! Câu đã chuyển sang mục Đã xong." : L.pt ? ` ${import_app34.A.uiTx("ptNo", { dung: L.pt[0], tong: L.pt[1] })} Bạn xem lại chỗ chưa đúng nhé.` : " Chưa đúng, bạn xem giải thích bên dưới nhé."
    ] });
  }
  function DapAn({ r, L }) {
    const qx = import_app34.A.wbook.cauGoc(r), ex = r.ex ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { className: "mx-3 mt-1.5 mb-0 text-[13.5px] text-ink2", children: r.ex }) : null, dung = r.opts ? r.opts.length > 4 || r.letters ? r.opts[r.a] : `${CHU[r.a]}. ${r.opts[r.a]}` : (r.ans || [])[0];
    if (qx && L && L.s)
      return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(KetQuaLam, { L }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(KhungCau, { className: "ws-qx grid gap-3 [justify-items:stretch]", lan: 0, h: import_app34.A.qt.body(qx, L.s, { checked: true, qi: "" }) }),
        ex
      ] });
    const chon = L && L.kq ? null : L && L.v != null && r.opts ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(BanChon, { chu: r.opts[L.v] }) : r.u === "" ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("span", { className: "ws-u inline-flex items-center gap-1.25 text-[color:var(--bad,#E03131)] [&_s]:whitespace-pre-line", children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "x", s: 14 }),
      " Bạn chưa làm"
    ] }) : r.u != null ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(BanChon, { chu: r.u }) : null;
    if (L)
      return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(KetQuaLam, { L }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "ws-ans", children: [
          chon,
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("span", { className: "ws-a inline-flex items-center gap-1.25 text-grnI [&_b]:whitespace-pre-line", children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "check", s: 14 }),
            " Đáp án: ",
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { children: dung })
          ] })
        ] }),
        ex
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "ws-ans", children: chon }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("details", { className: "[&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7", children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("summary", { children: import_app34.A.uiTx("wsKey") }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("span", { className: "ws-a inline-flex items-center gap-1.25 text-grnI [&_b]:whitespace-pre-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "check", s: 14 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { children: dung })
        ] }),
        ex
      ] })
    ] });
  }
  function TheCau({ r, V, mo: mo2 }) {
    const L = V.nho.lam[r.k], con = r.st === "open", lai = V.nho.tatCa && con || !!L, dangLam = lai && (!L || L.kq == null), kin = con && !dangLam && !L && !V.nho.xem[r.k];
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("details", { className: "ws-card" + (con ? "" : " done"), open: mo2 || lai, children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("summary", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "ws-meta text-[12.5px] text-mute font-semibold", children: [r.src_t || "", r.pt, r.sk, r.qn ? "Câu " + r.qn : "", r.ty && (r.src_t || "").startsWith(r.ty) ? "" : r.ty].filter((x, i) => !i || x).join(" · ") }),
        con ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
          r.pr ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "text-12 font-bold text-amb bg-ambT px-2 py-0.5 rounded-full", children: import_app34.A.uiTx("ptBook", { dung: r.pr[0], tong: r.pr[1] }) }) : null,
          r.n > 1 ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "text-12 font-bold text-redI bg-redT px-2 py-0.5 rounded-full", children: `Sai ${r.n} lần` }) : null
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("span", { className: "inline-flex items-center gap-1 text-12 font-bold text-grnI bg-grnT px-2 py-0.5 rounded-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "check", s: 13 }),
          r.st === "got" ? " Đã hiểu" : " Đã làm lại đúng"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "ws-sq [flex-basis:100%] font-semibold text-[14.5px] overflow-hidden text-ellipsis whitespace-nowrap", children: r.q })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "font-bold text-[15.5px] -mt-0.5", children: r.q }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "flex flex-wrap gap-2 items-start mx-3 mt-1.5 mb-0 [&:empty]:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(KemCau, { r, lamLai: lai }) }),
      dangLam ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(LamLai, { r, V }) : kin ? r.u ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "ws-ans", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(BanChon, { chu: r.u }) }) : null : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(DapAn, { r, L }),
      kin ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "flex flex-wrap gap-1.5 mx-3 mt-2.5 mb-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("button", { className: "btn btn-sm b-o", "data-tour-at": "ws-redo", "data-wb": ma(V, r, "redo"), onClick: (e) => V.lamLai(r, e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "redo", s: 15 }),
          " Làm lại"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { className: "btn btn-sm b-q", "data-wb": ma(V, r, "see"), onClick: (e) => V.xemDapAn(r, e.currentTarget), children: import_app34.A.uiTx("wbSee") })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
        "div",
        {
          className: "flex flex-wrap gap-1.5 mx-3 mt-2.5 mb-3",
          onClick: (e) => {
            if (e.target.closest('[data-wb^="ask"]')) V.hoi(r);
          },
          children: [
            dangLam ? null : /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("button", { className: "btn btn-sm b-o", "data-tour-at": "ws-redo", "data-wb": ma(V, r, "redo"), onClick: (e) => V.lamLai(r, e.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "redo", s: 15 }),
              " Làm lại câu này"
            ] }),
            con ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("button", { className: "btn btn-sm b-o", "data-wb": ma(V, r, "got"), onClick: (e) => V.doi(r, "got", e.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "check", s: 15 }),
              " Đã hiểu"
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { className: "btn btn-sm b-o", "data-wb": ma(V, r, "reopen"), onClick: (e) => V.doi(r, "open", e.currentTarget), children: "Đưa lại vào danh sách" }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_html20.Html, { h: import_app34.A.askBtn(`data-wb="${import_app34.A.esc(ma(V, r, "ask"))}"`) })
          ]
        }
      )
    ] });
  }
  var docLoc = (b) => ({ src: "all", sk: "all", st: "open", ex: "all", ...JSON.parse(sessionStorage.getItem("itts-wb-" + b) || "{}") });
  function SoCauSaiDe({ b }) {
    const ve3 = (0, import_man24.useDuLieu)(), giu = (0, import_man24.useGiuCho)(), B = SO[b], kho = import_app34.A.wbook.so(b), kyThi = import_app34.A.wbook.kyThi, [luu, datLuu] = (0, import_react24.useState)(() => docLoc(b)), [nho4] = (0, import_react24.useState)(() => ({ lam: {}, xem: {}, tatCa: false })), f = { ...luu };
    const goc = Object.keys(kho).map((k) => ({ ...kho[k], k })), kys = [...new Set(goc.map(kyThi))].sort();
    if (f.ex !== "all" && (kys.length < 2 || !kys.includes(f.ex))) f.ex = "all";
    const all = goc.filter((r) => f.ex === "all" || kyThi(r) === f.ex).sort((x, y2) => (x.src_o || 0) - (y2.src_o || 0) || (x.o || 0) - (y2.o || 0)), des = [...new Map(all.map((r) => [r.src, r.src_t || ""])).entries()];
    if (f.src !== "all" && !des.some((s) => s[0] === f.src)) f.src = "all";
    const trongDe = all.filter((r) => f.src === "all" || r.src === f.src), con = trongDe.filter((r) => r.st === "open"), pool = f.st === "done" ? trongDe.filter((r) => r.st !== "open") : con, sks = [...new Set(pool.map((r) => r.sk).filter((x) => !!x))];
    if (f.sk !== "all" && !sks.includes(f.sk)) f.sk = "all";
    const hien = pool.filter((r) => f.sk === "all" || r.sk === f.sk), loc2 = [f.ex, f.src, f.st, f.sk].join("|"), PW = import_app34.A.pager("wb-" + b, hien, { key: loc2, don: "pgkCau" });
    const dat = (o2) => {
      const moi2 = { ...f, ...o2 };
      sessionStorage.setItem("itts-wb-" + b, JSON.stringify(moi2));
      datLuu(moi2);
    };
    const sua = (r, o2) => {
      Object.assign(kho[r.k], o2);
      import_app34.A.store.save();
    };
    const V = {
      b,
      nho: nho4,
      cham(r, L, dung, nut) {
        const dang = !!L.s;
        import_app34.A.tieng(dung ? "ok" : L.pt ? "some" : "no");
        nho4.lam[r.k] = L;
        if (dung) {
          if (dang) delete kho[r.k].pr;
          else import_app34.A.toast(import_app34.A.uiTx("wbOk"), "ok");
          sua(r, { st: "fixed", t: Date.now() });
        } else {
          if (dang && !L.pt) delete kho[r.k].pr;
          sua(r, {
            n: (r.n || 1) + 1,
            ...dang ? { u: import_app34.A.qt.userText(import_app34.A.wbook.cauGoc(r), L.s) } : r.opts ? { u: r.opts[L.v] } : {},
            ...L.pt ? { pr: L.pt } : {}
          });
        }
        giu(nut, ve3);
      },
      lamLai(r, nut) {
        nho4.lam[r.k] = { v: null, kq: null };
        giu(nut, ve3);
      },
      xemDapAn(r, nut) {
        nho4.xem[r.k] = 1;
        giu(nut, ve3);
      },
      doi(r, st, nut) {
        delete nho4.lam[r.k];
        sua(r, { st, t: Date.now() });
        if (st === "got") import_app34.A.toast("Đã chuyển sang mục Đã xong");
        giu(nut, ve3);
      },
      hoi(r) {
        import_app34.A.mentorAsk({
          where: `${r.src_t || "Sổ câu sai"}${r.qn ? " · Câu " + r.qn : ""}`,
          part: r.src_t,
          q: r.q,
          mine: r.u || "",
          right: (r.opts ? r.opts[r.a] : (r.ans || [])[0]) || ""
        });
      }
    };
    const Nut = (k, v, ten, n) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("button", { className: "ws-chip", "data-wbf": `${k}|${v}`, "aria-pressed": f[k] === v, onClick: (e) => giu(e.currentTarget, () => dat(k === "sk" ? { sk: v } : { [k]: v, sk: "all" })), children: [
      ten,
      n != null ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("i", { children: n })
      ] }) : null
    ] }, v);
    const conSai = (ky) => goc.filter((r) => r.st === "open" && (!ky || kyThi(r) === ky)).length;
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "stack ws-page", children: [
      con.length ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        import_chung33.DauTrang,
        {
          tren: B.ten,
          ten: "Sổ câu sai",
          phu: `Câu sai khi ${B.phu}, kèm đáp án và giải thích. Làm lại đúng thì câu đó chuyển sang Đã xong.`,
          ben: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
            "button",
            {
              className: "btn b-r",
              "data-wb": `fix|${b}|`,
              onClick: (e) => giu(e.currentTarget, () => {
                nho4.tatCa = !nho4.tatCa;
                nho4.lam = {};
                dat({ st: "open" });
              }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Icon, { ve: "redo", s: 16 }),
                nho4.tatCa ? " Thôi làm lại " : " Làm lại câu sai ",
                /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("i", { className: "ws-badge", children: con.length })
              ]
            }
          )
        }
      ) : null,
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_html20.Html, { h: import_app34.A.wrongTabs(b) }),
      !goc.length ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "ws-empty flex flex-col items-center text-center gap-1.5 px-0 py-3 text-mute text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_chung33.Be, { mood: "happy", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { children: `Chưa có câu sai nào. ${B.cach}, câu sai sẽ tự được lưu vào đây.` }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("a", { className: "btn b-o", href: B.ve, children: "Về " + B.ten })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
        kys.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "ws-f", children: [
          Nut("ex", "all", "Mọi kỳ thi", conSai()),
          kys.map((k) => Nut("ex", k, k, conSai(k)))
        ] }) : null,
        des.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "ws-f", children: [
          Nut("src", "all", b === "p" ? "Mọi bài" : "Mọi đề"),
          des.map((s) => Nut("src", s[0], s[1]))
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "card pad", children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "ws-f", children: [
            Nut("st", "open", "Còn sai", con.length),
            Nut("st", "done", "Đã xong", trongDe.length - con.length)
          ] }),
          sks.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "ws-f", children: [
            Nut("sk", "all", "Tất cả", pool.length),
            sks.map((s) => Nut("sk", s, s, pool.filter((r) => r.sk === s).length))
          ] }) : null,
          hien.length ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "ws-list flex flex-col gap-2", "data-pgl": "wb-" + b, children: PW.rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(TheCau, { r, V, mo: i === 0 }, r.k)) }, loc2 + nho4.tatCa),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_html20.Html, { h: PW.html })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { className: "ws-none text-[12.5px] text-mute m-0", children: f.st === "open" ? "Không còn câu sai nào ở mục này. Giỏi lắm!" : "Chưa có câu nào ở mục này." }),
          f.st === "open" && hien.length ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { className: "text-[12.5px] text-mute m-0", children: "Khi bạn bấm “Đã hiểu” hoặc làm lại đúng, câu đó sẽ chuyển sang mục Đã xong." }) : null
        ] })
      ] })
    ] });
  }
  (0, import_man24.dangKy)("wbook", (b0) => {
    const b = b0 === "m" ? "m" : "p", B = SO[b];
    return { title: "Sổ câu sai", crumb: [B.ve, B.ten], edit: () => B.edit, path: () => B.url(), than: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(SoCauSaiDe, { b }) };
  });

  // man/thi-thu/ThiThu.tsx
  var import_react25 = __toESM(require_react());
  var import_app35 = __toESM(require_app());
  var import_chung34 = __toESM(require_chung());
  var import_html21 = __toESM(require_html());
  var import_man25 = __toESM(require_man());
  var import_jsx_runtime33 = __toESM(require_jsx_runtime());
  var t6 = import_app35.A.uiTx;
  var phan = (T2) => T2.secs || import_app35.A.mockSecs();
  var phut = (T2) => phan(T2).reduce((n, x) => n + (x.mins || 0), 0);
  var dangO = (T2) => {
    const D = import_app35.A.mockDraft(T2.id);
    return D && D.sec >= 0 && D.sec < phan(T2).length ? D.sec : -1;
  };
  var soCau2 = (T2) => T2.secs.reduce((n, S) => n + S.parts.reduce((m, P) => m + (P.sets || []).reduce((k, s) => k + (s.qs || []).length, 0), 0), 0);
  function CauTrucDe({ ky }) {
    return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("details", { className: "card mk-fmt [&>summary]:px-4.5 [&>summary]:py-3.5 [&>summary]:cursor-pointer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("b", { children: (0, import_app35.chu)("guestFmt", "Cấu trúc đề") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "card", children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("table", { className: "format", children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("tr", { children: ["Kỹ năng", "Thời gian", "Số phần / câu", "Nội dung"].map((x) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("th", { children: x }, x)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("tbody", { children: (import_app35.A.examFormat(ky) || []).map((f) => {
          const m = import_app35.A.skMeta(f.skill);
          return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("span", { className: "row", style: { justifyContent: "flex-start", gap: 8, flexWrap: "nowrap" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { className: "ico", style: { width: 32, height: 32, borderRadius: 9, background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_chung34.Icon, { ve: m.icon, s: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("b", { children: m.name })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("td", { "data-l": "Thời gian", children: f.time }),
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("td", { "data-l": "Số phần / câu", children: f.parts }),
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("td", { "data-l": "Nội dung", children: f.what })
          ] }, f.skill);
        }) })
      ] }) }) })
    ] });
  }
  function ThiThu({ ky, thieu }) {
    (0, import_man25.useDuLieu)();
    const giu = (0, import_man25.useGiuCho)(), [mo2, datMo] = (0, import_react25.useState)([]), tam = import_app35.A.deTam(ky);
    const ds = import_app35.A.MOCKS.filter((T2) => import_app35.A.examOf(T2) === ky), olms = ds.filter((T2) => T2.src === "olms"), giuDe = olms.filter(import_app35.A.deGiu), conDe = olms.filter((T2) => !import_app35.A.deGiu(T2)), G = import_app35.A.testGroups(
      ds.filter((T2) => T2.src !== "olms"),
      ky
    );
    const lam = [...giuDe, ...conDe, ...G.flatMap((g) => g.list)].filter((T2) => import_app35.A.guestCan("m", T2.id)), dangDo = lam.filter((T2) => dangO(T2) >= 0), nen = dangDo.length || lam.length < 2 ? void 0 : lam.find((T2) => diemCao(T2.id, true) < 0), dau2 = dangDo[0] || nen;
    const xep = (L, it = L.length) => {
      const len = L.filter((T2) => dangDo.includes(T2) || T2 === nen && L.indexOf(T2) >= it);
      return len.length ? [...len, ...L.filter((T2) => !len.includes(T2))] : L;
    };
    const hep = import_app35.A.khopMan("(max-width: 700px)");
    const the = (T2) => {
      const o2 = dangO(T2), b = diemCao(T2.id, true), khoa = !import_app35.A.guestCan("m", T2.id) && !import_app35.A.testDone("m", T2.id);
      return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
        TheDe,
        {
          id: T2.id,
          ky,
          khoa,
          tam,
          cls: "mock-card",
          tour: "mock-card",
          hinh: (
            /* Logo The Tutors thay biểu tượng đồng hồ (anh 30/12/2026) */
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("img", { src: "assets/favicon.png", width: "32", height: "32", alt: "", className: "mk-logo flex-none block w-8 h-8" })
          ),
          loai: import_app35.A.testKinds(phan(T2).map((x) => x.k)),
          dang: o2 >= 0,
          goi: T2 === nen,
          tt: o2 >= 0 ? t6("tcGoing") : import_app35.A.testBest(b),
          ten: T2.title,
          ta: T2.theme ? t6("tcTheme", { chude: T2.theme }) : "",
          so: [
            T2.secs ? t6("tcMins", { phut: phut(T2) }) : t6("tcFull"),
            !T2.secs ? t6("tcLv") : T2.src === "olms" && T2.no && !import_app35.A.deGiu(T2) && !khoa && import_app35.A.daLuyen(T2) >= 30 ? t6("mkDaLuyen", { n: import_app35.A.daLuyen(T2) }) : ky === "TOEIC" ? t6("tcQs", { n: soCau2(T2) }) : "",
            o2 >= 0 && import_app35.A.testBest(b)
          ],
          chan: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("a", { className: "btn btn-sm " + (o2 >= 0 ? "b-r" : "b-o"), href: import_app35.A.url.mock(T2.id), children: o2 >= 0 ? t6("tcGo", { phan: import_app35.A.skMeta(phan(T2)[o2].k).name }) : t6(b >= 0 ? "tcAgain" : "tcMock") })
        },
        T2.id
      );
    };
    const nhomOlms = (ma2, ten, moTa, L, it) => {
      const het = mo2.includes(ma2);
      return L.length ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
        NhomDe,
        {
          loai: "m",
          ky,
          ten,
          phu: "",
          moTa,
          ds: xep(L, it),
          hien: het ? void 0 : it,
          the,
          them: L.length > it ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("button", { className: "btn b-o btn-sm", "data-allg": ma2, style: { alignSelf: "center" }, onClick: (e) => giu(e.currentTarget, () => datMo(het ? mo2.filter((x) => x !== ma2) : [...mo2, ma2])), children: het ? t6("practiceLess") : t6("practiceMore", { n: L.length }) }) : null
        }
      ) : null;
    };
    const conTruoc = !!dau2 && conDe.includes(dau2), nhomCon = nhomOlms("con", t6("mkCon"), t6("mkConS"), conDe, 3);
    return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(TabKho, { loai: "m", ky, thieu }),
      tam ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(TamKhoa, { ky }) : ds.length ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_html21.Html, { h: import_app35.A.testNote(ky) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(CauTrucDe, { ky }, ky),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "row c-tabs gap-2.5 flex-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("h3", { className: "sec-h", children: "Chọn đề" }),
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(NutSoSai, { loai: "m", ky, tour: "wrongbook" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "grp-flow flex flex-wrap gap-y-6 gap-x-4 items-stretch" + (!olms.length && G.every((g) => g.list.length < 2) ? " g1" : ""), children: [
          conTruoc ? nhomCon : null,
          nhomOlms("giu", t6("mkGiu"), t6("mkGiuS"), giuDe, hep ? 4 : 9),
          conTruoc ? null : nhomCon,
          G.map((g) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(NhomDe, { loai: "m", ky, ten: g.title, phu: g.sub, ds: xep(g.list), the }, g.id))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { className: "muted mk-note text-13", children: t6(ky === "TOEIC" ? "mkNoteToeic" : ky === "APTIS" ? "mkNoteAptis" : "mkNoteVstep") })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_html21.Html, { h: import_app35.A.testEmpty(ky, "thi thử") })
    ] });
  }
  (0, import_man25.dangKy)("mocks", (maKho) => {
    const M = moKho("m", maKho);
    return M && { title: "Thi thử", edit: () => "#/soan/thi-thu", path: M.path, than: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(ThiThu, { ky: M.ky, thieu: M.thieu }) };
  });

  // man/thi-thu/Thi.tsx
  var import_app43 = __toESM(require_app());
  var import_man26 = __toESM(require_man());

  // man/thi-thu/mayNhieuPhan.ts
  var import_app37 = __toESM(require_app());

  // man/thi-thu/nghe-do.ts
  var import_app36 = __toESM(require_app());
  function nhoCho(cut, g, tu, dang, luu) {
    const el = import_app36.A.tts._a;
    if (!el) return;
    cut[g] = tu || 0;
    if (tu) el.currentTime = tu;
    el.ontimeupdate = () => {
      if (!dang() || !(g in cut) || el.currentTime - cut[g] <= 0.5) return;
      cut[g] = Math.floor(el.currentTime * 10) / 10;
      luu();
    };
  }
  function hetDoan(cut, g, hong) {
    if (hong && cut[g] > 0) return false;
    delete cut[g];
    return hong;
  }

  // man/thi-thu/mayNhieuPhan.ts
  var TEN = { core: "Core", reading: "Đọc", listening: "Nghe", writing: "Viết", speaking: "Nói" };
  var cong4 = (L, f) => L.reduce((t9, x) => t9 + f(x), 0);
  var soY = (q) => q.w || 1;
  var soCau3 = (q) => q.m && q.m > +q.n ? q.n + "–" + q.m : String(q.n);
  var MayNhieuPhan = class extends May {
    constructor(T2) {
      super();
      __publicField(this, "T", T2);
      __publicField(this, "SX");
      __publicField(this, "luotNghe");
      __publicField(this, "nhanDe");
      /* "APTIS B1", "A2", "TOEIC" */
      __publicField(this, "coCau");
      /* các kỹ năng chấm tự động */
      __publicField(this, "D");
      __publicField(this, "dangNghe", null);
      __publicField(this, "spk", null);
      __publicField(this, "au", { paint: () => this.nhip() });
      __publicField(this, "run", null);
      __publicField(this, "KEY");
      __publicField(this, "luu", () => {
        try {
          localStorage.setItem(this.KEY, JSON.stringify(this.D));
        } catch (e) {
        }
      });
      __publicField(this, "batDau", () => {
        this.D.sec = 0;
        this.luu();
        this.veDau();
        this.chayGio();
      });
      __publicField(this, "nopPhan", () => {
        const si = this.D.sec, S = this.SX[si], thieu = S.qs.filter((q) => soY(q) > this.daLam(si, q)).map((q) => +q.n);
        if (thieu.length) this.hoi(import_app37.A.hoiTrong(thieu, import_app37.A.uiTx("lsTrongNop")));
        else if (!S.qs.length) this.hoi(import_app37.A.hoiNop(TEN[S.k], []));
        else this.sangPhan();
      });
      __publicField(this, "lamLai", () => {
        this.dung();
        this.D = this.moi();
        this.luu();
        this.veDau();
      });
      __publicField(this, "phat", (g) => {
        if (this.dangNghe === g) {
          import_app37.A.tts.stop();
          this.dangNghe = null;
        } else if (this.daNop || this.conNghe(g).con > 0) {
          import_app37.A.tts.stop();
          this.nghe1(g);
        }
        this.ve();
      });
      const SX = this.SX = import_app37.A.mockBuild(T2);
      this.KEY = "itts-mock-" + T2.id;
      this.luotNghe = (SX.find((s) => s.k === "listening") || {}).plays || 2;
      const ky = import_app37.A.examOf(T2);
      this.nhanDe = ky === "TOEIC" ? "TOEIC" : T2.src === "olms" ? ky : (ky === "APTIS" ? "APTIS " : "") + (T2.level || "A2");
      this.coCau = SX.map((x2, i) => i).filter((i) => SX[i].qs.length);
      const D = import_app37.A.mockDraft(T2.id, SX.length);
      this.D = D && Array.isArray(D.ans) ? D : this.moi();
      this.D.fl = this.D.fl || {};
      const x = import_app37.A.PV && import_app37.A.PV.mock;
      if (x && x.id === T2.id) this.D = { ...this.moi(), sec: x.sec, tab: x.tab || 0 };
      this.D.ans.forEach(
        (a) => Object.values(a || {}).forEach((v) => {
          if (!v || typeof v !== "object") return;
          delete v.url;
          v.playing = false;
          if (v.ph && v.ph !== "end") v.ph = "";
        })
      );
    }
    moi() {
      return { fl: {}, sec: -1, left: this.SX.map((s) => s.mins * 60), ans: this.SX.map(() => ({})), played: {}, wb: [], wt: [], tab: 0, rev: 0 };
    }
    get daNop() {
      return this.D.sec >= this.SX.length;
    }
    gk(id) {
      return "a|" + this.T.id + "|" + id;
    }
    dung() {
      import_app37.A.ghi.stop();
      if (this.run) this.run();
      this.run = null;
      import_app37.A.mockSets.clear(this.au);
      import_app37.A.tts.stop();
      this.dangNghe = null;
      this.thoiNoi();
      import_app37.A.qt.stop();
    }
    thoiNoi() {
      if (this.spk && this.spk.t) clearInterval(this.spk.t);
      this.spk = null;
    }
    vao() {
      this.chayGio();
    }
    ra() {
      this.dung();
      this.luu();
    }
    /* ---------- Chấm: luôn theo ý như đề thật, không theo công tắc Chấm từng phần ---------- */
    tra(si, q) {
      return this.D.ans[si][q.n];
    }
    dung1(q, v) {
      if (q.kind === "qt") return !!v && import_app37.A.qt.grade(q.Q, v);
      if (v == null || v === "") return false;
      return q.kind === "fl" ? import_app37.A.mockFill(v, q.ans) : v === q.a;
    }
    /* số ý đúng, số ý đã trả lời của một câu */
    duoc(si, q) {
      const v = this.tra(si, q);
      return q.kind === "qt" ? import_app37.A.qt.raw(q.Q, v || null).r : this.dung1(q, v) ? soY(q) : 0;
    }
    daLam(si, q) {
      const v = this.tra(si, q);
      return q.kind === "qt" ? import_app37.A.qt.filled(q.Q, v) : v != null && v !== "" ? 1 : 0;
    }
    tong(si) {
      return cong4(this.SX[si].qs, soY);
    }
    diem(si) {
      return cong4(this.SX[si].qs, (q) => this.duoc(si, q));
    }
    soLam(si, L = this.SX[si].qs) {
      return cong4(L, (q) => this.daLam(si, q));
    }
    caDe() {
      const { coCau } = this;
      return { ok: cong4(coCau, (i) => this.diem(i)), all: cong4(coCau, (i) => this.tong(i)), lam: cong4(coCau, (i) => this.soLam(i)) };
    }
    tenCham() {
      return this.coCau.map((i) => TEN[this.SX[i].k]).join(", ").replace(/, ([^,]*)$/, " và $1");
    }
    /* ---------- Đồng hồ, chuyển phần ---------- */
    chayGio() {
      if (this.run) this.run();
      this.run = null;
      if (this.D.sec < 0 || this.daNop) return;
      const { D } = this, s = D.sec;
      D.clk = D.clk || [];
      if (!D.clk[s]) D.clk[s] = import_app37.A.clk.make(D.left[s]);
      else if (import_app37.A.clk.resume(D.clk[s])) import_app37.A.clk.warn(this.KEY);
      D.left[s] = import_app37.A.clk.secs(D.clk[s]);
      this.luu();
      const het = () => {
        D.left[s] = 0;
        import_app37.A.toast("Hết giờ phần " + TEN[this.SX[s].k] + ", bài đã được nộp.");
        dongHoiNop();
        this.sangPhan();
      };
      if (D.left[s] <= 0) return het();
      this.nhip();
      this.run = import_app37.A.clk.run(D.clk[s], {
        save: this.luu,
        end: het,
        flag: () => import_app37.A.clk.warn(this.KEY),
        tick: (L) => {
          D.left[s] = L;
          this.nhip();
        }
      });
    }
    /* Xem lại sau khi nộp: đổi phần thì ở nguyên chỗ xem lại, không văng về bảng điểm đầu trang */
    veDau() {
      this.ve();
      if (this.daNop && import_app37.A.rl.dauPhan()) return;
      scrollTo({ top: 0 });
    }
    sangPhan() {
      this.dung();
      this.D.sec++;
      this.D.tab = 0;
      if (this.daNop) this.ketThuc();
      this.luu();
      this.veDau();
      this.chayGio();
    }
    /* Hỏi trước khi nộp; trả lời xong mà hết giờ đã tự sang phần khác thì thôi */
    hoi(p2) {
      const s = this.D.sec;
      p2.then((v) => {
        if (v && this.goc && this.D.sec === s) this.sangPhan();
      });
    }
    ketThuc() {
      const { D, T: T2 } = this, S = import_app37.A.store, { ok, all, lam } = this.caDe(), tong = all || 1;
      D.rev = 0;
      S.addTest({
        id: T2.id,
        title: `Thi thử ${this.nhanDe} · ${T2.title} (${this.tenCham()})`,
        skill: "mock",
        score10: Math.round(ok / tong * 20) / 2,
        ...lam * 2 < tong ? { phan: 1 } : {},
        flags: import_app37.A.clk.sum(D.clk)
      });
      if (D.ans.some((x) => x && Object.keys(x).length) || D.wb.concat(D.wt).some((x) => x && x.trim())) S.markDay();
      this.ghiCauSai();
    }
    /* Sổ câu sai của Thi thử: ghi từng câu chấm tự động đã làm (câu để trống không vào sổ, cùng luật với buổi học, đề luyện) */
    ghiCauSai() {
      const { T: T2, D } = this, W = import_app37.A.wbook;
      if (!W) return;
      this.SX.forEach(
        (S, si) => S.parts.forEach(
          (P, pi) => P.items.forEach((q) => {
            if (!this.daLam(si, q)) return;
            const v = D.ans[si][q.n], base = {
              src: T2.id,
              src_t: T2.title,
              src_o: import_app37.A.MOCKS.indexOf(T2),
              sk: TEN[S.k],
              qn: soCau3(q),
              ty: P.title,
              o: si * 100 + +q.n,
              ex: q.ex,
              ctx: { k: "a2", id: T2.id, si, pi, set: q.set },
              au: S.k === "listening" ? q.audio || P.audio || null : null
            };
            W.note("m", `${T2.id}:${S.k[0].toUpperCase()}${q.n}`, this.dung1(q, v), () => {
              if (q.kind === "qt") return { ...import_app37.A.wbSnap(q.Q, v), ...base };
              if (q.kind === "fl") return { q: q.label + (q.pre || q.suf ? ` (${q.pre || ""}…${q.suf || ""})` : ""), ans: q.ans, u: v || "", ...base };
              if (q.kind === "mt") {
                const L = P.notices.map((x) => x[0]);
                return { q: q.q, opts: P.notices.map((x) => x[0] + " – " + x[1].split("\n")[0]), letters: true, a: L.indexOf(q.a), u: v || "", ...base };
              }
              return { q: q.q || q.wq || `Chỗ trống (${q.n}) trong đoạn văn`, pic: q.pic, opts: q.opts, a: q.a, u: v == null ? "" : q.opts[v], ...base };
            });
          })
        )
      );
      W.save();
    }
    /* ---------- Làm bài ---------- */
    chon(q, v) {
      if (this.daNop) return;
      this.D.ans[this.D.sec][q.n] = v;
      this.luu();
      this.ve();
    }
    danhDau(ma2) {
      const { fl } = this.D;
      if (fl[ma2]) delete fl[ma2];
      else fl[ma2] = 1;
      this.luu();
      this.ve();
    }
    moTab(i) {
      import_app37.A.qt.stop();
      this.D.tab = i;
      this.luu();
      this.veDau();
    }
    xemLai(i) {
      this.D.rev = i;
      this.D.tab = 0;
      this.luu();
      this.ve();
    }
    vietCau(i, t9) {
      this.D.wb[i] = t9;
      this.luu();
      this.ve();
    }
    vietBai(i, t9) {
      this.D.wt[i] = t9;
      this.luu();
      this.ve();
    }
    /* ---------- Nghe ---------- */
    conNghe(g) {
      const nua2 = this.dangNghe !== g && !!this.D.cut && g in this.D.cut;
      return { nua: nua2, con: this.luotNghe - (this.D.played[g] || 0) + (nua2 ? 1 : 0) };
    }
    loi(g) {
      for (const S of this.SX)
        for (const P of S.parts) {
          if (P.g === g) return P.audio || "";
          const q = P.items.concat(P.list).find((x) => x.g === g);
          if (q) return q.audio || "";
        }
      return "";
    }
    /* Đang thi mà phần là bộ câu (TOEIC): hết đoạn tự chờ rồi phát đoạn kế. File không mở được: trả lại lượt nghe */
    nghe1(g) {
      const { D, au } = this, at = D.sec, cut = D.cut = D.cut || {}, nua2 = g in cut && !this.daNop ? cut[g] : null;
      import_app37.A.mockSets.clear(au);
      const xong = () => {
        this.dangNghe = null;
        const hong = import_app37.A.tts.failed;
        if (hetDoan(cut, g, !!hong) && D.played[g] > 0) D.played[g]--;
        this.luu();
        this.ve();
        if (hong || !this.dangThi(at)) return;
        import_app37.A.mockSets.ended(au, this.SX[at].parts, g, D.played, this.luotNghe, (pi, s) => {
          if (!this.dangThi(at)) return;
          const doi = pi !== D.tab;
          D.tab = pi;
          this.nghe1(s.g);
          if (doi) this.veDau();
          else this.ve();
          const el = this.goc.querySelector(`[data-set="${s.g}"]`);
          if (el) el.scrollIntoView({ block: "center", behavior: import_app37.A.calm && import_app37.A.calm() ? "auto" : "smooth" });
        });
      };
      if (!import_app37.A.tts.play(this.loi(g), xong, import_app37.A.tts.EXAM)) return import_app37.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
      this.dangNghe = g;
      if (nua2 == null) D.played[g] = (D.played[g] || 0) + 1;
      if (!this.daNop) nhoCho(cut, g, nua2, () => this.dangNghe === g, this.luu);
      this.luu();
    }
    dangThi(at) {
      return !!this.goc && !this.daNop && this.D.sec === at;
    }
    tuPhat(bat) {
      this.au.off = !bat;
      if (!bat) import_app37.A.mockSets.clear(this.au);
      this.ve();
    }
    /* ---------- Phần Nói: tự luyện theo đồng hồ. id: "<kỹ năng>:<phần>:<câu>" ---------- */
    noi(id, it) {
      const s = this.spk;
      if (!s || s.id !== id) return this.luot(id, it.prep ? "prep" : "speak", it.prep || it.lim, it.lim);
      if (s.phase === "prep") return this.luot(id, "speak", it.lim, it.lim);
      this.hetNoi();
    }
    luot(id, phase, giay, lim) {
      if (phase === "speak") import_app37.A.ghi.start(this.gk(id));
      else import_app37.A.ghi.stop();
      this.thoiNoi();
      const s = { id, phase, time: giay };
      s.t = setInterval(() => {
        s.time--;
        if (s.time > 0) this.nhip();
        else if (phase === "prep") this.luot(id, "speak", lim, lim);
        else this.hetNoi();
      }, 1e3);
      this.spk = s;
      this.ve();
    }
    hetNoi() {
      this.thoiNoi();
      import_app37.A.ghi.stop(() => this.goc && this.ve());
      this.ve();
    }
    /* ---------- Mảnh dùng chung còn là chuỗi HTML: thanh số câu, câu hỏi của qt.js ---------- */
    cauQT(o2) {
      const k = o2.closest("[data-mq]"), si = this.D.sec;
      if (!k || this.daNop || si < 0) return null;
      const ma2 = k.dataset.mq;
      for (const P of this.SX[si].parts) {
        const q = P.list.find((x) => String(x.n) === ma2);
        if (q) return { ma: ma2, Q: q.Q, v: this.D.ans[si][ma2] = this.D.ans[si][ma2] || import_app37.A.qt.fresh(q.Q) };
      }
      return null;
    }
    bam(b) {
      const d = b.dataset;
      if (d.go != null) {
        if (+d.go !== this.D.tab) import_app37.A.qt.stop();
        this.D.tab = +d.go;
        this.luu();
        this.ve();
        return import_app37.A.rl.jump(this.goc.querySelector("[data-rlwrap]"), d.gon);
      }
      if (d.qa == null || d.qi == null) return;
      const x = this.cauQT(b);
      if (!x) return;
      const dd = Object.assign({}, d), si = this.D.sec;
      if (d.qa === "rrec") this.dangNghe = null;
      import_app37.A.qt.click(x.Q, x.v, d, () => {
        if (!this.dangThi(si)) return;
        this.luu();
        this.ve();
      });
      this.luu();
      this.ve();
      import_app37.A.qt.refocus(this.goc.querySelector(`[data-mq="${x.ma}"]`), dd);
    }
    goChu(o2) {
      if (!o2.dataset || o2.dataset.qin == null) return;
      const x = this.cauQT(o2);
      if (!x) return;
      import_app37.A.qt.input(x.Q, x.v, o2);
      this.luu();
      if (o2.tagName !== "SELECT") return this.nhip("go");
      const qb = o2.dataset.qb;
      this.ve();
      const f = this.goc.querySelector(`[data-mq="${x.ma}"] select[data-qb="${qb}"]`);
      if (f) f.focus({ preventScroll: true });
    }
  };

  // man/thi-thu/mayVstep.ts
  var import_app38 = __toESM(require_app());
  var nua = (x) => Math.round(x * 2) / 2;
  var demDung2 = (I, p2) => I.filter((q, i) => p2[i] === q.a).length;
  var MayVstep = class extends May {
    constructor(T2) {
      super();
      __publicField(this, "T", T2);
      __publicField(this, "LI");
      __publicField(this, "RI");
      __publicField(this, "S", import_app38.A.mockSecs());
      __publicField(this, "KL");
      __publicField(this, "D");
      __publicField(this, "dangNghe", null);
      __publicField(this, "sp", null);
      __publicField(this, "run", null);
      __publicField(this, "KEY");
      __publicField(this, "luu", () => {
        try {
          localStorage.setItem(this.KEY, JSON.stringify(this.D));
        } catch (e) {
        }
      });
      __publicField(this, "batDau", () => {
        this.D.sec = 0;
        this.D.tab = 0;
        this.luu();
        this.veDau();
        this.chayGio();
      });
      __publicField(this, "nopPhan", () => {
        const { D, T: T2 } = this;
        if (D.sec === 2)
          return this.hoi(
            import_app38.A.hoiNop(
              "Viết",
              T2.W.map((w, i) => ({ w, n: import_app38.A.words(D.texts[i]) })).filter((x) => x.n < x.w.min).map((x) => import_app38.A.uiTx("nopViet", { ten: x.w.task, n: x.n, min: x.w.min }))
            )
          );
        const p2 = D.sec ? D.pR : D.pL, trong = (D.sec ? this.RI : this.LI).map((q, i) => i in p2 ? 0 : i + 1).filter(Boolean);
        if (trong.length) this.hoi(import_app38.A.hoiTrong(trong, import_app38.A.uiTx("lsTrongNop")));
        else this.sangPhan();
      });
      __publicField(this, "lamLai", () => {
        this.dung();
        this.D = this.moi();
        this.luu();
        this.veDau();
      });
      /* ---------- Phần Nói ---------- */
      __publicField(this, "noi", () => {
        const s = this.T.S[this.D.st], sp = this.sp;
        if (!sp) return this.luot(s.prep ? "prep" : "speak", s.prep || s.lim);
        if (sp.phase !== "speak") return this.luot("speak", s.lim);
        clearInterval(sp.t);
        this.het({ phase: "end", time: sp.time, cut: 1 });
      });
      __publicField(this, "cauNoiSau", () => {
        const { D } = this, S = this.T.S;
        if (D.st < S.length - 1) {
          import_app38.A.ghi.stop();
          this.thoiNoi();
          D.st++;
          this.luu();
          return this.ve();
        }
        const con = S.filter((x, i) => !(D.noi || {})[i]).length;
        if (this.sp && this.sp.phase === "speak") this.noi();
        this.hoi(import_app38.A.hoiNop("Nói", con ? [import_app38.A.uiTx("nopNoi", { n: con })] : []));
      });
      this.LI = import_app38.A.mockItems.L(T2);
      this.RI = import_app38.A.mockItems.R(T2);
      this.KL = "m:" + T2.id + ":l";
      this.KEY = "itts-mock-" + T2.id;
      const D = import_app38.A.mockDraft(T2.id) || this.moi();
      D.tm = D.tm || this.moi().tm;
      D.fl = D.fl || {};
      this.D = D;
      const x = import_app38.A.PV && import_app38.A.PV.mock;
      if (x && x.id === T2.id) this.D = { ...this.moi(), sec: x.sec, tab: x.tab || 0, st: x.st || 0 };
    }
    moi() {
      return {
        fl: {},
        sec: -1,
        left: this.S.map((s) => s.mins * 60),
        pL: {},
        pR: {},
        played: {},
        texts: ["", ""],
        tab: 0,
        st: 0,
        self: {},
        at: null,
        tm: { L: import_app38.A.tm.blank(), R: import_app38.A.tm.blank(), tab: { R: [0, 0, 0, 0], W: [0, 0] }, mk: 0 }
      };
    }
    get daNop() {
      return this.D.sec === 4;
    }
    gk(i) {
      return "m|" + this.T.id + "|" + i;
    }
    /* Số giây đã dùng của một phần; cộng dồn thời gian cho bài đọc, bài viết đang mở */
    daDung(s) {
      return this.S[s].mins * 60 - this.D.left[s];
    }
    tinhGio() {
      const { D } = this, s = D.sec;
      if (s !== 1 && s !== 2) return;
      const e = this.daDung(s), B = D.tm.tab[s === 1 ? "R" : "W"], t9 = D.tab || 0;
      B[t9] = (B[t9] || 0) + Math.max(0, e - (D.tm.mk || 0));
      D.tm.mk = e;
      if (s === 1) import_app38.A.tm.mark(D.tm.R, e);
    }
    dung() {
      import_app38.A.ghi.stop();
      if (this.run) this.run();
      this.run = null;
      import_app38.A.tts.stop();
      this.dangNghe = null;
      this.thoiNoi();
    }
    thoiNoi() {
      if (this.sp && this.sp.t) clearInterval(this.sp.t);
      this.sp = null;
    }
    vao() {
      this.chayGio();
    }
    ra() {
      this.dung();
      this.luu();
    }
    /* ---------- Điểm ---------- */
    dungL() {
      return demDung2(this.LI, this.D.pL);
    }
    dungR() {
      return demDung2(this.RI, this.D.pR);
    }
    diemL() {
      return nua(this.dungL() / Math.max(1, this.LI.length) * 10);
    }
    diemR() {
      return nua(this.dungR() / Math.max(1, this.RI.length) * 10);
    }
    /* Điểm tổng: có khi đã tự chấm Viết, Nói */
    diemTong() {
      const { W, S } = this.D.self;
      return W != null && S != null ? nua((this.diemL() + this.diemR() + W + S) / 4) : null;
    }
    soLam() {
      return Object.keys(this.D.pL).length + Object.keys(this.D.pR).length;
    }
    /* ---------- Đồng hồ, chuyển phần ---------- */
    chayGio() {
      if (this.run) this.run();
      this.run = null;
      const { D } = this, s = D.sec;
      if (s < 0 || s > 2) return;
      D.clk = D.clk || [];
      if (!D.clk[s]) D.clk[s] = import_app38.A.clk.make(D.left[s]);
      else if (import_app38.A.clk.resume(D.clk[s])) import_app38.A.clk.warn(this.KEY);
      D.left[s] = import_app38.A.clk.secs(D.clk[s]);
      this.luu();
      const het = () => {
        D.left[s] = 0;
        import_app38.A.toast("Hết giờ phần " + this.S[s].name + ", bài đã được nộp.");
        dongHoiNop();
        this.sangPhan();
      };
      if (D.left[s] <= 0) return het();
      this.nhip();
      this.run = import_app38.A.clk.run(D.clk[s], {
        save: this.luu,
        end: het,
        flag: () => import_app38.A.clk.warn(this.KEY),
        tick: (L) => {
          D.left[s] = L;
          this.nhip();
        }
      });
    }
    /* Xem lại sau khi nộp: đổi phần thì ở nguyên chỗ xem lại, không văng về bảng điểm đầu trang */
    veDau() {
      this.ve();
      if (this.daNop && import_app38.A.rl.dauPhan()) return;
      scrollTo({ top: 0 });
    }
    sangPhan() {
      const { D } = this;
      this.dung();
      this.tinhGio();
      D.sec++;
      D.tab = 0;
      D.tm.mk = 0;
      if (D.sec === 4) this.ketThuc();
      this.luu();
      this.veDau();
      this.chayGio();
    }
    /* Hỏi trước khi nộp một phần; trả lời xong mà hết giờ đã tự sang phần khác thì thôi */
    hoi(p2) {
      const s = this.D.sec;
      p2.then((v) => {
        if (v && this.goc && this.D.sec === s) this.sangPhan();
      });
    }
    ketThuc() {
      const { D, T: T2, LI, RI } = this, S = import_app38.A.store, lam = this.soLam();
      D.at = (/* @__PURE__ */ new Date()).toISOString();
      D.rev = "L";
      S.addTest({
        id: T2.id,
        title: "Thi thử · " + T2.title + " (Nghe + Đọc)",
        skill: "mock",
        att: D.at,
        score10: nua((this.diemL() + this.diemR()) / 2),
        ...lam * 2 < LI.length + RI.length ? { phan: 1 } : {},
        flags: import_app38.A.clk.sum(D.clk)
      });
      if (lam) S.markDay();
      if (!import_app38.A.wbook) return;
      const W = import_app38.A.wbook, base = { src: T2.id, src_t: T2.title, src_o: import_app38.A.MOCKS.indexOf(T2) };
      const ghi2 = (I, p2, k, them) => I.forEach((q, i) => {
        if (p2[i] == null) return;
        W.note("m", `${T2.id}:${k}${i}`, p2[i] === q.a, () => ({ q: q.q, opts: q.opts, a: q.a, u: q.opts[p2[i]], ex: q.ex, qn: i + 1, ...them(q, i), ...base }));
      });
      ghi2(LI, D.pL, "L", (q, i) => ({ au: q.audio || this.loi(q.g), sk: "Nghe", ty: "Part " + q.part, o: i }));
      ghi2(RI, D.pR, "R", (q, i) => ({ ctx: { k: "mr", id: T2.id, pass: q.pass }, sk: "Đọc", ty: "Passage " + (q.pass + 1), o: 100 + i }));
      W.save();
    }
    /* Tự chấm Viết, Nói xong: điểm ở Tiến độ, lịch sử theo đúng điểm tổng đang hiện ở màn kết quả */
    tuCham(k, v) {
      const { D, T: T2 } = this;
      D.self[k] = v === "" ? void 0 : +v;
      const t9 = import_app38.A.store.get().tests.find((x) => x.id === T2.id && x.att && x.att === D.at), all = this.diemTong();
      if (t9) {
        t9.score10 = all != null ? all : nua((this.diemL() + this.diemR()) / 2);
        t9.title = "Thi thử · " + T2.title + (all != null ? "" : " (Nghe + Đọc)");
      }
      this.luu();
      this.ve();
    }
    /* ---------- Làm bài ---------- */
    chon(k, i, v) {
      const { D } = this, s = k === "L" ? 0 : 1, p2 = k === "L" ? D.pL : D.pR;
      if (D.sec !== s) return;
      import_app38.A.tm.pick(D.tm[k], i, v, p2[i], this.daDung(s));
      p2[i] = v;
      this.luu();
      this.ve();
    }
    danhDau(ma2) {
      const { fl } = this.D;
      if (fl[ma2]) delete fl[ma2];
      else fl[ma2] = 1;
      this.luu();
      this.ve();
    }
    moTab(i) {
      if (!this.daNop) this.tinhGio();
      this.D.tab = i;
      this.luu();
      this.veDau();
    }
    xemLai(k) {
      this.D.rev = k;
      this.D.tab = 0;
      this.luu();
      this.ve();
    }
    viet(t9) {
      this.D.texts[this.D.tab || 0] = t9;
      this.luu();
      this.ve();
    }
    /* Đoạn nghe theo mã: "p1-<câu>", "p2-<bài>", "p3-<bài>": file ghi âm hoặc lời cho máy đọc */
    loi(g) {
      const [p2, i] = g.split("-"), L = this.T.L;
      return p2 === "p1" ? L.p1[+i][0] : (p2 === "p2" ? L.p2 : L.p3)[+i].audio;
    }
    /* Lời thoại để xem sau khi nộp. Đoạn chưa có lời thoại thì chỉ có câu chứa đáp án (ev) */
    thoai(g) {
      const [p2, i] = g.split("-"), L = this.T.L;
      return import_app38.A.qt.scriptOf(p2 === "p1" ? this.LI.find((q) => q.g === g) : (p2 === "p2" ? L.p2 : L.p3)[+i]);
    }
    /* Đoạn nghe dở (tải lại trang, rời trang, mất mạng giữa chừng): bấm là nghe tiếp */
    ngheDo(g) {
      return !this.daNop && this.dangNghe !== g && !!this.D.cut && g in this.D.cut;
    }
    phat(g) {
      const { D } = this, tu = this.ngheDo(g) ? D.cut[g] : null;
      if (this.dangNghe === g) {
        import_app38.A.tts.stop();
        this.dangNghe = null;
      } else if (!D.played[g] || tu != null || this.daNop) {
        import_app38.A.tts.stop();
        const thi = !this.daNop, cut = D.cut = D.cut || {};
        const xong = () => {
          this.dangNghe = null;
          if (thi) {
            if (hetDoan(cut, g, !!import_app38.A.tts.failed)) delete D.played[g];
            this.luu();
          }
          this.ve();
        };
        if (import_app38.A.tts.play(this.loi(g), xong, import_app38.A.tts.EXAM)) {
          this.dangNghe = g;
          if (thi) {
            D.played[g] = 1;
            nhoCho(cut, g, tu, () => this.dangNghe === g, this.luu);
          }
          this.luu();
        } else import_app38.A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
      }
      this.ve();
    }
    luot(phase, giay) {
      const { D } = this;
      this.thoiNoi();
      if (phase === "speak") {
        (D.noi = D.noi || {})[D.st] = 1;
        this.luu();
        import_app38.A.ghi.start(this.gk(D.st));
      } else import_app38.A.ghi.stop();
      const sp = { phase, time: giay };
      sp.t = setInterval(() => {
        sp.time--;
        if (sp.time > 0) return this.nhip();
        clearInterval(sp.t);
        if (phase === "prep") this.luot("speak", this.T.S[D.st].lim);
        else this.het({ phase: "end", time: 0 });
      }, 1e3);
      this.sp = sp;
      this.ve();
    }
    het(sp) {
      this.sp = sp;
      import_app38.A.ghi.stop(() => this.goc && this.ve());
      this.ve();
    }
    /* Thanh số câu (A.rl.nav): tới đúng phần chứa câu đó */
    bam(b) {
      const d = b.dataset, { D } = this;
      if (d.lgo != null) {
        D.tab = this.LI[+d.lgo].part - 1;
        this.ve();
        import_app38.A.rl.jump(this.goc.querySelector("[data-rlwrap]"), d.lgo);
      } else if (d.rgo != null) {
        const p2 = this.RI[+d.rgo].pass;
        if (p2 !== (D.tab || 0)) this.tinhGio();
        D.tab = p2;
        this.ve();
        import_app38.A.rl.jump(this.goc.querySelector("[data-rlwrap]"), d.rgo);
      }
    }
  };

  // man/thi-thu/ThiNhieuPhan.tsx
  var import_app41 = __toESM(require_app());
  var import_chung37 = __toESM(require_chung());
  var import_html24 = __toESM(require_html());

  // man/thi-thu/BoCau.tsx
  var import_app40 = __toESM(require_app());
  var import_html23 = __toESM(require_html());

  // man/thi-thu/chung.tsx
  var import_app39 = __toESM(require_app());
  var import_chung35 = __toESM(require_chung());
  var import_html22 = __toESM(require_html());
  var import_jsx_runtime34 = __toESM(require_jsx_runtime());
  function ThanhThi({
    M,
    T: T2,
    tren,
    ten,
    nay,
    cachLam,
    con,
    tong
  }) {
    const xong = nay >= ten.length, dang = nay >= 0 && !xong;
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
      ThanhDe,
      {
        ve: import_app39.A.url.khoThi(import_app39.A.examOf(T2)),
        nhan: xong ? "Về danh sách đề" : "Thoát (bài làm được giữ lại)",
        chan: dang ? "Bài làm được lưu, nhưng đồng hồ vẫn chạy như phòng thi thật. Hết giờ, phần đang làm sẽ tự nộp." : void 0,
        chanTen: "Bạn đang thi, thoát ra?",
        tren,
        ten: T2.title,
        baoLoi: { where: T2.title, key: "MOCKS", path: [import_app39.A.MOCKS.indexOf(T2)], ask: true },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(BuocThi, { ten, nay }),
          dang && cachLam && import_app39.A.hintBtn ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_html22.Html, { h: import_app39.A.hintBtn(cachLam) }) : null,
          dang && con ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(GioLam, { M, con, thap: 120, tong, chu: (0, import_app39.chu)("mkConLai", "còn lại phần {ten}").replace("{ten}", ten[nay]) }) : xong ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "tag t-grn", children: "Đã nộp bài" }) : null
        ]
      }
    );
  }
  function TruocThi({
    T: T2,
    nhan,
    phu,
    phan: phan2,
    luuY,
    batDau
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "exam", style: cot(760), children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "card pad stack mk-intro items-start", children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_chung35.Be, { mood: "happy", s: 88 }),
      nhan ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "tag t-grn", children: nhan }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("h2", { children: T2.title }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: "muted", children: phu }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "mk-rows grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-2.5 w-full [&:has(>:nth-child(5):last-child)]:grid-cols-[repeat(5,1fr)] max-860:[&:has(>:nth-child(5):last-child)]:grid-cols-[1fr_1fr] [&_span:last-child]:text-13 [&_span:last-child]:text-mute", children: phan2.map((x, i) => {
        const m = import_app39.A.skMeta(x.k);
        return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_chung35.Icon, { ve: m.icon, s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("b", { children: `${i + 1}. ${m.name}` }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: x.chu })
        ] }, i);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "eyebrow", children: "Lưu ý khi thi" }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("ul", { className: "mk-ul", children: luuY.map((x) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("li", { children: x }, x)) }),
      import_app39.A.examHow ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("details", { className: "mk-how flex flex-col gap-2 w-full [&>summary]:cursor-pointer [&>summary]:font-semibold [&>summary]:min-h-7", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("summary", { children: import_app39.A.uiTx("mkHow") }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_html22.Html, { h: import_app39.A.examHow(T2) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "row clk-acts justify-start gap-2.5 flex-wrap max-760:sticky max-760:bottom-0 max-760:z-2 max-760:w-full max-760:bg-card max-760:-mx-1 max-760:my-0 max-760:px-1 max-760:pt-2.5 max-760:pb-[calc(10px_+_env(safe-area-inset-bottom))]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("a", { className: "btn b-o", href: import_app39.A.url.khoThi(import_app39.A.examOf(T2)), children: "Hủy" }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { className: "btn b-r", "data-act": "start", onClick: batDau, children: "Bắt đầu thi" })
      ] })
    ] }) });
  }
  function ODiem({ k, so: so2, children }) {
    const m = import_app39.A.skMeta(k);
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "mk-sc flex flex-col gap-1 p-3.5 border border-line rounded-14 bg-card [&_b]:text-28", children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "ico", style: { background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_chung35.Icon, { ve: m.icon, s: 18 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { children: m.name }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("b", { children: so2 }),
      children
    ] });
  }
  function NgheLai({
    g,
    dang,
    ten,
    mo: mo2,
    cls,
    phat,
    chuMo,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(ONghe, { ma: g, dang, nhan: `${dang ? "Dừng" : "Nghe lại"} ${ten}`, ten, bam: () => phat(g), children: dang ? "Đang phát…" : "Nghe lại không giới hạn" }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("details", { className: "mk-tr", open: mo2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("summary", { children: `${chuMo || "Xem lời thoại"} · ${ten}` }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "transcript" + (cls ? " " + cls : ""), children })
      ] })
    ] });
  }
  var LoiGiai = ({ dung, dap, ex, trong }) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_html22.Html, { h: import_app39.A.rl.explain(dung, dap, ex, trong) });
  var VaoSoSai = ({ id, chu: chu23 }) => import_app39.A.wbook && import_app39.A.wbook.count("m", id) ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "ws-res flex items-center gap-3 flex-wrap px-4 py-3 rounded-14 bg-redT", children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_html22.Html, { h: import_app39.A.wbook.link("m", id) }),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "muted", children: chu23 })
  ] }) : null;
  var HangTab = ({ kieu: kieu6, ds, nay, mo: mo2 }) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "mk-tabs", children: ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("button", { ...{ ["data-" + kieu6]: x.ma }, "aria-pressed": x.ma === nay, onClick: () => mo2(x.ma), children: x.ten }, x.ma)) });

  // man/thi-thu/BoCau.tsx
  var import_jsx_runtime35 = __toESM(require_jsx_runtime());
  var soBo = (s) => s.items.length > 1 ? `${s.items[0].n}–${s.items[s.items.length - 1].n}` : String(s.items[0].n);
  var coNghe = (s) => !!(s.audio || s.tr);
  function NgheBo({ M, s }) {
    const ten = import_app40.A.uiTx(s.items.length > 1 ? "tsNghe2" : "tsNghe", { cau: soBo(s) }), dang = M.dangNghe === s.g;
    if (M.daNop)
      return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(NgheLai, { g: s.g, dang, ten, cls: "ts-tr", phat: M.phat, children: /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_html23.Html, { h: import_app40.A.mockSets.lines(s.tr) }) });
    const { nua: nua2, con } = M.conNghe(s.g);
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(ONghe, { ma: s.g, dang, hinh: dang ? "volume" : void 0, khoa: con <= 0 || dang, nhan: ten, ten, bam: () => M.phat(s.g), children: dang ? "Đang phát…" : nua2 ? import_app40.A.uiTx("tsCut") : con > 0 ? import_app40.A.uiTx("tsPlay", { n: con }) : import_app40.A.uiTx("tsHeard") });
  }
  function Chon2({ M, si, q }) {
    const v = M.tra(si, q), done = M.daNop, hien = done || !q.heard;
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "opts a2-opts" + (hien ? q.opts.length === 4 ? " ts-4" : "" : " ts-abc"), children: q.opts.map((o2, k) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(
        "button",
        {
          className: "opt " + (done ? k === q.a ? "good" : v === k ? "bad" : "" : v === k ? "sel" : ""),
          "data-a": `${q.n}:${k}`,
          disabled: done,
          "aria-pressed": done ? void 0 : v === k,
          "aria-label": hien ? void 0 : `Câu ${q.n}, đáp án ${"ABCD"[k]}`,
          onClick: () => M.chon(q, k),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { className: "key", children: "ABCD"[k] }),
            hien ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { children: o2 }) : null
          ]
        },
        k
      )) }),
      done ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(LoiGiai, { dung: v === q.a, dap: "ABCD"[q.a], ex: q.ex, trong: v == null }) : null
    ] });
  }
  function BaiDoc2({ M, si, s }) {
    const doan2 = (t9) => t9.split(/\(\((\d+)\)\)/).map((x, i) => {
      if (!(i % 2)) return x;
      const q = s.items[+x - 1];
      if (!q) return `((${x}))`;
      const v = M.tra(si, q), o2 = v != null ? q.opts[v] : M.daNop ? q.opts[q.a] : "";
      return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("mark", { className: "a2-gap" + (v != null ? " on" : ""), children: `(${q.n}) ${o2 || "______"}` }, i);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "flex flex-col gap-3", children: s.docs.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "card pad ts-doc", children: [
      d.h ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("b", { className: "text-15", children: d.h }) : null,
      (d.text || []).map((p2, j) => /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { children: doan2(p2) }, j))
    ] }, i)) });
  }
  function MotBo({ M, si, s }) {
    const cau = (q) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(DauCau2, { M, si, q, chu: q.q }),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Chon2, { M, si, q })
    ] }), ruot = /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      coNghe(s) ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(NgheBo, { M, s }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_html23.Html, { h: import_app40.A.mockSets.hinh(s) }),
      s.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "ts-q" + (q.heard && !M.daNop ? " ts-h" : ""), ...theCau(q.n), children: cau(q) }, q.n))
    ] });
    if (s.docs)
      return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("section", { className: "flex flex-col gap-2.5", "data-set": s.g, children: [
        /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("h3", { className: "sec-h mx-0 mt-2 mb-0 text-18", children: import_app40.A.uiTx(s.items.length > 1 ? "tsCau2" : "tsCau", { cau: soBo(s) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-4 [align-items:start] max-860:grid-cols-[minmax(0,1fr)]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(BaiDoc2, { M, si, s }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "card eq flex flex-col gap-4", children: ruot })
        ] })
      ] });
    if (s.items.length > 4)
      return s.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("article", { className: "card eq a2-q px-4 py-3 [&_h4]:text-15" + import_app40.A.rl.cur(khoaDoc(M, si), q.n), ...theCau(q.n), children: cau(q) }, q.n));
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("article", { className: "card eq flex flex-col gap-4", "data-set": s.g, children: ruot });
  }
  function ChoPhat({ M }) {
    useNhip(M);
    const { au } = M;
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "flex items-center gap-2 flex-wrap text-15 font-semibold", id: "ts-next", children: au.t ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { role: "status", children: import_app40.A.uiTx("tsWait", { cau: au.name, giay: au.left }) }),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("button", { className: "btn btn-sm b-o", "data-tsact": "now", onClick: () => au.go && au.go(), children: import_app40.A.uiTx("tsNow") }),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
        "button",
        {
          className: "btn btn-sm b-o",
          "data-tsact": "hold",
          onClick: () => {
            import_app40.A.mockSets.clear(au);
            M.nhip();
          },
          children: import_app40.A.uiTx("tsHold")
        }
      )
    ] }) : null });
  }
  function BoCau({ M, si, P }) {
    const L = P._sets;
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      !M.daNop && L.some(coNghe) ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "card pad flex items-center justify-between gap-y-2.5 gap-x-4 flex-wrap px-4.5 py-3 min-h-15.5 sticky top-[calc(var(--rl-top,60px)_+_var(--ghim,0px)_+_4px)] z-3 max-700:static [@media(max-height:760px)]:static max-700:px-3.5 max-700:py-2.5", id: "ts-auto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("label", { className: "flex items-center gap-2.5 text-15 cursor-pointer [&_input]:w-5 [&_input]:h-5 [&_input]:[accent-color:var(--red)] [&_input]:flex-none", children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("input", { type: "checkbox", "data-tsauto": "", checked: !M.au.off, onChange: (e) => M.tuPhat(e.target.checked) }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { children: import_app40.A.uiTx("tsAuto") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(ChoPhat, { M })
      ] }) : null,
      L.map((s) => /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(MotBo, { M, si, s }, s.g))
    ] });
  }

  // man/thi-thu/ThiNhieuPhan.tsx
  var import_jsx_runtime36 = __toESM(require_jsx_runtime());
  var dongTab = (M, si) => Math.min(M.D.tab || 0, M.SX[si].parts.length - 1);
  var khoaDoc = (M, si) => `a2:${M.T.id}:${si}:${M.D.tab || 0}`;
  function DauCau2({
    M,
    si,
    q,
    chu: chu23,
    hl = null
  }) {
    const v = M.tra(si, q), ma2 = si + ":" + q.n, k = M.SX[si].k;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "eq-h", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h4", { children: `${q.n}.${chu23 ? " " + chu23 : ""}` }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "rl-acts", children: M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        import_html24.Html,
        {
          h: import_app41.A.rl.chip(hl) + import_app41.A.askCtx(
            {
              where: `Thi thử · ${M.T.title} · ${TEN[k]} câu ${q.n}`,
              part: k,
              q: chu23 || q.q || "",
              mine: v == null || v === "" ? "Bỏ trống" : q.opts ? import_app41.A.optTxt(q.opts, v) : String(v),
              right: q.opts ? import_app41.A.optTxt(q.opts, q.a) : "",
              opts: q.opts
            },
            "sm"
          )
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(NutDanhDau, { ma: ma2, bat: !!M.D.fl[ma2], bam: () => M.danhDau(ma2) }) })
    ] });
  }
  function ChonABCD({ M, si, q }) {
    const v = M.tra(si, q);
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        PhuongAn,
        {
          opts: q.opts,
          cls: "a2-opts",
          chon: v,
          dung: M.daNop ? q.a : void 0,
          khoa: (k) => ({ "data-a": `${q.n}:${k}` }),
          bam: (k) => M.chon(q, k)
        }
      ),
      M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        LoiGiai,
        {
          dung: v === q.a,
          dap: "ABCD"[q.a],
          ex: q.ex,
          trong: v == null
        }
      ) : null
    ] });
  }
  function DoanNghe({
    M,
    g,
    loi: loi2,
    ten
  }) {
    if (!M.daNop) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(NgheLai, { g, dang: M.dangNghe === g, ten, phat: M.phat, children: loi2 });
  }
  var TheNghe = ({ M, P }) => M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("article", { className: "card eq", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DoanNghe, { M, g: P.g, loi: import_app41.A.qt.scriptOf(P), ten: P.title }) }) : null;
  function doanCua(P) {
    if (P.type === "sets") return [];
    if (P.audio || P.type === "mcq1" || P.type === "fill" && !P.docs)
      return [
        {
          g: P.g,
          ten: P.title,
          nhan: "Nghe " + P.title,
          cau: P.items.map((q) => q.n)
        }
      ];
    return (P.type === "qt" ? P.list : P.items).flatMap((q) => {
      if (!q.audio || !q.g) return [];
      const ten = q.kind === "sf" ? import_app41.A.qt.name(q.Q.kind) : "Câu " + soCau3(q);
      return [{ g: q.g, ten, nhan: "Nghe " + ten, cau: [q.n] }];
    });
  }
  function TheQT({ M, si, q }) {
    const done = M.daNop, Q2 = q.Q, v = M.tra(si, q) || import_app41.A.qt.fresh(Q2), tu = q.kind === "sf", ten = import_app41.A.qt.name(Q2.kind), de = Q2.p || Q2.instr || "", ma2 = si + ":" + q.n, n = soCau3(q);
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
      "article",
      {
        className: "card eq" + import_app41.A.rl.cur(khoaDoc(M, si), q.n),
        ...theCau(q.n),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "eq-h", hidden: Q2.kind === "mw" && !de, children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h4", { children: tu ? de || ten : `${n}.${de ? " " + de : ""}` }),
            tu ? null : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "rl-acts", children: done ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
              import_html24.Html,
              {
                h: import_app41.A.askCtx(
                  {
                    where: `Thi thử · ${M.T.title} · ${TEN[M.SX[si].k]} câu ${n}`,
                    part: M.SX[si].k,
                    q: de || ten,
                    mine: M.daLam(si, q) ? import_app41.A.qt.userText(Q2, v) : "Bỏ trống",
                    right: import_app41.A.qt.answerText(Q2)
                  },
                  "sm"
                )
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
              NutDanhDau,
              {
                ma: ma2,
                bat: !!M.D.fl[ma2],
                bam: () => M.danhDau(ma2)
              }
            ) })
          ] }),
          q.audio ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            DoanNghe,
            {
              M,
              g: q.g,
              loi: import_app41.A.qt.scriptOf(q),
              ten: tu ? ten : "Câu " + n
            }
          ) : null,
          Q2.ctx ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sent ctx", children: Q2.ctx }) : null,
          Q2.s && !import_app41.A.qt.ownsS(Q2.kind) ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sent", children: Q2.s }) : null,
          Q2.img ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "pic pic-img", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("img", { src: import_app41.A.tep(Q2.img), alt: "", loading: "lazy" }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            KhungCau,
            {
              "data-mq": q.n,
              lan: 0,
              h: import_app41.A.qt.body(Q2, v, {
                checked: done,
                exam: !done,
                qi: "",
                n0: tu ? 0 : +q.n - 1
              })
            }
          ),
          done && !tu ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(KetQuaQT, { M, si, q }) : null,
          done && tu ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(CauMau, { chu: Q2.sample }) : null
        ]
      }
    );
  }
  function KetQuaQT({ M, si, q }) {
    const Q2 = q.Q, g = M.duoc(si, q), w = soY(q), du2 = g === w, x = import_app41.A.qt.EXT[Q2.kind];
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: `fb ${du2 ? "ok" : g ? "some" : "no"} qx`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "fbs-res", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung37.Icon, { ve: du2 ? "check" : g ? "info" : "x", s: 18 }),
        " ",
        du2 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: "Chính xác" + (w > 1 ? `, đúng cả ${w} ý` : "") }) : M.daLam(si, q) ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: import_app41.A.qt.noText(Q2, M.tra(si, q)) }) : x && x.partial ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: "Bỏ trống. " + import_app41.A.uiTx("qxFix") }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("span", { children: [
          "Bỏ trống. Đáp án đúng: ",
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: import_app41.A.qt.answerText(Q2) })
        ] })
      ] }),
      Q2.ex ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "qx-say", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung37.Be, { mood: du2 ? "ok" : "think", s: 36 }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: import_app41.A.buddyName() }),
          ": " + Q2.ex
        ] })
      ] }) : null
    ] });
  }
  function DoanTrong({ M, si, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "kd-trai kd-bai rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "passage a2-pass", tabIndex: 0, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { children: String(P.text).split(/(\(\d+\) ___)/).map((t9, i) => {
      const m = i % 2 ? P.items[parseInt(t9.slice(1)) - 1] : null;
      if (!m) return t9;
      const v = M.tra(si, m);
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("mark", { className: "a2-gap" + (v != null ? " on" : ""), children: `(${m.n}) ${v != null ? m.opts[v] : "______"}` }, i);
    }) }) }) });
  }
  function DienDoan({ M, si, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_jsx_runtime36.Fragment, { children: P.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
      "article",
      {
        className: "card eq a2-q a2-1h px-4 py-3 [&_h4]:text-15" + import_app41.A.rl.cur(khoaDoc(M, si), q.n),
        ...theCau(q.n),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DauCau2, { M, si, q }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(ChonABCD, { M, si, q })
        ]
      },
      q.n
    )) });
  }
  function GhepThongBao({ M, si, P }) {
    const N = P.notices;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2.5", children: N.map((x) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
        "div",
        {
          className: "a2-notice flex gap-2.5 items-start px-3.5 py-3 border-[1.5px] border-line2 rounded-12 bg-card",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: x[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: x[1] })
          ]
        },
        x[0]
      )) }),
      P.items.map((q) => {
        const v = M.tra(si, q);
        return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
          "article",
          {
            className: "card eq a2-q px-4 py-3 [&_h4]:text-15" + import_app41.A.rl.cur(khoaDoc(M, si), q.n),
            ...theCau(q.n),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DauCau2, { M, si, q, chu: q.q }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "a2-letters flex gap-1.5 flex-wrap", children: N.map(([l]) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
                "button",
                {
                  className: M.daNop ? l === q.a ? "good" : v === l ? "bad" : "" : v === l ? "sel" : "",
                  "data-m": `${q.n}:${l}`,
                  disabled: M.daNop,
                  onClick: () => M.chon(q, l),
                  children: l
                },
                l
              )) }),
              M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
                LoiGiai,
                {
                  dung: v === q.a,
                  dap: q.a,
                  ex: q.ex,
                  trong: v == null
                }
              ) : null
            ]
          },
          q.n
        );
      })
    ] });
  }
  function DienMau({ M, si, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "card pad flex flex-col gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "eyebrow", children: P.formTitle || "Notes" }),
      (P.given || []).map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "a2-fill given", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("label", { children: g[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "a2-in flex items-center gap-2 text-15", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("i", { children: g[1] }) })
      ] }, "g" + i)),
      P.items.map((q) => {
        const v = M.tra(si, q) || "", ok = M.dung1(q, v);
        return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "a2-fill", ...theCau(q.n), children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("label", { htmlFor: "f" + q.n, children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: q.n + "." }),
            " " + q.label
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("span", { className: "a2-in flex items-center gap-2 text-15", children: [
            q.pre ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: q.pre }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
              "input",
              {
                id: "f" + q.n,
                "data-fill": q.n,
                value: v,
                autoComplete: "off",
                spellCheck: false,
                disabled: M.daNop,
                className: M.daNop ? ok ? "ok" : "no" : void 0,
                onChange: (e) => M.chon(q, e.target.value)
              }
            ),
            q.suf ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: q.suf }) : null
          ] }),
          M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "fb " + (ok ? "ok" : "no"), children: [
            ok ? null : "Đáp án: ",
            ok ? null : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: q.ans[0] }),
            (ok ? "" : ". ") + (q.ex || "")
          ] }) : null
        ] }, q.n);
      })
    ] });
  }
  function VietCau({ M, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "card pad stack", children: P.raw.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "a2-build flex flex-col gap-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "cue", children: `${i + 1}. ${it[0]}` }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        "input",
        {
          "data-wb": i,
          value: M.D.wb[i] || "",
          placeholder: "Viết câu hoàn chỉnh…",
          spellCheck: false,
          disabled: M.daNop,
          onChange: (e) => M.vietCau(i, e.target.value)
        }
      ),
      M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "fb ok", children: "Câu mẫu: " + it[1] }) : null
    ] }, i)) });
  }
  function DeViet2({ M, P }) {
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "kd-trai kd-de rl-col-p", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "de", children: P.prompt }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { className: "text-15 font-semibold", children: "Tiêu chí" }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("ul", { className: "mk-ul", children: P.checks.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("li", { children: c }, i)) })
      ] }),
      M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(BaiMau, { ten: "Bài mẫu", chu: P.sample }) : null
    ] });
  }
  function VietBai({ M, si, P }) {
    const wi = M.SX[si].parts.indexOf(P), t9 = M.D.wt[wi] || "";
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(OViet, { n: import_app41.A.words(t9), min: P.min, id: "wc" + wi, children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
      "textarea",
      {
        className: "write",
        "data-wt": wi,
        "aria-label": "Bài viết",
        placeholder: "Bắt đầu viết…",
        disabled: M.daNop,
        value: t9,
        onChange: (e) => M.vietBai(wi, e.target.value)
      }
    ) });
  }
  function PhanNoi({ M, si, P }) {
    const pi = M.SX[si].parts.indexOf(P);
    return P.raw.map((x, i) => {
      const it = x, id = `${si}:${pi}:${i}`, on = M.spk && M.spk.id === id ? M.spk : null, cb = on && on.phase === "prep", ghi2 = on ? "" : import_app41.A.ghi.html(M.gk(id)), phai = !M.daNop || !!ghi2;
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "kd-hai kd-luot" + (phai ? "" : " mot"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "kd-trai kd-de noi", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_chung37.Be, { mood: "happy", s: 60 }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { className: "block text-15 font-semibold leading-[1.3]", children: P.raw.length > 1 ? `Câu ${i + 1}` : "Giám khảo hỏi" }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(CacVe, { ve: [it.prep ? "Chuẩn bị " + import_app41.A.fmt(it.prep) : "Nói ngay, không có giờ chuẩn bị", "Nói " + import_app41.A.fmt(it.lim)] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { className: "say m-0 text-19 font-semibold leading-[1.45] whitespace-pre-line", children: it.q }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(AnhDe, { src: it.img }),
          M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(CauMau, { chu: it.sample }) : null
        ] }),
        phai ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "kd-phai", children: [
          M.daNop ? null : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            BangNoi,
            {
              M,
              id: "spk-" + id.replace(/:/g, "-"),
              con: () => M.spk && M.spk.id === id ? M.spk.time : it.prep || it.lim,
              tong: on ? cb ? it.prep : it.lim : it.prep || it.lim,
              pha: on ? cb ? "chuan-bi" : "noi" : "cho",
              nut: cb ? "Bỏ qua chuẩn bị" : on ? "Dừng" : it.prep ? "Bắt đầu chuẩn bị" : "Bắt đầu nói",
              nhac: cb ? "Đang chuẩn bị, ghi nhanh ý chính…" : on ? "Đang tính giờ nói…" : "Bấm để bắt đầu, nói to câu trả lời.",
              bam: () => M.noi(id, it),
              ma: { "data-spk": id },
              children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: ghi2 })
            }
          ),
          M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: ghi2 }) : null
        ] }) : null
      ] }, i);
    });
  }
  function RuotPhan(x) {
    const { M, si, P } = x;
    if (P.type === "qt") {
      const L = P.list.map((q) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(TheQT, { M, si, q }, q.n));
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        P.audio ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(TheNghe, { M, P }) : null,
        L
      ] });
    }
    if (P.type === "sets") return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(BoCau, { ...x });
    if (P.type === "cloze") return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DienDoan, { ...x });
    if (P.type === "match") return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(GhepThongBao, { ...x });
    if (P.type === "fill")
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        P.docs ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "a2-docs grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3", children: P.docs.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "card pad", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: d.h }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { children: d.body })
        ] }, i)) }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(TheNghe, { M, P }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DienMau, { ...x })
      ] });
    if (P.type === "mcq" && P.text) {
      const K = khoaDoc(M, si);
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_jsx_runtime36.Fragment, { children: P.items.map((q) => {
        const hl = M.daNop ? import_app41.A.rl.paras(P.text, {
          para: q.para,
          q: q.q,
          ex: q.ex,
          ev: q.ev
        }) : null;
        return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
          "article",
          {
            className: "card eq" + import_app41.A.rl.cur(K, q.n),
            ...theCau(q.n, hl),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DauCau2, { M, si, q, chu: q.q, hl }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(ChonABCD, { M, si, q })
            ]
          },
          q.n
        );
      }) });
    }
    if (P.type === "mcq" || P.type === "mcq1")
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        P.type === "mcq1" ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(TheNghe, { M, P }) : null,
        P.items.map((q) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
          "article",
          {
            className: "card eq" + import_app41.A.rl.cur(khoaDoc(M, si), q.n),
            ...theCau(q.n),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DauCau2, { M, si, q, chu: q.q }),
              P.type === "mcq" && q.audio ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
                DoanNghe,
                {
                  M,
                  g: q.g,
                  loi: import_app41.A.qt.scriptOf(q),
                  ten: "Đoạn " + q.n
                }
              ) : null,
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(ChonABCD, { M, si, q })
            ]
          },
          q.n
        ))
      ] });
    if (P.type === "build") return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(VietCau, { ...x });
    if (P.type === "write") return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(VietBai, { ...x });
    return null;
  }
  var tienViet = (M, i, P) => {
    const n = import_app41.A.words(M.D.wt[i] || "");
    return { lam: n, tong: P.min, chu: `${n}/${P.min} từ` };
  };
  var phanGhim = (M, si) => M.SX[si].parts.map((P, i) => ({
    ma: i,
    ten: P.title,
    dai: P.title,
    tien: P.type === "write" ? tienViet(M, i, P) : void 0,
    so: M.SX[si].qs.filter((q) => q.part === i).map((q) => ({
      n: soCau3(q),
      q: q.n,
      bam: { "data-go": String(i), "data-gon": String(q.n) },
      id: "nq" + q.n,
      lam: M.daLam(si, q),
      y: soY(q),
      dung: M.daNop ? M.duoc(si, q) : void 0,
      co: !M.daNop && !!M.D.fl[si + ":" + q.n]
    }))
  }));
  function DaLam2({ M, si }) {
    useNhip(M, "go");
    const S = M.SX[si];
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: S.qs.length ? `Đã làm ${M.soLam(si)}/${M.tong(si)} câu` : S.k === "speaking" ? "Phần Nói tự luyện theo đồng hồ, câu mẫu hiện sau khi nộp" : "Phần Viết tự chấm theo tiêu chí và bài mẫu" });
  }
  var phutCau = (M, x, i) => `${x.mins} phút · ${x.qs.length ? M.tong(i) + " câu" : x.parts.length + " phần"}`;
  function MotPhan({ M, si }) {
    const S = M.SX[si], t9 = dongTab(M, si), P = S.parts[t9], sau = S.parts[t9 + 1], K = khoaDoc(M, si), doc3 = (P.type === "qt" || P.type === "mcq") && Array.isArray(P.text) && P.text.length ? P.text : null, trong = P.type === "cloze", viet = P.type === "write", nghe2 = M.daNop || doc3 ? [] : doanCua(P), haiMat = !!doc3 || trong || viet, n = P.items.reduce((x, q) => x + soY(q), 0);
    if (viet && !M.daNop) import_app41.A.rl.start(K, M.D.wt[t9] ? "q" : "p");
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
      KhungDe,
      {
        goc: khungDoc(K),
        kieu: nghe2.length ? "nghe" : P.type === "sets" || viet ? "tu-do" : void 0,
        dau: P.note || void 0,
        ben: M.daNop ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
          CotThi,
          {
            M,
            phu: `${M.SX.length} kỹ năng, ${M.SX.reduce((x, y2) => x + y2.mins, 0)} phút`,
            ds: M.SX.map((x, i) => ({
              k: x.k,
              ten: TEN[x.k],
              phu: phutCau(M, x, i)
            })),
            nay: si,
            phan: () => phanGhim(M, si),
            tab: t9,
            mo: (i) => M.moTab(i)
          }
        ),
        thanh: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
          ThanhGhim,
          {
            M,
            khoa: K,
            phan: () => phanGhim(M, si),
            nay: t9,
            mo: (i) => M.moTab(i),
            dau: { k: S.k, nhan: TEN[S.k], ten: P.title, phu: n ? n + " câu" : void 0 }
          }
        ),
        tab: haiMat ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
          import_html24.Html,
          {
            h: viet ? import_app41.A.rl.tabs(K, 0, 0, (0, import_app41.chu)("mkDeBai", "Đề bài"), (0, import_app41.chu)("mkBaiViet", "Bài viết")) : import_app41.A.rl.tabs(K, M.soLam(si, P.items), n)
          }
        ) : void 0,
        trai: doc3 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "kd-trai kd-bai dinh-tren rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: import_app41.A.rl.passage({ key: K, title: P.head, paras: doc3 }) }) }) : trong ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DoanTrong, { M, si, P }) : viet ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DeViet2, { M, si, P }) : nghe2.length ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
          BangNghe,
          {
            ds: nghe2,
            dang: M.dangNghe,
            xem: (g0) => {
              const g = String(g0), dang = M.dangNghe === g, { nua: nua2, con } = M.conNghe(g);
              return {
                khoa: con <= 0 && !dang,
                xong: con <= 0,
                chu: dang ? (0, import_app41.chu)("mkNgheDang", "Đang phát, bạn nghe kỹ nhé") : nua2 ? import_app41.A.uiTx("tsCut") : con > 0 ? `Bấm để nghe. Còn ${con}/${M.luotNghe} lượt nghe.` : `Đã nghe đủ ${M.luotNghe} lượt.`
              };
            },
            bam: (g) => M.phat(String(g))
          }
        ) : void 0,
        ruot: P.type === "speak" ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(PhanNoi, { M, si, P }) : void 0,
        chan: M.daNop ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
          ChanDe,
          {
            lui: t9 ? () => M.moTab(t9 - 1) : null,
            chu: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DaLam2, { M, si }),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
                "button",
                {
                  className: "btn " + (sau ? "b-q" : "b-r"),
                  "data-act": "submitsec",
                  onClick: M.nopPhan,
                  children: "Nộp bài " + TEN[S.k]
                }
              ),
              sau ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
                "button",
                {
                  className: "btn b-r",
                  "data-act": "nexttab",
                  onClick: () => M.moTab(t9 + 1),
                  children: (0, import_app41.chu)("mkTiep", "Phần tiếp ›")
                }
              ) : null
            ]
          }
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(RuotPhan, { M, si, P })
      }
    );
  }
  function saiNhieu(M) {
    const g = {};
    M.coCau.forEach(
      (si) => M.SX[si].qs.forEach((q) => {
        const mat = M.daLam(si, q) - M.duoc(si, q), k2 = TEN[M.SX[si].k] + " " + M.SX[si].parts[q.part].title;
        if (mat > 0) g[k2] = (g[k2] || 0) + mat;
      })
    );
    const k = Object.keys(g).sort((x, y2) => g[y2] - g[x])[0];
    return k && g[k] > 1 ? k : "";
  }
  function KetQua5({ M }) {
    const { SX, D, T: T2 } = M, { ok, all, lam } = M.caDe(), rv = Math.min(D.rev || 0, SX.length - 1), tuCham2 = SX.filter((x) => !x.qs.length).map((x) => TEN[x.k]).join(" và "), est = import_app41.A.mockSets.score(T2, (k) => {
      const i = SX.findIndex((x) => x.k === k);
      return i < 0 ? null : [M.diem(i), M.tong(i)];
    });
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "stack mk-res", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "card pad score rl-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "eyebrow", children: "Kết quả thi thử " + M.nhanDe }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "big", children: [
            ok,
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/" + all })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted", children: `Đúng ${all ? Math.round(ok / all * 100) : 0}% phần ${M.tenCham()}.` + (tuCham2 ? ` Phần ${tuCham2} tự đối chiếu với bài mẫu.` : "") }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            import_html24.Html,
            {
              h: import_app41.A.rl.say({
                right: ok,
                total: all,
                skip: all - lam,
                where: saiNhieu(M)
              })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "chips", style: { marginLeft: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Thi lại" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { className: "btn b-r", href: import_app41.A.url.khoThi(import_app41.A.examOf(T2)), children: "Đề khác" })
        ] })
      ] }),
      est ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "ts-score flex flex-col gap-0.5 px-4.5 py-4 rounded-16 bg-soft [&_small]:text-14 [&_small]:text-mute [&_b]:text-34 [&_b]:leading-[1.2] [&_p]:text-14 [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: import_app41.A.uiTx("tsEst") }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { children: `${est.lo} – ${est.hi}` }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { children: import_app41.A.uiTx("tsEstLR", { nghe: est.l, doc: est.r }) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted", children: import_app41.A.uiTx("tsEstNote") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: import_app41.A.clk.note(import_app41.A.clk.sum(D.clk)) }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "mk-scores grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3", children: SX.map((x, si) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        ODiem,
        {
          k: x.k,
          so: x.qs.length ? `${M.diem(si)}/${M.tong(si)}` : x.parts.length + " phần",
          children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: x.qs.length ? "câu đúng" : x.k === "speaking" ? "xem câu mẫu bên dưới" : "xem bài mẫu bên dưới" })
        },
        si
      )) }),
      tuCham2 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "mk-note-row flex items-center gap-3 flex-wrap px-3.5 py-3 rounded-14 bg-card border border-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted mk-note text-13", children: `Phần ${tuCham2} hãy tự đối chiếu với bài mẫu, hoặc học theo buổi với Mentor, Giáo viên để có người chấm và chữa.` }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: import_app41.A.k1ThuO("bai-noi", import_app41.A.examOf(T2)) ? "" : import_app41.A.k1Nut("cham-chua", import_app41.A.uiTx("k1ChamBtn")) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_html24.Html, { h: import_app41.A.k1ThuO("bai-noi", import_app41.A.examOf(T2)) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        VaoSoSai,
        {
          id: T2.id,
          chu: "Ôn lại các câu làm sai của đề này, làm lại ngay trong sổ."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        HangTab,
        {
          kieu: "rev",
          nay: rv,
          mo: (i) => M.xemLai(i),
          ds: SX.map((x, i) => ({ ma: i, ten: "Xem lại " + TEN[x.k] }))
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(MotPhan, { M, si: rv }, `${rv}-${D.tab}`)
    ] });
  }
  function ThiNhieuPhan({ M }) {
    const { D, T: T2, SX } = M, s = D.sec, S = SX[s];
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "lesson mock", ...useMay(M), children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        ThanhThi,
        {
          M,
          T: T2,
          tren: "Thi thử · " + M.nhanDe,
          ten: SX.map((x) => TEN[x.k]),
          nay: s,
          cachLam: S && import_app41.A.examHowOf ? import_app41.A.examHowOf(S.k, S.parts[dongTab(M, s)]) : "",
          con: () => D.left[s],
          tong: S ? S.mins * 60 : 0
        }
      ),
      s === -1 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        TruocThi,
        {
          T: T2,
          nhan: M.nhanDe,
          phu: `Dạng đề ${M.nhanDe}: ${SX.map((x) => TEN[x.k]).join(" → ")}.` + (T2.theme ? ` Chủ đề: ${T2.theme}.` : ""),
          phan: SX.map((x, i) => ({
            k: x.k,
            chu: phutCau(M, x, i)
          })),
          luuY: [
            ...SX.filter((x) => x.thieu).map(
              (x) => import_app41.A.uiTx("mkThieu", { kynang: TEN[x.k], phan: x.thieu })
            ),
            `Mỗi bài nghe được nghe ${M.luotNghe} lần.`,
            ...SX.some((x) => x.parts.some((P) => P.type === "fill")) ? ["Câu điền từ: viết không quá 3 từ và/hoặc một con số."] : [],
            ...SX.some((x) => x.k === "speaking") ? [
              "Phần Nói: đọc câu hỏi, bấm Bắt đầu rồi nói to theo đồng hồ; câu mẫu hiện sau khi nộp."
            ] : [],
            "Phần đã nộp thì không quay lại được. Khi hết giờ, bài được tự nộp.",
            "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.",
            "Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé."
          ],
          batDau: M.batDau
        }
      ) : M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(KetQua5, { M }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(MotPhan, { M, si: s }, `${s}-${D.tab}`)
    ] });
  }

  // man/thi-thu/ThiVstep.tsx
  var import_app42 = __toESM(require_app());
  var import_html25 = __toESM(require_html());
  var import_jsx_runtime37 = __toESM(require_jsx_runtime());
  var t7 = import_app42.A.uiTx;
  var coSo = (v) => v.toFixed(1).replace(".", ",");
  function MotCau2({
    M,
    q,
    i,
    k,
    hl = null
  }) {
    const { D, T: T2, daNop } = M, v = (k === "L" ? D.pL : D.pR)[i], ma2 = k + i;
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "eq-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("h4", { children: `${i + 1}. ${q.q}` }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "rl-acts", children: daNop ? (
          /* Hỏi Mentor câu này chỉ có ở màn xem lại sau khi nộp (đang thi thì không, như phòng thi thật) */
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            import_html25.Html,
            {
              h: import_app42.A.rl.chip(hl) + import_app42.A.askCtx(
                {
                  where: `Thi thử · ${T2.title} · ${k === "L" ? "Nghe" : "Đọc"} câu ${i + 1}`,
                  part: k === "L" ? "listen" : "reading",
                  q: q.q || "",
                  mine: v == null ? "Chưa làm" : import_app42.A.optTxt(q.opts, v),
                  right: import_app42.A.optTxt(q.opts, q.a),
                  opts: q.opts
                },
                "sm"
              )
            }
          )
        ) : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(NutDanhDau, { ma: ma2, bat: !!D.fl[ma2], bam: () => M.danhDau(ma2) }) })
      ] }),
      k === "L" && q.part === 1 && daNop ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DoanNghe2, { M, g: q.g, ten: "Đoạn " + (i + 1) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        PhuongAn,
        {
          opts: q.opts,
          chon: v,
          dung: daNop ? q.a : void 0,
          khoa: (o2) => ({ ["data-" + k.toLowerCase()]: `${i}:${o2}` }),
          bam: (o2) => M.chon(k, i, o2)
        }
      ),
      daNop ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        LoiGiai,
        {
          dung: v === q.a,
          dap: "ABCD"[q.a],
          ex: q.ex,
          trong: v == null
        }
      ) : null
    ] });
  }
  function DoanNghe2({ M, g, ten }) {
    const loi2 = M.thoai(g), cau = loi2 ? "" : (M.LI.find((q) => q.g === g) || {}).ev, dau2 = M.LI.map(
      (q, i) => q.g === g ? { n: i, text: import_app42.A.rl.evText(loi2, q.ex, q.ev) } : null
    ).filter((x) => x && x.text);
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      NgheLai,
      {
        g,
        dang: M.dangNghe === g,
        ten,
        mo: true,
        phat: (x) => M.phat(x),
        chuMo: cau ? import_app42.A.uiTx("mkEv") : void 0,
        children: cau ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { children: cau }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html25.Html, { h: import_app42.A.markIn(loi2, dau2) })
      }
    );
  }
  function phanGhim2(M, k, ten, phan2) {
    const { D, daNop } = M, p2 = k === "L" ? D.pL : D.pR, L = k === "L" ? M.LI : M.RI;
    return ten.map(([t9, dai], ma2) => ({
      ma: ma2,
      ten: t9,
      dai,
      so: L.flatMap(
        (q, i) => phan2(q) === ma2 ? {
          n: i + 1,
          q: i,
          bam: { [`data-${k.toLowerCase()}go`]: String(i) },
          lam: p2[i] != null ? 1 : 0,
          dung: daNop ? p2[i] === q.a ? 1 : 0 : void 0,
          co: !daNop && !!D.fl[k + i]
        } : []
      )
    }));
  }
  var PHAN_NGHE = ["Thông báo ngắn", "Hội thoại", "Bài nói"];
  var NHO = ["L", "R", "W", "S"];
  var phanNoi = (p2 = "") => p2.split(" · ")[0];
  function phanCua2(M, k) {
    const { D, T: T2 } = M;
    if (k === "L")
      return phanGhim2(
        M,
        "L",
        PHAN_NGHE.map((x, i) => [`Part ${i + 1} · ${x}`, x]),
        (q) => q.part - 1
      );
    if (k === "R")
      return phanGhim2(
        M,
        "R",
        T2.R.map((x, i) => [`Bài ${i + 1}`, x.title || `Bài ${i + 1}`]),
        (q) => q.pass
      );
    if (k === "W")
      return T2.W.map((w, i) => {
        const n = import_app42.A.words(D.texts[i]);
        return {
          ma: i,
          so: [],
          ten: /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
            w.task + " ",
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { "data-wn": i, children: `${n}/${w.min} từ` })
          ] }),
          dai: w.task,
          tien: { lam: n, tong: w.min, chu: `${n}/${w.min} từ` }
        };
      });
    const nhom2 = [...new Set(T2.S.map((s) => phanNoi(s.part)))];
    return nhom2.map((p2, i) => {
      const L = T2.S.flatMap((s, j) => phanNoi(s.part) === p2 ? [j] : []), n = L.filter((j) => (D.noi || {})[j]).length;
      return {
        ma: i,
        so: [],
        ten: p2,
        dai: (T2.S[L[0]].part || "").split(" · ").slice(0, 2).join(" · "),
        tien: { lam: n, tong: L.length, chu: `Đã nói ${n}/${L.length} câu` }
      };
    });
  }
  var phutCau2 = (x) => x.k === "speaking" ? "khoảng 12 phút · 3 phần" : `${x.mins} phút · ${x.k === "writing" ? "2 bài" : x.n + " câu"}`;
  function Ben2({ M, k }) {
    const { D, T: T2, S } = M;
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      CotThi,
      {
        M,
        phu: `${S.length} kỹ năng, ${S.reduce((t9, x) => t9 + (x.mins || 12), 0)} phút`,
        ds: S.map((x) => ({ k: x.k, ten: x.name, phu: phutCau2(x) })),
        nay: NHO.indexOf(k),
        phan: () => phanCua2(M, k),
        tab: k === "S" ? [...new Set(T2.S.map((s) => phanNoi(s.part)))].indexOf(phanNoi(T2.S[D.st].part)) : D.tab || 0,
        mo: k === "S" ? void 0 : (i) => M.moTab(i)
      }
    );
  }
  function Chan({ M, ten, so: so2 }) {
    if (M.daNop) return null;
    const o2 = M.D.tab || 0, con = o2 < so2 - 1;
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
      ChanDe,
      {
        lui: o2 ? () => M.moTab(o2 - 1) : null,
        chu: ten === "Viết" ? `Bài ${o2 + 1}/${so2}` : (0, import_app42.chu)("mkTuLuu", "Bài làm tự lưu"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            "button",
            {
              className: "btn " + (con ? "b-q" : "b-r"),
              "data-act": "submitsec",
              onClick: M.nopPhan,
              children: "Nộp bài " + ten
            }
          ),
          con ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            "button",
            {
              className: "btn b-r",
              "data-act": "nexttab",
              onClick: () => M.moTab(o2 + 1),
              children: (0, import_app42.chu)("mkTiep", "Phần tiếp ›")
            }
          ) : null
        ]
      }
    );
  }
  function Nghe2({ M }) {
    const { LI, KL, T: T2, D, daNop } = M, o2 = D.tab || 0, so2 = o2 + 1, nhom2 = so2 === 2 ? T2.L.p2 : T2.L.p3, ds = so2 === 1 ? LI.flatMap(
      (q, i) => q.part === 1 ? [{ g: q.g, ten: "Đoạn " + (i + 1), nhan: "Nghe Đoạn " + (i + 1), cau: [i] }] : []
    ) : nhom2.map((c, ci) => {
      const g = `p${so2}-${ci}`;
      return {
        g,
        ten: c.title,
        nhan: "Nghe " + c.title,
        cau: LI.flatMap((q, i) => q.g === g ? [i] : [])
      };
    });
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      KhungDe,
      {
        ben: M.daNop ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Ben2, { M, k: "L" }),
        goc: khungDoc(KL),
        kieu: "nghe",
        thanh: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          ThanhGhim,
          {
            M,
            khoa: `${KL}:${o2}`,
            phan: () => phanCua2(M, "L"),
            nay: o2,
            mo: (i) => M.moTab(i),
            dau: { k: "listening", nhan: `Nghe · Phần ${so2}`, ten: PHAN_NGHE[o2], phu: (0, import_app42.chu)("mkNghe1", "Mỗi đoạn nghe một lần") }
          }
        ),
        trai: daNop ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          BangNghe,
          {
            ds,
            dang: M.dangNghe,
            xem: (g) => {
              const da = !!D.played[g], dang = M.dangNghe === g, nua2 = M.ngheDo(String(g));
              return {
                khoa: da && !nua2,
                xong: da && !nua2,
                chu: dang ? (0, import_app42.chu)("mkNgheDang", "Đang phát, bạn nghe kỹ nhé") : nua2 ? import_app42.A.uiTx("tsCut") : da ? (0, import_app42.chu)("mkNgheXong", "Bạn đã nghe đoạn này") : (0, import_app42.chu)("mkNgheBam", "Bấm để nghe. Đoạn này chỉ phát một lần.")
              };
            },
            bam: (g) => M.phat(String(g))
          }
        ),
        chan: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Chan, { M, ten: "Nghe", so: 3 }),
        children: so2 === 1 ? LI.map(
          (q, i) => q.part === 1 ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            "article",
            {
              className: "card eq" + import_app42.A.rl.cur(KL, i),
              ...theCau(i),
              children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(MotCau2, { M, q, i, k: "L" })
            },
            i
          ) : null
        ) : nhom2.map((c, ci) => {
          const g = `p${so2}-${ci}`;
          return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("article", { className: "card eq", children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { className: "text-15 font-semibold", children: c.title }),
            daNop ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DoanNghe2, { M, g, ten: c.title }) : null,
            LI.map(
              (q, i) => q.g === g ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
                "div",
                {
                  className: "mk-sub" + import_app42.A.rl.cur(KL, i),
                  ...theCau(i),
                  children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(MotCau2, { M, q, i, k: "L" })
                },
                i
              ) : null
            )
          ] }, g);
        })
      }
    );
  }
  function Doc({ M }) {
    const { RI, T: T2, D, daNop } = M, p2 = D.tab || 0, Pg = T2.R[p2], K = `m:${T2.id}:r${p2}`, n = RI.filter((q) => q.pass === p2).length;
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      KhungDe,
      {
        ben: M.daNop ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Ben2, { M, k: "R" }),
        goc: khungDoc(K),
        thanh: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          ThanhGhim,
          {
            M,
            khoa: K,
            phan: () => phanCua2(M, "R"),
            nay: p2,
            mo: (i) => M.moTab(i),
            dau: { k: "reading", nhan: `Đọc · Bài ${p2 + 1}`, ten: Pg.title, phu: `${n} câu về một bài đọc` }
          }
        ),
        tab: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          import_html25.Html,
          {
            h: import_app42.A.rl.tabs(
              K,
              RI.filter((q, i) => q.pass === p2 && D.pR[i] != null).length,
              n
            )
          }
        ),
        trai: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "kd-trai kd-bai dinh-tren rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html25.Html, { h: import_app42.A.rl.passage({ key: K, title: Pg.title, paras: Pg.text }) }) }),
        chan: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Chan, { M, ten: "Đọc", so: T2.R.length }),
        children: RI.map((q, i) => {
          if (q.pass !== p2) return null;
          const hl = daNop ? import_app42.A.rl.paras(Pg.text, {
            para: q.para,
            q: q.q,
            ex: q.ex,
            ev: q.ev
          }) : null;
          return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            "article",
            {
              className: "card eq" + import_app42.A.rl.cur(K, i),
              id: "rq" + i,
              ...theCau(i, hl),
              children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(MotCau2, { M, q, i, k: "R", hl })
            },
            i
          );
        })
      }
    );
  }
  function Viet({ M }) {
    const { D, T: T2, daNop } = M, o2 = D.tab || 0, W = T2.W[o2], n = import_app42.A.words(D.texts[o2]), K = `m:${T2.id}:w${o2}`;
    if (!daNop) import_app42.A.rl.start(K, D.texts[o2] ? "q" : "p");
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      KhungDe,
      {
        ben: M.daNop ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Ben2, { M, k: "W" }),
        goc: khungDoc(K),
        kieu: "tu-do",
        thanh: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          ThanhGhim,
          {
            M,
            khoa: "viet" + o2,
            nay: o2,
            mo: (i) => M.moTab(i),
            phan: () => phanCua2(M, "W"),
            dau: { k: "writing", nhan: `Viết · Bài ${o2 + 1}`, ten: W.task, phu: `Gợi ý ${W.mins} phút, chiếm ${o2 ? "2/3" : "1/3"} điểm Viết` }
          }
        ),
        tab: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          import_html25.Html,
          {
            h: import_app42.A.rl.tabs(K, 0, 0, (0, import_app42.chu)("mkDeBai", "Đề bài"), (0, import_app42.chu)("mkBaiViet", "Bài viết"))
          }
        ),
        trai: /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("section", { className: "kd-trai kd-de rl-col-p", children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "de", children: W.prompt }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { className: "text-15 font-semibold", children: "Tiêu chí chấm" }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("ul", { className: "mk-ul", children: W.checks.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("li", { children: c }, i)) })
          ] }),
          daNop ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(BaiMau, { chu: W.sample }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "m-0 text-14 text-mute", children: "Bài mẫu hiện sau khi nộp toàn bộ bài thi." })
        ] }),
        chan: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Chan, { M, ten: "Viết", so: T2.W.length }),
        children: /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(OViet, { n, min: W.min, id: "wc", children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("label", { htmlFor: "essay", className: "vh", children: "Bài viết" }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            "textarea",
            {
              id: "essay",
              className: "write",
              placeholder: "Bắt đầu viết…",
              disabled: daNop,
              value: D.texts[o2],
              onChange: (e) => M.viet(e.target.value)
            }
          )
        ] })
      }
    );
  }
  function Noi({ M }) {
    const { D, T: T2 } = M, s = T2.S[D.st];
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      KhungDe,
      {
        ben: M.daNop ? void 0 : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Ben2, { M, k: "S" }),
        goc: {},
        kieu: "tu-do",
        trai: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          DeNoi,
          {
            s,
            moRong: true,
            nhan: s.part,
            phu: [s.prep ? "Chuẩn bị " + import_app42.A.fmt(s.prep) : "Nói ngay, không có giờ chuẩn bị", "Nói " + import_app42.A.fmt(s.lim)]
          },
          "d" + D.st
        ),
        chan: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ChanDe, { chu: `Câu ${D.st + 1}/${T2.S.length}`, children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("button", { className: "btn b-r", "data-act": "snext", onClick: M.cauNoiSau, children: D.st === T2.S.length - 1 ? "Nộp bài thi" : "Câu tiếp ›" }) }),
        children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          ThanhNoi,
          {
            M,
            sp: () => M.sp,
            chuanBi: () => s.prep || 0,
            lim: s.lim,
            children: M.sp && M.sp.phase === "end" ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html25.Html, { h: import_app42.A.ghi.html(M.gk(D.st)) }) : null
          },
          "n" + D.st
        )
      }
    );
  }
  function nhanXetGio(M) {
    const { D, LI, RI, S, T: T2 } = M, han = (k) => S[k].mins * 60, dung = (k) => Math.min(han(k), Math.max(0, M.daDung(k)));
    return import_app42.A.tm.mock({
      L: { S: import_app42.A.tm.mcq(D.tm.L, LI, D.pL, han(0), dung(0), true) },
      R: {
        S: import_app42.A.tm.mcq(D.tm.R, RI, D.pR, han(1), dung(1), false),
        pass: T2.R.map((p2, i) => {
          const ids = RI.map((q, j) => j).filter((j) => RI[j].pass === i);
          return {
            t: D.tm.tab.R[i] || 0,
            n: ids.length,
            r: ids.filter((j) => D.pR[j] === RI[j].a).length
          };
        })
      },
      W: {
        used: dung(2),
        limit: han(2),
        tasks: T2.W.map((w, i) => ({
          t: D.tm.tab.W[i] || 0,
          w: import_app42.A.words(D.texts[i]),
          min: w.min
        }))
      }
    });
  }
  function saiNhieu2(M) {
    const g = {}, dem = (k2) => g[k2] = (g[k2] || 0) + 1;
    M.LI.forEach(
      (q, i) => M.D.pL[i] != null && M.D.pL[i] !== q.a && dem("Nghe Part " + q.part)
    );
    M.RI.forEach(
      (q, i) => M.D.pR[i] != null && M.D.pR[i] !== q.a && dem("Đọc bài " + (q.pass + 1))
    );
    const k = Object.keys(g).sort((x, y2) => g[y2] - g[x])[0];
    return k && g[k] > 1 ? k : "";
  }
  function TuCham({ M, k }) {
    const v = M.D.self[k];
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
      "select",
      {
        className: "mt-1 px-2 py-1.5 rounded-8 border border-line2 text-14 bg-card text-ink",
        "data-self": k,
        "aria-label": "Tự chấm " + (k === "W" ? "Viết" : "Nói"),
        value: v == null ? "" : v,
        onChange: (e) => M.tuCham(k, e.target.value),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("option", { value: "", children: "Tự chấm…" }),
          Array.from({ length: 21 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("option", { value: i / 2, children: coSo(i / 2) }, i))
        ]
      }
    );
  }
  function KetQua6({ M }) {
    const { D, T: T2, LI, RI } = M, all = M.diemTong(), muc = all == null ? "" : import_app42.A.mockBand(all), rev = D.rev || "L", dL = M.dungL(), dR = M.dungR(), diem6 = (v) => v == null ? "—" : coSo(v);
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "stack mk-res", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("section", { className: "card pad score rl-score", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "eyebrow", children: "Kết quả thi thử" }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "big", children: [
            all == null ? "…" : coSo(all),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { style: { fontSize: 20, color: "var(--mute)" }, children: "/10" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "muted", children: all == null ? "Bạn tự chấm phần Viết và Nói để xem điểm tổng và trình độ ước tính nhé." : (/^Chưa/.test(muc) ? muc : "Ước tính " + muc) + ". Điểm tổng là trung bình 4 kỹ năng, làm tròn 0,5." }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            import_html25.Html,
            {
              h: import_app42.A.rl.say({
                right: dL + dR,
                total: LI.length + RI.length,
                skip: LI.length + RI.length - M.soLam(),
                where: saiNhieu2(M)
              })
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "chips", style: { marginLeft: "auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: M.lamLai, children: "Thi lại" }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("a", { className: "btn b-o", href: import_app42.A.url.khoThi("VSTEP"), children: "Đề khác" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html25.Html, { h: import_app42.A.clk.note(import_app42.A.clk.sum(D.clk)) }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "mk-scores grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ODiem, { k: "listening", so: diem6(M.diemL()), children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { children: `${dL}/${LI.length} câu đúng` }) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ODiem, { k: "reading", so: diem6(M.diemR()), children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { children: `${dR}/${RI.length} câu đúng` }) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ODiem, { k: "writing", so: diem6(D.self.W), children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(TuCham, { M, k: "W" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ODiem, { k: "speaking", so: diem6(D.self.S), children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(TuCham, { M, k: "S" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "mk-note-row flex items-center gap-3 flex-wrap px-3.5 py-3 rounded-14 bg-card border border-line", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "muted mk-note text-13", children: (0, import_app42.chu)(
          "mkScoreNote",
          "Điểm Nghe và Đọc được quy đổi từ số câu đúng sang thang 10, nên có thể lệch một chút so với bảng quy đổi chính thức. Với phần Viết và Nói, bạn tự chấm theo tiêu chí và bài mẫu bên dưới, hoặc học theo buổi với Mentor, Giáo viên để có người chấm và chữa."
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html25.Html, { h: import_app42.A.k1ThuO("bai-noi", "VSTEP") ? "" : import_app42.A.k1Nut("cham-chua", import_app42.A.uiTx("k1ChamBtn")) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html25.Html, { h: import_app42.A.k1ThuO("bai-noi", "VSTEP") }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_html25.Html, { h: nhanXetGio(M) }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        VaoSoSai,
        {
          id: T2.id,
          chu: "Bạn xem lại và làm lại những câu Nghe, Đọc đã sai của đề này ngay trong sổ."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        HangTab,
        {
          kieu: "rev",
          nay: rev,
          mo: (k) => M.xemLai(k),
          ds: [
            { ma: "L", ten: "Xem lại Nghe" },
            { ma: "R", ten: "Xem lại Đọc" },
            { ma: "W", ten: "Bài Viết + bài mẫu" },
            { ma: "S", ten: "Bài Nói" }
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Ruot, { M, k: rev }, rev + D.tab)
    ] });
  }
  var Ruot = ({ M, k }) => k === "L" ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Nghe2, { M }) : k === "R" ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Doc, { M }) : k === "W" ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Viet, { M }) : M.daNop ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
    import_html25.Html,
    {
      h: import_app42.A.ghi.list(
        M.T.S.map((s, i) => ({ t: s.q, k: M.gk(i), s: s.sample || "" }))
      )
    }
  ) : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Noi, { M });
  var LUU_Y = [
    "Làm lần lượt Nghe → Đọc → Viết → Nói. Khi đã nộp một phần, bạn không quay lại phần đó được.",
    "Mỗi đoạn nghe chỉ phát một lần, nên bạn đeo tai nghe và chuẩn bị sẵn trước khi bấm nghe.",
    "Khi hết giờ của một phần, bài làm phần đó được tự nộp.",
    "Đồng hồ chỉ chạy khi bạn bấm Bắt đầu thi. Nếu bạn thoát ra hoặc tải lại trang, bài làm vẫn được giữ nhưng đồng hồ vẫn chạy.",
    "Bạn giữ nguyên giờ máy khi làm bài để đồng hồ tính đúng nhé."
  ];
  function ThiVstep({ M }) {
    const { D, T: T2, S } = M, s = D.sec;
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "lesson mock", ...useMay(M), children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        ThanhThi,
        {
          M,
          T: T2,
          tren: "Thi thử VSTEP",
          ten: S.map((x) => x.name),
          nay: s,
          cachLam: S[s] && import_app42.A.examHowOf ? import_app42.A.examHowOf(S[s].k) : "",
          con: s < 3 ? () => D.left[s] : void 0,
          tong: S[s] ? S[s].mins * 60 : 0
        }
      ),
      s === -1 ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        TruocThi,
        {
          T: T2,
          phu: T2.theme && !T2.src ? `Chủ đề xuyên suốt: ${T2.theme}` : t7("mkIntro"),
          phan: S.map((x) => ({ k: x.k, chu: phutCau2(x) })),
          luuY: LUU_Y,
          batDau: M.batDau
        }
      ) : s === 4 ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(KetQua6, { M }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        Ruot,
        {
          M,
          k: ["L", "R", "W", "S"][s]
        },
        s + "-" + D.tab
      )
    ] });
  }

  // man/thi-thu/Thi.tsx
  var import_jsx_runtime38 = __toESM(require_jsx_runtime());
  (0, import_man26.dangKy)("mock", (ma2) => {
    const id = ma2 || "", de = import_app43.A.MOCKS.find((x) => x.id === id);
    if (de && import_app43.A.examOff(import_app43.A.examOf(de))) return null;
    if (!import_app43.A.guestCan("m", id) && !import_app43.A.testDone("m", id))
      return () => import_app43.A.views.testWall("Thi thử", "m", id);
    const T2 = de;
    if (!T2) return null;
    const soan = (phan2) => "#/soan/thi-thu/" + import_app43.A.MOCKS.indexOf(T2) + (phan2 === "" ? "" : "/" + phan2);
    if (T2.secs) {
      const M2 = new MayNhieuPhan(T2);
      return { title: T2.title, full: true, edit: () => soan(M2.D.sec >= 0 && !M2.daNop ? M2.D.sec : ""), than: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(ThiNhieuPhan, { M: M2 }) };
    }
    const M = new MayVstep(T2);
    return { title: T2.title, full: true, edit: () => soan(M.D.sec < 0 || M.daNop ? "" : M.D.sec + (M.D.sec < 2 ? "/" + (M.D.tab || 0) : "")), than: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(ThiVstep, { M }) };
  });

  // man/hoi-mentor/HoiMentor.tsx
  var import_react32 = __toESM(require_react());
  var import_app53 = __toESM(require_app());
  var import_chung56 = __toESM(require_chung());
  var import_html29 = __toESM(require_html());
  var import_TheChan = __toESM(require_TheChan());
  var import_man29 = __toESM(require_man());

  // ../../app2/next/node_modules/react-icons/lib/iconBase.mjs
  var import_react27 = __toESM(require_react(), 1);

  // ../../app2/next/node_modules/react-icons/lib/iconContext.mjs
  var import_react26 = __toESM(require_react(), 1);
  var DefaultContext = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0
  };
  var IconContext = import_react26.default.createContext && /* @__PURE__ */ import_react26.default.createContext(DefaultContext);

  // ../../app2/next/node_modules/react-icons/lib/iconBase.mjs
  var _excluded = ["attr", "size", "title"];
  function _objectWithoutProperties(e, t9) {
    if (null == e) return {};
    var o2, r, i = _objectWithoutPropertiesLoose(e, t9);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      for (r = 0; r < n.length; r++) o2 = n[r], -1 === t9.indexOf(o2) && {}.propertyIsEnumerable.call(e, o2) && (i[o2] = e[o2]);
    }
    return i;
  }
  function _objectWithoutPropertiesLoose(r, e) {
    if (null == r) return {};
    var t9 = {};
    for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
      if (-1 !== e.indexOf(n)) continue;
      t9[n] = r[n];
    }
    return t9;
  }
  function _extends() {
    return _extends = Object.assign ? Object.assign.bind() : function(n) {
      for (var e = 1; e < arguments.length; e++) {
        var t9 = arguments[e];
        for (var r in t9) ({}).hasOwnProperty.call(t9, r) && (n[r] = t9[r]);
      }
      return n;
    }, _extends.apply(null, arguments);
  }
  function ownKeys(e, r) {
    var t9 = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o2 = Object.getOwnPropertySymbols(e);
      r && (o2 = o2.filter(function(r2) {
        return Object.getOwnPropertyDescriptor(e, r2).enumerable;
      })), t9.push.apply(t9, o2);
    }
    return t9;
  }
  function _objectSpread(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t9 = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t9), true).forEach(function(r2) {
        _defineProperty(e, r2, t9[r2]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t9)) : ownKeys(Object(t9)).forEach(function(r2) {
        Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t9, r2));
      });
    }
    return e;
  }
  function _defineProperty(e, r, t9) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t9, enumerable: true, configurable: true, writable: true }) : e[r] = t9, e;
  }
  function _toPropertyKey(t9) {
    var i = _toPrimitive(t9, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _toPrimitive(t9, r) {
    if ("object" != typeof t9 || !t9) return t9;
    var e = t9[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t9, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t9);
  }
  function Tree2Element(tree) {
    return tree && tree.map((node, i) => /* @__PURE__ */ import_react27.default.createElement(node.tag, _objectSpread({
      key: i
    }, node.attr), Tree2Element(node.child)));
  }
  function GenIcon(data) {
    return (props) => /* @__PURE__ */ import_react27.default.createElement(IconBase, _extends({
      attr: _objectSpread({}, data.attr)
    }, props), Tree2Element(data.child));
  }
  function IconBase(props) {
    var elem = (conf) => {
      var attr = props.attr, size = props.size, title = props.title, svgProps = _objectWithoutProperties(props, _excluded);
      var computedSize = size || conf.size || "1em";
      var className;
      if (conf.className) className = conf.className;
      if (props.className) className = (className ? className + " " : "") + props.className;
      return /* @__PURE__ */ import_react27.default.createElement("svg", _extends({
        stroke: "currentColor",
        fill: "currentColor",
        strokeWidth: "0"
      }, conf.attr, attr, svgProps, {
        className,
        style: _objectSpread(_objectSpread({
          color: props.color || conf.color
        }, conf.style), props.style),
        height: computedSize,
        width: computedSize,
        xmlns: "http://www.w3.org/2000/svg"
      }), title && /* @__PURE__ */ import_react27.default.createElement("title", null, title), props.children);
    };
    return IconContext !== void 0 ? /* @__PURE__ */ import_react27.default.createElement(IconContext.Consumer, null, (conf) => elem(conf)) : elem(DefaultContext);
  }

  // ../../app2/next/node_modules/react-icons/fc/index.mjs
  function FcVideoCall(props) {
    return GenIcon({ "tag": "svg", "attr": { "version": "1", "viewBox": "0 0 48 48", "enableBackground": "new 0 0 48 48" }, "child": [{ "tag": "path", "attr": { "fill": "#4CAF50", "d": "M8,12h22c2.2,0,4,1.8,4,4v16c0,2.2-1.8,4-4,4H8c-2.2,0-4-1.8-4-4V16C4,13.8,5.8,12,8,12z" }, "child": [] }, { "tag": "polygon", "attr": { "fill": "#388E3C", "points": "44,35 34,29 34,19 44,13" }, "child": [] }] })(props);
  }
  function FcSurvey(props) {
    return GenIcon({ "tag": "svg", "attr": { "version": "1", "viewBox": "0 0 48 48", "enableBackground": "new 0 0 48 48" }, "child": [{ "tag": "path", "attr": { "fill": "#455A64", "d": "M36,4H26c0,1.1-0.9,2-2,2s-2-0.9-2-2H12C9.8,4,8,5.8,8,8v32c0,2.2,1.8,4,4,4h24c2.2,0,4-1.8,4-4V8 C40,5.8,38.2,4,36,4z" }, "child": [] }, { "tag": "path", "attr": { "fill": "#fff", "d": "M36,41H12c-0.6,0-1-0.4-1-1V8c0-0.6,0.4-1,1-1h24c0.6,0,1,0.4,1,1v32C37,40.6,36.6,41,36,41z" }, "child": [] }, { "tag": "g", "attr": { "fill": "#90A4AE" }, "child": [{ "tag": "path", "attr": { "d": "M26,4c0,1.1-0.9,2-2,2s-2-0.9-2-2h-7v4c0,1.1,0.9,2,2,2h14c1.1,0,2-0.9,2-2V4H26z" }, "child": [] }, { "tag": "path", "attr": { "d": "M24,0c-2.2,0-4,1.8-4,4s1.8,4,4,4s4-1.8,4-4S26.2,0,24,0z M24,6c-1.1,0-2-0.9-2-2s0.9-2,2-2s2,0.9,2,2 S25.1,6,24,6z" }, "child": [] }] }, { "tag": "g", "attr": { "fill": "#CFD8DC" }, "child": [{ "tag": "rect", "attr": { "x": "21", "y": "20", "width": "12", "height": "2" }, "child": [] }, { "tag": "rect", "attr": { "x": "15", "y": "19", "width": "4", "height": "4" }, "child": [] }] }, { "tag": "g", "attr": { "fill": "#03A9F4" }, "child": [{ "tag": "rect", "attr": { "x": "21", "y": "29", "width": "12", "height": "2" }, "child": [] }, { "tag": "rect", "attr": { "x": "15", "y": "28", "width": "4", "height": "4" }, "child": [] }] }] })(props);
  }
  function FcFaq(props) {
    return GenIcon({ "tag": "svg", "attr": { "version": "1", "viewBox": "0 0 48 48", "enableBackground": "new 0 0 48 48" }, "child": [{ "tag": "path", "attr": { "fill": "#558B2F", "d": "M15,40h23l6,6V25c0-2.2-1.8-4-4-4H15c-2.2,0-4,1.8-4,4v11C11,38.2,12.8,40,15,40z" }, "child": [] }, { "tag": "path", "attr": { "fill": "#1B5E20", "d": "M28.8,32.8h-3.6l-0.7,2.1h-2.2l3.7-10h1.9l3.7,10h-2.2L28.8,32.8z M25.7,31.2h2.5L27,27.4L25.7,31.2z" }, "child": [] }, { "tag": "path", "attr": { "fill": "#8BC34A", "d": "M33,25H10l-6,6V8c0-2.2,1.8-4,4-4h25c2.2,0,4,1.8,4,4v13C37,23.2,35.2,25,33,25z" }, "child": [] }, { "tag": "path", "attr": { "fill": "#fff", "d": "M25.4,14.2c0,1-0.2,1.8-0.5,2.5c-0.3,0.7-0.7,1.3-1.3,1.7l1.7,1.3L24,20.9l-2.2-1.7c-0.2,0-0.5,0.1-0.8,0.1 c-0.6,0-1.2-0.1-1.8-0.3c-0.5-0.2-1-0.6-1.4-1c-0.4-0.4-0.7-1-0.9-1.6c-0.2-0.6-0.3-1.3-0.3-2.1v-0.4c0-0.8,0.1-1.5,0.3-2.1 c0.2-0.6,0.5-1.2,0.9-1.6c0.4-0.4,0.8-0.8,1.4-1c0.5-0.2,1.1-0.3,1.8-0.3c0.6,0,1.2,0.1,1.8,0.3c0.5,0.2,1,0.6,1.4,1 c0.4,0.4,0.7,1,0.9,1.6c0.2,0.6,0.3,1.3,0.3,2.1V14.2z M23.2,13.7c0-1.1-0.2-1.9-0.6-2.4c-0.4-0.6-0.9-0.8-1.6-0.8 c-0.7,0-1.3,0.3-1.6,0.8c-0.4,0.6-0.6,1.4-0.6,2.4v0.5c0,0.5,0.1,1,0.2,1.4c0.1,0.4,0.2,0.8,0.4,1c0.2,0.3,0.4,0.5,0.7,0.6 c0.3,0.1,0.6,0.2,0.9,0.2c0.7,0,1.3-0.3,1.6-0.8c0.4-0.6,0.6-1.4,0.6-2.5V13.7z" }, "child": [] }] })(props);
  }
  function FcConferenceCall(props) {
    return GenIcon({ "tag": "svg", "attr": { "version": "1", "viewBox": "0 0 48 48", "enableBackground": "new 0 0 48 48" }, "child": [{ "tag": "circle", "attr": { "fill": "#FFA726", "cx": "12", "cy": "21", "r": "5" }, "child": [] }, { "tag": "g", "attr": { "fill": "#455A64" }, "child": [{ "tag": "path", "attr": { "d": "M2,34.7c0,0,2.8-6.3,10-6.3s10,6.3,10,6.3V38H2V34.7z" }, "child": [] }, { "tag": "path", "attr": { "d": "M46,34.7c0,0-2.8-6.3-10-6.3s-10,6.3-10,6.3V38h20V34.7z" }, "child": [] }] }, { "tag": "circle", "attr": { "fill": "#FFB74D", "cx": "24", "cy": "17", "r": "6" }, "child": [] }, { "tag": "path", "attr": { "fill": "#607D8B", "d": "M36,34.1c0,0-3.3-7.5-12-7.5s-12,7.5-12,7.5V38h24V34.1z" }, "child": [] }, { "tag": "circle", "attr": { "fill": "#FFA726", "cx": "36", "cy": "21", "r": "5" }, "child": [] }, { "tag": "circle", "attr": { "fill": "#FFA726", "cx": "12", "cy": "21", "r": "5" }, "child": [] }, { "tag": "circle", "attr": { "fill": "#FFA726", "cx": "36", "cy": "21", "r": "5" }, "child": [] }] })(props);
  }
  function FcAlarmClock(props) {
    return GenIcon({ "tag": "svg", "attr": { "version": "1", "viewBox": "0 0 48 48", "enableBackground": "new 0 0 48 48" }, "child": [{ "tag": "g", "attr": { "fill": "#37474F" }, "child": [{ "tag": "path", "attr": { "d": "M38.5,44.6l-4-4l2.1-2.1l4,4c0.6,0.6,0.6,1.5,0,2.1l0,0C40.1,45.1,39.1,45.1,38.5,44.6z" }, "child": [] }, { "tag": "path", "attr": { "d": "M9.5,44.6l4-4l-2.1-2.1l-4,4c-0.6,0.6-0.6,1.5,0,2.1l0,0C7.9,45.1,8.9,45.1,9.5,44.6z" }, "child": [] }] }, { "tag": "circle", "attr": { "fill": "#C62828", "cx": "24", "cy": "24", "r": "20" }, "child": [] }, { "tag": "circle", "attr": { "fill": "#eee", "cx": "24", "cy": "24", "r": "16" }, "child": [] }, { "tag": "rect", "attr": { "x": "19", "y": "22.1", "transform": "matrix(-.707 -.707 .707 -.707 12.904 62.537)", "fill": "#E53935", "width": ".8", "height": "13" }, "child": [] }, { "tag": "rect", "attr": { "x": "23", "y": "11", "width": "2", "height": "13" }, "child": [] }, { "tag": "rect", "attr": { "x": "26.1", "y": "22.7", "transform": "matrix(-.707 .707 -.707 -.707 65.787 27.25)", "width": "2.3", "height": "9.2" }, "child": [] }, { "tag": "circle", "attr": { "cx": "24", "cy": "24", "r": "2" }, "child": [] }, { "tag": "circle", "attr": { "fill": "#C62828", "cx": "24", "cy": "24", "r": "1" }, "child": [] }, { "tag": "rect", "attr": { "x": "22", "y": "1", "fill": "#37474F", "width": "4", "height": "3" }, "child": [] }, { "tag": "g", "attr": { "fill": "#37474F" }, "child": [{ "tag": "path", "attr": { "d": "M44.4,16.2c2.5-3.5,2.1-8.4-1-11.5c-3.1-3.1-8-3.5-11.5-1L44.4,16.2z" }, "child": [] }, { "tag": "path", "attr": { "d": "M3.6,16.2c-2.5-3.5-2.1-8.4,1-11.5c3.1-3.1,8-3.5,11.5-1L3.6,16.2z" }, "child": [] }] }] })(props);
  }

  // man/hoi-mentor/CachDung.tsx
  var import_app45 = __toESM(require_app());
  var import_chung41 = __toESM(require_chung());
  var import_man27 = __toESM(require_man());

  // man/hoi-mentor/chung.tsx
  var import_react28 = __toESM(require_react());
  var import_app44 = __toESM(require_app());
  var import_chung40 = __toESM(require_chung());
  var import_jsx_runtime39 = __toESM(require_jsx_runtime());
  var Q = import_app44.A.mq;
  var T = (k, v) => Q.tx(k, v);
  var C = () => Q.cfg();
  var mmss3 = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1e3));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };
  var noi = (ds, giua = " · ") => ds.filter(Boolean).join(giua);
  var phongCua = (id) => Q.rooms().find((x) => x.id === id) || {};
  var tenPhongChon = (id) => id ? Q.roomLabel(Q.roomsAll().find((r) => r.id === id)) || T("wLabel") : T("wAny");
  var chuCai = (n) => String(n || "").trim().split(/\s+/).slice(-2).map((w) => w.charAt(0)).join("").toUpperCase() || "M";
  var soPhong = (r) => {
    const n = String(Q.roomName(r)), d = n.match(/\d+/);
    return d ? d[0] : n.replace(/^(Phòng|Phong)\s*/i, "").charAt(0).toUpperCase() || "P";
  };
  var dangNghi = (want) => {
    const L = Q.liveNow().filter((id) => !want || id === want);
    return L.length > 0 && L.every((id) => {
      var _a;
      return (_a = Q.liveBy(id)) == null ? void 0 : _a.pause;
    });
  };
  var dienThoai = () => import_app44.A.khopMan("(max-width: 760px), (pointer: coarse)");
  var sapHet = (e) => Q.turnLeft(e) <= (C().warnMins || 1) * 6e4;
  var coKyNang2 = (e) => !!e.skill && e.skill !== T("skillAny");
  function useMoiGiay() {
    const ve3 = (0, import_react28.useReducer)((n) => n + 1, 0)[1];
    (0, import_react28.useEffect)(() => Q.moiGiay(() => ve3()), []);
  }
  var DsTep = ({ ds }) => ds && ds.length ? /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("span", { className: "mq-files flex flex-wrap gap-1.5", children: ds.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("span", { className: "mq-file", children: [
    /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(import_chung40.Icon, { ve: "clip", s: 13 }),
    " ",
    f.name
  ] }, i)) }) : null;
  var ChuHoi = ({ e, trong = "qNone" }) => Q.noQ(e.text) ? /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("p", { className: "muted mq-noq", children: T(trong) }) : /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("p", { children: e.text });
  function CauDam({ khoa, o: o2, v, children }) {
    const [a, b] = T(khoa, { ...v, [o2]: "\0" }).split("\0");
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)(import_jsx_runtime39.Fragment, { children: [
      a,
      children,
      b
    ] });
  }
  var HinhMentor = ({ className }) => T("heroImg") ? /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("img", { src: import_app44.A.tep(T("heroImg")), alt: "", width: 560, height: 345, decoding: "async", className: "block h-auto " + (className || "") }) : null;

  // man/hoi-mentor/CachDung.tsx
  var import_jsx_runtime40 = __toESM(require_jsx_runtime());
  var BUOC2 = [
    { ve: FcConferenceCall, so: "bg-grnT text-grnI", chu: () => T("how1") },
    { ve: FcSurvey, so: "bg-bluT text-blu", chu: () => T("how2") + (Q.rooms().length > 1 ? " " + T("how2b") : "") },
    { ve: FcAlarmClock, so: "bg-ambT text-amb", chu: () => T("how3", { s: C().callSecs || 30, n: C().maxCalls || 2 }) },
    { ve: FcVideoCall, so: "bg-redT text-redI", chu: () => T("how4", { n: C().turnMins || 10 }) },
    { ve: FcFaq, so: "bg-purT text-pur", chu: () => T("how5") }
  ];
  function CachDung() {
    var _a;
    return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("details", { className: "card pad mq-how [container-type:inline-size]", open: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("summary", { className: "cursor-pointer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("b", { className: "text-17", children: T("howTitle") }),
        T("howSub") ? /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { className: "block mt-0.5 text-14 text-mute", children: T("howSub") }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("ol", { role: "list", className: "list-none m-0 mt-4 p-0 grid gap-2.5 [@container_(min-width:900px)]:grid-cols-5 [@container_(min-width:900px)]:gap-6", children: BUOC2.map(({ ve: Ve, so: so2, chu: chu23 }, i) => /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(
        "li",
        {
          className: "relative grid grid-cols-[40px_1fr_auto] gap-x-3 gap-y-1 items-center p-3.5 [@container_(min-width:900px)]:items-start rounded-14 border border-line bg-card [@container_(min-width:900px)]:grid-cols-[1fr_auto] [@container_(min-width:900px)]:row-span-3 [@container_(min-width:900px)]:[grid-template-rows:subgrid] [@container_(min-width:900px)]:gap-y-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { className: "row-span-2 self-start [@container_(min-width:900px)]:row-span-1", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(Ve, { size: 40, className: "block" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("b", { className: "text-15 text-ink [@container_(min-width:900px)]:row-start-2 [@container_(min-width:900px)]:col-span-2", children: T("how" + (i + 1) + "T", { n: C().turnMins || 10 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
              "span",
              {
                className: "self-start px-2 py-0.5 rounded-full text-12 font-bold [@container_(min-width:900px)]:row-start-1 [@container_(min-width:900px)]:col-start-2 " + so2,
                "aria-hidden": "true",
                children: "0" + (i + 1)
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("p", { className: "m-0 text-14 text-ink2 col-start-2 col-span-2 [@container_(min-width:900px)]:col-start-1", children: chu23() }),
            i < BUOC2.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { className: "hidden absolute top-1/2 -right-6 w-6 [transform:translateY(-50%)] place-items-center text-faint [@container_(min-width:900px)]:grid", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(import_chung41.Icon, { ve: "next", s: 14 }) }) : null
          ]
        },
        i
      )) }),
      Q.consent() && !((_a = import_app45.A.auth) == null ? void 0 : _a.trial) ? /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("p", { className: "muted mx-0 mt-3 mb-0 text-13 flex gap-2.5 items-center flex-wrap", children: [
        T("cWhen", { d: import_app45.A.fmtDate(Q.consentGet().at) }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
          "button",
          {
            type: "button",
            className: "btn btn-sm b-o",
            "data-mqa": "cOff",
            onClick: (ev) => {
              Q.consentSet(false);
              import_app45.A.toast(T("cOffDone"), "ok");
              (0, import_man27.veLai)(ev.currentTarget);
            },
            children: T("cOff")
          }
        )
      ] }) : null
    ] });
  }

  // man/hoi-mentor/ghi-chu.ts
  var KHOA3 = "itts-mq-mynote";
  var NGAY = 864e5;
  var docHet = () => {
    try {
      const o2 = JSON.parse(localStorage.getItem(KHOA3) || "{}"), now = Date.now();
      Object.keys(o2).forEach((k) => {
        const cu = o2[k] ? now - (+o2[k].at || 0) : Infinity;
        if (cu > 30 * NGAY || o2[k].sent && cu > 3 * NGAY) delete o2[k];
      });
      return o2;
    } catch (x) {
      return {};
    }
  };
  var luuHet = (o2) => {
    try {
      localStorage.setItem(KHOA3, JSON.stringify(o2));
    } catch (x) {
    }
  };
  var lichSu2 = null;
  var docLuc = 0;
  var dangDoc = false;
  var luotCu = () => lichSu2 || [];
  function docLichSu(xong) {
    if (!Q.api() || dangDoc || Date.now() - docLuc < 12e4) return;
    dangDoc = true;
    docLuc = Date.now();
    Q.send("myhist", {}).then((r) => {
      dangDoc = false;
      if (r && Array.isArray(r.myhist)) {
        lichSu2 = r.myhist;
        xong();
      }
    });
  }
  var luot = (id) => {
    const d = Q.read(false);
    return d.list.concat(d.hist, luotCu()).find((x) => x.id === id && x.me) || null;
  };
  var ghiChu = (id) => {
    var _a;
    const L = docHet()[id];
    return L ? L.t : ((_a = luot(id)) == null ? void 0 : _a.myNote) || "";
  };
  var loi = /* @__PURE__ */ new Set();
  var nghe = /* @__PURE__ */ new Set();
  var hen = {};
  var bao = () => nghe.forEach((f) => f());
  var ngheGhiChu = (f) => {
    nghe.add(f);
    return () => {
      nghe.delete(f);
    };
  };
  var trangThaiGhiChu = (id) => {
    const L = docHet()[id];
    if (!L && !ghiChu(id)) return "";
    if (!Q.api()) return "tlSavedLocal";
    return loi.has(id) ? "tlFail" : L && !L.sent ? "tlSaving" : "tlSaved";
  };
  function gui(id) {
    const L = docHet()[id];
    if (!L || L.sent || !Q.api()) return;
    Q.send("mynote", { id, t: L.t }).then((r) => {
      if (!r || r.ok === false && r.error !== "not_found") loi.add(id);
      else {
        const o2 = docHet();
        if (o2[id] && o2[id].at === L.at) {
          o2[id].sent = 1;
          luuHet(o2);
        }
        const e = luot(id);
        if (e) Object.assign(e, { myNote: L.t, myNoteAt: Date.now() });
      }
      bao();
    });
  }
  function ghi(id, t9) {
    const o2 = docHet();
    o2[id] = { t: t9, at: Date.now() };
    luuHet(o2);
    loi.delete(id);
    clearTimeout(hen[id]);
    hen[id] = window.setTimeout(() => gui(id), 1200);
    bao();
  }
  function guiLaiGhiChu() {
    setTimeout(() => {
      const o2 = docHet();
      Object.keys(o2).forEach((id) => {
        if (o2[id].sent) return;
        loi.delete(id);
        gui(id);
      });
    }, 1500);
  }

  // man/hoi-mentor/LichSu.tsx
  var import_react30 = __toESM(require_react());
  var import_app48 = __toESM(require_app());
  var import_chung47 = __toESM(require_chung());
  var import_html27 = __toESM(require_html());

  // man/hoi-mentor/TrongPhong.tsx
  var import_react29 = __toESM(require_react());
  var import_app47 = __toESM(require_app());
  var import_chung45 = __toESM(require_chung());
  var import_html26 = __toESM(require_html());

  // man/hoi-mentor/phong-zoom.ts
  var import_app46 = __toESM(require_app());
  var Z = {
    trong: false,
    dangMo: false,
    noi: false,
    choDuyet: false,
    loi: "",
    khung: null
  };
  var henDuyet = 0;
  var henHinh = 0;
  var henGiu = 0;
  var ve = () => import_app46.A.rerenderView();
  var nhoLuot = (id) => {
    try {
      if (id) sessionStorage.setItem("itts-mq-auto", id);
      else sessionStorage.removeItem("itts-mq-auto");
    } catch (x) {
    }
  };
  var luotDangNho = () => {
    try {
      return sessionStorage.getItem("itts-mq-auto") || "";
    } catch (x) {
      return "";
    }
  };
  function dongZoom() {
    nhoLuot("");
    Q.engage("");
    Object.assign(Z, { trong: false, khung: null, choDuyet: false, noi: false });
    clearInterval(henDuyet);
    clearInterval(henHinh);
    clearInterval(henGiu);
  }
  var baoLoi = () => import_app46.A.toast(T("tZoomLink"), { type: "err", long: true, key: "mq-zoom" });
  var maLoi = (z) => z.code ? T("tZoomCode", { code: z.code }) : "-";
  function choDuocVao(id) {
    clearInterval(henDuyet);
    let n = 0;
    const xem2 = () => {
      if (!Q.zoom.on()) return clearInterval(henDuyet);
      const u = Q.zoom.me(), cho = !u || !!(u.isHold || u.bHold);
      if (!cho || !u && n > 15) {
        clearInterval(henDuyet);
        const truoc = Z.choDuyet;
        Z.choDuyet = false;
        Q.enter(id);
        if (truoc || n === 0) ve();
        return;
      }
      if (!Z.choDuyet) {
        Z.choDuyet = true;
        ve();
      }
      if (n % 8 === 0) Q.hold(id);
      n++;
    };
    xem2();
    if (Z.choDuyet) henDuyet = window.setInterval(xem2, 1e3);
  }
  function vaoZoom(e) {
    Z.dangMo = true;
    Z.loi = "";
    Q.engage(e.id);
    nhoLuot(e.id);
    ve();
    const hong = (z) => {
      dongZoom();
      Q.zoom.leave();
      Z.loi = maLoi(z);
      baoLoi();
      ve();
    };
    Q.ticket(e.id).then((t9) => {
      Z.dangMo = false;
      if (!t9 || !t9.signature) {
        Q.engage("");
        import_app46.A.toast(T("tNoZoom"), { type: "err", long: true, key: "mq-zoom" });
        ve();
        return;
      }
      const khung = document.createElement("div");
      khung.className = "mq-zhost";
      khung.setAttribute("data-keep", "");
      Object.assign(Z, { trong: true, noi: true, khung });
      ve();
      clearInterval(henGiu);
      let lan = 0;
      henGiu = window.setInterval(() => {
        if (!Z.noi) clearInterval(henGiu);
        else if (++lan > 11) hong({});
        else Q.hold(e.id);
      }, 8e3);
      const xong = () => {
        const x = Q.mine(Q.read());
        if (x && x.status === "in") Q.end(x.id, "self");
        dongZoom();
        ve();
      }, L = Q.liveBy(e.room);
      Q.zoom.join(khung, t9, Q.meName() + (t9.code ? " (" + t9.code + ")" : ""), xong, { img: phongCua(e.room).img || "", mentor: L && L.by || "" }).then(() => {
        if (Z.khung !== khung) {
          if (!Z.khung) Q.zoom.leave();
          return;
        }
        const vaoRoi = () => {
          clearInterval(henHinh);
          clearInterval(henGiu);
          Z.noi = false;
          ve();
          choDuocVao(e.id);
        };
        let n = 0;
        clearInterval(henHinh);
        const xem2 = () => {
          if (Z.khung !== khung) return clearInterval(henHinh);
          const u = Q.zoom.me();
          if (u && (u.isHold || u.bHold) || Q.zoom.shown(khung)) return vaoRoi();
          if (++n > 20) {
            clearInterval(henHinh);
            const z = { code: T("zNoVid"), reason: "no video frame", kind: "video", at: Date.now() };
            try {
              localStorage.setItem("itts-mq-zerr", JSON.stringify(z));
              console.warn("[Hỏi Mentor] Khung gọi video không hiện", z);
            } catch (x) {
            }
            hong(z);
          }
        };
        xem2();
        if (Z.noi) henHinh = window.setInterval(xem2, 500);
      }).catch((err) => {
        const z = Q.zoom.why(err);
        dongZoom();
        Q.zoom.leave();
        if (z.kind === "notStarted") import_app46.A.toast(T("tZoomWait"), { type: "warn", long: true, key: "mq-zoom" });
        else {
          Z.loi = z.kind === "video" ? T("zNoVid") : maLoi(z);
          baoLoi();
        }
        ve();
      });
    }).catch(() => {
      Z.dangMo = false;
      Z.loi = "-";
      Q.engage("");
      ve();
    });
  }

  // man/hoi-mentor/TrongPhong.tsx
  var import_jsx_runtime41 = __toESM(require_jsx_runtime());
  function DongHoLuot({ e, nhat }) {
    useMoiGiay();
    const dung = Q.paused(e), chu23 = Z.choDuyet && e.status !== "in" ? "tHeld" : e.status !== "in" ? "tEntering" : dung ? e.pz === "m" ? "tPauseM" : "tPauseS" : "tLeft";
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(
      "span",
      {
        className: "mq-z-t inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2A2E37] text-white font-bold [font-variant-numeric:tabular-nums]" + (nhat ? " lite" : "") + (e.status !== "in" ? "" : dung ? " pause" : sapHet(e) ? " warn" : ""),
        "data-mq-turn": e.status === "in" ? "" : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_chung45.Icon, { ve: "timer", s: 15 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { children: T(chu23, { s: mmss3(Q.turnLeft(e)) }) })
        ]
      }
    );
  }
  function TuMentor({ e }) {
    const h = e.hw, dang = h && h.t && import_app47.A.QTYPES[h.t];
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
      h && dang ? /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("p", { className: "mq-hw", children: [
        /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("b", { children: [
          T("hwLabel"),
          ":"
        ] }),
        " ",
        import_app47.A.uiTx("hwItem", { dang: dang.name, n: h.n }),
        h.due ? " · " + import_app47.A.uiTx("hwDue", { ngay: h.due.slice(8, 10) + "/" + h.due.slice(5, 7) }) : null,
        h.msg ? /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("br", {}),
          h.msg
        ] }) : null,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
          "a",
          {
            className: "btn btn-sm b-o",
            href: import_app47.A.url.mentorHw(e.id + "-" + (h.at || 0)),
            ...e.status === "in" ? { target: "_blank", rel: "noopener" } : {},
            children: import_app47.A.uiTx("hwGo")
          }
        )
      ] }) : null,
      (e.docs || []).length ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("ul", { className: "mq-docs m-0 p-0 [list-style:none] flex flex-col gap-1", children: e.docs.map((z, i) => /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("a", { href: z.u, target: "_blank", rel: "noopener", children: [
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_chung45.Icon, { ve: "clip", s: 13 }),
        " ",
        z.t || z.u
      ] }) }, i)) }) : null
    ] });
  }
  var NoiDungHoi = ({ e, trong }) => /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
    coKyNang2(e) ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "tag t-blu", children: e.skill }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_html26.Html, { h: Q.ctxHTML(e.ctx) }),
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(ChuHoi, { e, trong }),
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(DsTep, { ds: e.files })
  ] });
  function OGhiChu({ e }) {
    const [go, dat] = (0, import_react29.useState)(null), ve3 = (0, import_react29.useReducer)((n) => n + 1, 0)[1];
    (0, import_react29.useEffect)(() => ngheGhiChu(ve3), []);
    const st = trangThaiGhiChu(e.id);
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("label", { className: "vh", htmlFor: "mq-mynote", children: T("tlNote") }),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
        "textarea",
        {
          id: "mq-mynote",
          className: "mq-tl-note",
          "data-mqmynote": e.id,
          rows: 6,
          placeholder: T("tlNotePh"),
          value: go != null ? go : ghiChu(e.id),
          onChange: (ev) => {
            dat(ev.target.value);
            ghi(e.id, ev.target.value);
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("small", { className: "muted min-h-[1em]", children: st ? T(st) : "" })
    ] });
  }
  var NHO2 = {};
  function CongCu({ e }) {
    const ve3 = (0, import_react29.useReducer)((n2) => n2 + 1, 0)[1], G = NHO2[e.id] = NHO2[e.id] || { the: Q.noQ(e.text) && !(e.files || []).length && !e.ctx ? "n" : "q", xem: 0 }, n = (e.docs || []).length + (e.hw && e.hw.t ? 1 : 0);
    (0, import_react29.useLayoutEffect)(() => {
      if (n > G.xem && G.the === "q" && !G.tuChuyen && !dienThoai()) Object.assign(G, { tuChuyen: true, the: "m" });
      if (G.the === "m" && G.xem !== n) {
        G.xem = n;
        ve3();
      }
    }, [n]);
    const nut = (k, chu23) => /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(
      "button",
      {
        type: "button",
        role: "tab",
        "data-mqtab": k,
        "aria-selected": G.the === k,
        onClick: () => {
          G.the = k;
          if (k === "m") G.xem = n;
          ve3();
        },
        children: [
          T(chu23),
          k === "m" && n > G.xem ? /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "w-2 h-2 rounded-[50%] bg-red flex-none", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "vh", children: T("tlNew") })
          ] }) : null
        ]
      }
    );
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("aside", { className: "mq-tools bg-[color:var(--card,#fff)] text-ink rounded-14 p-3 flex flex-col gap-3 min-w-0 max-h-[640px] overflow-auto max-1080:max-h-none", "aria-label": T("tlAria"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "sh-seg mq-tl-seg self-stretch", role: "tablist", children: [
        nut("q", "tlQ"),
        nut("m", "tlM"),
        nut("n", "tlNote")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("div", { className: "mq-tl-body flex flex-col gap-2.5 text-15 min-w-0 wrap-anywhere", role: "tabpanel", children: G.the === "q" ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(NoiDungHoi, { e }) : G.the === "n" ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(OGhiChu, { e }) : n ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(TuMentor, { e }) : /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("p", { className: "muted", children: T("tlMEmpty") }) })
    ] });
  }
  var DangNoi = ({ phong, chu: chu23 }) => /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "mq-zheld", role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("span", { className: "mq-zring relative grid place-items-center", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "mq-z-av w-24 h-24 rounded-[50%] grid place-items-center text-36 font-extrabold bg-ac text-white", children: phong })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("p", { children: T(chu23) })
  ] });
  function KhungZoom({ phong }) {
    const cho = (0, import_react29.useRef)(null);
    (0, import_react29.useLayoutEffect)(() => {
      if (Z.khung && Z.khung.parentNode !== cho.current) cho.current.appendChild(Z.khung);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("div", { id: "mq-zslot", className: "mq-zslot", ref: cho, children: Z.noi ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(DangNoi, { phong, chu: "zConn" }) : Z.choDuyet ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(DangNoi, { phong, chu: "zHeld" }) : null });
  }
  var NutPhong = ({ viec, tat: tat2, ve: ve3, chu: chu23, bam }) => /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("button", { className: "mq-z-b" + (viec === "end" ? " end" : tat2 ? " off" : ""), "data-mqa": viec, "aria-pressed": viec === "end" ? void 0 : !tat2, onClick: bam, children: [
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_chung45.Icon, { ve: ve3, s: 20 }),
    /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("small", { children: T(chu23) })
  ] });
  function TrongPhong({ m, e }) {
    const r = phongCua(e.room), ten = Q.roomLabel(r), that = Z.trong, doi = (k) => () => {
      m[k] = !m[k];
      import_app47.A.rerenderView();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("section", { className: "mq-zoom" + (that ? " mq-zreal" : ""), "data-tour-at": "mq-main", "aria-label": "Phòng Zoom " + ten, children: [
      /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "flex justify-between items-center gap-2.5 text-14 px-1 py-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("b", { children: ten }) }),
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(DongHoLuot, { e })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "grid grid-cols-[minmax(0,1fr)_340px] gap-3 items-stretch max-1080:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "min-w-0 flex flex-col gap-2.5", children: [
          that ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(KhungZoom, { phong: soPhong(r) }) : /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "mq-z-stage", children: [
            /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "mq-z-tile flex flex-col items-center gap-2.5 big", children: [
              /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "mq-z-av w-24 h-24 rounded-[50%] grid place-items-center text-36 font-extrabold bg-ac text-white", children: soPhong(r) }),
              /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("small", { children: Q.mentorOf(r).name || "Mentor" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "mq-z-tile flex flex-col items-center gap-2.5 me", children: [
              m.cam ? /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "mq-z-av w-24 h-24 rounded-[50%] grid place-items-center text-36 font-extrabold bg-ac text-white me", children: String(e.name || "B").split(" ").pop().charAt(0) }) : /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "text-[#A3A9B6]", children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(import_chung45.Icon, { ve: "videoOff", s: 22 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("small", { children: T("zYou") + (m.mic ? "" : " · " + T("zMicOff")) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { className: "flex justify-center gap-2.5 flex-wrap", children: [
            that ? null : /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(NutPhong, { viec: "mic", tat: !m.mic, ve: m.mic ? "mic" : "micOff", chu: m.mic ? "zMic" : "zMicOn", bam: doi("mic") }),
              /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(NutPhong, { viec: "cam", tat: !m.cam, ve: m.cam ? "video" : "videoOff", chu: m.cam ? "zCam" : "zCamOn", bam: doi("cam") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(NutPhong, { viec: "end", ve: "phoneOff", chu: that ? "zEnd" : "zLeave", bam: () => m.ketThuc(e) })
          ] }),
          that ? null : /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("p", { className: "text-[12.5px] text-[#A3A9B6] text-center", children: T("zDemo") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(CongCu, { e })
      ] })
    ] });
  }

  // man/hoi-mentor/LichSu.tsx
  var import_jsx_runtime42 = __toESM(require_jsx_runtime());
  var Dong2 = ({ cls, dau: dau2, nho: nho4, children }) => /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("li", { className: "mq-h flex flex-col items-start gap-1 px-0 py-2.5 [border-bottom:1px_solid_var(--line)] last:[border-bottom:0] [&_p]:whitespace-pre-line [&_p]:text-15" + (cls || ""), children: [
    /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "row", children: [
      dau2,
      /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("small", { className: "muted mq-hm", children: nho4 })
    ] }),
    children
  ] });
  var TU = { queue: "hFromQ", note: "hFromNote", tutor: "hFromTutor" };
  function DongHoi({ m, a }) {
    var _a, _b, _c, _d;
    const tre = Q.askLate(a), tu = TU[a.from || ""] || a.trial && "hTrial", nut = (viec, ve3, chu23, bam) => /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("button", { className: "btn btn-sm b-o", "data-mqk": viec + "|" + a.id, onClick: () => bam(a), children: [
      /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_chung47.Icon, { ve: ve3, s: 15 }),
      " ",
      T(chu23)
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
      Dong2,
      {
        dau: /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_jsx_runtime42.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag t-blu", children: a.skill || "Câu hỏi" }),
          a.status === "ans" ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag t-grn", children: T("sAns") }) : a.status === "off" ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag t-gray", children: T("sOff") }) : /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_jsx_runtime42.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag " + (((_a = import_app48.A.auth) == null ? void 0 : _a.trial) ? "t-gray" : "t-amb"), children: ((_b = import_app48.A.auth) == null ? void 0 : _b.trial) ? import_app48.A.uiTx("tryMqTag", {}) : T("sNew") }),
            tre || ((_c = import_app48.A.auth) == null ? void 0 : _c.trial) ? null : /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("small", { className: "muted mq-hm", children: T("aWhen", { next: Q.askTxt(a.at) }) })
          ] })
        ] }),
        nho: noi([T("hSent", { time: Q.when(a.at) }), tu && T(tu)]),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_html27.Html, { h: Q.ctxHTML(a.ctx) }),
          /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { children: a.text }),
          /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(DsTep, { ds: a.files }),
          /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_html27.Html, { h: Q.threadHTML(a) }),
          tre && !((_d = import_app48.A.auth) == null ? void 0 : _d.trial) ? /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "flex items-center gap-2.5 flex-wrap bg-acT rounded-12 px-3 py-2.5 mt-2 [&_p]:m-0 [&_p]:flex-[1_1_200px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { children: import_app48.A.uiTx("mqLate") }),
            import_app48.A.zaloNo() ? /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
              "button",
              {
                type: "button",
                className: "btn btn-sm b-o",
                "data-mqtre": "",
                onClick: () => import_app48.A.zaloGo(import_app48.A.uiTx("mqLateZ"), [], "", { ask: import_app48.A.uiTx("mqLateAsk"), end: import_app48.A.uiTx("zmCheck") }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_chung47.Icon, { ve: "zalo", s: 16 }),
                  " ",
                  import_app48.A.uiTx("hbZalo")
                ]
              }
            ) : null
          ] }) : null,
          a.status === "off" ? null : /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: "row mq-hacts", children: a.status === "ans" ? nut("more", "chat", "bMore", (q) => m.hoiThem(q)) : /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_jsx_runtime42.Fragment, { children: [
            nut("edit", "pen", "bEdit", (q) => m.suaCau(q)),
            nut("add", "plus", "bAdd", (q) => m.boSung(q)),
            nut("off", "x", "bOff", (q) => m.rutCau(q))
          ] }) })
        ]
      }
    );
  }
  function DongLuot({ e }) {
    const cuaMinh = ghiChu(e.id), gap = e.status === "done";
    return /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
      Dong2,
      {
        dau: /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_jsx_runtime42.Fragment, { children: [
          coKyNang2(e) ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag t-blu", children: e.skill }) : null,
          gap && e.lost ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag t-amb", children: T("hLost") }) : gap ? /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("span", { className: "tag t-grn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_chung47.Icon, { ve: "video", s: 13 }),
            " ",
            T("hMet")
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag t-gray", children: Q.skipTx(e) }),
          e.usedSession ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "tag t-gray", children: T("hUsed") }) : null
        ] }),
        nho: noi([
          e.mtn ? T("hWith", { who: e.mtn }) : Q.roomLabel(phongCua(e.room)),
          Q.when(e.inAt || e.at),
          gap && +(e.used || 0) > 0 && T("hDur", { t: mmss3(+e.used) })
        ]),
        children: [
          Q.noQ(e.text) ? null : /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(ChuHoi, { e }),
          e.tip || (e.docs || []).length || e.hw && e.hw.t ? /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "mq-ans self-stretch px-3.5 py-2.5 bg-grnT rounded-10 flex flex-col gap-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("b", { children: T("hTip", { who: e.noteBy || "Mentor" }) }),
            e.tip ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { children: e.tip }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(TuMentor, { e })
          ] }) : null,
          cuaMinh ? /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "mq-ans self-stretch px-3.5 py-2.5 bg-grnT rounded-10 flex flex-col gap-1 mq-mynote", children: [
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("b", { children: T("tlNoteH") }),
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { children: cuaMinh })
          ] }) : null
        ]
      }
    );
  }
  var nhom = (t9) => {
    const n = Math.round((Date.parse(Q.vday()) - Date.parse(Q.vday(t9))) / 864e5);
    return n <= 0 ? "gToday" : n === 1 ? "gYest" : n < 7 ? "gWeek" : n < 30 ? "gMonth" : "gOld";
  };
  function LichSu2({ m, d, loc: loc2, doiLoc }) {
    (0, import_react30.useEffect)(() => docLichSu(() => /^#\/hoi-mentor/.test(import_app48.A.loc.hash) && import_app48.A.rerenderView()));
    const hoi2 = d.asks.filter((a) => a.me).map((a) => ({ t: a.at, k: "a" + a.id, ve: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(DongHoi, { m, a }) })), daCo2 = /* @__PURE__ */ new Set(), luot2 = d.list.concat(d.hist, luotCu()).filter((e) => {
      if (!e.me || !["done", "skip"].includes(e.status) || daCo2.has(e.id)) return false;
      daCo2.add(e.id);
      return true;
    }), gap = luot2.filter((e) => e.status === "done"), bu = (d.cred || []).filter((c) => c.me).map((c) => ({
      t: c.at,
      k: "c" + c.at,
      ve: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
        Dong2,
        {
          cls: " mq-cred",
          dau: /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("span", { className: "tag t-grn", children: [
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_chung47.Icon, { ve: "plus", s: 13 }),
            " ",
            T("hCred", { n: c.n || 1 })
          ] }),
          nho: noi([c.by, Q.when(c.at)]),
          children: c.why ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { children: c.why }) : null
        }
      )
    })), cacLuot = luot2.map((e) => ({ t: e.endAt || e.at, k: "e" + e.id, ve: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(DongLuot, { e }) })), ds = (loc2 === "turn" ? cacLuot.concat(bu) : loc2 === "ask" ? hoi2 : hoi2.concat(cacLuot, bu)).sort((a, b) => b.t - a.t), coLoc = hoi2.length + luot2.length > 0;
    if (!ds.length && !coLoc && !Q.right().ok) return null;
    const tong = gap.reduce((t9, e) => t9 + (+(e.used || 0) || 0), 0), trang2 = import_app48.A.pager("mq-hist", ds, {
      per: Math.max(3, C().histPer || 5),
      key: loc2,
      don: "pgkMuc"
    });
    let cu = "";
    return /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("section", { className: "stack", "data-tour-at": "mq-asks", children: [
      /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "sec-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("h2", { children: T("hTitle") }),
        coLoc ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: "sh-seg mq-h-seg", role: "tablist", "aria-label": T("hTitle"), children: [
          ["all", "hTabAll"],
          ["turn", "hTabTurn"],
          ["ask", "hTabAsk"]
        ].map(([k, chu23]) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("button", { type: "button", role: "tab", "data-mqhtab": k, "aria-selected": loc2 === k, onClick: (ev) => doiLoc(k, ev.currentTarget), children: T(chu23) }, k)) }) : null
      ] }),
      ds.length ? /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_jsx_runtime42.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("ul", { className: "card pad mq-hist", "data-pgl": "mq-hist", children: [
          loc2 === "turn" && gap.length ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("li", { className: "mq-h-sum muted", children: T("hSum", { n: gap.length, m: tong < 6e4 ? T("hUnder1") : Math.round(tong / 6e4) }) }) : null,
          trang2.rows.map((x) => {
            const g = nhom(x.t), dau2 = g !== cu;
            cu = g;
            return [
              dau2 ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("li", { className: "mq-hg eyebrow", children: T(g) }, g) : null,
              /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_react30.Fragment, { children: x.ve }, x.k)
            ];
          })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_html27.Html, { h: trang2.html })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: "card empty", children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { className: "muted", children: T(loc2 === "turn" ? "hTurnEmpty" : loc2 === "ask" ? "hAskEmpty" : "hEmpty") }) })
    ] });
  }

  // man/hoi-mentor/may.ts
  var import_app49 = __toESM(require_app());
  var H = () => import_app49.A.hoiMentor;
  var esc = import_app49.A.esc;
  var p = (chu23) => `<p class="muted">${esc(chu23)}</p>`;
  var ve2 = () => import_app49.A.rerenderView();
  var LUC_MO = performance.timeOrigin;
  var daTuVao = "";
  var MAT = "itts-mq-lost";
  var daBaoMat = (id) => {
    try {
      return localStorage.getItem(MAT) === id;
    } catch (x) {
      return false;
    }
  };
  var MayMentor = class {
    constructor() {
      __publicField(this, "F", H().nhap());
      __publicField(this, "mo", false);
      /* đã mở ô ghi câu hỏi */
      __publicField(this, "sua", false);
      /* đang sửa câu hỏi của lượt đang chờ */
      __publicField(this, "loi", "");
      __publicField(this, "thieuDongY", false);
      __publicField(this, "mic", true);
      __publicField(this, "cam", false);
      __publicField(this, "dau", "");
      /* trạng thái lần vẽ gần nhất */
      __publicField(this, "daNhac", "");
    }
    /* lượt đã báo sắp hết giờ */
    vao() {
      H().khiTra = () => {
        Object.assign(this.F, H().nhap());
        this.mo = true;
        ve2();
      };
      const thoi = Q.moiGiay((d) => this.moiGiay(d));
      return () => {
        H().khiTra = null;
        thoi();
      };
    }
    luu() {
      H().luuNhap(this.F);
    }
    xoaNhap() {
      Object.assign(this.F, { skill: "", text: "", files: [] });
      this.mo = false;
      this.luu();
    }
    /* Đang gõ dở, có tệp, đang sửa hay có lỗi thì giữ ô câu hỏi mở */
    get oMo() {
      return this.mo || this.sua || !!this.F.text.trim() || this.F.files.length > 0 || !!this.loi;
    }
    /* ---------- Mỗi giây ---------- */
    daVe(d) {
      this.dau = this.trangThai(d);
    }
    trangThai(d) {
      const e = Q.mine(d), L = Q.lastMine(d), R = Q.right();
      return JSON.stringify([
        e && [e.id, e.status, e.calls, e.want, e.moved, e.back, e.status === "wait" && Q.fixing(e), Q.paused(e) && e.pz],
        [Z.trong, Z.loi, Z.dangMo, this.sua],
        (d.cred || []).length,
        Q.net().rooms,
        [!!Q.nowSlot(), R.ok, R.text, R.pend],
        L && [L.id, L.status],
        d.list.concat(d.hist).filter((x) => x.me && (x.tip || (x.docs || []).length || x.hw && x.hw.t)).map((x) => [x.id, x.noteAt, x.hw && x.hw.at]),
        d.asks.filter((a) => a.me).map((a) => [a.status, (a.more || []).length, (a.adds || []).length]),
        Q.dev(),
        Q.rooms().map((r) => r.id),
        [Q.loading(), Q.offline(), Q.stale()],
        Q.liveNow().map((id) => {
          var _a;
          return [id, (_a = Q.liveBy(id)) == null ? void 0 : _a.pause];
        }),
        Q.shut(e)
      ]);
    }
    moiGiay(d) {
      const e = Q.mine(d), L = Q.lastMine(d);
      Q.hereSet(e && (e.status === "in" || e.status === "call") && Z.trong && !Z.choDuyet && !Z.noi && Q.zoom.shown(Z.khung) ? "1" : "");
      if (Z.trong && !Z.dangMo) {
        if (e && e.status === "wait" && e.back) {
          this.roiZoom();
          import_app49.A.dialog({ title: T("backTitle"), html: p(T("backText")), ok: T("backOk"), cls: "dlg-sm" });
          return;
        }
        if (L && !["wait", "call", "in"].includes(L.status)) {
          this.roiZoom();
          if (L.lost) return this.baoMat(L);
          const xong = L.status === "done";
          import_app49.A.dialog({
            title: T(xong ? "doneTitle" : "skipTitle"),
            html: p(
              noi(
                [xong && T("nDone", { room: Q.roomLabel(phongCua(L.room)), time: Q.hm(L.endAt || Date.now()) }), L.usedSession && T("nDoneSes"), T("nAgain")],
                " "
              )
            ),
            art: import_app49.A.cam("happy", 72),
            ok: T("doneOk"),
            cls: "dlg-sm"
          });
          return;
        }
      }
      if (!Z.trong && !Z.dangMo && Q.api() && !e && L && L.lost && L.status === "done" && !daBaoMat(L.id) && Date.now() - (L.endAt || 0) < 3 * 36e5 && !document.querySelector(".dlg-back"))
        return this.baoMat(L);
      if (this.trangThai(d) !== this.dau) return ve2();
      if (C().on !== false && Q.api() && e && !Z.trong && !Z.dangMo && !Z.loi && daTuVao !== e.id && Date.now() - Math.max(LUC_MO, Q.coAt()) < 3e4 && (e.status === "in" || e.status === "call" && luotDangNho() === e.id)) {
        daTuVao = e.id;
        return this.vaoPhong(e);
      }
      if (!e || e.status !== "in") import_app49.A.toastClose("mq-warn");
      else if (!Q.paused(e) && sapHet(e) && this.daNhac !== e.id) {
        this.daNhac = e.id;
        import_app49.A.toast(T("tWarn", { n: C().warnMins || 1 }), { type: "warn", long: true, key: "mq-warn" });
      }
    }
    roiZoom() {
      dongZoom();
      Q.zoom.leave();
      ve2();
    }
    /* ---------- Lượt gặp sự cố ---------- */
    baoMat(L) {
      try {
        localStorage.setItem(MAT, L.id);
      } catch (x) {
      }
      import_app49.A.dialog({
        title: T("lostTitle"),
        html: p(noi([T("lostTurn"), L.usedSession && T("nDoneSes")], " ")),
        art: import_app49.A.cam("think", 72),
        ok: T("lostBtn"),
        cancel: T("lostLater"),
        cls: "dlg-sm"
      }).then((ok) => {
        if (ok) this.xepLai(L);
      });
    }
    /* Điền sẵn câu hỏi cũ; đang trong giờ thì xếp hàng luôn, chưa xếp được thì báo và đưa tới ô câu hỏi */
    xepLai(L) {
      Object.assign(this.F, { skill: L.skill || "", text: Q.noQ(L.text) ? "" : L.text || "", files: (L.files || []).slice(), want: "" });
      this.luu();
      ve2();
      setTimeout(() => {
        const b = document.querySelector('[data-mqa="join"]:not([disabled])');
        if (b) return b.click();
        import_app49.A.toast(T("lostNoJoin"), { type: "warn", long: true });
        const t9 = document.getElementById("mq-text");
        if (t9) {
          t9.scrollIntoView({ block: "center", behavior: "smooth" });
          t9.focus({ preventScroll: true });
        }
      }, 80);
    }
    /* ---------- Ô câu hỏi ---------- */
    moO() {
      this.mo = true;
      ve2();
      setTimeout(() => {
        var _a;
        return (_a = document.getElementById("mq-text")) == null ? void 0 : _a.focus();
      }, 60);
    }
    themTep(ds) {
      const vua = (f) => f.size <= 10 * 1048576, to = ds.filter((f) => !vua(f));
      ds.filter(vua).slice(0, 3 - this.F.files.length).forEach((f) => this.F.files.push({ name: f.name, size: f.size, type: f.type }));
      if (to.length) import_app49.A.toast(T("tBig", { s: to.map((f) => f.name).join(", ") }), "warn");
      this.luu();
    }
    boSua() {
      this.sua = false;
      this.loi = "";
      Object.assign(this.F, { skill: "", text: "", files: [] });
      this.luu();
    }
    batSua(e) {
      Object.assign(this.F, { skill: e.skill || "", text: Q.noQ(e.text) ? "" : e.text, files: (e.files || []).slice() });
      this.sua = true;
    }
    cauGui() {
      const F2 = this.F;
      return { skill: F2.skill || T("skillAny"), text: F2.text.trim() || T("noText"), files: F2.files.slice(), want: F2.want || "" };
    }
    luuSua() {
      const e = Q.mine(Q.read());
      if (e) Q.edit(e.id, this.cauGui());
      this.sua = false;
      this.xoaNhap();
      import_app49.A.toast(T("tSaved"), "ok");
    }
    /* Chưa tích ô đồng ý: tô chữ ô đó, đưa vào tầm nhìn. Trả về true khi đã đồng ý */
    dongY() {
      this.thieuDongY = !Q.consent();
      if (!this.thieuDongY) return true;
      ve2();
      setTimeout(() => {
        const i = document.querySelector("#view .mq-consent input");
        if (!i) return;
        i.closest("label").scrollIntoView({ block: "center", behavior: "smooth" });
        i.focus({ preventScroll: true });
      }, 60);
      return false;
    }
    /* Nhắn câu hỏi: cần viết câu hỏi. Chưa có gói thì trừ vào số câu hỏi thử */
    nhan() {
      if (import_app49.A.auth && import_app49.A.auth.guest) return import_app49.A.loginDlg("mentor");
      this.loi = this.F.text.trim().length < 10 ? T("eText") : "";
      if (this.loi || !this.dongY()) return;
      const thu = !Q.right().text;
      if (thu && Q.freeLeft() <= 0) {
        this.loi = T("aFreeOut");
        return;
      }
      H().gui(this.cauGui(), thu, T("tAsked", { next: Q.askTxt() }));
      this.xoaNhap();
    }
    /* Xếp hàng gặp Zoom: câu hỏi không bắt buộc (hỏi trực tiếp trong phòng) */
    xepHang() {
      if (import_app49.A.auth && import_app49.A.auth.guest) return import_app49.A.loginDlg("mentor");
      this.loi = "";
      if (!this.dongY()) return;
      const q = this.cauGui();
      this.hoiMic().then((ok) => ok ? H().batDauTruoc() : false).then((ok) => {
        if (!ok) return ve2();
        const r = Q.join(q);
        if (r.err) {
          this.loi = r.err;
          return ve2();
        }
        this.xoaNhap();
        Q.sent().then((toi) => {
          var _a;
          return ((_a = import_app49.A.auth) == null ? void 0 : _a.trial) ? import_app49.A.thuGui() : toi ? import_app49.A.toast(T("tQueued"), "ok") : H().chuaGui(q);
        });
        ve2();
        const b = document.querySelector(".mq-live"), t9 = b ? b.getBoundingClientRect().top : 60;
        if (t9 < 60) scrollTo({ top: Math.max(0, scrollY + t9 - 84), behavior: "auto" });
      });
    }
    /* Chưa kiểm thì hỏi quyền mic, camera ngay lúc bấm Xếp hàng; mic bị chặn thì nhắc cách bật lại, vẫn cho xếp hàng */
    hoiMic() {
      const D = Q.dev();
      return (D.mic === "ok" || D.mic === "na" ? Promise.resolve(D) : Q.devCheck()).then((R) => {
        if (Q.dev().noti === "") Q.devNoti();
        if (R.mic !== "block" && R.mic !== "none") return true;
        const chan = R.mic === "block";
        return import_app49.A.dialog({
          cls: "dlg-sm",
          art: import_app49.A.cam("think", 64),
          title: T(chan ? "dBlkTitle" : "dNone"),
          html: p(T(chan ? "dBlkText" : "dNoneText")) + (chan ? `<p class="muted mq-dev-help">${esc(T(Q.devHelp()))}</p>` : ""),
          ok: T("dBlkOk"),
          cancel: T("dBlkNo")
        });
      });
    }
    /* ---------- Lượt của mình ---------- */
    vaoPhong(e) {
      if (Q.api()) return vaoZoom(e);
      Q.enter(e.id);
      this.mic = true;
      this.cam = false;
      ve2();
    }
    roiHang(e) {
      import_app49.A.dialog({ title: T("lvTitle"), html: p(T("lvText")), ok: T("lvOk"), cancel: T("stay"), cls: "dlg-sm" }).then((ok) => {
        if (!ok) return;
        Q.leave(e.id);
        ve2();
      });
    }
    ketThuc(e) {
      import_app49.A.dialog({ title: T("endTitle"), html: p(T("endText")), ok: T("endOk"), cancel: T("stay"), cls: "dlg-sm" }).then((ok) => {
        if (!ok) return;
        Q.end(e.id, "self");
        this.roiZoom();
      });
    }
    chuyenPhong(e, phong, khoa) {
      Q.moveRoom(e.id, phong);
      import_app49.A.toast(T(khoa, { room: tenPhongChon(phong) }), "ok");
      ve2();
    }
    hoiChuyenPhong(e) {
      const nut = this.phongChon(Q.read()).filter((o2) => o2.id !== (e.want || "")).map(
        (o2) => `<button class="btn b-o" data-dlg="w:${esc(o2.id)}">${esc(noi([o2.ten, o2.E && (o2.E.mins ? T("rWait", { n: o2.E.mins }) : T("wNow"))]))}</button>`
      );
      import_app49.A.dialog({
        title: T("mvTitle"),
        cls: "dlg-sm",
        cancel: T("mvKeep"),
        html: `${p(T("mvText"))}<div class="stack mq-moveopts">${nut.join("")}</div>`
      }).then((v) => {
        if (typeof v === "string" && v.indexOf("w:") === 0) this.chuyenPhong(e, v.slice(2), "tMoved");
      });
    }
    /* Chọn phòng khi xếp hàng: mặc định phòng nào trống trước (hàng chung), hoặc chọn đích danh một phòng */
    phongChon(d) {
      return [
        { id: "", ten: T("wAny") },
        ...Q.rooms().filter(Q.roomOpen).map((r) => ({ id: r.id, ten: Q.roomLabel(r) }))
      ].map((o2) => ({
        ...o2,
        E: Q.estimate(d, null, o2.id)
      }));
    }
    /* ---------- Câu hỏi đã gửi ---------- */
    hoiNgay(ten) {
      import_app49.A.mentorAsk({ title: ten }).then(ve2);
    }
    suaCau(q) {
      H().hop(T("kEdit"), Q.cur(q).text, false, T("kEditOk")).then((r) => {
        if (!r) return;
        if (r.text.length < 5) return import_app49.A.toast(T("tShort"), "warn");
        Q.editAsk(q.id, r.text);
        import_app49.A.toast(T("tEdited"), "ok");
        ve2();
      });
    }
    /* Chưa gửi được thì mở lại hộp với đúng chữ vừa gõ */
    chuaToi(moLai) {
      import_app49.A.toast(T("tNotSent2"), { type: "warn", key: "mq-notsent" });
      moLai();
    }
    boSung(q, chu23 = "") {
      H().hop(T("kAdd"), chu23, true, T("kAddOk")).then((r) => {
        if (!r || !r.text && !r.files.length) return;
        Q.addTo(q.id, r.text, r.files);
        Q.sent().then((ok) => ok ? import_app49.A.toast(T("tAdded"), "ok") : this.chuaToi(() => this.boSung(q, r.text)));
        ve2();
      });
    }
    /* Chưa có gói Mentor trả phí: Hỏi thêm tính vào số câu hỏi thử */
    hoiThem(q, chu23 = "") {
      const thu = !Q.right().text, con = Q.freeLeft();
      if (thu && con <= 0) {
        import_app49.A.dialog({ title: T("kMore"), cls: "dlg-sm", html: p(T("kMoreOut")), ok: T("bShop"), cancel: T("fCancel") }).then((ok) => {
          if (ok) import_app49.A.showShop("mentor");
        });
        return;
      }
      H().hop(T("kMore"), chu23, true, T("kMoreOk"), thu ? T("kMoreTrial", { n: con }) : "").then((r) => {
        var _a;
        if (!r) return;
        if (r.text.length < 5) return import_app49.A.toast(T("tShort"), "warn");
        Q.followUp(q.id, r.text, r.files, thu);
        if (thu && !((_a = import_app49.A.auth) == null ? void 0 : _a.trial)) Q.useFree();
        Q.sent().then((ok) => {
          var _a2;
          if ((_a2 = import_app49.A.auth) == null ? void 0 : _a2.trial) return import_app49.A.thuGui();
          if (ok) return import_app49.A.toast(T("tMore"), "ok");
          if (thu) Q.backFree();
          this.chuaToi(() => this.hoiThem(q, r.text));
        });
        ve2();
      });
    }
    rutCau(q) {
      const m = (q.more || []).slice(-1)[0], them = !!m && !m.answer, thu = them ? m.trial : q.trial;
      import_app49.A.dialog({
        title: T("offTitle"),
        html: p(noi([T(them ? "offMore" : "offText"), thu && T("offTrial")], " ")),
        ok: T("offOk"),
        cancel: T("offKeep"),
        cls: "dlg-sm"
      }).then((ok) => {
        if (!ok) return;
        Q.withdraw(q.id);
        Q.sent().then((toi) => import_app49.A.toast(T(toi ? "tOff" : "tNotOff"), toi ? "ok" : { type: "warn" }));
        ve2();
      });
    }
    /* ---------- Bản mẫu ---------- */
    mauNguoiSau() {
      const d = Q.read(), ban = d.list.filter((x) => ["in", "call"].includes(x.status) && !x.me).sort((x, y2) => (x.inAt || x.callAt || 0) - (y2.inAt || y2.callAt || 0))[0], trong = Q.rooms().find((r2) => !d.list.some((x) => x.room === r2.id && ["in", "call"].includes(x.status))), r = trong ? trong.id : ban && ban.room;
      if (r) Q.finishRoom(r, true);
      else import_app49.A.toast(T("demoBusy"), "info");
    }
    mauLamLai() {
      try {
        localStorage.removeItem(Q.KEY);
      } catch (x) {
      }
      Q.read();
    }
  };

  // man/hoi-mentor/Phong.tsx
  var import_app50 = __toESM(require_app());
  var import_chung50 = __toESM(require_chung());
  var import_jsx_runtime43 = __toESM(require_jsx_runtime());
  var Nhan2 = ({ mau: mau2, dongHo, chu: chu23 }) => /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("span", { className: "tag " + mau2, children: [
    dongHo ? /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "clock", s: 14 }),
      " "
    ] }) : null,
    T(chu23)
  ] });
  function DongTrangThai() {
    const S = Q.nowSlot();
    if (C().on === false)
      return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Nhan2, { mau: "t-gray", chu: "stPaused" }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "muted", children: T("stPausedText") })
      ] });
    const e = Q.mine(Q.read(false));
    if (S && e && ["wait", "call", "in"].includes(e.status)) {
      if (e.status === "wait" && Q.fixing(e)) return /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Nhan2, { mau: "t-amb", dongHo: true, chu: "stFix" });
      return dangNghi(e.status === "wait" ? e.want : "-") ? /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Nhan2, { mau: "t-amb", dongHo: true, chu: "stBreak" }) : /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Nhan2, { mau: "t-grn mq-pulse", chu: "stOn" });
    }
    if (S && dangNghi())
      return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Nhan2, { mau: "t-amb", dongHo: true, chu: "stBreak" }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "muted", children: T("stBreakS") })
      ] });
    const R = Q.right();
    if (S)
      return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Nhan2, { mau: "t-grn mq-pulse", chu: "stOn" }),
        Q.late("") || !R.ok ? null : /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "muted", children: T("stLive") })
      ] });
    const phu = R.cho ? "" : R.text || Q.freeLeft() > 0 ? T("stReopen") : R.ok ? T("stNone") : "";
    return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(Nhan2, { mau: "t-blu", dongHo: true, chu: "stOff" }),
      phu ? /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "muted", children: phu }) : null
    ] });
  }
  function PhongDong({ m, e }) {
    const mo2 = Q.rooms().filter(Q.roomOpen);
    if (!mo2.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "mq-warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: T("wShut", { room: tenPhongChon(e.want) }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
        mo2.map((r) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("button", { type: "button", className: "btn b-r btn-sm", "data-mqa": "shutgo", "data-room": r.id, onClick: () => m.chuyenPhong(e, r.id, "tShutGo"), children: T("bShutGo", { room: Q.roomLabel(r) }) }, r.id)),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("button", { type: "button", className: "btn b-o btn-sm", "data-mqa": "reask", onClick: () => m.hoiNgay(T("qxBtn")), children: T("qxBtn") })
      ] })
    ] });
  }
  function DangCho({ m, d, e }) {
    const E = Q.estimate(d, e.id) || { pos: 1, mins: 0 }, truoc = Math.max(0, (E.pos || 1) - 1), suCo = Q.fixing(e);
    return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("article", { className: "mq-rc on mq-mywait col-span-full", children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "mq-mw-h flex items-center gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Be, { mood: "hi", s: 56 }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("b", { children: T("wlTitle") })
      ] }),
      Q.shut(e) ? /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(PhongDong, { m, e }) : null,
      suCo ? /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "mq-warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: T("wlFix") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("dl", { className: "mq-rc-m grid grid-cols-[1fr_1fr] gap-2 m-0 [&_dt]:text-12 [&_dt]:text-mute [&_dt]:font-semibold", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dt", { children: T("wlAhead") }),
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dd", { "data-mq-ahead": "", children: truoc ? T("wlAheadV", { n: truoc }) : T("wlAhead0") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dt", { children: T("wlEta") }),
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dd", { "data-mq-eta": "", children: suCo ? T("wlEtaFix") : E.mins ? T("wlEtaV", { n: E.mins }) : T(dangNghi(e.want) ? "rEtaPause" : "wlEta0") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("p", { className: "mq-mw-tip [&_svg]:flex-none [&_svg]:mt-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "volume", s: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: T(dienThoai() ? "wlTipM" : "wlTip") })
      ] })
    ] });
  }
  function DangGap({ e }) {
    var _a;
    const ai = ((_a = Q.liveBy(e.room)) == null ? void 0 : _a.by) || "Mentor", trong = e.status === "in";
    return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("article", { className: "mq-rc on mq-myin", children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "mq-rc-av relative w-12 h-12 flex-none rounded-[50%] grid place-items-center font-bold text-16 bg-soft text-ink2 live", "aria-hidden": "true", children: chuCai(ai) }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "mq-mi-t flex-1 min-w-0 flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("b", { children: T(trong ? "wiTitle" : "wcTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("small", { children: T("wiWith", { who: ai, room: Q.roomLabel(phongCua(e.room)) }) })
      ] }),
      trong ? /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "mq-mi-left text-right [&_small]:block [&_small]:text-12 [&_small]:text-mute [&_small]:font-semibold", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("small", { children: T("wiLeft") }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("b", { "data-mq-myleft": "", children: mmss3(Q.turnLeft(e)) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "tag t-amb max-640:hidden", children: T("wcTag") })
    ] });
  }
  function ThePhong({
    m,
    d,
    r,
    wait,
    mins,
    open,
    nhieu,
    xepDuoc
  }) {
    const x = d.list.find((e) => e.room === r.id && ["in", "call"].includes(e.status)), L = Q.liveBy(r.id), nghi = !x && !!L && !!L.pause;
    const [mau2, chu23] = !open ? ["t-gray", T("rLiveTag")] : nghi ? ["t-amb", T("rPause")] : !x ? ["t-grn", T("rFree")] : x.status === "call" ? ["t-amb", T(x.me ? "rCallMe" : "rCall")] : ["t-amb", x.me ? T("rBusyMe") : T("rBusy", { n: Math.max(1, Math.ceil((x.inAt + Q.turnMs() - Date.now()) / 6e4)) })];
    return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("article", { className: "mq-rc" + (open ? " on" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "mq-rc-top flex items-center gap-3 min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "mq-rc-av relative w-12 h-12 flex-none rounded-[50%] grid place-items-center font-bold text-16 bg-acT text-acI" + (L ? " live" : ""), "aria-hidden": "true", children: L ? chuCai(L.by) : soPhong(r).replace(/^\d$/, "0$&") }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "mq-rc-id flex flex-col min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("b", { children: L ? L.by : Q.roomLabel(r) }),
          L ? /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("small", { children: Q.roomLabel(r) }) : open ? /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("small", { children: T("rOnline") }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: `tag ${mau2} mq-rc-st self-start text-12 px-2.5 py-0.75 -mt-1`, children: chu23 }),
      open ? /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("dl", { className: "mq-rc-m grid grid-cols-[1fr_1fr] gap-2 m-0 [&_dt]:text-12 [&_dt]:text-mute [&_dt]:font-semibold", children: [
          /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dt", { children: T("rEta") }),
            /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dd", { children: nghi ? T("rEtaPause") : mins ? T("rEtaMin", { n: mins }) : T("rEtaNow") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dt", { children: T("rPickL") }),
            /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("dd", { children: wait ? T("rPickV", { n: wait }) : T("rPickV0") })
          ] })
        ] }),
        xepDuoc ? /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(
          "button",
          {
            type: "button",
            className: `btn btn-sm ${nhieu ? "b-o" : "b-r"} mq-rc-go self-stretch justify-center`,
            "data-mqwant": nhieu ? r.id : "",
            "data-mqgo": "1",
            onClick: () => {
              m.F.want = nhieu ? r.id : "";
              m.xepHang();
              import_app50.A.rerenderView();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "video", s: 15 }),
              " ",
              T("rGo")
            ]
          }
        ) : null
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "muted mq-rc-off text-13 m-0", children: T("rClosed") })
    ] });
  }
  function CacPhong({ m }) {
    useMoiGiay();
    const d = Q.read(false), e = Q.mine(d);
    if (e && e.status === "wait" && !m.sua) return /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(DangCho, { m, d, e });
    if (e && (e.status === "in" || e.status === "call") && e.room) return /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(DangGap, { e });
    const mo2 = !!Q.nowSlot(), cho = d.list.filter((x) => x.status === "wait"), ds = Q.roomStats(d), nhieu = ds.length > 1, chung = mo2 ? Q.estimate(d, null, "") : null, xepDuoc = mo2 && !!Q.right().ok && !e && !m.sua && C().on !== false;
    return /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(import_jsx_runtime43.Fragment, { children: [
      ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(ThePhong, { m, d, ...x, nhieu, xepDuoc }, x.r.id)),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("article", { className: "mq-rc mq-qc justify-center [border-style:solid] " + (mo2 ? "bg-card" : "bg-soft2"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("div", { className: "flex items-baseline gap-2 [&.off]:items-center [&.off]:gap-2.5 [&_b]:text-36 [&_b]:leading-none [&_span]:text-15 [&_span]:font-semibold [&_span]:text-ink2 max-640:[&_b]:text-30" + (mo2 ? "" : " off"), children: [
          mo2 ? /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("b", { children: cho.length }) : /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("i", { className: "grid place-items-center w-10 h-10 rounded-12 text-ink2 not-italic flex-none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "users", s: 22 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { children: T(mo2 ? "qLabel" : "qClosed") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("p", { className: "text-13 leading-[1.4] m-0 muted", children: T("qHint") }),
        /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("ul", { className: "[list-style:none] m-0 p-0 flex flex-col gap-1 text-13 text-mute [&_svg]:[vertical-align:-2px] [&_svg]:mr-1", children: [
          mo2 && nhieu ? /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "users", s: 15 }),
            " ",
            T("qAny", { n: cho.filter((x) => !x.want).length }) + (chung ? " · " + (chung.mins ? T("rWait", { n: chung.mins }) : T("wNow")) : "")
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_chung50.Icon, { ve: "clock", s: 15 }),
            " ",
            T("qTurn", { n: C().turnMins || 5 })
          ] })
        ] })
      ] })
    ] });
  }

  // man/hoi-mentor/The.tsx
  var import_app52 = __toESM(require_app());
  var import_chung54 = __toESM(require_chung());

  // man/hoi-mentor/OCauHoi.tsx
  var import_react31 = __toESM(require_react());
  var import_app51 = __toESM(require_app());
  var import_chung52 = __toESM(require_chung());
  var import_html28 = __toESM(require_html());
  var import_man28 = __toESM(require_man());
  var import_jsx_runtime44 = __toESM(require_jsx_runtime());
  var kb = (n) => n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
  function ChonPhong({ m }) {
    useMoiGiay();
    if (Q.rooms().filter(Q.roomOpen).length < 2) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("span", { className: "text-14 font-semibold text-ink2", id: "mq-rm-l", children: [
        T("wLabel"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("small", { className: "muted", children: T("wHint") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { className: "filters mq-sk flex-wrap overflow-visible", role: "group", "aria-labelledby": "mq-rm-l", "data-tour-at": "mq-room", children: m.phongChon(Q.read(false)).map((o2) => /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(
        "button",
        {
          type: "button",
          "data-mqwant": o2.id,
          "aria-pressed": (m.F.want || "") === o2.id,
          onClick: (ev) => {
            m.F.want = o2.id;
            m.luu();
            (0, import_man28.veLai)(ev.currentTarget);
          },
          children: [
            o2.ten,
            o2.E ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("small", { children: "· " + (o2.E.mins ? T("wAbout", { n: o2.E.mins }) : T("wNow")) })
            ] }) : null
          ]
        },
        o2.id
      )) })
    ] });
  }
  function DongY({ m }) {
    var _a;
    const [vuaTich, dat] = (0, import_react31.useState)(false), co = Q.consent(), thieu = m.thieuDongY && !co;
    if ((_a = import_app51.A.auth) == null ? void 0 : _a.trial) return /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("p", { className: "muted m-0 mt-0.5 text-13", children: import_app51.A.uiTx("tryMqNote", {}) });
    if (co && !vuaTich) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("label", { className: "er-chk mq-consent text-13 text-ink2 mt-0.5 [&_input]:w-4.5 [&_input]:h-4.5 [&_input]:mt-0.25 [&_a]:text-inherit [&_a]:underline" + (thieu ? " er-bad" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
          "input",
          {
            type: "checkbox",
            "data-mqconsent": "",
            checked: co,
            "aria-invalid": thieu || void 0,
            "aria-describedby": thieu ? "mq-cneed" : void 0,
            onChange: (ev) => {
              Q.consentSet(ev.target.checked);
              m.thieuDongY = false;
              dat(true);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("span", { children: [
          T("cAgree"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("a", { href: T("cPolicyUrl"), target: "_blank", rel: "noopener", children: T("cPolicy") })
        ] })
      ] }),
      thieu ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("p", { className: "mq-err mq-cneed", id: "mq-cneed", role: "alert", children: T("cNeed") }) : null
    ] });
  }
  var DongMic = () => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_html28.Html, { h: Q.devBox({ tour: "mq-dev", act: (k) => `data-mqa="${{ allow: "devAllow", check: "devCheck", noti: "devNoti" }[k]}"` }) });
  function ODangGo({ m, truc }) {
    const F2 = m.F, ve3 = (0, import_react31.useReducer)((n) => n + 1, 0)[1];
    return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("label", { htmlFor: "mq-text", children: T(truc ? "fTextLive" : "fText") }),
      /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
        "textarea",
        {
          id: "mq-text",
          "data-mq": "text",
          rows: 3,
          maxLength: 800,
          placeholder: C().askPh || "",
          value: F2.text,
          onChange: (ev) => {
            F2.text = ev.target.value;
            m.mo = true;
            m.luu();
            ve3();
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "flex flex-wrap gap-2 items-center", children: [
        F2.files.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("span", { className: "mq-file", children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "clip", s: 13 }),
          " ",
          f.name,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("small", { className: "muted", children: kb(f.size) }),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
            "button",
            {
              type: "button",
              className: "ib mq-fx w-7 h-7 rounded-8",
              "data-mqrm": i,
              "aria-label": "Bỏ tệp " + f.name,
              onClick: (ev) => {
                F2.files.splice(i, 1);
                m.mo = true;
                m.luu();
                (0, import_man28.veLai)(ev.currentTarget);
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "x", s: 14 })
            }
          )
        ] }, i + f.name)),
        F2.files.length < 3 ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("label", { className: "btn btn-sm b-o cursor-pointer relative", title: T("fFilesHint"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "clip", s: 16 }),
          " ",
          T("fPick"),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
            "input",
            {
              type: "file",
              className: "vh",
              "data-mqfile": "",
              multiple: true,
              accept: "image/*,.pdf,.doc,.docx",
              onChange: (ev) => {
                m.themTep([...ev.target.files || []]);
                ev.target.value = "";
                import_app51.A.rerenderView();
              }
            }
          )
        ] }) : null
      ] })
    ] });
  }
  function truVao(truc) {
    const R = Q.right();
    if (!truc) return R.text ? "" : T("fTrial", { n: Q.freeLeft() });
    if (R.unl)
      return T("fUnl", { goi: import_app51.A.mentorGoi(R.M.unl), n: R.M.uLeft }) + (R.left > 0 && R.M.nextExp ? " " + T("fUnlDay", { n: R.left, ngay: import_app51.A.fmtDate(R.M.nextExp) }) : "");
    return T((import_app51.A.store.get().mentor || {}).day === Q.today() ? "fUsed" : "fFirst", { n: R.left });
  }
  function OCauHoi({ m, truc }) {
    const F2 = m.F, mo2 = m.oMo, kn = C().skills || [], tru = truVao(truc);
    const lam = (f) => (ev) => {
      f();
      (0, import_man28.veLai)(ev.currentTarget);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "stack mq-form", children: [
      C().askSkill && kn.length ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("span", { className: "text-14 font-semibold text-ink2", id: "mq-sk-l", children: T("fSkill") }),
        /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { className: "filters mq-sk flex-wrap overflow-visible", role: "group", "aria-labelledby": "mq-sk-l", children: kn.map((s) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
          "button",
          {
            type: "button",
            "data-mqsk": s,
            "aria-pressed": F2.skill === s,
            onClick: lam(() => {
              F2.skill = s;
              m.loi = "";
              m.luu();
            }),
            children: s
          },
          s
        )) })
      ] }) : null,
      truc && !m.sua ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(ChonPhong, { m }) : null,
      mo2 ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(ODangGo, { m, truc }) : truc ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { className: "mq-qx-l flex", children: /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-mqa": "qOpen", onClick: () => m.moO(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "plus", s: 15 }),
        " ",
        T("qxLive")
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "mq-qx flex items-center gap-3.5 px-4 py-3.5 border border-line rounded-14 bg-soft2 max-560:flex-wrap [&_b]:text-[15.5px]", "data-tour-at": "mq-qx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("span", { className: "w-10 h-10 flex-none rounded-[50%] grid place-items-center bg-acT text-acI", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "chat", s: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("b", { children: T("qxAsk") }),
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("small", { className: "muted", children: T("qxHint") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("button", { type: "button", className: "btn b-r", "data-mqa": "qOpen", onClick: () => m.moO(), children: [
          /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "chat", s: 18 }),
          " ",
          T("qxBtn")
        ] })
      ] }),
      truc && !m.sua ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(DongMic, {}) : null,
      m.loi ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("p", { className: "mq-err", role: "alert", children: m.loi }) : null,
      !truc && !mo2 ? tru ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("p", { className: "muted text-14 flex-1 min-w-50", children: tru }) : null : /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)(import_jsx_runtime44.Fragment, { children: [
        m.sua ? null : /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(DongY, { m }),
        /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "row mq-go gap-3 flex-wrap", children: [
          tru ? /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("span", { className: "muted text-14 flex-1 min-w-50", children: tru }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("span", {}),
          m.sua ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("span", { className: "row", style: { gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("button", { className: "btn b-o", "data-mqa": "cancelEdit", onClick: lam(() => m.boSua()), children: T("fCancel") }),
            /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("button", { className: "btn b-r", "data-mqa": "saveEdit", onClick: lam(() => m.luuSua()), children: T("fSave") })
          ] }) : truc ? /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("button", { className: "btn b-r", "data-mqa": "join", onClick: lam(() => m.xepHang()), children: [
            /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "users", s: 18 }),
            " ",
            T("fJoin"),
            /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("span", { "data-mq-jest": "", children: F2.want ? " · " + tenPhongChon(F2.want) : Q.rooms().filter(Q.roomOpen).length > 1 ? " · " + T("fJoinAny") : "" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("button", { className: "btn b-r", "data-mqa": "ask", onClick: lam(() => m.nhan()), children: [
            /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_chung52.Icon, { ve: "chat", s: 18 }),
            " ",
            T(Q.right().text ? "fAsk" : "bTrial")
          ] })
        ] })
      ] })
    ] });
  }

  // man/hoi-mentor/The.tsx
  var import_jsx_runtime45 = __toESM(require_jsx_runtime());
  var Bao = ({ ve: ve3 = "clock", tot: tot2, nut, children }) => /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "mq-warn" + (tot2 ? " ok" : ""), role: tot2 ? void 0 : "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: ve3, s: 16 }),
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("span", { children }),
    nut
  ] });
  function LuotVuaXong({ m, d }) {
    const L = Q.lastMine(d);
    if (!L || ["wait", "call", "in"].includes(L.status) || Date.now() - (L.endAt || 0) > 2 * 36e5) return null;
    const xepLai = /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { type: "button", className: "btn btn-sm b-r", "data-mqa": "requeue", onClick: () => m.xepLai(L), children: T("lostBtn") });
    if (L.status === "done" && L.lost)
      return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(Bao, { ve: "bell", nut: xepLai, children: noi([T("lostTitle") + ".", L.usedSession && T("nDoneSes")], " ") });
    if (L.status === "done")
      return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "mup-ok mq-note-ok flex gap-2 items-start text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: "check", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("span", { children: noi(
          [
            T("nDone", { room: Q.roomLabel(phongCua(L.room)), time: Q.hm(L.endAt) }),
            L.usedSession && T("nDoneSes"),
            L.endWhy === "time" && T("nTime"),
            T("nAgain")
          ],
          " "
        ) })
      ] });
    if (L.status === "skip") return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(Bao, { ve: "bell", children: L.endWhy === "nocall" ? T("nNoCall", { n: C().maxCalls || 2 }) : T("nSkip") });
    if (L.endWhy !== "closed") return null;
    const S = Q.nowSlot(), trong = Q.noQ(L.text), R = Q.right(), gap = S && R.ok && !Q.late("");
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
      Bao,
      {
        nut: gap ? xepLai : trong && S && (R.text || Q.freeLeft() > 0) ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { type: "button", className: "btn btn-sm b-r", "data-mqa": "reask", onClick: () => m.hoiNgay(T("qxBtn")), children: T("qxBtn") }) : null,
        children: T(trong ? gap ? "nBackOpen" : "nClosedNo" : "nClosed", { next: Q.askTxt(trong ? void 0 : L.endAt) })
      }
    );
  }
  var NutMua = ({ chinh }) => /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { className: "btn " + (chinh ? "b-r" : "b-o"), "data-shop": "mentor", children: T("bShop") });
  var HINH = /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(HinhMentor, { className: "w-65 max-w-full max-640:w-24 max-640:mt-3 max-640:mr-3" });
  function ChuaCoGoi({ m, R }) {
    const thu = Q.freeLeft(), qua = R.gift && R.ok, nutThu = (chinh) => /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("button", { className: "btn " + (chinh ? "b-r" : "b-o"), "data-mqa": "try", onClick: () => m.hoiNgay(T("bTry")), children: [
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: "chat", s: chinh ? 18 : 16 }),
      " ",
      T("bTry")
    ] }), M = import_app52.A.mentor ? import_app52.A.mentor() : null, daHet = !!M && !R.cho && ((M.total || 0) > 0 || !!M.unl), cachMua = () => T("nrHow", { han: import_app52.A.MENTOR_VALID });
    if (R.cho && !R.pend)
      return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
        import_chung54.MoDau,
        {
          hinh: HINH,
          tour: "mq-main",
          mood: "think",
          ten: T("hanTitle", { n: R.left }),
          phu: import_app52.A.units().length ? T(R.thang ? "hanTextM" : "hanText", { han: import_app52.A.MENTOR_VALID }) : T("hanText0"),
          nut: import_app52.A.units().length ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { className: "btn b-r", "data-shop": "app", children: T("hanBtn") }) : /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("a", { className: "btn b-r", href: "#/chon-lo-trinh", children: T("hanBtn0") })
        }
      );
    if (!R.pend && !qua)
      return thu > 0 ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
        import_chung54.MoDau,
        {
          hinh: HINH,
          tour: "mq-main",
          ten: T("hzTry", { n: thu }),
          phu: T(Q.nowSlot() ? "hzTryS" : "hzTryOff", { next: Q.askTxt() }),
          nut: /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)(import_jsx_runtime45.Fragment, { children: [
            nutThu(true),
            /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NutMua, {})
          ] })
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.MoDau, { hinh: HINH, tour: "mq-main", mood: "think", tren: T("eyebrow"), ten: T(daHet ? "nrOver" : "nrTitle"), phu: cachMua(), nut: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NutMua, { chinh: true }) });
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "card empty mq-buy", "data-tour-at": "mq-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Be, { mood: "think", s: 80 }),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("h2", { children: T(qua ? "grTitle" : "nrTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "muted", children: R.pend ? T("nrPend", { n: R.pend }) : T("grText", { n: R.left }) }),
      R.pend ? null : /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "muted", children: thu > 0 ? T("nrFree", { n: thu }) : T("nrFreeOut") }),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8, flexWrap: "wrap" }, children: [
        !R.pend && thu > 0 ? nutThu(false) : null,
        R.pend ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { className: "btn b-r", "data-mentorstart": "", children: T("bStart") }) : /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NutMua, { chinh: true })
      ] })
    ] });
  }
  var NutRoi = ({ m, e, nho: nho4 }) => /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { className: "btn b-o" + (nho4 ? " btn-sm" : ""), "data-mqa": "leave", onClick: () => m.roiHang(e), children: T("bLeave") });
  function DangXepHang({ m, d, e }) {
    if (m.sua)
      return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "card pad stack", "data-tour-at": "mq-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("h2", { children: T("hEdit") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(OCauHoi, { m, truc: true })
      ] });
    const S = Q.nowSlot(), E = Q.estimate(d, e.id), kemPhong = Q.rooms().length > 1 && !Q.shut(e);
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "card pad stack mq-wait", "data-tour-at": "mq-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "muted", children: T("wHow", { s: C().callSecs || 30, n: C().maxCalls || 2 }) }),
      e.back ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(Bao, { ve: "check", tot: true, children: T("wBack") }) : null,
      S && (Q.lateMine(d, e) || (E ? E.start : Date.now()) > S.end) ? /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "mq-warn", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("span", { children: T("wLate", { time: Q.hm(S.end), next: Q.nextTxt() }) })
      ] }) : null,
      kemPhong ? /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("p", { className: "flex items-center gap-2 text-mute text-14 [&_b]:text-ink", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: "video", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(CauDam, { khoa: "wRoom", o: "room", children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("b", { children: tenPhongChon(e.want) }) }),
          e.moved ? " · " + T("wMoved") : null
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("div", { className: "mq-q flex flex-col items-start gap-2 px-3.5 py-3 rounded-12 bg-soft2 border border-line [&_p]:whitespace-pre-line [&_p]:text-15", children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NoiDungHoi, { e }) }),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(DongMic, {}),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)(
          "button",
          {
            className: "btn b-o btn-sm",
            "data-mqa": "edit",
            onClick: () => {
              m.batSua(e);
              import_app52.A.rerenderView();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: "pen", s: 16 }),
              " ",
              T("bEditQ")
            ]
          }
        ),
        kemPhong && !e.moved ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { className: "btn b-o btn-sm", "data-mqa": "move", "data-tour-at": "mq-move", onClick: () => m.hoiChuyenPhong(e), children: T("bMove") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NutRoi, { m, e, nho: true })
      ] })
    ] });
  }
  var LoiZoom = () => Z.loi ? /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "mq-dev bad", role: "alert", children: [
    /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: "videoOff", s: 16 }),
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("span", { children: [
      T("zErr"),
      Z.loi !== "-" ? /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)(import_jsx_runtime45.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("small", { className: "muted", children: `(${Z.loi})` })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("br", {}),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("small", { children: T("zErrTip") })
    ] })
  ] }) : null;
  var NutVao = ({ m, e, chu: chu23 }) => /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("button", { className: "btn b-r max-640:w-full", "data-mqa": "enter", disabled: Z.dangMo, onClick: () => m.vaoPhong(e), children: [
    /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Icon, { ve: "video", s: 18 }),
    " ",
    T(Z.dangMo ? "cOpening" : Z.loi ? "zRetry" : chu23)
  ] });
  var DemGoi = ({ e }) => {
    useMoiGiay();
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("b", { "data-mq-cd": "", children: Math.max(0, Math.ceil(((C().callSecs || 30) * 1e3 - (Date.now() - e.callAt)) / 1e3)) });
  };
  function DenLuot({ m, e }) {
    const lan = C().maxCalls || 2;
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "[order:-1] card pad stack mq-call bg-[color-mix(in_srgb,var(--acT)_60%,var(--card,#fff))]", "data-tour-at": "mq-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "v-head flex items-center gap-4.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Be, { mood: "combo", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("div", { className: "eyebrow", children: T("cEyebrow", { n: e.calls, m: lan }) }),
          /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("h2", { children: T("cTitle", { room: Q.roomLabel(phongCua(e.room)) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "muted", children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(CauDam, { khoa: "cText", o: "s", v: { n: lan }, children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(DemGoi, { e }) }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(LoiZoom, {}),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NutVao, { m, e, chu: "cEnter" }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NutRoi, { m, e })
      ] })
    ] });
  }
  function VaoLai({ m, e }) {
    const trong = Q.noQ(e.text) && !(e.files || []).length && !(e.ctx && (e.ctx.where || e.ctx.q)) && (!e.skill || e.skill === T("skillAny"));
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)(import_jsx_runtime45.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "card pad stack mq-call bg-[color-mix(in_srgb,var(--acT)_60%,var(--card,#fff))]", "data-tour-at": "mq-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "v-head flex items-center gap-4.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Be, { mood: "combo", s: 72 }),
          /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("div", { className: "eyebrow", children: T("zLinkEyebrow", { room: Q.roomLabel(phongCua(e.room)) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("h2", { children: T("zLinkTitle") }),
            /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "muted", children: T("zLinkText") }),
            /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(DongHoLuot, { e, nhat: true })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(LoiZoom, {}),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NutVao, { m, e, chu: "zReopen" }),
          /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("button", { className: "btn b-o", "data-mqa": "end", onClick: () => m.ketThuc(e), children: T("zDone") })
        ] })
      ] }),
      trong ? null : /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "card pad mq-q flex flex-col items-start gap-2 px-3.5 py-3 rounded-12 bg-soft2 border border-line [&_p]:whitespace-pre-line [&_p]:text-15", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("div", { className: "eyebrow", children: T("qSent") }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(NoiDungHoi, { e, trong: "qNoneH" })
      ] })
    ] });
  }
  function TheChinh({ m, d }) {
    const R = Q.right(), e = Q.mine(d), S = Q.nowSlot();
    if (C().on === false)
      return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "card empty", "data-tour-at": "mq-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(import_chung54.Be, { mood: "think", s: 72 }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "muted", children: T("pausedMain", { btn: C().qBtn || "" }) })
      ] });
    if (e && (Z.trong ? e.status !== "wait" : e.status === "in" && !Q.api())) return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(TrongPhong, { m, e });
    if (e && e.status === "in") return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(VaoLai, { m, e });
    if (e && e.status === "call") return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(DenLuot, { m, e });
    if (e) return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(DangXepHang, { m, d, e });
    if (!R.ok || !S && !R.text)
      return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)(import_jsx_runtime45.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(LuotVuaXong, { m, d }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(ChuaCoGoi, { m, R })
      ] });
    const muon = S ? Q.late(m.F.want || "") : null, truc = !!S && !muon, chiNhac = !!muon && !R.text;
    return /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)(import_jsx_runtime45.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(LuotVuaXong, { m, d }),
      /* @__PURE__ */ (0, import_jsx_runtime45.jsxs)("section", { className: "card pad stack", "data-tour-at": "mq-main", children: [
        chiNhac ? null : /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("h2", { children: T(truc ? "hJoin" : "hAsk") }) }),
        muon ? /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(Bao, { children: T("lateNo", { next: muon.next }) }) : null,
        truc || muon || !m.oMo ? null : /* @__PURE__ */ (0, import_jsx_runtime45.jsx)("p", { className: "muted", children: C().offText || "" }),
        /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(OCauHoi, { m, truc })
      ] })
    ] });
  }

  // man/hoi-mentor/HoiMentor.tsx
  var import_jsx_runtime46 = __toESM(require_jsx_runtime());
  function DangTai() {
    const [thu, dat] = (0, import_react32.useState)(false);
    return /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("section", { className: "card empty mq-load", "data-tour-at": "mq-status", "aria-busy": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_chung56.Be, { mood: "think", s: 72 }),
      Q.offline() ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(import_jsx_runtime46.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("h2", { children: T("offT") }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("p", { className: "muted", role: "status", children: T("offS") }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
          "button",
          {
            type: "button",
            className: "btn b-o",
            "data-mqa": "offTry",
            disabled: thu,
            onClick: () => {
              dat(true);
              Q.thuLai();
              setTimeout(() => dat(false), 3e3);
            },
            children: T("zRetry")
          }
        )
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("p", { className: "muted", children: T("loading") })
    ] });
  }
  function DauTrangMentor({ mo: mo2 }) {
    const M = import_app53.A.mentor ? import_app53.A.mentor() : null;
    return /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("section", { className: "card pad stack mq-head", "data-tour-at": "mq-status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "v-head flex items-center gap-4.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "eyebrow flex items-center gap-2 text-ac", children: [
            /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("i", { className: "w-2 h-2 rounded-full bg-ac flex-none", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("span", { children: T("eyebrow") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("h2", { style: { fontSize: 24 }, children: T("title") }),
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("p", { className: "muted" + (mo2 ? " mq-gon" : ""), children: C().intro || "" }),
          import_app53.A.xemVideo ? /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_html29.Html, { h: import_app53.A.xemVideo("hoi-mentor", "vdMentor") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(HinhMentor, { className: "w-50 flex-none max-640:w-26" + (mo2 ? " max-640:hidden" : "") })
      ] }),
      import_app53.A.mentorLimits && M && (M.total || M.unl || M.pend) ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "mq-pk [border-top:1px_solid_var(--line)] pt-2.5 flex flex-wrap items-center gap-y-1.5 gap-x-2.5 text-13", "data-tour-at": "mq-pk", children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("span", { className: "text-ink2 font-semibold", children: T("pkTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_html29.Html, { h: import_app53.A.mentorLimits() }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("button", { className: "ml-auto [background:none] [border:0] px-0 py-0.5 text-ac font-semibold cursor-pointer inline-flex items-center gap-1.5 hover:underline [transition:transform_.1s_ease-out,background-color_.12s,box-shadow_.1s,filter_.12s] active:[transform:scale(.95)]", "data-shop": "mentor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_chung56.Icon, { ve: "plus", s: 16 }),
          import_app53.A.muaOn() ? T("pkBuy") : import_app53.A.uiTx("limBuy")
        ] })
      ] }) : null
    ] });
  }
  function BanMau({ m }) {
    if (!Q.isDemo() || Q.api()) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("section", { className: "card pad mq-demo border-[1.5px] border-dashed border-line2 bg-soft2 flex flex-col gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("div", { className: "eyebrow", children: T("demoTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "row", style: { gap: 10, justifyContent: "flex-start", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("div", { className: "seg", role: "group", "aria-label": "Giờ trực", children: [
          ["", "demoReal"],
          ["open", "demoOpen"],
          ["closed", "demoClosed"]
        ].map(([k, chu23]) => /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
          "button",
          {
            type: "button",
            "data-mqforce": k,
            "aria-pressed": Q.forced() === k,
            onClick: (ev) => {
              Q.setForce(k);
              Q.read();
              (0, import_man29.veLai)(ev.currentTarget);
            },
            children: T(chu23)
          },
          k
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
          "button",
          {
            className: "btn btn-sm b-o",
            "data-mqa": "demoNext",
            onClick: (ev) => {
              m.mauNguoiSau();
              (0, import_man29.veLai)(ev.currentTarget);
            },
            children: T("demoNext")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
          "button",
          {
            className: "btn btn-sm b-o",
            "data-mqa": "demoReset",
            onClick: (ev) => {
              m.mauLamLai();
              (0, import_man29.veLai)(ev.currentTarget);
            },
            children: T("demoReset")
          }
        )
      ] })
    ] });
  }
  function HoiMentor() {
    var _a;
    (0, import_man29.useDuLieu)();
    const [m] = (0, import_react32.useState)(() => new MayMentor()), [loc2, datLoc] = (0, import_react32.useState)("all"), giuCho = (0, import_man29.useGiuCho)(), [moSan] = (0, import_react32.useState)(() => !dienThoai()), bao2 = (0, import_react32.useRef)(""), d = Q.read(), e = Q.mine(d);
    (0, import_man29.useChan)(e && e.status === "in" ? T("guardIn") : null);
    (0, import_react32.useEffect)(() => {
      guiLaiGhiChu();
      return m.vao();
    }, []);
    (0, import_man29.useNghe)("click", (ev) => {
      const b = ev.target.closest('[data-mqa^="dev"]');
      if (!b) return;
      const k = b.dataset.mqa;
      (k === "devNoti" ? Q.devNoti() : k === "devAllow" ? Q.devCheck().then(() => Q.devNoti()) : Q.devCheck()).then(() => import_app53.A.rerenderView());
    });
    const cua = d.asks.filter((a) => a.me), moi2 = cua.filter((a) => a.status === "ans" && !a.seen).length;
    if (moi2) bao2.current = "Ans";
    else if (bao2.current !== "Ans") bao2.current = cua.some(Q.askLate) ? "Late" : "";
    (0, import_react32.useLayoutEffect)(() => m.daVe(d));
    const dangTai = Q.loading();
    (0, import_react32.useEffect)(() => {
      if (moi2 && !dangTai) Q.seenAll();
    });
    if (dangTai) return /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(DangTai, {});
    const khach2 = !!(import_app53.A.auth && import_app53.A.auth.guest), R = Q.right(), mo2 = !!Q.nowSlot(), phongSau = !e && (!mo2 || !R.ok), boDau = phongSau && !khach2 && C().on !== false && !R.ok && !R.pend, phong = /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("div", { className: "mq-rooms", id: "mq-rooms", "data-tour-at": "mq-rooms", children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(CacPhong, { m }) }), khoiPhong = /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("section", { className: "card pad stack mq-live", children: [
      /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "mq-live-h flex items-center justify-between gap-y-2 gap-x-4 flex-wrap [&_h2]:m-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("h2", { children: T("liveTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("div", { className: "mq-now flex flex-wrap items-center gap-y-2 gap-x-3 text-14", children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(DongTrangThai, {}) })
      ] }),
      Q.stale() ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "mq-warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_chung56.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("span", { children: T("netOld") })
      ] }) : null,
      C().on === false ? null : phongSau && !mo2 ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("details", { className: "mq-off [&[open]>summary]:mb-2.5", open: moSan, children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("summary", { children: T("roomsShow") }),
        phong
      ] }) : phong
    ] }, "phong"), the = /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(TheChinh, { m, d }, "the"), xuongCauHoi = () => {
      if (loc2 === "turn") datLoc("ask");
      const s = document.querySelector('[data-tour-at="mq-asks"]');
      if (s)
        scrollTo({
          top: Math.max(0, scrollY + s.getBoundingClientRect().top - 84),
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "mq-xanh flex flex-col gap-5 min-w-0", children: [
      boDau ? null : /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(DauTrangMentor, { mo: mo2 }),
      khach2 ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(import_jsx_runtime46.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_TheChan.TheDangNhap, { ly: "mentor" }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(CachDung, {})
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(import_jsx_runtime46.Fragment, { children: [
        bao2.current ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "card mq-nb flex items-center gap-2.5 px-3.5 py-2.5 [&_b]:flex-1 [&_b]:min-w-0 [&_b]:text-15", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("span", { className: "grid place-items-center w-8 h-8 rounded-[50%] bg-acT text-ac flex-none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(import_chung56.Icon, { ve: "chat", s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("b", { children: T("note" + bao2.current) }),
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-mqa": "toAsks", onClick: xuongCauHoi, children: T("note" + bao2.current + "Go") })
        ] }) : null,
        ((_a = import_app53.A.auth) == null ? void 0 : _a.trial) ? /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("p", { className: "m-0 rounded-12 bg-soft2 px-4 py-3 text-14 text-ink2", children: import_app53.A.uiTx("tryMqMau", {}) }) : null,
        phongSau ? [the, khoiPhong] : [khoiPhong, the],
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(LichSu2, { m, d, loc: loc2, doiLoc: (k, nut) => giuCho(nut, () => datLoc(k)) }),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(CachDung, {}),
        /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(BanMau, { m })
      ] })
    ] });
  }
  (0, import_man29.dangKy)("mentor", () => ({ title: T("title"), edit: () => "#/khung-gio-mentor", than: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(HoiMentor, {}) }));

  // man/bai-hoc/BaiHoc.tsx
  var import_react38 = __toESM(require_react());
  var import_app63 = __toESM(require_app());
  var import_man31 = __toESM(require_man());

  // man/bai-hoc/ChuaMo.tsx
  var import_app54 = __toESM(require_app());
  var import_chung58 = __toESM(require_chung());
  var import_man30 = __toESM(require_man());
  var import_jsx_runtime47 = __toESM(require_jsx_runtime());
  var The5 = ({ mood = "think", ten, phu, wrap, children }) => /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "card empty les-lock", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(import_chung58.Be, { mood, s: 88 }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("h2", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "muted", children: phu }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { className: "row", style: { justifyContent: "center", gap: 10, flexWrap: wrap ? "wrap" : void 0 }, children })
  ] });
  var VeChang = ({ khoa, cls = "b-o" }) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { className: "btn " + cls, href: import_app54.A.url.course(khoa), children: "Về trang chặng" });
  var DungThu = () => {
    var _a;
    return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)(
      The5,
      {
        ten: (0, import_app54.chu)("tryLockT", "Bản dùng thử mở tới đây"),
        phu: (0, import_app54.chu)("tryLockS", "Các bài sau mở khi bạn mua lộ trình. Bạn thoát dùng thử để tìm lộ trình hợp với mình."),
        wrap: true,
        children: [
          ((_a = import_app54.A.goalState) == null ? void 0 : _a.on()) ? /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("button", { type: "button", className: "btn b-r gx-solid", "data-tryend": "#/tu-van", children: (0, import_app54.chu)("tryLockFind", "Tư vấn lộ trình") }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("button", { type: "button", className: "btn b-o", "data-tryend": "#/khoa-hoc", children: (0, import_app54.chu)("tryLockFee", "Xem học phí") })
        ]
      }
    );
  };
  function ChoXacNhan({ khoa, don }) {
    return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)(The5, { mood: "happy", ten: import_app54.A.uiTx("ordLockT"), phu: import_app54.A.uiTx("ordLockP"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("button", { type: "button", className: "btn b-r", "data-ordwait": don, children: import_app54.A.uiTx("ordSee") }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(VeChang, { khoa })
    ] });
  }
  function ChuaMua({ khoa, c, ten }) {
    const het = import_app54.A.courseAccess(khoa) === "exp", goi = het ? import_app54.A.goiCua(khoa) : void 0, khac = !het && import_app54.A.account().items.some(
      (x) => x.left > 0 && (import_app54.A.findCourse(x.cid || "") || { exam: "" }).exam === (c ? c.exam : "")
    ), luat = (k) => String(import_app54.A.rule(k) || "").replace(/\{khoa\}/g, ten).replace(/\{kythi\}/g, c ? c.exam : "").replace(/\{ngay\}/g, goi && goi.end ? import_app54.A.fmtDate(goi.end) : "").replace(/\{n\}/g, String(Math.max(0, import_app54.A.rule("trialSes"))));
    return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)(The5, { ten: luat(het ? "lockExpTitle" : khac ? "lockPartTitle" : "lockNoneTitle"), phu: luat(het ? "lockExpText" : khac ? "lockPartText" : "lockNoneText"), children: [
      het ? /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("button", { className: "btn b-r", "data-checkout": goi && goi.cid || khoa, children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(import_chung58.IcMua, { s: 18, hoi: false }),
        " " + luat("lockExpBtn")
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { className: "btn b-r", href: import_app54.A.url.goal(c && c.exam), children: luat("lockNoneBtn") }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(VeChang, { khoa })
    ] });
  }
  function baiKhoa(khoa, S) {
    var _a;
    const c = import_app54.A.findCourse(khoa), ten = import_app54.A.courseName(c) || "khóa học", thu = !!((_a = import_app54.A.auth) == null ? void 0 : _a.trial), don = !thu && import_app54.A.ordFor ? import_app54.A.ordFor(c ? c.exam : "") : null;
    return {
      title: "Bài " + S.no + " · " + S.title,
      crumb: [import_app54.A.url.course(khoa), ten],
      ...thu || don ? {} : { edit: () => "#/quy-tac-hoc" },
      than: thu ? /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(DungThu, {}) : don ? /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(ChoXacNhan, { khoa, don: don.oid }) : /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(ChuaMua, { khoa, c, ten })
    };
  }
  function SapMo({ khoa, no, chuDe }) {
    const thu = import_app54.A.courseAccess(khoa) !== "on" ? import_app54.A.sessionsOf(khoa).find((x) => import_app54.A.sessionOpen(khoa, x.id)) : void 0;
    const khac = import_app54.A.tocDoThay(import_app54.A.findCourse(khoa));
    return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)(The5, { ten: import_app54.A.uiTx("sesSoonT", { n: no }), phu: khac ? chuDe + (/[.?!…]$/.test(chuDe) ? " " : ". ") + import_app54.A.uiTx("sesSoonAlt", khac) : chuDe, wrap: true, children: [
      thu ? /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { className: "btn b-r", href: import_app54.A.url.buoi(khoa, thu.no), children: import_app54.A.uiTx("sesSoonTry", { n: thu.no }) }) : null,
      khac ? /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { className: "btn b-r", href: import_app54.A.url.course(khac.id), children: import_app54.A.uiTx("sesSoonAltGo", khac) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { className: "btn " + (thu || khac ? "b-o" : "b-r"), href: import_app54.A.url.course(khoa), children: import_app54.A.uiTx("sesSoonGo") })
    ] });
  }
  (0, import_man30.dangKy)("lessonSoon", (khoa, no) => {
    const chuDe = (import_app54.A.upcomingOf(khoa).find((x) => String(x.no) === no) || { title: "" }).title || "";
    return {
      title: "Bài " + no + " · " + chuDe,
      crumb: [import_app54.A.url.course(khoa), import_app54.A.courseName(import_app54.A.findCourse(khoa))],
      than: /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(SapMo, { khoa, no, chuDe })
    };
  });

  // man/bai-hoc/CauHoi.tsx
  var import_react34 = __toESM(require_react());
  var import_app59 = __toESM(require_app());
  var import_chung62 = __toESM(require_chung());
  var import_html32 = __toESM(require_html());

  // man/bai-hoc/may.ts
  var import_app55 = __toESM(require_app());
  var { norm, store } = import_app55.A;
  var EPS = 1e-9;
  var laDienThoai = () => import_app55.A.rongMan() <= 640;
  var coQT = (k) => import_app55.A.qt.owns(k);
  var dangThem = (q) => import_app55.A.qt.EXT[q.kind] || {};
  var chiDoc = (q) => q.kind === "passage" && !(q.qs || []).length;
  var loaiPhan = (p2) => String(p2.key || "").replace(/\d+$/, "");
  var tuCham = (q) => ["cards", "speak", "write"].includes(q.kind);
  var thuoc2 = (k, pre) => k === pre || k.indexOf(pre + ".") === 0 || pre.slice(-1) === ":" && k.indexOf(pre) === 0;
  var xoa = (D, pre) => {
    if (D)
      Object.keys(D).forEach((k) => {
        if (thuoc2(k, pre)) delete D[k];
      });
  };
  var chep = (x) => JSON.parse(JSON.stringify(x));
  var maCau = (q) => JSON.stringify(q, (k, v) => k === "_stt" ? void 0 : v).length;
  var khongGiu = (q) => ["tvideo", "write", "mw", "speak", "pic", "rd", "cards", "ar"].includes(q.kind) || chiDoc(q);
  var moi = () => ({
    picked: null,
    sel: [],
    typed: "",
    l: null,
    r: null,
    mp: {},
    flipped: [],
    checked: false,
    pop: false,
    playing: false,
    showScript: false,
    spoke: false,
    time: null,
    running: false,
    audioURL: null,
    checks: {},
    text: ""
  });
  var NHAP = ["picked", "sel", "typed", "mp", "flipped"];
  var gio = null;
  var dangMo = null;
  var henVe;
  var henNhap;
  var luuSau = () => {
    clearTimeout(henVe);
    henVe = setTimeout(() => store.save(), 400);
  };
  var ghiNhap = () => {
    if (!henNhap) return;
    clearTimeout(henNhap);
    henNhap = void 0;
    store.save();
  };
  var mangTheo = (cu, L) => {
    const pi = cu.part, a = (cu.parts || {})[pi];
    if (!L.parts || Array.isArray(L.parts)) L.parts = {};
    L.self = L.self || {};
    L.part = pi;
    L.redoN = cu.redoN;
    if (a) {
      const b = L.parts[pi];
      L.parts[pi] = { ...b, ...a, res: { ...b && b.res, ...a.res }, done: !!(a.done || b && b.done) };
    }
    ["kq", "dr", "writing", "tv"].forEach((k) => {
      const x = cu[k];
      if (!x) return;
      const y2 = L[k] = { ...L[k] };
      Object.keys(x).forEach((m) => {
        if (m.startsWith(pi + ":")) y2[m] = x[m];
      });
    });
  };
  import_app55.A.sauDongBo = () => {
    if (!dangMo) return false;
    const vua = JSON.stringify(store.lesson(dangMo.S.id));
    if (JSON.stringify(dangMo.L) === vua) return false;
    store.save();
    return true;
  };
  var MayBaiHoc = class extends May {
    constructor(S, part0) {
      super();
      __publicField(this, "S", S);
      __publicField(this, "part0", part0);
      __publicField(this, "cu", null);
      __publicField(this, "NP");
      __publicField(this, "CID");
      __publicField(this, "khoa");
      __publicField(this, "SS");
      __publicField(this, "PASS", import_app55.A.pass());
      /* phần sau chỉ mở khi phần trước đạt mốc này (admin › Quy tắc học) */
      __publicField(this, "G", moi());
      __publicField(this, "lan", 0);
      /* đổi câu, làm lại: thân câu hỏi dựng mới */
      __publicField(this, "dapAn", null);
      /* phần:hoạt động đang mở đáp án (video) */
      /* Mục lục */
      __publicField(this, "moMucLuc", false);
      __publicField(this, "moSo", false);
      __publicField(this, "moBai");
      __publicField(this, "moChang", /* @__PURE__ */ new Set());
      __publicField(this, "xemTocDo", {});
      /* chặng gốc → mã khóa của tốc độ đang xem bài */
      __publicField(this, "moNay", true);
      /* chặng đang học: mở sẵn */
      __publicField(this, "loiBe", {});
      /* lời bé của câu đang mở, giữ lại sau khi chấm: bỏ đi thì cả câu hỏi nhảy lên */
      __publicField(this, "lenDau", false);
      __publicField(this, "y", 0);
      __publicField(this, "nhay", null);
      /* bấm số một câu của nhóm nghe chung: cuộn tới câu đó; vừa chấm cả nhóm (-1): cuộn về thanh nghe, lời thoại và câu đầu */
      __publicField(this, "giuY", false);
      /* vẽ lại vì một nút trong trang: trang đứng yên chỗ đang cuộn */
      __publicField(this, "yCu", 0);
      __publicField(this, "thuGon", false);
      __publicField(this, "choDung", "");
      /* lượt vẽ trước: câu nào, đã chấm chưa. Bấm trong câu thì qt.js tự giữ tiêu điểm */
      __publicField(this, "banPhim", false);
      /* đang dùng bàn phím */
      __publicField(this, "khiCham", () => {
        this.banPhim = false;
      });
      __publicField(this, "timer", null);
      __publicField(this, "rec", null);
      __publicField(this, "motCu", null);
      __publicField(this, "dt", laDienThoai());
      /* ---------- Nút Kiểm tra ---------- */
      __publicField(this, "tuItNhat", (q) => Math.min(40, q.min || 40));
      /* Vẽ cả bài, địa chỉ trang đi theo phần đang mở */
      __publicField(this, "veBai", () => {
        if (!this.goc) return;
        this.y = scrollY;
        this.giuY = true;
        this.ve();
        this.giuY = false;
        import_app55.A.syncPath();
      });
      __publicField(this, "yMucLuc", 0);
      /* Mở: MucLuc.tsx tự cuộn tới bài đang học. Đóng: về lại đúng chỗ đang xem trước khi mở */
      __publicField(this, "batMucLuc", () => {
        this.moMucLuc = !this.moMucLuc;
        if (this.moMucLuc) this.yMucLuc = scrollY;
        this.veBai();
        if (!this.moMucLuc) requestAnimationFrame(() => scrollTo(0, this.yMucLuc));
      });
      __publicField(this, "batDaySo", () => {
        this.moSo = !this.moSo;
        this.veBai();
        if (this.moSo) scrollTo(0, 0);
      });
      __publicField(this, "batMoHet", () => {
        const st = store.get();
        st.unlockAll = !st.unlockAll;
        store.save();
        import_app55.A.toast(st.unlockAll ? "Đã mở khóa toàn bộ bài học và phần" : "Đã bật lại học lần lượt (gợi ý đúng từ " + import_app55.A.passPct() + "%)");
        if (!st.unlockAll) {
          while (this.L.part > 0 && !this.moKhoa(this.L.part)) this.L.part--;
          this.datCau(moi());
        }
        this.veBai();
      });
      /* ---------- Nút dưới câu hỏi ---------- */
      __publicField(this, "bamKiemTra", () => {
        const q = this.cau();
        this.kiemTra();
        this.dapAn = this.L.part + ":" + this.PS().qi;
        if (this.G.checked && q._gom) this.nhay = -1;
        if (this.G.checked && (q.kind === "cards" || chiDoc(q))) {
          this.dapAn = null;
          return this.tiep();
        }
        this.xong();
      });
      __publicField(this, "lamLaiCau", () => {
        import_app55.A.docChon.dung();
        const nhom2 = this.gom();
        if (!nhom2) xoa(this.L.kq, this.khoaCau());
        xoa(this.L.dr, this.khoaCau());
        this.dapAn = null;
        this.datCau(nhom2 ? { ...moi(), lai: true } : moi());
        if (nhom2) this.nhay = -1;
        store.save();
        this.xong();
      });
      __publicField(this, "truoc", () => {
        if (this.L.redoN) this.thoiOnSai();
        const c = this.keCau(-1);
        if (c != null) this.toi(this.PS().qi, c);
        else {
          let gi = Math.max(0, this.PS().qi - 1);
          if (gi && import_app55.A.gopGiang(this.phan, gi)) gi--;
          this.toi(gi, import_app55.A.gomNghe(this.hd(gi)) ? void 0 : this.dsCau(gi).slice(-1)[0]);
        }
        this.xong();
      });
      /* Tiếp tục, Bỏ qua, mũi tên phải. bo: đã trả lời hộp hỏi "chấm luôn hay bỏ" */
      __publicField(this, "tiep", (bo) => {
        const { L, G } = this, ps = this.PS(), T2 = this.phan.pages.length, q = ps.qi < T2 ? this.cau() : null;
        if (L.redoN) {
          this.tiepOnSai();
          return this.xong();
        }
        if (q && q.kind === "tvideo" && !G.checked && ps.res[ps.qi] === void 0 && import_app55.A.tv.has(q)) return this.hoiBoVideo();
        if (q && !G.checked && bo !== true && !this.ttCau(L.part, ps.qi, this.si()) && coQT(q.kind) && !chiDoc(q) && !import_app55.A.qt.soft(q, this.X()) && q.kind !== "tvideo" && this.chamDuoc(q))
          return this.hoiBoCau();
        if (q && G.checked && !G.cu && !(ps.redo && ps.redo.length)) {
          const M = this.cacMan(), i = this.gom() ? M.map(([g]) => g).lastIndexOf(ps.qi) : M.findIndex(([g, s]) => g === ps.qi && s === this.si()), ke = M[i + 1];
          if (ke && this.ttCau(L.part, ke[0], ke[1])) {
            const k = M.slice(i + 1).find(([g, s]) => !this.ttCau(L.part, g, s));
            if (k) this.toi(k[0], k[1]);
            else this.toi(T2);
            return this.xong();
          }
        }
        const c = q ? this.keCau(1) : null;
        if (c != null) this.toi(ps.qi, c);
        else if (ps.redo && ps.redo.length) {
          const n = ps.redo.find((x) => x > ps.qi);
          if (n == null) {
            ps.redo = null;
            this.toi(T2);
          } else this.toi(n);
        } else this.toi(ps.qi + 1);
        this.xong();
      });
      __publicField(this, "sangCau", () => {
        const t9 = this.goc.querySelector("[data-rltab=q]");
        if (t9) t9.click();
      });
      __publicField(this, "moNhanXet", () => {
        this.thuGon = false;
        this.gonNhanXet(true);
      });
      __publicField(this, "lamLaiSai", () => {
        if (this.L.redoN) this.thoiOnSai();
        const ps = this.PS(), w = this.hdSai();
        if (!w.length) return;
        const rq = ps.rq = {};
        ps.redo = w;
        w.forEach((i) => {
          const s = ps.qw && ps.qw[i], b = ps.qb && ps.qb[i];
          if (s) rq[i] = s.concat(b || []).sort((x, y2) => x - y2);
          else if (b) rq[i] = b.slice();
          xoa(this.L.dr, this.L.part + ":" + i);
        });
        ps.streak = 0;
        this.toi(w[0], this.dsCau(w[0])[0]);
        this.xong();
      });
      /* Làm nốt câu chưa làm đầu tiên */
      __publicField(this, "lamNot", () => {
        const m = this.cacMan().find(([gi, i]) => !this.ttCau(this.L.part, gi, i));
        if (m) this.toi(m[0], m[1]);
        this.xong();
      });
      __publicField(this, "phanKe", () => this.chonPhanKe());
      /* Làm lại cả phần = luyện thêm (docs/10 mục 27): kết quả đang ghi nhận cất vào ps.top và vẫn dùng cho tiến độ, mở khóa (A.bestRes).
         Làm xong lượt mới, màn cuối phần hỏi dùng kết quả mới hay giữ kết quả cũ. Đang làm lại dở mà bấm lại thì ps.top giữ nguyên. */
      __publicField(this, "lamLaiPhan", () => {
        const { L } = this, ps = this.PS(), trang2 = this.phan.pages, n = Object.keys(ps.res).length + Object.keys(ps.qn || {}).filter((i) => ps.res[+i] == null).length, coCu = !!ps.top;
        const chay = () => {
          if (L.redoN) this.thoiOnSai();
          this.dung();
          if (import_app55.A.pace) import_app55.A.pace.leave();
          const W = L.wrong = L.wrong || {};
          Object.keys(ps.res).forEach((gi) => {
            const k = L.part + ":" + gi, q = trang2[+gi];
            if (ps.res[+gi] === false && !W[k] && q && !tuCham(q)) W[k] = { u: "", st: "open", t: Date.now(), n: 1 };
          });
          if (!coCu && n)
            Object.assign(ps, {
              top: { ...ps.res },
              topPt: { ...ps.pt },
              topDone: !!ps.done,
              topQi: ps.qi,
              topBest: ps.best || 0,
              topQn: { ...ps.qn },
              topQw: { ...ps.qw },
              topQb: { ...ps.qb },
              topSf: { ...ps.sf },
              rsV: 2
            });
          Object.assign(ps, {
            qi: 0,
            si: void 0,
            res: {},
            pt: {},
            streak: 0,
            best: 0,
            done: false,
            redo: null,
            rq: null,
            qn: {},
            qw: {},
            qb: {},
            sf: {},
            again: 1
          });
          xoa(L.dr, L.part + ":");
          xoa(L.kq, L.part + ":");
          this.datCau(moi());
          store.save();
          this.veBai();
        };
        if (!n && !coCu) return chay();
        const t9 = import_app55.A.partTally(this.phan, ps), f = (k, d) => import_app55.A.esc((0, import_app55.chu)(k, d)).replace(/\{ok\}/g, String(t9.n ? t9.ok : t9.done)).replace(/\{n\}/g, String(t9.n || trang2.length)), loi2 = coCu ? f("rsBodyAgain", "Nếu bắt đầu lại, bạn làm từ hoạt động 1. Kết quả hiện tại ({ok}/{n}) vẫn được giữ.") : f("rsBody", "Kết quả hiện tại ({ok}/{n}) vẫn được giữ. Làm xong, bạn chọn kết quả mới hoặc cũ.");
        import_app55.A.dialog({
          title: import_app55.A.esc((0, import_app55.chu)("rsTitle", "Làm lại phần này từ đầu?")),
          html: `<p class="muted">${loi2}</p>`,
          art: import_app55.A.cam("think", 72),
          ok: import_app55.A.esc((0, import_app55.chu)("rsOk", "Làm lại từ đầu")),
          cancel: import_app55.A.esc((0, import_app55.chu)("rsCancel", "Thôi, giữ nguyên"))
        }).then((ok) => {
          if (ok) chay();
        });
      });
      __publicField(this, "hoanThanh", () => {
        const { L, S } = this;
        L.done = true;
        store.markDay();
        if (import_app55.A.buddyEvent) import_app55.A.buddyEvent("sessionDone");
        import_app55.A.toast("Hoàn thành Bài " + S.no + "!");
        store.save();
        this.veBai();
        const x = this.goc.querySelector(".ses-next");
        if (x) x.scrollIntoView({ block: "center" });
        if (import_app55.A.titles && import_app55.A.titles.pending()) import_app55.A.titles.check(450);
      });
      __publicField(this, "toiBaiNop", () => {
        const x = document.getElementById("hw-box"), h = x && (x.querySelector(".hw-task") || x);
        if (h) h.scrollIntoView({ block: "center" });
      });
      /* ---------- Hỏi Mentor: kèm sẵn chỗ học, đề câu, đáp án đã chọn (và đáp án đúng nếu đã kiểm tra) ---------- */
      __publicField(this, "hoiMentor", () => {
        const { S, L, G } = this;
        if (this.cuoiBai) {
          import_app55.A.mentorAsk({ where: `Bài ${S.no} · ${S.title || ""} · Cuối bài học`.replace(" ·  ·", " ·"), title: import_app55.A.mq.tx("selfBtn") });
          return;
        }
        const q = this.cau(), qt = coQT(q.kind), pa = (i) => q.opts && i != null && q.opts[i] != null ? "ABCD"[i] + ". " + q.opts[i] : "", cua = qt ? G.checked ? import_app55.A.qt.userText(q, G.x) : "" : q.opts ? pa(G.picked) : q.kind === "type" ? G.typed : q.kind === "order" && q.bank ? G.sel.map((i) => q.bank[i]).join(" ") : "";
        import_app55.A.mentorAsk({
          where: `Bài ${S.no} · Phần ${L.part + 1} (${this.phan.name}) · ${this.choCau()}`,
          part: q.audio ? "listen" : this.phan.name,
          q: [q.p || q.instr || "", q.s || q.ctx || ""].filter(Boolean).join(" · "),
          mine: String(cua || "").trim(),
          right: G.checked && q.opts && q.a != null ? pa(q.a) : "",
          opts: q.opts,
          key: q.opts && typeof q.a === "number" ? pa(q.a) : qt ? import_app55.A.qt.answerText(q) : ""
        });
      });
      __publicField(this, "loa", (dapAn2, i) => import_app55.A.docChon.loa(this.doc(i), dapAn2));
      __publicField(this, "batDapAn", () => {
        const k = this.L.part + ":" + this.PS().qi;
        this.dapAn = this.dapAn === k ? null : k;
        this.xong();
      });
      /* Tính giờ nói; trình duyệt cho phép micro thì ghi âm luôn, không thì chỉ tính giờ */
      __publicField(this, "noiGhi", () => {
        const { G } = this, lim = this.cau().lim || 30;
        if (G.running) {
          if (this.timer) clearInterval(this.timer);
          this.timer = null;
          G.running = false;
          if (this.rec && this.rec.state === "recording") this.rec.stop();
          return this.xong();
        }
        if (G.time == null || G.time <= 0) G.time = lim;
        G.running = true;
        G.spoke = true;
        if (navigator.mediaDevices && window.MediaRecorder && !this.rec)
          navigator.mediaDevices.getUserMedia({ audio: true }).then((luong) => {
            const tat2 = () => luong.getTracks().forEach((t9) => t9.stop());
            if (!G.running || this.G !== G || !this.goc || this.rec) return tat2();
            const khuc = [], rec = this.rec = new MediaRecorder(luong);
            rec.ondataavailable = (e) => khuc.push(e.data);
            rec.onstop = () => {
              tat2();
              G.audioURL = URL.createObjectURL(new Blob(khuc, { type: rec.mimeType || "audio/webm" }));
              this.rec = null;
              this.veBai();
            };
            rec.start();
          }).catch(() => {
          });
        this.timer = setInterval(() => {
          G.time -= 1;
          if (G.time > 0) return this.nhip();
          if (this.timer) clearInterval(this.timer);
          this.timer = null;
          G.running = false;
          G.time = 0;
          if (this.rec && this.rec.state === "recording") this.rec.stop();
          this.veBai();
        }, 1e3);
        this.xong();
      });
      __publicField(this, "thoiGio", () => {
        if (gio) clearInterval(gio.t);
        gio = null;
        this.veBai();
      });
      __publicField(this, "khiCuon", () => this.gonNhanXet(false));
      __publicField(this, "khiDoiCo", () => {
        if (laDienThoai() === this.dt) return;
        this.dt = laDienThoai();
        this.veBai();
      });
      const sid = S.id;
      this.NP = S.parts.length;
      this.CID = import_app55.A.courseOfSession(sid) || import_app55.A.MAIN_COURSE;
      this.khoa = import_app55.A.findCourse(this.CID);
      this.SS = import_app55.A.sessionsOf(this.CID);
      this.moBai = /* @__PURE__ */ new Set([sid]);
      this.tachBaiCu();
      while (this.L.part > 0 && !this.moKhoa(this.L.part)) this.L.part--;
      this.toiChoDangDo();
      if (!this.G.checked) this.G = this.napNhap();
    }
    /* Tài khoản đồng bộ về giữa lúc học (dong-bo.js: store.reload) thì store thay cả bản dữ liệu: luôn đọc bản đang dùng, mang theo chỗ đang đứng.
       Giữ bản cũ thì câu làm sau đó ghi vào chỗ không ai lưu */
    get L() {
      const L = store.lesson(this.S.id), cu = this.cu;
      if (L !== cu) {
        this.cu = L;
        if (cu) mangTheo(cu, L);
      }
      return L;
    }
    /* ---------- Đang ở đâu ---------- */
    PS(pi = this.L.part) {
      const ps = this.L.parts[pi] || { qi: 0, res: {}, streak: 0, best: 0, done: false };
      if (pi < this.NP) this.gopGiang(ps, this.S.parts[pi]);
      return pi < this.NP ? this.L.parts[pi] = ps : ps;
    }
    /* Bài giảng gộp vào màn của câu viết, câu nói ngay sau nó (A.gopGiang): không đứng ở đó, và xong câu ấy là xong bài giảng */
    gopGiang(ps, p2) {
      if (import_app55.A.gopGiang(p2, ps.qi)) {
        ps.qi++;
        ps.si = void 0;
      }
      Object.keys(ps.res).forEach((k) => {
        const gi = +k - 1;
        if (ps.res[gi] == null && ps.res[+k] != null && import_app55.A.gopGiang(p2, gi)) {
          ps.res[gi] = true;
          (ps.sf = ps.sf || {})[gi] = 1;
        }
      });
    }
    /* Bài giảng hiện bên cạnh câu viết, câu nói đang mở; không có thì null */
    kem() {
      const qi = this.PS().qi, gi = this.L.part < this.NP ? import_app55.A.kemGiang(this.phan, qi) : -1;
      return gi < 0 ? null : { gi, q: this.phan.pages[gi], moi: gi === qi - 1 && import_app55.A.gopGiang(this.phan, gi) };
    }
    /* Câu đang mở đã có bài làm dở: điện thoại mở thẳng thẻ Bài làm, học viên khỏi tưởng mất bài */
    coNhap() {
      return !!this.G.text.trim() || !!(this.L.dr || {})[this.khoaCau()];
    }
    get phan() {
      return this.S.parts[this.L.part];
    }
    get cuoiBai() {
      return this.L.part === this.NP;
    }
    hd(gi = this.PS().qi) {
      return this.phan.pages[gi];
    }
    /* Các câu phải đi qua ở một hoạt động: bình thường là tất cả, đang làm lại câu sai thì chỉ các câu ở ps.rq */
    dsCau(gi) {
      const q = this.hd(gi), f = (this.PS().rq || {})[gi];
      return !import_app55.A.nhieuCau(q) ? [0] : f && f.length && f.every((i) => q.qs[i]) ? f : q.qs.map((_, i) => i);
    }
    si() {
      const ps = this.PS(), D = this.dsCau(ps.qi);
      if (!D.includes(ps.si)) {
        const i = D.find((x) => !this.ttCau(this.L.part, ps.qi, x));
        ps.si = i == null ? D[0] : i;
      }
      return ps.si;
    }
    /* Một câu của hoạt động nhiều câu, vẽ như một trang riêng. Câu có đoạn nghe riêng thì đoạn nghe lên thanh nghe đầu trang.
       _len: hoạt động không có đề chung thì câu hỏi lên làm tiêu đề */
    mot(q, i) {
      const { audio, script, ...c } = q.qs[i], goc = q.qs[i], rieng = audio && !q.audio, khongDe = !(q.text || []).length && !q.title && !q.instr && !String(q.p || "").replace(/thời gian gợi ý:?\s*\d+ phút\.?/i, "").trim();
      return {
        ...q,
        ...rieng ? { audio, script } : {},
        qs: [rieng ? c : goc],
        _o: [i],
        _n: q.qs.length,
        _stt: import_app55.A.sttMan(this.phan, this.phan.pages.indexOf(q), i),
        _len: khongDe && !!goc.p && !/^\s*\(/.test(goc.p)
      };
    }
    /* Hoạt động đang mở là các câu nghe chung một đoạn: cả nhóm một màn. Làm lại mà chỉ còn một câu sai thì vẽ như câu lẻ */
    gom() {
      return this.L.part < this.NP && import_app55.A.gomNghe(this.hd()) && this.dsCau(this.PS().qi).length > 1;
    }
    /* Cả nhóm câu nghe chung, vẽ thành một màn. _st: số thứ tự từng câu trong phần */
    nhom(q, D) {
      const gi = this.phan.pages.indexOf(q);
      return { ...q, qs: D.map((i) => q.qs[i]), _gom: true, _n: q.qs.length, _st: D.map((i) => import_app55.A.sttMan(this.phan, gi, i)) };
    }
    /* Số các câu của màn đang mở trong phần: "4", "1–7"; làm lại câu sai thì có thể "2, 5" */
    soMan() {
      const gi = this.PS().qi, D = (this.gom() ? this.dsCau(gi) : [this.si()]).map((i) => import_app55.A.sttMan(this.phan, gi, i)), a = D[0], b = D[D.length - 1];
      return { dau: a, chu: D.length < 2 ? String(a) : b - a === D.length - 1 ? `${a}–${b}` : D.join(", ") };
    }
    /* Câu đang mở; ở màn hết phần, cuối bài thì không có */
    cau() {
      const q = this.hd();
      if (!import_app55.A.nhieuCau(q)) return q;
      const D = this.gom() ? this.dsCau(this.PS().qi) : null, k = this.L.part + ":" + this.PS().qi + ":" + (D ? D.join() : this.si());
      if (!this.motCu || this.motCu.k !== k || this.motCu.q !== q) this.motCu = { k, q, v: D ? this.nhom(q, D) : this.mot(q, this.si()) };
      return this.motCu.v;
    }
    coCau() {
      return this.L.part < this.NP && !!this.cau();
    }
    /* Chỗ giữ bài làm của câu đang mở: "phần:hoạt động" hoặc "phần:hoạt động.câu"; nhóm câu nghe chung: ".g" (làm dở; chấm rồi thì vẫn ghi từng câu) */
    khoaCau() {
      const gi = this.PS().qi;
      if (this.gom()) {
        const D = this.dsCau(gi);
        return this.L.part + ":" + gi + ".g" + (D.length < this.hd(gi).qs.length ? D.join("-") : "");
      }
      return this.L.part + ":" + gi + (this.L.part < this.NP && import_app55.A.nhieuCau(this.hd(gi)) ? "." + this.si() : "");
    }
    /* Bài đọc: thẻ đang mở trên điện thoại giữ qua các câu cùng bài */
    khoaDoc() {
      const k = this.kem();
      return "ls:" + this.S.id + ":" + this.L.part + ":" + (k ? k.gi : this.PS().qi);
    }
    /* Kết quả từng câu ('' = chưa làm). Hoạt động làm dở thì ps.res còn trống */
    ttCau(pi, gi, si) {
      const ps = this.PS(pi), q = this.S.parts[pi].pages[gi], v = ps.res[gi];
      if (!import_app55.A.nhieuCau(q)) return v === true ? "ok" : import_app55.A.ptOf(v, (ps.pt || {})[gi]) > 0 ? "some" : v === false ? "no" : "";
      const W = (ps.qw || {})[gi], B = (ps.qb || {})[gi];
      if (B && B.includes(si)) return "";
      if (W && W.includes(si)) return ((this.L.kq || {})[pi + ":" + gi + "." + si] || {}).pt ? "some" : "no";
      return (ps.qn || {})[gi] || v === true ? "ok" : v === false ? "no" : "";
    }
    /* Mọi màn của phần đang học, theo thứ tự: [[hoạt động, câu], ...] */
    cacMan() {
      return this.phan.pages.flatMap((q, gi) => import_app55.A.gopGiang(this.phan, gi) ? [] : import_app55.A.nhieuCau(q) ? q.qs.map((_, i) => [gi, i]) : [[gi, 0]]);
    }
    conMan() {
      return this.cacMan().filter(([gi, i]) => !this.ttCau(this.L.part, gi, i) && (import_app55.A.nhieuCau(this.hd(gi)) || this.PS().res[gi] == null)).length;
    }
    /* Mọi câu của hoạt động đang mở đã làm */
    xongHD() {
      const ps = this.PS();
      return !import_app55.A.nhieuCau(this.hd()) || !((ps.qb || {})[ps.qi] || (ps.res[ps.qi] == null ? [0] : [])).length;
    }
    /* Chỗ của câu đang mở, để người soạn và Mentor tìm thấy: cùng số với dãy ô học viên thấy */
    choCau() {
      return "Câu " + this.soMan().chu;
    }
    /* Câu liền sau (1), liền trước (-1) trong hoạt động đang mở; hết thì null */
    keCau(d) {
      if (this.gom()) return null;
      const ps = this.PS(), D = ps.qi < this.phan.pages.length ? this.dsCau(ps.qi) : [], k = D[D.indexOf(this.si()) + d];
      return k == null ? null : k;
    }
    /* Video chưa xem hết trong phần, -1 = không còn */
    videoCon(ps = this.PS()) {
      return this.phan.pages.findIndex((x, i) => x.kind === "tvideo" && ps.res[i] === void 0 && !!import_app55.A.tv && import_app55.A.tv.has(x));
    }
    /* ---------- Mở khóa ---------- */
    diem(pi) {
      return import_app55.A.resPts(this.PS(pi)) / this.S.parts[pi].pages.length;
    }
    /* Phần cần đạt mốc trước khi tới phần pi. Phần luyện thêm và màn cuối bài chỉ chờ phần chính cuối cùng, không chờ nhau */
    truocPhan(s, pi) {
      return Math.min(pi, import_app55.A.soChinh(s)) - 1;
    }
    /* Số thứ tự phần ghi ở dòng "Gợi ý: học xong phần ... trước". Phần Học trước, và màn cuối bài có phần Học trước, chờ phần Học trước đầu tiên chưa đạt mốc (cùng luật A.truocMo) */
    soTruoc(s, pi) {
      if (pi >= s.parts.length || s.parts[pi].truoc) {
        const i = s.parts.findIndex((p2, k) => k < pi && !!p2.truoc && this.diemCua(s, k) < this.PASS - EPS);
        if (i >= 0) return i + 1;
      }
      return this.truocPhan(s, pi) + 1;
    }
    /* Phần đã làm rồi thì không bao giờ hiện khóa, dù phần trước chưa đạt mốc */
    moKhoa(pi) {
      return import_app55.A.sesFree(this.S.id) || pi === 0 || import_app55.A.truocMo(this.S, pi) || this.diem(this.truocPhan(this.S, pi)) >= this.PASS - EPS || pi < this.NP && import_app55.A.phanCoBai(this.L.parts[pi]) || pi === this.NP && !!this.L.done;
    }
    baiCua(s) {
      return s.id === this.S.id ? this.L : (store.get().lessons || {})[s.id] || {};
    }
    diemCua(s, pi) {
      return import_app55.A.resPts((this.baiCua(s).parts || {})[pi]) / s.parts[pi].pages.length;
    }
    /* Đang ở trong buổi này rồi thì phần 1 luôn mở */
    phanMo(s, si, pi) {
      return s.id === this.S.id ? this.moKhoa(pi) : Object.keys(import_app55.A.bestRes((this.baiCua(s).parts || {})[pi])).length > 0 || import_app55.A.sessionUnlocked(si, this.SS) && (import_app55.A.sesFree(s.id) || pi === 0 || import_app55.A.truocMo(s, pi) || this.diemCua(s, this.truocPhan(s, pi)) >= this.PASS - EPS);
    }
    /* ---------- Bài làm: nháp, kết quả đã chấm ---------- */
    /* Bài làm lưu trước 23/12/2026 giữ cả hoạt động trong một ô "phần:hoạt động": tách ra từng câu "phần:hoạt động.câu" */
    tachBaiCu() {
      for (const ten of ["kq", "dr"]) {
        const D = this.L[ten] || {};
        Object.keys(D).forEach((k) => {
          const m = /^(\d+):(\d+)$/.exec(k), P = m && this.S.parts[+m[1]], q = P && P.pages[+m[2]], cu = D[k], sub = ((cu || {}).x || {}).sub;
          if (!q || !import_app55.A.nhieuCau(q)) return;
          if (sub && sub.length === q.qs.length && (ten === "dr" ? import_app55.A.qt.khop(q, cu.x) : cu.n === maCau(q)))
            sub.forEach((x, i) => {
              const v = this.motCua(P, q, i), y2 = v.qs[0];
              if (!import_app55.A.qt.done(y2, x) && !(import_app55.A.qt.filled(y2, x) > 0)) return;
              const g = { x: Object.assign(import_app55.A.qt.fresh(v), { sub: [x] }) };
              D[k + "." + i] = ten === "dr" ? g : { n: maCau(v), res: import_app55.A.qt.grade(y2, x), pt: null, ...g };
            });
          delete D[k];
        });
      }
    }
    motCua(P, q, i) {
      const nay = this.L.part;
      this.L.part = this.S.parts.indexOf(P);
      const v = this.mot(q, i);
      this.L.part = nay;
      return v;
    }
    /* Trạng thái của câu do qt.js vẽ. Video: chỗ đang xem dở, câu đã trả lời giữ trong tiến độ buổi (L.tv); viết nhiều ô: giữ ở L.writing */
    X() {
      const { G, L } = this;
      if (G.x) return G.x;
      const q = this.cau(), k = this.khoaCau();
      if (q.kind === "tvideo") {
        const tv = L.tv = L.tv || {};
        return G.x = tv[k] = tv[k] || import_app55.A.qt.fresh(q);
      }
      const x = import_app55.A.qt.fresh(q), w = q.kind === "mw" && (L.writing || {})[k];
      if (Array.isArray(w)) x.vals = w.slice();
      return G.x = x;
    }
    /* Đang làm dở (đã chọn, chưa bấm Kiểm tra) mà thoát hay tải lại trang: lựa chọn giữ ở L.dr, vào lại thấy nguyên. Kiểm tra xong thì bỏ */
    luuNhap() {
      const { L, G } = this;
      if (L.part >= this.NP || !this.cau()) return;
      const k = this.khoaCau(), q = this.cau();
      if (G.checked) return xoa(L.dr, k);
      if (["tvideo", "write", "mw", "speak"].includes(q.kind)) return;
      const d = {}, z = moi();
      NHAP.forEach((x) => {
        if (JSON.stringify(G[x]) !== JSON.stringify(z[x])) d[x] = G[x];
      });
      if (G.x) d.x = { ...G.x, rec: false, err: "" };
      if (G.lai && d.x) d.lai = true;
      if (Object.keys(d).length) (L.dr = L.dr || {})[k] = chep(d);
      else xoa(L.dr, k);
      clearTimeout(henNhap);
      henNhap = setTimeout(() => {
        henNhap = void 0;
        store.save();
      }, 300);
    }
    napNhap() {
      const g = moi(), q = this.L.part < this.NP ? this.cau() : null, d = q && (this.L.dr || {})[this.khoaCau()], w = q && q.kind === "write" && (this.L.writing || {})[this.L.part + ":" + this.PS().qi];
      if (q && q._gom) return this.napNhom(g, q);
      if (typeof w === "string") g.text = w;
      if (!d) return this.napKetQua(g, q);
      try {
        const c = chep(d);
        if (c.x && (!import_app55.A.qt.khop(q, c.x) || c.x.sub && c.x.sub.length !== (q.qs || []).length)) {
          xoa(this.L.dr, this.khoaCau());
          return this.napKetQua(g, q);
        }
        return Object.assign(g, c);
      } catch {
        return g;
      }
    }
    /* Nhóm câu nghe chung: đã chấm đủ thì mở lại bài đã chấm; mới có vài câu (học dở theo cách một câu một màn trước 29/12/2026) thì điền sẵn các câu đó, làm nốt rồi chấm cả nhóm */
    napNhom(g, q) {
      const { L } = this, ps = this.PS(), gi = ps.qi, goc = L.part + ":" + gi, F2 = this.hd(), D = this.dsCau(gi), d = (L.dr || {})[this.khoaCau()];
      const lamLai = !!L.redoN || !!(ps.redo && ps.redo.includes(gi)), nhap = () => d && d.x && d.x.sub && d.x.sub.length === q.qs.length && import_app55.A.qt.khop(q, d.x) ? Object.assign(g, chep(d)) : null;
      if (lamLai || d && d.lai) return nhap() || g;
      const x = import_app55.A.qt.fresh(q), tt = D.map((i) => this.ttCau(L.part, gi, i));
      let du2 = true, co = false;
      D.forEach((i, k) => {
        const cham = tt[k] ? (L.kq || {})[goc + "." + i] : void 0, dung = cham && cham.n === maCau(this.mot(F2, i)), cu = dung ? cham : (L.dr || {})[goc + "." + i], s = cu && cu.x && cu.x.sub && cu.x.sub[0];
        if (!dung) du2 = false;
        if (!s) return;
        co = true;
        x.sub[k] = chep(s);
      });
      if (!du2 && nhap()) return g;
      if (!co) return g;
      g.x = x;
      if (du2) {
        const n = tt.filter((t9) => t9 === "ok").length;
        x.script = !(q.text || []).length;
        Object.assign(g, { checked: true, cu: true, res: n === D.length, pt: n && n < D.length ? [n, D.length] : null });
      }
      return g;
    }
    /* Hoạt động đã chấm: giữ câu trả lời và lời giải, mở lại là xem lại được; muốn làm thêm thì bấm Làm lại */
    luuKetQua(q) {
      if (khongGiu(q)) return;
      const { G } = this, d = { n: maCau(q), res: G.res, pt: G.pt || null };
      ["picked", "sel", "typed", "mp"].forEach((x) => {
        const v = G[x];
        if (v != null && v !== "" && v !== 0 && !(Array.isArray(v) && !v.length)) d[x] = v;
      });
      if (G.x) d.x = { ...G.x, rec: false, playing: false, nghe: null, err: "" };
      (this.L.kq = this.L.kq || {})[this.khoaCau()] = chep(d);
    }
    napKetQua(g, q) {
      const ps = this.PS(), { L } = this, d = q && (L.kq || {})[this.khoaCau()];
      if (!d || !this.ttCau(L.part, ps.qi, this.si()) || L.redoN || ps.redo && ps.redo.includes(ps.qi)) return g;
      if (d.n !== maCau(q)) {
        xoa(L.kq, this.khoaCau());
        return g;
      }
      return Object.assign(g, chep(d), { n: void 0, checked: true, cu: true });
    }
    /* ---------- Soạn bài trước khi nói (soan-noi.js): Luyện nói, Tả tranh ---------- */
    soan(q) {
      return q.kind === "speak" || q.kind === "pic" ? {
        key: import_app55.A.sn.key(this.S.id, q.q, q.pics),
        lim: q.lim || (q.kind === "pic" ? 45 : 30),
        hints: q.hints,
        gate: true,
        run: q.kind === "pic" ? ["go", "ask"].includes(this.X().ph) : this.G.running,
        done: this.G.checked
      } : null;
    }
    daNoi(q) {
      return q.kind === "pic" ? import_app55.A.qt.done(q, this.X()) : this.G.spoke;
    }
    chiViet(q) {
      const o2 = this.soan(q);
      return !!o2 && !this.daNoi(q) && import_app55.A.sn.enough(o2);
    }
    /* số từ tối thiểu để nộp */
    chamDuoc(q) {
      const { G } = this;
      if (coQT(q.kind)) return import_app55.A.qt.done(q, this.X()) || this.chiViet(q);
      switch (q.kind) {
        case "mc":
        case "theory":
        case "dialogue":
          return G.picked != null;
        case "order":
          return G.sel.length > 0;
        case "match":
          return Object.keys(G.mp).length === q.pairs.length;
        case "type":
          return G.typed.trim().length > 0;
        case "cards":
          return G.flipped.length === q.items.length;
        case "speak":
          return G.spoke || this.chiViet(q);
        case "write":
          return import_app55.A.words(G.text) >= this.tuItNhat(q);
        default:
          return false;
      }
    }
    /* Vì sao chưa bấm được, hay còn thiếu gì: một dòng cạnh nút, nút chính luôn giữ một tên */
    conThieu(q) {
      const { G } = this, con = (k, d, n) => (0, import_app55.chu)(k, d).replace("{n}", String(n));
      if (chiDoc(q)) return "";
      if (q.kind === "match") return con("lsMatchBtn", "Còn {n} cặp chưa nối", q.pairs.length - Object.keys(G.mp).length);
      if (q.kind === "seq" || q.kind === "order" && q.bank && !(q.dist || []).length) {
        const n = q.kind === "seq" ? q.items.length - (this.X().sel || []).length : q.bank.length - G.sel.length;
        return n ? con("lsCanXep", "Còn {n} mảnh chưa xếp", n) : "";
      }
      if (this.chamDuoc(q)) return "";
      if (q._gom) return con("lsCanCau", "Còn {n} câu chưa làm", q.qs.filter((c2, i) => !import_app55.A.qt.done(c2, this.X().sub[i])).length);
      const c = q.kind === "passage" ? q.qs[0] : q, x = coQT(c.kind) ? q.kind === "passage" ? this.X().sub[0] : this.X() : {};
      if (["fill", "dd"].includes(c.kind)) {
        const n = (c.blanks || []).filter((_, i) => String((x.vals || [])[i] == null ? "" : x.vals[i]).trim() === "").length;
        if (n) return con("lsCanDien", "Còn {n} ô chưa điền", n);
      }
      if (q.kind === "cards") return con("lsCanLat", "Còn {n} thẻ chưa lật", q.items.length - G.flipped.length);
      if (q.kind === "write") return con("lsCanViet", "Viết từ {n} từ là nộp được", this.tuItNhat(q));
      if (q.kind === "speak" || q.kind === "pic") return (0, import_app55.chu)("lsCanNoi", "Bấm ghi âm và nói để xem bài mẫu");
      return (0, import_app55.chu)("lsCanLam", "Làm xong rồi bấm nút này");
    }
    tenNutCham(q) {
      if (q.kind === "cards") return "Đã xem hết";
      if (this.chiViet(q)) return import_app55.A.uiTx(q.sample ? "snDone" : "snDone0");
      if (q.kind === "speak")
        return !this.G.spoke ? (0, import_app55.chu)(q.sample ? "lsRecFirst" : "lsRecFirst0", q.sample ? "Nói xong mới xem mẫu" : "Bạn nói thử trước nhé") : q.sample ? "Xong, xem bài mẫu" : "Xong";
      if (q.kind === "write") return "Nộp bài";
      if (chiDoc(q)) return (0, import_app55.chu)("lsRead", "Đã đọc xong");
      return dangThem(q).doneLabel || "Kiểm tra";
    }
    noiDung(q, i) {
      const { mp } = this.G;
      return mp[i] != null && norm(q.pairs[mp[i]][1]) === norm(q.pairs[i][1]);
    }
    /* ---------- Chấm ---------- */
    kiemTra() {
      if (!this.coCau()) return;
      const q = this.cau(), { G, L } = this;
      if (G.checked || !this.chamDuoc(q)) return;
      G.wrote = this.chiViet(q);
      this.dung();
      G.running = false;
      G.playing = false;
      if (q._gom) this.xongNhom(q);
      else if (coQT(q.kind)) {
        const x = this.X();
        if (import_app55.A.qt.soft(q, x)) this.xongCau(true);
        else {
          if (q.kind === "tvideo" && L.tv) delete L.tv[this.khoaCau()];
          const pp = q.kind === "passage" ? null : import_app55.A.qt.partial(q, x), het = import_app55.A.qt.grade(q, x);
          this.xongCau(het, !het || !!(pp && pp.right < pp.total), import_app55.A.qt.raw(q, x));
        }
      } else if (q.kind === "mc" || q.kind === "theory" || q.kind === "dialogue") this.xongCau(G.picked === q.a);
      else if (q.kind === "order") this.xongCau(norm(G.sel.map((i) => q.bank[i]).join(" ")) === norm(q.a));
      else if (q.kind === "match") {
        const n = q.pairs.length, k = q.pairs.filter((_, i) => this.noiDung(q, i)).length;
        this.xongCau(k === n, false, { r: k, n });
      } else if (q.kind === "type") this.xongCau(q.acc.some((a) => norm(a) === norm(G.typed)));
      else if (q.kind === "write") {
        (L.writing = L.writing || {})[L.part + ":" + this.PS().qi] = G.text;
        this.xongCau(true);
      } else this.xongCau(true);
    }
    /* dungHet: đúng hết; coDung: có phần đúng; y: số ý đúng (A.qt.points), chưa đúng hết mà có ý đúng thì tính điểm theo phần */
    xongNhom(q) {
      const x = this.X(), D = this.dsCau(this.PS().qi), R = D.map((i, k) => ({ i, ok: import_app55.A.qt.grade(q.qs[k], x.sub[k]), y: import_app55.A.qt.raw(q.qs[k], x.sub[k]), s: x.sub[k] })), n = R.filter((r) => r.ok).length;
      this.xongCau(n === D.length, n > 0, { r: n, n: D.length }, R);
      x.script = !(q.text || []).length;
    }
    /* nhom: các câu nghe chung một đoạn, chấm cùng lúc */
    xongCau(dungHet, coDung, y2, nhom2) {
      const { L, G, S } = this, ps = this.PS(), q = this.cau(), F2 = this.hd(), gi = ps.qi, si = this.si(), nhieu = import_app55.A.nhieuCau(F2), k = L.part + ":" + gi, R = nhom2 || [{ i: si, ok: dungHet }], cuR = R.map((r) => this.ttCau(L.part, gi, r.i)), lanDau = cuR.some((c) => !c) && !ps.again, mem = tuCham(q) || coQT(q.kind) && import_app55.A.qt.soft(q, this.X()) || chiDoc(q), phan2 = (r, p2) => !r && !mem && p2 && p2.n > 1 && p2.r > 0 && import_app55.A.rule("partial") !== false ? [p2.r, p2.n] : null, pt = phan2(dungHet, y2);
      const Pt = ps.pt = ps.pt || {}, Qn = ps.qn = ps.qn || {}, Qw = ps.qw = ps.qw || {}, Qb = ps.qb = ps.qb || {}, Sf = ps.sf = ps.sf || {};
      G.checked = true;
      G.res = dungHet;
      G.pt = pt;
      xoa(L.dr, this.khoaCau());
      if (nhieu) {
        const N = F2.qs.length, het = F2.qs.map((_, i) => i), nay = (i) => R.find((r) => r.i === i), tt = het.map((i) => {
          const r = nay(i);
          return r ? r.ok ? "ok" : "no" : this.ttCau(L.part, gi, i);
        }), W = het.filter((i) => tt[i] === "no" || tt[i] === "some"), B = het.filter((i) => !tt[i]), so2 = L.wrong = L.wrong || {}, W0 = so2[k];
        if (nhom2) this.luuNhom(F2, nhom2, phan2);
        else this.luuKetQua(q);
        const sub = het.map((i) => {
          const x = (L.kq || {})[k + "." + i], a = x && x.x && x.x.sub, z = W0 && Array.isArray(W0.x) && W0.x.length === N && W0.x[i];
          return a ? a[0] : z || import_app55.A.qt.fresh(F2.qs[i]);
        });
        Qn[gi] = [N - W.length - B.length, N];
        if (W.length) Qw[gi] = W;
        else delete Qw[gi];
        if (B.length) Qb[gi] = B;
        else delete Qb[gi];
        if (!B.length) {
          const d = het.reduce(
            (t9, i) => {
              const r = import_app55.A.qt.raw(F2.qs[i], sub[i]);
              return { r: t9.r + (tt[i] === "ok" ? r.n : r.r), n: t9.n + r.n };
            },
            { r: 0, n: 0 }
          ), by = import_app55.A.qt.partOn() ? d : { r: N - W.length, n: N }, qua = !W.length || by.r / by.n * 100 >= (import_app55.A.rule("setPass") || 90);
          ps.res[gi] = qua;
          const p2 = phan2(qua, by);
          if (p2) Pt[gi] = p2;
          else delete Pt[gi];
        }
        if (import_app55.A.mistakes && !mem && (!dungHet || W0 && W0.st === "open")) {
          const n0 = W0 && W0.n || 0;
          import_app55.A.mistakes.record(S.id, L.part, gi, F2, !W.length, { ...G, x: { sub } }, W.length > 0, Pt[gi]);
          if (W.length) so2[k].n = Math.max(1, R.some((r, j) => !r.ok && (cuR[j] === "no" || cuR[j] === "some")) ? n0 + 1 : n0);
        }
      } else {
        const pq = !mem && coQT(q.kind) && q.kind !== "passage" ? import_app55.A.qt.partial(q, this.X()) : null;
        ps.res[gi] = dungHet;
        [Pt, Qn, Qw, Qb, Sf].forEach((x) => delete x[gi]);
        if (pt) Pt[gi] = pt;
        if (mem) Sf[gi] = 1;
        else Qn[gi] = q.kind === "tvideo" && pq && pq.total + (pq.skip || 0) ? [pq.right, pq.total] : [dungHet ? 1 : 0, 1];
        if (import_app55.A.mistakes && !mem) import_app55.A.mistakes.record(S.id, L.part, gi, F2, dungHet, G, coDung, pt);
        this.luuKetQua(q);
      }
      if (!mem)
        R.forEach((r) => {
          ps.streak = r.ok ? ps.streak + 1 : 0;
          ps.best = Math.max(ps.best, ps.streak);
        });
      const kem = !dungHet && !import_app55.A.lessonIsTest(this.phan) && !(pt && pt[0] / pt[1] * 100 >= import_app55.A.rule("partialKeep") - 1e-6);
      store.markDay();
      L.did = Date.now();
      if (!mem && lanDau && import_app55.A.lessonIsEntry(this.phan)) {
        const f1 = ps.f1 = ps.f1 || {};
        if (nhieu) {
          const z = f1[gi] || [0, 0], M = R.filter((_, j) => !cuR[j]);
          f1[gi] = [z[0] + M.filter((r) => r.ok).length, z[1] + M.length];
        } else if (!f1[gi]) f1[gi] = [...Qn[gi]];
      }
      G.pop = dungHet && !mem;
      store.save();
      if (!mem && q.kind !== "tvideo") import_app55.A.tieng(dungHet ? "ok" : pt || coDung ? "some" : "no");
      if (!mem) import_app55.A.docChon.cham(this.doc(), dungHet);
      if (!mem && import_app55.A.buddyEvent) {
        ps.wrongRun = dungHet ? 0 : (ps.wrongRun || 0) + (kem ? 1 : 0);
        if (kem && ps.wrongRun >= 2) import_app55.A.buddyEvent("wrongStreak");
        else if (dungHet && ps.streak >= 5 && ps.streak % 5 === 0) import_app55.A.buddyEvent("combo", { n: ps.streak });
      }
      if (import_app55.A.pace) import_app55.A.pace.after(import_app55.A.pace.answer(this.khoaNhip(), mem ? null : nhom2 ? nhom2.filter((r) => r.ok).length * 2 >= nhom2.length : dungHet));
    }
    /* Chấm cả nhóm nhưng kết quả ghi từng câu, cùng chỗ với câu lẻ: Sổ câu sai, tiến độ, dãy số câu đọc như cũ */
    luuNhom(F2, nhom2, phan2) {
      const { L } = this, goc = L.part + ":" + this.PS().qi, K = L.kq = L.kq || {};
      xoa(L.dr, goc);
      nhom2.forEach((r) => {
        const v = this.mot(F2, r.i);
        K[goc + "." + r.i] = chep({ n: maCau(v), res: r.ok, pt: phan2(r.ok, r.y), x: { ...import_app55.A.qt.fresh(v), sub: [r.s] } });
      });
    }
    khoaNhip() {
      return "l:" + this.S.id + ":" + this.khoaCau();
    }
    /* Bắt đầu đo khi trang đang hiện và chưa trả lời; đã trả lời thì đồng hồ chạy tiếp để đo thời gian đọc giải thích */
    doNhip() {
      var _a;
      if (!import_app55.A.pace) return;
      if (!this.coCau()) return import_app55.A.pace.leave();
      if (this.G.checked) return;
      const ps = this.PS(), q = this.cau();
      import_app55.A.pace.start(this.khoaNhip(), {
        kd: "l." + q.kind,
        sk: this.phan.key,
        e: import_app55.A.pace.est.lesson(
          q._o && this.si() !== this.dsCau(ps.qi)[0] ? { ...q, text: [], audio: "" } : q
        ) + (((_a = this.kem()) == null ? void 0 : _a.moi) ? import_app55.A.pace.est.lesson(this.kem().q) : 0),
        rd: !!this.ttCau(this.L.part, ps.qi, this.si()) || !!(ps.redo && ps.redo.length) || !!this.L.redoN || !!ps.again,
        busy: () => this.G.running || !!import_app55.A.tv && import_app55.A.tv.busy()
      });
    }
    /* ---------- Đi lại giữa các câu, các phần ---------- */
    dung() {
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      import_app55.A.docChon.huy();
      import_app55.A.tts.stop();
      import_app55.A.sn.flush();
      import_app55.A.qt.stop();
      if (this.rec && this.rec.state === "recording") this.rec.stop();
      this.G.running = false;
    }
    datCau(g) {
      this.G = g;
      this.lan++;
    }
    napBaiViet() {
      if (!this.coCau() || this.cau().kind !== "write") return;
      const w = (this.L.writing || {})[this.L.part + ":" + this.PS().qi];
      this.G.text = typeof w === "string" ? w : "";
    }
    /* gi: hoạt động, si: câu trong hoạt động (bỏ trống: câu chưa làm đầu tiên) */
    toi(gi, si) {
      this.dung();
      if (import_app55.A.pace) import_app55.A.pace.leave();
      const ps = this.PS(), T2 = this.phan.pages.length, cu = ps.qi, docCu = cu < T2 ? this.khoaDoc() : "";
      ps.qi = Math.max(0, Math.min(T2, gi));
      ps.si = si;
      this.PS();
      if (ps.qi < T2) ps.si = this.si();
      this.lenDau = true;
      if (ps.qi === cu || ps.qi < T2 && this.khoaDoc() === docCu) {
        import_app55.A.rl.set(this.khoaDoc(), null);
        import_app55.A.rl.tab(this.khoaDoc(), "q");
      } else if (ps.qi < T2) import_app55.A.rl.reset(this.khoaDoc());
      this.moSo = false;
      if (ps.qi >= T2) ps.rq = null;
      this.datCau(this.napNhap());
      if (ps.qi >= T2 && this.videoCon(ps) < 0) ps.done = true;
      this.napBaiViet();
      store.save();
    }
    toiPhan(pi) {
      if (import_app55.A._demoSid === this.S.id && pi !== import_app55.A._demoPi) {
        import_app55.A.loc.hash = import_app55.A.url.lesson(this.S.id, Math.min(this.NP, pi));
        return;
      }
      const { L } = this;
      this.dung();
      if (import_app55.A.pace) import_app55.A.pace.leave();
      L.part = Math.max(0, Math.min(this.NP, pi));
      this.datCau(moi());
      this.dapAn = null;
      if (L.part < this.NP) {
        const ps = this.PS();
        if (ps.qi >= this.phan.pages.length && !ps.done) {
          ps.qi = 0;
          ps.si = void 0;
        }
        this.G = this.napNhap();
      }
      L.last = Date.now();
      store.get().lastLesson = this.S.id;
      store.save();
      this.lenDau = true;
      this.moSo = false;
    }
    /* Vào buổi từ "Học tiếp": tới đúng hoạt động đang dở. Câu vừa chấm xong thì sang câu chưa làm kế tiếp; phần đã xong thì sang phần chưa xong sau nó
       (part0 = mở thẳng một phần từ link: chỉ đi trong phần đó, phần đã xong thì vẫn xem được tổng kết) */
    toiChoDangDo() {
      const { L, S, NP, part0 } = this;
      if (L.part >= NP || L.redoN) return;
      const chuaLam = (pi, tu) => {
        const T3 = S.parts[pi].pages.length, x = this.PS(pi);
        for (let k = 0; k < T3; k++) {
          const i2 = (tu + k) % T3;
          if (x.top || part0 != null ? x.res[i2] == null : import_app55.A.pgLeft(x, i2)) return i2;
        }
        return -1;
      };
      let ps = this.PS();
      if (ps.top || ps.redo && ps.redo.length) return;
      const T2 = this.phan.pages.length;
      if (ps.qi < T2) {
        const D = this.dsCau(ps.qi), con = D.filter((i2) => !this.ttCau(L.part, ps.qi, i2));
        if (con.length && (ps.res[ps.qi] == null || con.length * 2 > D.length)) {
          if (!con.includes(this.si())) {
            const sau = con.find((i2) => i2 > this.si());
            ps.si = sau != null ? sau : con[0];
          }
          return;
        }
      }
      let i = chuaLam(L.part, Math.min(ps.qi, T2) % T2);
      if (i < 0 && part0 == null)
        for (let k = 1; k < NP; k++) {
          const pi = (L.part + k) % NP;
          if (this.PS(pi).top) continue;
          i = chuaLam(pi, Math.min(this.PS(pi).qi, S.parts[pi].pages.length - 1));
          if (i < 0) continue;
          if (!this.moKhoa(pi)) import_app55.A.openSession(S.id, false);
          L.part = pi;
          ps = this.PS(pi);
          break;
        }
      if (i >= 0) {
        ps.qi = i;
        ps.si = void 0;
        ps.si = this.si();
        this.napBaiViet();
      } else if (part0 == null) ps.qi = this.phan.pages.length;
    }
    /* Bấm trong trang: lưu nháp rồi vẽ */
    xong() {
      this.luuNhap();
      this.veBai();
    }
    thoiOnSai() {
      const { L } = this;
      Object.values(L.parts || {}).forEach((x) => {
        if (x && !(x.redo && x.redo.length)) x.rq = null;
      });
      Object.keys(L.dr || {}).forEach((k) => {
        if (/\.g\d/.test(k)) delete L.dr[k];
      });
      L.redoQ = null;
      L.redoN = L.redoAt = L.redoT = L.redoI = 0;
      store.save();
    }
    /* Phần trong buổi đang học: mở luôn, không hỏi lại; lời gợi ý mốc % đã ở mục lục và màn hết phần. Buổi khác thì vẫn hỏi (moTruoc) */
    chonPhan(pi) {
      if (this.L.redoN) this.thoiOnSai();
      if (!this.moKhoa(pi)) import_app55.A.openSession(this.S.id, false);
      this.toiPhan(pi);
      this.moMucLuc = false;
      this.veBai();
    }
    chonCau(gi, si) {
      const pi = this.L.part;
      this.nhay = si;
      if (gi === this.PS().qi && this.gom() && !this.L.redoN && !(this.PS().redo || []).length) {
        this.PS().si = si;
        this.moSo = false;
        return this.veBai();
      }
      if (this.L.redoN) this.thoiOnSai();
      const ps = this.PS();
      ps.redo = ps.rq = null;
      this.toiPhan(pi);
      this.toi(gi, si);
      this.veBai();
    }
    /* Mở trước buổi, phần chưa tới lượt: hỏi nhẹ (A.askSkip), đồng ý thì mở cả buổi đó (hoặc toàn bộ khóa) rồi đi tới */
    moTruoc(bai, ten, truoc, di9) {
      import_app55.A.askSkip({ s: ten, prev: truoc }).then((r) => {
        if (!r) return;
        import_app55.A.openSession(bai, r === "all");
        import_app55.A.toast(r === "all" ? "Đã mở toàn bộ bài học và phần" : "Đã mở " + ten);
        di9();
      });
    }
    chonBai(s) {
      const { SS } = this, si = SS.indexOf(s);
      if (!import_app55.A.sessionUnlocked(si, SS))
        return this.moTruoc(s.id, "Bài " + s.no, "Bài " + si, () => {
          this.moBai.add(s.id);
          this.veBai();
        });
      if (!this.moBai.delete(s.id)) this.moBai.add(s.id);
      this.veBai();
    }
    /* Phần của buổi khác trong cùng khóa */
    sangBai(s, pi) {
      const si = this.SS.indexOf(s), di9 = () => {
        store.lesson(s.id).part = pi;
        store.save();
        import_app55.A.loc.hash = import_app55.A.url.lesson(s.id, pi);
      };
      if (!this.phanMo(s, si, pi)) return this.moTruoc(s.id, "Bài " + s.no, import_app55.A.sessionUnlocked(si, this.SS) ? "phần " + this.soTruoc(s, pi) : "Bài " + si, di9);
      di9();
    }
    /* Bài chưa tới lượt của chặng khác */
    sangChang(c, i, tenChang2) {
      const s = import_app55.A.sessionsOf(c.id)[i];
      if (s)
        this.moTruoc(s.id, "Bài " + s.no + " của " + tenChang2.replace(/^Chặng/, "chặng"), "Bài " + i + " chặng đó", () => {
          import_app55.A.loc.hash = import_app55.A.url.lesson(s.id);
        });
    }
    batChang(ma2, nay) {
      if (nay) this.moNay = !this.moNay;
      else if (!this.moChang.delete(ma2)) this.moChang.add(ma2);
      this.veBai();
    }
    hocChang(c) {
      import_app55.A.startGo(c.exam, c.id);
      this.veBai();
    }
    /* Đang ôn câu sai từ Sổ câu sai: chạy lần lượt các câu, có thể qua nhiều phần */
    tiepOnSai() {
      const { L, S, NP } = this, c = this.keCau(1), nx = c == null && L.redoQ && L.redoQ.shift();
      L.redoI = (L.redoI || 1) + (this.gom() ? this.dsCau(this.PS().qi).length : 1);
      if (c != null) return this.toi(this.PS().qi, c);
      if (nx) {
        L.redoAt++;
        this.toiPhan(nx[0]);
        return this.toi(nx[1]);
      }
      const n = L.redoT || L.redoN, bk = L.back;
      this.thoiOnSai();
      this.PS().rq = null;
      import_app55.A.toast(n > 1 ? "Bạn đã làm lại xong " + n + " câu" : "Bạn đã làm lại xong");
      if (bk && bk[0] < NP) L.part = bk[0];
      delete L.back;
      const at = import_app55.A.sesAt(S);
      if (at < 0) return this.toiPhan(NP);
      if (!this.moKhoa(at)) import_app55.A.openSession(S.id, false);
      const p1 = this.PS(at), T1 = S.parts[at].pages.length, cung = !!bk && at === bk[0], tiep = cung && p1.qi < T1 && !import_app55.A.pgLeft(p1, p1.qi);
      if (!cung) p1.qi = 0;
      let qi = Math.min(p1.qi, T1 - 1);
      if (tiep) {
        qi = p1.qi + 1;
        while (qi < T1 && !import_app55.A.pgLeft(p1, qi)) qi++;
      }
      this.toiPhan(at);
      this.toi(qi);
      this.toiChoDangDo();
    }
    /* Bỏ qua giữa bài giảng: hỏi lại, vì chưa xem hết thì chưa có kết quả. Không vẽ lại, bài giảng giữ nguyên chỗ đang dừng */
    hoiBoVideo() {
      const chay = import_app55.A.tv.hold(), e = (k, d) => import_app55.A.esc((0, import_app55.chu)(k, d));
      import_app55.A.dialog({
        title: e("tvSkipT", "Bỏ qua bài giảng?"),
        art: import_app55.A.cam("think", 72),
        cls: "dlg-sm dlg-skip",
        html: `<p class="muted">${e("tvSkipX", "Bạn chưa xem hết nên phần này chưa được tính. App nhớ chỗ đang xem để bạn quay lại sau.")}</p><button type="button" class="btn b-link skip-all" data-dlg="skip">${e("tvSkipGo", "Vẫn bỏ qua")}</button>`,
        ok: e("tvSkipBack", "Xem tiếp")
      }).then((r) => {
        if (r === "skip" && this.goc) {
          this.toi(this.PS().qi + 1);
          this.veBai();
        } else chay();
      });
    }
    /* Đã chọn đáp án mà bấm Bỏ qua: hỏi chấm luôn hay bỏ, câu đã chọn không mất lặng lẽ */
    hoiBoCau() {
      const e = (k) => import_app55.A.esc(import_app55.A.uiTx(k));
      import_app55.A.dialog({ title: e("boQuaT"), html: `<p class="muted">${e("boQuaX")}</p>`, ok: e("boQuaCham"), cancel: e("boQuaBo"), cancelV: "bo", cls: "dlg-dam" }).then(
        (v) => {
          if (!v || !this.goc) return;
          if (v === "bo") return this.tiep(true);
          this.kiemTra();
          this.dapAn = this.L.part + ":" + this.PS().qi;
          this.veBai();
        }
      );
    }
    /* ---------- Màn hết phần ---------- */
    /* Hoạt động còn câu sai (kể cả bài nhiều câu đã đạt mốc). Hoạt động chưa làm không tính là sai */
    hdSai() {
      const ps = this.PS();
      return this.phan.pages.map((_, i) => i).filter((i) => {
        if (ps.res[i] === false || ps.qw && ps.qw[i]) return true;
        if (!ps.qn || !ps.qn[i] || ps.res[i] == null) return false;
        const z = import_app55.A.qnOf(this.phan.pages[i], ps.qn[i]);
        return z[0] < z[1];
      });
    }
    chonPhanKe() {
      const pi = this.L.part + 1;
      if (!this.moKhoa(pi)) {
        import_app55.A.openSession(this.S.id, false);
        this.moMucLuc = false;
      }
      this.toiPhan(pi);
      this.xong();
    }
    /* Màn cuối lượt làm lại: chọn kết quả ghi nhận */
    chonKetQua(moiHon) {
      const ps = this.PS(), T2 = this.phan.pages.length;
      if (!ps.top) return;
      if (!moiHon) {
        const xongCu = !!ps.topDone;
        Object.assign(ps, {
          best: ps.topBest || 0,
          res: ps.top,
          pt: ps.topPt || {},
          qn: ps.topQn || {},
          qw: ps.topQw || {},
          qb: ps.topQb || {},
          sf: ps.topSf || {},
          rq: null,
          redo: null,
          done: xongCu,
          qi: xongCu ? T2 : Math.min(T2, ps.topQi != null ? ps.topQi : Object.keys(ps.top).length)
        });
      }
      ["top", "topPt", "topQn", "topQw", "topQb", "topSf", "topDone", "topQi", "topBest", "rsV", "again"].forEach((k) => delete ps[k]);
      store.save();
      import_app55.A.toast(moiHon ? (0, import_app55.chu)("rsKeptNew", "Đã dùng kết quả mới") : (0, import_app55.chu)("rsKeptOld", "Đã giữ kết quả cũ"));
      this.xong();
    }
    xemTiepVideo(gi) {
      this.toi(gi);
      this.xong();
    }
    /* ---------- Màn cuối bài học ---------- */
    tuDanhGia(i, v) {
      this.L.self[i] = this.L.self[i] === v ? null : v;
      store.save();
      this.veBai();
    }
    /* ---------- Đọc đáp án khi bấm chọn (src/js/doc-chon.js) ---------- */
    /* i: câu thứ mấy trong nhóm nghe chung; từng câu của nhóm đọc như câu lẻ */
    doc(i) {
      if (!this.coCau()) return null;
      const q = this.cau();
      return import_app55.A.docChon.cau(this.phan, q._gom && i != null ? { ...q, qs: [q.qs[i]] } : q);
    }
    dangNghe() {
      const x = this.G.x;
      return this.G.playing || !!(x && (x.playing || x.nghe != null));
    }
    docDapAn(dapAn2, i) {
      import_app55.A.docChon.chon(this.doc(i), dapAn2, this.dangNghe());
    }
    /* ---------- Làm bài ---------- */
    chon(i) {
      if (this.G.checked) return this.docDapAn(this.cau().opts[i]);
      this.G.picked = i;
      this.docDapAn(this.cau().opts[i]);
      this.xong();
    }
    ghep(i) {
      const { G } = this;
      if (G.checked || G.sel.includes(i)) return;
      G.sel.push(i);
      this.xong();
    }
    go1(vt) {
      if (this.G.checked) return;
      this.G.sel.splice(vt, 1);
      this.xong();
    }
    /* Bấm lại thì úp xuống để tự nhớ lại; vẫn tính là đã lật */
    lat(i) {
      const { G } = this, up = G.up = G.up || [];
      if (!G.flipped.includes(i)) G.flipped.push(i);
      else if (up.includes(i)) up.splice(up.indexOf(i), 1);
      else up.push(i);
      this.xong();
    }
    /* Nối cặp: chọn một ô mỗi bên là thành cặp; bấm lại ô đã nối là gỡ ra */
    noi(ben, i) {
      const { G } = this;
      if (G.checked) return;
      const cu = ben === "L" ? G.mp[i] != null ? i : null : Object.keys(G.mp).find((k) => G.mp[+k] === i);
      if (cu != null) {
        delete G.mp[+cu];
        G.l = G.r = null;
      } else {
        if (ben === "L") G.l = G.l === i ? null : i;
        else G.r = G.r === i ? null : i;
        if (G.l != null && G.r != null) {
          G.mp[G.l] = G.r;
          G.l = G.r = null;
        }
      }
      this.xong();
    }
    tich(i) {
      this.G.checks[i] = !this.G.checks[i];
      this.xong();
    }
    goDapAn(v) {
      this.G.typed = v;
      this.luuNhap();
      this.nhip("go");
    }
    goBaiViet(v) {
      this.G.text = v;
      (this.L.writing = this.L.writing || {})[this.L.part + ":" + this.PS().qi] = v;
      luuSau();
      this.nhip("go");
    }
    phat(chuDoc) {
      const { G } = this;
      if (G.playing) {
        import_app55.A.tts.stop();
        G.playing = false;
      } else if (import_app55.A.tts.play(chuDoc, () => {
        G.playing = false;
        this.veBai();
      }))
        G.playing = true;
      else {
        G.showScript = true;
        G.hideDlg = false;
        import_app55.A.toast("Trình duyệt này chưa hỗ trợ đọc to nên app đã mở lời thoại cho bạn.");
      }
      this.xong();
    }
    batLoiThoai() {
      const { G } = this;
      if (this.cau().kind === "dialogue") G.hideDlg = !G.hideDlg;
      else G.showScript = !G.showScript;
      this.xong();
    }
    /* ---------- Bấm giờ theo lời dặn ---------- */
    khoaGio() {
      return this.S.id + ":" + this.L.part + ":" + this.PS().qi;
    }
    dangBamGio() {
      return !!gio && gio.key === this.khoaGio();
    }
    gioCon() {
      return gio ? Math.max(0, Math.ceil((gio.end - Date.now()) / 1e3)) : 0;
    }
    bamGio(phut2) {
      if (gio) clearInterval(gio.t);
      const me = gio = { key: this.khoaGio(), end: Date.now() + phut2 * 6e4 };
      me.t = setInterval(() => {
        const M = dangMo, dung = !!M && M.dangBamGio();
        if (dung) M.nhip();
        if (me.end > Date.now()) return;
        clearInterval(me.t);
        if (dung) import_app55.A.toast((0, import_app55.chu)("lsClockSay", "Hết giờ rồi. Bạn làm nốt các câu còn lại rồi xem mình đúng bao nhiêu nhé."));
      }, 500);
      this.veBai();
    }
    /* ---------- Video tương tác (views/tvideo.js) ---------- */
    gan1Video(o2) {
      const { S, L } = this;
      import_app55.A.tv.mount(o2, this.cau(), this.X(), {
        title: {
          k: (0, import_app55.chu)("tvTitle", "Bài {buoi} · Phần {phan}").replace("{buoi}", String(S.no)).replace("{phan}", String(L.part + 1)),
          t: this.phan.title || this.phan.name
        },
        save: () => store.save(),
        end: () => {
          if (this.X().rv) {
            this.G.checked = true;
            this.G.rv = true;
            delete L.tv[this.khoaCau()];
          } else this.kiemTra();
          this.dapAn = this.khoaCau();
          this.veBai();
        }
      });
    }
    /* Xem lại để ôn: không ghi điểm */
    xemLaiVideo() {
      const tv = this.L.tv = this.L.tv || {};
      this.toi(this.PS().qi);
      this.G.checked = false;
      this.G.x = tv[this.khoaCau()] = Object.assign(import_app55.A.qt.fresh(this.cau()), { rv: true });
      this.veBai();
    }
    /* ---------- Mảnh còn là chuỗi HTML: câu hỏi của qt.js, chỗ soạn bài nói, ô tốc độ ở mục lục, nút Hỏi Mentor ---------- */
    bam(b) {
      const d = { ...b.dataset }, { G } = this;
      if (d.stgsp) {
        const [g, c] = d.stgsp.split(":");
        this.xemTocDo[g] = c;
        this.veBai();
        const x = this.goc.querySelector(`[data-stgsp="${CSS.escape(d.stgsp)}"]`);
        if (x) x.focus({ preventScroll: true });
        return;
      }
      if (d.act === "askmentor") return this.hoiMentor();
      if (!this.coCau()) return;
      const q = this.cau();
      if (d.act === "tvagain") return this.xemLaiVideo();
      if (d.sn) {
        const o2 = this.soan(q);
        if (o2) import_app55.A.sn.click(b.dataset, o2);
        return this.veBai();
      }
      if (!d.qa || !coQT(q.kind)) return;
      if (G.checked && ["pick", "tog"].includes(d.qa)) return this.docDapAn(((q.kind === "passage" ? q.qs[+d.qi] : q).opts || [])[+d.qv], +d.qi);
      if (G.checked && !["pplay", "pscript", "arplay", "ck"].includes(d.qa) && !(G.wrote && d.qa === "rrec")) return;
      if (!import_app55.A.qt.click(q, this.X(), b.dataset, this.veBai)) return;
      if (["pick", "tog", "chip"].includes(d.qa)) {
        const con = q.kind === "passage" ? q.qs[+d.qi] : q, x = q.kind === "passage" ? this.X().sub[+d.qi] : this.X();
        if (d.qa === "chip") this.docDapAn(d.qv, +d.qi);
        else if (d.qa === "pick" || (x.picks || []).includes(+d.qv)) this.docDapAn((con.opts || [])[+d.qv], +d.qi);
      }
      if (d.qa === "pplay" || d.qa === "arplay") G.playing = false;
      this.xong();
      if (this.coCau() && this.cau() === q) import_app55.A.qt.refocus(this.goc, d);
    }
    phim(e) {
      this.banPhim = true;
      if (e.key !== "Enter" || e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
      const o2 = e.target;
      if (e.repeat && o2.closest("button")) return e.preventDefault();
      if (o2.dataset.qin && o2.tagName === "INPUT" && this.coCau() && this.gom() && !this.G.checked) {
        e.preventDefault();
        const ds = [...this.goc.querySelectorAll(".qt-pass input[data-qin]")], ke = ds[ds.indexOf(o2) + 1];
        if (ke) ke.focus();
        else if (this.chamDuoc(this.cau())) this.bamKiemTra();
        return;
      }
      if (o2.id !== "ans" || !this.coCau() || this.G.checked) return;
      e.preventDefault();
      if (e.repeat) return;
      this.kiemTra();
      this.veBai();
    }
    goChu(o2) {
      if (!this.coCau()) return;
      const q = this.cau(), s = this.soan(q);
      if (o2.id === "sn-t" && s) {
        import_app55.A.sn.input(o2, s);
        return this.nhip("go");
      }
      if (!o2.dataset || o2.dataset.qin == null) return;
      if (this.G.checked || !coQT(q.kind)) return;
      const x = this.X();
      import_app55.A.qt.input(q, x, o2);
      if (o2.dataset.qin === "dd" && o2.value) this.docDapAn(o2.value, +o2.dataset.qi);
      if (q.kind === "mw") {
        (this.L.writing = this.L.writing || {})[this.khoaCau()] = x.vals.slice();
        luuSau();
      }
      this.luuNhap();
      this.nhip("go");
    }
    /* ---------- Sau mỗi lần vẽ ---------- */
    sauVe() {
      const goc = this.goc;
      if (!goc) return;
      import_app55.A.sqFit(goc);
      if (import_app55.A.rlTop) import_app55.A.rlTop();
      if (this.lenDau) {
        this.lenDau = false;
        this.cuonToiCau(goc);
        this.yCu = scrollY;
      } else if (this.giuY) scrollTo(0, this.y);
      if (this.nhay != null) {
        const k = this.gom() ? this.dsCau(this.PS().qi).indexOf(this.nhay) : -1, dau2 = this.nhay < 0, o2 = dau2 ? goc.querySelector(".qt-pass") : k >= 0 ? goc.querySelectorAll(".qt-pass .eq")[k] : null;
        this.nhay = null;
        if (o2 && (k > 0 || o2.getBoundingClientRect().top < 0)) {
          const nut = dau2 ? null : goc.querySelector(".qt-pass :is(.au-top,.gom-au>.audio)"), h = goc.querySelector(".l-top"), cao = (h ? h.getBoundingClientRect().height : 0) + (nut && getComputedStyle(nut).position === "sticky" ? nut.getBoundingClientRect().height : 0);
          scrollTo(0, Math.max(0, Math.round(scrollY + o2.getBoundingClientRect().top - cao - 20)));
          this.yCu = scrollY;
        }
      }
      this.gonNhanXet(true);
      import_app55.A.sn.after(goc);
      this.doNhip();
      if (import_app55.A.tourCheck && goc.querySelector('[data-tour-at="ask-mentor"]')) import_app55.A.tourCheck();
      const a = document.getElementById("ans");
      if (a && !this.G.checked && document.activeElement !== a) {
        a.focus({ preventScroll: true });
        a.setSelectionRange(a.value.length, a.value.length);
      }
      const cho = this.lan + (this.G.checked ? ".x" : ""), doi = cho !== this.choDung;
      this.choDung = cho;
      if (doi && this.banPhim && document.activeElement === document.body) {
        const o2 = goc.querySelector(this.G.checked ? ".fb-bar [data-act=next]" : ".q-de h3");
        if (o2) o2.focus({ preventScroll: true });
      }
    }
    /* Sang hoạt động khác: đầu thẻ câu hỏi nằm ngay dưới thanh trên cùng. Đang ở đầu trang mà thẻ nằm trong nửa trên màn thì đứng yên, để mũi tên không chạy khỏi con trỏ */
    cuonToiCau(goc) {
      const c = goc.querySelector(".card.quiz"), z = import_app55.A.zf ? import_app55.A.zf() : 1, h = goc.querySelector(".l-top"), chua = (h ? h.getBoundingClientRect().height : 0) + 8;
      if (!c) return scrollTo(0, 0);
      const at = scrollY + c.getBoundingClientRect().top;
      scrollTo(0, at < innerHeight * (this.y < 2 ? 0.45 : 0.3) * z ? 0 : Math.max(0, Math.round(at - chua)));
    }
    /* Điện thoại: người học cuộn lên xem lại câu thì thanh phản hồi thu còn một dòng; cuộn xuống tới cuối thẻ hoặc chạm vào thì mở lại */
    gonNhanXet(giu) {
      const f = this.goc && this.goc.querySelector(".card.quiz>.fb-bar");
      if (!f) {
        this.thuGon = false;
        return;
      }
      if (!giu) {
        const d = scrollY - this.yCu;
        this.yCu = scrollY;
        if (d < -6) this.thuGon = true;
      }
      if (f.parentNode.getBoundingClientRect().bottom <= innerHeight + 4) this.thuGon = false;
      f.classList.toggle("mini", this.thuGon && laDienThoai());
    }
    vao() {
      dangMo = this;
      this.y = scrollY;
      if (import_app55.A.hw) import_app55.A.hw.onNav = () => this.nhip("go");
      addEventListener("pagehide", ghiNhap);
      addEventListener("scroll", this.khiCuon, { passive: true });
      addEventListener("resize", this.khiDoiCo);
      addEventListener("pointerdown", this.khiCham, true);
      if (window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", this.veBai);
      store.get().lastLesson = this.S.id;
      store.save();
    }
    ra() {
      removeEventListener("pagehide", ghiNhap);
      removeEventListener("scroll", this.khiCuon);
      removeEventListener("resize", this.khiDoiCo);
      removeEventListener("pointerdown", this.khiCham, true);
      if (window.speechSynthesis && speechSynthesis.removeEventListener) speechSynthesis.removeEventListener("voiceschanged", this.veBai);
      if (dangMo === this) dangMo = null;
      this.luuNhap();
      ghiNhap();
      this.dung();
      if (import_app55.A.pace) import_app55.A.pace.pause();
    }
  };

  // man/bai-hoc/PhanHoi.tsx
  var import_app56 = __toESM(require_app());
  var import_chung59 = __toESM(require_chung());
  var import_jsx_runtime48 = __toESM(require_jsx_runtime());
  var thay = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? String(v[k]) : m);
  function ChuaCham({ M, q }) {
    useNhip(M, "go");
    if (q.kind === "tvideo")
      return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("div", { className: "foot row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("button", { className: "btn b-o", "data-act": "next", onClick: () => M.tiep(), children: (0, import_app56.chu)("tvBoQua", "Bỏ qua phần này") }),
        /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("span", { className: "muted tv-foot text-14 text-right", children: (0, import_app56.chu)("tvFoot", "Xem hết video để ghi nhận kết quả") })
      ] });
    const duoc = M.chamDuoc(q), kem = M.kem(), haiThe = !!kem || q.kind === "passage" && import_app56.A.qt.haiThe(q);
    return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("div", { className: "foot row" + (haiThe ? " f-the" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("button", { className: "btn b-o", "data-act": "next", "data-mot": "", onClick: () => M.tiep(), children: "Bỏ qua" }),
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("span", { className: "f-thieu ml-auto text-14 font-semibold text-mute text-right [&:empty]:hidden", role: "status", children: M.conThieu(q) }),
      haiThe ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("button", { className: "btn b-g f-sang hidden", "data-act": "sangcau", onClick: M.sangCau, children: kem ? (0, import_app56.chu)("lsSangLam", "Sang bài làm") : (0, import_app56.chu)("lsSangCau", "Sang câu hỏi") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("button", { className: "btn f-cham " + (duoc ? "b-g" : "b-x"), "data-act": "check", "data-mot": "750", disabled: !duoc, onClick: M.bamKiemTra, children: M.tenNutCham(q) })
    ] });
  }
  var donVi2 = (q) => !q ? "ý" : q._gom ? "câu" : q.kind === "passage" ? donVi2((q.qs || [])[0]) : q.kind === "match" ? "cặp" : (q.blanks || []).length || ["dd", "fill", "tb", "lb"].includes(q.kind) ? "ô" : "ý";
  var doiY = (s, q) => s.replace(/ ý(?=[ .,]|$)/g, " " + donVi2(q));
  var dapAn = (q) => String(
    coQT(q.kind) ? import_app56.A.qt.answerText(q) : ["mc", "theory", "dialogue"].includes(q.kind) ? q.opts[q.a] : q.kind === "match" ? q.pairs.map((x) => x[0] + " – " + x[1]).join(" · ") : q.a || ""
  ).replace(/\.\s*$/, "");
  var LuuY = ({ q }) => q.note ? /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("p", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("b", { children: (0, import_app56.chu)("lsNote", "Lưu ý") + ":" }),
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("span", { className: "pl", children: q.note })
  ] }) : null;
  function PhanHoi({ M, q: q0 }) {
    const { G, L } = M, ps = M.PS();
    if (!G.checked) return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(ChuaCham, { M, q: q0 });
    const qt = coQT(q0.kind), con = q0.kind === "passage" && !chiDoc(q0) && !q0._gom, giai = con ? import_app56.A.qt.exCau(q0) : q0._gom ? "" : import_app56.A.qt.exText(q0), q = con ? { ...q0.qs[0], ex: giai } : q0, x = qt ? con ? M.X().sub[0] : M.X() : null, qtc = coQT(q.kind), mem = ["cards", "speak", "write"].includes(q.kind) || qtc && import_app56.A.qt.soft(q, x) || chiDoc(q), pp = qtc ? import_app56.A.qt.partial(q, x) : null, ppGoc = qt ? import_app56.A.qt.partial(q0, M.X()) : null, ptr = G.pt || null, doc3 = M.doc();
    const gon2 = ptr && (!ppGoc || ppGoc.total < 2) ? thay(doiY((0, import_app56.chu)("ptTitle", "Đúng {dung}/{tong} ý"), q0), { dung: ptr[0], tong: ptr[1] }) : ppGoc && ppGoc.total > 1 ? thay((0, import_app56.chu)("lsFbQ", "Đúng {dung}/{tong}"), { dung: ppGoc.right, tong: ppGoc.total }) : import_app56.A.selfMark(q0) ? (0, import_app56.chu)("lsFbDone", "Đã làm xong") : G.res === true ? (0, import_app56.chu)("lsFbOk", "Đúng rồi") : (0, import_app56.chu)("lsFbNo", "Chưa đúng");
    const thanh = (mau2, mood, ten, than) => /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("div", { className: "fb-bar " + mau2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("button", { type: "button", className: "fb-1 hidden", "data-act": "fbopen", "aria-label": `${gon2}. ${(0, import_app56.chu)("lsFbMore", "Mở lại nhận xét")}`, onClick: M.moNhanXet, children: gon2 }),
      /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("div", { className: "m", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.Be, { mood }),
        /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("strong", { children: [
            ten,
            doc3 && doc3.sau && !mem ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("button", { type: "button", className: "nt-ib fb-loa", "data-act": "nghedap", "aria-label": (0, import_app56.chu)("docChonLai", "Nghe đáp án"), title: (0, import_app56.chu)("docChonLai", "Nghe đáp án"), onClick: () => import_app56.A.docChon.nghe(doc3), children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.Icon, { ve: "volume", s: 16 }) }) : null
          ] }),
          than
        ] })
      ] }),
      G.cu || G.rv || !mem && G.res !== true || pp && pp.right < pp.total ? lamLai : null,
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("button", { className: "btn " + (mau2 === "ok" ? "b-g" : "b-r"), "data-act": "next", "data-mot": "", onClick: () => M.tiep(), children: "Tiếp tục" })
    ] });
    const lamLai = /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("button", { className: "btn b-o", "data-act": "lamlai", onClick: M.lamLaiCau, children: [
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.Icon, { ve: "redo", s: 16 }),
      " " + (0, import_app56.chu)("lsLamLai", "Làm lại")
    ] });
    if (G.rv)
      return thanh(
        "ok",
        "ok",
        (0, import_app56.chu)("tvRv", "Ôn xong video!"),
        /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: (pp && pp.total ? `Lần này đúng ${pp.right}/${pp.total} câu. ` : "") + (0, import_app56.chu)("tvRvX", "Kết quả ghi nhận vẫn là lần làm đầu.") })
      );
    const conSai = !mem && (L.redoN || ps.redo && ps.redo.length) && import_app56.A.mistakes ? import_app56.A.mistakes.count(M.S) : null, dongSai = conSai == null ? null : /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: conSai ? import_app56.A.uiTx("rdoLeft", { n: conSai }) : import_app56.A.uiTx("rdoAll") }), treu = /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { className: "bd-tease italic text-14 opacity-85 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.CauBe, { kieu: "tease", hat: ps.qi + 1 }) }), chuaDung = /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.CauBe, { kieu: "no", hat: ps.qi }), capDung = /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(import_jsx_runtime48.Fragment, { children: [
      "Đáp án đúng: ",
      /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("b", { children: dapAn(q) }),
      "."
    ] });
    if (G.res === true) {
      const combo = ps.streak >= 3 && !mem, chiViet = G.wrote && !M.daNoi(q0), ten = chiViet ? import_app56.A.uiTx("snWrote") : mem ? xongMem(q) : pp && pp.right < pp.total ? thay((0, import_app56.chu)("lsSo", "Bạn đúng {dung}/{tong} câu"), { dung: pp.right, tong: pp.total }) : /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.CauBe, { kieu: "ok", hat: ps.qi });
      return thanh(
        "ok",
        combo ? "combo" : "ok",
        ten,
        /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(import_jsx_runtime48.Fragment, { children: [
          combo ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { style: { color: "var(--orgI)", fontWeight: 700 }, children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.CauBe, { kieu: "combo", hat: ps.streak, n: ps.streak }) }) : null,
          loiDung(),
          dongSai
        ] })
      );
    }
    function loiDung() {
      if (chiDoc(q)) return null;
      if (pp)
        return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: [
          !pp.total ? "Bạn đã xem hết video." : pp.right === pp.total && pp.total > 1 ? `Đúng cả ${pp.total}/${pp.total} câu.` : "",
          pp.skip ? thay((0, import_app56.chu)("tvSkipN", "Còn {n} câu chưa làm."), { n: pp.skip }) : "",
          q.ex || ""
        ].filter(Boolean).join(" ") });
      if (q.kind === "ar" && mem) return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("p", { children: [
        "Bạn nghe lại giọng đọc mẫu để so cách phát âm nhé.",
        q.ex ? " " + q.ex : ""
      ] });
      if (q.kind === "speak" || q.kind === "pic")
        return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(import_jsx_runtime48.Fragment, { children: [
          G.wrote && !M.daNoi(q0) ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: import_app56.A.uiTx("snWroteX") }) : null,
          q.sample ? /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("b", { children: "Bài mẫu:" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("span", { className: "pl", children: q.sample })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: (0, import_app56.chu)("lsNoSample", "Bạn nghe lại phần ghi âm rồi so với tiêu chí tự chấm nhé.") }),
          q.sampleAudio ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-nghemau": "", onClick: () => M.phat(q.sampleAudio), children: [
            /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_chung59.Icon, { ve: G.playing ? "stop" : "play", s: 16 }),
            " ",
            G.playing ? (0, import_app56.chu)("lsMauDung", "Dừng") : (0, import_app56.chu)("lsMauNghe", "Nghe bài mẫu")
          ] }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(LuuY, { q })
        ] });
      if (q.kind === "mw") return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: (0, import_app56.chu)("qxMwDone", "Bài mẫu hiện dưới từng ô để bạn so.") });
      if (q.kind === "rd") return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: q.ex || (0, import_app56.chu)("qxRdDone", "Bạn nghe giọng mẫu rồi nghe lại bài của mình để so sánh nhé.") });
      if (q.kind === "write")
        return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: `Bạn viết ${import_app56.A.words(G.text)} từ. ${q.sample ? "Bạn so với bài mẫu ở ngay trên nhé." : "Bạn so lại bài với các tiêu chí tự chấm nhé."}` });
      if (q.kind === "cards") return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: "Giờ làm bài tập để nhớ lâu hơn nhé." });
      return giai ? /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: giai }) : null;
    }
    const canh = q0._gom ? (0, import_app56.chu)("lsGomX", "Lời giải nằm ngay dưới từng câu.") : dangThem(q).k ? (0, import_app56.chu)("qxFix", "Đáp án đúng nằm ngay cạnh chỗ sai.") : (0, import_app56.chu)("ptEach", "Lời giải nằm ở trên.");
    if (ptr) {
      const v = { dung: ptr[0], tong: ptr[1], con: Math.max(0, ptr[1] - ptr[0]) }, W = (k, d) => thay(doiY((0, import_app56.chu)(k, d), q), v);
      return thanh(
        "some",
        "think",
        W("ptTitle", "Đúng {dung}/{tong} ý"),
        /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(import_jsx_runtime48.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("p", { children: [
            W("ptKeep", "Bạn xem lại {con} ý còn lại nhé.") + " ",
            pp ? canh : q.kind === "match" ? null : capDung,
            giai ? " " + giai : null
          ] }),
          dongSai
        ] })
      );
    }
    if (pp)
      return thanh(
        "no",
        "sad",
        chuaDung,
        /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(import_jsx_runtime48.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("p", { children: [
            "Bạn đúng ",
            /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("b", { children: `${pp.right}/${pp.total}` }),
            ` ${donVi2(q)}. ${canh}${q.ex ? " " + q.ex : ""}`
          ] }),
          dongSai,
          treu
        ] })
      );
    if (q.kind === "match") return thanh("no", "sad", chuaDung, /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { children: (0, import_app56.chu)("lsMatchNo", "Chưa cặp nào đúng. Cặp đúng ghi ngay dưới từng câu.") + " " + giai }));
    return thanh(
      "no",
      "sad",
      chuaDung,
      /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(import_jsx_runtime48.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)("p", { children: [
          ["fill", "dd"].includes(q.kind) ? null : capDung,
          " " + giai
        ] }),
        dongSai,
        treu
      ] })
    );
  }
  function xongMem(q) {
    switch (q.kind) {
      case "cards":
        return "Xem hết thẻ rồi!";
      case "speak":
        return (0, import_app56.chu)("lsSpeakDone", "Xong! Bạn so với bài mẫu rồi tự chấm nhé.");
      case "write":
        return "Đã nộp bài!";
      case "ar":
        return "Đọc xong rồi, giỏi lắm!";
      case "passage":
        return import_app56.A.qt.laDe(q) ? (0, import_app56.chu)("lsReadDe", "Đọc xong đề rồi, giờ làm nhé!") : import_app56.A.qt.tenGiang(q) === "Bài đọc" ? "Đọc xong rồi!" : (0, import_app56.chu)("lsReadDone", "Đọc xong bài giảng rồi!");
      default:
        return dangThem(q).doneMsg;
    }
  }

  // man/bai-hoc/ThanCau.tsx
  var import_react33 = __toESM(require_react());
  var import_app57 = __toESM(require_app());
  var import_chung60 = __toESM(require_chung());
  var import_html30 = __toESM(require_html());
  var import_jsx_runtime49 = __toESM(require_jsx_runtime());
  var VN = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữự]/i;
  var Chon3 = ({ M, q }) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
    PhuongAn,
    {
      opts: q.opts,
      chon: M.G.picked,
      dung: M.G.checked ? q.a : void 0,
      cls: import_app57.A.qt.ngan(q.opts).trim(),
      khoa: (i) => ({ "data-pick": String(i) }),
      bam: (i) => M.chon(i),
      loa: M.loa
    }
  );
  function ONghe2({ M, q, doc: doc3, ten, children }) {
    const { G } = M, o2 = (0, import_react33.useRef)(null), file = !children && import_app57.A.qt.isUrl(doc3), loi2 = file ? q.script || "" : doc3, khoa = !children && !G.checked && q.kind !== "speak" && import_app57.A.tts.ok && !G.showScript, hien = children ? !G.hideDlg : G.showScript;
    const sau = !G.checked && ["fill", "open", "order"].includes(q.kind) && /nghe (để )?kiểm tra/i.test([q.p, q.s, q.instr].join(" "));
    (0, import_react33.useLayoutEffect)(() => {
      const n = o2.current;
      if (file && !sau && !n.querySelector(".au-seek")) n.insertAdjacentHTML("beforeend", import_app57.A.tts.seekHTML(doc3));
    }, [file, doc3, sau]);
    if (sau)
      return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("p", { className: "muted", children: (0, import_app57.chu)("lsNgheSau", "Bạn viết xong, bấm Kiểm tra thì nút nghe hiện ở đây.") });
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(import_jsx_runtime49.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "audio", ref: o2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("button", { className: "play" + (G.playing ? " on" : ""), "data-act": "play", "aria-label": G.playing ? "Dừng" : "Nghe", onClick: () => M.phat(doc3), children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.Icon, { ve: G.playing ? "stop" : "play" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.TocDoDoc, {}),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: ten }),
          import_app57.A.tts.ok ? (0, import_app57.chu)("lsNghe", "Bấm để nghe, nghe lại được nhiều lần.") + (loaiPhan(M.phan) === "exam" ? " " + (M.khoa.exam === "APTIS" ? "Khi thi được nghe hai lần." : "Khi thi chỉ được nghe một lần.") : "") : "Trình duyệt này chưa hỗ trợ đọc to, bạn bấm Xem lời thoại nhé."
        ] }),
        khoa && loi2 ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_html30.Html, { h: import_app57.A.qt.khoaBtn(import_app57.A) }) : children || loi2 ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("button", { className: "btn btn-sm b-o", "data-act": "script", onClick: () => M.batLoiThoai(), children: hien ? "Ẩn lời thoại" : "Xem lời thoại" }) : null
      ] }),
      children ? hien ? children : null : G.showScript && loi2 ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "transcript", children: loi2 }) : null
    ] });
  }
  function TracNghiem({ M, q }) {
    const nghe2 = q.audio ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q, doc: q.audio, ten: "Đoạn ghi âm" }) : null, P = q.passage;
    if (!P)
      return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body", children: [
        nghe2,
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Chon3, { M, q })
      ] });
    const K = M.khoaDoc(), hl = import_app57.A.rl.paras(P.text, { para: q.para, q: q.p, ex: q.ex, ev: q.ev });
    if (M.G.checked && hl) import_app57.A.rl.set(K, 0, hl);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body has-side", "data-rlwrap": K, "data-rlt": import_app57.A.rl.dang(K), children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_html30.Html, { h: import_app57.A.rl.passage({ key: K, title: P.title, paras: P.text, num: P.text.length > 1 }) }),
        nghe2
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "stack" + import_app57.A.rl.cur(K, 0), "data-rlq": 0, "data-rlp": hl ? hl.join(",") : void 0, tabIndex: -1, children: [
        hl && P.text.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_html30.Html, { h: import_app57.A.rl.chip(hl, P.text) }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Chon3, { M, q })
      ] })
    ] });
  }
  var LyThuyet = ({ M, q }) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body has-side", children: [
    /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "theory-box", children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("h4", { children: q.title }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("table", { className: "format", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("tr", { children: q.head.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("th", { children: h }, i)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("tbody", { children: q.rows.map((r, k) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("tr", { children: r.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("td", { "data-l": i && q.head.length > 2 ? q.head[i] || "" : void 0, children: i ? x : q.head[0] === "Sai" ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("s", { style: { color: "var(--bad)" }, children: x }) : /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: x }) }, i)) }, k)) })
      ] }) }),
      q.note ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "note", children: q.note }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "text-17 font-semibold", children: "Kiểm tra nhanh: " + (q.p || "") }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Chon3, { M, q })
    ] })
  ] });
  var HoiThoai = ({ M, q }) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body has-side", children: [
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q, doc: q.lines.map((l) => l[0] + ": " + l[1]).join(" "), ten: `Lời thoại ${q.lines.length} lượt`, children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "dlg", children: q.lines.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("p", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: l[0] + ":" }),
      " " + l[1]
    ] }, i)) }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "text-17 font-semibold", children: q.p }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Chon3, { M, q })
    ] })
  ] });
  function ViDu({ cau, tu }) {
    const i = cau.toLowerCase().indexOf(tu.toLowerCase());
    if (i < 0) return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("i", { children: cau });
    const n = i + tu.length + cau.slice(i + tu.length).match(/^[a-z]*/i)[0].length;
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("i", { children: [
      cau.slice(0, i),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: cau.slice(i, n) }),
      cau.slice(n)
    ] });
  }
  function TheTu({ M, q }) {
    const { G } = M, hinh = (w) => {
      const h = import_app57.A.theHinh ? import_app57.A.theHinh(w) : w[3];
      return h && !import_app57.A.picBad(h) ? h : "";
    }, duHinh = q.items.every((w) => hinh(w) || import_app57.A.wordArt(w[0]).own);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body", children: [
      q.note ? /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: (0, import_app57.chu)("lsNote", "Lưu ý") }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("p", { className: "pl", children: q.note })
      ] }) : null,
      q.audio ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q, doc: q.audio, ten: (0, import_app57.chu)("lsNgheBo", "Nghe cả bộ") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "flash", children: q.items.map((w, i) => {
        const mo2 = G.flipped.includes(i) && !(G.up || []).includes(i), pic = duHinh && hinh(w), art = import_app57.A.wordArt(w[0], "Bài " + M.S.no);
        return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(
          "button",
          {
            className: "fc flex flex-col items-start text-left rounded-14 border-2 min-h-26 px-3.5 py-3 gap-1 max-600:min-h-0 max-600:p-2.5 fc-art" + (pic ? " fc-img" : duHinh ? "" : " fc-topic fc-chu") + (mo2 ? " on" : ""),
            "data-pic": art.pic,
            "data-flip": i,
            "aria-pressed": mo2,
            onClick: () => M.lat(i),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("em", { className: "fc-pic not-italic text-30 leading-none max-600:text-24", "aria-hidden": "true", children: pic ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("img", { src: pic, alt: "", loading: "lazy" }) : art.pic }),
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: w[0] }),
              w[4] ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("small", { className: "fc-ipa", children: w[4].split(" ").map((x, k) => [
                k ? " " : null,
                /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("bdi", { className: "r-ipa whitespace-nowrap", children: x }, k)
              ]) }) : null,
              w[2] ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ViDu, { cau: w[2], tu: w[0] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("span", { className: "fc-nghia", children: [
                /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("u", { children: mo2 ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.NghiaThe, { m: w[1] }) : "Xem nghĩa" }),
                mo2 ? null : /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("u", { className: "cho", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.NghiaThe, { m: w[1] }) })
              ] })
            ]
          },
          i
        );
      }) })
    ] });
  }
  function SapXep({ M, q }) {
    const { G } = M, c = G.checked, mau2 = c ? G.res === true ? "good" : "bad" : "";
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body", children: [
      q.audio ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q, doc: q.audio, ten: "Đoạn ghi âm" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "line", "aria-label": "Câu bạn ghép", children: G.sel.length ? G.sel.map((bi, k) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("button", { className: "tile " + mau2, "data-rm": k, disabled: c, onClick: () => M.go1(k), children: q.bank[bi] }, bi)) : /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { className: "muted", style: { fontSize: 14 }, children: "Bấm các ô chữ bên dưới…" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "bank", children: q.bank.map((x, bi) => {
        const dung = G.sel.includes(bi);
        return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("button", { className: "tile " + (dung ? "ghost" : ""), "data-add": bi, disabled: dung || c, onClick: () => M.ghep(bi), children: x }, bi);
      }) })
    ] });
  }
  function NoiCap({ M, q }) {
    const { G } = M, P = q.pairs, nghe2 = q.audio ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "q-body", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q, doc: q.audio, ten: "Đoạn ghi âm" }) }) : null;
    if (G.checked)
      return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(import_jsx_runtime49.Fragment, { children: [
        nghe2,
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "q-body", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("ul", { className: "mt-kq [list-style:none] m-0 p-0 grid gap-2 [&_svg]:flex-none [&_svg]:mt-0.75", children: P.map((p2, i) => {
          const y2 = P[G.mp[i]], ok = M.noiDung(q, i);
          return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("li", { className: ok ? "ok" : "no", children: [
            /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: p2[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.Icon, { ve: ok ? "check" : "x", s: 16 }),
              " " + (y2 ? y2[1] : "")
            ] }),
            ok ? null : /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("span", { className: "mt-dung", children: [
              (0, import_app57.chu)("lsMatchFix", "Cặp đúng") + ": ",
              /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: p2[1] })
            ] })
          ] }, i);
        }) }) })
      ] });
    const so2 = {};
    Object.keys(G.mp).forEach((l, k) => {
      so2["L" + l] = so2["R" + G.mp[+l]] = k + 1;
    });
    const O1 = (ben, i, x) => {
      const n = so2[ben + i];
      return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(
        "button",
        {
          className: "tile wide " + (n ? "mt-on" : (ben === "L" ? G.l : G.r) === i ? "sel" : ""),
          "data-m": ben + i,
          "aria-label": n ? `${x}, cặp số ${n}, bấm để gỡ` : void 0,
          onClick: () => M.noi(ben, i),
          children: [
            n ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("i", { className: "mt-so flex-none inline-flex items-center justify-center w-6 h-6 mr-2.5 rounded-[50%] bg-grn text-white text-13", children: n }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { children: x })
          ]
        },
        ben + i
      );
    };
    const dai = P.some((p2) => p2[0].length > 40 || p2[1].length > 40);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(import_jsx_runtime49.Fragment, { children: [
      nghe2,
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body match" + (dai ? " dai" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { children: [
          dai ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("small", { className: "mt-n text-[13.5px] font-semibold text-mute min-641:hidden", children: (0, import_app57.chu)("lsMatchA", "1. Chọn một câu ở nhóm này") }) : null,
          P.map((p2, i) => O1("L", i, p2[0]))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { children: [
          dai ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("small", { className: "mt-n text-[13.5px] font-semibold text-mute min-641:hidden", children: (0, import_app57.chu)("lsMatchB", "2. Chọn câu đi cùng ở nhóm này") }) : null,
          q.ro.map((i) => O1("R", i, P[i][1]))
        ] })
      ] })
    ] });
  }
  function GoDapAn({ M }) {
    useNhip(M, "go");
    const { G } = M, c = G.checked;
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "q-body", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
      "input",
      {
        id: "ans",
        "aria-label": "Câu trả lời của bạn",
        className: "inp " + (c ? G.res === true ? "good" : "bad" : ""),
        autoComplete: "off",
        autoCapitalize: "off",
        spellCheck: false,
        placeholder: "Nhập đáp án…",
        value: G.typed,
        disabled: c,
        onChange: (e) => M.goDapAn(e.target.value)
      }
    ) });
  }
  var TuCham2 = ({ M, q }) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "checks", children: [
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { children: "Tự chấm:" }),
    (q.checks || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("button", { className: "ck", "data-ck": i, "aria-pressed": !!M.G.checks[i], onClick: () => M.tich(i), children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.Icon, { ve: M.G.checks[i] ? "check" : "circle", s: 16 }),
      " " + x
    ] }, i))
  ] });
  var Soan = ({ M, q, mo: mo2 }) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_html30.Html, { h: import_app57.A.sn.html({ ...M.soan(q), ...mo2 == null ? {} : { open: mo2 } }) });
  function LuyenNoi({ M, q }) {
    const { G } = M, c = G.checked, lim = q.lim || 30, con = () => G.time == null ? lim : G.time, gio2 = con(), hoi2 = q.q || "", nhieu = /^1\. .+ 2\. /.test(hoi2);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body", children: [
      VN.test(hoi2) ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "[border-left:0] px-4.5 py-4 rounded-12 bg-ambT text-ink text-16 leading-[1.6] whitespace-pre-line", children: hoi2 }) : /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "ask", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { className: "bub", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.Icon, { ve: "chat" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { className: "who", children: "Giám khảo hỏi" }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "say" + (nhieu ? " say-ds text-left text-18 leading-[1.5]" : ""), children: nhieu ? hoi2.split(/ (?=[2-6]\. \S)/).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("p", { children: x }, i)) : `“${hoi2}”` })
      ] }),
      q.audio ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q, doc: q.audio, ten: "Nghe câu hỏi" }) : null,
      (q.hints || []).length ? /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("b", { children: (0, import_app57.chu)("lsHints", "Gợi ý triển khai") }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("ul", { children: q.hints.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("li", { children: x }, i)) })
      ] }) : null,
      c ? null : /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Soan, { M, q }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { className: "pill", children: "Nói trong " + import_app57.A.fmt(lim) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "rec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("button", { className: "btn btn-sm " + (G.running ? "b-dark" : "b-r"), "data-act": "rec", disabled: c && !G.wrote, onClick: M.noiGhi, children: [
          /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_chung60.Icon, { ve: "mic" }),
          " " + (G.running ? "Dừng" : gio2 <= 0 ? "Nói lại" : gio2 < lim ? c ? "Nói lại" : (0, import_app57.chu)("lsRecGo", "Nói tiếp") : "Bắt đầu nói")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { className: "hint", children: G.running ? "Đang tính giờ, nói to câu trả lời của bạn…" : gio2 <= 0 ? "Hết giờ rồi! Bạn tự chấm bên dưới rồi bấm Xong nhé." : "Bấm để bắt đầu tính giờ và nói to câu trả lời." }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(DongHo, { M, id: "clock", cls: "clock", role: "timer", con, thap: (n) => G.running && n <= 5 }),
        G.audioURL ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("audio", { controls: true, src: G.audioURL }) : null
      ] }),
      c ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Soan, { M, q, mo: G.running }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(TuCham2, { M, q })
    ] });
  }
  function OViet2({ M, q }) {
    useNhip(M, "go");
    const { G } = M, n = import_app57.A.words(G.text), min = q.min, it = M.tuItNhat(q);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(import_jsx_runtime49.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(
        "textarea",
        {
          id: "essay",
          className: "write",
          placeholder: (0, import_app57.chu)("lsWritePh", "Viết bài của bạn ở đây…"),
          disabled: G.checked,
          value: G.text,
          onChange: (e) => M.goBaiViet(e.target.value)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { className: "wc " + (n >= min ? "ok" : ""), id: "wc", children: n + " từ" }),
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("span", { className: "muted", style: { fontSize: 14 }, children: (q.max ? `Đề yêu cầu ${min}–${q.max} từ` : `Đề yêu cầu khoảng ${min} từ`) + (it < min ? `, từ ${it} từ là nộp được` : "") + "." })
      ] })
    ] });
  }
  var LuyenViet = ({ M, q }) => /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body", children: [
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "[border-left:0] px-4.5 py-4 rounded-12 bg-ambT text-ink text-16 leading-[1.6] whitespace-pre-line", children: q.prompt }),
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("label", { htmlFor: "essay", className: "vh", children: "Bài viết của bạn" }),
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(OViet2, { M, q }),
    /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(TuCham2, { M, q })
  ] });
  function KhungVideo({ M }) {
    const o2 = (0, import_react33.useRef)(null), [be, doiBe] = (0, import_react33.useReducer)((n) => n + 1, 0);
    (0, import_react33.useLayoutEffect)(() => {
      M.gan1Video(o2.current);
      window.addEventListener("buddy:change", doiBe);
      return () => {
        window.removeEventListener("buddy:change", doiBe);
        import_app57.A.tv.stop();
      };
    }, [M, be]);
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "q-body gap-3", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "tv", "data-tv": "1", ref: o2 }) });
  }
  var vo = { style: { display: "contents" } };
  function CotGiang({ M, q, g, dau: dau2, children }) {
    const K = M.khoaDoc();
    import_app57.A.rl.start(K, dau2 ? "p" : "q");
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body qt-pass has-side ls-kem" + (import_app57.A.richWide(g.text) ? " rong" : ""), "data-rlwrap": K, "data-rlt": import_app57.A.rl.dang(K), children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_html30.Html, { h: import_app57.A.rl.tabs(K, 0, 0, import_app57.A.qt.tenGiang(g), (0, import_app57.chu)("lsKemQ", "Bài làm")) }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "stack ls-gi rl-col-p", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "theory-box rich", children: [
        g.title ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("h4", { children: import_app57.A.qt.boHinhT(g.title) }) : null,
        g.audio && !q.audio ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q: { ...g, kind: "speak" }, doc: g.audio, ten: (0, import_app57.chu)("lsNgheT", "Bài nghe") }) : null,
        g.p ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("p", { className: "pl", children: g.p }) : null,
        g.img ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "pic pic-img", children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("img", { src: g.img, alt: "", loading: "lazy" }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(import_html30.Html, { h: import_app57.A.rich(g.text) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { className: "stack rl-col-q", children })
    ] });
  }
  function ThanCau({ M, q, children }) {
    const k = M.kem(), than = /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)(import_jsx_runtime49.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ThanTran, { M, q }),
      children
    ] });
    if (!k) return than;
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(CotGiang, { M, q, g: k.q, dau: k.moi && !M.G.checked && !M.coNhap(), children: than });
  }
  function ThanTran({ M, q }) {
    const { G } = M, c = G.checked;
    if (q.kind === "tvideo" && import_app57.A.tv && !c) return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(KhungVideo, { M });
    if (q.kind === "tvideo") return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(KhungCau, { ...vo, lan: 0, h: import_app57.A.qt.body(q, M.X(), { checked: c }) });
    if (q.kind === "passage")
      return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(KhungCau, { ...vo, lan: 0, h: import_app57.A.qt.body(q, M.X(), { checked: c, khoaSc: !M.xongHD(), gon: !q._gom, noTitle: true, key: M.khoaDoc(), loa: M.loa }) });
    if (coQT(q.kind)) {
      const o2 = M.soan(q);
      return /* @__PURE__ */ (0, import_jsx_runtime49.jsxs)("div", { className: "q-body", children: [
        q.audio && q.kind !== "ar" && !dangThem(q).ownsAudio ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(ONghe2, { M, q, doc: q.audio, ten: "Đoạn ghi âm" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(KhungCau, { ...vo, lan: 0, h: import_app57.A.qt.body(q, M.X(), { checked: c, main: true, sn: o2 ? import_app57.A.sn.html(o2) : "", again: G.wrote, loa: M.loa }) })
      ] });
    }
    const T2 = {
      mc: TracNghiem,
      theory: LyThuyet,
      dialogue: HoiThoai,
      cards: TheTu,
      order: SapXep,
      match: NoiCap,
      type: GoDapAn,
      speak: LuyenNoi,
      write: LuyenViet
    }[q.kind];
    return T2 ? /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(T2, { M, q }) : null;
  }

  // man/bai-hoc/ThanhTren.tsx
  var import_app58 = __toESM(require_app());
  var import_chung61 = __toESM(require_chung());
  var import_html31 = __toESM(require_html());
  var import_jsx_runtime50 = __toESM(require_jsx_runtime());
  var net = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true
  };
  var MuiXuong = ({ s = 18 }) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("svg", { ...net, width: s, height: s, children: /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("path", { d: "M6 9l6 6 6-6" }) });
  var MuiTrai = () => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("svg", { ...net, children: /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("path", { d: "M15 18l-6-6 6-6" }) });
  var DauX = () => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("svg", { ...net, width: 20, height: 20, children: /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("path", { d: "M18 6L6 18M6 6l12 12" }) });
  var LoaiPhan = ({ p: p2 }) => {
    const t9 = import_app58.A.partType(p2);
    return t9 ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("em", { className: "ptype not-italic inline-flex items-center px-2 py-0.25 rounded-full text-12 font-bold tracking-[.02em] normal-case [vertical-align:1px] ml-1 text-[color:var(--pc)] bg-[color:var(--pb)] pt-" + loaiPhan(p2), children: t9 }) : null;
  };
  var NhanPhan = ({ p: p2 }) => {
    const k = p2.them ? "them" : p2.truoc ? "truoc" : "";
    return k ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("em", { className: "ptype not-italic inline-flex items-center px-2 py-0.25 rounded-full text-12 font-bold tracking-[.02em] normal-case [vertical-align:1px] ml-1 text-[color:var(--pc)] bg-[color:var(--pb)] pt-" + k, children: import_app58.A.uiTx(k === "them" ? "lsThem" : "lsTruoc") }) : null;
  };
  var soCauPhan = (p2) => p2.pages.reduce((t9, q) => t9 + import_app58.A.soMan(q, p2), 0) + (p2.pages.every((q) => q.kind === "tvideo") ? " video" : " câu");
  var cauCham = (kc) => " câu" + (kc.n ? " " + import_app58.A.uiTx("kcDuoi") : "");
  var DongKhongCham = ({ kc }) => kc.n ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("p", { className: "muted end-kc", children: import_app58.A.uiTx("kcDong", { n: kc.n, ds: kc.ds.map(([t9, n]) => n + " " + t9).join(", ") }) }) : null;
  var tenCuoi = (M) => import_app58.A.hw && import_app58.A.hw.name(M.S) || (0, import_app58.chu)("lsSelf", "Tự đánh giá");
  var sangCuoi = (M) => {
    const n = tenCuoi(M);
    return n.charAt(0).toLowerCase() + n.slice(1);
  };
  function NutSo({ M }) {
    const { S } = M, h = import_app58.A.notesHas(S), sai = import_app58.A.mistakes ? import_app58.A.mistakes.count(S) : 0, dt = laDienThoai(), ten = h.vocab && h.grammar ? "Sổ tay" : h.vocab ? "Sổ từ vựng" : "Sổ ngữ pháp";
    return /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "row", "data-tour-at": "lesson-notes", children: [
      (h.vocab || h.grammar) && !(dt && sai) ? /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
        "button",
        {
          className: "btn btn-sm b-o l-notes gap-1.5 max-640:px-2.5 max-640:py-0",
          "data-notes": `${S.id}:${h.vocab ? "vocab" : "grammar"}`,
          "aria-haspopup": "dialog",
          "aria-label": "Mở " + ten.charAt(0).toLowerCase() + ten.slice(1),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_chung61.Icon, { ve: h.vocab ? "cards" : "book", s: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { children: ten })
          ]
        }
      ) : null,
      sai ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
        "button",
        {
          className: "btn btn-sm b-o l-notes gap-1.5 max-640:px-2.5 max-640:py-0 l-wrong max-640:[&_i]:inline-grid",
          "data-notes": S.id + ":wrong",
          "aria-haspopup": "dialog",
          "aria-label": `Mở sổ tay của bài học, còn ${sai} câu sai`,
          children: dt ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("b", { className: "text-14 text-red whitespace-nowrap", children: sai + " sai" }) : /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(import_jsx_runtime50.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_chung61.Icon, { ve: "redo", s: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { children: "Câu sai" }),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("i", { children: sai })
          ] })
        }
      ) : null
    ] });
  }
  function ThanhTren({ M }) {
    const { S, L, NP, CID } = M, ra = import_app58.A.loiRaBai(CID, import_app58.A.courseName(M.khoa)), st = import_app58.A.sessionStats(S), loai2 = M.cuoiBai ? "" : [import_app58.A.partType(M.phan), M.phan.them ? import_app58.A.uiTx("lsThem") : M.phan.truoc ? import_app58.A.uiTx("lsTruoc") : ""].filter(Boolean).join(" · ");
    return /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("header", { className: "l-top", children: [
      /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "l", children: [
        /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("a", { className: "ib", href: ra.href, "aria-label": ra.ten, children: /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_chung61.Icon, { ve: "back" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("h1", { children: `Bài ${S.no} - ${S.title}` }),
        /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("button", { type: "button", className: "l-ttl hidden max-640:flex max-640:items-center max-640:justify-between max-640:gap-1.5 max-640:flex-1 max-640:min-w-0 max-640:min-h-11 max-640:px-1 max-640:py-0 max-640:[border:0] max-640:[background:none] max-640:text-ink max-640:text-left max-640:[font:inherit] max-640:cursor-pointer max-640:[&_span]:min-w-0 max-640:[&_span]:grid max-640:[&_span]:leading-[1.25] max-640:[&_small]:text-12 max-640:[&_small]:text-mute max-640:[&_svg]:flex-none max-640:[&_svg]:[transition:transform_.2s] max-640:[&[aria-expanded=true]_svg]:[transform:rotate(180deg)]", "data-act": "navtoggle", "data-tour-at": "lesson-nav", "aria-expanded": M.moMucLuc, onClick: M.batMucLuc, children: [
          /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("small", { children: M.cuoiBai ? "Bài " + S.no : `Phần ${L.part + 1}${loai2 ? " · " + loai2 : ""}` }),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("b", { children: M.cuoiBai ? tenCuoi(M) : M.phan.title || M.phan.name })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(MuiXuong, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_html31.Html, { h: import_app58.A.coChuBtn("bai") }),
        import_app58.A.tourBtn ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(import_html31.Html, { h: import_app58.A.tourBtn() }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(NutSo, { M }),
        /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("div", { className: "vong-pt", style: (0, import_chung61.kieu)({ "--p": st.prog }), children: /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { children: st.prog + "%" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { style: { fontSize: 15, fontWeight: 500, color: "var(--mute)" }, children: (0, import_app58.chu)("lsPhanN", "Xong {a}/{b} phần").replace("{a}", String(st.pXong)).replace("{b}", String(NP)) })
      ] })
    ] });
  }
  var TEN2 = { ok: "đã làm đúng", some: "đúng một phần", no: "sai", "": "chưa làm" };
  function DaySo({ M }) {
    const { L, S } = M, p2 = M.phan, ps = M.PS(), C2 = M.cacMan(), nay = ps.qi < p2.pages.length ? M.si() : 0, K = C2.map(([gi, i]) => M.ttCau(L.part, gi, i)), kc = import_app58.A.khongCham(p2, ps, true), dem = (x) => String(K.filter((k) => k === x).length), nhieu = C2.length > 1, lat = (d, ten) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("button", { type: "button", className: "sq sq-more", "data-sqmv": d, "aria-label": ten, hidden: true, onClick: () => import_app58.A.sqFit(M.goc, d), children: "…" });
    return /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
      "section",
      {
        className: "card prog-card" + (nhieu ? "" : " p1") + (M.moSo ? " on" : ""),
        "data-tour-at": laDienThoai() && nhieu && !M.moSo ? void 0 : "lesson-prog",
        "aria-label": "Tiến trình phần đang học",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "prog-h flex flex-col leading-[1.3] text-13 gap-0.75 flex-[0_1_auto] max-w-[420px]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("span", { className: "prog-k flex items-center gap-2.5 flex-wrap", children: [
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { className: "tag up", children: `Bài ${S.no} · Phần ${L.part + 1}` }),
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(LoaiPhan, { p: p2 }),
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(NhanPhan, { p: p2 }),
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { className: "muted", children: soCauPhan(p2) + (kc.n ? " · " + import_app58.A.uiTx("kcDau", { n: kc.k }) : "") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("b", { children: p2.title })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "sq-wrap", children: [
            nhieu ? /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { className: "hidden min-1024:block min-1024:text-[13.5px] min-1024:leading-[1.3] min-1024:text-mute", children: (0, import_app58.chu)("lsSqT", "Câu") }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("div", { className: "squares grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-2", "data-sqfit": `${S.id}:${L.part}`, children: [
              lat(-1, (0, import_app58.chu)("sqPrevAria", "Hiện các câu trước")),
              C2.map(([gi, i], k) => {
                const la = gi === ps.qi && i === nay, cung = gi === ps.qi && M.gom() && M.dsCau(gi).includes(i), tu = import_app58.A.selfMark(p2.pages[gi]) || !!(ps.sf || {})[gi];
                return /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
                  "button",
                  {
                    className: "sq " + (la && !(cung && M.G.checked) ? "cur" : K[k] + (cung ? " cung" : "")),
                    "data-sqi": k,
                    "data-jump": `${L.part}:${gi}:${i}`,
                    "aria-label": `Câu ${k + 1}, ${K[k] === "ok" && tu ? "đã làm" : TEN2[K[k]]}`,
                    "aria-current": la ? "step" : "false",
                    onClick: () => M.chonCau(gi, i),
                    children: k + 1
                  },
                  k
                );
              }),
              lat(1, (0, import_app58.chu)("sqNextAria", "Hiện các câu sau"))
            ] }),
            C2.length > 6 ? /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(import_jsx_runtime50.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("div", { className: "sq-strip flex gap-0.5 w-full max-w-90 [&[hidden]]:hidden", "aria-hidden": "true", hidden: true, children: K.map((k, i) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("i", { className: k }, i)) }),
              /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)("span", { className: "vh", "aria-live": "polite", children: [
                /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("span", { className: "sq-sum" }),
                ". " + (0, import_app58.chu)("sqTally", "Đúng {ok}, sai {no}, chưa làm {todo}").replace("{ok}", dem("ok")).replace("{no}", dem("no")).replace("{todo}", dem(""))
              ] })
            ] }) : null
          ] }, L.part)
        ]
      }
    );
  }

  // man/bai-hoc/CauHoi.tsx
  var import_jsx_runtime51 = __toESM(require_jsx_runtime());
  var DANG = {
    mc: ["Trắc nghiệm", "t-pur"],
    order: ["Sắp xếp câu", "t-blu"],
    match: ["Nối cặp", "t-amb"],
    type: ["Gõ đáp án", "t-grn"],
    cards: ["Flashcard", "t-red"],
    theory: ["Lý thuyết", "t-red"],
    dialogue: ["Lời thoại", "t-blu"],
    speak: ["Luyện nói", "t-red"],
    write: ["Luyện viết", "t-amb"],
    ms: ["Chọn nhiều đáp án", "t-pur"],
    tf: ["Đúng / Sai", "t-blu"],
    fill: ["Điền vào chỗ trống", "t-grn"],
    open: ["Tự luận ngắn", "t-grn"],
    passage: ["Bài đọc / nghe", "t-blu"],
    dd: ["Chọn từ thả xuống", "t-amb"],
    hot: ["Chạm chọn từ", "t-red"],
    cat: ["Phân loại", "t-amb"],
    ar: ["Đọc to", "t-red"],
    tvideo: ["Video tương tác", "t-red"]
  };
  Object.values(import_app59.A.qt.EXT).forEach((t9) => {
    if (t9 && t9.k) DANG[t9.k] = [t9.name, t9.tone || "t-blu"];
  });
  var boGio = (s) => String(s || "").replace(/\s*thời gian gợi ý:?\s*\d+ phút\.?\s*/i, " ").trim();
  var khong = { style: { display: "contents" } };
  function BamGio({ M, loi: loi2 }) {
    useNhip(M);
    const m = /(?:làm trong|thời gian gợi ý:?|như thi thật:)\s*(\d+) phút/i.exec(loi2), chay = M.dangBamGio();
    if (!m) return null;
    if (!chay && import_app59.A.nhieuCau(M.hd()) && M.si() !== M.dsCau(M.PS().qi)[0]) return null;
    const con = chay ? M.gioCon() : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "ls-gio flex items-center gap-2 mt-2.5 max-640:mt-1.5", style: M.G.checked ? { visibility: "hidden" } : void 0, children: chay ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(import_jsx_runtime51.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("span", { className: "tag t-gray", role: "timer", "data-gio": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: "clock", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("b", { children: con ? (0, import_app59.chu)("lsClockLeft", "Còn {x}").replace("{x}", Math.floor(con / 60) + ":" + String(con % 60).padStart(2, "0")) : (0, import_app59.chu)("lsClockEnd", "Hết giờ") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-act": "gio0", "aria-label": (0, import_app59.chu)("lsClockStop", "Dừng bấm giờ"), onClick: M.thoiGio, children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: "x", s: 16 }) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-act": "gio", "data-n": m[1], onClick: () => M.bamGio(+m[1]), children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: "clock", s: 16 }),
      " " + (0, import_app59.chu)("lsClock", "Bấm giờ {n} phút").replace("{n}", m[1])
    ] }) });
  }
  function Meo({ ds }) {
    let k = "";
    try {
      k = localStorage.getItem("itts-tip") || "";
    } catch {
    }
    return /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("details", { className: "ls-tip mx-6 mt-2.5 mb-0 rounded-12 bg-ambT [&:has(+.fb-bar)]:mb-3 max-759:mx-3.5 max-640:[&>summary]:min-h-11 max-640:[&>summary]:px-3 max-640:[&>summary]:py-1 max-640:[&>summary]:gap-2", open: k === "1" && import_app59.A.rongMan() > 759, children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(
        "summary",
        {
          onClick: (e) => {
            try {
              localStorage.setItem("itts-tip", e.currentTarget.parentNode.open ? "0" : "1");
            } catch {
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("span", { className: "inline-flex items-center gap-1.5 flex-none font-bold text-15 text-amb max-640:text-14", children: [
              /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: "bulb", s: 18 }),
              " " + (0, import_app59.chu)("lsTip", "Mẹo làm bài")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "ls-tip-1 flex-1 min-w-0 whitespace-nowrap overflow-hidden text-ellipsis text-15 max-640:text-14", children: ds[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "ls-tip-c flex-none text-amb grid", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: import_app59.A.icon.down ? "down" : "next", s: 16 }) })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("ul", { children: ds.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("li", { children: x }, i)) })
    ] });
  }
  function loiBe(M, q, nM, coMeo) {
    const { L, S } = M, p2 = M.phan, ps = M.PS(), dt = laDienThoai(), khoa = L.part + ":" + ps.qi + "." + (q._gom ? "g" : M.si());
    if (M.G.checked) return M.loiBe.k === khoa && M.loiBe.h || "";
    let h = "";
    if (!(coMeo || ps.again || ps.redo || L.redoN)) {
      const con = q.kind === "passage" ? (q.qs || [])[0] : null, hk = con ? con.kind : q.kind, thu = import_app59.A.lessonIsTest(p2), ma2 = "part:" + loaiPhan(p2), ds = [];
      if (nM === 1 && (thu || !/[,&]/.test(p2.name || "") && import_app59.A.meoHopKyNang(
        (import_app59.A.HINTS || []).find((x) => x && x.id === ma2),
        q
      )))
        ds.push(ma2);
      if (hk && !thu && !(dt && q.kind === "passage" && import_app59.A.qt.haiThe(q))) ds.push("kind:" + hk);
      h = import_app59.A.hintSay && import_app59.A.hintSay(ds, S.id + ":" + L.part + ":" + ps.qi + (M.si() ? "." + M.si() : ""), p2.name) || (dt || q.kind === "tvideo" || chiDoc(q) ? "" : import_app59.A.buddySay("think", nM + L.part));
    }
    M.loiBe = { k: khoa, h };
    return h;
  }
  var kemLuuY = (q) => [q.sample, q.note && (0, import_app59.chu)("lsNote", "Lưu ý") + ": " + q.note].filter(Boolean).join("\n\n");
  function CauHoi({ M }) {
    var _a;
    const { S, L, G, CID } = M, p2 = M.phan, ps = M.PS(), q = M.cau(), F2 = M.hd(), kem = M.kem(), C2 = M.cacMan(), T2 = C2.length, { dau: nM, chu: soCau4 } = M.soMan(), viTri = `${soCau4}/${T2}`, pct = Math.round((T2 - M.conMan()) / T2 * 100), dt = laDienThoai(), con = q.kind === "passage" ? (q.qs || [])[0] : null, lan = !!q._gom && q.qs.some((x) => x.kind !== con.kind);
    const nhan = q.kind === "mw" ? (0, import_app59.chu)("lsWriteTag", "Bài viết") : lan ? (0, import_app59.chu)("lsNgheT", "Bài nghe") : con ? import_app59.A.qt.name(con.kind) : q.type || (q.kind === "passage" ? q.plain ? import_app59.A.qt.tenGiang(q) : (0, import_app59.chu)("lsRich", "Bài đọc") : (DANG[q.kind] || [q.kind])[0]);
    const loi2 = (["cards", "theory", "dialogue", "speak", "write"].includes(q.kind) ? q.instr : (q.plain ? q.title : "") || boGio(q.p) || q.instr || (q._len && q.kind === "passage" ? q.qs[0].p : "") || (q.kind === "passage" && (q.text || []).length ? (0, import_app59.chu)("lsReadAsk", "Bạn đọc bài rồi trả lời các câu hỏi.") : "") || q.title || (q._gom ? (0, import_app59.chu)("lsNgheAsk", "Nghe rồi trả lời các câu bên dưới.") : q.kind === "passage" ? (0, import_app59.chu)("lsSetAsk", "Làm câu sau.") : "")) || "";
    const [de, ghi2] = import_app59.A.deBai(import_app59.A.qt.boHinhT(loi2)), phu = (t9) => {
      const [x, y2] = import_app59.A.deBai(t9);
      return /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(import_jsx_runtime51.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("p", { className: "q-sub", children: x }),
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_html32.Html, { h: y2 })
      ] });
    }, phuDe = q.kind === "passage" && q.plain && boGio(q.p) && boGio(q.p) !== loi2 ? phu(boGio(q.p)) : q.kind === "tvideo" && import_app59.A.tv ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("p", { className: "q-sub", children: import_app59.A.tv.desc(q) }) : (["mc", "type", "order", "match"].includes(q.kind) || coQT(q.kind)) && q.instr && q.instr !== loi2 ? phu(q.instr) : null, hienS = q.s && !import_app59.A.qt.ownsS(q.kind);
    const hk = con ? con.kind : q.kind, nhanDang = /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(import_jsx_runtime51.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "tag up " + (lan ? "t-blu" : (DANG[hk] || ["", "t-gray"])[1]), children: nhan }),
      import_app59.A.hintBtn && hk && !lan ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_html32.Html, { h: import_app59.A.hintBtn("kind:" + hk) }) : null,
      (q._gom ? q.qs.some((x) => import_app59.A.docChon.coThe(p2, { ...q, qs: [x] })) : import_app59.A.docChon.coThe(p2, q)) ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.CongTacDoc, { xong: M.veBai }) : null
    ] });
    let lai = null;
    const dai = (a) => q._gom && q.qs.length > 1 ? `${a}–${a + q.qs.length - 1}` : String(a);
    if (L.redoN) lai = /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "tag t-amb q-redo max-640:self-start", children: "Làm lại câu sai" + (L.redoT > 1 ? ` ${dai(L.redoI || 1)}/${L.redoT}` : "") });
    else if (ps.redo && ps.redo.includes(ps.qi)) {
      const D = ps.redo.flatMap((gi) => M.dsCau(gi).map((i) => gi + "." + i));
      lai = /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "tag t-amb q-redo max-640:self-start", children: "Làm lại câu sai" + (D.length > 1 ? ` ${dai(D.indexOf(ps.qi + "." + M.dsCau(ps.qi)[q._gom ? 0 : M.dsCau(ps.qi).indexOf(M.si())]) + 1)}/${D.length}` : "") });
    }
    const chinh = CID === import_app59.A.MAIN_COURSE, nutPhu = /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "qb-acts flex items-center gap-0.5 ml-auto flex-none", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
      import_html32.Html,
      {
        h: import_app59.A.askBtn('data-act="askmentor"') + import_app59.A.reportBtn({
          where: `Bài ${S.no} · Phần ${L.part + 1} (${p2.name}) · ${M.choCau()}`,
          key: chinh ? "VSTEP_SESSIONS" : "COURSE_SESSIONS",
          path: [...chinh ? [] : [CID], M.SS.indexOf(S), "parts", L.part, "pages", ps.qi],
          q: import_app59.A.nhieuCau(F2) ? M.si() + 1 : ""
        })
      }
    ) });
    const meoTruoc = import_app59.A.lessonTips(p2, F2, false), meo = G.checked && M.xongHD() ? import_app59.A.lessonTips(p2, F2, true) : meoTruoc, be = loiBe(M, q, nM, meo.length > 0), ra = import_app59.A.loiRaBai(CID), thoat = ((_a = import_app59.A.auth) == null ? void 0 : _a.guest) ? ra.ten : (0, import_app59.chu)("lsExit", "Thoát về trang khóa học, kết quả vẫn được giữ"), khoa = M.khoaCau() + ":" + M.lan;
    return /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "card quiz", children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "qtop", children: [
        /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("a", { className: "nav q-exit", href: ra.href, "aria-label": thoat, title: thoat, children: [
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(DauX, {}),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { "aria-hidden": "true", children: (0, import_app59.chu)("lsExitShort", "Thoát") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "bar big", role: "progressbar", "aria-label": "Tiến trình phần", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": pct, children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("i", { style: { width: pct + "%" } }) }),
        T2 > 1 && dt ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(
          "button",
          {
            type: "button",
            className: "q-n",
            "data-tour-at": M.moSo ? void 0 : "lesson-prog",
            "data-act": "sqs",
            "aria-expanded": M.moSo,
            "aria-label": (0, import_app59.chu)("lsProgAria", "Câu {i} trên {n}, bấm để chọn câu khác").replace("{i}", soCau4.replace("–", " đến ")).replace("{n}", String(T2)),
            onClick: M.batDaySo,
            children: [
              viTri,
              /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(MuiXuong, {})
            ]
          }
        ) : T2 > 1 ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "stat flex items-center gap-0.75 font-bold text-15 flex-none", children: viTri }) : null,
        ps.streak > 1 ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("span", { className: "stat flex items-center gap-0.75 font-bold text-15 flex-none q-fire" + (G.pop ? " pop" : ""), style: { color: "var(--org)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: "flame" }),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "vh", children: "Chuỗi đúng" }),
          ps.streak
        ] }, ps.streak) : null,
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("button", { className: "nav", "data-act": "prev", "aria-label": (0, import_app59.chu)("lsPrevAria", "Câu trước"), disabled: nM === 1, onClick: M.truoc, children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(MuiTrai, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("button", { className: "nav", "data-act": "next", "aria-label": (0, import_app59.chu)("lsNextAria", "Câu tiếp theo"), onClick: () => M.tiep(), children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: "next" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(import_react34.Fragment, { children: [
        meoTruoc.length ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(Meo, { ds: meo }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "qb", children: [
          dt ? lai : /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "row", style: { alignItems: "flex-start" }, children: [
            nhanDang,
            lai,
            nutPhu
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "q-de flex items-start justify-between gap-3 [&>h3]:flex-1 [&>h3]:min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("h3", { tabIndex: -1, style: { outline: "none" }, className: q.kind === "tvideo" ? "vh" : de.length > 90 ? "long" : void 0, children: de }),
            /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
              BamGio,
              {
                M,
                loi: [loi2, q.p, q.instr, q.plain && (q.qs || []).length ? (q.text || [])[0] : "", (kem == null ? void 0 : kem.moi) ? (kem.q.text || [])[0] : "", ps.qi === 0 ? (p2.tips || []).join(" ") : ""].join(" ")
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_html32.Html, { h: ghi2 }),
          be ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(KhungCau, { ...khong, lan: 0, h: be }) : null,
          phuDe,
          q.ctx ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "sent" + (hienS ? " ctx" : ""), children: q.ctx }) : null,
          hienS ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "sent", children: q.s }) : null,
          q.img ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "pic pic-img", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("img", { src: q.img, alt: "", loading: "lazy" }) }) : null,
          q.pic && q.kind !== "lb" && import_app59.A.art[q.pic] ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "pic", children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_html32.Html, { h: import_app59.A.art[q.pic]() }) }) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(ThanCau, { M, q, children: q.kind === "write" && G.checked && (q.sample || q.note) ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "note ls-mau [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("b", { children: (0, import_app59.chu)("lsSampleT", "Bài mẫu") }),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("p", { className: "pl", children: kemLuuY(q) })
        ] }) : null }),
        !meoTruoc.length && meo.length ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(Meo, { ds: meo }) : null,
        dt ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "q-more max-640:flex max-640:items-center max-640:gap-1.5 max-640:flex-wrap max-640:px-3.5 max-640:pt-1 max-640:pb-2.5", children: [
          q.kind === "tvideo" ? null : nhanDang,
          nutPhu
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(PhanHoi, { M, q })
      ] }, khoa)
    ] });
  }
  function DapAn2({ M }) {
    const qi = M.PS().qi, q = M.phan.pages[qi], mo2 = M.dapAn === M.L.part + ":" + qi;
    return /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("section", { className: "helpers grid gap-4 grid-cols-[minmax(0,1fr)]", "aria-label": "Đáp án", children: q && q.kind === "tvideo" ? /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "row", style: { justifyContent: "flex-start" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "ico", style: { background: "var(--grnT)", color: "var(--grnI)", width: 32, height: 32, borderRadius: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(import_chung62.Icon, { ve: "check" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("h3", { children: `Đáp án · Hoạt động ${qi + 1}` })
        ] }),
        M.G.checked ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("button", { className: "btn btn-sm b-o", "data-act": "toggleans", "aria-expanded": mo2, onClick: M.batDapAn, children: mo2 ? "Ẩn đáp án" : "Hiện đáp án" }) : null
      ] }),
      mo2 ? /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("div", { className: "stack", style: { gap: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)("div", { className: "ans", children: [
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("b", { children: `Hoạt động ${qi + 1}: ${import_app59.A.qt.name(q.kind)}` }),
        /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("p", { style: { whiteSpace: "pre-line" }, children: import_app59.A.qt.answerText(q) + (q.ex ? "\n" + q.ex : "") })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("p", { className: "muted", style: { fontSize: 14 }, children: (0, import_app59.chu)("tvAnsLock", "Đáp án mở khi bạn xem xong video.") })
    ] }) : null });
  }

  // man/bai-hoc/CuoiBai.tsx
  var import_react35 = __toESM(require_react());
  var import_app60 = __toESM(require_app());
  var import_chung63 = __toESM(require_chung());
  var import_jsx_runtime52 = __toESM(require_jsx_runtime());
  function BaiThayGiao({ M }) {
    const [h] = (0, import_react35.useState)(() => import_app60.A.hw ? import_app60.A.hw.card(M.S) : "");
    return h ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(KhungCau, { style: { display: "contents" }, lan: 0, h }) : null;
  }
  function ConBaiNop({ M }) {
    useNhip(M, "go");
    const H2 = import_app60.A.hw ? import_app60.A.hw.nav(M.S) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("div", { "data-hwleft": "", children: H2 && H2.left ? /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("p", { className: "l-left mx-0 mt-0.5 mb-0 text-15 text-ink2", children: [
      import_app60.A.hw.tx("left", { x: H2.t }) + " ",
      /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("button", { type: "button", className: "link-btn", "data-act": "hwgo", onClick: M.toiBaiNop, children: import_app60.A.hw.tx("leftGo") })
    ] }) : null });
  }
  function CuoiBai4({ M }) {
    const { S, L, NP, SS, CID } = M, st = import_app60.A.sessionStats(S), ke = SS[SS.indexOf(S) + 1], sap = ke ? void 0 : import_app60.A.upcomingOf(CID).find((x) => +x.no > +S.no), sai = import_app60.A.mistakes ? import_app60.A.mistakes.count(S) : 0, tuCham2 = S.parts.some((p2, i) => p2.pages.some(import_app60.A.selfMark) || Object.keys((L.parts[i] || {}).sf || {}).length), mq = import_app60.A.mq;
    return /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(import_jsx_runtime52.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "exh flex items-center flex-wrap gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("span", { className: "tag up", style: { background: "var(--pur)", color: "#fff" }, children: (0, import_app60.chu)("lsEndK", "Cuối bài học") }),
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("b", { children: tenCuoi(M) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(BaiThayGiao, { M }),
      sai ? /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "card ws-nudge flex items-center gap-3.5 px-4 py-3.5 text-inherit no-underline max-640:flex-wrap [&>div]:flex-1 [&>div]:min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("span", { className: "ico", children: /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_chung63.Icon, { ve: "redo", s: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("b", { children: `Bạn còn ${sai} câu sai trong bài này` }),
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("p", { className: "muted", children: "Bạn xem lại đáp án và giải thích, rồi làm lại cho chắc trước khi sang bài mới." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("button", { className: "btn b-o", "data-notes": S.id + ":wrong", "aria-haspopup": "dialog", children: "Làm lại câu sai" })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "chips", style: { justifyContent: "flex-start" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("span", { children: (0, import_app60.chu)("lsPhanN", "Xong {a}/{b} phần").replace("{a}", String(st.pXong)).replace("{b}", String(NP)) }),
          st.qN ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("span", { children: `Đúng ${st.qOk}/${st.qN}${cauCham({ n: tuCham2 ? 1 : 0 })}` }) : null,
          S.parts.map((p2, i) => {
            const xong = M.PS(i).done || M.PS(i).topDone;
            return /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("span", { className: xong ? "t-grn" : "", style: xong ? { background: "var(--grnT)", color: "var(--grnI)" } : void 0, children: `${i + 1}. ${import_app60.A.partType(p2) || p2.title || p2.name}` }, i);
          })
        ] }),
        import_app60.A.hw && import_app60.A.hw.name(S) && S.self.length ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("h3", { className: "pg-h3", children: (0, import_app60.chu)("lsSelf", "Tự đánh giá") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("div", { className: "flex flex-col", role: "list", children: S.self.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "self-row grid grid-cols-[1fr_auto] items-center gap-y-1.5 gap-x-4 px-0 py-3.5 [border-top:1px_solid_var(--line)] first:[border-top:0] first:pt-1 max-640:grid-cols-[1fr]" + (L.self[i] === 0 ? " unsure" : ""), role: "listitem", children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("p", { className: "m-0 text-[15.5px] leading-[1.45] text-ink", children: r[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("div", { className: "sh-seg self-seg self-center max-640:[justify-self:start] [&_button]:inline-flex [&_button]:items-center [&_button]:gap-1.25 [&_button]:whitespace-nowrap", role: "radiogroup", "aria-label": "Tự đánh giá: " + r[0], children: [1, 0].map((v) => /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("button", { type: "button", role: "radio", "data-self": `${i}:${v}`, "aria-checked": L.self[i] === v, onClick: () => M.tuDanhGia(i, v), children: [
            L.self[i] === v ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_chung63.Icon, { ve: "check", s: 14 }) : null,
            String(import_app60.A.rule(v ? "selfYes" : "selfNo"))
          ] }, v)) }),
          r[1] ? /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("p", { className: "self-tip col-span-full flex gap-1.5 items-start m-0 leading-[1.45] text-15 text-ink2 [&>svg]:flex-none [&>svg]:mt-0.5 [&_b]:font-semibold", children: [
            /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_chung63.Icon, { ve: "bulb", s: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("b", { children: String(import_app60.A.rule("selfTip")) }),
              " " + r[1]
            ] })
          ] }) : null
        ] }, i)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "card pad stack ask-teacher", children: [
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("b", { children: mq.tx("selfTitle") }),
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("p", { className: "muted", style: { fontSize: 14 }, children: mq.tx("selfText", { btn: mq.cfg().qBtn || "" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("button", { className: "btn b-o ask-btn", "data-act": "askmentor", "data-tour-at": "ask-mentor-self", children: [
            /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_chung63.Icon, { ve: "chat", s: 16 }),
            " " + mq.tx("selfBtn")
          ] }),
          L.done ? null : /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("button", { className: "btn b-r", "data-act": "finish", onClick: M.hoanThanh, children: "Hoàn thành bài học" })
        ] })
      ] }),
      L.done ? /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "card pad ses-next flex items-center justify-between gap-y-3 gap-x-5 flex-wrap [&_b]:inline-flex [&_b]:items-center [&_b]:gap-2 [&_b]:text-17", children: [
        /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("b", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_chung63.Icon, { ve: "check", s: 18 }),
            " " + (0, import_app60.chu)("lsSesDone", "Bạn đã hoàn thành Bài {n}").replace("{n}", String(S.no))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(ConBaiNop, { M })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("a", { className: "btn b-o", href: "#/", children: (0, import_app60.chu)("lsHome", "Về Trang chủ") }),
          ke && import_app60.A.sessionOpen(CID, ke.id) ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("a", { className: "btn b-r", href: import_app60.A.url.lesson(ke.id), children: "Sang Bài " + ke.no }) : sap ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("a", { className: "btn b-r", href: import_app60.A.url.buoi(CID, sap.no), children: import_app60.A.uiTx("sesSoonT", { n: sap.no }) }) : /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("a", { className: "btn b-r", href: import_app60.A.url.course(CID), children: (0, import_app60.chu)("lsToCourse", "Xem các bài của khóa") })
        ] })
      ] }) : null
    ] });
  }

  // man/bai-hoc/HetPhan.tsx
  var import_react36 = __toESM(require_react());
  var import_app61 = __toESM(require_app());
  var import_chung64 = __toESM(require_chung());
  var import_jsx_runtime53 = __toESM(require_jsx_runtime());
  var Khung = ({ mood, children }) => /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: "card quiz", children: /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "end", children: [
    /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_chung64.Be, { mood, s: 96 }),
    children
  ] }) });
  var Combo = ({ n }) => n > 1 ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("span", { style: { color: "#B03A0A", background: "#FFE8DC" }, children: `Đúng ${n} lần liền` }) }) : null;
  function HetPhan({ M }) {
    const ps = M.PS(), v = M.videoCon(ps), cuoi = M.L.part === M.NP - 1;
    if (ps.top) return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(HetLuotLai, { M });
    if (v >= 0)
      return /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)(Khung, { mood: "think", children: [
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("h3", { children: (0, import_app61.chu)("tvLeftT", "Bạn chưa xem hết bài giảng") }),
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("p", { className: "muted", children: (0, import_app61.chu)("tvLeftX", "App đã nhớ chỗ bạn đang xem. Xem hết rồi phần này mới được tính.") }),
        /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "chips done-acts max-640:flex-col max-640:items-stretch max-640:max-w-90 max-640:ml-auto max-640:mr-auto max-640:grid max-640:w-full max-640:gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn b-r", "data-act": "tvback", "data-i": v, onClick: () => M.xemTiepVideo(v), children: (0, import_app61.chu)("tvLeftGo", "Xem tiếp bài giảng") }),
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn b-o", "data-act": "nextpart", onClick: M.phanKe, children: import_app61.A.skipText("skipBtn", { s: cuoi ? sangCuoi(M) : "phần tiếp" }) })
        ] })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(TongKet2, { M });
  }
  function HetLuotLai({ M }) {
    const p2 = M.phan, ps = M.PS(), T2 = p2.pages.length, con = M.conMan(), diem6 = import_app61.A.ptSum(ps.res, ps.pt), diemCu = import_app61.A.resPts(ps), t9 = import_app61.A.partTally(p2, ps, true), t0 = import_app61.A.partTally(p2, ps), N = Math.max(t9.n, t0.n), theoCau = N > 0, cu = theoCau ? t0.ok : t0.done, nay = theoCau ? t9.ok : t9.done, tong = theoCau ? con ? t0.n : N : T2, hon = theoCau ? t9.ok + t9.pt > t0.ok + t0.pt + EPS : diem6 > diemCu + EPS;
    const v = { old: cu, new: nay, n: tong, left: con, need: Math.ceil(M.PASS * tong) }, f = (k, d) => (0, import_app61.chu)(k, d).replace(/\{(old|new|n|left|need)\}/g, (_, x) => String(v[x]));
    return /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)(Khung, { mood: "think", children: [
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("h3", { children: con ? (0, import_app61.chu)("rsLeftHead", "Bạn đang làm lại phần này") : (0, import_app61.chu)("rsDoneTitle", "Bạn đã làm lại xong") }),
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Combo, { n: ps.best }),
      /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "rs-pick grid gap-2.5 [justify-items:center] w-[min(100%,560px)] mt-1.5 p-4 rounded-14 bg-soft text-center [&_p]:m-0 [&_p]:text-13", children: [
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("b", { children: con ? (0, import_app61.chu)("rsLeftTitle", "Lượt làm lại chưa xong") : (0, import_app61.chu)("rsPick", "Bạn muốn dùng kết quả của lần nào?") }),
        /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "rs-cmp flex gap-2.5 justify-center [&_small]:text-12 [&_small]:text-mute [&_b]:text-20 [&_b]:[font-variant-numeric:tabular-nums]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("small", { children: (0, import_app61.chu)("rsPrev", "Lần trước") }),
            /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("b", { children: `${cu}/${tong}` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("small", { children: (0, import_app61.chu)("rsNow", "Lần này") }),
            /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("b", { children: `${nay}/${tong}` })
          ] })
        ] }),
        theoCau && !con ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(DongKhongCham, { kc: import_app61.A.khongCham(p2, ps, true) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("p", { className: "muted", children: con ? f("rsLeft", "Bạn còn {left} câu chưa làm. Kết quả cũ ({old}/{n}) vẫn được giữ.") : f("rsPickHint", "App tính tiến độ theo kết quả bạn chọn.") + (diemCu / T2 >= M.PASS - EPS && diem6 / T2 < M.PASS - EPS ? " " + f("rsPickLock", "Lần này bạn chưa đạt mốc gợi ý {need}/{n}. Nếu dùng kết quả mới, phần sau sẽ hiện là chưa đạt mốc.") : "") }),
        con ? /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "rs-btns grid grid-cols-[1fr_1fr] gap-2.5 w-full max-420:grid-cols-[1fr]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn b-o", "data-act": "rsold", onClick: () => M.chonKetQua(false), children: (0, import_app61.chu)("rsQuit", "Bỏ lượt làm lại, giữ kết quả cũ") }),
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn b-r", "data-act": "rsgo", onClick: M.lamNot, children: (0, import_app61.chu)("rsGo", "Làm tiếp") })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "rs-btns grid grid-cols-[1fr_1fr] gap-2.5 w-full max-420:grid-cols-[1fr]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn " + (hon ? "b-o" : "b-r"), "data-act": "rsold", onClick: () => M.chonKetQua(false), children: f("rsKeepOld", "Giữ kết quả cũ ({old}/{n})") }),
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn " + (hon ? "b-r" : "b-o"), "data-act": "rsnew", onClick: () => M.chonKetQua(true), children: f("rsUseNew", "Dùng kết quả mới ({new}/{n})") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: "chips done-acts max-640:flex-col max-640:items-stretch max-640:max-w-90 max-640:ml-auto max-640:mr-auto max-640:grid max-640:w-full max-640:gap-2", children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn b-o", "data-act": "prev", onClick: M.truoc, children: "‹ Xem lại câu cuối" }) })
    ] });
  }
  function TongKet2({ M }) {
    const { L, S, CID } = M, p2 = M.phan, ps = M.PS(), con = M.conMan(), dat = import_app61.A.ptSum(ps.res, ps.pt) / p2.pages.length >= M.PASS - EPS, datCu = M.diem(L.part) >= M.PASS - EPS, cuoi = L.part === M.NP - 1, hetChinh = !cuoi && L.part === import_app61.A.soChinh(S) - 1, kc = import_app61.A.khongCham(p2, ps, true), t9 = import_app61.A.partTally(p2, ps, true), ti = t9.n ? (t9.ok + t9.pt) / t9.n : 1, chuaDung = t9.n - t9.ok, chuaLam = t9.skip || 0, sai = Math.max(0, chuaDung - chuaLam), st = import_app61.A.store.get();
    const hang = import_app61.A.lessonRank(ti).title, ma2 = S.id + ":" + L.part, daCo2 = (st.lsRank || {})[hang], moi2 = dat && !con && t9.n > 0 && (!daCo2 || daCo2 === ma2);
    const dau2 = import_app61.A.lessonIsEntry(p2);
    let lanDau = dau2 ? ps.first : void 0;
    if (dau2 && !lanDau && t9.n > chuaLam && !con) {
      const z = Object.values(ps.f1 || {}).reduce((x, y2) => [x[0] + y2[0], x[1] + y2[1]], [0, 0]);
      lanDau = z[1] ? z : [t9.ok, t9.n - chuaLam];
    }
    (0, import_react36.useLayoutEffect)(() => {
      if ((!moi2 || daCo2) && (!lanDau || ps.first)) return;
      if (moi2 && !daCo2) (st.lsRank = st.lsRank || {})[hang] = ma2;
      if (lanDau && !ps.first) ps.first = lanDau;
      import_app61.A.store.save();
    });
    const yeu = !!lanDau && lanDau[0] / lanDau[1] < 0.5, duoi = yeu ? import_app61.A.lowerCourse(CID) : null, nua2 = !con && t9.n > 0 && chuaLam * 2 >= t9.n;
    const loi2 = con || nua2 ? (0, import_app61.chu)("lsTodoX", "Bạn làm nốt để biết mình nắm phần này tới đâu nhé.") : dau2 ? yeu ? duoi ? (0, import_app61.chu)("lsDauYeu", "Đây là mức bạn đang có. Bạn xem qua khóa {khoa} trước thì học khóa này đỡ hụt hơn.").replace("{khoa}", import_app61.A.courseName(duoi)) : (0, import_app61.chu)("lsDauYeu0", "Đây là mức bạn đang có. Bạn học chậm các bài đầu và xem kỹ lời giải nhé.") : (0, import_app61.chu)("lsDau", "Đây là mức bạn đang có. Học hết khóa, bạn so lại để thấy mình tiến tới đâu.") : !t9.n ? (0, import_app61.chu)("lsSelfDone", "Phần này bạn tự chấm nên app không tính câu đúng, sai.") : !chuaDung ? "" : !sai ? (0, import_app61.chu)("lsBoDung", "Các câu đã làm đều đúng. Còn {n} câu chưa làm.").replace("{n}", String(chuaLam)) : dat || datCu ? (0, import_app61.chu)("lsSome", "Bạn đạt mốc rồi. Vẫn còn {n} câu sai, làm lại cho chắc nhé.").replace("{n}", String(sai)) : (0, import_app61.chu)("lsNeed", "Bạn nên làm đúng từ {pct}% rồi hãy sang phần sau. Muốn học tiếp ngay cũng được.").replace("{be}", import_app61.A.bName()).replace("{pct}", String(import_app61.A.passPct()));
    const so2 = (a, b) => import_app61.A.uiTx(kc.n && !con ? "kcSo" : "lsSo", { dung: a, tong: b });
    const nutKe = (cls) => /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn " + cls, "data-act": "nextpart", onClick: M.phanKe, children: cuoi ? "Sang " + sangCuoi(M) : hetChinh ? import_app61.A.uiTx("lsThemGo") : "Sang phần " + (L.part + 2) });
    const nutLai = (cls) => chuaDung ? /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("button", { className: "btn " + cls, "data-act": "redo", onClick: M.lamLaiSai, children: [
      !sai && chuaLam ? null : /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_chung64.Icon, { ve: "redo", s: 16 }),
      " " + (!chuaLam ? (0, import_app61.chu)("lsRedoN", "Làm lại {n} câu sai").replace("{n}", String(sai)) : !sai ? (0, import_app61.chu)("lsRedoBo", "Làm nốt {n} câu").replace("{n}", String(chuaLam)) : (0, import_app61.chu)("lsRedoCa", "Làm {n} câu sai và chưa làm").replace("{n}", String(chuaDung)))
    ] }) : null;
    const chinh = con ? "todo" : nua2 ? "redo" : dat || !chuaDung || dau2 ? "next" : "redo";
    return /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)(Khung, { mood: con || dau2 && yeu ? "think" : dat ? chuaDung ? "happy" : "win" : ti >= 0.5 ? "think" : "sad", children: [
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("h3", { children: con ? (0, import_app61.chu)("lsTodo", "Bạn còn {n} câu chưa làm").replace("{n}", String(con)) : !t9.n ? (0, import_app61.chu)("lsPartDone", "Bạn đã làm xong phần này") : t9.skip ? import_app61.A.uiTx("lsSoBo", { dung: t9.ok, lam: t9.n - t9.skip, con: t9.skip }) : so2(t9.ok, t9.n) }),
      con && t9.n ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("p", { children: so2(t9.ok, t9.n - chuaLam) + " đã làm." }) : null,
      t9.n && !con ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(DongKhongCham, { kc }) : null,
      lanDau && (lanDau[0] !== t9.ok || lanDau[1] !== t9.n - chuaLam) ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("p", { className: "muted", children: (0, import_app61.chu)("lsDau1", "Lần đầu bạn đúng {a}/{b} câu.").replace("{a}", String(lanDau[0])).replace("{b}", String(lanDau[1])) }) : null,
      moi2 && !dau2 ? /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("p", { className: "inline-flex items-center gap-1.5 flex-wrap justify-center text-orgI", children: [
        import_app61.A.icon.award ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_chung64.Icon, { ve: "award", s: 16 }) : null,
        ` ${(0, import_app61.chu)("lsRank", "Xếp loại phần này")}: `,
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("b", { children: hang })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: "bd-say end-say", children: /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_chung64.TenBe, {}),
        ": ",
        loi2 || /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(import_chung64.CauBe, { kieu: "win", hat: t9.ok })
      ] }) }),
      t9.n ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: "bar", style: { width: "min(100%,480px)", height: 12 }, children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("i", { style: { width: Math.floor(ti * 100) + "%" } }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Combo, { n: ps.best }),
      t9.some ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("p", { className: "muted", children: (0, import_app61.chu)("ptEnd", "Có {n} câu bạn đúng một phần.").replace("{n}", String(t9.some)).replace("{pct}", String(import_app61.A.tallyPct(t9))) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "chips done-acts max-640:flex-col max-640:items-stretch max-640:max-w-90 max-640:ml-auto max-640:mr-auto max-640:grid max-640:w-full max-640:gap-2", children: [
        chinh === "todo" ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn b-r", "data-act": "rsgo", onClick: M.lamNot, children: (0, import_app61.chu)("lsLamNot", "Làm nốt {n} câu").replace("{n}", String(con)) }) : chinh === "next" ? nutKe("b-r") : nutLai("b-r"),
        chinh === "next" ? nutLai("b-o") : nutKe("b-o"),
        hetChinh ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { className: "btn b-o", "data-act": "boqua", onClick: () => M.chonPhan(M.NP), children: import_app61.A.uiTx("lsThemBo") }) : null
      ] }),
      hetChinh ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("p", { className: "muted", "data-them": "", children: import_app61.A.uiTx("lsThemX", { n: M.NP - L.part - 1, phut: S.parts.slice(L.part + 1).reduce((x, y2) => x + (y2.mins || 0), 0) }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "done-nhe flex flex-wrap justify-center gap-y-0 gap-x-5", children: [
        duoi ? /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("a", { className: "link-btn", href: import_app61.A.url.course(duoi.id), children: (0, import_app61.chu)("lsDauXem", "Xem khóa {khoa}").replace("{khoa}", import_app61.A.courseName(duoi)) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { type: "button", className: "link-btn", "data-act": "restart", onClick: M.lamLaiPhan, children: "Làm lại cả phần" }),
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("button", { type: "button", className: "link-btn", "data-act": "prev", onClick: M.truoc, children: "Xem lại câu cuối" })
      ] })
    ] });
  }

  // man/bai-hoc/MucLuc.tsx
  var import_react37 = __toESM(require_react());
  var import_app62 = __toESM(require_app());
  var import_chung65 = __toESM(require_chung());
  var import_html33 = __toESM(require_html());
  var import_jsx_runtime54 = __toESM(require_jsx_runtime());
  var t8 = import_app62.A.uiTx;
  function DongPhan({ M, s, si, pi }) {
    const p2 = s.parts[pi], day = s.id === M.S.id, lam = (M.baiCua(s).parts || {})[pi], mo2 = M.phanMo(s, si, pi), n = p2.pages.reduce((x, q) => x + import_app62.A.soMan(q, p2), 0), d = import_app62.A.manXong(p2, lam), tl = import_app62.A.partTally(p2, lam), kc = import_app62.A.khongCham(p2, lam), dat = M.diemCua(s, pi) >= M.PASS - EPS, res = import_app62.A.bestRes(lam), pt = import_app62.A.bestPt(lam), dung = tl.n ? ` · đúng ${tl.ok}/${tl.n}${d < n ? " câu" : cauCham(kc)}${tl.skip ? ", " + (0, import_app62.chu)("lsSkipN", "{n} câu chưa làm").replace("{n}", String(tl.skip)) : ""}` : "", dong = !mo2 ? null : lam && lam.top ? (0, import_app62.chu)("rsSide", "Đang làm lại · kết quả cũ {ok}/{n}").replace(/\{ok\}/g, String(tl.n ? tl.ok : d)).replace(/\{n\}/g, String(tl.n || n)) : dat ? d < n ? `Đã làm ${d}/${n}${dung}` : tl.skip || kc.n ? dung.replace(" · đúng", "Đúng") : "Đã xong" + dung : d ? `Đã làm ${d}/${n}${dung}` : `${soCauPhan(p2)} · ${p2.mins} phút`;
    return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
      "button",
      {
        className: "l-item st-" + (!mo2 ? "locked" : dat ? "passed" : d ? "doing" : "new"),
        ...day ? { "data-part": pi } : { "data-goto": `${s.id}:${pi}` },
        "aria-current": day && pi === M.L.part ? "page" : "false",
        "aria-label": `Bài ${s.no}, phần ${pi + 1}: ${p2.name}. ${mo2 ? d + " trên " + n + " câu đã làm" : "Chưa tới lượt, bấm để mở trước"}`,
        onClick: () => day ? M.chonPhan(pi) : M.sangBai(s, pi),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "dot", children: dat ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "check", s: 16 }) : pi + 1 }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "l-tx flex flex-col gap-1 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "text-12 font-bold tracking-[.4px] uppercase text-mute", children: [
              `Phần ${pi + 1} `,
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(LoaiPhan, { p: p2 }),
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(NhanPhan, { p: p2 })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "t", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("b", { children: p2.title }) }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "segs", "aria-hidden": "true", children: p2.pages.map((_, gi) => import_app62.A.gopGiang(p2, gi) ? null : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { className: !mo2 ? "" : res[gi] === true ? "ok" : import_app62.A.ptOf(res[gi], pt[gi]) > 0 ? "some" : res[gi] === false ? "no" : "" }, gi)) }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "m", children: mo2 ? dong : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(ChuaToi, { truoc: "phần " + M.soTruoc(s, pi) }) })
          ] })
        ]
      }
    );
  }
  var ChuaToi = ({ truoc }) => /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_jsx_runtime54.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "bulb", s: 12 }),
    " " + import_app62.A.skipText("skipBadge", { prev: truoc })
  ] });
  function MucCuoi({ M }) {
    useNhip(M, "go");
    const { S, L, NP } = M, H2 = import_app62.A.hw ? import_app62.A.hw.nav(S) : null, mo2 = M.moKhoa(NP), con = !!(H2 && H2.left), st = !mo2 ? "locked" : con ? "left" : L.done ? "passed" : "new";
    return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
      "button",
      {
        className: "l-item l-end st-" + st,
        "data-part": NP,
        "aria-current": M.cuoiBai ? "page" : "false",
        "aria-disabled": mo2 ? void 0 : true,
        onClick: () => M.chonPhan(NP),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "dot", children: st === "passed" ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "check", s: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: H2 ? "clip" : "pen", s: H2 ? 15 : 14 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "l-tx flex flex-col gap-1 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "text-12 font-bold tracking-[.4px] uppercase text-mute", children: (0, import_app62.chu)("lsEndK", "Cuối bài học") }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "t", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("b", { children: tenCuoi(M) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "m", children: !mo2 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(ChuaToi, { truoc: "phần " + M.soTruoc(S, NP) }) : H2 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_jsx_runtime54.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "tag er-t-" + H2.c, children: H2.t }),
              !con && !L.done && (S.self || []).length ? (0, import_app62.chu)("lsEndSelf", "Còn phần tự đánh giá") : null
            ] }) : L.done ? (0, import_app62.chu)("lsEndDone", "Đã hoàn thành") : (0, import_app62.chu)("lsEndNew", "Sẵn sàng") })
          ] })
        ]
      }
    );
  }
  function GhiTruoc({ s }) {
    const L = s.parts.filter((p2) => p2.truoc);
    return L.length ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("p", { className: "ls-truoc m-0 px-4 py-2.5 text-13 leading-[1.45] text-mute", children: t8("lsTruocX", { n: L.length, gio: gioPhut(L.reduce((x, p2) => x + (p2.mins || 0), 0)) }) }) : null;
  }
  var gioPhut = (m) => [m >= 60 ? Math.floor(m / 60) + " giờ" : "", m % 60 ? m % 60 + " phút" : ""].filter(Boolean).join(" ");
  function DongBai({ M, s, si }) {
    const day = s.id === M.S.id, mo2 = import_app62.A.sessionUnlocked(si, M.SS) || day, st = import_app62.A.sessionStats(s), xo = M.moBai.has(s.id) && mo2, tt = !mo2 ? "locked" : st.pct >= M.PASS - EPS ? "passed" : st.started ? "doing" : "new", H2 = import_app62.A.hw && mo2 && (st.done || st.doneN >= st.total) && !day ? import_app62.A.hw.nav(s) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "ses" + (xo ? " open" : "") + (day ? " here" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("button", { className: "ses-h flex items-center gap-3 w-full px-4 py-3.5 [border:0] bg-card text-left text-ink st-" + tt, "data-ses": s.id, "aria-expanded": xo, "aria-disabled": mo2 ? void 0 : true, onClick: () => M.chonBai(s), children: [
        /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "pring " + tt, style: (0, import_chung65.kieu)({ "--p": mo2 ? st.prog : 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { children: tt === "passed" ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "check", s: 16 }) : st.prog + "%" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "l-tx flex flex-col gap-1 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "k", children: [
            "Bài " + s.no,
            day ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_jsx_runtime54.Fragment, { children: [
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("em", { className: "now-pill", children: "Đang học" })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "t", children: s.title }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "m", children: s.parts.length + " phần" + (M.khoa.mins ? "" : ` · ${s.mins} phút`) }),
          H2 && H2.left ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "m", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "tag er-t-" + H2.c, children: H2.t }) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "chev", children: mo2 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(MuiXuong, { s: 16 }) : null })
      ] }),
      xo ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "parts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(GhiTruoc, { s }),
        s.parts.map((_, pi) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(DongPhan, { M, s, si, pi }, pi)),
        day ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(MucCuoi, { M }) : null
      ] }) : null
    ] });
  }
  var tenChang = (c) => {
    const r = import_app62.A.stageRange(c), x = import_app62.A.speedTx(c);
    return r ? t8("ownStage", { chang: r }) + (x ? " " + x : "") : import_app62.A.courseName(c);
  };
  function DongChang({ M, c, trong }) {
    const { CID } = M, nay = c.id === import_app62.A.gocChang(M.khoa).id, mo2 = nay ? M.moNay : M.moChang.has(c.id), khach2 = !!(import_app62.A.auth && import_app62.A.auth.guest), O4 = import_app62.A.tocDoCua(c, CID), hocDuoc = (x) => !!x && (x.id === CID || import_app62.A.courseHasLessons(x) && import_app62.A.courseAccess(x.id) === "on"), dangHoc = !khach2 && import_app62.A.examCur ? import_app62.A.examCur(c.exam) : null, theoId = dangHoc ? dangHoc.id : void 0, co = O4.map((o2) => o2.c).filter(hocDuoc), theo = (nay ? M.khoa : co.slice().sort((a, b) => import_app62.A.courseDoneN(b) - import_app62.A.courseDoneN(a))[0]) || c, xem2 = co.find((x) => x.id === M.xemTocDo[c.id]) || theo, day = xem2.id === CID, phu = [mo2 || !theo.altOf ? "" : import_app62.A.tenTocDo(import_app62.A.speedOf(theo)), nay && !mo2 ? t8("ckAt", { n: M.S.no }) : import_app62.A.courseDoneTx(mo2 ? xem2 : theo)].filter(Boolean).join(" · "), bai = mo2 && !day ? import_app62.A.sessionsOf(xem2.id) : [];
    return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("section", { className: "stg" + (mo2 ? " mo" : "") + (nay ? " on" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
        "button",
        {
          type: "button",
          className: "stg-h",
          "data-stg": c.id,
          "aria-expanded": mo2,
          "aria-controls": mo2 ? "stg-" + c.id : void 0,
          onClick: () => M.batChang(c.id, nay),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_html33.Html, { h: import_app62.A.oChang(theo, nay) }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("b", { children: tenChang(c) }),
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("small", { children: phu })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "chev", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(MuiXuong, { s: 16 }) })
          ]
        }
      ),
      mo2 && !khach2 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("div", { className: "sp-g stg-sp", role: "group", "aria-label": t8("spGroup", { chang: import_app62.A.stageRange(c) || c.target || "" }), children: O4.map((o2) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
        import_html33.Html,
        {
          h: import_app62.A.oTocDo(o2, {
            hep: 1,
            chon: 1,
            nay: !!o2.c && o2.c.id === theoId,
            mo: !!o2.c && o2.c.id === xem2.id,
            tat: !!o2.c && !hocDuoc(o2.c),
            at: o2.c ? `data-stgsp="${import_app62.A.esc(c.id)}:${import_app62.A.esc(o2.c.id)}"` : ""
          })
        },
        o2.sp
      )) }) : null,
      mo2 && dangHoc && xem2.id !== theoId && import_app62.A.startValid(xem2.exam, xem2.id) && import_app62.A.courseAccess(xem2.id) === "on" && import_app62.A.courseDoneN(xem2) < import_app62.A.courseTotalN(xem2) ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("div", { className: "stg-ch px-2.5 pt-1.5 pb-1", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-stghoc": xem2.id, onClick: () => M.hocChang(xem2), children: t8(import_app62.A.gocChang(dangHoc) === c ? "spPick" : "stPick") }) }) : null,
      !mo2 ? null : day ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("div", { className: "stg-b pr-2.5 pl-7.5 pt-2 pb-2.5", id: "stg-" + c.id, children: trong }) : /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "stg-l flex flex-col pr-0 pl-7.5 pt-1 pb-2", id: "stg-" + c.id, children: [
        bai.map((s, i) => {
          const xong = import_app62.A.sessionStats(s).done;
          return import_app62.A.sessionUnlocked(i, bai) ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("a", { className: xong ? "xong" : "", href: import_app62.A.url.lesson(s.id), children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { children: xong ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "check", s: 15 }) : s.no }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { children: s.title })
          ] }, s.id) : /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("button", { type: "button", className: "cho", "data-stgs": `${xem2.id}:${i}`, onClick: () => M.sangChang(xem2, i, tenChang(xem2)), children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { children: s.no }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { children: s.title }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "lock", s: 13 })
          ] }, s.id);
        }),
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("a", { className: "het", href: import_app62.A.url.course(xem2.id), children: [
          t8("ckNavAll") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "next", s: 14 })
        ] })
      ] })
    ] });
  }
  function dungBai(nav, dau2, chiDo) {
    var _a;
    const o2 = nav.querySelector(".l-panel"), bai = nav.querySelector(".ses.here"), ten = bai && bai.querySelector(".ses-h"), phan2 = bai && bai.querySelector("[aria-current=page]");
    if (!o2 || !bai || !ten || !o2.getClientRects().length) return;
    const trang2 = getComputedStyle(o2).position !== "sticky";
    if (trang2 && !nav.classList.contains("show")) return;
    const z = import_app62.A.zf ? import_app62.A.zf() : 1, R = (e) => e.getBoundingClientRect(), chang = (_a = bai.closest(".stg")) == null ? void 0 : _a.querySelector(".stg-h"), thanh = [...document.querySelectorAll(".l-top,.l-toggle")].filter((e) => e.getClientRects().length).reduce((n, e) => n + R(e).height, 0), hChang = !trang2 && chang ? R(chang).height : 0;
    o2.style.setProperty("--chang", (trang2 ? thanh : hChang) / z + "px");
    if (chiDo) return;
    const tren = (trang2 ? thanh : R(o2).top) + hChang, duoi = trang2 ? innerHeight : Math.min(R(o2).bottom, innerHeight), hTen = R(ten).height, P = R(phan2 || ten);
    if (!dau2 && P.top >= tren + (phan2 ? hTen : 0) && P.bottom <= duoi) return;
    const len = R(bai).top - 8 - tren, lech = P.bottom - len <= duoi ? len : P.top - (tren + hTen) - 8 - (duoi - tren - hTen) / 4;
    if (trang2) scrollTo(0, Math.max(0, scrollY + lech));
    else o2.scrollTop += lech / z;
  }
  function MucLuc({ M }) {
    const nav = (0, import_react37.useRef)(null), baiCu = (0, import_react37.useRef)("");
    (0, import_react37.useLayoutEffect)(() => {
      const e = nav.current;
      if (!e) return;
      const h = requestAnimationFrame(() => {
        dungBai(e, baiCu.current !== M.S.id || M.moMucLuc);
        baiCu.current = M.S.id;
      });
      return () => cancelAnimationFrame(h);
    }, [M, M.S.id, M.L.part, M.moMucLuc]);
    (0, import_react37.useLayoutEffect)(() => {
      const e = nav.current, o2 = e && e.querySelector(".l-panel");
      if (!e || !o2 || !window.ResizeObserver) return;
      let hien = o2.clientWidth > 0;
      const r = new ResizeObserver(() => {
        const nay = o2.clientWidth > 0;
        if (nay) dungBai(e, true, hien);
        hien = nay;
      });
      r.observe(o2);
      const c = o2.querySelector(".stg.on>.stg-h");
      if (c) r.observe(c);
      return () => r.disconnect();
    }, [M]);
    const { SS, CID, khoa, S } = M, khach2 = !!(import_app62.A.auth && import_app62.A.auth.guest), goc = import_app62.A.gocChang(khoa), CH = !import_app62.A.examStages ? [] : khach2 ? [goc] : import_app62.A.examStages(khoa.exam, CID).filter(
      (c) => !c.altOf && (c.id === goc.id || import_app62.A.tocDoCua(c, CID).some((o2) => !!o2.c && import_app62.A.courseHasLessons(o2.c) && import_app62.A.courseAccess(o2.c.id) === "on"))
      /* tính cả tốc độ khác: chặng gốc có thể chưa mở bài */
    ), ky = CH.find((c) => c.id === goc.id), UP = import_app62.A.upcomingOf(CID), moHet = !!import_app62.A.store.get().unlockAll;
    const trong = /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_jsx_runtime54.Fragment, { children: [
      SS.map((s, si) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(DongBai, { M, s, si }, s.id)),
      UP.slice(0, 3).map((u) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("div", { className: "ses", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "ses-h flex items-center gap-3 w-full px-4 py-3.5 [border:0] bg-card text-left text-ink st-locked", "aria-disabled": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "pring locked", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "lock", s: 14 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "l-tx flex flex-col gap-1 flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "k", children: `Bài ${u.no} · Sắp mở` }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "t", children: u.title }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "m", children: u.focus })
        ] })
      ] }) }, "up" + u.no)),
      UP.length > 3 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("a", { className: "l-more", href: import_app62.A.url.course(CID), children: import_app62.A.uiTx("mlMoreUp", { n: UP.length - 3 }) }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("nav", { ref: nav, className: "l-nav" + (M.moMucLuc ? " show" : ""), "data-tour-at": "lesson-nav", "aria-label": "Nội dung khóa học", children: [
      /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
        import_html33.Html,
        {
          h: '<div class="l-grip" role="separator" aria-orientation="vertical" aria-valuenow="320" aria-valuemin="0" aria-valuemax="560" tabindex="0" aria-label="Bấm để thu gọn hoặc mở mục lục, kéo để đổi độ rộng" title="Bấm để thu gọn/mở · kéo để đổi độ rộng"><i></i></div>'
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("button", { className: (M.moMucLuc ? "max-860:sticky max-860:top-[var(--rl-top,65px)] max-860:z-2 " : "") + "l-toggle hidden max-860:flex max-860:items-center max-860:justify-between max-860:gap-3 max-860:w-full max-860:px-4 max-860:py-3 max-860:[border:0] max-860:bg-card max-860:text-left max-860:text-ink max-640:px-3.5 max-640:py-2", "data-act": "navtoggle", "aria-expanded": M.moMucLuc, onClick: M.batMucLuc, children: [
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "k", children: `Bài ${S.no} › ${M.cuoiBai ? tenCuoi(M) : `Phần ${M.L.part + 1}: ${M.phan.name}`}` }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("b", { children: "Nội dung khóa học" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "chev", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(MuiXuong, {}) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "l-panel sticky top-[var(--rl-top,69px)] max-h-[calc(100vh_*_var(--vf,1)_-_var(--rl-top,69px))] overflow-y-auto max-860:hidden max-860:static max-860:max-h-none max-860:overflow-visible max-860:[border-top:1px_solid_var(--line)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("div", { className: "l-hd flex items-center justify-between gap-y-2 gap-x-3 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("b", { children: ky ? t8("ckTitle", { kythi: ky.exam }) : "Khóa " + (import_app62.A.courseName(khoa) || "khóa học") }) }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("small", { children: khach2 ? t8("guestLessonSub") || "Học thử Bài 1, chưa cần tài khoản" : CH.length > 1 ? t8("ckSum", { n: CH.length, bai: CH.reduce((n, c) => n + import_app62.A.courseTotalN(c), 0) }) : `${SS.length + UP.length} bài${UP.length ? ` · ${SS.length} bài đang mở` : ""}` })
        ] }),
        ky ? CH.map((c) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(DongChang, { M, c, trong }, c.id)) : trong,
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "flex flex-col gap-3 px-4 py-3.5 [border-top:1px_solid_var(--line)]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.CongTacDoc, { xong: M.veBai }),
          khach2 ? null : /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("button", { className: "switch", role: "switch", "data-act": "unlockall", "aria-checked": moHet, title: "Mở khóa toàn bộ các bài và phần", onClick: M.batMoHet, children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "sw-l", children: "Mở khóa toàn bộ" }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "sw", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", {}) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "legend", children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { style: { background: "var(--red)" } }),
              "Đang làm"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { style: { background: "var(--grn)" } }),
              "Đúng"
            ] }),
            import_app62.A.rule("partial") !== false ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { style: { background: "#F5C26B" } }),
              "Đúng một phần"
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { style: { background: "#F4A6AC" } }),
              "Sai"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("i", { style: { background: "var(--soft)", border: "1px solid var(--line2)" } }),
              "Chưa làm"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("p", { className: "mx-4.5 mt-3.5 mb-4.5 text-12 text-mute flex gap-1.5 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_chung65.Icon, { ve: "bulb", s: 13 }),
          " " + (moHet ? `Các bài và phần đang mở hết. Bạn tắt nút gạt nếu muốn học theo thứ tự (cần đạt ${import_app62.A.passPct()}%).` : `Bạn nên học lần lượt và làm đúng từ ${import_app62.A.passPct()}% rồi sang phần sau. Nếu muốn học trước phần nào, bạn bấm vào phần đó để mở.`)
        ] })
      ] })
    ] });
  }

  // man/bai-hoc/BaiHoc.tsx
  var import_jsx_runtime55 = __toESM(require_jsx_runtime());
  function BaiHoc({ M }) {
    const khung = useMay(M);
    (0, import_react38.useLayoutEffect)(() => M.sauVe());
    return /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("div", { className: "lesson", ...khung, children: [
      /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(ThanhTren, { M }),
      /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("div", { className: "flex flex-wrap flex-1 max-860:[align-content:flex-start] max-640:[align-content:flex-start]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(MucLuc, { M }),
        /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("main", { className: "l-main flex-[999_1_560px] flex flex-col px-[clamp(14px,calc(2.5vw_*_var(--vf,1)),32px)] pt-4 pb-10 gap-3.5 min-1024:pr-18 min-1360:px-18 max-640:px-2.5 max-640:pt-2 max-640:pb-6 max-640:gap-2", id: "main", children: /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "in", children: M.cuoiBai ? /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(CuoiBai4, { M }) : /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)(import_jsx_runtime55.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(DaySo, { M }),
          M.PS().qi >= M.phan.pages.length ? /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(HetPhan, { M }) : /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(CauHoi, { M }),
          /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(DapAn2, { M })
        ] }) }) })
      ] })
    ] });
  }
  function DangSoan({ S, part, CID }) {
    const trong = !S.parts.length;
    return /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("section", { className: "card pad stack", style: { maxWidth: 640 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "eyebrow", children: "Bài " + S.no + (trong ? "" : " · Phần " + (part + 1)) }),
      /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("h2", { style: { margin: 0 }, children: S.title || "" }),
      /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("p", { className: "muted", children: trong ? "Bài này chưa có phần nào, nội dung đang được soạn." : "Phần này chưa có hoạt động nào, nội dung đang được soạn." }),
      /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
        S.parts.map(
          (p2, i) => (p2.pages || []).length && i !== part ? /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("a", { className: "btn btn-sm b-o", href: import_app63.A.url.lesson(S.id, i), children: `Phần ${i + 1}: ${p2.name || ""}` }, i) : null
        ),
        /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("a", { className: "btn btn-sm b-r", href: import_app63.A.url.course(CID), children: "Về khóa học" })
      ] })
    ] });
  }
  (0, import_man31.dangKy)("lesson", (sid, part0) => {
    const S = import_app63.A.findSession(sid), CID = import_app63.A.courseOfSession(sid) || import_app63.A.MAIN_COURSE, khoa = import_app63.A.findCourse(CID);
    if (!S || !khoa) return null;
    if (!import_app63.A.sessionOpen(CID, S.id)) return baiKhoa(CID, S);
    const L = import_app63.A.store.lesson(S.id), NP = S.parts.length, tu = part0 == null ? null : +part0;
    if (!L.parts || Array.isArray(L.parts)) L.parts = {};
    if (L.part == null) L.part = 0;
    L.self = L.self || {};
    if (tu != null && tu >= 0) L.part = Math.min(NP, tu);
    const soan = (...them) => ["#/soan/khoa-hoc", CID, import_app63.A.studioSi(CID, S), ...them].join("/");
    if (!NP || L.part < NP && !(S.parts[L.part].pages || []).length)
      return {
        title: `Bài ${S.no} · ${S.title}`,
        crumb: [import_app63.A.url.course(CID), import_app63.A.courseName(khoa) || "khóa học"],
        edit: () => NP ? soan(L.part) : soan(),
        than: /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(DangSoan, { S, part: L.part, CID })
      };
    const M = new MayBaiHoc(S, tu);
    return {
      title: `Bài ${S.no} - ${S.title}`,
      /* Quyền admin: màn cuối phần thì mở Danh hiệu cuối phần (admin › Trải nghiệm học viên › Danh hiệu); còn lại mở đúng câu đang xem trong trình soạn */
      edit: () => M.cuoiBai ? soan() : M.PS().qi >= M.phan.pages.length ? "#/danh-hieu" : soan(L.part, M.PS().qi),
      path: () => import_app63.A.url.lesson(S.id, L.part),
      full: true,
      than: /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(BaiHoc, { M })
    };
  });

  // man/tai-tro/TaiTro.tsx
  var import_react39 = __toESM(require_react());
  var import_app65 = __toESM(require_app());
  var import_chung66 = __toESM(require_chung());
  var import_html34 = __toESM(require_html());
  var import_man32 = __toESM(require_man());

  // man/tai-tro/may.ts
  var import_app64 = __toESM(require_app());
  var F = import_app64.A.afi;
  var tx = (k, v) => F.tx(k, v);
  var khach = () => {
    var _a;
    return !!((_a = import_app64.A.auth) == null ? void 0 : _a.guest);
  };
  var soDT = (v) => {
    let d = String(v || "").replace(/\D/g, "");
    if (/^84\d{9}$/.test(d)) d = "0" + d.slice(2);
    return /^0\d{9}$/.test(d) ? d : "";
  };
  var hoSo = () => import_app64.A.store.get().profile || {};
  var soCuaToi = () => soDT(hoSo().phone);
  var cacKhoa = (g) => F.units(g);
  var nhieuKhoa = (g) => g.pick === "one" && F.units({ cids: g.cids, pct: g.pct }).length > 1;
  var phaiChon = (g) => !g.got && nhieuKhoa(g);
  var soKhac = (g) => !g.ve && !!g.tail && !g.mine && !!soCuaToi() && soCuaToi().slice(-3) !== g.tail;
  var chuTrongMau = (g) => ({
    clb: g.club || "người gửi mã",
    them: F.addTx(g.add),
    ct: g.prog,
    khoa: phaiChon(g) ? F.orNames(g) : cacKhoa(g).map((u) => u.name).join(", "),
    thang: g.months,
    giam: g.pct,
    han: F.dmy(g.until),
    duoi: g.tail || "",
    ma: F.show(g.code),
    tk: [hoSo().fullName || hoSo().name, hoSo().phone].filter(Boolean).join(" · ")
  });
  var maMau = (noi2) => F.sampleCode(noi2).then((r) => {
    if (r.ok) return F.show(r.c);
    import_app64.A.toast(tx(r.error === "net" ? "errNet" : r.error === "old" ? "errOld" : r.error === "het" ? "demoNone" : "errCode"), { type: "warn" });
    return "";
  });
  var Voucher = class {
    constructor(ma2) {
      __publicField(this, "ma", ma2);
      __publicField(this, "g", null);
      __publicField(this, "err", "");
      __publicField(this, "sdt", "");
      __publicField(this, "khoa", "");
      __publicField(this, "mk", "");
      __publicField(this, "hoiMK", false);
      /* Lỗi hiện cạnh từng ô */
      __publicField(this, "loiKhoa", "");
      __publicField(this, "loiSo", "");
      __publicField(this, "loiMK", false);
      __publicField(this, "loiMay", "");
      __publicField(this, "dangLam", false);
      __publicField(this, "tuLam", false);
      /* đang tự kích hoạt, tự giữ mã: hiện màn chờ thay cho tấm voucher */
      __publicField(this, "buocWeb", "");
      /* link cũ từ web (có vé): việc đã làm ở đó, giữ đúng số bước */
      __publicField(this, "dangHoi", false);
      __publicField(this, "daMoi", false);
      __publicField(this, "thuLai", () => {
        this.g = null;
        this.hoi();
        this.ve();
      });
      __publicField(this, "thanhToan", () => import_app64.A.checkout({
        items: cacKhoa(this.g).map((u) => u.cid).filter((id) => import_app64.A.afiPlans(import_app64.A.findCourse(id)).some((p2) => p2.afi === this.ma)).map((cid) => ({ cid, plan: "afi:" + this.ma }))
      }));
    }
    ve() {
      import_app64.A.rerenderView();
    }
    /* Tài khoản mẫu dùng chung chỉ nhận mã của chương trình có sẵn, không nuốt mã của người thật */
    biChan() {
      var _a;
      return !!((_a = import_app64.A.auth) == null ? void 0 : _a.sample) && !(this.g && this.g.any);
    }
    daMo() {
      const r = F.mine()[this.ma];
      return r && !r.off ? r : null;
    }
    chonKhoa(id) {
      this.khoa = F.picked[this.ma] = id;
      this.loiKhoa = "";
      this.ve();
    }
    /* Mỗi lần mở trang đều hỏi lại: suất có thể vừa bị thu hồi hoặc vừa thanh toán */
    hoi() {
      if (this.dangHoi) return;
      this.dangHoi = true;
      this.err = "";
      F.send("look", { code: this.ma, dev: F.dev(), ve: F.ves[this.ma] }).then((r) => {
        this.dangHoi = false;
        if (r.ok) this.nhan(r.g);
        else {
          this.err = r.error || "net";
          if (r.error === "code") this.g = null;
          this.ve();
        }
      });
    }
    nhan(g) {
      this.g = g;
      F.duoi[this.ma] = !g.ve || g.acc ? g.tail : "";
      if (g.pick === "one" && !g.got && !nhieuKhoa(g) && !this.khoa) this.khoa = g.cids[0];
      if (g.ve) {
        F.phs[this.ma] = g.ph;
        this.buocWeb = "stPhone";
        if (g.want) {
          this.khoa = F.picked[this.ma] = g.want;
          if (phaiChon(g)) {
            this.buocWeb = "stPick";
            Object.assign(g, { cids: [g.want], pick: "all" });
          }
        }
      }
      const co = F.mine()[this.ma];
      if (co && g.mine) F.apply(g);
      const cho = !khach() && F.takeGo(this.ma);
      if (cho) {
        if (cho.cid) this.khoa = cho.cid;
        if (!this.biChan() && /^(new|act|claim)$/.test(g.st) && !(co && !co.off) && soCuaToi() && !soKhac(g)) {
          this.tuLam = true;
          if (phaiChon(g) && !this.khoa) this.giuMa();
          else return void this.kichHoat();
        }
      }
      if (khach() && g.ve && !this.daMoi) {
        this.daMoi = true;
        setTimeout(() => {
          if (F.here()) import_app64.A.loginDlg("afi", "signup");
        }, 0);
      }
      this.ve();
    }
    /* Voucher tự chọn khóa: tạo tài khoản xong thì giữ mã cho tài khoản này, rồi mời chọn khóa. Chưa mở khóa nào nên chưa báo "đã mở" */
    giuMa() {
      this.dangLam = true;
      F.send("act", { code: this.ma, phone: soCuaToi(), cid: "", ve: F.ves[this.ma], name: hoSo().fullName || hoSo().name || "", dev: F.dev() }).then((r) => {
        this.dangLam = this.tuLam = false;
        if (r.g) this.g = r.g;
        if (r.ok && this.g.held) F.wait(this.g);
        this.ve();
      });
    }
    kichHoat(nut) {
      const g = this.g, sdt = soCuaToi() || soDT(this.sdt);
      this.loiSo = this.loiKhoa = this.loiMay = "";
      this.loiMK = false;
      if (this.hoiMK && !this.mk) this.loiMK = true;
      else if (phaiChon(g) && !this.khoa) this.loiKhoa = tx("pickErr");
      else if (!sdt) this.loiSo = "Số điện thoại cần đủ 10 số và bắt đầu bằng 0.";
      if (this.loiMK || this.loiKhoa || this.loiSo) {
        this.tuLam = false;
        return this.ve();
      }
      this.dangLam = true;
      const p2 = F.activate(this.ma, sdt, this.khoa, this.mk).then((r) => {
        this.dangLam = this.tuLam = false;
        if (r.g) this.g = r.g;
        if (r.ok) {
          const hs = import_app64.A.store.get().profile, mo2 = F.mine()[this.ma];
          if (hs && !hs.phone) hs.phone = sdt;
          if (g.pct >= 100 && mo2) F.dropOrder(mo2.cids);
          scrollTo(0, 0);
        } else this.loi(r.error || "net");
        this.ve();
      });
      if (nut) import_app64.A.busyBtn(p2, nut);
      else this.ve();
    }
    loi(e) {
      const g = this.g;
      if (e === "phone") this.loiSo = tx("errPhone", chuTrongMau(g));
      else if (e === "devs") this.loiMay = "errDevs";
      else if (e === "dup") this.loiSo = tx("errDup", chuTrongMau(g));
      else if (e === "passlock") this.loiMay = "errPassLock";
      else if (e === "pass") {
        this.loiMK = this.hoiMK;
        this.hoiMK = true;
        this.mk = "";
      } else if (e === "cid") {
        this.khoa = F.picked[this.ma] = "";
        if (phaiChon(g)) this.loiKhoa = tx("pickGone");
        else this.loiSo = tx("pickGone");
      } else if (!/^(off|exp)$/.test(e)) import_app64.A.toast(tx(e === "old" ? "errOld" : "errNet"), { type: "err" });
    }
  };
  var DANG_MO = {};
  var voucher = (ma2) => DANG_MO[ma2] = DANG_MO[ma2] || new Voucher(ma2);

  // man/tai-tro/TaiTro.tsx
  var import_jsx_runtime56 = __toESM(require_jsx_runtime());
  var giuaDau = (s) => s.replace(/(^|, )(Lộ|Gói)/g, (x) => x.toLowerCase());
  var Cho = ({ chu: chu23 }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "card empty afi-wait", "aria-busy": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("span", { className: "co-spin", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: chu23 })
  ] });
  var Hop = ({ mood, ten, phu, children }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "card empty afi-box", children: [
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_chung66.Be, { mood, s: 88 }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h2", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: phu }),
    children
  ] });
  var NutMa = () => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { className: "btn b-o", href: import_app65.A.url.afi(), children: tx("otherBtn") });
  var Loi = ({ id, children }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "er-err", id, role: "alert", children });
  var Zalo = () => {
    const C2 = import_app65.A.contact(), z = String(C2.zalo || C2.hotline || "").replace(/\D/g, "");
    return z ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { className: "text-redI font-semibold underline whitespace-nowrap", href: "https://zalo.me/" + z, target: "_blank", rel: "noopener", children: "Nhắn Zalo" }) : null;
  };
  function LienHe2() {
    const C2 = import_app65.A.contact(), z = String(C2.zalo || C2.hotline || "").replace(/\D/g, "");
    if (!z) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("p", { className: "muted afi-help afi-ct", children: [
      tx("needHelp") + " ",
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { href: "https://zalo.me/" + z, target: "_blank", rel: "noopener", children: "Nhắn Zalo trung tâm" }),
      C2.hotline ? /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
        " hoặc gọi ",
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { className: "afi-tel", href: "tel:" + String(C2.hotline).replace(/[^\d+]/g, ""), children: C2.hotline })
      ] }) : null,
      "."
    ] });
  }
  function Tam({ g, mood = "happy", xong, children }) {
    const v = chuTrongMau(g);
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("section", { className: "afi-vc", children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "afi-vt", children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "afi-vf", children: tx("giftBy", v) }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h2", { children: v.khoa }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "afi-vp", children: tx(g.pct >= 100 ? "vcFree" : "vcOff", v) }),
          v.them ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "mt-2.5 text-[15px] font-medium [overflow-wrap:anywhere]", children: tx("vcAdd", v) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_chung66.Be, { mood, s: 84 })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "afi-vb stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "afi-vm", children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("span", { className: "afi-code", children: F.show(g.code) }),
          !g.start && g.until && !xong ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("span", { children: tx("vcHan", v) }) : null
        ] }),
        g.note ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: g.note }) : null,
        children
      ] })
    ] });
  }
  var Xong = ({ ten, children, role }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "afi-ok", role, children: [
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("span", { className: "afi-tick", children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_chung66.Icon, { ve: "check", s: 18 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h3", { className: "afi-t", children: ten }),
      children
    ] })
  ] });
  var conTra = (cids, g) => cids.map((u) => {
    const ky = import_app65.A.findCourse(u.cid).exam;
    return { cid: u.cid, full: F.fullPrice(g.months, ky), gia: F.payPrice(g.months, ky, g.pct) };
  });
  var ConTra = ({ L }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "afi-pay", children: [
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("span", { children: tx("payLeft") }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("span", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("s", { children: import_app65.A.money(L.reduce((t9, x) => t9 + x.full, 0)) }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("b", { children: import_app65.A.money(L.reduce((t9, x) => t9 + x.gia, 0)) })
    ] })
  ] });
  function DaMo({ M, g }) {
    const r = M.daMo(), L = cacKhoa(g), v = chuTrongMau(g), them = !!r && r.cids.length > 0 && r.cids.every((c) => r.how[c] === "ext"), hoi2 = L.map(
      (u) => u.ex ? import_app65.A.packOf(u.ex).map((x) => import_app65.A.startAsk(x)).join("") : ""
    ).join(""), han = (u) => {
      const x = import_app65.A.account().items.find((i) => i.cid === u.cid);
      return !x ? "" : x.wait ? "Hạn " + import_app65.A.endTx(x) : "Học đến " + F.dmy(x.end);
    };
    const nut = L.map((u, i) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { className: "btn " + (i ? "b-o" : "b-r"), "data-gomine": "", href: u.ex ? import_app65.A.url.courses() : import_app65.A.url.course(u.cid), children: L.length > 1 ? "Vào " + giuaDau(u.name) : "Vào học" }, u.id));
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(Tam, { g, mood: "win", xong: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(Xong, { ten: them ? tx("doneExt", v) : tx("doneTitle", { ...v, khoa: giuaDau(v.khoa) }), children: [
          L.map((u) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: (L.length > 1 ? u.name + " · " : "") + han(u) }, u.id)),
          F.coBuoi(g.add) ? /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("p", { className: "muted", children: [
            tx("addBuoi"),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Zalo, {})
          ] }) : null
        ] }),
        hoi2 ? null : nut
      ] }),
      hoi2 ? /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_html34.Html, { h: hoi2 }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("div", { className: "stack", children: nut }) })
      ] }) : null
    ] });
  }
  function ConThanhToan({ M, g }) {
    const L = conTra(cacKhoa(g), g).filter((x) => import_app65.A.afiPlans(import_app65.A.findCourse(x.cid)).some((p2) => p2.afi === M.ma));
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(Tam, { g, children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h3", { className: "afi-t", children: tx("claimTitle", chuTrongMau(g)) }),
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(ConTra, { L }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { className: "btn b-r", "data-afi": "pay", onClick: M.thanhToan, children: import_app65.A.muaOn() ? tx("payBtn") : import_app65.A.uiTx("tvBtn") })
      ] }) : null
    ] });
  }
  var conHan = (cid) => import_app65.A.account().items.some((i) => i.cid === cid && i.left > 0);
  function ChonKhoa({ M, g }) {
    const v = chuTrongMau(g);
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
      g.held ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Xong, { ten: tx("gotTitle"), role: "status", children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: tx("gotSub") }) }) : /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h3", { className: "afi-t", children: tx("pickAsk") }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("div", { className: "stack afi-list", role: "radiogroup", "aria-label": tx("pickAsk"), children: F.units({ cids: g.cids, pct: g.pct }).map((u) => {
        const gia = g.pct < 100 ? conTra(F.units({ cids: [u.id], pct: g.pct }), g)[0] : null;
        return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("label", { className: "sh-opt" + (M.khoa === u.id ? " on" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("input", { type: "radio", name: "afi-cid", value: u.id, checked: M.khoa === u.id, onChange: () => M.chonKhoa(u.id) }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("span", { className: "sh-tx", children: [
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("b", { children: u.name }),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("small", { children: (u.cids.every(conHan) ? tx("optExt", v) : u.sub) + (gia ? " · " + tx("payLeft") + " " + import_app65.A.money(gia.gia) : "") })
          ] })
        ] }, u.id);
      }) }),
      M.loiKhoa ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Loi, { children: M.loiKhoa }) : /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted afi-help", children: tx("pickNote") })
    ] });
  }
  var DoiTaiKhoan = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("p", { className: "muted afi-help afi-me", children: [
    children,
    " ",
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { type: "button", className: "[border:0] [background:none] px-0 py-1.5 text-redI font-semibold underline [text-underline-offset:3px] cursor-pointer", "data-logout": "", children: tx("swapAcc") })
  ] });
  var LuuY2 = ({ g }) => {
    var _a, _b;
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted afi-help", children: [tx(((_a = g.add) == null ? void 0 : _a.length) ? "inclAdd" : "inclNote", chuTrongMau(g)), ((_b = g.add) == null ? void 0 : _b.length) && g.pct < 100 ? tx("addPay") : "", F.coBuoi(g.add) ? tx("addBuoi") : "", tx("seeNote", chuTrongMau(g))].filter(Boolean).join(" ") });
  };
  function NhanVoucher({ M, g }) {
    const v = chuTrongMau(g), chon = phaiChon(g), gia = g.pct < 100 && !chon ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(ConTra, { L: conTra(cacKhoa(g), g) }) : null;
    if (khach())
      return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(Tam, { g, children: [
        gia,
        g.ve ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { children: tx("veNote", { sdt: g.ph || "" }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { className: "btn b-r", "data-login": "afi", "data-login-tab": "signup", children: tx(g.ve ? "stAcc" : "guestBtn") }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { type: "button", className: "btn b-link", "data-login": "afi", "data-login-tab": "login", children: tx("guestHave") }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(LuuY2, { g })
      ] });
    if (M.biChan())
      return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(Tam, { g, children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: tx("sampleNote") }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { type: "button", className: "btn b-r", "data-logout": "", children: tx("sampleBtn") })
      ] });
    const cids = cacKhoa(g).flatMap((u) => u.cids), gui2 = (e) => {
      e.preventDefault();
      M.kichHoat(e.currentTarget.querySelector("[type=submit]"));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(Tam, { g, children: [
      chon ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(ChonKhoa, { M, g }) : null,
      !chon && cids.length && cids.every(conHan) ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: tx("extNote", v) }) : null,
      gia,
      /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("form", { className: "stack", "data-afiform": "act", onSubmit: gui2, children: [
        soCuaToi() ? null : /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "field" + (M.loiSo ? " er-bad" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("label", { htmlFor: "afi-ph", children: tx("phoneLabel") }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
            "input",
            {
              id: "afi-ph",
              type: "tel",
              inputMode: "tel",
              autoComplete: "tel",
              defaultValue: M.sdt,
              "aria-describedby": "afi-phh",
              onInput: (e) => {
                M.sdt = e.currentTarget.value;
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted afi-help", id: "afi-phh", children: tx("phoneHint", v) })
        ] }),
        M.loiSo ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Loi, { children: M.loiSo }) : null,
        M.hoiMK ? /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "field" + (M.loiMK ? " er-bad" : ""), children: [
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("label", { htmlFor: "afi-pw", children: tx("passLabel") }),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
              "input",
              {
                id: "afi-pw",
                type: "password",
                autoComplete: "current-password",
                defaultValue: M.mk,
                "aria-describedby": "afi-pwh",
                onInput: (e) => {
                  M.mk = e.currentTarget.value;
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted afi-help", id: "afi-pwh", children: tx("passHint") })
          ] }),
          M.loiMK ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Loi, { children: tx("passErr") }) : null
        ] }) : null,
        M.loiMay ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Loi, { children: tx(M.loiMay) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { type: "submit", className: "btn b-r", children: g.pct >= 100 ? chon ? tx("pickBtn") : tx("actBtn", v) : tx("claimBtn", v) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(DoiTaiKhoan, { children: tx("accNote", v) }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(LuuY2, { g })
    ] });
  }
  function CacBuoc({ M, g }) {
    const vao = !khach() && !M.biChan(), nut = 'data-afigo=".afi-pg .b-r"', L = [{ t: tx("stCode"), done: true, go: "" }];
    if (M.buocWeb) L.push({ t: tx(M.buocWeb), done: true, go: "" });
    L.push({ t: tx("stAcc"), done: vao, go: vao ? "" : khach() ? 'data-login="afi" data-login-tab="signup"' : "data-logout" });
    if (g.pick === "one" && (nhieuKhoa(g) || g.got)) L.push({ t: tx("stPick"), done: !phaiChon(g), go: vao ? 'data-afigo=".afi-list input"' : "" });
    if (g.pct < 100) L.push({ t: tx("stPay"), done: false, go: vao ? nut : "" });
    L.push({ t: tx("stGo"), done: false, go: vao && g.pct >= 100 ? nut : "" });
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_html34.Html, { h: F.steps(tx("stMem"), L) });
  }
  var sangNhom = (ma2) => {
    if (F.nhom) F.nhom.try = ma2;
    (0, import_man32.di)(import_app65.A.url.afi() + "/truong-nhom");
  };
  function NhapMa({ M }) {
    const [loi2, datLoi] = (0, import_react39.useState)(""), o2 = (0, import_react39.useRef)(null), mau2 = F.demoDs(), sai = loi2 || (M && M.err === "code" ? tx("errCode") : "");
    import_app65.A.demoGet = import_app65.A.demoGet || {};
    mau2.forEach((d) => {
      import_app65.A.demoGet["afi:" + d.id] = () => maMau(d.id);
    });
    const cu = khach() ? [] : Object.entries(F.mine()).filter(([, m]) => !m.off && !m.paid && m.pct < 100).sort((a, b) => b[1].at - a[1].at).slice(0, 2);
    const gui2 = (e) => {
      e.preventDefault();
      const raw = o2.current.value, c = F.codeOf(raw);
      if (F.isTok(raw)) return sangNhom(raw);
      if (c.length !== 8) return datLoi(tx("signErrLen"));
      datLoi("");
      if (M && c === M.ma) return M.thuLai();
      (0, import_man32.di)(import_app65.A.url.afi(c));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("form", { className: "card one-card stack", "data-afiform": "code", onSubmit: gui2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { className: "one-logo", href: "#/", "aria-label": "The Tutors, về trang chủ", children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("span", { className: "brand-logo flex items-center justify-center w-full rounded-14 bg-transparent [box-shadow:none] px-1.5 py-1 [&_img]:block [&_img]:w-full [&_img]:max-w-45 [&_img]:h-auto", children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("img", { className: "lg-light", src: "assets/logo.png", alt: "The Tutors", width: "160", height: "82" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h1", { children: tx("title") }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: tx("sub") }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "field" + (sai ? " er-bad" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("label", { htmlFor: "afi-code", children: tx("codeLabel") }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
          "input",
          {
            id: "afi-code",
            ref: o2,
            autoComplete: "off",
            autoCapitalize: "characters",
            spellCheck: false,
            maxLength: 22,
            placeholder: tx("codePh"),
            defaultValue: M ? F.show(M.ma) : "",
            "aria-describedby": sai ? "afi-err" : void 0
          }
        ),
        sai ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Loi, { id: "afi-err", children: sai }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { type: "submit", className: "btn b-r", children: tx("codeBtn") }),
      import_app65.A.xemVideo ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_html34.Html, { h: import_app65.A.xemVideo("nhan-voucher-app", "vdNhan") }) : null,
      mau2.length ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_html34.Html, { h: import_app65.A.demoFill(tx("demoMem"), mau2.map((d) => ({ t: d.name, get: "afi:" + d.id, in: "#afi-code" }))) }) : null,
      cu.length ? /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("p", { className: "muted afi-help", children: [
        tx("mineTitle") + " ",
        cu.map(([c], i) => /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("span", { children: [
          i ? ", " : "",
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { href: import_app65.A.url.afi(c), children: F.show(c) })
        ] }, c))
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("p", { className: "muted afi-help", children: [
        tx("isLead") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { href: import_app65.A.url.afi() + "/truong-nhom", children: tx("isLeadBtn") })
      ] }),
      khach() ? null : /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("p", { className: "muted afi-help afi-me", children: [
        tx("accNote", { tk: taiKhoan() }) + " · ",
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { className: "whitespace-nowrap", href: "#/", children: tx("backApp") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(LienHe2, {})
    ] });
  }
  var taiKhoan = () => {
    const p2 = import_app65.A.store.get().profile || {};
    return [p2.fullName || p2.name, p2.phone].filter(Boolean).join(" · ");
  };
  function Than({ M }) {
    const g = M.g, r = M.daMo();
    if (!g) {
      if (M.err === "code") return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(NhapMa, { M });
      if (!M.err) return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Cho, { chu: "Đang mở mã của bạn…" });
      return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_chung66.Be, { mood: "think", s: 80 }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: tx(M.err === "old" ? "errOld" : "errNet") }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { className: "btn b-o", "data-afi": "reload", onClick: M.thuLai, children: "Thử lại" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(LienHe2, {})
      ] });
    }
    if (M.dangLam && M.tuLam) return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Cho, { chu: phaiChon(g) ? "Đang nhận voucher…" : "Đang mở khóa học của bạn…" });
    if (r && !khach() && r.paid && g.st === "exp") return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(DaMo, { M, g });
    if (g.st === "off" || g.st === "exp")
      return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Hop, { mood: "think", ten: g.st === "off" ? "Mã đã thu hồi" : "Mã đã hết hạn", phu: tx(g.st === "off" ? "errOff" : "errExp", chuTrongMau(g)), children: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(NutMa, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(LienHe2, {})
      ] });
    if (r && !khach() && (r.paid || g.pct >= 100)) return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(DaMo, { M, g });
    if (!r || khach()) {
      if (g.held && !g.ve && khach())
        return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Hop, { mood: "hi", ten: tx("heldTitle"), phu: tx("heldNote", chuTrongMau(g)), children: /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "row afi-btns", children: [
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { className: "btn b-r", "data-login": "afi", "data-login-tab": "login", children: tx("heldBtn") }),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { className: "btn b-o", "data-login": "afi", "data-login-tab": "signup", children: tx("guestBtn") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(LienHe2, {})
        ] });
      if (g.tail && !g.ve && !g.mine && (khach() || soKhac(g)))
        return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Hop, { mood: "think", ten: tx("usedTitle"), phu: tx(khach() ? "usedNote" : "usedNoteIn", chuTrongMau(g)), children: /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "row afi-btns", children: [
            khach() ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { className: "btn b-r", "data-login": "afi", "data-login-tab": "signup", children: tx("usedBtn") }) : /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("button", { type: "button", className: "btn b-r", "data-logout": "", children: tx("swapAcc") }),
            /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(NutMa, {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(LienHe2, {})
        ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(import_jsx_runtime56.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(CacBuoc, { M, g }),
      r && !khach() ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(ConThanhToan, { M, g }) : /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(NhanVoucher, { M, g })
    ] });
  }
  var toiViec = (cho) => {
    const o2 = document.querySelector(cho);
    if (!o2) return;
    o2.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    if (/^(INPUT|BUTTON|A)$/.test(o2.tagName)) o2.focus({ preventScroll: true });
  };
  function TrangTaiTro({ M }) {
    (0, import_man32.useDuLieu)();
    return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
      "div",
      {
        className: "afi-pg stack",
        onClick: (e) => {
          const b = e.target.closest("[data-afigo]");
          if (b) toiViec(b.dataset.afigo);
        },
        onKeyDown: (e) => {
          const b = e.target;
          if (e.key !== "Enter" && e.key !== " " || !b.classList.contains("afi-sb")) return;
          e.preventDefault();
          b.click();
        },
        children: M ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Than, { M }) : /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(NhapMa, {})
      }
    );
  }
  var trang = (than) => ({ title: tx("title"), bare: true, edit: () => "#/tai-tro-chu", than });
  var tat = () => trang(
    /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "card empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_chung66.Be, { mood: "think", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("h2", { children: tx("offTitle") }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("p", { className: "muted", children: tx("offSub") }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("a", { className: "btn b-r", href: "#/", children: "Về trang chủ" })
    ] })
  );
  (0, import_man32.dangKy)("afi", (raw, ve3) => {
    if (F.cfg().on === false) return tat();
    if (F.isTok(raw || "")) {
      if (F.nhom) F.nhom.try = raw;
      setTimeout(() => import_app65.A.loc.replace(import_app65.A.url.afi() + "/truong-nhom"), 0);
      return trang(/* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Cho, { chu: "Đang mở trang trưởng nhóm…" }));
    }
    const ma2 = F.codeOf(raw || "");
    if (!ma2) return trang(/* @__PURE__ */ (0, import_jsx_runtime56.jsx)(TrangTaiTro, {}));
    if (ve3) F.ves[ma2] = ve3;
    else F.go(ma2);
    const M = voucher(ma2);
    M.hoi();
    return trang(/* @__PURE__ */ (0, import_jsx_runtime56.jsx)(TrangTaiTro, { M }, ma2));
  });
})();
