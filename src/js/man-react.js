/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Màn viết bằng React mở ngay sau khi đăng nhập, mã nguồn: next/man/index.ts · dấu a89d92121f84550c */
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

  // man/lo-trinh/LoTrinh.tsx
  var import_react3 = __toESM(require_react());

  // man/nen/app.ts
  var app_exports = {};
  __export(app_exports, {
    A: () => A,
    chu: () => chu,
    mmss: () => mmss
  });
  var A = window.App;
  var chu = (k, d) => String((A.UI_TEXT || {})[k] || d);
  var mmss = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

  // man/nen/chung.tsx
  var chung_exports = {};
  __export(chung_exports, {
    Be: () => Be,
    CauBe: () => CauBe,
    CuoiBai: () => CuoiBai,
    DauTrang: () => DauTrang,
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
    const t7 = document.createElement("template");
    t7.innerHTML = h;
    r = [...t7.content.childNodes].map(doi);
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
      let goc = null, lan = 0;
      const ve = () => {
        const g = goc;
        if (g)
          (0, import_react_dom.flushSync)(
            () => g.render(
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Tuoi, { lan: ++lan, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ChanLoi, { children: m.than }) })
            )
          );
      };
      const man = {
        title: m.title,
        crumb: m.crumb,
        edit: m.edit,
        ...m.path ? { path: m.path } : {},
        ...m.full ? { full: true } : {},
        guard: () => chan,
        html: () => "",
        re: ve,
        mount() {
          chan = null;
          goc = (0, import_client.createRoot)(vung());
          ve();
          window.addEventListener("buddy:change", ve);
        },
        unmount() {
          window.removeEventListener("buddy:change", ve);
          if (goc) goc.unmount();
          goc = null;
          chan = null;
        }
      };
      return man;
    };
  }
  var LanVe = (0, import_react2.createContext)(0);
  function Tuoi({ lan, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LanVe.Provider, { value: lan, children });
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
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "hz-tx", children: [
        tren ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "hz-k", children: typeof tren === "string" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tren }) : tren }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "hz-t", children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "hz-s", children: phu }) : null,
        giua,
        nut ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "hz-a", children: nut }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "hz-be", "data-tour-at": tourBe, children: [
        noi ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "hz-say", children: noi }) : null,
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
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "fbs-say", children: [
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
    const L3 = [["all", "Tất cả"]].concat(A.DIFFS.filter((d) => dem[d[0]]));
    return L3.length > 2 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "filters dif-f", role: "group", "aria-label": "Độ khó", children: L3.map(([k, t7]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { "data-diff": k, "aria-pressed": dang === k, onClick: (e) => doi2(k, e.currentTarget), children: [
      t7 + " ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("small", { children: dem[k] })
    ] }, k)) }) : null;
  }
  var NhanKhoa = () => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tag t-gray mod-lock", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 12 }),
    " Mua để mở"
  ] });
  var linkKhoa = () => A.url.goal ? A.url.goal(A.startExam()) : "#/khoa-hoc";
  function KhungModule({ id, thu, moi }) {
    useDuLieu();
    if (!A.modOwned(id)) {
      const mua = A.modCanBuy();
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mod-trial", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
          "Bạn đang dùng thử ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: thu }),
          ` ${moi}` + (mua ? "" : " " + chu("modTrialWith", "Module chỉ dùng được khi bạn có khóa học còn hạn."))
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { className: "btn btn-sm b-o combo-btn", "data-buymod": id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "cart", s: 16 }),
          " " + (mua ? "Mua module" : chu("modBuyWith", "Mua kèm khóa"))
        ] })
      ] });
    }
    if (A.appActive()) return null;
    if (!A.account().items.length)
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mod-trial exp", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: chu("modNoCourse", "Module này là của bạn. Bạn cần có một khóa còn hạn để mở hết bài, hiện bạn làm được các bài dùng thử.") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("a", { className: "btn btn-sm b-r", href: linkKhoa(), children: chu("heroPickBtn", "Chọn lộ trình") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mod-trial exp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { ve: "lock", s: 16 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
        "Module này vẫn là của bạn, nhưng tất cả khóa học đã hết hạn (khóa cuối hết hạn ngày ",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: A.fmtDate(A.account().end) }),
        "), nên hiện bạn chỉ mở được bài dùng thử. Bạn gia hạn một khóa bất kỳ là dùng lại được, không cần mua lại module."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { className: "btn btn-sm b-r", "data-renew": "", children: "Gia hạn khóa học" })
    ] });
  }
  function CuoiBai({
    dung,
    moc,
    ten,
    giua,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "card pad pic-end", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Be, { mood: moc[0], s: 96 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "bd-tease", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoiBe, { kieu: moc[1], hat: dung }) }),
      giua,
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "chips", children })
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
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var L = A.loTrinh;
  var oLoTrinh = () => /lo-trinh/.test(A.loc.hash);
  function HangViec({ T }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "pl-list", children: T.map((t7) => {
      const ok = L.xong(t7);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { className: "pl-t" + (ok ? " ok" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "pl-ic", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: ok ? "check" : A.icon[t7.ic] ? t7.ic : "book", s: 16 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "pl-tt", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: t7.title }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: L.gio(t7.mins) + (t7.note ? " · " + t7.note : "") })
        ] }),
        t7.manual ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            className: "btn btn-sm b-o pl-tick",
            "data-ptick": t7.key,
            "aria-pressed": ok,
            onClick: (e) => {
              L.danhDau(t7.key);
              veLai(e.currentTarget);
            },
            children: ok ? "Đã xong" : "Đánh dấu xong"
          }
        ) : null,
        ok ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn btn-sm b-r", href: t7.href, children: "Làm" })
      ] }, t7.key);
    }) });
  }
  function LoViec() {
    const x = L.lo();
    return x ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "pl-miss", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "bulb", s: 14 }),
      " " + (x.nghi >= 3 ? A.uiTx("plGap", { n: x.nghi }) : `Hôm trước còn ${x.viec} việc chưa xong, app đã dời sang các ngày tới.`)
    ] }) : null;
  }
  var MOOD = ["sad", "think", "ok", "win"];
  function NhaTienTri() {
    useDuLieu();
    const o = L.tienTri();
    if (!o) return null;
    if (o.wait || o.tre)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "po-wait", "data-tour-at": "odds", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood: "think", s: 44 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: o.wait ? A.uiTx("oddsNeed", { n: o.wait, dich: o.tg }) : A.uiTx("oddsLate", { n: o.tre }) }),
        o.wait ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn btn-sm b-o", href: "#/luyen-tap", children: A.uiTx("hzPrac") }) : oLoTrinh() ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn btn-sm b-o", href: "#/lo-trinh", children: A.uiTx("oddsLateGo") })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "pl-odds", "data-tour-at": "odds", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: `pl-count pl-pct lv${o.lv}`, role: "img", "aria-label": `Khả năng đạt ${o.tg} khoảng ${o.pct}%`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: o.pct + "%" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("small", { children: [
          "khả năng ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {}),
          "đạt " + o.tg
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "po-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "eyebrow", children: [
          "Nhà tiên tri ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TenBe, {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "bd-say", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood: MOOD[o.lv], s: 40 }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CauBe, { kieu: "odds" + o.lv, hat: Math.floor(Date.now() / 864e5), n: o.pct }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted po-sb", children: (o.soBo ? A.uiTx("oddsSoBo") + " " : "") + A.uiTx("oddsEst") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "po-why", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: "Dựa vào gì?" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("ul", { className: "po-f", children: o.F.map((f) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "po-fh", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: f.name }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: `Đạt ${Math.round(f.v * 100)}% · tính ${f.share}% tổng` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { style: { width: Math.round(f.v * 100) + "%" } }) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: f.note })
          ] }, f.k)) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted po-note", children: A.uiTx("oddsRe") })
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
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "card pad pl-cta pl-ask", "data-tour-at": "today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood: r === "ok" ? "win" : r ? "hi" : "think", s: 64 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: A.uiTx(r === "ok" ? "exOkT" : r ? "exNoT" : "exAskT") }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: A.uiTx(r === "ok" ? "exOkS" : r ? "exNoS" : "exAskS") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "pl-askb", children: [
        r === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn b-r", href: A.url.goal ? A.url.goal(A.targetField().exam) : "#/khoa-hoc", children: A.uiTx("heroPickBtn") }) : r ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "btn b-r", "data-exres": "ok", onClick: (e) => tra("ok", e.currentTarget), children: A.uiTx("exOk") }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "btn b-o", "data-exres": "no", onClick: (e) => tra("no", e.currentTarget), children: A.uiTx("exNo") })
        ] }),
        oLoTrinh() ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn " + (r === "no" ? "b-r" : r ? "b-o" : "b-link"), href: A.hien("lotrinh") ? "#/lo-trinh" : "#/ho-so/thong-tin", children: A.uiTx("plFixDate") })
      ] })
    ] });
  }
  function TheLoTrinh() {
    useDuLieu();
    const days = A.examDays();
    if (!A.hien("lotrinh") && !(days != null && days < 0 && A.loaiHV() === "het")) return null;
    if (days != null && days < 0) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(HoiKetQuaThi, {});
    if (days === 0)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "card pad pl-cta", "data-tour-at": "today", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood: "happy", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "eyebrow", children: "Hôm nay thi" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: "Chúc bạn thi thật tốt!" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: "Bạn nhớ ăn sáng, mang giấy tờ tùy thân và đến sớm 30 phút nhé. Bạn đã chuẩn bị rồi, tự tin lên!" })
        ] })
      ] });
    if (days == null) {
      const han = L.hanTuVan();
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "card pad pl-cta", "data-tour-at": "today", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Be, { mood: "hi", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          han ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "eyebrow", children: "Lộ trình đến ngày thi" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: han ? A.uiTx("plAskT", { ngay: L.dayDu(L.parse(han)) }) : "Đặt ngày thi để có lộ trình học riêng" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: han ? A.uiTx("plAskS") : "App chia sẵn việc cần làm mỗi ngày cho đến hôm thi, gồm bài học, đề luyện cho kỹ năng còn yếu và thi thử. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "btn b-r", href: "#/lo-trinh", children: [
          (han ? A.uiTx("plAskBtn") : "Lập lộ trình") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "next", s: 16 })
        ] })
      ] });
    }
    const T = L.viec(), n = T.filter(L.xong).length, ky = L.tenThi(), tre = L.chuaKip();
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "card pad pl-home", "data-tour-at": "today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "pl-count", href: "#/lo-trinh", "aria-label": `${days} ngày đến ngày thi${ky}, xem lộ trình`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: days }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("small", { children: [
          "ngày đến ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {}),
          ky ? "thi" + ky : "ngày thi"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "pl-today", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "eyebrow", children: "Hôm nay · " + L.ngan(L.parse(A.today())) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: n === T.length ? "Xong hết việc hôm nay rồi!" : `Việc hôm nay (${n}/${T.length})` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn b-link", href: "#/lo-trinh", children: "Xem cả lộ trình ›" })
        ] }),
        tre ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "pl-miss", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "bulb", s: 14 }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
            A.uiTx("plOver", { n: tre }) + " ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#/lo-trinh", children: A.uiTx("oddsLateGo") })
          ] })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(HangViec, { T }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LoViec, {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(NhaTienTri, {})
    ] });
  }

  // man/lo-trinh/LoTrinh.tsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var L2 = A.loTrinh;
  var t = A.uiTx;
  var muot = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  var doiPlan = (o, nut) => {
    Object.assign(L2.P(), o);
    A.store.save();
    veLai(nut);
  };
  var NutPhut = ({ m }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-pmins": m, onClick: (e) => doiPlan({ mins: m }, e.currentTarget), children: t("plFixMins", { gio: L2.gio(m) }) });
  function TinhHinh({ q }) {
    const gio = L2.gio(L2.phut());
    if (q.hoiChang) return null;
    if (q.tight && q.up)
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "pl-warn", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "bulb", s: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("plTight", { gio, them: L2.gio(q.up) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "pl-fix", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NutPhut, { m: q.up }) })
        ] })
      ] });
    if (q.sesOver || q.thieuGioDe)
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "pl-warn", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "bulb", s: 15 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: (q.thieuGioDe ? t("plShort", { gio }) : t("plOver", { n: q.quaTai })) + " " + (q.up ? t(q.upDu ? "plOverUp" : "plOverUpS", { gio: L2.gio(q.up) }) : t(!q.themNgay && !q.nhieuNhat && !q.doiChang ? "plOverOne" : "plOverNo")) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "pl-fix", children: [
            q.up ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NutPhut, { m: q.up }) : null,
            q.nhieuNhat ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NutPhut, { m: q.nhieuNhat }) : null,
            q.themNgay && !q.up ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-pwall": "", onClick: (e) => doiPlan({ wd: [0, 1, 2, 3, 4, 5, 6] }, e.currentTarget), children: t("plFixDays") }) : null,
            q.doiChang ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-stpick": q.ex0, children: t("stChange") }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
                children: t("plFixDate")
              }
            )
          ] })
        ] })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "pl-ok", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: q.sapMo && A.icon.info ? "info" : "check", s: 15 }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: q.sapMo ? t("plSoon") : t(q.tight ? "plOkTight" : "plOkAll", { gio, ngay: L2.P().wd.length }) + (q.thuaDe ? " " + t("plOverTest") : "") })
    ] });
  }
  var CanhHan = ({ ve, children }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "pl-warn pl-exp", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "clock", s: 15 }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children }),
    ve
  ] });
  var TheNgay = ({ o }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { className: "pl-day" + (o.rest ? " rest" : ""), children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "pl-dh", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: L2.ngan(o.d) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: L2.gio(o.phut) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { children: o.L.length ? o.L.map((v) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "pl-dot k-" + v.kind }),
      v.title
    ] }, v.key)) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("li", { className: "muted", children: "Luyện nhanh 5 phút" }) })
  ] });
  var Tuan = ({ ds }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("ul", { className: "pl-week", children: ds.map((o) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TheNgay, { o }, +o.d)) });
  function CaiDat({ dau }) {
    const ve = useDuLieu(), giu = useGiuCho(), [D, datD] = (0, import_react3.useState)(() => {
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
      A.toast("Đã cập nhật lộ trình");
      A.rerenderView();
      setTimeout(() => scrollTo({ top: 0 }), 0);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "card pad stack", id: "pl-set", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { style: { fontSize: 18 }, children: dau ? "Lập lộ trình của bạn" : "Cài đặt lộ trình" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "form", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "field", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("label", { htmlFor: "pl-date", children: "Ngày thi" + (A.studyExams().length > 1 && T.exam ? " " + T.exam : "") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
          D.goi ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { className: "muted", children: t("plFromAsk") }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Html, { h: A.targetInputs("pl-target", "data-pf", "Mục tiêu", D) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "pl-lb", children: "Thời gian học mỗi ngày" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "seg", role: "group", "aria-label": "Thời gian học mỗi ngày", children: [...new Set(L2.mucPhut().concat(phut))].sort((a, b) => a - b).map((m) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { "data-dmins": m, "aria-pressed": phut === m, onClick: (e) => chon(e.currentTarget, { mins: m }), children: L2.gio(m) }, m)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "field", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "pl-lb", children: "Ngày học trong tuần" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "seg pl-wd", role: "group", "aria-label": "Ngày học trong tuần", children: [1, 2, 3, 4, 5, 6, 0].map((d) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { "data-dwd": d, "aria-pressed": wd.includes(d), onClick: (e) => doiNgay(d, e.currentTarget), children: L2.DOW[d] }, d)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn b-r", "data-plsave": "", disabled: !dau && !Object.keys(D).length, onClick: luu, children: t("plSave") }) })
    ] });
  }
  function LoTrinh() {
    useDuLieu();
    const days = A.examDays();
    if (days == null || days <= 0)
      return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        days != null && days < 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(HoiKetQuaThi, {}) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          DauTrang,
          {
            mood: "hi",
            ten: "Lộ trình đến ngày thi",
            phu: days === 0 ? "Hôm nay là ngày thi, chúc bạn thi thật tốt! Nếu còn thi tiếp, bạn đặt ngày thi mới nhé." : "Bạn chọn ngày thi, app sẽ chia sẵn việc cần làm mỗi ngày. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau."
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CaiDat, { dau: true }, "dau")
      ] });
    const q = L2.tongQuan(), n = q.T.filter(L2.xong).length, xong = n === q.T.length, sau = q.ngay.slice(7);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "pl-hero card pad", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "pl-count big", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: days }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: "ngày đến ngày thi" + L2.tenThi() })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "pl-sum", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "eyebrow", children: `Thi ngày ${L2.dayDu(q.exam)} · Mục tiêu ${q.muc}` }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { children: `Còn ${q.conBai} bài học${q.sapMo ? ` (thêm ${q.sapMo} bài sắp mở)` : ""}${q.conDe ? `, ${q.conDe} đề thi thử` : ""}` }),
          q.khoaHet ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            CanhHan,
            {
              ve: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "btn btn-sm b-o", "data-checkout": q.khoaHet, children: t("plExpBtn") }),
              children: t("plExp", { khoa: A.courseName(A.findCourse(q.khoaHet)) })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            q.hetHan ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              CanhHan,
              {
                ve: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "btn btn-sm b-o", "data-renew": q.hetHan.cid, children: t("plExpBtn") }),
                children: t("plLack", { ngay: A.fmtDate(q.hetHan.ngay), n: q.hetHan.n })
              }
            ) : null,
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TinhHinh, { q })
          ] }),
          q.nhip ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "pl-miss", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "bulb", s: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: `Theo tốc độ học bài của bạn, mỗi bài học mất khoảng ${L2.gio(q.nhip.that)} (dự kiến là ${L2.gio(q.nhip.du)}).` })
          ] }) : null,
          q.gioBuoi ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted pl-app", children: t("plApp", { gio: L2.gio(q.gioBuoi) }) }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Be, { mood: q.sesOver ? "think" : "happy", s: 84 })
      ] }),
      q.hoiChang ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Html, { h: A.startAsk(q.ex0) }) : q.ph.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "pl-ph", children: q.ph.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { flex: p.dai }, className: "ph" + i, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: p.ten }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: p.ngay }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: p.note })
      ] }, i)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "card pad stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "eyebrow", children: "Hôm nay · " + L2.ngan(L2.parse(A.today())) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { style: { fontSize: 20 }, children: xong ? "Xong hết việc hôm nay rồi!" : `Việc hôm nay (${n}/${q.T.length})` })
          ] }),
          xong ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Be, { mood: "happy", s: 48 }) : null
        ] }),
        q.nghiNay ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: "Hôm nay là ngày nghỉ theo lịch của bạn. Bạn làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé." }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(HangViec, { T: q.T }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LoViec, {}),
        xong && q.truoc && q.truoc.t ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { className: "muted", style: { fontSize: 14 }, children: [
          `Bạn còn thời gian? Làm trước việc của ${L2.ngan(q.truoc.d)}: `,
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { href: q.truoc.t.href, children: q.truoc.t.title })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "sec-h", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { children: "7 ngày học tới" }) }),
        q.ngay.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Tuan, { ds: q.ngay.slice(0, 7) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: "Không còn ngày học nào trước ngày thi." })
      ] }),
      sau.length ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { className: "card pad pl-all", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: `Xem toàn bộ lộ trình (${q.ngay.length} ngày học)` }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Tuan, { ds: sau })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CaiDat, { dau: false }, "sua")
    ] });
  }
  function KhoaLoTrinh() {
    useDuLieu();
    const het = A.loaiHV() === "het", W = !het && A.ordSaid ? A.ordSaid() : null;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "card empty les-lock", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Be, { mood: "think", s: 88 }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { children: t("plLockT") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "muted", children: t(het ? "plLockExp" : W ? "plLockOrd" : "plLockS") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "row", style: { justifyContent: "center", gap: 10 }, children: het ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn b-r", "data-renew": A.myCourse(), children: t("plExpBtn") }) : W ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "btn b-r", "data-ordwait": W.oid, children: t("ordSee") }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { className: "btn b-r", href: A.url.goal ? A.url.goal(A.startExam()) : "#/khoa-hoc", children: t("heroPickBtn") }) })
    ] });
  }
  dangKy("plan", () => {
    const mo = A.hien("lotrinh");
    return {
      title: "Lộ trình đến ngày thi",
      crumb: ["#/", "Trang chủ"],
      edit: () => mo ? "#/quy-tac-hoc" : "#/chu-giao-dien",
      than: mo ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LoTrinh, {}) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(KhoaLoTrinh, {})
    };
  });

  // man/trang-chu/TrangChu.tsx
  var import_react5 = __toESM(require_react());

  // man/nen/duong.tsx
  var duong_exports = {};
  __export(duong_exports, {
    BacThang: () => BacThang,
    DuongNho: () => DuongNho,
    DuongTo: () => DuongTo,
    bacCua: () => bacCua
  });
  var import_react4 = __toESM(require_react());
  var import_react_dom2 = __toESM(require_react_dom());
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  var cho = (i, w, n) => {
    const r = Math.floor(i / w), k = i % w;
    return { r: r + 1, c: r % 2 ? w - k : k + 1, d: i === n - 1 ? "" : k === w - 1 ? "d" : r % 2 ? "l" : "r" };
  };
  var ODuong = ({ cls, a, b, children }) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("li", { className: cls, style: kieu2({ "--r": a.r, "--c": a.c, "--r2": b.r, "--c2": b.c }), "data-d": a.d, "data-m": b.d, children });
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
    nutMo,
    nhan
  }) {
    useDuLieu();
    const goc = (0, import_react4.useRef)(null), [mo, datMo] = (0, import_react4.useState)(MO.has(ma)), [tro, datTro] = (0, import_react4.useState)("");
    (0, import_react4.useEffect)(() => {
      const e = goc.current;
      if (!e) return;
      const vao = (x) => datTro(x.target.dataset.rds || ""), ra = () => datTro("");
      e.addEventListener("rd:tro", vao);
      e.addEventListener("rd:thoi", ra);
      return () => {
        e.removeEventListener("rd:tro", vao);
        e.removeEventListener("rd:thoi", ra);
      };
    }, []);
    const N = Math.max(tong || 0, S.length), M = 5, n = N + 1;
    const o = (i, hien) => {
      const s = S[i], nay = !!(s && cur && s.id === cur.id), xong = laXong(s), tt = A.rdTen(s, i, nay);
      const ruot = nay ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "hi", s: 60 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: s.no })
      ] }) : xong ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "check", s: 20 }) : s ? s.no : i + 1;
      return [
        `rd-n${xong ? " on" : ""}${nay ? " cur" : ""}${s ? "" : " soon"}${hien && s && s.id === tro ? " sel" : ""}`,
        s ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: link(s), "aria-label": tt, "data-rds": s.id, "aria-current": nay ? "step" : void 0, children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { "data-rdt": tt, children: ruot })
      ];
    };
    const cuoi = [
      "rd-n end",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("b", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "flag", s: 20 }),
          " " + dich
        ] }),
        duoiDich ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: duoiDich }) : null
      ] }, "d")
    ];
    const day = (L3, W2, ref) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ol", { className: "rd", style: kieu2({ "--w": W2 }), "aria-label": nhan, ref, children: L3.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ODuong, { cls: x[0], a: cho(i, W2, L3.length), b: cho(i, M, L3.length), children: x[1] }, i)) });
    const all = [...Array(N)].map((_, i) => o(i, mo || N <= thu + 1)).concat([cuoi]), W = [8, 9, 10, 11].sort((a, b) => (a - n % a) % a - (b - n % b) % b)[0];
    const s0 = S.find((s) => s.id === tro) || cur || S[S.length - 1], dong = s0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rd-i", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: A.uiTx("hzLesson", { n: s0.no }) + " · " + A.rdStt(s0, !!cur && s0.id === cur.id) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: s0.title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { className: "btn btn-sm b-o", href: link(s0), children: nutMo || A.uiTx("rdOpen") })
    ] }) : null;
    if (N <= thu + 1)
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        day(all, W, goc),
        dong
      ] });
    const ci = cur ? Math.max(
      0,
      S.findIndex((s) => s.id === cur.id)
    ) : S.length, dau = ci > 3, i0 = dau ? Math.min(ci - 2, N - thu + 1) : 0;
    let w = Math.min(N - i0, thu - (dau ? 1 : 0));
    if (N - i0 - w === 1) w++;
    const con2 = N - i0 - w;
    const doi2 = (moi) => (e) => {
      const box = goc.current;
      A.rdNghi();
      if (moi) MO.add(ma);
      else MO.delete(ma);
      (0, import_react_dom2.flushSync)(() => datMo(moi));
      if (!e.detail) {
        const f = box.querySelector(moi ? ".rd-du [aria-current], .rd-du a" : ".rd-it [data-rdmo]");
        if (f) f.focus({ preventScroll: true });
      }
      if (!moi && box.getBoundingClientRect().top < 70) box.closest(".hz").scrollIntoView({ block: "nearest", behavior: "instant" });
    };
    const them = (chu2, cls) => {
      const t7 = A.uiTx("rdMoreT", { n: N });
      return [
        "rd-n gap" + cls,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", "data-rdmo": "", "aria-expanded": false, "aria-label": t7, "data-rdt": t7, onClick: doi2(true), children: chu2 }, "m")
      ];
    };
    const it = (dau ? [them("…", " on")] : []).concat(
      [...Array(w)].map((_, k) => o(i0 + k, !mo)),
      con2 > 0 ? [them(A.uiTx("rdMore", { n: con2 }), "")] : [],
      [cuoi]
    );
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rd-box" + (mo ? " mo" : ""), "data-rdk": ma, ref: goc, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "rd-sl rd-it", inert: mo, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { children: day(it, it.length) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "rd-sl rd-du", inert: !mo, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          day(all, W),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { type: "button", className: "rd-gon", "data-rdgon": "", "aria-expanded": true, onClick: doi2(false), children: [
            A.uiTx("rdFold") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "next", s: 14 })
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
    const duoi = anChu ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: chu2 });
    const ol = (0, import_react4.useRef)(null);
    (0, import_react4.useLayoutEffect)(() => {
      if (ol.current && !ol.current.contains(document.activeElement))
        ol.current.querySelectorAll("a").forEach((a) => a.tabIndex = a.dataset.rds === (S[Math.max(0, ci)] || {}).id ? 0 : -1);
    });
    if (N > 40)
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "hz-st", role: "img", "aria-label": chu2, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { style: { width: Math.round(d / N * 100) + "%" } }) }),
        duoi
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "hz-st", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ol", { className: "rs", style: kieu2({ "--w": luoi(W), "--w2": luoi(W2) }), "aria-label": chu2, ref: ol, children: [...Array(n)].map((_, i) => {
        const s = S[i], nay = i === ci, tt = i === N ? "" : A.rdTen(s, i, nay);
        const ruot = nay ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "hi", s: 28 }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: s.no })
        ] }) : null;
        return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ODuong, { cls: `rs-n${laXong(s) ? " on" : ""}${nay ? " cur" : ""}${i === N ? " dich" : ""}`, a: cho(i, W, n), b: cho(i, W2, n), children: i === N ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "flag", s: 12 }) }) : s && !khoa ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "a",
          {
            href: A.url.lesson(s.id),
            tabIndex: i === Math.max(0, ci) ? 0 : -1,
            "aria-label": tt,
            "data-rds": s.id,
            "aria-current": nay ? "step" : void 0,
            children: ruot
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { "data-rds": s ? s.id : void 0, "data-rdt": s ? void 0 : tt, children: ruot }) }, i);
      }) }),
      duoi
    ] });
  }
  function bacCua(G) {
    const muc = (c) => {
      const I = A.COURSE_INFO || {}, y = I[c.id] || {}, g = c.altOf && I[c.altOf] || y;
      return { tu: g.from || "", den: y.to || "" };
    };
    if (!G.length || !G.every((c) => muc(c).tu && muc(c).den)) return null;
    return [{ t: muc(G[0]).tu, p: 100 }].concat(
      G.map((c) => ({
        t: muc(c).den,
        k: muc(c).tu + " → " + muc(c).den,
        p: Math.round(A.courseDoneN(c) / Math.max(1, A.courseTotalN(c)) * 100),
        c
      }))
    );
  }
  function BacThang({ L: L3, dang, mood = "happy", bam }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("ol", { className: "hz-stair" + (L3.length < 3 ? " mot" : ""), style: kieu2({ "--n": L3.length }), children: L3.map((x, i) => {
      const cuoi = i === L3.length - 1, ten = x.k || x.t, k = ten.lastIndexOf(" → ") + 3, tip = x.c ? A.courseDoneTx(x.c) : "";
      const ruot = /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { style: kieu2({ "--p": x.p + "%" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("b", { children: [
          k > 2 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "hz-tu", children: ten.slice(0, k) }) : null,
          ten.slice(k > 2 ? k : 0)
        ] })
      ] });
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "li",
        {
          style: { "--i": i },
          className: (i === dang ? "cur" : "") + (cuoi ? " dich" : "") + (x.p >= 100 ? " on" : ""),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "hz-sb", children: [
              cuoi ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "flag", s: 26 }) : null,
              i === dang ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood, s: 120 }) : null
            ] }),
            x.c ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "a",
              {
                href: A.url.course(x.c.id),
                "data-ckgo": bam ? x.c.id : void 0,
                title: tip,
                "aria-label": ten + " · " + tip,
                onClick: bam ? (e) => bam(x.c, e) : void 0,
                children: ruot
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "hz-sq", children: ruot })
          ]
        },
        i
      );
    }) });
  }

  // man/khoa-hoc/the.tsx
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  var t2 = A.uiTx;
  var thay = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? String(v[k]) : m);
  var hoaDau = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  var VongHan = ({ pc, chu: c }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", style: { fontSize: 13 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted", children: c }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: pc + "%" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { style: { width: pc + "%" } }) })
  ] });
  function NhanKhoa2({ c, het }) {
    if (het) return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag t-red", children: chu("mapExp", "Đã hết hạn") });
    const co = A.courseHasLessons(c);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "tag " + (co ? "t-grn" : "t-gray"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: co ? "check" : "clock", s: 13 }),
      " " + (co ? chu("stageOpen", "Đang mở") : chu("stageSoon", "Đang soạn bài"))
    ] });
  }
  function TheKhoa({ c }) {
    const het = A.courseAccess(c.id) === "exp";
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("a", { className: "course-card owned", href: "#/khoa-hoc/" + c.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { children: A.courseName(c) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NhanKhoa2, { c, het })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: c.short }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "c-band", children: (c.targetName.includes(c.target || "") ? "" : c.targetName + " · ") + c.band }),
      A.courseHasLessons(c) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack", style: { gap: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(VongHan, { pc: A.courseProgress(c), chu: A.courseDoneTx(c) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.titles ? A.titles.hint(c.id) : "" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: `btn ${het ? "b-o" : "b-r"} c-go`, children: [
          t2(het ? "ccSeeExp" : "ccGo") + " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next" })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "stack", style: { gap: 10, marginTop: "auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted", style: { fontSize: 13 }, children: "Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó." }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "btn b-o c-go", children: [
          "Xem chặng ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next" })
        ] })
      ] })
    ] });
  }
  function TheKhoaGon({ c }) {
    const co = A.courseHasLessons(c), it = A.account().items.find((x) => x.cid === c.id), het = !!(it && it.left <= 0), S = co ? A.sessionsOf(c.id) : [], nx = S.find((s) => !A.sessionStats(s).done), da = S.some((s) => A.sessionStats(s).started);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("a", { className: "course-card mini owned", href: "#/khoa-hoc/" + c.id, "data-tour-at": "owned", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { children: A.courseName(c) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NhanKhoa2, { c, het })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "c-info", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Mục tiêu" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: c.targetName })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Thang điểm" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.escNw(c.band) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Số " + A.sesW(c) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: `${c.sessions} ${A.sesW(c)} · ${A.sesLen(c)}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Học tới ngày" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { className: het ? "c-exp" : void 0, children: it && it.end ? it.left > 0 ? hoaDau(A.endTx(it)) : "Đã hết hạn" : "—" })
        ] }),
        co ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "c-next", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: nx ? da ? chu("ownedNext", "Học tiếp") : chu("ownedStart", "Bắt đầu từ") : chu("ownedAllDone", "Đã học xong chặng này") }),
          nx ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: `Bài ${nx.no} · ${nx.title}` }) : null
        ] }) : null
      ] }),
      co ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "stack c-prog", style: { gap: 6 }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(VongHan, { pc: A.courseProgress(c), chu: A.courseDoneTx(c) }) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "muted c-prog", style: { fontSize: 13 }, children: "Bài học đang được soạn. Bài nào soạn xong, bạn học được ngay bài đó." }),
      het ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "btn b-r c-go", role: "button", "data-renew": c.id, children: [
        chu("mapRenew", "Gia hạn") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: `btn ${co ? "b-r" : "b-o"} c-go`, children: [
        (co ? "Vào học" : "Xem chặng") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next" })
      ] })
    ] });
  }
  function TheNangCap() {
    const U = A.upsell && A.upsell();
    if (!U || !U.c) return null;
    const c = U.c, Q = U.quote, R = A.recoCourses ? A.recoCourses().find((x) => x.c.id === c.id) : void 0;
    const phu = Q.early ? chu("upEarlyCard", "{label}, bạn nâng cấp với giá như người mới mua").replace("{label}", A.early().label) : (Q.credit ? `Đã trừ ${A.money(Q.credit)} bạn trả cho ${Q.from.map((x) => x.short).join(", ")}` : "") + (U.off ? " · ưu đãi thêm " + A.money(U.off) : "");
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("a", { className: "course-card mini offer", href: "#/khoa-hoc/" + c.id, "data-checkout": c.id, "data-plan": U.plan.id, "data-tour-at": "upsell", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.courseCover(c) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "c-offer-l", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "sparkle", s: 14 }),
          " " + U.label
        ] }),
        A.adminMode && A.adminMode() ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "c-offer-ed", role: "button", tabIndex: 0, "data-admat": "#/uu-dai-khoa-them", title: "Sửa thẻ nâng cấp trong trình soạn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "pen", s: 13 }),
          " Sửa thẻ"
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "c-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { children: U.name }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag t-red", children: Q.path.length + " khóa" })
      ] }),
      R ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "c-offer-why", "data-tour-at": "reco", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: ((A.UPSELL || {}).recoLabel || "Gợi ý cho bạn") + ":" }),
        " " + (R.why || "")
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: U.text }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.upCountdown(Q.early ? A.early().end : U.end) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "price", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pr-l", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("b", { children: [
            Q.price < Q.full ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("s", { children: A.money(Q.full) }) : null,
            A.money(Q.price),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "pr-per", children: " " + chu("priceUp", "trả thêm").replace(/\{thang\}/g, String(U.plan.months)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "muted", children: phu })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "btn b-r btn-sm", role: "button", "data-checkout": c.id, "data-plan": U.plan.id, children: U.btn })
      ] })
    ] });
  }
  function HangKhoa({ X }) {
    const L3 = X.map((ex) => {
      const S = A.examStages(ex);
      return { ex, S, cs: S.filter((c) => !c.altOf) };
    }).filter((x) => x.cs.length);
    if (!L3.length) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "kh", "data-tour-at": "kh-list", "aria-labelledby": "khH", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { id: "khH", children: t2(L3.some((x) => x.S.some((c) => c.owned)) ? "khTitle" : "khTitle0") }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "kh-l n" + Math.min(3, L3.length), children: L3.map(({ ex, S, cs }) => {
        const own = S.filter((c) => c.owned), het = own.length > 0 && !own.some((c) => A.courseAccess(c.id) === "on"), hoc = S.some(
          (c) => A.sessionsOf(c.id).some((s) => {
            const x = A.sessionStats(s);
            return x.started || x.done;
          })
        ), G = own.length ? A.goalLegs(ex).L : [], xong = G.length > 0 && G.every(xongChang);
        const [mau, nhan] = !own.length ? hoc ? ["t-gray", t2("khTry")] : [] : het ? ["t-red", t2("mapExp")] : xong ? ["t-grn", t2("ckDone")] : hoc ? ["kh-on", t2("ownOn")] : ["t-gray", t2("khNew")];
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          "a",
          {
            className: "kh-c",
            "data-kh": ex,
            href: A.url.course(ex.toLowerCase()),
            style: kieu2({ "--ex": (A.EXAMS[ex] || {}).color || "var(--ac)" }),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "kh-i", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "book", s: 22 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "kh-t", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: t2("ckTitle", { kythi: ex }) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: t2("ckSum", { n: cs.length, bai: cs.reduce((n, c) => n + A.courseTotalN(c), 0) }) })
              ] }),
              nhan ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag " + mau, children: nhan }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "kh-v", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t2("khGo") }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next", s: 18 })
              ] })
            ]
          },
          ex
        );
      }) })
    ] });
  }
  var xongChang = (c) => A.courseTotalN(c) > 0 && A.courseDoneN(c) >= A.courseTotalN(c);
  function MoiKyThi({ X }) {
    const S = A.studyExams();
    return X.filter((e) => !S.includes(e) && A.packTerm(e).has).map((e) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "card pad row pk-more", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t2("packMore", { kythi: e }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { className: "btn btn-sm b-o", href: A.url.goal ? A.url.goal(e) : "#/khoa-hoc", children: t2("packMoreBtn", { kythi: e }) })
    ] }, e));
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
    const phuChang = (x) => {
      const it = IT.find((y) => y.cid === x.c.id), v = rk(A.gocChang(x.c));
      return [
        x.c.altOf || SS.some((y) => y.c.altOf === x.c.id) ? A.tenTocDo(A.speedOf(x.c)) : "",
        thay(chu("ownedDone", "Đã học {n}/{tong} bài"), { n: x.done, tong: x.c.sessions }),
        RL.length && v < 99 && v > Math.max(...RL) ? thay(chu("ownPast", "Sau mục tiêu {daura}"), { daura: dich }) : RL.length && v < Math.min(...RL) ? chu("ownPre", "Trước mức bắt đầu") : "",
        soHan > 1 && it && it.end ? it.left > 0 ? it.wait ? A.endTx(it) : t2("ownTill", { ngay: A.endTx(it) }) : hetHan : ""
      ].filter(Boolean).join(" · ");
    };
    const hoi = A.startNeed(ex);
    const LG = GL.L.length ? GL.L : [cur.c], iC = Math.max(
      0,
      LG.findIndex((c) => c.id === cur.c.id)
    ), xong = !het && !nx && cur.S.length > 0 && LG.every(xongChang), keTiep = LG[iC + 1], bac = hoi ? null : bacCua(LG);
    const sap = !het && !!best && !best.wait && best.left <= 14;
    const tenDich = thay(chu("ownGoal", "Mục tiêu {kythi} {daura}"), { kythi: ex, daura: dich }), thi = A.store.get().profile.examDate;
    const mau = (A.EXAMS[ex] || {}).color || "", nhieu = !!mau && new Set(A.COURSES.filter((c) => c && c.owned).map((c) => c.exam)).size > 1;
    const FS = !het && !hoi && A.goalLeft && A.goalState && A.focusExam() === ex ? A.goalState.saved() : null, FR = FS && FS.exam === ex && String(FS.goal) === String(dich) && (FS.now || FS.tested) ? A.goalLeft(A.goalState.run(Object.assign(A.goalState.get(), { whenMode: "none" }))) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "section",
      {
        className: "g-own1 stack" + (nhieu ? " ex-on" : ""),
        "data-tour-at": "owned",
        "data-ex": ex,
        style: nhieu ? kieu2({ "--ex": mau }) : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            MoDau,
            {
              mood: het ? "think" : "happy",
              cls: "hz-g" + (hoi ? "" : " hz-r" + (het || LG.length > 3 ? "" : " hz-ngan")) + (bac ? " hz-rs" : ""),
              tren: nhieu ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "ex-chip", children: ex }),
                hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: thay(chu("ownGoalX", "Mục tiêu {daura}"), { daura: dich }) })
              ] }) : hoi ? null : tenDich,
              ten: het ? t2("hzExpired") : nx && !hoi ? `${t2("hzLesson", { n: nx.no })} · ${nx.title}` : xong ? t2("hzGoalDone", { muc: dich }) : cur.S.length && !hoi ? t2("hzAllDone") : tenDich,
              phu: het ? `${A.courseDoneTx(cur.c)}. ${t2("hzExpiredS")}` : hoi ? null : `${thay(chu("ownStage", "Chặng {chang}"), { chang: A.changTen(cur.c) })} · ${A.courseDoneTx(cur.c)}`,
              hinh: bac ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(BacThang, { L: bac, dang: xong ? LG.length : iC, mood: het ? "think" : xong ? "cheer" : "happy" }) : null,
              rong: hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                DuongTo,
                {
                  S: cur.S,
                  tong: A.courseTotalN(cur.c),
                  cur: nx,
                  thu: 8,
                  ma: cur.c.id,
                  dich: stg(cur.c).split(" ").pop() || "",
                  duoiDich: thi && cur.c.id === (GL.L[GL.L.length - 1] || {}).id ? t2("hzExam", { ngay: A.fmtDate(new Date(thi)) }) : keTiep && keTiep.owned ? t2("ownNextLeg", { muc: ((A.COURSE_INFO || {})[keTiep.id] || {}).to || keTiep.target || "" }) : "",
                  nhan: A.courseDoneTx(cur.c),
                  nutMo: het ? t2("hzAllSes") : "",
                  link: (x) => het ? "#/khoa-hoc/" + cur.c.id : A.url.lesson(x.id)
                },
                cur.c.id
              ),
              nut: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                het ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "btn b-r", "data-renew": top.id, children: chu("mapRenew", "Gia hạn") }) : nx && !hoi ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("a", { className: "btn b-r", href: A.url.lesson(nx.id), children: [
                  t2(A.sessionStats(nx).started ? "hzGoOn" : "hzStart") + " ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next", s: 18 })
                ] }) : xong ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("a", { className: "btn b-r", href: "#/thi-thu", children: [
                  chu("heroDoneBtn", "Vào thi thử") + " ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next", s: 18 })
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { className: "btn b-o", href: "#/khoa-hoc/" + cur.c.id, children: t2("hzAllSes") })
              ] })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "card pad g-own-info", children: [
            SG.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "g-own-st", children: SG.map((x) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("a", { className: "gl-ci", href: "#/khoa-hoc/" + x.c.id, children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "gl-cit", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: thay(chu("ownStage", "Chặng {chang}"), { chang: stg(x.c) }) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: phuChang(x) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next", s: 16 })
            ] }, x.c.id)) }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "g-own-l2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chu("ownTerm", "Học tới ngày") }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { className: het || sap ? "c-exp" : void 0, children: sap ? `${toi2} · ${t2("ownLeft", { n: best.left })}` : toi2 })
              ] }),
              SG.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chu("ownAll", "Cả lộ trình") }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: `${da}/${tong} bài` })
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "g-own-l", children: [
                het ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: sap ? "btn btn-sm b-o" : "b-link g-own-chg", "data-renew": top.id, "data-tour-at": "goal-more", children: chu("ownMore", "Gia hạn") }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { className: "b-link g-own-chg", href: A.url.goal ? A.url.goal(ex) : "#/khoa-hoc", children: chu("ownGoalChg", "Đổi mục tiêu") }),
                A.startWhole(ex) && !hoi ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "b-link g-own-chg", "data-stpick": ex, children: t2("stChange") }) : null
              ] })
            ] }),
            FR && FR.st === "thieu" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "g-own-sh", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "clock", s: 16 }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t2("ownShort", { con: FR.conNgay, can: FR.canNgay }) })
            ] }) : null
          ] })
        ]
      }
    );
  }

  // man/trang-chu/TrangChu.tsx
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var t3 = A.uiTx;
  var chao = () => {
    const h = (/* @__PURE__ */ new Date()).getHours();
    return h < 4 ? "Chào buổi tối" : h < 11 ? "Chào buổi sáng" : h < 14 ? "Chào buổi trưa" : h < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  };
  var changDangHoc = () => {
    const ra = [A.findCourse(A.myCourse())].filter(Boolean);
    A.studyExams().forEach((e) => {
      if (ra.some((c2) => c2.exam === e)) return;
      const L3 = A.goalLegs(e).L.filter((c2) => A.courseAccess(c2.id) === "on" && A.courseHasLessons(c2)), c = L3.find((x) => A.courseDoneN(x) < A.courseTotalN(x)) || L3[0];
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
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      MoDau,
      {
        tourBe: "buddy",
        mood: H.renew ? "think" : "hi",
        tren: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: `${chao()}, ${st.profile.name || "bạn"}` }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.titles ? A.titles.chip() : "" })
        ] }),
        ten: s ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
          t3("hzLesson", { n: s.no }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("br", {}),
          s.title
        ] }) : H.renew ? t3("hzExpired") : !owns && !H.mine ? t3("heroNewT") : chu("heroTitle", "Hôm nay bạn học gì?"),
        phu: (nhanh ? t3("hzBack", { n: nghi }) : s && H.started && H.mine && dangDo(s) || H.note) + (!nhanh && days != null && days >= 0 && H.mine && !owns ? t3("heroDays", { n: days }) : "") + ".",
        giua: c && H.mine ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DuongNho, { c, cur: s, chu: A.courseDoneTx(c) + (muc ? " chặng " + muc : "") }) : null,
        nut: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
          nhanh ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { className: "btn b-r", "data-tour-at": "resume", href: "#/luyen-tap/luyen-nhanh", children: [
            t3("hzBack5") + " ",
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "next", s: 18 })
          ] }) : (
            /* resume: bước tour nói về nút Học tiếp */
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { className: "btn b-r", "data-tour-at": s ? "resume" : void 0, "data-renew": H.renew || void 0, href: H.href, children: [
              (s ? t3(H.started ? "hzGoOn" : "hzStart") : H.btn) + " ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "next", s: 18 })
            ] })
          ),
          P ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { className: "btn b-o", href: P[0], children: P[1] }) : null
        ] }),
        noi: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
          H.renew ? t3("hzExpSay") : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(CauBe, { kieu: "hi", hat: (/* @__PURE__ */ new Date()).getDate() }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { className: "hz-chg", href: "#/ho-so/ban-dong-hanh", children: t3("hzBuddy") })
        ] })
      }
    );
  }
  function DungThu() {
    const H = A.heroCta(), owns = A.COURSES.some((c) => c.owned), b1 = owns && H.c ? A.sessionsOf(H.c.id)[0] : null, conCau = A.mq && A.mq.freeLeft ? A.mq.freeLeft() : 1, coMentor = !!(A.mentor && A.mq && (A.mq.right().ok || A.mentor().pend));
    const L3 = [];
    if (b1) L3.push(["book", A.didSes(b1.id) ? "fHomeE" : "fHomeE0", "Học lại Bài 1", A.url.lesson(b1.id)]);
    L3.push(["test", owns ? "fHomeAExp" : "fHomeA", "Đề luyện tập dùng thử", "#/luyen-tap"]);
    L3.push(["timer", owns ? "fHomeBExp" : "fHomeB", "Đề thi thử dùng thử", "#/thi-thu"]);
    if (!owns && !coMentor && conCau) L3.push(["mentor", "fHomeD", "Hỏi Mentor {n} câu miễn phí", "#/hoi-mentor"]);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "card pad f-open", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { children: owns ? t3("fHomeTExp") : chu("fHomeT", "Dùng thử miễn phí") }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "f-open-g", children: L3.map((x) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { className: "gt-s", href: x[3], children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "gt-s-ic", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: x[0], s: 20 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: chu(x[1], x[2]).replace("{n}", String(conCau)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "next", s: 16 })
      ] }, x[3])) })
    ] });
  }
  function ModuleThem() {
    const L3 = Object.values(A.MODULES || {}).filter((M) => !A.modOwned(M.id)), ac = A.account(), ten = chu("mineMods", "Module luyện thêm"), gia = A.money(A.MODULE_PRICE || 0);
    const phu = !ac.endWait && ac.left > 0 && ac.left <= 30 ? t3("mineModsHan", { gia, ngay: A.fmtDate(ac.end) }) : chu("mineModsSub", "Bạn thử được ngay tại đây. Mỗi module giá {gia}, dùng được khi bạn có khóa học còn hạn.").replace("{gia}", gia);
    if (!L3.length) return null;
    if (!A.hien("moduleThu")) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.gModsRow(L3, ten) });
    const D = L3.slice(0, 3);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(KhungThu, { h: () => A.gModsSection(D, ten, phu) }, D.map((M) => M.id).join() + phu);
  }
  function KhungThu({ h }) {
    const r = (0, import_react5.useRef)(null);
    if (!r.current) {
      const T = document.createElement("template");
      T.innerHTML = h();
      const e = T.content.firstElementChild;
      r.current = { __html: e.innerHTML, cls: e.className, id: e.id, nhan: e.getAttribute("aria-labelledby") || "" };
    }
    const { cls, id, nhan } = r.current;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: cls, id, "aria-labelledby": nhan, dangerouslySetInnerHTML: r.current });
  }
  var veLaiMentor = null;
  var daNghe = false;
  function useTrucMentor(ve) {
    (0, import_react5.useEffect)(() => {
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
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: hoi }),
      hoi ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HocTiep, { days }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.afiPickNote ? A.afiPickNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: owns && A.account().active.length ? A.expiryNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.tkNote ? A.tkNote() : "" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: owns || !A.hasAccount() ? "" : A.accountCard() }),
      A.hien("thu") ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DungThu, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.earlyBanner() }),
      !H.renew || days != null && days < 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(TheLoTrinh, {}) : null,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.examRegReminder() }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: A.todoTiles(A.homeMentor(HM)) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Html, { h: owns ? A.accountCard() : "" }),
      owns ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "stack", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "sec-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { children: het ? t3(A.daLam() ? "homeMineExp" : "homeMineExp0") : chu("homeMine", "Chặng đang học") }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { className: "muted", style: { fontSize: 14 }, href: "#/khoa-hoc", children: "Xem tất cả" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "grid g-2", children: changDangHoc().map((c) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(TheKhoa, { c }, c.id)) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ModuleThem, {})
    ] });
  }
  dangKy("home", () => ({ title: "Trang chủ", edit: () => "#/chu-giao-dien", than: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(TrangChu, {}) }));

  // man/khoa-hoc/KhoaHoc.tsx
  var import_react6 = __toESM(require_react());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var t4 = A.uiTx;
  var KHOA = "itts-courses-tab";
  var ls = () => history.state || {};
  var ghiLS = (o, them) => history[them ? "pushState" : "replaceState"](Object.assign({}, history.state, o), "");
  var boNho = () => {
    try {
      sessionStorage.removeItem(KHOA);
    } catch (e) {
    }
  };
  function BoTuVan({ gui, bam }) {
    useDuLieu();
    const khung = (0, import_react6.useRef)(null), giu = useGiuCho(), ve = useDuLieu();
    (0, import_react6.useLayoutEffect)(() => A.morph(khung.current, gui.html()));
    useNghe("change", (e) => {
      if (khung.current.contains(e.target) && gui.change(e) === true) giu(e.target, ve);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "div",
      {
        "data-tour-at": "goalplan",
        ref: khung,
        onClick: (e) => {
          const b = e.target.closest("button");
          if (b && !b.disabled && b.getAttribute("aria-disabled") !== "true") bam(b);
        }
      }
    );
  }
  function DanhSachChang() {
    const X = A.examList().filter((e) => A.COURSES.some((c) => c.exam === e));
    if (!X.length) return null;
    const dong = (c) => {
      const I = A.COURSE_INFO[c.id] || {};
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "gl-ci", href: "#/khoa-hoc/" + c.id, children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.courseThumb(c, 36) }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "gl-cit", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: A.courseName(c) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: [I.from && I.to ? `${I.from} → ${I.to}` : c.target || "", c.sessions ? c.sessions + " bài học" : ""].filter(Boolean).join(" · ") })
        ] }),
        c.owned ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-grn", children: chu("tabOwned", "Đã sở hữu") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next", s: 16 })
      ] }, c.id);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("details", { className: "card gl-all", "data-tour-at": "cindex", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("summary", { children: [
        chu("cIndexT", "Xem thông tin từng chặng"),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: chu("cIndexS", "Xem nội dung, số bài và mức đạt được của mỗi chặng") })
      ] }),
      X.map((e) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "gl-cg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { children: e }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "gl-cis", children: A.COURSES.filter((c) => c.exam === e && !c.draft).map(dong) })
      ] }, e))
    ] });
  }
  function MoiTuVan({ mo }) {
    const ask = A.goalAsk();
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note gn-note", "data-tour-at": "ctabs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "sparkle", s: 20 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: chu("goalNewT", "Tư vấn đạt mục tiêu mới") }),
        ask ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: ask.q }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
    const G = A.goalState, S = G.get(), { ex, goal } = ask, coLich = !!(S.tk || {}).when, k = [ex, goal, ask.up ? 1 : 0].join("|");
    if (S.nhap && S.nhapK === k) return;
    if (S.exam !== ex || goal && String(S.goal) !== goal || !coLich)
      G.set(
        Object.assign(
          S.exam === ex ? {} : { now: "", tested: "", nowMode: "self", goal: "" },
          { exam: ex },
          goal ? { goal } : {},
          ask.up || !coLich ? { whenMode: "none" } : {}
        ),
        true
      );
    G.set({ nhap: 0, nhapK: k }, true);
  }
  function KhoaHoc({ noi }) {
    useDuLieu();
    const giu = useGiuCho(), [tabDat, datTab] = (0, import_react6.useState)(noi.tab), [doi2, datDoi] = (0, import_react6.useState)(false), [gui, datGui] = (0, import_react6.useState)(() => A.goalUI ? A.goalUI() : null);
    const mine = A.COURSES.filter((c) => c.owned), co = mine.length > 0, MO2 = A.monthsOn(), hai = co && !!gui, tab = hai ? tabDat === "goal" ? "goal" : "own" : co ? "own" : gui ? "goal" : "";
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
        datGui(A.goalUI());
        if (ask.up && innerWidth < 900)
          setTimeout(() => {
            const e = document.querySelector("#gl-res, .gl-res");
            if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 76);
          }, 60);
      }
      chuyen("goal", nut);
    };
    const bamTuVan = (b) => {
      const r = gui.click(b);
      if (b.hasAttribute("data-gaccept") && /^#\/khoa-hoc\/?$/.test(A.loc.hash)) {
        if (co && ls().ctabP) {
          A._veDau = 1;
          history.back();
          return;
        }
        ghiLS({ ctab: "own", ctabP: 0 });
        datGui(A.goalUI());
        datTab("own");
        A.rerenderView();
        scrollTo(0, 0);
        return;
      }
      if (r === true) A.giuCho(b, () => A.rerenderView());
    };
    const X = MO2 ? A.examList().concat(Object.keys(A.PATHS)).filter((e, i, L3) => L3.indexOf(e) === i && mine.some((c) => c.exam === e)).sort((a, b) => het(a) - het(b)) : [];
    function het(e) {
      return mine.some((c) => c.exam === e && A.courseAccess(c.id) === "on") ? 0 : 1;
    }
    const theo = A.focusExam(), theoTruoc = (x, y) => +(y === theo) - +(x === theo), nhan = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.afiPickNote ? A.afiPickNote() : "" }), don = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.ordCard ? A.ordCard() : "" });
    if (tab === "goal") {
      const PL = !co && !(A.auth && A.auth.guest) ? A.planned() : null, cPL = PL && PL.cid ? A.findCourse(PL.cid) : void 0, H = PL && PL.cid ? A.heroCta() : null, s = H && H.s, c = H && H.c;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        nhan,
        hai ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: "btn b-link co-back", "data-ctab": "own", onClick: (e) => chuyen("own", e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "back", s: 16 }),
          " " + (new Set(mine.map((x) => x.exam)).size > 1 ? chu("goalBackN", "Về các khóa đang học") : chu("goalBack", "Về khóa đang học"))
        ] }) : null,
        cPL && MO2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(HangKhoa, { X: [cPL.exam] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.earlyBanner() }),
        don,
        H && s && c ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          MoDau,
          {
            tren: A.courseName(c),
            ten: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              t4("hzLesson", { n: s.no }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
              s.title
            ] }),
            phu: H.note + (/[.!?]$/.test(H.note) ? "" : "."),
            nut: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { className: "btn b-r", href: H.href, children: [
                (H.started ? t4("hzGoOn") : H.btn) + " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next", s: 18 })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.buyMoBtn(c, "b-o") }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "btn b-link", "data-gdoi": "", "aria-expanded": doi2, onClick: (e) => giu(e.currentTarget, () => datDoi(!doi2)), children: chu("ownGoalChg", "Đổi mục tiêu") })
            ] })
          }
        ) : null,
        s && !doi2 ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BoTuVan, { gui, bam: bamTuVan }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(DanhSachChang, {})
      ] });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      nhan,
      hai ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(MoiTuVan, { mo: moTuVan }) : null,
      MO2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(HangKhoa, { X: A.xepKy(X.slice().sort(theoTruoc)) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.earlyBanner() }),
      don,
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Html, { h: A.startAskAll() }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("section", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "grid g-own", children: MO2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        A.xepKy(
          A.studyExams().filter((e) => X.includes(e)).sort(theoTruoc)
        ).map((e) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TheMucTieu, { ex: e }, e)),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(MoiKyThi, { X })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        mine.map((c) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TheKhoaGon, { c }, c.id)),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TheNangCap, {})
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
      than: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(KhoaHoc, { noi })
    };
  });

  // man/khoa-hoc/MotKhoa.tsx
  var import_react8 = __toESM(require_react());

  // man/khoa-hoc/bai.tsx
  var import_react7 = __toESM(require_react());
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  var t5 = A.uiTx;
  var khach = () => !!(A.auth && A.auth.guest);
  var phutCoDinh = (c) => !!(c && +(c.mins || 0));
  function HangBai({ s, i, S, moKhoa }) {
    const cid = A.courseOfSession(s.id), c = A.findCourse(cid), nguon = A.nguonBai ? A.nguonBai(cid, s) : "";
    const so = /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      "Bài " + s.no,
      nguon ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: nguon })
      ] }) : null
    ] });
    if (!A.sessionOpen(cid, s.id))
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "sess-row", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "sess locked g-locked", ...{ [A.courseAccess(cid) === "exp" ? "data-shop" : "data-checkout"]: cid }, role: "button", tabIndex: 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "pring locked", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "lock", s: 16 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "k", children: so }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: s.title }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.guestLockLine(1, (c || { exam: "" }).exam) })
        ] })
      ] }) });
    const st = A.sessionStats(s), mo = A.sessionUnlocked(i, S), tt = !mo ? "locked" : st.pct >= A.pass() - 1e-9 ? "passed" : st.done ? "done" : st.started ? "doing" : "new", dung = st.acc == null ? "" : ` · đúng ${st.acc}%`;
    const nhan = {
      locked: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "bulb", s: 13 }),
        " " + A.skipText("skipBadge", { prev: "Bài " + i })
      ] }),
      passed: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "check", s: 13 }),
        " Đã đạt" + dung
      ] }),
      doing: "Đang học" + dung,
      done: "Đã học xong" + dung,
      new: "Sẵn sàng"
    };
    const H = A.hw && mo && (st.done || st.doneN >= st.total) ? A.hw.nav(s) : null, nx = A.nextSession(cid), keTiep = mo && !st.done && !st.started && !!nx && nx.id === s.id;
    const ruot = /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "pring " + tt, style: kieu2({ "--p": mo ? st.prog : 0 }), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: !mo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "lock", s: 16 }) : tt === "passed" || tt === "done" || st.prog >= 100 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "check", s: 18 }) : st.prog + "%" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "k", children: [
          nguon ? so : null,
          (nguon ? "" : "Bài " + s.no) + (phutCoDinh(c) ? "" : ` · khoảng ${A.sesOwnMins(s)} phút`) + " · " + (s.parts.length ? s.parts.length + " phần" : st.total + " hoạt động")
        ] }),
        keTiep ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag t-red sess-now", children: t5("sesNext") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: s.title }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: (s.focus || []).map((f, k) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_react7.Fragment, { children: [
          k ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}) : null,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "fx", children: f[0] }),
          " " + f[1]
        ] }, k)) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "badge b-" + tt, children: nhan[tt] }),
        H && H.left ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: `tag er-t-${H.c} sess-hw`, children: H.t })
        ] }) : null
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "sess-row", "data-tour-at": "sessions", children: [
      mo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "sess " + tt, href: A.url.lesson(s.id), children: ruot }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "button",
        {
          className: "sess locked",
          "data-locked": i,
          "aria-label": `Bài ${s.no}: ${s.title}. ${A.skipText("skipBadge", { prev: "Bài " + i })}. Bấm để mở`,
          onClick: () => moKhoa(i),
          children: ruot
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "sess-side", children: [
        mo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: `btn btn-sm ${tt === "new" ? "b-r" : "b-o"}`, href: A.url.lesson(s.id), tabIndex: -1, children: tt === "new" ? "Bắt đầu" : tt === "passed" || tt === "done" ? "Ôn lại" : "Học tiếp" }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn btn-sm b-o", "data-locked": i, tabIndex: -1, onClick: () => moKhoa(i), children: A.skipText("skipBtn", { s: "Bài " + s.no }) }),
        A.notesBtns ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "sess-nb", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.notesBtns(s, "sn-btn") }) }) : null
      ] })
    ] });
  }
  function ThoiLuong({ c }) {
    const lop = A.curClass(c);
    if (lop)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: t5("durWkCls", { buoi: c.sessions, tuan: Math.ceil(c.sessions / lop.lop) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t5("curClass", lop) })
      ] });
    const h = A.myHpd(), gm = Math.round(h * 60), de = A.goalMockWeeks ? A.goalMockWeeks(c.id, h) : 0, buoi = (+(A.GOAL.hoursPerSession || 0) || 2) * 60, bai = A.lessonMins(c), gio = gm % 60 ? (gm > 60 ? Math.floor(gm / 60) + " giờ " : "") + gm % 60 + " phút" : gm / 60 + " giờ";
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: t5("durWk", { buoi: c.sessions, tuan: A.goalLegWeeks(c.id, h) }) + (de ? ", " + t5("durMock", { tuan: de }) : "") }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t5("durWkSub", { gio, ngay: +(A.GOAL.daysPerWeek || 0) || 6 }) + (bai <= buoi * 0.75 ? " " + t5("durWkApp", { phut: bai, tong: buoi / 60 }) : "") })
    ] });
  }
  var NHAN_LOAI = { test: ["t-red", "Kiểm tra"], review: ["t-gray", "Ôn & chữa"] };
  var DEMO = /^Demo\s*:\s*/i;
  function ChiTietChang({ c, du, doiDu }) {
    const I = A.COURSE_INFO[c.id];
    if (!I)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "card pad", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "muted", children: "Thông tin chi tiết của chặng này đang được cập nhật." }) });
    const S1 = A.sessionsOf(c.id), bai = (no) => S1.find((s) => String(s.no) === String(no));
    const S = (A.SYLLABUS[c.id] || []).map((x) => {
      const s = bai(x[0]);
      return s && s.src === "olms" && s.title ? [x[0], s.title, x[2], x[3]] : x;
    });
    const GD = A.curStages(S), nhieu = GD.length > 1, g1 = nhieu ? GD[0].items.length : 0, ds = du ? S : S.slice(0, g1 > 6 && g1 < 13 ? g1 : 9), hien = new Set(ds.map((x) => x[0]));
    const mua = A.courseAccess(c.id) === "on", moDuoc = new Set(S1.filter((x) => mua || A.sessionOpen(c.id, x.id)).map((x) => String(x.no))), dang = S1.length < S.length && moDuoc.size > 0 && moDuoc.size < S.length, nDemo = dang ? S1.filter((s) => moDuoc.has(String(s.no)) && DEMO.test(s.title || "")).length : 0;
    const luuY = dang ? t5(nDemo ? !mua && khach() ? "sesDemoNote" : "sesDemoNote2" : mua ? "sesOpenNote" : khach() ? "sesTryNote" : "sesTryNote2", {
      n: moDuoc.size,
      tong: S.length,
      demo: nDemo,
      hoc: moDuoc.size - nDemo
    }) : "Bạn nên học lần lượt từng bài học";
    const motBai = (x, i) => {
      const mo = dang && moDuoc.has(String(x[0])), s = mo ? bai(x[0]) : void 0, khac = s && s.title && s.title !== x[1] ? s : null, demo = !!khac && DEMO.test(khac.title), loai = NHAN_LOAI[x[3]], tenDemo = demo ? khac.title.replace(DEMO, "") : "", sap = t5("hzSoon");
      const ruot = /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "n", children: x[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          mo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "tag t-grn cd-mo", children: [
            t5(demo ? "sesDemoGo" : mua ? "sesOpen" : "sesTry"),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "next", s: 14 })
          ] }) : dang ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag t-gray cd-mo", children: sap.charAt(0).toUpperCase() + sap.slice(1) }) : null,
          demo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag t-blu", children: t5("sesDemoTag") }),
            " "
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: demo ? tenDemo.charAt(0).toUpperCase() + tenDemo.slice(1) : khac ? khac.title : x[1] }),
          loai ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag " + loai[0], children: loai[1] })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: demo ? t5("sesDemoSub", { ten: x[1] }) : khac ? khac.sub || "" : x[2] })
        ] })
      ] });
      const cls = `cd-ses${x[3] !== "learn" ? " " + x[3] : ""}${dang && !mo ? " cho" : ""}`;
      return dang ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: cls, href: `#/khoa-hoc/${c.id}/buoi-${x[0]}`, children: ruot }, i) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: cls, children: ruot }, i);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "cd-facts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "Thời lượng" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ThoiLuong, { c })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "Đầu vào → đầu ra" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: `${I.from} → ${I.to}` }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: `${c.targetName} · ${c.band}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "Học liệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: I.booksHead || "Sách gốc và tài liệu của trung tâm" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: I.books })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "grid g-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "cd-h", children: "Chặng này dành cho ai" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: I.who }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "cd-h", style: { marginTop: 16 }, children: "Trọng tâm đào tạo" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "cd-ul", children: (I.focus || []).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: f }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "cd-h", children: "Học xong, bạn có thể" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "cd-ul ok", children: (I.can || []).map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "check", s: 16 }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: f })
          ] }, i)) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "cd-h", children: "Kiểm tra và đánh giá" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "cd-checks", children: (I.checks || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: x[0] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: x[1] })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "cd-next", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "bulb", s: 16 }),
          " " + I.next
        ] })
      ] }),
      S.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "cd-h", style: { margin: 0 }, children: `Lộ trình ${S.length} ${A.sesW(c)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Html, { h: A.curCmp(c.id) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "muted", style: { fontSize: 13 }, children: luuY })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "cd-weeks", children: (nhieu ? GD : [{ items: S, test: "" }]).map((g, i) => {
          const W = g.items.filter((x) => hien.has(x[0]));
          return W.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "cd-week" + (nhieu ? "" : " flat"), children: [
            nhieu ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "cd-wk", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: `Giai đoạn ${i + 1} · ${A.curClass(c) ? "Buổi" : "Bài"} ${g.items[0][0]}–${g.items[g.items.length - 1][0]}` }),
              g.test ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "Mốc cuối giai đoạn: " + g.test }) : null
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { children: W.map(motBai) })
          ] }, i) : null;
        }) }),
        S.length > ds.length || du ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn b-o btn-sm", "data-allses": "", style: { alignSelf: "center" }, onClick: (e) => doiDu(e.currentTarget), children: du ? "Thu gọn" : `Xem đủ ${S.length} ${A.sesW(c)}` }) : null
      ] }) : null
    ] });
  }

  // man/khoa-hoc/MotKhoa.tsx
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  var t6 = A.uiTx;
  var khach2 = () => !!(A.auth && A.auth.guest);
  var con = (c) => A.courseAccess(c.id) === "on";
  var muot2 = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  var tenTocDo = (c) => A.tenTocDo(A.speedOf(c));
  var baiToi = (c) => {
    const n = A.coBai(c) ? A.nextSession(c.id) : null;
    return n && !A.sessionStats(n).done ? n : null;
  };
  var TiepBai = ({ c, s, cls, co }) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { className: "btn " + cls, "data-tour-at": c || void 0, href: A.url.lesson(s.id), children: [
    `${A.sessionStats(s).started ? "Học tiếp" : "Bắt đầu"} Bài ${s.no} `,
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "next", s: co })
  ] });
  function DauDangHoc({ ex, c, bam }) {
    const nx = baiToi(c), G = A.goalLegs(ex).L, at = G.findIndex((x) => x.id === c.id), bac = at >= 0 && G.length > 1 ? bacCua(G) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      MoDau,
      {
        cls: "hz-c" + (bac ? " hz-g hz-r hz-rs" : ""),
        hinh: bac ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(BacThang, { L: bac, dang: at, bam }) : null,
        tren: `${t6("ownOn")} · ${c.sessions} ${A.sesW(c)}, ${A.sesLen(c)}/${A.curClass(c) ? "buổi" : "bài học"}`,
        ten: A.courseName(A.gocChang(c)),
        phu: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "kc-sp", children: tenTocDo(c) }),
          `${c.targetName} · ${c.band}`
        ] }),
        giua: A.coBai(c) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DuongNho, { c, cur: nx, chu: A.courseDoneTx(c), khoa: !con(c) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.titles ? A.titles.hint(c.id) : "" })
        ] }) : null,
        nut: nx ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(TiepBai, { c: "course-go", s: nx, cls: "b-r", co: 18 }) : null
      }
    );
  }
  function DauCaKhoa({ ex, S, c0 }) {
    const het = S.filter((c) => A.courseAccess(c.id) === "exp"), P = S.filter((c) => !c.altOf), tu = (A.COURSE_INFO[(P[0] || c0).id] || {}).from, den = (A.COURSE_INFO[(P[P.length - 1] || c0).id] || {}).to;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "course-hero cd-hero", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          het.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "tag t-red", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "clock", s: 13 }),
            " " + t6("mapExp")
          ] }) : khach2() ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tag t-gray", children: "Chưa mua" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tag t-gray", children: t6("ckSum", { n: P.length, bai: P.reduce((n, c) => n + A.courseTotalN(c), 0) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("h2", { children: [
          t6("ckTitle", { kythi: ex }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { className: "h-sub", children: tu && den ? t6("ckRange", { tu, den }) : (A.EXAMS[ex] || {}).full || "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: t6(het.length ? "hzExpiredS" : "ckLook") })
      ] }),
      het.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "btn b-r", "data-renew": (het.filter((c) => !c.altOf).pop() || het[0]).id, children: t6("expRenewBtn") }) : A.monthsOn() && A.url.goal ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "price big", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "pr-l", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "pr-k", children: t6("cdMonthK").replace("{goi}", A.packName(ex)).replace("{kythi}", ex) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.planPrice(c0) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "pr-acts", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "btn b-r", href: A.url.goal(ex), children: t6(khach2() ? "gNavFind" : "cdMonthBtn") }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.buyMoBtn(c0, "b-o") })
        ] })
      ] }) : null
    ] });
  }
  function DanhSachBai({ c, du, doiDu, moKhoa }) {
    const S = A.sessionsOf(c.id), UP = A.upcomingOf(c.id), G = khach2(), gt = A.guestTrim(S, (s) => A.sessionOpen(c.id, s.id)), cuoiMo = S.reduce((n, s, i) => A.sessionOpen(c.id, s.id) && A.sessionUnlocked(i, S) ? i : n, 0), n0 = baiToi(c), i0 = n0 ? S.indexOf(n0) : -1, gon = !G && !du;
    const a = gon && i0 > 3 ? i0 - 1 : 0, moHet = A.store.get().unlockAll || cuoiMo > (i0 < 0 ? S.length : i0) + 3, k = (moHet && i0 >= 0 ? i0 : cuoiMo) + 4, b = gon && S.length > k + 2 ? k : S.length, con2 = b < S.length || gon && UP.length > 2;
    const nut = (chu2) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "btn b-o", "data-allses": "", style: { alignSelf: "center" }, onClick: (e) => doiDu(e.currentTarget), children: chu2 });
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "path", children: [
      a ? nut(t6("ckPrev", { n: a })) : null,
      (G ? gt.show : S.slice(a, b)).map((s) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(HangBai, { s, i: S.indexOf(s), S, moKhoa }, s.id)),
      G ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.guestMore(gt.more + UP.length, "bài học", ` data-checkout="${A.esc(c.id)}"`) }) : null,
      con2 ? nut(t6("sesShowAll", { n: S.length + UP.length })) : null,
      G || con2 ? null : UP.map((u, i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "sess locked", "aria-disabled": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "pring locked", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "lock", s: 16 }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "k", children: `Bài ${u.no} · Sắp mở` }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: u.title }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: u.focus })
        ] })
      ] }, i))
    ] });
  }
  function CauTrucDe({ ex }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "table-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("table", { className: "format", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Kỹ năng" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Thời gian" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Số phần / câu" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("th", { children: "Nội dung" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("tbody", { children: A.examFormat(ex).map((f, i) => {
          const m = A.skMeta(f.skill);
          return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "row", style: { justifyContent: "flex-start", gap: 8, flexWrap: "nowrap" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "ico", style: { width: 32, height: 32, borderRadius: 9, background: m.tint, color: m.color }, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: m.icon, s: 16 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: m.name })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { "data-l": "Thời gian", children: f.time }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { "data-l": "Số phần / câu", children: f.parts }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("td", { "data-l": "Nội dung", children: f.what })
          ] }, i);
        }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "muted", style: { fontSize: 13, padding: "12px 16px" }, children: t6(ex === "VSTEP" ? "fmtNote" : "fmtNoteToeic") })
    ] });
  }
  var ThangDiem = () => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "card pad stack", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "muted", children: "Mỗi kỹ năng chấm thang 10, điểm tổng là trung bình 4 kỹ năng (làm tròn 0,5)." }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "levels", children: A.VSTEP_LEVELS.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "level", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: l.band }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: l.level }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: l.note })
    ] }, i)) })
  ] });
  var theCua = (cid) => {
    const g = A.gocChang(A.findCourse(cid));
    return g ? document.querySelector(`[data-ckid="${CSS.escape(g.id)}"]`) : null;
  };
  var toi = (cid, em) => {
    const e = theCua(cid), bar = document.querySelector(".topbar");
    if (e)
      scrollTo({
        top: Math.max(0, scrollY + e.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 8),
        behavior: em ? muot2() : "auto"
      });
  };
  var giuCuon = (cid, conDung) => {
    if (!window.ResizeObserver) return;
    const EV = ["wheel", "touchstart", "pointerdown", "keydown"], o = new ResizeObserver(() => conDung() ? toi(cid) : thoi()), thoi = () => {
      o.disconnect();
      EV.forEach((n) => removeEventListener(n, thoi, true));
    };
    EV.forEach((n) => addEventListener(n, thoi, { capture: true, passive: true }));
    [document.body, document.querySelector("#view"), document.querySelector(".topbar")].forEach((e) => e && o.observe(e));
    setTimeout(thoi, 4e3);
  };
  function MotKhoa({ id, theoKy, c0, noi }) {
    useDuLieu();
    const giu = useGiuCho(), ex = c0.exam;
    const [mo, datMo] = (0, import_react8.useState)(c0.id), [tab, datTab] = (0, import_react8.useState)("all"), [du, datDu] = (0, import_react8.useState)(false), [info, datInfo] = (0, import_react8.useState)({}), [hoiCu, datHoi] = (0, import_react8.useState)(() => A.startNeed(ex));
    const hoi = A.startNeed(ex);
    if (hoi !== hoiCu) {
      datHoi(hoi);
      if (hoiCu) datMo((A.examCur(ex) || c0).id);
    }
    const S = A.examStages(ex, id), hoc = S.some(con), C = hoc ? A.examCur(ex) : null;
    const nay = (0, import_react8.useRef)(mo);
    (0, import_react8.useLayoutEffect)(() => {
      nay.current = mo;
      if (mo) noi.mo = mo;
      A.syncPath();
    }, [mo]);
    (0, import_react8.useEffect)(() => {
      const dau = C ? C.id : (S[0] || { id: "" }).id;
      if (mo === dau || C && A.gocChang(C) === A.gocChang(A.findCourse(mo)) && S[0] === A.gocChang(C) || hoi && theoKy) return;
      const h = setTimeout(() => {
        const e = theCua(mo);
        if (scrollY > 4 || !e || !C && e.getBoundingClientRect().top < innerHeight * 0.65) return;
        toi(mo);
        giuCuon(mo, () => nay.current === mo && !!document.querySelector(".kc-s.mo"));
        e.classList.add("toi");
        setTimeout(() => e.classList.remove("toi"), 1800);
      }, 0);
      return () => clearTimeout(h);
    }, []);
    const moO = (cid, nut) => {
      const moi = mo !== cid, cung = !!mo && A.gocChang(A.findCourse(mo)) === A.gocChang(A.findCourse(cid));
      giu(nut, () => {
        datMo(moi ? cid : "");
        datDu(false);
      });
      if (moi && !cung) setTimeout(() => toi(cid, true), 0);
    };
    const bamBac = (c, e) => {
      const o = document.querySelector(`button[data-ck="${CSS.escape(c.id)}"]`);
      if (!o || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (mo === c.id) toi(mo, true);
      else moO(c.id, o);
    };
    const chonHoc = (c) => {
      A.startGo(ex, c.id);
      datMo(c.id);
      datDu(false);
      datHoi(A.startNeed(ex));
      A.rerenderView();
      setTimeout(() => scrollTo({ top: 0, behavior: muot2() }), 0);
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
    const chon = (c) => {
      if (khach2() || !C || C.id === c.id && !hoi || !con(c) || !A.coBai(c) || !A.startValid(ex, c.id) || A.courseDoneN(c) >= A.courseTotalN(c))
        return null;
      const cung = !hoi && A.gocChang(C).id === A.gocChang(c).id, nang = A.startLift(ex, c.id);
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "kc-ch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { children: (hoi ? c.short || "" : t6(cung ? "spNow" : "stNow", { tocdo: tenTocDo(C).toLowerCase(), chang: A.stageRange(A.gocChang(C)) || C.target || "" })) + (nang ? " " + t6("stLift", { daura: nang }) : "") }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "btn btn-sm b-r", "data-ckpick": c.id, onClick: () => chonHoc(c), children: cung ? t6("spPick") : t6("stPick") + (c.altOf ? ", " + tenTocDo(c).toLowerCase() : "") })
      ] });
    };
    const nutMua = (c) => {
      const ac = A.courseAccess(c.id);
      if (ac === "exp" && hoc)
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "btn btn-sm b-o", "data-renew": c.id, children: t6("expRenewBtn") });
      if (ac !== "none" || A.viaAlt(c.id)) return null;
      if (!A.monthsOn())
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.cartBtn ? A.cartBtn(c) : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { className: "btn btn-sm b-r", "data-checkout": c.id, children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "cart", s: 16 }),
            " Mua khóa · " + A.money((A.coursePlans()[0] || {}).price || 0)
          ] })
        ] });
      if (hoc) {
        const h = A.buyMoBtn(c, "btn-sm b-o");
        return h ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h }) : A.url.goal ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "btn btn-sm b-o", href: A.url.goal(ex), children: t6("cdMonthBtn") }) : null;
      }
      return A.url.goal && S.filter((x) => !x.altOf).findIndex((x) => x.id === A.gocChang(c).id) > 1 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "btn b-link", href: A.url.goal(ex), children: t6(khach2() ? "gNavFind" : "cdMonthBtn") }) : null;
    };
    const than = (c) => {
      const co = A.coBai(c), dang = !!C && C.id === c.id, nx = con(c) ? baiToi(c) : null, thu = con(c) ? null : A.sessionsOf(c.id).find((s) => A.sessionOpen(c.id, s.id) && !A.sessionStats(s).done), sai = co && A.mistakes && !khach2() ? A.mistakes.total(c.id) : -1, pick = chon(c), lop = (A.GOAL.classes || []).find((x) => x && x.cid === c.id), phi = lop && lop.fee && !c.owned ? t6("spFee", { gia: A.money(lop.fee) }) : "";
      const vao = nx && !dang && !pick ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(TiepBai, { c: "", s: nx, cls: "btn-sm b-o", co: 16 }) : thu ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { className: `btn btn-sm ${hoc ? "b-o" : "b-r"}`, "data-tour-at": "course-go", href: A.url.lesson(thu.id), children: [
        t6("ckTry", { n: thu.no }) + " ",
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "next", s: 16 })
      ] }) : null, mua = nutMua(c);
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "kc-b", id: "kc-b-" + c.id, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("p", { className: "kc-w", children: [
          dang && !hoi ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tag t-red", children: t6("ownOn") }),
            " "
          ] }) : null,
          A.paceWhy(c)
        ] }),
        pick,
        dang || pick ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "kc-p", children: [c.short, phi].filter(Boolean).join(" ") }),
        !dang && co && con(c) && A.courseDoneN(c) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DuongNho, { c, cur: nx, chu: "", anChu: true }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.titles ? A.titles.hint(c.id) : "" })
        ] }) : null,
        vao || mua || co || sai >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "kc-r", children: [
          vao,
          mua,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: "kc-l", children: [
            co ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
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
            sai >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { className: "btn btn-sm b-o ws-link", "data-tour-at": "wrongbook", href: A.url.mistakes(c.id), children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Icon, { ve: "redo", s: 15 }),
              " Sổ câu sai" + (sai ? " " : ""),
              sai ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { children: sai }) : null
            ] }) : null
          ] })
        ] }) : null,
        !co || info[c.id] ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ChiTietChang, { c, du, doiDu }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DanhSachBai, { c, du, doiDu, moKhoa })
      ] });
    };
    const nhanO = (c) => C && C.id === c.id && !hoi ? ["t-red", t6("ownOn")] : con(c) && xongChang(c) ? ["t-grn", t6("ckDone")] : !C && !hoi && !khach2() && c.owned && A.startOf(ex) === c.id ? ["t-gray", t6("spFollow")] : null;
    const nhanChang = (g) => {
      const ac = A.courseAccess(g.id);
      return !A.courseHasLessons(g) && !A.viaAlt(g.id) ? ["t-gray", t6("stageSoon")] : hoc && ac === "exp" ? ["t-red", t6("mapExp")] : hoc && ac === "none" ? ["t-gray", "Chưa mua"] : null;
    };
    const ghiChu = (c) => {
      const G = A.goalLegs(ex), P = A.pathOf(ex), rk = (x) => P.indexOf(x.altOf || x.id), R = G.L.map(rk), v = rk(c);
      if (!R.length || v < 0 || G.L.some((x) => x.id === c.id || x.altOf === c.id)) return "";
      return v > Math.max(...R) ? t6("ownPast", { daura: G.goal }) : v < Math.min(...R) ? t6("ownPre") : "";
    };
    const chang = (g) => {
      const O = A.tocDoCua(g, id), co = O.map((o) => o.c).filter(Boolean), m = co.find((c) => c.id === mo), dang = !!C && !hoi && co.some((c) => c.id === C.id), N = nhanChang(g), phu = hoc ? ghiChu(g) : "", muc = A.stageRange(g), nguon = A.nguonChang ? A.nguonChang(g) : "";
      const vong = dang ? C : co.slice().sort((a, b) => A.courseProgress(b) - A.courseProgress(a))[0];
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: `kc-s${m ? " mo" : ""}${dang ? " on" : ""}`, "data-ckid": g.id, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "kc-h", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.oChang(vong, dang) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("h3", { className: "kc-t", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("b", { children: [
              (muc ? t6("ownStage", { chang: muc }) + (A.speedTx(g) ? " " + A.speedTx(g) : "") : A.courseName(g)) + (nguon ? " " : ""),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: nguon })
            ] }),
            phu ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: phu }) : null
          ] }),
          N ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "tag " + N[0], children: N[1] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          "div",
          {
            className: "sp-g",
            role: "group",
            "aria-label": t6("spGroup", { chang: muc || g.target || "" }),
            onClick: (e) => {
              const b = e.target.closest("button[data-ck]");
              if (b) moO(b.dataset.ck, b);
            },
            children: O.map((o) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              Html,
              {
                h: A.oTocDo(
                  o,
                  o.c ? {
                    why: 1,
                    nay: dang && C.id === o.c.id,
                    mo: mo === o.c.id,
                    at: `data-ck="${A.esc(o.c.id)}"`,
                    id: "kc-b-" + A.esc(o.c.id),
                    nhan: nhanO(o.c)
                  } : { why: 1 }
                )
              },
              o.sp
            ))
          }
        ),
        m ? than(m) : null
      ] }, g.id);
    };
    const FM = ex !== "APTIS" ? A.examFormat(ex) || [] : [], tabs = [["all", t6("ckTab")]].concat(FM.length ? [["format", "Cấu trúc đề"]] : [], ex === "VSTEP" ? [["levels", "Thang điểm"]] : []);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      !S.some((c) => c.owned) && A.afiNote ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.afiNote(ex) }) : null,
      hoi ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Html, { h: A.startAsk(ex, 1) }) : C ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DauDangHoc, { ex, c: C, bam: bamBac }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DauCaKhoa, { ex, S, c0 }),
      tabs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "row c-tabs", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "filters", role: "group", "aria-label": "Mục", "data-tour-at": "course-tabs", children: tabs.map(([k, ten]) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { "data-filter": k, "aria-pressed": tab === k, onClick: (e) => giu(e.currentTarget, () => datTab(k)), children: ten }, k)) }) }) : null,
      tab === "format" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(CauTrucDe, { ex }) : tab === "levels" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ThangDiem, {}) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "kc", "data-tour-at": "stages", children: [...new Set(S.map((c) => A.gocChang(c)))].map(chang) })
    ] });
  }
  dangKy("course", (id = "") => {
    const ky = A.examList().find((e) => e.toLowerCase() === id), PL = A.planned(), c0 = ky ? A.examCur(ky) || PL && A.findCourse(PL.cid) || A.trialCourse(ky) : A.findCourse(id);
    if (!c0 || c0.altOf && !c0.owned && !A.curReady(c0) && !A.dangSoan()) return null;
    const noi = { mo: c0.id };
    return {
      title: t6("ckTitle", { kythi: c0.exam }),
      crumb: ["#/khoa-hoc", khach2() ? A.esc(t6("gNavFee")) : "Khóa học"],
      edit: () => "#/soan/khoa-hoc/" + noi.mo,
      path: () => A.url.course(noi.mo),
      than: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(MotKhoa, { id, theoKy: !!ky, c0, noi })
    };
  });

  // <stdin>
  window.ITTS_MAN = { "nen/app": app_exports, "nen/html": html_exports, "nen/man": man_exports, "nen/chung": chung_exports, "lo-trinh/manh": manh_exports, "nen/duong": duong_exports };
})();
