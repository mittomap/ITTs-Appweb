/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Màn viết bằng React mở ngay sau khi đăng nhập, mã nguồn: next/man/index.ts · dấu 867558375c807024 */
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
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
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

  // nen:react-dom/client
  var require_client = __commonJS({
    "nen:react-dom/client"(exports, module) {
      module.exports = window.ITTS_REACT["react-dom/client"];
    }
  });

  // nen:react-dom
  var require_react_dom = __commonJS({
    "nen:react-dom"(exports, module) {
      module.exports = window.ITTS_REACT["react-dom"];
    }
  });

  // nen:react
  var require_react = __commonJS({
    "nen:react"(exports, module) {
      module.exports = window.ITTS_REACT["react"];
    }
  });

  // nen:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "nen:react/jsx-runtime"(exports, module) {
      module.exports = window.ITTS_REACT["react/jsx-runtime"];
    }
  });

  // man/nen/Khung.tsx
  var import_client2 = __toESM(require_client());
  var import_react_dom2 = __toESM(require_react_dom());

  // man/nen/app.ts
  var app_exports = {};
  __export(app_exports, {
    A: () => A,
    chu: () => chu,
    chuMua: () => chuMua,
    mmss: () => mmss
  });
  var A = window.App;
  var chu = (k, d) => String(A.uiRaw(k) || d);
  var chuMua = (mua) => A.muaOn() ? mua : A.uiTx("tvBtn");
  var mmss = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

  // man/nen/chung.tsx
  var chung_exports = {};
  __export(chung_exports, {
    AnhKho: () => AnhKho,
    Be: () => Be,
    CauBe: () => CauBe,
    CongTacDoc: () => CongTacDoc,
    CuoiBai: () => CuoiBai,
    DauTrang: () => DauTrang,
    IcMua: () => IcMua,
    Icon: () => Icon,
    KetQuaCau: () => KetQuaCau,
    KhungModule: () => KhungModule,
    LocDoKho: () => LocDoKho,
    LoiBe: () => LoiBe,
    MoDau: () => MoDau,
    NhanKhoa: () => NhanKhoa,
    TenBe: () => TenBe,
    TocDoDoc: () => TocDoDoc,
    kieu: () => kieu2,
    linkKhoa: () => linkKhoa
  });
  var import_react3 = __toESM(require_react());

  // man/nen/html.tsx
  var html_exports = {};
  __export(html_exports, {
    Html: () => Html
  });
  var import_react = __toESM(require_react());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var TEN = {
    class: "className",
    for: "htmlFor",
    tabindex: "tabIndex",
    readonly: "readOnly",
    maxlength: "maxLength",
    autocomplete: "autoComplete",
    colspan: "colSpan",
    rowspan: "rowSpan",
    autofocus: "autoFocus",
    novalidate: "noValidate",
    autoplay: "autoPlay",
    playsinline: "playsInline"
  };
  var CO = /^(disabled|hidden|checked|selected|readonly|open|inert|required|multiple|autofocus|novalidate|controls|muted|loop|autoplay|playsinline)$/;
  var kieu = (s) => Object.fromEntries(
    s.split(";").map((x) => x.trim()).filter(Boolean).map((x) => {
      const i = x.indexOf(":"), k = x.slice(0, i).trim();
      return [k.startsWith("--") ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()), x.slice(i + 1).trim()];
    })
  );
  var anhHong = (e) => {
    const i = e.currentTarget;
    i.style.display = "none";
    if (i.parentElement) i.parentElement.classList.remove("has-img");
  };
  var doi = (n, i) => {
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return null;
    const e = n, p = { key: i };
    for (const a of e.attributes) {
      if (a.name === "style") p.style = kieu(a.value);
      else if (a.name === "onerror") p.onError = anhHong;
      else
        p[TEN[a.name] || (/^(aria|data)-/.test(a.name) ? a.name : a.name.replace(/-(\w)/g, (_, c) => c.toUpperCase()))] = CO.test(a.name) ? true : a.value;
    }
    if (e.nodeName === "INPUT") {
      for (const [k, d] of [
        ["value", "defaultValue"],
        ["checked", "defaultChecked"]
      ])
        if (k in p && !(k === "value" && /^(checkbox|radio|button)$/.test(String(p.type)))) {
          p[d] = p[k];
          delete p[k];
        }
    }
    if (e.nodeName === "TEXTAREA") {
      p.defaultValue = e.textContent || "";
      p.key = i + ":" + p.defaultValue;
      return (0, import_react.createElement)("textarea", p);
    }
    const con2 = [...e.childNodes].map(doi);
    return (0, import_react.createElement)(
      e.namespaceURI === "http://www.w3.org/2000/svg" ? e.nodeName : e.nodeName.toLowerCase(),
      p,
      ...con2.length === 1 && typeof con2[0] === "string" ? con2 : con2.length ? [con2] : []
    );
  };
  var NHO = /* @__PURE__ */ new Map();
  var doc = (h) => {
    let r = NHO.get(h);
    if (r) return r;
    const t8 = document.createElement("template");
    t8.innerHTML = h;
    r = [...t8.content.childNodes].map(doi);
    if (NHO.size > 300) NHO.clear();
    NHO.set(h, r);
    return r;
  };
  var Html = (0, import_react.memo)(function Html2({ h }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: h ? doc(h) : null });
  });

  // man/nen/man.tsx
  var man_exports = {};
  __export(man_exports, {
    dangKy: () => dangKy,
    di: () => di,
    tinhNgayHoc: () => tinhNgayHoc,
    useChan: () => useChan,
    useDuLieu: () => useDuLieu,
    useGiuCho: () => useGiuCho,
    useNghe: () => useNghe,
    veLai: () => veLai
  });
  var import_react2 = __toESM(require_react());
  var import_client = __toESM(require_client());
  var import_react_dom = __toESM(require_react_dom());
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var vung = () => document.getElementById("full") || document.getElementById("view");
  var chan = null;
  function dangKy(ten, mo) {
    A.views[ten] = (...x) => {
      const m = mo(...x);
      if (!m) return A.views.notFound();
      if (typeof m === "function") return m();
      let goc2 = null, lan2 = 0;
      const ve = () => {
        const g = goc2;
        if (g)
          (0, import_react_dom.flushSync)(
            () => g.render(
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Tuoi, { lan: ++lan2, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChanLoi, { children: m.than }) })
            )
          );
      };
      const man = {
        title: m.title,
        crumb: m.crumb,
        edit: m.edit,
        ...m.path ? { path: m.path } : {},
        ...m.full ? { full: true } : {},
        ...m.bare ? { bare: true } : {},
        ...m.none ? { none: true } : {},
        guard: () => chan,
        re: ve,
        mount(o) {
          chan = null;
          goc2 = (0, import_client.createRoot)(o || vung());
          ve();
          window.addEventListener("buddy:change", ve);
        },
        unmount() {
          window.removeEventListener("buddy:change", ve);
          if (goc2) goc2.unmount();
          goc2 = null;
          chan = null;
        }
      };
      return man;
    };
  }
  var LanVe = (0, import_react2.createContext)(0);
  function Tuoi({ lan: lan2, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LanVe.Provider, { value: lan2, children });
  }
  var ChanLoi = class extends import_react2.Component {
    constructor() {
      super(...arguments);
      __publicField(this, "state", { hong: false });
    }
    static getDerivedStateFromError() {
      return { hong: true };
    }
    componentDidCatch(e) {
      chan = null;
      setTimeout(() => {
        throw e;
      }, 0);
    }
    /* ném lại để bộ kiểm và chỗ thu lỗi của trang thấy */
    render() {
      return this.state.hong ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "card pad empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "muted", children: A.uiTx("manLoi") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { className: "btn b-r", onClick: () => A.reroute(), children: A.uiTx("lessonLoadRetry") })
      ] }) : this.props.children;
    }
  };
  function useDuLieu() {
    (0, import_react2.useContext)(LanVe);
    return (0, import_react2.useReducer)((n) => n + 1, 0)[1];
  }
  function useChan(cau) {
    (0, import_react2.useLayoutEffect)(() => {
      chan = cau;
      return () => {
        chan = null;
      };
    }, [cau]);
  }
  function useNghe(loai, fn) {
    const nay = (0, import_react2.useRef)(fn);
    (0, import_react2.useLayoutEffect)(() => {
      nay.current = fn;
    });
    (0, import_react2.useLayoutEffect)(() => {
      const v = vung(), nghe = (e) => nay.current(e);
      v.addEventListener(loai, nghe);
      return () => v.removeEventListener(loai, nghe);
    }, [loai]);
  }
  function useGiuCho() {
    return (0, import_react2.useCallback)((nut, doi2) => A.giuCho(nut, () => (0, import_react_dom.flushSync)(doi2)), []);
  }
  var veLai = (nut) => A.giuCho(nut, () => A.rerenderView());
  var di = (khoa) => {
    if (A.loc.hash !== khoa) A.loc.hash = khoa;
  };
  var tinhNgayHoc = () => {
    A.store.markDay();
    setTimeout(() => A.veKhung(), 0);
  };

  // man/nen/chung.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var Icon = ({ ve, s }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Html, { h: A.icon[ve](s) });
  function Be({ mood, s }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Html, { h: A.cam(mood, s) });
  }
  var kieu2 = (o) => o;
  function DauTrang({
    mood = "happy",
    dau,
    tren,
    ten,
    phu,
    ben,
    cls,
    tour
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "card ph" + (cls ? " " + cls : ""), "data-tour-at": tour, children: [
      dau !== void 0 ? dau : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Be, { mood, s: 52 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ph-tx", children: [
        tren ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "eyebrow", children: tren }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "ph-t", children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "ph-sub", children: phu }) : null
      ] }),
      ben ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "ph-aside", children: ben }) : null
    ] });
  }
  function MoDau({
    mood = "happy",
    tren,
    ten,
    phu,
    giua,
    nut,
    hinh,
    noi,
    rong,
    cls,
    tour,
    tourBe
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "hz" + (cls ? " " + cls : ""), "data-tour-at": tour, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "hz-tx pr-0 pl-9 py-8 flex flex-col justify-center items-start gap-3 min-w-0 max-640:px-4.5 max-640:py-5 max-640:gap-2.5", children: [
        tren ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "hz-k flex flex-wrap items-center gap-y-2 gap-x-2.5 font-bold text-15 text-acI max-640:pr-22 max-640:text-14", children: typeof tren === "string" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tren }) : tren }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "hz-t [&_small]:[font-size:.62em] [&_small]:font-bold [&_small]:text-ink2", children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "hz-s m-0 text-16 text-ink2 max-w-[100ch]", children: phu }) : null,
        giua,
        nut ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "hz-a flex flex-wrap items-center gap-3 mt-1.5 max-640:w-full max-640:gap-2", children: nut }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "hz-be", "data-tour-at": tourBe, children: [
        noi ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "hz-say relative self-center max-w-52.5 -mr-2.5 ml-0 mt-0 mb-15 px-4 py-3 rounded-18 [border-bottom-right-radius:4px] bg-card text-15 leading-[1.45] max-1100:hidden", children: noi }) : null,
        hinh || /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Be, { mood, s: 180 })
      ] }),
      rong
    ] });
  }
  var TenBe = () => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { "data-bname": "", style: kieu2({ "--bc": A.buddyInfo().color }), children: A.bName() });
  var CauBe = ({ kieu: k, hat = 0, n }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { "data-line": k, "data-seed": hat, "data-n": n, children: A.lineText(k, hat, n) });
  function LoiBe({ kieu: k, hat = 0 }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(TenBe, {}),
      ": ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CauBe, { kieu: k, hat })
    ] });
  }
  function KetQuaCau({ dung, hat, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `fb ${dung ? "ok" : "no"} fbs`, role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "fbs-res", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: dung ? "check" : "x", s: 18 }),
        " ",
        children
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "fbs-say flex gap-2.5 items-center [&_p]:m-0 [&_p]:leading-[1.45] [&_p]:font-medium", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Be, { mood: dung ? "ok" : "sad", s: 32 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoiBe, { kieu: dung ? "ok" : "tease", hat }) })
      ] })
    ] });
  }
  function TocDoDoc({ cls }) {
    return A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Html, { h: A.tts.speedBtn(cls) }) : null;
  }
  function LocDoKho({ ds, muc, dang, doi: doi2 }) {
    const dem = { all: ds.length };
    ds.forEach((x) => {
      const k = A.diff(muc(x)).key;
      dem[k] = (dem[k] || 0) + 1;
    });
    const L5 = [["all", "Tất cả"]].concat(A.DIFFS.filter((d) => dem[d[0]]));
    return L5.length > 2 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "filters m-0", role: "group", "aria-label": "Độ khó", children: L5.map(([k, t8]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { "data-diff": k, "aria-pressed": dang === k, onClick: (e) => doi2(k, e.currentTarget), children: [
      t8 + " ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: dem[k] })
    ] }, k)) }) : null;
  }
  function AnhKho({ u, w, cls, alt = "" }) {
    if (!u) return null;
    if (!/[/.]/.test(u)) return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "anh-chu" + (cls ? " " + cls : ""), children: u });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "img",
      {
        className: cls,
        src: A.anhNho(u, w),
        alt,
        loading: "lazy",
        decoding: "async",
        onError: (e) => {
          const o = e.currentTarget;
          if (o.src !== u && !o.dataset.goc) {
            o.dataset.goc = "1";
            o.src = u;
          } else o.style.visibility = "hidden";
        }
      },
      u
    );
  }
  var IcMua = ({ s, hoi = true }) => A.muaOn() ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "cart", s }) : hoi ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "chat", s }) : null;
  var NhanKhoa = () => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tag t-gray mod-lock inline-flex items-center gap-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 12 }),
    A.muaOn() ? " Mua để mở" : " Chưa mở"
  ] });
  var linkKhoa = () => A.url.goal ? A.url.goal(A.startExam()) : "#/khoa-hoc";
  function KhungModule({ id, thu, moi }) {
    useDuLieu();
    if (!A.modOwned(id)) {
      const mua = A.modCanBuy();
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mod-trial flex items-center gap-2.5 flex-wrap px-3.5 py-3 rounded-14 bg-ambT border border-[color-mix(in_srgb,var(--amb)_30%,transparent)] text-14 text-ink", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
          "Bạn đang dùng thử ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: thu }),
          ` ${moi}` + (mua ? "" : " " + chu("modTrialWith", "Module chỉ dùng được khi bạn có khóa học còn hạn."))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "btn btn-sm b-o text-redI border-[color-mix(in_srgb,var(--red)_30%,transparent)]", "data-buymod": id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(IcMua, { s: 16 }),
          " " + (mua ? chuMua("Mua module") : chu("modBuyWith", "Mua kèm khóa"))
        ] })
      ] });
    }
    if (A.appActive()) return null;
    if (!A.account().items.length)
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mod-trial flex items-center gap-2.5 flex-wrap px-3.5 py-3 rounded-14 bg-ambT border border-[color-mix(in_srgb,var(--amb)_30%,transparent)] text-14 text-ink exp", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: chu("modNoCourse", "Module này là của bạn. Bạn cần có một khóa còn hạn để mở hết bài, hiện bạn làm được các bài dùng thử.") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("a", { className: "btn btn-sm b-r", href: linkKhoa(), children: chu("heroPickBtn", "Chọn lộ trình") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mod-trial flex items-center gap-2.5 flex-wrap px-3.5 py-3 rounded-14 bg-ambT border border-[color-mix(in_srgb,var(--amb)_30%,transparent)] text-14 text-ink exp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 16 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        "Module này vẫn là của bạn, nhưng tất cả khóa học đã hết hạn (khóa cuối hết hạn ngày ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: A.fmtDate(A.account().end) }),
        "), nên hiện bạn chỉ mở được bài dùng thử. Bạn gia hạn một khóa bất kỳ là dùng lại được, không cần mua lại module."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "btn btn-sm b-r", "data-renew": "", children: "Gia hạn khóa học" })
    ] });
  }
  function CuoiBai({ dung, moc, ten, giua, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "card pad flex flex-col items-center gap-3 text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Be, { mood: moc[0], s: 96 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bd-tease italic text-14 opacity-85 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoiBe, { kieu: moc[1], hat: dung }) }),
      giua,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "chips", children })
    ] });
  }
  function CongTacDoc({ xong }) {
    const [, ve] = (0, import_react3.useReducer)((n) => n + 1, 0);
    if (!A.docChon.chung()) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        className: "switch sw-doc",
        role: "switch",
        "data-docchon": "",
        "aria-checked": A.docChon.bat(),
        onClick: () => {
          A.docChon.doi();
          ve();
          if (xong) xong();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "sw-l", children: chu("docChonL", "Đọc khi chọn") }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "sw", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", {}) })
        ]
      }
    );
  }

  // man/nen/Khung.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var TEN_LOGO = "The Tutors – You deserve better";
  var Logo = () => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "brand", href: "#/", "aria-label": TEN_LOGO + ", về trang chủ", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "brand-logo flex items-center justify-center w-full rounded-14 bg-transparent [box-shadow:none] px-1.5 py-1 [&_img]:block [&_img]:w-full [&_img]:max-w-45 [&_img]:h-auto", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { className: "lg-light", src: A.LOGO, alt: TEN_LOGO, width: "160", height: "82" }) }) });
  var SoBai = ({ n }) => n ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { className: "nav-n", title: A.uiTx("hwBadge", { n }), children: n }) : null;
  function Nhanh({ x }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "nav-cay", "data-nhanh": x.ma, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          type: "button",
          className: "nav-a nav-cha" + (x.trong ? " trong" : ""),
          "data-navkho": x.ma,
          "data-tour-at": x.tour,
          "aria-expanded": x.mo,
          "aria-controls": x.mo ? "nav-con-" + x.ma : void 0,
          "aria-current": x.on ? "true" : "false",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: x.icon, s: 20 }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: x.ten }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SoBai, { n: x.so }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { className: "chev", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "down", s: 16 }) })
          ]
        }
      ),
      x.mo ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "nav-con", id: "nav-con-" + x.ma, role: "group", "aria-label": x.ten, children: x.con.map((c) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "nav-a nav-kho", href: c.href, "aria-label": c.ngan, "aria-current": c.on ? "page" : "false", "data-navtam": c.tam || void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: c.ten }),
        c.tam ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "lock", s: 14 }) : null
      ] }, c.href)) }) : null
    ] });
  }
  function Menu({ L: L5, lop }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: L5.map(
      (x) => x.con ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Nhanh, { x }, x.ten) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: lop + (x.lop ? " " + x.lop : ""), href: x.href, "data-tour-at": x.tour, "aria-label": x.ten, "aria-current": x.on ? "page" : "false", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: x.icon, s: lop === "nav-a" ? 20 : 22 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: lop === "nav-a" ? x.ten : x.ngan }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(SoBai, { n: x.so })
      ] }, x.ten + (x.lop || ""))
    ) });
  }
  function TheHoc() {
    var _a;
    const khach3 = !!((_a = A.auth) == null ? void 0 : _a.guest), h = A.loc.hash, dau = /^(#\/?)?$/.test(h);
    if (!khach3 && /^#\/?(khoa-hoc|tien-do)?\/?$/.test(h)) return null;
    if (!A.myCourse() && /^#\/?(chon-lo-trinh|tu-van|gio-hang|thanh-toan)/.test(h)) return null;
    const H = A.heroCta();
    if (!H || H.pick) return null;
    const di2 = (chu2) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "sc-go", children: [
      chu2 + " ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "next", s: 16 })
    ] });
    if (!H.c)
      return H.none && !(khach3 && dau) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "side-course mt-auto border border-line rounded-14 p-3.5 flex flex-col gap-2 no-underline text-ink bg-card hover:border-line2 max-1023:hidden [&_small]:text-12 [&_small]:text-mute [&_b]:text-15", href: H.href, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chu("sideDoneS", "Đã học thử xong") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: chu("sideDoneB", "Chọn khóa để học tiếp") }),
        di2(H.btn || "")
      ] }) : null;
    if (khach3 && (!A.examList().includes(A.guestExam()) || dau)) return null;
    const s = H.s;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "side-course mt-auto border border-line rounded-14 p-3.5 flex flex-col gap-2 no-underline text-ink bg-card hover:border-line2 max-1023:hidden [&_small]:text-12 [&_small]:text-mute [&_b]:text-15", href: H.href, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: H.small }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: A.courseName(H.c) + (s ? ` · Bài ${s.no}` : "") }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "sc-t", children: s ? `${chu("sideTopic", "Chủ đề")}: ${s.title}` : H.side || "" }),
      s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { style: { width: H.pct + "%" } }) }) : null,
      di2(s ? H.started ? "Học tiếp" : "Bắt đầu" : H.btn)
    ] });
  }
  function ThanhDungThu({ hash }) {
    const L5 = A.tryStops(), nay = L5.find((x) => x.re.test(hash));
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "try-bar bg-[color-mix(in_srgb,var(--bac,#C2410C)_10%,var(--card))] px-[clamp(12px,2vw,24px)] py-2 flex flex-col gap-1.5 text-14 max-759:px-3 max-759:py-2 max-759:gap-1.5", role: "region", "aria-label": chu("tryBarT", "Bạn đang dùng thử"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-2.5 flex-wrap [&_p]:m-0 [&_p]:flex-[1_1_260px] [&_p]:leading-[1.4] max-759:[&_p]:flex-[1_1_auto]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "w-2 h-2 rounded-[50%] bg-[color:var(--bac,#C2410C)] flex-none", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: chu("tryBarT", "Bạn đang dùng thử") }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "try-s", children: chu("tryBarS", "với dữ liệu của một học viên mẫu. Phần bạn làm ở đây không được lưu.") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "btn btn-sm b-o max-759:hidden", "data-login": "save", "data-login-tab": "signup", children: chu("trySignup", "Tạo tài khoản") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", className: "btn btn-sm b-link max-759:hidden", "data-tryend": "", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "x", s: 14 }),
          " " + chu("tryExit", "Thoát dùng thử")
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "try-r2 flex items-center gap-1.5 flex-wrap max-759:flex-nowrap max-759:overflow-x-auto max-759:[scrollbar-width:none]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-ink2 text-13 max-759:hidden", children: chu("tryStops", "Nên xem:") }),
        L5.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "try-c" + (x === nay ? " on" : ""), href: x.href, "aria-current": x === nay ? "page" : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { children: i + 1 }),
          x.ten
        ] }, x.href)),
        nay ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-ink2 text-13 max-759:hidden", children: nay.loi }) : null
      ] })
    ] });
  }
  function NutGio() {
    if (!A.muaOn()) return null;
    const n = A.cart.count();
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "chip-stat chip-cart relative no-underline text-ink max-820:px-2.5 max-820:py-0", "data-tour-at": "cart", href: A.url.cart(), title: "Giỏ hàng", "aria-label": "Giỏ hàng" + (n ? `, ${n} khóa` : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "cart", s: 18 }),
      n ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { className: "not-italic absolute -top-1 -right-1 min-w-5 h-5 px-1.25 py-0 rounded-full bg-red text-white text-12 font-bold grid place-items-center border-2 border-card", children: n }) : null
    ] });
  }
  var NutQuanTri = () => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Html, { h: A.adminToggle ? A.adminToggle() : "" });
  function CumNut() {
    var _a;
    const chung = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(NutGio, {}),
      A.tourBtn ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Html, { h: A.tourBtn() }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(NutQuanTri, {})
    ] });
    return ((_a = A.auth) == null ? void 0 : _a.guest) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      chung,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", className: "chip-stat chip-btn chip-login cursor-pointer text-ink [&_span]:whitespace-nowrap", "data-login": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "user", s: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: chu("loginTitle", "Đăng nhập") })
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          type: "button",
          className: "chip-stat chip-btn chip-streak text-[#C2410C]",
          "data-streak": "",
          "data-tour-at": "stats",
          title: "Xem lịch chuỗi ngày học",
          "aria-haspopup": "dialog",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "flame" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "vh", children: "Chuỗi ngày học, xem lịch" }),
            A.store.streak()
          ]
        }
      ),
      chung,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "chip-stat", href: "#/ho-so", "data-tour-at": "profile", style: { textDecoration: "none", color: "var(--ink)" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "user", s: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "vh", children: "Hồ sơ" })
      ] })
    ] });
  }
  function ThanhTren({ v, L: L5, gon: gon2 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("header", { className: "topbar [&_h1]:text-20 max-759:[&_h1]:hidden" + (v.crumb ? " has-crumb" : "") + (L5 ? " g-top" : "") + (gon2 ? " b-top" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Logo, {}),
      L5 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("nav", { className: "g-tnav flex gap-1 mr-auto ml-[clamp(8px,2vw,28px)] max-759:hidden", "aria-label": "Điều hướng khách", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Menu, { L: L5, lop: "g-tn" }) }) : null,
      v.crumb ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "crumb flex items-center gap-3 min-w-0 [&_h1]:whitespace-nowrap [&_h1]:overflow-hidden [&_h1]:text-ellipsis", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "ib", href: v.crumb[0], "aria-label": "Quay lại " + v.crumb[1], children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "back" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("nav", { "aria-label": "Đường dẫn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: v.crumb[0], children: v.crumb[1] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-hidden": "true", children: "›" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { children: v.title })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { children: v.title }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "stats", children: gon2 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(NutQuanTri, {}) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CumNut, {}) })
    ] });
  }
  function Khung({ v, hash, lan: lan2 }) {
    var _a, _b;
    const M = A.menuCua(hash), khach3 = !!((_a = A.auth) == null ? void 0 : _a.guest), gon2 = !!v.bare;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "shell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("aside", { className: "side", "aria-label": "Điều hướng chính", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Logo, {}),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("nav", { className: "stack", style: { gap: 4 }, "data-tour-at": "nav", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Menu, { L: M.trai, lop: "nav-a" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TheHoc, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "page", children: [
        ((_b = A.auth) == null ? void 0 : _b.trial) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ThanhDungThu, { hash }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ThanhTren, { v, L: khach3 && !gon2 ? M.duoi : null, gon: gon2 }),
        v.cho ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("main", { className: "content", id: "view", dangerouslySetInnerHTML: { __html: v.html() } }, lan2) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("main", { className: "content", id: "view", "data-re": "" }, lan2)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("nav", { className: "tabbar hidden max-759:flex max-759:fixed max-759:left-0 max-759:right-0 max-759:bottom-0 max-759:z-10 max-759:bg-card max-759:[border-top:1px_solid_var(--line)] max-759:px-1.5 max-759:pt-1.5 max-759:pb-[calc(6px_+_env(safe-area-inset-bottom))] [&_a]:relative max-759:[&_a]:min-w-0 max-759:[&_a]:leading-[1.2] max-759:[&_a]:text-center max-759:[&_a]:text-[10.5px]", "data-tour-at": "nav", "aria-label": "Điều hướng chính", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Menu, { L: M.duoi, lop: "tab" }),
        khach3 ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { type: "button", className: "tab", "data-hub": "more", "data-tour-at": "more", "aria-haspopup": "dialog", "aria-current": M.them ? "page" : "false", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "more", s: 22 }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: A.uiTx("hbMore") })
        ] })
      ] })
    ] });
  }
  var goc = null;
  var lan = 0;
  A.khung = (o, v, hash, moi) => {
    if (!goc) {
      o.textContent = "";
      goc = (0, import_client2.createRoot)(o);
    }
    if (moi) lan++;
    const g = goc;
    (0, import_react_dom2.flushSync)(() => g.render(v.full ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { id: "full", "data-re": "" }, lan) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Khung, { v, hash, lan })));
  };

  // man/nen/TheChan.tsx
  var TheChan_exports = {};
  __export(TheChan_exports, {
    TheDangNhap: () => TheDangNhap
  });
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  function TheDangNhap({ ly }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "card pad empty lg-wall flex flex-col items-center text-center gap-2.5 max-w-[560px] mx-auto my-6 [&_h2]:m-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Be, { mood: "hi", s: 96 }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("h2", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "lock", s: 20 }),
        " " + chu("guestWallTitle", "Đăng nhập để dùng phần này")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: chu("loginWhy_" + ly, "") || chu("guestWallText", "Phần này cần tài khoản để lưu tiến độ của bạn. Bạn tạo tài khoản miễn phí, phần đã học thử vẫn được giữ lại.") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn b-r", "data-login": ly, "data-login-tab": "signup", children: chu("signupBtn", "Tạo tài khoản") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn b-o", "data-login": ly, children: chu("loginBtn", "Đăng nhập") })
      ] })
    ] });
  }
  dangKy("loginWall", (ten, ly) => ({ title: ten, than: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TheDangNhap, { ly }) }));
  function DeKhoa({ ky, dang, ve }) {
    const t8 = (k, d) => chu(k, d).replace(/\{ky\}/g, ky), het = A.examExp(ky), thu = A.tryCount(ky);
    if (A.deTam(ky))
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "card empty les-lock", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Be, { mood: "think", s: 88 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { children: A.uiTx("deTamT", { ky }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: A.uiTx("deTamS", { ky }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "btn b-o", href: ve, children: t8("testLockBack", "Về danh sách đề") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "card empty les-lock", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Be, { mood: "think", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { children: het ? t8("testLockExpT", "Khóa {ky} của bạn đã hết hạn") : dang ? t8("testLockQ", "Dạng câu này nằm trong các đề của khóa {ky}") : t8("testLockT", "Đề này mở khi bạn có khóa {ky} còn hạn") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: het ? t8("testLockExpX", "Bài đã làm vẫn được giữ. Bạn gia hạn khóa để làm tiếp nhé.") : thu.p || thu.m ? t8("testLockX", "Bạn đang dùng thử vài đề {ky}. Các đề còn lại nằm trong khóa học.") : t8("testNoTry", "Khi có khóa {ky} còn hạn, bạn làm được các đề {ky}.") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "btn b-r", "data-testbuy": ky, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IcMua, { s: 18, hoi: false }),
          " " + (het ? t8("testLockExpB", "Gia hạn khóa") : t8("testLockB", "Xem khóa {ky}"))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "btn b-o", href: ve, children: t8("testLockBack", "Về danh sách đề") })
      ] })
    ] });
  }
  dangKy("testWall", (ten, loai, id, dang) => {
    const ky = A.testExam(loai, id), ve = loai === "m" ? A.url.khoThi(ky) : A.url.kho(ky);
    return { title: ten, crumb: [ve, ten], than: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DeKhoa, { ky, dang: !!dang, ve }) };
  });

  // man/lo-trinh/LoTrinh.tsx
  var import_react4 = __toESM(require_react());

  // man/lo-trinh/manh.tsx
  var manh_exports = {};
  __export(manh_exports, {
    HangViec: () => HangViec,
    HoiKetQuaThi: () => HoiKetQuaThi,
    LoViec: () => LoViec,
    NhaTienTri: () => NhaTienTri,
    TheLoTrinh: () => TheLoTrinh
  });
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  var L = A.loTrinh;
  var oLoTrinh = () => /lo-trinh/.test(A.loc.hash);
  function HangViec({ T }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "pl-list [list-style:none] mx-0 mt-3 mb-0 p-0 flex flex-col gap-2", children: T.map((t8) => {
      const ok = L.xong(t8);
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { className: "pl-t" + (ok ? " ok" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "pl-ic w-8 h-8 rounded-10 grid place-items-center bg-card text-mute flex-none border border-line", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: ok ? "check" : A.icon[t8.ic] ? t8.ic : "book", s: 16 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "pl-tt flex-1 flex flex-col gap-0.5 max-640:flex-[1_1_160px] [&_b]:text-15 [&_b]:font-semibold [&_small]:text-[12.5px] [&_small]:text-mute", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: t8.title }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: L.gio(t8.mins) + (t8.note ? " · " + t8.note : "") })
        ] }),
        t8.manual ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "button",
          {
            className: "btn btn-sm b-o pl-tick",
            "data-ptick": t8.key,
            "aria-pressed": ok,
            onClick: (e) => {
              L.danhDau(t8.key);
              veLai(e.currentTarget);
            },
            children: ok ? "Đã xong" : "Đánh dấu xong"
          }
        ) : null,
        ok ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn btn-sm b-r", href: t8.href, children: "Làm" })
      ] }, t8.key);
    }) });
  }
  function LoViec() {
    const x = L.lo();
    return x ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "bulb", s: 14 }),
      " " + (x.nghi >= 3 ? A.uiTx("plGap", { n: x.nghi }) : `Hôm trước còn ${x.viec} việc chưa xong, app đã dời sang các ngày tới.`)
    ] }) : null;
  }
  var MOOD = ["sad", "think", "ok", "win"];
  function NhaTienTri() {
    useDuLieu();
    const o = L.tienTri();
    if (!o) return null;
    if (o.wait || o.tre)
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "po-wait col-span-full flex items-center gap-3 [border-top:1px_solid_var(--line)] pt-3.5 max-640:flex-wrap [&_p]:flex-1 [&_p]:m-0 [&_p]:text-15", "data-tour-at": "odds", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "think", s: 44 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: o.wait ? A.uiTx("oddsNeed", { n: o.wait, dich: o.tg }) : A.uiTx("oddsLate", { n: o.tre }) }),
        o.wait ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn btn-sm b-o", href: "#/luyen-tap", children: A.uiTx("hzPrac") }) : oLoTrinh() ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn btn-sm b-o", href: "#/lo-trinh", children: A.uiTx("oddsLateGo") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "pl-odds col-span-full grid grid-cols-[104px_minmax(0,1fr)] gap-5.5 [align-items:start] [border-top:1px_solid_var(--line)] pt-4.5 max-640:grid-cols-[1fr] max-640:gap-3", "data-tour-at": "odds", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: `pl-count flex flex-col items-center justify-center w-26 h-26 rounded-[50%] bg-acT text-acI no-underline text-center flex-none pl-pct lv${o.lv}`, role: "img", "aria-label": `Khả năng đạt ${o.tg} khoảng ${o.pct}%`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: o.pct + "%" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("small", { children: [
          "khả năng ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("br", {}),
          "đạt " + o.tg
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "po-body flex flex-col gap-1.5 items-start min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "eyebrow", children: [
          "Nhà tiên tri ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(TenBe, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "bd-say", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: MOOD[o.lv], s: 40 }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(CauBe, { kieu: "odds" + o.lv, hat: Math.floor(Date.now() / 864e5), n: o.pct }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted text-13", children: (o.soBo ? A.uiTx("oddsSoBo") + " " : "") + A.uiTx("oddsEst") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("details", { className: "text-14 w-full [&_summary]:cursor-pointer [&_summary]:text-mute [&_summary]:font-semibold", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("summary", { children: "Dựa vào gì?" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ul", { className: "po-f [list-style:none] mx-0 mt-2.5 mb-0 p-0 flex flex-col gap-2.5 max-w-[560px]", children: o.F.map((f) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex justify-between gap-2.5 flex-wrap mb-1 [&_span]:text-mute [&_span]:text-13", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: f.name }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: `Đạt ${Math.round(f.v * 100)}% · tính ${f.share}% tổng` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { style: { width: Math.round(f.v * 100) + "%" } }) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: f.note })
          ] }, f.k)) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted text-13 mx-0 mt-2.5 mb-0", children: A.uiTx("oddsRe") })
        ] })
      ] })
    ] });
  }
  function HoiKetQuaThi() {
    useDuLieu();
    const p = A.store.get().profile, r = p.examRes && p.examRes.d === p.examDate ? p.examRes.r : "";
    const tra = (v, nut) => {
      p.examRes = { d: p.examDate, r: v };
      A.store.save();
      veLai(nut);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px] pl-ask", "data-tour-at": "today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: r === "ok" ? "win" : r ? "hi" : "think", s: 64 }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { children: A.uiTx(r === "ok" ? "exOkT" : r ? "exNoT" : "exAskT") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", children: A.uiTx(r === "ok" ? "exOkS" : r ? "exNoS" : "exAskS") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
        r === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn b-r", href: A.url.goal ? A.url.goal(A.targetField().exam) : "#/khoa-hoc", children: A.uiTx("heroPickBtn") }) : r ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "btn b-r", "data-exres": "ok", onClick: (e) => tra("ok", e.currentTarget), children: A.uiTx("exOk") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "btn b-o", "data-exres": "no", onClick: (e) => tra("no", e.currentTarget), children: A.uiTx("exNo") })
        ] }),
        oLoTrinh() ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn " + (r === "no" ? "b-r" : r ? "b-o" : "b-link"), href: A.hien("lotrinh") ? "#/lo-trinh" : "#/ho-so/thong-tin", children: A.uiTx("plFixDate") })
      ] })
    ] });
  }
  function TheLoTrinh() {
    useDuLieu();
    const days = A.examDays();
    if (!A.hien("lotrinh") && !(days != null && days < 0 && A.loaiHV() === "het")) return null;
    if (days != null && days < 0) return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(HoiKetQuaThi, {});
    if (days === 0)
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px]", "data-tour-at": "today", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "happy", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "eyebrow", children: "Hôm nay thi" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { children: "Chúc bạn thi thật tốt!" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", children: "Bạn nhớ ăn sáng, mang giấy tờ tùy thân và đến sớm 30 phút nhé. Bạn đã chuẩn bị rồi, tự tin lên!" })
        ] })
      ] });
    if (days == null) {
      const han = L.hanTuVan();
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px]", "data-tour-at": "today", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "hi", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          han ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "eyebrow", children: "Lộ trình đến ngày thi" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { children: han ? A.uiTx("plAskT", { ngay: L.dayDu(L.parse(han)) }) : "Đặt ngày thi để có lộ trình học riêng" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", children: han ? A.uiTx("plAskS") : "App chia sẵn việc cần làm mỗi ngày cho đến hôm thi, gồm bài học, đề luyện cho kỹ năng còn yếu và thi thử. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("a", { className: "btn b-r", href: "#/lo-trinh", children: [
          (han ? A.uiTx("plAskBtn") : "Lập lịch học") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "next", s: 16 })
        ] })
      ] });
    }
    const T = L.viec(), n = T.filter(L.xong).length, ky = L.tenThi(), tre = L.chuaKip();
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad pl-home grid grid-cols-[auto_minmax(0,1fr)] gap-5.5 [align-items:start] max-640:grid-cols-[1fr]", "data-tour-at": "today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("a", { className: "pl-count flex flex-col items-center justify-center w-26 h-26 rounded-[50%] bg-acT text-acI no-underline text-center flex-none", href: "#/lo-trinh", "aria-label": `${days} ngày đến ngày thi${ky}, xem lịch học`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: days }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("small", { children: [
          "ngày đến ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("br", {}),
          ky ? "thi" + ky : "ngày thi"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "pl-today [&_h3]:text-18 [&_h3]:mt-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "eyebrow", children: "Hôm nay · " + L.ngan(L.parse(A.today())) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { children: n === T.length ? "Xong hết việc hôm nay rồi!" : `Việc hôm nay (${n}/${T.length})` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn b-link", href: "#/lo-trinh", children: "Xem lịch học ›" })
        ] }),
        tre ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "bulb", s: 14 }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
            A.uiTx("plOver", { n: tre }) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: "#/lo-trinh", children: A.uiTx("oddsLateGo") })
          ] })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(HangViec, { T }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(LoViec, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(NhaTienTri, {})
    ] });
  }

  // man/lo-trinh/LoTrinh.tsx
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  var L2 = A.loTrinh;
  var t = A.uiTx;
  var cua = { lich: null };
  var doiPlan = (o, nut) => {
    Object.assign(L2.P(), o);
    A.store.save();
    veLai(nut);
  };
  var NutPhut = ({ m }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-pmins": m, onClick: (e) => doiPlan({ mins: m }, e.currentTarget), children: t("plFixMins", { gio: L2.gio(m) }) });
  function TinhHinh({ q, gon: gon2 }) {
    const gio2 = L2.gio(L2.phut());
    if (q.hoiChang) return null;
    if (q.tight && q.up)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pl-warn flex gap-2 items-start text-14 mt-2.5 text-amb bg-ambT px-3 py-2.5 rounded-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bulb", s: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("plTight", { gio: gio2, them: L2.gio(q.up) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "pl-fix flex flex-wrap gap-2 mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NutPhut, { m: q.up }) })
        ] })
      ] });
    if (q.sesOver || q.thieuGioDe)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pl-warn flex gap-2 items-start text-14 mt-2.5 text-amb bg-ambT px-3 py-2.5 rounded-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bulb", s: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: (q.thieuGioDe ? t("plShort", { gio: gio2 }) : t("plOver", { n: q.quaTai })) + " " + (q.up ? t(q.upDu ? "plOverUp" : "plOverUpS", { gio: L2.gio(q.up) }) : t(!q.themNgay && !q.nhieuNhat && !q.doiChang ? "plOverOne" : "plOverNo")) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pl-fix flex flex-wrap gap-2 mt-2", children: [
            q.up ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NutPhut, { m: q.up }) : null,
            q.nhieuNhat ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NutPhut, { m: q.nhieuNhat }) : null,
            q.themNgay && !q.up ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-pwall": "", onClick: (e) => doiPlan({ wd: [0, 1, 2, 3, 4, 5, 6] }, e.currentTarget), children: t("plFixDays") }) : null,
            q.doiChang ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-stpick": q.ex0, children: t("stChange") }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "button",
              {
                type: "button",
                className: "btn btn-sm b-o",
                "data-pdate": "",
                onClick: () => cua.lich && cua.lich(true),
                children: t("plFixDate")
              }
            )
          ] })
        ] })
      ] });
    if (gon2) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "pl-ok flex gap-2 items-start text-14 mt-2.5 text-grnI", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: q.sapMo && A.icon.info ? "info" : "check", s: 15 }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: q.sapMo ? t("plSoon") : t(q.tight ? "plOkTight" : "plOkAll", { gio: gio2, ngay: L2.P().wd.length }) + (q.thuaDe ? " " + t("plOverTest") : "") })
    ] });
  }
  var CanhHan = ({ ve, children }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "pl-warn flex gap-2 items-start text-14 mt-2.5 text-amb bg-ambT px-3 py-2.5 rounded-12 pl-exp", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "clock", s: 15 }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children }),
    ve
  ] });
  var TheNgay = ({ o }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { className: "pl-day bg-card border border-line rounded-14 px-4 py-3.5 [&_li]:flex [&_li]:gap-2 [&_li]:items-baseline" + (o.rest ? " rest" : ""), children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pl-dh flex justify-between items-baseline mb-2 [&_small]:text-mute [&_small]:text-[12.5px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: L2.ngan(o.d) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: L2.gio(o.phut) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { children: o.L.length ? o.L.map((v) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "pl-dot w-2 h-2 rounded-[50%] flex-none bg-line2 [transform:translateY(-1px)] k-" + v.kind }),
      v.title
    ] }, v.key)) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { className: "muted", children: "Luyện nhanh 5 phút" }) })
  ] });
  var Tuan = ({ ds }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "pl-week [list-style:none] m-0 p-0 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3", children: ds.map((o) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TheNgay, { o }, +o.d)) });
  function CaiDat({ dau }) {
    const ve = useDuLieu(), giu = useGiuCho(), [D, datD] = (0, import_react4.useState)(() => {
      const han = dau ? L2.hanTuVan() : "";
      return han ? { examDate: han, goi: 1 } : {};
    }), p = A.store.get().profile, phut = D.mins || L2.phut(), wd = D.wd || L2.P().wd, T = A.targetField();
    useNghe("change", (e) => {
      const o = e.target, f = o.dataset && o.dataset.pf;
      if (!f) return;
      const { goi, ...con2 } = D;
      datD({ ...con2, [f]: o.value });
    });
    const chon = (nut, o) => giu(nut, () => datD({ ...D, ...o }));
    const doiNgay = (d, nut) => {
      if (wd.includes(d) && wd.length < 2) return A.toast("Bạn chọn ít nhất 1 ngày học nhé");
      chon(nut, { wd: wd.includes(d) ? wd.filter((x) => x !== d) : wd.concat(d).sort() });
    };
    const luu = () => {
      const thieu = (chu2, id) => {
        A.toast(t(chu2));
        const i = document.getElementById(id);
        if (i) i.focus();
      };
      if (!(D.examDate != null ? D.examDate : (A.examDays() || 0) > 0 ? p.examDate : "")) return thieu("plNoDate", "pl-date");
      if (!T.set && !D[`target:${T.exam}`]) return thieu("plNoGoal", "pl-target");
      L2.luu(D);
      datD({});
      ve();
      A.toast("Đã cập nhật lịch học");
      A.rerenderView();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "card pad stack", id: "pl-set", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { style: { fontSize: 18 }, children: dau ? "Lập lịch học của bạn" : "Nhịp học, ngày thi" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "form", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { htmlFor: "pl-date", children: "Ngày thi" + (A.studyExams().length > 1 && T.exam ? " " + T.exam : "") }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              id: "pl-date",
              type: "date",
              "data-pf": "examDate",
              min: A.today(),
              defaultValue: D.examDate != null ? D.examDate : dau ? "" : p.examDate
            },
            p.examDate || ""
          ),
          D.goi ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "muted", children: t("plFromAsk") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.targetInputs("pl-target", "data-pf", "Mục tiêu", D) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-14 font-semibold text-ink2", children: "Thời gian học mỗi ngày" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "seg", role: "group", "aria-label": "Thời gian học mỗi ngày", children: [...new Set(L2.mucPhut().concat(phut))].sort((a, b) => a - b).map((m) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { "data-dmins": m, "aria-pressed": phut === m, onClick: (e) => chon(e.currentTarget, { mins: m }), children: L2.gio(m) }, m)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-14 font-semibold text-ink2", children: "Ngày học trong tuần" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "seg [&_button]:min-w-12", role: "group", "aria-label": "Ngày học trong tuần", children: [1, 2, 3, 4, 5, 6, 0].map((d) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { "data-dwd": d, "aria-pressed": wd.includes(d), onClick: (e) => doiNgay(d, e.currentTarget), children: L2.DOW[d] }, d)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "btn b-r", "data-plsave": "", disabled: !dau && !Object.keys(D).length, onClick: luu, children: t("plSave") }) })
    ] });
  }
  function LichHoc({ trung }) {
    useDuLieu();
    const days = A.examDays();
    if (days == null || days <= 0)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        days != null && days < 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(HoiKetQuaThi, {}) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          DauTrang,
          {
            mood: "hi",
            ten: "Lịch học đến ngày thi",
            phu: days === 0 ? "Hôm nay là ngày thi, chúc bạn thi thật tốt! Nếu còn thi tiếp, bạn đặt ngày thi mới nhé." : "Bạn chọn ngày thi, app sẽ chia sẵn việc cần làm mỗi ngày. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau."
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(CaiDat, { dau: true }, "dau")
      ] });
    const q = L2.tongQuan(), n = q.T.filter(L2.xong).length, xong = n === q.T.length, sau = q.ngay.slice(7);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pl-2 grid grid-cols-[minmax(0,1fr)_minmax(300px,360px)] gap-4 items-start max-1100:grid-cols-[minmax(0,1fr)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-col gap-4 min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "pl-hero card pad", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pl-sum", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: `Còn ${q.conBai} bài học${q.sapMo ? ` (thêm ${q.sapMo} bài sắp mở)` : ""}${q.conDe ? `, ${q.conDe} đề thi thử` : ""}` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "muted text-14 m-0 mt-0.5", children: `${days} ngày đến ngày thi${L2.tenThi()}` }),
          q.khoaHet ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            CanhHan,
            {
              ve: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn btn-sm b-o", "data-checkout": q.khoaHet, children: t("plExpBtn") }),
              children: t("plExp", { khoa: A.courseName(A.findCourse(q.khoaHet)) })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            q.hetHan ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              CanhHan,
              {
                ve: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn btn-sm b-o", "data-renew": q.hetHan.cid, children: t("plExpBtn") }),
                children: t("plLack", { ngay: A.fmtDate(q.hetHan.ngay), n: q.hetHan.n })
              }
            ) : null,
            trung ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TinhHinh, { q })
          ] }),
          q.nhip ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bulb", s: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: `Theo tốc độ học bài của bạn, mỗi bài học mất khoảng ${L2.gio(q.nhip.that)} (dự kiến là ${L2.gio(q.nhip.du)}).` })
          ] }) : null,
          q.gioBuoi ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "muted text-14 mx-0 mt-1.5 mb-0", children: t("plApp", { gio: L2.gio(q.gioBuoi) }) }) : null
        ] }) }),
        q.hoiChang ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.startAsk(q.ex0) }) : q.ph.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "pl-ph flex gap-1.5 max-640:flex-col [&>div]:flex [&>div]:flex-col [&>div]:gap-0.5 [&>div]:min-w-42.5 [&_i]:h-2.5 [&_i]:rounded-6 [&_i]:bg-red [&_i]:mb-1.5", children: q.ph.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { style: { flex: p.dai }, className: "ph" + i, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: p.ten }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: p.ngay }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: p.note })
        ] }, i)) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "card pad stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "eyebrow", children: "Hôm nay · " + L2.ngan(L2.parse(A.today())) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { style: { fontSize: 20 }, children: xong ? "Xong hết việc hôm nay rồi!" : `Việc hôm nay (${n}/${q.T.length})` })
            ] }),
            xong ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Be, { mood: "happy", s: 48 }) : null
          ] }),
          q.nghiNay ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "muted", children: "Hôm nay là ngày nghỉ theo lịch của bạn. Bạn làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé." }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(HangViec, { T: q.T }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(LoViec, {}),
          xong && q.truoc && q.truoc.t ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "muted", style: { fontSize: 14 }, children: [
            `Bạn còn thời gian? Làm trước việc của ${L2.ngan(q.truoc.d)}: `,
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { href: q.truoc.t.href, children: q.truoc.t.title })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "stack", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: "7 ngày học tới" }) }),
          q.ngay.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Tuan, { ds: q.ngay.slice(0, 7) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "muted", children: "Không còn ngày học nào trước ngày thi." })
        ] }),
        sau.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { className: "card pad pl-all [&_summary]:cursor-pointer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: `Xem toàn bộ lịch học (${q.ngay.length} ngày học)` }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Tuan, { ds: sau })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(CaiDat, { dau: false }, "sua")
    ] });
  }
  function KhoaLoTrinh() {
    useDuLieu();
    const het = A.loaiHV() === "het", W = !het && A.ordSaid ? A.ordSaid() : null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "card empty les-lock", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Be, { mood: "think", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: t("plLockT") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "muted", children: t(het ? "plLockExp" : W ? "plLockOrd" : "plLockS") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: het ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "btn b-r", "data-renew": A.myCourse(), children: t("plExpBtn") }) : W ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "btn b-r", "data-ordwait": W.oid, children: t("ordSee") }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { className: "btn b-r", href: A.url.goal ? A.url.goal(A.startExam()) : "#/khoa-hoc", children: t("heroPickBtn") }) })
    ] });
  }

  // man/trang-chu/TrangChu.tsx
  var import_react6 = __toESM(require_react());

  // man/nen/duong.tsx
  var duong_exports = {};
  __export(duong_exports, {
    DuongNho: () => DuongNho
  });
  var import_react5 = __toESM(require_react());
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var cho = (i, w, n) => {
    const r = Math.floor(i / w), k = i % w;
    return { r: r + 1, c: r % 2 ? w - k : k + 1, d: i === n - 1 ? "" : k === w - 1 ? "d" : r % 2 ? "l" : "r" };
  };
  var ODuong = ({ cls, a, b, children }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { className: cls, style: kieu2({ "--r": a.r, "--c": a.c, "--r2": b.r, "--c2": b.c }), "data-d": a.d, "data-m": b.d, children });
  var laXong = (s) => !!s && A.sessionStats(s).done;
  function DuongNho({ c, cur, chu: chu2, anChu, khoa }) {
    useDuLieu();
    const S = A.sessionsOf(c.id), N = Math.max(A.courseTotalN(c) || 0, S.length), d = S.filter(laXong).length, n = N + 1, cot = (max) => Math.ceil(n / Math.ceil(n / max)), W = cot(28), W2 = cot(14), ci = cur ? S.findIndex((x) => x.id === cur.id) : -1;
    const luoi = (w) => {
      const k = ci < 0 ? 0 : cho(ci, w, n).c, m = (x) => x > 0 ? `repeat(${x},minmax(0,1fr)) ` : "";
      return k ? m(k - 1) + "42px " + m(w - k) : m(w);
    };
    const duoi = anChu ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: chu2 });
    const ol = (0, import_react5.useRef)(null);
    (0, import_react5.useLayoutEffect)(() => {
      if (ol.current && !ol.current.contains(document.activeElement))
        ol.current.querySelectorAll("a").forEach((a) => a.tabIndex = a.dataset.rds === (S[Math.max(0, ci)] || {}).id ? 0 : -1);
    });
    if (N > 40)
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "hz-st [container-type:inline-size] w-full max-w-[700px] flex flex-col gap-2", role: "img", "aria-label": chu2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", { style: { width: Math.round(d / N * 100) + "%" } }) }),
        duoi
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "hz-st [container-type:inline-size] w-full max-w-[700px] flex flex-col gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ol", { className: "rs", style: kieu2({ "--w": luoi(W), "--w2": luoi(W2) }), "aria-label": chu2, ref: ol, children: [...Array(n)].map((_, i) => {
        const s = S[i], nay = i === ci, tt = i === N ? "" : A.rdTen(s, i, nay);
        const ruot = nay ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Be, { mood: "hi", s: 28 }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: s.no })
        ] }) : null;
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ODuong, { cls: `rs-n${laXong(s) ? " on" : ""}${nay ? " cur" : ""}${i === N ? " dich" : ""}`, a: cho(i, W, n), b: cho(i, W2, n), children: i === N ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "flag", s: 12 }) }) : s && !khoa ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: A.url.lesson(s.id), tabIndex: i === Math.max(0, ci) ? 0 : -1, "aria-label": tt, "data-rds": s.id, "aria-current": nay ? "step" : void 0, children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { "data-rds": s ? s.id : void 0, "data-rdt": s ? void 0 : tt, children: ruot }) }, i);
      }) }),
      duoi
    ] });
  }

  // man/khoa-hoc/the.tsx
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var t2 = A.uiTx;
  var hoaDau = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var VongHan = ({ pc, chu: c }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "row", style: { fontSize: 13 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: c }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: pc + "%" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { style: { width: pc + "%" } }) })
  ] });
  function NhanKhoa2({ c, het }) {
    if (het) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-red", children: chu("mapExp", "Đã hết hạn") });
    const co = A.courseHasLessons(c);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tag " + (co ? "t-grn" : "t-gray"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: co ? "check" : "clock", s: 13 }),
      " " + (co ? chu("stageOpen", "Đang mở") : chu("stageSoon", "Đang soạn bài"))
    ] });
  }
  function TheKhoa({ c }) {
    const het = A.courseAccess(c.id) === "exp";
    const day = A.courseName(c), cat = day.lastIndexOf(", ") + 1, ten = cat ? day.slice(0, cat) + " " : day, nhip = cat ? day.slice(cat + 1) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "course-card owned", href: "#/khoa-hoc/" + c.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("h3", { children: [
          ten,
          nhip ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { style: { whiteSpace: "nowrap" }, children: nhip }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(NhanKhoa2, { c, het })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: c.short }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "c-band", children: (c.targetName.includes(c.target || "") ? "" : c.targetName + " · ") + c.band }),
      A.courseHasLessons(c) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "stack", style: { gap: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(VongHan, { pc: A.courseProgress(c), chu: A.courseDoneTx(c) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.titles ? A.titles.hint(c.id) : "" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: `btn ${het ? "b-o" : "b-r"} c-go`, children: [
          t2(het ? "ccSeeExp" : "ccGo") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next" })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "stack", style: { gap: 10, marginTop: "auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", style: { fontSize: 13 }, children: "Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó." }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "btn b-o c-go", children: [
          "Xem chặng ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next" })
        ] })
      ] })
    ] });
  }
  function TheKhoaGon({ c }) {
    const co = A.courseHasLessons(c), it = A.goiCua(c.id), het = !!(it && it.left <= 0), S = co ? A.sessionsOf(c.id) : [], nx = S.find((s) => !A.sessionStats(s).done), da = S.some((s) => A.sessionStats(s).started);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "course-card mini owned", href: "#/khoa-hoc/" + c.id, "data-tour-at": "owned", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: A.courseName(c) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(NhanKhoa2, { c, het })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "c-info", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Mục tiêu" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: c.targetName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Thang điểm" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.escNw(c.band) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Số " + A.sesW(c) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: `${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Học tới ngày" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { className: het ? "c-exp" : void 0, children: it && it.end ? it.left > 0 ? hoaDau(A.endTx(it)) : "Đã hết hạn" : "—" })
        ] }),
        co ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "c-next", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: nx ? da ? chu("ownedNext", "Học tiếp") : chu("ownedStart", "Bắt đầu từ") : chu("ownedAllDone", "Đã học xong chặng này") }),
          nx ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: `Bài ${nx.no} · ${nx.title}` }) : null
        ] }) : null
      ] }),
      co ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "stack c-prog", style: { gap: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(VongHan, { pc: A.courseProgress(c), chu: A.courseDoneTx(c) }) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted c-prog", style: { fontSize: 13 }, children: "Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó." }),
      het ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "btn b-r c-go", role: "button", "data-renew": c.id, children: [
        chu("mapRenew", "Gia hạn") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: `btn ${co ? "b-r" : "b-o"} c-go`, children: [
        (co ? "Vào học" : "Xem chặng") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next" })
      ] })
    ] });
  }
  function TheNangCap() {
    const U2 = A.upsell && A.upsell();
    if (!U2 || !U2.c) return null;
    const c = U2.c, Q = U2.quote, R = A.recoCourses ? A.recoCourses().find((x) => x.c.id === c.id) : void 0;
    const phu = Q.early ? chu("upEarlyCard", "{label}, bạn nâng cấp với giá như người mới mua").replace("{label}", A.early().label) : (Q.credit ? `Đã trừ ${A.money(Q.credit)} bạn trả cho ${Q.from.map((x) => x.short).join(", ")}` : "") + (U2.off ? " · ưu đãi thêm " + A.money(U2.off) : "");
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "course-card mini offer", href: "#/khoa-hoc/" + c.id, "data-checkout": c.id, "data-plan": U2.plan.id, "data-tour-at": "upsell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "c-offer-l flex items-center justify-between gap-2 flex-wrap text-12 font-bold text-redI uppercase tracking-[.3px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "sparkle", s: 14 }),
          " " + U2.label
        ] }),
        A.adminMode && A.adminMode() ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "inline-flex items-center gap-1 px-2 py-0.75 rounded-8 bg-card border border-line text-ink2 normal-case tracking-[0] cursor-pointer", role: "button", tabIndex: 0, "data-admat": "#/uu-dai-khoa-them", title: "Sửa thẻ nâng cấp trong trình soạn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "pen", s: 13 }),
          " Sửa thẻ"
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: U2.name }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-red", children: Q.path.length + " khóa" })
      ] }),
      R ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "c-offer-why", "data-tour-at": "reco", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: ((A.UPSELL || {}).recoLabel || "Gợi ý cho bạn") + ":" }),
        " " + (R.why || "")
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: U2.text }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.upCountdown(Q.early ? A.early().end : U2.end) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "price", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pr-l", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("b", { children: [
            Q.price < Q.full ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("s", { children: A.money(Q.full) }) : null,
            A.money(Q.price),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "pr-per", children: " " + chu("priceUp", "trả thêm").replace(/\{thang\}/g, String(U2.plan.months)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "muted", children: phu })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "btn b-r btn-sm", role: "button", "data-checkout": c.id, "data-plan": U2.plan.id, children: U2.btn })
      ] })
    ] });
  }
  function HangKhoa({ X: X2 }) {
    const L5 = X2.map((ex) => {
      const S = A.examStages(ex);
      return { ex, S, cs: S.filter((c) => !c.altOf) };
    }).filter((x) => x.cs.length);
    if (!L5.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "kh", "data-tour-at": "kh-list", "aria-labelledby": "khH", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { id: "khH", children: t2(L5.some((x) => x.S.some((c) => c.owned)) ? "khTitle" : "khTitle0") }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "kh-l grid gap-3 grid-cols-[repeat(3,minmax(0,1fr))] max-640:gap-2 max-640:grid-cols-[minmax(0,1fr)] n" + Math.min(3, L5.length), children: L5.map(({ ex, S, cs }) => {
        const own = S.filter((c) => c.owned), het = own.length > 0 && !own.some((c) => A.courseAccess(c.id) === "on"), hoc = S.some(
          (c) => A.sessionsOf(c.id).some((s) => {
            const x = A.sessionStats(s);
            return x.started || x.done;
          })
        ), G3 = own.length ? A.goalLegs(ex).L : [], xong = G3.length > 0 && G3.every(xongChang);
        const [mau, nhan] = !own.length ? hoc ? ["t-gray", t2("khTry")] : [] : het ? ["t-red", t2("mapExp")] : xong ? ["t-grn", t2("ckDone")] : hoc ? ["kh-on", t2("ownOn")] : ["t-gray", t2("khNew")];
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "a",
          {
            className: "kh-c",
            "data-kh": ex,
            href: A.url.course(ex.toLowerCase()),
            style: kieu2({ "--ex": (A.EXAMS[ex] || {}).color || "var(--ac)" }),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "kh-i flex-none w-11.5 h-11.5 rounded-13 grid place-items-center text-[color:var(--ex)] bg-[color-mix(in_srgb,var(--ex)_14%,var(--card))]", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "book", s: 22 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "kh-t flex-1 min-w-0 flex flex-col [&_small]:text-13 [&_small]:text-ink2 [&_b]:whitespace-nowrap [&_b]:overflow-hidden [&_b]:text-ellipsis", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: t2("ckTitle", { kythi: ex }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: t2("ckSum", { n: cs.length, bai: cs.reduce((n, c) => n + A.courseTotalN(c), 0) }) })
              ] }),
              nhan ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag " + mau, children: nhan }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "kh-v flex-none flex items-center justify-center gap-1 min-h-9.5 pr-2.5 pl-3.5 py-0 rounded-12 text-[14.5px] font-bold text-[color:var(--ex)] bg-[color-mix(in_srgb,var(--ex)_10%,var(--card))]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: t2("khGo") }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next", s: 18 })
              ] })
            ]
          },
          ex
        );
      }) })
    ] });
  }
  var xongChang = (c) => A.courseTotalN(c) > 0 && A.courseDoneN(c) >= A.courseTotalN(c);

  // man/trang-chu/TrangChu.tsx
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  var t3 = A.uiTx;
  var chao = () => {
    const h = (/* @__PURE__ */ new Date()).getHours();
    return h < 4 ? "Chào buổi tối" : h < 11 ? "Chào buổi sáng" : h < 14 ? "Chào buổi trưa" : h < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  };
  var changDangHoc = () => {
    const ra = [A.findCourse(A.myCourse())].filter(Boolean);
    A.studyExams().forEach((e) => {
      if (ra.some((c2) => c2.exam === e)) return;
      const L5 = A.goalLegs(e).L.filter((c2) => A.courseAccess(c2.id) === "on" && A.courseHasLessons(c2)), c = L5.find((x) => A.courseDoneN(x) < A.courseTotalN(x)) || L5[0];
      if (c) ra.push(c);
    });
    return ra.slice(0, 2);
  };
  var dangDo = (s) => {
    const i = A.sesAt(s), w = A.mistakes ? A.mistakes.count(s) : 0;
    return [
      i >= 0 ? t3("heroPart", { i: i + 1, n: s.parts.length, ten: s.parts[i].title || s.parts[i].name }) : "",
      w ? t3("heroWrong", { n: w }) : ""
    ].filter(Boolean).join(". ");
  };
  function HocTiep({ days }) {
    const st = A.store.get(), H = A.heroCta(), owns = A.COURSES.some((c2) => c2.owned), s = H.s, c = H.c;
    const nghi = H.mine && A.awayDays ? A.awayDays() : 0, nhanh = nghi >= 2 && !!s && !H.renew && !!A.openQs && !!c && c.exam === "VSTEP";
    const khac = H.mine && c ? [...new Set(A.COURSES.map((x) => x.exam))].flatMap((e) => e === c.exam ? [] : A.goalLegs(e).L).concat(A.COURSES).map((x) => x.owned && x.exam !== c.exam && A.courseAccess(x.id) === "on" ? { c: x, s: A.nextSession(x.id) } : null).find((x) => x && x.s) : null;
    let phu = null;
    if (nhanh) phu = [H.href, t3("hzLesson", { n: s.no })];
    else if (H.alt) phu = [H.alt.href, H.alt.btn];
    else if (khac && khac.s) phu = [A.url.lesson(khac.s.id), `${khac.c.exam}: Bài ${khac.s.no}`];
    else if (A.testExams(A.PRACTICE).length && H.href !== "#/luyen-tap") phu = ["#/luyen-tap", "Luyện tập"];
    const P = phu, muc = c ? A.stageRange(c) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      MoDau,
      {
        tourBe: "buddy",
        mood: H.renew ? "think" : "hi",
        tren: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: `${chao()}, ${st.profile.name || "bạn"}` }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.titles ? A.titles.chip() : "" })
        ] }),
        ten: s ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          t3("hzLesson", { n: s.no }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
          s.title
        ] }) : H.renew ? t3("hzExpired") : !owns && !H.mine ? t3("heroNewT") : chu("heroTitle", "Hôm nay bạn học gì?"),
        phu: (nhanh ? t3("hzBack", { n: nghi }) : s && H.started && H.mine && dangDo(s) || H.note) + (!nhanh && days != null && days >= 0 && H.mine && !owns ? t3("heroDays", { n: days }) : "") + ".",
        giua: c && H.mine ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(DuongNho, { c, cur: s, chu: A.courseDoneTx(c) + (muc ? " chặng " + muc : "") }) : null,
        nut: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          nhanh ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "btn b-r", "data-tour-at": "resume", href: "#/luyen-tap/luyen-nhanh", children: [
            t3("hzBack5") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "next", s: 18 })
          ] }) : (
            /* resume: bước tour nói về nút Học tiếp */
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "btn b-r", "data-tour-at": s ? "resume" : void 0, "data-renew": H.renew || void 0, href: H.href, children: [
              (s ? t3(H.started ? "hzGoOn" : "hzStart") : H.btn) + " ",
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "next", s: 18 })
            ] })
          ),
          P ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "btn b-o", href: P[0], children: P[1] }) : null
        ] }),
        noi: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          H.renew ? t3("hzExpSay") : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CauBe, { kieu: "hi", hat: (/* @__PURE__ */ new Date()).getDate() }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "inline-block ml-1 font-bold text-acI", href: "#/ho-so/ban-dong-hanh", children: t3("hzBuddy") })
        ] })
      }
    );
  }
  function DungThu() {
    const H = A.heroCta(), owns = A.COURSES.some((c) => c.owned), b1 = owns && H.c ? A.sessionsOf(H.c.id)[0] : null, conCau = A.mq && A.mq.freeLeft ? A.mq.freeLeft() : 1, coMentor = !!(A.mentor && A.mq && (A.mq.right().ok || A.mq.right().cho || A.mentor().pend));
    const L5 = [];
    if (b1) L5.push(["book", A.didSes(b1.id) ? "fHomeE" : "fHomeE0", "Học lại Bài 1", A.url.lesson(b1.id)]);
    L5.push(["test", owns ? "fHomeAExp" : "fHomeA", "Đề luyện tập dùng thử", "#/luyen-tap"]);
    L5.push(["timer", owns ? "fHomeBExp" : "fHomeB", "Đề thi thử dùng thử", "#/thi-thu"]);
    if (!owns && !coMentor && conCau) L5.push(["mentor", "fHomeD", "Hỏi Mentor {n} câu miễn phí", "#/hoi-mentor"]);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad f-open", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: owns ? t3("fHomeTExp") : chu("fHomeT", "Dùng thử miễn phí") }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "f-open-g grid [grid-auto-flow:column] [grid-auto-columns:1fr] gap-2.5 max-860:[grid-auto-flow:row] max-860:grid-cols-[1fr_1fr]", children: L5.map((x) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "gt-s", href: x[3], children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "gt-s-ic", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: x[0], s: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: chu(x[1], x[2]).replace("{n}", String(conCau)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "next", s: 16 })
      ] }, x[3])) })
    ] });
  }
  function ModuleThem() {
    const L5 = A.modBan().filter((M) => !A.modOwned(M.id)), ac = A.account(), ten = chu("mineMods", "Module luyện thêm"), gia2 = A.money(A.MODULE_PRICE || 0);
    const phu = !ac.endWait && ac.left > 0 && ac.left <= 30 ? t3("mineModsHan", { gia: gia2, ngay: A.fmtDate(ac.end) }) : chu("mineModsSub", "Bạn thử được ngay tại đây. Mỗi module giá {gia}, dùng được khi bạn có khóa học còn hạn.").replace("{gia}", gia2);
    if (!L5.length) return null;
    if (!A.hien("moduleThu")) return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.gModsRow(L5, ten) });
    const D = L5.slice(0, 3);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(KhungThu, { h: () => A.gModsSection(D, ten, phu) }, D.map((M) => M.id).join() + phu);
  }
  function KhungThu({ h }) {
    const r = (0, import_react6.useRef)(null);
    if (!r.current) {
      const T = document.createElement("template");
      T.innerHTML = h();
      const e = T.content.firstElementChild;
      r.current = { __html: e.innerHTML, cls: e.className, id: e.id, nhan: e.getAttribute("aria-labelledby") || "" };
    }
    const { cls, id, nhan } = r.current;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("section", { className: cls, id, "aria-labelledby": nhan, dangerouslySetInnerHTML: r.current });
  }
  var veLaiMentor = null;
  var daNghe = false;
  function useTrucMentor(ve) {
    (0, import_react6.useEffect)(() => {
      const mq = A.mq;
      if (!mq) return;
      let cu = JSON.stringify(A.homeMentorState(A.COURSES.some((c) => c.owned)));
      const kiem = () => {
        if (document.hidden) return;
        const moi = JSON.stringify(A.homeMentorState(A.COURSES.some((c) => c.owned)));
        if (moi !== cu) {
          cu = moi;
          ve();
        }
      };
      const hoi = () => {
        if (document.hidden) return;
        if (mq.poll) mq.poll(true);
        kiem();
      };
      veLaiMentor = kiem;
      if (!daNghe && mq.onSync) {
        daNghe = true;
        mq.onSync(() => setTimeout(() => veLaiMentor && veLaiMentor(), 0));
        setTimeout(() => mq.poll && mq.poll(true), 0);
      }
      const nhip = setInterval(kiem, 6e4);
      document.addEventListener("visibilitychange", hoi);
      return () => {
        veLaiMentor = null;
        clearInterval(nhip);
        document.removeEventListener("visibilitychange", hoi);
      };
    }, [ve]);
  }
  function TrangChu() {
    const ve = useDuLieu();
    useTrucMentor(ve);
    const p = A.store.get().profile, owns = A.COURSES.some((c) => c.owned), H = A.heroCta(), days = p.examDate ? Math.ceil((+new Date(p.examDate) - +new Date(A.today())) / 864e5) : null, hoi = A.startAskAll(), HM = A.homeMentorState(owns), het = A.loaiHV() === "het";
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: hoi }),
      hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(HocTiep, { days }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.afiPickNote ? A.afiPickNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: owns && A.account().active.length ? A.expiryNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.tkNote ? A.tkNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: owns || !A.hasAccount() ? "" : A.accountCard() }),
      A.hien("thu") ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(DungThu, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.earlyBanner() }),
      !H.renew || days != null && days < 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TheLoTrinh, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.examRegReminder() }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.todoTiles(A.homeMentor(HM)) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: owns ? A.accountCard() : "" }),
      owns ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "sec-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: het ? t3(A.daLam() ? "homeMineExp" : "homeMineExp0") : chu("homeMine", "Chặng đang học") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "muted", style: { fontSize: 14 }, href: "#/khoa-hoc", children: "Xem tất cả" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "luoi grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))]", children: changDangHoc().map((c) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TheKhoa, { c }, c.id)) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ModuleThem, {})
    ] });
  }
  dangKy("home", () => ({ title: "Trang chủ", edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TrangChu, {}) }));

  // man/khoa-hoc/KhoaHoc.tsx
  var import_react11 = __toESM(require_react());

  // man/nen/kem1.tsx
  var import_react7 = __toESM(require_react());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  function KhoiKem1({ ex, dau, daKiemTra }) {
    const goc2 = (0, import_react7.useRef)(null), [S, datS] = (0, import_react7.useState)(() => ({ cua: ex + "|" + (dau || ""), S: A.k1Coi(ex, dau) })), cua2 = ex + "|" + (dau || "");
    const nay = S.cua === cua2 ? S.S : A.k1Coi(ex, dau);
    if (!A.k1On(A.TUTOR, ex)) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "section",
      {
        ref: goc2,
        className: "k1 k1-the mt-4.5 p-5.5 rounded-18 bg-card border border-line max-900:p-4",
        "data-tour-at": "hoc-1-1",
        onClick: (e) => {
          const b = e.target.closest("[data-k1],[data-k1hoi]");
          if (!b) return;
          const v = b.dataset.k1;
          if (!v) return A.k1Hoi(nay);
          const m = A.k1Bam(nay, v);
          A.k1Nho = { goi: m.goi, ai: m.ai, n: m.n };
          datS({ cua: cua2, S: m });
          requestAnimationFrame(() => A.k1Cuon(goc2.current, v));
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.k1Html(A.TUTOR, nay, A.k1O({ h: "h2", nut: "btn b-r", kham: daKiemTra ? A.k1ThuO("kiem-tra", ex, dau) : "" })) })
      }
    ) });
  }

  // man/tu-van/chung.tsx
  var import_react8 = __toESM(require_react());
  var import_react_dom3 = __toESM(require_react_dom());
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  var G = () => A.GOAL || {};
  var dien = (t8, V) => A.dien(t8, V);
  var so = (v) => String(Math.round(v * 100) / 100).replace(".", ",");
  var muot = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  function Chon({ q, ds, nay, tat, n, bam }) {
    const phu = ds.some((x) => x[2]), cot = n || (phu ? ds.length === 4 ? 2 : Math.min(3, ds.length) : Math.min(5, ds.length));
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "div",
      {
        "data-cot": cot,
        className: "gl-opts gl-cards" + (phu ? " sub" : n ? " gl-moc" : ""),
        role: "radiogroup",
        style: kieu2({ "--n": cot }),
        children: ds.map(([v, ten, dong, nhan]) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          "button",
          {
            type: "button",
            role: "radio",
            "data-gq": q,
            "data-gv": v,
            "aria-checked": String(nay) === String(v),
            disabled: !!(tat && tat(v)),
            onClick: (e) => bam(String(v), e.currentTarget),
            children: [
              ten,
              nhan ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: "sh-best not-italic text-12 font-bold px-2 py-0.5 ml-1.5 rounded-full bg-grnT text-grnI [vertical-align:2px] whitespace-nowrap inline-flex items-center gap-1", children: nhan })
              ] }) : null,
              dong ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: dong }) : null
            ]
          },
          v
        ))
      }
    );
  }
  function ThanhKeo({
    q,
    moc,
    nay,
    chu: chu2,
    nhan,
    vach,
    goiY = 0,
    tha,
    keo,
    truoc,
    sau
  }) {
    const o = (0, import_react8.useRef)(null), [dangKeo, datKeo] = (0, import_react8.useState)(null), n = moc.length - 1, gan = moc.reduce((b, x, i2) => Math.abs(x - nay) < Math.abs(moc[b] - nay) ? i2 : b, 0), i = dangKeo === null ? gan : Math.min(n, dangKeo), viec = (0, import_react8.useRef)({ moc, tha, keo });
    (0, import_react8.useLayoutEffect)(() => {
      viec.current = { moc, tha, keo };
    });
    const daCo = (0, import_react8.useRef)(gan);
    (0, import_react8.useLayoutEffect)(() => {
      if (daCo.current === gan) return;
      daCo.current = gan;
      datKeo(null);
    }, [gan]);
    (0, import_react8.useLayoutEffect)(() => {
      const r = o.current, vao = () => (0, import_react_dom3.flushSync)(() => {
        datKeo(+r.value);
        if (viec.current.keo) viec.current.keo(viec.current.moc[+r.value]);
      }), xong = () => {
        const v = viec.current.moc[+r.value];
        (0, import_react_dom3.flushSync)(() => {
          datKeo(null);
          if (viec.current.tha) viec.current.tha(v);
        });
      };
      r._keo = 1;
      r.addEventListener("input", vao);
      r.addEventListener("change", xong);
      return () => {
        r.removeEventListener("input", vao);
        r.removeEventListener("change", xong);
      };
    }, []);
    const cho2 = (v) => {
      if (!n || v <= moc[0]) return 0;
      if (v >= moc[n]) return 100;
      const k = moc.findIndex((x) => x >= v);
      return (k - 1 + (v - moc[k - 1]) / (moc[k] - moc[k - 1])) / n * 100;
    };
    const sao = vach.filter((x) => x[1].includes("★")).map((x) => x[0]);
    const qua = goiY > moc[n];
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-sl flex flex-col gap-1.5 max-w-[520px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-slh flex flex-wrap items-baseline gap-y-1 gap-x-3", children: [
        truoc,
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("output", { className: "gl-slv text-17 font-semibold text-ink", htmlFor: "gl-r-" + q, id: "gl-o-" + q, children: chu2(moc[i]) }),
        goiY ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("small", { className: "inline-flex items-center gap-1.5 text-13 text-grnI [&_i]:w-2.5 [&_i]:h-2.5 [&_i]:rounded-[50%] [&_i]:bg-grn", children: [
          qua ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", {}),
          qua ? `Cần hơn ${chu2(moc[n])}` : `App gợi ý ${chu2(Math.round(goiY * 4) / 4).split(" · ")[0]}`
        ] }) : null,
        sau
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
          "input",
          {
            ref: o,
            type: "range",
            className: "gl-range",
            id: "gl-r-" + q,
            min: 0,
            max: n,
            step: 1,
            value: i,
            onChange: () => {
            },
            "data-gr": q,
            "data-stops": moc.join(","),
            "aria-label": nhan,
            "aria-valuetext": chu2(moc[i]),
            style: kieu2({ "--p": (n ? i / n * 100 : 0) + "%" })
          }
        ),
        goiY && !qua ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: "absolute top-[50%] w-3 h-3 mr-0 -ml-1.5 -mt-1.5 mb-0 rounded-[50%] bg-grn [box-shadow:0_0_0_2px_var(--card)] pointer-events-none", style: { left: `calc(13px + (100% - 26px) * ${cho2(goiY) / 100})` } }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "gl-ticks relative h-4.5 mx-3.25 my-0 text-12 text-faint [&_span]:absolute [&_span]:[transform:translateX(-50%)] [&_span]:whitespace-nowrap", "aria-hidden": "true", children: vach.map(([v, t8]) => {
        const x = cho2(v);
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: x <= 0 ? "l" : x >= 100 ? "r" : "", style: { left: x + "%" }, children: [
          t8.replace(" ★", ""),
          t8.includes("★") ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { children: " ★" }) : null
        ] }, v);
      }) }),
      sao.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "gl-sao m-0 text-12 text-[color:var(--muted)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { "aria-hidden": "true", children: "★" }),
        " ",
        A.uiTx("moStar"),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "vh", children: ": " + sao.join(", ") })
      ] }) : null
    ] });
  }
  var khaNang = (R) => A.goalOdds(R, G(), !!(A.selling && A.selling()));
  function DongKhaNang({ ten, n, on }) {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-or grid grid-cols-[1fr_auto] gap-y-1 gap-x-3 items-baseline mt-2.5 text-14 [&>b]:text-17 [&.on>b]:text-22 [&.on>b]:text-grnI" + (on ? " on" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: n + "%" }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: "gl-meter block h-2.5 [border-radius:99px] bg-soft overflow-hidden mx-0 mt-1 mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { style: { width: n + "%" } }) })
    ] });
  }
  function KhaNangDat({ R }) {
    const O3 = khaNang(R);
    if (!O3) return null;
    const T = O3.tx;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-odds grid-cols-[auto_minmax(0,1fr)] gap-4 items-center max-559:grid-cols-[minmax(0,1fr)] block mx-0 mt-4 mb-0 px-4 py-3.5 rounded-14 bg-soft2 [&_li]:flex [&_li]:gap-2", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h3", { children: [
        T.t,
        O3.mode === "pct" && O3.tam ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { className: "tag t-amb", children: T.tam })
        ] }) : null
      ] }),
      T.late ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "gl-hint", children: T.late }) : null,
      O3.mode === "help" ? O3.helps.length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ul", { children: O3.helps.map((h) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "check", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: h })
      ] }, h)) }) : null : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(DongKhaNang, { ten: T.app, n: O3.app }),
        O3.names.length ? O3.plus > 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(DongKhaNang, { ten: T.add, n: O3.all, on: true }) : O3.helps.map((h) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "gl-hint", children: h }, h)) : T.hint ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "gl-hint", children: T.hint }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "gl-hint", children: T.note })
      ] })
    ] });
  }
  function KhuyenChonGoi({ K: K2, doi: doi2, hoanTac }) {
    const X2 = G().text || {}, N = K2.nguoi, mot = N && N.kind === "tutor" ? N : null;
    const than = (o) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: o.t }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: o.s })
      ] }),
      o.dk ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { children: o.dk }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next", s: 16 })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-kn p-4 rounded-16 bg-soft2 max-480:p-3.5 " + K2.tone, "data-kn": K2.st, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: K2.t }) }),
      K2.s ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "mx-0 mt-2 mb-0 text-15 leading-[1.5]", children: K2.s }) : null,
      hoanTac ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "gl-kn-u flex items-center gap-1.5 mx-0 mt-2.5 mb-0 text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "check", s: 14 }),
        " " + X2.knDone + " ",
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "b-link", "data-gundo": "", onClick: (e) => hoanTac(e.currentTarget), children: X2.knUndo })
      ] }) : null,
      K2.opts.length || mot ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { children: K2.optT || X2.knOptT }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-kn-o flex flex-col gap-2 [&_button:active]:[transform:scale(.99)] [&_svg]:flex-none [&_svg]:text-mute", children: [
          K2.opts.map((o) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", "data-kno": "", onClick: (e) => doi2(o.set, e.currentTarget), children: than(o) }, o.t)),
          mot ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", "data-knn": "tutor", "data-k1thu": mot.key, children: than(mot) }) : null
        ] })
      ] }) : null,
      N && !mot ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-kn-n mt-3.5 pt-3 [border-top:1px_solid_var(--line)] text-[14.5px] leading-[1.5] [&_p]:m-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: N.s }),
        N.btn ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-knn": N.kind, onClick: (e) => doi2(N.set, e.currentTarget), children: N.btn }) : null
      ] }) : null
    ] });
  }
  var coTheTocDo = (R) => A.goalState.paceList(R).length > 0;
  function TheTocDo({ S: tl, R, gan, chon, dat }) {
    const [mo, datMo] = (0, import_react8.useState)(false), GS = A.goalState, L5 = GS.paceList(R);
    if (!L5.length) return null;
    const g = G(), X2 = g.text || {}, HE = A.goalHead(R, g, A.goalSoon(R)), SAY = A.goalSay(R, g), hoi = GS.paceAsk(tl, R), on = hoi ? hoi.id : R.pace;
    const toi2 = R.speeds.find((s) => s.id === R.dangSp), gon2 = !mo && !hoi && !!toi2 && R.pace === R.dangSp && R.speeds.every((s) => s.cls || s.id === toi2.id || s.gio > toi2.gio * 1.5);
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-paces mt-5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { id: "gl-pt", children: gon2 ? X2.paceT1 : X2.paceT }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { role: "radiogroup", "aria-labelledby": "gl-pt", className: HE.cot.can ? "" : "mot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "gl-pcot grid grid-cols-[20px_minmax(0,1fr)_84px_92px] gap-x-3 items-center m-0 px-4 py-0 text-13 leading-[1.35] text-mute max-480:grid-cols-[20px_minmax(0,1fr)_70px_76px] max-480:gap-x-2 max-480:pl-3 max-480:pr-3 max-389:grid-cols-[18px_minmax(0,1fr)_64px_70px] max-389:gap-x-1.5 [&_span]:text-right [&_span:first-child]:[grid-column:1/3]", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {}),
          HE.cot.can ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: HE.cot.can }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: HE.cot.lau })
        ] }),
        (g.paceOptions || []).filter((o) => !gon2 || o[0] === on).map((o) => {
          const p = L5.find((x) => x.id === o[0]), n = HE.so(o[0]);
          return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
            "button",
            {
              type: "button",
              role: "radio",
              ...{ [gan]: "pace" },
              "data-gv": o[0],
              "aria-checked": on === o[0],
              disabled: !p,
              onClick: (e) => chon(o[0], e.currentTarget),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "gl-ph flex flex-wrap items-center gap-y-1.5 gap-x-2 [&_b]:whitespace-nowrap", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: o[1] }),
                  SAY.rec === o[0] ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("em", { className: "text-13 font-semibold not-italic text-grnI whitespace-nowrap", children: X2.advTag || "App gợi ý" }) : null
                ] }),
                n && HE.cot.can ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "gl-pso text-[15.5px] font-semibold text-right [font-variant-numeric:tabular-nums] max-480:text-[14.5px] max-389:text-[13.5px] max-389:tracking-[-.01em]" + (n.nang ? " nang" : ""), children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "vh", children: HE.cot.can + " " }),
                  n.can
                ] }) : null,
                n ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "gl-pso text-[15.5px] font-semibold text-right [font-variant-numeric:tabular-nums] max-480:text-[14.5px] max-389:text-[13.5px] max-389:tracking-[-.01em]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "vh", children: HE.cot.lau + " " }),
                  n.lau
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: p ? p.sub : (g.paceWhy || {})[o[0]] || "" }),
                p && p.needLine ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "gl-need", children: p.needLine }) : null
              ]
            },
            o[0]
          );
        })
      ] }),
      gon2 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "b-link [border:0] px-0 py-2.5 min-h-11 [font-family:inherit] cursor-pointer underline [text-underline-offset:3px]", "data-gpmore": "", onClick: () => datMo(true), children: X2.paceMore }) : R.dangSp ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "gl-hint", children: X2.doiNhip }) : null,
      !hoi && tl.hpdUp && tl.hpdUp === +R.hpd && tl.pace === R.pace ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "gl-hint", role: "status", children: dien(X2.paceUp, { toithieu: A.goalHm(tl.hpdUp) }) }) : null,
      hoi ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "gl-alt flex flex-wrap gap-3 items-center mt-4.5 px-3.5 py-3 rounded-14 bg-soft2 text-14 gl-pask", role: "group", "aria-label": X2.paceAskT || "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: X2.paceAskT || "Bạn đã có điểm đủ mức này chưa?" }),
          " " + dien(X2.paceAsk, hoi.V)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "btn btn-sm b-r", "data-gpok": hoi.id, onClick: (e) => dat(hoi.id, e.currentTarget), children: X2.paceYes || "Mình đủ điểm" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-gpok": "mid", onClick: (e) => dat("mid", e.currentTarget), children: dien(X2.paceNo || "Chưa có điểm, học {thuong}", hoi.V) })
        ] })
      ] }) : null
    ] });
  }
  function CauSaiKiemTra({ ds, ans }) {
    const W = ds.map((q, i) => ({ q, i, a: ans[i] })).filter((x) => x.a != null && +x.a !== +x.q.a);
    if (!W.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("details", { className: "gt-wrong mx-0 my-2.5 text-left [&_summary]:cursor-pointer [&_summary]:font-semibold [&_summary]:px-0 [&_summary]:py-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("summary", { children: A.uiTx("gtWrong", { n: W.length }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("ol", { children: W.map((x) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("li", { value: x.i + 1, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: x.q.q }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "muted", children: [
          A.uiTx("gtPicked") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("s", { children: x.q.o[x.a] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { children: [
          A.uiTx("gtRight") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: x.q.o[x.q.a] })
        ] })
      ] }, x.i)) })
    ] });
  }
  var coMucThem = (R) => R.addons.some((a) => !a.soon) || !!R.lop;
  function MucThemNua({ S: tl, R, viec }) {
    const thuTu = (G().addons || []).map((x) => x.id), AD = R.addons.filter((a) => !a.soon).sort((x, y) => thuTu.indexOf(x.id) - thuTu.indexOf(y.id));
    if (!AD.length && !R.lop) return null;
    const TX = G().text || {}, LP = viec.lop ? R.lop : null;
    const MT = AD.filter((a) => a.mode), dangOn = MT.find((a) => a.on), cach = A.mentorModes().filter((m) => MT.some((a) => a.mode === m[0])), md = cach.some((m) => m[0] === tl.mmode) ? tl.mmode : dangOn ? dangOn.mode : (cach[0] || [""])[0], chon = (G().text || {}).addOn || "đang chọn", dang = AD.find((a) => a.mode === md);
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      cach.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "sh-seg gl-add-seg mx-0 mt-0 mb-2.5", role: "radiogroup", "aria-label": A.uiTx("mtHow"), children: cach.map((m) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", role: "radio", "data-gmode": m[0], "aria-checked": m[0] === md, onClick: (e) => viec.che(m[0], e.currentTarget), children: [
        dangOn && dangOn.mode === m[0] && m[0] !== md ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { role: "img", title: chon, "aria-label": chon, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "check", s: 14 }) }) : null,
        m[1]
      ] }, m[0])) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "sh-list gl-adds", "data-ga": dang && dang.id || "", children: [
        AD.filter((a) => !a.mode || a.mode === md).map((a) => {
          const kem = a.mode === "month" && R.plan && R.plan.months ? A.mentorKem(R.exam, R.plan.months) : void 0, m = kem || (a.mid ? A.mentorPk(a.mid) : null), T = m && !kem ? A.mentorThanh(a.mode, a.mode === "month" ? R.mentorMax : 0) : null;
          return [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "sh-opt gl-add max-560:flex-wrap" + (a.on ? " on" : ""), children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("input", { type: "checkbox", "data-gadd": a.id, checked: a.on, onChange: (e) => viec.tich(a.id, e.currentTarget.checked, e.currentTarget) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "sh-tx", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("b", { children: [
                  m ? m.name : a.name,
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Html, { h: A.tamMark(m) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: m ? m.sub + (kem && kem.doi ? " " + A.uiTx("mtKemDoi", { thang: kem.doi }) : "") : a.desc })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "sh-price", children: [
                kem && kem.was ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("s", { className: "co-was", children: A.money(kem.was) }) : null,
                a.consult && !a.up ? "Được tư vấn" : A.money(a.price),
                a.up ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: "lên " + A.planName((A.APP_PLANS || []).find((p) => p.id === a.up), R.exam) }) : null
              ] })
            ] }, a.id),
            T ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "sh-mo px-3.5 pt-0.5 pb-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ThanhKeo, { q: "gmq", moc: T.moc, nay: Math.min(a.qty, T.moc.length), chu: T.chu, nhan: T.nhan, vach: T.vach, tha: (v) => viec.keo(a, v) }) }, a.id + ":n") : null
          ];
        }),
        LP ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "sh-opt gl-add max-560:flex-wrap" + (R.pace === "lop" ? " on" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("input", { type: "checkbox", "data-glop": "", checked: R.pace === "lop", onChange: (e) => viec.lop(e.currentTarget.checked, e.currentTarget) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "sh-tx", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: TX.lopT }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: [dien(TX.lopS, { buoi: LP.sessions, tuan: A.lauTx(LP.weeks), phut: LP.selfMin }), (G().paceNeed || {})[LP.cid] && dien(TX.paceNeedLine, { dauvao: G().paceNeed[LP.cid] }) + "." || ""].filter(Boolean).join(" ") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "sh-price", children: LP.fee ? A.money(LP.fee) : "Được tư vấn" })
        ] }) : null
      ] })
    ] });
  }

  // man/tu-van/BoTuVan.tsx
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var TV = () => A.tuVan;
  var X = () => G().text || {};
  function KiemTra({ ex, trang, lam, dung }) {
    const D = TV().de, v = D.nay(ex), T = G().test || {}, QS = D.cau(v), BO = D.bo(ex), de = BO.find((x) => x.id === v.set), n = Object.keys(v.ans).length;
    const thay = () => {
      setTimeout(() => {
        const x = [...document.querySelectorAll(".gl-tres, .gl-tq")].find((e) => e.offsetParent);
        if (x && x.getBoundingClientRect().top < 70) x.scrollIntoView({ behavior: muot(), block: "center" });
      }, 30);
      if (trang) setTimeout(() => scrollTo(0, 0), 0);
    };
    if (v.done) {
      const L5 = D.muc(v);
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-tres", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "check", s: 13 }),
          ` Đúng ${D.dung(v)}/${QS.length} câu`
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { children: dien(T.resTitle || "Bạn nên bắt đầu từ mức {muc}", { muc: L5[1] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "muted", children: T.resNote || "App ước tính từ bài ngắn về ngữ pháp, từ vựng và đọc, chưa có phần nghe, nói, viết. Nếu muốn chắc hơn, bạn làm một đề Thi thử đủ 4 kỹ năng nhé." }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CauSaiKiemTra, { ds: QS, ans: v.ans }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-acts flex flex-wrap gap-2.5 mt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn b-r", "data-gtuse": L5[0], onClick: () => dung(L5[0]), children: T.useBtn || "Dùng kết quả này" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "button",
            {
              type: "button",
              className: "btn b-o",
              "data-gtredo": "",
              onClick: (e) => lam(e.currentTarget, () => {
                D.moi(ex, v.set);
                thay();
              }),
              children: BO.length > 1 ? T.redoBtn || "Làm đề khác" : T.redoOne || "Làm lại"
            }
          )
        ] })
      ] });
    }
    const rieng = String(de && de.exam || "").toUpperCase() === ex.toUpperCase(), da = `Đã làm ${n}/${QS.length} câu`;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: trang ? "gl-intro" : "muted gl-tintro mx-0 mt-1 mb-1.5 text-14", children: [
        dien(T.intro, { n: QS.length, phut: T.minutes || 5 }),
        BO.length > 1 && rieng ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag t-gray", children: dien(T.setTag || "Đề {so}/{tong}", { so: BO.indexOf(de) + 1, tong: BO.length }) })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("ol", { className: "gl-tq [list-style:none] m-0 p-0 grid gap-3" + (trang ? "" : " in"), children: QS.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { className: trang ? "card pad" : "px-0 py-3 [border-top:1px_solid_var(--line)] first:[border-top:0]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: i + 1 + "." }),
          " " + q.q
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-opts", role: "radiogroup", "aria-label": "Câu " + (i + 1), children: q.o.map((o, j) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "button",
          {
            type: "button",
            role: "radio",
            "data-gt": i,
            "data-gtv": j,
            "aria-checked": v.ans[i] === j,
            onClick: (e) => lam(e.currentTarget, () => {
              v.ans[i] = j;
              D.luu(v);
            }),
            children: o
          },
          j
        )) })
      ] }, i)) }, v.set),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-tbar sticky bottom-3 flex justify-between items-center gap-3 mt-3.5 max-1023:bottom-[calc(8px_+_var(--tabh,0px))] max-1023:z-5" + (trang ? " card pad" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: da }),
        trang ? null : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "vh", "aria-live": "polite", children: da }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "button",
          {
            type: "button",
            className: "btn " + (n < QS.length ? "b-o" : "b-r"),
            "data-gtdone": "",
            disabled: n < QS.length,
            onClick: (e) => lam(e.currentTarget, () => {
              v.done = true;
              D.luu(v);
              thay();
            }),
            children: T.doneBtn || "Xem kết quả"
          }
        )
      ] })
    ] });
  }
  function TrinhDo({ M, R, B, lam }) {
    const S = M.S, T = G().test || {}, ex = R.exam, LD = A.goalState.ladder(ex), bac = (x) => LD.findIndex((l) => l[0] === x), coDe = TV().de.co(ex);
    if (S.nowMode === "test")
      return B.cho === "kiem-tra" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "muted max-1023:hidden", children: T.sideNote || "Bạn làm bài ở khung bên phải, làm xong là có gợi ý ngay." }),
        S.tested ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn btn-sm b-o mx-0 mt-1.5 mb-0", "data-gtkeep": "", onClick: (e) => lam(e.currentTarget, () => M.giuKetQuaCu()), children: T.keepBtn || "Giữ kết quả cũ" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-tin hidden max-1023:block max-1023:w-full max-1023:mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(KiemTra, { ex, lam, dung: (m) => lam(null, () => M.dungKetQua(m)) }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-wrap gap-2.5 items-center p-3 rounded-12 bg-soft2 text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "check", s: 13 }),
          " Kết quả: " + (LD.find((l) => l[0] === S.tested) || [, S.tested])[1]
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-gtagain": "", onClick: (e) => lam(e.currentTarget, () => M.lamLaiKiemTra()), children: T.againBtn || "Làm lại bài kiểm tra" })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        Chon,
        {
          q: "now",
          ds: LD.filter((l) => !B.biet.dich || bac(R.goal) < 0 || bac(l[0]) < bac(R.goal) || B.biet.nay && l[0] === R.now).map((l) => [l[0], l[1]]),
          nay: B.biet.nay ? R.now : "",
          bam: (v, nut) => lam(nut, () => M.traLoi("now", v))
        }
      ),
      coDe ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "gx-test gl-testc mt-2.5 pr-3.5 pl-2.5 py-2.5 gap-3 min-h-14 [&_b]:text-15 [&_b]:leading-[1.35] [&_small]:mt-0.25 [&_small]:text-mute", "data-gq": "nowMode", "data-gv": "test", onClick: (e) => lam(e.currentTarget, () => M.traLoi("nowMode", "test")), children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "gx-test-ic flex-none w-11 h-11 rounded-12 bg-card grid place-items-center text-redI", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "test", s: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: S.tested ? T.redoBtn || "Làm đề khác" : T.cardT || "Chưa chắc trình độ?" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: dien(T.cardS, { n: TV().de.cau(M.de()).length, phut: T.minutes || 5 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "next", s: 18 })
      ] }) : null,
      coDe && (G().hint || {}).now ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "gl-hint", children: (G().hint || {}).now }) : null
    ] });
  }
  var them = (L5, v) => (v > 0 && !L5.includes(v) ? L5.concat(v) : L5).sort((a, b) => a - b);
  function NgayThi({ M, lam }) {
    const S = M.S, g = G(), moc = them((g.whenWeeks || [4, 8, 13, 26]).map(Number).filter((x) => x > 0), S.whenMode === "range" ? +(S.when || 0) : 0), con2 = TV().tuan(S);
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        Chon,
        {
          q: "whenPick",
          ds: moc.map((w) => [w, A.goalWhenTx(w)]).concat([["date", g.whenDate || "Chọn ngày"], ["none", g.whenNone || "Chưa có lịch"]]),
          nay: S.whenMode === "range" ? +(S.when || 0) : S.whenMode || "",
          n: 3,
          bam: (v, nut) => lam(nut, () => M.traLoi("whenPick", v))
        }
      ),
      S.whenMode === "date" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "input",
          {
            type: "date",
            className: "text-16 min-h-11 px-3 py-0 rounded-12 border-[1.5px] border-line bg-card text-ink max-w-65",
            id: "gl-date",
            value: S.date || "",
            min: A.today(),
            "aria-label": "Ngày thi",
            onChange: (e) => {
              const o = e.currentTarget;
              lam(o, () => M.ngayThi(o.value));
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "gl-hint", children: !S.date ? "Chọn ngày thi bạn đã đăng ký." : con2 < 0 ? "Ngày này đã qua, bạn chọn lại ngày thi sắp tới nhé." : `Còn khoảng ${A.goalWhenTx(con2)} tới ngày thi.` })
      ] }) : S.whenMode === "none" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "gl-hint", children: "App tính theo số giờ bạn chọn và để dành sẵn thời gian ôn. Khi có ngày thi, bạn quay lại chọn để app tính sát hơn." }) : (g.hint || {}).when ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "gl-hint", children: (g.hint || {}).when }) : null
    ] });
  }
  var chang = (R, c) => TV().chang(c.id, c.id === (R.courses[0] || {}).id ? R.nowFrom : "");
  function SoThang({ M, R, lam, coLoiKhuyen }) {
    const P = R.plan || {}, co = R.courses.filter((c) => c.owned).map((c) => chang(R, c)), dangCo = co.join(", ");
    const nutToiUu = R.own ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-optrow flex items-center gap-2 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gbest": "", onClick: (e) => lam(e.currentTarget, () => M.theoGoiY()), children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "sparkle", s: 14 }),
      " " + (X().optBtn || "Theo gợi ý tối ưu")
    ] }) }) : null;
    if (R.byMonth && !R.cls) {
      const MX = R.plans.length, kem = R.kemMarks || null, MS = kem || Array.from({ length: MX }, (_, i) => i + 1), m = P.months || R.needMonths, gia2 = (x) => TV().giaThang(x, R.exam, R.goal), giaT = (x) => (kem ? A.comboPrice(G(), R.exam, x) : 0) || gia2(x), E = P.early && A.early(), uuDai = kem ? "" : A.campLine(m, R.exam, gia2, "months", R.goal, false, R.needMonths), hienUuDai = !!uuDai && (!coLoiKhuyen || A.campLive(R.exam).length > 0 || m === R.sugMonths && !/camp-l trong/.test(uuDai)), N = A.moNeedOf(R);
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          ThanhKeo,
          {
            q: "months",
            moc: MS,
            nay: m,
            chu: (x) => x + " tháng · " + A.money(giaT(x)),
            nhan: "Số tháng học",
            vach: A.moMarks(MS, "tháng", !!kem),
            goiY: R.sugMonths,
            tha: (x) => lam(null, () => M.goi("mo:" + x))
          },
          kem ? "kem" : "app"
        ),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "gl-note", children: [
          coLoiKhuyen ? A.endLine(R.exam, m, A.moHet(R, m, A.UI_TEXT.gxMoEnd, A.UI_TEXT.gxMoEndT)) : A.moFit(m, N) || A.moTier(),
          E ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: ` ${E.label}: giảm thêm ${E.moPct}% (${A.money(P.pre || 0)} còn ${A.money(P.price || 0)}).` }) : null
        ] }),
        kem ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-note", children: A.uiTx("mtKemMoc", { ds: kem.join(", ") }) }) : hienUuDai ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: uuDai }) : null,
        nutToiUu
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      R.cls ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "sh-list", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "sh-opt on", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "sh-tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: ((A.UI_TEXT || {}).gfClsT || "Lớp cấp tốc") + " " + TV().tenMuc(R.cls.cid) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: `${R.courses[0].sessions} buổi trực tuyến có giáo viên, ${R.perWeek} buổi mỗi tuần, tự học thêm ${R.cls.selfMin} phút mỗi ngày` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "sh-price", children: R.cls.fee ? A.money(R.cls.fee) : "Được tư vấn" })
      ] }) }) : R.done ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-note", children: (X().doneT || "Bạn đã học hết các bài của chặng này") + ", không cần mua thêm." }) : !R.plans.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-note", children: `Bạn đã có đủ phần lộ trình ${dangCo} nên không cần mua thêm. Nếu muốn học xong sớm hơn, bạn chọn thêm cách ở phần gợi ý.` }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        co.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-note", style: { margin: "0 0 8px" }, children: `Đã có phần lộ trình ${dangCo} nên app không tính tiền phần này.` }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "sh-list", children: R.plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "sh-opt" + (P.id === p.id ? " on" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("input", { type: "radio", name: "gl-plan", "data-gplan": p.id, checked: P.id === p.id, onChange: (e) => lam(e.currentTarget, () => M.goi(p.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "sh-tx", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("b", { children: [
              p.bundle ? A.planName((A.APP_PLANS || []).find((x) => x.id === p.id), R.exam) : (p.n > 1 ? p.n + " khóa lẻ " : "Khóa lẻ ") + p.months + " tháng",
              p.id === R.suggestedPlan ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("i", { className: "sh-best not-italic text-12 font-bold px-2 py-0.5 ml-1.5 rounded-full bg-grnT text-grnI [vertical-align:2px] whitespace-nowrap inline-flex items-center gap-1", children: "App gợi ý" })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: p.bundle ? `Cả lộ trình ${R.exam}, hạn chung ${p.months} tháng` : `${p.n > 1 ? "Mỗi khóa hạn riêng " : "Hạn "}${p.months} tháng` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "sh-price", children: A.money(p.price) })
        ] }, p.id)) })
      ] }),
      nutToiUu
    ] });
  }
  function CacCau({ M, R, B, lam }) {
    const g = G(), Q = g.q || {}, H = g.hint || {}, S = M.S, GS = A.goalState, LD = GS.ladder(R.exam), bac = (x) => LD.findIndex((l) => l[0] === x), XS = TV().kyThi(), tran = +(g.mHpdCap || 0) > 0 ? +g.mHpdCap : 3, gio2 = them((g.hpdOptions || [0.5, 1, 1.5, 2, 3]).map(Number).filter((x) => x > 0 && x <= tran), +(S.hpd || 0)), tl = (q) => (v, nut) => lam(nut, () => M.traLoi(q, v));
    const L5 = [
      [
        Q.exam,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          XS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Chon, { q: "exam", ds: XS.map((e) => [e, e]), nay: R.exam, bam: tl("exam") }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: R.exam }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: A.afiNote ? A.afiNote(R.exam) : "" })
        ] })
      ],
      [
        Q.goal,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          Chon,
          {
            q: "goal",
            ds: GS.goals(R.exam).map((x) => [x[0], x[0], x[1]]),
            nay: B.biet.dich ? R.goal : "",
            tat: (v) => bac(v) >= 0 && bac(v) <= bac(R.now),
            bam: tl("goal")
          }
        )
      ],
      [
        Q.now,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-pick flex flex-col gap-2.5", children: [
          TV().de.co(R.exam) && S.nowMode === "test" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "sh-seg", role: "radiogroup", children: [
            ["self", "Tự chọn"],
            ["test", "Làm bài kiểm tra"]
          ].map(([v, t8]) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", role: "radio", "data-gq": "nowMode", "data-gv": v, "aria-checked": S.nowMode === v, onClick: (e) => tl("nowMode")(v, e.currentTarget), children: t8 }, v)) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(TrinhDo, { M, R, B, lam })
        ] })
      ],
      [
        Q.when,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-pick flex flex-col gap-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(NgayThi, { M, lam }) })
      ],
      [
        Q.hpd,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Chon, { q: "hpd", ds: gio2.map((h) => [h, A.goalHpdTx(h)]), nay: +(S.hpd || 0), n: 5, bam: tl("hpd") }),
          H.hpd ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "gl-hint", children: dien(H.hpd, { ngay: R.days }) }) : null
        ] })
      ]
    ];
    return L5.map(([ten, than], i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-q", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("h3", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: i + 1 }),
        ten || ""
      ] }),
      than
    ] }, i));
  }
  function DuongTuan({ R }) {
    const RW = R.cls ? R.weeks : R.ownW || R.weeks, span = Math.max(RW, R.W || 0) || 1, con2 = (c) => c.sessions - (c.doneN || 0), tuHoc = R.courses.reduce((s, c) => s + (c.cls ? 0 : con2(c)), 0) || 1, appW = RW * (R.appH / Math.max(1, R.appH + R.mockH)), pt = (w) => (w / span * 100).toFixed(2) + "%";
    const D = R.courses.map((c) => ({
      w: c.cls ? Math.ceil(c.sessions / R.perWeek) : appW * con2(c) / tuHoc,
      cls: c.cls ? "gv" : "app",
      t: chang(R, c),
      d: (c.doneN ? "còn " + con2(c) : c.sessions) + (c.cls ? " buổi" : " bài" + (c.owned ? " · đã có" : c.content ? "" : " · sắp mở"))
    }));
    if (R.mocks > 0) D.push({ w: Math.max(0.3, RW - D.reduce((s, x) => s + x.w, 0)), cls: "de", t: "Luyện đề", d: R.mocks + " đề" });
    if (R.W > RW) D.push({ w: R.W - RW, cls: "free", t: "Ôn", d: "dự phòng" });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-road relative flex gap-0.75 h-11.5 rounded-10 overflow-hidden", children: [
        D.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-s-" + x.cls, style: { flex: `0 0 calc(${pt(x.w)} - 3px)` }, title: x.t + ": " + x.d, children: x.w / span > 0.18 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: x.t }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: x.d })
        ] }) : null }, i)),
        R.W ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("i", { className: "absolute top-0 bottom-0 w-0.5 bg-ink", style: { left: `calc(${pt(R.W)} - 1px)` } }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-axis relative h-5 mt-1 text-12 text-faint [&_span]:absolute [&_span]:left-0 [&_span]:whitespace-nowrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Hôm nay" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "span",
          {
            className: "gl-end" + (R.W ? " gl-ex" : ""),
            style: R.W && R.W / span <= 0.8 ? { left: pt(R.W), transform: "translateX(-50%)" } : { right: 0 },
            children: R.W ? "Thi · " + A.goalWhenTx(R.W) + " nữa" : "Xong · " + A.lauR(R)
          }
        )
      ] })
    ] });
  }
  var IcLienHe = () => A.muaOn() ? null : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "chat", s: 18 }),
    " "
  ] });
  function KetQuaTuVan({ M, R, lam, nhan }) {
    const KN = A.goalState.khuyen(M.S), muaTx = !A.muaOn() ? A.uiTx("tvBtn") : R.cls ? "Đăng ký lớp" : (R.plan || {}).months ? A.uiTx("gxBuy", { thang: R.plan.months }) : "Mua gói này", muaDuoc = !!(R.cls || R.cart.items.length || R.cart.mentor);
    if (R.done)
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: X().doneT || "Bạn đã học hết các bài của chặng này" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-why", children: X().doneS || "Bạn có thể làm lại các câu sai, hoặc chọn mức cao hơn ở câu 2." }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-sec mt-5 gl-buy", children: [
          R.totalPrice ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-total grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2.5 mt-3 max-559:gap-1.5 max-559:[&_div]:p-2", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: A.money(R.totalPrice) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "tổng tiền" })
          ] }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-acts flex flex-wrap gap-2.5 mt-3", children: [
            muaDuoc ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "btn b-r", "data-gbuy": "", onClick: () => M.mua(), children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IcLienHe, {}),
              muaTx
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "btn " + (muaDuoc ? "b-o" : "b-r"), href: "#/luyen-tap", children: X().doneBtn2 || "Vào Luyện tập" })
          ] })
        ] })
      ] });
    const g = G(), P = R.plan || {}, SAY = A.goalSay(R, g), HE = A.goalHead(R, g, A.goalSoon(R)), theToc = coTheTocDo(R), C = R.courses, co = C.some((c) => c.owned), L5 = A.goalLeft(R), LT = A.goalLeftTx, cuaMinh = !!L5 && L5.st !== "khac", muaL = !L5 || !A.muaOn() ? muaTx : L5.st === "khac" ? LT("buy", { kythi: R.exam }) : L5.st === "du" ? LT("extra") : LT("renew", { thang: P.months || L5.thang });
    const nutNhan = (cls, k) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn " + cls, "data-gaccept": "", onClick: nhan, children: LT(k) });
    const don = A.ordFor ? A.ordFor(R.exam) : null;
    const nutMua = (cls) => don ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn " + cls, "data-ordwait": don.oid, children: A.uiTx("ordSee") }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "btn " + cls, "data-gbuy": "", onClick: () => M.mua(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(IcLienHe, {}),
      muaL
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: A.ordSaid && A.ordSaid() && A.ordCard ? A.ordCard() : "" }),
      KN ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
        KhuyenChonGoi,
        {
          K: KN,
          doi: (d, nut) => lam(nut, () => M.doiTheo(d)),
          hoanTac: M.S.undo ? (nut) => lam(nut, () => M.hoanTac()) : null
        }
      ) : null,
      L5 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-left flex gap-2.5 items-start mx-0 mt-3.5 mb-0 px-3.5 py-3 rounded-14 bg-soft2 text-15 leading-[1.5] [&.ok]:bg-grnT [&_p]:m-0 [&>svg]:flex-none [&>svg]:mt-0.5 [&>svg]:text-acI " + (L5.tre && L5.st !== "het" ? "" : { du: "ok", thieu: "low", het: "low", khac: "" }[L5.st]), role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "clock", s: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { children: L5.cau }),
          L5.nhanh ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "gl-lf mt-1.5! text-14", children: [
            L5.nhanh + " ",
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn b-link", "data-gq": "hpd", "data-gv": L5.gio, onClick: (e) => lam(e.currentTarget, () => M.traLoi("hpd", String(L5.gio))), children: LT("nhanhBtn", { gio: A.goalHm(L5.gio) }) })
          ] }) : null
        ] })
      ] }) : null,
      theToc ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(TheTocDo, { S: M.S, R, gan: "data-gq", chon: (v, nut) => lam(nut, () => M.tocDo(v)), dat: (v, nut) => lam(nut, () => M.datTocDo(v)) }) : null,
      R.cls || R.done || R.plans.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-sec mt-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h3", { children: R.cls ? X().classFee || "Học phí lớp" : L5 && L5.st !== "khac" ? X().planTitleH : X().planTitle }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SoThang, { M, R, lam, coLoiKhuyen: !!KN })
      ] }) : null,
      coMucThem(R) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-sec mt-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("h3", { children: [
          X().addTitle,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: A.addonTipBtn ? A.addonTipBtn(R.exam) : "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          MucThemNua,
          {
            S: M.S,
            R,
            viec: {
              che: (m, nut) => lam(nut, () => M.xemCach(m)),
              tich: (id, coT, nut) => lam(nut, () => M.themBot(id, coT)),
              keo: (a, n) => lam(null, () => M.soLuong(a, n)),
              lop: (coT, nut) => lam(nut, () => M.lop(coT))
            }
          }
        )
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-sec mt-5 gl-buy", children: [
        cuaMinh && !muaDuoc ? null : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-total grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2.5 mt-3 max-559:gap-1.5 max-559:[&_div]:p-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: R.totalPrice ? A.money(R.totalPrice) : R.cls ? "Được tư vấn" : "0đ" }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: R.soonOn.length ? "chưa gồm phần sắp có" : !R.totalPrice && co ? "đã có khóa" : "tổng tiền" })
          ] }),
          !R.cls && P.months ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: P.months + " tháng" }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: X().buyMo || "thời hạn học" })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-acts flex flex-wrap gap-2.5 mt-3", children: [
          cuaMinh ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            L5.st === "du" ? nutNhan("b-r", "accept") : null,
            muaDuoc ? nutMua(L5.st === "du" ? "b-o" : "b-r") : null,
            L5.st === "thieu" ? nutNhan("b-o", "acceptLow") : null
          ] }) : muaDuoc ? nutMua("b-r") : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "btn b-r", href: "#/khoa-hoc/" + C[0].id, children: "Vào học" }),
          A.consultOn() && (A.muaOn() || don || !muaDuoc) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "btn b-o", "data-gconsult": "", onClick: () => M.hoiTuVan(), children: A.consultZalo() ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: A.muaOn() ? "zalo" : "chat", s: 16 }),
            " " + (A.muaOn() ? A.consultCfg().zaloBtn || "Nhắn Zalo tư vấn" : A.uiTx("tvBtn"))
          ] }) : A.consultCfg().title || "Hỏi tư vấn trước" }) : null
        ] }),
        R.renew && !R.byMonth ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-note", children: dien(X().renewNote || "Chặng {chang} của bạn còn {ngay} ngày, chưa đủ để học hết, nên app tính thêm thời gian cho chặng này.", {
          chang: TV().cacChang(R.renew),
          ngay: R.renew.map((c) => c.left).join(", ")
        }) }) : null,
        R.planShort && !R.byMonth ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-note", children: `Lộ trình của bạn dài hơn gói này khoảng ${R.planShort} tháng, nên khi gần hết hạn, bạn sẽ cần gia hạn thêm.` }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("details", { className: "gl-more mt-5 [border-top:1px_solid_var(--line)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("summary", { children: [
          X().moreT,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "down", s: 18 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-sub mx-0 mt-1 mb-0 text-17 font-semibold leading-[1.35]", children: HE.sub }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-why", children: R.cls || R.doneN ? SAY.hours : HE.big }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DuongTuan, { R }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-wrap gap-y-1 gap-x-4.5 mt-2 text-14 text-mute", children: [
          C.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
            C.length > 1 && A.curBtn(c.id) ? chang(R, c) + " " : null,
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: A.curBtn(c.id) })
          ] }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: A.curCmp(R.speeds[0].cid) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(KhaNangDat, { R }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-note", children: dien(R.cls && X().noteCls || X().note, { hb: R.cls ? so(R.hb) : R.hbs.map(so).join(" đến "), hd: so(R.hd) }) })
      ] })
    ] });
  }
  function BoTuVan({ M, nhan }) {
    useDuLieu();
    const R = M.xem();
    if (!R.ok) return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "card pad", children: "Chưa có khóa nào để gợi ý." });
    const B = M.buoc(R), T = G().test || {}, lam = (nut, f) => {
      f();
      M.S.nhap = 1;
      veLai(nut);
    }, xong = !B.cho, L5 = xong ? A.goalLeft(R) : null, choDon = xong && A.ordFor ? A.ordFor(R.exam) : null, conLai = choDon ? A.uiTx("ordWaitTitle").toLowerCase() : !L5 || L5.st === "khac" ? "" : L5.tre ? L5.conNgay ? A.goalLeftTx("miniTre", { con: L5.conNgay }) : "" : L5.st === "du" ? A.goalLeftTx("miniTre", { con: L5.conNgay }) : L5.st === "thieu" ? A.goalLeftTx("mini", { thieu: L5.thieuNgay, thieuT: A.lauNgay(L5.thieuNgay) }) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-4.5 [align-items:start] max-1023:grid-cols-[minmax(0,1fr)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "card gl-qs", "aria-label": "Câu hỏi", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CacCau, { M, R, B, lam }),
          xong ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "gl-mini hidden max-1023:w-full max-1023:[border:0] max-1023:[font-family:inherit] max-1023:text-left max-1023:cursor-pointer max-1023:sticky max-1023:bottom-[calc(8px_+_var(--tabh,0px))] max-1023:z-4 max-1023:[box-shadow:var(--shadow)] max-1023:flex max-1023:justify-between max-1023:gap-2.5 max-1023:mx-0 max-1023:mt-1 max-1023:mb-3 max-1023:px-3 max-1023:py-2.5 max-1023:rounded-12 max-1023:bg-redT max-1023:text-redI max-1023:text-[13.5px] max-1023:no-underline max-1023:[&_span:first-child]:min-w-0 max-480:[&_svg]:hidden [&_b]:block", "data-gmini": "", onClick: () => M.toiKetQua(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: R.done ? X().doneT : (A.goalState.khuyen(M.S) || { t: A.goalHead(R, G()).big }).t }),
              conLai || (R.totalPrice ? A.money(R.totalPrice) : R.done ? "" : "tư vấn")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
              "Xem gợi ý ",
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "next", s: 14 })
            ] })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "section",
          {
            className: "card gl-res" + (B.cho === "kiem-tra" ? " testing" : B.cho === "chua-du" ? " wait" : ""),
            id: "gl-res",
            "aria-live": B.cho === "kiem-tra" ? void 0 : "polite",
            children: B.cho === "kiem-tra" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-tright max-1023:hidden", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: T.title || "Kiểm tra trình độ" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(KiemTra, { ex: R.exam, lam, dung: (m) => lam(null, () => M.dungKetQua(m)) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-why hidden max-1023:block", children: T.phoneNote || 'Bạn làm bài kiểm tra ở câu 3 phía trên, làm xong thì gợi ý lộ trình sẽ hiện ở đây. Nếu đã biết trình độ của mình, bạn bấm "Tự chọn" nhé.' })
            ] }) : B.cho === "qua-ngay" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: [
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Ngày thi đã qua" }),
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag t-amb", children: "Chọn lại" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "gl-why", children: "Bạn chọn ngày thi sắp tới, hoặc chọn số tháng nếu chưa biết ngày." })
            ] }) : B.cho === "chua-du" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "gl-wait min-h-85 flex flex-col items-center justify-center gap-2.5 text-center max-1023:min-h-55", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: A.cam("happy", 150) }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: X().waitT || "Lộ trình của bạn hiện ở đây" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { children: B.biet.dich ? X().waitNow || "Bạn chọn trình độ hiện tại ở câu 3 nhé." : B.biet.nay ? X().waitGoal || "Bạn chọn mức cần đạt ở câu 2 nhé." : X().waitBoth || "Bạn chọn mức cần đạt và trình độ hiện tại nhé." })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(KetQuaTuVan, { M, R, lam, nhan: nhan || (() => M.nhan()) })
          }
        )
      ] }),
      xong && !R.cls && !R.done ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(KhoiKem1, { ex: R.exam, dau: R.goal, daKiemTra: M.S.nowMode === "test" && !!M.S.tested }) : null
    ] });
  }

  // man/tu-van/may.ts
  var TV2 = () => A.tuVan;
  var coKhoa = (ky) => A.COURSES.some((c) => c && c.owned && (!ky || c.exam === ky));
  var MayTuVan = class {
    constructor(ky) {
      __publicField(this, "S");
      this.S = A.goalState.get();
      const e = ky && TV2().kyThi().find((x) => x.toLowerCase() === ky.toLowerCase());
      if (e && e !== this.S.exam) {
        Object.assign(this.S, { exam: e, goal: TV2().dich(e), now: "" });
        this.boChon();
      }
    }
    /* Đổi câu trả lời thì phần thêm, số tháng tự chọn trước đó không còn đúng */
    boChon() {
      Object.assign(this.S, { picks: null, mmode: "", plan: null });
    }
    daTraLoi(k) {
      this.S.tk = Object.assign({}, this.S.tk, { [k]: 1 });
    }
    /* gw = đầu ra học viên muốn, gOut = đầu ra công thức vừa trả. Trình độ cao thì công thức đẩy đầu ra lên; trình độ về thấp thì phải về đúng mức học viên muốn (Fable bắt được ở form web 22/12/2026) */
    tinh() {
      const S = this.S, goal = S.gOut && S.goal === S.gOut ? String(S.gw) : S.goal, R = A.goalState.run(Object.assign({}, S, { goal }));
      if (R.ok) {
        S.exam = R.exam;
        S.gw = goal;
        S.goal = S.gOut = R.goal;
        if (S.nowMode !== "test") S.now = R.now;
      }
      return R;
    }
    /* Mỗi lần vẽ: tính lại rồi lưu. Bài kiểm tra vừa bị tắt trong admin thì về Tự chọn */
    xem() {
      let R = this.tinh();
      if (R.ok && this.S.nowMode === "test" && !TV2().de.co(R.exam)) {
        this.S.nowMode = "self";
        R = this.tinh();
      }
      if (R.ok) TV2().luu(this.S);
      return R;
    }
    /* Chỉ hiện kết quả khi học viên đã nói mức cần đạt và trình độ hiện tại (anh 22/12/2026: "vừa vô lại thấy 7 tuần"; docs/10 mục 50). Khóa đã mua thì biết sẵn mức cần đạt */
    buoc(R) {
      const S = this.S, tk = S.tk || {}, dich = !!(tk.goal || coKhoa(R.exam) || A.goalState.goals(R.exam).length < 2), nay = !!(tk.now || S.nowMode === "test" && S.tested || A.startOf(R.exam));
      return {
        biet: { dich, nay },
        cho: S.nowMode === "test" && (!S.tested || S.tOpen) ? "kiem-tra" : TV2().tuan(S) < 0 ? "qua-ngay" : dich && nay ? "" : "chua-du"
      };
    }
    /* ---------- Trả lời ---------- */
    traLoi(cau, v) {
      const S = this.S;
      let q = cau;
      if (q === "whenPick") {
        if (/^\d/.test(v)) {
          S.whenMode = "range";
          q = "when";
        } else q = "whenMode";
      }
      S.pAsk = "";
      S[q] = /^(hpd|when)$/.test(q) ? +v : v;
      if (q === "when") S.whenAt = A.today();
      S.undo = null;
      if (q === "exam" || q === "goal") S.gOut = "";
      this.daTraLoi(q === "whenMode" ? "when" : q);
      if (q === "exam") {
        delete S.tk.goal;
        delete S.tk.now;
      }
      if (/^(exam|goal|now|nowMode|focus)$/.test(q)) this.boChon();
      if (q === "exam" && coKhoa()) {
        const pf = A.store.get().profile || {}, d = (A.focusExam() === v ? pf.examDate : (pf.examDates || {})[v]) || "", sap = d > A.today();
        S.whenMode = sap ? "date" : "none";
        S.date = sap ? d : "";
        if (sap) S.tk.when = 1;
        else delete S.tk.when;
      }
      if (q === "exam") Object.assign(S, { goal: TV2().dich(v), now: "", tested: "", tOpen: false });
      if (q === "exam" || q === "goal" || q === "hpd") TV2().vaoHoSo(S, q);
      if (q === "now") {
        TV2().luu(S);
        if (A.startNeed(S.exam)) A.startAdopt(S.exam);
        else setTimeout(() => A.startOffer(S.exam), 50);
      }
    }
    ngayThi(v) {
      this.S.date = v;
      this.daTraLoi("when");
      if (TV2().tuan(this.S) > 0) TV2().vaoHoSo(this.S, "date");
    }
    /* Có đầu vào riêng thì hỏi trước, chưa đổi lộ trình */
    /* Lớp Cấp tốc có giáo viên: tích thì học theo lớp, bỏ tích thì về tốc độ app gợi ý */
    lop(co) {
      if (co) A.goalState.paceSet(this.S, "lop");
      else Object.assign(this.S, { pace: "", paceFor: "", picks: null, plan: null });
    }
    tocDo(id) {
      TV2().chonTocDo(this.S, this.tinh(), id);
    }
    datTocDo(id) {
      TV2().datTocDo(this.S, id);
    }
    /* ---------- Bài kiểm tra trình độ làm ngay trong form ---------- */
    de() {
      return TV2().de.nay(this.S.exam);
    }
    lamLaiKiemTra() {
      this.de();
      this.S.tOpen = true;
    }
    giuKetQuaCu() {
      this.S.tOpen = false;
    }
    dungKetQua(muc) {
      Object.assign(this.S, { tested: muc, now: muc, tOpen: false });
      this.daTraLoi("now");
      this.boChon();
      TV2().de.daDung(this.S.exam);
      setTimeout(() => {
        if (innerWidth < 1024) this.toiKetQua();
      }, 50);
    }
    toiKetQua() {
      const x = document.getElementById("gl-res");
      if (x) x.scrollIntoView({ behavior: muot(), block: "start" });
    }
    /* ---------- Số tháng, phần chọn thêm ---------- */
    /* Nút "Theo gợi ý tối ưu" (anh 22/12/2026): một lần bấm chọn phần thêm theo cách học (GOAL.auto, autoTo) và số tháng nên mua (needMonths); có Hoàn tác. Chỉnh tay thì nút hiện lại */
    theoGoiY() {
      const S = this.S, a = this.tinh().adv;
      S.undo = this.nho();
      if (a && a.pace && a.kind !== "free" && a.pace !== "rush" && a.pace !== this.tinh().pace) S.paceFor = "";
      this.boChon();
    }
    nho() {
      const { picks = null, plan = null, mq, mmode, hpd, pace, paceFor, whenMode, when, whenAt, date } = this.S;
      return { picks, plan, mq, mmode, hpd, pace, paceFor, whenMode, when, whenAt, date };
    }
    /* Bấm một phương án ở lời khuyên (A.goalAdvise): đổi đúng các câu trong set, có Hoàn tác. Trả false khi tốc độ mới còn phải hỏi điểm đầu vào */
    doiTheo(d) {
      const S = this.S, cu = this.nho();
      if (d.pace) {
        const giu = { picks: S.picks, mmode: S.mmode };
        if (d.pace === this.tinh().pace) TV2().datTocDo(S, d.pace);
        else if (!TV2().chonTocDo(S, this.tinh(), d.pace)) return false;
        Object.assign(S, giu);
      }
      if (d.weeks) {
        Object.assign(S, { whenMode: "range", when: d.weeks, whenAt: A.today() });
        this.daTraLoi("when");
      }
      if (d.hpd) {
        S.hpd = d.hpd;
        this.daTraLoi("hpd");
        TV2().vaoHoSo(S, "hpd");
      }
      if ("plan" in d) S.plan = d.plan;
      if (d.picks) {
        S.picks = d.picks;
        S.mq = Object.assign({}, S.mq, d.qty);
        S.mmode = "";
      }
      S.undo = cu;
      return true;
    }
    hoanTac() {
      if (this.S.undo) Object.assign(this.S, this.S.undo);
      this.S.undo = null;
    }
    goi(ma) {
      this.S.plan = ma;
      this.S.undo = null;
    }
    xemCach(mode) {
      this.S.mmode = mode;
    }
    themBot(id, co) {
      const R = this.tinh(), cung = (x) => ((G().addons || []).find((y) => y.id === x) || { grp: "" }).grp, nhom = cung(id);
      let L5 = R.picks.slice();
      if (co) L5 = L5.filter((x) => !nhom || cung(x) !== nhom).concat(id);
      else L5 = L5.filter((x) => x !== id);
      this.S.picks = R.addons.map((x) => x.id).filter((x) => L5.includes(x));
      this.S.undo = null;
    }
    /* kéo số ngày, tuần, tháng Mentor là chọn luôn gói đó */
    soLuong(a, n) {
      const R = this.tinh();
      this.S.mq = Object.assign({}, this.S.mq, { [a.id]: n });
      this.S.mmode = a.mode;
      this.S.undo = null;
      this.S.picks = R.picks.filter((id) => (R.addons.find((x) => x.id === id) || { grp: void 0 }).grp !== a.grp).concat(a.id);
    }
    /* ---------- Nhận lộ trình, mua, hỏi tư vấn viên ---------- */
    nhan() {
      const R = this.tinh(), S = this.S, pf = A.store.get().profile, cu = A.focusExam();
      S.nhap = 0;
      TV2().luu(S);
      if (cu && cu !== R.exam) {
        pf.examDates = Object.assign({}, pf.examDates, { [cu]: pf.examDate || "" });
        pf.examDate = S.whenMode === "date" ? S.date : "";
      }
      TV2().vaoHoSo(S, "buy");
      A.setFocus(R.exam);
      A.startAdopt(R.exam);
      A.toast(A.goalLeftTx("done", { kythi: R.exam, muc: R.goal }), { day: 1 });
      A.loc.hash = "#/khoa-hoc";
    }
    mua() {
      const R = this.tinh();
      if (R.cls) {
        const lop = TV2().tenMuc(R.cls.cid);
        TV2().hoi(R, "Đăng ký lớp cấp tốc " + lop, { ask: A.uiTx("zmClsAsk", { lop }) });
      } else if (!A.muaOn()) {
        const lo = `lộ trình ${R.exam} ${R.goal}`;
        TV2().hoi(R, lo, { ask: A.uiTx("tvAsk", { goi: lo }), end: A.uiTx("tvEnd") });
      } else {
        TV2().vaoHoSo(this.S, "buy");
        A.checkout(R.cart);
      }
    }
    hoiTuVan() {
      const R = this.tinh();
      TV2().hoi(R, A.consultZalo() ? `lộ trình ${R.exam} ${R.goal}` : A.consultCfg().title || "Hỏi tư vấn trước");
    }
  };

  // man/khoa-hoc/tranh.tsx
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
  var XANH = "var(--grn)";
  var LA = "#7CCB8F";
  var THAN = "#9A6B43";
  var DAT = "#CDE9D3";
  function CayChang({ i, n }) {
    const k = n < 2 ? 3 : Math.min(3, Math.round(i * 3 / (n - 1)));
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("svg", { viewBox: "0 0 48 52", width: "100%", height: "100%", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ellipse", { cx: "24", cy: "50", rx: 12 + k * 3, ry: "2.5", fill: DAT }),
      k === 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M24 50V36", stroke: XANH, strokeWidth: "2.6", strokeLinecap: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M24 39c-1-8-7-10-13-9 1 7 6 10 13 9z", fill: LA }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M24 36c0-8 5-12 13-12 0 8-5 13-13 12z", fill: XANH })
      ] }) : k === 1 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M24 50V30", stroke: THAN, strokeWidth: "3.2", strokeLinecap: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "24", cy: "23", r: "11", fill: XANH }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "20", cy: "19", r: "4.5", fill: LA }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M24 42c4 0 7-2 8-6-5 0-8 2-8 6z", fill: LA })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M24 50V28M24 38l-6-6M24 36l6-6", stroke: THAN, strokeWidth: "3.6", strokeLinecap: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "14", cy: "24", r: "9.5", fill: XANH }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "34", cy: "24", r: "9.5", fill: XANH }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "24", cy: "14", r: "12", fill: XANH }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "19", cy: "10", r: "5", fill: LA }),
        k === 3 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("g", { fill: "#F58A1F", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "13", cy: "25", r: "3.2" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "24", cy: "21", r: "3.2" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "35", cy: "23", r: "3.2" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "29", cy: "10", r: "3.2" })
        ] }) : null
      ] })
    ] });
  }
  function NenTroi() {
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { "aria-hidden": "true", className: "absolute inset-0 -z-1 rounded-16 overflow-hidden pointer-events-none", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "absolute inset-x-0 top-0 h-72 [background:linear-gradient(180deg,#DCEBFF_0%,#EEF6FF_55%,transparent_100%)]" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("svg", { viewBox: "0 0 300 80", width: "300", height: "80", className: "absolute top-3 left-[50%] max-900:hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("circle", { cx: "232", cy: "34", r: "17", fill: "#FFD466" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("g", { fill: "#fff", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M30 52a11 11 0 0 1 2-22 16 16 0 0 1 30-3 13 13 0 0 1 16 25z" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M214 60a9 9 0 0 1 1-18 13 13 0 0 1 24-3 11 11 0 0 1 14 21z" })
        ] })
      ] })
    ] });
  }
  var Doi = () => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("svg", { viewBox: "0 0 800 160", preserveAspectRatio: "none", "aria-hidden": "true", className: "absolute -inset-x-6 bottom-0 w-[calc(100%+48px)] h-[70%] -z-1 max-640:-inset-x-3.5 max-640:w-[calc(100%+28px)]", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M0 110C120 60 230 70 340 100S600 20 800 40V160H0z", fill: "#E4F5E6" }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: "M0 140C160 100 300 130 460 120S700 80 800 90V160H0z", fill: "#D3EED8" })
  ] });
  var NEN = {
    la: "bg-grnT text-grnI",
    troi: "bg-bluT text-blu",
    tim: "bg-purT text-pur",
    vang: "bg-ambT text-amb",
    trang: "bg-card text-ink2"
  };
  var MAU_BAC = ["la", "troi", "tim", "vang"];
  var nenBac = (i) => NEN[MAU_BAC[i % 4]].split(" ")[0];
  var Cham = ({ ve, mau, s = 36 }) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { "aria-hidden": "true", className: "flex-none grid place-items-center rounded-full " + NEN[mau], style: { width: s, height: s }, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { ve, s: Math.round(s * 0.55) }) });
  var DauMuc = ({ ve, mau, children }) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("h3", { className: "cd-h flex items-center gap-2.5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Cham, { ve, mau }),
    children
  ] });
  function TrongTam({ ds }) {
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ul", { className: "cd-ul [list-style:none] m-0 p-0 flex flex-col gap-2 text-15 text-ink2", children: ds.map((f, i) => {
      const m = /^((?:Tuần|Bài|Tháng) [\d–-]+): (.+)$/.exec(f);
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { className: "flex gap-2.5 items-start", children: [
        m ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "flex-none rounded-8 px-2 py-0.5 text-13 font-semibold " + NEN[MAU_BAC[i % 4]], children: m[1] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "flex-none w-2 h-2 rounded-full bg-pur mt-2", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: m ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : f })
      ] }, i);
    }) });
  }

  // man/khoa-hoc/MotKhoa.tsx
  var import_react10 = __toESM(require_react());

  // man/khoa-hoc/Bac.tsx
  var import_jsx_runtime15 = __toESM(require_jsx_runtime());
  var t4 = A.uiTx;
  var L3 = A.loTrinh;
  var hoa = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var khach = () => !!(A.auth && A.auth.guest);
  var con = (c) => A.courseAccess(c.id) === "on";
  var tenTocDo = (c) => A.tenTocDo(A.speedOf(c)).toLowerCase();
  var tenChang = (c) => A.stageRange(A.gocChang(c)) || c.target || "";
  var baiToi = (c) => {
    const n = A.coBai(c) ? A.nextSession(c.id) : null;
    return n && !A.sessionStats(n).done ? n : null;
  };
  var xongHet = (c) => A.courseTotalN(c) > 0 && A.courseDoneN(c) >= A.courseTotalN(c);
  var nhieuTocDo = (c) => A.tocDoCua(A.gocChang(c), c.id).filter((o) => o.c).length > 1;
  var tenDu = (c) => tenChang(c) + (nhieuTocDo(c) ? ", " + ngan(c) : "");
  var ngan = (c) => tenTocDo(c).replace(/^tốc độ /, "");
  var gio = (m) => m < 58 ? L3.gio(Math.max(5, Math.ceil(m / 5) * 5)) : Math.round(m / 60) + " giờ";
  var ngayNgan = (d) => L3.dayDu(d).slice(0, 5);
  var dai = (n) => n < 14 ? n + " ngày" : Math.round(n / 7) + " tuần";
  var toiNgay = (d) => Math.round((+d - +L3.parse(A.today())) / 864e5) + 1;
  function BacChang({ T, maCua, bam }) {
    const { ex, S, C, hoi, hoc, mo, id } = T, G3 = [...new Set(S.map((c) => A.gocChang(c)))], M = mo ? A.findCourse(mo) : null, X2 = M && hoc && con(M) ? A.xetChang(ex, mo) : null, GL = A.goalLegs(ex), dich = X2 ? X2.dich : GL.goal, iDich = G3.findIndex((g) => String(g.target) === String(dich)), iMo = M ? G3.indexOf(A.gocChang(M)) : -1, nhieu = G3.length > 3;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Doi, {}),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "ol",
        {
          className: "[list-style:none] m-0 p-0 grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-2.5 items-end max-640:gap-1.5" + (hoc ? " -mt-3 max-640:mt-0" : " mt-0"),
          style: kieu2({ "--n": G3.length }),
          "data-tour-at": "stages",
          "aria-label": t4("btList", { kythi: ex }),
          children: G3.map((g, i) => {
            const P = A.tocDoCua(g, id).map((o) => o.c).filter(Boolean), dang = !!C && A.gocChang(C) === g, chon = i === iMo, thu = chon && hoc && (!C || C.id !== mo), da = P.some(xongHet), c = (dang ? thu ? M : C : X2 && X2.khoa[g.id]) || chon && M || A.findCourse(maCua(g)) || g, doDang = P.reduce((n, p) => n + A.courseDoneN(p), 0), sau = hoc && iDich >= 0 && i > iDich, bo = hoc && !da && !dang && iMo >= 0 && i < iMo, ngay = X2 && !da ? X2.moc[g.id] : null, bai = `${A.courseTotalN(c)} ${A.sesW(c)}`, toc = nhieuTocDo(c) && !nhieu ? hoa(ngan(c)) + ", " : "";
            const phu = hoc && !con(g) ? t4("btNone") : !hoc || hoi ? hoi ? g.fit || bai : doDang ? t4("btDid", { n: doDang }) : bai : da ? t4("btDone") : dang && !thu ? toc + `${A.courseDoneN(c)}/${bai}` : bo ? doDang ? t4("btDid", { n: doDang }) : t4("btSkip") : sau ? t4("btAfter") : X2 && X2.khoa[g.id] ? toc + bai : bai;
            const nen = thu ? "bg-ink text-white [border-color:var(--ink)]" : dang ? "bg-acT text-ink border-transparent" : nenBac(i) + " text-ink border-transparent can-hover:hover:[filter:brightness(.97)]", mo2 = thu ? "text-white" : "text-mute", co = iDich === i && hoc && !hoi;
            return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("li", { "data-ckid": g.id, className: "kc-s relative pt-13 max-640:pt-12" + (dang ? " on" : "") + (chon ? " mo" : ""), style: kieu2({ "--i": i }), children: [
              dang ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "absolute top-0 left-4 max-640:left-1.5", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Be, { mood: "happy", s: nhieu ? 44 : 52 }) }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "absolute top-1 right-3 w-11 h-12 max-640:right-1 max-640:top-4.5 max-640:w-7 max-640:h-7.5" + (dang || co ? " max-640:hidden" : ""), "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CayChang, { i, n: G3.length }) }),
              co ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "absolute top-6 flex items-center gap-1.5 text-14 font-semibold max-640:text-12 max-640:gap-0.5 " + (dang ? "left-20 max-640:left-15" : "left-4 max-640:left-1"), children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve: "flag", s: 16 }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: dang ? "max-640:hidden" : "", children: t4("btGoal") })
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                "button",
                {
                  type: "button",
                  "data-ck": maCua(g),
                  "data-chang": g.id,
                  "aria-pressed": chon,
                  onClick: (e) => bam(g, e.currentTarget),
                  className: "w-full min-w-0 [font:inherit] text-left cursor-pointer border rounded-14 px-4 py-3.5 flex flex-col items-start gap-0.75 min-h-[calc(128px+var(--i)*24px)] max-640:min-h-[calc(118px+var(--i)*16px)] max-640:px-2 max-640:py-2.5 max-640:rounded-12 " + (nhieu ? "max-640:px-1.5 max-359:px-1 " : "") + nen,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("strong", { className: "font-bold leading-[1.2] whitespace-nowrap " + (nhieu ? "text-20 max-900:text-17 max-640:text-12 max-640:tracking-[-.02em] max-359:text-11 max-359:[word-spacing:-1.5px]" : "text-22 max-900:text-19 max-640:text-[15.5px] max-359:text-14"), children: tenChang(g) }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "text-14 leading-[1.35] max-640:text-[12.5px] " + mo2, children: phu }),
                    ngay ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "text-15 font-semibold leading-[1.3] max-640:text-13", children: [
                      t4("btBy"),
                      " ",
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "max-640:hidden", children: [
                        t4("btAbout"),
                        " "
                      ] }),
                      ngayNgan(ngay)
                    ] }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "mt-auto pt-1.5 text-14 font-semibold max-640:text-[12.5px] " + (thu ? "text-white" : dang ? "text-acI" : "text-ink2"), children: thu ? t4("btPicked") : dang ? t4("ownOn") : hoi ? t4("btPick") : chon ? t4("btSeeing") : hoc && con(g) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "max-900:hidden", children: t4("btTap") }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "hidden max-900:inline", children: t4("btSee") })
                    ] }) : t4("btSee") })
                  ]
                }
              )
            ] }, g.id);
          })
        }
      )
    ] });
  }
  var HINH_TOC = { mid: "book", fast: "bolt", rush: "timer" };
  var MAU_TOC = { mid: "la", fast: "troi", rush: "tim" };
  function BaTocDo({ T, M, bam }) {
    const { ex, C, hoi, hoc } = T, g = A.gocChang(M), O3 = A.tocDoCua(g, T.id).filter((o) => o.c), goiY = hoc && con(M) && (!C || C.id !== M.id || A.xetChang(ex, M.id).tre) ? A.tocDoGoiY(ex, g) : "";
    if (O3.length < 2) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h4", { className: "m-0 text-16 font-semibold", children: t4(!hoc || C && C.id === M.id ? "btSpeed" : "btSpeedPick") }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-2.5 mt-2 max-640:grid-cols-[minmax(0,1fr)] max-640:gap-1.5", role: "group", "aria-label": t4("spGroup", { chang: tenChang(g) }), children: O3.map((o) => {
        const c = o.c, chon = c.id === M.id, dang = !!C && C.id === c.id, x = hoc && con(c) && A.startValid(ex, c.id) ? A.xetChang(ex, c.id) : null, it = A.phutItNhat(c), da = A.courseDoneN(c), xong = xongHet(c), den = chon && !dang && hoc, mu = den ? "text-white" : "text-mute", so2 = da && !xong ? t4("btLeft", { n: A.courseTotalN(c) - da, gio: gio(A.phutCon(c)) }) : t4("btSum", { n: A.courseTotalN(c), gio: Math.round(A.HBM(c) * A.courseTotalN(c) / 60) });
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "button",
          {
            type: "button",
            "data-ck": c.id,
            "data-tocdo": o.sp,
            "aria-pressed": chon,
            onClick: (e) => bam(c.id, e.currentTarget),
            className: "bt-o min-w-0 [font:inherit] text-left cursor-pointer border rounded-14 px-3.5 py-3 flex flex-col items-start gap-0.75 max-640:px-3 max-640:py-2.5 " + (den ? "bg-ink text-white [border-color:var(--ink)]" : dang ? "bg-acT text-ink border-transparent" : chon ? "bg-bluT text-ink border-transparent" : "bg-card text-ink border-line2 can-hover:hover:bg-soft"),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "flex flex-wrap items-center gap-y-1 gap-x-2 max-640:w-full", children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Cham, { ve: HINH_TOC[o.sp] || "book", mau: MAU_TOC[o.sp] || "la", s: 28 }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { className: "text-16 font-semibold", children: o.ten }),
                dang ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag bg-card text-acI", children: t4("ownOn") }) : xong ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag t-grn", children: t4("ckDone") }) : c.id === goiY ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag t-grn", children: t4("btSug") }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "hidden max-640:inline ml-auto text-14 " + mu, children: so2 })
              ] }),
              it ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "text-15 font-semibold", children: t4("btMin", { gio: L3.gio(it) }) }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "text-14 max-640:hidden " + mu, children: so2 }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "text-14 max-640:hidden " + mu, children: A.paceWhy(c) }),
              x && !xong ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "text-15 font-semibold mt-0.5 max-640:text-14", children: t4("btSpan", { gio: L3.gio(x.hoc), tuan: dai(toiNgay(x.ngay)), ngay: ngayNgan(x.ngay) }) }) : null
            ]
          },
          o.sp
        );
      }) }),
      goiY && goiY !== M.id && !hoi && !xongHet(M) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "m-0 mt-2 text-14 text-mute", children: t4(!A.ngayThi(ex) ? "btSugWhy0" : A.xetChang(ex, goiY).tre ? "btSugLate" : "btSugWhy") }) : null
    ] });
  }
  var Dong = ({ ve, children }) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("li", { className: "flex gap-2.25 items-start [&_svg]:flex-none [&_svg]:mt-0.5 [&_svg]:text-mute", children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve, s: 18 }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "min-w-0", children })
  ] });
  function CanhBao({ X: X2, dang, doiPhut }) {
    const kip = X2.tre ? L3.mucPhut().sort((a, b) => a - b).find((m) => m > X2.hoc && X2.du(m)) : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      X2.tre && !dang ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Dong, { ve: "bulb", children: [
        X2.treDe ? t4("btLateDe") : t4("btLate", { n: dai(X2.tre) }),
        " ",
        kip ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "btn btn-sm b-o flex w-max mt-1.5", "data-pmins": kip, onClick: (e) => doiPhut(kip, e.currentTarget), children: t4("plFixMins", { gio: L3.gio(kip) }) }) : t4("btLateNo")
      ] }) : null,
      X2.han ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Dong, { ve: "clock", children: [
        t4("btTerm", { ngay: A.fmtDate(X2.han.ngay), n: dai(X2.han.n) }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "btn btn-sm b-o flex w-max mt-1.5", "data-renew": X2.han.cid, children: t4("plExpBtn") })
      ] }) : null
    ] });
  }
  function ChiTiet({
    T,
    bamTocDo,
    chuyen,
    giuLai,
    doiPhut,
    hoanTac,
    mua
  }) {
    const { ex, S, C, hoi, hoc, mo } = T, M = A.findCourse(mo), G3 = [...new Set(S.map((c) => A.gocChang(c)))], g = A.gocChang(M), k = G3.indexOf(g), dang = !!C && C.id === mo, X2 = hoc && con(M) ? A.xetChang(ex, mo) : null, nx = baiToi(M), chang2 = tenChang(g), fit = (g.fit || "").replace(/\.$/, ""), hocDuoc = !!X2 && A.coBai(M) && A.startValid(ex, mo) && !xongHet(M), muc = nhieuTocDo(M);
    let than = null;
    if (dang) {
      const cho2 = nx ? null : A.hocCho(M), q = X2 && A.kyLich() === ex && A.hien("lotrinh") && (A.examDays() || 0) > 0 ? L3.tongQuan() : null, it = A.phutItNhat(M), thapHon = !!X2 && it > X2.hoc && !(q && (q.up || q.nhieuNhat)), Q = X2 ? [X2.han] : [];
      than = /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex justify-between items-center gap-y-3.5 gap-x-7 flex-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex-[1_1_320px] min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h3", { className: "m-0 text-18 font-semibold", children: xongHet(M) ? t4("btAllDone", { chang: chang2 }) : t4("btHave", { n: A.courseDoneN(M), tong: A.courseTotalN(M), gio: gio(X2.phut) }) }),
            xongHet(M) ? null : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "m-0 mt-0.5 text-ink2", children: t4("btFinish", { chang: chang2, ngay: L3.dayDu(X2.ngay) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "mt-2 max-w-115", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(DuongNho, { c: M, cur: nx, chu: "", anChu: true }) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Html, { h: A.titles ? A.titles.hint(M.id) : "" })
          ] }),
          nx ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", { className: "btn b-r max-640:w-full", "data-tour-at": "course-go", href: A.url.lesson(nx.id), children: [
            t4(A.sessionStats(nx).started || A.courseDoneN(M) ? "btGoOn" : "btStart", { n: nx.no }) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve: "next", s: 18 })
          ] }) : cho2 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("a", { className: "btn b-r max-640:w-full", href: "#/khoa-hoc/" + cho2.id, children: t4("sesSoonAltGo", cho2) }) : xongHet(M) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", { className: "btn b-r max-640:w-full", href: A.url.khoThi(ex), children: [
            t4("heroDoneBtn") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve: "next", s: 18 })
          ] }) : null
        ] }),
        hoanTac ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "m-0 flex items-center gap-y-1.5 gap-x-3 flex-wrap px-3.5 py-2 rounded-12 bg-grnT text-grnI", role: "status", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "flex-1 min-w-0", children: t4("btChanged", { chang: tenDu(M) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-ckundo": "", onClick: hoanTac, children: t4("btUndo") })
        ] }) : null,
        q ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(TinhHinh, { q, gon: true }) : null,
        thapHon && !xongHet(M) || Q[0] ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("ul", { className: "[list-style:none] m-0 p-0 grid gap-2 text-15", children: [
          thapHon ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Dong, { ve: "info", children: [
            t4("btBelow", { tocdo: hoa(tenTocDo(M)), gio: L3.gio(it), dat: L3.gio(X2.hoc) }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "btn btn-sm b-o flex w-max mt-1.5", "data-pmins": it, onClick: (e) => doiPhut(it, e.currentTarget), children: t4("plFixMins", { gio: L3.gio(it) }) })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CanhBao, { X: X2, dang: true, doiPhut })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(BaTocDo, { T, M, bam: bamTocDo })
      ] });
    } else {
      const Y = C && X2 ? A.xetChang(ex, C.id) : null, cu = !!C && A.gocChang(C) === g, iC = C ? G3.indexOf(A.gocChang(C)) : -1, boQua = C && !cu && k > iC ? G3.slice(iC, k).filter((x) => con(x) && !A.tocDoCua(x).some((o) => o.c && xongHet(o.c))) : [], chay = (x) => A.gocChang(C) === x ? C : A.theoTocDo(x, A.speedOf(C)), nut = hocDuoc ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex gap-3 flex-wrap max-640:sticky max-640:bottom-17 max-640:z-2 max-640:flex-nowrap max-640:gap-2 max-640:bg-soft2 max-640:py-2 max-640:[&_.btn]:px-3 max-640:[&_.btn]:text-[14.5px] max-640:[&_.btn]:whitespace-normal max-640:[&_.btn]:leading-[1.25]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "btn b-r max-640:flex-1", "data-ckpick": mo, onClick: () => chuyen(M), children: t4(Y ? "btSwitch" : "btBegin", { chang: tenDu(M) }) }),
        Y ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("button", { type: "button", className: "btn b-o", "data-ckkeep": "", onClick: (e) => giuLai(e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "max-640:hidden", children: t4("btKeep") }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "hidden max-640:inline", children: t4("btKeepS") })
        ] }) : null
      ] }) : null;
      const R = Y && X2 ? [
        [t4("btRHours"), L3.gio(Y.hoc), L3.gio(X2.hoc)],
        [t4("btRLeft"), t4("btSum", { n: Y.conN, gio: Math.round(Y.phut / 60) }), t4("btSum", { n: X2.conN, gio: Math.round(X2.phut / 60) })],
        [t4("btRStage"), L3.dayDu(Y.ngay), L3.dayDu(X2.ngay)],
        [t4("btRGoal"), `${Y.dich}, ${L3.dayDu(Y.ngayDich)}`, `${X2.dich}, ${L3.dayDu(X2.ngayDich)}`],
        [t4("btRFrom"), "Bài " + ((baiToi(C) || { no: 1 }).no || 1), nx ? `Bài ${nx.no}: ${nx.title}` : "Bài 1"]
      ] : [];
      than = /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h3", { className: "m-0 text-18 font-semibold", children: Y ? t4(cu ? "btToSpeed" : "btToStage", { chang: chang2 }) : hoi && hocDuoc ? t4("btBeginT", { chang: chang2 }) : t4("ownStage", { chang: chang2 }) }),
        hocDuoc && boQua.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "m-0 flex gap-2 items-start text-15 text-amb bg-ambT px-3 py-2.5 rounded-12", "data-btbo": "", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve: "info", s: 18 }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: t4("btSkipS", { chang: boQua.map(tenChang).join(" và "), n: boQua.reduce((n, x) => n + A.courseTotalN(chay(x)) - A.courseDoneN(chay(x)), 0) }) })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(BaTocDo, { T, M, bam: bamTocDo }),
        hocDuoc && Y ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("table", { className: "bt-ss w-full [table-layout:fixed] bg-card rounded-14 overflow-hidden text-15 [border-collapse:collapse] [&_th]:text-left [&_th]:align-top [&_td]:align-top [&_th]:px-4 [&_td]:px-4 [&_th]:py-2.25 [&_td]:py-2.25 [&_tr+tr>*]:[border-top:1px_solid_var(--soft)] max-640:text-14 max-640:[&_th]:px-2.5 max-640:[&_td]:px-2.5 max-359:text-13 max-359:[&_th]:px-1.5 max-359:[&_td]:px-1.5 max-640:[&_th]:py-2 max-640:[&_td]:py-2", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tbody", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "w-[27%] max-640:w-[25%]", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "max-640:hidden", children: t4("btCompare") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("th", { className: "font-semibold", children: [
              t4("ownOn"),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { className: "block text-14 font-medium text-mute", children: tenDu(C) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("th", { className: "font-semibold", children: [
              t4("btIf"),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { className: "block text-14 font-medium text-mute", children: tenDu(M) })
            ] })
          ] }),
          R.map((r) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { className: "font-normal text-mute", children: r[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { children: r[1] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "font-semibold", children: r[2] })
          ] }, r[0]))
        ] }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("ul", { className: "[list-style:none] m-0 p-0 grid gap-2 text-15 empty:hidden", children: [
          fit && !cu ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { ve: "info", children: t4("btFit", { ai: fit.charAt(0).toLowerCase() + fit.slice(1) }) }) : null,
          hocDuoc && !Y && nx ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { ve: "book", children: t4("btFrom", { n: nx.no, ten: nx.title }) }) : null,
          hocDuoc && X2.nangGio ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { ve: "clock", children: t4("btRaise", { tocdo: tenTocDo(M), gio: L3.gio(X2.hoc), dat: L3.gio(L3.phut()) }) }) : null,
          hocDuoc && Y && A.courseDoneN(C) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { ve: "check", children: t4("btKept", { n: A.courseDoneN(C) }) }) : null,
          hocDuoc && A.startLift(ex, mo) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Dong, { ve: "flag", children: t4("btLift", { cu: A.goalLegs(ex).goal, daura: A.startLift(ex, mo) }) }) : null,
          hocDuoc ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CanhBao, { X: X2, dang: false, doiPhut }) : null
        ] }),
        xongHet(M) && hoc ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "m-0 text-ink2", children: t4("btReview") }) : null,
        nut,
        mua
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      "div",
      {
        className: "bt-ct relative grid gap-4 bg-soft2 rounded-16 px-5 pt-4.5 pb-5 mt-4.5 max-640:px-3 max-640:py-4 max-640:mt-3.5",
        style: kieu2({ "--n": G3.length, "--k": k }),
        id: "bt-ct",
        "data-bt": mo,
        "data-muc": muc ? 1 : 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
            "span",
            {
              "aria-hidden": "true",
              className: "absolute -top-2 left-[calc((100%+10px)/var(--n)*(var(--k)+.5)-14px)] w-4.5 h-4.5 bg-soft2 rounded-4 [transform:rotate(45deg)]"
            }
          ),
          than
        ]
      }
    );
  }

  // man/khoa-hoc/bai.tsx
  var import_react9 = __toESM(require_react());
  var import_jsx_runtime16 = __toESM(require_jsx_runtime());
  var t5 = A.uiTx;
  var khach2 = () => !!(A.auth && A.auth.guest);
  var phutCoDinh = (c) => !!(c && +(c.mins || 0));
  function HangBai({ s, i, S, moKhoa, thu }) {
    const cid = A.courseOfSession(s.id), c = A.findCourse(cid);
    const so2 = "Bài " + s.no;
    if (!A.sessionOpen(cid, s.id))
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "sess-row relative", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "sess locked g-locked", ...{ [A.courseAccess(cid) === "exp" ? "data-shop" : "data-checkout"]: cid }, role: "button", tabIndex: 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "pring locked", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "lock", s: 16 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "k", children: so2 }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: s.title }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Html, { h: A.guestLockLine(1, (c || { exam: "" }).exam) })
        ] })
      ] }) });
    const st = A.sessionStats(s), mo = A.sessionUnlocked(i, S), tt = !mo ? "locked" : st.pct >= A.pass() - 1e-9 ? "passed" : st.done ? "done" : st.started ? "doing" : "new", dung = st.acc == null ? "" : ` · đúng ${st.acc}%`;
    const nhan = {
      locked: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "bulb", s: 13 }),
        " " + A.skipText("skipBadge", { prev: "Bài " + i })
      ] }),
      passed: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "check", s: 13 }),
        " Đã đạt" + dung
      ] }),
      doing: "Đang học" + dung,
      done: "Đã học xong" + dung,
      new: "Sẵn sàng"
    };
    const H = A.hw && mo && (st.done || st.doneN >= st.total) ? A.hw.nav(s) : null, nx = A.nextSession(cid), keTiep2 = !thu && mo && !st.done && !st.started && !!nx && nx.id === s.id;
    const ruot = /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "pring " + tt, style: kieu2({ "--p": mo ? st.prog : 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: !mo ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "lock", s: 16 }) : tt === "passed" || tt === "done" || st.prog >= 100 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "check", s: 18 }) : st.prog + "%" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "k", children: so2 + (phutCoDinh(c) ? "" : ` · khoảng ${A.sesOwnMins(s)} phút`) + " · " + (s.parts.length ? s.parts.length + " phần" : st.total + " hoạt động") }),
        keTiep2 ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tag t-red sess-now self-start", children: t5("sesNext") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: s.title }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { children: (s.focus || []).map((f, k) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_react9.Fragment, { children: [
          k ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("br", {}) : null,
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "fx", children: f[0] }),
          " " + f[1]
        ] }, k)) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "badge b-" + tt, children: nhan[tt] }),
        H && H.left ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: `tag er-t-${H.c} sess-hw`, children: H.t })
        ] }) : null
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "sess-row relative", "data-tour-at": "sessions", children: [
      mo ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { className: "sess " + tt, href: A.url.lesson(s.id), children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        "button",
        {
          className: "sess locked",
          "data-locked": i,
          "aria-label": `Bài ${s.no}: ${s.title}. ${A.skipText("skipBadge", { prev: "Bài " + i })}. Bấm để mở`,
          onClick: () => moKhoa(i),
          children: ruot
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "sess-side absolute right-5 top-[50%] [transform:translateY(-50%)] flex flex-col items-stretch gap-2 w-37.5 max-640:top-auto max-640:bottom-3.5 max-640:[transform:none] max-640:left-5 max-640:right-5 max-640:w-auto max-640:flex-row max-640:items-center max-640:flex-wrap", children: [
        mo ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { className: `btn btn-sm ${tt === "new" && !thu ? "b-r" : "b-o"}`, href: A.url.lesson(s.id), tabIndex: -1, children: tt === "new" ? thu ? t5("btPeek") : "Bắt đầu" : tt === "passed" || tt === "done" ? "Ôn lại" : "Học tiếp" }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { className: "btn btn-sm b-o", "data-locked": i, tabIndex: -1, onClick: () => moKhoa(i), children: A.skipText("skipBtn", { s: "Bài " + s.no }) }),
        A.notesBtns ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "flex flex-col gap-0.5 max-640:flex-row max-640:flex-1 max-640:justify-between", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Html, { h: A.notesBtns(s, "sn-btn") }) }) : null
      ] })
    ] });
  }
  function ThoiLuong({ c }) {
    const lop = A.curClass(c);
    if (lop)
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: t5("durWkCls", { buoi: c.sessions, tuan: A.lauTx(Math.ceil(c.sessions / lop.lop)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: t5("curClass", lop) })
      ] });
    const h = A.myHpd(), gm = Math.round(h * 60), de = A.goalMockWeeks ? A.goalMockWeeks(c.id, h) : 0, buoi = A.HBM(c), bai = A.lessonMins(c), gio2 = gm % 60 ? (gm > 60 ? Math.floor(gm / 60) + " giờ " : "") + gm % 60 + " phút" : gm / 60 + " giờ";
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: t5("durWk", { buoi: c.sessions, tuan: A.lauTx(A.goalLegWeeks(c.id, h), "con") }) + (de ? ", " + t5("durMock", { tuan: A.lauTx(de, "con") }) : "") }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: t5("durWkSub", { gio: gio2, ngay: +(A.GOAL.daysPerWeek || 0) || 6 }) + (bai <= buoi * 0.75 ? " " + t5("durWkApp", { phut: bai, tong: buoi / 60 }) : "") })
    ] });
  }
  var NHAN_LOAI = { test: ["t-red", "Kiểm tra"], review: ["t-gray", "Ôn & chữa"] };
  var DEMO = /^Demo\s*:\s*/i;
  function ChiTietChang({ c, du, doiDu }) {
    const I = A.COURSE_INFO[c.id];
    if (!I)
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "muted", children: "Thông tin chi tiết của chặng này đang được cập nhật." }) });
    const S1 = A.sessionsOf(c.id), bai = (no) => S1.find((s) => String(s.no) === String(no));
    const S = (A.SYLLABUS[c.id] || []).map((x) => {
      const s = bai(x[0]);
      return s && s.src === "olms" && s.title ? [x[0], s.title, x[2], x[3]] : x;
    });
    const chang2 = [...new Set(A.examStages(c.exam).map((x) => A.gocChang(x)))];
    const GD = A.curStages(S), nhieu = GD.length > 1, g1 = nhieu ? GD[0].items.length : 0, ds = du ? S : S.slice(0, g1 > 6 && g1 < 13 ? g1 : 9), hien = new Set(ds.map((x) => x[0]));
    const mua = A.courseAccess(c.id) === "on", moDuoc = new Set(S1.filter((x) => mua || A.sessionOpen(c.id, x.id)).map((x) => String(x.no))), dang = S1.length < S.length && moDuoc.size > 0 && moDuoc.size < S.length, nDemo = dang ? S1.filter((s) => moDuoc.has(String(s.no)) && DEMO.test(s.title || "")).length : 0;
    const luuY = dang ? t5(nDemo ? !mua && khach2() ? "sesDemoNote" : "sesDemoNote2" : mua ? "sesOpenNote" : khach2() ? "sesTryNote" : "sesTryNote2", {
      n: moDuoc.size,
      tong: S.length,
      demo: nDemo,
      hoc: moDuoc.size - nDemo
    }) : "Bạn nên học lần lượt từng bài học";
    const motBai = (x, i) => {
      const mo = dang && moDuoc.has(String(x[0])), s = mo ? bai(x[0]) : void 0, khac = s && s.title && s.title !== x[1] ? s : null, demo = !!khac && DEMO.test(khac.title), loai = NHAN_LOAI[x[3]], tenDemo = demo ? khac.title.replace(DEMO, "") : "", sap = t5("hzSoon");
      const ruot = /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "n", children: x[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
          mo ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "tag t-grn cd-mo", children: [
            t5(demo ? "sesDemoGo" : mua ? "sesOpen" : "sesTry"),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "next", s: 14 })
          ] }) : dang ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tag t-gray cd-mo", children: sap.charAt(0).toUpperCase() + sap.slice(1) }) : null,
          demo ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tag t-blu", children: t5("sesDemoTag") }),
            " "
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: demo ? tenDemo.charAt(0).toUpperCase() + tenDemo.slice(1) : khac ? khac.title : x[1] }),
          loai ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tag " + loai[0], children: loai[1] })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { children: demo ? t5("sesDemoSub", { ten: x[1] }) : khac ? khac.sub || "" : x[2] })
        ] })
      ] });
      const cls = `cd-ses${x[3] !== "learn" ? " " + x[3] : ""}${dang && !mo ? " cho" : ""}`;
      return dang ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { className: cls, href: `#/khoa-hoc/${c.id}/buoi-${x[0]}`, children: ruot }, i) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: cls, children: ruot }, i);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "cd-facts grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-bluT", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Cham, { ve: "clock", mau: "trang" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { children: "Thời lượng" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ThoiLuong, { c })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-purT", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Cham, { ve: "flag", mau: "trang" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { children: "Đầu vào → đầu ra" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: `${I.from} → ${I.to}` }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: `${c.targetName} · ${c.band}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "bg-ambT", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Cham, { ve: "book", mau: "trang" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { children: "Học liệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: I.booksHead || "Sách gốc và tài liệu của trung tâm" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: I.books })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "luoi grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "card pad", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(DauMuc, { ve: "user", mau: "troi", children: "Chặng này dành cho ai" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "mb-5", children: I.who }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(DauMuc, { ve: "layers", mau: "tim", children: "Trọng tâm đào tạo" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(TrongTam, { ds: I.focus || [] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "relative overflow-hidden rounded-16 bg-grnT p-5 flex flex-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(DauMuc, { ve: "award", mau: "trang", children: "Học xong, bạn có thể" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("ul", { className: "cd-ul ok [list-style:none] m-0 p-0 flex flex-col gap-2.5 text-15 text-ink", children: (I.can || []).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("li", { className: "flex gap-2.5 items-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "flex-none grid place-items-center w-6 h-6 rounded-full bg-card", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "check", s: 14 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: f })
          ] }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("span", { className: "mt-auto pt-4 self-end flex items-end gap-1", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "w-14 h-15", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CayChang, { i: Math.max(0, chang2.indexOf(A.gocChang(c))), n: chang2.length }) }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Be, { mood: "cheer", s: 72 })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "card pad", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(DauMuc, { ve: "test", mau: "vang", children: "Kiểm tra và đánh giá" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "cd-checks grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-2.5 [&_span]:text-14", children: (I.checks || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: nenBac(i), children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: x[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: x[1] })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "mt-3 flex gap-2 items-start text-ink2 text-15 [&_svg]:text-amb [&_svg]:flex-none [&_svg]:mt-0.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Icon, { ve: "bulb", s: 16 }),
          " " + I.next
        ] })
      ] }),
      S.length ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "card pad", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h3", { className: "cd-h", style: { margin: 0 }, children: `Lộ trình ${S.length} ${A.sesW(c)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Html, { h: A.curCmp(c.id) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "muted", style: { fontSize: 13 }, children: luuY })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "flex flex-col gap-3 mx-0 my-3", children: (nhieu ? GD : [{ items: S, test: "" }]).map((g, i) => {
          const W = g.items.filter((x) => hien.has(x[0]));
          return W.length ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "grid grid-cols-[1fr] gap-1.5 [&>div]:flex [&>div]:flex-col [&>div]:gap-1.5" + (nhieu ? "" : " flat"), children: [
            nhieu ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "cd-wk text-12 text-mute flex flex-col gap-0.5 p-0 normal-case font-normal [&_small]:text-12 [&_small]:text-mute", children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: `Giai đoạn ${i + 1} · ${A.curClass(c) ? "Buổi" : "Bài"} ${g.items[0][0]}–${g.items[g.items.length - 1][0]}` }),
              g.test ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("small", { children: "Mốc cuối giai đoạn: " + g.test }) : null
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { children: W.map(motBai) })
          ] }, i) : null;
        }) }),
        S.length > ds.length || du ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { className: "btn b-o btn-sm", "data-allses": "", style: { alignSelf: "center" }, onClick: (e) => doiDu(e.currentTarget), children: du ? "Thu gọn" : `Xem đủ ${S.length} ${A.sesW(c)}` }) : null
      ] }) : null
    ] });
  }

  // man/khoa-hoc/MotKhoa.tsx
  var import_jsx_runtime17 = __toESM(require_jsx_runtime());
  var t6 = A.uiTx;
  var L4 = A.loTrinh;
  var muot2 = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  function DauCaKhoa({ ex, S, c0, bai }) {
    const het = S.filter((c) => A.courseAccess(c.id) === "exp"), P = S.filter((c) => !c.altOf), tu = (A.COURSE_INFO[(P[0] || c0).id] || {}).from, den = (A.COURSE_INFO[(P[P.length - 1] || c0).id] || {}).to;
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "course-hero cd-hero grid-cols-[minmax(0,1fr)_auto] max-900:grid-cols-[1fr]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          het.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tag t-red", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "clock", s: 13 }),
            " " + t6("mapExp")
          ] }) : khach() ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tag t-gray", children: "Chưa mua" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tag t-gray", children: t6("ckSum", { n: P.length, bai }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h2", { children: [
          t6("ckTitle", { kythi: ex }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "block text-14 font-semibold text-mute mt-1", children: tu && den ? t6("ckRange", { tu, den }) : (A.EXAMS[ex] || {}).full || "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { children: t6(het.length ? "hzExpiredS" : "ckLook") })
      ] }),
      het.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { className: "btn b-r", "data-renew": (het.filter((c) => !c.altOf).pop() || het[0]).id, children: t6("expRenewBtn") }) : A.monthsOn() && A.url.goal ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "price big", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "pr-l", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-13 font-semibold text-ink2", children: t6("cdMonthK").replace("{goi}", A.packName(ex)).replace("{kythi}", ex) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.planPrice(c0) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "pr-acts flex items-center gap-2 ml-auto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "btn b-r", href: A.url.goal(ex), children: t6(khach() ? "gNavFind" : "cdMonthBtn") }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.buyMoBtn(c0, "b-o") })
        ] })
      ] }) : null
    ] });
  }
  function DanhSachBai({ c, du, doiDu, moKhoa, thu }) {
    const S = A.sessionsOf(c.id), UP = A.upcomingOf(c.id), G3 = khach(), gt = A.guestTrim(S, (s) => A.sessionOpen(c.id, s.id)), cuoiMo = S.reduce((n, s, i) => A.sessionOpen(c.id, s.id) && A.sessionUnlocked(i, S) ? i : n, 0), n0 = baiToi(c), i0 = n0 ? S.indexOf(n0) : -1, gon2 = !G3 && !du;
    const a = gon2 && i0 > 3 ? i0 - 1 : 0, moHet = A.store.get().unlockAll || cuoiMo > (i0 < 0 ? S.length : i0) + 3, k = (moHet && i0 >= 0 ? i0 : cuoiMo) + 4, b = gon2 && S.length > k + 2 ? k : S.length, con2 = b < S.length || gon2 && UP.length > 2 && c.exam === "TOEIC";
    const nut = (chu2) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-o", "data-allses": "", style: { alignSelf: "center" }, onClick: (e) => doiDu(e.currentTarget), children: chu2 });
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "path", children: [
      a ? nut(t6("ckPrev", { n: a })) : null,
      (G3 ? gt.show : S.slice(a, b)).map((s) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(HangBai, { s, i: S.indexOf(s), S, moKhoa, thu }, s.id)),
      G3 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.guestMore(gt.more + UP.length, "bài học", ` data-checkout="${A.esc(c.id)}"`) }) : null,
      con2 ? nut(t6("sesShowAll", { n: S.length + UP.length })) : null,
      G3 || con2 ? null : UP.map((u, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "sess locked", "aria-disabled": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "pring locked", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "lock", s: 16 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "k", children: `Bài ${u.no} · Sắp mở` }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: u.title }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: u.focus })
        ] })
      ] }, i))
    ] });
  }
  function CauTrucDe({ ex }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { className: "format", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Kỹ năng" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Thời gian" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Số phần / câu" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Nội dung" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tbody", { children: A.examFormat(ex).map((f, i) => {
          const m = A.skMeta(f.skill);
          return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "row", style: { justifyContent: "flex-start", gap: 8, flexWrap: "nowrap" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "ico", style: { width: 32, height: 32, borderRadius: 9, background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: m.icon, s: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: m.name })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { "data-l": "Thời gian", children: f.time }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { "data-l": "Số phần / câu", children: f.parts }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { "data-l": "Nội dung", children: f.what })
          ] }, i);
        }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "muted", style: { fontSize: 13, padding: "12px 16px" }, children: t6(ex === "VSTEP" ? "fmtNote" : "fmtNoteToeic") })
    ] });
  }
  var ThangDiem = () => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "card pad stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "muted", children: "Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5)." }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "levels", children: A.VSTEP_LEVELS.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "level", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: l.band }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: l.level }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: l.note })
    ] }, i)) })
  ] });
  var kyDaCo = () => {
    const m = A.COURSES.filter((c) => c.owned), het = (e) => m.some((c) => c.exam === e && con(c)) ? 0 : 1, theo = A.focusExam() || A.kyLich(), X2 = A.examList().concat(Object.keys(A.PATHS)).filter((e, i, a) => a.indexOf(e) === i && m.some((c) => c.exam === e));
    return X2.sort((a, b) => het(a) - het(b) || +(b === theo) - +(a === theo));
  };
  var chuaChon = (ex) => !khach() && A.startWhole(ex) && !A.startOf(ex) && !A.examStages(ex).some((c) => A.sessionsOf(c.id).some((s) => A.sessionStats(s).started || A.sessionStats(s).done));
  function TabKhoa({ X: X2, ex, doi: doi2 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      "div",
      {
        className: "kh-tab grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-3 max-640:gap-2",
        style: { "--n": X2.length },
        role: "tablist",
        "aria-label": t6("btTabs"),
        "data-tour-at": "kh-list",
        onKeyDown: (e) => {
          const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!k) return;
          e.preventDefault();
          const n = X2[(X2.indexOf(ex) + k + X2.length) % X2.length], o = e.currentTarget.querySelector(`[data-kh="${n}"]`);
          if (o) {
            doi2(n, o);
            o.focus();
          }
        },
        children: X2.map((e) => {
          const chon = e === ex, own = A.COURSES.some((c) => c.exam === e && c.owned), C = own && !chuaChon(e) ? A.examCur(e) : null, het = own && !A.COURSES.some((c) => c.exam === e && c.owned && con(c));
          return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
            "a",
            {
              role: "tab",
              "data-kh": e,
              "aria-selected": chon,
              tabIndex: chon ? 0 : -1,
              href: A.url.course(e.toLowerCase()),
              onClick: (ev) => {
                if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
                ev.preventDefault();
                if (!chon) doi2(e, ev.currentTarget);
              },
              className: "kt-c min-w-0 no-underline text-ink flex flex-col gap-1 rounded-16 border px-6 py-3.5 max-640:px-3.5 max-640:py-3 " + (chon ? "bg-[#DCEBFF] border-transparent" : "bg-card border-line can-hover:hover:bg-soft2"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { className: "text-18 font-bold max-640:text-16", children: e }),
                  chon ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tag bg-card text-ink2 max-900:hidden", children: t6("btSeeing") }) : null
                ] }),
                C && !het ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("small", { className: "flex justify-between gap-x-3 flex-wrap text-14 text-ink2 max-640:text-13", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: tenDu(C) }),
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "max-640:text-mute", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "max-900:hidden", children: t6("btTabDone", { n: A.courseDoneN(C), tong: A.courseTotalN(C) }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "hidden max-900:inline", children: `${A.courseDoneN(C)}/${A.courseTotalN(C)} bài` })
                    ] })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { "aria-hidden": "true", className: "block h-1.5 rounded-full overflow-hidden mt-auto " + (chon ? "bg-card" : "bg-soft"), children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "block h-full rounded-full bg-ac", style: { width: 100 * A.courseDoneN(C) / Math.max(1, A.courseTotalN(C)) + "%" } }) })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "text-14 text-mute max-640:text-13", children: t6(!own ? "btTabNone" : het ? "mapExp" : "btTabNew") })
              ]
            },
            e
          );
        })
      }
    );
  }
  function TrangKhoa({ ex0, mo0, tab0, xem, noi, duoi }) {
    useDuLieu();
    const giu = useGiuCho(), [ex, datEx] = (0, import_react10.useState)(ex0), [moDat, datMo] = (0, import_react10.useState)(mo0), [tabDat, datTab] = (0, import_react10.useState)(tab0 || "all"), [du, datDu] = (0, import_react10.useState)(false), [info, datInfo] = (0, import_react10.useState)({}), [hoan, datHoan] = (0, import_react10.useState)(null), khung = (0, import_react10.useRef)(null);
    const S = A.examStages(ex, xem), hoc = S.some(con), hoi = hoc && chuaChon(ex), C = hoc && !hoi ? A.examCur(ex) : null, G3 = [...new Set(S.map((c) => A.gocChang(c)))], coMo = S.some((c) => c.id === moDat), het = S.some((c) => c.owned) && !hoc, mo = coMo ? moDat : C ? C.id : hoi ? "" : (het && A.examCur(ex) || A.startThay(G3[0].id) && A.findCourse(A.startThay(G3[0].id)) || G3[0]).id, M = mo ? A.findCourse(mo) : null, dang = !!C && C.id === mo, X2 = hoc && M && con(M) ? A.xetChang(ex, mo) : null, kyLich = A.kyLich(), coLich = hoc && !hoi && A.hien("lotrinh"), FM = ex !== "APTIS" ? A.examFormat(ex) || [] : [], tabs = [["all", t6("ckTab")]].concat(
      coLich ? [["lich", t6("btTabLich")]] : [],
      FM.length ? [["format", "Cấu trúc đề"]] : [],
      ex === "VSTEP" ? [["levels", "Thang điểm"]] : []
    ), tab = tabs.some((x) => x[0] === tabDat) ? tabDat : "all", T = { ex, S, C, hoi, hoc, mo, id: xem || "" };
    (0, import_react10.useLayoutEffect)(() => {
      Object.assign(noi, { ex, mo: dang ? "" : mo, tab });
      A.syncPath();
    }, [ex, mo, tab, dang]);
    (0, import_react10.useLayoutEffect)(() => {
      if (tab0 !== "lich") return;
      const h = setTimeout(() => {
        const o = document.querySelector(".c-tabs"), bar = document.querySelector(".topbar");
        if (o && bar && scrollY < 5) scrollTo(0, Math.max(0, o.getBoundingClientRect().top - bar.getBoundingClientRect().height - 10));
      }, 60);
      return () => clearTimeout(h);
    }, []);
    (0, import_react10.useLayoutEffect)(() => {
      cua.lich = (ngay) => {
        datTab("lich");
        setTimeout(() => {
          const o = document.getElementById("pl-set"), i = document.getElementById("pl-date");
          if (o) o.scrollIntoView({ block: o.offsetHeight > innerHeight - 160 ? "start" : "center", behavior: muot2() });
          if (ngay && i) i.focus({ preventScroll: true });
        }, 60);
      };
      return () => {
        cua.lich = null;
      };
    }, []);
    const maCua = (g) => {
      if (C && A.gocChang(C) === g) return C.id;
      if (M && A.gocChang(M) === g) return mo;
      if (!hoc || !con(g)) return A.startThay(g.id) || g.id;
      if (C) return A.theoTocDo(g, A.speedOf(C)).id;
      const f = A.startFrom(ex);
      return f && A.gocChang(A.findCourse(f)) === g && f || A.tocDoGoiY(ex, g) || A.startThay(g.id) || g.id;
    };
    const lenDau2 = () => {
      const o = document.querySelector(".kc-s"), bar = document.querySelector(".topbar");
      if (!o || !bar || innerWidth > 760) return;
      const y = o.getBoundingClientRect().top - bar.getBoundingClientRect().bottom - 4;
      if (y > 40) scrollTo({ top: scrollY + y, behavior: muot2() });
    };
    const xemMa = (cid, nut) => {
      giu(nut, () => {
        datMo(C && C.id === cid ? "" : cid);
        datDu(false);
      });
    };
    const doiKhoa = (e, nut) => giu(nut, () => {
      datEx(e);
      datMo("");
      datDu(false);
      datHoan(null);
    });
    const dauKhung = () => setTimeout(() => {
      const o = khung.current, bar = document.querySelector(".topbar");
      if (o && bar && o.getBoundingClientRect().top < bar.getBoundingClientRect().bottom)
        scrollTo({ top: Math.max(0, scrollY + o.getBoundingClientRect().top - bar.getBoundingClientRect().bottom - 12), behavior: muot2() });
    }, 0);
    const chuyen = (c) => {
      const x = A.chupChang(ex);
      if (X2 && X2.nangGio) L4.P().mins = X2.hoc;
      A.startGo(ex, c.id);
      datMo("");
      datDu(false);
      datHoan(C ? { x, id: c.id } : null);
      A.rerenderView();
      dauKhung();
    };
    const hoanTac = () => {
      A.traChang(hoan.x);
      datHoan(null);
      datMo("");
      A.rerenderView();
      A.toast(t6("btUndone"), "ok");
    };
    const doiPhut = (m, nut) => doiPlan({ mins: m }, nut);
    const xepTheo = (nut) => {
      A.doiLich(ex);
      veLai(nut);
    };
    const doiDu = (nut) => giu(nut, () => datDu(!du));
    const moKhoa = (i) => {
      const s = A.sessionsOf(mo)[i];
      if (!s) return;
      if (!A.sessionOpen(mo, s.id)) {
        A.loc.hash = A.url.lesson(s.id);
        return;
      }
      A.askSkip({ s: "Bài " + s.no, prev: "Bài " + i }).then((r) => {
        if (!r) return;
        A.openSession(s.id, r === "all");
        A.toast(r === "all" ? "Đã mở toàn bộ bài học và phần" : "Đã mở Bài " + s.no);
        A.loc.hash = A.url.lesson(s.id);
      });
    };
    const nutMua = (c) => {
      const ac = A.courseAccess(c.id);
      if (ac === "exp" && hoc)
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-renew": c.id, children: t6("expRenewBtn") });
      if (ac !== "none" || A.viaAlt(c.id)) return null;
      if (!A.monthsOn())
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.cartBtn ? A.cartBtn(c) : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { className: "btn btn-sm b-r", "data-checkout": c.id, children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IcMua, { s: 16 }),
            A.muaOn() ? " Mua khóa · " + A.money((A.coursePlans()[0] || {}).price || 0) : " " + A.uiTx("tvBtn")
          ] })
        ] });
      if (!hoc) return null;
      const h = A.buyMoBtn(c, "btn-sm b-o");
      return h ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h }) : A.url.goal ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "btn btn-sm b-o", href: A.url.goal(ex), children: t6("cdMonthBtn") }) : null;
    };
    const GL = A.goalLegs(ex), thi = hoc ? A.ngayThi(ex) : "", conNgay = thi ? Math.round((+L4.parse(thi) - +L4.parse(A.today())) / 864e5) : 0, dichXong = hoc && !!C && GL.L.length > 0 && GL.L.every(xongHet), goi = A.account().items.filter((x) => S.some((c) => c.id === x.cid) && (x.left || 0) > 0).sort((a, b) => (b.left || 0) - (a.left || 0))[0], mua = M ? nutMua(M) : null, test = hoi && A.url.placement && A.goalState && A.goalState.testOn() ? A.url.placement(ex) : "";
    const KX = khach() ? [] : kyDaCo(), TX = KX.length && !KX.includes(ex) ? KX.concat(ex) : KX;
    const banDo = /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { ref: khung, className: "bt relative z-1 card px-6 pt-5 pb-5.5 max-640:px-3.5 max-640:py-4", "data-tour-at": "owned", "data-ex": ex, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(NenTroi, {}),
      hoc ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex justify-between items-start gap-y-1.5 gap-x-6 flex-wrap mb-1 max-640:mb-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h2", { className: "m-0 text-22 font-bold flex items-baseline gap-y-0 gap-x-3 flex-wrap max-640:text-19", children: [
            hoi ? t6("stAskT", { kythi: ex }) : t6(TX.length > 1 ? "btTitleN" : "btTitle", { kythi: ex, daura: X2 && X2.dich || GL.goal }),
            hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "b-link text-14 font-semibold text-redI underline", href: A.url.goal ? A.url.goal(ex) : "#/khoa-hoc", "data-tour-at": "goal-more", children: t6("ownGoalChg") })
          ] }),
          hoi ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "m-0 text-ink2", children: t6("btAskS") }) : dichXong && dang ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "m-0 text-ink2", children: t6("btGoalDone") }) : X2 && !xongHet(M) ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "m-0 text-ink2", children: [
            (coLich && kyLich !== ex ? t6("btEndDon", { gio: L4.gio(X2.hoc), kythi: ex }) : t6(dang ? "btEnd" : "btEndIf")) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { className: "text-ink whitespace-nowrap", children: L4.dayDu(X2.ngayDich) })
          ] }) : null
        ] }),
        !C ? null : thi ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "m-0 text-right max-640:text-left", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: t6("btExam", { ngay: L4.dayDu(L4.parse(thi)) }) }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "block text-14 text-mute max-640:inline", children: t6("btExamIn", { n: conNgay }) })
        ] }) : coLich && kyLich === ex ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-btthi": "", onClick: () => cua.lich(true), children: t6("btExamSet") }) : null
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        BacChang,
        {
          T,
          maCua,
          bam: (g, nut) => {
            xemMa(maCua(g), nut);
            setTimeout(lenDau2, 0);
          }
        }
      ),
      M ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChiTiet, { T, bamTocDo: xemMa, chuyen, giuLai: (nut) => xemMa(C.id, nut), doiPhut, hoanTac: hoan && dang && hoan.id === mo ? hoanTac : null, mua }) : test ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "m-0 mt-4 flex items-center gap-y-2 gap-x-3 flex-wrap text-ink2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: t6("btTestQ") }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "btn btn-sm b-o", href: test, children: t6("btTest") })
      ] }) : null,
      hoc && !hoi && C ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "bt-nh flex items-center gap-y-1.5 gap-x-5 flex-wrap mt-3.5 text-14 text-ink2 [&>span]:flex [&>span]:items-center [&>span]:gap-x-2.5 [&>span]:flex-wrap [&_button]:text-14", children: [
        coLich ? kyLich === ex ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
          t6("btPace", { gio: L4.gio(L4.phut()), n: L4.P().wd.length }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "b-link font-semibold [background:none] [border:0] p-0 text-redI underline cursor-pointer min-h-8", "data-btnhip": "", onClick: () => cua.lich(), children: t6("btPaceChg") })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
          t6("btLichKhac", { kythi: kyLich }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "b-link font-semibold [background:none] [border:0] p-0 text-redI underline cursor-pointer min-h-8", "data-btlich": ex, onClick: (e) => xepTheo(e.currentTarget), children: t6("btLichTheo", { kythi: ex }) })
        ] }) : null,
        goi && goi.end && !(X2 && X2.han) ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
          t6("btTill", { ngay: A.fmtDate(goi.end) }) + ((goi.left || 0) <= 14 ? " · " + t6("ownLeft", { n: goi.left || 0 }) : ""),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "b-link font-semibold [background:none] [border:0] p-0 text-redI underline cursor-pointer min-h-8", "data-renew": goi.cid, children: t6("ownMore") })
        ] }) : null
      ] }) : null
    ] });
    const than = (c) => {
      const co = A.coBai(c), nx = con(c) ? baiToi(c) : null, thu = con(c) ? null : A.sessionsOf(c.id).find((s) => A.sessionOpen(c.id, s.id) && !A.sessionStats(s).done), sai = co && A.mistakes && !khach() ? A.mistakes.total(c.id) : -1, muc = A.stageRange(A.gocChang(c)), doDang = !dang && nx && A.courseDoneN(c) > 0;
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "kc-b card flex flex-col gap-3.5 px-5 pt-4 pb-5 max-640:px-2.5 max-640:pt-3 max-640:pb-3.5", id: "kc-b-" + c.id, "data-kcb": c.id, children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center gap-y-2 gap-x-3 flex-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { className: "m-0 text-18 font-semibold flex-[1_1_260px] min-w-0", children: t6("btList2", { chang: muc || c.target || "" }) + (G3.length && A.tocDoCua(A.gocChang(c), c.id).filter((o) => o.c).length > 1 ? ", " + tenTocDo(c) : "") }),
          C && !dang ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tag t-gray", children: t6("btPreview") }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "kc-l flex items-center gap-y-1.5 gap-x-3.5 flex-wrap", children: [
            thu ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("a", { className: `btn btn-sm ${hoc ? "b-o" : "b-r"}`, "data-tour-at": "course-go", href: A.url.lesson(thu.id), children: [
              t6("ckTry", { n: thu.no }) + " ",
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "next", s: 16 })
            ] }) : doDang ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("a", { className: "btn btn-sm b-o", href: A.url.lesson(nx.id), children: [
              t6("btGoOn", { n: nx.no }) + " ",
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "next", s: 16 })
            ] }) : null,
            co ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "button",
              {
                type: "button",
                className: "btn b-link",
                "data-ckinfo": c.id,
                "aria-expanded": !!info[c.id],
                onClick: (e) => giu(e.currentTarget, () => {
                  datInfo({ ...info, [c.id]: !info[c.id] });
                  datDu(false);
                }),
                children: t6(info[c.id] ? "ckBack" : "ckInfo")
              }
            ) : null,
            sai >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("a", { className: "btn btn-sm b-o ws-link", "data-tour-at": "wrongbook", href: A.url.mistakes(c.id), children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "redo", s: 15 }),
              " Sổ câu sai" + (sai ? " " : ""),
              sai ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("i", { children: sai }) : null
            ] }) : null
          ] })
        ] }),
        !co || info[c.id] ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ChiTietChang, { c, du, doiDu }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DanhSachBai, { c, du, doiDu, moKhoa, thu: !!C && !dang })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      !S.some((c) => c.owned) && A.afiNote ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.afiNote(ex) }) : null,
      TX.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TabKhoa, { X: TX, ex, doi: doiKhoa }) : null,
      hoc ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DauCaKhoa, { ex, S, c0: M || S[0], bai: G3.reduce((n, g) => n + A.courseTotalN(A.findCourse(maCua(g)) || g), 0) }),
      banDo,
      tabs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "row c-tabs gap-2.5 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "filters", role: "group", "aria-label": "Mục", "data-tour-at": "course-tabs", children: tabs.map(([k, ten]) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { "data-filter": k, "aria-pressed": tab === k, onClick: (e) => giu(e.currentTarget, () => datTab(k)), children: ten }, k)) }) }) : null,
      tab === "format" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CauTrucDe, { ex }) : tab === "levels" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(ThangDiem, {}) : tab === "lich" ? kyLich === ex ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(LichHoc, { trung: dang }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "card pad flex items-center justify-between gap-y-3 gap-x-5 flex-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "m-0", children: t6("btLichKhacS", { kythi: kyLich, moi: ex }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "flex gap-2.5 flex-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-r", "data-btlich": ex, onClick: (e) => xepTheo(e.currentTarget), children: t6("btLichTheo", { kythi: ex }) }),
          KX.includes(kyLich) ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-o", onClick: (e) => doiKhoa(kyLich, e.currentTarget), children: t6("btLichXem", { kythi: kyLich }) }) : null
        ] })
      ] }) : M ? than(M) : null,
      duoi
    ] });
  }
  var duongKhoa = (noi, goc2) => noi.tab === "lich" && noi.ex === A.kyLich() ? "#/lo-trinh" : noi.mo && noi.ex ? A.url.course(noi.mo) : noi.ex === (kyDaCo()[0] || noi.ex) ? goc2 : A.url.course(noi.ex.toLowerCase());
  dangKy("course", (id = "") => {
    const ky = A.examList().find((e) => e.toLowerCase() === id), PL = A.planned(), c0 = ky ? A.examCur(ky) || PL && A.findCourse(PL.cid) || A.trialCourse(ky) : A.findCourse(id);
    if (!c0 || c0.altOf && !c0.owned && !A.curReady(c0) && !A.dangSoan()) return null;
    const noi = { ex: c0.exam, mo: ky ? "" : id, tab: "all" }, co = A.COURSES.some((c) => c.owned) && A.monthsOn();
    return {
      title: co ? "Khóa học" : t6("ckTitle", { kythi: c0.exam }),
      crumb: co ? void 0 : ["#/khoa-hoc", khach() ? t6("gNavFee") : "Khóa học"],
      edit: () => "#/soan/khoa-hoc/" + (noi.mo || (A.examCur(noi.ex) || c0).id),
      path: () => noi.ex !== c0.exam || noi.tab === "lich" ? duongKhoa(noi, "#/khoa-hoc") : ky && !noi.mo ? A.url.course(id) : A.url.course(noi.mo || (A.examCur(noi.ex) || c0).id),
      than: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TrangKhoa, { ex0: c0.exam, mo0: ky ? "" : c0.id, xem: ky ? void 0 : id, noi })
    };
  });
  dangKy("plan", () => {
    if (!A.hien("lotrinh")) return { title: t6("btTabLich"), crumb: ["#/", "Trang chủ"], edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(KhoaLoTrinh, {}) };
    const ex = A.kyLich(), noi = { ex, mo: "", tab: "lich" };
    return { title: "Khóa học", edit: () => "#/quy-tac-hoc", path: () => duongKhoa(noi, "#/khoa-hoc"), than: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TrangKhoa, { ex0: ex, mo0: "", tab0: "lich", noi }) };
  });

  // man/khoa-hoc/KhoaHoc.tsx
  var import_jsx_runtime18 = __toESM(require_jsx_runtime());
  var t7 = A.uiTx;
  var KHOA = "itts-courses-tab";
  var ls = () => history.state || {};
  var ghiLS = (o, them2) => history[them2 ? "pushState" : "replaceState"](Object.assign({}, history.state, o), "");
  var boNho = () => {
    try {
      sessionStorage.removeItem(KHOA);
    } catch (e) {
    }
  };
  function DanhSachChang() {
    const X2 = A.examList().filter((e) => A.COURSES.some((c) => c.exam === e));
    if (!X2.length) return null;
    const dong = (c) => {
      const I = A.COURSE_INFO[c.id] || {};
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("a", { className: "gl-ci", href: "#/khoa-hoc/" + c.id, children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.courseThumb(c, 36) }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "gl-cit", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: A.courseName(c) }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("small", { children: [I.from && I.to ? `${I.from} → ${I.to}` : c.target || "", c.sessions ? c.sessions + " bài học" : ""].filter(Boolean).join(" · ") })
        ] }),
        c.owned ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "tag t-grn", children: chu("tabOwned", "Đã sở hữu") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "next", s: 16 })
      ] }, c.id);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("details", { className: "card gl-all mt-4.5 p-0 [&[open]_summary]:[border-bottom:1px_solid_var(--line)]", "data-tour-at": "cindex", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("summary", { children: [
        chu("cIndexT", "Xem thông tin từng chặng"),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("small", { children: chu("cIndexS", "Xem nội dung, số bài và mức đạt được của mỗi chặng") })
      ] }),
      X2.map((e) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "gl-cg px-5 pt-3 pb-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h3", { children: e }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-2", children: A.COURSES.filter((c) => c.exam === e && !c.draft).map(dong) })
      ] }, e))
    ] });
  }
  function MoiTuVan({ mo }) {
    const ask = A.goalAsk();
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "exp-note gn-note min-760:[&_p]:flex-[0_1_auto] min-760:[&_p]:mr-2 max-759:[&_b]:text-[13.5px] max-339:[&_b]:text-13", "data-tour-at": "ctabs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "sparkle", s: 20 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: chu("goalNewT", "Tư vấn đạt mục tiêu mới") }),
        ask ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: ask.q }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
        "button",
        {
          type: "button",
          className: "btn btn-sm " + (ask && ask.sub ? "b-o" : "b-r"),
          "data-ctab": "goal",
          "data-gaex": ask ? ask.ex : void 0,
          "data-gagoal": ask ? ask.goal : void 0,
          "data-gaup": ask && ask.up ? "" : void 0,
          onClick: (e) => mo(e.currentTarget, ask),
          children: ask && ask.up ? chu("goalAskBtn", "Xem lộ trình") : ask && ask.sub ? chu("ownGoalChg", "Đổi mục tiêu") : chu("goalNewBtn", "Bắt đầu tư vấn")
        }
      )
    ] });
  }
  function moSan(ask) {
    const G3 = A.goalState, S = G3.get(), { ex, goal } = ask, coLich = !!(S.tk || {}).when, k = [ex, goal, ask.up ? 1 : 0].join("|");
    if (S.nhap && S.nhapK === k) return;
    if (S.exam !== ex || goal && String(S.goal) !== goal || !coLich)
      G3.set(
        Object.assign(
          S.exam === ex ? {} : { now: "", tested: "", nowMode: "self", goal: "" },
          { exam: ex },
          goal ? { goal } : {},
          ask.up || !coLich ? { whenMode: "none" } : {}
        ),
        true
      );
    G3.set({ nhap: 0, nhapK: k }, true);
  }
  function KhoaHoc({ noi }) {
    useDuLieu();
    const giu = useGiuCho(), [tabDat, datTab] = (0, import_react11.useState)(noi.tab), [doi2, datDoi] = (0, import_react11.useState)(false), [gui, datGui] = (0, import_react11.useState)(() => new MayTuVan());
    const mine = A.COURSES.filter((c) => c.owned), co = mine.length > 0, MO = A.monthsOn(), hai = co, tab = hai ? tabDat === "goal" ? "goal" : "own" : "goal";
    noi.tab = tab;
    const chuyen = (to, nut) => {
      if (co && to === "own" && ls().ctabP && !A._ctabQuiet) return history.back();
      if (co) ghiLS({ ctab: to, ctabP: to === "goal" && !A._ctabQuiet ? 1 : 0 }, to === "goal" && !A._ctabQuiet);
      else sessionStorage.setItem(KHOA, to + "|0");
      giu(nut, () => datTab(to));
      A.syncPath();
    };
    const moTuVan = (nut, ask) => {
      if (ask && A.goalState) {
        moSan(ask);
        datGui(new MayTuVan());
        if (ask.up && innerWidth < 900)
          setTimeout(() => {
            const e = document.querySelector("#gl-res, .gl-res");
            if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 76);
          }, 60);
      }
      chuyen("goal", nut);
    };
    const nhanLoTrinh = () => {
      gui.nhan();
      if (co && ls().ctabP) {
        A._veDau = 1;
        history.back();
        return;
      }
      ghiLS({ ctab: "own", ctabP: 0 });
      datGui(new MayTuVan());
      datTab("own");
      A.rerenderView();
      scrollTo(0, 0);
    };
    const nhan = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.afiPickNote ? A.afiPickNote() : "" }), don = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" });
    if (tab === "goal") {
      const PL = !co && !(A.auth && A.auth.guest) ? A.planned() : null, cPL = PL && PL.cid ? A.findCourse(PL.cid) : void 0, H = PL && PL.cid ? A.heroCta() : null, s = H && H.s, c = H && H.c;
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        nhan,
        hai ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("button", { type: "button", className: "btn b-link co-back self-start inline-flex items-center gap-1.5 p-0", "data-ctab": "own", onClick: (e) => chuyen("own", e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "back", s: 16 }),
          " " + (new Set(mine.map((x) => x.exam)).size > 1 ? chu("goalBackN", "Về các khóa đang học") : chu("goalBack", "Về khóa đang học"))
        ] }) : null,
        cPL && MO ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(HangKhoa, { X: [cPL.exam] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.earlyBanner() }),
        don,
        H && s && c ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          MoDau,
          {
            tren: A.courseName(c),
            ten: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
              t7("hzLesson", { n: s.no }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("br", {}),
              s.title
            ] }),
            phu: H.note + (/[.!?]$/.test(H.note) ? "" : "."),
            nut: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("a", { className: "btn b-r", href: H.href, children: [
                (H.started ? t7("hzGoOn") : H.btn) + " ",
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "next", s: 18 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.buyMoBtn(c, "b-o") }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { type: "button", className: "btn b-link", "data-gdoi": "", "aria-expanded": doi2, onClick: (e) => giu(e.currentTarget, () => datDoi(!doi2)), children: chu("ownGoalChg", "Đổi mục tiêu") })
            ] })
          }
        ) : null,
        s && !doi2 ? null : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { "data-tour-at": "goalplan", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(BoTuVan, { M: gui, nhan: nhanLoTrinh }) }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(DanhSachChang, {})
      ] });
    }
    if (MO)
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        nhan,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.earlyBanner() }),
        don,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TrangKhoa, { ex0: kyDaCo()[0], mo0: "", noi: noi.k, duoi: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(MoiTuVan, { mo: moTuVan }) })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
      nhan,
      hai ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(MoiTuVan, { mo: moTuVan }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.earlyBanner() }),
      don,
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.startAskAll() }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("section", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "luoi g-own [&:has(.hz)]:grid-cols-[minmax(0,1fr)]", children: [
        mine.map((c) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TheKhoaGon, { c }, c.id)),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TheNangCap, {})
      ] }) })
    ] });
  }
  dangKy("courses", () => {
    const co = A.COURSES.some((c) => c.owned) ? 1 : 0;
    const [nho, luc] = String(sessionStorage.getItem(KHOA) || "").split("|");
    let tab = luc == null || +luc === co ? nho : "";
    if (co) {
      boNho();
      if (tab) ghiLS({ ctab: tab });
      else tab = ls().ctab || "";
    }
    const noi = { tab, k: { ex: "", mo: "", tab: "all" } };
    return {
      title: "Khóa học",
      edit: () => noi.tab === "goal" ? "#/chon-lo-trinh" : "#/soan/khoa-hoc",
      path: () => noi.tab === "goal" || !noi.k.ex ? "#/khoa-hoc" : duongKhoa(noi.k, "#/khoa-hoc"),
      than: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(KhoaHoc, { noi })
    };
  });

  // man/tu-van/TuVan.tsx
  var import_jsx_runtime19 = __toESM(require_jsx_runtime());
  function TuVan({ M }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
      G().intro ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "gl-intro", children: G().intro }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(BoTuVan, { M })
    ] });
  }
  dangKy("goal", (ky) => ({
    title: G().title || "Tư vấn đạt mục tiêu",
    crumb: ["#/khoa-hoc", "Khóa học"],
    edit: () => "#/chon-lo-trinh",
    than: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(TuVan, { M: new MayTuVan(ky) })
  }));
  function KiemTraDauVao({ ex }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      KiemTra,
      {
        ex,
        trang: true,
        lam: (nut, f) => {
          f();
          veLai(nut);
        },
        dung: (muc) => {
          A.goalState.set({ exam: ex, nowMode: "test", tested: muc, now: muc, tOpen: false });
          A.tuVan.de.daDung(ex);
          A.loc.hash = A.url.goal(ex);
        }
      }
    );
  }
  dangKy("placement", (ky) => {
    const XS = A.tuVan.kyThi(), ex = XS.find((x) => x.toLowerCase() === String(ky || "").toLowerCase()) || A.goalState.get().exam || XS[0];
    return {
      title: (G().test || {}).title || "Kiểm tra trình độ",
      crumb: [A.url.goal(ex), G().title || "Chọn lộ trình"],
      edit: () => "#/chon-lo-trinh",
      than: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(KiemTraDauVao, { ex })
    };
  });

  // man/khach/HoiLoTrinh.tsx
  var import_react14 = __toESM(require_react());

  // man/khach/chung.tsx
  var import_react12 = __toESM(require_react());
  var import_jsx_runtime20 = __toESM(require_jsx_runtime());
  var K = () => A.khach;
  var U = (k, d, v) => A.dien(A.uiRaw(k) || d, v);
  var TenBe2 = () => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.buddyName ? A.buddyName() : "Bé Cam" });
  function Hinh({ mood, s }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.buddyArt(mood, s) });
  }
  var chonKy = (XS) => {
    const g = A.guestExam(), e = A.goalState.get().exam;
    return XS.includes(g) ? g : XS.includes(e) ? e : XS[0];
  };
  function ThanhKyThi({ XS, ex, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "sh-seg", role: "radiogroup", "aria-label": U("gExamQ", "Bạn thi gì?"), children: XS.map((e) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", role: "radio", "data-gtex": e, "aria-checked": e === ex, onClick: (ev) => bam(e, ev.currentTarget), children: e }, e)) });
  }
  var toiTuVan = (buoc) => {
    K().de.luu(null);
    K().datBuoc(buoc);
    A.loc.hash = "#/tu-van";
  };
  var NutZalo = ({ cls = "btn b-r", chu: chu2, bam }) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: cls, "data-gfzalo": "", onClick: bam || (() => A.zaloAsk(K().tomTat(K().nay()))), children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: cls.includes("b-link") ? "zalo" : "chat", s: 16 }),
    " " + chu2
  ] });
  function DaChon({ X: X2, nay, bam }) {
    const L5 = K().daChon(X2);
    if (!L5.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "gx-picks", "aria-label": U("gxPicksL", "Bạn đã chọn, bấm để sửa"), children: L5.map(
      ([k, v]) => k === nay ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "gx-pick on", "aria-current": "step", children: v }, k) : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "gx-pick", "data-gxstep": k, title: U("gxPickEdit", "Bấm để sửa"), onClick: (e) => bam(k, e.currentTarget), children: [
        v,
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: "pen", s: 12 })
      ] }, k)
    ) });
  }
  var canhKy = (ex) => ex === "TOEIC" ? "video-hoi" : "be-cau";
  var LOI = {
    "be-cau": [
      [0, "hi", "gxSay_be1", "Xem nè, bạn ấy đang làm câu hỏi trong bài học."],
      [3, "think", "gxSay_be2", "Chọn sai là mình giải thích liền, khỏi đoán mò!"]
    ],
    "video-hoi": [
      [0, "hi", "gxSay_vh1", "Bài giảng TOEIC chạy như video bình thường."],
      [3.6, "think", "gxSay_vh2", "Tới chỗ quan trọng, video dừng lại hỏi bạn."],
      [8.2, "win", "gxSay_vh3", "Trả lời xong mới học tiếp, nhớ lâu hơn hẳn!"]
    ],
    "lo-trinh": [
      [0, "hi", "gxSay_lt1", "Có ngày thi, app chia việc tới đúng hôm đó."],
      [2.6, "ok", "gxSay_lt2", "Mở app ra là biết hôm nay học gì."]
    ],
    "thi-thu-diem": [
      [0, "win", "gxSay_tt1", "Nộp bài thi thử là có điểm liền."],
      [4.2, "think", "gxSay_tt2", "Có điểm từng kỹ năng, biết mình yếu chỗ nào."]
    ],
    "so-cau-sai": [
      [0, "think", "gxSay_sc1", "Câu nào sai, app ghi vào sổ cho bạn."],
      [3.6, "ok", "gxSay_sc2", "Bấm Làm lại câu này, ôn đúng chỗ còn yếu."]
    ]
  };
  function DienThoai({ c, nho, luc }) {
    const v = (0, import_react12.useRef)(null), po = `assets/gioi-thieu/vd/${c}.webp`, [yen] = (0, import_react12.useState)(() => {
      const m = navigator.connection;
      return matchMedia("(prefers-reduced-motion: reduce)").matches || !!(m && (m.saveData || /2g/.test(m.effectiveType || "")));
    });
    (0, import_react12.useLayoutEffect)(() => {
      const o = v.current;
      if (!o || !("IntersectionObserver" in window)) return;
      o.muted = true;
      const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting ? void o.play().catch(() => {
      }) : o.pause()), { threshold: 0.35 });
      io.observe(o);
      return () => io.disconnect();
    }, [c]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "gx-dev ph" + (nho ? " sm" : ""), children: yen ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("img", { src: po, alt: "", loading: "lazy" }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      "video",
      {
        ref: v,
        "data-gxv": c,
        src: `assets/gioi-thieu/vd/${c}.mp4`,
        poster: po,
        muted: true,
        loop: true,
        playsInline: true,
        preload: "none",
        "aria-hidden": "true",
        tabIndex: -1,
        onTimeUpdate: luc ? (e) => luc(e.currentTarget.currentTime) : void 0
      },
      c
    ) });
  }
  function SanKhau({ c, loi, mat = "win", co = 96 }) {
    const L5 = LOI[c], goc2 = (0, import_react12.useRef)(null), bong = (0, import_react12.useRef)(null), [luc, datLuc] = (0, import_react12.useState)({ c, k: 0 }), k = luc.c === c ? luc.k : 0, ma = loi ? mat : L5[k][1], MAT = loi ? [mat] : [...new Set(L5.map((x) => x[1]))];
    (0, import_react12.useLayoutEffect)(() => {
      if (!("IntersectionObserver" in window)) return;
      const co2 = document.documentElement.classList, g = goc2.current, dem = () => co2.toggle("gx-stg-in", !!document.querySelector('.gx-stg[data-in="1"]')), io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => g.dataset.in = e.isIntersecting ? "1" : "");
          dem();
        },
        { threshold: 0.2 }
      );
      io.observe(g);
      return () => {
        io.disconnect();
        g.dataset.in = "";
        dem();
      };
    }, []);
    const doi2 = (giay) => {
      let i = 0;
      L5.forEach((x, j) => {
        if (giay >= x[0]) i = j;
      });
      if (i === k) return;
      datLuc({ c, k: i });
      const b = bong.current;
      b.classList.remove("gx-pop");
      void b.offsetWidth;
      b.classList.add("gx-pop");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "gx-stg grid grid-cols-[minmax(0,1fr)_auto] [align-items:end] gap-3.5 max-759:grid-cols-[minmax(0,1fr)_188px] max-759:gap-2", "data-stg": c, "data-fix": loi ? "1" : void 0, ref: goc2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "gx-stbe flex flex-col items-end gap-1.5 pb-7 min-w-0 max-759:pb-3 cursor-pointer", onClick: () => A.assistOpen && A.assistOpen(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "gx-obub [&_p]:mx-0 [&_p]:mt-0.5 [&_p]:mb-0 gx-pop", "aria-live": "polite", ref: bong, children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(TenBe2, {}),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { children: loi || U(L5[k][2], L5[k][3]) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "gx-oart flex-none leading-[0] max-759:[&_svg]:w-21 max-759:[&_svg]:h-21", children: MAT.map((m) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { "data-mood": m, hidden: m !== ma, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Hinh, { mood: m, s: co }) }, m)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DienThoai, { c, luc: loi ? void 0 : doi2 })
    ] });
  }
  function HocPhiThang({ ex, gm, N, nhan, dam, gon: gon2, R: R0 }) {
    const ve = useDuLieu(), sig = String((N || {}).sig || ""), mx = Math.max(1, Math.round(+(G().mMax || 0) || 12)), [kemTu, datKemTu] = (0, import_react12.useState)(false), coKem = !R0 && !!A.mentorKem(ex, 1) && A.comboMarks(A.GOAL, ex).length > 0, kem = R0 && R0.ok && R0.kemMarks || (coKem && kemTu ? A.comboMarks(A.GOAL, ex) : null), m0 = K().thang.nay(ex, gm, sig), m = kem ? kem.find((x) => x >= m0) || kem[kem.length - 1] : m0, MK = coKem && kemTu ? A.mentorKem(ex, m) : void 0, R = R0 && R0.ok && !R0.cls ? K().tinhCaThem(K().nay(), m) : R0, ST = kem || Array.from({ length: mx }, (_, k) => k + 1), P = A.monthPlan(m, ex), X2 = G().text || {}, them2 = R && R.ok ? R.totalPrice - R.planPrice : 0, hoan = A.hoanTx();
    const dat = (v) => {
      K().thang.dat(ex, Math.min(mx, Math.max(1, v)), gm, sig);
      ve();
    };
    const doi2 = (nut2, f) => {
      const M = new MayTuVan();
      f(M);
      M.S.nhap = 1;
      A.tuVan.luu(M.S);
      veLai(nut2);
    };
    const mua = () => {
      const XB = K().nay(), RB = XB.ex === ex && XB.goal && XB.now ? K().tinhCaThem(XB, m) : null, cid = RB && RB.ok && RB.courses.length && RB.courses[0].id || A.pathOf(ex)[0];
      const gio2 = Object.assign({}, R && !R.cls && coMucThem(R) && RB && RB.ok ? RB.cart : {}, { items: [{ cid, plan: "mo:" + m }] }, MK ? { mentor: MK.id } : {});
      if (!A.muaOn()) {
        const T = XB.ex === ex && XB.goal ? K().tomTat(XB) : null, goi = String((A.UI_TEXT || {}).zsMo || "").split("{")[0];
        return A.muaHoi(gio2, T ? [T.ask, ...(T.lines || []).filter((x) => !goi || !x.startsWith(goi))] : []);
      }
      if (cid) A.checkout(gio2);
    };
    const nut = (b, dau, ten, tat) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "gx-pm w-10 h-10 rounded-12 border-[1.5px] border-line bg-card text-ink [font:600_20px/1_inherit] cursor-pointer disabled:opacity-40 disabled:cursor-default", "data-gxmo": b, "aria-label": ten, disabled: tat, onClick: () => dat(ST[ST.indexOf(m) + b] || m), children: dau });
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "gx-mo flex flex-col gap-1.5", "data-ex": ex, "data-gm": gm || 0, "data-sig": sig, children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "gx-moh flex items-center justify-between gap-2.5", children: nhan ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "gx-eb", children: nhan }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: U("gxMoT", "Chọn số tháng học") }) }),
      coKem ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "sh-seg flex mx-0 mt-2 mb-3.5 [&_button]:flex-1", role: "radiogroup", "aria-label": U("gxKemH", "Cách học"), children: [false, true].map((k) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", role: "radio", "data-gxkem": k ? 1 : 0, "aria-checked": kemTu === k, onClick: () => datKemTu(k), children: k ? U("gxKem1", "Kèm Mentor") : U("gxKem0", "Tự học") }, String(k))) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
        ThanhKeo,
        {
          q: "gxmo",
          moc: ST,
          nay: m,
          chu: (v) => v + " " + U("gCcMonth", "tháng"),
          nhan: U("gMoPick", "Kéo để chọn số tháng"),
          vach: A.moMarks(ST, U("gCcMonth", "tháng"), !!kem),
          keo: dat,
          truoc: nut(-1, "−", U("gxMoLess", "Bớt một tháng"), m <= ST[0]),
          sau: nut(1, "+", U("gxMoMore", "Thêm một tháng"), m >= ST[ST.length - 1])
        },
        kem ? "kem" : "app"
      ),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { id: "gx-mo-info", "aria-live": "polite", children: P ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "gx-moi flex justify-between gap-3 items-start mt-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { children: A.endLine(ex, m, gon2 && R0 ? A.moHet(R0, m, A.UI_TEXT.gxMoEnd, A.UI_TEXT.gxMoEndT) : U("gxMoEnd", "Học tới {ngay}.", { kythi: ex, ngay: A.moEnd(m).toLocaleDateString("vi-VN") })) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "gx-fit", children: [
            gm && !gon2 ? A.moFit(m, N || { gm }) : null,
            gm && m !== gm && !(kem && !kem.includes(gm)) ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "b-link ml-1 [font-size:inherit] p-0", "data-gxmo-to": gm, onClick: () => dat(gm), children: U("gxMoBack", "Về {thang} tháng", { thang: gm }) })
            ] }) : null
          ] }),
          kem ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "gx-fit", children: MK ? MK.sub : A.uiTx("mtKemMoc", { ds: kem.join(", ") }) }) : ((h) => !gon2 || A.campLive(ex).length || m === gm && !/camp-l trong/.test(h) ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h }) : null)(A.campLine(m, ex, (x) => A.monthPlan(x, ex).price, "gxmo", "", true, (N || { gm: void 0 }).gm))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "gx-mop text-right flex-none", children: [
          gm ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: U("gxMoSum", "Tổng {thang} tháng", { thang: m }) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.campWas(m, ex, P.price) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: A.money(P.price + (MK ? MK.price : 0)) })
        ] })
      ] }) : null }),
      R && R.ok && !R.cls && coMucThem(R) ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "gx-add mx-0 mt-3.5 mb-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("h4", { children: [
          X2.addTitle || "Bạn muốn thêm gì không?",
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.addonTipBtn ? A.addonTipBtn(R.exam) : "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          MucThemNua,
          {
            S: A.goalState.get(),
            R,
            viec: {
              che: (c, o) => doi2(o, (M) => M.xemCach(c)),
              tich: (id, co, o) => doi2(o, (M) => M.themBot(id, co)),
              keo: (a, n) => doi2(null, (M) => M.soLuong(a, n)),
              lop: (co, o) => doi2(o, (M) => M.lop(co))
            }
          }
        )
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "gx-tot [&:empty]:hidden flex justify-between items-center gap-3 mx-0 mt-2 mb-1 text-15 [&_small]:block [&_small]:text-13 [&_small]:text-faint [&_b]:text-20", id: "gx-tot", "data-add": them2, "aria-live": "polite", children: P ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
          String(X2.addAll || "Tổng cộng"),
          them2 > 0 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: String(X2.addSum || "").replace("{gia}", A.money(them2)) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: A.money(P.price + them2) })
      ] }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: `btn ${dam ? "b-r gx-solid" : "b-o"} gx-buy mt-2`, "data-gxbuy": m, onClick: mua, children: [
        A.muaOn() ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: "chat", s: 18 }),
          " "
        ] }),
        MK ? U("gxBuyKem", "Mua {thang} tháng kèm Mentor", { thang: m }) : U("gxBuy", "Mua {thang} tháng", { thang: m })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "gx-sm mt-2", children: A.packNote(ex) }),
      hoan ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "gx-sm gx-norf", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: hoan }) }) : null
    ] });
  }
  function OChang({ c, i, hop, nho, chan: chan2, href }) {
    const ruot = /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "w-7.5 h-7.5 rounded-[50%] bg-card text-redI grid place-items-center font-bold text-14", children: i + 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: U("gfLeg", "Chặng {ten}", { ten: K().chang(c.id) }) }),
      hop ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag t-grn", children: U("gtFit", "Trong lộ trình của bạn") }) : null,
      nho,
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "mt-auto pt-1.5 text-14 font-semibold flex items-center gap-1.5 flex-wrap text-redI [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1", children: chan2 })
    ] });
    const cls = "gx-lc" + (hop ? " fit" : "");
    return href ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { className: cls, href, children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: cls, children: ruot });
  }

  // man/khach/KetQuaKhach.tsx
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  var NutTaoTaiKhoan = ({ cls, children }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: cls, "data-login": "save", "data-login-tab": "signup", children });
  function KetQuaKhach({ X: X2, toi: toi2 }) {
    const R = K().tinh(X2), zalo = A.zaloNo(), hoi = zalo ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(NutZalo, { chu: U("gfWhyZalo", "Hỏi tư vấn viên qua Zalo") }) : null;
    if (!R.ok)
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "gx-res flex flex-col gap-4.5", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h2", { className: "text-22 mx-0 mt-0 mb-2", children: U("gfErrT", "Chưa tính được lộ trình") }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "muted", children: U("gfErr", "App chưa có chặng học cho mức này. Bạn chọn lại hoặc hỏi tư vấn viên nhé.") }),
        hoi
      ] }) });
    if (!R.courses.length)
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "gx-res flex flex-col gap-4.5", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h2", { className: "text-22 mx-0 mt-0 mb-2", children: U("gfHaveT", "Bạn đã đạt mức này") }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "muted", children: U("gfHave", "Trình độ của bạn đã bằng mức này. Bạn chọn mục tiêu cao hơn nhé.") }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "btn b-o", "data-gxstep": "goal", onClick: (e) => toi2("goal", e.currentTarget), children: U("gxPickGoal", "Chọn mục tiêu khác") }),
        " ",
        hoi
      ] }) });
    const RW = R.cls ? R.weeks : R.ownW || R.weeks, ids = [...new Set(R.courses.map((c) => c.id))], lop = R.cls ? Math.ceil(R.courses[0].sessions / R.perWeek) : 0, SP = R.cls ? [{ id: R.cls.cid, weeks: lop }].concat(R.weeks > lop ? [{ id: "mock", weeks: R.weeks - lop }] : []) : A.goalSplit(Object.assign({}, R, { weeks: RW })), tuan = (id) => (SP.find((x) => x.id === id) || { weeks: 0 }).weeks;
    const SAY = A.goalSay(R, G()), HE = A.goalHead(R, G(), A.goalSoon(R)), treHan = HE.fit === "late", MK = new MayTuVan(), KN = A.goalState.khuyen(Object.assign({}, X2.S, { exam: X2.ex, goal: X2.goal, plan: null })), I0 = A.COURSE_INFO[R.courses[0].id] || {}, bacNay = X2.LD.findIndex((l) => l[0] === X2.now), bacDau = X2.LD.findIndex((l) => l[0] === String(I0.from || "")), coNhanh = R.courses.some((c) => (A.findCourse(c.id) || {}).altOf), coThe = coTheTocDo(R);
    const ghi = [
      !coNhanh && bacNay >= 0 && bacDau > bacNay ? U("gfBelow", "Chặng đầu tiên dành cho người ở mức {muc} nên vài bài đầu có thể hơi khó.", { muc: X2.LD[bacDau][1] }) : "",
      !R.cls && X2.S.nowMode === "test" && X2.S.tested ? U("gfTestHint", "Bài này chưa kiểm tra Nghe, Nói, Viết.") : ""
    ].filter(Boolean);
    const gm = R.cls ? 0 : +(R.sugMonths || (R.plan || {}).months || (R.plan || {}).mo || 0), GIO = K().gio().map((x) => +x[0]);
    if (!GIO.includes(+R.hpd)) GIO.push(+R.hpd);
    GIO.sort((a, b) => a - b);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-res flex flex-col gap-4.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-resg grid grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] gap-4.5 [align-items:start] max-900:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-resl flex flex-col gap-3 min-w-0 max-900:contents", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-card gx-route bg-[color:var(--gxP)] [box-shadow:none]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "gx-eb", children: U("gfResT", "Lộ trình {kythi} {dau} của bạn", { kythi: R.exam, dau: R.goal }) }),
            KN ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              KhuyenChonGoi,
              {
                K: KN,
                doi: (d, nut) => {
                  const p = d.plan ? +d.plan.slice(3) : 0;
                  if (p) K().thang.dat(R.exam, p, gm, String(A.moNeedOf(R).sig || ""));
                  MK.doiTheo(p ? Object.assign({}, d, { plan: null }) : d);
                  if (d.weeks) MK.S.gf = Object.assign({}, MK.S.gf, { when: 1, wd: 0 });
                  A.tuVan.luu(MK.S);
                  veLai(nut);
                },
                hoanTac: MK.S.undo ? (nut) => {
                  MK.hoanTac();
                  A.tuVan.luu(MK.S);
                  veLai(nut);
                } : null
              }
            ) : null,
            coThe ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              TheTocDo,
              {
                S: X2.S,
                R,
                gan: "data-gf",
                chon: (id, nut) => chonTocDo(X2, id, nut),
                dat: (id, nut) => {
                  A.goalState.paceSet(A.goalState.get(), id);
                  veLai(nut);
                }
              }
            ) : null,
            R.cls && HE.fit !== "low" ? null : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-hpd flex flex-col gap-2 mx-0 mt-1.5 mb-3.5 text-14 text-mute", children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: U("gfHpdQ", "Mỗi ngày bạn học được bao lâu?") }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "sh-seg", role: "radiogroup", children: GIO.map((h) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", role: "radio", "data-gf": "hpd", "data-gv": h, "aria-checked": +R.hpd === h, onClick: (e) => traLoi("hpd", String(h), e.currentTarget), children: A.goalHpdTx(h) }, h)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("details", { className: "gl-more mt-5 [border-top:1px_solid_var(--line)]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("summary", { children: [
                (G().text || {}).moreT,
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Icon, { ve: "down", s: 18 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "gl-sub mx-0 mt-1 mb-0 text-17 font-semibold leading-[1.35]", children: HE.sub }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "gl-why", children: R.cls ? SAY.hours : HE.big }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("ol", { className: "gx-legs [list-style:none] mx-0 mt-0 mb-3 p-0 [&_li:first-child]:[border-top:0]", children: [
                ids.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("i", { children: i + 1 }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("b", { children: [
                    U("gfLeg", "Chặng {ten}", { ten: K().chang(id) }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Html, { h: A.curBtn(id) })
                  ] }),
                  tuan(id) ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan(id), "con") }) }) : null
                ] }, id)),
                tuan("mock") ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("li", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("i", { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Icon, { ve: "timer", s: 13 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("b", { children: U("gfMockLeg", "Luyện đề trước khi thi") }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan("mock"), "con") }) })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Html, { h: A.curCmp(R.speeds[0].cid) }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(KhaNangDat, { R })
            ] }),
            ghi.map((n) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "text-14 text-mute mx-0 mt-2 mb-0", children: n }, n))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "gx-after grid grid-cols-[1fr_1fr] gap-3 max-900:grid-cols-[1fr]", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(NutTaoTaiKhoan, { cls: "gx-tile", children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "w-10 h-10 rounded-12 bg-card grid place-items-center text-redI flex-none", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Icon, { ve: "user", s: 20 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("b", { children: U("gfSaveLink", "Tạo tài khoản miễn phí") }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { children: U("gfSaveHint", "Lộ trình của bạn được giữ lại") })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Icon, { ve: "next", s: 16 })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-card gx-buyc sticky top-[var(--dinh,84px)] max-900:static", children: [
          R.cls ? zalo ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(NutZalo, { cls: "btn b-r gx-cta gx-solid", chu: U("gfClsBtn", "Hỏi lịch lớp qua Zalo") }) : null : null,
          R.cls ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "gx-cls mt-3.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("b", { children: [U("gfClsT", "Lớp cấp tốc"), X2.ex, R.goal].join(" ") }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "muted", children: R.cls.fee ? U("gfFeeCls1", "Học phí lớp {gia}. Tư vấn viên sẽ báo lịch học.", { gia: A.money(R.cls.fee) }) : U("gfFeeCls", "Tư vấn viên sẽ báo riêng học phí và lịch lớp.") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(HocPhiThang, { ex: R.exam, gm, N: gm ? A.moNeedOf(R) : null, nhan: U("gxFeeT", "Học phí"), dam: true, gon: !!gm, R: K().tinhCaThem(X2) }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "gx-sm", children: U("gxFeeNote", "Chưa gồm lệ phí thi.") }),
            zalo && (A.muaOn() || treHan) ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
              NutZalo,
              {
                cls: "btn b-link",
                chu: treHan ? U("gfLateZalo", "Nhờ tư vấn viên tìm cách kịp ngày thi") : U("gxZalo", "Hỏi thêm tư vấn viên qua Zalo")
              }
            ) : null
          ] })
        ] })
      ] }),
      R.cls ? null : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(KhoiKem1, { ex: R.exam, dau: R.goal, daKiemTra: X2.S.nowMode === "test" && !!X2.S.tested }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "flex gap-4.5 flex-wrap justify-center text-14 m-0", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        "button",
        {
          type: "button",
          className: "btn b-link",
          "data-gfreset": "",
          onClick: (e) => {
            K().lamLai();
            veLai(e.currentTarget);
            scrollTo(0, 0);
          },
          children: U("gfReset", "Làm lại từ đầu")
        }
      ) })
    ] });
  }

  // man/khach/TrangKhach.tsx
  var import_react13 = __toESM(require_react());
  var import_jsx_runtime22 = __toESM(require_jsx_runtime());
  function TheTo({ k, ds, ten, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "gx-oq font-bold text-[length:clamp(18px,1.6vw,20px)] mx-0 mt-1 mb-0", children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-big text-[length:clamp(40px,5vw,56px)] font-bold tracking-[-.03em] leading-none grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 max-759:gap-2 [&>button:focus-visible]:[outline:2px_solid_var(--ac)] [&>button:focus-visible]:[outline-offset:2px]" + (ds.length > 4 ? " n5" : ds.length > 3 ? " n4" : ""), role: "radiogroup", "aria-label": ten, children: ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", role: "radio", "aria-checked": "false", ...{ ["data-" + k]: x[0] }, onClick: (e) => bam(x[0], e.currentTarget), children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: x[1] }),
        x[2] ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: x[2] }) : null
      ] }, x[0])) })
    ] });
  }
  function HangDaChon({ k, ds, ten, nay, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-orow2 flex items-center gap-3 flex-wrap max-600:gap-y-1.5 max-600:gap-x-2 max-600:flex-nowrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "min-w-16 text-14 font-semibold text-mute max-600:min-w-14.5 max-600:text-13", children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-pills flex flex-wrap gap-2 max-600:[&_button]:px-3.25 max-600:[&_button]:py-1.75 max-600:[&_button]:text-14", role: "radiogroup", "aria-label": ten, children: ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", role: "radio", "aria-checked": x[0] === nay, ...{ ["data-" + k]: x[0] }, onClick: (e) => bam(x[0], e.currentTarget), children: [
        x[0] === nay ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { ve: "check", s: 14 }) : null,
        x[1]
      ] }, x[0])) })
    ] });
  }
  var gon = (t8) => {
    const v = t8.replace(/^(Mới bắt đầu, |Khoảng |Đã có )/, "");
    return v.charAt(0).toUpperCase() + v.slice(1);
  };
  var khoangMuc = (e) => {
    const L5 = A.goalState.goals(e).map((g) => g[0]);
    return L5.length > 2 ? U("gxExRange", "{a} đến {b}", { a: L5[0], b: L5[L5.length - 1] }) : L5.join(", ");
  };
  var hienKetQua = () => setTimeout(() => {
    const o = document.querySelector(".gx-oroute .gx-oout");
    if (o && o.getBoundingClientRect().bottom > innerHeight - 70)
      o.scrollIntoView({ block: o.offsetHeight > innerHeight - 200 ? "start" : "center", behavior: muot() });
  }, 60);
  var xemGoi = (hpd) => {
    const X2 = K().nay();
    if (!X2.hpd) datGf({ hpd }, { hpd: 1 });
    if (X2.when === "") datGf({ whenMode: "none" }, { when: 1 });
    toiTuVan("res");
  };
  var datGf = (p, f) => A.goalState.set(Object.assign(p, { gf: Object.assign({}, A.goalState.get().gf || {}, f) }));
  function chonKyThi(e) {
    A.store.get().gExam = e;
    A.store.save();
    A.setGuestExam(e);
    if (A.goalState.get().exam !== e) datGf({ exam: e, goal: "", now: "", tested: "", nowMode: "self" }, { goal: 0, now: 0 });
  }
  function chonDauRa(v) {
    const O3 = K().moDau(), LD = A.goalState.ladder(O3.ex), bac = (x) => LD.findIndex((l) => l[0] === x), hoiLai = O3.now && bac(v) > 0 && bac(O3.now) >= bac(v);
    datGf(Object.assign({ exam: O3.ex, goal: v }, hoiLai ? { now: "", tested: "", nowMode: "self" } : {}), Object.assign({ goal: 1 }, hoiLai ? { now: 0 } : {}));
    hienKetQua();
  }
  function chonDangO(v) {
    datGf({ exam: K().moDau().ex, now: v, nowMode: "self" }, { now: 1 });
    hienKetQua();
  }
  function MoDauKhach() {
    const X2 = K().nay(), O3 = K().moDau(), { XS, ex, GL, NL, goal, now, hpd, hpdOn } = O3, du = !!(ex && goal && now), f = O3.S.gf || {}, R = du ? A.goalState.run(
      Object.assign({}, O3.S, {
        exam: ex,
        goal,
        now,
        nowMode: O3.S.nowMode === "test" && O3.S.tested === now ? "test" : "self",
        hpd,
        whenMode: f.when ? O3.S.whenMode : "none",
        picks: null,
        plan: null
      })
    ) : null, ok = !!(R && R.ok), RW = R && ok ? R.cls ? R.weeks : R.ownW || R.weeks : 0, ids = R && ok ? [...new Set(R.courses.map((c) => c.id))] : [], SP = R && ok ? A.goalSplit(Object.assign({}, R, { weeks: RW })) : [], tuan = (id) => (SP.find((x) => x.id === id) || { weeks: 0 }).weeks, gm = R && ok && !R.cls ? +(R.sugMonths || (R.plan || {}).months || 0) : 0, P = gm ? R.plan && +(R.plan.months || 0) === gm ? R.plan : A.monthPlan(gm, ex) : null, tuHoc = ok && !!ids.length && !R.cls, raLoTrinh = du && ok && !R.cls;
    const tenChang3 = (id, i) => {
      const I = A.COURSE_INFO[id];
      return i === 0 && R.nowFrom && I && I.to ? R.nowFrom + " → " + I.to : K().chang(id);
    };
    const lam = (g) => (v, nut) => {
      g(v);
      veLai(nut);
    };
    const tenNay = (v) => (NL.find((x) => x[0] === v) || [])[2] || v;
    const hoi = !ex ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TheTo, { k: "gxoex", ds: XS.map((e) => [e, e, khoangMuc(e)]), ten: U("gExamQ", "Bạn thi gì?"), bam: lam(chonKyThi) }) : !goal ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TheTo, { k: "gxog", ds: GL.map((g) => [g[0], g[0], g[1] || ""]), ten: U("gxOpenGoalQ", "Bạn cần đạt mức nào?"), bam: lam(chonDauRa) }) : !now ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TheTo, { k: "gxon", ds: NL.map((x) => [x[0], x[2] || x[0], gon(x[1])]), ten: U("gxOpenNowQ", "Bây giờ bạn đang ở mức nào?"), bam: lam(chonDangO) }) : ok && !R.cls ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-orow flex flex-col gap-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U("gxOpenHpd", "Mỗi ngày bạn học được") }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "sh-seg gx-oseg mb-4" + (hpdOn ? "" : " gx-osug"), role: "radiogroup", "aria-label": U("gxOpenHpd", "Mỗi ngày bạn học được"), children: K().gio().map((h) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        "button",
        {
          type: "button",
          role: "radio",
          "data-gxoh": h[0],
          "aria-checked": h[0] === hpd,
          onClick: (e) => lam((v) => datGf({ hpd: +v }, { hpd: 1 }))(String(h[0]), e.currentTarget),
          children: h[1]
        },
        h[0]
      )) }),
      hpdOn ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "gx-ohint mx-0 -mt-0.5 mb-0 text-[13.5px] text-ink2", children: U("gxOpenHpdS", "Đang tính theo mức nhiều bạn chọn, bấm để đổi") })
    ] }) : null;
    const gioTx = K().tenGio(hpd);
    const lo = !du ? null : !ids.length ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "m-0 text-15 text-ink2", children: U("gxOpenNoRoute", "Mức này cần tư vấn riêng. Bạn trả lời thêm vài câu để app tính kỹ hơn nhé.") }) : R.cls ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "m-0 text-15 text-ink2", children: U("gxOpenCls", "Cấp tốc là lớp có giáo viên. Tư vấn viên sẽ báo lịch học.") }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-oout bg-[color-mix(in_srgb,var(--bac,#C2410C)_7%,var(--card))] rounded-16 px-4 py-3.5 flex flex-col gap-2.5", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-owk flex flex-wrap flex-col items-start gap-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: U("gxOpenWk", "{tuan}", { tuan: A.lauR(R) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U("gxOpenWkS", "mỗi ngày học {gio}", { gio: gioTx }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("ol", { className: "gx-olegs [list-style:none] m-0 p-0 flex flex-row gap-1.5 max-759:flex-col min-760:[&:has(>li:nth-child(4))]:grid min-760:[&:has(>li:nth-child(4))]:grid-cols-[repeat(2,minmax(0,1fr))]", children: [
        ids.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("li", { style: kieu2({ "--w": tuan(id) || 1 }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: U("gfLeg", "Chặng {ten}", { ten: tenChang3(id, i) }) }),
          tuan(id) ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan(id), "con") }) }) : null
        ] }, id)),
        tuan("mock") ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("li", { className: "mk", style: kieu2({ "--w": tuan("mock") }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: U("gxOpenMock", "Luyện đề") }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan("mock"), "con") }) })
        ] }) : null
      ] }),
      R.W && RW > R.W ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "m-0 text-[13.5px] text-ink2", children: U("gxOpenLate", "Bạn thi sau {w}. Gói gợi ý có cách học hợp với ngày thi này.", { w: A.goalWhenTx(R.W) }) }) : null,
      P ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-ofee flex justify-between items-baseline gap-3 [border-top:1px_solid_var(--line)] pt-3 text-15", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U("gxOpenFee", "Học phí {thang} tháng", { thang: gm }) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: A.money(P.price || 0) })
      ] }) : null
    ] });
    const V = { co: tenNay(now), dau: goal, tuan: R ? A.lauR(R) : "" }, loi = !ex ? "" : du && tuHoc ? U("gxOpenSay2", "Từ {co} lên {dau} mất khoảng {tuan}. Bạn xem gói gợi ý bên dưới nha!", V) : !goal ? U("gxOpenAsk2", "Bạn cần đạt mức nào của {kythi}?", { kythi: ex }) : !now ? U("gxOpenAsk3", "Còn bây giờ bạn đang ở mức nào?") : U("gxOpenAsk4", "Mức này cần tư vấn kỹ hơn một chút nha."), hang = [];
    if (XS.length > 1 && ex) hang.push(/* @__PURE__ */ (0, import_jsx_runtime22.jsx)(HangDaChon, { k: "gxoex", ds: XS.map((e) => [e, e]), ten: U("gxRowEx", "Kỳ thi"), nay: ex, bam: lam(chonKyThi) }, "ex"));
    if (goal && GL.length > 1) hang.push(/* @__PURE__ */ (0, import_jsx_runtime22.jsx)(HangDaChon, { k: "gxog", ds: GL.map((g) => [g[0], g[0]]), ten: U("gxRowGoal", "Cần đạt"), nay: goal, bam: lam(chonDauRa) }, "g"));
    if (now && NL.length > 1) hang.push(/* @__PURE__ */ (0, import_jsx_runtime22.jsx)(HangDaChon, { k: "gxon", ds: NL.map((x) => [x[0], x[2] || x[0]]), ten: U("gxRowNow", "Đang ở"), nay: now, bam: lam(chonDangO) }, "n"));
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("section", { className: "gx-open gx-bleed" + (du ? " is-done" : ""), "aria-labelledby": "gx-open-h", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-in grid gap-[clamp(24px,4vw,64px)] w-full grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] [align-items:start] max-900:grid-cols-[minmax(0,1fr)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-ohost flex flex-col min-w-0 gap-3.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-eb", children: U("gxOpenTop", "Luyện thi {ds}", { ds: XS.join(" · ") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h1", { id: "gx-open-h", className: "gx-h1 text-[length:clamp(28px,3.6vw,46px)] leading-[1.1] tracking-[-.022em] mx-0 mt-1 mb-3.5", children: U("gxOpenH", "Học từng bài, có bé kèm từng câu") }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("p", { className: "gx-olead text-[length:clamp(16px,1.35vw,18px)] leading-[1.55] text-ink2 mx-0 mt-0 mb-1.5 max-w-[32em]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "max-600:hidden", children: U("gxOpenLead", "Bài học, đề thi thử, sổ câu sai trong một app. Chọn kỳ thi, mức cần đạt, mức đang có là biết bạn cần học bao lâu, hết bao nhiêu.") }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "hidden max-600:inline", children: U("gxOpenLeadM", "Bài học, thi thử, sổ câu sai trong một app.") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-oroute flex flex-col gap-3.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-opts3 flex flex-col gap-3", children: [
            hang.length ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "flex flex-col gap-2.5 mb-1.5", children: hang }) : null,
            hoi
          ] }),
          du ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-ores2 bg-card rounded-22 p-[clamp(18px,2vw,24px)] [box-shadow:0_24px_44px_-26px_rgba(60,30,12,.45),0_2px_6px_rgba(60,30,12,.06)] flex flex-col gap-3.5 gx-rise", children: [
            lo,
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-oacts", children: [
              raLoTrinh ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "btn b-r gx-solid", "data-gxgoi": "", onClick: () => xemGoi(hpd), children: [
                U("gxOpenPack", "Xem gói gợi ý cho bạn") + " ",
                /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { ve: "next", s: 16 })
              ] }) : null,
              X2.done && raLoTrinh ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
                "button",
                {
                  type: "button",
                  className: "btn " + (raLoTrinh ? "b-link" : "b-r gx-solid"),
                  "data-gxroute": "",
                  onClick: () => {
                    const X1 = K().nay();
                    K().datBuoc(X1.done ? "res" : X1.left[0]);
                    A.loc.hash = "#/tu-van";
                  },
                  children: U("gxOpenMore", "Tính theo ngày thi của bạn")
                }
              )
            ] })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "gx-owait px-4 py-3.5 rounded-16 bg-[color:var(--bg2,#F6F4F1)] m-0 text-14 text-mute", children: U("gxOpenWait", "Chưa cần tài khoản, khoảng 30 giây.") })
        ] }),
        !du && X2.ex && (X2.done || f.when) ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-ofoot flex flex-wrap items-center gap-y-1 gap-x-3.5 mt-[clamp(18px,3vw,36px)] text-[14.5px] text-ink2 max-759:flex-col max-759:items-start max-759:gap-y-0.5 max-759:gap-x-3", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", className: "btn b-link gx-ocont", "data-gxstep": X2.done ? "res" : X2.left[0], onClick: () => toiTuVan(X2.done ? "res" : X2.left[0]), children: X2.done ? U("gxOpenRes", "Xem lại lộ trình đầy đủ của bạn") : U("gxOpenCont", "Xem tiếp lộ trình của bạn") }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-ostage flex flex-col min-w-0 max-900:static gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(SanKhau, { c: raLoTrinh ? "lo-trinh" : canhKy(ex), loi, mat: du && ok ? "win" : "ok" }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "gx-ocap mx-0 -mt-1 mb-0 text-13 text-mute", children: raLoTrinh ? U("gxCapLt", "Lộ trình thật trong app của một bạn đang học") : U("gxCap", "Quay từ app thật, không phải hình minh họa") }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-opick flex flex-col gap-2 max-w-[440px]", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Html, { h: A.buddyChips() }) })
      ] })
    ] }) });
  }
  function XemAppMau({ id, muiTen }) {
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-demo flex items-center gap-4.5 bg-[color-mix(in_srgb,var(--ac)_9%,var(--card))] text-ink rounded-22 px-6 py-4.5 mt-4.5 max-759:flex-col max-759:items-start max-759:p-4.5 [&_span]:text-ink2 [&_span]:text-[14.5px] [&_svg]:flex-none" + (id ? " gx-thu" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Hinh, { mood: "ok", s: 64 }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { id, children: id ? U("tryCardT", "Xem app của một bạn đang học") : U("tryOpenLink", "Xem app của một bạn đang học") }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U("tryOpenS", "Tiến độ, bài hôm nay, Hỏi Mentor. Không cần tài khoản.") })
      ] }),
      A.tryCan() ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "btn b-r gx-solid", "data-trystart": "", children: [
        U("tryCardBtn", "Xem thử") + (muiTen ? " " : ""),
        muiTen ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { ve: "next", s: 16 }) : null
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("a", { className: "btn b-r gx-solid", href: "#/hoc-thu", children: U("gxSkipTry", "Học thử ngay") })
    ] });
  }
  function TrongApp({ coToeic }) {
    const DS = [
      coToeic ? { c: "video-hoi", k: "gxShow1", ten: "Video tương tác", phu: "Video dừng lại hỏi, bạn trả lời rồi học tiếp.", href: "#/hoc-thu", ky: "TOEIC" } : { c: "lo-trinh", k: "gxShow1b", ten: "Lộ trình tới ngày thi", phu: "Mở app là biết hôm nay học gì.", href: "#/tu-van" },
      { c: "thi-thu-diem", k: "gxShow2", ten: "Thi thử có điểm ngay", phu: "Nghe, Đọc có điểm ngay. Viết, Nói tự chấm.", href: A.guestExam() === "?" ? "#/thi-thu" : A.url.khoThi(A.guestExam()) },
      { c: "so-cau-sai", k: "gxShow3", ten: "Sổ câu sai", phu: "Câu nào sai, app gom lại cho bạn ôn.", href: "#/hoc-thu" }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("section", { className: "gx-show gx-bleed", "aria-labelledby": "gx-show-h", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h2", { id: "gx-show-h", className: "gx-h2", children: U("gxShowH", "Mở app ra là thấy gì") }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4.5 mt-4 max-900:grid-cols-[1fr]", children: DS.map((x) => (
        /* ô Video tương tác: sang Học thử đúng kỳ thi TOEIC */
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("a", { className: "gx-showt flex flex-col bg-card rounded-20 overflow-hidden no-underline text-ink [box-shadow:0_12px_30px_-20px_rgba(60,30,12,.4)] [transition:transform_.15s] can-hover:hover:[transform:translateY(-3px)] [&>div:last-child]:px-4 [&>div:last-child]:pt-3.5 [&>div:last-child]:pb-4", href: x.href, "data-gtex0": x.ky, onClick: x.ky ? () => A.setGuestExam(x.ky) : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-thb [--thB:#EFEAE5] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(DienThoai, { c: x.c, nho: true }) }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: U(x.k + "T", x.ten) }),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U(x.k + "S", x.phu) })
          ] })
        ] }, x.k)
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(XemAppMau, {})
    ] }) });
  }
  var GV = [
    ["nguyen-le-minh-chi", "Nguyễn Lê Minh Chí", "CEO & Founder IELTS The Tutors", "8.0 IELTS Overall"],
    ["nguyen-thi-ngoc-huyen", "Nguyễn Thị Ngọc Huyền", "Giáo viên tại IELTS The Tutors", "8.0 IELTS Listening"],
    ["le-trong-tin", "Lê Trọng Tín", "Giáo viên tại IELTS The Tutors", "8.0 IELTS Overall"],
    ["le-thuy-nguyen", "Lê Thuỷ Nguyên", "Cố vấn học tập", "8.5 IELTS Listening"]
  ];
  function AiSoanBai() {
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("section", { className: "gx-team gx-bleed", "aria-labelledby": "gx-team-h", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("h2", { id: "gx-team-h", className: "gx-h2", children: U("gxTeamH", "Ai soạn bài trong app") }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "mx-0 mt-1 mb-4.5 text-mute text-15", children: U("gxTeamS", "Bài học, đề luyện do đội ngũ IELTS The Tutors biên soạn.") }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "grid grid-cols-[repeat(4,minmax(0,1fr))] gap-4 max-1100:grid-cols-[repeat(2,minmax(0,1fr))] max-600:grid-cols-[1fr] max-600:gap-2.5", children: GV.map(([anh, ten, vai, diem], i) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("figure", { className: "gx-tm m-0 flex gap-3.5 items-center bg-card rounded-20 p-3.5 [box-shadow:0_12px_30px_-20px_rgba(60,30,12,.4)] [&_figcaption]:flex [&_figcaption]:flex-col [&_figcaption]:gap-0.75 [&_figcaption]:min-w-0 [&_b]:text-15 [&_b]:leading-[1.3] max-600:[&_img]:w-15 max-600:[&_img]:h-15", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("img", { src: `assets/gioi-thieu/gv/gv-${anh}.webp`, alt: "", loading: "lazy", width: "96", height: "96" }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("figcaption", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: U(`gxGv${i + 1}N`, ten) }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: U(`gxGv${i + 1}I`, vai) }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "tag t-red", children: U(`gxGv${i + 1}F`, diem) })
        ] })
      ] }, anh)) })
    ] }) });
  }
  function TrangKhach() {
    useDuLieu();
    (0, import_react13.useMemo)(() => K().traCu(), []);
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(MoDauKhach, {}),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TrongApp, { coToeic: K().moDau().XS.includes("TOEIC") }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(AiSoanBai, {}),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "muted lg-small cs-chan", dangerouslySetInnerHTML: { __html: A.csTx(A.uiTx("csChan")) } })
    ] });
  }

  // man/khach/HoiLoTrinh.tsx
  var import_jsx_runtime23 = __toESM(require_jsx_runtime());
  var LOI2 = {
    exam: "Mình hỏi vài câu ngắn thôi, xong là có lộ trình cho bạn.",
    goal: "Biết mức cần đạt thì mình mới chọn đúng chặng.",
    when: "Có hạn thì mình chia bài cho vừa sức bạn.",
    now: "Làm 10 câu là biết bạn đang ở đâu. Hoặc bạn tự chọn cũng được.",
    hpd: "Bạn chọn mức mình giữ đều được nha."
  };
  var lenDau = () => setTimeout(() => {
    const e = document.querySelector(".gx-qcol, .gx-res");
    if (e && e.getBoundingClientRect().top < 0) scrollTo({ top: 0 });
  }, 0);
  function toi(buoc) {
    const cu = K().buoc() || K().nay().step;
    K().datBuoc(buoc);
    const moi = K().nay().step;
    if (moi !== cu)
      try {
        history.pushState({ gx: moi }, "");
      } catch (e) {
      }
    lenDau();
  }
  function keTiep(vua) {
    K().datBuoc("");
    const X2 = K().nay();
    K().datBuoc(vua);
    toi(X2.done ? "res" : X2.left[0]);
  }
  var diToi = (buoc, nut) => {
    K().de.luu(null);
    toi(buoc);
    veLai(nut);
  };
  function traLoi(k, v, nut) {
    const X2 = K().nay(), GS = A.goalState, luu = K().luu;
    if (k === "exam") {
      if (!v || v === "?") {
        luu({ exam: "", goal: "" }, { unsure: v ? 1 : 0, goal: 0 });
        K().datBuoc("exam");
        return veLai(nut);
      }
      if (v !== X2.S.exam) luu({ exam: v, goal: "", now: "", tested: "", nowMode: "self" }, { unsure: 0, goal: 0, now: 0, score: "" });
      else luu({ exam: v }, { unsure: 0 });
      A.setGuestExam(v);
      K().de.luu(null);
    }
    if (k === "purpose") {
      const [ex, goal] = v.split(" "), LD = GS.ladder(ex), bac = (m) => LD.findIndex((l) => l[0] === m), giu = ex === X2.S.exam && X2.now && goal && bac(X2.now) < bac(goal);
      if (giu) luu({ exam: ex, goal }, { unsure: 0, goal: 1 });
      else luu({ exam: ex, goal: goal || "", now: "", tested: "", nowMode: "self" }, { unsure: 0, goal: goal ? 1 : 0, now: 0 });
      A.setGuestExam(ex);
    }
    if (k === "goal") luu({ goal: v }, { goal: 1 });
    if (k === "when" && v === "date") {
      luu({ whenMode: "date" }, { wd: 1, when: 0 });
      K().datBuoc("when");
      setTimeout(() => {
        const o = document.getElementById("gx-date");
        if (o) o.focus();
      }, 60);
      return veLai(nut);
    }
    if (k === "when") luu(v === "none" ? { whenMode: "none" } : { whenMode: "range", when: +v, whenAt: A.today() }, { when: 1 });
    if (k === "now") {
      luu({ now: v, nowMode: "self", tested: "" }, { now: 1, score: "", selfNow: "" });
      K().de.luu(null);
    }
    if (k === "hpd") {
      luu({ hpd: +v }, { hpd: 1 });
      if (X2.step === "res") return veLai(nut);
    }
    keTiep(X2.step);
    veLai(nut);
  }
  function LuaChonTo({ k, ds, nay }) {
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gx-opts grid gap-2.5 can-hover:[&>button:hover]:bg-soft2 [&>button:active]:[transform:translateY(1px)]", role: "radiogroup", children: ds.map(([v, ten, phu]) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", role: "radio", "data-gf": k, "data-gv": v, "aria-checked": String(nay) === String(v), onClick: (e) => traLoi(k, String(v), e.currentTarget), children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { children: phu }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "next", s: 18 })
    ] }, v)) }, k);
  }
  function CauKyThi({ X: X2 }) {
    if (!X2.ex && X2.f.unsure)
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          LuaChonTo,
          {
            k: "purpose",
            ds: K().mucDich().map(([ten, ex, dau]) => [ex + " " + dau, ten, U("gxSug", "Gợi ý: {v}", { v: ex + (dau ? " " + dau : "") })]),
            nay: ""
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("p", { className: "text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: [
          U("gfWhyHint", "Mỗi nơi có yêu cầu riêng, bạn nên hỏi lại nơi nhận chứng chỉ.") + (A.zaloNo() ? " " : ""),
          A.zaloNo() ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(NutZalo, { cls: "btn b-link", chu: U("gfWhyZalo", "Hỏi tư vấn viên qua Zalo") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "flex justify-between gap-2.5 mt-4.5", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gf": "exam", "data-gv": "", onClick: (e) => traLoi("exam", "", e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "prev", s: 14 }),
          " " + U("gfPrev", "Câu trước")
        ] }) })
      ] });
    const D = {
      VSTEP: U("gxExV", "Bậc 3, bậc 4 để tốt nghiệp, thi công chức, học thạc sĩ"),
      APTIS: U("gxExA", "Kỳ thi của British Council, cho người cần B1 hoặc B2"),
      TOEIC: U("gxExT", "Thường dùng khi đi làm, từ 450 đến 750 điểm")
    };
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      LuaChonTo,
      {
        k: "exam",
        ds: A.tuVan.kyThi().map((e) => [e, e, D[e] || ""]).concat([["?", U("gUnsure", "Chưa rõ"), U("gxExU", "Bạn cho biết mục đích, app gợi ý kỳ thi")]]),
        nay: X2.ex
      }
    );
  }
  function CauNgayThi({ X: X2 }) {
    const theoNgay = X2.S.whenMode === "date";
    const dung = (nut) => {
      const v = document.getElementById("gx-date").value;
      if (!v || v < A.today()) return A.toast(U("gxDateBad", "Bạn chọn ngày thi sắp tới nhé"));
      K().luu({ whenMode: "date", date: v }, { when: 1, wd: 0 });
      keTiep("when");
      veLai(nut);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(LuaChonTo, { k: "when", ds: K().mocNgay(X2.when), nay: X2.when || (theoNgay && X2.f.wd ? "date" : "") }),
      theoNgay && (X2.f.wd || X2.when === "date") ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-date", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("input", { type: "date", className: "text-16 min-h-11 px-3 py-0 rounded-12 border-[1.5px] border-line bg-card text-ink max-w-65", id: "gx-date", defaultValue: X2.S.date || "", min: A.today(), "aria-label": U("gxDateL", "Ngày thi") }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: "btn b-r", "data-gxdate": "", onClick: (e) => dung(e.currentTarget), children: U("gxDateB", "Dùng ngày này") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: (G().hint || {}).when || "" })
    ] });
  }
  function BaiKiemTra() {
    const D = K().de, t8 = D.nay(), QS = D.cau(t8.ex, t8.set), q = QS[t8.i], cuoi = t8.i + 1 === QS.length;
    if (!q) return null;
    const chon = (j, xong, nut) => {
      D.traLoi(t8, j, xong);
      veLai(nut);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gf-test grid gap-3", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "flex justify-between gap-2.5 items-baseline", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: U("gfTestT", "Kiểm tra trình độ") }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "muted", children: U("gfTestN", "Câu {i}/{n}", { i: t8.i + 1, n: QS.length }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: "gf-bar block h-1.5 [border-radius:99px] bg-soft overflow-hidden motion-reduce:[&_b]:[transition:none]", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { style: { width: Math.round(t8.i / QS.length * 100) + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "m-0 text-[16.5px] leading-[1.5] font-medium", children: q.q }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gl-opts gf-opts grid grid-cols-[minmax(0,1fr)]", role: "radiogroup", children: (t8.perm[t8.i] || q.o.map((_, j) => j)).map((j) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", role: "radio", "data-gfa": j, "aria-checked": t8.ans[t8.i] === j, onClick: (e) => chon(j, false, e.currentTarget), children: q.o[j] }, j)) }, t8.i),
      cuoi && t8.ans[t8.i] != null ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: "btn b-r", "data-gfa": t8.ans[t8.i], "data-gfend": "", onClick: (e) => chon(t8.ans[t8.i], true, e.currentTarget), children: U("gfEnd", "Xem kết quả") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gf-tf flex justify-between items-center gap-2.5 flex-wrap", children: [
        t8.i ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
          "button",
          {
            type: "button",
            className: "btn btn-sm b-o",
            "data-gfprev": "",
            onClick: (e) => {
              t8.i = Math.max(0, t8.i - 1);
              D.luu(t8);
              veLai(e.currentTarget);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "prev", s: 14 }),
              " " + U("gfPrev", "Câu trước")
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          "button",
          {
            type: "button",
            className: "btn b-link gf-sub text-mute font-medium underline [text-underline-offset:3px]",
            "data-gfquit": "",
            onClick: (e) => {
              D.luu(null);
              veLai(e.currentTarget);
            },
            children: U("gfQuit", "Dừng bài để tự chọn trình độ")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { className: "muted", children: U("gfTestNote", "Câu hỏi đi từ dễ đến khó. Câu nào không biết, bạn cứ chọn đáp án thấy hợp lý nhất.") })
    ] });
  }
  function KetQuaKiemTra({ X: X2 }) {
    const tuChon = String(X2.f.selfNow || ""), cu = X2.LD.some((l) => l[0] === tuChon) ? tuChon : "", khac = !!cu && cu !== X2.S.tested, can = String(X2.f.nextNeed || "").split("|").filter(Boolean), vua = K().de.vua(), cauVua = vua && vua.ex === X2.ex ? K().de.cau(vua.ex, vua.set) : [];
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-tres flex gap-3 items-start bg-grnT rounded-14 px-4 py-3.5 mx-0 mt-0 mb-3.5 [&_b]:text-16 [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-2.5", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "flex-none w-8.5 h-8.5 rounded-[50%] bg-white grid place-items-center text-grnI", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "check", s: 20 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: U("gxTestResT", "Kết quả: đúng {s} câu", { s: X2.f.score }) }),
        khac ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: U("gxTestDiff", "Bạn tự chọn {tu}, bài kiểm tra xếp {muc}.", { tu: cu, muc: X2.S.tested }) + (can.length === 2 ? " " + U("gxTestNeed", "Đúng từ {can} câu thì app xếp {tren}.", { can: can[0], tren: can[1] }) : "") }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "gx-sm", children: U("gxTestWhy", "Mức đang có khác thì số chặng khác, nên thời gian và học phí đổi theo. Bạn chọn mức nào cũng được.") })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: U("gxTestRes", "App xếp bạn ở mức {muc}. Bạn vẫn đổi được ở danh sách bên dưới.", {
          muc: (X2.LD.find((l) => l[0] === X2.S.tested) || [, X2.S.tested])[1]
        }) }),
        vua ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(CauSaiKiemTra, { ds: cauVua, ans: vua.ans }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "btn b-r gx-solid", "data-gxstep": X2.left[0] || "res", onClick: (e) => diToi(X2.left[0] || "res", e.currentTarget), children: [
            (khac ? U("gxTestUse", "Theo bài kiểm tra: {muc}", { muc: X2.S.tested }) : U("gxTestGo", "Dùng mức này, đi tiếp")) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "next", s: 16 })
          ] }),
          khac ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: "btn b-o", "data-gf": "now", "data-gv": cu, onClick: (e) => traLoi("now", cu, e.currentTarget), children: U("gxTestKeep", "Giữ mức tôi chọn: {tu}", { tu: cu }) }) : null
        ] })
      ] })
    ] });
  }
  function CauTrinhDo({ X: X2 }) {
    if (X2.testing) return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(BaiKiemTra, {});
    const n = K().de.soCau(X2.ex), coDe = A.goalState.testOn() && n > 0, daLam = X2.S.nowMode === "test" && !!X2.S.tested, phut = (G().test || {}).minutes || 5;
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
      daLam && X2.f.score ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(KetQuaKiemTra, { X: X2 }) : null,
      coDe ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
          "button",
          {
            type: "button",
            className: "gx-test" + (daLam ? "" : " rec"),
            "data-gftest": "",
            onClick: (e) => {
              if (K().de.moi(X2.ex)) K().datBuoc("now");
              veLai(e.currentTarget);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "gx-test-ic flex-none w-11 h-11 rounded-12 bg-card grid place-items-center text-redI", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "test", s: 22 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: daLam ? U("gfRetest", "Làm đề khác") : U("gxTestT", "Làm bài {n} câu, khoảng {phut} phút", { n, phut }) }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { children: daLam ? U("gxTestDone", "Đề mới khác đề vừa làm.", { s: X2.f.score || "" }) : U("gxTestS", "Mất thêm khoảng {phut} phút, nhưng app chọn được chặng bắt đầu sát với bạn hơn.", { phut }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "next", s: 18 })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "text-14 text-mute mx-0 mt-4.5 mb-2.5 font-semibold", children: U("gxOr", "Hoặc bạn tự chọn") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(LuaChonTo, { k: "now", ds: X2.LD.map((l) => [l[0], l[1]]), nay: X2.now }),
      daLam ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: U("gfTestHint", "Bài này chưa kiểm tra Nghe, Nói, Viết.") }) : null
    ] });
  }
  function MotCau({ X: X2 }) {
    switch (X2.step) {
      case "exam":
        return [!X2.ex && X2.f.unsure ? U("gfWhyQ", "Bạn cần chứng chỉ để làm gì?") : U("gExamQ", "Bạn thi gì?"), /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(CauKyThi, { X: X2 })];
      case "goal":
        return [U("gxGoalQ", "Bạn cần đạt mức nào?"), /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(LuaChonTo, { k: "goal", ds: X2.GL.map((x) => [x[0], x[0], x[1]]), nay: X2.goal })];
      case "when":
        return [U("gfWhenQ", "Khi nào bạn thi?"), /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(CauNgayThi, { X: X2 })];
      case "now":
        return [U("gfNowQ", "Hiện bạn đang ở trình độ nào?"), /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(CauTrinhDo, { X: X2 })];
      default:
        return [U("gfHpdQ2", "Mỗi ngày bạn học được bao lâu?"), /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(LuaChonTo, { k: "hpd", ds: K().gio(), nay: X2.hpd })];
    }
  }
  function LoTrinhDan({ X: X2 }) {
    if (!X2.ex)
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-pv bg-[color:var(--gxP)] rounded-22 p-[clamp(20px,2.4vw,30px)] gx-pv0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gx-eb", children: U("gxPvT", "Lộ trình của bạn sẽ hiện ở đây") }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { children: U("gxPvS", "Bạn trả lời đến đâu, các chặng, thời gian và học phí hiện ra đến đó.") }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("ol", { className: "gx-legs [list-style:none] mx-0 mt-0 mb-3 p-0 [&_li:first-child]:[border-top:0] [&_li]:opacity-55", "aria-hidden": "true", children: [1, 2, 3].map((i) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { children: i < 3 ? i : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "timer", s: 13 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: i < 3 ? U("gxSkLeg", "Chặng ? → ?") : U("gfMockLeg", "Luyện đề trước khi thi") }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: "? " + U("gfWeeks", "tháng") })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-bub flex gap-2.5 items-center bg-card rounded-16 pr-3.5 pl-2 py-2 [box-shadow:0_10px_24px_-10px_rgba(60,30,12,.35)] text-14 max-w-80 mr-0 ml-4 -mt-6.5 mb-0 relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Hinh, { mood: "hi", s: 40 }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(TenBe2, {}),
            ": " + U("gxPvBub", "Mình đi cùng bạn trong mỗi bài học nha!")
          ] })
        ] })
      ] });
    let duong = A.pathOf(X2.ex).filter((id) => {
      const c = A.findCourse(id);
      return !!c && !c.altOf;
    });
    const cuoi = X2.goal ? duong.findIndex((id) => String(A.findCourse(id).target) === X2.goal) : -1;
    if (cuoi >= 0) duong = duong.slice(0, cuoi + 1);
    let L5 = duong.map((id) => [id, 0]), ghi = U("gxPvLv", "Chặng bắt đầu tùy vào trình độ của bạn.");
    const R = X2.goal && X2.now ? K().tinh(X2) : null;
    if (R && R.ok && R.courses.length && !R.cls) {
      const tong = R.ownW || R.weeks, SP = A.goalSplit(Object.assign({}, R, { weeks: tong })), tuan = (id) => X2.hpd ? (SP.find((x) => x.id === id) || { weeks: 0 }).weeks : 0;
      L5 = [...new Set(R.courses.map((c) => c.id))].map((id) => [id, tuan(id)]);
      if (tuan("mock")) L5.push(["mock", tuan("mock")]);
      ghi = X2.hpd ? U("gxPvWk", "Tổng cộng khoảng {tuan} nếu bạn học {gio} mỗi ngày.", { tuan: A.lauR(R), gio: K().tenGio(X2.hpd) }) : U("gxPvHpd", "Thời gian sẽ hiện khi bạn chọn giờ học mỗi ngày.");
    }
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-pv bg-[color:var(--gxP)] rounded-22 p-[clamp(20px,2.4vw,30px)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gx-eb", children: U("gfResT", "Lộ trình {kythi} {dau} của bạn", { kythi: X2.ex, dau: X2.goal || "" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("ol", { className: "gx-legs [list-style:none] mx-0 mt-0 mb-3 p-0 [&_li:first-child]:[border-top:0]", children: L5.map(([id, w], i) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("li", { className: X2.now ? void 0 : "dim", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { children: id === "mock" ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "timer", s: 13 }) : i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: id === "mock" ? U("gfMockLeg", "Luyện đề trước khi thi") : U("gfLeg", "Chặng {ten}", { ten: K().chang(id) }) }),
        w ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(w, "con") }) }) : null
      ] }, id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "muted", children: ghi })
    ] });
  }
  var Thoat = () => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("a", { className: "btn btn-sm b-link gx-exit inline-flex items-center gap-1.5 mr-0 -ml-2 mt-0 mb-2 text-ink2 font-semibold", href: "#/", children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "x", s: 14 }),
    " " + U("gxExit", "Về trang chủ")
  ] });
  var NutBuoc = ({ b, i }) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: "on", "data-gxstep": b, "aria-label": U("gxProgGo", "Về câu {i}", { i: i + 1 }), onClick: (e) => diToi(b, e.currentTarget) });
  function HoiLoTrinh() {
    useDuLieu();
    (0, import_react14.useLayoutEffect)(() => {
      const nay = K().nay().step, lui2 = () => {
        const k = history.state && history.state.gx;
        if (!k) return;
        K().de.luu(null);
        K().datBuoc(k);
        A.rerenderView();
      };
      try {
        if (!history.state || history.state.gx !== nay) history.replaceState(Object.assign({}, history.state, { gx: nay }), "");
      } catch (e) {
      }
      addEventListener("popstate", lui2);
      return () => removeEventListener("popstate", lui2);
    }, []);
    const X2 = K().nay(), BUOC2 = X2.steps;
    if (X2.step === "res")
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Html, { h: A.earlyBanner() }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Thoat, {}),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gx-steps flex gap-1.5 mx-0 mt-0 mb-3.5 [&_button:focus-visible]:[outline:2px_solid_var(--red)] [&_button:focus-visible]:[outline-offset:3px]", children: BUOC2.map((b, i2) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(NutBuoc, { b, i: i2 }, b)) }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(DaChon, { X: X2, bam: diToi })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(KetQuaKhach, { X: X2, toi: diToi })
      ] });
    const i = BUOC2.indexOf(X2.step), dau = i === 0 && !X2.f.unsure && !X2.ex, [hoi, than] = MotCau({ X: X2 }), lui = i > 0 && !X2.testing, tien = X2.done && !X2.testing;
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Html, { h: A.earlyBanner() }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-ask grid grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] gap-[clamp(24px,4vw,56px)] [align-items:start] pt-[clamp(8px,2vw,24px)] max-900:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("section", { className: "gx-qcol min-w-0 max-w-[620px]", "aria-live": "polite", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Thoat, {}),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            "div",
            {
              className: "gx-steps flex gap-1.5 mx-0 mt-0 mb-3.5 [&_button:focus-visible]:[outline:2px_solid_var(--red)] [&_button:focus-visible]:[outline-offset:3px]",
              role: "progressbar",
              "aria-valuemin": 1,
              "aria-valuemax": BUOC2.length,
              "aria-valuenow": i + 1,
              "aria-label": U("gxProg", "Câu {i} trên {n}", { i: i + 1, n: BUOC2.length }),
              children: BUOC2.map((b, j) => j < i && !X2.testing ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(NutBuoc, { b, i: j }, b) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: j <= i ? "on" : "" }, b))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(DaChon, { X: X2, nay: X2.step, bam: diToi }),
          X2.testing ? null : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-askbe flex items-center gap-2.5 mx-0 mt-0 mb-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Hinh, { mood: i === BUOC2.length - 1 ? "yay" : "think", s: 40 }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("p", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(TenBe2, {}),
                ": " + U("gxBe_" + X2.step, LOI2[X2.step] || "")
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gx-eb", children: dau ? U("gxQ1Eb", "Khoảng 1 phút, không cần tài khoản") : U("gxQEb", "Câu {i}/{n}", { i: i + 1, n: BUOC2.length }) }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h1", { className: "text-[length:clamp(24px,2.6vw,34px)] leading-[1.2] tracking-[-.02em] mx-0 mt-0.5 mb-5", children: hoi })
          ] }),
          than,
          lui || tien ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "flex justify-between gap-2.5 mt-4.5", children: [
            lui ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gxstep": BUOC2[i - 1], onClick: (e) => diToi(BUOC2[i - 1], e.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "prev", s: 14 }),
              " " + U("gfPrev", "Câu trước")
            ] }) : null,
            tien ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gxstep": "res", onClick: (e) => diToi("res", e.currentTarget), children: [
              U("gxSeeRes", "Xem lộ trình") + " ",
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "next", s: 14 })
            ] }) : null
          ] }) : null,
          dau ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("p", { className: "text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: [
            U("gxSkip", "Muốn xem trước?") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { href: "#/khoa-hoc", children: U("gxSkipFee", "Xem học phí") })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("aside", { className: "gx-pcol sticky top-[var(--dinh,84px)] max-900:hidden", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(LoTrinhDan, { X: X2 }),
          X2.testing ? null : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("figure", { className: "gx-pclip mx-0 mt-4 mb-0 max-900:hidden [&_figcaption]:text-13 [&_figcaption]:text-mute [&_figcaption]:mt-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(SanKhau, { c: "lo-trinh", co: 64 }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("figcaption", { children: U("gxTvCap", "Trả lời xong, lộ trình của bạn nằm trong app như thế này.") })
          ] })
        ] })
      ] })
    ] });
  }
  function chonTocDo(X2, id, nut) {
    if (!A.goalState.pacePick(A.goalState.get(), X2.R, id))
      setTimeout(() => {
        const o = document.querySelector(".gl-pask");
        if (o && o.getBoundingClientRect().bottom > innerHeight - 90) o.scrollIntoView({ block: "center", behavior: muot() });
      }, 60);
    veLai(nut);
  }
  dangKy("guestFind", (che) => ({
    title: U("gfTitle", "Tư vấn lộ trình"),
    edit: () => "#/chu-giao-dien",
    than: che === "ask" ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(HoiLoTrinh, {}) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(TrangKhach, {})
  }));

  // man/khach/HocThu.tsx
  var import_react15 = __toESM(require_react());
  var import_jsx_runtime24 = __toESM(require_jsx_runtime());
  var HET = "itts-gx-mall";
  function O({ anh, ten, phu, href }) {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { className: "gx-ti flex flex-col gap-1 text-ink no-underline max-759:grid max-759:grid-cols-[1fr] max-759:px-4 max-759:py-3.5 max-759:rounded-16 max-759:bg-soft2 [&_small]:text-mute [&_small]:text-14", href, children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-thb [--thB:#EFEAE5] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-dev ph", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("img", { src: U("gxImg_" + anh.replace(/-/g, "_"), `assets/gioi-thieu/${anh}.webp`), alt: "", loading: "lazy", decoding: "async" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: phu })
    ] });
  }
  function HocThu() {
    useDuLieu();
    (0, import_react15.useMemo)(() => K().traCu(), []);
    const [het, datHet] = (0, import_react15.useState)(() => {
      try {
        return sessionStorage.getItem(HET) === "1";
      } catch (e) {
        return false;
      }
    });
    const tuVan = A.goalState.on();
    const XS = A.tuVan.kyThi(), ex = chonKy(XS), duong = A.pathOf(ex).map((id) => A.findCourse(A.startThay(id) || id)).filter((c) => !!c && A.courseHasLessons(c)).map((c) => c), hop = K().changHop(ex), L1 = K().baiDau(hop.length ? hop : duong.map((c) => c.id)), TC = A.tryCount(ex), lo = ex.toLowerCase(), mix = A.PRACTICE.find((t8) => t8 && t8.skill === "mixed" && A.guestCan("p", t8.id) && A.testExam("p", t8.id) === ex), MD = A.modBan();
    const module = A.gModsSection(
      het ? MD : MD.slice(0, 3),
      U("gModsTry", "Thử ngay module luyện thêm"),
      U("gxModsS", "Bạn làm thử ngay trong thẻ, chưa cần tài khoản.")
    );
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("section", { className: "gx-paper gx-bleed gx-thero", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-in grid grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] gap-[clamp(24px,4vw,56px)] max-900:grid-cols-[1fr] [align-items:start]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-eb", children: U("gxTryEb", "Học thử miễn phí, chưa cần tài khoản") }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h1", { className: "gx-h1 text-[length:clamp(28px,3.6vw,46px)] leading-[1.1] tracking-[-.022em] mx-0 mt-1 mb-3.5", children: U("gxTryH", "Thử app như một học viên thật") }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "text-[length:clamp(15.5px,1.3vw,17.5px)] leading-[1.55] text-ink2 max-w-[600px] m-0", children: U("gxTryS", "Học thử Bài 1 từng chặng, làm đề luyện, thi thử. Chưa cần tài khoản.") }),
          XS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-fex flex flex-wrap items-center gap-y-2 gap-x-3.5 mb-4 pb-3.5 [border-bottom:1px_solid_var(--line)] gx-fex0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: U("gExamQ", "Bạn thi gì?") }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
              ThanhKyThi,
              {
                XS,
                ex,
                bam: (e, nut) => {
                  A.setGuestExam(e);
                  veLai(nut);
                }
              }
            )
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-oacts gx-tacts items-start mt-2", children: [
            L1 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { className: "btn b-r gx-solid", href: A.url.lesson(L1.s.id), children: [
              U("gxTrial", "Học thử Bài 1 chặng {ten}", { ten: K().chang(L1.c.id) }) + " ",
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon, { ve: "next", s: 16 })
            ] }) : null,
            tuVan ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("a", { className: "btn b-link", href: "#/tu-van", children: U("gxTryFind", "Tư vấn lộ trình") }) : null
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-ostage flex flex-col min-w-0 max-900:static gap-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(SanKhau, { c: ex === "VSTEP" ? "thi-thu-diem" : canhKy(ex), co: 80 }) })
      ] }) }),
      A.tryCan() ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("section", { className: "gx-sec", "aria-labelledby": "gt-thu-h", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(XemAppMau, { id: "gt-thu-h", muiTen: true }) }) : null,
      duong.length ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "gx-sec", "aria-labelledby": "gt-ses-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-sech flex items-end justify-between gap-4 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { id: "gt-ses-h", className: "gx-h2", children: U("gtSesT", "Bài 1 của từng chặng") }) }),
        hop.length || !tuVan ? null : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "muted", children: [
          U("gtWhich", "Chưa biết nên bắt đầu từ chặng nào?") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("a", { href: "#/tu-van", children: U("gtWhichA", "Trả lời vài câu để biết") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-legc grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3.5", children: duong.map((c, i) => {
          const s = A.sessionsOf(c.id)[0], xong = A.sessionStats(s).done;
          return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            OChang,
            {
              c,
              i,
              hop: hop.includes(c.id),
              href: A.url.lesson(s.id),
              nho: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: (A.COURSE_INFO[c.id] || {}).fit || "" }),
              chan: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon, { ve: xong ? "check" : "play", s: 14 }),
                " " + (xong ? U("gtSesDone", "Đã học thử Bài 1") : U("gtSes1", "Bài 1: {ten}", { ten: s.title || "" }))
              ] })
            },
            c.id
          );
        }) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "gx-sec", "aria-labelledby": "gt-ts-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { id: "gt-ts-h", className: "gx-h2", children: U("gtTestT", "Đề luyện và thi thử") }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-tis", children: [
          mix ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            O,
            {
              anh: "tong-hop" + (ex === "VSTEP" ? "" : "-" + lo),
              ten: U("gxMixT", "Đề Tổng hợp"),
              phu: U("gxMixV", "Nhiều dạng bài trong một đề, chấm ngay"),
              href: "#/luyen-tap/tong-hop/" + mix.id
            }
          ) : null,
          TC.p ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            O,
            {
              anh: "luyen-tap-" + lo,
              ten: U("gtS2", "Luyện tập"),
              phu: U("gxPracV", "{n} đề luyện {kythi}, chấm ngay từng câu", { n: TC.p, kythi: ex }),
              href: A.url.kho(ex)
            }
          ) : null,
          TC.m ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            O,
            {
              anh: "thi-thu-" + lo,
              ten: U("gtS3", "Thi thử"),
              phu: U("gxMockV", "{n} đề thi thử {kythi}, có giờ như thi thật", { n: TC.m, kythi: ex }),
              href: A.url.khoThi(ex)
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(O, { anh: "so-cau-sai", ten: U("gxS4", "Sổ câu sai"), phu: U("gxS4v", "App lưu lại câu sai để bạn ôn"), href: A.url.kho(ex) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-mods flex flex-col gap-3 items-start [&>section]:self-stretch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Html, { h: module }),
        !het && MD.length > 3 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
          "button",
          {
            type: "button",
            className: "btn b-o gx-more",
            "data-gxmall": "",
            onClick: (e) => {
              try {
                sessionStorage.setItem(HET, "1");
              } catch (x) {
              }
              const nut = e.currentTarget;
              datHet(true);
              veLai(nut);
            },
            children: U("gxModsMore", "Xem thêm {n} module", { n: MD.length - 3 })
          }
        ) : null
      ] }),
      tuVan ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("section", { className: "bg-[color:var(--gxP)] text-ink [&_figcaption]:text-ink2 gx-bleed", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-in flex items-center justify-between gap-5 flex-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { className: "gx-h2", children: U("gtHubFindT", "Muốn biết mình cần học gì?") }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "text-[length:clamp(15.5px,1.3vw,17.5px)] leading-[1.55] text-ink2 max-w-[600px] m-0", children: U("gtHubFindS", "Bạn trả lời vài câu, app gợi ý lộ trình và học phí.") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { className: "btn b-r gx-solid", href: "#/tu-van", children: [
          U("gtHubFind", "Tư vấn lộ trình") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon, { ve: "next", s: 16 })
        ] })
      ] }) }) : null
    ] });
  }
  dangKy("tryHub", () => ({ title: U("gxTryTitle", "Học thử"), edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(HocThu, {}) }));

  // man/khach/HocPhi.tsx
  var import_react16 = __toESM(require_react());
  var import_jsx_runtime25 = __toESM(require_jsx_runtime());
  var TU = "itts-gx-self";
  var GOM = [
    ["gxGet1", "Mọi chặng {goi}", "{kythi} có {so} chặng, từ {tu} tới {den}."],
    ["gxGet2", "Đề luyện, đề thi thử", "Đủ các phần, có bấm giờ."],
    ["gxGet3", "Sổ câu sai", "Câu nào sai, app gom lại cho bạn ôn."],
    ["gxGet4", "Bé kèm từng câu", "Bí chỗ nào, bấm bé để hỏi."]
  ];
  function HocPhiGom({ ex }) {
    const L5 = A.pathOf(ex).map((id) => A.findCourse(id)).filter((c) => !!c && !c.altOf), RG = L5.map((c) => A.stageRange(c).split(" → ")).filter((x) => x.length === 2), V = { kythi: ex, so: L5.length, tu: RG.length ? RG[0][0] : "", den: RG.length ? RG[RG.length - 1][1] : "" };
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-gets", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: U("gxGetH", "Học phí gồm") }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ul", { children: GOM.map(([k, ten, phu], i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "check", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: U(k + "T", ten, { kythi: ex, goi: A.packName(ex) }) + ":" }),
          " " + U(k + "S", phu, V)
        ] })
      ] }, k)) })
    ] });
  }
  function sangTuVan(ex) {
    const S = A.goalState.get(), f = S.gf || {};
    K().datBuoc("");
    K().de.luu(null);
    if (A.guestPicked() === ex && (S.exam !== ex || f.trong)) {
      if (S.exam && S.goal && f.goal) K().catCu({ exam: S.exam, goal: S.goal, now: S.now, tested: S.tested, nowMode: S.nowMode, gf: S.gf });
      A.goalState.set({ exam: ex, goal: "", now: "", tested: "", nowMode: "self", gf: Object.assign({}, f, { unsure: 0, goal: 0, now: 0 }) });
    }
    A.loc.hash = "#/tu-van";
  }
  function hoiZalo(ex) {
    const o = document.querySelector(".gx-mo"), ky = o ? o.dataset.ex : ex, m = o ? K().thang.nay(ky, +o.dataset.gm || 0, o.dataset.sig || "") : 0, P = m ? A.monthPlan(m, ky) : null;
    A.zaloAsk({
      topic: U("zsCat", "học phí {kythi}", { kythi: ky }),
      lines: [P ? U("zsMo", "mình đang xem gói {thang} tháng, giá {gia}", { thang: m, gia: A.money(P.price) }) : ""]
    });
  }
  function HocPhi() {
    useDuLieu();
    (0, import_react16.useMemo)(() => K().traCu(), []);
    const giu = useGiuCho(), tuVan = A.goalState.on(), [mo, datTu] = (0, import_react16.useState)(() => {
      try {
        return sessionStorage.getItem(TU) === "1";
      } catch (e) {
        return false;
      }
    }), tu = mo || !tuVan;
    const XS = A.tuVan.kyThi(), ex = chonKy(XS), duong = A.pathOf(ex).map((id) => A.findCourse(id)).filter((c) => !!c).map((c) => c), NE = A.gfPlanNeed(ex), gm = A.moSug(NE), hpd = +(A.goalState.get().hpd || 0) || 1.5, X2 = K().nay(), hop = K().changHop(ex), daTuVan = !!(X2.ex === ex && X2.goal && X2.now), P1 = A.monthPlan(1, ex), eb = (A.UI_TEXT || {}).gxFeeEb;
    const cuaBan = daTuVan ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-mine mb-3.5 [&>b]:block [&>b]:text-17 [&>b]:mb-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: U("gfResT", "Lộ trình {kythi} {dau} của bạn", { kythi: ex, dau: X2.goal }) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(DaChon, { X: X2, bam: toiTuVan })
    ] }) : null;
    const moTu = (nut) => {
      try {
        sessionStorage.setItem(TU, tu ? "0" : "1");
      } catch (e) {
      }
      giu(nut, () => datTu(!tu));
      if (!tu)
        setTimeout(() => {
          const o = document.querySelector(".gx-selfo");
          if (o && o.getBoundingClientRect().bottom > innerHeight - 70) o.scrollIntoView({ block: "center" });
        }, 60);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Html, { h: A.earlyBanner(!A.early()) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("section", { className: "gx-paper gx-bleed gx-fhero", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "gx-sech flex items-end justify-between gap-4 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
          eb ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "gx-eb", children: eb }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h1", { className: "gx-h1 text-[length:clamp(28px,3.6vw,46px)] leading-[1.1] tracking-[-.022em] mx-0 mt-1 mb-3.5", children: U("gxFeeH", "Học phí {kythi}", { kythi: ex }) }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "text-[length:clamp(15.5px,1.3vw,17.5px)] leading-[1.55] text-ink2 max-w-[600px] m-0", children: U("gxFeeS", "Mua theo tháng. Trả một lần, hết hạn không tự trừ tiền.") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-feeg grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] gap-4.5 [align-items:start] max-900:grid-cols-[1fr] gx-feeg2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-card", children: [
            XS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-fex flex flex-wrap items-center gap-y-2 gap-x-3.5 mb-4 pb-3.5 [border-bottom:1px_solid_var(--line)]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: U("gExamQ", "Bạn thi gì?") }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                ThanhKyThi,
                {
                  XS,
                  ex,
                  bam: (e, nut) => {
                    A.setGuestExam(e);
                    veLai(nut);
                  }
                }
              )
            ] }) : null,
            daTuVan && gm ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
              cuaBan,
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HocPhiThang, { ex, gm, N: NE, dam: true }, ex),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "h-0.25 bg-soft mx-0 my-4.5" }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HocPhiGom, { ex })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
              P1 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { className: "gx-one mx-0 mt-0 mb-3.5 text-ink2 text-15 [&_small]:block [&_small]:mt-1 [&_small]:text-[14.5px]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: A.money(P1.price) }),
                " " + U("moOne", "cho 1 tháng"),
                A.comboPrice(A.GOAL, ex, 1) > 0 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: U("gxFeeKem", "App kèm Mentor: {gia} cho 1 tháng", { gia: A.money(A.comboPrice(A.GOAL, ex, 1)) }) }) : null
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HocPhiGom, { ex }),
              cuaBan,
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-ask1 flex flex-col gap-2.5 mt-4 pt-4 [border-top:1px_solid_var(--line)] [&>p]:m-0 [&>p]:text-[14.5px] [&>p]:text-ink2", children: [
                daTuVan || !tuVan ? null : /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: U("gxFeeNoT", "Chưa biết cần mấy tháng?") }),
                  " " + U("gxFeeNoS", "Bạn trả lời vài câu, app tính theo trình độ và ngày thi.")
                ] }),
                tuVan ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "btn b-r gx-solid", "data-gxask": ex, onClick: () => sangTuVan(ex), children: daTuVan ? U("gxHomeBuy", "Xem lại lộ trình") : U("gNavFind", "Tư vấn lộ trình") }),
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                    "button",
                    {
                      type: "button",
                      className: `btn ${tu ? "b-link" : "b-o"} gx-selfb`,
                      "data-gxself": "",
                      "aria-expanded": tu,
                      onClick: (e) => moTu(e.currentTarget),
                      children: tu ? U("gxSelfX", "Ẩn phần chọn số tháng") : U("gxSelf", "Tự chọn số tháng")
                    }
                  )
                ] }) : null,
                tu ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "gx-selfo px-0 pt-1 pb-1.5", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HocPhiThang, { ex, gm: 0, N: null }, ex) }) : null
              ] })
            ] }),
            A.zaloNo() && (A.muaOn() || !(tu || daTuVan && gm)) ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "gx-fzalo mx-0 mt-2.5 mb-0", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "btn b-link", "data-gzalo": "", onClick: () => hoiZalo(ex), children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "zalo", s: 16 }),
              " " + U("gAsk", "Hỏi tư vấn viên qua Zalo")
            ] }) }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("aside", { className: "gx-fside flex flex-col gap-3.5 min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(SanKhau, { c: "so-cau-sai", co: 80 }) })
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("section", { className: "gx-sec", "aria-labelledby": "gx-legs-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-sech flex items-end justify-between gap-4 flex-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h2", { id: "gx-legs-h", className: "gx-h2", children: U("gCcTitleMo", "Các chặng {kythi}", { kythi: ex }) }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "muted", children: U("gCcWkNote", "Thời gian tính khi học {gio} giờ mỗi ngày", { gio: so(hpd) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "gx-legc grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3.5", children: duong.map((c, i) => {
          const hopVoi = (A.COURSE_INFO[c.id] || {}).fit, dai2 = U("gCcDurMo", "{buoi} bài · khoảng {tuan}", { buoi: "", tuan: A.lauTx(A.goalLegWeeks(c.id, hpd), "con") }).replace(" bài", A.sesTx(c)).replace("", String(c.sessions));
          return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
            OChang,
            {
              c,
              i,
              hop: hop.includes(c.id),
              nho: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: dai2.charAt(0).toUpperCase() + dai2.slice(1) }),
                hopVoi ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: U("gxFitFor", "Hợp với: {v}", { v: hopVoi }) }) : null
              ] }),
              chan: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_jsx_runtime25.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("a", { href: A.url.course(c.id), children: U("gCcMoreMo", "Xem chi tiết chặng") }) })
            },
            c.id
          );
        }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(KhoiKem1, { ex }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("section", { className: "gx-sec", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { className: "muted", children: [
        U("gHaveAcc", "Đã có tài khoản?") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "btn b-link", "data-login": "", children: U("loginBtn", "Đăng nhập") })
      ] }) })
    ] });
  }
  dangKy("guestFee", () => ({ title: U("gfFeeT", "Học phí"), edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HocPhi, {}) }));

  // man/mua/LienHe.tsx
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  function LienHe({ gio: gio2, D }) {
    useDuLieu();
    const C = A.contact(), goi = String(C.hotline || "").replace(/[^\d+]/g, ""), dong = D && D.lines || [];
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "card empty", "data-lienhe": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Be, { mood: "hi", s: 88 }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h2", { children: A.uiTx("tvT") }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "muted", children: A.uiTx("tvS") }),
        dong.length ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "w-full max-w-[420px] mx-auto text-left rounded-14 bg-soft2 px-4 py-3 text-15", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { className: "block text-13 text-mute mb-1", children: A.uiTx("tvPick") }),
          dong.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "flex justify-between gap-3 py-0.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: x.name + (x.course && !x.name.toLowerCase().includes(x.course.toLowerCase()) ? " · " + x.course : "") }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { className: "flex-none", children: A.money(x.price) })
          ] }, i))
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "btn b-r", "data-tvhoi": "", onClick: () => A.muaHoi(dong.length ? gio2 : void 0), children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Icon, { ve: "chat", s: 18 }),
            " " + A.uiTx("tvBtn")
          ] }),
          goi ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("a", { className: "btn b-o", href: "tel:" + goi, children: A.uiTx("hbCall") + " " + C.hotline }) : null
        ] }),
        dong.length ? null : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("a", { className: "btn b-link", href: A.auth && A.auth.guest ? A.url.goal() : A.url.courses(), children: A.uiTx(A.auth && A.auth.guest ? "gNavFind" : "tvCourses") })
      ] })
    ] });
  }

  // man/mua/chung.tsx
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  var T18 = { fontSize: 18 };
  var T14 = { fontSize: 14 };
  var gach = (n) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("s", { className: "co-was", children: A.money(n) });
  function HoanTien() {
    const h = A.hoanTx();
    return h ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "sh-note", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Html, { h }) }) : null;
  }
  function DongKhoa({
    m,
    o,
    ds,
    doi: doi2,
    bo
  }) {
    const k = A.findCourse(m.cid), own = A.account().items.find((x) => x.cid === k.id), L5 = A.mua.dong(k.id, m.plan), goi = (id) => A.planOf(id, k.exam), trongBo = !A.isBundle(goi(m.plan)) && ds.some((x) => x !== m && A.isBundle(goi(x.plan)) && (A.findCourse(x.cid) || { exam: "" }).exam === k.exam);
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "grid gap-3 items-center px-3.5 py-3 border-[1.5px] border-line rounded-14 grid-cols-[minmax(170px,1fr)_230px_auto_44px] max-640:grid-cols-[minmax(0,1fr)_auto]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("a", { className: "co-it-n flex items-center gap-3 no-underline text-ink min-w-0 max-640:[grid-column:1] max-640:[grid-row:1] [&_span]:flex [&_span]:flex-col [&_span]:min-w-0 [&_small]:text-13 [&_small]:text-mute [&>svg]:flex-none", href: A.url.course(k.id), children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Html, { h: A.levelBadge(k) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: A.courseName(k) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: own && own.left > 0 ? (own.wait ? "Gia hạn · hạn " : "Gia hạn · đang có đến ") + A.endTx(own) : own ? "Đã hết hạn " + A.fmtDate(own.end) + " · mua lại" : k.targetName + " · " + k.sessions + " bài học" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "field max-640:[grid-column:1] max-640:[grid-row:2] [&_select]:h-10.5 [&_select]:text-14 [&_select]:px-2.5 [&_select]:py-0 max-640:[&_select]:w-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("label", { htmlFor: `${o}-p-${k.id}`, className: "vh", children: `Gói cho ${A.courseName(k)}` }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("select", { id: `${o}-p-${k.id}`, ...{ [`data-${o}plan`]: k.id }, value: m.plan, onChange: (e) => doi2(e.currentTarget.value, e.currentTarget), children: A.mua.goi(k).map((p) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("option", { value: p.id, children: `${own && own.bundle ? "Gia hạn Trọn bộ " + p.months + " tháng" : A.planName(p, k.exam)} · ${A.money(p.price)}` }, p.id)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { className: "co-it-pr whitespace-nowrap max-640:[grid-column:2] max-640:[grid-row:2] max-640:[justify-self:end]", children: trongBo ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { className: "co-intb", children: chu("inBundle", "Đã gồm trong Trọn bộ") }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
        L5 && L5.full ? gach(L5.full) : null,
        A.money(L5 && L5.price || 0)
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "button",
        {
          className: "ib max-640:[grid-column:2] max-640:[grid-row:1] max-640:[justify-self:end]",
          ...{ [`data-${o}rm`]: k.id },
          "aria-label": `Bỏ ${A.courseName(k)}`,
          title: `Bỏ khỏi ${o === "co" ? "đơn" : "giỏ"}`,
          onClick: (e) => bo(e.currentTarget),
          children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { ve: "x", s: 18 })
        }
      )
    ] });
  }
  function ViSao({ O: O3, cls }) {
    const E = O3.lines.some((x) => x.early) ? A.early(O3.lockAt) : null, CP = O3.lines.find((x) => x.camp), ra = [];
    if (E && E.end <= Date.now()) ra.push(chu("whyLocked", "{label} · giá đã giữ cho đơn này").replace("{label}", E.label));
    else if (E) {
      const [truoc, sau = ""] = chu("whyEarly", "{label} · còn {con}").replace("{label}", E.label).split("{con}");
      ra.push(
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { style: { display: "contents" }, children: [
          truoc,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { "data-upcd": E.end, children: A.upLeft(E.end) }),
          sau
        ] })
      );
    }
    if (CP) ra.push(CP.camp.name + " · " + A.campTo(CP.camp));
    if (O3.promo)
      ra.push(
        !O3.promoOff && CP ? A.uiTx("whyPromoCamp", { ma: O3.promo.code }) : O3.promoOff ? dien(chu("whyPromo", "Mã {ma} · giảm {tien}"), {
          ma: O3.promo.code,
          tien: A.money(O3.promoOff)
        }) : dien(chu("whyPromoNone", "Mã {ma} · mã không giảm thêm"), {
          ma: O3.promo.code
        })
      );
    if (!ra.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { className: "co-why [&_b]:[font-variant-numeric:tabular-nums] [&_b]:[font-size:inherit]! [&_b]:font-extrabold [&_b]:whitespace-normal" + (cls ? " " + cls : ""), role: "note", children: ra.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { style: { display: "contents" }, children: [
      i ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("br", {}) : null,
      x
    ] }, i)) });
  }
  function DongTien({ ten, phu, x }) {
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "co-line flex justify-between gap-3 text-14 [&>div]:flex [&>div]:flex-col [&>div]:min-w-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: phu })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { children: [
        x.full ? gach(x.full) : null,
        A.money(x.price)
      ] })
    ] });
  }
  function DongGiam({ O: O3, ma }) {
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
      O3.modOff ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: O3.modOffLabel || "Giảm khi mua nhiều module" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: "−" + A.money(O3.modOff) })
      ] }) : null,
      ma ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "text-grnI font-semibold", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: "Mã " + ma }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { children: "−" + A.money(O3.promoOff) })
      ] }) : null
    ] });
  }

  // man/mua/GioHang.tsx
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  function GioHang() {
    useDuLieu();
    const L5 = A.cart.items(), D = L5.length ? null : A.mua.donDo(), don = /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" });
    if (D) {
      const O4 = A.mua.tinhDo(D);
      return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
        don,
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Html, { h: A.cam("think", 88) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { children: chu("coDraftT", "Bạn đang chọn dở một đơn") }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "muted", children: `${O4.lines.map((x) => x.name + (x.course && !x.name.includes(x.course) ? " · " + x.course : "")).join(" + ")} · ${A.money(O4.total)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "btn b-r", href: D.route, "data-codraft": "", onClick: A.mua.moDo, children: chu("coDraftGo", "Thanh toán tiếp") }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
              "button",
              {
                type: "button",
                className: "btn b-o",
                "data-codraftx": "",
                onClick: (e) => {
                  A.mua.boDo();
                  veLai(e.currentTarget);
                },
                children: chu("coDraftX", "Bỏ đơn này")
              }
            )
          ] })
        ] })
      ] });
    }
    if (!L5.length)
      return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
        don,
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Html, { h: A.cam("think", 88) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { children: chu("cartEmptyTitle", "Giỏ hàng đang trống") }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "muted", children: chu("cartEmptyText", "Bạn bấm “Thêm vào giỏ” ở khóa muốn học. Chọn được nhiều khóa rồi thanh toán một lần.") }),
          A.auth && A.auth.guest ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "btn b-r", href: A.url.goal(), children: chu("gNavFind", "Tư vấn lộ trình") }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "btn b-o", href: "#/khoa-hoc", children: chu("cartFee", "Xem học phí") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "btn b-r", href: A.url.courses(), children: "Xem khóa học" })
        ] })
      ] });
    const O3 = A.orderCalc({ items: L5 });
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
      don,
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "card pad stack co-main gap-5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { style: T18, children: `${L5.length} khóa trong giỏ` }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "muted", style: T14, children: "Bạn chọn gói cho từng khóa. Mã giới thiệu nhập ở bước thanh toán và dùng cho cả đơn." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "flex flex-col gap-2.5", children: L5.map((m) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            DongKhoa,
            {
              m,
              o: "cart",
              ds: L5,
              doi: (goi, nut) => {
                A.cart.setPlan(m.cid, goi);
                veLai(nut);
              },
              bo: (nut) => {
                A.cart.remove(m.cid);
                veLai(nut);
              }
            },
            m.cid
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(HoanTien, {}),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "row er-nav [border-top:1px_solid_var(--line)] pt-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "btn b-o", href: A.url.courses(), children: "Chọn thêm khóa" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "btn b-r", "data-cartgo": "", onClick: () => A.checkout({ items: A.cart.items(), fromCart: true }), children: `Thanh toán · ${A.money(O3.total)}` })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("aside", { className: "card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { style: T18, children: "Tạm tính" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "flex flex-col gap-2.5", children: O3.lines.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(DongTien, { ten: x.course, phu: x.name === x.course ? x.sub : x.name, x }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "co-sumrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: "Tổng" }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: A.money(O3.total) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ViSao, { O: O3 })
          ] })
        ] })
      ] })
    ] });
  }
  var donDo = () => {
    const D = A.mua.donDo();
    return D ? { D, O: A.mua.tinhDo(D) } : null;
  };
  var lienHe = () => {
    const d = donDo();
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(LienHe, { gio: d && d.D, D: d && d.O });
  };
  dangKy("cart", () => ({
    title: A.muaOn() ? "Giỏ hàng" : A.uiTx("tvBtn"),
    edit: () => "#/goi-app",
    crumb: [A.url.courses(), A.shopName()],
    than: A.muaOn() ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(GioHang, {}) : lienHe()
  }));

  // man/mua/ThanhToan.tsx
  var import_react18 = __toESM(require_react());

  // man/mua/ChonGoi.tsx
  var import_react17 = __toESM(require_react());
  var import_jsx_runtime29 = __toESM(require_jsx_runtime());
  function O2(p) {
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: "sh-opt" + (p.on ? " on" : "") + (p.tat ? " owned" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        "input",
        {
          type: p.vuong ? "checkbox" : "radio",
          name: p.ten,
          value: p.id,
          checked: p.on,
          disabled: !!p.tat,
          onChange: (e) => p.chon(e.currentTarget.checked, e.currentTarget)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: "sh-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("b", { children: [
          p.name,
          p.best ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.bestMark() }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.tamMark(p.tam) })
        ] }),
        p.sub ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: p.sub }) : null
      ] }),
      p.gia != null ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "sh-price", children: p.gia }) : null
    ] });
  }
  var gia = (x) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
    x.full ? gach(x.full) : null,
    A.money(x.price)
  ] });
  function TheoThang({ M, bam }) {
    const m0 = M.S.items[0], k = A.findCourse(m0.cid), n = +m0.plan.slice(3), dong = (m) => A.mua.dong(k.id, "mo:" + m), giaThang = (m) => (dong(m) || A.monthPlan(m, k.exam)).price, kem = A.mentorMode(M.S.mentor || "") === "month", mocKem = kem ? A.comboMarks(A.GOAL, k.exam) : [], moc = mocKem.length ? mocKem : Array.from({ length: A.goalMonthMax(A.GOAL) }, (_, i) => i + 1), N = A.moNeed(k.exam), cau = A.moFit(n, N), L5 = dong(n), xa = M.acc.items.filter((x) => A.packSame((A.findCourse(x.cid) || { exam: "" }).exam, k.exam)).sort((x, y) => (+(y.end || 0) || 0) - (+(x.end || 0) || 0))[0];
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { style: T18, children: A.packTitle(k.exam) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "muted", style: T14, children: A.packNote(k.exam) + (xa ? xa.left > 0 ? ` Đang có đến ${A.fmtDate(xa.end)}, số tháng bạn mua được cộng thêm sau ngày này.` : ` Đã hết hạn từ ${A.fmtDate(xa.end)}, gói mới tính từ hôm nay.` : "") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "sh-mo", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
          ThanhKeo,
          {
            q: "cos",
            moc,
            nay: n,
            chu: (m) => m + " tháng · " + A.money(giaThang(m)),
            nhan: "Số tháng",
            vach: A.moMarks(moc, "tháng", !!mocKem.length),
            tha: (m) => bam(() => M.goi("mo:" + m))
          },
          moc.length
        ),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "flex gap-2 items-center flex-wrap mx-0 mt-2 mb-0 text-14 text-mute", children: L5 && L5.early ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "tag t-red", children: `${A.early().label} −${A.early().moPct}%` }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "mx-0 mt-1 mb-0 text-13 text-mute", children: cau || /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.moTierH(k.exam) }) }),
        mocKem.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "sh-note", children: A.uiTx("mtKemMoc", { ds: moc.join(", ") }) }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.campLine(n, k.exam, giaThang, "cos", "", false, (N || { gm: 0 }).gm) })
      ] }),
      A.canUp(k.exam) && cau ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("p", { className: "sh-note", children: [
        chu("shopGoalUp", "Bạn muốn học lên mức cao hơn?"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { href: A.url.goal(k.exam), children: A.auth && A.auth.guest ? chu("gNavFind", "Tư vấn lộ trình") : chu("shopGoalLink", "Tư vấn đạt mục tiêu") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(HoanTien, {})
    ] });
  }
  function MotKhoa({ M, bam }) {
    const m0 = M.S.items[0], k = A.findCourse(m0.cid), it = M.acc.items.find((x) => x.cid === k.id), bo = it && it.bundle, unit = bo ? A.units().find((u) => A.packSame(u.bundle, bo)) : it, PL = A.mua.goi(k);
    if (!/^mo:\d+$/.test(m0.plan) && !PL.some((p) => p.id === m0.plan) && PL[0]) m0.plan = PL[0].id;
    const dong = (p) => {
      const L5 = A.mua.dong(k.id, p.id);
      if (!L5) return null;
      const ten = p.afi ? p.name : bo || it && !p.bundle ? `Gia hạn ${p.months} tháng` : p.bundle && L5.upgrade ? "Nâng lên " + L5.name : L5.name, sub = p.afi ? p.sub : p.bundle && L5.upgrade ? L5.sub : !p.bundle && bo ? "Cộng cho cả " + unit.title : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.priceSub(p, k.exam) });
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        O2,
        {
          ten: "co-plan",
          id: p.id,
          name: ten,
          sub,
          gia: gia(L5),
          best: !p.afi && p.best,
          on: !!p.afi || m0.plan === p.id,
          chon: (_, nut) => bam(() => M.goi(p.id), nut)
        },
        p.id
      );
    };
    if (/^afi:/.test(m0.plan)) {
      const P1 = A.planOf(m0.plan, k.exam);
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { style: T18, children: P1 && P1.bundle ? A.afi.tx("ltName", { kythi: k.exam }) : A.courseName(k) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "sh-list", children: PL.filter((p) => p.afi).map(dong) }),
        A.monthsOn() ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("a", { className: "btn b-link", href: A.url.goal(k.exam), children: "Xem gói khác" }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("details", { className: "co-more border-[1.5px] border-line rounded-14 px-3.5 py-3 [&_summary]:cursor-pointer [&_summary]:font-bold [&_summary]:text-15 [&_summary]:[list-style:revert]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("summary", { children: "Xem gói khác" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "sh-list", style: { marginTop: 10 }, children: PL.filter((p) => !p.afi).map(dong) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(HoanTien, {})
      ] });
    }
    if (/^mo:/.test(m0.plan)) return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(TheoThang, { M, bam });
    const le = PL.filter((p) => !p.bundle), tron = PL.filter((p) => p.bundle), pTron = tron.find((p) => p.id === m0.plan), tu = pTron ? A.bundleQuote(pTron, k.exam).from : [], nang = tu.length > 0, g1 = /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { display: "contents" }, children: [
      tron.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "eyebrow mx-0 mt-1.5 -mb-1 [&:empty]:hidden", children: bo ? "" : nang ? "Hoặc chỉ mua " + A.courseName(k) : "Chỉ khóa này" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "sh-list", children: le.map(dong) })
    ] }, "le"), g2 = tron.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { display: "contents" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "eyebrow mx-0 mt-1.5 -mb-1 [&:empty]:hidden", children: `Cả lộ trình ${k.exam} · ${A.pathOf(k.exam).length} khóa` }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.bundleInc(k.exam, tron[0]) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "sh-list", children: tron.map(dong) })
    ] }, "tron") : null;
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { style: T18, children: bo ? "Gia hạn " + unit.title : nang ? "Nâng lên Trọn bộ " + k.exam : (it ? "Gia hạn " : "") + A.courseName(k) + (!it && tron.length ? " hoặc Trọn bộ " + k.exam : "") }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "muted", style: T14, children: nang ? `Bạn đã có ${tu.map((x) => x.short).join(", ")}. Nếu lên Trọn bộ, bạn học được cả lộ trình với cùng một thời hạn.` : unit ? unit.wait ? `Hạn ${A.endTx(unit)}, gói mới cộng thêm vào thời hạn đang có.` : unit.left > 0 ? `Đang có đến ${A.fmtDate(unit.end)}, gói mới được cộng thêm sau ngày này.` : `Đã hết hạn từ ${A.fmtDate(unit.end)}, gói mới tính từ hôm nay.` : `${k.targetName} · ${k.sessions} bài · ${A.termNote(k.exam)}` })
      ] }),
      pTron ? [g2, g1] : [g1, g2],
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(HoanTien, {})
    ] });
  }
  function ThemMentor({ M, D, bam }) {
    const S = M.S, [mo] = (0, import_react17.useState)(!S.items.length || !!S.mentor), combo = D.lines.some((x) => x.mentorMonths), mid = A.mentorId(S.mentor, S.qty), app = D.lines.find((x) => x.k === "app" && (x.months || 0) > 0), tran = app ? 0 : A.mentorCap(), DS = A.mentorModes().filter((m) => m[0] !== "month" || app || tran > 0), dang = mid ? A.mentorMode(mid) : "", mk = DS.some((m) => m[0] === S.mmode) ? S.mmode : dang || (DS[0] || [""])[0], kem = app && mk === "month" ? A.mentorKem((A.findCourse(app.cid || "") || { exam: "" }).exam, app.months || 1) : void 0, nay = kem || (mk ? dang === mk ? A.mentorPk(mid) : A.mentorPk(A.mentorIdOf(mk, (S.mqn || {})[mk] || 1)) : void 0), khoa = combo && mk !== "day", chon = nay && dang === mk && !khoa ? nay.id : "", ghi = kem && kem.doi ? " " + A.uiTx("mtKemDoi", { thang: kem.doi }) : "", khac = dang && dang !== mk && !combo, T = nay && !khoa && !kem ? A.mentorThanh(mk, tran) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("details", { className: "co-more border-[1.5px] border-line rounded-14 px-3.5 py-3 [&_summary]:cursor-pointer [&_summary]:font-bold [&_summary]:text-15 [&_summary]:[list-style:revert]", open: mo || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("summary", { children: [
        S.items.length ? "Thêm Mentor" : "Mentor",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: S.items.length ? "không bắt buộc" : "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "stack", style: { marginTop: 10 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("p", { className: "muted", style: T14, children: [
          "Mentor trả lời câu hỏi, chữa bài Viết và Nói cho bạn. " + A.uiTx("coMentTurn", {
            n: +(A.MENTOR_ROOM || {}).turnMins || 5
          }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.addonTipBtn ? A.addonTipBtn("") : "" })
        ] }),
        DS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "sh-seg", role: "radiogroup", "aria-label": chu("mtHow", "Cách mua Mentor"), children: DS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
          "button",
          {
            type: "button",
            role: "radio",
            "data-commode": m[0],
            "aria-checked": m[0] === mk,
            onClick: (e) => bam(() => M.cachMentor(m[0]), e.currentTarget),
            children: [
              dang === m[0] && m[0] !== mk ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("i", { role: "img", title: "đang chọn", "aria-label": "đang chọn", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Icon, { ve: "check", s: 14 }) }) : null,
              m[1]
            ]
          },
          m[0]
        )) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "sh-list", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(O2, { ten: "co-mentor", id: "", name: "Không thêm Mentor", on: !chon && !khac, chon: (_, nut) => bam(() => M.mentor(""), nut) }),
          nay ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            O2,
            {
              ten: "co-mentor",
              id: nay.id,
              name: nay.name,
              tam: nay,
              sub: khoa ? "Đã có Mentor trong gói Trọn bộ + Mentor" : nay.sub + ghi,
              gia: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
                kem && kem.was ? gach(kem.was) : null,
                A.money(nay.price)
              ] }),
              tat: khoa,
              on: chon === nay.id,
              chon: (_, nut) => bam(() => M.mentor(nay.id), nut)
            }
          ) : null,
          T ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "sh-mo px-3.5 pt-0.5 pb-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            ThanhKeo,
            {
              q: "coq",
              moc: T.moc,
              nay: Math.min(nay.n, T.moc.length),
              chu: T.chu,
              nhan: T.nhan,
              vach: T.vach,
              tha: (n) => bam(() => M.soMentor(mk, n))
            },
            mk
          ) }) : null
        ] }),
        tran > 0 && mk === "month" ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "sh-note", children: A.uiTx("mtCap", { n: tran }) }) : null,
        !app && tran === 0 ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "sh-note", children: A.uiTx("mtCap0") }) : null
      ] })
    ] });
  }
  function Module({ M, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { style: T18, children: "Module" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "muted", style: T14, children: (A.giftMods() ? `Bạn có ${A.giftMods()} module quà tặng: module đầu tiên giá 0đ. ` : "") + `Khi mua từ 2 module, bạn được giảm ${Math.round((A.MODULE_OFF || 0) * 100)}% tổng.` + (A.appActive() ? "" : " " + chu("coModWith", "Bạn cần có khóa học còn hạn để dùng module, nên module được mua cùng khóa ở trên.")) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "sh-list", children: A.modBan().map((m) => {
        const co = A.modOwned(m.id), t8 = A.uiTx("modTipBtn", { ten: m.name });
        return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "sh-optw relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            O2,
            {
              vuong: true,
              ten: "co-mod",
              id: m.id,
              name: m.name,
              sub: co ? "Bạn đã sở hữu" : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.modSub(m) }),
              gia: co ? "Đã có" : A.money(m.price),
              tat: co,
              on: M.S.mods.includes(m.id),
              chon: (on, nut) => bam(() => M.module(m.id, on), nut)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "tip-i", "data-modtip": m.id, "aria-haspopup": "dialog", "aria-label": t8, title: t8, children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Icon, { ve: "info", s: 20 }) })
        ] }, m.id);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Html, { h: A.modRuleBox() })
    ] });
  }
  function ChonGoi({ M, D, bam }) {
    const S = M.S, L5 = S.items;
    let khoa = null;
    if (L5.length === 1) khoa = /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(MotKhoa, { M, bam });
    else if (L5.length > 1)
      khoa = /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { style: T18, children: L5.length + " khóa học" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "muted", style: T14, children: "Chọn gói cho từng khóa. Mỗi khóa có thời hạn riêng, tính từ ngày mua." + (L5.some((x) => A.termByOpen((A.findCourse(x.cid) || { exam: "" }).exam)) ? " Khóa đang mở dần thì tính từ ngày mở đủ bài." : "") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "flex flex-col gap-2.5", children: L5.map((m) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DongKhoa, { m, o: "co", ds: L5, doi: (goi, nut) => bam(() => M.goiKhoa(m.cid, goi), nut), bo: (nut) => bam(() => M.boKhoa(m.cid), nut) }, m.cid)) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(HoanTien, {})
      ] });
    if (S.gon && D.lines.length && !L5.length && !S.mods.length && S.mentor)
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "stack co-gon", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { style: T18, children: D.lines.map((x) => x.name).join(", ") }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "muted", style: T14, children: D.lines.map((x) => x.sub || "").filter(Boolean).join(" · ") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { children: A.money(D.total) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-gonx": "", onClick: (e) => bam(() => M.boGon(), e.currentTarget), children: A.uiTx("coGonDoi") }) })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      khoa,
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(ThemMentor, { M, D, bam }),
      M.showMods ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Module, { M, bam }) : null,
      M.errs.cart ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "er-err", children: M.errs.cart }) : null
    ] });
  }

  // man/mua/ThanhToan.tsx
  var import_jsx_runtime30 = __toESM(require_jsx_runtime());
  function NguoiMua({ M, bam }) {
    const B = M.S.buyer, o = (k, nhan, p) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "field" + (M.errs[k] ? " er-bad" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("label", { htmlFor: "co-" + k, children: nhan }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("input", { id: "co-" + k, "data-buyer": k, defaultValue: B[k] || "", ...p, onChange: (e) => M.nguoiMua(k, e.currentTarget.value) }),
      M.errs[k] ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { className: "er-err", children: M.errs[k] }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "stack gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { style: T18, children: "Người mua" }),
        M.S.editBuyer ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", style: T14, children: "Trung tâm dùng thông tin này để nhận ra đơn và liên hệ khi cần." }) : null
      ] }),
      M.S.editBuyer ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "form", children: [
          o("name", "Họ và tên", { autoComplete: "name", maxLength: 60 }),
          o("phone", "Số điện thoại", {
            type: "tel",
            inputMode: "tel",
            maxLength: 11,
            autoComplete: "tel"
          }),
          o("email", "Email (không bắt buộc)", {
            type: "email",
            autoComplete: "email",
            maxLength: 80
          })
        ] }),
        A.auth && A.auth.guest ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: "text-13 text-mute flex gap-1.5 items-start m-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "user", s: 13 }),
          " Khi bạn sửa ở đây, thông tin trong Hồ sơ cũng đổi theo."
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-acct flex items-center gap-3.5 px-4 py-3.5 border-[1.5px] border-line rounded-14 bg-soft2 max-600:p-3 max-600:gap-2.5 [&_span]:text-mute [&_span]:[word-break:break-word]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "avatar w-18 h-18 rounded-[50%] bg-acT text-acI grid place-items-center text-28 font-bold flex-none", "aria-hidden": "true", children: B.name.trim().split(/\s+/).pop().charAt(0).toUpperCase() }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { children: "Mua bằng tài khoản" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: B.name }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: [B.phone, B.email].filter(Boolean).join(" · ") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("button", { className: "btn btn-sm b-o", "data-editbuyer": "", onClick: (e) => bam(() => M.suaNguoiMua(), e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "pen", s: 16 }),
          " Sửa"
        ] })
      ] })
    ] });
  }
  function OMa({ M, D, bam }) {
    const ve = useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "co-code flex flex-col gap-1.5 [&_label]:text-14 [&_label]:font-semibold [&_label]:text-ink2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("label", { htmlFor: "co-promo", children: chu("coCode", "Mã giới thiệu hoặc mã kích hoạt") }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "row", style: { gap: 8, flexWrap: "nowrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "input",
          {
            id: "co-promo",
            "data-co": "promoIn",
            value: M.promoIn,
            placeholder: "Nhập mã nếu có",
            autoComplete: "off",
            autoCapitalize: "characters",
            maxLength: 30,
            onChange: (e) => {
              M.promoIn = e.currentTarget.value;
              ve();
            },
            onKeyDown: (e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              e.currentTarget.nextElementSibling.click();
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "button",
          {
            className: "btn btn-sm b-o",
            "data-promo": "",
            onClick: (e) => {
              const nut = e.currentTarget;
              bam(() => M.datMa(nut), nut);
            },
            children: D.promo ? "Đổi mã" : "Áp dụng"
          }
        )
      ] }),
      M.promoMsg ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { className: D.promo && !M.promoBad ? "text-grnI text-13" : "er-err", role: M.promoBad ? "alert" : void 0, children: M.promoMsg }) : null,
      D.promo ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-link", "data-promo-x": "", onClick: (e) => bam(() => M.boMa(), e.currentTarget), children: "Bỏ mã" }) : null
    ] });
  }
  function CachTra({ M, D, bam }) {
    const P = A.mua.cachTra(), n = P.length;
    if (M.askPay(D) || !D.lines.length) return null;
    if (D.total <= 0)
      return D.promo ? null : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "mup-ok", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "check", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { children: [
          "Đơn của bạn là ",
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: "0đ" }),
          ", không cần thanh toán."
        ] })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "stack gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { style: T18, children: "Thanh toán bằng" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "co-paygrid grid gap-2 grid-cols-[repeat(var(--n,2),minmax(0,1fr))] max-900:grid-cols-[repeat(2,minmax(0,1fr))]", style: kieu2({ "--n": n <= 3 ? n : n === 4 ? 2 : 3 }), role: "radiogroup", "aria-label": "Phương thức thanh toán", children: P.map((p) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: "sh-opt co-pm p-2.5 gap-2 min-h-13 relative [&:focus-within]:[outline:2px_solid_var(--red)] [&:focus-within]:[outline-offset:2px] [&_input]:absolute [&_input]:opacity-0 [&_input]:pointer-events-none" + (M.S.pay === p.id ? " on" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("input", { type: "radio", name: "co-pay", value: p.id, checked: M.S.pay === p.id, onChange: (e) => bam(() => M.cachTra(p.id), e.currentTarget) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "co-pic w-9 h-9 flex-none rounded-10 grid place-items-center bg-soft text-ink2", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: p.ic, s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "sh-tx", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: p.short }) })
      ] }, p.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "sh-note", children: (P.find((p) => p.id === M.S.pay) || P[0]).sub })
    ] });
  }
  var Luu = ({ ic, children, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "exp-note warn", ...p, children: [
    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: ic, s: 20 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { children })
  ] });
  function DongChep({ ten, chep, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-kv-r grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 px-0 py-2 [border-bottom:1px_solid_var(--line)] text-14", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children }),
      chep ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
        "button",
        {
          className: "btn btn-sm b-o",
          "data-copy": chep,
          "aria-label": "Chép " + ten,
          onClick: () => (navigator.clipboard ? navigator.clipboard.writeText(chep) : Promise.reject()).then(
            () => A.toast("Đã chép " + chep),
            () => A.toast(chep)
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "copy", s: 14 }),
            " Chép"
          ]
        }
      ) : null
    ] });
  }
  function DaBao({ M }) {
    const d = new Date(+M.S.said || Date.now()), p = (n) => String(n).padStart(2, "0");
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "mup-ok co-wait items-start font-medium [&>svg]:flex-none [&>svg]:mt-0.25", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "check", s: 20 }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: A.uiTx("ordSaidAt", {
            gio: p(d.getHours()) + ":" + p(d.getMinutes()),
            ngay: p(d.getDate()) + "/" + p(d.getMonth() + 1)
          }) }),
          " ",
          A.uiTx("coSaid") + " " + A.ordWhen()
        ] })
      ] }),
      A.zaloNo() ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { style: { margin: 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-ordzalo": M.S.oid, children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "zalo", s: 16 }),
        " ",
        chu("ordWaitZalo", "Nhắn Zalo kèm mã đơn")
      ] }) }) : null
    ] });
  }
  function ChuyenTien({ M, D }) {
    const S = M.S, P = A.mua.cachTra().find((p) => p.id === S.pay) || A.mua.cachTra()[0], ma = A.mua.noiDung(S.oid), BK = A.payInfo(), due = M.due(D), thieu = M.needMore(D), tel = A.contact().hotline;
    if (M.isOff()) {
      const w = M.don();
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Luu, { ic: "clock", role: "alert", children: A.uiTx(+(w.got || 0) > 0 || +(w.back || 0) > 0 ? "ordOffK" : "ordOff", { ma: S.oid }) + A.ordOffMore(w) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { style: T18, children: P.name }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", style: T14, children: S.pay === "bank" ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "max-759:hidden", children: "Bạn mở app ngân hàng và chọn Quét QR. Số tiền và nội dung chuyển khoản đã được điền sẵn. Bạn giữ nguyên nội dung để trung tâm nhận ra đơn nhé." }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "hidden max-759:inline", children: A.uiTx("coHowM") })
        ] }) : S.pay === "vnpay" ? "Khi có cổng thật, bạn được chuyển sang trang VNPay để quét QR hoặc nhập thẻ. App không bao giờ hỏi số thẻ." : `Mở ứng dụng ${P.name.replace("Ví ", "")}, chọn Quét mã và xác nhận thanh toán.` })
      ] }),
      due < D.total && thieu ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Luu, { ic: "clock", role: "status", children: A.uiTx("ordLackS", { co: A.money(M.got()), tien: A.money(due) }) }) : null,
      S.said && !thieu ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DaBao, { M }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-pay flex gap-5 items-start flex-wrap max-600:justify-center max-759:flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("figure", { className: "co-qr m-0 flex flex-col items-center gap-1.5 p-3 border border-line rounded-14 bg-white [&_figcaption]:text-12 [&_figcaption]:text-[#646B79] [&>img]:max-w-55", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("img", { src: A.mua.qr(due, ma), width: 220, height: 220, alt: `Mã QR chuyển khoản ${A.money(due)}, nội dung ${ma}` }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("figcaption", { children: "Quét bằng app ngân hàng bất kỳ" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("button", { type: "button", className: "btn btn-sm b-o mt-0.5", "data-qrsave": A.mua.qr(due, ma), "data-qrname": `QR-${S.oid}.png`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "image", s: 14 }),
            " ",
            chu("coQrSave", "Lưu ảnh QR")
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-kv flex-1 min-w-60 flex flex-col max-600:min-w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongChep, { ten: due < D.total ? A.uiTx("ordLackK") : "Số tiền", chep: String(due), children: A.money(due) }),
          S.pay !== "bank" ? null : String(BK.accountNo || "").trim() ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongChep, { ten: "Ngân hàng", children: BK.bankName || "" }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongChep, { ten: "Số tài khoản", chep: String(BK.accountNo).replace(/\s+/g, ""), children: BK.accountNo }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongChep, { ten: "Chủ tài khoản", children: BK.accountName || "" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: "sh-note", children: [
            "Trung tâm đang cập nhật số tài khoản nhận tiền." + (tel ? " Gọi hotline " : ""),
            tel ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { href: "tel:" + tel.replace(/[^\d+]/g, ""), children: tel }),
              " để được hướng dẫn chuyển khoản."
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongChep, { ten: S.pay === "bank" ? "Nội dung chuyển khoản" : "Mã đơn", chep: ma, children: ma })
        ] })
      ] }),
      !S.said ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "mup-ok co-wait", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "co-spin", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: A.uiTx("coWait") + " " + A.ordWhen() })
      ] }) : null
    ] });
  }
  var DongY = ({ M, bam }) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-agree" + (M.errs.agree ? " er-bad" : ""), children: [
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("label", { className: "er-chk", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("input", { type: "checkbox", "data-co": "agree", checked: !!M.S.dongY, onChange: (e) => bam(() => M.dongY(e.target.checked), null) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Html, { h: A.csTx(A.uiTx("coAgree")) }) })
    ] }),
    M.errs.agree ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "er-err", role: "alert", children: M.errs.agree }) : null
  ] });
  var TomTat = ({ D }) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("aside", { className: "card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static max-900:hidden", "aria-label": "Tóm tắt đơn hàng", children: [
    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { style: T18, children: "Đơn hàng" }),
    D.lines.length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "flex flex-col gap-2.5", children: D.lines.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      DongTien,
      {
        ten: x.name,
        phu: (x.sub || "") + (x.end ? ` · ${x.wait ? "hạn" : x.renew || x.ext || x.extD ? "hạn mới" : "học tới"} ${A.endTx(x)}` : ""),
        x
      },
      i
    )) }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: "muted", style: T14, children: [
      "Chưa chọn gói nào. ",
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { href: "#/chon-lo-trinh", children: "Chọn lộ trình" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongGiam, { O: D, ma: D.promo && D.promoOff ? D.promo.code + (D.promo.name ? " · " + D.promo.name : "") : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-sumrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { children: "Tổng thanh toán" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: A.money(D.total) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ViSao, { O: D })
    ] })
  ] });
  function chuNut(M, D) {
    const S = M.S, tach = (t8) => {
      const m = t8.match(/^(.*)( [\d.]+đ)$/);
      return m ? [m[1], m[2]] : [t8];
    };
    if (S.step === 0)
      return tach(
        A.auth && A.auth.guest ? chu("coLoginBtn", "Tiếp tục thanh toán") : M.askPay(D) ? chu("coAskBtn", "Nhắn tư vấn viên để đặt mua") : D.total > 0 ? `Thanh toán ${A.money(D.total)}` : D.lines.length ? "Xác nhận đơn 0đ" : "Thanh toán"
      );
    if (M.isOff()) return tach(chu("ordOffBtn", "Đặt đơn mới"));
    if (!S.said) return tach(chu("coPaidBtn", "Tôi đã chuyển khoản"));
    return tach(M.needMore(D) ? A.uiTx("ordMoreBtn", { tien: A.money(M.due(D)) }) : chu("coHomeBtn", "Về Trang chủ"));
  }
  function ThanhToan({ M }) {
    const ve = useDuLieu(), S = M.S;
    if (S.step === 1) S.step = 0;
    const D = A.orderCalc(S), due = A.money(M.due(D)), trong = M.trong(D), nut = chuNut(M, D), KT = [...new Set(D.lines.map((l) => (A.findCourse(l.cid) || { exam: "" }).exam).filter(Boolean))], bam = (viec, b) => {
      if (viec() === true) veLai(b || null);
    };
    (0, import_react18.useEffect)(() => {
      document.body.classList.add("co-page");
      let go = 0, t8 = 0;
      const khach3 = !!(A.auth && A.auth.guest);
      try {
        go = +(sessionStorage.getItem("itts-co-go") || 0);
        if (go && !khach3) sessionStorage.removeItem("itts-co-go");
      } catch {
      }
      if (go && Date.now() - go < 9e5 && M.S.step === 0 && !khach3)
        t8 = window.setTimeout(() => {
          const n = document.querySelector('.co-bar [data-nav="1"]');
          if (n && !n.disabled) n.click();
        }, 350);
      return () => {
        clearTimeout(t8);
        document.body.classList.remove("co-page");
      };
    }, [M]);
    (0, import_react18.useLayoutEffect)(() => {
      M.hien = due;
      if (!trong && M.tuXong()) ve();
    });
    if (trong)
      return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Html, { h: A.cam("think", 88) }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { children: "Chưa có gì để thanh toán" }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "muted", children: "Bạn chọn lộ trình theo mục tiêu, hoặc bấm Mua thêm để chọn Mentor và Module." }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "btn b-r", href: A.url.courses(), children: "Xem khóa học" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("button", { className: "btn b-o", "data-renew": "", children: "Mua thêm" })
        ] })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Html, { h: A.afiNote ? A.afiPickNote(KT) + A.afiNote(KT) : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Html, { h: A.earlyBanner(true) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "card pad stack co-main gap-5", children: [
          S.step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Html, { h: A.ordSaid && A.ordSaid() && A.ordCard ? A.ordCard() : "" }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChonGoi, { M, D, bam }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(NguoiMua, { M, bam }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(OMa, { M, D, bam }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(CachTra, { M, D, bam })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
            A.muaOn() ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("button", { className: "btn b-link co-back self-start inline-flex items-center gap-1.5 p-0", "data-nav": "-1", disabled: M.busy, onClick: (e) => bam(() => M.lui(), e.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Icon, { ve: "back", s: 16 }),
              " Đổi phương thức hoặc sửa đơn"
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ChuyenTien, { M, D })
          ] }),
          S.step === 0 && D.lines.length && !M.askPay(D) ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(DongY, { M, bam }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-bar", children: [
            /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "co-bar-t flex flex-col min-w-0 flex-[1_1_auto] max-600:flex-none [&_small]:text-12 [&_small]:text-mute [&_b]:text-20 [&_b]:font-extrabold [&_b]:whitespace-nowrap", children: [
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("small", { children: S.step === 0 ? "Tổng" : M.due(D) < D.total ? A.uiTx("ordLackK") : "Số tiền" }),
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { children: due }),
              /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ViSao, { O: D, cls: "co-why-bar" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
              "button",
              {
                className: "btn b-r",
                "data-nav": "1",
                disabled: M.busy || !D.lines.length,
                onClick: (e) => {
                  const b = e.currentTarget;
                  bam(() => M.tien(b), b);
                },
                children: [
                  nut[0],
                  nut[1] ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "max-600:hidden", children: nut[1] }) : null
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(TomTat, { D })
      ] })
    ] });
  }
  dangKy("checkout", (cid) => {
    const M = A.mua.don(cid);
    if (!M) return null;
    const c = M.c;
    if (M.lienHe()) return { title: A.uiTx("tvBtn"), edit: () => "#/thanh-toan", crumb: [A.url.courses(), A.shopName()], path: () => A.url.checkout(cid), than: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(LienHe, { gio: M.S, D: M.daChon ? A.orderCalc(M.S) : null }) };
    return {
      title: M.mode === "renew" ? "Gia hạn khóa học" : "Thanh toán",
      edit: () => M.S.step >= 2 ? "#/thanh-toan" : "#/goi-app",
      crumb: c ? A.isBundle(A.planOf((M.S.items[0] || { plan: "" }).plan, c.exam)) ? [A.url.courses(), A.shopName()] : [A.url.course(c.id), A.courseName(c)] : M.S.fromCart ? [A.url.cart(), "Giỏ hàng"] : [A.url.courses(), A.shopName()],
      path: () => A.url.checkout(cid),
      than: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(ThanhToan, { M })
    };
  });

  // man/mua/BienNhan.tsx
  var import_jsx_runtime31 = __toESM(require_jsx_runtime());
  var BUOC = ["Chọn gói", "Người mua", "Thanh toán", "Hoàn tất"];
  var Dong2 = ({ ten, children }) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children })
  ] });
  function QuaTang({ o }) {
    const qua = o.lines.find((x) => x.giftMentor), mod = A.giftMods(), cho2 = A.mentor().pend;
    if (!qua && !o.lines.some((x) => x.giftModule || x.mentorMonths)) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "mup-ok flex-wrap gap-2.5 justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Icon, { ve: "sparkle", s: 16 }),
        " ",
        [
          qua ? `Quà tặng: ${qua.giftMentor} ngày Mentor định hướng (đã cộng vào số ngày Mentor)` : "",
          mod ? mod + " module tự chọn, chọn lúc nào cũng được" : "",
          cho2 ? `Mentor ${cho2} tháng chưa bắt đầu, bấm Bắt đầu Mentor khi bạn cần` : ""
        ].filter(Boolean).join(". ") + "."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { className: "row", style: { gap: 8 }, children: [
        mod ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn btn-sm b-o", "data-shop": "module", children: "Chọn module" }) : null,
        cho2 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { className: "btn btn-sm b-r", "data-mentorstart": "", children: "Bắt đầu Mentor" }) : null
      ] })
    ] });
  }
  function BienNhan({ o }) {
    useDuLieu();
    const app = o.lines.find((x) => x.k === "app"), my = A.myCourse(), vao = app && app.bundle && (app.cids || []).includes(my) ? my : app && app.cid || "", han = o.lines.filter((x) => x.endAt || x.waitTx).map((x) => {
      const e = x.waitTx ? A.account().items.find((i) => i.cid === x.cid) : null;
      return e ? { ...x, endAt: +e.end, waitTx: e.wait ? A.endTx(e) : "" } : x;
    }), ten = (x) => x.k === "app" ? x.bundle ? x.course : "Khóa " + x.course : x.name;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("section", { className: "card pad stack co-main gap-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ol", { className: "er-wsteps co-steps", children: BUOC.map((t8) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("li", { className: "done", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("i", { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Icon, { ve: "check", s: 12 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: t8 })
        ] }, t8)) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "row co-done", style: { justifyContent: "flex-start", gap: 16, flexWrap: "nowrap" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Html, { h: A.cam("win", 80) }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h2", { style: { fontSize: 22 }, children: o.total > 0 ? "Thanh toán thành công" : "Đã xác nhận đơn 0đ" }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: "muted", style: T14, children: han.length ? han.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { style: { display: "contents" }, children: [
              (i ? " · " : "") + ten(x) + (x.waitTx ? ": hạn " : " dùng đến "),
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: x.waitTx || A.fmtDate(x.endAt) })
            ] }, i)) : "Gói đã được thêm vào tài khoản của bạn." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(QuaTang, { o }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "er-kv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Dong2, { ten: "Mã đơn", children: o.id }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Dong2, { ten: "Ngày mua", children: A.fmtDate(o.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Dong2, { ten: "Người mua", children: o.buyer.name }),
          o.buyer.email ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Dong2, { ten: "Email", children: o.buyer.email }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Dong2, { ten: "Đã thanh toán", children: A.money(o.total) }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Dong2, { ten: "Phương thức", children: A.mua.tenCachTra(o.pay) }),
          o.promo ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Dong2, { ten: "Mã giới thiệu", children: o.promo }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "row er-nav [border-top:1px_solid_var(--line)] pt-4", style: { justifyContent: "flex-start", gap: 10 }, children: [
          app ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { className: "btn b-r", href: A.url.course(vao), children: "Vào " + (app.bundle ? A.courseName(A.findCourse(vao)) : app.course) }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { className: "btn b-r", href: "#/", children: "Về trang chủ" }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { className: "btn b-o", href: A.url.profile(), children: "Xem lịch sử mua" }),
          A.coHopDong(o.id) && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: "btn b-o", "data-hopdong": o.id, children: A.uiTx("hdBtn") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("aside", { className: "card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h2", { style: T18, children: "Chi tiết" }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "flex flex-col gap-2.5", children: o.lines.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DongTien, { ten: x.name, phu: x.sub, x: { ...x, full: 0 } }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DongGiam, { O: o, ma: o.promo }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "co-sumrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { children: "Đã thanh toán" }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: A.money(o.total) })
          ] })
        ] })
      ] })
    ] });
  }
  dangKy("order", (id) => {
    const o = (A.store.get().orders || []).find((x) => x.id === id);
    return o ? {
      title: "Đơn " + o.id,
      edit: () => "#/thanh-toan",
      crumb: [A.url.profile(), "Hồ sơ"],
      than: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(BienNhan, { o })
    } : null;
  });

  // man/nen/KhongThay.tsx
  var import_jsx_runtime32 = __toESM(require_jsx_runtime());
  var KHU = [
    ["#/luyen-tap", "Luyện tập"],
    ["#/thi-thu", "Thi thử"],
    ["#/khoa-hoc", "Khóa học"],
    ["#/module", "Module"]
  ];
  function KhongThay({ rieng, khu }) {
    var _a;
    const moiVao = rieng && !!((_a = A.auth) == null ? void 0 : _a.guest);
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "card empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Be, { mood: "sad", s: 96 }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("h2", { children: A.uiTx("nfT") }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { className: "muted", children: A.uiTx(rieng ? "nfOwn" : "nfS") }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8 }, children: [
        moiVao ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { type: "button", className: "btn b-r", "data-login": "page", children: A.uiTx("loginBtn") }) : null,
        khu ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("a", { className: "btn " + (moiVao ? "b-o" : "b-r"), href: khu[0], children: A.uiTx("nfUp", { trang: khu[1] }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("a", { className: "btn " + (khu || moiVao ? "b-o" : "b-r"), href: "#/", children: "Về trang chủ" })
      ] })
    ] });
  }
  dangKy("notFound", () => {
    const h = A.loc.hash;
    return {
      title: "Không tìm thấy",
      none: true,
      /* trợ lý bé biết trang này không có (assist-open.js) */
      than: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(KhongThay, { rieng: /^#\/(thanh-toan\/don-hang|luyen-tap\/bai-mentor|dang-ky-thi)\//.test(h), khu: KHU.find((x) => h.indexOf(x[0] + "/") === 0) })
    };
  });

  // <stdin>
  window.ITTS_MAN = { "nen/app": app_exports, "nen/html": html_exports, "nen/man": man_exports, "nen/chung": chung_exports, "nen/TheChan": TheChan_exports, "lo-trinh/manh": manh_exports, "nen/duong": duong_exports };
})();
