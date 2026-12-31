/* FILE SINH RA (next/scripts/goi-man.mjs), không sửa tay. Trang quản trị, Cổng Mentor viết bằng React, mã nguồn: next/man/quan-tri · dấu 1819ea194bfb1c0f */
"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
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

  // man/quan-tri/o-nhap.tsx
  var import_react2 = __toESM(require_react());
  var import_html3 = __toESM(require_html());

  // man/quan-tri/chung.tsx
  var import_html = __toESM(require_html());

  // man/quan-tri/nen.tsx
  var import_react = __toESM(require_react());
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  var A = window.App;
  var Qt = new Proxy({}, { get: (_, k) => A.qtr[k], set: (_, k, v) => (A.qtr[k] = v, true) });
  var qua = (ten) => new Proxy({}, { get: (_, k) => A[ten][k], set: (_, k, v) => (A[ten][k] = v, true) });
  var chuoi = (s, ...v) => s.map((x, i) => x + (i < v.length && v[i] != null ? String(v[i]) : "")).join("");
  var css = (s) => Object.fromEntries(
    s.split(";").filter((x) => x.includes(":")).map((x) => {
      const i = x.indexOf(":"), k = x.slice(0, i).trim();
      return [k.startsWith("--") ? k : k.replace(/-(\w)/g, (_, c) => c.toUpperCase()), x.slice(i + 1).trim()];
    })
  );
  var noi = (L, ngan) => L.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [
    i ? (0, import_react.isValidElement)(ngan) ? (0, import_react.cloneElement)(ngan) : ngan : null,
    x
  ] }, i));
  var rong = (L) => L.length ? L : null;
  var dangGo = (e) => Qt.mqSoft && e === document.activeElement;
  function O({ value, checked, ...p }) {
    const o = (0, import_react.useRef)(null), v = value == null ? "" : String(value), chon = /^(checkbox|radio)$/.test(p.type || "");
    (0, import_react.useLayoutEffect)(() => {
      const e = o.current;
      if (dangGo(e)) return;
      if (chon) {
        if (e.checked !== !!checked) e.checked = !!checked;
      } else if (value !== void 0 && p.type !== "file" && e.value !== v) e.value = v;
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref: o, ...p, ...chon ? { defaultChecked: !!checked, value } : value === void 0 ? {} : { defaultValue: v } });
  }
  function OVan({ value, ...p }) {
    const o = (0, import_react.useRef)(null), v = value == null ? "" : String(value);
    (0, import_react.useLayoutEffect)(() => {
      if (!dangGo(o.current) && o.current.value !== v) o.current.value = v;
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { ref: o, ...p, defaultValue: v });
  }
  function Chon(p) {
    const o = (0, import_react.useRef)(null);
    (0, import_react.useLayoutEffect)(() => {
      const s = o.current;
      if (dangGo(s)) return;
      const i = [...s.options].findIndex((x) => x.dataset.chon != null);
      s.selectedIndex = i < 0 ? 0 : i;
    });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { ref: o, ...p });
  }
  var Muc = ({ selected, ...p }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { ...p, "data-chon": selected ? "" : void 0 });
  function Song({ ve: ve2, khi = "qtr:go" }) {
    const cu = (0, import_react.useRef)(null);
    const lai = (0, import_react.useReducer)((n) => n + 1, 0)[1];
    (0, import_react.useLayoutEffect)(() => {
      window.addEventListener(khi, lai);
      return () => window.removeEventListener(khi, lai);
    }, [lai, khi]);
    try {
      cu.current = ve2();
    } catch (e) {
      console.error(e);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: cu.current });
  }

  // man/quan-tri/chung.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  function crumbHtml(items) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { className: "qtr-crumb", "aria-label": "Đường dẫn", children: noi(
      items.map(
        (x, i) => i === items.length - 1 || !x[1] ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { "aria-current": i === items.length - 1 ? "page" : void 0, children: x[0] }, i) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: x[1], children: x[0] }, i)
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_html.Html, { h: Qt.IC.chev })
    ) });
  }
  function descHtml(t) {
    t = String(t || "");
    if (!t) return null;
    const m = t.length > 170 && t.slice(20).match(/\.\s/), cut = m ? 20 + m.index + 1 : 0;
    if (!cut || t.length - cut < 40) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "qtr-mute", children: t });
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "qtr-mute", children: t.slice(0, cut) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: "qtr-desc", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("summary", { children: [
          "Xem cách dùng ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_html.Html, { h: Qt.IC.chev })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "qtr-mute", children: t.slice(cut).trim() })
      ] })
    ] });
  }
  var lyDoLai = (sai) => sai ? "Máy chủ không nhận mật khẩu đang lưu trên máy này." : "Bạn đang vào bằng mật khẩu dùng chung nên máy chủ chưa mở phần có tên, số điện thoại, tiền của học viên.";
  function nutLai() {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "qtr-btn pri", "data-a": "admlai", children: "Đăng nhập lại" });
  }
  function hoiAi() {
    const w = Qt.techWho();
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      "Chưa có mật khẩu máy chủ thì hỏi ",
      w ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: w }) : "người quản lý trung tâm",
      "."
    ] });
  }
  function theLai(viec, sai, at) {
    if (!(A.afi && A.afi.api && A.afi.api()))
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "qtr-card max-w-[560px]", "data-tour-at": at, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { children: "Chưa nối máy chủ" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "qtr-mute mt-1.5", children: "Bạn điền địa chỉ máy chủ ở mục Hỏi Mentor › Phòng hỏi Mentor rồi mở lại trang này." })
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "qtr-card max-w-[560px]", "data-tour-at": at, "data-can-lai": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("h2", { children: [
        "Đăng nhập lại để xem ",
        viec
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { className: "qtr-mute mt-1.5 mb-3", children: [
        lyDoLai(sai),
        " Đăng nhập lại một lần bằng mật khẩu máy chủ, sau đó mọi mục mở thẳng. ",
        hoiAi()
      ] }),
      nutLai()
    ] });
  }
  function varChips(vars) {
    return vars.length ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "qtr-chips qtr-vars", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Chèn:" }),
      vars.map(([c, d], iK) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "qtr-chip sm qtr-var", "data-a": "insvar", "data-v": chuoi`{${c}}`, title: chuoi`Chèn {${c}}: ${d}`, children: d }, iK))
    ] }) : null;
  }
  function pwBox(input2, st) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "pw-box", style: st ? css(st) : void 0, children: [
      input2,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "pw-eye", "aria-label": "Hiện mật khẩu", title: "Hiện mật khẩu", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_html.Html, { h: Qt.IC.eye }) })
    ] });
  }
  function qtrBusy(t) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "co-busy flex items-center gap-2.5 qtr-busy text-mute text-14 font-semibold", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "co-spin", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t })
    ] });
  }

  // man/quan-tri/form.tsx
  var import_html2 = __toESM(require_html());
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var luoi = (key, path, L, style) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "qtr-grid", style: style ? css(style) : void 0, children: L.map(([k, x, l]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Boc, { children: field(key, path.concat(k), k, x, l) }, k)) });
  var Boc = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children });
  var AN = { MODULES: ["price", "trial", "tips"] };
  var con = (key, path, x) => Object.keys(x).filter((kk) => !(AN[key] || []).includes(kk)).map((kk) => [kk, x[kk], Qt.fieldLabel(key, path, kk)]);
  var donHet = (x) => Object.values(x).every(Qt.isScalar);
  var cungGoi = (e) => A.goalPack ? A.goalPack(Qt.W.GOAL, e).join(", ") : e;
  function form(key, path, v) {
    const tuple = Array.isArray(v), lab = tuple ? Qt.tupleLabels(key, path) : null, goc2 = !path.length, an = Qt.MOVED[key + (goc2 ? "" : "." + path.join("."))] || [];
    const muc = (tuple ? v.map((x, i) => [i, x, lab && lab[i] || "Mục " + (i + 1)]) : Object.keys(v).filter((k) => !(AN[key] || []).includes(k)).map((k) => [k, v[k], Qt.fieldLabel(key, path, k)])).filter((e) => !an.includes(e[0]));
    const optE = muc.find((e) => Array.isArray(e[1]) && e[1].every((x) => typeof x === "string") && (e[0] === "opts" || e[2] === "Phương án"));
    const ansE = optE && muc.find((e) => typeof e[1] === "number" && (e[0] === "a" || e[2] === "Đáp án đúng"));
    let don = [], khoi = [];
    const dau = [];
    muc.forEach((e) => {
      if (e === ansE) return;
      if (e === optE)
        if (ansE)
          dau.push(
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("section", { className: "qtr-card", children: answers(key, path.concat(e[0]), e[1], path.concat(ansE[0]), ansE[1]) }, "ans")
          );
        else khoi.unshift(e);
      else (Qt.isScalar(e[1]) ? don : khoi).push(e);
    });
    const nhom = [];
    if (goc2 && Qt.FGROUPS[key]) {
      const dung = /* @__PURE__ */ new Set();
      Qt.FGROUPS[key].forEach(([t, ks, note]) => {
        const L = ks.map((k) => don.find((e) => e[0] === k)).filter((e) => !!e);
        L.forEach((e) => dung.add(e[0]));
        const nho = ks.map((k) => khoi.find((e) => e[0] === k && e[1] && !Array.isArray(e[1]) && donHet(e[1]))).filter((e) => !!e);
        const gia = key === "GOAL" ? khoi.filter((e) => e[0] === "mTable" && ks.includes(e[0])) : [];
        khoi = khoi.filter((e) => !nho.includes(e) && !gia.includes(e));
        if (L.length)
          nhom.push(
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: t }),
              note ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-help", children: note }) : null,
              nho.map(([k, x, l]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Boc, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-help", style: css("margin:4px 0 8px"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: l }) }),
                luoi(key, path.concat(k), con(key, path.concat(k), x), "margin-bottom:18px")
              ] }, k)),
              luoi(key, path, L),
              gia.map(([k, x, l]) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Boc, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-help", style: css("margin:18px 0 8px"), children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: l }) }),
                bangGia(
                  key,
                  Object.keys(x).map((e) => [[k, e], cungGoi(e)]),
                  "tháng"
                )
              ] }, k))
            ] }, t)
          );
      });
      don = don.filter((e) => !dung.has(e[0]));
      if (FPREVIEW[key])
        nhom.push(
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: "Xem trước" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "qtr-fpv px-0 py-1", "data-fpv": key, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Song, { ve: FPREVIEW[key] }) })
          ] }, "xem")
        );
    }
    let tech = null, truoc = [];
    if (key === "MENTOR_ROOM" && goc2) {
      const TK = ["api", "zoomVer", "zoomW", "zoomTrim", "autoAV", "autoAdmit"], UP = ["slots", "days", "rooms"], tl = don.filter((e) => TK.includes(e[0]));
      don = don.filter((e) => !TK.includes(e[0]));
      if (tl.length)
        tech = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("details", { className: "qtr-card [&>summary]:cursor-pointer [&>summary]:[list-style:none] [&[open]>summary]:mb-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("summary", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { style: css("display:inline"), children: "Kỹ thuật: máy chủ và Zoom" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "qtr-mute", children: "(người cài đặt mới cần sửa)" })
          ] }),
          luoi(key, path, tl)
        ] });
      truoc = khoi.filter((e) => UP.includes(e[0])).sort((a, b) => UP.indexOf(a[0]) - UP.indexOf(b[0]));
      khoi = khoi.filter((e) => !UP.includes(e[0]));
    }
    const the = (e) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Boc, { children: theCon(key, path, e) }, e[0]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      nhom,
      truoc.map(the),
      don.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("section", { className: "qtr-card", "data-tour-at": key === "MENTOR_ROOM" && goc2 ? "mq-cfg" : void 0, children: luoi(key, path, don) }) : null,
      dau,
      khoi.map(the),
      tech
    ] });
  }
  function theCon(key, path, [k, x, l]) {
    const p2 = path.concat(k), goc2 = !path.length;
    if (key === "MENTOR_ROOM" && goc2 && k === "days" && Array.isArray(x)) {
      const on = x.map(Number);
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "qtr-card", "data-tour-at": "mq-days", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: "Ngày trực trong tuần" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex flex-wrap gap-2", role: "group", "aria-label": "Ngày trực trong tuần", children: [1, 2, 3, 4, 5, 6, 0].map((n) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("label", { className: "inline-flex items-center gap-1.5 px-3 py-1.75 border border-line rounded-full cursor-pointer font-semibold [&_input]:[accent-color:#16181D]", style: on.includes(n) ? A.mauNgay(n) : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(O, { type: "checkbox", "data-mqday": n, checked: on.includes(n) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: n ? "Thứ " + (n + 1) : "Chủ nhật" })
        ] }, n)) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-mute", children: "Bỏ tích hết = trực mọi ngày." })
      ] });
    }
    if ((key === "MENTOR_ROOM" || key === "AFI") && goc2 && k === "text" && x && typeof x === "object")
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("details", { className: "qtr-card [&>summary]:cursor-pointer [&>summary]:[list-style:none] [&[open]>summary]:mb-3", "data-tour-at": "mq-text", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { style: css("display:inline"), children: key === "AFI" ? "Chữ trên trang" : l }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "qtr-mute", children: chuoi`(${Object.keys(x).length} dòng chữ ${key === "AFI" ? "thành viên thấy; {clb}, {thang}, {han}... là chỗ app tự điền" : "trên trang Hỏi Mentor, hộp hỏi nhanh và thanh báo đến lượt; {n}, {time}, {room}... là chỗ app tự điền"})` })
        ] }),
        luoi(key, p2, con(key, p2, x))
      ] });
    if (Array.isArray(x) || Qt.isMap(key, p2) || donHet(x))
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: l }),
        Array.isArray(x) ? !x.length || x.every(Qt.isScalar) ? scalarList(key, p2, x, l) : table(key, p2, x) : Qt.isMap(key, p2) ? mapView(key, p2, x) : luoi(key, p2, con(key, p2, x))
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { className: "qtr-card qtr-link", href: Qt.enc(key, p2), children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { children: l }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "qtr-mute", children: Qt.summary(x) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_html2.Html, { h: Qt.IC.chev })
    ] });
  }

  // man/quan-tri/o-nhap.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  var icon = A.icon;
  function accPrev(c) {
    const S = A.accentSet(c);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center gap-2 mt-2 [&_small]:[flex-basis:100%] [&_small]:text-mute [&_small]:text-12", "data-accprev": "", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-white font-bold text-13 px-3.5 py-1.5 rounded-10", style: css(chuoi`background:${S.ac};box-shadow:0 3px 0 ${S.acD}`), children: "Học tiếp" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "font-bold text-13 px-3 py-1.25 rounded-full", style: css(chuoi`background:${S.acT};color:${S.acI}`), children: "Đang chọn" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`Tương phản ${S.ratio}:1 (đạt AA)${S.adjusted ? chuoi`. Màu gốc quá nhạt, app dùng ${S.ac}` : ""}` })
    ] });
  }
  function ebHint(key, k, n) {
    const base = k === "priceFull" ? (A.bundlePlans().find((p) => !p.mentorMonths) || {}).price : (A.coursePlans()[0] || {}).price;
    const bad = n != null && (n === 0 || base && n < base * 0.1), t = n == null ? "" : n === 0 ? "0đ = MIỄN PHÍ cho học viên mua trong giờ này" : A.money(n) + (bad ? ", thấp hơn 10% giá thường " + A.money(base) + ", kiểm tra lại" : base ? " (giá thường " + A.money(base) + ")" : "");
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: chuoi`qtr-hint${bad ? " qtr-bad" : ""}`, "data-money": "", children: t });
  }
  function input(key, path, v, k, label, ten) {
    const al = ten || String(label || k || "Giá trị"), d = { "data-p": Qt.fid(key, path), "aria-label": al };
    if (typeof v === "boolean")
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-sw", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "checkbox", ...d, checked: !!v }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: label || "" })
      ] });
    if (Qt.OPTNUM[key + "." + k] && (v === "" || v == null || typeof v === "number" || typeof v === "string")) {
      const n = A.ebNum(v);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: "qtr-in num", type: "text", inputMode: "numeric", ...d, value: n == null ? "" : n, placeholder: Qt.OPTNUM[key + "." + k] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: () => ebHint(key, k, A.ebNum(Qt.get(key, path))) })
      ] });
    }
    if (typeof v === "number") {
      const help = /price|PRICE|Giá/.test(String(k) + (label || "")) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", "data-money": "", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: () => A.money(+Qt.get(key, path) || 0) }) }) : k === "rate" || /OFF|DISCOUNT/.test(key) && !path.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", "data-pct": "", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: () => Math.round(Qt.get(key, path) * 100) + "%" }) }) : null;
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: "qtr-in num", type: "number", step: "any", ...d, value: v }),
        help
      ] });
    }
    const s = v == null ? "" : String(v);
    if (k === "accent" && A.accentSet && (!s || /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s)))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "qtr-color", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "color", ...{ ...d, "aria-label": chuoi`${al} (chọn màu)` }, "data-c": "", value: A.accentSet(s).ac }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: "qtr-in", ...d, value: s, spellCheck: false, placeholder: "Trống: dùng Màu chính" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: () => accPrev(Qt.get(key, path)) })
      ] });
    if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(s))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "qtr-color", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          O,
          {
            type: "color",
            ...{ ...d, "aria-label": chuoi`${al} (chọn màu)` },
            "data-c": "",
            value: s.length === 4 ? "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3] : s
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: "qtr-in", ...d, value: s, spellCheck: false })
      ] });
    if (k === "img" && key === "MENTOR_ROOM")
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cover flex flex-col gap-2 w-full qtr-cv-sq", "data-sq": "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-cv-prev h-24 max-w-90 rounded-12 overflow-hidden border border-line bg-soft2 grid place-items-center text-mute text-13 [&_img]:w-full [&_img]:h-full [&_img]:object-cover", children: s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: s, alt: "Ảnh phòng hiện tại" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Chưa có ảnh: hiện chữ viết tắt tên Mentor" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cv-ctl flex gap-2 flex-wrap items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: "qtr-in", ...d, value: s.startsWith("data:") ? "" : s, placeholder: "Dán link ảnh (https://…)", spellCheck: false }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-btn ghost sm", children: [
            "Tải ảnh lên",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "file", accept: "image/*", "data-cover": "", hidden: true })
          ] }),
          s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "cvclear", children: "Bỏ ảnh" }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", children: "Bạn nên dùng ảnh vuông, tốt nhất là ảnh chân dung đã tách nền. App tự thu ảnh còn 320×320." })
      ] });
    if (["callSound", "turnSound", "lastSound"].includes(k) && key === "MENTOR_ROOM")
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "div",
        {
          className: "qtr-cover flex flex-col gap-2 w-full qtr-snd",
          "data-src": s,
          "data-def": chuoi`assets/mentor/${{ callSound: "goi-thay", turnSound: "toi-luot", lastSound: "goi-cuoi" }[k]}.mp3`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cv-ctl flex gap-2 flex-wrap items-center", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                O,
                {
                  className: "qtr-in",
                  ...d,
                  value: s.startsWith("data:") ? "" : s,
                  placeholder: s.startsWith("data:") ? "Đang dùng file đã tải lên" : "Trống: dùng giọng mặc định",
                  spellCheck: false
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-btn ghost sm", children: [
                "Tải file lên",
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "file", accept: "audio/*", "data-snd": "", hidden: true })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "sndtry", children: "Nghe thử" }),
              s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "sndclear", children: "Dùng giọng mặc định" }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", children: chuoi`${{ callSound: "Trang Mentor: phát một lần khi có học viên chờ mà Mentor chưa vào phòng hoặc đang giải lao.", turnSound: "App học viên: phát một lần khi tới lượt học viên vào phòng.", lastSound: "App học viên: phát một lần ở lần gọi cuối, khi học viên chưa bấm Vào phòng ở lần trước. Hết lần này, lượt chuyển cho người kế tiếp." }[k]} Các lần nhắc sau chỉ có tiếng chuông. Bạn nên dùng câu ngắn khoảng 3 đến 5 giây, file mp3 dưới 300 KB.` })
          ]
        }
      );
    if (k === "cover")
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cover flex flex-col gap-2 w-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-cv-prev h-24 max-w-90 rounded-12 overflow-hidden border border-line bg-soft2 grid place-items-center text-mute text-13 [&_img]:w-full [&_img]:h-full [&_img]:object-cover", children: s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: s, alt: "Ảnh bìa hiện tại" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Đang dùng bìa mặc định theo màu khóa" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-cv-ctl flex gap-2 flex-wrap items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: "qtr-in", ...d, value: s.startsWith("data:") ? "" : s, placeholder: "Dán link ảnh (https://…)", spellCheck: false }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-btn ghost sm", children: [
            "Tải ảnh lên",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "file", accept: "image/*", "data-cover": "", hidden: true })
          ] }),
          s ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "cvclear", children: "Dùng bìa mặc định" }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", children: "Tỉ lệ khoảng 3:1, ví dụ 1200×400. Ảnh tải lên được thu nhỏ còn 900×300." })
      ] });
    {
      const [EL, EN] = Qt.enumOf(key, k);
      if (EL && (EL.includes(s) || Qt.TOURISH(key) && EN))
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(Chon, { className: "qtr-in", ...d, children: [
          EL.includes(s) ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Muc, { value: "", selected: true, children: "Chọn…" }),
          EL.map((o, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Muc, { value: o, selected: !!(o === s), children: k === "skill" ? chuoi`${Qt.SKILL[o] + " (" + o})` : EN && EN[o] ? EN[o] : o }, iK))
        ] });
    }
    if (k === "kind" && Qt.KIND[s]) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "inline-flex h-10 items-center px-3 py-0 rounded-10 bg-soft2 font-semibold text-ink2", children: Qt.KIND[s] });
    if (/^\d{4}-\d{2}-\d{2}[ T]\d{1,2}:\d{2}$/.test(s) || !s && /giờ Việt Nam|năm-tháng-ngày giờ/.test(label || ""))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "datetime-local", className: "qtr-in qtr-dt", ...d, value: s.replace(" ", "T").replace(/T(\d):/, "T0$1:") });
    if (/^\d{4}-\d{2}-\d{2}$/.test(s) || !s && (/năm-tháng-ngày/.test(label || "") || Qt.DATEK.includes(key + "." + path.join("."))))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "date", className: "qtr-in qtr-dt", ...d, value: s });
    if (s.length > 70 || s.includes("\n") || Qt.LONG.includes(k))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(OVan, { className: "qtr-in qtr-ta", rows: Math.min(12, Math.max(2, Math.ceil(s.length / 90) + (s.split("\n").length - 1))), ...d, value: s });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: chuoi`qtr-in${k === "id" ? " mono" : ""}`, ...d, value: s, spellCheck: k === "id" ? false : void 0 });
  }
  function pvNote(t) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "qtr-help flex gap-2 items-start px-3 py-2.5 rounded-12 bg-[#FFF7E6] mx-0 my-2 [&_svg]:flex-none [&_svg]:mt-0.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: icon.bell(16) }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: t })
    ] });
  }
  function campPv(c, i) {
    const G = Qt.W.GOAL || {}, C0 = A.CAMPS, mx = A.goalMonthMax(G), out = [], hn = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), okD = Qt.laNgay(c.from) && Qt.laNgay(c.to) && c.from.trim() <= c.to.trim();
    if (!okD)
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote(
          "Ngày bắt đầu hoặc kết thúc chưa đúng nên chiến dịch này không chạy. Bạn viết theo dạng năm-tháng-ngày, ví dụ 2027-01-01, ngày kết thúc không sớm hơn ngày bắt đầu."
        ) }, out.length)
      );
    const mk = A.campMarks(c);
    if (!mk.length) out.push(/* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote("Chưa có mốc số tháng nào.") }, out.length));
    if (mk.some((m) => m > mx))
      out.push(/* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote(`Khách chỉ chọn được tới ${mx} tháng nên mốc dài hơn không dùng tới.`) }, out.length));
    if (+c.pct > 90) out.push(/* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote("App chỉ giảm tới 90%.") }, out.length));
    const EX = A.examList().filter(
      (e) => (G.mPrice || {})[e] && (!String(c.exams || "").trim() || String(c.exams).toUpperCase().split(/[\s,;]+/).includes(e.toUpperCase()))
    );
    let tb = "";
    if (!EX.length) out.push(/* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote("Không có kỳ thi nào khớp ô kỳ thi.") }, out.length));
    try {
      A.CAMPS = [Object.assign({}, c, { on: true, from: "2000-01-01", to: "2099-12-31" })];
      const R = Array.from({ length: mx }, (_, k) => k + 1), q = (n, e) => A.goalMonthPrice(G, n, e), kho2 = EX.map((e) => [e, mk.filter((m) => m <= mx && !q(m, e).camp)]).filter((x) => x[1].length && +c.pct > 0);
      if (!(+c.pct > 0)) out.push(/* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote("Ô giảm % còn trống nên chưa có ưu đãi.") }, out.length));
      kho2.forEach((x) => out.push(pvNote(`${x[0]}: mốc ${x[1].join(", ")} tháng tính ra không thấp hơn giá thường nên app giữ giá thường.`)));
      const nang = EX.filter((e) => mk.some((m) => m <= mx && q(m, e).camp && q(m, e).price < q(m, e).was * 0.5));
      if (nang.length)
        out.push(
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: pvNote(`${nang.join(", ")}: có mốc giảm quá 50% so với giá đang bán. Quy định khuyến mại giới hạn ở 50%, bạn kiểm lại trước khi bật.`) }, out.length)
        );
      if (EX.length)
        tb = /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-tbl-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: "Số tháng" }),
            EX.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: e }, iK))
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: R.map((n, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: chuoi`${n} tháng` }),
            EX.map((e, iK2) => {
              const p = q(n, e);
              return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: p.camp ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("s", { className: "qtr-mute", children: A.money(p.was) }),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: A.money(p.price) }),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "tag er-t-red", children: "Ưu đãi" })
              ] }) : A.money(p.price) }, iK2);
            })
          ] }, iK)) })
        ] }) });
    } finally {
      A.CAMPS = C0;
    }
    const st = !okD ? "" : c.on === false ? "Đang tắt" : hn < c.from.trim() ? "Sẽ tự chạy từ " + Qt.ngay(c.from) : hn > c.to.trim() ? "Đã hết hạn" : "Đang trong thời gian chạy";
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-camp [&_h4]:mx-0 [&_h4]:mt-0 [&_h4]:mb-1 [&_h4]:text-15", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("h4", { children: [
        c.name || "Chiến dịch " + (i + 1),
        st ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: chuoi`tag ${st[0] === "Đ" && /chạy/.test(st) ? "er-t-grn" : "t-gray"}`, children: st })
        ] }) : null
      ] }),
      okD ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: chuoi`Từ 0:00 ngày ${Qt.ngay(c.from)} tới hết ngày ${Qt.ngay(c.to)}, giờ Việt Nam.` }) : null,
      out,
      tb
    ] });
  }
  var FPREVIEW = {
    CAMPS: () => {
      const L = (Qt.W.CAMPS || []).filter(Boolean);
      return L.length ? L.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: campPv(x, iK) }, iK)) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Chưa có chiến dịch nào. Bấm Thêm chiến dịch để bắt đầu." });
    },
    MENTOR_UNITS: () => {
      const U0 = Qt.W.MENTOR_UNITS || {}, K = [
        ["day", "buổi"],
        ["week", "tuần"],
        ["month", "tháng"]
      ].filter((k) => U0[k[0]] && U0[k[0]].on !== false && +U0[k[0]].price > 0);
      return K.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-stats", children: K.map(([k, t], iK) => {
        const X = U0[k], mx = A.unitMax(X), N = [.../* @__PURE__ */ new Set([1, 2, 3, 5, mx])].filter((n) => n <= mx);
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`Theo ${t}${X.tam ? ", giá tạm" : ""}` }),
          noi(
            N.map((n, iK2) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { children: [
              chuoi`${n} ${t}: `,
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: A.money(A.unitPrice(X, n)) })
            ] }, iK2)),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("br", {})
          )
        ] }, iK);
      }) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Chưa bật cách mua nào nên học viên không thấy Mentor để mua." });
    },
    EARLY: () => {
      if (!A.earlyBanner || !A.earlyStart) return null;
      const E0 = A.EARLY, P0 = A.priceAt, t0 = A.earlyStart((Qt.W.EARLY || {}).start);
      try {
        A.EARLY = Object.assign({}, Qt.W.EARLY, { on: true });
        A.priceAt = isNaN(t0) ? Date.now() : t0 + 1e3;
        if (isNaN(t0)) A.EARLY.start = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 16).replace("T", " ");
        const h = A.earlyBanner(), W0 = Qt.W.EARLY || {}, pr = A.ebNum(W0.price), pf = A.ebNum(W0.priceFull), zero = [
          [pr, "Khóa lẻ"],
          [pf, "Trọn bộ"]
        ].filter((x) => x[0] === 0).map((x) => x[1]);
        const note = (t) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "exp-note bad", role: "alert", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: icon.bell(20) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: t })
        ] });
        const warn = zero.length ? note(`Đang để giá ${zero.join(" và ")} là 0đ nên học viên sẽ nhận khóa miễn phí trong khung giờ này. Nếu không muốn giảm, bạn bấm Giữ giá thường.`) : null;
        if (A.monthsOn()) {
          if (!(+W0.moPct > 0))
            return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
              W0.on ? note("Early bird đang bật nhưng ô Giảm % còn trống nên gói tháng chưa có ưu đãi và dải Early bird chưa hiện.") : null,
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Điền giờ bắt đầu, số giờ và ô Giảm % để xem trước." })
            ] });
          return h ? h.replace(/data-admat="[^"]*"/g, "") : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Điền giờ bắt đầu và số giờ để xem trước." });
        }
        if (pr == null && pf == null)
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
            W0.on ? note("Đang bật nhưng chưa điền giá nào: không có ưu đãi, dải Early bird không hiện.") : null,
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Điền giờ bắt đầu, số giờ và ít nhất một ô giá để xem trước." })
          ] });
        return h ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
          warn,
          h.replace(/data-admat="[^"]*"/g, "")
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Điền giờ bắt đầu và số giờ để xem trước." });
      } finally {
        A.EARLY = E0;
        A.priceAt = P0;
      }
    }
  };
  function codePick(key, path, v) {
    const f = Qt.CODES[key + "." + path.join(".")];
    if (!f) return null;
    const on = String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-chips qtr-vars", children: f().map(([c, n], iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "qtr-chip sm qtr-var", "data-a": "togcode", "data-c": c, "aria-pressed": on.includes(c), children: n }, iK)) });
  }
  function quick(key, path, v) {
    const Q = Qt.QUICK[key + "." + path.join(".")];
    return Q ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-chips qtr-vars", children: Q.map(([n, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "qtr-chip sm qtr-var", "data-a": "setnum", "data-n": n, "aria-pressed": String(v == null ? "" : v) === String(n), children: t }, iK)) }) : null;
  }
  function field(key, path, k, v, label) {
    const L = typeof v === "boolean" ? { name: label, hint: "", vars: [] } : Qt.splitLabel(label);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "div",
      {
        className: chuoi`qtr-f${typeof v === "boolean" ? " sw" : ""}${typeof v === "string" && (Qt.WIDE.includes(k) && v.length > 36 || L.vars.length || Qt.CODES[key + "." + path.join(".")]) ? " wide" : ""}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("label", { children: typeof v === "boolean" ? "" : L.name }),
          input(key, path, v, k, label),
          quick(key, path, v),
          codePick(key, path, v),
          L.hint ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", children: L.hint }) : null,
          varChips(L.vars),
          k === "id" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { className: "qtr-hint", children: "App dùng mã này để lưu tiến độ của học viên nên bạn không nên đổi." }) : null
        ]
      }
    );
  }
  function bangGia(key, cot, dv) {
    const n = Math.max(0, ...cot.map(([p]) => (Qt.get(key, p) || []).length));
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-scroll qtr-gia", tabIndex: 0, role: "region", "aria-label": "Bảng giá, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "qtr-tbl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: chuoi`Số ${dv}` }),
        cot.map(([p, t]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: t }, p.join(".")))
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: Array.from({ length: n }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: chuoi`${i + 1} ${dv}` }),
        cot.map(([p, t]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: i < (Qt.get(key, p) || []).length ? input(key, p.concat(i), +Qt.get(key, p)[i] || 0, "price", "", chuoi`${t}, ${i + 1} ${dv}`) : null }, p.join(".")))
      ] }, i)) })
    ] }) });
  }
  function scalarList(key, path, arr, label) {
    const ap = JSON.stringify(path), ty = typeof (arr[0] == null ? "" : arr[0]);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-list flex flex-col gap-2 items-stretch", "data-key": key, "data-path": ap, children: [
      arr.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-li flex items-start gap-2 [&[hidden]]:hidden max-640:flex-wrap [&>textarea]:flex-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-n", children: i + 1 }),
        input(key, path.concat(i), v, "", label),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-acts flex gap-0 flex-none pt-1", children: rowActs(i, arr.length) })
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "add", "data-t": ty, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.plus }),
        " Thêm dòng"
      ] })
    ] });
  }
  function rowActs(i, n) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "qtr-ib", "data-a": "up", "data-i": i, disabled: !i, "aria-label": "Lên", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.up }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "qtr-ib", "data-a": "down", "data-i": i, disabled: !(i < n - 1), "aria-label": "Xuống", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.down }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "qtr-ib", "data-a": "dup", "data-i": i, "aria-label": "Nhân bản", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.copy }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "qtr-ib danger", "data-a": "del", "data-i": i, "aria-label": "Xóa", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.trash }) })
    ] });
  }
  function answers(key, path, opts, aPath, a) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-f wide", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { children: [
        "Phương án ",
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: "· chọn ô tròn ở phương án đúng" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-list flex flex-col gap-2 items-stretch qtr-opts", "data-key": key, "data-path": JSON.stringify(path), children: [
        opts.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-li flex items-start gap-2 [&[hidden]]:hidden max-640:flex-wrap [&>textarea]:flex-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-rad flex items-center gap-1 pt-1.5 cursor-pointer flex-none [&_input]:w-4.5 [&_input]:h-4.5 [&_input]:[accent-color:var(--grn)]", title: "Đáp án đúng", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "radio", name: chuoi`r${JSON.stringify(aPath)}`, "data-ans": Qt.fid(key, aPath), value: i, checked: !!(a === i) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "ABCDEFGH"[i] })
          ] }),
          input(key, path.concat(i), o, "", ""),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-acts flex gap-0 flex-none pt-1", children: rowActs(i, opts.length) })
        ] }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "add", "data-t": "string", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.plus }),
          " Thêm phương án"
        ] })
      ] })
    ] });
  }
  function table(key, path, arr, opt = {}) {
    const lab = arr.length && Array.isArray(arr[0]) ? Qt.tupleLabels(key, path.concat(0)) : null;
    const inlineTuple = arr.length && Array.isArray(arr[0]) && arr.every((r) => Array.isArray(r) && r.every(Qt.isScalar)) && arr[0].length <= 4;
    const sec = !path.length ? Qt.SEC[key] : null;
    let cols = opt.cols || sec && sec.cols;
    const objs = arr.length && !Array.isArray(arr[0]) && typeof arr[0] === "object";
    if (!cols && objs)
      cols = Object.keys(arr[0]).filter((k) => Qt.isScalar(arr[0][k])).slice(0, 4);
    if (cols && objs && /^(id|key|code|k)$/.test(cols[0])) {
      const nm = cols.find((c) => /^(name|title|short)$/.test(c));
      if (nm)
        cols = [nm].concat(
          cols.filter((c) => c !== nm && c !== cols[0]),
          cols[0]
        );
    }
    const ap = JSON.stringify(path), fq = (Qt.filt[Qt.fid(key, path)] || "").toLowerCase();
    const rows = arr.map((r, i) => [r, i]).filter(([r]) => !fq || JSON.stringify(r).toLowerCase().includes(fq)), P = A.pager(Qt.fid(key, path), rows, { admin: true, key: fq });
    const discs = sec && sec.disc ? [...new Set(arr.map((r) => r[sec.disc]))] : objs && arr[0].kind ? [...new Set(arr.map((r) => r.kind))] : null;
    const head2 = inlineTuple ? (lab || arr[0].map((x, i) => "Cột " + (i + 1))).slice(0, arr[0].length) : objs ? cols.map((c) => Qt.fieldLabel(key, path.concat(0), c)) : [lab ? lab[0] : "Nội dung"];
    const addBtn = discs && discs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-add flex items-center gap-1.5 flex-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: "Thêm:" }),
      discs.map((d, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "add", "data-from": d == null ? "" : d, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.plus }),
        " ",
        (sec && sec.disc === "skill" ? Qt.SKILL[d] : Qt.KIND[d]) || d
      ] }, iK))
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "add", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.plus }),
      chuoi` Thêm ${opt.one || sec && sec.one || "mục"}`
    ] });
    const searchBox = arr.length > 8 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-tsearch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.search }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { "data-filt": Qt.fid(key, path), placeholder: chuoi`Lọc ${arr.length} mục…`, value: Qt.filt[Qt.fid(key, path)] || "" })
    ] }) : null;
    const cell = (r, c) => {
      const v = r[c];
      if (c === "skill") return Qt.SKILL[v] || v;
      if (c === "kind") return Qt.KIND[v] || v;
      if ((Qt.TOURISH(key) || key === "CHEP") && Qt.enumOf(key, c)[1]) return Qt.enumOf(key, c)[1][v] || v;
      if (typeof v === "boolean") return v ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.SVG('<path d="M5 12l5 5L20 7"/>', 16) }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: "–" });
      if (typeof v === "number" && /price/i.test(c))
        return A.money(v) + (key === "APP_PLANS" && r.priceBy ? Object.keys(r.priceBy).filter((e) => r.priceBy[e] !== "" && r.priceBy[e] != null).map((e) => " · " + e + " " + A.money(+r.priceBy[e])).join("") : "");
      if (c === "a" && typeof v === "number") return "ABCDEFGH"[v] || v;
      return v == null ? null : String(v).slice(0, 80);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-tbl-wrap", "data-key": key, "data-path": ap, "data-pgl": Qt.fid(key, path), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-tbar", "data-tour-at": path.length ? void 0 : "ed-add", children: [
        searchBox,
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-13 text-faint mr-auto", children: chuoi`${rows.length}${fq ? chuoi`/${arr.length}` : ""} mục` }),
        addBtn
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "qtr-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "n", children: "#" }),
          head2.map((h, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: h }, iK)),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "vh", children: "Thao tác" }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: rong(
          P.rows.map(([r, i], ri) => {
            const link = Qt.enc(key, path.concat(i));
            const cells = inlineTuple ? r.map((v, j) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: input(key, path.concat(i, j), v, "", head2[j]) }, j)) : objs ? cols.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: j === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: link, children: cell(r, c) || /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("i", { className: "qtr-mute", children: "(trống)" }) }) : typeof r[c] === "boolean" ? cell(r, c) : cell(r, c) }, j)) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: link, children: Qt.titleOf(r, i) }) });
            return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { "data-tour-at": !ri && !path.length ? "ed-row" : void 0, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "n", children: i + 1 }),
              cells,
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { className: "act", children: [
                inlineTuple ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-ib", href: link, "aria-label": "Sửa", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.edit }) }),
                rowActs(i, arr.length)
              ] })
            ] }, ri);
          })
        ) || /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { colSpan: head2.length + 2, className: "qtr-empty", children: fq ? "Không có mục nào khớp chữ lọc." : "Chưa có mục nào." }) }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: P.html })
    ] });
  }
  function mapView(key, path, obj) {
    const ks = Object.keys(obj).filter((k) => !(key === "EXAMS" && k === "dot")), vals = Object.values(obj), fixed = Qt.fixedKeys(key, path), ap = JSON.stringify(path);
    const scal = vals.every(Qt.isScalar), strList = vals.every((v) => Array.isArray(v) && v.every((x) => typeof x === "string"));
    const addK = fixed ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-addkey flex gap-2 px-4 py-3 [border-top:1px_solid_var(--line)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { className: "qtr-in", placeholder: "Khóa mới", "data-newkey": "", "aria-label": "Khóa mới" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "addkey", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.plus }),
        " Thêm"
      ] })
    ] });
    if (scal)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-tbl-wrap", "data-key": key, "data-path": ap, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: "Khóa" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: "Giá trị" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "act" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: ks.map((k, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: Qt.keyLabel(key, path, k) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: input(key, path.concat(k), obj[k], k, k) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "act", children: fixed ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "qtr-ib danger", "data-a": "delkey", "data-k": k, "aria-label": "Xóa", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.trash }) }) })
          ] }, iK)) })
        ] }) }),
        addK
      ] });
    if (strList && (Qt.match("BUDDIES.*.lines", Qt.pat(key, path)) || Qt.match("BUBBLES.*", Qt.pat(key, path))))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-groups flex flex-col", children: ks.map((k, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-grp", open: !!(ks.length < 4), children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: Qt.keyLabel(key, path, k) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-13 text-faint mr-auto", children: chuoi`${obj[k].length} câu` })
        ] }),
        scalarList(key, path.concat(k), obj[k], "")
      ] }, iK)) });
    const cols = vals[0] && typeof vals[0] === "object" && !Array.isArray(vals[0]) ? Object.keys(vals[0]).filter((c) => Qt.isScalar(vals[0][c])).slice(0, 3) : [];
    const sec = !path.length ? Qt.SEC[key] : null;
    const C = sec && sec.cols || cols;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-tbl-wrap", "data-key": key, "data-path": ap, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("table", { className: "qtr-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: "Mục" }),
          C.map((c, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: key === "EXAMS" && c === "on" ? "Hiện trên app, trang bán" : Qt.F[c] || c }, iK)),
          C.length ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { children: "Tóm tắt" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("th", { className: "act" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tbody", { children: ks.map((k, iK) => {
          const v = obj[k], link = Qt.enc(key, path.concat(k));
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: link, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: Qt.keyLabel(key, path, k) }) }) }),
            C.length ? C.map((c, iK2) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { children: typeof v[c] === "boolean" ? input(
              key,
              path.concat(k, c),
              v[c],
              c,
              "",
              Qt.keyLabel(key, path, k) + ": " + (key === "EXAMS" ? "đang hiện trên app và trang bán" : Qt.F[c] || c)
            ) : /^#[0-9a-f]{6}$/i.test(v[c]) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "inline-block w-10 h-5.5 rounded-[7px] bg-[color:var(--c)] align-middle", style: css(chuoi`--c:${v[c]}`), title: v[c] }) : c === "price" ? A.money(v[c]) : v[c] == null ? "" : String(v[c]).slice(0, 80) }, iK2)) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { className: "qtr-mute", children: Array.isArray(v) ? chuoi`${v.length} mục` : Qt.titleOf(v, 0) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("td", { className: "act", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-ib", href: link, "aria-label": "Sửa", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.edit }) }),
              fixed ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { className: "qtr-ib danger", "data-a": "delkey", "data-k": k, "aria-label": "Xóa", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.trash }) })
            ] })
          ] }, iK);
        }) })
      ] }) }),
      addK
    ] });
  }
  function node(key, path) {
    const v = Qt.get(key, path);
    if (v === void 0)
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { children: "Không tìm thấy mục này. Có thể nó vừa bị xóa." }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn ghost", href: Qt.enc(key, []), children: "Về danh sách" })
      ] });
    if (Qt.isScalar(v))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-grid one", children: field(
          key,
          path,
          path.length ? path[path.length - 1] : key,
          v,
          path.length ? Qt.fieldLabel(key, path.slice(0, -1), path[path.length - 1]) : Qt.KEY_NAME[key] || key
        ) }),
        Qt.KEY_HELP[key] ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-help", children: Qt.KEY_HELP[key] }) : null
      ] });
    if (Array.isArray(v) && !v.length && !path.length && Qt.SEC[key] && Qt.SEC[key].cols) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("section", { className: "qtr-card flush", children: table(key, path, v) });
    if (Array.isArray(v) && (!v.length || v.every(Qt.isScalar))) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("section", { className: "qtr-card", children: scalarList(key, path, v, "") });
    if (Array.isArray(v) && !(path.length && typeof path[path.length - 1] === "number" && Qt.tupleLabels(key, path)))
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("section", { className: "qtr-card flush", children: table(key, path, v) });
    if (Qt.isMap(key, path)) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("section", { className: "qtr-card flush", children: mapView(key, path, v) });
    return form(key, path, v);
  }
  function crumbs(key, path) {
    const sec = Qt.secOfKey(key), cx = Qt.ctxOf();
    let items, from = 0;
    if (cx) {
      items = [[Qt.SEC[cx.menu] ? Qt.SEC[cx.menu].g : cx.g, null]].concat(cx.chain);
      if (cx.tabs && cx.act >= 0) items.push([cx.tabs[cx.act][0], cx.tabs[cx.act][1]]);
      if (key === "COURSE_INFO" || key === "COURSES" || key === "MODULES") from = 1;
      if (sec && sec.keys && !(cx.tabs && cx.tabs[cx.act] && cx.tabs[cx.act][2] === key)) items.push([Qt.KEY_NAME[key] || key, Qt.enc(key, [])]);
    } else {
      items = [
        [sec ? sec.g : "", null],
        [sec && sec.keys ? sec.name : Qt.KEY_NAME[key] || key, sec && sec.keys ? Qt.secHref(sec.id) : Qt.enc(key, [])]
      ];
      if (sec && sec.keys) items.push([Qt.KEY_NAME[key] || key, Qt.enc(key, [])]);
    }
    path.forEach((s, i) => {
      if (i >= from) items.push([Qt.crumbLabel(key, path, i), Qt.enc(key, path.slice(0, i + 1))]);
    });
    return crumbHtml(items);
  }
  function editPage(key, path) {
    const sec = Qt.secOfKey(key), v = Qt.get(key, path), last = path[path.length - 1], par = path.length ? Qt.get(key, path.slice(0, -1)) : null;
    const isItem = typeof last === "number" && Array.isArray(par);
    const title = path.length ? Qt.crumbLabel(key, path, path.length - 1) : Qt.KEY_NAME[key] || key;
    const st = Qt.draftKeys().includes(key) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-tag amb", children: "Bản nháp" }) : key in Qt.PUB ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-tag grn", children: "Đã xuất bản" }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-tag", children: "Nội dung gốc" });
    const sib = isItem ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-2", children: [
      last > 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn ghost sm", href: Qt.enc(key, path.slice(0, -1).concat(last - 1)), children: "‹ Trước" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-mute", children: chuoi`${last + 1}/${par.length}` }),
      last < par.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn ghost sm", href: Qt.enc(key, path.slice(0, -1).concat(last + 1)), children: "Sau ›" }) : null
    ] }) : null;
    const acts = isItem ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-acts2", "data-key": key, "data-path": JSON.stringify(path.slice(0, -1)), children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "dup", "data-i": last, "data-go": "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.copy }),
        " Nhân bản"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm danger", "data-a": "del", "data-i": last, "data-go": "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.trash }),
        " Xóa"
      ] })
    ] }) : !path.length && !Qt.isScalar(v) && !A.nvQt.han() && (key in Qt.DRAFT || key in Qt.PUB || !Qt.same(Qt.W[key], Qt.DEF[key])) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "reset", "data-k": key, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.undo }),
      " Về nội dung gốc"
    ] }) }) : null;
    const PV = window.ITTS_PREVIEW_URL || "index.html";
    const tourPv = !path.length && key === "TOUR" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { className: "qtr-btn ghost sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.ext }),
        " Xem thử tour ở trang…"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: Object.entries(A.TOUR_PAGES || {}).map(([pg, P], iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn ghost sm", target: "_blank", rel: "noopener", href: PV + "?tour=" + pg + P.go(), children: P.name.replace(/ \(.*\)/, "") }, iK)) })
    ] }) : !path.length && key === "MENTOR_TOUR" && !(Qt.W.DISPLAY || {}).mentorTour ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "qtr-mute", children: [
      "Hướng dẫn trong Cổng Mentor đang tạm tắt, Mentor không thấy các bước này. Muốn mở lại, bạn vào ",
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: "#/co-hien-thi", children: "Cỡ hiển thị" }),
      " và bật mục hướng dẫn của Cổng Mentor."
    ] }) : !path.length && key === "MENTOR_TOUR" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { className: "qtr-btn ghost sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.ext }),
        " Xem thử tour ở trang…"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: Object.entries(A.MENTOR_TOUR_PAGES || {}).map(([pg, P], iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn ghost sm", href: chuoi`mentor.html${P.go()}`, target: "_blank", rel: "noopener", children: P.name.replace(/ \(.*\)/, "") }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Cổng Mentor mở ở thẻ mới. Nếu máy này đã xem tour rồi, bạn bấm nút dấu hỏi trong cổng để chạy lại." })
    ] }) : !path.length && key === "ADMIN_TOUR" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("summary", { className: "qtr-btn ghost sm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.ext }),
        " Xem thử tour ở trang…"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: Object.entries(A.ADMIN_TOUR_PAGES || {}).map(([pg, P], iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "admtour", "data-pg": pg, children: P.name.replace(/ \(.*\)/, "") }, iK)) })
    ] }) : !path.length && key === "HINTS" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-acts2", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "a",
      {
        className: "qtr-btn ghost sm",
        target: "_blank",
        rel: "noopener",
        href: chuoi`${PV + "?hints=lai&tour=0#/khoa-hoc/" + (A.MAIN_COURSE || "vstep-b1ft")}/buoi-1/phan-1`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.ext }),
          " Xem thử mẹo"
        ]
      }
    ) }) : null;
    const stu = { VSTEP_SESSIONS: "#/soan/khoa-hoc", SYLLABUS: "#/soan/khoa-hoc", PRACTICE: "#/soan/luyen-tap", MOCKS: "#/soan/thi-thu" }[key];
    const stuBar = stu ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "qtr-card qtr-link st-promo", href: stu, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("h3", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.edit }),
          " Mở trình soạn trực quan"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: "Bạn thêm nội dung bằng nút +, kéo thả để đổi thứ tự và xem trước như học viên ngay bên cạnh." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.chev })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      Qt.dauThe ? null : crumbs(key, path),
      stuBar,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("h1", { children: [
            title,
            " ",
            !path.length ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "data-tour-at": "ed-status", children: st }) : null
          ] }),
          !path.length && sec && !sec.keys && sec.desc ? descHtml(sec.desc) : null,
          !path.length && Qt.KEY_HELP[key] ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", children: Qt.KEY_HELP[key] }) : null,
          tourPv
        ] }),
        sib,
        acts
      ] }),
      key === "APP_PLANS" && !path.length ? moPrice() : null,
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { "data-tour-at": "ed-form", children: key === "APP_PLANS" && !path.length && moPrice() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "qtr-pvs mt-2.5 [&>summary]:inline-flex [&>summary]:[list-style:none] [&>summary]:cursor-pointer qtr-old", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: "Các gói theo cách bán cũ (đang tắt)" }),
        node(key, path)
      ] }) : node(key, path) }),
      key === "CAMPS" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: "Xem trước giá" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-fpv px-0 py-1", "data-fpv": "CAMPS", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: FPREVIEW.CAMPS }) })
      ] }) : null
    ] });
  }
  function moPrice() {
    const G = Qt.W.GOAL || {}, P = G.mPrice || {};
    if (G.mOn === false || !Object.keys(P).length) return null;
    const giaCu = (e) => A.goalMonthPrice(Qt.base("GOAL") || G, 1, e, null, 0).price;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-ch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: Qt.same([P, G.mTable], [(Qt.base("GOAL") || {}).mPrice, (Qt.base("GOAL") || {}).mTable]) ? "Giá đang bán: theo tháng" : "Giá theo tháng" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { className: "qtr-btn pri", href: Qt.enc("GOAL", []), children: "Sửa giá theo tháng" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-stats", children: Object.keys(P).map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-stat", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`${e}, 1 tháng` }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("b", { children: A.money(A.goalMonthPrice(G, 1, e, null, 0).price) }),
        A.goalPack(G, e)[0] !== e ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`Chung gói ${A.goalPack(G, e)[0]}` }) : null,
        giaCu(e) !== A.goalMonthPrice(G, 1, e, null, 0).price ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: chuoi`Bản nháp. Học viên đang thấy ${A.money(giaCu(e))}` }) : null
      ] }, iK)) })
    ] });
  }
  function multiPage(sec) {
    const extra = sec.id === "demo" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: "Bật bản học thử" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-grid one", children: [
        field("RULES", ["demoAccount"], "demoAccount", (Qt.W.RULES || {}).demoAccount, Qt.fieldLabel("RULES", [], "demoAccount")),
        field("RULES", ["demoAll"], "demoAll", (Qt.W.RULES || {}).demoAll, Qt.fieldLabel("RULES", [], "demoAll")),
        field("RULES", ["demoNames"], "demoNames", (Qt.W.RULES || {}).demoNames, Qt.fieldLabel("RULES", [], "demoNames"))
      ] })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      Qt.dauThe ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("nav", { className: "qtr-crumb", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: sec.g }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.chev }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { "aria-current": "page", children: sec.name })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { children: sec.name }),
        descHtml(sec.desc)
      ] }) }),
      sec.id === "uitext" ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("label", { className: "qtr-search qtr-loc", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.search }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(O, { type: "search", id: "qtr-loc", placeholder: "Tìm chữ trong trang này", "aria-label": "Tìm chữ trong trang này", autoComplete: "off" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-mute", id: "qtr-loc-0", hidden: true, children: "Không có chữ nào khớp. Bạn thử một từ ngắn hơn nhé." })
      ] }) : null,
      extra,
      sec.keys.map((k, iK) => {
        const v = Qt.W[k], sc = Qt.isScalar(v), flat = !sc && !Array.isArray(v) && !Qt.isMap(k, []) && Object.values(v).every(Qt.isScalar);
        if (sec.id === "giamod")
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-ch", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: "Giá từng module (đồng)" }),
              Qt.draftKeys().includes(k) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-tag amb", children: "Bản nháp" }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-grid", children: Object.keys(v).map((m) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: field(k, [m, "gia"], "gia", v[m].gia || 0, v[m].name) }, m)) })
          ] }, iK);
        if (k === "MENTOR_UNITS")
          return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_react2.Fragment, { children: [
            ["day", "week", "month"].filter((u) => v[u]).map((u, iK2) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-ch", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: chuoi`Mentor ${Qt.fieldLabel(k, [], u).toLowerCase()}` }),
                Qt.draftKeys().includes(k) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-tag amb", children: "Bản nháp" }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-grid", children: Object.keys(v[u]).filter((kk) => kk !== "table" && !(["price", "step", "maxOff"].includes(kk) && (v[u].table || []).length >= (+v[u].max || 1))).map((kk, iK3) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: field(k, [u, kk], kk, v[u][kk], Qt.fieldLabel(k, [u], kk)) }, iK3)) }),
              (v[u].table || []).length ? bangGia(k, [[[u, "table"], "Giá (đồng)"]], u === "day" ? "buổi" : u === "week" ? "tuần" : "tháng") : null
            ] }, iK2)),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "qtr-card qtr-fg [&>h3]:mx-0 [&>h3]:mt-0 [&>h3]:mb-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { children: "Xem trước giá" }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-fpv px-0 py-1", "data-fpv": "MENTOR_UNITS", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Song, { ve: FPREVIEW.MENTOR_UNITS }) })
            ] })
          ] }, iK);
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: chuoi`qtr-card${sc || flat ? "" : " flush"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "qtr-ch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { children: Qt.KEY_NAME[k] || k }),
            Qt.draftKeys().includes(k) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "qtr-tag amb", children: "Bản nháp" }) : null,
            sc || flat ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { className: "qtr-btn ghost sm", href: Qt.enc(k, []), children: [
              "Mở riêng ",
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_html3.Html, { h: Qt.IC.chev })
            ] })
          ] }),
          Qt.KEY_HELP[k] ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "qtr-help", children: Qt.KEY_HELP[k] }) : null,
          sc ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-grid one", children: field(k, [], k, v, "") }) : Array.isArray(v) && v.every(Qt.isScalar) ? scalarList(k, [], v, "") : Array.isArray(v) ? table(k, [], v) : Qt.isMap(k, []) ? mapView(k, [], v) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "qtr-grid", children: Object.keys(v).map(
            (kk, iK2) => Qt.isScalar(v[kk]) ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: field(k, [kk], kk, v[kk], Qt.fieldLabel(k, [], kk)) }, iK2) : null
          ) })
        ] }, iK);
      })
    ] });
  }

  // man/quan-tri/goc.tsx
  var import_client = __toESM(require_client());
  var import_react_dom = __toESM(require_react_dom());
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var goc = null;
  function ve(o, than, chiKhung = false) {
    if (goc && o.querySelector(":scope > .qtr-crash")) {
      try {
        goc.unmount();
      } catch {
      }
      goc = null;
    }
    if (!goc) {
      o.textContent = "";
      goc = (0, import_client.createRoot)(o);
    }
    if (!chiKhung) nha(o);
    const g = goc;
    (0, import_react_dom.flushSync)(() => g.render(than));
    o.querySelectorAll("button,a").forEach((b) => {
      if (b._busy) A.busyMark(b, A.btnSig(b) === b._busy);
    });
  }
  function nha(o) {
    o.querySelectorAll("[data-tat],[data-sure],[data-dang]").forEach((b) => {
      const d = b.dataset;
      if (d.tat) b.disabled = d.tat === "mo";
      if (d.dang) A.busyMark(b, false);
      delete d.tat;
      delete d.sure;
      delete d.dang;
    });
  }
  var rieng = /* @__PURE__ */ new WeakMap();
  function gan(o, than) {
    let g = rieng.get(o);
    if (than == null) {
      if (g) g.unmount();
      rieng.delete(o);
      return;
    }
    if (!g) {
      o.textContent = "";
      rieng.set(o, g = (0, import_client.createRoot)(o));
    }
    (0, import_react_dom.flushSync)(() => g.render(than));
  }
  function Ruot({ trang, dau, cuoi, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("main", { className: "qtr-content", id: "qtr-content", children: [
      dau,
      children,
      cuoi
    ] }, trang);
  }
  var trangDang = () => String(Qt.route) + (Qt.mqMsg() ? "/tin" : "");

  // man/quan-tri/mentor-cong.tsx
  var import_react5 = __toESM(require_react());
  var import_html6 = __toESM(require_html());

  // man/quan-tri/mentor-phong.tsx
  var import_react4 = __toESM(require_react());
  var import_html5 = __toESM(require_html());

  // man/quan-tri/mentor-admin.tsx
  var import_react3 = __toESM(require_react());
  var import_html4 = __toESM(require_html());
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  function mentorTeam() {
    Qt.teamLoad();
    const R = A.mq.rooms().length ? A.mq.rooms() : A.mq.roomsAll ? A.mq.roomsAll() : [], L = Qt.TEAM || [], open = Qt.TEAMISS.filter((x) => x.st !== "done");
    const stat = (s) => {
      if (!s) return null;
      let w = 0;
      for (let i = 0; i < 30; i++) w += (s.d || {})[Qt.vnDay(Date.now() - i * 864e5)] || 0;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "qtr-mute", children: [
        "30 ngày: ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: w }),
        chuoi` lượt · tổng ${s.n || 0} lượt${s.rn ? chuoi` · hiểu bài TB ${Math.round(s.rs / s.rn * 10) / 10}/5` : ""}`
      ] });
    };
    const card2 = (m, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: chuoi`qtr-card flex flex-col gap-3 [&.off]:opacity-70${m.on === false ? " off" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "mp-av", children: Qt.mpInit(m.name) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { className: "qtr-in mt-name flex-1 min-w-45 font-semibold", "data-mt": "name", "data-i": i, value: m.name, placeholder: "Tên hiển thị, vd. Thầy Danh", "aria-label": "Tên Mentor" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "qtr-sw", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { type: "checkbox", "data-mt": "on", "data-i": i, checked: !!(m.on !== false) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: m.on !== false ? "Đang dùng" : "Tạm khóa" })
        ] }),
        A.nvQt.han() ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-ib danger", "data-a": "mtdel", "data-i": i, "aria-label": chuoi`Xóa Mentor ${m.name}`, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: Qt.IC.trash }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-[170px_minmax(0,1fr)] gap-2.5 [align-items:start] max-900:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-13 font-semibold text-mute pt-1.5 max-900:pt-0", children: "Mã đăng nhập" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
          Qt.teamCodes[m.id] ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-amb", children: "mã mới, bấm Lưu để dùng" }) : m.hasCode ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-grn", children: "Đã có mã" }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag", children: "Chưa có mã" }),
          " ",
          A.nvQt.han() ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mtcode", "data-i": i, "data-tour-at": i ? "" : "mt-code", children: m.hasCode ? "Tạo mã mới (mã cũ hết dùng)" : "Tạo mã đăng nhập" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-[170px_minmax(0,1fr)] gap-2.5 [align-items:start] max-900:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-13 font-semibold text-mute pt-1.5 max-900:pt-0", children: "Câu gọi" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center gap-y-2 gap-x-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Chon, { className: "qtr-in w-auto min-w-0 flex-none", "data-mt": "xung", "data-i": i, "aria-label": "Cách gọi Mentor", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "thầy", selected: !!(m.xung !== "cô"), children: "Thầy" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "cô", selected: !!(m.xung === "cô"), children: "Cô" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Chon, { className: "qtr-in w-auto min-w-0 flex-none", "data-mt": "voice", "data-i": i, "aria-label": "Giọng đọc câu gọi", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "nu", selected: !!(m.voice !== "nam"), children: "Giọng nữ" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "nam", selected: !!(m.voice === "nam"), children: "Giọng nam" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "mtvoice", "data-i": i, children: [
            A.icon.play ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: A.icon.play(14) }) : null,
            "Nghe thử"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: chuoi`Chuông báo có học viên chờ đọc "Mời ${m.xung === "cô" ? "cô" : "thầy"} chuẩn bị"` })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-[170px_minmax(0,1fr)] gap-2.5 [align-items:start] max-900:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "text-13 font-semibold text-mute pt-1.5 max-900:pt-0", children: "Thống kê" }),
        stat(m.stats) || /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: "Chưa có lượt nào." })
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { children: "Tài khoản Mentor" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute", children: "Mỗi Mentor đăng nhập Cổng Mentor bằng một mã riêng. Bạn gửi mã kèm link cổng qua Zalo hoặc email, nếu Mentor quên thì tạo mã mới. Kết thúc ca mà không còn tin nhắn chờ thì cổng tự đăng xuất. Mentor đang bị tạm khóa sẽ không vào trực được." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "qtr-ra", children: [
          A.nvQt.han() ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "qtr-btn ghost", "data-a": "mtadd", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: Qt.IC.plus }),
            " Thêm Mentor"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn pri", "data-a": "mtsave", disabled: !(Qt.teamDirty || Object.keys(Qt.teamCodes).length), children: "Lưu thay đổi" })
        ] })
      ] }),
      Qt.teamLive() ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "qtr-mute", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: A.mq.api() && A.mq.srv() === "ok" ? "Máy chủ chưa xác nhận đăng nhập:" : "Bản demo:" }),
        " ",
        A.mq.api() && A.mq.srv() === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          "đăng nhập lại ở thẻ ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: Qt.secHref("mentorq"), children: "Đang trực" }),
          " để lưu danh sách Mentor lên máy chủ."
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children: "chưa nối máy chủ nên danh sách chỉ lưu trên máy này để thử. Mã tạo ở bản demo không đăng nhập được Cổng Mentor thật." })
      ] }) }),
      open.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("a", { className: "qtr-card qtr-link", href: Qt.secHref("mtiss"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h3", { children: chuoi`${open.length} sự cố Mentor báo chưa xử lý` }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute", children: "Xem và xử lý ở Việc cần xử lý › Sự cố Mentor báo." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: Qt.IC.chev })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "mt-list", "data-tour-at": "mt-list", children: rong(L.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react3.Fragment, { children: card2(x, iK) }, iK))) || /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute", children: Qt.TEAM ? "Chưa có Mentor nào. Bấm Thêm Mentor, nhập tên, tạo mã đăng nhập rồi Lưu." : "Đang tải danh sách Mentor…" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "qtr-card mt-link", "data-tour-at": "mt-link", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: "Link Cổng Mentor" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute mono", children: Qt.portalUrl() })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "mtcopy", "data-v": Qt.portalUrl(), children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: Qt.IC.copy }),
            " Chép link"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("a", { className: "qtr-btn ghost sm", href: Qt.APP_URL ? Qt.portalUrl() : "mentor.html", target: "_blank", rel: "noopener", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: Qt.IC.ext }),
            " Mở thử cổng"
          ] })
        ] })
      ] }),
      teamDemoCard(L)
    ] });
  }
  function teamDemoCard(L) {
    const act = L.filter((m) => m.on !== false && String(m.name || "").trim()), D = Qt.TEAMDEMO, sel2 = D.id ? act.find((m) => m.id === D.id) : act[0], lost = D.id && !sel2 && Qt.TEAM;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "qtr-card mt-demo", "data-tour-at": "mt-demo", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "mt-top", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { className: "text-15 flex-1", children: "Mã dùng thử" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: "qtr-sw", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { type: "checkbox", "data-mtd": "on", checked: !!D.tok }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: D.tok ? "Đang bật" : "Đang tắt" })
        ] })
      ] }),
      D.tok ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center gap-y-2 gap-x-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(O, { className: "qtr-in mono mt-tok w-auto flex-[1_1_180px] max-w-65", "data-mtd": "tok", value: D.tok, "aria-label": "Mã dùng thử", spellCheck: false, autoComplete: "off" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(Chon, { className: "qtr-in w-auto min-w-0 flex-none", "data-mtd": "id", "aria-label": "Vào cổng với tên", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: "", children: "Vào với tên Mentor đầu tiên đang dùng" }),
            act.map((m, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Muc, { value: m.id, selected: !!(D.id === m.id), children: chuoi`Vào với tên ${m.name}` }, iK))
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "mq-err mt-tokerr [&:empty]:hidden", role: "alert", children: Qt.mtTokErr() }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "exp-note warn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.info ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_html4.Html, { h: A.icon.info(18) }) : null }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: lost ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children: "Mentor được chọn đã bị xóa hoặc tạm khóa nên mã này đang không vào được. Chọn lại tên rồi Lưu." }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
            "Mã hiện ở dòng gợi ý dưới khung đăng nhập Cổng Mentor: ai mở link cổng cũng vào được với tên ",
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: sel2 ? sel2.name : "Mentor đầu tiên đang dùng" }),
            ", thấy học viên trong hàng chờ. Tắt khi chạy thật."
          ] }) })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute", children: "Cổng không hiện dòng gợi ý, Mentor chỉ vào bằng mã riêng. Bật để có mã cố định cho người xem thử." })
    ] });
  }
  function mqServer() {
    const SV = A.mq.srv();
    if (SV === "wait")
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card", "data-tour-at": "mq-server", children: qtrBusy(A.mq.tx("mpSrvWait")) });
    if (SV === "no")
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "qtr-card", "data-tour-at": "mq-server", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-amb", children: "Máy chủ chưa có mã Hỏi Mentor" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "qtr-mute", children: [
          "Đã điền địa chỉ máy chủ ở thẻ ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: Qt.secHref("MENTOR_ROOM"), children: "Khung giờ & phòng" }),
          ' nhưng máy chủ chưa trả lời như máy chủ Hỏi Mentor: dự án Apps Script chưa thêm file mentor.gs, chưa thay file nhận đăng ký bản mới, hoặc chưa triển khai Phiên bản mới. Trong lúc đó app vẫn chạy như bản demo và không gửi gì lên máy chủ. Làm xong các bước trong hướng dẫn "Nối Zoom chạy thử" (docs/08) rồi bấm Kiểm tra lại.'
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-ra", style: css("justify-content:flex-start"), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn ghost", "data-a": "mqping", children: "Kiểm tra lại" }) })
      ] });
    if (!SV)
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card", "data-tour-at": "mq-server", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "qtr-mute", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: "Bản demo:" }),
        ' chưa nối máy chủ, hàng chờ chỉ nằm trong trình duyệt này. Để chạy thử với học viên thật và phòng Zoom thật, làm theo hướng dẫn "Nối Zoom chạy thử" (docs/08) rồi điền địa chỉ Apps Script ở thẻ ',
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: Qt.secHref("MENTOR_ROOM"), children: "Khung giờ & phòng" }),
        "."
      ] }) });
    const N = A.mq.net(), key = localStorage.getItem(A.mq.AKEY) || "";
    const st = N.net === false ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-red", children: "Không kết nối được máy chủ" }) : N.err === "key" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-red", children: "Cần đăng nhập lại" }) : N.at ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-grn", children: "Đã nối máy chủ" }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: chuoi`cập nhật ${A.mq.hm(N.at)}` })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag", children: "Đang kết nối…" });
    const open = !key || N.err === "key" || N.net === false;
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("details", { className: "qtr-card mqc-srv px-4 py-2.5 [&[open]_summary]:mb-2.5", "data-tour-at": "mq-server", open: !!open, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("summary", { children: [
        st,
        N.zoom === false ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-amb", children: "Máy chủ chưa có khóa Zoom" })
        ] }) : N.zoom ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-grn", children: "Zoom sẵn sàng" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute ml-auto text-[12.5px]", children: "Đăng nhập, kết nối" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "qtr-ra", style: css("justify-content:flex-start;flex-wrap:wrap"), children: [
        !key || N.err === "key" ? nutLai() : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn ghost", "data-a": "mqping", children: "Kiểm tra máy chủ" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "qtr-mute", children: [
        !key || N.err === "key" ? lyDoLai(N.err === "key") + " " : "",
        "Máy chủ nhận lần đăng nhập bằng mật khẩu máy chủ thì trang này xem được các phòng, mời Mentor ra và khóa, lưu tài khoản Mentor, cộng bù. Cài đặt khung giờ, phòng, thời lượng lượt tự gửi lên máy chủ khi mở trang này."
      ] })
    ] });
  }
  function mqZoomCard() {
    if (!A.mq.api() || !localStorage.getItem(A.mq.AKEY) || A.mq.net().err === "key")
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "qtr-card", "data-tour-at": "mq-zoom", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "m-0", children: "Phòng và tài khoản Zoom" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute mt-1.5", children: "Đăng nhập lại ở ô phía trên để xem và đổi phòng, đổi tài khoản Zoom." })
      ] });
    Qt.zoomTai();
    const Z = Qt.ZCF, ban = Qt.zcfBusy;
    const the = (mau2, t) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag" + (mau2 ? " er-t-" + mau2 : ""), children: t });
    const nut = (a, t, r, cls = "ghost") => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: chuoi`qtr-btn sm ${cls}`, "data-a": a, "data-room": r ? r.id : void 0, disabled: !!ban, "aria-label": r ? t + " " + r.name : void 0, children: t });
    const hang = (ten, chi, tt, nuts) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "li",
      {
        className: "grid grid-cols-[240px_minmax(0,1fr)_200px_160px] items-center gap-x-4 gap-y-1.5 border-0 border-t border-solid border-line py-3 max-1100:grid-cols-[minmax(0,1fr)_auto]",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: ten }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "max-1100:order-3 max-1100:col-span-2", children: chi }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "max-1100:order-2", children: tt }),
          nuts ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-ra justify-end max-1100:order-4 max-1100:col-span-2 max-1100:justify-start", children: nuts }) : null
        ]
      },
      ten
    );
    const phong = (r) => hang(
      r.name,
      r.set ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        "Số phòng ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "whitespace-nowrap", children: String(r.num).replace(/^(\d{3})(\d{3,4})(\d+)$/, "$1 $2 $3") }),
        r.host ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-mute", children: "Chủ phòng: " + r.host }) : null,
        r.on ? null : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-mute", children: "Phòng này đang tắt" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: "Học viên chưa thấy phòng này" }),
      !r.set ? the("", "Chưa nối") : r.acct === "other" ? the("red", "Không thuộc tài khoản này") : r.pwOk === false || !r.pw ? the("amb", r.pw ? "Mật mã khác trên Zoom" : "Chưa có mật mã") : r.acct === "ok" ? the("grn", "Đã nối") : the("", "Đã nhập, chưa kiểm được"),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        nut("mqzroom", r.set ? "Đổi phòng" : "Nối phòng", r),
        r.set ? nut("mqzgo", "Gỡ", r, "ghost danger") : null
      ] })
    );
    const khoa = (ten, k, viec) => hang(
      ten,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        k.set ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          "Client ID ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "mono", children: k.id })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-mute", children: viec }),
        k.miss && k.miss.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-mute [overflow-wrap:anywhere]", children: "Thiếu quyền: " + k.miss.join(", ") }) : null
      ] }),
      !k.set ? the("amb", "Chưa có khóa") : k.st === "bad" ? the("amb", "Zoom chưa nhận khóa") : k.miss && k.miss.length ? the("amb", "Thiếu quyền") : k.st === "ok" ? the("grn", "Zoom đã nhận") : the("", "Đã nhập, chưa kiểm được")
    );
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { className: "qtr-card", "data-tour-at": "mq-zoom", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h2", { className: "m-0", children: "Phòng và tài khoản Zoom" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "qtr-ra max-640:justify-start", children: [
          Z && Z.old ? nut("mqzlui", "Quay lại cấu hình trước") : null,
          nut("mqzxem", "Kiểm tra lại"),
          Z ? nut("mqztk", Z.sdk.set || Z.api.set ? "Đổi tài khoản Zoom" : "Nhập khóa Zoom") : null
        ] })
      ] }),
      ban ? qtrBusy(ban) : null,
      Qt.zcfErr && !ban ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "mq-err", role: "alert", children: Qt.zcfErr }) : null,
      Z ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("ul", { className: "m-0 mt-3 list-none p-0", children: [
        Z.rooms.map(phong),
        khoa("App Meeting SDK", Z.sdk, "Mở phòng Zoom ngay trong app"),
        khoa("App Server-to-Server OAuth", Z.api, "Cho Mentor làm chủ phòng, tắt phòng chờ")
      ] }) : null
    ] });
  }
  function mqWatch() {
    if (A.mq.api()) {
      A.mq.poll();
      Qt.mqCfgSync();
    }
    Qt.teamLoad();
    const d = A.mq.read(false), now = Date.now(), R = A.mq.rooms();
    Qt.mqSig = Qt.mqSigNow();
    const nW = d.list.filter((e) => e.status === "wait").length, nA = d.asks.filter((a) => a.status === "new").length, iss = Qt.TEAMISS.filter((x) => x.st !== "done").length;
    const row = (r) => {
      const L = A.mq.liveBy(r.id), e = d.list.find((x) => x.room === r.id && ["in", "call"].includes(x.status)), brk = L && L.pause && now - L.pause < A.mq.breakMs();
      const st = !L ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag", children: "Chưa có Mentor trực" }) : e && e.status === "in" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-grn", children: "Đang gặp học viên" }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: e.name })
      ] }) : e ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag er-t-amb", children: "Đang mời học viên" }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: e.name })
      ] }) : brk ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag", children: "Tạm nghỉ" }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { className: "qtr-mute", children: [
          "còn ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { "data-mqbrk": L.pause, children: Math.ceil((A.mq.breakMs() - (now - L.pause)) / 1e3) }),
          " giây"
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "tag", children: "Đang trực, chưa có học viên" });
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: A.mq.roomLabel(r) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: L ? L.by : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "qtr-mute", children: "Không có" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { children: st }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("td", { className: "act", children: L ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "qtr-btn ghost sm danger", "data-a": "mqkick", "data-room": r.id, "data-by": L.by, children: "Mời ra và khóa" }) : null })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { children: "Mentor đang trực" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "qtr-mute", children: "Mentor gặp học viên ở Cổng Mentor, còn trang này để bạn theo dõi. Nếu Mentor làm sai quy định, bạn bấm Mời ra và khóa." })
      ] }) }),
      mqServer(),
      A.nvQt.han() ? null : mqZoomCard(),
      iss ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card mqh-held", role: "status", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: chuoi`${iss} sự cố Mentor báo chưa xử lý.` }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: Qt.secHref("mtiss"), children: "Xem ở Sự cố Mentor báo" })
      ] }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("p", { className: "qtr-mute", "data-tour-at": "mq-sum", children: [
        "Hàng chờ (mọi phòng): ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: nW }),
        " học viên · Tin nhắn hỏi chờ Mentor trả lời: ",
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("b", { children: nA }),
        Qt.mqKicked && now - Qt.mqKicked.at < 6e5 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("br", {}),
          chuoi`Vừa khóa ${Qt.mqKicked.by} lúc ${A.mq.hm(Qt.mqKicked.at)}. Mở lại ở thẻ `,
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: Qt.secHref("mteam"), children: "Tài khoản" }),
          "."
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("table", { className: "qtr-tbl", "data-tour-at": "mq-rooms", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("colgroup", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("col", { style: css("width:16%") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("col", { style: css("width:22%") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("col", {}),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("col", { style: css("width:170px") })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "Phòng" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "Mentor trực" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { children: "Tình trạng" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "vh", children: "Thao tác" }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tbody", { children: rong(R.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react3.Fragment, { children: row(x) }, iK))) || /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("td", { colSpan: 4, className: "qtr-empty", children: [
          "Chưa có phòng nào. Thêm phòng ở thẻ ",
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("a", { href: Qt.secHref("MENTOR_ROOM"), children: "Khung giờ & phòng" }),
          "."
        ] }) }) })
      ] }) }) }),
      mqTurns(d)
    ] });
  }

  // man/quan-tri/mentor-phong.tsx
  var import_jsx_runtime7 = __toESM(require_jsx_runtime());
  function mqTurns(d) {
    const T = d.list.concat(d.hist).filter((e) => ["done", "skip"].includes(e.status) || e.status === "left" && e.endWhy === "closed").sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at)), C = d.cred || [], P = A.pager("mq-turns", T, { admin: true });
    const credOf = (id) => C.filter((c) => c.entry === id);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "qtr-h2 text-18 mx-0 mt-5.5 mb-2.5", children: Qt.PORTAL ? "Lượt đã gặp gần đây" : "Lượt đã gặp và cộng bù" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card flush", "data-pgl": "mq-turns", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("table", { className: "qtr-tbl", "data-tour-at": "mq-turns", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Lúc" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Phòng" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Kết quả" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Cộng bù" }),
            Qt.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tbody", { children: rong(
            P.rows.map((e, iK) => {
              const cr = credOf(e.id), r = A.mq.rooms().find((x) => x.id === e.room);
              return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { className: "qtr-nowrap", children: Qt.mqTime(e.inAt || e.endAt || e.at) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: e.name || "" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: r ? A.mq.roomName(r) : "" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { children: [
                  e.status === "done" ? "Đã gặp" : e.status === "left" ? "Chưa gặp được" : "Lỡ lượt",
                  e.status === "left" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: chuoi`(${e.missed || e.calls ? "đã gọi thì hết ca" : "chờ tới hết ca"})` })
                  ] }) : e.status === "skip" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: chuoi`(${A.mq.skipTx(e).toLowerCase()})` })
                  ] }) : e.endWhy ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: chuoi`(${Qt.MQ_WHY[e.endWhy] || e.endWhy})` })
                  ] }) : null,
                  e.usedSession ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "trừ 1 buổi (lượt đầu trong ngày)" })
                  ] }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: rong(
                  noi(
                    cr.map((c, iK2) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_react4.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-grn", children: chuoi`+${+c.n || 1} buổi` }),
                      " ",
                      c.why || "",
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "qtr-mute", children: [
                        c.by || "",
                        c.by ? " · " : "",
                        Qt.mqTime(c.at)
                      ] })
                    ] }, iK2)),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {})
                  )
                ) || /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "Chưa" }) }),
                Qt.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqcred", "data-id": e.id, children: "Cộng bù" }) }) })
              ] }, iK);
            })
          ) || /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { colSpan: Qt.PORTAL ? 5 : 6, className: "qtr-empty", children: Qt.PORTAL ? "Chưa có lượt nào. Lượt học viên đã vào phòng hoặc bị lỡ sẽ hiện ở đây." : "Chưa có lượt nào. Lượt học viên đã vào phòng hoặc bị lỡ hiện ở đây để trung tâm ghi nhận sai sót và cộng bù." }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: P.html })
      ] })
    ] });
  }
  function mqShiftBox() {
    const st = Qt.mqShSt;
    if (!st) return null;
    const left = st.cd ? Math.max(0, Math.ceil((st.cd - Date.now()) / 1e3)) : 0;
    const tx = st.k === "idle" ? A.mq.tx("mIdleEnd", { s: "" }).split("").join(/* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { "data-mqshcd": st.cd, children: left })) : st.txt;
    const ic = A.icon && A.icon.clock ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.clock(18) }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqs-gone order-10 flex-[1_1_100%] flex items-center gap-3 flex-wrap px-3 py-2.5 rounded-12 bg-ambT text-ink mqs-shift${st.tone === "wait" ? " wait" : ""}`, role: st.k === "idle" ? "alert" : "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-gone-ic flex-none w-8 h-8 rounded-[50%] grid place-items-center bg-card text-amb", "aria-hidden": "true", children: ic }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "flex-[1_1_220px] min-w-0 flex flex-col gap-0.25 [&_b]:text-15 [&_small]:text-13 [&_small]:text-mute", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: tx }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-gone-acts flex gap-2 flex-wrap max-600:w-full", children: [
        st.keep ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqshkeep", children: A.mq.tx("mIdleKeep") }) : null,
        st.end ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn sm", "data-a": "mqshend", children: A.mq.tx("mEndBtn") }) : null
      ] })
    ] });
  }
  function mqHostBlock(d) {
    const C = A.mq.cfg(), now = Date.now(), R = A.mq.rooms();
    const mineR = R.find((x) => {
      const L2 = A.mq.liveBy(x.id);
      return L2 && L2.mine;
    });
    if (mineR) {
      Qt.mqHostRoom = mineR.id;
      if (!A.mq.hb()) A.mq.hbSet(mineR.id);
    } else Qt.mqHostRoom = "";
    if (mineR) Qt.mqShiftSeen(mineR.id);
    const live = A.mq.srv() === "ok", key = localStorage.getItem(A.mq.AKEY) || "", demo = !A.mq.api();
    const myBy = localStorage.getItem(A.mq.BYK) || "", nm = Qt.PORTAL ? Qt.ME ? Qt.ME.name : myBy : myBy;
    const wait = d.list.filter((e) => e.status === "wait").sort((a, b) => a.at - b.at);
    const devLine = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqc-dev mx-0 mt-1 mb-0 flex flex-col items-center gap-2 [&_p]:m-0", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.devBox({ tour: "mqh-dev", need: "dNeedM", act: (k) => k === "noti" ? 'data-a="mqnoti"' : 'data-a="mqdev"' }) }) });
    const roomRow = (y) => {
      const Ly = A.mq.liveBy(y.id), xy = d.list.find((e) => e.room === y.id && ["in", "call"].includes(e.status));
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { className: Ly ? "on" : "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqc-dot", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqc-rn flex flex-col min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: A.mq.roomLabel(y) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: Ly ? Ly.by + (Ly.mine ? " (bạn)" : "") + (xy ? " · " + xy.name + (xy.status === "in" ? " trong phòng" : " đang được gọi") : Ly.pause ? " · đang giải lao" : " · chưa có học viên") : "Chưa có Mentor" })
        ] }),
        !Qt.PORTAL && Ly && !Ly.mine ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm danger", "data-a": "mqkick", "data-room": y.id, "data-by": Ly.by, children: "Mời ra và khóa" }) : null
      ] });
    };
    const roomsList = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqc-rooms [list-style:none] mx-0 mt-2 mb-0 p-0 w-full flex flex-col gap-1.5 text-left", "data-tour-at": "mqh-rooms", children: R.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react4.Fragment, { children: roomRow(x) }, iK)) });
    if (!mineR) {
      A.mq.zkSet("", []);
      A.mq.zxSet("");
      Qt.mqGoneWarned = Qt.mqSS("gwarn", "");
      Qt.mqGoneWait = Qt.mqSS("gwait", "");
      Qt.mqLastIn = null;
      Qt.mqPrevSt = "";
      clearTimeout(Qt.mqGoneTm);
      const free = R.filter((y) => !A.mq.liveBy(y.id)), can = !!free.length && (demo || live && key);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card max-w-[560px] mx-auto my-6 flex flex-col items-center text-center gap-2.5 px-7 py-8 max-900:px-4.5 max-900:py-6 max-900:mx-auto max-900:my-3 [&_h2]:mx-0 [&_h2]:mt-1 [&_h2]:mb-0 [&_h2]:text-24", "data-tour-at": "mqh-shift", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av w-16 h-16 text-22", "aria-hidden": "true", children: Qt.mpInit(nm || "M") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { children: nm ? chuoi`Sẵn sàng vào trực, ${nm}?` : "Sẵn sàng vào trực?" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqc-sub m-0 text-mute text-15", children: [
          wait.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: wait.length }),
            " học viên đang chờ"
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Chưa có học viên chờ" }),
          chuoi` · ${free.length ? chuoi`còn ${free.length}/${R.length} phòng trống` : R.length ? "các phòng đều đã có Mentor" : "chưa có phòng nào nối Zoom"}`
        ] }),
        Qt.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("label", { className: "flex flex-col gap-1 w-[min(320px,100%)] text-left text-13 font-semibold text-mute", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Tên học viên thấy" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { id: "mq-by", className: "qtr-in", maxLength: 60, placeholder: "Thầy Danh", value: myBy })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-btn pri min-w-60 justify-center text-17 px-7 py-3.5 rounded-14 mt-1.5", "data-a": "mqgo", disabled: !can, children: [
          A.icon && A.icon.video ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.video(20) }) : null,
          " Vào trực"
        ] }),
        mqShiftNote(),
        mqOffNote(),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute m-0 text-13", children: !R.length ? A.mq.tx(Qt.PORTAL ? "mpNoZoom" : "mpNoZoomQt") : !free.length ? A.mq.tx("mpFullShort") : !demo && !live ? A.mq.srv() === "off" ? "Chưa nối được máy chủ Mentor. Trang tự thử lại." : "Đang kết nối máy chủ…" : !demo && !key ? "Đăng nhập lại ở trên để vào trực." : "App tự vào phòng còn trống và mở phòng Mentor ngay trong trang." }),
        roomsList,
        devLine
      ] });
    }
    const r = mineR, L = A.mq.liveBy(r.id), next = wait.filter((e) => A.mq.fits(e, r));
    const pzLeft = L.pause ? A.mq.breakMs() - (now - L.pause) : 0, pz = pzLeft > 0 ? Math.ceil(pzLeft / 1e3) : -1, bS = Math.round(A.mq.breakMs() / 1e3);
    if (Qt.mqPzLast >= 0 && pz < 0 && !Qt.mqPzManual) {
      setTimeout(() => {
        Qt.mqPlay(Qt.MQ_CHIME);
        A.toast(A.mq.tx("tBreakEnd"), { type: "info", fixed: true });
      }, 0);
    }
    if (pz < 0) Qt.mqPzManual = false;
    Qt.mqPzLast = pz;
    const cur = d.list.find((e) => e.room === r.id && ["in", "call"].includes(e.status));
    const last = d.list.concat(d.hist).filter((e) => e.room === r.id && ["done", "skip"].includes(e.status)).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at))[0];
    const inNow = d.list.filter((e) => e.room === r.id && e.status === "in").map((e) => e.id);
    if (Qt.mqInSeen)
      inNow.filter((id) => !Qt.mqInSeen.includes(id)).forEach((id) => {
        const e = d.list.find((z) => z.id === id);
        if (e) setTimeout(() => Qt.mqAlert(A.mq.tx("sayIn", { name: e.name }), { tag: "in" }), 0);
      });
    Qt.mqInSeen = inNow;
    const zIni = (n) => String(n || "").trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase();
    const zBe = (e, t, sub, wait2) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqh-zcall${wait2 ? " wait" : ""}`, role: wait2 ? "status" : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "relative w-28 h-28 mb-3 grid place-items-center max-640:w-20 max-640:h-20", children: [
        wait2 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: chuoi`mqh-zc-pic relative z-1 w-28 h-28 rounded-[50%] grid place-items-center text-[38px] font-bold tracking-[.5px] overflow-hidden bg-[#3A3E4A] text-[#F3F4F6] [box-shadow:0_0_0_4px_rgba(255,255,255,.06),0_10px_30px_rgba(0,0,0,.4)] max-640:w-20 max-640:h-20 max-640:text-28${e ? "" : " be"}`, children: e ? zIni(e.name) : A.buddyArt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.buddyArt("hi", 76) }) : null }),
        e && A.buddyArt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "absolute z-2 -right-1 -bottom-0.5 w-9.5 h-9.5 rounded-[50%] bg-[#FFF0E3] grid place-items-center [box-shadow:0_2px_8px_rgba(0,0,0,.3)]", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.buddyArt("think", 30) }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: t }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
        sub,
        wait2 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqh-zc-dots", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { children: "." }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { children: "." }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { children: "." })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqh-zc-bar", children: [
        A.icon && A.icon.video ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.video(15) }) : null,
        " ",
        A.mq.roomLabel ? A.mq.roomLabel(r) : r.name || "Phòng Mentor",
        demo ? " · bản demo" : ""
      ] })
    ] });
    const zoomPhu = demo && Qt.mqZ.st !== "on" ? null : Qt.mqZ.st === "on" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
        Qt.mqZ.host ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-grn", children: "Bạn là chủ trì" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "Bạn đang vào như người tham gia" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute text-14 mr-auto", children: Qt.PORTAL ? "Báo quản trị kiểm tra kết nối phòng Mentor." : Qt.mqZ.why === "noapi" ? "Máy chủ chưa vào được vai chủ trì, kiểm tra khóa Zoom API." : Qt.mqZ.why || "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqzleave", children: "Rời phòng Mentor" })
      ] }),
      Qt.mqZ.wr && Qt.mqZ.wr !== "off" ? Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mx-0 mt-2 mb-0 px-3 py-2.5 rounded-10 bg-soft text-[13.5px] leading-[1.55] text-ink", children: "Học viên có thể phải chờ bạn cho vào. Khi thấy tên học viên ở phòng chờ, bạn bấm Người tham gia › Thừa nhận." }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "qtr-mute mx-0 mt-2 mb-0 px-3 py-2.5 rounded-10 bg-soft text-[13.5px] leading-[1.55] text-ink", children: [
        "Phòng chờ Zoom còn bật nên học viên phải chờ Mentor bấm Thừa nhận. ",
        /scope/i.test(Qt.mqZ.wr) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          "App Zoom API (Server-to-Server OAuth) còn thiếu quyền ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "meeting:update:meeting:admin" }),
          ": thêm quyền này trong Zoom Marketplace › app › Scopes rồi bấm vào phòng lại."
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Quản trị bỏ tích Waiting Room của phòng này trên zoom.us để học viên vào thẳng." }),
        /^fail ./.test(Qt.mqZ.wr) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`Zoom báo: ${Qt.mqZ.wr.replace(/^fail /, "")}` })
        ] }) : Qt.mqZ.wr === "noapi" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Máy chủ chưa có khóa Zoom API nên chưa tự tắt được." })
        ] }) : null
      ] }) : null
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-zdev", children: devLine });
    const zoom = demo && Qt.mqZ.st !== "on" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-zslot mqh-zdemo", children: cur ? cur.status === "in" ? zBe(cur, cur.name, "Đang trong phòng") : zBe(cur, cur.name, "Đang gọi vào phòng", 1) : zBe(null, "Chưa có học viên trong phòng", pz >= 0 ? A.mq.tx("hBreak", { s: bS }) : "Có học viên vào hàng, app đổ chuông và mở video ở đây") }) : Qt.mqZ.st === "on" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { id: "mq-zslot", className: chuoi`mqh-zslot${Qt.mqZ.ok ? " ok" : ""}`, children: Qt.mqZ.ok ? null : zBe(cur || null, cur ? cur.name : "Phòng Mentor", "Đang mở video", 1) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: chuoi`mqh-zslot mqh-zoff relative aspect-[16/9] min-h-90 p-0 max-640:aspect-[auto] max-640:min-h-0${pz >= 0 ? " pz" : ""}${Qt.mqZ.err ? " err" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqh-zcall${Qt.mqZ.st === "joining" ? " wait" : ""}`, role: Qt.mqZ.err ? "alert" : Qt.mqZ.st === "joining" ? "status" : void 0, children: [
      Qt.mqZ.st === "joining" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "relative w-28 h-28 mb-3 grid place-items-center max-640:w-20 max-640:h-20", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "mqh-zc-ring" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqh-zc-pic relative z-1 w-28 h-28 rounded-[50%] grid place-items-center text-[38px] font-bold tracking-[.5px] overflow-hidden bg-[#3A3E4A] text-[#F3F4F6] [box-shadow:0_0_0_4px_rgba(255,255,255,.06),0_10px_30px_rgba(0,0,0,.4)] max-640:w-20 max-640:h-20 max-640:text-28", children: zIni(A.mq.myName()) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: Qt.mqZ.err ? "Chưa mở được phòng Mentor" : Qt.mqZ.st === "joining" ? "Đang mở phòng Mentor" : "Phòng Mentor" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: Qt.mqZ.err ? (next.length ? chuoi`${next.length} học viên đang chờ, app chưa mời ai. ` : "") + Qt.mqZ.err : Qt.mqZ.st === "joining" ? next.length ? chuoi`${next.length} học viên đang chờ` : "Chờ một chút nhé" : pz >= 0 ? A.mq.tx("hBreak", { s: bS }) : next.length ? "Có học viên đang chờ, app đang mở phòng cho bạn." : "Có học viên vào hàng, app đổ chuông và tự mở phòng." }),
      Qt.mqZ.st !== "joining" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-zrow flex items-center gap-y-2.5 gap-x-4 flex-wrap mt-3.5", children: Qt.mqZ.err ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-btn pri", "data-a": "mqzopen", children: [
          A.icon && A.icon.video ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.video(18) }) : null,
          " Thử lại"
        ] }),
        Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { className: "qtr-btn ghost", href: Qt.secHref("missue"), children: "Báo sự cố" }) : null
      ] }) : null }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqh-zc-bar", children: [
        A.icon && A.icon.video ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.video(15) }) : null,
        " ",
        A.mq.roomLabel ? A.mq.roomLabel(r) : r.name || "Phòng Mentor"
      ] })
    ] }) });
    if (Qt.mqZ.st === "on") Qt.mqZAttach();
    setTimeout(() => {
      Qt.mqDoThanh();
      Qt.mqDock();
    }, 0);
    const { ppl, cm } = Qt.mqZkSync(r.id, cur);
    if ((cur ? cur.id : "") !== Qt.mqCurId) {
      Qt.mqWasIn = {};
      Qt.mqCall0 = {};
      Qt.mqGoneAt = 0;
      Qt.mqLeftPoll = "";
    }
    if (cur && cm && !cm.hold && cur.status === "in") Qt.mqWasIn[cur.id] = 1;
    if (cur && cur.status === "call") {
      const ck = cur.id + ":" + cur.calls;
      if (!Qt.mqCall0[ck]) Qt.mqCall0[ck] = +cur.callAt || 1;
    }
    Qt.mqCurId = cur ? cur.id : "";
    const zCn = !A.mq.zoom.conn || ["", "Connected"].includes(A.mq.zoom.conn());
    const gone = !!(cur && cur.status === "in" && Qt.mqZ.host && zCn && Qt.mqWasIn[cur.id] && !cm);
    const zOk = Qt.mqZ.st === "on" && Qt.mqZ.host && zCn, keepLeft = !zOk && cur && cur.status === "in" && Qt.mqPrevSt === "left" && Qt.mqLastIn && Qt.mqLastIn.id === cur.id;
    const zSees = !!(zOk && cm && !cm.hold), wasIn = !!(cur && (Qt.mqWasIn[cur.id] || +cur.zSeen > 0)), srvAway = !!(cur && cur.status === "in" && cur.pz === "s" && +cur.sGone > 0);
    const away = !!(cur && cur.status === "in" && !zSees && (gone || keepLeft || srvAway && wasIn));
    if (away) {
      const t0 = Math.min(Qt.mqGoneAt || now, srvAway ? +cur.sGone : now);
      if (!Qt.mqGoneAt) setTimeout(Qt.rerender, Math.max(300, 5200 - (now - t0)));
      Qt.mqGoneAt = t0;
    } else Qt.mqGoneAt = 0;
    Qt.mqCurSt = !cur ? "" : cur.status === "call" ? cm || +cur.ackAt > 0 && +cur.ackAt >= Qt.mqCall0[cur.id + ":" + cur.calls] - 5e3 || cur.ackAt == null && +cur.callAt > Qt.mqCall0[cur.id + ":" + cur.calls] + 5e3 ? "conn" : "call" : away && (now - Qt.mqGoneAt >= 5e3 || srvAway || keepLeft) ? "left" : "in";
    if (Qt.mqLastIn && (!cur || cur.id !== Qt.mqLastIn.id)) {
      const x = d.list.concat(d.hist).find((z) => z.id === Qt.mqLastIn.id);
      if (Qt.mqGoneWait === Qt.mqLastIn.id) Qt.mqGoneWait = Qt.mqSS("gwait", "");
      if (x && (x.endWhy === "self" || x.endWhy === "gone")) {
        const nm2 = Qt.mqNm(x.name), k = x.endWhy === "gone" ? "sayGoneEnd" : "sayEnd";
        setTimeout(() => Qt.mqAlert(A.mq.tx(k, { name: nm2 }), { tag: "end" }), 0);
      }
      if (Qt.mqGoneWarned === Qt.mqLastIn.id) Qt.mqGoneWarned = Qt.mqSS("gwarn", "");
      Qt.mqLastIn = null;
    }
    if (cur && cur.status === "in") Qt.mqLastIn = { id: cur.id, name: cur.name };
    if (cur && Qt.mqCurSt === "left" && Qt.mqGoneAt && now - Qt.mqGoneAt >= Qt.mqGoneWarn && Qt.mqGoneWarned !== cur.id) {
      Qt.mqGoneWarned = Qt.mqSS("gwarn", cur.id);
      const nm2 = Qt.mqNm(cur.name);
      setTimeout(() => Qt.mqAlert(A.mq.tx("sayGone", { name: nm2 }), { noCard: true, tag: "gone" }), 0);
    }
    clearTimeout(Qt.mqGoneTm);
    if (cur && Qt.mqCurSt === "left" && Qt.mqGoneAt && (Qt.mqGoneWarned !== cur.id || now - Qt.mqGoneAt < Qt.mqGoneWarn))
      Qt.mqGoneTm = setTimeout(Qt.rerender, Math.max(500, Qt.mqGoneWarn - (now - Qt.mqGoneAt) + 200));
    if (cur && Qt.mqPrevSt === "left" && Qt.mqCurSt === "in" && cm && !cm.hold) {
      if (Qt.mqGoneWait === cur.id) Qt.mqGoneWait = Qt.mqSS("gwait", "");
      if (Qt.mqGoneWarned === cur.id) {
        Qt.mqGoneWarned = Qt.mqSS("gwarn", "");
        const nm2 = Qt.mqNm(cur.name);
        setTimeout(() => Qt.mqAlert(A.mq.tx("sayBack", { name: nm2 }), { tag: "back" }), 0);
      }
    }
    Qt.mqPrevSt = cur ? Qt.mqCurSt : "";
    if (Qt.mqCurSt === "left" && Qt.mqLeftPoll !== cur.id) {
      Qt.mqLeftPoll = cur.id;
      A.mq.poll(true);
    } else if (Qt.mqCurSt === "in") Qt.mqLeftPoll = "";
    const sure = cur && cur.zc ? A.mq.zoom.byCode(cur.zc, ppl) : null;
    if (sure && sure.hold && A.MENTOR_ROOM.autoAdmit !== false && Qt.mqAdm[sure.id] !== cur.id) {
      Qt.mqAdm[sure.id] = cur.id;
      A.mq.zoom.admit(sure.id).then(() => setTimeout(Qt.rerender, 600)).catch(() => {
        delete Qt.mqAdm[sure.id];
      });
    }
    const mqJust = A.mq.read(false).list.concat(A.mq.read(false).hist || []).filter((x) => x.room === Qt.mqHostRoom && x.status === "done" && x.endAt && now - x.endAt < 12e4);
    const justDone = (u) => mqJust.some((x) => x.zc ? A.mq.zoom.byCode(x.zc, [u]) : A.mq.zoom.match(x.name, [u]));
    const isCur = (u) => !!(cur && (cm && cm.id === u.id || cur.zc && A.mq.zoom.byCode(cur.zc, [u]) || Qt.mqOkU[u.id] === cur.id));
    const odd = ppl.filter((u) => !u.host && !isCur(u) && !justDone(u));
    Object.keys(Qt.mqOddT).forEach((k) => {
      const id = k.replace(/x$/, "");
      if (!odd.some((u) => String(u.id) === id)) delete Qt.mqOddT[k];
    });
    if (Qt.mqZ.st === "on" && Qt.mqZ.host && A.MENTOR_ROOM.autoKick !== false) {
      odd.forEach((u) => {
        Qt.mqOddT[u.id] = Qt.mqOddT[u.id] || now;
        if (now - Qt.mqOddT[u.id] > 2e4 && !Qt.mqOddT[u.id + "x"]) {
          Qt.mqOddT[u.id + "x"] = 1;
          A.mq.zoom.expel(u.id).then(() => Qt.mqAlert(A.mq.tx("sayKick", { name: Qt.mqNm(u.name) }), { tag: "odd", type: "warn" })).catch(() => {
            delete Qt.mqOddT[u.id + "x"];
          });
        }
      });
    }
    const nwOdd = odd.filter((u) => !Qt.mqOddSeen.split(",").includes(String(u.id)));
    if (nwOdd.length)
      Qt.mqAlert(
        A.mq.tx("sayOdd", {
          name: nwOdd.map((u) => Qt.mqNm(u.name)).join(", "),
          where: A.mq.tx(nwOdd.every((u) => u.hold) ? "whereHold" : "whereIn")
        }),
        { tag: "odd", type: "warn", long: true }
      );
    Qt.mqOddSeen = odd.map((u) => u.id).join();
    const pBtns = (u) => u.hold ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn sm", "data-a": "mqzadmit", "data-uid": u.id, children: "Cho vào phòng" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      u.muted ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqzmute", "data-uid": u.id, children: "Tắt mic" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqzexpel", "data-uid": u.id, "data-name": u.name, children: "Mời ra" })
    ] });
    const ctl = Qt.mqZ.st !== "on" || !Qt.mqZ.host || !(odd.length || ppl.some((u) => u.hold) || cur && cur.status === "in" && !cm) ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card mqh-ctl", "data-tour-at": "mqh-ctl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between gap-2 flex-wrap [&_h3]:m-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { children: [
          "Trong Zoom ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: ppl.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqzmuteall", children: "Tắt mic tất cả" })
      ] }),
      odd.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mx-0 mt-2 mb-0 px-3 py-2.5 rounded-10 bg-redT text-red text-[13.5px]", role: "alert", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: odd.map((u) => u.name).join(", ") }),
        chuoi` không khớp lượt nào${A.MENTOR_ROOM.autoKick !== false ? ", app sẽ tự mời ra sau 20 giây" : ""}. Nếu là học viên vào bằng tên khác, bấm Đúng học viên.`
      ] }) : null,
      cur && !cm ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "qtr-mute", children: [
        "Chưa thấy ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: cur.name }),
        " trong Zoom."
      ] }) : null,
      ppl.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqh-ppl [list-style:none] mx-0 mt-2 mb-0 p-0 flex flex-col gap-1.5", children: ppl.map((u, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: u.name }),
        u.hold ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "phòng chờ" })
        ] }) : cm && cm.id === u.id ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-grn", children: "đúng lượt" })
        ] }) : null,
        u.muted ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "tắt mic" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "qtr-ra", children: [
          odd.includes(u) && cur ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqzok", "data-uid": u.id, children: "Đúng học viên" }) : null,
          pBtns(u)
        ] })
      ] }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: "Chưa có ai khác trong cuộc họp." })
    ] });
    const N = A.mq.net(), ok = demo || N.net !== false;
    const ps = cur && A.mq.paused(cur);
    let left = cur && cur.status === "in" ? A.mq.turnLeft(cur) + (Qt.mqGoneAt ? !A.mq.api() ? now - Qt.mqGoneAt : cur.run ? Math.max(0, now - Math.max(Qt.mqGoneAt, +cur._rx || now)) : 0 : 0) : 0;
    if (cur && cur.status === "in" && Qt.mqGoneAt) {
      if (!Qt.mqFrz || Qt.mqFrz.id !== cur.id || Qt.mqFrz.at !== Qt.mqGoneAt) Qt.mqFrz = { id: cur.id, at: Qt.mqGoneAt, v: left };
      left = Qt.mqFrz.v;
    } else Qt.mqFrz = null;
    const goneLong = !!(cur && Qt.mqCurSt === "left" && Qt.mqGoneAt && now - Qt.mqGoneAt >= Qt.mqGoneWarn), gW = goneLong && Qt.mqGoneWait === cur.id;
    const goneBox = goneLong ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqs-gone order-10 flex-[1_1_100%] flex items-center gap-3 flex-wrap px-3 py-2.5 rounded-12 bg-ambT text-ink${gW ? " wait" : ""}`, role: gW ? "status" : "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-gone-ic flex-none w-8 h-8 rounded-[50%] grid place-items-center bg-card text-amb", "aria-hidden": "true", children: A.icon && A.icon[gW ? "timer" : "alert"] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon[gW ? "timer" : "alert"](18) }) : "!" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "flex-[1_1_220px] min-w-0 flex flex-col gap-0.25 [&_b]:text-15 [&_small]:text-13 [&_small]:text-mute", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: A.mq.tx(gW ? "goneWaitT" : "goneT", { name: Qt.mqNm(cur.name) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
          chuoi`${A.mq.tx("goneS")} · ${A.mq.tx("goneAway")} `,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { "data-mqaway": Qt.mqGoneAt, children: Qt.mqClock(now - Qt.mqGoneAt) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-gone-acts flex gap-2 flex-wrap max-600:w-full", children: [
        gW ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqgwait", "data-id": cur.id, children: A.mq.tx("goneWaitBtn") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn sm", "data-a": "mqgend", "data-room": r.id, "data-id": cur.id, children: A.mq.tx("sayGoneBtn") })
      ] })
    ] }) : null;
    const timer = !cur ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-clock idle", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Lượt hiện tại" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Chưa có ai" })
    ] }) : Qt.mqCurSt === "conn" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-clock call conn", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: A.mq.tx("hConn", { name: cur.name }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("b", { children: [
        A.mq.tx("hConnB"),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqh-zc-dots", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { children: "." }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { children: "." }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { children: "." })
        ] })
      ] })
    ] }) : Qt.mqCurSt === "left" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-clock pause", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: A.mq.tx(goneLong ? "hLeftLong" : "hLeft", { name: Qt.mqNm(cur.name) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: Qt.mqClock(left) })
    ] }) : cur.status === "call" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-clock call", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`Đang gọi ${cur.name}${cur.calls > 1 ? chuoi` (lần ${cur.calls}/${+C.maxCalls || 2})` : ""}, còn` }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("b", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { "data-mqcd": cur.callAt, children: Math.max(0, Math.ceil(((+C.callSecs || 30) * 1e3 - (now - cur.callAt)) / 1e3)) }),
        " giây"
      ] })
    ] }) : ps ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-clock pause", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`${cur.name} · ${cur.pz === "s" ? "chưa ở trong phòng, đồng hồ dừng" : "đang chờ bạn kết nối lại"}` }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: Qt.mqClock(left) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqs-clock${left < 0 ? " over" : left < (+C.warnMins || 1) * 6e4 ? " warn" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`${cur.name} trong phòng` }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { "data-mqleft": cur.id, children: Qt.mqClock(left) })
    ] });
    const zIn = demo || Qt.mqZ.st === "on" && !!Qt.mqZ.ok, need = !cur && next.length && !zIn && pz < 0 ? A.mq.tx("sayOpenRoom", { n: next.length }) : "";
    if (need) {
      if (!Qt.mqRing && now - Qt.mqRingOff > 6e4) {
        Qt.mqRingN = 0;
        Qt.mqRingAt = 0;
      }
      Qt.mqRing = need;
    } else {
      if (Qt.mqRing) {
        Qt.mqRingOff = now;
        Qt.mqHush();
      }
      Qt.mqRing = null;
    }
    if (!demo && (cur && now - Qt.MQ_BOOT < 3e4 || !cur && next.length && pz < 0) && !Qt.mqZ.st && !A.mq.tabOther("phong") && now - Qt.mqAutoZ > 6e4 && A.mq.dev().mic !== "block") {
      Qt.mqAutoZ = now;
      setTimeout(() => Qt.mqZOpen(!cur), 0);
    }
    if (cur && Qt.mqZ.auto) Qt.mqZ.auto = false;
    if (!demo && Qt.mqZ.auto && !cur && !next.length) {
      if (Qt.mqZ.st === "on" && Qt.mqZ.ok) {
        if (!Qt.mqZ.emptyAt) {
          Qt.mqZ.emptyAt = now;
          setTimeout(() => {
            if (Qt.mqZ.auto && Qt.mqZ.emptyAt) Qt.rerender();
          }, 5300);
        } else if (now - Qt.mqZ.emptyAt > 5e3)
          setTimeout(() => {
            if (!Qt.mqZ.auto || Qt.mqZ.st !== "on") return;
            A.mq.zoom.leave();
            if (Qt.mqZ.el) Qt.mqZ.el.remove();
            Qt.mqZ = { st: "", idle: 1 };
            Qt.mqAutoZ = 0;
            A.toast(A.mq.tx("sayAutoLeave"), { type: "info", key: "mq-autoleave" });
            Qt.rerender();
          }, 0);
      }
    } else if (Qt.mqZ.emptyAt) Qt.mqZ.emptyAt = 0;
    if (!demo && zIn && !cur && !next.length) {
      if (!Qt.mqIdleAt) Qt.mqIdleAt = now;
      else if (now - Qt.mqIdleAt > 3 * 6e4) {
        Qt.mqIdleAt = 0;
        setTimeout(() => {
          A.mq.zoom.leave();
          if (Qt.mqZ.el) Qt.mqZ.el.remove();
          Qt.mqZ = { st: "", idle: 1 };
          Qt.rerender();
        }, 0);
      }
    } else Qt.mqIdleAt = 0;
    const ring = need && !Qt.mqZ.st && !Qt.mqZ.err ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-ring", role: "alert", children: [
      A.icon && A.icon.bell ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.bell(20) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`${next.length} học viên đang chờ.` }),
        " App đang mở phòng Mentor cho bạn."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn pri", "data-a": "mqzopen", children: "Vào phòng Mentor" })
    ] }) : null;
    const snd = !demo && Qt.mqSnd === "block" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-ring snd", role: "alert", children: [
      A.icon && A.icon.bell ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.bell(20) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Trình duyệt đang tắt tiếng của trang." }),
        " App chưa gọi bạn bằng âm thanh được khi có học viên."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn pri", "data-a": "mqsnd", children: "Bật âm thanh" })
    ] }) : null;
    const pauseBtn = pz >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-btn ok", "data-a": "mqpause", "data-room": r.id, "data-on": "", children: [
      A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(17) }) : null,
      " ",
      A.mq.tx("bResume")
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-btn ghost", "data-a": "mqpause", "data-room": r.id, "data-on": "1", title: A.mq.tx("hBreak", { s: bS }), children: [
      A.icon && A.icon.timer ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.timer(17) }) : null,
      " ",
      A.mq.tx("bBreak", { s: bS })
    ] });
    const turnBtns = !cur ? pz >= 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "button",
        {
          className: chuoi`qtr-btn ${next.length && zIn ? "pri" : ""}`,
          "data-a": "mqnext",
          "data-room": r.id,
          disabled: !(next.length && zIn),
          title: zIn ? void 0 : "Chờ phòng Mentor mở xong rồi mới mời được",
          children: chuoi`Mời người kế tiếp${next.length ? chuoi` (${next.length})` : ""}`
        }
      ),
      next.length && !zIn ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "Phòng mở xong mới mời được" }) : null
    ] }) : cur.status === "call" ? Qt.mqCurSt === "conn" ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost", "data-a": "mqskip", "data-id": cur.id, children: "Bỏ lượt, mời người kế tiếp" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn pri", "data-a": "mqdone", "data-room": r.id, "data-next": "1", children: A.mq.tx("bDoneNext") }),
      pz >= 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-btn ghost", "data-a": "mqdone", "data-room": r.id, "data-brk": "1", children: [
        A.icon && A.icon.timer ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.timer(17) }) : null,
        " ",
        A.mq.tx("bDoneBreak", { s: bS })
      ] })
    ] });
    const bar = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: chuoi`mqc-bar sticky top-0 z-20 flex items-center gap-4 flex-wrap m-0 px-4 py-3 border border-line rounded-16 bg-card [box-shadow:0_6px_24px_rgba(18,21,28,.06)] max-900:static${cur && ok ? " co-luot" : ""}`, "data-tour-at": "mqh-room", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-id flex items-center gap-2.5 min-w-0 flex-[1_1_220px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av", "aria-hidden": "true", children: Qt.mpInit(L.by) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqc-rn flex flex-col min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: A.mq.roomLabel(r) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: chuoi`mqc-dot${ok ? " ok" : " bad"}`, "aria-hidden": "true" }),
            chuoi`${L.by} · ${ok ? pz >= 0 ? "đang tạm nghỉ" : "đang trực" : "mất kết nối, đang thử lại"}`
          ] })
        ] })
      ] }),
      !cur && pz >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-clock pause", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: A.mq.tx("hBreakC") }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("b", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { "data-mqbrk": L.pause, children: pz }),
          " giây"
        ] })
      ] }) : timer,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-acts flex gap-2 flex-wrap justify-end max-900:w-full max-900:[justify-content:stretch] items-center", "data-tour-at": "mqh-shift", children: [
        turnBtns,
        cur && pz < 0 ? null : pauseBtn,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "w-0.25 h-7 bg-line mx-0.5 my-0 max-900:hidden", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost danger", "data-a": "mqlive", "data-on": "", children: "Kết thúc ca" })
      ] }),
      goneBox,
      mqShiftBox()
    ] });
    const dk = A.dayKey(/* @__PURE__ */ new Date());
    const today = d.list.concat(d.hist).filter((e) => e.room === r.id && ["done", "skip"].includes(e.status) && A.dayKey(new Date(e.endAt || e.at)) === dk).sort((a, b) => (b.endAt || b.at) - (a.endAt || a.at));
    const pick = Qt.mqSel ? today.find((e) => e.id === Qt.mqSel) : null;
    if (!pick) Qt.mqSel = "";
    const sx = pick || cur || (last && last.status === "done" && now - (last.endAt || 0) < 30 * 6e4 ? last : null);
    const vk = sx ? cur && sx.id === cur.id ? Qt.mqCurSt === "left" ? "live left" : "live" : "past" : "";
    const mqStLabel = (e, callTx) => Qt.mqCurId === e.id && Qt.mqCurSt === "left" ? A.mq.tx("hLeftS") : Qt.mqCurId === e.id && Qt.mqCurSt === "conn" ? A.mq.tx("hConnB") : e.status === "in" ? "Đang trong phòng" : callTx;
    const vSt = (e) => cur && e.id === cur.id ? mqStLabel(e, "Đang gọi vào phòng") : (pick ? "Lượt đã xong lúc " : "Lượt vừa xong lúc ") + Qt.mqTime(e.endAt || e.at);
    const idh = (e, withBack) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-idh flex items-center gap-2.5 flex-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: chuoi`mp-av sm${vk === "live" ? " live" : vk === "live left" ? " off" : ""}`, "aria-hidden": "true", children: Qt.mpInit(e.name) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-idt flex-[1_1_180px] min-w-0 flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: e.name }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
          vSt(e),
          withBack && pick && cur ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " · ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: cur.name }),
            " ",
            Qt.mqCurSt === "left" ? A.mq.tx("hLeftS").toLowerCase() : "vẫn đang trong phòng"
          ] }) : null
        ] })
      ] }),
      withBack && pick ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqsel", "data-id": "", children: cur ? chuoi`Về ${cur.name}` : "Đóng" }) : null
    ] });
    const scol = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "qtr-card mqs-st", "data-tour-at": "mqh-student", children: sx ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react4.Fragment, { children: mqStudent(sx, "", "info", /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { className: "text-16 mx-0 mt-0 mb-2.5", children: "Hồ sơ học viên" })) }, sx.id) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h3", { children: "Học viên" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: "Chưa có học viên trong phòng." })
    ] }) });
    const todayRow = (e, live2) => {
      const lf = live2 && Qt.mqCurId === e.id && Qt.mqCurSt === "left";
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "button",
        {
          className: chuoi`mqs-trow${live2 ? " live" : ""}${lf ? " left" : ""}${sx && sx.id === e.id ? " on" : ""}`,
          "data-a": "mqsel",
          "data-id": live2 ? "" : e.id,
          "aria-current": sx && sx.id === e.id ? "true" : void 0,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: chuoi`mp-av sm${lf ? " off" : live2 ? " live" : ""}`, "aria-hidden": "true", children: Qt.mpInit(e.name) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-tx flex-1 min-w-0 flex flex-col", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: e.name }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
                live2 ? mqStLabel(e, "Đang gọi") : Qt.mqTime(e.endAt || e.at) + (e.status === "skip" ? " · " + A.mq.skipTx(e).toLowerCase() : (() => {
                  const u = e.used != null ? +e.used : e.inAt && e.endAt ? e.endAt - e.inAt : 0;
                  return u > 0 ? " · gặp " + Qt.mqClock(u) : "";
                })()),
                live2 || e.status === "skip" ? null : e.noteAt ? e.hw ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[color:var(--grnI,#166534)]", children: "đã ghi chú, giao bài" })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[color:var(--grnI,#166534)]", children: "đã ghi chú" })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-amb font-semibold", children: "chưa ghi chú" })
                ] }),
                e.rate ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " · ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-amb tracking-[1px]", children: Qt.mqStars(e.rate) })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "not-italic text-12 text-mute [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] overflow-hidden mt-0.25", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.qHTML(e.text, 90) }) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-tgo ml-auto flex-none text-mute opacity-55 [transition:opacity_.15s,transform_.15s]", "aria-hidden": "true", children: A.icon && A.icon.next ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.next(16) }) : null })
          ]
        }
      ) });
    };
    const tHint = today.length && !Qt.mqTHint0;
    const todayList = today.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      tHint ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "flex items-center gap-1.5 mx-0 -mt-1 mb-2 text-13 text-ink2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-thint-i", "aria-hidden": "true", children: A.icon && A.icon.next ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.next(16) }) : null }),
        "Bấm một lượt để xem lại hồ sơ và ghi chú"
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqs-today [list-style:none] m-0 p-0 flex flex-col gap-0.5 max-h-[min(calc(46vh_*_var(--vf,1)),380px)] overflow-auto", children: today.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react4.Fragment, { children: todayRow(e) }, iK)) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: "Chưa có lượt nào hôm nay. Học viên bạn gặp sẽ hiện ở đây để mở lại ghi chú, giao bài." });
    const oRoom = (y) => {
      const Ly = A.mq.liveBy(y.id), xy = d.list.find((e) => e.room === y.id && ["in", "call"].includes(e.status));
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { className: Ly ? "on" : "", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqc-dot", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`${A.mq.roomLabel(y)}:` }),
          " ",
          Ly ? Ly.by + " đang trực" + (xy ? " · " + xy.name + (xy.status === "in" ? " trong phòng" : " đang được gọi") : Ly.pause ? " · giải lao" : "") : "chưa có Mentor"
        ] }),
        !Qt.PORTAL && Ly && !Ly.mine ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm danger", "data-a": "mqkick", "data-room": y.id, "data-by": Ly.by, children: "Mời ra và khóa" }) : null
      ] });
    };
    const others = R.filter((y) => y.id !== r.id), oRooms = others.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqs-orooms [list-style:none] mx-0 mt-0 mb-2.5 px-0 pt-0 pb-2.5 [border-bottom:1px_solid_var(--line)] flex flex-col gap-1 text-13 text-mute [&_li]:flex [&_li]:items-center [&_li]:gap-2", "data-tour-at": "mqh-rooms", children: others.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react4.Fragment, { children: oRoom(x) }, iK)) }) : null;
    const asksN = (d.asks || []).filter((a) => a.status === "new").length;
    const nx0 = next[0], oShort = others.map((y) => {
      const Ly = A.mq.liveBy(y.id), n = wait.filter((e) => e.want === y.id).length;
      return `${A.mq.roomLabel(y)}: ${Ly ? Ly.by : "chưa có Mentor"}${n ? " · " + n + " chờ" : ""}`;
    }).join(" · ");
    const qstrip = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: chuoi`mqs-qs border border-line rounded-16 bg-card px-4 py-2 [box-shadow:0_6px_18px_rgba(18,21,28,.06)]${Qt.mqQOpen ? " open" : ""}${next.length ? " has" : ""}`, "data-tour-at": "mqh-next", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center gap-3 flex-wrap min-h-9 max-640:gap-2", children: [
        next.length || cur ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "inline-flex items-center gap-1.5 whitespace-nowrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Hàng chờ" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "0" })
        ] }),
        next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          Qt.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-qs-av inline-flex", "aria-hidden": "true", children: [
            next.slice(0, 4).map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: chuoi`mp-av sm${i ? "" : " first"}`, "data-id": e.id, children: String(e.name || "").trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase() }, i)),
            next.length > 4 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av sm bg-[color:var(--bg2,#F1F2F5)] text-[color:var(--ink2,#5b5f6b)]", children: chuoi`+${next.length - 4}` }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-qs-t text-14 min-w-0 max-640:flex-[1_1_100%] max-640:order-4 max-640:text-[13.5px]", children: [
            "Tiếp theo: ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: nx0.name }),
            chuoi` · chờ ${Math.floor((now - nx0.at) / 6e4)} phút`
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-qs-t text-14 min-w-0 max-640:flex-[1_1_100%] max-640:order-4 max-640:text-[13.5px] qtr-mute", children: "Chưa có ai chờ" }),
        oShort && !Qt.mqQOpen ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-13 max-640:[flex-basis:100%] max-640:order-5 max-640:text-[12.5px] qtr-mute", "data-tour-at": "mqh-rooms", children: oShort }) : null,
        asksN ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "[border:0] bg-ambT text-amb text-13 font-semibold px-2.5 py-1 rounded-full cursor-pointer hover:underline", "data-a": "mqasks", children: chuoi`${asksN} tin nhắn hỏi chờ trả lời` }) : null,
        others.length && !Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm ml-auto", "data-a": "mqqopen", "aria-expanded": Qt.mqQOpen, children: Qt.mqQOpen ? "Thu gọn" : "Các phòng" }) : null
      ] }),
      Qt.mqQOpen && others.length && !Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "[border-top:1px_solid_var(--line)] mt-2 pt-2.5 max-h-80 overflow-auto", children: oRooms }) : null
    ] });
    const qRow = (e, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-trow cursor-default hover:[background:none]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mp-av sm", "aria-hidden": "true", children: Qt.mpInit(e.name) }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqs-tx flex-1 min-w-0 flex flex-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: e.name }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("small", { children: [
          chuoi`${i === 0 ? "Tiếp theo · " : ""}chờ ${Math.floor((now - e.at) / 6e4)} phút${A.mq.turnsOf(e).length ? chuoi` · đã gặp ${A.mq.turnsOf(e).filter((t) => t.status === "done").length} lần` : " · lần đầu"}`,
          e.back ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " · ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-amb font-semibold", children: "giữ chỗ" })
          ] }) : null,
          e.skill && e.skill !== "Chung" ? chuoi` · ${e.skill}` : ""
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "not-italic text-12 text-mute [display:-webkit-box] [-webkit-line-clamp:1] [-webkit-box-orient:vertical] overflow-hidden mt-0.25", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.qHTML(e.text, 90) }) })
      ] })
    ] }) });
    const wcol = cur || next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card mqs-q mqs-wq", "data-tour-at": "mqh-queue", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { className: "flex items-center gap-1.5 mx-0 mt-0 mb-2.5 text-15", children: [
        "Hàng chờ",
        next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", title: "Số người đang chờ", children: next.length })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("ul", { className: "mqs-today [list-style:none] m-0 p-0 flex flex-col gap-0.5 max-h-[min(calc(46vh_*_var(--vf,1)),380px)] overflow-auto", children: [
        cur ? todayRow(cur, 1) : null,
        next.slice(0, 20).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react4.Fragment, { children: qRow(x, iK) }, x.id))
      ] }),
      next.length > 20 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqs-wq-0", children: A.mq.tx("wqMore", { n: next.length - 20 }) }) : null,
      !next.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mqs-wq-0", children: A.mq.tx("wqEmpty") }) : null
    ] }) : null;
    const qcol = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card mqs-q", "data-tour-at": "mqh-today", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { className: "flex items-center gap-1.5 mx-0 mt-0 mb-2.5 text-15", children: [
        "Hôm nay ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: today.length })
      ] }),
      todayList
    ] });
    const grip = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "div",
      {
        className: "l-grip",
        "data-grip": "mq",
        role: "separator",
        "aria-orientation": "vertical",
        tabIndex: 0,
        "aria-label": "Bấm để thu gọn hoặc mở cột bên phải, kéo để đổi độ rộng",
        title: "Bấm để thu gọn/mở · kéo để đổi độ rộng",
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", {})
      }
    );
    const idle = !demo && !cur && !next.length && !zIn && pz < 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqc-ring idle", role: "status", children: [
      A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(20) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Bạn đang trực." }),
        " ",
        A.mq.tx("mOnDuty")
      ] })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex gap-5.5 items-start max-900:flex-col", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-main flex-[1_1_auto] min-w-0 flex flex-col gap-3 max-900:w-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-z min-w-0", "data-tour-at": "mqh-zoom", children: zoom }),
        snd,
        ring,
        bar,
        idle,
        qstrip,
        zoomPhu ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "border border-line rounded-16 bg-card px-4 py-2.5", children: zoomPhu }) : null,
        ctl,
        sx ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: chuoi`qtr-card mqs-notec m-0 mqs-v mqs-v-${vk}`, "data-tour-at": "mqh-note", children: [
          idh(sx, 1),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react4.Fragment, { children: mqStudent(sx, "", "form") }, sx.id)
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("aside", { className: "mqs-side relative flex-[0_0_var(--mqsw,400px)] w-[var(--mqsw,400px)] min-w-0 flex flex-col gap-4 max-900:[flex-basis:auto] max-900:w-full", children: [
        grip,
        wcol ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          wcol,
          sx ? scol : null,
          qcol
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          qcol,
          sx ? scol : null
        ] })
      ] })
    ] }) });
  }
  function mqSaveBtn(e, D) {
    return !Qt.mqLive(e) ? D.dirty || !e.noteAt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      D.dirty && Qt.mqDkOk["n:" + e.id] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "inline-flex items-center gap-1.25 text-[12.5px] qtr-mute", children: A.mq.tx("mpDraft") }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: chuoi`qtr-btn ${D.dirty ? "pri" : "ghost"} sm`, "data-a": "mqnsave", "data-id": e.id, children: "Lưu" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "inline-flex items-center gap-1.25 text-[12.5px] qtr-mute", children: [
      A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(14) }) : null,
      " Đã lưu"
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "inline-flex items-center gap-1.25 text-[12.5px] qtr-mute", role: "status", children: D.bad ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Chưa lưu: link tài liệu phải bắt đầu bằng https://" }) : D.fail ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Chưa lưu được, đang thử lại…" }) : D.dirty || D.wait ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Đang lưu…" }) : e.noteAt ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(14) }) : null,
      chuoi` Đã lưu lúc ${Qt.mqTime(e.noteAt)}`
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Tự lưu khi bạn ghi" }) });
  }
  function mqTypesHTML(P) {
    const L = P && P.wt || [];
    if (!L.length)
      return P && (P.weak || []).length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqp-weak flex flex-wrap gap-1.5 mb-2", children: (P.weak || []).map((w, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: w }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: "Chưa làm câu Đọc, Nghe nào trong Luyện tập nên chưa có số liệu." });
    const ok = L.filter((w) => w[3] && w[2]).sort((a, b) => a[1] / a[2] - b[1] / b[2]), few = L.length - ok.length, tm = A.typeMin && A.typeMin() || 5;
    const row = (w) => {
      const M2 = Qt.MQT()[w[0]] || { name: w[0] }, p = Math.round(w[1] / w[2] * 100), cls = p >= 80 ? "hi" : p >= 50 ? "mid" : "lo";
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqw-row grid gap-2 items-center text-13 px-0 py-0.75 grid-cols-[minmax(0,1.2fr)_minmax(48px,1fr)_40px] [&>span:first-child]:min-w-0 [&>span:first-child]:wrap-anywhere", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
          M2.name,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`${M2.skill === "listening" ? "Nghe" : "Đọc"} · đúng ${w[1]}/${w[2]} câu` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqw-bar h-1.75 rounded-full bg-soft2 overflow-hidden [&_i]:block [&_i]:h-full [&_i]:rounded-full", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: cls, style: css(chuoi`width:${p}%`) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`${p}%` })
      ] });
    };
    const W2 = Qt.mqWeakest(P), M = W2 && Qt.MQT()[W2[0]], hw = (P.hw || [])[0];
    const sug = W2 && M && M.tip ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqw-sug mx-0 mt-2.5 mb-0 px-3 py-2.5 rounded-10 bg-soft2 text-13 leading-[1.5]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`Mẹo nên nhắc (${M.name}):` }),
      " ",
      M.tip
    ] }) : null;
    const hwH = hw ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqw-hw mx-0 mt-2 mb-0 text-13", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Bài giao gần nhất:" }),
      chuoi` ${(Qt.MQT()[hw.t] || {}).name || hw.t} ${hw.n} câu · `,
      hw.res ? chuoi`đã làm, đúng ${hw.res.r}/${hw.res.n}${hw.b != null ? chuoi` (trước ${hw.b}%)` : ""}` : hw.due && hw.due < A.dayKey(/* @__PURE__ */ new Date()) ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-red", children: "quá hạn" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "chưa làm" })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      ok.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "flex flex-col gap-0.5", children: ok.slice(0, 4).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react4.Fragment, { children: row(x) }, iK)) }) : null,
      ok.length > 4 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mx-0 mt-2 mb-0 text-12", children: chuoi`Còn ${ok.length - 4} dạng tốt hơn.` }) : null,
      few ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mx-0 mt-2 mb-0 text-12", children: chuoi`${few} dạng chưa đủ ${tm} câu để đánh giá.` }) : null,
      sug,
      hwH
    ] });
  }
  function mqHwForm(e, D) {
    const T = Object.keys(Qt.MQT()), h = D.hw, nm = (t) => (Qt.MQT()[t] || {}).name || t, dm = (d) => d ? d.slice(8, 10) + "/" + d.slice(5, 7) : "";
    const lab = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-13 font-semibold text-mute", children: "Bài luyện" });
    if (!h) {
      const W2 = ((e.prof || {}).wt || []).filter((w) => w[2] && w[3] && w[1] / w[2] < 0.8).sort((a, b) => a[1] / a[2] - b[1] / b[2]).slice(0, 1);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-f mqs-hw mqs-hwr flex flex-row items-center gap-2.5 flex-wrap p-0 [border:0] [background:none] text-left", children: [
        lab,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-chips mqs-hwq mx-0 mt-0.5 mb-0 gap-1.5", children: [
          W2.map((w, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "button",
            {
              className: "qtr-chip",
              "data-a": "mqhwgo",
              "data-id": e.id,
              "data-t": w[0],
              title: "Dạng yếu nhất. Bấm là giao luôn, hạn 3 ngày; muốn đổi số câu, hạn thì bấm Sửa sau khi giao",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.plus }),
                chuoi` Giao ${Math.min(10, Qt.mqTypeAvail(w[0]) || 10)} câu ${nm(w[0])} `,
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`${Math.round(w[1] / w[2] * 100)}%` })
              ]
            },
            iK
          )),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqhw", "data-id": e.id, "data-t": "", children: W2.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children: "Dạng khác" }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.plus }),
            " Giao bài luyện"
          ] }) })
        ] })
      ] });
    }
    const sv = e.hw && !D.hwEdit && e.hw.t === h.t && +e.hw.n === +h.n && (e.hw.due || "") === (h.due || "") && (e.hw.msg || "") === (h.msg || "");
    if (sv)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-f mqs-hw mqs-hwr flex flex-row items-center gap-2.5 flex-wrap p-0 [border:0] [background:none] text-left", children: [
        lab,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-hwdone flex items-center gap-2.5 flex-wrap [&>svg]:text-grn [&>svg]:flex-none [&>span]:flex-[1_1_0] [&>span]:min-w-35", children: [
          A.icon && A.icon.check ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.icon.check(18) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`Đã giao ${+h.n} câu ${nm(h.t)}` }),
            h.due ? chuoi` · hạn ${dm(h.due)}` : "",
            h.msg ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "qtr-mute", children: chuoi`“${h.msg}”` })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqhwedit", "data-id": e.id, children: "Sửa" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm danger", "data-a": "mqhwx", "data-id": e.id, children: "Bỏ" })
        ] })
      ] });
    const av = Qt.mqTypeAvail(h.t);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-f mqs-hw", children: [
      lab,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-hw-g grid grid-cols-[1.4fr_.6fr_1fr] gap-2 max-640:grid-cols-[1fr_1fr] [&_label]:flex [&_label]:flex-col [&_label]:gap-0.75 max-640:[&_label:first-child]:col-span-full", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("label", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Dạng câu" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Chon, { className: "qtr-in", "data-mqhw": "t", "data-id": e.id, children: T.map((t, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: t, selected: !!(t === h.t), children: chuoi`${Qt.MQT()[t].name} (${Qt.MQT()[t].skill === "listening" ? "Nghe" : "Đọc"})` }, iK)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("label", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: chuoi`Số câu${av ? chuoi` (kho có ${av})` : ""}` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { className: "qtr-in", type: "number", min: "1", max: "30", "data-mqhw": "n", "data-id": e.id, value: +h.n || 10 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("label", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "Hạn làm" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { className: "qtr-in", type: "date", "data-mqhw": "due", "data-id": e.id, value: h.due || "" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        O,
        {
          className: "qtr-in",
          "data-mqhw": "msg",
          "data-id": e.id,
          maxLength: 300,
          value: h.msg || "",
          placeholder: "Lời dặn kèm bài (không bắt buộc), vd. Nghe hết lượt nói thứ hai rồi mới chọn"
        }
      ),
      av && +h.n > av ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: chuoi`Kho câu dạng này có ${av} câu, học viên sẽ làm đủ ${av} câu (câu chưa làm trước).` }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-ra", style: css("justify-content:flex-start"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn pri sm", "data-a": "mqhwgo", "data-id": e.id, children: e.hw ? "Lưu bài đã sửa" : "Giao bài" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mqhwx", "data-id": e.id, children: e.hw ? "Bỏ bài luyện" : "Thôi" })
      ] })
    ] });
  }
  function mqQBox(e) {
    const qh = A.mq.qHTML(e.text), q = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: qh }), real = qh.indexOf("mq-noq") < 0, ch = A.mq.ctxHTML(e.ctx, "qtr"), ctx = ch ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: ch }) : null, fh = Qt.mqFiles(e.files), fl = fh ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: fh }) : null;
    const sk = e.skill && e.skill !== A.mq.tx("skillAny") && e.skill !== "Câu hỏi" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: e.skill }),
      " "
    ] }) : null;
    if (!real && !ctx && !fl)
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "mqs-noq mx-0 mt-0 mb-3 text-13 text-mute", children: [
        sk,
        q
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-qbox bg-[color:var(--bg,#f8fafc)] border border-line rounded-12 px-3 py-2.5 leading-[1.5] mb-2.5 text-14", children: [
      sk,
      q,
      fl,
      ctx
    ] });
  }
  function mqStudent(e, label, mode, head2) {
    const C = A.mq.cfg(), P = e.prof || null, prev = A.mq.turnsOf(e).filter((t) => ["done", "skip"].includes(t.status)), asks = A.mq.asksOf(e), D = Qt.mqDraft(e);
    const RL = C.rateLabels || [], TG = C.noteTags || [];
    const X = A.mq.tx;
    const prof = P ? (() => {
      const pg = Math.max(0, Math.min(100, +P.prog || 0));
      const m = P.muc, muc = m && m.ex ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqp-goal flex flex-col gap-0.5 mb-3 text-16", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: m.g ? X("pGoal", { s: m.ex + " " + m.g }) : X("pGoal0", { s: m.ex }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: [
          m.d ? X("pExam", {
            d: m.d.slice(8, 10) + "/" + m.d.slice(5, 7),
            n: Math.max(0, Math.round((Date.parse(m.d) - Date.parse(A.mq.vday())) / 864e5))
          }) : X("pExam0"),
          m.sp ? X("pPace", { s: String(m.sp).toLowerCase() }) : ""
        ].filter(Boolean).join(" · ") })
      ] }) : null;
      const crs = P.course ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqp-crs flex flex-col gap-1.25 mb-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex justify-between items-baseline gap-2 text-14 [&_span]:text-13 [&_span]:text-mute [&_span]:[font-variant-numeric:tabular-nums]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: P.course }),
          pg ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: chuoi`${pg}%` }) : null
        ] }),
        pg ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqw-bar h-1.75 rounded-full bg-soft2 overflow-hidden [&_i]:block [&_i]:h-full [&_i]:rounded-full", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { style: css(chuoi`width:${pg}%`) }) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: P.last ? X("pLast", { s: P.last }) : X("pNoLesson") })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mx-0 mt-0 mb-2.5 text-13", children: X("pNoCourse") });
      const oddsOn = P.odds || P.vs !== 0;
      const tile = (l, v) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: l }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: v })
      ] });
      const tiles = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mqp-tiles grid grid-cols-[1fr_1fr] gap-2 mb-3${oddsOn ? "" : " one"}`, children: [
        oddsOn ? tile(X("pOdds"), P.odds ? P.odds : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: P.ow ? X("pOddsWait", { n: P.ow }) : X("pOddsNone") })) : null,
        tile(X("pStreak"), P.streak ? X("pStreakN", { n: +P.streak }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: X("pStreak0") }))
      ] });
      const T = P.tests || [], f1 = (v) => Number.isFinite(+v) ? (+v).toFixed(1) : String(v);
      const tests = T.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqp-tests [list-style:none] mx-0 mt-0 mb-2 p-0 flex flex-col", children: T.map((t, iK) => {
        const x = Qt.mqTestLabel(t), dd = t.d ? String(t.d).slice(8, 10) + "/" + String(t.d).slice(5, 7) : "";
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "font-semibold min-w-13 whitespace-nowrap", children: x.k }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "text-mute text-[12.5px] whitespace-nowrap overflow-hidden text-ellipsis", title: t.n || "", children: [
            x.n,
            dd ? chuoi` · ${dd}` : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "mqp-sc whitespace-nowrap", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: f1(t.s) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: "/10" })
          ] })
        ] }, iK);
      }) }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mx-0 mt-0 mb-2.5 text-13", children: X("pNoTests") });
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        muc,
        crs,
        tiles,
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5", children: X("pTests") }),
        tests
      ] });
    })() : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mx-0 mt-0 mb-2.5 text-13", children: X("pOld") });
    const prevH = prev.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: "mqs-prev mx-0 mt-1.5 mb-0 pl-4.5 flex flex-col gap-2 text-14 leading-[1.45]", children: prev.slice(0, 3).map((t, iK) => {
        const qh = A.mq.qHTML(t.text, 90), q = /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: qh }), real = qh.indexOf("mq-noq") < 0;
        return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: Qt.mqTime(t.endAt || t.at) }),
          t.rate ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-amb tracking-[1px]", title: RL[t.rate - 1] || "", children: Qt.mqStars(t.rate) })
          ] }) : null,
          (t.tags || []).map((g, iK2) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_react4.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: g })
          ] }, iK2)),
          real ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
            q
          ] }) : null,
          t.note ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Ghi chú:" }),
            " ",
            t.note
          ] }) : null,
          t.tip ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: "Đã dặn:" }),
            " ",
            t.tip
          ] }) : null,
          !real && !t.note && !t.tip && !t.rate ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "· chưa ghi chú" })
          ] }) : null
        ] }, iK);
      }) }),
      prev.length > 3 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute mx-0 mt-2 mb-0 text-12", children: chuoi`Và ${prev.length - 3} lượt trước nữa.` }) : null
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: A.mq.tx("pFirst") });
    const asksH = asks.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { className: "qtr-mute", children: [
      chuoi`${asks.length} tin nhắn hỏi Mentor, gần nhất: “${String(asks[0].text || "").slice(0, 100)}”`,
      asks[0].status === "new" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "chờ trả lời" })
      ] }) : null
    ] }) : null;
    const nt = Qt.mqNTab === "tip" ? "tip" : "note";
    const form3 = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-note [border-top:1px_solid_var(--line)] pt-1 flex flex-col gap-2.5", "data-mqnid": e.id, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-nh flex items-center justify-between gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { children: "Ghi chú lượt" }),
        mqSaveBtn(e, D)
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-nrow flex items-start gap-3 max-640:flex-col max-640:gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-nl flex-none w-24 text-13 font-semibold text-mute pt-1.25 max-640:w-auto max-640:p-0", children: "Mức hiểu bài" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "seg mqs-seg flex-wrap [border:0] max-640:grid max-640:grid-cols-[repeat(5,1fr)] max-640:w-full max-640:gap-1", role: "group", "aria-label": "Mức hiểu bài", children: [1, 2, 3, 4, 5].map((n, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", "data-a": "mqnrate", "data-id": e.id, "data-n": n, "aria-pressed": D.rate === n, title: RL[n - 1] || "", children: RL[n - 1] || String(n) }, iK)) })
      ] }),
      TG.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-nrow flex items-start gap-3 max-640:flex-col max-640:gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-nl flex-none w-24 text-13 font-semibold text-mute pt-1.25 max-640:w-auto max-640:p-0", children: "Nhãn" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-chips", role: "group", "aria-label": "Nhãn", children: TG.map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-chip sm", "data-a": "mqntag", "data-id": e.id, "data-tag": g, "aria-pressed": D.tags.includes(g), children: g }, iK)) })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-comp border border-line rounded-12 overflow-hidden", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqs-ctabs flex [border-bottom:1px_solid_var(--line)] bg-soft2", role: "tablist", children: [
          ["note", "Ghi chú riêng", "chỉ Mentor thấy"],
          ["tip", "Lời dặn học viên", "hiện trong app"]
        ].map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { role: "tab", "data-a": "mqntab", "data-t": x[0], "aria-selected": nt === x[0], children: [
          x[1],
          D[x[0]] && nt !== x[0] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("i", { className: "inline-block w-1.75 h-1.75 rounded-[50%] bg-red align-middle ml-1", "aria-label": "đã có nội dung" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: x[2] })
        ] }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          OVan,
          {
            className: "qtr-in",
            rows: 3,
            "data-mqn": nt,
            "data-id": e.id,
            "aria-label": nt === "note" ? "Ghi chú riêng" : "Lời dặn gửi học viên",
            placeholder: nt === "note" ? "Bạn ấy hỏi gì, đã hướng dẫn gì, cần theo dõi gì" : "Ví dụ: luyện 2 bài Part 3 mỗi ngày, ghi từ khóa",
            value: D[nt]
          }
        ),
        nt === "tip" && (C.noteTpl || []).length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqs-cfoot px-2.5 py-1.5 [border-top:1px_solid_var(--line)]", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Chon, { className: "qtr-in mqs-pick mt-1.5 max-w-full", "data-mqntpl": "", "data-id": e.id, "aria-label": "Chèn mẫu lời dặn", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: "", children: "Chèn mẫu lời dặn…" }),
          C.noteTpl.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: i, children: String(t).slice(0, 90) }, i))
        ] }) }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mqs-send flex [border-top:1px_solid_var(--line)] pt-3 flex-row flex-wrap items-center gap-y-2.5 gap-x-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "mqs-nl flex-none w-24 text-13 font-semibold text-mute pt-1.25 max-640:w-auto max-640:p-0", children: "Gửi kèm cho học viên" }),
        mqHwForm(e, D),
        D.docs.map((z, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-ra mqs-doc flex-nowrap mb-1.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { className: "qtr-in", "data-mqn": "doc-t", "data-i": i, "data-id": e.id, value: z.t, placeholder: "Tên tài liệu", "aria-label": "Tên tài liệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(O, { className: "qtr-in", "data-mqn": "doc-u", "data-i": i, "data-id": e.id, value: z.u, placeholder: "https://…", "aria-label": "Link tài liệu" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-ib danger", "data-a": "mqndocrm", "data-id": e.id, "data-i": i, "aria-label": "Bỏ tài liệu", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.trash }) })
        ] }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-ra mqs-sacts justify-start items-center", children: (C.docLib || []).length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Chon, { className: "qtr-in mqs-pick mt-1.5 max-w-full", "data-mqnlib": "", "data-id": e.id, "aria-label": "Gửi tài liệu", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: "", children: chuoi`${Qt.IC.plus ? "+ " : ""}Gửi tài liệu…` }),
          C.docLib.map((z, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: i, children: z.t || z.u }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Muc, { value: "link", children: "Dán link khác…" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-btn ghost sm", "data-a": "mqndoc", "data-id": e.id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.plus }),
          " Gửi tài liệu (link)"
        ] }) })
      ] })
    ] });
    if (mode === "form") return form3;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
      head2 || /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("h3", { children: [
        label ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: chuoi`${label}:` }),
          " "
        ] }) : null,
        e.name,
        e.status === "in" ? Qt.mqCurId === e.id && Qt.mqCurSt === "left" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: A.mq.tx("hLeftS") })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-grn", children: "Trong phòng" })
        ] }) : e.status === "call" ? Qt.mqCurId === e.id && Qt.mqCurSt === "conn" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: A.mq.tx("hConnB") })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag er-t-amb", children: "Đang gọi" })
        ] }) : null
      ] }),
      mqQBox(e),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0", children: prof }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5", children: A.mq.tx("pTypes") }),
        mqTypesHTML(P || {})
      ] }),
      prev.length ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("details", { className: "mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0 mqp-more [&>summary]:cursor-pointer [&>summary]:[list-style:none] [&>summary]:m-0 [&:not([open])>summary]:mb-0", open: true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("summary", { className: "mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5", children: [
          A.mq.tx("pPrev"),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: prev.length }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.chev })
        ] }),
        prevH,
        asksH
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "mqp-sec [border-top:1px_solid_var(--line)] px-0 pt-3 pb-0.5 last:pb-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h4", { className: "mqp-h mx-0 mt-0 mb-2 text-[12.5px] font-semibold text-mute flex items-center gap-1.5", children: A.mq.tx("pPrev") }),
        prevH,
        asksH
      ] }),
      mode === "info" ? null : form3
    ] });
  }
  function mentorQ() {
    if (!A.mq) return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: "Thiếu src/js/mentorq.js" });
    if (!Qt.PORTAL) return mqWatch();
    if (A.mq.api()) {
      A.mq.poll();
      Qt.mqCfgSync();
    }
    const d = A.mq.read(false), C = A.mq.cfg(), S = A.mq.nowSlot(), N = A.mq.nextSlot(), T = A.mq.turnMs(), now = Date.now();
    const wait = d.list.filter((e) => e.status === "wait").sort((a, b) => a.at - b.at), asks = d.asks.slice().reverse(), nNew = asks.filter((a) => a.status === "new").length;
    const PW = A.pager("mq-wait", wait, { admin: true });
    const PA2 = A.pager(
      "mq-asks",
      asks.filter((a) => Qt.mqAsk === "all" || a.status === Qt.mqAsk),
      { admin: true, key: Qt.mqAsk }
    );
    Qt.mqSig = Qt.mqSigNow();
    if (A.mq.hb() && Qt.mqSeenW) {
      const nw = wait.filter((e) => !Qt.mqSeenW.includes(e.id));
      if (nw.length) {
        const t = A.mq.tx("sayNew", { name: nw.map((e) => e.name).join(", ") });
        Qt.mqNewT = t;
        Qt.mqNewIds = nw.map((e) => e.id);
        setTimeout(() => Qt.mqAlert(t, { tag: "new" }), 0);
      }
    }
    if (A.mq.hb() && Qt.mqSeenW) {
      const gone = d.list.filter((e) => Qt.mqSeenW.includes(e.id) && e.status === "left" && e.endWhy === "self");
      if (gone.length) {
        const t = A.mq.tx("sayLeftQ", { name: gone.map((e) => e.name).join(", ") });
        setTimeout(() => {
          if (Qt.mqNewT && Qt.mqNewIds.every((id) => gone.some((g) => g.id === id)) && A.toastClose) {
            A.toastClose("mq-new-" + Qt.mqNewT);
            Qt.mqNewT = "";
          }
          A.toast(t, { type: "info", key: "mq-leftq" });
        }, 0);
      }
    }
    Qt.mqSeenW = wait.map((e) => e.id);
    if (!Qt.PORTAL && A.mq.api() && A.mq.srv() === "ok") Qt.teamLoad();
    const host = mqHostBlock(d);
    if (Qt.PORTAL) Qt.mpLoad();
    const iss = !Qt.PORTAL ? Qt.TEAMISS.filter((x) => x.st !== "done").length : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: chuoi`mq-all${Qt.mqMsg() ? chuoi` msg${A.mq.hb() ? " duty" : ""}` : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: chuoi`qtr-ph mb-1${A.mq.hb() && !Qt.mqMsg() ? " vh" : ""}`, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { children: Qt.mqMsg() ? "Tin nhắn hỏi" : "Điều hành buổi" }),
        Qt.mqMsg() ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "qtr-mute", children: "Câu hỏi học viên nhắn. Bạn trả lời xong, học viên thấy ngay trong app." }) : null
      ] }) }),
      !Qt.PORTAL ? mqServer() : A.mq.hb() ? null : mpConn(),
      iss ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("section", { className: "qtr-card mqh-held", role: "status", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("p", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: chuoi`${iss} sự cố Mentor báo chưa xử lý.` }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("a", { href: Qt.secHref("mtiss"), children: "Xem ở Sự cố Mentor báo" })
      ] }) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "mqh-wrap", children: host }),
      Qt.PORTAL && A.mq.hb() ? mpConn() : null,
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "mq-askg", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "qtr-h2 text-18 mx-0 mt-5.5 mb-2.5 mq-asks-h scroll-mt-6", children: "Tin nhắn hỏi Mentor" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc câu hỏi", children: [
          ["new", "Chờ trả lời", nNew],
          ["ans", "Đã trả lời", asks.filter((a) => a.status === "ans").length],
          ["all", "Tất cả", asks.length]
        ].map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("button", { className: "qtr-chip", "data-a": "mqaf", "data-f": x[0], "aria-pressed": Qt.mqAsk === x[0], children: [
          x[1],
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { children: x[2] })
        ] }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card flush", "data-pgl": "mq-asks", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("table", { className: "qtr-tbl", "data-tour-at": "mq-asks", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Gửi lúc" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Học viên" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Câu hỏi" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Trả lời" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tbody", { children: rong(
              PA2.rows.map((a, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { className: "qtr-nowrap", children: [
                  Qt.mqTime(a.at),
                  a.from === "queue" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "từ hàng chờ khi hết ca" })
                  ] }) : a.from === "lesson" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "từ nút Hỏi Mentor trong bài" })
                  ] }) : a.from === "note" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "từ sổ hỏi giáo viên cũ" })
                  ] }) : null,
                  a.trial ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "hỏi thử miễn phí" })
                  ] }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: a.name }) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: a.skill || "" }),
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.qHTML(a.text) }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.mqFiles(a.files) }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.ctxHTML(a.ctx, "qtr") }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.threadHTML(a, true) }),
                  a.status === "off" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "Học viên đã rút lại" })
                  ] }) : null
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { className: "w-[42%] min-w-[min(380px,72vw)] [&_textarea]:min-h-30 [&_textarea]:resize-y [&_textarea]:[field-sizing:content] [&_textarea]:max-h-[420px]", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                    OVan,
                    {
                      className: "qtr-in",
                      rows: 5,
                      "data-mqans": a.id,
                      "aria-label": chuoi`Câu trả lời cho ${a.name}`,
                      placeholder: "Gõ câu trả lời, học viên thấy ngay trong app",
                      disabled: !!(a.status === "off"),
                      value: Qt.mqAnsGet(a)
                    }
                  ),
                  Qt.mqDkOk["a:" + a.id] ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("small", { className: "qtr-hint", children: A.mq.tx("mpDraft") }) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-ra", style: css("justify-content:space-between;margin-top:6px"), children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: A.mq.cur(a).ansAt ? "Đã trả lời " + Qt.mqTime(A.mq.cur(a).ansAt) + (A.mq.cur(a).ansBy ? " · " + A.mq.cur(a).ansBy : "") : a.more && a.more.length ? "Trả lời câu hỏi thêm" : "" }),
                    a.status === "off" ? null : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-btn pri sm", "data-a": "mqans", "data-id": a.id, children: A.mq.cur(a).answer ? "Sửa trả lời" : "Gửi trả lời" })
                  ] })
                ] })
              ] }, a.id))
            ) || /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { colSpan: 4, className: "qtr-empty", children: Qt.mqAsk === "new" ? "Không có câu hỏi nào chờ trả lời." : "Chưa có câu hỏi nào." }) }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: PA2.html })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h2", { className: "qtr-h2 text-18 mx-0 mt-5.5 mb-2.5", children: A.mq.hb() ? "Mời hoặc bỏ từng người đang chờ" : chuoi`Hàng chờ (${wait.length})` }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("section", { className: "qtr-card flush", "data-pgl": "mq-wait", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("table", { className: "qtr-tbl", "data-tour-at": "mq-wait", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Thứ tự" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Câu hỏi" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Phòng chọn" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { children: "Đã chờ" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tbody", { children: rong(
            PW.rows.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: PW.page * A.pagerPer(true) + i + 1 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("b", { children: e.name }),
                e.me ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  " ",
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: "trên máy này" })
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: chuoi`xếp lúc ${A.mq.hm(e.at)}` })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "tag", children: e.skill }),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.qHTML(e.text) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.mqFiles(e.files) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: A.mq.ctxHTML(e.ctx, "qtr") })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("td", { children: [
                e.want ? A.mq.roomName(A.mq.rooms().find((r) => r.id === e.want)) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "Mentor nào rảnh trước" }),
                e.moved ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "qtr-mute", children: "đã đổi phòng" })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { className: "qtr-nowrap", children: chuoi`${Math.floor((now - e.at) / 6e4)} phút` }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "qtr-ra", children: [
                A.mq.rooms().filter(
                  (r) => A.mq.roomOpen(r) && A.mq.fits(e, r) && !d.list.some((x) => x.room === r.id && ["in", "call"].includes(x.status))
                ).filter((r) => Qt.canRoomP(r.id)).map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "button",
                  {
                    className: "qtr-btn ghost sm",
                    "data-a": "mqto",
                    "data-id": e.id,
                    "data-room": r.id,
                    ...A.mq.api() && r.id === Qt.mqHostRoom && !(Qt.mqZ.st === "on" && Qt.mqZ.ok) ? { disabled: true, title: "Phòng Mentor mở xong rồi mới mời được" } : {},
                    children: chuoi`Mời vào ${A.mq.roomName(r)}`
                  },
                  iK
                )),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { className: "qtr-ib danger", "data-a": "mqrm", "data-id": e.id, "aria-label": "Bỏ khỏi hàng chờ", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: Qt.IC.trash }) })
              ] }) })
            ] }, i))
          ) || /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("td", { colSpan: 6, className: "qtr-empty", children: S ? "Chưa có ai chờ." : "Chưa có Mentor trực nên hàng chờ đang đóng. Bấm Vào trực để mở hàng chờ." }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_html5.Html, { h: PW.html })
      ] }),
      mqTurns(d)
    ] });
  }

  // man/quan-tri/mentor-cong.tsx
  var import_jsx_runtime8 = __toESM(require_jsx_runtime());
  function portalShell(main, boot) {
    const lv = !boot && A.mq && Qt.mpMyLive(), st = lv ? "Đang trực " + A.mq.roomLabel(lv) : boot ? "" : "Chưa vào trực";
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("aside", { className: "qtr-side flex flex-col [&_nav]:flex-1", id: "qtr-side", "data-tour-at": "nav", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("a", { className: "qtr-brand", href: Qt.secHref("mhome"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: "assets/logo.png", alt: "The Tutors", width: 320, height: 164 }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Cổng Mentor" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("nav", { "aria-label": "Cổng Mentor", children: nav() }),
        Qt.ME ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-user", "data-tour-at": "mp-user", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: chuoi`mp-av${lv ? " live" : ""}`, children: Qt.mpInit(Qt.ME.name) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { title: Qt.ME.name, children: Qt.ME.name }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { title: st, children: st })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-ib", "data-a": "mplogout", "aria-label": "Đăng xuất", title: "Đăng xuất", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: Qt.IC.logout }) })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "qtr-scrim", "data-a": "menu" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("header", { className: "qtr-top gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-ib qtr-menu", "data-a": "menu", "aria-label": "Mở menu", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: Qt.IC.menu }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-bold text-16 flex-1", children: Qt.mqMsg() ? "Tin nhắn hỏi" : (Qt.SEC[Qt.route] || {}).name || "" }),
          st ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: chuoi`mp-state inline-flex items-center gap-1.75 text-13 font-semibold px-3 py-1.5 rounded-full bg-soft text-mute [&.on]:bg-grnT [&.on]:text-grnI max-640:hidden ${lv ? "on" : ""}`, children: [
            lv ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("i", {}) : null,
            st
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.coChuBtn("qt") }),
          A.admTourBtn ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.admTourBtn() }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Ruot, { trang: trangDang(), children: main })
      ] })
    ] });
  }
  function mpLogin() {
    const srvSt = A.mq ? A.mq.srv() : "", tokKnown = srvSt !== "ok" || typeof (A.mq.net() || {}).tok === "string";
    if (srvSt === "ok" && !Qt.mpSrvOkAt) Qt.mpSrvOkAt = Date.now();
    const slow = Date.now() - Qt.MP_T0 > 6e3 && (srvSt !== "ok" || Date.now() - Qt.mpSrvOkAt > 4e3), loading = !slow && (srvSt === "wait" || !tokKnown || Qt.mpBusy && !Qt.MEERR);
    if (loading && !Qt.mpSlowT)
      Qt.mpSlowT = setTimeout(() => {
        Qt.mpSlowT = 0;
        if (document.querySelector(".mp-login, .mp-boot")) Qt.render();
      }, 1e3);
    if (loading && localStorage.getItem(A.mq.AKEY)) return portalShell(/* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-boot min-h-[calc(50vh_*_var(--vf,1))] grid place-items-center", children: qtrBusy(A.mq.tx("mpLoading")) }), true);
    if (Qt.mqBye)
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-login", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "mp-login-card mp-bye", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: "assets/logo.png", alt: "The Tutors", className: "mp-logo", width: 320, height: 164 }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: A.mq.tx("mByeT", { time: A.mq.hm(Qt.mqBye.at) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "[list-style:none] mx-0 my-4 p-0 grid gap-2.5 text-left [&_li]:flex [&_li]:gap-2.5 [&_li]:items-start [&_svg]:text-grn [&_svg]:flex-none [&_svg]:mt-0.5", children: Qt.mqBye.L.map((t, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.icon.check(18) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: t })
        ] }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: A.mq.tx("mByeOut") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "qtr-btn pri mp-go", "data-a": "mpbye", children: A.mq.tx("mByeBtn") })
      ] }) });
    const hint = mpHintHTML(), sdt = !!A.nvQt.mpSdt;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-login", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("form", { className: "mp-login-card", "data-mpform": "", noValidate: true, "data-tour-at": "mp-login", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: "assets/logo.png", alt: "The Tutors", className: "mp-logo", width: 320, height: 164 }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "eyebrow", children: "Dành cho Mentor" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: "Cổng Mentor" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Gọi video, trả lời câu hỏi và chấm bài cho học viên." }),
      loading ? null : mqShiftNote(),
      loading ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-wait flex flex-col gap-2", "aria-busy": "true", children: [
        qtrBusy(A.mq.tx("mpLoading")),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-sk ln" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-sk" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-sk" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        sdt ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "qtr-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Số điện thoại" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(O, { id: "mp-sdt", className: "qtr-in", type: "tel", inputMode: "numeric", autoComplete: "username" })
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "qtr-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: sdt ? "Mật khẩu" : A.mq.tx("mpTokLabel") }),
          pwBox(
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              O,
              {
                id: "mp-code",
                name: "mp-tok",
                className: "qtr-in",
                type: "password",
                autoComplete: sdt ? "current-password" : "off",
                "data-lpignore": sdt ? void 0 : "true",
                spellCheck: false,
                placeholder: sdt ? void 0 : A.mq.tx("mpTokPh")
              },
              sdt ? "mk" : "ma"
            )
          )
        ] }),
        Qt.MEERR ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "mq-err", role: "alert", children: Qt.MEERR }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-btn pri mp-go", type: "submit", children: A.mq.tx("mpTokBtn") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-a": "mpsdt", children: sdt ? "Vào bằng mã đăng nhập" : "Vào bằng số điện thoại" }),
        sdt ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute text-12", children: "Dành cho nhân viên đã có tài khoản. Quên mật khẩu thì bạn nhờ người quản lý cấp lại." }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute text-12", children: A.mq.tx("mpTokNote") }),
        sdt ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-hint", children: hint })
      ] })
    ] }) });
  }
  function mpHintHTML() {
    const tok = Qt.mpTok(), t = tok ? A.mq.tx("mpTokHint", { token: "\0" }) : "";
    if (!t) return null;
    const [a, b2] = t.split("\0");
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "qtr-mute text-12", children: [
      a,
      b2 != null ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "mp-tokfill mono", "data-a": "mptokfill", title: "Bấm để điền vào ô", children: tok }),
        b2
      ] }) : null
    ] });
  }
  function mqShiftNote() {
    const a = Qt.mqLS(Qt.MQK("autoend")), w = Qt.mqLS(Qt.MQK("was")), now = Date.now(), L = A.mq.liveMs ? A.mq.liveMs() : 3 * 6e4;
    const v = a && now - a.at < 12 * 36e5 ? { k: a.why === "idle" ? "mAutoIdle" : "mAutoConn", at: a.at, by: a.by } : w && now - w.at > L && now - w.at < 12 * 36e5 ? { k: "mAutoConn", at: w.at + L, by: w.by } : null;
    if (!v) return null;
    const me = Qt.PORTAL ? Qt.ME && Qt.ME.name : A.mq.myName();
    if (me && v.by && v.by !== me) return null;
    const who = me || !v.by ? A.mq.tx("mAutoYou") : v.by;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "exp-note warn mqc-autoend [border:0]! mx-0 mt-0 mb-3 text-left", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.clock ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.icon.clock(18) }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: A.mq.tx(v.k, { time: A.mq.hm(v.at), who }) })
    ] });
  }
  function mqOffNote() {
    if (!A.mq || A.mq.hoursNow() || !A.mq.rooms().length) return null;
    const t = A.mq.tx("mOffHrs", { next: A.mq.nextTxt() });
    if (!t) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "exp-note mqc-autoend [border:0]! mx-0 mt-0 mb-3 text-left", role: "note", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.clock ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.icon.clock(18) }) : null }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { children: t })
    ] });
  }
  function mpDemoNote() {
    return Qt.ME && Qt.ME.demo ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { className: "qtr-card [border-style:dashed]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("summary", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: "Bản demo:" }),
        " tài khoản và hàng chờ mẫu"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Chưa nối máy chủ nên cổng dùng dữ liệu của trình duyệt này. Khi trung tâm nối máy chủ, mỗi Mentor đăng nhập bằng mã riêng do quản trị tạo ở admin › Tài khoản Mentor." })
    ] }) : null;
  }
  function mpHome() {
    const st = Qt.mpStatsNow(), lv = Qt.mpMyLive(), d = A.mq.read(false), wait = d.list.filter((e) => e.status === "wait");
    const T = Qt.mpTurns(), recent = T.filter((e) => e.status === "done").slice(0, 5), unnoted = T.filter((e) => e.status === "done" && !e.noteAt && Date.now() - (e.endAt || 0) < 7 * 864e5);
    const asksNew = d.asks.filter((a) => a.status === "new").length, myIss = (Qt.ME && Qt.ME.demo ? Qt.readJSON("itts-mp-issues", []) : Qt.MEISS).filter((x) => x.st !== "done").length;
    const hr = new Date(Date.now() + 7 * 36e5).getUTCHours(), hi = hr < 11 ? "Chào buổi sáng" : hr < 14 ? "Chào buổi trưa" : hr < 18 ? "Chào buổi chiều" : "Chào buổi tối";
    const live = rong(
      A.mq.rooms().map((r, iK) => {
        const L = A.mq.liveBy(r.id);
        return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: chuoi`w-2.25 h-2.25 rounded-[50%] bg-line2 flex-none [&.on]:bg-grn${L ? " on" : ""}` }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: A.mq.roomLabel(r) }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute", children: L ? chuoi`${L.by + (L.mine ? " (bạn)" : "")} đang trực` : "chưa có Mentor trực" })
        ] }, iK);
      })
    );
    const free = A.mq.rooms().filter((r) => !A.mq.liveBy(r.id)).length;
    const hero = lv ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-hero-tx [&_h2]:mx-0 [&_h2]:mt-2 [&_h2]:mb-1 [&_h2]:text-22 max-640:[&_h2]:text-19 [&_h2:first-child]:mt-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-grn", children: "Đang trực" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { children: chuoi`Bạn đang trực ${A.mq.roomLabel(lv)}` }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: chuoi`${wait.length} học viên đang chờ.` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { className: "qtr-btn pri", href: Qt.secHref("mentorq"), children: "Mở Điều hành buổi" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-hero-tx [&_h2]:mx-0 [&_h2]:mt-2 [&_h2]:mb-1 [&_h2]:text-22 max-640:[&_h2]:text-19 [&_h2:first-child]:mt-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { children: free ? "Sẵn sàng vào trực?" : A.mq.rooms().length ? "Các phòng đều đã có Mentor trực" : "Chưa có phòng nào nối Zoom" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: free ? chuoi`Còn ${free} phòng trống · ${wait.length} học viên đang chờ.` : !A.mq.rooms().length ? A.mq.tx("mpNoZoom") : "Bạn thử lại sau khi có phòng trống nhé." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { className: chuoi`qtr-btn ${free ? "pri" : "ghost"}`, href: Qt.secHref("mentorq"), "data-a": free ? "mpgo" : void 0, children: free ? "Vào trực" : "Mở Điều hành buổi" })
    ] });
    const todo = rong(
      [
        asksNew ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: Qt.secHref("mentorq", "tin-nhan"), children: chuoi`${asksNew} tin nhắn hỏi chờ trả lời` }) }, 0) : null,
        unnoted.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: Qt.secHref("mstud"), children: chuoi`${unnoted.length} lượt trong 7 ngày qua chưa ghi chú` }) }, 1) : null,
        myIss ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: Qt.secHref("missue"), children: chuoi`${myIss} sự cố bạn báo đang chờ quản trị xử lý` }) }, 2) : null
      ].filter(Boolean)
    );
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: chuoi`${hi}, ${Qt.ME.name}` }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: chuoi`${Qt.WD[new Date(Date.now() + 7 * 36e5).getUTCDay()]}, ${(/* @__PURE__ */ new Date()).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })} · Giờ trực chung hôm nay: ${A.mq.todaySlots().join(", ") || "chưa có"}` })
      ] }) }),
      mpDemoNote(),
      lv ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        mqShiftNote(),
        mqOffNote()
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-grid grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4 max-900:grid-cols-[1fr] items-stretch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "qtr-card mp-hero", "data-tour-at": "mp-now", children: hero }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card", "data-tour-at": "mp-todo", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "Việc cần làm" }),
          todo ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "mp-todo", children: todo }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Không có việc tồn. Tốt lắm!" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "mp-grid grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4 max-900:grid-cols-[1fr] items-stretch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card", "data-tour-at": "mp-recent", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center justify-between gap-2 flex-wrap [&_h3]:m-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "Học viên gặp gần đây" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: Qt.secHref("mstud"), children: "Xem tất cả" })
          ] }),
          recent.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "mp-list [list-style:none] mx-0 mt-2.5 mb-0 p-0 flex flex-col", children: recent.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-av sm", children: Qt.mpInit(e.name) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: e.name }),
              " ",
              mpStars(e.rate),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "qtr-mute", children: [
                chuoi`${Qt.mqTime(e.endAt || e.at)} · `,
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.mq.qHTML(e.text, 70) })
              ] })
            ] }),
            e.noteAt ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-amb", children: "chưa ghi chú" })
          ] }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Chưa có lượt nào. Học viên bạn gặp trong phòng Mentor sẽ hiện ở đây kèm ghi chú và đánh giá." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mp-col flex flex-col gap-4", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "Phòng lúc này" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "mp-live [list-style:none] mx-0 mt-2.5 mb-0 p-0 flex flex-col", children: live || /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("li", { className: "qtr-mute", children: "Chưa có phòng nào." }) })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-stats mp-stats", "data-tour-at": "mp-stats", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "Lượt hôm nay" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: st.today })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "7 ngày qua" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: st.w })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "30 ngày qua" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: st.m30 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "Tổng lượt · phút" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("b", { children: [
            st.n,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-14 font-semibold text-faint", children: chuoi`· ${st.mins} phút` })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("small", { children: "Mức hiểu bài trung bình" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: st.avg ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
            st.avg,
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-14 font-semibold text-faint", children: "/5" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children: "–" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute text-12", children: st.rn ? chuoi`theo ${st.rn} lượt bạn đã chấm` : "chấm nhanh sau mỗi lượt để có số này" })
        ] })
      ] })
    ] });
  }
  function mpStud() {
    const T = Qt.mpTurns(), key = (x) => x.sid ? "s" + x.sid : "n" + String(x.name || "").trim().toLowerCase(), G = {};
    T.forEach((e) => {
      const k = key(e);
      (G[k] = G[k] || []).push(e);
    });
    const q = Qt.mpQ.trim().toLowerCase(), list3 = Object.values(G).filter(
      (L) => !q || L.some((e) => [e.name, e.text, e.note, e.tip, (e.tags || []).join(" ")].join(" ").toLowerCase().includes(q))
    );
    const P = A.pager("mp-stud", list3, { admin: true, out: true, key: q, prev: A.mq.tx("hPrev"), next: A.mq.tx("hNext") });
    const card2 = (L) => {
      const e0 = L[0], rated = L.filter((e) => e.rate), avg = rated.length ? Math.round(rated.reduce((t, e) => t + e.rate, 0) / rated.length) : 0, tags = [...new Set(L.flatMap((e) => e.tags || []))];
      return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("details", { className: "qtr-card mp-st p-0 max-640:[&>summary]:flex-wrap", open: !!(Qt.mpEdit && L.some((e) => e.id === Qt.mpEdit)), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("summary", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "mp-av", children: Qt.mpInit(e0.name) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-col min-w-0 flex-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: e0.name }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute", children: chuoi`${L.length} lượt · gần nhất ${Qt.mqTime(e0.endAt || e0.at)}` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-1.5 flex-wrap justify-end max-640:justify-start max-640:w-full", children: [
            mpStars(avg),
            tags.slice(0, 3).map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag", children: g }, iK)),
            L.some((e) => e.status === "done" && !e.noteAt) ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-amb", children: "có lượt chưa ghi chú" }) : null
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ol", { className: "mp-turns m-0 px-4 pt-0 pb-3.5 [list-style:none] flex flex-col gap-2.5 [&>li]:[border-top:1px_solid_var(--line)] [&>li]:pt-2.5", children: L.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center justify-between gap-2 flex-wrap [&_h3]:m-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: Qt.mqTime(e.endAt || e.at) }),
              " ",
              e.status === "done" ? null : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag", children: A.mq.skipTx(e) }),
              " ",
              mpStars(e.rate),
              " ",
              (e.tags || []).map((g, iK2) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag", children: g }, iK2))
            ] }),
            e.status === "done" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mpedit", "data-id": e.id, children: Qt.mpEdit === e.id ? "Đóng" : e.noteAt ? "Sửa ghi chú" : "Ghi chú lượt này" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { children: [
            e.skill ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag", children: e.skill }),
              " "
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: A.mq.qHTML(e.text) })
          ] }),
          e.note ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: "Ghi chú:" }),
            " ",
            e.note
          ] }) : null,
          e.tip ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: "Đã dặn:" }),
            " ",
            e.tip
          ] }) : null,
          (e.docs || []).length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: "Tài liệu:" }),
            " ",
            noi(
              e.docs.map((z, iK2) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("a", { href: z.u, target: "_blank", rel: "noopener", children: z.t || z.u }, iK2)),
              ", "
            )
          ] }) : null,
          Qt.mpEdit === e.id ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "mt-2.5 p-3 border border-line rounded-12 bg-soft2", children: mqStudent(e, "Ghi chú lượt") }) : null
        ] }, iK)) })
      ] });
    };
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: "Học viên đã gặp" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Mỗi học viên có một thẻ, ghi các lượt bạn đã gặp, mức hiểu bài, ghi chú riêng và lời dặn đã gửi. Muốn bổ sung sau buổi, bạn bấm Ghi chú lượt này." })
      ] }) }),
      mpDemoNote(),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "qtr-tbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "qtr-tsearch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: Qt.IC.search }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(O, { "data-mpq": "", placeholder: "Tìm tên, câu hỏi, nhãn, ghi chú…", value: Qt.mpQ, "aria-label": "Tìm học viên" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-13 text-faint mr-auto", children: chuoi`${list3.length} học viên · ${T.length} lượt` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex flex-col gap-2.5", "data-tour-at": "mp-stud", "data-pgl": "mp-stud", children: rong(P.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react5.Fragment, { children: card2(x) }, iK))) || /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: q ? "Không có học viên nào khớp." : "Chưa có lượt nào. Sau mỗi lượt, học viên hiện ở đây cùng ghi chú và đánh giá của bạn." }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: P.html })
    ] });
  }
  function mpIssue() {
    const K = A.mq.cfg().issueKinds || ["Khác"], L = (Qt.ME && Qt.ME.demo ? Qt.readJSON("itts-mp-issues", []) : Qt.MEISS).slice().reverse(), R = A.mq.rooms().filter((r) => Qt.canRoomP(r.id)), P = A.pager("mp-iss", L, { admin: true });
    if (!Qt.mpKind || !K.includes(Qt.mpKind)) Qt.mpKind = K[0] || "Khác";
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h1", { children: "Báo sự cố" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "qtr-mute", children: "Khi Zoom lỗi, mạng yếu hay học viên vào nhầm phòng, bạn báo ở đây. Quản trị thấy sau khoảng 1 phút, xử lý xong sẽ báo lại bạn." })
      ] }) }),
      mpDemoNote(),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card flex flex-col gap-3", "data-tour-at": "mp-issue", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { children: "Báo sự cố mới" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "qtr-chips", role: "group", "aria-label": "Loại sự cố", children: K.map((k, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-chip", "data-a": "mpkind", "data-k": k, "aria-pressed": k === Qt.mpKind, children: k }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "qtr-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Phòng" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(Chon, { id: "mp-iroom", className: "qtr-in", children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Muc, { value: "", children: "Không gắn phòng" }),
            R.map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Muc, { value: r.id, selected: !!(Qt.mpMyLive() && Qt.mpMyLive().id === r.id), children: A.mq.roomLabel(r) }, iK))
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "qtr-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Chuyện gì xảy ra?" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            OVan,
            {
              id: "mp-itext",
              className: "qtr-in",
              rows: 4,
              maxLength: 800,
              placeholder: "Ví dụ: 15:20 Zoom báo lỗi 3113 khi mở phòng, đã thử tải lại trang 2 lần",
              value: ""
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "qtr-ra", style: css("justify-content:flex-start"), children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("button", { className: "qtr-btn pri", "data-a": "mpissue", children: "Gửi cho quản trị" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "qtr-h2 text-18 mx-0 mt-5.5 mb-2.5", children: "Sự cố bạn đã báo" }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "qtr-card flush", "data-pgl": "mp-iss", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("table", { className: "qtr-tbl xep", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("th", { children: "Lúc" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("th", { children: "Loại" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("th", { children: "Phòng" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("th", { children: "Nội dung" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("th", { children: "Trạng thái" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("tbody", { children: rong(
            P.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("td", { className: "qtr-nowrap", children: Qt.mqTime(x.at) }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("td", { children: x.kind }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("td", { children: x.room ? Qt.mpRoomName(x.room) : "" }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("td", { children: x.text }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("td", { children: x.st === "done" ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-grn", children: "Đã xử lý" }),
                x.doneBy ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute", children: x.doneBy })
                ] }) : null
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-amb", children: "Chờ xử lý" }) })
            ] }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("td", { colSpan: 5, className: "qtr-empty", children: "Chưa báo sự cố nào." }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_html6.Html, { h: P.html })
      ] })
    ] });
  }
  function mpConn() {
    if (Qt.ME && Qt.ME.demo) return mpDemoNote();
    const N = A.mq.net();
    if (N.net !== false) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("section", { className: "qtr-card [&_p]:m-0", "data-tour-at": "mq-server", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { children: [
      N.net === false ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-red", children: "Mất kết nối máy chủ, đang thử lại" }) : N.at ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-grn", children: "Đã kết nối" }),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "qtr-mute", children: chuoi`cập nhật ${A.mq.hm(N.at)}` })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag", children: "Đang kết nối…" }),
      N.zoom === false ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "tag er-t-amb", children: "Phòng Mentor chưa sẵn sàng, báo quản trị" })
      ] }) : null,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "qtr-mute", children: [
        "· Bạn trực với tên ",
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("b", { children: Qt.ME.name })
      ] })
    ] }) });
  }
  function mpStars(n) {
    return n ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-amb tracking-[1px]", "aria-label": chuoi`${n}/5`, children: [
      "★".repeat(n),
      "☆".repeat(5 - n)
    ] }) : null;
  }

  // man/quan-tri/trang.tsx
  var trang_exports = {};
  __export(trang_exports, {
    consults: () => consults,
    coursePage: () => coursePage,
    coursesHub: () => coursesHub,
    dash: () => dash,
    guides: () => guides,
    history: () => history,
    modHub: () => modHub,
    mtIssues: () => mtIssues,
    paceReport: () => paceReport,
    publish: () => publish,
    reports: () => reports,
    rpNote: () => rpNote,
    search: () => search,
    tabHead: () => tabHead,
    todoCard: () => todoCard,
    todoRows: () => todoRows,
    xbKhoi: () => xbKhoi
  });

  // man/quan-tri/kho.tsx
  var import_html7 = __toESM(require_html());
  var import_jsx_runtime9 = __toESM(require_jsx_runtime());
  var Kh = qua("khoQt");
  var Note = ({ nhac, children }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "exp-note" + (nhac ? " warn" : ""), role: "status", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_html7.Html, { h: A.icon[nhac ? "info" : "check"](18) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children })
  ] });
  var Bang = ({ cot, children }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("table", { className: "qtr-tbl", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tr", { children: cot.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("th", { className: x === "Phần" ? "max-640:hidden" : void 0, children: x || /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "vh", children: "Thao tác" }) }, i)) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("tbody", { children })
  ] }) });
  var Ten = ({ u }) => {
    const h = Kh.K.link(u), t = Kh.K.ten(u);
    return h ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: h, children: t }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: t });
  };
  function noi3() {
    const K = Kh.K;
    if (K.st === "khoa")
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Note, { nhac: true, children: "Đăng nhập lại bằng mật khẩu máy chủ để gửi nháp lên máy chủ. Trước đó thì phần bạn sửa chỉ nằm trên máy này." }),
        nutLai()
      ] });
    if (K.st === "trong") return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Note, { nhac: true, children: "Máy chủ chưa có bài nào. Người phụ trách kỹ thuật chạy lệnh nạp bài một lần là có." });
    if (K.st === "loi")
      return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Note, { nhac: true, children: [
        chuoi`${Kh.loi(K.loi)} Phần bạn sửa vẫn còn trên máy này. `,
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn sm ghost", "data-kh": "gui", children: "Gửi lại" })
      ] });
    return null;
  }
  function khoXuat() {
    const L = Kh.K.nhap().map((x) => ({ x, t: Kh.K.ten(x.u) })).sort((a, b) => a.t.localeCompare(b.t, "vi", { numeric: true })).map((y) => y.x);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      noi3(),
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { style: css("margin-top:14px"), children: "Bài học, đề đang có nháp" }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Bang, { cot: ["Xuất bản", "Mục", "Người sửa", ""], children: L.map((x) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "flex-row items-center gap-2 [&_input]:w-4.5 [&_input]:h-4.5", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(O, { type: "checkbox", "data-khu": x.u, checked: Kh.tich(x), "aria-label": "Xuất bản " + Kh.K.ten(x.u) }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Ten, { u: x.u }),
            " ",
            x.xoa ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "tag t-red", children: "Xóa" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
            x.by || "Chưa ghi tên",
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: Kh.luc(x.at) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn sm ghost", "data-kh": "bo", "data-u": x.u, children: "Bỏ nháp" }) })
        ] }, x.u)) }),
        L.some((x) => !Kh.cuaToi(x)) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-help", children: "Nháp của người khác chưa được chọn sẵn, vì họ có thể đang sửa dở." }) : null
      ] }) : null
    ] });
  }
  var LOAI = { de: "Luyện tập", thi: "Thi thử" };
  var KN = { reading: "Đọc", listening: "Nghe", writing: "Viết", speaking: "Nói", core: "Core", mixed: "Tổng hợp" };
  var THU = ["listening", "reading", "writing", "speaking", "core", "mixed"];
  var thuTu = (d) => (d.loai === "thi" ? 100 : 0) + THU.indexOf(d.skill) * 10 + ["VSTEP", "APTIS", "TOEIC"].indexOf(d.exam);
  function timThay() {
    const R = Kh.X.kq;
    if (!R) return null;
    const den = (x) => {
      const h = Kh.K.link(x.bai ? `bai:${x.cid}:${x.bai}` : `${x.loai}:${x.de}`);
      return h && x.bai && /\/\d+$/.test(h) ? `${h}/${x.part}/${x.pos}` : h;
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("p", { style: css("margin-top:12px"), children: [
        R.list.length ? chuoi`Có ${R.con ? "hơn 60" : R.list.length} câu chứa “${Kh.X.q}”.` : chuoi`Không có câu nào chứa “${Kh.X.q}”.`,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn sm ghost", "data-kh": "xoatim", children: "Xóa tìm kiếm" })
      ] }),
      R.list.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Bang, { cot: ["Câu", "Nằm ở", ""], children: R.list.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x.chu }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x.bai ? chuoi`${Kh.K.ten("khoa:" + x.cid).replace(/^Khóa |: thông tin, lộ trình$/g, "")} · Bài ${x.no} · phần ${x.part + 1}, câu ${x.pos + 1}` : chuoi`${LOAI[x.loai]} · ${x.ten}` }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: den(x) ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-btn sm ghost", href: den(x), children: "Mở để sửa" }) : null })
      ] }, i)) }) : null
    ] });
  }
  function kho() {
    const { X, K } = Kh, D = X.d, n = K.nhap().length;
    if (!D && !X.busy && !X.err && K.st !== "khoa") Kh.tai();
    const so = (v) => v.toLocaleString("vi-VN");
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { children: "Kho bài tập" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Bài học, đề luyện, đề thi thử lưu trên máy chủ. Bạn thêm, sửa, xóa ở trình soạn, xong thì xuất bản." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-btn ghost", href: "#/soan/khoa-hoc", children: "Soạn bài" }),
          n ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { className: "qtr-btn pri", href: Qt.secHref("publish"), children: chuoi`Xuất bản ${n} nháp` }) : null
        ] })
      ] }),
      noi3(),
      X.err ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Note, { nhac: true, children: [
        Kh.loi(X.err),
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn sm ghost", "data-kh": "tai", children: "Thử lại" })
      ] }) : null,
      !D ? X.busy ? qtrBusy("Đang tải kho bài…") : null : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Tìm câu hỏi" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("form", { "data-khf": "tim", className: "qtr-ra", style: css("justify-content:flex-start;gap:8px;margin-top:10px"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("label", { className: "vh", htmlFor: "kho-q", children: "Chữ có trong câu hỏi, bài đọc, lời giải thích" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              O,
              {
                id: "kho-q",
                className: "qtr-in",
                style: css("flex:1 1 180px;max-width:420px"),
                maxLength: 120,
                value: X.q,
                placeholder: "Chữ trong câu hỏi, bài đọc, lời giải"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { className: "qtr-btn ghost", children: "Tìm" })
          ] }),
          timThay()
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: chuoi`Bài học: ${so(D.khoa.reduce((t, k) => t + k.bai, 0))} bài` }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Bang, { cot: ["Khóa", "Bài", "Phần", "Câu", "Sửa lần cuối"], children: D.khoa.map((k) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: "#/soan/khoa-hoc/" + k.id, children: K.ten("khoa:" + k.id).replace(/^Khóa |: thông tin, lộ trình$/g, "") }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: k.bai || "Chưa có" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { className: "max-640:hidden", children: so(k.phan) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: so(k.cau) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: k.at ? Kh.luc(k.at) : "" })
          ] }, k.id)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: chuoi`Đề luyện và đề thi: ${so(D.de.reduce((t, k) => t + k.n, 0))} đề` }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Bang, { cot: ["Loại", "Kỳ thi", "Số đề", "Sửa lần cuối"], children: [...D.de].sort((a, b) => thuTu(a) - thuTu(b)).map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", { href: d.loai === "de" ? "#/soan/luyen-tap/" + d.skill : "#/soan/thi-thu", children: d.loai === "de" ? chuoi`Luyện ${KN[d.skill] === "Core" ? "Core" : (KN[d.skill] || "").toLowerCase()}` : "Thi thử" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: d.exam }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: d.n }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: Kh.luc(d.at) })
          ] }, i)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { children: "Các lần sửa gần đây" }),
          X.su && X.su.length ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Bang, { cot: ["Mục", "Việc", "Xuất bản lúc", ""], children: X.su.slice(0, 30).map((x) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x.xoa ? x.ten || K.ten(x.u) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Ten, { u: x.u }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x.xoa ? "Xóa" : x.them ? "Thêm" : "Sửa" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("td", { children: [
              Kh.luc(x.at),
              x.by ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "qtr-mute", children: x.by })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("td", { children: x.them ? null : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button", className: "qtr-btn sm ghost", "data-kh": "lay", "data-id": x.id, "data-u": x.u, "data-at": Kh.luc(x.at), children: x.xoa ? "Lấy lại" : "Lấy bản trước" }) })
          ] }, x.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "qtr-mute", children: "Chưa có lần sửa nào." })
        ] })
      ] })
    ] });
  }

  // man/quan-tri/trang.tsx
  var import_react6 = __toESM(require_react());
  var import_html8 = __toESM(require_html());
  var import_jsx_runtime10 = __toESM(require_jsx_runtime());
  function tabHead(cx) {
    const items = [[Qt.SEC[cx.menu] ? Qt.SEC[cx.menu].g : cx.g, null]].concat(cx.chain);
    if (items[1] && items[0][0] === items[1][0]) items.shift();
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      crumbHtml(items),
      cx.tabs ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("nav", { className: "st-tabs qtr-tabs [&_a]:[transition:transform_.1s_ease-out,background-color_.12s,box-shadow_.1s,filter_.12s] [&_a:active]:[transform:scale(.95)]", "data-tour-at": "tabs", "aria-label": chuoi`Các phần của ${cx.chain[cx.chain.length - 1][0]}`, children: cx.tabs.map(([l, h], i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: h, className: i === cx.act ? "on" : "", "aria-current": i === cx.act ? "page" : void 0, children: l }, i)) }) : null
    ] });
  }
  function modHub() {
    const M = Qt.W.MODULES || {};
    const cnt = (sid) => {
      const s = Qt.SEC[sid];
      if (!s) return "";
      const v = s.keys ? Qt.W[s.keys[0]] : Qt.W[sid];
      const n = Array.isArray(v) ? v.length : v && typeof v === "object" ? Object.keys(v).length : 0;
      return n ? n + " " + (s.one || "mục") : "";
    };
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Module" }),
        descHtml(Qt.SEC.modhub.desc)
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-mods", "data-tour-at": "mod-list", children: Qt.modIds().map((id, iK) => {
        const m = M[id] || {}, t = Qt.MOD_TABS[id] || [];
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-card qtr-link qtr-mod h-full", href: Qt.modTabs(id)[0][1], children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { children: m.name || id }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "qtr-mute", children: [
              String(m.desc || "").slice(0, 110),
              String(m.desc || "").length > 110 ? "…" : ""
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "flex flex-wrap gap-y-1 gap-x-3 mx-0 mt-2 mb-0 text-13 text-mute [&_span:empty]:hidden", children: t.map(([l, s], iK2) => cnt(s) ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: chuoi`${l}: ${cnt(s)}` }, iK2) : null) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.chev })
        ] }, iK);
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: "Bạn tự sửa được nội dung, tên và mô tả ở trang của từng module. Học viên vào học được mọi module. Khi cần thêm module mới, bạn nhờ người phụ trách kỹ thuật." })
    ] });
  }
  function coursesHub() {
    const st = (cid) => A.studio && A.studio.course ? A.studio.course(cid) : null;
    const ex = [...new Set(Qt.courseList().map((c) => c.exam || "Khác"))];
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Khóa học" }),
          descHtml(Qt.SEC.courses.desc + " Học phí theo tháng, sửa ở Bán hàng › Trang chọn lộ trình › Bán theo tháng.")
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost", href: Qt.enc("COURSES", []), children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.plus }),
          " Thêm hoặc xếp lại khóa"
        ] }) })
      ] }),
      ex.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: x }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-mods in", "data-tour-at": x === ex[0] ? "course-list" : "", children: Qt.courseList().filter((c) => (c.exam || "Khác") === x).map((c, iK2) => {
          const s = st(c.id);
          return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-card qtr-mod h-full qtr-mod-c flex flex-col gap-3 hover:border-red", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-link", href: chuoi`#/khoa-hoc/${encodeURIComponent(c.id)}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { children: Qt.courseName(c) }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "flex flex-wrap gap-y-1 gap-x-3 mx-0 mt-2 mb-0 text-13 text-mute [&_span:empty]:hidden", children: s ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: chuoi`${s.done}/${s.total || c.sessions || 0} bài có nội dung` }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: chuoi`${s.practice.length} đề luyện` }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: chuoi`${s.mocks.length} đề thi thử` })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: chuoi`${c.sessions || 0} bài` }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.chev })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "flex gap-2 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost sm", href: s ? s.href : chuoi`#/soan/khoa-hoc/${encodeURIComponent(c.id)}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.edit }),
              " Soạn bài học"
            ] }) })
          ] }, iK2);
        }) })
      ] }, iK))
    ] });
  }
  function coursePage(cid, sub) {
    const c = Qt.courseList().find((x) => x.id === cid);
    if (!c) return coursesHub();
    const s = A.studio && A.studio.course ? A.studio.course(cid) : { total: c.sessions || 0, done: 0, href: "#/soan/khoa-hoc/" + cid, practice: [], mocks: [] };
    if (sub === "de") {
      const list3 = (L, one2) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-ul", children: L.map((t, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: t.href, children: t.title }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: t.skill || one2 })
      ] }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: chuoi`Chưa có ${one2} nào gắn với khóa này.` });
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Đề của khóa" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: chuoi`Đề luyện tập và thi thử gắn với ${Qt.courseName(c)}. Bạn bấm tên đề để mở trình soạn. Muốn xem đề “Dùng chung” và đề của khóa khác, bạn vào Luyện tập hoặc Thi thử trên menu.` })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "grid grid-cols-[1fr_1fr] gap-4 max-1000:grid-cols-[1fr]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ch", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Đề luyện tập" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost sm", href: "#/soan/luyen-tap", children: [
                "Mở Luyện tập ",
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.chev })
              ] })
            ] }),
            list3(s.practice, "đề luyện tập")
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ch", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Đề thi thử" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost sm", href: "#/soan/thi-thu", children: [
                "Mở Thi thử ",
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.chev })
              ] })
            ] }),
            list3(s.mocks, "đề thi thử")
          ] })
        ] })
      ] });
    }
    const miss = Math.max(0, (s.total || 0) - s.done);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Bài học" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Bạn soạn lộ trình và nội dung từng bài học trong trình soạn, và xem trước như học viên ngay bên cạnh." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-stats", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "Bài học trong lộ trình" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: s.total || 0 })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "Bài đã có nội dung" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: s.done })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-stat", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: "Bài học chưa có nội dung" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: miss })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-card qtr-link st-promo", "data-tour-at": "course-soan", href: s.href, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("h3", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.edit }),
            " Mở trình soạn bài học"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Bạn chọn bài, chọn phần rồi sửa từng câu. Nút Nhập nhiều câu giúp bạn dán nhanh từ handout Word hoặc Excel." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.chev })
      ] }),
      (s.list || []).length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Chọn bài để soạn" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-ul in", children: s.list.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: x.href, children: chuoi`Bài ${x.no}: ${x.title}` }),
          x.done ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-tag amb", children: "Chưa có nội dung" })
        ] }, iK)) })
      ] }) : null
    ] });
  }
  function mtIssues() {
    Qt.teamLoad();
    const open = Qt.TEAMISS.filter((x) => x.st !== "done"), done = Qt.TEAMISS.filter((x) => x.st === "done"), PD = A.pager("mt-done", done.slice().reverse(), { admin: true });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Sự cố Mentor báo" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Đây là các sự cố Mentor báo từ Cổng Mentor, như video lỗi, mạng yếu hay học viên vào nhầm phòng. Xử lý xong, bạn bấm Đã xử lý. Số đỏ trên menu là số sự cố chưa xử lý, tự cập nhật mỗi phút. Sự cố đã xử lý nằm ở cuối trang." })
      ] }) }),
      open.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card mt-iss", "data-tour-at": "mt-issues", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("h3", { children: [
          "Chưa xử lý ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag er-t-red", children: open.length })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("table", { className: "qtr-tbl", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: open.slice().reverse().map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "qtr-nowrap", children: Qt.mqTime(x.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: x.by }),
            x.room ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: Qt.mpRoomName(x.room) })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag", children: x.kind }),
            " ",
            x.text
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn sm", "data-a": "mtissdone", "data-id": x.id, children: "Đã xử lý" }) })
        ] }, iK)) }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("section", { className: "qtr-card mt-iss", "data-tour-at": "mt-issues", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Chưa có sự cố nào cần xử lý. Mentor báo ở Cổng Mentor thì hiện ở đây kèm số đỏ trên menu." }) }),
      done.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("details", { className: "qtr-card", "data-pgl": "mt-done", open: !!(PD.used || !open.length), children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("summary", { children: chuoi`Sự cố đã xử lý (${done.length})` }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("table", { className: "qtr-tbl", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: PD.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "qtr-nowrap", children: Qt.mqTime(x.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: x.by }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "tag", children: x.kind }),
            " ",
            x.text
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { className: "qtr-mute", children: [
            x.doneAt ? chuoi`Xử lý xong ${Qt.dtx(x.doneAt)}` : "Đã xử lý",
            x.doneBy && x.doneBy !== "Mentor" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
              chuoi`Người xử lý: ${x.doneBy}`
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn ghost sm", "data-a": "mtissdone", "data-undo": "1", "data-id": x.id, children: "Mở lại" }) })
        ] }, iK)) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: PD.html })
      ] }) : null
    ] });
  }
  function todoRows() {
    const row = (t, sub, href, btn, attr) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: t }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: sub })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "qtr-btn ghost sm", href, ...attr || {}, children: btn })
    ] }), cut = (t) => {
      t = String(t || "").trim();
      return t.length > 90 ? t.slice(0, 88) + "…" : t;
    };
    const od = (A.ordAdmin && A.ordAdmin.list() || []).filter((o) => o.st === "wait").sort((a, b) => (b.said ? 1 : 0) - (a.said ? 1 : 0) || a.at - b.at).slice(0, 3).map((o, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_react6.Fragment, { children: row(
      o.name + " · " + A.money(o.total),
      o.said ? "Học viên báo đã chuyển " + (o.more ? "nốt phần thiếu " : "") + "lúc " + Qt.dtx(o.said) : "Đặt đơn lúc " + Qt.dtx(o.at) + ", chưa báo đã chuyển",
      Qt.secHref("orders"),
      "Xem đơn",
      { "data-ordq": o.ref || o.id }
    ) }, iK));
    const is = Qt.TEAMISS.filter((x) => x.st !== "done").slice(-3).reverse().map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_react6.Fragment, { children: row("Sự cố: " + x.kind, x.by + " báo lúc " + Qt.dtx(x.at) + ". " + cut(x.text), Qt.secHref("mtiss"), "Xử lý") }, iK));
    const rp = Qt.rpAll().filter((r) => r.status === "new").slice(-3).reverse().map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_react6.Fragment, { children: row("Phản ánh: " + r.reason, Qt.dtx(r.at) + " · " + cut(r.where + (r.text ? ". " + r.text : "")), Qt.secHref("reports"), "Xử lý") }, iK));
    const rf = (A.ordAdmin ? A.ordAdmin.refunds() : []).slice(0, 3).map((o, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_react6.Fragment, { children: row(
      "Hoàn " + A.money(A.ordAdmin.gotOf(o)) + " cho " + o.name,
      "Đơn " + (o.ref || o.id) + " đã hủy" + (o.doneAt ? " lúc " + Qt.dtx(o.doneAt) : ""),
      Qt.secHref("orders"),
      "Xem đơn",
      { "data-ordq": o.ref || o.id }
    ) }, iK));
    const L = is.concat(rf, od, rp);
    return L.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-ul mb-ul qtr-now", children: L }) : null;
  }
  function todoCard() {
    const HR = { mqWait: "mentorq", mqAsk: "mentorq", refund: "orders" }, L = [["mqWait", Qt.mqN("wait")]].concat(
      ["orders", "refund", "mtiss", "reports"].map((id) => [id, Qt.TODO[id]()]),
      [["mqAsk", Qt.mqN("ask")]],
      ["consults", "baitap", "examregs"].map((id) => [id, Qt.TODO[id]()])
    ).filter((x) => x[1]);
    const O3 = A.ordAdmin ? (A.ordAdmin.fresh(), A.ordAdmin.state()) : {}, mqW = !!(A.mq && A.mq.api() && localStorage.getItem(A.mq.AKEY) && A.mq.srv() === "wait"), busy = O3.busy || mqW;
    const upd = O3.need || !O3.at && !busy ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", role: "status", children: busy ? "Đang cập nhật…" : chuoi`Cập nhật lúc ${A.mq.when(O3.at).slice(0, 5)}` }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "reload", disabled: !!busy, children: "Tải lại" })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", "data-tour-at": "dash-todo", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Đang chờ xử lý" }),
        upd ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ra", children: upd }) : null
      ] }),
      O3.err ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "mq-err", role: "alert", children: chuoi`Chưa đọc được đơn chuyển khoản. ${O3.err}` }) : null,
      L.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-stats qtr-todo", children: L.map(([id, n], iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          "a",
          {
            className: "qtr-stat",
            href: Qt.secHref(HR[id] || id),
            ...id === "refund" ? { "data-ordf": "due" } : id === "orders" ? { "data-ordf": "wait" } : {},
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: Qt.TODO_N[id] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: n })
            ]
          },
          iK
        )) }),
        todoRows()
      ] }) : busy ? qtrBusy("Đang tải việc cần làm…") : O3.need ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Không có việc nào trong phần máy này đọc được." }) : O3.err ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Không có việc nào đang chờ." }),
      !O3.need && Qt.RP.err && A.zaloNum && A.zaloNum() ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: "Chưa đọc được phản ánh trên máy chủ. Phản ánh gửi qua Zalo thì bạn xem ở Zalo của trung tâm." }) : null,
      O3.need ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "exp-note warn qtr-need mt-3.5 flex-wrap max-700:[&_p]:flex-[1_1_calc(100%_-_40px)] [&>p]:flex-[1_1_320px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: A.icon && A.icon.info ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.icon.info(18) }) : null }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { children: [
          lyDoLai(O3.bad),
          " Đăng nhập lại bằng mật khẩu máy chủ để thấy đơn chuyển khoản, phản ánh, bài nộp và câu hỏi Mentor."
        ] }),
        nutLai()
      ] }) : null
    ] });
  }
  function dash() {
    const SC = A.studio && A.studio.course ? Qt.courseList().map((c) => A.studio.course(c.id)) : [];
    const S = [
      ["Khóa học", Qt.W.COURSES.length, Qt.secHref("courses")],
      [
        "Bài học có nội dung",
        SC.length ? SC.reduce((n, x) => n + x.done, 0) + " / " + SC.reduce((n, x) => n + (x.total || 0), 0) : "…",
        Qt.secHref("courses")
      ],
      [
        "Câu trong bài học",
        Qt.count(
          () => [Qt.W.VSTEP_SESSIONS].concat(Object.values(Qt.W.COURSE_SESSIONS || {})).reduce(
            (n, L) => n + (Array.isArray(L) ? L : []).filter((x) => x && x.parts).reduce((t, x) => t + x.parts.reduce((u, p) => u + (p.pages || []).length, 0), 0),
            0
          )
        ),
        Qt.secHref("courses")
      ],
      ["Đề luyện tập", Qt.W.PRACTICE.length, "PRACTICE"],
      [
        "Câu hỏi luyện tập",
        Qt.count(
          () => Qt.W.PRACTICE.reduce((t, x) => t + [x].concat(x.blocks || []).reduce((m, y) => m + (y.qs ? y.qs.length : 0), 0), 0)
        ),
        "PRACTICE"
      ],
      ["Đề thi thử", Qt.W.MOCKS.length, "MOCKS"],
      ["Từ trong Bộ sưu tập", Qt.count(() => Qt.W.VTOPICS.reduce((t, x) => t + x.words.length, 0)), "VTOPICS"],
      ["Module", Object.keys(Qt.W.MODULES).length, Qt.secHref("modhub")],
      [
        "Câu thoại của các bé",
        Qt.count(
          () => Object.values(Qt.W.BUDDIES).reduce((t, b) => t + Object.values(b.lines).flat().length, 0) + Object.values(Qt.W.BUBBLES).reduce((t, b) => t + Object.values(b).flat().length, 0)
        ),
        "BUDDIES"
      ]
    ];
    const dr = Qt.draftKeys(), log = Qt.readJSON(Qt.LK, []).slice(-5).reverse();
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Tổng quan" }) }) }),
      todoCard(),
      (Qt.W.RULES || {}).selling === true && (Qt.W.RULES || {}).googleOn !== true ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "App đang bán thật nhưng còn chặn Google" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "qtr-btn pri sm", href: Qt.secHref("moban"), children: "Mở lại cho Google" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: "Khách tìm trên Google chưa thấy app. Bật xong, bạn nhớ xuất bản." })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "grid grid-cols-[1fr_1fr] gap-4 max-1000:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", "data-tour-at": "dash-draft", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Thay đổi chưa xuất bản" }),
            dr.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-tag amb", children: "Học viên chưa thấy" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "qtr-btn pri sm", href: Qt.secHref("publish"), children: "Xem các bước xuất bản" })
            ] }) : null
          ] }),
          dr.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-ul", children: dr.map((k, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: Qt.enc(k, []), children: Qt.drName(k) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: (Qt.secOfKey(k) || {}).g || "" })
            ] }, iK)) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: chuoi`${window.ITTS_KHO ? "Nháp bài học, đề lưu trên máy chủ, mục khác lưu trên máy này." : "Bản nháp chỉ lưu trên máy này."} ${localStorage.getItem(Qt.PK) !== "0" ? "App trên máy này đang hiển thị bản nháp." : "Bạn bật “Xem trước bản nháp” để xem trong app."}` })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Máy này không có bản nháp nào chờ xuất bản. Bản nháp ở máy khác không hiện ở đây." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Hoạt động gần đây" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "qtr-btn ghost sm", href: Qt.secHref("history"), children: "Xem tất cả" })
          ] }),
          log.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-ul", children: log.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: x.what }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: Qt.dtx(x.at) })
          ] }, iK)) }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Chưa có thay đổi nào." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-stats", "data-tour-at": "dash-stats", children: S.map((s, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-stat", href: s[2][0] === "#" ? s[2] : Qt.STUDIO_KEYS.includes(s[2]) ? Qt.studioHash(s[2], []) : Qt.enc(s[2], []), children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: s[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: s[1] })
      ] }, iK)) })
    ] });
  }
  function guides() {
    const L = (Array.isArray(Qt.W.ADMIN_GUIDES) ? Qt.W.ADMIN_GUIDES : []).filter((t) => t && t.on !== false && t.title);
    const P = A.ADMIN_TOUR_PAGES || {}, st = Qt.readJSON("itts-admtour-state", {}), seen = (pg) => !!((st.pages || {})[pg] || {}).done;
    const groups = [...new Set(L.map((t) => t.group || "Khác"))];
    const task = (t) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("details", { className: "qtr-grp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("summary", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: t.title }),
        t.tour && seen(t.tour) ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-tag grn", children: "Đã xem hướng dẫn" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "text-13 text-faint mr-auto", children: chuoi`${(t.steps || []).length} bước` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-gbody", children: [
        t.when ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: t.when }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ol", { className: "qtr-ol", children: (t.steps || []).filter(Boolean).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: x }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-row", children: [
          t.tour && P[t.tour] && A.tour ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-a": "admtour", "data-pg": t.tour, children: "Chỉ tôi làm" }) : null,
          t.open ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost sm", href: t.open, children: [
            "Mở trang ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.chev })
          ] }) : null
        ] })
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Hướng dẫn sử dụng" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Đây là những việc bạn hay làm, mỗi việc có các bước cụ thể. Nút “Chỉ tôi làm” mở đúng trang và hướng dẫn từng bước ngay trên đó. Muốn xem lại hướng dẫn của trang đang mở, bạn bấm nút Hướng dẫn trên thanh trên cùng." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ra", "data-tour-at": "gd-start", children: [
          A.tour ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-a": "admtour", "data-pg": "main", children: "Xem lại tour chính" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-a": "admtourreset", children: "Hiện lại hướng dẫn lần đầu" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card border-[#F2C46D] bg-[#FFF8EA] text-14", "data-tour-at": "gd-limits", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Giới hạn hiện tại của bản này" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("ul", { className: "qtr-ol", children: [
          window.ITTS_KHO ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: "Nháp bài học, đề nằm trên máy chủ. Nháp các mục khác và lịch sử thay đổi chỉ nằm trong trình duyệt đang dùng." }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
              "Trang quản trị chưa có máy chủ riêng nên bản nháp và lịch sử thay đổi nằm trong trình duyệt đang dùng. Dữ liệu này sẽ mất nếu bạn xóa dữ liệu duyệt web hoặc đổi máy, nên ",
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: Qt.secHref("publish"), children: "tải bản sao lưu" }),
              " sau mỗi buổi làm việc."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: "Bạn chưa tự đưa nội dung lên app bằng một nút. Bạn tải file rồi gửi người phụ trách kỹ thuật." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: chuoi`Ở mục Câu học viên hay vấp, bạn chỉ thấy những gì gửi từ trình duyệt này${Qt.APP_URL ? " (trang quản trị chạy riêng không thấy dữ liệu của app)" : ""}.` }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: "Đoạn nghe dùng giọng đọc của máy nếu chưa dán link file ghi âm." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { "data-tour-at": "gd-tasks", children: rong(
        groups.map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: g }) }),
          L.filter((t) => (t.group || "Khác") === g).map((x, iK2) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_react6.Fragment, { children: task(x) }, iK2))
        ] }, iK))
      ) || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Chưa có việc nào. Thêm ở thẻ Sửa sổ tay công việc." }) }) })
    ] });
  }
  function xbKhoi(n, co) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-file", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "2. Xuất bản cho học viên" }),
      Qt.XB.err ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "exp-note warn", role: "alert", style: css("margin:8px 0 12px"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.icon.info(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: Qt.xbLoi(Qt.XB.err) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: "Học viên thấy nội dung mới sau khoảng một phút, khi mở hoặc tải lại app." }),
      Qt.XB.err === "key" ? nutLai() : null,
      co ? khoXuat() : null,
      n || Qt.XB.err && Qt.XB.err !== "key" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-row", children: [
        n ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn pri", "data-a": "xuatban", disabled: !!Qt.XB.err, children: chuoi`Xuất bản ${n} mục đã sửa` }) : null,
        Qt.XB.err && Qt.XB.err !== "key" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn ghost", "data-a": "xbtai", children: "Thử lại" }) : null
      ] }) : null,
      Qt.XB.list && Qt.XB.list.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { style: css("margin-top:18px"), children: "Các lần xuất bản gần đây" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Lúc" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Đã sửa" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: Qt.XB.list.slice(0, 10).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: Qt.xbLuc(x.at) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
              x.note || "",
              x.by ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: x.by })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: i ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn sm ghost", "data-a": "xblai", "data-id": x.id, children: "Dùng lại" }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_jsx_runtime10.Fragment, { children: "Đang dùng" }) })
          ] }, i)) })
        ] }) })
      ] }) : null
    ] });
  }
  function publish() {
    const dr = Qt.draftKeys(), m = Qt.merged(), MC = !!window.ITTS_MAY_CHU, KHO = window.ITTS_KHO, may = KHO ? A.khoQt.ngoai() : dr;
    if (MC && !Qt.XB.list && !Qt.XB.busy) Qt.xbTai();
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Xuất bản & sao lưu" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "qtr-mute", children: [
          KHO ? "Nội dung bạn lưu mới là bản nháp. Học viên thấy sau khi " : "Nội dung bạn lưu mới là bản nháp trên máy này. Học viên thấy sau khi ",
          MC ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_jsx_runtime10.Fragment, { children: "bạn bấm Xuất bản" }) : Qt.techWho() ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: Qt.techWho() }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_jsx_runtime10.Fragment, { children: "người phụ trách kỹ thuật" }),
          chuoi`${MC ? "" : " đưa file lên app"}.`
        ] })
      ] }) }),
      may.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "exp-note warn", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.icon.info(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: chuoi`Học viên chưa thấy ${may.length} mục bạn đã sửa:` }),
          chuoi` ${may.map(Qt.drName).join(", ")}. Các mục này chỉ có trên máy này, máy khác không thấy.`
        ] })
      ] }) : KHO && KHO.nhap().length ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "exp-note", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.icon.check(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: "Không còn mục nào chờ xuất bản." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-preview", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "1. Xem trước" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: "Bạn bật “Xem trước bản nháp” ở thanh trên rồi bấm “Mở app”. Chỉ app trên máy này dùng bản nháp, học viên khác chưa bị ảnh hưởng." })
      ] }),
      MC ? xbKhoi(KHO ? may.length + A.khoQt.chon().length : dr.length, !!KHO) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-file", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "2. Tải file và nhờ đưa lên app" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("ol", { className: "qtr-ol", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: "Tải file nội dung bên dưới. File có mọi thứ bạn đã sửa trên máy này." }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("li", { children: [
            "Gửi file cho ",
            Qt.techWho() ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: Qt.techWho() }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
              "người quản lý trung tâm",
              A.zaloNum && A.zaloNum() ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                " (",
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: chuoi`https://zalo.me/${A.zaloNum()}`, target: "_blank", rel: "noopener", children: "nhắn Zalo" }),
                ")"
              ] }) : null
            ] }),
            ", kèm lời nhắn “Nhờ đưa file này lên app”.",
            Qt.techWho() ? null : /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
              " Quản lý ghi tên người đưa file lên app ở ",
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: Qt.secHref("CONTACT"), children: "Thông tin trung tâm" }),
              " để lần sau gửi thẳng."
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: "Khoảng 10 phút sau khi file được đưa lên, học viên mở app là thấy." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn pri", "data-a": "dlpub", children: "Tải file xuất bản" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn ghost", "data-a": "markpub", children: "Đánh dấu đã xuất bản" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: "Chỉ khi app đã được đăng lại, bạn mới bấm “Đánh dấu đã xuất bản”. Nút này chỉ tắt lời nhắc ở trang quản trị, không đưa nội dung tới học viên." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card", "data-tour-at": "pub-backup", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "3. Sao lưu và khôi phục" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn ghost", "data-a": "backup", children: "Tải bản sao lưu (.json)" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: "qtr-btn ghost", children: [
            "Nhập từ file sao lưu",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(O, { type: "file", accept: ".json,application/json", "data-a": "import", hidden: true })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-btn ghost danger", "data-a": "dropdraft", children: KHO ? "Bỏ nháp của tôi" : "Bỏ toàn bộ bản nháp" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "qtr-help", children: [
          "Bản sao lưu có mọi nội dung bạn đã sửa so với nội dung gốc. Khi bạn nhập file, nội dung được đưa vào bản nháp để xem lại trước khi xuất bản. Chỉ muốn bỏ một lần lưu thì vào ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: Qt.secHref("history"), children: "Lịch sử thay đổi" }),
          "."
        ] })
      ] })
    ] });
  }
  function history() {
    const SN = Qt.snaps().map((x) => x.at), log = Qt.readJSON(Qt.LK, []).slice().reverse(), P = A.pager("log", log, { admin: true });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Lịch sử thay đổi" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "50 thao tác gần nhất trên máy này. Bấm Quay về bản trước để bỏ một lần lưu và mọi sửa đổi sau đó ở cùng mục." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", "data-pgl": "log", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Thời gian" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Thay đổi" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: rong(
            P.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "qtr-nowrap", children: Qt.dtx(x.at) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
                x.what,
                x.by ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: x.by })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "act", children: x.snap && SN.includes(x.snap) ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "backto", "data-at": x.snap, children: "Quay về bản trước" }) : null })
            ] }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { colSpan: 2, className: "qtr-empty", children: "Chưa có lần lưu nào trên trình duyệt này. Mỗi lần bấm Lưu khi sửa nội dung sẽ được ghi lại ở đây." }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: P.html })
      ] })
    ] });
  }
  function rpNote() {
    if (Qt.RP.list && !Qt.RP.err) return null;
    const S = A.ordAdmin ? A.ordAdmin.state() : {};
    if (S.need)
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "exp-note warn qtr-need mt-3.5 flex-wrap max-700:[&_p]:flex-[1_1_calc(100%_-_40px)] [&>p]:flex-[1_1_320px]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.icon.info(18) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { children: [
          "Danh sách bên dưới mới chỉ có phản ánh trên máy này. ",
          lyDoLai(S.bad),
          " Đăng nhập lại bằng mật khẩu máy chủ để thấy phản ánh gửi từ máy học viên."
        ] }),
        nutLai()
      ] });
    if (!Qt.rpApi() || !Qt.RP.err) return Qt.RP.busy ? qtrBusy("Đang tải phản ánh…") : null;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "exp-note warn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "exp-ic", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: A.icon.info(18) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: /^(key|action)$/.test(Qt.RP.err) ? "Máy chủ bản cũ chưa nhận phản ánh. Danh sách và trạng thái bên dưới chỉ có trên máy này, phản ánh khác nằm ở Zalo của trung tâm." : "Chưa tải được phản ánh từ máy chủ. App tự thử lại sau ít phút." })
    ] });
  }
  function reports() {
    Qt.rpLoad();
    const all = Qt.rpAll().reverse(), cnt = (k) => all.filter((r) => r.status === k).length;
    const list3 = Qt.rpFilter === "all" ? all : all.filter((r) => r.status === Qt.rpFilter), P = A.pager("reports", list3, { admin: true, key: Qt.rpFilter });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Phản ánh của học viên" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: chuoi`Đây là phản ánh học viên gửi từ từng câu, hoạt động hoặc bài thi. Bạn bấm Sửa câu này để mở đúng chỗ. ${Qt.RP.list ? chuoi`Danh sách và trạng thái dùng chung cho mọi máy quản trị${all.some((r) => !r._s) ? ", trừ phản ánh ghi “Chỉ trên máy này”." : "."}` : ""}` })
        ] }),
        Qt.rpApi() && Qt.rpKey() ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", role: "status", children: Qt.RP.busy ? "Đang cập nhật…" : Qt.RP.at ? chuoi`Cập nhật lúc ${Qt.dtx(Qt.RP.at)}` : "" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-a": "rpreload", disabled: !!Qt.RP.busy, children: "Tải lại" })
        ] }) : null
      ] }),
      rpNote(),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-chips", "data-tour-at": "rp-filter", role: "group", "aria-label": "Lọc theo trạng thái", children: [["all", "Tất cả", all.length]].concat(Qt.RST.map((x) => [x[0], x[1], cnt(x[0])])).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "qtr-chip", "data-a": "rpf", "data-f": x[0], "aria-pressed": Qt.rpFilter === x[0], children: [
        x[1],
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: x[2] })
      ] }, iK)) }),
      Qt.rpFilter !== "all" && all.length > list3.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "qtr-mute", role: "status", children: [
        "Đang lọc: ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: Qt.RST.find((x) => x[0] === Qt.rpFilter)[1] }),
        chuoi` · ${list3.length} trong ${all.length} phản ánh. `,
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "rpf", "data-f": "all", children: "Xem tất cả" })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", "data-pgl": "reports", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { className: "qtr-tbl xep qtr-rp [&_td]:align-top", "data-tour-at": "rp-table", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Thời gian" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Vị trí" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Loại" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Mô tả của học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Trạng thái" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: rong(
            P.rows.map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "qtr-nowrap", children: Qt.dtx(r.at) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
                Qt.rpCourse(r) ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "qtr-mute", children: Qt.rpCourse(r) }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {})
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: r.where }),
                r.q ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "qtr-mute", children: chuoi`Câu ${r.q}` })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: r.reason }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
                r.text ? r.text : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: "(không có)" }),
                r.name || r.phone ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("small", { className: "qtr-mute", children: [
                    chuoi`${r.name || "Học viên"} gửi`,
                    r.phone ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                      " · ",
                      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { href: chuoi`https://zalo.me/${r.phone}`, target: "_blank", rel: "noopener", title: "Nhắn Zalo", children: r.phone })
                    ] }) : null
                  ] })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Chon, { className: "qtr-in qtr-st", "data-rp": r.id, "aria-label": "Trạng thái", children: Qt.RST.map((x, iK2) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Muc, { value: x[0], selected: !!(r.status === x[0]), children: x[1] }, iK2)) }),
                r.by && r.status !== "new" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "qtr-mute", children: r.by })
                ] }) : null,
                Qt.RP.list && !r._s ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "qtr-mute", children: "Chỉ trên máy này" })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ra", children: [
                Qt.rpEdit(r) ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost sm", "data-rpgo": r.id, href: Qt.rpEdit(r), children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.edit }),
                  " Sửa câu này"
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost sm", href: Qt.appHref(r.link || ""), ...Qt.appTarget, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.ext }),
                  " Xem trong app"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "qtr-btn ghost sm danger", "data-a": "rpdel", "data-id": r.id, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.trash }),
                  " Xóa"
                ] })
              ] }) })
            ] }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { colSpan: 6, className: "qtr-empty", children: all.length ? Qt.rpFilter === "new" ? "Không có phản ánh mới. Các phản ánh đã xử lý nằm ở bộ lọc khác." : "Không có phản ánh nào ở trạng thái này." : "Chưa có phản ánh nào. Khi học viên bấm nút “Phản ánh” ở một câu trong app, phản ánh sẽ hiện ở đây." }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: P.html })
      ] })
    ] });
  }
  function paceReport() {
    const P = A.pace, real = (A.store.get().pace || {}).s || [], realS = P.stats();
    const sample = realS.R == null, raw = sample ? Qt.paceSample() : real, S = sample ? P.stats(raw) : realS, V = P.valid(raw);
    const med = (L) => {
      const a = L.slice().sort((x2, y) => x2 - y), m = a.length >> 1;
      return a.length ? a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2 : 0;
    };
    const x = (v) => v == null ? "–" : "gấp " + v.toFixed(1).replace(".", ",");
    const pct = (v) => v == null ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: "không chấm" }) : chuoi`${Math.round(v * 100)}%`;
    const sec = (v) => v >= 60 ? A.fmt(Math.round(v)) : Math.round(v) + " giây";
    const src = (kd) => kd[0] === "l" ? "Bài học" : "Luyện tập";
    const look = (o) => o.slow && o.acc != null && o.acc < 0.7 ? ["amb", "Lâu và hay sai", "Đề có thể khó hiểu hoặc đáp án gây tranh cãi. Đọc lại đề, đáp án, thêm giải thích."] : o.rushy ? ["amb", "Hay làm vội", "Học viên chọn nhanh rồi sai. Cân nhắc thêm gợi ý hoặc nhắc đọc kỹ."] : o.acc != null && o.acc < 0.6 ? ["amb", "Hay sai", "Kiểm tra đáp án đúng, câu nhiễu có quá giống đáp án không."] : o.slow ? ["amb", "Lâu hơn dự kiến", "Nội dung dài hoặc hướng dẫn chưa rõ. Cân nhắc rút gọn, chia nhỏ."] : ["grn", "Ổn", ""];
    const tag3 = (o) => {
      const l = look(o);
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: chuoi`qtr-tag ${l[0]}`, title: l[2] ? l[2] : void 0, children: l[1] });
    };
    const kinds = S.kinds.filter((k) => k.enough).sort((a, b) => (b.Rk || 0) - (a.Rk || 0));
    const kindRows = rong(
      kinds.map((k, iK) => {
        const L = V.filter((s) => s.kd === k.kd);
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: k.name }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: src(k.kd) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: k.n }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: sec(med(L.map((s) => s.t))) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: x(k.Rk) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: pct(k.acc) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "qtr-nowrap", children: tag3(k) })
        ] }, iK);
      })
    );
    const where = (k) => {
      const p = k.split(":");
      if (p[0] === "l") {
        const si = Qt.W.VSTEP_SESSIONS.findIndex((x2) => x2.id === p[1]), ses = Qt.W.VSTEP_SESSIONS[si];
        return ses ? {
          w: `Bài ${ses.no} · Phần ${+p[2] + 1} · ${A.sttMan && ses.parts[p[2]] ? "Câu " + A.sttMan(ses.parts[p[2]], parseInt(p[3], 10), +p[3].split(".")[1] || 0) : ""}`,
          ed: `#/soan/khoa-hoc/${A.MAIN_COURSE || "vstep-b1ft"}/${si}/${p[2]}/${parseInt(p[3], 10)}`,
          app: A.url.lesson(p[1], +p[2])
        } : null;
      }
      if (p[0] === "q") {
        const mb = /^(.*)~(\d+)$/.exec(p[1]), ti = Qt.W.PRACTICE.findIndex((x2) => x2.id === (mb ? mb[1] : p[1])), T = Qt.W.PRACTICE[ti];
        if (T && mb)
          return { w: `${T.title} · Phần ${+mb[2] + 1} · Câu ${+p[2] + 1}`, ed: Qt.enc("PRACTICE", [ti, "blocks", +mb[2], "qs", +p[2]]), app: A.url.exam(mb[1]) };
        return T ? { w: `${T.title} · Câu ${+p[2] + 1}`, ed: Qt.enc("PRACTICE", [ti, "qs", +p[2]]), app: A.url.exam(p[1]) } : null;
      }
      return null;
    };
    const slowAt = Math.max(1.3, 1.6 * (S.R || 1));
    const by = {};
    V.forEach((s) => {
      const id = s.k.split(":").slice(0, s.k[0] === "q" ? 3 : 4).join(":");
      (by[id] = by[id] || []).push(s);
    });
    const acts = Object.keys(by).map((id) => {
      const L = by[id], g = L.filter((s) => s.ok != null), r = med(L.map((s) => s.t / s.e)), acc = g.length ? g.filter((s) => s.ok).length / g.length : null, rush = L.filter(P.rushed).length;
      const o = { id, L, w: where(id), kd: L[0].kd, t: med(L.map((s) => s.t)), r, acc, rush, slow: L.length >= 3 && r >= slowAt, rushy: rush >= 3 };
      o.score = (o.slow ? 2 : 0) + (acc != null && acc < 0.7 ? 2 : 0) + (o.rushy ? 1 : 0) + r / 10;
      return o;
    }).filter((a) => a.w).sort((a, b) => b.score - a.score).slice(0, 12);
    const flagged = acts.filter((a) => look(a)[1] !== "Ổn").length;
    const actRows = rong(
      acts.map((a, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { style: css("min-width:220px"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: a.w.w }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "qtr-mute", children: P.label(a.kd) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: a.L.length }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: sec(a.t) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: x(a.r) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: pct(a.acc) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { style: css("min-width:220px"), children: [
          tag3(a),
          look(a)[2] ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: "qtr-mute", children: look(a)[2] })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost sm", href: a.w.ed, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.edit }),
            " Sửa nội dung"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "qtr-ib", href: Qt.appHref(a.w.app), ...Qt.appTarget, "aria-label": "Xem trong app", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.ext }) })
        ] }) })
      ] }, iK))
    );
    const tbl = (head2, rows, empty) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { className: "qtr-tbl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tr", { children: head2.map((h, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { className: h === "" ? "act" : void 0, children: h || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "vh", children: "Thao tác" }) }, iK)) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: rows || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { colSpan: head2.length, className: "qtr-empty", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: empty }) }) }) })
    ] }) });
    const tiles = [
      ["Lượt làm đã ghi nhận", V.length],
      ["Câu nên xem lại", flagged],
      ["Dạng câu học viên làm lâu", kinds.filter((k) => k.slow).length]
    ];
    const banner = sample ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card border-[#F2C46D] bg-[#FFF8EA] text-14", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-tag amb", children: "Số liệu mẫu" }),
      chuoi` Vì chưa đủ lượt làm thật, bảng dưới đang dùng số liệu mẫu để bạn làm quen. Nút Sửa nội dung vẫn mở đúng câu thật. ${realS.need < 15 ? chuoi`Trên máy này đã có ${15 - realS.need}/15 lượt làm thật.` : ""} Khi app có máy chủ, số liệu của mọi học viên sẽ thay vào đây.`
    ] }) : null;
    const tech = /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("details", { className: "qtr-card qtr-grp", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("summary", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: "Cách tính số liệu (dành cho kỹ thuật)" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-help", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: "App đo thời gian học viên thật sự thao tác trên mỗi trang bài học và mỗi câu Luyện nhanh, Luyện dạng (không tính lúc rời tab, đứng yên quá lâu; tải lại trang thì cộng tiếp). “So với dự kiến” = thời gian thật chia thời gian ước theo độ dài nội dung. Học viên không thấy đồng hồ, chỉ nhận gợi ý bằng lời." }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: "“Lâu hơn dự kiến”: trung vị chậm hơn 1,6 lần nhịp chung (và hơn 1,3 lần dự kiến). Cần ít nhất 15 lượt chung và 5 lượt cùng dạng. “Làm vội”: trả lời dưới 1/3 thời gian dự kiến mà sai, từ 3 lần trở lên." }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { children: chuoi`Bản demo chưa có máy chủ nên chỉ đọc được số liệu của trình duyệt này${Qt.APP_URL ? " (trang quản trị chạy riêng không thấy số liệu của app)" : ""}. Cần backend: gửi lượt đo về máy chủ, gộp nhiều học viên, lấy trung vị của mọi học viên làm mốc cho từng câu. Xem docs/02-ghi-chu-tinh-nang.md, mục Nhịp học.` })
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Câu học viên hay vấp" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: "Đây là những câu học viên làm lâu bất thường hoặc hay sai. Bạn dựa vào đó để sửa đề, thêm gợi ý hoặc giải thích rõ hơn." })
      ] }) }),
      banner,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-stats", children: tiles.map((t, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-stat", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: t[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: t[1] })
      ] }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Câu nên xem lại trước" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: "Xếp từ đáng xem nhất, kèm gợi ý nên sửa gì." }),
        tbl(["Vị trí", "Lượt làm", "Thời gian thường mất", "So với dự kiến", "Tỉ lệ đúng", "Nhận xét", ""], actRows, "Chưa có lượt làm nào.")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { children: "Theo dạng câu" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-help", children: "Dạng câu nào cả lớp làm lâu hoặc hay sai, để xem lại cách ra đề của cả template." }),
        tbl(
          ["Dạng câu", "Ở đâu", "Lượt làm", "Thời gian thường mất", "So với dự kiến", "Tỉ lệ đúng", "Nhận xét"],
          kindRows,
          "Chưa dạng câu nào đủ 5 lượt làm."
        )
      ] }),
      tech
    ] });
  }
  function consults() {
    const all = A.consults().slice().reverse(), cnt = (k) => all.filter((r) => r.status === k).length;
    const list3 = Qt.csFilter === "all" ? all : all.filter((r) => r.status === Qt.csFilter), P = A.pager("consults", list3, { admin: true, key: Qt.csFilter });
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: "Yêu cầu tư vấn" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "qtr-mute", children: chuoi`Khi học viên chọn “${(Qt.W.CONSULT || {}).title || "Hỏi tư vấn trước"}” trong app, yêu cầu sẽ hiện ở đây. Dòng ghi "Qua Zalo" là học viên đã mở Zalo của trung tâm để nhắn trực tiếp. Dòng có số điện thoại là học viên chờ trung tâm gọi lại. Liên hệ xong, bạn đổi trạng thái để dễ theo dõi. Bản demo chưa có máy chủ nên bạn chỉ thấy yêu cầu gửi từ trình duyệt này${Qt.APP_URL ? " (trang quản trị chạy riêng không thấy dữ liệu của app)" : ""}.` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { className: "qtr-btn ghost", href: Qt.secHref("CONSULT"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.edit }),
          " Sửa chữ, bật tắt"
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-chips", "data-tour-at": "cs-filter", role: "group", "aria-label": "Lọc theo trạng thái", children: [["all", "Tất cả", all.length]].concat(Qt.CST.map((x) => [x[0], x[1], cnt(x[0])])).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("button", { className: "qtr-chip", "data-a": "csf", "data-f": x[0], "aria-pressed": Qt.csFilter === x[0], children: [
        x[1],
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: x[2] })
      ] }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", "data-pgl": "consults", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("table", { className: "qtr-tbl", "data-tour-at": "cs-table", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Gửi lúc" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Đang xem" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Muốn hỏi" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { children: "Trạng thái" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "vh", children: "Thao tác" }) })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tbody", { children: rong(
            P.rows.map((r, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "qtr-nowrap", children: Qt.dtx(r.at) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("td", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("b", { children: r.name || "" }),
                r.via === "zalo" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  r.name ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: "Qua Zalo" })
                ] }) : null,
                r.phone ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {}),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { className: "qtr-mute", href: chuoi`tel:${r.phone}`, children: r.phone })
                ] }) : null
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: r.topic || "" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { style: css("white-space:pre-line"), children: r.note ? r.note : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "qtr-mute", children: "(không ghi)" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Chon, { className: "qtr-in qtr-st", "data-cs": r.id, "aria-label": "Trạng thái", children: Qt.CST.map((x, iK2) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Muc, { value: x[0], selected: !!(r.status === x[0]), children: x[1] }, iK2)) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { className: "qtr-ib danger", "data-a": "csdel", "data-id": r.id, "aria-label": "Xóa yêu cầu", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: Qt.IC.trash }) }) }) })
            ] }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("td", { colSpan: 6, className: "qtr-empty", children: all.length ? Qt.csFilter === "new" ? "Không có yêu cầu mới. Các yêu cầu đã liên hệ nằm ở bộ lọc khác." : "Không có yêu cầu nào ở trạng thái này." : chuoi`Chưa có yêu cầu tư vấn nào. Khi học viên chọn “${(Qt.W.CONSULT || {}).title || "Hỏi tư vấn trước"}” trong app, yêu cầu sẽ hiện ở đây.` }) }) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_html8.Html, { h: P.html })
      ] })
    ] });
  }
  function search() {
    const nq = Qt.norm(Qt.q.trim()), out = [], dup = {};
    const walk = (key, path, v) => {
      if (out.length >= 80) return;
      if (Qt.isScalar(v)) {
        if (v != null && Qt.norm(v).includes(nq)) out.push([key, path, String(v)]);
        return;
      }
      if (Array.isArray(v)) v.forEach((x, i) => walk(key, path.concat(i), x));
      else
        Object.keys(v).forEach((k) => {
          if (Qt.norm(k).includes(nq) && Qt.isScalar(v[k]) === false) out.push([key, path.concat(k), k]);
          walk(key, path.concat(k), v[k]);
        });
    };
    const Nv2 = A.nvQt, han = !Qt.PORTAL && Nv2.han();
    Qt.KEYS.forEach((k) => (!han || Nv2.duoc((Qt.secOfKey(k) || {}).id)) && walk(k, [], Qt.W[k]));
    const target = (key, path) => {
      let p = path.slice(0, -1);
      while (p.length) {
        const par = Qt.get(key, p.slice(0, -1)), v = Qt.get(key, p);
        if (!Qt.isScalar(v) && !(Array.isArray(v) && v.every(Qt.isScalar)) && !(Array.isArray(v) && Array.isArray(par) && v.every(Qt.isScalar) && v.length <= 4))
          break;
        p = p.slice(0, -1);
      }
      return p;
    };
    const hl = (s) => {
      const n = Qt.norm(s), i = n.indexOf(nq);
      if (i < 0) return s.slice(0, 140);
      const a = Math.max(0, i - 50);
      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
        (a ? "…" : "") + s.slice(a, i),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("mark", { children: s.slice(i, i + nq.length) }),
        s.slice(i + nq.length, i + nq.length + 80),
        s.length > i + nq.length + 80 ? "…" : ""
      ] });
    };
    const pages = [], seen = {};
    const addPg = (id, label, old) => {
      const sc = Qt.SEC[id];
      if (!sc || seen[id] || !Nv2.duoc(id)) return;
      seen[id] = 1;
      const par = Qt.TAB_OF[id] && Qt.TAB_OF[id].id !== id ? Qt.TAB_OF[id] : null;
      pages.push({ href: Qt.secHref(id), where: [sc.g].concat(par && par.name !== sc.g ? [par.name] : []).join(" › "), name: sc.name, old });
    };
    Object.keys(Qt.SEC).forEach((id) => {
      const sc = Qt.SEC[id];
      if (Qt.norm(sc.name).includes(nq) || Qt.norm(Qt.KEY_NAME[id] || "").includes(nq)) addPg(id, "");
      (sc.tabs || []).forEach(([l, t]) => {
        if (Qt.norm(l).includes(nq)) addPg(t, l);
      });
    });
    Object.keys(Qt.OLD_NAMES).forEach((n) => {
      if (Qt.norm(n).includes(nq)) addPg(Qt.OLD_NAMES[n], n, n);
    });
    if (!Qt.PORTAL)
      Qt.VIEC().filter((v) => !han || Object.keys(Qt.SEC).some((id) => Nv2.duoc(id) && Qt.secHref(id) === v[1])).filter((v) => [v[0]].concat(v[3]).some((n) => Qt.norm(n).includes(nq) || nq.length > 4 && nq.includes(Qt.norm(n)))).reverse().forEach((v) => pages.unshift({ href: v[1], where: v[2], name: v[0] }));
    Qt.modIds().forEach((mid) => {
      if (!han && Qt.norm(Qt.modName(mid)).includes(nq))
        pages.push({ href: "#/module/" + encodeURIComponent(mid), where: "Nội dung học › Module", name: Qt.modName(mid) });
    });
    const dg = Qt.q.replace(/\D/g, ""), hit = (t) => Qt.norm(t).includes(nq) || dg.length >= 4 && String(t).replace(/\D/g, "").includes(dg);
    let ppl = [];
    if (!Qt.PORTAL) {
      (A.ordAdmin && A.ordAdmin.list() || []).forEach((o) => {
        const t = [o.name, o.phone, o.email, o.ref || o.id].filter(Boolean).join(" · ");
        if (hit(t) || nq.replace(/[^a-z0-9]/g, "").length > 3 && A.ordAdmin.hit(o, nq)) ppl.push(["orders", t, o.what, o.ref || o.id]);
      });
      A.consults().forEach((r) => {
        const t = [r.name, r.phone, r.email].filter(Boolean).join(" · ");
        if (hit(t)) ppl.push(["consults", t, r.topic || r.want || ""]);
      });
      (A.erAdmin ? A.erAdmin.list() : []).forEach((r) => {
        const o = r.info || {}, t = [o.fullName, o.phone, o.email, r.id].filter(Boolean).join(" · ");
        if (hit(t)) ppl.push(["examregs", t, r.exam || ""]);
      });
      Qt.rpAll().forEach((r) => {
        const t = [r.name, r.phone, r.email].filter(Boolean).join(" · ");
        if (t && hit(t)) ppl.push(["reports", t, r.note || r.text || ""]);
      });
    }
    if (han) ppl = ppl.filter((x) => Nv2.duoc(x[0]));
    const pplHtml = ppl.length ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "qtr-res-h", children: "Học viên, đơn" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-res", children: ppl.slice(0, 20).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { href: Qt.secHref(x[0]), "data-ordq": x[3] ? x[3] : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: Qt.SEC[x[0]].name }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
          hl(x[1]),
          x[2] ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: String(x[2]).slice(0, 80) })
          ] }) : null
        ] })
      ] }) }, iK)) })
    ] }) : null;
    const pgHtml = pages.length && !Qt.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "qtr-card flush", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { className: "qtr-res-h", children: "Trang" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-res", children: pages.slice(0, 12).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { href: x.href, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { children: x.where }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
          hl(x.name),
          x.old ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("small", { children: [
              "(tên cũ: ",
              hl(x.old),
              ")"
            ] })
          ] }) : null
        ] })
      ] }) }, iK)) })
    ] }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h1", { children: chuoi`Kết quả tìm “${Qt.q}”` }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("p", { className: "qtr-mute", children: [
          A.ordAdmin && A.ordAdmin.state().need && !Qt.PORTAL && !han ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
            "Chưa tìm trong đơn chuyển khoản, bạn đang vào bằng mật khẩu dùng chung. ",
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-a": "admlai", children: "Đăng nhập lại" }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("br", {})
          ] }) : null,
          chuoi`${ppl.length ? chuoi`${ppl.length} học viên, đơn; ` : ""}${pages.length ? chuoi`${pages.length} trang, ` : ""}${out.length >= 80 ? "hơn 80" : out.length} kết quả trong nội dung.`
        ] })
      ] }) }),
      pplHtml,
      pgHtml,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("ul", { className: "qtr-res", children: rong(
        out.map(([k, p, s], iK) => {
          const t = target(k, p), hs = [Qt.STUDIO_KEYS.includes(k) ? Qt.studioHash(k, p) : Qt.enc(k, t), s].join("|");
          if (dup[hs]) return null;
          dup[hs] = 1;
          return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("a", { href: Qt.STUDIO_KEYS.includes(k) ? Qt.studioHash(k, p) : Qt.enc(k, t), "data-hl": Qt.q, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("small", { children: [
              Qt.KEY_NAME[k] || k,
              t.map((x, i) => " › " + Qt.crumbLabel(k, t, i)).join("")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: hl(s) })
          ] }) }, iK);
        })
      ) || /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("li", { className: "qtr-empty", children: "Không có trong nội dung bài." }) }) })
    ] });
  }

  // man/quan-tri/khung.tsx
  var import_react7 = __toESM(require_react());
  var import_html9 = __toESM(require_html());
  var import_jsx_runtime11 = __toESM(require_jsx_runtime());
  var soNhap = () => {
    const K = window.ITTS_KHO, d = Qt.draftKeys();
    return K ? d.filter((k) => !K.laKho(k)).length + K.nhap().filter((x) => !x.u.startsWith("tt:")).length : d.length;
  };
  var mau = (ic) => {
    const m = A.mauMucQt(ic);
    return m ? { "--mi": m } : void 0;
  };
  function nav() {
    const dk = Qt.dirtyKeys(), drk = Qt.draftKeys();
    return Qt.SECTIONS.filter((g) => !g.hidden).map((g, gi) => {
      let nrSum = 0, chSum = 0;
      const doc = !gi || g.items.filter(Qt.shown).length === 1;
      const items = rong(
        g.items.filter(Qt.shown).map((s, iK) => {
          const mn = s.id === "mentorq" && Qt.PORTAL && A.mq ? Qt.mpNavN() : null, nr = Qt.TODO[s.id] ? Qt.TODO[s.id]() + (s.id === "orders" ? Qt.TODO.refund() : 0) : mn ? mn.w : 0;
          const ch = [
            "orders",
            "hocvien",
            "choduyet",
            "moban",
            "doluong",
            "baitap",
            "dash",
            "publish",
            "history",
            "reports",
            "consults",
            "examregs",
            "pace",
            "mentorq",
            "mteam",
            "mtiss",
            "mhome",
            "mstud",
            "missue"
          ].includes(s.id) ? 0 : Qt.navKeys(s).filter((k) => drk.includes(k) || dk.includes(k)).length;
          const on = Qt.navOn(s) && !(s.id === "mentorq" && Qt.mqMsg());
          nrSum += nr;
          chSum += ch;
          return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_react7.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { href: Qt.secHref(s.id), "data-tour-at": chuoi`m-${s.id}`, className: chuoi`qtr-ni${on ? " on" : ""}`, style: mau(doc ? s.ic || g.ic : g.ic), "aria-current": on ? "page" : void 0, children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC[s.ic || g.ic] }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: s.menu || s.name }),
              ch ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "qtr-dot", title: "Có thay đổi chưa xuất bản" }) : null,
              nr ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { className: "min-w-5 h-5 px-1.5 py-0 rounded-full bg-red text-white text-[11.5px] font-bold inline-grid place-items-center flex-none", title: mn ? mn.t : Qt.TODO_N[s.id] || "", children: nr }) : null
            ] }),
            mn ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
              "a",
              {
                href: Qt.secHref("mentorq", "tin-nhan"),
                "data-tour-at": "m-asks",
                className: chuoi`qtr-ni${Qt.mqMsg() ? " on" : ""}`,
                style: mau("chat"),
                "aria-current": Qt.mqMsg() ? "page" : void 0,
                children: [
                  A.icon && A.icon.chat ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: A.icon.chat(18) }) : null,
                  /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "Tin nhắn hỏi" }),
                  mn.a ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { className: "min-w-5 h-5 px-1.5 py-0 rounded-full bg-red text-white text-[11.5px] font-bold inline-grid place-items-center flex-none", title: mn.t, children: mn.a }) : null
                ]
              }
            ) : null
          ] }, iK);
        })
      );
      if (!g.items.some(Qt.shown)) return null;
      if (doc)
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-g qtr-g0", children: items }, gi);
      const open = Qt.navOpenG(g);
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: chuoi`qtr-g${open ? " open" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { type: "button", className: "qtr-gh", style: mau(g.ic), "data-a": "navg", "data-g": g.g, "aria-expanded": open, "data-tour-at": chuoi`g-${gi}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC[g.ic] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: g.g }),
          !open && nrSum ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { className: "min-w-5 h-5 px-1.5 py-0 rounded-full bg-red text-white text-[11.5px] font-bold inline-grid place-items-center flex-none", children: nrSum }) : null,
          !open && chSum ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("i", { className: "qtr-dot", title: "Có thay đổi chưa xuất bản" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC.chev })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-gi", children: items })
      ] }, gi);
    });
  }
  function shell(main, trang = trangDang()) {
    if (Qt.PORTAL) return portalShell(main);
    if (Qt.EMBED)
      return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-main", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        Ruot,
        {
          trang,
          dau: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "flex justify-end sticky top-0 z-4 bg-bg px-0 py-1.5 -mb-2", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { id: "qtr-emb-st", role: "status", className: Qt.embCls(), children: Qt.embTx() }) }),
          children: main
        }
      ) });
    const dk = Qt.dirtyKeys(), cx = trang === "tim" ? null : Qt.dauThe, note = cx && cx.tabs && cx.tabs[cx.act] && Qt.MOD_NOTE[cx.tabs[cx.act][2]], dau = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /^e\//.test(Qt.route) ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: A.rpPin() }) : null,
      cx ? tabHead(cx) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("aside", { className: "qtr-side", id: "qtr-side", "data-tour-at": "nav", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("a", { className: "qtr-brand", href: Qt.secHref(A.nvQt.dau() || "dash"), children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("img", { src: "assets/logo.png", alt: "The Tutors, về Tổng quan", width: 320, height: 164 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("nav", { "aria-label": "Mục quản trị", children: nav() }),
        A.auth && A.auth.isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { className: "qtr-ni hidden max-640:flex", "data-a": "admlogout", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC.logout }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "Đăng xuất" })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "qtr-scrim", "data-a": "menu" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-main", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("header", { className: "qtr-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "qtr-ib qtr-menu", "data-a": "menu", "data-tour-at": "nav", "aria-label": "Mở menu", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC.menu }) }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: "qtr-search", "data-tour-at": "search", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC.search }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              O,
              {
                id: "qtr-q",
                type: "search",
                placeholder: "Tìm học viên, đơn, trang, nội dung…",
                value: Qt.q,
                autoComplete: "off",
                "aria-label": "Tìm học viên, đơn, trang, nội dung"
              }
            )
          ] }),
          Qt.APP_URL || A.nvQt.han() ? null : /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: "flex items-center gap-2 text-[13.5px] font-semibold text-ink2 ml-auto cursor-pointer whitespace-nowrap [&_input]:w-4 [&_input]:h-4 [&_input]:[accent-color:var(--red)]", "data-tour-at": "preview", title: "Bật để app trên máy này dùng bản nháp", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(O, { type: "checkbox", "data-a": "preview", checked: !!(localStorage.getItem(Qt.PK) !== "0") }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "max-640:hidden", children: "Xem trước bản nháp" }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "hidden max-640:inline", children: "Bản nháp" })
          ] }),
          Qt.draftKeys().length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { className: "qtr-btn pri", href: Qt.secHref("publish"), title: "Nội dung đã lưu nháp, học viên chưa thấy. Bấm để xem các bước đưa lên app", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "Bản nháp" }),
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("small", { children: soNhap() })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("a", { className: "qtr-btn ghost", "data-tour-at": "openapp", href: Qt.appHref(""), ...Qt.appTarget, children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC.ext }),
            " Mở app"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: A.coChuBtn("qt") }),
          A.admTourBtn ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: A.admTourBtn() }) : null,
          A.auth && A.auth.isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { className: "qtr-btn ghost qtr-out", "data-a": "admlogout", title: "Đăng xuất tài khoản quản trị trên tab này", "aria-label": "Đăng xuất", children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC.logout }),
            " Đăng xuất"
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Ruot, { trang, dau, cuoi: note ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-help", children: note }) : null, children: main }),
        dk.length ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "qtr-save", "data-tour-at": "savebar", role: "region", "aria-label": "Thay đổi chưa lưu", children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("b", { children: dk.length }),
            chuoi` mục có thay đổi chưa ${A.nvQt.han() ? "gửi duyệt" : "lưu"}: ${dk.map((k) => Qt.KEY_NAME[k] || k).join(", ")}`
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("button", { className: "qtr-btn ghost", "data-a": "revert", children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_html9.Html, { h: Qt.IC.undo }),
              " Hoàn tác"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "qtr-btn pri", "data-a": "save", children: A.nvQt.han() ? "Gửi duyệt" : "Lưu thay đổi" })
          ] })
        ] }) : null
      ] })
    ] });
  }
  function admLogin() {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "mp-login", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("form", { className: "mp-login-card", "data-admform": "", noValidate: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("img", { src: "assets/logo.png", alt: "The Tutors", className: "mp-logo", width: 320, height: 164 }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "eyebrow", children: "Dành cho nhân sự trung tâm" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h1", { children: "Trang quản trị" }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-mute", children: Qt.admLai ? "Dùng mật khẩu máy chủ để mở cả học viên, đơn chuyển khoản, bài nộp. Đăng nhập một lần, máy này nhớ." : "Nhân viên đăng nhập bằng số điện thoại và mật khẩu của mình." }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: "qtr-f", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "Tài khoản hoặc số điện thoại" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(O, { id: "adm-u", className: "qtr-in", autoComplete: "username", spellCheck: false, value: Qt.admLai ? "admin" : "" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: "qtr-f", children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: "Mật khẩu" }),
        pwBox(/* @__PURE__ */ (0, import_jsx_runtime11.jsx)(O, { id: "adm-p", className: "qtr-in", type: "password", autoComplete: "current-password" }))
      ] }),
      Qt.ADMERR ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "mq-err", role: "alert", children: Qt.ADMERR }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", { className: "qtr-btn pri mp-go", type: "submit", children: "Đăng nhập" }),
      Qt.admLai || Qt.ADMERR ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "qtr-mute mt-3", children: hoiAi() }) : null
    ] }) });
  }

  // man/quan-tri/bai-nop.tsx
  var import_html10 = __toESM(require_html());
  var import_jsx_runtime12 = __toESM(require_jsx_runtime());
  var Bai = qua("baiQt");
  function gate() {
    if (!Bai.PORTAL && (!Bai.key() || Bai.X.err === "key")) return theLai("bài nộp", Bai.X.err === "key");
    if (Bai.X.list) return null;
    Bai.load();
    return Bai.X.err ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: Bai.PORTAL && Bai.X.err === "key" ? "Tài khoản dùng thử không xem được bài của học viên. Đăng nhập bằng mã riêng của bạn." : Bai.errText({ error: Bai.X.err }) }),
      Bai.PORTAL && Bai.X.err === "key" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn", "data-a": "mplogout", children: "Đăng xuất để vào bằng mã riêng" }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hwa": "reload", children: "Thử lại" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải bài nộp…") });
  }
  function tag(x) {
    const [, c, t] = x.k === "d" ? ["", "grn", "Đã nhận"] : Bai.H.state(x);
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: chuoi`tag er-t-${c}`, children: t });
  }
  function table2() {
    const q = Bai.X.q.trim().toLowerCase(), D = Bai.X.f === "docs", M = Bai.X.list.filter((x) => Bai.inF(x, Bai.X.f) && (!q || [x.name, x.tt, x.bt, Bai.cname(x.cid)].join(" ").toLowerCase().includes(q)));
    if (Bai.X.f === "sent") M.reverse();
    const R = A.pager("hwa", M, { admin: true, key: Bai.X.f + "|" + q });
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card flush", "data-pgl": "hwa", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-scroll", tabIndex: 0, role: "region", "aria-label": "Bảng bài nộp, cuộn ngang để xem thêm", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("table", { className: "qtr-tbl afa-tb max-700:block max-700:w-full max-700:min-w-0 max-700:[&_thead]:hidden max-700:[&_tbody]:block max-700:[&_tbody]:w-full max-700:[&_tbody]:min-w-0 max-700:[&_tr]:block max-700:[&_tr]:w-full max-700:[&_tr]:min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Học viên" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: D ? "Tài liệu" : "Bài" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Bài học" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Lúc" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", { children: "Trạng thái" }),
          D ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("th", {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("tbody", { children: rong(
          R.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: x.name }),
              x.demo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "tag", children: "Tài khoản mẫu" })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { "data-l": D ? "Tài liệu" : "Bài", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
              x.tt,
              x.n > 1 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "qtr-mute", children: chuoi`· nộp lần ${x.n}` })
              ] }) : null
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("td", { "data-l": "Bài học", children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: Bai.cname(x.cid) }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "qtr-mute", children: x.bt })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { "data-l": "Lúc", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: Bai.H.when(x.at) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { "data-l": "Trạng thái", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
              tag(x),
              x.gat && x.sc != null ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: chuoi`${Bai.H.num(x.sc)}/${Bai.H.num(x.max)}` })
              ] }) : null
            ] }) }),
            D ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: chuoi`qtr-btn ${x.gat ? "ghost" : "pri"} sm`, "data-hwa": "open", "data-id": x.id, children: x.gat ? "Xem, sửa điểm" : "Chấm bài" }) })
          ] }, iK))
        ) || /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("td", { colSpan: 6, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: q ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: "Không có kết quả phù hợp." }) : Bai.X.f === "sent" ? Bai.PORTAL ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: "Chưa có bài nào chờ chấm. Bài thầy giao do quản trị soạn ở từng bài học. Muốn giao thêm, bạn gửi đề bài cho quản trị nhé." }) : A.nvQt.han() ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: "Chưa có bài nào chờ chấm." }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          "Chưa có bài nào chờ chấm. Muốn giao bài thì mở ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: Bai.goTask(), "data-hwa": "soan", children: "thẻ Bài thầy giao trong trình soạn" }),
          ", chọn đúng khóa và bài học."
        ] }) : D ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: "Chưa có học viên nào nhận tài liệu." }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: "Chưa có bài nào ở mục này." }) }) }) }) })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_html10.Html, { h: R.html })
    ] });
  }
  function panel(x) {
    const t = Bai.task(x), D = Bai.X.d, i = Bai.X.list.filter((y) => Bai.inF(y, "sent") && y.id !== x.id).length;
    const same = Bai.X.list.filter((y) => y.who === x.who).length;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hwa": "back", style: css("margin-bottom:10px"), children: "Về danh sách" }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { children: x.tt }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "qtr-mute", children: [
          [x.name, Bai.cname(x.cid), x.bt, "nộp lúc " + Bai.H.when(x.at) + (x.n > 1 ? " (lần " + x.n + ")" : "")].filter(Boolean).join(" · "),
          " ",
          tag(x)
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "grid grid-cols-[minmax(0,1.5fr)_minmax(280px,1fr)] gap-4 [align-items:start] max-860:grid-cols-[minmax(0,1fr)] [&_form]:flex [&_form]:flex-col [&_form]:gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "qtr-card", children: [
          x.de || t && t.text ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Đề bài" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "hw-text bg-[color:var(--qtr-soft,#F6F7F9)] rounded-12 px-3.5 py-3 mx-0 mt-0 mb-3.5", children: x.de || t.text })
          ] }) : null,
          t && t.url && Bai.H.safe(t.url) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: Bai.H.safe(t.url), target: "_blank", rel: "noopener noreferrer", children: "Mở link đề bài" }) }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Bài làm" }),
          x.text ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "hw-text max-w-[70ch] leading-[1.65]", children: x.text }) : null,
          x.link ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: Bai.H.safe(x.link), target: "_blank", rel: "noopener noreferrer", children: x.link }) }) : null,
          x.img ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "hw-imgs flex flex-wrap gap-2.5 mt-2", id: "hwa-imgs" }) : null,
          (x.old || []).length ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("details", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("summary", { children: "Các lần chấm trước" }),
            x.old.map((o, iK) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("p", { className: "hw-text", children: [
              o.sc != null ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("b", { children: chuoi`${Bai.H.num(o.sc)}/${Bai.H.num(o.max)}` }),
                " · "
              ] }) : null,
              chuoi`${o.by || ""} · ${Bai.H.when(o.gat)}${o.note ? chuoi`
${o.note}` : ""}${o.text || o.link ? chuoi`
Bài nộp lần đó:
${[o.text, o.link].filter(Boolean).join("\n")}` : ""}`
            ] }, iK))
          ] }) : null,
          Bai.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("details", { className: "mt-4 [&_summary]:cursor-pointer [&_summary]:text-14 [&_summary]:text-mute", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("summary", { children: "Xóa theo yêu cầu của học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: chuoi`Xóa hẳn khỏi máy chủ, kể cả ảnh, không lấy lại được. Học viên từng nộp ở máy khác thì tìm theo tên để xóa thêm, vì mỗi máy là một mã riêng (mã này: ${x.who || ""}).` }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ra", style: css("justify-content:flex-start"), children: [
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: chuoi`qtr-btn ${Bai.X.xoa === "mot" ? "danger" : "ghost"} sm`, "data-hwa": "del", children: Bai.X.xoa === "mot" ? "Bấm lần nữa để xóa hẳn" : "Xóa bài này" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: chuoi`qtr-btn ${Bai.X.xoa === "het" ? "danger" : "ghost"} sm`, "data-hwa": "del", "data-all": "1", children: Bai.X.xoa === "het" ? "Bấm lần nữa để xóa hẳn" : chuoi`Xóa hết ${same} mục của ${x.name}` })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("form", { className: "qtr-card", "data-hwaform": "grade", children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h2", { children: "Chấm bài" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { htmlFor: "hwa-sc", children: chuoi`Điểm (thang ${Bai.H.num(D.max)})` }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(O, { id: "hwa-sc", className: "qtr-in", inputMode: "decimal", autoComplete: "off", "data-hwaf": "sc", value: D.sc, style: css("max-width:140px") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { htmlFor: "hwa-note", children: "Nhận xét cho học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              OVan,
              {
                id: "hwa-note",
                className: "qtr-in",
                rows: 7,
                maxLength: 3e3,
                "data-hwaf": "note",
                placeholder: "Điểm tốt, chỗ cần sửa, việc nên làm tiếp",
                value: D.note
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: "qtr-sw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(O, { type: "checkbox", "data-hwaf": "again", checked: !!D.again }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: "Cho học viên sửa và nộp lại" })
          ] }),
          Bai.PORTAL ? null : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { htmlFor: "hwa-by", children: "Tên người chấm học viên thấy" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(O, { id: "hwa-by", className: "qtr-in", maxLength: 60, "data-hwaf": "by", value: D.by, placeholder: "The Tutors" })
          ] }),
          Bai.X.fe ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "mq-err", role: "alert", children: Bai.X.fe }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ra", children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { className: "qtr-btn pri", type: "submit", children: "Lưu điểm" }),
            i ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "qtr-mute", children: chuoi`Còn ${i} bài chờ chấm` }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: "Đang mở trang thì học viên thấy sau khoảng một phút, không thì thấy khi mở lại app." })
        ] })
      ] })
    ] });
  }
  function page() {
    const g = gate();
    if (!g && Date.now() - Bai.X.at > 6e4) setTimeout(Bai.load, 0);
    const x = Bai.X.list && Bai.X.cur && Bai.X.list.find((y) => y.id === Bai.X.cur);
    if (!g && x && Bai.X.d) {
      setTimeout(() => {
        const b = document.getElementById("hwa-imgs");
        if (b) Bai.H.loadImgs(b, x, { key: Bai.key() });
      }, 0);
      return panel(x);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ph", "data-tour-at": "hw-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { children: "Bài học viên nộp" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "qtr-mute", children: "Bài thầy giao ở cuối mỗi bài học: xem bài, chấm điểm, nhận xét. Điểm và nhận xét hiện ở trang cuối bài học của học viên." })
        ] }),
        Bai.X.list && !g ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hwa": "reload", children: "Tải lại" }) }) : null
      ] }),
      g || /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc theo trạng thái", children: Bai.FIL.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("button", { type: "button", className: "qtr-chip", "aria-pressed": Bai.X.f === k, "data-hwa": "f", "data-v": k, children: [
          t,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("small", { children: Bai.X.list.filter((y) => Bai.inF(y, k)).length })
        ] }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "qtr-ra", style: css("margin:12px 0;justify-content:flex-start"), children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("label", { className: "vh", htmlFor: "hwa-q", children: "Tìm" }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            O,
            {
              id: "hwa-q",
              className: "qtr-in",
              type: "search",
              placeholder: "Tìm tên học viên, bài, bài học, khóa",
              value: Bai.X.q,
              "data-hwaq": "",
              style: css("max-width:360px")
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { id: "hwa-tb", children: table2() })
      ] })
    ] });
  }

  // man/quan-tri/dang-ky-thi.tsx
  var import_react8 = __toESM(require_react());
  var import_html11 = __toESM(require_html());
  var import_jsx_runtime13 = __toESM(require_jsx_runtime());
  var Thi = qua("thiQt");
  function tag2(id) {
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: chuoi`tag er-t-${Thi.st(id).tone}`, children: Thi.name(Thi.st(id)) });
  }
  function okTag(r) {
    return r.status === "agree" && r.ok ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-grn", children: "Học viên đã đồng ý" })
    ] }) : null;
  }
  var keyCard = (at) => theLai("đăng ký thi", Thi.X.err === "key", at);
  function page2(id) {
    if (id) return one(id);
    Thi.X.ed = null;
    Thi.X.id = Thi.X.no = "";
    const H = Thi.U().secHref, need = !Thi.key() || Thi.X.err === "key", L = Thi.list();
    if (!need && !Thi.X.list && !Thi.X.err) Thi.load(true);
    else if (!need) Thi.load();
    const head2 = /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-ph", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h1", { children: "Đăng ký thi" }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: "Học viên gửi thông tin và tuần muốn thi. Bạn tìm lịch, gọi hoặc nhắn Zalo cho học viên, chốt xong thì ghi nơi thi, ngày thi vào đây để học viên thấy trong app." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-ra", "data-tour-at": "er-links", children: [
        need ? null : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-era": "reload", children: "Tải lại" }),
        A.nvQt.duoc("EXAM_CENTERS") ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "qtr-btn ghost", href: H("EXAM_CENTERS"), children: "Đơn vị tổ chức thi" }) : null
      ] })
    ] });
    const chips = [["open", "Đang xử lý"]].concat(
      Thi.ST().map((s) => [s.id, Thi.name(s)]),
      [["all", "Tất cả"]]
    );
    const M = L.filter((r) => Thi.inF(r, Thi.X.f) && Thi.hit(r, Thi.X.q)), P = A.pager("examregs", M, { admin: true, key: Thi.X.f + Thi.X.q });
    const row = (r) => {
      const i = r.info || {}, d = r.date ? Thi.days(r.date) : null, fixed = r.date && ["agree", "registered", "scored"].includes(r.status);
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { "data-l": "Gửi lúc", className: "qtr-nowrap", children: Thi.U().dtx(r.at) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("td", { "data-l": "Học viên", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: i.fullName || "" }),
          r.local || r.demo ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag t-gray", children: "Mẫu" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "qtr-mute", children: i.phone || "" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("td", { "data-l": "Kỳ thi", children: [
          r.exam,
          r.level ? chuoi` ${r.level}` : "",
          r.test ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "qtr-mute", children: r.test })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { "data-l": fixed ? "Đã chốt" : "Muốn thi", children: fixed ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: A.regDmy(r.date) }),
          d >= 0 ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "qtr-mute", children: chuoi`còn ${d} ngày` })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "qtr-mute", children: r.place })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          A.regWant(r, true),
          " ",
          A.regSoon(r) && Thi.WAIT.includes(r.status) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-red", children: "Gấp" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("small", { className: "qtr-mute", children: [
            r.city || "",
            r.need ? chuoi` · cần chứng chỉ trước ${A.regDmy(r.need)}` : ""
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("td", { "data-l": "Trạng thái", children: [
          tag2(r.status),
          okTag(r),
          r.by ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { className: "qtr-mute", children: r.by })
          ] }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "qtr-btn ghost sm", href: H("examregs", r.id), children: "Mở" }) })
      ] });
    };
    const wait = !need && !Thi.X.list && !Thi.X.err;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      head2,
      need ? L.length ? keyCard() : keyCard("er-filter") : Thi.X.err ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "mq-err", role: "alert", children: Thi.errText(Thi.X.err) }) }) : null,
      need && !L.length ? null : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-chips", "data-tour-at": "er-filter", role: "group", "aria-label": "Lọc theo trạng thái", children: [
          chips.map(([f, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "qtr-chip", "data-era": "f", "data-v": f, "aria-pressed": Thi.X.f === f, children: [
            t,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("small", { children: L.filter((r) => Thi.inF(r, f)).length })
          ] }, iK)),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("label", { className: "vh", htmlFor: "era-q", children: "Tìm đăng ký" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O, { id: "era-q", className: "qtr-in", "data-eraq": "", placeholder: "Tìm tên, số điện thoại", value: Thi.X.q, style: css("max-width:240px") })
        ] }),
        wait ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải đăng ký thi…") }) : M.length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card flush", "data-pgl": "examregs", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("table", { className: "qtr-tbl xep", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Gửi lúc" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Học viên" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Kỳ thi" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Lịch thi" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Trạng thái" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "vh", children: "Thao tác" }) })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("tbody", { children: P.rows.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_react8.Fragment, { children: row(x) }, iK)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html11.Html, { h: P.html })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: Thi.X.q ? "Không tìm thấy ai. Bạn thử số điện thoại, hoặc bấm Tất cả." : need ? "Bạn đăng nhập lại ở trên thì thấy đăng ký học viên gửi." : L.length ? "Không có đăng ký nào ở mục này." : "Chưa có đăng ký nào. Học viên gửi ở trang Đăng ký thi trong app thì hiện ở đây." }) })
      ] })
    ] });
  }
  function one(id) {
    var _a;
    if (Thi.X.id !== id) {
      Thi.X.id = id;
      Thi.X.no = "";
      Thi.X.ed = null;
    }
    const H = Thi.U().secHref, back = /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { href: H("examregs"), children: "‹ Đăng ký thi" }) }), r = Thi.list().find((x) => x.id === id);
    if (!r) {
      const need = !Thi.key() || Thi.X.err === "key";
      if (!need && !Thi.X.list && !Thi.X.err) {
        Thi.load(true);
        return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
            back,
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h1", { children: "Đăng ký thi" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải đăng ký thi…") })
        ] });
      }
      return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
          back,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h1", { children: need ? "Đăng ký thi" : "Không tìm thấy đăng ký này" }),
          need ? null : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: Thi.X.err ? Thi.errText(Thi.X.err) : "Có thể học viên đã xóa." })
        ] }) }),
        need ? keyCard() : null
      ] });
    }
    const v = Thi.val(r), i = r.info || {}, inp = (k, t, ph, type) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "qtr-f", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: t }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O, { className: "qtr-in", "data-erf": k, type: type || "text", value: v[k] || "", placeholder: ph || "" })
    ] });
    const kv = (k, x) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: k }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("b", { children: x })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { children: [
          back,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("h1", { children: [
            i.fullName || "",
            " ",
            tag2(r.status),
            okTag(r),
            A.regSoon(r) && Thi.WAIT.includes(r.status) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "tag er-t-red", children: "Gấp" })
            ] }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: chuoi`${[r.exam, r.level, r.test].filter(Boolean).join(" · ")} · gửi lúc ${Thi.U().dtx(r.at)}${r.local ? " · chỉ nằm trên máy này" : r.demo ? " · tài khoản mẫu" : ""}` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-ra", children: [
          /^0\d{9}$/.test(i.phone || "") ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "qtr-btn ghost", href: chuoi`tel:${i.phone}`, children: chuoi`Gọi ${i.phone}` }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("button", { type: "button", className: "qtr-btn ghost", "data-era": "zalo", children: [
              ((_a = A.icon) == null ? void 0 : _a.zalo) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html11.Html, { h: A.icon.zalo(14) }) : null,
              " Nhắn Zalo"
            ] })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-ib danger", "data-era": "rm", "aria-label": "Xóa đăng ký", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html11.Html, { h: Thi.U().IC.trash }) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "er-qtr-grid grid grid-cols-[minmax(300px,1fr)_minmax(320px,1.3fr)] gap-4 [align-items:start] max-900:grid-cols-[1fr]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex flex-col gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Học viên muốn" }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "er-kv", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html11.Html, { h: A.regWantRows(r) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card", "data-tour-at": "er-update", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Cập nhật cho học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Trạng thái" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Chon, { className: "qtr-in", "data-erf": "status", children: Thi.ST().map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Muc, { value: x.id, selected: !!(v.status === x.id), children: Thi.name(x) }, iK)) })
            ] }),
            inp("place", "Nơi thi", "Ví dụ: Trường ĐH Sư phạm TP.HCM, 280 An Dương Vương"),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "grid grid-cols-[1fr_1fr] gap-2.5", children: [
              inp("date", "Ngày thi", "", "date"),
              inp("time", "Giờ, phòng thi", "Ví dụ: 7:30, phòng 302")
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "grid grid-cols-[1fr_1fr] gap-2.5", children: [
              inp("fee", "Lệ phí thi", "Ví dụ: 1.800.000đ"),
              inp("sbd", "Số báo danh")
            ] }),
            v.status === "scored" || v.score ? inp("score", "Điểm thi", r.exam === "APTIS" ? "Ví dụ: 152/200, B2" : "Ví dụ: 6.5, bậc 4 (B2)") : null,
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Lời nhắn (học viên đọc được)" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
                OVan,
                {
                  className: "qtr-in",
                  "data-erf": "msg",
                  rows: 3,
                  maxLength: 800,
                  placeholder: "Ví dụ: Trường còn đợt 17/1, lệ phí 1.800.000đ. Bạn thi được ngày này không?",
                  value: v.msg || ""
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { children: "Tên bạn" }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(O, { className: "qtr-in", "data-erwho": "", maxLength: 60, autoComplete: "name", placeholder: "Ví dụ: Hoa", value: Thi.me() })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn pri", "data-era": "save", children: "Lưu cập nhật" }) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "qtr-ch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { children: "Thông tin cá nhân" }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-era": "copy", children: "Chép để điền đơn" }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "er-kv", children: [
            kv(
              A.regLabel("idNo"),
              r.loiSo ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_jsx_runtime13.Fragment, { children: "Chưa đọc được số đã lưu. Bạn báo người phụ trách kỹ thuật." }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
                Thi.X.no || A.regMask(i.idNo),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-era": "no", children: Thi.X.no ? "Ẩn" : "Hiện" })
              ] })
            ),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_html11.Html, { h: A.regInfoRows(Object.assign({}, i, { idNo: "" }), r.exam) })
          ] }),
          (r.xem || []).length ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "qtr-mute", children: chuoi`Đã xem số giấy tờ: ${r.xem.slice(-3).reverse().map((x) => (x.by || "?") + ", " + Thi.U().dtx(x.at)).join("; ")}` }) : null
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("table", { className: "qtr-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Thời gian" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Trạng thái" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("th", { children: "Ghi chú" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("tbody", { children: (r.hist || []).slice().reverse().map((h, iK) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { className: "qtr-nowrap", children: Thi.U().dtx(h.at) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: tag2(h.s) }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("td", { children: h.note || "" })
        ] }, iK)) })
      ] }) })
    ] });
  }

  // man/quan-tri/do-luong.tsx
  var import_jsx_runtime14 = __toESM(require_jsx_runtime());
  var Dl = qua("doLuongQt");
  var O_MA = ({ k, ten, vd, nho }) => {
    var _a, _b;
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "qtr-f mt-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: ten }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O, { className: "qtr-in", "data-dl": k, value: (_b = (_a = Dl.go[k]) != null ? _a : Dl.lay()[k]) != null ? _b : "", placeholder: vd, maxLength: 300, spellCheck: false, autoComplete: "off", "aria-invalid": Dl.loi[k] ? true : void 0 }),
      Dl.loi[k] ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "er-err", role: "alert", children: Dl.loi[k] + " Chưa lưu." }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("small", { className: "qtr-mute", children: nho })
    ] });
  };
  var Bat = ({ k, on }) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("label", { className: "qtr-sw", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O, { type: "checkbox", "data-dl": k, checked: on }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("i", {}),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: on ? "Đang bật" : "Đang tắt" })
  ] });
  function page3() {
    const d = Dl.lay(), p = Dl.pub(), khac = Object.keys(d).some((k) => d[k] !== p[k]);
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h1", { children: "Đo lường quảng cáo" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-mute", children: A.nvQt.han() ? "Các mã Facebook, Google app đang dùng." : khac ? "Bạn vừa sửa nhưng chưa xuất bản, app vẫn chạy mã cũ." : "Các mã Facebook, Google của app. Sửa xong, bạn xuất bản thì app mới đổi theo." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Meta Pixel" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Bat, { k: "pixelOn", on: d.pixelOn !== false })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Đếm lượt xem trang, bấm gọi hoặc Zalo, tạo tài khoản. Chỉ chạy khi người xem đồng ý cookie." }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O_MA, { k: "pixel", ten: "Mã Pixel", vd: "1234567890123456", nho: "Web giới thiệu lấy theo mã này và công tắc này trong lần cập nhật kế tiếp." }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Máy chủ cũng gửi các sự kiện này cho Facebook (Conversions API). Khóa của phần đó là bí mật nên nằm trên máy chủ, không có ở đây. Đổi sang Pixel khác thì bạn nhờ người phụ trách kỹ thuật đổi khóa theo." }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-top mt-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Hỏi gửi số điện thoại" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Bat, { k: "sdtOn", on: d.sdtOn === true })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Thêm một ô không bắt buộc ở form tạo tài khoản và form tư vấn trên web, để trống sẵn. Ai tích thì máy chủ mới gửi số đã mã hóa cho Facebook. Web đổi theo trong lần cập nhật kế tiếp." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "mt-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Google Tag Manager" }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Bat, { k: "gtmOn", on: d.gtmOn !== false })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Google Analytics chạy bên trong Tag Manager. App và web dùng chung một mã, trong báo cáo thì phân biệt bằng tên miền." }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O_MA, { k: "gtm", ten: "Mã Tag Manager", vd: "GTM-ABC1234", nho: "Chỉ chạy ở app.thetutors.edu.vn, bản thử của đội ngũ không tính vào số liệu. Tag Manager của web sửa ở Quản trị web." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("b", { children: "Xác minh tên miền app.thetutors.edu.vn" }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "qtr-help", children: "Bạn dán mã hoặc dán cả thẻ meta đều được. Xuất bản xong, đợi khoảng một phút rồi mới bấm Xác minh bên Facebook hoặc Google." }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O_MA, { k: "fbVerify", ten: "Facebook (Trình quản lý kinh doanh)", vd: "Mã trong thẻ facebook-domain-verification", nho: "Đang dùng để giữ xác minh. Xóa đi thì Facebook có thể bỏ xác minh tên miền." }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(O_MA, { k: "ggVerify", ten: "Google Search Console", vd: "Mã trong thẻ google-site-verification", nho: "Để trống nếu tên miền đã được xác minh qua thetutors.edu.vn." })
      ] })
    ] });
  }

  // man/quan-tri/don-chuyen-khoan.tsx
  var import_react9 = __toESM(require_react());
  var import_html12 = __toESM(require_html());
  var import_jsx_runtime15 = __toESM(require_jsx_runtime());
  var Don = qua("donQt");
  function setup() {
    const P = Don.B(), miss = [
      !String(P.bankCode || "").trim() && "Mã ngân hàng cho QR",
      !String(P.accountNo || "").trim() && "Số tài khoản",
      !Don.api() && "địa chỉ máy chủ"
    ].filter(Boolean);
    return P.buyOn !== true ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", children: "Đang tắt mua trên app (Bán hàng › Thanh toán): học viên bấm nút Liên hệ tư vấn viên nên không có đơn mới ở đây. Học viên đóng tiền xong thì bạn cấp gói ở trang Học viên." }) : P.qrLive === false ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", children: 'Đang tắt "Nhận tiền thật" ở Bán hàng › Thanh toán: nút mua của học viên đang mời nhắn tư vấn viên, chưa có đơn mới ở đây.' }) : miss.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-help", children: chuoi`Còn thiếu ${miss.join(", ")} (Bán hàng › Thanh toán) nên nút mua của học viên đang mời nhắn tư vấn viên. Điền đủ thì QR quét được và đơn về đây.` }) : null;
  }
  function page4() {
    const head2 = /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h1", { children: "Đơn chuyển khoản" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-mute", children: "Đơn hiện ở đây từ lúc khách đặt, chưa chắc khách đã chuyển. Bạn xem sao kê ngân hàng, đúng số tiền và nội dung thì bấm Xác nhận đã nhận tiền, khóa của học viên tự mở." })
        ] }),
        Don.key() ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-oda": "reload", children: "Tải lại" }) }) : null
      ] }),
      setup()
    ] });
    if (!Don.key() || Don.X.err === "key")
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        head2,
        theLai("đơn", Don.X.err === "key")
      ] });
    if (!Don.X.list) {
      if (!Don.X.err) Don.load(true);
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
        head2,
        Don.X.err ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { children: Don.errText(Don.X.err) }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-oda": "reload", children: "Thử lại" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải đơn…") })
      ] });
    }
    Don.load();
    const n = (f) => Don.X.list.filter((o) => Don.inF(o, f)).length, nq = Don.X.q.trim();
    const M = Don.X.list.filter((o) => Don.inF(o, Don.X.f) && Don.hit(o, nq));
    const row = (o) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("td", { "data-l": "Đơn", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { className: "mono", children: o.ref || o.id }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: chuoi`Khách đặt đơn lúc ${Don.when(o.at)}` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("td", { "data-l": "Người mua", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { children: o.name }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "qtr-mute", children: [
          o.phone,
          o.email ? chuoi` · ${o.email}` : ""
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { "data-l": "Nội dung", children: o.what }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("td", { "data-l": "Số tiền", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("b", { className: "qtr-nowrap", children: A.money(o.total) }),
        Don.lack(o) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag er-t-red", children: chuoi`Thiếu ${A.money(Don.lack(o).less)}` })
        ] }) : Don.due(o) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag er-t-red", children: chuoi`Cần hoàn ${A.money(Don.gotOf(o))}` })
        ] }) : o.st === "wait" && Don.gotOf(o) >= o.total ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag er-t-amb", children: chuoi`Đã nhận ${A.money(Don.gotOf(o))}, chưa xác nhận` })
        ] }) : null,
        o.refunded ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "tag er-t-grn", children: chuoi`Đã hoàn ${A.money(o.refunded)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: "qtr-mute", children: [
            Don.when(o.refundAt),
            o.refundBy ? chuoi` · ${o.refundBy}` : ""
          ] })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("td", { "data-l": "Trạng thái", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: chuoi`tag ${Don.ST[o.st][0]}`, children: Don.ST[o.st][1] }),
        o.st === "wait" ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: o.said ? "Học viên báo đã chuyển " + (o.more ? "nốt phần thiếu " : "") + Don.when(o.said) : "Mới mở mã QR, chưa báo đã chuyển" })
        ] }) : null,
        o.dongY ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: "Khách đồng ý điều khoản " + Don.when(o.dongY) })
        ] }) : null,
        o.doneAt ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: chuoi`${o.st === "off" ? "Hủy" : "Xác nhận"} lúc ${Don.when(o.doneAt)}${o.by ? chuoi` · ${o.by}` : ""}` })
        ] }) : null,
        o.st === "off" && o.why ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "qtr-mute", children: chuoi`Lý do: ${o.why}` })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex flex-wrap gap-1.5 justify-end w-67.5 max-w-full ml-auto max-700:w-auto max-700:justify-start", children: [
        o.st === "wait" ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-oda": "paid", "data-id": o.id, children: "Xác nhận đã nhận tiền" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "lack", "data-id": o.id, children: "Chuyển thiếu" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "off", "data-id": o.id, children: "Hủy đơn" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          Don.due(o) ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-oda": "refund", "data-id": o.id, children: "Đã hoàn tiền" }),
            " "
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "back", "data-id": o.id, children: o.st === "paid" ? "Bỏ xác nhận" : "Mở lại" })
        ] }),
        o.phone ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hv": "mo", "data-p": o.acc || o.phone, children: "Mở tài khoản" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("button", { type: "button", className: "qtr-btn ghost sm", "data-oda": "zalo", "data-id": o.id, children: [
            A.icon && A.icon.zalo ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_html12.Html, { h: A.icon.zalo(14) }),
              " "
            ] }) : null,
            "Nhắn Zalo"
          ] })
        ] }) : null
      ] }) })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
      head2,
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc đơn", children: [
        Don.FIL.filter(([f]) => f !== "due" || n("due") || Don.X.f === "due").map(([f, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("button", { type: "button", className: "qtr-chip", "data-oda": "f", "data-v": f, "aria-pressed": Don.X.f === f, children: [
          t,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("small", { children: n(f) })
        ] }, iK)),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("label", { className: "vh", htmlFor: "oda-q", children: "Tìm đơn" }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(O, { id: "oda-q", className: "qtr-in", "data-odaq": "", placeholder: "Tìm mã đơn, tên, số điện thoại", value: Don.X.q, style: css("max-width:280px") })
      ] }),
      M.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("table", { className: "qtr-tbl xep", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Đơn" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Người mua" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Nội dung" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Số tiền" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", { children: "Trạng thái" }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("th", {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("tbody", { children: M.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react9.Fragment, { children: row(x) }, iK)) })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "qtr-mute", children: nq ? "Không tìm thấy đơn nào. Bạn thử số điện thoại hoặc tên khách." : Don.X.f === "wait" ? "Không có đơn nào chưa xác nhận tiền." : Don.X.f === "due" ? "Không còn đơn nào cần hoàn tiền." : "Chưa có đơn nào ở mục này." }) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("p", { className: "qtr-help", children: [
        "Học viên quên mật khẩu, hoặc đóng tiền ngoài app: bạn làm ở ",
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("a", { href: Don.U().secHref("hocvien"), children: "trang Học viên" }),
        "."
      ] })
    ] });
  }

  // man/quan-tri/hoc-vien.tsx
  var import_html14 = __toESM(require_html());

  // man/quan-tri/nhan-vien.tsx
  var import_html13 = __toESM(require_html());
  var import_jsx_runtime16 = __toESM(require_jsx_runtime());
  var Nv = qua("nvQt");
  var Hv = qua("hvQt");
  var Tag = ({ m, t }) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "tag " + m, children: t });
  function cho(err, viec) {
    if (!Nv.key() || err === "key") return theLai(viec, err === "key");
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("section", { className: "qtr-card", children: err ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "mb-3", children: Nv.errText(err) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-nv": "tai", children: "Thử lại" })
    ] }) : qtrBusy("Đang tải…") });
  }
  function Nguoi({ n }) {
    const r = n.r, sua = Nv.duocSua(r), toi = r.id === Nv.X.toi;
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-14 bg-bg px-4 py-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: r.ten }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "qtr-mute", children: Nv.ten(Nv.chuc(r)) + (toi ? ", là bạn" : "") }),
            !r.on ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Tag, { m: "er-t-gray", t: "Đã khóa" }) : !r.vao ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Tag, { m: "er-t-amb", t: "Chưa đăng nhập lần nào" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "qtr-mute text-[13px]", children: [r.sdt, r.cuoi ? "vào gần nhất " + Hv.when(r.cuoi) : "", r.mtTen ? "trực phòng với tên " + r.mtTen : "", r.note].filter(Boolean).join(", ") })
        ] }),
        sua ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-wrap gap-2", children: [
          r.on ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-nv": "sua", "data-id": r.id, "aria-label": chuoi`Sửa ${r.ten}`, children: "Sửa" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-nv": "mk", "data-id": r.id, "aria-label": chuoi`Cấp mật khẩu mới cho ${r.ten}`, children: "Mật khẩu mới" })
          ] }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-nv": "khoa", "data-id": r.id, "aria-label": chuoi`${r.on ? "Khóa" : "Mở khóa"} ${r.ten}`, children: r.on ? "Khóa" : "Mở khóa" })
        ] }) : null
      ] }),
      n.con.length ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Nhanh, { L: n.con }) : null
    ] });
  }
  var Nhanh = ({ L, goc: goc2 }) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("ul", { className: "m-0 p-0 list-none grid gap-2" + (goc2 ? " mt-3" : " mt-2 ml-5 max-700:ml-3 pl-4 max-700:pl-3 border-l border-line"), children: L.map((n) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Nguoi, { n }, n.r.id)) });
  function nhanVien() {
    Nv.mo();
    const X = Nv.X;
    const dau = /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "qtr-ph", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h1", { children: "Nhân viên" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute", children: "Mỗi người đăng nhập trang quản trị bằng số điện thoại của mình và chỉ thấy phần thuộc chức danh." })
      ] }),
      X.ds && !X.err ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "qtr-ra", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-nv": "tai", children: "Tải lại" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn pri", "data-nv": "them", "data-tour-at": "nv-them", children: "Thêm nhân viên" })
      ] }) : null
    ] });
    if (!X.ds || X.err)
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        dau,
        cho(X.err, "nhân viên")
      ] });
    const khoa = X.ds.filter((r) => !r.on).length, MO = { director: "director", admin: "admin", sales: "sales", sponsorship: "sponsorship+", mentor: "mentor", marketing: "marketing" };
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      dau,
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "qtr-card", "data-tour-at": "nv-cay", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "qtr-ch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { children: "Cây nhân sự" }),
          khoa ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-nv": "hien", "aria-pressed": X.khoa, children: X.khoa ? "Ẩn người đã khóa" : chuoi`Hiện ${khoa} người đã khóa` }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "grid gap-6", children: Nv.cay().map((g) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h3", { className: "m-0", children: g.t }),
            X.lon || !/^(director|admin|sponsorship)$/.test(g.k) ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("button", { type: "button", className: "qtr-btn ghost sm", "data-nv": "them", "data-k": MO[g.k], "aria-label": chuoi`Thêm người vào ${g.t}`, children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_html13.Html, { h: Qt.IC.plus }),
              " Thêm"
            ] }) : null
          ] }),
          g.L.length ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Nhanh, { L: g.L, goc: true }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute mt-1", children: g.k === "director" ? "Chưa có ai. Người giữ mật khẩu máy chủ đang có quyền này." : "Chưa có ai." }),
          g.k === "sponsorship" ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("p", { className: "qtr-mute mt-2", children: [
            "Trưởng nhóm câu lạc bộ là người ngoài trung tâm, vào trang riêng bằng mã. Xem ở ",
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { href: Qt.secHref("ttnguoi"), children: "danh sách trưởng nhóm" }),
            "."
          ] }) : null
        ] }, g.k)) })
      ] })
    ] });
  }
  var Ds = ({ t, L, ic }) => L && L.length ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "qtr-mute text-[13px] font-semibold", children: t }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("ul", { className: "m-0 mt-1.5 p-0 list-none grid gap-1.5", children: L.map((x) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("li", { className: "flex gap-2 items-start", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "flex-none mt-[3px] " + (ic === "co" ? "text-grn" : "text-mute"), children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_html13.Html, { h: ic === "co" ? A.icon.check(16) : A.icon.x(16) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: x })
    ] }, x)) })
  ] }) : null;
  function nhanVienQuyen() {
    const D = Qt.W.NHAN_SU || {};
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h1", { children: "Quyền từng chức danh" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute", children: "Bảng này tả quyền máy chủ đang giữ. Muốn đổi quyền thì nhờ người phụ trách kỹ thuật, thẻ Sửa mô tả chỉ đổi chữ." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "grid gap-4 grid-cols-2 max-900:grid-cols-1", "data-tour-at": "nv-quyen", children: Object.keys(D).map((k) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "qtr-card !m-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { children: D[k].ten }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute mt-1 mb-3", children: D[k].mo }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "grid gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Ds, { t: "Làm được", L: D[k].duoc, ic: "co" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Ds, { t: "Không làm được", L: D[k].khong, ic: "khong" })
        ] })
      ] }, k)) })
    ] });
  }
  var ST = { pending: ["er-t-amb", "Chờ duyệt"], approved: ["er-t-grn", "Đã duyệt"], rejected: ["er-t-red", "Từ chối"], withdrawn: ["er-t-gray", "Đã rút"] };
  function Xin({ r }) {
    const D = r.st === "pending" ? Nv.xem(r) : [];
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-x-4 gap-y-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "min-w-0 flex-1 basis-[320px]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Tag, { m: ST[r.st][0], t: ST[r.st][1] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "qtr-mute", children: chuoi`${r.loai === "sponsorship" ? "Tài trợ" : "Giảm giá"}, ${r.ai}${r.vt ? ` (${Nv.ten(r.vt + (r.ld ? "+" : ""))})` : ""} gửi ${Hv.when(r.at)}` })
          ] }),
          D.length ? null : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "mt-2 mb-0 font-semibold", children: r.t }),
          r.duyet || r.ly ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute mt-1 mb-0", children: [r.duyet ? chuoi`${r.duyet}, ${Hv.when(r.luc)}` : "", r.ly].filter(Boolean).join(": ") }) : null
        ] }),
        r.st !== "pending" ? null : Nv.duyetDuoc() ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-nv": "tuchoi", "data-id": r.id, children: "Từ chối" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn pri", "data-nv": "duyet", "data-id": r.id, children: "Duyệt" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-nv": "rut", "data-id": r.id, children: "Rút lại" })
      ] }),
      D.map(([ten, K]) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "mt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: ten }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("table", { className: "qtr-tbl xep mt-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: "Mục" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: "Đang chạy" }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("th", { children: "Xin đổi thành" })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("tbody", { children: K.map(([m, a, b], i) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("td", { children: m }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "hidden max-700:inline qtr-mute", children: "Đang chạy: " }),
              a
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "hidden max-700:inline qtr-mute", children: "Xin đổi thành: " }),
              /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { children: b })
            ] })
          ] }, i)) })
        ] })
      ] }, ten))
    ] });
  }
  function choDuyet() {
    Nv.moCho();
    const C = Nv.C, L = C.ds || [], W2 = L.filter((r) => r.st === "pending"), R = L.filter((r) => r.st !== "pending").slice(0, 30);
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h1", { children: "Chờ duyệt" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute", children: Nv.duyetDuoc() ? "Chính sách giảm giá, tài trợ do các leader soạn. Bạn duyệt thì mới chạy." : "Chính sách bạn đã gửi. Giám đốc hoặc Admin duyệt thì mới chạy." })
        ] }),
        C.ds && !C.err ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-nv": "tai", children: "Tải lại" }) }) : null
      ] }),
      !C.ds || C.err ? cho(C.err, "chính sách chờ duyệt") : /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "grid gap-4", "data-tour-at": "cd-ds", children: W2.length ? W2.map((r) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Xin, { r }, r.id)) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute m-0", children: Nv.duyetDuoc() ? "Không có gì đang chờ. Leader gửi yêu cầu thì mục này có số đỏ ở menu." : "Bạn không có yêu cầu nào đang chờ." }) }) }),
        R.length ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { className: "mt-2", children: "Đã xử lý" }),
          /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "grid gap-3", children: R.map((r) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Xin, { r }, r.id)) })
        ] }) : null
      ] })
    ] });
  }
  function khongQuyen() {
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "qtr-card max-w-[560px]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("h2", { children: "Trang này ngoài phần việc của bạn" }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-mute mt-1.5 mb-3", children: chuoi`Bạn đang đăng nhập với chức danh ${Nv.ten(Nv.vt())}. Cần xem thì bạn nhờ người quản lý.` }),
      Nv.dau() ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("a", { className: "qtr-btn pri", href: Qt.secHref(Nv.dau()), children: chuoi`Về ${Qt.SEC[Nv.dau()].name}` }) : null
    ] });
  }
  function PhuTrach({ tv: tv2, ten }) {
    Nv.moSale();
    const L = Nv.S.ds || [];
    if (!Nv.chiaDuoc() || !L.length) return ten ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_jsx_runtime16.Fragment, { children: ten }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "qtr-mute", children: "Chưa có" });
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("select", { className: "qtr-in", "data-nvtv": "", "aria-label": "Tư vấn viên phụ trách", defaultValue: tv2, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: "", children: "Chưa có" }),
      L.map((e) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: e.id, children: e.ten }, e.id)),
      tv2 && !L.some((e) => e.id === tv2) ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("option", { value: tv2, children: ten || "Người đã nghỉ" }) : null
    ] }, tv2);
  }
  var chiXem = (ruot) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("fieldset", { disabled: true, className: "contents", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "qtr-help", children: "Bạn xem được mục này, không sửa được. Cần đổi thì bạn nhờ Admin." }),
    ruot
  ] });

  // man/quan-tri/hoc-vien.tsx
  var import_jsx_runtime17 = __toESM(require_jsx_runtime());
  var Hv2 = qua("hvQt");
  var xemThoi = () => A.nvQt.han();
  var mauTt = { co: ["er-t-grn", "Đang có gói"], het: ["er-t-gray", "Đã hết hạn"], chua: ["er-t-gray", "Chưa có gói"], cu: ["er-t-gray", "Chưa rõ hạn"] };
  var tach = (what, mentor) => (what || "").split("; ").filter((x) => x && /^Mentor/.test(x) === mentor).map((x) => mentor ? x.replace(/^Mentor đến/, "Mentor theo tháng đến") : x);
  var Dong = ({ ds, trong }) => ds.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_jsx_runtime17.Fragment, { children: ds.map((x) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { children: x }, x)) }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "qtr-mute", children: trong });
  var Tag2 = ({ m, t }) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "tag " + m, children: t });
  function cho2(err, xong) {
    if (!Hv2.key() || err === "key") return theLai("học viên", err === "key");
    if (err)
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "mb-3", children: Hv2.errText(err) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hv": "tai", children: "Thử lại" })
      ] });
    return xong ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("section", { className: "qtr-card", children: qtrBusy("Đang tải…") });
  }
  function hocVien() {
    Hv2.moDs();
    const X = Hv2.X, c = cho2(X.err, !!X.ds), sdt = Hv2.so(X.q);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h1", { children: "Học viên" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute", children: "Bấm vào một học viên để xem lộ trình, khóa đã mua, Mentor còn lại." })
        ] }),
        Hv2.key() && !X.err ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-ra", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hv": "tai", children: "Tải lại" }) }) : null
      ] }),
      c && X.err ? c : !Hv2.key() ? c : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("label", { className: "vh", htmlFor: "hv-q", children: "Tìm học viên" }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(O, { id: "hv-q", type: "search", className: "qtr-in max-w-[420px]", "data-hvq": "", placeholder: "Tìm số điện thoại hoặc họ tên", autoComplete: "off", value: X.q }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc học viên", "data-tour-at": "hv-loc", children: Hv2.LOC.filter(([k]) => k !== "cu" || X.dem.cu || X.loc === "cu").map(([k, t]) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("button", { type: "button", className: "qtr-chip", "data-hv": "loc", "data-v": k, "aria-pressed": X.loc === k, children: [
          t,
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("small", { children: X.dem[k] || 0 })
        ] }, k)) }),
        !X.ds ? c : X.ds.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("section", { className: "qtr-card flush", "data-tour-at": "hv-ds", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { className: "qtr-tbl xep", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Học viên" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Khóa đã mua" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Mentor" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Tình trạng" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "App lưu gần nhất" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tbody", { children: X.ds.map((r) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { "data-hvr": r.sdt, className: "cursor-pointer hover:bg-bg", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: r.ten || "Chưa có tên" }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "qtr-mute", children: r.sdt }),
              r.tvTen ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-mute text-[13px]", children: chuoi`Phụ trách: ${r.tvTen}` }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Dong, { ds: tach(r.what, false), trong: "Chưa mua khóa" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Dong, { ds: tach(r.what, true), trong: "Không có Mentor" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "flex flex-wrap gap-1.5", children: [
              r.khoa ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: "er-t-red", t: "Tạm khóa" }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: mauTt[r.tt][0], t: mauTt[r.tt][1] }),
              r.cho ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: "er-t-amb", t: "Chờ app nhận" }) : null
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("span", { className: "qtr-nowrap", children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "hidden max-700:inline", children: "App lưu " }),
              Hv2.when(r.luu)
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hv": "mo", "data-p": r.sdt, "aria-label": chuoi`Xem ${r.ten || r.sdt}`, children: "Xem" }) })
          ] }, r.sdt)) })
        ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("section", { className: "qtr-card", children: sdt && !X.busy && !X.dem.tat && !xemThoi() ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { className: "mb-3", children: [
            "Số ",
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: sdt }),
            " chưa có tài khoản. Bạn có thể cấp gói trước, học viên tạo tài khoản bằng số này là nhận."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hv": "mo", "data-p": sdt, children: "Mở số này" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute", children: X.busy ? "Đang tìm…" : X.q.trim() ? "Không tìm thấy học viên nào. Bạn thử số điện thoại, hoặc chỉ gõ tên." : A.nvQt.vt() === "sales" ? "Mục này chưa có học viên nào do bạn phụ trách. Leader tư vấn chia học viên cho bạn ở trang này." : "Chưa có học viên nào ở mục này." }) }),
        X.ds && X.ds.length < X.tong ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost self-start", "data-hv": "them", children: chuoi`Xem thêm (đang hiện ${X.ds.length} trên ${X.tong})` }) : null
      ] })
    ] });
  }
  var VIEC = { cap: "Trung tâm cấp", thu: "Thu hồi", don: "Mua trên app", afi: "Mã tài trợ" };
  var ST2 = { wait: ["er-t-amb", "Chờ tiền"], paid: ["er-t-grn", "Đã nhận tiền"], off: ["er-t-gray", "Đã hủy"] };
  function TomTat({ h }) {
    const k = h.lt && h.lt.ky.find((x) => x.ex === h.lt.nay), nay = k && k.chang.find((c) => c.nay), app = h.goi.find((g) => g.k === "app" && !g.het), m = h.mt || {}, cong = (f) => k.chang.reduce((t, c) => t + c[f], 0), O4 = [
      ["Lộ trình", k ? [k.ex, k.goal].filter(Boolean).join(" ") : !h.lt ? "Chưa rõ" : h.lt.mua ? "Chưa chọn" : "Chưa có", !k ? "" : !k.goal ? "Chưa đặt mục tiêu" : h.lt.thi ? chuoi`Thi ${h.lt.thi}${h.lt.con > 0 ? "" : ", đã qua"}` : "Chưa đặt ngày thi"],
      ["Tiến độ", k ? chuoi`${cong("xong")}/${cong("tong")} bài${h.lt.ky.length > 1 ? " " + k.ex : ""}` : chuoi`${h.hoc ? h.hoc.xong : 0} bài`, nay && h.lt.on ? k.hoi ? "Chưa chọn chặng bắt đầu" : chuoi`Đang ở chặng ${nay.ten}` : "Số bài đã xong"],
      ["Khóa đã mua", app ? app.con ? chuoi`Còn ${app.con} ngày` : "Chưa tính hạn" : h.goi.some((g) => g.k === "app") ? "Đã hết hạn" : "Chưa mua", app ? app.t + (k && app.con && h.lt.con > app.con ? chuoi`, hết trước ngày thi ${h.lt.con - app.con} ngày` : "") : ""],
      [
        "Mentor còn lại",
        m.thang > 0 ? "Gói tháng" : m.ngay > 0 ? chuoi`${m.ngay} ngày` : m.cho ? chuoi`${m.cho} tháng` : "Không có",
        m.thang > 0 ? chuoi`Đến ${m.thangHan}, còn ${m.thang} ngày${m.ngay > 0 ? `. Có thêm ${m.ngay} ngày lẻ` : ""}` : m.ngay > 0 ? m.han ? chuoi`Dùng trước ${m.han}` : "Ngày cộng bù, không có hạn" : m.cho ? "Chưa bắt đầu tính hạn" : ""
      ]
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "grid grid-cols-4 gap-3 max-900:grid-cols-2", "data-tour-at": "hv-tom", children: O4.map(([t, v, p]) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "qtr-card !p-4 !m-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-mute text-[13px]", children: t }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { className: "block text-[20px]", children: v }),
      p ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-mute text-[13px]", children: p }) : null
    ] }, t)) });
  }
  function LoTrinh({ h }) {
    const l = h.lt, kv = l ? [
      ["Bài học tiếp theo", !l.on ? "Gói đã hết hạn" : l.ky.some((k) => k.ex === l.nay && k.hoi) ? "Chưa chọn chặng bắt đầu" : l.bai || "Đã học hết bài đang mở"],
      ["Ngày thi", l.thi ? chuoi`${l.thi}${l.con > 0 ? `, còn ${l.con} ngày` : ", đã qua"}` : "Chưa đặt"],
      ["Giờ học", l.lich + (l.tuChon ? "" : " (app gợi ý, học viên chưa chọn)")],
      ["Đề đã làm", l.deCuoi ? chuoi`${l.de >= 50 ? "Từ 50" : l.de} lượt, gần nhất ${l.deCuoi.t}${l.deCuoi.d != null ? ` được ${A.num1(l.deCuoi.d)}/10` : ""}, ${l.deCuoi.at}` : "Chưa làm đề nào"]
    ] : [];
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "qtr-card", "data-tour-at": "hv-lt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "qtr-ch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: "Lộ trình" }),
        l && l.kip ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: l.kip[0], t: (l.ky.length > 1 ? l.nay + ": " : "") + l.kip[1] }) : null
      ] }),
      !l ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute", children: h.hoc && !h.hoc.lo ? "Máy chủ chưa gửi phần lộ trình. Bạn bấm Tải lại sau ít phút." : "Chưa đọc được lộ trình của học viên này." }) : !l.ky.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute", children: l.mua ? "Học viên chưa chọn mục tiêu, chưa học bài nào." : "Chưa mua khóa nào nên chưa có lộ trình." }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "grid gap-4", children: l.ky.map((k) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: chuoi`${k.ex}${k.goal ? `, mục tiêu ${k.goal}` : ", chưa đặt mục tiêu"}` }),
          k.hoi ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-mute", children: "Học viên chưa chọn bắt đầu từ chặng nào." }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("ul", { className: "grid gap-2 mt-2 mb-0 p-0 list-none", children: k.chang.map((c) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("li", { className: "grid items-center gap-x-4 gap-y-1 grid-cols-[minmax(0,180px)_minmax(0,1fr)_auto] max-700:grid-cols-[minmax(0,1fr)_auto]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: c.nay && l.on && !k.hoi ? "font-semibold" : "", children: chuoi`${c.ten}${c.nay && l.on && !k.hoi ? " (đang học)" : ""}` }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "h-2 rounded-full bg-line overflow-hidden max-700:order-3 max-700:col-span-2", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "block h-full rounded-full bg-grn", style: { width: (c.tong ? c.xong / c.tong * 100 : 0) + "%" } }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "qtr-nowrap", children: chuoi`${c.xong}/${c.tong} bài` })
          ] }, c.ten)) })
        ] }, k.ex)) }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Kv, { ds: kv })
      ] })
    ] });
  }
  var Kv = ({ ds }) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("dl", { className: "grid gap-x-8 gap-y-3 mt-4 mb-0 [grid-template-columns:repeat(auto-fill,minmax(190px,1fr))]", children: ds.map(([t, v]) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("dt", { className: "qtr-mute text-[13px]", children: t }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("dd", { className: "m-0 font-semibold", children: v })
  ] }, t)) });
  function hocVienXem() {
    var _a;
    Hv2.moHv();
    const X = Hv2.X, h = X.hv, dau = (t) => crumbHtml([["Học viên", Qt.secHref("hocvien")], [t]]);
    if (!X.sdt)
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        dau("Tài khoản"),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "qtr-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "mb-3", children: "Bạn chưa chọn học viên nào." }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("a", { className: "qtr-btn ghost", href: Qt.secHref("hocvien"), children: "Tìm học viên" })
        ] })
      ] });
    if (!h || X.hvErr)
      return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
        dau(X.sdt),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h1", { children: X.sdt }) }),
        cho2(X.hvErr, false)
      ] });
    const kv = [
      ["Số đăng nhập", X.sdt],
      ["Tạo tài khoản", Hv2.when(h.tao)],
      ["App lưu lên gần nhất", Hv2.when(h.luu)],
      ["Ngày học gần nhất", h.hoc && h.hoc.hoc ? A.fmtDate(h.hoc.hoc + "T00:00:00") : "Chưa học"],
      ["Thiết bị đang đăng nhập", chuoi`${h.may} trên 3`],
      ["Tư vấn viên phụ trách", /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(PhuTrach, { tv: h.tv || "", ten: h.tvTen || "" }, "tv")]
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
      dau(h.co ? h.ten || X.sdt : X.sdt),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("h1", { children: [
            h.co ? h.ten || "Chưa có tên" : X.sdt,
            h.khoa ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: "er-t-red", t: "Tạm khóa" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute", children: h.co ? X.sdt : "Số này chưa có tài khoản. Cấp gói trước được, học viên tạo tài khoản bằng số này là nhận." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hv": "tai", children: "Tải lại" }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("a", { className: "qtr-btn ghost", href: chuoi`https://zalo.me/${X.sdt}`, target: "_blank", rel: "noopener", children: [
            ((_a = A.icon) == null ? void 0 : _a.zalo) ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_html14.Html, { h: A.icon.zalo(14) }) : null,
            " Nhắn Zalo"
          ] }),
          xemThoi() ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn pri", "data-hv": "cap", children: "Cấp gói" })
        ] })
      ] }),
      h.khoa ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "exp-note bad", role: "status", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("p", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: chuoi`Tạm khóa từ ${Hv2.when(h.khoa.at)}${h.khoa.by ? ", " + h.khoa.by : ""}.` }),
          " ",
          chuoi`Lý do: ${h.khoa.ly}`
        ] }),
        xemThoi() ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hv": "khoa", children: "Mở khóa" })
      ] }) : null,
      h.co && h.hoc && !h.loi ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(TomTat, { h }) : null,
      h.co ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(LoTrinh, { h }) : null,
      h.co ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "qtr-card flush hv-the", "data-tour-at": "hv-goi", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: "Khóa đã mua và Mentor" }) }),
        h.goi.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { className: "qtr-tbl xep", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Gói" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Hạn" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Nguồn" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tbody", { children: [
            h.goi.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: g.t }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: g.dong ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: "er-t-gray", t: chuoi`Đã thu hồi ${Hv2.when(g.dong)}` }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                g.ngay ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { children: chuoi`Còn ${g.ngay[0]} trên ${g.ngay[1]} ngày` }) : null,
                g.han ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { children: chuoi`${g.ngay ? "Dùng trước " : ""}${g.han}${g.het || !g.con || g.ngay ? "" : `, còn ${g.con} ngày`}` }) : null,
                g.het && !g.ngay ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: "er-t-gray", t: "Đã hết hạn" }) : null
              ] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: g.ng.length ? g.ng.map((x) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { children: x }, x)) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "qtr-mute", children: g.het ? "" : "Chưa rõ" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "act", children: g.cho ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: "er-t-amb", t: "Chờ app đóng gói" }) : g.het || xemThoi() ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hv": "thu", "data-i": i, "aria-label": chuoi`Thu hồi ${g.t}`, children: "Thu hồi" }) })
            ] }, i)),
            h.buoi.map(([t, m], i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: t }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "qtr-mute", children: "Xem số buổi đã học ở bảng theo dõi" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: chuoi`Mã tài trợ ${m}` }),
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "act" })
            ] }, "b" + i))
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute hv-trong", children: h.hoc && !h.loi ? "Chưa có gói nào." : chuoi`Chưa đọc được dữ liệu trong app. Lần lưu gần nhất ghi: ${h.what || "chưa có gói"}.` }),
        h.goi.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute hv-trong pt-3 text-14", children: "App chưa lưu số buổi Mentor 1-1, Giáo viên 1-1 đã học và còn lại. Bạn xem ở bảng theo dõi của trung tâm." }) : null
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "qtr-card flush hv-the", "data-tour-at": "hv-ls", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: "Lịch sử" }) }),
        h.ls.length ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("table", { className: "qtr-tbl xep", children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Lúc" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Việc" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Nội dung" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", { children: "Tình trạng" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("th", {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("tbody", { children: h.ls.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "qtr-nowrap", children: Hv2.when(x.at) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("b", { children: VIEC[x.k] }),
              x.ma ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(import_jsx_runtime17.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "mono qtr-nowrap", children: x.ma })
              ] }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "first-letter:uppercase", children: x.t }),
              x.k === "don" && !xemThoi() ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-mute", children: A.money(x.tien) }) : null,
              x.ly || x.by && x.k !== "don" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "qtr-mute", children: [x.ly, x.by && x.k !== "don" ? x.by : ""].filter(Boolean).join(" · ") }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { children: x.k === "don" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: ST2[x.st][0], t: x.st === "paid" && !x.tien && !xemThoi() ? "Miễn phí" : ST2[x.st][1] }) : x.k === "afi" ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: x.off ? "er-t-gray" : "er-t-grn", t: x.off ? "Đã thu hồi suất" : "Đã dùng mã" }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Tag2, { m: x.cho ? "er-t-amb" : "er-t-grn", t: x.cho ? h.co ? "Chờ app nhận" : "Chờ tạo tài khoản" : "App đã nhận" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("td", { className: "act", children: x.cho && !xemThoi() ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hv": "rut", "data-id": x.id, children: "Rút lại" }) : null })
          ] }, i)) })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "qtr-mute hv-trong", children: "Chưa có lần mua, cấp hay dùng mã nào." })
      ] }),
      h.co ? /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "qtr-card", "data-tour-at": "hv-tk", children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { children: "Tài khoản" }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Kv, { ds: kv }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex flex-wrap gap-2 mt-4" + (xemThoi() ? " hidden" : ""), children: [
          /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hv": "mk", children: "Cấp mật khẩu tạm" }),
          h.khoa ? null : /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-hv": "khoa", children: "Tạm khóa" })
        ] })
      ] }) : null
    ] });
  }

  // man/quan-tri/mo-ban.tsx
  var import_react10 = __toESM(require_react());
  var import_jsx_runtime18 = __toESM(require_jsx_runtime());
  var Mo = qua("moQt");
  var TEN = {
    "hoc-thu": "Học thử",
    "luyen-tap/kho-de-vstep": "Luyện tập VSTEP",
    "luyen-tap/kho-de-aptis": "Luyện tập APTIS",
    "luyen-tap/kho-de-toeic": "Luyện tập TOEIC",
    "thi-thu/kho-de-vstep": "Thi thử VSTEP",
    "thi-thu/kho-de-aptis": "Thi thử APTIS",
    "thi-thu/kho-de-toeic": "Thi thử TOEIC",
    "module/tu-vung": "Từ vựng",
    "module/luyen-go": "Luyện gõ",
    "module/nghe-chep": "Nghe chép",
    "module/nhin-tranh": "Nhìn tranh",
    "module/shadowing": "Shadowing",
    "module/cau-mau": "Câu mẫu"
  };
  function page5() {
    const on = Mo.sell(), L = Mo.checks(), pay = L.slice(0, 2).filter((x) => !x.ok), T1 = L.filter((x) => x.must), T2 = L.filter((x) => !x.must), done = (l) => `${l.filter((x) => x.ok).length}/${l.length} việc xong`;
    const live = !L.slice(0, 2).some((x) => !x.ok), pub = (A.CONTENT_PUBLISHED || {}).RULES || {};
    const now = on ? pub.selling === true ? "App đang bán thật." : "Bạn đã bật bán thật nhưng chưa xuất bản, học viên vẫn thấy bản cũ." : live ? "Chưa bật bán thật. Khách mua phải chuyển khoản và chờ duyệt đơn, nhưng tài khoản mẫu và mã giảm 100% vẫn dùng được." : "App đang ở chế độ dùng thử: khách bấm mua là khóa mở, không thu tiền.";
    const row = (x) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("li", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: x.t }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "qtr-mute", children: x.s })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: chuoi`tag ${x.ok ? "er-t-grn" : x.must ? "er-t-red" : "er-t-amb"}`, children: x.ok ? "Xong" : x.must ? "Còn thiếu" : "Nên xem" }),
      x.go ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { className: "qtr-btn ghost sm", href: x.go, children: "Mở" }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h1", { children: "Sẵn sàng mở bán" }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "qtr-mute", children: now })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "mt-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: "Đang bán thật" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("label", { className: "qtr-sw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(O, { type: "checkbox", "data-mb": "on", checked: !!on }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: on ? "Đang bật" : "Đang tắt" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "qtr-help", children: "Bật thì app bỏ nút điền thông tin mẫu, tài khoản mẫu và mã giảm 100%. Trang quản trị đăng nhập bằng mật khẩu máy chủ. Học viên thấy sau khi bạn xuất bản." }),
        on && pay.length ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("p", { className: "qtr-help", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: "Khách chưa tự trả tiền được:" }),
          chuoi` còn thiếu ${pay.map((x) => x.t.toLowerCase()).join(", ")}. Nút mua đang mời khách nhắn tư vấn viên.`
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { className: "qtr-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "mt-top", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: "Hiện trên Google" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("label", { className: "qtr-sw", children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(O, { type: "checkbox", "data-mb": "gg", checked: !!Mo.gg() }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: Mo.gg() ? "Đang bật" : "Đang tắt" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "qtr-help", children: "Tắt thì app không lên Google, ai có link vẫn mở và học bình thường. Bật rồi xuất bản ở app.thetutors.edu.vn, Google đọc được ngay, còn khách tìm thấy thì mất vài ngày tới vài tuần. Web giới thiệu có công tắc riêng ở Quản trị web." }),
        Mo.gg() !== (pub.googleOn === true) ? /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "qtr-help", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: chuoi`Bạn đã ${Mo.gg() ? "bật" : "tắt"} nhưng chưa xuất bản.` }) }) : null,
        on && !Mo.gg() ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("p", { className: "qtr-help", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: "App đang bán thật mà khách chưa tìm thấy trên Google." }),
          " Bạn bật công tắc này rồi xuất bản."
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("details", { className: "qtr-desc", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("summary", { children: chuoi`Tiêu đề, mô tả của ${Mo.seo().length} trang được lên Google` }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "qtr-help", children: "Chỉ trang khách mở được mới có ở đây. Trang cần đăng nhập, và trang trùng ý với web giới thiệu (trang chủ, học phí, tư vấn lộ trình), không bao giờ lên Google. Xóa trống tiêu đề thì trang đó cũng không lên." }),
          Mo.seo().map((x) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "qtr-f", style: css("margin-top:18px"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: TEN[x.k] || x.k }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "Tiêu đề (nên dưới 60 ký tự)" }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(O, { className: "qtr-in", "data-seo": x.k + "|0", maxLength: 90, value: x.v[0] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("label", { className: "qtr-f", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { children: "Mô tả (nên dưới 155 ký tự)" }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(OVan, { className: "qtr-in", "data-seo": x.k + "|1", rows: 2, maxLength: 200, value: x.v[1] })
            ] }),
            x.cum || !x.v[0] ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("p", { className: "qtr-help", children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: "Trang này sẽ không lên Google." }),
              x.cum ? chuoi` Cụm “${x.cum}” là của web giới thiệu. Bạn đổi cách nói khác để app và web không giành khách của nhau.` : " Bạn điền tiêu đề thì trang mới lên."
            ] }) : null
          ] }, x.k))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "qtr-ch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h2", { children: "Phải xong trước khi bán" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "qtr-mute", children: done(T1) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("ul", { className: "qtr-ul in mb-ul", children: T1.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_react10.Fragment, { children: row(x) }, iK)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "qtr-ch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h2", { children: "Nên xem" }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "qtr-mute", children: done(T2) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("ul", { className: "qtr-ul in mb-ul", children: T2.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(import_react10.Fragment, { children: row(x) }, iK)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", { className: "qtr-ch", children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h2", { children: "Cần người trả lời" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("ul", { className: "qtr-ul in mb-ul", children: Mo.ASK.filter((x) => !x[3] || x[3]()).map(([q, why, k], iK) => /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("li", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("b", { children: q }),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("span", { className: "qtr-mute", children: why })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("a", { className: "qtr-btn ghost sm", href: Mo.U().secHref(k), children: "Mở" })
        ] }, iK)) })
      ] })
    ] });
  }

  // man/quan-tri/soan.tsx
  var import_react15 = __toESM(require_react());
  var import_html18 = __toESM(require_html());

  // man/quan-tri/soan-de.tsx
  var import_react14 = __toESM(require_react());

  // man/quan-tri/soan-cau.tsx
  var import_react13 = __toESM(require_react());
  var import_html17 = __toESM(require_html());

  // man/quan-tri/soan-cau-them.tsx
  var import_react12 = __toESM(require_react());
  var import_html16 = __toESM(require_html());

  // man/quan-tri/soan-o.tsx
  var import_react11 = __toESM(require_react());
  var import_html15 = __toESM(require_html());
  var import_jsx_runtime19 = __toESM(require_jsx_runtime());
  var St = qua("soan");
  var W = new Proxy({}, { get: (_, k) => A.adm.W[k] });
  var J = JSON.stringify;
  var PA = (p) => J(p);
  var Ic = ({ k }) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_html15.Html, { h: St.I[k] });
  var Mieng = ({ ten, ve: ve2 }) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Song, { ve: ve2, khi: "st:" + ten });
  function text(p, label, o = {}) {
    const raw = St.S(p), arr = Array.isArray(raw), v = arr ? raw.join("\n") : raw, id = St.fid();
    if (arr) o = Object.assign({}, o, { area: true });
    const inp = o.area ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      OVan,
      {
        id,
        className: "st-in st-ta",
        rows: o.rows || Math.min(10, Math.max(2, Math.ceil(String(v).length / 80) + String(v).split("\n").length - 1)),
        "data-sp": PA(p),
        placeholder: o.ph || (arr ? "Mỗi dòng một đoạn" : ""),
        "data-ty": arr ? "lines" : void 0,
        value: v
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { id, className: chuoi`st-in${o.mono ? " mono" : ""}`, "data-sp": PA(p), value: v, placeholder: o.ph || "", spellCheck: o.mono ? false : void 0 });
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: chuoi`st-f${o.wide ? " wide" : ""}${o.cls ? chuoi` ${o.cls}` : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { htmlFor: id, children: [
        label,
        o.opt ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: "(không bắt buộc)" })
        ] }) : null
      ] }),
      inp,
      o.hint ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { className: "st-hint", children: o.hint }) : null,
      o.drop ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "st-drop absolute -top-1 right-0 w-6 h-6 grid place-items-center [border:0] [background:none] text-faint cursor-pointer rounded-6 hover:text-[color:var(--bad,#d43)] hover:bg-soft2", "data-sa": "unset", "data-sp": PA(p), title: "Bỏ mục này", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "x" }) }) : null
    ] });
  }
  function num(p, label, o = {}) {
    const id = St.fid();
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-f sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("label", { htmlFor: id, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("span", { className: "st-num flex items-center gap-1.5 [&_i]:not-italic [&_i]:text-faint [&_i]:text-13", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { id, type: "number", className: "st-in", "data-sp": PA(p), "data-ty": "n", value: St.S(p, 0), min: "0", step: o.step || 1 }),
        o.suf ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("i", { children: o.suf }) : null
      ] }),
      o.hint ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { className: "st-hint", children: o.hint }) : null
    ] });
  }
  function sel(p, label, opts, o = {}) {
    const v = St.S(p), id = St.fid();
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: chuoi`st-f${o.sm ? " sm" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("label", { htmlFor: id, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Chon, { id, className: "st-in", "data-sp": PA(p), "data-ty": o.ty ? o.ty : void 0, children: opts.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Muc, { value: k, selected: !!(String(k) === String(v)), children: t }, iK)) }),
      o.hint ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { className: "st-hint", children: o.hint }) : null
    ] });
  }
  function paraSel(p, paras, q, ex) {
    if (!Array.isArray(paras) || paras.length < 2) return null;
    const auto = A.rl ? A.rl.guess(paras, q, ex) : null;
    return sel(
      p,
      "Đoạn liên quan",
      [
        ["", "Tự nhận: " + (auto == null ? "chưa nhận ra, nên chọn" : A.rl.label(auto, paras).replace(/^(Đoạn|Cả)/, (w) => w.toLowerCase()))],
        ["0", "Cả bài"]
      ].concat(
        paras.map((x, i) => [
          String(i + 1),
          A.rl.label([i], paras) + " · " + String(x || "").slice(0, 36) + (String(x || "").length > 36 ? "…" : "")
        ])
      ),
      {
        hint: "Học viên bấm vào câu hỏi (lúc làm không bấm giờ hoặc khi xem lại bài) thì đoạn này sáng lên. Để Tự nhận nếu câu hỏi hay giải thích đã nêu rõ đoạn."
      }
    );
  }
  function list(p, label, o = {}) {
    const arr = St.gv(p) || [];
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-f wide", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { children: [
        label,
        o.help ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: o.help })
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-col gap-1.5", "data-dnd": PA(p), children: [
        arr.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-li flex items-center gap-1.5", "data-di": i, children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "st-grip", draggable: "true", title: "Kéo để đổi thứ tự", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "grip" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "w-5 flex-none text-center text-faint text-12 font-semibold", children: o.letters ? String.fromCharCode(65 + i) : i + 1 }),
          o.area ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            OVan,
            {
              className: "st-in st-ta",
              rows: Math.min(8, Math.max(2, Math.ceil(String(v).length / 90))),
              "data-sp": PA(p.concat(i)),
              placeholder: o.ph || "",
              value: v
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { className: "st-in", "data-sp": PA(p.concat(i)), value: v, placeholder: o.ph || "" }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "st-ib", "data-sa": "rm", "data-sp": PA(p), "data-i": i, "aria-label": chuoi`Xóa dòng ${i + 1}`, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "x" }) })
        ] }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-row-add", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(p), "data-blank": '""', children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "plus" }),
            " ",
            o.add || "Thêm dòng"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "pastelines", "data-sp": PA(p), children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "paste" }),
            " Dán nhiều dòng"
          ] })
        ] })
      ] })
    ] });
  }
  function grid(p, label, cols, o = {}) {
    const arr = St.gv(p) || [];
    const cell = (r, i, j, c) => {
      const v = r[j], pp = PA(p.concat(i, j));
      if (c.bar) return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { className: "st-in", "data-sp": pp, "data-ty": "bar", value: (v || []).join(" | "), placeholder: c.ph || "cách 1 | cách 2" });
      return c.area ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        OVan,
        {
          className: "st-in st-ta",
          rows: Math.min(6, Math.max(1, Math.ceil(String(v || "").length / 60))),
          "data-sp": pp,
          placeholder: c.ph || "",
          value: v == null ? "" : v
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { className: "st-in", "data-sp": pp, value: v == null ? "" : v, placeholder: c.ph || "" });
    };
    const tpl = J(cols.map((c) => c.bar ? [""] : ""));
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-f wide", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { children: [
        label,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: chuoi`· ${arr.length} dòng` })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-col gap-1.5", style: css(chuoi`--cols:${cols.map((c) => c.w || "1fr").join(" ")}`), "data-dnd": PA(p), children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-gh grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", {}),
          cols.map((c, iK) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: c.label }, iK)),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", {})
        ] }),
        rong(
          arr.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-gr grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]", "data-di": i, children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "st-grip", draggable: "true", title: "Kéo để đổi thứ tự", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "grip" }) }),
            cols.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_react11.Fragment, { children: cell(r, i, j, c) }, j)),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "st-ib", "data-sa": "rm", "data-sp": PA(p), "data-i": i, "aria-label": chuoi`Xóa dòng ${i + 1}`, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "x" }) })
          ] }, i))
        ) || /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "text-faint text-13 mx-0 my-1", children: "Chưa có dòng nào." }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-row-add", children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(p), "data-blank": tpl, children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "plus" }),
            " ",
            o.add || "Thêm dòng"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "pastegrid", "data-sp": PA(p), "data-cols": J(cols.map((c) => c.bar ? "bar" : "")), children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "paste" }),
            " Dán từ Excel / nhiều dòng"
          ] })
        ] })
      ] })
    ] });
  }
  function choice(op, ap, label = "Phương án") {
    const opts = St.gv(op) || [], a = St.gv(ap), nm = "r" + J(ap);
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-f wide", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { children: [
        label,
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: "· bấm chữ cái để chọn đáp án đúng" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-col gap-1.5", "data-dnd": PA(op), "data-sans": PA(ap), children: [
        opts.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: chuoi`st-opt flex items-center gap-1.5 p-0.5 rounded-10${a === i ? " ok" : ""}`, "data-di": i, children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "st-grip", draggable: "true", title: "Kéo để đổi thứ tự", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "grip" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { className: "st-rad flex-none cursor-pointer [&_input]:absolute [&_input]:opacity-0 [&_input]:pointer-events-none", title: "Đáp án đúng", children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { type: "radio", name: nm, "data-sans": PA(ap), value: i, checked: !!(a === i) }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: String.fromCharCode(65 + i) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { className: "st-in", "data-sp": PA(op.concat(i)), value: o, placeholder: chuoi`Phương án ${String.fromCharCode(65 + i)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "button",
            {
              type: "button",
              className: "st-ib",
              "data-sa": "rmopt",
              "data-sp": PA(op),
              "data-ap": PA(ap),
              "data-i": i,
              "aria-label": chuoi`Xóa phương án ${String.fromCharCode(65 + i)}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "x" })
            }
          )
        ] }, i)),
        opts.length < 6 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(op), "data-blank": '""', children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "plus" }),
          " Thêm phương án"
        ] }) : null
      ] })
    ] });
  }
  function choiceMulti(op, ap) {
    const opts = St.gv(op) || [], a = St.gv(ap) || [];
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-f wide", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { children: [
        "Phương án ",
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: "· tích mọi đáp án đúng (ít nhất 2)" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-col gap-1.5", "data-dnd": PA(op), children: [
        opts.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: chuoi`st-opt flex items-center gap-1.5 p-0.5 rounded-10${a.includes(i) ? " ok" : ""}`, "data-di": i, children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { className: "st-grip", draggable: "true", title: "Kéo để đổi thứ tự", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "grip" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("label", { className: "st-rad flex-none cursor-pointer [&_input]:absolute [&_input]:opacity-0 [&_input]:pointer-events-none", title: "Đáp án đúng", children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { type: "checkbox", "data-smulti": PA(ap), value: i, checked: !!a.includes(i) }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", { children: String.fromCharCode(65 + i) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(O, { className: "st-in", "data-sp": PA(op.concat(i)), value: o, placeholder: chuoi`Phương án ${String.fromCharCode(65 + i)}` }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "button",
            {
              type: "button",
              className: "st-ib",
              "data-sa": "rmopt",
              "data-sp": PA(op),
              "data-ap": PA(ap),
              "data-i": i,
              "aria-label": chuoi`Xóa phương án ${String.fromCharCode(65 + i)}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "x" })
            }
          )
        ] }, i)),
        opts.length < 6 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(op), "data-blank": '""', children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "plus" }),
          " Thêm phương án"
        ] }) : null
      ] })
    ] });
  }
  function card(title, body, o = {}) {
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("section", { className: chuoi`st-card${o.cls ? chuoi` ${o.cls}` : ""}`, "data-tour-at": o.at ? o.at : void 0, children: [
      title ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-ch", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h3", { children: title }),
        o.acts || ""
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "st-fields flex flex-wrap gap-y-3 gap-x-3.5", children: body })
    ] });
  }
  function addon(p, field2, label, val) {
    return St.gv(p.concat(field2)) === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "set", "data-sp": PA(p.concat(field2)), "data-val": J(val), children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "plus" }),
      " ",
      label
    ] }) : null;
  }
  function strip(p, items, cur, o = {}) {
    const many = o.adds && o.adds.length > 1;
    const add = o.noAdd ? null : many ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-add relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-tile [&.on_small]:text-[rgba(255,255,255,.85)] st-new", "data-menu": "", "aria-haspopup": "true", title: "Thêm", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "plus" }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: "Thêm" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-menu hidden absolute z-20 top-[calc(100%_+_6px)] left-0 w-82.5 max-h-[420px] overflow-auto bg-card border border-line rounded-12 [box-shadow:0_14px_40px_rgba(0,0,0,.16)] p-1.5 [&_button:hover]:bg-soft2 [&_b]:wrap-anywhere [&_small]:wrap-anywhere", role: "menu", children: [
        " ",
        o.adds.map(
          (x, iK) => x[0] === "" ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "px-2.5 pt-2.5 pb-1 text-[11.5px] font-bold tracking-[.04em] uppercase text-faint [&:not(:first-child)]:[border-top:1px_solid_var(--line)] [&:not(:first-child)]:mt-1.5", role: "presentation", children: x[1] }, iK) : /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", role: "menuitem", "data-sa": "add", "data-sp": PA(p), "data-tpl": x[0], "data-go": o.go, children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("b", { children: x[1] }),
            x[2] ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: x[2] }) : null
          ] }, iK)
        )
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
      "button",
      {
        type: "button",
        className: "st-tile [&.on_small]:text-[rgba(255,255,255,.85)] st-new",
        "data-sa": "add",
        "data-sp": PA(p),
        "data-tpl": o.adds ? o.adds[0][0] : "",
        "data-go": o.go,
        title: chuoi`Thêm ${o.one || "mục"}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "plus" }),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: "Thêm" })
        ]
      }
    );
    const n = items.length, acts = cur != null && cur < n ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-sacts flex items-center gap-1.5 flex-wrap pt-0.5", "data-sp": PA(p), "data-i": cur, "data-go": o.go, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "st-ib", "data-sa": "mv", "data-d": "-1", disabled: !cur, title: "Dời sang trái", "aria-label": "Dời sang trái", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "left" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("button", { type: "button", className: "st-ib", "data-sa": "mv", "data-d": "1", disabled: !(cur < n - 1), title: "Dời sang phải", "aria-label": "Dời sang phải", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "right" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "dup", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "copy" }),
        " Nhân bản"
      ] }),
      o.moveTo ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "moveto", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "move" }),
        " Chuyển…"
      ] }) : null,
      o.imp ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "import", "data-tour-at": "st-import", "data-imp": o.imp, children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "file" }),
        " Nhập nhiều câu"
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "del", "data-one": o.one || "mục", children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "trash" }),
        " Xóa"
      ] })
    ] }) : o.imp ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "st-sacts flex items-center gap-1.5 flex-wrap pt-0.5", "data-sp": PA(p), "data-go": o.go, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "import", "data-tour-at": "st-import", "data-imp": o.imp, children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "file" }),
      " Nhập nhiều câu"
    ] }) }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex flex-col gap-2.5", "data-tour-at": "st-strip", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-strip", "data-dnd": PA(p), "data-go": o.go, role: "list", "aria-label": o.label || "Danh sách", children: [
        items.map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
          "a",
          {
            role: "listitem",
            className: chuoi`st-tile [&.on_small]:text-[rgba(255,255,255,.85)]${i === cur ? " on" : ""}${it.err ? " err" : ""}`,
            "data-di": i,
            draggable: "true",
            href: it.href,
            title: chuoi`${(it.title || it.sub || "") + (it.err ? " · còn " + it.err + " lỗi" : "")} · kéo để đổi thứ tự`,
            "aria-current": i === cur ? "true" : void 0,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("b", { children: it.n != null ? it.n : i + 1 }),
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { children: it.sub || "" })
            ]
          },
          i
        )),
        add
      ] }),
      acts
    ] });
  }
  function ttsBar(ap, from) {
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "st-addons wide st-tts items-center", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "ttsplay", "data-sp": PA(ap), children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "eye" }),
        " Nghe thử giọng máy"
      ] }),
      from ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "ttsfill", "data-sp": PA(ap), "data-from": PA(from), children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Ic, { k: "copy" }),
        " Tạo lời đọc từ câu"
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("small", { className: "st-hint", children: "App đọc lời này bằng giọng máy. Dán đường dẫn https://….mp3 nếu có file ghi âm thật." })
    ] });
  }
  function audioF(p, label, from) {
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(import_jsx_runtime19.Fragment, { children: [
      text(p.concat("audio"), label || "Đoạn nghe (lời đọc)", { wide: true, area: true, drop: true }),
      ttsBar(p.concat("audio"), from)
    ] });
  }
  function exF(p) {
    return text(p.concat("ex"), "Giải thích (explanation, hiện sau khi học viên trả lời)", { wide: true, area: true, rows: 2, ph: "Vì sao đáp án này đúng." });
  }

  // man/quan-tri/soan-cau-them.tsx
  var import_jsx_runtime20 = __toESM(require_jsx_runtime());
  var gv = (p) => St.gv(p);
  function picF(p, label) {
    const v = gv(p) || "";
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("label", { children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "flex flex-wrap gap-1.5", children: Object.keys(A.art || {}).map((k, iK) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: chuoi`st-pic w-16 h-12 border-[1.5px] border-line rounded-10 bg-soft p-0.5 cursor-pointer overflow-hidden [&.on]:border-red [&.on]:[box-shadow:0_0_0_2px_color-mix(in_srgb,var(--red)_25%,transparent)]${v === k ? " on" : ""}`, "data-sa": "setv", "data-sp": PA(p), "data-val": J(k), title: k, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_html16.Html, { h: A.art[k]() }) }, iK)) })
      ] }),
      text(p, "Hoặc dán đường dẫn ảnh", { wide: true, ph: "https://…", hint: "Bấm một tranh ở trên thì ô này tự ghi tên tranh đó." })
    ] });
  }
  function checksF(p) {
    return list(p.concat("checks"), "Tiêu chí tự chấm", { add: "Thêm tiêu chí" });
  }
  function table3(p, pg) {
    const w = Math.max(1, (pg.head || []).length, ...(pg.rows || []).map((r) => r.length));
    if (pg.look !== "table")
      return grid(
        p.concat("rows"),
        pg.look === "flow" ? "Các bước, mỗi dòng một bước" : "Các ý, mỗi dòng một ý",
        Array.from({ length: Math.max(1, ...(pg.rows || []).map((r) => r.length)) }, () => ({
          label: "Nội dung, chỗ trống ghi {{1}}",
          ph: "The bus leaves at {{1}}."
        })),
        { add: "Thêm dòng" }
      );
    const cols = Array.from({ length: w }, (_, j) => j);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-f wide", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("label", { children: [
        "Bảng ",
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: "· chỗ trống ghi {{1}}, {{2}}… thêm chỗ trống thì ghi số mới, app tự đánh số lại. Hàng tên cột để trống thì không hiện" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-tbl flex flex-col gap-1.5 overflow-x-auto", style: css(chuoi`--cols:${cols.map(() => "1fr").join(" ")}`), children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "grid grid-cols-[18px_var(--cols)_32px] gap-1.5 items-center [min-width:max-content] font-semibold", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", {}),
          cols.map((j, iK) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("span", { className: "flex gap-0.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
              O,
              {
                className: "st-in",
                "data-sp": PA(p.concat("head", j)),
                value: (pg.head || [])[j] || "",
                placeholder: "Tên cột",
                "aria-label": chuoi`Tên cột ${j + 1}`
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "st-ib", "data-sa": "delcol", "data-sp": PA(p), "data-i": j, disabled: !(w > 1), "aria-label": chuoi`Xóa cột ${j + 1}`, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "x" }) })
          ] }, iK)),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "st-ib", "data-sa": "addcol", "data-sp": PA(p), title: "Thêm cột", "aria-label": "Thêm cột", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "plus" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { "data-dnd": PA(p.concat("rows")), children: (pg.rows || []).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "grid grid-cols-[18px_var(--cols)_32px] gap-1.5 items-center [min-width:max-content]", "data-di": i, children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "st-grip", draggable: "true", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "grip" }) }),
          cols.map((j, iK) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            O,
            {
              className: "st-in",
              "data-sp": PA(p.concat("rows", i, j)),
              value: r[j] == null ? "" : r[j],
              "aria-label": chuoi`Dòng ${i + 1}, cột ${j + 1}`
            },
            iK
          )),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "st-ib", "data-sa": "rm", "data-sp": PA(p.concat("rows")), "data-i": i, "aria-label": chuoi`Xóa dòng ${i + 1}`, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "x" }) })
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(p.concat("rows")), "data-blank": J(cols.map(() => "")), children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "plus" }),
          " Thêm dòng"
        ] })
      ] })
    ] });
  }
  function formThem(p, pg, k, sub) {
    const has = (f) => gv(p.concat(f)) !== void 0;
    const ask = text(p.concat("p"), sub ? "Câu hỏi" : "Đề bài ", { wide: true });
    const media = sub ? null : has("audio") ? audioF(p, "Đoạn nghe (link mp3 hoặc lời để máy đọc)") : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "st-addons wide", children: addon(p, "audio", "Đoạn nghe", "") });
    const secs = /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
      num(p.concat("prep"), "Chuẩn bị", { suf: "giây", hint: "0 = nói ngay" }),
      num(p.concat("lim"), k === "rd" ? "Thời gian đọc" : "Thời gian nói", { suf: "giây" })
    ] });
    if (k === "tn")
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        has("ctx") ? text(p.concat("ctx"), "Đoạn ngắn cho sẵn", { wide: true, area: true, rows: 3, drop: true }) : sub ? null : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "st-addons wide", children: addon(p, "ctx", "Đoạn ngắn cho sẵn", "") }),
        text(p.concat("s"), "Mệnh đề cần xét", { wide: true, area: true, rows: 2 }),
        sel(
          p.concat("set"),
          "Bộ lựa chọn",
          [
            ["tf", "True / False / Not Given"],
            ["yn", "Yes / No / Not Given"]
          ],
          { hint: "Yes / No dùng khi hỏi ý kiến của tác giả." }
        ),
        sel(
          p.concat("a"),
          "Đáp án đúng",
          pg.set === "yn" ? [
            [-1, "Chọn…"],
            [0, "Yes (Có)"],
            [1, "No (Không)"],
            [2, "Not Given (Không có thông tin)"]
          ] : [
            [-1, "Chọn…"],
            [0, "True (Đúng)"],
            [1, "False (Sai)"],
            [2, "Not Given (Không có thông tin)"]
          ],
          { ty: "n" }
        ),
        exF(p)
      ] });
    if (k === "lm") {
      const L = pg.list || [];
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        list(p.concat("list"), "Danh sách dùng chung", { letters: true, add: "Thêm mục", help: "· có thể để thừa mục làm phương án gây nhiễu" }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("label", { children: [
            "Các câu cần ghép ",
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: "· chọn mục đúng cho từng câu" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex flex-col gap-1.5", style: css("--cols:1.6fr 1fr"), "data-dnd": PA(p.concat("items")), children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-gh grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]", children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", {}),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: "Câu" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: "Mục đúng" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", {})
            ] }),
            (pg.items || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-gr grid grid-cols-[18px_var(--cols)_32px] gap-1.5 [align-items:start]", "data-di": i, children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "st-grip", draggable: "true", title: "Kéo để đổi thứ tự", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "grip" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(O, { className: "st-in", "data-sp": PA(p.concat("items", i, 0)), value: x[0], placeholder: "Đoạn 1, Người nói 1, hoặc nửa đầu của câu" }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(Chon, { className: "st-in", "data-sp": PA(p.concat("items", i, 1)), "data-ty": "n", "aria-label": chuoi`Mục đúng của câu ${i + 1}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Muc, { value: "-1", children: "Chọn…" }),
                L.map((l, j) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Muc, { value: j, selected: !!(+x[1] === j), children: chuoi`${"ABCDEFGHIJKL"[j]}. ${l}` }, j))
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("button", { type: "button", className: "st-ib", "data-sa": "rm", "data-sp": PA(p.concat("items")), "data-i": i, "aria-label": chuoi`Xóa câu ${i + 1}`, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "x" }) })
            ] }, i)),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "st-row-add", children: /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(p.concat("items")), "data-blank": '["",-1]', children: [
              /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "plus" }),
              " Thêm câu"
            ] }) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("label", { children: "Một mục dùng được nhiều lần" }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "st-seg", children: [
            [1, "Có"],
            [0, "Không"]
          ].map(([v, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("label", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(O, { type: "radio", name: chuoi`reuse${p.join("")}`, "data-sbool": PA(p.concat("reuse")), value: v, checked: !!(!!pg.reuse === !!v) }),
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { children: t })
          ] }, iK)) })
        ] }),
        media,
        exF(p)
      ] });
    }
    if (k === "tb")
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        sel(p.concat("look"), "Cách trình bày", [
          ["table", "Bảng"],
          ["flow", "Sơ đồ các bước (flow chart)"],
          ["note", "Ghi chú, tóm tắt"]
        ]),
        text(p.concat("title"), "Tiêu đề", { wide: true, opt: true }),
        table3(p, pg),
        (pg.blanks || []).length ? /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "st-f wide st-nogrid-add", children: grid(p.concat("blanks"), "Đáp án từng chỗ trống (tính từ trái sang phải, trên xuống dưới)", [
          { label: "Đáp án chuẩn" },
          { label: "Cách viết khác vẫn đúng", bar: true, ph: "8.30 | half past eight" },
          { label: "Từ gây nhiễu (có thì học viên bấm chọn ô chữ)", bar: true, ph: "train | taxi" }
        ]) }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "st-hint wide", children: "Ghi {{1}} vào ô nội dung để tạo chỗ trống." }),
        media,
        exF(p)
      ] });
    if (k === "lb")
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        picF(p.concat("pic"), "Hình"),
        pg.pic ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("label", { children: [
            "Đánh số trên hình ",
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("small", { children: "· bấm vào hình để thêm số, kéo số để dời chỗ" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "qx-map max-w-[520px] [cursor:crosshair]", "data-qxmap": PA(p), children: [
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_html16.Html, { h: A.qt.picHTML(pg.pic) }),
            (pg.pins || []).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "qx-pin", style: css(chuoi`left:${+x[0] || 0}%;top:${+x[1] || 0}%`), children: i + 1 }, i))
          ] })
        ] }) : null,
        grid(
          p.concat("pins"),
          "Tên đúng của từng số",
          [{ label: "Ngang %", w: "80px" }, { label: "Dọc %", w: "80px" }, { label: "Đáp án" }, { label: "Cách viết khác", bar: true }],
          { add: "Thêm điểm" }
        ),
        list(p.concat("dist"), "Tên gây nhiễu", { help: "· có thì học viên chọn trong danh sách, để trống thì học viên tự gõ", add: "Thêm tên" }),
        media,
        exF(p)
      ] });
    if (k === "seq")
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        text(p.concat("first"), "Câu đầu cho sẵn", { wide: true, opt: true }),
        list(p.concat("items"), "Các câu theo đúng thứ tự", { help: "· app tự xáo khi hiện cho học viên", add: "Thêm câu" }),
        media,
        exF(p)
      ] });
    if (k === "mw")
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        text(p.concat("sit"), "Tình huống chung", { wide: true, area: true, rows: 4, opt: true }),
        grid(
          p.concat("boxes"),
          "Các ô viết",
          [
            { label: "Tên người hỏi, tên ô", w: "110px", ph: "Anna" },
            { label: "Câu hỏi", area: true },
            { label: "Từ ít nhất", w: "64px" },
            { label: "Nhiều nhất", w: "64px" },
            { label: "Bài mẫu", area: true }
          ],
          { add: "Thêm ô viết" }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "st-hint wide", children: "Từ nhiều nhất ghi 0 nếu không giới hạn. Ô từ 8 từ trở xuống hiện thành một dòng." }),
        checksF(p)
      ] });
    if (k === "pic")
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        ((pg.pics || []).length ? pg.pics : [""]).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_react12.Fragment, { children: picF(p.concat("pics", i), pg.pics.length > 1 ? "Tranh " + (i + 1) : "Tranh") }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "st-addons wide", children: (pg.pics || []).length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "addrow", "data-sp": PA(p.concat("pics")), "data-blank": '""', children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "plus" }),
          " Tranh thứ hai (so sánh)"
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "rm", "data-sp": PA(p.concat("pics")), "data-i": "1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Ic, { k: "x" }),
          " Bỏ tranh thứ hai"
        ] }) }),
        text(p.concat("q"), "Yêu cầu", { wide: true, area: true, rows: 2 }),
        secs,
        checksF(p),
        text(p.concat("sample"), "Bài mẫu", { wide: true, area: true, rows: 5 })
      ] });
    if (k === "rd")
      return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
        ask,
        text(p.concat("s"), "Đoạn văn", { wide: true, area: true, rows: 5 }),
        secs,
        has("audio") ? audioF(p, "Audio đọc mẫu (để trống = giọng máy đọc đoạn văn)", p.concat("s")) : /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_jsx_runtime20.Fragment, { children: [
          ttsBar(p.concat("s")),
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { className: "st-addons wide", children: addon(p, "audio", "Audio đọc mẫu riêng", "") })
        ] }),
        checksF(p),
        text(p.concat("ex"), "Ghi chú sau khi đọc", { wide: true, area: true, rows: 2, opt: true })
      ] });
    return null;
  }

  // man/quan-tri/soan-cau.tsx
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  function qtFields(p, pg, k, sub) {
    if (St.QXS && A.qt.EXT[k]) return formThem(p, pg, k, sub);
    const has = (f) => St.gv(p.concat(f)) !== void 0;
    const ask = text(p.concat("p"), sub ? "Câu hỏi" : "Đề bài", { wide: true });
    const media = /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
      sub ? has("audio") ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        audioF(p, "Đoạn nghe riêng của câu này (link mp3 hoặc lời để máy đọc)"),
        text(p.concat("script"), "Lời thoại của câu này (khi đoạn nghe là file)", { wide: true, area: true, rows: 2, opt: true })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "audio", "Đoạn nghe riêng", "") }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        has("audio") ? audioF(p, "Đoạn nghe (link mp3 hoặc lời để máy đọc)", p.concat(k === "tf" ? "s" : "p")) : null,
        has("img") ? text(p.concat("img"), "Ảnh kèm đề (đường dẫn https://…)", { wide: true, drop: true }) : null
      ] }),
      sub ? null : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-addons wide", children: [
        addon(p, "audio", "Đoạn nghe", ""),
        addon(p, "img", "Ảnh", "")
      ] })
    ] });
    if (k === "mc")
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        ask,
        has("s") ? text(p.concat("s"), "Câu cho sẵn", { wide: true, drop: true }) : null,
        media,
        sub ? null : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-addons wide", children: [
          addon(p, "s", "Câu cho sẵn", ""),
          addon(p, "pic", "Hình minh họa", Object.keys(A.art || { home: 1 })[0]),
          addon(p, "passage", "Bài đọc", { title: "", text: [""] })
        ] }),
        choice(p.concat("opts"), p.concat("a")),
        exF(p)
      ] });
    if (k === "ms")
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        ask,
        has("s") ? text(p.concat("s"), "Câu cho sẵn", { wide: true, drop: true }) : null,
        media,
        choiceMulti(p.concat("opts"), p.concat("a")),
        exF(p)
      ] });
    if (k === "tf")
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        text(p.concat("p"), "Câu hỏi (thường để “Đúng hay sai?”)", { wide: true }),
        has("ctx") ? text(p.concat("ctx"), "Ngữ cảnh (đoạn ngắn cho sẵn)", { wide: true, area: true, rows: 2, drop: true }) : null,
        text(p.concat("s"), "Mệnh đề cần xét đúng/sai", { wide: true, area: true, rows: 2 }),
        media,
        sub ? null : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "ctx", "Ngữ cảnh", "") }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { children: "Đáp án đúng" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-seg", children: [
            [true, "True (Đúng)"],
            [false, "False (Sai)"]
          ].map(([v, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("label", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(O, { type: "radio", name: chuoi`tf${p.join("")}`, "data-sbool": PA(p.concat("a")), value: v ? 1 : 0, checked: !!(pg.a === v) }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: t })
          ] }, iK)) })
        ] }),
        exF(p)
      ] });
    if (k === "fill" || k === "dd") {
      const B = pg.blanks || [], cols = k === "fill" ? [
        { label: "Đáp án chuẩn" },
        { label: "Cách viết khác vẫn đúng", bar: true, ph: "Goes | goes" },
        { label: "Từ gây nhiễu (có thì học viên bấm chọn ô chữ)", bar: true, ph: "go | going | went" }
      ] : [{ label: "Đáp án đúng" }, { label: "Lựa chọn sai trong ô thả xuống", bar: true, ph: "for | in | from" }];
      const prev = A.qt ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { children: "Học viên sẽ thấy" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-bank block px-3 py-2 border-[1.5px] border-dashed border-line rounded-9 text-14 leading-[1.6]", children: [
          String(pg.s || "").replace(/\{\{[^}]*\}\}/g, k === "fill" ? " ____ " : " [▾] "),
          k === "fill" && A.qt.fillChips(pg).length && B.some((b) => (b[2] || []).length) ? chuoi` · Ô chữ: ${A.qt.fillChips(pg).join(", ")}` : ""
        ] })
      ] }) : null;
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        ask,
        text(p.concat("s"), "Câu có chỗ trống, đánh dấu bằng {{1}}, {{2}}…", {
          wide: true,
          area: true,
          rows: 2,
          hint: "Ví dụ: She {{1}} to school every day. Mỗi {{số}} là một chỗ trống; bảng đáp án bên dưới tự thêm dòng theo số chỗ trống."
        }),
        B.length ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-f wide st-nogrid-add", children: grid(p.concat("blanks"), "Đáp án từng chỗ trống (dòng 1 = {{1}})", cols, { add: "Thêm chỗ trống" }) }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "st-hint wide", children: "Thêm {{1}} vào câu để tạo chỗ trống." }),
        prev,
        media,
        exF(p)
      ] });
    }
    if (k === "open")
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        ask,
        has("s") ? text(p.concat("s"), "Câu cho sẵn", { wide: true, drop: true }) : null,
        media,
        sub ? null : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "s", "Câu cho sẵn", "") }),
        text(p.concat("a"), "Đáp án chuẩn nhất", { wide: true }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { children: "Cách chấm" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-seg", children: [
            [false, "Đúng từng chữ"],
            [true, "Đủ ý là đúng"]
          ].map(([v, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("label", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(O, { type: "radio", name: chuoi`lo${p.join("")}`, "data-sbool": PA(p.concat("loose")), value: v ? 1 : 0, checked: !!(!!pg.loose === v) }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: t })
          ] }, iK)) })
        ] }),
        list(p.concat("acc"), "Đáp án phụ chấp nhận được (accepted_answers)", {
          help: "· mỗi dòng một cách viết khác vẫn tính đúng. Không phân biệt hoa thường, dấu câu cuối.",
          add: "Thêm cách viết"
        }),
        exF(p)
      ] });
    if (k === "hot") {
      const T = A.qt.tokens(pg.s);
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        ask,
        text(p.concat("s"), "Đoạn chữ, đặt từ/cụm từ đúng trong [[ ]]", {
          wide: true,
          area: true,
          rows: 3,
          hint: "Ví dụ: They [[was]] very happy yesterday. Học viên chạm đúng các từ trong [[ ]] mới được tính đúng."
        }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("label", { children: [
            "Học viên sẽ thấy ",
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { children: "· ô xanh là đáp án" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-bank", children: rong(
            T.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: x.ans ? "st-tokok" : "", children: x.t }, iK))
          ) || /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("i", { className: "st-mute", children: "Chưa có" }) })
        ] }),
        media,
        exF(p)
      ] });
    }
    return null;
  }
  function pageForm(p) {
    const has = (f) => St.gv(p.concat(f)) !== void 0;
    const pg = St.gv(p), k = St.kindOf(pg), out = [];
    const opt = (x) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Muc, { value: x[0], selected: !!(x[0] === k), children: x[1] }, x[0]);
    const kindSel = /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-kind [&_label]:font-semibold [&_label]:text-[12.5px] [&_label]:text-mute [&_select]:font-semibold", children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { htmlFor: "st-kind", children: "Dạng câu" }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(Chon, { id: "st-kind", className: "st-in", "data-kind": PA(p), children: [
        St.KGROUPS.map(([ph, h], iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("optgroup", { label: h, children: St.KINDS.filter((x) => x[3] === ph).map(opt) }, iK)),
        St.KN[k] && !St.KINDS.some((x) => x[0] === k) ? opt([k, St.KN[k]]) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { className: "st-hint", children: (St.KINDS.find((x) => x[0] === k) || [])[2] || "" })
    ] });
    out.push(
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
        "",
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
          kindSel,
          text(p.concat("instr"), "Hướng dẫn cho học viên", { wide: true, ph: "Ví dụ: Chọn đáp án đúng." })
        ] }),
        { cls: "st-kcard" }
      ) }, out.length)
    );
    const ex = exF(p);
    if (k === "mc") {
      const extra = St.gv(p.concat("passage")) !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-sub wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "[flex-basis:100%] flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("b", { children: "Bài đọc" }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "unset", "data-sp": PA(p.concat("passage")), children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "x" }),
              " Bỏ bài đọc"
            ] })
          ] }),
          text(p.concat("passage", "title"), "Tiêu đề bài đọc", { wide: true }),
          list(p.concat("passage", "text"), "Các đoạn", { area: true, add: "Thêm đoạn" })
        ] }),
        paraSel(p.concat("para"), pg.passage.text, pg.p, pg.ex)
      ] }) : null;
      const pic = St.gv(p.concat("pic")) !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { children: "Hình minh họa" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "flex flex-wrap gap-1.5", children: Object.keys(A.art || {}).map((key, iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
          "button",
          {
            type: "button",
            className: chuoi`st-pic w-16 h-12 border-[1.5px] border-line rounded-10 bg-soft p-0.5 cursor-pointer overflow-hidden [&.on]:border-red [&.on]:[box-shadow:0_0_0_2px_color-mix(in_srgb,var(--red)_25%,transparent)]${St.gv(p.concat("pic")) === key ? " on" : ""}`,
            "data-sa": "setv",
            "data-sp": PA(p.concat("pic")),
            "data-val": J(key),
            title: key,
            children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_html17.Html, { h: A.art[key]() })
          },
          iK
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "st-drop absolute -top-1 right-0 w-6 h-6 grid place-items-center [border:0] [background:none] text-faint cursor-pointer rounded-6 hover:text-[color:var(--bad,#d43)] hover:bg-soft2", "data-sa": "unset", "data-sp": PA(p.concat("pic")), title: "Bỏ hình", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "x" }) })
      ] }) : null;
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Câu hỏi",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            pic,
            extra,
            qtFields(p, pg, k)
          ] })
        ) }, out.length)
      );
    } else if (["ms", "tf", "fill", "dd", "open", "hot"].includes(k)) out.push(/* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card("Câu hỏi", qtFields(p, pg, k)) }, out.length));
    if (k === "tvideo" && St.TV) out.push(/* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: St.TV.form(p, pg) }, out.length));
    if (St.QXS && A.qt.EXT[k]) out.push(/* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(St.KN[k], formThem(p, pg, k)) }, out.length));
    if (k === "cat")
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Phân loại",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("p"), "Đề bài", { wide: true }),
            grid(
              p.concat("groups"),
              "Các nhóm (bucket) và thẻ thuộc từng nhóm",
              [
                { label: "Tên nhóm", w: "200px" },
                { label: "Thẻ từ thuộc nhóm (cách nhau bằng |)", bar: true, ph: "cat | table | book" }
              ],
              { add: "Thêm nhóm" }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "st-hint wide", children: "Học viên thấy mọi thẻ xáo trộn, bấm thẻ rồi bấm nhóm để xếp. Đúng khi mọi thẻ nằm đúng nhóm." }),
            ex
          ] })
        ) }, out.length)
      );
    if (k === "ar")
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Đọc to",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("p"), "Đề bài", { wide: true }),
            text(p.concat("s"), "Câu mẫu hiển thị", { wide: true, area: true, rows: 2 }),
            has("checks") ? list(p.concat("checks"), "Tự nghe lại và chấm (hiện dưới câu mẫu)", { add: "Thêm tiêu chí" }) : null,
            has("note") ? text(p.concat("note"), "Lưu ý kèm bài đọc", { wide: true, area: true, rows: 2 }) : null,
            St.gv(p.concat("audio")) !== void 0 ? audioF(p, "Audio đọc mẫu (để trống = giọng máy đọc câu mẫu)", p.concat("s")) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
              ttsBar(p.concat("s")),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "audio", "Audio đọc mẫu riêng", "") })
            ] }),
            St.gv(p.concat("ref")) !== void 0 ? text(p.concat("ref"), "Văn bản chuẩn để chấm (nếu khác câu mẫu)", { wide: true, drop: true }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "ref", "Văn bản chuẩn để chấm riêng", "") }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "st-hint wide", children: chuoi`App nhận giọng nói (Chrome, Edge) và tính tỉ lệ từ khớp với câu chuẩn; từ ${Math.round((A.qt ? A.qt.AR_PASS : 0.7) * 100)}% trở lên là đạt. Trình duyệt không nhận được giọng nói thì học viên tự xác nhận đã đọc.` }),
            ex
          ] })
        ) }, out.length)
      );
    if (k === "order") {
      const ch = St.orderChunks(pg).join(" / ");
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Câu cần sắp xếp",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("p"), "Đề bài", { wide: true }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { htmlFor: "st-ord", children: "Câu đúng, tách các ô chữ bằng dấu /" }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(O, { id: "st-ord", className: "st-in", "data-ord": PA(p), value: ch, placeholder: "Where / does / your sister / work" }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { className: "st-hint", children: "Ô chữ sẽ tự xáo khi hiện cho học viên. Không có dấu / thì mỗi từ là một ô." })
            ] }),
            list(p.concat("dist"), "Ô chữ gây nhiễu", { help: "· thêm vào cùng các ô chữ, học viên không được dùng", add: "Thêm ô gây nhiễu" }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { children: "Ô chữ học viên sẽ thấy" }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-bank", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                Mieng,
                {
                  ten: "oChu",
                  ve: () => rong(
                    (pg.bank || []).map((b, iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: (pg.dist || []).includes(b) ? "st-tokno" : "", children: b }, iK))
                  ) || /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("i", { className: "st-mute", children: "Chưa có" })
                }
              ) })
            ] }),
            ex
          ] })
        ) }, out.length)
      );
    }
    if (k === "passage") {
      const Q = pg.qs || [];
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Đoạn văn / đoạn nghe",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("p"), "Đề bài", { wide: true }),
            text(p.concat("title"), "Tiêu đề", { wide: true, opt: true }),
            has("text") ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("label", { children: "Kiểu nội dung" }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-seg", children: [
                  [false, "Bài đọc (đánh số đoạn)"],
                  [true, "Bài giảng (bảng, gạch đầu dòng)"]
                ].map(([v, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("label", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(O, { type: "radio", name: chuoi`pl${p.join("")}`, "data-sbool": PA(p.concat("plain")), value: v ? 1 : 0, checked: !!(!!pg.plain === v) }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: t })
                ] }, iK)) })
              ] }),
              list(
                p.concat("text"),
                pg.plain ? "Nội dung bài giảng (mỗi ô một đoạn: “## ” tiêu đề nhỏ, “- ” gạch đầu dòng, “| cột 1 | cột 2 |” bảng, **chữ** in đậm, {-chữ-} chữ đỏ cho chỗ sai, {+chữ+} chữ xanh cho chỗ đúng)" : "Đoạn văn (mỗi ô một đoạn, học viên bấm câu hỏi thì đoạn liên quan sáng lên)",
                { area: true, add: "Thêm đoạn" }
              )
            ] }) : null,
            has("img") ? text(p.concat("img"), "Ảnh (đường dẫn https://…)", { wide: true, drop: true }) : null,
            has("audio") ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
              audioF(p, "Đoạn nghe (lời đọc, hoặc đường dẫn file https://…)"),
              text(p.concat("script"), "Lời thoại để hiện cho học viên (khi đoạn nghe là file)", { wide: true, area: true, rows: 3, opt: true })
            ] }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-addons wide", children: [
              addon(p, "text", "Đoạn văn", [""]),
              addon(p, "audio", "Đoạn nghe", ""),
              addon(p, "img", "Ảnh", "")
            ] })
          ] })
        ) }, out.length)
      );
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("h3", { children: [
            "Câu hỏi con ",
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { className: "st-mute", children: chuoi`· ${Q.length} câu${(pg.text || []).length || pg.audio ? ", cùng dùng đoạn gốc ở trên" : ""}${/_SESSIONS$/.test(p[0]) ? ". Học viên làm từng câu, mỗi màn một câu" : ""}` })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-fields flex flex-wrap gap-y-3 gap-x-3.5", children: [
            Q.map((c, ci) => {
              const cp = p.concat("qs", ci), e = St.pageErr(c);
              return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-sub wide st-child bg-soft2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "[flex-basis:100%] flex justify-between items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("b", { children: chuoi`Câu nhỏ ${ci + 1}` }),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { className: "st-row-add", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Chon, { className: "st-in st-sm", "data-subkind": PA(cp), "aria-label": chuoi`Dạng câu của câu ${ci + 1}`, children: St.SUBK.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Muc, { value: x, selected: !!(x === c.kind), children: St.KN[x] }, iK)) }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "st-ib",
                        "data-sa": "mvsub",
                        "data-sp": PA(p.concat("qs")),
                        "data-i": ci,
                        "data-d": "-1",
                        disabled: !ci,
                        "aria-label": "Đưa lên",
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "up" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "st-ib",
                        "data-sa": "mvsub",
                        "data-sp": PA(p.concat("qs")),
                        "data-i": ci,
                        "data-d": "1",
                        disabled: !(ci < Q.length - 1),
                        "aria-label": "Đưa xuống",
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "down" })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "st-ib", "data-sa": "rm", "data-sp": PA(p.concat("qs")), "data-i": ci, "aria-label": chuoi`Xóa câu ${ci + 1}`, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "x" }) })
                  ] })
                ] }),
                e.length ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { className: "st-errs wide", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "warn" }),
                  " ",
                  e.join(" · ")
                ] }) : null,
                qtFields(cp, c, c.kind, true),
                Array.isArray(pg.text) && pg.text.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
                  paraSel(cp.concat("para"), pg.text, c.p, c.ex),
                  text(cp.concat("ev"), "Câu chứa đáp án (chép đúng trong bài, tô sáng sau khi kiểm tra)", { wide: true, area: true, rows: 2 })
                ] }) : null
              ] }, ci);
            }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: St.SUBK.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "addsub", "data-sp": PA(p.concat("qs")), "data-k": x, children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "plus" }),
              " ",
              St.KN[x]
            ] }, iK)) })
          ] })
        ] }, out.length)
      );
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card("", text(p.concat("ex"), "Giải thích chung cho cả bài (không bắt buộc)", { wide: true, area: true, rows: 2 })) }, out.length)
      );
    }
    if (k === "cards")
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Thẻ từ",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            grid(
              p.concat("items"),
              "Mỗi dòng một thẻ",
              [
                { label: "Từ / cụm từ", w: "1fr" },
                { label: "Nghĩa", w: "1fr" },
                { label: "Câu ví dụ", w: "1.6fr", area: true },
                { label: "Ảnh (https://…, không bắt buộc)", w: "1fr" },
                { label: "Phiên âm (không bắt buộc)", w: ".8fr" }
              ],
              { add: "Thêm thẻ" }
            ),
            has("note") ? text(p.concat("note"), "Lưu ý trên bộ thẻ", { wide: true, area: true, rows: 2 }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "note", "Lưu ý trên bộ thẻ", "") })
          ] })
        ) }, out.length)
      );
    if (k === "match")
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Câu hỏi",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("p"), "Đề bài", { wide: true }),
            grid(p.concat("pairs"), "Các cặp (vế phải sẽ tự xáo khi hiện cho học viên)", [{ label: "Vế trái" }, { label: "Vế phải" }], { add: "Thêm cặp" }),
            ex
          ] })
        ) }, out.length)
      );
    if (k === "dialogue")
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_react13.Fragment, { children: [
          card(
            "Lời thoại",
            grid(
              p.concat("lines"),
              "Các lượt nói",
              [
                { label: "Người nói", w: "140px" },
                { label: "Lời", area: true }
              ],
              { add: "Thêm lượt" }
            )
          ),
          card(
            "Câu hỏi sau lời thoại",
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
              text(p.concat("p"), "Câu hỏi", { wide: true }),
              choice(p.concat("opts"), p.concat("a")),
              ex
            ] })
          )
        ] }, out.length)
      );
    if (k === "theory") {
      const head2 = pg.head || [];
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Bảng lý thuyết",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("title"), "Tiêu đề bảng", { wide: true }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-f wide", children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("label", { children: [
                "Bảng ",
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { children: chuoi`· ${head2.length} cột, ${(pg.rows || []).length} dòng` })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-tbl flex flex-col gap-1.5 overflow-x-auto", style: css(chuoi`--cols:${head2.map(() => "1fr").join(" ")}`), children: [
                /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "grid grid-cols-[18px_var(--cols)_32px] gap-1.5 items-center [min-width:max-content] font-semibold", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", {}),
                  head2.map((h, j) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("span", { className: "flex gap-0.5", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(O, { className: "st-in", "data-sp": PA(p.concat("head", j)), value: h, placeholder: "Tên cột" }),
                    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      "button",
                      {
                        type: "button",
                        className: "st-ib",
                        "data-sa": "delcol",
                        "data-sp": PA(p),
                        "data-i": j,
                        disabled: !(head2.length > 1),
                        "aria-label": chuoi`Xóa cột ${j + 1}`,
                        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "x" })
                      }
                    )
                  ] }, j)),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "st-ib", "data-sa": "addcol", "data-sp": PA(p), title: "Thêm cột", "aria-label": "Thêm cột", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "plus" }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { "data-dnd": PA(p.concat("rows")), children: (pg.rows || []).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "grid grid-cols-[18px_var(--cols)_32px] gap-1.5 items-center [min-width:max-content]", "data-di": i, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "st-grip", draggable: "true", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "grip" }) }),
                  head2.map((h, j) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(O, { className: "st-in", "data-sp": PA(p.concat("rows", i, j)), value: r[j] == null ? "" : r[j] }, j)),
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { type: "button", className: "st-ib", "data-sa": "rm", "data-sp": PA(p.concat("rows")), "data-i": i, "aria-label": "Xóa dòng", children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "x" }) })
                ] }, i)) }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(p.concat("rows")), "data-blank": J(head2.map(() => "")), children: [
                  /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Ic, { k: "plus" }),
                  " Thêm dòng"
                ] })
              ] })
            ] }),
            text(p.concat("note"), "Ghi chú dưới bảng", { wide: true, area: true, rows: 2, opt: true })
          ] })
        ) }, out.length)
      );
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Câu kiểm tra nhanh",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("p"), "Câu hỏi", { wide: true }),
            choice(p.concat("opts"), p.concat("a")),
            ex
          ] })
        ) }, out.length)
      );
    }
    if (k === "speak")
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Luyện nói",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("q"), "Câu hỏi của giám khảo", { wide: true, area: true, rows: 2 }),
            num(p.concat("lim"), "Thời gian nói", { suf: "giây" }),
            has("audio") ? text(p.concat("audio"), "File nghe câu hỏi (https://…)", { wide: true, drop: true }) : null,
            has("img") ? text(p.concat("img"), "Ảnh kèm đề (https://…)", { wide: true, drop: true }) : null,
            has("hints") ? list(p.concat("hints"), "Gợi ý triển khai", { add: "Thêm ý" }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "st-addons wide", children: [
              addon(p, "audio", "File nghe câu hỏi", ""),
              addon(p, "img", "Ảnh", ""),
              addon(p, "hints", "Gợi ý triển khai", [""])
            ] }),
            list(p.concat("checks"), "Tiêu chí tự chấm", { add: "Thêm tiêu chí" }),
            text(p.concat("sample"), "Câu trả lời mẫu", { wide: true, area: true, rows: 4 }),
            has("note") ? text(p.concat("note"), "Lưu ý kèm bài mẫu", { wide: true, area: true, rows: 2 }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "note", "Lưu ý kèm bài mẫu", "") })
          ] })
        ) }, out.length)
      );
    if (k === "write")
      out.push(
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_react13.Fragment, { children: card(
          "Luyện viết",
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            text(p.concat("prompt"), "Đề bài", { wide: true, area: true, rows: 4 }),
            num(p.concat("min"), "Số từ yêu cầu", { suf: "từ" }),
            num(p.concat("lim"), "Thời gian", { suf: "giây", hint: "1200 giây = 20 phút" }),
            list(p.concat("checks"), "Tiêu chí tự chấm", { add: "Thêm tiêu chí" }),
            text(p.concat("sample"), "Bài mẫu", { wide: true, area: true, rows: 6 }),
            has("note") ? text(p.concat("note"), "Lưu ý kèm bài mẫu", { wide: true, area: true, rows: 2 }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "st-addons wide", children: addon(p, "note", "Lưu ý kèm bài mẫu", "") })
          ] })
        ) }, out.length)
      );
    return out;
  }

  // man/quan-tri/soan-bai.tsx
  var import_jsx_runtime22 = __toESM(require_jsx_runtime());
  var rid = () => Math.random().toString(36).slice(2, 9);
  function taiLieu(sp) {
    const one2 = (f, title, cols, add, blank, note) => {
      const p = sp.concat(f), L = St.gv(p), v = JSON.stringify(Object.assign({ id: f[0] + rid() }, blank));
      return card(
        title,
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "st-hint wide", children: note }),
          (Array.isArray(L) ? L : []).map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { className: "st-hw flex-[0_0_100%] [box-sizing:border-box] grid grid-cols-[1fr_1fr] gap-3 p-3.5 rounded-12 bg-soft2 max-640:grid-cols-[1fr] wide", children: [
            String((r || {}).name || "").trim() ? null : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("p", { className: "st-hint wide", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("b", { children: "Chưa có tên, học viên chưa thấy mục này." }) }),
            cols(p.concat(i)),
            /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "rm", "data-sp": PA(p), "data-i": i, children: [
              /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Ic, { k: "trash" }),
              " Xóa"
            ] })
          ] }, i)),
          Array.isArray(L) ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "st-row-add wide", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(p), "data-blank": v, children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Ic, { k: "plus" }),
            " ",
            add
          ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: "st-row-add wide", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "set", "data-sp": PA(p), "data-val": chuoi`[${v}]`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Ic, { k: "plus" }),
            " ",
            add
          ] }) })
        ] })
      );
    };
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
      one2(
        "docs",
        "Tài liệu gửi học viên",
        (p) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
          text(p.concat("name"), "Tên tài liệu"),
          text(p.concat("url"), "Link tài liệu (Google Drive, PDF...)", { ph: "https://", hint: "Đặt quyền xem cho mọi người có link." }),
          text(p.concat("note"), "Ghi chú", { opt: true, wide: true })
        ] }),
        "Thêm tài liệu",
        { name: "", url: "", note: "" },
        "Hiện ở trang cuối bài học. Học viên mở tài liệu là được ghi Đã nhận."
      ),
      one2(
        "tasks",
        "Bài thầy giao",
        (p) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
          text(p.concat("name"), "Tên bài"),
          text(p.concat("url"), "Link đề bài", { opt: true, ph: "https://" }),
          text(p.concat("text"), "Yêu cầu", { area: true, wide: true, rows: 3 })
        ] }),
        "Thêm bài thầy giao",
        { name: "", text: "", url: "" },
        "Học viên viết bài, dán link hoặc chụp ảnh rồi nộp ở trang cuối bài học. Bài nộp nằm ở mục Bài học viên nộp để chấm."
      )
    ] });
  }

  // man/quan-tri/soan-khoa.tsx
  var import_jsx_runtime23 = __toESM(require_jsx_runtime());
  function head(title, sub, pre) {
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "st-head flex items-start justify-between gap-3 [&_h1]:text-22 [&_h1]:inline [&_h1]:m-0 [&_h1]:align-middle", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { children: [
      pre ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        pre,
        " "
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h1", { children: title }),
      sub ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "st-mute", children: sub }) : null
    ] }) });
  }
  function curTable() {
    const bases = Object.keys(W.PATHS || {}).flatMap(
      (ex) => (W.PATHS[ex] || []).map((id) => W.COURSES.find((c) => c && c.id === id)).filter((c) => c && !c.altOf)
    );
    const bang = A.paceTable(W.GOAL, A.goalData()), tamO = (id, s) => bang.find((x) => x.goc === id && x.sp === s && x.tam), soTam = bang.filter((x) => x.tam).length;
    return card(
      "Chương trình theo tốc độ",
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "st-hint wide", children: "Mỗi tốc độ có số bài và nội dung từng bài học riêng. Học viên chọn được một tốc độ khi đã nhập đủ bài học, đã có bài học trong app (lớp có giáo viên thì không cần) và đã bấm Cho học viên chọn." }),
        soTam ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "st-hint wide", children: `Còn ${soTam} ô đang dùng số tạm để tư vấn (nhãn Số tạm). Bạn tạo chương trình, nhập đủ bài và tổng số giờ thì app, web tự tính lại.` }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "st-cur wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "grid grid-cols-[minmax(150px,1.1fr)_repeat(3,minmax(0,1fr))] gap-2 items-stretch text-[12.5px] font-bold text-faint px-0 pt-0 pb-2 max-760:hidden", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: "Chặng" }),
            St.SPS.map((s, iK) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: St.spName(s) }, iK))
          ] }),
          bases.map((b, iK) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "st-curr grid grid-cols-[minmax(150px,1.1fr)_repeat(3,minmax(0,1fr))] gap-2 items-stretch px-0 py-2 [border-top:1px_solid_var(--line)] max-760:grid-cols-[1fr] [&>b]:self-center [&>b]:text-14", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: St.courseName(b) }),
            St.SPS.map((s, iK2) => {
              const c = s === "mid" ? b : W.COURSES.find((x) => x && x.altOf === b.id && St.spOf(x) === s), st = c && St.curState(c), tam = tamO(b.id, s), nhan = tam ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("em", { className: "block mt-0.5 not-italic font-semibold text-[color:var(--ambI,#92400e)]", children: `Số tạm: ${tam.bai} bài, ${tam.gio} giờ` }) : null;
              return c ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("a", { className: chuoi`st-curc flex items-center gap-2 min-h-11 px-3 py-2 [border:0] rounded-10 bg-soft2 text-ink2 [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-13 leading-[1.35] text-left no-underline cursor-pointer hover:bg-redT [&_svg]:flex-none ${st[0]}`, href: St.H.k(c.id), children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { className: "hidden max-760:block max-760:flex-none max-760:w-19.5 max-760:text-[12.5px] max-760:font-bold", children: St.spName(s) }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: "st-curd flex-none w-2 h-2 rounded-[50%] bg-faint" }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
                  st[1],
                  nhan
                ] })
              ] }, iK2) : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-curc flex items-center gap-2 min-h-11 px-3 py-2 [border:0] rounded-10 bg-soft2 text-ink2 [font-family:inherit] [font-weight:inherit] [font-style:inherit] text-13 leading-[1.35] text-left no-underline cursor-pointer hover:bg-redT [&_svg]:flex-none new", "data-sa": "curnew", "data-cid": b.id, "data-sp1": s, children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { className: "hidden max-760:block max-760:flex-none max-760:w-19.5 max-760:text-[12.5px] max-760:font-bold", children: St.spName(s) }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "plus" }),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
                  "Tạo chương trình",
                  nhan
                ] })
              ] }, iK2);
            })
          ] }, iK))
        ] })
      ] }),
      { at: "st-toc-do" }
    );
  }
  function curCard(c, ci) {
    const st = St.curState(c), b = W.COURSES.find((x) => x && x.id === c.altOf), CL = (W.GOAL || {}).classes || [], k = CL.findIndex((x) => x && x.cid === c.id);
    return card(
      "Tốc độ học",
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "st-hint wide", children: chuoi`Khóa này là một tốc độ khác của ${b ? St.courseName(b) : c.altOf}. ${st[1]}.` }),
        sel(["COURSES", ci, "speed"], "Tốc độ", [["", "Tự nhận"]].concat(St.SPS.slice(1).map((s) => [s, St.spName(s)])), { sm: true }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "st-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("label", { children: "Cách học" }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "st-cacts justify-start", children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: chuoi`st-btn sm${k < 0 ? " pri" : ""}`, "aria-pressed": k < 0, "data-sa": "curcls", "data-cid": c.id, "data-on": "", children: "Tự học trên app" }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: chuoi`st-btn sm${k < 0 ? "" : " pri"}`, "aria-pressed": k >= 0, "data-sa": "curcls", "data-cid": c.id, "data-on": "1", children: "Lớp có giáo viên" })
          ] })
        ] }),
        k < 0 ? null : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
          num(["GOAL", "classes", k, "selfMin"], "Tự học thêm mỗi ngày", { suf: "phút" }),
          num(["GOAL", "classes", k, "fee"], "Học phí lớp", { suf: "đồng", step: 1e3 })
        ] }),
        text(["COURSES", ci, "why"], "Hợp với nhu cầu nào", {
          wide: true,
          ph: ((W.GOAL || {}).paceWhy || {})[St.spOf(c)] || "",
          hint: "Để trống thì dùng câu chung của tốc độ. Chỉ điền khi chương trình khóa này khác câu chung."
        }),
        text(["GOAL", "paceNeed", c.id], "Đầu vào cần có", {
          wide: true,
          ph: "Ví dụ: Core từ 35/50, không kỹ năng nào dưới A2",
          hint: "App hỏi học viên đã đủ mức này chưa trước khi nhận tốc độ. Để trống thì không hỏi."
        })
      ] }),
      {
        acts: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "st-cacts", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("button", { type: "button", className: "st-btn sm", "data-sa": "curshow", "data-cid": c.id, children: c.draft ? "Cho học viên chọn" : "Ẩn khỏi học viên" }) })
      }
    );
  }
  function courseMain() {
    const r = St.R, mc = St.MAIN();
    if (!r.cid) {
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        head("Khóa học", "Chọn một khóa ở cây bên trái. Mỗi khóa gồm các bài, mỗi bài có các phần, mỗi phần là một dải câu, mỗi câu theo một dạng câu."),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "st-cards grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3", children: W.COURSES.map((c2, iK) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("a", { className: "st-ccard flex flex-col gap-1.5 p-4 rounded-14 border border-line bg-card no-underline text-ink hover:border-red", href: St.H.k(c2.id), children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "st-pill", children: c2.exam }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: St.courseName(c2) }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { children: chuoi`${(W.SYLLABUS[c2.id] || []).length} bài trong lộ trình · ${St.sessionsOf(c2.id).filter(Boolean).length} bài có nội dung` })
        ] }, iK)) }),
        curTable()
      ] });
    }
    const ci = W.COURSES.findIndex((c2) => c2.id === r.cid), c = W.COURSES[ci];
    if (!c)
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        head("Không tìm thấy khóa", ""),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { className: "st-btn", href: St.H.k(), children: "Về danh sách khóa" })
      ] });
    const rows = St.syl(r.cid), ss = St.sessionsOf(r.cid);
    if (r.si == null) {
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        head(
          St.courseName(c),
          "Bấm một bài để soạn các phần và câu hỏi. Bài học có nội dung được học viên học từng trang; bài học chưa có nội dung hiện “Đang cập nhật”.",
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "st-pill", children: c.exam })
        ),
        card(
          "Thông tin khóa",
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
            text(["COURSES", ci, "targetName"], "Tên mục tiêu", { wide: true }),
            text(["COURSES", ci, "band"], "Thang điểm / mô tả ngắn", { wide: true }),
            c.altOf ? null : num(["COURSES", ci, "sessions"], "Số bài (hiện trên thẻ khóa)", { suf: "bài học" }),
            num(["COURSES", ci, "hours"], "Tổng số giờ thiết kế", {
              suf: "giờ",
              hint: "Số giờ học viên cần để học hết khóa này, chưa gồm đề thi thử. Form tư vấn chia số này cho số ngày để ra số giờ cần mỗi ngày. Để trống thì lấy số bài nhân số giờ mỗi bài."
            }),
            num(["COURSES", ci, "perDay"], "Nhịp chương trình khuyên", {
              suf: "giờ mỗi ngày",
              step: 0.25,
              hint: "Hiện trong form tư vấn. Để trống thì không nói số."
            }),
            text(["COURSES", ci, "short"], "Giới thiệu ngắn", { wide: true, area: true, rows: 2 }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("p", { className: "st-hint wide", children: [
              "Ảnh bìa, kỳ thi và các trường khác của khóa: ",
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { href: chuoi`#/khoa-hoc/${ci}`, children: "Thông tin khóa" }),
              ". Trang giới thiệu (dành cho ai, trọng tâm, mốc kiểm tra): ",
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { href: chuoi`#/gioi-thieu-khoa/~${encodeURIComponent(c.id)}`, children: "Giới thiệu khóa" }),
              "."
            ] })
          ] }),
          {
            acts: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "st-cacts", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "delcourse", "data-cid": r.cid, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "trash" }),
              " Xóa khóa"
            ] }) })
          }
        ),
        c.altOf ? curCard(c, ci) : null,
        card(
          "Các bài trong lộ trình",
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-2", "data-dnd": PA(["SYLLABUS", r.cid]), children: [
            rows.map((row2, i) => {
              const has = !!ss[i], e = has ? St.errAt(St.H.k(r.cid, i)) : 0;
              return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
                "a",
                {
                  className: chuoi`st-ses${has ? " has" : ""}`,
                  href: St.H.k(r.cid, i),
                  "data-di": i,
                  draggable: has && r.cid === mc ? void 0 : "true",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("b", { children: has ? ss[i].no : row2[0] }),
                    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
                      (has ? ss[i].title : row2[1]) || "Bài mới",
                      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { children: has ? chuoi`${ss[i].parts.reduce((t, p) => t + p.pages.length, 0)} hoạt động` : "Chưa có nội dung" })
                    ] }),
                    e ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: "st-e", children: e }) : null
                  ]
                },
                i
              );
            }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-ses st-new", "data-sa": "addses", "data-cid": r.cid, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "plus" }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: "Thêm bài học" })
            ] })
          ] }),
          {
            acts: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "st-cacts", children: [
              r.cid === mc ? null : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "curpaste", "data-cid": r.cid, "data-tour-at": "st-cur-paste", children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "paste" }),
                " Dán từ Excel"
              ] }),
              rows.length ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "clrses", "data-cid": r.cid, children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "trash" }),
                " Xóa toàn bộ bài học"
              ] }) : null
            ] })
          }
        )
      ] });
    }
    const row = rows[r.si], S0 = ss[r.si], sp = S0 ? St.sesAt(r.cid, r.si).sp : null;
    if (!row && !S0)
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        head("Không tìm thấy bài này", ""),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { className: "st-btn", href: St.H.k(r.cid), children: "Về khóa" })
      ] });
    const rp = ["SYLLABUS", r.cid, r.si];
    const outline = row ? card(
      "Trên trang Lộ trình (đến ngày thi)",
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        text(rp.concat(1), "Chủ đề bài học", { wide: true }),
        text(rp.concat(2), "Mục tiêu bài học", { wide: true, area: true, rows: 2 }),
        sel(
          rp.concat(3),
          "Loại bài học",
          [
            ["learn", "Học bài mới"],
            ["review", "Ôn tập"],
            ["test", "Kiểm tra"]
          ],
          { sm: true }
        )
      ] })
    ) : null;
    if (!S0) {
      const main = r.cid === mc, next = !main || r.si === ss.length;
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        head(
          "Bài học " + (row[0] || r.si + 1) + " · " + (row[1] || "Bài mới"),
          next ? "Bài này chưa có nội dung bài học. Thêm phần để bắt đầu soạn." : "Soạn các bài theo thứ tự: soạn xong Bài " + ss.length + " rồi mới tới bài này."
        ),
        next ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("section", { className: "st-card flex items-center justify-between gap-4 [border-style:dashed] flex-wrap [&_h3]:mx-0 [&_h3]:mt-0 [&_h3]:mb-1 [&_h3]:text-16 [&_p]:m-0 [&_p]:max-w-[620px]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h3", { children: "Thêm phần cho bài này" }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "st-mute", children: chuoi`Mỗi bài gồm các phần, mỗi phần là một dải câu theo các dạng câu (trắc nghiệm, điền từ, nối, nghe, nói, viết…). ${St.isVid(c) ? "Khóa này học bằng video tương tác: tạo khung gồm phần Video (dán link YouTube, đặt chỗ dừng, câu hỏi) và phần Bài luyện." : chuoi`Bắt đầu với một phần trống, hoặc tạo sẵn khung 5 phần Vocabulary · Noticing · Grammar · Practice · ${c.exam || "VSTEP"} như khóa B1.`} Thêm, bớt, đổi tên phần tùy ý.` })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "flex gap-2 flex-wrap", children: St.isVid(c) ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn pri", "data-sa": "mkses", "data-m": "5", "data-cid": r.cid, "data-i": r.si, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "plus" }),
              " Tạo khung Video + Bài luyện"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn", "data-sa": "mkses", "data-m": "1", "data-cid": r.cid, "data-i": r.si, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "plus" }),
              " Chỉ phần Video"
            ] })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn pri", "data-sa": "mkses", "data-m": "1", "data-cid": r.cid, "data-i": r.si, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "plus" }),
              " Thêm phần"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn", "data-sa": "mkses", "data-m": "5", "data-cid": r.cid, "data-i": r.si, children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "plus" }),
              " Tạo khung 5 phần"
            ] })
          ] }) })
        ] }) : null,
        outline,
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "delrow", "data-cid": r.cid, "data-i": r.si, children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "trash" }),
          " Xóa bài học khỏi lộ trình"
        ] }) })
      ] });
    }
    const NP = S0.parts.length;
    const partItems = S0.parts.map((P2, pi) => ({
      n: pi + 1,
      sub: P2.name || "Phần",
      title: (P2.title || "") + " · " + St.soCau(P2),
      err: St.errAt(St.H.k(r.cid, r.si, pi)),
      href: St.H.k(r.cid, r.si, pi)
    }));
    if (r.pi == null || r.pi >= NP) {
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        head(
          `Bài ${S0.no} · ${S0.title || "Chưa đặt tên"}`,
          "Bấm một phần để soạn các câu. Kéo để đổi thứ tự phần, nút + để thêm phần.",
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "st-pill", children: St.courseName(c) })
        ),
        card(
          "Các phần của bài học",
          strip(sp.concat("parts"), partItems, null, { go: St.H.k(r.cid, r.si, "{i}"), adds: [["part", "Phần mới"]], one: "phần", label: "Các phần" }),
          {
            acts: NP ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "st-cacts", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "clrparts", "data-p": PA(sp.concat("parts")), "data-go": St.H.k(r.cid, r.si), children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "trash" }),
              " Xóa toàn bộ phần"
            ] }) }) : ""
          }
        ),
        card(
          "Thông tin bài",
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
            text(sp.concat("title"), "Tên bài", { wide: true }),
            text(sp.concat("sub"), "Dòng phụ", { wide: true }),
            num(sp.concat("mins"), "Thời lượng", { suf: "phút" }),
            sel(sp.concat("free"), "Ai được học", [
              ["", "Người đã mua khóa"],
              ["1", "Mọi người (bài học mẫu)"]
            ]),
            text(sp.concat("id"), "Mã bài học", { mono: true, hint: "Dùng để lưu tiến độ học viên, hạn chế đổi." })
          ] })
        ),
        card(
          "Trọng tâm bài học",
          grid(
            sp.concat("focus"),
            "Hiện ở đầu bài học",
            [
              { label: "Ký hiệu", w: "110px" },
              { label: "Nội dung", area: true }
            ],
            { add: "Thêm trọng tâm" }
          )
        ),
        card(
          "Tự đánh giá cuối bài học",
          grid(
            sp.concat("self"),
            "Học viên tự chấm từng tiêu chí",
            [
              { label: "Tiêu chí", area: true },
              { label: "Gợi ý ôn lại", area: true }
            ],
            { add: "Thêm tiêu chí" }
          )
        ),
        A.hwAdmin ? taiLieu(sp) : null,
        outline
      ] });
    }
    const pp = sp.concat("parts", r.pi), P = St.gv(pp), gi = Math.min(r.gi || 0, Math.max(0, P.pages.length - 1));
    const pageItems = P.pages.map((pg, i) => ({
      n: i + 1,
      sub: St.pageSub(pg),
      title: pg.p || pg.instr || "",
      err: St.pageErr(pg).length,
      href: St.H.k(r.cid, r.si, r.pi, i)
    }));
    const partHead = /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("section", { className: "st-card flex flex-col gap-2.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "st-phrow flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "st-pill", children: chuoi`BÀI ${S0.no} · PHẦN ${r.pi + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(O, { className: "st-in w-45 min-h-7.5 px-2.5 py-1 rounded-full bg-bluT border-transparent text-blu font-bold text-13", "data-sp": PA(pp.concat("name")), value: P.name || "", "aria-label": "Tên phần", placeholder: "Tên phần (Vocabulary...)" }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "st-mute", children: chuoi`${St.soCau(P)} ·` }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "st-mins inline-flex items-center gap-1 text-faint text-13", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(O, { type: "number", className: "st-in", "data-sp": PA(pp.concat("mins")), "data-ty": "n", value: P.mins || 0, "aria-label": "Thời lượng phần (phút)" }),
          " phút"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-tog": "st-pmore", children: [
          "Mẹo & việc khác ",
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "chevd" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        O,
        {
          className: "st-in text-20 font-bold border-transparent px-1.5 py-1 min-h-9 bg-transparent hover:border-line",
          "data-sp": PA(pp.concat("title")),
          value: P.title || "",
          "aria-label": "Tiêu đề phần",
          placeholder: "Tiêu đề phần, ví dụ Daily routines"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { id: "st-pmore", className: "pt-1", hidden: true, children: [
        list(pp.concat("tips"), "Mẹo của phần", { area: true, add: "Thêm mẹo" }),
        sel(pp.concat("truoc"), "Nhãn cho người ít thời gian", [
          ["", "Không gắn"],
          ["1", "Học trước"]
        ]),
        sel(pp.concat("doc"), "Đọc đáp án khi học viên bấm chọn", [
          ["", "Tự động theo loại phần"],
          ["co", "Luôn bật ở phần này"],
          ["khong", "Luôn tắt ở phần này"]
        ]),
        P.pages.length ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "mt-3.5 pt-3 [border-top:1px_solid_var(--line)]", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "clrpages", "data-p": PA(pp.concat("pages")), "data-go": St.H.k(r.cid, r.si, r.pi), children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "trash" }),
          " Xóa toàn bộ hoạt động của phần"
        ] }) }) : null
      ] }),
      strip(pp.concat("pages"), pageItems, gi, {
        go: St.H.k(r.cid, r.si, r.pi, "{i}"),
        adds: St.kindAdds(),
        one: St.tenMuc(P).toLowerCase(),
        moveTo: true,
        imp: "page",
        label: St.tenMuc(P) === "Câu" ? "Các câu" : "Các mục"
      })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("nav", { className: "st-ptabs flex gap-1 flex-wrap [border-bottom:1px_solid_var(--line)] pb-0", "aria-label": "Các phần của bài học", children: [
        S0.parts.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("a", { href: St.H.k(r.cid, r.si, i), className: i === r.pi ? "on" : "", "aria-current": i === r.pi ? "page" : void 0, children: [
          chuoi`${i + 1}. ${x.name || "Phần"}`,
          St.errAt(St.H.k(r.cid, r.si, i)) ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("i", { className: "inline-block w-1.75 h-1.75 rounded-[50%] bg-amb ml-1.25 [vertical-align:2px]" }) : null
        ] }, i)),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("a", { href: St.H.k(r.cid, r.si), className: "st-ptab-s", children: "Thông tin bài" })
      ] }),
      partHead,
      P.pages.length ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "st-pageh flex items-center gap-3 flex-wrap [&_h2]:text-17 [&_h2]:m-0", "data-tour-at": "st-form", children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("h2", { children: [
            St.tenMuc(P),
            " ",
            gi + 1,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("small", { className: "st-mute", children: chuoi`· ${St.KN[P.pages[gi] && P.pages[gi].kind] || ""}${St.thayCau(P, gi)}` })
          ] }),
          (() => {
            const e = St.pageErr(P.pages[gi]);
            return e.length ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "st-errs", children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "warn" }),
              " ",
              e.join(" · ")
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "st-oks inline-flex items-center gap-1.5 text-[color:var(--grnI,#16794a)] text-13 font-semibold", children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Ic, { k: "ok" }),
              " Đủ thông tin"
            ] });
          })()
        ] }),
        pageForm(pp.concat("pages", gi))
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("section", { className: "st-card flex items-center justify-between gap-4 [border-style:dashed] flex-wrap [&_h3]:mx-0 [&_h3]:mt-0 [&_h3]:mb-1 [&_h3]:text-16 [&_p]:m-0 [&_p]:max-w-[620px]", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("h3", { children: "Phần này chưa có câu nào" }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("p", { className: "st-mute", children: "Bấm ô + ở dải trên để thêm từ mẫu có sẵn, hoặc nhập nhanh từ file." })
      ] }) })
    ] });
  }

  // man/quan-tri/soan-de.tsx
  var import_jsx_runtime24 = __toESM(require_jsx_runtime());
  function testBody(T, tp, r, go) {
    const body = [];
    if (T.qs) {
      const qi = Math.min(r.qi || 0, Math.max(0, T.qs.length - 1)), qp = tp.concat("qs", qi);
      const isT = (q) => q && q.kind && q.kind !== "mc";
      const items = T.qs.map((q, i) => ({
        n: i + 1,
        sub: isT(q) ? St.KN[q.kind] : "Câu",
        title: q.p,
        err: (isT(q) ? St.pageErr(q) : St.qErr(q)).length + (T.skill === "listening" && St.blankS(q.audio) ? 1 : 0),
        href: go(i)
      }));
      if (T.skill === "reading")
        body.push(
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card(
            "Bài đọc",
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
              text(tp.concat("passage", "title"), "Tiêu đề", { wide: true }),
              list(tp.concat("passage", "text"), "Các đoạn", { area: true, add: "Thêm đoạn" }),
              grid(tp.concat("passage", "vocab"), "Từ vựng trong bài", [{ label: "Từ" }, { label: "Nghĩa" }], { add: "Thêm từ" })
            ] })
          ) }, body.length)
        );
      body.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: "Câu hỏi" }) }),
          strip(tp.concat("qs"), items, T.qs.length ? qi : null, {
            go: go("{i}"),
            adds: [["pq", "Câu hỏi"]],
            one: "câu",
            imp: T.skill === "listening" ? "pql" : "pq",
            label: "Các câu"
          })
        ] }, body.length)
      );
      const Q = T.qs[qi], qk = Q && Q.kind ? Q.kind : "mc";
      const qsel = /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-kind [&_label]:font-semibold [&_label]:text-[12.5px] [&_label]:text-mute [&_select]:font-semibold", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("label", { children: "Dạng câu" }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Chon, { className: "st-in", "data-subkind": PA(qp), children: St.SUBK.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Muc, { value: x, selected: !!(x === qk), children: St.KN[x] }, iK)) }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { className: "st-hint", children: "Đề thi thật chỉ có Trắc nghiệm. Dạng khác hợp với đề luyện ôn kiến thức." })
      ] });
      if (T.qs.length)
        body.push(
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-pageh flex items-center gap-3 flex-wrap [&_h2]:text-17 [&_h2]:m-0", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h2", { children: chuoi`Câu ${qi + 1}` }) }),
            card(
              "",
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                qsel,
                T.skill === "listening" ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                  text(qp.concat("audio"), "Lời đọc (đoạn nghe)", { wide: true, area: true }),
                  ttsBar(qp.concat("audio"))
                ] }) : null,
                isT(Q) ? qtFields(qp, Q, qk, true) : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                  text(qp.concat("p"), "Câu hỏi", { wide: true }),
                  choice(qp.concat("opts"), qp.concat("a")),
                  text(qp.concat("ex"), "Giải thích", { wide: true, area: true, rows: 2 })
                ] }),
                T.skill === "reading" && T.passage ? paraSel(qp.concat("para"), T.passage.text, Q.p, Q.ex) : null
              ] })
            )
          ] }, body.length)
        );
    } else if (T.skill === "writing") {
      return card(
        "Đề viết",
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
          text(tp.concat("prompt"), "Đề bài", { wide: true, area: true, rows: 5 }),
          num(tp.concat("min"), "Số từ yêu cầu", { suf: "từ" }),
          list(tp.concat("checks"), "Tiêu chí tự chấm", { add: "Thêm tiêu chí" }),
          text(tp.concat("sample"), "Bài mẫu", { wide: true, area: true, rows: 8 })
        ] })
      );
    } else if (T.stages) {
      const qi = Math.min(r.qi || 0, Math.max(0, T.stages.length - 1)), sp2 = tp.concat("stages", qi);
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: "Các phần nói" }) }),
          strip(
            tp.concat("stages"),
            T.stages.map((s, i) => ({
              n: i + 1,
              sub: (s.part || "").split("–")[0].trim() || "Phần",
              title: s.q,
              err: St.blankS(s.q) ? 1 : 0,
              href: go(i)
            })),
            T.stages.length ? qi : null,
            { go: go("{i}"), adds: [["stage", "Phần nói"]], one: "phần" }
          )
        ] }),
        T.stages.length ? card(
          "Phần " + (qi + 1),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
            text(sp2.concat("part"), "Tên phần", { wide: true }),
            text(sp2.concat("q"), "Câu hỏi / tình huống", { wide: true, area: true, rows: 3 }),
            num(sp2.concat("prep"), "Chuẩn bị", { suf: "giây" }),
            num(sp2.concat("lim"), "Thời gian nói", { suf: "giây" })
          ] })
        ) : null
      ] });
    }
    return body;
  }
  function mixBody(T, tp, r) {
    const L = T.blocks || (T.blocks = []), bi = Math.min(r.bi || 0, Math.max(0, L.length - 1)), B = L[bi], bp = tp.concat("blocks", bi);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("h3", { children: [
          "Các phần của đề ",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "· mỗi phần một dạng bài, học viên làm phần nào trước cũng được" })
        ] }) }),
        strip(
          tp.concat("blocks"),
          L.map((b, i) => ({
            n: i + 1,
            sub: St.SKN[b.skill] || "Phần",
            title: b.title,
            err: St.errAt(St.H.l("mixed", r.ti, i)),
            href: St.H.l("mixed", r.ti, i)
          })),
          L.length ? bi : null,
          { go: St.H.l("mixed", r.ti, "{i}"), adds: St.mixAdds(), one: "phần", label: "Các phần" }
        )
      ] }),
      B ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-pageh flex items-center gap-3 flex-wrap [&_h2]:text-17 [&_h2]:m-0", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("h2", { children: [
          chuoi`Phần ${bi + 1} `,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { className: "st-mute", children: chuoi`· ${St.SKN[B.skill] || ""}` })
        ] }) }),
        card(
          "",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
            text(bp.concat("title"), "Dạng bài", { wide: true, hint: "Ví dụ: Thông báo ngắn, Hội thoại, Viết đoạn email." }),
            text(bp.concat("note"), "Gợi ý cách làm", { wide: true, hint: "Một câu ngắn, hiện dưới tên phần." })
          ] })
        ),
        testBody(B, bp, r, (i) => St.H.l("mixed", r.ti, bi, i))
      ] }) : null
    ] });
  }
  function practiceMain() {
    const r = St.R;
    const cg = St.curGroup("p"), inG = (t) => St.courseOfT(t) === cg;
    const trich = /vstep|aptis/i.test(String(cg)) && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "mx-0 mt-0 mb-3.5 px-3.5 py-3 rounded-12 bg-soft2 text-14 leading-[1.5] max-w-[80ch]", "data-trich": "", children: [
      "Đề Luyện tập VSTEP, APTIS app tự trích từ ",
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("a", { href: St.H.t(), children: "đề Thi thử" }),
      ", nên con số ở đây chỉ đếm đề soạn thêm. Muốn sửa câu thì sửa ở đề Thi thử. Chọn đề nào làm đề mini, đề nào để dành thì vào",
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("a", { href: "#/quy-tac-hoc", children: "Quy tắc học" }),
      "."
    ] });
    if (!r.sk)
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        head(
          "Luyện tập · " + St.cshort(cg),
          "Đề luyện của khóa này theo từng kỹ năng, và đề Tổng hợp trộn nhiều dạng bài. Chọn khóa khác ở cây bên trái; mỗi đề đổi được khóa ở mục Thuộc khóa."
        ),
        trich,
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-cards grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-3", children: St.skillsOf(cg).map(([k, n], iK) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { className: "st-ccard flex flex-col gap-1.5 p-4 rounded-14 border border-line bg-card no-underline text-ink hover:border-red", href: St.H.l(k), "data-pc": cg, children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "st-pill", children: n }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: chuoi`${W.PRACTICE.filter((t) => t.skill === k && inG(t)).length} đề` }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: chuoi`${W.PRACTICE.filter((t) => t.skill === k).length} đề ở mọi khóa` })
        ] }, iK)) })
      ] });
    const list0 = W.PRACTICE.map((t, i) => [t, i]).filter(([t]) => t.skill === r.sk && inG(t));
    const T = r.ti != null ? W.PRACTICE[r.ti] : null;
    if (!T || T.skill !== r.sk) {
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        head("Luyện tập · " + St.cshort(cg) + " · " + St.SKN[r.sk], "Bấm một đề để soạn. Thêm đề mới bằng nút +, đề mới thuộc khóa đang chọn."),
        trich,
        card(
          "Các đề " + St.SKN[r.sk],
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-2", children: [
            list0.map(([t, i], iK) => {
              const e = St.errAt(St.H.l(r.sk, i));
              return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { className: "st-ses has", href: St.H.l(r.sk, i), children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: t.level || "" }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { children: [
                  t.title || t.id,
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: chuoi`${t.blocks ? chuoi`${t.blocks.length} phần` : t.qs ? chuoi`${t.qs.length} câu` : t.stages ? chuoi`${t.stages.length} phần` : "Bài viết"} · ${t.blocks ? "khoảng " : ""}${t.mins || 0} phút` })
                ] }),
                e ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { className: "st-e", children: e }) : null
              ] }, iK);
            }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-ses st-new", "data-sa": "addtest", "data-sk": r.sk, "data-cid": cg, children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "plus" }),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: chuoi`Thêm đề ${St.SKN[r.sk].toLowerCase()}` })
            ] })
          ] })
        )
      ] });
    }
    const tp = ["PRACTICE", r.ti];
    const meta = card(
      "Thông tin đề",
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        text(tp.concat("title"), "Tên đề", { wide: true }),
        text(tp.concat("level"), "Trình độ", { cls: "sm" }),
        sel(tp.concat("exam"), "Kỳ thi", St.examOpts(T)),
        sel(tp.concat("course"), "Thuộc khóa", St.courseOpts()),
        num(tp.concat("mins"), "Thời gian", { suf: "phút" }),
        sel(tp.concat("free"), "Ai được làm", [
          ["", "Theo khóa"],
          ["1", "Mọi người (làm thử)"]
        ]),
        text(tp.concat("id"), "Mã đề", { mono: true, hint: "Dùng để lưu kết quả học viên, hạn chế đổi." }),
        text(tp.concat("desc"), "Mô tả ngắn", { wide: true, area: true, rows: 2 })
      ] }),
      {
        at: "st-meta",
        acts: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-cacts", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "duptest", "data-i": r.ti, children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "copy" }),
            " Nhân bản đề"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "deltest", "data-i": r.ti, children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "trash" }),
            " Xóa đề"
          ] })
        ] })
      }
    );
    if (T.skill === "mixed")
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        head(T.title || "Đề mới", "Tổng hợp · " + (T.blocks || []).length + " phần", /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "st-pill", children: "Tổng hợp" })),
        meta,
        mixBody(T, tp, r)
      ] });
    const body = testBody(T, tp, r, (i) => St.H.l(r.sk, r.ti, i));
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      head(
        T.title || "Đề mới",
        St.SKN[T.skill] + " · " + (T.qs ? T.qs.length + " câu" : T.stages ? T.stages.length + " phần" : "bài viết"),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "st-pill", children: St.SKN[T.skill] })
      ),
      meta,
      body
    ] });
  }
  function qTuple(p, o, label) {
    const q = St.gv(p);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      o.q != null ? text(p.concat(o.q), label || "Câu hỏi", { wide: true }) : null,
      choice(p.concat(o.opts), p.concat(o.a)),
      text(p.concat(o.ex), "Giải thích", { wide: true, area: true, rows: 2 }),
      q ? "" : ""
    ] });
  }
  function mockMain() {
    const r = St.R;
    if (r.mi == null || !W.MOCKS[r.mi]) {
      const cg = St.curGroup("m");
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        head(
          "Thi thử · " + St.cshort(cg),
          "Mỗi đề gồm các kỹ năng, mỗi kỹ năng có các phần, bài và câu. Chọn khóa khác ở cây bên trái; mỗi đề đổi được khóa ở mục Thuộc khóa."
        ),
        card(
          "Các đề thi thử",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-2", children: [
            W.MOCKS.map((T2, i) => [T2, i]).filter(([T2]) => St.courseOfT(T2) === cg).map(([T2, i], iK) => {
              const e = St.errAt(St.H.t(i));
              return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { className: "st-ses has", href: St.H.t(i), children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: T2.no || i + 1 }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", { children: [
                  T2.title || T2.id,
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: T2.secs ? chuoi`${(T2.level || "A2") + " · " + T2.secs.length} kỹ năng` : chuoi`4 kỹ năng · ${St.mockCount(T2)} câu trắc nghiệm` })
                ] }),
                e ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { className: "st-e", children: e }) : null
              ] }, iK);
            }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-add relative st-add-ses", children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-ses st-new", "data-menu": "", "aria-haspopup": "true", children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "plus" }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: "Thêm đề" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-menu hidden absolute z-20 top-[calc(100%_+_6px)] left-0 w-82.5 max-h-[420px] overflow-auto bg-card border border-line rounded-12 [box-shadow:0_14px_40px_rgba(0,0,0,.16)] p-1.5 [&_button:hover]:bg-soft2 [&_b]:wrap-anywhere [&_small]:wrap-anywhere", role: "menu", children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", role: "menuitem", "data-sa": "addmock", "data-k": "vstep", "data-cid": cg, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: "Đề VSTEP 4 kỹ năng" }),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "Nghe, Đọc, Viết, Nói; bắt đầu với 1 câu mỗi phần" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", role: "menuitem", "data-sa": "addmock", "data-k": "a2", "data-cid": cg, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: "Đề A2" }),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "Đọc, Nghe, Viết; mỗi phần chọn dạng riêng" })
                ] })
              ] })
            ] })
          ] })
        )
      ] });
    }
    const T = W.MOCKS[r.mi], mp = ["MOCKS", r.mi];
    const meta = card(
      "Thông tin đề",
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        text(mp.concat("title"), "Tên đề", { wide: true }),
        num(mp.concat("no"), "Số thứ tự"),
        text(mp.concat("theme"), "Chủ đề"),
        T.secs ? text(mp.concat("level"), "Trình độ", { cls: "sm" }) : null,
        sel(mp.concat("exam"), "Kỳ thi", St.examOpts(T, !T.secs)),
        sel(mp.concat("course"), "Thuộc khóa", St.courseOpts()),
        text(mp.concat("id"), "Mã đề", { mono: true, hint: "Dùng để lưu kết quả học viên, hạn chế đổi." })
      ] }),
      {
        at: "st-meta",
        acts: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-cacts", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "dupmock", "data-i": r.mi, children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "copy" }),
            " Nhân bản đề"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "delmock", "data-i": r.mi, children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "trash" }),
            " Xóa đề"
          ] })
        ] })
      }
    );
    const skillTabs = rong(
      (T.secs ? T.secs.map((Sx, i) => [i, St.SKN[Sx.k] || Sx.k, Sx.parts.length + " phần"]) : St.VSEC.map(([k, n], i) => [
        i,
        n,
        k === "L" ? T.L.p1.length + T.L.p2.reduce((t, g) => t + g.qs.length, 0) + T.L.p3.reduce((t, g) => t + g.qs.length, 0) + " câu" : k === "R" ? T.R.reduce((t, p) => t + p.qs.length, 0) + " câu · " + T.R.length + " bài" : k === "W" ? T.W.length + " bài" : T.S.length + " câu"
      ])).map(([i, n, sub], iK) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { className: chuoi`st-sk relative flex-[1_1_150px] flex flex-col gap-0.5 px-3.5 py-3 rounded-12 border-[1.5px] border-line bg-card no-underline text-ink [font:inherit] cursor-pointer text-left [&.on]:border-red [&.on]:bg-[color-mix(in_srgb,var(--red)_5%,var(--card))] [&_b]:text-15 [&_small]:text-faint${r.sec === i ? " on" : ""}`, href: St.H.t(r.mi, i), children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("b", { children: n }),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: sub }),
        St.errAt(St.H.t(r.mi, i)) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { className: "st-e", children: St.errAt(St.H.t(r.mi, i)) }) : null
      ] }, iK))
    );
    const top = /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      head(
        T.title || "Đề thi thử",
        T.secs ? (A.examOf(T) === "TOEIC" ? "Đề TOEIC" : String(T.exam || "").toUpperCase() === "APTIS" ? "Đề APTIS " + (T.level || "") : "Đề A2") + " · " + T.secs.length + " kỹ năng" : "Đề VSTEP · Nghe, Đọc, Viết, Nói",
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "st-pill", children: chuoi`ĐỀ ${T.no || r.mi + 1}` })
      ),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "flex gap-2 flex-wrap", "data-tour-at": "st-skills", children: [
        skillTabs,
        T.secs && T.secs.length < (String(T.exam || "").toUpperCase() === "APTIS" ? 5 : 3) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-sk relative flex-[1_1_150px] flex flex-col gap-0.5 px-3.5 py-3 rounded-12 border-[1.5px] border-line bg-card no-underline text-ink [font:inherit] cursor-pointer text-left [&.on]:border-red [&.on]:bg-[color-mix(in_srgb,var(--red)_5%,var(--card))] [&_b]:text-15 [&_small]:text-faint st-new", "data-sa": "adda2sec", "data-i": r.mi, children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "plus" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "Thêm kỹ năng" })
        ] }) : null
      ] })
    ] });
    if (r.sec == null)
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        top,
        meta
      ] });
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      top,
      T.secs ? a2Sec(T, mp, r) : vstepSec(T, mp, r)
    ] });
  }
  function vstepSec(T, mp, r) {
    const sec = r.sec, go = (...a) => St.H.t(r.mi, sec, ...a);
    if (sec === 0) {
      const part = Math.min(r.part || 0, 2);
      const tabs = /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("nav", { className: "st-ptabs flex gap-1 flex-wrap [border-bottom:1px_solid_var(--line)] pb-0", children: ["Phần 1 · Thông báo ngắn", "Phần 2 · Hội thoại", "Phần 3 · Bài nói"].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("a", { href: go(i), className: i === part ? "on" : "", children: [
        t,
        St.errAt(go(i)) ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("i", { className: "inline-block w-1.75 h-1.75 rounded-[50%] bg-amb ml-1.25 [vertical-align:2px]" }) : null
      ] }, i)) });
      if (part === 0) {
        const L1 = T.L.p1, qi = Math.min(r.grp || 0, Math.max(0, L1.length - 1)), qp = mp.concat("L", "p1", qi);
        return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
          tabs,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("h3", { children: [
              "Câu trong phần 1 ",
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "· mỗi câu một đoạn nghe" })
            ] }) }),
            strip(
              mp.concat("L", "p1"),
              L1.map((q, i) => ({ n: i + 1, sub: "Câu", title: q[1], err: St.qErr(q, St.TQ1).length + (St.blankS(q[0]) ? 1 : 0), href: go(0, i) })),
              L1.length ? qi : null,
              { go: go(0, "{i}"), adds: [["p1", "Câu"]], one: "câu", imp: "p1" }
            )
          ] }),
          L1.length ? card(
            "Câu " + (qi + 1),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
              text(qp.concat(0), "Lời đọc (đoạn nghe)", { wide: true, area: true }),
              qTuple(qp, St.TQ1)
            ] })
          ) : null
        ] });
      }
      const pk = "p" + (part + 1), G = T.L[pk], gi = Math.min(r.grp || 0, Math.max(0, G.length - 1)), gp = mp.concat("L", pk, gi), g = G[gi];
      const h = [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
          tabs,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("h3", { children: [
              "Các bài nghe ",
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "· mỗi bài một đoạn nghe, nhiều câu" })
            ] }) }),
            strip(
              mp.concat("L", pk),
              G.map((x, i) => ({ n: i + 1, sub: x.qs.length + " câu", title: x.title, err: St.errAt(go(part, i)), href: go(part, i) })),
              G.length ? gi : null,
              { go: go(part, "{i}"), adds: [["lgrp", "Bài nghe"]], one: "bài nghe" }
            )
          ] })
        ] }, 0)
      ];
      if (g) {
        const qi = Math.min(r.q || 0, Math.max(0, g.qs.length - 1)), qp = gp.concat("qs", qi);
        h.push(
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
            card(
              "Bài nghe " + (gi + 1),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                text(gp.concat("title"), "Tên bài", { wide: true }),
                text(gp.concat("audio"), "Lời đọc (đoạn nghe)", { wide: true, area: true, rows: 5 })
              ] })
            ),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: chuoi`Câu hỏi của bài ${gi + 1}` }) }),
              strip(
                gp.concat("qs"),
                g.qs.map((q, i) => ({ n: i + 1, sub: "Câu", title: q[0], err: St.qErr(q, St.TQ).length, href: go(part, gi, i) })),
                g.qs.length ? qi : null,
                { go: go(part, gi, "{i}"), adds: [["tq", "Câu"]], one: "câu", imp: "tq" }
              )
            ] }),
            g.qs.length ? card("Câu " + (qi + 1), qTuple(qp, St.TQ)) : null
          ] }, h.length)
        );
      }
      return h;
    }
    if (sec === 1) {
      const pi = Math.min(r.part || 0, Math.max(0, T.R.length - 1)), P = T.R[pi], pp = mp.concat("R", pi);
      const h = [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: "Các bài đọc" }) }),
          strip(
            mp.concat("R"),
            T.R.map((x, i) => ({ n: i + 1, sub: x.qs.length + " câu", title: x.title, err: St.errAt(go(i)), href: go(i) })),
            T.R.length ? pi : null,
            { go: go("{i}"), adds: [["rpass", "Bài đọc"]], one: "bài đọc" }
          )
        ] }, 0)
      ];
      if (P) {
        const qi = Math.min(r.grp || 0, Math.max(0, P.qs.length - 1)), qp = pp.concat("qs", qi);
        h.push(
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-split [&>div]:flex [&>div]:flex-col [&>div]:gap-3.5", children: [
            card(
              "Bài đọc " + (pi + 1),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                text(pp.concat("title"), "Tiêu đề", { wide: true }),
                list(pp.concat("text"), "Các đoạn", { area: true, add: "Thêm đoạn" })
              ] })
            ),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: "Câu hỏi" }) }),
                strip(
                  pp.concat("qs"),
                  P.qs.map((q, i) => ({ n: i + 1, sub: "Câu", title: q[0], err: St.qErr(q, St.TQ).length, href: go(pi, i) })),
                  P.qs.length ? qi : null,
                  { go: go(pi, "{i}"), adds: [["tq", "Câu"]], one: "câu", imp: "tq" }
                )
              ] }),
              P.qs.length ? card(
                "Câu " + (qi + 1),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                  qTuple(qp, St.TQ),
                  paraSel(qp.concat(4), P.text, P.qs[qi][0], P.qs[qi][3])
                ] })
              ) : null
            ] })
          ] }, h.length)
        );
      }
      return h;
    }
    if (sec === 2) {
      const ti = Math.min(r.part || 0, Math.max(0, T.W.length - 1)), tp = mp.concat("W", ti);
      return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: "Các bài viết" }) }),
          strip(
            mp.concat("W"),
            T.W.map((x, i) => ({ n: i + 1, sub: x.task || "Task", title: x.prompt, err: St.blankS(x.prompt) ? 1 : 0, href: go(i) })),
            T.W.length ? ti : null,
            { go: go("{i}"), adds: [["wtask", "Bài viết"]], one: "bài viết" }
          )
        ] }),
        T.W[ti] ? card(
          "Bài viết " + (ti + 1),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
            text(tp.concat("task"), "Tên bài"),
            num(tp.concat("min"), "Số từ tối thiểu", { suf: "từ" }),
            num(tp.concat("mins"), "Thời gian gợi ý", { suf: "phút" }),
            text(tp.concat("prompt"), "Đề bài", { wide: true, area: true, rows: 6 }),
            list(tp.concat("checks"), "Tiêu chí tự chấm", { add: "Thêm tiêu chí" }),
            text(tp.concat("sample"), "Bài mẫu", { wide: true, area: true, rows: 8 })
          ] })
        ) : null
      ] });
    }
    const si = Math.min(r.part || 0, Math.max(0, T.S.length - 1)), sp = mp.concat("S", si);
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("h3", { children: [
          "Các câu nói ",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "· nhóm theo tên phần" })
        ] }) }),
        strip(
          mp.concat("S"),
          T.S.map((x, i) => ({
            n: i + 1,
            sub: ((x.part || "").match(/Part \d/) || ["Câu"])[0],
            title: x.q,
            err: St.blankS(x.q) ? 1 : 0,
            href: go(i)
          })),
          T.S.length ? si : null,
          { go: go("{i}"), adds: [["scard", "Câu nói"]], one: "câu nói" }
        )
      ] }),
      T.S[si] ? card(
        "Câu " + (si + 1),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
          text(sp.concat("part"), "Phần (câu cùng tên phần sẽ hiện chung)", { wide: true }),
          text(sp.concat("q"), "Câu hỏi / tình huống", { wide: true, area: true, rows: 4 }),
          num(sp.concat("prep"), "Chuẩn bị", { suf: "giây" }),
          num(sp.concat("lim"), "Thời gian nói", { suf: "giây" })
        ] })
      ) : null
    ] });
  }
  function a2Sec(T, mp, r) {
    const Sx = T.secs[r.sec];
    if (!Sx) return null;
    const sp = mp.concat("secs", r.sec), go = (...a) => St.H.t(r.mi, r.sec, ...a);
    const pi = Math.min(r.part || 0, Math.max(0, Sx.parts.length - 1)), P = Sx.parts[pi], pp = sp.concat("parts", pi);
    const ptName = (x) => (St.A2PT.find((t) => t[0] === (x.type === "mcq" && x.items ? "mcqa" : x.type)) || [])[1] || x.type;
    const h = [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
        card(
          "Kỹ năng " + (St.SKN[Sx.k] || Sx.k),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
            sel(
              sp.concat("k"),
              "Kỹ năng",
              String(T.exam || "").toUpperCase() === "APTIS" ? St.SKILLS : St.SKILLS.filter(([k]) => ["reading", "listening", "writing"].includes(k)),
              { sm: true }
            ),
            num(sp.concat("mins"), "Thời gian", { suf: "phút" }),
            Sx.k === "listening" ? num(sp.concat("plays"), "Số lần nghe", { suf: "lần" }) : null
          ] }),
          {
            acts: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "dela2sec", "data-i": r.sec, children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "trash" }),
              " Xóa kỹ năng"
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: "Các phần" }) }),
          strip(
            sp.concat("parts"),
            Sx.parts.map((x, i) => ({
              n: i + 1,
              sub: ptName(x).split(" ")[0] === "Trắc" ? "Trắc nghiệm" : ptName(x).split("(")[0].trim().slice(0, 14),
              title: (x.title || "") + " · " + ptName(x),
              err: St.errAt(go(i)),
              href: go(i)
            })),
            Sx.parts.length ? pi : null,
            { go: go("{i}"), adds: St.A2PT.map((t) => [t[0], t[1]]), one: "phần" }
          )
        ] })
      ] }, 0)
    ];
    if (!P) return h;
    const f = [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
        text(pp.concat("title"), "Tên phần"),
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-f", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("label", { children: "Dạng" }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "min-h-9.5 flex items-center px-2.5 py-0 rounded-9 bg-soft2 font-semibold", children: ptName(P) })
        ] }),
        text(pp.concat("note"), "Hướng dẫn", { wide: true, area: true, rows: 2 })
      ] }, 0)
    ];
    if (P.type === "qt")
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
          P.text !== void 0 ? list(pp.concat("text"), "Bài đọc dùng chung (mỗi ô một đoạn)", { area: true, add: "Thêm đoạn" }) : null,
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-addons wide", children: [
            addon(pp, "text", "Bài đọc dùng chung", [""]),
            addon(pp, "audio", "Đoạn nghe dùng chung", "")
          ] })
        ] }, f.length)
      );
    else if (P.text !== void 0)
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: text(pp.concat("text"), P.type === "cloze" ? "Đoạn văn (đánh số chỗ trống, ví dụ (1) ...)" : "Bài đọc", { wide: true, area: true, rows: 6 }) }, f.length)
      );
    if (P.audio !== void 0) f.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: text(pp.concat("audio"), "Lời đọc (đoạn nghe)", { wide: true, area: true, rows: 5 }) }, f.length));
    if (P.min !== void 0) f.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: num(pp.concat("min"), "Số từ tối thiểu", { suf: "từ" }) }, f.length));
    if (P.prompt !== void 0)
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
          text(pp.concat("prompt"), "Đề bài", { wide: true, area: true, rows: 4 }),
          list(pp.concat("checks"), "Tiêu chí tự chấm", { add: "Thêm tiêu chí" }),
          text(pp.concat("sample"), "Bài mẫu", { wide: true, area: true, rows: 6 })
        ] }, f.length)
      );
    if (P.notices)
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: grid(
          pp.concat("notices"),
          "Các thông báo",
          [
            { label: "Mã", w: "70px" },
            { label: "Nội dung", area: true }
          ],
          { add: "Thêm thông báo" }
        ) }, f.length)
      );
    if (P.docs)
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("label", { children: "Tài liệu đọc" }),
          P.docs.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-sub", children: [
            text(pp.concat("docs", i, "h"), "Tiêu đề", { wide: true }),
            text(pp.concat("docs", i, "body"), "Nội dung", { wide: true, area: true, rows: 4 }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "rm", "data-sp": PA(pp.concat("docs")), "data-i": i, children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "trash" }),
              " Bỏ tài liệu"
            ] })
          ] }, i)),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(pp.concat("docs")), "data-blank": '{"h":"","body":""}', children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "plus" }),
            " Thêm tài liệu"
          ] })
        ] }, f.length)
      );
    if (P.formTitle !== void 0) f.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: text(pp.concat("formTitle"), "Tên form", { wide: true }) }, f.length));
    if (P.given) f.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: grid(pp.concat("given"), "Dòng cho sẵn", [{ label: "Nhãn" }, { label: "Giá trị" }]) }, f.length));
    if (P.form)
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: grid(
          pp.concat("form"),
          "Các ô cần điền",
          [
            { label: "Nhãn" },
            { label: "Đáp án chấp nhận", bar: true, w: "1.4fr" },
            { label: "Giải thích" },
            { label: "Chữ trước", w: "90px" },
            { label: "Chữ sau", w: "90px" }
          ],
          { add: "Thêm ô" }
        ) }, f.length)
      );
    if (P.type === "speak")
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("label", { children: "Các câu hỏi nói" }),
          (P.items || []).map((it, i) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-sub", children: [
            text(pp.concat("items", i, "q"), "Câu " + (i + 1), { wide: true, area: true, rows: 2 }),
            num(pp.concat("items", i, "prep"), "Chuẩn bị", { suf: "giây" }),
            num(pp.concat("items", i, "lim"), "Thời gian nói", { suf: "giây" }),
            text(pp.concat("items", i, "sample"), "Câu mẫu", { wide: true, area: true, rows: 3 })
          ] }, i))
        ] }, f.length)
      );
    if (P.type === "sets")
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
          sel(
            pp.concat("fixed"),
            "Phương án",
            [
              ["", "In trên đề"],
              ["1", "Chỉ đọc trong đoạn nghe (Part 1, Part 2)"]
            ],
            { sm: true }
          ),
          num(pp.concat("gap"), "Chờ mỗi câu (0 = mặc định)", { suf: "giây" })
        ] }, f.length)
      );
    if (P.type === "build")
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: grid(
          pp.concat("items"),
          "Các câu",
          [
            { label: "Gợi ý (từ/ từ/ ...)", area: true },
            { label: "Câu đúng", area: true }
          ],
          { add: "Thêm câu" }
        ) }, f.length)
      );
    h.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card("Phần " + (pi + 1), f) }, h.length));
    if (P.type === "sets") {
      h.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: setsForm(P, pp, pi, r, go) }, h.length));
      return h;
    }
    if (P.type === "qt") {
      const L = P.qs || [], qi = Math.min(r.grp || 0, Math.max(0, L.length - 1)), OK = A.qt.mockKinds(), adds = St.kindAdds().filter((x) => x[0] === "" || OK.includes(x[0])).filter((x, i, a) => x[0] !== "" || a[i + 1] && a[i + 1][0] !== "");
      const note = L[qi] ? St.fitNote(T, L[qi].kind) : "";
      h.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("h3", { children: [
            "Câu hỏi ",
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "· câu nhiều ý chiếm nhiều số thứ tự, mỗi ý một điểm" })
          ] }) }),
          strip(
            pp.concat("qs"),
            L.map((q, i) => ({ n: i + 1, sub: St.pageSub(q), title: q.p || q.q || "", err: St.pageErr(q).length, href: go(pi, i) })),
            L.length ? qi : null,
            { go: go(pi, "{i}"), adds, one: "câu", label: "Các câu" }
          )
        ] }, h.length)
      );
      if (L[qi])
        h.push(
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
            note ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("p", { className: "st-hint st-fit", children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "warn" }),
              " ",
              note
            ] }) : null,
            pageForm(pp.concat("qs", qi))
          ] }, h.length)
        );
      return h;
    }
    const qsArr = P.type === "mcq" && P.items ? P.items : ["mcq", "mcq1", "cloze", "match"].includes(P.type) ? P.qs : null;
    if (qsArr) {
      const key = P.items ? "items" : "qs", qi = Math.min(r.grp || 0, Math.max(0, qsArr.length - 1)), qp = pp.concat(key, qi);
      const tplK = P.type === "cloze" ? "czq" : P.type === "match" ? "mtq" : P.items ? "a2item" : "a2q";
      h.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("h3", { children: "Câu hỏi" }) }),
          strip(
            pp.concat(key),
            qsArr.map((q, i) => ({
              n: i + 1,
              sub: "Câu",
              err: P.type === "cloze" ? St.qErr(q, St.CZ).length : P.type === "match" ? St.blankS(q[0]) ? 1 : 0 : P.items ? St.qErr(q).length : St.qErr(q, St.TQ).length,
              href: go(pi, i)
            })),
            qsArr.length ? qi : null,
            { go: go(pi, "{i}"), adds: [[tplK, "Câu"]], one: "câu", imp: P.type === "mcq" || P.type === "mcq1" ? P.items ? "a2item" : "tq" : "" }
          )
        ] }, h.length)
      );
      if (qsArr.length) {
        if (P.type === "cloze") h.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card("Chỗ trống " + (qi + 1), qTuple(qp, St.CZ)) }, h.length));
        else if (P.type === "match")
          h.push(
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card(
              "Câu " + (qi + 1),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                text(qp.concat(0), "Câu mô tả", { wide: true }),
                sel(
                  qp.concat(1),
                  "Thông báo đúng",
                  (P.notices || []).map((n) => [n[0], n[0] + " · " + String(n[1]).split("\n")[0].slice(0, 40)]),
                  { sm: false }
                ),
                text(qp.concat(2), "Giải thích", { wide: true, area: true, rows: 2 })
              ] })
            ) }, h.length)
          );
        else if (P.items)
          h.push(
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card(
              "Câu " + (qi + 1),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                text(qp.concat("audio"), "Lời đọc", { wide: true, area: true }),
                text(qp.concat("q"), "Câu hỏi", { wide: true }),
                choice(qp.concat("opts"), qp.concat("a")),
                text(qp.concat("ex"), "Giải thích", { wide: true, area: true, rows: 2 })
              ] })
            ) }, h.length)
          );
        else
          h.push(
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card(
              "Câu " + (qi + 1),
              /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
                qTuple(qp, St.TQ),
                P.type === "mcq" && Array.isArray(P.text) ? paraSel(qp.concat(4), P.text, qsArr[qi][0], qsArr[qi][3]) : null
              ] })
            ) }, h.length)
          );
      }
    }
    return h;
  }
  function setsForm(P, pp, pi, r, go) {
    const L = P.sets || [], i = Math.min(r.grp || 0, Math.max(0, L.length - 1)), s = L[i], sp = pp.concat("sets", i), arts = [["", "Không có"]].concat(
      Object.keys(A.art || {}).filter((k) => /^to[A-Z]/.test(k)).map((k) => [k, k.slice(2)])
    );
    let n = 0;
    const no = L.map((x) => {
      const a = n + 1;
      n += (x.qs || []).length;
      return n > a ? a + "–" + n : String(a);
    }), err = (x) => (x.qs || []).reduce(
      (t, q) => t + (P.fixed ? St.blankS(q[3]) ? 1 : 0 : St.qErr(P.docs || x.docs ? ["?"].concat(q.slice(1)) : q, St.TQ).length),
      0
    );
    const h = [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("section", { className: "st-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "st-ch", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("h3", { children: [
          "Các bộ câu ",
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("small", { children: "· số ghi là số câu trong phần" })
        ] }) }),
        strip(
          pp.concat("sets"),
          L.map((x, k) => ({
            n: k + 1,
            sub: "Câu " + no[k],
            title: x.docs && x.docs[0] && x.docs[0].h || String(x.tr || "").slice(0, 60),
            err: err(x),
            href: go(pi, k)
          })),
          L.length ? i : null,
          { go: go(pi, "{i}"), adds: [["a2set", "Bộ câu"]], one: "bộ", label: "Các bộ câu" }
        )
      ] }, 0)
    ];
    if (!s) return h;
    const f = [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
        text(sp.concat("audio"), "File nghe (link mp3; để trống thì máy đọc lời thoại)", { wide: true }),
        text(sp.concat("tr"), "Lời thoại (mỗi lượt bắt đầu bằng Man: hoặc Woman:, hiện sau khi nộp bài)", { wide: true, area: true, rows: 4 }),
        sel(sp.concat("pic"), "Tranh có sẵn", arts, { sm: true }),
        text(sp.concat("img"), "Hoặc link ảnh", { wide: true })
      ] }, 0)
    ];
    if (s.table)
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_react14.Fragment, { children: [
          text(sp.concat("table", "title"), "Tên bảng (Look at the graphic)", { wide: true }),
          grid(
            sp.concat("table", "rows"),
            "Bảng, dòng đầu là tên cột",
            (s.table.rows[0] || ["", ""]).map((x, k) => ({ label: "Cột " + (k + 1) })),
            { add: "Thêm dòng" }
          )
        ] }, f.length)
      );
    if (s.docs)
      f.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("label", { children: "Bài đọc" }),
          s.docs.map((d, k) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-sub", children: [
            text(sp.concat("docs", k, "h"), "Tiêu đề", { wide: true }),
            list(sp.concat("docs", k, "text"), "Các đoạn (Part 6: viết ((1)), ((2)) ở chỗ trống)", { area: true, add: "Thêm đoạn" }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "rm", "data-sp": PA(sp.concat("docs")), "data-i": k, children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "trash" }),
              " Bỏ bài đọc"
            ] })
          ] }, k)),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-sa": "addrow", "data-sp": PA(sp.concat("docs")), "data-blank": '{"h":"","text":[""]}', children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "plus" }),
            " Thêm bài đọc"
          ] })
        ] }, f.length)
      );
    f.push(
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "st-addons wide", children: [
        addon(sp, "table", "Bảng", {
          title: "",
          rows: [
            ["", ""],
            ["", ""]
          ]
        }),
        addon(sp, "docs", "Bài đọc", [{ h: "", text: [""] }])
      ] }, f.length)
    );
    h.push(/* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card("Bộ " + (i + 1), f) }, h.length));
    h.push(
      (s.qs || []).map((q, k) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_react14.Fragment, { children: card("Câu " + (+no[i].split("–")[0] + k), qTuple(sp.concat("qs", k), St.TQ), {
        acts: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn ghost sm danger", "data-sa": "rm", "data-sp": PA(sp.concat("qs")), "data-i": k, children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "trash" }),
          " Xóa câu"
        ] })
      }) }, k))
    );
    {
      h.push(
        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", { type: "button", className: "st-btn", "data-sa": "addrow", "data-sp": PA(sp.concat("qs")), "data-blank": '["",["","","",""],0,""]', children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Ic, { k: "plus" }),
          " Thêm câu vào bộ này"
        ] }) }, h.length)
      );
      return h;
    }
  }

  // man/quan-tri/soan.tsx
  var import_jsx_runtime25 = __toESM(require_jsx_runtime());
  function duongDan() {
    const r = St.R, c = [];
    if (r.area === "khoa-hoc") {
      c.push(["Khóa học", St.H.k()]);
      const co = W.COURSES.find((x) => x.id === r.cid);
      if (co) c.push([St.courseName(co), St.H.k(r.cid)]);
      if (co && r.si != null) {
        const row = St.syl(r.cid)[r.si], S0 = St.sesAt(r.cid, r.si).S0;
        c.push(["Bài " + (S0 ? S0.no : row ? row[0] : r.si + 1), St.H.k(r.cid, r.si)]);
        if (S0 && r.pi != null && S0.parts[r.pi]) {
          c.push(["Phần " + (r.pi + 1), St.H.k(r.cid, r.si, r.pi)]);
          c.push(["Hoạt động " + ((r.gi || 0) + 1), null]);
        }
      }
    } else if (r.area === "luyen-tap") {
      c.push(["Luyện tập", St.H.l()]);
      if (r.sk) c.push([St.SKN[r.sk], St.H.l(r.sk)]);
      const T = r.ti != null ? W.PRACTICE[r.ti] : null;
      if (T) c.push([T.title || T.id, St.H.l(r.sk, r.ti)]);
      if (T && r.bi != null) c.push(["Phần " + (r.bi + 1), St.H.l(r.sk, r.ti, r.bi)]);
      if (T && r.qi != null) c.push(["Câu " + (r.qi + 1), null]);
    } else {
      c.push(["Thi thử", St.H.t()]);
      const T = r.mi != null ? W.MOCKS[r.mi] : null;
      if (T) {
        c.push([T.title || T.id, St.H.t(r.mi)]);
        if (r.sec != null) c.push([T.secs ? St.SKN[(T.secs[r.sec] || {}).k] || "" : (St.VSEC[r.sec] || [])[1], St.H.t(r.mi, r.sec)]);
      }
    }
    return noi(
      c.map(
        (x, i) => x[1] && i < c.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("a", { href: x[1], children: x[0] }, i) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: x[0] }, i)
      ),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "chev" })
    );
  }
  function ketQuaTim() {
    const q = St.fold1(St.findQ).trim();
    if (q.length < 2) return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "st-mute text-12 px-4 pt-1 pb-1.5 m-0", children: "Gõ ít nhất 2 chữ." });
    const hits = [];
    St.findIndex().some((it) => {
      const f = St.fold1(it.t), i = f.indexOf(q);
      if (i >= 0) {
        const raw = it.t.replace(/\s*\n\s*/g, " · "), j = St.fold1(raw).indexOf(q);
        hits.push({ ...it, snip: (j > 30 ? "…" : "") + raw.slice(Math.max(0, j - 30), j + q.length + 50) });
      }
      return hits.length >= 60;
    });
    if (!hits.length) return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "st-mute text-12 px-4 pt-1 pb-1.5 m-0", children: chuoi`Không thấy “${St.findQ}”.` });
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "st-mute text-12 px-4 pt-1 pb-1.5 m-0", children: chuoi`${hits.length >= 60 ? "Hơn 60" : hits.length} kết quả · bấm để mở đúng chỗ` }),
      hits.map((h, iK) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("a", { className: "st-hit", href: h.hash, "data-find": St.findQ, children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: h.label }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: h.snip })
      ] }, iK))
    ] });
  }
  function cay() {
    const r = St.R, mc = St.MAIN(), li = (href, label, o = {}) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
      "a",
      {
        className: chuoi`st-tn${o.on ? " on" : ""}${o.dim ? " dim" : ""}`,
        style: css(chuoi`--lv:${o.lv || 0}`),
        href,
        "aria-current": o.on ? "page" : void 0,
        ...o.fk ? { "data-fold": o.fk, "aria-expanded": !!o.tw } : {},
        "data-pc": o.pc != null ? o.pc : void 0,
        children: [
          o.tw != null ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "st-tw", children: o.tw ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "chevd" }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "chev" }) }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "st-tw" }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: label }),
          o.e ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "st-e", children: o.e }) : o.n != null ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: o.n }) : null
        ]
      }
    );
    const h = [];
    const gnode = (g, kind, n, open, gk, on) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
      "a",
      {
        className: chuoi`st-tn st-grp${on ? " on" : ""}`,
        style: css("--lv:0"),
        href: kind === "p" ? St.H.l() : St.H.t(),
        "data-grp": g,
        "data-gk": gk,
        "data-kind": kind,
        "aria-expanded": open,
        "aria-current": on ? "page" : void 0,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "st-tw", children: open ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "chevd" }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "chev" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: g ? St.cshort(g) : "Dùng chung" }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: n })
        ]
      }
    );
    if (r.area === "khoa-hoc") {
      W.COURSES.forEach((c) => {
        const inr = c.id === r.cid, open = inr && !St.fold.has(St.H.k(c.id)), rows = W.SYLLABUS[c.id] || [], ss = St.sessionsOf(c.id);
        h.push(
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.k(c.id), St.courseName(c), { tw: open, fk: inr ? St.H.k(c.id) : "", on: inr && r.si == null, n: rows.length || "" }) }, h.length)
        );
        if (!open) return;
        rows.forEach((row, i) => {
          const S0 = ss[i], on = r.si === i, ex = on && !St.fold.has(St.H.k(c.id, i));
          h.push(
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.k(c.id, i), "Bài " + (S0 ? S0.no : row[0]) + " · " + ((S0 ? S0.title : row[1]) || ""), {
              lv: 1,
              tw: S0 ? ex : null,
              fk: S0 && on ? St.H.k(c.id, i) : "",
              on: on && (r.pi == null || !S0),
              dim: !S0,
              e: S0 ? St.errAt(St.H.k(c.id, i)) : 0
            }) }, h.length)
          );
          if (S0 && ex)
            S0.parts.forEach((P, pi) => {
              h.push(
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.k(c.id, i, pi), pi + 1 + " " + (P.name || "Phần"), { lv: 2, on: r.pi === pi, n: P.pages.length, e: St.errAt(St.H.k(c.id, i, pi)) }) }, h.length)
              );
            });
        });
        h.push(
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "st-tn st-tadd text-red font-semibold", style: css("--lv:1"), "data-sa": "addses", "data-cid": c.id, children: [
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "st-tw", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "plus" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: "Thêm bài học" })
          ] }, h.length)
        );
      });
    } else if (r.area === "luyen-tap") {
      const cg = St.curGroup("p");
      St.groupsOf(W.PRACTICE).forEach((g) => {
        const all = W.PRACTICE.map((t, i) => [t, i]).filter(([t]) => St.courseOfT(t) === g), gk = "pg:" + g, gopen = g === cg && !St.fold.has(gk);
        h.push(/* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: gnode(g, "p", all.length, gopen, gk, g === cg && r.sk == null) }, h.length));
        if (!gopen) return;
        St.skillsOf(g).forEach(([k, n]) => {
          const inr = r.sk === k, open = inr && !St.fold.has(St.H.l(k)), L = all.filter(([t]) => t.skill === k);
          h.push(
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.l(k), n, { lv: 1, tw: open, fk: inr ? St.H.l(k) : "", on: inr && r.ti == null, n: L.length, pc: g }) }, h.length)
          );
          if (open) {
            L.forEach(([t, i]) => {
              h.push(
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.l(k, i), t.title || t.id, {
                  lv: 2,
                  on: r.ti === i,
                  e: St.errAt(St.H.l(k, i)),
                  n: t.blocks ? t.blocks.length : t.qs ? t.qs.length : ""
                }) }, h.length)
              );
            });
            h.push(
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "st-tn st-tadd text-red font-semibold", style: css("--lv:2"), "data-sa": "addtest", "data-sk": k, "data-cid": g, children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "st-tw", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "plus" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: "Thêm đề" })
              ] }, h.length)
            );
          }
        });
      });
    } else {
      const cg = St.curGroup("m");
      St.groupsOf(W.MOCKS).forEach((g) => {
        const all = W.MOCKS.map((t, i) => [t, i]).filter(([t]) => St.courseOfT(t) === g), gk = "mg:" + g, gopen = g === cg && !St.fold.has(gk);
        h.push(/* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: gnode(g, "m", all.length, gopen, gk, g === cg && r.mi == null) }, h.length));
        if (!gopen) return;
        all.forEach(([T, mi]) => {
          const inr = r.mi === mi, open = inr && !St.fold.has(St.H.t(mi));
          h.push(
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.t(mi), "Đề " + (T.no || mi + 1) + (T.theme ? " · " + T.theme : T.level ? " · " + T.level : ""), {
              lv: 1,
              tw: open,
              fk: inr ? St.H.t(mi) : "",
              on: inr && r.sec == null,
              e: open ? 0 : St.errAt(St.H.t(mi))
            }) }, h.length)
          );
          if (!open) return;
          const secs = T.secs ? T.secs.map((s) => St.SKN[s.k] || s.k) : St.VSEC.map((x) => x[1]);
          secs.forEach((n, si) => {
            const sub = T.secs || si < 2, sex = r.sec === si && !St.fold.has(St.H.t(mi, si));
            h.push(
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.t(mi, si), n, {
                lv: 2,
                tw: sub ? sex : null,
                fk: sub && r.sec === si ? St.H.t(mi, si) : "",
                on: r.sec === si && (T.secs || si > 1),
                e: St.errAt(St.H.t(mi, si))
              }) }, h.length)
            );
            if (!sex) return;
            if (T.secs)
              T.secs[si].parts.forEach((P, pi) => {
                h.push(
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.t(mi, si, pi), P.title || "Phần " + (pi + 1), { lv: 3, on: r.part === pi, e: St.errAt(St.H.t(mi, si, pi)) }) }, h.length)
                );
              });
            else if (si === 0)
              ["Phần 1", "Phần 2", "Phần 3"].forEach((x, pi) => {
                h.push(/* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.t(mi, 0, pi), x, { lv: 3, on: (r.part || 0) === pi, e: St.errAt(St.H.t(mi, 0, pi)) }) }, h.length));
              });
            else if (si === 1)
              T.R.forEach((P, pi) => {
                h.push(
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react15.Fragment, { children: li(St.H.t(mi, 1, pi), "Bài " + (pi + 1) + " · " + (P.title || ""), { lv: 3, on: (r.part || 0) === pi, e: St.errAt(St.H.t(mi, 1, pi)) }) }, h.length)
                );
              });
          });
        });
        h.push(
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
            "button",
            {
              type: "button",
              className: "st-tn st-tadd text-red font-semibold",
              style: css("--lv:1"),
              "data-sa": "addmock",
              "data-k": g === "vstep-a2" ? "a2" : "vstep",
              "data-cid": g,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "st-tw", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "plus" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: "Thêm đề" })
              ]
            },
            h.length
          )
        );
      });
    }
    return h;
  }
  var TrangThai = ({ tour }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    Mieng,
    {
      ten: "luu",
      ve: () => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { id: "st-status", "data-tour-at": tour ? "st-status" : void 0, className: "st-status " + St.status, children: St.stTx() })
    }
  );
  var hoanTac = () => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-ib", "data-sa": "undo", disabled: !St.undo.length, title: "Hoàn tác (Ctrl+Z)", "aria-label": "Hoàn tác", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "undo" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-ib", "data-sa": "redo", disabled: !St.redo.length, title: "Làm lại (Ctrl+Shift+Z)", "aria-label": "Làm lại", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "redo" }) })
  ] });
  function nutLoi() {
    const n = St.errors().length;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: chuoi`st-btn ${n ? "warn" : "okb"}`, "data-sa": "errs", "data-tour-at": "st-errs", id: "st-errb", "aria-haspopup": "dialog", children: n ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "warn" }),
      " ",
      n,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "max-700:hidden", children: " lỗi" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "ok" }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "max-700:hidden", children: " Không có lỗi" })
    ] }) });
  }
  function thanhTren() {
    const tabs = [
      ["khoa-hoc", "Khóa học", St.H.k()],
      ["luyen-tap", "Luyện tập", St.H.l()],
      ["thi-thu", "Thi thử", St.H.t()]
    ];
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
        "a",
        {
          className: "st-brand flex items-center gap-2 no-underline text-ink font-bold whitespace-nowrap pr-2.5 [border-right:1px_solid_var(--line)] max-700:pr-1.5 [&_img]:h-8.5 [&:hover_svg]:text-red max-900:[&_span]:hidden max-700:[&_img]:hidden",
          href: St.R.area === "khoa-hoc" && St.R.cid ? chuoi`#/khoa-hoc/${encodeURIComponent(St.R.cid)}` : St.R.area === "khoa-hoc" ? "#/khoa-hoc" : "#/tong-quan",
          title: St.R.area === "khoa-hoc" ? "Về trang Khóa học" : "Về trang quản trị",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "back" }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("img", { src: "assets/logo.png", alt: "The Tutors" }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: "Soạn nội dung" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("nav", { className: "st-tabs", "data-tour-at": "st-tabs", "aria-label": "Khu soạn", children: tabs.map(([k, t, h], iK) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("a", { href: h, className: St.R.area === k ? "on" : "", "aria-current": St.R.area === k ? "page" : void 0, children: t }, iK)) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("nav", { className: "st-crumb flex-1 min-w-0 flex items-center gap-0.5 text-13 text-faint overflow-hidden whitespace-nowrap max-1100:hidden [&_a:hover]:text-red", "aria-label": "Đường dẫn", children: duongDan() }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(TrangThai, { tour: true }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Mieng, { ten: "loi", ve: hoanTac }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Mieng, { ten: "loi", ve: nutLoi }),
      St.ui.pv === "off" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "st-btn ghost", "data-sa": "pv", "data-v": "phone", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "eye" }),
        " Xem trước"
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("a", { className: "st-btn pri", "data-tour-at": "st-publish", href: "#/xuat-ban", children: "Xuất bản" }),
      A.admTourBtn ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: A.admTourBtn(true) }) : null
    ] });
  }
  function XemTruoc() {
    const [dau] = (0, import_react15.useState)(() => chuoi`${St.PV_URL}?pv=1${St.goNow().hash}`);
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "st-pvh flex items-center gap-1.5 mb-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: "Xem trước như học viên" }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "st-seg2 inline-flex border border-line rounded-9 overflow-hidden bg-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", "data-sa": "pv", "data-v": "phone", className: St.ui.pv === "phone" ? "on" : "", title: "Điện thoại", "aria-label": "Xem trên điện thoại", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "phone" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", "data-sa": "pv", "data-v": "desk", className: St.ui.pv === "desk" ? "on" : "", title: "Máy tính", "aria-label": "Xem trên máy tính", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "desk" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-ib", "data-sa": "pvreload", title: "Tải lại xem trước", "aria-label": "Tải lại xem trước", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "reload" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-ib", "data-sa": "pv", "data-v": "off", title: "Ẩn xem trước", "aria-label": "Ẩn xem trước", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "x" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: chuoi`st-pvbox ${St.ui.pv}`, id: "st-pvbox", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("iframe", { id: "st-pvf", title: "Xem trước như học viên", src: dau }) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "text-[11.5px] text-faint text-center mx-0 mt-1.5 mb-0", children: "Bấm vào ô bên trái thì khung này tô sáng chỗ đó; bấm chữ trong khung thì mở đúng ô để sửa. Làm thử thoải mái, không ảnh hưởng tiến độ thật." })
    ] });
  }
  var Keo = ({ w, label }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      className: chuoi`st-rz st-rz-${w}`,
      "data-rz": w,
      role: "separator",
      "aria-orientation": "vertical",
      tabIndex: 0,
      "aria-label": label,
      title: chuoi`${label} · bấm đúp để về mặc định`,
      children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", {})
    }
  );
  function moTa(it) {
    if (it.t === "card")
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: "Flashcard" }),
        chuoi` ${it.w} – ${it.m}`
      ] });
    if (it.spec)
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: St.tName(it.spec.kind) }),
        " ",
        it.spec.p || it.spec.s || it.spec.title || "(chưa có câu hỏi)",
        it.spec.kind === "passage" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: chuoi`· ${(it.spec.qs || []).length} câu con` })
        ] }) : null
      ] });
    const opts = (it.t === "mc" || it.t === "ms" || it.t === "tf") && it.opts ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "st-iopts flex flex-wrap gap-y-1 gap-x-2.5 mt-1 [&_i]:not-italic [&_i]:text-mute [&_i]:text-[12.5px]", children: it.opts.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: i === it.a || Array.isArray(it.a) && it.a.includes(i) ? "ok" : "", children: chuoi`${"ABCDEFGH"[i]}. ${o}` }, i)) }) : (it.acc || []).length ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "st-iopts flex flex-wrap gap-y-1 gap-x-2.5 mt-1 [&_i]:not-italic [&_i]:text-mute [&_i]:text-[12.5px]", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("i", { className: "ok", children: it.acc.join(" / ") }) }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: St.tName(it.t === "tf" ? "tf" : it.t) }),
      " ",
      it.p || it.s || "(chưa có câu hỏi)",
      it.t === "passage" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("small", { children: chuoi`· ${(it.qs || []).length} câu con` })
      ] }) : null,
      opts
    ] });
  }
  function soan() {
    const ui = St.ui, E = St.EMBED, r = St.R, xem = !E && ui.pv !== "off";
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
      "div",
      {
        className: chuoi`st${St.treeOn() ? "" : " no-tree"}${xem ? "" : " no-pv"}`,
        id: "st",
        style: css(chuoi`${ui.tw ? "--tw:" + ui.tw + "px;" : ""}${ui.pw ? "--pw:" + ui.pw + "px" : ""}`),
        children: [
          E ? null : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("header", { className: "st-top max-700:[&>button]:flex-none max-700:[&>a:not(.st-brand)]:flex-none", id: "st-top", children: thanhTren() }),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex-1 min-h-0 flex", children: [
            E ? null : /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("aside", { className: "st-tree", "data-tour-at": "st-tree", id: "st-tree-w", "aria-label": "Cây nội dung", children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex items-center justify-between pr-2.5 pl-4 pt-2.5 pb-1.5 text-12 uppercase tracking-[.5px] text-faint", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: "Nội dung" }),
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-ib", "data-sa": "tree", title: "Thu gọn cây", "aria-label": "Thu gọn cây", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "side" }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "st-find", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  "input",
                  {
                    id: "st-q",
                    className: "st-in",
                    type: "search",
                    placeholder: "Tìm câu, từ, đề… (phím /)",
                    "aria-label": "Tìm trong nội dung",
                    autoComplete: "off",
                    defaultValue: St.findQ
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("nav", { id: "st-tree", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Mieng, { ten: "cay", ve: () => St.findQ ? ketQuaTim() : cay() }) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-treeopen hidden absolute left-2 top-16 z-3 w-8.5 h-8.5 rounded-10 border border-line bg-card text-mute cursor-pointer place-items-center max-700:top-auto! max-700:bottom-4 max-700:left-3! max-700:[box-shadow:0_4px_14px_rgba(0,0,0,.18)]", "data-sa": "tree", title: "Mở cây nội dung", "aria-label": "Mở cây nội dung", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "side" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Keo, { w: "tree", label: "Kéo để đổi độ rộng cây nội dung" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("main", { className: "st-main", id: "st-main", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_react15.Fragment, { children: [
              E ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "st-embedh flex items-center gap-2 sticky -top-3 z-4 bg-bg px-0 py-2 -mt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("nav", { className: "st-crumb flex-1 min-w-0 flex items-center gap-0.5 text-13 text-faint overflow-hidden whitespace-nowrap max-1100:hidden [&_a:hover]:text-red", children: duongDan() }),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(TrangThai, {}),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  Mieng,
                  {
                    ten: "loi",
                    ve: () => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-ib", "data-sa": "undo", disabled: !St.undo.length, title: "Hoàn tác", "aria-label": "Hoàn tác", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "undo" }) })
                  }
                )
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Mieng, { ten: "ghim", ve: () => A.rpPin ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_html18.Html, { h: A.rpPin() }) : null }),
              r.area === "khoa-hoc" ? courseMain() : r.area === "luyen-tap" ? practiceMain() : mockMain()
            ] }, A.loc.hash) }),
            xem ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_react15.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Keo, { w: "pv", label: "Kéo để đổi độ rộng khung xem trước" }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("aside", { className: "st-pv", "data-tour-at": "st-pv", id: "st-pv", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(XemTruoc, {}) })
            ] }, ui.pv) : null
          ] })
        ]
      }
    );
  }
  var soanHop = (title, than, ok) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("section", { className: "st-modal w-[min(1040px,100%)] max-h-[calc(calc(100vh_*_var(--vf,1))_-_40px)] flex flex-col bg-card text-ink rounded-16 [box-shadow:0_30px_80px_rgba(0,0,0,.3)] [&_header]:[border-bottom:1px_solid_var(--line)] [&_footer]:[border-top:1px_solid_var(--line)] [&_footer]:justify-end", role: "dialog", "aria-modal": "true", "aria-label": title, children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("h2", { children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-ib", "data-m": "0", "aria-label": "Đóng", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "x" }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "px-4.5 py-4 overflow-auto min-h-0", children: than }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("footer", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-btn ghost", "data-m": "0", children: "Hủy" }),
      ok ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("button", { type: "button", className: "st-btn pri", "data-m": "1", children: ok }) : null
    ] })
  ] });
  var MAU = `1. My sister ___ in a bank since 2019.
A. works
B. has worked *
C. is working
D. worked
Giải thích: since + mốc thời gian → hiện tại hoàn thành.

2. I usually ___ (take) the bus to work.
Đáp án: take`;
  var soanNhap = (page7, ds, loi) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "st-imp", children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex gap-2 items-center mb-2 flex-wrap", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: "Dán nội dung hoặc chọn file" }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "st-mute", children: [
          "Word, Excel, CSV, TXT",
          page7 ? ", JSON theo đặc tả" : ""
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "st-addons", children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("label", { className: "st-btn ghost sm cursor-pointer", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "file" }),
          " Chọn file…",
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("input", { type: "file", id: "st-impf", accept: ".docx,.xlsx,.csv,.tsv,.txt" + (page7 ? ",.json" : ""), hidden: true })
        ] }),
        page7 ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("button", { type: "button", className: "st-btn ghost sm", id: "st-impt", children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "dl" }),
          " Tải file mẫu (CSV)"
        ] }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("textarea", { id: "st-impx", className: "st-in st-ta mono", rows: 14, placeholder: MAU }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { className: "st-hint", children: [
        "Văn bản: mỗi câu bắt đầu bằng số (1. 2. …), phương án A. B. C. D., đánh dấu * sau phương án đúng. Dòng “Đáp án:” cho câu gõ, “Giải thích:”, “Lời đọc:” cho câu nghe, “Câu:” cho câu cho sẵn.",
        page7 ? " Bảng (Excel, Google Sheet): dòng đầu là tên cột như file mẫu, cột Dạng câu ghi tên dạng như Trắc nghiệm, Đúng / Sai, Điền từ. Câu thuộc một bài đọc hay bài nghe thì ghi mã của bài đó ở cột Bài mẹ. File JSON từ hệ thống khác cũng nhập được." : " Bảng: dòng đầu là tên cột (Câu hỏi, A, B, C, D, Đáp án, Giải thích, Lời đọc)."
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "flex gap-2 items-center mb-2 flex-wrap", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { id: "st-impn", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Mieng, { ten: "nhap", ve: () => ds().length ? "Tách được " + ds().length + " câu · soát lại rồi bấm Thêm vào" : "Chưa có câu nào" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { id: "st-impl", className: "flex flex-col gap-1.5 max-h-[calc(52vh_*_var(--vf,1))] overflow-auto", children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        Mieng,
        {
          ten: "nhap",
          ve: () => ds().map((it, i) => {
            const w = loi(it);
            return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "st-iit flex gap-2 px-2.5 py-2.25 border border-line rounded-10 text-[13.5px]" + (w ? " w" : ""), children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "w-5 flex-none text-center text-faint text-12 font-semibold", children: i + 1 }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { children: [
                moTa(it),
                w ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("small", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "warn" }),
                  " ",
                  w
                ] }) : null
              ] })
            ] }, i);
          })
        }
      ) })
    ] })
  ] });
  var soanDan = (cot) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "st-hint", children: cot ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      "Mỗi dòng một mục. Các cột cách nhau bằng phím Tab (dán thẳng từ Excel/Google Sheet) hoặc dấu |. Ví dụ: ",
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("code", { children: "get up | thức dậy | I get up at 6." })
    ] }) : "Mỗi dòng một mục." }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("textarea", { id: "st-pastex", className: "st-in st-ta mono", rows: 12 })
  ] });
  var soanChuyen = (ten) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "flex flex-col gap-1 max-h-[calc(50vh_*_var(--vf,1))] overflow-auto", children: ten.map((t, k) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("label", { className: "flex gap-2.5 items-center px-2.5 py-2 rounded-9 border border-line cursor-pointer [&:has(input:checked)]:border-red [&:has(input:checked)]:bg-redT", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("input", { type: "radio", name: "st-mv", value: k, defaultChecked: k === 0 }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: t })
    ] }, k)) }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "st-hint", children: "Câu được thêm vào cuối phần đích." })
  ] });
  var soanLoi = (L) => L.length ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("p", { className: "st-hint", children: "Nháp vẫn được lưu bình thường. Hết lỗi mới xuất bản được cho học viên." }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ul", { className: "st-errl [list-style:none] p-0 mx-0 mt-2 mb-0 flex flex-col gap-1 [&_a:hover]:[outline:1.5px_solid_var(--amb)]", children: L.slice(0, 200).map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("a", { href: e.href, "data-m": "0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("b", { children: e.where }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: e.m }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "chev" })
    ] }) }, i)) })
  ] }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { className: "st-hint", children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Ic, { k: "ok" }),
    " Mọi hoạt động, câu hỏi đều đủ thông tin. Có thể xuất bản."
  ] });
  var LOAI2 = { learn: "học mới", review: "ôn", test: "kiểm tra" };
  var soanBang = (L, canSua, cu, mat) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
    canSua.length ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "px-3.5 py-2.5 rounded-10 bg-redT mb-2 [&_ul]:mx-0 [&_ul]:mt-1 [&_ul]:mb-0 [&_ul]:pl-5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("b", { children: [
        "Bạn sửa ",
        canSua.length,
        " chỗ này rồi dán lại nhé"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ul", { children: canSua.slice(0, 6).map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("li", { children: x }, i)) })
    ] }) : null,
    L.length ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("b", { children: [
        "Nhận được ",
        L.length,
        " bài:",
        " ",
        Object.keys(LOAI2).map((k) => L.filter((x) => x[3] === k).length + " " + LOAI2[k]).join(", ")
      ] }),
      cu ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("p", { children: [
        "Khóa đã có bài học theo số bài học. Nội dung các bài cùng số vẫn giữ",
        mat ? `, ${mat} bài không còn bài học tương ứng sẽ không hiện trong danh sách` : "",
        "."
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("ol", { children: L.map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("li", { value: x[0], children: [
        x[1],
        x[3] !== "learn" ? /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("small", { children: [
            "(",
            LOAI2[x[3]],
            ")"
          ] })
        ] }) : null
      ] }, i)) })
    ] }) : "Chưa có bài nào"
  ] });

  // man/quan-tri/soan-video.tsx
  var import_react16 = __toESM(require_react());
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  var Tv = qua("soanVideo");
  var tv = qua("tv");
  var gv2 = (p) => St.gv(p);
  function goSel(S, i, path, label, blank) {
    const v = gv2(path) || "", id = St.fid();
    const L = [["", blank]].concat(S.map((g, j) => j === i ? null : [g.id, "Tới " + Tv.segName(S, j)]).filter(Boolean), [
      ["@lai", "Xem lại đoạn này rồi trả lời lại"],
      ["@het", "Kết thúc video"]
    ]);
    if (v && !L.some((x) => x[0] === v)) L.push([v, "Đoạn đã bị xóa, chọn lại"]);
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-tvgo [flex-basis:100%] grid grid-cols-[minmax(110px,200px)_minmax(0,1fr)] gap-2.5 items-center max-560:grid-cols-[1fr] max-560:gap-1 [&_label]:text-13 [&_label]:font-semibold [&_label]:wrap-anywhere", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("label", { htmlFor: id, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Chon, { id, className: "st-in", "data-tvgo": PA(path), children: L.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Muc, { value: k, selected: !!(k === v), children: t }, iK)) })
    ] });
  }
  function timeF(path, label, i, w, hint) {
    const id = St.fid(), v = gv2(path);
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-f sm st-tvt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("label", { htmlFor: id, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        O,
        {
          id,
          className: "st-in mono",
          inputMode: "decimal",
          "data-tvt": PA(path),
          value: w === "to" && !(+v > 0) ? "" : Tv.clock(v),
          placeholder: w === "to" ? "hết video" : "0:00"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-tva": "stamp", "data-sp": PA(path), children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "pin" }),
        " Lấy mốc ",
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { "data-tvnow": "" })
      ] }),
      hint ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { className: "st-hint", children: hint }) : null
    ] });
  }
  function linkTx(u, own) {
    const s = String(u || "").trim();
    if (!s)
      return own ? null : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "st-mute", children: "Dán link video YouTube của bài. Video để “Không công khai” vẫn dùng được, miễn là cho phép nhúng. Muốn ít quảng cáo: đăng trên kênh của trung tâm, không bật kiếm tiền, không dùng nhạc hay hình có bản quyền. YouTube vẫn có quyền tự chèn, muốn chắc chắn không có thì dùng link file mp4." });
    const y = tv.ytId(s);
    return y ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "st-tvok inline-flex items-center gap-1 font-semibold text-grn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "ok" }),
      chuoi` Đã nhận video YouTube, mã ${y}`
    ] }) : tv.isFile(s) ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "st-tvok inline-flex items-center gap-1 font-semibold text-grn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "ok" }),
      " File video trong app"
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "st-tvbad inline-flex items-center gap-1 font-semibold text-[color:var(--bad,#c33)]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "warn" }),
      " Chưa nhận ra link YouTube. Mở video, bấm Chia sẻ, sao chép link rồi dán lại."
    ] });
  }
  function linkF(path, label, o) {
    const id = St.fid();
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-f wide", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("label", { htmlFor: id, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
        O,
        {
          id,
          className: "st-in",
          "data-sp": PA(path),
          "data-tvlink": o && o.own ? 1 : 0,
          value: gv2(path) || "",
          placeholder: "https://www.youtube.com/watch?v=…",
          spellCheck: false
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { className: "st-hint", "data-tvlinkm": "", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Mieng, { ten: "link", ve: () => linkTx(gv2(path), o && o.own) }) }),
      o && o.own ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-drop absolute -top-1 right-0 w-6 h-6 grid place-items-center [border:0] [background:none] text-faint cursor-pointer rounded-6 hover:text-[color:var(--bad,#d43)] hover:bg-soft2", "data-sa": "unset", "data-sp": PA(path), title: "Dùng lại video chung", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "x" }) }) : null
    ] });
  }
  function segHTML(p, q, S, i) {
    const g = S[i], gp = p.concat("segs", i), on = Tv.open === g.id, k = g.ask, byOpt = Tv.nOpt(k) > 0, hasBy = byOpt && Array.isArray(g.goBy);
    const bad = tv.err(q).filter((m) => m.startsWith(g.name ? "“" + g.name + "”" : "đoạn " + (i + 1) + ":") || m.startsWith("đoạn " + (i + 1) + ",")).length;
    const headH = /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "flex items-center gap-1.5 px-2 py-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "st-grip", draggable: "true", title: "Kéo để đổi thứ tự", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "grip" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-tvtog flex-1 min-w-0 flex items-center gap-2 min-h-11 [border:0] [background:none] text-ink [font:inherit] text-left cursor-pointer rounded-8", "data-tva": "open", "data-id": g.id, "aria-expanded": on, children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { className: "w-5 flex-none text-center text-faint text-12 font-semibold", children: i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "st-tvn flex-1 min-w-0 flex flex-col gap-0.25 [&_small]:text-12 [&_small]:text-mute [&_small]:leading-[1.4]", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: g.name || "Chưa đặt tên" }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Mieng, { ten: "doan", ve: () => chuoi`${Tv.rangeOf(g)} · ${Tv.flow(q, S, i)}` }) })
        ] }),
        bad ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "st-tvbad inline-flex items-center gap-1 font-semibold text-[color:var(--bad,#c33)]", title: "Đoạn này còn lỗi", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "warn" }) }) : null,
        on ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "chevd" }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "chev" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-ib", "data-tva": "rm", "data-sp": PA(p), "data-i": i, "aria-label": chuoi`Xóa đoạn ${i + 1}`, title: "Xóa đoạn", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "trash" }) })
    ] });
    if (!on)
      return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-tvs border-[1.5px] border-line rounded-12 bg-card scroll-mt-3 [&.on]:bg-soft", "data-di": i, "data-tvid": g.id, children: headH });
    const nx = i + 1 < S.length ? "Tới đoạn kế tiếp: " + Tv.segName(S, i + 1) : "Kết thúc video", dflt = g.next ? g.next === "@het" ? "Kết thúc video" : g.next === "@lai" ? "Xem lại đoạn này" : "Theo dòng “Còn lại”" : nx;
    const letters = k && k.kind === "tf" ? ["True (Đúng)", "False (Sai)"] : k && k.kind === "tn" ? Tv.tnL(k) : k && k.kind === "mc" ? (k.opts || []).map((o, j) => "ABCDEFGH"[j] + ". " + (o || "…")) : [];
    const okI = k && (k.kind === "tf" ? k.a ? 0 : 1 : k.a);
    const ways = !k ? goSel(S, i, gp.concat("next"), "Xem xong đoạn này", nx) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
      goSel(S, i, gp.concat("goOk"), "Trả lời đúng", dflt),
      goSel(S, i, gp.concat("goNo"), "Trả lời sai", dflt),
      g.next ? goSel(S, i, gp.concat("next"), "Còn lại", nx) : null,
      hasBy ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "st-hint", children: "Riêng từng phương án (để trống thì theo dòng Trả lời đúng, Trả lời sai ở trên):" }),
        letters.map((o, j) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_react16.Fragment, { children: goSel(
          S,
          i,
          gp.concat("goBy", j),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
            o,
            j === okI ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { children: "· đáp án" })
            ] }) : null
          ] }),
          "Theo Trả lời " + (j === okI ? "đúng" : "sai")
        ) }, j)),
        Array.isArray(g.whyBy) ? null : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-addons", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-tva": "why", "data-sp": PA(gp), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
          " Viết lời giải thích riêng từng phương án"
        ] }) })
      ] }) : byOpt ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-addons", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-tva": "by", "data-sp": PA(gp), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
          " Rẽ riêng theo từng phương án"
        ] }),
        Array.isArray(g.whyBy) ? null : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-tva": "why", "data-sp": PA(gp), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
          " Viết lời giải thích riêng từng phương án"
        ] })
      ] }) : null,
      byOpt && Array.isArray(g.whyBy) ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "st-hint", children: "Lời giải thích hiện ngay sau khi chọn (để trống thì dùng ô Giải thích của câu hỏi; phương án đã có đoạn video riêng thì để video nói):" }),
        letters.map((o, j) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_react16.Fragment, { children: text(gp.concat("whyBy", j), o + (j === okI ? " · đáp án" : ""), { wide: true, opt: true }) }, j))
      ] }) : null,
      tv.outs(g).some((a) => !tv.hasOwn(q, i, a)) ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-addons", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-tva": "exps", "data-sp": PA(gp), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
          " Tạo đoạn video giải thích cho từng câu trả lời"
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "st-hint", children: "Dùng khi thầy quay riêng phần giảng cho từng đáp án (có thể để cuối video). App tạo sẵn các đoạn và nối đường đi, bạn chỉ cần đặt giờ." })
      ] }) : null
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-tvs border-[1.5px] border-line rounded-12 bg-card scroll-mt-3 [&.on]:bg-soft on", "data-di": i, "data-tvid": g.id, children: [
      headH,
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-fields flex flex-wrap gap-y-3 gap-x-3.5 px-3 pt-1 pb-3.5", children: [
        text(gp.concat("name"), "Tên đoạn (học viên thấy dưới video)", { wide: true, ph: "Ví dụ: Tính từ đứng trước danh từ" }),
        timeF(gp.concat("from"), "Bắt đầu", i, "from"),
        timeF(gp.concat("to"), "Dừng ở", i, "to"),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-f sm justify-start pt-5.5", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-tva": "play", "data-sp": PA(gp), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "eye" }),
          " Xem đoạn này"
        ] }) }),
        text(gp.concat("note"), "Ghi chú ngắn của đoạn", {
          wide: true,
          area: true,
          rows: 2,
          opt: true,
          hint: "Hiện dưới video (trên máy tính tối đa 2 dòng). Học viên không mở được YouTube vẫn đọc được phần này rồi trả lời câu hỏi."
        }),
        g.src !== void 0 ? linkF(gp.concat("src"), "Video riêng của đoạn này", { own: true }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-addons wide", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "set", "data-sp": PA(gp.concat("src")), "data-val": '""', children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
          " Dùng video khác cho đoạn này"
        ] }) }),
        k ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-sub wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "[flex-basis:100%] flex justify-between items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: "Câu hỏi khi video dừng" }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", { className: "st-row-add", children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Chon, { className: "st-in st-sm", "data-subkind": PA(gp.concat("ask")), "aria-label": "Dạng câu hỏi", children: A.qt.ASK.map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Muc, { value: x, selected: !!(x === k.kind), children: St.KN[x] || x }, iK)) }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-btn ghost sm", "data-tva": "noask", "data-sp": PA(gp), children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "x" }),
                " Bỏ câu hỏi"
              ] })
            ] })
          ] }),
          qtFields(gp.concat("ask"), k, k.kind, true)
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-addons wide", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-sa": "set", "data-sp": PA(gp.concat("ask")), "data-val": J(St.SUBTPL("mc")), children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
          " Dừng video và hỏi ở cuối đoạn"
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-sub wide st-tvways", children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "[flex-basis:100%] flex justify-between items-center", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: "Video chạy tiếp tới đâu" }) }),
          ways,
          k && i + 1 < S.length && new Set(tv.outs(g).map((a) => tv.target(q, i, a))).size === 1 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { className: "st-hint", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "warn" }),
            " Đúng và sai đang đi cùng một đường. Muốn người trả lời sai được giảng lại thì chọn đoạn khác ở dòng Trả lời sai."
          ] }) : null
        ] })
      ] })
    ] });
  }
  function soanVideo(p, q) {
    const S = q.segs;
    const askN = S.filter((g) => g.ask).length;
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
      card(
        "Video",
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
          text(p.concat("p"), "Tên bài", { wide: true, ph: "Ví dụ: Từ loại theo vị trí trong câu Part 5" }),
          linkF(p.concat("src"), "Link YouTube"),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-f wide", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("label", { children: "Cho phép bấm nhanh" }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-seg", children: [
              [false, "Không, xem lần lượt"],
              [true, "Có, tua được"]
            ].map(([v, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("label", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(O, { type: "radio", name: chuoi`tvfast${p.join("")}`, "data-sbool": PA(p.concat("fast")), value: v ? 1 : 0, checked: !!(!!q.fast === v) }),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: t })
            ] }, iK)) }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { className: "st-hint", children: "Bật cho bài demo: người xem có ô tích Cho phép bấm nhanh trên video, kéo thanh để tua và bấm số để tới thẳng câu hỏi. Bài học thật nên để Không, để học viên nghe giảng rồi mới trả lời." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-addons wide", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-btn pri", "data-tva": "panel", "data-sp": PA(p), children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "eye" }),
            " Mở video, đặt điểm chạm"
          ] }) })
        ] })
      ),
      card(
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
          "Các điểm chạm ",
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("small", { children: chuoi`· ${askN} câu hỏi, ${S.length} đoạn` })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { className: "st-hint wide", children: [
            "Cả bài là một video dài. Mở video, tới chỗ muốn hỏi thì bấm ",
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: "Thêm điểm chạm ở đây" }),
            ": video sẽ dừng đúng chỗ đó, hỏi, rồi chạy tiếp. Mỗi điểm chạm là một dòng dưới đây; trả lời sai thì mặc định vẫn chạy tiếp, muốn xem lại hay sang chỗ khác thì đổi ở từng dòng."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-tvl [flex-basis:100%] flex flex-col gap-2", "data-dnd": PA(p.concat("segs")), children: rong(S.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_react16.Fragment, { children: segHTML(p, q, S, i) }, i))) || /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "text-faint text-13 mx-0 my-1", children: "Chưa có đoạn nào." }) }),
          /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { className: "st-addons wide", children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-tva": "add", "data-sp": PA(p), children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
              " Thêm đoạn"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-chip", "data-tva": "paste", "data-sp": PA(p), children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "paste" }),
              " Dán danh sách đoạn"
            ] })
          ] })
        ] })
      ),
      card("Sau khi xem xong", exF(p))
    ] });
  }
  var soanLayMoc = () => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("header", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("b", { children: "Lấy mốc" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { className: "st-tvc flex-1 text-15 font-bold mono", "aria-live": "off" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-ib", "data-tvp": "min", "aria-label": "Thu gọn hoặc mở rộng khung video", title: "Thu gọn, mở rộng", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "chevd" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-ib", "data-tvp": "close", "aria-label": "Đóng khung video", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "x" }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "st-tvv aspect-[16/9] rounded-10 overflow-hidden bg-[#111]" }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "st-tvm text-13 text-[color:var(--bad,#c33)] mx-0 mt-2 mb-0", hidden: true }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("footer", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-btn ghost sm", "data-tvp": "-5", children: "−5 giây" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-btn ghost sm", "data-tvp": "-1", children: "−1" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-btn pri sm", "data-tvp": "toggle", children: "Phát, dừng" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-btn ghost sm", "data-tvp": "1", children: "+1" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("button", { type: "button", className: "st-btn ghost sm", "data-tvp": "5", children: "+5 giây" }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", { type: "button", className: "st-btn pri sm st-tvcut", "data-tvp": "cut", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Ic, { k: "plus" }),
        " Thêm điểm chạm ở đây"
      ] })
    ] })
  ] });
  var soanDanDoan = () => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", { className: "st-hint", children: "Mỗi dòng một đoạn: giờ bắt đầu, giờ dừng, tên đoạn, ghi chú. Các cột cách nhau bằng dấu | hoặc Tab (dán thẳng từ Excel, Google Sheet). Đặt câu hỏi và chỗ rẽ sau khi dán." }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      "textarea",
      {
        id: "st-tvx",
        className: "st-in st-ta mono",
        rows: 10,
        placeholder: "0:00 | 1:24 | Mỗi từ loại có một chỗ đứng | Danh từ đứng đầu câu và sau động từ"
      }
    )
  ] });

  // man/quan-tri/ma-gioi-thieu.tsx
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  var Ma = qua("maQt");
  var Hv3 = qua("hvQt");
  var TT = { co: ["er-t-grn", "Đang có gói"], het: ["er-t-gray", "Đã hết hạn"], chua: ["er-t-gray", "Chưa có gói"], cu: ["er-t-gray", "Chưa rõ hạn"] };
  function AiDung({ r }) {
    if (!r.ai.length) return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "qtr-mute mt-3", children: "Chưa ai nhập mã này." });
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("table", { className: "qtr-tbl xep mt-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "Người dùng" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "Nhập mã lúc" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "Đang có" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", { children: "Tình trạng" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("th", {})
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("tbody", { children: r.ai.map((u) => {
        const t = u.khoa ? ["er-t-red", "Tạm khóa"] : u.cho ? ["er-t-amb", "Chờ app nhận"] : TT[u.tt];
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("td", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: u.ten || "Chưa có tên" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "qtr-mute", children: u.sdt })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "qtr-nowrap", children: Hv3.when(u.at) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: u.what ? u.what.split("; ").map((x) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { children: x }, x)) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "qtr-mute", children: "Chưa có" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "tag " + t[0], children: t[1] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-hv": "mo", "data-p": u.sdt, "aria-label": chuoi`Xem ${u.ten || u.sdt}`, children: "Xem, thu hồi" }) })
        ] }, u.sdt);
      }) })
    ] });
  }
  function MaGioiThieu() {
    if (!A.maQt) return null;
    Ma.mo();
    const X = Ma.X, xem = A.nvQt.han();
    if (!Hv3.key() || X.err === "key") return theLai("mã giới thiệu", X.err === "key");
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("section", { className: "qtr-card", "data-tour-at": "ma-gt", children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h2", { children: "Mã giới thiệu lúc tạo tài khoản" }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "qtr-mute mt-1", children: "Một mã cho nhiều người. Ai tạo tài khoản và nhập mã thì app tự mở gói. Người đã có tài khoản mở link rồi đăng nhập cũng được. Mỗi số điện thoại một lần." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-magt": "tai", children: "Tải lại" }),
          X.ds && !xem ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "qtr-btn pri", "data-magt": "them", children: "Thêm mã" }) : null
        ] })
      ] }),
      X.err ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "mt-3", children: Ma.errText(X.err) }) : !X.ds ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "mt-3", children: qtrBusy("Đang tải…") }) : X.ds.map((r) => {
        const t = Ma.tt(r), mo = X.mo === r.ma;
        return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mt-4 rounded-14 bg-bg p-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { className: "text-18", children: r.hien }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "tag " + t[0], children: t[1] }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "qtr-mute", children: r.ten })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "mt-1.5", children: chuoi`Mở ${Ma.goi(r)}. Đã dùng ${r.dung} trên ${r.max} lượt${r.het ? `, nhập được tới hết ${Ma.dmy(r.het)}` : ""}.` }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "mt-3 flex flex-wrap gap-2", children: [
            xem ? null : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-magt": "ai", "data-m": r.ma, "aria-expanded": mo, children: mo ? "Ẩn danh sách" : `Ai đã dùng (${r.dung})` }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-magt": "link", "data-m": r.ma, children: "Chép link" }),
            xem ? null : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-magt": "sua", "data-m": r.ma, children: "Sửa" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-magt": "tat", "data-m": r.ma, children: r.on ? "Tắt mã" : "Bật mã" })
            ] })
          ] }),
          mo ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(AiDung, { r }) : null
        ] }, r.ma);
      })
    ] });
  }
  var maGioiThieu = () => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(MaGioiThieu, {});

  // man/quan-tri/tai-tro.tsx
  var import_react17 = __toESM(require_react());
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  function Khung({ h }) {
    const o = (0, import_react17.useRef)(null), cu = (0, import_react17.useRef)("");
    (0, import_react17.useLayoutEffect)(() => {
      const el = o.current;
      if (cu.current === h) return;
      cu.current = h;
      const a = document.activeElement, id = a && el.contains(a) ? a.id : "", s = id ? a.selectionStart : null;
      el.innerHTML = h;
      const b = id ? document.getElementById(id) : null;
      if (!b) return;
      b.focus({ preventScroll: true });
      if (s != null && /^(text|tel|search|url)$/.test(b.type)) b.setSelectionRange(s, s);
    });
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { id: "tt-qt", ref: o });
  }
  var taiTro = (h) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Khung, { h });

  // man/quan-tri/tro-ly.tsx
  var import_react18 = __toESM(require_react());
  var import_jsx_runtime29 = __toESM(require_jsx_runtime());
  var Tro = qua("troQt");
  function tryOut() {
    if (!Tro.X.test.trim()) return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-help", children: "Gõ như học viên hay gõ, không dấu, viết tắt cũng được. Kết quả tính theo bản bạn đang soạn." });
    return Tro.live(() => {
      const r = A.assistReply(Tro.X.test), k = r.id ? "tl" : r.pick ? "chon" : r.kind === "chao" ? "tl" : r.kind, T = {};
      A.assistKB().forEach((e) => {
        T[e.id] = e;
      });
      const [c, t] = Tro.KIND[k] || Tro.KIND.khong, F = r.id && Tro.W().faq.find((f) => f.id === r.id);
      return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "bg-soft2 rounded-12 px-4 py-3.5 mt-3 flex flex-col gap-2 items-start [&_p]:whitespace-pre-line [&_ul]:m-0 [&_ul]:pl-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: chuoi`tag ${c}`, children: t }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { children: r.id && T[r.id] && T[r.id].my ? "Bé tự lấy số của học viên đang hỏi (hạn gói, bài đang học, lượt Mentor)." : r.text || "" }),
        r.pick ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ul", { children: r.pick.map((id, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("li", { children: (T[id] || {}).t || id }, iK)) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "qtr-ra", children: F ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "edit", "data-id": F.id, children: "Sửa câu này" }) : r.id ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "edit", "data-id": r.id, children: "Thêm cách hỏi cho câu này" }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "newq", children: "Thêm câu trả lời cho câu này" }) })
      ] });
    });
  }
  function list2() {
    const V = Tro.vals(), fill = (s) => String(s || "").replace(/\{(\w+)\}/g, (m, k) => V[k] != null && V[k] !== "" ? V[k] : m), AU = Tro.live(() => A.assistKB().filter((e) => !e.faq)), n = Tro.C.norm(Tro.X.q), hit = (t, k) => !n || Tro.C.norm(t + " " + k).includes(n);
    const F = Tro.W().faq.filter((f) => (Tro.X.f === "all" || Tro.X.f === (f.g || "Khác")) && hit(f.q, f.k + " " + f.a)), R = Tro.X.f === "all" || Tro.X.f === Tro.AUTO ? AU.filter((e) => hit(e.t, e.k)) : [];
    const row = (id, t, a, k, onv, auto) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("td", { "data-l": "Câu hỏi", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { children: t }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "qtr-mute", children: Tro.cut(a, 120) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("td", { "data-l": "Cách hỏi", className: "qtr-nowrap", children: chuoi`${Tro.lines(k).length + 1} cách` }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("td", { "data-l": "Đang dùng", children: auto ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "tag", children: "Tự động" }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: "qtr-sw", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(O, { type: "checkbox", "data-ason": id, checked: !!onv }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "vh", children: "Dùng câu này" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("td", { className: "act", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "edit", "data-id": id, children: auto ? "Thêm cách hỏi" : "Sửa" }) })
    ] });
    const chip = (v, t, c) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("button", { type: "button", className: "qtr-chip", "data-asa": "f", "data-v": v, "aria-pressed": Tro.X.f === v, children: [
      t,
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: c })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "qtr-card flush", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-ch as-lh flex flex-wrap gap-y-2.5 gap-x-4 items-center justify-between pb-3!", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-chips", role: "group", "aria-label": "Lọc theo chủ đề", children: [
            chip("all", "Tất cả", Tro.W().faq.length + AU.length),
            Tro.groups().map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_react18.Fragment, { children: chip(g, g, Tro.W().faq.filter((f) => (f.g || "Khác") === g).length) }, iK)),
            chip(Tro.AUTO, Tro.AUTO, AU.length)
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("label", { className: "vh", htmlFor: "asa-q", children: "Tìm câu" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(O, { id: "asa-q", className: "qtr-in", "data-asq": "", placeholder: "Tìm câu hỏi, câu trả lời", value: Tro.X.q })
        ] }),
        F.length + R.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("table", { className: "qtr-tbl", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("th", { children: "Câu hỏi và câu trả lời" }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("th", { children: "Cách hỏi" }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("th", { children: "Đang dùng" }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("th", {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("tbody", { children: [
            F.map((f, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_react18.Fragment, { children: row(f.id, fill(f.q), f.my ? "Bé tự lấy số của học viên đang hỏi." : fill(f.a), f.k, f.on !== false) }, iK)),
            R.map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_react18.Fragment, { children: row(e.id, e.t, e.x.replace(/\n/g, " "), e.k, true, 1) }, iK))
          ] })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-mute", style: css("padding:18px 20px"), children: "Không có câu nào khớp. Đổi chủ đề hoặc xóa chữ đang tìm." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-help", children: "Câu “Tự động” lấy thẳng từ Bảng giá, Thông tin khóa, Thông tin kỳ thi. Sửa ở các mục đó là câu trả lời đổi theo; ở đây chỉ thêm cách hỏi." })
    ] });
  }
  function form2() {
    const E = Tro.X.edit, auto = E.auto, V = Tro.vals();
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("form", { className: "qtr-card as-form2 flex flex-col gap-3.5 max-w-[820px]", "data-asform": "1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { children: E.id && !E.isNew ? auto ? "Thêm cách hỏi" : "Sửa câu trả lời" : "Thêm câu trả lời" }),
      Tro.X.err ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "bg-badT text-redI rounded-10 px-3.5 py-2.5 font-semibold", role: "alert", children: Tro.X.err }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("label", { htmlFor: "as-q", children: "Câu hỏi" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(O, { id: "as-q", className: "qtr-in", maxLength: 120, value: E.q, disabled: !!auto, placeholder: "Ví dụ: Có lớp học buổi tối không?" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { htmlFor: "as-k", children: [
          "Các cách hỏi khác ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: "· mỗi dòng một cách, càng nhiều cách bé càng hiểu đúng" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(OVan, { id: "as-k", className: "qtr-in", rows: 6, placeholder: "lớp tối\nhọc buổi tối được không\ncó ca tối không", value: Tro.lines(E.k).join("\n") })
      ] }),
      auto ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-f wide", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { children: [
          "Câu trả lời ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: "· tự động, sửa ở mục dữ liệu gốc" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "whitespace-pre-line bg-soft2 rounded-10 px-3.5 py-2.5 text-14", children: E.a })
      ] }) : E.my ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-help", children: "Câu này bé tự lấy số của từng học viên (hạn gói, bài đang học, lượt Mentor), nên không có ô trả lời." }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-f wide", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { htmlFor: "as-a", children: [
            "Câu trả lời ",
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: "· 2 đến 3 câu ngắn. Giá, số điện thoại thì bấm chèn, đừng gõ tay" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(OVan, { id: "as-a", className: "qtr-in", rows: 4, maxLength: 600, value: E.a }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-chips qtr-vars", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Chèn số tự động:" }),
            Tro.VARS.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
              "button",
              {
                type: "button",
                className: "qtr-chip sm",
                "data-asa": "var",
                "data-v": chuoi`{${k}}`,
                title: chuoi`Đang là: ${Tro.cut(String(V[k] == null ? "" : V[k]), 80)}`,
                children: t
              },
              iK
            ))
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "whitespace-pre-line bg-soft2 rounded-10 px-3.5 py-2.5 text-14", id: "as-pv", children: Tro.preview(E.a) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("label", { htmlFor: "as-g", children: "Chủ đề" }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Chon, { id: "as-g", className: "qtr-in", children: [...new Set(Tro.groups().concat(E.g || []))].map((g, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Muc, { selected: !!(g === E.g), children: g }, iK)) })
          ] }),
          [0, 1].map((i, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-f", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("label", { htmlFor: chuoi`as-g${i}`, children: chuoi`Nút ${i + 1} dưới câu trả lời` }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(Chon, { id: chuoi`as-g${i}`, className: "qtr-in", children: [
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Muc, { value: "", children: "Không có" }),
              Tro.GO().map(([k, t], iK2) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Muc, { value: k, selected: !!(Tro.lines(String(E.go || "").replace(/,/g, "|"))[i] === k), children: t }, iK2))
            ] })
          ] }, iK))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("fieldset", { className: "qtr-f wide as-chk [border:0] m-0 p-0 [&_legend]:p-0 [&_legend]:mb-1.5 [&_legend]:font-semibold", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("legend", { children: [
          "Hiện làm câu gợi ý khi mở khung chat ",
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("small", { children: "· mỗi nhóm hiện tối đa 4 câu, câu mới chọn xếp đầu" })
        ] }),
        Tro.CHIPS.map(([k, t], iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(O, { type: "checkbox", name: k, checked: !!Tro.chipOf(k).includes(E.id) }),
          " ",
          t
        ] }, iK))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-ra", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "submit", className: "qtr-btn pri", children: "Lưu câu này" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "cancel", children: "Thôi" }),
        E.own ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost danger", "data-asa": "del", children: "Xóa câu này" }) : null
      ] })
    ] });
  }
  function impBox() {
    const L = Tro.X.imp, ok = L.filter((x) => !x.bad);
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "qtr-card", children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { children: "Xem trước khi nhập" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-mute", children: chuoi`${ok.filter((x) => !x.old).length} câu mới, ${ok.filter((x) => x.old).length} câu đã có sẽ được thay nội dung${L.length > ok.length ? chuoi`, ${L.length - ok.length} dòng bỏ qua (${L.filter((x) => x.bad).slice(0, 4).map((x) => "dòng " + x.row + " " + x.bad).join("; ")})` : ""}.` }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("ul", { className: "[list-style:none] mx-0 mt-3 mb-0 p-0 flex flex-col gap-2.5", children: ok.slice(0, 8).map((x, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("li", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { children: x.q }),
        " ",
        x.old ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "tag", children: "Thay câu cũ" }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("br", {}),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "qtr-mute", children: Tro.cut(x.a, 110) })
      ] }, iK)) }),
      ok.length > 8 ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-help", children: chuoi`và ${ok.length - 8} câu nữa.` }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-ra", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn pri", "data-asa": "impok", disabled: !ok.length, children: chuoi`Nhập ${ok.length} câu` }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "impno", children: "Thôi" })
      ] })
    ] });
  }
  function pageQ() {
    Tro.load();
    const L = Tro.misses(), opt = rong(
      Tro.live(() => A.assistKB()).map((e, iK) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Muc, { value: e.id, children: Tro.cut(e.t, 70) }, iK))
    );
    const src = !/^http/.test(Tro.url()) || Tro.X.sErr === "action" || Tro.X.sErr === "old" ? "Đang chỉ thấy câu hỏi trên máy này. Câu của mọi học viên sẽ hiện khi máy chủ Hỏi Mentor được cập nhật bản mới (nhờ người phụ trách kỹ thuật, docs/08 mục cập nhật máy chủ)." : !Tro.key() || Tro.X.sErr === "key" ? "Đang chỉ thấy câu hỏi trên máy này. Đăng nhập lại bằng mật khẩu máy chủ để xem câu của mọi học viên." : Tro.X.sErr ? "Chưa tải được danh sách từ máy chủ, đang hiện câu trên máy này." : "";
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "qtr-ph", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h1", { children: "Câu trợ lý chưa trả lời được" }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-mute", children: "Câu hỏi nhiều xếp trước. Thêm câu trả lời, hoặc gắn vào câu đã có nếu cùng ý. Câu hỏi không kèm tên hay số điện thoại." })
      ] }) }),
      src ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-help", style: css("margin:0 0 12px"), children: src }) : null,
      /^http/.test(Tro.url()) && (!Tro.key() || Tro.X.sErr === "key") ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "mb-3.5", children: nutLai() }) : null,
      Tro.X.edit ? form2() : L.length ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("section", { className: "qtr-card flush", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("table", { className: "qtr-tbl", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("th", { children: "Câu hỏi" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("th", { children: "Vì sao" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("th", {})
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("tbody", { children: L.slice(0, 100).map((x, iK) => {
          const [c, t] = Tro.WHY[x.why] || Tro.WHY.khong;
          return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("td", { "data-l": "Câu hỏi", children: [
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("b", { children: x.q }),
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "qtr-mute", children: chuoi`${x.n > 1 ? chuoi`${x.n} lần · ` : ""}${x.who || ""}${x.page ? chuoi` · đang ở ${x.page}` : ""} · ${A.fmtDate(x.at)}` })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("td", { "data-l": "Vì sao", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: chuoi`tag ${c}`, children: t }) }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("td", { className: "act", children: Tro.X.pick === x.id ? /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("label", { className: "vh", htmlFor: "as-link", children: "Câu có sẵn" }),
              /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(Chon, { id: "as-link", className: "qtr-in", "data-aslink": x.id, children: [
                /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Muc, { value: "", children: "Chọn câu cùng ý…" }),
                opt
              ] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn pri sm", "data-asa": "miss", "data-id": x.id, children: "Thêm câu trả lời" }),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "link", "data-id": x.id, children: "Gắn vào câu có sẵn" }),
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost sm", "data-asa": "skip", "data-id": x.id, children: "Bỏ qua" })
            ] }) })
          ] }, iK);
        }) })
      ] }) }) : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("section", { className: "qtr-card", children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-mute", children: "Chưa có câu nào. Khi học viên hỏi điều thư viện chưa có, câu hỏi sẽ nằm ở đây." }) })
    ] });
  }
  function page6() {
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-ph", children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h1", { children: "Thư viện kiến thức trợ lý" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { className: "qtr-mute", children: "Những gì bé trả lời khi khách bấm vào bé, hoặc học viên mở Hướng dẫn rồi chọn Hỏi bé. Câu nào thư viện không có, bé chuyển tư vấn viên chứ không đoán." })
        ] }),
        Tro.X.edit || Tro.X.imp ? null : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "qtr-ra", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn pri", "data-asa": "new", children: "Thêm câu trả lời" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("label", { className: "qtr-btn ghost relative cursor-pointer [&_input]:absolute [&_input]:inset-0 [&_input]:opacity-0 [&_input]:cursor-pointer", children: [
            "Nhập từ Excel",
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(O, { type: "file", accept: ".xlsx,.csv", "data-asfile": "" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "tpl", children: "Tải file mẫu" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { type: "button", className: "qtr-btn ghost", "data-asa": "exp", children: "Tải danh sách" })
        ] })
      ] }),
      Tro.X.imp ? impBox() : Tro.X.edit ? form2() : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("section", { className: "qtr-card", "data-tour-at": "as-try", children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("h2", { children: "Thử hỏi bé" }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("form", { className: "qtr-ra", "data-asform": "try", children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("label", { className: "vh", htmlFor: "as-t", children: "Câu hỏi thử" }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(O, { id: "as-t", className: "qtr-in", maxLength: 300, placeholder: "Ví dụ: hp vstep 3 thang bn", value: Tro.X.test, style: css("max-width:460px") }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("button", { className: "qtr-btn pri", children: "Hỏi" })
          ] }),
          tryOut()
        ] }),
        list2()
      ] })
    ] });
  }

  // man/quan-tri/index.ts
  A.qtrMan = {
    ...trang_exports,
    hocVien,
    hocVienXem,
    nhanVien,
    nhanVienQuyen,
    chiXem,
    choDuyet,
    khongQuyen,
    FPREVIEW,
    editPage,
    multiPage,
    admLogin,
    shell,
    mentorTeam,
    mpHome,
    mpIssue,
    mpLogin,
    mpStud,
    mentorQ,
    baiNop: page,
    dangKyThi: page2,
    kho,
    doLuong: page3,
    don: page4,
    moBan: page5,
    taiTro,
    maGioiThieu,
    troLy: page6,
    troLyHoi: pageQ,
    soan,
    soanBang,
    soanChuyen,
    soanDan,
    soanDanDoan,
    soanHop,
    soanLayMoc,
    soanLoi,
    soanNhap,
    soanVideo
  };
  A.qtrVe = ve;
  A.qtrGan = gan;
})();
