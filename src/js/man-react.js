/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Màn viết bằng React mở ngay sau khi đăng nhập, mã nguồn: next/man/index.ts · dấu 58a625b078114bb8 */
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
    } catch (e2) {
      throw mod = 0, e2;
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
  var import_react5 = __toESM(require_react());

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

  // man/nen/ChanTrang.tsx
  var import_react = __toESM(require_react());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var goc = () => {
    try {
      return new URL(A.uiTx("termsUrl")).origin;
    } catch {
      return "https://thetutors.edu.vn";
    }
  };
  var tuWeb = null;
  var daXin = false;
  var Cot = ({ ten, cls = "", children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cls, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "m-0 mb-3 text-16 font-semibold text-white max-759:mb-1", children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "ct-ds m-0 p-0 list-none flex flex-col gap-2.5 text-15 max-759:gap-0 max-759:text-14", children })
  ] });
  var Muc = ({ href, ngoai, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href, ...ngoai ? { target: "_blank", rel: "noopener" } : {}, children }) });
  var boKy = (t9, an) => an.reduce((x, k) => x.replace(new RegExp(`(^|\\. )${k} là [^.]*\\. ?`, "g"), "$1").replace(new RegExp(`, ${k}\\b|\\b${k}, `, "g"), ""), t9);
  var gon = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  var DiaChi = ({ t: t9 }) => t9.split(/(?<=[@/])/).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
    i ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("wbr", {}) : null,
    x
  ] }, i));
  function ChanTrang() {
    const [, ve] = (0, import_react.useReducer)((n) => n + 1, 0), o = (0, import_react.useRef)(null);
    (0, import_react.useEffect)(() => {
      if (daXin || !("IntersectionObserver" in window)) return;
      const io = new IntersectionObserver(
        (es) => {
          if (!es.some((e2) => e2.isIntersecting)) return;
          io.disconnect();
          if (daXin) return;
          daXin = true;
          fetch(goc() + "/assets/data/chan-trang.json").then((r) => r.ok ? r.json() : null).then((d) => {
            if (!d || !Array.isArray(d.policies) || !Array.isArray(d.exams)) return;
            tuWeb = d;
            ve();
          }).catch(() => {
          });
        },
        { rootMargin: "300px" }
      );
      io.observe(o.current);
      return () => io.disconnect();
    }, []);
    const D = { ...A.CHAN_TRANG, ...tuWeb }, C = A.contact(), w = goc() + "/", so2 = (s) => s.replace(/\D/g, ""), KY = A.examList(), an = Object.keys(A.EXAMS).filter((k) => !KY.includes(k));
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "footer",
      {
        ref: o,
        className: "ct-foot",
        onClick: (e2) => {
          const a = e2.target.closest('a[href^="#/"]');
          if (a && a.getAttribute("href") === A.loc.hash) scrollTo({ top: 0, behavior: "smooth" });
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "ct-in", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-[minmax(0,1.1fr)_minmax(0,.95fr)_minmax(0,1.2fr)_minmax(0,.9fr)] gap-8 max-1023:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] max-759:grid-cols-[repeat(2,minmax(0,1fr))] max-759:gap-x-3.5 max-759:gap-y-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-1023:col-span-full", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: "assets/logo-white.png", width: "320", height: "164", alt: "The Tutors", loading: "lazy", className: "block h-14 w-auto mb-3" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "m-0", children: boKy(D.about, an) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Cot, { ten: D.colCourses, children: [
              D.exams.filter((x) => KY.includes(x.ex)).map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: `${w}${x.slug}/`, ngoai: true, children: x.name }, x.ex)),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: "#/hoc-thu", children: A.uiTx("gNavTry") }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: A.url.courses(), children: A.uiTx("gNavFee") }),
              A.nguoiKy("mentor").length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: "#/hoc-cung-mentor", children: A.uiTx("gNavMen") }) : null,
              A.nguoiKy("gv").length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: "#/giao-vien-1-1", children: A.uiTx("gNavGv") }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Cot, { ten: D.colContact, children: [
              C.zalo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: "https://zalo.me/" + so2(C.zalo), ngoai: true, children: "Zalo " + C.zalo }) : null,
              C.hotline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: "tel:" + so2(C.hotline), children: "Hotline " + C.hotline }) : null,
              C.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: "mailto:" + C.email, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiaChi, { t: C.email }) }) : null,
              C.hours ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: A.uiTx("ftHours", { gio: C.hours }) }) : null,
              [C.website, C.facebook2, C.facebook].filter((u) => !!u).map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: u, ngoai: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiaChi, { t: gon(u) }) }, u))
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cot, { ten: D.colPolicy, cls: "ct-cs max-759:col-span-full", children: D.policies.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Muc, { href: `${w}${x.slug}/`, ngoai: true, children: x.name }, x.slug)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-7 max-759:mt-4 pt-5 flex flex-col gap-1.5 text-13 [border-top:1px_solid_rgba(255,255,255,.14)] [&_p]:m-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: `© ${(/* @__PURE__ */ new Date()).getFullYear()} ${C.company || "The Tutors"}. ${D.biz}` }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: boKy(D.legal, an) }),
            A.doLuong && A.doLuong.co() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "[border:0] [background:none] p-0 [font:inherit] text-inherit underline cursor-pointer", "data-ck-mo": "", children: A.uiTx("ckOpen") }) }) : null
          ] })
        ] })
      }
    );
  }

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
    LocDoKho: () => LocDoKho,
    LogoDich: () => LogoDich,
    LoiBe: () => LoiBe,
    MoDau: () => MoDau,
    NghiaThe: () => NghiaThe,
    TenBe: () => TenBe,
    TenTrangKhach: () => TenTrangKhach,
    TocDoDoc: () => TocDoDoc,
    kieu: () => kieu2,
    linkKhoa: () => linkKhoa,
    mauMuc: () => mauMuc
  });
  var import_react4 = __toESM(require_react());

  // man/nen/html.tsx
  var html_exports = {};
  __export(html_exports, {
    Html: () => Html
  });
  var import_react2 = __toESM(require_react());
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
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
  var anhHong = (e2) => {
    const i = e2.currentTarget;
    i.style.display = "none";
    if (i.parentElement) i.parentElement.classList.remove("has-img");
  };
  var doi = (n, i) => {
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return null;
    const e2 = n, p = { key: i };
    for (const a of e2.attributes) {
      if (a.name === "style") p.style = kieu(a.value);
      else if (a.name === "onerror") p.onError = anhHong;
      else
        p[TEN[a.name] || (/^(aria|data)-/.test(a.name) ? a.name : a.name.replace(/-(\w)/g, (_, c) => c.toUpperCase()))] = CO.test(a.name) ? true : a.value;
    }
    if (e2.nodeName === "INPUT") {
      for (const [k, d] of [
        ["value", "defaultValue"],
        ["checked", "defaultChecked"]
      ])
        if (k in p && !(k === "value" && /^(checkbox|radio|button)$/.test(String(p.type)))) {
          p[d] = p[k];
          delete p[k];
        }
    }
    if (e2.nodeName === "TEXTAREA") {
      p.defaultValue = e2.textContent || "";
      p.key = i + ":" + p.defaultValue;
      return (0, import_react2.createElement)("textarea", p);
    }
    const con2 = [...e2.childNodes].map(doi);
    return (0, import_react2.createElement)(
      e2.namespaceURI === "http://www.w3.org/2000/svg" ? e2.nodeName : e2.nodeName.toLowerCase(),
      p,
      ...con2.length === 1 && typeof con2[0] === "string" ? con2 : con2.length ? [con2] : []
    );
  };
  var NHO = /* @__PURE__ */ new Map();
  var doc = (h) => {
    let r = NHO.get(h);
    if (r) return r;
    const t9 = document.createElement("template");
    t9.innerHTML = h;
    r = [...t9.content.childNodes].map(doi);
    if (NHO.size > 300) NHO.clear();
    NHO.set(h, r);
    return r;
  };
  var Html = (0, import_react2.memo)(function Html2({ h }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children: h ? doc(h) : null });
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
    useLuoi: () => useLuoi,
    useNghe: () => useNghe,
    veLai: () => veLai
  });
  var import_react3 = __toESM(require_react());
  var import_client = __toESM(require_client());
  var import_react_dom = __toESM(require_react_dom());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var vung = () => document.getElementById("full") || document.getElementById("view");
  var chan = null;
  function dangKy(ten, mo) {
    A.views[ten] = (...x) => {
      const m = mo(...x);
      if (!m) return A.views.notFound();
      if (typeof m === "function") return m();
      let goc3 = null, lan2 = 0;
      const ve = () => {
        const g = goc3;
        if (g)
          (0, import_react_dom.flushSync)(
            () => g.render(
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tuoi, { lan: ++lan2, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ChanLoi, { children: m.than }) })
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
          goc3 = (0, import_client.createRoot)(o || vung());
          ve();
          window.addEventListener("buddy:change", ve);
        },
        unmount() {
          window.removeEventListener("buddy:change", ve);
          if (goc3) goc3.unmount();
          goc3 = null;
          chan = null;
        }
      };
      return man;
    };
  }
  var LanVe = (0, import_react3.createContext)(0);
  function Tuoi({ lan: lan2, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LanVe.Provider, { value: lan2, children });
  }
  var ChanLoi = class extends import_react3.Component {
    constructor() {
      super(...arguments);
      __publicField(this, "state", { hong: false });
    }
    static getDerivedStateFromError() {
      return { hong: true };
    }
    componentDidCatch(e2) {
      chan = null;
      setTimeout(() => {
        throw e2;
      }, 0);
    }
    /* ném lại để bộ kiểm và chỗ thu lỗi của trang thấy */
    render() {
      return this.state.hong ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "card pad empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "muted", children: A.uiTx("manLoi") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "btn b-r", onClick: () => A.reroute(), children: A.uiTx("lessonLoadRetry") })
      ] }) : this.props.children;
    }
  };
  function useDuLieu() {
    (0, import_react3.useContext)(LanVe);
    return (0, import_react3.useReducer)((n) => n + 1, 0)[1];
  }
  function useChan(cau) {
    (0, import_react3.useLayoutEffect)(() => {
      chan = cau;
      return () => {
        chan = null;
      };
    }, [cau]);
  }
  function useNghe(loai, fn) {
    const nay = (0, import_react3.useRef)(fn);
    (0, import_react3.useLayoutEffect)(() => {
      nay.current = fn;
    });
    (0, import_react3.useLayoutEffect)(() => {
      const v = vung(), nghe = (e2) => nay.current(e2);
      v.addEventListener(loai, nghe);
      return () => v.removeEventListener(loai, nghe);
    }, [loai]);
  }
  function useGiuCho() {
    return (0, import_react3.useCallback)((nut, doi2) => A.giuCho(nut, () => (0, import_react_dom.flushSync)(doi2)), []);
  }
  function useLuoi() {
    const ref = (0, import_react3.useRef)(null), [cot, datCot] = (0, import_react3.useState)(4);
    const dem = () => {
      if (ref.current) datCot(getComputedStyle(ref.current).gridTemplateColumns.split(" ").length);
    };
    (0, import_react3.useLayoutEffect)(dem);
    (0, import_react3.useLayoutEffect)(() => {
      addEventListener("resize", dem);
      return () => removeEventListener("resize", dem);
    }, []);
    return { ref, per: cot * Math.ceil(A.pagerLuoi() / cot) };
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
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var Icon = ({ ve, s }) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Html, { h: A.icon[ve](s) });
  function Be({ mood, s }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Html, { h: A.cam(mood, s) });
  }
  var kieu2 = (o) => o;
  function NghiaThe({ m }) {
    const i = m.indexOf(" · ");
    return i < 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: m }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      m.slice(0, i),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "ng-dich", children: m.slice(i + 3) })
    ] });
  }
  var mauMuc = (icon) => {
    const m = A.mauMuc(icon);
    return m ? kieu2({ "--mi": m }) : void 0;
  };
  function DauTrang({
    dau,
    tren,
    ten,
    phu,
    ben,
    cls,
    tour
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "card ph" + (cls ? " " + cls : ""), "data-tour-at": tour, children: [
      dau,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ph-tx", children: [
        tren ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "eyebrow", children: tren }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "ph-t", children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "ph-sub", children: phu }) : null
      ] }),
      ben ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ph-aside", children: ben }) : null
    ] });
  }
  function TenTrangKhach({ ten, ve = [A.url.more(), "Học thử"] }) {
    var _a;
    if (!((_a = A.auth) == null ? void 0 : _a.guest)) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ten-khach flex items-center gap-3 max-759:hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "ib", href: ve[0], "aria-label": "Quay lại " + ve[1], children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "back" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { className: "text-22 leading-[1.3]", children: ten })
    ] });
  }
  function MoDau({
    mood = "happy",
    tren,
    ten,
    phu,
    giua: giua2,
    nut,
    hinh: hinh2,
    noi,
    rong,
    cls,
    tour,
    tourBe,
    khongBe
  }) {
    const trong = khongBe && !hinh2 && !noi;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "hz" + (cls ? " " + cls : "") + (trong ? " hz-kb" : ""), "data-tour-at": tour, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "hz-tx pr-0 pl-9 py-8 flex flex-col justify-center items-start gap-3 min-w-0 max-640:px-4.5 max-640:py-5 max-640:gap-2.5", children: [
        tren ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "hz-k flex flex-wrap items-center gap-y-2 gap-x-2.5 font-bold text-15 text-acI max-640:pr-22 max-640:text-14", children: typeof tren === "string" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: tren }) : tren }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "hz-t [&_small]:[font-size:.62em] [&_small]:font-bold [&_small]:text-ink2", children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "hz-s m-0 text-16 text-ink2 max-w-[100ch]", children: phu }) : null,
        giua2,
        nut ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "hz-a flex flex-wrap items-center gap-3 mt-1.5 max-640:w-full max-640:gap-2", children: nut }) : null
      ] }),
      trong ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "hz-be", "data-tour-at": tourBe, children: [
        noi ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "hz-say relative self-center max-w-52.5 -mr-2.5 ml-0 mt-0 mb-15 px-4 py-3 rounded-18 [border-bottom-right-radius:4px] bg-card text-15 leading-[1.45] max-1100:hidden", children: noi }) : null,
        hinh2 || /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood, s: 180 })
      ] }),
      rong
    ] });
  }
  var TenBe = () => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { "data-bname": "", style: kieu2({ "--bc": A.buddyInfo().color }), children: A.bName() });
  var CauBe = ({ kieu: k, hat = 0, n }) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "data-line": k, "data-seed": hat, "data-n": n, children: A.lineText(k, hat, n) });
  function LoiBe({ kieu: k, hat = 0 }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TenBe, {}),
      ": ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CauBe, { kieu: k, hat })
    ] });
  }
  function KetQuaCau({ dung, hat, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: `fb ${dung ? "ok" : "no"} fbs`, role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "fbs-res", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: dung ? "check" : "x", s: 18 }),
        " ",
        children
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "fbs-say flex gap-2.5 items-center [&_p]:m-0 [&_p]:leading-[1.45] [&_p]:font-medium", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood: dung ? "ok" : "sad", s: 32 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LoiBe, { kieu: dung ? "ok" : "tease", hat }) })
      ] })
    ] });
  }
  function TocDoDoc({ cls }) {
    return A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Html, { h: A.tts.speedBtn(cls) }) : null;
  }
  function LocDoKho({ ds, muc, dang, doi: doi2 }) {
    const dem = { all: ds.length };
    ds.forEach((x) => {
      const k = A.diff(muc(x)).key;
      dem[k] = (dem[k] || 0) + 1;
    });
    const L4 = [["all", "Tất cả"]].concat(A.DIFFS.filter((d) => dem[d[0]]));
    return L4.length > 2 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "filters m-0", role: "group", "aria-label": "Độ khó", children: L4.map(([k, t9]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { "data-diff": k, "aria-pressed": dang === k, onClick: (e2) => doi2(k, e2.currentTarget), children: [
      t9 + " ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: dem[k] })
    ] }, k)) }) : null;
  }
  function AnhKho({ u, w, cls, alt = "" }) {
    if (!u) return null;
    if (!/[/.]/.test(u)) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "anh-chu" + (cls ? " " + cls : ""), children: u });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "img",
      {
        className: cls,
        src: A.anhNho(u, w),
        alt,
        loading: "lazy",
        decoding: "async",
        onError: (e2) => {
          const o = e2.currentTarget;
          if (o.src !== u && !o.dataset.goc) {
            o.dataset.goc = "1";
            o.src = u;
          } else o.style.visibility = "hidden";
        }
      },
      u
    );
  }
  var linkKhoa = () => A.url.goal ? A.url.goal(A.startExam()) : A.url.courses();
  var IcMua = ({ s, hoi = true }) => A.muaOn() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "cart", s }) : hoi ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "chat", s }) : null;
  function CuoiBai({ dung, moc, ten, giua: giua2, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "card pad flex flex-col items-center gap-3 text-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood: moc[0], s: 96 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "bd-tease italic text-14 opacity-85 mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LoiBe, { kieu: moc[1], hat: dung }) }),
      giua2,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "chips", children })
    ] });
  }
  function CongTacDoc({ xong: xong2 }) {
    const [, ve] = (0, import_react4.useReducer)((n) => n + 1, 0);
    if (!A.docChon.chung()) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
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
          if (xong2) xong2();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "sw-l", children: chu("docChonL", "Đọc khi chọn") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "sw", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", {}) })
        ]
      }
    );
  }
  function LogoDich({ s, nen }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: "assets/favicon.png", width: s, height: s, alt: "", className: "block flex-none" + (nen ? " rounded-full bg-white p-px" : "") });
  }

  // man/nen/Khung.tsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var TEN_LOGO = "The Tutors – You deserve better";
  var Logo = () => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "brand", href: "#/", "aria-label": TEN_LOGO + ", về trang chủ", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "brand-logo flex items-center justify-center w-full rounded-14 bg-transparent [box-shadow:none] px-1.5 py-1 [&_img]:block [&_img]:w-full [&_img]:max-w-45 [&_img]:h-auto", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { className: "lg-light", src: A.LOGO, alt: TEN_LOGO, width: "160", height: "82" }) }) });
  var SoBai = ({ n }) => n ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { className: "nav-n", title: A.uiTx("hwBadge", { n }), children: n }) : null;
  function Nhanh({ x }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "nav-cay", "data-nhanh": x.ma, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          type: "button",
          className: "nav-a nav-cha" + (x.trong ? " trong" : ""),
          "data-navkho": x.ma,
          "data-tour-at": x.tour,
          "aria-expanded": x.mo,
          "aria-controls": x.mo ? "nav-con-" + x.ma : void 0,
          "aria-current": x.on ? "true" : "false",
          style: mauMuc(x.icon),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: x.icon, s: 20 }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: x.ten }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SoBai, { n: x.so }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { className: "chev", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "down", s: 16 }) })
          ]
        }
      ),
      x.mo ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "nav-con", id: "nav-con-" + x.ma, role: "group", "aria-label": x.ten, children: x.con.map((c) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "nav-a nav-kho", href: c.href, "aria-label": c.ngan, "aria-current": c.on ? "page" : "false", style: c.mau ? { "--mi": c.mau } : void 0, children: [
        c.icon ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: c.icon, s: 17 }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: c.ten })
      ] }, c.href)) }) : null
    ] });
  }
  function Menu({ L: L4, lop }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_jsx_runtime5.Fragment, { children: L4.map(
      (x) => x.con ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Nhanh, { x }, x.ten) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: lop + (x.lop ? " " + x.lop : ""), href: x.href, "data-tour-at": x.tour, "aria-label": x.ten, "aria-current": x.on ? "page" : "false", style: mauMuc(x.icon), children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: x.icon, s: lop === "nav-a" ? 20 : 22 }),
        lop === "g-tn" && x.ngan !== x.ten ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "g-dai", children: x.ten }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "g-ngan", children: x.ngan })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: lop === "nav-a" ? x.ten : x.ngan }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SoBai, { n: x.so })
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
    const di2 = (chu2) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "sc-go", children: [
      chu2 + " ",
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "next", s: 16 })
    ] });
    if (!H.c)
      return H.none && !(khach3 && dau) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "side-course mt-auto border border-line rounded-14 p-3.5 flex flex-col gap-2 no-underline text-ink bg-card hover:border-line2 max-1023:hidden [&_small]:text-12 [&_small]:text-mute [&_b]:text-15", href: H.href, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: chu("sideDoneS", "Đã học thử xong") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: chu("sideDoneB", "Chọn khóa để học tiếp") }),
        di2(H.btn || "")
      ] }) : null;
    if (khach3 && (!A.examList().includes(A.guestExam()) || dau)) return null;
    const s = H.s;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "side-course mt-auto border border-line rounded-14 p-3.5 flex flex-col gap-2 no-underline text-ink bg-card hover:border-line2 max-1023:hidden [&_small]:text-12 [&_small]:text-mute [&_b]:text-15", href: H.href, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: H.small }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: A.courseName(H.c) + (s ? ` · Bài ${s.no}` : "") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sc-t", children: s ? `${chu("sideTopic", "Chủ đề")}: ${s.title}` : H.side || "" }),
      s ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: H.pct + "%" } }) }) : null,
      di2(s ? H.started ? "Học tiếp" : "Bắt đầu" : H.btn)
    ] });
  }
  function ThanhHocThu() {
    const [, ve] = (0, import_react5.useState)(0);
    (0, import_react5.useEffect)(() => {
      const f = () => ve((n) => n + 1);
      window.addEventListener("thu-tour", f);
      return () => window.removeEventListener("thu-tour", f);
    }, []);
    const t9 = A.thuTour ? A.thuTour.tt() : "";
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        className: "try-bar flex items-center gap-2.5 bg-[color-mix(in_srgb,var(--bac,#D0182F)_10%,var(--card))] px-[clamp(12px,2vw,24px)] py-1.5 text-14 max-759:flex-wrap max-759:gap-1.5 max-759:px-3",
        role: "region",
        "aria-label": chu("tryBarT", "Bản học thử"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "m-0 mr-auto min-w-0 leading-[1.35] max-759:grow max-759:basis-[60%]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { className: "whitespace-nowrap", children: chu("tryBarT", "Bản học thử") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-ink2 max-899:hidden", children: " · " + chu("tryBarS", "Dữ liệu của một học viên mẫu, bài bạn làm ở đây không được lưu.") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn btn-sm b-o flex-none whitespace-nowrap max-759:order-3 max-759:basis-[calc(50%-3px)] max-759:shrink max-759:grow max-759:px-1", "data-thuchon": "", children: chu("tryThem", "Phần mua thêm") }),
          t9 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn btn-sm flex-none whitespace-nowrap max-759:order-3 max-759:basis-[calc(50%-3px)] max-759:shrink max-759:grow max-759:px-1 " + (t9 === "do" ? "b-r" : "b-o"), "data-thutour": "", children: t9 === "do" ? chu("tryTourTiep", "Xem tiếp hướng dẫn") : chu("tryTourLai", "Xem hướng dẫn") }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn btn-sm b-o flex-none whitespace-nowrap max-759:hidden", "data-login": "save", "data-login-tab": "signup", children: chu("trySignup", "Tạo tài khoản") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "btn btn-sm b-link flex-none whitespace-nowrap max-759:px-1.5", "data-tryend": "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "x", s: 14 }),
            " " + chu("tryExit", "Thoát")
          ] })
        ]
      }
    );
  }
  function NutGio() {
    if (!A.muaOn()) return null;
    const n = A.cart.count();
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "chip-stat chip-cart relative no-underline text-ink", "data-tour-at": "cart", href: A.url.cart(), title: "Giỏ hàng", "aria-label": "Giỏ hàng" + (n ? `, ${n} khóa` : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "cart", s: 18 }),
      n ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { className: "not-italic absolute -top-1 -right-1 min-w-5 h-5 px-1.25 py-0 rounded-full bg-red text-white text-12 font-bold grid place-items-center border-2 border-card", children: n }) : null
    ] });
  }
  var NutQuanTri = () => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Html, { h: A.adminToggle ? A.adminToggle() : "" });
  function NutFanpage() {
    const link = [A.CONTACT.facebook2, A.CONTACT.facebook].find((u) => /^https?:\/\//.test(u || "")), ten = chu("followFb", "Theo dõi fanpage");
    return link ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "chip-stat chip-btn chip-fb no-underline", href: link, target: "_blank", rel: "noopener", title: ten, "aria-label": ten, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "fb", s: 20 }) }) : null;
  }
  function CumNut() {
    var _a, _b;
    const chung = /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NutGio, {}),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Html, { h: A.coChuBtn() }),
      A.tourBtn ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Html, { h: A.tourBtn() }) : null,
      ((_a = A.auth) == null ? void 0 : _a.guest) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NutFanpage, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NutQuanTri, {})
    ] });
    return ((_b = A.auth) == null ? void 0 : _b.guest) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      chung,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "chip-stat chip-btn chip-login cursor-pointer [&_span]:whitespace-nowrap", "data-login": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "user", s: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: chu("loginTitle", "Đăng nhập") })
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "button",
        {
          type: "button",
          className: "chip-stat chip-btn chip-streak text-red",
          "data-streak": "",
          "data-tour-at": "stats",
          title: "Xem lịch chuỗi ngày học",
          "aria-haspopup": "dialog",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "flame" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "vh", children: "Chuỗi ngày học, xem lịch" }),
            A.store.streak()
          ]
        }
      ),
      chung,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "chip-stat", href: A.url.profile(), "data-tour-at": "profile", style: { textDecoration: "none", color: "var(--ink)" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "user", s: 18 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "vh", children: "Hồ sơ" })
      ] })
    ] });
  }
  function ThanhTren({ v, L: L4, gon: gon4 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("header", { className: "topbar [&_h1]:text-20 max-759:[&_h1]:hidden" + (v.crumb ? " has-crumb" : "") + (L4 ? " g-top" : "") + (gon4 ? " b-top" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Logo, {}),
      L4 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("nav", { className: "g-tnav flex gap-1 mr-auto ml-[clamp(8px,2vw,28px)] max-759:hidden", "aria-label": "Điều hướng khách", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Menu, { L: L4, lop: "g-tn" }) }) : null,
      v.crumb ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "crumb flex items-center gap-3 min-w-0 [&_h1]:whitespace-nowrap [&_h1]:overflow-hidden [&_h1]:text-ellipsis", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "ib", href: v.crumb[0], "aria-label": "Quay lại " + v.crumb[1], children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "back" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("nav", { "aria-label": "Đường dẫn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { href: v.crumb[0], children: v.crumb[1] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { "aria-hidden": "true", children: "›" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { children: v.title })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { children: v.title }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "stats", children: gon4 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NutQuanTri, {}) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CumNut, {}) })
    ] });
  }
  function Khung({ v, hash, lan: lan2 }) {
    var _a, _b;
    const M = A.menuCua(hash), khach3 = !!((_a = A.auth) == null ? void 0 : _a.guest), gon4 = !!v.bare;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "shell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("aside", { className: "side", "aria-label": "Điều hướng chính", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Logo, {}),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("nav", { className: "stack", "data-tour-at": "nav", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Menu, { L: M.trai, lop: "nav-a" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TheHoc, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "page", children: [
        ((_b = A.auth) == null ? void 0 : _b.trial) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ThanhHocThu, {}) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ThanhTren, { v, L: khach3 && !gon4 ? M.duoi : null, gon: gon4 }),
        v.cho ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("main", { className: "content", id: "view", dangerouslySetInnerHTML: { __html: v.html() } }, lan2) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("main", { className: "content", id: "view", "data-re": "" }, lan2),
        khach3 && !v.cho ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ChanTrang, {}) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("nav", { className: "tabbar hidden max-759:flex max-759:fixed max-759:left-0 max-759:right-0 max-759:bottom-0 max-759:z-10 max-759:bg-card max-759:[border-top:1px_solid_var(--line)] max-759:px-1.5 max-759:pt-1.5 max-759:pb-[calc(6px_+_env(safe-area-inset-bottom))] [&_a]:relative max-759:[&_a]:min-w-0 max-759:[&_a]:leading-[1.2] max-759:[&_a]:text-center max-759:[&_a]:text-[10.5px]", "data-tour-at": "nav", "aria-label": "Điều hướng chính", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Menu, { L: M.duoi, lop: "tab" }),
        khach3 ? null : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: "tab", "data-hub": "more", "data-tour-at": "more", "aria-haspopup": "dialog", "aria-current": M.them ? "page" : "false", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "more", s: 22 }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: A.uiTx("hbMore") })
        ] })
      ] })
    ] });
  }
  var goc2 = null;
  var lan = 0;
  A.khung = (o, v, hash, moi) => {
    if (!goc2) {
      o.textContent = "";
      goc2 = (0, import_client2.createRoot)(o);
    }
    if (moi) lan++;
    const g = goc2;
    (0, import_react_dom2.flushSync)(() => {
      var _a;
      return g.render(v.full ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        ((_a = A.auth) == null ? void 0 : _a.trial) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ThanhHocThu, {}) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { id: "full", "data-re": "" }, lan)
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Khung, { v, hash, lan }));
    });
    const s = moi ? o.querySelector(".side") : null, d = s && s.scrollHeight > s.clientHeight + 1 ? [...s.querySelectorAll("[aria-current=page],[aria-current=true]")].find((x) => x.offsetHeight) : null;
    if (s && d) {
      const r = s.getBoundingClientRect(), m = d.getBoundingClientRect(), z = r.height / s.clientHeight || 1;
      if (m.bottom > r.bottom - 16 * z) s.scrollTop += (m.bottom - r.bottom) / z + 16;
      else if (m.top < r.top + 16 * z) s.scrollTop -= (r.top - m.top) / z + 16;
    }
  };

  // man/nen/TheChan.tsx
  var TheChan_exports = {};
  __export(TheChan_exports, {
    TheDangNhap: () => TheDangNhap
  });
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  function TheDangNhap({ ly }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "card pad empty lg-wall flex flex-col items-center text-center gap-2.5 max-w-[560px] mx-auto my-6 [&_h2]:m-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "hi", s: 96 }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("h2", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "lock", s: 20 }),
        " " + chu("guestWallTitle", "Đăng nhập để dùng phần này")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", children: chu("loginWhy_" + ly, "") || chu("guestWallText", "Phần này cần tài khoản để lưu tiến độ của bạn. Bạn tạo tài khoản miễn phí, phần đã học thử vẫn được giữ lại.") }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "btn b-r", "data-login": ly, "data-login-tab": "signup", children: chu("signupBtn", "Tạo tài khoản") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "btn b-o", "data-login": ly, children: chu("loginBtn", "Đăng nhập") })
      ] })
    ] });
  }
  dangKy("loginWall", (ten, ly) => ({ title: ten, than: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(TheDangNhap, { ly }) }));
  function DeKhoa({ ky, dang, ve }) {
    const t9 = (k, d) => chu(k, d).replace(/\{ky\}/g, ky), het = A.examExp(ky), thu = A.tryCount(ky);
    if (A.deTam(ky))
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "card empty les-lock", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "think", s: 88 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { children: A.uiTx("deTamT", { ky }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", children: A.uiTx("deTamS", { ky }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn b-o", href: ve, children: t9("testLockBack", "Về danh sách đề") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "card empty les-lock", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "think", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { children: A.auth.trial ? t9("tryDeT", "Đề này chưa mở trong bản học thử") : het ? t9("testLockExpT", "Khóa {ky} của bạn đã hết hạn") : dang ? t9("testLockQ", "Dạng câu này nằm trong các đề của khóa {ky}") : t9("testLockT", "Đề này mở khi bạn có khóa {ky} còn hạn") }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "muted", children: A.auth.trial ? t9("tryDeX", "Bạn chọn đề không có ổ khóa nhé.") : het ? t9("testLockExpX", "Bài đã làm vẫn được giữ. Bạn gia hạn khóa để làm tiếp nhé.") : thu.p || thu.m ? t9("testLockX", "Bạn đang dùng thử vài đề {ky}. Các đề còn lại nằm trong khóa học.") : t9("testNoTry", "Khi có khóa {ky} còn hạn, bạn làm được các đề {ky}.") }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { type: "button", className: "btn b-r", "data-testbuy": ky, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(IcMua, { s: 18, hoi: false }),
          " " + (het ? t9("testLockExpB", "Gia hạn khóa") : t9("testLockB", "Xem khóa {ky}"))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn b-o", href: ve, children: t9("testLockBack", "Về danh sách đề") })
      ] })
    ] });
  }
  dangKy("testWall", (ten, loai, id, dang) => {
    const ky = A.testExam(loai, id), ve = loai === "m" ? A.url.khoThi(ky) : A.url.kho(ky);
    return { title: ten, crumb: [ve, ten], than: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(DeKhoa, { ky, dang: !!dang, ve }) };
  });

  // man/lo-trinh/LoTrinh.tsx
  var import_react8 = __toESM(require_react());

  // man/nen/DongKyThi.tsx
  var DongKyThi_exports = {};
  __export(DongKyThi_exports, {
    DongKyThi: () => DongKyThi
  });
  var import_react6 = __toESM(require_react());
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  function DongKyThi({ id, attr, nhanNgay, nhanDich, nhap = {}, tuNay, phu }) {
    const L4 = A.examRows(), nhieu = L4.length > 1, ten = nhieu || A.studyExams().length > 1, nay = A.today();
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: L4.map((r) => {
      var _a;
      const duoi = r.dang ? "" : "-" + r.ex.toLowerCase(), kNgay = `examDate:${r.ex}`, kDich = `target:${r.ex}`, ngay = (_a = nhap[kNgay]) != null ? _a : tuNay && r.ngay <= nay ? "" : r.ngay;
      const o = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "field min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { htmlFor: `${id}-date${duoi}`, children: ten ? `Ngày thi ${r.ex}` : nhanNgay }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", { id: `${id}-date${duoi}`, type: "date", ...{ [attr]: kNgay }, min: tuNay ? nay : void 0, defaultValue: ngay }, tuNay ? r.ngay : void 0),
          nhap.goi && nhap[kNgay] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "muted", children: A.uiTx("plFromAsk") }) : null,
          r.dang ? phu : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "field min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("label", { htmlFor: `${id}-target${duoi}`, children: ten ? `Mục tiêu ${r.ex}` : nhanDich }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("select", { id: `${id}-target${duoi}`, ...{ [attr]: kDich }, defaultValue: nhap[kDich] || r.goal, children: [
            r.goal || nhap[kDich] ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: A.uiTx("goalNone") }),
            r.opts.map((x) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { children: x }, x))
          ] }, r.goal)
        ] })
      ] });
      return nhieu ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { "data-ky": r.ex, className: "col-span-full grid gap-4 max-640:grid-cols-2 max-480:grid-cols-[minmax(0,4fr)_minmax(0,3fr)] max-480:gap-2.5 max-480:[&_input]:px-2.5 " + (tuNay ? "grid-cols-2" : "grid-cols-[repeat(auto-fill,minmax(240px,1fr))]"), children: o }, r.ex) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react6.Fragment, { children: o }, r.ex);
    }) });
  }

  // man/lo-trinh/DuongNgay.tsx
  var import_react7 = __toESM(require_react());
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var L = A.loTrinh;
  var t = A.uiTx;
  var e = A.esc;
  var MAU = ["var(--ac)", "var(--blu)", "#0F766E"];
  var MAU_KHAC = { de: "var(--pur)", on: "var(--pur)", thi: "var(--orgI)" };
  var khung = (n, o, nay) => `<small>${e(t("ndNgay", { n }) + " · " + L.ngan(o.d))}${nay ? `<span class="rd-tt">${e(t("ndNay"))}</span>` : ""}</small>` + (o.L.length ? `<ul class="nd-v">${o.L.map((v) => `<li class="${L.xong(v) && nay ? "ok" : ""}">${e(v.title)}</li>`).join("")}</ul>` : `<b>${e(t(o.phut ? "ndNhanh" : "ndTrong"))}</b>`) + (o.phut ? `<p>${A.icon.clock(13)} ${e(L.gio(o.phut))}</p>` : "") + (nay && o.L.some((v) => !L.xong(v)) ? `<p class="nd-bam">${e(t("ndBam"))}</p>` : "");
  function Duong({ ds, W, mau, ten }) {
    const cach = W < 12 ? 4 : 3, hien = (i) => {
      const x = ds[i];
      if (!x.nhan) return false;
      return !ds.some((y, j) => {
        if (j === i || !y.nhan || Math.floor(j / W) !== Math.floor(i / W) || (y.uu || 0) <= (x.uu || 0)) return false;
        return Math.abs(i - j) < (x.uu === 1 || y.uu === 1 ? cach : W < 12 ? 2 : 1);
      });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ol", { className: "nd [list-style:none] m-0 p-0", style: kieu2({ "--w": W, "--nd": mau }), "aria-label": ten, children: ds.map((x, i) => {
      const h = Math.floor(i / W), k = i % W, nguoc = h % 2 === 1, cot = nguoc ? W - 1 - k : k, le = x.uu !== 1 ? "" : cot < 2 ? " trai" : cot > W - 3 ? " phai" : "";
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "li",
        {
          className: "nd-o" + (x.to ? " to" : "") + (x.cls ? " " + x.cls : ""),
          style: { gridRow: h + 1, gridColumn: cot + 1 },
          "data-d": i === ds.length - 1 ? void 0 : k === W - 1 ? nguoc ? "cl" : "cr" : nguoc ? "l" : "r",
          children: [
            x.o,
            hien(i) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "nd-nh" + le, children: x.uu ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: x.nhan }) : x.nhan }) : null
          ]
        },
        i
      );
    }) });
  }
  function DuongNgay({ q }) {
    const goc3 = (0, import_react7.useRef)(null), [rong, datRong] = (0, import_react7.useState)(0), [mo, datMo] = (0, import_react7.useState)({}), { qua, khuc } = q.duong;
    (0, import_react7.useLayoutEffect)(() => {
      const el = goc3.current;
      if (!el) return;
      const do_ = () => datRong(el.clientWidth);
      do_();
      const r = new ResizeObserver(do_);
      r.observe(el);
      return () => r.disconnect();
    }, []);
    const con2 = khuc.reduce((s, k) => s + k.ngay.length, 0);
    if (!con2) return null;
    const hep = rong < 600, W = hep ? Math.max(6, Math.floor((rong - 28) / 37)) : rong >= 1150 ? 25 : rong >= 900 ? 20 : rong >= 700 ? 15 : 12, homNay = L.dayDu(L.parse(A.today())), chang2 = khuc.filter((k) => k.chang).map((k) => k.ma), ngayThang = (d) => L.dayDu(d).slice(0, 5);
    let dau = true;
    const nut = (n, o, co, ten) => {
      const nay = L.dayDu(o.d) === homNay, viec = o.L.find((v) => !L.xong(v)), het = nay && o.L.length > 0 && !viec, to = nay || co || n % 5 === 0, chung = {
        "data-rdh": khung(n, o, nay),
        tabIndex: dau ? 0 : -1,
        "aria-label": `${t("ndNgay", { n })} · ${L.ngan(o.d)}${nay ? " · " + t("ndNay") : ""}`,
        "aria-current": nay ? "step" : void 0
      }, ruot = het ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "check", s: 16 }) : co ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "flag", s: 16 }) : n;
      dau = false;
      return {
        to,
        cls: (nay ? "nay" : "") + (het ? " xong" : "") + (co ? " co" : ""),
        o: nay && viec ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: viec.href, "data-rdb": t("ndHoc"), ...chung, children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", ...chung, children: ruot }),
        nhan: nay ? t("ndNay") : co ? ten : to ? ngayThang(o.d) : null,
        uu: nay ? 2 : co ? 1 : 0
      };
    };
    const cu = qua.slice(-W), n0 = qua.length - cu.length;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "card pad stack nd-the", id: "lo-trinh-day-du", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "text-20", children: t("ndT") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "muted mt-1", children: [
          t("ndS", { n: con2 }) + " ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "hidden can-hover:inline", children: t("ndRe") }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "can-hover:hidden", children: t("ndCham") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { ref: goc3, className: "flex flex-col gap-5", children: [
        rong && cu.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { className: "nd-t text-grnI", children: [
            t("ndQua"),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: n0 ? t("ndQuaCuoi", { n: qua.length, m: cu.length }) : t("ndQuaN", { n: qua.length }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            Duong,
            {
              W,
              mau: "var(--grn)",
              ten: t("ndQua"),
              ds: cu.map((d, i) => {
                const n = n0 + i + 1, to = n % 5 === 0;
                return {
                  to,
                  cls: "xong",
                  nhan: to ? ngayThang(d) : null,
                  o: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                    "button",
                    {
                      type: "button",
                      tabIndex: i ? -1 : 0,
                      "aria-label": `${t("ndNgay", { n })} · ${L.ngan(d)} · ${t("ndDaHoc")}`,
                      "data-rdh": `<small>${e(t("ndNgay", { n }) + " · " + L.ngan(d))}</small><b>${e(t("ndDaHoc"))}</b>`,
                      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "check", s: 14 })
                    }
                  )
                };
              })
            }
          )
        ] }) : null,
        rong ? khuc.map((k, i) => {
          var _a;
          const N = k.ngay.length, cuoi = i === khuc.length - 1, ten = k.chang ? t("ndChang", { ten: k.chang }) : t(k.ma === "thi" ? "ndThi" : k.ma === "de" ? "ndDe" : "ndOn"), mau = MAU_KHAC[k.ma] || MAU[chang2.indexOf(k.ma) % MAU.length], hien = !hep || ((_a = mo[k.ma + i]) != null ? _a : i === 0), a = ngayThang(k.ngay[0].d), b = ngayThang(k.ngay[N - 1].d), phu = (N > 1 ? t("ndTu", { a: k.tu, b: k.tu + N - 1 }) : t("ndMot", { a: k.tu })) + " · " + (N > 1 ? a + " – " + b : a);
          dau = true;
          const ds = hien ? k.ngay.map((o, j) => nut(k.tu + j, o, k.xong && j === N - 1, t("ndXong", { ten: k.chang }))) : [];
          if (cuoi && hien)
            ds.push({
              to: true,
              cls: "dich",
              o: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { "data-rdh": `<small>${e(t("ndDich"))}</small><b>${e(L.dayDu(q.exam))}</b>`, role: "img", "aria-label": t("ndDich") + " " + L.dayDu(q.exam), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(LogoDich, { s: 24 }) }),
              nhan: t("ndDichN"),
              uu: 3
            });
          const thieu = cuoi && q.sesOver && !q.hoiChang ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "nd-thieu flex gap-2 items-start mt-3 mb-0 px-3 py-2.5 rounded-12 bg-ambT text-amb text-14", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "bulb", s: 15 }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t("ndThieu", { bai: q.quaTai }) })
          ] }) : null;
          return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
            hep ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "nd-t", style: { color: mau }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: "nd-mo", "aria-expanded": hien, onClick: () => datMo((m) => ({ ...m, [k.ma + i]: !hien })), children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
                ten,
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: phu })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "next", s: 18 })
            ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("h3", { className: "nd-t", style: { color: mau }, children: [
              ten,
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: phu })
            ] }),
            hien ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Duong, { ds, W, mau, ten }) : null,
            cuoi && !hien ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "nd-cuoi flex items-center gap-2 mt-4 mb-0 text-15 font-bold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(LogoDich, { s: 24 }),
              t("ndDich") + " " + L.dayDu(q.exam)
            ] }) : null,
            thieu
          ] }, k.ma + i);
        }) : null
      ] })
    ] });
  }

  // man/lo-trinh/manh.tsx
  var manh_exports = {};
  __export(manh_exports, {
    HangViec: () => HangViec,
    HoiKetQuaThi: () => HoiKetQuaThi,
    LoViec: () => LoViec,
    NhaTienTri: () => NhaTienTri,
    TheLoTrinh: () => TheLoTrinh
  });
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var L2 = A.loTrinh;
  var oLoTrinh = () => /lo-trinh/.test(A.loc.hash);
  function HangViec({ T }) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "pl-list [list-style:none] mx-0 mt-3 mb-0 p-0 flex flex-col gap-2", children: T.map((t9) => {
      const ok = L2.xong(t9);
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { className: "pl-t" + (ok ? " ok" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "pl-ic w-8 h-8 rounded-10 grid place-items-center bg-card text-mute flex-none border border-line", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: ok ? "check" : A.icon[t9.ic] ? t9.ic : "book", s: 16 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "pl-tt flex-1 flex flex-col gap-0.5 max-640:flex-[1_1_160px] [&_b]:text-15 [&_b]:font-semibold [&_small]:text-[12.5px] [&_small]:text-mute", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: t9.title }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: L2.gio(t9.mins) + (t9.note ? " · " + t9.note : "") })
        ] }),
        t9.manual ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            className: "btn btn-sm b-o pl-tick",
            "data-ptick": t9.key,
            "aria-pressed": ok,
            onClick: (e2) => {
              L2.danhDau(t9.key);
              veLai(e2.currentTarget);
            },
            children: ok ? "Đã xong" : "Đánh dấu xong"
          }
        ) : null,
        ok ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn btn-sm b-r", href: t9.href, children: "Làm" })
      ] }, t9.key);
    }) });
  }
  function LoViec() {
    const x = L2.lo();
    return x ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "bulb", s: 14 }),
      " " + (x.nghi >= 3 ? A.uiTx("plGap", { n: x.nghi }) : `Hôm trước còn ${x.viec} việc chưa xong, app đã dời sang các ngày tới.`)
    ] }) : null;
  }
  var MOOD = ["sad", "think", "ok", "win"];
  function NhaTienTri() {
    useDuLieu();
    const o = L2.tienTri();
    if (!o) return null;
    if (o.wait || o.tre)
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "po-wait col-span-full flex items-center gap-3 [border-top:1px_solid_var(--line)] pt-3.5 max-640:flex-wrap [&_p]:flex-1 [&_p]:m-0 [&_p]:text-15", "data-tour-at": "odds", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: o.wait ? A.uiTx("oddsNeed", { n: o.wait, dich: o.tg }) : A.uiTx("oddsLate", { n: o.tre }) }),
        o.wait ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn btn-sm b-o", href: A.url.practice(), children: A.uiTx("hzPrac") }) : oLoTrinh() ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn btn-sm b-o", href: A.url.plan(), children: A.uiTx("oddsLateGo") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pl-odds col-span-full grid grid-cols-[104px_minmax(0,1fr)] gap-5.5 [align-items:start] [border-top:1px_solid_var(--line)] pt-4.5 max-640:grid-cols-[1fr] max-640:gap-3", "data-tour-at": "odds", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: `pl-count flex flex-col items-center justify-center w-26 h-26 rounded-[50%] bg-acT text-acI no-underline text-center flex-none pl-pct lv${o.lv}`, role: "img", "aria-label": `Khả năng đạt ${o.tg} khoảng ${o.pct}%`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: o.pct + "%" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
          "khả năng ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
          "đạt " + o.tg
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "po-body flex flex-col gap-1.5 items-start min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "eyebrow", children: [
          "Nhà tiên tri ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TenBe, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "bd-say", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Be, { mood: MOOD[o.lv], s: 40 }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CauBe, { kieu: "odds" + o.lv, hat: Math.floor(Date.now() / 864e5), n: o.pct }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted text-13", children: (o.soBo ? A.uiTx("oddsSoBo") + " " : "") + A.uiTx("oddsEst") }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("details", { className: "text-14 w-full [&_summary]:cursor-pointer [&_summary]:text-mute [&_summary]:font-semibold", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("summary", { children: "Dựa vào gì?" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("ul", { className: "po-f [list-style:none] mx-0 mt-2.5 mb-0 p-0 flex flex-col gap-2.5 max-w-[560px]", children: o.F.map((f) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex justify-between gap-2.5 flex-wrap mb-1 [&_span]:text-mute [&_span]:text-13", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: f.name }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: `Đạt ${Math.round(f.v * 100)}% · tính ${f.share}% tổng` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { style: { width: Math.round(f.v * 100) + "%" } }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: f.note })
          ] }, f.k)) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted text-13 mx-0 mt-2.5 mb-0", children: A.uiTx("oddsRe") })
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
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px] pl-ask", "data-tour-at": "today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: A.uiTx(r === "ok" ? "exOkT" : r ? "exNoT" : "exAskT") }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", children: A.uiTx(r === "ok" ? "exOkS" : r ? "exNoS" : "exAskS") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
        r === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn b-r", href: A.url.goal ? A.url.goal(A.targetField().exam) : A.url.courses(), children: A.uiTx("heroPickBtn") }) : r ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "btn b-r", "data-exres": "ok", onClick: (e2) => tra("ok", e2.currentTarget), children: A.uiTx("exOk") }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "btn b-o", "data-exres": "no", onClick: (e2) => tra("no", e2.currentTarget), children: A.uiTx("exNo") })
        ] }),
        oLoTrinh() ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn " + (r === "no" ? "b-r" : r ? "b-o" : "b-link"), href: A.hien("lotrinh") ? A.url.plan() : "#/ho-so/thong-tin", children: A.uiTx("plFixDate") })
      ] })
    ] });
  }
  function TheLoTrinh() {
    useDuLieu();
    const days = A.examDays();
    if (!A.hien("lotrinh") && !(days != null && days < 0 && A.loaiHV() === "het")) return null;
    if (days != null && days < 0) return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(HoiKetQuaThi, {});
    if (days === 0)
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("section", { className: "card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px]", "data-tour-at": "today", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "eyebrow", children: "Hôm nay thi" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: "Chúc bạn thi thật tốt!" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", children: "Bạn nhớ ăn sáng, mang giấy tờ tùy thân và đến sớm 30 phút nhé. Bạn đã chuẩn bị rồi, tự tin lên!" })
      ] }) });
    if (days == null) {
      const han = L2.hanTuVan();
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px]", "data-tour-at": "today", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          han ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "eyebrow", children: "Lộ trình đến ngày thi" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: han ? A.uiTx("plAskT", { ngay: L2.dayDu(L2.parse(han)) }) : "Đặt ngày thi để có lộ trình học riêng" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", children: han ? A.uiTx("plAskS") : "App chia sẵn việc cần làm mỗi ngày cho đến hôm thi, gồm bài học, đề luyện cho kỹ năng còn yếu và thi thử. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "btn b-r", href: A.url.plan(), children: [
          (han ? A.uiTx("plAskBtn") : "Lập lộ trình") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next", s: 16 })
        ] })
      ] });
    }
    const T = L2.viec(), n = T.filter(L2.xong).length, ky = L2.tenThi(), tre = L2.chuaKip();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad pl-home grid grid-cols-[auto_minmax(0,1fr)] gap-5.5 [align-items:start] max-640:grid-cols-[1fr]", "data-tour-at": "today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "pl-count flex flex-col items-center justify-center w-26 h-26 rounded-[50%] bg-acT text-acI no-underline text-center flex-none", href: A.url.plan(), "aria-label": `${days} ngày đến ngày thi${ky}, xem lộ trình`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: days }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("small", { children: [
          "ngày đến ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
          ky ? "thi" + ky : "ngày thi"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pl-today [&_h3]:text-18 [&_h3]:mt-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "eyebrow", children: "Hôm nay · " + L2.ngan(L2.parse(A.today())) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: n === T.length ? "Xong hết việc hôm nay rồi!" : `Việc hôm nay (${n}/${T.length})` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "btn b-link", href: A.url.plan(), children: "Xem cả lộ trình ›" })
        ] }),
        tre ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { className: "pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "bulb", s: 14 }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
            A.uiTx("plOver", { n: tre }) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: A.url.plan(), children: A.uiTx("oddsLateGo") })
          ] })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(HangViec, { T }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LoViec, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(NhaTienTri, {})
    ] });
  }

  // man/lo-trinh/LoTrinh.tsx
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  var L3 = A.loTrinh;
  var t2 = A.uiTx;
  var muot = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  var doiPlan = (o, nut) => {
    Object.assign(L3.P(), o);
    A.store.save();
    veLai(nut);
  };
  var NutPhut = ({ m }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-pmins": m, onClick: (e2) => doiPlan({ mins: m }, e2.currentTarget), children: t2("plFixMins", { gio: L3.gio(m) }) });
  function TinhHinh({ q }) {
    const gio = L3.gio(L3.phut());
    if (q.hoiChang) return null;
    if (q.tight && q.up)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pl-warn flex gap-2 items-start text-14 mt-2.5 text-amb bg-ambT px-3 py-2.5 rounded-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "bulb", s: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t2("plTight", { gio, them: L3.gio(q.up) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "pl-fix flex flex-wrap gap-2 mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(NutPhut, { m: q.up }) })
        ] })
      ] });
    if (q.sesOver || q.thieuGioDe)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pl-warn flex gap-2 items-start text-14 mt-2.5 text-amb bg-ambT px-3 py-2.5 rounded-12", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "bulb", s: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: (q.thieuGioDe ? t2("plShort", { gio }) : t2("plOver", { n: q.quaTai })) + " " + (q.up ? t2(q.upDu ? "plOverUp" : "plOverUpS", { gio: L3.gio(q.up) }) : t2(!q.themNgay && !q.nhieuNhat && !q.doiChang ? "plOverOne" : "plOverNo")) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pl-fix flex flex-wrap gap-2 mt-2", children: [
            q.up ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(NutPhut, { m: q.up }) : null,
            q.nhieuNhat ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(NutPhut, { m: q.nhieuNhat }) : null,
            q.themNgay && !q.up ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-pwall": "", onClick: (e2) => doiPlan({ wd: [0, 1, 2, 3, 4, 5, 6] }, e2.currentTarget), children: t2("plFixDays") }) : null,
            q.doiChang ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-stpick": q.ex0, children: t2("stChange") }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                className: "btn btn-sm b-o",
                "data-pdate": "",
                onClick: () => {
                  const i = document.getElementById("pl-date");
                  if (!i) return;
                  i.scrollIntoView({ block: "center", behavior: muot() });
                  i.focus({ preventScroll: true });
                },
                children: t2("plFixDate")
              }
            )
          ] })
        ] })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "pl-ok flex gap-2 items-start text-14 mt-2.5 text-grnI", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: q.sapMo && A.icon.info ? "info" : "check", s: 15 }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: q.sapMo ? t2("plSoon") : t2(q.tight ? "plOkTight" : "plOkAll", { gio, ngay: L3.P().wd.length }) + (q.thuaDe ? " " + t2("plOverTest") : "") })
    ] });
  }
  var CanhHan = ({ ve, children }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "pl-warn flex gap-2 items-start text-14 mt-2.5 text-amb bg-ambT px-3 py-2.5 rounded-12 pl-exp", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "clock", s: 15 }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children }),
    ve
  ] });
  var TheNgay = ({ o }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { className: "pl-day bg-card border border-line rounded-14 px-4 py-3.5 [&_li]:flex [&_li]:gap-2 [&_li]:items-baseline" + (o.rest ? " rest" : ""), children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pl-dh flex justify-between items-baseline mb-2 [&_small]:text-mute [&_small]:text-[12.5px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: L3.ngan(o.d) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: L3.gio(o.phut) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { children: o.L.length ? o.L.map((v) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "pl-dot w-2 h-2 rounded-[50%] flex-none bg-line2 [transform:translateY(-1px)] k-" + v.kind }),
      v.title
    ] }, v.key)) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { className: "muted", children: "Luyện nhanh 5 phút" }) })
  ] });
  var Tuan = ({ ds }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "pl-week [list-style:none] m-0 p-0 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-3", children: ds.map((o) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TheNgay, { o }, +o.d)) });
  function CaiDat({ dau }) {
    const ve = useDuLieu(), giu = useGiuCho(), [D, datD] = (0, import_react8.useState)(() => {
      const han = dau ? L3.hanTuVan() : "";
      if (!han) return {};
      const o = { goi: 1 };
      o[`examDate:${A.goalState && A.goalState.saved().exam || A.targetField().exam}`] = han;
      return o;
    }), phut2 = D.mins || L3.phut(), wd = D.wd || L3.P().wd, T = A.targetField();
    useNghe("change", (e2) => {
      const o = e2.target, f = o.dataset && o.dataset.pf;
      if (!f) return;
      const { goi, ...con2 } = D;
      datD({ ...con2, [f]: o.value });
    });
    const chon2 = (nut, o) => giu(nut, () => datD({ ...D, ...o }));
    const doiNgay = (d, nut) => {
      if (wd.includes(d) && wd.length < 2) return A.toast("Bạn chọn ít nhất 1 ngày học nhé");
      chon2(nut, { wd: wd.includes(d) ? wd.filter((x) => x !== d) : wd.concat(d).sort() });
    };
    const luu = () => {
      const thieu = (chu2, id) => {
        A.toast(t2(chu2));
        const i = document.getElementById(id);
        if (i) i.focus();
      };
      const ngay = D[`examDate:${T.exam}`];
      if (!(ngay != null ? ngay >= A.today() : (A.examDays() || 0) > 0)) return thieu("plNoDate", "pl-date");
      const cu = A.examRows().find((r) => (D[`examDate:${r.ex}`] || A.today()) < A.today());
      if (cu) return thieu("plNoDate", "pl-date-" + cu.ex.toLowerCase());
      if (!T.set && !D[`target:${T.exam}`]) return thieu("plNoGoal", "pl-target");
      L3.luu(D);
      datD({});
      ve();
      A.toast("Đã cập nhật lộ trình");
      A.rerenderView();
      setTimeout(() => scrollTo({ top: 0 }), 0);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad stack", id: "pl-set", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: { fontSize: 18 }, children: dau ? "Lập lộ trình của bạn" : "Cài đặt lộ trình" }),
      dau && A.examDays() === 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: "Hôm nay là ngày thi, chúc bạn thi thật tốt! Nếu còn thi tiếp, bạn đặt ngày thi mới nhé." }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "form", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(DongKyThi, { id: "pl", attr: "data-pf", nhanNgay: "Ngày thi", nhanDich: "Mục tiêu", nhap: D, tuNay: true }) }),
      A.examRows().length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted text-14", children: t2("plMoiKy", { kythi: T.exam }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "text-14 font-semibold text-ink2", children: "Thời gian học mỗi ngày" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "seg", role: "group", "aria-label": "Thời gian học mỗi ngày", children: [...new Set(L3.mucPhut().concat(phut2))].sort((a, b) => a - b).map((m) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { "data-dmins": m, "aria-pressed": phut2 === m, onClick: (e2) => chon2(e2.currentTarget, { mins: m }), children: L3.gio(m) }, m)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "text-14 font-semibold text-ink2", children: "Ngày học trong tuần" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "seg [&_button]:min-w-12", role: "group", "aria-label": "Ngày học trong tuần", children: [1, 2, 3, 4, 5, 6, 0].map((d) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { "data-dwd": d, "aria-pressed": wd.includes(d), style: wd.includes(d) ? A.mauNgay(d) : void 0, onClick: (e2) => doiNgay(d, e2.currentTarget), children: L3.DOW[d] }, d)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "btn b-r", "data-plsave": "", disabled: !dau && !Object.keys(D).length, onClick: luu, children: t2("plSave") }) })
    ] });
  }
  function LoTrinh() {
    useDuLieu();
    const days = A.examDays();
    if (days == null || days <= 0)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        days != null && days < 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(HoiKetQuaThi, {}) : null,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CaiDat, { dau: true }, "dau")
      ] });
    const q = L3.tongQuan(), n = q.T.filter(L3.xong).length, xong2 = n === q.T.length;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "pl-hero grid grid-cols-[auto_minmax(0,1fr)] gap-5.5 items-center max-640:grid-cols-[1fr] max-640:gap-3.5 card pad", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pl-count flex flex-col items-center justify-center w-26 h-26 rounded-[50%] bg-acT text-acI no-underline text-center flex-none big", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: days }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "ngày đến ngày thi" + L3.tenThi() })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "pl-sum", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "eyebrow", children: `Thi ngày ${L3.dayDu(q.exam)} · Mục tiêu ${q.muc}` }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: `Còn ${q.conBai} bài học${q.sapMo ? ` (thêm ${q.sapMo} bài sắp mở)` : ""}${q.conDe ? `, ${q.conDe} đề thi thử` : ""}` }),
          q.khoaHet ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            CanhHan,
            {
              ve: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn btn-sm b-o", "data-checkout": q.khoaHet, children: t2("plExpBtn") }),
              children: t2("plExp", { khoa: A.courseName(A.findCourse(q.khoaHet)) })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            q.hetHan ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              CanhHan,
              {
                ve: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn btn-sm b-o", "data-renew": q.hetHan.cid, children: t2("plExpBtn") }),
                children: t2("plLack", { ngay: A.fmtDate(q.hetHan.ngay), n: q.hetHan.n })
              }
            ) : null,
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TinhHinh, { q })
          ] }),
          q.nhip ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "bulb", s: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: `Theo tốc độ học bài của bạn, mỗi bài học mất khoảng ${L3.gio(q.nhip.that)} (dự kiến là ${L3.gio(q.nhip.du)}).` })
          ] }) : null,
          q.gioBuoi ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted text-14 mx-0 mt-1.5 mb-0", children: t2("plApp", { gio: L3.gio(q.gioBuoi) }) }) : null
        ] })
      ] }),
      q.hoiChang ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.startAsk(q.ex0) }) : q.ph.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "pl-ph flex gap-1.5 max-640:flex-col [&>div]:flex [&>div]:flex-col [&>div]:gap-0.5 [&>div]:min-w-42.5 [&_i]:h-2.5 [&_i]:rounded-6 [&_i]:bg-red [&_i]:mb-1.5", children: q.ph.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { style: { flex: p.dai }, className: "ph" + i, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: p.ten }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: p.ngay }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: p.note })
      ] }, i)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "row", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "eyebrow", children: "Hôm nay · " + L3.ngan(L3.parse(A.today())) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: { fontSize: 20 }, children: xong2 ? "Xong hết việc hôm nay rồi!" : `Việc hôm nay (${n}/${q.T.length})` })
        ] }) }),
        q.nghiNay ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", children: "Hôm nay là ngày nghỉ theo lịch của bạn. Bạn làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(HangViec, { T: q.T }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(LoViec, {}),
        xong2 && q.truoc && q.truoc.t ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "muted", style: { fontSize: 14 }, children: [
          `Bạn còn thời gian? Làm trước việc của ${L3.ngan(q.truoc.d)}: `,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: q.truoc.t.href, children: q.truoc.t.title })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "7 ngày học tới" }) }),
        q.ngay.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Tuan, { ds: q.ngay.slice(0, 7) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", children: t2(q.nghiNay ? "ndHet" : "ndHetNay") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(DuongNgay, { q }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(CaiDat, { dau: false }, "sua")
    ] });
  }
  function KhoaLoTrinh() {
    useDuLieu();
    const het = A.loaiHV() === "het", W = !het && A.ordSaid ? A.ordSaid() : null;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "card empty les-lock", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Be, { mood: "think", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: t2("plLockT") }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", children: t2(het ? "plLockExp" : W ? "plLockOrd" : "plLockS") }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: het ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "btn b-r", "data-renew": A.myCourse(), children: t2("plExpBtn") }) : W ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "btn b-r", "data-ordwait": W.oid, children: t2("ordSee") }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "btn b-r", href: A.url.goal ? A.url.goal(A.startExam()) : A.url.courses(), children: t2("heroPickBtn") }) })
    ] });
  }
  dangKy("plan", () => {
    const mo = A.hien("lotrinh");
    return {
      title: "Lộ trình đến ngày thi",
      crumb: ["#/", "Trang chủ"],
      edit: () => mo ? "#/quy-tac-hoc" : "#/chu-giao-dien",
      than: mo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(LoTrinh, {}) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(KhoaLoTrinh, {})
    };
  });

  // man/trang-chu/TrangChu.tsx
  var import_react10 = __toESM(require_react());

  // man/nen/duong.tsx
  var duong_exports = {};
  __export(duong_exports, {
    BacThang: () => BacThang,
    DuongNho: () => DuongNho,
    DuongTo: () => DuongTo,
    bacCua: () => bacCua
  });
  var import_react9 = __toESM(require_react());
  var import_react_dom3 = __toESM(require_react_dom());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  var cho = (i, w, n) => {
    const r = Math.floor(i / w), k = i % w;
    return { r: r + 1, c: r % 2 ? w - k : k + 1, d: i === n - 1 ? "" : k === w - 1 ? "d" : r % 2 ? "l" : "r" };
  };
  var ODuong = ({ cls, a, b, children }) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { className: cls, style: kieu2({ "--r": a.r, "--c": a.c, "--r2": b.r, "--c2": b.c }), "data-d": a.d, "data-m": b.d, children });
  var laXong = (s) => !!s && A.sessionStats(s).done;
  var MO = /* @__PURE__ */ new Set();
  function DuongTo({
    S,
    tong,
    cur,
    dich,
    duoiDich,
    link,
    thu,
    ma,
    nhan
  }) {
    useDuLieu();
    const goc3 = (0, import_react9.useRef)(null), [mo, datMo] = (0, import_react9.useState)(MO.has(ma)), [tro, datTro] = (0, import_react9.useState)("");
    (0, import_react9.useEffect)(() => {
      const e2 = goc3.current;
      if (!e2) return;
      const vao = (x) => datTro(x.target.dataset.rds || ""), ra = () => datTro("");
      e2.addEventListener("rd:tro", vao);
      e2.addEventListener("rd:thoi", ra);
      return () => {
        e2.removeEventListener("rd:tro", vao);
        e2.removeEventListener("rd:thoi", ra);
      };
    }, []);
    const N = Math.max(tong || 0, S.length), M = 5, n = N + 1;
    const o = (i, hien) => {
      const s = S[i], nay = !!(s && cur && s.id === cur.id), xong2 = laXong(s), tt = A.rdTen(s, i, nay);
      const ruot = nay ? s.no : xong2 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "check", s: 20 }) : s ? s.no : i + 1;
      return [
        `rd-n${xong2 ? " on" : ""}${nay ? " cur" : ""}${s ? "" : " soon"}${hien && s && s.id === tro ? " sel" : ""}`,
        s ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { href: link(s), "aria-label": tt, "data-rds": s.id, "aria-current": nay ? "step" : void 0, children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { "data-rdt": tt, children: ruot })
      ];
    };
    const cuoi = [
      "rd-n end",
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("b", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LogoDich, { s: 20, nen: true }),
          " " + dich
        ] }),
        duoiDich ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: duoiDich }) : null
      ] }, "d")
    ];
    const day = (L4, W2, ref) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ol", { className: "rd", style: kieu2({ "--w": W2 }), "aria-label": nhan, ref, children: L4.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ODuong, { cls: x[0], a: cho(i, W2, L4.length), b: cho(i, M, L4.length), children: x[1] }, i)) });
    const all = [...Array(N)].map((_, i) => o(i, mo || N <= thu + 1)).concat([cuoi]), W = [8, 9, 10, 11].sort((a, b) => (a - n % a) % a - (b - n % b) % b)[0];
    const s0 = S.find((s) => s.id === tro) || cur || S[S.length - 1], dong = s0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "rd-i col-span-full ml-4 mr-4 mb-4 flex items-center gap-3 justify-between px-3.5 py-2.5 rounded-14 bg-card [&_small]:text-13 [&_small]:text-[color:var(--ink2,var(--mute))] [&_b]:text-15 [&_b]:leading-[1.35]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: A.uiTx("hzLesson", { n: s0.no }) + " · " + A.rdStt(s0, !!cur && s0.id === cur.id) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: s0.title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "btn btn-sm b-o", href: link(s0), children: A.uiTx("rdOpen") })
    ] }) : null;
    if (N <= thu + 1)
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        day(all, W, goc3),
        dong
      ] });
    const ci = cur ? Math.max(
      0,
      S.findIndex((s) => s.id === cur.id)
    ) : S.length, dau = ci > 3, i0 = dau ? Math.min(ci - 2, N - thu + 1) : 0;
    let w = Math.min(N - i0, thu - (dau ? 1 : 0));
    if (N - i0 - w === 1) w++;
    const con2 = N - i0 - w;
    const doi2 = (moi) => (e2) => {
      const box = goc3.current;
      A.rdNghi();
      if (moi) MO.add(ma);
      else MO.delete(ma);
      (0, import_react_dom3.flushSync)(() => datMo(moi));
      if (!e2.detail) {
        const f = box.querySelector(moi ? ".rd-du [aria-current], .rd-du a" : ".rd-it [data-rdmo]");
        if (f) f.focus({ preventScroll: true });
      }
      if (!moi && box.getBoundingClientRect().top < 70) box.closest(".hz").scrollIntoView({ block: "nearest", behavior: "instant" });
    };
    const them2 = (chu2, cls) => {
      const t9 = A.uiTx("rdMoreT", { n: N });
      return [
        "rd-n gap" + cls,
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", "data-rdmo": "", "aria-expanded": false, "aria-label": t9, "data-rdt": t9, onClick: doi2(true), children: chu2 }, "m")
      ];
    };
    const it = (dau ? [them2("…", " on")] : []).concat(
      [...Array(w)].map((_, k) => o(i0 + k, !mo)),
      con2 > 0 ? [them2(A.uiTx("rdMore", { n: con2 }), "")] : [],
      [cuoi]
    );
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "rd-box col-span-full min-w-0" + (mo ? " mo" : ""), "data-rdk": ma, ref: goc3, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "grid [grid-template-rows:0fr] invisible opacity-0 [transition:grid-template-rows_.38s_cubic-bezier(.3,.8,.3,1),opacity_.25s,visibility_0s_.38s] motion-reduce:[transition:none] [&>div]:min-h-0 [&>div]:min-w-0 [&>div]:overflow-hidden rd-it", inert: mo, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { children: day(it, it.length) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "grid [grid-template-rows:0fr] invisible opacity-0 [transition:grid-template-rows_.38s_cubic-bezier(.3,.8,.3,1),opacity_.25s,visibility_0s_.38s] motion-reduce:[transition:none] [&>div]:min-h-0 [&>div]:min-w-0 [&>div]:overflow-hidden rd-du", inert: !mo, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
          day(all, W),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "flex items-center gap-1.5 mr-4 ml-auto -mt-1 mb-1.5 min-h-9 px-3 py-1 [border:0] rounded-full [background:none] text-acI text-14 font-bold cursor-pointer can-hover:hover:bg-[color-mix(in_srgb,var(--card)_60%,transparent)] [&_svg]:[transform:rotate(-90deg)]", "data-rdgon": "", "aria-expanded": true, onClick: doi2(false), children: [
            A.uiTx("rdFold") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "next", s: 14 })
          ] })
        ] }) })
      ] }),
      dong
    ] });
  }
  function DuongNho({ c, cur, chu: chu2, anChu, khoa }) {
    useDuLieu();
    const S = A.sessionsOf(c.id), N = Math.max(A.courseTotalN(c) || 0, S.length), d = S.filter(laXong).length, n = N + 1, cot = (max) => Math.ceil(n / Math.ceil(n / max)), W = cot(28), W2 = cot(14), ci = cur ? S.findIndex((x) => x.id === cur.id) : -1;
    const luoi = (w) => {
      const k = ci < 0 ? 0 : cho(ci, w, n).c, m = (x) => x > 0 ? `repeat(${x},minmax(0,1fr)) ` : "";
      return k ? m(k - 1) + "42px " + m(w - k) : m(w);
    };
    const duoi = anChu ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: chu2 });
    const ol = (0, import_react9.useRef)(null);
    (0, import_react9.useLayoutEffect)(() => {
      if (ol.current && !ol.current.contains(document.activeElement))
        ol.current.querySelectorAll("a").forEach((a) => a.tabIndex = a.dataset.rds === (S[Math.max(0, ci)] || {}).id ? 0 : -1);
    });
    if (N > 40)
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "hz-st [container-type:inline-size] w-full max-w-[700px] flex flex-col gap-2", role: "img", "aria-label": chu2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "bg-grn", style: { width: Math.round(d / N * 100) + "%" } }) }),
        duoi
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "hz-st [container-type:inline-size] w-full max-w-[700px] flex flex-col gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ol", { className: "rs", style: kieu2({ "--w": luoi(W), "--w2": luoi(W2) }), "aria-label": chu2, ref: ol, children: [...Array(n)].map((_, i) => {
        const s = S[i], nay = i === ci, tt = i === N ? "" : A.rdTen(s, i, nay);
        const ruot = nay ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: s.no }) : null;
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ODuong, { cls: `rs-n${laXong(s) ? " on" : ""}${nay ? " cur" : ""}${i === N ? " dich" : ""}`, a: cho(i, W, n), b: cho(i, W2, n), children: i === N ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LogoDich, { s: 18 }) }) : s && !khoa ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { href: A.url.lesson(s.id), tabIndex: i === Math.max(0, ci) ? 0 : -1, "aria-label": tt, "data-rds": s.id, "aria-current": nay ? "step" : void 0, children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { "data-rds": s ? s.id : void 0, "data-rdt": s ? void 0 : tt, children: ruot }) }, i);
      }) }),
      duoi
    ] });
  }
  function bacCua(G3) {
    const muc = (c) => {
      const I = A.COURSE_INFO || {}, y = I[c.id] || {}, g = c.altOf && I[c.altOf] || y;
      return { tu: g.from || "", den: y.to || "" };
    };
    if (!G3.length || !G3.every((c) => muc(c).tu && muc(c).den)) return null;
    return [{ t: muc(G3[0]).tu, p: 100 }].concat(
      G3.map((c) => ({
        t: muc(c).den,
        k: muc(c).tu + " → " + muc(c).den,
        p: Math.round(A.courseDoneN(c) / Math.max(1, A.courseTotalN(c)) * 100),
        c
      }))
    );
  }
  function BacThang({ L: L4, dang, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ol", { className: "hz-stair [list-style:none] m-0 p-0 grid grid-cols-[repeat(var(--n),minmax(0,104px))] [align-items:end] gap-2.5 min-w-[calc(var(--n)*96px)] max-759:w-full max-759:min-w-0 max-759:grid-cols-[repeat(var(--n),minmax(0,1fr))] max-759:gap-1.5 [&_li]:flex [&_li]:flex-col [&_li]:items-center max-759:[&_li]:items-stretch" + (L4.length < 3 ? " mot" : ""), style: kieu2({ "--n": L4.length }), children: L4.map((x, i) => {
      const cuoi = i === L4.length - 1, ten = x.k || x.t, k = ten.lastIndexOf(" → ") + 3, tip = x.c ? A.courseDoneTx(x.c) : "";
      const ruot = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { style: kieu2({ "--p": x.p + "%" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("b", { children: [
          k > 2 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "hz-tu", children: ten.slice(0, k) }) : null,
          ten.slice(k > 2 ? k : 0)
        ] })
      ] });
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("li", { style: { "--i": i }, className: (i === dang + 1 && !!x.c ? "cur" : "") + (cuoi ? " dich" : "") + (x.p >= 100 ? " on" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "hz-sb", children: cuoi ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(LogoDich, { s: 26 }) : null }),
        x.c ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "a",
          {
            href: A.url.course(x.c.id),
            "data-ckgo": bam ? x.c.id : void 0,
            title: tip,
            "aria-label": ten + " · " + tip,
            onClick: bam ? (e2) => bam(x.c, e2) : void 0,
            children: ruot
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "hz-sq", children: ruot })
      ] }, i);
    }) });
  }

  // man/khoa-hoc/the.tsx
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  var t3 = A.uiTx;
  var thay = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? String(v[k]) : m);
  var hoaDau = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var VongHan = ({ pc, chu: c }) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "row", style: { fontSize: 13 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "muted", children: c }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: pc + "%" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", { style: { width: pc + "%" } }) })
  ] });
  function NhanKhoa({ c, het }) {
    if (het) return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag t-red", children: chu("mapExp", "Đã hết hạn") });
    const co = A.courseHasLessons(c);
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "tag " + (co ? "t-grn" : "t-gray"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: co ? "check" : "clock", s: 13 }),
      " " + (co ? chu("stageOpen", "Đang mở") : chu("stageSoon", "Đang soạn bài"))
    ] });
  }
  function TheKhoa({ c }) {
    const het = A.courseAccess(c.id) === "exp";
    const day = A.courseName(c), cat = day.lastIndexOf(", ") + 1, ten = cat ? day.slice(0, cat) + " " : day, nhip = cat ? day.slice(cat + 1) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { className: "course-card owned", href: A.url.course(c.id), children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("h3", { children: [
          ten,
          nhip ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { style: { whiteSpace: "nowrap" }, children: nhip }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(NhanKhoa, { c, het })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: c.short }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "c-band", children: (c.targetName.includes(c.target || "") ? "" : c.targetName + " · ") + c.band }),
      A.courseHasLessons(c) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "stack", style: { gap: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(VongHan, { pc: A.courseProgress(c), chu: A.courseDoneTx(c) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Html, { h: A.titles ? A.titles.hint(c.id) : "" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: `btn ${het ? "b-o" : "b-r"} c-go`, children: [
          t3(het ? "ccSeeExp" : "ccGo") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next" })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "stack", style: { gap: 10, marginTop: "auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "muted", style: { fontSize: 13 }, children: "Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó." }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "btn b-o c-go", children: [
          "Xem chặng ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next" })
        ] })
      ] })
    ] });
  }
  function TheKhoaGon({ c }) {
    const co = A.courseHasLessons(c), it = A.goiCua(c.id), het = !!(it && it.left <= 0), S = co ? A.sessionsOf(c.id) : [], nx = S.find((s) => !A.sessionStats(s).done), da = S.some((s) => A.sessionStats(s).started);
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { className: "course-card mini owned", href: A.url.course(c.id), "data-tour-at": "owned", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { children: A.courseName(c) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(NhanKhoa, { c, het })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "c-info", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: "Mục tiêu" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: c.targetName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: "Thang điểm" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Html, { h: A.escNw(c.band) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: "Số " + A.sesW(c) }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: `${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: "Học tới ngày" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { className: het ? "c-exp" : void 0, children: it && it.end ? it.left > 0 ? hoaDau(A.endTx(it)) : "Đã hết hạn" : "—" })
        ] }),
        co ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "c-next", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: nx ? da ? chu("ownedNext", "Học tiếp") : chu("ownedStart", "Bắt đầu từ") : chu("ownedAllDone", "Đã học xong chặng này") }),
          nx ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: `Bài ${nx.no} · ${nx.title}` }) : null
        ] }) : null
      ] }),
      co ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "stack c-prog", style: { gap: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(VongHan, { pc: A.courseProgress(c), chu: A.courseDoneTx(c) }) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "muted c-prog", style: { fontSize: 13 }, children: "Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó." }),
      het ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "btn b-r c-go", role: "button", "data-renew": c.id, children: [
        chu("mapRenew", "Gia hạn") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: `btn ${co ? "b-r" : "b-o"} c-go`, children: [
        (co ? "Vào học" : "Xem chặng") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next" })
      ] })
    ] });
  }
  function TheNangCap() {
    const U2 = A.upsell && A.upsell();
    if (!U2 || !U2.c) return null;
    const c = U2.c, Q = U2.quote, R = A.recoCourses ? A.recoCourses().find((x) => x.c.id === c.id) : void 0;
    const phu = Q.early ? chu("upEarlyCard", "{label}, bạn nâng cấp với giá như người mới mua").replace("{label}", A.early().label) : (Q.credit ? `Đã trừ ${A.money(Q.credit)} bạn trả cho ${Q.from.map((x) => x.short).join(", ")}` : "") + (U2.off ? " · ưu đãi thêm " + A.money(U2.off) : "");
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { className: "course-card mini offer", href: A.url.course(c.id), "data-checkout": c.id, "data-plan": U2.plan.id, "data-tour-at": "upsell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "c-offer-l flex items-center justify-between gap-2 flex-wrap text-12 font-bold text-redI uppercase tracking-[.3px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "sparkle", s: 14 }),
          " " + U2.label
        ] }),
        A.adminMode && A.adminMode() ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "inline-flex items-center gap-1 px-2 py-0.75 rounded-8 bg-card border border-line text-ink2 normal-case tracking-[0] cursor-pointer", role: "button", tabIndex: 0, "data-admat": "#/uu-dai-khoa-them", title: "Sửa thẻ nâng cấp trong trình soạn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "pen", s: 13 }),
          " Sửa thẻ"
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { children: U2.name }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag t-red", children: Q.path.length + " khóa" })
      ] }),
      R ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "c-offer-why", "data-tour-at": "reco", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: ((A.UPSELL || {}).recoLabel || "Gợi ý cho bạn") + ":" }),
        " " + (R.why || "")
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: U2.text }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Html, { h: A.upCountdown(Q.early ? A.early().end : U2.end) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "price", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "pr-l", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("b", { children: [
            Q.price < Q.full ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("s", { children: A.money(Q.full) }) : null,
            A.money(Q.price),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "pr-per", children: " " + chu("priceUp", "trả thêm").replace(/\{thang\}/g, String(U2.plan.months)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { className: "muted", children: phu })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "btn b-r btn-sm", role: "button", "data-checkout": c.id, "data-plan": U2.plan.id, children: U2.btn })
      ] })
    ] });
  }
  function HangKhoa({ X: X2 }) {
    const L4 = X2.map((ex) => {
      const S = A.examStages(ex);
      return { ex, S, cs: S.filter((c) => !c.altOf) };
    }).filter((x) => x.cs.length);
    if (!L4.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "kh", "data-tour-at": "kh-list", "aria-labelledby": "khH", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { id: "khH", children: t3(L4.some((x) => x.S.some((c) => c.owned)) ? "khTitle" : "khTitle0") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "kh-l grid gap-3 grid-cols-[repeat(3,minmax(0,1fr))] max-640:gap-2 max-640:grid-cols-[minmax(0,1fr)] n" + Math.min(3, L4.length), children: L4.map(({ ex, S, cs }) => {
        const own = S.filter((c) => c.owned), het = own.length > 0 && !own.some((c) => A.courseAccess(c.id) === "on"), hoc = S.some(
          (c) => A.sessionsOf(c.id).some((s) => {
            const x = A.sessionStats(s);
            return x.started || x.done;
          })
        ), G3 = own.length ? A.goalLegs(ex).L : [], xong2 = G3.length > 0 && G3.every(xongChang);
        const [mau, nhan] = !own.length ? hoc ? ["t-gray", t3("khTry")] : [] : het ? ["t-red", t3("mapExp")] : xong2 ? ["t-grn", t3("ckDone")] : hoc ? ["kh-on", t3("ownOn")] : ["t-gray", t3("khNew")];
        return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          "a",
          {
            className: "kh-c",
            "data-kh": ex,
            href: A.url.course(ex.toLowerCase()),
            style: kieu2({ "--ex": (A.EXAMS[ex] || {}).color || "var(--ac)" }),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "kh-i flex-none w-11.5 h-11.5 rounded-13 grid place-items-center text-[color:var(--ex)] bg-[color-mix(in_srgb,var(--ex)_14%,var(--card))]", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "book", s: 22 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "kh-t flex-1 min-w-0 flex flex-col [&_small]:text-13 [&_small]:text-ink2 [&_b]:whitespace-nowrap [&_b]:overflow-hidden [&_b]:text-ellipsis", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: t3("ckTitle", { kythi: ex }) }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: t3("ckSum", { n: cs.length, bai: cs.reduce((n, c) => n + A.courseTotalN(c), 0) }) })
              ] }),
              nhan ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag " + mau, children: nhan }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "kh-v flex-none flex items-center justify-center gap-1 min-h-9.5 pr-2.5 pl-3.5 py-0 rounded-12 text-[14.5px] font-bold text-[color:var(--ex)] bg-[color-mix(in_srgb,var(--ex)_10%,var(--card))]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t3("khGo") }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next", s: 18 })
              ] })
            ]
          },
          ex
        );
      }) })
    ] });
  }
  var xongChang = (c) => A.courseTotalN(c) > 0 && A.courseDoneN(c) >= A.courseTotalN(c);
  function MoiKyThi({ X: X2 }) {
    const S = A.studyExams();
    return X2.filter((e2) => !S.includes(e2) && A.packTerm(e2).has).map((e2) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card pad row justify-between gap-y-2.5 gap-x-4 px-4.5 py-3.5 flex-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t3("packMore", { kythi: e2 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn btn-sm b-o", href: A.url.goal ? A.url.goal(e2) : A.url.courses(), children: t3("packMoreBtn", { kythi: e2 }) })
    ] }, e2));
  }
  function TheMucTieu({ ex }) {
    useDuLieu();
    const P = A.pathOf(ex), rk = (c) => {
      const i = P.indexOf(c.id);
      return i < 0 ? 99 : i;
    }, cs = A.COURSES.filter((c) => c.owned && c.exam === ex).sort((a, b) => rk(a) - rk(b));
    if (!cs.length) return null;
    const IT = A.account().items.filter((x) => cs.some((c) => c.id === x.cid)), best = IT.slice().sort((a, b) => (b.left || 0) - (a.left || 0))[0], top = cs.filter((c) => rk(c) < 99).pop() || cs[cs.length - 1], het = !!(best && best.left <= 0), GL = A.goalLegs(ex), tong = GL.L.reduce((n, c) => n + A.courseTotalN(c), 0), da = GL.L.reduce((n, c) => n + A.courseDoneN(c), 0), my = A.myCourse();
    const SS = cs.map((c) => {
      const S = A.courseHasLessons(c) ? A.sessionsOf(c.id) : [];
      return { c, S, done: S.filter((x) => A.sessionStats(x).done).length };
    }), con2 = (x) => x.S.length > 0 && x.done < x.S.length;
    const trong = SS.filter((x) => GL.L.some((c) => c.id === x.c.id)), cur = SS.find((x) => x.c.id === my) || trong.find((x) => con2(x) && x.done) || trong.find(con2) || SS.find(con2) || SS[0], nx = cur.S.find((x) => !A.sessionStats(x).done), stg = (c) => A.stageRange(c) || c.target || "";
    const dich = GL.goal || top.target || "", hetHan = chu("mapExp", "Đã hết hạn"), soHan = new Set(IT.map((x) => x.end ? A.fmtDate(x.end) : "")).size, toi2 = best && best.end ? best.left > 0 ? hoaDau(A.endTx(best)) : hetHan : "—";
    const SG = [...new Set(SS.map((x) => A.gocChang(x.c)))].map((g) => {
      const N = SS.filter((x) => A.gocChang(x.c) === g);
      return N.find((x) => GL.L.some((c) => c.id === x.c.id)) || N.find((x) => x.done) || N.find((x) => x.c === g) || N[0];
    }), RL = GL.L.map((c) => rk(A.gocChang(c)));
    const phuChang2 = (x) => {
      const it = A.goiCua(x.c.id, IT), v = rk(A.gocChang(x.c)), truoc = RL.length > 0 && v < Math.min(...RL), sau = RL.length > 0 && v < 99 && v > Math.max(...RL);
      return [
        truoc || sau && !x.done ? "" : x.c.altOf || SS.some((y) => y.c.altOf === x.c.id) ? A.tenTocDo(A.speedOf(x.c)) : "",
        thay(chu("ownedDone", "Đã học {n}/{tong} bài"), { n: x.done, tong: x.c.sessions }),
        sau ? thay(chu("ownPast", "Sau mục tiêu {daura}"), { daura: dich }) : truoc ? chu("ownPre", "Trước mức bắt đầu") : "",
        soHan > 1 && it && it.end ? it.left > 0 ? it.wait ? A.endTx(it) : t3("ownTill", { ngay: A.endTx(it) }) : hetHan : ""
      ].filter(Boolean).join(" · ");
    };
    const hoi = A.startNeed(ex);
    const LG = GL.L.length ? GL.L : [cur.c], iC = Math.max(
      0,
      LG.findIndex((c) => c.id === cur.c.id)
    ), xong2 = !het && !nx && cur.S.length > 0 && LG.every(xongChang), cho2 = het || hoi || nx ? null : A.hocCho(cur.c), keTiep2 = LG[iC + 1], bac = hoi ? null : bacCua(LG);
    const sap = !het && !!best && !best.wait && best.left <= 14;
    const tenDich = thay(chu("ownGoal", "Mục tiêu {kythi} {daura}"), { kythi: ex, daura: dich }), thi = A.examDateOf(ex);
    const mau = (A.EXAMS[ex] || {}).color || "", nhieu = !!mau && new Set(A.COURSES.filter((c) => c && c.owned).map((c) => c.exam)).size > 1;
    const FS = !het && !hoi && A.goalState && A.focusExam() === ex ? A.goalState.saved() : null, FR = FS && FS.exam === ex && String(FS.goal) === String(dich) && (FS.now || FS.tested) ? A.goalLeft(A.goalState.run(Object.assign(A.goalState.get(), { whenMode: "none" }))) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
      "section",
      {
        className: "g-own1 stack" + (nhieu ? " ex-on" : ""),
        "data-tour-at": "owned",
        "data-ex": ex,
        style: nhieu ? kieu2({ "--ex": mau }) : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            MoDau,
            {
              khongBe: true,
              cls: "hz-g" + (hoi ? "" : " hz-r" + (het || LG.length > 3 ? "" : " hz-ngan")) + (bac ? " hz-rs" : ""),
              tren: nhieu ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "ex-chip inline-flex items-center px-3 py-0.75 rounded-full bg-[color-mix(in_srgb,var(--ex)_16%,#fff)] text-[color-mix(in_srgb,var(--ex)_70%,#000)] text-17 font-extrabold tracking-[.03em] leading-[1.5]", children: ex }),
                hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: thay(chu("ownGoalX", "Mục tiêu {daura}"), { daura: dich }) })
              ] }) : hoi ? null : tenDich,
              ten: het ? t3("hzExpired") : nx && !hoi ? `${t3("hzLesson", { n: nx.no })} · ${nx.title}` : xong2 ? t3("hzGoalDone", { muc: dich }) : cur.S.length && !hoi ? t3(A.upcomingOf(cur.c.id).length ? "hzOpenDone" : "hzAllDone") : tenDich,
              phu: het ? `${A.courseDoneTx(cur.c)}. ${t3("hzExpiredS")}` : hoi ? null : `${thay(chu("ownStage", "Chặng {chang}"), { chang: A.changTen(cur.c) })} · ${A.courseDoneTx(cur.c)}`,
              hinh: bac ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(BacThang, { L: bac, dang: xong2 ? LG.length : iC }) : null,
              rong: hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                DuongTo,
                {
                  S: cur.S,
                  tong: A.courseTotalN(cur.c),
                  cur: nx,
                  thu: 8,
                  ma: cur.c.id,
                  dich: stg(cur.c).split(" ").pop() || "",
                  duoiDich: thi && cur.c.id === (GL.L[GL.L.length - 1] || {}).id ? t3("hzExam", { ngay: A.fmtDate(new Date(thi)) }) : keTiep2 && keTiep2.owned ? t3("ownNextLeg", { muc: ((A.COURSE_INFO || {})[keTiep2.id] || {}).to || keTiep2.target || "" }) : "",
                  nhan: A.courseDoneTx(cur.c),
                  link: (x) => A.url.lesson(x.id)
                },
                cur.c.id
              ),
              nut: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                het ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "btn b-r", "data-renew": top.id, children: chu("mapRenew", "Gia hạn") }) : nx && !hoi ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { className: "btn b-r", href: A.url.lesson(nx.id), children: [
                  t3(A.sessionStats(nx).started ? "hzGoOn" : "hzStart") + " ",
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next", s: 18 })
                ] }) : cho2 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-r", href: A.url.course(cho2.id), children: t3("sesSoonAltGo", cho2) }) : xong2 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { className: "btn b-r", href: A.url.khoThi(cur.c.exam), children: [
                  chu("heroDoneBtn", "Vào thi thử") + " ",
                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next", s: 18 })
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "btn b-o", href: A.url.course(cur.c.id), children: t3("hzAllSes") })
              ] })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "card pad g-own-info flex flex-col gap-3.5", children: [
            SG.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "g-own-st flex-col grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-2.5 max-759:grid-cols-[repeat(2,minmax(0,1fr))] max-759:gap-2", children: SG.map((x) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { className: "gl-ci", href: A.url.course(x.c.id), children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "gl-cit", children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: thay(chu("ownStage", "Chặng {chang}"), { chang: stg(x.c) }) }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: phuChang2(x) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "next", s: 16 })
            ] }, x.c.id)) }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "g-own-l2 flex flex-wrap items-center gap-y-3 gap-x-8 [&>span:not(.g-own-l)]:flex [&>span:not(.g-own-l)]:flex-col", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: chu("ownTerm", "Học tới ngày") }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { className: het || sap ? "c-exp" : void 0, children: sap ? `${toi2} · ${t3("ownLeft", { n: best.left })}` : toi2 })
              ] }),
              SG.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: chu("ownAll", "Cả lộ trình") }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: `${da}/${tong} bài` })
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "g-own-l flex flex-wrap gap-y-0.5 gap-x-3.5 mt-1", children: [
                het ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: sap ? "btn btn-sm b-o" : "b-link g-own-chg text-13 font-semibold ml-1.5 align-middle [background:none] [border:0] p-0 text-redI underline cursor-pointer", "data-renew": top.id, "data-tour-at": "goal-more", children: chu("ownMore", "Gia hạn") }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { className: "b-link g-own-chg text-13 font-semibold ml-1.5 align-middle [background:none] [border:0] p-0 text-redI underline cursor-pointer", href: A.url.goal ? A.url.goal(ex) : A.url.courses(), children: chu("ownGoalChg", "Đổi mục tiêu") }),
                A.startWhole(ex) && !hoi ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "b-link g-own-chg text-13 font-semibold ml-1.5 align-middle [background:none] [border:0] p-0 text-redI underline cursor-pointer", "data-stpick": ex, children: t3("stChange") }) : null
              ] })
            ] }),
            FR && FR.st === "thieu" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "g-own-sh flex gap-2 items-center mx-0 mt-3 mb-0 px-3 py-2.25 rounded-12 bg-card text-14 text-ink2 [&_svg]:flex-none", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Icon, { ve: "clock", s: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: t3("ownShort", { con: FR.conNgay, can: FR.canNgay }) })
            ] }) : null
          ] })
        ]
      }
    );
  }

  // man/trang-chu/TheChang.tsx
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var t4 = A.uiTx;
  var TO = {
    w: 800,
    h: 324,
    goc: 78,
    cur0: [100, 166],
    cur1: [128, 166],
    qua: [
      [30, 92],
      [42, 166]
    ],
    sau: [
      { p: [175, 114], nhan: "tren" },
      { p: [251, 126], nhan: "tren" },
      { p: [272, 204], nhan: "phai" },
      { p: [340, 246], co: true, nhan: "duoi" },
      { p: [408, 198], nhan: "phai" },
      { p: [416, 122], nhan: "trai" },
      { p: [484, 80], co: true, nhan: "tren" },
      { p: [555, 136], nhan: "phai" },
      { p: [628, 220], co: true, nhan: "duoi" }
    ],
    dich: [736, 166],
    uu: [6, 3, 8, 1, 5, 7, 2, 4, 0]
  };
  var NHO2 = {
    w: 350,
    h: 192,
    goc: 50,
    cur0: [60, 84],
    cur1: [70, 84],
    qua: [[20, 124]],
    sau: [
      { p: [110, 119], nhan: "duoi" },
      { p: [149, 91] },
      { p: [198, 50], co: true, nhan: "tren" },
      { p: [228, 88] },
      { p: [270, 138], co: true, nhan: "duoi" }
    ],
    dich: [318, 88],
    uu: [2, 4, 1, 3, 0]
  };
  var TO_CUOI = {
    w: 800,
    h: 324,
    goc: 520,
    cur0: [520, 112],
    cur1: [520, 112],
    qua: [
      [46, 158],
      [116, 108],
      [192, 122],
      [214, 200],
      [282, 240],
      [350, 194],
      [398, 122]
    ],
    sau: [
      { p: [664, 104], nhan: "tren" },
      { p: [660, 222], nhan: "duoi" }
    ],
    dich: [740, 196],
    uu: [0, 1]
  };
  var NHO_CUOI = {
    w: 350,
    h: 192,
    goc: 172,
    cur0: [172, 88],
    cur1: [172, 88],
    qua: [
      [22, 88],
      [64, 116],
      [110, 92]
    ],
    sau: [{ p: [226, 122], nhan: "duoi" }, { p: [272, 96] }],
    dich: [318, 104],
    uu: [0, 1]
  };
  var xong = (s) => !!s && A.sessionStats(s).done;
  var laMoc = (s) => {
    const T = t4("thcTen").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
    return !!s && s.title.split(/·| - /).some((x) => T.some((k) => x.trim().toLowerCase().startsWith(k)));
  };
  var cong = (L4) => L4.slice(1).reduce(
    (d, b, i) => {
      const a = L4[i], a0 = L4[i - 1] || a, b1 = L4[i + 2] || b, k = 5.4, s = (x) => x.toFixed(1);
      return `${d}C${s(a[0] + (b[0] - a0[0]) / k)} ${s(a[1] + (b[1] - a0[1]) / k)} ${s(b[0] - (b1[0] - a[0]) / k)} ${s(b[1] - (b1[1] - a[1]) / k)} ${b[0]} ${b[1]}`;
    },
    `M${L4[0][0]} ${L4[0][1]}`
  );
  var giua = (L4, i) => {
    const a = L4[i], b = L4[i + 1], a0 = L4[i - 1] || a, b1 = L4[i + 2] || b, f = (k) => (a[k] + b[k]) / 2 + 3 * (b[k] - a0[k] - b1[k] + a[k]) / (8 * 5.4);
    return [f(0), f(1)];
  };
  var chon = (H, ci, N, M) => {
    const con2 = N - 1 - ci;
    if (con2 < H.sau.length) {
      return H.uu.slice(0, Math.max(0, con2)).sort((a, b) => a - b).map((k, i2) => [ci + 1 + i2, H.sau[k]]);
    }
    let i = ci;
    return H.sau.map((o, k) => {
      const m = k === H.sau.length - 1 ? N - 1 : o.co ? M.find((x) => x > i && N - 1 - x >= H.sau.length - 1 - k) : void 0;
      i = m === void 0 ? i + 1 : m;
      return [i, o];
    });
  };
  var DAT = {
    tren: "left-1/2 bottom-full mb-2 [transform:translateX(-50%)]",
    duoi: "left-1/2 top-full mt-2 [transform:translateX(-50%)]",
    trai: "right-full top-1/2 mr-1.5 [transform:translateY(-50%)]",
    phai: "left-full top-1/2 ml-1.5 [transform:translateY(-50%)]"
  };
  function Duong2({ H: H0, c, nay, link, muc, className }) {
    const S = A.sessionsOf(c.id), N = Math.max(A.courseTotalN(c) || 0, S.length), to = H0 === TO, H = nay && N - 1 - nay.i <= 2 && nay.i >= 7 ? to ? TO_CUOI : NHO_CUOI : H0, ci = nay ? nay.i : Math.max(0, N - 1 - H.sau.length), M = S.map((s, i) => laMoc(s) ? i : -1).filter((i) => i >= 0), qua = H.qua.slice(-ci || H.qua.length).slice(ci ? 0 : H.qua.length), cur = qua.length ? H.cur1 : H.cur0, x0 = H.goc, dx = ([x, y]) => [Math.round(cur[0] + (x - x0) * (H.dich[0] - cur[0]) / (H.dich[0] - x0)), y], sau = chon(H, ci, N, M), het = !nay, truoc = qua.concat([cur]), diem = [cur].concat((H === TO || H === NHO2 ? H.sau : sau.map((x) => x[1])).map((o2) => dx(o2.p)), [H.dich]), dSau = cong(diem), nhay = sau.length === H.sau.length ? sau.flatMap(([i], k) => i - (k ? sau[k - 1][0] : ci) > 1 ? [giua(diem, k)] : []) : [];
    const o = (i, p, nhan) => {
      const s = S[i], la = !!nay && i === nay.i, ok = xong(s), moc = M.indexOf(i), tt = A.rdTen(s, i, la);
      const mau = la ? "w-11 h-11 text-19 font-extrabold bg-ac text-white [box-shadow:0_0_0_3px_var(--card),0_0_0_5px_var(--ac),0_0_0_14px_color-mix(in_srgb,var(--ac)_14%,transparent)]" : ok ? (to ? "w-8.5 h-8.5 text-15 " : "w-7.5 h-7.5 text-14 ") + "font-bold bg-grn text-white [box-shadow:0_0_0_3px_var(--card)] can-hover:hover:[transform:scale(1.12)]" : (to ? "w-8.5 h-8.5 text-15 " : "w-7.5 h-7.5 text-14 ") + "font-bold bg-card text-acI [box-shadow:0_0_0_2px_color-mix(in_srgb,var(--ac)_42%,var(--card))] can-hover:hover:[transform:scale(1.12)]";
      const lop = "grid place-items-center rounded-full no-underline leading-none [transition:transform_.12s] " + mau, ruot = la ? i + 1 : moc >= 0 && (nhan || ok) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "flag", s: 16 }) : ok ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "check", s: 18 }) : i + 1;
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { className: "absolute [transform:translate(-50%,-50%)]", style: kieu2({ left: p[0] / H.w * 100 + "%", top: p[1] / H.h * 100 + "%" }), children: [
        s && link ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: lop, href: link(s), "aria-label": tt, "data-rds": s.id, "aria-current": la ? "step" : void 0, children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: lop, "data-rds": s ? s.id : void 0, "data-rdt": s ? void 0 : tt, children: ruot }),
        moc >= 0 && !la && nhan && !(ok && nhan !== "tren" && nhan !== "duoi") ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "absolute w-max whitespace-nowrap rounded-8 bg-card px-2 py-0.5 text-12 font-semibold leading-[1.3] text-center text-ink2 pointer-events-none " + DAT[nhan], children: [
          t4("thcMoc", { n: moc + 1 }),
          nhan === "trai" || nhan === "phai" || !to ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}) : " · ",
          t4("hzLesson", { n: i + 1 })
        ] }) : null,
        la ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "absolute left-1/2 bottom-full mb-4 [transform:translateX(-50%)] flex items-center gap-1 w-max whitespace-nowrap rounded-8 bg-ac px-2.5 py-1 text-13 font-bold text-white pointer-events-none", children: [
          nay.nhan,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("i", { className: "absolute left-1/2 top-full -ml-1.5 w-3 h-1.5 bg-ac [clip-path:polygon(0_0,100%_0,50%_100%)]" })
        ] }) : null,
        la && to ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "absolute left-1/2 top-full mt-5 [transform:translateX(-50%)] flex items-center gap-2 w-max max-w-41 rounded-12 bg-card px-2.5 py-2 text-left [box-shadow:0_6px_18px_rgba(20,20,40,.1)] pointer-events-none", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "flex-none grid place-items-center w-8 h-8 rounded-8 bg-acT text-acI", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "sachMo", s: 18 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "min-w-0 grid", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "text-12 leading-[1.3] text-mute", children: t4("hzLesson", { n: i + 1 }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { className: "text-14 leading-[1.25] line-clamp-2", children: nay.ten })
          ] })
        ] }) : null
      ] }, i);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "relative w-full max-w-200 " + className, style: { aspectRatio: `${H.w} / ${H.h}` }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("svg", { className: "absolute inset-0 w-full h-full", viewBox: `0 0 ${H.w} ${H.h}`, fill: "none", strokeLinecap: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: dSau, stroke: `color-mix(in srgb,var(${het ? "--grn" : "--ac"}) 16%,var(--card))`, strokeWidth: to ? 26 : 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: dSau, stroke: `color-mix(in srgb,var(${het ? "--grn" : "--ac"}) 45%,var(--card))`, strokeWidth: "2", strokeDasharray: "6 7" }),
        qua.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("path", { d: cong(truoc), stroke: "color-mix(in srgb,var(--grn) 30%,var(--card))", strokeWidth: to ? 26 : 16 }) : null
      ] }),
      nhay.map((p, k) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { "data-nhay": "", className: "absolute [transform:translate(-50%,-50%)] rounded-full bg-card px-1 text-13 font-extrabold leading-[1] text-acI pointer-events-none", style: kieu2({ left: p[0] / H.w * 100 + "%", top: p[1] / H.h * 100 + "%" }), "aria-hidden": "true", children: "···" }, k)),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("ol", { className: "[list-style:none] m-0 p-0", "aria-label": t4("thcDuong", { muc }), children: [
        qua.map((p, k) => o(ci - qua.length + k, p)),
        o(ci, cur),
        sau.map(([i, x]) => o(i, dx(x.p), x.nhan)),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("li", { className: "absolute [transform:translate(-50%,-50%)]", style: kieu2({ left: H.dich[0] / H.w * 100 + "%", top: H.dich[1] / H.h * 100 + "%" }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "a",
            {
              className: "grid place-items-center rounded-full no-underline " + (to ? "w-13 h-13 " : "w-10 h-10 ") + (het ? "bg-card [box-shadow:0_0_0_3px_var(--grn)]" : "bg-card [box-shadow:0_0_0_2px_color-mix(in_srgb,var(--ac)_42%,var(--card))]"),
              href: A.url.course(c.id),
              "aria-label": `${t4(het ? "thcXong" : "thcDich")} ${muc}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(LogoDich, { s: to ? 36 : 28 })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "absolute left-1/2 bottom-full mb-2 [transform:translateX(-50%)] grid justify-items-center w-max whitespace-nowrap text-center leading-[1.3] pointer-events-none", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "text-13 text-ink2", children: t4(het ? "thcXong" : "thcDich") }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { className: to ? "text-17" : "text-14", children: muc })
          ] })
        ] })
      ] })
    ] });
  }
  function TheChang({ c, chao: chao2, ten, phu, nut, nay, link, tien }) {
    const muc = A.stageRange(c) || c.target || "", pt = A.courseProgress(c);
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "hz-c relative overflow-hidden rounded-28 max-640:rounded-22 [container-type:inline-size] [background:linear-gradient(120deg,color-mix(in_srgb,var(--ac)_2%,var(--card)),color-mix(in_srgb,var(--ac)_8%,var(--card)))]", "data-chang": c.id, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "grid items-center gap-x-6 px-9 py-8 [@container_(max-width:600px)]:px-4.5 [@container_(max-width:600px)]:py-5 [@container_(min-width:900px)]:grid-cols-[minmax(0,41fr)_minmax(0,59fr)] [@container_(min-width:900px)]:pr-5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "min-w-0 flex flex-col items-start gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "hz-k flex flex-wrap items-center gap-y-2 gap-x-2.5 font-bold text-15 text-acI", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { children: [
            chao2,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { "aria-hidden": "true", children: "👋" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Html, { h: A.titles ? A.titles.chip() : "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "m-0 font-extrabold text-[clamp(26px,3.5cqi,50px)] leading-[1.16] tracking-[-.02em] [overflow-wrap:anywhere]", children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "m-0 flex items-start gap-2 text-16 text-ink2 [&_svg]:flex-none [&_svg]:mt-0.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { ve: "sachMo", s: 20 }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: phu })
        ] }),
        tien ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "hz-tien w-full max-w-130 grid gap-1.5 mt-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "text-14 font-semibold text-ink2", children: `${A.courseDoneTx(c)} • ${t4("thcChang", { muc })}` }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex items-center gap-3.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "bar flex-1", role: "progressbar", "aria-valuenow": pt, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": A.courseDoneTx(c), children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("i", { className: "bg-grn", style: { width: pt + "%" } }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("span", { className: "text-14 text-ink2", children: [
              pt,
              "%"
            ] })
          ] })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "hz-a flex flex-wrap items-center gap-3 mt-2 max-640:w-full max-640:gap-2", children: nut })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Duong2, { H: TO, c, nay, link, muc, className: "[@container_(max-width:600px)]:hidden [@container_(min-width:900px)_and_(max-width:1077.98px)]:[zoom:.86] [@container_(max-width:899.98px)]:mt-4 [@container_(max-width:899.98px)]:mx-auto" }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Duong2, { H: NHO2, c, nay, link, muc, className: "mt-7 mx-auto max-w-105 [@container_(min-width:600.02px)]:hidden" })
    ] }) });
  }

  // man/trang-chu/TrangChu.tsx
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
  var t5 = A.uiTx;
  var chao = () => {
    const h = (/* @__PURE__ */ new Date()).getHours();
    return h < 4 ? "Chào buổi tối" : h < 11 ? "Chào buổi sáng" : h < 14 ? "Chào buổi trưa" : h < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  };
  var changDangHoc = () => {
    const ra = [A.findCourse(A.myCourse())].filter(Boolean);
    A.studyExams().forEach((e2) => {
      if (ra.some((c2) => c2.exam === e2)) return;
      const L4 = A.goalLegs(e2).L.filter((c2) => A.courseAccess(c2.id) === "on" && A.courseHasLessons(c2)), c = L4.find((x) => A.courseDoneN(x) < A.courseTotalN(x)) || L4[0];
      if (c) ra.push(c);
    });
    return ra.slice(0, 2);
  };
  var dangDo = (s) => {
    const i = A.sesAt(s), w = A.mistakes ? A.mistakes.count(s) : 0;
    return [
      i >= 0 ? t5("heroPart", { i: i + 1, n: s.parts.length, ten: s.parts[i].title || s.parts[i].name }) : "",
      w ? t5("heroWrong", { n: w }) : ""
    ].filter(Boolean).join(". ");
  };
  function HocTiep({ days }) {
    const st = A.store.get(), H = A.heroCta(), owns = A.COURSES.some((c2) => c2.owned), s = H.s, c = H.c;
    const nghi = H.mine && A.awayDays ? A.awayDays() : 0, nhanh = nghi >= 2 && !!s && !H.renew && !!A.openQs && !!c && c.exam === "VSTEP";
    const khac = H.mine && c ? [...new Set(A.COURSES.map((x) => x.exam))].flatMap((e2) => e2 === c.exam ? [] : A.goalLegs(e2).L).concat(A.COURSES).map((x) => x.owned && x.exam !== c.exam && A.courseAccess(x.id) === "on" ? { c: x, s: A.nextSession(x.id) } : null).find((x) => x && x.s && !A.sessionStats(x.s).done) : null;
    let phu = null;
    if (nhanh) phu = [H.href, t5("hzLesson", { n: s.no })];
    else if (H.pick && !H.c) phu = null;
    else if (khac && khac.s) phu = [A.url.lesson(khac.s.id), `${khac.c.exam}: Bài ${khac.s.no}`];
    else if (A.testExams(A.PRACTICE).length && H.href !== A.url.practice()) phu = [A.url.practice(), "Luyện tập"];
    const P = phu, nay0 = c ? dangDung(c, s, H.renew ? "thcDung" : H.mine ? H.started ? "thcNay" : "thcTiep" : "thcThu") : void 0, loiChao = `${chao()}, ${st.profile.name || "bạn"}`, ten = s ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      t5("hzLesson", { n: s.no }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("br", {}),
      s.title.replace(/ (a|an|the|và|I) /gi, " $1 ")
    ] }) : H.renew ? t5("hzExpired") : !owns && !H.mine ? t5("heroNewT") : c && nay0 === null ? t5("hzAllDone") : chu("heroTitle", "Hôm nay bạn học gì?"), duoi = (nhanh ? t5("hzBack", { n: nghi }) : s && H.started && H.mine && dangDo(s) || H.note) + (!nhanh && days != null && days >= 0 && H.mine && !owns ? t5("heroDays", { n: days }) : "") + ".", nut = /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      nhanh ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("a", { className: "btn b-r", "data-tour-at": "resume", href: A.url.drill("daily"), children: [
        t5("hzBack5") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { ve: "next", s: 18 })
      ] }) : (
        /* resume: bước tour nói về nút Học tiếp */
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("a", { className: "btn b-r", "data-tour-at": s ? "resume" : void 0, "data-renew": H.renew || void 0, href: H.href, children: [
          (s ? t5(H.started ? "hzGoOn" : "hzStart") : H.btn) + " ",
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { ve: "next", s: 18 })
        ] })
      ),
      P ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "btn b-o", href: P[0], children: P[1] }) : null
    ] });
    if (c && A.sessionsOf(c.id).length)
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        TheChang,
        {
          c,
          chao: loiChao,
          ten,
          phu: duoi,
          nut,
          nay: nay0 || null,
          link: (x) => A.url.lesson(x.id),
          tien: owns
        }
      );
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
      MoDau,
      {
        tourBe: "buddy",
        mood: H.renew ? "think" : "hi",
        tren: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: loiChao }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.titles ? A.titles.chip() : "" })
        ] }),
        ten,
        phu: duoi,
        nut,
        noi: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
          H.renew ? t5("hzExpSay") : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(CauBe, { kieu: "hi", hat: (/* @__PURE__ */ new Date()).getDate() }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "inline-block ml-1 font-bold text-acI", href: A.url.buddy(), children: t5("hzBuddy") })
        ] })
      }
    );
  }
  var dangDung = (c, s, k) => {
    const S = A.sessionsOf(c.id), b = s || S.find((x) => !A.sessionStats(x).done);
    if (!b) return S.length < A.courseTotalN(c) ? { i: S.length, nhan: t5("hzSoon"), ten: t5("hzSoon") } : null;
    const i = A.sesAt(b), p = i >= 0 ? b.parts[i] : null;
    return { i: S.findIndex((x) => x.id === b.id), nhan: t5(k), ten: p && (p.title || p.name) || b.title };
  };
  var kyMo = (D) => {
    const K2 = A.testExams(D), m = A.pickExam();
    return K2.includes(m) ? m : K2[0] || "VSTEP";
  };
  function DungThu() {
    const H = A.heroCta(), owns = A.COURSES.some((c) => c.owned), kyP = kyMo(A.PRACTICE), kyM = kyMo(A.MOCKS), soP = A.tryCount(kyP).p, soM = A.tryCount(kyM).m, conCau = A.mq && A.mq.freeLeft ? A.mq.freeLeft() : 1, coMentor = !!(A.mentor && A.mq && (A.mq.right().ok || A.mq.right().cho || A.mentor().pend));
    const L4 = [];
    if (soP) L4.push({ ve: "test", k: owns ? "fHomeAExp" : "fHomeA", s: "fHomeAS", g: "fHomeAG", href: A.url.kho(kyP), n: soP, ky: kyP });
    if (soM) L4.push({ ve: "timer", k: owns ? "fHomeBExp" : "fHomeB", s: "fHomeBS", g: "fHomeBG", href: A.url.khoThi(kyM), n: soM, ky: kyM });
    if (!owns && !coMentor && conCau) L4.push({ ve: "mentor", k: "fHomeD", s: "fHomeDS", g: "fHomeDG", href: A.url.mentor(), n: conCau });
    if (!L4.length) return null;
    const viet = (k, x) => t5(k, { n: x.n, ky: x.ky || "", chang: H.c ? A.courseName(H.c) : "" });
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "stack f-open", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: t5(owns ? "fHomeTExp" : "fHomeT") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "f-open-g grid [grid-auto-flow:column] [grid-auto-columns:minmax(0,1fr)] gap-4 max-860:[grid-auto-flow:row] max-860:gap-3", children: L4.map((x) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
        "a",
        {
          className: "card f-open-the flex flex-col p-5 rounded-20 text-ink no-underline [transition:box-shadow_.18s] can-hover:hover:[box-shadow:0_14px_30px_-18px_rgba(18,21,28,.35)] can-hover:[&:hover_.f-open-mt]:bg-ac can-hover:[&:hover_.f-open-mt]:text-white max-860:px-4 max-860:pt-3.5 max-860:pb-2.5",
          href: x.href,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "flex flex-col gap-3.5 max-860:flex-row max-860:items-center max-860:gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "gt-s-ic size-13 rounded-14 max-860:size-11 max-860:rounded-12", style: mauMuc(x.ve), children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { ve: x.ve, s: 26 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { className: "text-18 leading-[1.35] max-860:text-17", children: viet(x.k, x) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "mt-2 mb-4 text-15 leading-[1.55] text-mute max-860:mb-2.5", children: viet(x.s, x) }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "flex items-center justify-between gap-3 mt-auto pt-3.5 [border-top:1px_solid_var(--line)] text-15 font-bold text-acI max-860:pt-2", children: [
              viet(x.g, x),
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "f-open-mt grid place-items-center flex-none size-9 max-860:size-8 rounded-full bg-acT [transition:background_.18s,color_.18s]", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon, { ve: "toi", s: 17 }) })
            ] })
          ]
        },
        x.href
      )) })
    ] });
  }
  function ModuleThem() {
    const L4 = A.modDs(), ten = chu("mineMods", "Module luyện thêm"), phu = chu("mineModsSub", "Bạn làm thử ngay tại đây, hoặc mở module để học đủ bài.");
    if (!L4.length) return null;
    if (!A.hien("moduleThu")) return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.gModsRow(L4, ten) });
    const D = L4.slice(0, 3);
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(KhungThu, { h: () => A.gModsSection(D, ten, phu) }, D.map((M) => M.id).join() + phu);
  }
  function KhungThu({ h }) {
    const r = (0, import_react10.useRef)(null);
    if (!r.current) {
      const T = document.createElement("template");
      T.innerHTML = h();
      const e2 = T.content.firstElementChild;
      r.current = { __html: e2.innerHTML, cls: e2.className, id: e2.id, nhan: e2.getAttribute("aria-labelledby") || "" };
    }
    const { cls, id, nhan } = r.current;
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("section", { className: cls, id, "aria-labelledby": nhan, dangerouslySetInnerHTML: r.current });
  }
  var veLaiMentor = null;
  var daNghe = false;
  function useTrucMentor(ve) {
    (0, import_react10.useEffect)(() => {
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
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: hoi }),
      hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(HocTiep, { days }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.afiPickNote ? A.afiPickNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: owns && A.account().active.length ? A.expiryNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.tkNote ? A.tkNote(true) : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: owns || !A.hasAccount() ? "" : A.accountCard() }),
      A.hien("thu") ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DungThu, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.earlyBanner() }),
      !H.renew || days != null && days < 0 ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TheLoTrinh, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.examRegReminder() }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: A.todoTiles(A.homeMentor(HM)) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Html, { h: owns ? A.accountCard() : "" }),
      owns ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "sec-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { children: het ? t5(A.daLam() ? "homeMineExp" : "homeMineExp0") : chu("homeMine", "Chặng đang học") }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "muted", style: { fontSize: 14 }, href: A.url.courses(), children: "Xem tất cả" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "luoi grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))]", children: changDangHoc().map((c) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TheKhoa, { c }, c.id)) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ModuleThem, {})
    ] });
  }
  dangKy("home", () => ({ title: "Trang chủ", edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TrangChu, {}) }));

  // man/khoa-hoc/KhoaHoc.tsx
  var import_react14 = __toESM(require_react());

  // man/nen/mau-chang.ts
  var MAU_TRINH_DO = [
    { cot: "#9ADDAE", nen: ["#EBF6EE", "#E3F3E4"], nut: ["#13843C", "#166F33"], nhan: "#CEEBD5", vien: "#B5DDBF", chu: "#135F35" },
    { cot: "#FFA9CB", nen: ["#FFF0F7", "#FFEAF3"], nut: ["#DE2074", "#DE2074"], nhan: "#FDD5E6", vien: "#F6B9D3", chu: "#A32158" },
    { cot: "#A3C8FF", nen: ["#EDF6FF", "#DFF0FE"], nut: ["#1D4ED8", "#0277B5"], nhan: "#D0E4FC", vien: "#B2D1F2", chu: "#1D3693" },
    { cot: "#C9AEFF", nen: ["#F4EFFF", "#EAE1FF"], nut: ["#6B3BC9", "#5B2DB3"], nhan: "#E1D5FF", vien: "#CDBBF5", chu: "#4A2496" }
  ];
  var mauChang = (i) => MAU_TRINH_DO[i % MAU_TRINH_DO.length];

  // man/tu-van/BoTuVan.tsx
  var import_react13 = __toESM(require_react());

  // man/tu-van/chung.tsx
  var import_react11 = __toESM(require_react());
  var import_react_dom4 = __toESM(require_react_dom());
  var import_jsx_runtime15 = __toESM(require_jsx_runtime());
  var G = () => A.GOAL || {};
  var dien = (t9, V) => A.dien(t9, V);
  var so = (v) => String(Math.round(v * 100) / 100).replace(".", ",");
  var muot2 = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  function Chon({ q, ds, nay, tat, n, bam }) {
    const phu = ds.some((x) => x[2]), cot = n || (phu ? ds.length === 4 ? 2 : Math.min(3, ds.length) : Math.min(5, ds.length));
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      "div",
      {
        "data-cot": cot,
        className: "gl-opts gl-cards" + (phu ? " sub" : n ? " gl-moc" : ""),
        role: "radiogroup",
        style: kieu2({ "--n": cot }),
        children: ds.map(([v, ten, dong, nhan]) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "button",
          {
            type: "button",
            role: "radio",
            "data-gq": q,
            "data-gv": v,
            "aria-checked": String(nay) === String(v),
            disabled: !!(tat && tat(v)),
            onClick: (e2) => bam(String(v), e2.currentTarget),
            children: [
              ten,
              nhan ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", { className: "sh-best not-italic text-12 font-bold px-2 py-0.5 ml-1.5 rounded-full bg-grnT text-grnI [vertical-align:2px] whitespace-nowrap inline-flex items-center gap-1", children: nhan })
              ] }) : null,
              dong ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: dong }) : null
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
    const o = (0, import_react11.useRef)(null), [dangKeo, datKeo] = (0, import_react11.useState)(null), n = moc.length - 1, gan = moc.reduce((b, x, i2) => Math.abs(x - nay) < Math.abs(moc[b] - nay) ? i2 : b, 0), i = dangKeo === null ? gan : Math.min(n, dangKeo), viec = (0, import_react11.useRef)({ moc, tha, keo });
    (0, import_react11.useLayoutEffect)(() => {
      viec.current = { moc, tha, keo };
    });
    const daCo = (0, import_react11.useRef)(gan);
    (0, import_react11.useLayoutEffect)(() => {
      if (daCo.current === gan) return;
      daCo.current = gan;
      datKeo(null);
    }, [gan]);
    (0, import_react11.useLayoutEffect)(() => {
      const r = o.current, vao = () => (0, import_react_dom4.flushSync)(() => {
        datKeo(+r.value);
        if (viec.current.keo) viec.current.keo(viec.current.moc[+r.value]);
      }), xong2 = () => {
        const v = viec.current.moc[+r.value];
        (0, import_react_dom4.flushSync)(() => {
          datKeo(null);
          if (viec.current.tha) viec.current.tha(v);
        });
      };
      r._keo = 1;
      r.addEventListener("input", vao);
      r.addEventListener("change", xong2);
      return () => {
        r.removeEventListener("input", vao);
        r.removeEventListener("change", xong2);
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
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-sl flex flex-col gap-1.5 max-w-[520px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-slh flex flex-wrap items-baseline gap-y-1 gap-x-3", children: [
        truoc,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("output", { className: "gl-slv text-17 font-semibold text-ink", htmlFor: "gl-r-" + q, id: "gl-o-" + q, children: chu2(moc[i]) }),
        goiY ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("small", { className: "inline-flex items-center gap-1.5 text-13 text-grnI [&_i]:w-2.5 [&_i]:h-2.5 [&_i]:rounded-[50%] [&_i]:bg-grn", children: [
          qua ? null : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", {}),
          qua ? `Cần hơn ${chu2(moc[n])}` : `App gợi ý ${chu2(Math.round(goiY * 4) / 4).split(" · ")[0]}`
        ] }) : null,
        sau
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "relative", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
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
        goiY && !qua ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", { className: "absolute top-[50%] w-3 h-3 mr-0 -ml-1.5 -mt-1.5 mb-0 rounded-[50%] bg-grn [box-shadow:0_0_0_2px_var(--card)] pointer-events-none", style: { left: `calc(13px + (100% - 26px) * ${cho2(goiY) / 100})` } }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "gl-ticks relative h-4.5 mx-3.25 my-0 text-12 text-faint [&_span]:absolute [&_span]:[transform:translateX(-50%)] [&_span]:whitespace-nowrap", "aria-hidden": "true", children: vach.map(([v, t9]) => {
        const x = cho2(v);
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: x <= 0 ? "l" : x >= 100 ? "r" : "", style: { left: x + "%" }, children: [
          t9.replace(" ★", ""),
          t9.includes("★") ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", { children: " ★" }) : null
        ] }, v);
      }) }),
      sao.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "gl-sao m-0 text-12 text-[color:var(--muted)]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", { "aria-hidden": "true", children: "★" }),
        " ",
        A.uiTx("moStar"),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "vh", children: ": " + sao.join(", ") })
      ] }) : null
    ] });
  }
  var khaNang = (R) => A.goalOdds(R, G(), !!(A.selling && A.selling()));
  function DongKhaNang({ ten, n, on }) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-or grid grid-cols-[1fr_auto] gap-y-1 gap-x-3 items-baseline mt-2.5 text-14 [&>b]:text-17 [&.on>b]:text-22 [&.on>b]:text-grnI" + (on ? " on" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: n + "%" }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", { className: "gl-meter block h-2.5 [border-radius:99px] bg-soft overflow-hidden mx-0 mt-1 mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { style: { width: n + "%" } }) })
    ] });
  }
  function KhaNangDat({ R }) {
    const O3 = khaNang(R);
    if (!O3) return null;
    const T = O3.tx;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-odds grid-cols-[auto_minmax(0,1fr)] gap-4 items-center max-559:grid-cols-[minmax(0,1fr)] block mx-0 mt-4 mb-0 px-4 py-3.5 rounded-14 bg-soft2 [&_li]:flex [&_li]:gap-2", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("h3", { children: [
        T.t,
        O3.mode === "pct" && O3.tam ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", { className: "tag t-amb", children: T.tam })
        ] }) : null
      ] }),
      T.late ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "gl-hint", children: T.late }) : null,
      O3.mode === "help" ? O3.helps.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("ul", { children: O3.helps.map((h) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve: "check", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: h })
      ] }, h)) }) : null : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(DongKhaNang, { ten: T.app, n: O3.app }),
        O3.names.length ? O3.plus > 0 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(DongKhaNang, { ten: T.add, n: O3.all, on: true }) : O3.helps.map((h) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "gl-hint", children: h }, h)) : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "gl-hint", children: T.note })
      ] })
    ] });
  }
  var moNguoiDay = (gv) => {
    if (!A.auth || !A.auth.guest) return A.showShop(gv ? "gv" : "mentor");
    if (gv && A.nguoiKy("gv").length) return void (A.loc.hash = "#/giao-vien-1-1");
    A.loc.hash = A.url.courses();
    setTimeout(() => {
      const o = document.querySelector('[data-tour-at="mentor-giao-vien"]');
      if (o) scrollTo(0, o.getBoundingClientRect().top + scrollY - 76);
    }, 250);
  };
  function KhuyenChonGoi({ K: K2, doi: doi2, hoanTac, dan }) {
    const X2 = G().text || {}, N = K2.nguoi, mot = N && N.kind === "tutor" ? N : null;
    const than = (o) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Html, { h: A.knIcon(o.ic || "") }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: o.t }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: o.s })
      ] }),
      o.dk ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("i", { children: o.dk }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve: "next", s: 16 })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-kn p-4 rounded-16 bg-soft2 max-480:p-3.5", "data-kn": K2.st, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { children: K2.t }) }),
      K2.s ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "mx-0 mt-2 mb-0 text-15 leading-[1.5]", children: K2.s }) : null,
      hoanTac ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "gl-kn-u flex items-center gap-1.5 mx-0 mt-2.5 mb-0 text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Icon, { ve: "check", s: 14 }),
        " " + X2.knDone + " ",
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "b-link", "data-gundo": "", onClick: (e2) => hoanTac(e2.currentTarget), children: X2.knUndo })
      ] }) : null,
      K2.opts.length || mot ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h3", { children: K2.optT || X2.knOptT }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-kn-o flex flex-col gap-2 [&_button:active]:[transform:scale(.99)] [&_svg]:flex-none [&_svg]:text-mute", children: [
          K2.opts.map((o) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", "data-kno": "", onClick: (e2) => doi2(o.set, e2.currentTarget), children: than(o) }, o.t)),
          mot ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", "data-knn": "tutor", "data-tvgv": "", onClick: () => moNguoiDay(true), children: than({ t: mot.t, s: mot.s, dk: mot.tag, ic: mot.ic }) }) : null
        ] })
      ] }) : null,
      N && N.kind === "note" ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "tv-dan", children: N.s }) : mot ? null : dan
    ] });
  }
  var coTheTocDo = (R) => A.goalState.paceList(R).length > 0;
  function TheTocDo({ S: tl, R, gan, chon: chon2, dat }) {
    const [mo, datMo] = (0, import_react11.useState)(false), GS = A.goalState, L4 = GS.paceList(R);
    if (!L4.length) return null;
    const g = G(), X2 = g.text || {}, HE = A.goalHead(R, g, A.goalSoon(R)), SAY = A.goalSay(R, g), hoi = GS.paceAsk(tl, R), on = hoi ? hoi.id : R.pace;
    const toi2 = R.speeds.find((s) => s.id === R.dangSp), gon4 = !mo && !hoi && !!toi2 && R.pace === R.dangSp && R.speeds.every((s) => s.cls || s.id === toi2.id || s.gio > toi2.gio * 1.5);
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-paces mt-5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h3", { id: "gl-pt", children: gon4 ? X2.paceT1 : X2.paceT }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { role: "radiogroup", "aria-labelledby": "gl-pt", className: HE.cot.can ? "" : "mot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "gl-pcot grid grid-cols-[20px_minmax(0,1fr)_84px_92px] gap-x-3 items-center m-0 px-4 py-0 text-13 leading-[1.35] text-mute max-480:grid-cols-[20px_minmax(0,1fr)_66px_86px] max-480:gap-x-2 max-480:pl-3 max-480:pr-3 max-389:grid-cols-[18px_minmax(0,1fr)_60px_84px] max-389:gap-x-1.5 max-389:pl-2.5 max-389:pr-2.5 [&_span]:text-right [&_span:first-child]:[grid-column:1/3]", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {}),
          HE.cot.can ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: HE.cot.can }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { children: HE.cot.lau })
        ] }),
        (g.paceOptions || []).filter((o) => !gon4 || o[0] === on).map((o) => {
          const p = L4.find((x) => x.id === o[0]), n = HE.so(o[0]);
          return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            "button",
            {
              type: "button",
              role: "radio",
              ...{ [gan]: "pace" },
              "data-gv": o[0],
              "aria-checked": on === o[0],
              disabled: !p,
              onClick: (e2) => chon2(o[0], e2.currentTarget),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "gl-ph flex flex-wrap items-center gap-y-1.5 gap-x-2 [&_b]:whitespace-nowrap", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: o[1] }),
                  SAY.rec === o[0] ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("em", { className: "text-13 font-semibold not-italic text-grnI whitespace-nowrap", children: X2.advTag || "App gợi ý" }) : null
                ] }),
                n && HE.cot.can ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "gl-pso text-[15.5px] font-semibold text-right [font-variant-numeric:tabular-nums] max-480:text-[14.5px] max-389:text-[13.5px] max-389:tracking-[-.01em]" + (n.nang ? " nang" : ""), children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "vh", children: HE.cot.can + " " }),
                  n.can
                ] }) : null,
                n ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "gl-pso text-[15.5px] font-semibold text-right [font-variant-numeric:tabular-nums] max-480:text-[14.5px] max-389:text-[13.5px] max-389:tracking-[-.01em]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "vh", children: HE.cot.lau + " " }),
                  n.lau
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: p ? p.sub : (g.paceWhy || {})[o[0]] || "" }),
                p && p.needLine ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { className: "gl-need", children: p.needLine }) : null
              ]
            },
            o[0]
          );
        })
      ] }),
      gon4 ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "b-link [border:0] px-0 py-2.5 min-h-11 [font-family:inherit] cursor-pointer underline [text-underline-offset:3px]", "data-gpmore": "", onClick: () => datMo(true), children: X2.paceMore }) : R.dangSp ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "gl-hint", children: X2.doiNhip }) : null,
      !hoi && tl.hpdUp && tl.hpdUp === +R.hpd && tl.pace === R.pace ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "gl-hint", role: "status", children: dien(X2.paceUp, { toithieu: A.goalHm(tl.hpdUp) }) }) : null,
      hoi ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "gl-alt flex flex-wrap gap-3 items-center mt-4.5 px-3.5 py-3 rounded-14 bg-soft2 text-14 gl-pask", role: "group", "aria-label": X2.paceAskT || "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: X2.paceAskT || "Bạn đã có điểm đủ mức này chưa?" }),
          " " + dien(X2.paceAsk, hoi.V)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "btn btn-sm b-r", "data-gpok": hoi.id, onClick: (e2) => dat(hoi.id, e2.currentTarget), children: X2.paceYes || "Mình đủ điểm" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-gpok": "mid", onClick: (e2) => dat("mid", e2.currentTarget), children: dien(X2.paceNo || "Chưa có điểm, học {thuong}", hoi.V) })
        ] })
      ] }) : null
    ] });
  }
  function CauSaiKiemTra({ ds, ans }) {
    const W = ds.map((q, i) => ({ q, i, a: ans[i] })).filter((x) => x.a != null && +x.a !== +x.q.a);
    if (!W.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("details", { className: "gt-wrong mx-0 my-2.5 text-left [&_summary]:cursor-pointer [&_summary]:font-semibold [&_summary]:px-0 [&_summary]:py-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("summary", { children: A.uiTx("gtWrong", { n: W.length }) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("ol", { children: W.map((x) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("li", { value: x.i + 1, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { children: x.q.q }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "muted", children: [
          A.uiTx("gtPicked") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("s", { children: x.q.o[x.a] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { children: [
          A.uiTx("gtRight") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: x.q.o[x.q.a] })
        ] })
      ] }, x.i)) })
    ] });
  }
  function LopCapToc({ R, doi: doi2 }) {
    const LP = R.lop, TX = G().text || {};
    if (!LP) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "sh-list mt-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("label", { className: "sh-opt gl-add max-560:flex-wrap" + (R.pace === "lop" ? " on" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("input", { type: "checkbox", "data-glop": "", checked: R.pace === "lop", onChange: (e2) => doi2(e2.currentTarget.checked, e2.currentTarget) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "sh-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: TX.lopT }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: [dien(TX.lopS, { buoi: LP.sessions, tuan: A.lauTx(LP.weeks), phut: LP.selfMin }), (G().paceNeed || {})[LP.cid] && dien(TX.paceNeedLine, { dauvao: G().paceNeed[LP.cid] }) + "." || ""].filter(Boolean).join(" ") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "sh-price", children: LP.fee ? A.money(LP.fee) : "Được tư vấn" })
    ] }) });
  }

  // man/tu-van/khung.tsx
  var import_react12 = __toESM(require_react());
  var import_jsx_runtime16 = __toESM(require_jsx_runtime());
  function KhungKetQua({ phan, gia: gia2, hai, tenGia }) {
    const [chon2, datChon] = (0, import_react12.useState)(""), L4 = phan.filter((x) => !!x), X2 = G().text || {}, nay = chon2 === "gia" || L4.some((x) => x.id === chon2) ? chon2 : L4[0].id, nut = (id, ten) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", role: "radio", "data-tv": id, "aria-checked": nay === id, onClick: () => datChon(id), children: ten }, id);
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tv-khung" + (hai ? " tv-hai" : ""), "data-the": nay, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "tv-doc", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "sh-seg tv-the", role: "radiogroup", "aria-label": X2.tabNhan, children: [
          L4.map((x) => nut(x.id, x.ten)),
          nut("gia", tenGia || X2.tabGia || "Học phí")
        ] }),
        L4.map((x) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "tv-p" + (x.id === nay ? " on" : ""), "data-p": x.id, children: x.than }, x.id))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "tv-gia", children: gia2 })
    ] });
  }
  function DanNguoiDay({ R, viSao }) {
    if (R.cls || !A.k1On(A.TUTOR, R.exam)) return null;
    const X2 = G().text || {};
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "tv-dan", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tv-dl", children: (viSao || X2.danTx) + " " }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "b-link", "data-tvday": "", onClick: () => moNguoiDay(), children: X2.danBtn })
    ] });
  }

  // man/tu-van/BoTuVan.tsx
  var import_jsx_runtime17 = __toESM(require_jsx_runtime());
  var TV = () => A.tuVan;
  var X = () => G().text || {};
  function KiemTra({ ex, trang, lam, dung }) {
    const D = TV().de, v = D.nay(ex), T = G().test || {}, QS = D.cau(v), BO = D.bo(ex), de = BO.find((x) => x.id === v.set), n = Object.keys(v.ans).length;
    const thay2 = () => {
      setTimeout(() => {
        const x = [...document.querySelectorAll(".gl-tres, .gl-tq")].find((e2) => e2.offsetParent);
        if (x && x.getBoundingClientRect().top < 70) x.scrollIntoView({ behavior: muot2(), block: "center" });
      }, 30);
      if (trang) setTimeout(() => scrollTo(0, 0), 0);
    };
    if (v.done) {
      const L4 = D.muc(v);
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-tres", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "check", s: 13 }),
          ` Đúng ${D.dung(v)}/${QS.length} câu`
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { children: dien(T.resTitle || "Bạn nên bắt đầu từ mức {muc}", { muc: L4[1] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "muted", children: T.resNote || "App ước tính từ bài ngắn về ngữ pháp, từ vựng và đọc, chưa có phần nghe, nói, viết. Nếu muốn chắc hơn, bạn làm một đề Thi thử đủ 4 kỹ năng nhé." }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CauSaiKiemTra, { ds: QS, ans: v.ans }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-acts flex flex-wrap gap-2.5 mt-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-r", "data-gtuse": L4[0], onClick: () => dung(L4[0]), children: T.useBtn || "Dùng kết quả này" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
            "button",
            {
              type: "button",
              className: "btn b-o",
              "data-gtredo": "",
              onClick: (e2) => lam(e2.currentTarget, () => {
                D.moi(ex, v.set);
                thay2();
              }),
              children: BO.length > 1 ? T.redoBtn || "Làm đề khác" : T.redoOne || "Làm lại"
            }
          )
        ] })
      ] });
    }
    const rieng = String(de && de.exam || "").toUpperCase() === ex.toUpperCase(), da = `Đã làm ${n}/${QS.length} câu`;
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: trang ? "gl-intro" : "muted gl-tintro mx-0 mt-1 mb-1.5 text-14", children: [
        dien(T.intro, { n: QS.length, phut: T.minutes || 5 }),
        BO.length > 1 && rieng ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tag t-gray", children: dien(T.setTag || "Đề {so}/{tong}", { so: BO.indexOf(de) + 1, tong: BO.length }) })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("ol", { className: "gl-tq [list-style:none] m-0 p-0 grid gap-3" + (trang ? "" : " in"), children: QS.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("li", { className: trang ? "card pad" : "px-0 py-3 [border-top:1px_solid_var(--line)] first:[border-top:0]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: i + 1 + "." }),
          " " + q.q
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-opts", role: "radiogroup", "aria-label": "Câu " + (i + 1), children: q.o.map((o, j) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "button",
          {
            type: "button",
            role: "radio",
            "data-gt": i,
            "data-gtv": j,
            "aria-checked": v.ans[i] === j,
            onClick: (e2) => lam(e2.currentTarget, () => {
              v.ans[i] = j;
              D.luu(v);
            }),
            children: o
          },
          j
        )) })
      ] }, i)) }, v.set),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-tbar sticky bottom-3 flex justify-between items-center gap-3 mt-3.5 max-1023:bottom-[calc(8px_+_var(--tabh,0px))] max-1023:z-5" + (trang ? " card pad" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: da }),
        trang ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "vh", "aria-live": "polite", children: da }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "button",
          {
            type: "button",
            className: "btn " + (n < QS.length ? "b-o" : "b-r"),
            "data-gtdone": "",
            disabled: n < QS.length,
            onClick: (e2) => lam(e2.currentTarget, () => {
              v.done = true;
              D.luu(v);
              thay2();
            }),
            children: T.doneBtn || "Xem kết quả"
          }
        )
      ] })
    ] });
  }
  function TrinhDo({ M, R, B, lam, xong: xong2 }) {
    const S = M.S, T = G().test || {}, ex = R.exam, LD = A.goalState.ladder(ex), bac = (x) => LD.findIndex((l) => l[0] === x), coDe = TV().de.co(ex);
    if (S.nowMode === "test")
      return B.cho === "kiem-tra" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "muted max-1023:hidden", children: T.sideNote || "Bạn làm bài ở khung bên phải, làm xong là có gợi ý ngay." }),
        S.tested ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn btn-sm b-o mx-0 mt-1.5 mb-0", "data-gtkeep": "", onClick: (e2) => lam(e2.currentTarget, () => M.giuKetQuaCu()), children: T.keepBtn || "Giữ kết quả cũ" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-tin hidden max-1023:block max-1023:w-full max-1023:mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(KiemTra, { ex, lam, dung: (m) => {
          lam(null, () => M.dungKetQua(m));
          xong2("now");
        } }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-wrap gap-2.5 items-center p-3 rounded-12 bg-soft2 text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "check", s: 13 }),
          " Kết quả: " + (LD.find((l) => l[0] === S.tested) || [, S.tested])[1]
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-gtagain": "", onClick: (e2) => lam(e2.currentTarget, () => M.lamLaiKiemTra()), children: T.againBtn || "Làm lại bài kiểm tra" })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        Chon,
        {
          q: "now",
          ds: LD.filter((l) => !B.biet.dich || bac(R.goal) < 0 || bac(l[0]) < bac(R.goal) || B.biet.nay && l[0] === R.now).map((l) => [l[0], l[1]]),
          nay: B.biet.nay ? R.now : "",
          bam: (v, nut) => {
            lam(nut, () => M.traLoi("now", v));
            xong2("now");
          }
        }
      ),
      coDe ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "gx-test gl-testc mt-2.5 pr-3.5 pl-2.5 py-2.5 gap-3 min-h-14 [&_b]:text-15 [&_b]:leading-[1.35] [&_small]:mt-0.25 [&_small]:text-mute", "data-gq": "nowMode", "data-gv": "test", onClick: (e2) => lam(e2.currentTarget, () => M.traLoi("nowMode", "test")), children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "gx-test-ic flex-none w-11 h-11 rounded-12 bg-card grid place-items-center text-redI", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "test", s: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: S.tested ? T.redoBtn || "Làm đề khác" : T.cardT || "Chưa chắc trình độ?" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: dien(T.cardS, { n: TV().de.cau(M.de()).length, phut: T.minutes || 5 }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "next", s: 18 })
      ] }) : null,
      coDe && (G().hint || {}).now ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "gl-hint tinh", children: (G().hint || {}).now }) : null
    ] });
  }
  var them = (L4, v) => (v > 0 && !L4.includes(v) ? L4.concat(v) : L4).sort((a, b) => a - b);
  function NgayThi({ M, lam, xong: xong2 }) {
    const S = M.S, g = G(), moc = them((g.whenWeeks || [4, 8, 13, 26]).map(Number).filter((x) => x > 0), S.whenMode === "range" ? +(S.when || 0) : 0), con2 = TV().tuan(S);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        Chon,
        {
          q: "whenPick",
          ds: moc.map((w) => [w, A.goalWhenTx(w)]).concat([["date", g.whenDate || "Chọn ngày"], ["none", g.whenNone || "Chưa có lịch"]]),
          nay: S.whenMode === "range" ? +(S.when || 0) : S.whenMode || "",
          n: 3,
          bam: (v, nut) => {
            lam(nut, () => M.traLoi("whenPick", v));
            if (v !== "date") xong2("when");
          }
        }
      ),
      S.whenMode === "date" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "input",
          {
            type: "date",
            className: "text-16 min-h-11 px-3 py-0 rounded-12 border-[1.5px] border-line bg-card text-ink max-w-65",
            id: "gl-date",
            value: S.date || "",
            min: A.today(),
            "aria-label": "Ngày thi",
            onChange: (e2) => {
              const o = e2.currentTarget;
              lam(o, () => M.ngayThi(o.value));
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "gl-hint" + (S.date && con2 >= 0 ? " tinh" : ""), children: !S.date ? "Chọn ngày thi bạn đã đăng ký." : con2 < 0 ? "Ngày này đã qua, bạn chọn lại ngày thi sắp tới nhé." : `Còn khoảng ${A.goalWhenTx(con2)} tới ngày thi.` })
      ] }) : S.whenMode === "none" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "gl-hint tinh", children: "App tính theo số giờ bạn chọn và để dành sẵn thời gian ôn. Khi có ngày thi, bạn quay lại chọn để app tính sát hơn." }) : (g.hint || {}).when ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "gl-hint tinh", children: (g.hint || {}).when }) : null
    ] });
  }
  var chang = (R, c) => TV().chang(c.id, c.id === (R.courses[0] || {}).id ? R.nowFrom : "");
  function SoThang({ tre, M, R, lam, coLoiKhuyen }) {
    const P = R.plan || {}, co = R.courses.filter((c) => c.owned).map((c) => chang(R, c)), dangCo = co.join(", ");
    const nutToiUu = R.own ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-optrow flex items-center gap-2 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gbest": "", onClick: (e2) => lam(e2.currentTarget, () => M.theoGoiY()), children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "sparkle", s: 14 }),
      " " + (X().optBtn || "Theo gợi ý tối ưu")
    ] }) }) : null;
    if (R.byMonth && !R.cls) {
      const MX = R.plans.length, MS = Array.from({ length: MX }, (_, i) => i + 1), m = P.months || R.needMonths, gia2 = (x) => TV().giaThang(x, R.exam, R.goal), E = P.early && A.early(), uuDai = A.campLine(m, R.exam, gia2, "months", R.goal, false, R.needMonths), hienUuDai = !!uuDai && (!coLoiKhuyen || A.campLive(R.exam).length > 0 || m === R.sugMonths && !/camp-l trong/.test(uuDai)), N = A.moNeedOf(R);
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          ThanhKeo,
          {
            q: "months",
            moc: MS,
            nay: m,
            chu: (x) => x + " tháng",
            nhan: "Số tháng học",
            vach: A.moMarks(MS, "tháng"),
            goiY: tre ? void 0 : R.sugMonths,
            tha: (x) => lam(null, () => M.goi("mo:" + x))
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "gl-note", children: [
          coLoiKhuyen ? A.endLine(R.exam, m, A.moHet(R, m, A.UI_TEXT.gxMoEnd, A.UI_TEXT.gxMoEndT)) : A.moFit(m, N) || A.moTier(),
          E ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: ` ${E.label}: giảm thêm ${E.moPct}% (${A.money(P.pre || 0)} còn ${A.money(P.price || 0)}).` }) : null
        ] }),
        hienUuDai ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: uuDai }) : null,
        nutToiUu
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      R.cls ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "sh-list", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "sh-opt on", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "sh-tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: ((A.UI_TEXT || {}).gfClsT || "Lớp cấp tốc") + " " + TV().tenMuc(R.cls.cid) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: `${R.courses[0].sessions} buổi trực tuyến có giáo viên, ${R.perWeek} buổi mỗi tuần, tự học thêm ${R.cls.selfMin} phút mỗi ngày` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "sh-price", children: R.cls.fee ? A.money(R.cls.fee) : "Được tư vấn" })
      ] }) }) : R.done ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-note", children: (X().doneT || "Bạn đã học hết các bài của chặng này") + ", không cần mua thêm." }) : !R.plans.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-note", children: `Bạn đã có đủ phần lộ trình ${dangCo} nên không cần mua thêm. Nếu muốn học xong sớm hơn, bạn chọn thêm cách ở phần gợi ý.` }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        co.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-note", style: { margin: "0 0 8px" }, children: `Đã có phần lộ trình ${dangCo} nên app không tính tiền phần này.` }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "sh-list", children: R.plans.map((p) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("label", { className: "sh-opt" + (P.id === p.id ? " on" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("input", { type: "radio", name: "gl-plan", "data-gplan": p.id, checked: P.id === p.id, onChange: (e2) => lam(e2.currentTarget, () => M.goi(p.id)) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "sh-tx", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("b", { children: [
              p.bundle ? A.planName((A.APP_PLANS || []).find((x) => x.id === p.id), R.exam) : (p.n > 1 ? p.n + " khóa lẻ " : "Khóa lẻ ") + p.months + " tháng",
              p.id === R.suggestedPlan ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("i", { className: "sh-best not-italic text-12 font-bold px-2 py-0.5 ml-1.5 rounded-full bg-grnT text-grnI [vertical-align:2px] whitespace-nowrap inline-flex items-center gap-1", children: "App gợi ý" })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: p.bundle ? `Cả lộ trình ${R.exam}, hạn chung ${p.months} tháng` : `${p.n > 1 ? "Mỗi khóa hạn riêng " : "Hạn "}${p.months} tháng` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "sh-price", children: A.money(p.price) })
        ] }, p.id)) })
      ] }),
      nutToiUu
    ] });
  }
  function CacCau({ M, R, B, lam, cau, xong: xong2 }) {
    const g = G(), Q = g.q || {}, H = g.hint || {}, S = M.S, GS = A.goalState, LD = GS.ladder(R.exam), bac = (x) => LD.findIndex((l) => l[0] === x), XS = TV().kyThi(), tran = +(g.mHpdCap || 0) > 0 ? +g.mHpdCap : 3, gio = them((g.hpdOptions || [0.5, 1, 1.5, 2, 3]).map(Number).filter((x) => x > 0 && x <= tran), +(S.hpd || 0)), tl = (q) => (v, nut) => {
      lam(nut, () => M.traLoi(q, v));
      if (q !== "nowMode") xong2(q);
    };
    const L4 = [
      [
        Q.exam,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          XS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Chon, { q: "exam", ds: XS.map((e2) => [e2, e2]), nay: R.exam, bam: tl("exam") }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: R.exam }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.afiNote ? A.afiNote(R.exam) : "" })
        ] })
      ],
      [
        Q.goal,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-pick flex flex-col gap-2.5", children: [
          TV().de.co(R.exam) && S.nowMode === "test" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "sh-seg", role: "radiogroup", children: [
            ["self", "Tự chọn"],
            ["test", "Làm bài kiểm tra"]
          ].map(([v, t9]) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", role: "radio", "data-gq": "nowMode", "data-gv": v, "aria-checked": S.nowMode === v, onClick: (e2) => tl("nowMode")(v, e2.currentTarget), children: t9 }, v)) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TrinhDo, { M, R, B, lam, xong: xong2 })
        ] })
      ],
      [
        Q.when,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-pick flex flex-col gap-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(NgayThi, { M, lam, xong: xong2 }) })
      ],
      [
        Q.hpd,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Chon, { q: "hpd", ds: gio.map((h) => [h, A.goalHpdTx(h)]), nay: +(S.hpd || 0), n: gio.length > 5 ? 3 : 5, bam: tl("hpd") }),
          H.hpd ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { className: "gl-hint tinh", children: dien(H.hpd, { ngay: R.days }) }) : null
        ] })
      ]
    ];
    return L4.map(([ten, than], i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-q" + (i === cau ? " nay" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h3", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: i + 1 }),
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
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-road relative flex gap-0.75 h-11.5 rounded-10 overflow-hidden", children: [
        D.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-s-" + x.cls, style: { flex: `0 0 calc(${pt(x.w)} - 3px)` }, title: x.t + ": " + x.d, children: x.w / span > 0.18 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: x.t }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: x.d })
        ] }) : null }, i)),
        R.W ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("i", { className: "absolute top-0 bottom-0 w-0.5 bg-ink", style: { left: `calc(${pt(R.W)} - 1px)` } }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-axis relative h-5 mt-1 text-12 text-faint [&_span]:absolute [&_span]:left-0 [&_span]:whitespace-nowrap", children: [
        R.W && R.W / span < 0.45 ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "Hôm nay" }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          "span",
          {
            className: "gl-end" + (R.W ? " gl-ex" : ""),
            style: R.W && R.W / span <= 0.8 ? R.W / span < 0.2 ? { left: 0 } : { left: pt(R.W), transform: "translateX(-50%)" } : { right: 0 },
            children: R.W ? "Thi · " + A.goalWhenTx(R.W) + " nữa" : "Xong · " + A.lauR(R)
          }
        )
      ] })
    ] });
  }
  var IcLienHe = () => A.muaOn() ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "chat", s: 18 }),
    " "
  ] });
  function KetQuaTuVan({ M, R, lam, nhan }) {
    const KN = A.goalState.khuyen(M.S), muaTx = !A.muaOn() ? A.uiTx("tvBtn") : R.cls ? "Đăng ký lớp" : (R.plan || {}).months ? A.uiTx("gxBuy", { thang: R.plan.months }) : "Mua gói này", muaDuoc = !!(R.cls || R.cart.items.length || R.cart.mentor);
    if (R.done)
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: X().doneT || "Bạn đã học hết các bài của chặng này" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-why", children: X().doneS || "Bạn có thể làm lại các câu sai, hoặc chọn mức cao hơn ở câu 2." }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-sec mt-5 gl-buy", children: [
          R.totalPrice ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-total grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2.5 mt-3 max-559:gap-1.5 max-559:[&_div]:p-2", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: A.money(R.totalPrice) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: "tổng tiền" })
          ] }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-acts flex flex-wrap gap-2.5 mt-3", children: [
            muaDuoc ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "btn b-r", "data-gbuy": "", onClick: () => M.mua(), children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IcLienHe, {}),
              muaTx
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "btn " + (muaDuoc ? "b-o" : "b-r"), href: A.url.practice(), children: X().doneBtn2 || "Vào Luyện tập" })
          ] })
        ] })
      ] });
    const g = G(), P = R.plan || {}, SAY = A.goalSay(R, g), HE = A.goalHead(R, g, A.goalSoon(R)), theToc = coTheTocDo(R), C = R.courses, co = C.some((c) => c.owned), tre = !!KN && KN.st === "late", L4 = A.goalLeft(R), LT = A.goalLeftTx, cuaMinh = !!L4 && L4.st !== "khac", muaL = !L4 || !A.muaOn() ? muaTx : L4.st === "khac" ? LT("buy", { kythi: R.exam }) : L4.st === "du" ? LT("extra") : LT("renew", { thang: P.months || L4.thang });
    const nutNhan = (cls, k) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn " + cls, "data-gaccept": "", onClick: nhan, children: LT(k) });
    const don = A.ordFor ? A.ordFor(R.exam) : null;
    const nutMua = (cls) => don ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn " + cls, "data-ordwait": don.oid, children: A.uiTx("ordSee") }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "btn " + cls, "data-gbuy": "", onClick: () => M.mua(), children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(IcLienHe, {}),
      muaL
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.ordSaid && A.ordSaid() && A.ordCard ? A.ordCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        KhungKetQua,
        {
          phan: [
            {
              id: "kn",
              ten: X().tabKn || "Gợi ý",
              than: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_jsx_runtime17.Fragment, { children: KN ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                KhuyenChonGoi,
                {
                  K: KN,
                  doi: (d, nut) => lam(nut, () => M.doiTheo(d)),
                  dan: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DanNguoiDay, { R, viSao: KN.nguoi && KN.nguoi.kind === "buoi" ? KN.nguoi.s : "" }),
                  hoanTac: M.S.undo ? (nut) => lam(nut, () => M.hoanTac()) : null
                }
              ) : null })
            },
            theToc || R.lop ? {
              id: "td",
              ten: X().tabTd || "Tốc độ",
              than: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                theToc ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TheTocDo, { S: M.S, R, gan: "data-gq", chon: (v, nut) => lam(nut, () => M.tocDo(v)), dat: (v, nut) => lam(nut, () => M.datTocDo(v)) }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(LopCapToc, { R, doi: (co2, nut) => lam(nut, () => M.lop(co2)) })
              ] })
            } : null,
            {
              id: "ct",
              ten: X().tabCt || "Chi tiết",
              than: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-sub mx-0 mt-1 mb-0 text-17 font-semibold leading-[1.35]", children: HE.sub }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-why", children: R.cls || R.doneN ? SAY.hours : HE.big }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DuongTuan, { R }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-wrap gap-y-1 gap-x-4.5 mt-2 text-14 text-mute", children: [
                  C.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { children: [
                    C.length > 1 && A.curBtn(c.id) ? chang(R, c) + " " : null,
                    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.curBtn(c.id) })
                  ] }, i)),
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Html, { h: A.curCmp(R.speeds[0].cid) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(KhaNangDat, { R }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-note", children: dien(R.cls && X().noteCls || X().note, { hb: R.cls ? so(R.hb) : R.hbs.map(so).join(" đến "), hd: so(R.hd) }) })
              ] })
            }
          ],
          gia: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
            L4 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-left flex gap-2.5 items-start mx-0 mt-3.5 mb-0 px-3.5 py-3 rounded-14 bg-soft2 text-15 leading-[1.5] [&.ok]:bg-grnT [&_p]:m-0 [&>svg]:flex-none [&>svg]:mt-0.5 [&>svg]:text-acI " + (L4.tre && L4.st !== "het" ? "" : { du: "ok", thieu: "low", het: "low", khac: "" }[L4.st]), role: "status", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "clock", s: 18 }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { children: L4.cau }),
                L4.nhanh ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "gl-lf mt-1.5! text-14", children: [
                  L4.nhanh + " ",
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-link", "data-gq": "hpd", "data-gv": L4.gio, onClick: (e2) => lam(e2.currentTarget, () => M.traLoi("hpd", String(L4.gio))), children: LT("nhanhBtn", { gio: A.goalHm(L4.gio) }) })
                ] }) : null
              ] })
            ] }) : null,
            R.cls || R.done || R.plans.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-sec mt-5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h3", { children: R.cls ? X().classFee || "Học phí lớp" : L4 && L4.st !== "khac" ? X().planTitleH : tre ? X().pickLate : X().planTitle }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(SoThang, { tre, M, R, lam, coLoiKhuyen: !!KN })
            ] }) : null,
            R.renew && !R.byMonth ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-note", children: dien(X().renewNote || "Chặng {chang} của bạn còn {ngay} ngày, chưa đủ để học hết, nên app tính thêm thời gian cho chặng này.", {
              chang: TV().cacChang(R.renew),
              ngay: R.renew.map((c) => c.left).join(", ")
            }) }) : null,
            R.planShort && !R.byMonth ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-note", children: `Lộ trình của bạn dài hơn gói này khoảng ${R.planShort} tháng, nên khi gần hết hạn, bạn sẽ cần gia hạn thêm.` }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tv-mua gl-buy", children: [
              cuaMinh && !muaDuoc ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "tv-tien", children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: R.totalPrice ? A.money(R.totalPrice) : R.cls ? "Được tư vấn" : "0đ" }),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: R.soonOn.length ? "chưa gồm phần sắp có" : !R.cls && P.months ? dien(tre && P.months <= R.sugMonths ? X().moLate : "{thang} tháng", { thang: P.months }) : !R.totalPrice && co ? "đã có khóa" : "tổng tiền" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-acts flex flex-wrap gap-2.5", children: [
                cuaMinh ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                  L4.st === "du" ? nutNhan("b-r", "accept") : null,
                  muaDuoc ? nutMua(L4.st === "du" ? "b-o" : "b-r") : null,
                  L4.st === "thieu" ? nutNhan("b-o", "acceptLow") : null
                ] }) : muaDuoc ? nutMua("b-r") : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "btn b-r", href: A.url.course(C[0].id), children: "Vào học" }),
                A.consultOn() && (A.muaOn() || don || !muaDuoc) ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "btn b-o", "data-gconsult": "", onClick: () => M.hoiTuVan(), children: A.consultZalo() ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: A.muaOn() ? "zalo" : "chat", s: 16 }),
                  " " + (A.muaOn() ? A.consultCfg().zaloBtn || "Nhắn Zalo tư vấn" : A.uiTx("tvBtn"))
                ] }) : A.consultCfg().title || "Hỏi tư vấn trước" }) : null
              ] })
            ] })
          ] })
        }
      )
    ] });
  }
  var CAU = ["exam", "goal", "now", "when", "hpd"];
  function BoTuVan({ M, nhan }) {
    useDuLieu();
    const [dangO, datO] = (0, import_react13.useState)(null), [moi] = (0, import_react13.useState)(() => !!M.buoc(M.xem()).cho);
    const R = M.xem();
    if (!R.ok) return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "card pad", children: "Chưa có khóa nào để gợi ý." });
    const B = M.buoc(R), T = G().test || {}, lam = (nut, f) => {
      f();
      M.S.nhap = 1;
      veLai(nut);
    }, du = !B.cho, tk = M.S.tk || {}, xong2 = du && (!moi || !!(tk.when && tk.hpd)), thieu = CAU.findIndex((k) => k === "exam" ? TV().kyThi().length > 1 && !tk.exam && !B.biet.dich : k === "goal" ? !B.biet.dich : k === "now" ? !B.biet.nay : !xong2 && !tk[k]), cau = B.cho === "kiem-tra" ? 2 : B.cho === "qua-ngay" ? 3 : dangO === null ? xong2 || thieu < 0 ? 5 : thieu : dangO;
    const toi2 = (n) => {
      datO(n);
      setTimeout(() => {
        const o = document.querySelector(".tv-bo");
        if (A.rongMan() < 1024 && o && o.getBoundingClientRect().top < 0) o.scrollIntoView({ block: "start" });
      }, 0);
    }, traXong = (q) => {
      const t9 = M.S.tk || {}, b = M.buoc(M.tinh()).biet, con2 = CAU.findIndex((k) => k === "exam" ? false : k === "goal" ? !b.dich : k === "now" ? !b.nay : !t9[k] && CAU.indexOf(k) > CAU.indexOf(q));
      toi2(con2 < 0 ? 5 : con2);
    }, S = M.S, muc = A.goalState.ladder(R.exam).find((l) => l[0] === R.now), daTra = [
      ["exam", R.exam],
      ["goal", B.biet.dich ? R.goal : ""],
      ["now", B.biet.nay ? muc ? muc[1] : R.now : ""],
      ["when", !tk.when && !xong2 ? "" : S.whenMode === "date" ? S.date ? S.date.split("-").reverse().join("/") : "" : S.whenMode === "none" ? G().whenNone || "Chưa có lịch" : A.goalWhenTx(+(S.when || 0))],
      ["hpd", !tk.hpd && !xong2 ? "" : A.uiTx("gxHpdV", { gio: A.goalHpdTx(+(S.hpd || 0)) })]
    ].filter((x) => x[1]);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_jsx_runtime17.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tv-bo" + (B.cho === "chua-du" ? " tv-hoi" : ""), "data-cau": cau, "data-chua": xong2 ? void 0 : ["when", "hpd"].filter((k) => !tk[k]).join(" ") || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tv-dau", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gx-steps flex gap-1.5", children: CAU.map((k, i) => i < cau || xong2 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: i <= cau ? "on" : "", "data-tvcau": i, "aria-label": A.uiTx("gxProgGo", { i: i + 1 }), onClick: () => toi2(i) }, k) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("i", { className: i <= cau ? "on" : "" }, k)) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gx-picks", children: daTra.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "gx-pick" + (CAU[cau] === k ? " on" : ""), "data-tvcau": CAU.indexOf(k), onClick: () => toi2(CAU.indexOf(k)), children: [
          v,
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "pen", s: 12 })
        ] }, k)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "card gl-qs" + (B.cho === "chua-du" ? " gl-cho" : ""), "aria-label": "Câu hỏi", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CacCau, { M, R, B, lam, cau, xong: traXong }),
        B.cho === "chua-du" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-hint gl-con", role: "status", children: B.biet.dich ? X().waitNow || "Bạn chọn trình độ hiện tại ở câu 3 nhé." : B.biet.nay ? X().waitGoal || "Bạn chọn mức cần đạt ở câu 2 nhé." : X().waitBoth || "Bạn chọn mức cần đạt và trình độ hiện tại nhé." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "tv-di", children: [
          cau > 0 ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-tvlui": "", onClick: () => toi2(cau - 1), children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "prev", s: 14 }),
            " " + A.uiTx("gfPrev")
          ] }) : null,
          xong2 || cau === 3 && !!tk.when ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "btn btn-sm b-r", "data-tvxong": "", onClick: () => toi2(xong2 ? 5 : cau + 1), children: [
            (xong2 ? A.uiTx("gxSeeRes") : A.uiTx("gfNextQ")) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Icon, { ve: "next", s: 14 })
          ] }) : null
        ] })
      ] }),
      B.cho === "chua-du" ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        "section",
        {
          className: "card gl-res" + (B.cho === "kiem-tra" ? " testing" : ""),
          id: "gl-res",
          "aria-live": B.cho === "kiem-tra" ? void 0 : "polite",
          children: B.cho === "kiem-tra" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-tright max-1023:hidden", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: T.title || "Kiểm tra trình độ" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(KiemTra, { ex: R.exam, lam, dung: (m) => lam(null, () => M.dungKetQua(m)) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-why hidden max-1023:block", children: T.phoneNote || 'Bạn làm bài kiểm tra ở câu 3 phía trên, làm xong thì gợi ý lộ trình sẽ hiện ở đây. Nếu đã biết trình độ của mình, bạn bấm "Tự chọn" nhé.' })
          ] }) : B.cho === "qua-ngay" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "gl-verdict flex gap-2.5 items-start justify-between flex-wrap", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: "Ngày thi đã qua" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tag t-amb", children: "Chọn lại" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "gl-why", children: "Bạn chọn ngày thi sắp tới, hoặc chọn số tháng nếu chưa biết ngày." })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(KetQuaTuVan, { M, R, lam, nhan: nhan || (() => M.nhan()) })
        }
      )
    ] }) });
  }

  // man/tu-van/may.ts
  var TV2 = () => A.tuVan;
  var coKhoa = (ky) => A.COURSES.some((c) => c && c.owned && (!ky || c.exam === ky));
  var MayTuVan = class {
    constructor(ky) {
      __publicField(this, "S");
      this.S = A.goalState.get();
      this.S.picks = [];
      const e2 = ky && TV2().kyThi().find((x) => x.toLowerCase() === ky.toLowerCase());
      if (e2 && e2 !== this.S.exam) {
        Object.assign(this.S, { exam: e2, goal: TV2().dich(e2), now: "" });
        this.boChon();
      }
    }
    /* Đổi câu trả lời thì phần thêm, số tháng tự chọn trước đó không còn đúng */
    boChon() {
      Object.assign(this.S, { picks: [], mmode: "", plan: null });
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
        const d = A.examDateOf(v), sap = d > A.today();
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
      else Object.assign(this.S, { pace: "", paceFor: "", picks: [], plan: null });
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
    /* ---------- Nhận lộ trình, mua, hỏi tư vấn viên ---------- */
    nhan() {
      const R = this.tinh(), S = this.S, cu = A.focusExam();
      S.nhap = 0;
      TV2().luu(S);
      if (cu && cu !== R.exam) A.setExamDate(R.exam, S.whenMode === "date" && S.date || "");
      TV2().vaoHoSo(S, "buy");
      A.setFocus(R.exam);
      A.examDateDoi();
      A.startAdopt(R.exam);
      A.toast(A.goalLeftTx("done", { kythi: R.exam, muc: R.goal }), { day: 1 });
      A.loc.hash = A.url.courses();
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

  // man/khoa-hoc/KhoaHoc.tsx
  var import_jsx_runtime18 = __toESM(require_jsx_runtime());
  var t6 = A.uiTx;
  var KHOA = "itts-courses-tab";
  var ls = () => history.state || {};
  var ghiLS = (o, them2) => history[them2 ? "pushState" : "replaceState"](Object.assign({}, history.state, o), "");
  var boNho = () => {
    try {
      sessionStorage.removeItem(KHOA);
    } catch (e2) {
    }
  };
  var nhanMuc = (c) => {
    const b = c.exam === "VSTEP" ? A.VSTEP_LEVELS.find((x) => x.level === c.target) : void 0;
    return b ? b.band : t6("cBacDat", { muc: c.target || "" });
  };
  function CotChang({ goc: goc3, c, i, n, gio }) {
    const q = A.courseAccess(c.id), nay = c.owned && q !== "exp" && A.myCourse() === c.id, tt = nay ? t6("ownOn") : q === "exp" ? chu("mapExp", "Đã hết hạn") : c.owned ? chu("tabOwned", "Đã sở hữu") : "", lop = A.curClass(c), tuan = lop ? Math.ceil((c.sessions || 0) / lop.lop) : A.goalLegWeeks(c.id, gio);
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
      "a",
      {
        href: A.url.course(c.id),
        "data-bac": c.id,
        className: "group flex-1 min-w-0 flex flex-col text-ink no-underline rounded-14",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { className: "px-1 pb-1.5 flex flex-col", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { className: "text-16 leading-[1.3] can-hover:group-hover:underline " + (n > 3 ? "max-480:text-13" : "max-480:text-15"), children: A.stageRange(goc3) || goc3.target }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("small", { className: "text-14 text-ink2 max-480:text-13", children: A.lauTx(tuan, "con") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
            "span",
            {
              className: "relative h-[var(--c)] max-480:h-[var(--cn)] flex flex-col items-start gap-1 rounded-t-14 rounded-b-4 p-2.5 transition-[filter] can-hover:group-hover:brightness-95 " + (n > 3 ? "max-480:p-1.5 " : "max-480:p-2 ") + "bg-[color:var(--mc)]",
              style: kieu2({ "--mc": mauChang(i).cot, "--c": 124 + i * Math.min(52, Math.round(130 / Math.max(1, n - 1))) + "px", "--cn": 120 + i * Math.min(38, Math.round(96 / Math.max(1, n - 1))) + "px" }),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "rounded-8 bg-card text-redI font-bold text-14 px-2 py-0.5 whitespace-nowrap max-480:text-13 max-480:px-1", children: nhanMuc(goc3) }),
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "text-14 font-semibold mt-0.5 max-480:text-13", children: `${c.sessions} ${A.sesW(c)}` }),
                tt ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
                  "span",
                  {
                    className: "text-13 flex items-center gap-1 whitespace-nowrap " + (nay ? "font-bold rounded-8 bg-card px-2 py-0.5 max-480:px-1.5" : q === "exp" ? "text-ink2" + (n > 3 ? " max-480:whitespace-normal" : "") : "font-semibold"),
                    children: [
                      nay ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("i", { className: "w-2 h-2 rounded-full bg-ac flex-none", "aria-hidden": "true" }) : q === "exp" ? null : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: n > 3 ? "flex" : "flex max-480:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "check", s: 13 }) }),
                      n > 3 && q !== "exp" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "max-480:sr-only", children: tt }) : tt
                    ]
                  }
                ) : null,
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "absolute right-2 bottom-2 flex", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "next", s: 16 }) })
              ]
            }
          )
        ]
      }
    );
  }
  function DanhSachChang() {
    const TD = A.GOAL.paceOptions || [["mid", "Bình thường"], ["fast", "Nhanh"], ["rush", "Cấp tốc"]], dau = A.findCourse(A.myCourse()), [sp, datSp] = (0, import_react14.useState)(() => dau && dau.owned ? A.speedOf(dau) : "mid");
    const X2 = A.examList().map((e2) => {
      const P = A.pathOf(e2), thu = (c) => P.indexOf(c.id) < 0 ? 99 : P.indexOf(c.id);
      const G3 = A.COURSES.filter((c) => c.exam === e2 && !c.draft && !c.altOf).sort((a, b) => thu(a) - thu(b));
      return { e: e2, G: G3, nhieu: G3.some((g) => A.tocDoCua(g).filter((x) => x.c).length > 1) };
    }).filter((x) => x.G.length);
    if (!X2.length) return null;
    const vi = X2.find((x) => x.nhieu), cua = (g) => (A.tocDoCua(g).find((x) => x.sp === sp) || { c: null }).c || g, it = vi ? A.phutItNhat(cua(vi.G[0])) / 60 : 0, gio = vi ? A.hpdCua(cua(vi.G[0])) : A.myHpd(), gon4 = (h) => A.goalHm(h).replace(/(giờ \d+) phút$/, "$1");
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("details", { className: "card gl-all mt-4.5 p-0 [&[open]_summary]:[border-bottom:1px_solid_var(--line)]", "data-tour-at": "cindex", children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("summary", { children: [
        chu("cIndexT", "Xem thông tin từng chặng"),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("small", { children: chu("cIndexS", "Xem nội dung, số bài và mức đạt được của mỗi chặng") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "px-5 pt-4 pb-5 flex flex-col gap-5 max-480:px-3.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex flex-col gap-2", children: [
          vi ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "text-14 font-semibold", "aria-hidden": "true", children: t6("cBacTd") }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "sh-seg", role: "radiogroup", "aria-label": t6("cBacTd"), children: TD.map(([k, ten]) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { type: "button", role: "radio", "data-bacsp": k, "aria-checked": k === sp, onClick: () => datSp(k), children: ten }, k)) })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "m-0 text-14 text-ink2", "aria-live": "polite", children: t6(it && gio <= it + 1e-9 ? "cBacIt" : "cBacGio", { gio: gon4(gio) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-x-8 gap-y-7", children: X2.map(({ e: e2, G: G3 }) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { className: "min-w-0 max-w-[720px] flex flex-col gap-3", "aria-label": e2, children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("h3", { className: "m-0 text-16 font-bold", children: [
            e2,
            e2 === "VSTEP" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("small", { className: "ml-2 text-13 font-normal text-ink2", children: t6("cBacThang") }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "flex items-end gap-1 mt-auto", children: G3.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(CotChang, { goc: g, c: cua(g), i, n: G3.length, gio }, g.id)) })
        ] }, e2)) })
      ] })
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
          onClick: (e2) => mo(e2.currentTarget, ask),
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
    const giu = useGiuCho(), [tabDat, datTab] = (0, import_react14.useState)(noi.tab), [doi2, datDoi] = (0, import_react14.useState)(false), [gui, datGui] = (0, import_react14.useState)(() => new MayTuVan());
    const mine = A.COURSES.filter((c) => c.owned), co = mine.length > 0, MO2 = A.monthsOn(), hai = co, tab = hai ? tabDat === "goal" ? "goal" : "own" : "goal";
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
        if (ask.up && A.rongMan() < 900)
          setTimeout(() => {
            const e2 = document.querySelector("#gl-res, .gl-res");
            if (e2) scrollTo(0, e2.getBoundingClientRect().top + scrollY - 76);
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
    const X2 = MO2 ? A.examList().concat(Object.keys(A.PATHS)).filter((e2, i, L4) => L4.indexOf(e2) === i && mine.some((c) => c.exam === e2)).sort((a, b) => het(a) - het(b)) : [];
    function het(e2) {
      return mine.some((c) => c.exam === e2 && A.courseAccess(c.id) === "on") ? 0 : 1;
    }
    const theo = A.focusExam(), theoTruoc = (x, y) => +(y === theo) - +(x === theo), nhan = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.afiPickNote ? A.afiPickNote() : "" }), don = /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" });
    if (tab === "goal") {
      const PL = !co && !(A.auth && A.auth.guest) ? A.planned() : null, cPL = PL && PL.cid ? A.findCourse(PL.cid) : void 0, H = PL && PL.cid ? A.heroCta() : null, s = H && H.s, c = H && H.c;
      return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        nhan,
        hai ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("button", { type: "button", className: "btn b-link co-back self-start inline-flex items-center gap-1.5 p-0", "data-ctab": "own", onClick: (e2) => chuyen("own", e2.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "back", s: 16 }),
          " " + (new Set(mine.map((x) => x.exam)).size > 1 ? chu("goalBackN", "Về các khóa đang học") : chu("goalBack", "Về khóa đang học"))
        ] }) : null,
        cPL && MO2 ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(HangKhoa, { X: [cPL.exam] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.earlyBanner() }),
        don,
        H && s && c ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
          MoDau,
          {
            tren: A.courseName(c),
            ten: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
              t6("hzLesson", { n: s.no }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("br", {}),
              s.title
            ] }),
            phu: H.note + (/[.!?]$/.test(H.note) ? "" : "."),
            nut: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("a", { className: "btn b-r", href: H.href, children: [
                (H.started ? t6("hzGoOn") : H.btn) + " ",
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Icon, { ve: "next", s: 18 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.buyMoBtn(c, "b-o") }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { type: "button", className: "btn b-link", "data-gdoi": "", "aria-expanded": doi2, onClick: (e2) => giu(e2.currentTarget, () => datDoi(!doi2)), children: chu("ownGoalChg", "Đổi mục tiêu") })
            ] })
          }
        ) : null,
        s && !doi2 ? null : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { "data-tour-at": "goalplan", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(BoTuVan, { M: gui, nhan: nhanLoTrinh }) }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(DanhSachChang, {})
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
      nhan,
      hai ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(MoiTuVan, { mo: moTuVan }) : null,
      MO2 ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(HangKhoa, { X: A.xepKy(X2.slice().sort(theoTruoc)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.earlyBanner() }),
      don,
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Html, { h: A.startAskAll() }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("section", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "luoi g-own [&:has(.hz)]:grid-cols-[minmax(0,1fr)]", children: MO2 ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        A.xepKy(
          A.studyExams().filter((e2) => X2.includes(e2)).sort(theoTruoc)
        ).map((e2) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TheMucTieu, { ex: e2 }, e2)),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(MoiKyThi, { X: X2 })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
        mine.map((c) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TheKhoaGon, { c }, c.id)),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(TheNangCap, {})
      ] }) }) })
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
    const noi = { tab };
    return {
      title: "Khóa học",
      edit: () => noi.tab === "goal" ? "#/chon-lo-trinh" : "#/soan/khoa-hoc",
      than: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(KhoaHoc, { noi })
    };
  });

  // man/khoa-hoc/MotKhoa.tsx
  var import_react16 = __toESM(require_react());

  // man/khoa-hoc/bai.tsx
  var import_react15 = __toESM(require_react());
  var import_jsx_runtime19 = __toESM(require_jsx_runtime());
  var t7 = A.uiTx;
  var khach = () => !!(A.auth && A.auth.guest);
  var thoiLuong = (c) => {
    const lop = A.curClass(c);
    if (lop)
      return [
        t7("durWkCls", {
          buoi: c.sessions,
          tuan: A.lauTx(Math.ceil(c.sessions / lop.lop))
        }),
        t7("curClass", lop)
      ];
    const h = A.hpdCua(c), gm = Math.round(h * 60), de = A.goalMockWeeks ? A.goalMockWeeks(c.id, h) : 0, buoi = A.HBM(c), bai = A.lessonMins(c), gio = gm % 60 ? (gm > 60 ? Math.floor(gm / 60) + " giờ " : "") + gm % 60 + " phút" : gm / 60 + " giờ";
    return [
      t7("durWk", {
        buoi: c.sessions,
        tuan: A.lauTx(A.goalLegWeeks(c.id, h), "con")
      }) + (de ? ", " + t7("durMock", { tuan: A.lauTx(de, "con") }) : ""),
      t7("durWkSub", { gio, ngay: +(A.GOAL.daysPerWeek || 0) || 6 }) + (bai <= buoi * 0.75 ? " " + t7("durWkApp", { phut: bai, tong: buoi / 60 }) : "")
    ];
  };
  var hocLieu = (sach) => sach.split(/\. | \(|, | và /)[0].replace(/\.$/, "");
  function ThongTinNhanh({ c }) {
    const I = A.COURSE_INFO[c.id];
    if (!I) return null;
    const [lau, theo] = thoiLuong(c);
    const O3 = [
      ["timer", t7("ckDur"), lau],
      ["flag", t7("ckLevel"), `${I.from} → ${I.to}`],
      ["book", t7("ckBook"), hocLieu(I.books || I.booksHead || "")],
      ["users", t7("ckFit"), c.fit || ""]
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "cd-facts ck-facts grid grid-cols-[1.15fr_minmax(max-content,.8fr)_1.1fr_1.15fr] gap-2.5 max-1300:grid-cols-2 max-640:gap-2", children: O3.filter((o) => o[2]).map(([ve, nhan, chu2]) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("small", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { ve, s: 15 }),
          nhan
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("b", { children: chu2 })
      ] }, ve)) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "m-0 text-14 text-mute", children: theo })
    ] });
  }
  var NHAN_LOAI = {
    test: ["t-red", "Kiểm tra"],
    review: ["t-gray", "Ôn & chữa"]
  };
  var DEMO = /^Demo\s*:\s*/i;
  var dongCua = (c) => {
    const S1 = A.sessionsOf(c.id), Y = A.SYLLABUS[c.id] || [], bai = (no) => S1.find((s) => String(s.no) === String(no)), co = new Set(Y.map((x) => String(x[0]))), D = Y.map((x) => {
      const s = bai(x[0]);
      return {
        x: s && s.src === "olms" && s.title ? [x[0], s.title, x[2], x[3]] : x,
        s
      };
    });
    S1.forEach(
      (s) => co.has(String(s.no)) || D.push({
        x: [s.no, s.title, s.sub || (s.focus || []).map((f) => f[1]).join("; "), "learn"],
        s
      })
    );
    if (!Y.length) A.upcomingOf(c.id).forEach((u) => co.has(String(u.no)) || D.push({ x: [u.no, u.title, u.focus || "", "learn"] }));
    return D;
  };
  function HangBai({ c, d, S, dayDu, dang, moKhoa }) {
    const { x, s } = d, quyen = A.courseAccess(c.id), vao = !!s && A.sessionOpen(c.id, s.id), i = s ? S.indexOf(s) : -1, hoc = quyen === "on" && vao, st = s && hoc ? A.sessionStats(s) : null, mo = vao && (quyen !== "on" || A.sessionUnlocked(i, S)), khac = s && s.title && s.title !== x[1] ? s : null, demo = !!khac && DEMO.test(khac.title), tenDemo = demo ? khac.title.replace(DEMO, "") : "", ten = demo ? tenDemo.charAt(0).toUpperCase() + tenDemo.slice(1) : khac ? khac.title : x[1], phu = demo ? t7("sesDemoSub", { ten: x[1] }) : khac ? khac.sub || x[2] : x[2], loai = NHAN_LOAI[x[3]];
    const tt = !st ? "cho" : !mo ? "locked" : st.pct >= A.pass() - 1e-9 ? "passed" : st.done || st.prog >= 100 ? "done" : st.started ? "doing" : "new", xong2 = tt === "passed" || tt === "done", nx = quyen === "on" && dang ? A.nextSession(c.id) : null, keTiep2 = !!s && !!nx && nx.id === s.id && !xong2, dung = st && st.acc != null ? `, đúng ${st.acc}%` : "", chuTT = tt === "passed" ? "Đã đạt" + dung : tt === "done" ? "Đã học xong" + dung : tt === "doing" ? `Đã làm ${st.prog}%` + dung : "", H = A.hw && st && mo && xong2 ? A.hw.nav(s) : null, gdSap = !s && A.sessionsOf(c.id).length > 0;
    const ruot = /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "pring " + (tt === "cho" || tt === "new" ? "" : tt), style: kieu2({ "--p": st && mo ? st.prog : 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: xong2 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { ve: "check", s: 16 }) : x[0] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "ck-tx min-w-0 flex-1 flex flex-col items-start gap-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("b", { children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { className: dayDu ? "" : "line-clamp-2", children: phu }) : null,
        keTiep2 || chuTT || loai || demo || gdSap || H && H.left ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "flex flex-wrap items-center gap-x-2 gap-y-1 mt-0.5", children: [
          keTiep2 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "tag t-red sess-now", children: t7("sesNext") }) : null,
          demo ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "tag t-blu", children: t7("sesDemoTag") }) : null,
          loai ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "tag " + loai[0], children: loai[1] }) : null,
          gdSap ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "tag t-gray", children: "Sắp mở" }) : null,
          chuTT ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "text-13 font-semibold " + (tt === "passed" ? "text-grnI" : "text-orgI"), children: chuTT }) : null,
          H && H.left ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: `tag er-t-${H.c} sess-hw`, children: H.t }) : null
        ] }) : null
      ] }),
      gdSap ? null : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "flex-none text-mute", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { ve: mo || s && hoc ? "next" : "lock", s: 16 }) })
    ] });
    const cls = `ck-b ${tt}${keTiep2 ? " nay" : ""}`;
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { className: "sess-row", "data-tour-at": "sessions", children: [
      gdSap ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: cls + " sap", children: ruot }) : mo ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", { className: cls, href: A.url.lesson(s.id), children: ruot }) : st ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "button",
        {
          type: "button",
          className: cls,
          "data-locked": i,
          "aria-label": `Bài ${s.no}: ${ten}. ${A.skipText("skipBadge", { prev: "Bài " + i })}. Bấm để mở`,
          onClick: () => moKhoa(i),
          children: ruot
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: cls + " g-locked", ...{ [quyen === "exp" ? "data-shop" : "data-checkout"]: c.id }, children: ruot }),
      A.notesBtns && st && mo && (dayDu || keTiep2) ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "ck-nb flex flex-wrap gap-x-3 pl-13 pb-1.5", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Html, { h: A.notesBtns(s, "sn-btn") }) }) : null
    ] });
  }
  var GON = 8;
  function DanhSachBai({ c, dang, moKhoa }) {
    const D = dongCua(c), S = A.sessionsOf(c.id), GD = A.curStages(D.map((d) => d.x)), G3 = GD.length > 1 ? GD : [{ items: D.map((d) => d.x), test: "" }], nx = A.courseAccess(c.id) === "on" ? A.nextSession(c.id) : null, tim = nx ? D.findIndex((d) => d.s && d.s.id === nx.id) : -1, at = Math.max(0, tim), dauCua = G3.map((_, k) => G3.slice(0, k).reduce((n2, g) => n2 + g.items.length, 0)), g0 = Math.max(0, dauCua.filter((d) => d <= at).length - 1);
    const [mo, datMo] = (0, import_react15.useState)(null);
    if (!D.length) return null;
    const het = !!mo && mo.length === G3.length, don = c && A.sesW(c), n = D.length, thieu = S.length < n && S.length > 0, a = dauCua[g0], tu = Math.max(a, Math.min(at - 1, a + G3[g0].items.length - GON));
    const bam = (k) => {
      const nay = mo || [];
      datMo(nay.includes(k) ? nay.filter((z) => z !== k) : [...nay, k]);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("aside", { className: "ck-ds card flex flex-col gap-3 p-4.5 max-640:p-3.5", "aria-label": t7("ckList"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("h3", { className: "m-0 text-18", children: [
        t7("ckList"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "text-ink2 font-semibold", children: [
          "(",
          n + " " + don,
          ")"
        ] })
      ] }),
      thieu ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "m-0 text-14 text-ink2", children: t7(A.courseAccess(c.id) === "on" ? "sesOpenNote" : khach() ? "sesTryNote" : "sesTryNote2", { n: S.length, tong: n }) }) : null,
      G3.map((g, k) => {
        const du = !!mo && mo.includes(k), gon4 = !mo && k === g0, W = D.slice(dauCua[k], dauCua[k] + g.items.length), H = du ? W : gon4 ? W.length <= GON + 1 ? W : D.slice(tu, tu + GON) : [];
        return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("section", { className: "flex flex-col gap-1", children: [
          G3.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "ck-gd", "aria-expanded": !!H.length, onClick: () => bam(k), children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("b", { children: `Giai đoạn ${k + 1} · ${A.curClass(c) ? "Buổi" : "Bài"} ${g.items[0][0]}–${g.items[g.items.length - 1][0]}` }),
              g.test ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: t7("ckEnd", { ten: g.test }) }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { ve: "next", s: 16 })
          ] }) : null,
          H.length ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ol", { className: "ck-l" + (du ? "" : " gon"), children: H.map((d) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(HangBai, { c, d, S, dayDu: du, dang, moKhoa }, d.x[0])) }) : null
        ] }, k);
      }),
      n > GON + 1 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "button",
        {
          type: "button",
          className: "btn b-o justify-center",
          "data-allses": "",
          "aria-expanded": het,
          onClick: () => datMo(het ? null : G3.map((_, k) => k)),
          children: t7(het ? "ckLess" : "ckAll", { n })
        }
      ) : null
    ] });
  }
  function ChiTietChang({ c }) {
    const I = A.COURSE_INFO[c.id];
    if (!I) return null;
    const Muc3 = ({ ten, children }) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h3", { className: "cd-h", children: ten }),
      children
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("section", { className: "ck-ct card grid grid-cols-2 gap-x-8 gap-y-6 p-5 max-760:grid-cols-[minmax(0,1fr)] max-640:p-3.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Muc3, { ten: "Chặng này dành cho ai", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { children: I.who }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Muc3, { ten: t7("ckBook"), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { children: I.books }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Muc3, { ten: "Trọng tâm đào tạo", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ul", { className: "cd-ul m-0 pl-4.5 flex flex-col gap-1.5 text-15 text-ink2", children: (I.focus || []).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("li", { children: f }, i)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Muc3, { ten: "Học xong, bạn có thể", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("ul", { className: "cd-ul m-0 p-0 flex flex-col gap-1.5 text-15 text-ink2 [list-style:none] [&_li]:flex [&_li]:gap-2 [&_li]:items-start [&_svg]:flex-none [&_svg]:mt-1 [&_svg]:text-grn", children: (I.can || []).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { ve: "check", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: f })
      ] }, i)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "col-span-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h3", { className: "cd-h", children: "Kiểm tra và đánh giá" }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "cd-checks grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-2.5 [&_span]:text-14", children: (I.checks || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("b", { children: x[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: x[1] })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("p", { className: "mt-3 flex gap-2 items-start text-ink2 text-15 [&_svg]:text-amb [&_svg]:flex-none [&_svg]:mt-0.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Icon, { ve: "bulb", s: 16 }),
          " " + I.next
        ] })
      ] })
    ] });
  }

  // man/khoa-hoc/MotKhoa.tsx
  var import_jsx_runtime20 = __toESM(require_jsx_runtime());
  var t8 = A.uiTx;
  var khach2 = () => !!(A.auth && A.auth.guest);
  var con = (c) => A.courseAccess(c.id) === "on";
  var muot3 = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  var tenTocDo = (c) => A.tenTocDo(A.speedOf(c));
  var baiToi = (c) => {
    const n = A.coBai(c) ? A.nextSession(c.id) : null;
    return n && !A.sessionStats(n).done ? n : null;
  };
  var TiepBai = ({ c, s, cls, co }) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { className: "btn " + cls, "data-tour-at": c || void 0, href: A.url.lesson(s.id), children: [
    `${A.sessionStats(s).started ? "Học tiếp" : "Bắt đầu"} Bài ${s.no} `,
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: "next", s: co })
  ] });
  function KhungDau({ nhan, ten, phu, nhac, the }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("section", { className: "ck-hero grid grid-cols-[minmax(0,1fr)_minmax(320px,380px)] items-center gap-x-8 gap-y-4 px-7 py-5.5 rounded-20 max-900:grid-cols-[minmax(0,1fr)] max-640:px-4 max-640:py-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: nhan }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h2", { className: "mt-2.5 text-32 leading-[1.2] max-640:text-24", children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "mt-1.5 text-16 text-ink2", children: phu }),
        nhac ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "mt-3 text-15 text-ink2 max-640:hidden", children: nhac }) : null
      ] }),
      the ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "ck-the flex flex-col gap-2.5 p-4.5 rounded-16 bg-card max-640:p-3.5", children: the }) : null
    ] });
  }
  function DauDangHoc({ c }) {
    const nx = baiToi(c), cho2 = nx ? null : A.hocCho(c), d = A.courseDoneN(c), n = A.courseTotalN(c) || 1;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      KhungDau,
      {
        nhan: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag bg-card text-acI", children: t8("ownOn") }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag bg-card text-ink2", children: tenTocDo(c) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag bg-card text-ink2", children: `${c.sessions} ${A.sesW(c)}, mỗi ${A.sesW(c)} ${A.sesLen(c)}` })
        ] }),
        ten: A.courseName(A.gocChang(c)),
        phu: c.altOf ? c.targetName : `${c.targetName} · ${c.band}`,
        the: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex items-baseline justify-between gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { className: "text-17", children: A.courseDoneTx(c) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { className: "text-15 text-ink2", children: [
              Math.round(d / n * 100),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "bar", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("i", { style: { width: Math.round(d / n * 100) + "%" } }) }),
          nx ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "m-0 text-15 text-ink2", children: [
              t8("sesNext"),
              ": ",
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { className: "text-ink", children: nx.title })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(TiepBai, { c: "course-go", s: nx, cls: "b-r gx-solid", co: 18 })
          ] }) : cho2 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { className: "btn b-r gx-solid", href: A.url.course(cho2.id), children: t8("sesSoonAltGo", cho2) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.titles ? A.titles.hint(c.id) : "" })
        ] })
      }
    );
  }
  function DauCaKhoa({ ex, S, c0, m }) {
    const het = S.filter((c) => A.courseAccess(c.id) === "exp"), P = S.filter((c) => !c.altOf), B = P.flatMap((g) => A.tocDoCua(g).flatMap((o) => o.c ? [A.courseTotalN(o.c)] : [])), it = Math.min(...B), nhieu = Math.max(...B), tu = (A.COURSE_INFO[(P[0] || c0).id] || {}).from, den = (A.COURSE_INFO[(P[P.length - 1] || c0).id] || {}).to;
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      KhungDau,
      {
        nhan: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          het.length ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { className: "tag t-red", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: "clock", s: 13 }),
            " " + t8("mapExp")
          ] }) : khach2() ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag t-gray", children: "Chưa mua" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag bg-card text-acI", children: it < nhieu ? t8("ckSumR", { n: P.length, tu: it, den: nhieu }) : t8("ckSum", {
            n: P.length,
            bai: P.reduce((n, c) => n + A.courseTotalN(c), 0)
          }) }),
          tu && den ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag bg-card text-acI", children: `${ex} ${tu} → ${den}` }) : null
        ] }),
        ten: t8("ckHero", { kythi: ex }),
        phu: tu && den ? t8("ckHeroS", { tu, den }) : (A.EXAMS[ex] || {}).full || "",
        nhac: het.length ? null : t8("ckLook"),
        the: het.length ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "m-0 text-16 font-semibold", children: t8("hzExpiredS") }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { className: "btn b-r gx-solid", "data-renew": (het.filter((c) => !c.altOf).pop() || het[0]).id, children: t8("expRenewBtn") })
        ] }) : A.monthsOn() && A.url.goal ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "ck-gia", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "text-15 font-semibold text-ink2", children: t8("ckGoi", { goi: A.packName(ex) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.planPrice(c0) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "text-14 text-mute", children: t8("gxFeeS") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex gap-2.5 [&>.btn]:flex-auto [&>.btn]:justify-center [&>.btn]:px-3 [&_svg]:flex-none [&>.btn]:whitespace-nowrap max-380:flex-col", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { className: "btn b-r gx-solid", href: A.url.goal(ex), children: t8(khach2() ? "gNavFind" : "cdMonthBtn") }),
            A.buyMoBtn(c0, "b-o") ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.buyMoBtn(c0, "b-o") }) : A.muaOn() ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
              "button",
              {
                type: "button",
                className: "btn b-o",
                "data-checkout": m.id,
                "data-plan": "mo:1",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: "chat", s: 16 }),
                  " ",
                  t8("tvBtn")
                ]
              }
            )
          ] })
        ] }) : null
      }
    );
  }
  function CauTrucDe({ ex }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("table", { className: "format", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("th", { children: "Kỹ năng" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("th", { children: "Thời gian" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("th", { children: "Số phần / câu" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("th", { children: "Nội dung" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("tbody", { children: A.examFormat(ex).map((f, i) => {
          const m = A.skMeta(f.skill);
          return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
              "span",
              {
                className: "row",
                style: {
                  justifyContent: "flex-start",
                  gap: 8,
                  flexWrap: "nowrap"
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                    "span",
                    {
                      className: "ico",
                      style: {
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        background: m.tint,
                        color: m.color
                      },
                      children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: m.icon, s: 16 })
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: m.name })
                ]
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("td", { "data-l": "Thời gian", children: f.time }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("td", { "data-l": "Số phần / câu", children: f.parts }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("td", { "data-l": "Nội dung", children: f.what })
          ] }, i);
        }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "muted", style: { fontSize: 13, padding: "12px 16px" }, children: t8(ex === "VSTEP" ? "fmtNote" : "fmtNoteToeic") })
    ] });
  }
  var ThangDiem = () => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "card pad stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "muted", children: "Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5)." }),
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "levels", children: A.VSTEP_LEVELS.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "level", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: l.band }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: l.level }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: l.note })
    ] }, i)) })
  ] });
  function MotKhoa({ id, c0, noi }) {
    useDuLieu();
    const giu = useGiuCho(), ex = c0.exam;
    const [mo, datMo] = (0, import_react16.useState)(c0.id), [tab, datTab] = (0, import_react16.useState)("all"), [hoiCu, datHoi] = (0, import_react16.useState)(() => A.startNeed(ex));
    const hoi = A.startNeed(ex);
    if (hoi !== hoiCu) {
      datHoi(hoi);
      if (hoiCu) datMo((A.examCur(ex) || c0).id);
    }
    const dangHoi = hoi ? A.startDang(ex) : "";
    if (dangHoi && dangHoi !== mo) datMo(dangHoi);
    const S = A.examStages(ex, id), hoc = S.some(con), C = hoc ? A.examCur(ex) : null, PL = hoc ? null : A.planned();
    (0, import_react16.useLayoutEffect)(() => {
      noi.mo = mo;
      A.syncPath();
    }, [mo]);
    const xem = (cid, nut) => giu(nut, () => datMo(cid));
    const chonHoc = (c) => {
      A.startGo(ex, c.id);
      datMo(c.id);
      datHoi(A.startNeed(ex));
      A.rerenderView();
      setTimeout(() => scrollTo({ top: 0, behavior: muot3() }), 0);
    };
    const moKhoa = (i) => {
      const s = A.sessionsOf(mo)[i];
      if (!s) return;
      A.askSkip({ s: "Bài " + s.no, prev: "Bài " + i }).then((r) => {
        if (!r) return;
        A.openSession(s.id, r === "all");
        A.toast(r === "all" ? "Đã mở toàn bộ bài học và phần" : "Đã mở Bài " + s.no);
        A.loc.hash = A.url.lesson(s.id);
      });
    };
    const chon2 = (c) => {
      if (khach2() || !C || hoi || C.id === c.id || !con(c) || !A.coBai(c) || !A.startValid(ex, c.id) || A.courseDoneN(c) >= A.courseTotalN(c))
        return null;
      const cung = A.gocChang(C).id === A.gocChang(c).id, nang = A.startLift(ex, c.id), noiDoi = t8(cung ? "spNow" : "stNow", {
        tocdo: tenTocDo(C).toLowerCase(),
        chang: A.stageRange(A.gocChang(C)) || C.target || ""
      }) + (nang ? " " + t8("stLift", { daura: nang }) : "");
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "btn b-r gx-solid", "data-ckpick": c.id, onClick: () => chonHoc(c), children: cung ? t8("spPick") : t8("stPick") + (c.altOf ? ", " + tenTocDo(c).toLowerCase() : "") }),
        noiDoi ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "m-0 text-15 text-ink2 flex-1 min-w-55", children: noiDoi }) : null
      ] });
    };
    const nutMua = (c) => {
      const ac = A.courseAccess(c.id);
      if (ac === "exp" && hoc)
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-renew": c.id, children: t8("expRenewBtn") });
      if (ac !== "none" || A.viaAlt(c.id)) return null;
      if (!A.monthsOn())
        return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.cartBtn ? A.cartBtn(c) : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { className: "btn btn-sm b-r", "data-checkout": c.id, children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(IcMua, { s: 16 }),
            A.muaOn() ? " Mua khóa · " + A.money((A.coursePlans()[0] || {}).price || 0) : " " + A.uiTx("tvBtn")
          ] })
        ] });
      if (hoc) {
        const h = A.buyMoBtn(c, "btn-sm b-o");
        return h ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h }) : A.url.goal ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("a", { className: "btn btn-sm b-o", href: A.url.goal(ex), children: t8("cdMonthBtn") }) : null;
      }
      return null;
    };
    const nhanO = (c) => C && C.id === c.id && !hoi ? ["t-red", t8("ownOn")] : con(c) && xongChang(c) ? ["t-grn", t8("ckDone")] : !C && !hoi && !khach2() && c.owned && A.startOf(ex) === c.id ? ["t-gray", t8("spFollow")] : PL && PL.dau && PL.cid === c.id ? ["t-red", t8("ckSug")] : !A.courseHasLessons(c) && A.startThay(c.id) ? ["t-gray", t8("stageSoon")] : null;
    const nhanChang = (g, dang, mo2) => {
      const ac = A.courseAccess(g.id);
      return dang ? ["t-red", t8("ownOn")] : !A.courseHasLessons(g) && !A.viaAlt(g.id) && !A.startThay(g.id) ? ["t-gray", t8("stageSoon")] : hoc && ac === "exp" ? ["t-gray", t8("mapExp")] : hoc && ac === "none" ? ["t-gray", "Chưa mua"] : con(g) && A.tocDoCua(g, id).some((o) => o.c && xongChang(o.c)) ? ["t-grn", t8("ckDone")] : mo2 ? ["t-red", t8("ckPicked")] : null;
    };
    const ghiChu = (c) => {
      const G3 = A.goalLegs(ex), P = A.pathOf(ex), rk = (x) => P.indexOf(x.altOf || x.id), R = G3.L.map(rk), v = rk(c);
      if (!R.length || v < 0 || G3.L.some((x) => x.id === c.id || x.altOf === c.id)) return "";
      return v > Math.max(...R) ? t8("ownPast", { daura: G3.goal }) : v < Math.min(...R) ? t8("ownPre") : "";
    };
    const DS = [...new Set(S.map((c) => A.gocChang(c)))], m = A.findCourse(mo) || c0, goc3 = A.gocChang(m), ten = (g) => {
      const muc = A.stageRange(g);
      return muc ? t8("ckStep", { n: DS.indexOf(g) + 1 }) + ": " + muc + (A.speedTx(g) ? " " + A.speedTx(g) : "") : A.courseName(g);
    };
    const cuaChang = (g) => {
      if (C && !hoi && A.gocChang(C) === g) return C.id;
      const o = A.tocDoCua(g, id).find((x) => x.sp === A.speedOf(m));
      return (o && o.c || g).id;
    };
    const bang = () => {
      const O3 = A.tocDoCua(goc3, id), dang = !!C && C.id === m.id && !hoi, nx = con(m) ? baiToi(m) : null, co = O3.map((o) => o.c).filter(Boolean), vong = C && A.gocChang(C) === goc3 ? C : co.slice().sort((a, b) => A.courseProgress(b) - A.courseProgress(a))[0] || goc3, dem = A.coBai(m) && A.mistakes && !khach2() ? A.mistakes.total(m.id) : -1, sai = dem || hoc ? dem : -1, lop = (A.GOAL.classes || []).find((x) => x && x.cid === m.id), phi = lop && lop.fee && !m.owned ? t8("spFee", { gia: A.money(lop.fee) }) : "", phu = hoc ? ghiChu(goc3) : "", pick = chon2(m), mua = nutMua(m), vao = nx && !dang && !pick && !hoi ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(TiepBai, { c: "", s: nx, cls: "b-o", co: 16 }) : null;
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("section", { className: "kc-s mo ck-chon card flex flex-col gap-4 p-5 max-640:gap-2.5 max-640:p-3.5", "data-ckid": goc3.id, children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "kc-h flex items-center gap-3.5 min-h-19 max-640:min-h-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.oChang(vong, !!C && A.gocChang(C) === goc3) }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "kc-t min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("h3", { className: "m-0", children: ten(goc3) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { className: "mt-0.5 text-15 text-ink2", children: [
              [phu, phi].filter(Boolean).join(" · "),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "max-640:hidden", children: (phu || phi ? " · " : "") + (m.short || "") })
            ] })
          ] })
        ] }),
        hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          "div",
          {
            className: `ck-cs grid gap-2.5 max-640:gap-2 ${DS.length > 3 ? "grid-cols-4 max-760:grid-cols-2" : "grid-cols-3"}`,
            role: "group",
            "aria-label": "Chọn chặng",
            "data-tour-at": "stages",
            children: DS.map((g, i) => {
              const nay = !!C && !hoi && A.gocChang(C) === g, N = nhanChang(g, nay, g === goc3);
              return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
                "button",
                {
                  type: "button",
                  className: "ck-c",
                  "data-ckstage": g.id,
                  "aria-pressed": g === goc3,
                  onClick: (e2) => xem(cuaChang(g), e2.currentTarget),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: t8("ckStep", { n: i + 1 }) }),
                      N ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "tag " + N[0], children: N[1] }) : null
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("b", { children: A.stageRange(g) || g.target })
                  ]
                },
                g.id
              );
            })
          }
        ),
        hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex items-center justify-between gap-3 flex-wrap", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "text-15 font-semibold text-ink2", children: t8("ckSpeed") }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.curCmp(m.id) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            "div",
            {
              className: "sp-g",
              role: "group",
              "aria-label": t8("spGroup", {
                chang: A.stageRange(goc3) || goc3.target || ""
              }),
              onClick: (e2) => {
                const b = e2.target.closest("button[data-ck]");
                if (b) xem(b.dataset.ck, b);
              },
              children: O3.map((o) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
                Html,
                {
                  h: A.oTocDo(
                    o,
                    o.c ? {
                      why: 1,
                      chon: 1,
                      nay: !!C && !hoi && C.id === o.c.id,
                      mo: mo === o.c.id,
                      at: `data-ck="${A.esc(o.c.id)}"`,
                      nhan: nhanO(o.c)
                    } : { why: 1 }
                  )
                },
                o.sp
              ))
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ThongTinNhanh, { c: m }),
        pick || vao || mua || sai >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex items-center gap-x-3.5 gap-y-2.5 flex-wrap", children: [
          pick,
          vao,
          mua,
          sai >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("a", { className: "btn btn-sm b-o ws-link", "data-tour-at": "wrongbook", href: A.url.mistakes(m.id), children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve: "redo", s: 15 }),
            " Sổ câu sai" + (sai ? " " : ""),
            sai ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("i", { children: sai }) : null
          ] }) : null
        ] }) : null
      ] });
    };
    const FM = ex !== "APTIS" ? A.examFormat(ex) || [] : [], tabs = [["all", t8("ckTab"), "book"]].concat(
      FM.length ? [["format", "Cấu trúc đề", "test"]] : [],
      ex === "VSTEP" ? [["levels", "Thang điểm", "chart"]] : []
    );
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      !S.some((c) => c.owned) && A.afiNote ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.afiNote(ex) }) : null,
      hoi ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Html, { h: A.startAsk(ex, 1) }) : C ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DauDangHoc, { c: C }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DauCaKhoa, { ex, S, c0, m }),
      tabs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "ck-tabs flex gap-1 overflow-x-auto", role: "group", "aria-label": "Mục", "data-tour-at": "course-tabs", children: tabs.map(([k, chu2, ve]) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", "data-filter": k, "aria-pressed": tab === k, onClick: (e2) => giu(e2.currentTarget, () => datTab(k)), children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Icon, { ve, s: 18 }),
        chu2
      ] }, k)) }) : null,
      tab === "format" ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(CauTrucDe, { ex }) : tab === "levels" ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ThangDiem, {}) : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "kc", children: [
        bang(),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(DanhSachBai, { c: m, dang: !!C && !hoi && C.id === m.id, moKhoa }, mo),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(ChiTietChang, { c: m })
      ] })
    ] });
  }
  dangKy("course", (id = "") => {
    const ky = A.examList().find((e2) => e2.toLowerCase() === id), PL = A.planned(), c0 = ky ? A.examCur(ky) || PL && A.findCourse(PL.cid) || A.trialCourse(ky) : A.findCourse(id);
    if (!c0 || c0.altOf && !c0.owned && !A.curReady(c0) && !A.dangSoan()) return null;
    const noi = { mo: c0.id };
    return {
      title: t8("ckTitle", { kythi: c0.exam }),
      crumb: [A.url.courses(), khach2() ? t8("gNavFee") : "Khóa học"],
      edit: () => "#/soan/khoa-hoc/" + noi.mo,
      path: () => A.url.course(noi.mo),
      than: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(MotKhoa, { id, c0, noi })
    };
  });

  // man/tu-van/TuVan.tsx
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  function TuVan({ M }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "tv-trang", children: [
      G().intro ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "gl-intro", children: G().intro }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(BoTuVan, { M })
    ] });
  }
  dangKy("goal", (ky) => ({
    title: G().title || "Tư vấn đạt mục tiêu",
    crumb: [A.url.courses(), "Khóa học"],
    edit: () => "#/chon-lo-trinh",
    than: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(TuVan, { M: new MayTuVan(ky) })
  }));
  function KiemTraDauVao({ ex }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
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
      than: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(KiemTraDauVao, { ex })
    };
  });

  // man/khach/HoiLoTrinh.tsx
  var import_react19 = __toESM(require_react());

  // man/khach/chung.tsx
  var import_react17 = __toESM(require_react());
  var import_jsx_runtime22 = __toESM(require_jsx_runtime());
  var K = () => A.khach;
  var U = (k, d, v) => A.dien(A.uiRaw(k) || d, v);
  var TenBe2 = () => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Html, { h: A.buddyName ? A.buddyName() : "Bé Cam" });
  function Hinh({ mood, s }) {
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Html, { h: A.buddyArt(mood, s) });
  }
  var chonKy = (XS) => {
    const g = A.guestExam(), e2 = A.goalState.get().exam;
    return XS.includes(g) ? g : XS.includes(e2) ? e2 : XS[0];
  };
  function ThanhKyThi({ XS, ex, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "sh-seg", role: "radiogroup", "aria-label": U("gExamQ", "Bạn thi gì?"), children: XS.map((e2) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", role: "radio", "data-gtex": e2, "aria-checked": e2 === ex, onClick: (ev) => bam(e2, ev.currentTarget), children: e2 }, e2)) });
  }
  var toiTuVan = (buoc) => {
    K().de.luu(null);
    K().datBuoc(buoc);
    A.loc.hash = "#/tu-van";
  };
  var NutZalo = ({ cls = "btn b-r", chu: chu2, bam }) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: cls, "data-gfzalo": "", onClick: bam || (() => A.zaloAsk(K().tomTat(K().nay()))), children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { ve: /zalo/i.test(chu2) ? "zalo" : "chat", s: 16 }),
    " " + chu2
  ] });
  function DaChon({ X: X2, nay, bam, bo }) {
    const L4 = K().daChon(X2).filter(([k]) => k !== bo);
    if (!L4.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-picks", "aria-label": U("gxPicksL", "Bạn đã chọn, bấm để sửa"), children: L4.map(
      ([k, v]) => k === nay ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { className: "gx-pick on", "data-gxnay": k, "aria-current": "step", children: v }, k) : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "gx-pick", "data-gxstep": k, title: U("gxPickEdit", "Bấm để sửa"), onClick: (e2) => bam(k, e2.currentTarget), children: [
        v,
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { ve: "pen", s: 12 })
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
      [0, "ok", "gxSay_lt2", "Mở app ra là biết hôm nay học gì."],
      [4, "hi", "gxSay_lt1", "Có ngày thi, app chia việc tới đúng hôm đó."]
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
    const v = (0, import_react17.useRef)(null), po = `assets/gioi-thieu/vd/${c}.webp`, [yen] = (0, import_react17.useState)(() => {
      const m = navigator.connection;
      return matchMedia("(prefers-reduced-motion: reduce)").matches || !!(m && (m.saveData || /2g/.test(m.effectiveType || "")));
    });
    (0, import_react17.useLayoutEffect)(() => {
      const o = v.current;
      if (!o || !("IntersectionObserver" in window)) return;
      o.muted = true;
      const io = new IntersectionObserver((es) => es.forEach((e2) => e2.isIntersecting ? void o.play().catch(() => {
      }) : o.pause()), { threshold: 0.35 });
      io.observe(o);
      return () => io.disconnect();
    }, [c]);
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-dev ph" + (nho ? " sm" : ""), "data-cv": c, children: [
      nho ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-dtt", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { children: "9:41" }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("svg", { width: "44", height: "12", viewBox: "0 0 44 12", fill: "currentColor", children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("rect", { x: "0", y: "7", width: "2.6", height: "4", rx: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("rect", { x: "4", y: "5", width: "2.6", height: "6", rx: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("rect", { x: "8", y: "2.5", width: "2.6", height: "8.5", rx: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("rect", { x: "12", y: "0", width: "2.6", height: "11", rx: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("rect", { x: "21.5", y: "0.5", width: "19", height: "10.5", rx: "3", fill: "none", stroke: "currentColor", opacity: ".45" }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("rect", { x: "23.2", y: "2.2", width: "15.6", height: "7.1", rx: "1.8" }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("rect", { x: "41.5", y: "4", width: "1.6", height: "3.6", rx: ".8", opacity: ".5" })
        ] })
      ] }),
      yen ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("img", { src: po, alt: "", loading: "lazy" }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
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
          onTimeUpdate: luc ? (e2) => luc(e2.currentTarget.currentTime) : void 0
        },
        c
      ),
      nho ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-dhm", "aria-hidden": "true" })
    ] });
  }
  var QUANH = ["book", "timer", "redo", "chart"];
  function SanKhau({ c, loi, mat = "win", co = 96, tren, chan: chan2 }) {
    const L4 = LOI[c], goc3 = (0, import_react17.useRef)(null), bong = (0, import_react17.useRef)(null), [luc, datLuc] = (0, import_react17.useState)({ c, k: 0 }), k = luc.c === c ? luc.k : 0, ma = loi ? mat : L4[k][1], MAT = loi ? [mat] : [...new Set(L4.map((x) => x[1]))];
    (0, import_react17.useLayoutEffect)(() => {
      if (!("IntersectionObserver" in window)) return;
      const co2 = document.documentElement.classList, g = goc3.current, dem = () => co2.toggle("gx-stg-in", !!document.querySelector('.gx-stg[data-in="1"]')), io = new IntersectionObserver(
        (es) => {
          es.forEach((e2) => g.dataset.in = e2.isIntersecting ? "1" : "");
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
      L4.forEach((x, j) => {
        if (giay >= x[0]) i = j;
      });
      if (i === k) return;
      datLuc({ c, k: i });
      const b = bong.current;
      b.classList.remove("gx-pop");
      void b.offsetWidth;
      b.classList.add("gx-pop");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: (tren ? "gx-stto " : "") + "gx-stg grid grid-cols-[minmax(0,1fr)_auto] [align-items:end] gap-3.5 max-759:grid-cols-[minmax(0,1fr)_188px] max-759:gap-2", "data-stg": c, "data-fix": loi ? "1" : void 0, ref: goc3, children: [
      tren ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-stchon", children: tren }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-stbe flex flex-col items-end gap-1.5 pb-7 min-w-0 max-759:pb-3 cursor-pointer", onClick: () => A.assistOpen && A.assistOpen(), children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-obub [&_p]:mx-0 [&_p]:mt-0.5 [&_p]:mb-0 gx-pop", "aria-live": "polite", ref: bong, children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TenBe2, {}),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { children: loi || U(L4[k][2], L4[k][3]) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-oart flex-none leading-[0] max-759:[&_svg]:w-21 max-759:[&_svg]:h-21", children: [
          MAT.map((m) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("span", { "data-mood": m, hidden: m !== ma, children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Hinh, { mood: m, s: co }) }, m)),
          tren ? QUANH.map((ve) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("i", { className: "gx-oq4", "aria-hidden": "true", style: { color: A.mauMuc(ve) || void 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { ve, s: 20 }) }, ve)) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-stdt", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(DienThoai, { c, luc: loi ? void 0 : doi2 }),
        chan2
      ] })
    ] });
  }
  function HocPhiThang({ ex, gm, N, nhan, dam, gon: gon4, phu, R: R0, tre }) {
    const ve = useDuLieu(), sig = String((N || {}).sig || ""), mx = Math.max(1, Math.round(+(G().mMax || 0) || 12)), m = K().thang.nay(ex, gm, sig), ST = Array.from({ length: mx }, (_, k) => k + 1), P = A.monthPlan(m, ex), hoan = A.hoanTx();
    const dat = (v) => {
      K().thang.dat(ex, Math.min(mx, Math.max(1, v)), gm, sig);
      ve();
    };
    const mua = () => {
      const XB = K().nay(), RB = XB.ex === ex && XB.goal && XB.now ? K().tinhCaThem(XB, m) : null, cid = RB && RB.ok && RB.courses.length && RB.courses[0].id || A.pathOf(ex)[0];
      const gio = { items: [{ cid, plan: "mo:" + m }] };
      if (!A.muaOn()) {
        const T = XB.ex === ex && XB.goal ? K().tomTat(XB) : null, goi = String((A.UI_TEXT || {}).zsMo || "").split("{")[0];
        return A.muaHoi(gio, T ? [T.ask, ...(T.lines || []).filter((x) => !goi || !x.startsWith(goi))] : []);
      }
      if (cid) A.checkout(gio);
    };
    const nut = (b, dau, ten, tat) => /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", className: "gx-pm w-10 h-10 rounded-12 border-[1.5px] border-line bg-card text-ink [font:600_20px/1_inherit] cursor-pointer disabled:opacity-40 disabled:cursor-default", "data-gxmo": b, "aria-label": ten, disabled: tat, onClick: () => dat(ST[ST.indexOf(m) + b] || m), children: dau });
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "gx-mo flex flex-col gap-1.5", "data-ex": ex, "data-gm": gm || 0, "data-sig": sig, children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-moh flex items-center justify-between gap-2.5", children: nhan ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-eb", children: nhan }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: U("gxMoT", "Chọn số tháng học") }) }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
        ThanhKeo,
        {
          q: "gxmo",
          moc: ST,
          nay: m,
          chu: (v) => v + " " + U("gCcMonth", "tháng"),
          nhan: U("gMoPick", "Kéo để chọn số tháng"),
          vach: A.moMarks(ST, U("gCcMonth", "tháng")),
          keo: dat,
          truoc: nut(-1, "−", U("gxMoLess", "Bớt một tháng"), m <= ST[0]),
          sau: nut(1, "+", U("gxMoMore", "Thêm một tháng"), m >= ST[ST.length - 1])
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { id: "gx-mo-info", "aria-live": "polite", children: P ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "gx-moi flex justify-between gap-3 items-start mt-1", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "[&>p]:inline [&>p]:mr-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { children: A.endLine(ex, m, gon4 && R0 ? A.moHet(R0, m, A.UI_TEXT.gxMoEnd, A.UI_TEXT.gxMoEndT) : U("gxMoEnd", "Học tới {ngay}.", { kythi: ex, ngay: A.moEnd(m).toLocaleDateString("vi-VN") })) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("p", { className: "gx-fit", children: [
          gm && !gon4 ? A.moFit(m, N || { gm }) : null,
          gm && m !== gm ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("button", { type: "button", className: "b-link ml-1 [font-size:inherit] p-0", "data-gxmo-to": gm, onClick: () => dat(gm), children: U("gxMoBack", "Về {thang} tháng", { thang: gm }) })
          ] }) : null
        ] }),
        ((h) => !gon4 || A.campLive(ex).length || m === gm && !/camp-l trong/.test(h) ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Html, { h }) : null)(A.campLine(m, ex, (x) => A.monthPlan(x, ex).price, "gxmo", "", true, (N || { gm: void 0 }).gm))
      ] }) }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "tv-mua mt-2", children: [
        P ? /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("p", { className: "tv-tien gx-mop", id: "gx-tot", "aria-live": "polite", children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Html, { h: A.campWas(m, ex, P.price) }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: A.money(P.price) }),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("small", { children: tre && gm && m <= gm ? ((G().text || {}).moLate || "{thang}").replace("{thang}", String(m)) : m + " " + U("gCcMonth", "tháng") })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: `btn ${dam ? "b-r gx-solid" : "b-o"} gx-buy`, "data-gxbuy": m, onClick: mua, children: [
          A.muaOn() ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Icon, { ve: "chat", s: 18 }),
            " "
          ] }),
          U("gxBuy", "Mua {thang} tháng", { thang: m })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "gx-sm mt-2", children: [A.packNote(ex), phu].filter(Boolean).join(" ") }),
      hoan ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "gx-sm gx-norf", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Html, { h: hoan }) }) : null
    ] });
  }

  // man/khach/KetQuaKhach.tsx
  var import_jsx_runtime23 = __toESM(require_jsx_runtime());
  var NutTaoTaiKhoan = ({ cls, children }) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: cls, "data-login": "save", "data-login-tab": "signup", children });
  function KetQuaKhach({ X: X2, toi: toi2 }) {
    const R = K().tinh(X2), zalo = A.zaloNo(), hoi = zalo ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(NutZalo, { cls: "btn b-zalo", chu: U("gfWhyZalo", "Hỏi tư vấn viên qua Zalo") }) : null;
    if (!R.ok)
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gx-res flex flex-col gap-4.5", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h2", { className: "text-22 mx-0 mt-0 mb-2", children: U("gfErrT", "Chưa tính được lộ trình") }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "muted", children: U("gfErr", "App chưa có chặng học cho mức này. Bạn chọn lại hoặc hỏi tư vấn viên nhé.") }),
        hoi
      ] }) });
    if (!R.courses.length)
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "gx-res flex flex-col gap-4.5", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h2", { className: "text-22 mx-0 mt-0 mb-2", children: U("gfHaveT", "Bạn đã đạt mức này") }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "muted", children: U("gfHave", "Trình độ của bạn đã bằng mức này. Bạn chọn mục tiêu cao hơn nhé.") }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: "btn b-o", "data-gxstep": "goal", onClick: (e2) => toi2("goal", e2.currentTarget), children: U("gxPickGoal", "Chọn mục tiêu khác") }),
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
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-res flex flex-col gap-4.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        KhungKetQua,
        {
          hai: true,
          tenGia: U("gxFeeT", "Học phí"),
          phan: [
            {
              id: "kn",
              ten: (G().text || {}).tabKn || "Gợi ý",
              than: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
                KN ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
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
                    dan: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(DanNguoiDay, { R, viSao: KN.nguoi && KN.nguoi.kind === "buoi" ? KN.nguoi.s : "" }),
                    hoanTac: MK.S.undo ? (nut) => {
                      MK.hoanTac();
                      A.tuVan.luu(MK.S);
                      veLai(nut);
                    } : null
                  }
                ) : null,
                ghi.map((n) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "text-14 text-mute mx-0 mt-2 mb-0", children: n }, n))
              ] })
            },
            coThe || !(R.cls && HE.fit !== "low") ? {
              id: "td",
              ten: (G().text || {}).tabTd || "Tốc độ",
              than: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
                coThe ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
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
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                  LopCapToc,
                  {
                    R,
                    doi: (co, nut) => {
                      MK.lop(co);
                      A.tuVan.luu(MK.S);
                      veLai(nut);
                    }
                  }
                ),
                R.cls && HE.fit !== "low" ? null : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-hpd flex flex-col gap-2 mx-0 mt-1.5 mb-3.5 text-14 text-mute", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: U("gfHpdQ", "Mỗi ngày bạn học được bao lâu?") }),
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "sh-seg", role: "radiogroup", children: GIO.map((h) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", role: "radio", "data-gf": "hpd", "data-gv": h, "aria-checked": +R.hpd === h, onClick: (e2) => traLoi("hpd", String(h), e2.currentTarget), children: A.goalHpdTx(h) }, h)) })
                ] })
              ] })
            } : null,
            {
              id: "ct",
              ten: (G().text || {}).tabCt || "Chi tiết",
              than: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "gl-sub mx-0 mt-1 mb-0 text-17 font-semibold leading-[1.35]", children: HE.sub }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "gl-why", children: R.cls ? SAY.hours : HE.big }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("ol", { className: "gx-legs [list-style:none] mx-0 mt-0 mb-3 p-0 [&_li:first-child]:[border-top:0]", children: [
                  ids.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("li", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { children: i + 1 }),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("b", { children: [
                      U("gfLeg", "Chặng {ten}", { ten: K().chang(id) }),
                      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Html, { h: A.curBtn(id) })
                    ] }),
                    tuan(id) ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan(id), "con") }) }) : null
                  ] }, id)),
                  tuan("mock") ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("li", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Icon, { ve: "timer", s: 13 }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: U("gfMockLeg", "Luyện đề trước khi thi") }),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan("mock"), "con") }) })
                  ] }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Html, { h: A.curCmp(R.speeds[0].cid) }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(KhaNangDat, { R })
              ] })
            }
          ],
          gia: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
            R.cls ? zalo ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(NutZalo, { cls: "btn b-r gx-cta gx-solid", chu: U("gfClsBtn", "Hỏi lịch lớp qua Zalo") }) : null : null,
            R.cls ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "gx-cls", children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: [U("gfClsT", "Lớp cấp tốc"), X2.ex, R.goal].join(" ") }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "muted", children: R.cls.fee ? U("gfFeeCls1", "Học phí lớp {gia}. Tư vấn viên sẽ báo lịch học.", { gia: A.money(R.cls.fee) }) : U("gfFeeCls", "Tư vấn viên sẽ báo riêng học phí và lịch lớp.") })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(HocPhiThang, { ex: R.exam, gm, N: gm ? A.moNeedOf(R) : null, nhan: KN && KN.st === "late" ? (G().text || {}).pickLate : U("gxFeeT", "Học phí"), dam: true, gon: !!gm, tre: !!KN && KN.st === "late", phu: U("gxFeeNote", "Chưa gồm lệ phí thi."), R: K().tinhCaThem(X2) }),
              zalo && A.muaOn() ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(NutZalo, { cls: "btn b-zalo", chu: treHan ? U("gfLateZalo", "Hỏi tư vấn viên qua Zalo cách kịp ngày thi") : U("gxZalo", "Hỏi thêm tư vấn viên qua Zalo") }) : null
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("p", { className: "tv-cuoi", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(NutTaoTaiKhoan, { cls: "btn b-link", children: U("gfSaveLink", "Tạo tài khoản miễn phí") + ": " + U("gfSaveHint", "Lộ trình của bạn được giữ lại").replace(/^./, (c) => c.toLowerCase()) }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
          "button",
          {
            type: "button",
            className: "btn b-link",
            "data-gfreset": "",
            onClick: (e2) => {
              K().lamLai();
              veLai(e2.currentTarget);
              scrollTo(0, 0);
            },
            children: U("gfReset", "Làm lại từ đầu")
          }
        )
      ] })
    ] });
  }

  // man/khach/TrangKhach.tsx
  var import_react18 = __toESM(require_react());
  var import_jsx_runtime24 = __toESM(require_jsx_runtime());
  function TheTo({ k, ds, ten, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "gx-oq font-bold text-[length:clamp(18px,1.6vw,20px)] mx-0 mt-1 mb-0", children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-big text-[length:clamp(40px,5vw,56px)] font-bold tracking-[-.03em] leading-none grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3 max-759:gap-2 [&>button:focus-visible]:[outline:2px_solid_var(--ac)] [&>button:focus-visible]:[outline-offset:2px]" + (ds.length > 4 ? " n5" : ds.length > 3 ? " n4" : ds.length < 3 ? " n2" : ""), role: "radiogroup", "aria-label": ten, children: ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", role: "radio", "aria-checked": "false", ...{ ["data-" + k]: x[0] }, onClick: (e2) => bam(x[0], e2.currentTarget), children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: x[1] }),
        x[2] ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: x[2] }) : null
      ] }, x[0])) })
    ] });
  }
  function HangDaChon({ k, ds, ten, nay, bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-orow2 flex items-center gap-3 flex-wrap max-600:gap-y-1.5 max-600:gap-x-2 max-600:flex-nowrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "min-w-16 text-14 font-semibold text-mute max-600:min-w-14.5 max-600:text-13", children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-pills flex flex-wrap gap-2 max-600:[&_button]:px-3.25 max-600:[&_button]:py-1.75 max-600:[&_button]:text-14", role: "radiogroup", "aria-label": ten, children: ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", role: "radio", "aria-checked": x[0] === nay, ...{ ["data-" + k]: x[0] }, onClick: (e2) => bam(x[0], e2.currentTarget), children: [
        x[0] === nay ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon, { ve: "check", s: 14 }) : null,
        x[1]
      ] }, x[0])) })
    ] });
  }
  var gon2 = (t9) => {
    const v = t9.replace(/^(Mới bắt đầu, |Khoảng )/, "");
    return v.charAt(0).toUpperCase() + v.slice(1);
  };
  var khoangMuc = (e2) => {
    const L4 = A.goalState.goals(e2).map((g) => g[0]);
    return L4.length > 2 ? U("gxExRange", "{a} đến {b}", { a: L4[0], b: L4[L4.length - 1] }) : L4.join(", ");
  };
  var hienKetQua = () => setTimeout(() => {
    const o = document.querySelector(".gx-oroute .gx-oout");
    if (o && o.getBoundingClientRect().bottom > innerHeight - 70)
      o.scrollIntoView({ block: o.offsetHeight > innerHeight - 200 ? "start" : "center", behavior: muot2() });
  }, 60);
  var xemGoi = (hpd) => {
    const X2 = K().nay();
    if (!X2.hpd) datGf({ hpd }, { hpd: 1 });
    if (X2.when === "") datGf({ whenMode: "none" }, { when: 1 });
    toiTuVan("res");
  };
  var datGf = (p, f) => A.goalState.set(Object.assign(p, { gf: Object.assign({}, A.goalState.get().gf || {}, f) }));
  function chonKyThi(e2) {
    A.store.get().gExam = e2;
    A.store.save();
    A.setGuestExam(e2);
    if (A.goalState.get().exam !== e2) datGf({ exam: e2, goal: "", now: "", tested: "", nowMode: "self" }, { goal: 0, now: 0 });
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
    const tenChang = (id, i) => {
      const I = A.COURSE_INFO[id];
      return i === 0 && R.nowFrom && I && I.to ? R.nowFrom + " → " + I.to : K().chang(id);
    };
    const lam = (g) => (v, nut) => {
      g(v);
      veLai(nut);
    };
    const tenNay = (v) => (NL.find((x) => x[0] === v) || [])[2] || v;
    const hoi = !ex ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TheTo, { k: "gxoex", ds: XS.map((e2) => [e2, e2, khoangMuc(e2)]), ten: U("gExamQ", "Bạn thi gì?"), bam: lam(chonKyThi) }) : !goal ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TheTo, { k: "gxog", ds: GL.map((g) => [g[0], g[0], g[1] || ""]), ten: U("gxOpenGoalQ", "Bạn cần đạt mức nào?"), bam: lam(chonDauRa) }) : !now ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TheTo, { k: "gxon", ds: NL.map((x) => [x[0], x[2] || x[0], gon2(x[1])]), ten: U("gxOpenNowQ", "Bây giờ bạn đang ở mức nào?"), bam: lam(chonDangO) }) : ok && !R.cls ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-orow flex flex-col gap-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-14", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "font-semibold text-mute", children: U("gxOpenHpd", "Mỗi ngày bạn học được") }),
        hpdOn ? null : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "gx-ohint text-13 text-ink2", children: U("gxOpenHpdS", "Đang tính theo mức nhiều bạn chọn, bấm để đổi") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "sh-seg gx-oseg" + (hpdOn ? "" : " gx-osug"), role: "radiogroup", "aria-label": U("gxOpenHpd", "Mỗi ngày bạn học được"), children: K().gio().map((h) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "button",
        {
          type: "button",
          role: "radio",
          "data-gxoh": h[0],
          "aria-checked": h[0] === hpd,
          onClick: (e2) => lam((v) => datGf({ hpd: +v }, { hpd: 1 }))(String(h[0]), e2.currentTarget),
          children: h[1]
        },
        h[0]
      )) })
    ] }) : null;
    const gioTx = K().tenGio(hpd);
    const lo = !du ? null : !ids.length ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "m-0 text-15 text-ink2", children: U("gxOpenNoRoute", "Mức này cần tư vấn riêng. Bạn trả lời thêm vài câu để app tính kỹ hơn nhé.") }) : R.cls ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "m-0 text-15 text-ink2", children: U("gxOpenCls", "Cấp tốc là lớp có giáo viên. Tư vấn viên sẽ báo lịch học.") }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-oout flex flex-col gap-2.5", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "text-14 text-ink2 whitespace-nowrap", children: U("gxOpenPlanT", "Lộ trình dự kiến") }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-owk flex flex-col items-end gap-0.5 text-right", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: U("gxOpenWk", "{tuan}", { tuan: A.lauR(R) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: U("gxOpenWkS", "mỗi ngày học {gio}", { gio: gioTx }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("ol", { className: "gx-olegs [list-style:none] m-0 p-0 flex flex-row gap-1.5 max-759:flex-col min-760:[&:has(>li:nth-child(4))]:grid min-760:[&:has(>li:nth-child(4))]:grid-cols-[repeat(2,minmax(0,1fr))]", children: [
        ids.map((id, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("li", { style: kieu2({ "--w": tuan(id) || 1 }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: U("gfLeg", "Chặng {ten}", { ten: tenChang(id, i) }) }),
          tuan(id) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan(id), "con") }) }) : null
        ] }, id)),
        tuan("mock") ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("li", { className: "mk", style: kieu2({ "--w": tuan("mock") }), children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: U("gxOpenMock", "Luyện đề") }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(tuan("mock"), "con") }) })
        ] }) : null
      ] }),
      R.W && RW > R.W ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "m-0 text-[13.5px] leading-[1.4] text-ink2", children: [
        U("gxOpenLate", "Bạn thi sau {w}, học {gio} mỗi ngày thì chưa kịp.", { w: A.goalWhenTx(R.W), gio: gioTx }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", className: "b-link gx-odoi", onClick: () => toiTuVan("when"), children: U("gxOpenLateB", "Đổi ngày thi") })
      ] }) : R.W && gm * 4.4 > RW + 4 ? (
        /* có ngày thi thì gói gợi ý dư hơn lộ trình (A.goalCalc chừa thời gian ôn): nói lý do, không để 3 tháng đứng cạnh Học phí 4 tháng mà khách không hiểu (30/12/2026) */
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "m-0 text-[13.5px] leading-[1.4] text-ink2", children: [
          U("gxOpenDu", "Bạn thi sau {w}. Gói {thang} tháng chừa thêm thời gian ôn.", { w: A.goalWhenTx(R.W), thang: gm }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", className: "b-link gx-odoi", onClick: () => toiTuVan("when"), children: U("gxOpenLateB", "Đổi ngày thi") })
        ] })
      ) : null
    ] });
    const sangTuVan2 = () => {
      const X1 = K().nay();
      K().datBuoc(X1.done ? "res" : X1.left[0]);
      A.loc.hash = "#/tu-van";
    };
    const V = { co: tenNay(now), dau: goal, tuan: R ? A.lauR(R) : "" }, loi = !ex ? "" : du && tuHoc && R.W && RW > R.W ? U("gxOpenSay3", "Bạn thi sau {w} mà lộ trình này cần {tuan}. Bấm Xem gói gợi ý để coi cách học hợp hơn nha!", { ...V, w: A.goalWhenTx(R.W) }) : du && tuHoc ? U("gxOpenSay2", "Từ {co} lên {dau} mất khoảng {tuan}. Bấm Xem gói gợi ý để coi kỹ hơn nha!", V) : !goal ? U("gxOpenAsk2", "Bạn cần đạt mức nào của {kythi}?", { kythi: ex }) : !now ? U("gxOpenAsk3", "Còn bây giờ bạn đang ở mức nào?") : U("gxOpenAsk4", "Mức này cần tư vấn kỹ hơn một chút nha."), hang = [];
    if (XS.length > 1 && ex) hang.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(HangDaChon, { k: "gxoex", ds: XS.map((e2) => [e2, e2]), ten: U("gxRowEx", "Kỳ thi"), nay: ex, bam: lam(chonKyThi) }, "ex"));
    if (goal && GL.length > 1) hang.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(HangDaChon, { k: "gxog", ds: GL.map((g) => [g[0], g[0]]), ten: U("gxRowGoal", "Mức cần đạt"), nay: goal, bam: lam(chonDauRa) }, "g"));
    if (now && NL.length > 1) hang.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(HangDaChon, { k: "gxon", ds: NL.map((x) => [x[0], x[2] || x[0]]), ten: U("gxRowNow", "Đang ở"), nay: now, bam: lam(chonDangO) }, "n"));
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("section", { className: "gx-open gx-bleed" + (du ? " is-done" : ""), "aria-labelledby": "gx-open-h", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-in gx-onen grid w-full", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-ohost flex flex-col min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h1", { id: "gx-open-h", className: "gx-h1", children: U("gxOpenH", "Học từng bài, có bé kèm từng câu") }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "gx-olead text-ink2 leading-[1.5]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "max-600:hidden", children: U("gxOpenLead", "Bài học, đề thi thử, sổ câu sai trong một app. Chọn kỳ thi, mức cần đạt, mức đang có là biết bạn cần học bao lâu, hết bao nhiêu.") }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "hidden max-600:inline", children: U("gxOpenLeadM", "Bài học, thi thử, sổ câu sai trong một app.") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-oroute flex flex-col", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "flex flex-wrap items-baseline justify-between gap-x-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { className: "m-0 text-17 font-bold leading-[1.3]", children: U("gxOpenCardT", "Tính toán lộ trình") }),
            raLoTrinh && !X2.done ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", className: "btn b-link gx-ongay", "data-gxroute": "", onClick: sangTuVan2, children: U("gxOpenMore", "Tính theo ngày thi") }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-opts3 flex flex-col", children: [
            hang.length ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-ohang flex flex-col", children: hang }) : null,
            hoi
          ] }),
          du ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-ores2 bg-card flex flex-col gx-rise", children: [
            lo,
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-otra" + (P ? " co-gia" : ""), children: [
              P ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-ofee flex justify-between items-baseline gap-x-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: RW > gm * 4.4 + 1 && !R.W ? U("gxOpenFeeMax", "Học phí {thang} tháng đầu", { thang: gm }) : U("gxOpenFee", "Học phí {thang} tháng", { thang: gm }) }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: A.money(P.price || 0) })
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-oacts", children: raLoTrinh ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "btn b-r gx-solid", "data-gxgoi": "", onClick: () => xemGoi(hpd), children: [
                U("gxOpenPack", "Xem gói gợi ý cho bạn") + " ",
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Icon, { ve: "next", s: 16 })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", className: "btn b-r gx-solid", "data-gxroute": "", onClick: sangTuVan2, children: U("gxOpenMore", "Tính theo ngày thi") }) })
            ] })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "gx-owait m-0 text-14 text-mute", children: U("gxOpenWait", "Chọn xong là thấy số tháng và học phí. Chưa cần tài khoản.") })
        ] }),
        !du && X2.ex && (X2.done || f.when) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-ofoot mt-3 text-[14.5px]", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("button", { type: "button", className: "btn b-link gx-ocont", "data-gxstep": X2.done ? "res" : X2.left[0], onClick: () => toiTuVan(X2.done ? "res" : X2.left[0]), children: X2.done ? U("gxOpenRes", "Xem lại lộ trình đầy đủ của bạn") : U("gxOpenCont", "Xem tiếp lộ trình của bạn") }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-ostage min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        SanKhau,
        {
          c: raLoTrinh ? "lo-trinh" : canhKy(ex),
          loi,
          mat: du && ok ? "win" : "ok",
          co: 150,
          tren: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-opick", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: U("gxOpenPick", "Bạn đồng hành học tập") }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Html, { h: A.buddyChips("tran") })
          ] }),
          chan: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { className: "gx-ocap text-13 text-mute", children: raLoTrinh ? U("gxCapLt", "Lộ trình thật trong app của một bạn đang học") : U("gxCap", "Quay từ app thật, không phải hình minh họa") })
        }
      ) })
    ] }) });
  }
  function TrongApp({ coToeic }) {
    const DS = [
      coToeic ? { c: "video-hoi", k: "gxShow1", ten: "Video tương tác", phu: "Video dừng lại hỏi, bạn trả lời rồi học tiếp.", href: "#/tu-van", ky: "TOEIC" } : { c: "lo-trinh", k: "gxShow1b", ten: "Lộ trình tới ngày thi", phu: "Mở app là biết hôm nay học gì.", href: "#/tu-van" },
      { c: "thi-thu-diem", k: "gxShow2", ten: "Thi thử có điểm ngay", phu: "Nghe, Đọc có điểm ngay. Viết, Nói tự chấm.", href: A.guestExam() === "?" ? A.url.mocks() : A.url.khoThi(A.guestExam()) },
      { c: "so-cau-sai", k: "gxShow3", ten: "Sổ câu sai", phu: "Câu nào sai, app gom lại cho bạn ôn." }
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("section", { className: "gx-show gx-bleed", "aria-labelledby": "gx-show-h", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { id: "gx-show-h", className: "gx-h2", children: U("gxShowH", "Mở app ra là thấy gì") }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4.5 mt-4 max-900:grid-cols-[1fr]", children: DS.map((x) => {
        const The = x.href ? "a" : "div";
        return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(The, { className: "gx-showt flex flex-col bg-card rounded-20 overflow-hidden no-underline text-ink [box-shadow:0_12px_30px_-20px_rgba(60,30,12,.4)] [&>div:last-child]:px-4 [&>div:last-child]:pt-3.5 [&>div:last-child]:pb-4", href: x.href, "data-gtex0": x.ky, onClick: x.ky ? () => A.setGuestExam(x.ky) : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "gx-thb [--thB:#E4E7ED] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DienThoai, { c: x.c, nho: true }) }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: U(x.k + "T", x.ten) }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: U(x.k + "S", x.phu) })
          ] })
        ] }, x.k);
      }) })
    ] }) });
  }
  var GV = [
    ["nguyen-le-minh-chi", "Nguyễn Lê Minh Chí", "CEO & Founder IELTS The Tutors", "8.0 IELTS Overall"],
    ["nguyen-thi-ngoc-huyen", "Nguyễn Thị Ngọc Huyền", "Giáo viên tại IELTS The Tutors", "8.0 IELTS Listening"],
    ["le-trong-tin", "Lê Trọng Tín", "Giáo viên tại IELTS The Tutors", "8.0 IELTS Overall"],
    ["le-thuy-nguyen", "Lê Thuỷ Nguyên", "Cố vấn học tập", "8.5 IELTS Listening"]
  ];
  function AiSoanBai() {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("section", { className: "gx-team gx-bleed", "aria-labelledby": "gx-team-h", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "gx-in", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { id: "gx-team-h", className: "gx-h2 mb-4.5", children: U("gxTeamS", "Bài học, đề luyện do đội ngũ IELTS The Tutors biên soạn") }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "grid grid-cols-[repeat(4,minmax(0,1fr))] gap-4 max-1100:grid-cols-[repeat(2,minmax(0,1fr))] max-600:grid-cols-[1fr] max-600:gap-2.5", children: GV.map(([anh, ten, vai, diem], i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("figure", { className: "gx-tm m-0 flex gap-3.5 items-center bg-card rounded-20 p-3.5 [box-shadow:0_12px_30px_-20px_rgba(60,30,12,.4)] [&_figcaption]:flex [&_figcaption]:flex-col [&_figcaption]:gap-0.75 [&_figcaption]:min-w-0 [&_b]:text-15 [&_b]:leading-[1.3] max-600:[&_img]:w-15 max-600:[&_img]:h-15", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("img", { src: `assets/gioi-thieu/gv/gv-${anh}.webp`, alt: "", loading: "lazy", width: "96", height: "96" }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("figcaption", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: U(`gxGv${i + 1}N`, ten) }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: U(`gxGv${i + 1}I`, vai) }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "tag t-red", children: U(`gxGv${i + 1}F`, diem) })
        ] })
      ] }, anh)) })
    ] }) });
  }
  function TrangKhach() {
    useDuLieu();
    (0, import_react18.useMemo)(() => K().traCu(), []);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(MoDauKhach, {}),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(TrongApp, { coToeic: K().moDau().XS.includes("TOEIC") }),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(AiSoanBai, {})
    ] });
  }

  // man/khach/HoiLoTrinh.tsx
  var import_jsx_runtime25 = __toESM(require_jsx_runtime());
  var LOI2 = {
    exam: "Mình hỏi vài câu ngắn thôi, xong là có lộ trình cho bạn.",
    goal: "Biết mức cần đạt thì mình mới chọn đúng chặng.",
    when: "Có hạn thì mình chia bài cho vừa sức bạn.",
    now: "Làm 10 câu là biết bạn đang ở đâu. Hoặc bạn tự chọn cũng được.",
    hpd: "Bạn chọn mức mình giữ đều được nha."
  };
  var lenDau = () => setTimeout(() => {
    const e2 = document.querySelector(".gx-qcol, .gx-res");
    if (e2 && e2.getBoundingClientRect().top < 0) scrollTo({ top: 0 });
  }, 0);
  function toi(buoc) {
    const cu = K().buoc() || K().nay().step;
    K().datBuoc(buoc);
    const moi = K().nay().step;
    if (moi !== cu)
      try {
        history.pushState({ gx: moi }, "");
      } catch (e2) {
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
    if (k === "goal") {
      const LD = GS.ladder(X2.ex), bac = (m) => LD.findIndex((l) => l[0] === m);
      if (X2.now && bac(v) >= 0 && bac(X2.now) >= bac(v)) luu({ goal: v, now: "", tested: "", nowMode: "self" }, { goal: 1, now: 0, score: "" });
      else luu({ goal: v }, { goal: 1 });
    }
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
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { "data-so": ds.some((x) => x[2]) ? ds.length : ds.length > 2 ? "gon" : 2, className: "gx-opts grid gap-2.5 can-hover:[&>button:hover]:bg-soft2 [&>button:active]:[transform:translateY(1px)]", role: "radiogroup", children: ds.map(([v, ten, phu]) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", role: "radio", "data-gf": k, "data-gv": v, "aria-checked": String(nay) === String(v), onClick: (e2) => traLoi(k, String(v), e2.currentTarget), children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: phu }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "next", s: 18 })
    ] }, v)) }, k);
  }
  function CauKyThi({ X: X2 }) {
    if (!X2.ex && X2.f.unsure)
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          LuaChonTo,
          {
            k: "purpose",
            ds: K().mucDich().map(([ten, ex, dau]) => [ex + " " + dau, ten, U("gxSug", "Gợi ý: {v}", { v: ex + (dau ? " " + dau : "") })]),
            nay: ""
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: U("gfWhyHint", "Mỗi nơi có yêu cầu riêng, bạn nên hỏi lại nơi nhận chứng chỉ.") }),
        A.zaloNo() ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(NutZalo, { cls: "btn b-zalo", chu: U("gfWhyZalo", "Hỏi tư vấn viên qua Zalo") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "flex justify-between gap-2.5 mt-4.5", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gf": "exam", "data-gv": "", onClick: (e2) => traLoi("exam", "", e2.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "prev", s: 14 }),
          " " + U("gfPrev", "Câu trước")
        ] }) })
      ] });
    const D = {
      VSTEP: U("gxExV", "Bậc 3, bậc 4 để tốt nghiệp, thi công chức, học thạc sĩ"),
      APTIS: U("gxExA", "Kỳ thi của British Council, cho người cần B1 hoặc B2"),
      TOEIC: U("gxExT", "Thường dùng khi đi làm, từ 450 đến 750 điểm")
    };
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      LuaChonTo,
      {
        k: "exam",
        ds: A.tuVan.kyThi().map((e2) => [e2, e2, D[e2] || ""]).concat([["?", U("gUnsure", "Chưa rõ"), U("gxExU", "Bạn cho biết mục đích, app gợi ý kỳ thi")]]),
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
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LuaChonTo, { k: "when", ds: K().mocNgay(X2.when), nay: X2.when || (theoNgay && X2.f.wd ? "date" : "") }),
      theoNgay && (X2.f.wd || X2.when === "date") ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-date", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("input", { type: "date", className: "text-16 min-h-11 px-3 py-0 rounded-12 border-[1.5px] border-line bg-card text-ink max-w-65", id: "gx-date", defaultValue: X2.S.date || "", min: A.today(), "aria-label": U("gxDateL", "Ngày thi") }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "btn b-r", "data-gxdate": "", onClick: (e2) => dung(e2.currentTarget), children: U("gxDateB", "Dùng ngày này") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: (G().hint || {}).when || "" })
    ] });
  }
  function BaiKiemTra() {
    const D = K().de, t9 = D.nay(), QS = D.cau(t9.ex, t9.set), q = QS[t9.i], cuoi = t9.i + 1 === QS.length;
    if (!q) return null;
    const chon2 = (j, xong2, nut) => {
      D.traLoi(t9, j, xong2);
      veLai(nut);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gf-test grid gap-3", "aria-live": "polite", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex justify-between gap-2.5 items-baseline", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: U("gfTestT", "Kiểm tra trình độ") }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "muted", children: U("gfTestN", "Câu {i}/{n}", { i: t9.i + 1, n: QS.length }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "gf-bar block h-1.5 [border-radius:99px] bg-soft overflow-hidden motion-reduce:[&_b]:[transition:none]", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { style: { width: Math.round(t9.i / QS.length * 100) + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "m-0 text-[16.5px] leading-[1.5] font-medium", children: q.q }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "gl-opts gf-opts grid grid-cols-[minmax(0,1fr)]", role: "radiogroup", children: (t9.perm[t9.i] || q.o.map((_, j) => j)).map((j) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", role: "radio", "data-gfa": j, "aria-checked": t9.ans[t9.i] === j, onClick: (e2) => chon2(j, false, e2.currentTarget), children: q.o[j] }, j)) }, t9.i),
      cuoi && t9.ans[t9.i] != null ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "btn b-r", "data-gfa": t9.ans[t9.i], "data-gfend": "", onClick: (e2) => chon2(t9.ans[t9.i], true, e2.currentTarget), children: U("gfEnd", "Xem kết quả") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gf-tf flex justify-between items-center gap-2.5 flex-wrap", children: [
        t9.i ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
          "button",
          {
            type: "button",
            className: "btn btn-sm b-o",
            "data-gfprev": "",
            onClick: (e2) => {
              t9.i = Math.max(0, t9.i - 1);
              D.luu(t9);
              veLai(e2.currentTarget);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "prev", s: 14 }),
              " " + U("gfPrev", "Câu trước")
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          "button",
          {
            type: "button",
            className: "btn b-link gf-sub text-mute font-medium underline [text-underline-offset:3px]",
            "data-gfquit": "",
            onClick: (e2) => {
              D.luu(null);
              veLai(e2.currentTarget);
            },
            children: U("gfQuit", "Dừng bài để tự chọn trình độ")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { className: "muted", children: U("gfTestNote", "Câu hỏi đi từ dễ đến khó. Câu nào không biết, bạn cứ chọn đáp án thấy hợp lý nhất.") })
    ] });
  }
  function KetQuaKiemTra({ X: X2 }) {
    const tuChon = String(X2.f.selfNow || ""), cu = X2.LD.some((l) => l[0] === tuChon) ? tuChon : "", khac = !!cu && cu !== X2.S.tested, can = String(X2.f.nextNeed || "").split("|").filter(Boolean), vua = K().de.vua(), cauVua = vua && vua.ex === X2.ex ? K().de.cau(vua.ex, vua.set) : [];
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-tres flex gap-3 items-start bg-grnT rounded-14 px-4 py-3.5 mx-0 mt-0 mb-3.5 [&_b]:text-16 [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-2.5", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "flex-none w-8.5 h-8.5 rounded-[50%] bg-white grid place-items-center text-grnI", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "check", s: 20 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: U("gxTestResT", "Kết quả: đúng {s} câu", { s: X2.f.score }) }),
        khac ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { children: U("gxTestDiff", "Bạn tự chọn {tu}, bài kiểm tra xếp {muc}.", { tu: cu, muc: X2.S.tested }) + (can.length === 2 ? " " + U("gxTestNeed", "Đúng từ {can} câu thì app xếp {tren}.", { can: can[0], tren: can[1] }) : "") }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "gx-sm", children: U("gxTestWhy", "Mức đang có khác thì số chặng khác, nên thời gian và học phí đổi theo. Bạn chọn mức nào cũng được.") })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { children: U("gxTestRes", "App xếp bạn ở mức {muc}. Bạn vẫn đổi được ở danh sách bên dưới.", {
          muc: (X2.LD.find((l) => l[0] === X2.S.tested) || [, X2.S.tested])[1]
        }) }),
        vua ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(CauSaiKiemTra, { ds: cauVua, ans: vua.ans }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "btn b-r gx-solid", "data-gxstep": X2.left[0] || "res", onClick: (e2) => diToi(X2.left[0] || "res", e2.currentTarget), children: [
            (khac ? U("gxTestUse", "Theo bài kiểm tra: {muc}", { muc: X2.S.tested }) : U("gxTestGo", "Dùng mức này, đi tiếp")) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "next", s: 16 })
          ] }),
          khac ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "btn b-o", "data-gf": "now", "data-gv": cu, onClick: (e2) => traLoi("now", cu, e2.currentTarget), children: U("gxTestKeep", "Giữ mức tôi chọn: {tu}", { tu: cu }) }) : null
        ] })
      ] })
    ] });
  }
  function CauTrinhDo({ X: X2 }) {
    if (X2.testing) return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(BaiKiemTra, {});
    const n = K().de.soCau(X2.ex), coDe = A.goalState.testOn() && n > 0, daLam = X2.S.nowMode === "test" && !!X2.S.tested, bac = (m) => X2.LD.findIndex((l) => l[0] === m), phut2 = (G().test || {}).minutes || 5;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      daLam && X2.f.score ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(KetQuaKiemTra, { X: X2 }) : null,
      coDe ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
          "button",
          {
            type: "button",
            className: "gx-test" + (daLam ? "" : " rec"),
            "data-gftest": "",
            onClick: (e2) => {
              if (K().de.moi(X2.ex)) K().datBuoc("now");
              veLai(e2.currentTarget);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "gx-test-ic flex-none w-11 h-11 rounded-12 bg-card grid place-items-center text-redI", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "test", s: 22 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: daLam ? U("gfRetest", "Làm đề khác") : U("gxTestT", "Làm bài {n} câu, khoảng {phut} phút", { n, phut: phut2 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: daLam ? U("gxTestDone", "Đề mới khác đề vừa làm.", { s: X2.f.score || "" }) : U("gxTestS", "Mất thêm khoảng {phut} phút, nhưng app chọn được chặng bắt đầu sát với bạn hơn.", { phut: phut2 }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "next", s: 18 })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "text-14 text-mute mx-0 mt-4.5 mb-2.5 font-semibold", children: U("gxOr", "Hoặc bạn tự chọn") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LuaChonTo, { k: "now", ds: X2.LD.filter((l) => !X2.goal || bac(X2.goal) < 0 || bac(l[0]) < bac(X2.goal)).map((l) => [l[0], l[1]]), nay: X2.now }),
      daLam ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: U("gfTestHint", "Bài này chưa kiểm tra Nghe, Nói, Viết.") }) : null
    ] });
  }
  function MotCau({ X: X2 }) {
    switch (X2.step) {
      case "exam":
        return [!X2.ex && X2.f.unsure ? U("gfWhyQ", "Bạn cần chứng chỉ để làm gì?") : U("gExamQ", "Bạn thi gì?"), /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(CauKyThi, { X: X2 })];
      case "goal":
        return [U("gxGoalQ", "Bạn cần đạt mức nào?"), /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LuaChonTo, { k: "goal", ds: X2.GL.map((x) => [x[0], x[0], x[1]]), nay: X2.goal })];
      case "when":
        return [U("gfWhenQ", "Khi nào bạn thi?"), /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(CauNgayThi, { X: X2 })];
      case "now":
        return [U("gfNowQ", "Hiện bạn đang ở trình độ nào?"), /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(CauTrinhDo, { X: X2 })];
      default:
        return [U("gfHpdQ2", "Mỗi ngày bạn học được bao lâu?"), /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LuaChonTo, { k: "hpd", ds: K().gio(), nay: X2.hpd })];
    }
  }
  function TheLoTrinh2({ ten, nhan, L: L4, ghi, mo }) {
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-pv lt-the bg-card rounded-22 border border-line [box-shadow:var(--shadow)] p-[clamp(18px,2vw,26px)] flex flex-col gap-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex items-center gap-2.5 flex-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "lt-ic flex-none inline-flex", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "map", s: 26 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h2", { className: "m-0 flex-1 min-w-0 text-20 font-bold leading-[1.3] text-ink", children: ten }),
        nhan ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "lt-nhan flex-none rounded-full px-3 py-1 text-14 font-semibold whitespace-nowrap", children: nhan }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ol", { className: "lt-ds [list-style:none] m-0 p-0 flex flex-col gap-3", "aria-hidden": mo || void 0, children: L4.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("li", { className: "lt-c relative grid grid-cols-[38px_minmax(0,1fr)] gap-x-4 items-center" + (mo ? " opacity-55" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "lt-so relative z-1 w-9.5 h-9.5 rounded-full grid place-items-center text-white not-italic text-19 font-bold leading-none", children: c.mock ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "timer", s: 18 }) : i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "lt-o rounded-14 border border-line bg-card px-4.5 py-3 min-w-0 flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "min-w-0 flex flex-col gap-0.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { className: "text-17 font-bold leading-[1.35] text-ink", children: c.ten }),
            c.phu ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { className: "text-14 leading-[1.4] text-mute", children: c.phu }) : null
          ] }),
          c.lau ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "flex-none text-14 font-semibold text-ink2 whitespace-nowrap", children: c.lau }) : null
        ] })
      ] }, c.k)) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { className: "lt-ghi m-0 flex items-start gap-2.5 rounded-12 border border-line bg-soft2 px-4 py-3 text-15 leading-[1.5]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "flex-none inline-flex mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "info", s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: ghi })
      ] })
    ] });
  }
  var phuChang = (id) => {
    const den = String((A.findCourse(id) || { target: "" }).target || "");
    if (den === "A2") return U("gxLegA2", "Chặng nền tảng cơ bản");
    if (den === "B1") return U("gxLegB1", "Mục tiêu đạt chuẩn B1");
    if (den === "B2") return U("gxLegB2", "Nâng cao lên B2");
    return den ? U("gxLegKhac", "Mục tiêu đạt {dau}", { dau: den }) : "";
  };
  function LoTrinhDan({ X: X2 }) {
    if (!X2.ex)
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        TheLoTrinh2,
        {
          mo: true,
          ten: U("gxPvT", "Lộ trình của bạn sẽ hiện ở đây"),
          L: [
            { k: "1", ten: U("gxSkLeg", "Chặng ? → ?"), lau: "? " + U("gfWeeks", "tháng") },
            { k: "2", ten: U("gxSkLeg", "Chặng ? → ?"), lau: "? " + U("gfWeeks", "tháng") },
            { k: "mock", mock: true, ten: U("gfMockLeg", "Luyện đề trước khi thi"), lau: "? " + U("gfWeeks", "tháng") }
          ],
          ghi: U("gxPvS", "Bạn trả lời đến đâu, các chặng, thời gian và học phí hiện ra đến đó.")
        }
      );
    let duong = A.pathOf(X2.ex).filter((id) => {
      const c = A.findCourse(id);
      return !!c && !c.altOf;
    });
    const cuoi = X2.goal ? duong.findIndex((id) => String(A.findCourse(id).target) === X2.goal) : -1;
    if (cuoi >= 0) duong = duong.slice(0, cuoi + 1);
    let L4 = duong.map((id) => [id, 0]), ghi = U("gxPvLv", "Chặng bắt đầu tùy vào trình độ của bạn.");
    const R = X2.goal && X2.now ? K().tinh(X2) : null;
    if (R && R.ok && R.courses.length && !R.cls) {
      const tong = R.ownW || R.weeks, SP = A.goalSplit(Object.assign({}, R, { weeks: tong })), tuan = (id) => X2.hpd ? (SP.find((x) => x.id === id) || { weeks: 0 }).weeks : 0;
      L4 = [...new Set(R.courses.map((c) => c.id))].map((id) => [id, tuan(id)]);
      if (tuan("mock")) L4.push(["mock", tuan("mock")]);
      ghi = X2.hpd ? U("gxPvWk", "Tổng cộng khoảng {tuan} nếu bạn học {gio} mỗi ngày.", { tuan: A.lauR(R), gio: K().tenGio(X2.hpd) }) : U("gxPvHpd", "Thời gian sẽ hiện khi bạn chọn giờ học mỗi ngày.");
    }
    const so2 = L4.filter(([id]) => id !== "mock").length;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      TheLoTrinh2,
      {
        ten: U("gfResT", "Lộ trình {kythi} {dau} của bạn", { kythi: X2.ex, dau: X2.goal || "" }).replace(/ {2,}/g, " "),
        nhan: U("gxLegN", "{so} chặng học", { so: so2 }),
        L: L4.map(([id, w]) => {
          const lau = w ? U("gfLegW", "khoảng {tuan}", { tuan: A.lauTx(w, "con") }) : "";
          if (id === "mock") return { k: id, mock: true, ten: U("gfMockLeg", "Luyện đề trước khi thi"), phu: U("gxLegMock", "Làm quen đề và canh giờ"), lau };
          const t9 = K().chang(id), [, chang2, nhip] = /^(\S+ → \S+)\s+(.+)$/.exec(t9) || ["", t9, ""];
          return { k: id, ten: U("gfLeg", "Chặng {ten}", { ten: chang2 }), phu: [phuChang(id), nhip].filter(Boolean).join(", "), lau };
        }),
        ghi
      }
    );
  }
  var Thoat = () => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("a", { className: "btn btn-sm b-link gx-exit inline-flex items-center gap-1.5 mr-0 -ml-2 mt-0 mb-2 text-ink2 font-semibold", href: "#/", "aria-label": U("gxExit", "Về trang chủ"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "x", s: 14 }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: " " + U("gxExit", "Về trang chủ") })
  ] });
  var NutBuoc = ({ b, i }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "on", "data-gxstep": b, "aria-label": U("gxProgGo", "Về câu {i}", { i: i + 1 }), onClick: (e2) => diToi(b, e2.currentTarget) });
  function HoiLoTrinh() {
    useDuLieu();
    (0, import_react19.useLayoutEffect)(() => {
      const nay = K().nay().step, lui2 = () => {
        const k = history.state && history.state.gx;
        if (!k) return;
        K().de.luu(null);
        K().datBuoc(k);
        A.rerenderView();
      };
      try {
        if (!history.state || history.state.gx !== nay) history.replaceState(Object.assign({}, history.state, { gx: nay }), "");
      } catch (e2) {
      }
      addEventListener("popstate", lui2);
      return () => removeEventListener("popstate", lui2);
    }, []);
    const X2 = K().nay(), BUOC2 = X2.steps;
    if (X2.step === "res")
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Html, { h: A.earlyBanner() }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Thoat, {}),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(DaChon, { X: X2, bam: diToi })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(KetQuaKhach, { X: X2, toi: diToi })
      ] });
    const i = BUOC2.indexOf(X2.step), dau = i === 0 && !X2.f.unsure && !X2.ex, [hoi, than] = MotCau({ X: X2 }), lui = i > 0 && !X2.testing, tien = X2.done && !X2.testing;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Html, { h: A.earlyBanner() }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-ask grid grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] gap-[clamp(24px,4vw,56px)] [align-items:start] pt-[clamp(8px,2vw,24px)] max-900:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("section", { className: "gx-qcol min-w-0 max-w-[620px]", "aria-live": "polite", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Thoat, {}),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
            "div",
            {
              className: "gx-steps flex gap-1.5 mx-0 mt-0 mb-3.5 [&_button:focus-visible]:[outline:2px_solid_var(--red)] [&_button:focus-visible]:[outline-offset:3px]",
              role: "progressbar",
              "aria-valuemin": 1,
              "aria-valuemax": BUOC2.length,
              "aria-valuenow": i + 1,
              "aria-label": U("gxProg", "Câu {i} trên {n}", { i: i + 1, n: BUOC2.length }),
              children: BUOC2.map((b, j) => j < i && !X2.testing ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(NutBuoc, { b, i: j }, b) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: j <= i ? "on" : "" }, b))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(DaChon, { X: X2, nay: X2.step, bam: diToi }),
          X2.testing ? null : /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "gx-askbe flex items-center gap-2.5 mx-0 mt-0 mb-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Hinh, { mood: i === BUOC2.length - 1 ? "yay" : "think", s: 40 }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(TenBe2, {}),
                ": " + U("gxBe_" + X2.step, LOI2[X2.step] || "")
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "gx-eb", children: dau ? U("gxQ1Eb", "Khoảng 1 phút, không cần tài khoản") : U("gxQEb", "Câu {i}/{n}", { i: i + 1, n: BUOC2.length }) }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h1", { className: "text-[length:clamp(24px,2.6vw,34px)] leading-[1.2] tracking-[-.02em] mx-0 mt-0.5 mb-5", children: hoi })
          ] }),
          than,
          lui || tien ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex justify-between gap-2.5 mt-4.5", children: [
            lui ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gxstep": BUOC2[i - 1], onClick: (e2) => diToi(BUOC2[i - 1], e2.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "prev", s: 14 }),
              " " + U("gfPrev", "Câu trước")
            ] }) : null,
            tien ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-gxstep": "res", onClick: (e2) => diToi("res", e2.currentTarget), children: [
              U("gxSeeRes", "Xem lộ trình") + " ",
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Icon, { ve: "next", s: 14 })
            ] }) : null
          ] }) : null,
          dau ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { className: "gx-dau text-[14.5px] text-mute mx-0 mt-3.5 mb-0", children: [
            U("gxSkip", "Muốn xem trước?") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("a", { href: A.url.courses(), children: U("gxSkipFee", "Xem học phí") })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("aside", { className: "gx-pcol sticky top-[var(--dinh,84px)] max-900:hidden", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LoTrinhDan, { X: X2 }) })
      ] })
    ] });
  }
  function chonTocDo(X2, id, nut) {
    if (!A.goalState.pacePick(A.goalState.get(), X2.R, id))
      setTimeout(() => {
        const o = document.querySelector(".gl-pask");
        if (o && o.getBoundingClientRect().bottom > innerHeight - 90) o.scrollIntoView({ block: "center", behavior: muot2() });
      }, 60);
    veLai(nut);
  }
  dangKy("guestFind", (che) => ({
    title: U("gfTitle", "Tư vấn lộ trình"),
    edit: () => "#/chu-giao-dien",
    than: che === "ask" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(HoiLoTrinh, {}) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(TrangKhach, {})
  }));

  // man/khach/HocThu.tsx
  var import_react21 = __toESM(require_react());

  // man/khach/BieuDoChang.tsx
  var import_react20 = __toESM(require_react());
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  function hinh(dau, cuoi, doc2) {
    const D = doc2 ? 16 : 24, R = 16, V = 52, r = 7, k = doc2 ? 0 : 0.24, s = doc2 ? D / V : k, mui = (x, px) => [
      ...doc2 ? [{ c: [x, px, 50, -V], a: [0, -r], b: [s * r, r] }] : [],
      { c: [x, px + D, 50, 0], a: [-s * r, -r], b: [-s * r, r] },
      ...doc2 ? [{ c: [x, px, 50, V], a: [s * r, -r], b: [0, r] }] : []
    ], nguoc = (L4) => L4.reverse().map(({ c, a, b }) => ({ c, a: b, b: a })), goc3 = [
      { c: [0, 0, 0, 0], a: [dau ? 0 : k * R, R], b: [R, 0] },
      { c: [100, cuoi ? 0 : -D, 0, 0], a: [-R, 0], b: [cuoi ? 0 : k * R, R] },
      ...cuoi ? [] : mui(100, -D),
      { c: [100, cuoi ? 0 : -D, 100, 0], a: [cuoi ? 0 : k * R, -R], b: [-R, 0] },
      { c: [0, 0, 100, 0], a: [R, 0], b: [dau ? 0 : k * R, -R] },
      ...dau ? [] : nguoc(mui(0, 0))
    ];
    const so2 = (n) => +n.toFixed(2), P = goc3.flatMap(
      ({ c, a, b }) => [0, 0.25, 0.5, 0.75, 1].map((t9) => {
        const x = `calc(${c[0]}% + ${so2(c[1] + (1 - t9) * (1 - t9) * a[0] + t9 * t9 * b[0])}px)`, y = `calc(${c[2]}% + ${so2(c[3] + (1 - t9) * (1 - t9) * a[1] + t9 * t9 * b[1])}px)`;
        return doc2 ? y + " " + x : x + " " + y;
      })
    );
    return `polygon(${P.join(",")})`;
  }
  var Huong = () => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("svg", { className: "ml-auto flex-none max-1099:hidden", width: "44", height: "18", viewBox: "0 0 44 18", fill: "none", stroke: "var(--ld)", strokeWidth: "4", "aria-hidden": "true", children: [0.25, 0.5, 0.8].map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("path", { opacity: o, d: `M${4 + i * 13} 2l7 7-7 7` }, o)) });
  var gon3 = (h) => A.goalHm(h).replace(/(giờ \d+) phút$/, "$1");
  var nua = (n) => String(Math.round(n * 2) / 2).replace(".", ",");
  function BieuDoChang({ duong, hop, the, mo = "" }) {
    const goc3 = (c) => c.altOf || c.id, hpd = +(A.goalState.get().hpd || 0) || 1.5, chang2 = duong.map(goc3).filter((id, i, L4) => L4.indexOf(id) === i), ten = (sp) => ((G().paceOptions || []).find((x) => x[0] === sp) || [sp, sp])[1], nhieu = duong.some((c) => A.COURSES.some((x) => x.altOf === goc3(c))), hang = (nhieu ? duong.map((c) => A.speedOf(c)).filter((s, i, L4) => L4.indexOf(s) === i) : [""]).map((sp) => {
      const L4 = nhieu ? duong.filter((c) => A.speedOf(c) === sp) : duong, bai = L4.reduce((t9, c) => t9 + (+c.sessions || 0), 0), gioHoc = L4.reduce((t9, c) => t9 + (+(c.hours || 0) || 0), 0);
      return { sp, ten: sp ? ten(sp) : "", L: L4, bai, moi: gioHoc && bai ? gioHoc / bai : 0, gio: Math.max(hpd, L4[0] ? A.phutItNhat(L4[0]) / 60 : 0) };
    }), trong = hang.find((h) => h.L.some((c) => hop.includes(c.id))), [chon2, datChon] = (0, import_react20.useState)(mo), dang = hang.some((h) => h.sp === chon2) ? chon2 : (trong || hang[0]).sp, lau = (h, c) => A.lauTx(A.goalLegWeeks(c.id, h.gio), "con"), cot = kieu2({ gridTemplateColumns: `repeat(${chang2.length},minmax(0,1fr))` }), moc = chang2.map((id) => {
      const c = A.findCourse(id) || duong.find((x) => goc3(x) === id);
      return (A.stageRange(c) || K().chang(c.id)).split("→").map((s) => s.trim());
    }), cungGio = hang.every((h) => h.gio === hang[0].gio), tong = (h) => [
      U("bdTong", "cả {n} chặng khoảng {lau}", { n: h.L.length, lau: A.lauTx(h.L.reduce((t9, c) => t9 + A.goalLegWeeks(c.id, h.gio), 0), "con") }),
      h.moi ? U("bdMoi", "mỗi bài khoảng {n} giờ", { n: nua(h.moi) }) : "",
      cungGio ? "" : U("bdHoc", "học {gio} mỗi ngày", { gio: gon3(h.gio) })
    ].filter(Boolean).join(", ");
    if (!hang[0] || !chang2.length) return null;
    const Moc = ({ i, chu: chu2 }) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      "span",
      {
        className: "flex-none min-w-11 h-9 px-2 grid place-items-center rounded-10 text-16 font-bold bg-[color:var(--ln)] text-[color:var(--lx)]",
        style: kieu2({ "--ln": mauChang(i).nhan, "--lx": mauChang(i).chu }),
        children: chu2
      }
    );
    const truc = /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "grid gap-x-2.5 py-3 max-1000:hidden", style: cot, "data-bdc-truc": "", children: chang2.map((id, i) => {
      const L4 = hang.map((h) => ({ h, c: h.L.find((c) => goc3(c) === id) })).filter((x) => x.c), dong = (X2) => X2.map(({ h, c }) => h.ten ? U("bdLau", "{ten}: {lau}", { ten: h.ten, lau: lau(h, c) }) : lau(h, c)).join(" · ");
      return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "flex items-center gap-2.5 min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Moc, { i, chu: moc[i][0] || "" }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "flex-1 min-w-0 flex flex-col items-center gap-1 text-14 leading-[1.4] text-ink2 text-center", style: kieu2({ "--ld": mauChang(i).nut[0] }), children: [
          hang.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { children: [
            dong(L4.slice(0, 1)),
            "​"
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "relative self-stretch h-0.5 rounded-full bg-[color:var(--ld)] opacity-45", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("i", { className: "absolute right-0 top-1/2 w-2 h-2 -mt-1 [border-top:2px_solid_var(--ld)] [border-right:2px_solid_var(--ld)] rotate-45" }) }),
          hang.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { children: [
            dong(L4.slice(1)),
            "​"
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "order-first", children: dong(L4) })
        ] }),
        i === chang2.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Moc, { i, chu: moc[i][1] || "" }) : null
      ] }, id);
    }) });
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "flex flex-col gap-4 min-1001:gap-0", "data-bdc": "", children: [
      hang.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "sh-seg self-stretch min-1001:hidden", role: "radiogroup", "aria-label": U("bdChon", "Chọn tốc độ học"), children: hang.map((h) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", role: "radio", "data-bdsp": h.sp, "aria-checked": h.sp === dang, className: "flex-1", onClick: () => datChon(h.sp), children: h.ten }, h.sp)) }) : null,
      hang.map((h, hi) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_react20.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: h.sp === dang ? "" : "max-1000:hidden", "data-bdhang": h.sp, children: [
          h.ten ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "flex items-baseline justify-between gap-x-4 gap-y-0.5 flex-wrap mb-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("h3", { className: "m-0 text-18 font-bold max-1000:sr-only", children: U("gfLegSp", "Tốc độ {ten}", { ten: h.ten }) }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "text-15 text-ink2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { className: "text-18 text-ink", children: U("bdBai", "{n} bài", { n: h.bai }) }),
              ", " + tong(h)
            ] })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "grid gap-x-2.5 gap-y-2 max-1000:grid-cols-[minmax(0,1fr)]! gx-bd", style: cot, children: h.L.map((c, vt) => {
            const i = chang2.indexOf(goc3(c)), M = mauChang(i), { ruot, chan: chan2, href } = the(c), dau = vt === 0, cuoi = vt === h.L.length - 1, lop = "relative isolate flex flex-col gap-1.5 p-5 text-ink no-underline before:absolute before:-z-1 before:inset-0 before:bg-[color:var(--lv)] before:[clip-path:var(--hd)] min-1001:before:[clip-path:var(--hn)] after:absolute after:-z-1 after:inset-px after:bg-[color:var(--lt)] after:[clip-path:var(--hd)] min-1001:after:[clip-path:var(--hn)] " + (dau ? "" : "max-1000:pt-8 min-1001:pl-11 ") + (cuoi ? "" : "max-1000:before:-bottom-4 max-1000:after:bottom-[-15px] min-1001:before:-right-6 min-1001:after:right-[-23px] "), mau = kieu2({ "--lt": M.nen[hi ? 1 : 0], "--ld": M.nut[hi ? 1 : 0], "--ln": M.nhan, "--lv": M.vien, "--lx": M.chu, "--hd": hinh(dau, cuoi, true), "--hn": hinh(dau, cuoi, false) }), trongThe = /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "flex flex-wrap items-center gap-1.5" + (hop.includes(c.id) ? "" : " max-1000:hidden") + (h.ten || hop.includes(c.id) ? "" : " hidden"), children: [
                h.ten ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "gx-lnh max-1000:hidden", children: U("gfLegSp", "Tốc độ {ten}", { ten: h.ten }) }) : null,
                hop.includes(c.id) ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "gx-lnh dam", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Icon, { ve: "check", s: 13 }),
                  U("gtFit", "Trong lộ trình")
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { className: "text-22 leading-[1.25] font-bold text-[color:var(--lx)]", children: U("gfLeg", "Chặng {ten}", { ten: A.stageRange(c) || K().chang(c.id) }) }),
                chang2.length < 4 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Huong, {}) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("small", { className: "text-14 leading-[1.45] text-ink2", children: [
                U("gtSesN", "Cả chặng {n} bài", { n: c.sessions }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "min-1001:hidden", children: U("bdKhoang", ", khoảng {lau}", { lau: lau(h, c) }) })
              ] }),
              ruot,
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "mt-auto pt-2.5 flex items-center gap-x-3 gap-y-2 flex-wrap", children: chan2 })
            ] });
            return href ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("a", { className: "gx-lc " + lop, style: mau, href, children: trongThe }, c.id) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "gx-lc " + lop, style: mau, children: trongThe }, c.id);
          }) })
        ] }),
        hi === 0 ? truc : null
      ] }, h.sp)),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "m-0 min-1001:mt-3 text-14 text-ink2", children: [cungGio ? U("bdGio", "Thời gian tính khi bạn học {gio} mỗi ngày.", { gio: gon3(hang[0].gio) }) : "", hang.some((h) => h.moi) ? U("bdGom", "Số giờ mỗi bài gồm cả phần luyện tập.") : ""].filter(Boolean).join(" ") })
    ] });
  }

  // man/khach/HocThu.tsx
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  var HET = "itts-gx-mall";
  function O({ anh, ten, phu, href }) {
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("a", { className: "gx-ti flex flex-col gap-1 text-ink no-underline max-759:grid max-759:grid-cols-[1fr] max-759:px-4 max-759:py-3.5 max-759:rounded-16 max-759:bg-soft2 [&_small]:text-mute [&_small]:text-14", href, children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "gx-thb [--thB:#E4E7ED] grid [grid-template-rows:minmax(0,1fr)] overflow-hidden bg-[color:var(--thB)] aspect-[8/7] rounded-16 px-[8%] pt-4 pb-0", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "gx-dev ph", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("img", { src: U("gxImg_" + anh.replace(/-/g, "_"), `assets/gioi-thieu/${anh}.webp`), alt: "", loading: "lazy", decoding: "async" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("small", { children: phu })
    ] });
  }
  function HocThu() {
    useDuLieu();
    (0, import_react21.useMemo)(() => K().traCu(), []);
    const [het, datHet] = (0, import_react21.useState)(() => {
      try {
        return sessionStorage.getItem(HET) === "1";
      } catch (e2) {
        return false;
      }
    });
    const tuVan = A.goalState.on();
    const XS = A.tuVan.kyThi(), ex = chonKy(XS), duong = A.pathOf(ex).map((id) => A.findCourse(A.startThay(id) || id)).filter((c) => !!c && A.courseHasLessons(c)).map((c) => c), hop = K().changHop(ex), L1 = K().baiDau(hop.length ? hop : duong.map((c) => c.id)), vaoApp = A.tryCan(), hv = A.tryHv(ex), TC = A.tryCount(ex), lo = ex.toLowerCase(), mix = A.PRACTICE.find((t9) => t9 && t9.skill === "mixed" && A.guestCan("p", t9.id) && A.testExam("p", t9.id) === ex), MD = A.modDs();
    const module = A.gModsSection(
      het ? MD : MD.slice(0, 3),
      U("gModsTry", "Module luyện thêm"),
      U("gxModsS", "Bạn làm thử ngay trong thẻ, chưa cần tài khoản.")
    );
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("section", { className: "gx-paper gx-bleed gx-thero", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "gx-in grid grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] gap-[clamp(24px,4vw,56px)] max-900:grid-cols-[1fr] [align-items:start]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "flex flex-col gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "gx-eb", children: U("gxTryEb", "Học thử miễn phí, chưa cần tài khoản") }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h1", { className: "gx-h1 text-[length:clamp(28px,3.6vw,46px)] leading-[1.1] tracking-[-.022em] mx-0 mt-1 mb-3.5", children: U("gxTryH", "Thử app như một học viên thật") }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "text-[length:clamp(15.5px,1.3vw,17.5px)] leading-[1.55] text-ink2 max-w-[600px] m-0", children: U("gxTryS", "Vào app của một học viên mẫu để xem đủ các màn, hoặc học ngay Bài 1. Chưa cần tài khoản.") }),
          XS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "gx-fex flex flex-wrap items-center gap-y-2 gap-x-3.5 mb-4 pb-3.5 [border-bottom:1px_solid_var(--line)] gx-fex0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: U("gExamQ", "Bạn thi gì?") }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
              ThanhKyThi,
              {
                XS,
                ex,
                bam: (e2, nut) => {
                  A.setGuestExam(e2);
                  veLai(nut);
                }
              }
            )
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mt-2 flex flex-wrap items-start gap-2.5", children: [
            vaoApp ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "btn b-r gx-solid gx-do", "data-trystart": hv, children: [
              U("tryGo", "Vào xem app của học viên mẫu") + " ",
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { ve: "next", s: 16 })
            ] }) : null,
            L1 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "btn gx-do " + (vaoApp ? "b-o" : "b-r gx-solid"), href: A.url.lesson(L1.s.id), children: U("gxTrial", "Học thử Bài 1 chặng {ten}", { ten: K().chang(L1.c.id) }) }) : null
          ] }),
          tuVan ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "btn b-link self-start p-0", href: "#/tu-van", children: U("gxTryFind", "Tư vấn lộ trình") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "gx-ostage flex flex-col min-w-0 max-900:static gap-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(SanKhau, { c: ex === "VSTEP" ? "thi-thu-diem" : canhKy(ex), co: 80 }) })
      ] }) }),
      duong.length ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("section", { className: "gx-sec", "aria-labelledby": "gt-ses-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "gx-sech flex items-end justify-between gap-4 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h2", { id: "gt-ses-h", className: "gx-h2", children: U("gtSesT", "Lộ trình học") }) }),
        hop.length || !tuVan ? null : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "muted", children: [
          U("gtWhich", "Chưa biết nên bắt đầu từ chặng nào?") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("a", { className: "inline-block", href: "#/tu-van", children: U("gtWhichA", "Trả lời vài câu để biết") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
          BieuDoChang,
          {
            duong,
            hop,
            the: (c) => {
              const s = A.sessionsOf(c.id)[0], xong2 = A.sessionStats(s).done;
              return {
                href: A.url.lesson(s.id),
                ruot: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "text-15 leading-[1.45] text-ink2", children: U("gtSes1", "Bài 1: {ten}", { ten: s.title || "" }) }),
                chan: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "btn gx-lnut", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { ve: "play", s: 14 }),
                    " " + (xong2 ? U("gtSesAgain", "Học lại") : U("gtSesGo", "Học ngay"))
                  ] }),
                  xong2 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("span", { className: "flex items-center gap-1 text-14 font-semibold text-[color:var(--ld)]", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { ve: "check", s: 14 }),
                    U("gtSesDone", "Đã học thử Bài 1")
                  ] }) : null
                ] })
              };
            }
          }
        )
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("section", { className: "gx-sec", "aria-labelledby": "gt-ts-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h2", { id: "gt-ts-h", className: "gx-h2", children: U("gtTestT", "Đề luyện và thi thử") }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "gx-tis", children: [
          mix ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            O,
            {
              anh: "tong-hop" + (ex === "VSTEP" ? "" : "-" + lo),
              ten: U("gxMixT", "Đề Tổng hợp"),
              phu: U("gxMixV", "Nhiều dạng bài trong một đề, chấm ngay"),
              href: A.url.exam(mix.id)
            }
          ) : null,
          TC.p ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            O,
            {
              anh: "luyen-tap-" + lo,
              ten: U("gtS2", "Luyện tập"),
              phu: U("gxPracV", "{n} đề luyện {kythi}, chấm ngay từng câu", { n: TC.p, kythi: ex }),
              href: A.url.kho(ex)
            }
          ) : null,
          TC.m ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            O,
            {
              anh: "thi-thu-" + lo,
              ten: U("gtS3", "Thi thử"),
              phu: U("gxMockV", "{n} đề thi thử {kythi}, có giờ như thi thật", { n: TC.m, kythi: ex }),
              href: A.url.khoThi(ex)
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(O, { anh: "so-cau-sai", ten: U("gxS4", "Sổ câu sai"), phu: U("gxS4v", "App lưu lại câu sai để bạn ôn"), href: A.url.kho(ex) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "gx-mods flex flex-col gap-3 items-start [&>section]:self-stretch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Html, { h: module }),
        !het && MD.length > 3 ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
          "button",
          {
            type: "button",
            className: "btn b-o gx-more",
            "data-gxmall": "",
            onClick: (e2) => {
              try {
                sessionStorage.setItem(HET, "1");
              } catch (x) {
              }
              const nut = e2.currentTarget;
              datHet(true);
              veLai(nut);
            },
            children: U("gxModsMore", "Xem thêm {n} module", { n: MD.length - 3 })
          }
        ) : null
      ] })
    ] });
  }
  dangKy("tryHub", () => ({ title: U("gxTryTitle", "Học thử"), edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(HocThu, {}) }));

  // man/khach/HocPhi.tsx
  var import_react25 = __toESM(require_react());

  // man/khach/NguoiDay.tsx
  var import_react24 = __toESM(require_react());

  // man/nen/kem1.tsx
  var import_react22 = __toESM(require_react());
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  function KhoiNguoiDay({ ex, chi, canApp }) {
    const goc3 = (0, import_react22.useRef)(null), [S, datS] = (0, import_react22.useState)(() => ({ cua: ex, S: A.k1Coi(ex) })), nay = Object.assign({}, S.cua === ex ? S.S : A.k1Coi(ex), { ai: chi }), o = A.k1O({ h: "", chi, canApp, nut: "btn b-r" }), moi = (0, import_react22.useRef)({ S: nay, o, ex });
    (0, import_react22.useEffect)(() => {
      moi.current = { S: nay, o, ex };
    });
    (0, import_react22.useEffect)(
      () => goc3.current ? A.k1Nghe(goc3.current, () => moi.current, (m) => datS({ cua: moi.current.ex, S: A.k1Giu(m) })) : void 0,
      []
    );
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { ref: goc3, className: "k1 k1-the p-5.5 rounded-18 bg-card border border-line max-900:p-4", "data-nguoi": chi, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Html, { h: A.k1Html(A.TUTOR, nay, o) }) });
  }

  // man/khach/GioiThieuGv.tsx
  var import_react23 = __toESM(require_react());
  var import_jsx_runtime29 = __toESM(require_jsx_runtime());
  var gioiGv = () => {
    const g = A.TUTOR.gioi;
    return g && g.on !== false && g.y && g.vd ? g : null;
  };
  var TAY = "chu-tay text-redI";
  var NET = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" };
  var TICH = ["M2 11.5C4.4 12.4 6.2 14.8 7.6 18C10 11.4 14 5.6 20 2", "M2 10.5C4.6 11.8 6.4 14.6 7.4 18.2C9.4 11.8 13.4 5 20.4 2.6"];
  var KHOANH = ["M30 8C58 -2 97 8 96 31C95 53 56 60 30 55C6 50 -2 32 8 18C16 7 42 2 66 7", "M24 10C50 -3 98 4 97 29C96 54 52 61 26 55C2 49 0 28 10 17C20 6 48 3 70 9"];
  function usePhongTay() {
    (0, import_react23.useEffect)(() => {
      if (document.getElementById("phong-tay")) return;
      const l = document.createElement("link");
      l.id = "phong-tay";
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap";
      document.head.appendChild(l);
    }, []);
  }
  function DoanChua({ x }) {
    let n = 0;
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { lang: "en", className: "mt-4 max-759:mt-3 text-17 font-medium leading-[46px] max-759:text-16", children: x.split(/(\[[^\]>]+>[^\]]+\])/).map((m, i) => {
      const k = /^\[([^\]>]+)>([^\]]+)\]$/.exec(m);
      if (!k) return m;
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { className: "relative inline-block mx-2.5 leading-[23px] whitespace-nowrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("del", { className: "no-underline", children: k[1] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("svg", { "aria-hidden": "true", viewBox: "0 0 100 60", preserveAspectRatio: "none", className: "absolute -left-2.5 -top-1 w-[calc(100%+20px)] h-[31px] overflow-visible text-redI", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: KHOANH[n++ % 2], ...NET, strokeWidth: "2.2", vectorEffect: "non-scaling-stroke" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ins", { className: "absolute left-1/2 bottom-[calc(100%+4px)] [transform:translateX(-50%)_rotate(-3deg)] no-underline text-[22px] leading-[18px] font-normal " + TAY, children: k[2] })
      ] }, i);
    }) });
  }
  function GioiThieuGv({ toi: toi2 }) {
    const ke = (0, import_react23.useRef)(null), [cao, datCao] = (0, import_react23.useState)(0);
    usePhongTay();
    (0, import_react23.useLayoutEffect)(() => {
      const o = ke.current;
      if (!o) return;
      const dem = () => {
        const d = o.querySelector("[data-to]");
        if (!d) return datCao(0);
        const a = o.getBoundingClientRect(), r = d.getBoundingClientRect();
        datCao(o.offsetHeight ? Math.round((28 + (r.top + r.height / 2 - a.top) * (o.offsetHeight / a.height)) * 2) / 2 : 0);
      };
      dem();
      if (typeof ResizeObserver === "undefined") return;
      const q = new ResizeObserver(dem);
      q.observe(o);
      return () => q.disconnect();
    }, []);
    const G3 = gioiGv();
    if (!G3) return null;
    const V = G3.vd, phut2 = String(A.TUTOR.mins || 60), xuong = () => {
      const e2 = toi2.current;
      if (!e2) return;
      e2.scrollIntoView({ block: "start", behavior: A.calm && A.calm() ? "auto" : "smooth" });
      e2.focus({ preventScroll: true });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { "data-gioi": "gv", className: "grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-x-12 mt-2 max-900:mt-0 max-900:grid-cols-1 max-900:gap-y-5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "flex flex-col gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { className: "m-0 text-[length:clamp(21px,2vw,26px)] leading-[1.25] tracking-[-.02em]", children: G3.t }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ul", { className: "list-none m-0 p-0 flex-1 flex flex-col justify-between gap-2.5", children: G3.y.map((y, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("li", { className: "grid grid-cols-[22px_minmax(0,1fr)] gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("svg", { "aria-hidden": "true", viewBox: "0 0 22 20", width: "22", height: "20", className: "mt-0.5 text-redI", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: TICH[i % 2], ...NET, strokeWidth: "2.7" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { className: "block text-17 leading-[1.4] max-759:text-16", children: y.t }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "block text-14 leading-[1.5] text-ink2", children: A.dien(y.s, { ...A.hanV(A.TUTOR), phut: phut2 }) })
          ] })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", "data-xuong-gia": true, className: "btn b-r self-start max-900:hidden", onClick: xuong, children: G3.nut })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("figure", { className: "m-0 px-7 py-5 rounded-20 bg-card border border-line [box-shadow:0_26px_50px_-22px_rgba(120,40,45,.28)] max-759:px-6 max-759:py-4.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("figcaption", { className: "flex flex-wrap items-center justify-between gap-x-3.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { className: "text-18 leading-[1.4]", children: V.t }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "px-3 py-0.5 rounded-full bg-soft text-13 font-semibold text-ink2", children: V.nhan }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "basis-full text-14 leading-[1.5] text-ink2", children: V.s })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DoanChua, { x: V.doan }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "mt-1 text-[20px] leading-[1.25] " + TAY, children: V.ghi }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { ref: ke, className: "relative mt-3", children: [
          cao ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("svg", { "aria-hidden": "true", viewBox: `0 0 20 ${cao + 8}`, width: "20", height: cao + 8, "data-ten": true, className: "absolute -left-5 -top-7 text-redI", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: `M13 4C6 12 3 ${cao * 0.3} 3 ${cao * 0.5}C3 ${cao * 0.8} 6 ${cao - 3} 17 ${cao}M9.5 ${cao - 6.5}L17.5 ${cao}L9.5 ${cao + 6}`, ...NET, strokeWidth: "2.3" }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h3", { className: "m-0 h-[30px] text-15 leading-[24px]", children: V.keT }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ol", { className: "list-none m-0 p-0 border border-line rounded-12 overflow-hidden text-14 leading-[22px]", children: V.ke.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("li", { "data-to": d.nhan ? 1 : void 0, className: "grid grid-cols-[74px_minmax(0,1fr)] gap-3 px-3.5 py-2 " + (d.nhan ? "bg-redT text-redI font-semibold" : i && !V.ke[i - 1].nhan ? "[box-shadow:inset_0_1px_0_var(--line)]" : ""), children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { className: "whitespace-nowrap", children: d.b }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: d.s })
          ] }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "mt-2.5 text-[20px] leading-[1.25] " + TAY, children: V.cuoi })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "hidden max-900:block sticky z-[4] bottom-[var(--tabh,0px)] -mx-4 px-4 py-2.5 bg-[var(--gxP)]", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", "data-xuong-gia": true, className: "btn b-r w-full", onClick: xuong, children: G3.nut }) })
    ] });
  }

  // man/khach/NguoiDay.tsx
  var import_jsx_runtime30 = __toESM(require_jsx_runtime());
  var phut = () => ({ phut: A.TUTOR.mins || 60 });
  var kyCua = (ai) => chonKy(A.nguoiKy(ai));
  function Trang({ ai }) {
    useDuLieu();
    const gia2 = (0, import_react24.useRef)(null);
    const mt = ai === "mentor", gioi = !mt && !!gioiGv(), kia = mt ? "gv" : "mentor", cach = mt ? A.k1Cach(A.TUTOR, { ex: kyCua(ai), ai }) : [], the = mt ? [
      { t: U("ndM1T", "Theo ngày"), s: U("ndM1S", "Hợp khi chỉ vướng bài vài hôm. Hôm nào vào phòng mới trừ một ngày."), k: "day" },
      { t: U("ndM2T", "Theo tháng"), s: U("ndM2S", "Hợp khi muốn hỏi bài thường xuyên. Ngày nào cũng vào phòng được."), k: "month" },
      { t: U("ndM3T", "Theo buổi"), s: U("ndM3S", "Hợp khi cần chữa kỹ một phần. Bạn hẹn giờ trước, Mentor kèm riêng bạn {phut} phút.", phut()), k: "buoi" }
    ].filter((x) => cach.includes(x.k)) : [
      { t: U("ndG1T", "Nhắn tư vấn viên"), s: U("ndG1S", "Bạn cho biết mục tiêu, ngày thi và giờ rảnh."), k: "" },
      { t: U("ndG2T", "Hẹn giờ học"), s: U("ndG2S", "Tư vấn viên xếp giáo viên và giờ học cho bạn."), k: "" },
      { t: U("ndG3T", "Học từng buổi"), s: U("ndG3S", "Giáo viên xem bạn mất điểm ở đâu, rồi dạy theo kế hoạch của riêng bạn."), k: "" }
    ], sang = (cls) => A.nguoiKy(kia).length ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { className: "text-15 leading-[1.5] text-ink2 m-0 " + cls, children: [
      (mt ? U("ndMQ", "Cần người lập kế hoạch học cho bạn?") : U("ndGQ", "Chỉ cần hỏi bài khi vướng?")) + " ",
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("a", { className: "b-link whitespace-nowrap", href: mt ? "#/giao-vien-1-1" : "#/hoc-cung-mentor", children: mt ? U("ndMQb", "Xem Giáo viên 1-1") : U("ndGQb", "Xem Học cùng Mentor") })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("section", { className: "gx-paper gx-bleed gx-fhero", children: /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "gx-in flex flex-col gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "flex flex-wrap items-baseline gap-x-4 gap-y-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h1", { className: "gx-h1 text-[length:clamp(24px,2.4vw,30px)] leading-[1.2] tracking-[-.022em] m-0", children: mt ? U("gNavMen", "Học cùng Mentor") : U("gNavGv", "Giáo viên 1-1") }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("p", { className: "text-15 leading-[1.5] text-ink2 m-0" + (gioi ? " max-759:hidden" : ""), children: mt ? U("ndMS", "Vướng bài thì gọi video hỏi Mentor, hoặc hẹn buổi học riêng.") : U("ndGS", "Giáo viên lập kế hoạch và dạy riêng bạn, mỗi buổi {phut} phút.", phut()) }),
          sang("max-759:hidden min-[1100px]:ml-auto")
        ] }),
        gioi ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(GioiThieuGv, { toi: gia2 }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { ref: gia2, tabIndex: -1, "data-the-gia": true, className: "outline-none scroll-mt-[calc(var(--topH,64px)+8px)]" + (gioi ? " mt-6 max-900:mt-2" : ""), children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(KhoiNguoiDay, { ex: kyCua(ai), chi: ai, canApp: mt ? `${A.esc(U("ndMCan", "Cần có gói app còn hạn."))} <a class="b-link" href="${A.url.courses()}">${A.esc(U("ndMCanB", "Xem học phí"))}</a>` : "" }, ai) }),
        sang("min-[760px]:hidden")
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "gx-sec", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: "gx-h2", children: mt ? U("ndMT", "Nên chọn cách nào?") : U("ndGT", "Học thế nào?") }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("ol", { className: "list-none m-0 p-0 grid grid-cols-3 gap-4 max-900:grid-cols-1 max-900:gap-3", children: the.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("li", { className: "rounded-18 bg-card border border-line p-4.5 flex flex-col gap-1.5 max-900:p-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { className: "text-17", children: mt ? x.t : `${i + 1}. ${x.t}` }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "text-15 leading-[1.5] text-ink2", children: x.s }),
          mt ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "mt-auto pt-1.5 text-14 font-semibold", children: x.k === "buoi" ? U("ndMKo", "Không cần gói app") : U("ndMApp", "Cần có gói app") }) : null
        ] }, x.t)) })
      ] })
    ] });
  }
  function DanHaiTrang({ ex }) {
    const X2 = A.TUTOR.text || {}, cach = A.k1Cach(A.TUTOR, { ex, ai: "mentor" }), c = cach.includes("month") ? "month" : cach.includes("day") ? "day" : "", u = c ? A.k1Unit({ ex, ai: "mentor", cach: c }) : null, gv = A.k1Gia(A.TUTOR, "gv", 1), the = [
      A.nguoiKy("mentor").length ? { h: "#/hoc-cung-mentor", t: U("gNavMen", "Học cùng Mentor"), s: U("ndHM", "Hỏi bài qua video khi vướng."), mo: c, g: u ? U("ndHMg", "{gia} mỗi {dv}, cần có gói app", { gia: A.money(u.gia), dv: c === "day" ? X2.ngay : X2.thang }) : "" } : null,
      A.nguoiKy("gv").length ? { h: "#/giao-vien-1-1", t: U("gNavGv", "Giáo viên 1-1"), mo: "buoi", s: U("ndHG", "Dạy riêng theo kế hoạch của bạn, không cần gói app."), g: gv ? U("ndHGg", "{gia} một buổi, học nhiều buổi giá thấp hơn", { gia: A.money(gv) }) : "" } : null
    ].filter((x) => !!x);
    if (!the.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("section", { className: "gx-sec", "data-tour-at": "mentor-giao-vien", children: [
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("h2", { className: "gx-h2", children: U("ndHT", "Cần người kèm thêm?") }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "grid grid-cols-2 gap-4 max-759:grid-cols-1 max-759:gap-3", children: the.map((x) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("a", { href: x.h, onClick: () => void (x.mo && A.k1Giu(Object.assign(A.k1Coi(ex), { cach: x.mo }))), "data-dan": x.h.slice(2), className: "rounded-18 bg-card border border-line p-4.5 flex flex-col gap-1 no-underline text-ink hover:bg-soft2 max-759:p-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("b", { className: "text-19", children: x.t }),
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "text-15 leading-[1.5] text-ink2", children: x.s }),
        x.g ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "text-15 leading-[1.5] font-semibold", children: x.g }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "mt-1.5 text-15 font-semibold text-redI", children: U("ndHX", "Xem chi tiết") })
      ] }, x.h)) })
    ] });
  }
  dangKy("guestNguoi", (ai) => ({ title: ai === "gv" ? U("gNavGv", "Giáo viên 1-1") : U("gNavMen", "Học cùng Mentor"), edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(Trang, { ai: ai === "gv" ? "gv" : "mentor" }) }));

  // man/khach/HocPhi.tsx
  var import_jsx_runtime31 = __toESM(require_jsx_runtime());
  var TU = "itts-gx-self";
  var GOM = [
    ["gxGet1", "Mọi chặng {goi}", "{kythi} có {so} chặng, từ {tu} tới {den}."],
    ["gxGet2", "Đề luyện, đề thi thử", "Đủ các phần, có bấm giờ."],
    ["gxGet3", "Sổ câu sai", "Câu nào sai, app gom lại cho bạn ôn."],
    ["gxGet4", "Bé kèm từng câu", "Bí chỗ nào thì hỏi bé ngay trên app."]
  ];
  function HocPhiGom({ ex }) {
    const L4 = A.pathOf(ex).map((id) => A.findCourse(id)).filter((c) => !!c && !c.altOf), RG = L4.map((c) => A.stageRange(c).split(" → ")).filter((x) => x.length === 2), V = { kythi: ex, so: L4.length, tu: RG.length ? RG[0][0] : "", den: RG.length ? RG[RG.length - 1][1] : "" };
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "gx-gets", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: U("gxGetH", "Học phí gồm") }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("ul", { children: GOM.map(([k, ten, phu], i) => /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Icon, { ve: "check", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: U(k + "T", ten, { kythi: ex, goi: A.packName(ex) }) + ":" }),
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
    (0, import_react25.useMemo)(() => K().traCu(), []);
    const giu = useGiuCho(), tuVan = A.goalState.on(), [mo, datTu] = (0, import_react25.useState)(() => {
      try {
        return sessionStorage.getItem(TU) === "1";
      } catch (e2) {
        return false;
      }
    }), tu = mo || !tuVan;
    const XS = A.tuVan.kyThi(), ex = chonKy(XS), duong = A.pathOf(ex).map((id) => A.findCourse(id)).filter((c) => !!c).map((c) => c), NE = A.gfPlanNeed(ex), gm = A.moSug(NE), X2 = K().nay(), hop = K().changHop(ex), daTuVan = !!(X2.ex === ex && X2.goal && X2.now), P1 = A.monthPlan(1, ex), eb = (A.UI_TEXT || {}).gxFeeEb;
    const cuaBan = daTuVan ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "gx-mine mb-3 [&>b]:block [&>b]:text-17 [&>b]:mb-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: U("gfResT", "Lộ trình {kythi} {dau} của bạn", { kythi: ex, dau: X2.goal }) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DaChon, { X: X2, bam: toiTuVan, bo: XS.length > 1 ? "exam" : "" })
    ] }) : null;
    const moTu = (nut) => {
      try {
        sessionStorage.setItem(TU, tu ? "0" : "1");
      } catch (e2) {
      }
      giu(nut, () => datTu(!tu));
      if (!tu)
        setTimeout(() => {
          const o = document.querySelector(".gx-selfo");
          if (o && o.getBoundingClientRect().bottom > innerHeight - 70) o.scrollIntoView({ block: "center" });
        }, 60);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Html, { h: A.earlyBanner(!A.early()) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("section", { className: "gx-paper gx-bleed gx-fhero", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "gx-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "gx-sech flex items-end justify-between gap-4 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "min-[901px]:flex min-[901px]:flex-wrap min-[901px]:items-baseline min-[901px]:gap-x-4", children: [
          eb ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "gx-eb", children: eb }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h1", { className: "gx-h1 text-[length:clamp(24px,2.4vw,30px)] leading-[1.2] tracking-[-.022em] mx-0 mt-0 mb-1", children: U("gxFeeH", "Học phí {kythi}", { kythi: ex }) }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: "text-15 leading-[1.5] text-ink2 max-w-[600px] m-0", children: U("gxFeeS", "Trả một lần, hết hạn không tự trừ tiền.") })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "gx-feeg grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] gap-4.5 [align-items:start] max-900:grid-cols-[1fr] gx-feeg2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "gx-card max-900:flex max-900:flex-col", children: [
            XS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "gx-fex flex flex-wrap items-center gap-y-2 gap-x-3.5 mb-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: U("gExamQ", "Bạn thi gì?") }),
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
                ThanhKyThi,
                {
                  XS,
                  ex,
                  bam: (e2, nut) => {
                    A.setGuestExam(e2);
                    veLai(nut);
                  }
                }
              )
            ] }) : null,
            daTuVan && gm ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
              cuaBan,
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(HocPhiThang, { ex, gm, N: NE, dam: true }, ex)
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
              P1 && !tu ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("p", { className: "gx-one mx-0 mt-0 mb-2 text-ink2 text-15 [&_small]:block [&_small]:mt-1 [&_small]:text-[14.5px]", children: [
                /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: A.money(P1.price) }),
                " " + U("moOne", "cho 1 tháng")
              ] }) : null,
              tu ? null : /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "max-900:order-1 max-900:mt-4 max-900:pt-4 max-900:[border-top:1px_solid_var(--line)]", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(HocPhiGom, { ex }) }),
              cuaBan,
              /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: (tu ? "" : "mt-3 pt-3 [border-top:1px_solid_var(--line)] ") + "gx-ask1 flex flex-col gap-2.5 [&>p]:m-0 [&>p]:text-[14.5px] [&>p]:text-ink2", children: [
                daTuVan || !tuVan || tu ? null : /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("p", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("b", { children: U("gxFeeNoT", "Chưa biết cần mấy tháng?") }),
                  " " + U("gxFeeNoS", "Bạn trả lời vài câu, app tính theo trình độ và ngày thi.")
                ] }),
                tuVan ? /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: "btn b-r gx-solid", "data-gxask": ex, onClick: () => sangTuVan(ex), children: daTuVan ? U("gxHomeBuy", "Xem lại lộ trình") : U("gNavFind", "Tư vấn lộ trình") }),
                  /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
                    "button",
                    {
                      type: "button",
                      className: `btn ${tu ? "b-q" : "b-o"} gx-selfb`,
                      "data-gxself": "",
                      "aria-expanded": tu,
                      onClick: (e2) => moTu(e2.currentTarget),
                      children: tu ? U("gxSelfX", "Ẩn phần chọn số tháng") : U("gxSelf", "Tự chọn số tháng")
                    }
                  )
                ] }) : null,
                tu ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "gx-selfo px-0 pt-1 pb-1.5", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(HocPhiThang, { ex, gm: 0, N: null }, ex) }) : null
              ] })
            ] }),
            A.zaloNo() && (A.muaOn() || !(tu || daTuVan && gm)) ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { className: "gx-fzalo mx-0 mt-2.5 mb-0", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("button", { type: "button", className: "btn b-zalo", "data-gzalo": "", onClick: () => hoiZalo(ex), children: [
              /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Icon, { ve: "zalo", s: 16 }),
              " " + U("gAsk", "Hoặc nhắn Zalo ngay")
            ] }) }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("aside", { className: "gx-fside flex flex-col gap-3.5 min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(SanKhau, { c: "so-cau-sai", co: 80 }) })
        ] }),
        daTuVan && gm || tu ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "gx-gomd mt-4.5 [&_ul]:grid-cols-4 [&_ul]:gap-4.5 max-900:[&_ul]:grid-cols-1 max-900:[&_ul]:gap-2", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(HocPhiGom, { ex }) }) : null
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("section", { className: "gx-sec", "aria-labelledby": "gx-legs-h", children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "gx-sech flex items-end justify-between gap-4 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("h2", { id: "gx-legs-h", className: "gx-h2", children: U("gCcTitleMo", "Các chặng {kythi}", { kythi: ex }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
          BieuDoChang,
          {
            duong,
            hop,
            the: (c) => {
              const hopVoi = (A.COURSE_INFO[c.id] || {}).fit;
              return {
                ruot: hopVoi ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "text-15 leading-[1.45] text-ink2", children: U("gxFitFor", "Hợp với: {v}", { v: hopVoi }) }) : null,
                chan: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("a", { className: "btn gx-lnut nhe", href: A.url.course(c.id), children: U("gCcMoreMo", "Xem chi tiết chặng") })
              };
            }
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(DanHaiTrang, { ex }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("section", { className: "gx-sec", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("p", { className: "muted", children: [
        U("gHaveAcc", "Đã có tài khoản?") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("button", { type: "button", className: "btn b-link", "data-login": "", children: U("loginBtn", "Đăng nhập") })
      ] }) })
    ] });
  }
  dangKy("guestFee", () => ({ title: U("gfFeeT", "Học phí"), edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(HocPhi, {}) }));

  // man/khach/ChangKhach.tsx
  var import_react26 = __toESM(require_react());
  var import_jsx_runtime32 = __toESM(require_jsx_runtime());
  var Muc2 = ({ nhan, chinh, phu }) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "flex flex-col gap-0.5 min-w-0", children: [
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("small", { className: "text-14 text-ink2", children: nhan }),
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { className: "text-17 leading-[1.35]", children: chinh }),
    phu ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("small", { className: "text-14 leading-[1.45] text-ink2", children: phu }) : null
  ] });
  function tenBai(c) {
    const S = A.sessionsOf(c.id), L4 = A.SYLLABUS[c.id] || [];
    if (!L4.length) return S.map((s) => ({ no: String(s.no), ten: s.title || "" }));
    return L4.map((x) => {
      const s = S.find((y) => String(y.no) === String(x[0]));
      return { no: String(x[0]), ten: s && s.title || x[1] };
    });
  }
  function ChangKhach({ c0, noi }) {
    useDuLieu();
    const giu = useGiuCho(), [id, datId] = (0, import_react26.useState)(c0.id), [du, datDu] = (0, import_react26.useState)(false), c = A.findCourse(id) || c0, ex = c.exam, I = A.COURSE_INFO[c.id] || {}, tuVan = A.goalState.on(), TD = A.tocDoCua(A.gocChang(c), c.id).filter((x) => x.c), hpd = Math.max(+(A.goalState.get().hpd || 0) || 1.5, A.phutItNhat(c) / 60), B = tenBai(c), hien = du || B.length <= 8 ? B : B.slice(0, 6), duong = A.pathOf(ex).map((x) => A.findCourse(x)).filter(Boolean);
    const goc3 = A.gocChang(c).id, dau = (duong.find((x) => x.id === c.id) || duong.find((x) => A.gocChang(x).id === goc3) || c).id, tenTd = (TD.find((x) => x.c.id === c.id) || { ten: "" }).ten;
    const doi2 = (moi, nut) => {
      noi.mo = moi;
      giu(nut, () => {
        datId(moi);
        datDu(false);
      });
      A.syncPath();
    };
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("section", { className: "gx-paper gx-bleed gx-fhero", "data-changkhach": c.id, children: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "gx-in", children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("a", { className: "inline-flex items-center gap-1.5 min-h-11 text-15 font-semibold text-ink2 no-underline", href: A.url.courses(), onClick: () => A.setGuestExam(ex), children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Icon, { ve: "back", s: 16 }),
          U("ckhVe", "Học phí {kythi}", { kythi: ex })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] gap-4.5 [align-items:start] max-900:grid-cols-[1fr]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("h1", { className: "gx-h1 text-[length:clamp(26px,3vw,38px)] leading-[1.15] tracking-[-.022em] m-0", children: U("ckhH", "{kythi}, chặng {ten}", { kythi: ex, ten: A.stageRange(c) || K().chang(c.id) }) }),
            I.who ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { className: "text-16 leading-[1.55] text-ink2 max-w-[600px] m-0", children: I.who }) : null,
            TD.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "flex flex-col gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("b", { className: "text-15", children: U("ckhTd", "Tốc độ học") }),
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "sh-seg self-start max-640:self-stretch", role: "radiogroup", "aria-label": U("ckhTd", "Tốc độ học"), children: TD.map((x) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { type: "button", role: "radio", "data-ckhtd": x.sp, "aria-checked": x.c.id === c.id, className: "max-640:flex-1", onClick: (e2) => doi2(x.c.id, e2.currentTarget), children: x.ten }, x.sp)) })
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "grid grid-cols-2 gap-x-6 gap-y-3 max-w-[600px]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Muc2, { nhan: U("ckhBai", "Số bài"), chinh: U("bdBai", "{n} bài", { n: c.sessions }) }),
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                Muc2,
                {
                  nhan: U("ckhLau", "Thời gian"),
                  chinh: U("ckhLauV", "Khoảng {lau}", { lau: A.lauTx(A.goalLegWeeks(c.id, hpd), "con") }),
                  phu: U("bdHoc", "học {gio} mỗi ngày", { gio: A.goalHm(hpd) })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "flex flex-wrap items-center gap-2.5", children: tuVan ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("a", { className: "btn b-r gx-solid", href: "#/tu-van", children: U("gNavFind", "Tư vấn lộ trình") }) : null })
          ] }),
          (I.can || []).length ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "gx-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("h2", { className: "text-17 font-bold m-0 mb-2.5", children: U("ckhCan", "Học xong, bạn có thể") }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("ul", { className: "m-0 p-0 list-none flex flex-col gap-2 text-15 leading-[1.5]", children: I.can.map((x) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("li", { className: "flex gap-2 items-start [&_svg]:flex-none [&_svg]:mt-1 [&_svg]:text-grn", children: [
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Icon, { ve: "check", s: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { children: x })
            ] }, x)) })
          ] }) : null
        ] })
      ] }) }),
      B.length ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("section", { className: "gx-sec", "aria-labelledby": "ckh-bai", children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("h2", { id: "ckh-bai", className: "gx-h2", children: U("ckhBaiT", "{n} bài trong chặng", { n: c.sessions }) }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("ol", { className: "m-0 p-0 list-none grid grid-cols-2 gap-x-8 max-759:grid-cols-[1fr]", children: hien.map((b) => {
          return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("li", { className: "flex items-center gap-3 min-h-13 py-2.5 [border-bottom:1px_solid_var(--line)]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "flex-none w-13 text-14 text-ink2", children: U("ckhBaiN", "Bài {n}", { n: b.no }) }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "flex-1 min-w-0 text-15 leading-[1.4] font-semibold", children: b.ten })
          ] }, b.no);
        }) }),
        B.length > hien.length || du ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { type: "button", className: "btn b-o self-start max-640:self-stretch", "data-ckhdu": "", onClick: (e2) => giu(e2.currentTarget, () => datDu(!du)), children: du ? U("ckhGon", "Thu gọn") : U("ckhDu", "Xem đủ {n} bài", { n: B.length }) }) : null
      ] }) : null,
      duong.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("section", { className: "gx-sec", "aria-labelledby": "ckh-legs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("h2", { id: "ckh-legs", className: "gx-h2", children: U("gCcTitleMo", "Các chặng {kythi}", { kythi: ex }) }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          BieuDoChang,
          {
            duong,
            hop: K().changHop(ex),
            mo: A.speedOf(c),
            the: (x) => ({
              ruot: (A.COURSE_INFO[x.id] || {}).fit ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "text-15 leading-[1.45] text-ink2", children: U("gxFitFor", "Hợp với: {v}", { v: A.COURSE_INFO[x.id].fit }) }) : null,
              chan: x.id === dau ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "text-15 font-semibold text-[color:var(--lx)]", children: x.id === c.id ? U("ckhDang", "Bạn đang xem") : U("ckhDangTd", "Bạn đang xem, tốc độ {ten}", { ten: tenTd }) }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("a", { className: "btn gx-lnut nhe", href: A.url.course(x.id), children: U("gCcMoreMo", "Xem chi tiết chặng") })
            })
          },
          A.speedOf(c)
        )
      ] }) : null
    ] });
  }
  dangKy("guestChang", (id = "") => {
    const ky = A.examList().find((e2) => e2.toLowerCase() === id), c0 = ky ? A.findCourse(A.pathOf(ky)[0]) : A.findCourse(id);
    if (!c0 || c0.altOf && !A.curReady(c0) && !A.dangSoan()) return null;
    const noi = { mo: c0.id };
    return {
      title: U("ckhH", "{kythi}, chặng {ten}", { kythi: c0.exam, ten: A.stageRange(c0) || K().chang(c0.id) }),
      edit: () => "#/soan/khoa-hoc/" + noi.mo,
      path: () => A.url.course(noi.mo),
      than: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(ChangKhach, { c0, noi }, c0.id)
    };
  });

  // man/mua/LienHe.tsx
  var import_jsx_runtime33 = __toESM(require_jsx_runtime());
  function LienHe({ gio, D }) {
    useDuLieu();
    const C = A.contact(), goi = String(C.hotline || "").replace(/[^\d+]/g, ""), dong = D && D.lines || [];
    return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "card empty", "data-lienhe": "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Be, { mood: "hi", s: 88 }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("h2", { children: A.uiTx("tvT") }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { className: "muted", children: A.uiTx("tvS") }),
        dong.length ? /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "w-full max-w-[420px] mx-auto text-left rounded-14 bg-soft2 px-4 py-3 text-15", children: [
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("small", { className: "block text-13 text-mute mb-1", children: A.uiTx("tvPick") }),
          dong.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "flex justify-between gap-3 py-0.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { children: x.name + (x.course && !x.name.toLowerCase().includes(x.course.toLowerCase()) ? " · " + x.course : "") }),
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("b", { className: "flex-none", children: A.money(x.price) })
          ] }, i))
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("button", { type: "button", className: "btn b-r", "data-tvhoi": "", onClick: () => A.muaHoi(dong.length ? gio : void 0), children: [
            /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Icon, { ve: "chat", s: 18 }),
            " " + A.uiTx("tvBtn")
          ] }),
          goi ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("a", { className: "btn b-o", href: "tel:" + goi, children: A.uiTx("hbCall") + " " + C.hotline }) : null
        ] }),
        dong.length ? null : /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("a", { className: "btn b-link", href: A.auth && A.auth.guest ? A.url.goal() : A.url.courses(), children: A.uiTx(A.auth && A.auth.guest ? "gNavFind" : "tvCourses") })
      ] })
    ] });
  }

  // man/mua/chung.tsx
  var import_jsx_runtime34 = __toESM(require_jsx_runtime());
  var T18 = { fontSize: 18 };
  var T14 = { fontSize: 14 };
  var gach = (n) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("s", { className: "co-was", children: A.money(n) });
  function HoanTien() {
    const h = A.hoanTx();
    return h ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: "sh-note", children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(Html, { h }) }) : null;
  }
  function DongKhoa({
    m,
    o,
    ds,
    doi: doi2,
    bo
  }) {
    const k = A.findCourse(m.cid), own = A.account().items.find((x) => x.cid === k.id), L4 = A.mua.dong(k.id, m.plan), goi = (id) => A.planOf(id, k.exam), trongBo = !A.isBundle(goi(m.plan)) && ds.some((x) => x !== m && A.isBundle(goi(x.plan)) && (A.findCourse(x.cid) || { exam: "" }).exam === k.exam);
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "grid gap-3 items-center px-3.5 py-3 border-[1.5px] border-line rounded-14 grid-cols-[minmax(170px,1fr)_230px_auto_44px] max-640:grid-cols-[minmax(0,1fr)_auto]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("a", { className: "co-it-n flex items-center gap-3 no-underline text-ink min-w-0 max-640:[grid-column:1] max-640:[grid-row:1] [&_span]:flex [&_span]:flex-col [&_span]:min-w-0 [&_small]:text-13 [&_small]:text-mute [&>svg]:flex-none", href: A.url.course(k.id), children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(Html, { h: A.levelBadge(k) }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("b", { children: A.courseName(k) }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { children: own && own.left > 0 ? (own.wait ? "Gia hạn · hạn " : "Gia hạn · đang có đến ") + A.endTx(own) : own ? "Đã hết hạn " + A.fmtDate(own.end) + " · mua lại" : k.targetName + " · " + k.sessions + " bài học" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "field max-640:[grid-column:1] max-640:[grid-row:2] [&_select]:h-10.5 [&_select]:text-14 [&_select]:px-2.5 [&_select]:py-0 max-640:[&_select]:w-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("label", { htmlFor: `${o}-p-${k.id}`, className: "vh", children: `Gói cho ${A.courseName(k)}` }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("select", { id: `${o}-p-${k.id}`, ...{ [`data-${o}plan`]: k.id }, value: m.plan, onChange: (e2) => doi2(e2.currentTarget.value, e2.currentTarget), children: A.mua.goi(k).map((p) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("option", { value: p.id, children: `${own && own.bundle ? "Gia hạn Trọn bộ " + p.months + " tháng" : A.planName(p, k.exam)} · ${A.money(p.price)}` }, p.id)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("b", { className: "co-it-pr whitespace-nowrap max-640:[grid-column:2] max-640:[grid-row:2] max-640:[justify-self:end]", children: trongBo ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { className: "co-intb", children: chu("inBundle", "Đã gồm trong Trọn bộ") }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
        L4 && L4.full ? gach(L4.full) : null,
        A.money(L4 && L4.price || 0)
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
        "button",
        {
          className: "ib max-640:[grid-column:2] max-640:[grid-row:1] max-640:[justify-self:end]",
          ...{ [`data-${o}rm`]: k.id },
          "aria-label": `Bỏ ${A.courseName(k)}`,
          title: `Bỏ khỏi ${o === "co" ? "đơn" : "giỏ"}`,
          onClick: (e2) => bo(e2.currentTarget),
          children: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(Icon, { ve: "x", s: 18 })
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
        /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("span", { style: { display: "contents" }, children: [
          truoc,
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("b", { "data-upcd": E.end, children: A.upLeft(E.end) }),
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
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { className: "co-why [&_b]:[font-variant-numeric:tabular-nums] [&_b]:[font-size:inherit]! [&_b]:font-extrabold [&_b]:whitespace-normal" + (cls ? " " + cls : ""), role: "note", children: ra.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("span", { style: { display: "contents" }, children: [
      i ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("br", {}) : null,
      x
    ] }, i)) });
  }
  function DongTien({ ten, phu, x }) {
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "co-line flex justify-between gap-3 text-14 [&>div]:flex [&>div]:flex-col [&>div]:min-w-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("b", { children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("small", { children: phu })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("span", { children: [
        x.full ? gach(x.full) : null,
        A.money(x.price)
      ] })
    ] });
  }
  function DongGiam({ O: O3, ma }) {
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
      O3.modOff ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: O3.modOffLabel || "Giảm khi mua nhiều module" }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: "−" + A.money(O3.modOff) })
      ] }) : null,
      ma ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "text-grnI font-semibold", children: [
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: "Mã " + ma }),
        /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { children: "−" + A.money(O3.promoOff) })
      ] }) : null
    ] });
  }

  // man/mua/GioHang.tsx
  var import_jsx_runtime35 = __toESM(require_jsx_runtime());
  function GioHang() {
    useDuLieu();
    const L4 = A.cart.items(), D = L4.length ? null : A.mua.donDo(), don = /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" });
    if (D) {
      const O4 = A.mua.tinhDo(D);
      return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
        don,
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Html, { h: A.cam("think", 88) }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("h2", { children: chu("coDraftT", "Bạn đang chọn dở một đơn") }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { className: "muted", children: `${O4.lines.map((x) => x.name + (x.course && !x.name.includes(x.course) ? " · " + x.course : "")).join(" + ")} · ${A.money(O4.total)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("a", { className: "btn b-r", href: D.route, "data-codraft": "", onClick: A.mua.moDo, children: chu("coDraftGo", "Thanh toán tiếp") }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
              "button",
              {
                type: "button",
                className: "btn b-o",
                "data-codraftx": "",
                onClick: (e2) => {
                  A.mua.boDo();
                  veLai(e2.currentTarget);
                },
                children: chu("coDraftX", "Bỏ đơn này")
              }
            )
          ] })
        ] })
      ] });
    }
    if (!L4.length)
      return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
        don,
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "card empty", children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(Html, { h: A.cam("think", 88) }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("h2", { children: chu("cartEmptyTitle", "Giỏ hàng đang trống") }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { className: "muted", children: chu("cartEmptyText", "Bạn bấm “Thêm vào giỏ” ở khóa muốn học. Chọn được nhiều khóa rồi thanh toán một lần.") }),
          A.auth && A.auth.guest ? /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("a", { className: "btn b-r", href: A.url.goal(), children: chu("gNavFind", "Tư vấn lộ trình") }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("a", { className: "btn b-o", href: A.url.courses(), children: chu("cartFee", "Xem học phí") })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("a", { className: "btn b-r", href: A.url.courses(), children: "Xem khóa học" })
        ] })
      ] });
    const O3 = A.orderCalc({ items: L4 });
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      don,
      /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("section", { className: "card pad stack co-main gap-5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("h2", { style: T18, children: `${L4.length} khóa trong giỏ` }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { className: "muted", style: T14, children: "Bạn chọn gói cho từng khóa. Mã giới thiệu nhập ở bước thanh toán và dùng cho cả đơn." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "flex flex-col gap-2.5", children: L4.map((m) => /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
            DongKhoa,
            {
              m,
              o: "cart",
              ds: L4,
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
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(HoanTien, {}),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "row er-nav [border-top:1px_solid_var(--line)] pt-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("a", { className: "btn b-o", href: A.url.courses(), children: "Chọn thêm khóa" }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("button", { className: "btn b-r", "data-cartgo": "", onClick: () => A.checkout({ items: A.cart.items(), fromCart: true }), children: `Thanh toán · ${A.money(O3.total)}` })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("aside", { className: "card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static", children: [
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("h2", { style: T18, children: "Tạm tính" }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { className: "flex flex-col gap-2.5", children: O3.lines.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(DongTien, { ten: x.course, phu: x.name === x.course ? x.sub : x.name, x }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14", children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)("div", { className: "co-sumrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("span", { children: "Tổng" }),
              /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("b", { children: A.money(O3.total) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(ViSao, { O: O3 })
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
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(LienHe, { gio: d && d.D, D: d && d.O });
  };
  dangKy("cart", () => ({
    title: A.muaOn() ? "Giỏ hàng" : A.uiTx("tvBtn"),
    edit: () => "#/goi-app",
    crumb: [A.url.courses(), A.shopName()],
    than: A.muaOn() ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(GioHang, {}) : lienHe()
  }));

  // man/mua/ThanhToan.tsx
  var import_react28 = __toESM(require_react());

  // man/mua/ChonGoi.tsx
  var import_react27 = __toESM(require_react());
  var import_jsx_runtime36 = __toESM(require_jsx_runtime());
  function O2(p) {
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("label", { className: "sh-opt" + (p.on ? " on" : "") + (p.tat ? " owned" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        "input",
        {
          type: p.vuong ? "checkbox" : "radio",
          name: p.ten,
          value: p.id,
          checked: p.on,
          disabled: !!p.tat,
          onChange: (e2) => p.chon(e2.currentTarget.checked, e2.currentTarget)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("span", { className: "sh-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("b", { children: [
          p.name,
          p.best ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Html, { h: A.bestMark() }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Html, { h: A.tamMark(p.tam) })
        ] }),
        p.sub ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: p.sub }) : null
      ] }),
      p.gia != null ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "sh-price", children: p.gia }) : null
    ] });
  }
  var gia = (x) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
    x.full ? gach(x.full) : null,
    A.money(x.price)
  ] });
  function TheoThang({ M, bam }) {
    const m0 = M.S.items[0], k = A.findCourse(m0.cid), n = +m0.plan.slice(3), dong = (m) => A.mua.dong(k.id, "mo:" + m), giaThang = (m) => (dong(m) || A.monthPlan(m, k.exam)).price, moc = Array.from({ length: A.goalMonthMax(A.GOAL) }, (_, i) => i + 1), N = A.moNeed(k.exam), cau = A.moFit(n, N), L4 = dong(n), xa = M.acc.items.filter((x) => A.packSame((A.findCourse(x.cid) || { exam: "" }).exam, k.exam)).sort((x, y) => (+(y.end || 0) || 0) - (+(x.end || 0) || 0))[0];
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { style: T18, children: A.packTitle(k.exam) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted", style: T14, children: A.packNote(k.exam) + (xa ? xa.left > 0 ? ` Đang có đến ${A.fmtDate(xa.end)}, số tháng bạn mua được cộng thêm sau ngày này.` : ` Đã hết hạn từ ${A.fmtDate(xa.end)}, gói mới tính từ hôm nay.` : "") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "sh-mo", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
          ThanhKeo,
          {
            q: "cos",
            moc,
            nay: n,
            chu: (m) => m + " tháng · " + A.money(giaThang(m)),
            nhan: "Số tháng",
            vach: A.moMarks(moc, "tháng"),
            tha: (m) => bam(() => M.goi("mo:" + m))
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "flex gap-2 items-center flex-wrap mx-0 mt-2 mb-0 text-14 text-mute", children: L4 && L4.early ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "tag t-red", children: `${A.early().label} −${A.early().moPct}%` }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "mx-0 mt-1 mb-0 text-13 text-mute", children: cau || /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Html, { h: A.moTierH(k.exam) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Html, { h: A.campLine(n, k.exam, giaThang, "cos", "", false, (N || { gm: 0 }).gm) })
      ] }),
      A.canUp(k.exam) && cau ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("p", { className: "sh-note", children: [
        chu("shopGoalUp", "Bạn muốn học lên mức cao hơn?"),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { href: A.url.goal(k.exam), children: A.auth && A.auth.guest ? chu("gNavFind", "Tư vấn lộ trình") : chu("shopGoalLink", "Tư vấn đạt mục tiêu") })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(HoanTien, {})
    ] });
  }
  function MotKhoa2({ M, bam }) {
    const m0 = M.S.items[0], k = A.findCourse(m0.cid), it = M.acc.items.find((x) => x.cid === k.id), bo = it && it.bundle, unit = bo ? A.units().find((u) => A.packSame(u.bundle, bo)) : it, PL = A.mua.goi(k);
    if (!/^mo:\d+$/.test(m0.plan) && !PL.some((p) => p.id === m0.plan) && PL[0]) m0.plan = PL[0].id;
    const dong = (p) => {
      const L4 = A.mua.dong(k.id, p.id);
      if (!L4) return null;
      const ten = p.afi ? p.name : bo || it && !p.bundle ? `Gia hạn ${p.months} tháng` : p.bundle && L4.upgrade ? "Nâng lên " + L4.name : L4.name, sub = p.afi ? p.sub : p.bundle && L4.upgrade ? L4.sub : !p.bundle && bo ? "Cộng cho cả " + unit.title : /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Html, { h: A.priceSub(p, k.exam) });
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        O2,
        {
          ten: "co-plan",
          id: p.id,
          name: ten,
          sub,
          gia: gia(L4),
          best: !p.afi && p.best,
          on: !!p.afi || m0.plan === p.id,
          chon: (_, nut) => bam(() => M.goi(p.id), nut)
        },
        p.id
      );
    };
    if (/^afi:/.test(m0.plan)) {
      const P1 = A.planOf(m0.plan, k.exam);
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { style: T18, children: P1 && P1.bundle ? A.afi.tx("ltName", { kythi: k.exam }) : A.courseName(k) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sh-list", children: PL.filter((p) => p.afi).map(dong) }),
        A.monthsOn() ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("a", { className: "btn b-link", href: A.url.goal(k.exam), children: "Xem gói khác" }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("details", { className: "co-more border-[1.5px] border-line rounded-14 px-3.5 py-3 [&_summary]:cursor-pointer [&_summary]:font-bold [&_summary]:text-15 [&_summary]:[list-style:revert]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("summary", { children: "Xem gói khác" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sh-list", style: { marginTop: 10 }, children: PL.filter((p) => !p.afi).map(dong) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(HoanTien, {})
      ] });
    }
    if (/^mo:/.test(m0.plan)) return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(TheoThang, { M, bam });
    const le = PL.filter((p) => !p.bundle), tron = PL.filter((p) => p.bundle), pTron = tron.find((p) => p.id === m0.plan), tu = pTron ? A.bundleQuote(pTron, k.exam).from : [], nang = tu.length > 0, g1 = /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { display: "contents" }, children: [
      tron.length ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "eyebrow mx-0 mt-1.5 -mb-1 [&:empty]:hidden", children: bo ? "" : nang ? "Hoặc chỉ mua " + A.courseName(k) : "Chỉ khóa này" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sh-list", children: le.map(dong) })
    ] }, "le"), g2 = tron.length ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { style: { display: "contents" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "eyebrow mx-0 mt-1.5 -mb-1 [&:empty]:hidden", children: `Cả lộ trình ${k.exam} · ${A.pathOf(k.exam).length} khóa` }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Html, { h: A.bundleInc(k.exam, tron[0]) }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sh-list", children: tron.map(dong) })
    ] }, "tron") : null;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { style: T18, children: bo ? "Gia hạn " + unit.title : nang ? "Nâng lên Trọn bộ " + k.exam : (it ? "Gia hạn " : "") + A.courseName(k) + (!it && tron.length ? " hoặc Trọn bộ " + k.exam : "") }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted", style: T14, children: nang ? `Bạn đã có ${tu.map((x) => x.short).join(", ")}. Nếu lên Trọn bộ, bạn học được cả lộ trình với cùng một thời hạn.` : unit ? unit.wait ? `Hạn ${A.endTx(unit)}, gói mới cộng thêm vào thời hạn đang có.` : unit.left > 0 ? `Đang có đến ${A.fmtDate(unit.end)}, gói mới được cộng thêm sau ngày này.` : `Đã hết hạn từ ${A.fmtDate(unit.end)}, gói mới tính từ hôm nay.` : `${k.targetName} · ${k.sessions} bài · ${A.termNote(k.exam)}` })
      ] }),
      pTron ? [g2, g1] : [g1, g2],
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(HoanTien, {})
    ] });
  }
  function ThemMentor({ M, D, bam }) {
    const S = M.S, [mo] = (0, import_react27.useState)(!S.items.length || !!S.mentor), combo = D.lines.some((x) => x.mentorMonths), mid = A.mentorId(S.mentor, S.qty), app = D.lines.find((x) => x.k === "app" && (x.months || 0) > 0), tran = app ? 0 : A.mentorCap(S.mentorEx), DS = A.mentorModes().filter((m) => m[0] !== "month" || app || tran > 0), dang = mid ? A.mentorMode(mid) : "", mk = DS.some((m) => m[0] === S.mmode) ? S.mmode : dang || (DS[0] || [""])[0], kem = app && mk === "month" ? A.mentorKem((A.findCourse(app.cid || "") || { exam: "" }).exam, app.months || 1) : void 0, nay = kem || (mk ? dang === mk ? A.mentorPk(mid) : A.mentorPk(A.mentorIdOf(mk, (S.mqn || {})[mk] || 1)) : void 0), khoa = combo && mk !== "day", chon2 = nay && dang === mk && !khoa ? nay.id : "", khac = dang && dang !== mk && !combo, T = nay && !khoa && !kem ? A.mentorThanh(mk, tran) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("details", { className: "co-more border-[1.5px] border-line rounded-14 px-3.5 py-3 [&_summary]:cursor-pointer [&_summary]:font-bold [&_summary]:text-15 [&_summary]:[list-style:revert]", open: mo || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("summary", { children: [
        S.items.length ? "Thêm Mentor" : "Mentor",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("small", { children: S.items.length ? "không bắt buộc" : "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "stack", style: { marginTop: 10 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("p", { className: "muted", style: T14, children: [
          A.uiTx("coMentGi") + " " + A.uiTx("coMentTurn", {
            n: +(A.MENTOR_ROOM || {}).turnMins || 10
          }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Html, { h: A.addonTipBtn ? A.addonTipBtn("") : "" })
        ] }),
        DS.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sh-seg", role: "radiogroup", "aria-label": chu("mtHow", "Cách mua Mentor"), children: DS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
          "button",
          {
            type: "button",
            role: "radio",
            "data-commode": m[0],
            "aria-checked": m[0] === mk,
            onClick: (e2) => bam(() => M.cachMentor(m[0]), e2.currentTarget),
            children: [
              dang === m[0] && m[0] !== mk ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("i", { role: "img", title: "đang chọn", "aria-label": "đang chọn", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Icon, { ve: "check", s: 14 }) }) : null,
              m[1]
            ]
          },
          m[0]
        )) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "sh-list", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(O2, { ten: "co-mentor", id: "", name: "Không thêm Mentor", on: !chon2 && !khac, chon: (_, nut) => bam(() => M.mentor(""), nut) }),
          nay ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            O2,
            {
              ten: "co-mentor",
              id: nay.id,
              name: nay.name,
              tam: nay,
              sub: khoa ? "Đã có Mentor trong gói Trọn bộ + Mentor" : nay.sub,
              gia: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_jsx_runtime36.Fragment, { children: A.money(nay.price) }),
              tat: khoa,
              on: chon2 === nay.id,
              chon: (_, nut) => bam(() => M.mentor(nay.id), nut)
            }
          ) : null,
          T ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "sh-mo px-3.5 pt-0.5 pb-2.5", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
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
        tran > 0 && mk === "month" ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "sh-note", children: A.uiTx("mtCap", { n: tran }) }) : null,
        !app && tran === 0 ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "sh-note", children: A.uiTx("mtCap0", { n: A.mentorConLai(S.mentorEx) }) }) : null
      ] })
    ] });
  }
  function ChonGoi({ M, D, bam }) {
    const S = M.S, L4 = S.items;
    let khoa = null;
    if (L4.length === 1) khoa = /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(MotKhoa2, { M, bam });
    else if (L4.length > 1)
      khoa = /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { style: T18, children: L4.length + " khóa học" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted", style: T14, children: "Chọn gói cho từng khóa. Mỗi khóa có thời hạn riêng, tính từ ngày mua." + (L4.some((x) => A.termByOpen((A.findCourse(x.cid) || { exam: "" }).exam)) ? " Khóa đang mở dần thì tính từ ngày mở đủ bài." : "") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "flex flex-col gap-2.5", children: L4.map((m) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(DongKhoa, { m, o: "co", ds: L4, doi: (goi, nut) => bam(() => M.goiKhoa(m.cid, goi), nut), bo: (nut) => bam(() => M.boKhoa(m.cid), nut) }, m.cid)) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(HoanTien, {})
      ] });
    if (S.gon && D.lines.length && !L4.length && S.mentor)
      return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("section", { className: "stack co-gon", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h2", { style: T18, children: D.lines.map((x) => x.name).join(", ") }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "muted", style: T14, children: D.lines.map((x) => x.sub || "").filter(Boolean).join(" · ") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("b", { className: "flex-none whitespace-nowrap", children: A.money(D.total) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-gonx": "", onClick: (e2) => bam(() => M.boGon(), e2.currentTarget), children: A.uiTx("coGonDoi") }) })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
      khoa,
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(ThemMentor, { M, D, bam }),
      M.errs.cart ? /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "er-err", children: M.errs.cart }) : null
    ] });
  }

  // man/mua/ThanhToan.tsx
  var import_jsx_runtime37 = __toESM(require_jsx_runtime());
  function NguoiMua({ M, bam }) {
    const B = M.S.buyer, o = (k, nhan, p) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "field" + (M.errs[k] ? " er-bad" : ""), children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("label", { htmlFor: "co-" + k, children: nhan }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("input", { id: "co-" + k, "data-buyer": k, defaultValue: B[k] || "", ...p, onChange: (e2) => M.nguoiMua(k, e2.currentTarget.value) }),
      M.errs[k] ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { className: "er-err", children: M.errs[k] }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("section", { className: "stack gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("h2", { style: T18, children: "Người mua" }),
        M.S.editBuyer ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "muted", style: T14, children: "Trung tâm dùng thông tin này để nhận ra đơn và liên hệ khi cần." }) : null
      ] }),
      M.S.editBuyer ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "form", children: [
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
        A.auth && A.auth.guest ? null : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("p", { className: "text-13 text-mute flex gap-1.5 items-start m-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "user", s: 13 }),
          " Khi bạn sửa ở đây, thông tin trong Hồ sơ cũng đổi theo."
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-acct flex items-center gap-3.5 px-4 py-3.5 border-[1.5px] border-line rounded-14 bg-soft2 max-600:p-3 max-600:gap-2.5 [&_span]:text-mute [&_span]:[word-break:break-word]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "avatar w-18 h-18 rounded-[50%] bg-acT text-acI grid place-items-center text-28 font-bold flex-none", "aria-hidden": "true", children: B.name.trim().split(/\s+/).pop().charAt(0).toUpperCase() }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { children: "Mua bằng tài khoản" }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children: B.name }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { children: [B.phone, B.email].filter(Boolean).join(" · ") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("button", { className: "btn btn-sm b-o", "data-editbuyer": "", onClick: (e2) => bam(() => M.suaNguoiMua(), e2.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "pen", s: 16 }),
          " Sửa"
        ] })
      ] })
    ] });
  }
  function OMa({ M, D, bam }) {
    const ve = useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("section", { className: "co-code flex flex-col gap-1.5 [&_label]:text-14 [&_label]:font-semibold [&_label]:text-ink2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("label", { htmlFor: "co-promo", children: chu("coCode", "Mã giới thiệu hoặc mã kích hoạt") }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "row", style: { gap: 8, flexWrap: "nowrap" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          "input",
          {
            id: "co-promo",
            "data-co": "promoIn",
            value: M.promoIn,
            placeholder: "Nhập mã nếu có",
            autoComplete: "off",
            autoCapitalize: "characters",
            maxLength: 30,
            onChange: (e2) => {
              M.promoIn = e2.currentTarget.value;
              ve();
            },
            onKeyDown: (e2) => {
              if (e2.key !== "Enter") return;
              e2.preventDefault();
              e2.currentTarget.nextElementSibling.click();
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
          "button",
          {
            className: "btn btn-sm b-o",
            "data-promo": "",
            onClick: (e2) => {
              const nut = e2.currentTarget;
              bam(() => M.datMa(nut), nut);
            },
            children: D.promo ? "Đổi mã" : "Áp dụng"
          }
        )
      ] }),
      M.promoMsg ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { className: D.promo && !M.promoBad ? "text-grnI text-13" : "er-err", role: M.promoBad ? "alert" : void 0, children: M.promoMsg }) : null,
      D.promo ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("button", { className: "btn b-link", "data-promo-x": "", onClick: (e2) => bam(() => M.boMa(), e2.currentTarget), children: "Bỏ mã" }) : null
    ] });
  }
  function CachTra({ M, D, bam }) {
    const P = A.mua.cachTra(), n = P.length;
    if (M.askPay(D) || !D.lines.length) return null;
    if (D.total <= 0)
      return D.promo ? null : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "mup-ok", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "check", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("span", { children: [
          "Đơn của bạn là ",
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children: "0đ" }),
          ", không cần thanh toán."
        ] })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("section", { className: "stack gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("h2", { style: T18, children: "Thanh toán bằng" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "co-paygrid grid gap-2 grid-cols-[repeat(var(--n,2),minmax(0,1fr))] max-900:grid-cols-[repeat(2,minmax(0,1fr))]", style: kieu2({ "--n": n <= 3 ? n : n === 4 ? 2 : 3 }), role: "radiogroup", "aria-label": "Phương thức thanh toán", children: P.map((p) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("label", { className: "sh-opt co-pm p-2.5 gap-2 min-h-13 relative [&:focus-within]:[outline:2px_solid_var(--red)] [&:focus-within]:[outline-offset:2px] [&_input]:absolute [&_input]:opacity-0 [&_input]:pointer-events-none" + (M.S.pay === p.id ? " on" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("input", { type: "radio", name: "co-pay", value: p.id, checked: M.S.pay === p.id, onChange: (e2) => bam(() => M.cachTra(p.id), e2.currentTarget) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "co-pic w-9 h-9 flex-none rounded-10 grid place-items-center bg-soft text-ink2", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: p.ic, s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "sh-tx", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children: p.short }) })
      ] }, p.id)) }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "sh-note", children: (P.find((p) => p.id === M.S.pay) || P[0]).sub })
    ] });
  }
  var Luu = ({ ic, children, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "exp-note warn", ...p, children: [
    /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: ic, s: 20 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { children })
  ] });
  function DongChep({ ten, chep, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-kv-r grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 px-0 py-2 [border-bottom:1px_solid_var(--line)] text-14", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children }),
      chep ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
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
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "copy", s: 14 }),
            " Chép"
          ]
        }
      ) : null
    ] });
  }
  function DaBao({ M }) {
    const d = new Date(+M.S.said || Date.now()), p = (n) => String(n).padStart(2, "0");
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "mup-ok co-wait items-start font-medium [&>svg]:flex-none [&>svg]:mt-0.25", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "check", s: 20 }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children: A.uiTx("ordSaidAt", {
            gio: p(d.getHours()) + ":" + p(d.getMinutes()),
            ngay: p(d.getDate()) + "/" + p(d.getMonth() + 1)
          }) }),
          " ",
          A.uiTx("coSaid") + " " + A.ordWhen()
        ] })
      ] }),
      A.zaloNo() ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { style: { margin: 0 }, children: /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("button", { type: "button", className: "btn btn-sm b-o", "data-ordzalo": M.S.oid, children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "zalo", s: 16 }),
        " ",
        chu("ordWaitZalo", "Nhắn Zalo kèm mã đơn")
      ] }) }) : null
    ] });
  }
  function ChuyenTien({ M, D }) {
    const S = M.S, P = A.mua.cachTra().find((p) => p.id === S.pay) || A.mua.cachTra()[0], ma = A.mua.noiDung(S.oid), BK = A.payInfo(), due = M.due(D), thieu = M.needMore(D), tel = A.contact().hotline;
    if (M.isOff()) {
      const w = M.don();
      return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Luu, { ic: "clock", role: "alert", children: A.uiTx(+(w.got || 0) > 0 || +(w.back || 0) > 0 ? "ordOffK" : "ordOff", { ma: S.oid }) + A.ordOffMore(w) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("section", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("h2", { style: T18, children: P.name }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "muted", style: T14, children: S.pay === "bank" ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "max-759:hidden", children: "Bạn mở app ngân hàng và chọn Quét QR. Số tiền và nội dung chuyển khoản đã được điền sẵn. Bạn giữ nguyên nội dung để trung tâm nhận ra đơn nhé." }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "hidden max-759:inline", children: A.uiTx("coHowM") })
        ] }) : S.pay === "vnpay" ? "Khi có cổng thật, bạn được chuyển sang trang VNPay để quét QR hoặc nhập thẻ. App không bao giờ hỏi số thẻ." : `Mở ứng dụng ${P.name.replace("Ví ", "")}, chọn Quét mã và xác nhận thanh toán.` })
      ] }),
      due < D.total && thieu ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Luu, { ic: "clock", role: "status", children: A.uiTx("ordLackS", { co: A.money(M.got()), tien: A.money(due) }) }) : null,
      S.said && !thieu ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DaBao, { M }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-pay flex gap-5 items-start flex-wrap max-600:justify-center max-759:flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("figure", { className: "co-qr m-0 flex flex-col items-center gap-1.5 p-3 border border-line rounded-14 bg-white [&_figcaption]:text-12 [&_figcaption]:text-[#646B79] [&>img]:max-w-55", children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("img", { src: A.mua.qr(due, ma), width: 220, height: 220, alt: `Mã QR chuyển khoản ${A.money(due)}, nội dung ${ma}` }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("figcaption", { children: "Quét bằng app ngân hàng bất kỳ" }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("button", { type: "button", className: "btn btn-sm b-o mt-0.5", "data-qrsave": A.mua.qr(due, ma), "data-qrname": `QR-${S.oid}.png`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "image", s: 14 }),
            " ",
            chu("coQrSave", "Lưu ảnh QR")
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-kv flex-1 min-w-60 flex flex-col max-600:min-w-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongChep, { ten: due < D.total ? A.uiTx("ordLackK") : "Số tiền", chep: String(due), children: A.money(due) }),
          S.pay !== "bank" ? null : String(BK.accountNo || "").trim() ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongChep, { ten: "Ngân hàng", children: BK.bankName || "" }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongChep, { ten: "Số tài khoản", chep: String(BK.accountNo).replace(/\s+/g, ""), children: BK.accountNo }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongChep, { ten: "Chủ tài khoản", children: BK.accountName || "" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("p", { className: "sh-note", children: [
            "Trung tâm đang cập nhật số tài khoản nhận tiền." + (tel ? " Gọi hotline " : ""),
            tel ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("a", { href: "tel:" + tel.replace(/[^\d+]/g, ""), children: tel }),
              " để được hướng dẫn chuyển khoản."
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongChep, { ten: S.pay === "bank" ? "Nội dung chuyển khoản" : "Mã đơn", chep: ma, children: ma })
        ] })
      ] }),
      !S.said ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "mup-ok co-wait", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "co-spin", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { children: A.uiTx("coWait") + " " + A.ordWhen() })
      ] }) : null
    ] });
  }
  var DongY = ({ M, bam }) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-agree" + (M.errs.agree ? " er-bad" : ""), children: [
    /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("label", { className: "er-chk", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("input", { type: "checkbox", "data-co": "agree", checked: !!M.S.dongY, onChange: (e2) => bam(() => M.dongY(e2.target.checked), null) }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Html, { h: A.csTx(A.uiTx("coAgree")) }) })
    ] }),
    M.errs.agree ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "er-err", role: "alert", children: M.errs.agree }) : null
  ] });
  var TomTat = ({ D }) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("aside", { className: "card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static max-900:hidden", "aria-label": "Tóm tắt đơn hàng", children: [
    /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("h2", { style: T18, children: "Đơn hàng" }),
    D.lines.length ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "flex flex-col gap-2.5", children: D.lines.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
      DongTien,
      {
        ten: x.name,
        phu: (x.sub || "") + (x.end ? ` · ${x.wait ? "hạn" : x.renew || x.ext || x.extD ? "hạn mới" : "học tới"} ${A.endTx(x)}` : ""),
        x
      },
      i
    )) }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("p", { className: "muted", style: T14, children: [
      "Chưa chọn gói nào. ",
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("a", { href: "#/chon-lo-trinh", children: "Chọn lộ trình" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14", children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongGiam, { O: D, ma: D.promo && D.promoOff ? D.promo.code + (D.promo.name ? " · " + D.promo.name : "") : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-sumrow", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { children: "Tổng thanh toán" }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children: A.money(D.total) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ViSao, { O: D })
    ] })
  ] });
  function chuNut(M, D) {
    const S = M.S, tach = (t9) => {
      const m = t9.match(/^(.*)( [\d.]+đ)$/);
      return m ? [m[1], m[2]] : [t9];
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
    (0, import_react28.useEffect)(() => {
      document.body.classList.add("co-page");
      let go = 0, t9 = 0;
      const khach3 = !!(A.auth && A.auth.guest);
      try {
        go = +(sessionStorage.getItem("itts-co-go") || 0);
        if (go && !khach3) sessionStorage.removeItem("itts-co-go");
      } catch {
      }
      if (go && Date.now() - go < 9e5 && M.S.step === 0 && !khach3)
        t9 = window.setTimeout(() => {
          const n = document.querySelector('.co-bar [data-nav="1"]');
          if (n && !n.disabled) n.click();
        }, 350);
      return () => {
        clearTimeout(t9);
        document.body.classList.remove("co-page");
      };
    }, [M]);
    (0, import_react28.useLayoutEffect)(() => {
      M.hien = due;
      if (!trong && M.tuXong()) ve();
    });
    if (trong)
      return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "card empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Html, { h: A.cam("think", 88) }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("h2", { children: "Chưa có gì để thanh toán" }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("p", { className: "muted", children: "Bạn chọn lộ trình theo mục tiêu, hoặc bấm Mua thêm để chọn Mentor và Module." }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("a", { className: "btn b-r", href: A.url.courses(), children: "Xem khóa học" }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("button", { className: "btn b-o", "data-renew": "", children: "Mua thêm" })
        ] })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Html, { h: A.afiNote ? A.afiPickNote(KT) + A.afiNote(KT) : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Html, { h: A.earlyBanner(true) }),
      /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("section", { className: "card pad stack co-main gap-5", children: [
          S.step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Html, { h: A.ordSaid && A.ordSaid() && A.ordCard ? A.ordCard() : "" }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ChonGoi, { M, D, bam }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(NguoiMua, { M, bam }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(OMa, { M, D, bam }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(CachTra, { M, D, bam })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
            A.muaOn() ? /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("button", { className: "btn b-link co-back self-start inline-flex items-center gap-1.5 p-0", "data-nav": "-1", disabled: M.busy, onClick: (e2) => bam(() => M.lui(), e2.currentTarget), children: [
              /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(Icon, { ve: "back", s: 16 }),
              " Đổi phương thức hoặc sửa đơn"
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ChuyenTien, { M, D })
          ] }),
          S.step === 0 && D.lines.length && !M.askPay(D) ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DongY, { M, bam }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-bar", children: [
            /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)("div", { className: "co-bar-t flex flex-col min-w-0 flex-[1_1_auto] max-600:flex-none [&_small]:text-12 [&_small]:text-mute [&_b]:text-20 [&_b]:font-extrabold [&_b]:whitespace-nowrap", children: [
              /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("small", { children: S.step === 0 ? "Tổng" : M.due(D) < D.total ? A.uiTx("ordLackK") : "Số tiền" }),
              /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("b", { children: due }),
              /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ViSao, { O: D, cls: "co-why-bar" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
              "button",
              {
                className: "btn b-r",
                "data-nav": "1",
                disabled: M.busy || !D.lines.length,
                onClick: (e2) => {
                  const b = e2.currentTarget;
                  bam(() => M.tien(b), b);
                },
                children: [
                  nut[0],
                  nut[1] ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "max-600:hidden", children: nut[1] }) : null
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(TomTat, { D })
      ] })
    ] });
  }
  dangKy("checkout", (cid) => {
    const M = A.mua.don(cid);
    if (!M) return null;
    const c = M.c;
    if (M.lienHe()) return { title: A.uiTx("tvBtn"), edit: () => "#/thanh-toan", crumb: [A.url.courses(), A.shopName()], path: () => A.url.checkout(cid), than: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(LienHe, { gio: M.S, D: M.daChon ? A.orderCalc(M.S) : null }) };
    return {
      title: M.mode === "renew" ? "Gia hạn khóa học" : "Thanh toán",
      edit: () => M.S.step >= 2 ? "#/thanh-toan" : "#/goi-app",
      crumb: c ? A.isBundle(A.planOf((M.S.items[0] || { plan: "" }).plan, c.exam)) ? [A.url.courses(), A.shopName()] : [A.url.course(c.id), A.courseName(c)] : M.S.fromCart ? [A.url.cart(), "Giỏ hàng"] : [A.url.courses(), A.shopName()],
      path: () => A.url.checkout(cid),
      than: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(ThanhToan, { M })
    };
  });

  // man/mua/BienNhan.tsx
  var import_jsx_runtime38 = __toESM(require_jsx_runtime());
  var BUOC = ["Chọn gói", "Người mua", "Thanh toán", "Hoàn tất"];
  var Dong = ({ ten, children }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("b", { children })
  ] });
  function QuaTang({ o }) {
    const qua = o.lines.find((x) => x.giftMentor), cho2 = A.mentor().pend;
    if (!qua && !o.lines.some((x) => x.mentorMonths)) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "mup-ok flex-wrap gap-2.5 justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Icon, { ve: "sparkle", s: 16 }),
        " ",
        [
          qua ? `Quà tặng: ${qua.giftMentor} ngày Mentor định hướng (đã cộng vào số ngày Mentor)` : "",
          cho2 ? `Mentor ${cho2} tháng chưa bắt đầu, bấm Bắt đầu Mentor khi bạn cần` : ""
        ].filter(Boolean).join(". ") + "."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { className: "row", style: { gap: 8 }, children: cho2 ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { className: "btn btn-sm b-r", "data-mentorstart": "", children: "Bắt đầu Mentor" }) : null })
    ] });
  }
  function BienNhan({ o }) {
    useDuLieu();
    const app = o.lines.find((x) => x.k === "app"), my = A.myCourse(), vao = app && app.bundle && (app.cids || []).includes(my) ? my : app && app.cid || "", han = o.lines.filter((x) => x.endAt || x.waitTx).map((x) => {
      const e2 = x.waitTx ? A.account().items.find((i) => i.cid === x.cid) : null;
      return e2 ? { ...x, endAt: +e2.end, waitTx: e2.wait ? A.endTx(e2) : "" } : x;
    }), ten = (x) => x.k === "app" ? x.bundle ? x.course : "Khóa " + x.course : x.name;
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("section", { className: "card pad stack co-main gap-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("ol", { className: "er-wsteps co-steps", children: BUOC.map((t9) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("li", { className: "done", children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("i", { children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Icon, { ve: "check", s: 12 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { children: t9 })
        ] }, t9)) }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "row co-done", style: { justifyContent: "flex-start", gap: 16, flexWrap: "nowrap" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Html, { h: A.cam("win", 80) }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("h2", { style: { fontSize: 22 }, children: o.total > 0 ? "Thanh toán thành công" : "Đã xác nhận đơn 0đ" }),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("p", { className: "muted", style: T14, children: han.length ? han.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("span", { style: { display: "contents" }, children: [
              (i ? " · " : "") + ten(x) + (x.waitTx ? ": hạn " : " dùng đến "),
              /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("b", { children: x.waitTx || A.fmtDate(x.endAt) })
            ] }, i)) : "Gói đã được thêm vào tài khoản của bạn." })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(QuaTang, { o }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "er-kv", children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Dong, { ten: "Mã đơn", children: o.id }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Dong, { ten: "Ngày mua", children: A.fmtDate(o.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Dong, { ten: "Người mua", children: o.buyer.name }),
          o.buyer.email ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Dong, { ten: "Email", children: o.buyer.email }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Dong, { ten: "Đã thanh toán", children: A.money(o.total) }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Dong, { ten: "Phương thức", children: A.mua.tenCachTra(o.pay) }),
          o.promo ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Dong, { ten: "Mã giới thiệu", children: o.promo }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "row er-nav [border-top:1px_solid_var(--line)] pt-4", style: { justifyContent: "flex-start", gap: 10 }, children: [
          app ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("a", { className: "btn b-r", href: A.url.course(vao), children: "Vào " + (app.bundle ? A.courseName(A.findCourse(vao)) : app.course) }) : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("a", { className: "btn b-r", href: "#/", children: "Về trang chủ" }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("a", { className: "btn b-o", href: A.url.profile(), children: "Xem lịch sử mua" }),
          A.coHopDong(o.id) && /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("button", { type: "button", className: "btn b-o", "data-hopdong": o.id, children: A.uiTx("hdBtn") })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("aside", { className: "card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static", children: [
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("h2", { style: T18, children: "Chi tiết" }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "flex flex-col gap-2.5", children: o.lines.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DongTien, { ten: x.name, phu: x.sub, x: { ...x, full: 0 } }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14", children: [
          /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DongGiam, { O: o, ma: o.promo }),
          /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "co-sumrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { children: "Đã thanh toán" }),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("b", { children: A.money(o.total) })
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
      than: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(BienNhan, { o })
    } : null;
  });

  // man/nen/KhongThay.tsx
  var import_jsx_runtime39 = __toESM(require_jsx_runtime());
  var KHU = [
    [A.url.practice(), "Luyện tập"],
    [A.url.mocks(), "Thi thử"],
    [A.url.courses(), "Khóa học"],
    [A.url.more(), "Module"]
  ];
  function KhongThay({ rieng, khu }) {
    var _a;
    const moiVao = rieng && !!((_a = A.auth) == null ? void 0 : _a.guest);
    return /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "card empty", children: [
      /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(Be, { mood: "sad", s: 96 }),
      /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("h2", { children: A.uiTx("nfT") }),
      /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("p", { className: "muted", children: A.uiTx(rieng ? "nfOwn" : "nfS") }),
      /* @__PURE__ */ (0, import_jsx_runtime39.jsxs)("div", { className: "row", style: { justifyContent: "center", gap: 8 }, children: [
        moiVao ? /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("button", { type: "button", className: "btn b-r", "data-login": "page", children: A.uiTx("loginBtn") }) : null,
        khu ? /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("a", { className: "btn " + (moiVao ? "b-o" : "b-r"), href: khu[0], children: A.uiTx("nfUp", { trang: khu[1] }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime39.jsx)("a", { className: "btn " + (khu || moiVao ? "b-o" : "b-r"), href: "#/", children: "Về trang chủ" })
      ] })
    ] });
  }
  dangKy("notFound", () => {
    const h = A.loc.hash;
    return {
      title: "Không tìm thấy",
      none: true,
      /* trợ lý bé biết trang này không có (assist-open.js) */
      than: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(KhongThay, { rieng: /^#\/(thanh-toan\/don-hang|luyen-tap\/bai-mentor|dang-ky-thi)\//.test(h), khu: KHU.find((x) => h.indexOf(x[0] + "/") === 0) })
    };
  });

  // <stdin>
  window.ITTS_MAN = { "nen/app": app_exports, "nen/html": html_exports, "nen/man": man_exports, "nen/chung": chung_exports, "nen/TheChan": TheChan_exports, "nen/DongKyThi": DongKyThi_exports, "lo-trinh/manh": manh_exports, "nen/duong": duong_exports };
})();
