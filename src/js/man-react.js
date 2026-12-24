/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Màn viết bằng React, mã nguồn: next/man · dấu 1073ec2f266b67a7 */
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

  // man/nen/app.ts
  var A = window.App;
  var chu = (k, d) => String((A.UI_TEXT || {})[k] || d);
  var mmss = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");

  // man/nen/html.tsx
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
    rowspan: "rowSpan"
  };
  var CO = /^(disabled|hidden|checked|selected|readonly|open)$/;
  var kieu = (s) => Object.fromEntries(
    s.split(";").map((x) => x.trim()).filter(Boolean).map((x) => {
      const i = x.indexOf(":"), k = x.slice(0, i).trim();
      return [k.startsWith("--") ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()), x.slice(i + 1).trim()];
    })
  );
  var doi = (n, i) => {
    if (n.nodeType === 3) return n.nodeValue;
    if (n.nodeType !== 1) return null;
    const e = n, p = { key: i };
    for (const a of e.attributes) {
      if (a.name === "style") p.style = kieu(a.value);
      else
        p[TEN[a.name] || (/^(aria|data)-/.test(a.name) ? a.name : a.name.replace(/-(\w)/g, (_, c) => c.toUpperCase()))] = CO.test(a.name) ? true : a.value;
    }
    const con = [...e.childNodes].map(doi);
    return (0, import_react.createElement)(e.namespaceURI === "http://www.w3.org/2000/svg" ? e.nodeName : e.nodeName.toLowerCase(), p, ...con.length ? [con] : []);
  };
  var NHO = /* @__PURE__ */ new Map();
  var doc = (h) => {
    let r = NHO.get(h);
    if (r) return r;
    const t = document.createElement("template");
    t.innerHTML = h;
    r = [...t.content.childNodes].map(doi);
    if (NHO.size > 300) NHO.clear();
    NHO.set(h, r);
    return r;
  };
  var Html = (0, import_react.memo)(function Html2({ h }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: h ? doc(h) : null });
  });

  // man/nen/man.tsx
  var import_react2 = __toESM(require_react());
  var import_client = __toESM(require_client());
  var import_react_dom = __toESM(require_react_dom());
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  var chan = null;
  function dangKy(ten, mo) {
    A.views[ten] = (...x) => {
      const m = mo(...x);
      if (!m) return A.views.notFound();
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
        guard: () => chan,
        html: () => "",
        re: ve,
        mount() {
          chan = null;
          goc = (0, import_client.createRoot)(document.getElementById("view"));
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
  function useGiuCho() {
    return (0, import_react2.useCallback)((nut, doi2) => A.giuCho(nut, () => (0, import_react_dom.flushSync)(doi2)), []);
  }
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
    ben
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "card ph", children: [
      dau !== void 0 ? dau : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Be, { mood, s: 52 }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "ph-tx", children: [
        tren ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "eyebrow", children: tren }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "ph-t", children: ten }),
        phu ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "ph-sub", children: phu }) : null
      ] }),
      ben ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "ph-aside", children: ben }) : null
    ] });
  }
  function MoDau({ mood, tren, ten, phu }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "hz", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "hz-tx", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "hz-k", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tren }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "hz-t", children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "hz-s", children: phu })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "hz-be", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Be, { mood, s: 180 }) })
    ] });
  }
  function LoiBe({ kieu: k, hat = 0 }) {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { "data-bname": "", style: kieu2({ "--bc": A.buddyInfo().color }), children: A.bName() }),
      ": ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { "data-line": k, "data-seed": hat, children: A.lineText(k, hat) })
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
    const L = [["all", "Tất cả"]].concat(A.DIFFS.filter((d) => dem[d[0]]));
    return L.length > 2 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "filters dif-f", role: "group", "aria-label": "Độ khó", children: L.map(([k, t]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { "data-diff": k, "aria-pressed": dang === k, onClick: (e) => doi2(k, e.currentTarget), children: [
      t + " ",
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

  // man/module/ModuleKhac.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  function The({ id, so: so2, hinh, nhan, thu }) {
    const M = A.MODULES[id], dv = M.unit || "bài", co = A.modOwned(id), con = A.appActive(), tung = A.account().items.length > 0;
    let dong;
    if (!co)
      dong = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        `${so2} ${dv} · ${thu} ${dv} miễn phí, ${so2 - thu} ${dv} đang khóa `,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "lock", s: 13 })
      ] });
    else
      dong = `${so2} ${dv} · ` + (con ? "đã mở toàn bộ" : tung ? "các khóa đã hết hạn, gia hạn 1 khóa để mở lại" : A.uiTx("limModNo").replace(/^D/, "d"));
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("article", { className: "card mod-card", style: kieu2({ "--mc": M.color, "--mt": M.tint }), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "mod-art", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: hinh, s: 48 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: nhan })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "mod-body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", style: { justifyContent: "flex-start", gap: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: M.name }),
          !co ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tag mod-try", children: `Dùng thử ${thu} ${dv}` }) : con ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tag t-grn", children: "Đã sở hữu" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "tag t-amb", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "lock", s: 12 }),
            " Tạm khóa"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "muted", children: M.desc }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "mod-n", children: dong }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "mod-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "mod-price", children: co ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: con ? chu("modOwned", "Đã mua") : chu("modPaused", "Tạm khóa: chưa có khóa học còn hạn") }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: A.money(M.price) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: A.modCanBuy() ? "/ module" : chu("modPriceWith", "/ module, mua kèm khóa") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn b-r", href: M.href, children: co ? "Vào học" : "Dùng thử" }),
            !co ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "btn b-o", "data-buymod": id, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { ve: "cart", s: 16 }),
              " Mua"
            ] }) : con ? null : tung ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "btn b-r", "data-renew": "", children: "Gia hạn khóa học" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "btn b-o", href: linkKhoa(), children: A.uiTx("heroPickBtn") })
          ] })
        ] })
      ] })
    ] });
  }
  function ModuleKhac() {
    useDuLieu();
    const chep = A.copyTexts(), M = A.MODULES, ids = Object.keys(M), chepThu = ["short", "para", "essay"].reduce((n, l) => n + Math.min(M.type.trial, chep.filter((x) => x.lv === l).length), 0);
    const phu = A.modHetAll() ? A.uiTx("modAll", { n: ids.length }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      chu(
        "modPageSub",
        "Các module này giúp bạn luyện thêm ngoài khóa chính. Vài bài đầu dùng thử miễn phí. Mỗi module giá {gia}, học được toàn bộ bài khi bạn có khóa học còn hạn."
      ).replace("{gia}", A.money(A.MODULE_PRICE)),
      ids.filter((id) => !A.modOwned(id)).length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: `Từ 2 module giảm ${Math.round((A.MODULE_OFF || 0.1) * 100)}%.` })
      ] }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(MoDau, { mood: "hi", tren: "Module khác", ten: A.uiTx("modPageT"), phu }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Html, { h: A.expiryNote() }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "mod-grid", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(The, { id: "vocab", so: A.VTOPICS.length, hinh: "cards", nhan: `${A.VTOPICS.length} topic · sổ tay riêng`, thu: M.vocab.trial }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(The, { id: "type", so: chep.length, hinh: "keyboard", nhan: "60 từ/phút", thu: chepThu }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(The, { id: "dict", so: chep.length, hinh: "headphones", nhan: "Nghe · gõ · so đáp án", thu: chepThu }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(The, { id: "pic", so: A.PIC_SETS.length, hinh: "image", nhan: "apple · dog · bicycle", thu: M.pic.trial }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(The, { id: "shadow", so: A.SHADOW.length, hinh: "mic", nhan: "Nghe · nói theo · nghe lại", thu: M.shadow.trial }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(The, { id: "phrase", so: A.PHRASES.length, hinh: "quote", nhan: "I look forward to…", thu: M.phrase.trial })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Html, { h: A.modRuleBox() })
    ] });
  }
  dangKy("more", () => ({ title: "Module khác", edit: () => "#/module", than: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ModuleKhac, {}) }));

  // man/module/TuVung.tsx
  var import_react3 = __toESM(require_react());
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var so = () => {
    const s = A.store.get();
    return s.notebook = s.notebook || {};
  };
  var Cong = () => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M12 5v14M5 12h14" }) });
  var Loa = () => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M4 9h4l5-4v14l-5-4H4z" }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" })
  ] });
  function AnhBia({ t }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("svg", { className: "vt-cover", viewBox: "0 0 400 190", preserveAspectRatio: "xMidYMid slice", role: "img", "aria-label": "Ảnh bìa topic " + t.name, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("linearGradient", { id: "g-" + t.id, x1: "0", y1: "0", x2: "1", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "0", stopColor: t.c1 }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("stop", { offset: "1", stopColor: t.c2 })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { width: "400", height: "190", fill: `url(#g-${t.id})` }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "340", cy: "30", r: "70", fill: "#fff", opacity: ".45" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("circle", { cx: "40", cy: "180", r: "60", fill: "#fff", opacity: ".4" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "150", y: "120", width: "120", height: "120", rx: "30", fill: "#fff", opacity: ".35", transform: "rotate(18 210 180)" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("text", { x: "95", y: "128", fontSize: "74", textAnchor: "middle", children: t.art[0] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("text", { x: "210", y: "112", fontSize: "88", textAnchor: "middle", children: t.art[1] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("text", { x: "315", y: "138", fontSize: "62", textAnchor: "middle", children: t.art[2] })
    ] });
  }
  var locNho = "all";
  function DanhSach() {
    useDuLieu();
    const [loc, setLoc] = (0, import_react3.useState)(locNho), giu = useGiuCho(), luu = Object.keys(so()).length;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "stack vt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        DauTrang,
        {
          ten: `${A.VTOPICS.length} chủ đề từ vựng`,
          phu: "Mỗi chủ đề 8 đến 10 từ, có hình, phiên âm và câu ví dụ.",
          ben: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "btn b-o", href: "#/module/tu-vung/so-tay", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "cards", s: 16 }),
            " Sổ tay của tôi" + (luu ? ` (${luu})` : "")
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        KhungModule,
        {
          id: "vocab",
          thu: `${A.MODULES.vocab.trial} topic đầu`,
          moi: `miễn phí. Mở khóa cả ${A.VTOPICS.length} topic với giá ${A.money(A.MODULES.vocab.price)}. Sổ tay của tôi luôn dùng miễn phí.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LocDoKho, { ds: A.VTOPICS, muc: (t) => t.level, dang: loc, doi: (k, nut) => giu(nut, () => setLoc(locNho = k)) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "vt-grid", children: A.VTOPICS.map((t, i) => {
        if (!A.diffOk(loc, t.level)) return null;
        const n = t.words.filter((w) => so()[w[0]]).length, N = t.words.length, khoa = A.modLocked("vocab", i);
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "vt-card" + (khoa ? " locked" : ""), href: "#/module/tu-vung/" + t.id, "data-buymod": khoa ? "vocab" : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "vt-img", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(AnhBia, { t }),
            khoa ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { className: "vt-lock", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "lock", s: 14 }),
              " Mua để mở"
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "vt-body", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { children: t.name }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("small", { children: t.vi }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "vt-prog", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "vt-bar", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("i", { style: { width: Math.round(n / N * 100) + "%" } }) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: `${n}/${N}` })
            ] })
          ] })
        ] }, t.id);
      }) })
    ] });
  }
  function MotTopic({ t }) {
    const ve = useDuLieu(), giu = useGiuCho(), S = so(), n = t.words.filter((w) => S[w[0]]).length, du = n === t.words.length, nhanDu = du ? "Bỏ tất cả khỏi sổ tay" : "Thêm tất cả vào sổ tay";
    const doi2 = (w, nut) => {
      const K = so();
      if (K[w]) delete K[w];
      else {
        K[w] = t.id;
        A.toast(`Đã thêm "${w}" vào sổ tay`);
      }
      A.store.save();
      giu(nut, ve);
    };
    const doiHet = (nut) => {
      const K = so();
      t.words.forEach((w) => {
        if (du) delete K[w[0]];
        else K[w[0]] = t.id;
      });
      A.store.save();
      A.toast(du ? "Đã bỏ cả topic khỏi sổ tay" : `Đã thêm ${t.words.length} từ vào sổ tay`);
      giu(nut, ve);
    };
    const trong = /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "muted", children: "–" });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "stack vt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        DauTrang,
        {
          dau: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "vt-hd", children: t.words[0][3] }),
          ten: t.name,
          phu: `${t.vi} · ${t.words.length} từ · Đã lưu ${n}/${t.words.length} vào sổ tay`,
          ben: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(TocDoDoc, {}),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { className: "btn b-o", href: "#/module/tu-vung/so-tay", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "cards", s: 16 }),
              " Sổ tay của tôi"
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "vt-table-wrap", tabIndex: 0, "aria-label": "Bảng từ vựng", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("table", { className: "vt-table", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { className: "c-add", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              className: "vt-plus head" + (du ? " on" : ""),
              "data-nball": "",
              "aria-label": nhanDu,
              title: nhanDu,
              onClick: (e) => doiHet(e.currentTarget),
              children: du ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "check", s: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Cong, {})
            }
          ) }),
          ["Từ", "Hình", "Nghĩa tiếng Anh", "Nghĩa tiếng Việt", "Cấp độ", "Trái nghĩa", "Đồng nghĩa", "Ví dụ"].map((x) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { children: x }, x))
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tbody", { children: t.words.map(([w, loai, ipa, hinh, en, vi, muc, trai, dong, vd]) => {
          const co = !!S[w];
          return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { className: co ? "on" : "", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "c-add", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                className: "vt-plus" + (co ? " on" : ""),
                "data-nb": w,
                "aria-pressed": co,
                "aria-label": `${co ? "Bỏ khỏi" : "Thêm vào"} sổ tay: ${w}`,
                onClick: (e) => doi2(w, e.currentTarget),
                children: co ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Icon, { ve: "check", s: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Cong, {})
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "c-word", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "vt-w", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("b", { children: [
                  w + " ",
                  /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("em", { children: `(${loai})` })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "ipa", children: ipa })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: "vt-say", "data-say": w, "aria-label": "Nghe " + w, onClick: () => A.tts.play(w), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Loa, {}) })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { className: "c-img", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "vt-pic", role: "img", "aria-label": "Hình minh họa " + w, children: hinh }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { "data-h": "Nghĩa (Anh)", className: "c-en", children: en }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { "data-h": "Nghĩa (Việt)", className: "c-vi", children: vi }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { "data-h": "Cấp độ", className: "c-lvl", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("b", { children: muc }) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { "data-h": "Trái nghĩa", children: trai || trong }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { "data-h": "Đồng nghĩa", children: dong ? dong.split(", ").map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_react3.Fragment, { children: [
              i ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("br", {}) : null,
              x
            ] }, i)) : trong }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { "data-h": "Ví dụ", className: "c-ex", children: vd })
          ] }, w);
        }) })
      ] }) })
    ] });
  }
  dangKy("vocab", (id) => {
    let t = id ? A.vtopic(id) : void 0;
    if (id && !t) return null;
    if (t && A.modLocked("vocab", A.VTOPICS.indexOf(t))) {
      A.lockedLink("vocab");
      t = void 0;
    }
    return t ? { title: "Topic " + t.name, crumb: ["#/module/tu-vung", "Bộ sưu tập từ vựng"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MotTopic, { t }) } : { title: "Bộ sưu tập từ vựng", crumb: ["#/module", "Module khác"], edit: () => "#/bo-tu-vung", than: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DanhSach, {}) };
  });

  // man/module/SoTayTu.tsx
  var import_react4 = __toESM(require_react());
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  var KHOA = "itts-vocab";
  var nguon = (v) => v.topic ? "Chủ đề " + v.topic : "Bài " + v.sno;
  var thuoc = () => {
    const s = A.store.get();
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
    const ve = useDuLieu(), giu = useGiuCho(), [N] = (0, import_react4.useState)(nho);
    const [loc, setLoc] = (0, import_react4.useState)(N.filter || "all"), [tu, setTu] = (0, import_react4.useState)(N.src || "all"), [xem, setXem] = (0, import_react4.useState)(N.mode || "list"), [so2, setSo] = (0, import_react4.useState)(N.idx || 0), [tim, setTim] = (0, import_react4.useState)(""), [lat, setLat] = (0, import_react4.useState)(false);
    (0, import_react4.useEffect)(() => {
      sessionStorage.setItem(KHOA, JSON.stringify({ filter: loc, src: tu, mode: xem, idx: so2 }));
    }, [loc, tu, xem, so2]);
    const T = thuoc(), het = A.vocabList(), k = het.filter((v) => T[v.w]).length, pct = het.length ? Math.round(k / het.length * 100) : 0, q = tim.toLowerCase();
    const L = het.filter(
      (v) => (tu === "all" || nguon(v) === tu) && (loc === "all" || loc === "known" === !!T[v.w]) && (!q || (v.w + " " + v.m).toLowerCase().includes(q))
    );
    const veDau = () => {
      setSo(0);
      setLat(false);
    };
    const danhDau = (w, nut) => {
      const K = thuoc();
      if (K[w]) delete K[w];
      else K[w] = 1;
      A.store.save();
      giu(nut, () => {
        if (xem === "cards" && K[w] && loc === "learning") setLat(false);
        ve();
      });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        DauTrang,
        {
          dau: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "ring", style: kieu2({ "--p": pct }), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: pct + "%" }) }),
          tren: "Từ vựng của bạn",
          ten: `${k}/${het.length} từ đã thuộc`,
          phu: "Đây là từ trong các bài học và các chủ đề hay gặp trong đề. Bạn bấm loa để nghe và đánh dấu từ đã thuộc để ôn phần còn lại."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "v-mode", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "sh-seg v-seg", role: "tablist", "aria-label": "Cách xem", children: [
        ["list", "Danh sách"],
        ["cards", "Flashcard"]
      ].map(([m, t]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          role: "tab",
          "data-mode": m,
          "aria-selected": xem === m,
          onClick: (e) => giu(e.currentTarget, () => {
            setXem(m);
            veDau();
          }),
          children: t
        },
        m
      )) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row v-tools", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "filters", role: "group", "aria-label": "Lọc", children: [
          ["all", "Tất cả", het.length],
          ["learning", "Đang học", het.length - k],
          ["known", "Đã thuộc", k]
        ].map(([f, t, n]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "button",
          {
            "data-filter": f,
            "aria-pressed": loc === f,
            onClick: (e) => giu(e.currentTarget, () => {
              setLoc(f);
              veDau();
            }),
            children: [
              t + " ",
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: n })
            ]
          },
          f
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "row", style: { gap: 10 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "select",
            {
              className: "v-search v-src-sel",
              "data-src": "",
              "aria-label": "Nguồn từ",
              value: tu,
              onChange: (e) => {
                const v = e.target.value;
                giu(e.target, () => {
                  setTu(v);
                  veDau();
                });
              },
              children: ["all", ...new Set(het.map(nguon))].map((x) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: x, children: x === "all" ? "Tất cả nguồn" : x }, x))
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              className: "v-search",
              "data-q": "",
              placeholder: "Tìm từ hoặc nghĩa...",
              value: tim,
              "aria-label": "Tìm từ",
              onChange: (e) => {
                setTim(e.target.value);
                setSo(0);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(TocDoDoc, {})
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { id: "v-body", children: !L.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "card pad empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Be, { mood: "happy", s: 64 }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: "Không có từ nào khớp. Bạn thử bỏ bớt bộ lọc nhé." })
      ] }) : xem === "cards" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        TheLat,
        {
          L,
          so: Math.min(so2, L.length - 1),
          lat,
          setLat,
          sang: (n, nut) => giu(nut, () => {
            setSo(n);
            setLat(false);
          }),
          danhDau
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(DanhSach2, { L, khoa: [loc, tu, tim].join("|"), danhDau }) })
    ] });
  }
  function DanhSach2({ L, khoa, danhDau }) {
    useDuLieu();
    const P = A.pager("vocab", L, { per: A.pagerPer() * 2, key: khoa }), T = thuoc();
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "card v-list", "data-pgl": "vocab", children: P.rows.map((v) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "v-row" + (T[v.w] ? " known" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "v-say", "data-say": v.w, "aria-label": "Nghe " + v.w, onClick: () => A.tts.play(v.w), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "ear", s: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "v-tx", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: v.w }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: v.m }),
          v.ex ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: v.ex }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "v-src", children: nguon(v) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "v-k", "data-known": v.w, "aria-pressed": !!T[v.w], onClick: (e) => danhDau(v.w, e.currentTarget), children: T[v.w] ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "check", s: 15 }),
          " Đã thuộc"
        ] }) : "Đánh dấu thuộc" })
      ] }, v.w)) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Html, { h: P.html })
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
    const v = L[so2], hinh = A.wordArt(v.w, v.topic || "Bài " + v.sno), da = !!thuoc()[v.w];
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "vflash-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
        "button",
        {
          className: "vflash" + (lat ? " on" : "") + (hinh.own ? "" : " fc-topic"),
          style: kieu2({ "--fc1": hinh.c1, "--fc2": hinh.c2 }),
          "data-pic": hinh.pic,
          "data-flip": "",
          "aria-label": "Lật thẻ",
          onClick: () => setLat(!lat),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "f-front", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { className: "vf-wm", "aria-hidden": "true", children: hinh.pic }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", { className: "vf-pic", "aria-hidden": "true", children: hinh.pic }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: v.topic ? nguon(v) : `${nguon(v)} · ${v.stitle}` }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: v.w }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("em", { children: "Bấm để xem nghĩa" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "f-back", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: v.m }),
              v.ex ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("small", { children: v.ex }) : null
            ] })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "vflash-ctl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn b-o", "data-nav": "-1", disabled: !so2, onClick: (e) => sang(so2 - 1, e.currentTarget), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "back" }),
          " Trước"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "muted", children: `${so2 + 1}/${L.length}` }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn b-o", "data-say": v.w, onClick: () => A.tts.play(v.w), children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "ear", s: 16 }),
          " Nghe"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(TocDoDoc, {}),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "btn " + (da ? "b-g" : "b-o"), "data-known": v.w, onClick: (e) => danhDau(v.w, e.currentTarget), children: da ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "check", s: 15 }),
          " Đã thuộc"
        ] }) : "Đã thuộc" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "btn b-r", "data-nav": "1", disabled: so2 >= L.length - 1, onClick: (e) => sang(so2 + 1, e.currentTarget), children: [
          "Tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { ve: "next", s: 16 })
        ] })
      ] })
    ] });
  }
  dangKy("vocabMine", () => ({
    title: "Sổ tay từ vựng",
    crumb: ["#/module/tu-vung", "Bộ sưu tập từ vựng"],
    edit: () => "#/tu-theo-chu-de",
    than: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SoTayTu, {})
  }));

  // man/module/LuyenGo.tsx
  var import_react5 = __toESM(require_react());
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  var MUC = [
    ["short", "Câu ngắn"],
    ["para", "Đoạn văn"],
    ["essay", "Bài viết"]
  ];
  var NHO_MUC = "itts-write-lv";
  var maMod = (c) => c === "dict" ? "dict" : "type";
  var chuan = (c) => c.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/\r/g, "");
  var tot = () => {
    const s = A.store.get();
    return s.copyBest = s.copyBest || {};
  };
  var lichSu = () => {
    const s = A.store.get();
    return s.copyHist = s.copyHist || {};
  };
  var tocDo = (text, giay) => Math.round(A.words(text) / Math.max(giay, 1) * 60);
  var cungMuc = (lv) => A.copyTexts().filter((x) => x.lv === lv);
  var biKhoa = (c, x) => A.modLocked(
    maMod(c),
    cungMuc(x.lv).findIndex((y) => y.id === x.id)
  );
  var demDung = (T, U) => {
    let n = 0;
    for (let i = 0; i < T.length && i < U.length; i++) if (U[i] === T[i]) n++;
    return n;
  };
  function DanhSach3({ cach }) {
    useDuLieu();
    const [muc, setMuc] = (0, import_react5.useState)(() => sessionStorage.getItem(NHO_MUC) || "short"), giu = useGiuCho(), id = maMod(cach), nghe = cach === "dict", bai = A.copyTexts();
    const L = bai.filter((x) => x.lv === muc), khoa = L.filter((_, i) => A.modLocked(id, i)), mo = L.filter((_, i) => !A.modLocked(id, i));
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        DauTrang,
        {
          tren: "Module · " + (nghe ? "Nghe chép chính tả" : "Luyện gõ nhanh"),
          ten: nghe ? "Nghe và gõ lại thật chuẩn" : "Chép lại câu mẫu thật nhanh, thật chuẩn",
          phu: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            (nghe ? "Bấm loa, nghe rồi gõ lại. " : "") + "Chữ bạn gõ đúng có màu ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { style: { color: "var(--grnI)" }, children: "xanh" }),
            ", chữ sai có màu ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { className: "tx-amb", children: "vàng" }),
            ". Đồng hồ chạy khi bạn bắt đầu gõ."
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TongKet, { cach, bai }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "filters", children: MUC.map(([m, t]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "button",
        {
          "data-lv": m,
          "aria-pressed": muc === m,
          onClick: (e) => giu(e.currentTarget, () => {
            sessionStorage.setItem(NHO_MUC, m);
            setMuc(m);
          }),
          children: [
            t + " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: bai.filter((x) => x.lv === m).length })
          ]
        },
        m
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        KhungModule,
        {
          id,
          thu: `${A.MODULES[id].trial} bài đầu`,
          moi: `mỗi mức miễn phí. Mở khóa toàn bộ với giá ${A.money(A.MODULES[id].price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid g-other", children: mo.map((x) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TheBai, { x, cach }, x.id)) }),
      khoa.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { className: "card pad cp-lock", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: A.uiTx("cpLocked", { n: khoa.length }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid g-other", children: khoa.slice(0, 30).map((x) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "card cp-item locked", "data-buymod": id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: x.title }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(NhanKhoa, {})
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "muted", children: x.sub }),
          nghe ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: x.text.slice(0, 60) + "…" })
        ] }, x.id)) })
      ] }) : null
    ] });
  }
  function TheBai({ x, cach }) {
    const k = cach + ":" + x.id, b = tot()[k], n = (lichSu()[k] || []).length;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "card cp-item", "data-pick": x.id, onClick: () => di(A.url.write(cach, x.id)), children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: x.title }),
        b ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "tag t-grn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "check", s: 12 }),
          ` ${b.acc}% · ${mmss(b.secs)}` + (n > 1 ? ` · ${n} lần` : "")
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag t-gray", children: `${A.words(x.text)} từ` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "muted", children: x.sub }),
      cach === "dict" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "cp-ear", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "volume", s: 18 }),
        " " + A.uiTx("cpEar")
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: x.text.slice(0, 110) + (x.text.length > 110 ? "…" : "") })
    ] });
  }
  var O = ({ ten, so: so2, duoi }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: ten }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: so2 }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: duoi })
  ] });
  function TongKet({ cach, bai }) {
    const L = Object.entries(lichSu()).filter(([k]) => k.startsWith(cach + ":"));
    if (!L.length) return null;
    let cao = 0, ten = "", luot = 0, tong = 0;
    L.forEach(([k, H]) => {
      const x = bai.find((y) => cach + ":" + y.id === k);
      if (x)
        H.forEach((h) => {
          luot++;
          tong += h.acc;
          const v = tocDo(x.text, h.secs);
          if (v > cao) {
            cao = v;
            ten = x.title;
          }
        });
    });
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "cp-stats", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { ten: "Tốc độ cao nhất", so: `${cao} từ/phút`, duoi: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { ten: "Bài đã chép", so: L.length, duoi: `${luot} lượt` }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { ten: "Chính xác trung bình", so: `${Math.round(tong / Math.max(luot, 1))}%`, duoi: cach === "dict" ? "Nghe chép" : "Chép theo mẫu" })
    ] });
  }
  var DoanMau = (0, import_react5.memo)(function DoanMau2({ T, U, nghe, mo }) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "cp-model", id: "cp-model", "aria-label": "Đoạn mẫu", children: T.split("").map((c, i) => {
      const ch = c === "\n" ? "↵\n" : c;
      if (i < U.length)
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: U[i] === c ? "c-ok" : "c-no", children: ch }, i);
      const an = nghe && i >= mo && /[A-Za-z0-9]/.test(c);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: (i === U.length ? "c-cur" : "") + (an ? " c-hid" : i < mo && nghe ? " c-hint" : ""), children: an ? "•" : ch }, i);
    }) });
  });
  function ChepBai({ x, cach }) {
    const nghe = cach === "dict", T = chuan(x.text), [go, setGo] = (0, import_react5.useState)(""), [giay, setGiay] = (0, import_react5.useState)(0), [mo, setMo] = (0, import_react5.useState)(0), [soGoiY, setSoGoiY] = (0, import_react5.useState)(0), [goiY, setGoiY] = (0, import_react5.useState)(null), [xong, setXong] = (0, import_react5.useState)(null), [chay, setChay] = (0, import_react5.useState)(false);
    const t0 = (0, import_react5.useRef)(0), dem = (0, import_react5.useRef)(0), o = (0, import_react5.useRef)(null), U = chuan(go), dung = demDung(T, U), n = Math.min(U.length, T.length);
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
    useChan(chay && !xong ? "Bạn đang chép dở bài này. Nếu thoát ra, lượt này sẽ không được lưu." : null);
    (0, import_react5.useEffect)(
      () => () => {
        dungGio();
        A.tts.stop();
      },
      []
    );
    const nhap = (v) => {
      if (xong) return;
      setGo(v);
      if (v) batGio();
      const V = chuan(v);
      if (V.length < T.length) return;
      dungGio();
      const s = Math.max(1, Math.round((Date.now() - t0.current) / 1e3)), acc = Math.round(demDung(T, V) / T.length * 100), k = cach + ":" + x.id, B = tot(), cu = B[k], H = lichSu();
      A.tieng(acc >= 80 ? "ok" : "some");
      if (!cu || acc > cu.acc || acc === cu.acc && s < cu.secs) B[k] = { acc, secs: s };
      H[k] = (H[k] || []).concat({ acc, secs: s, hints: soGoiY, at: Date.now() }).slice(-30);
      tinhNgayHoc();
      setGiay(s);
      setXong({ acc, giay: s });
    };
    const moGoiY = () => {
      var _a;
      let k = 0;
      while (k < U.length && U[k] === T[k]) k++;
      let e = k;
      while (e < T.length && T[e] === " ") e++;
      while (e < T.length && !/\s/.test(T[e])) e++;
      const tu = T.slice(k, e).trim(), lech = k < U.length;
      setSoGoiY(soGoiY + 1);
      setMo(Math.max(mo, e));
      setGoiY({ lech: lech ? k + 1 : 0, chu: tu || (lech ? T.slice(k, k + 12) : "") });
      (_a = o.current) == null ? void 0 : _a.focus();
    };
    const dapAn = () => {
      if (goiY === "dapan") {
        setGoiY(null);
        return;
      }
      setSoGoiY(soGoiY + 1);
      setMo(T.length);
      setGoiY("dapan");
    };
    const lamLai = () => {
      A.tts.stop();
      dungGio();
      t0.current = 0;
      setChay(false);
      setGo("");
      setGiay(0);
      setMo(0);
      setSoGoiY(0);
      setGoiY(null);
      setXong(null);
    };
    const ve = () => {
      sessionStorage.setItem(NHO_MUC, x.lv);
      di(A.url.write(cach));
    };
    const baiSau = () => {
      const L = cungMuc(x.lv), y = L[(L.findIndex((z) => z.id === x.id) + 1) % L.length];
      if (biKhoa(cach, y)) A.showModule(maMod(cach));
      else di(A.url.write(cach, y.id));
    };
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "card pad cp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn btn-sm b-o", "data-backlist": "", onClick: ve, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "back" }),
          " Danh sách"
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cp-time", "aria-live": "off", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "clock", s: 18 }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { id: "cp-time", children: mmss(giay) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Html, { h: A.buddyChips() }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", style: { alignItems: "flex-end" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "eyebrow", children: `${x.sub} · ${nghe ? "Nghe chép chính tả" : "Chép theo mẫu"}` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { style: { fontSize: 20 }, children: x.title })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "row", style: { gap: 8 }, children: [
          nghe ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "button",
              {
                className: "btn b-o btn-sm",
                "data-listen": "",
                onClick: () => {
                  batGio();
                  A.tts.play(T.replace(/\n+/g, " "), null);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "ear", s: 16 }),
                  " Nghe" + (A.tts.ok ? "" : " (trình duyệt chưa hỗ trợ)")
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TocDoDoc, { cls: "sm" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-o btn-sm", "data-hint": "", onClick: moGoiY, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bulb", s: 16 }),
            " Gợi ý"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-o btn-sm", "data-showans": "", onClick: dapAn, children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "check", s: 16 }),
            " Xem đáp án"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { id: "cp-hint", className: "cp-hint", hidden: !goiY, children: goiY === "dapan" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Đáp án:" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "cp-ans", children: x.text })
      ] }) : goiY ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bulb", s: 16 }),
        goiY.lech ? ` Bạn gõ lệch từ ký tự thứ ${goiY.lech}. Chữ đúng tiếp theo là: ` : " Từ tiếp theo: ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: goiY.chu })
      ] }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(DoanMau, { T, U, nghe, mo }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cp-bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "bar", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { id: "cp-prog", style: { width: Math.round(n / T.length * 100) + "%" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { id: "cp-stat", className: "muted", children: `${n}/${T.length} ký tự` + (U || chay ? ` · ${n - dung} chỗ sai` : "") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "textarea",
        {
          id: "cp-in",
          ref: o,
          className: "cp-in",
          rows: x.lv === "short" ? 2 : x.lv === "para" ? 5 : 9,
          placeholder: "Gõ lại đoạn mẫu ở đây...",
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { id: "cp-out", children: xong ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(KetQua, { x, cach, acc: xong.acc, giay: xong.giay, goiY: soGoiY, lamLai, baiSau }) : null })
    ] });
  }
  function KetQua({
    x,
    cach,
    acc,
    giay,
    goiY,
    lamLai,
    baiSau
  }) {
    const dinh = acc >= 95 && goiY === 0, kha = acc >= 80, loi = dinh ? giay < A.words(x.text) * 2 ? "Vừa nhanh vừa chuẩn, quá đỉnh luôn!" : "Chép chuẩn từng chữ, giỏi lắm!" : acc >= 95 ? "Chuẩn rồi! Lần sau thử không dùng gợi ý nhé." : kha ? "Khá lắm rồi! Soát lại mấy chỗ tô vàng là chuẩn." : "Không sao đâu, chậm mà chắc. Thử lại lần nữa nhé, mình tin bạn làm được!";
    const L = lichSu()[cach + ":" + x.id] || [], g = L.map((h) => h.secs), nhanh = Math.min(...g), cham = Math.max(...g);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cp-res " + (dinh ? "ok" : kha ? "mid" : "no"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Be, { mood: dinh ? "win" : kha ? "ok" : "sad", s: 72 }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("strong", { children: loi }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "bd-tease", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(LoiBe, { kieu: dinh ? "write" : kha ? "ok" : "tease", hat: giay }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "chips", style: { justifyContent: "flex-start", marginTop: 8 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: `Độ chính xác ${acc}%` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: `Thời gian ${mmss(giay)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: `${tocDo(x.text, giay)} từ/phút` }),
          goiY ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: `Dùng ${goiY} gợi ý` }) : null
        ] })
      ] }),
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cp-cheer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SoVoiTruoc, { L }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cp-recs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { ten: "Nhanh nhất", so: mmss(nhanh), duoi: `${tocDo(x.text, nhanh)} từ/phút` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { ten: "Chậm nhất", so: mmss(cham), duoi: `${tocDo(x.text, cham)} từ/phút` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { ten: "Chính xác nhất", so: Math.max(...L.map((h) => h.acc)) + "%", duoi: " " }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { ten: "Số lần chép", so: L.length, duoi: "lần" })
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "cp-acts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "btn b-o", "data-again": "", onClick: lamLai, children: "Làm lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "btn b-r", "data-nextt": "", onClick: baiSau, children: [
          "Bài tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "next", s: 16 })
        ] })
      ] })
    ] });
  }
  function SoVoiTruoc({ L }) {
    const nay = L[L.length - 1], cu = L.slice(0, -1);
    if (!cu.length)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "flame", s: 16 }),
        ` Đây là lần đầu bạn chép bài này. Bạn thử làm lại để phá kỷ lục ${mmss(nay.secs)} của chính mình nhé!`
      ] });
    const truoc = cu[cu.length - 1], hon = truoc.secs - nay.secs, kyLuc = Math.min(...cu.map((h) => h.secs)), them = nay.acc > Math.max(...cu.map((h) => h.acc)) ? ` Độ chính xác cao nhất từ trước đến giờ (${nay.acc}%)!` : "";
    if (nay.secs < kyLuc)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "flame", s: 16 }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Kỷ lục mới!" }),
        ` Nhanh hơn kỷ lục cũ ${kyLuc - nay.secs} giây.${them}`
      ] });
    if (hon > 0)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bolt", s: 16 }),
        " Nhanh hơn lần trước ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: `${hon} giây` }),
        `. Bạn tiến bộ rõ rồi!${them}`
      ] });
    if (hon === 0)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bolt", s: 16 }),
        ` Bằng đúng lần trước. Giữ phong độ tốt lắm!${them}`
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { ve: "bulb", s: 16 }),
      ` Chậm hơn lần trước ${-hon} giây, nhưng ${nay.acc >= truoc.acc ? "chính xác không kém" : "không sao"}. Chậm mà chắc vẫn hơn!${them}`
    ] });
  }
  dangKy("write", (c, id) => {
    const cach = c === "dict" ? "dict" : "copy";
    let x = id ? A.copyTexts().find((y) => y.id === id) : void 0;
    if (x && biKhoa(cach, x)) {
      A.lockedLink(maMod(cach));
      x = void 0;
    }
    return {
      title: cach === "dict" ? "Nghe chép chính tả" : "Luyện gõ nhanh",
      crumb: ["#/module", "Module khác"],
      edit: () => "#/bai-chep",
      than: x ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ChepBai, { x, cach }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(DanhSach3, { cach })
    };
  });

  // man/module/NhinTranh.tsx
  var import_react6 = __toESM(require_react());
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  var GOC = "#/module/nhin-tranh";
  var chuan2 = (x) => x.trim().toLowerCase().replace(/\s+/g, " ");
  var diem = () => {
    const s = A.store.get();
    return s.picBest = s.picBest || {};
  };
  function DanhSach4() {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        DauTrang,
        {
          tren: "Module · Nhìn tranh gõ từ vựng",
          ten: "Nhìn hình, gõ đúng từ tiếng Anh",
          phu: "Mỗi bài có 8 từ cùng chủ đề, bạn gõ xong thì bấm Enter. Nếu chưa nhớ ra, bạn bấm Gợi ý để mở từng chữ cái."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        KhungModule,
        {
          id: "pic",
          thu: `${A.MODULES.pic.trial} bài đầu`,
          moi: `miễn phí. Mở khóa cả ${A.PIC_SETS.length} bài với giá ${A.money(A.MODULES.pic.price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "grid g-other", children: A.PIC_SETS.map((s, i) => {
        const khoa = A.modLocked("pic", i), b = diem()[s.id];
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
          "button",
          {
            className: "card pic-set" + (khoa ? " locked" : ""),
            ...khoa ? { "data-buymod": "pic" } : { "data-set": s.id, onClick: () => di(`${GOC}/${s.id}`) },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "pic-row", children: s.words.slice(0, 4).map((w) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: w[0] }, w[1])) }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: `Bài ${i + 1} · ${s.name}` }),
                khoa ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(NhanKhoa, {}) : b != null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "check", s: 12 }),
                  ` ${b}/8`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag t-gray", children: "8 từ" })
              ] })
            ]
          },
          s.id
        );
      }) })
    ] });
  }
  function LamBai({ so: so2 }) {
    const bai = A.PIC_SETS[so2], [cau, setCau] = (0, import_react6.useState)(0), [go, setGo] = (0, import_react6.useState)(""), [mo, setMo] = (0, import_react6.useState)(0), [kq, setKq] = (0, import_react6.useState)([]), [ra, setRa] = (0, import_react6.useState)(null);
    const o = (0, import_react6.useRef)(null), tiep = (0, import_react6.useRef)(null), het = cau >= bai.words.length, dap = het ? "" : bai.words[cau][1];
    useChan(!het && (cau > 0 || go) ? "Bạn đang làm dở bộ từ này. Nếu thoát ra, kết quả lượt này sẽ không được lưu." : null);
    (0, import_react6.useEffect)(() => {
      var _a;
      (_a = (ra ? tiep : o).current) == null ? void 0 : _a.focus();
    }, [cau, ra, mo]);
    (0, import_react6.useEffect)(() => () => A.tts.stop(), []);
    const kiemTra = () => {
      const dung = chuan2(go) === dap;
      setKq((k) => [...k, dung && mo === 0]);
      setRa(dung ? "ok" : "no");
      A.tieng(dung ? "ok" : "no");
      tinhNgayHoc();
      A.tts.play(dap, null);
    };
    const goiY = () => {
      const n = Math.min(mo + 1, dap.length);
      setMo(n);
      setGo(dap.slice(0, n));
    };
    const sangCau = () => {
      setCau(cau + 1);
      setGo("");
      setMo(0);
      setRa(null);
      if (cau + 1 >= bai.words.length) {
        const D = diem();
        D[bai.id] = Math.max(D[bai.id] || 0, kq.filter(Boolean).length);
        A.store.save();
      }
    };
    const lamLai = () => {
      setCau(0);
      setGo("");
      setMo(0);
      setRa(null);
      setKq([]);
    };
    const baiSau = () => {
      if (A.modLocked("pic", so2 + 1)) A.showModule("pic");
      else di(`${GOC}/${A.PIC_SETS[so2 + 1].id}`);
    };
    if (het) {
      const n = kq.filter(Boolean).length;
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        CuoiBai,
        {
          dung: n,
          ten: `Đúng ${n}/8 từ`,
          moc: n >= 7 ? ["win", "win"] : n >= 5 ? ["ok", "ok"] : ["sad", "meh"],
          giua: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "pic-sum", children: bai.words.map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: kq[i] ? "ok" : "no", children: [
            w[0] + " ",
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: w[1] })
          ] }, w[1])) }),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "btn b-o", "data-act": "back", onClick: () => di(GOC), children: "Danh sách bài" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "btn b-o", "data-act": "again", onClick: lamLai, children: "Làm lại" }),
            so2 + 1 < A.PIC_SETS.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn b-r", "data-act": "nextset", onClick: baiSau, children: [
              "Bài tiếp ",
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "next", s: 16 })
            ] }) : null
          ]
        }
      ) });
    }
    const [hinh, , nghia] = bai.words[cau];
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "card pad pic-q", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: () => di(GOC), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "muted", children: `Bài ${so2 + 1} · ${bai.name} · ${cau + 1}/8` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "bar", style: { height: 10 }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", { style: { width: Math.round(cau / 8 * 100) + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "pic-art", role: "img", "aria-label": "Hình minh họa: " + nghia, children: hinh }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "muted pic-vi", children: [
        "Nghĩa: ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: nghia }),
        ` · ${dap.replace(/ /g, "").length} chữ cái`
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "pic-boxes", "aria-hidden": "true", children: dap.split("").map((c, i) => c === " " ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", { className: "sp" }, i) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", { children: i < mo || ra ? c : "" }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "input",
        {
          id: "pic-in",
          ref: o,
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
      ra ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(KetQuaCau, { dung: ra === "ok", hat: cau, children: [
        ra === "ok" ? "Chính xác: " : "Đáp án: ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: dap })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "chips", children: ra ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { ref: tiep, className: "btn b-r", "data-act": "next", onClick: sangCau, children: [
        "Tiếp tục ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "next", s: 16 })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn b-o", "data-act": "hint", onClick: goiY, children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "bulb", s: 16 }),
          " Gợi ý"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("button", { className: "btn b-o", "data-act": "say", onClick: () => A.tts.play(dap, null), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { ve: "ear", s: 16 }),
          " Nghe"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(TocDoDoc, {}),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "btn b-r", "data-act": "check", onClick: kiemTra, children: "Kiểm tra" })
      ] }) })
    ] }) });
  }
  dangKy("pic", (id) => {
    let so2 = id ? A.PIC_SETS.findIndex((s) => s.id === id) : -1;
    if (so2 >= 0 && A.modLocked("pic", so2)) {
      A.lockedLink("pic");
      so2 = -1;
    }
    return {
      title: "Nhìn tranh gõ từ vựng",
      crumb: ["#/module", "Module khác"],
      edit: () => "#/nhin-tranh",
      than: so2 < 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(DanhSach4, {}) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(LamBai, { so: so2 })
    };
  });

  // man/module/Shadowing.tsx
  var import_react7 = __toESM(require_react());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var GOC2 = "#/module/shadowing";
  var diem2 = () => {
    const s = A.store.get();
    return s.shadowBest = s.shadowBest || {};
  };
  var doc2 = (t, xong) => {
    const ok = A.tts.play(t, xong);
    if (!ok) A.toast("Trình duyệt này chưa hỗ trợ đọc to.");
    return ok;
  };
  function DanhSach5() {
    useDuLieu();
    const [loc, setLoc] = (0, import_react7.useState)("all");
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        DauTrang,
        {
          tren: "Module · Shadowing",
          ten: "Nghe, nói theo, nghe lại",
          phu: "Mỗi bài có 5 câu mẫu cho phần Nói. Bạn ghi âm nói theo rồi nghe lại để so sánh. Bản ghi âm chỉ ở trên máy của bạn."
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        KhungModule,
        {
          id: "shadow",
          thu: `${A.MODULES.shadow.trial} bài đầu`,
          moi: `miễn phí. Mở khóa cả ${A.SHADOW.length} bài với giá ${A.money(A.MODULES.shadow.price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LocDoKho, { ds: A.SHADOW, muc: (x) => x.lv, dang: loc, doi: setLoc }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "grid g-other", children: A.SHADOW.map((x, i) => {
        if (!A.diffOk(loc, x.lv)) return null;
        const khoa = A.modLocked("shadow", i), b = diem2()[x.id];
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "button",
          {
            className: "card sh-set" + (khoa ? " locked" : ""),
            ...khoa ? { "data-buymod": "shadow" } : { "data-go": `${GOC2}/${x.id}`, onClick: () => di(`${GOC2}/${x.id}`) },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-gray", children: A.diff(x.lv).name }),
                khoa ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(NhanKhoa, {}) : b != null ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "check", s: 12 }),
                  ` ${b}/5 giống mẫu`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-gray", children: "5 câu" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: `Bài ${i + 1} · ${x.name}` }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { className: "muted", children: `“${x.s[0]}”` })
            ]
          },
          x.id
        );
      }) })
    ] });
  }
  function LamBai2({ so: so2 }) {
    const bai = A.SHADOW[so2], [cau, setCau] = (0, import_react7.useState)(0), [an, setAn] = (0, import_react7.useState)(false), [tt, setTt] = (0, import_react7.useState)("nghi"), [ban, setBan] = (0, import_react7.useState)(null), [cham, setCham] = (0, import_react7.useState)([]);
    const may = (0, import_react7.useRef)(null), tieng = (0, import_react7.useRef)(null), banRef = (0, import_react7.useRef)(null), con = (0, import_react7.useRef)(true), dangXin = (0, import_react7.useRef)(false), cauNay = (0, import_react7.useRef)(0);
    cauNay.current = cau;
    useChan(tt === "ghi" ? "Bạn đang ghi âm. Nếu thoát ra, bản ghi này sẽ bị xóa." : null);
    const xoaBan = () => {
      if (banRef.current) URL.revokeObjectURL(banRef.current);
      banRef.current = null;
    };
    const dung = () => {
      var _a, _b;
      A.tts.stop();
      setTt((t) => t === "mau" ? "nghi" : t);
      (_a = tieng.current) == null ? void 0 : _a.pause();
      tieng.current = null;
      if (((_b = may.current) == null ? void 0 : _b.state) === "recording") may.current.stop();
    };
    (0, import_react7.useEffect)(() => {
      con.current = true;
      return () => {
        con.current = false;
        dung();
        xoaBan();
      };
    }, []);
    const ghi = async () => {
      var _a;
      if (tt === "ghi") {
        (_a = may.current) == null ? void 0 : _a.stop();
        return;
      }
      if (dangXin.current) return;
      dung();
      if (!navigator.mediaDevices || !window.MediaRecorder) {
        A.toast("Trình duyệt chưa cho ghi âm. Bạn vẫn có thể nói theo mẫu.");
        return;
      }
      dangXin.current = true;
      try {
        const luong = await navigator.mediaDevices.getUserMedia({ audio: true }), tat = () => luong.getTracks().forEach((t) => t.stop());
        if (!con.current || cauNay.current !== cau) {
          tat();
          return;
        }
        const manh = [], m = new MediaRecorder(luong);
        may.current = m;
        m.ondataavailable = (e) => manh.push(e.data);
        m.onstop = () => {
          tat();
          if (!con.current || may.current !== m) return;
          xoaBan();
          banRef.current = URL.createObjectURL(new Blob(manh, { type: m.mimeType || "audio/webm" }));
          setBan(banRef.current);
          setTt("nghi");
        };
        m.start();
        setTt("ghi");
      } catch {
        A.toast("Chưa có quyền dùng micro. Bạn cho phép micro trong trình duyệt nhé.");
      } finally {
        dangXin.current = false;
      }
    };
    const nghe = () => {
      dung();
      setTt("mau");
      if (!doc2(bai.s[cau], () => {
        if (con.current) setTt("nghi");
      }))
        setTt("nghi");
    };
    const soSanh = () => {
      dung();
      doc2(bai.s[cau], () => {
        if (!con.current || !banRef.current) return;
        tieng.current = new Audio(banRef.current);
        tieng.current.play().catch(() => {
        });
      });
    };
    const sangCau = () => {
      dung();
      may.current = null;
      if (cham[cau] != null) tinhNgayHoc();
      xoaBan();
      setBan(null);
      setCau(cau + 1);
      setTt("nghi");
      if (cau + 1 >= bai.s.length) {
        const D = diem2();
        D[bai.id] = Math.max(D[bai.id] || 0, cham.filter((r) => r === 2).length);
        A.store.save();
      }
    };
    const ve = () => di(GOC2);
    const baiSau = () => {
      if (A.modLocked("shadow", so2 + 1)) A.showModule("shadow");
      else di(`${GOC2}/${A.SHADOW[so2 + 1].id}`);
    };
    if (cau >= bai.s.length) {
      const n = cham.filter((r) => r === 2).length;
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(CuoiBai, { dung: n, ten: `${n}/5 câu giống mẫu`, moc: n >= 4 ? ["win", "win"] : n >= 2 ? ["ok", "ok"] : ["meh", "meh"], children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "btn b-o", "data-act": "back", onClick: ve, children: "Danh sách bài" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            className: "btn b-o",
            "data-act": "again",
            onClick: () => {
              setCau(0);
              setCham([]);
            },
            children: "Luyện lại"
          }
        ),
        so2 + 1 < A.SHADOW.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn b-r", "data-act": "nextset", onClick: baiSau, children: [
          "Bài tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next", s: 16 })
        ] }) : null
      ] }) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "card pad shd", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: ve, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "muted", children: `Bài ${so2 + 1} · ${bai.name} · ${cau + 1}/5` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "bar", style: { height: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("i", { style: { width: cau * 20 + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "shd-line" + (an ? " blur" : ""), "aria-live": "polite", children: [
        an ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: "Câu đang ẩn" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { "aria-hidden": an || void 0, children: bai.s[cau] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "shd-opts", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "sh-tog", "data-act": "hide", "aria-pressed": an, onClick: () => setAn(!an), children: an ? "Hiện câu" : "Ẩn câu (nghe không nhìn)" }),
        A.tts.ok ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "tts-spd-l", children: [
          "Tốc độ đọc ",
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TocDoDoc, {})
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "shd-steps", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "shd-step", "data-act": "listen", onClick: nghe, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "1" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: tt === "mau" ? "Đang phát…" : "Nghe mẫu" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Nghe kỹ nhịp và trọng âm" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "shd-step" + (tt === "ghi" ? " rec" : ""), "data-act": "rec", onClick: ghi, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: tt === "ghi" ? "■ Dừng ghi âm" : ban ? "Ghi âm lại" : "Ghi âm nói theo" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: tt === "ghi" ? "Đang ghi, nói xong bấm dừng" : "Bấm và nói theo câu mẫu" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "shd-step", "data-act": "compare", disabled: !ban, onClick: soSanh, children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "3" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "So sánh" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("small", { children: "Phát mẫu rồi phát giọng bạn" })
        ] })
      ] }),
      ban ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "shd-rate", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "Bạn thấy giống mẫu chưa?" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "chips", children: ["Chưa giống", "Gần giống", "Giống rồi"].map((x, k) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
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
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "muted", style: { fontSize: 13.5 }, children: "Mẹo: nói cùng lúc hoặc ngay sau mẫu, bắt chước cả chỗ ngắt và lên xuống giọng." }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("button", { className: "btn b-r", "data-act": "next", onClick: sangCau, children: [
        (cau < 4 ? "Câu tiếp" : "Xong bài") + " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon, { ve: "next", s: 16 })
      ] }) })
    ] }) });
  }
  dangKy("shadow", (id) => {
    let so2 = id ? A.SHADOW.findIndex((x) => x.id === id) : -1;
    if (id && so2 < 0) return null;
    if (id && A.modLocked("shadow", so2)) {
      A.lockedLink("shadow");
      so2 = -1;
    }
    return { title: "Shadowing", crumb: ["#/module", "Module khác"], edit: () => "#/shadowing", than: so2 < 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(DanhSach5, {}) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LamBai2, { so: so2 }) };
  });

  // man/module/CauMau.tsx
  var import_react8 = __toESM(require_react());
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  var GOC3 = "#/module/cau-mau";
  var SO_CAU = 4;
  var diem3 = () => {
    const s = A.store.get();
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
  var deMoi = (p) => xao(p).slice(0, SO_CAU).map(([mau, nghia]) => {
    const cum = chia(mau);
    return { mau, nghia, cum, kho: xao(cum.map((_, i) => i)) };
  });
  function DanhSach6() {
    useDuLieu();
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        DauTrang,
        {
          tren: "Module · Câu mẫu Writing",
          ten: "Câu mẫu nên biết cho thư và bài luận",
          phu: `${A.PHRASES.length} nhóm, mỗi nhóm có 6 câu mẫu kèm nghĩa và cách dùng. Học xong, bạn làm bài ghép câu để nhớ lâu hơn.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        KhungModule,
        {
          id: "phrase",
          thu: `${A.MODULES.phrase.trial} nhóm đầu`,
          moi: `miễn phí. Mở khóa cả ${A.PHRASES.length} nhóm với giá ${A.money(A.MODULES.phrase.price)}.`
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "grid g-other", children: A.PHRASES.map((x, i) => {
        const khoa = A.modLocked("phrase", i), b = diem3()[x.id];
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          "button",
          {
            className: "card ph-set" + (khoa ? " locked" : ""),
            ...khoa ? { "data-buymod": "phrase" } : { "data-go": `${GOC3}/${x.id}`, onClick: () => di(`${GOC3}/${x.id}`) },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "row", children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag t-gray", children: x.use }),
                khoa ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(NhanKhoa, {}) : b != null ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "tag t-grn", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "check", s: 12 }),
                  ` Ghép đúng ${b}/4`
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag t-gray", children: "6 câu" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: `Nhóm ${i + 1} · ${x.name}` }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "muted", children: x.p[0][0] })
            ]
          },
          x.id
        );
      }) })
    ] });
  }
  function MotNhom({ so: so2 }) {
    const nhom = A.PHRASES[so2], [de, setDe] = (0, import_react8.useState)(null), [luot, setLuot] = (0, import_react8.useState)(0);
    (0, import_react8.useEffect)(() => () => A.tts.stop(), []);
    const lam = () => {
      setDe(deMoi(nhom.p));
      setLuot(luot + 1);
    };
    if (de)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(GhepCau, { de, so: so2, xem: () => setDe(null), lamLai: lam }, luot) });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "stack", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad stack", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "back", onClick: () => di(GOC3), children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "back" }),
          " Danh sách"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "muted", children: `Nhóm ${so2 + 1} · ${nhom.name} · ${nhom.use}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "ph-list", children: nhom.p.map(([mau, nghia, dung]) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: mau }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: nghia })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "ph-act", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag t-gray", children: dung }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "nt-ib", "data-say": mau, "aria-label": "Nghe câu", onClick: () => A.tts.play(mau), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "ear", s: 16 }) })
        ] })
      ] }, mau)) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn b-r", "data-act": "ex", onClick: lam, children: [
        "Làm bài ghép câu ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "next", s: 16 })
      ] }) })
    ] }) });
  }
  function GhepCau({ de, so: so2, xem, lamLai }) {
    const [i, setI] = (0, import_react8.useState)(0), [dung, setDung] = (0, import_react8.useState)(0), [ghep, setGhep] = (0, import_react8.useState)([]), [ra, setRa] = (0, import_react8.useState)(null), hen = (0, import_react8.useRef)(0);
    useChan(i < de.length && (i > 0 || ghep.length) ? "Bạn đang làm dở bài ghép câu. Nếu thoát ra, lượt này sẽ không được tính." : null);
    (0, import_react8.useEffect)(() => () => clearTimeout(hen.current), []);
    if (i >= de.length) {
      const sau = so2 + 1, baiSau = () => {
        if (A.modLocked("phrase", sau)) A.showModule("phrase");
        else di(`${GOC3}/${A.PHRASES[sau].id}`);
      };
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(CuoiBai, { dung, ten: `Ghép đúng ${dung}/4 câu`, moc: dung >= 3 ? ["win", "win"] : dung >= 2 ? ["ok", "ok"] : ["meh", "meh"], children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn b-o", "data-act": "learn", onClick: xem, children: "Xem lại câu mẫu" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn b-o", "data-act": "ex", onClick: lamLai, children: "Làm lại" }),
        sau < A.PHRASES.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn b-r", "data-act": "nextset", onClick: baiSau, children: [
          "Nhóm tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "next", s: 16 })
        ] }) : null
      ] });
    }
    const c = de[i], cauGhep = ghep.map((k) => c.cum[k]).join(" ");
    const kiemTra = () => {
      const ok = cauGhep === c.mau;
      setRa(ok ? "ok" : "no");
      if (ok) setDung(dung + 1);
      tinhNgayHoc();
      if (A.tieng(ok ? "ok" : "no")) hen.current = window.setTimeout(() => A.tts.play(c.mau), 500);
      else A.tts.play(c.mau);
    };
    const sangCau = () => {
      clearTimeout(hen.current);
      setI(i + 1);
      setGhep([]);
      setRa(null);
      if (i + 1 >= de.length) {
        const D = diem3(), id = A.PHRASES[so2].id;
        D[id] = Math.max(D[id] || 0, dung);
        A.store.save();
      }
    };
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "card pad stack ph-ex", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn btn-sm b-o", "data-act": "learn", onClick: xem, children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "back" }),
          " Câu mẫu"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "muted", children: `Ghép câu ${i + 1}/4` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "bar", style: { height: 8 }, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", { style: { width: i * 25 + "%" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "ph-vi", children: c.nghia }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ph-built" + (ra ? " " + ra : ""), "aria-live": "polite", children: ghep.length ? ghep.map((k, j) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "ph-chip on", "data-un": j, disabled: !!ra, onClick: () => setGhep(ghep.filter((x) => x !== k)), children: c.cum[k] }, k)) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "muted", children: "Bấm các cụm bên dưới theo đúng thứ tự" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "ph-pool", children: c.kho.filter((k) => !ghep.includes(k)).map((k) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "ph-chip", "data-pick": k, disabled: !!ra, onClick: () => setGhep((g) => g.includes(k) ? g : [...g, k]), children: c.cum[k] }, k)) }),
      ra ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(KetQuaCau, { dung: ra === "ok", hat: i, children: [
          ra === "ok" ? "Chính xác: " : "Câu đúng: ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: c.mau })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "chips", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "btn b-r", "data-act": "exnext", onClick: sangCau, children: [
          "Tiếp ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Icon, { ve: "next", s: 16 })
        ] }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "chips", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn b-o", "data-act": "clear", disabled: !ghep.length, onClick: () => setGhep([]), children: "Xóa" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "btn b-r", "data-act": "check", disabled: ghep.length !== c.cum.length, onClick: kiemTra, children: "Kiểm tra" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "vh", children: cauGhep })
    ] });
  }
  dangKy("phrases", (id) => {
    let so2 = id ? A.PHRASES.findIndex((x) => x.id === id) : -1;
    if (id && so2 < 0) return null;
    if (id && A.modLocked("phrase", so2)) {
      A.lockedLink("phrase");
      so2 = -1;
    }
    return so2 < 0 ? { title: "Câu mẫu Writing", crumb: ["#/module", "Module khác"], edit: () => "#/cau-mau", than: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(DanhSach6, {}) } : { title: "Câu mẫu · " + A.PHRASES[so2].name, crumb: [GOC3, "Câu mẫu Writing"], edit: () => "#/cau-mau", than: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(MotNhom, { so: so2 }) };
  });
})();
